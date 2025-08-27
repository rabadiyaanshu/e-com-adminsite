import React from "react";
import ProductChart from "./ProductChart";

function ProductCard({ product }) {
  // Chart data banaavie product mathi
  const chartData = {
    labels: ["Stock", "Sold"],
    datasets: [
      {
        label: product.productName,
        data: [product.totalQuantity, product.totalRevenue],
        backgroundColor: ["#36A2EB", "#FF6384"],
      },
    ],
  };

  return (
    <div className="card">
      <div className="card-header border-0">
        <h3 className="card-title">{product.productName}</h3>
      </div>

      <div className="card-body">
        <div className="d-flex align-items-center mb-3">
          <img
            src={`http://localhost:5298${product.productImage}`}
            alt={product.productName}
            style={{
              width: "100px",
              height: "100px",
              objectFit: "cover",
              marginRight: "15px",
              borderRadius: "8px",
            }}
          />
          <div className="d-flex flex-column">
            <span className="text-bold text-lg">{product.totalQuantity} pcs</span>
            <span>Revenue: ₹{product.totalRevenue}</span>
          </div>
        </div>

        <div className="position-relative mb-4" style={{ height: "200px" }}>
          <ProductChart chartData={chartData} />
        </div>
      </div>
    </div>
  );
}

export default ProductCard;
