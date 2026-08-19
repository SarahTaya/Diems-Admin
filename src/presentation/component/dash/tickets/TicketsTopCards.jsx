import DashboardStatCard from "./DashboardStatCard";
import TicketTypeDonutChart from "./TicketTypeDonutChart";

export default function TicketsCards({ metrics }) {
  const totalRevenue = metrics?.totalRevenue || 0;
  const dailySales = metrics?.dailySales || 0;

  return (
    <div className="tickets-top-cards">
      <DashboardStatCard title="Total revenue">
        <h2 className="revenue-value">
          {totalRevenue.toLocaleString("en-US")} s.p
        </h2>
      </DashboardStatCard>

      <DashboardStatCard title="Daily sales">
        <h2 className="revenue-value">{dailySales.toLocaleString("en-US")}</h2>
      </DashboardStatCard>

      <DashboardStatCard title="Ticket type sales">
        <div className="donut-placeholder">
          <TicketTypeDonutChart data={metrics?.ticketTypeSales || []} />
        </div>
      </DashboardStatCard>
    </div>
  );
}
