import { type FC } from "react";
import { PALETTE } from "../constants";
import { fmt, trunc } from "../utils/formatters";
import { type ChartProps } from "../types";

/** Full Pie chart (no inner hole). */
export const PieChart: FC<ChartProps> = ({ labels, values, chartId, dark }) => {
  const W=240,H=240,cx=120,cy=120,oR=108;
  const tot=values.reduce((a,b)=>a+b,0)||1;
  let sa=-Math.PI/2;
  const tc=dark?"rgba(255,255,255,0.28)":"rgba(0,0,0,0.38)";
  const arc=(a1:number,a2:number)=>{
    const x1=cx+oR*Math.cos(a1),y1=cy+oR*Math.sin(a1);
    const x2=cx+oR*Math.cos(a2),y2=cy+oR*Math.sin(a2);
    return `M${cx} ${cy} L${x1} ${y1} A${oR} ${oR} 0 ${a2-a1>Math.PI?1:0} 1 ${x2} ${y2}Z`;
  };
  const slices=values.map((v,i)=>{
    const angle=(v/tot)*2*Math.PI,ea=sa+angle,col=PALETTE[i%PALETTE.length],pct=Math.round((v/tot)*100);
    const mid=sa+angle/2,lx=cx+oR*0.62*Math.cos(mid),ly=cy+oR*0.62*Math.sin(mid),d=arc(sa,ea);
    sa=ea;
    return (
      <g key={i}>
        <path className="ps" d={d} fill={col} data-l={labels[i]} data-v={v} data-p={`${pct}%`} data-rk={i+1}
          style={{cursor:"pointer",transition:"opacity 0.15s",stroke:dark?"#0b0c10":"#f8f9fa",strokeWidth:"1.5"}}/>
        {pct>=7&&<text x={lx} y={ly+1} textAnchor="middle" dominantBaseline="middle" fill="#fff"
          fontSize="9" fontWeight="600" fontFamily="'DM Mono',monospace" pointerEvents="none">{pct}%</text>}
      </g>
    );
  });
  return (
    <>
      <svg id={chartId} viewBox={`0 0 ${W} ${H}`} style={{maxHeight:240,display:"block",margin:"auto"}}>
        {slices}
        <text x={cx} y={cy} textAnchor="middle" fill={tc} fontSize="8" fontFamily="'DM Mono',monospace">{values.length} slices</text>
      </svg>
      <div className="pleg">
        {labels.map((l,i)=>(
          <div key={i} className="plr"><span className="pld" style={{background:PALETTE[i%PALETTE.length]}}/>{trunc(l,16)} — {fmt(values[i])} ({Math.round((values[i]/tot)*100)}%)</div>
        ))}
      </div>
    </>
  );
};