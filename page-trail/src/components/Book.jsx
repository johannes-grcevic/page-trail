import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Card from '@mui/material/Card';
import CardActions from '@mui/material/CardActions';
import CardContent from '@mui/material/CardContent';
import CardHeader from '@mui/material/CardHeader';
import Grid from '@mui/material/Grid';
import Typography from '@mui/material/Typography';
import CardMedia from '@mui/material/CardMedia';

const Book = (props) => {
    return (
        <Grid
            key={props.id}
            size={{ xs: 12, md: 4 }}
        >
            <Card
                sx={{
                    backgroundColor: props.read ? '#023e8a' : '#48cae4',
                    padding: '20px'
                }}
            >
                <CardHeader
                    title={props.title}
                    subheader={props.author}
                    sx={{
                        backgroundColor: '#90e0ef',
                        borderRadius: '10px',
                        padding: '20px',
                        textAlign: 'center'
                    }}
                />

                <CardContent>
                    <Box
                        sx={{
                            display: 'flex',
                            justifyContent: 'center',
                            alignItems: 'baseline',
                            mb: 2,
                            padding: '20px'
                        }}
                    >
                        <CardMedia
                            component="img"
                            image={props.image_url}
                            alt={props.title}
                            sx={{
                                borderRadius: '5px',
                            }}
                        />
                    </Box>

                    <Typography
                        component="p"
                        variant="subtitle1"
                        sx={{ fontStyle: 'italic' }}
                    >
                        {props.description}
                    </Typography>
                </CardContent>

                <CardActions
                    sx={{
                        justifyContent: 'space-between',
                        padding: '20px'
                    }}
                >

                    <Button
                        variant="contained"
                        size="small"
                        color="primary"
                        onClick={props.toggleReading}>
                        {props.reading ? 'Stop Reading' : 'Start Reading'}
                    </Button>
                    
                    <Button
                        variant="contained"
                        size="small"
                        color="success"
                        onClick={props.markRead}
                    >
                        Read
                    </Button>

                    <Button
                        variant="contained"
                        size="small"
                        color="error"
                        onClick={props.deleteBook}
                    >
                        Delete
                    </Button>
                </CardActions>
            </Card>
        </Grid>
    )
}

export default Book;