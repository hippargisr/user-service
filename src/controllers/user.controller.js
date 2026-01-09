const userService = require("../services/user.service");
const jwt = require("jsonwebtoken");
const bcrypt = require("bcrypt");
const { generateAccessToken, generateRefreshToken } = require("../utils/token");

const register = async (req, res) => {
	const user = await userService.createUser(req.body);
	res.status(201).json({ message: "User created", user });
};

const login = async (req, res) => {
	const user = await userService.findUserByEmail(req.body.email);
	if (!user) return res.status(401).json({ message: "Invalid credentials" });

	const isMatch = await bcrypt.compare(req.body.password, user.password);
	if (!isMatch)
		return res.status(401).json({ message: "Invalid credentials" });

	const accessToken = generateAccessToken(user);
	const refreshToken = generateRefreshToken(user);

	user.refreshToken = refreshToken;
	await user.save();

	res.json({ accessToken, refreshToken });
};

const adminOnly = (req, res) => {
	res.json({
		message: "Admin access granted",
		user: req.user,
	});
};

const getProfile = async (req, res) => {
	try {
		const user = await userService
			.findUserById(req.user.id)
			.select("-password -refreshToken");

		if (!user) return res.status(404).json({ message: "User not found" });

		res.json(user);
	} catch (error) {
		console.log(JSON.stringify(error));
		res.status(500).json({ message: "Failed to fetch profile" });
	}
};

module.exports = { register, login, adminOnly, getProfile };
