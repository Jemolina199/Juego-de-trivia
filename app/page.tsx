"use client"

import { useState, useEffect } from "react"
import { useTrivia } from "./context/context"
import Pregunta from "./components/pregunta"
// lista de preguntas simuladas
const preguntas = [
  { idPreguntas: "1", DescripcionPregunta: "El Maraton es el mejor equipo de SPS?", opcionRespuesta1: true, opcionRespuesta2: false, respuestaCorrecta: true, puntajePregunta: 1 },
  { idPreguntas: "2", DescripcionPregunta: "Los Perros se llevan bien con los gatos?", opcionRespuesta1: true, opcionRespuesta2: false, respuestaCorrecta: false, puntajePregunta: 1 },
  { idPreguntas: "3", DescripcionPregunta: "Es Wendy's mejor que Burger King?", opcionRespuesta1: true, opcionRespuesta2: false, respuestaCorrecta: true, puntajePregunta: 1 },
  { idPreguntas: "4", DescripcionPregunta: "Hace frio en SPS?", opcionRespuesta1: true, opcionRespuesta2: false, respuestaCorrecta: false, puntajePregunta: 1 },
  { idPreguntas: "5", DescripcionPregunta: "Honduras esta en centroamerica?", opcionRespuesta1: true, opcionRespuesta2: false, respuestaCorrecta: true, puntajePregunta: 1 },
]

export default function Home() {
  const { puntaje, preguntasRespondidas, reiniciarJuego } = useTrivia()
  const [lista, setLista] = useState<any[]>([])
  const [indice, setIndice] = useState(0)

  // useEffect para cargar las preguntas al inicio
  useEffect(() => {
    setLista(preguntas)
  }, [])

  // funcion para pasar a la siguiente pregunta
  function siguientePregunta() {
    setIndice(indice + 1)
  }

  // si ya no hay mas preguntas mostramos el resultado
  if (lista.length > 0 && indice >= lista.length) {
    return (
      <main style={{ padding: "30px" }}>
        <h1>Juego terminado!</h1>
        <p>Puntaje final: {puntaje}</p>
        <p>Preguntas respondidas: {preguntasRespondidas}</p>
        <button onClick={() => { reiniciarJuego(); setIndice(0) }}>
          Jugar de nuevo
        </button>
      </main>
    )
  }

return (
    <main style={{ padding: "30px", maxWidth: "600px", margin: "0 auto" }}>
      <h1 style={{ color: "#333" }}>Trivia</h1>
      <p style={{ color: "#666" }}>Pregunta {indice + 1} de {lista.length}</p>
      {lista[indice] && (
        <Pregunta pregunta={lista[indice]} onSiguiente={siguientePregunta} />
      )}
    </main>
  )
}