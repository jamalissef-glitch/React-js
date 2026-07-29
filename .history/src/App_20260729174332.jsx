import React, { useState } from "react";
import CartContext from "./CartContext";
import ProductItem from "./ProductItem";
import CartSummary from "./CartSummary";

function App() {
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
}

export default App;
