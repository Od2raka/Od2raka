// ================================================================
//  Од² рака — мал сервер за автоматско „Продадено“
//
//  Работи САМО кога сајтот е на Cloudflare Pages (не на GitHub Pages).
//  Тука НЕ треба ништо да менуваш. Поставувањето е опишано во README.md,
//  делот „Автоматско Продадено“. Потребни се две работи во Cloudflare:
//    • KV простор поврзан со име   PRODADENI
//    • таен клуч (Secret) со име   TAEN_KLUC   (пр. долга лозинка)
//
//  Адреси:
//    GET  /api/prodadeni               – листа од продадени производи
//    POST /api/naracka                 – нова нарачка: ги означува како продадени
//    GET  /api/oslobodi?p=…&k=…        – страна „врати го во продажба“ (од мејлот)
//    POST /api/oslobodi                – го враќа производот во продажба
//    GET  /api/upravuvanje?kluc=…      – твојата страна со сите продадени
// ================================================================

const KLUC_KV = 'prodadeni';
const MAKS = 500;

const json = (podatoci, status = 200) => new Response(JSON.stringify(podatoci), {
  status,
  headers: { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store' }
});

const dobarId = s => typeof s === 'string' && /^[a-z0-9-]{1,70}$/.test(s);
const imaKluc = env => typeof env.TAEN_KLUC === 'string' && env.TAEN_KLUC.trim().length >= 8;
const esc = t => String(t ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

async function citaj(env) {
  try {
    const v = await env.PRODADENI.get(KLUC_KV, 'json');
    return v && typeof v === 'object' && !Array.isArray(v) ? v : {};
  } catch (e) {
    return {};
  }
}
const zapisi = (env, mapa) => env.PRODADENI.put(KLUC_KV, JSON.stringify(mapa));

// Потпис за линкот „врати го во продажба“, за да не може секој да го направи
async function potpis(env, id) {
  const enc = new TextEncoder();
  const k = await crypto.subtle.importKey('raw', enc.encode(env.TAEN_KLUC.trim()), { name: 'HMAC', hash: 'SHA-256' }, false, ['sign']);
  const s = new Uint8Array(await crypto.subtle.sign('HMAC', k, enc.encode('oslobodi:' + id)));
  let b = '';
  s.forEach(x => { b += String.fromCharCode(x); });
  return btoa(b).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '').slice(0, 24);
}
const isti = (a, b) => {
  a = String(a ?? ''); b = String(b ?? '');
  if (a.length !== b.length || !a.length) return false;
  let r = 0;
  for (let i = 0; i < a.length; i++) r |= a.charCodeAt(i) ^ b.charCodeAt(i);
  return r === 0;
};

// Едноставна страна во боите на сајтот
function strana(naslov, telo, status = 200) {
  const html = `<!doctype html><html lang="mk"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1"><meta name="robots" content="noindex">
<title>${esc(naslov)} — Од² рака</title>
<style>
  body{margin:0;min-height:100vh;display:grid;place-items:center;background:#F5E6C8;color:#3B2314;font:16px/1.5 system-ui,-apple-system,"Segoe UI",sans-serif;padding:1.2rem;box-sizing:border-box}
  .k{width:min(560px,100%);background:#FFFBF2;border:3px solid #3B2314;border-radius:20px;box-shadow:6px 6px 0 #3B2314;overflow:hidden}
  .p{display:grid;grid-template-rows:4px 4px 4px 4px}.p i:nth-child(1){background:#B63B3B}.p i:nth-child(2){background:#D9622B}.p i:nth-child(3){background:#E8A33D}.p i:nth-child(4){background:#6E4A2A}
  .v{padding:1.4rem 1.4rem 1.6rem}h1{margin:0 0 .6rem;font-size:1.6rem;line-height:1.15}p{margin:.4rem 0}
  ul{list-style:none;margin:1rem 0 0;padding:0}li{display:flex;justify-content:space-between;align-items:center;gap:1rem;padding:.75rem 0;border-top:2px dotted rgba(59,35,20,.3)}
  li small{display:block;color:#6E4A2A}
  button,.dugme{cursor:pointer;border:0;border-radius:999px;background:#B63B3B;color:#FFFBF2;padding:.65rem 1.1rem;font:700 .9rem system-ui,sans-serif;text-decoration:none;display:inline-block;box-shadow:0 3px 0 #8E2B2B}
  form{margin:1rem 0 0}.prazno{color:#6E4A2A}
</style></head><body><div class="k"><div class="p"><i></i><i></i><i></i><i></i></div><div class="v">
<h1>${esc(naslov)}</h1>${telo}</div></div></body></html>`;
  return new Response(html, { status, headers: { 'Content-Type': 'text/html; charset=utf-8', 'Cache-Control': 'no-store' } });
}

const datum = iso => {
  const d = new Date(iso);
  if (isNaN(d)) return '';
  const dv = n => String(n).padStart(2, '0');
  return `${dv(d.getUTCDate())}.${dv(d.getUTCMonth() + 1)}.${d.getUTCFullYear()}`;
};

export async function onRequest({ request, env, params }) {
  const pat = [].concat(params.pateka || []).join('/');
  const url = new URL(request.url);
  const metod = request.method;

  // Ако KV или клучот не се поставени, сајтот работи како порано
  if (!env.PRODADENI || !imaKluc(env)) {
    if (pat === 'prodadeni') return json({ prodadeni: [], podeseno: false });
    if (pat === 'naracka') return json({ ok: true, rezervirano: false, podeseno: false });
    return strana('Уште не е поставено',
      '<p>Во Cloudflare поврзи KV простор со име <b>PRODADENI</b> и додај таен клуч <b>TAEN_KLUC</b>, па направи нов deploy. Упатството е во README.md.</p>', 503);
  }

  // ---------- Листа на продадени (ја чита сајтот) ----------
  if (pat === 'prodadeni' && metod === 'GET') {
    const mapa = await citaj(env);
    return json({ prodadeni: Object.keys(mapa) });
  }

  // ---------- Нова нарачка ----------
  if (pat === 'naracka' && metod === 'POST') {
    let telo;
    try { telo = await request.json(); } catch (e) { return json({ ok: false, greska: 'Лоши податоци' }, 400); }
    const stavki = (Array.isArray(telo && telo.proizvodi) ? telo.proizvodi : [])
      .slice(0, 30)
      .filter(s => s && dobarId(s.id))
      .map(s => ({ id: s.id, ime: String(s.ime || '').slice(0, 120) }));
    if (!stavki.length) return json({ ok: false, greska: 'Нема производи' }, 400);
    const broj = String((telo && telo.broj) || '').slice(0, 20);

    const mapa = await citaj(env);
    const zafateni = stavki.filter(s => mapa[s.id]).map(s => s.id);
    if (zafateni.length) return json({ ok: false, zafateni }, 409);

    const sega = new Date().toISOString();
    stavki.forEach(s => { mapa[s.id] = { ime: s.ime, broj, koga: sega }; });
    // ако се собрале премногу стари записи, најстарите се бришат
    const kluci = Object.keys(mapa);
    if (kluci.length > MAKS) {
      kluci.sort((a, b) => String(mapa[a].koga || '').localeCompare(String(mapa[b].koga || '')))
        .slice(0, kluci.length - MAKS).forEach(k => { delete mapa[k]; });
    }
    await zapisi(env, mapa);

    const oslobodi = {};
    for (const s of stavki) oslobodi[s.id] = `${url.origin}/api/oslobodi?p=${s.id}&k=${await potpis(env, s.id)}`;
    return json({ ok: true, rezervirano: true, oslobodi });
  }

  // ---------- Врати го производот во продажба ----------
  if (pat === 'oslobodi') {
    if (metod === 'GET') {
      // Само страна со копче (за програмите што ги отвораат линковите сами да не го ослободат)
      const id = url.searchParams.get('p') || '';
      const k = url.searchParams.get('k') || '';
      if (!dobarId(id) || !isti(k, await potpis(env, id))) {
        return strana('Линкот не е важечки', '<p>Провери дали го копираше целиот линк од мејлот.</p>', 403);
      }
      const mapa = await citaj(env);
      if (!mapa[id]) return strana('Веќе е во продажба', '<p>Овој производ не е означен како продаден.</p>');
      return strana('Да го вратам во продажба?',
        `<p><b>„${esc(mapa[id].ime || id)}“</b>${mapa[id].broj ? ` (нарачка ${esc(mapa[id].broj)})` : ''} е означен како продаден.</p>
         <p>Ако нарачката се откажа, притисни го копчето и производот пак ќе може да се купи.</p>
         <form method="post" action="/api/oslobodi"><input type="hidden" name="p" value="${esc(id)}"><input type="hidden" name="k" value="${esc(k)}">
         <button type="submit">Да, врати го во продажба</button></form>`);
    }
    if (metod === 'POST') {
      const jeJson = (request.headers.get('Content-Type') || '').includes('application/json');
      let id = '', k = '';
      try {
        if (jeJson) { const t = await request.json(); id = String(t.p || ''); k = String(t.k || ''); }
        else { const f = await request.formData(); id = String(f.get('p') || ''); k = String(f.get('k') || ''); }
      } catch (e) { /* лоши податоци */ }
      if (!dobarId(id) || !isti(k, await potpis(env, id))) {
        return jeJson ? json({ ok: false }, 403) : strana('Линкот не е важечки', '<p>Обиди се пак од мејлот.</p>', 403);
      }
      const mapa = await citaj(env);
      const ime = (mapa[id] && mapa[id].ime) || id;
      if (mapa[id]) { delete mapa[id]; await zapisi(env, mapa); }
      return jeJson ? json({ ok: true })
        : strana('Готово ✓', `<p><b>„${esc(ime)}“</b> пак е во продажба. На сајтот ќе се види за околу една минута.</p>`);
    }
  }

  // ---------- Твојата страна: сите продадени ----------
  if (pat === 'upravuvanje' && metod === 'GET') {
    if (!isti(url.searchParams.get('kluc') || '', env.TAEN_KLUC.trim())) {
      return strana('Погрешен клуч', '<p>Отвори ја страната со <code>?kluc=</code> и твојот TAEN_KLUC.</p>', 403);
    }
    const mapa = await citaj(env);
    const redovi = Object.entries(mapa).sort((a, b) => String(b[1].koga || '').localeCompare(String(a[1].koga || '')));
    let lista = '';
    for (const [id, z] of redovi) {
      lista += `<li><span>${esc(z.ime || id)}<small>${esc(datum(z.koga))}${z.broj ? ' · нарачка ' + esc(z.broj) : ''}</small></span>
        <a class="dugme" href="/api/oslobodi?p=${esc(id)}&amp;k=${esc(await potpis(env, id))}">Врати</a></li>`;
    }
    return strana('Продадено преку сајтот',
      `<p>Овие производи се автоматски означени по нарачка. Кога ќе ги избришеш од <b>produkti.js</b>, можеш да ги оставиш тука — ништо не пречат.</p>
       ${lista ? `<ul>${lista}</ul>` : '<p class="prazno">Сè уште нема ништо продадено.</p>'}`);
  }

  return json({ greska: 'Не постои' }, 404);
}
