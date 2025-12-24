import React from 'react'
import Hero from '../Components/Hero'
import Cards from '../Components/Cards';
import Saxo from '../Assests/saxo.png';
import Groups from '../Assests/groups.png';
import Piano from '../Assests/Piano.png';
import Clients from '../Components/Clients';
import Col from 'react-bootstrap/esm/Col';
import Row from 'react-bootstrap/esm/Row';
import Container from 'react-bootstrap/esm/Container';

export default function Community() {
  return (
    <div>
      <Hero contacts={"Connect"} />
      <div style={{backgroundColor:"black", marginTop:"-25px"}}>
       <h2 className='text-center text-warning py-5'>Our Gallery</h2>
       <div>
        <Container fluid>
            <Row>
              <Col md={4} className='d-md-flex align-items-center text-center'>
                  <Cards imgs={Saxo} cardsline={"Instruments To Play"}/>
                  <Cards imgs={Groups} cardsline={"Musics To Listen"}/>
                  <Cards imgs={Piano} cardsline={"The Classics"}/>
              </Col>
            </Row>

            <Row>
              <Col md={4} className='d-md-flex align-items-center text-center'>
                  <Cards imgs={Saxo} cardsline={"Instruments To Play"}/>
                  <Cards imgs={Groups} cardsline={"Musics To Listen"}/>
                  <Cards imgs={Piano} cardsline={"The Classics"}/>
              </Col>
            </Row>

            <Row>
              <Col md={4} className='d-md-flex align-items-center text-center'>
                  <Cards imgs={Saxo} cardsline={"Instruments To Play"}/>
                  <Cards imgs={Groups} cardsline={"Musics To Listen"}/>
                  <Cards imgs={Piano} cardsline={"The Classics"}/>
              </Col>
            </Row>
        </Container>
       </div>
       </div>
       <Clients/>
    </div>
  )
}
