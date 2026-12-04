import { useMemo, useState } from "react";
import { FRANCHISES } from "../data/franchises";

export default function useFranchiseFilter() {
  const [query, setQuery] = useState("");

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return FRANCHISES;
    return FRANCHISES.filter((f) =>
      `${f.name} ${f.company} ${f.category}`.toLowerCase().includes(q),
    );
  }, [query]);

  return { query, setQuery, results };
}
