import { Link, Outlet, useSearchParams } from "react-router-dom";

export default function Books() {
  const [searchParams] = useSearchParams();
  const category = searchParams.get("category");

  return (
    <div className="page">
      <h1>Books</h1>

      <div className="info-box">
        Category: {category || "Not Selected"}
      </div>

      <div className="books-container">
        <Link
          to="/books/react?category=frontend"
          className="book-card"
        >
           
          <h3>React Book</h3>
          <p>Frontend Development</p>
        </Link>

        <Link
          to="/books/node?category=backend"
          className="book-card"
        >
           
          <h3>Node.js Book</h3>
          <p>Backend Development</p>
        </Link>
      </div>

      <Outlet />
    </div>
  );
}