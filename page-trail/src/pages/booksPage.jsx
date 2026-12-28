import Book from '../components/Book';
import AddBookForm from '../components/Form';
import { useState, useEffect } from 'react';
import { getBooks, addBook, deleteBook, updateBook } from "../api/page-trail-api";
import Grid from '@mui/material/Grid';
import Container from '@mui/material/Container';

function BooksPage() {

    const [bookState, setBookState] = useState({ books: [] });

    useEffect(() => {
        getBooks().then(books => {
            setBookState({ books: books });
        });
    }, []);

    const [formState, setFormState] = useState({
        title: "",
        author: "",
        description: "",
        image_url: ""
    });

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

    const formChangeHandler = (event) => {
        let form = { ...formState };

        switch (event.target.name) {
            case "title":
                form.title = event.target.value;
                break;
            case "author":
                form.author = event.target.value;
                break;
            case "description":
                form.description = event.target.value;
                break;
            case "image_url":
                form.image_url = event.target.value;
                break;
            default:
                form = formState;
        }
        setFormState(form);
    }

    const formSubmitHandler = async (event) => {
        event.preventDefault();
        const books = bookState.books ? [...bookState.books] : [];
        const form = { ...formState };
        const newBook = await addBook(form);
        books.push(newBook);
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
                            reading={book.reading}
                            markRead={() => markReadHandler(index)}
                            deleteBook={() => deleteHandler(index)}
                            toggleReading={() => readingHandler(index)}
                        />
                    ))}
                </Grid>
            </Container>
            {/* End Book Card Grid */}

            {/* Footer - Add Book Form */}
            <Container
                component="footer"
                sx={{
                    borderTop: (theme) => `1px solid ${theme.palette.divider}`,
                    my: 6,
                    py: 6,
                }}
            >
                <Grid container sx={{
                    justifyContent: "center"
                }}>
                    <AddBookForm
                        submit={formSubmitHandler}
                        change={formChangeHandler}
                    />
                </Grid>
            </Container>
            {/* End Footer */}

        </>
    );
}

export default BooksPage;