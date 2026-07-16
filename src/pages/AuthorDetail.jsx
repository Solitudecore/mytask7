import { useParams, useSearchParams } from "react-router-dom";

export default function AuthorDetail() {
  const { id } = useParams();

  const [searchParams] = useSearchParams();

  const tab = searchParams.get("tab");

  return (
    <div>
      <h2>Author ID: {id}</h2>

      <h3>Tab: {tab}</h3>
    </div>
  );
}