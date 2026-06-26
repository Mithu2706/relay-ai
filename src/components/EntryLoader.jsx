import { useEffect, useState } from "react";

// quick loading screen, has to stay under 500ms per the brief.
// content underneath is already mounted so this doesn't block TTI
export default function EntryLoader() {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setVisible(false), 480);
    return () => clearTimeout(timer);
  }, []);

  if (!visible) return null;

  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 z-[100] flex items-center justify-center bg-noir"
      style={{
        animation: "loaderFade 480ms ease-out forwards",
        animationFillMode: "forwards",
      }}
    >
      <style>{`
        @keyframes loaderFade {
          0% { opacity: 1; }
          70% { opacity: 1; }
          100% { opacity: 0; visibility: hidden; }
        }
        @keyframes loaderPulse {
          0%, 100% { transform: scale(1); opacity: 1; }
          50% { transform: scale(1.15); opacity: 0.6; }
        }
      `}</style>
      <div
        className="h-8 w-8 rounded-md bg-forsythia"
        style={{ animation: "loaderPulse 480ms ease-out forwards" }}
      />
    </div>
  );
}
