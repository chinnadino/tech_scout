
export type DeviceCategory = 'Smartphone' | 'Laptop';

export interface Device {
  id: string;
  name: string;
  category: DeviceCategory;
  brand: string;
  price: number;
  specifications: Record<string, string | number>;
  rating: number;
  popularity: number;
  productUrl: string;
}

export const MOCK_DEVICES: Device[] = [
  {
    id: 's24-ultra',
    name: 'Samsung Galaxy S24 Ultra',
    category: 'Smartphone',
    brand: 'Samsung',
    price: 129999,
    rating: 4.8,
    popularity: 98,
    productUrl: 'https://www.samsung.com/in/smartphones/galaxy-s24-ultra/',
    specifications: {
      'Display Type': 'Dynamic LTPO AMOLED 2X, 120Hz, HDR10+, 2600 nits (peak)',
      'Display Size': '6.8 inches, 113.5 cm2 (~88.5% screen-to-body ratio)',
      'Resolution': '1440 x 3120 pixels, 19.5:9 ratio (~505 ppi density)',
      'Protection': 'Corning Gorilla Armor',
      'OS': 'Android 14, One UI 6.1',
      'Chipset': 'Snapdragon 8 Gen 3 (4 nm) - Made for Galaxy',
      'CPU': '8-core (1x3.39GHz Cortex-X4 & 3x3.1GHz Cortex-A720 & 2x2.9GHz Cortex-A720 & 2x2.2GHz Cortex-A520)',
      'GPU': 'Adreno 750 (1 GHz)',
      'RAM': '12GB LPDDR5X',
      'Storage': '256GB / 512GB / 1TB (UFS 4.0)',
      'Main Camera': '200 MP (wide), 10 MP (telephoto), 50 MP (periscope), 12 MP (ultrawide)',
      'Selfie Camera': '12 MP, f/2.2, 26mm (wide), Dual Pixel PDAF',
      'Battery': '5000 mAh, 45W wired, 15W wireless',
      'Build': 'Titanium frame, Gorilla Glass back/front',
      'Water Resistance': 'IP68 dust/water resistant (up to 1.5m for 30 mins)',
      'Connectivity': 'Wi-Fi 7, Bluetooth 5.3, NFC, UWB',
      'Dimensions': '162.3 x 79 x 8.6 mm',
      'Weight': '232 g'
    }
  },
  {
    id: 'iphone-15-pm',
    name: 'iPhone 15 Pro Max',
    category: 'Smartphone',
    brand: 'Apple',
    price: 148900,
    rating: 4.9,
    popularity: 99,
    productUrl: 'https://www.apple.com/in/iphone-15-pro/',
    specifications: {
      'Display Type': 'LTPO Super Retina XDR OLED, 120Hz, HDR10, Dolby Vision, 2000 nits (peak)',
      'Display Size': '6.7 inches, 110.2 cm2 (~89.8% screen-to-body ratio)',
      'Resolution': '1290 x 2796 pixels, 19.5:9 ratio (~460 ppi density)',
      'Protection': 'Ceramic Shield glass',
      'OS': 'iOS 17, upgradable to iOS 17.4',
      'Chipset': 'Apple A17 Pro (3 nm)',
      'CPU': '6-core (2x3.78 GHz + 4x2.11 GHz)',
      'GPU': 'Apple GPU (6-core graphics)',
      'RAM': '8GB',
      'Storage': '256GB / 512GB / 1TB (NVMe)',
      'Main Camera': '48 MP (wide), 12 MP (periscope telephoto), 12 MP (ultrawide), TOF 3D LiDAR scanner',
      'Selfie Camera': '12 MP, f/1.9, 23mm (wide), SL 3D (depth/biometrics sensor)',
      'Battery': '4441 mAh, 25W wired, 15W MagSafe',
      'Build': 'Titanium frame (grade 5), Gorilla Glass back/front',
      'Water Resistance': 'IP68 dust/water resistant (up to 6m for 30 mins)',
      'Connectivity': 'Wi-Fi 6E, Bluetooth 5.3, NFC, UWB (v2)',
      'Dimensions': '159.9 x 76.7 x 8.3 mm',
      'Weight': '221 g'
    }
  },
  {
    id: 'pixel-8-pro',
    name: 'Google Pixel 8 Pro',
    category: 'Smartphone',
    brand: 'Google',
    price: 106999,
    rating: 4.6,
    popularity: 85,
    productUrl: 'https://store.google.com/in/product/pixel_8_pro',
    specifications: {
      'Display Type': 'LTPO OLED, 120Hz, HDR10+, 2400 nits (peak)',
      'Display Size': '6.7 inches, 108.7 cm2 (~87.4% screen-to-body ratio)',
      'Resolution': '1344 x 2992 pixels, 20:9 ratio (~489 ppi density)',
      'Protection': 'Corning Gorilla Glass Victus 2',
      'OS': 'Android 14',
      'Chipset': 'Google Tensor G3 (4 nm)',
      'CPU': '9-core (1x3.0 GHz Cortex-X3 & 4x2.45 GHz Cortex-A715 & 4x2.15 GHz Cortex-A510)',
      'GPU': 'Immortalis-G715s MC10',
      'RAM': '12GB LPDDR5X',
      'Storage': '128GB / 256GB / 512GB (UFS 3.1)',
      'Main Camera': '50 MP (wide), 48 MP (telephoto), 48 MP (ultrawide)',
      'Selfie Camera': '10.5 MP, f/2.2, 20mm (ultrawide)',
      'Battery': '5050 mAh, 30W wired, 23W wireless',
      'Build': 'Aluminum frame, Gorilla Glass Victus 2 back/front',
      'Water Resistance': 'IP68 dust/water resistant',
      'Connectivity': 'Wi-Fi 7, Bluetooth 5.3, NFC, UWB',
      'Dimensions': '162.6 x 76.5 x 8.8 mm',
      'Weight': '213 g'
    }
  },
  {
    id: 'macbook-pro-14',
    name: 'MacBook Pro 14 (M3 Pro)',
    category: 'Laptop',
    brand: 'Apple',
    price: 199900,
    rating: 4.9,
    popularity: 95,
    productUrl: 'https://www.apple.com/in/macbook-pro/',
    specifications: {
      'Display Type': 'Liquid Retina XDR, ProMotion 120Hz, 1600 nits peak',
      'Resolution': '3024 x 1964 pixels (254 ppi)',
      'Processor': 'Apple M3 Pro (11-core CPU, 14-core GPU)',
      'Neural Engine': '16-core',
      'Memory': '18GB Unified Memory (LPDDR5-6400)',
      'Storage': '512GB / 1TB SSD',
      'Battery': '72.4-watt-hour lithium-polymer, Up to 18 hrs',
      'Charging': '96W USB-C Power Adapter',
      'Ports': '3x Thunderbolt 4, HDMI 2.1, SDXC card slot, MagSafe 3',
      'Wireless': 'Wi-Fi 6E (802.11ax), Bluetooth 5.3',
      'Audio': 'High-fidelity six-speaker system with force-cancelling woofers',
      'Keyboard': 'Backlit Magic Keyboard with Touch ID',
      'Trackpad': 'Force Touch trackpad',
      'Webcam': '1080p FaceTime HD camera',
      'Build Material': '100% recycled aluminum enclosure',
      'Dimensions': '31.26 x 22.12 x 1.55 cm',
      'Weight': '1.61 kg'
    }
  },
  {
    id: 'rog-g14',
    name: 'ROG Zephyrus G14 (2024)',
    category: 'Laptop',
    brand: 'ASUS',
    price: 174990,
    rating: 4.7,
    popularity: 91,
    productUrl: 'https://rog.asus.com/in/laptops/rog-zephyrus/rog-zephyrus-g14-2024/',
    specifications: {
      'Display': '14" 3K (2880 x 1800) OLED, 120Hz, 0.2ms, G-Sync',
      'Color Gamut': '100% DCI-P3, Pantone Validated',
      'Processor': 'AMD Ryzen 9 8945HS (8-core/16-thread, 16MB L3 cache, up to 5.2GHz)',
      'NPU': 'AMD Ryzen AI up to 16 TOPs',
      'Graphics': 'NVIDIA GeForce RTX 4060 Laptop GPU (90W TGP)',
      'Memory': '16GB LPDDR5X-6400 (Onboard)',
      'Storage': '1TB PCIe 4.0 NVMe M.2 SSD',
      'Battery': '73WHrs, 4S1P, 4-cell Li-ion',
      'Charging': '200W AC Adapter, supports Type-C PD charging',
      'Audio': '4-speaker system with Smart Amplifier Technology, Dolby Atmos',
      'Ports': '1x Type-C USB4, 1x USB 3.2 Gen 2 Type-C, 2x USB 3.2 Gen 2 Type-A, 1x HDMI 2.1',
      'Connectivity': 'Wi-Fi 6E(802.11ax) (Triple band) 2*2 + Bluetooth 5.3',
      'Keyboard': 'Backlit Chiclet Keyboard 1-Zone RGB',
      'Webcam': '1080P FHD IR Camera for Windows Hello',
      'Dimensions': '31.1 x 22.0 x 1.59 ~ 1.63 cm',
      'Weight': '1.50 kg'
    }
  },
  {
    id: 'oneplus-12',
    name: 'OnePlus 12',
    category: 'Smartphone',
    brand: 'OnePlus',
    price: 64999,
    rating: 4.7,
    popularity: 92,
    productUrl: 'https://www.oneplus.in/12',
    specifications: {
      'Display': '6.82" QHD+ ProXDR Display, LTPO 4.0, 1-120Hz, 4500 nits peak',
      'Resolution': '3168 x 1440 pixels (510 ppi)',
      'Processor': 'Snapdragon 8 Gen 3',
      'RAM': '12GB / 16GB LPDDR5X',
      'Storage': '256GB / 512GB (UFS 4.0)',
      'Main Camera': '50MP (Sony LYT-808) + 64MP Periscope + 48MP Ultrawide',
      'Selfie Camera': '32MP Sony IMX615, f/2.4',
      'Battery': '5400 mAh Dual-cell',
      'Charging': '100W SUPERVOOC, 50W AIRVOOC',
      'Cooling': 'Dual Cryo-velocity VC (9140mm²)',
      'OS': 'OxygenOS 14 based on Android 14',
      'Build': 'Glass front (Victus 2), glass back, aluminum frame',
      'IP Rating': 'IP65 Water & Dust Resistant',
      'NFC': 'Yes, Dual NFC'
    }
  },
  {
    id: 'dell-xps-13',
    name: 'Dell XPS 13 (2024)',
    category: 'Laptop',
    brand: 'Dell',
    price: 139990,
    rating: 4.5,
    popularity: 88,
    productUrl: 'https://www.dell.com/en-in/shop/laptops/xps-13-laptop/spd/xps-13-9340-laptop',
    specifications: {
      'Display': '13.4" FHD+ (1920 x 1200) InfinityEdge, 500 nits, 120Hz',
      'Processor': 'Intel Core Ultra 7 155H (16-core, 24MB Cache, up to 4.8 GHz)',
      'NPU': 'Intel AI Boost',
      'Graphics': 'Intel Arc Graphics',
      'Memory': '16GB LPDDR5x-7467 MT/s',
      'Storage': '512GB M.2 PCIe Gen4 SSD',
      'Battery': '3-Cell, 55Whr',
      'Charging': '60W Type-C Adapter',
      'Ports': '2x Thunderbolt 4 (USB Type-C) with Power Delivery and DisplayPort',
      'Keyboard': 'Full size, backlit, capacitive touch row',
      'Build': 'CNC machined aluminum and Gorilla Glass 3',
      'Audio': 'Studio quality tuning with Waves MaxxAudio Pro',
      'Wireless': 'Intel Killer Wi-Fi 7 1750 (BE200) 2x2 + Bluetooth 5.4',
      'Dimensions': '29.5 x 19.9 x 1.48 cm',
      'Weight': '1.19 kg'
    }
  },
  {
    id: 'xiaomi-14-u',
    name: 'Xiaomi 14 Ultra',
    category: 'Smartphone',
    brand: 'Xiaomi',
    price: 99999,
    rating: 4.8,
    popularity: 88,
    productUrl: 'https://www.mi.com/in/product/xiaomi-14-ultra/',
    specifications: {
      'Display': '6.73" WQHD+ AMOLED, 1-120Hz LTPO, 3000 nits peak',
      'Color': '68B colors, HDR10+, Dolby Vision',
      'Processor': 'Snapdragon 8 Gen 3',
      'RAM': '16GB LPDDR5X',
      'Storage': '512GB (UFS 4.0)',
      'Main Camera': '50MP (1-inch Sony LYT-900) + 50MP Telephoto + 50MP Periscope + 50MP Ultra-wide (Leica Optics)',
      'Selfie Camera': '32MP, f/2.0, 22mm (wide)',
      'Battery': '5000 mAh',
      'Charging': '90W HyperCharge, 80W Wireless HyperCharge',
      'OS': 'Xiaomi HyperOS',
      'Build': 'Xiaomi Shield Glass, Vegan Leather, Aluminum/Titanium frame',
      'IP Rating': 'IP68',
      'NFC': 'Yes'
    }
  }
];
