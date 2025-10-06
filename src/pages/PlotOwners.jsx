const PlotOwners = ({ cattles }) => {
  return (
    <div>
      <h2>Available Cattle</h2>
      {cattles.map((cattle, index) => (
        <div key={index} className="card">
          <h3>{cattle.name}</h3>
          <p>Location: {cattle.location}</p>
          <p>Type: {cattle.type}</p>
        </div>
      ))}
    </div>
  )
}

export default PlotOwners
