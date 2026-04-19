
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
      'Display Size': '6.8 inches, 113.5 cm2',
      'Resolution': '1440 x 3120 pixels, 19.5:9 ratio (~505 ppi density)',
      'Protection': 'Corning Gorilla Armor',
      'OS': 'Android 14, One UI 6.1',
      'Chipset': 'Snapdragon 8 Gen 3 (4 nm) - Made for Galaxy',
      'CPU': '8-core (1x3.39GHz Cortex-X4 & 3x3.1GHz Cortex-A720 & 2x2.9GHz Cortex-A720 & 2x2.2GHz Cortex-A520)',
      'GPU': 'Adreno 750 (1 GHz)',
      'RAM': '12GB LPDDR5X',
      'Storage': '256GB / 512GB / 1TB (UFS 4.0)',
      'Main Camera': '200 MP (wide), 10 MP (telephoto), 50 MP (periscope), 12 MP (ultrawide)',
      'Selfie Camera': '12 MP, f/2.2, Dual Pixel PDAF',
      'Battery': '5000 mAh',
      'Charging': '45W wired, 15W wireless, 4.5W reverse wireless',
      'Build Material': 'Titanium frame, Gorilla Glass back/front',
      'Water Resistance': 'IP68 dust/water resistant',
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
      'Display Size': '6.7 inches, 110.2 cm2',
      'Resolution': '1290 x 2796 pixels, 19.5:9 ratio (~460 ppi density)',
      'Protection': 'Ceramic Shield glass',
      'OS': 'iOS 17, upgradable to iOS 17.4',
      'Chipset': 'Apple A17 Pro (3 nm)',
      'CPU': '6-core (2x3.78 GHz + 4x2.11 GHz)',
      'GPU': 'Apple GPU (6-core graphics)',
      'RAM': '8GB',
      'Storage': '256GB / 512GB / 1TB (NVMe)',
      'Main Camera': '48 MP (wide), 12 MP (periscope telephoto), 12 MP (ultrawide), TOF 3D LiDAR scanner',
      'Selfie Camera': '12 MP, f/1.9, SL 3D (depth/biometrics sensor)',
      'Battery': '4441 mAh',
      'Charging': '25W wired, 15W MagSafe',
      'Build Material': 'Titanium frame (grade 5), Gorilla Glass back/front',
      'Water Resistance': 'IP68 dust/water resistant',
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
      'Display Size': '6.7 inches, 108.7 cm2',
      'Resolution': '1344 x 2992 pixels, 20:9 ratio (~489 ppi density)',
      'OS': 'Android 14',
      'Chipset': 'Google Tensor G3 (4 nm)',
      'CPU': '9-core (1x3.0 GHz Cortex-X3 & 4x2.45 GHz Cortex-A715 & 4x2.15 GHz Cortex-A510)',
      'GPU': 'Immortalis-G715s MC10',
      'RAM': '12GB LPDDR5X',
      'Storage': '128GB / 256GB / 512GB (UFS 3.1)',
      'Main Camera': '50 MP (wide), 48 MP (telephoto), 48 MP (ultrawide)',
      'Selfie Camera': '10.5 MP, f/2.2, 20mm (ultrawide)',
      'Battery': '5050 mAh',
      'Charging': '30W wired, 23W wireless',
      'Build Material': 'Aluminum frame, Gorilla Glass Victus 2 back/front',
      'Water Resistance': 'IP68 dust/water resistant',
      'Connectivity': 'Wi-Fi 7, Bluetooth 5.3, NFC, UWB',
      'Dimensions': '162.6 x 76.5 x 8.8 mm',
      'Weight': '213 g'
    }
  },
  {
    id: 'z-fold-6',
    name: 'Galaxy Z Fold 6',
    category: 'Smartphone',
    brand: 'Samsung',
    price: 164999,
    rating: 4.7,
    popularity: 90,
    productUrl: 'https://www.samsung.com/in/smartphones/galaxy-z-fold6/',
    specifications: {
      'Display Type': 'Foldable Dynamic LTPO AMOLED 2X, 120Hz, 2600 nits',
      'Display Size': '7.6 inches (Inner), 6.3 inches (Cover)',
      'Resolution': '1856 x 2160 pixels (Inner), 968 x 2376 pixels (Cover)',
      'OS': 'Android 14, One UI 6.1.1',
      'Chipset': 'Snapdragon 8 Gen 3 for Galaxy',
      'RAM': '12GB',
      'Storage': '256GB / 512GB / 1TB',
      'Main Camera': '50 MP (wide) + 10 MP (tele) + 12 MP (ultrawide)',
      'Selfie Camera': '4 MP (under display), 10 MP (cover)',
      'Battery': '4400 mAh',
      'Charging': '25W wired, 15W wireless',
      'Build Material': 'Enhanced Armor Aluminum, Gorilla Glass Victus 2',
      'Water Resistance': 'IP48 (Water resistant, Limited dust)',
      'Connectivity': 'Wi-Fi 6E, Bluetooth 5.3, NFC, UWB',
      'Weight': '239 g'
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
      'Display Type': 'LTPO AMOLED, 1B colors, 120Hz, Dolby Vision, HDR10+, 4500 nits',
      'Display Size': '6.82 inches',
      'Resolution': '1440 x 3168 pixels (~510 ppi density)',
      'Chipset': 'Snapdragon 8 Gen 3 (4 nm)',
      'RAM': '12GB / 16GB LPDDR5X',
      'Storage': '256GB / 512GB (UFS 4.0)',
      'Main Camera': '50 MP (LYT-808) + 64 MP (Periscope) + 48 MP (Ultrawide)',
      'Battery': '5400 mAh',
      'Charging': '100W wired, 50W wireless',
      'Connectivity': 'Wi-Fi 7, Bluetooth 5.4, NFC, IR Blaster',
      'Build Material': 'Aluminum frame, Gorilla Glass Victus 2 front, Gorilla Glass back',
      'Weight': '220 g'
    }
  },
  {
    id: 'nothing-phone-2',
    name: 'Nothing Phone (2)',
    category: 'Smartphone',
    brand: 'Nothing',
    price: 39999,
    rating: 4.5,
    popularity: 82,
    productUrl: 'https://in.nothing.tech/pages/phone-2',
    specifications: {
      'Display Type': 'LTPO OLED, 120Hz, HDR10+, 1600 nits',
      'Display Size': '6.7 inches',
      'OS': 'Nothing OS 2.5 (Android 14)',
      'Chipset': 'Snapdragon 8+ Gen 1 (4 nm)',
      'RAM': '8GB / 12GB',
      'Storage': '128GB / 256GB / 512GB',
      'Main Camera': '50 MP (wide) + 50 MP (ultrawide)',
      'Selfie Camera': '32 MP',
      'Battery': '4700 mAh',
      'Charging': '45W wired, 15W wireless',
      'Build Material': 'Aluminum frame, Glass back (Glyph Interface)',
      'Weight': '201.2 g'
    }
  },
  {
    id: 'xiaomi-14-ultra',
    name: 'Xiaomi 14 Ultra',
    category: 'Smartphone',
    brand: 'Xiaomi',
    price: 99999,
    rating: 4.8,
    popularity: 88,
    productUrl: 'https://www.mi.com/in/product/xiaomi-14-ultra/',
    specifications: {
      'Display Type': 'LTPO AMOLED, 120Hz, 3000 nits',
      'Display Size': '6.73 inches',
      'OS': 'Xiaomi HyperOS',
      'Chipset': 'Snapdragon 8 Gen 3',
      'RAM': '16GB LPDDR5X',
      'Storage': '512GB (UFS 4.0)',
      'Main Camera': '50MP (1-inch) + 50MP + 50MP + 50MP (Leica Optic)',
      'Battery': '5000 mAh',
      'Charging': '90W wired, 80W wireless',
      'Weight': '219.8 g'
    }
  },
  {
    id: 'vivo-x100-pro',
    name: 'Vivo X100 Pro',
    category: 'Smartphone',
    brand: 'Vivo',
    price: 89999,
    rating: 4.7,
    popularity: 84,
    productUrl: 'https://www.vivo.com/in/products/x100pro',
    specifications: {
      'Display Type': 'LTPO AMOLED, 120Hz, 3000 nits',
      'Chipset': 'Dimensity 9300 (4 nm)',
      'RAM': '16GB',
      'Storage': '512GB',
      'Main Camera': '50 MP (1-inch) + 50 MP + 50 MP (ZEISS Optic)',
      'Battery': '5400 mAh',
      'Charging': '100W wired, 50W wireless',
      'Weight': '221 g'
    }
  },
  {
    id: 'pixel-8a',
    name: 'Google Pixel 8a',
    category: 'Smartphone',
    brand: 'Google',
    price: 52999,
    rating: 4.4,
    popularity: 80,
    productUrl: 'https://store.google.com/in/product/pixel_8a',
    specifications: {
      'Display Type': 'OLED, 120Hz, HDR, 2000 nits',
      'Display Size': '6.1 inches',
      'Chipset': 'Google Tensor G3',
      'RAM': '8GB',
      'Storage': '128GB / 256GB',
      'Main Camera': '64 MP (wide) + 13 MP (ultrawide)',
      'Battery': '4492 mAh',
      'Weight': '188 g'
    }
  },
  {
    id: 'moto-edge-50-pro',
    name: 'Motorola Edge 50 Pro',
    category: 'Smartphone',
    brand: 'Motorola',
    price: 35999,
    rating: 4.3,
    popularity: 78,
    productUrl: 'https://www.motorola.in/smartphones-motorola-edge-50-pro/p',
    specifications: {
      'Display Type': 'P-OLED, 144Hz, HDR10+, 2000 nits',
      'Chipset': 'Snapdragon 7 Gen 3',
      'RAM': '8GB / 12GB',
      'Main Camera': '50 MP + 10 MP + 13 MP',
      'Charging': '125W wired, 50W wireless',
      'IP Rating': 'IP68'
    }
  },
  {
    id: 'iphone-15',
    name: 'iPhone 15',
    category: 'Smartphone',
    brand: 'Apple',
    price: 79900,
    rating: 4.6,
    popularity: 95,
    productUrl: 'https://www.apple.com/in/iphone-15/',
    specifications: {
      'Display Type': 'Super Retina XDR OLED, HDR10, 2000 nits',
      'Display Size': '6.1 inches',
      'Chipset': 'Apple A16 Bionic',
      'RAM': '6GB',
      'Main Camera': '48 MP (wide) + 12 MP (ultrawide)',
      'Connectivity': 'USB-C 2.0',
      'Weight': '171 g'
    }
  },
  {
    id: 's24-plus',
    name: 'Samsung Galaxy S24+',
    category: 'Smartphone',
    brand: 'Samsung',
    price: 99999,
    rating: 4.7,
    popularity: 90,
    productUrl: 'https://www.samsung.com/in/smartphones/galaxy-s24/',
    specifications: {
      'Display Size': '6.7 inches',
      'Resolution': '1440 x 3120 pixels (QHD+)',
      'Chipset': 'Exynos 2400 (India)',
      'RAM': '12GB',
      'Battery': '4900 mAh'
    }
  },
  {
    id: 'oneplus-12r',
    name: 'OnePlus 12R',
    category: 'Smartphone',
    brand: 'OnePlus',
    price: 39999,
    rating: 4.5,
    popularity: 88,
    productUrl: 'https://www.oneplus.in/12r',
    specifications: {
      'Chipset': 'Snapdragon 8 Gen 2',
      'Display Type': 'LTPO4 AMOLED, 120Hz',
      'Battery': '5500 mAh',
      'Charging': '100W wired'
    }
  },
  {
    id: 'macbook-pro-14-m3',
    name: 'MacBook Pro 14 (M3)',
    category: 'Laptop',
    brand: 'Apple',
    price: 169900,
    rating: 4.8,
    popularity: 94,
    productUrl: 'https://www.apple.com/in/macbook-pro/',
    specifications: {
      'Display Type': 'Liquid Retina XDR, 120Hz, 1600 nits peak',
      'Resolution': '3024 x 1964 pixels',
      'Processor': 'Apple M3 (8-core CPU, 10-core GPU)',
      'Memory': '8GB / 16GB / 24GB Unified',
      'Storage': '512GB / 1TB / 2TB SSD',
      'Battery': '70-watt-hour, Up to 22 hrs',
      'Ports': '2x Thunderbolt 4, HDMI, SDXC, MagSafe 3',
      'Weight': '1.55 kg'
    }
  },
  {
    id: 'macbook-air-13-m3',
    name: 'MacBook Air 13 (M3)',
    category: 'Laptop',
    brand: 'Apple',
    price: 114900,
    rating: 4.7,
    popularity: 96,
    productUrl: 'https://www.apple.com/in/macbook-air/',
    specifications: {
      'Display Size': '13.6 inches Liquid Retina',
      'Processor': 'Apple M3 (8-core CPU, up to 10-core GPU)',
      'Memory': '8GB / 16GB Unified',
      'Battery': 'Up to 18 hrs',
      'Ports': '2x Thunderbolt / USB 4, MagSafe 3',
      'Dimensions': '1.13 cm thickness',
      'Weight': '1.24 kg'
    }
  },
  {
    id: 'dell-xps-13-9340',
    name: 'Dell XPS 13 (2024)',
    category: 'Laptop',
    brand: 'Dell',
    price: 139990,
    rating: 4.5,
    popularity: 85,
    productUrl: 'https://www.dell.com/en-in/shop/laptops/xps-13-laptop/spd/xps-13-9340-laptop',
    specifications: {
      'Display': '13.4" FHD+ or QHD+ or 3K+ OLED',
      'Processor': 'Intel Core Ultra 7 155H',
      'NPU': 'Intel AI Boost',
      'RAM': '16GB / 32GB LPDDR5x',
      'Storage': '512GB / 1TB PCIe 4.0',
      'Weight': '1.19 kg'
    }
  },
  {
    id: 'rog-zephyrus-g14-2024',
    name: 'ROG Zephyrus G14 (2024)',
    category: 'Laptop',
    brand: 'ASUS',
    price: 174990,
    rating: 4.7,
    popularity: 91,
    productUrl: 'https://rog.asus.com/in/laptops/rog-zephyrus/rog-zephyrus-g14-2024/',
    specifications: {
      'Display': '14" 3K OLED, 120Hz, G-Sync',
      'Processor': 'AMD Ryzen 9 8945HS',
      'Graphics': 'NVIDIA GeForce RTX 4060 / 4070',
      'RAM': '16GB / 32GB LPDDR5X',
      'Storage': '1TB NVMe Gen4',
      'Weight': '1.50 kg'
    }
  },
  {
    id: 'hp-spectre-x360-14',
    name: 'HP Spectre x360 14',
    category: 'Laptop',
    brand: 'HP',
    price: 164999,
    rating: 4.6,
    popularity: 82,
    productUrl: 'https://www.hp.com/in-en/shop/laptops/spectre.html',
    specifications: {
      'Display': '14" 2.8K (2880 x 1800) OLED Touch',
      'Processor': 'Intel Core Ultra 7 155H',
      'Memory': '32GB LPDDR5x',
      'Webcam': '9MP with AI noise reduction',
      'Build': '2-in-1 Convertible'
    }
  },
  {
    id: 'surface-laptop-7',
    name: 'Surface Laptop 7',
    category: 'Laptop',
    brand: 'Microsoft',
    price: 116999,
    rating: 4.5,
    popularity: 80,
    productUrl: 'https://www.microsoft.com/en-in/surface/devices/surface-laptop-7th-edition',
    specifications: {
      'Processor': 'Snapdragon X Elite / X Plus',
      'Display': '13.8" or 15" PixelSense Flow',
      'NPU': 'Qualcomm Hexagon (45 TOPS)',
      'Battery': 'Up to 22 hrs',
      'Wireless': 'Wi-Fi 7'
    }
  },
  {
    id: 'lenovo-legion-7i',
    name: 'Lenovo Legion 7i (Gen 9)',
    category: 'Laptop',
    brand: 'Lenovo',
    price: 189990,
    rating: 4.7,
    popularity: 86,
    productUrl: 'https://www.lenovo.com/in/en/p/laptops/legion-laptops/legion-7-series/legion-7i-gen-9-(16-inch-intel)/len101g0037',
    specifications: {
      'Processor': 'Intel Core i9-14900HX',
      'Graphics': 'RTX 4070 (115W TGP)',
      'Display': '16" 3.2K (3200 x 2000) IPS, 165Hz',
      'RAM': '32GB DDR5-5600',
      'Storage': '1TB SSD'
    }
  },
  {
    id: 'alienware-m16-r2',
    name: 'Alienware m16 R2',
    category: 'Laptop',
    brand: 'Dell',
    price: 212000,
    rating: 4.6,
    popularity: 75,
    productUrl: 'https://www.dell.com/en-in/shop/laptops/alienware-m16-r2-gaming-laptop/spd/alienware-m16-r2-laptop',
    specifications: {
      'Processor': 'Intel Core Ultra 9 185H',
      'Graphics': 'NVIDIA RTX 4070',
      'Thermal': 'Alienware Cryo-tech',
      'Display': '16" QHD+ 240Hz'
    }
  },
  {
    id: 'zenbook-14-oled',
    name: 'ASUS Zenbook 14 OLED',
    category: 'Laptop',
    brand: 'ASUS',
    price: 99990,
    rating: 4.6,
    popularity: 89,
    productUrl: 'https://www.asus.com/in/laptops/for-home/zenbook/zenbook-14-oled-ux3405/',
    specifications: {
      'Processor': 'Intel Core Ultra 7 155H',
      'Display': '14" 3K 120Hz OLED',
      'Battery': '75Wh',
      'Weight': '1.2 kg'
    }
  },
  {
    id: 'razer-blade-14-2024',
    name: 'Razer Blade 14 (2024)',
    category: 'Laptop',
    brand: 'Razer',
    price: 249000,
    rating: 4.8,
    popularity: 70,
    productUrl: 'https://www.razer.com/gaming-laptops/razer-blade-14',
    specifications: {
      'Processor': 'AMD Ryzen 9 8945HS',
      'Graphics': 'NVIDIA RTX 4070',
      'Display': '14" QHD+ 240Hz',
      'Build': 'CNC Aluminum Unibody'
    }
  },
  {
    id: 'yoga-slim-7x',
    name: 'Lenovo Yoga Slim 7x',
    category: 'Laptop',
    brand: 'Lenovo',
    price: 110990,
    rating: 4.4,
    popularity: 76,
    productUrl: 'https://www.lenovo.com/in/en/p/laptops/yoga/yoga-slim-series/yoga-slim-7x-gen-9-(14-inch-snapdragon)/len101y0049',
    specifications: {
      'Processor': 'Snapdragon X Elite',
      'Display': '14.5" 3K OLED Touch',
      'Weight': '1.28 kg',
      'NPU': '45 TOPS'
    }
  },
  {
    id: 'vivobook-s-15-oled',
    name: 'ASUS Vivobook S 15 OLED',
    category: 'Laptop',
    brand: 'ASUS',
    price: 124990,
    rating: 4.3,
    popularity: 72,
    productUrl: 'https://www.asus.com/in/laptops/for-home/vivobook/asus-vivobook-s-15-oled-s5507/',
    specifications: {
      'Processor': 'Snapdragon X Elite',
      'Display': '15.6" 3K 120Hz OLED',
      'RAM': '32GB LPDDR5X'
    }
  },
  {
    id: 'macbook-pro-16-m3-max',
    name: 'MacBook Pro 16 (M3 Max)',
    category: 'Laptop',
    brand: 'Apple',
    price: 349900,
    rating: 5.0,
    popularity: 88,
    productUrl: 'https://www.apple.com/in/macbook-pro/',
    specifications: {
      'Processor': 'Apple M3 Max (16-core CPU, 40-core GPU)',
      'Memory': '48GB / 64GB / 128GB Unified',
      'Display': '16.2" Liquid Retina XDR',
      'Battery': 'Up to 22 hrs'
    }
  },
  {
    id: 'thinkpad-x1-carbon-12',
    name: 'ThinkPad X1 Carbon Gen 12',
    category: 'Laptop',
    brand: 'Lenovo',
    price: 215000,
    rating: 4.7,
    popularity: 74,
    productUrl: 'https://www.lenovo.com/in/en/p/laptops/thinkpad/thinkpadx1/thinkpad-x1-carbon-gen-12-(14-inch-intel)/len101t0083',
    specifications: {
      'Processor': 'Intel Core Ultra 7 155H',
      'Weight': '1.09 kg',
      'Display': '14" 2.8K OLED',
      'Keyboard': 'TrackPoint / Tactile keys'
    }
  },
  {
    id: 'lg-gram-17-2024',
    name: 'LG Gram 17 (2024)',
    category: 'Laptop',
    brand: 'LG',
    price: 145000,
    rating: 4.5,
    popularity: 65,
    productUrl: 'https://www.lg.com/in/laptops/lg-17z90s-g-adb9u1',
    specifications: {
      'Display': '17" WQXGA (2560 x 1600)',
      'Weight': '1.35 kg (Ultra-light)',
      'Processor': 'Intel Core Ultra 7',
      'Battery': '77Wh'
    }
  },
  {
    id: 'acer-swift-go-14',
    name: 'Acer Swift Go 14',
    category: 'Laptop',
    brand: 'Acer',
    price: 69990,
    rating: 4.2,
    popularity: 81,
    productUrl: 'https://store.acer.com/en-in/acer-swift-go-14-oled-intel-core-ultra-5-processor-14-inch-sfg14-72',
    specifications: {
      'Processor': 'Intel Core Ultra 5 125H',
      'Display': '14" 2.8K OLED',
      'RAM': '16GB LPDDR5X'
    }
  },
  {
    id: 'galaxy-book4-pro',
    name: 'Galaxy Book4 Pro',
    category: 'Laptop',
    brand: 'Samsung',
    price: 154990,
    rating: 4.5,
    popularity: 78,
    productUrl: 'https://www.samsung.com/in/computers/galaxy-book/galaxy-book4-pro-14-inch-intel-core-ultra-7-16gb-512gb-np940xgk-kg1in/',
    specifications: {
      'Display': '14" Dynamic AMOLED 2X Touch',
      'Processor': 'Intel Core Ultra 7',
      'Ecosystem': 'Galaxy Connected Experience'
    }
  }
];
