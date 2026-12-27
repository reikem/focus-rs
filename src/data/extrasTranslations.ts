import type {LanguageCode} from './translations';

export interface DriftReelCopy {
  kicker: string;
  title: string;
  description: string;
  modeDrift: string;
  modeDrive: string;
  play: string;
  pause: string;
  speedLabel: string;
  angleLabel: string;
  gearLabel: string;
  hint: string;
}

export interface EasterEggCopy {
  kicker: string;
  title: string;
  subtitle: string;
  launchBtn: string;
  launching: string;
  launched: string;
  close: string;
  hint: string;
  facts: {label: string; value: string; detail: string}[];
}

export const DRIFT_REEL_COPY: Record<LanguageCode, DriftReelCopy> = {
  es: {
    kicker: 'En movimiento · Pista húmeda',
    title: 'Derrape y conducción en vivo',
    description:
      'Secuencia cinemática en tiempo real con física de humo de neumático, estelas de velocidad y cambio de plano entre derrape controlado y conducción rápida.',
    modeDrift: 'Derrape',
    modeDrive: 'Conducción',
    play: 'Reproducir',
    pause: 'Pausar',
    speedLabel: 'Velocidad',
    angleLabel: 'Ángulo',
    gearLabel: 'Marcha',
    hint: 'Haz clic en el título «Ford Focus RS» al inicio para un secreto oculto',
  },
  en: {
    kicker: 'In Motion · Wet Track',
    title: 'Live Drift & Driving Reel',
    description:
      'Real-time cinematic motion sequence featuring tire smoke physics, velocity streaks, and dynamic chase camera cuts between drifting and fast driving.',
    modeDrift: 'Drift',
    modeDrive: 'Driving',
    play: 'Play',
    pause: 'Pause',
    speedLabel: 'Speed',
    angleLabel: 'Slip angle',
    gearLabel: 'Gear',
    hint: 'Tip: click the “Ford Focus RS” hero headline for a hidden Easter egg',
  },
  it: {
    kicker: 'In movimento · Pista bagnata',
    title: 'Sequenza di drift e guida',
    description:
      'Sequenza cinematica in tempo reale con particelle di fumo degli pneumatici, scie di velocità e cambi di inquadratura.',
    modeDrift: 'Drift',
    modeDrive: 'Guida',
    play: 'Riproduci',
    pause: 'Pausa',
    speedLabel: 'Velocità',
    angleLabel: 'Angolo',
    gearLabel: 'Marcia',
    hint: 'Suggerimento: clicca sul titolo «Ford Focus RS» in alto per una sorpresa',
  },
  de: {
    kicker: 'In Bewegung · Nasse Strecke',
    title: 'Drift- & Fahrsequenz live',
    description:
      'Echtzeit-Filmsequenz mit simuliertem Reifenrauch, Geschwindigkeitslinien und dynamischen Kamerawechseln zwischen Drift und schneller Fahrt.',
    modeDrift: 'Drift',
    modeDrive: 'Fahren',
    play: 'Abspielen',
    pause: 'Pause',
    speedLabel: 'Tempo',
    angleLabel: 'Driftwinkel',
    gearLabel: 'Gang',
    hint: 'Tipp: Klicke oben auf „Ford Focus RS“ für ein verstecktes Easter Egg',
  },
  ja: {
    kicker: 'モーション · ウェットトラック',
    title: 'ドリフト＆走行ライブシーケンス',
    description:
      'タイヤスモークの物理シミュレーションとスピードライン、ダイナミックなカメラワークで魅せるリアルタイム走行シーン。',
    modeDrift: 'ドリフト',
    modeDrive: '走行',
    play: '再生',
    pause: '一時停止',
    speedLabel: '速度',
    angleLabel: 'スリップ角',
    gearLabel: 'ギア',
    hint: 'ヒント：トップの「Ford Focus RS」タイトルをクリックすると隠し要素が開きます',
  },
  zh: {
    kicker: '动态演示 · 湿地赛道',
    title: '漂移与疾驰动态影像',
    description:
      '实时粒子轮胎烟雾、速度流线与动态追焦镜头，在可控漂移与高速行驶画面间流畅切换。',
    modeDrift: '漂移',
    modeDrive: '行驶',
    play: '播放',
    pause: '暂停',
    speedLabel: '车速',
    angleLabel: '漂移角',
    gearLabel: '挡位',
    hint: '小彩蛋：点击首页“Ford Focus RS”大标题即可解锁隐藏内容',
  },
  pt: {
    kicker: 'Em movimento · Pista molhada',
    title: 'Sequência de drift e condução',
    description:
      'Animação cinemática em tempo real com simulação de fumaça de pneu, linhas de velocidade e cortes dinâmicos entre drift e condução rápida.',
    modeDrift: 'Drift',
    modeDrive: 'Condução',
    play: 'Reproduzir',
    pause: 'Pausar',
    speedLabel: 'Velocidade',
    angleLabel: 'Ângulo',
    gearLabel: 'Marcha',
    hint: 'Dica: clique no título «Ford Focus RS» no topo para um segredo oculto',
  },
  hi: {
    kicker: 'मोशन · गीला ट्रैक',
    title: 'लाइव ड्रिफ्ट और ड्राइविंग सीक्वेंस',
    description:
      'टायर के धुएँ, स्पीड लाइन्स और गतिशील कैमरा मूवमेंट के साथ रियल-टाइम ड्रिफ्ट व ड्राइविंग एनिमेशन।',
    modeDrift: 'ड्रिफ्ट',
    modeDrive: 'ड्राइविंग',
    play: 'चलाएँ',
    pause: 'रोकें',
    speedLabel: 'गति',
    angleLabel: 'एंगल',
    gearLabel: 'गियर',
    hint: 'सुझाव: छुपे हुए ईस्टर एग के लिए ऊपर “Ford Focus RS” शीर्षक पर क्लिक करें',
  },
};

export const EASTER_EGG_COPY: Record<LanguageCode, EasterEggCopy> = {
  es: {
    kicker: 'Secreto desbloqueado · Ford Performance',
    title: 'Launch Control & Legado RS',
    subtitle:
      'Encontraste el modo oculto del Focus RS 2018. Presiona lanzar para activar la secuencia de sobrepresión overboost y el corte de turbo.',
    launchBtn: 'Activar Launch Control',
    launching: 'Cargando turbo…',
    launched: 'OVERBOOST ACTIVO · 475 Nm',
    close: 'Cerrar secreto',
    hint: 'Esc para cerrar',
    facts: [
      {
        label: 'Desarrollo Drift Mode',
        value: 'Ken Block',
        detail: 'Colaboró directamente en la puesta a punto final del reparto trasero RDU.',
      },
      {
        label: 'Limited Edition 2018',
        value: '1,000 + 500',
        detail: 'Solo 1,000 unidades para EE. UU. y 500 para Canadá con diferencial LSD Quaife.',
      },
      {
        label: 'Drift Stick oficial',
        value: 'Palanca Rally',
        detail: 'Ford Performance vendió un freno electrónico inspirado en el WRC que abría los embragues traseros.',
      },
      {
        label: 'Linaje RS',
        value: 'Mk1 · Mk2 · Mk3',
        detail: 'Primera y única generación en incorporar tracción integral y modo derrape de fábrica.',
      },
    ],
  },
  en: {
    kicker: 'Secret Unlocked · Ford Performance',
    title: 'Launch Control & RS Heritage',
    subtitle:
      'You discovered the hidden 2018 Focus RS dossier. Fire launch control below to trigger the shift-light countdown and overboost turbo flutter.',
    launchBtn: 'Fire Launch Control',
    launching: 'Spooling turbo…',
    launched: 'OVERBOOST ACTIVE · 475 Nm',
    close: 'Close secret',
    hint: 'Press Esc to close',
    facts: [
      {
        label: 'Drift Mode tuning',
        value: 'Ken Block',
        detail: 'Served as a consultant calibrating the twin-clutch rear drive unit.',
      },
      {
        label: '2018 Limited Edition',
        value: '1,000 + 500',
        detail: 'Capped at 1,000 US and 500 Canadian units featuring a front Quaife LSD.',
      },
      {
        label: 'Official Drift Stick',
        value: 'WRC-Inspired',
        detail: 'Ford Performance offered a digital handbrake lever that disengaged rear drive clutches.',
      },
      {
        label: 'RS Bloodline',
        value: 'Mk1 · Mk2 · Mk3',
        detail: 'The first Focus RS generation with all-wheel drive and factory Drift Mode.',
      },
    ],
  },
  it: {
    kicker: 'Segreto sbloccato · Ford Performance',
    title: 'Launch Control e storia RS',
    subtitle:
      'Hai trovato la scheda nascosta della Focus RS 2018. Avvia la sequenza di partenza per attivare lo shift-light e l’overboost.',
    launchBtn: 'Attiva Launch Control',
    launching: 'Carico il turbo…',
    launched: 'OVERBOOST ATTIVO · 475 Nm',
    close: 'Chiudi',
    hint: 'Esc per chiudere',
    facts: [
      {label: 'Drift Mode', value: 'Ken Block', detail: 'Ha collaborato alla taratura della trazione posteriore RDU.'},
      {label: 'Limited Edition 2018', value: '1.000 + 500', detail: 'Edizione numerata con differenziale anteriore Quaife LSD.'},
      {label: 'Drift Stick', value: 'Stile WRC', detail: 'Leva digitale ufficiale per svincolare le frizioni posteriori.'},
      {label: 'Generazioni RS', value: 'Mk1 · Mk2 · Mk3', detail: 'Prima Focus RS con trazione integrale e Drift Mode di serie.'},
    ],
  },
  de: {
    kicker: 'Geheimnis freigeschaltet · Ford Performance',
    title: 'Launch Control & RS-Erbe',
    subtitle:
      'Du hast das versteckte Focus-RS-Dossier entdeckt. Starte die Sequenz für Shift-Light-Countdown und Overboost-Klang.',
    launchBtn: 'Launch Control starten',
    launching: 'Turbo baut Druck auf…',
    launched: 'OVERBOOST AKTIV · 475 Nm',
    close: 'Schließen',
    hint: 'Esc zum Schließen',
    facts: [
      {label: 'Drift-Mode-Abstimmung', value: 'Ken Block', detail: 'Wirkte als Berater an der finalen RDU-Abstimmung mit.'},
      {label: 'Limited Edition 2018', value: '1.000 + 500', detail: 'Mit mechanischem Quaife-Sperrdifferenzial an der Vorderachse.'},
      {label: 'Offizieller Drift Stick', value: 'WRC-Style', detail: 'Digitale Handbremse zum Öffnen der Hinterachskupplungen.'},
      {label: 'RS-Linie', value: 'Mk1 · Mk2 · Mk3', detail: 'Erste Focus-RS-Generation mit Allradantrieb ab Werk.'},
    ],
  },
  ja: {
    kicker: 'シークレット解放 · Ford Performance',
    title: 'ローンチコントロール & RSの系譜',
    subtitle:
      '2018 Focus RSの隠しファイルを発見しました。下のボタンでシフトライトとオーバーブースト音を作動できます。',
    launchBtn: 'ローンチ起動',
    launching: 'ブースト加圧中…',
    launched: 'OVERBOOST 作動 · 475 Nm',
    close: '閉じる',
    hint: 'Escキーで閉じる',
    facts: [
      {label: 'ドリフト開発', value: 'Ken Block', detail: '後輪RDUの最終チューニングに参加。'},
      {label: '2018 限定車', value: '1,000 + 500台', detail: 'フロントQuaife LSDを標準装備。'},
      {label: 'Drift Stick', value: 'WRC着想', detail: '後輪クラッチを電子制御で解放する純正レバー。'},
      {label: 'RSの進化', value: 'Mk1 · Mk2 · Mk3', detail: '歴代初のAWD＋ドリフトモード採用モデル。'},
    ],
  },
  zh: {
    kicker: '隐藏彩蛋解锁 · Ford Performance',
    title: '弹射起步与 RS 传奇',
    subtitle: '你发现了 2018 Focus RS 隐藏档案，点击启动即可体验换挡灯倒计时与超增压泄压声。',
    launchBtn: '启动弹射模式',
    launching: '涡轮蓄压中…',
    launched: '超增压开启 · 475 Nm',
    close: '关闭',
    hint: '按 Esc 关闭',
    facts: [
      {label: '漂移模式调校', value: 'Ken Block', detail: '亲自参与后桥双离合 RDU 的最终标定。'},
      {label: '2018 限量版', value: '1,000 + 500 台', detail: '标配前桥 Quaife 限滑差速器。'},
      {label: '官方漂移杆', value: 'WRC 灵感', detail: '电子手刹杆可瞬间断开后桥离合器辅助起漂。'},
      {label: 'RS 血脉', value: 'Mk1 · Mk2 · Mk3', detail: '首代搭载全时四驱与原厂漂移模式的 Focus RS。'},
    ],
  },
  pt: {
    kicker: 'Segredo desbloqueado · Ford Performance',
    title: 'Launch Control & Legado RS',
    subtitle:
      'Você encontrou o modo oculto do Focus RS 2018. Pressione lançar para acionar o overboost e o som do turbo.',
    launchBtn: 'Ativar Launch Control',
    launching: 'Enchendo turbo…',
    launched: 'OVERBOOST ATIVO · 475 Nm',
    close: 'Fechar',
    hint: 'Esc para fechar',
    facts: [
      {label: 'Acerto Drift Mode', value: 'Ken Block', detail: 'Colaborou na calibração final do eixo traseiro RDU.'},
      {label: 'Limited Edition 2018', value: '1.000 + 500', detail: 'Com diferencial autoblocante Quaife dianteiro.'},
      {label: 'Drift Stick oficial', value: 'Estilo WRC', detail: 'Alavanca eletrônica para desacoplar as embreagens traseiras.'},
      {label: 'Linhagem RS', value: 'Mk1 · Mk2 · Mk3', detail: 'Primeira geração com tração integral e Drift Mode de fábrica.'},
    ],
  },
  hi: {
    kicker: 'सीक्रेट अनलॉक · Ford Performance',
    title: 'लॉन्च कंट्रोल और RS विरासत',
    subtitle:
      'आपने 2018 Focus RS का छुपा हुआ डोजियर खोज लिया। ओवरबूस्ट और टर्बो साउंड शुरू करने के लिए नीचे क्लिक करें।',
    launchBtn: 'लॉन्च कंट्रोल चालू करें',
    launching: 'टर्बो स्पूल हो रहा है…',
    launched: 'OVERBOOST सक्रिय · 475 Nm',
    close: 'बंद करें',
    hint: 'बंद करने के लिए Esc दबाएँ',
    facts: [
      {label: 'ड्रिफ्ट मोड ट्यूनिंग', value: 'Ken Block', detail: 'रियर ड्राइव यूनिट की अंतिम ट्यूनिंग में सहयोग किया।'},
      {label: '2018 लिमिटेड एडिशन', value: '1,000 + 500', detail: 'फ्रंट Quaife LSD के साथ सीमित उत्पादन।'},
      {label: 'ऑफिशियल Drift Stick', value: 'WRC प्रेरित', detail: 'रियर क्लच खोलने वाला इलेक्ट्रॉनिक ड्रिफ्ट लीवर।'},
      {label: 'RS विरासत', value: 'Mk1 · Mk2 · Mk3', detail: 'पहला Focus RS जिसमें AWD और फैक्ट्री ड्रिफ्ट मोड मिला।'},
    ],
  },
};
