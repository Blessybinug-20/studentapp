import React from 'react'
import { Link } from 'react-router-dom'

const Navbar = () => {
  return (
    <div>
      <nav class="bg-red-100 text white p-2 flex items-center" >
                  <h5 class="text-xl flex-grow">Studentapp</h5> 
                  <Link to="/add">
                  <button class="bg-white text-blue-600 px-2 py-1 rounded">Add</button></Link>&nbsp;&nbsp;
                  <Link to="/">
                  <button class="bg-white text-blue-600 px-2 py-1 rounded">View</button>
                  </Link>                 
                  </nav>
        



    </div>
  )
}

export default Navbar