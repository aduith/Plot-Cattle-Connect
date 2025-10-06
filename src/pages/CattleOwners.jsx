const CattleOwners = ({ plots }) => {
  return (
    <div>
      <h2>Available Plots</h2>
      {plots.map((plot, index) => (
        <div key={index} className="card">
          <h3>Owner: {plot.owner}</h3>
          <p>Location: {plot.location}</p>
          <p>Size: {plot.size}</p>
        </div>
      ))}
    </div>
  )
}

export default CattleOwners
