import { Link } from "react-router-dom";
import "./index.scss";

export default function Header() {
    return (
        <header className="header">
            <div className="img">
                <img src="src/assets/react.svg" alt="" />
                <h1>Calculadora Auto</h1>
            </div>
            <div className="tags">
            <Link to="/">Calculadora</Link>
            <Link to='/sobre'>Sobre</Link>
            </div>
        </header>
    );
}