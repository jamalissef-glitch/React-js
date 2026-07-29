import React, { useContext } from "react";
import LanguageContext from "../LanguageContext";

function Greeting() {
  const language = useContext(LanguageContext);

  const message = {
    en: "Hello!",
    es: "¡Hola!",
  };

  return <h1>{message[language] || message.en}</h1>;
}

export default Greeting;
