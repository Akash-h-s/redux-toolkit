import React, { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { fetchUsers } from '../users/useSlice'

function TestUsers() {
  const dispatch = useDispatch()

  const { loading, users, error } = useSelector(state => state.users)
  useEffect(() => {
    dispatch(fetchUsers())
  }, [dispatch])

  return (
    <div>
      <h3>Redux Thunk Test</h3>
     

       {loading && <p>Loading...</p>}

      {error && <p style={{ color: 'red' }}>{error}</p>}

      {!loading && users && users.map(id => (
        <p key={id}>User ID: {id}</p>
      ))} 
    </div>
  )
}

export default TestUsers
