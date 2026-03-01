import 'dotenv/config';
import express from 'express';
import { myconnection } from './Database/dbConnection.js';
import { postRoutes } from './Modules/Post/post.routes.js';

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());

myconnection;
app.use(postRoutes);

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
