import express from "express"
import path from "path"
import { fileURLToPath } from "url"
import { ENDPOINTS } from "./routes/endpoints.js"
import { createComment, deleteComment, getAllComments, getCommentById, updateComment } from "./controllers/comments.controller.js"

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();

app.use(express.json());

app.get(ENDPOINTS.HOME, (req, res) => {
    const home = path.join(__dirname, "index.html");
    res.sendFile(home);
});

app.get(ENDPOINTS.COMMENTS.GET_ALL, getAllComments);
app.post(ENDPOINTS.COMMENTS.CREATE, createComment);
app.get(ENDPOINTS.COMMENTS.GET_BY_ID, getCommentById);
app.put(ENDPOINTS.COMMENTS.UPDATE, updateComment);
app.delete(ENDPOINTS.COMMENTS.DELETE, deleteComment);

export default app;