const mongoose = require('mongoose');

const connectToMongo = async () => {
    await mongoose.connect(process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/inotebook');
    console.log("Connected to Mongo Successfully");
}

module.exports = connectToMongo;
