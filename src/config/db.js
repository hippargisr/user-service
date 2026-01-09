const mongoose = require("mongoose");

const connectDB = async () => {
	try {
		await mongoose.connect(process.env.MONGO_URI);
		console.log("MongoDB connected");

		mongoose.connection.once("open", () => {
			console.log("Connected to MongoDB Atlas");
		});

		mongoose.connection.on("error", (err) => {
			console.error("MongoDB runtime error:", err);
		});
	} catch (error) {
		console.error("MongoDB connection failed", error.message);
		process.exit(1);
	}
};

module.exports = connectDB;
