import Navbar from "../components/Navbar/Navbar";
import { Container, Stack } from "react-bootstrap";
import { Outlet } from "react-router-dom";

function StoreLayout() {
  return (
    <Container fluid className="p-0">
      <Navbar />
      <Stack direction="horizontal">
        <Outlet />
      </Stack>
    </Container>
  );
}

export default StoreLayout;
