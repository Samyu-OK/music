import React from 'react'
import './Clients.css';
import Row from 'react-bootstrap/esm/Row';
import Container from 'react-bootstrap/esm/Container';
import Col from 'react-bootstrap/esm/Col';
import brands from '../Assests/brands.png';
import person from '../Assests/blackpiano.png';
export default function Clients() {
  return (
    <div>
        <div className='m-3'>
            <Container>
            <Row>
                <Col md={6} className='d-md-flex align-items-center justify-content-center'>
                     <img src={brands} alt="logo" className='logos'></img>
                    
                </Col>
                <Col md={6}>
                     <h1 className='text-warning my-3'>Our Musicians</h1>
                     <p className='client-para'>Lorem ipsum, dolor sit amet consectetur adipisicing elit. Quisquam cupiditate at quaerat mollitia rem, quod accusantium earum cum beatae aspe</p>
                     <h4>West Minster</h4>
                     <p className='itali'>"Instrumentalist, Orchestra"</p>
                     <Col md={10} className='d-md-flex align-items-center justify-content-center members'>
                        <img src={person} alt="images" roundedCircle  className='circles'/>
                        <img src={person} alt="images" roundedCircle  className='circles'/>
                        <img src={person} alt="images" roundedCircle  className='circles'/>
                        <img src={person} alt="images" roundedCircle  className='circles'/>
                     </Col>

                    
                </Col>
             
            </Row>

            </Container>
        </div>
    </div>
  )
}
