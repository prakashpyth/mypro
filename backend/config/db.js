const mongoose = require("mongoose");

async function connectDB() {

    try {

        await mongoose.connect(
            "mongodb://localhost:27017/mydemo"
        );

        console.log("MongoDB Connected Successfully");

    } catch (error) {

        console.log(error);

    }

}

module.exports = connectDB;