import express from 'express';
import prisma from '../db/prisma.js';

const router = express.Router();

router.post('/posts', async (req, res) => {
  try {
    const { title, contact } = req.body;

    const newPost = await prisma.post.create({
      data: {
        title,
        contact,
      },
    });

    res.status(201).json({
      success: true,
      message: 'Post created successfully',
      data: newPost,
    });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

router.get('/posts', async (req, res) => {
  try {
    const posts = await prisma.post.findMany();

    res.status(200).json({
      success: true,
      data: posts,
    });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

export default router;