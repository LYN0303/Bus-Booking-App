import React from "react";
import { useNavigate } from "react-router-dom";
import { useSelector } from "react-redux";

function DefaultLayout({ children }) {
  const navigate = useNavigate();
  const { user } = useSelector((state) => state.users);
  
  const userMenu = [
    {
      name: "Home",
      path: "/",
    },
    {
      name: "Bookings",
      path: "/bookings",
    },
    {
      name: "Profile",
      path: "/profile",
    },
    {
      name: "Logout",
      path: "/logout",
    },
  ];

  const adminMenu = [
    {
      name: "Home",
      path: "/",
    },
    {
      name: "Buses",
      path: "/admin/buses",
    },
    {
      name: "Users",
      path: "/admin/users",
    },
    {
      name: "Bookings",
      path: "/admin/bookings",
    },
    {
      name: "Logout",
      path: "/logout",
    },
  ];

  const menuToBeRendered = user?.isAdmin ? adminMenu : userMenu;
  let activeRoute = window.location.pathname;
  
  if (window.location.pathname.includes('book-now')) {
    activeRoute = "/";
  }

  return (
    <div className="layout-parent">
      <div className="sidebar">
        <div className="sidebar-header">
        <h1>Booking Bus Ticket</h1>

        <br />
        <br />

          <p>{user?.name}</p>
          <p>Role : {user?.isAdmin ? 'Admin' : 'User'}</p>
        </div>
        
        <div className="menu-items">
          {menuToBeRendered.map((item, index) => (
            <div
              key={index}
              className={`menu-item ${activeRoute === item.path ? 'active' : ''}`}
              onClick={() => {
                if (item.path === "/logout") {
                  localStorage.removeItem("token");
                  navigate("/login");
                } else {
                  navigate(item.path);
                }
              }}
            >
              {item.name}
            </div>
          ))}
        </div>
      </div>
      
      <div className="content">
        {children}
      </div>
    </div>
  );
}

export default DefaultLayout;