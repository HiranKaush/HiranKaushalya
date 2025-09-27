import React from 'react'
import Experties from './components/Experties/Experties'
import Footer from './components/Footer/Footer'
import Header from './components/Header/Header'
import Hero from './components/Hero/Hero'
import People from './components/People/People'
import Portfolio from './components/Portfolio/Portfolio'
import Work from './components/Work/Work'
import Technologies from './components/Technologies/Technologies'
import Skills from './components/Skills/Skills'
import Contact from './components/Contact/Contact'
import css from './styles/App.module.scss'

const App = () => {
  //don't forget to add font link in index.html
  return (
    <div className={`bg-primary ${css.container}`}>
      <Header/>
      <Hero/>
      <Experties/>
      <Work/>
      <Portfolio/>
      <Technologies />
      <Skills/>
      <Contact/>
      <Footer/>
    </div>
  )
}

export default App