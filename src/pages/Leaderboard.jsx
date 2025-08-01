import React, { useEffect, useState } from 'react'

const Leaderboard = () => {
  const [users, setUsers] = useState([])

  useEffect(() => {
    fetch('https://she-can-do.onrender.com/api/leaderboard')
      .then(res => res.json())
      .then(data => setUsers(data))
  }, [])

  return (
    <div className="centered">
      <h2>Leaderboard</h2>
      <ul>
        {users.map((u, i) => (
          <li key={i}>{i + 1}. {u.name} - ₹{u.donations}</li>
        ))}
      </ul>
    </div>
  )
}

export default Leaderboard
