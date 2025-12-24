import React from 'react';
import './Features.css';
export default function Features({icon:Icon,featuretext,featurepara}) {
  return (
    <div>
            <div className='cir fs-2 d-flex align-items-center justify-content-start rounded-circle'>
                <Icon className="text-warning piano" />
            </div>
            <br></br>
            <h2 className='fs-5 me-5 text-start'>{featuretext}</h2>
            <p className='text-start'>{featurepara}</p>
    </div>
  )
}
