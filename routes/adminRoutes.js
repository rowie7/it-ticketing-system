const express = require("express");
const Ticket = require("../models/Ticket");
const isLoggedIn = require("../middleware/authMiddleware");
const isAdmin = require("../middleware/adminMiddleware");

const router = express.Router();

router.get("/admin", isLoggedIn, isAdmin, async (req, res) => {
  try {
    const tickets = await Ticket.find()
      .populate("createdBy")
      .sort({ createdAt: -1 });

    res.render("admin-dashboard", { tickets });
  } catch (error) {
    console.log(error);
    res.send("Error loading admin dashboard.");
  }
});

router.post("/admin/tickets/:id/update", isLoggedIn, isAdmin, async (req, res) => {
  try {
    const { status, priority, resolutionNote } = req.body;

    await Ticket.findByIdAndUpdate(req.params.id, {
      status,
      priority,
      resolutionNote,
    });

    res.redirect("/admin");
  } catch (error) {
    console.log(error);
    res.send("Error updating ticket.");
  }
});

module.exports = router;