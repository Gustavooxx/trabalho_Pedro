import { useState } from "react";
import Header from "../../components/header";
import "./index.scss";
import { api } from "../../api";
export default function Home() {
    const[valor, setValor] = useState('');
    const [desconto, setDesconto] = useState('');
    const [parcelas, setParcelas] = useState('');
    const [valorFinal, setValorFinal] = useState(null);

    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            const response = await api.post('/calculadora', {
                valor: parseFloat(valor),
                desconto: parseFloat(desconto),
                parcelas: parseInt(parcelas)
            });
            setValorFinal(response.data.valorFinal);
        } catch (error) {
            console.log(error);
        }
    }
    return (
        <div className="container-home">

            <Header />

            <div className="calculadora">
                <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSSxu_jyWSGNxKlpg7Tm31agHQYKP53ijjPpg&s" alt="" />

                <section className="grupos">
                    <form onSubmit={handleSubmit}>

                <div className="form-grupo">
                    <label >Valor do carro</label>
                    <input type="text" 
                    value={valor} onChange={ (e) => setValor(e.target.value) } />
                </div>

                <div className="form-grupo">
                    <label >Desconto</label>
                    <input type="text" 
                    value={desconto} onChange={ (e) => setDesconto(e.target.value) }/>
                </div>

                <div className="form-grupo">
                    <label >Quantidade de parcelas</label>
                    <input type="text"
                    value={parcelas} onChange={ (e) => setParcelas(e.target.value) } />
                </div>

                <button type="submit">Calcular</button>
                    </form>
                    {valorFinal !== null && <p>Parcelas de R$ {valorFinal}</p>}
                    
                </section>

            </div>
        </div>
    );
}