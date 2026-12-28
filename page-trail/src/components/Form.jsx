import Box from '@mui/material/Box';
import TextField from '@mui/material/TextField';
import Button from '@mui/material/Button';

const AddBookForm = (props) => {

  return (
    <Box
      component="form"
      sx={{
        '& .MuiOutlinedInput-root': { m: 1, width: '20em', borderRadius: '5px' },
      }}
      onSubmit={props.submit}
    >
      <div>
        <TextField
          required
          id="outlined-required"
          name="title"
          label="Book Title"
          slotProps={{ inputLabel: { shrink: true } }}
          onChange={(event) => props.change(event)}
        />
      </div>

      <div>
        <TextField
          required
          name="author"
          label="Author"
          slotProps={{ inputLabel: { shrink: true } }}
          onChange={(event) => props.change(event)}
        />
      </div>

      <div>
        <TextField
          name="description"
          id="outlined-multiline-static"
          label="Book Details"
          slotProps={{ inputLabel: { shrink: true } }}
          multiline
          rows={4}
          onChange={(event) => props.change(event)}
        />
      </div>

      <div>
        <TextField
          name="image_url"
          id="outlined-multiline-static"
          label="Image URL"
          slotProps={{ inputLabel: { shrink: true } }}
          onChange={(event) => props.change(event)}
        />
      </div>

      <div>
        <Button
          type="submit"
          variant="contained"
          color="primary"
          sx={{
            m: 1,
            p: 1,
            width: '95%'
          }}
        >
          Add Book
        </Button>
      </div>
    </Box>

  )
};

export default AddBookForm;