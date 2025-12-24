import React from 'react'
import Col from 'react-bootstrap/esm/Col'
import Container from 'react-bootstrap/esm/Container'
import Row from 'react-bootstrap/esm/Row'
import { LuPiano } from "react-icons/lu";
import { GiTrumpet } from "react-icons/gi";
import { PiGuitar } from "react-icons/pi";
import { LuMusic } from "react-icons/lu";
import { TbPlayerPlay } from "react-icons/tb";
import { LiaDrumSolid } from "react-icons/lia";
import Features from '../Components/Features';
import Offer from '../Components/Offer';
import Service from '../Components/Service';
import Carousel from 'react-bootstrap/Carousel';
import Sitar from '../Assests/groups.png';
import play from '../Assests/guitar.png';
import music from '../Assests/saxo.png';
import Hero from '../Components/Hero';

export default function About() {
  return (
    <div>
      <Hero contacts={"About"} />
      <Container fluid className='my-3'>
        <Row className="align-items-center text-center text-md-start">
           <Col md={4} className="mb-3 mb-md-0">
             <Features icon={LuPiano} featuretext={"pianogrande"} featurepara={"Lorem ipsum dolor, sit amet consectetur adipisicing elit. Aut repellendus assumenda enim ratione eum consequuntur? Numquam culpa autem deleniti"}/>
            </Col>
            <Col md={4} className="mb-3 mb-md-0">
             <Features  icon={GiTrumpet} featuretext={"pianogrande"} featurepara={"Lorem ipsum dolor, sit amet consectetur adipisicing elit. Aut repellendus assumenda enim ratione eum consequuntur? Numquam culpa autem deleniti"}/>
            </Col>
            <Col md={4} className="mb-3 mb-md-0">
             <Features  icon={PiGuitar} featuretext={"pianogrande"} featurepara={"Lorem ipsum dolor, sit amet consectetur adipisicing elit. Aut repellendus assumenda enim ratione eum consequuntur? Numquam culpa autem deleniti"}/>
            </Col>


        </Row>
        <br></br>
         <Row className="align-items-center text-center text-md-start">
           <Col md={4} className="mb-3 mb-md-0">
             <Features icon={LuMusic} featuretext={"pianogrande"} featurepara={"Lorem ipsum dolor, sit amet consectetur adipisicing elit. Aut repellendus assumenda enim ratione eum consequuntur? Numquam culpa autem deleniti"}/>
            </Col>
            <Col md={4} className="mb-3 mb-md-0">
             <Features  icon={TbPlayerPlay} featuretext={"pianogrande"} featurepara={"Lorem ipsum dolor, sit amet consectetur adipisicing elit. Aut repellendus assumenda enim ratione eum consequuntur? Numquam culpa autem deleniti"}/>
            </Col>
            <Col md={4} className="mb-3 mb-md-0">
             <Features  icon={LiaDrumSolid} featuretext={"pianogrande"} featurepara={"Lorem ipsum dolor, sit amet consectetur adipisicing elit. Aut repellendus assumenda enim ratione eum consequuntur? Numquam culpa autem deleniti"}/>
            </Col>

        </Row>

        <br></br>
        <div className="text-center text-warning">
        <h2 className="mb-4">What We Do ?</h2>
        
        <Carousel className='caros p-md-3'>
        <Carousel.Item>
        <div className="d-md-flex justify-content-center">
         <Offer cardimg={Sitar} cardtitle={"Piano"} cardtext={"lorem epsum whfiucga  wqgryiwgrv uwglrvcytweay hwgery jhwgc vyweyuer xyfwuyeciweyu"}/>
         <Offer cardimg={play} cardtitle={"Guitar"} cardtext={"lorem epsum whfiucga  wqgryiwgrv uwglrvcytweay hwgery jhwgc vyweyuer xyfwuyeciweyu"}/>
         <Offer cardimg={music} cardtitle={"Violin"} cardtext={"lorem epsum whfiucga  wqgryiwgrv uwglrvcytweay hwgery jhwgc vyweyuer xyfwuyeciweyu"}/>
          </div>
       </Carousel.Item>
       <Carousel.Item>
        <div className="d-md-flex justify-content-center">
         <Offer cardimg={Sitar} cardtitle={"Piano"} cardtext={"lorem epsum whfiucga  wqgryiwgrv uwglrvcytweay hwgery jhwgc vyweyuer xyfwuyeciweyu"}/>
         <Offer cardimg={play} cardtitle={"Guitar"} cardtext={"lorem epsum whfiucga  wqgryiwgrv uwglrvcytweay hwgery jhwgc vyweyuer xyfwuyeciweyu"}/>
         <Offer cardimg={music} cardtitle={"Violin"} cardtext={"lorem epsum whfiucga  wqgryiwgrv uwglrvcytweay hwgery jhwgc vyweyuer xyfwuyeciweyu"}/>
          </div>
       </Carousel.Item>
       </Carousel>
       </div>
       <Service/>
       <br></br>
        </Container>
    </div>
  )
}
