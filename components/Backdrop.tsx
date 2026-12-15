import React from 'react';

/** Fixed page background: faint grid, two slow laterite glows and a film of grain. */
const Backdrop: React.FC = () => (
  <div aria-hidden="true" className="pointer-events-none fixed inset-0 -z-10 overflow-hidden bg-ink">
    <div className="grid-bg absolute inset-0" />
    <div className="glow absolute -left-[20vw] -top-[25vh] h-[90vmax] w-[90vmax] animate-drift" />
    <div className="glow absolute -bottom-[40vh] -right-[25vw] h-[80vmax] w-[80vmax] animate-drift [animation-delay:-11s]" />
    <div className="grain absolute inset-0" />
  </div>
);

export default Backdrop;
