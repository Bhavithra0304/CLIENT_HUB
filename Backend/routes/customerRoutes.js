const express = require("express");
const router = express.Router();
const Customer = require("../models/Customer");

router.post("/", async (req, res) => {
  const customer = await Customer.create(req.body);
  res.json(customer);
});

router.get("/", async (req, res) => {
  const customers = await Customer.find();
  res.json(customers);
});

router.put("/:id", async (req, res) => {
  const updated = await Customer.findOneAndUpdate(
    // id: req.params.id ,
    req.params.id,
    req.body,
    { new: true }
  );
  res.json(updated);
});

router.delete("/:id", async (req, res) => {
  await Customer.findOneAndDelete({ id: req.params.id });
  res.json({ message: "Deleted" });
});


module.exports = router;
