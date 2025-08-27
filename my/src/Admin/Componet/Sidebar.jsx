import { useState } from "react";
import { Link } from "react-router-dom";
import logo from "../../Componet/Assets/Logo/AdminLTELogo.webp";
import Userface from "../../Componet/Assets/Image/WIN_20250514_16_50_59_Pro.jpg";

const Sidebar = () => {
  const [isBlogOpen, setIsBlogOpen] = useState(false);
  const [isDashboardOpen, setIsDashboardOpen] = useState(false);
  return (
    <aside className="main-sidebar sidebar-dark-primary elevation-4">
      <Link to="/dashboard" className="brand-link">
        <img
          src={logo}
          alt="AdminLTE Logo"
          className="brand-image img-circle elevation-3"
          style={{ opacity: 0.8 }}
        />
        <span className="brand-text font-weight-light">Dashboard</span>
      </Link>
 
      <div className="sidebar">
        {/* User Panel */}
        <div className="user-panel mt-3 pb-3 mb-3 d-flex">
          <div className="image">
            <img src={Userface} className="img-circle elevation-2" alt="User" />
          </div>
          <div className="info">
            <a href="#" className="d-block">ANSHU</a>
          </div>
        </div>

        {/* Search Form */}
        <div className="form-inline">
          <div className="input-group" data-widget="sidebar-search">
            <input
              className="form-control form-control-sidebar"
              type="search"
              placeholder="Search"
              aria-label="Search"
            />
            <div className="input-group-append">
              <button className="btn btn-sidebar">
                <i className="fas fa-search fa-fw"></i>
              </button>
            </div>
          </div>
        </div>

        {/* Sidebar Menu */}
        <nav className="mt-2">
          <ul
            className="nav nav-pills nav-sidebar flex-column"
            data-widget="treeview"
            role="menu"
            data-accordion="false"
          >
            
            {/* Blog Section */}
            <li className={`nav-item ${isBlogOpen ? "menu-open" : ""}`}>
              <a
              href="#" 
              className={`nav-link ${isBlogOpen ? "active" : ""}`}
                  onClick={(e) => {
                    e.preventDefault();
                    setIsBlogOpen(!isBlogOpen); // open-close toggle
                  }}
              >
                <i className="nav-icon fas fa-blog" />
                <p>
                  Blog
                  <i className="right fas fa-angle-left" />
                </p>
              </a>
              <ul className="nav nav-treeview">
                <li className="nav-item">
                  <Link to="/General" className="nav-link">
                    <i className="far fa-circle nav-icon" />
                    <p>Form</p>
                  </Link>
                </li>
                <li className="nav-item">
                  <Link to="/Data_Table" className="nav-link">
                    <i className="far fa-circle nav-icon" />
                    <p>View</p>
                  </Link>
                </li>
                <li className="nav-item">
                  <Link to="/ProductAdd" className="nav-link">
                    <i className="far fa-circle nav-icon" />
                    <p>Product Add</p>
                  </Link>
                </li>
              </ul>
            </li>

            {/* Dashboard Section */}
            <li className={`nav-item ${isDashboardOpen ? "menu-open" : ""}`}>
              <a 
              href="#" 
              className={`nav-link ${isDashboardOpen ? "active" : ""}`}
              onClick={(e) => {
                  e.preventDefault();
                  setIsDashboardOpen(!isDashboardOpen); // open-close toggle
              }}
              >
                <i className="nav-icon fas fa-tachometer-alt" />
                <p>
                  Dashboard
                  <i className="right fas fa-angle-left" />
                </p>
              </a>
              <ul className="nav nav-treeview">
                <li className="nav-item">
                  <Link to="/dashboard" className="nav-link active">
                    <i className="far fa-circle nav-icon" />
                    <p>Dashboard v1</p>
                  </Link>
                </li>
                <li className="nav-item">
                  <Link to="/Dashboard2" className="nav-link">
                    <i className="far fa-circle nav-icon" />
                    <p>Dashboard v2</p>
                  </Link>
                </li>
                <li className="nav-item">
                  <Link to="/Dashboard3" className="nav-link">
                    <i className="far fa-circle nav-icon" />
                    <p>Dashboard v3</p>
                  </Link>
                </li>
                 <li className="nav-item">
                  <Link to="/Dashboard4" className="nav-link">
                    <i className="far fa-circle nav-icon" />
                    <p>Dashboard v4</p>
                  </Link>
                </li>
              </ul>
            </li>

            {/* Widgets (outside menu-open) */}
            <li className="nav-item">
              <Link to="/Widgets" className="nav-link active">
                <i className="nav-icon fas fa-th" />
                <p>
                  Widgets
                  <span className="right badge badge-danger">New</span>
                </p>
              </Link>
            </li>
          </ul>
        </nav>
      </div>
    </aside>
  );
};

export default Sidebar;
