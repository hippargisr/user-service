const router = require("express").Router();
const controller = require("../controllers/user.controller");
const authMiddleware = require("../middlewares/auth.middleware");

router.get("/admin", authMiddleware(["admin"]), controller.adminOnly);

router.post("/register", controller.register);
router.post("/login", controller.login);

router.get(
	"/profile",
	authMiddleware(["user", "admin"]),
	controller.getProfile
);

module.exports = router;
