// ================================================================
//  ПРОИЗВОДИ
//
//  Како да додадеш нов производ:
//   1. Качи ја сликата во папката  sliki/   (пр. sliki/kamera-1.jpg)
//   2. Копирај еден цел блок, од  {  до  },  (заедно со запирката)
//   3. Залепи го НАЈГОРЕ во листата, веднаш под  const PRODUKTI = [
//   4. Смени ги податоците и зачувај.
//
//  Кога ќе продадеш нешто: смени  prodadeno: false  во  prodadeno: true
//  (или избриши го целиот блок). Ако сајтот е на Cloudflare Pages и е
//  поставено „Автоматско Продадено“ (види README.md), сајтот сам го означува
//  производот кога некој ќе нарача — ти после само го бришеш блокот.
//
//  Полиња:
//   ime        – име на производот
//   cena       – само бројка, без "ден." (пр. 1500)
//   kategorija – пр. "Плочи", "ЦД-а", "Камери", "Книги", "Часовници", "Друго"
//                Нова категорија = само напиши ново име, копчето се појавува само.
//   sostojba   – пр. "Одлична", "Многу добра", "Добра", "Со оштетувања"
//   opis       – опис на производот; за нов ред напиши \n
//   sliki      – една или повеќе слики: ["sliki/a.jpg", "sliki/b.jpg", "sliki/c.jpg"]
//                Првата е главната. Кај плочите, првата нека е омотот.
//                Ако има повеќе слики, се појавуваат стрелки лево и десно,
//                а со клик на сликата се отвора на цел екран.
//   dodadeno   – датум кога е додаден, "ГГГГ-ММ-ДД" (пр. "2026-12-10").
//                Новите предмети добиваат ѕвезда „Ново“.
//   nedela     – true = ова е „Предмет на неделата“ (стави само на еден)
//   zvuk       – (само за плочи, не мора) кратко парче од песната,
//                пр. "zvuk/ime-na-pesna.mp3". Се појавува копче „Слушни“.
//                Најдобро 15–30 секунди, MP3, во папката zvuk/.
//   pesna      – име на песната што се слуша (пр. "Ноќна шетња")
//   ocenka     – оценка од 1 до 5, се покажува со мали плочи под описот:
//                ocenka: { vrednost: 4, sostojba: 3, retkost: 5 },
//                  vrednost = колекционерска вредност
//                  sostojba = состојба
//                  retkost  = реткост
//                Стави ја кај секој производ.
//   prodadeno  – false = се продава, true = продадено
//
//  Ефектите (плочата што се врти, блицот кај камерите итн.) се
//  избираат сами според категоријата. Не треба ништо да правиш.
//
//  Производите подолу се ПРИМЕРИ — избриши ги кога ќе ги ставиш твоите.
// ================================================================

const PRODUKTI = [

  {
    ime: "Џез стандарди — LP плоча",
    cena: 900,
    kategorija: "Плочи",
    sostojba: "Многу добра",
    opis: "LP плоча, 33 вртежи, издание од 1970-тите.\nОмотот има мали траги од времето, плочата е без гребнатини и свири чисто.",
    sliki: ["sliki/ploca-dzez.svg", "sliki/ploca-dzez-zadna.svg", "sliki/ploca-dzez-etiketa.svg"],
    ocenka: { vrednost: 4, sostojba: 4, retkost: 3 },
    zvuk: "zvuk/nokjna-shetnja.mp3",
    pesna: "Ноќна шетња",
    dodadeno: "2026-12-08",
    nedela: true,
    prodadeno: false,
  },

  {
    ime: "Диско сингл, 45 вртежи",
    cena: 450,
    kategorija: "Плочи",
    sostojba: "Добра",
    opis: "Мала плоча со две песни, оригинално издание. Омотот е малку извиткан на аголот.",
    sliki: ["sliki/ploca-disko.svg", "sliki/ploca-disko-druga-strana.svg", "sliki/ploca-disko-odblisku.svg"],
    ocenka: { vrednost: 3, sostojba: 3, retkost: 2 },
    zvuk: "zvuk/disko-svetla.mp3",
    pesna: "Диско светла",
    dodadeno: "2026-12-10",
    prodadeno: false,
  },

  {
    ime: "Топкон RE200",
    cena: 6000,
    kategorija: "Камери",
    sostojba: "Одлична",
    opis: "Topcon RE200: јапонска класика на филм.\nОвој рефлексен апарат за 35mm филм, со рачно фокусирање, доаѓа од јапонската Tokyo Kogaku. Светлосилниот објектив RE Topcor 55mm f/1.7 е одличен за портрети и за послаба светлина. Опремен е со самоокидач, светломер што мери низ објективот и брзини од 1 секунда до 1/1000, плус B. Сребрено-црното тело, футролата и ремчето му даваат вистински ретро шарм. За оние што сакаат да забават и да ја смислат секоја фотографија.",
    sliki: ["sliki/kamera.svg", "sliki/kamera-odblisku.svg", "sliki/kamera-druga-strana.svg"],
    ocenka: { vrednost: 5, sostojba: 5, retkost: 5 },
    dodadeno: "2026-12-09",
    prodadeno: false,
  },

  {
    ime: "Полароид 635 cl",
    cena: 1000,
    kategorija: "Камери",
    sostojba: "Одлична",
    opis: "Polaroid Supercolor 635CL: спомени веднаш в рака.\nЦрн класик со препознатливата лента во боите на виножитото. Овој модел се произведувал низ 80-тите и на почетокот на 90-тите. Има вграден блиц и дополнителна леќа за кадри одблизу, од 0,6 m, а без неа најмалото растојание е 1,2 m. Користи Polaroid 600 филм, кој и денес го има во боја и црно-бел, а батеријата доаѓа во самата касета со филмот. Идеален за забави, патувања и фотографии што можеш веднаш да ги подариш.",
    sliki: ["sliki/kamera.svg", "sliki/kamera-odblisku.svg", "sliki/kamera-druga-strana.svg"],
    ocenka: { vrednost: 5, sostojba: 5, retkost: 5 },
    dodadeno: "2026-12-09",
    prodadeno: false,
  },

  {
    ime: "Џебен часовник со синџир",
    cena: 2200,
    kategorija: "Часовници",
    sostojba: "Одлична",
    opis: "Механички џебен часовник со капак и оригинален синџир. Навиен и проверен — оди точно.",
    sliki: ["sliki/dzeben-casovnik.svg", "sliki/dzeben-casovnik-2.svg", "sliki/dzeben-casovnik-odblisku.svg"],
    ocenka: { vrednost: 5, sostojba: 5, retkost: 4 },
    dodadeno: "2026-12-04",
    prodadeno: false,
  },

  {
    ime: "Пакет од 10 ЦД-а — рок од 90-тите",
    cena: 1200,
    kategorija: "ЦД-а",
    sostojba: "Добра",
    opis: "Десет оригинални ЦД-а со книшки. Некои кутии се малку изгребани, дисковите се проверени и работат.",
    sliki: ["sliki/cd.svg", "sliki/cd-odblisku.svg", "sliki/cd-druga-strana.svg"],
    ocenka: { vrednost: 2, sostojba: 3, retkost: 2 },
    dodadeno: "2026-11-28",
    prodadeno: false,
  },

  {
    ime: "Збирка поезија, тврд повез (1965)",
    cena: 400,
    kategorija: "Книги",
    sostojba: "Добра",
    opis: "Прво издание, тврд повез со платнен грб. Страниците се пожолтени, но се целосни и без пишување.",
    sliki: ["sliki/kniga.svg", "sliki/kniga-odblisku.svg", "sliki/kniga-druga-strana.svg"],
    ocenka: { vrednost: 4, sostojba: 3, retkost: 4 },
    dodadeno: "2026-11-20",
    prodadeno: false,
  },

  {
    ime: "Транзисторско радио",
    cena: 1800,
    kategorija: "Друго",
    sostojba: "Добра",
    opis: "Преносно радио од 1970-тите, работи на батерии. Фаќа FM и средни бранови.\nМала пукнатина на задниот капак.",
    sliki: ["sliki/radio.svg", "sliki/radio-druga-strana.svg", "sliki/radio-odblisku.svg"],
    ocenka: { vrednost: 3, sostojba: 3, retkost: 3 },
    dodadeno: "2026-11-15",
    prodadeno: false,
  },

  {
    ime: "Рачен женски механички часовник Луч",
    cena: 800,
    kategorija: "Часовници",
    sostojba: "Одлична",
    opis: "Механизам на навивање, метален ремен. Сервисиран пред продажба.\nЛуч на руски значи зрак. Овој механички женски часовник доаѓа од фабриката за часовници во Минск и носи ознака Made in USSR. Овалниот црн бројчаник со нежен бел орнамент и нараквицата во сребрена боја со црни шари му даваат отмен, ретро изглед. Се навива рачно и е одличен за оние што сакаат часовник и накит во едно.",
    sliki: ["sliki/casovnik.svg", "sliki/casovnik-odblisku.svg", "sliki/casovnik-druga-strana.svg"],
    ocenka: { vrednost: 5, sostojba: 5, retkost: 5 },
    dodadeno: "2026-11-02",
    prodadeno: false,
  },

   {
    ime: "Рачен женски механички часовник Зарја",
    cena: 600,
    kategorija: "Часовници",
    sostojba: "Многу добра",
    opis: "Механизам на навивање, кожен ремен. Сервисиран пред продажба.\nЗаря на руски значи зора. Овој механички женски часовник е изработен во СССР, во фабриката за часовници во Пенза. Квадратното куќиште во сребрена боја, светлиот текстуриран бројчаник и стрелките во златна боја убаво се надополнуваат со црното ремче што потсетува на чипка. Се навива рачно, а трагите од времето се дел од неговиот шарм.",
    sliki: ["sliki/casovnik.svg", "sliki/casovnik-odblisku.svg", "sliki/casovnik-druga-strana.svg"],
    ocenka: { vrednost: 5, sostojba: 4, retkost: 5 },
    dodadeno: "2026-11-02",
    prodadeno: false,
  },

  {
    ime: "Рачен машки кварцен часовник ФОССИЛ",
    cena: 3500,
    kategorija: "Часовници",
    sostojba: "Многу добра",
    opis: "Fossil Big Tic: часовник што живее\nХит од крајот на 90-тите, со класични стрелки над анимиран LCD бројчаник. Мат куќиште во сребрена боја, светлозелен цифер му даваат вистински Y2K изглед. Толку е баран што Fossil повторно го оживеа во ново издание.",
    sliki: ["sliki/casovnik.svg", "sliki/casovnik-odblisku.svg", "sliki/casovnik-druga-strana.svg"],
    ocenka: { vrednost: 5, sostojba: 4, retkost: 4 },
    dodadeno: "2026-11-02",
    prodadeno: false,
  },

];
