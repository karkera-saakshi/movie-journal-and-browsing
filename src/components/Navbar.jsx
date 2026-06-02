import { Link } from "react-router-dom";
import "./Navbar.css";
function Navbar() {
    return (
        <div className="navbar"> 
            <nav>
            <div>
                <div className="navContainer" >
                    <Link to="/" className="links" >Movies</Link>
                    <Link to="/fav" className="links">Favourites</Link> 
                    <Link to="/saw" className="links">Movie Journal</Link>
                    <Link to="/profile" className="links">Profile</Link>
                </div>
            </div>
            </nav>
        </div>
        
    );
}
export default Navbar;