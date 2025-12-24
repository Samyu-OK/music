import React from 'react'
import Button from 'react-bootstrap/Button';
export default function Buttons({note,type}) {
  return (
    <div>
       <Button type={type} variant="warning">{note}</Button>
    </div>
  )
}
