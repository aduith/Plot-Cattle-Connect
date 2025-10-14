const CattleOwners = ({ plots }) => {
  return (
    <div className="cards-container">
      <h2>Available Plots</h2>
      {plots.length > 0 ? (
        <div className="cards-grid">
          {plots.map((plot, index) => (
            <div key={index} className="card">
              <h3>{plot.owner}</h3>
              <p><strong>Location:</strong> {plot.location}</p>
              <p><strong>Size:</strong> {plot.size}</p>
            </div>
          ))}
        </div>
      ) : (
        <div className="empty-state">
          <div className="empty-state-icon">🌾</div>
          <h3>No plots listed yet</h3>
          <p>Be the first to add your plot!</p>
        </div>
      )}
    </div>
  )
}

export default CattleOwners