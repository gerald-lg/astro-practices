import { useCallback, useEffect, useState } from "react";

export const Footer = () => {

  const [time, setTime] = useState<number | null>(null);
  
  const getTime = useCallback(async () => {
    const response = await fetch('/api/time');
    const data = await response.json();
    setTime(data.time);
  }, []);

  useEffect(() => {
    getTime();
  }, []);

  const handleUpdateTime = () => {
    setTime(null);
    getTime();
  };

  return (
    <footer className="flex flex-row justify-between items-center p-4 border-t mt-8 text-white">
      <p>© {new Date().getFullYear()} Gerald Blog. All rights reserved.</p>
      <div>
      <p>Current time: {time}</p>
      <button onClick={handleUpdateTime}>Update time</button>
      </div>
    </footer>
  );
}
    