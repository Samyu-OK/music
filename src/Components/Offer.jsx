import React from 'react'
import './Offer.css';
import Card from 'react-bootstrap/Card';
import Buttons from './Buttons';



export default function Offer({cardimg,cardtitle,cardtext}) {
  return (
    <div>
        <Card style={{ width: '18rem', height: '26rem' , margin:'15px'}}>
          <Card.Body className="d-flex flex-column justify-content-between">
             <div>
                <img src={cardimg} alt='piano' className='images'></img>
                <Card.Title>{cardtitle}</Card.Title>
                <Card.Text className="fs-5">{cardtext}</Card.Text>
            </div>
            <Buttons note={"Join Now"}/>
          </Card.Body>
        </Card>
</div>
  )
}
