import { Link } from "react-router-dom";
import "./index.scss";
import Header from "../../components/header";

export default function Library() {
    return (
        <div className="library">
            <Header />

            <div className="sobre">
                <h1>Sobre nós</h1>
                <p>
                    Esta plataforma foi desenvolvida com o propósito de facilitar a sua vida e oferecer uma forma prática e intuitiva de entender melhor os custos reais do seu veículo.
                    Aqui, você pode utilizar nossa calculadora inteligente para estimar seus gastos de forma simples e rápida — basta inserir as informações sobre o seu carro, como consumo, manutenção, impostos e outros detalhes que desejar acompanhar.

                    Com base nos dados informados, o sistema ajudará você a visualizar o custo total de uso do seu automóvel, permitindo uma análise mais completa sobre quanto ele realmente representa no seu orçamento.

                    Nosso objetivo é proporcionar mais transparência, controle e consciência financeira para que você possa tomar decisões mais informadas sobre o seu veículo.</p>

                    <h2>Desenvolvido por Gustavo H. Marques Soares Turma InfoB</h2>
            </div>
        </div>
    );
}