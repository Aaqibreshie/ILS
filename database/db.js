const mongoose = require("mongoose");
const connectToDB = async () => {
  try {
    await mongoose.connect(
      "mongodb+srv://aaqibreshie:123@cluster0.d96mxwz.mongodb.net/"
    );
    console.log("Connected to MongoDB");
  } catch (error) {
    console.log("Mongodb Connection Failed", error);
    process.exit(1);
  }
};

module.exports = connectToDB;
