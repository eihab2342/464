/* ── phone frame: an iPhone Pro look ────────────────────────
   Titanium edge, thin black bezel, Dynamic Island, side buttons
   and a soft glass reflection. Screen ratio ≈ 1179×2556.      */
export function PhoneFrame({ children, className = "", style }) {
  return (
    <div className={`relative aspect-[716/1466] ${className}`} style={style}>
      <span className="phone-btn left-[-1%] top-[17%] h-[4%]" />
      <span className="phone-btn left-[-1%] top-[24.5%] h-[7.5%]" />
      <span className="phone-btn left-[-1%] top-[34%] h-[7.5%]" />
      <span className="phone-btn right-[-1%] top-[27%] h-[11%]" />
      <div className="phone-body absolute inset-0 p-[1.5%]" style={{ borderRadius: "15.5% / 7.6%" }}>
        <div className="h-full w-full bg-black p-[3%]" style={{ borderRadius: "14.5% / 7%" }}>
          <div className="relative h-full w-full overflow-hidden bg-white" style={{ borderRadius: "12.2% / 5.7%" }}>
            {children}
            <span className="absolute left-1/2 top-[1.7%] z-10 h-[3.4%] w-[31%] -translate-x-1/2 rounded-full bg-black shadow-[inset_0_0_0_1px_#ffffff0d]">
              <span className="absolute right-[14%] top-1/2 h-[42%] aspect-square -translate-y-1/2 rounded-full bg-[radial-gradient(circle_at_35%_35%,#3a4a6b,#0b0d14_60%)]" />
            </span>
            <span className="pointer-events-none absolute inset-0 z-10 bg-[linear-gradient(118deg,#ffffff26_0%,#ffffff08_22%,transparent_38%,transparent_75%,#ffffff0d_100%)]" />
          </div>
        </div>
      </div>
    </div>
  );
}

/* ── browser frame ───────────────────────────────────────── */
export function BrowserFrame({ children, url, badge, className = "" }) {
  return (
    <div className={`overflow-hidden rounded-[18px] border border-white/15 bg-[#1b1416] shadow-[0_40px_80px_-30px_#000] ${className}`}>
      <div className="flex items-center gap-2 border-b border-white/10 px-4 py-2.5" dir="ltr">
        <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]" />
        <span className="h-2.5 w-2.5 rounded-full bg-[#febc2e]" />
        <span className="h-2.5 w-2.5 rounded-full bg-[#28c840]" />
        <span className="mx-auto w-1/2 truncate rounded-full bg-white/10 px-3 py-1 text-center text-[10px] text-white/60">{url}</span>
        <span className="flex min-w-[42px] items-center justify-end gap-1.5 text-[11px] text-white/80">{badge}</span>
      </div>
      <div className="bg-white">{children}</div>
    </div>
  );
}
