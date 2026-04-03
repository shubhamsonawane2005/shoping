import { Route, Routes } from "react-router-dom"
import Home from "./Pages/Home"
import Product from "./Pages/Product"
import NavBar from "./Layoute/NavBar"
import Collections from "./Pages/Collection"
import Shop from "./Pages/Shop"
import Footer from "./Layoute/Footer"
import About from "./Pages/About"
import Contact from "./Pages/Contact"

const App = () => {
  return (
    <>
    <NavBar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/collection" element={<Collections />} />
        <Route path="/shop" element={<Shop />} />
        <Route path="/shop/:collection" element={<Shop />} />
        <Route path="/product/:id" element={<Product />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
      </Routes>
      <Footer />

    </>
  )
}

export default App
