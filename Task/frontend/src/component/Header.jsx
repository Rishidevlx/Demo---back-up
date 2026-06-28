import { useState } from 'react';
import Button from 'react-bootstrap/Button';
import Container from 'react-bootstrap/Container';
import Form from 'react-bootstrap/Form';
import Nav from 'react-bootstrap/Nav';
import Navbar from 'react-bootstrap/Navbar';
import NavDropdown from 'react-bootstrap/NavDropdown';
import Modal from 'react-bootstrap/Modal';


function NavScrollExample() {

  const [show , setShow] = useState(false);

  const handleShow = () => setShow(true);
  const handleClose = () => setShow(false);

  const [islogin , setLogin] = useState(true);


  return (


    <Navbar expand="lg" className="bg-white shadow-sm py-3">

      <Container >

        <Navbar.Brand href="#" className='fw-bold text-primary fs-2'> College Portal </Navbar.Brand>

        <Navbar.Toggle aria-controls="navbarScroll" /> 
        {/* Toggle  */}

        <Navbar.Collapse id="navbarScroll">

        {/* Click open close menu bar  */}

          <Nav
            className="mx-auto fw-bold "

          >


            <Nav.Link href="#action1">Home</Nav.Link>
            <Nav.Link href="#action2">About</Nav.Link>
            <Nav.Link href="#">Why Choose Us </Nav.Link>
            <Nav.Link href="#">FAQ </Nav.Link>
            <Nav.Link href="#">Contact us </Nav.Link>

            

          </Nav>

          <Button variant="primary" className = "px-4 rounded-pill" onClick={handleShow}>Login</Button>
        </Navbar.Collapse>

      </Container>



      <Modal show={show} onHide={handleClose} centered>

        <Modal.Header closeButton>

          <Modal.Title>{islogin ? "Login into your account" : " Create new Account "} </Modal.Title>

        </Modal.Header>

         <Modal.Body>

           <Form>



          { !islogin ? (
              <>

               <Form.Group >
               <Form.Label>Full Name</Form.Label>
                <Form.Control type='text' placeholder='Enter full name'  autoFocus/>

            </Form.Group>

             <Form.Group >
               <Form.Label>phone Number</Form.Label>
                <Form.Control type='number' placeholder='Enter phone number'  autoFocus/>

            </Form.Group>

             <Form.Group >
               <Form.Label>Register</Form.Label>
                <Form.Control type='number' placeholder='Enter Number'  autoFocus/>

            </Form.Group>

            <Form.Group >
               <Form.Label>Email address</Form.Label>
                <Form.Control type='email' placeholder='Enter email'  autoFocus/>

            </Form.Group>

             <Form.Group >

              <Form.Label>Password</Form.Label>
              <Form.Control type='password' placeholder='Enter Password'  />

             </Form.Group>

              </>

          ) : ( 
          
            <>
            
          
          <Form.Group >
               <Form.Label>Email address</Form.Label>
                <Form.Control type='email' placeholder='Enter email'  autoFocus/>

            </Form.Group>

             <Form.Group >

              <Form.Label>Password</Form.Label>
              <Form.Control type='password' placeholder='Enter Password'  />

             </Form.Group>

            </>
              
            )
          }

             <Button variant="primary" className = "px-4 my-3 ">Login</Button>

            { !islogin ?(
              <>

               <div className= "text-center ">login with existing account ? 
              <a href="#" onClick={()=>{setLogin(!islogin)}}>login</a>
             </div>


              
              </>
              
            ) :(

              <>

               <div className= "text-center ">You don't have account ? 
              <a href="#" onClick={()=>{setLogin(!islogin)}}>Sign up</a>
             </div>
              
              </>

            )

            }

           </Form>
         </Modal.Body>


      </Modal>

    </Navbar>


  );
}

export default NavScrollExample;