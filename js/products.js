// Base de datos de productos
const products = [
    {
        id: 1,
        name: "Samsung Galaxy S21",
        brand: "Samsung",
        price: 679,
        originalPrice: 799,
        image: "img/placeholder-phone.svg",
        description: "El Samsung Galaxy S21 cuenta con una pantalla Dynamic AMOLED 2X de 6.2 pulgadas, procesador Exynos 2100, 8GB de RAM y 128GB de almacenamiento.",
        specs: {
            screen: "6.2\" Dynamic AMOLED 2X, 120Hz",
            processor: "Exynos 2100 / Snapdragon 888",
            ram: "8GB",
            storage: "128GB/256GB",
            camera: "Triple cámara 12MP + 12MP + 64MP",
            battery: "4000 mAh",
            os: "Android 11"
        },
        inStock: true,
        discount: 15
    },
    {
        id: 2,
        name: "iPhone 13",
        brand: "Apple",
        price: 719,
        originalPrice: 899,
        image: "img/placeholder-phone.svg",
        description: "El iPhone 13 cuenta con una pantalla Super Retina XDR de 6.1 pulgadas, chip A15 Bionic, 4GB de RAM y 128GB de almacenamiento.",
        specs: {
            screen: "6.1\" Super Retina XDR, 60Hz",
            processor: "A15 Bionic",
            ram: "4GB",
            storage: "128GB/256GB/512GB",
            camera: "Dual cámara 12MP + 12MP",
            battery: "3240 mAh",
            os: "iOS 15"
        },
        inStock: true,
        discount: 20
    },
    {
        id: 3,
        name: "Xiaomi 12",
        brand: "Xiaomi",
        price: 629,
        originalPrice: 699,
        image: "img/xiaomi-12.jpg",
        description: "El Xiaomi 12 cuenta con una pantalla AMOLED de 6.28 pulgadas, procesador Snapdragon 8 Gen 1, 8GB de RAM y 128GB de almacenamiento.",
        specs: {
            screen: "6.28\" AMOLED, 120Hz",
            processor: "Snapdragon 8 Gen 1",
            ram: "8GB/12GB",
            storage: "128GB/256GB",
            camera: "Triple cámara 50MP + 13MP + 5MP",
            battery: "4500 mAh",
            os: "MIUI 13 basado en Android 12"
        },
        inStock: true,
        discount: 10
    },
    {
        id: 4,
        name: "Google Pixel 6",
        brand: "Google",
        price: 599,
        originalPrice: 699,
        image: "img/pixel-6.jpg",
        description: "El Google Pixel 6 cuenta con una pantalla AMOLED de 6.4 pulgadas, procesador Google Tensor, 8GB de RAM y 128GB de almacenamiento.",
        specs: {
            screen: "6.4\" AMOLED, 90Hz",
            processor: "Google Tensor",
            ram: "8GB",
            storage: "128GB/256GB",
            camera: "Dual cámara 50MP + 12MP",
            battery: "4614 mAh",
            os: "Android 12"
        },
        inStock: true,
        discount: 15
    },
    {
        id: 5,
        name: "OnePlus 10 Pro",
        brand: "OnePlus",
        price: 799,
        originalPrice: 899,
        image: "img/oneplus-10-pro.jpg",
        description: "El OnePlus 10 Pro cuenta con una pantalla Fluid AMOLED de 6.7 pulgadas, procesador Snapdragon 8 Gen 1, 8GB de RAM y 128GB de almacenamiento.",
        specs: {
            screen: "6.7\" Fluid AMOLED, 120Hz",
            processor: "Snapdragon 8 Gen 1",
            ram: "8GB/12GB",
            storage: "128GB/256GB",
            camera: "Triple cámara 48MP + 50MP + 8MP",
            battery: "5000 mAh",
            os: "OxygenOS 12 basado en Android 12"
        },
        inStock: true,
        discount: 10
    },
    {
        id: 6,
        name: "Samsung Galaxy A53",
        brand: "Samsung",
        price: 349,
        originalPrice: 399,
        image: "img/samsung-a53.jpg",
        description: "El Samsung Galaxy A53 cuenta con una pantalla Super AMOLED de 6.5 pulgadas, procesador Exynos 1280, 6GB de RAM y 128GB de almacenamiento.",
        specs: {
            screen: "6.5\" Super AMOLED, 120Hz",
            processor: "Exynos 1280",
            ram: "6GB/8GB",
            storage: "128GB/256GB",
            camera: "Cuádruple cámara 64MP + 12MP + 5MP + 5MP",
            battery: "5000 mAh",
            os: "Android 12"
        },
        inStock: true,
        discount: 12
    },
    {
        id: 7,
        name: "iPhone SE (2022)",
        brand: "Apple",
        price: 429,
        originalPrice: 479,
        image: "img/iphone-se.jpg",
        description: "El iPhone SE (2022) cuenta con una pantalla Retina HD de 4.7 pulgadas, chip A15 Bionic, 4GB de RAM y 64GB de almacenamiento.",
        specs: {
            screen: "4.7\" Retina HD, 60Hz",
            processor: "A15 Bionic",
            ram: "4GB",
            storage: "64GB/128GB/256GB",
            camera: "Cámara única 12MP",
            battery: "2018 mAh",
            os: "iOS 15"
        },
        inStock: true,
        discount: 10
    },
    {
        id: 8,
        name: "Xiaomi Redmi Note 11",
        brand: "Xiaomi",
        price: 199,
        originalPrice: 249,
        image: "img/redmi-note-11.jpg",
        description: "El Xiaomi Redmi Note 11 cuenta con una pantalla AMOLED de 6.43 pulgadas, procesador Snapdragon 680, 4GB de RAM y 64GB de almacenamiento.",
        specs: {
            screen: "6.43\" AMOLED, 90Hz",
            processor: "Snapdragon 680",
            ram: "4GB/6GB",
            storage: "64GB/128GB",
            camera: "Cuádruple cámara 50MP + 8MP + 2MP + 2MP",
            battery: "5000 mAh",
            os: "MIUI 13 basado en Android 11"
        },
        inStock: true,
        discount: 20
    },
    {
        id: 9,
        name: "Motorola Edge 30",
        brand: "Motorola",
        price: 449,
        originalPrice: 499,
        image: "img/motorola-edge-30.jpg",
        description: "El Motorola Edge 30 cuenta con una pantalla OLED de 6.5 pulgadas, procesador Snapdragon 778G+, 8GB de RAM y 128GB de almacenamiento.",
        specs: {
            screen: "6.5\" OLED, 144Hz",
            processor: "Snapdragon 778G+",
            ram: "8GB",
            storage: "128GB/256GB",
            camera: "Triple cámara 50MP + 50MP + 2MP",
            battery: "4020 mAh",
            os: "Android 12"
        },
        inStock: true,
        discount: 10
    },
    {
        id: 10,
        name: "Huawei P50 Pro",
        brand: "Huawei",
        price: 899,
        originalPrice: 999,
        image: "img/huawei-p50-pro.jpg",
        description: "El Huawei P50 Pro cuenta con una pantalla OLED de 6.6 pulgadas, procesador Snapdragon 888, 8GB de RAM y 256GB de almacenamiento.",
        specs: {
            screen: "6.6\" OLED, 120Hz",
            processor: "Snapdragon 888",
            ram: "8GB/12GB",
            storage: "256GB/512GB",
            camera: "Cuádruple cámara 50MP + 40MP + 13MP + 64MP",
            battery: "4360 mAh",
            os: "HarmonyOS 2.0"
        },
        inStock: true,
        discount: 10
    },
    {
        id: 11,
        name: "Samsung Galaxy Z Flip 4",
        brand: "Samsung",
        price: 999,
        originalPrice: 1099,
        image: "img/samsung-z-flip-4.jpg",
        description: "El Samsung Galaxy Z Flip 4 cuenta con una pantalla plegable Dynamic AMOLED 2X de 6.7 pulgadas, procesador Snapdragon 8+ Gen 1, 8GB de RAM y 128GB de almacenamiento.",
        specs: {
            screen: "6.7\" Dynamic AMOLED 2X plegable, 120Hz",
            processor: "Snapdragon 8+ Gen 1",
            ram: "8GB",
            storage: "128GB/256GB/512GB",
            camera: "Dual cámara 12MP + 12MP",
            battery: "3700 mAh",
            os: "Android 12"
        },
        inStock: true,
        discount: 10
    },
    {
        id: 12,
        name: "iPhone 13 Mini",
        brand: "Apple",
        price: 599,
        originalPrice: 699,
        image: "img/iphone-13-mini.jpg",
        description: "El iPhone 13 Mini cuenta con una pantalla Super Retina XDR de 5.4 pulgadas, chip A15 Bionic, 4GB de RAM y 128GB de almacenamiento.",
        specs: {
            screen: "5.4\" Super Retina XDR, 60Hz",
            processor: "A15 Bionic",
            ram: "4GB",
            storage: "128GB/256GB/512GB",
            camera: "Dual cámara 12MP + 12MP",
            battery: "2438 mAh",
            os: "iOS 15"
        },
        inStock: true,
        discount: 15
    }
];