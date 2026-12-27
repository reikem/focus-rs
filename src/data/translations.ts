export type LanguageCode = 'es' | 'en' | 'it' | 'de' | 'ja' | 'zh' | 'pt' | 'hi';

export interface LanguageOption {
  code: LanguageCode;
  short: string;
  nativeName: string;
}

export const LANGUAGES: LanguageOption[] = [
  {code: 'es', short: 'ES', nativeName: 'Español'},
  {code: 'en', short: 'EN', nativeName: 'English'},
  {code: 'it', short: 'IT', nativeName: 'Italiano'},
  {code: 'de', short: 'DE', nativeName: 'Deutsch'},
  {code: 'ja', short: 'JA', nativeName: '日本語'},
  {code: 'zh', short: 'ZH', nativeName: '中文'},
  {code: 'pt', short: 'PT', nativeName: 'Português'},
  {code: 'hi', short: 'HI', nativeName: 'हिन्दी'},
];

export interface TranslationContent {
  nav: {
    motor: string;
    colors: string;
    aero: string;
    drive: string;
    cabin: string;
    gallery: string;
    openMenu: string;
    closeMenu: string;
  };
  controls: {
    lightsOn: string;
    daylight: string;
    language: string;
    switchToLight: string;
    switchToDark: string;
  };
  hero: {
    edition: string;
    awd: string;
    headline: string;
    description: string;
    powerLabel: string;
    accelLabel: string;
    gearboxLabel: string;
    gearboxValue: string;
    scrollPrompt: string;
  };
  engine: {
    kicker: string;
    title: string;
    description: string;
    metrics: {label: string; detail: string}[];
    notes: {title: string; description: string}[];
  };
  colors: {
    kicker: string;
    title: string;
    description: string;
    activeLabel: string;
    appliedNote: string;
    finishes: Record<'metallic' | 'solid' | 'limited', string>;
  };
  orbit: {
    kicker: string;
    title: string;
    description: string;
    dragHint: string;
    frontLabel: string;
    sideLabel: string;
    rearLabel: string;
    detailLabel: string;
    autoHint: string;
  };
  aero: {
    kicker: string;
    title: string;
    description: string;
    rearProofKicker: string;
    rearProofTitle: string;
    rearProofDescription: string;
    rotorsLabel: string;
    wheelsLabel: string;
    closeCard: string;
    hotspots: {
      title: string;
      subtitle: string;
      description: string;
    }[];
  };
  drive: {
    kicker: string;
    title: string;
    frontAxis: string;
    rearAxis: string;
    frontTorque: string;
    rearTorque: string;
    rduLabel: string;
    diagramTitle: string;
    modes: Record<
      'normal' | 'sport' | 'track' | 'drift',
      {
        tagline: string;
        description: string;
        paramLabels: [string, string, string, string];
        paramValues: [string, string, string, string];
      }
    >;
  };
  cabin: {
    kicker: string;
    title: string;
    description: string;
    highlights: {title: string; detail: string}[];
  };
  specs: {
    kicker: string;
    title: string;
    description: string;
    exploreGallery: string;
    restart: string;
    rows: [string, string][];
    footerEdition: string;
  };
  sound: {
    kicker: string;
    title: string;
    subtitle: string;
    startEngine: string;
    stopEngine: string;
    revHold: string;
    idleState: string;
    offState: string;
    revState: string;
    rpmSliderLabel: string;
    audioNote: string;
  };
  gallery: {
    title: string;
    close: string;
    prev: string;
    next: string;
  };
}

export const TRANSLATIONS: Record<LanguageCode, TranslationContent> = {
  es: {
    nav: {
      motor: 'Motor',
      colors: 'Colores',
      aero: 'Aerodinámica',
      drive: 'Tracción',
      cabin: 'Cabina',
      gallery: 'Galería',
      openMenu: 'Abrir menú',
      closeMenu: 'Cerrar menú',
    },
    controls: {
      lightsOn: 'Luces ON',
      daylight: 'Modo día',
      language: 'Idioma',
      switchToLight: 'Cambiar a modo claro',
      switchToDark: 'Cambiar a modo oscuro con luces encendidas',
    },
    hero: {
      edition: 'Edición 2018',
      awd: 'Tracción integral AWD',
      headline: 'Ford Focus RS',
      description:
        'Ingeniería de rally homologada para el asfalto. Motor 2.3L EcoBoost de 350 caballos, vectorización dinámica de par y chasis calibrado para curva y derrape controlado.',
      powerLabel: 'Potencia',
      accelLabel: '0–100 km/h',
      gearboxLabel: 'Manual',
      gearboxValue: '6 Vel.',
      scrollPrompt: 'Desplaza para explorar',
    },
    engine: {
      kicker: '01. Ingeniería y motor',
      title: 'Bloque 2.3L EcoBoost afinado para respuesta inmediata',
      description:
        'Derivado de la arquitectura de alto desempeño de Ford, el cuatro cilindros incorpora un turbocompresor twin-scroll de mayor caudal, admisión abierta y un intercooler frontal ampliado.',
      metrics: [
        {label: 'Potencia máxima', detail: 'a 6,000 rpm con turbo twin-scroll'},
        {label: 'Torque pico', detail: 'hasta 475 Nm en overboost (15 s)'},
        {label: '0 a 100 km/h', detail: 'con Launch Control y tracción AWD'},
        {label: 'Velocidad máxima', detail: 'calibrada en pista europea'},
      ],
      notes: [
        {
          title: 'Turbo twin-scroll de baja inercia',
          description:
            'Carcasa de compresor más grande e intercooler frontal ampliado para sostener la presión en altas vueltas sin pérdida térmica.',
        },
        {
          title: 'Admisión y escape de alto flujo',
          description:
            'Válvula electrónica en el silenciador trasero que regula la contrapresión y la nota acústica según el modo elegido.',
        },
        {
          title: 'Culata reforzada para pista',
          description:
            'Camisas de hierro fundido y junta metálica multicapa preparadas para ciclos repetidos de carga máxima.',
        },
      ],
    },
    colors: {
      kicker: '02. Colores disponibles',
      title: 'Paleta oficial de fábrica 2018',
      description:
        'Elige un acabado exterior para actualizar la vista previa del vehículo y el acento cromático en todo el recorrido.',
      activeLabel: 'Color activo',
      appliedNote: 'Aplicado al escenario principal y ficha',
      finishes: {
        metallic: 'Pintura metálica',
        solid: 'Pintura sólida brillante',
        limited: 'Edición limitada 2018',
      },
    },
    orbit: {
      kicker: '03. Giro interactivo',
      title: 'Recorre la silueta con el scroll',
      description:
        'El ángulo del vehículo responde continuamente al desplazamiento vertical o al deslizador horizontal para inspeccionar cada vista de estudio.',
      dragHint: 'Desliza para girar manualmente',
      frontLabel: '3/4 Frontal',
      sideLabel: 'Perfil lateral',
      rearLabel: '3/4 Trasera',
      detailLabel: 'Detalle EcoBoost',
      autoHint: 'Sincronizado con scroll',
    },
    aero: {
      kicker: '04. Aerodinámica y diseño exterior',
      title: 'Cada arista dirige el aire, enfría y estabiliza',
      description:
        'Selecciona los puntos numerados sobre la silueta lateral para inspeccionar los componentes de aerodinámica, frenado y chasis.',
      rearProofKicker: 'Detalle posterior · Equilibrio aerodinámico',
      rearProofTitle: 'Sustentación trasera reducida sin lastre innecesario',
      rearProofDescription:
        'El difusor funcional y el alerón elevado trabajan juntos para mantener la zaga asentada al frenar desde más de 200 km/h.',
      rotorsLabel: 'Discos delanteros ventilados',
      wheelsLabel: 'Llantas forjadas negras mate',
      closeCard: 'Cerrar tarjeta',
      hotspots: [
        {
          title: 'Alerón trasero RS',
          subtitle: 'Estabilidad a alta velocidad',
          description:
            'Perfil superior de doble plano diseñado en túnel de viento para reducir la sustentación trasera y equilibrar la carga frontal.',
        },
        {
          title: 'Difusor y doble escape',
          subtitle: 'Extracción de flujo inferior',
          description:
            'Canales verticales que aceleran el aire bajo el piso plano, integrando dos salidas cromadas y luz antiniebla central.',
        },
        {
          title: 'Frenos Brembo 4 pistones',
          subtitle: 'Capacidad térmica constante',
          description:
            'Pinzas monobloque de aluminio pintadas en Nitrous Blue con conductos dedicados de refrigeración.',
        },
        {
          title: 'Llantas forjadas de 19"',
          subtitle: 'Menor masa no suspendida',
          description:
            'Diseño multirradio en aluminio forjado negro mate que agiliza la respuesta de la dirección.',
        },
      ],
    },
    drive: {
      kicker: '05. Tracción total AWD y Drift Mode',
      title: 'Cuatro caracteres desde una sola consola',
      frontAxis: 'EJE DELANTERO',
      rearAxis: 'EJE TRASERO',
      frontTorque: 'Par delantero',
      rearTorque: 'Par trasero (RDU)',
      rduLabel: 'RDU doble embrague',
      diagramTitle: 'Distribución dinámica de par',
      modes: {
        normal: {
          tagline: 'Equilibrio diario con respuesta progresiva',
          description:
            'Prioriza la eficiencia y la tracción predecible en ciudad o lluvia. Suspensión más absorbente y escape discreto.',
          paramLabels: ['Amortiguación', 'Dirección', 'Escape activo', 'Control ESC'],
          paramValues: ['Estándar', 'Confort', 'Cerrado', 'Activo'],
        },
        sport: {
          tagline: 'Agilidad acentuada en carreteras reviradas',
          description:
            'Aumenta la entrega al eje posterior y agiliza la respuesta del acelerador con válvula de escape abierta.',
          paramLabels: ['Amortiguación', 'Dirección', 'Escape activo', 'Control ESC'],
          paramValues: ['Estándar', 'Deportiva', 'Abierto', 'Retrasado'],
        },
        track: {
          tagline: 'Máxima precisión lateral sobre circuito',
          description:
            'Endurece los amortiguadores en un 40% y envía hasta el 70% del par atrás hacia la rueda exterior.',
          paramLabels: ['Amortiguación', 'Dirección', 'Escape activo', 'Control ESC'],
          paramValues: ['Circuito (+40%)', 'Deportiva firme', 'Abierto', 'Modo Sport'],
        },
        drift: {
          tagline: 'Sobreviraje controlado por vectorización AWD',
          description:
            'Los embragues dobles RDU sobre-aceleran la rueda trasera exterior para sostener derrapes fluidos desde el acelerador.',
          paramLabels: ['Amortiguación', 'Dirección', 'Escape activo', 'Control ESC'],
          paramValues: ['Progresiva', 'Ágil (drift)', 'Abierto', 'Permisivo'],
        },
      },
    },
    cabin: {
      kicker: '06. Interior y cabina',
      title: 'Ergonomía construida alrededor del volante',
      description:
        'Materiales funcionales, sujeción lateral de competición y lectura analógica directa para mantener la vista en la trazada.',
      highlights: [
        {
          title: 'Asientos deportivos Recaro',
          detail:
            'Estructura envolvente tapizada en cuero y microfibra Dinamica con costuras en Nitrous Blue.',
        },
        {
          title: 'Trío de relojes auxiliares',
          detail:
            'Lectura periférica inmediata: presión de turbo, temperatura de aceite y presión de aceite.',
        },
        {
          title: 'Transmisión manual de 6 marchas',
          detail:
            'Recorrido corto y pomo en aluminio cepillado junto al volante achatado en cuero perforado.',
        },
      ],
    },
    specs: {
      kicker: 'Ficha técnica · Resumen',
      title: 'Un ícono compacto sin concesiones',
      description:
        'El Ford Focus RS 2018 cierra la tercera generación combinando mecánica analógica, caja manual de seis marchas y tracción integral.',
      exploreGallery: 'Explorar galería',
      restart: 'Reiniciar recorrido',
      footerEdition: 'Edición 2018',
      rows: [
        ['Motor', '2.3L EcoBoost 4 cil. en línea, turbo twin-scroll'],
        ['Potencia / Torque', '350 HP @ 6,000 rpm · 350 lb-ft @ 3,200 rpm'],
        ['Transmisión', 'Manual de 6 velocidades'],
        ['Tracción', 'AWD con vectorización dinámica (RDU)'],
        ['0–100 km/h', '4.7 segundos'],
        ['Velocidad máxima', '266 km/h'],
        ['Frenos delanteros', 'Brembo 4 pistones · discos 350 mm'],
        ['Neumáticos / Llantas', '235/35 R19 forjadas'],
      ],
    },
    sound: {
      kicker: 'Audio interactivo · 2.3L EcoBoost',
      title: 'Escucha el motor antes de partir',
      subtitle: 'Sintetizador en vivo con ralentí, turbina twin-scroll y petardeo en retención.',
      startEngine: 'Encender motor',
      stopEngine: 'Apagar motor',
      revHold: 'Mantén para acelerar',
      idleState: 'Ralentí activo',
      offState: 'Motor apagado',
      revState: 'Acelerando',
      rpmSliderLabel: 'Control manual de revoluciones',
      audioNote: 'Síntesis en tiempo real vía Web Audio API',
    },
    gallery: {
      title: 'Galería Focus RS',
      close: 'Cerrar galería',
      prev: 'Imagen anterior',
      next: 'Siguiente imagen',
    },
  },
  en: {
    nav: {
      motor: 'Engine',
      colors: 'Colors',
      aero: 'Aero',
      drive: 'AWD',
      cabin: 'Cabin',
      gallery: 'Gallery',
      openMenu: 'Open menu',
      closeMenu: 'Close menu',
    },
    controls: {
      lightsOn: 'Lights ON',
      daylight: 'Day mode',
      language: 'Language',
      switchToLight: 'Switch to light mode',
      switchToDark: 'Switch to dark mode with headlights on',
    },
    hero: {
      edition: '2018 Edition',
      awd: 'All-Wheel Drive',
      headline: 'Ford Focus RS',
      description:
        'Rally engineering built for the street. A 350 HP 2.3L EcoBoost engine, dynamic torque vectoring, and a chassis tuned for corner exit and controlled drifts.',
      powerLabel: 'Output',
      accelLabel: '0–100 km/h',
      gearboxLabel: 'Manual',
      gearboxValue: '6-Speed',
      scrollPrompt: 'Scroll to explore',
    },
    engine: {
      kicker: '01. Engineering & Engine',
      title: '2.3L EcoBoost tuned for instant throttle response',
      description:
        'Derived from Ford Performance architecture, the inline-four combines a low-inertia twin-scroll turbocharger, open intake, and enlarged front-mount intercooler.',
      metrics: [
        {label: 'Peak power', detail: 'at 6,000 rpm via twin-scroll turbo'},
        {label: 'Peak torque', detail: 'up to 475 Nm on overboost (15 s)'},
        {label: '0 to 100 km/h', detail: 'with Launch Control and AWD'},
        {label: 'Top speed', detail: 'calibrated on European tracks'},
      ],
      notes: [
        {
          title: 'Low-inertia twin-scroll turbo',
          description:
            'Larger compressor housing and front intercooler maintain boost pressure under repeated track heat loads.',
        },
        {
          title: 'High-flow intake & exhaust',
          description:
            'Electronically controlled exhaust valve adjusts backpressure and acoustic character per drive mode.',
        },
        {
          title: 'Track-reinforced cylinder head',
          description:
            'Cast-iron cylinder liners and multi-layer steel head gasket built for sustained high-load sessions.',
        },
      ],
    },
    colors: {
      kicker: '02. Available Colors',
      title: 'Official 2018 factory palette',
      description:
        'Select an exterior finish to update the vehicle preview and accent tone throughout the experience.',
      activeLabel: 'Selected paint',
      appliedNote: 'Applied across hero stage and spec sheet',
      finishes: {
        metallic: 'Metallic finish',
        solid: 'Gloss solid finish',
        limited: '2018 Limited Edition',
      },
    },
    orbit: {
      kicker: '03. Interactive Orbit',
      title: 'Rotate the silhouette as you scroll',
      description:
        'Camera perspective responds continuously to scroll depth or the horizontal scrubber so you can inspect every studio angle.',
      dragHint: 'Drag slider to rotate manually',
      frontLabel: '3/4 Front',
      sideLabel: 'Side Profile',
      rearLabel: '3/4 Rear',
      detailLabel: 'EcoBoost Detail',
      autoHint: 'Synced to scroll',
    },
    aero: {
      kicker: '04. Aerodynamics & Exterior',
      title: 'Every surface channels air, cools, and stabilizes',
      description:
        'Click the numbered hotspots along the profile to inspect aerodynamics, braking hardware, and forged wheels.',
      rearProofKicker: 'Rear detail · Aero balance',
      rearProofTitle: 'Reduced rear lift without excess drag',
      rearProofDescription:
        'The functional diffuser and roof spoiler keep the rear axle composed under heavy braking from above 200 km/h.',
      rotorsLabel: 'Vented front rotors',
      wheelsLabel: 'Matte black forged alloys',
      closeCard: 'Close card',
      hotspots: [
        {
          title: 'RS Rear Spoiler',
          subtitle: 'High-speed stability',
          description:
            'Wind-tunnel-shaped twin-plane wing reducing rear lift to balance the front splitter.',
        },
        {
          title: 'Diffuser & Dual Exhaust',
          subtitle: 'Underbody flow extraction',
          description:
            'Vertical strakes accelerate underbody airflow around twin chrome exits and center fog lamp.',
        },
        {
          title: 'Brembo 4-Piston Brakes',
          subtitle: 'Consistent thermal bite',
          description:
            'Aluminum monoblock calipers in Nitrous Blue fed by dedicated front cooling ducts.',
        },
        {
          title: '19" Forged Wheels',
          subtitle: 'Lower unsprung mass',
          description:
            'Matte black multi-spoke forged rims sharpening turn-in feedback and damping.',
        },
      ],
    },
    drive: {
      kicker: '05. AWD & Drift Mode',
      title: 'Four distinct characters from one switch',
      frontAxis: 'FRONT AXLE',
      rearAxis: 'REAR AXLE',
      frontTorque: 'Front torque',
      rearTorque: 'Rear torque (RDU)',
      rduLabel: 'Twin-clutch RDU',
      diagramTitle: 'Dynamic torque distribution',
      modes: {
        normal: {
          tagline: 'Daily composure with progressive response',
          description:
            'Prioritizes predictable traction on city roads and wet asphalt with absorbent damping and quiet exhaust.',
          paramLabels: ['Dampers', 'Steering', 'Active exhaust', 'ESC'],
          paramValues: ['Standard', 'Comfort', 'Closed', 'Active'],
        },
        sport: {
          tagline: 'Sharper turn-in for winding roads',
          description:
            'Sends more torque rearward, sharpens throttle response, and opens the exhaust valve.',
          paramLabels: ['Dampers', 'Steering', 'Active exhaust', 'ESC'],
          paramValues: ['Standard', 'Sport', 'Open', 'Delayed'],
        },
        track: {
          tagline: 'Maximum lateral precision on circuit',
          description:
            'Stiffens adaptive dampers by 40% and routes up to 70% torque rearward toward the outside wheel.',
          paramLabels: ['Dampers', 'Steering', 'Active exhaust', 'ESC'],
          paramValues: ['Track (+40%)', 'Firm Sport', 'Open', 'Sport Mode'],
        },
        drift: {
          tagline: 'Controlled oversteer via torque vectoring',
          description:
            'Twin rear clutches overdrive the outer wheel to initiate and hold smooth slides on throttle.',
          paramLabels: ['Dampers', 'Steering', 'Active exhaust', 'ESC'],
          paramValues: ['Progressive', 'Agile (drift)', 'Open', 'Permissive'],
        },
      },
    },
    cabin: {
      kicker: '06. Interior & Cabin',
      title: 'Ergonomics built around the steering wheel',
      description:
        'Purposeful materials, motorsport lateral bolstering, and direct analog gauges keep focus on the apex.',
      highlights: [
        {
          title: 'Recaro Sport Seats',
          detail:
            'Sculpted leather and Dinamica microfiber bolsters finished with Nitrous Blue stitching.',
        },
        {
          title: 'Triple Auxiliary Gauge Pod',
          detail:
            'High-mounted analog cluster displaying turbo boost, oil temperature, and oil pressure.',
        },
        {
          title: '6-Speed Manual Gearbox',
          detail:
            'Short-throw brushed aluminum shifter paired with a flat-bottom perforated leather wheel.',
        },
      ],
    },
    specs: {
      kicker: 'Specifications · Summary',
      title: 'A compact icon without compromise',
      description:
        'The 2018 Ford Focus RS closes out its third generation with analog mechanics, six-speed manual control, and vectoring AWD.',
      exploreGallery: 'Explore gallery',
      restart: 'Restart tour',
      footerEdition: '2018 Edition',
      rows: [
        ['Engine', '2.3L EcoBoost inline-4, twin-scroll turbo'],
        ['Output / Torque', '350 HP @ 6,000 rpm · 350 lb-ft @ 3,200 rpm'],
        ['Transmission', '6-speed manual'],
        ['Drivetrain', 'AWD with Dynamic Torque Vectoring (RDU)'],
        ['0–100 km/h', '4.7 seconds'],
        ['Top speed', '266 km/h'],
        ['Front brakes', 'Brembo 4-piston · 350 mm vented discs'],
        ['Tires / Wheels', '235/35 R19 forged alloy'],
      ],
    },
    sound: {
      kicker: 'Interactive Audio · 2.3L EcoBoost',
      title: 'Hear the engine before you leave',
      subtitle: 'Live synthesizer with lumpy idle, twin-scroll spool, and overrun crackles.',
      startEngine: 'Start engine',
      stopEngine: 'Stop engine',
      revHold: 'Hold to rev',
      idleState: 'Idling',
      offState: 'Engine off',
      revState: 'Revving',
      rpmSliderLabel: 'Manual RPM control',
      audioNote: 'Real-time synthesis via Web Audio API',
    },
    gallery: {
      title: 'Focus RS Gallery',
      close: 'Close gallery',
      prev: 'Previous image',
      next: 'Next image',
    },
  },
  it: {
    nav: {
      motor: 'Motore',
      colors: 'Colori',
      aero: 'Aerodinamica',
      drive: 'Trazione',
      cabin: 'Abitacolo',
      gallery: 'Galleria',
      openMenu: 'Apri menu',
      closeMenu: 'Chiudi menu',
    },
    controls: {
      lightsOn: 'Luci ON',
      daylight: 'Giorno',
      language: 'Lingua',
      switchToLight: 'Passa alla modalità chiara',
      switchToDark: 'Passa alla modalità scura con fari accesi',
    },
    hero: {
      edition: 'Edizione 2018',
      awd: 'Trazione integrale AWD',
      headline: 'Ford Focus RS',
      description:
        'Ingegneria da rally omologata per la strada. Motore 2.3L EcoBoost da 350 CV, torque vectoring dinamico e telaio tarato per curva e drift controllato.',
      powerLabel: 'Potenza',
      accelLabel: '0–100 km/h',
      gearboxLabel: 'Manuale',
      gearboxValue: '6 Marce',
      scrollPrompt: 'Scorri per esplorare',
    },
    engine: {
      kicker: '01. Ingegneria e motore',
      title: '2.3L EcoBoost tarato per una risposta immediata',
      description:
        'Architettura derivata da Ford Performance con turbo twin-scroll a bassa inerzia, aspirazione aperta e intercooler frontale maggiorato.',
      metrics: [
        {label: 'Potenza massima', detail: 'a 6.000 giri/min con turbo twin-scroll'},
        {label: 'Coppia di picco', detail: 'fino a 475 Nm in overboost (15 s)'},
        {label: '0–100 km/h', detail: 'con Launch Control e AWD'},
        {label: 'Velocità massima', detail: 'calibrata su circuiti europei'},
      ],
      notes: [
        {
          title: 'Turbo twin-scroll',
          description: 'Compressore maggiorato e intercooler frontale per pressioni costanti in pista.',
        },
        {
          title: 'Scarico attivo ad alto flusso',
          description: 'Valvola elettronica che modula contropressione e timbro in base alla modalità.',
        },
        {
          title: 'Testata rinforzata',
          description: 'Canne in ghisa e guarnizione multistrato pensate per carichi termici ripetuti.',
        },
      ],
    },
    colors: {
      kicker: '02. Colori disponibili',
      title: 'Palette ufficiale di fabbrica 2018',
      description: 'Seleziona una tinta per aggiornare subito il veicolo e l’accento cromatico.',
      activeLabel: 'Colore attivo',
      appliedNote: 'Applicato alla vista principale e scheda',
      finishes: {
        metallic: 'Metallizzato',
        solid: 'Pastello lucido',
        limited: 'Edizione Limitata 2018',
      },
    },
    orbit: {
      kicker: '03. Rotazione interattiva',
      title: 'Ruota la silhouette con lo scroll',
      description: 'La prospettiva segue lo scorrimento o il cursore orizzontale per ogni angolazione.',
      dragHint: 'Trascina per ruotare manualmente',
      frontLabel: '3/4 Anteriore',
      sideLabel: 'Profilo laterale',
      rearLabel: '3/4 Posteriore',
      detailLabel: 'Dettaglio EcoBoost',
      autoHint: 'Sincronizzato con scroll',
    },
    aero: {
      kicker: '04. Aerodinamica ed esterni',
      title: 'Ogni linea dirige l’aria, raffredda e stabilizza',
      description: 'Seleziona i punti numerati per esplorare spoiler, freni Brembo e cerchi forgiati.',
      rearProofKicker: 'Dettaglio posteriore · Equilibrio',
      rearProofTitle: 'Portanza ridotta senza resistenza superflua',
      rearProofDescription: 'Diffusore funzionale e ala superiore stabilizzano il retrotreno oltre i 200 km/h.',
      rotorsLabel: 'Dischi anteriori ventilati',
      wheelsLabel: 'Cerchi forgiati nero opaco',
      closeCard: 'Chiudi scheda',
      hotspots: [
        {title: 'Spoiler posteriore RS', subtitle: 'Stabilità ad alta velocità', description: 'Profilo biplano sviluppato in galleria del vento.'},
        {title: 'Diffusore e doppio scarico', subtitle: 'Estrazione flusso inferiore', description: 'Canali verticali con terminali cromati e faro centrale.'},
        {title: 'Freni Brembo 4 pistoncini', subtitle: 'Costanza termica', description: 'Pinze monoblocco in alluminio verniciate Nitrous Blue.'},
        {title: 'Cerchi forgiati da 19"', subtitle: 'Massa non sospesa ridotta', description: 'Design multirazza forgiato che affina lo sterzo.'},
      ],
    },
    drive: {
      kicker: '05. Trazione AWD e Drift Mode',
      title: 'Quattro caratteri da un unico comando',
      frontAxis: 'ASSE ANTERIORE',
      rearAxis: 'ASSE POSTERIORE',
      frontTorque: 'Coppia anteriore',
      rearTorque: 'Coppia posteriore (RDU)',
      rduLabel: 'RDU doppia frizione',
      diagramTitle: 'Distribuzione dinamica della coppia',
      modes: {
        normal: {
          tagline: 'Equilibrio quotidiano progressivo',
          description: 'Trazione prevedibile in città e sul bagnato con assetto confortevole.',
          paramLabels: ['Ammortizzatori', 'Sterzo', 'Scarico attivo', 'ESC'],
          paramValues: ['Standard', 'Comfort', 'Chiuso', 'Attivo'],
        },
        sport: {
          tagline: 'Agilità su strade tortuose',
          description: 'Più coppia al retrotreno e valvola di scarico aperta.',
          paramLabels: ['Ammortizzatori', 'Sterzo', 'Scarico attivo', 'ESC'],
          paramValues: ['Standard', 'Sport', 'Aperto', 'Ritardato'],
        },
        track: {
          tagline: 'Massima precisione in circuito',
          description: 'Assetto più rigido del 40% e fino al 70% di coppia al posteriore.',
          paramLabels: ['Ammortizzatori', 'Sterzo', 'Scarico attivo', 'ESC'],
          paramValues: ['Pista (+40%)', 'Sport fermo', 'Aperto', 'Sport Mode'],
        },
        drift: {
          tagline: 'Sovrasterzo controllato AWD',
          description: 'Le frizioni posteriori accelerano la ruota esterna per derapate fluide.',
          paramLabels: ['Ammortizzatori', 'Sterzo', 'Scarico attivo', 'ESC'],
          paramValues: ['Progressiva', 'Agile (drift)', 'Aperto', 'Permissivo'],
        },
      },
    },
    cabin: {
      kicker: '06. Interni e abitacolo',
      title: 'Ergonomia costruita attorno al volante',
      description: 'Contenimento laterale da pista e indicatori analogici diretti.',
      highlights: [
        {title: 'Sedili sportivi Recaro', detail: 'Pelle e microfibra Dinamica con cuciture Nitrous Blue.'},
        {title: 'Strumenti ausiliari tripli', detail: 'Pressione turbo, temperatura e pressione olio.'},
        {title: 'Cambio manuale a 6 marce', detail: 'Corsa corta con pomello in alluminio spazzolato.'},
      ],
    },
    specs: {
      kicker: 'Scheda tecnica · Riepilogo',
      title: 'Un’icona compatta senza compromessi',
      description: 'La Focus RS 2018 chiude la terza generazione con cambio manuale e trazione integrale vettoriale.',
      exploreGallery: 'Esplora galleria',
      restart: 'Ricomincia',
      footerEdition: 'Edizione 2018',
      rows: [
        ['Motore', '2.3L EcoBoost 4 cil., turbo twin-scroll'],
        ['Potenza / Coppia', '350 CV @ 6.000 giri · 475 Nm'],
        ['Cambio', 'Manuale a 6 marce'],
        ['Trazione', 'AWD Torque Vectoring (RDU)'],
        ['0–100 km/h', '4.7 secondi'],
        ['Velocità max', '266 km/h'],
        ['Freni anteriori', 'Brembo 4 pistoncini · 350 mm'],
        ['Cerchi', '235/35 R19 forgiati'],
      ],
    },
    sound: {
      kicker: 'Audio interattivo · 2.3L EcoBoost',
      title: 'Ascolta il motore prima di uscire',
      subtitle: 'Sintesi dal vivo con minimo corposo, sibilo turbo e scoppiettii in rilascio.',
      startEngine: 'Accendi motore',
      stopEngine: 'Spegni motore',
      revHold: 'Tieni per accelerare',
      idleState: 'Al minimo',
      offState: 'Spento',
      revState: 'Accelerazione',
      rpmSliderLabel: 'Controllo manuale giri',
      audioNote: 'Sintesi in tempo reale via Web Audio API',
    },
    gallery: {title: 'Galleria Focus RS', close: 'Chiudi', prev: 'Precedente', next: 'Successiva'},
  },
  de: {
    nav: {
      motor: 'Motor',
      colors: 'Farben',
      aero: 'Aero',
      drive: 'Allrad',
      cabin: 'Cockpit',
      gallery: 'Galerie',
      openMenu: 'Menü öffnen',
      closeMenu: 'Menü schließen',
    },
    controls: {
      lightsOn: 'Licht EIN',
      daylight: 'Tagmodus',
      language: 'Sprache',
      switchToLight: 'Zum hellen Modus wechseln',
      switchToDark: 'Zum dunklen Modus mit Scheinwerfern wechseln',
    },
    hero: {
      edition: 'Edition 2018',
      awd: 'Allradantrieb AWD',
      headline: 'Ford Focus RS',
      description:
        'Rallye-Technik für die Straße. 2.3L EcoBoost mit 350 PS, dynamischem Torque Vectoring und präzise abgestimmtem Drift-Fahrwerk.',
      powerLabel: 'Leistung',
      accelLabel: '0–100 km/h',
      gearboxLabel: 'Schaltung',
      gearboxValue: '6-Gang',
      scrollPrompt: 'Scrollen zum Entdecken',
    },
    engine: {
      kicker: '01. Technik & Motor',
      title: '2.3L EcoBoost für sofortiges Ansprechverhalten',
      description:
        'Twin-Scroll-Turbolader mit geringer Trägheit, offener Ansaugung und vergrößertem Ladeluftkühler für konstante Rennstreckenleistung.',
      metrics: [
        {label: 'Spitzenleistung', detail: 'bei 6.000 U/min via Twin-Scroll-Turbo'},
        {label: 'Drehmoment', detail: 'bis zu 475 Nm im Overboost (15 s)'},
        {label: '0–100 km/h', detail: 'mit Launch Control und AWD'},
        {label: 'Höchstgeschwindigkeit', detail: 'auf europäischen Strecken abgestimmt'},
      ],
      notes: [
        {title: 'Twin-Scroll-Turbolader', description: 'Größerer Verdichter und Front-Ladeluftkühler für hohe Temperaturstabilität.'},
        {title: 'Aktive Abgasanlage', description: 'Elektronische Klappe steuert Gegendruck und Klangbild je nach Fahrmodus.'},
        {title: 'Verstärkter Zylinderkopf', description: 'Gusseisenbuchsen und Mehrlagendichtung für höchste Dauerbelastung.'},
      ],
    },
    colors: {
      kicker: '02. Verfügbare Farben',
      title: 'Offizielle Werkspalette 2018',
      description: 'Wähle eine Lackierung, um Fahrzeugvorschau und Akzentfarbe sofort umzuschalten.',
      activeLabel: 'Aktive Lackierung',
      appliedNote: 'Auf Bühne und Datenblatt angewendet',
      finishes: {
        metallic: 'Metallic-Lackierung',
        solid: 'Unilack glänzend',
        limited: 'Limitierte Edition 2018',
      },
    },
    orbit: {
      kicker: '03. Interaktive Drehung',
      title: 'Silhouette per Scroll drehen',
      description: 'Die Kameraperspektive reagiert fließend auf Scrolltiefe oder den horizontalen Regler.',
      dragHint: 'Regler ziehen zum Drehen',
      frontLabel: '3/4 Front',
      sideLabel: 'Seitenprofil',
      rearLabel: '3/4 Heck',
      detailLabel: 'EcoBoost-Detail',
      autoHint: 'Mit Scroll gekoppelt',
    },
    aero: {
      kicker: '04. Aerodynamik & Exterieur',
      title: 'Jede Kante lenkt Luft, kühlt und stabilisiert',
      description: 'Klicke auf die markierten Punkte für Details zu Spoiler, Bremsen und Schmiedefelgen.',
      rearProofKicker: 'Heckdetail · Balance',
      rearProofTitle: 'Weniger Auftrieb ohne unnötigen Widerstand',
      rearProofDescription: 'Diffusor und Dachspoiler halten das Heck bei Bremsungen über 200 km/h ruhig.',
      rotorsLabel: 'Innenbelüftete Scheiben',
      wheelsLabel: 'Schmiederäder Mattschwarz',
      closeCard: 'Schließen',
      hotspots: [
        {title: 'RS-Heckspoiler', subtitle: 'Hochgeschwindigkeitsstabilität', description: 'Im Windkanal optimierter Flügel für ausgeglichene Balance.'},
        {title: 'Diffusor & Doppelauspuff', subtitle: 'Unterboden-Luftführung', description: 'Vertikale Finnen mit verchromten Endrohren.'},
        {title: 'Brembo 4-Kolben-Bremse', subtitle: 'Konstante Bremskraft', description: 'Monoblock-Sättel in Nitrous Blue mit eigener Kühlung.'},
        {title: '19"-Schmiedefelgen', subtitle: 'Geringe ungefederte Masse', description: 'Leichte Vielspeichenräder für direktes Einlenken.'},
      ],
    },
    drive: {
      kicker: '05. Allrad AWD & Drift Mode',
      title: 'Vier Charaktere auf Knopfdruck',
      frontAxis: 'VORDERACHSE',
      rearAxis: 'HINTERACHSE',
      frontTorque: 'Vorne',
      rearTorque: 'Hinten (RDU)',
      rduLabel: 'Doppelkupplungs-RDU',
      diagramTitle: 'Dynamische Momentenverteilung',
      modes: {
        normal: {
          tagline: 'Ausgewogener Alltagskomfort',
          description: 'Berechenbare Traktion bei Stadtverkehr und Nässe.',
          paramLabels: ['Dämpfer', 'Lenkung', 'Klappenauspuff', 'ESC'],
          paramValues: ['Standard', 'Komfort', 'Geschlossen', 'Aktiv'],
        },
        sport: {
          tagline: 'Agilität auf kurvigen Landstraßen',
          description: 'Mehr Kraft hinten und geöffnete Auspuffklappe.',
          paramLabels: ['Dämpfer', 'Lenkung', 'Klappenauspuff', 'ESC'],
          paramValues: ['Standard', 'Sport', 'Offen', 'Verzögert'],
        },
        track: {
          tagline: 'Maximale Präzision auf der Rennstrecke',
          description: '40 % straffere Dämpfer und bis zu 70 % Drehmoment hinten.',
          paramLabels: ['Dämpfer', 'Lenkung', 'Klappenauspuff', 'ESC'],
          paramValues: ['Track (+40%)', 'Straff Sport', 'Offen', 'Sport-Modus'],
        },
        drift: {
          tagline: 'Kontrolliertes Übersteuern per Vectoring',
          description: 'Überdreht das kurvenäußere Hinterrad für saubere Drifts.',
          paramLabels: ['Dämpfer', 'Lenkung', 'Klappenauspuff', 'ESC'],
          paramValues: ['Progressiv', 'Agil (Drift)', 'Offen', 'Tolerant'],
        },
      },
    },
    cabin: {
      kicker: '06. Interieur & Cockpit',
      title: 'Ergonomie rund ums Lenkrad',
      description: 'Seitenhalt aus dem Motorsport und klare Analoginstrumente.',
      highlights: [
        {title: 'Recaro-Sportsitze', detail: 'Leder und Dinamica-Mikrofaser mit blauen Kontrastnähten.'},
        {title: 'Zusatzinstrumente', detail: 'Ladedruck, Öltemperatur und Öldruck im Blickfeld.'},
        {title: '6-Gang-Schaltgetriebe', detail: 'Kurze Schaltwege mit Aluminium-Knauf.'},
      ],
    },
    specs: {
      kicker: 'Technische Daten · Übersicht',
      title: 'Eine kompakte Ikone ohne Kompromisse',
      description: 'Der Focus RS 2018 verbindet analoge Schaltmechanik mit modernstem Allradantrieb.',
      exploreGallery: 'Galerie öffnen',
      restart: 'Neu starten',
      footerEdition: 'Edition 2018',
      rows: [
        ['Motor', '2.3L EcoBoost R4, Twin-Scroll-Turbo'],
        ['Leistung / Drehmoment', '350 PS @ 6.000 U/min · 475 Nm'],
        ['Getriebe', '6-Gang-Schaltgetriebe'],
        ['Antrieb', 'AWD Torque Vectoring (RDU)'],
        ['0–100 km/h', '4.7 Sekunden'],
        ['Höchstgeschwindigkeit', '266 km/h'],
        ['Bremsen vorn', 'Brembo 4-Kolben · 350 mm'],
        ['Räder', '235/35 R19 Schmiedefelgen'],
      ],
    },
    sound: {
      kicker: 'Interaktives Audio · 2.3L EcoBoost',
      title: 'Hör den Motor zum Abschluss',
      subtitle: 'Live-Synthesizer mit Leerlauf, Turbopfeifen und Schubknallen.',
      startEngine: 'Motor starten',
      stopEngine: 'Motor stoppen',
      revHold: 'Halten zum Gasgeben',
      idleState: 'Leerlauf aktiv',
      offState: 'Motor aus',
      revState: 'Dreht hoch',
      rpmSliderLabel: 'Manuelle Drehzahl',
      audioNote: 'Echtzeit-Synthese per Web Audio API',
    },
    gallery: {title: 'Focus RS Galerie', close: 'Schließen', prev: 'Zurück', next: 'Weiter'},
  },
  ja: {
    nav: {
      motor: 'エンジン',
      colors: 'カラー',
      aero: '空力',
      drive: '駆動',
      cabin: '内装',
      gallery: 'ギャラリー',
      openMenu: 'メニューを開く',
      closeMenu: 'メニューを閉じる',
    },
    controls: {
      lightsOn: 'ライト点灯',
      daylight: 'デイライト',
      language: '言語',
      switchToLight: 'ライトモードに切替',
      switchToDark: 'ダークモード（ヘッドライト点灯）に切替',
    },
    hero: {
      edition: '2018年モデル',
      awd: 'フルタイムAWD',
      headline: 'Ford Focus RS',
      description:
        '公道のために鍛えられたラリー工学。350馬力の2.3L EcoBoost、トルクベクタリングAWD、ドリフトモードを備えた最終章。',
      powerLabel: '最高出力',
      accelLabel: '0–100 km/h',
      gearboxLabel: 'MT',
      gearboxValue: '6速',
      scrollPrompt: 'スクロールして探索',
    },
    engine: {
      kicker: '01. エンジニアリング & エンジン',
      title: '即応性を極めた2.3L EcoBoost',
      description:
        '低イナーシャのツインスクロールターボ、大型インタークーラー、開放型インテークを搭載。',
      metrics: [
        {label: '最高出力', detail: '6,000 rpm（ツインスクロール）'},
        {label: '最大トルク', detail: 'オーバーブースト時 最大475 Nm'},
        {label: '0–100 km/h加速', detail: 'ローンチコントロール搭載'},
        {label: '最高速度', detail: '欧州サーキット基準'},
      ],
      notes: [
        {title: 'ツインスクロールターボ', description: '大型コンプレッサーで連続走行でも過給圧を維持。'},
        {title: '電子制御アクティブ排気', description: '走行モードに応じて排圧とサウンドを最適化。'},
        {title: '高剛性シリンダーヘッド', description: '高負荷サーキット走行に耐える強化構造。'},
      ],
    },
    colors: {
      kicker: '02. カラーラインナップ',
      title: '2018年 公式ボディカラー',
      description: 'カラーを選ぶと、車両イメージとアクセントカラーが全体に反映されます。',
      activeLabel: '選択中のカラー',
      appliedNote: 'メインステージに適用中',
      finishes: {
        metallic: 'メタリック',
        solid: 'ソリッドグロス',
        limited: '2018年限定エディション',
      },
    },
    orbit: {
      kicker: '03. インタラクティブ回転',
      title: 'スクロールでシルエットを回転',
      description: 'スクロール量またはスライダーで各スタジオアングルを滑らかに切り替え。',
      dragHint: 'スライダーで手動回転',
      frontLabel: 'フロント3/4',
      sideLabel: 'サイド',
      rearLabel: 'リア3/4',
      detailLabel: 'EcoBoost詳細',
      autoHint: 'スクロール連動',
    },
    aero: {
      kicker: '04. エアロダイナミクス & 外観',
      title: 'すべての造形が冷却と安定性を生む',
      description: '番号ポイントをクリックして空力・ブレーキ・鍛造ホイールを確認。',
      rearProofKicker: 'リアディテール',
      rearProofTitle: 'リフトを抑えた高速安定性',
      rearProofDescription: '大型ウイングとディフューザーが200 km/h超のブレーキングを安定化。',
      rotorsLabel: 'ベンチレーテッドディスク',
      wheelsLabel: 'マットブラック鍛造ホイール',
      closeCard: '閉じる',
      hotspots: [
        {title: 'RSリアスポイラー', subtitle: '高速安定性', description: '風洞実験で磨かれたダブルプレーンウイング。'},
        {title: 'ディフューザー & デュアル排気', subtitle: '床下気流制御', description: '大径ツインテールとセンターフォグを統合。'},
        {title: 'Brembo 4ポッド', subtitle: '高い制動力', description: 'ニトロスブルー塗装のモノブロックキャリパー。'},
        {title: '19インチ鍛造ホイール', subtitle: 'バネ下重量低減', description: '軽快なステアリング応答を実現。'},
      ],
    },
    drive: {
      kicker: '05. AWD & ドリフトモード',
      title: '1つのスイッチで4つの個性',
      frontAxis: 'フロントアクスル',
      rearAxis: 'リアアクスル',
      frontTorque: 'フロント配分',
      rearTorque: 'リア配分 (RDU)',
      rduLabel: 'ツインクラッチRDU',
      diagramTitle: '動的トルク配分',
      modes: {
        normal: {
          tagline: '日常に適した安定バランス',
          description: '街乗りや雨天での扱いやすいトラクションを重視。',
          paramLabels: ['ダンパー', 'ステア', '排気バルブ', 'ESC'],
          paramValues: ['標準', 'コンフォート', 'クローズ', '有効'],
        },
        sport: {
          tagline: 'ワインディングで際立つ俊敏性',
          description: '後輪配分を高め、排気バルブを解放。',
          paramLabels: ['ダンパー', 'ステア', '排気バルブ', 'ESC'],
          paramValues: ['標準', 'スポーツ', 'オープン', '介入遅延'],
        },
        track: {
          tagline: 'サーキットでの極限精度',
          description: '減衰力を40%強化し、後輪へ最大70%配分。',
          paramLabels: ['ダンパー', 'ステア', '排気バルブ', 'ESC'],
          paramValues: ['トラック(+40%)', '硬め', 'オープン', 'スポーツ'],
        },
        drift: {
          tagline: '自在に制御するオーバーステア',
          description: '外側の後輪を増速し滑らかなドリフトを維持。',
          paramLabels: ['ダンパー', 'ステア', '排気バルブ', 'ESC'],
          paramValues: ['プログレッシブ', 'ドリフト', 'オープン', '許容'],
        },
      },
    },
    cabin: {
      kicker: '06. インテリア & コクピット',
      title: '運転に集中できるコックピット',
      description: 'ホールド性の高いバケットシートと直感的なアナログ計器。',
      highlights: [
        {title: 'Recaroスポーツシート', detail: 'レザー＆ダイナミカにブルーのステッチ。'},
        {title: '3連補助メーター', detail: 'ブースト圧・油温・油圧を上部に配置。'},
        {title: '6速マニュアル', detail: 'ショートストロークのアルミシフトノブ。'},
      ],
    },
    specs: {
      kicker: '主要諸元',
      title: '妥協なきコンパクトアイコン',
      description: 'マニュアル6速とベクタリングAWDで魅せる2018年Focus RS。',
      exploreGallery: 'ギャラリーを見る',
      restart: '最初から見る',
      footerEdition: '2018年モデル',
      rows: [
        ['エンジン', '2.3L EcoBoost 直列4気筒ターボ'],
        ['出力 / トルク', '350 HP @ 6,000 rpm · 475 Nm'],
        ['トランスミッション', '6速マニュアル'],
        ['駆動方式', 'AWD トルクベクタリング (RDU)'],
        ['0–100 km/h', '4.7秒'],
        ['最高速度', '266 km/h'],
        ['フロントブレーキ', 'Brembo 4ポッド · 350 mm'],
        ['タイヤ / ホイール', '235/35 R19 鍛造'],
      ],
    },
    sound: {
      kicker: 'インタラクティブ音源 · 2.3L EcoBoost',
      title: 'エンジンサウンドを体感する',
      subtitle: 'アイドリング、タービン音、アフターファイアをリアルタイム合成。',
      startEngine: 'エンジン始動',
      stopEngine: 'エンジン停止',
      revHold: '長押しで吹かす',
      idleState: 'アイドリング中',
      offState: '停止中',
      revState: 'レブ上昇中',
      rpmSliderLabel: '回転数マニュアル操作',
      audioNote: 'Web Audio APIによるリアルタイム合成',
    },
    gallery: {title: 'Focus RS ギャラリー', close: '閉じる', prev: '前へ', next: '次へ'},
  },
  zh: {
    nav: {
      motor: '引擎',
      colors: '配色',
      aero: '空力',
      drive: '四驱',
      cabin: '座舱',
      gallery: '图库',
      openMenu: '打开菜单',
      closeMenu: '关闭菜单',
    },
    controls: {
      lightsOn: '车灯已开',
      daylight: '日间模式',
      language: '语言',
      switchToLight: '切换至浅色模式',
      switchToDark: '切换至深色模式并开启大灯',
    },
    hero: {
      edition: '2018 经典版',
      awd: '全时四驱 AWD',
      headline: 'Ford Focus RS',
      description:
        '源自拉力赛道的公路猛兽。2.3L EcoBoost 350 匹马力、动态扭矩矢量四驱与漂移模式，专为弯道与操控而生。',
      powerLabel: '最大马力',
      accelLabel: '百公里加速',
      gearboxLabel: '手动',
      gearboxValue: '6 速',
      scrollPrompt: '向下滚动探索',
    },
    engine: {
      kicker: '01. 工程与动力',
      title: '瞬态响应的 2.3L EcoBoost 引擎',
      description: '低惯量双涡管涡轮增压器、开放式进气与加大前置中冷器，确保持续高负载输出。',
      metrics: [
        {label: '最大功率', detail: '6,000 rpm · 双涡管涡轮'},
        {label: '峰值扭矩', detail: '超增压最高 475 Nm（15 秒）'},
        {label: '0–100 km/h', detail: '弹射起步 + 四驱系统'},
        {label: '最高车速', detail: '欧洲赛道标定'},
      ],
      notes: [
        {title: '低惯量双涡管涡轮', description: '大号压气机壳体与前置中冷器维持稳定增压。'},
        {title: '主动电子排气阀', description: '随驾驶模式智能调节排气背压与声浪。'},
        {title: '赛道级强化缸盖', description: '铸铁缸套与多层金属缸垫承受极限热负荷。'},
      ],
    },
    colors: {
      kicker: '02. 官方车漆配色',
      title: '2018 原厂色彩选择',
      description: '点击任意车漆即可实时切换车辆展示图与全站主题强调色。',
      activeLabel: '当前车漆',
      appliedNote: '已同步至主舞台与参数页',
      finishes: {
        metallic: '金属漆',
        solid: '亮面纯色漆',
        limited: '2018 限量版',
      },
    },
    orbit: {
      kicker: '03. 交互式旋转视角',
      title: '随滚动旋转欣赏车身线条',
      description: '镜头角度随页面滚动或下方滑块平滑切换，多角度检视车身比例。',
      dragHint: '拖动滑块手动旋转',
      frontLabel: '前 3/4 视角',
      sideLabel: '完整侧面',
      rearLabel: '后 3/4 视角',
      detailLabel: '前脸细节',
      autoHint: '与滚动同步',
    },
    aero: {
      kicker: '04. 空气动力学与外观',
      title: '每条棱线都在导流、散热与下压',
      description: '点击车身上的编号热点查看尾翼、刹车与锻造轮毂详情。',
      rearProofKicker: '尾部细节 · 平衡',
      rearProofTitle: '有效降低车尾升力',
      rearProofDescription: '扩散器与高置尾翼在 200 km/h 以上制动时保持车尾稳健。',
      rotorsLabel: '前通风刹车盘',
      wheelsLabel: '哑光黑锻造轮毂',
      closeCard: '关闭',
      hotspots: [
        {title: 'RS 高置尾翼', subtitle: '高速稳定性', description: '风洞打造的宽体双层尾翼。'},
        {title: '扩散器与双出排气', subtitle: '底盘气流导出', description: '竖向导流鳍与大口径镀铬排气尾喉。'},
        {title: 'Brembo 四活塞卡钳', subtitle: '稳定制动力', description: 'Nitrous Blue 一体式铝制卡钳与独立散热风道。'},
        {title: '19 英寸锻造轮毂', subtitle: '降低簧下质量', description: '多辐哑光黑设计提升转向响应。'},
      ],
    },
    drive: {
      kicker: '05. AWD 四驱与漂移模式',
      title: '一键切换四种性格',
      frontAxis: '前桥',
      rearAxis: '后桥',
      frontTorque: '前桥扭矩',
      rearTorque: '后桥扭矩 (RDU)',
      rduLabel: '双离合 RDU',
      diagramTitle: '动态扭矩分配',
      modes: {
        normal: {
          tagline: '日常平顺均衡',
          description: '兼顾城市效率与湿滑路面循迹性。',
          paramLabels: ['减震阻尼', '转向手感', '主动排气', 'ESC'],
          paramValues: ['标准', '舒适', '关闭', '开启'],
        },
        sport: {
          tagline: '山路灵动敏捷',
          description: '增加后桥扭矩分配并打开排气阀门。',
          paramLabels: ['减震阻尼', '转向手感', '主动排气', 'ESC'],
          paramValues: ['标准', '运动', '开启', '延迟介入'],
        },
        track: {
          tagline: '赛道极限精准',
          description: '减震器变硬 40%，最高 70% 扭矩传向后桥。',
          paramLabels: ['减震阻尼', '转向手感', '主动排气', 'ESC'],
          paramValues: ['赛道 (+40%)', '紧致运动', '开启', '运动模式'],
        },
        drift: {
          tagline: '矢量可控漂移',
          description: '超速驱动外侧后轮，轻松维持流畅横滑。',
          paramLabels: ['减震阻尼', '转向手感', '主动排气', 'ESC'],
          paramValues: ['渐进', '敏捷 (漂移)', '开启', '宽容'],
        },
      },
    },
    cabin: {
      kicker: '06. 内饰与座舱',
      title: '围绕驾驶者打造的操控空间',
      description: '赛用级侧翼包裹与直读模拟仪表。',
      highlights: [
        {title: 'Recaro 运动座椅', detail: '真皮与 Dinamica 翻毛皮配蓝色缝线。'},
        {title: '中控三联表', detail: '涡轮增压、油温与油压一目了然。'},
        {title: '6 速手动变速箱', detail: '短行程拉丝铝挡把搭配平底方向盘。'},
      ],
    },
    specs: {
      kicker: '核心参数 · 汇总',
      title: '毫不妥协的性能钢炮图腾',
      description: '2018 Ford Focus RS 保留纯粹手动机械感与矢量四驱乐趣。',
      exploreGallery: '浏览图库',
      restart: '回到顶部',
      footerEdition: '2018 经典版',
      rows: [
        ['发动机', '2.3L EcoBoost 直列四缸双涡管涡轮'],
        ['功率 / 扭矩', '350 HP @ 6,000 rpm · 475 Nm'],
        ['变速箱', '6 速手动'],
        ['驱动形式', 'AWD 动态扭矩矢量四驱 (RDU)'],
        ['0–100 km/h', '4.7 秒'],
        ['最高时速', '266 km/h'],
        ['前制动系统', 'Brembo 四活塞 · 350 mm 刹车盘'],
        ['轮胎 / 轮毂', '235/35 R19 锻造'],
      ],
    },
    sound: {
      kicker: '交互声浪 · 2.3L EcoBoost',
      title: '在结尾聆听引擎轰鸣',
      subtitle: '实时合成怠速低吼、涡轮啸叫与收油回火声。',
      startEngine: '启动引擎',
      stopEngine: '熄火',
      revHold: '按住轰油门',
      idleState: '怠速运行中',
      offState: '引擎已关闭',
      revState: '高转加速中',
      rpmSliderLabel: '手动转速控制',
      audioNote: '通过 Web Audio API 实时合成',
    },
    gallery: {title: 'Focus RS 图库', close: '关闭', prev: '上一张', next: '下一张'},
  },
  pt: {
    nav: {
      motor: 'Motor',
      colors: 'Cores',
      aero: 'Aerodinâmica',
      drive: 'Tração',
      cabin: 'Cabine',
      gallery: 'Galeria',
      openMenu: 'Abrir menu',
      closeMenu: 'Fechar menu',
    },
    controls: {
      lightsOn: 'Faróis ON',
      daylight: 'Modo dia',
      language: 'Idioma',
      switchToLight: 'Mudar para modo claro',
      switchToDark: 'Mudar para modo escuro com faróis acesos',
    },
    hero: {
      edition: 'Edição 2018',
      awd: 'Tração integral AWD',
      headline: 'Ford Focus RS',
      description:
        'Engenharia de rali homologada para o asfalto. Motor 2.3L EcoBoost de 350 cv, vetorização dinâmica de torque e chassi calibrado para curva e drift controlado.',
      powerLabel: 'Potência',
      accelLabel: '0–100 km/h',
      gearboxLabel: 'Manual',
      gearboxValue: '6 Marchas',
      scrollPrompt: 'Role para explorar',
    },
    engine: {
      kicker: '01. Engenharia e motor',
      title: 'Bloco 2.3L EcoBoost afinado para resposta imediata',
      description:
        'Turbo twin-scroll de baixa inércia, admissão aberta e intercooler frontal ampliado para manter entrega constante na pista.',
      metrics: [
        {label: 'Potência máxima', detail: 'a 6.000 rpm com turbo twin-scroll'},
        {label: 'Torque máximo', detail: 'até 475 Nm em overboost (15 s)'},
        {label: '0 a 100 km/h', detail: 'com Launch Control e AWD'},
        {label: 'Velocidade máxima', detail: 'calibrada em pista europeia'},
      ],
      notes: [
        {title: 'Turbo twin-scroll', description: 'Compressor maior e intercooler frontal para estabilidade térmica.'},
        {title: 'Escape ativo', description: 'Válvula eletrônica que regula o ronco conforme o modo escolhido.'},
        {title: 'Cabeçote reforçado', description: 'Construção preparada para ciclos repetidos de carga máxima.'},
      ],
    },
    colors: {
      kicker: '02. Cores disponíveis',
      title: 'Paleta oficial de fábrica 2018',
      description: 'Escolha um acabamento para atualizar o carro e o tom de destaque em toda a página.',
      activeLabel: 'Cor ativa',
      appliedNote: 'Aplicado ao palco principal e ficha',
      finishes: {
        metallic: 'Pintura metálica',
        solid: 'Pintura sólida brilhante',
        limited: 'Edição limitada 2018',
      },
    },
    orbit: {
      kicker: '03. Giro interativo',
      title: 'Gire a silhueta ao rolar a página',
      description: 'O ângulo acompanha o scroll ou o controle deslizante para inspecionar cada vista.',
      dragHint: 'Arraste para girar manualmente',
      frontLabel: '3/4 Frontal',
      sideLabel: 'Perfil lateral',
      rearLabel: '3/4 Traseira',
      detailLabel: 'Detalhe EcoBoost',
      autoHint: 'Sincronizado com scroll',
    },
    aero: {
      kicker: '04. Aerodinâmica e exterior',
      title: 'Cada linha direciona o ar, resfria e estabiliza',
      description: 'Selecione os pontos numerados para ver detalhes de aerodinâmica, freios e rodas.',
      rearProofKicker: 'Detalhe traseiro · Equilíbrio',
      rearProofTitle: 'Menor sustentação traseira sem arrasto excessivo',
      rearProofDescription: 'Difusor e aerofólio estabilizam o carro em frenagens acima de 200 km/h.',
      rotorsLabel: 'Discos dianteiros ventilados',
      wheelsLabel: 'Rodas forjadas preto fosco',
      closeCard: 'Fechar',
      hotspots: [
        {title: 'Aerofólio traseiro RS', subtitle: 'Estabilidade em alta', description: 'Perfil duplo desenvolvido em túnel de vento.'},
        {title: 'Difusor e escape duplo', subtitle: 'Extração de fluxo', description: 'Aletas verticais e duas saídas cromadas.'},
        {title: 'Freios Brembo 4 pistões', subtitle: 'Frenagem constante', description: 'Pinças em Nitrous Blue com dutos de arrefecimento.'},
        {title: 'Rodas forjadas de 19"', subtitle: 'Menor massa não suspensa', description: 'Design leve que refina a resposta da direção.'},
      ],
    },
    drive: {
      kicker: '05. Tração AWD e Drift Mode',
      title: 'Quatro personalidades em um seletor',
      frontAxis: 'EIXO DIANTEIRO',
      rearAxis: 'EIXO TRASEIRO',
      frontTorque: 'Torque dianteiro',
      rearTorque: 'Torque traseiro (RDU)',
      rduLabel: 'RDU dupla embreagem',
      diagramTitle: 'Distribuição dinâmica de torque',
      modes: {
        normal: {
          tagline: 'Equilíbrio diário progressivo',
          description: 'Tração previsível na cidade ou chuva com suspensão confortável.',
          paramLabels: ['Amortecimento', 'Direção', 'Escape ativo', 'ESC'],
          paramValues: ['Padrão', 'Conforto', 'Fechado', 'Ativo'],
        },
        sport: {
          tagline: 'Agilidade em estradas sinuosas',
          description: 'Mais torque atrás e válvula de escape aberta.',
          paramLabels: ['Amortecimento', 'Direção', 'Escape ativo', 'ESC'],
          paramValues: ['Padrão', 'Esportiva', 'Aberto', 'Atrasado'],
        },
        track: {
          tagline: 'Máxima precisão em circuito',
          description: 'Amortecedores 40% mais firmes e até 70% de torque traseiro.',
          paramLabels: ['Amortecimento', 'Direção', 'Escape ativo', 'ESC'],
          paramValues: ['Pista (+40%)', 'Firme', 'Aberto', 'Modo Sport'],
        },
        drift: {
          tagline: 'Sobresterço controlado AWD',
          description: 'As embreagens RDU aceleram a roda externa para drifts fluidos.',
          paramLabels: ['Amortecimento', 'Direção', 'Escape ativo', 'ESC'],
          paramValues: ['Progressiva', 'Ágil (drift)', 'Aberto', 'Permissivo'],
        },
      },
    },
    cabin: {
      kicker: '06. Interior e cabine',
      title: 'Ergonomia feita em torno do volante',
      description: 'Apoio lateral de competição e leitura analógica direta.',
      highlights: [
        {title: 'Bancos esportivos Recaro', detail: 'Couro e Dinamica com costura Nitrous Blue.'},
        {title: 'Mostradores auxiliares', detail: 'Pressão do turbo, temperatura e pressão do óleo.'},
        {title: 'Câmbio manual de 6 marchas', detail: 'Engates curtos com manopla de alumínio.'},
      ],
    },
    specs: {
      kicker: 'Ficha técnica · Resumo',
      title: 'Um ícone compacto sem concessões',
      description: 'O Focus RS 2018 encerra a terceira geração com câmbio manual e tração integral.',
      exploreGallery: 'Explorar galeria',
      restart: 'Reiniciar',
      footerEdition: 'Edição 2018',
      rows: [
        ['Motor', '2.3L EcoBoost 4 cil., turbo twin-scroll'],
        ['Potência / Torque', '350 cv @ 6.000 rpm · 475 Nm'],
        ['Transmissão', 'Manual de 6 marchas'],
        ['Tração', 'AWD Torque Vectoring (RDU)'],
        ['0–100 km/h', '4.7 segundos'],
        ['Velocidade máxima', '266 km/h'],
        ['Freios dianteiros', 'Brembo 4 pistões · 350 mm'],
        ['Rodas / Pneus', '235/35 R19 forjadas'],
      ],
    },
    sound: {
      kicker: 'Áudio interativo · 2.3L EcoBoost',
      title: 'Ouça o motor antes de sair',
      subtitle: 'Sintetizador ao vivo com marcha lenta, assobio do turbo e pipocos no alívio.',
      startEngine: 'Ligar motor',
      stopEngine: 'Desligar motor',
      revHold: 'Segure para acelerar',
      idleState: 'Marcha lenta',
      offState: 'Desligado',
      revState: 'Acelerando',
      rpmSliderLabel: 'Controle manual de RPM',
      audioNote: 'Síntese em tempo real via Web Audio API',
    },
    gallery: {title: 'Galeria Focus RS', close: 'Fechar', prev: 'Anterior', next: 'Próxima'},
  },
  hi: {
    nav: {
      motor: 'इंजन',
      colors: 'रंग',
      aero: 'एयरो',
      drive: 'AWD',
      cabin: 'केबिन',
      gallery: 'गैलरी',
      openMenu: 'मेनू खोलें',
      closeMenu: 'मेनू बंद करें',
    },
    controls: {
      lightsOn: 'लाइट चालू',
      daylight: 'दिन मोड',
      language: 'भाषा',
      switchToLight: 'लाइट मोड में बदलें',
      switchToDark: 'डार्क मोड (हेडलाइट्स चालू) में बदलें',
    },
    hero: {
      edition: '2018 संस्करण',
      awd: 'ऑल-व्हील ड्राइव',
      headline: 'Ford Focus RS',
      description:
        'सड़क के लिए तैयार रैली इंजीनियरिंग। 350 HP 2.3L EcoBoost इंजन, डायनामिक टॉर्क वेक्टरिंग और ड्रिफ्ट मोड।',
      powerLabel: 'पावर',
      accelLabel: '0–100 km/h',
      gearboxLabel: 'मैनुअल',
      gearboxValue: '6-स्पीड',
      scrollPrompt: 'एक्सप्लोर करने के लिए स्क्रॉल करें',
    },
    engine: {
      kicker: '01. इंजीनियरिंग और इंजन',
      title: 'तुरंत प्रतिक्रिया के लिए 2.3L EcoBoost',
      description: 'ट्विन-स्क्रॉल टर्बोचार्जर, बड़े फ्रंट इंटरकूलर और हाई-फ्लो इनटेक के साथ।',
      metrics: [
        {label: 'अधिकतम पावर', detail: '6,000 rpm पर ट्विन-स्क्रॉल टर्बो'},
        {label: 'पीक टॉर्क', detail: 'ओवरबूस्ट में 475 Nm तक'},
        {label: '0–100 km/h', detail: 'लॉन्च कंट्रोल व AWD के साथ'},
        {label: 'टॉप स्पीड', detail: 'यूरोपीय ट्रैक पर कैलिब्रेटेड'},
      ],
      notes: [
        {title: 'ट्विन-स्क्रॉल टर्बो', description: 'लगातार ट्रैक लोड में भी स्थिर बूस्ट प्रेशर।'},
        {title: 'एक्टिव एग्जॉस्ट वाल्व', description: 'ड्राइव मोड के अनुसार ध्वनि और प्रवाह बदलता है।'},
        {title: 'मजबूत सिलेंडर हेड', description: 'लंबे हाई-लोड सेशन के लिए विशेष धातु संरचना।'},
      ],
    },
    colors: {
      kicker: '02. उपलब्ध रंग',
      title: '2018 आधिकारिक फैक्ट्री रंग',
      description: 'वाहन का रंग और थीम एक्सेंट तुरंत बदलने के लिए किसी भी शेड को चुनें।',
      activeLabel: 'चयनित रंग',
      appliedNote: 'मुख्य दृश्य पर लागू',
      finishes: {
        metallic: 'मेटैलिक फिनिश',
        solid: 'ग्लॉस सॉलिड',
        limited: '2018 लिमिटेड एडिशन',
      },
    },
    orbit: {
      kicker: '03. इंटरैक्टिव रोटेशन',
      title: 'स्क्रॉल के साथ कार को घुमाएँ',
      description: 'हर स्टूडियो कोण देखने के लिए स्क्रॉल करें या स्लाइडर को खिसकाएँ।',
      dragHint: 'मैनुअल घुमाने के लिए खींचें',
      frontLabel: 'फ्रंट 3/4',
      sideLabel: 'साइड प्रोफाइल',
      rearLabel: 'रियर 3/4',
      detailLabel: 'EcoBoost डिटेल',
      autoHint: 'स्क्रॉल के साथ सिंक',
    },
    aero: {
      kicker: '04. एयरोडायनामिक्स और डिज़ाइन',
      title: 'हर रेखा हवा को निर्देशित और स्थिर करती है',
      description: 'स्पॉइलर, Brembo ब्रेक और फोर्ज्ड व्हील देखने के लिए नंबर बिंदुओं पर क्लिक करें।',
      rearProofKicker: 'रियर डिटेल · संतुलन',
      rearProofTitle: 'कम लिफ्ट और उच्च गति स्थिरता',
      rearProofDescription: 'डिफ्यूज़र और विंग 200 km/h से अधिक की ब्रेकिंग पर स्थिरता बनाए रखते हैं।',
      rotorsLabel: 'फ्रंट वेंटेड डिस्क',
      wheelsLabel: 'मैट ब्लैक फोर्ज्ड व्हील्स',
      closeCard: 'बंद करें',
      hotspots: [
        {title: 'RS रियर स्पॉइलर', subtitle: 'उच्च गति स्थिरता', description: 'विंड टनल में विकसित डबल-प्लेन विंग।'},
        {title: 'डिफ्यूज़र और डुअल एग्जॉस्ट', subtitle: 'अंडरबॉडी एयरफ्लो', description: 'दो क्रोम एग्जॉस्ट और सेंट्रल फॉग लाइट।'},
        {title: 'Brembo 4-पिस्टन ब्रेक', subtitle: 'स्थिर ब्रेकिंग', description: 'नाइट्रस ब्लू एल्यूमीनियम मोनोब्लॉक कैलिपर।'},
        {title: '19" फोर्ज्ड व्हील्स', subtitle: 'कम वजन', description: 'बेहतर स्टीयरिंग प्रतिक्रिया के लिए हल्का डिज़ाइन।'},
      ],
    },
    drive: {
      kicker: '05. AWD और ड्रिफ्ट मोड',
      title: 'एक बटन से चार ड्राइविंग अंदाज़',
      frontAxis: 'फ्रंट एक्सल',
      rearAxis: 'रियर एक्सल',
      frontTorque: 'फ्रंट टॉर्क',
      rearTorque: 'रियर टॉर्क (RDU)',
      rduLabel: 'ट्विन-क्लच RDU',
      diagramTitle: 'डायनामिक टॉर्क वितरण',
      modes: {
        normal: {
          tagline: 'दैनिक संतुलित ड्राइव',
          description: 'शहर और गीली सड़कों पर सुरक्षित और आरामदायक पकड़।',
          paramLabels: ['सस्पेंशन', 'स्टीयरिंग', 'एग्जॉस्ट', 'ESC'],
          paramValues: ['मानक', 'कम्फर्ट', 'बंद', 'सक्रिय'],
        },
        sport: {
          tagline: 'घुमावदार सड़कों पर फुर्ती',
          description: 'पिछले पहियों को अधिक टॉर्क और खुला एग्जॉस्ट।',
          paramLabels: ['सस्पेंशन', 'स्टीयरिंग', 'एग्जॉस्ट', 'ESC'],
          paramValues: ['मानक', 'स्पोर्ट', 'खुला', 'विलंबित'],
        },
        track: {
          tagline: 'सटीक सर्किट प्रदर्शन',
          description: '40% कड़ा सस्पेंशन और पीछे 70% तक टॉर्क।',
          paramLabels: ['सस्पेंशन', 'स्टीयरिंग', 'एग्जॉस्ट', 'ESC'],
          paramValues: ['ट्रैक (+40%)', 'मज़बूत', 'खुला', 'स्पोर्ट मोड'],
        },
        drift: {
          tagline: 'नियंत्रित ओवरस्टीयर',
          description: 'आसानी से स्मूथ ड्रिफ्ट बनाए रखने के लिए टॉर्क वेक्टरिंग।',
          paramLabels: ['सस्पेंशन', 'स्टीयरिंग', 'एग्जॉस्ट', 'ESC'],
          paramValues: ['प्रगतिशील', 'ड्रिफ्ट', 'खुला', 'लचीला'],
        },
      },
    },
    cabin: {
      kicker: '06. इंटीरियर और केबिन',
      title: 'स्टीयरिंग के चारों ओर बना एर्गोनॉमिक्स',
      description: 'रेसिंग सपोर्ट सीटें और सीधी एनालॉग गेज रीडिंग।',
      highlights: [
        {title: 'Recaro स्पोर्ट सीटें', detail: 'नीली सिलाई के साथ लेदर और डायनामिका।'},
        {title: 'ट्रिपल गेज पॉड', detail: 'टर्बो बूस्ट, ऑयल टेम्परेचर और प्रेशर।'},
        {title: '6-स्पीड मैनुअल गियरबॉक्स', detail: 'ब्रश्ड एल्यूमीनियम शॉर्ट-थ्रो शिफ्टर।'},
      ],
    },
    specs: {
      kicker: 'तकनीकी विवरण · सारांश',
      title: 'बिना समझौते का कॉम्पैक्ट आइकन',
      description: 'मैनुअल गियरबॉक्स और AWD वेक्टरिंग के साथ 2018 Focus RS।',
      exploreGallery: 'गैलरी देखें',
      restart: 'फिर से शुरू करें',
      footerEdition: '2018 संस्करण',
      rows: [
        ['इंजन', '2.3L EcoBoost ट्विन-स्क्रॉल टर्बो'],
        ['पावर / टॉर्क', '350 HP @ 6,000 rpm · 475 Nm'],
        ['गियरबॉक्स', '6-स्पीड मैनुअल'],
        ['ड्राइवट्रेन', 'AWD टॉर्क वेक्टरिंग (RDU)'],
        ['0–100 km/h', '4.7 सेकंड'],
        ['टॉप स्पीड', '266 km/h'],
        ['फ्रंट ब्रेक', 'Brembo 4-पिस्टन · 350 mm'],
        ['व्हील्स', '235/35 R19 फोर्ज्ड'],
      ],
    },
    sound: {
      kicker: 'इंटरैक्टिव ऑडियो · 2.3L EcoBoost',
      title: 'इंजन की गर्जना सुनें',
      subtitle: 'लाइव आइडल, टर्बो स्पूल और एग्जॉस्ट क्रैकल सिंथेसाइज़र।',
      startEngine: 'इंजन चालू करें',
      stopEngine: 'इंजन बंद करें',
      revHold: 'रेव के लिए दबाए रखें',
      idleState: 'आइडल चालू',
      offState: 'इंजन बंद',
      revState: 'रेव बढ़ रहा है',
      rpmSliderLabel: 'मैनुअल RPM नियंत्रण',
      audioNote: 'Web Audio API द्वारा लाइव सिंथेसिस',
    },
    gallery: {title: 'Focus RS गैलरी', close: 'बंद करें', prev: 'पिछला', next: 'अगला'},
  },
};
