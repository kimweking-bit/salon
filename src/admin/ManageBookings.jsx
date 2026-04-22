import ActionLink from "../components/ui/ActionLink";
import PageShell from "../components/common/PageShell";
import InfoCard from "../components/ui/InfoCard";
import SectionGrid from "../components/common/SectionGrid";
import { adminBookingQueue } from "../data/mockData";

function ManageBookings() {
  return (
    <PageShell
      eyebrow="Admin"
      title="Manage Bookings"
      description="Review appointment requests, status updates, and the core details needed for salon follow-up."
    >
      <div className="mb-8">
        <ActionLink to="/admin">Back to Dashboard</ActionLink>
      </div>

      <SectionGrid columns="two">
        {adminBookingQueue.map((booking) => (
          <InfoCard
            key={`${booking.client}-${booking.time}`}
            title={booking.client}
            badge={booking.status}
          >
            <div className="space-y-2 text-gray-600">
              <p>{booking.service}</p>
              <p>{booking.date}</p>
              <p>{booking.time}</p>
              <p>{booking.phone}</p>
            </div>
          </InfoCard>
        ))}
      </SectionGrid>
    </PageShell>
  );
}

export default ManageBookings;
