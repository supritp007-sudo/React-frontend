import heroGadgetImg from '../assets/images/hero-gadget.png';
import voltcartLogoImg from '../assets/images/voltcart-logo.png';
import pulseProHeadphonesImg from '../assets/images/pulse-pro-headphones.png';
import arcSmartwatchImg from '../assets/images/arc-smartwatch.png';
import novaMiniSpeakerImg from '../assets/images/nova-mini-speaker.png';
import airBuds2Img from '../assets/images/air-buds-2.png';
import voltchargeImg from '../assets/images/voltcharge-65w-gan-charger.jpg';
import orbitFitnessBandImg from '../assets/images/orbit-fitness-band.jpg';
import fluxMagPowerBankImg from '../assets/images/flux-magpower-bank.jpg';
import apexProWatchImg from '../assets/images/apex-pro-watch.jpg';
import pulseDockStandImg from '../assets/images/pulse-dock-stand.jpg';
import echoStudioMicImg from '../assets/images/echo-studio-mic.jpg';
import haloHealthRingImg from '../assets/images/halo-health-ring.jpg';
import voltLinkDeskHubImg from '../assets/images/voltlink-desk-hub.jpg';
import studioSoundbarMiniImg from '../assets/images/studio-soundbar-mini.jpg';
import aeroSportEarhooksImg from '../assets/images/aero-sport-earhooks.jpg';
import chronoPulseWatchImg from '../assets/images/chrono-pulse-watch.jpg';
import voltPadQi2DeskMatImg from '../assets/images/voltpad-qi2-desk-mat.jpg';

export const HERO_IMAGE = heroGadgetImg;
export const LOGO_IMAGE = voltcartLogoImg;

export const FREE_SHIPPING_THRESHOLD = 5000;
export const STANDARD_SHIPPING_FEE = 299;

export function formatPrice(amount) {
  return `Rs. ${Number(amount).toLocaleString('en-IN')}`;
}

export const PRODUCTS = [
  {
    id: 'pulse-pro-headphones',
    name: 'Pulse Pro Headphones',
    category: 'audio',
    homeSpecs: 'Wireless · 40h battery',
    specs: 'Audio · Wireless · 40h battery',
    price: 12499,
    image: pulseProHeadphonesImg,
    featured: true,
  },
  {
    id: 'arc-smartwatch',
    name: 'Arc Smartwatch',
    category: 'wearables',
    homeSpecs: 'AMOLED · 7-day battery',
    specs: 'Wearables · AMOLED · 7-day battery',
    price: 16499,
    image: arcSmartwatchImg,
    featured: true,
  },
  {
    id: 'nova-mini-speaker',
    name: 'Nova Mini Speaker',
    category: 'audio',
    homeSpecs: 'Portable · 20h playtime',
    specs: 'Audio · Portable · 20h playtime',
    price: 7499,
    image: novaMiniSpeakerImg,
    featured: true,
  },
  {
    id: 'air-buds-2',
    name: 'Air Buds 2',
    category: 'audio',
    homeSpecs: 'ANC · USB-C charging',
    specs: 'Audio · ANC · USB-C charging',
    price: 9999,
    image: airBuds2Img,
    featured: true,
  },
  {
    id: 'voltcharge-65w-gan-charger',
    name: 'VoltCharge 65W GaN Charger',
    category: 'accessories',
    homeSpecs: 'Dual USB-C · Compact fast charge',
    specs: 'Accessories · Dual USB-C · Fast charge',
    price: 4999,
    image: voltchargeImg,
    featured: true,
  },
  {
    id: 'orbit-fitness-band',
    name: 'Orbit Fitness Band',
    category: 'wearables',
    homeSpecs: '14-day battery · Waterproof',
    specs: 'Wearables · 14-day battery · Waterproof',
    price: 6499,
    image: orbitFitnessBandImg,
    featured: false,
  },
  {
    id: 'flux-magpower-bank',
    name: 'Flux MagPower Bank',
    category: 'accessories',
    homeSpecs: '10,000mAh · Magnetic',
    specs: 'Accessories · 10,000mAh · Magnetic',
    price: 6499,
    image: fluxMagPowerBankImg,
    featured: false,
  },
  {
    id: 'apex-pro-watch',
    name: 'Apex Pro Watch',
    category: 'wearables',
    homeSpecs: 'Titanium · Dual-band GPS',
    specs: 'Wearables · Titanium · Dual-band GPS',
    price: 20999,
    image: apexProWatchImg,
    featured: false,
  },
  {
    id: 'pulse-dock-stand',
    name: 'Pulse Dock Stand',
    category: 'accessories',
    homeSpecs: '2-in-1 magnetic stand',
    specs: 'Accessories · 2-in-1 magnetic stand',
    price: 5799,
    image: pulseDockStandImg,
    featured: false,
  },
  {
    id: 'echo-studio-mic',
    name: 'Echo Studio Mic',
    category: 'audio',
    homeSpecs: 'USB-C · Tap-to-mute ring',
    specs: 'Audio · USB-C · Tap-to-mute ring',
    price: 10999,
    image: echoStudioMicImg,
    featured: true,
  },
  {
    id: 'halo-health-ring',
    name: 'Halo Health Ring',
    category: 'wearables',
    homeSpecs: 'Sleep & recovery tracking',
    specs: 'Wearables · Sleep & recovery tracking',
    price: 15999,
    image: haloHealthRingImg,
    featured: false,
  },
  {
    id: 'voltlink-desk-hub',
    name: 'VoltLink Desk Hub',
    category: 'accessories',
    homeSpecs: '6-in-1 USB-C · 4K HDMI',
    specs: 'Accessories · 6-in-1 USB-C · 4K HDMI',
    price: 7499,
    image: voltLinkDeskHubImg,
    featured: false,
  },
  {
    id: 'studio-soundbar-mini',
    name: 'Studio Soundbar Mini',
    category: 'audio',
    homeSpecs: 'Bluetooth 5.3 · Compact desktop',
    specs: 'Audio · Bluetooth 5.3 · Compact desktop',
    price: 14999,
    image: studioSoundbarMiniImg,
    featured: true,
  },
  {
    id: 'aero-sport-earhooks',
    name: 'Aero Sport Earhooks',
    category: 'audio',
    homeSpecs: 'Open-ear · IPX7 waterproof',
    specs: 'Audio · Open-ear · IPX7 waterproof',
    price: 11499,
    image: aeroSportEarhooksImg,
    featured: false,
  },
  {
    id: 'chrono-pulse-watch',
    name: 'Chrono Pulse Watch',
    category: 'wearables',
    homeSpecs: 'Sapphire glass · 10-day battery',
    specs: 'Wearables · Sapphire glass · 10-day battery',
    price: 18999,
    image: chronoPulseWatchImg,
    featured: false,
  },
  {
    id: 'voltpad-qi2-desk-mat',
    name: 'VoltPad Qi2 Desk Mat',
    category: 'accessories',
    homeSpecs: '15W Qi2 magnetic · Valet tray',
    specs: 'Accessories · 15W Qi2 magnetic · Valet tray',
    price: 8299,
    image: voltPadQi2DeskMatImg,
    featured: true,
  },
];

export const FEATURED_PRODUCTS = PRODUCTS.filter((product) => product.featured);
