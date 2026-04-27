import React, { useState } from 'react'
import './Contacts.css';
import Container from 'react-bootstrap/Container';
import Col from 'react-bootstrap/Col';
import Row from 'react-bootstrap/Row';
import Form from 'react-bootstrap/Form';
import FloatingLabel from 'react-bootstrap/FloatingLabel';
import Buttons from '../Components/Buttons';
import { FaPhone } from "react-icons/fa6";
import { IoMail } from "react-icons/io5";
import { MdLocationOn } from "react-icons/md";
import Hero from '../Components/Hero';
import axios from 'axios';

export default function Contact() {
  const[apply,setApply]=useState({
        name:"", email:"", subject:"", phone:"", message:""
    });
  const [error,setError]=useState("");
    const userDetails=(e)=>{setApply({...apply,[e.target.name]:e.target.value})
    setError("");
  };

  function Custom(){
    let tempErr={};
    if(!apply.name.trim()){
      tempErr.name="Please Enter Your Name"
    }
    var emailpattern=/^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if(!apply.email){
      tempErr.email="Please Enter the E-mail"
    }else if(!emailpattern.test(apply.email)){
      tempErr.email="Please Enter a Valid Email"
    }

    let mobilepat=/^[6-9]\d{9}$/;
    if(!apply.phone){
      tempErr.phone="Please Enter the Phone Number"
    }else if(!mobilepat.test(apply.phone)){
      tempErr.phone="Please Enter a Valid Phone Number"
    }
    if(!apply.subject){
      tempErr.subject="Please Select a Subject"
    }
     if(!apply.message){
      tempErr.message="Please Enter a Message"
    }
    setError(tempErr);
    return Object.keys(tempErr).length===0;
  }


  const Data= async (e)=>{
    e.preventDefault();
    if(Custom()){
    console.log(apply);
    console.log("Data Submitted!")
    alert("Thank You for Applying!.....");
    setApply({ name:"", email:"", subject:"",phone:"",message:""});
  }

  try{
      await axios.post("http://localhost:4000/userdetails",apply);
      alert("Data sent to Database Successfully.")
    }
    catch(err){
      if(err){
        console.error(err);
      }
    }
};
  return (
    
    <div className='contacts'>
      <Hero contacts={"Contacts"}/>
      
      <Container>
          <Row className='my-5 p-3'>
            <Row>
        <Col md={12}>
        
        <h2 className='text-start text-warning'>Get In Touch</h2>
        </Col>
      </Row>
            <Col md={8} className='d-md-flex align-items-center'>
             
              <Form onSubmit={Data}>
      <Row className='py-2 my-2'>
        <Col md={6} className='my-3 my-md-0'>
          <Form.Control type="text" placeholder="Name"  name="name" onChange={userDetails} value={apply.name} />
          {error.name && <p className='text-danger my-2'>{error.name}</p>}
                
        </Col>
        <Col md={6}>
          <Form.Control type="email" placeholder="E-mail"  name="email" onChange={userDetails} value={apply.email}/>
          {error.email && <p className='text-danger my-2'>{error.email}</p>}
                
          
        </Col>
      </Row>
      <Row>
        <Col md={6}>

      <Form.Select aria-label="Floating label select example" name="subject" onChange={userDetails} value={apply.subject}>
        <option value="" disabled>Aurelium</option>
        <option value="Piano">Piano</option>
        <option value="Guitar">Guitar</option>
        <option value="Violin">Violin</option>
      </Form.Select>
       {error.subject && <p className='text-danger my-2'>{error.subject}</p>}
        </Col>
        <Col md={6} className='my-3 my-md-0'>
        
          <Form.Control type="tel"  placeholder="Phone number" name="phone" onChange={userDetails} value={apply.phone} />
          {error.phone && <p className='text-danger my-2'>{error.phone}</p>}
                
        </Col>
      </Row>

      <Row>
        <Col md={12} className='my-3'>
        <FloatingLabel controlId="floatingTextarea2" label="Comments">

        <Form.Control
          as="textarea"
          placeholder="Leave a comment here"
          style={{ height: '100px' }}
          name="message" onChange={userDetails} value={apply.message}
        />
        {error.message && <p className='text-danger my-2'>{error.message}</p>}
                
      </FloatingLabel>
        </Col>
      </Row>
      <Row>
         <Col md={12}>
         <Buttons note={"Contact us"} type="submit"/>         
         </Col>
      </Row>
      
    </Form>
            </Col>
            <Col md={4} className='my-3'>
            <h4 className='text-warning'>Phone</h4>
            <p><FaPhone/> +91 9876543210</p>
            <h4 className='text-warning'>Email</h4>
            <p><IoMail/> info@aurelium.com</p>
            <h4 className='text-warning'>Address</h4>
            <p><MdLocationOn/> 123st, Guidy, Chennai, TamilNadu -600015</p>
            </Col>
          </Row>
      </Container>
    </div>
  )
}
