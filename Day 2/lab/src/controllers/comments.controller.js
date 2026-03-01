import path from "path"
import fs from "fs";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const COMMENTS_FILE = path.join(__dirname, '../data/comments.json');

const loadComments = () => {
    const data = fs.readFileSync(COMMENTS_FILE, 'utf-8');
    return JSON.parse(data);
}

const saveComments = (comments) => {
    fs.writeFileSync(COMMENTS_FILE, JSON.stringify(comments, null, 2));
}

const findCommentOrFail = (id, res) => {
    const comments = loadComments();
    const index = comments.findIndex(c => c.id === parseInt(id));

    if (index === -1) {
        res.status(404).json({ error: "Comment not found" });
        return null;
    }

    return { comments, index };
};


export const getAllComments = (req, res) => {
    const comments = loadComments();
    res.status(200).json(comments);
}

export const createComment = (req, res) => {
    const { title, content } = req.body;

    if (!title) {
        return res.status(400).json({ error: "Title is required" });
    }
    if (!content) {
        return res.status(400).json({ error: "Content is required" });
    }

    const comments = loadComments();
    const newComment = { id: comments.length + 1, title, content };
    comments.push(newComment);
    saveComments(comments);
    res.status(201).json(newComment);
}

export const getCommentById = (req, res) => {
    const { id } = req.params;
    const { comments, index } = findCommentOrFail(id, res);

    if (!comments) return;
    res.status(200).json(comments[index]);
}

export const updateComment = (req, res) => {
    const { id } = req.params;
    const { title, content } = req.body;
    const { comments, index } = findCommentOrFail(id, res);

    if (!comments) return;
    if (title) comments[index].title = title;
    if (content) comments[index].content = content;
    saveComments(comments);
    res.status(200).json(comments[index]);
}

export const deleteComment = (req, res) => {
    const { id } = req.params;
    const { comments, index } = findCommentOrFail(id, res);
    
    if (!comments) return;
    comments.splice(index, 1);
    saveComments(comments);
    res.status(204).send();
}