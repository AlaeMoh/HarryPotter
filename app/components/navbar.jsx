"use client"
import Button from 'react-bootstrap/Button';
import Container from 'react-bootstrap/Container';
import Form from 'react-bootstrap/Form';
import Nav from 'react-bootstrap/Nav';
import Navbar from 'react-bootstrap/Navbar';
import NavDropdown from 'react-bootstrap/NavDropdown';
import "../../styles/navbar.css"


export default function navbar()  {
  return (
    <Navbar expand="lg" className="navbar navbar-expand-lg navbar-dark fixed-top transparency-transition">
      <Container fluid>
        <Navbar.Brand href="/" className='text-white title nav-title'>Potter Head</Navbar.Brand>
        <Navbar.Toggle aria-controls="navbarScroll" />
        <Navbar.Collapse id="navbarScroll">
          <Nav
            className="justify-content-end flex-grow-1 pe-3 mainFont"
            style={{ maxHeight: '100px' }}
            navbarScroll
          >
            <Nav.Link href="/">Home</Nav.Link>
            <Nav.Link href="/Spells">Spells</Nav.Link>
            <NavDropdown title="Houses" id="navbarScrollingDropdown">
              <NavDropdown.Item href="./Gryffindor">Gryffindor</NavDropdown.Item>
              <NavDropdown.Item href="./Hufflepuff">
                Hufflpuff
              </NavDropdown.Item>
               <NavDropdown.Item href="./Ravenclaw">
                Ravenclow
              </NavDropdown.Item>
              <NavDropdown.Item href="./Slytherin">
                slytherin
              </NavDropdown.Item>
            </NavDropdown>
          </Nav>
          <Form className="d-flex  mainFont">
            <Form.Control
              type="search"
              placeholder="Search"
              className="me-2 bg-dark text-white "
              aria-label="Search"
            />
            <Button variant="" className='bg-dark text-white'>Accio</Button>
          </Form>
        <Nav.Link href="/login"  className='text-white title pe-3 ps-3 mainFont navlink'>Register</Nav.Link>

        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
}

