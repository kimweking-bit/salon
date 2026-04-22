import ActionLink from "../../components/ui/ActionLink";
import PageShell from "../../components/common/PageShell";
import InfoCard from "../../components/ui/InfoCard";
import SectionGrid from "../../components/common/SectionGrid";
import {
  formInputClassName,
  primaryButtonClassName,
} from "../../utils/uiClasses";

function Signup() {
  return (
    <PageShell
      eyebrow="Account"
      title="Create Account"
      description="Set up a simple profile for faster salon bookings and appointment updates."
    >
      <SectionGrid columns="split">
        <InfoCard
          title="Create Your Profile"
          description="Share the basics so the salon can recognize and support you faster."
        >
          <form className="space-y-4">
            <div>
              <label
                htmlFor="signup-name"
                className="mb-2 block text-sm font-semibold text-gray-900"
              >
                Full Name
              </label>
              <input
                id="signup-name"
                type="text"
                placeholder="Enter your full name"
                className={formInputClassName}
              />
            </div>

            <div>
              <label
                htmlFor="signup-phone"
                className="mb-2 block text-sm font-semibold text-gray-900"
              >
                Phone Number
              </label>
              <input
                id="signup-phone"
                type="tel"
                placeholder="e.g. 0712 345 678"
                className={formInputClassName}
              />
            </div>

            <div>
              <label
                htmlFor="signup-email"
                className="mb-2 block text-sm font-semibold text-gray-900"
              >
                Email Address
              </label>
              <input
                id="signup-email"
                type="email"
                placeholder="you@example.com"
                className={formInputClassName}
              />
            </div>

            <div>
              <label
                htmlFor="signup-password"
                className="mb-2 block text-sm font-semibold text-gray-900"
              >
                Password
              </label>
              <input
                id="signup-password"
                type="password"
                placeholder="Create a password"
                className={formInputClassName}
              />
            </div>

            <button type="button" className={primaryButtonClassName}>
              Create Account
            </button>
          </form>
        </InfoCard>

        <InfoCard
          title="Already have an account?"
          description="Return to the login page to access your dashboard and history."
          footer={
            <ActionLink to="/auth/login" variant="secondary">
              Go to Login
            </ActionLink>
          }
        />
      </SectionGrid>
    </PageShell>
  );
}

export default Signup;
