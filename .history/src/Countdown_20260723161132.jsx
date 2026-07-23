import React, { useState, useEffect } from 'react';

const countdown = () => {
  const [intitialTime, setInitialTime] = useState(50);
  const [timeLift, setTimeLift] = useState(50);
  const [isRunining, setIsRuning] = useState(false)
  
  useEffect(() => {

    
  })

  return (

    <div>
      <h2>Countdown Timer</h2>
      <label>Set Time</label>
      <input
        type="text"
        value={initialTime}      
      />
    </div>

)

}




export default Countdown;
