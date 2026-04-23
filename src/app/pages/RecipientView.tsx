import { useNavigate } from "react-router";
import VistaDelDestinatarioArg from "../../imports/VistaDelDestinatarioArg/VistaDelDestinatarioArg";

export function RecipientView() {
  const navigate = useNavigate();

  return (
    <div onClick={(e) => {
      const target = e.target as HTMLElement;

      // "Guardar en mis Recuerdos" button
      if (target.textContent?.includes("Guardar en mis Recuerdos")) {
        // Save and go back to dashboard
        setTimeout(() => navigate("/dashboard"), 500);
      }

      // "Descargar Original" button
      if (target.textContent?.includes("Descargar Original")) {
        console.log("Download original");
      }

      // "Responder con Gratitud" button
      if (target.textContent?.includes("RESPONDER")) {
        navigate("/confession");
      }

      // Back to dashboard on header click
      if (target.closest('[data-name="Header"]')) {
        navigate("/dashboard");
      }
    }}>
      <VistaDelDestinatarioArg />
    </div>
  );
}
