import{r as e}from"./rolldown-runtime-BLXQ4ufn.js";import{Ci as t,H as n,K as r,Qr as i,V as a,W as o,Z as s,ai as c,ma as l,qr as u,va as d,vi as f}from"./index-B9KykWVQ.js";import{KernelUpgrades as p}from"./PerksPage-DnnNZ3P-.js";var m=e(d(),1),h=t(),g=l.main`
  width: min(680px, calc(100% - 2rem));
  margin-inline: auto;
  padding: var(--tens-phone-page-top, calc(1.25rem + env(safe-area-inset-top))) 0 1.25rem;
  display: grid;
  gap: .85rem;
`,_=l(o)`
  display: grid;
  justify-items: start;
  gap: .65rem;
  padding: 1rem;
  h2, p { margin: 0; }
  h2 { color: ${e=>e.theme.color.text}; font-size: 1.15rem; }
  p { color: ${e=>e.theme.color.textMuted}; line-height: 1.45; }
`,v=l(f)`
  min-block-size: 44px;
  min-inline-size: 44px;
`,y=e=>`${c(e)} ${e===1?`Kernel`:`Kernels`}`;function b({game:e,rebootIntroPending:t=!1,tabletSinglePage:o=!1}){let l=(0,m.useId)(),{state:d,actions:f}=e,b=d.eons?.balance??0,x=d.era?.count??0,S=i(d),C=S&&!t,w=n(`reboot`)>0,T=x>0||b>0,E=y(u(d)),{requestReset:D,dialog:O}=a([e.savesMeta?.activeSlotId,e.sandboxActive,x,C].join(`:`));return(0,h.jsx)(r,{enabled:o&&T,label:`Upgrade details`,placeholder:`Pick an upgrade to see its details.`,children:(0,h.jsxs)(g,{children:[(0,h.jsx)(s,{title:`Hyperscale`,icon:`☁`,children:(0,h.jsxs)(`p`,{"aria-label":`Hyperscale balances`,children:[`Era `,c(x+1),` · `,y(b),` held`]})}),S&&(0,h.jsxs)(_,{"aria-label":`Reboot`,children:[(0,h.jsx)(`h2`,{children:`Reboot`}),(0,h.jsxs)(`p`,{id:l,children:[`Ready. Next Reboot awards `,E,`.`]}),(0,h.jsxs)(v,{type:`button`,variant:`prestige`,disabled:!C,"aria-describedby":l,"aria-label":C?w?`Reboot — open confirmation`:`Reboot`:`Reboot — introduction pending`,onClick:()=>{C&&D({key:`reboot`,title:`Reboot?`,icon:`⏻`,confirmLabel:`Reboot`,prestige:!0,rewardLabel:`Reboot reward`,gain:`+${E}`,lose:[`Unspent PP`,`Owned Flops`,`Compression`,`Factory tiers and resources`,`Live Foundry balances and disks`],loseExtra:[`Purge count`],keep:[`Foundry reprovisioning`,`Kernels and their upgrades`,`Hyperscalers`,`Achievements`,`Automation`],keepExtra:[`Overflow`,`System log`],run:f.eraAscend})},children:[`⏻ Reboot`,w?`…`:``]})]}),T?(0,h.jsx)(p,{game:e}):(0,h.jsxs)(_,{children:[(0,h.jsx)(`h2`,{children:`Hyperscalers`}),(0,h.jsx)(`p`,{children:`Spend Kernels from your first Reboot to buy Hyperscalers. They build your Factory’s Flops boost over time.`})]}),O]})})}export{b as default};