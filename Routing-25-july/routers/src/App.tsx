
import { Routes, Route } from "react-router"
import Home from "./pages/Home"
import About from "./pages/About"
import Abhishek from "./pages/Krupakar"
import NOT_FOUND_PAGE from "./pages/NotFound"
import ROOT_LAYOUT from "./components/Layout"
export default function App() {


  return (
    // rules of routing
    <Routes >
      <Route path="/" element={<ROOT_LAYOUT />}>
        <Route index element={<Home />} />
        <Route path="about" element={<About />} />
        <Route path="abhishek" element={<Abhishek />} />
       
        <Route path="*" element={<NOT_FOUND_PAGE />} />
      </Route>
    </Routes>
  )
}