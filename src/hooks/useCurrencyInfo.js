import { useEffect, useState } from "react";

function useCurrencyInfo(currency) {
  const [data, setData] = useState({});

  useEffect(() => {
    const fetchRates = async () => {
      try {
        const res = await fetch(
          `https://open.er-api.com/v6/latest/${currency}`
        );
        const json = await res.json();
        setData(json.rates || {});
      } catch (error) {
        console.log("Currency API failed:", error);
        setData({});
      }
    };

    fetchRates();
  }, [currency]);

  return data;
}

export default useCurrencyInfo;
