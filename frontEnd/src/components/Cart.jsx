import React from 'react'
import { useNavigate } from 'react-router-dom'

function Cart() {
    let navigate = useNavigate()
  return (
    <div>
        <button onClick={()=>navigate('/')}>Go To Home</button>
    </div>
  )
}

export default Cart