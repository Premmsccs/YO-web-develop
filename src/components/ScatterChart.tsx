import { type FC } from "react";
import { PALETTE } from "../constants";
import { fmt, trunc } from "../utils/formatters";
import { type ChartProps } from "../types";

export const ScatterChart: FC<ChartProps> = ({ labels, values, chartId, dark }) => {
  const W=540,H=270,pL=60,pR=16,pT=24,pB=56,cW=W-pL-pR,cH=H-pT-pB,n=labels.length;
  const max=Math.max(...values,1), min=Math.min(...values,0), rng=max-min||1;
  const gc=dark?"rgba(255,255,255,0.04)":"rgba(0,0,0,0.04)";
  const tc=dark?"rgba(255,255,255,0.3)":"rgba(0,0,0,0.35)";
  const gx=(i: number)=>pL+((i+0.5)/n)*cW;
  const gy=(v: number)=>pT+cH-((v-min)/rng)*cH;
  const maxR=18, minR=5;
  const maxAbs=Math.max(...values.map(Math.abs),1);
  return (
    <svg id={chartId} viewBox={`0 0 ${W} ${H}`} style={{width:"100%",display:"block"}}>
      {[0,1,2,3,4].map(i=>{
        const v=min+(rng/4)*i, y=gy(v);
        return <g key={i}><line x1={pL} y1={y} x2={W-pR} y2={y} stroke={gc} strokeWidth="1"/><text x={pL-8} y={y+4} textAnchor="end" fill={tc} fontSize="9" fontFamily="'DM Mono',monospace">{fmt(v)}</text></g>;
      })}
      {labels.map((l,i)=>{
        const x=gx(i), y=gy(values[i]);
        const col=PALETTE[i%PALETTE.length];
        const r=minR+(Math.abs(values[i])/maxAbs)*(maxR-minR);
        const pct=Math.round(Math.abs(values[i])/maxAbs*100);
        return (
          <g key={i}>
            <circle className="ps" cx={x} cy={y} r={r} fill={col} fillOpacity="0.75" stroke={col} strokeWidth="1.5"
              data-l={l} data-v={values[i]} data-p={`${pct}%`} data-rk={i+1}
              style={{cursor:"pointer",transition:"opacity 0.15s"}}/>
            {n<=12&&<text x={x} y={pT+cH+14} textAnchor="end" fill={tc} fontSize="8" fontFamily="'DM Mono',monospace"
              transform={`rotate(-38,${x},${pT+cH+14})`}>{trunc(l,10)}</text>}
          </g>
        );
      })}
    </svg>
  );
};
