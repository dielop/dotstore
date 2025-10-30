import { useState } from "react";
import {
  Container,
  Row,
  Col,
  Form,
  Button,
  Card,
  Alert,
  InputGroup,
} from "react-bootstrap";
import {
  Envelope,
  Lock,
  PinMap,
  Phone,
  PersonVcard,
} from "react-bootstrap-icons";

function RegisterPage() {
  const [name, setName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [passwordConfirm, setPasswordConfirm] = useState("");
  const [telNumber, setTelNumber] = useState("");
  const [address, setAddress] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
  };

  return (
    <Container
      fluid
      className="d-flex align-items-center justify-content-center min-vh-100 bg-light p-5"
    >
      <Row className="w-100 justify-content-center">
        <Col xs={12} md={8} lg={8}>
          <Card className="shadow-lg p-4 border-0">
            <h3 className="text-center mb-4">Registrarse</h3>

            {error && <Alert variant="danger">{error}</Alert>}

            <Form onSubmit={handleSubmit}>
              <Row>
                <Col md={6}>
                  <Form.Group className="mb-3" controlId="formName">
                    <Form.Label>Nombre</Form.Label>
                    <InputGroup>
                      <InputGroup.Text>
                        <PersonVcard />
                      </InputGroup.Text>
                      <Form.Control
                        type="text"
                        placeholder="Ingresá tu nombre"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        required
                      />
                    </InputGroup>
                  </Form.Group>

                  <Form.Group className="mb-3" controlId="formEmail">
                    <Form.Label>Correo electrónico</Form.Label>
                    <InputGroup>
                      <InputGroup.Text>
                        <Envelope />
                      </InputGroup.Text>
                      <Form.Control
                        type="email"
                        placeholder="Ingresá tu correo"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        required
                      />
                    </InputGroup>
                  </Form.Group>

                  <Form.Group className="mb-3" controlId="formPassword">
                    <Form.Label>Contraseña</Form.Label>
                    <InputGroup>
                      <InputGroup.Text>
                        <Lock />
                      </InputGroup.Text>
                      <Form.Control
                        type="password"
                        placeholder="Ingresá tu contraseña"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        required
                      />
                    </InputGroup>
                  </Form.Group>
                </Col>

                <Col md={6}>
                  <Form.Group className="mb-3" controlId="formLastName">
                    <Form.Label>Apellido</Form.Label>
                    <InputGroup>
                      <InputGroup.Text>
                        <PersonVcard />
                      </InputGroup.Text>
                      <Form.Control
                        type="text"
                        placeholder="Ingresá tu apellido"
                        value={lastName}
                        onChange={(e) => setLastName(e.target.value)}
                        required
                      />
                    </InputGroup>
                  </Form.Group>

                  <Form.Group className="mb-3" controlId="formPasswordConfirm">
                    <Form.Label>Confirmar contraseña</Form.Label>
                    <InputGroup>
                      <InputGroup.Text>
                        <Lock />
                      </InputGroup.Text>
                      <Form.Control
                        type="password"
                        placeholder="Repetí tu contraseña"
                        value={passwordConfirm}
                        onChange={(e) => setPasswordConfirm(e.target.value)}
                        required
                      />
                    </InputGroup>
                  </Form.Group>

                  <Form.Group className="mb-3" controlId="formPhone">
                    <Form.Label>Teléfono</Form.Label>
                    <InputGroup>
                      <InputGroup.Text>
                        <Phone />
                      </InputGroup.Text>
                      <Form.Control
                        type="tel"
                        placeholder="Ingresá tu teléfono"
                        value={telNumber}
                        onChange={(e) => setTelNumber(e.target.value)}
                        required
                      />
                    </InputGroup>
                  </Form.Group>

                  <Form.Group className="mb-3" controlId="formAddress">
                    <Form.Label>Dirección</Form.Label>
                    <InputGroup>
                      <InputGroup.Text>
                        <PinMap />
                      </InputGroup.Text>
                      <Form.Control
                        type="text"
                        placeholder="Ingresá tu dirección"
                        value={address}
                        onChange={(e) => setAddress(e.target.value)}
                        required
                      />
                    </InputGroup>
                  </Form.Group>
                </Col>
              </Row>

              <Button
                type="submit"
                variant="primary"
                className="w-100 py-2 mt-2"
              >
                Crear cuenta
              </Button>
            </Form>

            <div className="text-center mt-3">
              <small className="text-muted">
                ¿Ya tenés cuenta? <a href="/login">Ingresá</a>
              </small>
            </div>
          </Card>
        </Col>
      </Row>
    </Container>
  );
}

export default RegisterPage;
