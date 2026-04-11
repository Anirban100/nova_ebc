import React, { useState } from "react";
import CEOLens from "./CEOLens.jsx";
import NovaFab from "./NovaFab.jsx";

export default function App() {


  return (
    <>
      {/* CEO Lens is the full landing page */}
      <CEOLens/>

      {/* Nova FAB floats on top via position:fixed */}
      <NovaFab />
    </>
  );
}
