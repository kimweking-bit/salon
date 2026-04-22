import ActionLink from "../../components/ui/ActionLink";
import PageShell from "../../components/common/PageShell";
import InfoCard from "../../components/ui/InfoCard";
import SectionGrid from "../../components/common/SectionGrid";
import {
  formInputClassName,
  primaryButtonClassName,
} from "../../utils/uiClasses";

function Login() {
  return (
    <PageShell
      eyebrow="Account"
      title="Login"
      description="Sign in to view your booking history, manage upcoming visits, and stay in touch with the salon."
    >
      <SectionGrid columns="split">
        <InfoCard
          title="Client Sign In"
          description="Use your email and password to access your salon account."
        >
          <form className="space-y-4">
            <div>
              <label
                htmlFor="login-email"
                className="mb-2 block text-sm font-semibold text-gray-900"
              >
                Email Address
              </label>
              <input
                id="login-email"
                type="email"
                placeholder="you@example.com"
                className={formInputClassName}
              />
            </div>

            <div>
              <label
                htmlFor="login-password"
                className="mb-2 block text-sm font-semibold text-gray-900"
              >
                Password
              </label>
              <input
                id="login-password"
                type="password"
                placeholder="Enter your password"
                className={formInputClassName}
              />
            </div>

            <button type="button" className={primaryButtonClassName}>
              Login
            </button>
          </form>
        </InfoCard>

        <InfoCard
          title="New to Rose Glow?"
          description="Create a client account to keep your appointments and contact details in one place."
          footer={
            <ActionLink to="/auth/signup" variant="secondary">
              Create Account
            </ActionLink>
          }
        />
      </SectionGrid>
    </PageShell>
  );
}

export default Login;
