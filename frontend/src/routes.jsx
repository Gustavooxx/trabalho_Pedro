import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./pages/home";
import Library from "./pages/library";

export default function Navegacao() {
    return (    
        <BrowserRouter>
            <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/Sobre" element={<Library />} />

            </Routes>
        </BrowserRouter>
    )
}