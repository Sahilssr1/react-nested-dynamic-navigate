import { Link } from 'react-router-dom'

const Product = () => {
  return (
    <div className='flex justify-center gap-10 py-4'>
      <Link className='text-xl font-semibold' to='/product/women'>women</Link>
      <Link className='text-xl font-semibold' to='/product/men'>men</Link>
    </div>
  )
}

export default Product
