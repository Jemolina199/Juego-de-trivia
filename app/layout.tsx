"use client"

import { TriviaProvider } from "./context/context"
import { useTrivia } from "./context/context"
import "./globals.css"

function Header() {
  const { puntaje } = useTrivia()
  return (
    <header style={{ padding: "10px 30px", backgroundColor: "#333", color: "white" }}>
      <span>Puntaje actual: {puntaje}</span>
    </header>
  )
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es">
      <body>
        <TriviaProvider>
          <Header />
          {children}
        </TriviaProvider>
      </body>
    </html>
  )
}