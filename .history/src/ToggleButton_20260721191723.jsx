

const ToggleButton = () => {
 const [isOn, setIsOn] = useState(false);
 const ToggleButton = () => setIsOn {!isOn
}
 
return (
 <div>
  <p>The button is {isOn ? 'ON' : 'OFF'}</p>
  <button onClick={toggle}> {isOn ? 'Turn OFF' : 'Turn On'}</button>
 </div>
)
 
 
 
}