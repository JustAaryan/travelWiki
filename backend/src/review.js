const mongoose = require("mongoose");

const MONGODB_URI = process.env.MONGODB_URI || "mongodb://127.0.0.1:27017/Login";

if (mongoose.connection.readyState === 0) {
    mongoose.connect(MONGODB_URI, { serverSelectionTimeoutMS: 4000 })
        .then(() => {
            console.log("MongoDB connected");
        })
        .catch((error) => {
            console.error("MongoDB connection failed:", error.message);
        });
}

const reviewSchema = new mongoose.Schema({
    username: {
        type: String,
        required: true,
        trim: true,
        maxlength: 50
    },
    rating: {
        type: Number,
        required: true,
        min: 1,
        max: 5
    },
    comment: {
        type: String,
        required: true,
        trim: true,
        maxlength: 1000
    }
}, { timestamps: true });

const collectionNames = [
    "snps", "ktps", "jnks", "birts", "pts", "bdss", "poks",
    "acs", "rls", "lums", "krs", "bnps", "knps", "swrs"
];

const ALLOWED_COLLECTIONS = new Set(collectionNames);
const ReviewModels = Object.create(null);

collectionNames.forEach((collectionName) => {
    ReviewModels[collectionName] =
        mongoose.models[collectionName] || mongoose.model(collectionName, reviewSchema);
});

function getReviewModel(collectionName) {
    if (typeof collectionName !== "string" || !ALLOWED_COLLECTIONS.has(collectionName)) {
        return null;
    }
    return ReviewModels[collectionName];
}

module.exports = ReviewModels;
module.exports.ALLOWED_COLLECTIONS = ALLOWED_COLLECTIONS;
module.exports.getReviewModel = getReviewModel;
