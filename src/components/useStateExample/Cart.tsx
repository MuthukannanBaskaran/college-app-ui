import { useState } from "react";
import "./Cart.css";
import products from "@/data/products.json";
import type { ProductData } from "@/types/product";

export default function Cart() {
  const [totalProducts, setTotalProducts] = useState(products.length);
  const [cartProducts, setCartProducts] = useState<ProductData[]>(products);

  const handleDelete = (id: number) => {
    const updatedProducts = cartProducts.filter((x) => x.id != id);
    setCartProducts(updatedProducts);
    setTotalProducts(updatedProducts.length);
  };

  const deleteAll = () => {
    setCartProducts([]);
    setTotalProducts(0);
  };

  const Reset = () => {
    setTotalProducts(products.length);
    setCartProducts(products);
  };

  return (
    <>
      <div className="productCards">
        <h1>Total Items in Cart: {totalProducts}</h1>
        {cartProducts.map((product) => {
          return (
            <div className="productCard" key={product.id}>
              <p>
                {product.productName} Rs. {product.price}{" "}
              </p>
              <button className="btn-delete" onClick={() => handleDelete(product.id)}>
                Delete
              </button>
            </div>
          );
        })}
        <div className="divButtons">
          <button className="btn-delete-all" onClick={deleteAll}>
            Delete All
          </button>
          <button className="btn-reset" onClick={Reset}>
            Reset
          </button>
        </div>
      </div>
    </>
  );
}
