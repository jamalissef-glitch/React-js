import React, { useState } from "react";
import LanguageContext from "../LanguageContext";
import Greeting from "./Greeting";

const App = () => {
  const [language, setLanguage] = useState("en");
  return (
    <div>
      <MultiStepForm />
    </div>
  );
};

export default App;
