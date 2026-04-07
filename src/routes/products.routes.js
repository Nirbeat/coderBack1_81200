import { json, Router, urlencoded } from "express";
import { attachManagerToRequest } from "../middlewares/products.middlewares.js";
import { uploader } from "../utils.js";

const router = Router();

router.use(attachManagerToRequest);

router.get("/", async (req, res) => {
    try {
        const products = await req.pruductManager.getProducts();
        res.status(200).send(products);
    } catch (error) {
        next(error)
    }
});

router.delete("/:id", async (req, res) => {
    try {
        const product = await req.pruductManager.deleteProductById(req.params.id);
        res.status(200).send(product);
    } catch (error) {
        next(error)
    }
});

router.use(json(), urlencoded({ extended: true }));

router.post("/",
    uploader.array("thumbnails"),
    async (req, res) => {
        console.log(req.file)
        try {
            req.body.thumbnails = [req.file.path];
            const product = await req.pruductManager.createProduct(req.body);
            res.status(200).send(product);
        } catch (error) {
            next(error)
        }
    });

router.put("/:id", async (req, res) => {
    try {
        const product = await req.pruductManager.updateProductById(req.params.id, req.body);
        res.status(200).send(product);
    } catch (error) {
        next(error)
    }
});

export default router;