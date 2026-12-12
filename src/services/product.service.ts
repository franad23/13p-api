import { randomInt } from "node:crypto";
import { CreateProduct, Product } from "../types/products";


let products: Product[] = [
    {
        id: 1,
        name: "Notebook Lenovo IdeaPad",
        price: 899999,
        description: "Notebook de 15 pulgadas con 16 GB de RAM y SSD de 512 GB.",
        stock: 8,
    },
    {
        id: 2,
        name: "Mouse inalámbrico Logitech",
        price: 24999,
        description: "Mouse ergonómico inalámbrico con conexión USB.",
        stock: 25,
    },
    {
        id: 3,
        name: "Teclado mecánico Redragon",
        price: 74999,
        description: "Teclado mecánico con iluminación RGB y switches intercambiables.",
        stock: 14,
    },
    {
        id: 4,
        name: "Monitor Samsung 24 pulgadas",
        price: 229999,
        description: "Monitor Full HD con panel IPS y frecuencia de actualización de 75 Hz.",
        stock: 10,
    },
    {
        id: 5,
        name: "Auriculares HyperX Cloud",
        price: 109999,
        description: "Auriculares gamer con micrófono desmontable y sonido envolvente.",
        stock: 18,
    },
    {
        id: 6,
        name: "Webcam Logitech C920",
        price: 129999,
        description: "Cámara web Full HD con enfoque automático y micrófono estéreo.",
        stock: 7,
    },
    {
        id: 7,
        name: "Disco SSD Kingston 1 TB",
        price: 119999,
        description: "Unidad de estado sólido SATA de 1 TB para computadoras y notebooks.",
        stock: 20,
    },
    {
        id: 8,
        name: "Parlante Bluetooth JBL",
        price: 89999,
        description: "Parlante portátil resistente al agua con hasta 12 horas de batería.",
        stock: 16,
    },
    {
        id: 9,
        name: "Impresora Epson EcoTank",
        price: 349999,
        description: "Impresora multifunción con sistema continuo de tinta y conexión Wi-Fi.",
        stock: 5,
    },
    {
        id: 10,
        name: "Memoria USB SanDisk 128 GB",
        price: 19999,
        description: "Unidad flash USB 3.0 de alta velocidad con 128 GB de capacidad.",
        stock: 30,
    },
];


const productServices = {
    list: (): Product[] => {
        return products
    },

    findById: (id: number): Product | null => {
        const productFound = products.find(product => product.id === id);
        if (!productFound) {
            return null;
        };
        return productFound;
    },

    remove: (id: number) => {
        const newArr = products.filter(product => product.id !== id);
        products = newArr;
    },

    create: (product: CreateProduct) => {
        let id: number;

        do {
            id = randomInt(1, 1_000_000);
        } while (products.some(product => product.id === id));

        products.push({
            id,
            ...product
        });
    },

    update: (id: number, product: Partial<CreateProduct>): Product | null => {
        const productIndex = products.findIndex(product => product.id === id);

        if (productIndex === -1) {
            return null;
        }

        products[productIndex] = {
            ...products[productIndex],
            ...product,
            id
        };

        return products[productIndex];
    }
}

export {
    productServices
}

