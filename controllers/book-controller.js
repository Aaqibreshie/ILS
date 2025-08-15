const Book = require("../models/books");
const getAllBooks = async (req, res) => {
  try {
    const allBooks = await Book.find();
    if (allBooks?.length > 0) {
      res.status(200).json({
        success: true,
        message: "List of Books Fetched Successfully",
        data: allBooks,
      });
    } else {
      res.status(404).json({
        success: false,
        message: "No Books Found",
      });
    }
  } catch (error) {
    console.log(error);
    res.status(500).json({
      success: false,
      message: "Internal Server Error",
    });
  }
};
const getSingleBookByID = async (req, res) => {
  try {
    const bookID = req.params.id;
    const bookById = await Book.findById(bookID);
    if (!bookById) {
      res.status(404).json({
        success: false,
        message: "Book not found! Try a different ID",
      });
    } else {
      res.status(200).json({
        success: true,
        data: bookById,
      });
    }
  } catch (error) {
    console.log(error);
    res.status(500).json({
      success: false,
      message: "Internal Server Error",
    });
  }
};
const addNewBook = async (req, res) => {
  try {
    const newBookFormData = req.body;
    const newBook = await Book.create(newBookFormData);
    if (newBook) {
      res.status(201).json({
        success: true,
        message: "Book Added Successfully",
        data: newBook,
      });
    }
  } catch (error) {
    console.log(error);
    res.status(500).json({
      success: false,
      message: "Internal Server Error",
    });
  }
};
const updateBook = async (req, res) => {
  try {
    const bookUpdateData = req.body;
    const updateBookID = req.params.id;
    const updatedBook = await Book.findByIdAndUpdate(
      updateBookID,
      bookUpdateData,
      {
        new: true,
      }
    );
    if (!updateBook) {
      res.status(404).json({
        success: false,
        message: "Book not found! Try a different ID",
      });
    } else {
      res.status(200).json({
        success: true,
        message: "Book Updated Successfully",
        data: updatedBook,
      });
    }
  } catch (error) {
    console.log(error);
    res.status(500).json({
      success: false,
      message: "Internal Server Error",
    });
  }
};
const deleteBook = async (req, res) => {
  try {
    const deleteBookId = req.params.id;
    const bookToDelete = await Book.findByIdAndDelete(deleteBookId);
    if (!bookToDelete) {
      res.status(404).json({
        success: false,
        message: "Book not found! Try a different ID",
      });
    } else {
      res.status(200).json({
        success: true,
        message: "Book Deleted Successfully",
        data: bookToDelete,
      });
    }
  } catch (error) {
    console.log(error);
    res.status(500).json({
      success: false,
      message: "Internal Server Error",
    });
  }
};

module.exports = {
  getAllBooks,
  getSingleBookByID,
  addNewBook,
  updateBook,
  deleteBook,
};
