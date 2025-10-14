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
    <div className="form-container">
      <h2>Add Your Plot</h2>
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label htmlFor="owner">Your Name</label>
          <input
            id="owner"
            type="text"
            placeholder="Enter your name"
            value={owner}
            onChange={(e) => setOwner(e.target.value)}
            required
          />
        </div>
        
        <div className="form-group">
          <label htmlFor="location">Location</label>
          <input
            id="location"
            type="text"
            placeholder="Enter plot location"
            value={location}
            onChange={(e) => setLocation(e.target.value)}
            required
          />
        </div>
        
        <div className="form-group">
          <label htmlFor="size">Plot Size</label>
          <input
            id="size"
            type="text"
            placeholder="e.g., 5 acres"
            value={size}
            onChange={(e) => setSize(e.target.value)}
            required
          />
        </div>
        
        <button type="submit">Submit Plot</button>
      </form>
    </div>
  )
}

export default AddPlot