import Book from '../components/Book';
import AddBookForm from '../components/Form';
import { useState, useEffect } from 'react';
import { getTasks, addTask, deleteTask, updateTask } from "../api/page-trail-api";
import Grid from '@mui/material/Grid';
import Container from '@mui/material/Container';

function BooksPage() {

    const [bookState, setBookState] = useState({ books: [] });

    useEffect(() => {
        getTasks().then(books => {
            setBookState({ books: books });
        });
    }, []);

    const [formState, setFormState] = useState({
        title: "",
        author: "",
        description: "",
    });

    //console.log(formState);

    const doneHandler = (bookIndex) => {
        const books = [...bookState.books];
        books[bookIndex].done = !books[bookIndex].done;
        updateTask(books[bookIndex]);
        setBookState({ books });
    }

    const deleteHandler = (bookIndex) => {
        const books = [...bookState.books];
        const id = books[bookIndex]._id;
        books.splice(bookIndex, 1);
        deleteTask(id);
        setBookState({ books });
    }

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
            default:
                form = formState;
        }
        setFormState(form);
    }

    const formSubmitHandler = async (event) => {
        event.preventDefault();
        const books = bookState.books ? [...bookState.books] : [];
        const form = { ...formState };
        const newBook = await addTask(form);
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
                            read={book.read}
                            markRead={() => doneHandler(index)}
                            deleteBook={() => deleteHandler(index)}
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