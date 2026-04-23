import { useNavigate } from "react-router";
import CapsulaDeMemoriaArg from "../../imports/CapsulaDeMemoriaArg/CapsulaDeMemoriaArg";

export function MemoryCapsule() {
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
      } else if (dataName?.includes('GUARDIANES')) {
        navigate("/guardians");
      }

      // "Enviar Cápsula" button
      if (target.textContent?.includes("Enviar Cápsula")) {
        // Show recipient view
        navigate("/recipient");
      }

      // Back button
      if (dataName?.includes('Container') && target.querySelector('svg')) {
        const svgParent = target.closest('[data-name]');
        if (svgParent === target && target.querySelector('path')) {
          navigate("/dashboard");
        }
      }
    }}>
      <CapsulaDeMemoriaArg />
    </div>
  );
}
