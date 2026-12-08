import{r as a,d as g,j as f}from"./vendor-react-l8rqphrA.js";import{p as u,b1 as c,bq as p,b4 as y,cQ as h,ck as w,cR as x}from"./csv-XtdP-R19.js";import{C as v}from"./rangeText-D7AcnAPB.js";const k=["record","do"];function m(e,n,o){if(e.pathname!==n.pathname)return!0;const t=new URLSearchParams(e.search),r=new URLSearchParams(n.search);return o.some(i=>t.get(i)!==r.get(i))}function I(e,n={}){const o=n.subject??k,t=a.useRef(!1),r=g(({currentLocation:s,nextLocation:l})=>e&&!t.current&&m(s,l,o));return a.useEffect(()=>{if(!e)return;const s=l=>{t.current||(l.preventDefault(),l.returnValue="")};return window.addEventListener("beforeunload",s),()=>window.removeEventListener("beforeunload",s)},[e]),{guard:f.jsx(v,{open:r.state==="blocked",onOpenChange:s=>{!s&&r.state==="blocked"&&!t.current&&r.reset()},title:n.title??"Leave without saving?",message:n.message??"What you entered is lost.",confirmLabel:"Leave",danger:!0,onConfirm:()=>{t.current=!0,r.state==="blocked"&&r.proceed()}}),release(){t.current=!0}}}const H=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 240 160">
  <title>H-L045 — Pipe inclined at 45°, up</title>
  <!-- Side view: pipe fixed with its axis at 45 degrees, ring seam welded upward. -->
  <g fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
    <line x1="14" y1="134" x2="226" y2="134" stroke-opacity="0.45" stroke-dasharray="6 4"/>
    <g transform="translate(104 72) rotate(-45)">
      <path d="M-56 -22 H56 A7 22 0 0 1 56 22 H-56"/>
      <ellipse cx="-56" cy="0" rx="7" ry="22"/>
      <ellipse cx="-56" cy="0" rx="5" ry="18"/>
      <path d="M-5 -22 A7 22 0 0 1 -5 22 H5 A7 22 0 0 0 5 -22 Z" fill="currentColor" fill-opacity="0.35"/>
    </g>
    <g data-direction="up">
      <line x1="208" y1="112" x2="208" y2="40"/>
      <polyline points="202,52 208,40 214,52"/>
    </g>
  </g>
  <text x="12" y="151" font-family="'Hanken Grotesk', system-ui, sans-serif" font-size="16" font-weight="600" fill="currentColor">H-L045</text>
</svg>
`,C=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 240 160">
  <title>J-L045 — Pipe inclined at 45°, down</title>
  <!-- Side view: pipe fixed with its axis at 45 degrees, ring seam welded downward. -->
  <g fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
    <line x1="14" y1="134" x2="226" y2="134" stroke-opacity="0.45" stroke-dasharray="6 4"/>
    <g transform="translate(104 72) rotate(-45)">
      <path d="M-56 -22 H56 A7 22 0 0 1 56 22 H-56"/>
      <ellipse cx="-56" cy="0" rx="7" ry="22"/>
      <ellipse cx="-56" cy="0" rx="5" ry="18"/>
      <path d="M-5 -22 A7 22 0 0 1 -5 22 H5 A7 22 0 0 0 5 -22 Z" fill="currentColor" fill-opacity="0.35"/>
    </g>
    <g data-direction="down">
      <line x1="208" y1="40" x2="208" y2="112"/>
      <polyline points="202,100 208,112 214,100"/>
    </g>
  </g>
  <text x="12" y="151" font-family="'Hanken Grotesk', system-ui, sans-serif" font-size="16" font-weight="600" fill="currentColor">J-L045</text>
</svg>
`,P=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 240 160">
  <title>PA — Flat</title>
  <!-- Section across the joint: plates lying flat, V groove filled from above. -->
  <g fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
    <line x1="14" y1="134" x2="226" y2="134" stroke-opacity="0.45" stroke-dasharray="6 4"/>
    <path d="M26 74 H102 L118 102 V110 H26 Z"/>
    <path d="M214 74 H138 L122 102 V110 H214 Z"/>
    <path d="M102 74 L118 102 H122 L138 74 Q120 66 102 74 Z" fill="currentColor" fill-opacity="0.35"/>
  </g>
  <text x="12" y="151" font-family="'Hanken Grotesk', system-ui, sans-serif" font-size="16" font-weight="600" fill="currentColor">PA</text>
</svg>
`,_=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 240 160">
  <title>PB — Horizontal-vertical</title>
  <!-- Section across a T joint: horizontal plate, vertical web, fillet in the corner above the plate. -->
  <g fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
    <line x1="14" y1="134" x2="226" y2="134" stroke-opacity="0.45" stroke-dasharray="6 4"/>
    <rect x="26" y="94" width="188" height="30"/>
    <rect x="105" y="22" width="30" height="72"/>
    <path d="M135 68 V94 H161 Q141 89 135 68 Z" fill="currentColor" fill-opacity="0.35"/>
  </g>
  <text x="12" y="151" font-family="'Hanken Grotesk', system-ui, sans-serif" font-size="16" font-weight="600" fill="currentColor">PB</text>
</svg>
`,b=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 240 160">
  <title>PC — Horizontal</title>
  <!-- Front view: upright plate, seam running horizontally. -->
  <g fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
    <line x1="14" y1="134" x2="226" y2="134" stroke-opacity="0.45" stroke-dasharray="6 4"/>
    <rect x="50" y="20" width="120" height="104"/>
    <rect x="50" y="62" width="120" height="20" fill="currentColor" fill-opacity="0.35"/>
  </g>
  <text x="12" y="151" font-family="'Hanken Grotesk', system-ui, sans-serif" font-size="16" font-weight="600" fill="currentColor">PC</text>
</svg>
`,j=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 240 160">
  <title>PD — Horizontal-overhead</title>
  <!-- Section across a T joint: horizontal plate overhead, web hanging below, fillet in the corner under the plate. -->
  <g fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
    <line x1="14" y1="134" x2="226" y2="134" stroke-opacity="0.45" stroke-dasharray="6 4"/>
    <rect x="26" y="24" width="188" height="30"/>
    <rect x="105" y="54" width="30" height="64"/>
    <path d="M135 80 V54 H161 Q141 59 135 80 Z" fill="currentColor" fill-opacity="0.35"/>
  </g>
  <text x="12" y="151" font-family="'Hanken Grotesk', system-ui, sans-serif" font-size="16" font-weight="600" fill="currentColor">PD</text>
</svg>
`,L=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 240 160">
  <title>PE — Overhead</title>
  <!-- Section across the joint: plates overhead, V groove filled from below. -->
  <g fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
    <line x1="14" y1="134" x2="226" y2="134" stroke-opacity="0.45" stroke-dasharray="6 4"/>
    <path d="M26 24 H118 V32 L102 60 H26 Z"/>
    <path d="M214 24 H122 V32 L138 60 H214 Z"/>
    <path d="M102 60 L118 32 H122 L138 60 Q120 68 102 60 Z" fill="currentColor" fill-opacity="0.35"/>
  </g>
  <text x="12" y="151" font-family="'Hanken Grotesk', system-ui, sans-serif" font-size="16" font-weight="600" fill="currentColor">PE</text>
</svg>
`,z=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 240 160">
  <title>PF — Vertical up</title>
  <!-- Front view: upright plate, seam running vertically, welded upward. -->
  <g fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
    <line x1="14" y1="134" x2="226" y2="134" stroke-opacity="0.45" stroke-dasharray="6 4"/>
    <rect x="50" y="20" width="120" height="104"/>
    <rect x="100" y="20" width="20" height="104" fill="currentColor" fill-opacity="0.35"/>
    <g data-direction="up">
      <line x1="204" y1="118" x2="204" y2="30"/>
      <polyline points="198,42 204,30 210,42"/>
    </g>
  </g>
  <text x="12" y="151" font-family="'Hanken Grotesk', system-ui, sans-serif" font-size="16" font-weight="600" fill="currentColor">PF</text>
</svg>
`,M=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 240 160">
  <title>PG — Vertical down</title>
  <!-- Front view: upright plate, seam running vertically, welded downward. -->
  <g fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
    <line x1="14" y1="134" x2="226" y2="134" stroke-opacity="0.45" stroke-dasharray="6 4"/>
    <rect x="50" y="20" width="120" height="104"/>
    <rect x="100" y="20" width="20" height="104" fill="currentColor" fill-opacity="0.35"/>
    <g data-direction="down">
      <line x1="204" y1="30" x2="204" y2="118"/>
      <polyline points="198,106 204,118 210,106"/>
    </g>
  </g>
  <text x="12" y="151" font-family="'Hanken Grotesk', system-ui, sans-serif" font-size="16" font-weight="600" fill="currentColor">PG</text>
</svg>
`,A=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 240 160">
  <title>PH — Pipe fixed, vertical up</title>
  <!-- Side view: pipe fixed with its axis horizontal, ring seam welded upward. -->
  <g fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
    <line x1="14" y1="134" x2="226" y2="134" stroke-opacity="0.45" stroke-dasharray="6 4"/>
    <path d="M30 42 H170 A11 34 0 0 1 170 110 H30"/>
    <ellipse cx="30" cy="76" rx="11" ry="34"/>
    <ellipse cx="30" cy="76" rx="8" ry="29"/>
    <path d="M94 42 A11 34 0 0 1 94 110 H106 A11 34 0 0 0 106 42 Z" fill="currentColor" fill-opacity="0.35"/>
    <g data-direction="up">
      <line x1="208" y1="112" x2="208" y2="40"/>
      <polyline points="202,52 208,40 214,52"/>
    </g>
  </g>
  <text x="12" y="151" font-family="'Hanken Grotesk', system-ui, sans-serif" font-size="16" font-weight="600" fill="currentColor">PH</text>
</svg>
`,S=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 240 160">
  <title>PJ — Pipe fixed, vertical down</title>
  <!-- Side view: pipe fixed with its axis horizontal, ring seam welded downward. -->
  <g fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
    <line x1="14" y1="134" x2="226" y2="134" stroke-opacity="0.45" stroke-dasharray="6 4"/>
    <path d="M30 42 H170 A11 34 0 0 1 170 110 H30"/>
    <ellipse cx="30" cy="76" rx="11" ry="34"/>
    <ellipse cx="30" cy="76" rx="8" ry="29"/>
    <path d="M94 42 A11 34 0 0 1 94 110 H106 A11 34 0 0 0 106 42 Z" fill="currentColor" fill-opacity="0.35"/>
    <g data-direction="down">
      <line x1="208" y1="40" x2="208" y2="112"/>
      <polyline points="202,100 208,112 214,100"/>
    </g>
  </g>
  <text x="12" y="151" font-family="'Hanken Grotesk', system-ui, sans-serif" font-size="16" font-weight="600" fill="currentColor">PJ</text>
</svg>
`,d=Object.freeze({"positions/PA.svg":P,"positions/PB.svg":_,"positions/PC.svg":b,"positions/PD.svg":j,"positions/PE.svg":L,"positions/PF.svg":z,"positions/PG.svg":M,"positions/PH.svg":A,"positions/PJ.svg":S,"positions/H-L045.svg":H,"positions/J-L045.svg":C});function B(e){return e===null||!Object.hasOwn(d,e)?null:d[e]??null}const G={sm:{style:{width:72,height:48},className:"inline-block flex-none [&>svg]:h-full [&_text]:hidden"},lg:{style:{width:"100%",maxWidth:480},className:"block [&>svg]:h-auto"}};function N({imagePath:e,code:n,label:o,size:t="sm"}){const r=B(e);if(r===null)return null;const i=G[t];return f.jsx("span",{role:"img","aria-label":`${n} — ${o}`,className:u("text-ink [&>svg]:block [&>svg]:w-full [&_*]:[vector-effect:non-scaling-stroke]",i.className),style:i.style,dangerouslySetInnerHTML:{__html:r}})}const E=new Set(["confirmation","revalidation","historic"]);function T(e,n,o){return{standard:e.standard,revalidation_method:e.revalidation_method??null,date_of_welding:e.date_of_welding??"",enrolment_active:e.enrolment_active===!0,enrolment_removed_at:null,events:n.filter(t=>E.has(t.kind)).map(t=>({kind:t.kind,confirmed_on:t.confirmed_on,backfilled:t.backfilled,covers_through:t.covers_through,confirmer_name:t.confirmer_name})),certificates:o.map(t=>({valid_from:t.valid_from,valid_to:t.valid_to})),record_state:e.record_state??"live"}}function J(e,n,o){const t=c(e,o).next_due_on,r=c({...e,events:[...e.events,{kind:"confirmation",confirmed_on:n,backfilled:!1}]},o),i=n>t;return{after:r,late:i,daysLate:i?p(t,n):0,reanchors:n<t}}function V(e){return{from:w(e,-x),graceEnd:y(e,h)}}function R(e,n,o){if(e==null||e==="")return"empty";if(e>o)return"future";const t=V(n);return e<t.from?"early":e>t.graceEnd?"past_grace":null}export{N as P,R as a,J as b,V as c,B as p,T as s,I as u};
