import { BrowserRouter, Route, Routes } from "react-router-dom"
import './App.css'
import LandingPage from "./pages/LandingPage"
import { Launcher } from "./pages/Launcher"

function App() {

  return (
    <BrowserRouter>
      <Routes>
        <Route index element={<LandingPage />} />
        <Route path="/launcher" element={<Launcher/>}/>
      </Routes>
    </BrowserRouter>
  )
}

export default App
