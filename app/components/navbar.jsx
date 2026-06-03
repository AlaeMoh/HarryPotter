"use client"
import Button from 'react-bootstrap/Button';
import Container from 'react-bootstrap/Container';
import Form from 'react-bootstrap/Form';
import Nav from 'react-bootstrap/Nav';
import Navbar from 'react-bootstrap/Navbar';
import NavDropdown from 'react-bootstrap/NavDropdown';
import "../../styles/navbar.css"
import { signOut } from "firebase/auth";
import { onAuthStateChanged } from "firebase/auth";
import { useEffect ,useState } from 'react';
import { auth } from "../../firebase/firebase";
import { useRouter } from 'next/navigation';

export default function Navbarlayout()  {

  const [user, setUser] = useState(null);
  const router = useRouter()

  useEffect(() => {
  const unsubscribe = onAuthStateChanged(
    auth,
    (currentUser) => {
      setUser(currentUser);
    }
  );

  return unsubscribe;
}, [router]);

  const handleLogout = async () => {
  try {
    await signOut(auth);

    router.push("/login");
  } catch (error) {
    console.error(error);
  }
};


  return (
    <Navbar expand="lg" className="navbar navbar-expand-lg navbar-dark fixed-top transparency-transition custom-navbar">
      <Container fluid>
        <Navbar.Brand href="/" className='text-white title nav-title'>Potter Head</Navbar.Brand>
        <Navbar.Toggle aria-controls="navbarScroll" />
        <Navbar.Collapse id="navbarScroll" className='custom-navbar'>
          <Nav
            className="justify-content-end flex-grow-1 pe-3 mainFont"
            style={{ maxHeight: '100px' }}
            navbarScroll
          >
            <Nav.Link href="/">Home</Nav.Link>
            <Nav.Link href="/Spells">Spells</Nav.Link>
             <Nav.Link href="/chatrooms/great-hall">Owlery</Nav.Link>
            <NavDropdown title="Houses" id="navbarScrollingDropdown">
              <NavDropdown.Item href="/Gryffindor">Gryffindor</NavDropdown.Item>
              <NavDropdown.Item href="/Hufflepuff">
                Hufflpuff
              </NavDropdown.Item>
               <NavDropdown.Item href="/Ravenclaw">
                Ravenclow
              </NavDropdown.Item>
              <NavDropdown.Item href="/Slytherin">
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
          {user?(
        <NavDropdown
          title={user.displayName}
          id="navbarScrollingDropdown"
          className='title text-white name'
        >             
          <NavDropdown.Item onClick={handleLogout}>
            Logout
          </NavDropdown.Item>
            </NavDropdown>  ):(    
          <Nav.Link href="/register"  className='text-white title pe-3 ps-3 mainFont navlink'>Register</Nav.Link>
                  )}

        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
}

