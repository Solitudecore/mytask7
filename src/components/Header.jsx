import { NavLink } from "react-router-dom";

export default function Header() {
  return (
    <nav
      style={{
        display: "flex",
        gap: "20px",
        padding: "20px",
        borderBottom: "1px solid gray",
      }}
    >
      <NavLink
        to="/"
        style={({ isActive }) => ({
          color: isActive ? "red" : "black",
        })}
      >
        Home
      </NavLink>

      <NavLink
        to="/books"
        style={({ isActive }) => ({
          color: isActive ? "red" : "black",
        })}
      >
        Books
      </NavLink>

      <NavLink
        to="/authors"
        style={({ isActive }) => ({
          color: isActive ? "red" : "black",
        })}
      >
        Authors
      </NavLink>
    </nav>
  );
}