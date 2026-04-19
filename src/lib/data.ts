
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
      'Resolution': '1440 x 3120 pixels (~505 ppi)',
      'Protection': 'Corning Gorilla Armor',
      'OS': 'Android 14, One UI 6.1',
      'Chipset': 'Snapdragon 8 Gen 3 (4 nm)',
      'RAM': '12GB LPDDR5X',
      'Storage': '256GB / 512GB / 1TB (UFS 4.0)',
      'Main Camera': '200 MP + 10 MP + 50 MP + 12 MP',
      'Battery': '5000 mAh',
      'Charging': '45W wired, 15W wireless',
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
    purchaseLinks: [
      { provider: 'Official', url: 'https://www.apple.com/in/shop/buy-iphone/iphone-15-pro' },
      { provider: 'Amazon', url: 'https://www.amazon.in/s?k=iphone+15+pro+max' },
      { provider: 'Reliance Digital', url: 'https://www.reliancedigital.in/search?q=iphone%2015%20pro%20max' }
    ],
    specifications: {
      'Display Type': 'LTPO Super Retina XDR OLED, 120Hz, 2000 nits',
      'Display Size': '6.7 inches',
      'Resolution': '1290 x 2796 pixels (~460 ppi)',
      'Protection': 'Ceramic Shield glass',
      'OS': 'iOS 17',
      'Chipset': 'Apple A17 Pro (3 nm)',
      'RAM': '8GB',
      'Storage': '256GB / 512GB / 1TB (NVMe)',
      'Main Camera': '48 MP + 12 MP + 12 MP + LiDAR',
      'Battery': '4441 mAh',
      'Charging': '25W wired, 15W MagSafe',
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
    purchaseLinks: [
      { provider: 'Flipkart', url: 'https://www.flipkart.com/search?q=pixel%208%20pro' },
      { provider: 'Amazon', url: 'https://www.amazon.in/s?k=pixel+8+pro' }
    ],
    specifications: {
      'Display Type': 'LTPO OLED, 120Hz, 2400 nits',
      'Display Size': '6.7 inches',
      'Resolution': '1344 x 2992 pixels (~489 ppi)',
      'OS': 'Android 14',
      'Chipset': 'Google Tensor G3 (4 nm)',
      'RAM': '12GB',
      'Storage': '128GB / 256GB / 512GB',
      'Main Camera': '50 MP + 48 MP + 48 MP',
      'Battery': '5050 mAh',
      'Charging': '30W wired, 23W wireless',
      'Weight': '213 g'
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
    purchaseLinks: [
      { provider: 'Official', url: 'https://www.apple.com/in/shop/buy-mac/macbook-pro/14-inch' },
      { provider: 'Amazon', url: 'https://www.amazon.in/s?k=macbook+pro+m3' },
      { provider: 'Croma', url: 'https://www.croma.com/search?q=macbook%20pro%20m3' }
    ],
    specifications: {
      'Display Type': 'Liquid Retina XDR, 120Hz, 1600 nits',
      'Resolution': '3024 x 1964 pixels',
      'Processor': 'Apple M3 (8-core CPU, 10-core GPU)',
      'Memory': '8GB / 16GB / 24GB Unified',
      'Storage': '512GB / 1TB / 2TB SSD',
      'Weight': '1.55 kg'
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
      { provider: 'Official', url: 'https://www.oneplus.in/12/buy' },
      { provider: 'Amazon', url: 'https://www.amazon.in/s?k=oneplus+12' }
    ],
    specifications: {
      'Display Type': 'LTPO AMOLED, 120Hz, 4500 nits',
      'Display Size': '6.82 inches',
      'Chipset': 'Snapdragon 8 Gen 3 (4 nm)',
      'RAM': '12GB / 16GB',
      'Main Camera': '50 MP + 64 MP + 48 MP',
      'Battery': '5400 mAh',
      'Charging': '100W wired, 50W wireless',
      'Weight': '220 g'
    }
  },
  {
    id: 'z-fold-6',
    name: 'Galaxy Z Fold 6',
    category: 'Smartphone',
    brand: 'Samsung',
    price: 164999,
    rating: 4.7,
    popularity: 88,
    productUrl: 'https://www.samsung.com/in/smartphones/galaxy-z-fold6/',
    purchaseLinks: [
      { provider: 'Official', url: 'https://www.samsung.com/in/smartphones/galaxy-z-fold6/buy/' },
      { provider: 'Amazon', url: 'https://www.amazon.in/s?k=galaxy+z+fold+6' }
    ],
    specifications: {
      'Main Display': '7.6" Dynamic AMOLED 2X, 120Hz',
      'Cover Display': '6.3" Dynamic AMOLED 2X, 120Hz',
      'Chipset': 'Snapdragon 8 Gen 3 for Galaxy',
      'RAM': '12GB',
      'Main Camera': '50 MP + 10 MP + 12 MP',
      'Weight': '239 g'
    }
  },
  {
    id: 'rog-g14-2024',
    name: 'ROG Zephyrus G14 (2024)',
    category: 'Laptop',
    brand: 'ASUS',
    price: 174990,
    rating: 4.7,
    popularity: 91,
    productUrl: 'https://rog.asus.com/in/laptops/rog-zephyrus/rog-zephyrus-g14-2024/',
    purchaseLinks: [
      { provider: 'Official', url: 'https://rog.asus.com/in/laptops/rog-zephyrus/rog-zephyrus-g14-2024/' },
      { provider: 'Amazon', url: 'https://www.amazon.in/s?k=rog+zephyrus+g14+2024' }
    ],
    specifications: {
      'Display': '14" 3K OLED, 120Hz',
      'Processor': 'AMD Ryzen 9 8945HS',
      'Graphics': 'NVIDIA RTX 4060 / 4070',
      'RAM': '16GB / 32GB',
      'Storage': '1TB NVMe Gen4',
      'Weight': '1.50 kg'
    }
  },
  {
    id: 'dell-xps-13-9340',
    name: 'Dell XPS 13 (9340)',
    category: 'Laptop',
    brand: 'Dell',
    price: 149990,
    rating: 4.5,
    popularity: 82,
    productUrl: 'https://www.dell.com/en-in/shop/laptops/xps-13-laptop/spd/xps-13-9340-laptop',
    purchaseLinks: [
      { provider: 'Official', url: 'https://www.dell.com/en-in/shop/laptops/xps-13-laptop/spd/xps-13-9340-laptop' },
      { provider: 'Amazon', url: 'https://www.amazon.in/s?k=dell+xps+13+9340' }
    ],
    specifications: {
      'Display': '13.4" FHD+ / QHD+ / 3K+ OLED',
      'Processor': 'Intel Core Ultra 5 / 7',
      'RAM': '16GB / 32GB LPDDR5x',
      'Weight': '1.19 kg'
    }
  },
  {
    id: 'nothing-phone-2',
    name: 'Nothing Phone (2)',
    category: 'Smartphone',
    brand: 'Nothing',
    price: 39999,
    rating: 4.4,
    popularity: 89,
    productUrl: 'https://in.nothing.tech/pages/phone-2',
    purchaseLinks: [
      { provider: 'Flipkart', url: 'https://www.flipkart.com/search?q=nothing%20phone%202' },
      { provider: 'Amazon', url: 'https://www.amazon.in/s?k=nothing+phone+2' }
    ],
    specifications: {
      'Display': '6.7" LTPO OLED, 120Hz',
      'Chipset': 'Snapdragon 8+ Gen 1',
      'Main Camera': '50 MP + 50 MP',
      'Glyph Interface': 'LED notification system',
      'Battery': '4700 mAh',
      'Weight': '201 g'
    }
  },
  {
    id: 'xiaomi-14-ultra',
    name: 'Xiaomi 14 Ultra',
    category: 'Smartphone',
    brand: 'Xiaomi',
    price: 99999,
    rating: 4.8,
    popularity: 84,
    productUrl: 'https://www.mi.com/in/product/xiaomi-14-ultra/',
    purchaseLinks: [
      { provider: 'Official', url: 'https://www.mi.com/in/product/xiaomi-14-ultra/' },
      { provider: 'Amazon', url: 'https://www.amazon.in/s?k=xiaomi+14+ultra' }
    ],
    specifications: {
      'Display': '6.73" LTPO AMOLED, 120Hz',
      'Optics': 'Leica Summilux Lens, 1-inch sensor',
      'Chipset': 'Snapdragon 8 Gen 3',
      'RAM': '16GB',
      'Main Camera': '50 MP + 50 MP + 50 MP + 50 MP',
      'Weight': '220 g'
    }
  },
  {
    id: 'mba-13-m3',
    name: 'MacBook Air 13 (M3)',
    category: 'Laptop',
    brand: 'Apple',
    price: 114900,
    rating: 4.7,
    popularity: 97,
    productUrl: 'https://www.apple.com/in/macbook-air/',
    purchaseLinks: [
      { provider: 'Official', url: 'https://www.apple.com/in/shop/buy-mac/macbook-air/13-inch-m3' },
      { provider: 'Amazon', url: 'https://www.amazon.in/s?k=macbook+air+m3' }
    ],
    specifications: {
      'Display': '13.6" Liquid Retina',
      'Processor': 'Apple M3 (8-core CPU)',
      'Battery': 'Up to 18 hours',
      'Weight': '1.24 kg'
    }
  },
  {
    id: 'surface-laptop-7',
    name: 'Surface Laptop 7',
    category: 'Laptop',
    brand: 'Microsoft',
    price: 116990,
    rating: 4.5,
    popularity: 78,
    productUrl: 'https://www.microsoft.com/en-in/surface/devices/surface-laptop-7th-edition',
    purchaseLinks: [
      { provider: 'Reliance Digital', url: 'https://www.reliancedigital.in/search?q=surface%20laptop%207' },
      { provider: 'Amazon', url: 'https://www.amazon.in/s?k=surface+laptop+7' }
    ],
    specifications: {
      'Processor': 'Snapdragon X Elite / Plus',
      'Display': '13.8" or 15" PixelSense Flow',
      'OS': 'Windows 11 with Copilot+',
      'Weight': '1.34 kg'
    }
  },
  {
    id: 'spectre-x360-14',
    name: 'HP Spectre x360 14',
    category: 'Laptop',
    brand: 'HP',
    price: 164999,
    rating: 4.6,
    popularity: 81,
    productUrl: 'https://www.hp.com/in-en/shop/laptops/spectre.html',
    purchaseLinks: [
      { provider: 'Official', url: 'https://www.hp.com/in-en/shop/laptops/spectre.html' },
      { provider: 'Amazon', url: 'https://www.amazon.in/s?k=hp+spectre+x360+14' }
    ],
    specifications: {
      'Display': '14" 2.8K OLED Touch, 120Hz',
      'Processor': 'Intel Core Ultra 7 155H',
      'Form Factor': '2-in-1 Convertible',
      'Weight': '1.45 kg'
    }
  },
  {
    id: 'zenbook-14-oled',
    name: 'ASUS Zenbook 14 OLED',
    category: 'Laptop',
    brand: 'ASUS',
    price: 99990,
    rating: 4.6,
    popularity: 85,
    productUrl: 'https://www.asus.com/in/laptops/for-home/zenbook/asus-zenbook-14-oled-ux3405/',
    purchaseLinks: [
      { provider: 'Official', url: 'https://www.asus.com/in/laptops/for-home/zenbook/asus-zenbook-14-oled-ux3405/' },
      { provider: 'Amazon', url: 'https://www.amazon.in/s?k=zenbook+14+oled+ux3405' }
    ],
    specifications: {
      'Display': '14" 3K OLED, 120Hz',
      'Processor': 'Intel Core Ultra 5 / 7 / 9',
      'Weight': '1.20 kg'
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
    productUrl: 'https://www.lenovo.com/in/en/p/laptops/yoga/yoga-slim-series/lenovo-yoga-slim-7x-gen-9-(14-inch-snapdragon)/len101y0049',
    purchaseLinks: [
      { provider: 'Official', url: 'https://www.lenovo.com/in/en/p/laptops/yoga/yoga-slim-series/lenovo-yoga-slim-7x-gen-9-(14-inch-snapdragon)/len101y0049' },
      { provider: 'Amazon', url: 'https://www.amazon.in/s?k=yoga+slim+7x' }
    ],
    specifications: {
      'Processor': 'Snapdragon X Elite',
      'Display': '14.5" 3K OLED Touch',
      'Weight': '1.28 kg'
    }
  },
  {
    id: 'iphone-15',
    name: 'iPhone 15',
    category: 'Smartphone',
    brand: 'Apple',
    price: 69900,
    rating: 4.6,
    popularity: 95,
    productUrl: 'https://www.apple.com/in/iphone-15/',
    purchaseLinks: [
      { provider: 'Amazon', url: 'https://www.amazon.in/s?k=iphone+15' },
      { provider: 'Flipkart', url: 'https://www.flipkart.com/search?q=iphone%2015' }
    ],
    specifications: {
      'Display': '6.1" Super Retina XDR',
      'Chipset': 'Apple A16 Bionic',
      'Camera': '48 MP + 12 MP',
      'Connector': 'USB-C',
      'Weight': '171 g'
    }
  },
  {
    id: 'galaxy-s24',
    name: 'Samsung Galaxy S24',
    category: 'Smartphone',
    brand: 'Samsung',
    price: 74999,
    rating: 4.5,
    popularity: 88,
    productUrl: 'https://www.samsung.com/in/smartphones/galaxy-s24/',
    purchaseLinks: [
      { provider: 'Official', url: 'https://www.samsung.com/in/smartphones/galaxy-s24/buy/' },
      { provider: 'Amazon', url: 'https://www.amazon.in/s?k=galaxy+s24' }
    ],
    specifications: {
      'Display': '6.2" Dynamic AMOLED 2X',
      'Chipset': 'Exynos 2400',
      'RAM': '8GB',
      'Weight': '167 g'
    }
  },
  {
    id: 'pixel-8',
    name: 'Google Pixel 8',
    category: 'Smartphone',
    brand: 'Google',
    price: 75999,
    rating: 4.4,
    popularity: 80,
    productUrl: 'https://store.google.com/in/product/pixel_8',
    purchaseLinks: [
      { provider: 'Flipkart', url: 'https://www.flipkart.com/search?q=pixel%208' }
    ],
    specifications: {
      'Display': '6.2" Actua Display',
      'Chipset': 'Google Tensor G3',
      'Camera': '50 MP + 12 MP',
      'Weight': '187 g'
    }
  },
  {
    id: 'oneplus-12r',
    name: 'OnePlus 12R',
    category: 'Smartphone',
    brand: 'OnePlus',
    price: 39999,
    rating: 4.5,
    popularity: 93,
    productUrl: 'https://www.oneplus.in/12r',
    purchaseLinks: [
      { provider: 'Amazon', url: 'https://www.amazon.in/s?k=oneplus+12r' },
      { provider: 'Official', url: 'https://www.oneplus.in/12r/buy' }
    ],
    specifications: {
      'Display': '6.78" AMOLED, 120Hz',
      'Chipset': 'Snapdragon 8 Gen 2',
      'Battery': '5500 mAh',
      'Charging': '100W SUPERVOOC',
      'Weight': '207 g'
    }
  },
  {
    id: 'razr-50-ultra',
    name: 'Motorola Razr 50 Ultra',
    category: 'Smartphone',
    brand: 'Motorola',
    price: 94999,
    rating: 4.6,
    popularity: 75,
    productUrl: 'https://www.motorola.in/smartphones-motorola-razr-50-ultra/p',
    purchaseLinks: [
      { provider: 'Amazon', url: 'https://www.amazon.in/s?k=motorola+razr+50+ultra' },
      { provider: 'Reliance Digital', url: 'https://www.reliancedigital.in/search?q=motorola%20razr%2050%20ultra' }
    ],
    specifications: {
      'Main Display': '6.9" pOLED, 165Hz',
      'External Display': '4.0" pOLED',
      'Chipset': 'Snapdragon 8s Gen 3',
      'Weight': '189 g'
    }
  },
  {
    id: 'blade-16-2024',
    name: 'Razer Blade 16 (2024)',
    category: 'Laptop',
    brand: 'Razer',
    price: 389999,
    rating: 4.9,
    popularity: 70,
    productUrl: 'https://www.razer.com/gaming-laptops/razer-blade-16',
    purchaseLinks: [
      { provider: 'Official', url: 'https://www.razer.com/gaming-laptops/razer-blade-16' },
      { provider: 'Amazon', url: 'https://www.amazon.in/s?k=razer+blade+16+2024' }
    ],
    specifications: {
      'Display': '16" QHD+ 240Hz OLED',
      'Processor': 'Intel Core i9-14900HX',
      'Graphics': 'NVIDIA RTX 4080 / 4090',
      'Weight': '2.45 kg'
    }
  },
  {
    id: 'zenbook-duo-2024',
    name: 'Zenbook Duo (2024)',
    category: 'Laptop',
    brand: 'ASUS',
    price: 159990,
    rating: 4.7,
    popularity: 82,
    productUrl: 'https://www.asus.com/in/laptops/for-home/zenbook/asus-zenbook-duo-2024-ux8406/',
    purchaseLinks: [
      { provider: 'Official', url: 'https://www.asus.com/in/laptops/for-home/zenbook/asus-zenbook-duo-2024-ux8406/' },
      { provider: 'Amazon', url: 'https://www.amazon.in/s?k=zenbook+duo+2024' }
    ],
    specifications: {
      'Dual Display': '2x 14" 3K OLED, 120Hz',
      'Processor': 'Intel Core Ultra 7 / 9',
      'Weight': '1.65 kg (with keyboard)'
    }
  },
  {
    id: 'vivobook-s15-snapdragon',
    name: 'Vivobook S 15 (S5507)',
    category: 'Laptop',
    brand: 'ASUS',
    price: 124990,
    rating: 4.5,
    popularity: 74,
    productUrl: 'https://www.asus.com/in/laptops/for-home/vivobook/asus-vivobook-s-15-s5507/',
    purchaseLinks: [
      { provider: 'Official', url: 'https://www.asus.com/in/laptops/for-home/vivobook/asus-vivobook-s-15-s5507/' },
      { provider: 'Flipkart', url: 'https://www.flipkart.com/search?q=asus%20vivobook%20s%2015%20snapdragon' }
    ],
    specifications: {
      'Processor': 'Snapdragon X Elite',
      'Display': '15.6" 3K OLED',
      'AI Engine': '45 TOPS Qualcomm AI',
      'Weight': '1.42 kg'
    }
  },
  {
    id: 'legion-7i-gen9',
    name: 'Legion 7i (Gen 9)',
    category: 'Laptop',
    brand: 'Lenovo',
    price: 179990,
    rating: 4.7,
    popularity: 85,
    productUrl: 'https://www.lenovo.com/in/en/p/laptops/legion-laptops/legion-7-series/legion-7i-gen-9-(16-inch-intel)/len101g0037',
    purchaseLinks: [
      { provider: 'Official', url: 'https://www.lenovo.com/in/en/p/laptops/legion-laptops/legion-7-series/legion-7i-gen-9-(16-inch-intel)/len101g0037' },
      { provider: 'Amazon', url: 'https://www.amazon.in/s?k=legion+7i+gen+9' }
    ],
    specifications: {
      'Display': '16" 3.2K, 165Hz',
      'Processor': 'Intel Core i9-14900HX',
      'Graphics': 'RTX 4070',
      'Weight': '2.24 kg'
    }
  },
  {
    id: 'thinkpad-x1-carbon-gen12',
    name: 'ThinkPad X1 Carbon (G12)',
    category: 'Laptop',
    brand: 'Lenovo',
    price: 215990,
    rating: 4.8,
    popularity: 79,
    productUrl: 'https://www.lenovo.com/in/en/p/laptops/thinkpad/thinkpadx1/thinkpad-x1-carbon-gen-12-(14-inch-intel)/len101t0083',
    purchaseLinks: [
      { provider: 'Official', url: 'https://www.lenovo.com/in/en/p/laptops/thinkpad/thinkpadx1/thinkpad-x1-carbon-gen-12-(14-inch-intel)/len101t0083' },
      { provider: 'Amazon', url: 'https://www.amazon.in/s?k=thinkpad+x1+carbon+gen+12' }
    ],
    specifications: {
      'Display': '14" 2.8K OLED',
      'Processor': 'Intel Core Ultra 7',
      'Security': 'ThinkShield, Fingerprint, IR Cam',
      'Weight': '1.09 kg'
    }
  },
  {
    id: 'alienware-m16-r2',
    name: 'Alienware m16 R2',
    category: 'Laptop',
    brand: 'Dell',
    price: 189990,
    rating: 4.6,
    popularity: 77,
    productUrl: 'https://www.dell.com/en-in/shop/laptops/alienware-m16-r2-gaming-laptop/spd/alienware-m16-r2-laptop',
    purchaseLinks: [
      { provider: 'Official', url: 'https://www.dell.com/en-in/shop/laptops/alienware-m16-r2-gaming-laptop/spd/alienware-m16-r2-laptop' },
      { provider: 'Amazon', url: 'https://www.amazon.in/s?k=alienware+m16+r2' }
    ],
    specifications: {
      'Display': '16" QHD+ 240Hz',
      'Processor': 'Intel Core Ultra 7 / 9',
      'Graphics': 'RTX 4060 / 4070',
      'Weight': '2.61 kg'
    }
  },
  {
    id: 'pavilion-plus-14',
    name: 'HP Pavilion Plus 14',
    category: 'Laptop',
    brand: 'HP',
    price: 79999,
    rating: 4.3,
    popularity: 81,
    productUrl: 'https://www.hp.com/in-en/shop/laptops/pavilion-plus.html',
    purchaseLinks: [
      { provider: 'Official', url: 'https://www.hp.com/in-en/shop/laptops/pavilion-plus.html' },
      { provider: 'Amazon', url: 'https://www.amazon.in/s?k=hp+pavilion+plus+14' }
    ],
    specifications: {
      'Display': '14" 2.8K OLED',
      'Processor': 'Intel Core i5-13500H',
      'RAM': '16GB',
      'Weight': '1.40 kg'
    }
  },
  {
    id: 'vivobook-16x-oled',
    name: 'ASUS Vivobook 16X OLED',
    category: 'Laptop',
    brand: 'ASUS',
    price: 84990,
    rating: 4.4,
    popularity: 83,
    productUrl: 'https://www.asus.com/in/laptops/for-home/vivobook/asus-vivobook-16x-oled-k3605/',
    purchaseLinks: [
      { provider: 'Official', url: 'https://www.asus.com/in/laptops/for-home/vivobook/asus-vivobook-16x-oled-k3605/' },
      { provider: 'Amazon', url: 'https://www.amazon.in/s?k=asus+vivobook+16x+oled' }
    ],
    specifications: {
      'Display': '16" 4K OLED',
      'Processor': 'Intel Core i5 / i7 H-series',
      'Graphics': 'RTX 4050',
      'Weight': '1.80 kg'
    }
  },
  {
    id: 'nothing-phone-2a',
    name: 'Nothing Phone (2a)',
    category: 'Smartphone',
    brand: 'Nothing',
    price: 23999,
    rating: 4.5,
    popularity: 96,
    productUrl: 'https://in.nothing.tech/pages/phone-2a',
    purchaseLinks: [
      { provider: 'Flipkart', url: 'https://www.flipkart.com/search?q=nothing%20phone%202a' }
    ],
    specifications: {
      'Display': '6.7" AMOLED, 120Hz',
      'Chipset': 'Dimensity 7200 Pro',
      'Battery': '5000 mAh',
      'Charging': '45W',
      'Weight': '190 g'
    }
  },
  {
    id: 'moto-edge-50-pro',
    name: 'Motorola Edge 50 Pro',
    category: 'Smartphone',
    brand: 'Motorola',
    price: 31999,
    rating: 4.5,
    popularity: 91,
    productUrl: 'https://www.motorola.in/smartphones-motorola-edge-50-pro/p',
    purchaseLinks: [
      { provider: 'Flipkart', url: 'https://www.flipkart.com/search?q=motorola%20edge%2050%20pro' },
      { provider: 'Amazon', url: 'https://www.amazon.in/s?k=motorola+edge+50+pro' }
    ],
    specifications: {
      'Display': '6.7" 1.5K pOLED, 144Hz',
      'Chipset': 'Snapdragon 7 Gen 3',
      'Charging': '125W TurboPower',
      'Weight': '186 g'
    }
  }
];
