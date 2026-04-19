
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
      'Display Type': 'Dynamic LTPO AMOLED 2X, 120Hz, HDR10+, 2600 nits (Peak)',
      'Display Size': '6.8 inches',
      'Resolution': '1440 x 3120 pixels',
      'PPI': '505 ppi',
      'Refresh Rate': '1-120Hz Adaptive',
      'PWM Dimming': '480Hz',
      'Protection': 'Corning Gorilla Armor (Anti-reflective)',
      'OS': 'Android 14, One UI 6.1 (7 years updates)',
      'Chipset': 'Snapdragon 8 Gen 3 for Galaxy (4 nm)',
      'NPU': 'Qualcomm Hexagon (AI-optimized)',
      'CPU': '8-core (1x3.39GHz Cortex-X4 & others)',
      'GPU': 'Adreno 750 (1 GHz)',
      'RAM': '12GB LPDDR5X',
      'Storage': '256GB / 512GB / 1TB (UFS 4.0)',
      'Main Camera': '200 MP (f/1.7) + 50 MP (5x Tele) + 10 MP (3x Tele) + 12 MP (UW)',
      'Video Recording': '8K@24/30fps, 4K@120fps',
      'Battery': '5000 mAh',
      'Charging Speed': '45W Wired, 15W Wireless',
      'Build': 'Titanium Frame, Satin Finish Glass',
      'Weight': '232 g',
      'Water Resistance': 'IP68',
      'S-Pen Support': 'Integrated Stylus'
    }
  },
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
      'Display Size': '14 inches',
      'Resolution': '3K (2880 x 1800)',
      'Refresh Rate': '120Hz',
      'Response Time': '0.2ms',
      'Brightness': '500 nits (SDR), 650 nits (HDR)',
      'Color Gamut': '100% DCI-P3 (Delta E < 1)',
      'Contrast Ratio': '1,000,000:1',
      'Processor': 'AMD Ryzen 9 8945HS',
      'Architecture': 'Zen 4',
      'CPU Cores': '8 Cores / 16 Threads',
      'Graphics': 'NVIDIA GeForce RTX 4070 Laptop GPU',
      'TGP': '90W (with Dynamic Boost)',
      'VRAM': '8GB GDDR6',
      'RAM': '32GB LPDDR5X-6400 (Onboard)',
      'Storage': '1TB PCIe 4.0 NVMe M.2 SSD',
      'Thermal System': 'ROG Intelligent Cooling, Liquid Metal, Tri-Fan',
      'Build Material': 'CNC Machined Aluminum',
      'Weight': '1.50 kg',
      'Audio': '6-speaker system, Dual-force Woofers',
      'Ports': '1x USB4, 1x USB 3.2 Gen 2 Type-C, 2x USB 3.2 Gen 2 Type-A, HDMI 2.1'
    }
  },
  {
    id: 'macbook-pro-14-m3-max',
    name: 'MacBook Pro 14 (M3 Max)',
    category: 'Laptop',
    brand: 'Apple',
    price: 349900,
    rating: 4.9,
    popularity: 94,
    productUrl: 'https://www.apple.com/in/macbook-pro/',
    purchaseLinks: [
      { provider: 'Official', url: 'https://www.apple.com/in/shop/buy-mac/macbook-pro/14-inch' },
      { provider: 'Amazon', url: 'https://www.amazon.in/s?k=macbook+pro+m3+max' }
    ],
    specifications: {
      'Display Type': 'Liquid Retina XDR',
      'Display Size': '14.2 inches',
      'Resolution': '3024 x 1964 pixels',
      'PPI': '254 ppi',
      'Refresh Rate': 'ProMotion (up to 120Hz)',
      'Brightness': '1000 nits (Sustained), 1600 nits (HDR)',
      'Color Gamut': 'P3 Wide Color',
      'Processor': 'Apple M3 Max (14-core CPU)',
      'GPU': '30-core GPU',
      'Neural Engine': '16-core (AI specialized)',
      'Memory': '36GB Unified Memory',
      'Memory Bandwidth': '300GB/s',
      'Storage': '1TB SSD',
      'Battery Wh': '72.4Wh',
      'Battery Life': 'Up to 18 hours',
      'Ports': '3x Thunderbolt 4, HDMI, SDXC, MagSafe 3',
      'Build': '100% Recycled Aluminum Unibody',
      'Weight': '1.62 kg',
      'Audio': 'High-fidelity 6-speaker system'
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
      'Display Type': 'QHD+ ComfortView Plus',
      'Display Size': '18 inches',
      'Resolution': '2560 x 1600 pixels',
      'Refresh Rate': '165Hz',
      'Sync': 'NVIDIA G-SYNC + Advanced Optimus',
      'Processor': 'Intel Core i9-14900HX',
      'CPU Cores': '24 Cores (8P + 16E)',
      'Max Turbo': '5.8 GHz',
      'Graphics': 'NVIDIA GeForce RTX 4090 Laptop GPU',
      'TGP': '175W (Maxed Out)',
      'VRAM': '16GB GDDR6',
      'RAM': '64GB DDR5-5200',
      'Storage': '4TB (2x 2TB RAID 0)',
      'Thermal System': 'Element 31 Thermal Material & Quad Fans',
      'Power Adapter': '330W GaN Adapter',
      'Weight': '4.23 kg',
      'Build': 'Anodized Aluminum',
      'Keyboard': 'CherryMX Ultra Low Profile Mechanical'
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
      'Brightness': '2000 nits (HDR), 3000 nits (Peak)',
      'Chipset': 'Google Tensor G4',
      'AI NPU': 'Gemini Nano with Multimodality',
      'RAM': '16GB LPDDR5X',
      'Storage': '256GB / 512GB',
      'Main Camera': '50 MP (Wide) + 48 MP (Tele) + 48 MP (UW)',
      'Video Features': 'Video Boost, Night Sight Video',
      'Battery': '5060 mAh',
      'Charging Speed': '37W Wired',
      'Water Resistance': 'IP68',
      'Security': 'Titan M2 Security Coprocessor'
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
      'Display Type': 'Dual-Mode Mini-LED',
      'Display Size': '16 inches',
      'Resolution': 'UHD+ 120Hz / FHD+ 240Hz',
      'Brightness': '1000 nits (Peak)',
      'Color Gamut': '100% DCI-P3',
      'Processor': 'Intel Core i9-14900HX',
      'Graphics': 'NVIDIA GeForce RTX 4090 Laptop GPU',
      'TGP': '175W',
      'RAM': '32GB DDR5-5600',
      'Storage': '2TB NVMe PCIe 4.0',
      'Thermal System': 'Vapor Chamber Cooling',
      'Build': 'CNC Aluminum Unibody',
      'Weight': '2.45 kg',
      'Keyboard': 'Per-Key RGB Powered by Razer Chroma'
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
      'Video Recording': '4K@60fps ProRes Log',
      'Battery': '4441 mAh',
      'Build': 'Grade 5 Titanium Frame',
      'Weight': '221 g',
      'Ports': 'USB Type-C 3.0 (10Gbps)'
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
      'Display Type': '2.8K OLED',
      'Display Size': '14 inches',
      'Resolution': '2880 x 1800 pixels',
      'Refresh Rate': '120Hz',
      'Processor': 'Intel Core Ultra 7 155H',
      'Architecture': 'Meteor Lake',
      'NPU': 'Intel AI Boost',
      'RAM': '32GB LPDDR5X',
      'Storage': '1TB SSD PCIe Gen4',
      'Build': 'Carbon Fiber & Aluminum',
      'Weight': '1.09 kg',
      'Security': 'Discrete TPM 2.0, Fingerprint, IR Facial',
      'Wireless': 'Wi-Fi 7 Ready, Bluetooth 5.4',
      'Ports': '2x Thunderbolt 4, 2x USB-A 3.2'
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
      'Display Type': 'LTPO AMOLED, 120Hz, 4500 nits (Peak)',
      'Display Size': '6.82 inches',
      'Resolution': '1440 x 3168 pixels',
      'Chipset': 'Snapdragon 8 Gen 3',
      'RAM': '12GB / 16GB LPDDR5X',
      'Storage': '256GB / 512GB (UFS 4.0)',
      'Main Camera': '50 MP (Wide) + 64 MP (3x Tele) + 48 MP (UW)',
      'Camera Optics': 'Hasselblad Color Calibration',
      'Battery': '5400 mAh',
      'Charging Speed': '100W SUPERVOOC, 50W AIRVOOC',
      'Weight': '220 g',
      'Water Resistance': 'IP65'
    }
  },
  {
    id: 'nothing-phone-2',
    name: 'Nothing Phone (2)',
    category: 'Smartphone',
    brand: 'Nothing',
    price: 39999,
    rating: 4.6,
    popularity: 85,
    productUrl: 'https://in.nothing.tech/pages/phone-2',
    purchaseLinks: [
      { provider: 'Flipkart', url: 'https://www.flipkart.com/search?q=nothing%20phone%202' }
    ],
    specifications: {
      'Display Type': 'LTPO OLED, 120Hz, 1600 nits',
      'Display Size': '6.7 inches',
      'Chipset': 'Snapdragon 8+ Gen 1',
      'RAM': '8GB / 12GB',
      'Storage': '128GB / 256GB / 512GB',
      'Main Camera': '50 MP (Wide) + 50 MP (UW)',
      'Unique Feature': 'Glyph Interface (LED Visuals)',
      'OS': 'Nothing OS 2.5 (Clean Experience)',
      'Battery': '4700 mAh',
      'Charging Speed': '45W Wired',
      'Build': 'Aluminum Frame, Glass Back',
      'Weight': '201 g'
    }
  },
  {
    id: 'hp-spectre-x360-14-2024',
    name: 'HP Spectre x360 14 (2024)',
    category: 'Laptop',
    brand: 'HP',
    price: 164999,
    rating: 4.8,
    popularity: 80,
    productUrl: 'https://www.hp.com/in-en/laptops/spectre/spectre-x360-14-inch-laptop.html',
    purchaseLinks: [
      { provider: 'Official', url: 'https://www.hp.com/in-en/shop/laptops/spectre.html' }
    ],
    specifications: {
      'Display Type': '2.8K OLED Touchscreen',
      'Display Size': '14 inches',
      'Refresh Rate': '120Hz (Variable)',
      'Processor': 'Intel Core Ultra 7 155H',
      'Graphics': 'Intel Arc Graphics',
      'RAM': '32GB LPDDR5x',
      'Storage': '1TB / 2TB SSD',
      'Webcam': '9MP AI Camera',
      'Form Factor': '2-in-1 Convertible',
      'Audio': 'Poly Studio Tuning, Quad Speakers',
      'Build': 'Recycled CNC Aluminum',
      'Weight': '1.45 kg',
      'Ports': '2x Thunderbolt 4, 1x USB-A 3.2'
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
      'Display Type': '4K+ Mini-LED 120Hz',
      'Display Size': '18 inches',
      'Brightness': '1000 nits (Peak)',
      'Color Gamut': '100% DCI-P3',
      'Processor': 'Intel Core i9-14900HX',
      'Graphics': 'NVIDIA GeForce RTX 4090 Laptop GPU',
      'TGP': '175W + 95W CPU (Total 270W TDP)',
      'RAM': '128GB DDR5 (4x Slots)',
      'Storage': '4TB NVMe SSD',
      'Keyboard': 'SteelSeries Cherry MX Mechanical',
      'Weight': '3.60 kg',
      'Power Adapter': '400W Beast Adapter',
      'Thermal': 'Vapor Chamber + 4 Fans'
    }
  }
];
