import { createContext } from "react";

import type { GithubContextType } from "./types";
import { GithubInitialContext } from "./types";

const GithubContext = createContext<GithubContextType>(GithubInitialContext);

export default GithubContext;
