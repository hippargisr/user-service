const { generateAccessToken } = require("../utils/token");

exports.refreshToken = async (req, res) => {
	try {
		const { refreshToken } = req.body;
		if (!refreshToken)
			return res.status(401).json({ message: "Refresh token required" });

		const payload = jwt.verify(
			refreshToken,
			process.env.JWT_REFRESH_SECRET
		);
		const user = await User.findById(payload.id);

		if (!user || user.refreshToken !== refreshToken)
			return res.status(403).json({ message: "Invalid refresh token" });

		const newAccessToken = generateAccessToken(user);
		res.json({ accessToken: newAccessToken });
	} catch (error) {
		res.status(401).json({ message: "Refresh token expired or invalid" });
	}
};
