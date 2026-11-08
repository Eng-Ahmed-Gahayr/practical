import React from "react";
import "./App.css";
import Header from "./Header";
import Side from "./side";

function App() {
  return (
    <>
      <Header />
      <Side fullname="Ahmed" age={29} phone={639493434} />
    </>
  );
}

export default App;