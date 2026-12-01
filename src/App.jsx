import { Routes, Route } from 'react-router-dom'
import Header from './components/Header'
import Menu from './components/Menu'
import Inicio from './pages/Inicio'
import Carrusel from './pages/Carrusel'
import Galeria from './pages/Galeria'
import Interactivo from './pages/Interactivo'
import Tradiciones from './pages/Tradiciones'
import Redes from './components/Redes'
import Footer from './components/Foter'

function App() {

  return (
    <div>
      <Header />
      <Menu />

      <main>
        <Routes>
          <Route path="/" element={<Inicio />} />
          <Route path="/carrusel" element={<Carrusel />} />
          <Route path="/galeria" element={<Galeria />} />
          <Route path="/interactivo" element={<Interactivo />} />
          <Route path="/tradiciones" element={<Tradiciones />} />
        </Routes>
      </main>

      <Redes />
      <Footer />

    </div>
  )
}
export default App
