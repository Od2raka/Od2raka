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
    ime: "Deep purple — LP плоча",
    cena: 600,
    kategorija: "Плочи",
    sostojba: "Многу добра",
    opis: "Легендарниот четврти студиски албум на Deep Purple од 1970 година, во оригинално југословенско издание на Jugoton (во соработка со Harvest). \n Познат по класиците како „Child in Time“ и „Speed King“, овој винил е вистински колекционерски примерок. Обвивката има видливи знаци на употреба и старост на рабовите, но самата плоча е без гребаници и свири одлично.",
    sliki: ["sliki/deeppurpleploca1.jpg", "sliki/deeppurpleploca2.jpg"],
    ocenka: { vrednost: 4, sostojba: 4, retkost: 3 },
    zvuk: "zvuk/deeppurple.mp3",
    pesna: "Black night",
    dodadeno: "2026-12-19",
    nedela: false,
    prodadeno: true,
  },

  {
    ime: "Srebrna krila - LP плоча",
    cena: 400,
    kategorija: "Плочи",
    sostojba: "Добра",
    opis: "Дебитантскиот албум на популарната југословенска поп-рок група Srebrna Krila, со престижниот печат „dijamantna“ (дијамантна плоча) за огромен тираж. \n Одличен додаток за сите љубители на екс-ЈУ музиката. Обвивката покажува знаци на старост, превиткувања по рабовите и лесен отпечаток од плочата, но самата плоча е без гребаници и свири одлично.",
    sliki: ["sliki/srebrnakrilaploca1.jpg", "sliki/srebrnakrilaploca2.jpg" ],
    ocenka: { vrednost: 3, sostojba: 4, retkost: 3 },
    zvuk: "zvuk/srebrnakrila.mp3",
    pesna: "Prva noć sa njom",
    dodadeno: "2026-12-10",
    prodadeno: true,
  },

  {
    ime: "Топкон RE200",
    cena: 6000,
    kategorija: "Камери",
    sostojba: "Одлична",
    opis: "Topcon RE200: јапонска класика на филм.\nОвој рефлексен апарат за 35mm филм, со рачно фокусирање, доаѓа од јапонската Tokyo Kogaku. Светлосилниот објектив RE Topcor 55mm f/1.7 е одличен за портрети и за послаба светлина. Опремен е со самоокидач, светломер што мери низ објективот и брзини од 1 секунда до 1/1000, плус B. Сребрено-црното тело, футролата и ремчето му даваат вистински ретро шарм. За оние што сакаат да забават и да ја смислат секоја фотографија.",
    sliki: ["sliki/topcon1.jpg", "sliki/topcon2.jpg", "sliki/topcon3.jpg", "sliki/topcon4.jpg", "sliki/topcon5.jpg", "sliki/topcon6.jpg", "sliki/topcon7.jpg"],
    ocenka: { vrednost: 5, sostojba: 5, retkost: 5 },
    dodadeno: "2026-12-09",
    prodadeno: true,
  },

  {
    ime: "Полароид 635 cl",
    cena: 1000,
    kategorija: "Камери",
    sostojba: "Одлична",
    opis: "Polaroid Supercolor 635CL: спомени веднаш в рака.\nЦрн класик со препознатливата лента во боите на виножитото. Овој модел се произведувал низ 80-тите и на почетокот на 90-тите. Има вграден блиц и дополнителна леќа за кадри одблизу, од 0,6 m, а без неа најмалото растојание е 1,2 m. Користи Polaroid 600 филм, кој и денес го има во боја и црно-бел, а батеријата доаѓа во самата касета со филмот. Идеален за забави, патувања и фотографии што можеш веднаш да ги подариш.",
    sliki: ["sliki/polaroid1.jpg", "sliki/polaroid2.jpg", "sliki/polaroid3.jpg", "sliki/polaroid4.jpg"],
    ocenka: { vrednost: 5, sostojba: 5, retkost: 5 },
    dodadeno: "2026-12-09",
    prodadeno: true,
  },

  
  {
    ime: "Како се калеше сенки",
    cena: 200,
    kategorija: "ЦД-а",
    sostojba: "Одлична",
    opis: "„Како се калеше Сенки“ е документарен „making-of“ филм посветен на процесот на создавање и снимање на играниот филм „Сенки“ (2007) на режисерот Милчо Манчевски.",
    sliki: ["sliki/senki1.jpg"],
    ocenka: { vrednost: 5, sostojba: 5, retkost: 5 },
    dodadeno: "2026-11-28",
    prodadeno: false,
  },

  {
    ime: "Оркански височини - Емили Бронте",
    cena: 300,
    kategorija: "Книги",
    sostojba: "Добра",
    opis: "Единствениот роман на Емили Бронте, првпат објавен во 1847 година под псевдонимот Елис Бел. \nНа ветровитите пустелии на Јоркшир расте врската меѓу Хитклиф и Кетрин: страсна, тврдоглава и разорна. Приказна за љубов, гордост и одмазда што се протега низ две генерации. За читатели што сакаат класика со силни чувства и мрачна атмосфера. ",
    sliki: ["sliki/orkanskivisocini1.jpg", "sliki/orkanskivisocini2.jpg", "sliki/orkanskivisocini3.jpg"],
    ocenka: { vrednost: 5, sostojba: 3, retkost: 5 },
    dodadeno: "2026-11-20",
    prodadeno: false,
  },

  {
    ime: "Медовата градина - Симон Вестдејк",
    cena: 250,
    kategorija: "Книги",
    sostojba: "Одлична",
    opis: "За многумина, па и за самиот Вестдејк „Медовата градина“ е неговиот најдобар роман.\n Главниот јунак, Нол, си спомнува за својата младост во еден провинциски град. На осумгодишна возраст мајка му го води во градската градина, каде што тој восхитено слуша музика и танцува со Трикс, ќерката на пијаниот диригент на дувачкиот оркестар. Доживувањето е многу силно и години подоцна, кога Нол студира медицина и се вплеткува во сложени односи со Трикс, споменот му се обновува. ",
    sliki: ["sliki/medovatagradina1.jpg"],
    ocenka: { vrednost: 5, sostojba: 5, retkost: 5 },
    dodadeno: "2026-11-20",
    prodadeno: false,
  },

  {
    ime: "Вампирски дневници (3 дел) - А. Џ. Смит",
    cena: 250,
    kategorija: "Книги",
    sostojba: "Одлична",
    opis: "Будејќи се од смртниот сон, Елена е преобразена. Но преобразбата не е конечна… \nДејмон конечно успева да ја придобие. Но, дали желбата за одмазда кон Стефан е посилна од слаткиот вкус на победата? Стефан е скршен по губењето на Елена и подготвен е на сѐ за да ја освои повторно. Но, кога ќе открие дека неговиот брат не му е единствениот непријател, тој и Дејмон ќе мораат да ги здружат силите против непознатиот непријател за да ја заштитат личноста која двајцата ја сакаат. Елена уште еднаш се бори за живот… Смртоносен љубовен триаголник!",
    sliki: ["sliki/vampirskidnevnici1.jpg"],
    ocenka: { vrednost: 4, sostojba: 5, retkost: 4 },
    dodadeno: "2026-11-20",
    prodadeno: false,
  },

  {
    ime: "Девојчињата се чудни - Горјан Петревски)",
    cena: 250,
    kategorija: "Книги",
    sostojba: "Одлична",
    opis: "Кратка проза, раскази. Редакција Детска радост",
    sliki: ["sliki/devojcinjatasecudni1.jpg"],
    ocenka: { vrednost: 5, sostojba: 5, retkost: 5 },
    dodadeno: "2026-11-20",
    prodadeno: false,
  },

  {
    ime: "Роб на ноќта - Миле Трајкоски",
    cena: 200,
    kategorija: "Книги",
    sostojba: "Одлична",
    opis: "Дебитантското дело на Трајкоски содржи преку 14 раскази  каде се пренесува крикот за чиста и совршена љубов. \nСпоред писателот Трајче Крстески, Трајкоски пишува впечатливо, не само во чисто естетска и наративна смисла, туку и продуховено, искрено.",
    sliki: ["sliki/robnanokta1.jpg"],
    ocenka: { vrednost: 4, sostojba: 5, retkost: 5 },
    dodadeno: "2026-11-20",
    prodadeno: false,
  },

  {
    ime: "Sony discman 9-133",
    cena: 1200,
    kategorija: "ЦД-а",
    sostojba: "Одлична",
    opis: "Ретро преносен CD плеер од легендарната серија на Sony, идеален за слушање омилени компакт-дискови дома или во движење. \n Поседува излез за слушалки со контрола на јачина на звук, како и излез за лесно поврзување со надворешни звучници, појачало или куќен систем. ",
    sliki: ["sliki/sonydiscman1.jpg", "sliki/sonydiscman2.jpg", "sliki/sonydiscman3.jpg", "sliki/sonydiscman4.jpg", "sliki/sonydiscman5.jpg"],
    ocenka: { vrednost: 5, sostojba: 5, retkost: 5 },
    dodadeno: "2026-12-21",
    prodadeno: false,
  },

  {
    ime: "Рачен женски механички часовник Луч",
    cena: 800,
    kategorija: "Часовници",
    sostojba: "Одлична",
    opis: "Механизам на навивање, метален ремен. Сервисиран пред продажба.\nЛуч на руски значи зрак. Овој механички женски часовник доаѓа од фабриката за часовници во Минск и носи ознака Made in USSR. Овалниот црн бројчаник со нежен бел орнамент и нараквицата во сребрена боја со црни шари му даваат отмен, ретро изглед. Се навива рачно и е одличен за оние што сакаат часовник и накит во едно.",
    sliki: ["sliki/luch1.jpg", "sliki/luch2.jpg", "sliki/luch3.jpg"],
    ocenka: { vrednost: 5, sostojba: 5, retkost: 5 },
    dodadeno: "2026-12-21",
    nedela: true,
    prodadeno: true,
  },

   {
    ime: "Рачен женски механички часовник Зарја",
    cena: 600,
    kategorija: "Часовници",
    sostojba: "Многу добра",
    opis: "Механизам на навивање, кожен ремен. Сервисиран пред продажба.\nЗаря на руски значи зора. Овој механички женски часовник е изработен во СССР, во фабриката за часовници во Пенза. Квадратното куќиште во сребрена боја, светлиот текстуриран бројчаник и стрелките во златна боја убаво се надополнуваат со црното ремче што потсетува на чипка. Се навива рачно, а трагите од времето се дел од неговиот шарм.",
    sliki: ["sliki/zarja1.jpg", "sliki/zarja2.jpg", "sliki/zarja3.jpg"],
    ocenka: { vrednost: 5, sostojba: 4, retkost: 5 },
    dodadeno: "2026-12-21",
    prodadeno: true,
  },


  {
    ime: "Guess M'ama non m'ama ѓердан",
    cena: 1200,
    kategorija: "Накит",
    sostojba: "Одлична",
    opis: "Guess ѓердан: мало срце со голем сјај\nНежно ланче во златна боја со кружен приврзок: прозирен камен во облик на срце, опкружен со венец од ситни блескави каменчиња. Натписот GUESS, вметнат во самото ланче, му дава препознатлив потпис. Должината се прилагодува со алките кај закопчувањето, па убаво стои и врз обична маица и со свечен фустан. Одличен подарок за некоја што сака суптилен накит.",
    sliki: ["sliki/guesslance1.jpg", "sliki/guesslance2.jpg"],
    ocenka: { vrednost: 3, sostojba: 5, retkost: 3 },
    dodadeno: "2026-12-21",
    prodadeno: false,
  },

  {
    ime: "Dolce & Gabbana очила",
    cena: 1000,
    kategorija: "Очила",
    sostojba: "Одлична",
    opis: "ВНЕСИ",
    sliki: ["sliki/ocilad&g1.jpg", "sliki/ocilad&g2.jpg"],
    ocenka: { vrednost: 3, sostojba: 5, retkost: 3 },
    dodadeno: "2026-11-02",
    prodadeno: false,
  },

  {
    ime: "Ремен со ќесенце",
    cena: 200,
    kategorija: "Облека и додатоци",
    sostojba: "Одлична",
    opis: "Модерна и практичнo ремен-ќесенце во топла кафеава нијанса со впечатлива текстура на крокодилска кожа.\n Компактниот дизајн со преклоп и метален детаљ го прави одличен избор за секојдневни комбинации, прошетки, патувања или вечерни излегувања кога сакате рацете да ви бидат слободни.",
    sliki: ["sliki/remenkese1.jpg", "sliki/remenkese2.jpg"],
    ocenka: { vrednost: 4, sostojba: 5, retkost: 4 },
    dodadeno: "2026-11-02",
    prodadeno: false,
  },
  
  {
    ime: "Marlù ѓерданче",
    cena: 500,
    kategorija: "Накит",
    sostojba: "Одлична",
    opis: "Елегантно ланче од брендот Marlù во топла златна нијанса, изработено со сукан (плетен) синџир кој дава нежен сјај и текстура.\nКласичниот, но модерен изглед го прави лесно за носење самостојно како минималистички акцент или во слоеви со други ланчиња. Практичниот механизам со лизгач (слајдер) и продолжеток овозможува лесно прилагодување на должината според деколтето или комбинацијата, а на крајот се наоѓа препознатлив кружен привезок со лого Marlù.",
    sliki: ["sliki/marlulance1.jpg", "sliki/marlulance2.jpg"],
    ocenka: { vrednost: 5, sostojba: 5, retkost: 5 },
    dodadeno: "2026-11-02",
    prodadeno: false,
  },

  {
    ime: "Златна минималистична белезица",
    cena: 300,
    kategorija: "Накит",
    sostojba: "Одлична",
    opis: "Елегантна, тенка крута белезица во златна боја со модерен, минималистички дизајн.\nСе одликува со практичен механизам на отворање (шарка) за лесно ставање и сигурно затворање. Белезицата е одличен додаток за секојдневни или посвечени комбинации, лесно се комбинира и со друг накит. На површината има ситни, речиси незабележливи траги од употреба, но е целосно функционална и во многу добра состојба.",
    sliki: ["sliki/belezica1.jpg", "sliki/belezica2.jpg", "sliki/belezica3.jpg"],
    ocenka: { vrednost: 3, sostojba: 5, retkost: 4 },
    dodadeno: "2026-11-02",
    prodadeno: false,
  },

  {
    ime: "Брош со двојно срце",
    cena: 250,
    kategorija: "Накит",
    sostojba: "Одлична",
    opis: "Нежен и елегантен брош во облик на две споени срца – поголемо светлорозево срце и помало срце украсено со ситни светкави камчиња во рамка со златна боја.\nСовршен мал детаљ за да освежите сако, кошула, палто или чанта. Задната страна е со класична, сигурна игла за закопчување, а брошот е во одлична состојба и целосно функционален.",
    sliki: ["sliki/bros1.jpg", "sliki/bros2.jpg"],
    ocenka: { vrednost: 3, sostojba: 5, retkost: 4 },
    dodadeno: "2026-11-02",
    prodadeno: false,
  },

 {
   ime: "Canon V60Hi (8mm Hi8 PAL)",
  cena: 6000,
   kategorija: "Камери",
   sostojba: "Многу добра",
  opis: "Аналогна/Hi8 видеокамера од почетокот на 2000-тите (PAL стандард). \n Опремена е со зум објектив (22x оптички / до 800x дигитален зум), ротирачки селектор за режими и FlexiZone AF/AE систем. Погодна за ретро-колекции или дигитализација на стари касети",
   sliki: ["sliki/canon1.jpg", "sliki/canon2.jpg", "sliki/canon3.jpg", "sliki/canon4.jpg", "sliki/canon5.jpg", "sliki/canon6.jpg"],
   ocenka: { vrednost: 4, sostojba: 4, retkost: 4 },
    dodadeno: "2026-12-26",
    prodadeno: false,
  },


   {
    ime: "Concord 110 TEF (110 Film)",
    cena: 700,
    kategorija: "Камери",
    sostojba: "Одлична",
    opis: "Компактен ретро фотоапарат за касети од формат 110 со црно куќиште, вграден блиц , прекинувач ON, ознаки за 100/400 ASA и преклопен/лизгачки преклоп. \n Потекнува од 1980-те и има вистинска естетска вредност.",
    sliki: ["sliki/concord1.jpg", "sliki/concord2.jpg", "sliki/concord3.jpg", "sliki/concord4.jpg", "sliki/concord5.jpg"],
    ocenka: { vrednost: 4, sostojba: 5, retkost: 3 },
    dodadeno: "2026-12-26",
   prodadeno: false,
  },

   {
  ime: "Киев-4 со објектив Јупитер-8М 53mm f/2",
   cena: 4000,
   kategorija: "Камери",
   sostojba: "Одлична",
    opis: "Класичен советски 35mm далномерен фотоапарат од серијата Киев \n Опремен со светлосилен стандарден објектив Јупитер-8М 53mm f/2. Ценет кај љубителите на аналогна фотографија поради металната изработка и карактеристичниот „винтиџ“ приказ на објективот.",
    sliki: ["sliki/kiev1.jpg", "sliki/kiev2.jpg", "sliki/kiev3.jpg","sliki/kiev4.jpg", "sliki/kiev5.jpg", "sliki/kiev7.jpg", "sliki/kiev8.jpg", "sliki/kiev9.jpg",],
    ocenka: { vrednost: 5, sostojba: 5, retkost: 4 },
   dodadeno: "2026-12-26",
    prodadeno: false,
  },

   {
  ime: "Kodak 200",  
     cena: 800,
   kategorija: "Камери",
     sostojba: "Одлична",
   opis: "Компактен винтиџ џебен фотоапарат Kodak 200. \n Дизајниран за едноставно и брзо фотографирање (point-and-shoot), идеален како автентичен ретро-детал од аналогната ера, за тематски декор или како додаток во колекција на џебни апарати.",
   sliki: ["sliki/kodak1.jpg", "sliki/kodak2.jpg", "sliki/kodak3.jpg", "sliki/kodak4.jpg"],
    ocenka: { vrednost: 4, sostojba: 5, retkost: 3 },
   dodadeno: "2026-12-26",
   prodadeno: false,
 },

   {
   ime: "Рачно резбана дрвена маска",
    cena: 3000,
    kategorija: "Друго",
    sostojba: "Добра",
    opis: "Декоративна резбана маска од темно дрво со светли контрастни површини и ситна точкоста орнаментика по круната, лицето и долниот дел. \n Уникатен декоративен/етно-арт сегмент. Добра целокупна структура, со мало поткршување на долниот раб.",
    sliki: ["sliki/maska1.jpg", "sliki/maska2.jpg", "sliki/maska3.jpg", "sliki/maska4.jpg", "sliki/maska5.jpg"],
   ocenka: { vrednost: 4, sostojba: 3, retkost: 4 },
    dodadeno: "2026-12-26",
    prodadeno: false,
  },

  {
   ime: "Canon IXUS L-1 ",
    cena: 1500,
    kategorija: "Камери",
    sostojba: "Одлична",
    opis: "Canon IXUS L-1: деведесеттите во метален сјај. Мал автоматски апарат од 1997 година, тежок само 125 грама. \n Светлосилниот објектив 26mm f/2.8 сам фокусира, а блицот е вграден. Работи на една CR2 батерија. Користи APS филм (IX240). За колекционери и за оние што ги сакаат непредвидливите бои на стар филм. ",
    sliki: ["sliki/ixus1.jpg", "sliki/ixus2.jpg","sliki/ixus3.jpg", "sliki/ixus4.jpg", "sliki/ixus5.jpg", "sliki/ixus6.jpg"],
   ocenka: { vrednost:4 , sostojba:5 , retkost:4  },
    dodadeno: "2026-12-26",
    prodadeno: false,
  },

  {
   ime: "Смена 8М",
    cena:1200 ,
    kategorija: "Камери",
    sostojba: "Многу добра ",
    opis: "Смена 8М: народниот апарат на Советскиот Сојуз. \n Едноставен и лесен, изработен во фабриката ЛОМО во Ленинград, целосно механички и без батерија. Има стаклен објектив T-43 40mm f/4 и брзини од 1/15 до 1/250, плус B. Фокусот и светлината се местат рачно, а симболите на објективот помагаат. Користи обичен 35mm филм, кој и денес лесно се наоѓа. Идеален за почетници и за секој што сака да научи како навистина се прави фотографија.",
    sliki: ["sliki/smena1.jpg", "sliki/smena2.jpg","sliki/smena3.jpg", "sliki/smena4.jpg", "sliki/smena5.jpg", "sliki/smena6.jpg","sliki/smena7.jpg", "sliki/smena8.jpg",  "sliki/smena9.jpg"],
   ocenka: { vrednost:3 , sostojba:4 , retkost:3  },
    dodadeno: "2026-12-26",
    prodadeno: false,
  },

  {
   ime: "Запалка Lark",
    cena:700 ,
    kategorija: "Друго",
    sostojba: "Одлична",
    opis: "Запалка Lark: мал златен детаљ од едно друго време. \n Гасна запалка со пиезо палење, што значи дека искрата ја прави самото копче, без камен и без батерија. Телото е во златна боја со релјефна шара, а доаѓа во својата оригинална кутија со црвена кадифена внатрешност и птичката Lark на капакот. За колекционери и за подарок што не се гледа секој ден.",
    sliki: ["sliki/ark1.jpg","sliki/ark2.jpg", "sliki/ark3.jpg", "sliki/ark4.jpg","sliki/ark5.jpg", "sliki/ark6.jpg"],
   ocenka: { vrednost:4 , sostojba:5 , retkost:4  },
    dodadeno: "2026-12-26",
    prodadeno: false,
  },

  {
   ime: "Partneri u zločinu - Агата Кристи",
    cena:300 ,
    kategorija: "Книги",
    sostojba: "Многу добра",
    opis: "Збирка детективски раскази на Агата Кристи, првпат објавена во 1929 година. \n  Томи и Тапенс, духовит брачен пар, преземаат детективска агенција и решаваат случај по случај, притоа пародирајќи ги славните детективи од тоа време. Изданието е на српски јазик, латиница, од Младинска књига. Корицата има видливи траги од читање. За љубители на класични мистерии со многу шарм и хумор.",
    sliki: ["sliki/partneriuzlocin1.jpg","sliki/partneriuzlocin2.jpg"],
   ocenka: { vrednost:5 , sostojba:4 , retkost:5  },
    dodadeno: "2026-12-26",
    prodadeno: false,
  },

  {
   ime: "Јантар ѕиден часовник",
    cena:1800 ,
    kategorija: "Часовници",
    sostojba: "Неисправна",
    opis: "антар: советско парче ѕид со душа. Механички ѕиден часовник со нишало од Орловската фабрика за часовници, чие име во превод значи „килибар“. \n Дрвено куќиште со топол, темен сјај, метални рамки во арт деко стил и крем бројчаник со препознатливи бројки и натпис „Made in USSR“. Се навива со клуч и нема ѕвонење, па не отчукува на секој час. Часовникот моментално не е исправен и се продава за поправка или како декорација. Нишалото, неговата носечка шипка и клучот се извадени и доаѓаат со него, заедно со оригиналното упатство на руски од фабриката. На куќиштето има гребнатини и мали оштетувања на лакот. За колекционери, мајстори и за секој што сака ѕидот да му раскажува приказна.",
    sliki: ["sliki/ussrsat1.jpg", "sliki/ussrsat2.jpg", "sliki/ussrsat3.jpg", "sliki/ussrsat4.jpg", "sliki/ussrsat5.jpg", "sliki/ussrsat6.jpg"],
   ocenka: { vrednost:5 , sostojba:2 , retkost:5  },
    dodadeno: "2026-12-26",
    prodadeno: false,
  },

   {
    ime: "Брош со светкави камења",
    cena: 350,
    kategorija: "Накит",
    sostojba: "Одлична",
    opis: "Необичен брош од жица  во сребрена боја, рачно виткана во спирали и јамки околу два темнокафеави камења. \n На светлина во нив се појавуваат ситни бакарни искри, како ѕвездена прашина. Убаво стои на палто, сако или шал, и тешко дека ќе сретнете некој со ист.",
    sliki: ["sliki/brosgolem1.jpg", "sliki/brosgolem2.jpg"],
    ocenka: { vrednost: 3, sostojba: 5, retkost: 5 },
    dodadeno: "2026-11-02",
    prodadeno: false,
  },

  {
   ime: "Generacija 5 (1980) касета",
    cena:800 ,
    kategorija: "Касети",
    sostojba: "Одлична",
    opis: "Деби албумот на белградската рок група, снимен во 1980 година за PGP RTB. \n Од него се хитовите „Dolazim za 5 minuta“ и „Ti i ja“. Плус: југословенски рок со одлична корица, баш за колекција.",
    sliki: ["sliki/generacija51.jpg", "sliki/generacija52.jpg"],
   ocenka: { vrednost:5 , sostojba:5 , retkost:5  },
    dodadeno: "2026-12-26",
    prodadeno: false,
  },

  {
   ime: "Srebrna krila - Ja sam samo jedan od mnogih s gitarom касета ",
    cena:400,
    kategorija: "Касети ",
    sostojba: "Одлична",
    opis: "Југотон касета од 1980 година, од времето кога пееше Владо Калембер. \n Поп-рок за секој што пораснал со нив. Корицата има траги од години. Плус: меѓу најсаканите југословенски групи.",
    sliki: ["sliki/srebrnakrila1.jpg", "sliki/srebrnakrila2.jpg"],
   ocenka: { vrednost:3 , sostojba:5 , retkost:3  },
    dodadeno: "2026-12-26",
    prodadeno: false,
  },

  {
   ime: "Zlatko Pejaković - Čao i piši mi касета",
    cena:500 ,
    kategorija: "Касети",
    sostojba: "Одлична",
    opis: "Златко со гитара, тексас и насмевка, во издание на PGP RTB. Југословенска поп носталгија уште од корицата. \n Плус: на корицата има ознака „Srebrna“. ",
    sliki: ["sliki/zlatko1.jpg", "sliki/zlatko2.jpg"],
   ocenka: { vrednost:3 , sostojba:5 , retkost:4  },
    dodadeno: "2026-12-26",
    prodadeno: false,
  },

  {
   ime: "ABBA - Voulez-Vous касета ",
    cena:400 ,
    kategorija: "Касети",
    sostojba: "Одлична ",
    opis: "Грчко издание на албумот од 1979, со „Chiquitita“ и „Does Your Mother Know“. Диско за секоја забава.",
    sliki: ["sliki/abba1.jpg", "sliki/abba2.jpg"],
   ocenka: { vrednost:4 , sostojba:5 , retkost:4  },
    dodadeno: "2026-12-26",
    prodadeno: true,
  },


  {
   ime: "Boney M - Oceans of Fantasy касета",
    cena:400 ,
    kategorija: "Касети",
    sostojba: "Одлична ",
    opis: "Албумот од 1979 со „Gotta Go Home“ и „Bahama Mama“, во грчко издание. Чиста диско енергија. ",
    sliki: ["sliki/boneym1.jpg", "sliki/boneym2.jpg"],
   ocenka: { vrednost:4, sostojba:5, retkost:4  },
    dodadeno: "2026-12-26",
    prodadeno: false,
  },

  {
   ime: "Modern Talking - Back for Good касета ",
    cena:200 ,
    kategorija: "Касети",
    sostojba: "Одлична",
    opis: "Големото враќање на дуото во 1998, со нови песни и ремикси на старите хитови. Пушти и играј.\n Плус: евродиско класика што сите ја знаат. ",
    sliki: ["sliki/backforgood1.jpg", "sliki/backforgood2.jpg"],
   ocenka: { vrednost:5 , sostojba:5 , retkost:5 },
    dodadeno: "2026-12-26",
    prodadeno: false,
  },

 
  {
   ime: "Нокаут (1997) касета ",
    cena:400,
    kategorija: "Касети",
    sostojba: "Одлична",
    opis: "Скопската поп група основана во 1997. Првиот албум го продуцираше Дарко Димитров, а на него се „Бум“ и „Ел мамбо“. \n Плус: домашни деведесетти со незаборавна корица.",
    sliki: ["sliki/nokaut1.jpg", "sliki/nokaut2.jpg"],
   ocenka: { vrednost:5 , sostojba:5 , retkost:5  },
    dodadeno: "2026-12-26",
    prodadeno: true,
  },

  {
   ime: "Магија - Помислувам на тебе касета ",
    cena:400,
    kategorija: "Касети",
    sostojba: "Одлична",
    opis: "Македонска поп група од четворица, со корица на македонски и на англиски. За оние што ги паметат домашните момчешки бендови.\n Плус: домашно издание што ретко се среќава. ",
    sliki: ["sliki/magija1.jpg", "sliki/magija2.jpg"],
   ocenka: { vrednost:4 , sostojba:5 , retkost:5 },
    dodadeno: "2026-12-26",
    prodadeno: false,
  },


  {
   ime: "The Kelly Family - Almost Heaven касета",
    cena:200 ,
    kategorija: "Касети",
    sostojba: "Одлична",
    opis: "Албум од 1996 со „I Can't Help Myself“. Продаден е во над три милиони примероци.\n Плус: еден од нивните најголеми успеси.",
    sliki: ["sliki/almostheaven1.jpg", "sliki/almostheaven2.jpg"],
   ocenka: { vrednost:3 , sostojba:5 , retkost:2  },
    dodadeno: "2026-12-26",
    prodadeno: false,
  },

  {
   ime: "The Kelly Family - Growin' Up касета",
    cena:200,
    kategorija: "Касети",
    sostojba: "Многу добра",
    opis: "Излезе во ноември 1997, во екот на нивната слава.\n Поп-фолк, долги коси и многу емоции.",
    sliki: ["sliki/growingup1.jpg", "sliki/growingup2.jpg"],
   ocenka: { vrednost:3 , sostojba:4 , retkost:2  },
    dodadeno: "2026-12-26",
    prodadeno: false,
  },

  {
   ime: "Nana '98 - Father касета",
    cena:200,
    kategorija: "Касети",
    sostojba: "Одлична",
    opis: " Вториот албум на германскиот рапер, побавен и поличен од првиот.  ",
    sliki: ["sliki/nana1.jpg", "sliki/nana2.jpg"],
   ocenka: { vrednost:2 , sostojba:5 , retkost:3 },
    dodadeno: "2026-12-26",
    prodadeno: true,
  },

  {
   ime: "Ricky Martin - Vuelve касета",
    cena:200,
    kategorija: "Касети ",
    sostojba: "Одлична",
    opis: "Албум од 1998 со „La Copa de la Vida“, химната на Светското првенство во Франција.  \n Латино ритам за добро расположение. ",
    sliki: ["sliki/vtorarm1.jpg", "sliki/vtorarm2.jpg",],
   ocenka: { vrednost:3 , sostojba:5 , retkost:3  },
    dodadeno: "2026-12-26",
    prodadeno: false,
  },

 {
   ime: "Ricky Martin - Ricky Martin касета ",
    cena:200 ,
    kategorija: "Касети ",
    sostojba: "Одлична ",
    opis: "„Ricky Martin“ е првиот албум на англиски јазик и петтиот студиски албум на Рики Мартин.  \n Водечкиот сингл „Livin' la Vida Loca“ се искачи на врвот на топ-листите во повеќе од 20 земји и се смета за најголемиот хит на Мартин, како и за еден од најпродаваните синглови на сите времиња. ",
    sliki: ["sliki/tretarm1.jpg", "sliki/tretarm2.jpg",],
   ocenka: { vrednost:4 , sostojba:5 , retkost:3  },
    dodadeno: "2026-12-26",
    prodadeno: false,
  },
  {
   ime: "Ricky Martin - A Medio Vivir касета",
    cena:200 ,
    kategorija: "Касети ",
    sostojba: "Одлична",
    opis: "Албумот е продаден во повеќе од три милиони примероци ширум светот.\n Таа бројка вклучува 1,3 милиони примероци продадени во Европа.",
    sliki: ["sliki/prvarm1.jpg", "sliki/prvarm2.jpg",],
   ocenka: { vrednost:3 , sostojba:5 , retkost:3  },
    dodadeno: "2026-12-26",
    prodadeno: false,
  },

 {
   ime: "Silver - Classix Collection касета",
    cena:200,
    kategorija: "Касети ",
    sostojba: "Добра",
    opis: " Колекција од класична музика вклучувајќи бројни музички великани како Вивалди, Бах, Бетовен и други.",
    sliki: ["sliki/silver1.jpg", "sliki/silver2.jpg",],
   ocenka: { vrednost:3 , sostojba:3 , retkost:5 },
    dodadeno: "2026-12-26",
    prodadeno: false,
  },
  
  {
   ime: "Magazin – Magazin касета",
    cena:350,
    kategorija: "Касети ",
    sostojba: "Одлична",
    opis: " Kултно издание на „Магазин“ со Љиљана Николовска како вокал. ",
    sliki: ["sliki/magazin1.jpg", "sliki/magazin2.jpg",],
   ocenka: { vrednost:4 , sostojba:5 , retkost:4 },
    dodadeno: "2026-12-31",
    prodadeno: false,
  },
  
  {
   ime: "Magazin – Kokolo касета",
    cena:350,
    kategorija: "Касети ",
    sostojba: "Одлична",
    opis: "Еден од најпознатите рани албуми на хрватската поп-група „Магазин“, издаден во 1983 година.",
    sliki: ["sliki/kokolo1.jpg", "sliki/kokolo2.jpg",],
   ocenka: { vrednost:5 , sostojba:5 , retkost:5 },
    dodadeno: "2026-12-31",
    prodadeno: false,
  },
  
  {
   ime: "Vajta – Kad bulbuli pjevaju касета",
    cena:300,
    kategorija: "Касети ",
    sostojba: "Одлична",
    opis: "Соло албум на босанскохерцеговачката и југословенска поп-рок легенда Сеид Мемиќ Вајта",
    sliki: ["sliki/vajta1.jpg", "sliki/vajta2.jpg",],
   ocenka: { vrednost:4 , sostojba:5 , retkost:5 },
    dodadeno: "2026-12-31",
    prodadeno: false,
  },

   {
    ime: "Partibrejkers - najbolje od najgoreg ЦД",
    cena: 400,
    kategorija: "ЦД-а",
    sostojba: "Одлична",
    opis: "„Najbolje od najgoreg“ е првиот компилациски албум на српскиот гаражен/панк/блуз-рок бенд „Partibrejkers“, објавен во 1996 година. \n Албумот содржи 20 песни од нивните први четири студиски албуми – вклучувајќи ги хитовите како „1000 godina“, „Mesečeva kći“, „Kreni prema meni“ и „Hoću da znam“ – како и две нови студиски нумери, снимени во Белград во февруари 1996 година.",
    sliki: ["sliki/partibrejkers1.jpg", "sliki/partibrejkers2.jpg", "sliki/partibrejkers3.jpg"],
    ocenka: { vrednost: 5, sostojba: 5, retkost: 5 },
    dodadeno: "2026-12-31",
    prodadeno: false,
  },

   {
    ime: "Разни изведувачи, „Песма лета 67“ — LP плоча",
    cena: 500,
    kategorija: "Плочи",
    sostojba: "Многу добра",
    opis: "Извонредно ретро издание со музика од легендарната југословенска летна турнеја и фестивал „Песма лета '67“. \n Содржи фантастична илустрирана обвивка во стилот на 60-тите години со портрети на тогашните најголеми естрадни ѕвезди.",
    sliki: ["sliki/pesmaletaa1.jpg", "sliki/pesmaleta2.jpg"],
    ocenka: { vrednost: 5, sostojba: 4, retkost: 5 },
    zvuk: "zvuk/pesmaleta.mp3",
    pesna: "Ako si posla spat",
    dodadeno: "2026-12-31",
    nedela: false,
    prodadeno: false,
  },
  
  {
    ime: "Разни изведувачи, „Saturday Night Fever“ — двојна LP плоча",
    cena: 1000,
    kategorija: "Плочи",
    sostojba: "Одлична",
    opis: "Оригиналниот двоен саундтрак од култниот филм „Треска во сабота навечер“ (Saturday Night Fever, 1977), лиценциран и издаден во Југославија од PGP RTB. \n Ова е дијамантско издание кое ги содржи најголемите диско-хитови на сите времиња од Bee Gees („Stayin' Alive“, „Night Fever“, „How Deep Is Your Love“), Yvonne Elliman, Tavares, Kool & The Gang и K.C. & The Sunshine Band.",
    sliki: ["sliki/snf1.jpg", "sliki/snf2.jpg"],
    ocenka: { vrednost: 5, sostojba: 5, retkost: 5 },
    zvuk: "zvuk/snf.mp3",
    pesna: "Stayin' alive",
    dodadeno: "2026-12-31",
    nedela: false,
    prodadeno: false,
  },

  {
    ime: "Bijelo Dugme, „Kad bi' bio bijelo dugme“ LP плоча ",
    cena: 1000,
    kategorija: "Плочи",
    sostojba: "Одлична",
    opis: "Култниот деби-албум на најголемиот југословенски рок-бенд „Бијело дугме“ од 1974 година. \n Содржи безвременски класици како „Kad bi' bio bijelo dugme“, „Selma“ и „Ne spavaj mala moja muzika dok svira“.",
    sliki: ["sliki/dugme1.jpg", "sliki/dugme2.jpg"],
    ocenka: { vrednost: 5, sostojba: 5, retkost: 4 },
    zvuk: "zvuk/dugme.mp3",
    pesna: "Ne spavaj mala moja muzika dok svira",
    dodadeno: "2026-12-31",
    nedela: false,
    prodadeno: false,
  },
  
  {
    ime: "Queen, „The Game“ LP плоча ",
    cena: 1500,
    kategorija: "Плочи",
    sostojba: "Одлична",
    opis: " Култниот студиски албум на Queen од 1980 година, со безвременски хитови како „Crazy Little Thing Called Love“, „Another One Bites the Dust“, „Play the Game“ и „Save Me“. \n Еден од најбараните рок-албуми на сите времиња ",
    sliki: ["sliki/queen1.jpg", "sliki/queen2.jpg"],
    ocenka: { vrednost: 5, sostojba: 5, retkost: 5 },
    zvuk: "zvuk/queen.mp3",
    pesna: "Another one bites the dust",
    dodadeno: "2026-12-31",
    nedela: false,
    prodadeno: false,
  },

  {
    ime: " Убиство во Ориент-експрес - Агата Кристи",
    cena: 300,
    kategorija: "Книги",
    sostojba: "Одлична",
    opis: "Еден од најпознатите криминалистички романи на сите времиња со Херкул Поаро, во македонско издание од едицијата на Дневник и Вестник. \n Идеална за љубителите на мистерии, класични трилери и винтиџ книжевни колекции.",
    sliki: ["sliki/orientekspres1.jpg", "sliki/orientekspres2.jpg"],
    ocenka: { vrednost: 5, sostojba: 5, retkost: 4 },
    dodadeno: "2026-12-31",
    prodadeno: false,
  },

  {
    ime: " На дното- Максим Горки",
    cena: 250,
    kategorija: "Книги",
    sostojba: "Многу добра",
    opis: "Старо, винтиџ издание на прочуената драма „На дното“ од рускиот писател Максим Горки.\n Класично литературно дело кое ја истражува човековата судбина, слободата и надежта на маргините на општеството.",
    sliki: ["sliki/nadnoto1.jpg", "sliki/nadnoto2.jpg"],
    ocenka: { vrednost: 4, sostojba: 4, retkost: 4 },
    dodadeno: "2026-12-31",
    prodadeno: false,
  },
  
  
];
