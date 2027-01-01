
import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
    username: {
        type: String,
        required: [true, "Username is required"],
        unique: true
    },
    email: {
        type: String,
        required: [true, "Email is required"],
        unique: true
    },
    isVerified: {
        type: Boolean,
        default: false
    },
    isAdmin: {
        type: Boolean,
        default: false
    },
    forgotPasswordToken: {
        type: String,
        default: null
    },
    forgotPasswordTokenExpiry: {
        type: Date,
        default: null
    },
    isVerifiedToken: {
        type: String,
        default: null
    },
    verifiedTokenExpiry: {
        type: Date,
        default: null
    },
    password: {
        type: String,
        required: [true, "Password is required"]
    }
});

/** @type {mongoose.Model<any>} */
const User =
    mongoose.models.User ||
    mongoose.model("User", userSchema);

export default User;
