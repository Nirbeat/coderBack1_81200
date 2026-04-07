import { Router } from "express";
import ProductManager from "../dao/ProductManager.js";

const router = Router();

router.get("/", (req, res) => {
    res.render("index.handlebars", {
        comision: 81200,
        title: "Home",
        style: "/css/main.css"
    });
});

router.get("/products", async (req, res) => {
    const products = await ProductManager.getProducts();
    res.render("products.handlebars", {
        title: "Tienda",
        style: "/css/main.css",
        products
    });
});

router.get("/add-product", (req, res) => {
    res.render("product-form.handlebars", {
        title: "Agregar producto",
        style: "/css/main.css"
    });
});

export default router;