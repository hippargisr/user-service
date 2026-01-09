const router = require("express").Router();
const controller = require("../controllers/auth.controller");

router.post("/refresh-token", controller.refreshToken);

module.exports = router;
