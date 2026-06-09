import { type FC } from "react";
import { PALETTE } from "../constants";
import { fmt, trunc } from "../utils/formatters";
import { type ChartProps } from "../types";

export const DonutChart: FC<ChartProps> = ({ labels, values, chartId, dark }) => {
  const W=260,H=260,cx=130,cy=130,oR=110,iR=72;
  const tot=values.reduce((a,b)=>a+b,0)||1;
  let sa=-Math.PI/2;
  const tc=dark?"rgba(255,255,255,0.28)":"rgba(0,0,0,0.38)";
  const arc=(r1:number,r2:number,a1:number,a2:number)=>{
    const[x1,y1]=[cx+r2*Math.cos(a1),cy+r2*Math.sin(a1)],[x2,y2]=[cx+r2*Math.cos(a2),cy+r2*Math.sin(a2)];
    const[x3,y3]=[cx+r1*Math.cos(a2),cy+r1*Math.sin(a2)],[x4,y4]=[cx+r1*Math.cos(a1),cy+r1*Math.sin(a1)];
    return `M${x1} ${y1} A${r2} ${r2} 0 ${a2-a1>Math.PI?1:0} 1 ${x2} ${y2} L${x3} ${y3} A${r1} ${r1} 0 ${a2-a1>Math.PI?1:0} 0 ${x4} ${y4}Z`;
  };
  const slices=values.map((v,i)=>{
    const angle=(v/tot)*2*Math.PI,ea=sa+angle,col=PALETTE[i%PALETTE.length],pct=Math.round((v/tot)*100);
    const mid=sa+angle/2,lx=cx+(iR+(oR-iR)*0.55)*Math.cos(mid),ly=cy+(iR+(oR-iR)*0.55)*Math.sin(mid),d=arc(iR,oR,sa,ea);
    sa=ea;
    return (
      <g key={i}>
        <path className="ps" d={d} fill={col} data-l={labels[i]} data-v={v} data-p={`${pct}%`} data-rk={i+1} style={{cursor:"pointer",transition:"opacity 0.15s"}}/>
        {pct>=7&&<text x={lx} y={ly+1} textAnchor="middle" dominantBaseline="middle" fill="#fff" fontSize="9" fontWeight="600" fontFamily="'DM Mono',monospace" pointerEvents="none">{pct}%</text>}
      </g>
    );
  });
  const topLabel=labels[values.indexOf(Math.max(...values))]||"";
  return (
    <>
      <svg id={chartId} viewBox={`0 0 ${W} ${H}`} style={{maxHeight:260,display:"block",margin:"auto"}}>
        {slices}
        <text x={cx} y={cy-14} textAnchor="middle" fill={tc} fontSize="9" fontFamily="'DM Mono',monospace">{values.length} items</text>
        <text x={cx} y={cy+4} textAnchor="middle" fill={dark?"rgba(255,255,255,0.72)":"rgba(0,0,0,0.62)"} fontSize="13" fontWeight="400" fontFamily="'Crimson Pro',serif">{fmt(tot)}</text>
        <text x={cx} y={cy+20} textAnchor="middle" fill={tc} fontSize="8" fontFamily="'DM Mono',monospace">{trunc(topLabel,10)}</text>
      </svg>
      <div className="pleg">
        {labels.map((l,i)=>(
          <div key={i} className="plr"><span className="pld" style={{background:PALETTE[i%PALETTE.length]}}/>{trunc(l,16)} — {fmt(values[i])} ({Math.round((values[i]/tot)*100)}%)</div>
        ))}
      </div>
    </>
  );
};
