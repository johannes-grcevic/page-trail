import Book from '../components/Book';
import { useState, useEffect } from 'react';
import { getBooks, deleteBook, updateBook } from "../api/page-trail-api";
import Grid from '@mui/material/Grid';
import Container from '@mui/material/Container';

function ReadingPage() {

    const [bookState, setBookState] = useState({ books: [] });
    const readingBooks = bookState.books.filter(book => book.reading);

    useEffect(() => {
        getBooks().then(books => {
            setBookState({ books: books });
        });
    }, []);

    const markReadHandler = (bookIndex) => {
        const books = [...bookState.books];
        books[bookIndex].read = !books[bookIndex].read;
        updateBook(books[bookIndex]);
        setBookState({ books });
    }

    const deleteHandler = (bookIndex) => {
        const books = [...bookState.books];
        const id = books[bookIndex]._id;
        books.splice(bookIndex, 1);
        deleteBook(id);
        setBookState({ books });
    }

    const readingHandler = async (bookIndex) => {
        const book = bookState.books[bookIndex];
        const updatedBook = { ...book, reading: !book.reading };
        await updateBook(updatedBook);

        // Update the state with the modified book
        setBookState(index => ({
            ...index,
            books: index.books.map(book =>
                book._id === updatedBook._id ? updatedBook : book
            )
        }));
    };

    return (
        <>
            {/* Book Card Grid */}
            <Container maxWidth="md" component="main">
                <Grid
                    container
                    spacing={5}
                    sx={{
                        justifyContent: "center"
                    }}
                >
                    {readingBooks.map((book, index) => (
                        <Book
                            key={book._id}
                            title={book.title}
                            author={book.author}
                            description={book.description}
                            image_url={book.image_url}
                            read={book.read}
                            reading={book.reading}
                            markRead={() => markReadHandler(index)}
                            deleteBook={() => deleteHandler(index)}
                            toggleReading={() => readingHandler(index)}
                        />
                    ))}
                </Grid>
            </Container>
            {/* End Book Card Grid */}
        </>
    );
}

export default ReadingPage;