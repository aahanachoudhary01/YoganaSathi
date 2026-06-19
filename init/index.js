const mongoose = require("mongoose");
const Scheme = require("../models/schema");
const initData = require("./data");

const MONGO_URL = "mongodb://127.0.0.1:27017/yoganaSathi";

main()
    .then(async () => {
        console.log("Connected to DB");
        await initDB();
    })
    .catch((err) => {
        console.log(err);
    });

async function main() {
    await mongoose.connect(MONGO_URL);
}

async function initDB() {
    await Scheme.deleteMany({});
    await Scheme.insertMany(initData.data);

    console.log("Data was initialized");
};