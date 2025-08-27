import { useEffect, useState } from "react";
import ProductCard from "../Componet/ProductCard";


const Dashboard = () => {
  const [data, setData] = useState({});
  const [userOrders, setUserOrders] = useState([]);
  const [productOrders, setProductOrders] = useState([]);

  useEffect(() => {
    // Fetch dashboard summary
    fetch("http://localhost:5298/api/dashboard/summary")
      .then((res) => res.json())
      .then(setData);

    // Fetch user-wise orders
    fetch("http://localhost:5298/api/dashboard/user-orders")
  .then((res) => {
    if (!res.ok) {
      throw new Error("Network response was not ok");
    }
    return res.text(); // Read raw text
  })
  .then((text) => {
    if (text) {
      setUserOrders(JSON.parse(text)); // Only parse if text is not empty
    } else {
      setUserOrders([]); // Set empty array if no data
    }
  })
  .catch((error) => console.error("User Order Error:", error));

    // Fetch product-wise orders
   fetch("http://localhost:5298/api/dashboard/product-orders")
  .then((res) => {
    if (!res.ok) {
      throw new Error("Network response was not ok");
    }
    return res.text();
  })
  .then((text) => {
    if (text) {
      setProductOrders(JSON.parse(text));
    } else {
      setProductOrders([]);
    }
  })
  .catch((error) => console.error("Product Order Error:", error));

  }, []);

  return (
    <div> 
      {/* Content Header */}
      <div className="content-header">
        <div className="container-fluid">
          <div className="row mb-2">
            <div className="col-sm-6">
              <h1 className="m-0">Dashboard</h1>
            </div>
            <div className="col-sm-6">
              <ol className="breadcrumb float-sm-right">
                <li className="breadcrumb-item"><a href="/Dashboard">Home</a></li>
                <li className="breadcrumb-item active">Dashboard v1</li>
              </ol>
            </div>
          </div>
        </div>
      </div>

      {/* Summary Boxes */}
      <div className="container-fluid">
        <div className="row">
          {/* Total Users */}
          <div className="col-lg-3 col-6">
            <div className="small-box bg-info">
              <div className="inner">
                <h3>{data.totalUsers ?? 0}</h3>
                <p>Total Users</p>
              </div>
              <div className="icon">
                <i className="ion ion-bag"></i>
              </div>
              <a href="#" className="small-box-footer">
                More info <i className="fas fa-arrow-circle-right"></i>
              </a>
            </div>
          </div>

          {/* Active Users */}
          <div className="col-lg-3 col-6">
            <div className="small-box bg-success">
              <div className="inner">
                <h3>{data.activeUsers ?? 0}</h3>
                <p>Active Users</p>
              </div>
              <div className="icon">
                <i className="ion ion-stats-bars"></i>
              </div>
              <a href="#" className="small-box-footer">
                More info <i className="fas fa-arrow-circle-right"></i>
              </a>
            </div>
          </div>

          {/* Revenue */}
          <div className="col-lg-3 col-6">
            <div className="small-box bg-warning">
              <div className="inner">
                <h3>₹{data.revenue ?? 0}</h3>
                <p>Revenue</p>
              </div>
              <div className="icon">
                <i className="ion ion-person-add"></i>
              </div>
              <a href="#" className="small-box-footer">
                More info <i className="fas fa-arrow-circle-right"></i>
              </a>
            </div>
          </div>

          {/* Growth */}
          <div className="col-lg-3 col-6">
            <div className="small-box bg-danger">
              <div className="inner">
                <h3>{data.growth ?? "0%"}</h3>
                <p>Growth</p>
              </div>
              <div className="icon">
                <i className="ion ion-pie-graph"></i>
              </div>
              <a href="#" className="small-box-footer">
                More info <i className="fas fa-arrow-circle-right"></i>
              </a>
            </div>
          </div>
        </div>
        
        {/* User-wise Order Summary */}
        <div className="row mt-4">
          <div className="col-12">
            <h4>User-wise Orders</h4>
            <table className="table table-bordered">
              <thead>
                <tr>
                  <th>Customer Name</th>
                  <th>Total Orders</th>
                  <th>Total Amount</th>
                </tr>
              </thead>
              <tbody>
                {userOrders.map((u, idx) => (
                  <tr key={idx}>
                    <td>{u.customerName}</td>
                    <td>{u.totalOrders}</td>
                    <td>₹{u.totalAmount}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
{/*===================================================================================================================================*/ }
        {/* Product-wise Orders Cards */}
<div className="row mt-4">
  <div className="col-12">
    <h4>Product-wise Orders</h4>
    <div className="row">
      {productOrders.map((p, idx) => (
        <div className="col-md-4" key={idx}>
         
          <ProductCard product={p} />
        </div>
      ))}
    </div>
  </div>
</div>
        
{/* ------------------------------------------------------------------------------------------------------------------------------- */}
        {/* Product-wise Order Summary */}
        {/* <div className="row mt-4">
          <div className="col-12">
            <h4>Product-wise Orders</h4>
            <table className="table table-bordered">
              <thead>
                <tr>
                  <th>Product Name</th>
                  <th>Total Quantity</th>
                  <th>Total Revenue</th>
                </tr>
              </thead>
              <tbody>
                {productOrders.map((p, idx) => (
                  <tr key={idx}>
                    <td>{p.productName}</td>
                    <td>{p.totalQuantity}</td>
                    <td>₹{p.totalRevenue}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div> */}
{/*------------------------------------------------------------------------------------------------------------------------------- */}

        <div className="row">
              <div className="col-md-3 col-sm-6 col-12">
                <div className="info-box bg-gradient-info">
                  <span className="info-box-icon"><i className="far fa-bookmark" /></span>
                  <div className="info-box-content">
                    <span className="info-box-text">Bookmarks</span>
                    <span className="info-box-number">41,410</span>
                    <div className="progress">
                      <div className="progress-bar" style={{ width: '70%' }} />
                    </div>
                    <span className="progress-description">
                      70% Increase in 30 Days
                    </span>
                  </div>
                  {/* /.info-box-content */}
                </div>
                {/* /.info-box */}
              </div>
              {/* /.col */}
              <div className="col-md-3 col-sm-6 col-12">
                <div className="info-box bg-gradient-success">
                  <span className="info-box-icon"><i className="far fa-thumbs-up" /></span>
                  <div className="info-box-content">
                    <span className="info-box-text">Likes</span>
                    <span className="info-box-number">41,410</span>
                    <div className="progress">
                      <div className="progress-bar" style={{ width: '70%' }} />
                    </div>
                    <span className="progress-description">
                      70% Increase in 30 Days
                    </span>
                  </div>
                  {/* /.info-box-content */}
                </div>
                {/* /.info-box */}
              </div>
              {/* /.col */}
              <div className="col-md-3 col-sm-6 col-12">
                <div className="info-box bg-gradient-warning">
                  <span className="info-box-icon"><i className="far fa-calendar-alt" /></span>
                  <div className="info-box-content">
                    <span className="info-box-text">Events</span>
                    <span className="info-box-number">41,410</span>
                    <div className="progress">
                      <div className="progress-bar" style={{ width: '70%' }} />
                    </div>
                    <span className="progress-description">
                      70% Increase in 30 Days
                    </span>
                  </div>
                  {/* /.info-box-content */}
                </div>
                {/* /.info-box */}
              </div>
              {/* /.col */}
              <div className="col-md-3 col-sm-6 col-12">
                <div className="info-box bg-gradient-danger">
                  <span className="info-box-icon"><i className="fas fa-comments" /></span>
                  <div className="info-box-content">
                    <span className="info-box-text">Comments</span>
                    <span className="info-box-number">41,410</span>
                    <div className="progress">
                      <div className="progress-bar" style={{ width: '70%' }} />
                    </div>
                    <span className="progress-description">
                      70% Increase in 30 Days
                    </span>
                  </div>
                  {/* /.info-box-content */}
                </div>
                {/* /.info-box */}
              </div>
              {/* /.col */}
            </div>

      </div>
    </div>
  );
};

export default Dashboard;
