const http = require('http');
const fs = require('fs');
const path = require('path');

const DATA_FILE = path.join(__dirname, 'posts.json');

const loadPosts = () => {
    if (!fs.existsSync(DATA_FILE)) return [];
    return JSON.parse(fs.readFileSync(DATA_FILE, 'utf8'));
};

const savePosts = (posts) => {
    fs.writeFileSync(DATA_FILE, JSON.stringify(posts, null, 2));
};

const server = http.createServer((req, res) => {
    const { url, method } = req;

    if (method === 'GET' && url === '/posts') {
        const posts = loadPosts();
        res.writeHead(200, { 'Content-Type': 'application/json' });
        return res.end(JSON.stringify(posts));
    }

    if (method === 'GET' && url.startsWith('/posts/')) {
        const id = url.split('/')[2];
        const posts = loadPosts();
        const post = posts.find(p => p.id == id);

        if (!post) {
            res.writeHead(404, { 'Content-Type': 'application/json' });
            return res.end(JSON.stringify({ error: 'Post not found' }));
        }

        res.writeHead(200, { 'Content-Type': 'application/json' });
        return res.end(JSON.stringify(post));
    }

    if (method === 'POST' && url === '/posts') {
        let body = '';

        req.on('data', chunk => body += chunk.toString());

        req.on('end', () => {
            const { title, content } = JSON.parse(body);

            if (!title || !content) {
                res.writeHead(400, { 'Content-Type': 'application/json' });
                return res.end(JSON.stringify({ error: 'Invalid data' }));
            }

            const posts = loadPosts();
            const newPost = {
                id: Date.now(),
                title,
                content,
                createdAt: new Date(),
                updatedAt: new Date()
            };

            posts.push(newPost);
            savePosts(posts);

            res.writeHead(201, { 'Content-Type': 'application/json' });
            res.end(JSON.stringify(newPost));
        });
        return;
    }

    if (method === 'PUT' && url.startsWith('/posts/')) {
        const id = url.split('/')[2];
        let body = '';

        req.on('data', chunk => body += chunk.toString());

        req.on('end', () => {
            const updates = JSON.parse(body);
            const posts = loadPosts();
            const index = posts.findIndex(p => p.id == id);

            if (index === -1) {
                res.writeHead(404, { 'Content-Type': 'application/json' });
                return res.end(JSON.stringify({ error: 'Post not found' }));
            }

            posts[index] = {
                ...posts[index],
                ...updates,
                updatedAt: new Date()
            };

            savePosts(posts);

            res.writeHead(200, { 'Content-Type': 'application/json' });
            res.end(JSON.stringify(posts[index]));
        });
        return;
    }

    if (method === 'DELETE' && url.startsWith('/posts/')) {
        const id = url.split('/')[2];
        const posts = loadPosts();
        const filtered = posts.filter(p => p.id != id);

        if (filtered.length === posts.length) {
            res.writeHead(404, { 'Content-Type': 'application/json' });
            return res.end(JSON.stringify({ error: 'Post not found' }));
        }

        savePosts(filtered);
        res.writeHead(200, { 'Content-Type': 'application/json' });
        return res.end(JSON.stringify({ message: 'Post deleted successfully' }));
    }

    res.writeHead(404, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify({ error: 'Not Found' }));
});

server.listen(3000, () => {
    console.log('Server is listening on port 3000');
});
