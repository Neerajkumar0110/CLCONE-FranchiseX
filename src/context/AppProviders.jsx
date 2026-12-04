import { AuthProvider } from "./AuthContext";
import { ReferralProvider } from "./ReferralContext";
import { SubmissionsProvider } from "./SubmissionsContext";

// Order matters: Referral and Submissions read the signed-in user from Auth.
export default function AppProviders({ children }) {
  return (
    <AuthProvider>
      <ReferralProvider>
        <SubmissionsProvider>{children}</SubmissionsProvider>
      </ReferralProvider>
    </AuthProvider>
  );
}
