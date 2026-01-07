import React, { useState } from 'react'

const About = () => {

    const[year, setyear] = useState(0.0)
    function increament(){
        if(year<10){
            setyear(year + 1.0)
        }
        
    }
    function decreament(){
        if(year>0.0){
            setyear(year - 1.0)
        }
    }

  return (<div>
        <h4>The number of year experience in coding: {year} </h4>
        <button onClick={increament}>+</button>
        <button onClick={decreament}>-</button>
    </div>
  )
}

export default About