const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/sentryAdapter-CDdBCt9u.js","assets/react-DvXU6kJ2.js"])))=>i.map(i=>d[i]);
import{Fs as e,Is as t,Rs as n,zs as r}from"./StatCard-CfKnq2v9.js";var i=e(),a={primary:`accent`,success:`good`,prestige:`warn`,info:`info`,smart:`violet`,neutral:`textMuted`,ghost:`textMuted`,danger:`danger`,plain:`text`},o=({variant:e,color:t,theme:n,disabled:r})=>{let i=e&&a[e];return i?r?n.color.disabled:n.color[i]:t},s={white:`255, 255, 255`,darkgrey:`169, 169, 169`},c=e=>{let t=e.replace(`#`,``),n=t.length===3?t.split(``).map(e=>e+e).join(``):t,r=parseInt(n,16);return`${r>>16&255}, ${r>>8&255}, ${r&255}`},l=e=>e?e.startsWith(`#`)?c(e):s[e]??`255, 255, 255`:`255, 255, 255`,u=t`
  0%, 100% { box-shadow: 0 0 0 0 rgba(var(--glow-rgb), 0); }
  50% { box-shadow: 0 0 8px 2px rgba(var(--glow-rgb), 0.55); }
`,d=e=>Math.min(100,Math.max(0,e??0)),f=({disabled:e,$progress:t,$secondaryProgress:r,$progressColor:i,$secondaryProgressColor:a,theme:o})=>{if(t==null&&r==null)return null;let s=i??o.color.good,c=a??o.color.warn,l=d(t),u=d(l+(r??0)),f=e?`20`:`61`,p=e?`20`:`52`;return n`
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
  animation: ${e=>e.$pulse&&!e.disabled?n`${u} 1.8s ease-in-out infinite`:`none`};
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
`,y=`modulepreload`,b=function(e){return`/tens/dev/`+e},x={},S=function(e){return e.pathname.endsWith(`.css`)},C=function(e,t,n){if(t in e)return e[t];let r=n();if(!r){e[t]=void 0;return}let i=r.then(()=>{e[t]=void 0},n=>{throw e[t]=void 0,n});return e[t]=i,i},w=function(e,t,n){let r=Promise.resolve();if(t&&t.length>0){let e,i=document.querySelector(`meta[property=csp-nonce]`),a=i?.nonce||i?.getAttribute(`nonce`);function o(e){return Promise.all(e.map(e=>Promise.resolve(e).then(e=>({status:`fulfilled`,value:e}),e=>({status:`rejected`,reason:e}))))}function s(e){return import.meta.resolve?new URL(import.meta.resolve(e)):new URL(e,import.meta.url)}r=o(t.map(t=>{t=b(t,n);let r=s(t),i=S(r);return C(x,r.href,()=>{if(e===void 0){e={all:new Set,styles:new Set};let t=document.getElementsByTagName(`link`);for(let n=t.length-1;n>=0;n--){let r=t[n];e.all.add(r.href),r.rel===`stylesheet`&&e.styles.add(r.href)}}if((i?e.styles:e.all).has(r.href))return;let t=document.createElement(`link`);if(t.rel=i?`stylesheet`:y,i||(t.as=`script`),t.crossOrigin=``,t.href=r.href,a&&t.setAttribute(`nonce`,a),document.head.appendChild(t),i)return new Promise((e,n)=>{let i=a=>{t.removeEventListener(`load`,i),t.removeEventListener(`error`,i),a.type===`error`?n(Error(`Unable to preload CSS for ${r}`)):e(a)};t.addEventListener(`load`,i),t.addEventListener(`error`,i)})})}).filter(e=>e!==void 0))}function i(e){let t=new Event(`vite:preloadError`,{cancelable:!0});if(t.payload=e,window.dispatchEvent(t),!t.defaultPrevented)throw e}return r.then(t=>{for(let e of t||[])e.status===`rejected`&&i(e.reason);return e().catch(i)})},T=()=>w(()=>import(`./sentryAdapter-CDdBCt9u.js`),__vite__mapDeps([0,1]));export{m as a,f as c,_ as i,w as n,h as o,p as r,v as s,T as t};