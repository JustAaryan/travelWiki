const crypto = require("crypto");
const mongoose = require("mongoose");

const MONGODB_URI = process.env.MONGODB_URI || "mongodb+srv://aryan9813961:hzTd5WieuSjUfjiU@cluster0.u9ptne7.mongodb.net/";

if (mongoose.connection.readyState === 0) {
    mongoose.connect(MONGODB_URI, { serverSelectionTimeoutMS: 4000 })
        .then(() => {
            console.log("MongoDB connected");
        })
        .catch((error) => {
            console.error("MongoDB connection failed:", error.message);
        });
}

const LoginSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true,
        unique: true,
        trim: true,
        minlength: 2,
        maxlength: 50
    },
    email: {
        type: String,
        required: true,
        unique: true,
        trim: true,
        lowercase: true,
        maxlength: 120
    },
    password: {
        type: String,
        required: true
    },
    gender: {
        type: String,
        enum: ["male", "female", "other"],
        required: true
    }
}, { timestamps: true });

function hashPassword(password) {
    return new Promise((resolve, reject) => {
        const salt = crypto.randomBytes(16).toString("hex");
        crypto.scrypt(password, salt, 64, (err, derivedKey) => {
            if (err) return reject(err);
            resolve(`${salt}:${derivedKey.toString("hex")}`);
        });
    });
}

function verifyPassword(password, storedValue) {
    return new Promise((resolve, reject) => {
        if (typeof storedValue !== "string" || !storedValue.includes(":")) {
            return resolve(false);
        }
        const [salt, expectedHex] = storedValue.split(":");
        if (!salt || !expectedHex) {
            return resolve(false);
        }
        crypto.scrypt(password, salt, 64, (err, derivedKey) => {
            if (err) return reject(err);
            const expectedBuf = Buffer.from(expectedHex, "hex");
            if (expectedBuf.length !== derivedKey.length) {
                return resolve(false);
            }
            resolve(crypto.timingSafeEqual(expectedBuf, derivedKey));
        });
    });
}

const collection = mongoose.models.Logininfo || mongoose.model("Logininfo", LoginSchema);

module.exports = collection;
module.exports.hashPassword = hashPassword;
module.exports.verifyPassword = verifyPassword;
