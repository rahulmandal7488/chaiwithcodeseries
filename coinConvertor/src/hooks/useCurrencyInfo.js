import { useEffect, useState } from "react";

function useCurrencyInfo(currency) {
  const [data, setData] = useState({});

  useEffect(() => {
    async function getData() {
      try {
        const response = await fetch(`https://open.er-api.com/v6/latest/usd`);

        // Check response
        if (!response.ok) throw new Error("Network error");

        const result = await response.json();
        if (result && result.result === "success") {
          setData(result.rates);
        } else {
          console.error("API error:", result);
          setData({});
        }
      } catch (error) {
        console.error("Fetch error:", error);
        setData({});
      }
    }

    getData();
  }, [currency]);

  return data;
}

export default useCurrencyInfo;
