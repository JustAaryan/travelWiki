const crypto = require("crypto");
const express = require("express");
const session = require("express-session");
const mongoose = require("mongoose");
const path = require("path");

const collection = require("./src/mongodb");
const { hashPassword, verifyPassword } = require("./src/mongodb");
const { getReviewModel, ALLOWED_COLLECTIONS } = require("./src/review");
const { destinations, destinationsById, provinces } = require("./src/destinations");

const port = process.env.PORT || 7000;
const app = express();

app.disable("x-powered-by");
app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

// Basic security headers
app.use((req, res, next) => {
    res.setHeader("X-Content-Type-Options", "nosniff");
    res.setHeader("X-Frame-Options", "SAMEORIGIN");
    res.setHeader("Referrer-Policy", "strict-origin-when-cross-origin");
    next();
});

app.use(express.urlencoded({ extended: false }));
app.use(express.json());
app.use(express.static(path.join(__dirname, "public")));

const sessionSecret = process.env.SESSION_SECRET || crypto.randomBytes(32).toString("hex");
app.use(session({
    name: "travelwiki.sid",
    secret: sessionSecret,
    resave: false,
    saveUninitialized: false,
    cookie: {
        httpOnly: true,
        sameSite: "lax",
        maxAge: 24 * 60 * 60 * 1000
    }
}));

// Expose auth status and path to all EJS templates
app.use((req, res, next) => {
    req.session.loggedIn = Boolean(req.session.loggedIn);
    res.locals.user = req.session.loggedIn && req.session.name ? req.session.name : null;
    res.locals.currentPath = req.path;
    next();
});

function isDatabaseConnected() {
    return mongoose.connection.readyState === 1;
}

app.use("/", require("./routes"));

app.get("/wiki", (req, res) => {
    res.render("wiki", { provinces, destinations });
});

app.get(["/places", "/blog.ejs"], (req, res) => {
    const dp1 = typeof req.query.dp1 === "string" ? req.query.dp1.trim() : "";
    const dp2 = typeof req.query.dp2 === "string" ? req.query.dp2.trim() : "";
    res.render("blog", {
        dp1,
        dp2,
        destinations,
        provinces
    });
});

app.get(["/festivals", "/fesabout.ejs"], (req, res) => {
    res.render("fesabout");
});

app.get(["/about", "/socials.ejs"], (req, res) => {
    res.render("socials");
});

app.get(["/login", "/login.ejs"], (req, res) => {
    if (req.session.loggedIn) {
        return res.redirect("/wiki");
    }
    res.render("login", { error: null, registered: req.query.registered === "1" });
});

app.get(["/signup", "/signup.ejs"], (req, res) => {
    if (req.session.loggedIn) {
        return res.redirect("/wiki");
    }
    res.render("signup", { error: null });
});

app.post(["/signup", "/signup.ejs"], async (req, res) => {
    const rawName = typeof req.body.name === "string" ? req.body.name.trim() : "";
    const rawEmail = typeof req.body.email === "string" ? req.body.email.trim().toLowerCase() : "";
    const rawPassword = typeof req.body.password === "string" ? req.body.password : "";
    const rawGender = typeof req.body.gender === "string" ? req.body.gender.trim() : "";

    if (rawName.length < 2 || rawName.length > 50) {
        return res.status(400).render("signup", { error: "Username must be between 2 and 50 characters." });
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(rawEmail)) {
        return res.status(400).render("signup", { error: "Please enter a valid email address." });
    }
    if (rawPassword.length < 6) {
        return res.status(400).render("signup", { error: "Password must be at least 6 characters long." });
    }
    if (!["male", "female", "other"].includes(rawGender)) {
        return res.status(400).render("signup", { error: "Please select a gender option." });
    }
    if (!isDatabaseConnected()) {
        return res.status(503).render("signup", { error: "Database service is currently unavailable. Please try again shortly." });
    }

    try {
        const existingUser = await collection.findOne({
            $or: [{ name: rawName }, { email: rawEmail }]
        });
        if (existingUser) {
            return res.status(409).render("signup", {
                error: existingUser.email === rawEmail
                    ? "An account with this email already exists."
                    : "This username is already taken. Please choose another."
            });
        }

        const hashedPassword = await hashPassword(rawPassword);
        await collection.create({
            name: rawName,
            email: rawEmail,
            password: hashedPassword,
            gender: rawGender
        });

        req.session.regenerate((err) => {
            if (err) {
                console.error("Session regeneration failed:", err);
                return res.redirect("/login.ejs?registered=1");
            }
            req.session.loggedIn = true;
            req.session.name = rawName;
            res.redirect("/wiki");
        });
    } catch (error) {
        console.error("Error creating user:", error);
        res.status(500).render("signup", { error: "Unable to create account right now. Please try again." });
    }
});

app.post(["/login", "/login.ejs"], async (req, res) => {
    const rawName = typeof req.body.name === "string" ? req.body.name.trim() : "";
    const rawPassword = typeof req.body.password === "string" ? req.body.password : "";

    if (!rawName || !rawPassword) {
        return res.status(400).render("login", { error: "Please enter both username and password.", registered: false });
    }
    if (!isDatabaseConnected()) {
        return res.status(503).render("login", { error: "Database service is currently unavailable. Please try again shortly.", registered: false });
    }

    try {
        const userRecord = await collection.findOne({ name: rawName });
        if (!userRecord) {
            return res.status(401).render("login", { error: "Invalid username or password.", registered: false });
        }

        const isValid = await verifyPassword(rawPassword, userRecord.password);
        if (!isValid) {
            return res.status(401).render("login", { error: "Invalid username or password.", registered: false });
        }

        req.session.regenerate((err) => {
            if (err) {
                console.error("Session regeneration failed:", err);
                return res.status(500).render("login", { error: "Login failed due to a session error.", registered: false });
            }
            req.session.loggedIn = true;
            req.session.name = userRecord.name;
            res.redirect("/wiki");
        });
    } catch (error) {
        console.error("Login error:", error);
        res.status(500).render("login", { error: "Unable to sign in right now. Please try again.", registered: false });
    }
});

app.post("/logout", (req, res) => {
    req.session.destroy(() => {
        res.clearCookie("travelwiki.sid");
        res.redirect("/");
    });
});

app.post("/reviews", async (req, res) => {
    if (!req.session.loggedIn || typeof req.session.name !== "string" || !req.session.name.trim()) {
        return res.redirect("/login.ejs");
    }

    const collectionName = typeof req.body.collectionName === "string" ? req.body.collectionName.trim() : "";
    const ReviewModel = getReviewModel(collectionName);
    if (!ReviewModel) {
        return res.status(400).send("Invalid destination collection.");
    }

    const rating = Number(req.body.rating);
    const comment = typeof req.body.comment === "string" ? req.body.comment.trim() : "";

    if (!Number.isInteger(rating) || rating < 1 || rating > 5) {
        return res.status(400).send("Rating must be a whole number between 1 and 5.");
    }
    if (!comment || comment.length > 1000) {
        return res.status(400).send("Comment must be between 1 and 1000 characters.");
    }
    if (!isDatabaseConnected()) {
        return res.status(503).send("Database service is currently unavailable. Please try again shortly.");
    }

    const username = req.session.name;
    try {
        const existingReview = await ReviewModel.findOne({ username });
        if (existingReview) {
            existingReview.rating = rating;
            existingReview.comment = comment;
            await existingReview.save();
        } else {
            const review = new ReviewModel({ username, rating, comment });
            await review.save();
        }
        res.redirect(`/${collectionName}`);
    } catch (error) {
        console.error("Error saving review:", error);
        res.status(500).send("Error saving review");
    }
});

app.get("/:collectionName", async (req, res, next) => {
    const collectionName = req.params.collectionName;

    if (!ALLOWED_COLLECTIONS.has(collectionName)) {
        return next();
    }

    const place = destinationsById.get(collectionName) || {
        id: collectionName,
        name: collectionName.toUpperCase(),
        provinceLabel: "Nepal",
        category: "Destination",
        image: "/hero.jpg",
        summary: ""
    };

    if (!isDatabaseConnected()) {
        return res.render("reviews", {
            collectionName,
            place,
            reviews: [],
            avgRating: null,
            dbUnavailable: true
        });
    }

    try {
        const ReviewModel = getReviewModel(collectionName);
        const reviews = await ReviewModel.find().sort({ _id: -1 });
        const avgRating = reviews.length
            ? (reviews.reduce((sum, r) => sum + Number(r.rating || 0), 0) / reviews.length).toFixed(1)
            : null;
        res.render("reviews", {
            collectionName,
            place,
            reviews,
            avgRating,
            dbUnavailable: false
        });
    } catch (error) {
        console.error("Error fetching reviews:", error);
        res.status(500).send("Error fetching reviews");
    }
});

app.use((req, res) => {
    res.status(404).render("wiki", { provinces, destinations });
});

if (require.main === module) {
    app.listen(port, (err) => {
        if (err) {
            console.log(err);
        } else {
            console.log("Server Successfully running on port:", port);
        }
    });
}

module.exports = app;
