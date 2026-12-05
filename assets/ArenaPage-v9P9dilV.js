import{Ks as e,Li as t,Qs as n,dn as r,nc as i,ot as a,ps as o,r as s,t as c}from"./StatCard-dhlM9vXP.js";import{RootDiv as l}from"./ChallengesPage-2bw88SPS.js";import{a as u,b as d,c as f,d as p,f as m,g as h,h as g,i as _,n as v,p as y,r as b,t as x,u as S,v as C,y as w}from"./Switch-BQO7oJib.js";import{c as T}from"./index-R6zbz-wT.js";import{r as E,t as D}from"./react-DvXU6kJ2.js";var O=E(D(),1),k=n(),A=i.h2`
  color: ${e=>e.theme.color.textMuted};
  font-size: 0.85rem;
  letter-spacing: 0.04em;
  margin: 0;
  text-transform: uppercase;
`,j=i.p`
  color: ${e=>e.theme.color.textMuted};
  font-size: ${e=>e.theme.type.scale.xs.size};
  margin: 0.1rem 0 0.5rem;
  text-align: center;
`,M=i.div`
  align-items: center;
  display: flex;
  justify-content: space-between;
  gap: ${e=>e.theme.space.sm};
`,N=i(j).attrs({as:`div`})`
  align-items: center;
  display: flex;
  flex-wrap: wrap;
  gap: 0.4rem 0.6rem;
  justify-content: center;
  margin: 0.6rem 0 0;
`,P={"10m":`good`,"1h":`info`,"10h":`violet`},F=(e,t)=>e.color[P[t]]??e.color.accent,I=i(c)`
  border-left: 3px solid ${e=>F(e.theme,e.$formatId)};
  display: flex;
  flex-direction: column;
  gap: ${e=>e.theme.space.sm};
  padding: ${e=>e.theme.space.md} ${e=>e.theme.space.md} ${e=>e.theme.space.md} calc(${e=>e.theme.space.md} + 2px);
`,ee=i.div`
  display: flex;
  flex-direction: column;
  gap: ${e=>e.theme.space.sm};
`,te=i.div`
  align-items: baseline;
  display: flex;
  flex-wrap: wrap;
  gap: 0.1rem ${e=>e.theme.space.sm};
`,ne=i.span`
  color: ${e=>F(e.theme,e.$formatId)};
  font-family: ${e=>e.theme.font.display};
  font-size: ${e=>e.theme.type.scale.md.size};
  font-weight: 700;
`,L=i.span`
  color: ${e=>e.theme.color.textMuted};
  font-size: ${e=>e.theme.type.scale.xs.size};
`,re=i(L)`
  margin-inline-start: auto;
  white-space: nowrap;
`,R=i.p`
  color: ${e=>e.theme.color.text};
  font-family: ${e=>e.theme.font.display};
  font-size: 1.05rem;
  font-weight: 600;
  line-height: 1.3;
  margin: 0;
`,ie=i.div`
  display: flex;
  flex-wrap: wrap;
  gap: 0.3rem;
`,ae=i.span`
  background: ${e=>e.$tone===`rule`?`color-mix(in srgb, ${e.theme.color.warn} 16%, ${e.theme.color.surface})`:`transparent`};
  border: 1px solid ${e=>e.$tone===`rule`?e.theme.color.warn:e.theme.color.border};
  border-radius: 999px;
  color: ${e=>e.theme.color.text};
  font-size: ${e=>e.theme.type.scale.xs.size};
  font-weight: 600;
  padding: 0.1rem 0.55rem;
`,oe=i(L)`
  display: block;
  margin-top: 0.35rem;
`,se=i.div`
  align-items: center;
  display: flex;
  flex-wrap: wrap;
  gap: ${e=>e.theme.space.sm};
  justify-content: space-between;
`,z=i.div`
  color: ${e=>e.theme.color.textMuted};
  font-size: ${e=>e.theme.type.scale.sm.size};
  margin-top: ${e=>e.theme.space.xs};
  min-width: 0;

  strong {
    color: ${e=>e.theme.color[e.$won?`good`:`text`]};
  }
`,B=i.div`
  display: flex;
  flex-wrap: wrap;
  gap: ${e=>e.theme.space.sm};
`,ce=i(B)`
  margin-inline-start: auto;
`,V=i(e)`
  min-height: 2.25rem;
  min-width: 6.5rem;
  padding: 0 0.9em;
`,le=i(e)`
  min-height: 2.25rem;
  padding: 0 0.75em;
`,H=i(e)`
  font-size: ${e=>e.theme.type.scale.xs.size};
  min-height: 1.75rem;
  padding: 0 0.7em;
`,ue=i.div`
  background: ${e=>e.theme.color.border};
  border-radius: 999px;
  height: 6px;
  overflow: hidden;

  > span {
    background: ${e=>F(e.theme,e.$formatId)};
    display: block;
    height: 100%;
    width: ${e=>e.$percent}%;
  }
`,U=i.span`
  color: ${e=>e.theme.color.textMuted};
  display: block;
  font-size: 0.85rem;
`,de=i.div`
  background: ${e=>e.theme.color.border};
  border-radius: 999px;
  height: 0.4rem;
  margin-top: 0.3rem;
  overflow: hidden;

  > span {
    background: ${e=>e.theme.color.good};
    display: block;
    height: 100%;
    width: ${e=>e.$percent}%;
  }
`,W=i.div`
  align-items: center;
  display: flex;
  gap: 0.6rem;
  justify-content: space-between;
`,G=e=>{let t=Math.max(0,Math.ceil(e)),n=Math.floor(t/3600),r=Math.floor(t%3600/60),i=t%60;return n>0?`${n}h ${r}m`:r>0?`${r}m ${i}s`:`${i}s`},K=e=>{let t=Math.floor(Math.max(0,e)/3600);return t>=24?`${Math.floor(t/24)}d ${t%24}h`:G(e)},q=[{id:`buy`,title:`Auto-buy`,manual:e=>`${e.join(` `)} buying`},{id:`tickspeed`,title:`Auto-tickspeed`,manual:()=>`tickspeed`},{id:`global`,title:`Auto`,manual:e=>e.join(`, `)}],fe=e=>{if(!e.automations)return``;let t=new Set(e.automations),n=q.map(e=>({group:e,missing:v.filter(n=>n.group===e.id&&!t.has(n.key))})).filter(({missing:e})=>e.length>0).map(({group:e,missing:t})=>e.manual(t.map(e=>e.label)));return n.length>0?`Manual: ${n.join(`, `)}`:``},pe=i.div`
  align-items: center;
  display: flex;
  flex-wrap: wrap;
  gap: 0.3rem;
  margin-top: 0.4rem;
`,me=i.button`
  background: ${e=>e.$on?e.theme.color.good:`transparent`};
  border: 1px solid ${e=>e.$on?e.theme.color.good:e.theme.color.border};
  border-radius: 999px;
  color: ${e=>e.$on?e.theme.color.surface:e.theme.color.textMuted};
  cursor: pointer;
  font: inherit;
  font-size: 0.8rem;
  font-weight: 600;
  min-height: 1.75rem;
  padding: 0.1rem 0.6rem;

  &:focus-visible {
    outline: 2px solid ${e=>e.theme.color.accent};
    outline-offset: 2px;
  }
`,he=({run:e,onToggle:t})=>{let n=new Set(e.def.automations??[]);return q.map(r=>{let i=v.filter(e=>e.group===r.id&&n.has(e.key));return i.length===0?null:(0,k.jsxs)(pe,{"aria-label":`${r.title} switches`,role:`group`,children:[(0,k.jsx)(U,{as:`span`,children:r.title}),i.map(n=>{let i=C(e.game,n.key),a=`${r.title} ${n.label}`;return(0,k.jsx)(me,{"aria-label":`${a}: ${i?`on`:`paused`}`,"aria-pressed":i,onClick:()=>t(n.key,!i),title:`${a} is ${i?`on — tap to pause`:`paused — tap to resume`}`,type:`button`,$on:i,children:n.label},n.key)})]},r.id)})},ge=e=>[...(e.conditions??[]).map(e=>({text:e,tone:`rule`})),e.startBytes>0&&{text:`Start ${a(e.startBytes)} B`,tone:`start`},e.headStart?.scaleUps>0&&{text:`${e.headStart.scaleUps} Scale Up${e.headStart.scaleUps===1?``:`s`}`,tone:`start`},e.headStart?.overclock>0&&{text:`Overclock ${e.headStart.overclock}`,tone:`start`}].filter(Boolean),J={won:`✓ Won`,expired:`Expired`},_e=i.dialog`
  background: ${e=>e.theme.color.surfaceRaised};
  border: 1px solid ${e=>e.theme.color.border};
  border-radius: ${e=>e.theme.radius.lg};
  color: ${e=>e.theme.color.text};
  inset: auto 0 calc(${e=>e.theme.space.md} + env(safe-area-inset-bottom));
  margin: 0 auto;
  max-height: calc(100dvh - 2rem - env(safe-area-inset-top) - env(safe-area-inset-bottom));
  max-width: calc(100% - 2rem - env(safe-area-inset-left) - env(safe-area-inset-right));
  overflow: auto;
  overscroll-behavior: contain;
  padding: ${e=>e.theme.space.lg};
  width: 27rem;

  &::backdrop {
    background: color-mix(in srgb, ${e=>e.theme.color.page} 68%, transparent);
  }
`,ve=i.h2`
  color: ${e=>F(e.theme,e.$formatId)};
  font-family: ${e=>e.theme.font.display};
  font-size: ${e=>e.theme.type.scale.lg.size};
  margin: 0;
  outline: none;
`,Y=i.section`
  border-top: 1px solid ${e=>e.theme.color.border};
  display: grid;
  gap: ${e=>e.theme.space.xs};
  margin-top: ${e=>e.theme.space.md};
  padding-top: ${e=>e.theme.space.md};
`,X=i(A).attrs({as:`h3`})`
  font-size: ${e=>e.theme.type.scale.xs.size};
`,ye=i(V)`
  margin-top: ${e=>e.theme.space.md};
  width: 100%;
`,Z=({result:e})=>(0,k.jsxs)(k.Fragment,{children:[(0,k.jsx)(`strong`,{children:J[e.lastOutcome]??J.expired}),e.bestSeconds!=null&&` · best ${G(e.bestSeconds)}`]}),Q=e=>G(e.def.limitSeconds-e.simSeconds),$=e=>Math.round(h(e)*100),be=({format:t,def:n,period:r,current:i,reward:a,rewarded:o,now:s,result:c,run:l,autoPause:u,onAutoPause:d,onClose:f,onStart:m,onRunAction:h})=>{let g=(0,O.useRef)(null),_=(0,O.useRef)(null),v=(0,O.useRef)(null),y=(0,O.useRef)(null),b=(0,O.useId)(),[S,C]=(0,O.useState)(null),[T,E]=(0,O.useState)(``),D=ge(n),A=fe(n),j=!!(S&&l?.startedAt===S.startedAt),N=S?.kind===`restart`,P=w(l,t.id,s),F=N?`Restart`:`Forfeit`;(0,O.useLayoutEffect)(()=>{let e=g.current,t=document.activeElement;return typeof e.showModal==`function`?e.showModal():e.setAttribute(`open`,``),_.current.focus(),()=>{typeof e.close==`function`?e.close():e.removeAttribute(`open`),t?.isConnected&&(e.contains(document.activeElement)||document.activeElement===document.body)&&t.focus()}},[]),(0,O.useLayoutEffect)(()=>{j&&v.current?.focus()},[j]),(0,O.useLayoutEffect)(()=>{T&&y.current?.focus()},[T]);let I=()=>{j?(C(null),_.current.focus()):f()};return(0,k.jsxs)(_e,{"aria-labelledby":b,"aria-modal":`true`,"data-guide-blocker":!0,onCancel:e=>{e.preventDefault(),e.stopPropagation(),I()},onClick:e=>{if(e.target!==e.currentTarget)return;let t=e.currentTarget.getBoundingClientRect();(e.clientX<t.left||e.clientX>t.right||e.clientY<t.top||e.clientY>t.bottom)&&I()},ref:g,role:`dialog`,children:[(0,k.jsxs)(W,{children:[(0,k.jsxs)(`div`,{children:[(0,k.jsxs)(ve,{$formatId:t.id,id:b,ref:_,tabIndex:-1,children:[t.cadenceLabel,` Sprint`]}),(0,k.jsxs)(L,{children:[t.label,!i&&` · from ${r}`]})]}),(0,k.jsx)(e,{"aria-label":`Close Sprint details`,onClick:f,type:`button`,variant:`ghost`,children:`Close`})]}),(0,k.jsxs)(Y,{children:[(0,k.jsx)(X,{children:`Objective`}),(0,k.jsx)(R,{children:n.objective.label})]}),(D.length>0||A)&&(0,k.jsxs)(Y,{"aria-label":`sprint ${t.id} conditions`,children:[(0,k.jsx)(X,{children:`Conditions`}),D.length>0&&(0,k.jsx)(ie,{children:D.map(e=>(0,k.jsx)(ae,{$tone:e.tone,children:e.text},e.text))}),A&&(0,k.jsx)(oe,{children:A})]}),(a||i)&&(0,k.jsxs)(Y,{children:[a&&(0,k.jsxs)(k.Fragment,{children:[(0,k.jsx)(X,{children:`Reward`}),(0,k.jsxs)(`div`,{children:[o?`✓ `:``,a]})]}),i&&(0,k.jsxs)(L,{children:[`Resets in `,K(p(t.id,s)/1e3)]})]}),(0,k.jsx)(Y,{children:(0,k.jsxs)(M,{title:`Pause when you leave this Sprint. After reset, it keeps running.`,children:[(0,k.jsx)(X,{children:`Auto-pause`}),(0,k.jsx)(x,{$on:u,"aria-label":`Auto-pause sprint ${t.id}`,"aria-pressed":u,onClick:()=>d(!u)})]})}),l?(0,k.jsxs)(Y,{children:[(0,k.jsx)(X,{children:`This run`}),(0,k.jsx)(z,{children:(0,k.jsxs)(`strong`,{children:[P?`Paused · `:``,$(l),`% · `,Q(l),` left`]})}),!i&&(0,k.jsx)(L,{children:`This Sprint keeps running after reset. Finish or forfeit it to start the new Sprint.`}),T&&(0,k.jsx)(U,{ref:y,role:`status`,tabIndex:-1,children:T}),j?(0,k.jsxs)(k.Fragment,{children:[(0,k.jsxs)(`strong`,{children:[F,` this Sprint?`]}),(0,k.jsxs)(L,{children:[`This run’s progress is lost`,N?` and a fresh run starts.`:`.`]}),(0,k.jsxs)(B,{children:[(0,k.jsx)(V,{ref:v,onClick:I,type:`button`,variant:`neutral`,children:`Cancel`}),(0,k.jsx)(V,{onClick:()=>{let e=h(S);C(null),e&&E(e)},type:`button`,variant:N?`prestige`:`danger`,children:F})]})]}):(0,k.jsxs)(B,{children:[i&&(0,k.jsx)(H,{"aria-label":`restart sprint ${t.id}`,onClick:()=>C({kind:`restart`,startedAt:l.startedAt}),type:`button`,variant:`plain`,children:`Restart`}),(0,k.jsx)(H,{"aria-label":`forfeit sprint ${t.id}`,onClick:()=>C({kind:`forfeit`,startedAt:l.startedAt}),type:`button`,variant:`danger`,children:`Forfeit`})]})]}):(0,k.jsxs)(k.Fragment,{children:[c&&(0,k.jsxs)(Y,{children:[(0,k.jsx)(X,{children:`Result`}),(0,k.jsx)(z,{$won:c.lastOutcome===`won`,children:(0,k.jsx)(Z,{result:c})})]}),i&&(0,k.jsx)(ye,{"aria-label":`${c?`replay`:`start`} sprint ${t.id}`,onClick:m,type:`button`,variant:`prestige`,children:c?`↻ Replay`:`🏁 Start`})]})]})},xe=({format:t,run:n,actions:r,onBack:i,onDetails:o})=>{let{setTrialViewing:s}=r;(0,O.useLayoutEffect)(()=>(s(t.id,!0),()=>s(t.id,!1)),[t.id,s]);let l=(e,n)=>r.dailyPlay(t.id,e,n),u=$(n),d=n.def.objective??{label:``,target:0},f=n.metrics?.[d.key]??0,p={state:n.game,goal:{percent:u,label:`${u}% · ${d.label}`,ariaLabel:`progress toward the sprint objective: ${d.label}`},offlineProgress:null,buyMaxMode:!1,buyUnitMode:!1,actions:{buyTierQuantity:e=>l(`buyTier`,e),buyTickspeedMultiplier:e=>l(`tierTickspeed`,e),buyGlobalTickspeedMultiplier:()=>l(`clockSpeed`),scaleUp:()=>l(`scaleUp`),overclock:()=>l(`overclock`),consumeXpForLastTierTickspeed:e=>l(`restage`,e),purge:()=>{},exitChallenge:()=>{}}};return(0,k.jsxs)(k.Fragment,{children:[(0,k.jsxs)(c,{"aria-label":`sprint run ${t.id}`,"data-guide-blocker":!0,children:[(0,k.jsxs)(W,{children:[(0,k.jsxs)(A,{children:[t.cadenceLabel,` · `,t.label]}),(0,k.jsxs)(B,{children:[(0,k.jsx)(e,{"aria-label":`sprint ${t.id} details`,onClick:o,type:`button`,variant:`plain`,children:`Details`}),(0,k.jsx)(e,{"aria-label":`back to sprints`,onClick:i,type:`button`,variant:`prestige`,children:`Back`})]})]}),(0,k.jsxs)(U,{children:[d.label,` · now `,a(f),` · `,Q(n),` left`]}),(0,k.jsx)(de,{$percent:u,children:(0,k.jsx)(`span`,{})}),(0,k.jsx)(he,{onToggle:(e,t)=>l(`automation`,{key:e,enabled:t}),run:n})]}),(0,k.jsx)(T,{game:p})]})},Se=({state:n,actions:i})=>{let[a,s]=(0,O.useState)(()=>Date.now()),[c,l]=(0,O.useState)(null),[h,v]=(0,O.useState)(null);(0,O.useEffect)(()=>{let e=window.setInterval(()=>s(Date.now()),1e3);return()=>window.clearInterval(e)},[]);let{streak:x,repair:C,run:T}=S(n,a),E=t(n),D=E?m(n):[],A=n.daily.checkpoints??0,M=(e,t)=>{if(_[e]===`checkpoint`)return`+1 Checkpoint`;if(!E)return null;let r=n.daily.rewardTiers?.[`${t}|${e}`]??g(n,e);return`+1 ${o[r-1]}`},P=c?n.daily.runs[c]:null,F=b.find(e=>e.id===c),R=e=>{let t=n.daily.runs[e.id];v({format:e,period:t?.def.dateId??y(e.id,Date.now()),def:t?.def})};return(0,k.jsxs)(`div`,{"aria-label":`sprints page`,children:[P?(0,k.jsx)(xe,{actions:i,format:F,onBack:()=>l(null),onDetails:()=>R(F),run:P}):(0,k.jsxs)(k.Fragment,{children:[(0,k.jsx)(j,{children:(0,k.jsxs)(`span`,{"aria-label":`sprint streak`,title:`${T} of 10 unbroken Dailies toward a Checkpoint`,children:[`🔥 `,x,x>0||A>0?` (+${Math.round((r({daily:{streak:x,checkpoints:A}})-1)*100)}% speed)`:``,` · `,T,`/`,10]})}),(0,k.jsx)(ee,{children:b.map(e=>{let t=n.daily.runs[e.id],r=y(e.id,a),i=n.daily.results[r]?.[e.id],o=!t&&!i&&M(e.id,r),s=t&&(t.pauseLocked||t.def.dateId!==r),c=w(t,e.id,a),u=c?`Resume`:`Continue`,d=t?$(t):0,f=!!(t||i);return(0,k.jsxs)(I,{$formatId:e.id,"aria-label":`sprint ${e.id}`,children:[(0,k.jsxs)(te,{children:[(0,k.jsx)(ne,{$formatId:e.id,children:e.cadenceLabel}),(0,k.jsx)(L,{children:e.label}),(0,k.jsxs)(re,{"aria-label":`sprint ${e.id} reset`,children:[`Resets in `,K(p(e.id,a)/1e3)]})]}),(0,k.jsxs)(se,{children:[(t||i||o)&&(0,k.jsx)(z,{$won:i?.lastOutcome===`won`&&!t,children:t?(0,k.jsxs)(k.Fragment,{children:[s&&(0,k.jsxs)(L,{children:[`From `,t.def.dateId,` · `]}),(0,k.jsxs)(`strong`,{children:[c?`Paused · `:``,d,`% · `,Q(t),` left`]})]}):i?(0,k.jsx)(Z,{result:i}):(0,k.jsx)(`span`,{"aria-label":`sprint ${e.id} reward`,children:o})}),(0,k.jsxs)(ce,{children:[f?(0,k.jsx)(le,{"aria-label":`sprint ${e.id} details`,onClick:()=>R(e),type:`button`,variant:`plain`,children:`Details`}):(0,k.jsx)(V,{"aria-label":`open sprint ${e.id}`,onClick:()=>R(e),type:`button`,variant:`prestige`,children:`Open`}),t&&(0,k.jsxs)(V,{"aria-label":`${u.toLowerCase()} sprint ${e.id}`,onClick:()=>l(e.id),type:`button`,variant:`primary`,children:[`▶ `,u]})]})]}),t&&(0,k.jsx)(ue,{$formatId:e.id,$percent:d,"aria-label":`sprint ${e.id} progress`,"aria-valuemax":100,"aria-valuemin":0,"aria-valuenow":d,role:`progressbar`,children:(0,k.jsx)(`span`,{})})]},e.id)})}),D.length>0&&(0,k.jsx)(N,{"aria-label":`sprint rewards to claim`,children:D.map(t=>(0,k.jsxs)(O.Fragment,{children:[(0,k.jsxs)(`span`,{children:[`🎁 +1 `,o[t.tier-1]]}),(0,k.jsx)(e,{"aria-label":`save reward ${t.key}`,disabled:t.full,onClick:()=>i.dailyClaimReward(t.key,`save`),type:`button`,variant:`neutral`,children:`Save`}),(0,k.jsx)(e,{"aria-label":`spend reward ${t.key}`,onClick:()=>i.dailyClaimReward(t.key,`spend`),type:`button`,variant:`prestige`,children:`Spend`})]},t.key))}),(A>0||C)&&(0,k.jsxs)(N,{"aria-label":`sprint checkpoints`,children:[(0,k.jsxs)(`span`,{children:[A,` `,A===1?`Checkpoint`:`Checkpoints`]}),C&&(0,k.jsxs)(k.Fragment,{children:[(0,k.jsxs)(`span`,{children:[C.dates.length,` missed `,C.dates.length===1?`day`:`days`]}),(0,k.jsxs)(e,{"aria-label":`repair ${C.dates.length} missed days for ${C.cost}`,disabled:A<C.cost,onClick:()=>i.dailyRepair(),type:`button`,variant:`prestige`,children:[`Repair all · `,C.cost]})]})]})]}),(()=>{if(!h)return null;let{format:e,period:t}=h,r=n.daily.runs[e.id],o=r?.def.dateId===t?r:null,p=t===y(e.id,a)&&!o?.pauseLocked,m=n.daily.results[t]?.[e.id],g=()=>v(null);return(0,k.jsx)(be,{autoPause:d(n,e.id),current:p,def:o?.def??h.def??f(t,e.id),format:e,now:a,onAutoPause:t=>i.setTrialAutoPause(e.id,t),onClose:g,onRunAction:({kind:t,startedAt:r})=>!o||o.startedAt!==r?`This Sprint has already ended.`:t===`restart`&&!u(n,e.id,Date.now())?(s(Date.now()),`This period ended. You can finish the Sprint or forfeit it.`):(t===`restart`?i.dailyRestart(e.id):(i.dailyForfeit(e.id),c===e.id&&l(null)),g(),null),onStart:()=>{let n=y(e.id,Date.now());n===t?(i.dailyStart(e.id),l(e.id),g()):(s(Date.now()),v({format:e,period:n}))},period:t,result:m,reward:M(e.id,t),rewarded:!!n.daily.rewarded?.[`${t}|${e.id}`],run:o})})()]})},Ce=({game:e})=>(0,k.jsxs)(l,{children:[(0,k.jsx)(s,{title:`Arena`}),(0,k.jsx)(Se,{actions:e.actions,state:e.state})]});export{Ce as default};