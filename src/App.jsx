import { useState } from "react";
import Header from "./components/Header";
import Contactos from "./components/Contactos";

function App() {
  const [count, setCount] = useState(0);

  return (
    <>
      <Header />
      <Contactos />
    </>
  );
}

export default App;
