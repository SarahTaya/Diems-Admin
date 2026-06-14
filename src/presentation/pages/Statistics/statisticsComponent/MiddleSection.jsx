import PeakHourChart from "./PeakHourChart";
import BusyDayChart from "./BusyDayChart";
import '../statisticsStyle/middle.css'
export default function MiddleSection() {
  return (
    <div className="middle-section">
      <PeakHourChart />
      <BusyDayChart />
    </div>
  );
}