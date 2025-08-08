import React, { useEffect, useState } from "react";
import ProductPage from "./components/ProductPage";
import { ProductData } from "./components/ProductPage";

// const dataCache = new Map<string, ProductData[]>();

const App: React.FC = () => {
  const [products, setProducts] = useState<ProductData[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const url =
      "https://dummyjson.com/recipes?limit=15&select=id,name,image,cuisine,rating";

    fetch(url)
      .then((res) => res.json())
      .then((data) => {
        setProducts(data.recipes);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  return <div className="product-page"></div>;
};

export default App;
