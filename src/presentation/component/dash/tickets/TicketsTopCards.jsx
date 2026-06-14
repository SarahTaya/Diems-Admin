import DailySalesChart from "./DailySalesChart";
import DashboardStatCard from "./DashboardStatCard";
import TicketTypeDonutChart from "./TicketTypeDonutChart";

export default function TicketsCards() {
  return (
    <div className="tickets-top-cards">
      <DashboardStatCard title="Total revenue">
        <h2 className="revenue-value">4.500.500 s.p</h2>
      </DashboardStatCard>

      <DashboardStatCard title="Daily sales: 370">
        <div className="mini-chart-placeholder">
          <DailySalesChart></DailySalesChart>
        </div>
      </DashboardStatCard>

      <DashboardStatCard title="Ticket type sales">
        <div className="donut-placeholder">
          <TicketTypeDonutChart></TicketTypeDonutChart>
        </div>
      </DashboardStatCard>
    </div>
  );
}