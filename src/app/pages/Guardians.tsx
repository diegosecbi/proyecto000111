import { useNavigate } from "react-router";
import GuardianesYSeguridadArg from "../../imports/GuardianesYSeguridadArg/GuardianesYSeguridadArg";

export function Guardians() {
  const navigate = useNavigate();

  return (
    <div onClick={(e) => {
      const target = e.target as HTMLElement;
      const dataName = target.closest('[data-name]')?.getAttribute('data-name');

      // Bottom nav navigation
      if (dataName?.includes('REFLEXIÓN')) {
        navigate("/dashboard");
      } else if (dataName?.includes('CONFESIÓN')) {
        navigate("/confession");
      } else if (dataName?.includes('CÁPSULAS')) {
        navigate("/capsule");
      }

      // "Invitar Guardián" button
      if (target.textContent?.includes("Invitar Guardián")) {
        // Could show a modal or navigate to invite flow
        console.log("Invite guardian");
      }

      // Back to dashboard on logo click
      if (dataName === "Header - TopAppBar") {
        navigate("/dashboard");
      }
    }}>
      <GuardianesYSeguridadArg />
    </div>
  );
}
