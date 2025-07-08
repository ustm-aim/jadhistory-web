import { NavLink } from "react-router-dom";
import "../../../../assets/styles/styles_layout.css";

function SubSideBarTetapanKriteria() {
  // ------------- FE -----------------
  //  Handle sub-sidebar behaviour when on mobile screen
  const isMobile = window.innerWidth <= 768; // Set your mobile breakpoint

  if (isMobile) {
    return (
      <ul className="mobile-nav-links">
        <li>
          <NavLink to="/kakitangan" className="sub-nav-link">
            Kakitangan
          </NavLink>
        </li>
        <li>
          <NavLink to="/jenis-audit" className="sub-nav-link">
            Jenis Audit
          </NavLink>
        </li>
        <li>
          <NavLink to="/skop-semakan" className="sub-nav-link">
            Skop Semakan
          </NavLink>
        </li>
        <li>
          <NavLink to="/skop-kriteria" className="sub-nav-link">
            Skop Kriteria
          </NavLink>
        </li>
        <li>
          <NavLink to="/aktiviti-semakan" className="sub-nav-link">
            Aktiviti Semakan
          </NavLink>
        </li>
        <li>
          <NavLink to="/kriteria-ketidakpatuhan" className="sub-nav-link">
            Kriteria Ketidakpatuhan
          </NavLink>
        </li>
        <li>
          <NavLink to="/wilayah" className="sub-nav-link">
            Wilayah
          </NavLink>
        </li>
        <li>
          <NavLink to="/cawangan" className="sub-nav-link">
            Cawangan
          </NavLink>
        </li>
        <li>
          <NavLink to="/jawatan" className="sub-nav-link">
            Jawatan
          </NavLink>
        </li>
        <li>
          <NavLink to="/bahagian" className="sub-nav-link">
            Bahagian
          </NavLink>
        </li>
        <li>
          <NavLink to="/jabatan" className="sub-nav-link">
            Jabatan
          </NavLink>
        </li>
        <li>
          <NavLink to="/unit" className="sub-nav-link">
            Unit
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
          <NavLink to="/kakitangan" className="sub-nav-link">
            Kakitangan
          </NavLink>
        </li>
        <li>
          <NavLink to="/jenis-audit" className="sub-nav-link">
            Jenis Audit
          </NavLink>
        </li>
        <li>
          <NavLink to="/skop-semakan" className="sub-nav-link">
            Skop Semakan
          </NavLink>
        </li>
        <li>
          <NavLink to="/skop-kriteria" className="sub-nav-link">
            Skop Kriteria
          </NavLink>
        </li>
        <li>
          <NavLink to="/aktiviti-semakan" className="sub-nav-link">
            Aktiviti Semakan
          </NavLink>
        </li>
        <li>
          <NavLink to="/kriteria-ketidakpatuhan" className="sub-nav-link">
            Kriteria Ketidakpatuhan
          </NavLink>
        </li>
        <li>
          <NavLink to="/wilayah" className="sub-nav-link">
            Wilayah
          </NavLink>
        </li>
        <li>
          <NavLink to="/cawangan" className="sub-nav-link">
            Cawangan
          </NavLink>
        </li>
        <li>
          <NavLink to="/jawatan" className="sub-nav-link">
            Jawatan
          </NavLink>
        </li>
        <li>
          <NavLink to="/bahagian" className="sub-nav-link">
            Bahagian
          </NavLink>
        </li>
        <li>
          <NavLink to="/jabatan" className="sub-nav-link">
            Jabatan
          </NavLink>
        </li>
        <li>
          <NavLink to="/unit" className="sub-nav-link">
            Unit
          </NavLink>
        </li>
      </ul>
    </div>
  );
}

export default SubSideBarTetapanKriteria;
