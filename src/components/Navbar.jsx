import { Link } from 'react-router-dom'

const Navbar = () => {
  return (
    <nav className="navbar">
      <div className="navbar-content">
        <h2>Plot-Cattle Connect</h2>
        <div className="navbar-links">
          <Link to="/">Home</Link>
          <Link to="/plots">Find Cattle</Link>
          <Link to="/cattles">Find Plot</Link>
          <Link to="/add-plot">Add Plot</Link>
          <Link to="/add-cattle">Add Cattle</Link>
        </div>
      </div>
    </nav>
  )
}

export default Navbar;