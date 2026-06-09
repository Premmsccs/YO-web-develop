import { type FC } from "react";
import { PALETTE } from "../constants";
import { fmt, trunc } from "../utils/formatters";
import { type ChartProps } from "../types";

export const BarChart: FC<ChartProps> = ({ labels, values, chartId, dark }) => {
  const ls = labels.slice(0,10).map(l => l.length>16 ? l.slice(0,15)+"…" : l);
  const vs = values.slice(0,10);
  const W=540,H=270,pL=60,pR=16,pT=24,pB=76,cW=W-pL-pR,cH=H-pT-pB,n=ls.length;
  const bW=Math.min(44,(cW/n)-6), gap=(cW-bW*n)/(n+1);
  const minV=Math.min(...vs,0), maxV=Math.max(...vs,0), rng=maxV-minV||1;
  const zeroY=pT+cH*(maxV/rng), tot=vs.reduce((a,x)=>a+Math.abs(x),0)||1;
  const gc=dark?"rgba(255,255,255,0.04)":"rgba(0,0,0,0.04)";
  const tc=dark?"rgba(255,255,255,0.3)":"rgba(0,0,0,0.35)";
  return (
    <svg id={chartId} viewBox={`0 0 ${W} ${H}`} style={{width:"100%",display:"block"}}>
      {[0,1,2,3,4].map(i=>{
        const v=minV+(rng/4)*i, y=pT+cH-((v-minV)/rng)*cH;
        return <g key={i}><line x1={pL} y1={y} x2={W-pR} y2={y} stroke={gc} strokeWidth="1"/><text x={pL-8} y={y+4} textAnchor="end" fill={tc} fontSize="9" fontFamily="'DM Mono',monospace">{fmt(v)}</text></g>;
      })}
      <line x1={pL} y1={zeroY} x2={W-pR} y2={zeroY} stroke={dark?"rgba(255,255,255,0.1)":"rgba(0,0,0,0.08)"} strokeWidth="1" strokeDasharray="4,3"/>
      {ls.map((l,i)=>{
        const x=pL+gap+i*(bW+gap), col=PALETTE[i%PALETTE.length], mid=x+bW/2;
        const bTop=pT+cH-((Math.max(vs[i],0)-minV)/rng)*cH;
        const bBot=pT+cH-((Math.min(vs[i],0)-minV)/rng)*cH;
        const bH=Math.max(bBot-bTop,2), lblY=vs[i]>=0?bTop-7:bBot+13, gId=`bg${i}${chartId}`;
        return (
          <g key={i}>
            <defs><linearGradient id={gId} x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor={col} stopOpacity="1"/><stop offset="100%" stopColor={col} stopOpacity="0.38"/></linearGradient></defs>
            <rect className="br" x={x} y={bTop} width={bW} height={bH} rx="3" fill={`url(#${gId})`} data-l={l} data-v={vs[i]} data-p={`${Math.round(Math.abs(vs[i])/tot*100)}%`} data-rk={i+1} style={{cursor:"pointer",transition:"opacity 0.15s"}}/>
            <text x={mid} y={lblY} textAnchor="middle" fill={col} fontSize="9" fontWeight="500" fontFamily="'DM Mono',monospace">{fmt(vs[i])}</text>
            <text x={mid} y={pT+cH+14} textAnchor="end" fill={tc} fontSize="9" fontFamily="'DM Mono',monospace" transform={`rotate(-38,${mid},${pT+cH+14})`}>{trunc(l,11)}</text>
          </g>
        );
      })}
    </svg>
  );
};