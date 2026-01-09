const User = require("../models/user.model");
const bcrypt = require("bcrypt");

exports.createUser = async (data) => {
  const hashedPassword = await bcrypt.hash(data.password, 10);
  return User.create({ ...data, password: hashedPassword });
};

exports.findUserByEmail = (email) => {
  return User.findOne({ email });
};

exports.findUserById = (id) => {
  return User.findOne({ _id: id });
};
