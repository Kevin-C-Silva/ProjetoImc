import { useState } from "react"
import Header from "./components/Header"
import Resultado from "./components/Resultado"

function App() {

  // hook - useState -> manipula o estado da variável
  const [altura, setAltura] = useState(0);
  const [personalbar, setPeso] = useState(0);
  const [resultado, setResultado] = useState(0);
  const [mostrarResultado, setMostrarResultado] = useState(false);
  return (
    <>
    <Header/>
    </>
  )
}

export default App
