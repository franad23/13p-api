import { Request, Response } from "express";
import { SellProduct } from "../types/order";
import { productsUseCases } from "../useCases/products.useCases";

const orderController = {
    create: (request: Request, response: Response) => {
        try {
            const productsToSell: SellProduct[] = request.body;

            productsUseCases.sellProduct(productsToSell);

            return response.status(201).json({
                message: "Orden creada correctamente"
            });
        } catch (error: unknown) {
            if (error instanceof Error) {
                if (error.message === "PRODUCT-NOT-EXIST") {
                    return response.status(404).json({
                        message: "El producto no existe"
                    });
                }

                if (error.message === "PRODUCT-OUT-OF-STOCK") {
                    return response.status(400).json({
                        message: "No hay stock suficiente"
                    });
                }
            }

            return response.status(500).json({
                message: "Error interno del servidor"
            });
        }
    }
};

export {
    orderController
};
