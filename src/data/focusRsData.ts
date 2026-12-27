/**
 * Manifiesto central de recursos y ficha técnica del Ford Focus RS 2018.
 * Incluye las variantes reales de color de fábrica, imágenes de modo claro/oscuro
 * (luces LED encendidas en modo oscuro) y ángulos para el giro por scroll.
 */

import heroFrontImg from '../assets/images/focus_rs_hero_front_1798337127908.jpg';
import darkLightsOnImg from '../assets/images/focus_rs_dark_lights_on_1798337755136.jpg';
import lightStudioImg from '../assets/images/focus_rs_light_studio_1798337755483.jpg';
import engineDetailImg from '../assets/images/focus_rs_engine_detail_1798337126988.jpg';
import sideProfileImg from '../assets/images/focus_rs_side_profile_1798337130405.jpg';
import rearAeroImg from '../assets/images/focus_rs_rear_aero_1798337130848.jpg';
import rearDriftImg from '../assets/images/focus_rs_rear_drift_1798337131861.jpg';
import interiorRecaroImg from '../assets/images/focus_rs_interior_recaro_1798337131173.jpg';
import colorRedImg from '../assets/images/focus_rs_color_red_1798337755873.jpg';
import colorWhiteImg from '../assets/images/focus_rs_color_white_1798337756884.jpg';
import colorGrayImg from '../assets/images/focus_rs_color_gray_1798337756880.jpg';
import colorBlackImg from '../assets/images/focus_rs_color_black_1798337757717.jpg';

export const ASSETS = {
  heroFront: heroFrontImg,
  darkLightsOn: darkLightsOnImg,
  lightStudio: lightStudioImg,
  engineDetail: engineDetailImg,
  sideProfile: sideProfileImg,
  rearAero: rearAeroImg,
  rearDrift: rearDriftImg,
  interiorRecaro: interiorRecaroImg,
  colorRed: colorRedImg,
  colorWhite: colorWhiteImg,
  colorGray: colorGrayImg,
  colorBlack: colorBlackImg,
} as const;

export type CarColorId =
  | 'nitrous-blue'
  | 'race-red'
  | 'frozen-white'
  | 'stealth-gray'
  | 'shadow-black';

export interface CarColorOption {
  id: CarColorId;
  name: string;
  code: string;
  swatchHex: string;
  accentDark: string;
  accentLight: string;
  finish: 'metallic' | 'solid' | 'limited';
  /** Imagen de estudio para modo oscuro (con luces encendidas en Nitrous Blue) */
  darkImage: string;
  /** Imagen de estudio diurno para modo claro */
  lightImage: string;
  /** Etiqueta de contraste sobre el swatch */
  checkDark: boolean;
}

export const CAR_COLORS: CarColorOption[] = [
  {
    id: 'nitrous-blue',
    name: 'Nitrous Blue',
    code: 'D1',
    swatchHex: '#00a8e8',
    accentDark: '#00a8e8',
    accentLight: '#0077b6',
    finish: 'metallic',
    darkImage: ASSETS.darkLightsOn,
    lightImage: ASSETS.lightStudio,
    checkDark: true,
  },
  {
    id: 'race-red',
    name: 'Race Red',
    code: 'PQ',
    swatchHex: '#c1121f',
    accentDark: '#ef4444',
    accentLight: '#b91c1c',
    finish: 'limited',
    darkImage: ASSETS.colorRed,
    lightImage: ASSETS.colorRed,
    checkDark: false,
  },
  {
    id: 'frozen-white',
    name: 'Frozen White',
    code: 'YZ',
    swatchHex: '#edf1f5',
    accentDark: '#d8e1eb',
    accentLight: '#334155',
    finish: 'solid',
    darkImage: ASSETS.colorWhite,
    lightImage: ASSETS.colorWhite,
    checkDark: true,
  },
  {
    id: 'stealth-gray',
    name: 'Stealth Gray',
    code: 'G4',
    swatchHex: '#6c737d',
    accentDark: '#94a3b8',
    accentLight: '#475569',
    finish: 'solid',
    darkImage: ASSETS.colorGray,
    lightImage: ASSETS.colorGray,
    checkDark: false,
  },
  {
    id: 'shadow-black',
    name: 'Shadow Black',
    code: 'G1',
    swatchHex: '#191c22',
    accentDark: '#38bdf8',
    accentLight: '#0369a1',
    finish: 'metallic',
    darkImage: ASSETS.colorBlack,
    lightImage: ASSETS.colorBlack,
    checkDark: false,
  },
];

export const ENGINE_METRIC_NUMBERS = [
  {value: '350', unit: 'HP'},
  {value: '350', unit: 'lb-ft'},
  {value: '4.7', unit: 's'},
  {value: '266', unit: 'km/h'},
] as const;

export interface AeroHotspotMeta {
  id: string;
  number: string;
  specs: [string, string];
  x: number;
  y: number;
  align: 'left' | 'right';
}

export const AERO_HOTSPOT_META: AeroHotspotMeta[] = [
  {
    id: 'spoiler',
    number: '1',
    specs: ['0 lift', 'RS relief'],
    x: 80,
    y: 29,
    align: 'left',
  },
  {
    id: 'diffuser',
    number: '2',
    specs: ['98 mm', 'Active valve'],
    x: 86,
    y: 71,
    align: 'left',
  },
  {
    id: 'brembo',
    number: '3',
    specs: ['350 mm', 'Monoblock'],
    x: 19,
    y: 63,
    align: 'right',
  },
  {
    id: 'wheels',
    number: '4',
    specs: ['235/35 R19', 'Forged alloy'],
    x: 64,
    y: 68,
    align: 'left',
  },
];

export type DriveModeId = 'normal' | 'sport' | 'track' | 'drift';

export interface DriveModeSpec {
  id: DriveModeId;
  name: string;
  accentHex: string;
  torqueFront: number;
  torqueRear: number;
  rearLeftBias: number;
  rearRightBias: number;
}

export const DRIVE_MODE_SPECS: DriveModeSpec[] = [
  {
    id: 'normal',
    name: 'Normal',
    accentHex: '#94a3b8',
    torqueFront: 70,
    torqueRear: 30,
    rearLeftBias: 50,
    rearRightBias: 50,
  },
  {
    id: 'sport',
    name: 'Sport',
    accentHex: '#0077b6',
    torqueFront: 50,
    torqueRear: 50,
    rearLeftBias: 60,
    rearRightBias: 40,
  },
  {
    id: 'track',
    name: 'Track',
    accentHex: '#00a8e8',
    torqueFront: 30,
    torqueRear: 70,
    rearLeftBias: 15,
    rearRightBias: 85,
  },
  {
    id: 'drift',
    name: 'Drift Mode',
    accentHex: '#38bdf8',
    torqueFront: 30,
    torqueRear: 70,
    rearLeftBias: 5,
    rearRightBias: 95,
  },
];

export interface GalleryItem {
  id: string;
  src: string;
  title: string;
  caption: string;
}

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'g-dark',
    src: ASSETS.darkLightsOn,
    title: 'Nitrous Blue · Luces LED',
    caption: 'Modo oscuro en estudio con haces LED encendidos',
  },
  {
    id: 'g-light',
    src: ASSETS.lightStudio,
    title: 'Nitrous Blue · Estudio de día',
    caption: 'Iluminación arquitectónica natural con faros apagados',
  },
  {
    id: 'g-red',
    src: ASSETS.colorRed,
    title: 'Race Red · Limited Edition',
    caption: 'Techo y alerón en negro mate sobre carrocería roja',
  },
  {
    id: 'g-white',
    src: ASSETS.colorWhite,
    title: 'Frozen White',
    caption: 'Acabado sólido brillante con pinzas Brembo azules',
  },
  {
    id: 'g-gray',
    src: ASSETS.colorGray,
    title: 'Stealth Gray',
    caption: 'Tono sólido gris con contraste de llantas forjadas 19"',
  },
  {
    id: 'g-black',
    src: ASSETS.colorBlack,
    title: 'Shadow Black',
    caption: 'Pintura metálica negra perfilada con luz de recorte',
  },
  {
    id: 'g-side',
    src: ASSETS.sideProfile,
    title: 'Perfil lateral completo',
    caption: 'Alerón RS, difusor y frenos Brembo de 4 pistones',
  },
  {
    id: 'g-rear',
    src: ASSETS.rearAero,
    title: 'Aerodinámica posterior',
    caption: 'Difusor de flujo inferior y doble salida cromada',
  },
  {
    id: 'g-drift',
    src: ASSETS.rearDrift,
    title: 'Drift Mode en asfalto',
    caption: 'Vectorización RDU enviando hasta 70% al eje trasero',
  },
  {
    id: 'g-interior',
    src: ASSETS.interiorRecaro,
    title: 'Cabina Recaro',
    caption: 'Asientos deportivos con costuras azules y relojes triples',
  },
];
