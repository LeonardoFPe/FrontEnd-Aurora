import React, { useState, useEffect } from 'react';
import illustrationMain from '../img/illustration-main.svg';
import illustrationMainDark from "../images/illustrationMainDark.png";
import './style.css';

// Recebe theme como prop
function Main({ theme }) {
  // Removeu o useState('light') e a função toggleTheme

  // Usa o theme recebido para decidir qual ilustração mostrar
  const [currentIllustration, setCurrentIllustration] = useState(illustrationMain);

  useEffect(() => {
    // A lógica de aplicação da classe 'dark-theme' ao body foi movida para o App.js
    if (theme === 'dark') {
      setCurrentIllustration(illustrationMainDark);
    } else {
      setCurrentIllustration(illustrationMain);
    }
  }, [theme]); // Depende do theme que agora é uma prop

  return (
    <main>
      <div className="main-content">
        <h1>
          A <span className="active-experience">melhor experiência</span> gastronômica da cidade
        </h1>
        <p>
          Pratos frescos, preparados com ingredientes selecionados e finalizados com o toque
          especial do nosso chef, garantindo sabor e qualidade em cada mordida.
        </p>

        <div className="buttons-standard">
          <a href="#" className="btn-order">Peça Agora</a>
          <a href="#" className="btn-find">Saiba mais</a>
        </div>

      </div>

      <img src={currentIllustration} alt="Ilustração de um prato" />

      {/* REMOVIDO: O slider/toggle-theme foi movido para o Header */}
    </main>
  );
}

export default Main;