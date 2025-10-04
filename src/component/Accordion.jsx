import React, { useState } from 'react'
import './Accordion.css'
import down from '../assets/down-arrow.png'
import accordionData from '../assets/accordionData'

const Accordion = () => {

    const [select , setSelect] = useState(null)

    const handleSumbit = (id) => {
        setSelect(select === id ? null : id)
    }

    return (
        <div className="container">
            <h1 className='accordion-header'>Accordion Component</h1>
            <div className="accordion">
                {accordionData.map((data ) => (
                    <div className="accordion-item" key={data.id}>
                        <h4 className='accordion-title'>{data.title}
                            <img src={down} alt="down arrow"
                                onClick={() => handleSumbit(data.id)}
                                style={{ transform: select === data.id ? "rotate(180deg)" : "rotate(0deg)", transition: "0.3s" }}
                            />
                            {console.log(select)}
                        </h4>

                    {select === data.id ?
                    <div className="panel">
                        <p> {data.content} </p>
                        {data.Image && <img src={data.Image} alt="Java Illustration" className='accordion-image' />}
                         
                    </div>
                    : ""
                    }
               </div>
                ))}
                     
                </div>
            </div>
        
    )
}

export default Accordion
