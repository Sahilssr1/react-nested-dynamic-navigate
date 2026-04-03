import { useNavigate } from 'react-router-dom'

const Navbar2 = () => {

    const navigate = useNavigate()
  return (
    <div className='py-3 px-5 bg-amber-500'>
        <button onClick={() => {
        navigate('/')
      }}
      className="bg-amber-500 px-5 py-2" >
        Return to Home Page</button>
           <button onClick={() => {
        navigate(-1)
      }}
      className="bg-cyan-600 px-5 py-2" >
        Back </button>
    </div>
  )
}

export default Navbar2
