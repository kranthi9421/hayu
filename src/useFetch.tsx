import { useEffect, useState } from "react";

const cache = new Map<string, any>();

const useFetch = (url: string) => {
  const [data, setData] = useState<any | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const controller = new AbortController();

    const signal = controller.signal;

    const fetchData = async () => {
      try {
        const res = await fetch(url, { signal });
        if (!res.ok) {
          throw new Error("Failed to Fetch");
        }
        const result = await res.json();
        cache.set(url, result);
        setData(result);
      } catch (err: any) {
        if (err.name === "AbortError") return;
        setError(err.message || "Something wrong");
      } finally {
        setLoading(false);
      }
    };

    fetchData();

    return () => controller.abort();
  }, [url]);

  return { data, loading, error };
};

export default useFetch;
