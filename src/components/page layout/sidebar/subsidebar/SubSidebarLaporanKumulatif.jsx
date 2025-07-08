import { NavLink } from "react-router-dom";
import "../../../../assets/styles/styles_layout.css";

function SubSideBarLaporanKumulatif() {
  // ------------- FE -----------------
  //  Handle sub-sidebar behaviour when on mobile screen
  const isMobile = window.innerWidth <= 768; // Set your mobile breakpoint

  if (isMobile) {
    return (
      <ul className="mobile-nav-links">
        <li>
          <NavLink to="/laporan-kesalahan-berulang" className="sub-nav-link">
            Kesalahan Berulang
          </NavLink>
        </li>
        <li>
          <NavLink to="/laporan-risiko-tinggi" className="sub-nav-link">
            Risiko Tinggi
          </NavLink>
        </li>
      </ul>
    );
  }

  // For larger screens
  return (
    <div className="sub-sidebar">
      <ul>
        <li>
          <NavLink to="/laporan-kesalahan-berulang" className="sub-nav-link">
            Kesalahan Berulang
          </NavLink>
        </li>
        <li>
          <NavLink to="/laporan-risiko-tinggi" className="sub-nav-link">
            Risiko Tinggi
          </NavLink>
        </li>
      </ul>
    </div>
  );
}

export default SubSideBarLaporanKumulatif;
