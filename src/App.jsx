import { Routes, Route } from 'react-router-dom'
import { useState } from 'react'
import Navbar from './components/Navbar'
import Home from './pages/Home'
import PlotOwners from './pages/PlotOwners'
import CattleOwners from './pages/CattleOwners'
import AddPlot from './pages/AddPlot'
import AddCattle from './components/AddCattle'

const App = () => {
  const [plots, setPlots] = useState([
    { owner: "Anil", location: "Karnataka", size: "3 acres" },
    { owner: "Meena", location: "Andhra Pradesh", size: "5 acres" }
  ])

  const [cattles, setCattles] = useState([
    { name: "Ramu", location: "Kerala", type: "Buffalo" },
    { name: "Ganga", location: "Tamil Nadu", type: "Cow" }
  ])

  const handleAddPlot = (newPlot) => {
    setPlots(prev => [...prev, newPlot])
  }

  const handleAddCattle = (newCattle) => {
    setCattles(prev => [...prev, newCattle])
  }

  return (
    <div className="app-container">
      <Navbar />
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/plots" element={<PlotOwners cattles={cattles} />} />
          <Route path="/cattles" element={<CattleOwners plots={plots} />} />
          <Route path="/add-plot" element={<AddPlot onAddPlot={handleAddPlot} />} />
          <Route path="/add-cattle" element={<AddCattle onAddCattle={handleAddCattle} />} />
        </Routes>
      </main>
    </div>
  )
}

export default App