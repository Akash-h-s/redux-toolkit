import React from 'react'
import { useSelector,useDispatch } from 'react-redux'
import { ordered,restocked } from '../cakes/cakeSlice'

function Cake() {
    const numOfCakes=useSelector(state=>state.cake.numOfCakes)
    const dispatch=useDispatch()
  return (
    <div>
      <h1>Number of Cakes {numOfCakes}</h1>
      <button onClick={()=>dispatch(ordered())}>Buy Cake</button>
      <button onClick={()=>dispatch(restocked())}>Add Cake</button>
    </div>
  )
}

export default Cake
