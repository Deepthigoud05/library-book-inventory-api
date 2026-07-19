function sanitize(input) {
    if (typeof input !== "string") return input;

    return input.replace(/[<>]/g, "");
}

module.exports = sanitize;