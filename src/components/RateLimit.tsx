import { useState, useEffect, useRef, type FC } from "react";
import { WheelRobotIcon } from "./Icons";

interface RateLimitProps {
  sec: number;
  original: string;
  onRetry: (text: string) => void;
}

export const RateLimit: FC<RateLimitProps> = ({ sec, original, onRetry }) => {
  const [rem, setRem] = useState(sec);
  const ready = rem <= 0;
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  useEffect(() => {
    if (rem <= 0) return;
    intervalRef.current = setInterval(() => {
      setRem((r) => {
        if (r <= 1) {
          if (intervalRef.current) clearInterval(intervalRef.current);
          return 0;
        }
        return r - 1;
      });
    }, 1000);
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, [rem]);

  return (
    <div className="mrow bot-row">
      <div className="av-wrap">
        <div className="av">
          <WheelRobotIcon size={20} spin />
        </div>
      </div>
      <div className="mc">
        <div className="brl">
          <div className="rlh">Rate Limit Exceeded</div>
          <div className="rlr">Please wait {rem} seconds before trying again.</div>
          <div className="rlcd" style={ready ? { color: "#4A7C6F" } : {}}>
            {ready ? "Ready →" : `${rem}s`}
          </div>
          <div className="rl-bar-wrap">
            <div className="rl-bar" style={{ width: ready ? "0%" : `${Math.round((rem / sec) * 100)}%` }} />
          </div>
          {ready && (
            <button className="rlret" onClick={() => onRetry(original)}>
              Retry Now →
            </button>
          )}
        </div>
      </div>
    </div>
  );
};
