const express = require("express");
const {
  registerUser,
  currentUser,
  loginUser,
  userProfile,
  userFavourite,
  appEvents,
} = require("../controllers/userController");
const { validateToken } = require("../util/middleware");

const router = express.Router();

router.use("/app-events", appEvents);
router.post("/register", registerUser);
router.post("/login", loginUser);
router.get("/profile", validateToken, userProfile);
router.get("/favourite", validateToken, userFavourite);
router.get("/current", validateToken, currentUser);

module.exports = router;
