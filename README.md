# travelWiki
After traversing to the 'backend' folder, run 'npm install'.
# 🏔️ travelWiki – Nepal Sanctuary

A Wikipedia-style travel guide to Nepal. Explore curated destinations and festivals, create an account, and share ratings and reviews with other travelers. This was my **first college project, designed and built entirely on my own**.

[🔗 Live Demo](https://travelwiki.onrender.com/) · [🎥 Demo Video](https://youtu.be/T9a80tcRP4U?si=PE7TtNaZsxrurXaE)


> **Try it:** sign up with any username, or log in with the demo account `[Test]` / `[123456]`.

---

## ✨ Features

- 🗺️ **Curated destinations**: 14+ sanctuaries, national parks, heritage sites and lakes (Sagarmatha, Pokhara, Lumbini, Bardia, Rara Lake and more), each with a description, directions link and reviews
- 🔎 **Province-based explorer**: pick a province and a destination from the home page
- 🎉 **Festival calendar**: cultural pages for Maghi Parva, Dhurheri (Holi), Atwari Parva, Dashain & Tihar, Indra Jatra and more
- 🔐 **User authentication**: sign up with username, email and password, then sign in to contribute
- ⭐ **Rating and review system**: logged-in users can rate a place from 1 to 5 and write a comment
- ✏️ **Update your review**: one review per user per place, which can be edited later
- 📊 **Average rating**: each destination shows its live average score and review count
- 💾 **Persistent storage**: users and reviews are stored in MongoDB Atlas

## 🛠 Tech Stack

| Layer    | Technology                  |
|----------|-----------------------------|
| Frontend | HTML, CSS, JavaScript       |
| Backend  | Node.js, Express.js         |
| Database | MongoDB Atlas               |
| Auth     | [bcrypt + JWT / sessions]   |
| Hosting  | [Render] |

## 📸 Screenshots

### Home
![Home](assets/home.png)

### Destinations
![Places](assets/places.png)

### Festivals & Culture
![Festivals](assets/festivals.png)

### Authentication

| Sign Up | Sign In |
|---------|---------|
| ![Sign up](assets/signup.png) | ![Login](assets/login.png) |

### Ratings & Reviews
![Reviews](assets/reviews.png)

## 🏗 How It Works

The frontend sends requests to a REST API built with Express. The API handles authentication and reads and writes users and reviews in MongoDB Atlas.

```
Browser (HTML/CSS/JS)  ⇄  Express REST API  ⇄  MongoDB Atlas
```

## 🔌 API Overview

| Method | Endpoint             | Description                   |
|--------|----------------------|-------------------------------|
| POST   | `/backend/index.js`  | Create a new account          |
| POST   | `/backend/index.js`  | Sign in                       |
| GET    | `/backend/index.js`  | Get reviews for a destination |
| POST   | `/backend/index.js`  | Submit or update a review     |

> ✏️ Replace these with your actual routes if you intend to change the working tree.

## 🚀 Getting Started

### Prerequisites
- Node.js 18+
- A free [MongoDB Atlas](https://www.mongodb.com/atlas) cluster

### Installation

```bash
git https://github.com/JustAaryan/travelWiki.git
cd travelwiki
npm install
```

Create a `.env` file in the project root (see `.env.example`):

```env
PORT=3000
MONGO_URI=your_mongodb_atlas_connection_string ## Should hide the value and use alternative key instead.
JWT_SECRET=your_secret_key
```

Start the server:

```bash
npm start
```

Open `http://localhost:3000` in your browser.

## 🧠 Challenges & What I Learned

- Built my **first full-stack application** from scratch, connecting a frontend, a REST API and a cloud database.
- Implemented **user authentication** and restricted reviewing to logged-in users.
- Designed the review data model so each user has one review per destination that they can update.
- Deployed the project and learned to manage **environment variables** and secrets.

## 🔮 Future Improvements

- Search Implementation
- Image uploads with reviews
- Delete your own reviews
- Admin panel to add and manage destinations
- Migrate the frontend to React or Three.js

## 👤 Author

**JustAaryan**
[LinkedIn]([LINKEDIN_URL]) · [Email](mailto:aryan981396@gmail.com) · [Portfolio]([PORTFOLIO_URL])
