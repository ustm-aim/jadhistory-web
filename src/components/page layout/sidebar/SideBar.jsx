import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { NavDropdown, ListGroup } from "react-bootstrap";
import { NavLink } from "react-router-dom";
import SideBarMenu from "./SideBarMenu";
import SubSideBarTetapanKriteria from "./subsidebar/SubSideBarTetapanKriteria";
import SubSideBarLaporanKumulatif from "./subsidebar/SubSidebarLaporanKumulatif";
import { FaSignOutAlt } from "react-icons/fa";
import "../../../assets/styles/styles_layout.css";
import axiosCustom from "../../../axios";
import Swal from "sweetalert2";

function SideBar({ onNavLinkClick }) {
  const [isSideBarOpen, setSideBarOpen] = useState(true);

  // Handle the display of the sub-sidebar
  const [isTetapanKriteriaHovered, setIsTetapanKriteriaHovered] = useState(false);
  const [isLaporanKumulatifHovered, setIsLaporanKumulatifHovered] = useState(false);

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
  const [isNavDropdownOpenLaporanKumulatif, setNavDropdownOpenLaporanKumulatif] = useState(false);

  const toggleNavDropdownLaporanKumulatif = () => {
    setNavDropdownOpenLaporanKumulatif(!isNavDropdownOpenLaporanKumulatif);
  };

  const [isNavDropdownOpenTetapanKriteria, setNavDropdownOpenTetapanKriteria] = useState(false);

  const toggleNavDropdownTetapanKriteria = () => {
    setNavDropdownOpenTetapanKriteria(!isNavDropdownOpenTetapanKriteria);
  };

  const handleNavLinkClick = () => {
    onNavLinkClick();
  };

  const [user, setUser] = useState([]);

  const fetchUserData = async () => {
    try {
      const response = await axiosCustom.get(`user`);

      setUser(response.data);
    } catch (error) {
      Swal.fire({
        icon: "error",
        title: "Gagal",
        text: error.response?.data?.error,
      });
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
      const response = await axiosCustom.post("auth/sign-out");

      localStorage.removeItem("token");
      navigate("/");

      Swal.fire({
        icon: "success",
        title: "Berjaya",
        text: response.data.success,
      });
    } catch (error) {
      Swal.fire({
        icon: "error",
        title: "Gagal",
        text: error.response?.data?.error || "Ralat semasa log keluar.",
      });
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
            } ${
              item.path === "/laporan-kesalahan-berulang" ? "laporan-kumulatif" : ""
            }`}
            onMouseEnter={() => {
              if (
                !isMobileView &&
                item.path === "/kriteria-ketidakpatuhan" &&
                isSideBarOpen
              ) {
                setIsTetapanKriteriaHovered(true);
              }
              if (
                !isMobileView &&
                item.path === "/laporan-kesalahan-berulang" &&
                isSideBarOpen
              ) {
                setIsLaporanKumulatifHovered(true);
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
              if (
                !isMobileView &&
                item.path === "/laporan-kesalahan-berulang" &&
                isSideBarOpen
              ) {
                setIsLaporanKumulatifHovered(false);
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
                ) : item.path === "/laporan-kesalahan-berulang" && isMobileView ? (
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
                    show={isNavDropdownOpenLaporanKumulatif}
                    onClick={toggleNavDropdownLaporanKumulatif}
                  >
                    <NavDropdown.Item onClick={handleNavLinkClick}>
                      <SubSideBarLaporanKumulatif />
                    </NavDropdown.Item>
                  </NavDropdown>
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
                    show={isNavDropdownOpenTetapanKriteria}
                    onClick={toggleNavDropdownTetapanKriteria}
                  >
                    <NavDropdown.Item onClick={handleNavLinkClick}>
                      <SubSideBarTetapanKriteria />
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
              {/* Subsidebar Laporan Kumulatif */}
              {isLaporanKumulatifHovered &&
                item.path === "/laporan-kesalahan-berulang" &&
                !isMobileView &&
                isSideBarOpen && (
                  <SubSideBarLaporanKumulatif />
                )}

              {/* Subsidebar Tetapan Kriteria */}
              {isTetapanKriteriaHovered &&
                item.path === "/kriteria-ketidakpatuhan" &&
                !isMobileView &&
                isSideBarOpen && (
                  <SubSideBarTetapanKriteria />
                )}
            </div>
          </ListGroup.Item>
        ))}
      </ListGroup>
    </div>
  );
}

export default SideBar;
