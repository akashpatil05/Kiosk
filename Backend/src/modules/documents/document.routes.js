const router = require("express").Router();
const controller = require("./document.controller");

router.post("/upload", controller.uploadDocument);
router.get("/", controller.getUserDocuments);

module.exports = router;
