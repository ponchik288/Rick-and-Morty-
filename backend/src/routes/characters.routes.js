const express = require("express");
const {
  listCharacters,
  characterDetails,
} = require("../controllers/characters.controller");
const { requireAuth } = require("../middleware/auth.middleware");

const router = express.Router();

router.get("/", requireAuth, listCharacters);
router.get("/:id", requireAuth, characterDetails);

module.exports = router;
