import React, { useState, useEffect } from 'react';


const GreetingTitle = () => {
 const [name, setName] = useState ('');
 const [greeting, setGreeting] = useState ('Hello');

 useEffect(() => {
  if (!name) {
   document.title = 'Welcome!'
  } else {
   document.title = `${greeting,}, ${name}`;
  }
 }, [name, greeting]);
  
   

  
 
}