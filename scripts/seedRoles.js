const mongoose = require("mongoose");
require("dotenv").config();

const User = require("../src/models/user.model");

const seedRoles = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log("MongoDB Connected");

    await User.updateMany(
      { role: { $exists: false } },
      { $set: { role: "user" } }
    );

    await User.findOneAndUpdate(
      { email: "sluriyasachin@gmail.com" },
      { role: "admin" }
    );

    const users = await User.find().select("name email role").lean();
    console.table(users);

    process.exit();
  } catch (err) {
    console.log(err.message);
    process.exit(1);
  }
};

seedRoles();