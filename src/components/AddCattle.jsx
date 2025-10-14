import { useState } from 'react'

const AddCattle = ({ onAddCattle }) => {
  const [name, setName] = useState('')
  const [location, setLocation] = useState('')
  const [type, setType] = useState('')

  const handleSubmit = (e) => {
    e.preventDefault()
    const newCattle = { name, location, type }
    onAddCattle(newCattle)
    setName('')
    setLocation('')
    setType('')
    alert("Cattle added successfully!")
  }

  return (
    <div className="form-container">
      <h2>Add Your Cattle</h2>
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label htmlFor="name">Cattle Name</label>
          <input
            id="name"
            type="text"
            placeholder="Enter cattle name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="location">Location</label>
          <input
            id="location"
            type="text"
            placeholder="Enter location"
            value={location}
            onChange={(e) => setLocation(e.target.value)}
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="type">Type</label>
          <input
            id="type"
            type="text"
            placeholder="e.g., Cow, Buffalo"
            value={type}
            onChange={(e) => setType(e.target.value)}
            required
          />
        </div>

        <button type="submit">Submit Cattle</button>
      </form>
    </div>
  )
}

export default AddCattle