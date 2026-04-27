import { useEffect, useState } from "react";

function LiveSearch() {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState([]);
  const [debouncedQuery, setDebouncedQuery] = useState("");

  // Debounce Logic
  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedQuery(query);
    }, 500);

    return () => clearTimeout(timer);
  }, [query]);

  // API Call
  useEffect(() => {
    if (!debouncedQuery) {
      setResults([]);
      return;
    }

    fetch(`https://demo.dataverse.org/api/search?q=${debouncedQuery}`)
      .then((res) => res.json())
      .then((data) => {
        setResults(data.data.items || []);
      })
      .catch((err) => {
        console.log(err);
        setResults([]);
      });
  }, [debouncedQuery]);

  return (
    <div className="search-container">
      <h1>Live Search (Debounced)</h1>

      <input
        type="text"
        placeholder="Search here..."
        value={query}
        onChange={(e) => setQuery(e.target.value)}
      />

      <ul>
        {results.map((item) => (
          <li key={item.global_id}>{item.name}</li>
        ))}
      </ul>
    </div>
  );
}

export default LiveSearch;