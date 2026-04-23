import { createBrowserRouter } from "react-router";
import OnboardingArg from "../imports/OnboardingArg/OnboardingArg";
import PanelDeControlArg from "../imports/PanelDeControlArg/PanelDeControlArg";
import NuevaConfesionArg from "../imports/NuevaConfesionArg/NuevaConfesionArg";
import CapsulaDeMemoriaArg from "../imports/CapsulaDeMemoriaArg/CapsulaDeMemoriaArg";
import GuardianesYSeguridadArg from "../imports/GuardianesYSeguridadArg/GuardianesYSeguridadArg";
import VistaDelDestinatarioArg from "../imports/VistaDelDestinatarioArg/VistaDelDestinatarioArg";
import { Onboarding } from "./pages/Onboarding";
import { Dashboard } from "./pages/Dashboard";
import { NewConfession } from "./pages/NewConfession";
import { MemoryCapsule } from "./pages/MemoryCapsule";
import { Guardians } from "./pages/Guardians";
import { RecipientView } from "./pages/RecipientView";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: Onboarding,
  },
  {
    path: "/dashboard",
    Component: Dashboard,
  },
  {
    path: "/confession",
    Component: NewConfession,
  },
  {
    path: "/capsule",
    Component: MemoryCapsule,
  },
  {
    path: "/guardians",
    Component: Guardians,
  },
  {
    path: "/recipient",
    Component: RecipientView,
  },
]);
