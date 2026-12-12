interface Product {
    id: number;
    name: string;
    price: number;
    description: string;
    stock: number;
}

interface CreateProduct {
    name: string;
    price: number;
    description: string;
    stock: number;
} 

export {
    Product,
    CreateProduct
}
