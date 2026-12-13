import{Dt as e,E as t,Pt as n,Qn as r,_n as i,ci as a,or as o,si as s,ti as c,v as l,x as u,y as d}from"./index-BynDUeBN.js";import{KernelUpgrades as f}from"./PerksPage-coxPMSTY.js";var p=a(s(),1),m=n(),h=c.main`
  width: min(680px, calc(100% - 2rem));
  margin-inline: auto;
  padding: calc(1.25rem + env(safe-area-inset-top)) 0 1.25rem;
  display: grid;
  gap: .85rem;
`,g=c(d)`
  display: grid;
  justify-items: start;
  gap: .65rem;
  padding: 1rem;
  h2, p { margin: 0; }
  h2 { color: ${e=>e.theme.color.text}; font-size: 1.15rem; }
  p { color: ${e=>e.theme.color.textMuted}; line-height: 1.45; }
`,_=c(e)`
  min-block-size: 44px;
  min-inline-size: 44px;
`,v=e=>`${o(e)} ${e===1?`Kernel`:`Kernels`}`;function y({game:e,rebootIntroPending:n=!1,tabletSinglePage:a=!1}){let[s,c]=(0,p.useState)(!1),d=(0,p.useId)(),{state:y,actions:b}=e,x=y.eons?.balance??0,S=y.era?.count??0,C=r(y),w=C&&!n,T=S>0||x>0,E=v(i(y));return(0,m.jsx)(u,{enabled:a&&T,label:`Upgrade details`,placeholder:`Pick an upgrade to see its details.`,children:(0,m.jsxs)(h,{children:[(0,m.jsx)(t,{title:`Hyperscale`,icon:`☁`,children:(0,m.jsxs)(`p`,{"aria-label":`Hyperscale balances`,children:[`Era `,o(S+1),` · `,v(x),` held`]})}),(0,m.jsxs)(g,{"aria-label":`Reboot`,children:[(0,m.jsx)(`h2`,{children:`Reboot`}),(0,m.jsx)(`p`,{id:d,children:C?`Ready. Next Reboot awards ${E}.`:`${o(y.purge?.points??0)} PP held of 1 Googol PP required.`}),(0,m.jsx)(_,{type:`button`,variant:`prestige`,disabled:!w,"aria-describedby":d,"aria-label":w?`Reboot — open confirmation`:n?`Reboot — introduction pending`:`Reboot — requires 1 Googol unspent Purge Points`,onClick:()=>c(!0),children:`⏻ Reboot…`})]}),T?(0,m.jsx)(f,{game:e}):(0,m.jsxs)(g,{children:[(0,m.jsx)(`h2`,{children:`Hyperscalers`}),(0,m.jsx)(`p`,{children:`Spend Kernels from your first Reboot to buy Hyperscalers. They build your Factory’s Flops boost over time.`})]}),(0,m.jsxs)(l,{open:s,title:`Reboot?`,confirmLabel:`Reboot`,confirmVariant:`prestige`,cancelLabel:`Cancel`,onCancel:()=>c(!1),onConfirm:()=>{w&&b.eraAscend(),c(!1)},children:[(0,m.jsxs)(`p`,{children:[`Start a new era and gain `,E,`.`]}),(0,m.jsxs)(`p`,{children:[(0,m.jsx)(`strong`,{children:`Resets:`}),` Live Foundry balances and disks, Factory tiers and resources, unspent PP and Purge count, Compression, and owned Flops units.`]}),(0,m.jsxs)(`p`,{children:[(0,m.jsx)(`strong`,{children:`Keeps:`}),` Foundry upgrades that rebuild automatically, Kernels, Hyperscalers and Kernel upgrades, achievements, automation unlocks and preferences, Overflow, System log, and access to Factory and Compute.`]})]})]})})}export{y as default};