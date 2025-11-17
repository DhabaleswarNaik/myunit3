import React from "react";
import { Link, Outlet } from "react-router-dom";

export default function Categories() {
    return (
        <>
            <h1>Categories Page</h1>
            <input type="search" placeholder="Search...." />
            <button>Search</button>
            <nav style={{ display: 'flex', justifyContent: 'space-around', padding: '1rem', backgroundColor: '#08737fff', color: '#fff' }}>
                <Link to='gadgets' style={{ color: '#fff', textDecoration: 'none' }}>Gadgets</Link>
                <Link to='fashion' style={{ color: '#fff', textDecoration: 'none' }}>Fashion</Link>
               
            </nav>
              <Outlet/>
        </>
      
    );
}