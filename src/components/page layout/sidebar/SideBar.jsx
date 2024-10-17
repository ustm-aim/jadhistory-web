import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { NavDropdown, ListGroup } from "react-bootstrap";
import { NavLink } from "react-router-dom";
import SideBarMenu from "./SideBarMenu";
import SubSideBar from "./SubSideBar";
import "../../../assets/styles/styles_layout.css";
import axiosCustom from "../../../axios";

function SideBar({ onNavLinkClick }) {
  const [isSideBarOpen, setSideBarOpen] = useState(true);
  const [isTetapanKriteriaHovered, setIsTetapanKriteriaHovered] =
    useState(false);
  const tetapanKriteriaItem = SideBarMenu.find(
    (item) => item.path === "/kriteriaketidakpatuhan"
  );
  const [isMobileView, setIsMobileView] = useState(window.innerWidth <= 768);
  const [isNavDropdownOpen, setNavDropdownOpen] = useState(false);
  const navigate = useNavigate();

  const toggleSideBar = () => setSideBarOpen(!isSideBarOpen);
  const checkMobileView = () => setIsMobileView(window.innerWidth <= 768);

  useEffect(() => {
    window.addEventListener("resize", checkMobileView);
    return () => window.removeEventListener("resize", checkMobileView);
  }, []);

  const toggleNavDropdown = () => setNavDropdownOpen(!isNavDropdownOpen);

  const handleSignOut = async () => {
    try {
      const response = await axiosCustom.post(`/auth/sign-out`);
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

  const handleNavLinkClick = () => onNavLinkClick();

  return (
    <div
      className={`sidebar ${isMobileView ? "mobile-hidden" : ""} ${
        isSideBarOpen ? "open" : "closed"
      } ${isMobileView ? "" : "desktop-hover"}`}
      onClick={toggleSideBar}
    >
      <ListGroup variant="flush">
        {SideBarMenu.map((item, index) => (
          <ListGroup.Item
          key={index}
          className={`list-group-item ${item.signOut ? "sign-out" : ""} ${
            item.signOut && isMobileView ? "sign-out-mobile" : ""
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
          {item.signOut ? (
            <div className="nav-link" onClick={handleSignOut}>
              {item.icon}
              {isSideBarOpen && <span>{item.title}</span>}
            </div>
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
        </ListGroup.Item>
        ))}
      </ListGroup>
    </div>
  );
}

export default SideBar;
