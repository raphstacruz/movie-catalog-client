import { useState, useEffect, useContext } from 'react';
import { Container, Card, Button, Row, Col, Modal, Form, Image } from 'react-bootstrap';
import { useParams } from 'react-router-dom';
import Swal from 'sweetalert2';
import UserContext from '../context/UserContext';

import CommentCard from '../components/CommentCard';

export default function MovieView() {
  const { movieId } = useParams();
  const { user } = useContext(UserContext);

  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [director, setDirector] = useState('');
  const [year, setYear] = useState(0);
  const [genre, setGenre] = useState('');

  const [comment, setComment] = useState('');
  const [comments, setComments] = useState([]);

  const [showComment, setShowComment] = useState(false);

  const closeComment = () => {
    setShowComment(false);
    setComment('');
  };

  const addComment = (e) => {
    e.preventDefault();
    fetch(`https://movieapp-api-lms1.onrender.com/movies/addComment/${movieId}`, {
      method: 'PATCH',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${localStorage.getItem('token')}`,
      },
      body: JSON.stringify({
        id: user.id,
        comment,
      }),
    })
      .then(async (res) => {
        const data = await res.json();
        if (res.ok && data?.message?.toLowerCase().includes('success')) {
          Swal.fire({
            title: 'Success!',
            icon: 'success',
            text: 'Movie Comment Added',
          });
          closeComment();
          fetchMovie();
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
          text: 'Network error. Please try again.',
        });
      });
  };

  const fetchMovie = () => {
    fetch(`https://movieapp-api-lms1.onrender.com/movies/getMovie/${movieId}`, {
      headers: {
        Authorization: `Bearer ${localStorage.getItem('token')}`,
      },
    })
      .then((res) => res.json())
      .then((data) => {
        setTitle(data.title);
        setDescription(data.description);
        setDirector(data.director);
        setYear(data.year);
        setGenre(data.genre);

        setComments(
          (data.comments || []).map((c) => (
            <CommentCard commentProp={c} key={c._id} />
          ))
        );
      });
  };

  useEffect(() => {
    fetchMovie();
  }, [movieId]);

  return (
    <Container className="py-5">
      <Row className="justify-content-center">
        <Col lg={8}>
          <Card className="shadow-sm border-0 rounded-4 mb-4">
            <Card.Body className="text-center">
              <Image
                src="https://cdn-icons-png.freepik.com/512/2798/2798007.png"
                alt="Movie Poster"
                fluid
                style={{ maxWidth: '200px' }}
                className="mb-3"
              />
              <h1 className="h3 mb-1">{title}</h1>
              <div className="text-muted mb-3">
                <span className="me-3">Year: {year}</span>
                <span>Genre: {Array.isArray(genre) ? genre.join(', ') : genre}</span>
              </div>
              <p className="mb-3">{description}</p>
              <p>
                <strong>Director:</strong> {director}
              </p>
            </Card.Body>
          </Card>

          <Card className="shadow-sm border-0 rounded-4">
            <Card.Header className="d-flex justify-content-between align-items-center bg-white">
              <h3 className="h5 mb-0">Comments</h3>
              {user.id ? (
                <Button size="sm" onClick={() => setShowComment(true)}>
                  Add Comment
                </Button>
              ) : (
                <small className="text-muted">Login to comment</small>
              )}
            </Card.Header>
            <Card.Body>
              {comments.length > 0 ? comments : <p className="text-muted">No comments yet.</p>}
            </Card.Body>
          </Card>
        </Col>
      </Row>

      <Modal show={showComment} onHide={closeComment} centered>
        <Form onSubmit={addComment}>
          <Modal.Header closeButton>
            <Modal.Title>Leave a Comment</Modal.Title>
          </Modal.Header>
          <Modal.Body>
            <Form.Group>
              <Form.Label>Your Comment</Form.Label>
              <Form.Control
                as="textarea"
                rows={3}
                value={comment}
                onChange={(e) => setComment(e.target.value)}
                required
              />
            </Form.Group>
          </Modal.Body>
          <Modal.Footer>
            <Button variant="secondary" onClick={closeComment}>
              Cancel
            </Button>
            <Button variant="success" type="submit">
              Submit
            </Button>
          </Modal.Footer>
        </Form>
      </Modal>
    </Container>
  );
}
