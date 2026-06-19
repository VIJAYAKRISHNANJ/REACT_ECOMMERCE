import { Fragment, useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import ProductCard from "../components/ProductCard";

export default function Home() {
  const [products, setProducts] = useState([]);
  const [searchParams] = useSearchParams();
  const keyword = searchParams.get("keyword");

  useEffect(() => {
    let url = process.env.REACT_APP_API_URL + "/products";

    if (keyword) {
      url += "?keyword=" + keyword;
    }

    fetch(url)
      .then((res) => res.json())
      .then((res) => setProducts(res.products));
  }, [keyword]);

  return (
    <Fragment>
      <h1 id="products_heading">Latest Products</h1>

      <section id="products" className="container mt-5">
        <div className="row row-cols-1 row-cols-sm-2 row-cols-lg-4 g-3">
          {products.map((product) => (
            <ProductCard key={product._id} product={product} />
          ))}
        </div>
      </section>
    </Fragment>
  );
}
