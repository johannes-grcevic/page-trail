export const getBooks = async () => {
    const response = await fetch(
        `http://localhost:8080/api/books`, {
        headers: {
            'Authorization': window.localStorage.getItem('token')
        }
    }
    )
    return response.json();
};

export const addBook = async (data) => {
    const res = await fetch(
        `http://localhost:8080/api/books`,
        {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': window.localStorage.getItem('token')
            },
            body: JSON.stringify(data)
        }
    )
    return res.json();
};

export const deleteBook = async (id) => {
    const res = fetch(
        `http://localhost:8080/api/books/${id}`,
        {
            method: 'DELETE',
            headers: {
                'Authorization': window.localStorage.getItem('token')
            }
        }
    )
    return res;
};

export const updateBook = async (data) => {
    const res = await fetch(
        `http://localhost:8080/api/books/${data._id}`,
        {
            method: 'PUT',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': window.localStorage.getItem('token')
            },
            body: JSON.stringify(data)
        }
    )
    return res.json();
};

export const login = async (username, password) => {
    const response = await fetch('http://localhost:8080/api/users', {
        headers: {
            'Content-Type': 'application/json'
        },
        method: 'post',
        body: JSON.stringify({ username: username, password: password })
    });
    return response.json();
};

export const signup = async (username, password) => {
    const response = await fetch('http://localhost:8080/api/users?action=register', {
        headers: {
            'Content-Type': 'application/json'
        },
        method: 'post',
        body: JSON.stringify({ username: username, password: password })
    });

    return response.json();
};