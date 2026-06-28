import Container from 'react-bootstrap/Container';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
import Button from 'react-bootstrap/Button';
import hero from '../assets/hero.png'

function ContainerExample() {
  return (
    
    <Container>
      <Row className= "align-items-center my-5">


        <Col lg={6}>
        
        <h1>Shape Your Future with Quality Education</h1>
        <p>Our college is committed to providing quality education, fostering innovation, and empowering students with the knowledge and skills needed to excel in their academic and professional journeys.</p>
        
        <div>
            <Button variant="primary">Get Started</Button>
            <Button variant="outline-primary" className='ms-2'>Learn More</Button>
        </div>
        
        </Col>

        <Col lg={6} className="text-center">
          <img src={hero} alt="Hero" className="img-fluid" />
        </Col>
      </Row>
    </Container>
  );
}

export default ContainerExample;