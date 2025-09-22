import { useContext, useEffect, useMemo, useState } from "react";
import { Container, Row, Col, Card, Form, Button, InputGroup, Spinner } from "react-bootstrap";
import { Link, Navigate } from "react-router-dom";
import { Notyf } from "notyf";
import "notyf/notyf.min.css";
import UserContext from "../context/UserContext";

export default function Login() {
  const notyf = useMemo(() => new Notyf(), []);
  const { user, setUser } = useContext(UserContext);

  // --- center form state ---
  useEffect(() => {
    // Auto-measure sticky navbar height and expose as --nav-h
    const setVar = () => {
      const nav = document.querySelector(".sticky-top");
      const h = nav?.offsetHeight ?? 0;
      document.documentElement.style.setProperty("--nav-h", `${h}px`);
    };
    setVar();
    window.addEventListener("resize", setVar);
    return () => window.removeEventListener("resize", setVar);
  }, []);

  // --- form state ---
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPw, setShowPw] = useState(false);
  const [loading, setLoading] = useState(false);

  const formValid = email.trim() !== "" && password.trim() !== "";

  const authenticate = async (e) => {
    e.preventDefault();
    if (!formValid || loading) return;

    try {
      setLoading(true);

      const res = await fetch("https://movieapp-api-lms1.onrender.com/users/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });
      const data = await res.json();

      if (data?.access) {
        localStorage.setItem("token", data.access);
        await retrieveUserDetails(data.access);
        setEmail("");
        setPassword("");
        notyf.success("Logged in successfully");
      } else if (data?.message) {
        notyf.error(data.message);
      } else {
        notyf.error("Login failed.");
      }
    } catch {
      notyf.error("Network error. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const retrieveUserDetails = async (token) => {
    try {
      const res = await fetch("https://movieapp-api-lms1.onrender.com/users/details", {
        headers: { Authorization: `Bearer ${token}` },
      });
      const data = await res.json();
      const userId = data?.user?._id ?? data?._id ?? null;
      const isAdmin = data?.user?.isAdmin ?? data?.isAdmin ?? false;
      setUser({ id: userId, isAdmin });
    } catch {
      setUser({ id: null, isAdmin: false });
    }
  };

  if (user?.id) return <Navigate to="/" replace />;

  return (
    <section className="auth-wrap">
      <Container>
        <Row className="justify-content-center">
          <Col xs={12} sm={10} md={8} lg={6} xl={5}>
            <Card className="shadow-lg auth-card">
              <Card.Body className="p-4 p-md-5">
                <div className="text-center mb-4">
                  <h1 className="h3 mb-1">Welcome back</h1>
                  <p className="text-secondary mb-0">Log in to continue</p>
                </div>

                <Form onSubmit={authenticate} noValidate>
                  <Form.Group className="mb-3" controlId="loginEmail">
                    <Form.Label>Email</Form.Label>
                    <Form.Control
                      type="email"
                      placeholder="name@example.com"
                      value={email}
                      autoComplete="email"
                      onChange={(e) => setEmail(e.target.value)}
                      required
                    />
                  </Form.Group>

                  <Form.Group className="mb-4" controlId="loginPassword">
                    <Form.Label>Password</Form.Label>
                    <InputGroup>
                      <Form.Control
                        type={showPw ? "text" : "password"}
                        placeholder="••••••••"
                        value={password}
                        autoComplete="current-password"
                        onChange={(e) => setPassword(e.target.value)}
                        required
                      />
                      <Button
                        type="button"
                        variant="outline-secondary"
                        onClick={() => setShowPw((s) => !s)}
                        aria-label={showPw ? "Hide password" : "Show password"}
                      >
                        {showPw ? "Hide" : "Show"}
                      </Button>
                    </InputGroup>
                  </Form.Group>

                  <div className="d-grid">
                    <Button variant="primary" type="submit" size="lg" disabled={!formValid || loading}>
                      {loading ? (
                        <>
                          <Spinner size="sm" className="me-2" /> Signing in…
                        </>
                      ) : (
                        "Sign in"
                      )}
                    </Button>
                  </div>
                </Form>

                <p className="text-center mt-4 mb-0">
                  Don’t have an account? <Link to="/register">Create one</Link>
                </p>
              </Card.Body>
            </Card>
          </Col>
        </Row>
      </Container>
    </section>
  );
}
