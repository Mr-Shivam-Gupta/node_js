const mongoose = require("mongoose");
const userSchema = mongoose.Schema({
  firstName: {
    type: String,
    required: [true, "first name is required"],
    min: [3, "minimum 3 latter required"],
  },
  lastName: {
    type: String,
  },
  emailId: {
    type: String,
  },
  password: {
    type: String,
  },
  gender: {
    type: String,
  },
  age: {
    type: Number,
  },
});
const UserModel = mongoose.model("user", userSchema);
module.exports = UserModel;
