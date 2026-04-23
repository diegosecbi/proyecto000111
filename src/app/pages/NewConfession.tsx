import { useNavigate } from "react-router";
import NuevaConfesionArg from "../../imports/NuevaConfesionArg/NuevaConfesionArg";

export function NewConfession() {
  const navigate = useNavigate();

  return (
    <div onClick={(e) => {
      const target = e.target as HTMLElement;
      const dataName = target.closest('[data-name]')?.getAttribute('data-name');

      // Bottom nav navigation
      if (dataName?.includes('REFLEXIÓN')) {
        navigate("/dashboard");
      } else if (dataName?.includes('GUARDIANES')) {
        navigate("/guardians");
      } else if (dataName?.includes('CÁPSULAS')) {
        navigate("/capsule");
      }

      // "Cifrar Pensamiento" button
      if (target.textContent?.includes("Cifrar Pensamiento")) {
        // Encrypt and save, then go to dashboard
        setTimeout(() => navigate("/dashboard"), 500);
      }

      // "Asignar a Guardián" button
      if (target.textContent?.includes("Asignar a Guardián")) {
        navigate("/guardians");
      }

      // Back to dashboard on logo click
      if (dataName === "Header - TopAppBar") {
        navigate("/dashboard");
      }
    }}>
      <NuevaConfesionArg />
    </div>
  );
}
