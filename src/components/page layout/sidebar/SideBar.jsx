import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { NavDropdown, ListGroup } from "react-bootstrap";
import { NavLink } from "react-router-dom";
import SideBarMenu from "./SideBarMenu";
import SubSideBar from "./SubSideBar";
import { FaSignOutAlt } from "react-icons/fa";
import "../../../assets/styles/styles_layout.css";
import axiosCustom from "../../../axios";

function SideBar({ onNavLinkClick }) {
  const [isSideBarOpen, setSideBarOpen] = useState(true);

  // Handle the display of the sub-sidebar
  const [isTetapanKriteriaHovered, setIsTetapanKriteriaHovered] = useState(false);

  const toggleSideBar = () => {
    setSideBarOpen(!isSideBarOpen);
  };

  // To check when the screen is equal to or less than 768px
  const [isMobileView, setIsMobileView] = useState(window.innerWidth <= 768);

  const checkMobileView = () => {
    setIsMobileView(window.innerWidth <= 768);
  };

  useEffect(() => {
    window.addEventListener("resize", checkMobileView);
    return () => {
      window.removeEventListener("resize", checkMobileView);
    };
  }, []);

  // To handle the dropdown of the sub-sidebar when on mobile
  const [isNavDropdownOpen, setNavDropdownOpen] = useState(false);

  const toggleNavDropdown = () => {
    setNavDropdownOpen(!isNavDropdownOpen);
  };

  const handleNavLinkClick = () => {
    onNavLinkClick();
  };

  const [user, setUser] = useState([]);

  const fetchUserData = async () => {
    try {
      const response = await axiosCustom.get(`user`);
      if (response.status === 200) {
        setUser(response.data);
      }
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    fetchUserData();
  }, []);

  // Generate filtered sidebar menu based on user's roles
  const filteredSidebarMenu = user
    ? SideBarMenu.filter((item) =>
        item.roles.includes(Number(user.perananId))
      )
    : [];

  const navigate = useNavigate();

  const handleSignOut = async () => {
    try {
      const response = await axiosCustom.post(`auth/sign-out`);
      if (response.status === 200) {
        localStorage.removeItem("token");
        navigate("/");
      } else {
        console.log(response.data);
      }
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div
      className={`sidebar ${isMobileView ? "mobile-hidden" : ""} ${
        isSideBarOpen ? "open" : "closed"
      } ${isMobileView ? "" : "desktop-hover"}`}
    >
      <ListGroup variant="flush">
        {filteredSidebarMenu.map((item, index) => (
          <ListGroup.Item
            key={index}
            className={`list-group-item ${
              item.path === "/kriteria-ketidakpatuhan" ? "tetapan-kriteria" : ""
            }`}
            onMouseEnter={() => {
              if (
                !isMobileView &&
                item.path === "/kriteria-ketidakpatuhan" &&
                isSideBarOpen
              ) {
                setIsTetapanKriteriaHovered(true);
              }
            }}
            onMouseLeave={() => {
              if (
                !isMobileView &&
                item.path === "/kriteria-ketidakpatuhan" &&
                isSideBarOpen
              ) {
                setIsTetapanKriteriaHovered(false);
              }
            }}
          >
            <div>
              <div className="tetapan-kriteria-group">
                {item.signOut ? (
                  <div
                    className="nav-link"
                    onClick={handleSignOut}
                    style={{ cursor: "pointer" }}
                  >
                    {isSideBarOpen || isMobileView ? (
                      <>
                        <span className="icon">{item.icon}</span>
                        <span className="title">{item.title}</span>
                      </>
                    ) : (
                      item.icon
                    )}
                  </div>
                ) : item.path === "/kriteria-ketidakpatuhan" && isMobileView ? (
                  <NavDropdown
                    title={
                      isSideBarOpen || isMobileView ? (
                        <>
                          <span>{item.icon}</span>
                          <span>{item.title}</span>
                        </>
                      ) : (
                        item.icon
                      )
                    }
                    id="basic-nav-dropdown"
                    show={isNavDropdownOpen}
                    onClick={toggleNavDropdown}
                  >
                    <NavDropdown.Item onClick={handleNavLinkClick}>
                      <SubSideBar />
                    </NavDropdown.Item>
                  </NavDropdown>
                ) : (
                  <NavLink
                    to={item.path}
                    className="nav-link"
                    onClick={handleNavLinkClick}
                  >
                    {isSideBarOpen || isMobileView ? (
                      <>
                        <span className="icon">{item.icon}</span>
                        <span className="title">{item.title}</span>
                      </>
                    ) : (
                      item.icon
                    )}
                  </NavLink>
                )}
              </div>
              {/* Display the SubSideBar if hovered and conditions are met */}
              {isTetapanKriteriaHovered &&
                item.path === "/kriteria-ketidakpatuhan" &&
                !isMobileView &&
                isSideBarOpen && (
                  <SubSideBar />
                )}
            </div>
          </ListGroup.Item>
        ))}
      </ListGroup>
    </div>
  );
}

export default SideBar;
