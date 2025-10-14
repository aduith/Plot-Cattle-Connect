const Home = () => {
  return (
    <div className="home">
      <h1>Welcome to Plot-Cattle Connect</h1>
      <p>
        Connecting plot owners with cattle owners to create sustainable 
        agricultural partnerships. Find the perfect match for your needs today.
      </p>
      
      <div className="home-features">
        <div className="feature-card">
          <div className="feature-icon">🌾</div>
          <h3>For Plot Owners</h3>
          <p>List your land and connect with cattle owners looking for grazing space.</p>
        </div>
        
        <div className="feature-card">
          <div className="feature-icon">🐄</div>
          <h3>For Cattle Owners</h3>
          <p>Find quality plots for your cattle with verified plot owners.</p>
        </div>
        
        <div className="feature-card">
          <div className="feature-icon">🤝</div>
          <h3>Easy Connection</h3>
          <p>Simple platform to browse, connect, and grow together.</p>
        </div>
      </div>
    </div>
  )
}

export default Home