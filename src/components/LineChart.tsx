import { type FC } from "react";
import { fmt, fmtMonth } from "../utils/formatters";
import { type ChartProps } from "../types";

export const LineChart: FC<ChartProps> = ({ labels, values, chartId, dark }) => {
  const W=540,H=200,pL=60,pR=16,pT=20,pB=28,cW=W-pL-pR,cH=H-pT-pB,n=labels.length;
  const max=Math.max(...values,1), min=Math.min(...values,0), rng=max-min||1;
  const gx=(i: number)=>pL+(i/Math.max(n-1,1))*cW;
  const gy=(v: number)=>pT+cH-((v-min)/rng)*cH;
  const gc=dark?"rgba(255,255,255,0.04)":"rgba(0,0,0,0.04)";
  const tc=dark?"rgba(255,255,255,0.3)":"rgba(0,0,0,0.35)";
  const lc=dark?"#C4A35A":"#9A7A3A";
  const cpX=(i: number,j: number)=>(gx(i)+gx(j))/2;
  let lP=`M ${gx(0)} ${gy(values[0])}`;
  for(let i=1;i<n;i++){const mx=cpX(i-1,i);lP+=` C ${mx} ${gy(values[i-1])}, ${mx} ${gy(values[i])}, ${gx(i)} ${gy(values[i])}`;}
  const aP=lP+` L ${gx(n-1)} ${pT+cH} L ${gx(0)} ${pT+cH} Z`;
  const showEvery=n>36?6:n>24?4:n>12?2:1, dotR=n>24?2:n>12?3:4, lgId=`lg${chartId}`;
  return (
    <svg id={chartId} viewBox={`0 0 ${W} ${H}`} style={{width:"100%",display:"block"}}>
      <defs><linearGradient id={lgId} x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor={lc} stopOpacity="0.14"/><stop offset="100%" stopColor={lc} stopOpacity="0"/></linearGradient></defs>
      {[0,1,2,3,4].map(i=>{const v=min+(rng/4)*i,y=gy(v);return <g key={i}><line x1={pL} y1={y} x2={W-pR} y2={y} stroke={gc} strokeWidth="1"/><text x={pL-8} y={y+4} textAnchor="end" fill={tc} fontSize="9" fontFamily="'DM Mono',monospace">{fmt(v)}</text></g>;})}
      <path d={aP} fill={`url(#${lgId})`} pointerEvents="none"/>
      <path d={lP} fill="none" stroke={lc} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" pointerEvents="none"/>
      {labels.map((l,i)=>{
        const x=gx(i),y=gy(values[i]);
        return (
          <g key={i}>
            <circle className="lp" cx={x} cy={y} r="10" fill="transparent" data-l={l} data-v={values[i]} data-rk={i+1} style={{cursor:"pointer"}}/>
            {(n<=20||i%showEvery===0||i===n-1)&&<circle cx={x} cy={y} r={dotR} fill={lc} stroke={dark?"#1C1A16":"#FAF6EF"} strokeWidth="1.5" pointerEvents="none"/>}
            {(n<=8||(i%showEvery===0&&n<=20)||i===0||i===n-1)&&<text x={x} y={y-9} textAnchor="middle" fill={lc} fontSize="9" fontWeight="500" fontFamily="'DM Mono',monospace" pointerEvents="none">{fmt(values[i])}</text>}
            {(n<=10||i%showEvery===0||i===n-1)&&<text x={x} y={pT+cH+16} textAnchor="middle" fill={tc} fontSize="8" fontFamily="'DM Mono',monospace" pointerEvents="none">{fmtMonth(l)}</text>}
          </g>
        );
      })}
    </svg>
  );
};