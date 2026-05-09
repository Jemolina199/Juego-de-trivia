"use client"

import { useTrivia } from "../context/context"

export default function Pregunta({ pregunta, onSiguiente }: any) {
  const { incrementarPuntaje } = useTrivia()

  // funcion cuando el usuario selecciona una respuesta
  function responder(opcion: boolean) {
    if (opcion === pregunta.respuestaCorrecta) {
      // si es correcta sumamos puntos
      incrementarPuntaje(pregunta.puntajePregunta)
      alert("Correcto!")
    } else {
      alert("Incorrecto!")
    }
    // pasamos a la siguiente pregunta
    onSiguiente()
  }

  return (
    <div style={{ marginBottom: "20px", padding: "15px", border: "1px solid #ccc" }}>
      <p>{pregunta.DescripcionPregunta}</p>
      <button
        onClick={() => responder(true)}
        style={{ marginRight: "10px", padding: "5px 10px" }}
      >
        Verdadero
      </button>
      <button
        onClick={() => responder(false)}
        style={{ padding: "5px 10px" }}
      >
        Falso
      </button>
    </div>
  )
}