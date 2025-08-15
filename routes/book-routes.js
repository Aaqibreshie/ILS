const express = require("express");
const {
  getAllBooks,
  getSingleBookByID,
  addNewBook,
  updateBook,
  deleteBook,
} = require("../controllers/book-controller");
// Create Express router
const router = express.Router();
// All the routes related to books
router.get("/get", getAllBooks);
router.get("/get/:id", getSingleBookByID);
router.post("/add", addNewBook);
router.put("/update/:id", updateBook);
router.delete("/delete/:id", deleteBook);

module.exports = router;
