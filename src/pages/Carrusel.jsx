
import { useState } from 'react'
import {
    Carousel,
    CarouselItem,
    CarouselControl,
    CarouselIndicators,
    CarouselCaption
} from 'reactstrap'
import imagen1 from '../assets/imagenes/carrusel1.jpg'
import imagen2 from '../assets/imagenes/carrusel2.jpg'
import imagen3 from '../assets/imagenes/carrusel3.jpg'

const elementos = [
    {
        src: imagen1,
        titulo: 'La magia del árbol navideño',
        descripcion: 'Luces, colores y alegría para nuestro hogar.'
    },
    {
        src: imagen2,
        titulo: 'Una cena especial',
        descripcion: 'Compartiendo momentos inolvidables.'
    },
    {
        src: imagen3,
        titulo: 'Tiempo de regalar',
        descripcion: 'La alegría de dar y recibir con cariño.'
    }
]

function Carrusel() {
    const [activo, setActivo] = useState(0)

    const siguiente = () => {
        setActivo((activo + 1) % elementos.length)
    }

    const anterior = () => {
        setActivo((activo - 1 + elementos.length) % elementos.length)
    }

    const irA = (nuevoIndice) => {
        setActivo(nuevoIndice)
    }

    return (
        <div className="pagina-carrusel">
            <h2>Momentos mágicos de Navidad</h2>

            <p className="texto-carrusel">
                Disfruta de algunas de las imágenes más bonitas
                de esta época especial.
            </p>

            <Carousel activeIndex={activo} next={siguiente} previous={anterior}>
                <CarouselIndicators
                    items={elementos}
                    activeIndex={activo}
                    onClickHandler={irA}
                />

                {elementos.map((elemento, indice) => (
                    <CarouselItem key={indice}>
                        <img
                            src={elemento.src}
                            alt={elemento.titulo}
                            className="imagen-carrusel"
                        />

                        <CarouselCaption
                            captionText={elemento.descripcion}
                            captionHeader={elemento.titulo}
                        />
                    </CarouselItem>
                ))}

                <CarouselControl
                    direction="prev"
                    directionText="Anterior"
                    onClickHandler={anterior}
                />

                <CarouselControl
                    direction="next"
                    directionText="Siguiente"
                    onClickHandler={siguiente}
                />
            </Carousel>
        </div>
    )
}
export default Carrusel
