import { useState, useRef, useEffect, useId, memo, type FC } from "react";
import { type ChartConfig } from "../types";
import { fmtFull } from "../utils/formatters";
import { BarChart } from "./BarChart";
import { LineChart } from "./LineChart";
import { PieChart } from "./PieChart";
import { DonutChart } from "./DonutChart";
import { AreaChart } from "./AreaChart";
import { ScatterChart } from "./ScatterChart";

interface ChartWidgetProps {
  chart: ChartConfig | null | undefined;
  data: any[] | undefined;
  dark: boolean;
}

type ChartType = "bar" | "line" | "pie" | "donut" | "area" | "scatter";

const CHART_TABS: { type: ChartType; icon: string; label: string }[] = [
  { type: "bar",     icon: "▦",  label: "Bar"     },
  { type: "line",    icon: "↗",  label: "Trend"   },
  { type: "area",    icon: "◓",  label: "Area"    },
  { type: "pie",     icon: "◔",  label: "Pie"     },
  { type: "donut",   icon: "◎",  label: "Donut"   },
  { type: "scatter", icon: "⁘",  label: "Scatter" },
];

const normalise = (t: string): ChartType => {
  const m: Record<string, ChartType> = {
    bar: "bar", column: "bar",
    line: "line", trend: "line",
    area: "area",
    pie: "pie",
    donut: "donut", doughnut: "donut",
    scatter: "scatter", bubble: "scatter",
  };
  return m[t?.toLowerCase()] ?? "bar";
};

const hoverSel: Record<ChartType, string> = {
  bar: ".br", line: ".lp", area: ".lp", pie: ".ps", donut: ".ps", scatter: ".ps",
};

const ChartWidgetInner: FC<ChartWidgetProps> = ({ chart, data, dark }) => {
  const chartId = useId().replace(/:/g, "");
  const wrapRef = useRef<HTMLDivElement>(null);
  const [tip, setTip] = useState({ visible: false, label: "", value: 0, pct: "", rank: 0, x: 0, y: 0 });

  const valid = !!(chart && chart.type !== "none" && data?.length && chart.xKey && chart.yKey);
  const suggestedType = valid ? normalise(chart.type) : "bar";

  // activeType is initialised once from the AI suggestion and only changes on explicit user tab click
  const [activeType, setActiveType] = useState<ChartType>(suggestedType);
  // animating flag — only true for a short window after a tab switch (not on language-change re-renders)
  const [animating, setAnimating] = useState(false);
  const animTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const handleTabClick = (type: ChartType) => {
    if (type === activeType) return;
    setTip(t => ({ ...t, visible: false }));
    setActiveType(type);
    // Trigger fade animation only when user actually clicks a tab
    setAnimating(true);
    if (animTimerRef.current) clearTimeout(animTimerRef.current);
    animTimerRef.current = setTimeout(() => setAnimating(false), 300);
  };

  // Cleanup animation timer on unmount
  useEffect(() => () => { if (animTimerRef.current) clearTimeout(animTimerRef.current); }, []);

  const vs = valid ? (data as any[]).map(r => parseFloat(r[chart.yKey]) || 0) : [];
  const ls = valid ? (data as any[]).map(r => String(r[chart.xKey] ?? "")) : [];

  const updateTip = (e: MouseEvent) => {
    const el = e.currentTarget as HTMLElement;
    const rect = wrapRef.current?.getBoundingClientRect();
    if (!rect) return;
    const tw = 160, th2 = 80;
    let lx = e.clientX - rect.left + 14, ly = e.clientY - rect.top - th2 / 2;
    if (lx + tw > rect.width) lx = e.clientX - rect.left - tw - 14;
    if (ly < 0) ly = 4;
    if (ly + th2 > rect.height) ly = rect.height - th2 - 4;
    setTip(t => ({ ...t, visible: true, label: el.dataset.l || "", value: parseFloat(el.dataset.v || "0"), pct: el.dataset.p || "", rank: parseInt(el.dataset.rk || "0"), x: lx, y: ly }));
  };

  useEffect(() => {
    if (!valid || !wrapRef.current) return;
    const sel = hoverSel[activeType];
    const els = wrapRef.current.querySelectorAll(sel);
    const enter = (e: any) => { (e.currentTarget as HTMLElement).style.opacity = "0.72"; updateTip(e); };
    const move  = (e: any) => { updateTip(e); };
    const leave = (e: any) => { (e.currentTarget as HTMLElement).style.opacity = "1"; setTip(t => ({ ...t, visible: false })); };
    els.forEach(el => { el.addEventListener("mouseenter", enter); el.addEventListener("mousemove", move); el.addEventListener("mouseleave", leave); });
    return () => els.forEach(el => { el.removeEventListener("mouseenter", enter); el.removeEventListener("mousemove", move); el.removeEventListener("mouseleave", leave); });
  });

  if (!valid) return null;

  // cId changes only when user switches type — triggers chart SVG remount (correct)
  const cId = chartId + activeType;

  return (
    <div className="cw" ref={wrapRef} style={{ position: "relative" }}>
      {/* Header with chart-type tab switcher */}
      <div className="chdr">
        <span className="ctit">{chart.title || "Chart"}</span>
        <div className="ct-tabs">
          {CHART_TABS.map(tab => (
            <button
              key={tab.type}
              className={`ct-tab${activeType === tab.type ? " ct-tab-active" : ""}`}
              title={tab.label}
              onClick={() => handleTabClick(tab.type)}
            >
              <span className="ct-tab-icon">{tab.icon}</span>
              <span className="ct-tab-lbl">{tab.label}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Chart body — ct-fade ONLY applied when user clicks a tab, not on language-change re-renders */}
      <div className={`cbody${animating ? " ct-fade" : ""}`} key={cId}>
        {activeType === "bar"     && <BarChart     labels={ls} values={vs} chartId={cId} dark={dark} />}
        {activeType === "line"    && <LineChart     labels={ls} values={vs} chartId={cId} dark={dark} />}
        {activeType === "area"    && <AreaChart     labels={ls} values={vs} chartId={cId} dark={dark} />}
        {activeType === "pie"     && <PieChart      labels={ls} values={vs} chartId={cId} dark={dark} />}
        {activeType === "donut"   && <DonutChart    labels={ls} values={vs} chartId={cId} dark={dark} />}
        {activeType === "scatter" && <ScatterChart  labels={ls} values={vs} chartId={cId} dark={dark} />}
      </div>

      {/* Tooltip */}
      {tip.visible && (
        <div className="ctip" style={{ display: "block", left: tip.x, top: tip.y }}>
          <div className="tthdr">
            <span className="ttrank">#{tip.rank}</span>
            <div className="ttl">{tip.label}</div>
          </div>
          <div className="ttv">{fmtFull(tip.value)}</div>
          {tip.pct && <div className="ttp">{tip.pct} of total</div>}
        </div>
      )}
    </div>
  );
};

/**
 * React.memo prevents ChartWidget from re-rendering when a parent re-renders
 * due to unrelated state (e.g. language change, dark-mode toggle).
 * It only re-renders when chart config, data, or dark prop actually changes.
 */
export const ChartWidget = memo(ChartWidgetInner);
