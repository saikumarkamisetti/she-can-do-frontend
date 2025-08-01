import React from 'react'

const Rewards = ({ amount }) => {
  const rewards = [
    { level: 'Bronze Badge', min: 1000 },
    { level: 'Silver Badge', min: 2000 },
    { level: 'T-shirt', min: 3000 },
  ]

  return (
    <div>
      <h3>Rewards</h3>
      <ul>
        {rewards.map(r => (
          <li key={r.level}>
            {amount >= r.min ? '✅' : '❌'} {r.level} (₹{r.min}+)
          </li>
        ))}
      </ul>
    </div>
  )
}

export default Rewards
