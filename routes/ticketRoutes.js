const express = require("express");
const Ticket = require("../models/Ticket");
const isLoggedIn = require("../middleware/authMiddleware");

const router = express.Router();

router.get("/dashboard", isLoggedIn, (req, res) => {
  res.render("dashboard");
});

router.get("/tickets/new", isLoggedIn, (req, res) => {
  res.render("create-ticket");
});

router.post("/tickets/new", isLoggedIn, async (req, res) => {
  try {
    const { title, description, category } = req.body;

    await Ticket.create({
      title,
      description,
      category,
      createdBy: req.session.user.id,
    });

    res.redirect("/my-tickets");
  } catch (error) {
    console.log(error);
    res.send("Error creating ticket.");
  }
});

router.get("/my-tickets", isLoggedIn, async (req, res) => {
  try {
    const tickets = await Ticket.find({ createdBy: req.session.user.id }).sort({
      createdAt: -1,
    });

    res.render("my-tickets", { tickets });
  } catch (error) {
    console.log(error);
    res.send("Error loading tickets.");
  }
});

router.get("/tickets/:id", isLoggedIn, async (req, res) => {
  try {
    const ticket = await Ticket.findById(req.params.id).populate("createdBy");

    if (!ticket) {
      return res.send("Ticket not found.");
    }

    const isOwner = ticket.createdBy._id.toString() === req.session.user.id;
    const isAdmin = req.session.user.role === "admin";

    if (!isOwner && !isAdmin) {
      return res.send("You do not have permission to view this ticket.");
    }

    res.render("ticket-details", { ticket });
  } catch (error) {
    console.log(error);
    res.send("Error loading ticket details.");
  }
});

module.exports = router;