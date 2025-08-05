class Expresserr extends Error {
    constructor(statuscode = 500, message = "Something went wrong!") {
        super(message);
        this.statuscode = statuscode;
        this.message = message;
    }
}

module.exports = Expresserr;