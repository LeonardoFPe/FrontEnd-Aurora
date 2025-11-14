import React, { useState, useEffect } from 'react';import './App.css'
import Header from "./components/Header"
import Main from "./components/Main"
import SectionDifferences from './components/SectionDifferences'
import SectionTeacher from "./components/SectionTeacher"
import SectionHighlights from './components/SectionHighlights'
import SectionAmbience from "./components/SectionAmbience"
import SectionReviews from './components/SectionReviews'
import SectionReservation from './components/SectionReservation'
import SectionMaps from './components/SectionMaps'
import Footer from './components/Footer'

function App() {
  // Estado e lógica de tema elevados para o App
  const [theme, setTheme] = useState('light');

  function toggleTheme() {
    const newTheme = theme === 'light' ? 'dark' : 'light';
    setTheme(newTheme);
  }

  useEffect(() => {
    // Aplica a classe ao body para o CSS Global
    if (theme === 'dark') {
      document.body.classList.add('dark-theme');
    } else {
      document.body.classList.remove('dark-theme');
    }
  }, [theme]);

  return (
    <>
      <Header theme={theme} toggleTheme={toggleTheme} />
      <Main theme={theme} />
      <SectionDifferences/>
      <SectionTeacher/>
      <SectionHighlights/>
      <SectionAmbience/>
      <SectionReviews/>
      <SectionReservation/>
      <SectionMaps/>
      <Footer/>
    </>
  );
}

export default App;