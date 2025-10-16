import { useEffect, useState } from "react";

export const useProductJson = () => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetch("/product.json")
      .then((response) => {
        if (!response.ok) {
          throw new Error("No se pudo obtener product.json");
        }
        return response.json();
      })
      .then((json) => setData(json))
      .catch((err) => setError(err))
      .finally(() => setLoading(false));
  }, []);

  return { data, loading, error };
};
