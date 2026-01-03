const connectDB = require("./config/db");
const Book = require("./models/bookModel");
const ops = require("./operations/bookOperations");

const runApp = async () => {
  await connectDB();
  await Book.deleteMany();

  await ops.insertBooks();

  console.log("All Books:", await ops.getAllBooks());
  console.log("Science Books:", await ops.getBooksByCategory("Science"));
  console.log("Books after 2015:", await ops.getBooksAfter2015());

  const books = await ops.getAllBooks();

  await ops.updateCopies(books[0]._id, -1);
  await ops.updateCategory(books[1]._id, "Education");
  await ops.deleteBookIfZero(books[6]._id);

  process.exit();
};

runApp();
