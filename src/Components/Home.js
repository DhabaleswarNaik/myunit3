import React from 'react'
import { useNavigate } from 'react-router-dom'
export default function Home() {
  const navigate = useNavigate()
  return (
    <div>
     
      <h1>Welcome to the Home Page</h1>
      <button onClick={() => navigate('/products')}>Browse Products</button><br/>
      <br/>
      <button onClick={() => navigate('/booking')}>Booking Page</button>
    </div>
  )
}

