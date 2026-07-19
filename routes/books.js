const express = require("express");

const router = express.Router();

const validateBook = require("../middleware/validateBook");

const {
    getBooks,
    getBook,
    addBook,
    updateBook,
    deleteBook
} = require("../controllers/bookController");

router.get("/", getBooks);
router.get("/:id", getBook);
router.post("/", validateBook, addBook);
router.put("/:id", validateBook, updateBook);
router.delete("/:id", deleteBook);

module.exports = router;