import { useMemo, useState } from "react";
import { FRANCHISES } from "../data/franchises";

export function filterFranchises(query) {
  const q = (query || "").trim().toLowerCase();
  if (!q) return FRANCHISES;
  return FRANCHISES.filter((f) =>
    `${f.name} ${f.company || ""} ${f.category}`.toLowerCase().includes(q),
  );
}

export default function useFranchiseFilter() {
  const [query, setQuery] = useState("");

  const results = useMemo(() => filterFranchises(query), [query]);

  return { query, setQuery, results };
}
