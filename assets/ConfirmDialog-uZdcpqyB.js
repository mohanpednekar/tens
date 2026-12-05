import{Js as e,ec as t,ic as n,t as r}from"./StatCard-Bkp-h5U-.js";import{r as i,t as a}from"./react-DvXU6kJ2.js";var o=i(a(),1),s=t(),c=`tens:confirm-cancelled`,l=()=>window.dispatchEvent(new Event(c)),u=e=>{l(),e?.()},d=()=>{if(typeof window>`u`||window.confirm.tensTracked)return;let e=window.confirm.bind(window),t=t=>{let n=e(t);return n||l(),n};t.tensTracked=!0,window.confirm=t},f=n.div`
  align-items: center;
  background: rgba(0, 0, 0, 0.72);
  bottom: 0;
  display: flex;
  justify-content: center;
  left: 0;
  padding: calc(1.5rem + env(safe-area-inset-top)) calc(1rem + env(safe-area-inset-right))
    calc(1.5rem + env(safe-area-inset-bottom)) calc(1rem + env(safe-area-inset-left));
  position: fixed;
  right: 0;
  top: 0;
  z-index: 950;
`,p=n(r)`
  align-items: stretch;
  display: flex;
  flex-direction: column;
  gap: ${e=>e.theme.space.md};
  max-width: 26rem;
  text-align: center;
  width: 100%;
`,m=n.h2`
  color: ${e=>e.theme.color.text};
  font-family: ${e=>e.theme.font.display};
  font-size: ${e=>e.theme.type.scale.lg.size};
  margin: 0;
`,h=n.div`
  color: ${e=>e.theme.color.textMuted};
  display: flex;
  flex-direction: column;
  gap: ${e=>e.theme.space.sm};
  margin: 0;
  text-align: left;

  p {
    margin: 0;
  }
`,g=n.div`
  display: flex;
  flex-wrap: wrap;
  gap: ${e=>e.theme.space.sm};
  justify-content: center;
  width: 100%;

  > button {
    flex: 1 1 8rem;
    min-width: 0;
  }
`,_=({open:t,title:n,children:r,confirmLabel:i=`Confirm`,cancelLabel:a=`Cancel`,confirmVariant:c=`prestige`,onConfirm:l,confirmDisabled:d=!1,onCancel:_,ariaLabel:v})=>{let y=(0,o.useRef)(null),b=(0,o.useId)(),x=(0,o.useRef)(_);return x.current=_,(0,o.useEffect)(()=>{if(!t)return;y.current?.focus();let e=e=>{e.key===`Escape`&&(e.preventDefault(),u(x.current))};return window.addEventListener(`keydown`,e),()=>window.removeEventListener(`keydown`,e)},[t]),t?(0,s.jsx)(f,{role:`dialog`,"aria-modal":`true`,"aria-labelledby":b,"aria-label":v??n,onClick:e=>{e.target===e.currentTarget&&u(_)},children:(0,s.jsxs)(p,{$raised:!0,children:[(0,s.jsx)(m,{id:b,children:n}),(0,s.jsx)(h,{children:r}),(0,s.jsxs)(g,{children:[(0,s.jsx)(e,{ref:y,type:`button`,variant:`neutral`,"aria-label":a,onClick:()=>u(_),children:a}),(0,s.jsx)(e,{type:`button`,variant:c,"aria-label":i,disabled:d,onClick:l,children:i})]})]})}):null};export{_ as n,d as r,c as t};