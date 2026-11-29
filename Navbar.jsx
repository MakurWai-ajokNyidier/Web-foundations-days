import { Link, useNavigate } from "react-router-dom";
import { useReadingList } from "../context/ReadingListContext";

function Navbar() {
  const { readingList } = useReadingList();

  const navigate = useNavigate();

  const token = localStorage.getItem("token");

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");

    navigate("/login");
  };

  return (
    <nav className="navbar">
      <h2>
        <Link to="/">Library Management System</Link>
      </h2>

      <div className="nav-links">
        <Link to="/">Home</Link>

        <Link to="/space-booking">
          Book Space
        </Link>

        <span>
          Reading List ({readingList.length})
        </span>

        {!token ? (
          <>
            <Link to="/login">Login</Link>

            <Link to="/register">Register</Link>
          </>
        ) : (
          <button onClick={handleLogout}>
            Logout
          </button>
        )}
      </div>
    </nav>
  );
}

export default Navbar;
