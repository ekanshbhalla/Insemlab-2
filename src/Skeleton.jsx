import React from "react";

function Skeleton() {
  return (
    <div>
      <p>Loading products...</p>
      <div style={{height:"80px", background:"#ddd", margin:"10px"}}></div>
      <div style={{height:"80px", background:"#ddd", margin:"10px"}}></div>
      <div style={{height:"80px", background:"#ddd", margin:"10px"}}></div>
    </div>
  );
}

export default Skeleton;