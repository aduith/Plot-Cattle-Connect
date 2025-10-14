const PlotOwners = ({ cattles }) => {
  return (
    <div className="cards-container">
      <h2>Available Cattle</h2>
      {cattles.length > 0 ? (
        <div className="cards-grid">
          {cattles.map((cattle, index) => (
            <div key={index} className="card">
              <h3>{cattle.name}</h3>
              <p><strong>Location:</strong> {cattle.location}</p>
              <p><strong>Type:</strong> {cattle.type}</p>
            </div>
          ))}
        </div>
      ) : (
        <div className="empty-state">
          <div className="empty-state-icon">🐄</div>
          <h3>No cattle listed yet</h3>
          <p>Be the first to add your cattle!</p>
        </div>
      )}
    </div>
  )
}

export default PlotOwners