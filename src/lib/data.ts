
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
      'Display Type': 'Dynamic LTPO AMOLED 2X, 120Hz, HDR10+, 2600 nits',
      'Display Size': '6.8 inches',
      'Resolution': '1440 x 3120 pixels',
      'PPI': '505 ppi',
      'Refresh Rate': '1-120Hz Adaptive',
      'Protection': 'Corning Gorilla Armor',
      'OS': 'Android 14, One UI 6.1',
      'Chipset': 'Snapdragon 8 Gen 3 for Galaxy (4 nm)',
      'CPU': 'Octa-core (1x3.39GHz Cortex-X4 & 3x3.1GHz & 2x2.9GHz & 2x2.2GHz)',
      'GPU': 'Adreno 750 (1 GHz)',
      'RAM': '12GB LPDDR5X',
      'Storage': '256GB / 512GB / 1TB (UFS 4.0)',
      'Main Camera': '200 MP (f/1.7, Wide) + 50 MP (Periscope Telephoto) + 10 MP (Telephoto) + 12 MP (Ultrawide)',
      'Selfie Camera': '12 MP, f/2.2',
      'Video Recording': '8K@24/30fps, 4K@30/60/120fps',
      'Battery': '5000 mAh',
      'Charging Speed': '45W Wired, 15W Wireless, 4.5W Reverse Wireless',
      'Build': 'Titanium Frame, Glass Front/Back',
      'Weight': '232 g',
      'Dimensions': '162.3 x 79 x 8.6 mm',
      'Water Resistance': 'IP68',
      'NFC': 'Yes',
      'Ports': 'USB Type-C 3.2, DisplayPort 1.2'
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
      'Brightness': '500 nits (Peak)',
      'Color Gamut': '100% DCI-P3',
      'Contrast Ratio': '1,000,000:1',
      'Processor': 'AMD Ryzen 9 8945HS',
      'Architecture': 'Zen 4',
      'CPU Cores': '8 Cores / 16 Threads',
      'L3 Cache': '16MB',
      'Graphics': 'NVIDIA GeForce RTX 4070 Laptop GPU',
      'TGP': '90W (with Dynamic Boost)',
      'RAM': '32GB LPDDR5X-6400 (Dual Channel)',
      'Storage': '1TB PCIe 4.0 NVMe M.2 SSD',
      'Expansion Slots': '1x M.2 (occupied)',
      'Battery Wh': '73Wh',
      'Battery Life': 'Up to 10 hours',
      'Power Adapter': '180W AC Adapter',
      'Thermal System': 'ROG Intelligent Cooling with Liquid Metal & Tri-Fan',
      'Build Material': 'CNC Machined Aluminum',
      'Weight': '1.50 kg',
      'Thickness': '1.59 cm',
      'Keyboard': '1-Zone RGB Backlit, 1.7mm Travel',
      'Audio': '6-speaker system with Dual-force Woofers, Dolby Atmos',
      'Webcam': '1080P FHD IR Camera (Windows Hello)',
      'Wireless': 'Wi-Fi 6E (802.11ax), Bluetooth 5.3',
      'Ports': '1x Type-C USB4 (DisplayPort/Power), 1x USB 3.2 Gen 2 Type-C, 2x USB 3.2 Gen 2 Type-A, 1x HDMI 2.1 FRL',
      'OS': 'Windows 11 Home'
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
      'Brightness': '1000 nits (Sustained), 1600 nits (HDR Peak)',
      'Color Gamut': 'P3 Wide Color',
      'Processor': 'Apple M3 Max (14-core CPU)',
      'Architecture': 'Apple Silicon (3nm)',
      'GPU': '30-core GPU',
      'Neural Engine': '16-core',
      'Memory': '36GB Unified Memory (Configurable to 128GB)',
      'Memory Bandwidth': '300GB/s',
      'Storage': '1TB SSD (Configurable up to 8TB)',
      'Battery Wh': '72.4Wh LiPo',
      'Battery Life': 'Up to 18 hours (Apple TV playback)',
      'Charging': '96W USB-C Power Adapter (Fast Charge)',
      'Build': '100% Recycled Aluminum Unibody',
      'Weight': '1.62 kg',
      'Audio': 'High-fidelity 6-speaker system with Force-cancelling Woofers',
      'Microphones': 'Studio-quality 3-mic array',
      'Webcam': '1080p FaceTime HD camera',
      'Wireless': 'Wi-Fi 6E (802.11ax), Bluetooth 5.3',
      'Ports': '3x Thunderbolt 4 (USB-C), HDMI, SDXC card slot, MagSafe 3',
      'Keyboard': 'Magic Keyboard with Touch ID',
      'Trackpad': 'Force Touch Trackpad',
      'OS': 'macOS Sonoma'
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
      'Response Time': '3ms',
      'Color Gamut': '100% DCI-P3',
      'G-SYNC': 'NVIDIA G-SYNC + Advanced Optimus',
      'Processor': 'Intel Core i9-14900HX',
      'Architecture': 'Raptor Lake Refresh',
      'CPU Cores': '24 Cores (8P + 16E) / 32 Threads',
      'Max Turbo': '5.8 GHz',
      'Graphics': 'NVIDIA GeForce RTX 4090 Laptop GPU',
      'TGP': '175W (Total Power)',
      'VRAM': '16GB GDDR6',
      'RAM': '64GB DDR5-5200 (2x32GB)',
      'Storage': '4TB (2x 2TB RAID 0 PCIe Gen4)',
      'Expansion Slots': '4x M.2 slots total',
      'Battery Wh': '97Wh',
      'Power Adapter': '330W Small Form Factor Adapter',
      'Thermal System': 'Element 31 Thermal Material & Quad Fans',
      'Keyboard': 'Alienware CherryMX Ultra Low Profile Mechanical RGB',
      'Audio': 'Stereo Speakers 2W x 2, Dolby Atmos',
      'Webcam': '1080p at 30fps FHD IR Camera',
      'Build': 'Anodized Aluminum',
      'Weight': '4.23 kg',
      'Ports': '3x USB 3.2 Gen 1, 2x Thunderbolt 4, HDMI 2.1, mini-DP, SD Card, RJ-45 Ethernet'
    }
  },
  {
    id: 'thinkpad-x1-carbon-gen12',
    name: 'ThinkPad X1 Carbon Gen 12',
    category: 'Laptop',
    brand: 'Lenovo',
    price: 215990,
    rating: 4.8,
    popularity: 82,
    productUrl: 'https://www.lenovo.com/in/en/p/laptops/thinkpad/thinkpadx1/thinkpad-x1-carbon-gen-12-(14-inch-intel)/len101t0083',
    purchaseLinks: [
      { provider: 'Official', url: 'https://www.lenovo.com/in/en/p/laptops/thinkpad/thinkpadx1/thinkpad-x1-carbon-gen-12-(14-inch-intel)/len101t0083' }
    ],
    specifications: {
      'Display Type': '2.8K OLED (Anti-glare / Anti-smudge)',
      'Display Size': '14 inches',
      'Resolution': '2880 x 1800 pixels',
      'Refresh Rate': '120Hz',
      'Brightness': '400 nits',
      'Color Gamut': '100% DCI-P3',
      'HDR': 'DisplayHDR True Black 500',
      'Processor': 'Intel Core Ultra 7 155H',
      'Architecture': 'Meteor Lake (Intel Evo)',
      'CPU Cores': '16 Cores (6P + 8E + 2LP)',
      'NPU': 'Intel AI Boost',
      'Graphics': 'Intel Arc Graphics',
      'RAM': '32GB LPDDR5X-6400',
      'Storage': '1TB SSD PCIe Gen4 Performance',
      'Battery Wh': '57Wh',
      'Charging': '65W USB-C (Rapid Charge)',
      'Build': 'Carbon Fiber Top, Aluminum Bottom',
      'Weight': '1.09 kg',
      'Keyboard': 'TrackPoint Keyboard, Spill-resistant',
      'Trackpad': 'Haptic Glass Touchpad (Optional)',
      'Webcam': '8MP + IR Discrete MIPI Camera with Shutter',
      'Security': 'Discrete TPM 2.0, Fingerprint, IR Facial Recognition',
      'Wireless': 'Wi-Fi 7 (802.11be), Bluetooth 5.4',
      'Ports': '2x Thunderbolt 4, 2x USB-A 3.2 Gen 1, HDMI 2.1, Nano SIM (Optional)'
    }
  },
  {
    id: 'razer-blade-14-2024',
    name: 'Razer Blade 14 (2024)',
    category: 'Laptop',
    brand: 'Razer',
    price: 249990,
    rating: 4.8,
    popularity: 78,
    productUrl: 'https://www.razer.com/gaming-laptops/razer-blade-14',
    purchaseLinks: [
      { provider: 'Amazon', url: 'https://www.amazon.in/s?k=razer+blade+14+2024' }
    ],
    specifications: {
      'Display Type': 'QHD+ 240Hz (IPS-level)',
      'Display Size': '14 inches',
      'Resolution': '2560 x 1600 pixels',
      'Refresh Rate': '240Hz',
      'Response Time': '<3ms',
      'Color Gamut': '100% DCI-P3',
      'Sync': 'AMD FreeSync Premium',
      'Processor': 'AMD Ryzen 9 8945HS',
      'CPU Cores': '8 Cores / 16 Threads',
      'Graphics': 'NVIDIA GeForce RTX 4070 Laptop GPU',
      'TGP': '140W',
      'VRAM': '8GB GDDR6',
      'RAM': '32GB DDR5-5600 (Upgradable to 64GB)',
      'Storage': '1TB SSD (M.2 NVMe PCIe 4.0 x4)',
      'Battery Wh': '68.1Wh',
      'Thermal System': 'Vapor Chamber Cooling',
      'Build': 'CNC Aluminum Unibody, T6 Grade',
      'Weight': '1.84 kg',
      'Keyboard': 'Per-Key RGB Powered by Razer Chroma',
      'Audio': 'Stereo Speakers, THX Spatial Audio',
      'Wireless': 'Wi-Fi 7, Bluetooth 5.4',
      'Ports': '2x USB 4 (Type-C), 2x USB 3.2 Gen 2 Type-A, HDMI 2.1'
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
    purchaseLinks: [
      { provider: 'Official', url: 'https://www.apple.com/in/shop/buy-iphone/iphone-15-pro' },
      { provider: 'Amazon', url: 'https://www.amazon.in/s?k=iphone+15+pro+max' },
      { provider: 'Reliance Digital', url: 'https://www.reliancedigital.in/search?q=iphone%2015%20pro%20max' }
    ],
    specifications: {
      'Display Type': 'LTPO Super Retina XDR OLED, 120Hz, 2000 nits',
      'Display Size': '6.7 inches',
      'Resolution': '1290 x 2796 pixels',
      'PPI': '460 ppi',
      'Refresh Rate': 'ProMotion 1-120Hz',
      'Protection': 'Ceramic Shield glass',
      'OS': 'iOS 17',
      'Chipset': 'Apple A17 Pro (3 nm)',
      'CPU': 'Hexa-core (2x3.78GHz + 4x2.11GHz)',
      'GPU': 'Apple GPU (6-core graphics)',
      'RAM': '8GB',
      'Storage': '256GB / 512GB / 1TB',
      'Main Camera': '48 MP (Wide) + 12 MP (5x Telephoto) + 12 MP (Ultrawide)',
      'Video Recording': '4K@60fps, ProRes, Log support',
      'Battery': '4441 mAh',
      'Charging Speed': '25W Wired, 15W MagSafe',
      'Build': 'Titanium Frame, Glass Front/Back',
      'Weight': '221 g',
      'Water Resistance': 'IP68',
      'Ports': 'USB Type-C 3.0'
    }
  },
  {
    id: 'pixel-9-pro',
    name: 'Google Pixel 9 Pro',
    category: 'Smartphone',
    brand: 'Google',
    price: 109999,
    rating: 4.8,
    popularity: 97,
    productUrl: 'https://store.google.com/in/product/pixel_9_pro',
    purchaseLinks: [
      { provider: 'Flipkart', url: 'https://www.flipkart.com/search?q=pixel%209%20pro' }
    ],
    specifications: {
      'Display Type': 'Super Actua Display (LTPO OLED)',
      'Display Size': '6.3 inches',
      'Resolution': '1280 x 2856 pixels',
      'Refresh Rate': '1-120Hz',
      'Brightness': '2000 nits (HDR), 3000 nits (Peak)',
      'OS': 'Android 14 (7 years updates)',
      'Chipset': 'Google Tensor G4',
      'AI NPU': 'Gemini Nano with Multimodality',
      'RAM': '16GB LPDDR5X',
      'Storage': '128GB / 256GB / 512GB',
      'Main Camera': '50 MP (Wide) + 48 MP (5x Telephoto) + 48 MP (Ultrawide)',
      'Selfie Camera': '42 MP, f/2.2',
      'Battery': '4700 mAh',
      'Charging Speed': '27W Wired, 21W Wireless',
      'Water Resistance': 'IP68',
      'Weight': '199 g'
    }
  }
];
