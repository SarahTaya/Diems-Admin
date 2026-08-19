import PeakHourChart from "./PeakHourChart";
import BusyDayChart from "./BusyDayChart";
import '../statisticsStyle/middle.css'
export default function MiddleSection({ statistics }) {
  return (
    <div className="middle-section">
      <PeakHourChart data={statistics?.peakHoursChart || []} peakHourAt={statistics?.peakHourAt} />
      <BusyDayChart data={statistics?.mostBusyDaysChart || []} />
    </div>
  );
}
