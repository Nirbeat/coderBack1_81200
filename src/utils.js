import { fileURLToPath } from "url";
import { dirname } from "path";
import multer from "multer";

const __filename = fileURLToPath(import.meta.url);
export const __dirname = dirname(__filename);


const storage = multer.diskStorage({
    destination: (req, file, cb) => {
        cb(null, __dirname + "/public/images");
    },
    filename: (req, file, cb) => {
        cb(null, file.originalname);
    },
    fileFilter: (req, file, cb) => {
        if (file.mimetype.startsWith("image/")) {
            cb(null, true);
        } else {
            cb(new Error("Tipo de archivo inválido"));
        }
    },
    limits: {
        fileSize: 1024 * 1024 * 5
    }
});

export const uploader = multer({ storage });