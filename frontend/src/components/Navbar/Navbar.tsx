import { Link } from "react-router-dom";
import { Col, Row, Button, Stack } from "react-bootstrap";
import { Cart, Search } from "react-bootstrap-icons";
import logo from "@assets/logo.webp";

function Navbar() {
  return (
    <>
      <nav className="py-4 shadow mb-4">
        <Row className="align-items-start px-4">
          <Col sm={3}>
            <Link to="/">
              <img src={logo} alt="Logo" className="w-50" />
            </Link>
          </Col>

          <Col sm={6}>
            <Stack direction="horizontal" gap={2}>
              <input
                type="text"
                className="form-control"
                placeholder="Buscar productos..."
              />
              <Button variant="primary">
                <Search />
              </Button>
            </Stack>
            <Stack
              direction="horizontal"
              className="justify-content-center pt-3"
              gap={4}
            >
              <Link to="/" className="text-decoration-none text-dark">
                Productos
              </Link>
              <Link to="/orders" className="text-decoration-none text-dark">
                Mis Pedidos
              </Link>
              <Link to="/contact" className="text-decoration-none text-dark">
                Contacto
              </Link>
            </Stack>
          </Col>

          <Col sm={3}>
            <div className="d-flex w-100 align-items-center justify-content-end gap-2">
              <Link to="/login" className="black text-decoration-none">
                Iniciar Sesión
              </Link>
              <Link to="/register" className="black text-decoration-none">
                Registrarse
              </Link>
              <Link to="/cart" className="">
                <Cart size={28} />
              </Link>
            </div>
          </Col>
        </Row>
      </nav>
    </>
  );
}

export default Navbar;
