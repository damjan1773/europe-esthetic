// Lista tretmana, redom kojim se prikazuju (brojevi 01, 02, ... prate redosled).
// PLACEHOLDER: trajanje ("XX min") – zameniti pravim kada ga vlasnica dostavi (polje `time`).
// Cene se ne prikazuju na stranicama tretmana; kasnije dolazi poseban cenovnik.
// `desc` je kratak opis na vrhu stranice tretmana, a `about` tekst u delu "O tretmanu".
// Oba su opšti radni tekst: pre objave vlasnica treba da potvrdi da odgovara onome što se radi u salonu.
// `id` je deo adrese stranice tretmana (#tretman/<id>).
// `koraci` (nije obavezno) su redosled tretmana, prikazuju se kao numerisana lista.
// `rezultati` su id-jevi primera pre/posle iz rezultati.js koji pripadaju tom tretmanu.

const TIME = 'XX min' // za tretmane koji još nemaju upisano trajanje

const lista = [
  {
    id: 'higijenski-tretman',
    name: 'Higijenski tretman',
    time: '90 min',
    rezultati: [],
    desc: 'Temeljno čišćenje i osvežavanje kože lica.',
    about: 'Higijenski tretman je osnova svake nege lica. Koža se čisti od nečistoća, viška sebuma i odumrlih ćelija, uz posebnu pažnju na začepljene pore, a zatim se umiruje i hidrira negom prilagođenom vašem tipu kože. Posle njega koža izgleda svežije i spremnija je za dalje tretmane.',
    // PLACEHOLDER: uobičajen redosled – vlasnica treba da ga potvrdi ili ispravi
    koraci: [
      'Skidanje šminke i čišćenje lica',
      'Piling za uklanjanje odumrlih ćelija',
      'Omekšavanje kože i otvaranje pora parom',
      'Mehanička komedoekspresija i upotreba spatule',
      'Dezinfekcija i umirivanje kože',
      'Maska prilagođena tipu kože',
      'Završna hidratantna krema sa zaštitom od sunca',
    ],
  },
  {
    id: 'derma-pen',
    name: 'Dermapen',
    time: '60 min',
    rezultati: ['derma-pen'],
    desc: 'Mikroiglični tretman koji podstiče prirodnu obnovu kolagena. Ujednačava teksturu kože i ublažava fine linije i ožiljke.',
    about: 'Dermapen je uređaj sa vrlo tankim iglicama koje prave sitne mikrokanale u koži i tako je podstiču na obnavljanje. Najčešće se bira kod neujednačene teksture, proširenih pora, finih linija i ožiljaka od akni. Posle tretmana su uobičajeni crvenilo i osećaj zategnutosti, koji se obično povlače za dan ili dva. Važna je zaštita od sunca, a o broju tretmana dogovaramo se prema stanju vaše kože.',
  },
  {
    id: 'skin-regeneration',
    name: 'Skin regeneration',
    time: '60 – 90 min',
    rezultati: [],
    desc: 'Inovativni, neinvazivni tretman za ožiljke, strije i pore.',
    // Tekst vlasnice (sređen pravopis i raspored).
    // PRE OBJAVE: za potvrdu Privredne komore Srbije, licencu, „300% brže” i trajne rezultate treba imati dokaz.
    about: [
      'Ovo je inovativni tretman za koji smo dobili podršku i potvrdu Privredne komore Srbije za uspešnost i rezultate u neinvazivnom otklanjanju ožiljaka, strija i pora. Tretman je inovativan i licenciran.',
      'Izvodi se aparatom sa nano iglicama uz unos koktela. Nije dermapen, laser, piling, niti jedan od tretmana koji se inače koriste za uklanjanje ožiljaka.',
      'Zato je ovaj vid tretmana drugačiji od ostalih. Do sada smo imali dosta uspeha, a rezultati su trajni i odlični.',
    ],
    odeljci: [
      {
        naslov: 'Pre tretmana',
        istaknuto: true,
        tekst: [
          'Pre tretmana za ožiljke potrebno je uraditi higijenski tretman kao pripremu, kod nas ili kod svog kozmetičara. Ako ga radite drugde, obavestite nas zbog termina.',
          'Na prvom pregledu tačno ćemo videti kakvo je stanje kože i dati potpuna objašnjenja, jer je pristup individualan.',
        ],
      },
      {
        naslov: 'Broj tretmana i pauze',
        tekst: [
          'Koliko je tretmana potrebno zavisi od problema (vrste ožiljaka) i stanja kože, ali se rezultati vide i posle prvog tretmana. Tretmani nisu serijski, tako da i jedan daje odlične rezultate.',
          'Između tretmana pravi se pauza od 2 do 3 meseca, da bi se koža potpuno regenerisala, što takođe zavisi od same kože.',
          'Radi se od oktobra do kraja aprila zbog sunca. Leto se preskače, a po potrebi se nastavlja od jeseni.',
        ],
      },
      {
        naslov: 'Oporavak',
        tekst: [
          'Period oporavka traje nekoliko dana: crvenilo je prisutno 2 do 4 dana, a zatim počinje blago perutanje koje traje još nekoliko dana.',
          'Većina klijentkinja tih dana nosi masku ako su na poslu u kontaktu sa ljudima.',
        ],
      },
      {
        naslov: 'Način rada i koktel',
        tekst: [
          'Tretmani Skin regeneration su se u praksi pokazali sa jedinstvenim i vodećim rezultatima u regenerisanju ožiljaka. Najveći akcenat je na samom jedinstvenom načinu rada, a koktel je podrška.',
          'Koktel je prirodnog sastava: regeneriše i budi uspavane, srasle fibrozne veze i snažno stimuliše procese zarastanja, odnosno sakupljanje makrofaga i faktora rasta. Ovakve ožiljke regeneriše, podstiče kolagen i elastin i ubrzava zarastanje 300%.',
        ],
      },
      {
        naslov: 'Serum',
        tekst: [
          'Serum je formulacija osmišljena da pomogne u smanjenju vidljivih ožiljaka. Posebno je formulisan da stimuliše i podstiče proces regeneracije kože zahvaćene ožiljnim tkivom.',
          'Peptidi i pažljivo odabrani biljni ekstrakti iz njegovog sastava pomažu u oporavku tkiva, a alantoin u obnovi ćelija i površinskog sloja kože.',
        ],
        listaNaslov: 'Glavni sastojci',
        lista: [
          'Palmitoil tripeptid-1',
          'Palmitoil tetrapeptid-7',
          'Hijaluronska kiselina',
          'Ekstrakt semena lima pasulja (Phaseolus lunatus)',
          'Ekstrakt korena gaveza (Symphytum officinale)',
          'Ekstrakt lista gotu kole (Centella asiatica)',
          'Kolagen',
          'Alantoin',
          'Egzozomi',
          'Vitamini A, C, E i minerali',
        ],
      },
    ],
  },
  {
    id: 'iscrtavanje-obrva',
    name: 'Natural iscrtavanje obrva',
    time: '90 min',
    rezultati: ['obrve'],
    desc: 'Oblik i gustina obrva usklađeni sa crtama vašeg lica, za prirodan i uredan izgled.',
    // Tekst vlasnice (sređen pravopis i raspored, bez cena).
    // PRE OBJAVE: za „sertifikovani od strane Ministarstva zdravlja”, „80% loših pigmenata” i „potpuno bezbolno” treba imati osnov.
    about: [
      'Imamo poseban pristup iscrtavanju, da bi obrve izgledale što prirodnije. Svakome se boja i oblik nanose drugačije: prate se ten, trepavice, kosa i prirodna boja obrva.',
      'Salon radi 25 godina, a iscrtavanjem obrva bavimo se 17 godina. Svi zaposleni su kozmetolozi.',
    ],
    odeljci: [
      {
        naslov: 'Prvi tretman i korekcija',
        istaknuto: true,
        tekst: [
          'Prvi put radimo obrve normalne debljine (širine) i sve gradimo postepeno.',
          'Korekcija se radi posle mesec dana. Tada vidimo kako je vaša koža odreagovala, pa obrve po potrebi možemo podebljati i pojačati boju.',
        ],
      },
      {
        naslov: 'Pigmenti',
        tekst: [
          'Da bi obrve bile savršene, važno je mnogo toga: da se prepozna tip kože, da se radi na pravoj dubini i sa najkvalitetnijim pigmentima, koji ne menjaju boju u crvenu, zelenu ili teget.',
          'Radimo sa pigmentima koji su jedini sertifikovani od strane Ministarstva zdravlja. Nažalost, 80% pigmenata na tržištu je lošeg kvaliteta.',
        ],
      },
      {
        naslov: 'Da li boli?',
        tekst: ['Koristimo jak anestetik i tretman je potpuno bezbolan.'],
      },
    ],
  },
  {
    id: 'kamuflaza-podocnjaka',
    name: 'Kamuflaža podočnjaka',
    time: '60 – 90 min',
    rezultati: [],
    desc: 'Tonsko ujednačavanje regije oko očiju, za svežiji i odmorniji pogled.',
    // Tekst vlasnice (sređen pravopis i raspored, bez cene).
    // PRE OBJAVE: za „trajni” i „neinvazivan” (radi se nano iglicama) treba potvrda vlasnice.
    about: [
      'Kamuflaža podočnjaka je trajni način da se prikriju tamniji kolutovi podočnjaka, a po želji i kapaka, i da se ta regija posvetli.',
      'Posebnim aparatom sa nano iglicama unosi se (senči) pigment na prirodnoj bazi, koji se pravi po posebnoj formuli i identičan je boji vaše kože. Unosi se između epiderma i derma (prvog i drugog sloja kože).',
      'Pigment je prilagodljiv i ne smeta pri sunčanju: koža i na tom mestu tamni u skladu sa ostatkom lica.',
    ],
    odeljci: [
      {
        naslov: 'Broj tretmana',
        istaknuto: true,
        tekst: [
          'Koliko je tretmana potrebno zavisi od stanja i boje koja se prekriva, kao i od vaših želja. Nekome je dovoljan samo jedan, a nekome su potrebna dva do tri.',
          'Razmak između tretmana je oko mesec dana, da bi se koža potpuno regenerisala.',
        ],
      },
      {
        naslov: 'Oporavak',
        tekst: [
          'Crvenilo i blagi otok nestaju posle par sati, a ako je regija oko očiju osetljivija, mogu biti prisutni jedan dan.',
          'Metod rada je neinvazivan i svakome se pristupa individualno.',
        ],
      },
      {
        naslov: 'Trajnost',
        tekst: ['Kada se dobiju željeni rezultati, tretman je trajan. Na par godina radi se osvežavanje, ako za tim uopšte ima potrebe.'],
      },
    ],
  },
  {
    id: 'kamuflaza-strija-oziljaka',
    name: 'Kamuflaža strija i ožiljaka',
    time: '30 – 180 min', // procena: zavisi od regije; vlasnica treba da potvrdi
    rezultati: [],
    desc: 'Tonsko usklađivanje strija i ožiljaka sa bojom vaše kože, na licu i telu.',
    // Radni tekst po smernicama vlasnice. PRE OBJAVE: potvrditi „u potpunosti” i raspon trajanja.
    about: [
      'Kamuflaža je tretman kojim se u strije i ožiljke unosi pigment, kako bi se njihova svetlija boja uskladila sa okolnom kožom.',
      'Nijansa se priprema posebno za vas, tako da se pigment u potpunosti izjednači sa bojom vaše kože. Cilj je prirodan izgled, bez vidljivih granica.',
    ],
    odeljci: [
      {
        naslov: 'Sve regije lica i tela',
        tekst: [
          'Kamuflažu radimo na svim regijama, i na licu i na telu: na primer na stomaku, butinama, kukovima, grudima, rukama, nogama ili leđima.',
          'Trajanje tretmana nije fiksno. Zavisi od regije, veličine površine i broja strija ili ožiljaka, pa tačnije vreme dobijate na pregledu.',
        ],
      },
      {
        naslov: 'Koža i sunce',
        tekst: [
          'I posle kamuflaže vaša koža ostaje živa i prirodna. Melanin je i dalje prisutan, pa koža na tom mestu tamni kada je izložite suncu.',
          'Kada pocrnite, strije su mnogo manje vidljive nego pre kamuflaže.',
          'Dok se koža posle tretmana potpuno ne oporavi, to mesto treba čuvati od sunca.',
        ],
      },
      {
        naslov: 'Kada je prvo potrebno lečenje',
        tekst: [
          'Kod atrofičnih strija i udubljenih ožiljaka koža često prvo mora da se izravna sa zdravom kožom, pa se tek onda radi kamuflaža. To nije potrebno u svakom slučaju.',
        ],
      },
      {
        naslov: 'Pregled i savet pre tretmana',
        istaknuto: true,
        tekst: [
          'Pre tretmana obavezan je pregled. Tada procenjujemo stanje kože, vrstu i starost strija i ožiljaka i da li su spremni za kamuflažu.',
          'Dobićete savet koji pristup je za vas najbolji, šta realno možete da očekujete i kako da negujete kožu posle tretmana.',
        ],
      },
    ],
  },
  {
    id: 'lecenje-strija-oziljaka',
    name: 'Lečenje strija i ožiljaka',
    time: '30 – 100 min',
    rezultati: [],
    desc: 'Nega koja radi na teksturi i izgledu strija i ožiljaka.',
    // Tekst vlasnice. PRE OBJAVE: potvrditi da salon sme da navodi „dermatološke” tretmane.
    about: [
      'Lečenje strija i ožiljaka zavisi od toga koliko su stari i duboki, ali se savremenim metodama mogu značajno ublažiti i izjednačiti sa okolnom kožom.',
      'Sveže, crvene ili ljubičaste strije reaguju mnogo bolje od starih, belih, jer je tkivo još aktivno i lakše podstiče obnovu.',
    ],
    odeljci: [
      {
        naslov: 'Dermatološki i aparativni tretmani (najveći efekat)',
        tekst: ['Za dublje promene i izražene ožiljke kreme najčešće nisu dovoljne, pa se koriste procedure koje pokreću stvaranje novog kolagena i elastina u dermisu.'],
      },
      {
        naslov: 'Atrofične strije: prvo lečenje, pa kolorizacija',
        tekst: [
          'Atrofične strije su one kod kojih je koža istanjena i blago udubljena u odnosu na okolinu. Da bi kolorizacija kod njih bila uspešna, a strija što manje vidljiva, to mesto prvo mora da se izravna sa zdravom kožom.',
          'Zato kod ovakvih strija krećemo od lečenja: podstičemo obnovu tkiva, kako bi površina postala glatkija, čvršća i ujednačenija. Tek kada se koža obnovi, radimo kolorizaciju i nijansu usklađujemo sa vašim tenom.',
          'Ovaj redosled nije neophodan za svaku striju. Šta je potrebno baš vašoj koži, utvrđujemo na pregledu.',
        ],
      },
      {
        naslov: 'Trajni rezultati',
        tekst: [
          'Lečenje daje trajne rezultate kada se koža obnovi. Novostvoreni kolagen i elastin postaju deo vašeg tkiva, pa postignuto poboljšanje ostaje.',
          'Obnova je postepen proces i svaka koža ima svoj tempo, zato su za vidljiv rezultat potrebni vreme i strpljenje.',
        ],
      },
      {
        naslov: 'Pregled i savet pre tretmana',
        istaknuto: true,
        tekst: [
          'Pre tretmana obavezan je pregled. Tada procenjujemo vrstu, starost i dubinu strija i ožiljaka, kao i stanje vaše kože.',
          'Dobićete savet koji pristup je za vas najbolji, šta realno možete da očekujete i kako da se pripremite i negujete kožu posle tretmana. Slobodno nas pitajte sve što vas zanima.',
        ],
      },
    ],
  },
]

export const tretmani = lista.map((t, i) => ({
  time: TIME,
  ...t,
  num: String(i + 1).padStart(2, '0'),
}))

export function nadjiTretman(id) {
  return tretmani.find((t) => t.id === id) ?? null
}
