import Express from "express";
import { orderController } from "./controllers/order.controller";
import { orderServices } from "./services/order.service";
import { productServices } from "./services/product.service";
import { userControllers } from "./controllers/user.controller";
import { userServices } from "./services/users.service";
import { connectDB } from "./config/connectDB";

const app = Express();
app.use(Express.json());

app.post("/products", orderController.create)

app.get("/products", (_request, response) => {
    return response.json(productServices.list());
});

app.get("/orders", (_request, response) => {
    return response.json(orderServices.list());
});
app.post("/user/register", userControllers.create);
app.get("/user", async (_req, response) => {
    response.json(await userServices.list())
})

connectDB()
app.listen(3000, () => {
    console.log('Server levantado')
})
