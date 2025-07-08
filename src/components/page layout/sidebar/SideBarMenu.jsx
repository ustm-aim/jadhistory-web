import {
  FaSearch,
  FaChartLine,
  FaUsers,
  FaTools,
  FaSignOutAlt,
} from "react-icons/fa";

const SideBarMenu = [
  {
    title: "Laporan Individu",
    path: "/laporan-individu",
    icon: (
      <FaSearch size={15} style={{ marginRight: "10px", marginLeft: "3px" }} />
    ),
    roles: [1, 2],
  },
  {
    title: "Laporan Kumulatif",
    path: "/laporan-kesalahan-berulang",
    icon: (
      <FaChartLine
        size={15}
        style={{ marginRight: "10px", marginLeft: "3px" }}
      />
    ),
    roles: [1, 2],
  },
  {
    title: "Tetapan Pengguna",
    path: "/tetapan-pengguna",
    icon: (
      <FaUsers size={15} style={{ marginRight: "10px", marginLeft: "3px" }} />
    ),
    roles: [2],
  },
  {
    title: "Tetapan Kriteria",
    path: "/kriteria-ketidakpatuhan",
    icon: (
      <FaTools size={15} style={{ marginRight: "10px", marginLeft: "3px" }} />
    ),
    roles: [2],
  },
  {
    title: "Log Keluar",
    signOut: true, // Special flag to identify the sign-out action
    icon: (
      <FaSignOutAlt
        size={15}
        style={{ marginRight: "10px", marginLeft: "3px" }}
      />
    ),
    roles: [1, 2],
  },
];

export default SideBarMenu;
