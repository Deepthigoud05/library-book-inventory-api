const validateBook = (req, res, next) => {

    const { title, author } = req.body;

    const errors = {};

    if (!title || title.trim() === "") {
        errors.title = "Title is required";
    }

    if (!author || author.trim() === "") {
        errors.author = "Author is required";
    }

    if (Object.keys(errors).length > 0) {
        return res.status(400).json({
            success: false,
            errors
        });
    }

    next();
};

module.exports = validateBook;