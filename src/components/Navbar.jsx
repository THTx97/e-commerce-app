import { Navbar as BsNavbar, Container } from "react-bootstrap";
import { Link } from "react-router-dom";

function Navbar() {
  return (
    <BsNavbar bg="dark" variant="dark" expand="lg">
      <Container>
        <BsNavbar.Brand as={Link} to="/">
          🛒 Product Listing App
        </BsNavbar.Brand>
      </Container>
    </BsNavbar>
  );
}

export default Navbar;