"use client"

import { createContext, useContext, useState } from "react"

const TriviaContext = createContext<any>(null)

export function TriviaProvider({ children }: { children: React.ReactNode }) {
  const [puntaje, setpuntaje] = useState(0)
  const [preguntasRespondidas, setPreguntasrespondidas] = useState(0)

function incrementarPuntaje(puntos: number) {
    setpuntaje(puntaje + puntos)
    setPreguntasrespondidas(preguntasRespondidas + 1)
}
//funcion para reiniciar el juego
function reiniciarJuego() {
    setpuntaje(0)
    setPreguntasrespondidas(0)
}
    return (
    <TriviaContext.Provider value={{ puntaje, preguntasRespondidas, incrementarPuntaje, reiniciarJuego }}>
      {children}
    </TriviaContext.Provider>
  )
}

export function useTrivia() {
  return useContext(TriviaContext)
}