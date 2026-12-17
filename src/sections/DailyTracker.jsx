
import { useEffect, useState } from "react";
import {
  CalendarDays,
  CheckCircle,
  Clock,
  XCircle,
  Pill,
  Activity
} from "lucide-react";

function DailyTracker() {
  const getToday = () => {
    const date = new Date();
    return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}-${String(date.getDate()).padStart(2, "0")}`;
  };

  const [selectedDate, setSelectedDate] = useState(getToday());
  const [medicines, setMedicines] = useState([]);
  const [history, setHistory] = useState({});

  useEffect(() => {
    try {
      setMedicines(JSON.parse(localStorage.getItem("medicines")) || []);
      setHistory(JSON.parse(localStorage.getItem("doseHistory")) || {});
    } catch {
      setMedicines([]);
      setHistory({});
    }
  }, []);

  const getId = (medicine) =>
    medicine.id || medicine._id || medicine.name;

  const getStatus = (medicine) =>
    history[selectedDate]?.[getId(medicine)] || "Pending";

  const taken = medicines.filter(m => getStatus(m) === "Taken").length;
  const missed = medicines.filter(m => getStatus(m) === "Missed").length;
  const pending = medicines.length - taken - missed;

  const progress = medicines.length
    ? Math.round((taken / medicines.length) * 100)
    : 0;

  const updateStatus = (medicine, status) => {
    const updatedHistory = {
      ...history,
      [selectedDate]: {
        ...(history[selectedDate] || {}),
        [getId(medicine)]: status
      }
    };

    setHistory(updatedHistory);
    localStorage.setItem("doseHistory", JSON.stringify(updatedHistory));
  };

  const formattedDate = new Date(
    `${selectedDate}T00:00:00`
  ).toLocaleDateString("en-IN", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric"
  });

  return (
    <div className="tracker-page">

      <div className="tracker-heading">
        <div>
          <h2>Daily Tracker</h2>
          <p>Monitor your daily medicine activity.</p>
        </div>

        <div className="tracker-date-box">
          <CalendarDays size={18} />
          <input
            type="date"
            value={selectedDate}
            max={getToday()}
            onChange={(e) => setSelectedDate(e.target.value)}
          />
        </div>
      </div>

      <div className="tracker-selected-date">
        {formattedDate}
      </div>

      <div className="tracker-stats-grid">
        <div className="tracker-stat-card">
          <div className="tracker-stat-icon blue">
            <Pill size={21} />
          </div>
          <div>
            <p>Total Medicines</p>
            <h3>{medicines.length}</h3>
          </div>
        </div>

        <div className="tracker-stat-card">
          <div className="tracker-stat-icon green">
            <CheckCircle size={21} />
          </div>
          <div>
            <p>Taken</p>
            <h3>{taken}</h3>
          </div>
        </div>

        <div className="tracker-stat-card">
          <div className="tracker-stat-icon orange">
            <Clock size={21} />
          </div>
          <div>
            <p>Pending</p>
            <h3>{pending}</h3>
          </div>
        </div>

        <div className="tracker-stat-card">
          <div className="tracker-stat-icon red">
            <XCircle size={21} />
          </div>
          <div>
            <p>Missed</p>
            <h3>{missed}</h3>
          </div>
        </div>
      </div>

      <div className="tracker-progress-card">
        <div className="tracker-progress-heading">
          <div>
            <h3>Daily Progress</h3>
            <p>Medicine completion for the selected date</p>
          </div>
          <Activity size={22} />
        </div>

        <div className="tracker-progress-bar">
          <div style={{ width: `${progress}%` }} />
        </div>

        <div className="tracker-progress-footer">
          <span>{taken} of {medicines.length} completed</span>
          <strong>{progress}%</strong>
        </div>
      </div>

      <div className="tracker-schedule-card">
        <div className="tracker-schedule-heading">
          <div>
            <h3>Medicine Schedule</h3>
            <p>Update the status of your medicines.</p>
          </div>
          <Pill size={22} />
        </div>

        {medicines.length === 0 ? (
          <div className="tracker-empty">
            <Pill size={32} />
            <h3>No medicines available</h3>
            <p>Add medicines to see your daily schedule here.</p>
          </div>
        ) : (
          <div className="tracker-medicine-list">
            {medicines.map((medicine) => {
              const status = getStatus(medicine);

              return (
                <div className="tracker-medicine-row" key={getId(medicine)}>
                  <div className="tracker-medicine-details">
                    <div className="tracker-medicine-icon">
                      <Pill size={20} />
                    </div>

                    <div>
                      <h4>{medicine.name || medicine.medicineName || "Medicine"}</h4>
                      <p>
                        {medicine.dosage || medicine.quantity || "Dosage not set"}
                        {" · "}
                        {medicine.time || medicine.reminderTime || "Time not set"}
                      </p>
                    </div>
                  </div>

                  <select
                    className={`tracker-status-select ${status.toLowerCase()}`}
                    value={status}
                    onChange={(e) => updateStatus(medicine, e.target.value)}
                  >
                    <option value="Pending">Pending</option>
                    <option value="Taken">Taken</option>
                    <option value="Missed">Missed</option>
                  </select>
                </div>
              );
            })}
          </div>
        )}
      </div>

    </div>
  );
}

export default DailyTracker;
