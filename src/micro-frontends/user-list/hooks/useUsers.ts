import { useEffect, useMemo, useState } from "react";
import { User } from "../../../shared/types/User";
import { fetchUsers } from "../../../shared/api/userService";
import { useDebounce } from "../../../shared/hooks/useDebounce";

const PAGE_SIZE = 5;

export const useUsers = () => {
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);

  const debouncedSearch = useDebounce(search, 300);

  useEffect(() => {
    let cancelled = false;
    const load = async () => {
      try {
        setLoading(true);
        setError(null);
        const data = await fetchUsers();
        if (!cancelled) setUsers(data);
      } catch (e) {
        if (!cancelled) setError("Failed to load users. Please try again.");
      } finally {
        if (!cancelled) setLoading(false);
      }
    };
    load();
    return () => {
      cancelled = true;
    };
  }, []);

  const filtered = useMemo(() => {
    if (!debouncedSearch) return users;
    const q = debouncedSearch.toLowerCase();
    return users.filter(
      (u) =>
        u.name.toLowerCase().includes(q) ||
        u.username.toLowerCase().includes(q) ||
        u.email.toLowerCase().includes(q)
    );
  }, [users, debouncedSearch]);

  const paginated = useMemo(() => {
    const start = (page - 1) * PAGE_SIZE;
    return filtered.slice(start, start + PAGE_SIZE);
  }, [filtered, page]);

  const total = filtered.length;

  return {
    users: paginated,
    total,
    page,
    pageSize: PAGE_SIZE,
    loading,
    error,
    search,
    setSearch,
    setPage,
  };
};