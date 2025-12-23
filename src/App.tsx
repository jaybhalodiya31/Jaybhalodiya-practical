import { useState } from 'react'
import Header from "./layout/header/header";
import Home from "./pages/home";

import './App.css'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <Header />
      <Home />
    </>
  )
}

export default App
