const books = require("../data/books");
const sanitize = require("../middleware/sanitize");
const analytics = require("../utils/analytics");

// GET all books
exports.getBooks = (req, res, next) => {
    try {
        if (books.length === 0) {
            return res.status(200).json({
                success: true,
                message: "No data found",
                data: []
            });
        }

        res.status(200).json({
            success: true,
            data: books
        });

    } catch (error) {
        next(error);
    }
};

// GET single book
exports.getBook = (req, res, next) => {
    try {
        const id = Number(req.params.id);

        const book = books.find(book => book.id === id);

        if (!book) {
            return res.status(404).json({
                success: false,
                message: "Book not found"
            });
        }

        res.status(200).json({
            success: true,
            data: book
        });

    } catch (error) {
        next(error);
    }
};

// ADD book
exports.addBook = (req, res, next) => {
    try {
        const { title, author } = req.body;

        const newBook = {
            id: Date.now(),
            title: sanitize(title),
            author: sanitize(author)
        };

        books.push(newBook);

        analytics();

        res.status(201).json({
            success: true,
            message: "Book added successfully",
            data: newBook
        });

    } catch (error) {
        next(error);
    }
};

// UPDATE book
exports.updateBook = (req, res, next) => {
    try {
        const id = Number(req.params.id);

        const book = books.find(book => book.id === id);

        if (!book) {
            return res.status(404).json({
                success: false,
                message: "Book not found"
            });
        }

        book.title = sanitize(req.body.title);
        book.author = sanitize(req.body.author);

        analytics();

        res.status(200).json({
            success: true,
            message: "Book updated successfully",
            data: book
        });

    } catch (error) {
        next(error);
    }
};

// DELETE book
exports.deleteBook = (req, res, next) => {
    try {
        const id = Number(req.params.id);

        const index = books.findIndex(book => book.id === id);

        if (index === -1) {
            return res.status(404).json({
                success: false,
                message: "Book not found"
            });
        }

        books.splice(index, 1);

        analytics();

        res.status(200).json({
            success: true,
            message: "Book deleted successfully"
        });

    } catch (error) {
        next(error);
    }
};