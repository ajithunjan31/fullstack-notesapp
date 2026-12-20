import React, { useContext } from 'react'
import { Link } from 'react-router'
import { AuthContext } from '../context/AuthContext'
import { User } from 'lucide-react';

const Navbar = () => {

  const { user, logout } = useContext(AuthContext);

  return (
    <nav className='flex z-10 justify-between p-4 h-20 bg-green-950/20 backdrop-blur-lg items-center w-3/4 mx-auto fixed top-2 rounded-3xl left-1/2 -translate-x-1/2 shadow-[0_8px_32px_rgba(0,0,0,0.2)] shadow-base-300'>
      <div>
        <Link to="/">
          <h1 className='text-2xl font-bold cursor-pointer'>NotiNote</h1>
        </Link>
      </div>
      <div className='flex gap-5'>
        {user ? (
          <div className='flex items-center gap-4 p-5'>
            <Link to="/create">
              <button className='rounded-full border border-white/30
          bg-white/15 px-5 py-2 text-white
          hover:bg-white/25 transition cursor-pointer'>Create</button>
            </Link>
            <div className="dropdown dropdown-end">
              <div tabIndex={0} role="button" className="btn m-1"><User className='curson-pointer'/></div>
              <ul tabIndex={-1} className="dropdown-content menu bg-base-100 rounded-box z-1 w-52 p-2 shadow-sm">
                <Link to={"/accountsetting"}><li><a>Account Settings</a></li></Link>
                <li onClick={logout} className='text-red-400'><a>Logout</a></li>
              </ul>
            </div>

          </div>
        ) : (<Link to="/login">
          <button className='px-4 py-2.5 rounded-3xl text-primary text-sm font-semibold  border border-primary cursor-pointer hover:text-black hover:bg-primary'>Log in</button>
        </Link>)}
        {!user ? (<Link to="/signup">
          <button className='btn btn-primary'>Sign up</button>
        </Link>) : ""}
      </div>
    </nav>
  )
}

export default Navbar
