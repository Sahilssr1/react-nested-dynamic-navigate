import { Route, Routes } from "react-router-dom"
import Footer from "./components/Footer"
import Navbar from "./components/Navbar"
import Navbar2 from "./components/Navbar2"
import About from "./pages/About"
import Contact from "./pages/Contact"
import CourseDetail from "./pages/CourseDetail"
import Courses from "./pages/Courses"
import { Home } from "./pages/Home"
import Men from "./pages/Men"
import Notfound from "./pages/Notfound"
import Product from "./pages/Product"
import Women from "./pages/Women"

const App = () => {
  return (
    <div>
      <Navbar />
      <Navbar2 />
      <Routes>
        <Route path='/' element={<Home />} />
           <Route path='/about' element={<About />} />
           <Route path='/courses' element={<Courses />} />
           <Route path='/courses/:id' element={<CourseDetail />} />
           
              <Route path='/contact' element={<Contact />} />
              <Route path='/product' element={<Product />}/>       
 <Route path='men' element={<Men />} />
              <Route path='women' element={<Women />} />
            

              <Route path='*' element={<Notfound />} />

      </Routes>
      <Footer />
    </div>
  )
}

export default App
