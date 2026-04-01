import { json, Router, urlencoded } from "express";
import { attachManagerToRequest } from "../middlewares/carts.middlewares.js";
const router = Router();

router.use(attachManagerToRequest);

router.get("/", async (req, res) => {
    try {
        const carts = await req.CartManager.getCarts();
        res.status(200).send(carts);
    } catch (error) {
        next(error)
    }
});

router.use(json(), urlencoded({ extended: true }));

router.post("/", async (req, res) => {
    try {
        const cart = await req.CartManager.createCart();
        res.status(200).send(cart);
    } catch (error) {
        next(error)
    }
});

export default router;