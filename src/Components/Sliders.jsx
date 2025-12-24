import React from 'react'
import './Sliders.css';
import Carousel from 'react-bootstrap/Carousel';
import  Pianos from '../Assests/blackpiano.png';
import  Studios from '../Assests/studio.png';
import  Guitars from '../Assests/guitar.png';
import Classics from '../Assests/groups.png';
import Buttons from './Buttons';
export default function Sliders() {
  return (
    <div>
        <Carousel>
      <Carousel.Item>
        <img className="d-block w-100 caro" src={Studios} alt="First slide"/>
        <Carousel.Caption className='head-text'>
          <h1>AURELIUM</h1>
          <p>Nulla vitae elit libero, a pharetra augue mollis interdum.</p>
          <Buttons  note={"Join Our Community"}/>
        </Carousel.Caption>
      </Carousel.Item>
      <Carousel.Item>
        <img className="d-block w-100 caro" src={Pianos} alt="First slide"/>
        <Carousel.Caption className='head-text'>
          <h1>Second slide label</h1>
          <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit.</p>
          <Buttons  note={"Join Our Community"}/>
        </Carousel.Caption>
      </Carousel.Item>
      <Carousel.Item>
        <img className="d-block w-100 caro" src={Guitars} alt="First slide"/>
        <Carousel.Caption className='head-text'>
          <h1>Third slide label</h1>
          <p>
            Praesent commodo cursus magna, vel scelerisque nisl consectetur.
          </p>
          <Buttons  note={"Join Our Community"}/>
        </Carousel.Caption>
      </Carousel.Item>
      <Carousel.Item>
        <img className="d-block w-100 caro" src={Classics} alt="First slide"/>
        <Carousel.Caption className='head-text'>
          <h1>Fourth slide label</h1>
          <p>
            Praesent commodo cursus magna, vel scelerisque nisl consectetur.
          </p>
          <Buttons  note={"Join Our Community"}/>
        </Carousel.Caption>
      </Carousel.Item>
    </Carousel>
    </div>
  )
}
