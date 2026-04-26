import { json, Router, urlencoded } from "express";
import { attachManagerToRequest } from "../middlewares/products.middlewares.js";
import { uploader } from "../utils.js";
import { productModel } from "../models/productModel.js";
const router = Router();

// router.use(attachManagerToRequest);

router.get("/", async (req, res) => {
    try {
        const products = await productModel.find({});
        // const products = await req.pruductManager.getProducts();
        res.status(200).send(products);
    } catch (error) {
        next(error)
    }
});

router.delete("/:id", async (req, res) => {
    try {
        const deletedProduct = await productModel.findByIdAndDelete(req.params.id);
        // const product = await req.pruductManager.deleteProductById(req.params.id);
        res.status(200).send(deletedProduct);
    } catch (error) {
        next(error)
    }
});

router.use(json(), urlencoded({ extended: true }));

router.post("/",
    uploader.array("thumbnails"),
    async (req, res, next) => {
        console.log(req.file)
        try {
            if (req.file) req.body.thumbnails = [req.file.path];
            const product = await productModel.create(req.body);
            // const product = await req.pruductManager.createProduct(req.body);
            res.status(200).send(product);
        } catch (error) {
            console.log(error)
            next(error)
        }
    });

router.put("/:id", async (req, res, next) => {
    try {
        const updatedProduct = await productModel.findByIdAndUpdate(req.params.id, req.body, { new: true });
        // const product = await req.pruductManager.updateProductById(req.params.id, req.body);
        res.status(200).send(updatedProduct);
    } catch (error) {
        next(error)
    }
});

export default router;