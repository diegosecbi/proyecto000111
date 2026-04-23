import { useNavigate } from "react-router";
import PanelDeControlArg from "../../imports/PanelDeControlArg/PanelDeControlArg";

export function Dashboard() {
  const navigate = useNavigate();

  return (
    <div onClick={(e) => {
      const target = e.target as HTMLElement;
      const dataName = target.closest('[data-name]')?.getAttribute('data-name');

      // Bottom nav navigation
      if (dataName?.includes('CONFESIÓN')) {
        navigate("/confession");
      } else if (dataName?.includes('GUARDIANES')) {
        navigate("/guardians");
      } else if (dataName?.includes('CÁPSULAS')) {
        navigate("/capsule");
      }

      // Click on capsule cards
      if (target.closest('[data-name*="Capsule Card"]') || target.closest('[data-name*="Memory"]')) {
        navigate("/capsule");
      }
    }}>
      <PanelDeControlArg />
    </div>
  );
}
