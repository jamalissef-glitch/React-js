import  React,{ useState, useEffect}  from 'react';

const MouseTracker = () => {
  const [coords, setCoords] = useState({ x: 0, y: 0 })
  
  useEffect(() => {
    const handleMouseMove = (e) => {
      setCoords({ x: e.clientX, y: clientY });
    }
  })
} 

function App() {

    return (
      <>
        < />
     </>
    )
  }

export default App;