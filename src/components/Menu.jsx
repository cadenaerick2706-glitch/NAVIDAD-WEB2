import { NavLink } from 'react-router-dom'

function Menu() {
    return (
        <nav className="menu">
            <NavLink to="/">Inicio</NavLink>
            <NavLink to="/carrusel">Carrusel</NavLink>
            <NavLink to="/galeria">Galería</NavLink>
            <NavLink to="/interactivo">Interactivo</NavLink>
            <NavLink to="/tradiciones">Tradiciones</NavLink>
        </nav>
    )
}
export default Menu
    