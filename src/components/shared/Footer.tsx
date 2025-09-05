import { useEffect } from "react";
import Formatter from "../../Formatter";
import { useServerTime } from "../../hooks/useServerTime";

export const Footer = () => {
  const { time, loading, err, getTime } = useServerTime();

  return (
    <footer className="flex flex-row justify-between items-center p-4 border-t mt-8 text-white">
      <p>© {new Date().getFullYear()} Gerald Blog. All rights reserved.</p>
      <div>
        <p aria-live="polite">
          Current time: {loading ? "Loading…" : err ?? (time ? Formatter.formatTime(new Date(time)) : "-")}
        </p>
        <button
          type="button"
          className="hover:text-blue-700 text-blue-500 font-bold cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
          onClick={getTime}
          disabled={loading}
        >
          {loading ? "Actualizando…" : "Update time"}
        </button>
      </div>
    </footer>
  );
};
