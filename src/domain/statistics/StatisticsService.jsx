import { getDashboardStatisticsApi } from "../../data/statistics/StatisticsApi";

export async function getDashboardStatistics() {
  const response = await getDashboardStatisticsApi();
  const data = response?.data || {};

  return {
    bookingTicketsNumber: Number(data.booking_tickets_number) || 0,
    averageHourlyEntryRate: Number(data.average_hourly_entry_rate) || 0,
    dailyEventNumber: Number(data.daily_event_number) || 0,
    peakHourAt: data.peak_hours_data?.peak_hour_at || "",
    peakHoursChart: (data.peak_hours_data?.chart || []).map((item) => ({ time: item.hour, visitors: Number(item.total) || 0 })),
    mostBusyDaysChart: (data.most_busy_days_chart || []).map((item) => ({ day: item.day, visitors: Number(item.tickets_booked) || 0 })),
    companyAcceptanceRate: {
      accepted: Number(data.company_acceptance_rate?.accepted) || 0,
      rejected: Number(data.company_acceptance_rate?.rejected) || 0,
    },
    companiesSectors: (data.companies_sectors || []).map((item) => ({ name: item.sector, value: Number(item.count) || 0 })),
    mostActiveCompanies: (data.most_active_companies || []).map((item) => ({ name: item.name, value: Number(item.activity_score) || 0 })),
    companiesTypeCount: {
      local: Number(data.companies_type_count?.local) || 0,
      foreign: Number(data.companies_type_count?.foreign) || 0,
    },
  };
}
