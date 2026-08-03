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

router.post("/merchants", async (req, res) => {
  try {
    const merchants = await prisma.merchant.createMany({
      data: req.body,
    });
    res.status(201).json({
      success: true,
      message: "Merchants created successfully",
      data: merchants,
    });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

router.get("/merchants", async (req, res) => {
  try {
    const merchants = await prisma.merchant.findMany();
    res.status(200).json({
      success: true,
      data: merchants,
    });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

router.get("/merchants/:id", async (req, res) => {
  const id = parseInt(req.params.id);
  try {
    const merchant = await prisma.merchant.findUnique({ where: { id } });
    res.status(200).json({ success: true, data: merchant });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

router.get("/selected-field/merchants/:id", async (req, res) => {
  const id = parseInt(req.params.id);
  try {
    const merchant = await prisma.merchant.findUnique({
      where: { id },
      select: {
        name: true,
      },
    });

    res.status(200).json({ success: true, data: merchant });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

export default router;
