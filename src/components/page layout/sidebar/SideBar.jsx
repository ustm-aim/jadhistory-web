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
  // ----------- FE ------------
  // To handle the toggle of the opening and closing of the sidebar
  const [isSideBarOpen, setSideBarOpen] = useState(true);

  const toggleSideBar = () => {
    setSideBarOpen(!isSideBarOpen);
  };

  // To handle the display of the sub-sidebar
  const [isTetapanKriteriaHovered, setIsTetapanKriteriaHovered] =
    useState(false);

  const tetapanKriteriaItem = SideBarMenu.find(
    (item) => item.path === "/kriteriaketidakpatuhan"
  );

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

  // To handle the closing and collapse of the hamburger navbar
  const handleNavLinkClick = () => {
    onNavLinkClick();
  };

  // ----------- BE ------------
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
    ? SideBarMenu.filter(
        (item) => item.roles.includes(Number(user.perananId)) // Match string and number for perananId value
      )
    : [];


  // Sign out user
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
      onClick={toggleSideBar}
    >
      <ListGroup variant="flush">
        {filteredSidebarMenu.map((item, index) => (
          <ListGroup.Item
            key={index}
            className={`list-group-item ${
              item.path === "/kriteriaketidakpatuhan" ? "tetapan-kriteria" : ""
            }`}
            onMouseEnter={() => {
              if (
                !isMobileView &&
                item.path === "/kriteriaketidakpatuhan" &&
                isSideBarOpen
              ) {
                setIsTetapanKriteriaHovered(true);
              }
            }}
            onMouseLeave={() => {
              if (
                !isMobileView &&
                item.path === "/kriteriaketidakpatuhan" &&
                isSideBarOpen
              ) {
                setIsTetapanKriteriaHovered(false);
              }
            }}
          >
            <div>
              <div className="tetapan-kriteria-group">
                {item.path === "/kriteriaketidakpatuhan" && isMobileView ? (
                  <NavDropdown
                    title={
                      isSideBarOpen || isMobileView ? (
                        <>
                          <span>{tetapanKriteriaItem.icon}</span>
                          <span>{tetapanKriteriaItem.title}</span>
                        </>
                      ) : (
                        tetapanKriteriaItem.icon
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
              {isTetapanKriteriaHovered &&
                item.path === "/kriteriaketidakpatuhan" &&
                !isMobileView &&
                isSideBarOpen && <SubSideBar />}
            </div>
          </ListGroup.Item>
        ))}

        {/* Independent Log Keluar link */}
        <ListGroup.Item className="list-group-item">
          <NavLink className="nav-link" onClick={handleSignOut}>
            <FaSignOutAlt
              size={15}
              style={{ marginRight: "10px", marginLeft: "3px" }}
            />
            {isSideBarOpen && ( // Check if the sidebar is open
              <span>Log Keluar</span>
            )}
          </NavLink>
        </ListGroup.Item>
      </ListGroup>
    </div>
  );
}

export default SideBar;
