const express = require("express");
const mongoose = require("mongoose");

const app = express();
app.use(express.json());

// ====== DB CONNECT ======
mongoose.connect("mongodb://127.0.0.1:27017/library_db");



// ====== CATEGORY SCHEMA ======
const categorySchema = new mongoose.Schema({
  name: String,
  section: String
});

const Category = mongoose.model("Category", categorySchema);



// ====== BOOK SCHEMA ======
const bookSchema = new mongoose.Schema({
  title: String,
  author: String,
  isbn: String,
  categoryId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Category"
  }
});

const Book = mongoose.model("Book", bookSchema);



// ================= CATEGORY ROUTES =================

// CREATE CATEGORY
app.post("/api/categories", async (req, res) => {
  try {
    const category = new Category(req.body);
    await category.save();
    res.json(category);
  } catch (err) {
    res.json({ message: "Error creating category" });
  }
});

// GET ALL CATEGORIES
app.get("/api/categories", async (req, res) => {
  const categories = await Category.find();
  res.json(categories);
});

// UPDATE CATEGORY
app.put("/api/categories/:id", async (req, res) => {
  try {
    await Category.findByIdAndUpdate(req.params.id, req.body);
    res.json({ message: "Category updated" });
  } catch (err) {
    res.json({ message: "Error updating category" });
  }
});

// DELETE CATEGORY
app.delete("/api/categories/:id", async (req, res) => {
  try {
    await Category.findByIdAndDelete(req.params.id);
    res.json({ message: "Category deleted" });
  } catch (err) {
    res.json({ message: "Error deleting category" });
  }
});



// ================= BOOK ROUTES =================

// CREATE BOOK
app.post("/api/books", async (req, res) => {
  try {
    const book = new Book(req.body);
    await book.save();
    res.json(book);
  } catch (err) {
    res.json({ message: "Error creating book" });
  }
});

// GET ALL BOOKS (WITH CATEGORY INFO)
app.get("/api/books", async (req, res) => {
  try {
    const books = await Book.find().populate("categoryId");
    res.json(books);
  } catch (err) {
    res.json({ message: "Error fetching books" });
  }
});

// UPDATE BOOK
app.put("/api/books/:id", async (req, res) => {
  try {
    await Book.findByIdAndUpdate(req.params.id, req.body);
    res.json({ message: "Book updated" });
  } catch (err) {
    res.json({ message: "Error updating book" });
  }
});

// DELETE BOOK
app.delete("/api/books/:id", async (req, res) => {
  try {
    await Book.findByIdAndDelete(req.params.id);
    res.json({ message: "Book deleted" });
  } catch (err) {
    res.json({ message: "Error deleting book" });
  }
});



// ====== START SERVER ======
app.listen(3000, () => {
  console.log("Server running on port 3000");
});