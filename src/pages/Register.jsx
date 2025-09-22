import { useState, useEffect, useContext, useMemo } from 'react';
import {
  Container, Row, Col, Card, Form, Button, InputGroup, Spinner
} from 'react-bootstrap';
import { Navigate, useNavigate, Link } from 'react-router-dom';
import { Notyf } from 'notyf';
import 'notyf/notyf.min.css';
import UserContext from '../context/UserContext';

export default function Register() {
  const notyf = useMemo(() => new Notyf(), []);
  const navigate = useNavigate();
  const { user } = useContext(UserContext);

  // --- measure sticky navbar so we can center perfectly without scroll
  useEffect(() => {
    const setVar = () => {
      const nav = document.querySelector('.sticky-top');
      const h = nav?.offsetHeight ?? 0;
      document.documentElement.style.setProperty('--nav-h', `${h}px`);
    };
    setVar();
    window.addEventListener('resize', setVar);
    return () => window.removeEventListener('resize', setVar);
  }, []);

  // --- form state
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirm, setConfirm] = useState('');

  const [showPw, setShowPw] = useState(false);
  const [showPw2, setShowPw2] = useState(false);

  const [loading, setLoading] = useState(false);
  const [isActive, setIsActive] = useState(false);

  // simple validations
  const emailValid = email.trim() !== '' && /\S+@\S+\.\S+/.test(email);
  const pwValid = password.length >= 8;
  const match = confirm === password && confirm !== '';

  useEffect(() => {
    setIsActive(emailValid && pwValid && match);
  }, [emailValid, pwValid, match]);

  async function registerUser(e) {
    e.preventDefault();
    if (!isActive || loading) return;

    try {
      setLoading(true);

      const res = await fetch('https://movieapp-api-lms1.onrender.com/users/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({ email, password })
      });

      const data = await res.json();

      if (res.ok && (data?.message?.toLowerCase().includes('success') || data?.success)) {
        setEmail('');
        setPassword('');
        setConfirm('');
        notyf.success('Registration successful! You can now sign in.');
        navigate('/login', { replace: true });
      } else if (res.status === 409 || /duplicate|exists/i.test(data?.message ?? '')) {
        notyf.error('Email already registered.');
      } else {
        notyf.error(data?.message || 'Something went wrong. Try again.');
      }
    } catch {
      notyf.error('Network error. Please check your connection and try again.');
    } finally {
      setLoading(false);
    }
  }

  if (user?.id) return <Navigate to="/" replace />;

  return (
    <section className="auth-wrap">
      <Container className="auth-center py-0">
        <Row className="w-100 justify-content-center g-0">
          <Col xs={12} sm={10} md={8} lg={6} xl={5}>
            <Card className="shadow-lg auth-card">
              <Card.Body className="p-4 p-md-5">
                <div className="text-center mb-4">
                  <h1 className="h3 mb-1">Create your account</h1>
                  <p className="text-secondary mb-0">Join us and get started</p>
                </div>

                <Form onSubmit={registerUser} noValidate>
                  <Form.Group className="mb-3" controlId="regEmail">
                    <Form.Label>Email</Form.Label>
                    <Form.Control
                      type="email"
                      placeholder="name@example.com"
                      value={email}
                      autoComplete="email"
                      onChange={(e) => setEmail(e.target.value)}
                      isInvalid={email !== '' && !emailValid}
                      required
                    />
                    <Form.Control.Feedback type="invalid">
                      Please enter a valid email address.
                    </Form.Control.Feedback>
                  </Form.Group>

                  <Form.Group className="mb-3" controlId="regPassword">
                    <Form.Label>Password</Form.Label>
                    <InputGroup hasValidation>
                      <Form.Control
                        type={showPw ? 'text' : 'password'}
                        placeholder="At least 8 characters"
                        value={password}
                        autoComplete="new-password"
                        onChange={(e) => setPassword(e.target.value)}
                        isInvalid={password !== '' && !pwValid}
                        required
                      />
                      <Button
                        type="button"
                        variant="outline-secondary"
                        onClick={() => setShowPw((s) => !s)}
                        aria-label={showPw ? 'Hide password' : 'Show password'}
                      >
                        {showPw ? 'Hide' : 'Show'}
                      </Button>
                      <Form.Control.Feedback type="invalid">
                        Password must be at least 8 characters.
                      </Form.Control.Feedback>
                    </InputGroup>
                  </Form.Group>

                  <Form.Group className="mb-4" controlId="regConfirm">
                    <Form.Label>Confirm Password</Form.Label>
                    <InputGroup hasValidation>
                      <Form.Control
                        type={showPw2 ? 'text' : 'password'}
                        placeholder="Re-enter password"
                        value={confirm}
                        autoComplete="new-password"
                        onChange={(e) => setConfirm(e.target.value)}
                        isInvalid={confirm !== '' && !match}
                        required
                      />
                      <Button
                        type="button"
                        variant="outline-secondary"
                        onClick={() => setShowPw2((s) => !s)}
                        aria-label={showPw2 ? 'Hide password' : 'Show password'}
                      >
                        {showPw2 ? 'Hide' : 'Show'}
                      </Button>
                      <Form.Control.Feedback type="invalid">
                        Passwords do not match.
                      </Form.Control.Feedback>
                    </InputGroup>
                  </Form.Group>

                  <div className="d-grid">
                    <Button variant="primary" type="submit" size="lg" disabled={!isActive || loading}>
                      {loading ? (
                        <>
                          <Spinner size="sm" className="me-2" /> Creating account…
                        </>
                      ) : (
                        'Create account'
                      )}
                    </Button>
                  </div>
                </Form>

                <p className="text-center mt-4 mb-0">
                  Already have an account? <Link to="/login">Sign in</Link>
                </p>
              </Card.Body>
            </Card>
          </Col>
        </Row>
      </Container>
    </section>
  );
}
