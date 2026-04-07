import express from "express";
import { __dirname } from "./utils.js";
import { engine } from "express-handlebars";
import productsRouter from "./routes/products.routes.js";
import cartsRouter from "./routes/carts.routes.js";
import viewsRouter from "./routes/views.routes.js";

const app = express();

app.use(express.static(__dirname + "/public"));

app.set("view engine", "handlebars");
app.engine("handlebars", engine(
    {
        partialsDir: __dirname + "/views/partials",
        helpers: {
            isStock: (stock) => stock > 0
        }
    }
));
app.set("views", __dirname + "/views");

app.use("/api/products", productsRouter);
app.use("/api/carts", cartsRouter);
app.use("/", viewsRouter);

app.use((err, req, res, next) => {
    res.status(500).json({ error: err.message });
});

app.listen(3000, () => {
    console.log("Server running on port 3000");
});