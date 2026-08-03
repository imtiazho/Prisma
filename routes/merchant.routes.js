import express from "express";
import prisma from "../db/prisma.js";

const router = express.Router();

// Create a new merchant
router.post("/merchant", async (req, res) => {
  try {
    const { name, contact } = req.body;
    const merchant = await prisma.merchant.create({ data: { name, contact } });
    res.status(201).json({
      success: true,
      message: "Merchant created successfully",
      data: merchant,
    });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});



export default router;
