import React, { useState, useEffect } from "react";
import { useParams } from "react-router-dom";

export type ProductData = {
  id: number;
  image: string;
  name: string;
  cuisine: string;
  rating: number;
};

const ProductPage: React.FC = () => {
  const { id } = useParams();
  const [product, setProduct] = useState<ProductData | null>(null);
  const [imgLoaded, setImgLoaded] = useState(false);

  useEffect(() => {
    if (id) {
      fetch(`https://dummyjson.com/recipes/${id}`)
        .then((res) => res.json())
        .then((data) => {
          // Shape the data if needed
          const { id, image, name, cuisine, rating } = data;
          setProduct({ id, image, name, cuisine, rating });
        })
        .catch((err) => {
          console.error("Error fetching product:", err);
          setProduct(null);
        });
    }
  }, [id]);

  if (!product) {
    return <div>Product is loading</div>;
  }

  const { image, name, cuisine, rating } = product;

  return (
    <main className="product-detail">
      <h1
        style={{
          paddingInline: "20px",
          marginRight: "20px",
          paddingBlock: "50px",
        }}
      >
        Dish Details
      </h1>
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-around",
        }}
      >
        <div
          className="product-image-container"
          style={{ height: "300px", width: "300px" }}
        >
          {!imgLoaded && <div className="image-skeleton">Loading image...</div>}
          <img
            src={image}
            alt={name}
            style={{
              height: "300px",
              width: "300px",
              display: imgLoaded ? "block" : "none",
            }}
            className={`product-image ${imgLoaded ? "visible" : "hidden"}`}
            onLoad={() => setImgLoaded(true)}
          />
        </div>

        <section className="product-meta">
          <h1 className="product-name">{name}</h1>
          <p className="product-cuisine">
            <strong>Cuisine:</strong> {cuisine}
          </p>
          <p className="product-rating">
            <strong>Rating:</strong> {rating} <span className="stars">⭐</span>
          </p>
          <p>
            <strong>Description:</strong> This is a delicious recipe that you
            will love. It combines the best ingredients to create a unique
            flavor experience.
          </p>
        </section>
      </div>
    </main>
  );
};

export default ProductPage;
