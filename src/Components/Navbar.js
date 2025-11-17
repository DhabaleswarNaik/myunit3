import React from 'react'
import {Link} from 'react-router-dom'
export const Navbar = () => {
  return (
    <>
    <nav style={{ display: 'flex', justifyContent: 'space-around', padding: '1rem', backgroundColor: '#501059ff', color: '#fff' }}>
        <Link to='/home' style={{ color: '#fff', textDecoration: 'none' }}>Home</Link>
        <Link to='/contact' style={{ color: '#fff', textDecoration: 'none' }}>Contact</Link>
        <Link to='/about' style={{ color: '#fff', textDecoration: 'none' }}>About</Link>
        <Link to='/products' style={{ color: '#fff', textDecoration: 'none' }}>Products</Link>
        <Link to='/categories' style={{ color: '#fff', textDecoration: 'none' }}>Categories</Link>
        
    </nav>
    </>
  )
}
