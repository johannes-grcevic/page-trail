import express from 'express';
import Book from './bookModel';
import asyncHandler from 'express-async-handler';

const router = express.Router(); // eslint-disable-line

// Get a user's books
router.get('/', async (req, res) => {
    console.log(req.user);
    const books = await Book.find({ userId: `${req.user._id}` });
    res.status(200).json(books);
});

// Add a book
router.post('/', asyncHandler(async (req, res) => {
    const newBook = req.body;
    newBook.userId = req.user._id;
    const book = await Book(newBook).save();
    res.status(201).json(book);
}));

// Update a Book
router.put('/:id', async (req, res) => {
    if (req.body._id) delete req.body._id;
    const result = await Book.updateOne({
        _id: req.params.id,
    }, req.body);
    if (result.matchedCount) {
        res.status(200).json({ code: 200, msg: 'Book Updated Successfully' });
    } else {
        res.status(404).json({ code: 404, msg: 'Unable to find Book' });
    }
});

// Delete a Book
router.delete('/:id', async (req, res) => {
    const result = await Book.deleteOne({
        _id: req.params.id,
    });
    if (result.deletedCount) {
        res.status(204).json();
    } else {
        res.status(404).json({ code: 404, msg: 'Unable to find Book' });
    }
});

export default router;