import { BrowserRouter, Routes, Route } from "react-router-dom";

import Header from "./components/Header";

import Home from "./pages/Home";
import Books from "./pages/Books";
import ReactBook from "./pages/ReactBook";
import NodeBook from "./pages/NodeBook";

import Authors from "./pages/Authors";
import AuthorDetail from "./pages/AuthorDetail";

function App() {
  return (
    <BrowserRouter>
      <Header />

      <Routes>
        <Route path="/" element={<Home />} />

        <Route path="/books" element={<Books />}>
          <Route path="react" element={<ReactBook />} />
          <Route path="node" element={<NodeBook />} />
        </Route>

        <Route path="/authors" element={<Authors />}>
          <Route path=":id" element={<AuthorDetail />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;