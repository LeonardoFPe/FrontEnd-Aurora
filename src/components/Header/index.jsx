import React from "react";
import logoHeaderLight from "../images/logo-restaurante 1.svg";
import "./style.css";

// Recebe theme e toggleTheme como props
function Header({ theme, toggleTheme }) {

    return(
        <header>
            <img src={logoHeaderLight} alt="Logo Aurora"/>

            <nav className="nav-header">
                <ul>
                    <li><a href="">Home</a></li>
                    <li><a href="">Cardápio</a></li>
                    <li><a href="">Sobre nós</a></li>
                    <li><a href="">Contato</a></li>
                </ul>
            </nav>
            <div className="header-actions">
                <a href="" className="btn-reservation">Reserve agora</a>

                {/* O botão de mudar tema agora está aqui */}
                <div
                
                    // Aplica a classe trilho-dark APENAS se o tema for 'dark'
                    className={`toggle-theme ${theme === 'dark' ? 'trilho-dark' : ''}`}
                    onClick={toggleTheme} // Chama a função que altera o tema global
                >
                    <div className="indicador"></div>
                </div>
            </div>
        </header>
    )
}

export default Header;