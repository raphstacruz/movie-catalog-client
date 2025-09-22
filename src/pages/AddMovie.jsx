import { useState, useContext } from 'react';
import { Container, Card, Button, Form } from 'react-bootstrap';
import Swal from 'sweetalert2';
import { Navigate, useNavigate, Link } from 'react-router-dom';
import UserContext from '../context/UserContext';

export default function AddMovie() {
  const { user } = useContext(UserContext);
  const navigate = useNavigate();

  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [director, setDirector] = useState('');
  const [year, setYear] = useState('');
  const [genre, setGenre] = useState('');

  const addMovie = (e) => {
    e.preventDefault();

    fetch(`https://movieapp-api-lms1.onrender.com/movies/addMovie`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${localStorage.getItem('token')}`,
      },
      body: JSON.stringify({
        title,
        description,
        director,
        year,
        genre,
      }),
    })
      .then((res) => res.json())
      .then((data) => {
        if (data._id) {
          Swal.fire({
            title: 'Success!',
            icon: 'success',
            text: 'Movie successfully added!',
          });
          navigate('/movies');
        } else {
          Swal.fire({
            title: 'Error!',
            icon: 'error',
            text: data?.message || 'Please try again',
          });
        }
      })
      .catch(() => {
        Swal.fire({
          title: 'Error!',
          icon: 'error',
          text: 'Network error. Please try again',
        });
      });
  };

  if (!user.isAdmin) return <Navigate to="/movies" />;

  return (
    <section className="py-5">
      <Container className="d-flex justify-content-center align-items-center">
        <Card className="shadow-lg border-0 rounded-4 w-100" style={{ maxWidth: '600px' }}>
          <Card.Body className="p-4 p-md-5">
            <h2 className="text-center fw-bold mb-4">Add a New Movie</h2>
            <Form onSubmit={addMovie}>
              <Form.Group className="mb-3" controlId="movieTitle">
                <Form.Label>Title</Form.Label>
                <Form.Control
                  type="text"
                  placeholder="Enter movie title"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  required
                />
              </Form.Group>

              <Form.Group className="mb-3" controlId="movieDescription">
                <Form.Label>Description</Form.Label>
                <Form.Control
                  as="textarea"
                  rows={3}
                  placeholder="Write a short description"
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  required
                />
              </Form.Group>

              <Form.Group className="mb-3" controlId="movieDirector">
                <Form.Label>Director</Form.Label>
                <Form.Control
                  type="text"
                  placeholder="Enter director's name"
                  value={director}
                  onChange={(e) => setDirector(e.target.value)}
                  required
                />
              </Form.Group>

              <Form.Group className="mb-3" controlId="movieYear">
                <Form.Label>Year</Form.Label>
                <Form.Control
                  type="number"
                  placeholder="e.g. 2023"
                  value={year}
                  onChange={(e) => setYear(e.target.value)}
                  required
                />
              </Form.Group>

              <Form.Group className="mb-4" controlId="movieGenre">
                <Form.Label>Genre</Form.Label>
                <Form.Control
                  type="text"
                  placeholder="e.g. Action, Drama"
                  value={genre}
                  onChange={(e) => setGenre(e.target.value)}
                  required
                />
              </Form.Group>

              <div className="d-flex justify-content-center gap-3">
                <Button variant="success" type="submit">
                  Add Movie
                </Button>
                <Link className="btn btn-outline-secondary" to="/movies">
                  Cancel
                </Link>
              </div>
            </Form>
          </Card.Body>
        </Card>
      </Container>
    </section>
  );
}
