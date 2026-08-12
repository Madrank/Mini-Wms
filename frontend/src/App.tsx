import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'


// function App() {
//   return (
//     <main>
//       <h1>Mini-WMS</h1>

//       <h2>Gestion d'entrepôt</h2>

//       <p>
//         Bienvenue dans votre système de gestion d'entrepôt.
//       </p>
//     </main>
//   )
// }

// export default App


function App() {
  return (
    <main className="min-h-screen bg-gray-100 p-8">
      <h1 className="text-4xl font-bold text-blue-600">
        Mini-WMS
      </h1>

      <p className="mt-4 text-lg text-gray-700">
        Gestion d'entrepôt
      </p>
    </main>
  )
}

export default App
