const express = require('express');
const mongoose = require('mongoose');
const router = express.Router();

// GET all tours
router.get('/tour', async (req, res) => {
  try {
    const collection = mongoose.connection.db.collection("tours");
    const data = await collection.find({}).toArray();
    res.json(data);
  } catch (err) {
    console.error("Error fetching data:", err);
    res.status(500).json({ error: "Internal Server Error" });
  }
});

// POST new tour
router.post("/tour", async (req, res) => {
  try {
    const collection = mongoose.connection.db.collection("tours");

    // ✅ Require tour_id
    if (!req.body.tour_id) {
      return res.status(400).json({ error: "tour_id is required for insert" });
    }

    const result = await collection.insertOne(req.body);

    res.status(201).json({
      message: "✅ Data inserted successfully",
      insertedId: result.insertedId,
    });
  } catch (err) {
    console.error("Error inserting data:", err);
    res.status(500).json({ error: "Internal Server Error" });
  }
});

// PUT update tour
router.put("/tour/:id", async (req, res) => {
  try {
    const collection = mongoose.connection.db.collection("tours");
    const id = req.params.id;

    const result = await collection.updateOne(
      { tour_id: parseInt(id) },
      { $set: req.body }
    );

    res.status(200).json({
      message: "✅ Data updated successfully",
      modifiedCount: result.modifiedCount,
    });
  } catch (err) {
    console.error("Error in updating data:", err);
    res.status(500).json({ error: "Internal Server Error" });
  }
});

// DELETE tour
router.delete("/tour/:id", async (req, res) => {
  try {
    const collection = mongoose.connection.db.collection("tours");
    const id = req.params.id;

    const result = await collection.deleteOne({ tour_id: parseInt(id) });

    if (result.deletedCount === 0) {
      return res.status(404).json({ message: "❌ Tour not found" });
    }

    res.status(200).json({
      message: "✅ Data deleted successfully",
      deletedCount: result.deletedCount,
    });
  } catch (err) {
    console.error("Error in deleting data:", err);
    res.status(500).json({ error: "Internal Server Error" });
  }
});

module.exports = router;
