import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { Agentation } from "agentation";
import "./index.css";

import Router from "./router.tsx";

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <>
      <Router />
      {import.meta.env.DEV ? <Agentation /> : null}
    </>
  </StrictMode>,
);
