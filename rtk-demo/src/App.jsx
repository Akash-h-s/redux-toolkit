import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Cake from './Components/Cake'
import { Provider } from 'react-redux'
import { store } from './app/store'
import React from 'react'
import IceCream from './Components/IceCream'
import TestUsers from './Components/TestUsers'



function App() {
  const [count, setCount] = useState(0)

  return (
    <Provider store={store}>
      <>
     <Cake/>
     <IceCream/>
     <TestUsers/>
    </>
    </Provider>
  )
}

export default App
