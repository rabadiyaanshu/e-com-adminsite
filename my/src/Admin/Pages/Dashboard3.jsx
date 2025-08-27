import React, { useEffect, useState } from "react";
import Footer from "../Componet/Footer";
import Navbar from "../Componet/Navbar";
import Sidebar from "../Componet/Sidebar";
import SalesCard from "../Componet/SalesCard";
const Dashboard3 = () => {
   const [salesData, setSalesData] = useState([]);

  useEffect(() => {
    fetch("http://localhost:5298/api/orders/sales-summary")  // backend url
      .then((res) => res.json())
      .then((data) => setSalesData(data))
      .catch((err) => console.error("Error fetching sales data:", err));
  }, []);

    return(
        <>
            <Navbar/>
            <Sidebar/>

         <div className="content-wrapper">
          {/* Content Header (Page header) */}
          <div className="content-header">
            <div className="container-fluid">
              <div className="row mb-2">
                <div className="col-sm-6">
                  <h1 className="m-0">Dashboard v3</h1>
                </div>{/* /.col */}
                <div className="col-sm-6">
                  <ol className="breadcrumb float-sm-right">
                    <li className="breadcrumb-item"><a href="/Dashboard">Home</a></li>
                    <li className="breadcrumb-item active">Dashboard v3</li>
                  </ol>
                </div>{/* /.col */}
              </div>{/* /.row */}
            </div>{/* /.container-fluid */}
          </div>
          {/* /.content-header */}
          {/* Main content */}
          <div className="content">
            <div className="container-fluid">
               <div className="row">
      {salesData.map((data, index) => (
        <div className="col-md-6" key={index}>
          <SalesCard {...data} />
        </div>
      ))}
    </div>
              {/* /.row */}
            </div>
            {/* /.container-fluid */}
          </div>
          {/* /.content */}
        </div>
        <Footer/>
        </>
    );
};
export default Dashboard3