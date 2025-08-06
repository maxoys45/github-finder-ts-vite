import { createContext } from "react";

import type { AlertContextType } from "./types";
import { AlertInitialContextState } from "./types";

const AlertContext = createContext<AlertContextType>(AlertInitialContextState);

export default AlertContext;
