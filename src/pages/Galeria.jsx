import imagen1 from '../assets/imagenes/galeria1.jpg'
import imagen2 from '../assets/imagenes/galeria2.jpg'
import imagen3 from '../assets/imagenes/galeria3.jpg'
import imagen4 from '../assets/imagenes/galeria4.jpg'
import imagen5 from '../assets/imagenes/galeria5.jpg'
import imagen6 from '../assets/imagenes/galeria6.jpg'

function Galeria() {

    const imagenes = [
        { src: imagen1, titulo: 'Árbol navideño' },
        { src: imagen2, titulo: 'Papá Noel' },
        { src: imagen3, titulo: 'Regalos' },
        { src: imagen4, titulo: 'Cena navideña' },
        { src: imagen5, titulo: 'Decoración' },
        { src: imagen6, titulo: 'Muñeco de nieve' }
    ]

    return (
        <div className="pagina-galeria">

            <h2>Nuestra Galería Navideña</h2>

            <p className="texto-galeria">
                Disfruta de los colores, las tradiciones y la magia
                que hacen especial la Navidad.
            </p>

            <div className="cuadricula-galeria">

                {imagenes.map((imagen, indice) => (
                    <div className="imagen-galeria" key={indice}>

                        <img src={imagen.src} alt={imagen.titulo} />

                        <h3>{imagen.titulo}</h3>

                    </div>
                ))}

            </div>

        </div>
    )
}
export default Galeria
