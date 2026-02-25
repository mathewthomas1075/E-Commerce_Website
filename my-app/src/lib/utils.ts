import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatCurrency(amount: number) {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0
  }).format(amount);
}

// Mock Database Service to simulate MongoDB locally
export const MOCK_DB = {
  products: [
    // --- Electronics ---
    {
      _id: "prod_001",
      name: "Sony WH-1000XM5 Wireless Headphones",
      description: "Industry-leading noise canceling with two processors controlling 8 microphones.",
      price: 29990,
      category: "Electronics",
      image: "https://images.unsplash.com/photo-1618366712010-f4ae9c647dcb?w=800&q=80",
      stock: 45,
      rating: 4.8,
      reviews: 1240,
      features: [
        "Industry-leading noise cancellation",
        "30-hour battery life",
        "Ultra-clear hands-free calling",
        "Multi-point connection"
      ],
      discount: 15 // 15% OFF
    },
    {
      _id: "prod_008",
      name: "Neon Mechanical Keyboard",
      description: "Customizable RGB backlighting with silent tactile switches for coding in the dark.",
      price: 10999,
      category: "Electronics",
      image: "https://images.unsplash.com/photo-1684360558160-a614e0c3c205?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtZWNoYW5pY2FsJTIwa2V5Ym9hcmQlMjBuZW9ufGVufDF8fHx8MTc3MTc2OTkzMHww&ixlib=rb-4.1.0&q=80&w=1080",
      stock: 42,
      rating: 4.7,
      reviews: 215,
      features: [
        "Customizable RGB backlighting",
        "Silent tactile switches",
        "Aircraft-grade aluminum frame",
        "Detachable USB-C cable"
      ]
    },
    {
      _id: "prod_011",
      name: "Cyber-Drone X1",
      description: "Compact surveillance drone with 4K night vision and autonomous follow mode.",
      price: 38500,
      category: "Electronics",
      image: "https://images.unsplash.com/photo-1662348316911-d6aef85f8560?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkcm9uZSUyMGNhbWVyYSUyMGZ1dHVyaXN0aWN8ZW58MXx8fHwxNzcxNzY5OTMwfDA&ixlib=rb-4.1.0&q=80&w=1080",
      stock: 25,
      rating: 4.6,
      reviews: 112,
      features: [
        "4K Night Vision Camera",
        "Autonomous Follow Mode",
        "30-minute flight time",
        "Obstacle avoidance sensors"
      ]
    },

    // --- Laptops ---
    {
      _id: "prod_002",
      name: "Apple MacBook Air M2",
      description: "Strikingly thin design. Supercharged by M2. Up to 18 hours of battery life.",
      price: 104900,
      category: "Laptops",
      image: "https://images.unsplash.com/photo-1611186871348-b1ce696e52c9?w=800&q=80",
      stock: 12,
      rating: 4.9,
      reviews: 850,
      features: [
        "M2 Chip Performance",
        "13.6-inch Liquid Retina Display",
        "1080p FaceTime HD Camera",
        "MagSafe Charging"
      ],
      discount: 10 // 10% OFF
    },
    {
      _id: "prod_101",
      name: "Razer Blade 18 Neo",
      description: "Ultimate desktop replacement with neon chassis accents and RTX 4090 graphics.",
      price: 359990,
      category: "Laptops",
      image: "https://images.unsplash.com/photo-1771014846919-3a1cf73aeea1?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxnYW1pbmclMjBsYXB0b3AlMjBuZW9uJTIwY3liZXJwdW5rfGVufDF8fHx8MTc3MTY4NzU0Nnww&ixlib=rb-4.1.0&q=80&w=1080",
      stock: 5,
      rating: 4.8,
      reviews: 42,
      features: [
        "NVIDIA RTX 4090 GPU",
        "18-inch QHD+ 240Hz Display",
        "Neon Chassis Accents",
        "Per-key RGB Keyboard"
      ]
    },
    {
      _id: "prod_102",
      name: "Zenith Foldable Tablet",
      description: "A hybrid device with a foldable OLED screen that transforms from phone to laptop.",
      price: 161400,
      category: "Laptops",
      image: "https://images.unsplash.com/photo-1661961111247-e218f67d1cd2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmdXR1cmlzdGljJTIwdGFibGV0JTIwaG9sb2dyYXBoaWN8ZW58MXx8fHwxNzcxNzcwMTkyfDA&ixlib=rb-4.1.0&q=80&w=1080",
      stock: 15,
      rating: 4.5,
      reviews: 88,
      features: [
        "Foldable OLED Screen",
        "Hybrid Phone/Laptop Mode",
        "Holographic Projection UI",
        "All-day Battery"
      ]
    },

    // --- Smartphones ---
    {
      _id: "prod_003",
      name: "Samsung Galaxy S23 Ultra",
      description: "Capture the night with low light photography and video. 200MP camera.",
      price: 104999,
      category: "Smartphones",
      image: "https://images.unsplash.com/photo-1610945415295-d9bbf067e59c?w=800&q=80",
      stock: 28,
      rating: 4.7,
      reviews: 920,
      features: [
        "200MP Camera System",
        "Embedded S Pen",
        "Snapdragon 8 Gen 2",
        "Nightography Mode"
      ]
    },
    {
      _id: "prod_103",
      name: "Nothing Phone (3) Transparent",
      description: "Iconic transparent design with Glyph Interface lighting and pure Android OS.",
      price: 59999,
      category: "Smartphones",
      image: "https://images.unsplash.com/photo-1714571767860-5f0e90f4277b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxOb3RoaW5nJTIwUGhvbmUlMjAlMjgyJTI5JTIwdHJhbnNwYXJlbnR8ZW58MXx8fHwxNzcxNzcxMTk1fDA&ixlib=rb-4.1.0&q=80&w=1080",
      stock: 50,
      rating: 4.6,
      reviews: 156,
      features: [
        "Transparent Design",
        "Glyph Interface Lighting",
        "Pure Android OS",
        "Dual 50MP Cameras"
      ],
      discount: 5 // 5% OFF
    },
    {
      _id: "prod_104",
      name: "Pixel Fold X",
      description: "The thinnest foldable of all time. Opens to a 7.6-inch immersive display.",
      price: 152900,
      category: "Smartphones",
      image: "https://images.unsplash.com/photo-1769686420474-3c1f242aa64f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmb2xkYWJsZSUyMHNtYXJ0cGhvbmUlMjBmdXR1cmlzdGljfGVufDF8fHx8MTc3MTc3MDE5Mnww&ixlib=rb-4.1.0&q=80&w=1080",
      stock: 10,
      rating: 4.3,
      reviews: 74,
      features: [
        "Thinnest Foldable Design",
        "7.6-inch Immersive Display",
        "Google Tensor G3 Chip",
        "Split-screen Multitasking"
      ]
    },

    // --- Fashion ---
    {
      _id: "prod_004",
      name: "Nike Air Jordan 1 Retro High",
      description: "The one that started it all. Premium leather and an Air-Sole unit for cushioning.",
      price: 15995,
      category: "Fashion",
      image: "https://images.unsplash.com/photo-1549298916-b41d501d3772?w=800&q=80",
      stock: 8,
      rating: 4.6,
      reviews: 410,
      features: [
        "Premium Leather Upper",
        "Air-Sole Unit Cushioning",
        "Iconic High-Top Silhouette",
        "Rubber Outsole for Traction"
      ]
    },
    {
      _id: "prod_105",
      name: "Cyberpunk Bomber Jacket",
      description: "High-collar streetwear jacket with reflective strips and waterproof nanotech fabric.",
      price: 18500,
      category: "Fashion",
      image: "https://images.unsplash.com/photo-1770513632261-5fa6ee3bfa9d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjeWJlcnB1bmslMjBmYXNoaW9uJTIwamFja2V0JTIwbmVvbnxlbnwxfHx8fDE3NzE3NzAxOTJ8MA&ixlib=rb-4.1.0&q=80&w=1080",
      stock: 20,
      rating: 4.8,
      reviews: 95,
      features: [
        "Reflective Strips",
        "Waterproof Nanotech Fabric",
        "High-Collar Design",
        "Multiple Utility Pockets"
      ],
      discount: 20 // 20% OFF
    },
    {
      _id: "prod_106",
      name: "Luminous LED Sneakers",
      description: "App-controlled LED soles with music sync mode. Step into the future.",
      price: 9999,
      category: "Fashion",
      image: "https://images.unsplash.com/photo-1667314615087-bf98608542a1?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsZXZpdGF0aW5nJTIwYm9uc2FpJTIwdHJlZXxlbnwxfHx8fDE3NzE3NzAxOTJ8MA&ixlib=rb-4.1.0&q=80&w=1080",
      stock: 35,
      rating: 4.4,
      reviews: 210,
      features: [
        "App-Controlled LED Soles",
        "Music Sync Mode",
        "Rechargeable Battery",
        "Comfortable Fit"
      ]
    },

    // --- Cameras ---
    {
      _id: "prod_005",
      name: "Canon EOS R6 Mark II",
      description: "Full-frame mirrorless camera for hybrid shooters. 24.2MP CMOS sensor.",
      price: 215990,
      category: "Cameras",
      image: "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=800&q=80",
      stock: 5,
      rating: 4.9,
      reviews: 150,
      features: [
        "24.2MP CMOS Sensor",
        "4K60p Video Recording",
        "Advanced Autofocus System",
        "In-Body Image Stabilization"
      ]
    },
    {
      _id: "prod_107",
      name: "GoPro Hero 12 Black",
      description: "Rugged action camera with 5.3K video and HyperSmooth 6.0 stabilization.",
      price: 34990,
      category: "Cameras",
      image: "https://images.unsplash.com/photo-1733218430878-902cc0cff502?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhY3Rpb24lMjBjYW1lcmElMjAzNjAlMjBmdXR1cmlzdGljfGVufDF8fHx8MTc3MTc3MDE5Mnww&ixlib=rb-4.1.0&q=80&w=1080",
      stock: 60,
      rating: 4.7,
      reviews: 320,
      features: [
        "5.3K Video Recording",
        "HyperSmooth 6.0 Stabilization",
        "Waterproof to 33ft",
        "Voice Control"
      ],
      discount: 10 // 10% OFF
    },
    {
      _id: "prod_108",
      name: "Instax Mini 12 Neon",
      description: "Instant camera that prints credit-card sized photos. Now in electric neon colors.",
      price: 6999,
      category: "Cameras",
      image: "https://images.unsplash.com/photo-1681830723200-46731387dfbf?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxpbnN0YW50JTIwY2FtZXJhJTIwbmVvbiUyMGNvbG9yZnVsfGVufDF8fHx8MTc3MTc3MDIwOXww&ixlib=rb-4.1.0&q=80&w=1080",
      stock: 100,
      rating: 4.8,
      reviews: 540,
      features: [
        "Instant Credit-Card Photos",
        "Automatic Exposure",
        "Selfie Mode & Mirror",
        "Electric Neon Colors"
      ]
    },

    // --- Gaming ---
    {
      _id: "prod_006",
      name: "PlayStation 5 Console",
      description: "Experience lightning-fast loading with an ultra-high speed SSD.",
      price: 49990,
      category: "Gaming",
      image: "https://images.unsplash.com/photo-1606813907291-d86efa9b94db?w=800&q=80",
      stock: 0, 
      rating: 4.8,
      reviews: 3200,
      features: [
        "Ultra-High Speed SSD",
        "Ray Tracing Support",
        "4K TV Gaming",
        "Haptic Feedback Controllers"
      ]
    },
    {
      _id: "prod_109",
      name: "Oculus Quest 3",
      description: "Mixed reality headset with 4K+ Infinite Display and Touch Plus controllers.",
      price: 44999,
      category: "Gaming",
      image: "https://images.unsplash.com/photo-1670236246338-c619dec5203c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx2ciUyMGhlYWRzZXQlMjBmdXR1cmlzdGljJTIwbmVvbnxlbnwxfHx8fDE3NzE3NzAxOTN8MA&ixlib=rb-4.1.0&q=80&w=1080",
      stock: 32,
      rating: 4.6,
      reviews: 180,
      features: [
        "4K+ Infinite Display",
        "Mixed Reality Passthrough",
        "Touch Plus Controllers",
        "Wireless PC VR Streaming"
      ],
      discount: 15 // 15% OFF
    },
    {
      _id: "prod_110",
      name: "Steam Deck OLED",
      description: "Portable gaming PC with HDR OLED screen and longer battery life.",
      price: 54999,
      category: "Gaming",
      image: "https://images.unsplash.com/photo-1671740193633-abef5626698a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxoYW5kaGVsZCUyMGdhbWluZyUyMGNvbnNvbGUlMjBmdXR1cmlzdGljfGVufDF8fHx8MTc3MTc3MDE5M3ww&ixlib=rb-4.1.0&q=80&w=1080",
      stock: 8,
      rating: 4.9,
      reviews: 412,
      features: [
        "HDR OLED Screen",
        "Portable PC Gaming",
        "Longer Battery Life",
        "SteamOS Interface"
      ]
    },

    // --- Stationery ---
    {
      _id: "prod_007",
      name: "Quantum Stylus Pen",
      description: "Precision digital writing tool with haptic feedback and neon grip accents.",
      price: 3999,
      category: "Stationery",
      image: "https://images.unsplash.com/photo-1601311911926-dbdae16e54c9?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxuZW9uJTIwcGVuJTIwc3RhdGlvbmFyeXxlbnwxfHx8fDE3NzE3Njk5MzB8MA&ixlib=rb-4.1.0&q=80&w=1080",
      stock: 150,
      rating: 4.5,
      reviews: 89,
      features: [
        "Haptic Feedback",
        "Neon Grip Accents",
        "Precision Digital Tip",
        "Long Battery Life"
      ]
    },
    {
      _id: "prod_111",
      name: "Holographic Weekly Planner",
      description: "Physical planner with holographic cover and premium 120gsm paper.",
      price: 1499,
      category: "Stationery",
      image: "https://images.unsplash.com/photo-1625465296555-5491cb136ef7?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxob2xvZ3JhcGhpYyUyMHBsYW5uZXIlMjBzdGF0aW9uZXJ5fGVufDF8fHx8MTc3MTc3MDE5M3ww&ixlib=rb-4.1.0&q=80&w=1080",
      stock: 200,
      rating: 4.7,
      reviews: 120,
      features: [
        "Holographic Cover",
        "120gsm Premium Paper",
        "Weekly Layouts",
        "Elastic Closure Band"
      ],
      discount: 25 // 25% OFF
    },
    {
      _id: "prod_112",
      name: "ReMarkable 3 E-Ink Tablet",
      description: "The paper tablet. Replace your notebooks and printed documents.",
      price: 28999,
      category: "Stationery",
      image: "https://images.unsplash.com/photo-1501525771695-688643efeea4?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkaWdpdGFsJTIwbm90ZWJvb2slMjBlLWluayUyMGZ1dHVyaXN0aWN8ZW58MXx8fHwxNzcxNzcwMTkzfDA&ixlib=rb-4.1.0&q=80&w=1080",
      stock: 45,
      rating: 4.6,
      reviews: 210,
      features: [
        "Paper-like Writing Feel",
        "E-Ink Display",
        "Cloud Sync",
        "Distraction-Free Interface"
      ]
    },

    // --- Wearables ---
    {
      _id: "prod_009",
      name: "Hololens Smart Glasses",
      description: "Augmented reality eyewear with heads-up display and gesture control.",
      price: 25999,
      category: "Wearables",
      image: "https://images.unsplash.com/photo-1728602484721-7fa5eed36a64?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzbWFydCUyMGdsYXNzJTIwaW50ZXJmYWNlJTIwZnV0dXJpc3RpY3xlbnwxfHx8fDE3NzE3Njk5MzB8MA&ixlib=rb-4.1.0&q=80&w=1080",
      stock: 18,
      rating: 4.2,
      reviews: 67,
      features: [
        "Heads-Up Display",
        "Gesture Control",
        "Augmented Reality Overlay",
        "Smartphone Connectivity"
      ]
    },
    {
      _id: "prod_113",
      name: "Oura Ring Gen 4",
      description: "Titanium smart ring for sleep tracking and readiness scores. Stealth finish.",
      price: 29999,
      category: "Wearables",
      image: "https://images.unsplash.com/photo-1758577515333-e71b713059f1?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzbWFydCUyMGJpbmclMjB0ZWNobm9sb2d5fGVufDF8fHx8MTc3MTc3MDE5M3ww&ixlib=rb-4.1.0&q=80&w=1080",
      stock: 22,
      rating: 4.8,
      reviews: 430,
      features: [
        "Titanium Construction",
        "Sleep Tracking",
        "Readiness Score",
        "Heart Rate Monitoring"
      ],
      discount: 5 // 5% OFF
    },
    {
      _id: "prod_114",
      name: "Garmin Fenix 8 Solar",
      description: "Multisport GPS watch with solar charging lens and 30-day battery life.",
      price: 84999,
      category: "Wearables",
      image: "https://images.unsplash.com/photo-1582084403988-92a8905b9a9b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjeWJlcnB1bmslMjB3cmlzdCUyMHdhdGNoJTIwbmVvbnxlbnwxfHx8fDE3NzE3NzAxOTR8MA&ixlib=rb-4.1.0&q=80&w=1080",
      stock: 14,
      rating: 4.9,
      reviews: 180,
      features: [
        "Solar Charging Lens",
        "Multisport GPS Tracking",
        "30-Day Battery Life",
        "Rugged Design"
      ]
    },

    // --- Home Decor ---
    {
      _id: "prod_010",
      name: "Levitating Bonsai",
      description: "Magnetic suspension plant pot. A touch of nature for your futuristic desk.",
      price: 7499,
      category: "Home Decor",
      image: "https://images.unsplash.com/photo-1708919166928-71cba69fcd0b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxib25zYWklMjBmbG9hdGluZyUyMHRlY2h8ZW58MXx8fHwxNzcxNzcxMTk1fDA&ixlib=rb-4.1.0&q=80&w=1080",
      stock: 75,
      rating: 4.9,
      reviews: 330,
      features: [
        "Magnetic Levitation",
        "360-Degree Rotation",
        "Real Plant Compatible",
        "Minimalist Design"
      ],
      discount: 20 // 20% OFF
    },
    {
      _id: "prod_115",
      name: "Nanoleaf Shapes Hexagons",
      description: "Modular LED light panels with rhythm music visualizer and touch reactions.",
      price: 18999,
      category: "Home Decor",
      image: "https://images.unsplash.com/photo-1760507388320-2500b019f3ba?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxuZW9uJTIwd2FsbCUyMGFydCUyMGdlb21ldHJpY3xlbnwxfHx8fDE3NzE3NzAxOTR8MA&ixlib=rb-4.1.0&q=80&w=1080",
      stock: 60,
      rating: 4.7,
      reviews: 890,
      features: [
        "Modular LED Panels",
        "Rhythm Music Visualizer",
        "Touch Reactive",
        "Smart Home Compatible"
      ]
    },
    {
      _id: "prod_116",
      name: "Smart Mirror Touch",
      description: "Bathroom mirror with built-in touchscreen, weather, news, and skin analysis.",
      price: 39999,
      category: "Home Decor",
      image: "https://images.unsplash.com/photo-1681949098615-448f733a782c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzbWFydCUyMG1pcnJvciUyMGhvbWV8ZW58MXx8fHwxNzcxNzcwMjA5fDA&ixlib=rb-4.1.0&q=80&w=1080",
      stock: 8,
      rating: 4.5,
      reviews: 45,
      features: [
        "Touchscreen Interface",
        "Weather & News Display",
        "Skin Analysis",
        "Anti-Fog Technology"
      ]
    },

    // --- Vehicles ---
    {
      _id: "prod_012",
      name: "Urban e-Scooter Pro",
      description: "Foldable electric scooter with underglow neon and 45mph top speed.",
      price: 74999,
      category: "Vehicles",
      image: "https://images.unsplash.com/photo-1662704327024-9432121c1ee5?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxlbGVjdHJpYyUyMHNjb290ZXIlMjBuaWdodCUyMGNpdHl8ZW58MXx8fHwxNzcxNzY5OTMwfDA&ixlib=rb-4.1.0&q=80&w=1080",
      stock: 10,
      rating: 4.8,
      reviews: 55,
      features: [
        "45mph Top Speed",
        "Underglow Neon Lights",
        "Foldable Design",
        "Dual Suspension"
      ],
      discount: 10 // 10% OFF
    },
    {
      _id: "prod_013",
      name: "Hyperion GT Sportscar",
      description: "Limited edition electric hypercar. 0-60 in 1.9s. The ultimate status symbol.",
      price: 9999999,
      category: "Vehicles",
      image: "https://images.unsplash.com/photo-1626684458962-c38a637af935?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmdXR1cmlzdGljJTIwc3BvcnRzJTIwY2FyJTIwbmVvbnxlbnwxfHx8fDE3NzE3Njk5MzB8MA&ixlib=rb-4.1.0&q=80&w=1080",
      stock: 2,
      rating: 5.0,
      reviews: 4,
      features: [
        "0-60mph in 1.9s",
        "Electric Powertrain",
        "Carbon Fiber Body",
        "Autonomous Driving Mode"
      ]
    },
    {
      _id: "prod_117",
      name: "Hover-1 Titan Hoverboard",
      description: "Self-balancing scooter with Bluetooth speakers and app-enabled LED lights.",
      price: 19999,
      category: "Vehicles",
      image: "https://images.unsplash.com/photo-1764351618255-d6092b5f3a2a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxob3ZlcmJvYXJkJTIwbmVvbiUyMGZ1dHVyaXN0aWN8ZW58MXx8fHwxNzcxNzcwMTk0fDA&ixlib=rb-4.1.0&q=80&w=1080",
      stock: 40,
      rating: 4.3,
      reviews: 110,
      features: [
        "Self-Balancing Technology",
        "Bluetooth Speakers",
        "App-Enabled LED Lights",
        "All-Terrain Tires"
      ]
    },
  ],
  users: [
    {
      _id: "user_001",
      name: "Admin User",
      email: "admin@example.com",
      role: "admin",
      password: "password123", // In a real app, this would be hashed
    },
    {
      _id: "user_002",
      name: "John Doe",
      email: "user@example.com",
      role: "user",
      password: "password123",
    },
  ],
  orders: [
     {
      _id: "ord_001",
      userId: "user_002",
      items: [
        { productId: "prod_001", quantity: 1, price: 29990 }
      ],
      total: 29990,
      status: "Delivered",
      date: "2023-10-15T10:30:00Z"
    },
    {
      _id: "ord_002",
      userId: "user_002",
      items: [
        { productId: "prod_004", quantity: 2, price: 15995 }
      ],
      total: 31990,
      status: "Processing",
      date: "2023-10-28T14:15:00Z"
    }
  ]
};

// Initialize Mock DB in LocalStorage if empty or outdated
export function initMockDB() {
  const DB_KEY = "db_products_v7_inr"; // Changed key to force refresh with new data
  
  if (!localStorage.getItem(DB_KEY)) {
    localStorage.setItem(DB_KEY, JSON.stringify(MOCK_DB.products));
  }
  
  if (!localStorage.getItem("db_users")) {
    localStorage.setItem("db_users", JSON.stringify(MOCK_DB.users));
  }
  if (!localStorage.getItem("db_orders_v2")) { // Changed key for orders as well
    localStorage.setItem("db_orders_v2", JSON.stringify(MOCK_DB.orders));
  }
}

// Helper to simulate MongoDB CRUD
export const db = {
  products: {
    find: () => JSON.parse(localStorage.getItem("db_products_v7_inr") || "[]"), // Updated key
    findById: (id: string) => {
      const products = JSON.parse(localStorage.getItem("db_products_v7_inr") || "[]"); // Updated key
      return products.find((p: any) => p._id === id);
    },
    insertOne: (product: any) => {
      const products = JSON.parse(localStorage.getItem("db_products_v7_inr") || "[]"); // Updated key
      const newProduct = { ...product, _id: `prod_${Date.now()}` };
      products.push(newProduct);
      localStorage.setItem("db_products_v7_inr", JSON.stringify(products)); // Updated key
      return newProduct;
    },
    updateOne: (id: string, updates: any) => {
      const products = JSON.parse(localStorage.getItem("db_products_v7_inr") || "[]"); // Updated key
      const index = products.findIndex((p: any) => p._id === id);
      if (index !== -1) {
        products[index] = { ...products[index], ...updates };
        localStorage.setItem("db_products_v7_inr", JSON.stringify(products)); // Updated key
        return products[index];
      }
      return null;
    },
    deleteOne: (id: string) => {
      let products = JSON.parse(localStorage.getItem("db_products_v7_inr") || "[]"); // Updated key
      products = products.filter((p: any) => p._id !== id);
      localStorage.setItem("db_products_v7_inr", JSON.stringify(products)); // Updated key
      return true;
    },
  },
  orders: {
    find: () => JSON.parse(localStorage.getItem("db_orders_v2") || "[]"),
    insertOne: (order: any) => {
        const orders = JSON.parse(localStorage.getItem("db_orders_v2") || "[]");
        const newOrder = { ...order, _id: `ord_${Date.now()}`, date: new Date().toISOString() };
        orders.push(newOrder);
        localStorage.setItem("db_orders_v2", JSON.stringify(orders));
        return newOrder;
    }
  },
  users: {
      findOne: (email: string) => {
          const users = JSON.parse(localStorage.getItem("db_users") || "[]");
          return users.find((u: any) => u.email === email);
      }
  }
};