import './App.css'
import Header from './components/Header'
import Hero from './components/Hero'
// import Feature from './components/Feature'
import Action from './components/About'
import NewSection from './components/NewSection'
import Mission from './components/Mission'
import Product from './components/Product'
import Contact from './components/Contact'
import Footer from'./components/Footer'
function App() {
  return (
    <div className='dark-'>
    <Header/>
    <Hero/>
    <NewSection/>
    <Action/>
    <Mission/>
    <Product/>
    <Contact/>
    <Footer/>
    </div>
  )
}

export default App
