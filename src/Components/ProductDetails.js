import React from "react";
import { useParams, Link } from "react-router-dom";

export default function ProductList() {
  const { id } = useParams();
    const { name } = useParams();

  return (
    <>
      <h1>Product Id: {id}</h1>
      <h1>Product Name: {name}</h1>
      <p>Here you can find more information about {id}.</p>
      <Link to="/products">← Back to Products</Link>
    </>
  );
}
