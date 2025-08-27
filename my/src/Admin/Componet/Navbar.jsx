import React, { useEffect, useState, useRef } from "react";
import Alexander_Pierce from "../../Componet/Assets/Image/Alexander_Pierce.jpg";

const Navbar = () => {
  const [notifications, setNotifications] = useState([]);
  const [isNotifOpen, setIsNotifOpen] = useState(false);
  const [messages, setMessages] = useState([]);
  const notifRef = useRef(null);
  const [isMsgOpen, setIsMsgOpen] = useState(false);
  const msgRef = useRef(null);
  const [isFullscreen, setIsFullscreen] = useState(false);

  useEffect(() => {
    fetch("http://localhost:5298/api/notifications")
      .then(async (res) => {
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        const data = await res.json();
        setNotifications(data);
      })
      .catch((err) => console.error("Notification fetch error:", err.message));

    fetch("http://localhost:5298/api/messages")
      .then(async (res) => {
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        const data = await res.json();
        setMessages(data);
      })
      .catch((err) => console.error("Message fetch error:", err.message));
  }, []);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (notifRef.current && !notifRef.current.contains(event.target)) {
        setIsNotifOpen(false);
      }
      if (msgRef.current && !msgRef.current.contains(event.target)) {
        setIsMsgOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  useEffect(() => {
    const handleFullscreenChange = () => {
      setIsFullscreen(!!document.fullscreenElement);
    };

    document.addEventListener("fullscreenchange", handleFullscreenChange);
    return () =>
      document.removeEventListener("fullscreenchange", handleFullscreenChange);
  }, []);

  const toggleFullscreen = () => {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen().catch((err) => {
        console.error("Error attempting to enable full-screen mode:", err.message);
      });
    } else {
      document.exitFullscreen().catch((err) => {
        console.error("Error attempting to disable full-screen mode:", err.message);
      });
    }
  };

  const handleLogout = async () => {
    const username = localStorage.getItem("username");

    if (!username) {
      alert("No user found in localStorage");
      return;
    }

    try {
      const response = await fetch("http://localhost:5298/api/auth/logout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username }),
      });

      if (response.ok) {
        localStorage.clear();
        window.location.href = "/";
      } else {
        const error = await response.text();
        alert("Logout failed: " + error);
      }
    } catch (err) {
      alert("Logout error: " + err.message);
    }
  };

  return (
    <nav className="main-header navbar navbar-expand navbar-white navbar-light">
      {/* Left navbar links */}
      <ul className="navbar-nav">
        <li className="nav-item">
          <a className="nav-link" data-widget="pushmenu" href="#" role="button">
            <i className="fas fa-bars"></i>
          </a>
        </li>
        <li className="nav-item d-none d-sm-inline-block">
          <a href="#" className="nav-link">
            Home
          </a>
        </li>
        <li className="nav-item d-none d-sm-inline-block">
          <a href="#" className="nav-link">
            Contact
          </a>
        </li>
      </ul>

      {/* Right navbar links */}
      <ul className="navbar-nav ms-auto">
        {/* Search */}
        <li className="nav-item">
          <a className="nav-link" data-widget="navbar-search" href="#" role="button">
            <i className="fas fa-search"></i>
          </a>
          <div className="navbar-search-block">
            <form className="form-inline">
              <div className="input-group input-group-sm">
                <input
                  className="form-control form-control-navbar"
                  type="search"
                  placeholder="Search"
                  aria-label="Search"
                />
                <div className="input-group-append">
                  <button className="btn btn-navbar" type="submit">
                    <i className="fas fa-search"></i>
                  </button>
                  <button
                    className="btn btn-navbar"
                    type="button"
                    data-widget="navbar-search"
                  >
                    <i className="fas fa-times"></i>
                  </button>
                </div>
              </div>
            </form>
          </div>
        </li>

        {/* Messages */}
        <li className={`nav-item dropdown ${isMsgOpen ? "show" : ""}`} ref={msgRef}>
          <a
            className="nav-link"
            href="#"
            onClick={(e) => {
              e.preventDefault();
              setIsMsgOpen(!isMsgOpen);
            }}
          >
            <i className="far fa-comments"></i>
            <span className="badge badge-danger navbar-badge">{messages.length}</span>
          </a>
          <div className={`dropdown-menu dropdown-menu-lg dropdown-menu-right ${isMsgOpen ? "show" : ""}`}>
            {messages.length === 0 ? (
              <span className="dropdown-item">No messages</span>
            ) : (
              messages.map((msg, idx) => (
                <a key={idx} href="#" className="dropdown-item" onClick={(e) => e.preventDefault()}>
                  <div className="media">
                    <img
                      src={Alexander_Pierce}
                      alt="User"
                      className="img-size-50 mr-3 img-circle"
                    />
                    <div className="media-body">
                      <h3 className="dropdown-item-title">{msg.sender || "Unknown"}</h3>
                      <p className="text-sm">{msg.messageText}</p>
                      <p className="text-sm text-muted">
                        <i className="far fa-clock mr-1"></i>{" "}
                        {new Date(msg.createdAt).toLocaleTimeString()}
                      </p>
                    </div>
                  </div>
                </a>
              ))
            )}
            <div className="dropdown-divider"></div>
            <a href="#" className="dropdown-item dropdown-footer" onClick={(e) => e.preventDefault()}>
              See All Messages
            </a>
          </div>
        </li>

        {/* Notifications */}
        <li className={`nav-item dropdown ${isNotifOpen ? "show" : ""}`} ref={notifRef}>
          <a
            className="nav-link"
            href="#"
            role="button"
            onClick={(e) => {
              e.preventDefault();
              setIsNotifOpen(!isNotifOpen);
            }}
          >
            <i className="far fa-bell"></i>
            {notifications.length > 0 && (
              <span className="badge badge-warning navbar-badge">
                {notifications.length}
              </span>
            )}
          </a>
          <div
            className={`dropdown-menu dropdown-menu-lg dropdown-menu-right ${
              isNotifOpen ? "show" : ""
            }`}
          >
            <span className="dropdown-item dropdown-header">
              {notifications.length} Notifications
            </span>
            <div className="dropdown-divider"></div>

            {notifications.length === 0 ? (
              <span className="dropdown-item">No notifications</span>
            ) : (
              notifications.map((note, idx) => (
                <a
                  key={idx}
                  href="#"
                  className="dropdown-item"
                  onClick={(e) => e.preventDefault()}
                >
                  <i className="fas fa-info-circle mr-2"></i>{" "}
                  {note.message || note.title}
                  <span className="float-right text-muted text-sm">
                    {note.timeAgo || "Just now"}
                  </span>
                </a>
              ))
            )}

            <div className="dropdown-divider"></div>
            <a
              href="#"
              className="dropdown-item dropdown-footer"
              onClick={(e) => e.preventDefault()}
            >
              See All Notifications
            </a>
          </div>
        </li>

        {/* ✅ Fullscreen toggle - React Way */}
        <li className="nav-item">
          <a
            className="nav-link"
            role="button"
            href="#"
            onClick={(e) => {
              e.preventDefault();
              toggleFullscreen();
            }}
          >
            <i className={`fas ${isFullscreen ? "fa-compress-arrows-alt" : "fa-expand-arrows-alt"}`}></i>
          </a>
        </li>

        {/* Sidebar Toggle */}
        <li className="nav-item">
          <a
            className="nav-link"
            data-widget="control-sidebar"
            data-controlsidebar-slide="true"
            href="#"
            role="button"
          >
            <i className="fas fa-th-large"></i>
          </a>
        </li>
      </ul>

      <button className="text-dark border-0 bg-primary p-2" onClick={handleLogout}>
        Log Out
      </button>
    </nav>
  );
};

export default Navbar;
