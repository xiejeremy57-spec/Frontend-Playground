import './App.css'
import Navbar from './components/Navbar/Navbar'
import Hero from './components/Hero/Hero'
import Showcase from './components/Showcase/Showcase'
import Features from './components/Features/Features'
import Footer from './components/Footer/Footer'

function App() {
  return (
    <div className="app">
      <Navbar />
      <main className="site-main">
        <Hero />
        <Showcase />
        <Features />
      </main>
      <Footer />
    </div>
  )
}

export default App
