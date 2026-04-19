
export type DeviceCategory = 'Smartphone' | 'Laptop';

export interface PurchaseLink {
  provider: 'Amazon' | 'Flipkart' | 'Official' | 'Reliance Digital' | 'Croma';
  url: string;
}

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
  purchaseLinks: PurchaseLink[];
}

export const MOCK_DEVICES: Device[] = [
  // --- SMARTPHONES ---
  {
    id: 's24-ultra',
    name: 'Samsung Galaxy S24 Ultra',
    category: 'Smartphone',
    brand: 'Samsung',
    price: 129999,
    rating: 4.8,
    popularity: 98,
    productUrl: 'https://www.samsung.com/in/smartphones/galaxy-s24-ultra/',
    purchaseLinks: [
      { provider: 'Official', url: 'https://www.samsung.com/in/smartphones/galaxy-s24-ultra/buy/' },
      { provider: 'Amazon', url: 'https://www.amazon.in/s?k=s24+ultra' },
      { provider: 'Flipkart', url: 'https://www.flipkart.com/search?q=s24%20ultra' }
    ],
    specifications: {
      'Display Type': 'Dynamic LTPO AMOLED 2X, 120Hz, 2600 nits (Peak)',
      'Display Size': '6.8 inches',
      'Resolution': '1440 x 3120 pixels',
      'PPI': '505 ppi',
      'PWM Dimming': '480Hz',
      'Protection': 'Corning Gorilla Armor',
      'OS': 'Android 14, One UI 6.1',
      'Chipset': 'Snapdragon 8 Gen 3 for Galaxy',
      'CPU': '8-core (1x3.39GHz Cortex-X4)',
      'GPU': 'Adreno 750 (1 GHz)',
      'RAM': '12GB LPDDR5X',
      'Storage': '256GB / 512GB / 1TB (UFS 4.0)',
      'Main Camera': '200 MP (f/1.7) + 50 MP (5x) + 10 MP (3x) + 12 MP (UW)',
      'Video': '8K@30fps, 4K@120fps',
      'Battery': '5000 mAh',
      'Charging': '45W Wired, 15W Wireless',
      'Weight': '232 g',
      'Build': 'Titanium Frame',
      'Water Resistance': 'IP68'
    }
  },
  {
    id: 'iphone-15-pro-max',
    name: 'iPhone 15 Pro Max',
    category: 'Smartphone',
    brand: 'Apple',
    price: 148900,
    rating: 4.9,
    popularity: 99,
    productUrl: 'https://www.apple.com/in/iphone-15-pro/',
    purchaseLinks: [
      { provider: 'Official', url: 'https://www.apple.com/in/shop/buy-iphone/iphone-15-pro' },
      { provider: 'Amazon', url: 'https://www.amazon.in/s?k=iphone+15+pro+max' }
    ],
    specifications: {
      'Display Type': 'LTPO Super Retina XDR OLED',
      'Display Size': '6.7 inches',
      'Resolution': '1290 x 2796 pixels',
      'Refresh Rate': 'ProMotion 1-120Hz',
      'Chipset': 'Apple A17 Pro (3nm)',
      'CPU': '6-core',
      'GPU': '6-core Apple GPU',
      'RAM': '8GB',
      'Storage': '256GB / 512GB / 1TB',
      'Main Camera': '48 MP (Wide) + 12 MP (5x Tele) + 12 MP (UW)',
      'Video': '4K@60fps ProRes Log',
      'Battery': '4441 mAh',
      'Build': 'Titanium Frame',
      'Weight': '221 g',
      'Ports': 'USB Type-C 3.0'
    }
  },
  {
    id: 'pixel-9-pro-xl',
    name: 'Google Pixel 9 Pro XL',
    category: 'Smartphone',
    brand: 'Google',
    price: 124999,
    rating: 4.8,
    popularity: 96,
    productUrl: 'https://store.google.com/in/product/pixel_9_pro',
    purchaseLinks: [
      { provider: 'Flipkart', url: 'https://www.flipkart.com/search?q=pixel%209%20pro%20xl' }
    ],
    specifications: {
      'Display Type': 'LTPO Super Actua Display',
      'Display Size': '6.8 inches',
      'Resolution': '1344 x 2992 pixels',
      'Brightness': '3000 nits (Peak)',
      'Chipset': 'Google Tensor G4',
      'AI NPU': 'Gemini Nano with Multimodality',
      'RAM': '16GB LPDDR5X',
      'Storage': '256GB / 512GB',
      'Main Camera': '50 MP (Wide) + 48 MP (Tele) + 48 MP (UW)',
      'Battery': '5060 mAh',
      'Charging': '37W Wired',
      'Water Resistance': 'IP68'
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
    purchaseLinks: [
      { provider: 'Official', url: 'https://www.oneplus.in/12' },
      { provider: 'Amazon', url: 'https://www.amazon.in/s?k=oneplus+12' }
    ],
    specifications: {
      'Display Type': 'LTPO AMOLED, 120Hz, 4500 nits',
      'Display Size': '6.82 inches',
      'Resolution': '1440 x 3168 pixels',
      'Chipset': 'Snapdragon 8 Gen 3',
      'RAM': '12GB / 16GB',
      'Storage': '256GB / 512GB (UFS 4.0)',
      'Main Camera': '50 MP + 64 MP (3x) + 48 MP (UW)',
      'Battery': '5400 mAh',
      'Charging': '100W SUPERVOOC, 50W Wireless',
      'Weight': '220 g'
    }
  },
  {
    id: 'z-fold-6',
    name: 'Samsung Galaxy Z Fold 6',
    category: 'Smartphone',
    brand: 'Samsung',
    price: 164999,
    rating: 4.7,
    popularity: 90,
    productUrl: 'https://www.samsung.com/in/smartphones/galaxy-z-fold6/',
    purchaseLinks: [
      { provider: 'Official', url: 'https://www.samsung.com/in/smartphones/galaxy-z-fold6/buy/' }
    ],
    specifications: {
      'Main Display': '7.6-inch Foldable Dynamic AMOLED 2X',
      'Cover Display': '6.3-inch Dynamic AMOLED 2X',
      'Resolution': '1856 x 2160 pixels',
      'Chipset': 'Snapdragon 8 Gen 3 for Galaxy',
      'RAM': '12GB',
      'Storage': '256GB / 512GB / 1TB',
      'Main Camera': '50 MP + 10 MP + 12 MP',
      'Battery': '4400 mAh',
      'Charging': '25W Wired',
      'Build': 'Enhanced Armor Aluminum'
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
    purchaseLinks: [
      { provider: 'Official', url: 'https://www.mi.com/in/product/xiaomi-14-ultra/' },
      { provider: 'Amazon', url: 'https://www.amazon.in/s?k=xiaomi+14+ultra' }
    ],
    specifications: {
      'Display': '6.73-inch LTPO AMOLED, 3000 nits',
      'Resolution': '1440 x 3200 pixels',
      'Chipset': 'Snapdragon 8 Gen 3',
      'Optics': 'Leica Summilux (1-inch Variable Aperture)',
      'Main Camera': '50 MP + 50 MP + 50 MP + 50 MP',
      'RAM': '16GB LPDDR5X',
      'Storage': '512GB (UFS 4.0)',
      'Battery': '5000 mAh',
      'Charging': '90W Wired, 80W Wireless'
    }
  },

  // --- LAPTOPS ---
  {
    id: 'rog-g14-2024',
    name: 'ROG Zephyrus G14 (2024)',
    category: 'Laptop',
    brand: 'ASUS',
    price: 174990,
    rating: 4.9,
    popularity: 95,
    productUrl: 'https://rog.asus.com/in/laptops/rog-zephyrus/rog-zephyrus-g14-2024/',
    purchaseLinks: [
      { provider: 'Official', url: 'https://rog.asus.com/in/laptops/rog-zephyrus/rog-zephyrus-g14-2024/' },
      { provider: 'Amazon', url: 'https://www.amazon.in/s?k=rog+zephyrus+g14+2024' }
    ],
    specifications: {
      'Display Type': 'ROG Nebula Display (OLED)',
      'Resolution': '3K (2880 x 1800)',
      'Refresh Rate': '120Hz',
      'Brightness': '650 nits (HDR)',
      'Color Gamut': '100% DCI-P3',
      'Processor': 'AMD Ryzen 9 8945HS',
      'Graphics': 'NVIDIA RTX 4070 Laptop GPU',
      'TGP': '90W (Max)',
      'RAM': '32GB LPDDR5X-6400',
      'Storage': '1TB PCIe 4.0 SSD',
      'Thermal': 'ROG Intelligent Cooling, Liquid Metal',
      'Weight': '1.50 kg',
      'Build': 'CNC Aluminum',
      'Audio': '6-speaker system'
    }
  },
  {
    id: 'mbp-14-m3-max',
    name: 'MacBook Pro 14 (M3 Max)',
    category: 'Laptop',
    brand: 'Apple',
    price: 349900,
    rating: 4.9,
    popularity: 94,
    productUrl: 'https://www.apple.com/in/macbook-pro/',
    purchaseLinks: [
      { provider: 'Official', url: 'https://www.apple.com/in/shop/buy-mac/macbook-pro/14-inch' }
    ],
    specifications: {
      'Display Type': 'Liquid Retina XDR',
      'Refresh Rate': 'ProMotion 120Hz',
      'Brightness': '1600 nits (HDR)',
      'Processor': 'Apple M3 Max (14-core)',
      'GPU': '30-core Apple GPU',
      'Memory': '36GB Unified Memory',
      'Memory Bandwidth': '300GB/s',
      'Storage': '1TB SSD',
      'Battery Life': 'Up to 18 hours',
      'Ports': '3x Thunderbolt 4, HDMI, SDXC',
      'Weight': '1.62 kg'
    }
  },
  {
    id: 'alienware-m18-r2',
    name: 'Alienware m18 R2',
    category: 'Laptop',
    brand: 'Dell',
    price: 429990,
    rating: 4.9,
    popularity: 75,
    productUrl: 'https://www.dell.com/en-in/shop/laptops/alienware-m18-r2-gaming-laptop/spd/alienware-m18-r2-laptop',
    purchaseLinks: [
      { provider: 'Official', url: 'https://www.dell.com/en-in/shop/laptops/alienware-m18-r2-gaming-laptop/spd/alienware-m18-r2-laptop' }
    ],
    specifications: {
      'Display': '18-inch QHD+ 165Hz',
      'Processor': 'Intel Core i9-14900HX',
      'Graphics': 'NVIDIA RTX 4090 Laptop GPU',
      'TGP': '175W',
      'RAM': '64GB DDR5',
      'Storage': '4TB RAID 0 SSD',
      'Thermal': 'Element 31 & Quad Fans',
      'Keyboard': 'CherryMX Mechanical',
      'Weight': '4.23 kg'
    }
  },
  {
    id: 'razer-blade-16-2024',
    name: 'Razer Blade 16 (2024)',
    category: 'Laptop',
    brand: 'Razer',
    price: 389990,
    rating: 4.9,
    popularity: 88,
    productUrl: 'https://www.razer.com/gaming-laptops/razer-blade-16',
    purchaseLinks: [
      { provider: 'Amazon', url: 'https://www.amazon.in/s?k=razer+blade+16+2024' }
    ],
    specifications: {
      'Display': 'Dual-Mode Mini-LED (UHD+ 120Hz / FHD+ 240Hz)',
      'Brightness': '1000 nits (Peak)',
      'Processor': 'Intel Core i9-14900HX',
      'Graphics': 'NVIDIA RTX 4090 Laptop GPU',
      'TGP': '175W',
      'RAM': '32GB DDR5-5600',
      'Storage': '2TB NVMe SSD',
      'Build': 'CNC Aluminum Unibody',
      'Thermal': 'Vapor Chamber Cooling',
      'Weight': '2.45 kg'
    }
  },
  {
    id: 'msi-titan-18-hx',
    name: 'MSI Titan 18 HX',
    category: 'Laptop',
    brand: 'MSI',
    price: 499990,
    rating: 5.0,
    popularity: 65,
    productUrl: 'https://www.msi.com/Laptop/Titan-18-HX-A14VX',
    purchaseLinks: [
      { provider: 'Amazon', url: 'https://www.amazon.in/s?k=msi+titan+18+hx' }
    ],
    specifications: {
      'Display': '18-inch 4K+ Mini-LED 120Hz',
      'Processor': 'Intel Core i9-14900HX',
      'Graphics': 'NVIDIA RTX 4090 Laptop GPU',
      'Total TDP': '270W (CPU + GPU)',
      'RAM': '128GB DDR5 (4 Slots)',
      'Storage': '4TB NVMe SSD',
      'Keyboard': 'SteelSeries Mechanical Cherry MX',
      'Adapter': '400W GaN',
      'Weight': '3.60 kg'
    }
  },
  {
    id: 'thinkpad-x1-gen12',
    name: 'ThinkPad X1 Carbon Gen 12',
    category: 'Laptop',
    brand: 'Lenovo',
    price: 215990,
    rating: 4.8,
    popularity: 82,
    productUrl: 'https://www.lenovo.com/in/en/p/laptops/thinkpad/thinkpadx1/thinkpad-x1-carbon-gen-12/',
    purchaseLinks: [
      { provider: 'Official', url: 'https://www.lenovo.com/in/en/p/laptops/thinkpad/thinkpadx1/thinkpad-x1-carbon-gen-12/' }
    ],
    specifications: {
      'Display': '14-inch 2.8K OLED 120Hz',
      'Processor': 'Intel Core Ultra 7 155H',
      'Architecture': 'Meteor Lake (AI Integrated)',
      'RAM': '32GB LPDDR5X',
      'Storage': '1TB SSD PCIe Gen4',
      'Weight': '1.09 kg',
      'Build': 'Carbon Fiber & Aluminum',
      'Security': 'TPM 2.0, Fingerprint, IR Camera'
    }
  },
  {
    id: 'xps-13-9340',
    name: 'Dell XPS 13 (2024)',
    category: 'Laptop',
    brand: 'Dell',
    price: 139990,
    rating: 4.7,
    popularity: 85,
    productUrl: 'https://www.dell.com/en-in/shop/laptops/new-xps-13/spd/xps-13-9340-laptop',
    purchaseLinks: [
      { provider: 'Official', url: 'https://www.dell.com/en-in/shop/laptops/new-xps-13/spd/xps-13-9340-laptop' }
    ],
    specifications: {
      'Display': '13.4-inch OLED Touch, 500 nits',
      'Resolution': '3K (2880 x 1800)',
      'Processor': 'Intel Core Ultra 7 155H',
      'Graphics': 'Intel Arc Graphics',
      'RAM': '16GB / 32GB LPDDR5x',
      'Storage': '512GB / 1TB SSD',
      'Keyboard': 'Zero-lattice with Capacitive Touch Row',
      'Weight': '1.19 kg'
    }
  },
  {
    id: 'zenbook-14-oled',
    name: 'ASUS Zenbook 14 OLED',
    category: 'Laptop',
    brand: 'ASUS',
    price: 99990,
    rating: 4.6,
    popularity: 88,
    productUrl: 'https://www.asus.com/in/laptops/for-home/zenbook/asus-zenbook-14-oled-ux3405/',
    purchaseLinks: [
      { provider: 'Flipkart', url: 'https://www.flipkart.com/search?q=zenbook+14+oled+ux3405' }
    ],
    specifications: {
      'Display': '14-inch 3K OLED 120Hz',
      'Processor': 'Intel Core Ultra 5 / 7',
      'NPU': 'Intel AI Boost',
      'Battery': '75Wh (Up to 15 hours)',
      'RAM': '16GB LPDDR5X',
      'Storage': '1TB SSD',
      'Ports': '2x Thunderbolt 4, HDMI 2.1, USB-A',
      'Weight': '1.20 kg'
    }
  },
  {
    id: 'rog-strix-scar-18',
    name: 'ROG Strix SCAR 18 (2024)',
    category: 'Laptop',
    brand: 'ASUS',
    price: 359990,
    rating: 4.9,
    popularity: 80,
    productUrl: 'https://rog.asus.com/in/laptops/rog-strix/rog-strix-scar-18-2024/',
    purchaseLinks: [
      { provider: 'Amazon', url: 'https://www.amazon.in/s?k=rog+strix+scar+18+2024' }
    ],
    specifications: {
      'Display': '18-inch QHD+ 240Hz Mini LED',
      'Processor': 'Intel Core i9-14900HX',
      'Graphics': 'NVIDIA RTX 4090 Laptop GPU',
      'TGP': '175W',
      'Thermal': 'Tri-Fan Technology, Liquid Metal Conductonaut Extreme',
      'RAM': '32GB DDR5-5600',
      'Storage': '2TB SSD RAID 0',
      'Build': 'Sporty Translucent Chassis',
      'Weight': '3.10 kg'
    }
  },

  // --- ADDING MORE DEVICES FOR DENSITY ---
  {
    id: 'nothing-phone-2',
    name: 'Nothing Phone (2)',
    category: 'Smartphone',
    brand: 'Nothing',
    price: 39999,
    rating: 4.6,
    popularity: 85,
    productUrl: 'https://in.nothing.tech/pages/phone-2',
    purchaseLinks: [{ provider: 'Flipkart', url: 'https://www.flipkart.com/search?q=nothing%20phone%202' }],
    specifications: {
      'Display': '6.7-inch LTPO OLED, 120Hz',
      'Chipset': 'Snapdragon 8+ Gen 1',
      'Unique Feature': 'Glyph Interface LED',
      'Main Camera': '50 MP + 50 MP',
      'RAM': '8GB / 12GB',
      'Storage': '128GB / 256GB / 512GB',
      'Battery': '4700 mAh',
      'OS': 'Nothing OS 2.5'
    }
  },
  {
    id: 'vivobook-s15-oled',
    name: 'ASUS Vivobook S 15 OLED (Snapdragon)',
    category: 'Laptop',
    brand: 'ASUS',
    price: 124990,
    rating: 4.7,
    popularity: 91,
    productUrl: 'https://www.asus.com/in/laptops/for-home/vivobook/asus-vivobook-s-15-s5507/',
    purchaseLinks: [{ provider: 'Official', url: 'https://www.asus.com/in/laptops/for-home/vivobook/asus-vivobook-s-15-s5507/' }],
    specifications: {
      'Processor': 'Snapdragon X Elite',
      'NPU': '45 TOPS Qualcomm Hexagon',
      'Display': '15.6-inch 3K OLED 120Hz',
      'RAM': '16GB LPDDR5X',
      'Storage': '1TB SSD',
      'Battery': '70Wh (Up to 18 hours)',
      'Weight': '1.42 kg',
      'OS': 'Windows 11 with AI Copilot+'
    }
  },
  {
    id: 'legion-pro-7i',
    name: 'Lenovo Legion Pro 7i Gen 9',
    category: 'Laptop',
    brand: 'Lenovo',
    price: 299990,
    rating: 4.8,
    popularity: 83,
    productUrl: 'https://www.lenovo.com/in/en/p/laptops/legion-laptops/legion-7-series/legion-pro-7i-gen-9-16-inch-intel/',
    purchaseLinks: [{ provider: 'Official', url: 'https://www.lenovo.com/in/en/p/laptops/legion-laptops/legion-7-series/legion-pro-7i-gen-9-16-inch-intel/' }],
    specifications: {
      'Display': '16-inch WQXGA 240Hz',
      'Processor': 'Intel Core i9-14900HX',
      'Graphics': 'NVIDIA RTX 4080 Laptop GPU',
      'TGP': '175W',
      'AI Chip': 'Lenovo LA3-P AI Chip',
      'RAM': '32GB DDR5',
      'Storage': '1TB SSD',
      'Cooling': 'Legion ColdFront 5.0'
    }
  },
  {
    id: 'surface-laptop-7',
    name: 'Microsoft Surface Laptop 7',
    category: 'Laptop',
    brand: 'Microsoft',
    price: 116999,
    rating: 4.7,
    popularity: 87,
    productUrl: 'https://www.microsoft.com/en-in/surface/devices/surface-laptop-7th-edition',
    purchaseLinks: [{ provider: 'Reliance Digital', url: 'https://www.reliancedigital.in/s?q=surface+laptop+7' }],
    specifications: {
      'Processor': 'Snapdragon X Plus / Elite',
      'Display': '13.8 / 15-inch PixelSense Flow',
      'Refresh Rate': '120Hz',
      'RAM': '16GB / 32GB LPDDR5x',
      'Storage': '256GB / 512GB / 1TB',
      'Battery Life': 'Up to 22 hours',
      'AI features': 'Recall, Live Captions, Studio Effects'
    }
  },
  {
    id: 'pixel-8a',
    name: 'Google Pixel 8a',
    category: 'Smartphone',
    brand: 'Google',
    price: 52999,
    rating: 4.5,
    popularity: 89,
    productUrl: 'https://store.google.com/in/product/pixel_8a',
    purchaseLinks: [{ provider: 'Flipkart', url: 'https://www.flipkart.com/search?q=pixel%208a' }],
    specifications: {
      'Display': '6.1-inch Actua Display, 120Hz',
      'Chipset': 'Google Tensor G3',
      'Main Camera': '64 MP + 13 MP',
      'RAM': '8GB',
      'Storage': '128GB / 256GB',
      'Battery': '4492 mAh',
      'Update Support': '7 years of Security & OS updates',
      'Water Resistance': 'IP67'
    }
  },
  {
    id: 'moto-edge-50-ultra',
    name: 'Motorola Edge 50 Ultra',
    category: 'Smartphone',
    brand: 'Motorola',
    price: 54999,
    rating: 4.6,
    popularity: 82,
    productUrl: 'https://www.motorola.in/smartphones-motorola-edge-50-ultra/p',
    purchaseLinks: [{ provider: 'Flipkart', url: 'https://www.flipkart.com/search?q=edge%2050%20ultra' }],
    specifications: {
      'Display': '6.7-inch 1.5K pOLED, 144Hz',
      'Chipset': 'Snapdragon 8s Gen 3',
      'RAM': '12GB',
      'Storage': '512GB',
      'Main Camera': '50 MP + 64 MP (3x) + 50 MP (UW)',
      'Charging': '125W Wired, 50W Wireless',
      'Build': 'Wooden / Vegan Leather back options'
    }
  },
  {
    id: 'iphone-15',
    name: 'iPhone 15',
    category: 'Smartphone',
    brand: 'Apple',
    price: 79900,
    rating: 4.7,
    popularity: 95,
    productUrl: 'https://www.apple.com/in/iphone-15/',
    purchaseLinks: [{ provider: 'Official', url: 'https://www.apple.com/in/shop/buy-iphone/iphone-15' }],
    specifications: {
      'Display': '6.1-inch Super Retina XDR',
      'Dynamic Island': 'Yes',
      'Chipset': 'Apple A16 Bionic',
      'Main Camera': '48 MP + 12 MP',
      'Ports': 'USB Type-C',
      'Build': 'Color-infused glass back'
    }
  },
  {
    id: 'hp-omen-transcend-14',
    name: 'HP Omen Transcend 14',
    category: 'Laptop',
    brand: 'HP',
    price: 174999,
    rating: 4.8,
    popularity: 84,
    productUrl: 'https://www.hp.com/in-en/shop/laptops/omen-transcend-14-inch-gaming-laptop-u0000.html',
    purchaseLinks: [{ provider: 'Official', url: 'https://www.hp.com/in-en/shop/laptops/omen.html' }],
    specifications: {
      'Display': '14-inch 2.8K OLED 120Hz',
      'Processor': 'Intel Core Ultra 7 / 9',
      'Graphics': 'NVIDIA RTX 4060 / 4070 Laptop GPU',
      'TGP': '65W / 80W',
      'RAM': '16GB / 32GB LPDDR5x',
      'Weight': '1.63 kg',
      'Audio': 'HyperX tuned audio'
    }
  },
  {
    id: 's24-plus',
    name: 'Samsung Galaxy S24 Plus',
    category: 'Smartphone',
    brand: 'Samsung',
    price: 99999,
    rating: 4.7,
    popularity: 88,
    productUrl: 'https://www.samsung.com/in/smartphones/galaxy-s24/',
    purchaseLinks: [{ provider: 'Official', url: 'https://www.samsung.com/in/smartphones/galaxy-s24/buy/' }],
    specifications: {
      'Display': '6.7-inch QHD+ Dynamic AMOLED 2X',
      'Chipset': 'Exynos 2400 (India)',
      'RAM': '12GB',
      'Storage': '256GB / 512GB',
      'Main Camera': '50 MP + 10 MP + 12 MP',
      'Battery': '4900 mAh',
      'Charging': '45W Wired'
    }
  },
  {
    id: 'rog-phone-8-pro',
    name: 'ROG Phone 8 Pro',
    category: 'Smartphone',
    brand: 'ASUS',
    price: 94999,
    rating: 4.9,
    popularity: 78,
    productUrl: 'https://rog.asus.com/in/phones/rog-phone-8-pro/',
    purchaseLinks: [{ provider: 'Amazon', url: 'https://www.amazon.in/s?k=rog+phone+8+pro' }],
    specifications: {
      'Display': '6.78-inch LTPO AMOLED, 165Hz',
      'Chipset': 'Snapdragon 8 Gen 3',
      'Cooling': 'GameCool 8 Thermal System',
      'Unique Feature': 'AniMe Vision Mini-LED Display',
      'RAM': '16GB / 24GB LPDDR5X',
      'Storage': '512GB / 1TB UFS 4.0',
      'Battery': '5500 mAh'
    }
  },
  {
    id: 'mba-13-m3',
    name: 'MacBook Air 13 (M3)',
    category: 'Laptop',
    brand: 'Apple',
    price: 114900,
    rating: 4.8,
    popularity: 97,
    productUrl: 'https://www.apple.com/in/macbook-air/',
    purchaseLinks: [{ provider: 'Official', url: 'https://www.apple.com/in/shop/buy-mac/macbook-air/13-inch-m3' }],
    specifications: {
      'Processor': 'Apple M3 (8-core CPU, 8/10-core GPU)',
      'Display': '13.6-inch Liquid Retina',
      'Memory': '8GB / 16GB / 24GB',
      'Storage': '256GB to 2TB',
      'Battery Life': 'Up to 18 hours',
      'Weight': '1.24 kg',
      'Build': 'Recycled Aluminum, Silent Fanless Design'
    }
  },
  {
    id: 'pixel-fold',
    name: 'Google Pixel Fold',
    category: 'Smartphone',
    brand: 'Google',
    price: 169999,
    rating: 4.6,
    popularity: 70,
    productUrl: 'https://store.google.com/product/pixel_fold',
    purchaseLinks: [{ provider: 'Amazon', url: 'https://www.amazon.in/s?k=pixel+fold' }],
    specifications: {
      'Main Display': '7.6-inch Foldable OLED 120Hz',
      'Chipset': 'Google Tensor G2',
      'RAM': '12GB',
      'Storage': '256GB / 512GB',
      'Main Camera': '48 MP Triple Rear',
      'Weight': '283 g',
      'Unique Feature': 'Thin foldable profile'
    }
  },
  {
    id: 'vivobook-pro-15-oled',
    name: 'ASUS Vivobook Pro 15 OLED',
    category: 'Laptop',
    brand: 'ASUS',
    price: 89990,
    rating: 4.5,
    popularity: 82,
    purchaseLinks: [{ provider: 'Flipkart', url: 'https://www.flipkart.com/search?q=vivobook+pro+15+oled' }],
    specifications: {
      'Display': '15.6-inch 2.8K OLED 120Hz',
      'Processor': 'Ryzen 7 5800H / Core i7-12th Gen',
      'Graphics': 'RTX 3050 / 4050 Laptop GPU',
      'RAM': '16GB',
      'Storage': '512GB / 1TB SSD',
      'Feature': 'ASUS DialPad'
    },
    productUrl: 'https://www.asus.com/in/laptops/for-home/vivobook/asus-vivobook-pro-15-oled-k6500/'
  },
  {
    id: 's23-ultra-legacy',
    name: 'Samsung Galaxy S23 Ultra',
    category: 'Smartphone',
    brand: 'Samsung',
    price: 89999,
    rating: 4.8,
    popularity: 75,
    productUrl: 'https://www.samsung.com/in/smartphones/galaxy-s23-ultra/',
    purchaseLinks: [{ provider: 'Amazon', url: 'https://www.amazon.in/s?k=s23+ultra' }],
    specifications: {
      'Chipset': 'Snapdragon 8 Gen 2 for Galaxy',
      'Main Camera': '200 MP Primary',
      'Display': '6.8-inch Dynamic AMOLED 2X',
      'Stylus': 'Integrated S-Pen',
      'Battery': '5000 mAh'
    }
  },
  {
    id: 'oppo-find-n3-flip',
    name: 'Oppo Find N3 Flip',
    category: 'Smartphone',
    brand: 'Oppo',
    price: 94999,
    rating: 4.6,
    popularity: 68,
    productUrl: 'https://www.oppo.com/in/smartphones/series-find-n/find-n3-flip/',
    purchaseLinks: [{ provider: 'Flipkart', url: 'https://www.flipkart.com/search?q=find%20n3%20flip' }],
    specifications: {
      'Display': '6.8-inch Foldable LTPO AMOLED',
      'Cover Screen': '3.26-inch Vertical',
      'Chipset': 'MediaTek Dimensity 9200',
      'Camera': 'Hasselblad 50 MP + 32 MP + 48 MP',
      'Battery': '4300 mAh'
    }
  },
  {
    id: 'yoga-slim-7i-aura',
    name: 'Lenovo Yoga Slim 7i Aura Edition',
    category: 'Laptop',
    brand: 'Lenovo',
    price: 149990,
    rating: 4.8,
    popularity: 86,
    productUrl: 'https://www.lenovo.com/in/en/yoga/slim-series/yoga-slim-7i-aura-edition-gen-9/',
    purchaseLinks: [{ provider: 'Official', url: 'https://www.lenovo.com/in/en/p/laptops/yoga/yoga-slim-series/lenovo-yoga-slim-7i-gen-9-14-inch-intel/' }],
    specifications: {
      'Processor': 'Intel Core Ultra 7 (Series 2)',
      'Architecture': 'Lunar Lake',
      'Display': '15-inch 2.8K OLED 120Hz',
      'RAM': '32GB LPDDR5X',
      'AI NPU': '47 TOPS',
      'Weight': '1.46 kg',
      'Smart Feature': 'Aura Edition Experience Tools'
    }
  },
  {
    id: 'iphone-14-plus',
    name: 'iPhone 14 Plus',
    category: 'Smartphone',
    brand: 'Apple',
    price: 64999,
    rating: 4.5,
    popularity: 80,
    productUrl: 'https://www.apple.com/in/iphone-14/',
    purchaseLinks: [{ provider: 'Amazon', url: 'https://www.amazon.in/s?k=iphone+14+plus' }],
    specifications: {
      'Display': '6.7-inch Super Retina XDR',
      'Chipset': 'Apple A15 Bionic',
      'Battery': 'Longest iPhone battery life (at launch)',
      'Main Camera': '12 MP Dual System',
      'Build': 'Aerospace-grade aluminum'
    }
  },
  {
    id: 'razer-blade-14-2024',
    name: 'Razer Blade 14 (2024)',
    category: 'Laptop',
    brand: 'Razer',
    price: 239990,
    rating: 4.8,
    popularity: 82,
    productUrl: 'https://www.razer.com/gaming-laptops/razer-blade-14',
    purchaseLinks: [{ provider: 'Amazon', url: 'https://www.amazon.in/s?k=razer+blade+14+2024' }],
    specifications: {
      'Processor': 'AMD Ryzen 9 8945HS',
      'Graphics': 'NVIDIA RTX 4070 Laptop GPU',
      'Display': '14-inch QHD+ 240Hz',
      'TGP': '140W',
      'RAM': '32GB DDR5-5600',
      'Weight': '1.84 kg',
      'Build': 'Mercury / Black CNC Aluminum'
    }
  },
  {
    id: 'oneplus-open',
    name: 'OnePlus Open',
    category: 'Smartphone',
    brand: 'OnePlus',
    price: 139999,
    rating: 4.9,
    popularity: 85,
    productUrl: 'https://www.oneplus.in/oneplus-open',
    purchaseLinks: [{ provider: 'Official', url: 'https://www.oneplus.in/oneplus-open' }],
    specifications: {
      'Main Display': '7.82-inch Flexi-fluid AMOLED 120Hz',
      'Cover Display': '6.31-inch 120Hz',
      'Chipset': 'Snapdragon 8 Gen 2',
      'RAM': '16GB LPDDR5X',
      'Optics': 'Hasselblad 48 MP + 64 MP + 48 MP',
      'Weight': '239 g'
    }
  },
  {
    id: 'mac-mini-m4',
    name: 'Mac Mini (M4 Pro)',
    category: 'Laptop', // Categorized here for comparison utility, though technically a desktop
    brand: 'Apple',
    price: 149900,
    rating: 4.9,
    popularity: 92,
    productUrl: 'https://www.apple.com/in/mac-mini/',
    purchaseLinks: [{ provider: 'Official', url: 'https://www.apple.com/in/shop/buy-mac/mac-mini' }],
    specifications: {
      'Processor': 'Apple M4 Pro (12-core CPU)',
      'GPU': '16-core GPU',
      'Memory': '24GB / 48GB / 64GB',
      'Ports': '3x Thunderbolt 5 (M4 Pro model)',
      'Form Factor': 'Ultra-compact 5x5 inch footprint',
      'Thermal': 'Innovative bottom airflow architecture'
    }
  },
  {
    id: 'legion-slim-5i',
    name: 'Lenovo Legion Slim 5i',
    category: 'Laptop',
    brand: 'Lenovo',
    price: 119990,
    rating: 4.6,
    popularity: 84,
    purchaseLinks: [{ provider: 'Amazon', url: 'https://www.amazon.in/s?k=legion+slim+5i' }],
    specifications: {
      'Processor': 'Intel Core i7-13th Gen',
      'Graphics': 'RTX 4060 Laptop GPU',
      'Display': '16-inch WQXGA 165Hz',
      'TGP': '125W',
      'RAM': '16GB DDR5',
      'Weight': '2.40 kg'
    },
    productUrl: 'https://www.lenovo.com/in/en/p/laptops/legion-laptops/legion-5-series/legion-slim-5i-gen-8-16-inch-intel/'
  },
  {
    id: 'surface-pro-11',
    name: 'Microsoft Surface Pro 11',
    category: 'Laptop',
    brand: 'Microsoft',
    price: 109999,
    rating: 4.7,
    popularity: 81,
    productUrl: 'https://www.microsoft.com/en-in/surface/devices/surface-pro-11th-edition',
    purchaseLinks: [{ provider: 'Croma', url: 'https://www.croma.com/search?q=surface+pro+11' }],
    specifications: {
      'Processor': 'Snapdragon X Plus / Elite',
      'Display': '13-inch OLED / LCD',
      'Refresh Rate': '120Hz',
      'AI TOPS': '45 TOPS',
      'Build': 'Aluminum, Kickstand design',
      'Connectivity': 'Wi-Fi 7, 2x USB-C (USB 4)'
    }
  },
  {
    id: 'vivo-x100-pro',
    name: 'Vivo X100 Pro',
    category: 'Smartphone',
    brand: 'Vivo',
    price: 89999,
    rating: 4.8,
    popularity: 76,
    productUrl: 'https://www.vivo.com/in/products/x100pro',
    purchaseLinks: [{ provider: 'Flipkart', url: 'https://www.flipkart.com/search?q=vivo%20x100%20pro' }],
    specifications: {
      'Chipset': 'MediaTek Dimensity 9300',
      'Optics': 'ZEISS APO Floating Telephoto',
      'Main Camera': '50 MP (1-inch) + 50 MP + 50 MP',
      'Display': 'LTPO AMOLED, 3000 nits',
      'Battery': '5400 mAh',
      'Charging': '100W FlashCharge'
    }
  },
  {
    id: 'msi-stealth-16-ai',
    name: 'MSI Stealth 16 AI Studio',
    category: 'Laptop',
    brand: 'MSI',
    price: 259990,
    rating: 4.7,
    popularity: 72,
    productUrl: 'https://www.msi.com/Laptop/Stealth-16-AI-Studio-A1V',
    purchaseLinks: [{ provider: 'Amazon', url: 'https://www.amazon.in/s?k=msi+stealth+16+ai' }],
    specifications: {
      'Processor': 'Intel Core Ultra 9 185H',
      'Graphics': 'RTX 4080 Laptop GPU',
      'Display': '16-inch 4K OLED 120Hz',
      'RAM': '32GB DDR5',
      'Weight': '1.99 kg',
      'Build': 'Magnesium-Aluminum Alloy',
      'Thermal': 'Shared-Pipe Cooling'
    }
  },
  {
    id: 'rog-zephyrus-m16',
    name: 'ROG Zephyrus M16 (2023)',
    category: 'Laptop',
    brand: 'ASUS',
    price: 289990,
    rating: 4.8,
    popularity: 68,
    productUrl: 'https://rog.asus.com/in/laptops/rog-zephyrus/rog-zephyrus-m16-2023-series/',
    purchaseLinks: [{ provider: 'Official', url: 'https://rog.asus.com/in/laptops/rog-zephyrus/rog-zephyrus-m16-2023-series/' }],
    specifications: {
      'Display': '16-inch QHD+ 240Hz Nebula HDR (Mini LED)',
      'Processor': 'Intel Core i9-13900H',
      'Graphics': 'RTX 4090 Laptop GPU',
      'TGP': '145W',
      'RAM': '32GB DDR5',
      'Unique Feature': 'AniMe Matrix display on lid'
    }
  },
  {
    id: 'mba-15-m3',
    name: 'MacBook Air 15 (M3)',
    category: 'Laptop',
    brand: 'Apple',
    price: 134900,
    rating: 4.8,
    popularity: 94,
    productUrl: 'https://www.apple.com/in/macbook-air-15/',
    purchaseLinks: [{ provider: 'Official', url: 'https://www.apple.com/in/shop/buy-mac/macbook-air/15-inch-m3' }],
    specifications: {
      'Display': '15.3-inch Liquid Retina',
      'Processor': 'Apple M3 (8-core CPU, 10-core GPU)',
      'Memory': 'Up to 24GB',
      'Storage': 'Up to 2TB',
      'Audio': '6-speaker sound system with woofers',
      'Weight': '1.51 kg'
    }
  },
  {
    id: 'moto-razr-50-ultra',
    name: 'Motorola Razr 50 Ultra',
    category: 'Smartphone',
    brand: 'Motorola',
    price: 89999,
    rating: 4.7,
    popularity: 83,
    productUrl: 'https://www.motorola.in/smartphones-motorola-razr-50-ultra/p',
    purchaseLinks: [{ provider: 'Amazon', url: 'https://www.amazon.in/s?k=razr+50+ultra' }],
    specifications: {
      'Display': '6.9-inch Foldable pOLED 165Hz',
      'Cover Screen': '4.0-inch pOLED (Full functional)',
      'Chipset': 'Snapdragon 8s Gen 3',
      'Camera': '50 MP + 50 MP (Telephoto)',
      'Build': 'Springy IPX8 Water Resistance',
      'AI Features': 'Moto AI Photo Enhancement'
    }
  },
  {
    id: 'rog-phone-7-ultimate',
    name: 'ROG Phone 7 Ultimate',
    category: 'Smartphone',
    brand: 'ASUS',
    price: 99999,
    rating: 4.8,
    popularity: 62,
    productUrl: 'https://rog.asus.com/in/phones/rog-phone-7-ultimate/',
    purchaseLinks: [{ provider: 'Amazon', url: 'https://www.amazon.in/s?k=rog+phone+7+ultimate' }],
    specifications: {
      'Cooling': 'AeroActive Portal',
      'Display': '6.78-inch AMOLED 165Hz',
      'RAM': '16GB LPDDR5X',
      'Storage': '512GB UFS 4.0',
      'Unique Feature': 'ROG Vision rear display',
      'Battery': '6000 mAh Dual-cell'
    }
  },
  {
    id: 'hp-victus-16',
    name: 'HP Victus 16 (2024)',
    category: 'Laptop',
    brand: 'HP',
    price: 74990,
    rating: 4.4,
    popularity: 88,
    productUrl: 'https://www.hp.com/in-en/shop/laptops/victus.html',
    purchaseLinks: [{ provider: 'Flipkart', url: 'https://www.flipkart.com/search?q=hp%20victus%2016' }],
    specifications: {
      'Processor': 'Intel Core i5-13th Gen / Ryzen 5 7000',
      'Graphics': 'RTX 3050 / 4050 Laptop GPU',
      'Display': '16.1-inch FHD 144Hz',
      'RAM': '16GB DDR5',
      'Storage': '512GB SSD',
      'Keyboard': 'Single zone RGB backlit'
    }
  },
  {
    id: 'pixel-8-pro-legacy',
    name: 'Google Pixel 8 Pro',
    category: 'Smartphone',
    brand: 'Google',
    price: 99999,
    rating: 4.7,
    popularity: 81,
    productUrl: 'https://store.google.com/product/pixel_8_pro',
    purchaseLinks: [{ provider: 'Flipkart', url: 'https://www.flipkart.com/search?q=pixel%208%20pro' }],
    specifications: {
      'Chipset': 'Google Tensor G3',
      'Display': '6.7-inch Super Actua, 120Hz',
      'Main Camera': '50 MP + 48 MP + 48 MP',
      'Unique Feature': 'Temperature Sensor',
      'Updates': '7 years of support'
    }
  },
  {
    id: 'xps-14-9440',
    name: 'Dell XPS 14 (2024)',
    category: 'Laptop',
    brand: 'Dell',
    price: 189990,
    rating: 4.7,
    popularity: 78,
    productUrl: 'https://www.dell.com/en-in/shop/laptops/new-xps-14/spd/xps-14-9440-laptop',
    purchaseLinks: [{ provider: 'Official', url: 'https://www.dell.com/en-in/shop/laptops/new-xps-14/spd/xps-14-9440-laptop' }],
    specifications: {
      'Processor': 'Intel Core Ultra 7 155H',
      'Graphics': 'RTX 4050 Laptop GPU (30W)',
      'Display': '14.5-inch 3.2K OLED Touch',
      'RAM': '32GB LPDDR5x',
      'Build': 'Machined Aluminum & Glass',
      'Weight': '1.68 kg'
    }
  },
  {
    id: 'zenbook-duo-2024',
    name: 'ASUS Zenbook DUO (2024)',
    category: 'Laptop',
    brand: 'ASUS',
    price: 159990,
    rating: 4.9,
    popularity: 85,
    productUrl: 'https://www.asus.com/in/laptops/for-home/zenbook/asus-zenbook-duo-2024-ux8406/',
    purchaseLinks: [{ provider: 'Flipkart', url: 'https://www.flipkart.com/search?q=zenbook+duo+2024' }],
    specifications: {
      'Display': 'Dual 14-inch 3K OLED 120Hz',
      'Processor': 'Intel Core Ultra 7 / 9',
      'Unique Feature': 'Integrated Kickstand & Detachable Keyboard',
      'RAM': '32GB LPDDR5X',
      'Storage': '1TB / 2TB SSD',
      'Weight': '1.35 kg (without keyboard)'
    }
  },
  {
    id: 'iphone-13',
    name: 'iPhone 13',
    category: 'Smartphone',
    brand: 'Apple',
    price: 49999,
    rating: 4.6,
    popularity: 96,
    productUrl: 'https://www.apple.com/in/iphone-13/',
    purchaseLinks: [{ provider: 'Amazon', url: 'https://www.amazon.in/s?k=iphone+13' }],
    specifications: {
      'Display': '6.1-inch Super Retina XDR',
      'Chipset': 'Apple A15 Bionic',
      'Main Camera': '12 MP Dual System',
      'Build': 'Aluminum with Ceramic Shield front',
      'Popularity': 'Best selling high-end phone in India'
    }
  },
  {
    id: 'oneplus-12r',
    name: 'OnePlus 12R',
    category: 'Smartphone',
    brand: 'OnePlus',
    price: 39999,
    rating: 4.7,
    popularity: 93,
    productUrl: 'https://www.oneplus.in/12r',
    purchaseLinks: [{ provider: 'Amazon', url: 'https://www.amazon.in/s?k=oneplus+12r' }],
    specifications: {
      'Display': '6.78-inch LTPO 4.0 AMOLED 120Hz',
      'Chipset': 'Snapdragon 8 Gen 2',
      'Battery': '5500 mAh (Largest in OnePlus)',
      'Charging': '100W SUPERVOOC',
      'RAM': '8GB / 16GB LPDDR5X'
    }
  },
  {
    id: 'legion-5-pro-amd',
    name: 'Lenovo Legion 5 Pro (AMD)',
    category: 'Laptop',
    brand: 'Lenovo',
    price: 139990,
    rating: 4.7,
    popularity: 89,
    purchaseLinks: [{ provider: 'Official', url: 'https://www.lenovo.com/in/en/p/laptops/legion-laptops/legion-5-series/legion-5-pro-gen-7-16-inch-amd/' }],
    specifications: {
      'Processor': 'AMD Ryzen 7 6800H / 7840HS',
      'Graphics': 'RTX 3060 / 4060 Laptop GPU',
      'Display': '16-inch WQXGA 165Hz/240Hz',
      'RAM': '16GB DDR5',
      'Build': 'Aluminum Chassis'
    },
    productUrl: 'https://www.lenovo.com/in/en/laptops/legion-laptops/legion-5-series/Legion-5-Pro-Gen-7-16-inch-AMD/p/LEN101G0015'
  },
  {
    id: 'z-flip-6',
    name: 'Samsung Galaxy Z Flip 6',
    category: 'Smartphone',
    brand: 'Samsung',
    price: 109999,
    rating: 4.7,
    popularity: 91,
    productUrl: 'https://www.samsung.com/in/smartphones/galaxy-z-flip6/',
    purchaseLinks: [{ provider: 'Official', url: 'https://www.samsung.com/in/smartphones/galaxy-z-flip6/buy/' }],
    specifications: {
      'Main Display': '6.7-inch Dynamic AMOLED 2X',
      'Cover Screen': '3.4-inch Super AMOLED',
      'Chipset': 'Snapdragon 8 Gen 3 for Galaxy',
      'Camera': '50 MP Dual Rear',
      'Unique Feature': 'FlexCam with Auto Zoom',
      'Vapor Chamber': 'First Z Flip with VC cooling'
    }
  },
  {
    id: 'zenbook-s-16-oled',
    name: 'ASUS Zenbook S 16 OLED',
    category: 'Laptop',
    brand: 'ASUS',
    price: 149990,
    rating: 4.8,
    popularity: 84,
    productUrl: 'https://www.asus.com/in/laptops/for-home/zenbook/asus-zenbook-s-16-um5606/',
    purchaseLinks: [{ provider: 'Official', url: 'https://www.asus.com/in/laptops/for-home/zenbook/asus-zenbook-s-16-um5606/' }],
    specifications: {
      'Processor': 'AMD Ryzen AI 9 HX 370',
      'Display': '16-inch 3K OLED 120Hz',
      'Build': 'Ceraluminum™ (Ceramic + Aluminum)',
      'NPU': '50 TOPS',
      'RAM': '32GB LPDDR5X',
      'Thickness': '1.1 cm ultra-slim profile'
    }
  },
  {
    id: 'razer-blade-18-2024',
    name: 'Razer Blade 18 (2024)',
    category: 'Laptop',
    brand: 'Razer',
    price: 459990,
    rating: 4.9,
    popularity: 74,
    productUrl: 'https://www.razer.com/gaming-laptops/razer-blade-18',
    purchaseLinks: [{ provider: 'Amazon', url: 'https://www.amazon.in/s?k=razer+blade+18+2024' }],
    specifications: {
      'Display': '18-inch 4K 200Hz / QHD+ 300Hz',
      'Graphics': 'NVIDIA RTX 4090 Laptop GPU',
      'TGP': '175W',
      'Unique Feature': 'Thunderbolt 5 support',
      'RAM': 'Up to 64GB DDR5',
      'Adapter': '330W GaN'
    }
  },
  {
    id: 'rog-zephyrus-g16-2024',
    name: 'ROG Zephyrus G16 (2024)',
    category: 'Laptop',
    brand: 'ASUS',
    price: 189990,
    rating: 4.8,
    popularity: 92,
    productUrl: 'https://rog.asus.com/in/laptops/rog-zephyrus/rog-zephyrus-g16-2024/',
    purchaseLinks: [{ provider: 'Official', url: 'https://rog.asus.com/in/laptops/rog-zephyrus/rog-zephyrus-g16-2024/' }],
    specifications: {
      'Display': '16-inch 2.5K OLED 240Hz',
      'Processor': 'Intel Core Ultra 9 / 7',
      'Graphics': 'NVIDIA RTX 4070 / 4080 / 4090',
      'Weight': '1.85 kg',
      'Build': 'Sleek CNC Machined Aluminum',
      'Audio': '6-speaker system with Dolby Atmos'
    }
  },
  {
    id: 'vivobook-16x-oled',
    name: 'ASUS Vivobook 16X OLED',
    category: 'Laptop',
    brand: 'ASUS',
    price: 79990,
    rating: 4.3,
    popularity: 85,
    purchaseLinks: [{ provider: 'Amazon', url: 'https://www.amazon.in/s?k=vivobook+16x+oled' }],
    specifications: {
      'Display': '16-inch 3.2K OLED 120Hz',
      'Processor': 'Intel Core i5 / i7 / i9-13th Gen',
      'Graphics': 'RTX 4050 / 4060 Laptop GPU',
      'RAM': '16GB DDR4',
      'Battery': '70Wh'
    },
    productUrl: 'https://www.asus.com/in/laptops/for-home/vivobook/asus-vivobook-16x-oled-k3605/'
  },
  {
    id: 'lenovo-loq-15-intel',
    name: 'Lenovo LOQ 15 (Intel)',
    category: 'Laptop',
    brand: 'Lenovo',
    price: 69990,
    rating: 4.4,
    popularity: 94,
    productUrl: 'https://www.lenovo.com/in/en/p/laptops/loq-laptops/lenovo-loq-15irx9/',
    purchaseLinks: [{ provider: 'Official', url: 'https://www.lenovo.com/in/en/p/laptops/loq-laptops/lenovo-loq-15irx9/' }],
    specifications: {
      'Processor': 'Intel Core i5-12th / 13th Gen',
      'Graphics': 'RTX 3050 / 4050 / 4060 Laptop GPU',
      'Display': '15.6-inch FHD 144Hz',
      'Thermal': 'Hyperchamber Cooling Technology',
      'RAM': '16GB DDR5',
      'Build': 'MIL-STD 810H durability'
    }
  },
  {
    id: 'thinkpad-p1-gen7',
    name: 'ThinkPad P1 Gen 7',
    category: 'Laptop',
    brand: 'Lenovo',
    price: 245990,
    rating: 4.9,
    popularity: 65,
    productUrl: 'https://www.lenovo.com/in/en/p/laptops/thinkpad/thinkpadp/thinkpad-p1-gen-7-16-inch-intel/',
    purchaseLinks: [{ provider: 'Official', url: 'https://www.lenovo.com/in/en/p/laptops/thinkpad/thinkpadp/thinkpad-p1-gen-7-16-inch-intel/' }],
    specifications: {
      'Display': '16-inch 4K OLED Touch',
      'Processor': 'Intel Core Ultra 7 / 9',
      'Graphics': 'NVIDIA RTX 3000 Ada Generation / RTX 4070',
      'Memory': 'LPCAMM2 (Latest compact memory standard)',
      'Weight': '1.82 kg',
      'Build': 'Carbon Fiber & Aluminum'
    }
  },
  {
    id: 'hp-spectre-16-2024',
    name: 'HP Spectre x360 16 (2024)',
    category: 'Laptop',
    brand: 'HP',
    price: 184999,
    rating: 4.8,
    popularity: 79,
    productUrl: 'https://www.hp.com/in-en/shop/laptops/spectre/spectre-x360-16-inch-laptop.html',
    purchaseLinks: [{ provider: 'Official', url: 'https://www.hp.com/in-en/shop/laptops/spectre.html' }],
    specifications: {
      'Display': '16-inch 2.8K OLED Touch',
      'Processor': 'Intel Core Ultra 7 155H',
      'Graphics': 'RTX 4050 Laptop GPU',
      'Feature': '9MP Camera with AI features',
      'Battery Life': 'Up to 15 hours',
      'Weight': '1.95 kg'
    }
  },
  {
    id: 'iphone-se-2022',
    name: 'iPhone SE (3rd Gen)',
    category: 'Smartphone',
    brand: 'Apple',
    price: 39900,
    rating: 4.3,
    popularity: 72,
    productUrl: 'https://www.apple.com/in/iphone-se/',
    purchaseLinks: [{ provider: 'Official', url: 'https://www.apple.com/in/shop/buy-iphone/iphone-se' }],
    specifications: {
      'Chipset': 'Apple A15 Bionic',
      'Display': '4.7-inch Retina HD',
      'Security': 'Touch ID (Home button)',
      'Main Camera': '12 MP Wide',
      'Water Resistance': 'IP67'
    }
  },
  {
    id: 'msi-katana-17',
    name: 'MSI Katana 17',
    category: 'Laptop',
    brand: 'MSI',
    price: 104990,
    rating: 4.4,
    popularity: 80,
    productUrl: 'https://www.msi.com/Laptop/Katana-17-B13VX',
    purchaseLinks: [{ provider: 'Amazon', url: 'https://www.amazon.in/s?k=msi+katana+17' }],
    specifications: {
      'Processor': 'Intel Core i7-13620H',
      'Graphics': 'RTX 4060 Laptop GPU',
      'Display': '17.3-inch FHD 144Hz',
      'RAM': '16GB DDR5',
      'Storage': '1TB SSD',
      'Keyboard': '4-Zone RGB Gaming Keyboard'
    }
  },
  {
    id: 'oneplus-nord-4',
    name: 'OnePlus Nord 4',
    category: 'Smartphone',
    brand: 'OnePlus',
    price: 29999,
    rating: 4.6,
    popularity: 91,
    productUrl: 'https://www.oneplus.in/nord-4',
    purchaseLinks: [{ provider: 'Official', url: 'https://www.oneplus.in/nord-4' }],
    specifications: {
      'Chipset': 'Snapdragon 7+ Gen 3',
      'Build': 'Metal Unibody Design',
      'Display': '6.74-inch 120Hz AMOLED',
      'Main Camera': '50 MP Dual',
      'Battery': '5500 mAh',
      'Charging': '100W SUPERVOOC'
    }
  },
  {
    id: 'legion-go',
    name: 'Lenovo Legion Go',
    category: 'Laptop', // Handheld PC categorized as laptop for comparison
    brand: 'Lenovo',
    price: 89990,
    rating: 4.7,
    popularity: 88,
    productUrl: 'https://www.lenovo.com/in/en/p/laptops/legion-laptops/legion-go/legion-go/',
    purchaseLinks: [{ provider: 'Official', url: 'https://www.lenovo.com/in/en/p/laptops/legion-laptops/legion-go/legion-go/' }],
    specifications: {
      'Processor': 'AMD Ryzen Z1 Extreme',
      'Display': '8.8-inch QHD+ 144Hz',
      'RAM': '16GB LPDDR5x',
      'Controls': 'Detachable Legion TrueStrike Controllers',
      'OS': 'Windows 11 Home',
      'Battery': '49.2Wh'
    }
  },
  {
    id: 'razer-blade-15-legacy',
    name: 'Razer Blade 15 (2023)',
    category: 'Laptop',
    brand: 'Razer',
    price: 219990,
    rating: 4.7,
    popularity: 70,
    productUrl: 'https://www.razer.com/gaming-laptops/razer-blade-15',
    purchaseLinks: [{ provider: 'Amazon', url: 'https://www.amazon.in/s?k=razer+blade+15+2023' }],
    specifications: {
      'Processor': 'Intel Core i7-13800H',
      'Graphics': 'RTX 4070 Laptop GPU',
      'Display': '15-inch QHD 240Hz',
      'Build': 'Anodized Black Aluminum',
      'Weight': '2.01 kg'
    }
  },
  {
    id: 'vivobook-go-15',
    name: 'ASUS Vivobook Go 15 OLED',
    category: 'Laptop',
    brand: 'ASUS',
    price: 45990,
    rating: 4.2,
    popularity: 89,
    purchaseLinks: [{ provider: 'Amazon', url: 'https://www.amazon.in/s?k=vivobook+go+15+oled' }],
    specifications: {
      'Display': '15.6-inch FHD OLED',
      'Processor': 'Ryzen 3 / 5 7000 Series',
      'RAM': '8GB / 16GB LPDDR5',
      'Weight': '1.63 kg',
      'Build': 'Compact lightweight design'
    },
    productUrl: 'https://www.asus.com/in/laptops/for-home/vivobook/asus-vivobook-go-15-oled-e1504f/'
  },
  {
    id: 'thinkpad-z13-gen2',
    name: 'ThinkPad Z13 Gen 2',
    category: 'Laptop',
    brand: 'Lenovo',
    price: 165990,
    rating: 4.7,
    popularity: 66,
    productUrl: 'https://www.lenovo.com/in/en/p/laptops/thinkpad/thinkpadz/thinkpad-z13-gen-2-13-inch-amd/',
    purchaseLinks: [{ provider: 'Official', url: 'https://www.lenovo.com/in/en/p/laptops/thinkpad/thinkpadz/thinkpad-z13-gen-2-13-inch-amd/' }],
    specifications: {
      'Processor': 'AMD Ryzen 7000 Series PRO',
      'Build': 'Recycled Aluminum or Flax fiber',
      'Display': '13.3-inch 2.8K OLED',
      'Security': 'Match-on-Chip Fingerprint',
      'Weight': '1.19 kg'
    }
  },
  {
    id: 'hp-pavilion-plus-14',
    name: 'HP Pavilion Plus 14 (2024)',
    category: 'Laptop',
    brand: 'HP',
    price: 84990,
    rating: 4.5,
    popularity: 87,
    productUrl: 'https://www.hp.com/in-en/shop/laptops/pavilion.html',
    purchaseLinks: [{ provider: 'Flipkart', url: 'https://www.flipkart.com/search?q=hp%20pavilion%20plus%2014' }],
    specifications: {
      'Display': '14-inch 2.8K OLED 120Hz',
      'Processor': 'Intel Core i5 / i7 / Ryzen 5 / 7',
      'Graphics': 'Intel Arc / RTX 3050',
      'Build': 'Full-metal chassis',
      'Weight': '1.40 kg'
    }
  },
  {
    id: 'surface-laptop-go-3',
    name: 'Microsoft Surface Laptop Go 3',
    category: 'Laptop',
    brand: 'Microsoft',
    price: 79999,
    rating: 4.4,
    popularity: 82,
    productUrl: 'https://www.microsoft.com/en-in/surface/devices/surface-laptop-go-3',
    purchaseLinks: [{ provider: 'Amazon', url: 'https://www.amazon.in/s?k=surface+laptop+go+3' }],
    specifications: {
      'Display': '12.4-inch PixelSense Touch',
      'Processor': 'Intel Core i5-1235U',
      'RAM': '8GB / 16GB',
      'Storage': '256GB SSD',
      'Weight': '1.13 kg',
      'Battery Life': 'Up to 15 hours'
    }
  },
  {
    id: 'rog-zephyrus-duo-16',
    name: 'ROG Zephyrus Duo 16',
    category: 'Laptop',
    brand: 'ASUS',
    price: 399990,
    rating: 4.9,
    popularity: 64,
    productUrl: 'https://rog.asus.com/in/laptops/rog-zephyrus/rog-zephyrus-duo-16-2023-series/',
    purchaseLinks: [{ provider: 'Official', url: 'https://rog.asus.com/in/laptops/rog-zephyrus/rog-zephyrus-duo-16-2023-series/' }],
    specifications: {
      'Main Display': '16-inch QHD+ 240Hz Nebula HDR (Mini LED)',
      'Second Display': '14.1-inch 4K Touch Screen (ROG ScreenPad Plus)',
      'Processor': 'AMD Ryzen 9 7945HX',
      'Graphics': 'RTX 4090 Laptop GPU',
      'Thermal': 'AAS Plus 2.0 Air Intake',
      'RAM': '32GB / 64GB DDR5'
    }
  }
];
