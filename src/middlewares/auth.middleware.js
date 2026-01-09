const jwt = require("jsonwebtoken");

const authMiddleware =
	(roles = []) =>
	(req, res, next) => {
		const token = req.headers.authorization?.split(" ")[1];
		const decoded = jwt.verify(token, process.env.JWT_SECRET);

		if (!roles.includes(decoded.role))
			return res.status(403).json({ message: "Forbidden" });

		req.user = decoded;
		next();
	};
module.exports = authMiddleware;
