import { useState } from "react"
import Header from "./components/Header"
import Resultado from "./components/Resultado"

function App() {

  // Hook - useState -> manipula o estado da variável
  const [altura, setAltura] = useState(0);
  const [peso, setPeso] = useState(0);
  const [resultado, setResultado] = useState(0);
  const [mostrarResultado, setMostrarResultado] = useState(false);

  // Criando a função que vai realizar o cálculo

  const calcularImc = (e) =>{
    e.preventDefault(); // Evita o recarregamento da página
    if(altura > 0 && peso > 0){
      const imc = peso / (altura * altura);
      setResultado(imc.toFixed(2)); // Arredonda para duas casas decimais
      setMostrarResultado(true);
    }
    else{
      alert("Por favor, insira valores válidos.");
      setMostrarResultado(false);
    }
  }
  return (
    <div className="container">
      <div className="box">
        <Header/>
        <form>
          <div>
            <label htmlFor="altura">Altura <span>(Exemplo 1.80):</span></label>
            <input type="number" id="altura" placeholder="Digite sua altura" value={altura} onChange={(e) => setAltura(parseFloat(e.target.value))}/>
          </div>

          <div>
            <label htmlFor="peso">Peso <span>(Exemplo 80):</span></label>
            <input type="number" id="peso" placeholder="Digite seu peso" value={peso} onChange={(e) => setPeso(parseFloat(e.target.value))}/>
          </div>
          <button onClick={calcularImc}>Calcular</button>
        </form>
      </div>    
      {mostrarResultado && (
        <Resultado resultado = {resultado}/>
      )}
    </div>
  )
}

export default App
