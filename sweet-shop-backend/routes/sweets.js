const express = require("express");
const Sweet = require("../models/Sweet");
const auth = require("../middleware/auth");

const router = express.Router();

router.post("/", auth, async (req, res) => {
  const sweet = new Sweet(req.body);
  await sweet.save();
  res.json(sweet);
});

router.get("/", async (req, res) => {
  const sweets = await Sweet.find();
  res.json(sweets);
});

router.post("/:id/purchase", auth, async (req, res) => {
  const sweet = await Sweet.findById(req.params.id);
  if (sweet.quantity === 0)
    return res.status(400).json({ msg: "Out of stock" });

  sweet.quantity -= 1;
  await sweet.save();
  res.json(sweet);
});

module.exports = router;
