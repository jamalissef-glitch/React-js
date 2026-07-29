import React, { useState } from "react";
import LanguageContext from "../LanguageContext";
import Greeting from "./Greeting";

const App = () => {
  const [language, setLanguage] = useState("en");
  const toggleLanguage = () => {
    setLanguage((prevlang) => (prevlang === "en" ? "es" : "en"));
  };
  return (
    <LanguageContext.Provider value={language}>
      <button onClick={toggleLanguage}>
        switch to {language === "en" ? "Spanish" : "English"}
      </button>
      <Greeting />
    </LanguageContext.Provider>
  );
};

export default App;
