// importBooks.js
require("dotenv").config();
const mongoose = require("mongoose");
const Book = require("./models/Book");
const fs = require("fs");

async function importData() {
  try {
    // Connect to MongoDB
    await mongoose.connect(process.env.MONGO_URL);
    console.log("Connected to MongoDB");

    // Read JSON file
    const data = fs.readFileSync("db.json");
    const json = JSON.parse(data);

    // Map posts -> books (keep only the fields we care about)
    const books = json.posts.map((p) => ({
      title: p.title,
      author: p.author
      // year is optional; you can add it later if you want
    }));

    // Clear existing documents so we don't duplicate or keep the empty one
    await Book.deleteMany({});
    console.log("Existing books cleared");

    // Insert books
    const result = await Book.insertMany(books);

    console.log(`${result.length} books imported successfully!`);
  } catch (error) {
    console.error("Error importing books:", error);
  } finally {
    mongoose.connection.close();
  }
}

importData();
