import{Es as e,Os as t,Ts as n,ks as r}from"./StatCard-Bq8lhmnm.js";var i=n(),a={primary:`accent`,success:`good`,prestige:`warn`,info:`info`,smart:`violet`,neutral:`textMuted`,ghost:`textMuted`,danger:`danger`,plain:`text`},o=({variant:e,color:t,theme:n,disabled:r})=>{let i=e&&a[e];return i?r?n.color.disabled:n.color[i]:t},s={white:`255, 255, 255`,darkgrey:`169, 169, 169`},c=e=>{let t=e.replace(`#`,``),n=t.length===3?t.split(``).map(e=>e+e).join(``):t,r=parseInt(n,16);return`${r>>16&255}, ${r>>8&255}, ${r&255}`},l=e=>e?e.startsWith(`#`)?c(e):s[e]??`255, 255, 255`:`255, 255, 255`,u=e`
  0%, 100% { box-shadow: 0 0 0 0 rgba(var(--glow-rgb), 0); }
  50% { box-shadow: 0 0 8px 2px rgba(var(--glow-rgb), 0.55); }
`,d=e=>Math.min(100,Math.max(0,e??0)),f=({disabled:e,$progress:n,$secondaryProgress:r,$progressColor:i,$secondaryProgressColor:a,theme:o})=>{if(n==null&&r==null)return null;let s=i??o.color.good,c=a??o.color.warn,l=d(n),u=d(l+(r??0)),f=e?`20`:`61`,p=e?`20`:`52`;return t`
    background: linear-gradient(
      to right,
      ${s}${f} 0%,
      ${s}${f} ${l}%,
      ${c}${p} ${l}%,
      ${c}${p} ${u}%,
      transparent ${u}%,
      transparent 100%
    ), ${o.color.surfaceSunken};
  `},p=r.button.withConfig({shouldForwardProp:e=>e!==`variant`})`
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 0.95em;
  font-weight: 600;
  margin: 0;
  padding: 0.5em 0.9em;
  border-radius: 6px;
  color: ${o};
  border: 1.5px solid ${o};
  background: ${e=>e.theme.color.surfaceSunken};
  ${f}
  cursor: ${e=>e.disabled?`not-allowed`:`pointer`};
  --glow-rgb: ${e=>l(o(e))};
  animation: ${e=>e.$pulse&&!e.disabled?t`${u} 1.8s ease-in-out infinite`:`none`};
  transition: filter 0.15s ease, transform 0.05s ease;

  &:hover:not(:disabled) {
    filter: brightness(1.25);
  }

  &:active:not(:disabled) {
    transform: scale(0.97);
  }

  &:focus-visible {
    outline: 2px solid ${o};
    outline-offset: 2px;
  }

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }
`,m=r.span.attrs({"aria-hidden":!0})`
  flex: 0 0 auto;
`,h=r.span`
  flex: 1 1 auto;
  min-width: 0;
  overflow: hidden;
  text-align: center;
  text-overflow: ellipsis;
  white-space: nowrap;
`,g=/^[^\p{L}\p{N}$€£(\[{"'“‘…+\-−×]/u,_=({children:e})=>{let t=Array.isArray(e)?e:[e];if(!t.every(e=>typeof e==`string`||typeof e==`number`))return(0,i.jsx)(h,{children:e});let n=t.join(``),r=n.indexOf(` `);return r===-1||!g.test(n)?(0,i.jsx)(h,{children:n}):(0,i.jsxs)(i.Fragment,{children:[(0,i.jsx)(m,{children:n.slice(0,r+1)}),(0,i.jsx)(h,{children:n.slice(r+1)})]})},v=r.span`
  position: absolute;
  width: 1px;
  height: 1px;
  padding: 0;
  margin: -1px;
  overflow: hidden;
  clip: rect(0, 0, 0, 0);
  white-space: nowrap;
  border: 0;
`,y={"overview section":null,"byte foundry section":null,"sleep mode section":null,"milestones section":{kind:`googolReached`},"storage section":{kind:`storageUnlocked`},"scale up section":{kind:`storageUnlocked`},"accelerate section":{kind:`anyOf`,conditions:[{kind:`tierPurchased`,tierId:`tier01`},{kind:`achievementEarned`,id:`tier01Bought`},{kind:`lifetimePurges`,min:1}]},"overclock section":{kind:`anyOf`,conditions:[{kind:`tierPurchased`,tierId:`tier10`},{kind:`achievementEarned`,id:`tier10Bought`}]},"power section":{kind:`anyOf`,conditions:[{kind:`powerPageUnlocked`},{kind:`achievementEarned`,id:`powerUser`}]},"prestige section":{kind:`googolReached`},"prestige ladder section":{kind:`googolReached`},"factory challenges section":{kind:`challengesPageUnlocked`},"tier autobuyers section":{kind:`lifetimePurges`,min:1},"compute flops section":{kind:`computeFlopsPageUnlocked`},"reboot section":{kind:`rebootReached`},"achievements section":{kind:`storageUnlocked`}};export{h as a,m as i,p as n,v as o,_ as r,f as s,y as t};