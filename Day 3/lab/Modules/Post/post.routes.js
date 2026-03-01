import express from 'express';
import {
  getAllPosts,
  getPostById,
  createPost,
  updatePost,
  deletePost,
} from './post.controller.js';

export const postRoutes = express.Router();

postRoutes.get('/posts', getAllPosts);
postRoutes.get('/posts/:id', getPostById);
postRoutes.post('/posts', createPost);
postRoutes.put('/posts/:id', updatePost);
postRoutes.delete('/posts/:id', deletePost);
