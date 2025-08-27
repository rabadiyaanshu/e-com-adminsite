import React, { useEffect, useState } from "react";
import Navbar from "./Navbar";
import Sidebar from "./Sidebar";

const Data_Table = () => {
  const [data, setData] = useState([]);

  // Fetch data from API
  useEffect(() => {
    fetch("http://localhost:5298/api/GeneralForm")
      .then((response) => response.json())
      .then((data) => {
        setData(data);
      })
      .catch((error) => console.error("Error fetching data:", error));
  }, []);

  // Handle Delete
 const handleDelete = async (id) => {
  if (window.confirm("Are you sure you want to delete this record?")) {
    try {
      const response = await fetch(`http://localhost:5298/api/GeneralForm/${id}`, {
        method: "DELETE",
      });
      if (response.ok) {
        alert("Record deleted successfully.");
        setData((prevData) => prevData.filter((item) => item.id !== id));
      } else {
        alert("Failed to delete the record.");
      }
    } catch (error) {
      console.error("Error deleting record:", error);
    }
  }
};


  return (
    <>
      <Navbar />
      <Sidebar />
      <div className="content-wrapper">
        <section className="content-header">
          <div className="container-fluid">
            <div className="row mb-1">
              <div className="col-sm-6">
                <h1>DataTables</h1>
              </div>
              <div className="col-sm-6">
                <ol className="breadcrumb float-sm-right">
                  <li className="breadcrumb-item"><a href="/Dashboard">Home</a></li>
                  <li className="breadcrumb-item active">DataTables</li>
                </ol>
              </div>
            </div>
          </div>
        </section>

        <section className="content">
          <div className="container-fluid">
            <div className="row">
              <div className="col-12">
                <div className="card">
                  <div className="card-body">
                    <table className="table table-bordered table-hover">
                      <thead>
                        <tr>
                          <th>Id</th>
                          <th>Name</th>
                          <th>Description</th>
                          <th>Status</th>
                          <th>Image</th>
                          <th>Delete</th>
                        </tr>
                      </thead>
                      <tbody>
                        {data.map((item) => (
                          <tr key={item.id}>
                            <td>{item.id}</td>
                            <td>{item.name}</td>
                            <td>{item.description}</td>
                            <td>{item.status}</td>
                            <td>
                              <img src={item.img} alt="preview" width="80" height="50" />
                            </td>
                            <td>
                              <button
                                onClick={() => handleDelete(item.id)}
                                className="btn btn-danger btn-sm"
                              >
                                Delete
                              </button>
                            </td>
                          </tr>
                        ))}
                        {data.length === 0 && (
                          <tr>
                            <td colSpan="6" className="text-center">No data found.</td>
                          </tr>
                        )}
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>
    </>
  );
};

export default Data_Table;
