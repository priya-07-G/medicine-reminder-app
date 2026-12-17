const express = require("express");
const Dose = require("../models/Dose");
const auth = require("../middleware/auth");

const router = express.Router();
router.use(auth);

// GET /api/reports?from=YYYY-MM-DD&to=YYYY-MM-DD&status=Taken
router.get("/", async (req, res) => {
  try {
    const { from, to, status } = req.query;
    const filter = { user: req.userId };

    if (from || to) filter.date = {};
    if (from) filter.date.$gte = new Date(`${from}T00:00:00.000Z`);
    if (to) filter.date.$lt = new Date(new Date(`${to}T00:00:00.000Z`).getTime() + 86400000);
    if (status) filter.status = status;

    const doses = await Dose.find(filter).sort({ date: -1, time: 1 });
    res.json(doses);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;