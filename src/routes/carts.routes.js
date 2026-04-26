import { json, Router, urlencoded } from "express";
import { cartModel } from "../models/cartModel.js";
import { productModel } from "../models/productModel.js";
import { attachManagerToRequest } from "../middlewares/carts.middlewares.js";
const router = Router();

// router.use(attachManagerToRequest);

router.get("/", async (req, res, next) => {
    try {
        const carts = await req.cartManager.getCarts();
        res.status(200).send(carts);
    } catch (error) {
        next(error)
    }
});

router.get("/:cid", async (req, res, next) => {
    try {
        const cart = await cartModel.findById(req.params.cid).populate("products.product");
        res.json(cart);
    } catch (error) {
        next(error);
    }
})

router.use(json(), urlencoded({ extended: true }));

router.post("/", async (req, res, next) => {
    try {
        const cart = await cartModel.create({});
        // const cart = await req.cartManager.createCart();
        res.status(200).send(cart);
    } catch (error) {
        next(error)
    }
});

router.post("/:cid/product/:pid", async (req, res, next) => {
    try {
        const cart = await cartModel.findById(req.params.cid);
        if (cart == null) throw new Error("el carrito no existe");
        const requiredProduct = await productModel.findById(req.params.pid);
        if (requiredProduct == null) throw new Error("el product no existe");
        cart.products.push({ product: requiredProduct._id });
        cart.save();
        res.status(201).json(cart);
    } catch (error) {
        console.log(error);
        next(error);
    }
})

export default router;