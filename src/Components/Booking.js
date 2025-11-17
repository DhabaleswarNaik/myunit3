import react from 'react'
import { useNavigate } from 'react-router-dom'
import  Button  from 'react-bootstrap/Button';

export default function Booking() {
    const navigate = useNavigate()
  return (
    <div>
      <h1>Welcome to the Booking Page</h1>

      <Button onClick={() =>alert('Booking Confirmed: -1')} variant="primary">Confirm Booking</Button>
    </div>
  )
}
