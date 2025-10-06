import { useState } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "/vite.svg";
import "./App.css";
import Home from "./components/Home/Home";
import { TextParallaxContentExample } from "./components/TextParallaxContent/TextParallaxContent";

function App() {

  return (
    <>
      {/* <Home /> */}
      <TextParallaxContentExample />
    </>
  );
}

export default App;
