import { orderServices } from "../services/order.service";
import { productServices } from "../services/product.service";
import { ProductItem, SellProduct } from "../types/order";

const productsUseCases = {
    sellProduct: (productsToSell: SellProduct[]) => {
        let items: ProductItem[] = [];
        let total: number = 0;
        productsToSell.map(product => {
            const productFound = productServices.findById(product.id);
            if (!productFound) {
                throw new Error('PRODUCT-NOT-EXIST');
            }
            if (productFound?.stock < product.quantity) {
                throw new Error('PRODUCT-OUT-OF-STOCK')
            }
            const subtotal = product.quantity * productFound.price; 
            const item: ProductItem = {
                product: productFound,
                quantity: product.quantity,
                subtotal,
                unitPrice: productFound.price
            }
            productServices.update(product.id, {
                stock: productFound.stock - product.quantity
            })
            items.push(item);
            total += subtotal;
        })
        orderServices.create(items, total);
    }
}

export {
    productsUseCases
}