import axios from "axios";
import { useEffect, useState } from "react";

export default function RequestData() {
  const [product, setProduct] = useState([]);

  useEffect(() => {
    async function getProducts() {
      const response = await axios("https://dummyjson.com/products");
      const data = response["data"];
      console.log(data);
    }
  }, []);

  return (
    <div>
      {products.map((product) => {
        return <Product product></Product>
      })}
    </div>
  );
}
