import mongoose from 'mongoose';
import { postModel } from '../../Database/Models/post.model.js';

export const getAllPosts = async (req, res) => {
  try {
    const posts = await postModel.find();
    res.json({ message: 'Done', count: posts.length, posts });
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
};

export const getPostById = async (req, res) => {
  try {
    const { id } = req.params;
    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({ message: 'Invalid post ID' });
    }
    const post = await postModel.findById(id);
    if (!post) {
      return res.status(404).json({ message: 'Post not found' });
    }
    res.json({ message: 'Done', post });
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
};

export const createPost = async (req, res) => {
  try {
    const { title, content, author } = req.body;
    const post = await postModel.create({ title, content, author });
    res.status(201).json({ message: 'Post created', post });
  } catch (err) {
    if (err.name === 'ValidationError') {
      return res.status(400).json({ message: 'Validation error', errors: err.errors });
    }
    res.status(500).json({ message: 'Server error', error: err.message });
  }
};

export const updatePost = async (req, res) => {
  try {
    const { id } = req.params;
    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({ message: 'Invalid post ID' });
    }
    const post = await postModel.findByIdAndUpdate(
      id,
      { $set: req.body },
      { new: true, runValidators: true }
    );
    if (!post) {
      return res.status(404).json({ message: 'Post not found' });
    }
    res.json({ message: 'Post updated', post });
  } catch (err) {
    if (err.name === 'ValidationError') {
      return res.status(400).json({ message: 'Validation error', errors: err.errors });
    }
    res.status(500).json({ message: 'Server error', error: err.message });
  }
};

export const deletePost = async (req, res) => {
  try {
    const { id } = req.params;
    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({ message: 'Invalid post ID' });
    }
    const post = await postModel.findByIdAndDelete(id);
    if (!post) {
      return res.status(404).json({ message: 'Post not found' });
    }
    res.json({ message: 'Post deleted', post });
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
};
