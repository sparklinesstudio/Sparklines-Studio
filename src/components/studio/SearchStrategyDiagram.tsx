const labels = [
  ["BUYER QUESTION", "RELEVANT PAGE", "NEXT STEP"],
  ["SERVICE", "PROJECT", "LOCAL CONTEXT"],
  ["DISCOVERY", "EVIDENCE", "ENQUIRY"],
  ["VISIBILITY", "ENGAGEMENT", "OUTCOME"],
];

export function SearchStrategyDiagram({ step }: { step: number }) {
  const words = labels[step % labels.length];
  return <svg className={`search-strategy-diagram search-diagram-${step % 4}`} viewBox="0 0 600 360" aria-hidden="true" focusable="false">
    <rect width="600" height="360" fill={step % 2 ? "#e8edff" : "#073bff"}/>
    <g fill="none" stroke={step % 2 ? "#073bff" : "#f3f3ef"} opacity=".15"><circle cx="300" cy="180" r="138"/><circle cx="300" cy="180" r="100"/><path d="M0 90h600M0 270h600M150 0v360M450 0v360"/></g>
    <g stroke="#11130f" strokeWidth="2.5" strokeLinejoin="round">
      <path d="M127 173h346" className="search-diagram-route" fill="none" stroke={step % 2 ? "#073bff" : "#f3cd76"} strokeWidth="5" strokeDasharray="8 7"/>
      {words.map((label,index)=><g className={`search-diagram-node search-diagram-node-${index}`} key={label}>
        <rect x={52+index*179} y="119" width="145" height="114" fill="#11130f"/>
        <rect x={46+index*179} y="112" width="145" height="114" fill={index===1 ? "#ff601c" : "#f3f3ef"}/>
        {step % 4 === 0 ? <g transform={`translate(${118+index*179} 164)`}><circle r="24" fill={index===1 ? "#f3f3ef" : "#e8edff"}/><path d="m18 18 16 16" strokeWidth="6"/></g>
        : step % 4 === 1 ? <g transform={`translate(${81+index*179} 137)`}><rect width="76" height="58" fill={index===1 ? "#f3f3ef" : "#e8edff"}/><path d="M0 17h76m-62 15h48m-48 12h29"/></g>
        : step % 4 === 2 ? <g transform={`translate(${118+index*179} 164)`}><circle r="25" fill={index===1 ? "#f3f3ef" : "#e8edff"}/><path d="m-13 0 9 10 19-23" strokeWidth="4" fill="none"/></g>
        : <g transform={`translate(${83+index*179} 139)`}><path d="M0 57V30h15v27m12 0V16h15v41m12 0V0h15v57" fill={index===1 ? "#f3f3ef" : "#073bff"}/></g>}
        <text x={118+index*179} y="271" fill={step % 2 ? "#11130f" : "#f3f3ef"} stroke="none" textAnchor="middle" fontFamily="monospace" fontSize="11">{label}</text>
      </g>)}
    </g>
    <text x="25" y="33" fill={step % 2 ? "#073bff" : "#f3f3ef"} fontFamily="monospace" fontSize="11" letterSpacing="1.5">SPARKLINES / STRATEGY {String(step+1).padStart(2,"0")}</text>
  </svg>;
}
