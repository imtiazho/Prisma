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

// Create one more new merchant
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

// Get all merchants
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

// Get a merchant by ID
router.get("/merchants/:id", async (req, res) => {
  const id = parseInt(req.params.id);
  try {
    const merchant = await prisma.merchant.findUnique({ where: { id } });
    res.status(200).json({ success: true, data: merchant });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// Get a merchant by ID with selected fields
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

// Update a merchant by ID
router.patch("/merchants/:id", async (req, res) => {
  const id = parseInt(req.params.id);
  try {
    const updatedMerchant = await prisma.merchant.update({
      where: { id },
      data: req.body,
    });

    res.status(200).json({
      success: true,
      message: "Merchant updated successfully",
      data: updatedMerchant,
    });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// Update a merchant by ID with selected fields
router.patch("/selected-field/merchants/:id", async (req, res) => {
  const id = parseInt(req.params.id);
  try {
    const updatedMerchant = await prisma.merchant.update({
      where: { id },
      data: { name: req.body.name },
    });

    res.status(200).json({
      success: true,
      message: "Merchant updated successfully",
      data: updatedMerchant,
    });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// Update many merchants
router.patch("/update-many-merchants", async (req, res) => {
  try {
    const updateManyMerchants = await prisma.merchant.updateMany({
      // You can specify the conditions for selection of merchants to update here.
      data: {
        name: req.body.name,
      },
    });

    res.status(200).json({
      success: true,
      message: "Merchants updated successfully",
      data: updateManyMerchants,
    });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// Update many merchants by upsert
router.patch("/update-merchants-by-upsert/:id", async (req, res) => {
  try {
    const updateManyMerchants = await prisma.merchant.upsert({
      where: { id: parseInt(req.params.id) },
      update: {
        ...req.body,
      },
      create: {
        ...req.body,
      },
    });

    res.status(200).json({
      success: true,
      message: "Merchants updated successfully",
      data: updateManyMerchants,
    });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// Delete a merchant by ID
router.delete("/merchant/:id", async (req, res) => {
  const id = parseInt(req.params.id);
  try {
    await prisma.merchant.delete({ where: { id } });
    res
      .status(200)
      .json({ success: true, message: "Merchant deleted successfully" });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

router.delete("/merchants/:id", async (req, res) => {
  const id = parseInt(req.params.id);
  try {
    await prisma.merchant.deleteMany({ where: { id } }); // Use deleteMany to delete multiple merchants with the same ID
    res
      .status(200)
      .json({ success: true, message: "Merchant deleted successfully" });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// GET: /merchants/search?keyword=node&minId=1&maxId=10
router.get("/merchants-ad/search", async (req, res) => {
  const { keyword, minId, maxId } = req.query;

  try {
    const merchants = await prisma.merchant.findMany({
      where: {
        name: keyword
          ? {
              contains: keyword,
              mode: "insensitive", // Case-insensitive search
            }
          : undefined,
        id: {
          gte: minId ? parseInt(minId) : 1, // Greater than or equal
          lte: maxId ? parseInt(maxId) : 100, // Less than or equal
        },
      },
    });

    res.status(200).json({ success: true, data: merchants });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

export default router;
