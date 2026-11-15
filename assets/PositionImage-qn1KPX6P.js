import{r as g,j as e}from"./vendor-react-BlgGyhLi.js";import{u as H,ax as B,aw as z,az as A,aA as N,e as p,D,aq as M,d as J,X as F,w as L}from"./csv-7LK7EiDk.js";import{d as S}from"./storage-RQei8Fsc.js";const _="The PDF could not be made — try again, or tell WQMS.",I="The PDF could not be found — make it again.",Z="This PDF has expired — make it again.";function O(n,o){const t=document.createElement("a");t.href=n,t.download=o,t.style.display="none",document.body.appendChild(t),t.click(),t.remove()}function T({path:n,fileName:o,size:t}){const a=F(),[s,l]=g.useState(!1),c=async()=>{if(n!==null){l(!0);try{O(await S(n,600,{download:o}),o)}catch{a.show("Could not make the download link — try again.")}finally{l(!1)}}};return e.jsx(p,{...t===void 0?{}:{size:t},disabled:n===null||s,onClick:()=>void c(),children:"Download"})}function ln(n){var k,C;const{company:o,timeZone:t}=H(),[a,s]=g.useState(!1),[l,c]=g.useState(null),[y,h]=g.useState(null),i=B(y),w=z(i.mediaId===null?[]:[i.mediaId]),f=n.kind==="combined"?"Combined PDF":"Auditor pack",m=n.kind==="combined"?A(n.welderCode,n.designation):N(n.welderCode),x=n.size===void 0?{}:{size:n.size},P=async()=>{s(!0),c(null);try{const r={timeZone:t},b=n.kind==="combined"?await M("combined",{company_id:o.company_id,qualification_ids:[n.qualificationId]},r):await M("auditor_pack",{company_id:o.company_id,welder_id:n.welderId},r);h(b)}catch(r){c(J(r).message)}finally{s(!1)}},v=()=>{h(null),c(null)},d="inline-flex flex-wrap items-center gap-x-2 gap-y-1",u="text-[12px] text-secondary";if(y===null)return e.jsxs("span",{className:d,children:[e.jsx(p,{...x,disabled:a,onClick:()=>void P(),children:f}),l!==null&&e.jsx("span",{role:"alert",className:`${u} text-band-overdue-ink`,children:l})]});if(i.status==="failed"||i.status==="expired")return e.jsxs("span",{className:d,children:[e.jsx("span",{role:"alert",className:`${u} text-band-overdue-ink`,children:i.status==="expired"?Z:i.error??_}),e.jsx(p,{...x,variant:"ghost",onClick:v,children:"Try again"})]});if(i.status==="ready"){const r=i.mediaId===null?null:((C=(k=w.data)==null?void 0:k.get(i.mediaId))==null?void 0:C.path)??null;return w.data!==void 0&&r===null?e.jsxs("span",{className:d,children:[e.jsx("span",{role:"alert",className:`${u} text-band-overdue-ink`,children:I}),e.jsx(p,{...x,variant:"ghost",onClick:v,children:"Try again"})]}):e.jsxs("span",{className:d,children:[e.jsx(T,{path:r,fileName:m,...n.size===void 0?{}:{size:n.size}}),e.jsx("span",{className:"break-all font-mono text-[11px] text-muted",children:m})]})}return e.jsxs("span",{className:d,children:[e.jsx(p,{...x,disabled:!0,children:f}),e.jsxs("span",{role:"status",className:`inline-flex items-center gap-1.5 ${u}`,children:[e.jsx(D,{tone:"due_week"}),"Making the PDF…"]})]})}const E=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 240 160">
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
  <text x="12" y="151" font-family="'JetBrains Mono', ui-monospace, Menlo, monospace" font-size="12" font-weight="500" fill="currentColor">H-L045</text>
</svg>
`,V=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 240 160">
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
  <text x="12" y="151" font-family="'JetBrains Mono', ui-monospace, Menlo, monospace" font-size="12" font-weight="500" fill="currentColor">J-L045</text>
</svg>
`,$=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 240 160">
  <title>PA — Flat</title>
  <!-- Section across the joint: plates lying flat, V groove filled from above. -->
  <g fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
    <line x1="14" y1="134" x2="226" y2="134" stroke-opacity="0.45" stroke-dasharray="6 4"/>
    <path d="M26 74 H102 L118 102 V110 H26 Z"/>
    <path d="M214 74 H138 L122 102 V110 H214 Z"/>
    <path d="M102 74 L118 102 H122 L138 74 Q120 66 102 74 Z" fill="currentColor" fill-opacity="0.35"/>
  </g>
  <text x="12" y="151" font-family="'JetBrains Mono', ui-monospace, Menlo, monospace" font-size="12" font-weight="500" fill="currentColor">PA</text>
</svg>
`,Q=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 240 160">
  <title>PB — Horizontal-vertical</title>
  <!-- Section across a T joint: horizontal plate, vertical web, fillet in the corner above the plate. -->
  <g fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
    <line x1="14" y1="134" x2="226" y2="134" stroke-opacity="0.45" stroke-dasharray="6 4"/>
    <rect x="26" y="94" width="188" height="30"/>
    <rect x="105" y="22" width="30" height="72"/>
    <path d="M135 68 V94 H161 Q141 89 135 68 Z" fill="currentColor" fill-opacity="0.35"/>
  </g>
  <text x="12" y="151" font-family="'JetBrains Mono', ui-monospace, Menlo, monospace" font-size="12" font-weight="500" fill="currentColor">PB</text>
</svg>
`,q=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 240 160">
  <title>PC — Horizontal</title>
  <!-- Front view: upright plate, seam running horizontally. -->
  <g fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
    <line x1="14" y1="134" x2="226" y2="134" stroke-opacity="0.45" stroke-dasharray="6 4"/>
    <rect x="50" y="20" width="120" height="104"/>
    <rect x="50" y="62" width="120" height="20" fill="currentColor" fill-opacity="0.35"/>
  </g>
  <text x="12" y="151" font-family="'JetBrains Mono', ui-monospace, Menlo, monospace" font-size="12" font-weight="500" fill="currentColor">PC</text>
</svg>
`,G=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 240 160">
  <title>PD — Horizontal-overhead</title>
  <!-- Section across a T joint: horizontal plate overhead, web hanging below, fillet in the corner under the plate. -->
  <g fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
    <line x1="14" y1="134" x2="226" y2="134" stroke-opacity="0.45" stroke-dasharray="6 4"/>
    <rect x="26" y="24" width="188" height="30"/>
    <rect x="105" y="54" width="30" height="64"/>
    <path d="M135 80 V54 H161 Q141 59 135 80 Z" fill="currentColor" fill-opacity="0.35"/>
  </g>
  <text x="12" y="151" font-family="'JetBrains Mono', ui-monospace, Menlo, monospace" font-size="12" font-weight="500" fill="currentColor">PD</text>
</svg>
`,R=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 240 160">
  <title>PE — Overhead</title>
  <!-- Section across the joint: plates overhead, V groove filled from below. -->
  <g fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
    <line x1="14" y1="134" x2="226" y2="134" stroke-opacity="0.45" stroke-dasharray="6 4"/>
    <path d="M26 24 H118 V32 L102 60 H26 Z"/>
    <path d="M214 24 H122 V32 L138 60 H214 Z"/>
    <path d="M102 60 L118 32 H122 L138 60 Q120 68 102 60 Z" fill="currentColor" fill-opacity="0.35"/>
  </g>
  <text x="12" y="151" font-family="'JetBrains Mono', ui-monospace, Menlo, monospace" font-size="12" font-weight="500" fill="currentColor">PE</text>
</svg>
`,U=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 240 160">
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
  <text x="12" y="151" font-family="'JetBrains Mono', ui-monospace, Menlo, monospace" font-size="12" font-weight="500" fill="currentColor">PF</text>
</svg>
`,X=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 240 160">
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
  <text x="12" y="151" font-family="'JetBrains Mono', ui-monospace, Menlo, monospace" font-size="12" font-weight="500" fill="currentColor">PG</text>
</svg>
`,W=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 240 160">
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
  <text x="12" y="151" font-family="'JetBrains Mono', ui-monospace, Menlo, monospace" font-size="12" font-weight="500" fill="currentColor">PH</text>
</svg>
`,K=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 240 160">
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
  <text x="12" y="151" font-family="'JetBrains Mono', ui-monospace, Menlo, monospace" font-size="12" font-weight="500" fill="currentColor">PJ</text>
</svg>
`,j=Object.freeze({"positions/PA.svg":$,"positions/PB.svg":Q,"positions/PC.svg":q,"positions/PD.svg":G,"positions/PE.svg":R,"positions/PF.svg":U,"positions/PG.svg":X,"positions/PH.svg":W,"positions/PJ.svg":K,"positions/H-L045.svg":E,"positions/J-L045.svg":V});function Y(n){return n===null||!Object.hasOwn(j,n)?null:j[n]??null}const nn={sm:{style:{width:72,height:48},className:"inline-block flex-none [&>svg]:h-full [&_text]:hidden"},lg:{style:{width:"100%",maxWidth:480},className:"block [&>svg]:h-auto"}};function sn({imagePath:n,code:o,label:t,size:a="sm"}){const s=Y(n);if(s===null)return null;const l=nn[a];return e.jsx("span",{role:"img","aria-label":`${o} — ${t}`,className:L("text-ink [&>svg]:block [&>svg]:w-full [&_*]:[vector-effect:non-scaling-stroke]",l.className),style:l.style,dangerouslySetInnerHTML:{__html:s}})}export{T as D,sn as P,ln as a,Y as p};
