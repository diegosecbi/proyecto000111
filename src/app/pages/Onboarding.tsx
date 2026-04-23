import { useNavigate } from "react-router";
import OnboardingArg from "../../imports/OnboardingArg/OnboardingArg";

export function Onboarding() {
  const navigate = useNavigate();

  const handleStartLegacy = () => {
    navigate("/dashboard");
  };

  const handleLogin = () => {
    navigate("/dashboard");
  };

  return (
    <div onClick={(e) => {
      const target = e.target as HTMLElement;
      // "Empezá tu legado" button
      if (target.closest('[data-name="Button"]') && target.textContent?.includes("Empezá tu legado")) {
        handleStartLegacy();
      }
      // "Ingresá" link
      if (target.textContent?.includes("Ingresá")) {
        handleLogin();
      }
    }}>
      <OnboardingArg />
    </div>
  );
}
