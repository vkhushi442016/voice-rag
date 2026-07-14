import express from "express";
import upload from "../services/multer.js";
import uploadController from "../controllers/uploadController.js";

const router = express.Router();

router.post(
    "/",
    upload.single("pdf"),
    uploadController
);

export default router;