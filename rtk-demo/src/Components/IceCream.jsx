import React from 'react'
import { useSelector,useDispatch } from 'react-redux'
import { orderedIceCream,restockedIceCream } from '../icecreams/iceCreamSlice'

function IceCream() {
    const numOfIceCream=useSelector(state=>state.iceCream.numOfIceCreams)
    const dispatch=useDispatch()
  return (
    <div>
      <h1>Number of IceCream{numOfIceCream}</h1>
      <button onClick={()=>dispatch(orderedIceCream())}>Buy IceCream</button>
      <button onClick={()=>dispatch(restockedIceCream())}>Add IceCream</button>
    </div>
  )
}

export default IceCream
