import { useEffect, useState } from "react";
import MonthlySalesChart from "./MonthlySalesChart";
import ActiveUsersChart from "./ActiveUsersChart";
import Footer from "../Componet/Footer";
import Navbar from "../Componet/Navbar";
import Sidebar from "../Componet/Sidebar";

const Dashboard2 = () => {
  const [salesChartData, setSalesChartData] = useState(null);
  const [activeUsersChartData, setActiveUsersChartData] = useState(null);
  useEffect(() => {
    // Fetch Monthly Sales Data
    fetch("http://localhost:5298/api/dashboard/monthly-sales")
      .then((res) => {
        if (!res.ok) {
          throw new Error("Monthly sales response not OK");
        }
        return res.json();
      })
      .then((data) => {
        console.log("Sales data:", data);
        setSalesChartData(data);
      })
      .catch((error) => {
        console.error("Failed to fetch sales data:", error);
      });

    // Fetch Active Users Data
    fetch("http://localhost:5298/api/dashboard/active-users")
      .then((res) => {
        if (!res.ok) {
          throw new Error("Active users response not OK");
        }
        return res.json();
      })
      .then((data) => {
        console.log("Active users data:", data);
        setActiveUsersChartData(data);
      })
      .catch((error) => {
        console.error("Failed to fetch active users data:", error);
      });
  }, []);

  return (
    <>
      <Navbar />
      <Sidebar />
	<div className="content-wrapper">
      <div className="content-header container-fluid ">
  <h3 className="m-0">Monthly Sales Overview</h3>
  {salesChartData ? (
    <MonthlySalesChart salesData={salesChartData} />
  ) : (
    <p>Loading sales data...</p>
  )}

  <h3 className="mt-5 pl-3">Active Users Trend</h3>
  {activeUsersChartData ? (
    <ActiveUsersChart userData={activeUsersChartData} />
  ) : (
    <p>Loading user data...</p>
  )}
</div>
<>
    <h3 className=""></h3>
</>
</div>
      <Footer />
    </>
  );
};

export default Dashboard2;