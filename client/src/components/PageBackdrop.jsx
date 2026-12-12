/* Home design A backdrop for the inner pages: soft gradient, halftone dot edges (desktop only),
   and a few faint glitch shapes. Fixed and decorative, behind the content. Static, to keep phones light. */
export default function PageBackdrop({ base = "#0f0f10", glow = "rgba(138,79,232,0.2)" }) {
  return (
    <div
      aria-hidden="true"
      className="qgdc-page-backdrop"
      style={{
        background: `radial-gradient(900px 600px at 12% 0%, ${glow}, transparent 70%), linear-gradient(180deg, ${base} 0%, #0a0a0b 100%)`,
      }}
    >
      <div className="qgdc-dots-l" />
      <div className="qgdc-dots-r" />
      <svg viewBox="0 0 1000 1000" preserveAspectRatio="xMidYMid slice" fill="none">
        <rect x="620" y="110" width="170" height="170" stroke="#22d3ee" strokeOpacity="0.14" strokeWidth="2" transform="rotate(12 705 195)" />
        <rect x="70" y="520" width="120" height="120" fill="#ff00d4" fillOpacity="0.06" transform="rotate(-8 130 580)" />
        <rect x="170" y="840" width="140" height="140" stroke="#ff5a64" strokeOpacity="0.12" strokeWidth="2" transform="rotate(20 240 910)" />
      </svg>
    </div>
  );
}
