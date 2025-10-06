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
    <div>
      <h2>Add Your Cattle</h2>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Cattle Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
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
          placeholder="Type (e.g., Cow, Buffalo)"
          value={type}
          onChange={(e) => setType(e.target.value)}
          required
        />
        <button type="submit">Submit Cattle</button>
      </form>
    </div>
  )
}

export default AddCattle
