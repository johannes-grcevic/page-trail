import ReadingBook from '../components/ReadingBook';
import { useState, useEffect } from 'react';
import { getBooks } from "../api/page-trail-api";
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
                    {readingBooks.map((book) => (
                        <ReadingBook
                            key={book._id}
                            title={book.title}
                            author={book.author}
                            description={book.description}
                            image_url={book.image_url}
                        />
                    ))}
                </Grid>
            </Container>
            {/* End Book Card Grid */}
        </>
    );
}

export default ReadingPage;