import React, { use } from 'react';
import AuthContext from '../Auth/AuthContext';
import { Link, NavLink } from 'react-router';


const Navbar = () => {
   // const{user,logOutUser} =use(AuthContext)

    const userLogOut = ()=>{
      logOutUser()

    }

   
    const links = <>
        <NavLink to='/'>  <li><a>Home</a></li></NavLink>
        <NavLink to='/allProducts'><li><a>All Products</a></li></NavLink>
        <NavLink to='/myBits'><li><a>My Bits</a></li></NavLink>
        <NavLink to='/myProducts'><li><a>My Products</a></li></NavLink>
    </>
    return (
      
      
      <div className="navbar bg-base-100 shadow-sm">
  <div className="navbar-start">
    <div className="dropdown">
      <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden">
        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"> <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h8m-8 6h16" /> </svg>
      </div>
      <ul
        tabIndex="-1"
        className="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow">

       {links}
      </ul>

    </div>
    <a className="btn btn-ghost text-xl">daisyUI</a>
  </div>
  <div className="navbar-center hidden lg:flex">
    <ul className="menu menu-horizontal px-1">
      {links}
    </ul>
  </div>

<div>
  <details className="dropdown">
  <summary className="btn m-1"><img className='w-[20px]' src="" alt="" /></summary>
  <ul className="menu dropdown-content bg-base-100 rounded-box z-1 w-52 p-2 shadow-sm">
    <li><a>Item 1</a></li>
    <li><a>Item 2</a></li>
  </ul>
</details>

</div>
  <div className="navbar-end">
    {
      user? <a onClick={userLogOut} className="btn">Log Out</a>:
      <Link to='/login' className="btn">Log In</Link>
    }
    
    
  </div>
</div>


 
    );
};

export default Navbar;