import mongoose from "mongoose";

const userType = ["Customer", "Seller"];

const UserSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    trim: true,
  },

  email: {
    type: String,
    required: true,
    unique: true,
    trim: true,
    match: [/^\S+@\S+\.\S+$/, "Please use a valid email address"],
  },

  password: {
    type: String,
    required: true,
    // validate: {
    //   validator: function (value) {
    //     // check length between 8 and 12
    //     if (value.length < 8 || value.length > 12) {
    //       return false;
    //     }

    //     // check if password contains special character
    //     const specialCharPattern = /[!@#$%^&*(),.?":{}|<>]/;
    //     return specialCharPattern.test(value);
    //   },
    //   message:
    //     "Password must be 8-12 characters long and contain at least one special character",
    // },
  },

  typeOfUser: {
    type: String,
    enum: userType,
    required: true,
  },
});

export default UserSchema;
