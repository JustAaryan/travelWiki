# travelWiki
After traversing to the 'backend' folder, run 'npm install'.
# 🏔️ travelWiki – Nepal Sanctuary

A Wikipedia-style travel guide to Nepal. Explore curated destinations and festivals, create an account, and share ratings and reviews with other travelers. This was my **first college project, designed and built entirely on my own**.

[🔗 Live Demo]([travelwiki.onrender.com]) · [🎥 Demo Video]([https://youtu.be/T9a80tcRP4U?si=PE7TtNaZsxrurXaE])

## 🐳 Run with Docker

**Prerequisites:** [Docker](https://www.docker.com/get-started) installed and running.

### Option 1: Docker Compose (from source)

```bash
docker pull justaaryan/travelwiki:latest

docker compose up --build
```
**The docker image downloads node dependencies required for the application and mongodb image and both the application and database are present in same private network**


Then open **http://localhost:7000** in your browser.

To stop the app, press `Ctrl + C`, or run:

```bash
docker compose down
```
For the live demo version:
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
| POST   | `/api/auth/register` | Create a new account          |
| POST   | `/api/auth/login`    | Sign in                       |
| GET    | `/api/reviews/:id`   | Get reviews for a destination |
| POST   | `/api/reviews`       | Submit or update a review     |

> ✏️ Replace these with your actual routes.

## 🚀 Getting Started

### Prerequisites
- Node.js 18+
- A free [MongoDB Atlas](https://www.mongodb.com/atlas) cluster

### Installation

```bash
git clone https://github.com/[username]/[repo-name].git
cd [repo-name]
npm install
```

Create a `.env` file in the project root (see `.env.example`):

```env
PORT=3000
MONGO_URI=your_mongodb_atlas_connection_string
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

- Search and filter destinations
- Image uploads with reviews
- Delete your own reviews
- Admin panel to add and manage destinations
- Migrate the frontend to React

## 👤 Author

**[Your Name]**
[LinkedIn]([LINKEDIN_URL]) · [Email](mailto:[EMAIL]) · [Portfolio]([PORTFOLIO_URL])
