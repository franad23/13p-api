import { randomInt } from "node:crypto";
import { Order, ProductItem } from "../types/order";

let orders: Order[] = [];

const orderServices = {
    list: (): Order[] => {
        return orders;
    },

    create: (items: ProductItem[], total: number) => {
        let id:number;
        
        do {
            id = randomInt(1, 1_000_000);
        } while (orders.some(order => order.id === id));
        orders.push({
            id,
            date: new Date(),
            items,
            total
        })
    }
}

export {
    orderServices
}
