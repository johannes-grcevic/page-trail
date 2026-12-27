import Book from '../components/Book';
import { useState, useEffect } from 'react';
import { getBooks, deleteBook, updateBook } from "../api/page-trail-api";
import Grid from '@mui/material/Grid';
import Container from '@mui/material/Container';

function ReadingPage() {

    const [bookState, setBookState] = useState({ books: [] });

    useEffect(() => {
        getBooks().then(books => {
            setBookState({ books: books });
        });
    }, []);

    const readHandler = (bookIndex) => {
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
                    {bookState.books.map((book, index) => (
                        <Book
                            key={book._id}
                            title={book.title}
                            author={book.author}
                            description={book.description}
                            image_url={book.image_url}
                            read={book.read}
                            markRead={() => readHandler(index)}
                            deleteBook={() => deleteHandler(index)}
                        />
                    ))}
                </Grid>
            </Container>
            {/* End Book Card Grid */}
        </>
    );
}

export default ReadingPage;