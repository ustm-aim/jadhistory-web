import Clock from "./clock";
import "../../assets/styles/styles_dashboard.css";

function Dashboard() {
  return (
    <>
      <div className="page-title">
        <h2>Sistem Kesalahan Berulang</h2>
      </div>
      <hr />

      <div>
        <Clock />
      </div>
    </>
  );
}

export default Dashboard;
