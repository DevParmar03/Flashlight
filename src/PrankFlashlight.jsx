import { useState, useEffect, useRef } from "react";
import { Flashlight, X, Zap, ShieldCheck, Infinity as InfinityIcon, Sparkles, BatteryMedium } from "lucide-react";

export default function PrankFlashlightApp() {
  const [isOn, setIsOn] = useState(false);
  const [showPaywall, setShowPaywall] = useState(false);
  const [battery, setBattery] = useState(100);
  const [pulse, setPulse] = useState(false);
  const [selectedPlan, setSelectedPlan] = useState("yearly");
  const [shake, setShake] = useState(false);
  const drainRef = useRef(null);

  useEffect(() => {
    if (isOn) {
      drainRef.current = setInterval(() => {
        setBattery((b) => (b > 1 ? b - 1 : b));
      }, 1400);
    } else {
      clearInterval(drainRef.current);
    }
    return () => clearInterval(drainRef.current);
  }, [isOn]);

  const handleToggleOn = () => {
    setPulse(true);
    setTimeout(() => setPulse(false), 400);
    setIsOn(true);
  };

  const handleAttemptOff = () => {
    setShake(true);
    setTimeout(() => setShake(false), 420);
    setShowPaywall(true);
  };

  const closePaywall = () => setShowPaywall(false);

  return (
    <div className="min-h-screen w-full font-sans" style={{ background: "#0B0C0E" }}>
      {/* ---------- MAIN (OFF) STATE ---------- */}
      {!isOn && (
        <div className="min-h-screen flex flex-col items-center justify-between px-6 py-10 text-white">
          {/* Top bar */}
          <div className="w-full max-w-sm flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="h-8 w-8 rounded-lg bg-[#17191D] border border-white/10 flex items-center justify-center">
                <Flashlight size={16} strokeWidth={2.25} className="text-[#F5C451]" />
              </div>
              <span className="text-[13px] tracking-wide text-white/60 font-medium">Torchly</span>
            </div>
            <div className="flex items-center gap-1.5 text-white/50">
              <BatteryMedium size={16} />
              <span className="text-[12px] tabular-nums">{battery}%</span>
            </div>
          </div>

          {/* Center content */}
          <div className="flex flex-col items-center gap-10">
            <div className="flex flex-col items-center gap-2">
              <span className="text-[11px] uppercase tracking-[0.2em] text-white/35 font-semibold">
                Status
              </span>
              <span className="text-[15px] text-white/70 font-medium">Flashlight is off</span>
            </div>

            <button
              onClick={handleToggleOn}
              className="relative h-44 w-44 rounded-full flex items-center justify-center transition-transform duration-200 active:scale-95"
              style={{
                background: "radial-gradient(circle at 32% 28%, #1D2024, #131417)",
                boxShadow: "0 0 0 1px rgba(255,255,255,0.06), 0 12px 30px -12px rgba(0,0,0,0.6)",
              }}
              aria-label="Turn flashlight on"
            >
              <span
                className={`absolute inset-0 rounded-full transition-opacity duration-500 ${
                  pulse ? "opacity-100" : "opacity-0"
                }`}
                style={{ boxShadow: "0 0 60px 12px rgba(245,196,81,0.35)" }}
              />
              <Flashlight size={52} strokeWidth={1.6} className="text-[#F5C451]" />
            </button>

            <span className="text-[13px] text-white/35">Tap to turn on</span>
          </div>

          {/* Bottom info */}
          <div className="w-full max-w-sm flex flex-col items-center gap-3">
            <div className="w-full h-px bg-white/8" />
            <p className="text-[11px] text-white/30 text-center leading-relaxed px-4">
              Torchly uses your screen's brightness. No camera or hardware access required.
            </p>
          </div>
        </div>
      )}

      {/* ---------- FULL WHITE (ON) STATE ---------- */}
      {isOn && (
        <div
          className={`fixed inset-0 bg-white flex items-end justify-center transition-transform ${
            shake ? "animate-[shake_0.42s_ease-in-out]" : ""
          }`}
        >
          <style>{`
            @keyframes shake {
              0%, 100% { transform: translateX(0); }
              20% { transform: translateX(-6px); }
              40% { transform: translateX(6px); }
              60% { transform: translateX(-4px); }
              80% { transform: translateX(4px); }
            }
            @keyframes floatIn {
              from { opacity: 0; transform: translateY(14px) scale(0.96); }
              to { opacity: 1; transform: translateY(0) scale(1); }
            }
            @keyframes modalIn {
              from { opacity: 0; transform: translateY(24px) scale(0.97); }
              to { opacity: 1; transform: translateY(0) scale(1); }
            }
          `}</style>

          {/* subtle status pill top */}
          <div className="absolute top-6 left-1/2 -translate-x-1/2 flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-black/[0.04] border border-black/[0.06]">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
            <span className="text-[12px] font-medium text-black/50 tracking-wide">
              Flashlight active — {battery}% battery
            </span>
          </div>

          {/* floating off control */}
          <button
            onClick={handleAttemptOff}
            style={{ animation: "floatIn 0.4s cubic-bezier(0.16,1,0.3,1)" }}
            className="mb-10 flex items-center gap-2.5 px-6 py-3.5 rounded-full bg-black text-white shadow-[0_10px_30px_-8px_rgba(0,0,0,0.4)] active:scale-95 transition-transform"
          >
            <X size={17} strokeWidth={2.25} />
            <span className="text-[14px] font-semibold tracking-wide">Turn Off</span>
          </button>
        </div>
      )}

      {/* ---------- PAYWALL MODAL ---------- */}
      {showPaywall && (
        <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/60 backdrop-blur-sm px-0 sm:px-4">
          <div
            style={{ animation: "modalIn 0.35s cubic-bezier(0.16,1,0.3,1)" }}
            className="w-full sm:max-w-sm bg-[#111214] text-white rounded-t-3xl sm:rounded-3xl border border-white/10 overflow-hidden max-h-[92vh] overflow-y-auto"
          >
            {/* header */}
            <div className="px-6 pt-7 pb-5 text-center border-b border-white/[0.06]">
              <div className="mx-auto h-12 w-12 rounded-2xl bg-[#1B1D21] border border-white/10 flex items-center justify-center mb-4">
                <Zap size={22} className="text-[#F5C451]" strokeWidth={2} />
              </div>
              <h2 className="text-[19px] font-semibold tracking-tight">
                Deactivation requires Torchly&nbsp;Pro
              </h2>
              <p className="text-[13px] text-white/45 mt-2 leading-relaxed">
                Turning off light is a premium feature.<br />Upgrade to unlock true darkness.
              </p>
            </div>

            {/* features */}
            <div className="px-6 py-5 flex flex-col gap-3 border-b border-white/[0.06]">
              {[
                { icon: ShieldCheck, text: "Certified Flashlight Deactivation™" },
                { icon: InfinityIcon, text: "Unlimited off-switch attempts" },
                { icon: Sparkles, text: "Priority darkness rendering" },
              ].map((f, i) => (
                <div key={i} className="flex items-center gap-3">
                  <div className="h-7 w-7 rounded-full bg-white/[0.06] flex items-center justify-center shrink-0">
                    <f.icon size={13} className="text-[#F5C451]" />
                  </div>
                  <span className="text-[13.5px] text-white/75">{f.text}</span>
                </div>
              ))}
            </div>

            {/* plans */}
            <div className="px-6 py-5 flex flex-col gap-2.5">
              <PlanRow
                active={selectedPlan === "yearly"}
                onClick={() => setSelectedPlan("yearly")}
                badge="Most popular"
                title="Annual Darkness Plan"
                price="$399.00"
                sub="/ year · billed once you'll never notice"
              />
              <PlanRow
                active={selectedPlan === "lifetime"}
                onClick={() => setSelectedPlan("lifetime")}
                badge="Best value"
                title="Lifetime Off-Switch"
                price="$1,299.00"
                sub="one-time · for the truly committed"
              />
              <PlanRow
                active={selectedPlan === "monthly"}
                onClick={() => setSelectedPlan("monthly")}
                title="Monthly Dimming Pass"
                price="$49.99"
                sub="/ month · cancel anytime (you can't)"
              />
            </div>

            {/* CTA */}
            <div className="px-6 pb-6 pt-1 flex flex-col gap-3">
              <button
                onClick={closePaywall}
                className="w-full py-3.5 rounded-2xl bg-[#F5C451] text-black text-[14.5px] font-semibold tracking-wide active:scale-[0.98] transition-transform"
              >
                Continue Living in Light
              </button>
              <button
                onClick={closePaywall}
                className="w-full py-3 text-[13px] text-white/40 font-medium active:opacity-60 transition-opacity"
              >
                Not now, I enjoy being blinded
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function PlanRow({ active, onClick, badge, title, price, sub }) {
  return (
    <button
      onClick={onClick}
      className={`w-full text-left px-4 py-3.5 rounded-2xl border transition-colors flex items-center justify-between ${
        active
          ? "border-[#F5C451]/70 bg-[#F5C451]/[0.07]"
          : "border-white/10 bg-white/[0.02]"
      }`}
    >
      <div className="flex flex-col gap-0.5">
        <div className="flex items-center gap-2">
          <span className="text-[13.5px] font-semibold">{title}</span>
          {badge && (
            <span className="text-[9.5px] font-bold uppercase tracking-wide px-1.5 py-0.5 rounded-full bg-[#F5C451] text-black">
              {badge}
            </span>
          )}
        </div>
        <span className="text-[11.5px] text-white/40">{sub}</span>
      </div>
      <span className="text-[15px] font-bold shrink-0 ml-3">{price}</span>
    </button>
  );
}
