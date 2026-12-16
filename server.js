const express = require("express");
const path = require("path");
const app = express();

// Middleware for JSON requests
app.use(express.json());

// Request logging middleware
app.use((req, res, next) => {
    console.log(req.method, req.url);
    next();
});

// Serve front-end files
app.use(express.static(path.join(__dirname, "public")));

// Environment variable
const greeting = process.env.GREETING || "Hello from my dashboard!";

// GET greeting
app.get("/api/message", (req, res) => {
    res.json({ message: greeting });
});

// Store posts in an array
const posts = [
    {
        id: 1,
        title: "Welcome to Via's dashboard",
        body: "This post is loaded from my Express API."
    },
    {
        id: 2,
        title: "Cloud Deployment",
        body: "Learning how to deploy applications using Render."
    },
    {
        id: 3,
        title: "Personal Goals",
        body: "Stay organized and complete daily tasks."
    }
];

// GET all posts
app.get("/api/items", (req, res) => {
    res.json({ posts: posts });
});

// POST a new item
app.post("/api/items", (req, res) => {
    const { title, body } = req.body;

    if (!title || !body) {
        return res.status(400).json({
            error: "Title and description are required."
        });
    }

    const newPost = {
        id: posts.length + 1,
        title: title,
        body: body
    };

    posts.push(newPost);

    res.status(201).json(newPost);
});

// Start server
const PORT = process.env.PORT || 3000;

app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server is running on port ${PORT}`);
});