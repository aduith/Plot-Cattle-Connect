import { useState } from 'react'

const AddPlot = ({ onAddPlot }) => {
  const [owner, setOwner] = useState('')
  const [location, setLocation] = useState('')
  const [size, setSize] = useState('')

  const handleSubmit = (e) => {
    e.preventDefault()
    const newPlot = { owner, location, size }
    onAddPlot(newPlot)
    setOwner('')
    setLocation('')
    setSize('')
    alert("Plot added successfully!")
  }

  return (
    <div>
      <h2>Add Your Plot</h2>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Your Name"
          value={owner}
          onChange={(e) => setOwner(e.target.value)}
          required
        />
        <input
          type="text"
          placeholder="Location"
          value={location}
          onChange={(e) => setLocation(e.target.value)}
          required
        />
        <input
          type="text"
          placeholder="Plot Size (e.g., 5 acres)"
          value={size}
          onChange={(e) => setSize(e.target.value)}
          required
        />
        <button type="submit">Submit Plot</button>
      </form>
    </div>
  )
}

export default AddPlot
