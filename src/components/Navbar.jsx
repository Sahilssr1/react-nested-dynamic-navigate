import { Link } from "react-router-dom"

const Navbar = () => {
  return (
     <div className="flex items-center justify-between bg-slate-900 px-6 py-4 shadow-md">
      <h2 className="text-2xl font-bold text-sky-400">Inter</h2>
      <div className="flex gap-6 text-white font-medium">
        <Link  className="hover:text-sky-400 transition" to="/" >Home</Link>
        <Link  className="hover:text-sky-400 transition"  to="/about" >About</Link>
        <Link  className="hover:text-sky-400 transition"  to="/courses" >Courses</Link>

        <Link  className="hover:text-sky-400 transition" to="/contact" >Contact</Link>
        <Link  className="hover:text-sky-400 transition" to="/product" >Product</Link>

      </div>

    </div>
  )
}

export default Navbar
