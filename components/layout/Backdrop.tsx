/** Fixed grid and aurora glows behind the whole page. */
export function Backdrop() {
  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      <div
        className="aurora -right-[18rem] -top-[24rem]"
        style={{ background: "radial-gradient(closest-side, rgba(124,58,237,.34), transparent)" }}
      />
      <div
        className="aurora -left-[30rem] top-[30%]"
        style={{
          background: "radial-gradient(closest-side, rgba(34,211,238,.13), transparent)",
          animationDuration: "46s",
          animationDirection: "alternate-reverse",
        }}
      />
      <div
        className="aurora -bottom-[36rem] left-[35%]"
        style={{
          background: "radial-gradient(closest-side, rgba(124,58,237,.2), transparent)",
          animationDuration: "40s",
        }}
      />
      <div className="backdrop-grid absolute inset-0" />
    </div>
  );
}
