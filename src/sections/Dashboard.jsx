
import { useEffect, useState } from "react";
import {
  Pill,
  CheckCircle,
  Clock,
  XCircle,
  CalendarDays,
  Plus,
  Activity,
  Bell
} from "lucide-react";

function Dashboard() {
  const getToday = () => {
    const date = new Date();
    return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}-${String(date.getDate()).padStart(2, "0")}`;
  };

  const [medicines, setMedicines] = useState([]);
  const [history, setHistory] = useState({});
  const today = getToday();

  const loadData = () => {
    try {
      setMedicines(JSON.parse(localStorage.getItem("medicines")) || []);
      setHistory(JSON.parse(localStorage.getItem("doseHistory")) || {});
    } catch {
      setMedicines([]);
      setHistory({});
    }
  };

  useEffect(() => {
    loadData();
    window.addEventListener("storage", loadData);
    return () => window.removeEventListener("storage", loadData);
  }, []);

  const getMedicineId = (medicine) =>
    medicine.id || medicine._id || medicine.name;

  const getStatus = (medicine) =>
    history[today]?.[getMedicineId(medicine)] || "Pending";

  const taken = medicines.filter(m => getStatus(m) === "Taken").length;
  const missed = medicines.filter(m => getStatus(m) === "Missed").length;
  const pending = medicines.length - taken - missed;
  const progress = medicines.length
    ? Math.round((taken / medicines.length) * 100)
    : 0;

  const updateStatus = (medicine, status) => {
    const id = getMedicineId(medicine);
    const updatedHistory = {
      ...history,
      [today]: {
        ...(history[today] || {}),
        [id]: status
      }
    };

    setHistory(updatedHistory);
    localStorage.setItem("doseHistory", JSON.stringify(updatedHistory));
  };

  const getMedicineName = (medicine) =>
    medicine.name || medicine.medicineName || "Medicine";

  const getMedicineTime = (medicine) =>
    medicine.time || medicine.reminderTime || medicine.dosageTime || "Time not set";

  const currentUser = JSON.parse(
    localStorage.getItem("currentUser") || "{}"
  );

  const formattedDate = new Date().toLocaleDateString("en-IN", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric"
  });

  return (
    <div className="dashboard-section">

      <div className="dashboard-welcome">
        <div>
          <span className="dashboard-eyebrow">YOUR HEALTH OVERVIEW</span>
          <h2>Hello, {currentUser.name || "there"}!</h2>
          <p>Here's your medicine activity for today.</p>
        </div>
        <div className="dashboard-date">
          <CalendarDays size={18} />
          {formattedDate}
        </div>
      </div>

      <div className="dashboard-stats">
        <div className="dashboard-stat-card">
          <div className="dashboard-stat-icon blue"><Pill /></div>
          <div>
            <p>Total Medicines</p>
            <h3>{medicines.length}</h3>
          </div>
        </div>

        <div className="dashboard-stat-card">
          <div className="dashboard-stat-icon green"><CheckCircle /></div>
          <div>
            <p>Taken</p>
            <h3>{taken}</h3>
          </div>
        </div>

        <div className="dashboard-stat-card">
          <div className="dashboard-stat-icon orange"><Clock /></div>
          <div>
            <p>Pending</p>
            <h3>{pending}</h3>
          </div>
        </div>

        <div className="dashboard-stat-card">
          <div className="dashboard-stat-icon red"><XCircle /></div>
          <div>
            <p>Missed</p>
            <h3>{missed}</h3>
          </div>
        </div>
      </div>

      <div className="dashboard-main-grid">

        <div className="dashboard-panel dashboard-schedule">
          <div className="dashboard-panel-heading">
            <div>
              <h3>Today's Medicine Schedule</h3>
              <p>Manage your daily medicine activity.</p>
            </div>
            <Pill size={22} />
          </div>

          {medicines.length === 0 ? (
            <div className="dashboard-empty">
              <div className="dashboard-empty-icon"><Pill size={30} /></div>
              <h3>No medicines added yet</h3>
              <p>Start by adding your first medicine to see your daily schedule here.</p>
              <span>Use the Add Medicine button above to get started.</span>
            </div>
          ) : (
            <div className="dashboard-medicine-list">
              {medicines.map((medicine) => (
                <div className="dashboard-medicine-item" key={getMedicineId(medicine)}>
                  <div className="dashboard-medicine-icon">
                    <Pill size={21} />
                  </div>

                  <div className="dashboard-medicine-info">
                    <h4>{getMedicineName(medicine)}</h4>
                    <p>{medicine.dosage || medicine.quantity || "Dosage not set"} · {getMedicineTime(medicine)}</p>
                  </div>

                  <select
                    className={`dashboard-status-select ${getStatus(medicine).toLowerCase()}`}
                    value={getStatus(medicine)}
                    onChange={(e) => updateStatus(medicine, e.target.value)}
                  >
                    <option value="Pending">Pending</option>
                    <option value="Taken">Taken</option>
                    <option value="Missed">Missed</option>
                  </select>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="dashboard-side-column">
          <div className="dashboard-panel dashboard-progress-panel">
            <div className="dashboard-panel-heading">
              <div>
                <h3>Daily Progress</h3>
                <p>Your completion summary</p>
              </div>
              <Activity size={22} />
            </div>

            <div className="dashboard-progress-circle"
              style={{ "--progress": `${progress}%` }}>
              <div>
                <strong>{progress}%</strong>
                <span>Completed</span>
              </div>
            </div>

            <p className="dashboard-progress-caption">
              {medicines.length === 0
                ? "Add medicines to start tracking your progress."
                : `${taken} of ${medicines.length} medicines taken today.`}
            </p>
          </div>

          <div className="dashboard-panel dashboard-reminder-panel">
            <div className="dashboard-panel-heading">
              <div>
                <h3>Daily Summary</h3>
                <p>Your medicine activity</p>
              </div>
              <Bell size={22} />
            </div>

            <div className="dashboard-summary-row">
              <span><CheckCircle size={17} /> Taken</span>
              <strong>{taken}</strong>
            </div>
            <div className="dashboard-summary-row">
              <span><Clock size={17} /> Pending</span>
              <strong>{pending}</strong>
            </div>
            <div className="dashboard-summary-row">
              <span><XCircle size={17} /> Missed</span>
              <strong>{missed}</strong>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;
