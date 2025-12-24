import React from 'react'
import Sliders from '../Components/Sliders'
import Container from 'react-bootstrap/Container';
import Col from 'react-bootstrap/Col';
import Row from 'react-bootstrap/Row';
import Features from '../Components/Features'
import Offer from '../Components/Offer'
import Carousel from 'react-bootstrap/Carousel';
import Sitar from '../Assests/learning.png';
import play from '../Assests/stage.png';
import music from '../Assests/strings.png';
import Sitars from '../Assests/depth.png';
import plays from '../Assests/setting.png';
import musics from '../Assests/grand.png';
import Service from '../Components/Service';
import { LuPiano } from "react-icons/lu";
import { GiTrumpet } from "react-icons/gi";
import { PiGuitar } from "react-icons/pi";
import { LuMusic } from "react-icons/lu";
import { TbPlayerPlay } from "react-icons/tb";
import { LiaDrumSolid } from "react-icons/lia";
import Cards from '../Components/Cards';
import Saxo from '../Assests/screen.png';
import Groups from '../Assests/stage.png';
import Piano from '../Assests/Piano.png';
import Saxos from '../Assests/musicians.png';
import Grouping from '../Assests/guitar.png';
import Pianoes from '../Assests/saxo.png';
import organ from '../Assests/organs.png';
import harps from '../Assests/strings.png';
import study from '../Assests/setting.png';
import Clients from '../Components/Clients';




export default function Home() {
  return (
    <div>
        <Sliders/>
        <div className="feature m-3 p-4">
      <Container>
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
        </Container>
        </div>
        <br></br>
        <div className="text-center text-warning">
        <h2 className="mb-4">What We Do ?</h2>
        
        <Carousel className='caros p-md-5'>
        <Carousel.Item>
        <div className="d-md-flex justify-content-center">
         <Offer cardimg={Sitar} cardtitle={"Piano"} cardtext={"lorem epsum whfiucga  wqgryiwgrv uwglrvcytweay hwgery jhwgc vyweyuer xyfwuyeciweyu"}/>
         <Offer cardimg={play} cardtitle={"Guitar"} cardtext={"lorem epsum whfiucga  wqgryiwgrv uwglrvcytweay hwgery jhwgc vyweyuer xyfwuyeciweyu"}/>
         <Offer cardimg={music} cardtitle={"Violin"} cardtext={"lorem epsum whfiucga  wqgryiwgrv uwglrvcytweay hwgery jhwgc vyweyuer xyfwuyeciweyu"}/>
          </div>
       </Carousel.Item>
       <Carousel.Item>
        <div className="d-md-flex justify-content-center">
         <Offer cardimg={Sitars} cardtitle={"Piano"} cardtext={"lorem epsum whfiucga  wqgryiwgrv uwglrvcytweay hwgery jhwgc vyweyuer xyfwuyeciweyu"}/>
         <Offer cardimg={plays} cardtitle={"Guitar"} cardtext={"lorem epsum whfiucga  wqgryiwgrv uwglrvcytweay hwgery jhwgc vyweyuer xyfwuyeciweyu"}/>
         <Offer cardimg={musics} cardtitle={"Violin"} cardtext={"lorem epsum whfiucga  wqgryiwgrv uwglrvcytweay hwgery jhwgc vyweyuer xyfwuyeciweyu"}/>
          </div>
       </Carousel.Item>
       </Carousel>
       </div>
       <Service/>
       <br></br>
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
                  <Cards imgs={Saxos} cardsline={"Instruments To Play"}/>
                  <Cards imgs={Grouping} cardsline={"Musics To Listen"}/>
                  <Cards imgs={Pianoes} cardsline={"The Classics"}/>
              </Col>
            </Row>

            <Row>
              <Col md={4} className='d-md-flex align-items-center text-center'>
                  <Cards imgs={harps} cardsline={"Instruments To Play"}/>
                  <Cards imgs={organ} cardsline={"Musics To Listen"}/>
                  <Cards imgs={study} cardsline={"The Classics"}/>
              </Col>
            </Row>
        </Container>
       </div>
       </div>
       <Clients/>
    </div>
   
  )
}
