export type ProjectCategory =
  | 'Borse'
  | 'Porta Cellulari'
  | 'Portafogli'
  | 'Cesti'
  | 'Addobbi'
  | 'Bigiotteria';

export type DifficultyLevel = 'Principiante' | 'Intermedio' | 'Avanzato';

export interface MaterialItem {
  id: string;
  name: string;
  specification: string;
  quantity: number;
  unitLabel: string;
  unitCostEur: number;
  group: 'Filato' | 'Minuteria' | 'Struttura' | 'Finitura';
}

export interface SchemaRound {
  round: string;
  stitches: number;
  pattern: string;
  note?: string;
}

export interface StitchSymbolInfo {
  code: 'ch' | 'slst' | 'sc' | 'hdc' | 'dc' | 'inc' | 'dec' | 'mr';
  abbr: string;
  name: string;
  desc: string;
}

export interface TutorialStep {
  stepNumber: number;
  phase: string;
  title: string;
  instruction: string;
  tip: string;
  estimatedMinutes: number;
}

export interface CareGuide {
  summary: string;
  washing: string;
  dryingAndBlocking: string;
  hardwareAndLining: string;
  storage: string;
  stainTip: string;
}

export interface CrochetProject {
  id: string;
  slug: string;
  title: string;
  subtitle: string;
  category: ProjectCategory;
  difficulty: DifficultyLevel;
  dimensions: string;
  imageUrl?: string;
  fallbackMotif: 'bag' | 'pouch' | 'wallet' | 'basket' | 'decor' | 'jewelry';
  yarn: {
    name: string;
    composition: string;
    thickness: string;
    weightGrams: number;
    lengthMeters: number;
    gauge10cm: string;
    colorway: string;
  };
  hook: {
    primaryMm: string;
    secondaryMm?: string;
    handleType: string;
    tensionNote: string;
  };
  materials: MaterialItem[];
  timeBreakdown: {
    totalHours: number;
    phases: Array<{ label: string; minutes: number }>;
  };
  schema: {
    diagramType: 'radial-bag' | 'linear-grid' | 'oval-base' | 'star-mandala' | 'teardrop-jewelry';
    caption: string;
    symbols: StitchSymbolInfo[];
    rounds: SchemaRound[];
  };
  steps: TutorialStep[];
  care: CareGuide;
}

export interface YarnHookReference {
  id: string;
  yarnName: string;
  composition: string;
  diameterOrTitle: string;
  recommendedHookMm: string;
  gauge10x10: string;
  stiffness: string;
  idealProjects: string;
  avgPricePerKgEur: string;
  notes: string;
}

export const CATEGORIES: Array<'Tutti' | ProjectCategory> = [
  'Tutti',
  'Borse',
  'Porta Cellulari',
  'Portafogli',
  'Cesti',
  'Addobbi',
  'Bigiotteria',
];

export const STITCH_SYMBOLS_LIBRARY: Record<StitchSymbolInfo['code'], StitchSymbolInfo> = {
  mr: {
    code: 'mr',
    abbr: 'AM',
    name: 'Anello Magico',
    desc: 'Avvio circolare regolabile per fondi tondi e centri senza foro centrale.',
  },
  ch: {
    code: 'ch',
    abbr: 'CAT',
    name: 'Catenella',
    desc: 'Maglia base per avviare righe, alzare il giro o creare archetti traforati.',
  },
  slst: {
    code: 'slst',
    abbr: 'MBSS',
    name: 'Maglia Bassissima',
    desc: 'Chiusura invisibile di giri, rifinitura bordi rigidi e giunzioni.',
  },
  sc: {
    code: 'sc',
    abbr: 'MB',
    name: 'Maglia Bassa',
    desc: 'Punto compatto e portante, ideale per pareti rigide di borse e portafogli.',
  },
  hdc: {
    code: 'hdc',
    abbr: 'MMA',
    name: 'Mezza Maglia Alta',
    desc: 'Punto intermedio elastico, veloce e uniforme per fasce e patte.',
  },
  dc: {
    code: 'dc',
    abbr: 'MA',
    name: 'Maglia Alta',
    desc: 'Punto slanciato per trafori geometrici, reti estive e decorazioni.',
  },
  inc: {
    code: 'inc',
    abbr: 'AUM',
    name: 'Aumento (2 MB nello stesso punto)',
    desc: 'Espande la circonferenza del fondo piatto in proporzione geometrica.',
  },
  dec: {
    code: 'dec',
    abbr: 'DIM',
    name: 'Diminuzione Invisibile',
    desc: 'Chiude due maglie insieme prendendo solo le asole anteriori.',
  },
};

export const CROCHET_PROJECTS: CrochetProject[] = [
  {
    id: 'secchiello-verbena',
    slug: 'borsa-secchiello-verbena',
    title: 'Borsa Secchiello Verbena',
    subtitle: 'Corpo portante in cordino Thai con anelli in ottone spazzolato e coulisse',
    category: 'Borse',
    difficulty: 'Intermedio',
    dimensions: 'Ø base 21 cm × H 25 cm',
    imageUrl: '/src/assets/images/bag_bucket_cordino_1796209398011.jpg',
    fallbackMotif: 'bag',
    yarn: {
      name: 'Cordino Thai Sublimato',
      composition: '100% Polipropilene ritorto ad alta tenacità',
      thickness: '2,5 mm',
      weightGrams: 450,
      lengthMeters: 520,
      gauge10cm: '18 maglie × 20 giri a maglia bassa in costa retro',
      colorway: 'Verde Salvia Bosco',
    },
    hook: {
      primaryMm: '4,0 mm',
      secondaryMm: '3,5 mm (per cordoncino coulisse e bordatura)',
      handleType: 'Alluminio con impugnatura ergonomica antiscivolo',
      tensionNote: 'Mantenere tensione costante e medio-serrata per evitare cedimenti delle pareti.',
    },
    materials: [
      {
        id: 'm1',
        name: 'Cordino Thai 2,5 mm (rocche da 250 g)',
        specification: '2 rocche Verde Salvia Bosco (tot. 500 g, avanzano ~50 g)',
        quantity: 2,
        unitLabel: 'rocche',
        unitCostEur: 7.5,
        group: 'Filato',
      },
      {
        id: 'm2',
        name: 'Fondo rigido ecopelle o salpa forato',
        specification: 'Disco tondo Ø 21 cm, 48 fori perimetrali',
        quantity: 1,
        unitLabel: 'pz',
        unitCostEur: 5.9,
        group: 'Struttura',
      },
      {
        id: 'm3',
        name: 'Anelli a D apribili in ottone spazzolato',
        specification: 'Luce interna 25 mm, spessore 4 mm',
        quantity: 2,
        unitLabel: 'pz',
        unitCostEur: 2.2,
        group: 'Minuteria',
      },
      {
        id: 'm4',
        name: 'Fermacorda e terminali cilindrici',
        specification: '1 passante salvia + 2 terminali ottone 5 mm',
        quantity: 1,
        unitLabel: 'set',
        unitCostEur: 3.4,
        group: 'Minuteria',
      },
      {
        id: 'm5',
        name: 'Fodera interna in tela di cotone',
        specification: 'Taglio 70 × 32 cm con taschino interno cucito',
        quantity: 1,
        unitLabel: 'taglio',
        unitCostEur: 4.5,
        group: 'Finitura',
      },
    ],
    timeBreakdown: {
      totalHours: 6.5,
      phases: [
        { label: 'Preparazione base e giro fori', minutes: 45 },
        { label: 'Lavorazione corpo a spirale', minutes: 195 },
        { label: 'Asola coulisse, manico I-cord e assemblaggio fodera', minutes: 150 },
      ],
    },
    schema: {
      diagramType: 'radial-bag',
      caption: 'Schema base tonda e sviluppo verticale a spirale continua',
      symbols: [
        STITCH_SYMBOLS_LIBRARY.mr,
        STITCH_SYMBOLS_LIBRARY.sc,
        STITCH_SYMBOLS_LIBRARY.inc,
        STITCH_SYMBOLS_LIBRARY.ch,
        STITCH_SYMBOLS_LIBRARY.slst,
      ],
      rounds: [
        { round: 'Giro 1 (Base)', stitches: 48, pattern: '1 MB in ogni foro del fondo (o AM 6 MB → 48 MB)', note: 'Negli angoli opposti lavorare 2 MB nello stesso foro solo se necessario per rilassare il bordo' },
        { round: 'Giro 2', stitches: 96, pattern: '*1 MB, 1 AUM* ripetere sul giro di base forato per raggiungere 96 maglie' },
        { round: 'Giro 3 (Alzata)', stitches: 96, pattern: '96 MB lavorate in costa posteriore (BLO) senza aumenti', note: 'Crea lo spigolo netto tra fondo e parete' },
        { round: 'Giri 4 – 34', stitches: 96, pattern: '96 MB in costa posteriore (o punto spiga/canestro) a spirale continua' },
        { round: 'Giro 35 (Passanti coulisse)', stitches: 96, pattern: '*6 MB, 2 CAT saltando 2 maglie di base* × 12 ripetizioni', note: 'Forma 12 asole regolari per il cordoncino' },
        { round: 'Giri 36 – 38', stitches: 96, pattern: '96 MB compatte; Giro 39: 96 MBSS sul bordo superiore per irrigidire' },
      ],
    },
    steps: [
      {
        stepNumber: 1,
        phase: 'Base',
        title: 'Rivestimento del fondo forato',
        instruction: 'Con l’uncinetto da 3,5 mm aggancia il cordino in uno dei fori laterali ed esegui 2 maglie basse in ogni foro fino a ottenere 96 maglie totali sul perimetro. Se preferisci una base interamente all’uncinetto, avvia un anello magico con 6 MB e aumenta di 6 MB per giro per 8 giri (48 MB) fino a Ø 21 cm, raddoppiando poi al giro finale.',
        tip: 'Sigilla sempre le estremità del cordino Thai avvicinando per mezzo secondo una fiamma alla punta tagliata per evitare che sfilacci.',
        estimatedMinutes: 45,
      },
      {
        stepNumber: 2,
        phase: 'Corpo',
        title: 'Giro di impuntura e salita verticale',
        instruction: 'Passa all’uncinetto da 4,0 mm. Lavora un intero giro a maglia bassa prendendo solo l’asola posteriore (BLO). Questo crea una nervatura netta che orienta subito la parete verso l’alto. Prosegui a spirale continua per 31 giri segnando la prima maglia con un marcapunti.',
        tip: 'Inserisci l’uncinetto esattamente sotto la V della maglia per mantenere il secchiello perfettamente cilindrico ed evitare torsioni.',
        estimatedMinutes: 195,
      },
      {
        stepNumber: 3,
        phase: 'Chiusura',
        title: 'Giro forato per coulisse e bordo',
        instruction: 'Al giro 35 realizza gli occhielli alternando 6 maglie basse e 2 catenelle (saltando 2 maglie di base). Lavora altri 3 giri pieni sopra gli occhielli e rifinisci l’orlo con un giro di maglia bassissima lavorata morbida.',
        tip: 'Prima della maglia bassissima finale inserisci due piccoli archi laterali o cuciture rinforzate per gli anelli a D in ottone.',
        estimatedMinutes: 60,
      },
      {
        stepNumber: 4,
        phase: 'Manico e Finitura',
        title: 'Manico tubolare I-cord e fodera interna',
        instruction: 'Con l’uncinetto 3,5 mm realizza un cordoncino I-cord a 4 maglie lungo 44 cm per il manico superiore e uno a 3 maglie lungo 95 cm per la coulisse. Cuci a mano la fodera interna in cotone 1 cm sotto l’orlo superiore usando filo resistente in tinta.',
        tip: 'Inserisci un piccolo rettangolo di salpa tra fodera e cordino nei punti in cui agganci gli anelli a D per distribuire il peso.',
        estimatedMinutes: 90,
      },
    ],
    care: {
      summary: 'Il cordino Thai in polipropilene è idrorepellente, non assorbe macchie liquide ed è tra i filati più longevi per uso quotidiano.',
      washing: 'Lavare a mano in acqua fredda o tiepida (max 30°C) con sapone neutro delicato. Non usare candeggina o ammorbidenti.',
      dryingAndBlocking: 'Tamponare con asciugamano in spugna senza strizzare né torcere. Riempire l’interno con carta velina neutra e asciugare in piano lontano da termosifoni e sole diretto.',
      hardwareAndLining: 'Prima del lavaggio rimuovere gli anelli apribili in ottone e sfilare eventuali parti in pelle; lucidare i dettagli metallici con panno in microfibra asciutto.',
      storage: 'Riporre in piedi dentro una dust bag in cotone traspirante, imbottita con carta velina per preservare la forma cilindrica.',
      stainTip: 'Per macchie localizzate passare una spugna morbida inumidita con acqua e bicarbonato, risciacquare tamponando.',
    },
  },
  {
    id: 'tote-solea-rafia',
    slug: 'tote-estiva-solea',
    title: 'Tote Traforata Solea',
    subtitle: 'Borsa da giorno in rafia naturale opaca con motivo a rete geometrica e manici intrecciati',
    category: 'Borse',
    difficulty: 'Intermedio',
    dimensions: 'L 38 cm × H 31 cm × P 13 cm',
    imageUrl: '/src/assets/images/bag_tote_raffia_1796209399259.jpg',
    fallbackMotif: 'bag',
    yarn: {
      name: 'Rafia Naturale di Cellulosa',
      composition: '100% Fibra di cellulosa vegetale (viscosa naturale opaca)',
      thickness: 'Nastro piatto 4–5 mm',
      weightGrams: 350,
      lengthMeters: 440,
      gauge10cm: '15 maglie × 16 righe a maglia bassa',
      colorway: 'Paglia Naturale Non Sbiancata',
    },
    hook: {
      primaryMm: '4,5 mm',
      secondaryMm: '4,0 mm (per fondo ovale rinforzato)',
      handleType: 'Uncinetto liscio in alluminio anodizzato (riduce l’attrito con la rafia)',
      tensionNote: 'Non tirare eccessivamente la rafia per non sfibrarla; lasciare che il nastro si distenda piatto.',
    },
    materials: [
      {
        id: 'm1',
        name: 'Rafia di cellulosa (gomitoli da 125 g / 150 m)',
        specification: '3 gomitoli colore Paglia Naturale',
        quantity: 3,
        unitLabel: 'gomitoli',
        unitCostEur: 8.2,
        group: 'Filato',
      },
      {
        id: 'm2',
        name: 'Fodera interna in lino grezzo con tasca',
        specification: 'Sacca estraibile o cucita 38 × 30 cm',
        quantity: 1,
        unitLabel: 'taglio',
        unitCostEur: 6.5,
        group: 'Finitura',
      },
      {
        id: 'm3',
        name: 'Rinforzi in cuoio vegetale per attacco manici',
        specification: '4 linguette presagomate 5 × 2 cm cucibili',
        quantity: 4,
        unitLabel: 'pz',
        unitCostEur: 1.4,
        group: 'Minuteria',
      },
    ],
    timeBreakdown: {
      totalHours: 7.5,
      phases: [
        { label: 'Fondo ovale compatto', minutes: 90 },
        { label: 'Corpo traforato a rete geometrica', minutes: 210 },
        { label: 'Manici tubolari, vapore leggero e fodera in lino', minutes: 150 },
      ],
    },
    schema: {
      diagramType: 'oval-base',
      caption: 'Fondo ovale a maglie basse e fascia centrale a moduli filet (2 MA + 1 CAT)',
      symbols: [
        STITCH_SYMBOLS_LIBRARY.ch,
        STITCH_SYMBOLS_LIBRARY.sc,
        STITCH_SYMBOLS_LIBRARY.inc,
        STITCH_SYMBOLS_LIBRARY.dc,
        STITCH_SYMBOLS_LIBRARY.slst,
      ],
      rounds: [
        { round: 'Avvio Ovale', stitches: 54, pattern: 'Avviare 26 CAT. Lavorare sui due lati: 24 MB, 3 MB alle estremità; proseguire aumentando 6 punti per lato per 5 giri fino a 84 MB' },
        { round: 'Giri 6 – 9 (Base parete)', stitches: 84, pattern: '84 MB compatte con uncinetto 4,5 mm per creare il basamento pieno' },
        { round: 'Giri 10 – 22 (Motivo Traforato)', stitches: 84, pattern: '*2 MA vicine, 1 CAT, saltare 1 maglia di base* × 28 moduli per giro', note: 'Iniziare ogni giro con 3 CAT sostitutive della prima MA' },
        { round: 'Giri 23 – 27 (Fascia superiore)', stitches: 84, pattern: '84 MB compatte per sostenere la trazione dei manici' },
        { round: 'Giro 28 (Bordo spiga)', stitches: 84, pattern: 'Maglia bassa a punto gambero (lavorata da sinistra a destra) per bordo decorativo rigido' },
      ],
    },
    steps: [
      {
        stepNumber: 1,
        phase: 'Base',
        title: 'Costruzione del fondo ovale piatto',
        instruction: 'Con l’uncinetto 4,0 mm avvia 26 catenelle e lavora in tondo su entrambi i lati della catenella eseguendo 3 maglie basse alle due punte. Nei 4 giri successivi distribuisci 3 aumenti per curva fino a raggiungere un ovale di 28 × 12 cm (84 maglie totali).',
        tip: 'Se l’ovale tende a imbarcarsi, vaporizza brevemente a 15 cm di distanza con ferro da stiro interponendo un panno di cotone umido.',
        estimatedMinutes: 90,
      },
      {
        stepNumber: 2,
        phase: 'Corpo',
        title: 'Fascia bassa e modulo geometrico traforato',
        instruction: 'Passa al 4,5 mm e lavora 4 giri di maglia bassa piena. Poi esegui 13 giri di modulo traforato alternando coppie di maglie alte e 1 catenella (saltando una maglia sottostante). Nei giri pari sposta la coppia di maglie alte nello spazio precedente se desideri l’effetto mattoncino sfalsato, oppure sovrapponile per una griglia verticale.',
        tip: 'Mantieni il nastro di rafia disteso senza farlo attorcigliare sul dito prima di gettare il filo.',
        estimatedMinutes: 210,
      },
      {
        stepNumber: 3,
        phase: 'Manici e Finitura',
        title: 'Fascia portante, manici intrecciati e fodera',
        instruction: 'Chiudi il corpo con 5 giri di maglia bassa serrata e 1 giro a punto gambero. Realizza due manici da 56 cm lavorando un cordone tubolare a 5 maglie basse. Cuci i manici fissandoli alle linguette in cuoio vegetale e inserisci la fodera in lino lungo il bordo pieno.',
        tip: 'L’utilizzo della fodera in lino impedisce che chiavi o oggetti piccoli fuoriescano dai trafori della rafia.',
        estimatedMinutes: 150,
      },
    ],
    care: {
      summary: 'La rafia di cellulosa è leggera e traspirante ma teme l’immersione in acqua: non va mai lavata in lavatrice né bagnata integralmente.',
      washing: 'Non immergere. Pulire solo localmente tamponando con un panno morbido appena inumidito con acqua tiepida e una goccia di sapone di Marsiglia.',
      dryingAndBlocking: 'Se la borsa perde la piega o si stropiccia, rimodellarla inserendo carta da imballaggio e passare getti leggeri di vapore a distanza (15 cm) sopra un panno di cotone asciutto.',
      hardwareAndLining: 'Sfilare o rivoltare la fodera in lino per lavarla separatamente a mano a 30°C; nutrire le linguette in cuoio vegetale con una punta di crema neutra.',
      storage: 'Conservare distesa o in piedi imbottita di carta velina in luogo asciutto, al riparo dall’umidità invernale e dalla luce solare diretta.',
      stainTip: 'Per polvere tra i trafori utilizzare un pennello a setole morbide asciutto.',
    },
  },
  {
    id: 'pochette-onda-fettuccia',
    slug: 'pochette-onda-fettuccia',
    title: 'Mini Bag Sera Onda',
    subtitle: 'Borsa compatta da sera in fettuccia elastica con punto spiga tridimensionale e catena rimovibile',
    category: 'Borse',
    difficulty: 'Principiante',
    dimensions: 'L 24 cm × H 15 cm × P 6 cm',
    fallbackMotif: 'bag',
    yarn: {
      name: 'Fettuccia di Cotone / Lycra Matte',
      composition: '90% Cotone, 10% Elastan (taglio continuo senza nodi)',
      thickness: '7–8 mm',
      weightGrams: 320,
      lengthMeters: 110,
      gauge10cm: '11 maglie × 12 righe a punto spiga (maglia bassa centrata)',
      colorway: 'Antracite Seta',
    },
    hook: {
      primaryMm: '7,0 mm',
      secondaryMm: '6,0 mm (per cuciture laterali e patta)',
      handleType: 'Uncinetto ergonomico con punta arrotondata per non bucare la fettuccia',
      tensionNote: 'Non tirare troppo la fettuccia elastica mentre lavori, altrimenti la borsa si restringerà a fine lavoro.',
    },
    materials: [
      {
        id: 'm1',
        name: 'Fettuccia Lycra Matte (rocca da 350 g)',
        specification: '1 rocca Antracite Seta',
        quantity: 1,
        unitLabel: 'rocca',
        unitCostEur: 8.9,
        group: 'Filato',
      },
      {
        id: 'm2',
        name: 'Catena tracolla con moschettoni girevoli',
        specification: 'Catena piatta 110 cm finitura canna di fucile',
        quantity: 1,
        unitLabel: 'pz',
        unitCostEur: 5.8,
        group: 'Minuteria',
      },
      {
        id: 'm3',
        name: 'Chiusura magnetica nascosta cucibile',
        specification: 'Bottone calamitato Ø 18 mm rivestito o cucibile',
        quantity: 1,
        unitLabel: 'pz',
        unitCostEur: 1.9,
        group: 'Minuteria',
      },
    ],
    timeBreakdown: {
      totalHours: 3.0,
      phases: [
        { label: 'Pannello unico rettangolare (corpo + patta)', minutes: 105 },
        { label: 'Fianchi, chiusura magnetica e tracolla', minutes: 75 },
      ],
    },
    schema: {
      diagramType: 'linear-grid',
      caption: 'Lavorazione in piano su pannello continuo (fronte, fondo, retro e patta) con fianchi assemblati',
      symbols: [
        STITCH_SYMBOLS_LIBRARY.ch,
        STITCH_SYMBOLS_LIBRARY.sc,
        STITCH_SYMBOLS_LIBRARY.slst,
      ],
      rounds: [
        { round: 'Avvio', stitches: 26, pattern: '26 CAT morbide + 1 CAT di alzata' },
        { round: 'Righe 1 – 30 (Corpo + Fondo + Retro)', stitches: 26, pattern: '26 MB lavorate inserendo l’uncinetto al centro della V della riga sotto (effetto spiga)', note: 'Piegare a 13 cm (fronte), 6 cm (base), 13 cm (retro)' },
        { round: 'Righe 31 – 40 (Patta frontale)', stitches: 26, pattern: 'Proseguire 10 righe a MB normale; nelle ultime 2 righe diminuire 1 maglia per lato per stondare gli angoli' },
        { round: 'Fianchi laterali (×2)', stitches: 14, pattern: 'Rettangolo 6 × 13 cm unito a MBSS dal rovescio' },
      ],
    },
    steps: [
      {
        stepNumber: 1,
        phase: 'Pannello',
        title: 'Avvio e sviluppo del pannello continuo',
        instruction: 'Con l’uncinetto 7,0 mm avvia 26 catenelle lasciandole morbide. Lavora 30 righe di andata e ritorno a maglia bassa centrata (o maglia bassa classica regolare) fino a raggiungere un rettangolo alto circa 32 cm.',
        tip: 'Stira delicatamente con le mani il pannello sul tavolo man mano che cresci per verificare che i bordi laterali restino perfettamente dritti.',
        estimatedMinutes: 105,
      },
      {
        stepNumber: 2,
        phase: 'Patta e Assemblaggio',
        title: 'Sagomatura patta e unione dei fianchi',
        instruction: 'Prosegui altre 10 righe per creare la patta frontale arrotondando gli ultimi due giri con 1 diminuzione per lato. Realizza due piccoli soffietti laterali da 6 maglie × 13 righe e uniscili ai bordi con maglia bassissima dal lato interno usando l’uncinetto 6,0 mm.',
        tip: 'Applica la chiusura magnetica nascosta sotto la patta prima di cucire l’eventuale fodera leggera in raso.',
        estimatedMinutes: 75,
      },
    ],
    care: {
      summary: 'La fettuccia in cotone ed elastan è morbida e lavabile, ma può assorbire pelucchi e deformarsi se appesa piena per lunghi periodi.',
      washing: 'Lavabile a mano in acqua fredda (max 30°C) oppure in lavatrice dentro un sacchetto salvabucato con programma delicati senza centrifuga.',
      dryingAndBlocking: 'Asciugare rigorosamente in piano su un telo assorbente rimodellando gli angoli della patta con le mani. Mai appendere bagnata per la catena.',
      hardwareAndLining: 'Sganciare sempre la catena metallica tramite i moschettoni prima del lavaggio per evitare ossidazioni o graffi al filato.',
      storage: 'Riporre orizzontale nel cassetto o su ripiano con carta velina all’interno e la catena avvolta separatamente in un sacchettino morbido.',
      stainTip: 'Spazzolare delicatamente con rullo levapelucchi a bassa adesività per mantenere pulita la superficie opaca.',
    },
  },
  {
    id: 'porta-cellulare-sabbia',
    slug: 'porta-cellulare-sabbia',
    title: 'Porta Cellulare Tracolla Sabbia',
    subtitle: 'Custodia antiurto in cordino di cotone a punto termico con patta e bottone a pressione',
    category: 'Porta Cellulari',
    difficulty: 'Principiante',
    dimensions: 'L 11,5 cm × H 18,5 cm × P 2 cm',
    imageUrl: '/src/assets/images/pouch_phone_crochet_1796209398988.jpg',
    fallbackMotif: 'pouch',
    yarn: {
      name: 'Cordino di Cotone Ritorto Naturale',
      composition: '100% Cotone pettinato a 3 capi ritorti',
      thickness: '3,0 mm',
      weightGrams: 160,
      lengthMeters: 155,
      gauge10cm: '16 maglie × 18 giri a maglia bassa fitta',
      colorway: 'Sabbia Calda',
    },
    hook: {
      primaryMm: '3,5 mm',
      secondaryMm: '3,0 mm (per tracolla intrecciata antitorsione)',
      handleType: 'Ergonomico rivestito in silicone per lavorare il cotone ritorto compatto',
      tensionNote: 'Il punto deve risultare abbastanza denso da proteggere lo schermo senza necessitare di imbottitura aggiuntiva.',
    },
    materials: [
      {
        id: 'm1',
        name: 'Cordino cotone 3 mm (rocca da 200 g)',
        specification: '1 rocca Sabbia Calda (sufficiente anche per tracolla)',
        quantity: 1,
        unitLabel: 'rocca',
        unitCostEur: 6.4,
        group: 'Filato',
      },
      {
        id: 'm2',
        name: 'Bottone automatico a pressione in ottone',
        specification: 'Ø 15 mm finitura ottone anticato cucibile',
        quantity: 1,
        unitLabel: 'pz',
        unitCostEur: 1.5,
        group: 'Minuteria',
      },
      {
        id: 'm3',
        name: 'Mini moschettoni o anelli laterali (opzionale)',
        specification: '2 micro anelli 12 mm per tracolla staccabile',
        quantity: 2,
        unitLabel: 'pz',
        unitCostEur: 1.2,
        group: 'Minuteria',
      },
    ],
    timeBreakdown: {
      totalHours: 2.5,
      phases: [
        { label: 'Tasca tubolare in tondo senza cuciture', minutes: 80 },
        { label: 'Patta rettangolare, bottone e tracolla rumena', minutes: 70 },
      ],
    },
    schema: {
      diagramType: 'linear-grid',
      caption: 'Tasca continua in tondo dal fondo + patta superiore in andata e ritorno',
      symbols: [
        STITCH_SYMBOLS_LIBRARY.ch,
        STITCH_SYMBOLS_LIBRARY.sc,
        STITCH_SYMBOLS_LIBRARY.slst,
      ],
      rounds: [
        { round: 'Avvio fondo', stitches: 34, pattern: 'Avviare 16 CAT. Lavorare 15 MB su un lato, 2 MB nell’ultima, 15 MB sul lato opposto, 2 MB nella prima = 34 MB' },
        { round: 'Giri 2 – 28 (Tasca)', stitches: 34, pattern: '34 MB a spirale continua fino a coprire interamente l’altezza dello smartphone + 1 cm' },
        { round: 'Righe 1 – 10 (Patta posteriore)', stitches: 16, pattern: 'Lavorare solo sulle 16 maglie centrali posteriori in andata e ritorno a MB' },
        { round: 'Rifinitura', stitches: 34, pattern: 'Bordatura continua con MBSS lungo i margini della patta per arrotondarli' },
      ],
    },
    steps: [
      {
        stepNumber: 1,
        phase: 'Tasca',
        title: 'Avvio e corpo tubolare su misura',
        instruction: 'Misura la larghezza del telefono con cover e avvia catenelle pari a tale misura (16 CAT per formati standard 6,1–6,7 pollici). Lavora attorno alla catenella ottenendo 34 MB e sali in spirale per 27 giri finché lo smartphone entra con 1 cm di margine.',
        tip: 'Prova il telefono dentro la custodia intorno al giro 10 per verificare che aderisca senza forzare i bordi.',
        estimatedMinutes: 80,
      },
      {
        stepNumber: 2,
        phase: 'Patta e Tracolla',
        title: 'Patta frontale, chiusura e cordone rumeno',
        instruction: 'Sulle 16 maglie posteriori esegui 10 righe di andata e ritorno a maglia bassa. Bordatura perimetrale con maglia bassissima. Per la tracolla (115 cm) esegui il cordone rumeno a uncinetto 3,0 mm che non si allunga sotto il peso del telefono.',
        tip: 'Cuci il bottone a pressione fissando entrambi gli strati della maglia bassa con filo di cotone doppio.',
        estimatedMinutes: 70,
      },
    ],
    care: {
      summary: 'Il cotone ritorto naturale è resistente allo sfregamento ma può trattenere polvere e sebo dalle mani lungo la patta.',
      washing: 'Lavaggio a mano a 30°C con sapone neutro. Risciacquare abbondantemente in acqua fredda per non alterare il colore sabbia.',
      dryingAndBlocking: 'Inserire all’interno un blocco di cartone foderato di carta assorbente nella misura esatta dello smartphone per mantenere il profilo piatto durante l’asciugatura.',
      hardwareAndLining: 'Asciugare subito con un panno morbido il bottone automatico in ottone dopo il risciacquo.',
      storage: 'Tenere lontano da capi scuri che possono stingere per sfregamento; riporre disteso.',
      stainTip: 'Per l’alone da uso quotidiano sulla patta applicare schiuma di sapone di Marsiglia a secco e tamponare.',
    },
  },
  {
    id: 'portafoglio-ardesia',
    slug: 'portafoglio-bustina-ardesia',
    title: 'Portafoglio Bustina Ardesia',
    subtitle: 'Portatessere e portamonete rigido a doppio filo di cotone mercerizzato con patta e bottone',
    category: 'Portafogli',
    difficulty: 'Intermedio',
    dimensions: 'L 12,5 cm × H 8,5 cm × P 1,8 cm',
    imageUrl: '/src/assets/images/wallet_crochet_clasp_1796209399726.jpg',
    fallbackMotif: 'wallet',
    yarn: {
      name: 'Cotone Mercerizzato Cablè n. 3 (lavorato a 2 capi)',
      composition: '100% Cotone egiziano gasato e mercerizzato',
      thickness: 'Doppio filo (~2,2 mm equivalenti)',
      weightGrams: 100,
      lengthMeters: 200,
      gauge10cm: '22 maglie × 25 righe a maglia bassa compatta',
      colorway: 'Blu Ardesia Profondo',
    },
    hook: {
      primaryMm: '3,0 mm',
      secondaryMm: '2,5 mm (per impunture laterali e tasca interna)',
      handleType: 'Manico in legno tornito con punta in acciaio/alluminio',
      tensionNote: 'Lavorare molto fitto: le tessere non devono intravedersi tra un punto e l’altro.',
    },
    materials: [
      {
        id: 'm1',
        name: 'Cotone Cablè n. 3 (gomitoli da 50 g / 100 m)',
        specification: '2 gomitoli Blu Ardesia per lavorare a doppio capo',
        quantity: 2,
        unitLabel: 'gomitoli',
        unitCostEur: 4.2,
        group: 'Filato',
      },
      {
        id: 'm2',
        name: 'Bottone automatico anticato Ø 14 mm',
        specification: 'Ottone brunito ad incastro o cucibile',
        quantity: 1,
        unitLabel: 'pz',
        unitCostEur: 1.6,
        group: 'Minuteria',
      },
      {
        id: 'm3',
        name: 'Tela termoadesiva o fodera cotone leggera',
        specification: 'Ritaglio interno 20 × 12 cm per separatore carte/monete',
        quantity: 1,
        unitLabel: 'taglio',
        unitCostEur: 1.8,
        group: 'Finitura',
      },
    ],
    timeBreakdown: {
      totalHours: 3.5,
      phases: [
        { label: 'Pannello principale doppiato a doppio filo', minutes: 120 },
        { label: 'Divisorio interno, cucitura laterale a punto materasso e bottone', minutes: 90 },
      ],
    },
    schema: {
      diagramType: 'linear-grid',
      caption: 'Struttura pieghevole a bustina con divisorio interno e patta stondata',
      symbols: [
        STITCH_SYMBOLS_LIBRARY.ch,
        STITCH_SYMBOLS_LIBRARY.sc,
        STITCH_SYMBOLS_LIBRARY.dec,
        STITCH_SYMBOLS_LIBRARY.slst,
      ],
      rounds: [
        { round: 'Avvio (doppio filo)', stitches: 26, pattern: '26 CAT + 1 CAT di volta (larghezza finale 12,5 cm)' },
        { round: 'Righe 1 – 42 (Corpo pieghevole)', stitches: 26, pattern: '26 MB in costa normale fitta per ottenere un rettangolo 12,5 × 20 cm' },
        { round: 'Righe 43 – 50 (Patta)', stitches: 22, pattern: 'Diminuire 1 maglia ai lati ogni 2 righe per sagomare l’angolo arrotondato della patta' },
        { round: 'Divisorio interno', stitches: 24, pattern: 'Rettangolo separato 24 MB × 15 righe da cucire tra il fronte e il retro' },
      ],
    },
    steps: [
      {
        stepNumber: 1,
        phase: 'Struttura',
        title: 'Tessitura rigida a doppio capo',
        instruction: 'Prendi i capi dai due gomitoli contemporaneamente e avvia 26 catenelle con uncinetto 3,0 mm. Lavora 42 righe a maglia bassa compatta, poi prosegui per altre 8 righe sagomando la patta con 1 diminuzione all’inizio e alla fine delle righe dispari.',
        tip: 'Unendo due fili di cotone mercerizzato invece di un filo singolo grosso ottieni una trama piatta, resistente come il cuoio tessile.',
        estimatedMinutes: 120,
      },
      {
        stepNumber: 2,
        phase: 'Interno e Finitura',
        title: 'Cucitura invisibile e scomparto portamonete',
        instruction: 'Piega i primi 8 cm del pannello verso l’interno, inserisci il divisorio centrale e cuci i due fianchi laterali con ago da lana e punto materasso (o a maglia bassissima con uncinetto 2,5 mm). Fissa il bottone automatico centrato sulla patta.',
        tip: 'Se aggiungi la fodera in cotone leggero, bloccala con punti nascosti lungo la cucitura dei fianchi in modo che le monete non scivolino negli angoli.',
        estimatedMinutes: 90,
      },
    ],
    care: {
      summary: 'Il cotone egiziano mercerizzato resiste all’usura continua in tasca o in borsa senza fare pallini (anti-pilling).',
      washing: 'Lavare delicatamente a mano in acqua fredda o tiepida (30°C) con sapone liquido per capi scuri, evitando lunghi ammolli.',
      dryingAndBlocking: 'Tamponare con panno pulito e inserire due carte plastificate vecchie avvolte in carta da forno all’interno durante l’asciugatura per ripristinare la forma squadrata.',
      hardwareAndLining: 'Asciugare con cura il bottone automatico brunito; non stirare mai direttamente sopra la minuteria metallica.',
      storage: 'Evitare di sovraccaricare con mazzi di chiavi per non deformare permanentemente le maglie laterali.',
      stainTip: 'Passare un panno umido con acqua distillata per rinfrescare la lucentezza naturale della mercerizzazione.',
    },
  },
  {
    id: 'cesto-lino-corda',
    slug: 'cesto-contenitore-lino',
    title: 'Cesto Organizzatore Lino',
    subtitle: 'Contenitore autoportante bicolore in corda di cotone 5 mm con manici integrati',
    category: 'Cesti',
    difficulty: 'Principiante',
    dimensions: 'Ø 28 cm × H 20 cm',
    imageUrl: '/src/assets/images/basket_crochet_jute_1796209399929.jpg',
    fallbackMotif: 'basket',
    yarn: {
      name: 'Corda in Cotone Riciclato Intrecciato',
      composition: '80% Cotone riciclato, 20% Poliestere anima interna',
      thickness: '5,0 mm',
      weightGrams: 750,
      lengthMeters: 150,
      gauge10cm: '9 maglie × 10 giri a maglia bassa centrata (punto maglione)',
      colorway: 'Ecrù Naturale + Base Antracite',
    },
    hook: {
      primaryMm: '8,0 mm',
      secondaryMm: '7,0 mm (per il bordo superiore di chiusura)',
      handleType: 'Uncinetto leggero in plastica dura o legno levigato per grossi calibri',
      tensionNote: 'Inserire l’uncinetto esattamente tra le due gambette della V della maglia bassa sottostante (punto waistcoat) per rendere le pareti rigide come vimini.',
    },
    materials: [
      {
        id: 'm1',
        name: 'Corda cotone 5 mm Ecrù Naturale (100 m)',
        specification: '1 rocca grande da 550 g',
        quantity: 1,
        unitLabel: 'rocca',
        unitCostEur: 12.5,
        group: 'Filato',
      },
      {
        id: 'm2',
        name: 'Corda cotone 5 mm Antracite (50 m)',
        specification: '1 rocca media per base e fascia inferiore',
        quantity: 1,
        unitLabel: 'rocca',
        unitCostEur: 6.9,
        group: 'Filato',
      },
      {
        id: 'm3',
        name: 'Marcapunti apribili grandi',
        specification: 'Per segnare inizio giro e posizione simmetrica manici',
        quantity: 4,
        unitLabel: 'pz',
        unitCostEur: 0.4,
        group: 'Minuteria',
      },
    ],
    timeBreakdown: {
      totalHours: 3.0,
      phases: [
        { label: 'Fondo piatto circolare in antracite', minutes: 55 },
        { label: 'Cambio colore e pareti verticali autoportanti', minutes: 85 },
        { label: 'Aperture manici integrati e bordo rigido', minutes: 40 },
      ],
    },
    schema: {
      diagramType: 'radial-bag',
      caption: 'Base circolare con aumenti sfalsati + pareti a punto maglione e manici integrati',
      symbols: [
        STITCH_SYMBOLS_LIBRARY.mr,
        STITCH_SYMBOLS_LIBRARY.sc,
        STITCH_SYMBOLS_LIBRARY.inc,
        STITCH_SYMBOLS_LIBRARY.ch,
        STITCH_SYMBOLS_LIBRARY.slst,
      ],
      rounds: [
        { round: 'Giro 1 (Antracite)', stitches: 6, pattern: 'Anello Magico con 6 MB' },
        { round: 'Giri 2 – 9 (Base Ø 28 cm)', stitches: 54, pattern: 'Aumentare 6 MB per giro sfalsando gli aumenti nei giri pari fino a 54 MB' },
        { round: 'Giro 10 (Angolo di salita)', stitches: 54, pattern: '54 MB lavorate nella costa posteriore e nella terza asola sul retro (Antracite)' },
        { round: 'Giri 11 – 12', stitches: 54, pattern: '54 MB a punto maglione in Antracite, poi cambio colore ad Ecrù' },
        { round: 'Giri 13 – 22 (Corpo Ecrù)', stitches: 54, pattern: '54 MB centrate (tra le gambe della V)' },
        { round: 'Giro 23 (Asola manici)', stitches: 54, pattern: '10 MB, 7 CAT (saltare 7 maglie), 20 MB, 7 CAT (saltare 7 maglie), 10 MB' },
        { round: 'Giro 24 – 25', stitches: 54, pattern: 'Lavorare 7 MB sopra ogni arco da 7 CAT, poi 1 giro finale di MBSS con uncinetto 7,0 mm' },
      ],
    },
    steps: [
      {
        stepNumber: 1,
        phase: 'Base',
        title: 'Disco piatto senza effetto esagono',
        instruction: 'Con il cordone antracite avvia un anello magico con 6 MB. Nei giri da 2 a 9 aumenta di 6 maglie per giro ma nei giri pari dividi il primo gruppo (es. 1 MB, 1 AUM, poi *2 MB, 1 AUM*) così il cerchio resta perfettamente tondo e piatto.',
        tip: 'Appoggia spesso il disco sul tavolo: se ondula significa che la tensione è troppo morbida, scendi all’uncinetto da 7,0 mm.',
        estimatedMinutes: 55,
      },
      {
        stepNumber: 2,
        phase: 'Pareti',
        title: 'Salita a punto maglione (Waistcoat)',
        instruction: 'Al giro 10 lavora nella costa posteriore più il trattino dietro per formare uno spigolo rigido. Dopo 2 giri in antracite passa all’ecrù nell’ultima chiusura di maglia e prosegui inserendo l’uncinetto al centro esatto delle V anteriori.',
        tip: 'Non preoccuparti se l’uncinetto 8,0 mm sembra stretto: è proprio la compattezza di questo punto che rende il cesto autoportante senza cartoni interni.',
        estimatedMinutes: 85,
      },
      {
        stepNumber: 3,
        phase: 'Manici',
        title: 'Intaglio manici e bordo di tenuta',
        instruction: 'Al giro 23 conta con precisione i punti simmetrici e crea due aperture da 7 catenelle saltando 7 maglie. Al giro successivo ingloba le catenelle con 7 maglie basse ben tese e chiudi l’intero bordo con un giro di maglia bassissima.',
        tip: 'Se usato in bagno o ingresso come svuotatasche, puoi rivestire la base interna con un disco di sughero da 2 mm removibile.',
        estimatedMinutes: 40,
      },
    ],
    care: {
      summary: 'La corda in cotone riciclato con anima in poliestere mantiene una rigidità strutturale elevata e si pulisce facilmente a secco o a mano.',
      washing: 'Spazzolare regolarmente con spazzola morbida per abiti. In caso di sporco diffuso, lavare a mano in acqua fredda (max 30°C) senza centrifuga.',
      dryingAndBlocking: 'Scolare bene premendo tra due teli asciutti e far asciugare capovolto sopra una pentola o scatola cilindrica di Ø 26–28 cm per mantenere le pareti diritte.',
      hardwareAndLining: 'Nessuna minuteria metallica presente: struttura 100% tessile resistente anche in ambienti umidi come il bagno.',
      storage: 'Impilabile con cesti di misure diverse o conservabile con carta velina all’interno.',
      stainTip: 'Per macchie fresche su ecrù usare immediatamente acqua frizzante e bicarbonato tamponando senza strofinare.',
    },
  },
  {
    id: 'addobbi-brina-cotone',
    slug: 'addobbi-brina-cotone',
    title: 'Sottobicchiere & Stella Brina',
    subtitle: 'Set coordinato di addobbi per la casa, stelle decorative e sottobicchieri smerlati in cotone',
    category: 'Addobbi',
    difficulty: 'Intermedio',
    dimensions: 'Sottobicchiere Ø 11 cm · Stella Ø 10 cm',
    imageUrl: '/src/assets/images/jewelry_decor_crochet_1796209400445.jpg',
    fallbackMotif: 'decor',
    yarn: {
      name: 'Cotone Mercerizzato Ritorto n. 5',
      composition: '100% Cotone egiziano pettinato',
      thickness: 'n. 5 (circa 1,2 mm)',
      weightGrams: 50,
      lengthMeters: 125,
      gauge10cm: '28 maglie × 32 righe a maglia bassa',
      colorway: 'Avorio Naturale',
    },
    hook: {
      primaryMm: '2,0 mm',
      secondaryMm: '1,75 mm (per punte nitide delle stelle)',
      handleType: 'Uncinetto in acciaio con impugnatura ergonomica per filati sottili',
      tensionNote: 'Tensione regolare: i punti alti non devono risultare molli per far aprire bene i ventagli.',
    },
    materials: [
      {
        id: 'm1',
        name: 'Cotone Mercerizzato n. 5 (gomitolo 50 g)',
        specification: '1 gomitolo Avorio (realizza 4 sottobicchieri + 4 stelle)',
        quantity: 1,
        unitLabel: 'gomitolo',
        unitCostEur: 3.8,
        group: 'Filato',
      },
      {
        id: 'm2',
        name: 'Appretto naturale o colla vinilica diluita',
        specification: 'Per irrigidire le stelle sospese (50 ml acqua + 25 ml vinilica)',
        quantity: 1,
        unitLabel: 'flaconcino',
        unitCostEur: 1.2,
        group: 'Finitura',
      },
      {
        id: 'm3',
        name: 'Spilli inox e tavoletta di bloccaggio',
        specification: 'Per mettere in forma le punte durante l’asciugatura',
        quantity: 1,
        unitLabel: 'set base',
        unitCostEur: 0.0,
        group: 'Struttura',
      },
    ],
    timeBreakdown: {
      totalHours: 2.0,
      phases: [
        { label: 'Lavorazione 2 sottobicchieri smerlati', minutes: 55 },
        { label: 'Lavorazione 2 stelle a 8 punte e bloccaggio ad appretto', minutes: 65 },
      ],
    },
    schema: {
      diagramType: 'star-mandala',
      caption: 'Mandala radiale a 12 ventagli (sottobicchiere) e stella geometrica a 8 punte',
      symbols: [
        STITCH_SYMBOLS_LIBRARY.mr,
        STITCH_SYMBOLS_LIBRARY.ch,
        STITCH_SYMBOLS_LIBRARY.sc,
        STITCH_SYMBOLS_LIBRARY.hdc,
        STITCH_SYMBOLS_LIBRARY.dc,
        STITCH_SYMBOLS_LIBRARY.slst,
      ],
      rounds: [
        { round: 'Giro 1 (Stella / Centro)', stitches: 16, pattern: 'AM con 3 CAT + 15 MA chiuse con MBSS = 16 MA' },
        { round: 'Giro 2 (Archetti)', stitches: 24, pattern: '*1 MB, 3 CAT, saltare 1 MA* × 8 archetti' },
        { round: 'Giro 3 (Punte Stella)', stitches: 64, pattern: 'In ogni archetto: 1 MB, 1 MMA, 1 MA, picot di 3 CAT, 1 MA, 1 MMA, 1 MB' },
        { round: 'Sottobicchiere Giro 1-3', stitches: 36, pattern: 'AM 12 MA → Giro 2: *1 MA, 1 CAT* × 12 → Giro 3: 2 MA per archetto + 1 CAT' },
        { round: 'Sottobicchiere Giro 4-5', stitches: 60, pattern: 'Giro 4: 3 MA per archetto → Giro 5: ventagli da 6 MA alternati a 1 MBSS' },
      ],
    },
    steps: [
      {
        stepNumber: 1,
        phase: 'Sottobicchiere',
        title: 'Centro traforato e bordo a ventagli',
        instruction: 'Avvia 12 maglie alte nell’anello magico. Nei giri 2, 3 e 4 aumenta progressivamente i gruppi di maglie alte negli archetti separati da 1 catenella. Al giro 5 lavora ventagli da 6 maglie alte in ogni spazio intervallati da una maglia bassissima per formare le onde.',
        tip: 'Per il sottobicchiere non serve inamidatura rigida: basta una leggera stiratura a vapore sotto un panno.',
        estimatedMinutes: 55,
      },
      {
        stepNumber: 2,
        phase: 'Stella Decorativa',
        title: 'Punte geometriche e bloccaggio rigido',
        instruction: 'Lavora gli 8 archetti di base, poi forma ogni punta crescendo gradualmente (MB, MMA, MA, picot di 3 catenelle, MA, MMA, MB). Immergi la stella in una soluzione di acqua e colla vinilica 2:1, strizza delicatamente e fissala con spilli inox su una tavoletta di sughero tirando bene gli 8 picot.',
        tip: 'Se preferisci un addobbo lavabile nel tempo, sostituisci la colla vinilica con sciroppo concentrato di acqua e zucchero bollito.',
        estimatedMinutes: 65,
      },
    ],
    care: {
      summary: 'I sottobicchieri sono lavabili frequentemente; gli addobbi inamidati a colla vinilica vanno invece spolverati a secco.',
      washing: 'Sottobicchieri: lavabili a mano o in lavatrice a 40°C dentro retina. Addobbi inamidati a zucchero: se lavati, vanno poi ri-inamidati.',
      dryingAndBlocking: 'Asciugare i sottobicchieri stesi su panno asciutto e stirare a vapore medio (cotone) per distendere i ventagli.',
      hardwareAndLining: 'Usare sempre spilli in acciaio inox durante il bloccaggio per evitare macchie di ruggine sul cotone avorio.',
      storage: 'Conservare le stelle impilate tra fogli di carta velina in una scatola rigida per evitare di piegare le punte.',
      stainTip: 'Per macchie di caffè o tè sui sottobicchieri immergere 20 minuti in acqua tiepida e percarbonato prima del lavaggio.',
    },
  },
  {
    id: 'orecchini-goccia-avorio',
    slug: 'orecchini-goccia-avorio',
    title: 'Orecchini Goccia d’Avorio',
    subtitle: 'Bigiotteria tessile leggera in filo finissimo n. 12 con montatura in ottone anallergico',
    category: 'Bigiotteria',
    difficulty: 'Intermedio',
    dimensions: 'H 4,8 cm × L 2,8 cm (peso 3 g al paio)',
    fallbackMotif: 'jewelry',
    yarn: {
      name: 'Cotone Finissimo da Pizzo n. 12',
      composition: '100% Cotone Makò egiziano doppio ritorto',
      thickness: 'n. 12 (circa 0,7 mm)',
      weightGrams: 15,
      lengthMeters: 65,
      gauge10cm: 'Micro-lavorazione compatta su anello vuoto',
      colorway: 'Avorio Perla',
    },
    hook: {
      primaryMm: '1,25 mm',
      secondaryMm: '1,00 mm (per nascondere le code con precisione)',
      handleType: 'Uncinetto fine in acciaio con cappuccio salvapunta',
      tensionNote: 'Ogni punto deve risultare molto serrato e uniforme per dare corpo alla goccia senza appesantirla.',
    },
    materials: [
      {
        id: 'm1',
        name: 'Cotone Makò n. 12 (1 gomitolo da 50 g basta per 8 paia)',
        specification: 'Quota consumata per 1 paio (~15 g)',
        quantity: 1,
        unitLabel: 'quota filo',
        unitCostEur: 1.5,
        group: 'Filato',
      },
      {
        id: 'm2',
        name: 'Monachelle e anellini in ottone anallergico',
        specification: '2 monachelle + 2 anellini apribili 5 mm nickel-free',
        quantity: 1,
        unitLabel: 'coppia',
        unitCostEur: 1.8,
        group: 'Minuteria',
      },
      {
        id: 'm3',
        name: 'Appretto spray o resina leggera opaca',
        specification: 'Finitura protettiva antisporco',
        quantity: 1,
        unitLabel: 'applicazione',
        unitCostEur: 0.4,
        group: 'Finitura',
      },
    ],
    timeBreakdown: {
      totalHours: 1.5,
      phases: [
        { label: 'Lavorazione coppia di gocce simmetriche', minutes: 55 },
        { label: 'Inamidatura, asciugatura e montaggio pinze', minutes: 35 },
      ],
    },
    schema: {
      diagramType: 'teardrop-jewelry',
      caption: 'Goccia asimmetrica progressiva su anello di catenelle (2 giri graduati)',
      symbols: [
        STITCH_SYMBOLS_LIBRARY.ch,
        STITCH_SYMBOLS_LIBRARY.slst,
        STITCH_SYMBOLS_LIBRARY.sc,
        STITCH_SYMBOLS_LIBRARY.hdc,
        STITCH_SYMBOLS_LIBRARY.dc,
      ],
      rounds: [
        { round: 'Anello interno', stitches: 28, pattern: 'Avviare 28 CAT e chiudere in tondo a MBSS facendo attenzione a non torcere' },
        { round: 'Giro 1 (Gradazione)', stitches: 36, pattern: '4 MBSS (punta alta), 4 MB, 5 MMA, 10 MA (base tonda), 5 MMA, 4 MB, 4 MBSS' },
        { round: 'Giro 2 (Volume goccia)', stitches: 42, pattern: 'Ripetere la gradazione aggiungendo 6 aumenti concentrati nella parte inferiore a MA' },
        { round: 'Giro 3 (Orlo gambero / MBSS)', stitches: 42, pattern: '42 MBSS sul bordo esterno + occhiello superiore da 2 CAT per l’anellino' },
      ],
    },
    steps: [
      {
        stepNumber: 1,
        phase: 'Tessitura',
        title: 'Gradazione dei punti per creare la goccia',
        instruction: 'Avvia 28 catenelle con uncinetto 1,25 mm e chiudi in cerchio. Nel Giro 1 lavora punti di altezza crescente partendo dall’alto (maglia bassissima, maglia bassa, mezza maglia alta) fino alla pancia inferiore tutta a maglia alta, poi scendi simmetricamente.',
        tip: 'Lavora entrambi gli orecchini uno subito dopo l’altro per garantire che la tensione della mano sia identica e le due gocce risultino speculari.',
        estimatedMinutes: 55,
      },
      {
        stepNumber: 2,
        phase: 'Montaggio',
        title: 'Inamidatura invisibile e fissaggio monachelle',
        instruction: 'Nascondi le code di filo dentro la trama con ago sottile da cucito. Vaporizza o spennella leggermente con appretto trasparente, lascia asciugare in piano premendo sotto un peso avvolto in carta da forno. Apri lateralmente gli anellini con pinza a becchi piatti e aggancia le monachelle.',
        tip: 'Non aprire mai l’anellino tirandolo verso l’esterno a cerchio: ruota sempre i due capi lateralmente per mantenerne la rotondità.',
        estimatedMinutes: 35,
      },
    ],
    care: {
      summary: 'La bigiotteria tessile è leggerissima ma assorbe profumi e creme se indossata subito dopo l’applicazione.',
      washing: 'Se necessario, tamponare solo la parte in cotone con cotton fioc inumidito in acqua tiepida e sapone neutro, evitando la minuteria.',
      dryingAndBlocking: 'Asciugare in piano tra due fogli di carta assorbente; ripassare un velo di ferro tiepido protetto da fazzoletto di cotone.',
      hardwareAndLining: 'Togliere sempre prima di doccia, piscina o mare per non ossidare l’ottone; lucidare le monachelle con panno specifico per metalli.',
      storage: 'Appendere su un portaorecchini oppure conservare in bustine richiudibili individuali al riparo dall’umidità.',
      stainTip: 'Spruzzare profumo e lacca sempre prima di indossare gli orecchini all’uncinetto.',
    },
  },
];

export const YARN_HOOK_GUIDE: YarnHookReference[] = [
  {
    id: 'thai-cord',
    yarnName: 'Cordino Thai / Swan',
    composition: '100% Polipropilene ritorto',
    diameterOrTitle: '2,0 – 3,0 mm',
    recommendedHookMm: '3,5 – 4,5 mm',
    gauge10x10: '18 m × 20 giri (MB)',
    stiffness: 'Alta (autoportante)',
    idealProjects: 'Borse secchiello, tracolle strutturate, pochette rigide',
    avgPricePerKgEur: '€ 26 – € 32 / kg',
    notes: 'Idrorepellente e leggero. Bruciare leggermente le punte al taglio per sigillare.',
  },
  {
    id: 'fettuccia-lycra',
    yarnName: 'Fettuccia Elastica / Lycra',
    composition: '90% Cotone / 10% Elastan',
    diameterOrTitle: '7 – 9 mm',
    recommendedHookMm: '6,5 – 8,0 mm',
    gauge10x10: '11 m × 12 righe (MB)',
    stiffness: 'Media-Alta',
    idealProjects: 'Clutch da sera, mini bag veloci, cestini bassi',
    avgPricePerKgEur: '€ 22 – € 28 / kg',
    notes: 'Lavorazione molto rapida. Evitare di tirare troppo il filo durante la lavorazione.',
  },
  {
    id: 'rafia-cellulosa',
    yarnName: 'Rafia Naturale di Cellulosa',
    composition: '100% Fibra vegetale (Viscosa)',
    diameterOrTitle: 'Nastro 4 – 5 mm',
    recommendedHookMm: '4,0 – 5,0 mm',
    gauge10x10: '15 m × 16 righe (MB)',
    stiffness: 'Media (si modella a vapore)',
    idealProjects: 'Tote bag estive, cappelli, shopper traforate',
    avgPricePerKgEur: '€ 55 – € 68 / kg',
    notes: 'Teme l’immersione in acqua. Richiede sempre fodera interna sui punti traforati.',
  },
  {
    id: 'corda-cotone',
    yarnName: 'Corda in Cotone Intrecciato',
    composition: '80% Cotone riciclato / 20% Poliestere',
    diameterOrTitle: '4,5 – 5,5 mm',
    recommendedHookMm: '7,0 – 9,0 mm',
    gauge10x10: '9 m × 10 giri (Waistcoat)',
    stiffness: 'Molto Alta',
    idealProjects: 'Cesti organizzatori, svuotatasche, sottopentola',
    avgPricePerKgEur: '€ 18 – € 24 / kg',
    notes: 'Con il punto maglione (waistcoat) sta in piedi senza alcun supporto interno.',
  },
  {
    id: 'cotone-cable',
    yarnName: 'Cotone Mercerizzato Cablè',
    composition: '100% Cotone egiziano gasato',
    diameterOrTitle: 'n. 3 – n. 5 (1–1,5 mm)',
    recommendedHookMm: '2,0 – 3,0 mm (doppio filo)',
    gauge10x10: '22–28 m × 25–32 righe',
    stiffness: 'Media (alta a doppio filo)',
    idealProjects: 'Portafogli, porta cellulari, sottobicchieri, addobbi',
    avgPricePerKgEur: '€ 65 – € 85 / kg',
    notes: 'Superficie lucida e anti-pilling. Ottimo per piccoli accessori ad alta usura.',
  },
  {
    id: 'cotone-pizzo',
    yarnName: 'Cotone Finissimo da Pizzo',
    composition: '100% Cotone Makò ritorto',
    diameterOrTitle: 'n. 12 – n. 16 (0,6–0,8 mm)',
    recommendedHookMm: '1,00 – 1,50 mm',
    gauge10x10: '36+ m × 40 righe',
    stiffness: 'Bassa (richiede appretto)',
    idealProjects: 'Orecchini, collane, spille botaniche, micro-addobbi',
    avgPricePerKgEur: '€ 80 – € 110 / kg',
    notes: 'Richiede inamidatura finale ad appretto o colla diluita per mantenere il disegno aperto.',
  },
];
