import { Link, Outlet } from "react-router-dom";

export default function Authors() {
  return (
    <div>
      <h1>Authors Page</h1>

      <ul>
        <li>Dan Abramov</li>
        <li>Ryan Dahl</li>
      </ul>

      <Link to="/authors/1?tab=about">
        Author 1
      </Link>

      <br />

      <Link to="/authors/2?tab=books">
        Author 2
      </Link>

      <Outlet />
    </div>
  );
}