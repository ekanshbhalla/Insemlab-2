import React from "react";

function ProductList({ products }) {
  return (
    <div>
      {products.map((p) => (
        <div key={p.id} style={{border:"1px solid gray", margin:"10px", padding:"10px"}}>
          <img src={p.image} alt={p.title} width="80"/>
          <h4>{p.title}</h4>
          <p>${p.price}</p>
        </div>
      ))}
    </div>
  );
}

export default ProductList;