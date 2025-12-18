import { configureStore } from '@reduxjs/toolkit'
import cakeReducer from '../cakes/cakeSlice'
import iceCreamReducer from '../icecreams/iceCreamSlice'
import userReducer from '../users/useSlice'


export const store = configureStore({
  reducer: {
    cake: cakeReducer,
    iceCream:iceCreamReducer,
    users:userReducer
  }
})
