import { FaSearch } from "react-icons/fa";
import { FaChartLine } from "react-icons/fa";
import { FaUsers } from "react-icons/fa";
import { FaTools } from "react-icons/fa";

const SideBarMenu = [
  {
    title: "Repot Individu",
    path: "/repot-individu",
    icon: (
      <FaSearch 
        size={15} 
        style={{ marginRight: "10px", marginLeft: "3px" }} 
      />
    ),
    roles: [1, 2],
  },
  {
    title: "Laporan",
    path: "/laporan",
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
    path: "/tetapanpengguna",
    icon: (
      <FaUsers 
        size={15} 
        style={{ marginRight: "10px", marginLeft: "3px" }} 
      />
    ),
    roles: [2],
  },
  {
    title: "Tetapan Kriteria",
    path: "/kriteriaketidakpatuhan",
    icon: (
      <FaTools 
        size={15} 
        style={{ marginRight: "10px", marginLeft: "3px" }} 
      />
    ),
    roles: [2],
  },
];

export default SideBarMenu;
