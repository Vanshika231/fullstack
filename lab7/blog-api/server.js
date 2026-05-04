const express = require('express');
const bodyParser = require('body-parser');

const app = express();
const PORT = 5000;

app.use(bodyParser.json());

let posts = [];
let idCounter = 1;

app.get('/', (req, res) => {
    res.send("Blog API is running");
});

app.post('/posts', (req, res) => {
    const { title, content, author } = req.body;

    const newPost = {
        id: idCounter++,
        title,
        content,
        author,
        createdAt: new Date()
    };

    posts.push(newPost);
    res.status(201).json(newPost);
});

app.get('/posts', (req, res) => {
    res.json(posts);
});

app.get('/posts/:id', (req, res) => {
    const post = posts.find(p => p.id === parseInt(req.params.id));

    if (!post) {
        return res.status(404).json({ message: "Post not found" });
    }

    res.json(post);
});

app.put('/posts/:id', (req, res) => {
    const post = posts.find(p => p.id === parseInt(req.params.id));

    if (!post) {
        return res.status(404).json({ message: "Post not found" });
    }

    const { title, content, author } = req.body;

    if (title) post.title = title;
    if (content) post.content = content;
    if (author) post.author = author;

    res.json(post);
});

app.delete('/posts/:id', (req, res) => {
    const index = posts.findIndex(p => p.id === parseInt(req.params.id));

    if (index === -1) {
        return res.status(404).json({ message: "Post not found" });
    }

    const deletedPost = posts.splice(index, 1);
    res.json(deletedPost);
});

app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});