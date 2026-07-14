import ingestPDF from "../ingest/ingest.js";

const uploadController = async (req, res) => {
    try {
        if (!req.file) {
            return res.status(400).json({
                success: true,
                message: "No PDF uploaded",
            })
        }

        await ingestPDF(req.file.path);

        res.status(200).json({

            success: true,
            message: "PDF uploaded and indexed successfully",
        })
    } catch (error) {
        res.error(error);
        
        res.status(500).json({
            success: false,
            message: "Failed to process PDF",
        })
    }
}

export default uploadController;