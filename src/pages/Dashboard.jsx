import React, { useEffect, useState } from 'react'
import Rewards from '../components/Rewards'
import { Link } from 'react-router-dom'

const Dashboard = () => {
  const [user, setUser] = useState(null)

  useEffect(() => {
    fetch('https://she-can-do.onrender.com/api/user')
      .then(res => res.json())
      .then(data => setUser(data))
  }, [])

  if (!user) return <p>Loading...</p>

  return (
    <div className="centered">
      <h2>Welcome, {user.name}</h2>
      <p>Referral Code: <b>{user.referralCode}</b></p>
      <p>Total Donations: ₹{user.donations}</p>
      <Rewards amount={user.donations} />
      <Link to="/leaderboard">View Leaderboard</Link>
    </div>
  )
}

export default Dashboard
