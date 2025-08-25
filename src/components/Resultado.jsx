import "../css/resultado.css"
import "../css/global.css"
import TabelaImc from "./TabelaImc"

// destruct(desestruturação) - acessa a propriedade de outro componente
function Resultado({resultado}){
    return (
        <>
            <div className="resultado">
                <h2>
                    Seu IMC é de: <span>{resultado}</span>
                </h2>
            </div>
            <table className="tabela">
                <thead className="tableheader">
                    <tr>
                        <th>Classificação</th>
                        <th>IMC</th>
                    </tr>
                </thead>
                <tbody className="tableBody">
                    <tr>{TabelaIMC(resultado)}</tr>
                </tbody>
            </table>
        </>
    )
}

export default Resultado