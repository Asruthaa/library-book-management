const Book = require("../models/bookModel");

const insertBooks = async () => {
  await Book.insertMany([
    { title: "AI Basics", author: "John", category: "Technology", publishedYear: 2019, availableCopies: 5 },
    { title: "History of India", author: "Raj", category: "History", publishedYear: 2016, availableCopies: 3 },
    { title: "Physics 101", author: "Newton", category: "Science", publishedYear: 2014, availableCopies: 2 },
    { title: "Data Science", author: "Anna", category: "Technology", publishedYear: 2021, availableCopies: 6 },
    { title: "Chemistry", author: "Marie", category: "Science", publishedYear: 2018, availableCopies: 4 },
    { title: "Fiction World", author: "Alex", category: "Fiction", publishedYear: 2017, availableCopies: 1 },
    { title: "Old Book", author: "Unknown", category: "History", publishedYear: 2010, availableCopies: 0 }
  ]);
};

const getAllBooks = async () => Book.find();
const getBooksByCategory = async (cat) => Book.find({ category: cat });
const getBooksAfter2015 = async () =>
  Book.find({ publishedYear: { $gt: 2015 } });

const updateCopies = async (id, change) => {
  const book = await Book.findById(id);
  if (!book) throw new Error("Book not found");

  if (book.availableCopies + change < 0)
    throw new Error("Negative stock not allowed");

  book.availableCopies += change;
  await book.save();
};

const updateCategory = async (id, category) => {
  const book = await Book.findById(id);
  if (!book) throw new Error("Book not found");

  book.category = category;
  await book.save();
};

const deleteBookIfZero = async (id) => {
  const book = await Book.findById(id);
  if (!book) throw new Error("Book not found");

  if (book.availableCopies > 0)
    throw new Error("Cannot delete book with stock");

  await Book.findByIdAndDelete(id);
};

module.exports = {
  insertBooks,
  getAllBooks,
  getBooksByCategory,
  getBooksAfter2015,
  updateCopies,
  updateCategory,
  deleteBookIfZero
};
