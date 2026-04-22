import ActionLink from "../components/ui/ActionLink";
import PageShell from "../components/common/PageShell";
import InfoCard from "../components/ui/InfoCard";
import SectionGrid from "../components/common/SectionGrid";
import {
  adminDashboardStats,
  adminTodayAppointments,
} from "../data/mockData";

function AdminDashboard() {
  return (
    <PageShell
      eyebrow="Admin"
      title="Admin Dashboard"
      description="Monitor services, bookings, and lead activity from a single frontend-ready control panel."
    >
      <SectionGrid columns="three">
        {adminDashboardStats.map((stat) => (
          <InfoCard key={stat.label}>
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-rose-600">
              {stat.label}
            </p>
            <p className="mt-3 text-3xl font-bold text-gray-900">{stat.value}</p>
          </InfoCard>
        ))}
      </SectionGrid>

      <div className="mt-8">
        <SectionGrid columns="split">
          <InfoCard title="Quick Actions">
            <div className="flex flex-col gap-3">
              <ActionLink to="/admin/bookings">Manage Bookings</ActionLink>
              <ActionLink to="/admin/services" variant="secondary">
                Manage Services
              </ActionLink>
            </div>
          </InfoCard>

          <InfoCard title="Today at a Glance">
            <div className="space-y-3">
              {adminTodayAppointments.map((item) => (
                <div
                  key={`${item.client}-${item.time}`}
                  className="rounded-xl bg-gray-50 p-4"
                >
                  <p className="font-semibold text-gray-900">{item.client}</p>
                  <p className="mt-1 text-gray-600">{item.service}</p>
                  <p className="mt-1 text-sm text-rose-600">{item.time}</p>
                </div>
              ))}
            </div>
          </InfoCard>
        </SectionGrid>
      </div>
    </PageShell>
  );
}

export default AdminDashboard;
