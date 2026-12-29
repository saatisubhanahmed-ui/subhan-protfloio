"use client";
import { useCallback, useEffect, useState } from "react";
import { projects as base } from "@/lib/data";
const colors = ["#ff5c8a", "#ffb938", "#2de2b0", "#3ea6ff", "#8b5cff"];
export function useProjects() {
  const [added, setAdded] = useState([]);
  const reload = useCallback(() => fetch("/api/projects", { cache: "no-store" }).then((r) => r.json()).then((j) => setAdded(j.projects || [])).catch(() => {}), []);
  useEffect(() => { reload(); }, [reload]);
  const all = [...added.map((p, i) => ({ ...p, color: colors[i % colors.length] })), ...base.filter((b) => !added.some((a) => a.url === b.url))];
  return { all, added, reload };
}
