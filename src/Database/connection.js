const mongoose = require('mongoose');
const connectString = process.env.MONGODB_URL;

 const connectDB = async () => {
    try {
        await mongoose.connect(connectString);
        console.log("DB Connection Successfull");
    } catch (err) {
        console.error("Error at DB Connection", err);
        process.exit(1)
    }
}

module.exports = connectDB;