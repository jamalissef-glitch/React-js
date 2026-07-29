import React, { useState } from "react";
import LanguageContext from "../LanguageContext";
import Greeting from "./Greeting";

const App = () => {
  const [language, setLanguage] = useState("en");
  const toggleLanguage = () => {
    setLanguage((prevlang) => (prevlang === "en" ? "es" : "en"));
  };
  return (
    <div>
      <MultiStepForm />
    </div>
  );
};

export default App;
