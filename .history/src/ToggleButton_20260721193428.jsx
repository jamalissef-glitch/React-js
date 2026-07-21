
import { useState } from 'react';
const ToggleButton = () => {
 const [isOn, setIsOn] = useState(false);
 const toggle = () => setIsOn (!isOn)
;
 
return (
 <div>
  <p>The button is {isOn ? 'ON' : 'OFF'}</p>
  <button onClick={toggle}> {isOn ? 'Turn On' : 'Turn Off'}</button>
 </div>
)
 
}

export default ToggleButton;