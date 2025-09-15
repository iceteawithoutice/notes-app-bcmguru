const express = require("express");
const {
  createNote,
  getAllNotes,
  getSingleNoteDetails,
  updateNote,
  deleteNote,
} = require("../controllers/noteController.js");

const router = express.Router();

router.route("/notes").get(getAllNotes).post(createNote);
router
  .route("/notes/:id")
  .get(getSingleNoteDetails)
  .put(updateNote)
  .delete(deleteNote);

module.exports = router;
