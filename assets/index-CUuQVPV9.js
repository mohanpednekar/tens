const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/sentryAdapter-CbEFNdKQ.js","assets/rolldown-runtime-BLXQ4ufn.js","assets/AchievementsPage-BZ37r2Ws.js","assets/ChallengesPage-CngpTyZc.js","assets/FactoryTab-DDVe2yDL.js","assets/PerksPage-CkxH98K9.js","assets/Switch-tD1RdQkt.js","assets/HyperscalePage-D0mzwDpS.js","assets/ArenaPage-8IukwHlY.js","assets/MinutePage-QhOWV_0q.js","assets/InfoPage-BzZI-FlC.js","assets/SettingsPage-DEtHl9Ri.js","assets/StatsPage-CLmamVWn.js"])))=>i.map(i=>d[i]);
import{r as e,t}from"./rolldown-runtime-BLXQ4ufn.js";(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))n(e);new MutationObserver(e=>{for(let t of e)if(t.type===`childList`)for(let e of t.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&n(e)}).observe(document,{childList:!0,subtree:!0});function t(e){let t={};return e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t}function n(e){if(e.ep)return;e.ep=!0;let n=t(e);fetch(e.href,n)}})();var n=t((e=>{var t=Symbol.for(`react.transitional.element`),n=Symbol.for(`react.portal`),r=Symbol.for(`react.fragment`),i=Symbol.for(`react.strict_mode`),a=Symbol.for(`react.profiler`),o=Symbol.for(`react.consumer`),s=Symbol.for(`react.context`),c=Symbol.for(`react.forward_ref`),l=Symbol.for(`react.suspense`),u=Symbol.for(`react.memo`),d=Symbol.for(`react.lazy`),f=Symbol.for(`react.activity`),p=Symbol.for(`react.view_transition`),m=Symbol.iterator;function h(e){return typeof e!=`object`||!e?null:(e=m&&e[m]||e[`@@iterator`],typeof e==`function`?e:null)}var g={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},_=Object.assign,v={};function y(e,t,n){this.props=e,this.context=t,this.refs=v,this.updater=n||g}y.prototype.isReactComponent={},y.prototype.setState=function(e,t){if(typeof e!=`object`&&typeof e!=`function`&&e!=null)throw Error(`takes an object of state variables to update or a function which returns an object of state variables.`);this.updater.enqueueSetState(this,e,t,`setState`)},y.prototype.forceUpdate=function(e){this.updater.enqueueForceUpdate(this,e,`forceUpdate`)};function b(){}b.prototype=y.prototype;function x(e,t,n){this.props=e,this.context=t,this.refs=v,this.updater=n||g}var S=x.prototype=new b;S.constructor=x,_(S,y.prototype),S.isPureReactComponent=!0;var C=Array.isArray;function w(){}var T={H:null,A:null,T:null,S:null},E=Object.prototype.hasOwnProperty;function D(e,n,r){var i=r.ref;return{$$typeof:t,type:e,key:n,ref:i===void 0?null:i,props:r}}function O(e,t){return D(e.type,t,e.props)}function k(e){return typeof e==`object`&&!!e&&e.$$typeof===t}function A(e){var t={"=":`=0`,":":`=2`};return`$`+e.replace(/[=:]/g,function(e){return t[e]})}var j=/\/+/g;function M(e,t){return typeof e==`object`&&e&&e.key!=null?A(``+e.key):t.toString(36)}function ee(e){switch(e.status){case`fulfilled`:return e.value;case`rejected`:throw e.reason;default:switch(typeof e.status==`string`?e.then(w,w):(e.status=`pending`,e.then(function(t){e.status===`pending`&&(e.status=`fulfilled`,e.value=t)},function(t){e.status===`pending`&&(e.status=`rejected`,e.reason=t)})),e.status){case`fulfilled`:return e.value;case`rejected`:throw e.reason}}throw e}function N(e,r,i,a,o){var s=typeof e;(s===`undefined`||s===`boolean`)&&(e=null);var c=!1;if(e===null)c=!0;else switch(s){case`bigint`:case`string`:case`number`:c=!0;break;case`object`:switch(e.$$typeof){case t:case n:c=!0;break;case d:return c=e._init,N(c(e._payload),r,i,a,o)}}if(c)return o=o(e),c=a===``?`.`+M(e,0):a,C(o)?(i=``,c!=null&&(i=c.replace(j,`$&/`)+`/`),N(o,r,i,``,function(e){return e})):o!=null&&(k(o)&&(o=O(o,i+(o.key==null||e&&e.key===o.key?``:(``+o.key).replace(j,`$&/`)+`/`)+c)),r.push(o)),1;c=0;var l=a===``?`.`:a+`:`;if(C(e))for(var u=0;u<e.length;u++)a=e[u],s=l+M(a,u),c+=N(a,r,i,s,o);else if(u=h(e),typeof u==`function`)for(e=u.call(e),u=0;!(a=e.next()).done;)a=a.value,s=l+M(a,u++),c+=N(a,r,i,s,o);else if(s===`object`){if(typeof e.then==`function`)return N(ee(e),r,i,a,o);throw r=String(e),Error(`Objects are not valid as a React child (found: `+(r===`[object Object]`?`object with keys {`+Object.keys(e).join(`, `)+`}`:r)+`). If you meant to render a collection of children, use an array instead.`)}return c}function P(e,t,n){if(e==null)return e;var r=[],i=0;return N(e,r,``,``,function(e){return t.call(n,e,i++)}),r}function te(e){if(e._status===-1){var t=(0,e._result)();t.then(function(n){(e._status===0||e._status===-1)&&(e._status=1,e._result=n,t.status===void 0&&(t.status=`fulfilled`,t.value=n))},function(n){(e._status===0||e._status===-1)&&(e._status=2,e._result=n,t.status===void 0&&(t.status=`rejected`,t.reason=n))}),e._status===-1&&(e._status=0,e._result=t)}if(e._status===1)return e._result.default;throw e._result}var ne=typeof reportError==`function`?reportError:function(e){if(typeof window==`object`&&typeof window.ErrorEvent==`function`){var t=new window.ErrorEvent(`error`,{bubbles:!0,cancelable:!0,message:typeof e==`object`&&e&&typeof e.message==`string`?String(e.message):String(e),error:e});if(!window.dispatchEvent(t))return}else if(typeof process==`object`&&typeof process.emit==`function`){process.emit(`uncaughtException`,e);return}console.error(e)};function F(e){var t=T.T,n={};n.types=t===null?null:t.types,T.T=n;try{var r=e(),i=T.S;i!==null&&i(n,r),typeof r==`object`&&r&&typeof r.then==`function`&&r.then(w,ne)}catch(e){ne(e)}finally{t!==null&&n.types!==null&&(t.types=n.types),T.T=t}}function I(e){var t=T.T;if(t!==null){var n=t.types;n===null?t.types=[e]:n.indexOf(e)===-1&&n.push(e)}else F(I.bind(null,e))}var L={map:P,forEach:function(e,t,n){P(e,function(){t.apply(this,arguments)},n)},count:function(e){var t=0;return P(e,function(){t++}),t},toArray:function(e){return P(e,function(e){return e})||[]},only:function(e){if(!k(e))throw Error(`React.Children.only expected to receive a single React element child.`);return e}};e.Activity=f,e.Children=L,e.Component=y,e.Fragment=r,e.Profiler=a,e.PureComponent=x,e.StrictMode=i,e.Suspense=l,e.ViewTransition=p,e.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=T,e.__COMPILER_RUNTIME={__proto__:null,c:function(e){return T.H.useMemoCache(e)}},e.addTransitionType=I,e.cache=function(e){return function(){return e.apply(null,arguments)}},e.cacheSignal=function(){return null},e.cloneElement=function(e,t,n){if(e==null)throw Error(`The argument must be a React element, but you passed `+e+`.`);var r=_({},e.props),i=e.key;if(t!=null)for(a in t.key!==void 0&&(i=``+t.key),t)!E.call(t,a)||a===`key`||a===`__self`||a===`__source`||a===`ref`&&t.ref===void 0||(r[a]=t[a]);var a=arguments.length-2;if(a===1)r.children=n;else if(1<a){for(var o=Array(a),s=0;s<a;s++)o[s]=arguments[s+2];r.children=o}return D(e.type,i,r)},e.createContext=function(e){return e={$$typeof:s,_currentValue:e,_currentValue2:e,_threadCount:0,Provider:null,Consumer:null},e.Provider=e,e.Consumer={$$typeof:o,_context:e},e},e.createElement=function(e,t,n){var r,i={},a=null;if(t!=null)for(r in t.key!==void 0&&(a=``+t.key),t)E.call(t,r)&&r!==`key`&&r!==`__self`&&r!==`__source`&&(i[r]=t[r]);var o=arguments.length-2;if(o===1)i.children=n;else if(1<o){for(var s=Array(o),c=0;c<o;c++)s[c]=arguments[c+2];i.children=s}if(e&&e.defaultProps)for(r in o=e.defaultProps,o)i[r]===void 0&&(i[r]=o[r]);return D(e,a,i)},e.createRef=function(){return{current:null}},e.forwardRef=function(e){return{$$typeof:c,render:e}},e.isValidElement=k,e.lazy=function(e){return{$$typeof:d,_payload:{_status:-1,_result:e},_init:te}},e.memo=function(e,t){return{$$typeof:u,type:e,compare:t===void 0?null:t}},e.startTransition=F,e.unstable_useCacheRefresh=function(){return T.H.useCacheRefresh()},e.use=function(e){return T.H.use(e)},e.useActionState=function(e,t,n){return T.H.useActionState(e,t,n)},e.useCallback=function(e,t){return T.H.useCallback(e,t)},e.useContext=function(e){return T.H.useContext(e)},e.useDebugValue=function(){},e.useDeferredValue=function(e,t){return T.H.useDeferredValue(e,t)},e.useEffect=function(e,t){return T.H.useEffect(e,t)},e.useEffectEvent=function(e){return T.H.useEffectEvent(e)},e.useId=function(){return T.H.useId()},e.useImperativeHandle=function(e,t,n){return T.H.useImperativeHandle(e,t,n)},e.useInsertionEffect=function(e,t){return T.H.useInsertionEffect(e,t)},e.useLayoutEffect=function(e,t){return T.H.useLayoutEffect(e,t)},e.useMemo=function(e,t){return T.H.useMemo(e,t)},e.useOptimistic=function(e,t){return T.H.useOptimistic(e,t)},e.useReducer=function(e,t,n){return T.H.useReducer(e,t,n)},e.useRef=function(e){return T.H.useRef(e)},e.useState=function(e){return T.H.useState(e)},e.useSyncExternalStore=function(e,t,n){return T.H.useSyncExternalStore(e,t,n)},e.useTransition=function(){return T.H.useTransition()},e.version=`19.3.1`})),r=t(((e,t)=>{t.exports=n()})),i=t((e=>{function t(e,t){var n=e.length;for(e.push(t);0<n;){var r=n-1>>>1,a=e[r];if(0<i(a,t))e[r]=t,e[n]=a,n=r;else break}}function n(e){return e.length===0?null:e[0]}function r(e){if(e.length===0)return null;var t=e[0],n=e.pop();if(n!==t){e[0]=n;for(var r=0,a=e.length,o=a>>>1;r<o;){var s=2*(r+1)-1,c=e[s],l=s+1,u=e[l];if(0>i(c,n))l<a&&0>i(u,c)?(e[r]=u,e[l]=n,r=l):(e[r]=c,e[s]=n,r=s);else if(l<a&&0>i(u,n))e[r]=u,e[l]=n,r=l;else break}}return t}function i(e,t){var n=e.sortIndex-t.sortIndex;return n===0?e.id-t.id:n}if(e.unstable_now=void 0,typeof performance==`object`&&typeof performance.now==`function`){var a=performance;e.unstable_now=function(){return a.now()}}else{var o=Date,s=o.now();e.unstable_now=function(){return o.now()-s}}var c=[],l=[],u=1,d=null,f=3,p=!1,m=!1,h=!1,g=!1,_=typeof setTimeout==`function`?setTimeout:null,v=typeof clearTimeout==`function`?clearTimeout:null,y=typeof setImmediate<`u`?setImmediate:null;function b(e){for(var i=n(l);i!==null;){if(i.callback===null)r(l);else if(i.startTime<=e)r(l),i.sortIndex=i.expirationTime,t(c,i);else break;i=n(l)}}function x(e){if(h=!1,b(e),!m){if(n(c)!==null)m=!0,S||(S=!0,O());else{var t=n(l);t!==null&&j(x,t.startTime-e)}}}var S=!1,C=-1,w=5,T=-1;function E(){return g?!0:!(e.unstable_now()-T<w)}function D(){if(g=!1,S){var t=e.unstable_now();T=t;var i=!0;try{e:{m=!1,h&&(h=!1,v(C),C=-1),p=!0;var a=f;try{t:{for(b(t),d=n(c);d!==null&&!(d.expirationTime>t&&E());){var o=d.callback;if(typeof o==`function`){d.callback=null,f=d.priorityLevel;var s=o(d.expirationTime<=t);if(t=e.unstable_now(),typeof s==`function`){d.callback=s,b(t),i=!0;break t}d===n(c)&&r(c),b(t)}else r(c);d=n(c)}if(d!==null)i=!0;else{var u=n(l);u!==null&&j(x,u.startTime-t),i=!1}}break e}finally{d=null,f=a,p=!1}i=void 0}}finally{i?O():S=!1}}}var O;if(typeof y==`function`)O=function(){y(D)};else if(typeof MessageChannel<`u`){var k=new MessageChannel,A=k.port2;k.port1.onmessage=D,O=function(){A.postMessage(null)}}else O=function(){_(D,0)};function j(t,n){C=_(function(){t(e.unstable_now())},n)}e.unstable_IdlePriority=5,e.unstable_ImmediatePriority=1,e.unstable_LowPriority=4,e.unstable_NormalPriority=3,e.unstable_Profiling=null,e.unstable_UserBlockingPriority=2,e.unstable_cancelCallback=function(e){e.callback=null},e.unstable_forceFrameRate=function(e){0>e||125<e?console.error(`forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported`):w=0<e?Math.floor(1e3/e):5},e.unstable_getCurrentPriorityLevel=function(){return f},e.unstable_next=function(e){switch(f){case 1:case 2:case 3:var t=3;break;default:t=f}var n=f;f=t;try{return e()}finally{f=n}},e.unstable_requestPaint=function(){g=!0},e.unstable_runWithPriority=function(e,t){switch(e){case 1:case 2:case 3:case 4:case 5:break;default:e=3}var n=f;f=e;try{return t()}finally{f=n}},e.unstable_scheduleCallback=function(r,i,a){var o=e.unstable_now();switch(typeof a==`object`&&a?(a=a.delay,a=typeof a==`number`&&0<a?o+a:o):a=o,r){case 1:var s=-1;break;case 2:s=250;break;case 5:s=0x3fffffff;break;case 4:s=1e4;break;default:s=5e3}return s=a+s,r={id:u++,callback:i,priorityLevel:r,startTime:a,expirationTime:s,sortIndex:-1},a>o?(r.sortIndex=a,t(l,r),n(c)===null&&r===n(l)&&(h?(v(C),C=-1):h=!0,j(x,a-o))):(r.sortIndex=s,t(c,r),m||p||(m=!0,S||(S=!0,O()))),r},e.unstable_shouldYield=E,e.unstable_wrapCallback=function(e){var t=f;return function(){var n=f;f=t;try{return e.apply(this,arguments)}finally{f=n}}}})),a=t(((e,t)=>{t.exports=i()})),o=t((e=>{var t=r();function n(e){var t=`https://react.dev/errors/`+e;if(1<arguments.length){t+=`?args[]=`+encodeURIComponent(arguments[1]);for(var n=2;n<arguments.length;n++)t+=`&args[]=`+encodeURIComponent(arguments[n])}return`Minified React error #`+e+`; visit `+t+` for the full message or use the non-minified dev environment for full errors and additional helpful warnings.`}function i(){}var a={d:{f:i,r:function(){throw Error(n(522))},D:i,C:i,L:i,m:i,X:i,S:i,M:i},p:0,findDOMNode:null},o=Symbol.for(`react.portal`),s=Symbol.for(`react.recoverable`),c=Symbol.for(`react.optimistic_key`);function l(e,t,n){var r=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:o,key:r==null?null:r===c?c:``+r,children:e,containerInfo:t,implementation:n}}var u=t.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;function d(e,t){if(e===`font`)return``;if(typeof t==`string`)return t===`use-credentials`?t:``}e.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=a,e.browser=function(e){return{$$typeof:s,_reason:e}},e.createPortal=function(e,t){var r=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11)throw Error(n(299));return l(e,t,null,r)},e.flushSync=function(e){var t=u.T,n=a.p;try{if(u.T=null,a.p=2,e)return e()}finally{u.T=t,a.p=n,a.d.f()}},e.preconnect=function(e,t){typeof e==`string`&&(t?(t=t.crossOrigin,t=typeof t==`string`?t===`use-credentials`?t:``:void 0):t=null,a.d.C(e,t))},e.prefetchDNS=function(e){typeof e==`string`&&a.d.D(e)},e.preinit=function(e,t){if(typeof e==`string`&&t&&typeof t.as==`string`){var n=t.as,r=d(n,t.crossOrigin),i=typeof t.integrity==`string`?t.integrity:void 0,o=typeof t.fetchPriority==`string`?t.fetchPriority:void 0;n===`style`?a.d.S(e,typeof t.precedence==`string`?t.precedence:void 0,{crossOrigin:r,integrity:i,fetchPriority:o}):n===`script`&&a.d.X(e,{crossOrigin:r,integrity:i,fetchPriority:o,nonce:typeof t.nonce==`string`?t.nonce:void 0})}},e.preinitModule=function(e,t){if(typeof e==`string`){if(typeof t==`object`&&t){if(t.as==null||t.as===`script`){var n=d(t.as,t.crossOrigin);a.d.M(e,{crossOrigin:n,integrity:typeof t.integrity==`string`?t.integrity:void 0,nonce:typeof t.nonce==`string`?t.nonce:void 0,fetchPriority:typeof t.fetchPriority==`string`?t.fetchPriority:void 0})}}else t??a.d.M(e)}},e.preload=function(e,t){if(typeof e==`string`&&typeof t==`object`&&t&&typeof t.as==`string`){var n=t.as,r=d(n,t.crossOrigin);a.d.L(e,n,{crossOrigin:r,integrity:typeof t.integrity==`string`?t.integrity:void 0,nonce:typeof t.nonce==`string`?t.nonce:void 0,type:typeof t.type==`string`?t.type:void 0,fetchPriority:typeof t.fetchPriority==`string`?t.fetchPriority:void 0,referrerPolicy:typeof t.referrerPolicy==`string`?t.referrerPolicy:void 0,imageSrcSet:typeof t.imageSrcSet==`string`?t.imageSrcSet:void 0,imageSizes:typeof t.imageSizes==`string`?t.imageSizes:void 0,media:typeof t.media==`string`?t.media:void 0})}},e.preloadModule=function(e,t){if(typeof e==`string`){if(t){var n=d(t.as,t.crossOrigin);a.d.m(e,{as:typeof t.as==`string`&&t.as!==`script`?t.as:void 0,crossOrigin:n,integrity:typeof t.integrity==`string`?t.integrity:void 0,nonce:typeof t.nonce==`string`?t.nonce:void 0,fetchPriority:typeof t.fetchPriority==`string`?t.fetchPriority:void 0})}else a.d.m(e)}},e.requestFormReset=function(e){a.d.r(e)},e.unstable_batchedUpdates=function(e,t){return e(t)},e.useFormState=function(e,t,n){return u.H.useFormState(e,t,n)},e.useFormStatus=function(){return u.H.useHostTransitionStatus()},e.version=`19.3.1`})),s=t(((e,t)=>{function n(){if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<`u`&&typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE==`function`)try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(n)}catch(e){console.error(e)}}n(),t.exports=o()})),c=t((e=>{var t=a(),n=r(),i=s();function o(e){var t=`https://react.dev/errors/`+e;if(1<arguments.length){t+=`?args[]=`+encodeURIComponent(arguments[1]);for(var n=2;n<arguments.length;n++)t+=`&args[]=`+encodeURIComponent(arguments[n])}return`Minified React error #`+e+`; visit `+t+` for the full message or use the non-minified dev environment for full errors and additional helpful warnings.`}function c(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11)}function l(e){for(var t=e,n=t;n&&!n.alternate;)t=n,t.flags&4098&&(e=t.return),n=t.return;for(;t.return;)t=t.return;return t.tag===3?e:null}function u(e){if(e.tag===13){var t=e.memoizedState;if(t===null&&(e=e.alternate,e!==null&&(t=e.memoizedState)),t!==null)return t.dehydrated}return null}function d(e){if(e.tag===31){var t=e.memoizedState;if(t===null&&(e=e.alternate,e!==null&&(t=e.memoizedState)),t!==null)return t.dehydrated}return null}function f(e){if(l(e)!==e)throw Error(o(188))}function p(e){var t=e.alternate;if(!t){if(t=l(e),t===null)throw Error(o(188));return t===e?e:null}for(var n=e,r=t;;){var i=n.return;if(i===null)break;var a=i.alternate;if(a===null){if(r=i.return,r!==null){n=r;continue}break}if(i.child===a.child){for(a=i.child;a;){if(a===n)return f(i),e;if(a===r)return f(i),t;a=a.sibling}throw Error(o(188))}if(n.return!==r.return)n=i,r=a;else{for(var s=!1,c=i.child;c;){if(c===n){s=!0,n=i,r=a;break}if(c===r){s=!0,r=i,n=a;break}c=c.sibling}if(!s){for(c=a.child;c;){if(c===n){s=!0,n=a,r=i;break}if(c===r){s=!0,r=a,n=i;break}c=c.sibling}if(!s)throw Error(o(189))}}if(n.alternate!==r)throw Error(o(190))}if(n.tag!==3)throw Error(o(188));return n.stateNode.current===n?e:t}function m(e){var t=e.tag;if(t===5||t===26||t===27||t===6)return e;for(e=e.child;e!==null;){if(t=m(e),t!==null)return t;e=e.sibling}return null}function h(e,t,n,r,i,a){for(;e!==null;){if((e.tag===5||e.tag===27||e.tag===6)&&n(e,r,i,a)||(e.tag!==22||e.memoizedState===null)&&(t||e.tag!==5&&e.tag!==27)&&h(e.child,t,n,r,i,a))return!0;e=e.sibling}return!1}function g(e){for(e=e.return;e!==null;){if(e.tag===3||e.tag===5||e.tag===27)return e;e=e.return}return null}function _(e){var t=!1;for(e=e.return;e!==null&&(e.tag===4&&(t=!0),e.tag!==3&&e.tag!==5&&e.tag!==27);)e=e.return;return t}function v(e){var t=[null,null],n=g(e);return n===null||y(t,e,n.child,{foundSelf:!1}),t}function y(e,t,n,r){for(;n!==null;){if(n===t)r.foundSelf=!0;else if(n.tag===5||n.tag===27||n.tag===6){if(r.foundSelf)return e[1]=n,!0;e[0]=n}else if((n.tag!==22||n.memoizedState===null)&&y(e,t,n.child,r))return!0;n=n.sibling}return!1}function b(e){switch(e.tag){case 5:case 27:case 6:return e.stateNode;case 3:return e.stateNode.containerInfo;default:throw Error(o(559))}}var x=null,S=null;function C(e,t,n){return e===n||e===t&&(x=e,!0)}function w(e,t,n){return e===n?(S=e,!1):e===t&&(S!==null&&(x=e),!0)}function T(e){if(e===null)return null;do e=e===null?null:e.return;while(e&&e.tag!==5&&e.tag!==27&&e.tag!==3);return e||null}function E(e,t,n){for(var r=0,i=e;i;i=n(i))r++;i=0;for(var a=t;a;a=n(a))i++;for(;0<r-i;)e=n(e),r--;for(;0<i-r;)t=n(t),i--;for(;r--;){if(e===t||t!==null&&e===t.alternate)return e;e=n(e),t=n(t)}return null}var D=Object.assign,O=Symbol.for(`react.element`),k=Symbol.for(`react.transitional.element`),A=Symbol.for(`react.portal`),j=Symbol.for(`react.fragment`),M=Symbol.for(`react.strict_mode`),ee=Symbol.for(`react.profiler`),N=Symbol.for(`react.consumer`),P=Symbol.for(`react.context`),te=Symbol.for(`react.forward_ref`),ne=Symbol.for(`react.suspense`),F=Symbol.for(`react.suspense_list`),I=Symbol.for(`react.memo`),L=Symbol.for(`react.lazy`),re=Symbol.for(`react.activity`),ie=Symbol.for(`react.legacy_hidden`),R=Symbol.for(`react.memo_cache_sentinel`),ae=Symbol.for(`react.view_transition`),oe=Symbol.for(`react.recoverable`),z=Symbol.iterator;function B(e){return typeof e!=`object`||!e?null:(e=z&&e[z]||e[`@@iterator`],typeof e==`function`?e:null)}var se=Symbol.for(`react.client.reference`);function ce(e){if(e==null)return null;if(typeof e==`function`)return e.$$typeof===se?null:e.displayName||e.name||null;if(typeof e==`string`)return e;switch(e){case j:return`Fragment`;case ee:return`Profiler`;case M:return`StrictMode`;case ne:return`Suspense`;case F:return`SuspenseList`;case re:return`Activity`;case ae:return`ViewTransition`}if(typeof e==`object`)switch(e.$$typeof){case A:return`Portal`;case P:return e.displayName||`Context`;case N:return(e._context.displayName||`Context`)+`.Consumer`;case te:var t=e.render;return e=e.displayName,e||=(e=t.displayName||t.name||``,e===``?`ForwardRef`:`ForwardRef(`+e+`)`);case I:return t=e.displayName||null,t===null?ce(e.type)||`Memo`:t;case L:t=e._payload,e=e._init;try{return ce(e(t))}catch{}}return null}var le=Array.isArray,V=n.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,H=i.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,ue={pending:!1,data:null,method:null,action:null},de=[],fe=-1;function U(e){return{current:e}}function pe(e){0>fe||(e.current=de[fe],de[fe]=null,fe--)}function me(e,t){fe++,de[fe]=e.current,e.current=t}var he=U(null),ge=U(null),_e=U(null),ve=U(null);function ye(e,t){switch(me(_e,t),me(ge,e),me(he,null),t.nodeType){case 9:case 11:e=(e=t.documentElement)&&(e=e.namespaceURI)?dp(e):0;break;default:if(e=t.tagName,t=t.namespaceURI)t=dp(t),e=fp(t,e);else switch(e){case`svg`:e=1;break;case`math`:e=2;break;default:e=0}}pe(he),me(he,e)}function be(){pe(he),pe(ge),pe(_e)}function xe(e){var t=e.memoizedState;t!==null&&(ch._currentValue=t.memoizedState,me(ve,e)),t=he.current;var n=fp(t,e.type);t!==n&&(me(ge,e),me(he,n))}function Se(e){ge.current===e&&(pe(he),pe(ge)),ve.current===e&&(pe(ve),ch._currentValue=ue)}var Ce,we;function Te(e){if(Ce===void 0)try{throw Error()}catch(e){var t=e.stack.trim().match(/\n( *(at )?)/);Ce=t&&t[1]||``,we=-1<e.stack.indexOf(`
    at`)?` (<anonymous>)`:-1<e.stack.indexOf(`@`)?`@unknown:0:0`:``}return`
`+Ce+e+we}var Ee=!1;function W(e,t){if(!e||Ee)return``;Ee=!0;var n=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var r={DetermineComponentFrameRoot:function(){try{if(t){var n=function(){throw Error()};if(Object.defineProperty(n.prototype,"props",{set:function(){throw Error()}}),typeof Reflect==`object`&&Reflect.construct){try{Reflect.construct(n,[])}catch(e){var r=e}Reflect.construct(e,[],n)}else{try{n.call()}catch(e){r=e}n=!1;try{var i=Object.getOwnPropertyDescriptor(e.prototype,`props`);Object.defineProperty(e.prototype,"props",{configurable:!0,set:function(){throw Error()}}),n=!0,new e}finally{n&&(i===void 0?delete e.prototype.props:Object.defineProperty(e.prototype,"props",i))}}}else{try{throw Error()}catch(e){r=e}(n=e())&&typeof n.catch==`function`&&n.catch(function(){})}}catch(e){if(e&&r&&typeof e.stack==`string`)return[e.stack,r.stack]}return[null,null]}};r.DetermineComponentFrameRoot.displayName=`DetermineComponentFrameRoot`;var i=Object.getOwnPropertyDescriptor(r.DetermineComponentFrameRoot,`name`);i&&i.configurable&&Object.defineProperty(r.DetermineComponentFrameRoot,"name",{value:`DetermineComponentFrameRoot`});var a=r.DetermineComponentFrameRoot(),o=a[0],s=a[1];if(o&&s){var c=o.split(`
`),l=s.split(`
`);for(i=r=0;r<c.length&&!c[r].includes(`DetermineComponentFrameRoot`);)r++;for(;i<l.length&&!l[i].includes(`DetermineComponentFrameRoot`);)i++;if(r===c.length||i===l.length)for(r=c.length-1,i=l.length-1;1<=r&&0<=i&&c[r]!==l[i];)i--;for(;1<=r&&0<=i;r--,i--)if(c[r]!==l[i]){if(r!==1||i!==1)do if(r--,i--,0>i||c[r]!==l[i]){var u=`
`+c[r].replace(` at new `,` at `);return e.displayName&&u.includes(`<anonymous>`)&&(u=u.replace(`<anonymous>`,e.displayName)),u}while(1<=r&&0<=i);break}}}finally{Ee=!1,Error.prepareStackTrace=n}return(n=e?e.displayName||e.name:``)?Te(n):``}function De(e,t){switch(e.tag){case 26:case 27:case 5:return Te(e.type);case 16:return Te(`Lazy`);case 13:return e.child!==t&&t!==null?Te(`Suspense Fallback`):Te(`Suspense`);case 19:return Te(`SuspenseList`);case 0:case 15:return W(e.type,!1);case 11:return W(e.type.render,!1);case 1:return W(e.type,!0);case 31:return Te(`Activity`);case 30:return Te(`ViewTransition`);default:return``}}function Oe(e){try{var t=``,n=null;do t+=De(e,n),n=e,e=e.return;while(e);return t}catch(e){return`
Error generating stack: `+e.message+`
`+e.stack}}var ke=Object.prototype.hasOwnProperty,Ae=t.unstable_scheduleCallback,je=t.unstable_cancelCallback,Me=t.unstable_shouldYield,Ne=t.unstable_requestPaint,Pe=t.unstable_now,Fe=t.unstable_getCurrentPriorityLevel,Ie=t.unstable_ImmediatePriority,Le=t.unstable_UserBlockingPriority,Re=t.unstable_NormalPriority,ze=t.unstable_LowPriority,Be=t.unstable_IdlePriority,Ve=t.log,He=t.unstable_setDisableYieldValue,Ue=null,We=null;function Ge(e){if(typeof Ve==`function`&&He(e),We&&typeof We.setStrictMode==`function`)try{We.setStrictMode(Ue,e)}catch{}}var Ke=Math.clz32?Math.clz32:Ye,qe=Math.log,Je=Math.LN2;function Ye(e){return e>>>=0,e===0?32:31-(qe(e)/Je|0)|0}var Xe=256,Ze=262144,Qe=4194304;function $e(e){var t=e&42;if(t!==0)return t;switch(e&-e){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:return e&-e;case 262144:case 524288:case 1048576:case 2097152:return e&3932160;case 4194304:case 8388608:case 16777216:case 33554432:return e&62914560;case 67108864:return 67108864;case 0x8000000:return 0x8000000;case 268435456:return 268435456;case 536870912:return 536870912;case 0x40000000:return 0;default:return e}}function et(e,t,n){var r=e.pendingLanes;if(r===0)return 0;var i=0,a=e.suspendedLanes,o=e.pingedLanes;e=e.warmLanes;var s=r&0x7ffffff;return s===0?(s=r&~a,s===0?o===0?n||(n=r&~e,n!==0&&(i=$e(n))):i=$e(o):i=$e(s)):(r=s&~a,r===0?(o&=s,o===0?n||(n=s&~e,n!==0&&(i=$e(n))):i=$e(o)):i=$e(r)),i===0?0:t!==0&&t!==i&&(t&a)===0&&(a=i&-i,n=t&-t,a>=n||a===32&&n&4194048)?t:i}function tt(e,t){return(e.pendingLanes&~(e.suspendedLanes&~e.pingedLanes)&t)===0}function nt(e,t){t&8&&(t|=t&32);var n=e.entangledLanes;if(n!==0)for(e=e.entanglements,n&=t;0<n;){var r=31-Ke(n),i=1<<r;t|=e[r],n&=~i}return t}function rt(e,t){switch(e){case 1:case 2:case 4:case 8:case 64:return t+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return t+5e3;default:return-1}}function it(){var e=Qe;return Qe<<=1,!(Qe&62914560)&&(Qe=4194304),e}function at(e){for(var t=[],n=0;31>n;n++)t.push(e);return t}function ot(e,t){e.pendingLanes|=t,t!==268435456&&(e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0)}function st(e,t,n,r,i,a){var o=e.pendingLanes;e.pendingLanes=n,e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0,e.expiredLanes&=n,e.entangledLanes&=n,e.errorRecoveryDisabledLanes&=n,e.shellSuspendCounter=0;var s=e.entanglements,c=e.expirationTimes,l=e.hiddenUpdates;for(n=o&~n;0<n;){var u=31-Ke(n),d=1<<u;s[u]=0,c[u]=-1;var f=l[u];if(f!==null)for(l[u]=null,u=0;u<f.length;u++){var p=f[u];p!==null&&(p.lane&=-536870913)}n&=~d}r!==0&&ct(e,r,0),a!==0&&i===0&&e.tag!==0&&(e.suspendedLanes|=a&~(o&~t))}function ct(e,t,n){e.pendingLanes|=t,e.suspendedLanes&=~t;var r=31-Ke(t);e.entangledLanes|=t,e.entanglements[r]=e.entanglements[r]|0x40000000|n&261930}function lt(e,t){var n=e.entangledLanes|=t;for(e=e.entanglements;n;){var r=31-Ke(n),i=1<<r;i&t|e[r]&t&&(e[r]|=t),n&=~i}}function ut(e,t){var n=t&-t;return n=n&42?1:dt(n),(n&(e.suspendedLanes|t))===0?n:0}function dt(e){switch(e){case 2:e=1;break;case 8:e=4;break;case 32:e=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:e=128;break;case 268435456:e=0x8000000;break;default:e=0}return e}function ft(e){return e&=-e,2<e?8<e?e&0x7ffffff?32:268435456:8:2}function pt(){var e=H.p;return e===0?(e=window.event,e===void 0?32:wh(e.type)):e}function mt(e,t){var n=H.p;try{return H.p=e,t()}finally{H.p=n}}var ht=Math.random().toString(36).slice(2),gt=`__reactFiber$`+ht,_t=`__reactProps$`+ht,vt=`__reactContainer$`+ht,yt=`__reactEvents$`+ht,bt=`__reactListeners$`+ht,xt=`__reactHandles$`+ht,St=`__reactResources$`+ht,Ct=`__reactMarker$`+ht,wt=`__reactLoad$`+ht;function Tt(e){delete e[gt],delete e[_t],delete e[bt],delete e[xt]}function Et(e){var t;if(t=e[gt])return t;for(var n=e.parentNode;n;){if(t=n[vt]||n[gt]){if(n=t.alternate,t.child!==null||n!==null&&n.child!==null)for(e=pm(e);e!==null;){if(n=e[gt])return n;e=pm(e)}return t}e=n,n=e.parentNode}return null}function Dt(e){if(e=e[gt]||e[vt]){var t=e.tag;if(t===5||t===6||t===13||t===31||t===26||t===27||t===3)return e}return null}function Ot(e){var t=e.tag;if(t===5||t===26||t===27||t===6)return e.stateNode;throw Error(o(33))}function kt(e){var t=e[St];return t||=e[St]={hoistableStyles:new Map,hoistableScripts:new Map}}function At(e){e[Ct]=!0}function jt(e){e[wt]=void 0}var Mt=new Set,Nt={};function Pt(e,t){Ft(e,t),Ft(e+`Capture`,t)}function Ft(e,t){for(Nt[e]=t,e=0;e<t.length;e++)Mt.add(t[e])}var It=RegExp(`^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$`),Lt={},Rt={};function zt(e){return ke.call(Rt,e)?!0:ke.call(Lt,e)?!1:It.test(e)?Rt[e]=!0:(Lt[e]=!0,!1)}var Bt=!1;function Vt(){var e=Bt;return Bt=!1,e}function Ht(e,t,n){if(zt(t)){if(n===null)e.removeAttribute(t);else{switch(typeof n){case`undefined`:case`function`:case`symbol`:e.removeAttribute(t);return;case`boolean`:var r=t.toLowerCase().slice(0,5);if(r!==`data-`&&r!==`aria-`){e.removeAttribute(t);return}}e.setAttribute(t,n)}}}function Ut(e,t,n){if(n===null)e.removeAttribute(t);else{switch(typeof n){case`undefined`:case`function`:case`symbol`:case`boolean`:e.removeAttribute(t);return}e.setAttribute(t,n)}}function Wt(e,t,n,r){if(r===null)e.removeAttribute(n);else{switch(typeof r){case`undefined`:case`function`:case`symbol`:case`boolean`:e.removeAttribute(n);return}e.setAttributeNS(t,n,r)}}function Gt(e){switch(typeof e){case`bigint`:case`boolean`:case`number`:case`string`:case`undefined`:case`object`:return e;default:return``}}function Kt(e){var t=e.type;return(e=e.nodeName)&&e.toLowerCase()===`input`&&(t===`checkbox`||t===`radio`)}function qt(e,t,n){var r=Object.getOwnPropertyDescriptor(e.constructor.prototype,t);if(!e.hasOwnProperty(t)&&r!==void 0&&typeof r.get==`function`&&typeof r.set==`function`){var i=r.get,a=r.set;return Object.defineProperty(e,t,{configurable:!0,get:function(){return i.call(this)},set:function(e){n=``+e,a.call(this,e)}}),Object.defineProperty(e,t,{enumerable:r.enumerable}),{getValue:function(){return n},setValue:function(e){n=``+e},stopTracking:function(){e._valueTracker=null,delete e[t]}}}}function Jt(e){if(!e._valueTracker){var t=Kt(e)?`checked`:`value`;e._valueTracker=qt(e,t,``+e[t])}}function Yt(e){if(!e)return!1;var t=e._valueTracker;if(!t)return!0;var n=t.getValue(),r=``;return e&&(r=Kt(e)?e.checked?`true`:`false`:e.value),e=r,e!==n&&(t.setValue(e),!0)}var Xt=/[\n"\\]/g;function Zt(e){return e.replace(Xt,function(e){return`\\`+e.charCodeAt(0).toString(16)+` `})}function Qt(e,t,n,r,i,a,o,s){e.name=``,o!=null&&typeof o!=`function`&&typeof o!=`symbol`&&typeof o!=`boolean`?e.type=o:e.removeAttribute(`type`),t==null?o!==`submit`&&o!==`reset`||e.removeAttribute(`value`):o===`number`?(t===0&&e.value===``||e.value!=t)&&(e.value=``+Gt(t)):e.value!==``+Gt(t)&&(e.value=``+Gt(t)),t==null?n==null?r!=null&&e.removeAttribute(`value`):en(e,Gt(n)):o===`number`&&e.value==t?en(e,Gt(e.value)):en(e,Gt(t)),i==null&&a!=null&&(e.defaultChecked=!!a),i!=null&&(e.checked=i&&typeof i!=`function`&&typeof i!=`symbol`),s!=null&&typeof s!=`function`&&typeof s!=`symbol`&&typeof s!=`boolean`?e.name=``+Gt(s):e.removeAttribute(`name`)}function $t(e,t,n,r,i,a,o,s){if(a!=null&&typeof a!=`function`&&typeof a!=`symbol`&&typeof a!=`boolean`&&(e.type=a),t!=null||n!=null){if(!(a!==`submit`&&a!==`reset`||t!=null)){Jt(e);return}n=n==null?``:``+Gt(n),t=t==null?n:``+Gt(t),s||t===e.value||(e.value=t),e.defaultValue=t}r??=i,r=typeof r!=`function`&&typeof r!=`symbol`&&!!r,e.checked=s?e.checked:!!r,e.defaultChecked=!!r,o!=null&&typeof o!=`function`&&typeof o!=`symbol`&&typeof o!=`boolean`&&(e.name=o),Jt(e)}function en(e,t){e.defaultValue!==``+t&&(e.defaultValue=``+t)}function tn(e,t,n,r){if(e=e.options,t){t={};for(var i=0;i<n.length;i++)t[`$`+n[i]]=!0;for(n=0;n<e.length;n++)i=t.hasOwnProperty(`$`+e[n].value),e[n].selected!==i&&(e[n].selected=i),i&&r&&(e[n].defaultSelected=!0)}else{for(n=``+Gt(n),t=null,i=0;i<e.length;i++){if(e[i].value===n){e[i].selected=!0,r&&(e[i].defaultSelected=!0);return}t!==null||e[i].disabled||(t=e[i])}t!==null&&(t.selected=!0)}}function nn(e,t,n){t!=null&&(t=``+Gt(t),t!==e.value&&(e.value=t),n==null)?e.defaultValue!==t&&(e.defaultValue=t):e.defaultValue=n==null?``:``+Gt(n)}function rn(e,t,n,r){if(t==null){if(r!=null){if(n!=null)throw Error(o(92));if(le(r)){if(1<r.length)throw Error(o(93));r=r[0]}n=r}n??=``,t=n}n=Gt(t),e.defaultValue=n,r=e.textContent,r===n&&r!==``&&r!==null&&(e.value=r),Jt(e)}function an(e,t){if(t){var n=e.firstChild;if(n&&n===e.lastChild&&n.nodeType===3){n.nodeValue=t;return}}e.textContent=t}var on=new Set(`animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp`.split(` `));function sn(e,t,n){var r=t.indexOf(`--`)===0;n==null||typeof n==`boolean`||n===``?r?e.setProperty(t,``):t===`float`?e.cssFloat=``:e[t]=``:r?e.setProperty(t,n):typeof n!=`number`||n===0||on.has(t)?t===`float`?e.cssFloat=n:e[t]=(``+n).trim():e[t]=n+`px`}function cn(e,t,n){if(t!=null&&typeof t!=`object`)throw Error(o(62));if(e=e.style,n!=null){for(var r in n)!n.hasOwnProperty(r)||t!=null&&t.hasOwnProperty(r)||(r.indexOf(`--`)===0?e.setProperty(r,``):r===`float`?e.cssFloat=``:e[r]=``,Bt=!0);for(var i in t)r=t[i],t.hasOwnProperty(i)&&n[i]!==r&&(sn(e,i,r),Bt=!0)}else for(var a in t)t.hasOwnProperty(a)&&sn(e,a,t[a])}function ln(e){if(e.indexOf(`-`)===-1)return!1;switch(e){case`annotation-xml`:case`color-profile`:case`font-face`:case`font-face-src`:case`font-face-uri`:case`font-face-format`:case`font-face-name`:case`missing-glyph`:return!1;default:return!0}}var un=new Map([[`acceptCharset`,`accept-charset`],[`htmlFor`,`for`],[`httpEquiv`,`http-equiv`],[`crossOrigin`,`crossorigin`],[`accentHeight`,`accent-height`],[`alignmentBaseline`,`alignment-baseline`],[`arabicForm`,`arabic-form`],[`baselineShift`,`baseline-shift`],[`capHeight`,`cap-height`],[`clipPath`,`clip-path`],[`clipRule`,`clip-rule`],[`colorInterpolation`,`color-interpolation`],[`colorInterpolationFilters`,`color-interpolation-filters`],[`colorProfile`,`color-profile`],[`colorRendering`,`color-rendering`],[`dominantBaseline`,`dominant-baseline`],[`enableBackground`,`enable-background`],[`fillOpacity`,`fill-opacity`],[`fillRule`,`fill-rule`],[`floodColor`,`flood-color`],[`floodOpacity`,`flood-opacity`],[`fontFamily`,`font-family`],[`fontSize`,`font-size`],[`fontSizeAdjust`,`font-size-adjust`],[`fontStretch`,`font-stretch`],[`fontStyle`,`font-style`],[`fontVariant`,`font-variant`],[`fontWeight`,`font-weight`],[`glyphName`,`glyph-name`],[`glyphOrientationHorizontal`,`glyph-orientation-horizontal`],[`glyphOrientationVertical`,`glyph-orientation-vertical`],[`horizAdvX`,`horiz-adv-x`],[`horizOriginX`,`horiz-origin-x`],[`imageRendering`,`image-rendering`],[`letterSpacing`,`letter-spacing`],[`lightingColor`,`lighting-color`],[`markerEnd`,`marker-end`],[`markerMid`,`marker-mid`],[`markerStart`,`marker-start`],[`maskType`,`mask-type`],[`overlinePosition`,`overline-position`],[`overlineThickness`,`overline-thickness`],[`paintOrder`,`paint-order`],[`panose-1`,`panose-1`],[`pointerEvents`,`pointer-events`],[`renderingIntent`,`rendering-intent`],[`shapeRendering`,`shape-rendering`],[`stopColor`,`stop-color`],[`stopOpacity`,`stop-opacity`],[`strikethroughPosition`,`strikethrough-position`],[`strikethroughThickness`,`strikethrough-thickness`],[`strokeDasharray`,`stroke-dasharray`],[`strokeDashoffset`,`stroke-dashoffset`],[`strokeLinecap`,`stroke-linecap`],[`strokeLinejoin`,`stroke-linejoin`],[`strokeMiterlimit`,`stroke-miterlimit`],[`strokeOpacity`,`stroke-opacity`],[`strokeWidth`,`stroke-width`],[`textAnchor`,`text-anchor`],[`textDecoration`,`text-decoration`],[`textRendering`,`text-rendering`],[`transformOrigin`,`transform-origin`],[`underlinePosition`,`underline-position`],[`underlineThickness`,`underline-thickness`],[`unicodeBidi`,`unicode-bidi`],[`unicodeRange`,`unicode-range`],[`unitsPerEm`,`units-per-em`],[`vAlphabetic`,`v-alphabetic`],[`vHanging`,`v-hanging`],[`vIdeographic`,`v-ideographic`],[`vMathematical`,`v-mathematical`],[`vectorEffect`,`vector-effect`],[`vertAdvY`,`vert-adv-y`],[`vertOriginX`,`vert-origin-x`],[`vertOriginY`,`vert-origin-y`],[`wordSpacing`,`word-spacing`],[`writingMode`,`writing-mode`],[`xmlnsXlink`,`xmlns:xlink`],[`xHeight`,`x-height`]]),dn=/^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;function fn(e){return dn.test(``+e)?`javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')`:e}function pn(){}var mn=null;function hn(e){return e=e.target||e.srcElement||window,e.correspondingUseElement&&(e=e.correspondingUseElement),e.nodeType===3?e.parentNode:e}var gn=null,_n=null;function vn(e){var t=Dt(e);if(t&&(e=t.stateNode)){var n=e[_t]||null;switch(e=t.stateNode,t.type){case`input`:if(Qt(e,n.value,n.defaultValue,n.defaultValue,n.checked,n.defaultChecked,n.type,n.name),t=n.name,n.type===`radio`&&t!=null){for(n=e;n.parentNode;)n=n.parentNode;for(n=n.querySelectorAll(`input[name="`+Zt(``+t)+`"][type="radio"]`),t=0;t<n.length;t++){var r=n[t];if(r!==e&&r.form===e.form){var i=r[_t]||null;if(!i)throw Error(o(90));Qt(r,i.value,i.defaultValue,i.defaultValue,i.checked,i.defaultChecked,i.type,i.name)}}for(t=0;t<n.length;t++)r=n[t],r.form===e.form&&Yt(r)}break;case`textarea`:nn(e,n.value,n.defaultValue);break;case`select`:t=n.value,t!=null&&tn(e,!!n.multiple,t,!1)}}}var yn=!1;function bn(e,t,n){if(yn)return e(t,n);yn=!0;try{return e(t)}finally{if(yn=!1,(gn!==null||_n!==null)&&(Rd(),gn&&(t=gn,e=_n,_n=gn=null,vn(t),e)))for(t=0;t<e.length;t++)vn(e[t])}}function xn(e,t){var n=e.stateNode;if(n===null)return null;var r=n[_t]||null;if(r===null)return null;switch(n=r[t],t){case`onClick`:case`onClickCapture`:case`onDoubleClick`:case`onDoubleClickCapture`:case`onMouseDown`:case`onMouseDownCapture`:case`onMouseMove`:case`onMouseMoveCapture`:case`onMouseUp`:case`onMouseUpCapture`:case`onMouseEnter`:(r=!r.disabled)||(e=e.type,r=e!==`button`&&e!==`input`&&e!==`select`&&e!==`textarea`),e=!r;break;default:e=!1}if(e)return null;if(n&&typeof n!=`function`)throw Error(o(231,t,typeof n));return n}var Sn=typeof window<`u`&&window.document!==void 0&&window.document.createElement!==void 0,Cn=!1;if(Sn)try{var wn={};Object.defineProperty(wn,"passive",{get:function(){Cn=!0}}),window.addEventListener(`test`,wn,wn),window.removeEventListener(`test`,wn,wn)}catch{Cn=!1}var G=null,Tn=null,En=null;function K(){if(En)return En;var e,t=Tn,n=t.length,r,i=`value`in G?G.value:G.textContent,a=i.length;for(e=0;e<n&&t[e]===i[e];e++);var o=n-e;for(r=1;r<=o&&t[n-r]===i[a-r];r++);return En=i.slice(e,1<r?1-r:void 0)}function Dn(e){var t=e.keyCode;return`charCode`in e?(e=e.charCode,e===0&&t===13&&(e=13)):e=t,e===10&&(e=13),32<=e||e===13?e:0}function On(){return!0}function kn(){return!1}function An(e){function t(t,n,r,i,a){for(var o in this._reactName=t,this._targetInst=r,this.type=n,this.nativeEvent=i,this.target=a,this.currentTarget=null,e)e.hasOwnProperty(o)&&(t=e[o],this[o]=t?t(i):i[o]);return this.isDefaultPrevented=(i.defaultPrevented==null?!1===i.returnValue:i.defaultPrevented)?On:kn,this.isPropagationStopped=kn,this}return D(t.prototype,{preventDefault:function(){this.defaultPrevented=!0;var e=this.nativeEvent;e&&(e.preventDefault?e.preventDefault():typeof e.returnValue!=`unknown`&&(e.returnValue=!1),this.isDefaultPrevented=On)},stopPropagation:function(){var e=this.nativeEvent;e&&(e.stopPropagation?e.stopPropagation():typeof e.cancelBubble!=`unknown`&&(e.cancelBubble=!0),this.isPropagationStopped=On)},persist:function(){},isPersistent:On}),t}var jn={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(e){return e.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},Mn=An(jn),q=D({},jn,{view:0,detail:0}),Nn=An(q),Pn,Fn,In,Ln=D({},q,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:Jn,button:0,buttons:0,relatedTarget:function(e){return e.relatedTarget===void 0?e.fromElement===e.srcElement?e.toElement:e.fromElement:e.relatedTarget},movementX:function(e){return`movementX`in e?e.movementX:(e!==In&&(In&&e.type===`mousemove`?(Pn=e.screenX-In.screenX,Fn=e.screenY-In.screenY):Fn=Pn=0,In=e),Pn)},movementY:function(e){return`movementY`in e?e.movementY:Fn}}),Rn=An(Ln),zn=An(D({},Ln,{dataTransfer:0})),Bn=An(D({},q,{relatedTarget:0})),Vn=An(D({},jn,{animationName:0,elapsedTime:0,pseudoElement:0})),Hn=An(D({},jn,{clipboardData:function(e){return`clipboardData`in e?e.clipboardData:window.clipboardData}})),Un=An(D({},jn,{data:0})),Wn={Esc:`Escape`,Spacebar:` `,Left:`ArrowLeft`,Up:`ArrowUp`,Right:`ArrowRight`,Down:`ArrowDown`,Del:`Delete`,Win:`OS`,Menu:`ContextMenu`,Apps:`ContextMenu`,Scroll:`ScrollLock`,MozPrintableKey:`Unidentified`},Gn={8:`Backspace`,9:`Tab`,12:`Clear`,13:`Enter`,16:`Shift`,17:`Control`,18:`Alt`,19:`Pause`,20:`CapsLock`,27:`Escape`,32:` `,33:`PageUp`,34:`PageDown`,35:`End`,36:`Home`,37:`ArrowLeft`,38:`ArrowUp`,39:`ArrowRight`,40:`ArrowDown`,45:`Insert`,46:`Delete`,112:`F1`,113:`F2`,114:`F3`,115:`F4`,116:`F5`,117:`F6`,118:`F7`,119:`F8`,120:`F9`,121:`F10`,122:`F11`,123:`F12`,144:`NumLock`,145:`ScrollLock`,224:`Meta`},Kn={Alt:`altKey`,Control:`ctrlKey`,Meta:`metaKey`,Shift:`shiftKey`};function qn(e){var t=this.nativeEvent;return t.getModifierState?t.getModifierState(e):(e=Kn[e])?!!t[e]:!1}function Jn(){return qn}var Yn=An(D({},q,{key:function(e){if(e.key){var t=Wn[e.key]||e.key;if(t!==`Unidentified`)return t}return e.type===`keypress`?(e=Dn(e),e===13?`Enter`:String.fromCharCode(e)):e.type===`keydown`||e.type===`keyup`?Gn[e.keyCode]||`Unidentified`:``},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:Jn,charCode:function(e){return e.type===`keypress`?Dn(e):0},keyCode:function(e){return e.type===`keydown`||e.type===`keyup`?e.keyCode:0},which:function(e){return e.type===`keypress`?Dn(e):e.type===`keydown`||e.type===`keyup`?e.keyCode:0}})),Xn=An(D({},Ln,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0})),Zn=An(D({},jn,{submitter:0})),Qn=An(D({},q,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:Jn})),$n=An(D({},jn,{propertyName:0,elapsedTime:0,pseudoElement:0})),er=An(D({},Ln,{deltaX:function(e){return`deltaX`in e?e.deltaX:`wheelDeltaX`in e?-e.wheelDeltaX:0},deltaY:function(e){return`deltaY`in e?e.deltaY:`wheelDeltaY`in e?-e.wheelDeltaY:`wheelDelta`in e?-e.wheelDelta:0},deltaZ:0,deltaMode:0})),tr=An(D({},jn,{newState:0,oldState:0,source:0})),nr=[9,13,27,32],rr=Sn&&`CompositionEvent`in window,ir=null;Sn&&`documentMode`in document&&(ir=document.documentMode);var ar=Sn&&`TextEvent`in window&&!ir,or=Sn&&(!rr||ir&&8<ir&&11>=ir),sr=` `,cr=!1;function lr(e,t){switch(e){case`keyup`:return nr.indexOf(t.keyCode)!==-1;case`keydown`:return t.keyCode!==229;case`keypress`:case`mousedown`:case`focusout`:return!0;default:return!1}}function ur(e){return e=e.detail,typeof e==`object`&&`data`in e?e.data:null}var dr=!1;function fr(e,t){switch(e){case`compositionend`:return ur(t);case`keypress`:return t.which===32?(cr=!0,sr):null;case`textInput`:return e=t.data,e===sr&&cr?null:e;default:return null}}function pr(e,t){if(dr)return e===`compositionend`||!rr&&lr(e,t)?(e=K(),En=Tn=G=null,dr=!1,e):null;switch(e){case`paste`:return null;case`keypress`:if(!(t.ctrlKey||t.altKey||t.metaKey)||t.ctrlKey&&t.altKey){if(t.char&&1<t.char.length)return t.char;if(t.which)return String.fromCharCode(t.which)}return null;case`compositionend`:return or&&t.locale!==`ko`?null:t.data;default:return null}}var mr={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function hr(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t===`input`?!!mr[e.type]:t===`textarea`}function gr(e,t,n,r){gn?_n?_n.push(r):_n=[r]:gn=r,t=Jf(t,`onChange`),0<t.length&&(n=new Mn(`onChange`,`change`,null,n,r),e.push({event:n,listeners:t}))}var _r=null,vr=null;function yr(e){Vf(e,0)}function br(e){if(Yt(Ot(e)))return e}function xr(e,t){if(e===`change`)return t}var Sr=!1;if(Sn){var Cr;if(Sn){var wr=`oninput`in document;if(!wr){var Tr=document.createElement(`div`);Tr.setAttribute(`oninput`,`return;`),wr=typeof Tr.oninput==`function`}Cr=wr}else Cr=!1;Sr=Cr&&(!document.documentMode||9<document.documentMode)}function Er(){_r&&(_r.detachEvent(`onpropertychange`,Dr),vr=_r=null)}function Dr(e){if(e.propertyName===`value`&&br(vr)){var t=[];gr(t,vr,e,hn(e)),bn(yr,t)}}function Or(e,t,n){e===`focusin`?(Er(),_r=t,vr=n,_r.attachEvent(`onpropertychange`,Dr)):e===`focusout`&&Er()}function kr(e){if(e===`selectionchange`||e===`keyup`||e===`keydown`)return br(vr)}function Ar(e,t){if(e===`click`)return br(t)}function jr(e,t){if(e===`input`||e===`change`)return br(t)}function Mr(e,t){return e===t&&(e!==0||1/e==1/t)||e!==e&&t!==t}var Nr=typeof Object.is==`function`?Object.is:Mr;function Pr(e,t){if(Nr(e,t))return!0;if(typeof e!=`object`||!e||typeof t!=`object`||!t)return!1;var n=Object.keys(e),r=Object.keys(t);if(n.length!==r.length)return!1;for(r=0;r<n.length;r++){var i=n[r];if(!ke.call(t,i)||!Nr(e[i],t[i]))return!1}return!0}function Fr(e){if(e||=typeof document<`u`?document:void 0,e===void 0)return null;try{return e.activeElement||e.body}catch{return e.body}}function Ir(e){for(;e&&e.firstChild;)e=e.firstChild;return e}function Lr(e,t){var n=Ir(e);e=0;for(var r;n;){if(n.nodeType===3){if(r=e+n.textContent.length,e<=t&&r>=t)return{node:n,offset:t-e};e=r}e:{for(;n;){if(n.nextSibling){n=n.nextSibling;break e}n=n.parentNode}n=void 0}n=Ir(n)}}function Rr(e,t){return e&&t?e===t?!0:e&&e.nodeType===3?!1:t&&t.nodeType===3?Rr(e,t.parentNode):`contains`in e?e.contains(t):e.compareDocumentPosition?!!(e.compareDocumentPosition(t)&16):!1:!1}function zr(e){e=e!=null&&e.ownerDocument!=null&&e.ownerDocument.defaultView!=null?e.ownerDocument.defaultView:window;for(var t=Fr(e.document);t instanceof e.HTMLIFrameElement;){try{var n=typeof t.contentWindow.location.href==`string`}catch{n=!1}if(n)e=t.contentWindow;else break;t=Fr(e.document)}return t}function Br(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t&&(t===`input`&&(e.type===`text`||e.type===`search`||e.type===`tel`||e.type===`url`||e.type===`password`)||t===`textarea`||e.contentEditable===`true`)}var Vr=Sn&&`documentMode`in document&&11>=document.documentMode,Hr=null,Ur=null,Wr=null,Gr=!1;function Kr(e,t,n){var r=n.window===n?n.document:n.nodeType===9?n:n.ownerDocument;Gr||Hr==null||Hr!==Fr(r)||(r=Hr,`selectionStart`in r&&Br(r)?r={start:r.selectionStart,end:r.selectionEnd}:(r=(r.ownerDocument&&r.ownerDocument.defaultView||window).getSelection(),r={anchorNode:r.anchorNode,anchorOffset:r.anchorOffset,focusNode:r.focusNode,focusOffset:r.focusOffset}),Wr&&Pr(Wr,r)||(Wr=r,r=Jf(Ur,`onSelect`),0<r.length&&(t=new Mn(`onSelect`,`select`,null,t,n),e.push({event:t,listeners:r}),t.target=Hr)))}function qr(e,t){var n={};return n[e.toLowerCase()]=t.toLowerCase(),n[`Webkit`+e]=`webkit`+t,n[`Moz`+e]=`moz`+t,n}var Jr={animationend:qr(`Animation`,`AnimationEnd`),animationiteration:qr(`Animation`,`AnimationIteration`),animationstart:qr(`Animation`,`AnimationStart`),transitionrun:qr(`Transition`,`TransitionRun`),transitionstart:qr(`Transition`,`TransitionStart`),transitioncancel:qr(`Transition`,`TransitionCancel`),transitionend:qr(`Transition`,`TransitionEnd`)},Yr={},Xr={};Sn&&(Xr=document.createElement(`div`).style,`AnimationEvent`in window||(delete Jr.animationend.animation,delete Jr.animationiteration.animation,delete Jr.animationstart.animation),`TransitionEvent`in window||delete Jr.transitionend.transition);function Zr(e){if(Yr[e])return Yr[e];if(!Jr[e])return e;var t=Jr[e],n;for(n in t)if(t.hasOwnProperty(n)&&n in Xr)return Yr[e]=t[n];return e}var Qr=Zr(`animationend`),$r=Zr(`animationiteration`),ei=Zr(`animationstart`),ti=Zr(`transitionrun`),ni=Zr(`transitionstart`),ri=Zr(`transitioncancel`),ii=Zr(`transitionend`),ai=new Map,oi=`abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel`.split(` `);oi.push(`scrollEnd`);function si(e,t){ai.set(e,t),Pt(t,[e])}var ci=0;function li(e,t){if(e.name!=null&&e.name!==`auto`)return e.name;if(t.autoName!==null)return t.autoName;e=yd.identifierPrefix;var n=ci++;return e=`_`+e+`t_`+n.toString(32)+`_`,t.autoName=e}function ui(e){if(e==null||typeof e==`string`)return e;var t=null,n=Dd;if(n!==null)for(var r=0;r<n.length;r++){var i=e[n[r]];if(i!=null){if(i===`none`)return`none`;t=t==null?i:t+(` `+i)}}return t??e.default}function di(e,t){return e=ui(e),t=ui(t),t==null?e===`auto`?null:e:t===`auto`?null:t}var fi=typeof reportError==`function`?reportError:function(e){if(typeof window==`object`&&typeof window.ErrorEvent==`function`){var t=new window.ErrorEvent(`error`,{bubbles:!0,cancelable:!0,message:typeof e==`object`&&e&&typeof e.message==`string`?String(e.message):String(e),error:e});if(!window.dispatchEvent(t))return}else if(typeof process==`object`&&typeof process.emit==`function`){process.emit(`uncaughtException`,e);return}console.error(e)},pi=[],mi=0,hi=0;function gi(){for(var e=mi,t=hi=mi=0;t<e;){var n=pi[t];pi[t++]=null;var r=pi[t];pi[t++]=null;var i=pi[t];pi[t++]=null;var a=pi[t];if(pi[t++]=null,r!==null&&i!==null){var o=r.pending;o===null?i.next=i:(i.next=o.next,o.next=i),r.pending=i}a!==0&&bi(n,i,a)}}function _i(e,t,n,r){pi[mi++]=e,pi[mi++]=t,pi[mi++]=n,pi[mi++]=r,hi|=r,e.lanes|=r,e=e.alternate,e!==null&&(e.lanes|=r)}function vi(e,t,n,r){return _i(e,t,n,r),xi(e)}function yi(e,t){return _i(e,null,null,t),xi(e)}function bi(e,t,n){e.lanes|=n;var r=e.alternate;r!==null&&(r.lanes|=n);for(var i=!1,a=e.return;a!==null;)a.childLanes|=n,r=a.alternate,r!==null&&(r.childLanes|=n),a.tag===22&&(e=a.stateNode,e===null||e._visibility&1||(i=!0)),e=a,a=a.return;return e.tag===3?(a=e.stateNode,i&&t!==null&&(i=31-Ke(n),e=a.hiddenUpdates,r=e[i],r===null?e[i]=[t]:r.push(t),t.lane=n|536870912),a):null}function xi(e){if(50<Od)throw Od=0,kd=null,Error(o(185));for(var t=e.return;t!==null;)e=t,t=e.return;return e.tag===3?e.stateNode:null}var Si={};function Ci(e,t,n,r){this.tag=e,this.key=n,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=t,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=r,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function wi(e,t,n,r){return new Ci(e,t,n,r)}function Ti(e){return e=e.prototype,!(!e||!e.isReactComponent)}function Ei(e,t){var n=e.alternate;return n===null?(n=wi(e.tag,t,e.key,e.mode),n.elementType=e.elementType,n.type=e.type,n.stateNode=e.stateNode,n.alternate=e,e.alternate=n):(n.pendingProps=t,n.type=e.type,n.flags=0,n.subtreeFlags=0,n.deletions=null),n.flags=e.flags&0x47f00000,n.childLanes=e.childLanes,n.lanes=e.lanes,n.child=e.child,n.memoizedProps=e.memoizedProps,n.memoizedState=e.memoizedState,n.updateQueue=e.updateQueue,t=e.dependencies,n.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext},n.sibling=e.sibling,n.index=e.index,n.ref=e.ref,n.refCleanup=e.refCleanup,n}function Di(e,t){e.flags&=0x47f00002;var n=e.alternate;return n===null?(e.childLanes=0,e.lanes=t,e.child=null,e.subtreeFlags=0,e.memoizedProps=null,e.memoizedState=null,e.updateQueue=null,e.dependencies=null,e.stateNode=null):(e.childLanes=n.childLanes,e.lanes=n.lanes,e.child=n.child,e.subtreeFlags=0,e.deletions=null,e.memoizedProps=n.memoizedProps,e.memoizedState=n.memoizedState,e.updateQueue=n.updateQueue,e.type=n.type,t=n.dependencies,e.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext}),e}function Oi(e,t,n,r,i,a){var s=0;if(r=e,typeof r==`function`)Ti(r)&&(s=1);else if(typeof r==`string`)s=Jm(e,n,he.current)?26:e===`html`||e===`head`||e===`body`?27:5;else e:switch(r){case re:return e=wi(31,n,t,i),e.elementType=re,e.lanes=a,e;case j:return ki(n.children,i,a,t);case M:s=8,i|=24;break;case ee:return e=wi(12,n,t,i|2),e.elementType=ee,e.lanes=a,e;case ne:return e=wi(13,n,t,i),e.elementType=ne,e.lanes=a,e;case F:return e=wi(19,n,t,i),e.elementType=F,e.lanes=a,e;case ie:case ae:return e=i|32,e=wi(30,n,t,e),e.elementType=ae,e.lanes=a,e.stateNode={autoName:null,paired:null,clones:null,ref:null},e;default:if(typeof r==`object`&&r)switch(r.$$typeof){case P:s=10;break e;case N:s=9;break e;case te:s=11;break e;case I:s=14;break e;case L:s=16,r=null;break e}s=29,n=Error(o(130,e===null?`null`:typeof e,``)),r=null}return t=wi(s,n,t,i),t.elementType=e,t.type=r,t.lanes=a,t}function ki(e,t,n,r){return e=wi(7,e,r,t),e.lanes=n,e}function Ai(e,t,n){return e=wi(6,e,null,t),e.lanes=n,e}function ji(e){var t=wi(18,null,null,0);return t.stateNode=e,t}function Mi(e,t,n){return t=wi(4,e.children===null?[]:e.children,e.key,t),t.lanes=n,t.stateNode={containerInfo:e.containerInfo,pendingChildren:null,implementation:e.implementation},t}var Ni=new WeakMap;function Pi(e,t){if(typeof e==`object`&&e){var n=Ni.get(e);return n===void 0?(t={value:e,source:t,stack:Oe(t)},Ni.set(e,t),t):n}return{value:e,source:t,stack:Oe(t)}}var Fi=[],Ii=0,Li=null,Ri=0,zi=[],Bi=0,Vi=null,Hi=1,Ui=``;function Wi(e,t){Fi[Ii++]=Ri,Fi[Ii++]=Li,Li=e,Ri=t}function Gi(e,t,n){zi[Bi++]=Hi,zi[Bi++]=Ui,zi[Bi++]=Vi,Vi=e;var r=Hi;e=Ui;var i=32-Ke(r)-1;r&=~(1<<i),n+=1;var a=32-Ke(t)+i;if(30<a){var o=i-i%5;a=(r&(1<<o)-1).toString(32),r>>=o,i-=o,Hi=1<<32-Ke(t)+i|n<<i|r,Ui=a+e}else Hi=1<<a|n<<i|r,Ui=e}function Ki(e){e.return!==null&&(Wi(e,1),Gi(e,1,0))}function qi(e){for(;e===Li;)Li=Fi[--Ii],Fi[Ii]=null,Ri=Fi[--Ii],Fi[Ii]=null;for(;e===Vi;)Vi=zi[--Bi],zi[Bi]=null,Ui=zi[--Bi],zi[Bi]=null,Hi=zi[--Bi],zi[Bi]=null}function J(e,t){zi[Bi++]=Hi,zi[Bi++]=Ui,zi[Bi++]=Vi,Hi=t.id,Ui=t.overflow,Vi=e}var Ji=null,Yi=null,Xi=!1,Zi=null,Qi=!1,$i=Error(o(519));function ea(e){throw oa(Pi(Error(o(418,1<arguments.length&&arguments[1]!==void 0&&arguments[1]?`text`:`HTML`,``)),e)),$i}function ta(e){var t=e.stateNode,n=e.type,r=e.memoizedProps;switch(t[gt]=e,t[_t]=r,n){case`dialog`:Q(`cancel`,t),Q(`close`,t);break;case`iframe`:case`object`:case`embed`:Q(`load`,t);break;case`video`:case`audio`:for(n=0;n<zf.length;n++)Q(zf[n],t);break;case`source`:Q(`error`,t);break;case`img`:case`image`:case`link`:Q(`error`,t),Q(`load`,t);break;case`details`:Q(`toggle`,t);break;case`input`:Q(`invalid`,t),$t(t,r.value,r.defaultValue,r.checked,r.defaultChecked,r.type,r.name,!0);break;case`select`:Q(`invalid`,t);break;case`textarea`:Q(`invalid`,t),rn(t,r.value,r.defaultValue,r.children)}n=r.children,typeof n!=`string`&&typeof n!=`number`&&typeof n!=`bigint`||t.textContent===``+n||!0===r.suppressHydrationWarning||ep(t.textContent,n)?(r.popover!=null&&(Q(`beforetoggle`,t),Q(`toggle`,t)),r.onScroll!=null&&Q(`scroll`,t),r.onScrollEnd!=null&&Q(`scrollend`,t),r.onClick!=null&&(t.onclick=pn),t=!0):t=!1,t||ea(e,!0)}function na(e){for(Ji=e.return;Ji;)switch(Ji.tag){case 5:case 31:case 13:Qi=!1;return;case 27:case 3:Qi=!0;return;default:Ji=Ji.return}}function ra(e){if(e!==Ji)return!1;if(!Xi)return na(e),Xi=!0,!1;var t=e.tag,n;if((n=t!==3&&t!==27)&&((n=t===5)&&(n=e.type,n=n===`form`||n===`button`||mp(e.type,e.memoizedProps)),n=!n),n&&Yi&&ea(e),na(e),t===13){if(e=e.memoizedState,e=e===null?null:e.dehydrated,!e)throw Error(o(317));Yi=fm(e)}else if(t===31){if(e=e.memoizedState,e=e===null?null:e.dehydrated,!e)throw Error(o(317));Yi=fm(e)}else t===27?(t=Yi,Cp(e.type)?(e=dm,dm=null,Yi=e):Yi=t):Yi=Ji?um(e.stateNode.nextSibling):null;return!0}function ia(){Yi=Ji=null,Xi=!1}function aa(){var e=Zi;return e!==null&&(dd===null?dd=e:dd.push.apply(dd,e),Zi=null),e}function oa(e){Zi===null?Zi=[e]:Zi.push(e)}var sa=U(null),ca=null,la=null;function ua(e,t,n){me(sa,t._currentValue),t._currentValue=n}function da(e){e._currentValue=sa.current,pe(sa)}function fa(e,t,n){for(;e!==null;){var r=e.alternate;if((e.childLanes&t)===t?r!==null&&(r.childLanes&t)!==t&&(r.childLanes|=t):(e.childLanes|=t,r!==null&&(r.childLanes|=t)),e===n)break;e=e.return}}function pa(e,t,n,r){var i=e.child;for(i!==null&&(i.return=e);i!==null;){var a=i.dependencies;if(a!==null){var s=i.child;a=a.firstContext;e:for(;a!==null;){var c=a;a=i;for(var l=0;l<t.length;l++)if(c.context===t[l]){a.lanes|=n,c=a.alternate,c!==null&&(c.lanes|=n),fa(a.return,n,e),r||(s=null);break e}a=c.next}}else if(i.tag===18){if(s=i.return,s===null)throw Error(o(341));s.lanes|=n,a=s.alternate,a!==null&&(a.lanes|=n),fa(s,n,e),s=null}else i.tag===13&&i.memoizedState!==null&&i.memoizedState.dehydrated===null?(i.lanes|=n,s=i.alternate,s!==null&&(s.lanes|=n),fa(i.return,n,e),s=i.child,s=s===null?null:s.sibling):s=i.child;if(s!==null)s.return=i;else for(s=i;s!==null;){if(s===e){s=null;break}if(i=s.sibling,i!==null){i.return=s.return,s=i;break}s=s.return}i=s}}function ma(e,t,n,r){e=null;for(var i=t,a=!1;i!==null;){if(!a){if(i.flags&524288)a=!0;else if(i.flags&262144)break}if(i.tag===10){var s=i.alternate;if(s===null)throw Error(o(387));if(s=s.memoizedProps,s!==null){var c=i.type;Nr(i.pendingProps.value,s.value)||(e===null?e=[c]:e.push(c))}}else if(i===ve.current){if(s=i.alternate,s===null)throw Error(o(387));s.memoizedState.memoizedState!==i.memoizedState.memoizedState&&(e===null?e=[ch]:e.push(ch))}i=i.return}return e!==null&&pa(t,e,n,r),t.flags|=262144,e!==null}function ha(e){for(e=e.firstContext;e!==null;){if(!Nr(e.context._currentValue,e.memoizedValue))return!0;e=e.next}return!1}function ga(e){ca=e,la=null,e=e.dependencies,e!==null&&(e.firstContext=null)}function _a(e){return ya(ca,e)}function va(e,t){return ca===null&&ga(e),ya(e,t)}function ya(e,t){var n=t._currentValue;if(t={context:t,memoizedValue:n,next:null},la===null){if(e===null)throw Error(o(308));la=t,e.dependencies={lanes:0,firstContext:t},e.flags|=524288}else la=la.next=t;return n}var ba=typeof AbortController<`u`?AbortController:function(){var e=[],t=this.signal={aborted:!1,addEventListener:function(t,n){e.push(n)}};this.abort=function(){t.aborted=!0,e.forEach(function(e){return e()})}},xa=t.unstable_scheduleCallback,Sa=t.unstable_NormalPriority,Ca={$$typeof:P,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0};function wa(){return{controller:new ba,data:new Map,refCount:0}}function Ta(e){e.refCount--,e.refCount===0&&xa(Sa,function(){e.controller.abort()})}function Ea(e,t){if(e.pendingLanes&4194048){var n=e.transitionTypes;for(n===null&&(n=e.transitionTypes=[]),e=0;e<t.length;e++){var r=t[e];n.indexOf(r)===-1&&n.push(r)}}}var Da=null;function Oa(e){var t=e.transitionTypes;return e.transitionTypes=null,t}var ka=null,Aa=0,ja=0,Ma=null;function Na(e,t){if(ka===null){var n=ka=[];Aa=0,ja=Pf(),Ma={status:`pending`,value:void 0,then:function(e){n.push(e)}}}return Aa++,t.then(Pa,Pa),t}function Pa(){if(--Aa===0&&(Da=null,ka!==null)){Ma!==null&&(Ma.status=`fulfilled`);var e=ka;ka=null,ja=0,Ma=null;for(var t=0;t<e.length;t++)(0,e[t])()}}function Fa(e,t){var n=[],r={status:`pending`,value:null,reason:null,then:function(e){n.push(e)}};return e.then(function(){r.status=`fulfilled`,r.value=t;for(var e=0;e<n.length;e++)(0,n[e])(t)},function(e){for(r.status=`rejected`,r.reason=e,e=0;e<n.length;e++)(0,n[e])(void 0)}),r}var Ia=V.S;V.S=function(e,t){if(md=Pe(),typeof t==`object`&&t&&typeof t.then==`function`&&Na(e,t),Da!==null)for(var n=bf;n!==null;)Ea(n,Da),n=n.next;if(n=e.types,n!==null){for(var r=bf;r!==null;)Ea(r,n),r=r.next;if(ja!==0){r=Da,r===null&&(r=Da=[]);for(var i=0;i<n.length;i++){var a=n[i];r.indexOf(a)===-1&&r.push(a)}}}Ia!==null&&Ia(e,t)};var La=U(null);function Ra(){var e=La.current;return e===null?Yu.pooledCache:e}function za(e,t){t===null?me(La,La.current):me(La,t.pool)}function Ba(){var e=Ra();return e===null?null:{parent:Ca._currentValue,pool:e}}var Va=Error(o(460)),Y=Error(o(474)),Ha=Error(o(542)),Ua={then:function(){}};function Wa(e){return e=e.status,e===`fulfilled`||e===`rejected`}function Ga(e,t,n){switch(n=e[n],n===void 0?e.push(t):n!==t&&(t.then(pn,pn),t=n),t.status){case`fulfilled`:return t.value;case`rejected`:throw e=t.reason,Ya(e),e===void 0&&!(`reason`in t)?Error(o(600)):e;default:if(typeof t.status==`string`)t.then(pn,pn);else{if(e=Yu,e!==null&&100<e.shellSuspendCounter)throw Error(o(482));e=t,e.status=`pending`,e.then(function(e){if(t.status===`pending`){var n=t;n.status=`fulfilled`,n.value=e}},function(e){if(t.status===`pending`){var n=t;n.status=`rejected`,n.reason=e}})}switch(t.status){case`fulfilled`:return t.value;case`rejected`:throw e=t.reason,Ya(e),e}throw qa=t,Va}}function Ka(e){try{return(0,e._init)(e._payload)}catch(e){throw typeof e==`object`&&e&&typeof e.then==`function`?(qa=e,Va):e}}var qa=null;function Ja(){if(qa===null)throw Error(o(459));var e=qa;return qa=null,e}function Ya(e){if(e===Va||e===Ha)throw Error(o(483))}var X=null,Xa=0;function Za(e){var t=Xa;return Xa+=1,X===null&&(X=[]),Ga(X,e,t)}function Qa(e,t){t=t.props.ref,e.ref=t===void 0?null:t}function $a(e,t){throw t.$$typeof===O?Error(o(525)):(e=Object.prototype.toString.call(t),Error(o(31,e===`[object Object]`?`object with keys {`+Object.keys(t).join(`, `)+`}`:e)))}function eo(e){function t(t,n){if(e){var r=t.deletions;r===null?(t.deletions=[n],t.flags|=16):r.push(n)}}function n(n,r){if(!e)return null;for(;r!==null;)t(n,r),r=r.sibling;return null}function r(e){for(var t=new Map;e!==null;)e.key===null?t.set(e.index,e):t.set(e.key,e),e=e.sibling;return t}function i(e,t){return e=Ei(e,t),e.index=0,e.sibling=null,e}function a(t,n,r){return t.index=r,e?(r=t.alternate,r===null?(t.flags|=0x8000002,n):(r=r.index,r<n?(t.flags|=2,n):r)):(t.flags|=1048576,n)}function s(t){return e&&t.alternate===null&&(t.flags|=0x8000002),t}function c(e,t,n,r){return t===null||t.tag!==6?(t=Ai(n,e.mode,r),t.return=e,t):(t=i(t,n),t.return=e,t)}function l(e,t,n,r){var a=n.type;return a===j?(e=d(e,t,n.props.children,r,n.key),Qa(e,n),e):t!==null&&(t.elementType===a||typeof a==`object`&&a&&a.$$typeof===L&&Ka(a)===t.type)?(t=i(t,n.props),Qa(t,n),t.return=e,t):(t=Oi(n.type,n.key,n.props,null,e.mode,r),Qa(t,n),t.return=e,t)}function u(e,t,n,r){return t===null||t.tag!==4||t.stateNode.containerInfo!==n.containerInfo||t.stateNode.implementation!==n.implementation?(t=Mi(n,e.mode,r),t.return=e,t):(t=i(t,n.children||[]),t.return=e,t)}function d(e,t,n,r,a){return t===null||t.tag!==7?(t=ki(n,e.mode,r,a),t.return=e,t):(t=i(t,n),t.return=e,t)}function f(e,t,n){if(typeof t==`string`&&t!==``||typeof t==`number`||typeof t==`bigint`)return t=Ai(``+t,e.mode,n),t.return=e,t;if(typeof t==`object`&&t){switch(t.$$typeof){case k:return n=Oi(t.type,t.key,t.props,null,e.mode,n),Qa(n,t),n.return=e,n;case A:return t=Mi(t,e.mode,n),t.return=e,t;case L:return t=Ka(t),f(e,t,n)}if(le(t)||B(t))return t=ki(t,e.mode,n,null),t.return=e,t;if(typeof t.then==`function`)return f(e,Za(t),n);if(t.$$typeof===P)return f(e,va(e,t),n);$a(e,t)}return null}function p(e,t,n,r){var i=t===null?null:t.key;if(typeof n==`string`&&n!==``||typeof n==`number`||typeof n==`bigint`)return i===null?c(e,t,``+n,r):null;if(typeof n==`object`&&n){switch(n.$$typeof){case k:return n.key===i?l(e,t,n,r):null;case A:return n.key===i?u(e,t,n,r):null;case L:return n=Ka(n),p(e,t,n,r)}if(le(n)||B(n))return i===null?d(e,t,n,r,null):null;if(typeof n.then==`function`)return p(e,t,Za(n),r);if(n.$$typeof===P)return p(e,t,va(e,n),r);$a(e,n)}return null}function m(e,t,n,r,i){if(typeof r==`string`&&r!==``||typeof r==`number`||typeof r==`bigint`)return e=e.get(n)||null,c(t,e,``+r,i);if(typeof r==`object`&&r){switch(r.$$typeof){case k:return e=e.get(r.key===null?n:r.key)||null,l(t,e,r,i);case A:return e=e.get(r.key===null?n:r.key)||null,u(t,e,r,i);case L:return r=Ka(r),m(e,t,n,r,i)}if(le(r)||B(r))return e=e.get(n)||null,d(t,e,r,i,null);if(typeof r.then==`function`)return m(e,t,n,Za(r),i);if(r.$$typeof===P)return m(e,t,n,va(t,r),i);$a(t,r)}return null}function h(i,o,s,c){for(var l=null,u=null,d=o,h=o=0,g=null;d!==null&&h<s.length;h++){d.index>h?(g=d,d=null):g=d.sibling;var _=p(i,d,s[h],c);if(_===null){d===null&&(d=g);break}e&&d&&_.alternate===null&&t(i,d),o=a(_,o,h),u===null?l=_:u.sibling=_,u=_,d=g}if(h===s.length)return n(i,d),Xi&&Wi(i,h),l;if(d===null){for(;h<s.length;h++)d=f(i,s[h],c),d!==null&&(o=a(d,o,h),u===null?l=d:u.sibling=d,u=d);return Xi&&Wi(i,h),l}for(d=r(d);h<s.length;h++)g=m(d,i,h,s[h],c),g!==null&&(e&&(_=g.alternate,_!==null&&d.delete(_.key===null?h:_.key)),o=a(g,o,h),u===null?l=g:u.sibling=g,u=g);return e&&d.forEach(function(e){return t(i,e)}),Xi&&Wi(i,h),l}function g(i,s,c,l){if(c==null)throw Error(o(151));for(var u=null,d=null,h=s,g=s=0,_=null,v=c.next();h!==null&&!v.done;g++,v=c.next()){h.index>g?(_=h,h=null):_=h.sibling;var y=p(i,h,v.value,l);if(y===null){h===null&&(h=_);break}e&&h&&y.alternate===null&&t(i,h),s=a(y,s,g),d===null?u=y:d.sibling=y,d=y,h=_}if(v.done)return n(i,h),Xi&&Wi(i,g),u;if(h===null){for(;!v.done;g++,v=c.next())v=f(i,v.value,l),v!==null&&(s=a(v,s,g),d===null?u=v:d.sibling=v,d=v);return Xi&&Wi(i,g),u}for(h=r(h);!v.done;g++,v=c.next())v=m(h,i,g,v.value,l),v!==null&&(e&&(_=v.alternate,_!==null&&h.delete(_.key===null?g:_.key)),s=a(v,s,g),d===null?u=v:d.sibling=v,d=v);return e&&h.forEach(function(e){return t(i,e)}),Xi&&Wi(i,g),u}function _(e,r,a,c){if(typeof a==`object`&&a&&a.type===j&&a.key===null&&a.props.ref===void 0&&(a=a.props.children),typeof a==`object`&&a){switch(a.$$typeof){case k:e:{for(var l=a.key;r!==null;){if(r.key===l){if(l=a.type,l===j){if(r.tag===7){n(e,r.sibling),c=i(r,a.props.children),Qa(c,a),c.return=e,e=c;break e}}else if(r.elementType===l||typeof l==`object`&&l&&l.$$typeof===L&&Ka(l)===r.type){n(e,r.sibling),c=i(r,a.props),Qa(c,a),c.return=e,e=c;break e}n(e,r);break}t(e,r),r=r.sibling}a.type===j?(c=ki(a.props.children,e.mode,c,a.key),Qa(c,a),c.return=e,e=c):(c=Oi(a.type,a.key,a.props,null,e.mode,c),Qa(c,a),c.return=e,e=c)}return s(e);case A:e:{for(l=a.key;r!==null;){if(r.key===l){if(r.tag===4&&r.stateNode.containerInfo===a.containerInfo&&r.stateNode.implementation===a.implementation){n(e,r.sibling),c=i(r,a.children||[]),c.return=e,e=c;break e}n(e,r);break}t(e,r),r=r.sibling}c=Mi(a,e.mode,c),c.return=e,e=c}return s(e);case L:return a=Ka(a),_(e,r,a,c)}if(le(a))return h(e,r,a,c);if(B(a)){if(l=B(a),typeof l!=`function`)throw Error(o(150));return a=l.call(a),g(e,r,a,c)}if(typeof a.then==`function`)return _(e,r,Za(a),c);if(a.$$typeof===P)return _(e,r,va(e,a),c);$a(e,a)}return typeof a==`string`&&a!==``||typeof a==`number`||typeof a==`bigint`?(a=``+a,r!==null&&r.tag===6?(n(e,r.sibling),c=i(r,a),c.return=e,e=c):(n(e,r),c=Ai(a,e.mode,c),c.return=e,e=c),s(e)):n(e,r)}return function(e,t,n,r){try{Xa=0;var i=_(e,t,n,r);return X=null,i}catch(t){if(t===Va||t===Ha)throw t;var a=wi(29,t,null,e.mode);return a.lanes=r,a.return=e,a}}}var to=eo(!0),no=eo(!1),Z=!1;function ro(e){e.updateQueue={baseState:e.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function io(e,t){e=e.updateQueue,t.updateQueue===e&&(t.updateQueue={baseState:e.baseState,firstBaseUpdate:e.firstBaseUpdate,lastBaseUpdate:e.lastBaseUpdate,shared:e.shared,callbacks:null})}function ao(e){return{lane:e,tag:0,payload:null,callback:null,next:null}}function oo(e,t,n){var r=e.updateQueue;if(r===null)return null;if(r=r.shared,Ju&2){var i=r.pending;return i===null?t.next=t:(t.next=i.next,i.next=t),r.pending=t,t=xi(e),bi(e,null,n),t}return _i(e,r,t,n),xi(e)}function so(e,t,n){if(t=t.updateQueue,t!==null&&(t=t.shared,n&4194048)){var r=t.lanes;r&=e.pendingLanes,n|=r,t.lanes=n,lt(e,n)}}function co(e,t){var n=e.updateQueue,r=e.alternate;if(r!==null&&(r=r.updateQueue,n===r)){var i=null,a=null;if(n=n.firstBaseUpdate,n!==null){do{var o={lane:n.lane,tag:n.tag,payload:n.payload,callback:null,next:null};a===null?i=a=o:a=a.next=o,n=n.next}while(n!==null);a===null?i=a=t:a=a.next=t}else i=a=t;n={baseState:r.baseState,firstBaseUpdate:i,lastBaseUpdate:a,shared:r.shared,callbacks:r.callbacks},e.updateQueue=n}else e=n.lastBaseUpdate,e===null?n.firstBaseUpdate=t:e.next=t,n.lastBaseUpdate=t}var lo=!1;function uo(){if(lo){var e=Ma;if(e!==null)throw e}}function fo(e,t,n,r){lo=!1;var i=e.updateQueue;Z=!1;var a=i.firstBaseUpdate,o=i.lastBaseUpdate,s=i.shared.pending;if(s!==null){i.shared.pending=null;var c=s,l=c.next;c.next=null,o===null?a=l:o.next=l,o=c;var u=e.alternate;u!==null&&(u=u.updateQueue,s=u.lastBaseUpdate,s!==o&&(s===null?u.firstBaseUpdate=l:s.next=l,u.lastBaseUpdate=c))}if(a!==null){var d=i.baseState;o=0,u=l=c=null,s=a;do{var f=s.lane&-536870913,p=f!==s.lane;if(p?(Zu&f)===f:(r&f)===f){f!==0&&f===ja&&(lo=!0),u!==null&&(u=u.next={lane:0,tag:s.tag,payload:s.payload,callback:null,next:null});e:{var m=e,h=s;f=t;var g=n;switch(h.tag){case 1:if(m=h.payload,typeof m==`function`){d=m.call(g,d,f);break e}d=m;break e;case 3:m.flags=m.flags&-65537|128;case 0:if(m=h.payload,f=typeof m==`function`?m.call(g,d,f):m,f==null)break e;d=D({},d,f);break e;case 2:Z=!0}}f=s.callback,f!==null&&(e.flags|=64,p&&(e.flags|=8192),p=i.callbacks,p===null?i.callbacks=[f]:p.push(f))}else p={lane:f,tag:s.tag,payload:s.payload,callback:s.callback,next:null},u===null?(l=u=p,c=d):u=u.next=p,o|=f;if(s=s.next,s===null){if(s=i.shared.pending,s===null)break;p=s,s=p.next,p.next=null,i.lastBaseUpdate=p,i.shared.pending=null}}while(1);u===null&&(c=d),i.baseState=c,i.firstBaseUpdate=l,i.lastBaseUpdate=u,a===null&&(i.shared.lanes=0),ad|=o,e.lanes=o,e.memoizedState=d}}function po(e,t){if(typeof e!=`function`)throw Error(o(191,e));e.call(t)}function mo(e,t){var n=e.callbacks;if(n!==null)for(e.callbacks=null,e=0;e<n.length;e++)po(n[e],t)}var ho=U(null),go=U(0);function _o(e,t){e=rd,me(go,e),me(ho,t),rd=e|t.baseLanes}function vo(){me(go,rd),me(ho,ho.current)}function yo(){rd=go.current,pe(ho),pe(go)}var bo=U(null),xo=null;function So(e){var t=e.alternate;me(Do,Do.current&1),me(bo,e),xo===null&&(t===null||ho.current!==null||t.memoizedState!==null)&&(xo=e)}function Co(e){me(Do,Do.current),me(bo,e),xo===null&&(xo=e)}function wo(e){e.tag===22?(me(Do,Do.current),me(bo,e),xo===null&&(xo=e)):To()}function To(){me(Do,Do.current),me(bo,bo.current)}function Eo(e){pe(bo),xo===e&&(xo=null),pe(Do)}var Do=U(0);function Oo(e,t){me(bo,bo.current),me(Do,t)}function ko(e){pe(Do),pe(bo),xo===e&&(xo=null)}function Ao(e){for(var t=e;t!==null;){if(t.tag===13){var n=t.memoizedState;if(n!==null&&(n=n.dehydrated,n===null||sm(n)||cm(n)))return t}else if(t.tag===19&&t.memoizedProps.revealOrder!==`independent`){if(t.flags&128)return t}else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return null;t=t.return}t.sibling.return=t.return,t=t.sibling}return null}var jo=0,Mo=null,No=null,Po=null,Fo=!1,Io=!1,Lo=!1,Ro=0,zo=0,Bo=null,Vo=0;function Ho(){throw Error(o(321))}function Uo(e,t){if(t===null)return!1;for(var n=0;n<t.length&&n<e.length;n++)if(!Nr(e[n],t[n]))return!1;return!0}function Wo(e,t,n,r,i,a){return jo=a,Mo=t,t.memoizedState=null,t.updateQueue=null,t.lanes=0,V.H=e===null||e.memoizedState===null?sc:cc,Lo=!1,a=n(r,i),Lo=!1,Io&&(a=Ko(t,n,r,i)),Go(e),a}function Go(e){V.H=oc;var t=No!==null&&No.next!==null;if(jo=0,Po=No=Mo=null,Fo=!1,zo=0,Bo=null,t)throw Error(o(300));e===null||Tc||(e=e.dependencies,e!==null&&ha(e)&&(Tc=!0))}function Ko(e,t,n,r){Mo=e;var i=0;do{if(Io&&(Bo=null),zo=0,Io=!1,25<=i)throw Error(o(301));if(i+=1,Po=No=null,e.updateQueue!=null){var a=e.updateQueue;a.lastEffect=null,a.events=null,a.stores=null,a.memoCache!=null&&(a.memoCache.index=0)}V.H=lc,a=t(n,r)}while(Io);return a}function qo(){var e=V.H,t=e.useState()[0];return t=typeof t.then==`function`?es(t):t,e=e.useState()[0],(No===null?null:No.memoizedState)!==e&&(Mo.flags|=1024),t}function Jo(){var e=Ro!==0;return Ro=0,e}function Yo(e,t,n){t.updateQueue=e.updateQueue,t.flags&=-2053,e.lanes&=~n}function Xo(e){if(Fo){for(e=e.memoizedState;e!==null;){var t=e.queue;t!==null&&(t.pending=null),e=e.next}Fo=!1}jo=0,Po=No=Mo=null,Io=!1,zo=Ro=0,Bo=null}function Zo(){var e={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return Po===null?Mo.memoizedState=Po=e:Po=Po.next=e,Po}function Qo(){if(No===null){var e=Mo.alternate;e=e===null?null:e.memoizedState}else e=No.next;var t=Po===null?Mo.memoizedState:Po.next;if(t!==null)Po=t,No=e;else{if(e===null)throw Mo.alternate===null?Error(o(467)):Error(o(310));No=e,e={memoizedState:No.memoizedState,baseState:No.baseState,baseQueue:No.baseQueue,queue:No.queue,next:null},Po===null?Mo.memoizedState=Po=e:Po=Po.next=e}return Po}function $o(){return{lastEffect:null,events:null,stores:null,memoCache:null}}function es(e){var t=zo;return zo+=1,Bo===null&&(Bo=[]),e=Ga(Bo,e,t),t=Mo,(Po===null?t.memoizedState:Po.next)===null&&(t=t.alternate,V.H=t===null||t.memoizedState===null?sc:cc),e}function ts(e){if(typeof e==`object`&&e){if(typeof e.then==`function`)return es(e);if(e.$$typeof===oe)return;if(e.$$typeof===P)return _a(e)}throw Error(o(438,String(e)))}function ns(e){var t=null,n=Mo.updateQueue;if(n!==null&&(t=n.memoCache),t==null){var r=Mo.alternate;r!==null&&(r=r.updateQueue,r!==null&&(r=r.memoCache,r!=null&&(t={data:r.data.map(function(e){return e.slice()}),index:0})))}if(t??={data:[],index:0},n===null&&(n=$o(),Mo.updateQueue=n),n.memoCache=t,n=t.data[t.index],n===void 0)for(n=t.data[t.index]=Array(e),r=0;r<e;r++)n[r]=R;return t.index++,n}function rs(e,t){return typeof t==`function`?t(e):t}function is(e){return as(Qo(),No,e)}function as(e,t,n){var r=e.queue;if(r===null)throw Error(o(311));r.lastRenderedReducer=n;var i=e.baseQueue,a=r.pending;if(a!==null){if(i!==null){var s=i.next;i.next=a.next,a.next=s}t.baseQueue=i=a,r.pending=null}if(a=e.baseState,i===null)e.memoizedState=a;else{t=i.next;var c=s=null,l=null,u=t,d=!1;do{var f=u.lane&-536870913;if(f===u.lane?(jo&f)===f:(Zu&f)===f){var p=u.revertLane;if(p===0)l!==null&&(l=l.next={lane:0,revertLane:0,gesture:null,action:u.action,hasEagerState:u.hasEagerState,eagerState:u.eagerState,next:null}),f===ja&&(d=!0);else if((jo&p)===p){u=u.next,p===ja&&(d=!0);continue}else f={lane:0,revertLane:u.revertLane,gesture:null,action:u.action,hasEagerState:u.hasEagerState,eagerState:u.eagerState,next:null},l===null?(c=l=f,s=a):l=l.next=f,Mo.lanes|=p,ad|=p;f=u.action,Lo&&n(a,f),a=u.hasEagerState?u.eagerState:n(a,f)}else p={lane:f,revertLane:u.revertLane,gesture:u.gesture,action:u.action,hasEagerState:u.hasEagerState,eagerState:u.eagerState,next:null},l===null?(c=l=p,s=a):l=l.next=p,Mo.lanes|=f,ad|=f;u=u.next}while(u!==null&&u!==t);if(l===null?s=a:l.next=c,!Nr(a,e.memoizedState)&&(Tc=!0,d&&(n=Ma,n!==null)))throw n;e.memoizedState=a,e.baseState=s,e.baseQueue=l,r.lastRenderedState=a}return i===null&&(r.lanes=0),[e.memoizedState,r.dispatch]}function os(e){var t=Qo(),n=t.queue;if(n===null)throw Error(o(311));n.lastRenderedReducer=e;var r=n.dispatch,i=n.pending,a=t.memoizedState;if(i!==null){n.pending=null;var s=i=i.next;do a=e(a,s.action),s=s.next;while(s!==i);Nr(a,t.memoizedState)||(Tc=!0),t.memoizedState=a,t.baseQueue===null&&(t.baseState=a),n.lastRenderedState=a}return[a,r]}function ss(e,t,n){var r=Mo,i=Qo(),a=Xi;if(a){if(n===void 0)throw Error(o(407));n=n()}else n=t();var s=!Nr((No||i).memoizedState,n);if(s&&(i.memoizedState=n,Tc=!0),i=i.queue,Ms(us.bind(null,r,i,e),[e]),e=i.getSnapshot!==t||s||Po!==null&&!!(Po.memoizedState.tag&1),Ds(e?9:8,{destroy:void 0},ls.bind(null,r,i,n,t),null),e){if(r.flags|=2048,Yu===null)throw Error(o(349));a||jo&127||cs(r,t,n)}return n}function cs(e,t,n){e.flags|=16384,e={getSnapshot:t,value:n},t=Mo.updateQueue,t===null?(t=$o(),Mo.updateQueue=t,t.stores=[e]):(n=t.stores,n===null?t.stores=[e]:n.push(e))}function ls(e,t,n,r){t.value=n,t.getSnapshot=r,ds(t)&&fs(e)}function us(e,t,n){return n(function(){ds(t)&&fs(e)})}function ds(e){var t=e.getSnapshot;e=e.value;try{var n=t();return!Nr(e,n)}catch{return!0}}function fs(e){var t=yi(e,2);t!==null&&Nd(t,e,2)}function ps(e){var t=Zo();if(typeof e==`function`){var n=e;if(e=n(),Lo){Ge(!0);try{n()}finally{Ge(!1)}}}return t.memoizedState=t.baseState=e,t.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:rs,lastRenderedState:e},t}function ms(e,t,n,r){return e.baseState=n,as(e,No,typeof r==`function`?r:rs)}function hs(e,t,n,r,i){if(rc(e))throw Error(o(485));if(e=t.action,e!==null){var a={payload:i,action:e,next:null,isTransition:!0,status:`pending`,value:null,reason:null,listeners:[],then:function(e){a.listeners.push(e)}};V.T===null?a.isTransition=!1:n(!0),r(a),n=t.pending,n===null?(a.next=t.pending=a,gs(t,a)):(a.next=n.next,t.pending=n.next=a)}}function gs(e,t){var n=t.action,r=t.payload,i=e.state;if(t.isTransition){var a=V.T,o={};o.types=a===null?null:a.types,V.T=o;try{var s=n(i,r),c=V.S;c!==null&&c(o,s),_s(e,t,s)}catch(n){ys(e,t,n)}finally{a!==null&&o.types!==null&&(a.types=o.types),V.T=a}}else try{a=n(i,r),_s(e,t,a)}catch(n){ys(e,t,n)}}function _s(e,t,n){typeof n==`object`&&n&&typeof n.then==`function`?n.then(function(n){vs(e,t,n)},function(n){return ys(e,t,n)}):vs(e,t,n)}function vs(e,t,n){t.status=`fulfilled`,t.value=n,bs(t),e.state=n,t=e.pending,t!==null&&(n=t.next,n===t?e.pending=null:(n=n.next,t.next=n,gs(e,n)))}function ys(e,t,n){var r=e.pending;if(e.pending=null,r!==null){r=r.next;do t.status=`rejected`,t.reason=n,bs(t),t=t.next;while(t!==r)}e.action=null}function bs(e){e=e.listeners;for(var t=0;t<e.length;t++)(0,e[t])()}function xs(e,t){return t}function Ss(e,t){if(Xi){var n=Yu.formState;if(n!==null){e:{var r=Mo;if(Xi){if(Yi){t:{for(var i=Yi,a=Qi;i.nodeType!==8;)if(!a||(i=um(i.nextSibling),i===null)){i=null;break t}a=i.data,i=a===`F!`||a===`F`?i:null}if(i){Yi=um(i.nextSibling),r=i.data===`F!`;break e}}ea(r)}r=!1}r&&(t=n[0])}}return n=Zo(),n.memoizedState=n.baseState=t,r={pending:null,lanes:0,dispatch:null,lastRenderedReducer:xs,lastRenderedState:t},n.queue=r,n=ec.bind(null,Mo,r),r.dispatch=n,r=ps(!1),a=nc.bind(null,Mo,!1,r.queue),r=Zo(),i={state:t,dispatch:null,action:e,pending:null},r.queue=i,n=hs.bind(null,Mo,i,a,n),i.dispatch=n,r.memoizedState=e,[t,n,!1]}function Cs(e){return ws(Qo(),No,e)}function ws(e,t,n){if(t=as(e,t,xs)[0],e=is(rs)[0],typeof t==`object`&&t&&typeof t.then==`function`)try{var r=es(t)}catch(e){throw e===Va?Ha:e}else r=t;t=Qo();var i=t.queue,a=i.dispatch;return n!==t.memoizedState&&(Mo.flags|=2048,Ds(9,{destroy:void 0},Ts.bind(null,i,n),null)),[r,a,e]}function Ts(e,t){e.action=t}function Es(e){var t=Qo(),n=No;if(n!==null)return ws(t,n,e);Qo(),t=t.memoizedState,n=Qo();var r=n.queue.dispatch;return n.memoizedState=e,[t,r,!1]}function Ds(e,t,n,r){return e={tag:e,create:n,deps:r,inst:t,next:null},t=Mo.updateQueue,t===null&&(t=$o(),Mo.updateQueue=t),n=t.lastEffect,n===null?t.lastEffect=e.next=e:(r=n.next,n.next=e,e.next=r,t.lastEffect=e),e}function Os(){return Qo().memoizedState}function ks(e,t,n,r){var i=Zo();Mo.flags|=e,i.memoizedState=Ds(1|t,{destroy:void 0},n,r===void 0?null:r)}function As(e,t,n,r){var i=Qo();r=r===void 0?null:r;var a=i.memoizedState.inst;No!==null&&r!==null&&Uo(r,No.memoizedState.deps)?i.memoizedState=Ds(t,a,n,r):(Mo.flags|=e,i.memoizedState=Ds(1|t,a,n,r))}function js(e,t){ks(8390656,8,e,t)}function Ms(e,t){As(2048,8,e,t)}function Ns(e){Mo.flags|=4;var t=Mo.updateQueue;if(t===null)t=$o(),Mo.updateQueue=t,t.events=[e];else{var n=t.events;n===null?t.events=[e]:n.push(e)}}function Ps(e){var t=Qo().memoizedState;return Ns({ref:t,nextImpl:e}),function(){if(Ju&2)throw Error(o(440));return t.impl.apply(void 0,arguments)}}function Fs(e,t){return As(4,2,e,t)}function Is(e,t){return As(4,4,e,t)}function Ls(e,t){if(typeof t==`function`){e=e();var n=t(e);return function(){typeof n==`function`?n():t(null)}}if(t!=null)return e=e(),t.current=e,function(){t.current=null}}function Rs(e,t,n){n=n==null?null:n.concat([e]),As(4,4,Ls.bind(null,t,e),n)}function zs(){}function Bs(e,t){var n=Qo();t=t===void 0?null:t;var r=n.memoizedState;return t!==null&&Uo(t,r[1])?r[0]:(n.memoizedState=[e,t],e)}function Vs(e,t){var n=Qo();t=t===void 0?null:t;var r=n.memoizedState;if(t!==null&&Uo(t,r[1]))return r[0];if(r=e(),Lo){Ge(!0);try{e()}finally{Ge(!1)}}return n.memoizedState=[r,t],r}function Hs(e,t,n){return n===void 0||jo&0x40000000&&!(Zu&261930)?e.memoizedState=t:(e.memoizedState=n,e=jd(),Mo.lanes|=e,ad|=e,n)}function Us(e,t,n,r){return Nr(n,t)?n:ho.current===null?!(jo&106)||jo&0x40000000&&!(Zu&261930)?(Tc=!0,e.memoizedState=n):(e=jd(),Mo.lanes|=e,ad|=e,t):(e=Hs(e,n,r),Nr(e,t)||(Tc=!0),e)}function Ws(e,t,n,r,i){var a=H.p;H.p=a!==0&&8>a?a:8;var o=V.T,s={};s.types=o===null?null:o.types,V.T=s,nc(e,!1,t,n);try{var c=i(),l=V.S;l!==null&&l(s,c),typeof c==`object`&&c&&typeof c.then==`function`?tc(e,t,Fa(c,r),Ad(e)):tc(e,t,r,Ad(e))}catch(n){tc(e,t,{then:function(){},status:`rejected`,reason:n},Ad())}finally{H.p=a,o!==null&&s.types!==null&&(o.types=s.types),V.T=o}}function Gs(){}function Ks(e,t,n,r){if(e.tag!==5)throw Error(o(476));Ws(e,qs(e).queue,t,ue,n===null?Gs:function(){return Js(e),n(r)})}function qs(e){var t=e.memoizedState;if(t!==null)return t;t={memoizedState:ue,baseState:ue,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:rs,lastRenderedState:ue},next:null};var n={};return t.next={memoizedState:n,baseState:n,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:rs,lastRenderedState:n},next:null},e.memoizedState=t,e=e.alternate,e!==null&&(e.memoizedState=t),t}function Js(e){var t=qs(e);t.next===null&&(t=e.alternate.memoizedState),tc(e,t.next.queue,{},Ad())}function Ys(){return _a(ch)}function Xs(){return Qo().memoizedState}function Zs(){return Qo().memoizedState}function Qs(e){for(var t=e.return;t!==null;){switch(t.tag){case 24:case 3:var n=Ad();e=ao(n);var r=oo(t,e,n);r!==null&&(Nd(r,t,n),so(r,t,n)),t={cache:wa()},e.payload=t;return}t=t.return}}function $s(e,t,n){var r=Ad();n={lane:r,revertLane:0,gesture:null,action:n,hasEagerState:!1,eagerState:null,next:null},rc(e)?ic(t,n):(n=vi(e,t,n,r),n!==null&&(Nd(n,e,r),ac(n,t,r)))}function ec(e,t,n){tc(e,t,n,Ad())}function tc(e,t,n,r){var i={lane:r,revertLane:0,gesture:null,action:n,hasEagerState:!1,eagerState:null,next:null};if(rc(e))ic(t,i);else{var a=e.alternate;if(e.lanes===0&&(a===null||a.lanes===0)&&(a=t.lastRenderedReducer,a!==null))try{var o=t.lastRenderedState,s=a(o,n);if(i.hasEagerState=!0,i.eagerState=s,Nr(s,o))return _i(e,t,i,0),Yu===null&&gi(),!1}catch{}if(n=vi(e,t,i,r),n!==null)return Nd(n,e,r),ac(n,t,r),!0}return!1}function nc(e,t,n,r){if(r={lane:2,revertLane:Pf(),gesture:null,action:r,hasEagerState:!1,eagerState:null,next:null},rc(e)){if(t)throw Error(o(479))}else t=vi(e,n,r,2),t!==null&&Nd(t,e,2)}function rc(e){var t=e.alternate;return e===Mo||t!==null&&t===Mo}function ic(e,t){Io=Fo=!0;var n=e.pending;n===null?t.next=t:(t.next=n.next,n.next=t),e.pending=t}function ac(e,t,n){if(n&4194048){var r=t.lanes;r&=e.pendingLanes,n|=r,t.lanes=n,lt(e,n)}}var oc={readContext:_a,use:ts,useCallback:Ho,useContext:Ho,useEffect:Ho,useImperativeHandle:Ho,useLayoutEffect:Ho,useInsertionEffect:Ho,useMemo:Ho,useReducer:Ho,useRef:Ho,useState:Ho,useDebugValue:Ho,useDeferredValue:Ho,useTransition:Ho,useSyncExternalStore:Ho,useId:Ho,useHostTransitionStatus:Ho,useFormState:Ho,useActionState:Ho,useOptimistic:Ho,useMemoCache:Ho,useCacheRefresh:Ho,useEffectEvent:Ho},sc={readContext:_a,use:ts,useCallback:function(e,t){return Zo().memoizedState=[e,t===void 0?null:t],e},useContext:_a,useEffect:js,useImperativeHandle:function(e,t,n){n=n==null?null:n.concat([e]),ks(4194308,4,Ls.bind(null,t,e),n)},useLayoutEffect:function(e,t){return ks(4194308,4,e,t)},useInsertionEffect:function(e,t){ks(4,2,e,t)},useMemo:function(e,t){var n=Zo();t=t===void 0?null:t;var r=e();if(Lo){Ge(!0);try{e()}finally{Ge(!1)}}return n.memoizedState=[r,t],r},useReducer:function(e,t,n){var r=Zo();if(n!==void 0){var i=n(t);if(Lo){Ge(!0);try{n(t)}finally{Ge(!1)}}}else i=t;return r.memoizedState=r.baseState=i,e={pending:null,lanes:0,dispatch:null,lastRenderedReducer:e,lastRenderedState:i},r.queue=e,e=e.dispatch=$s.bind(null,Mo,e),[r.memoizedState,e]},useRef:function(e){var t=Zo();return e={current:e},t.memoizedState=e},useState:function(e){e=ps(e);var t=e.queue,n=ec.bind(null,Mo,t);return t.dispatch=n,[e.memoizedState,n]},useDebugValue:zs,useDeferredValue:function(e,t){return Hs(Zo(),e,t)},useTransition:function(){var e=ps(!1);return e=Ws.bind(null,Mo,e.queue,!0,!1),Zo().memoizedState=e,[!1,e]},useSyncExternalStore:function(e,t,n){var r=Mo,i=Zo();if(Xi){if(n===void 0)throw Error(o(407));n=n()}else{if(n=t(),Yu===null)throw Error(o(349));Zu&127||cs(r,t,n)}i.memoizedState=n;var a={value:n,getSnapshot:t};return i.queue=a,js(us.bind(null,r,a,e),[e]),r.flags|=2048,Ds(9,{destroy:void 0},ls.bind(null,r,a,n,t),null),n},useId:function(){var e=Zo(),t=Yu.identifierPrefix;if(Xi){var n=Ui,r=Hi;n=(r&~(1<<32-Ke(r)-1)).toString(32)+n,t=`_`+t+`R_`+n,n=Ro++,0<n&&(t+=`H`+n.toString(32)),t+=`_`}else n=Vo++,t=`_`+t+`r_`+n.toString(32)+`_`;return e.memoizedState=t},useHostTransitionStatus:Ys,useFormState:Ss,useActionState:Ss,useOptimistic:function(e){var t=Zo();t.memoizedState=t.baseState=e;var n={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return t.queue=n,t=nc.bind(null,Mo,!0,n),n.dispatch=t,[e,t]},useMemoCache:ns,useCacheRefresh:function(){return Zo().memoizedState=Qs.bind(null,Mo)},useEffectEvent:function(e){var t=Zo(),n={impl:e};return t.memoizedState=n,function(){if(Ju&2)throw Error(o(440));return n.impl.apply(void 0,arguments)}}},cc={readContext:_a,use:ts,useCallback:Bs,useContext:_a,useEffect:Ms,useImperativeHandle:Rs,useInsertionEffect:Fs,useLayoutEffect:Is,useMemo:Vs,useReducer:is,useRef:Os,useState:function(){return is(rs)},useDebugValue:zs,useDeferredValue:function(e,t){return Us(Qo(),No.memoizedState,e,t)},useTransition:function(){var e=is(rs)[0],t=Qo().memoizedState;return[typeof e==`boolean`?e:es(e),t]},useSyncExternalStore:ss,useId:Xs,useHostTransitionStatus:Ys,useFormState:Cs,useActionState:Cs,useOptimistic:function(e,t){return ms(Qo(),No,e,t)},useMemoCache:ns,useCacheRefresh:Zs,useEffectEvent:Ps},lc={readContext:_a,use:ts,useCallback:Bs,useContext:_a,useEffect:Ms,useImperativeHandle:Rs,useInsertionEffect:Fs,useLayoutEffect:Is,useMemo:Vs,useReducer:os,useRef:Os,useState:function(){return os(rs)},useDebugValue:zs,useDeferredValue:function(e,t){var n=Qo();return No===null?Hs(n,e,t):Us(n,No.memoizedState,e,t)},useTransition:function(){var e=os(rs)[0],t=Qo().memoizedState;return[typeof e==`boolean`?e:es(e),t]},useSyncExternalStore:ss,useId:Xs,useHostTransitionStatus:Ys,useFormState:Es,useActionState:Es,useOptimistic:function(e,t){var n=Qo();return No===null?(n.baseState=e,[e,n.queue.dispatch]):ms(n,No,e,t)},useMemoCache:ns,useCacheRefresh:Zs,useEffectEvent:Ps};function uc(e,t,n,r){t=e.memoizedState,n=n(r,t),n=n==null?t:D({},t,n),e.memoizedState=n,e.lanes===0&&(e.updateQueue.baseState=n)}var dc={enqueueSetState:function(e,t,n){e=e._reactInternals;var r=Ad(),i=ao(r);i.payload=t,n!=null&&(i.callback=n),t=oo(e,i,r),t!==null&&(Nd(t,e,r),so(t,e,r))},enqueueReplaceState:function(e,t,n){e=e._reactInternals;var r=Ad(),i=ao(r);i.tag=1,i.payload=t,n!=null&&(i.callback=n),t=oo(e,i,r),t!==null&&(Nd(t,e,r),so(t,e,r))},enqueueForceUpdate:function(e,t){e=e._reactInternals;var n=Ad(),r=ao(n);r.tag=2,t!=null&&(r.callback=t),t=oo(e,r,n),t!==null&&(Nd(t,e,n),so(t,e,n))}};function fc(e,t,n,r,i,a,o){return e=e.stateNode,typeof e.shouldComponentUpdate==`function`?e.shouldComponentUpdate(r,a,o):t.prototype&&t.prototype.isPureReactComponent?!Pr(n,r)||!Pr(i,a):!0}function pc(e,t,n,r){e=t.state,typeof t.componentWillReceiveProps==`function`&&t.componentWillReceiveProps(n,r),typeof t.UNSAFE_componentWillReceiveProps==`function`&&t.UNSAFE_componentWillReceiveProps(n,r),t.state!==e&&dc.enqueueReplaceState(t,t.state,null)}function mc(e,t){var n=t;if(`ref`in t)for(var r in n={},t)r!==`ref`&&(n[r]=t[r]);if(e=e.defaultProps)for(var i in n===t&&(n=D({},n)),e)n[i]===void 0&&(n[i]=e[i]);return n}function hc(e){fi(e)}function gc(e){console.error(e)}function _c(e){fi(e)}function vc(e,t){try{(0,e.onUncaughtError)(t.value,{componentStack:t.stack})}catch(e){setTimeout(function(){throw e})}}function yc(e,t,n){try{(0,e.onCaughtError)(n.value,{componentStack:n.stack,errorBoundary:t.tag===1?t.stateNode:null})}catch(e){setTimeout(function(){throw e})}}function bc(e,t,n){return n=ao(n),n.tag=3,n.payload={element:null},n.callback=function(){vc(e,t)},n}function xc(e){return e=ao(e),e.tag=3,e}function Sc(e,t,n,r){var i=n.type.getDerivedStateFromError;if(typeof i==`function`){var a=r.value;e.payload=function(){return i(a)},e.callback=function(){yc(t,n,r)}}var o=n.stateNode;o!==null&&typeof o.componentDidCatch==`function`&&(e.callback=function(){yc(t,n,r),typeof i!=`function`&&(_d===null?_d=new Set([this]):_d.add(this));var e=r.stack;this.componentDidCatch(r.value,{componentStack:e===null?``:e})})}function Cc(e,t,n,r,i){if(n.flags|=32768,typeof r==`object`&&r&&typeof r.then==`function`){if(t=n.alternate,t!==null&&ma(t,n,i,!0),n=bo.current,n!==null){switch(n.tag){case 31:case 13:case 19:return xo===null?Gd():n.alternate===null&&id===0&&(id=3),n.flags&=-257,n.flags|=65536,n.lanes=i,r===Ua?n.flags|=16384:(t=n.updateQueue,t===null?n.updateQueue=new Set([r]):t.add(r),mf(e,r,i)),!1;case 22:return n.flags|=65536,r===Ua?n.flags|=16384:(t=n.updateQueue,t===null?(t={transitions:null,markerInstances:null,retryQueue:new Set([r])},n.updateQueue=t):(n=t.retryQueue,n===null?t.retryQueue=new Set([r]):n.add(r)),mf(e,r,i)),!1}throw Error(o(435,n.tag))}return mf(e,r,i),Gd(),!1}if(Xi)return t=bo.current,t===null?(r!==$i&&(t=Error(o(423),{cause:r}),oa(Pi(t,n))),e=e.current.alternate,e.flags|=65536,i&=-i,e.lanes|=i,r=Pi(r,n),i=bc(e.stateNode,r,i),co(e,i),id!==4&&(id=2)):(!(t.flags&65536)&&(t.flags|=256),t.flags|=65536,t.lanes=i,r!==$i&&(e=Error(o(422),{cause:r}),oa(Pi(e,n)))),!1;var a=Error(o(520),{cause:r});if(a=Pi(a,n),ud===null?ud=[a]:ud.push(a),id!==4&&(id=2),t===null)return!0;r=Pi(r,n),n=t;do{switch(n.tag){case 3:return n.flags|=65536,e=i&-i,n.lanes|=e,e=bc(n.stateNode,r,e),co(n,e),!1;case 1:if(t=n.type,a=n.stateNode,!(n.flags&128)&&(typeof t.getDerivedStateFromError==`function`||a!==null&&typeof a.componentDidCatch==`function`&&(_d===null||!_d.has(a))))return n.flags|=65536,i&=-i,n.lanes|=i,i=xc(i),Sc(i,e,n,r),co(n,i),!1;break;case 22:if(n.memoizedState!==null)return n.flags|=65536,!1}n=n.return}while(n!==null);return!1}var wc=Error(o(461)),Tc=!1;function Ec(e,t,n,r){t.child=e===null?no(t,null,n,r):to(t,e.child,n,r)}function Dc(e,t,n,r,i){n=n.render;var a=t.ref;if(`ref`in r){var o={};for(var s in r)s!==`ref`&&(o[s]=r[s])}else o=r;return ga(t),r=Wo(e,t,n,o,a,i),s=Jo(),e!==null&&!Tc?(Yo(e,t,i),tl(e,t,i)):(Xi&&s&&Ki(t),t.flags|=1,Ec(e,t,r,i),t.child)}function Oc(e,t,n,r,i){if(e===null){var a=n.type;return typeof a==`function`&&!Ti(a)&&a.defaultProps===void 0&&n.compare===null?(t.tag=15,t.type=a,kc(e,t,a,r,i)):(e=Oi(n.type,null,r,t,t.mode,i),e.ref=t.ref,e.return=t,t.child=e)}if(a=e.child,!nl(e,i)){var o=a.memoizedProps;if(n=n.compare,n=n===null?Pr:n,n(o,r)&&e.ref===t.ref)return tl(e,t,i)}return t.flags|=1,e=Ei(a,r),e.ref=t.ref,e.return=t,t.child=e}function kc(e,t,n,r,i){if(e!==null){var a=e.memoizedProps;if(Pr(a,r)&&e.ref===t.ref){if(Tc=!1,t.pendingProps=r=a,nl(e,i))e.flags&131072&&(Tc=!0);else return t.lanes=e.lanes,tl(e,t,i)}}return Lc(e,t,n,r,i)}function Ac(e,t,n,r){var i=r.children,a=e===null?null:e.memoizedState;if(e===null&&t.stateNode===null&&(t.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),r.mode===`hidden`){if(t.flags&128){if(a=a===null?n:a.baseLanes|n,e!==null){for(r=t.child=e.child,i=0;r!==null;)i=i|r.lanes|r.childLanes,r=r.sibling;r=i&~a}else r=0,t.child=null;return Mc(e,t,a,n,r)}if(n&536870912)t.memoizedState={baseLanes:0,cachePool:null},e!==null&&za(t,a===null?null:a.cachePool),a===null?vo():_o(t,a),wo(t);else return r=t.lanes=536870912,Mc(e,t,a===null?n:a.baseLanes|n,n,r)}else a===null?(e!==null&&za(t,null),vo(),To()):(za(t,a.cachePool),_o(t,a),To(),t.memoizedState=null);return Ec(e,t,i,n),t.child}function jc(e,t){return e!==null&&e.tag===22||t.stateNode!==null||(t.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),t.sibling}function Mc(e,t,n,r,i){var a=Ra();return a=a===null?null:{parent:Ca._currentValue,pool:a},t.memoizedState={baseLanes:n,cachePool:a},e!==null&&za(t,null),vo(),wo(t),e!==null&&ma(e,t,r,!0),t.childLanes=i,null}function Nc(e,t){return t=Kc({mode:t.mode,children:t.children},e.mode),t.ref=e.ref,e.child=t,t.return=e,t}function Pc(e,t,n){return to(t,e.child,null,n),e=Nc(t,t.pendingProps),e.flags|=2,Eo(t),t.memoizedState=null,e}function Fc(e,t,n){var r=t.pendingProps,i=!!(t.flags&128);if(t.flags&=-129,e===null){if(Xi){if(r.mode===`hidden`)return e=Nc(t,r),t.lanes=536870912,e.memoizedState={baseLanes:0,cachePool:null},jc(null,e);if(Co(t),(e=Yi)?(e=om(e,Qi),e=e!==null&&e.data===`&`?e:null,e!==null&&(t.memoizedState={dehydrated:e,treeContext:Vi===null?null:{id:Hi,overflow:Ui},retryLane:536870912,hydrationErrors:null},n=ji(e),n.return=t,t.child=n,Ji=t,Yi=null)):e=null,e===null)throw ea(t);return t.lanes=536870912,null}return Nc(t,r)}var a=e.memoizedState;if(a!==null){var s=a.dehydrated;if(Co(t),i){if(t.flags&256)t.flags&=-257,t=Pc(e,t,n);else if(t.memoizedState!==null)t.child=e.child,t.flags|=128,t=null;else throw Error(o(558))}else if(Tc||ma(e,t,n,!1),i=(n&e.childLanes)!==0,Tc||i){if(ho.current===null){if(r=Yu,r!==null&&(s=ut(r,n),s!==0&&s!==a.retryLane))throw a.retryLane=s,yi(e,s),Nd(r,e,s),wc;Gd()}t=Pc(e,t,n)}else e=a.treeContext,Yi=um(s.nextSibling),Ji=t,Xi=!0,Zi=null,Qi=!1,e!==null&&J(t,e),t=Nc(t,r),t.flags|=0x8001000;return t}return e=Ei(e.child,{mode:r.mode,children:r.children}),e.ref=t.ref,t.child=e,e.return=t,e}function Ic(e,t){var n=t.ref;if(n===null)e!==null&&e.ref!==null&&(t.flags|=4194816);else{if(typeof n!=`function`&&typeof n!=`object`)throw Error(o(284));(e===null||e.ref!==n)&&(t.flags|=4194816)}}function Lc(e,t,n,r,i){return ga(t),n=Wo(e,t,n,r,void 0,i),r=Jo(),e!==null&&!Tc?(Yo(e,t,i),tl(e,t,i)):(Xi&&r&&Ki(t),t.flags|=1,Ec(e,t,n,i),t.child)}function Rc(e,t,n,r,i,a){return ga(t),t.updateQueue=null,n=Ko(t,r,n,i),Go(e),r=Jo(),e!==null&&!Tc?(Yo(e,t,a),tl(e,t,a)):(Xi&&r&&Ki(t),t.flags|=1,Ec(e,t,n,a),t.child)}function zc(e,t,n,r,i){if(ga(t),t.stateNode===null){var a=Si,o=n.contextType;typeof o==`object`&&o&&(a=_a(o)),a=new n(r,a),t.memoizedState=a.state!==null&&a.state!==void 0?a.state:null,a.updater=dc,t.stateNode=a,a._reactInternals=t,a=t.stateNode,a.props=r,a.state=t.memoizedState,a.refs={},ro(t),o=n.contextType,a.context=typeof o==`object`&&o?_a(o):Si,a.state=t.memoizedState,o=n.getDerivedStateFromProps,typeof o==`function`&&(uc(t,n,o,r),a.state=t.memoizedState),typeof n.getDerivedStateFromProps==`function`||typeof a.getSnapshotBeforeUpdate==`function`||typeof a.UNSAFE_componentWillMount!=`function`&&typeof a.componentWillMount!=`function`||(o=a.state,typeof a.componentWillMount==`function`&&a.componentWillMount(),typeof a.UNSAFE_componentWillMount==`function`&&a.UNSAFE_componentWillMount(),o!==a.state&&dc.enqueueReplaceState(a,a.state,null),fo(t,r,a,i),uo(),a.state=t.memoizedState),typeof a.componentDidMount==`function`&&(t.flags|=4194308),r=!0}else if(e===null){a=t.stateNode;var s=t.memoizedProps,c=mc(n,s);a.props=c;var l=a.context,u=n.contextType;o=Si,typeof u==`object`&&u&&(o=_a(u));var d=n.getDerivedStateFromProps;u=typeof d==`function`||typeof a.getSnapshotBeforeUpdate==`function`,s=t.pendingProps!==s,u||typeof a.UNSAFE_componentWillReceiveProps!=`function`&&typeof a.componentWillReceiveProps!=`function`||(s||l!==o)&&pc(t,a,r,o),Z=!1;var f=t.memoizedState;a.state=f,fo(t,r,a,i),uo(),l=t.memoizedState,s||f!==l||Z?(typeof d==`function`&&(uc(t,n,d,r),l=t.memoizedState),(c=Z||fc(t,n,c,r,f,l,o))?(u||typeof a.UNSAFE_componentWillMount!=`function`&&typeof a.componentWillMount!=`function`||(typeof a.componentWillMount==`function`&&a.componentWillMount(),typeof a.UNSAFE_componentWillMount==`function`&&a.UNSAFE_componentWillMount()),typeof a.componentDidMount==`function`&&(t.flags|=4194308)):(typeof a.componentDidMount==`function`&&(t.flags|=4194308),t.memoizedProps=r,t.memoizedState=l),a.props=r,a.state=l,a.context=o,r=c):(typeof a.componentDidMount==`function`&&(t.flags|=4194308),r=!1)}else{a=t.stateNode,io(e,t),o=t.memoizedProps,u=mc(n,o),a.props=u,d=t.pendingProps,f=a.context,l=n.contextType,c=Si,typeof l==`object`&&l&&(c=_a(l)),s=n.getDerivedStateFromProps,(l=typeof s==`function`||typeof a.getSnapshotBeforeUpdate==`function`)||typeof a.UNSAFE_componentWillReceiveProps!=`function`&&typeof a.componentWillReceiveProps!=`function`||(o!==d||f!==c)&&pc(t,a,r,c),Z=!1,f=t.memoizedState,a.state=f,fo(t,r,a,i),uo();var p=t.memoizedState;o!==d||f!==p||Z||e!==null&&e.dependencies!==null&&ha(e.dependencies)?(typeof s==`function`&&(uc(t,n,s,r),p=t.memoizedState),(u=Z||fc(t,n,u,r,f,p,c)||e!==null&&e.dependencies!==null&&ha(e.dependencies))?(l||typeof a.UNSAFE_componentWillUpdate!=`function`&&typeof a.componentWillUpdate!=`function`||(typeof a.componentWillUpdate==`function`&&a.componentWillUpdate(r,p,c),typeof a.UNSAFE_componentWillUpdate==`function`&&a.UNSAFE_componentWillUpdate(r,p,c)),typeof a.componentDidUpdate==`function`&&(t.flags|=4),typeof a.getSnapshotBeforeUpdate==`function`&&(t.flags|=1024)):(typeof a.componentDidUpdate!=`function`||o===e.memoizedProps&&f===e.memoizedState||(t.flags|=4),typeof a.getSnapshotBeforeUpdate!=`function`||o===e.memoizedProps&&f===e.memoizedState||(t.flags|=1024),t.memoizedProps=r,t.memoizedState=p),a.props=r,a.state=p,a.context=c,r=u):(typeof a.componentDidUpdate!=`function`||o===e.memoizedProps&&f===e.memoizedState||(t.flags|=4),typeof a.getSnapshotBeforeUpdate!=`function`||o===e.memoizedProps&&f===e.memoizedState||(t.flags|=1024),r=!1)}return a=r,Ic(e,t),r=!!(t.flags&128),a||r?(a=t.stateNode,n=r&&typeof n.getDerivedStateFromError!=`function`?null:a.render(),t.flags|=1,e!==null&&r?(t.child=to(t,e.child,null,i),t.child=to(t,null,n,i)):Ec(e,t,n,i),t.memoizedState=a.state,e=t.child):e=tl(e,t,i),e}function Bc(e,t,n,r){return ia(),t.flags|=256,Ec(e,t,n,r),t.child}var Vc={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null};function Hc(e){return{baseLanes:e,cachePool:Ba()}}function Uc(e,t,n){return e=e===null?0:e.childLanes&~n,t&&(e|=cd),e}function Wc(e,t,n){var r=t.pendingProps,i=!1,a=!!(t.flags&128),o;if((o=a)||(o=e!==null&&e.memoizedState===null?!1:!!(Do.current&2)),o&&(i=!0,t.flags&=-129),o=!!(t.flags&32),t.flags&=-33,e===null){if(Xi){if(i?So(t):To(),(e=Yi)?(e=om(e,Qi),e=e!==null&&e.data!==`&`?e:null,e!==null&&(t.memoizedState={dehydrated:e,treeContext:Vi===null?null:{id:Hi,overflow:Ui},retryLane:536870912,hydrationErrors:null},n=ji(e),n.return=t,t.child=n,Ji=t,Yi=null)):e=null,e===null)throw ea(t);return t.lanes=cm(e)?32:536870912,null}return a=r.children,r=r.fallback,i?(To(),i=t.mode,a=Kc({mode:`hidden`,children:a},i),r=ki(r,i,n,null),a.return=t,r.return=t,a.sibling=r,t.child=a,r=t.child,r.memoizedState=Hc(n),r.childLanes=Uc(e,o,n),t.memoizedState=Vc,jc(null,r)):(So(t),Gc(t,a))}var s=e.memoizedState;if(s!==null){var c=s.dehydrated;if(c!==null)return Jc(e,t,a,o,r,c,s,n)}return i?(To(),i=r.fallback,a=t.mode,s=e.child,c=s.sibling,r=Ei(s,{mode:`hidden`,children:r.children}),r.subtreeFlags=s.subtreeFlags&0x47f00000,c===null?(i=ki(i,a,n,null),i.flags|=2):i=Ei(c,i),i.return=t,r.return=t,r.sibling=i,t.child=r,jc(null,r),r=t.child,i=e.child.memoizedState,i===null?i=Hc(n):(a=i.cachePool,a===null?a=Ba():(s=Ca._currentValue,a=a.parent===s?a:{parent:s,pool:s}),i={baseLanes:i.baseLanes|n,cachePool:a}),r.memoizedState=i,r.childLanes=Uc(e,o,n),t.memoizedState=Vc,jc(e.child,r)):(So(t),n=e.child,e=n.sibling,n=Ei(n,{mode:`visible`,children:r.children}),n.return=t,n.sibling=null,e!==null&&(o=t.deletions,o===null?(t.deletions=[e],t.flags|=16):o.push(e)),t.child=n,t.memoizedState=null,n)}function Gc(e,t){return t=Kc({mode:`visible`,children:t},e.mode),t.return=e,e.child=t}function Kc(e,t){return e=wi(22,e,null,t),e.lanes=0,e}function qc(e,t,n){return to(t,e.child,null,n),e=Gc(t,t.pendingProps.children),e.flags|=2,t.memoizedState=null,e}function Jc(e,t,n,r,i,a,s,c){if(n)return t.flags&256?(So(t),t.flags&=-257,qc(e,t,c)):t.memoizedState===null?(To(),a=i.fallback,s=t.mode,i=Kc({mode:`visible`,children:i.children},s),a=ki(a,s,c,null),a.flags|=2,i.return=t,a.return=t,i.sibling=a,t.child=i,to(t,e.child,null,c),i=t.child,i.memoizedState=Hc(c),i.childLanes=Uc(e,r,c),t.memoizedState=Vc,jc(null,i)):(To(),t.child=e.child,t.flags|=128,null);if(So(t),cm(a)){if(r=a.nextSibling&&a.nextSibling.dataset)var l=r.dgst;return r=l,r!==``&&(i=Error(o(419)),i.stack=``,i.digest=r,oa({value:i,source:null,stack:null})),qc(e,t,c)}if(Tc||ma(e,t,c,!1),r=(c&e.childLanes)!==0,Tc||r){if(ho.current!==null)return qc(e,t,c);if(r=Yu,r!==null&&(i=ut(r,c),i!==0&&i!==s.retryLane))throw s.retryLane=i,yi(e,i),Nd(r,e,i),wc;return sm(a)||Gd(),qc(e,t,c)}return sm(a)?(t.flags|=192,t.child=e.child,null):(e=s.treeContext,Yi=um(a.nextSibling),Ji=t,Xi=!0,Zi=null,Qi=!1,e!==null&&J(t,e),t=Gc(t,i.children),t.flags|=0x8001000,t)}function Yc(e,t,n){e.lanes|=t;var r=e.alternate;r!==null&&(r.lanes|=t),fa(e.return,t,n)}function Xc(e){for(var t=null;e!==null;){var n=e.alternate;n!==null&&Ao(n)===null&&(t=e),e=e.sibling}return t}function Zc(e,t,n,r,i,a){var o=e.memoizedState;o===null?e.memoizedState={isBackwards:t,rendering:null,renderingStartTime:0,last:r,tail:n,tailMode:i,treeForkCount:a}:(o.isBackwards=t,o.rendering=null,o.renderingStartTime=0,o.last=r,o.tail=n,o.tailMode=i,o.treeForkCount=a)}function Qc(e){var t=e.child;for(e.child=null;t!==null;){var n=t.sibling;t.sibling=e.child,e.child=t,t=n}}function $c(e,t,n){var r=t.pendingProps,i=r.revealOrder,a=r.tail;r=r.children;var o=Do.current;if(t.flags&128)return Oo(t,o),null;var s=!!(o&2);if(s?(o=o&1|2,t.flags|=128):o&=1,Oo(t,o),i===`backwards`&&e!==null?(Qc(e),Ec(e,t,r,n),Qc(e)):Ec(e,t,r,n),r=Xi?Ri:0,!s&&e!==null&&e.flags&128)e:for(e=t.child;e!==null;){if(e.tag===13)e.memoizedState!==null&&Yc(e,n,t);else if(e.tag===19)Yc(e,n,t);else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===t)break;for(;e.sibling===null;){if(e.return===null||e.return===t)break e;e=e.return}e.sibling.return=e.return,e=e.sibling}switch(i){case`backwards`:n=Xc(t.child),n===null?(i=t.child,t.child=null):(i=n.sibling,n.sibling=null,Qc(t)),Zc(t,!0,i,null,a,r);break;case`unstable_legacy-backwards`:for(n=null,i=t.child,t.child=null;i!==null;){if(e=i.alternate,e!==null&&Ao(e)===null){t.child=i;break}e=i.sibling,i.sibling=n,n=i,i=e}Zc(t,!0,n,null,a,r);break;case`together`:Zc(t,!1,null,null,void 0,r);break;case`independent`:t.memoizedState=null;break;default:n=Xc(t.child),n===null?(i=t.child,t.child=null):(i=n.sibling,n.sibling=null),Zc(t,!1,i,n,a,r)}return t.child}function el(e,t,n){var r=t.pendingProps;return ua(t,t.type,r.value),Ec(e,t,r.children,n),t.child}function tl(e,t,n){if(e!==null&&(t.dependencies=e.dependencies),ad|=t.lanes,(n&t.childLanes)===0){if(e!==null){if(ma(e,t,n,!1),(n&t.childLanes)===0)return null}else return null}if(e!==null&&t.child!==e.child)throw Error(o(153));if(t.child!==null){for(e=t.child,n=Ei(e,e.pendingProps),t.child=n,n.return=t;e.sibling!==null;)e=e.sibling,n=n.sibling=Ei(e,e.pendingProps),n.return=t;n.sibling=null}return t.child}function nl(e,t){return(e.lanes&t)!==0||(e=e.dependencies,!!(e!==null&&ha(e)))}function rl(e,t,n){switch(t.tag){case 3:ye(t,t.stateNode.containerInfo),ua(t,Ca,e.memoizedState.cache),ia();break;case 27:case 5:xe(t);break;case 4:ye(t,t.stateNode.containerInfo);break;case 10:ua(t,t.type,t.memoizedProps.value);break;case 31:if(t.memoizedState!==null)return t.flags|=128,Co(t),null;break;case 13:var r=t.memoizedState;if(r!==null){if(r.dehydrated!==null)return So(t),t.flags|=128,null;r=ma(e,t,n,!1);var i=t.child.childLanes;return r||(n&i)!==0?Wc(e,t,n):(So(t),e=tl(e,t,n),e===null?null:e.sibling)}So(t);break;case 19:if(t.flags&128)return $c(e,t,n);if(i=!!(e.flags&128),r=(n&t.childLanes)!==0,r||=(ma(e,t,n,!1),(n&t.childLanes)!==0),i){if(r)return $c(e,t,n);t.flags|=128}if(i=t.memoizedState,i!==null&&(i.rendering=null,i.tail=null,i.lastEffect=null),Oo(t,Do.current),r)break;return null;case 22:return t.lanes=0,Ac(e,t,n,t.pendingProps);case 24:ua(t,Ca,e.memoizedState.cache)}return tl(e,t,n)}function il(e,t,n){if(e!==null){if(e.memoizedProps!==t.pendingProps)Tc=!0;else{if(!nl(e,n)&&!(t.flags&128))return Tc=!1,rl(e,t,n);Tc=!!(e.flags&131072)}}else Tc=!1,Xi&&t.flags&1048576&&Gi(t,Ri,t.index);switch(t.lanes=0,t.tag){case 16:e:{var r=t.pendingProps;if(e=Ka(t.elementType),t.type=e,typeof e==`function`)Ti(e)?(r=mc(e,r),t.tag=1,t=zc(null,t,e,r,n)):(t.tag=0,t=Lc(null,t,e,r,n));else{if(e!=null){var i=e.$$typeof;if(i===te){t.tag=11,t=Dc(null,t,e,r,n);break e}if(i===I){t.tag=14,t=Oc(null,t,e,r,n);break e}if(i===P){t.tag=10,t.type=e,t=el(null,t,n);break e}}throw t=ce(e)||e,Error(o(306,t,``))}}return t;case 0:return Lc(e,t,t.type,t.pendingProps,n);case 1:return r=t.type,i=mc(r,t.pendingProps),zc(e,t,r,i,n);case 3:e:{if(ye(t,t.stateNode.containerInfo),e===null)throw Error(o(387));r=t.pendingProps;var a=t.memoizedState;i=a.element,io(e,t),fo(t,r,null,n);var s=t.memoizedState;if(r=s.cache,ua(t,Ca,r),r!==a.cache&&pa(t,[Ca],n,!0),uo(),r=s.element,a.isDehydrated){if(a={element:r,isDehydrated:!1,cache:s.cache},t.updateQueue.baseState=a,t.memoizedState=a,t.flags&256){t=Bc(e,t,r,n);break e}if(r!==i){i=Pi(Error(o(424)),t),oa(i),t=Bc(e,t,r,n);break e}for(e=t.stateNode.containerInfo,e=e.nodeType===9?e.body:e.nodeName===`HTML`?e.ownerDocument.body:e,Yi=um(e.firstChild),Ji=t,Xi=!0,Zi=null,Qi=!0,n=no(t,null,r,n),t.child=n;n;)n.flags=n.flags&-3|0x8001000,n=n.sibling}else{if(ia(),r===i){t=tl(e,t,n);break e}Ec(e,t,r,n)}t=t.child}return t;case 26:return Ic(e,t),e===null?(n=Pm(t.type,null,t.pendingProps,null))?t.memoizedState=n:Xi||(t.stateNode=pp(t.type,t.pendingProps,_e.current,t)):t.memoizedState=Pm(t.type,e.memoizedProps,t.pendingProps,e.memoizedState),null;case 27:return xe(t),e===null&&Xi&&(r=t.stateNode=gm(t.type,t.pendingProps,_e.current),Ji=t,Qi=!0,i=Yi,Cp(t.type)?(dm=i,Yi=um(r.firstChild)):Yi=i),Ec(e,t,t.pendingProps.children,n),Ic(e,t),e===null&&(t.flags|=4194304),t.child;case 5:return e===null&&Xi&&((i=r=Yi)&&(r=im(r,t.type,t.pendingProps,Qi),r===null?i=!1:(t.stateNode=r,Ji=t,Yi=um(r.firstChild),Qi=!1,i=!0)),i||ea(t)),xe(t),i=t.type,a=t.pendingProps,s=e===null?null:e.memoizedProps,r=a.children,mp(i,a)?r=null:s!==null&&mp(i,s)&&(t.flags|=32),t.memoizedState!==null&&(i=Wo(e,t,qo,null,null,n),ch._currentValue=i),Ic(e,t),Ec(e,t,r,n),t.child;case 6:return e===null&&Xi&&((e=n=Yi)&&(n=am(n,t.pendingProps,Qi),n===null?e=!1:(t.stateNode=n,Ji=t,Yi=null,e=!0)),e||ea(t)),null;case 13:return Wc(e,t,n);case 4:return ye(t,t.stateNode.containerInfo),r=t.pendingProps,e===null?t.child=to(t,null,r,n):Ec(e,t,r,n),t.child;case 11:return Dc(e,t,t.type,t.pendingProps,n);case 7:return r=t.pendingProps,Ic(e,t),Ec(e,t,r,n),t.child;case 8:case 12:return Ec(e,t,t.pendingProps.children,n),t.child;case 10:return el(e,t,n);case 9:return i=t.type._context,r=t.pendingProps.children,ga(t),i=_a(i),r=r(i),t.flags|=1,Ec(e,t,r,n),t.child;case 14:return Oc(e,t,t.type,t.pendingProps,n);case 15:return kc(e,t,t.type,t.pendingProps,n);case 19:return $c(e,t,n);case 31:return Fc(e,t,n);case 22:return Ac(e,t,n,t.pendingProps);case 24:return ga(t),r=_a(Ca),e===null?(i=Ra(),i===null&&(i=Yu,a=wa(),i.pooledCache=a,a.refCount++,a!==null&&(i.pooledCacheLanes|=n),i=a),t.memoizedState={parent:r,cache:i},ro(t),ua(t,Ca,i)):((e.lanes&n)!==0&&(io(e,t),fo(t,null,null,n),uo()),i=e.memoizedState,a=t.memoizedState,i.parent===r?(r=a.cache,ua(t,Ca,r),r!==i.cache&&pa(t,[Ca],n,!0)):(i={parent:r,cache:r},t.memoizedState=i,t.lanes===0&&(t.memoizedState=t.updateQueue.baseState=i),ua(t,Ca,r))),Ec(e,t,t.pendingProps.children,n),t.child;case 30:return t.stateNode===null&&(t.stateNode={autoName:null,paired:null,clones:null,ref:null}),r=t.pendingProps,r.name!=null&&r.name!==`auto`?t.flags|=e===null?18882560:18874368:Xi&&Ki(t),e!==null&&e.memoizedProps.name!==r.name?t.flags|=4194816:Ic(e,t),Ec(e,t,r.children,n),t.child;case 29:throw t.pendingProps}throw Error(o(156,t.tag))}function al(e){e.flags|=4}function ol(e,t,n,r,i){var a;if((a=!!(e.mode&32))&&(a=n===null?Ym(t,r):Ym(t,r)&&(r.src!==n.src||r.srcSet!==n.srcSet)),a){if(e.flags|=16777216,(i&335544128)===i){if(e.stateNode.complete)e.flags|=8192;else if(Hd())e.flags|=8192;else throw qa=Ua,Y}}else e.flags&=-16777217}function sl(e,t){if(t.type!==`stylesheet`||t.state.loading&4)e.flags&=-16777217;else if(e.flags|=16777216,!Xm(t)){if(Hd())e.flags|=8192;else throw qa=Ua,Y}}function cl(e,t){t!==null&&(e.flags|=4),e.flags&16384&&(t=e.tag===22?536870912:it(),e.lanes|=t,ld|=t)}function ll(e,t){if(!Xi)switch(e.tailMode){case`visible`:break;case`collapsed`:for(var n=e.tail,r=null;n!==null;)n.alternate!==null&&(r=n),n=n.sibling;r===null?t||e.tail===null?e.tail=null:e.tail.sibling=null:r.sibling=null;break;default:for(t=e.tail,n=null;t!==null;)t.alternate!==null&&(n=t),t=t.sibling;n===null?e.tail=null:n.sibling=null}}function ul(e){var t=e.alternate!==null&&e.alternate.child===e.child,n=0,r=0;if(t)for(var i=e.child;i!==null;)n|=i.lanes|i.childLanes,r|=i.subtreeFlags&0x47f00000,r|=i.flags&0x47f00000,i.return=e,i=i.sibling;else for(i=e.child;i!==null;)n|=i.lanes|i.childLanes,r|=i.subtreeFlags,r|=i.flags,i.return=e,i=i.sibling;return e.subtreeFlags|=r,e.childLanes=n,t}function dl(e,t,n){var r=t.pendingProps;switch(qi(t),t.tag){case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:case 1:return ul(t),null;case 3:return n=t.stateNode,r=null,e!==null&&(r=e.memoizedState.cache),t.memoizedState.cache!==r&&(t.flags|=2048),da(Ca),be(),n.pendingContext&&(n.context=n.pendingContext,n.pendingContext=null),(e===null||e.child===null)&&(ra(t)?al(t):e===null||e.memoizedState.isDehydrated&&!(t.flags&256)||(t.flags|=1024,aa())),ul(t),null;case 26:var i=t.type,a=t.memoizedState;return e===null?(al(t),a===null?(ul(t),ol(t,i,null,r,n)):(ul(t),sl(t,a))):a?a===e.memoizedState?(ul(t),t.flags&=-16777217):(al(t),ul(t),sl(t,a)):(e=e.memoizedProps,e!==r&&al(t),ul(t),ol(t,i,e,r,n)),null;case 27:if(Se(t),n=_e.current,i=t.type,e!==null&&t.stateNode!=null)e.memoizedProps!==r&&al(t);else{if(!r){if(t.stateNode===null)throw Error(o(166));return ul(t),t.subtreeFlags&=-33554433,null}e=he.current,ra(t)?ta(t,e):(e=gm(i,r,n),t.stateNode=e,al(t))}return ul(t),t.subtreeFlags&=-33554433,null;case 5:if(Se(t),i=t.type,e!==null&&t.stateNode!=null)e.memoizedProps!==r&&al(t);else{if(!r){if(t.stateNode===null)throw Error(o(166));return ul(t),t.subtreeFlags&=-33554433,null}if(a=he.current,ra(t))ta(t,a);else{var s=up(_e.current);switch(a){case 1:a=s.createElementNS(`http://www.w3.org/2000/svg`,i);break;case 2:a=s.createElementNS(`http://www.w3.org/1998/Math/MathML`,i);break;default:switch(i){case`svg`:a=s.createElementNS(`http://www.w3.org/2000/svg`,i);break;case`math`:a=s.createElementNS(`http://www.w3.org/1998/Math/MathML`,i);break;case`script`:a=s.createElement(`div`),a.innerHTML=`<script><\/script>`,a=a.removeChild(a.firstChild);break;case`select`:a=typeof r.is==`string`?s.createElement(`select`,{is:r.is}):s.createElement(`select`),r.multiple?a.multiple=!0:r.size&&(a.size=r.size);break;default:a=typeof r.is==`string`?s.createElement(i,{is:r.is}):s.createElement(i)}}a[gt]=t,a[_t]=r;e:for(s=t.child;s!==null;){if(s.tag===5||s.tag===6)a.appendChild(s.stateNode);else if(s.tag!==4&&s.tag!==27&&s.child!==null){s.child.return=s,s=s.child;continue}if(s===t)break;for(;s.sibling===null;){if(s.return===null||s.return===t)break e;s=s.return}s.sibling.return=s.return,s=s.sibling}switch(t.stateNode=a,rp(a,i,r),i){case`button`:case`input`:case`select`:case`textarea`:r=!!r.autoFocus;break;case`img`:r=!0;break;default:r=!1}r&&al(t)}}return ul(t),t.subtreeFlags&=-33554433,ol(t,t.type,e===null?null:e.memoizedProps,t.pendingProps,n),null;case 6:if(e&&t.stateNode!=null)e.memoizedProps!==r&&al(t);else{if(typeof r!=`string`&&t.stateNode===null)throw Error(o(166));if(e=_e.current,ra(t)){if(e=t.stateNode,n=t.memoizedProps,r=null,i=Ji,i!==null)switch(i.tag){case 27:case 5:r=i.memoizedProps}e[gt]=t,e=!!(e.nodeValue===n||r!==null&&!0===r.suppressHydrationWarning||ep(e.nodeValue,n)),e||ea(t,!0)}else e=up(e).createTextNode(r),e[gt]=t,t.stateNode=e}return ul(t),null;case 31:if(n=t.memoizedState,e===null||e.memoizedState!==null){if(r=ra(t),n!==null){if(e===null){if(!r)throw Error(o(318));if(e=t.memoizedState,e=e===null?null:e.dehydrated,!e)throw Error(o(557));e[gt]=t}else ia(),!(t.flags&128)&&(t.memoizedState=null),t.flags|=4;ul(t),e=!1}else n=aa(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=n),e=!0;if(!e)return t.flags&256?(Eo(t),t):(Eo(t),null);if(t.flags&128)throw Error(o(558))}return ul(t),null;case 13:if(r=t.memoizedState,e===null||e.memoizedState!==null&&e.memoizedState.dehydrated!==null){if(i=ra(t),r!==null&&r.dehydrated!==null){if(e===null){if(!i)throw Error(o(318));if(i=t.memoizedState,i=i===null?null:i.dehydrated,!i)throw Error(o(317));i[gt]=t}else ia(),!(t.flags&128)&&(t.memoizedState=null),t.flags|=4;ul(t),i=!1}else i=aa(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=i),i=!0;if(!i)return t.flags&256?(Eo(t),t):(Eo(t),null)}return Eo(t),t.flags&128?(t.lanes=n,t):(n=r!==null,e=e!==null&&e.memoizedState!==null,n&&(r=t.child,i=null,r.alternate!==null&&r.alternate.memoizedState!==null&&r.alternate.memoizedState.cachePool!==null&&(i=r.alternate.memoizedState.cachePool.pool),a=null,r.memoizedState!==null&&r.memoizedState.cachePool!==null&&(a=r.memoizedState.cachePool.pool),a!==i&&(r.flags|=2048)),n!==e&&n&&(t.child.flags|=8192),cl(t,t.updateQueue),ul(t),null);case 4:return be(),e===null&&Wf(t.stateNode.containerInfo),t.flags|=67108864,ul(t),null;case 10:return da(t.type),ul(t),null;case 19:if(ko(t),r=t.memoizedState,r===null)return ul(t),null;if(i=!!(t.flags&128),a=r.rendering,a===null){if(i)ll(r,!1);else{if(id!==0||e!==null&&e.flags&128)for(e=t.child;e!==null;){if(a=Ao(e),a!==null){for(t.flags|=128,ll(r,!1),e=a.updateQueue,t.updateQueue=e,cl(t,e),t.subtreeFlags=0,e=n,n=t.child;n!==null;)Di(n,e),n=n.sibling;return Oo(t,Do.current&1|2),Xi&&Wi(t,r.treeForkCount),t.child}e=e.sibling}r.tail!==null&&Pe()>hd&&(t.flags|=128,i=!0,ll(r,!1),t.lanes=4194304)}}else{if(!i){if(e=Ao(a),e!==null){if(t.flags|=128,i=!0,e=e.updateQueue,t.updateQueue=e,cl(t,e),ll(r,!0),r.tail===null&&r.tailMode!==`collapsed`&&r.tailMode!==`visible`&&!a.alternate&&!Xi)return ul(t),null}else 2*Pe()-r.renderingStartTime>hd&&n!==536870912&&(t.flags|=128,i=!0,ll(r,!1),t.lanes=4194304)}r.isBackwards?(a.sibling=t.child,t.child=a):(e=r.last,e===null?t.child=a:e.sibling=a,r.last=a)}if(r.tail!==null){e=r.tail;e:{for(n=e;n!==null;){if(n.alternate!==null){n=!1;break e}n=n.sibling}n=!0}return r.rendering=e,r.tail=e.sibling,r.renderingStartTime=Pe(),e.sibling=null,a=Do.current,a=i?a&1|2:a&1,r.tailMode===`visible`||r.tailMode===`collapsed`||!n||Xi?Oo(t,a):(n=a,me(bo,t),me(Do,n),xo===null&&(xo=t)),Xi&&Wi(t,r.treeForkCount),e}return ul(t),null;case 22:case 23:return Eo(t),yo(),r=t.memoizedState!==null,e===null?r&&(t.flags|=8192):e.memoizedState!==null!==r&&(t.flags|=8192),r?n&536870912&&!(t.flags&128)&&(ul(t),t.subtreeFlags&6&&(t.flags|=8192)):ul(t),n=t.updateQueue,n!==null&&cl(t,n.retryQueue),n=null,e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(n=e.memoizedState.cachePool.pool),r=null,t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(r=t.memoizedState.cachePool.pool),r!==n&&(t.flags|=2048),e!==null&&pe(La),null;case 24:return n=null,e!==null&&(n=e.memoizedState.cache),t.memoizedState.cache!==n&&(t.flags|=2048),da(Ca),ul(t),null;case 25:return null;case 30:return t.flags|=33554432,ul(t),null}throw Error(o(156,t.tag))}function fl(e,t){switch(qi(t),t.tag){case 1:return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 3:return da(Ca),be(),e=t.flags,e&65536&&!(e&128)?(t.flags=e&-65537|128,t):null;case 26:case 27:case 5:return Se(t),null;case 31:if(t.memoizedState!==null){if(Eo(t),t.alternate===null)throw Error(o(340));ia()}return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 13:if(Eo(t),e=t.memoizedState,e!==null&&e.dehydrated!==null){if(t.alternate===null)throw Error(o(340));ia()}return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 19:return ko(t),e=t.flags,e&65536?(t.flags=e&-65537|128,e=t.memoizedState,e!==null&&(e.rendering=null,e.tail=null),t.flags|=4,t):null;case 4:return be(),null;case 10:return da(t.type),null;case 22:case 23:return Eo(t),yo(),e!==null&&pe(La),e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 24:return da(Ca),null;default:return null}}function pl(e,t){switch(qi(t),t.tag){case 3:da(Ca),be();break;case 26:case 27:case 5:Se(t);break;case 4:be();break;case 31:t.memoizedState!==null&&Eo(t);break;case 13:Eo(t);break;case 19:ko(t);break;case 10:da(t.type);break;case 22:case 23:Eo(t),yo(),e!==null&&pe(La);break;case 24:da(Ca)}}function ml(e,t){try{var n=t.updateQueue,r=n===null?null:n.lastEffect;if(r!==null){var i=r.next;n=i;do{if((n.tag&e)===e){r=void 0;var a=n.create,o=n.inst;r=a(),o.destroy=r}n=n.next}while(n!==i)}}catch(e){pf(t,t.return,e)}}function hl(e,t,n){try{var r=t.updateQueue,i=r===null?null:r.lastEffect;if(i!==null){var a=i.next;r=a;do{if((r.tag&e)===e){var o=r.inst,s=o.destroy;if(s!==void 0){o.destroy=void 0,i=t;var c=n,l=s;try{l()}catch(e){pf(i,c,e)}}}r=r.next}while(r!==a)}}catch(e){pf(t,t.return,e)}}function gl(e){var t=e.updateQueue;if(t!==null){var n=e.stateNode;try{mo(t,n)}catch(t){pf(e,e.return,t)}}}function _l(e,t,n){n.props=mc(e.type,e.memoizedProps),n.state=e.memoizedState;try{n.componentWillUnmount()}catch(n){pf(e,t,n)}}function vl(e,t){try{var n=e.ref;if(n!==null){switch(e.tag){case 26:case 27:case 5:var r=e.stateNode;break;case 30:var i=e.stateNode,a=li(e.memoizedProps,i);(i.ref===null||i.ref.name!==a)&&(i.ref=Fp(a)),r=i.ref;break;case 7:if(e.stateNode===null){var o=new Ip(e);h(e.child,!1,$p,o,void 0,void 0),e.stateNode=o}r=e.stateNode;break;default:r=e.stateNode}typeof n==`function`?e.refCleanup=n(r):n.current=r}}catch(n){pf(e,t,n)}}function yl(e,t){var n=e.ref,r=e.refCleanup;if(n!==null){if(typeof r==`function`)try{r()}catch(n){pf(e,t,n)}finally{e.refCleanup=null,e=e.alternate,e!=null&&(e.refCleanup=null)}else if(typeof n==`function`)try{n(null)}catch(n){pf(e,t,n)}else n.current=null}}function bl(e,t){if((e.tag===5||e.tag===27||e.tag===6)&&e.alternate===null&&t!==null)for(var n=0;n<t.length;n++)tm(e.stateNode,t[n])}function xl(e){for(var t=e.return;t!==null&&(wl(t)&&tm(e.stateNode,t.stateNode),!Cl(t));)t=t.return}function Sl(e){for(var t=e.return;t!==null&&(wl(t)&&nm(e.stateNode,t.stateNode),!Cl(t));)t=t.return}function Cl(e){return e.tag===5||e.tag===3||e.tag===27}function wl(e){return e&&e.tag===7&&e.stateNode!==null}function Tl(e){var t=e.type,n=e.memoizedProps,r=e.stateNode;try{switch(t){case`button`:case`input`:case`select`:case`textarea`:n.autoFocus&&r.focus();break;case`img`:n.src?r.src=n.src:n.srcSet&&(r.srcset=n.srcSet)}}catch(t){pf(e,e.return,t)}}function El(e,t,n){try{var r=e.stateNode;ap(r,e.type,n,t),r[_t]=t}catch(t){pf(e,e.return,t)}}function Dl(e){return e.tag===5||e.tag===3||e.tag===26||e.tag===27&&Cp(e.type)||e.tag===4}function Ol(e){e:for(;;){for(;e.sibling===null;){if(e.return===null||Dl(e.return))return null;e=e.return}for(e.sibling.return=e.return,e=e.sibling;e.tag!==5&&e.tag!==6&&e.tag!==18;){if(e.tag===27&&Cp(e.type)||e.flags&2||e.child===null||e.tag===4)continue e;e.child.return=e,e=e.child}if(!(e.flags&2))return e.stateNode}}function kl(e,t,n,r){var i=e.tag;if(i===5||i===6)i=e.stateNode,t?(n.nodeType===9?n.body:n.nodeName===`HTML`?n.ownerDocument.body:n).insertBefore(i,t):(t=n.nodeType===9?n.body:n.nodeName===`HTML`?n.ownerDocument.body:n,t.appendChild(i),n=n._reactRootContainer,n!=null||t.onclick!==null||(t.onclick=pn)),bl(e,r),Bt=!0;else if(i!==4&&(i===27&&(bl(e,r),r=null,Cp(e.type)&&(n=e.stateNode,t=null)),e=e.child,e!==null))for(kl(e,t,n,r),e=e.sibling;e!==null;)kl(e,t,n,r),e=e.sibling}function Al(e,t,n,r){var i=e.tag;if(i===5||i===6)i=e.stateNode,t?n.insertBefore(i,t):n.appendChild(i),bl(e,r),Bt=!0;else if(i!==4&&(i===27&&(bl(e,r),r=null,Cp(e.type)&&(n=e.stateNode)),e=e.child,e!==null))for(Al(e,t,n,r),e=e.sibling;e!==null;)Al(e,t,n,r),e=e.sibling}function jl(e){var t=e.stateNode,n=e.memoizedProps;try{for(var r=e.type,i=t.attributes;i.length;)t.removeAttributeNode(i[0]);rp(t,r,n),t[gt]=e,t[_t]=n}catch(t){pf(e,e.return,t)}}var Ml=!1,Nl=null;function Pl(e){(e.tag===30||e.subtreeFlags&33554432)&&(Ml=!0)}var Fl=null;function Il(){var e=Fl;return Fl=null,e}var Ll=0;function Rl(e,t,n,r,i){return Ll=0,zl(e.child,t,n,r,i)}function zl(e,t,n,r,i){for(var a=!1;e!==null;){if(e.tag===5){var o=e.stateNode;if(r!==null){var s=kp(o);r.push(s),s.view&&(a=!0)}else a||kp(o).view&&(a=!0);Ml=!0,Ep(o,Ll===0?t:t+`_`+Ll,n),Ll++}else e.tag===22&&e.memoizedState!==null||e.tag===30&&i||zl(e.child,t,n,r,i)&&(a=!0);e=e.sibling}return a}function Bl(e,t){for(;e!==null;)e.tag===5?Dp(e.stateNode,e.memoizedProps):e.tag===22&&e.memoizedState!==null||e.tag===30&&t||Bl(e.child,t),e=e.sibling}function Vl(e){if(e.subtreeFlags&18874368)for(e=e.child;e!==null;){if((e.tag!==22||e.memoizedState===null)&&(Vl(e),e.tag===30&&e.flags&18874368&&e.stateNode.paired)){var t=e.memoizedProps;if(t.name==null||t.name===`auto`)throw Error(o(544));var n=t.name;t=di(t.default,t.share),t!==`none`&&(Rl(e,n,t,null,!1)||Bl(e.child,!1))}e=e.sibling}}function Hl(e,t){if(e.tag===30){var n=e.stateNode,r=e.memoizedProps,i=li(r,n),a=di(r.default,n.paired?r.share:r.enter);a===`none`?Vl(e):Rl(e,i,a,null,!1)?(Vl(e),n.paired||t||Md(e,r.onEnter)):Bl(e.child,!1)}else if(e.subtreeFlags&33554432)for(e=e.child;e!==null;)Hl(e,t),e=e.sibling;else Vl(e)}function Ul(e){if(Nl!==null&&Nl.size!==0){var t=Nl;if(e.subtreeFlags&18874368)for(e=e.child;e!==null;){if(e.tag!==22||e.memoizedState===null){if(e.tag===30&&e.flags&18874368){var n=e.memoizedProps,r=n.name;if(r!=null&&r!==`auto`){var i=t.get(r);if(i!==void 0){var a=di(n.default,n.share);if(a!==`none`&&(Rl(e,r,a,null,!1)?(a=e.stateNode,i.paired=a,a.paired=i,Md(e,n.onShare)):Bl(e.child,!1)),t.delete(r),t.size===0)break}}}Ul(e)}e=e.sibling}}}function Wl(e){if(e.tag===30){var t=e.memoizedProps,n=li(t,e.stateNode),r=Nl===null?void 0:Nl.get(n),i=di(t.default,r===void 0?t.exit:t.share);i!==`none`&&(Rl(e,n,i,null,!1)?r===void 0?Md(e,t.onExit):(i=e.stateNode,r.paired=i,i.paired=r,Nl.delete(n),Md(e,t.onShare)):Bl(e.child,!1)),Nl!==null&&Ul(e)}else if(e.subtreeFlags&33554432)for(e=e.child;e!==null;)Wl(e),e=e.sibling;else Nl!==null&&Ul(e)}function Gl(e){for(e=e.child;e!==null;){if(e.tag===30){var t=e.memoizedProps,n=li(t,e.stateNode);t=di(t.default,t.update),e.flags&=-5,t!==`none`&&Rl(e,n,t,e.memoizedState=[],!1)}else e.subtreeFlags&33554432&&Gl(e);e=e.sibling}}function Kl(e){if(e.subtreeFlags&18874368)for(e=e.child;e!==null;){if(e.tag!==22||e.memoizedState===null){if(e.tag===30&&e.flags&18874368){var t=e.stateNode;t.paired!==null&&(t.paired=null,Bl(e.child,!1))}Kl(e)}e=e.sibling}}function ql(e){if(e.tag===30)e.stateNode.paired=null,Bl(e.child,!1),Kl(e);else if(e.subtreeFlags&33554432)for(e=e.child;e!==null;)ql(e),e=e.sibling;else Kl(e)}function Jl(e){for(e=e.child;e!==null;)e.tag===30?Bl(e.child,!1):e.subtreeFlags&33554432&&Jl(e),e=e.sibling}function Yl(e,t,n,r,i,a,o){for(var s=!1;t!==null;){if(t.tag===5){var c=t.stateNode;if(a!==null&&Ll<a.length){var l=a[Ll],u=kp(c);(l.view||u.view)&&(s=!0);var d;if(d=!(e.flags&4)){if(u.clip)d=!0;else{d=l.rect;var f=u.rect;d=d.y!==f.y||d.x!==f.x||d.height!==f.height||d.width!==f.width}}d&&(e.flags|=4),u.abs?u=!l.abs:(l=l.rect,u=u.rect,u=l.height!==u.height||l.width!==u.width),u&&(e.flags|=32)}else e.flags|=32;e.flags&4&&Ep(c,Ll===0?n:n+`_`+Ll,i),s&&e.flags&4||(Fl===null&&(Fl=[]),Fl.push(c,Ll===0?r:r+`_`+Ll,t.memoizedProps)),Ll++}else(t.tag!==22||t.memoizedState===null)&&(t.tag===30&&o?e.flags|=t.flags&32:Yl(e,t.child,n,r,i,a,o)&&(s=!0));t=t.sibling}return s}function Xl(e,t){for(e=e.child;e!==null;){if(e.tag===30){var n=e.memoizedProps,r=e.stateNode,i=li(n,r),a=di(n.default,n.update);if(t){r=r.clones;var o=r===null?null:r.map(Ap)}else o=e.memoizedState,e.memoizedState=null;r=e;var s=e.child;Ll=0,i=Yl(r,s,i,i,a,o,!1),e.flags&4&&i&&(t||Md(e,n.onUpdate))}else e.subtreeFlags&33554432&&Xl(e,t);e=e.sibling}}var Zl=!1,Ql=!1,$l=!1,eu=!1,tu=typeof WeakSet==`function`?WeakSet:Set,nu=null,ru=!1,iu=!1,au=!1,ou=!1;function su(e,t,n){if(e=e.containerInfo,cp=_h,e=zr(e),Br(e)){if(`selectionStart`in e)var r={start:e.selectionStart,end:e.selectionEnd};else e:{r=(r=e.ownerDocument)&&r.defaultView||window;var i=r.getSelection&&r.getSelection();if(i&&i.rangeCount!==0){r=i.anchorNode;var a=i.anchorOffset,o=i.focusNode;i=i.focusOffset;try{r.nodeType,o.nodeType}catch{r=null;break e}var s=0,c=-1,l=-1,u=0,d=0,f=e,p=null;t:for(;;){for(var m;f!==r||a!==0&&f.nodeType!==3||(c=s+a),f!==o||i!==0&&f.nodeType!==3||(l=s+i),f.nodeType===3&&(s+=f.nodeValue.length),(m=f.firstChild)!==null;)p=f,f=m;for(;;){if(f===e)break t;if(p===r&&++u===a&&(c=s),p===o&&++d===i&&(l=s),(m=f.nextSibling)!==null)break;f=p,p=f.parentNode}f=m}r=c===-1||l===-1?null:{start:c,end:l}}else r=null}r||={start:0,end:0}}else r=null;for(lp={focusedElem:e,selectionRange:r},_h=!1,n=(n&335544064)===n,nu=t,t=n?9270:1024;nu!==null;){if(e=nu,n&&(r=e.deletions,r!==null))for(a=0;a<r.length;a++)n&&Wl(r[a]);if(e.alternate===null&&e.flags&2)n&&Pl(e),cu(n);else{if(e.tag===22){if(r=e.alternate,e.memoizedState!==null){r!==null&&r.memoizedState===null&&n&&Wl(r),cu(n);continue}if(r!==null&&r.memoizedState!==null){n&&Pl(e),cu(n);continue}}r=e.child,(e.subtreeFlags&t)!==0&&r!==null?(r.return=e,nu=r):(n&&Gl(e),cu(n))}}Nl=null}function cu(e){for(;nu!==null;){var t=nu,n=e,r=t.alternate,i=t.flags;switch(t.tag){case 0:case 11:case 15:break;case 1:if(i&1024&&r!==null){n=void 0,i=r.memoizedProps,r=r.memoizedState;var a=t.stateNode;try{var s=mc(t.type,i);n=a.getSnapshotBeforeUpdate(s,r),a.__reactInternalSnapshotBeforeUpdate=n}catch(e){pf(t,t.return,e)}}break;case 3:if(i&1024){if(r=t.stateNode.containerInfo,n=r.nodeType,n===9)rm(r);else if(n===1)switch(r.nodeName){case`HEAD`:case`HTML`:case`BODY`:rm(r);break;default:r.textContent=``}}break;case 5:case 26:case 27:case 6:case 4:case 17:break;case 30:n&&r!==null&&(n=li(r.memoizedProps,r.stateNode),i=t.memoizedProps,i=di(i.default,i.update),i!==`none`&&Rl(r,n,i,r.memoizedState=[],!0));break;default:if(i&1024)throw Error(o(163))}if(r=t.sibling,r!==null){r.return=t.return,nu=r;break}nu=t.return}}function lu(e,t,n){var r=n.flags;switch(n.tag){case 0:case 11:case 15:ku(e,n),r&4&&ml(5,n);break;case 1:if(ku(e,n),r&4){if(e=n.stateNode,t===null)try{e.componentDidMount()}catch(e){pf(n,n.return,e)}else{var i=mc(n.type,t.memoizedProps);t=t.memoizedState;try{e.componentDidUpdate(i,t,e.__reactInternalSnapshotBeforeUpdate)}catch(e){pf(n,n.return,e)}}}r&64&&gl(n),r&512&&vl(n,n.return);break;case 3:if(ku(e,n),r&64&&(e=n.updateQueue,e!==null)){if(t=null,n.child!==null)switch(n.child.tag){case 27:case 5:case 1:t=n.child.stateNode}try{mo(e,t)}catch(e){pf(n,n.return,e)}}break;case 27:t===null&&r&4&&jl(n);case 26:case 5:ku(e,n),t===null&&r&4&&Tl(n),r&512&&vl(n,n.return);break;case 12:ku(e,n);break;case 31:ku(e,n),r&4&&vu(e,n);break;case 13:ku(e,n),r&4&&yu(e,n),r&64&&(e=n.memoizedState,e!==null&&(e=e.dehydrated,e!==null&&(n=_f.bind(null,n),lm(e,n))));break;case 22:if(r=n.memoizedState!==null||Zl,!r){var a=t!==null&&t.memoizedState!==null||Ql;t=Zl,i=Ql,Zl=r,(Ql=a)&&!i?(r=2,n.subtreeFlags&8772&&(r|=1),ju(e,n,r)):ku(e,n),Zl=t,Ql=i}break;case 30:ku(e,n),r&512&&vl(n,n.return);break;case 7:r&512&&vl(n,n.return);default:ku(e,n)}}function uu(e,t){for(e=e.child;e!==null;)du(e,t),e=e.sibling}function du(e,t){switch(e.tag){case 5:case 26:try{var n=e.stateNode;if(t){var r=n.style;typeof r.setProperty==`function`?r.setProperty(`display`,`none`,`important`):r.display=`none`}else{var i=e.stateNode,a=e.memoizedProps.style,o=a!=null&&a.hasOwnProperty(`display`)?a.display:null;i.style.display=o==null||typeof o==`boolean`?``:(``+o).trim()}}catch(t){pf(e,e.return,t)}fu(e,t);break;case 6:try{e.stateNode.nodeValue=t?``:e.memoizedProps,Bt=!0}catch(t){pf(e,e.return,t)}break;case 18:try{var s=e.stateNode;t?Tp(s,!0):Tp(e.stateNode,!1)}catch(t){pf(e,e.return,t)}break;case 22:case 23:e.memoizedState===null&&uu(e,t);break;default:uu(e,t)}}function fu(e,t){if(e.subtreeFlags&67108864)for(e=e.child;e!==null;){e:{var n=e,r=t;switch(n.tag){case 4:du(n,r);break e;case 22:n.memoizedState===null&&fu(n,r);break e;default:fu(n,r)}}e=e.sibling}}function pu(e){var t=e.alternate;t!==null&&(e.alternate=null,pu(t)),e.child=null,e.deletions=null,e.sibling=null,e.tag===5&&(t=e.stateNode,t!==null&&Tt(t)),e.stateNode=null,e.return=null,e.dependencies=null,e.memoizedProps=null,e.memoizedState=null,e.pendingProps=null,e.stateNode=null,e.updateQueue=null}var mu=null,hu=!1;function gu(e,t,n){for(n=n.child;n!==null;)_u(e,t,n),n=n.sibling}function _u(e,t,n){if(We&&typeof We.onCommitFiberUnmount==`function`)try{We.onCommitFiberUnmount(Ue,n)}catch{}switch(n.tag){case 26:Ql||yl(n,t),gu(e,t,n),n.memoizedState?n.memoizedState.count--:n.stateNode&&!Ql&&(n=n.stateNode,n.parentNode.removeChild(n));break;case 27:Ql||yl(n,t),Sl(n);var r=mu,i=hu;Cp(n.type)&&(mu=n.stateNode,hu=!1),gu(e,t,n),_m(n.stateNode,n.type,n.memoizedProps),mu=r,hu=i;break;case 5:Ql||yl(n,t),Sl(n);case 6:if(n.tag===6&&Sl(n),r=mu,i=hu,mu=null,gu(e,t,n),mu=r,hu=i,mu!==null){if(hu)try{(mu.nodeType===9?mu.body:mu.nodeName===`HTML`?mu.ownerDocument.body:mu).removeChild(n.stateNode),Bt=!0}catch(e){pf(n,t,e)}else try{mu.removeChild(n.stateNode),Bt=!0}catch(e){pf(n,t,e)}}break;case 18:mu!==null&&(hu?(e=mu,wp(e.nodeType===9?e.body:e.nodeName===`HTML`?e.ownerDocument.body:e,n.stateNode),Uh(e)):wp(mu,n.stateNode));break;case 4:r=mu,i=hu,mu=n.stateNode.containerInfo,hu=!0,gu(e,t,n),mu=r,hu=i;break;case 0:case 11:case 14:case 15:hl(2,n,t),Ql||hl(4,n,t),gu(e,t,n);break;case 1:Ql||(yl(n,t),r=n.stateNode,typeof r.componentWillUnmount==`function`&&_l(n,t,r)),gu(e,t,n);break;case 21:gu(e,t,n);break;case 22:Ql=(r=Ql)||n.memoizedState!==null,gu(e,t,n),Ql=r;break;case 30:yl(n,t),gu(e,t,n);break;case 7:Ql||yl(n,t),gu(e,t,n);break;default:gu(e,t,n)}}function vu(e,t){if(t.memoizedState===null&&(e=t.alternate,e!==null&&(e=e.memoizedState,e!==null))){e=e.dehydrated;try{Uh(e)}catch(e){pf(t,t.return,e)}}}function yu(e,t){if(t.memoizedState===null&&(e=t.alternate,e!==null&&(e=e.memoizedState,e!==null&&(e=e.dehydrated,e!==null))))try{Uh(e)}catch(e){pf(t,t.return,e)}}function bu(e){switch(e.tag){case 31:case 13:case 19:var t=e.stateNode;return t===null&&(t=e.stateNode=new tu),t;case 22:return e=e.stateNode,t=e._retryCache,t===null&&(t=e._retryCache=new tu),t;default:throw Error(o(435,e.tag))}}function xu(e,t){var n=bu(e);t.forEach(function(t){if(!n.has(t)){n.add(t);var r=vf.bind(null,e,t);t.then(r,r)}})}function Su(e,t,n){var r=t.deletions;if(r!==null)for(var i=0;i<r.length;i++){var a=r[i],s=e,c=t,l=c;e:for(;l!==null;){switch(l.tag){case 27:if(Cp(l.type)){mu=l.stateNode,hu=!1;break e}break;case 5:mu=l.stateNode,hu=!1;break e;case 3:case 4:mu=l.stateNode.containerInfo,hu=!0;break e}l=l.return}if(mu===null)throw Error(o(160));_u(s,c,a),mu=null,hu=!1,s=a.alternate,s!==null&&(s.return=null),a.return=null}if(t.subtreeFlags&13886)for(t=t.child;t!==null;)wu(t,e,n),t=t.sibling}var Cu=null;function wu(e,t,n){var r=e.alternate,i=e.flags;switch(e.tag){case 0:case 11:case 14:case 15:if(i&4&&(r=e.updateQueue,r=r===null?null:r.events,r!==null))for(var a=0;a<r.length;a++){var s=r[a];s.ref.impl=s.nextImpl}Su(t,e,n),Tu(e),i&4&&(hl(3,e,e.return),ml(3,e),hl(5,e,e.return));break;case 1:Su(t,e,n),Tu(e),i&512&&(Ql||r===null||yl(r,r.return)),i&64&&Zl&&(e=e.updateQueue,e!==null&&(t=e.callbacks,t!==null&&(n=e.shared.hiddenCallbacks,e.shared.hiddenCallbacks=n===null?t:n.concat(t))));break;case 26:if(a=Cu,Su(t,e,n),Tu(e),i&512&&(Ql||r===null||yl(r,r.return)),i&4){if(i=r===null?null:r.memoizedState,n=e.memoizedState,r===null){if(n===null){if(e.stateNode===null){if(Zl)e.stateNode=pp(e.type,e.memoizedProps,t.containerInfo,e);else{e:{t=e.type,n=e.memoizedProps,i=a.ownerDocument||a;t:switch(t){case`title`:r=i.getElementsByTagName(`title`)[0],(!r||r[Ct]||r[gt]||r.namespaceURI===`http://www.w3.org/2000/svg`||r.hasAttribute(`itemprop`))&&(r=i.createElement(t),i.head.insertBefore(r,i.querySelector(`head > title`))),rp(r,t,n),r[gt]=e,At(r),t=r;break e;case`link`:if(a=Km(`link`,`href`,i).get(t+(n.href||``))){for(s=0;s<a.length;s++)if(r=a[s],r.getAttribute(`href`)===(n.href==null||n.href===``?null:n.href)&&r.getAttribute(`rel`)===(n.rel==null?null:n.rel)&&r.getAttribute(`title`)===(n.title==null?null:n.title)&&r.getAttribute(`crossorigin`)===(n.crossOrigin==null?null:n.crossOrigin)){a.splice(s,1);break t}}r=i.createElement(t),rp(r,t,n),i.head.appendChild(r);break;case`meta`:if(a=Km(`meta`,`content`,i).get(t+(n.content||``))){for(s=0;s<a.length;s++)if(r=a[s],r.getAttribute(`content`)===(n.content==null?null:``+n.content)&&r.getAttribute(`name`)===(n.name==null?null:n.name)&&r.getAttribute(`property`)===(n.property==null?null:n.property)&&r.getAttribute(`http-equiv`)===(n.httpEquiv==null?null:n.httpEquiv)&&r.getAttribute(`charset`)===(n.charSet==null?null:n.charSet)){a.splice(s,1);break t}}r=i.createElement(t),rp(r,t,n),i.head.appendChild(r);break;default:throw Error(o(468,t))}r[gt]=e,At(r),t=r}e.stateNode=t}}else Zl||qm(a,e.type,e.stateNode)}else e.stateNode=Vm(a,n,e.memoizedProps)}else i===n?n===null&&e.stateNode!==null&&El(e,e.memoizedProps,r.memoizedProps):(i===null?(t=r.stateNode,t===null||Ql||t.parentNode.removeChild(t)):i.count--,n===null?Zl||qm(a,e.type,e.stateNode):Vm(a,n,e.memoizedProps))}break;case 27:Su(t,e,n),Tu(e),i&512&&(Ql||r===null||yl(r,r.return)),r!==null&&i&4&&El(e,e.memoizedProps,r.memoizedProps);break;case 5:if(a=$l,$l=!1,Su(t,e,n),$l=a,Tu(e),i&512&&(Ql||r===null||yl(r,r.return)),e.flags&32){t=e.stateNode;try{an(t,``),Bt=!0}catch(t){pf(e,e.return,t)}}i&4&&e.stateNode!=null&&(t=e.memoizedProps,El(e,t,r===null?t:r.memoizedProps)),i&1024&&(eu=!0);break;case 6:if(Su(t,e,n),Tu(e),i&4){if(e.stateNode===null)throw Error(o(162));t=e.memoizedProps,n=e.stateNode;try{n.nodeValue=t,Bt=!0}catch(t){pf(e,e.return,t)}}break;case 3:if(Bt=!1,Gm=null,a=Cu,Cu=xm(t.containerInfo),Su(t,e,n),Cu=a,Tu(e),i&4&&r!==null&&r.memoizedState.isDehydrated)try{Uh(t.containerInfo)}catch(t){pf(e,e.return,t)}eu&&(eu=!1,Eu(e)),Bt=!1;break;case 4:i=$l,$l=Zl,r=Vt(),a=Cu,Cu=xm(e.stateNode.containerInfo),Su(t,e,n),Tu(e),Cu=a,Bt&&iu&&(au=!0),Bt=r,$l=i;break;case 12:Su(t,e,n),Tu(e);break;case 31:Su(t,e,n),Tu(e),i&4&&(t=e.updateQueue,t!==null&&(e.updateQueue=null,xu(e,t)));break;case 13:Su(t,e,n),Tu(e),e.child.flags&8192&&e.memoizedState!==null!=(r!==null&&r.memoizedState!==null)&&(pd=Pe()),i&4&&(t=e.updateQueue,t!==null&&(e.updateQueue=null,xu(e,t)));break;case 22:a=e.memoizedState!==null,s=r!==null&&r.memoizedState!==null;var c=Zl,l=Ql,u=$l;Zl=c||a,$l=u||a,Ql=l||s,Su(t,e,n),Ql=l,$l=u,Zl=c,Tu(e),i&8192&&(t=e.stateNode,t._visibility=a?t._visibility&-2:t._visibility|1,!a||r===null||s||Zl||Ql||(t=s||Ql,n=Zl,r=Ql,Zl=a||Zl,Ql=t,Au(e,2),Zl=n,Ql=r),!a&&$l||uu(e,a)),i&4&&(t=e.updateQueue,t!==null&&(n=t.retryQueue,n!==null&&(t.retryQueue=null,xu(e,n))));break;case 19:Su(t,e,n),Tu(e),i&4&&(t=e.updateQueue,t!==null&&(e.updateQueue=null,xu(e,t)));break;case 30:i&512&&(Ql||r===null||yl(r,r.return)),i=Vt(),a=iu,s=(n&335544064)===n,c=e.memoizedProps,iu=s&&di(c.default,c.update)!==`none`,Su(t,e,n),Tu(e),s&&r!==null&&Bt&&(e.flags|=4),iu=a,Bt=i;break;case 21:break;case 7:i&512&&(Ql||r===null||yl(r,r.return)),r&&r.stateNode!==null&&(r.stateNode._fragmentFiber=e);default:Su(t,e,n),Tu(e)}}function Tu(e){var t=e.flags;if(t&2){try{for(var n,r=e.return;r!==null;){if(Dl(r)){n=r;break}r=r.return}r=null;for(var i=e.return;i!==null;){if(wl(i)){var a=i.stateNode;r===null?r=[a]:r.push(a)}if(Cl(i))break;i=i.return}var s=r;if(n==null)throw Error(o(160));switch(n.tag){case 27:var c=n.stateNode;Al(e,Ol(e),c,s);break;case 5:var l=n.stateNode;n.flags&32&&(an(l,``),n.flags&=-33),Al(e,Ol(e),l,s);break;case 3:case 4:var u=n.stateNode.containerInfo;kl(e,Ol(e),u,s);break;default:throw Error(o(161))}}catch(t){pf(e,e.return,t)}e.flags&=-3}t&4096&&(e.flags&=-4097)}function Eu(e){if(e.subtreeFlags&1024)for(e=e.child;e!==null;){var t=e;Eu(t),t.tag===5&&t.flags&1024&&(t=t.stateNode,_h=!0,t.reset(),_h=!1),e=e.sibling}}function Du(e,t){if(t.subtreeFlags&9270)for(t=t.child;t!==null;)Ou(t,e),t=t.sibling;else Xl(t,!1)}function Ou(e,t){var n=e.alternate;if(n===null)Hl(e,!1);else switch(e.tag){case 3:if(ou=ru=!1,Il(),Du(t,e),!ru&&!au){if(e=Fl,e!==null)for(var r=0;r<e.length;r+=3){n=e[r];var i=e[r+1];Dp(n,e[r+2]),n=n.ownerDocument.documentElement,n!==null&&n.animate({opacity:[0,0],pointerEvents:[`none`,`none`]},{duration:0,fill:`forwards`,pseudoElement:`::view-transition-group(`+i+`)`})}e=t.containerInfo,e=e.nodeType===9?e.documentElement:e.ownerDocument.documentElement,e!==null&&e.style.viewTransitionName===``&&(e.style.viewTransitionName=`none`,e.animate({opacity:[0,0],pointerEvents:[`none`,`none`]},{duration:0,fill:`forwards`,pseudoElement:`::view-transition-group(root)`}),e.animate({width:[0,0],height:[0,0]},{duration:0,fill:`forwards`,pseudoElement:`::view-transition`})),ou=!0}Fl=null;break;case 5:Du(t,e);break;case 4:r=ru,ru=!1,Du(t,e),ru&&(au=!0),ru=r;break;case 22:e.memoizedState===null&&(n.memoizedState===null?Du(t,e):Hl(e,!1));break;case 30:r=ru,i=Il(),ru=!1,Du(t,e),ru&&(e.flags|=4);var a=e.memoizedProps,o=e.stateNode;t=li(a,o),o=li(n.memoizedProps,o);var s=di(a.default,a.update);s===`none`?t=!1:(a=n.memoizedState,n.memoizedState=null,n=e.child,Ll=0,t=Yl(e,n,t,o,s,a,!0),Ll!==(a===null?0:a.length)&&(e.flags|=32)),e.flags&4&&t?(Md(e,e.memoizedProps.onUpdate),Fl=i):i!==null&&(i.push.apply(i,Fl),Fl=i),ru=e.flags&32?!0:r;break;default:Du(t,e)}}function ku(e,t){if(t.subtreeFlags&8772)for(t=t.child;t!==null;)lu(e,t.alternate,t),t=t.sibling}function Au(e,t){for(e=e.child;e!==null;){var n=e,r=t;switch(n.tag){case 0:case 11:case 14:case 15:hl(4,n,n.return),Au(n,r);break;case 1:yl(n,n.return);var i=n.stateNode;typeof i.componentWillUnmount==`function`&&_l(n,n.return,i),Au(n,r);break;case 27:r&2&&_m(n.stateNode,n.type,n.memoizedProps);case 5:yl(n,n.return),n.tag!==5&&n.tag!==27||Sl(n),Au(n,r);break;case 6:Sl(n);break;case 26:yl(n,n.return),i=n.stateNode,n.memoizedState!==null||i===null||Ql||i.parentNode.removeChild(i),Au(n,r);break;case 22:n.memoizedState===null&&Au(n,r);break;case 30:yl(n,n.return),Au(n,r);break;case 7:yl(n,n.return);default:Au(n,r)}e=e.sibling}}function ju(e,t,n){for(n=t.subtreeFlags&8772?n:n&-2,t=t.child;t!==null;){var r=t.alternate,i=e,a=t,o=a.flags,s=!!(n&1);switch(a.tag){case 0:case 11:case 15:ju(i,a,n),ml(4,a);break;case 1:if(ju(i,a,n),r=a,i=r.stateNode,typeof i.componentDidMount==`function`)try{i.componentDidMount()}catch(e){pf(r,r.return,e)}if(r=a,i=r.updateQueue,i!==null){var c=r.stateNode;try{var l=i.shared.hiddenCallbacks;if(l!==null)for(i.shared.hiddenCallbacks=null,i=0;i<l.length;i++)po(l[i],c)}catch(e){pf(r,r.return,e)}}s&&o&64&&gl(a),vl(a,a.return);break;case 27:n&2&&jl(a);case 5:a.tag!==5&&a.tag!==27||xl(a),ju(i,a,n),s&&r===null&&o&4&&Tl(a),vl(a,a.return);break;case 6:xl(a);break;case 26:c=a.stateNode,a.memoizedState!==null||c===null||Zl||qm(xm(c.ownerDocument),a.type,c),ju(i,a,n),s&&r===null&&o&4&&Tl(a),vl(a,a.return);break;case 12:ju(i,a,n);break;case 31:ju(i,a,n),s&&o&4&&vu(i,a);break;case 13:ju(i,a,n),s&&o&4&&yu(i,a);break;case 22:a.memoizedState===null&&ju(i,a,n),vl(a,a.return);break;case 30:ju(i,a,n),vl(a,a.return);break;case 7:vl(a,a.return);default:ju(i,a,n)}t=t.sibling}}function Mu(e,t){var n=null;e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(n=e.memoizedState.cachePool.pool),e=null,t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(e=t.memoizedState.cachePool.pool),e!==n&&(e!=null&&e.refCount++,n!=null&&Ta(n))}function Nu(e,t){e=null,t.alternate!==null&&(e=t.alternate.memoizedState.cache),t=t.memoizedState.cache,t!==e&&(t.refCount++,e!=null&&Ta(e))}function Pu(e,t,n,r){var i=(n&335544064)===n;if(t.subtreeFlags&(i?10262:10256))for(t=t.child;t!==null;)Fu(e,t,n,r),t=t.sibling;else i&&Jl(t)}function Fu(e,t,n,r){var i=(n&335544064)===n;i&&t.alternate===null&&t.return!==null&&t.return.alternate!==null&&ql(t);var a=t.flags;switch(t.tag){case 0:case 11:case 15:Pu(e,t,n,r),a&2048&&ml(9,t);break;case 1:Pu(e,t,n,r);break;case 3:Pu(e,t,n,r),i&&ou&&(e=e.containerInfo,e=e.nodeType===9?e.body:e.nodeName===`HTML`?e.ownerDocument.body:e,e.style.viewTransitionName===`root`&&(e.style.viewTransitionName=``),e=e.ownerDocument.documentElement,e!==null&&e.style.viewTransitionName===`none`&&(e.style.viewTransitionName=``)),a&2048&&(a=null,t.alternate!==null&&(a=t.alternate.memoizedState.cache),t=t.memoizedState.cache,t!==a&&(t.refCount++,a!=null&&Ta(a)));break;case 12:if(a&2048){Pu(e,t,n,r),a=t.stateNode;try{var o=t.memoizedProps,s=o.id,c=o.onPostCommit;typeof c==`function`&&c(s,t.alternate===null?`mount`:`update`,a.passiveEffectDuration,-0)}catch(e){pf(t,t.return,e)}}else Pu(e,t,n,r);break;case 31:case 13:Pu(e,t,n,r);break;case 23:break;case 22:o=t.stateNode,s=t.alternate,t.memoizedState===null?(i&&s!==null&&s.memoizedState!==null&&ql(t),o._visibility&2?Pu(e,t,n,r):(o._visibility|=2,Iu(e,t,n,r,!!(t.subtreeFlags&10256)||!1))):(i&&s!==null&&s.memoizedState===null&&ql(s),o._visibility&2?Pu(e,t,n,r):Lu(e,t)),a&2048&&Mu(s,t);break;case 24:Pu(e,t,n,r),a&2048&&Nu(t.alternate,t);break;case 30:i&&(a=t.alternate,a!==null&&(Bl(a.child,!0),Bl(t.child,!0))),Pu(e,t,n,r);break;default:Pu(e,t,n,r)}}function Iu(e,t,n,r,i){for(i&&=!!(t.subtreeFlags&10256)||!1,t=t.child;t!==null;){var a=e,o=t,s=n,c=r,l=o.flags;switch(o.tag){case 0:case 11:case 15:Iu(a,o,s,c,i),ml(8,o);break;case 23:break;case 22:var u=o.stateNode;o.memoizedState===null?(u._visibility|=2,Iu(a,o,s,c,i)):u._visibility&2?Iu(a,o,s,c,i):Lu(a,o),i&&l&2048&&Mu(o.alternate,o);break;case 24:Iu(a,o,s,c,i),i&&l&2048&&Nu(o.alternate,o);break;default:Iu(a,o,s,c,i)}t=t.sibling}}function Lu(e,t){if(t.subtreeFlags&10256)for(t=t.child;t!==null;){var n=e,r=t,i=r.flags;switch(r.tag){case 22:Lu(n,r),i&2048&&Mu(r.alternate,r);break;case 24:Lu(n,r),i&2048&&Nu(r.alternate,r);break;default:Lu(n,r)}t=t.sibling}}var Ru=8192;function zu(e,t,n){if(e.subtreeFlags&Ru)for(e=e.child;e!==null;)Bu(e,t,n),e=e.sibling}function Bu(e,t,n){switch(e.tag){case 26:zu(e,t,n),e.flags&Ru&&(e.memoizedState===null?(e=e.stateNode,(t&335544128)===t&&Qm(n,e)):$m(n,Cu,e.memoizedState,e.memoizedProps));break;case 5:zu(e,t,n),e.flags&Ru&&(e=e.stateNode,(t&335544128)===t&&Qm(n,e));break;case 3:case 4:var r=Cu;Cu=xm(e.stateNode.containerInfo),zu(e,t,n),Cu=r;break;case 22:e.memoizedState===null&&(r=e.alternate,r!==null&&r.memoizedState!==null?(r=Ru,Ru=16777216,zu(e,t,n),Ru=r):zu(e,t,n));break;case 30:if((e.flags&Ru)!==0&&(r=e.memoizedProps.name,r!=null&&r!==`auto`)){var i=e.stateNode;i.paired=null,Nl===null&&(Nl=new Map),Nl.set(r,i)}zu(e,t,n);break;default:zu(e,t,n)}}function Vu(e){var t=e.alternate;if(t!==null&&(e=t.child,e!==null)){t.child=null;do t=e.sibling,e.sibling=null,e=t;while(e!==null)}}function Hu(e){var t=e.deletions;if(e.flags&16){if(t!==null)for(var n=0;n<t.length;n++){var r=t[n];nu=r,Gu(r,e)}Vu(e)}if(e.subtreeFlags&10256)for(e=e.child;e!==null;)Uu(e),e=e.sibling}function Uu(e){switch(e.tag){case 0:case 11:case 15:Hu(e),e.flags&2048&&hl(9,e,e.return);break;case 3:case 12:Hu(e);break;case 22:var t=e.stateNode;e.memoizedState!==null&&t._visibility&2&&(e.return===null||e.return.tag!==13)?(t._visibility&=-3,Wu(e)):Hu(e);break;default:Hu(e)}}function Wu(e){var t=e.deletions;if(e.flags&16){if(t!==null)for(var n=0;n<t.length;n++){var r=t[n];nu=r,Gu(r,e)}Vu(e)}for(e=e.child;e!==null;){switch(t=e,t.tag){case 0:case 11:case 15:hl(8,t,t.return),Wu(t);break;case 22:n=t.stateNode,n._visibility&2&&(n._visibility&=-3,Wu(t));break;default:Wu(t)}e=e.sibling}}function Gu(e,t){for(;nu!==null;){var n=nu;switch(n.tag){case 0:case 11:case 15:hl(8,n,t);break;case 23:case 22:if(n.memoizedState!==null&&n.memoizedState.cachePool!==null){var r=n.memoizedState.cachePool.pool;r!=null&&r.refCount++}break;case 24:Ta(n.memoizedState.cache)}if(r=n.child,r!==null)r.return=n,nu=r;else for(n=e;nu!==null;){r=nu;var i=r.sibling,a=r.return;if(pu(r),r===n){nu=null;break}if(i!==null){i.return=a,nu=i;break}nu=a}}}var Ku={getCacheForType:function(e){var t=_a(Ca),n=t.data.get(e);return n===void 0&&(n=e(),t.data.set(e,n)),n},cacheSignal:function(){return _a(Ca).controller.signal}},qu=typeof WeakMap==`function`?WeakMap:Map,Ju=0,Yu=null,Xu=null,Zu=0,Qu=0,$u=null,ed=!1,td=!1,nd=!1,rd=0,id=0,ad=0,od=0,sd=0,cd=0,ld=0,ud=null,dd=null,fd=!1,pd=0,md=0,hd=1/0,gd=null,_d=null,vd=0,yd=null,bd=null,xd=0,Sd=0,Cd=null,wd=null,Td=null,Ed=null,Dd=null,Od=0,kd=null;function Ad(){return Ju&2&&Zu!==0?Zu&-Zu:V.T===null?pt():Pf()}function jd(){if(cd===0){if(!(Zu&536870912)||Xi){var e=Ze;Ze<<=1,!(Ze&3932160)&&(Ze=262144),cd=e}else cd=536870912}return e=bo.current,e!==null&&(e.flags|=32),cd}function Md(e,t){if(t!=null){var n=e.stateNode,r=n.ref;r===null&&(r=n.ref=Fp(li(e.memoizedProps,n))),Ed===null&&(Ed=[]),Ed.push(t.bind(null,r))}}function Nd(e,t,n){(e===Yu&&(Qu===2||Qu===9)||e.cancelPendingCommit!==null)&&(Bd(e,0),Ld(e,Zu,cd,!1)),ot(e,n),Ju&2&&e===Yu||(e===Yu&&(!(Ju&2)&&(od|=n),id===4&&Ld(e,Zu,cd,!1)),Ef(e))}function Pd(e,t,n){if(Ju&6)throw Error(o(327));var r=!n&&!(t&127)&&(t&e.expiredLanes)===0||tt(e,t),i=r?Jd(e,t):Kd(e,t,!0),a=r;do{if(i===0){td&&!r&&Ld(e,t,0,!1);break}if(n=e.current.alternate,a&&!Id(n))i=Kd(e,t,!1),a=!1;else{if(i===2){if(a=t,e.errorRecoveryDisabledLanes&a)var s=0;else s=e.pendingLanes&-536870913,s=s===0?s&536870912?536870912:0:s;if(s!==0){t=s;e:{var c=e;i=ud;var l=c.current.memoizedState.isDehydrated;if(l&&(Bd(c,s).flags|=256),s=Kd(c,s,!1),s!==2&&s!==6){if(nd&&!l){c.errorRecoveryDisabledLanes|=a,od|=a,i=4;break e}a=dd,dd=i,a!==null&&(dd===null?dd=a:dd.push.apply(dd,a))}i=s}if(a=!1,i!==2)continue}}if(i===1){Bd(e,0),Ld(e,t,0,!0);break}e:{switch(r=e,a=i){case 0:case 1:throw Error(o(345));case 4:if((t&4194048)!==t&&(t&62914560)!==t)break;case 6:Ld(r,t,cd,!ed);break e;case 2:dd=null;break;case 3:case 5:break;default:throw Error(o(329))}if((t&62914560)===t&&(i=pd+300-Pe(),10<i)){if(Ld(r,t,cd,!ed),et(r,0,!0)!==0)break e;xd=t,r.timeoutHandle=_p(Fd.bind(null,r,n,dd,gd,fd,t,cd,od,ld,ed,a,`Throttled`,-0,0),i);break e}Fd(r,n,dd,gd,fd,t,cd,od,ld,ed,a,null,-0,0)}break}}while(1);Ef(e)}function Fd(e,t,n,r,i,a,o,s,c,l,u,d,f,p){e.timeoutHandle=-1;var m=t.subtreeFlags,h=(a&335544064)===a;d=null,(h||m&8192||(m&16785408)==16785408)&&(d={stylesheets:null,count:0,imgCount:0,imgBytes:0,suspenseyImages:[],waitingForImages:!0,waitingForViewTransition:!1,unsuspend:pn},Nl=null,Bu(t,a,d),h&&(m=d,h=e.containerInfo,h=(h.nodeType===9?h:h.ownerDocument).__reactViewTransition,h!=null&&(m.count++,m.waitingForViewTransition=!0,m=rh.bind(m),h.finished.then(m,m))),m=(a&62914560)===a?pd-Pe():(a&4194048)===a?md-Pe():0,m=th(d,m),m!==null)?(xd=a,e.cancelPendingCommit=m(tf.bind(null,e,t,a,n,r,i,o,s,c,l,u,d,null,f,p)),Ld(e,a,o,!l)):tf(e,t,a,n,r,i,o,s,c,l,u,d)}function Id(e){for(var t=e;;){var n=t.tag;if((n===0||n===11||n===15)&&t.flags&16384&&(n=t.updateQueue,n!==null&&(n=n.stores,n!==null)))for(var r=0;r<n.length;r++){var i=n[r],a=i.getSnapshot;i=i.value;try{if(!Nr(a(),i))return!1}catch{return!1}}if(n=t.child,t.subtreeFlags&16384&&n!==null)n.return=t,t=n;else{if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return!0;t=t.return}t.sibling.return=t.return,t=t.sibling}}return!0}function Ld(e,t,n,r){t=nt(e,t),t&=~sd,t&=~od,e.suspendedLanes|=t,e.pingedLanes&=~t,r&&(e.warmLanes|=t),r=e.expirationTimes;for(var i=t;0<i;){var a=31-Ke(i),o=1<<a;r[a]=-1,i&=~o}n!==0&&ct(e,n,t)}function Rd(){return Ju&6?!0:(Df(0,!1),!1)}function zd(){if(Xu!==null){if(Qu===0)var e=Xu.return;else e=Xu,la=ca=null,Xo(e),X=null,Xa=0,e=Xu;for(;e!==null;)pl(e.alternate,e),e=e.return;Xu=null}}function Bd(e,t){var n=e.timeoutHandle;return n!==-1&&(e.timeoutHandle=-1,vp(n)),n=e.cancelPendingCommit,n!==null&&(e.cancelPendingCommit=null,n()),xd=0,zd(),Yu=e,Xu=n=Ei(e.current,null),Zu=t,Qu=0,$u=null,ed=!1,td=tt(e,t),nd=!1,ld=cd=sd=od=ad=id=0,dd=ud=null,fd=!1,rd=nt(e,t),gi(),n}function Vd(e,t){Mo=null,V.H=oc,t===Va||t===Ha?(t=Ja(),Qu=3):t===Y?(t=Ja(),Qu=4):Qu=t===wc?8:typeof t==`object`&&t&&typeof t.then==`function`?6:1,$u=t,Xu===null&&(id=1,vc(e,Pi(t,e.current)))}function Hd(){var e=bo.current;return e===null?!0:(Zu&4194048)===Zu?xo===null:(Zu&62914560)===Zu||Zu&536870912?e===xo:!1}function Ud(){var e=V.H;return V.H=oc,e===null?oc:e}function Wd(){var e=V.A;return V.A=Ku,e}function Gd(){id=4,ed||(Zu&4194048)!==Zu&&bo.current!==null||(td=!0),!(ad&0x7ffffff)&&!(od&0x7ffffff)||Yu===null||Ld(Yu,Zu,cd,!1)}function Kd(e,t,n){var r=Ju;Ju|=2;var i=Ud(),a=Wd();(Yu!==e||Zu!==t)&&(gd=null,Bd(e,t)),t=!1;var o=id;e:do try{if(Qu!==0&&Xu!==null){var s=Xu,c=$u;switch(Qu){case 8:zd(),o=6;break e;case 3:case 2:case 9:case 6:bo.current===null&&(t=!0);var l=Qu;if(Qu=0,$u=null,Qd(e,s,c,l),n&&td){o=0;break e}break;default:l=Qu,Qu=0,$u=null,Qd(e,s,c,l)}}qd(),o=id;break}catch(t){Vd(e,t)}while(1);return t&&e.shellSuspendCounter++,la=ca=null,Ju=r,V.H=i,V.A=a,Xu===null&&(Yu=null,Zu=0,gi()),o}function qd(){for(;Xu!==null;)Xd(Xu)}function Jd(e,t){var n=Ju;Ju|=2;var r=Ud(),i=Wd();Yu!==e||Zu!==t?(gd=null,hd=Pe()+500,Bd(e,t)):td=tt(e,t);e:do try{if(Qu!==0&&Xu!==null){t=Xu;var a=$u;t:switch(Qu){case 1:Qu=0,$u=null,Qd(e,t,a,1);break;case 2:case 9:if(Wa(a)){Qu=0,$u=null,Zd(t);break}t=function(){Qu!==2&&Qu!==9||Yu!==e||(Qu=7),Ef(e)},a.then(t,t);break e;case 3:Qu=7;break e;case 4:Qu=5;break e;case 7:Wa(a)?(Qu=0,$u=null,Zd(t)):(Qu=0,$u=null,Qd(e,t,a,7));break;case 5:var s=null;switch(Xu.tag){case 26:s=Xu.memoizedState;case 5:case 27:var c=Xu;if(s?Xm(s):c.stateNode.complete){Qu=0,$u=null;var l=c.sibling;if(l!==null)Xu=l;else{var u=c.return;u===null?Xu=null:(Xu=u,$d(u))}break t}}Qu=0,$u=null,Qd(e,t,a,5);break;case 6:Qu=0,$u=null,Qd(e,t,a,6);break;case 8:zd(),id=6;break e;default:throw Error(o(462))}}Yd();break}catch(t){Vd(e,t)}while(1);return la=ca=null,V.H=r,V.A=i,Ju=n,Xu===null?(Yu=null,Zu=0,gi(),id):0}function Yd(){for(;Xu!==null&&!Me();)Xd(Xu)}function Xd(e){var t=il(e.alternate,e,rd);e.memoizedProps=e.pendingProps,t===null?$d(e):Xu=t}function Zd(e){var t=e,n=t.alternate;switch(t.tag){case 15:case 0:t=Rc(n,t,t.pendingProps,t.type,void 0,Zu);break;case 11:t=Rc(n,t,t.pendingProps,t.type.render,t.ref,Zu);break;case 5:Xo(t);var r=t;r===Ji&&(Xi?(na(r),r.tag===5&&r.stateNode!=null&&(Yi=r.stateNode)):(na(r),Xi=!0));default:pl(n,t),t=Xu=Di(t,rd),t=il(n,t,rd)}e.memoizedProps=e.pendingProps,t===null?$d(e):Xu=t}function Qd(e,t,n,r){la=ca=null,Xo(t),X=null,Xa=0;var i=t.return;try{if(Cc(e,i,t,n,Zu)){id=1,vc(e,Pi(n,e.current)),Xu=null;return}}catch(t){if(i!==null)throw Xu=i,t;id=1,vc(e,Pi(n,e.current)),Xu=null;return}t.flags&32768?(Xi||r===1?e=!0:td||Zu&536870912?e=!1:(ed=e=!0,(r===2||r===9||r===3||r===6)&&(r=bo.current,r!==null&&r.tag===13&&(r.flags|=16384))),ef(t,e)):$d(t)}function $d(e){var t=e;do{if(t.flags&32768){ef(t,ed);return}e=t.return;var n=dl(t.alternate,t,rd);if(n!==null){Xu=n;return}if(t=t.sibling,t!==null){Xu=t;return}Xu=t=e}while(t!==null);id===0&&(id=5)}function ef(e,t){do{var n=fl(e.alternate,e);if(n!==null){n.flags&=32767,Xu=n;return}if(n=e.return,n!==null&&(n.flags|=32768,n.subtreeFlags=0,n.deletions=null),!t&&(e=e.sibling,e!==null)){Xu=e;return}Xu=e=n}while(e!==null);id=6,Xu=null}function tf(e,t,n,r,i,a,s,c,l,u,d,f){e.cancelPendingCommit=null;do uf();while(vd!==0);if(Ju&6)throw Error(o(327));if(t!==null){if(t===e.current)throw Error(o(177));e===Yu&&(Xu=Yu=null,Zu=0),bd=t,yd=e,xd=n,Cd=i,wd=r,nf(e,t,n,s,c,l,f)}}function nf(e,t,n,r,i,a,o){var s=t.lanes|t.childLanes;if(Sd=s,s|=hi,st(e,n,s,r,i,a),Ed=null,(n&335544064)===n?(Dd=Oa(e),r=10262):(Dd=null,r=10256),(t.subtreeFlags&r)!==0||(t.flags&r)!==0?(e.callbackNode=null,e.callbackPriority=0,yf(Re,function(){return df(),null})):(e.callbackNode=null,e.callbackPriority=0),Ml=!1,r=!!(t.flags&13878),t.subtreeFlags&13878||r){r=V.T,V.T=null,i=H.p,H.p=2,a=Ju,Ju|=4;try{su(e,t,n)}finally{Ju=a,H.p=i,V.T=r}}vd=1,Ml?Td=Np(o,e.containerInfo,Dd,of,sf,af,cf,df,rf,null,null):(of(),sf(),cf())}function rf(e){vd!==0&&(0,yd.onRecoverableError)(e,{componentStack:null})}function af(){vd===3&&(vd=0,Ou(bd,yd),vd=4)}function of(){if(vd===1){vd=0;var e=yd,t=bd,n=xd,r=!!(t.flags&13878);if(t.subtreeFlags&13878||r){r=V.T,V.T=null;var i=H.p;H.p=2;var a=Ju;Ju|=4;try{iu=au=!1,wu(t,e,n),n=lp;var o=zr(e.containerInfo),s=n.focusedElem,c=n.selectionRange;if(o!==s&&s&&s.ownerDocument&&Rr(s.ownerDocument.documentElement,s)){if(c!==null&&Br(s)){var l=c.start,u=c.end;if(u===void 0&&(u=l),`selectionStart`in s)s.selectionStart=l,s.selectionEnd=Math.min(u,s.value.length);else{var d=s.ownerDocument||document,f=d&&d.defaultView||window;if(f.getSelection){var p=f.getSelection(),m=s.textContent.length,h=Math.min(c.start,m),g=c.end===void 0?h:Math.min(c.end,m);!p.extend&&h>g&&(o=g,g=h,h=o);var _=Lr(s,h),v=Lr(s,g);if(_&&v&&(p.rangeCount!==1||p.anchorNode!==_.node||p.anchorOffset!==_.offset||p.focusNode!==v.node||p.focusOffset!==v.offset)){var y=d.createRange();y.setStart(_.node,_.offset),p.removeAllRanges(),h>g?(p.addRange(y),p.extend(v.node,v.offset)):(y.setEnd(v.node,v.offset),p.addRange(y))}}}}for(d=[],p=s;p=p.parentNode;)p.nodeType===1&&d.push({element:p,left:p.scrollLeft,top:p.scrollTop});for(typeof s.focus==`function`&&s.focus(),s=0;s<d.length;s++){var b=d[s];b.element.scrollLeft=b.left,b.element.scrollTop=b.top}}_h=!!cp,lp=cp=null}finally{Ju=a,H.p=i,V.T=r}}e.current=t,vd=2}}function sf(){if(vd===2){vd=0;var e=yd,t=bd,n=!!(t.flags&8772);if(t.subtreeFlags&8772||n){n=V.T,V.T=null;var r=H.p;H.p=2;var i=Ju;Ju|=4;try{lu(e,t.alternate,t)}finally{Ju=i,H.p=r,V.T=n}}vd=3}}function cf(){if(vd===4||vd===3){vd=0;var e=Td;Td=null,Ne();var t=yd,n=bd,r=xd,i=wd,a=(r&335544064)===r?10262:10256;if((n.subtreeFlags&a)!==0||(n.flags&a)!==0?vd=5:(vd=0,bd=yd=null,lf(t,t.pendingLanes)),a=t.pendingLanes,a===0&&(_d=null),ft(r),n=n.stateNode,We&&typeof We.onCommitFiberRoot==`function`)try{We.onCommitFiberRoot(Ue,n,void 0,(n.current.flags&128)==128)}catch{}if(i!==null){n=V.T,a=H.p,H.p=2,V.T=null;try{for(var o=t.onRecoverableError,s=0;s<i.length;s++){var c=i[s];o(c.value,{componentStack:c.stack})}}finally{V.T=n,H.p=a}}if(i=Ed,o=Dd,Dd=null,i!==null&&(Ed=null,o===null&&(o=[]),e!==null))for(c=0;c<i.length;c++)n=(0,i[c])(o),n!==void 0&&e.finished.finally(n);xd&3&&uf(),Ef(t),a=t.pendingLanes,r&261930&&a&42?t===kd?Od++:(Od=0,kd=t):(Od=0,kd=null),Df(0,!1)}}function lf(e,t){(e.pooledCacheLanes&=t)===0&&(t=e.pooledCache,t!=null&&(e.pooledCache=null,Ta(t)))}function uf(){return Td!==null&&(Td.skipTransition(),Td=null),of(),sf(),cf(),df()}function df(){if(vd!==5)return!1;var e=yd,t=Sd;Sd=0;var n=ft(xd),r=V.T,i=H.p;try{H.p=32>n?32:n,V.T=null,n=Cd,Cd=null;var a=yd,s=xd;if(vd=0,bd=yd=null,xd=0,Ju&6)throw Error(o(331));var c=Ju;if(Ju|=4,Uu(a.current),Fu(a,a.current,s,n),Ju=c,Df(0,!1),We&&typeof We.onPostCommitFiberRoot==`function`)try{We.onPostCommitFiberRoot(Ue,a)}catch{}return!0}finally{H.p=i,V.T=r,lf(e,t)}}function ff(e,t,n){t=Pi(n,t),t=bc(e.stateNode,t,2),e=oo(e,t,2),e!==null&&(ot(e,2),Ef(e))}function pf(e,t,n){if(e.tag===3)ff(e,e,n);else for(;t!==null;){if(t.tag===3){ff(t,e,n);break}if(t.tag===1){var r=t.stateNode;if(typeof t.type.getDerivedStateFromError==`function`||typeof r.componentDidCatch==`function`&&(_d===null||!_d.has(r))){e=Pi(n,e),n=xc(2),r=oo(t,n,2),r!==null&&(Sc(n,r,t,e),ot(r,2),Ef(r));break}}t=t.return}}function mf(e,t,n){var r=e.pingCache;if(r===null){r=e.pingCache=new qu;var i=new Set;r.set(t,i)}else i=r.get(t),i===void 0&&(i=new Set,r.set(t,i));i.has(n)||(nd=!0,i.add(n),e=hf.bind(null,e,t,n),t.then(e,e))}function hf(e,t,n){var r=e.pingCache;r!==null&&r.delete(t),e.pingedLanes|=e.suspendedLanes&n,e.warmLanes&=~n,Yu===e&&(Zu&n)===n&&(id===4||id===3&&(Zu&62914560)===Zu&&300>Pe()-pd?Ju&2?sd|=n:Bd(e,0):sd|=n,ld===Zu&&(ld=0)),Ef(e)}function gf(e,t){t===0&&(t=it()),e=yi(e,t),e!==null&&(ot(e,t),Ef(e))}function _f(e){var t=e.memoizedState,n=0;t!==null&&(n=t.retryLane),gf(e,n)}function vf(e,t){var n=0;switch(e.tag){case 31:case 13:var r=e.stateNode,i=e.memoizedState;i!==null&&(n=i.retryLane);break;case 19:r=e.stateNode;break;case 22:r=e.stateNode._retryCache;break;default:throw Error(o(314))}r!==null&&r.delete(t),gf(e,n)}function yf(e,t){return Ae(e,t)}var bf=null,xf=null,Sf=!1,Cf=!1,wf=!1,Tf=0;function Ef(e){e!==xf&&e.next===null&&(xf===null?bf=xf=e:xf=xf.next=e),Cf=!0,Sf||(Sf=!0,Nf())}function Df(e,t){if(!wf&&Cf){wf=!0;do for(var n=!1,r=bf;r!==null;){if(!t){if(e!==0){var i=r.pendingLanes;if(i===0)var a=0;else{var o=r.suspendedLanes,s=r.pingedLanes;a=(1<<31-Ke(42|e)+1)-1,a&=i&~(o&~s),a=a&0xc000095?a&0xc000095|1:a?a|2:0}a!==0&&(n=!0,Mf(r,a))}else a=Zu,a=et(r,r===Yu?a:0,r.cancelPendingCommit!==null||r.timeoutHandle!==-1),!(a&3)||tt(r,a)||(n=!0,Mf(r,a))}r=r.next}while(n);wf=!1}}function Of(){kf()}function kf(){Cf=Sf=!1;var e=0;Tf!==0&&gp()&&(e=Tf);for(var t=Pe(),n=null,r=bf;r!==null;){var i=r.next,a=Af(r,t);a===0?(r.next=null,n===null?bf=i:n.next=i,i===null&&(xf=n)):(n=r,(e!==0||a&3)&&(Cf=!0)),r=i}vd!==0&&vd!==5||Df(e,!1),Tf!==0&&(Tf=0)}function Af(e,t){for(var n=e.suspendedLanes,r=e.pingedLanes,i=e.expirationTimes,a=e.pendingLanes&-62914561;0<a;){var o=31-Ke(a),s=1<<o,c=i[o];c===-1?((s&n)===0||(s&r)!==0)&&(i[o]=rt(s,t)):c<=t&&(e.expiredLanes|=s),a&=~s}if(t=Yu,n=Zu,n=et(e,e===t?n:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),r=e.callbackNode,n===0||e===t&&(Qu===2||Qu===9)||e.cancelPendingCommit!==null)return r!==null&&r!==null&&je(r),e.callbackNode=null,e.callbackPriority=0;if(!(n&3)||tt(e,n)){if(t=n&-n,t===e.callbackPriority)return t;switch(r!==null&&je(r),ft(n)){case 2:case 8:n=Le;break;case 32:n=Re;break;case 268435456:n=Be;break;default:n=Re}return r=jf.bind(null,e),n=Ae(n,r),e.callbackPriority=t,e.callbackNode=n,t}return r!==null&&r!==null&&je(r),e.callbackPriority=2,e.callbackNode=null,2}function jf(e,t){if(vd!==0&&vd!==5)return e.callbackNode=null,e.callbackPriority=0,null;var n=e.callbackNode;if(uf()&&e.callbackNode!==n)return null;var r=Zu;return r=et(e,e===Yu?r:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),r===0?null:(Pd(e,r,t),Af(e,Pe()),e.callbackNode!=null&&e.callbackNode===n?jf.bind(null,e):null)}function Mf(e,t){if(uf())return null;Pd(e,t,!0)}function Nf(){xp(function(){Ju&6?Ae(Ie,Of):kf()})}function Pf(){if(Tf===0){var e=ja;e===0&&(e=Xe,Xe<<=1,!(Xe&261888)&&(Xe=256)),Tf=e}return Tf}function Ff(e){return e==null||typeof e==`symbol`||typeof e==`boolean`?null:typeof e==`function`?e:fn(e)}function If(e,t,n,r,i){if(t===`submit`&&n&&n.stateNode===i){var a=Ff((i[_t]||null).action),o=r.submitter;o&&(t=(t=o[_t]||null)?Ff(t.formAction):o.getAttribute(`formAction`),t!==null&&(a=t,o=null));var s=new Mn(`action`,`action`,null,r,i);e.push({event:s,listeners:[{instance:null,listener:function(){if(r.defaultPrevented){if(Tf!==0){var e=new FormData(i,o);Ks(n,{pending:!0,data:e,method:i.method,action:a},null,e)}}else typeof a==`function`&&(s.preventDefault(),e=new FormData(i,o),Ks(n,{pending:!0,data:e,method:i.method,action:a},a,e))},currentTarget:i}]})}}for(var Lf=0;Lf<oi.length;Lf++){var Rf=oi[Lf];si(Rf.toLowerCase(),`on`+(Rf[0].toUpperCase()+Rf.slice(1)))}si(Qr,`onAnimationEnd`),si($r,`onAnimationIteration`),si(ei,`onAnimationStart`),si(`dblclick`,`onDoubleClick`),si(`focusin`,`onFocus`),si(`focusout`,`onBlur`),si(ti,`onTransitionRun`),si(ni,`onTransitionStart`),si(ri,`onTransitionCancel`),si(ii,`onTransitionEnd`),Ft(`onMouseEnter`,[`mouseout`,`mouseover`]),Ft(`onMouseLeave`,[`mouseout`,`mouseover`]),Ft(`onPointerEnter`,[`pointerout`,`pointerover`]),Ft(`onPointerLeave`,[`pointerout`,`pointerover`]),Pt(`onChange`,`change click focusin focusout input keydown keyup selectionchange`.split(` `)),Pt(`onSelect`,`focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange`.split(` `)),Pt(`onBeforeInput`,[`compositionend`,`keypress`,`textInput`,`paste`]),Pt(`onCompositionEnd`,`compositionend focusout keydown keypress keyup mousedown`.split(` `)),Pt(`onCompositionStart`,`compositionstart focusout keydown keypress keyup mousedown`.split(` `)),Pt(`onCompositionUpdate`,`compositionupdate focusout keydown keypress keyup mousedown`.split(` `));var zf=`abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting`.split(` `),Bf=new Set(`beforetoggle cancel close invalid load scroll scrollend toggle`.split(` `).concat(zf));function Vf(e,t){t=!!(t&4);for(var n=0;n<e.length;n++){var r=e[n],i=r.event;r=r.listeners;e:{var a=void 0;if(t)for(var o=r.length-1;0<=o;o--){var s=r[o],c=s.instance,l=s.currentTarget;if(s=s.listener,c!==a&&i.isPropagationStopped())break e;a=s,i.currentTarget=l;try{a(i)}catch(e){fi(e)}i.currentTarget=null,a=c}else for(o=0;o<r.length;o++){if(s=r[o],c=s.instance,l=s.currentTarget,s=s.listener,c!==a&&i.isPropagationStopped())break e;a=s,i.currentTarget=l;try{a(i)}catch(e){fi(e)}i.currentTarget=null,a=c}}}}function Q(e,t){var n=t[yt];n===void 0&&(n=t[yt]=new Set);var r=e+`__bubble`;n.has(r)||(Gf(t,e,2,!1),n.add(r))}function Hf(e,t,n){var r=0;t&&(r|=4),Gf(n,e,r,t)}var Uf=`_reactListening`+Math.random().toString(36).slice(2);function Wf(e){if(!e[Uf]){e[Uf]=!0,Mt.forEach(function(t){t!==`selectionchange`&&(Bf.has(t)||Hf(t,!1,e),Hf(t,!0,e))});var t=e.nodeType===9?e:e.ownerDocument;t===null||t[Uf]||(t[Uf]=!0,Hf(`selectionchange`,!1,t))}}function Gf(e,t,n,r){switch(wh(t)){case 2:var i=vh;break;case 8:i=yh;break;default:i=bh}n=i.bind(null,t,n,e),i=void 0,!Cn||t!==`touchstart`&&t!==`touchmove`&&t!==`wheel`||(i=!0),r?i===void 0?e.addEventListener(t,n,!0):e.addEventListener(t,n,{capture:!0,passive:i}):i===void 0?e.addEventListener(t,n,!1):e.addEventListener(t,n,{passive:i})}function Kf(e,t,n,r,i){var a=r;if(!(t&1)&&!(t&2)&&r!==null)e:for(;;){if(r===null)return;var o=r.tag;if(o===3||o===4){var s=r.stateNode.containerInfo;if(s===i)break;if(o===4)for(o=r.return;o!==null;){var c=o.tag;if((c===3||c===4)&&o.stateNode.containerInfo===i)return;o=o.return}for(;s!==null;){if(o=Et(s),o===null)return;if(c=o.tag,c===5||c===6||c===26||c===27){r=a=o;continue e}s=s.parentNode}}r=r.return}bn(function(){var r=a,i=hn(n),o=[];e:{var s=ai.get(e);if(s!==void 0){var c=Mn,u=e;switch(e){case`keypress`:if(Dn(n)===0)break e;case`keydown`:case`keyup`:c=Yn;break;case`focusin`:u=`focus`,c=Bn;break;case`focusout`:u=`blur`,c=Bn;break;case`beforeblur`:case`afterblur`:c=Bn;break;case`click`:if(n.button===2)break e;case`auxclick`:case`dblclick`:case`mousedown`:case`mousemove`:case`mouseup`:case`mouseout`:case`mouseover`:case`contextmenu`:c=Rn;break;case`drag`:case`dragend`:case`dragenter`:case`dragexit`:case`dragleave`:case`dragover`:case`dragstart`:case`drop`:c=zn;break;case`touchcancel`:case`touchend`:case`touchmove`:case`touchstart`:c=Qn;break;case Qr:case $r:case ei:c=Vn;break;case ii:c=$n;break;case`scroll`:case`scrollend`:c=Nn;break;case`wheel`:c=er;break;case`copy`:case`cut`:case`paste`:c=Hn;break;case`gotpointercapture`:case`lostpointercapture`:case`pointercancel`:case`pointerdown`:case`pointermove`:case`pointerout`:case`pointerover`:case`pointerup`:c=Xn;break;case`submit`:c=Zn;break;case`toggle`:case`beforetoggle`:c=tr}var d=!!(t&4),f=!d&&(e===`scroll`||e===`scrollend`),p=d?s===null?null:s+`Capture`:s;d=[];for(var m=r,h;m!==null;){var g=m;if(h=g.stateNode,g=g.tag,g!==5&&g!==26&&g!==27||h===null||p===null||(g=xn(m,p),g!=null&&d.push(qf(m,g,h))),f)break;m=m.return}0<d.length&&(s=new c(s,u,null,n,i),o.push({event:s,listeners:d}))}}if(!(t&7)){e:{if(c=e===`mouseover`||e===`pointerover`,s=e===`mouseout`||e===`pointerout`,c&&n!==mn&&(u=n.relatedTarget||n.fromElement)&&(Et(u)||u[vt]))break e;(s||c)&&(u=i.window===i?i:(c=i.ownerDocument)?c.defaultView||c.parentWindow:window,s?(c=n.relatedTarget||n.toElement,s=r,c=c?Et(c):null,c!==null&&(f=l(c),d=c.tag,c!==f||d!==5&&d!==27&&d!==6)&&(c=null)):(s=null,c=r),s!==c&&(d=Rn,g=`onMouseLeave`,p=`onMouseEnter`,m=`mouse`,(e===`pointerout`||e===`pointerover`)&&(d=Xn,g=`onPointerLeave`,p=`onPointerEnter`,m=`pointer`),f=s==null?u:Ot(s),h=c==null?u:Ot(c),u=new d(g,m+`leave`,s,n,i),u.target=f,u.relatedTarget=h,g=null,Et(i)===r&&(d=new d(p,m+`enter`,c,n,i),d.target=h,d.relatedTarget=f,g=d),f=g,d=s&&c?E(s,c,Yf):null,s!==null&&Xf(o,u,s,d,!1),c!==null&&f!==null&&Xf(o,f,c,d,!0)))}e:{if(s=r?Ot(r):window,c=s.nodeName&&s.nodeName.toLowerCase(),c===`select`||c===`input`&&s.type===`file`)var _=xr;else if(hr(s)){if(Sr)_=jr;else{_=kr;var v=Or}}else c=s.nodeName,!c||c.toLowerCase()!==`input`||s.type!==`checkbox`&&s.type!==`radio`?r&&ln(r.elementType)&&(_=xr):_=Ar;if(_&&=_(e,r)){gr(o,_,n,i);break e}v&&v(e,s,r)}switch(v=r?Ot(r):window,e){case`focusin`:(hr(v)||v.contentEditable===`true`)&&(Hr=v,Ur=r,Wr=null);break;case`focusout`:Wr=Ur=Hr=null;break;case`mousedown`:Gr=!0;break;case`contextmenu`:case`mouseup`:case`dragend`:Gr=!1,Kr(o,n,i);break;case`selectionchange`:if(Vr)break;case`keydown`:case`keyup`:Kr(o,n,i)}var y;if(rr)e:{switch(e){case`compositionstart`:var b=`onCompositionStart`;break e;case`compositionend`:b=`onCompositionEnd`;break e;case`compositionupdate`:b=`onCompositionUpdate`;break e}b=void 0}else dr?lr(e,n)&&(b=`onCompositionEnd`):e===`keydown`&&n.keyCode===229&&(b=`onCompositionStart`);b&&(or&&n.locale!==`ko`&&(dr||b!==`onCompositionStart`?b===`onCompositionEnd`&&dr&&(y=K()):(G=i,Tn=`value`in G?G.value:G.textContent,dr=!0)),v=Jf(r,b),0<v.length&&(b=new Un(b,e,null,n,i),o.push({event:b,listeners:v}),y?b.data=y:(y=ur(n),y!==null&&(b.data=y)))),(y=ar?fr(e,n):pr(e,n))&&(b=Jf(r,`onBeforeInput`),0<b.length&&(v=new Un(`onBeforeInput`,`beforeinput`,null,n,i),o.push({event:v,listeners:b}),v.data=y)),If(o,e,r,n,i)}Vf(o,t)})}function qf(e,t,n){return{instance:e,listener:t,currentTarget:n}}function Jf(e,t){for(var n=t+`Capture`,r=[];e!==null;){var i=e,a=i.stateNode;if(i=i.tag,i!==5&&i!==26&&i!==27||a===null||(i=xn(e,n),i!=null&&r.unshift(qf(e,i,a)),i=xn(e,t),i!=null&&r.push(qf(e,i,a))),e.tag===3)return r;e=e.return}return[]}function Yf(e){if(e===null)return null;do e=e.return;while(e&&e.tag!==5&&e.tag!==27);return e||null}function Xf(e,t,n,r,i){for(var a=t._reactName,o=[];n!==null&&n!==r;){var s=n,c=s.alternate,l=s.stateNode;if(s=s.tag,c!==null&&c===r)break;s!==5&&s!==26&&s!==27||l===null||(c=l,i?(l=xn(n,a),l!=null&&o.unshift(qf(n,l,c))):i||(l=xn(n,a),l!=null&&o.push(qf(n,l,c)))),n=n.return}o.length!==0&&e.push({event:t,listeners:o})}var Zf=/\r\n?/g,Qf=/\u0000|\uFFFD/g;function $f(e){return(typeof e==`string`?e:``+e).replace(Zf,`
`).replace(Qf,``)}function ep(e,t){return t=$f(t),$f(e)===t}function tp(e,t,n,r,i,a){switch(n){case`children`:if(typeof r==`string`)t===`body`||t===`textarea`&&r===``||an(e,r);else if(typeof r==`number`||typeof r==`bigint`)t!==`body`&&an(e,``+r);else return;break;case`className`:Ut(e,`class`,r);break;case`tabIndex`:Ut(e,`tabindex`,r);break;case`dir`:case`role`:case`viewBox`:case`width`:case`height`:Ut(e,n,r);break;case`style`:cn(e,r,a);return;case`data`:if(t!==`object`){Ut(e,`data`,r);break}case`src`:case`href`:if(r===``&&(t!==`a`||n!==`href`)||r==null||typeof r==`function`||typeof r==`symbol`||typeof r==`boolean`){e.removeAttribute(n);break}r=fn(r),e.setAttribute(n,r);break;case`action`:case`formAction`:if(typeof r==`function`){e.setAttribute(n,`javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')`);break}if(typeof a==`function`&&(n===`formAction`?(t!==`input`&&tp(e,t,`name`,i.name,i,null),tp(e,t,`formEncType`,i.formEncType,i,null),tp(e,t,`formMethod`,i.formMethod,i,null),tp(e,t,`formTarget`,i.formTarget,i,null)):(tp(e,t,`encType`,i.encType,i,null),tp(e,t,`method`,i.method,i,null),tp(e,t,`target`,i.target,i,null))),r==null||typeof r==`symbol`||typeof r==`boolean`){e.removeAttribute(n);break}r=fn(r),e.setAttribute(n,r);break;case`onClick`:r!=null&&(e.onclick=pn);return;case`onScroll`:r!=null&&Q(`scroll`,e);return;case`onScrollEnd`:r!=null&&Q(`scrollend`,e);return;case`dangerouslySetInnerHTML`:if(r!=null){if(typeof r!=`object`||!(`__html`in r))throw Error(o(61));if(n=r.__html,n!=null){if(i.children!=null)throw Error(o(60));a?.__html!==n&&(e.innerHTML=n)}}break;case`multiple`:e.multiple=r&&typeof r!=`function`&&typeof r!=`symbol`;break;case`muted`:e.muted=r&&typeof r!=`function`&&typeof r!=`symbol`;break;case`suppressContentEditableWarning`:case`suppressHydrationWarning`:case`defaultValue`:case`defaultChecked`:case`innerHTML`:case`ref`:case`autoFocus`:break;case`xlinkHref`:if(r==null||typeof r==`function`||typeof r==`boolean`||typeof r==`symbol`){e.removeAttribute(`xlink:href`);break}n=fn(r),e.setAttributeNS(`http://www.w3.org/1999/xlink`,`xlink:href`,n);break;case`contentEditable`:case`spellCheck`:case`draggable`:case`value`:case`autoReverse`:case`externalResourcesRequired`:case`focusable`:case`preserveAlpha`:r!=null&&typeof r!=`function`&&typeof r!=`symbol`?e.setAttribute(n,r):e.removeAttribute(n);break;case`inert`:case`allowFullScreen`:case`async`:case`autoPlay`:case`controls`:case`credentialless`:case`default`:case`defer`:case`disabled`:case`disablePictureInPicture`:case`disableRemotePlayback`:case`formNoValidate`:case`hidden`:case`loop`:case`noModule`:case`noValidate`:case`open`:case`playsInline`:case`readOnly`:case`required`:case`reversed`:case`scoped`:case`seamless`:case`itemScope`:r&&typeof r!=`function`&&typeof r!=`symbol`?e.setAttribute(n,``):e.removeAttribute(n);break;case`capture`:case`download`:!0===r?e.setAttribute(n,``):!1!==r&&r!=null&&typeof r!=`function`&&typeof r!=`symbol`?e.setAttribute(n,r):e.removeAttribute(n);break;case`cols`:case`rows`:case`size`:case`span`:r!=null&&typeof r!=`function`&&typeof r!=`symbol`&&!isNaN(r)&&1<=r?e.setAttribute(n,r):e.removeAttribute(n);break;case`rowSpan`:case`start`:r==null||typeof r==`function`||typeof r==`symbol`||isNaN(r)?e.removeAttribute(n):e.setAttribute(n,r);break;case`popover`:Q(`beforetoggle`,e),Q(`toggle`,e),Ht(e,`popover`,r);break;case`xlinkActuate`:Wt(e,`http://www.w3.org/1999/xlink`,`xlink:actuate`,r);break;case`xlinkArcrole`:Wt(e,`http://www.w3.org/1999/xlink`,`xlink:arcrole`,r);break;case`xlinkRole`:Wt(e,`http://www.w3.org/1999/xlink`,`xlink:role`,r);break;case`xlinkShow`:Wt(e,`http://www.w3.org/1999/xlink`,`xlink:show`,r);break;case`xlinkTitle`:Wt(e,`http://www.w3.org/1999/xlink`,`xlink:title`,r);break;case`xlinkType`:Wt(e,`http://www.w3.org/1999/xlink`,`xlink:type`,r);break;case`xmlBase`:Wt(e,`http://www.w3.org/XML/1998/namespace`,`xml:base`,r);break;case`xmlLang`:Wt(e,`http://www.w3.org/XML/1998/namespace`,`xml:lang`,r);break;case`xmlSpace`:Wt(e,`http://www.w3.org/XML/1998/namespace`,`xml:space`,r);break;case`is`:Ht(e,`is`,r);break;case`innerText`:case`textContent`:return;default:if(!(2<n.length)||n[0]!==`o`&&n[0]!==`O`||n[1]!==`n`&&n[1]!==`N`)n=un.get(n)||n,Ht(e,n,r);else return}Bt=!0}function np(e,t,n,r,i,a){switch(n){case`style`:cn(e,r,a);return;case`dangerouslySetInnerHTML`:if(r!=null){if(typeof r!=`object`||!(`__html`in r))throw Error(o(61));if(n=r.__html,n!=null){if(i.children!=null)throw Error(o(60));a?.__html!==n&&(e.innerHTML=n)}}break;case`children`:if(typeof r==`string`)an(e,r);else if(typeof r==`number`||typeof r==`bigint`)an(e,``+r);else return;break;case`onScroll`:r!=null&&Q(`scroll`,e);return;case`onScrollEnd`:r!=null&&Q(`scrollend`,e);return;case`onClick`:r!=null&&(e.onclick=pn);return;case`suppressContentEditableWarning`:case`suppressHydrationWarning`:case`innerHTML`:case`ref`:case`innerText`:case`textContent`:return;default:if(!Nt.hasOwnProperty(n))e:{if(n[0]===`o`&&n[1]===`n`&&(i=n.endsWith(`Capture`),a=n.slice(2,i?n.length-7:void 0),t=e[_t]||null,t=t==null?null:t[n],typeof t==`function`&&e.removeEventListener(a,t,i),typeof r==`function`)){typeof t!=`function`&&t!==null&&(n in e?e[n]=null:e.hasAttribute(n)&&e.removeAttribute(n)),e.addEventListener(a,r,i);break e}Bt=!0,n in e?e[n]=r:!0===r?e.setAttribute(n,``):Ht(e,n,r)}return}Bt=!0}function rp(e,t,n){switch(t){case`div`:case`span`:case`svg`:case`path`:case`a`:case`g`:case`p`:case`li`:break;case`img`:Q(`error`,e),Q(`load`,e);var r=!1,i=!1,a;for(a in n)if(n.hasOwnProperty(a)){var s=n[a];if(s!=null)switch(a){case`src`:r=!0;break;case`srcSet`:i=!0;break;case`children`:case`dangerouslySetInnerHTML`:throw Error(o(137,t));default:tp(e,t,a,s,n,null)}}i&&tp(e,t,`srcSet`,n.srcSet,n,null),r&&tp(e,t,`src`,n.src,n,null);return;case`input`:Q(`invalid`,e);var c=a=s=i=null,l=null,u=null;for(r in n)if(n.hasOwnProperty(r)){var d=n[r];if(d!=null)switch(r){case`name`:i=d;break;case`type`:s=d;break;case`checked`:l=d;break;case`defaultChecked`:u=d;break;case`value`:a=d;break;case`defaultValue`:c=d;break;case`children`:case`dangerouslySetInnerHTML`:if(d!=null)throw Error(o(137,t));break;default:tp(e,t,r,d,n,null)}}$t(e,a,c,l,u,s,i,!1);return;case`select`:for(i in Q(`invalid`,e),r=s=a=null,n)if(n.hasOwnProperty(i)&&(c=n[i],c!=null))switch(i){case`value`:a=c;break;case`defaultValue`:s=c;break;case`multiple`:r=c;default:tp(e,t,i,c,n,null)}t=a,n=s,e.multiple=!!r,t==null?n!=null&&tn(e,!!r,n,!0):tn(e,!!r,t,!1);return;case`textarea`:for(s in Q(`invalid`,e),a=i=r=null,n)if(n.hasOwnProperty(s)&&(c=n[s],c!=null))switch(s){case`value`:r=c;break;case`defaultValue`:i=c;break;case`children`:a=c;break;case`dangerouslySetInnerHTML`:if(c!=null)throw Error(o(91));break;default:tp(e,t,s,c,n,null)}rn(e,r,i,a);return;case`option`:for(l in n)n.hasOwnProperty(l)&&(r=n[l],r!=null)&&(l===`selected`?e.selected=r&&typeof r!=`function`&&typeof r!=`symbol`:tp(e,t,l,r,n,null));return;case`dialog`:Q(`beforetoggle`,e),Q(`toggle`,e),Q(`cancel`,e),Q(`close`,e);break;case`iframe`:case`object`:Q(`load`,e);break;case`video`:case`audio`:for(r=0;r<zf.length;r++)Q(zf[r],e);break;case`image`:Q(`error`,e),Q(`load`,e);break;case`details`:Q(`toggle`,e);break;case`embed`:case`source`:case`link`:Q(`error`,e),Q(`load`,e);case`area`:case`base`:case`br`:case`col`:case`hr`:case`keygen`:case`meta`:case`param`:case`track`:case`wbr`:case`menuitem`:for(u in n)if(n.hasOwnProperty(u)&&(r=n[u],r!=null))switch(u){case`children`:case`dangerouslySetInnerHTML`:throw Error(o(137,t));default:tp(e,t,u,r,n,null)}return;default:if(ln(t)){for(d in n)n.hasOwnProperty(d)&&(r=n[d],r!==void 0&&np(e,t,d,r,n,void 0));return}}for(c in n)n.hasOwnProperty(c)&&(r=n[c],r!=null&&tp(e,t,c,r,n,null))}var ip={};function ap(e,t,n,r){switch(t){case`div`:case`span`:case`svg`:case`path`:case`a`:case`g`:case`p`:case`li`:break;case`input`:var i=null,a=null,s=null,c=null,l=null,u=null,d=null;for(m in n){var f=n[m];if(n.hasOwnProperty(m)&&f!=null)switch(m){case`checked`:case`value`:break;case`defaultValue`:l=f;default:r.hasOwnProperty(m)||tp(e,t,m,null,r,f)}}for(var p in r){var m=r[p];if(f=n[p],r.hasOwnProperty(p)&&(m!=null||f!=null))switch(p){case`type`:m!==f&&(Bt=!0),a=m;break;case`name`:m!==f&&(Bt=!0),i=m;break;case`checked`:m!==f&&(Bt=!0),u=m;break;case`defaultChecked`:m!==f&&(Bt=!0),d=m;break;case`value`:m!==f&&(Bt=!0),s=m;break;case`defaultValue`:m!==f&&(Bt=!0),c=m;break;case`children`:case`dangerouslySetInnerHTML`:if(m!=null)throw Error(o(137,t));break;default:m!==f&&tp(e,t,p,m,r,f)}}Qt(e,s,c,l,u,d,a,i);return;case`select`:for(a in m=s=c=p=null,n)if(l=n[a],n.hasOwnProperty(a)&&l!=null)switch(a){case`value`:break;case`multiple`:m=l;default:r.hasOwnProperty(a)||tp(e,t,a,null,r,l)}for(i in r)if(a=r[i],l=n[i],r.hasOwnProperty(i)&&(a!=null||l!=null))switch(i){case`value`:a!==l&&(Bt=!0),p=a;break;case`defaultValue`:a!==l&&(Bt=!0),c=a;break;case`multiple`:a!==l&&(Bt=!0),s=a;default:a!==l&&tp(e,t,i,a,r,l)}t=c,n=s,r=m,p==null?!!r!=!!n&&(t==null?tn(e,!!n,n?[]:``,!1):tn(e,!!n,t,!0)):tn(e,!!n,p,!1);return;case`textarea`:for(c in m=p=null,n)if(i=n[c],n.hasOwnProperty(c)&&i!=null&&!r.hasOwnProperty(c))switch(c){case`value`:case`children`:break;default:tp(e,t,c,null,r,i)}for(s in r)if(i=r[s],a=n[s],r.hasOwnProperty(s)&&(i!=null||a!=null))switch(s){case`value`:i!==a&&(Bt=!0),p=i;break;case`defaultValue`:i!==a&&(Bt=!0),m=i;break;case`children`:break;case`dangerouslySetInnerHTML`:if(i!=null)throw Error(o(91));break;default:i!==a&&tp(e,t,s,i,r,a)}nn(e,p,m);return;case`option`:for(var h in n)p=n[h],n.hasOwnProperty(h)&&p!=null&&!r.hasOwnProperty(h)&&(h===`selected`?e.selected=!1:tp(e,t,h,null,r,p));for(l in r)p=r[l],m=n[l],r.hasOwnProperty(l)&&p!==m&&(p!=null||m!=null)&&(l===`selected`?(p!==m&&(Bt=!0),e.selected=p&&typeof p!=`function`&&typeof p!=`symbol`):tp(e,t,l,p,r,m));return;case`img`:case`link`:case`area`:case`base`:case`br`:case`col`:case`embed`:case`hr`:case`keygen`:case`meta`:case`param`:case`source`:case`track`:case`wbr`:case`menuitem`:for(var g in n)p=n[g],n.hasOwnProperty(g)&&p!=null&&!r.hasOwnProperty(g)&&tp(e,t,g,null,r,p);for(u in r)if(p=r[u],m=n[u],r.hasOwnProperty(u)&&p!==m&&(p!=null||m!=null))switch(u){case`children`:case`dangerouslySetInnerHTML`:if(p!=null)throw Error(o(137,t));break;default:tp(e,t,u,p,r,m)}return;default:if(ln(t)){for(var _ in n)p=n[_],n.hasOwnProperty(_)&&p!==void 0&&!r.hasOwnProperty(_)&&np(e,t,_,void 0,r,p);for(d in r)p=r[d],m=n[d],!r.hasOwnProperty(d)||p===m||p===void 0&&m===void 0||np(e,t,d,p,r,m);return}}for(var v in n)p=n[v],n.hasOwnProperty(v)&&p!=null&&!r.hasOwnProperty(v)&&tp(e,t,v,null,r,p);for(f in r)p=r[f],m=n[f],!r.hasOwnProperty(f)||p===m||p==null&&m==null||tp(e,t,f,p,r,m)}function op(e){switch(e){case`css`:case`script`:case`font`:case`img`:case`image`:case`input`:case`link`:return!0;default:return!1}}function sp(){if(typeof performance.getEntriesByType==`function`){for(var e=0,t=0,n=performance.getEntriesByType(`resource`),r=0;r<n.length;r++){var i=n[r],a=i.transferSize,o=i.initiatorType,s=i.duration;if(a&&s&&op(o)){for(o=0,s=i.responseEnd,r+=1;r<n.length;r++){var c=n[r],l=c.startTime;if(l>s)break;var u=c.transferSize,d=c.initiatorType;u&&op(d)&&(c=c.responseEnd,o+=u*(c<s?1:(s-l)/(c-l)))}if(--r,t+=8*(a+o)/(i.duration/1e3),e++,10<e)break}}if(0<e)return t/e/1e6}return navigator.connection&&(e=navigator.connection.downlink,typeof e==`number`)?e:5}var cp=null,lp=null;function up(e){return e.nodeType===9?e:e.ownerDocument}function dp(e){switch(e){case`http://www.w3.org/2000/svg`:return 1;case`http://www.w3.org/1998/Math/MathML`:return 2;default:return 0}}function fp(e,t){if(e===0)switch(t){case`svg`:return 1;case`math`:return 2;default:return 0}return e===1&&t===`foreignObject`?0:e}function pp(e,t,n,r){return n=up(n).createElement(e),n[gt]=r,n[_t]=t,rp(n,e,t),At(n),n}function mp(e,t){return e===`textarea`||e===`noscript`||typeof t.children==`string`||typeof t.children==`number`||typeof t.children==`bigint`||typeof t.dangerouslySetInnerHTML==`object`&&t.dangerouslySetInnerHTML!==null&&t.dangerouslySetInnerHTML.__html!=null}var hp=null;function gp(){var e=window.event;return e&&e.type===`popstate`?e!==hp&&(hp=e,!0):(hp=null,!1)}var _p=typeof setTimeout==`function`?setTimeout:void 0,vp=typeof clearTimeout==`function`?clearTimeout:void 0,yp=typeof Promise==`function`?Promise:void 0,bp=typeof requestAnimationFrame==`function`?requestAnimationFrame:_p,xp=typeof queueMicrotask==`function`?queueMicrotask:yp===void 0?_p:function(e){return yp.resolve(null).then(e).catch(Sp)};function Sp(e){setTimeout(function(){throw e})}function Cp(e){return e===`head`}function wp(e,t){var n=t,r=0;do{var i=n.nextSibling;if(e.removeChild(n),i&&i.nodeType===8){if(n=i.data,n===`/$`||n===`/&`){if(r===0){e.removeChild(i),Uh(t);return}r--}else if(n===`$`||n===`$?`||n===`$~`||n===`$!`||n===`&`)r++;else if(n===`html`)vm(e.ownerDocument.documentElement);else if(n===`head`){n=e.ownerDocument.head,vm(n);for(var a=n.firstChild;a;){var o=a.nextSibling,s=a.nodeName;a[Ct]||s===`SCRIPT`||s===`STYLE`||s===`LINK`&&a.rel.toLowerCase()===`stylesheet`||n.removeChild(a),a=o}}else n===`body`&&vm(e.ownerDocument.body)}n=i}while(n);Uh(t)}function Tp(e,t){var n=e;e=0;do{var r=n.nextSibling;if(n.nodeType===1?t?(n._stashedDisplay=n.style.display,n.style.display=`none`):(n.style.display=n._stashedDisplay||``,n.getAttribute(`style`)===``&&n.removeAttribute(`style`)):n.nodeType===3&&(t?(n._stashedText=n.nodeValue,n.nodeValue=``):n.nodeValue=n._stashedText||``),r&&r.nodeType===8){if(n=r.data,n===`/$`){if(e===0)break;e--}else n!==`$`&&n!==`$?`&&n!==`$~`&&n!==`$!`||e++}n=r}while(n)}function Ep(e,t,n){if(t=CSS.escape(t)===t?t:`r-`+btoa(t).replace(/=/g,``),e.style.viewTransitionName=t,n!=null&&(e.style.viewTransitionClass=n),n=getComputedStyle(e),n.display===`inline`){if(t=e.getClientRects(),t.length===1)var r=1;else for(var i=r=0;i<t.length;i++){var a=t[i];0<a.width&&0<a.height&&r++}r===1&&(e=e.style,e.display=t.length===1?`inline-block`:`block`,e.marginTop=`-`+n.paddingTop,e.marginBottom=`-`+n.paddingBottom)}}function Dp(e,t){e=e.style,t=t.style;var n=t==null?null:t.hasOwnProperty(`viewTransitionName`)?t.viewTransitionName:t.hasOwnProperty(`view-transition-name`)?t[`view-transition-name`]:null;e.viewTransitionName=n==null||typeof n==`boolean`?``:(``+n).trim(),n=t==null?null:t.hasOwnProperty(`viewTransitionClass`)?t.viewTransitionClass:t.hasOwnProperty(`view-transition-class`)?t[`view-transition-class`]:null,e.viewTransitionClass=n==null||typeof n==`boolean`?``:(``+n).trim(),e.display===`inline-block`&&(t==null?e.display=e.margin=``:(n=t.display,e.display=n==null||typeof n==`boolean`?``:n,n=t.margin,n==null?(n=t.hasOwnProperty(`marginTop`)?t.marginTop:t[`margin-top`],e.marginTop=n==null||typeof n==`boolean`?``:n,t=t.hasOwnProperty(`marginBottom`)?t.marginBottom:t[`margin-bottom`],e.marginBottom=t==null||typeof t==`boolean`?``:t):e.margin=n))}function Op(e,t,n){return n=n.ownerDocument.defaultView,{rect:e,abs:t.position===`absolute`||t.position===`fixed`,clip:t.clipPath!==`none`||t.overflow!==`visible`||t.filter!==`none`||t.mask!==`none`||t.mask!==`none`||t.borderRadius!==`0px`,view:0<=e.bottom&&0<=e.right&&e.top<=n.innerHeight&&e.left<=n.innerWidth}}function kp(e){return Op(e.getBoundingClientRect(),getComputedStyle(e),e)}function Ap(e){var t=e.getBoundingClientRect();t=new DOMRect(t.x+2e4,t.y+2e4,t.width,t.height);var n=getComputedStyle(e);return Op(t,n,e)}function jp(e){return e.documentElement.clientHeight}function Mp(e){this.addEventListener(`load`,e),this.addEventListener(`error`,e)}function Np(e,t,n,r,i,a,o,s,c){var l=t.nodeType===9?t:t.ownerDocument;try{var u=l.startViewTransition({update:function(){var t=l.defaultView,n=t.navigation&&t.navigation.transition,o=l.fonts.status;r();var s=[];if(o===`loaded`&&(jp(l),l.fonts.status===`loading`&&s.push(l.fonts.ready)),o=s.length,e!==null)for(var c=e.suspenseyImages,u=0,d=0;d<c.length;d++){var f=c[d];if(!f.complete){var p=f.getBoundingClientRect();if(0<p.bottom&&0<p.right&&p.top<t.innerHeight&&p.left<t.innerWidth){if(u+=Zm(f),u>eh){s.length=o;break}f=new Promise(Mp.bind(f)),s.push(f)}}}if(0<s.length)return t=Promise.race([Promise.all(s),new Promise(function(e){return setTimeout(e,500)})]).then(i,i),(n?Promise.allSettled([n.finished,t]):t).then(a,a);if(i(),n)return n.finished.then(a,a);a()},types:n});l.__reactViewTransition=u;var d=[];return u.ready.then(function(){for(var e=l.documentElement.getAnimations({subtree:!0}),t=0;t<e.length;t++){var n=e[t],r=n.effect,i=r.pseudoElement;if(i!=null&&i.startsWith(`::view-transition`)){d.push(n),n=r.getKeyframes();for(var a=i=void 0,s=!0,c=0;c<n.length;c++){var u=n[c],f=u.width;if(i===void 0)i=f;else if(i!==f){s=!1;break}if(f=u.height,a===void 0)a=f;else if(a!==f){s=!1;break}delete u.width,delete u.height,u.transform===`none`&&delete u.transform}s&&i!==void 0&&a!==void 0&&(r.setKeyframes(n),s=getComputedStyle(r.target,r.pseudoElement),s.width!==i||s.height!==a)&&(s=n[0],s.width=i,s.height=a,s=n[n.length-1],s.width=i,s.height=a,r.setKeyframes(n))}}o()},function(e){l.__reactViewTransition===u&&(l.__reactViewTransition=null);try{if(typeof e==`object`&&e)switch(e.name){case`InvalidStateError`:(e.message===`View transition was skipped because document visibility state is hidden.`||e.message===`Skipping view transition because document visibility state has become hidden.`||e.message===`Skipping view transition because viewport size changed.`||e.message===`Transition was aborted because of invalid state`)&&(e=null)}e!==null&&c(e)}finally{r(),i(),o()}}),u.finished.finally(function(){for(var e=0;e<d.length;e++)d[e].cancel();l.__reactViewTransition===u&&(l.__reactViewTransition=null),s()}),u}catch{return r(),i(),o(),null}}function Pp(e,t){this._scope=document.documentElement,this._selector=`::view-transition-`+e+`(`+t+`)`}Pp.prototype.animate=function(e,t){return t=typeof t==`number`?{duration:t}:D({},t),t.pseudoElement=this._selector,this._scope.animate(e,t)},Pp.prototype.getAnimations=function(){for(var e=this._scope,t=this._selector,n=e.getAnimations({subtree:!0}),r=[],i=0;i<n.length;i++){var a=n[i].effect;a!==null&&a.target===e&&a.pseudoElement===t&&r.push(n[i])}return r},Pp.prototype.getComputedStyle=function(){return getComputedStyle(this._scope,this._selector)};function Fp(e){return{name:e,group:new Pp(`group`,e),imagePair:new Pp(`image-pair`,e),old:new Pp(`old`,e),new:new Pp(`new`,e)}}function Ip(e){this._fragmentFiber=e,this._observers=this._eventListeners=null}Ip.prototype.addEventListener=function(e,t,n){var r=null,i=null;if(!(n!=null&&typeof n!=`boolean`&&(r=n.signal||null,r!==null&&r.aborted))){this._eventListeners===null&&(this._eventListeners=[]);var a=this._eventListeners;if(Vp(a,e,t,n)===-1){var o=this,s=t;n!=null&&typeof n!=`boolean`&&!0===n.once&&(s=function(r){o.removeEventListener(e,t,n),typeof t==`function`?t.call(this,r):t.handleEvent(r)}),r!==null&&(i=o.removeEventListener.bind(o,e,t,n),r.addEventListener(`abort`,i,{once:!0}),i=r.removeEventListener.bind(r,`abort`,i)),r=zp(n),a.push({type:e,listener:t,optionsOrUseCapture:n,attachedListener:s,cleanup:i}),h(this._fragmentFiber.child,!1,Lp,e,s,r)}this._eventListeners=a}};function Lp(e,t,n,r){return b(e).addEventListener(t,n,r),!1}Ip.prototype.removeEventListener=function(e,t,n){var r=this._eventListeners;if(r!==null&&(t=Vp(r,e,t,n),t!==-1)){var i=r[t];n=i.attachedListener;var a=i.cleanup;i=zp(i.optionsOrUseCapture),h(this._fragmentFiber.child,!1,Rp,e,n,i),r.splice(t,1),a!==null&&a()}};function Rp(e,t,n,r){return b(e).removeEventListener(t,n,r),!1}function zp(e){return e!=null&&typeof e!=`boolean`&&(!0===e.once||e.signal instanceof AbortSignal)?{capture:e.capture,passive:e.passive}:e}function Bp(e){return e==null?`c=0`:typeof e==`boolean`?`c=`+(e?`1`:`0`):`c=`+(e.capture?`1`:`0`)}function Vp(e,t,n,r){if(e.length===0)return-1;r=Bp(r);for(var i=0;i<e.length;i++){var a=e[i];if(a.type===t&&a.listener===n&&Bp(a.optionsOrUseCapture)===r)return i}return-1}Ip.prototype.dispatchEvent=function(e){var t=g(this._fragmentFiber);if(t===null)return!0;t=b(t);var n=this._eventListeners;if(n!==null&&0<n.length||!e.bubbles){var r=t.nodeType===9?t.createComment(``):document.createTextNode(``);if(n)for(var i=0;i<n.length;i++){var a=n[i];r.addEventListener(a.type,a.attachedListener,zp(a.optionsOrUseCapture))}if(t.appendChild(r),e=r.dispatchEvent(e),n)for(i=0;i<n.length;i++)a=n[i],r.removeEventListener(a.type,a.attachedListener,zp(a.optionsOrUseCapture));return t.removeChild(r),e}return t.dispatchEvent(e)},Ip.prototype.focus=function(e){h(this._fragmentFiber.child,!0,Hp,e,void 0,void 0)};function Hp(e,t){return e.tag!==6&&(e=b(e),mm(e,t))}Ip.prototype.focusLast=function(e){var t=[];h(this._fragmentFiber.child,!0,Up,t,void 0,void 0);for(var n=t.length-1;0<=n&&!Hp(t[n],e);n--);};function Up(e,t){return t.push(e),!1}Ip.prototype.blur=function(){var e=g(this._fragmentFiber);e!==null&&(e=b(e),e=up(e).activeElement,e!==null&&h(this._fragmentFiber.child,!1,Wp,e,void 0,void 0))};function Wp(e,t){return e.tag!==6&&(e=b(e),e===t||e.contains(t)?(t.blur(),!0):!1)}Ip.prototype.observeUsing=function(e){this._observers===null&&(this._observers=new Set),this._observers.add(e),h(this._fragmentFiber.child,!1,Gp,e,void 0,void 0)};function Gp(e,t){return e.tag===6||(e=b(e),t.observe(e)),!1}Ip.prototype.unobserveUsing=function(e){var t=this._observers;if(t!==null&&t.has(e)){t.delete(e),h(this._fragmentFiber.child,!1,Kp,e,void 0,void 0);for(var n=t=0;n<qp.length;n++){var r=qp[n];r.fragmentInstance===this&&r.observer===e?e.unobserve(r.instance):qp[t++]=r}qp.length=t}};function Kp(e,t){return e.tag===6||(e=b(e),t.unobserve(e)),!1}var qp=[],Jp=!1;function Yp(e,t,n){qp.push({fragmentInstance:e,observer:t,instance:n}),Jp||(Jp=!0,hm(function(){Jp=!1;var e=qp;qp=[];for(var t=0;t<e.length;t++){var n=e[t];n.observer.unobserve(n.instance)}}))}Ip.prototype.getClientRects=function(){var e=[];return h(this._fragmentFiber.child,!1,Xp,e,void 0,void 0),e};function Xp(e,t){if(e.tag===6){e=e.stateNode;var n=e.ownerDocument.createRange();n.selectNodeContents(e),t.push.apply(t,n.getClientRects())}else e=b(e),t.push.apply(t,e.getClientRects());return!1}Ip.prototype.getRootNode=function(e){var t=g(this._fragmentFiber);return t===null?this:b(t).getRootNode(e)},Ip.prototype.compareDocumentPosition=function(e){var t=g(this._fragmentFiber);if(t===null)return Node.DOCUMENT_POSITION_DISCONNECTED;var n=[];h(this._fragmentFiber.child,!1,Up,n,void 0,void 0);var r=b(t);if(n.length===0){if(n=r,_(this._fragmentFiber)){e:{for(t=this._fragmentFiber.return;t!==null;){if(t.tag===4){t=t.stateNode.containerInfo;break e}if(t.tag===3||t.tag===5||t.tag===27)break;t=t.return}t=null}t!=null&&(n=t)}t=this._fragmentFiber;var i=r=n.compareDocumentPosition(e);return n===e?i=Node.DOCUMENT_POSITION_CONTAINS:r&Node.DOCUMENT_POSITION_CONTAINED_BY&&(n=v(t)[1],n===null?i=Node.DOCUMENT_POSITION_PRECEDING:(e=b(n).compareDocumentPosition(e),i=e===0||e&Node.DOCUMENT_POSITION_FOLLOWING?Node.DOCUMENT_POSITION_FOLLOWING:Node.DOCUMENT_POSITION_PRECEDING)),i|=Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC}t=b(n[0]),i=b(n[n.length-1]);var a=_(this._fragmentFiber)?t.parentElement:r;if(a==null)return Node.DOCUMENT_POSITION_DISCONNECTED;r=a.compareDocumentPosition(t)&Node.DOCUMENT_POSITION_CONTAINED_BY,a=a.compareDocumentPosition(i)&Node.DOCUMENT_POSITION_CONTAINED_BY;var o=t.compareDocumentPosition(e),s=i.compareDocumentPosition(e),c=o&Node.DOCUMENT_POSITION_CONTAINED_BY||s&Node.DOCUMENT_POSITION_CONTAINED_BY;return s=r&&a&&o&Node.DOCUMENT_POSITION_FOLLOWING&&s&Node.DOCUMENT_POSITION_PRECEDING,t=r&&t===e||a&&i===e||c||s?Node.DOCUMENT_POSITION_CONTAINED_BY:!r&&t===e||!a&&i===e?Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC:o,t&Node.DOCUMENT_POSITION_DISCONNECTED||t&Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC||Zp(t,this._fragmentFiber,n[0],n[n.length-1],e)?t:Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC};function Zp(e,t,n,r,i){var a=Et(i);if(e&Node.DOCUMENT_POSITION_CONTAINED_BY){if(n=!!a)e:{for(;a!==null;){if(a.tag===7&&(a===t||a.alternate===t)){n=!0;break e}a=a.return}n=!1}return n}if(e&Node.DOCUMENT_POSITION_CONTAINS){if(a===null)return a=i.ownerDocument,i===a||i===a.documentElement||i===a.body;e:{for(a=t,t=g(t);a!==null;){if(!(a.tag!==5&&a.tag!==3&&a.tag!==27||a!==t&&a.alternate!==t)){a=!0;break e}a=a.return}a=!1}return a}return e&Node.DOCUMENT_POSITION_PRECEDING?((t=!!a)&&!(t=a===n)&&(t=E(n,a,T),t===null?t=!1:(h(t,!0,C,a,n),a=x,x=null,t=a!==null)),t):e&Node.DOCUMENT_POSITION_FOLLOWING?((t=!!a)&&!(t=a===r)&&(t=E(r,a,T),t===null?t=!1:(h(t,!0,w,a,r),a=x,S=x=null,t=a!==null)),t):!1}function Qp(e,t){var n=e.ownerDocument.createRange();n.selectNodeContents(e),e=n.getBoundingClientRect(),window.scrollTo(window.scrollX+e.left,t?window.scrollY+e.top:window.scrollY+e.bottom-window.innerHeight)}Ip.prototype.scrollIntoView=function(e){if(typeof e==`object`)throw Error(o(566));var t=[];h(this._fragmentFiber.child,!1,Up,t,void 0,void 0);var n=!1!==e;if(t.length===0){var r=v(this._fragmentFiber);if(r=n?r[1]||r[0]||g(this._fragmentFiber):r[0]||r[1],r===null)return;if(r.tag===6){e=b(r),Qp(e,n);return}if(r=b(r),r.nodeType!==9){if(r.nodeType===11){n=`host`in r?r.host:null,n!==null&&n.scrollIntoView(e);return}r.scrollIntoView(e)}}for(r=n?t.length-1:0;r!==(n?-1:t.length);){var i=t[r];i.tag===6?(i=b(i),Qp(i,n)):b(i).scrollIntoView(e),r+=n?-1:1}};function $p(e,t){return e=b(e),em(e,t),!1}function em(e,t){e.reactFragments??=new Set,e.reactFragments.add(t)}function tm(e,t){var n=t._eventListeners;if(n!==null)for(var r=0;r<n.length;r++){var i=n[r];e.addEventListener(i.type,i.attachedListener,zp(i.optionsOrUseCapture))}e.nodeType!==3&&(n=t._observers,n!==null&&n.forEach(function(n){for(var r=0,i=0;i<qp.length;i++){var a=qp[i];(a.fragmentInstance!==t||a.observer!==n||a.instance!==e)&&(qp[r++]=a)}qp.length=r,n.observe(e)}),em(e,t))}function nm(e,t){var n=t._eventListeners;if(n!==null)for(var r=0;r<n.length;r++){var i=n[r];e.removeEventListener(i.type,i.attachedListener,zp(i.optionsOrUseCapture))}e.nodeType!==3&&(n=t._observers,n!==null&&n.forEach(function(n){typeof n.rootMargin==`string`?Yp(t,n,e):n.unobserve(e)}),e.reactFragments!=null&&e.reactFragments.delete(t))}function rm(e){var t=e.firstChild;for(t&&t.nodeType===10&&(t=t.nextSibling);t;){var n=t;switch(t=t.nextSibling,n.nodeName){case`HTML`:case`HEAD`:case`BODY`:rm(n),Tt(n);continue;case`SCRIPT`:case`STYLE`:continue;case`LINK`:if(n.rel.toLowerCase()===`stylesheet`)continue}e.removeChild(n)}}function im(e,t,n,r){for(;e.nodeType===1;){var i=n;if(e.nodeName.toLowerCase()!==t.toLowerCase()){if(!r&&(e.nodeName!==`INPUT`||e.type!==`hidden`))break}else if(!r){if(t===`input`&&e.type===`hidden`){var a=i.name==null?null:``+i.name;if(i.type===`hidden`&&e.getAttribute(`name`)===a)return e}else return e}else if(!e[Ct])switch(t){case`meta`:if(!e.hasAttribute(`itemprop`))break;return e;case`link`:if(a=e.getAttribute(`rel`),a===`stylesheet`&&e.hasAttribute(`data-precedence`)||a!==i.rel||e.getAttribute(`href`)!==(i.href==null||i.href===``?null:i.href)||e.getAttribute(`crossorigin`)!==(i.crossOrigin==null?null:i.crossOrigin)||e.getAttribute(`title`)!==(i.title==null?null:i.title))break;return e;case`style`:if(e.hasAttribute(`data-precedence`))break;return e;case`script`:if(a=e.getAttribute(`src`),(a!==(i.src==null?null:i.src)||e.getAttribute(`type`)!==(i.type==null?null:i.type)||e.getAttribute(`crossorigin`)!==(i.crossOrigin==null?null:i.crossOrigin))&&a&&e.hasAttribute(`async`)&&!e.hasAttribute(`itemprop`))break;return e;default:return e}if(e=um(e.nextSibling),e===null)break}return null}function am(e,t,n){if(t===``)return null;for(;e.nodeType!==3;)if((e.nodeType!==1||e.nodeName!==`INPUT`||e.type!==`hidden`)&&!n||(e=um(e.nextSibling),e===null))return null;return e}function om(e,t){for(;e.nodeType!==8;)if((e.nodeType!==1||e.nodeName!==`INPUT`||e.type!==`hidden`)&&!t||(e=um(e.nextSibling),e===null))return null;return e}function sm(e){return e.data===`$?`||e.data===`$~`}function cm(e){return e.data===`$!`||e.data===`$?`&&e.ownerDocument.readyState!==`loading`}function lm(e,t){var n=e.ownerDocument;if(e.data===`$~`)e._reactRetry=t;else if(e.data!==`$?`||n.readyState!==`loading`)t();else{var r=function(){t(),n.removeEventListener(`DOMContentLoaded`,r)};n.addEventListener(`DOMContentLoaded`,r),e._reactRetry=r}}function um(e){for(;e!=null;e=e.nextSibling){var t=e.nodeType;if(t===1||t===3)break;if(t===8){if(t=e.data,t===`$`||t===`$!`||t===`$?`||t===`$~`||t===`&`||t===`F!`||t===`F`)break;if(t===`/$`||t===`/&`)return null}}return e}var dm=null;function fm(e){e=e.nextSibling;for(var t=0;e;){if(e.nodeType===8){var n=e.data;if(n===`/$`||n===`/&`){if(t===0)return um(e.nextSibling);t--}else n!==`$`&&n!==`$!`&&n!==`$?`&&n!==`$~`&&n!==`&`||t++}e=e.nextSibling}return null}function pm(e){e=e.previousSibling;for(var t=0;e;){if(e.nodeType===8){var n=e.data;if(n===`$`||n===`$!`||n===`$?`||n===`$~`||n===`&`){if(t===0)return e;t--}else n!==`/$`&&n!==`/&`||t++}e=e.previousSibling}return null}function mm(e,t){function n(){r=!0}if(e.ownerDocument.activeElement===e)return!0;var r=!1;try{e.ownerDocument.addEventListener(`focus`,n,!0),(e.focus||HTMLElement.prototype.focus).call(e,t)}finally{e.ownerDocument.removeEventListener(`focus`,n,!0)}return r}function hm(e){bp(function(){bp(function(t){return e(t)})})}function gm(e,t,n){switch(t=up(n),e){case`html`:if(e=t.documentElement,!e)throw Error(o(452));return e;case`head`:if(e=t.head,!e)throw Error(o(453));return e;case`body`:if(e=t.body,!e)throw Error(o(454));return e;default:throw Error(o(451))}}function _m(e,t,n){for(var r in n){var i=n[r];n.hasOwnProperty(r)&&i!=null&&tp(e,t,r,null,ip,i)}n.dangerouslySetInnerHTML!=null&&(e.textContent=``),e.onclick===pn&&(e.onclick=null),Tt(e)}function vm(e){for(var t=e.attributes;t.length;)e.removeAttributeNode(t[0]);Tt(e)}var ym=new Map,bm=new Set;function xm(e){if(typeof e.getRootNode==`function`){var t=e.getRootNode();if(t.nodeType===9||t.nodeType===11)return t}return e.nodeType===9?e:e.ownerDocument}var Sm=H.d;H.d={f:Cm,r:wm,D:Dm,C:Om,L:km,m:Am,X:Mm,S:jm,M:Nm};function Cm(){var e=Sm.f(),t=Rd();return e||t}function wm(e){var t=Dt(e);t!==null&&t.tag===5&&t.type===`form`?Js(t):Sm.r(e)}var Tm=typeof document>`u`?null:document;function Em(e,t,n){var r=Tm;if(r&&typeof t==`string`&&t){var i=Zt(t);i=`link[rel="`+e+`"][href="`+i+`"]`,typeof n==`string`&&(i+=`[crossorigin="`+n+`"]`),bm.has(i)||(bm.add(i),e={rel:e,crossOrigin:n,href:t},r.querySelector(i)===null&&(t=r.createElement(`link`),rp(t,`link`,e),At(t),r.head.appendChild(t)))}}function Dm(e){Sm.D(e),Em(`dns-prefetch`,e,null)}function Om(e,t){Sm.C(e,t),Em(`preconnect`,e,t)}function km(e,t,n){Sm.L(e,t,n);var r=Tm;if(r&&e&&t){var i=`link[rel="preload"][as="`+Zt(t)+`"]`;t===`image`&&n&&n.imageSrcSet?(i+=`[imagesrcset="`+Zt(n.imageSrcSet)+`"]`,typeof n.imageSizes==`string`&&(i+=`[imagesizes="`+Zt(n.imageSizes)+`"]`)):i+=`[href="`+Zt(e)+`"]`;var a=i;switch(t){case`style`:a=Fm(e);break;case`script`:a=zm(e)}if(!(ym.has(a)||(e=D({rel:`preload`,href:t===`image`&&n&&n.imageSrcSet?void 0:e,as:t},n),ym.set(a,e),r.querySelector(i)!==null||t===`style`&&r.querySelector(Im(a))||t===`script`&&r.querySelector(Bm(a))))){var o=r.createElement(`link`);rp(o,`link`,e),t===`style`&&(o[wt]=!0,o.onload=o.onerror=function(){jt(o)}),At(o),r.head.appendChild(o)}}}function Am(e,t){Sm.m(e,t);var n=Tm;if(n&&e){var r=t&&typeof t.as==`string`?t.as:`script`,i=`link[rel="modulepreload"][as="`+Zt(r)+`"][href="`+Zt(e)+`"]`,a=i;switch(r){case`audioworklet`:case`paintworklet`:case`serviceworker`:case`sharedworker`:case`worker`:case`script`:a=zm(e)}if(!ym.has(a)&&(e=D({rel:`modulepreload`,href:e},t),ym.set(a,e),n.querySelector(i)===null)){switch(r){case`audioworklet`:case`paintworklet`:case`serviceworker`:case`sharedworker`:case`worker`:case`script`:if(n.querySelector(Bm(a)))return}r=n.createElement(`link`),rp(r,`link`,e),At(r),n.head.appendChild(r)}}}function jm(e,t,n){Sm.S(e,t,n);var r=Tm;if(r&&e){var i=kt(r).hoistableStyles,a=Fm(e);t||=`default`;var o=i.get(a);if(!o){var s={loading:0,preload:null};if(o=r.querySelector(Im(a)))s.loading=5;else{e=D({rel:`stylesheet`,href:e,"data-precedence":t},n),(n=ym.get(a))&&Um(e,n);var c=o=r.createElement(`link`);At(c),rp(c,`link`,e),c._p=new Promise(function(e,t){c.onload=e,c.onerror=t}),c.addEventListener(`load`,function(){s.loading|=1}),c.addEventListener(`error`,function(){s.loading|=2}),s.loading|=4,Hm(o,t,r)}o={type:`stylesheet`,instance:o,count:1,state:s},i.set(a,o)}}}function Mm(e,t){Sm.X(e,t);var n=Tm;if(n&&e){var r=kt(n).hoistableScripts,i=zm(e),a=r.get(i);a||(a=n.querySelector(Bm(i)),a||(e=D({src:e,async:!0},t),(t=ym.get(i))&&Wm(e,t),a=n.createElement(`script`),At(a),rp(a,`link`,e),n.head.appendChild(a)),a={type:`script`,instance:a,count:1,state:null},r.set(i,a))}}function Nm(e,t){Sm.M(e,t);var n=Tm;if(n&&e){var r=kt(n).hoistableScripts,i=zm(e),a=r.get(i);a||(a=n.querySelector(Bm(i)),a||(e=D({src:e,async:!0,type:`module`},t),(t=ym.get(i))&&Wm(e,t),a=n.createElement(`script`),At(a),rp(a,`link`,e),n.head.appendChild(a)),a={type:`script`,instance:a,count:1,state:null},r.set(i,a))}}function Pm(e,t,n,r){var i=(i=_e.current)?xm(i):null;if(!i)throw Error(o(446));switch(e){case`meta`:case`title`:return null;case`style`:return typeof n.precedence==`string`&&typeof n.href==`string`?(n=Fm(n.href),t=kt(i).hoistableStyles,r=t.get(n),r||(r={type:`style`,instance:null,count:0,state:null},t.set(n,r)),r):{type:`void`,instance:null,count:0,state:null};case`link`:if(n.rel===`stylesheet`&&typeof n.href==`string`&&typeof n.precedence==`string`){e=Fm(n.href);var a=kt(i).hoistableStyles,s=a.get(e);if(s||(i=i.ownerDocument||i,s={type:`stylesheet`,instance:null,count:0,state:{loading:0,preload:null}},a.set(e,s),(a=i.querySelector(Im(e)))?a._p||(s.instance=a,s.state.loading=5):(a=ym.get(e),a||(a={rel:`preload`,as:`style`,href:n.href,crossOrigin:n.crossOrigin,integrity:n.integrity,media:n.media,hrefLang:n.hrefLang,referrerPolicy:n.referrerPolicy},ym.set(e,a)),Rm(i,e,a,s.state))),t&&r===null)throw Error(o(528,``));return s}if(t&&r!==null)throw Error(o(529,``));return null;case`script`:return t=n.async,n=n.src,typeof n==`string`&&t&&typeof t!=`function`&&typeof t!=`symbol`?(n=zm(n),t=kt(i).hoistableScripts,r=t.get(n),r||(r={type:`script`,instance:null,count:0,state:null},t.set(n,r)),r):{type:`void`,instance:null,count:0,state:null};default:throw Error(o(444,e))}}function Fm(e){return`href="`+Zt(e)+`"`}function Im(e){return`link[rel="stylesheet"][`+e+`]`}function Lm(e){return D({},e,{"data-precedence":e.precedence,precedence:null})}function Rm(e,t,n,r){if(t=e.querySelector(`link[rel="preload"][as="style"][`+t+`]`)){if(!0!==t[wt]){r.loading=1;return}}else t=e.createElement(`link`),t[wt]=!0,t.onload=t.onerror=jt.bind(null,t),rp(t,`link`,n),At(t),e.head.appendChild(t);r.preload=t,t.addEventListener(`load`,function(){return r.loading|=1}),t.addEventListener(`error`,function(){return r.loading|=2})}function zm(e){return`[src="`+Zt(e)+`"]`}function Bm(e){return`script[async]`+e}function Vm(e,t,n){if(t.count++,t.instance===null)switch(t.type){case`style`:var r=e.querySelector(`style[data-href~="`+Zt(n.href)+`"]`);if(r)return t.instance=r,At(r),r;var i=D({},n,{"data-href":n.href,"data-precedence":n.precedence,href:null,precedence:null});return r=(e.ownerDocument||e).createElement(`style`),At(r),rp(r,`style`,i),Hm(r,n.precedence,e),t.instance=r;case`stylesheet`:i=Fm(n.href);var a=e.querySelector(Im(i));if(a)return t.state.loading|=4,t.instance=a,At(a),a;r=Lm(n),(i=ym.get(i))&&Um(r,i),a=(e.ownerDocument||e).createElement(`link`),At(a);var s=a;return s._p=new Promise(function(e,t){s.onload=e,s.onerror=t}),rp(a,`link`,r),t.state.loading|=4,Hm(a,n.precedence,e),t.instance=a;case`script`:return a=zm(n.src),(i=e.querySelector(Bm(a)))?(t.instance=i,At(i),i):(r=n,(i=ym.get(a))&&(r=D({},n),Wm(r,i)),e=e.ownerDocument||e,i=e.createElement(`script`),At(i),rp(i,`link`,r),e.head.appendChild(i),t.instance=i);case`void`:return null;default:throw Error(o(443,t.type))}else t.type===`stylesheet`&&!(t.state.loading&4)&&(r=t.instance,t.state.loading|=4,Hm(r,n.precedence,e));return t.instance}function Hm(e,t,n){for(var r=n.querySelectorAll(`link[rel="stylesheet"][data-precedence],style[data-precedence]`),i=r.length?r[r.length-1]:null,a=i,o=0;o<r.length;o++){var s=r[o];if(s.dataset.precedence===t)a=s;else if(a!==i)break}a?a.parentNode.insertBefore(e,a.nextSibling):(t=n.nodeType===9?n.head:n,t.insertBefore(e,t.firstChild))}function Um(e,t){e.crossOrigin??=t.crossOrigin,e.referrerPolicy??=t.referrerPolicy,e.title??=t.title}function Wm(e,t){e.crossOrigin??=t.crossOrigin,e.referrerPolicy??=t.referrerPolicy,e.integrity??=t.integrity}var Gm=null;function Km(e,t,n){if(Gm===null){var r=new Map,i=Gm=new Map;i.set(n,r)}else i=Gm,r=i.get(n),r||(r=new Map,i.set(n,r));if(r.has(e))return r;for(r.set(e,null),n=n.getElementsByTagName(e),i=0;i<n.length;i++){var a=n[i];if(!(a[Ct]||a[gt]||e===`link`&&a.getAttribute(`rel`)===`stylesheet`)&&a.namespaceURI!==`http://www.w3.org/2000/svg`){var o=a.getAttribute(t)||``;o=e+o;var s=r.get(o);s?s.push(a):r.set(o,[a])}}return r}function qm(e,t,n){e=e.ownerDocument||e,e.head.insertBefore(n,t===`title`?e.querySelector(`head > title`):null)}function Jm(e,t,n){if(n===1||t.itemProp!=null)return!1;switch(e){case`meta`:case`title`:return!0;case`style`:if(typeof t.precedence!=`string`||typeof t.href!=`string`||t.href===``)break;return!0;case`link`:if(typeof t.rel!=`string`||typeof t.href!=`string`||t.href===``||t.onLoad||t.onError)break;return t.rel!==`stylesheet`||(e=t.disabled,typeof t.precedence==`string`&&e==null);case`script`:if(t.async&&typeof t.async!=`function`&&typeof t.async!=`symbol`&&!t.onLoad&&!t.onError&&t.src&&typeof t.src==`string`)return!0}return!1}function Ym(e,t){return e===`img`&&t.src!=null&&t.src!==``&&t.onLoad==null&&t.loading!==`lazy`}function Xm(e){return!(e.type===`stylesheet`&&!(e.state.loading&3))}function Zm(e){return(e.width||100)*(e.height||100)*(typeof devicePixelRatio==`number`?devicePixelRatio:1)*.25}function Qm(e,t){typeof t.decode==`function`&&(e.imgCount++,t.complete||(e.imgBytes+=Zm(t),e.suspenseyImages.push(t)),e=ih.bind(e),t.decode().then(e,e))}function $m(e,t,n,r){if(n.type===`stylesheet`&&(typeof r.media!=`string`||!1!==matchMedia(r.media).matches)&&!(n.state.loading&4)){if(n.instance===null){var i=Fm(r.href),a=t.querySelector(Im(i));if(a){t=a._p,typeof t==`object`&&t&&typeof t.then==`function`&&(e.count++,e=rh.bind(e),t.then(e,e)),n.state.loading|=4,n.instance=a,At(a);return}a=t.ownerDocument||t,r=Lm(r),(i=ym.get(i))&&Um(r,i),a=a.createElement(`link`),At(a);var o=a;o._p=new Promise(function(e,t){o.onload=e,o.onerror=t}),rp(a,`link`,r),n.instance=a}e.stylesheets===null&&(e.stylesheets=new Map),e.stylesheets.set(n,t),(t=n.state.preload)&&!(n.state.loading&3)&&(e.count++,n=rh.bind(e),t.addEventListener(`load`,n),t.addEventListener(`error`,n))}}var eh=0;function th(e,t){return e.stylesheets&&e.count===0&&oh(e,e.stylesheets),0<e.count||0<e.imgCount?function(n){var r=setTimeout(function(){if(e.stylesheets&&oh(e,e.stylesheets),e.unsuspend){var t=e.unsuspend;e.unsuspend=null,t()}},6e4+t);0<e.imgBytes&&eh===0&&(eh=62500*sp());var i=setTimeout(function(){if(e.waitingForImages=!1,e.count===0&&(e.stylesheets&&oh(e,e.stylesheets),e.unsuspend)){var t=e.unsuspend;e.unsuspend=null,t()}},(e.imgBytes>eh?50:800)+t);return e.unsuspend=n,function(){e.unsuspend=null,clearTimeout(r),clearTimeout(i)}}:null}function nh(e){if(e.count===0&&(e.imgCount===0||!e.waitingForImages)){if(e.stylesheets)oh(e,e.stylesheets);else if(e.unsuspend){var t=e.unsuspend;e.unsuspend=null,t()}}}function rh(){this.count--,nh(this)}function ih(){this.imgCount--,nh(this)}var ah=null;function oh(e,t){e.stylesheets=null,e.unsuspend!==null&&(e.count++,ah=new Map,t.forEach(sh,e),ah=null,rh.call(e))}function sh(e,t){if(!(t.state.loading&4)){var n=ah.get(e);if(n)var r=n.get(null);else{n=new Map,ah.set(e,n);for(var i=e.querySelectorAll(`link[data-precedence],style[data-precedence]`),a=0;a<i.length;a++){var o=i[a];(o.nodeName===`LINK`||o.getAttribute(`media`)!==`not all`)&&(n.set(o.dataset.precedence,o),r=o)}r&&n.set(null,r)}i=t.instance,o=i.getAttribute(`data-precedence`),a=n.get(o)||r,a===r&&n.set(null,i),n.set(o,i),this.count++,r=rh.bind(this),i.addEventListener(`load`,r),i.addEventListener(`error`,r),a?a.parentNode.insertBefore(i,a.nextSibling):(e=e.nodeType===9?e.head:e,e.insertBefore(i,e.firstChild)),t.state.loading|=4}}var ch={$$typeof:P,Provider:null,Consumer:null,_currentValue:ue,_currentValue2:ue,_threadCount:0};function lh(e,t,n,r,i,a,o,s,c){this.tag=1,this.containerInfo=e,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=at(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=at(0),this.hiddenUpdates=at(null),this.identifierPrefix=r,this.onUncaughtError=i,this.onCaughtError=a,this.onRecoverableError=o,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=c,this.transitionTypes=null,this.incompleteTransitions=new Map}function uh(e,t,n,r,i,a,o,s,c,l,u,d){return e=new lh(e,t,n,o,c,l,u,d,s),t=1,!0===a&&(t|=24),a=wi(3,null,null,t),e.current=a,a.stateNode=e,t=wa(),t.refCount++,e.pooledCache=t,t.refCount++,a.memoizedState={element:r,isDehydrated:n,cache:t},ro(a),e}function dh(e){return e?e=Si:Si}function fh(e,t,n,r,i,a){i=dh(i),r.context===null?r.context=i:r.pendingContext=i,r=ao(t),r.payload={element:n},a=a===void 0?null:a,a!==null&&(r.callback=a),n=oo(e,r,t),n!==null&&(Nd(n,e,t),so(n,e,t))}function ph(e,t){if(e=e.memoizedState,e!==null&&e.dehydrated!==null){var n=e.retryLane;e.retryLane=n!==0&&n<t?n:t}}function mh(e,t){ph(e,t),(e=e.alternate)&&ph(e,t)}function hh(e){if(e.tag===13||e.tag===31){var t=yi(e,67108864);t!==null&&Nd(t,e,67108864),mh(e,67108864)}}function gh(e){if(e.tag===13||e.tag===31){var t=Ad();t=dt(t);var n=yi(e,t);n!==null&&Nd(n,e,t),mh(e,t)}}var _h=!0;function vh(e,t,n,r){var i=V.T;V.T=null;var a=H.p;try{H.p=2,bh(e,t,n,r)}finally{H.p=a,V.T=i}}function yh(e,t,n,r){var i=V.T;V.T=null;var a=H.p;try{H.p=8,bh(e,t,n,r)}finally{H.p=a,V.T=i}}function bh(e,t,n,r){if(_h){var i=xh(r);if(i===null)Kf(e,t,r,Sh,n),Nh(e,r);else if(Fh(i,e,t,n,r))r.stopPropagation();else if(Nh(e,r),t&4&&-1<Mh.indexOf(e)){for(;i!==null;){var a=Dt(i);if(a!==null)switch(a.tag){case 3:if(a=a.stateNode,a.current.memoizedState.isDehydrated){var o=$e(a.pendingLanes);if(o!==0){var s=a;for(s.pendingLanes|=2,s.entangledLanes|=2;o;){var c=1<<31-Ke(o);s.entanglements[1]|=c,o&=~c}Ef(a),!(Ju&6)&&(hd=Pe()+500,Df(0,!1))}}break;case 31:case 13:s=yi(a,2),s!==null&&Nd(s,a,2),Rd(),mh(a,2)}if(a=xh(r),a===null&&Kf(e,t,r,Sh,n),a===i)break;i=a}i!==null&&r.stopPropagation()}else Kf(e,t,r,null,n)}}function xh(e){return e=hn(e),Ch(e)}var Sh=null;function Ch(e){if(Sh=null,e=Et(e),e!==null){var t=l(e);if(t===null)e=null;else{var n=t.tag;if(n===13){if(e=u(t),e!==null)return e;e=null}else if(n===31){if(e=d(t),e!==null)return e;e=null}else if(n===3){if(t.stateNode.current.memoizedState.isDehydrated)return t.tag===3?t.stateNode.containerInfo:null;e=null}else t!==e&&(e=null)}}return Sh=e,null}function wh(e){switch(e){case`beforetoggle`:case`cancel`:case`click`:case`close`:case`contextmenu`:case`copy`:case`cut`:case`auxclick`:case`dblclick`:case`dragend`:case`dragstart`:case`drop`:case`focusin`:case`focusout`:case`input`:case`invalid`:case`keydown`:case`keypress`:case`keyup`:case`mousedown`:case`mouseup`:case`paste`:case`pause`:case`play`:case`pointercancel`:case`pointerdown`:case`pointerup`:case`ratechange`:case`reset`:case`seeked`:case`submit`:case`toggle`:case`touchcancel`:case`touchend`:case`touchstart`:case`volumechange`:case`change`:case`selectionchange`:case`textInput`:case`compositionstart`:case`compositionend`:case`compositionupdate`:case`beforeblur`:case`afterblur`:case`beforeinput`:case`blur`:case`fullscreenchange`:case`fullscreenerror`:case`focus`:case`hashchange`:case`popstate`:case`select`:case`selectstart`:return 2;case`drag`:case`dragenter`:case`dragexit`:case`dragleave`:case`dragover`:case`mousemove`:case`mouseout`:case`mouseover`:case`pointermove`:case`pointerout`:case`pointerover`:case`resize`:case`scroll`:case`touchmove`:case`wheel`:case`mouseenter`:case`mouseleave`:case`pointerenter`:case`pointerleave`:return 8;case`message`:switch(Fe()){case Ie:return 2;case Le:return 8;case Re:case ze:return 32;case Be:return 268435456;default:return 32}default:return 32}}var Th=!1,Eh=null,Dh=null,Oh=null,kh=new Map,Ah=new Map,jh=[],Mh=`mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset`.split(` `);function Nh(e,t){switch(e){case`focusin`:case`focusout`:Eh=null;break;case`dragenter`:case`dragleave`:Dh=null;break;case`mouseover`:case`mouseout`:Oh=null;break;case`pointerover`:case`pointerout`:kh.delete(t.pointerId);break;case`gotpointercapture`:case`lostpointercapture`:Ah.delete(t.pointerId)}}function Ph(e,t,n,r,i,a){return e===null||e.nativeEvent!==a?(e={blockedOn:t,domEventName:n,eventSystemFlags:r,nativeEvent:a,targetContainers:[i]},t!==null&&(t=Dt(t),t!==null&&hh(t)),e):(e.eventSystemFlags|=r,t=e.targetContainers,i!==null&&t.indexOf(i)===-1&&t.push(i),e)}function Fh(e,t,n,r,i){switch(t){case`focusin`:return Eh=Ph(Eh,e,t,n,r,i),!0;case`dragenter`:return Dh=Ph(Dh,e,t,n,r,i),!0;case`mouseover`:return Oh=Ph(Oh,e,t,n,r,i),!0;case`pointerover`:var a=i.pointerId;return kh.set(a,Ph(kh.get(a)||null,e,t,n,r,i)),!0;case`gotpointercapture`:return a=i.pointerId,Ah.set(a,Ph(Ah.get(a)||null,e,t,n,r,i)),!0}return!1}function Ih(e){var t=Et(e.target);if(t!==null){var n=l(t);if(n!==null){if(t=n.tag,t===13){if(t=u(n),t!==null){e.blockedOn=t,mt(e.priority,function(){gh(n)});return}}else if(t===31){if(t=d(n),t!==null){e.blockedOn=t,mt(e.priority,function(){gh(n)});return}}else if(t===3&&n.stateNode.current.memoizedState.isDehydrated){e.blockedOn=n.tag===3?n.stateNode.containerInfo:null;return}}}e.blockedOn=null}function Lh(e){if(e.blockedOn!==null)return!1;for(var t=e.targetContainers;0<t.length;){var n=xh(e.nativeEvent);if(n===null){n=e.nativeEvent;var r=new n.constructor(n.type,n);mn=r,n.target.dispatchEvent(r),mn=null}else return t=Dt(n),t!==null&&hh(t),e.blockedOn=n,!1;t.shift()}return!0}function Rh(e,t,n){Lh(e)&&n.delete(t)}function zh(){Th=!1,Eh!==null&&Lh(Eh)&&(Eh=null),Dh!==null&&Lh(Dh)&&(Dh=null),Oh!==null&&Lh(Oh)&&(Oh=null),kh.forEach(Rh),Ah.forEach(Rh)}function Bh(e,n){e.blockedOn===n&&(e.blockedOn=null,Th||(Th=!0,t.unstable_scheduleCallback(t.unstable_NormalPriority,zh)))}var Vh=null;function Hh(e){Vh!==e&&(Vh=e,t.unstable_scheduleCallback(t.unstable_NormalPriority,function(){Vh===e&&(Vh=null);for(var t=0;t<e.length;t+=3){var n=e[t],r=e[t+1],i=e[t+2];if(typeof r!=`function`){if(Ch(r||n)===null)continue;break}var a=Dt(n);a!==null&&(e.splice(t,3),t-=3,Ks(a,{pending:!0,data:i,method:n.method,action:r},r,i))}}))}function Uh(e){function t(t){return Bh(t,e)}Eh!==null&&Bh(Eh,e),Dh!==null&&Bh(Dh,e),Oh!==null&&Bh(Oh,e),kh.forEach(t),Ah.forEach(t);for(var n=0;n<jh.length;n++){var r=jh[n];r.blockedOn===e&&(r.blockedOn=null)}for(;0<jh.length&&(n=jh[0],n.blockedOn===null);)Ih(n),n.blockedOn===null&&jh.shift();if(n=(e.ownerDocument||e).$$reactFormReplay,n!=null)for(r=0;r<n.length;r+=3){var i=n[r],a=n[r+1],o=i[_t]||null;if(typeof a==`function`)o||Hh(n);else if(o){var s=null;if(a&&a.hasAttribute(`formAction`)){if(i=a,o=a[_t]||null)s=o.formAction;else if(Ch(i)!==null)continue}else s=o.action;typeof s==`function`?n[r+1]=s:(n.splice(r,3),r-=3),Hh(n)}}}function Wh(){function e(e){e.canIntercept&&e.info===`react-transition`&&e.intercept({handler:function(){return new Promise(function(e){return i=e})},focusReset:`manual`,scroll:`manual`})}function t(){i!==null&&(i(),i=null),r||setTimeout(n,20)}function n(){if(!r&&!navigation.transition){var e=navigation.currentEntry;e&&e.url!=null&&navigation.navigate(e.url,{state:e.getState(),info:`react-transition`,history:`replace`})}}if(typeof navigation==`object`){var r=!1,i=null;return navigation.addEventListener(`navigate`,e),navigation.addEventListener(`navigatesuccess`,t),navigation.addEventListener(`navigateerror`,t),setTimeout(n,100),function(){r=!0,navigation.removeEventListener(`navigate`,e),navigation.removeEventListener(`navigatesuccess`,t),navigation.removeEventListener(`navigateerror`,t),i!==null&&(i(),i=null)}}}function Gh(e){this._internalRoot=e}Kh.prototype.render=Gh.prototype.render=function(e){var t=this._internalRoot;if(t===null)throw Error(o(409));fh(t.current,Ad(),e,t,null,null)},Kh.prototype.unmount=Gh.prototype.unmount=function(){var e=this._internalRoot;if(e!==null){this._internalRoot=null;var t=e.containerInfo;fh(e.current,2,null,e,null,null),Rd(),t[vt]=null}};function Kh(e){this._internalRoot=e}Kh.prototype.unstable_scheduleHydration=function(e){if(e){var t=pt();e={blockedOn:null,target:e,priority:t};for(var n=0;n<jh.length&&t!==0&&t<jh[n].priority;n++);jh.splice(n,0,e),n===0&&Ih(e)}};var qh=n.version;if(qh!==`19.3.1`)throw Error(o(527,qh,`19.3.1`));H.findDOMNode=function(e){var t=e._reactInternals;if(t===void 0)throw typeof e.render==`function`?Error(o(188)):(e=Object.keys(e).join(`,`),Error(o(268,e)));return e=p(t),e=e===null?null:m(e),e=e===null?null:e.stateNode};var Jh={bundleType:0,version:`19.3.1`,rendererPackageName:`react-dom`,currentDispatcherRef:V,reconcilerVersion:`19.3.1`};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<`u`){var Yh=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!Yh.isDisabled&&Yh.supportsFiber)try{Ue=Yh.inject(Jh),We=Yh}catch{}}e.createRoot=function(e,t){if(!c(e))throw Error(o(299));var n=!1,r=``,i=hc,a=gc,s=_c;return t!=null&&(!0===t.unstable_strictMode&&(n=!0),t.identifierPrefix!==void 0&&(r=t.identifierPrefix),t.onUncaughtError!==void 0&&(i=t.onUncaughtError),t.onCaughtError!==void 0&&(a=t.onCaughtError),t.onRecoverableError!==void 0&&(s=t.onRecoverableError)),t=uh(e,1,!1,null,null,n,r,null,i,a,s,Wh),e[vt]=t.current,Wf(e),new Gh(t)}})),l=t(((e,t)=>{function n(){if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<`u`&&typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE==`function`)try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(n)}catch(e){console.error(e)}}n(),t.exports=c()})),u=`-ms-`,d=`-moz-`,f=`-webkit-`,p=`comm`,m=`rule`,h=`decl`,g=`@import`,_=`@namespace`,v=`@keyframes`,y=`@layer`,b=Math.abs,x=String.fromCharCode,S=Object.assign;function C(e,t){return O(e,0)^45?(((t<<2^O(e,0))<<2^O(e,1))<<2^O(e,2))<<2^O(e,3):0}function w(e){return e.trim()}function T(e,t){return(e=t.exec(e))?e[0]:e}function E(e,t,n){return e.replace(t,n)}function D(e,t,n){return e.indexOf(t,n)}function O(e,t){return e.charCodeAt(t)|0}function k(e,t,n){return e.slice(t,n)}function A(e){return e.length}function j(e){return e.length}function M(e,t){return t.push(e),e}function ee(e,t){return e.map(t).join(``)}function N(e,t){return e.filter(function(e){return!T(e,t)})}var P=1,te=1,ne=0,F=0,I=0,L=``;function re(e,t,n,r,i,a,o,s){return{value:e,root:t,parent:n,type:r,props:i,children:a,line:P,column:te,length:o,return:``,siblings:s}}function ie(e,t){return S(re(``,null,null,``,null,null,0,e.siblings),e,{length:-e.length},t)}function R(e){for(;e.root;)e=ie(e.root,{children:[e]});M(e,e.siblings)}function ae(){return I}function oe(){return I=F>0?O(L,--F):0,te--,I===10&&(te=1,P--),I}function z(){return I=F<ne?O(L,F++):0,te++,I===10&&(te=1,P++),I}function B(){return O(L,F)}function se(){return F}function ce(e,t){return k(L,e,t)}function le(e){switch(e){case 0:case 9:case 10:case 13:case 32:return 5;case 33:case 43:case 44:case 47:case 62:case 64:case 126:case 59:case 123:case 125:return 4;case 58:return 3;case 34:case 39:case 40:case 91:return 2;case 41:case 93:return 1}return 0}function V(e){return P=te=1,ne=A(L=e),F=0,[]}function H(e){return L=``,e}function ue(e){return w(ce(F-1,U(e===91?e+2:e===40?e+1:e)))}function de(e){for(;(I=B())&&I<33;)z();return le(e)>2||le(I)>3?``:` `}function fe(e,t){for(;--t&&z()&&!(I<48||I>102||I>57&&I<65||I>70&&I<97););return ce(e,se()+(t<6&&B()==32&&z()==32))}function U(e){for(;z();)switch(I){case e:return F;case 34:case 39:e!==34&&e!==39&&U(I);break;case 40:e===41&&U(e);break;case 92:z()}return F}function pe(e,t){for(;z()&&e+I!==57&&(e+I!==84||B()!==47););return`/*`+ce(t,F-1)+`*`+x(e===47?e:z())}function me(e){for(;!le(B());)z();return ce(e,F)}function he(e){return H(ge(``,null,null,null,[``],e=V(e),0,[0],e))}function ge(e,t,n,r,i,a,o,s,c){for(var l=0,u=0,d=o,f=0,p=0,m=0,h=1,g=1,_=1,v=0,y=``,S=i,C=a,w=r,T=y;g;)switch(m=v,v=z()){case 40:if(m!=108&&O(T,d-1)==58){D(T+=E(ue(v),`&`,`&\f`),`&\f`,b(l?s[l-1]:0))!=-1&&(_=-1);break}case 34:case 39:case 91:T+=ue(v);break;case 9:case 10:case 13:case 32:T+=de(m);break;case 92:T+=fe(se()-1,7);continue;case 47:switch(B()){case 42:case 47:M(ve(pe(z(),se()),t,n,c),c),(le(m||1)==5||le(B()||1)==5)&&A(T)&&k(T,-1,void 0)!==` `&&(T+=` `);break;default:T+=`/`}break;case 123*h:s[l++]=A(T)*_;case 125*h:case 59:case 0:switch(v){case 0:case 125:g=0;case 59+u:_==-1&&(T=E(T,/\f/g,``)),p>0&&(A(T)-d||h===0&&m===47)&&M(p>32?ye(T+`;`,r,n,d-1,c):ye(E(T,` `,``)+`;`,r,n,d-2,c),c);break;case 59:T+=`;`;default:if(M(w=_e(T,t,n,l,u,i,s,y,S=[],C=[],d,a),a),v===123){if(u===0)ge(T,t,w,w,S,a,d,s,C);else{switch(f){case 99:if(O(T,3)===110)break;case 108:if(O(T,2)===97)break;default:u=0;case 100:case 109:case 115:}u?ge(e,w,w,r&&M(_e(e,w,w,0,0,i,s,y,i,S=[],d,C),C),i,C,d,s,r?S:C):ge(T,w,w,w,[``],C,0,s,C)}}}l=u=p=0,h=_=1,y=T=``,d=o;break;case 58:d=1+A(T),p=m;default:if(h<1){if(v==123)--h;else if(v==125&&h++==0&&oe()==125)continue}switch(T+=x(v),v*h){case 38:_=u>0?1:(T+=`\f`,-1);break;case 44:s[l++]=(A(T)-1)*_,_=1;break;case 64:B()===45&&(T+=ue(z())),f=B(),u=d=A(y=T+=me(se())),v++;break;case 45:m===45&&A(T)==2&&(h=0)}}return a}function _e(e,t,n,r,i,a,o,s,c,l,u,d){for(var f=i-1,p=i===0?a:[``],h=j(p),g=0,_=0,v=0;g<r;++g)for(var y=0,x=k(e,f+1,f=b(_=o[g])),S=e;y<h;++y)(S=w(_>0?p[y]+` `+x:E(x,/&\f/g,p[y])))&&(c[v++]=S);return re(e,t,n,i===0?m:s,c,l,u,d)}function ve(e,t,n,r){return re(e,t,n,p,x(ae()),k(e,2,-2),0,r)}function ye(e,t,n,r,i){return re(e,t,n,h,k(e,0,r),k(e,r+1,-1),r,i)}function be(e,t,n){switch(C(e,t)){case 5103:return f+`print-`+e+e;case 5737:case 4201:case 3177:case 3433:case 1641:case 4457:case 2921:case 5572:case 6356:case 5844:case 3191:case 6645:case 3005:case 4215:case 6389:case 5109:case 5365:case 5621:case 3829:case 6391:case 5879:case 5623:case 6135:case 4599:return f+e+e;case 4855:return f+e.replace(`add`,`source-over`).replace(`substract`,`source-out`).replace(`intersect`,`source-in`).replace(`exclude`,`xor`)+e;case 4789:return d+e+e;case 5349:case 4246:case 4810:case 6968:case 2756:return f+e+d+e+u+e+e;case 5936:switch(O(e,t+11)){case 114:return f+e+u+E(e,/[svh]\w+-[tblr]{2}/,`tb`)+e;case 108:return f+e+u+E(e,/[svh]\w+-[tblr]{2}/,`tb-rl`)+e;case 45:return f+e+u+E(e,/[svh]\w+-[tblr]{2}/,`lr`)+e}case 6828:case 4268:case 2903:return f+e+u+e+e;case 6165:return f+e+u+`flex-`+e+e;case 5187:return f+e+E(e,/(\w+).+(:[^]+)/,f+`box-$1$2`+u+`flex-$1$2`)+e;case 5443:return f+e+u+`flex-item-`+E(e,/flex-|-self/g,``)+(T(e,/flex-|baseline/)?``:u+`grid-row-`+E(e,/flex-|-self/g,``))+e;case 4675:return f+e+u+`flex-line-pack`+E(e,/align-content|flex-|-self/g,``)+e;case 5548:return f+e+u+E(e,`shrink`,`negative`)+e;case 5292:return f+e+u+E(e,`basis`,`preferred-size`)+e;case 6060:return f+`box-`+E(e,`-grow`,``)+f+e+u+E(e,`grow`,`positive`)+e;case 4554:return f+E(e,/([^-])(transform)/g,`$1`+f+`$2`)+e;case 6187:return E(E(E(e,/(zoom-|grab)/,f+`$1`),/(image-set)/,f+`$1`),e,``)+e;case 5495:case 3959:return E(e,/(image-set\([^]*)/,f+"$1$`$1");case 4968:return E(E(e,/(.+:)(flex-)?(.*)/,f+`box-pack:$3`+u+`flex-pack:$3`),/space-between/,`justify`)+f+e+e;case 4200:if(!T(e,/flex-|baseline/))return u+`grid-column-align`+k(e,t)+e;break;case 2592:case 3360:return u+E(e,`template-`,``)+e;case 4384:case 3616:return n&&n.some(function(e,n){return t=n,T(e.props,/grid-\w+-end/)})?~D(e+(n=n[t].value),`span`,0)?e:u+E(e,`-start`,``)+e+u+`grid-row-span:`+(~D(n,`span`,0)?T(n,/\d+/):+T(n,/\d+/)-T(e,/\d+/))+`;`:u+E(e,`-start`,``)+e;case 4896:case 4128:return n&&n.some(function(e){return T(e.props,/grid-\w+-start/)})?e:u+E(E(e,`-end`,`-span`),`span `,``)+e;case 4095:case 3583:case 4068:case 2532:return E(e,/(.+)-inline(.+)/,f+`$1$2`)+e;case 8116:case 7059:case 5753:case 5535:case 5445:case 5701:case 4933:case 4677:case 5533:case 5789:case 5021:case 4765:if(A(e)-1-t>6)switch(O(e,t+1)){case 109:if(O(e,t+4)!==45)break;case 102:return E(e,/(.+:)(.+)-([^]+)/,`$1`+f+`$2-$3$1`+d+(O(e,t+3)==108?`$3`:`$2-$3`))+e;case 115:return~D(e,`stretch`,0)?be(E(e,`stretch`,`fill-available`),t,n)+e:e}break;case 5152:case 5920:return E(e,/(.+?):(\d+)(\s*\/\s*(span)?\s*(\d+))?(.*)/,function(t,n,r,i,a,o,s){return u+n+`:`+r+s+(i?u+n+`-span:`+(a?o:+o-r)+s:``)+e});case 4949:if(O(e,t+6)===121)return E(e,`:`,`:`+f)+e;break;case 6444:switch(O(e,O(e,14)===45?18:11)){case 120:return E(e,/(.+:)([^;\s!]+)(;|(\s+)?!.+)?/,`$1`+f+(O(e,14)===45?`inline-`:``)+`box$3$1`+f+`$2$3$1`+u+`$2box$3`)+e;case 100:return E(e,`:`,`:`+u)+e}break;case 5719:case 2647:case 2135:case 3927:case 2391:return E(e,`scroll-`,`scroll-snap-`)+e}return e}function xe(e,t){for(var n=``,r=0;r<e.length;r++)n+=t(e[r],r,e,t)||``;return n}function Se(e,t,n,r){switch(e.type){case y:if(e.children.length)break;case g:case _:case h:return e.return=e.return||e.value;case p:return``;case v:return e.return=e.value+`{`+xe(e.children,r)+`}`;case m:if(!A(e.value=e.props.join(`,`)))return``}return A(n=xe(e.children,r))?e.return=e.value+`{`+n+`}`:``}function Ce(e){var t=j(e);return function(n,r,i,a){for(var o=``,s=0;s<t;s++)o+=e[s](n,r,i,a)||``;return o}}function we(e){return function(t){t.root||(t=t.return)&&e(t)}}function Te(e,t,n,r){if(e.length>-1&&!e.return)switch(e.type){case h:e.return=be(e.value,e.length,n);return;case v:return xe([ie(e,{value:E(e.value,`@`,`@`+f)})],r);case m:if(e.length)return ee(n=e.props,function(t){switch(T(t,r=/(::plac\w+|:read-\w+)/)){case`:read-only`:case`:read-write`:R(ie(e,{props:[E(t,/:(read-\w+)/,`:`+d+`$1`)]})),R(ie(e,{props:[t]})),S(e,{props:N(n,r)});break;case`::placeholder`:R(ie(e,{props:[E(t,/:(plac\w+)/,`:`+f+`input-$1`)]})),R(ie(e,{props:[E(t,/:(plac\w+)/,`:`+d+`$1`)]})),R(ie(e,{props:[E(t,/:(plac\w+)/,u+`input-$1`)]})),R(ie(e,{props:[t]})),S(e,{props:N(n,r)})}return``})}}var Ee=l(),W=e(r());function De(e,...t){return Error(`An error occurred. See https://github.com/styled-components/styled-components/blob/main/packages/styled-components/src/utils/errors.md#${e} for more information.${t.length>0?` Args: ${t.join(`, `)}`:``}`)}var Oe=typeof process<`u`&&({}.REACT_APP_SC_ATTR||{}.SC_ATTR)||`data-styled`,ke=`active`,Ae=`data-styled-version`,je=`6.7.0`,Me=`/*!sc*/
`,Ne=typeof window<`u`&&typeof document<`u`;if(!W.createContext)throw De(19);function Pe(e){if(typeof process<`u`){let t={}[e];if(t!==void 0&&t!==``)return t!==`false`}}var Fe=!!(typeof SC_DISABLE_SPEEDY==`boolean`?SC_DISABLE_SPEEDY:Pe(`REACT_APP_SC_DISABLE_SPEEDY`)??Pe(`SC_DISABLE_SPEEDY`)??(typeof process<`u`&&!1)),Ie=`sc-keyframes-`,Le={},Re=new Map,ze=new Map,Be=1,Ve=e=>{if(Re.has(e))return Re.get(e);for(;ze.has(Be);)Be++;let t=Be++;return Re.set(e,t),ze.set(t,e),t},He=e=>ze.get(e),Ue=(e,t)=>{Be=t+1,Re.set(e,t),ze.set(t,e)},We=Object.freeze([]),Ge=Object.freeze({});function Ke(e,t,n=Ge){return e.theme!==n.theme&&e.theme||t||n.theme}var qe=/[!"#$%&'()*+,./:;<=>?@[\\\]^`{|}~-]+/g,Je=/(^-|-$)/g;function Ye(e){return e.replace(qe,`-`).replace(Je,``)}var Xe=/(a)(d)/gi,Ze=e=>String.fromCharCode(e+(e>25?39:97));function Qe(e){let t,n=``;for(t=Math.abs(e);t>52;t=t/52|0)n=Ze(t%52)+n;return(Ze(t%52)+n).replace(Xe,`$1-$2`)}var $e=5381,et=(e,t)=>{let n=t.length;for(;n;)e=33*e^t.charCodeAt(--n);return e},tt=e=>et($e,e);function nt(e){return Qe(tt(e)>>>0)}function rt(e){return e.displayName||e.name||`Component`}function it(e){return typeof e==`string`&&!0}function at(e){return it(e)?`styled.${e}`:`Styled(${rt(e)})`}var ot=Symbol.for(`react.memo`),st=Symbol.for(`react.forward_ref`),ct={contextType:!0,defaultProps:!0,displayName:!0,getDerivedStateFromError:!0,getDerivedStateFromProps:!0,propTypes:!0,type:!0},lt={name:!0,length:!0,prototype:!0,caller:!0,callee:!0,arguments:!0,arity:!0},ut={$$typeof:!0,compare:!0,defaultProps:!0,displayName:!0,propTypes:!0,type:!0},dt={[st]:{$$typeof:!0,render:!0,defaultProps:!0,displayName:!0,propTypes:!0},[ot]:ut};function ft(e){return(`type`in(t=e)&&t.type.$$typeof)===ot?ut:`$$typeof`in e?dt[e.$$typeof]:ct;var t}var pt=Object.defineProperty,mt=Object.getOwnPropertyNames,ht=Object.getOwnPropertySymbols,gt=Object.getOwnPropertyDescriptor,_t=Object.getPrototypeOf,vt=Object.prototype;function yt(e,t,n){if(typeof t!=`string`){let r=_t(t);r&&r!==vt&&yt(e,r,n);let i=mt(t).concat(ht(t)),a=ft(e),o=ft(t);for(let r=0;r<i.length;++r){let s=i[r];if(!(s in lt||n&&n[s]||o&&s in o||a&&s in a)){let n=gt(t,s);try{pt(e,s,n)}catch{}}}}return e}function bt(e){return typeof e==`function`}var xt=Symbol.for(`react.forward_ref`);function St(e){return e!=null&&(typeof e==`object`||typeof e==`function`)&&e.$$typeof===xt&&(Ct(e)||!0===e.styledComponentId)}function Ct(e){let t=e.styledComponentId;return typeof t==`string`&&t.length>0}function wt(e,t){return e&&t?e+` `+t:e||t||``}function Tt(e,t){return e.join(t||``)}function Et(e){return typeof e==`object`&&!!e&&e.constructor.name===Object.name&&!(`props`in e&&e.$$typeof)}function Dt(e,t,n=!1){if(!n&&!Et(e)&&!Array.isArray(e))return t;if(Array.isArray(t))for(let n=0;n<t.length;n++)e[n]=Dt(e[n],t[n]);else if(Et(t))for(let n in t)e[n]=Dt(e[n],t[n]);return e}function Ot(e,t){Object.defineProperty(e,"toString",{value:t})}var kt=class{constructor(e){this.groupSizes=new Uint32Array(512),this.length=512,this.tag=e,this._cGroup=0,this._cIndex=0}indexOfGroup(e){if(e===this._cGroup)return this._cIndex;let t=this._cIndex;if(e>this._cGroup)for(let n=this._cGroup;n<e;n++)t+=this.groupSizes[n];else for(let n=this._cGroup-1;n>=e;n--)t-=this.groupSizes[n];return this._cGroup=e,this._cIndex=t,t}insertRules(e,t){if(e>=this.groupSizes.length){let t=this.groupSizes,n=t.length,r=n;for(;e>=r;)if(r<<=1,r<0)throw De(16,`${e}`);this.groupSizes=new Uint32Array(r),this.groupSizes.set(t),this.length=r;for(let e=n;e<r;e++)this.groupSizes[e]=0}let n=this.indexOfGroup(e+1),r=0;for(let i=0,a=t.length;i<a;i++)this.tag.insertRule(n,t[i])&&(this.groupSizes[e]++,n++,r++);r>0&&this._cGroup>e&&(this._cIndex+=r)}clearGroup(e){if(e<this.length){let t=this.groupSizes[e],n=this.indexOfGroup(e),r=n+t;this.groupSizes[e]=0;for(let e=n;e<r;e++)this.tag.deleteRule(n);t>0&&this._cGroup>e&&(this._cIndex-=t)}}getGroup(e){let t=``;if(e>=this.length||this.groupSizes[e]===0)return t;let n=this.groupSizes[e],r=this.indexOfGroup(e),i=r+n;for(let e=r;e<i;e++)t+=this.tag.getRule(e)+Me;return t}},At=`style[${Oe}][${Ae}="${je}"]`,jt=RegExp(`^${Oe}\\.g(\\d+)\\[id="([\\w\\d-]+)"\\].*?"([^"]*)`),Mt=e=>typeof ShadowRoot<`u`&&e instanceof ShadowRoot||`host`in e&&e.nodeType===11,Nt=e=>{if(!e)return document;if(Mt(e))return e;if(`getRootNode`in e){let t=e.getRootNode();if(Mt(t))return t}return document},Pt=(e,t,n)=>{let r=n.split(`,`),i;for(let n=0,a=r.length;n<a;n++)(i=r[n])&&e.registerName(t,i)},Ft=(e,t)=>{let n=(t.textContent??``).split(Me),r=[];for(let t=0,i=n.length;t<i;t++){let i=n[t].trim();if(!i)continue;let a=i.match(jt);if(a){let t=0|parseInt(a[1],10),n=a[2];t!==0&&(Ue(n,t),Pt(e,n,a[3]),e.getTag().insertRules(t,r)),r.length=0}else r.push(i)}},It=e=>{let t=Nt(e.options.target).querySelectorAll(At);for(let n=0,r=t.length;n<r;n++){let r=t[n];r&&r.getAttribute(Oe)!==ke&&(Ft(e,r),r.parentNode&&r.parentNode.removeChild(r))}},Lt=!1;function Rt(){if(!1!==Lt)return Lt;if(typeof document<`u`){let e=document.head.querySelector(`meta[property="csp-nonce"]`);if(e)return Lt=e.nonce||e.getAttribute(`content`)||void 0;let t=document.head.querySelector(`meta[name="sc-nonce"]`);if(t)return Lt=t.getAttribute(`content`)||void 0}return Lt=typeof __webpack_nonce__<`u`?__webpack_nonce__:void 0}var zt=(e,t)=>{if(typeof document>`u`)throw De(20);let n=document.head,r=e||n,i=document.createElement(`style`),a=(e=>{let t=Array.from(e.querySelectorAll(`style[${Oe}]`));return t[t.length-1]})(r),o=a===void 0?null:a.nextSibling;i.setAttribute(Oe,ke),i.setAttribute(Ae,je);let s=t||Rt();return s&&i.setAttribute(`nonce`,s),r.insertBefore(i,o),i},Bt=class{constructor(e,t){this.element=zt(e,t),this.element.appendChild(document.createTextNode(``)),this.sheet=(e=>{if(e.sheet)return e.sheet;let t=e.getRootNode().styleSheets??document.styleSheets;for(let n=0,r=t.length;n<r;n++){let r=t[n];if(r.ownerNode===e)return r}throw De(17)})(this.element),this.length=0}insertRule(e,t){try{return this.sheet.insertRule(t,e),this.length++,!0}catch{return!1}}deleteRule(e){this.sheet.deleteRule(e),this.length--}getRule(e){let t=this.sheet.cssRules[e];return t&&t.cssText?t.cssText:``}},Vt=class{constructor(e,t){this.element=zt(e,t),this.nodes=this.element.childNodes,this.length=0}insertRule(e,t){if(e<=this.length&&e>=0){let n=document.createTextNode(t);return this.element.insertBefore(n,this.nodes[e]||null),this.length++,!0}return!1}deleteRule(e){this.element.removeChild(this.nodes[e]),this.length--}getRule(e){return e<this.length?this.nodes[e].textContent:``}},Ht=Ne,Ut={isServer:!Ne,useCSSOMInjection:!Fe},Wt=class e{static registerId(e){return Ve(e)}constructor(e=Ge,t={},n){this.options=Object.assign(Object.assign({},Ut),e),this.gs=t,this.keyframeIds=new Set,this.names=new Map(n),this.server=!!e.isServer,!this.server&&Ne&&Ht&&(Ht=!1,It(this)),Ot(this,()=>(e=>{let t=e.getTag(),{length:n}=t,r=``;for(let i=0;i<n;i++){let n=He(i);if(n===void 0)continue;let a=e.names.get(n);if(a===void 0||!a.size)continue;let o=t.getGroup(i);if(o.length===0)continue;let s=Oe+`.g`+i+`[id="`+n+`"]`,c=``;for(let e of a)e.length>0&&(c+=e+`,`);r+=o+s+`{content:"`+c+`"}/*!sc*/
`}return r})(this))}rehydrate(){!this.server&&Ne&&It(this)}reconstructWithOptions(t,n=!0){let r=new e(Object.assign(Object.assign({},this.options),t),this.gs,n&&this.names||void 0);return r.keyframeIds=new Set(this.keyframeIds),!this.server&&Ne&&t.target!==this.options.target&&Nt(this.options.target)!==Nt(t.target)&&It(r),r}allocateGSInstance(e){return this.gs[e]=(this.gs[e]||0)+1}getTag(){return this.tag||=(e=(({useCSSOMInjection:e,target:t,nonce:n})=>e?new Bt(t,n):new Vt(t,n))(this.options),new kt(e));var e}hasNameForId(e,t){var n;return(n=this.names.get(e)?.has(t))!=null&&n}registerName(e,t){Ve(e),e.startsWith(Ie)&&this.keyframeIds.add(e);let n=this.names.get(e);n?n.add(t):this.names.set(e,new Set([t]))}insertRules(e,t,n){this.registerName(e,t),this.getTag().insertRules(Ve(e),n)}clearNames(e){this.names.has(e)&&this.names.get(e).clear()}clearRules(e){this.getTag().clearGroup(Ve(e)),this.clearNames(e)}clearTag(){this.tag=void 0}},Gt=new WeakSet,Kt=new Set(`WebkitLineClamp animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth columnCount columns fillOpacity flex flexGrow flexShrink floodOpacity fontSizeAdjust fontWeight gridColumn gridColumnEnd gridColumnSpan gridColumnStart gridRow gridRowEnd gridRowSpan gridRowStart hyphenateLimitChars initialLetter lineHeight maskBorderOutset maskBorderSlice maskBorderWidth mathDepth opacity order orphans scale shapeImageThreshold stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth tabSize widows zIndex zoom`.split(` `));function qt(e,t){return t==null||typeof t==`boolean`||t===``?``:typeof t!=`number`||t===0||Kt.has(e)||e.startsWith(`--`)?String(t).trim():t+`px`}var Jt=47;function Yt(e){if(e.charCodeAt(0)===45&&e.charCodeAt(1)===45)return e;let t=``;for(let n=0;n<e.length;n++){let r=e.charCodeAt(n);t+=r>=65&&r<=90?`-`+String.fromCharCode(r+32):e[n]}return t.startsWith(`ms-`)?`-`+t:t}var Xt=Symbol.for(`sc-keyframes`);function Zt(e){return typeof e==`object`&&!!e&&Xt in e}function Qt(e){return bt(e)&&!(e.prototype&&e.prototype.isReactComponent)}var $t=e=>e==null||!1===e||e===``,en=Symbol.for(`react.client.reference`);function tn(e){return e.$$typeof===en}function nn(e,t){for(let n in e){let r=e[n];e.hasOwnProperty(n)&&!$t(r)&&(Array.isArray(r)&&Gt.has(r)||bt(r)?t.push(Yt(n)+`:`,r,`;`):Et(r)?(t.push(n+` {`),nn(r,t),t.push(`}`)):t.push(Yt(n)+`: `+qt(n,r)+`;`))}}function rn(e,t,n,r,i=[]){if($t(e))return i;if(typeof e==`string`)return i.push(e),i;if(typeof e==`function`)return tn(e)?i:Ct(e)?(i.push(`.${e.styledComponentId}`),i):Qt(e)&&t?rn(e(t),t,n,r,i):(i.push(e),i);if(Array.isArray(e)){for(let a=0;a<e.length;a++)rn(e[a],t,n,r,i);return i}if(typeof e==`object`){if(tn(e))return i;if(Ct(e))return i.push(`.${e.styledComponentId}`),i;if(Zt(e))return n?(e.inject(n,r),i.push(e.getName(r))):i.push(e),i;if(Et(e))return e.toString===Object.prototype.toString?(nn(e,i),i):(i.push(e.toString()),i)}return i.push(e.toString()),i}var an=tt(je),on=class{constructor(e,t,n){this.rules=e,this.componentId=t,this.baseHash=et(an,t),this.baseStyle=n,Wt.registerId(t)}generateAndInjectStyles(e,t,n){let r=this.baseStyle?this.baseStyle.generateAndInjectStyles(e,t,n):``;{let i=``;for(let r=0;r<this.rules.length;r++){let a=this.rules[r];if(typeof a==`string`)i+=a;else if(a){if(Qt(a)){let r=a(e);typeof r==`string`?i+=r:r!=null&&!1!==r&&(i+=Tt(rn(r,e,t,n)))}else i+=Tt(rn(a,e,t,n))}}if(i){this.dynamicNameCache||=new Map;let e=n.hash?n.hash+i:i,a=this.dynamicNameCache.get(e);if(!a){if(a=Qe(et(et(this.baseHash,n.hash),i)>>>0),this.dynamicNameCache.size>=200){let e=this.dynamicNameCache.keys().next().value;e!==void 0&&this.dynamicNameCache.delete(e)}this.dynamicNameCache.set(e,a)}if(!t.hasNameForId(this.componentId,a)){let e=n(i,`.`+a,void 0,this.componentId);t.insertRules(this.componentId,a,e)}r=wt(r,a)}}return r}},sn=/&/g;function cn(e,t){let n=0;for(;--t>=0&&e.charCodeAt(t)===92;)n++;return!(1&~n)}function ln(e){let t=e.length,n=``,r=0,i=0,a=0,o=!1,s=!1;for(let c=0;c<t;c++){let l=e.charCodeAt(c);if(a!==0||o||l!==Jt||e.charCodeAt(c+1)!==42){if(o)l===42&&e.charCodeAt(c+1)===Jt&&(o=!1,c++);else if(l!==34&&l!==39||cn(e,c)){if(a===0){if(l===123)i++;else if(l===125){if(i--,i<0){s=!0;let n=c+1;for(;n<t;){let t=e.charCodeAt(n);if(t===59||t===10)break;n++}n<t&&e.charCodeAt(n)===59&&n++,i=0,c=n-1,r=n;continue}i===0&&(n+=e.substring(r,c+1),r=c+1)}else l===59&&i===0&&(n+=e.substring(r,c+1),r=c+1)}}else a===0?a=l:a===l&&(a=0)}else o=!0,c++}return s||i!==0||a!==0?(r<t&&i===0&&a===0&&(n+=e.substring(r)),n):e}function un(e,t){let n=t+` `,r=`,`+n;for(let i=0;i<e.length;i++){let a=e[i];if(a.type===`rule`){a.value=(n+a.value).replaceAll(`,`,r);let e=a.props,t=[];for(let r=0;r<e.length;r++)t[r]=n+e[r];a.props=t}Array.isArray(a.children)&&a.type!==`@keyframes`&&un(a.children,t)}return e}function dn({options:e=Ge,plugins:t=We}=Ge){let n,r,i,a=(e,t,i)=>i.startsWith(r)&&i.endsWith(r)&&i.replaceAll(r,``).length>0?`.${n}`:e,o=t.slice();o.push(e=>{e.type===`rule`&&e.value.includes(`&`)&&(i||=RegExp(`\\${r}\\b`,`g`),e.props[0]=e.props[0].replace(sn,r).replace(i,a))}),e.prefix&&o.push(Te),o.push(Se);let s=[],c=Ce(o.concat(we(e=>s.push(e)))),l=(t,a=``,o=``,l=`&`)=>{n=l,r=a,i=void 0;let u=function(e){let t=e.indexOf(`//`)!==-1,n=e.indexOf(`}`)!==-1;if(!t&&!n)return e;if(!t)return ln(e);let r=e.length,i=``,a=0,o=0,s=0,c=0,l=0,u=!1;for(;o<r;){let t=e.charCodeAt(o);if(t!==34&&t!==39||cn(e,o)){if(s===0){if(t===Jt&&o+1<r&&e.charCodeAt(o+1)===42){for(o+=2;o+1<r&&(e.charCodeAt(o)!==42||e.charCodeAt(o+1)!==Jt);)o++;o+=2}else if(t!==40){if(t!==41){if(c>0)o++;else if(t===42&&o+1<r&&e.charCodeAt(o+1)===Jt)i+=e.substring(a,o),o+=2,a=o,u=!0;else if(t===Jt&&o+1<r&&e.charCodeAt(o+1)===Jt){for(i+=e.substring(a,o);o<r&&e.charCodeAt(o)!==10;)o++;a=o,u=!0}else t===123?l++:t===125&&l--,o++}else c>0&&c--,o++}else c++,o++}else o++}else s===0?s=t:s===t&&(s=0),o++}return u?(a<r&&(i+=e.substring(a)),l===0?i:ln(i)):l===0?e:ln(e)}(t),d=he(o||a?o+` `+a+` { `+u+` }`:u);return e.namespace&&(d=un(d,e.namespace)),s=[],xe(d,c),s},u=e,d=$e;for(let e=0;e<t.length;e++){if(!t[e].name)throw De(15);d=et(d,t[e].name)}return u!=null&&u.namespace&&(d=et(d,u.namespace)),u!=null&&u.prefix&&(d=et(d,`p`)),l.hash=d===$e?``:d.toString(),l}var fn=new Wt,pn=dn(),mn=W.createContext({shouldForwardProp:void 0,styleSheet:fn,stylis:pn,stylisPlugins:void 0});mn.Consumer;function hn(){return W.useContext(mn)}var gn=W.createContext(void 0);gn.Consumer;function _n(){let e=W.useContext(gn);if(!e)throw De(18);return e}function vn(e){let t=W.useContext(gn),n=W.useMemo(()=>function(e,t){if(!e)throw De(14);if(bt(e))return e(t);if(Array.isArray(e)||typeof e!=`object`)throw De(8);return t?Object.assign(Object.assign({},t),e):e}(e.theme,t),[e.theme,t]);return e.children?W.createElement(gn.Provider,{value:n},e.children):null}var yn={};function bn(e,t){let n=typeof e==`string`?Ye(e):`sc`;yn[n]=(yn[n]||0)+1;let r=n+`-`+nt(je+n+yn[n]);return t?t+`-`+r:r}function xn(e,t,n){let r=St(e),i=e,a=!it(e),{attrs:o=We,componentId:s=bn(t.displayName,t.parentComponentId),displayName:c=at(e)}=t,l=t.displayName&&t.componentId?Ye(t.displayName)+`-`+t.componentId:t.componentId||s,u=r&&i.attrs?i.attrs.concat(o).filter(Boolean):o,{shouldForwardProp:d}=t;if(r&&i.shouldForwardProp){let e=i.shouldForwardProp;if(t.shouldForwardProp){let n=t.shouldForwardProp;d=(t,r)=>e(t,r)&&n(t,r)}else d=e}let f=new on(n,l,r?i.componentStyle:void 0);function p(e,t){return function(e,t,n){let{attrs:r,componentStyle:i,defaultProps:a,foldedComponentIds:o,styledComponentId:s,target:c}=e,l=W.useContext(gn),u=hn(),d=e.shouldForwardProp||u.shouldForwardProp,f=Ke(t,l,a)||Ge,[p,m]=function(e,t,n){let r=Object.assign(Object.assign({},t),{className:void 0,theme:n}),i=null,a=e.length>1;for(let t=0;t<e.length;t++){let n=e[t],o=bt(n)?n(a?Object.assign({},r):r):n;for(let e in o)e===`className`?r.className=wt(r.className,o[e]):e===`style`?r.style=Object.assign(Object.assign({},r.style),o[e]):o[e]===void 0?e in r&&(r[e]!==void 0&&(i||=[]).push(e),r[e]=void 0):r[e]=o[e]}return`className`in t&&typeof t.className==`string`&&(r.className=wt(r.className,t.className)),[r,i]}(r,t,f),h=i.generateAndInjectStyles(p,u.styleSheet,u.stylis),g=p.as||c,_=it(g),v=function(e,t,n,r,i,a){let o={};for(let s in e)s[0]===`$`||s===`as`||s===`theme`&&e.theme===n||(s===`forwardedAs`?e.forwardedAs!==void 0&&(o.as=e.forwardedAs):e[s]===void 0?s===`className`||i||a!==null&&a.indexOf(s)!==-1||r&&!r(s,t)||(o[s]=void 0):r&&!r(s,t)||(o[s]=e[s]));return o}(p,g,f,d,_,m),y=wt(o,s);return h&&(y+=` `+h),p.className&&(y+=` `+p.className),v[_&&g.includes(`-`)?`class`:`className`]=y,n&&(v.ref=n),(0,W.createElement)(g,v)}(m,e,t)}p.displayName=c;let m=W.forwardRef(p);return m.attrs=u,m.componentStyle=f,m.displayName=c,m.shouldForwardProp=d,m.foldedComponentIds=r?wt(i.foldedComponentIds,i.styledComponentId):``,m.styledComponentId=l,m.target=r?i.target:e,Object.defineProperty(m,"defaultProps",{get(){return this._foldedDefaultProps},set(e){this._foldedDefaultProps=r?function(e,...t){for(let n of t)Dt(e,n,!0);return e}({},i.defaultProps,e):e}}),Ot(m,()=>`.${m.styledComponentId}`),a&&yt(m,e,{attrs:!0,componentStyle:!0,displayName:!0,foldedComponentIds:!0,shouldForwardProp:!0,styledComponentId:!0,target:!0}),m}var Sn=new Set(`a.abbr.address.area.article.aside.audio.b.bdi.bdo.blockquote.body.button.br.canvas.caption.cite.code.col.colgroup.data.datalist.dd.del.details.dfn.dialog.div.dl.dt.em.embed.fieldset.figcaption.figure.footer.form.h1.h2.h3.h4.h5.h6.header.hgroup.hr.html.i.iframe.img.input.ins.kbd.label.legend.li.main.map.mark.menu.meter.nav.object.ol.optgroup.option.output.p.picture.pre.progress.q.rp.rt.ruby.s.samp.search.section.select.slot.small.span.strong.sub.summary.sup.table.tbody.td.template.textarea.tfoot.th.thead.time.tr.u.ul.var.video.wbr.circle.clipPath.defs.ellipse.feBlend.feColorMatrix.feComponentTransfer.feComposite.feConvolveMatrix.feDiffuseLighting.feDisplacementMap.feDistantLight.feDropShadow.feFlood.feFuncA.feFuncB.feFuncG.feFuncR.feGaussianBlur.feImage.feMerge.feMergeNode.feMorphology.feOffset.fePointLight.feSpecularLighting.feSpotLight.feTile.feTurbulence.filter.foreignObject.g.image.line.linearGradient.marker.mask.path.pattern.polygon.polyline.radialGradient.rect.stop.svg.switch.symbol.text.textPath.tspan.use`.split(`.`));function Cn(e,t){let n=[e[0]];for(let r=0,i=t.length;r<i;r+=1)n.push(t[r],e[r+1]);return n}var wn=e=>(Gt.add(e),e);function G(e,...t){if(bt(e)||Et(e))return wn(rn(Cn(We,[e,...t])));let n=e;return t.length===0&&n.length===1&&typeof n[0]==`string`?rn(n):wn(rn(Cn(n,t)))}function Tn(e,t,n=Ge){if(!t)throw De(1,t);let r=(r,...i)=>e(t,n,G(r,...i));return r.attrs=r=>Tn(e,t,Object.assign(Object.assign({},n),{attrs:Array.prototype.concat(n.attrs,r).filter(Boolean)})),r.withConfig=r=>Tn(e,t,Object.assign(Object.assign({},n),r)),r}var En=e=>Tn(xn,e),K=En;Sn.forEach(e=>{K[e]=En(e)});var Dn=new WeakMap,On=class{constructor(e,t){this.rules=e,this.componentId=t,this.isStatic=function(e){for(let t=0;t<e.length;t+=1)if(bt(e[t]))return!1;return!0}(e),Wt.registerId(this.componentId)}removeStyles(e,t){(function(e,t,n){let r=Dn.get(e),i=r?.get(t);r!==void 0&&i!==void 0&&(i.delete(n),i.size===0&&r.delete(t))})(t,this.componentId,e),this.rebuildGroup(t,Dn.get(t)?.get(this.componentId))}renderStyles(e,t,n,r){let i=this.componentId;if(this.isStatic){if(n.hasNameForId(i,i+e))(function(e,t,n){return(Dn.get(e)?.get(t))?.get(n)})(n,i,e)===void 0&&this.computeRules(e,t,n,r);else{let a=this.computeRules(e,t,n,r);n.insertRules(i,a.name,a.rules)}return}let a=this.buildEntry(e,t,n,r),o=this.entriesFor(n),s=o.get(e);if(o.set(e,a),n.server&&!s)n.insertRules(i,a.name,a.rules);else{if(!n.server&&s){let e=s.rules,t=a.rules;if(e.length===t.length){let n=!0;for(let r=0;r<e.length;r++)if(e[r]!==t[r]){n=!1;break}if(n)return}}this.rebuildGroup(n,o)}}buildEntry(e,t,n,r){let i=Tt(rn(this.rules,t,n,r));return{name:this.componentId+e,rules:r(i,``)}}computeRules(e,t,n,r){let i=this.buildEntry(e,t,n,r);return this.entriesFor(n).set(e,i),i}entriesFor(e){let t=Dn.get(e);t===void 0&&(t=new Map,Dn.set(e,t));let n=t.get(this.componentId);return n===void 0&&(n=new Map,t.set(this.componentId,n)),n}rebuildGroup(e,t){if(e.clearRules(this.componentId),t!==void 0)for(let n of t.values())e.insertRules(this.componentId,n.name,n.rules)}};function kn(e,...t){let n=G(e,...t),r=`sc-global-${nt(JSON.stringify(n))}`,i=new On(n,r),a=e=>{let t=hn(),n=W.useContext(gn),a;{let e=W.useRef(null);e.current!==null&&e.current.sheet===t.styleSheet||(e.current={instance:t.styleSheet.allocateGSInstance(r),sheet:t.styleSheet}),a=e.current.instance}return t.styleSheet.server&&o(a,e,t.styleSheet,n,t.stylis),W.useLayoutEffect(()=>{t.styleSheet.server||o(a,e,t.styleSheet,n,t.stylis)},i.isStatic?[a,t.styleSheet,i]:[a,e,t.styleSheet,n,t.stylis,i]),W.useLayoutEffect(()=>()=>{t.styleSheet.server||i.removeStyles(a,t.styleSheet)},[a,t.styleSheet,i]),null};function o(e,t,n,r,o){if(i.isStatic)i.renderStyles(e,Le,n,o);else{let s=Object.assign(Object.assign({},t),{theme:Ke(t,r,a.defaultProps)});i.renderStyles(e,s,n,o)}}return W.memo(a)}var An,jn=class{constructor(e,t){this[An]=!0,this.inject=(e,t=pn)=>{let n=this.getName(t);if(!e.hasNameForId(this.id,n)){let r=t(this.rules,n,`@keyframes`);e.insertRules(this.id,n,r)}},this.name=e,this.id=Ie+e,this.rules=t,Ve(this.id),Ot(this,()=>{throw De(12,String(this.name))})}getName(e=pn){return e.hash?this.name+Qe(e.hash>>>0):this.name}};function Mn(e,...t){let n=Tt(G(e,...t));return new jn(nt(n),n)}An=Xt,`${Oe}`,`${Oe}`,`${Oe}`;var q=[{id:`tier01`,name:`Kilobytes`,symbol:`KB`,baseCost:1e3,costResourceId:`base`,producesResourceId:`bytes`,baseTickSpeedSeconds:1},{id:`tier02`,name:`Megabytes`,symbol:`MB`,baseCost:1e6,costResourceId:`base`,producesResourceId:`tier01`,baseTickSpeedSeconds:2},{id:`tier03`,name:`Gigabytes`,symbol:`GB`,baseCost:1e9,costResourceId:`base`,producesResourceId:`tier02`,baseTickSpeedSeconds:3},{id:`tier04`,name:`Terabytes`,symbol:`TB`,baseCost:1e12,costResourceId:`base`,producesResourceId:`tier03`,baseTickSpeedSeconds:4},{id:`tier05`,name:`Petabytes`,symbol:`PB`,baseCost:1e15,costResourceId:`base`,producesResourceId:`tier04`,baseTickSpeedSeconds:5},{id:`tier06`,name:`Exabytes`,symbol:`EB`,baseCost:1e18,costResourceId:`base`,producesResourceId:`tier05`,baseTickSpeedSeconds:6},{id:`tier07`,name:`Zettabytes`,symbol:`ZB`,baseCost:1e21,costResourceId:`base`,producesResourceId:`tier06`,baseTickSpeedSeconds:7},{id:`tier08`,name:`Yottabytes`,symbol:`YB`,baseCost:1e24,costResourceId:`base`,producesResourceId:`tier07`,baseTickSpeedSeconds:8},{id:`tier09`,name:`Ronnabytes`,symbol:`RB`,baseCost:1e27,costResourceId:`base`,producesResourceId:`tier08`,baseTickSpeedSeconds:9},{id:`tier10`,name:`Quettabytes`,symbol:`QB`,baseCost:1e30,costResourceId:`base`,producesResourceId:`tier09`,baseTickSpeedSeconds:10}],Nn=Object.assign(Object.create(null),Object.fromEntries(q.map(e=>[e.id,e]))),Pn=Object.assign(Object.create(null),Object.fromEntries(q.map((e,t)=>[e.id,t]))),Fn=Object.fromEntries(q.map(e=>[e.id,e.symbol])),In=Object.fromEntries(q.map(e=>[e.id,e.baseTickSpeedSeconds])),Ln=`bytes`,Rn=e=>e===`bytes`?`B`:Fn[e]||`b`,zn=e=>In[e]??1,Bn=`base`,Vn=1e100,Hn=Vn*8,Un=10**120*8,Wn=(e,t,n,r,i,a,o={})=>({id:t,layer:`F`,target:`${n===`tierTickspeed`?`⚙ `:``}${q[e].name}`,codename:r,automation:{kind:n,key:q[e].id},effect:i,rule:a,goal:Hn,levers:o}),Gn=[Wn(0,`F1`,`tierAutobuyer`,`Half Duplex`,`halfDuplex`,`Kilobytes produce at half speed.`,{clockSpeedPower:.85}),Wn(1,`F2`,`tierAutobuyer`,`Write Lock`,`writeLock`,`Buying Megabytes pauses production briefly.`,{scaleUpPower:.9}),Wn(2,`F3`,`tierAutobuyer`,`Cascade Delete`,`cascadeDelete`,`Buying Gigabytes resets lower tiers' owned counts.`,{costMultiplier:3}),Wn(3,`F4`,`tierAutobuyer`,`Premium Tier`,`premiumTier`,`Terabytes cost ×1000.`,{clockSpeedPower:.85}),Wn(4,`F5`,`tierAutobuyer`,`Hard Refresh`,`hardRefresh`,`Petabytes owned resets every 5 min.`),Wn(5,`F6`,`tierAutobuyer`,`Address Space`,`addressSpace`,`Exabytes is the top tier.`,{scaleUpPower:2,clockSpeedPower:1.5}),Wn(6,`F7`,`tierAutobuyer`,`Single Instance`,`singleInstance`,`Scale Up never doubles Zettabytes.`,{costMultiplier:3}),Wn(7,`F8`,`tierAutobuyer`,`Memory Leak`,`memoryLeak`,`Yottabytes lose 1% owned per second.`),Wn(8,`F9`,`tierAutobuyer`,`Bit Rot`,`bitRot`,`Corruption grows exponentially; if it passes your Bits, the cycle restarts.`,{scaleUpPower:.85}),Wn(9,`F10`,`tierAutobuyer`,`Flat Rate`,`flatRate`,`Quettabytes get no level multiplier.`),Wn(0,`F11`,`tierTickspeed`,`Clock Gated`,`clockGated`,`Kilobytes tickspeed disabled.`,{clockSpeedPower:.4}),Wn(1,`F12`,`tierTickspeed`,`Half Step`,`halfStep`,`Megabytes tickspeed gives 5% per level, not 10%.`,{scaleUpPower:.75}),Wn(2,`F13`,`tierTickspeed`,`Clock Skew`,`clockSkew`,`Gigabytes delivery period ×2.`,{costMultiplier:10}),Wn(3,`F14`,`tierTickspeed`,`Rate Limit`,`rateLimit`,`Terabytes tickspeed capped at +3 levels.`,{scaleUpPower:.65,costMultiplier:3}),Wn(4,`F15`,`tierTickspeed`,`Clock Drift`,`clockDrift`,`Petabytes tickspeed loses a level every 10 min.`,{clockSpeedPower:.75,costMultiplier:10}),Wn(5,`F16`,`tierTickspeed`,`Egress Fees`,`egressFees`,`Exabytes tickspeed levels cost one level more.`,{costMultiplier:20}),Wn(6,`F17`,`tierTickspeed`,`Noisy Neighbour`,`noisyNeighbour`,`Each Zettabytes tickspeed level slows other tiers 2%.`,{production:.5,clockSpeedPower:.75}),Wn(7,`F18`,`tierTickspeed`,`Daisy Chain`,`daisyChain`,`Yottabytes tickspeed capped at Zettabytes' level.`,{scaleUpPower:.6}),Wn(8,`F19`,`tierTickspeed`,`Duty Cycle`,`dutyCycle`,`Ronnabytes tickspeed alternates 30 s on, 30 s off.`,{clockSpeedPower:.25}),Wn(9,`F20`,`tierTickspeed`,`Burn Rate`,`burnRate`,`Quettabytes tickspeed spends its full requirement.`,{production:.5,scaleUpPower:.75,costMultiplier:3}),{id:`F21`,layer:`F`,target:`Accelerate`,codename:`Base Clock`,automation:{kind:`global`,key:`speedUp`},effect:`clockSpeedDisabled`,rule:`Accelerate is disabled.`,goal:Hn,levers:{costMultiplier:30}},{id:`F22`,layer:`F`,target:`Scale Up`,codename:`Scale Out`,automation:{kind:`global`,key:`scaleUp`},effect:`scaleUpNoDoubling`,rule:`Scale Up doubles nothing.`,goal:Hn},{id:`F23`,layer:`F`,target:`Restage`,codename:`Code Freeze`,automation:{kind:`global`,key:`restage`},effect:`restageDisabled`,rule:`Restage disabled.`,goal:Hn,levers:{costMultiplier:250}},{id:`F24`,layer:`F`,target:`Overclock`,codename:`Stock Cooling`,automation:{kind:`global`,key:`overclock`},effect:`overclockDisabled`,rule:`Overclock is disabled.`,goal:Hn,levers:{scaleUpPower:.5,clockSpeedPower:.5,costMultiplier:40}},{id:`F25`,layer:`F`,target:`Purge`,codename:`Scope Creep`,automation:{kind:`global`,key:`purge`},effect:`raisedGoal`,rule:`Higher Purge goal; no freeze at 1 Googol.`,goal:Un,levers:{clockSpeedPower:.5,costMultiplier:30}}],Kn=({production:e,clockSpeedPower:t,scaleUpPower:n,costMultiplier:r}={})=>[e!=null&&`Production ×${e}.`,t!=null&&`Accelerate ^${t}.`,n!=null&&`Scale Up ^${n}.`,r!=null&&`Costs ×${r}.`].filter(Boolean),qn=Gn.map(e=>{let t=[e.rule,...Kn(e.levers)];return{...e,rules:t,rule:t.join(` `)}}),Jn=.5,Yn=1e3,Xn=.01,Zn=1e3,Qn=1e6,$n=.05,er=.02,tr=Object.fromEntries(qn.map(e=>[e.id,e])),nr=new Set(qn.map(e=>e.id)),rr={enabled:!0},ir={enabled:!0},ar={enabled:!1},or={enabled:!1},sr=.4,cr=.02,lr=.1,ur=.05,dr=.01,fr=.01,pr=.02,mr=.1,hr=3600,gr=e=>Math.max(5,e),_r=[1,2,3,4,5,6,7,8,9,10],vr=Math.round((1.1+ur*_r.length)*1e6)/1e6,yr=`kibiNotKilo`,br=[{id:`firstSession`,name:`First session`,boostArea:`foundry`,reveal:null},{id:`foundry`,name:`Foundry`,boostArea:`foundry`,reveal:{kind:`storageUnlocked`}},{id:`foundrySpeed`,name:`Foundry speed`,boostArea:`foundry`,reveal:{kind:`foundrySpeedUnlocked`,min:2}},{id:`power`,name:`Power`,boostArea:`power`,reveal:{kind:`anyOf`,conditions:[{kind:`powerPageUnlocked`},{kind:`achievementEarned`,id:`powerUser`}]}},{id:`tierLadder`,name:`Tier ladder`,boostArea:`factory`,reveal:{kind:`storageUnlocked`}},{id:`earlyFactory`,name:`Early Factory`,boostArea:`factory`,reveal:{kind:`factoryUnlocked`}},{id:`levelPower`,name:`Level power`,boostArea:`factory`,reveal:{kind:`storageUnlocked`}},{id:`overclockStep`,name:`Overclock step`,boostArea:`factory`,reveal:{kind:`anyOf`,conditions:[{kind:`tierPurchased`,tierId:`tier10`},{kind:`achievementEarned`,id:`tier10Bought`}]}},{id:`firstPurge`,name:`First Purge and after`,boostArea:`purgePoints`,reveal:{kind:`googolReached`}},{id:`latePurge`,name:`Late Purge layer`,boostArea:`purgePoints`,reveal:{kind:`lifetimePurges`,min:1}},{id:`factoryChallenges`,name:`Factory Challenges`,boostArea:`factory`,completionBonusRate:0,reveal:{kind:`challengesPageUnlocked`}},{id:`reboot`,name:`Reboot`,boostArea:`kernels`,reveal:{kind:`rebootReached`}},{id:`secrets`,name:`Dark web`,boostArea:null,reveal:{kind:`secretsEarned`,min:1}}],xr=[`Kilo-what?`,`Mega bite`,`Giga-what now`,`Tera-fying`,`Peta-fied`,`Exa-ggerated`,`Zetta slow`,`Yotta be kidding me`,`Ronna-way process`,`Quetta while`],Sr=[1,3,6,8,q.length],Cr=[{arrayStepGain:.02},{arrayStepGain:.03},{lakeSpeed:.05},{lakeSpeed:.05},{syncedBitrate:!0}],wr=e=>`${Math.round(e*1e3)/10}%`,Tr=({arrayStepGain:e,lakeSpeed:t,syncedBitrate:n})=>{let r=[],i=[];return e&&(r.push(`Disk step ${wr(e)}`),i.push(`Disk steps close ${wr(e)} of the gap (was 1%)`)),t&&(r.push(`Lake speed +${wr(t)}`),i.push(`Every Data Lake +${wr(t)} of pool Bandwidth`)),n&&(r.push(`One Upgrade does both`),i.push(`Bitrate always matches Capacity`)),{shortBonus:r.join(`, `),bonus:i.join(`. `),rewardReplaces:e?`diskStep`:null,details:[e&&`Disk steps are the size steps inside a pool that have no Flush Pool upgrade yet; each closes part of its gap to 1.0.`,n&&`There is no separate Upgrade Bitrate; every Upgrade raises both.`].filter(Boolean).join(` `)||null}},Er=`buyMaxRush`,Dr=1e3,Or=[10,100,1e3].map(e=>e*8),kr=.5,Ar=1024,jr={pingDecay:{base:1,combine:`min`},pingTap:{base:5,combine:`max`}},Mr=[2,4],Nr=[22,6],Pr=3e3,Fr=[{id:`helloWorld`,name:`Hello, World`,group:`firstSession`,trigger:`Ping for the first time`,short:`Ping`,shortBonus:`Byte Generator unlocked.`,condition:{kind:`counter`,key:`pings`,min:1}},{id:`itCompiles`,name:`It compiles, ship it`,group:`firstSession`,trigger:`Compile for the first time`,short:`Compile`,shortBonus:`Starts automatic bit production`,condition:{kind:`byteCreated`}},{id:`pingOfDeath`,details:`Counts every Ping you have ever made, across Purges and Reboots.`,name:`Ping of Death`,group:`firstSession`,trigger:`Ping 256 times`,short:`Ping ×256`,shortBonus:`Ping bonus lasts 2× as long`,bonus:`Ping bonus fades ${kr}%/s (was 1%/s)`,effect:{kind:`pingDecay`,value:kr},condition:{kind:`counter`,key:`pings`,min:256}},{id:`pressAnyKey`,name:`Press any key`,group:`firstSession`,trigger:`Ping ${Ar} times`,short:`Ping ×${Ar}`,shortBonus:`Each Ping +10%`,bonus:`Each Ping adds 10% bonus (was 5%)`,effect:{kind:`pingTap`,value:10},condition:{kind:`counter`,key:`pings`,min:Ar}},...Or.map((e,t)=>({id:`bitrateGain${t+1}`,name:[`Baud to the bone`,`Bit by bit`,`Full throttle`][t],group:`firstSession`,trigger:`Reach ${e/8} B Capacity`,short:`${e/8} B Capacity`,shortBonus:`Bitrate ×2`,bonus:t===2?`Bitrate ×2 (full pace)`:`Bitrate ×2`,...t===2?{details:`Full pace: Bitrate = √Capacity in B/s.`}:{},condition:{kind:`introCapacity`,minBits:e}})),{id:yr,name:`Kibi, not Kilo`,group:`firstSession`,trigger:`Reach 1 KiB Data Stream capacity`,short:`1 KiB Capacity`,shortBonus:`Unlocks Storage Pools`,condition:{kind:`storagePoolMilestone`}},...[[`foundrySprint`,`Steady Does It`,`Apply 1× and let a Storage Pool fill`,`Fill Staging at 1×`,`1 hour`,`Apply 1× on a pool or the Data Stream and wait for an affected pool’s Staging to fill. No benchmark needed.`],[`foundrySlowWins`,`Quick Start`,`Apply a faster speed and reach 25% Staging`,`Reach 25% at a faster speed`,`10 minutes`,`After Steady Does It, apply a speed above 1× while Staging is below a quarter. Let an affected pool reach 25%.`],[`foundryHandoff`,`Local Control`,`Try a different speed in a TB+ pool`,`Use a different speed in a TB+ pool`,`1 minute`,`After Quick Start, apply a speed different from the Data Stream in a TB or larger pool. Let it reach full at 1× or 25% at a faster speed.`]].map(([e,t,n,r,i,a])=>({id:e,name:t,trigger:n,short:r,details:a,group:`foundrySpeed`,shortBonus:`Speed cooldown ${i}`,bonus:`Foundry speed cooldown: ${i}`,condition:{kind:`counter`,key:e,min:1},...e===`foundryHandoff`?{reveal:{kind:`foundrySpeedUnlocked`,min:4}}:{}})),...Sr.map((e,t)=>({id:`reclaim${t+1}`,name:[`Flush with success`,`Garbage, collected`,`Marie Kondo'd`,`Swamp drained`,`The Great Flushening`][t],group:`foundry`,trigger:e===1?`Flush a Storage pool for the first time`:t===Sr.length-1?`Flush every Storage pool at least once`:`Flush ${e} different Storage pools`,short:e===1?`Flush a pool`:t===Sr.length-1?`Flush every pool`:`Flush ${e} pools`,...Tr(Cr[t]),condition:{kind:`poolsCompacted`,min:e}})),...q.map((e,t)=>({id:`tier${String(t+1).padStart(2,`0`)}Bought`,name:xr[t],group:`tierLadder`,trigger:`Buy your first ${e.name}`,short:`Buy ${e.symbol}`,...t===0&&{shortBonus:`+0.1 per-level multiplier`,bonus:`Per-level multiplier ×${1 .toFixed(1)} → ×${1.1.toFixed(1)}`},condition:{kind:`tierPurchased`,tierId:e.id}})),{id:`quettaSpent`,details:`You must click Restage yourself; Auto Restage does not count. Afterwards Quettabytes arrive 1 every 10 s at 1 completed level, every 5 s at 10, every 3.33 s at 100.`,name:`Quetta broke`,group:`tierLadder`,trigger:`Restage while holding 0 Quettabytes`,short:`Restage at 0 QB`,reveal:{kind:`anyOf`,conditions:[{kind:`tierPurchased`,tierId:`tier10`},{kind:`achievementEarned`,id:`tier10Bought`}]},shortBonus:`QB credited without balance`,bonus:`Quettabytes credited regardless of balance`,condition:{kind:`counter`,key:`emptyRestages`,min:1}},{id:`mooresLaw`,name:`Moore's Law`,group:`earlyFactory`,trigger:`Scale Up twice within 18 seconds of play`,short:`Scale Up ×2 in 18 s`,reveal:{kind:`anyOf`,conditions:[{kind:`scaleUpRevealed`},{kind:`achievementEarned`,id:`mooresLaw`}]},condition:{kind:`counter`,key:`quickScaleUps`,min:1}},{id:`tickTock`,name:`Tick tock`,group:`earlyFactory`,trigger:`Buy your first Accelerate level`,short:`Accelerate 1`,condition:{kind:`clockSpeedLevel`,min:1}},{id:`megahertzMyth`,name:`Megahertz myth`,group:`earlyFactory`,trigger:`Reach Accelerate level 10`,short:`Accelerate 10`,shortBonus:`Accelerate starts at 10 B`,bonus:`Accelerate starts at 10 B instead of 1,000 B.`,condition:{kind:`clockSpeedLevel`,min:10}},{id:`warrantyVoid`,name:`Warranty void`,group:`earlyFactory`,trigger:`Overclock for the first time`,short:`Overclock`,reveal:{kind:`anyOf`,conditions:[{kind:`tierPurchased`,tierId:`tier10`},{kind:`achievementEarned`,id:`tier10Bought`}]},condition:{kind:`overclocked`}},{id:Er,details:`Any button on any screen works, as long as all ten clicks are on the same one. Automation does not count, and clicking a different button in between starts the count over. Buy max makes each purchase buy every affordable level.`,name:`Click fast, buy max`,group:`earlyFactory`,trigger:`Click one button 10× within 1 second`,short:`Click ×10 in 1 s`,shortBonus:`Unlocks Buy max`,bonus:`Unlocks Buy max (Firmware → Prestige)`,progressLabel:`Best`,condition:{kind:`anyOf`,conditions:[{kind:`counter`,key:`maxRapidClicks`,min:10},{kind:`legacyBuyMax`}]}},..._r.map((e,t)=>({id:`levelPower${t+1}`,name:[`High five`,`Five alive`,`Take five`,`The Fifth Element`,`Jackson 5`,`Six pack`,`Lucky seven`,`Eight is enough`,`Cloud nine`,`Perfect ten`][t],group:`levelPower`,trigger:`Complete ${gr(e)} levels on ${q[e-1].name}`,short:`${q[e-1].symbol} level ${gr(e)}`,shortBonus:`+${ur} per-level multiplier`,bonus:`Per-level multiplier +${ur} (×${vr} with all ten)`,condition:{kind:`tierLevel`,tierId:q[e-1].id,min:gr(e)+1}})),{id:`overclockStep1`,name:`Patient Overclock`,group:`overclockStep`,short:`First Overclock at 6+`,shortBonus:`Overclock step −1`,trigger:`First Overclock of a Purge at 6+ levels`,bonus:`Overclock step +4 → +3`,details:`Levels are completed last-tier levels. The Overclock step is how many more completed levels each later Overclock needs than the one before.`,condition:{kind:`counter`,key:`maxFirstOverclock`,min:6}},{id:`overclockStep2`,name:`Overclock fast`,group:`overclockStep`,short:`Purge with ≤10 Scale Ups per Overclock`,shortBonus:`Overclock step −1`,trigger:`Purge with ≤10 Scale Ups per Overclock`,bonus:`Overclock step +3 → +2`,details:`After earning Patient Overclock, reach Overclock readiness and Purge. The Scale Up counter must stay at 10 or less in each stretch, including the stretch before Purge. Each Overclock starts a new count. Scale Up Head Start counts; Accelerate is allowed.`,condition:{kind:`counter`,key:`acceleratelessOverclocks`,min:1}},{id:`overclockStep3`,name:`Beyond Googol`,group:`overclockStep`,short:`DeGoogol, Overclock at 12+`,shortBonus:`Overclock step −1`,trigger:`After DeGoogol, Overclock at 12+ levels`,bonus:`Overclock step +2 → +1`,details:`Counts only after Overclock fast. Levels are completed last-tier levels.`,condition:{kind:`counter`,key:`overflowDeepOverclock`,min:1}},{id:`powerUser`,name:`Power user`,group:`power`,trigger:`Unlock the Power page`,short:`Unlock Power`,condition:{kind:`powerPageUnlocked`}},{id:`batteriesIncluded`,name:`Batteries included`,group:`power`,trigger:`Build your first Battery`,short:`First Battery`,condition:{kind:`computeEntityBuilt`,fromIndex:1}},{id:`turboButton`,name:`Turbo button`,group:`power`,trigger:`Activate your first Turbo Boost`,short:`First Turbo`,condition:{kind:`counter`,key:`turboBoosts`,min:1}},{id:`stackOverflow`,name:`Stack Overflow`,group:`power`,trigger:`Stack a Boost to its maximum`,short:`Max Boost stack`,condition:{kind:`counter`,key:`maxBoostStack`,min:1}},{id:`coldFusion`,name:`Cold fusion`,group:`power`,trigger:`Build your first Fusion`,short:`First Fusion`,condition:{kind:`computeEntityBuilt`,fromIndex:9}},{id:`justGoogolIt`,name:`Just Googol it`,group:`firstPurge`,trigger:`Reach 1 Googol Bytes`,short:`1 Googol Bytes`,reveal:{kind:`storageUnlocked`},condition:{kind:`googolReached`}},{id:`remindMeLater`,name:`Remind me later`,group:`secrets`,secret:!0,trigger:`Leave a Purge pending for over 1 hour of play`,short:`Purge pending >1 h`,shortBonus:`A snooze button for your snooze button`,condition:{kind:`purgeWait`}},{id:`nap`,name:`Nap`,group:`firstPurge`,trigger:`Stay away for 4 hours in one go`,short:`4 h away`,progressLabel:`Best (h)`,condition:{kind:`counter`,key:`longestSleepHours`,min:4}},{id:`siesta`,name:`Siesta`,group:`firstPurge`,trigger:`Stay away for 8 hours in one go`,short:`8 h away`,progressLabel:`Best (h)`,condition:{kind:`counter`,key:`longestSleepHours`,min:8}},{id:`sweetDreams`,name:`Sweet Dreams`,group:`firstPurge`,trigger:`Stay away for 16 hours in one go`,short:`16 h away`,progressLabel:`Best (h)`,condition:{kind:`counter`,key:`longestSleepHours`,min:16}},{id:`hibernate`,name:`Hibernate`,group:`firstPurge`,trigger:`Stay away for 24 hours in one go`,short:`24 h away`,progressLabel:`Best (h)`,condition:{kind:`counter`,key:`longestSleepHours`,min:24}},{id:`startAllOver`,name:`Wait, do I start all over?`,group:`firstPurge`,trigger:`Purge for the first time`,short:`Purge`,condition:{kind:`lifetimePurges`,min:1}},{id:`tenTypes`,name:`There are 10 types of people`,group:`firstPurge`,trigger:`Purge at least 2 times`,short:`Purge ×2`,condition:{kind:`lifetimePurges`,min:2}},{id:`scriptKiddie`,name:`Script kiddie`,group:`firstPurge`,trigger:`Unlock your first autobuyer`,short:`First autobuyer`,condition:{kind:`autobuyers`,mode:`any`}},{id:`jumpTheQueue`,name:`Jump the Queue`,group:`firstPurge`,reveal:{kind:`autobuyers`,mode:`any`},short:`Start 3 tiers ahead of autobuyers`,trigger:`Start 3 tiers ahead of a lower autobuyer`,details:`Your chosen tier must have zero owned units and an unlocked autobuyer. A lower tier must own units and have an enabled autobuyer that can afford its next purchase from the same Bits balance before you buy. The current Buy mode decides whether it needs one unit or the rest of a level. Each tier counts once, across resets. Afterwards tier autobuyers prioritize tiers with zero owned units, in KB → QB order within each group.`,shortBonus:`Autobuyers start empty tiers first`,bonus:`Autobuyers fill empty tiers first`,condition:{kind:`queueJumpTiers`,min:3}},{id:`hex10`,name:`0x10`,group:`firstPurge`,trigger:`Purge at least 16 times`,short:`Purge ×16`,shortBonus:`Purge Dividend level 1, free`,bonus:`Unlocks a 10% Purge Dividend`,condition:{kind:`lifetimePurges`,min:16}},{id:`cronJob`,name:`Cron job`,group:`firstPurge`,trigger:`Unlock every tier autobuyer`,short:`All autobuyers`,condition:{kind:`autobuyers`,mode:`all`}},{id:`noHands`,name:`Look ma, no hands`,group:`secrets`,secret:!0,trigger:`Purge with no manual tier purchase`,short:`Hands-free Purge`,shortBonus:`A round of applause. No hands involved.`,condition:{kind:`counter`,key:`handsFreePurges`,min:1}},{id:`stillClicker`,name:`Oh, it's still a clicker game!`,group:`secrets`,secret:!0,trigger:`Ping while every tier autobuyer is unlocked`,short:`Ping, all automated`,shortBonus:`A mouse click, signed by the mouse`,condition:{kind:`counter`,key:`automatedPings`,min:1}},{id:`lossless`,name:`Lossless`,group:`latePurge`,trigger:`Buy your first Compression level`,short:`Compression 1`,condition:{kind:`doublePpLevel`,min:1}},{id:`middleOut`,name:`Middle-out`,group:`latePurge`,trigger:`Reach Compression level 5`,short:`Compression 5`,condition:{kind:`doublePpLevel`,min:5}},{id:`zipBomb`,name:`Zip bomb`,group:`latePurge`,trigger:`Compress until 1 power earns 1 PP`,short:`1 power per PP`,condition:{kind:`onePowerPerPp`}},{id:`howHardCanItBe`,name:`How hard can it be?`,group:`factoryChallenges`,trigger:`Enter your first challenge`,short:`Enter a challenge`,shortBonus:`No points. Still worth a star.`,condition:{kind:`challengeMilestone`,check:`entered`}},{id:`altF4`,name:`Alt+F4`,group:`factoryChallenges`,trigger:`Exit a challenge`,short:`Exit a challenge`,shortBonus:`No points. Still worth a star.`,condition:{kind:`challengeMilestone`,check:`exited`}},{id:`f1ForHelp`,name:`F1 for help`,group:`factoryChallenges`,trigger:`Complete F1`,short:`Complete F1`,condition:{kind:`challengeMilestone`,check:`completed`,id:`F1`}},{id:`f5f5f5`,name:`F5 F5 F5`,group:`factoryChallenges`,trigger:`Survive three refreshes in one F5 run`,short:`3 refreshes in F5`,condition:{kind:`challengeMilestone`,check:`runRefreshes`,min:3}},{id:`outOfMemory`,name:`Out of memory`,group:`factoryChallenges`,trigger:`Complete F8`,short:`Complete F8`,condition:{kind:`challengeMilestone`,check:`completed`,id:`F8`}},{id:`blueScreen`,name:`Blue Screen`,group:`factoryChallenges`,trigger:`Lose a cycle to Bit Rot in F9`,short:`Bit Rot restart`,shortBonus:`No points. Still worth a star.`,condition:{kind:`challengeMilestone`,check:`bitRotLoss`}},{id:`functionRow`,name:`Function row`,group:`factoryChallenges`,trigger:`Complete F1–F12`,short:`Complete F1–F12`,shortBonus:`No points. Still worth a star.`,condition:{kind:`challengeMilestone`,check:`completedRange`,from:1,to:12}},{id:`f13Exists`,name:`F13 exists, apparently`,group:`factoryChallenges`,trigger:`Complete any challenge past F12`,short:`Complete F13+`,shortBonus:`No points. Still worth a star.`,condition:{kind:`challengeMilestone`,check:`completedAbove`,number:12}},{id:`brokenPencil`,name:`Broken Pencil`,group:`factoryChallenges`,trigger:`Win a Factory challenge you have already beaten`,short:`Win a repeated Factory challenge`,shortBonus:`No points. Still worth a star.`,condition:{kind:`counter`,key:`factoryChallengeRepeatWin`,min:1}},{id:`whileTrue`,name:`while (true)`,group:`latePurge`,trigger:`Run Auto-Purge at a 1 second interval`,short:`Auto-Purge 1 s`,condition:{kind:`fastAutoPurge`}},{id:`notABug`,name:`It's not a bug, it's a feature`,group:`latePurge`,trigger:`Pass 1 Googol Bytes in Overflow mode`,short:`Googol in Overflow`,reveal:{kind:`fastAutoPurge`},condition:{kind:`overflowPastGoogol`}},{id:`bit64`,name:`64-bit upgrade`,group:`latePurge`,trigger:`Purge at least 64 times`,short:`Purge ×64`,condition:{kind:`lifetimePurges`,min:64}},{id:`devOps`,name:`DevOps`,group:`latePurge`,trigger:`Unlock every global automation`,short:`Unlock every automation`,condition:{kind:`allGlobalAutomations`}},{id:`someoneElsesComputer`,name:`The cloud is just someone else's computer`,group:`latePurge`,trigger:`Buy your first Supercloud`,short:`First Supercloud`,reveal:{kind:`computeFlopsPageUnlocked`},condition:{kind:`superCloudOwned`}},{id:`offAndOn`,name:`Have you tried turning it off and on again?`,group:`reboot`,trigger:`Reboot for the first time`,short:`Reboot`,condition:{kind:`eraCount`,min:1}},{id:`rmRf`,name:`rm -rf`,group:`reboot`,trigger:`Reformat the Byte Foundry`,short:`Reformat Foundry`,condition:{kind:`counter`,key:`reformats`,min:1}},{id:`broadband`,name:`Broadband`,group:`reboot`,trigger:`Reformat the Byte Foundry 5 times`,short:`Reformat Foundry ×5`,condition:{kind:`counter`,key:`reformats`,min:5}},{id:`kernelPanic`,name:`Kernel panic`,group:`secrets`,secret:!0,trigger:`Reboot twice within an hour of play`,short:`Reboot ×2 in 1 h`,shortBonus:`A rubber duck in crisis counselling`,condition:{kind:`counter`,key:`quickReboots`,min:1}},{id:`blinkOfAnEye`,name:`Blink of an eye`,group:`secrets`,secret:!0,short:`Upgrade any autobuyer to 100 ms or less`,shortBonus:`A photo of your eyelids, from the inside`,condition:{kind:`counter`,key:`fastAutobuyerUpgrade`,min:1}},{id:`selfDestructMessage`,name:`This message will self-destruct in 5 seconds`,group:`secrets`,secret:!0,short:`Set achievement notifications to 5 seconds`,shortBonus:`A receipt that’s already ash`,condition:{kind:`counter`,key:`selfDestructMessage`,min:1}},{id:`titleDeed`,name:`Title Deed`,group:`secrets`,secret:!0,short:`Expand a title to read its description`,shortBonus:`A deed to one square pixel`,condition:{kind:`counter`,key:`titleDescriptionOpened`,min:1}},{id:`feelingWacky`,name:`Im feeling wacky`,group:`secrets`,secret:!0,short:`Jump to the first Manual search result`,shortBonus:`A search engine with no brakes`,condition:{kind:`counter`,key:`manualLuckySearch`,min:1}},{id:`bitsOrBytes`,name:`2B || ~2b?`,group:`secrets`,secret:!0,short:`Select both Buy modes`,shortBonus:`A bit part in Hamlet.`,unlockFlavor:`That’s the question.`,condition:{kind:`counter`,key:`buyModesTried`,min:3}},{id:`loremIpsum`,name:`Lorem Ipsum`,group:`secrets`,secret:!0,short:`Find the filler text in the Manual`,shortBonus:`Placeholder reward goes here`,condition:{kind:`counter`,key:`manualPlaceholderOpened`,min:1}},{id:`writeThatDown`,name:`Write that down!`,group:`secrets`,secret:!0,short:`Make a local backup of your progress`,shortBonus:`A pen with unlimited undo`,condition:{kind:`counter`,key:`manualBackupMade`,min:1}},{id:`rtfm`,name:`RTFM`,group:`secrets`,secret:!0,trigger:`Open the Manual from an achievement`,short:`Tap an achievement ⓘ`,shortBonus:`A bookmark for the page you won’t read`,condition:{kind:`counter`,key:`manualLinks`,min:1}},{id:`darkModeEnjoyer`,name:`Dark mode enjoyer`,group:`secrets`,secret:!0,trigger:`Switch the theme 10 times in one session`,short:`Switch theme 10× in a session`,shortBonus:`Sunglasses for your monitor`,condition:{kind:`counter`,key:`themeSwitches`,min:10}},{id:`notFound`,name:`404 Not Found`,group:`secrets`,secret:!0,short:`Open the onion address on the Dark Web`,shortBonus:`An onion with no forwarding address`,condition:{kind:`counter`,key:`darkWebAddressTapped`,min:1}},{id:`theCodeIsALie`,name:`The Code Is a Lie`,group:`secrets`,secret:!0,short:`Tap Cheat Codes in the Manual`,shortBonus:`A slice of cake that isn’t there`,condition:{kind:`counter`,key:`manualCheatCodesOpened`,min:1}},{id:`ctrlAltDel`,name:`Ctrl+Alt+Del`,group:`secrets`,secret:!0,short:`Open the Task Manager`,shortBonus:`One spare Ctrl key. Still no Esc.`,condition:{kind:`counter`,key:`taskManagerOpened`,min:1}},{id:`agreeToTerms`,name:`I have read and agree to the Terms`,group:`secrets`,secret:!0,trigger:`Open the Terms and return within ${Pr/1e3} s`,short:`Skim the Terms in ${Pr/1e3} s`,shortBonus:`A diploma in not reading the fine print`,condition:{kind:`counter`,key:`termsSkimmed`,min:1}},{id:`areYouSure`,name:`Are you sure? [y/N]`,group:`secrets`,secret:!0,short:`Cancel a confirmation`,shortBonus:`A trophy for almost doing something`,condition:{kind:`counter`,key:`confirmCancels`,min:1}},{id:`paymentRequired`,name:`402 Payment Required`,group:`secrets`,secret:!0,trigger:`Tap an unaffordable Buy 10 times in a session`,short:`Tap 10× on a Buy you can't afford`,shortBonus:`A coupon for one free declined payment`,condition:{kind:`counter`,key:`unaffordableTaps`,min:10}},{id:`nightOwl`,name:`Night owl`,group:`secrets`,secret:!0,trigger:`Play between ${Mr[0]} and ${Mr[1]} AM`,short:`Play at ${Mr[0]}–${Mr[1]} AM`,shortBonus:`A mug of imaginary coffee`,condition:{kind:`counter`,key:`nightOwl`,min:1}},{id:`flashbang`,name:`Flashbang`,group:`secrets`,secret:!0,trigger:`Switch to the light theme between ${Nr[0]}:00 and ${Nr[1]}:00`,short:`Go light theme at night`,shortBonus:`An apology from the colour white`,condition:{kind:`counter`,key:`flashbang`,min:1}},{id:`webCrawler`,name:`Web crawler`,group:`secrets`,secret:!0,trigger:`Visit every page in the menu in one session`,short:`Visit every page in a session`,shortBonus:`A tiny pair of shoes. You need four.`,condition:{kind:`counter`,key:`webCrawler`,min:1}},{id:`onionRouting`,name:`Onion routing`,group:`secrets`,secret:!0,trigger:`Earn 10 other secret achievements`,short:`Peel 10 secret layers`,shortBonus:`An onion that refuses to identify itself`,condition:{kind:`secretsEarned`,min:10}},{id:`upsideDownMonitor`,name:`Why is my monitor upside down?`,group:`secrets`,secret:!0,short:`Keep the Factory upside down for 10 seconds`,shortBonus:`A gravity-defying warranty.`,unlockFlavor:`Nothing wrong with the hardware. It’s the software that flipped.`,invertToast:!0,condition:{kind:`counter`,key:`factoryUpsideDown`,min:1}},{id:`pandorasBox`,name:`Pandora’s Box`,group:`secrets`,secret:!0,short:`Open your first Dark Web leak`,shortBonus:`A box with no undo button.`,unlockFlavor:`The FBI would like to know your location.`,condition:{kind:`counter`,key:`firstDarkWebLeakOpened`,min:1}},{id:`tearOne`,name:`Tear One`,group:`secrets`,secret:!0,trigger:`Open 3 different leak details in one visit`,short:`Read three discovered leaks in one visit`,shortBonus:`One tissue, end-to-end encrypted.`,unlockFlavor:`Peel back enough layers and even incognito can’t hide the tears.`,condition:{kind:`counter`,key:`darkWebLeaksRead`,min:3}},{id:`popcorn`,name:`Popcorn`,group:`reboot`,trigger:`Earn 100 Kernels in total`,short:`100 Kernels`,condition:{kind:`kernelsEarned`,min:100}}].map(e=>({secret:!1,platformDependent:!1,progressLabel:null,details:null,trigger:null,bonus:null,rewardReplaces:null,effect:null,short:null,shortBonus:null,reveal:void 0,...e})),Ir=[{id:`ping`,name:`Ping`,members:[`helloWorld`,`pingOfDeath`,`pressAnyKey`]},{id:`bitrateGain`,name:`Bitrate gain`,members:Or.map((e,t)=>`bitrateGain${t+1}`)},{id:`poolReset`,name:`Reclamation`,members:Sr.map((e,t)=>`reclaim${t+1}`)},{id:`tierBought`,name:`First purchase`,members:q.map((e,t)=>`tier${String(t+1).padStart(2,`0`)}Bought`)},{id:`accelerate`,name:`Accelerate`,members:[`tickTock`,`megahertzMyth`]},{id:`levelPower`,name:`Level power`,members:_r.map((e,t)=>`levelPower${t+1}`)},{id:`overclockStep`,name:`Overclock step`,members:[`overclockStep1`,`overclockStep2`,`overclockStep3`]}],Lr=Object.fromEntries(Ir.flatMap(e=>e.members.map((t,n)=>[t,{...e,level:n+1}]))),Rr=Object.fromEntries(Fr.map(e=>[e.id,e])),zr=3.5,Br=1024,Vr=1e3,Hr=8*Vr**2/10,Ur=(e=1)=>({startBits:8,endBits:.8*Vr**(Math.max(1,Math.floor(Number(e)||1))+1)}),Wr=.5,Gr=.9,Kr=8*Br,qr=8e3,Jr=Hr/2,Yr=[{inputField:`computeCores`,outputField:`computeNodes`,autoFlagField:`autoMergeCoresIntoNode`,timerField:`computeCoresMergeRemainingSeconds`,label:`Cells→Batteries`},{inputField:`computeNodes`,outputField:`computeClusters`,autoFlagField:`autoMergeNodesIntoCluster`,timerField:`computeNodesMergeRemainingSeconds`,label:`Batteries→Packs`},{inputField:`computeClusters`,outputField:`computeNetworks`,autoFlagField:`autoMergeClustersIntoNetwork`,timerField:`computeClustersMergeRemainingSeconds`,label:`Packs→Banks`},{inputField:`computeNetworks`,outputField:`computeGrids`,autoFlagField:`autoMergeNetworksIntoGrid`,timerField:`computeNetworksMergeRemainingSeconds`,label:`Banks→Generators`},{inputField:`computeGrids`,outputField:`computeFabrics`,autoFlagField:`autoMergeGridsIntoFabric`,timerField:`computeGridsMergeRemainingSeconds`,label:`Generators→Turbines`},{inputField:`computeFabrics`,outputField:`computeClouds`,autoFlagField:`autoMergeFabricsIntoCloud`,timerField:`computeFabricsMergeRemainingSeconds`,label:`Turbines→Plants`},{inputField:`computeClouds`,outputField:`computeDatacenters`,autoFlagField:`autoMergeCloudsIntoDatacenter`,timerField:`computeCloudsMergeRemainingSeconds`,label:`Plants→Grids`},{inputField:`computeDatacenters`,outputField:`computeSupercomputers`,autoFlagField:`autoMergeDatacentersIntoSupercomputer`,timerField:`computeDatacentersMergeRemainingSeconds`,label:`Grids→Reactors`},{inputField:`computeSupercomputers`,outputField:`computeMegacomputers`,autoFlagField:`autoMergeSupercomputersIntoMegacomputer`,timerField:`computeSupercomputersMergeRemainingSeconds`,label:`Reactors→Fusions`}],Xr={burst:{multiplier:20,durationSeconds:600,poolBonusPercent:200},standard:{multiplier:5,durationSeconds:3600,poolBonusPercent:50},sustain:{multiplier:2,durationSeconds:36e3,poolBonusPercent:10}},Zr=`sustain`,Qr=[`Cell`,`Battery`,`Pack`,`Bank`,`Generator`,`Turbine`,`Plant`,`Grid`,`Reactor`,`Fusion`],$r=[`Cells`,`Batteries`,`Packs`,`Banks`,`Generators`,`Turbines`,`Plants`,`Grids`,`Reactors`,`Fusions`],ei=[`computeCores`,`computeNodes`,`computeClusters`,`computeNetworks`,`computeGrids`,`computeFabrics`,`computeClouds`,`computeDatacenters`,`computeSupercomputers`,`computeMegacomputers`],ti=[1,10,100],ni=[9,9,9],ri=1e3,ii=[ri,1e4,1e5],ai=[...ti,...ii],oi=[`KB`,`MB`,`GB`,`TB`,`PB`,`EB`,`ZB`,`YB`,`RB`,`QB`],si=10*ti.length,ci=[1,10,100,1e3],li=.5,ui=86400,di=14400,fi=14400,pi=[4,40,400,4e3,4e4],mi=2e3,hi=1024,gi=.1,_i=.01,vi=.1,yi=Math.floor(Math.log2(hi)),bi=.9,xi=.01,Si={speedUp:8,scaleUp:16,restage:32,overclock:64,purge:128},Ci={speedUp:{baseCost:8,baseSeconds:1},scaleUp:{baseCost:16,baseSeconds:64},restage:{baseCost:32,baseSeconds:128},overclock:{baseCost:32,baseSeconds:256},purge:{baseCost:64,baseSeconds:1024}},wi={baseCost:100,baseSeconds:16},Ti=.01,Ei=1e3,Di=.1,Oi=.01,ki=.01,Ai=.1,ji=1e3,Mi=1e30,Ni=1e-4,Pi=[{id:`flop01`,name:`Cores`,outputLabel:`KFlops`,symbol:`KF`,baseCostPP:1e3,boostsTierId:`tier01`},{id:`flop02`,name:`Chips`,outputLabel:`MFlops`,symbol:`MF`,baseCostPP:1e6,boostsTierId:`tier02`},{id:`flop03`,name:`Servers`,outputLabel:`GFlops`,symbol:`GF`,baseCostPP:1e9,boostsTierId:`tier03`},{id:`flop04`,name:`Racks`,outputLabel:`TFlops`,symbol:`TF`,baseCostPP:1e12,boostsTierId:`tier04`},{id:`flop05`,name:`Pods`,outputLabel:`PFlops`,symbol:`PF`,baseCostPP:1e15,boostsTierId:`tier05`},{id:`flop06`,name:`Clusters`,outputLabel:`EFlops`,symbol:`EF`,baseCostPP:1e18,boostsTierId:`tier06`},{id:`flop07`,name:`Datacenters`,outputLabel:`ZFlops`,symbol:`ZF`,baseCostPP:1e21,boostsTierId:`tier07`},{id:`flop08`,name:`Regions`,outputLabel:`YFlops`,symbol:`YF`,baseCostPP:1e24,boostsTierId:`tier08`},{id:`flop09`,name:`Clouds`,outputLabel:`RFlops`,symbol:`RF`,baseCostPP:1e27,boostsTierId:`tier09`},{id:`flop10`,name:`Superclouds`,outputLabel:`QFlops`,symbol:`QF`,baseCostPP:1e30,boostsTierId:`tier10`}],Fi=Object.assign(Object.create(null),Object.fromEntries(Pi.map(e=>[e.id,e]))),Ii=Object.assign(Object.create(null),Object.fromEntries(Pi.map((e,t)=>[e.id,t]))),Li=Vn,Ri=[0,10,60,600,3600,21600,86400],zi=[0,1.5,2,5,10,100],Bi=1e-5,Vi=[{id:`hyperscalerEfficiency`,levelField:`hyperscalerEfficiencyLevel`,costBase:1,costGrowth:10,maxLevel:10},{id:`eonAmplifier`,levelField:`eonAmplifierLevel`,costBase:10,costGrowth:10,maxLevel:9}],Hi=Object.assign(Object.create(null),Object.fromEntries(Vi.map(e=>[e.id,e]))),Ui=(...e)=>t=>t.theme.game?G(...e):null,Wi={light:{frame:14,white:20},dark:{frame:10,white:4}},Gi=Ui`
  border: ${e=>e.theme.game.frameWidth??`1.5px`} solid color-mix(in srgb, ${e=>e.theme.game.frame} 55%, ${e=>e.theme.color.border});
  border-radius: ${e=>e.theme.game.corner??e.theme.radius.lg};
  background-image: ${e=>e.theme.game.edge?`${e.theme.game.edge}, `:``}linear-gradient(
    to bottom,
    ${e=>e.theme.game.gloss?`color-mix(in srgb, ${e.theme.game.frame} ${Wi[e.theme.mode].frame}%, color-mix(in srgb, white ${Wi[e.theme.mode].white}%, transparent)), transparent 1.4rem`:`color-mix(in srgb, ${e.theme.game.frame} 9%, transparent), transparent 2.5rem`}
  );
  ${e=>e.theme.game.edge&&`background-size: 100% 2px, auto; background-repeat: no-repeat;`}
  box-shadow:
    inset 0 1px 0 ${e=>e.theme.game.bevelHigh},
    inset 0 -2px 0 ${e=>e.theme.game.bevelLow},
    0 4px 14px ${e=>e.theme.game.depth};
`,Ki=t((e=>{var t=Symbol.for(`react.transitional.element`),n=Symbol.for(`react.fragment`);function r(e,n,r){var i=null;if(r!==void 0&&(i=``+r),n.key!==void 0&&(i=``+n.key),`key`in n)for(var a in r={},n)a!==`key`&&(r[a]=n[a]);else r=n;return n=r.ref,{$$typeof:t,type:e,key:i,ref:n===void 0?null:n,props:r}}e.Fragment=n,e.jsx=r,e.jsxs=r})),qi=t(((e,t)=>{t.exports=Ki()})),J=qi(),Ji={primary:`accent`,success:`good`,prestige:`warn`,info:`info`,smart:`violet`,neutral:`textMuted`,ghost:`textMuted`,danger:`danger`,plain:`text`},Yi=({variant:e,color:t,theme:n,disabled:r})=>{let i=e&&Ji[e];return i?r?n.color.disabled:n.color[i]:t},Xi={white:`255, 255, 255`,darkgrey:`169, 169, 169`},Zi=e=>{let t=e.replace(`#`,``),n=t.length===3?t.split(``).map(e=>e+e).join(``):t,r=parseInt(n,16);return`${r>>16&255}, ${r>>8&255}, ${r&255}`},Qi=e=>e?e.startsWith(`#`)?Zi(e):Xi[e]??`255, 255, 255`:`255, 255, 255`,$i=Mn`
  0%, 100% { box-shadow: 0 0 0 0 rgba(var(--glow-rgb), 0); }
  50% { box-shadow: 0 0 8px 2px rgba(var(--glow-rgb), 0.55); }
`,ea=Mn`
  0%, 100% { box-shadow: var(--game-bevel), 0 3px 0 var(--game-ledge), 0 0 0 0 rgba(var(--glow-rgb), 0); }
  50% { box-shadow: var(--game-bevel), 0 3px 0 var(--game-ledge), 0 0 10px 2px rgba(var(--glow-rgb), 0.6); }
`,ta=Ui`
  --game-bevel: inset 0 1px 0 ${e=>e.theme.game.bevelHigh};
  --game-ledge: color-mix(in srgb, ${e=>Yi(e)??e.theme.color.borderStrong} 45%, ${e=>e.theme.game.depth});
  border-width: 2px;
  border-radius: ${e=>e.theme.game.corner??`9px`};
  background-image: ${e=>e.$progress==null&&e.$secondaryProgress==null?`linear-gradient(to bottom, ${e.theme.game.bevelHigh}, transparent 60%)`:null};
  box-shadow: var(--game-bevel), 0 3px 0 var(--game-ledge);
  animation: ${e=>e.$pulse&&!e.disabled?G`${ea} 1.8s ease-in-out infinite`:`none`};
  transition: filter 0.15s ease, transform 0.06s ease, box-shadow 0.06s ease;

  &:disabled {
    box-shadow: var(--game-bevel), 0 2px 0 var(--game-ledge);
  }

  &:active:not(:disabled) {
    transform: translateY(3px);
    box-shadow: var(--game-bevel), 0 0 0 var(--game-ledge);
  }

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }
`,na=e=>Math.min(100,Math.max(0,e??0)),ra=({disabled:e,$progress:t,$secondaryProgress:n,$progressColor:r,$secondaryProgressColor:i,theme:a})=>{if(t==null&&n==null)return null;let o=r??a.color.good,s=i??a.color.warn,c=e?`20`:`61`,l=e?`20`:`52`;return G`
    background: linear-gradient(
      to right,
      ${o}${c} 0%,
      ${o}${c} var(--fill-start, 0%),
      ${s}${l} var(--fill-start, 0%),
      ${s}${l} var(--fill-end, 0%),
      transparent var(--fill-end, 0%),
      transparent 100%
    ), ${a.color.surfaceSunken};
  `},ia=({style:e,$progress:t,$secondaryProgress:n})=>{if(t==null&&n==null)return{style:e};let r=na(t),i=na(r+(n??0));return{style:{...e,"--fill-start":`${r}%`,"--fill-end":`${i}%`}}},aa=K.button.withConfig({shouldForwardProp:e=>e!==`variant`}).attrs(ia)`
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 0.95em;
  font-weight: 600;
  margin: 0;
  padding: 0.5em 0.9em;
  border-radius: 6px;
  color: ${Yi};
  border: 1.5px solid ${Yi};
  background: ${e=>e.theme.color.surfaceSunken};
  ${ra}
  cursor: ${e=>e.disabled?`not-allowed`:`pointer`};
  --glow-rgb: ${e=>Qi(Yi(e))};
  animation: ${e=>e.$pulse&&!e.disabled?G`${$i} 1.8s ease-in-out infinite`:`none`};
  transition: filter 0.15s ease, transform 0.05s ease;

  &:hover:not(:disabled) {
    filter: brightness(1.25);
  }

  &:active:not(:disabled) {
    transform: scale(0.97);
  }

  &:focus-visible {
    outline: 2px solid ${Yi};
    outline-offset: 2px;
  }

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }

  ${ta}
`,oa=K.span.attrs({"aria-hidden":!0})`
  flex: 0 0 auto;
`,sa=K.span`
  flex: 1 1 auto;
  min-width: 0;
  overflow: hidden;
  text-align: center;
  text-overflow: ellipsis;
  white-space: nowrap;
`,ca=/^[^\p{L}\p{N}$€£(\[{"'“‘…+\-−×]/u,la=({children:e})=>{let t=Array.isArray(e)?e:[e];if(!t.every(e=>typeof e==`string`||typeof e==`number`))return(0,J.jsx)(sa,{children:e});let n=t.join(``),r=n.indexOf(` `);return r===-1||!ca.test(n)?(0,J.jsx)(sa,{children:n}):(0,J.jsxs)(J.Fragment,{children:[(0,J.jsx)(oa,{children:n.slice(0,r+1)}),(0,J.jsx)(sa,{children:n.slice(r+1)})]})},ua=K.span`
  position: absolute;
  width: 1px;
  height: 1px;
  padding: 0;
  margin: -1px;
  overflow: hidden;
  clip: rect(0, 0, 0, 0);
  white-space: nowrap;
  border: 0;
`,da=`[aria-modal="true"]:not([data-guide-sheet]), [data-nav-overlay], [data-guide-blocker]`,fa=`[data-achievement-toast]`,pa=[`aria-modal`,`data-guide-sheet`,`data-nav-overlay`,`data-guide-blocker`,`data-achievement-toast`],ma=(e=!1)=>!!document.querySelector(e?da:`${da}, ${fa}`),ha=(e,{ignoreAchievementToasts:t=!1}={})=>{let[n,r]=(0,W.useState)(null);return(0,W.useLayoutEffect)(()=>{if(!e){r(null);return}let n=()=>{let e=ma(t);r(n=>n?.ignoreAchievementToasts===t&&n.blocked===e?n:{ignoreAchievementToasts:t,blocked:e})},i=new MutationObserver(n);return i.observe(document.body,{childList:!0,subtree:!0,attributeFilter:pa}),n(),()=>i.disconnect()},[e,t]),e&&(n?.ignoreAchievementToasts!==t||n.blocked)},ga=12e3,_a=K.aside`
  background: ${e=>e.theme.color.surfaceRaised};
  border: 1px solid ${e=>e.theme.color.borderStrong};
  border-radius: ${e=>e.theme.radius.lg};
  box-shadow: ${e=>e.theme.shadow.md};
  color: ${e=>e.theme.color.text};
  inline-size: min(22rem, calc(100% - 2rem));
  inset-block-end: calc(${e=>e.$bottomClearance} + ${e=>e.$reserveMeter?`3.15rem`:`0.65rem`});
  inset-inline-start: 50%;
  padding: 0.65rem 0.75rem 0.35rem;
  position: fixed;
  transform: translateX(-50%);
  z-index: 855;
  p { margin: 0; }
  small { display: block; margin-block-start: 0.15rem; color: ${e=>e.theme.color.textMuted}; }
  .actions { display: flex; flex-wrap: wrap; justify-content: space-between; column-gap: 0.5rem; }
  button {
    min-block-size: 44px; min-inline-size: 44px; padding-inline: 0.25rem; border: 0;
    background: none; color: inherit; cursor: pointer; font: inherit;
  }
  button:first-child { color: ${e=>e.theme.color.accent}; font-weight: 650; }
  button:focus-visible { outline: 2px solid ${e=>e.theme.color.accent}; outline-offset: 1px; }
`,va=e=>(document.addEventListener(`visibilitychange`,e),()=>document.removeEventListener(`visibilitychange`,e)),ya=()=>document.visibilityState!==`hidden`,ba=(e,t,n,r=!0)=>{let i=(0,W.useRef)(null),[a,o]=(0,W.useState)(null),s=n.join(`,`);return(0,W.useEffect)(()=>{if(i.current?.epoch!==e&&(i.current={epoch:e,ids:new Set(t)}),!r)return;let n=s?s.split(`,`).filter(e=>!i.current.ids.has(e)):[];if(n.length){for(let e of n)i.current.ids.add(e);o(t=>({epoch:e,ids:[...t?.epoch===e?t.ids:[],...n]}))}},[e,t,s,r]),{ids:r&&a?.epoch===e?a.ids.filter(e=>n.includes(e)):[],dismiss:()=>o(null)}},xa=({title:e,summary:t,bottomClearance:n,reserveMeter:r,onOpen:i,onDismiss:a})=>{let[o,s]=(0,W.useState)(!1),[c,l]=(0,W.useState)(!1),u=(0,W.useRef)(a);return(0,W.useEffect)(()=>{u.current=a},[a]),(0,W.useEffect)(()=>{if(o||c)return;let e=setTimeout(()=>u.current(),ga);return()=>clearTimeout(e)},[o,c]),(0,J.jsxs)(_a,{"data-notice-center":!0,"aria-label":`New Factory Challenges`,$bottomClearance:n,$reserveMeter:r,onPointerEnter:e=>{e.pointerType===`mouse`&&s(!0)},onPointerLeave:()=>s(!1),onFocus:()=>l(!0),onBlur:e=>{e.currentTarget.contains(e.relatedTarget)||l(!1)},children:[(0,J.jsxs)(`div`,{children:[(0,J.jsx)(`p`,{children:(0,J.jsx)(`strong`,{children:e})}),(0,J.jsx)(`small`,{children:t})]}),(0,J.jsxs)(`div`,{className:`actions`,children:[(0,J.jsx)(`button`,{type:`button`,onClick:i,children:`View Challenges`}),(0,J.jsx)(`button`,{type:`button`,onClick:a,children:`Dismiss`})]})]})},Sa=({ids:e,eligible:t,...n})=>{let r=(0,W.useSyncExternalStore)(va,ya,()=>!0),i=!!(t&&e.length&&r),a=ha(i),o=i&&!a,s=o?e.map(e=>tr[e]?.codename).filter(Boolean):[],c=e.length===1?`Factory Challenge unlocked`:`${e.length} Factory Challenges unlocked`,l=s.slice(0,2).join(` · `)+(s.length>2?` +${s.length-2} more`:``);return(0,J.jsxs)(J.Fragment,{children:[(0,J.jsx)(ua,{"aria-live":`polite`,"aria-atomic":`true`,role:`status`,children:o?`${c}. ${l}`:``}),o&&(0,J.jsx)(xa,{title:c,summary:l,...n},e.join(`,`))]})},Ca={scaleUp:{startCost:10,maxLevel:6},overclock:{startCost:50,maxLevel:10}},wa=(e,t)=>{let n=Object.hasOwn(Ca,e)?Ca[e].maxLevel:0;return Number.isFinite(t)?Math.max(0,Math.min(n,Math.floor(t))):0},Ta=(e,t)=>wa(t,e?.factoryTuning?.[t]),Ea=(e,t)=>{if(!Object.hasOwn(Ca,t))return null;let n=Ca[t],r=Ta(e,t);return r<n.maxLevel?n.startCost*10**r:null},Da=e=>({scaleUp:Ta(e,`scaleUp`),overclock:Ta(e,`overclock`)}),Oa=e=>Number.isFinite(e)&&e>=0,ka=e=>{if(Array.isArray(e.era?.recentPrestiges))return e.era.recentPrestiges.slice(0,10);let t=e.prestigeMuseum?.history;return Array.isArray(t)?t.slice(0,10).map(e=>({kind:`purge`,number:e?.purgeNumber,seconds:null})):[]},Aa=(e,t,n,r)=>[{kind:t,number:n,seconds:Oa(r)?r:null},...ka(e).slice(0,9)],ja=e=>Number.isFinite(e)&&e>0?e:0,Ma=e=>Math.min(10,Math.floor(ja(e))),Na=(e=0)=>({level:Ma(e),shortest:0,bestAward:0,bestSeconds:0,cycleSeconds:0,progress:0,pending:0,roundingDebt:0}),Pa=e=>{if(!e||typeof e!=`object`)return{...Na(),cycleSeconds:null};let t=ja(e.shortest),n=ja(e.bestAward),r=ja(e.bestSeconds);return{level:Ma(e.level),cycleSeconds:Number.isFinite(e.cycleSeconds)&&e.cycleSeconds>=0?e.cycleSeconds:null,shortest:t&&n&&r?Math.max(.001,Math.min(t,r)):0,bestAward:t&&r?n:0,bestSeconds:t&&n?Math.max(.001,r):0,progress:Ma(e.level)>0&&Number.isFinite(e.progress)&&e.progress>=0&&e.progress<1?e.progress:0,pending:Ma(e.level)?ja(e.pending):0,roundingDebt:Ma(e.level)&&Number.isFinite(e.roundingDebt)?e.roundingDebt:0}},Fa=(e,t,n)=>{let r=Pa(e);if(!ja(t)||!ja(n))return r;let i=Math.max(.001,n),a=t/i,o=r.bestSeconds?r.bestAward/r.bestSeconds:0,s=a>o||a===o&&t>r.bestAward;return{...r,shortest:r.shortest?Math.min(r.shortest,i):i,bestAward:s?t:r.bestAward,bestSeconds:s?i:r.bestSeconds}},Ia=e=>{let t=Ma(e?.level);return t===0||t>=10?null:100**t},La=(e,t=e?.level)=>{let n=e?.shortest??0,r=e?.bestSeconds??0,i=Ma(t)/10;return{amount:r>0?(e.bestAward??0)*(n/r)*i:0,interval:n}},Ra=(e,t)=>{if(!ja(t))return e;let n=e.purge?.dividend??Pa(null),r=n.cycleSeconds==null?null:n.cycleSeconds+t,{amount:i,interval:a}=La(n);if(!n.level||!ja(i)||!ja(a))return r===n.cycleSeconds?e:{...e,purge:{...e.purge,dividend:{...n,cycleSeconds:r}}};let o=t/a,s=n.progress+o,c=Math.floor(s+1e-10),l=Math.max(0,s-c),u=n.pending??0,d=c>0?i*l:u+i*o,f=c>0?u+i*Math.max(0,o-l):0;if(!Number.isFinite(f)||!Number.isFinite(d))return e;let p=e.purge.points??0,m=f>0?f-(n.roundingDebt??0):0,h=Math.min(Number.MAX_VALUE,p+Math.max(0,m)),g=f>0?h-p-m:n.roundingDebt??0;return{...e,purge:{...e.purge,points:h,dividend:{...n,cycleSeconds:r,progress:l,pending:d,roundingDebt:g}}}},za=(e,t=1)=>100*t**(1-2*Math.min(1,Math.max(0,e))),Ba=(e,t,n,r,i=1)=>{if(!(n>0&&r>0))return null;let a=Math.max(0,e),o=Math.min(n,t);if(o<=a)return null;if(i===1)return(o-a)/r;let s=2*Math.log(i);return n/r*i**(2*a/n-1)*Math.expm1(s*((o-a)/n))/s},Va=(e,t,n,r,i=1)=>{if(!(t>0&&n>0&&r>0))return 0;let a=Math.max(0,e),o=t-a;if(o<=0)return 0;if(i===1)return Math.min(o,n*r);if(r>=Ba(a,t,t,n,i))return o;let s=2*Math.log(i);return Math.min(o,Math.log1p(n/t*s*i**(1-2*a/t)*r)/s*t)},Y=e=>Math.max(0,Number.isFinite(e)?e:0),Ha=()=>q[q.length-1].id,Ua=1e-9,Wa=new Intl.NumberFormat(`en-US`),Ga=new Intl.NumberFormat(`en-US`,{maximumFractionDigits:0}),Ka=1e4,qa=1e3,Ja=1+1e-12,Ya=e=>{let t=Math.floor(Math.log10(e)),n=e/10**t*Ja;n>=10&&(n/=10,t+=1),n<1&&(n*=10,--t);let r=Math.floor(n*qa)/qa;return`${Number(r.toFixed(3))}e${t}`},X=e=>{let t=Y(e);return t<Ka?Wa.format(t):Ya(t)},Xa=1e-9,Za=e=>{let t=Math.floor(Math.log10(e)),n=e/10**t;return Math.abs(n-8)>Xa?null:`${Ya(10**t)} ${Rn(Ln)}`},Qa=e=>{let t=Math.floor(Y(e)),n=Rn(Bn);return t<Ka?`${Ga.format(t)} ${n}`:Za(t)??`${Ya(t)} ${n}`},$a=e=>{let t=Math.floor(Y(e)),n=Rn(Ln);return t<Ka?`${Ga.format(t)} ${n}`:`${Ya(t)} ${n}`},eo=8e3,to=e=>{let t=Math.floor(Y(e));if(t<eo)return Qa(t);let n=Math.floor(t/8);return n<Ka?`${Ga.format(n)} B`:`${Ya(n)} B`},no=e=>!!tr[e]&&nr.has(e),Z=e=>{let t=e.challenges?.active;return t&&no(t)?tr[t]:null},ro=(e,t)=>!!e.challenges?.completed?.[t],io=(e,t)=>Z(e)?.effect===t,ao=(e,t)=>{let n=Z(e);return n?.effect===t?n.automation.key:null},oo=(e,t)=>({balance:Math.max(e.balance??0,Y(t.resources?.[Bn])),clock:Math.max(e.clock??0,t.globalTickspeedMultiplier??0),owned:Object.fromEntries(q.map(n=>[n.id,Math.max(e.owned?.[n.id]??0,t.owned?.[n.id]??0)])),purchaseLevels:Object.fromEntries(q.map(n=>[n.id,Math.max(e.purchaseLevels?.[n.id]??1,t.purchaseLevels?.[n.id]??1)]))}),so=(e,t,n)=>Z(e)?.levers?.[t]??e.runLevers?.[t]??n,co=(e,t)=>(ao(e,`halfDuplex`)===t?Jn:1)*so(e,`production`,1),lo=(e,t)=>{let n=Nn[t];if(!n)return n;let r=(ao(e,`premiumTier`)===t?Yn:1)*so(e,`costMultiplier`,1);return r===1?n:{...n,baseCost:n.baseCost*r}},uo=e=>io(e,`addressSpace`)?6:q.length,fo=e=>q[uo(e)-1],po=e=>Math.floor(Y(e.challenges?.activeSeconds)/30+1e-9)%2==0,mo=(e,t)=>{let n=e.tickspeedLevels?.[t]??1;if(!Z(e))return n;if(ao(e,`clockGated`)===t||ao(e,`dutyCycle`)===t&&!po(e))return 1;if(ao(e,`daisyChain`)===t){let r=q[(Pn[t]??1)-1];return Math.min(n,e.tickspeedLevels?.[r.id]??1)}return n},ho=e=>Z(e)?.goal??8e100,go=(e,t)=>qn.find(n=>n.automation.kind===e&&n.automation.key===t&&no(n.id))??null,_o=(e,t,n)=>{let r=go(t,n);return!!r&&!ro(e,r.id)},vo=e=>{let t=Y(e);return t===0?1:2+(t-1)*t/2},yo=e=>{let t=e.purchaseLevels?.[Ha()]??1,n=Math.max(0,t-1);return 8+1*Math.floor(n/100)},bo=(e,t)=>{let n=Pn[e?.id];if(n===void 0)return vo(t);let r=Y(t);if(r<=2)return r+1;let i=r-2,a=Math.floor(i/10),o=i-a*10,s=10*(a*(a-1))/2+a*o;return 3+(n+1)*i+s},xo=(e,t)=>{let n=Math.max(0,t-1);return e.baseCost*10**(bo(e,n)-1)},So=(e,t,n)=>{let r=Math.max(0,Y(e)-Y(t));return Math.max(0,Math.min(Y(n),r))},Co=e=>!!e.computeFlops?.pageUnlocked||Y(e.purge?.points??0)>=100,wo=e=>e.computeFlops?.pageUnlocked||Y(e.purge?.points??0)<100?e:{...e,computeFlops:{...e.computeFlops,pageUnlocked:!0}},To=(e,t,n)=>{let r=Fi[t];if(!r)return{affordable:0,totalCost:0};let i=Y(e.computeFlops?.owned?.[t]??0),a=Y(e.purge?.points??0);if(a===1/0)return{affordable:n,totalCost:0};let o=0,s=0,c=i;for(;o<n;){let e=Do(r,c);if(a<e)break;a-=e,s+=e,o++,c++}return{affordable:o,totalCost:s}},Eo=(e,t,n)=>r=>{if(t<=0)return r;let i=wo(r),a=Y(i.computeFlops?.owned?.[e]??0);return{...i,purge:{...i.purge,points:(i.purge?.points??0)-n},computeFlops:{...i.computeFlops,owned:{...i.computeFlops.owned,[e]:a+t}}}},Do=(e,t=0)=>{let n=t+1;return xo({baseCost:e.baseCostPP},n)},Oo=(e,t)=>{let n=Fi[t];if(!n)return!1;let r=Do(n,Y(e.computeFlops?.owned?.[t]??0));return Y(e.purge?.points??0)>=r},ko=(e,t,n,r)=>{if(n===1/0)return{affordable:r,totalCost:0};let i=0,a=n,o=t;for(;i<r;){let t=Do(e,o);if(a>=t)a-=t,i++,o++;else break}return{affordable:i,totalCost:n-a}},Ao=(e,t=1)=>n=>{let r=Fi[e];if(!r)return n;let i=wo(n),a=Y(i.computeFlops?.owned?.[e]??0),{affordable:o,totalCost:s}=ko(r,a,Y(i.purge?.points??0),t);return o===0?n:{...i,purge:{...i.purge,points:i.purge.points-s},computeFlops:{...i.computeFlops,owned:{...i.computeFlops.owned,[e]:Y(a+o)}}}},jo=e=>10**Y(e),Mo=e=>Pi.reduce((t,n,r)=>t+Y(e.computeFlops?.cumulativeBoost?.[n.boostsTierId]??0)*jo(r),0),No=e=>{let t=Y(e.hyperscalerCount??0);return t<=0?0:t*(Ni+Y(e.eonsUpgrades?.hyperscalerEfficiencyLevel??0)*Bi)},Po=(e,t)=>1+Y(e.computeFlops?.cumulativeBoost?.[t]??0),Fo=e=>{let t=Y(e);return t===0?`0 Flops`:`${X(t)} Flops`},Io=e=>t=>{if(e<=0)return wo(t);let n=wo(t),r=n.computeFlops?.owned??{},i=!1,a={...n.computeFlops.cumulativeBoost},o=No(n)*e;return Pi.forEach(t=>{let n=Y(r[t.id]??0)*Ni*e+o;if(n<=0)return;let s=t.boostsTierId;a[s]=Y((a[s]??0)+n),i=!0}),i?{...n,computeFlops:{...n.computeFlops,cumulativeBoost:a}}:n},Lo=e=>Y(e.purge?.points??0)>=Li,Ro=e=>10**Y(e.eonsUpgrades?.eonAmplifierLevel??0),zo=e=>10**Y(e),Bo=e=>Y(e.eons?.balance??0)>=zo(e.hyperscalerCount??0),Vo=e=>{if(!Bo(e))return e;let t=zo(e.hyperscalerCount??0);return{...e,eons:{...e.eons,balance:Y(e.eons.balance)-t},hyperscalerCount:Y(e.hyperscalerCount??0)+1}},Ho=(e,t)=>{let n=Hi[t];return n?Y(e.eonsUpgrades?.[n.levelField]??0):0},Uo=(e,t)=>{let n=Hi[e];return n?n.costBase*n.costGrowth**Y(t):1/0},Wo=(e,t)=>{let n=Hi[t];return!n||n.maxLevel!=null&&Ho(e,t)>=n.maxLevel},Go=(e,t)=>!Wo(e,t)&&Y(e.eons?.balance??0)>=Uo(t,Ho(e,t)),Ko=e=>t=>{if(!Go(t,e))return t;let n=Hi[e],r=Ho(t,e);return{...t,eons:{...t.eons,balance:Y(t.eons.balance)-Uo(e,r)},eonsUpgrades:{...t.eonsUpgrades,[n.levelField]:r+1}}},qo=e=>!e.eonsUpgrades?.autoHyperscalerUnlocked&&Y(e.eons?.balance??0)>=100,Jo=e=>qo(e)?{...e,eons:{...e.eons,balance:Y(e.eons.balance)-100},eonsUpgrades:{...e.eonsUpgrades,autoHyperscalerUnlocked:!0}}:e,Yo=e=>t=>{let n=!!e;return(t.eonsUpgrades?.autoHyperscalerEnabled??!0)===n?t:{...t,eonsUpgrades:{...t.eonsUpgrades,autoHyperscalerEnabled:n}}},Xo=e=>{if(!e.eonsUpgrades?.autoHyperscalerUnlocked||!(e.eonsUpgrades.autoHyperscalerEnabled??!0))return e;let t=e;for(;Bo(t);)t=Vo(t);return t},Zo=e=>1+Math.max(0,Ii[e]??-1)*1,Qo=e=>{let t=Y(e.era?.count??0),n=!1,r={...e.computeFlopsAutobuyers};return Pi.forEach(e=>{(r[e.id]??null)===null&&t>=Zo(e.id)&&(r[e.id]=1,n=!0)}),n?{...e,computeFlopsAutobuyers:r}:e},$o=(e,t)=>n=>!Pi.some(t=>t.id===e)||(n.computeFlopsAutobuyers?.[e]??null)===null?n:{...n,computeFlopsAutobuyersEnabled:{...n.computeFlopsAutobuyersEnabled,[e]:t}},es=e=>t=>{if(e<=0)return t;let n=t;return Pi.forEach(t=>{if((n.computeFlopsAutobuyers?.[t.id]??null)===null||!(n.computeFlopsAutobuyersEnabled?.[t.id]??!0))return;let r=(n.computeFlopsAutobuyerAttemptBudgets?.[t.id]??0)+e,i=Math.floor(r+Ua);if(i>=1){let{affordable:e,totalCost:a}=To(n,t.id,i);e>0&&(n=Eo(t.id,e,a)(n),r-=e)}n={...n,computeFlopsAutobuyerAttemptBudgets:{...n.computeFlopsAutobuyerAttemptBudgets,[t.id]:r}}}),n},ts=()=>({cycleSeconds:0,refreshes:0,haltSeconds:0,leakRemainder:0}),ns=1e-9,rs=()=>{let e=new Set([Bn]);return q.forEach(t=>{e.add(t.costResourceId),t.producesResourceId!==`bytes`&&e.add(t.producesResourceId)}),[...e]},is=()=>({depositedUnits:0,fillBits:0,lakeTransfer:null,acquiring:!1,purchased:0,boostersUnlocked:!1,autoConvertActive:!1,capacityLevel:0,boosterAuto:!1,resetCount:0,rebuilding:!1,bandwidthSteps:0}),as=()=>{let e={};for(let t=1;t<=10;t+=1)e[t]=is();return e},os=()=>({resources:rs().reduce((e,t)=>({...e,[t]:+(t===`base`)}),{}),owned:q.reduce((e,t)=>({...e,[t.id]:0}),{}),purchased:q.reduce((e,t)=>({...e,[t.id]:0}),{}),purchaseLevels:q.reduce((e,t)=>({...e,[t.id]:1}),{}),purchaseLevelProgress:q.reduce((e,t)=>({...e,[t.id]:0}),{}),autobuyers:q.reduce((e,t)=>({...e,[t.id]:null}),{}),autobuyersEnabled:q.reduce((e,t)=>({...e,[t.id]:!0}),{}),tickspeedLevels:q.reduce((e,t)=>({...e,[t.id]:1}),{}),autobuyerAttemptBudgets:q.reduce((e,t)=>({...e,[t.id]:0}),{}),autobuyerIntervalLevels:q.reduce((e,t)=>({...e,[t.id]:0}),{}),automationIntervalLevels:{speedUp:0,scaleUp:0,restage:0,overclock:0,purge:0},tierTickspeedIntervalLevels:q.reduce((e,t)=>({...e,[t.id]:0}),{}),automationAttemptBudgets:{speedUp:0,scaleUp:0,restage:0,overclock:0},tierTickspeedAttemptBudgets:q.reduce((e,t)=>({...e,[t.id]:0}),{}),autoOverclock:!1,autoOverclockEnabled:!0,computeAutoChargeEnabled:!0,tierTickspeedAutobuyer:q.reduce((e,t)=>({...e,[t.id]:!1}),{}),tierTickspeedAutobuyerEnabled:q.reduce((e,t)=>({...e,[t.id]:!0}),{}),tierProductionAccumulators:q.reduce((e,t)=>({...e,[t.id]:0}),{}),lastTierLevelCreditTimer:0,accelerateBoughtThisCycle:!1,overclockFastCapExceeded:!1,manualPurchaseThisCycle:!1,autoPurge:null,autoPurgeEnabled:!0,autoPurgeSettings:{targetPpExponent:0,minSeconds:0,bestMultiplier:0},globalTickspeedMultiplier:null,autoPurgeAttemptBudget:0,challenges:{active:null,activeSeconds:0,completed:{},bestSeconds:{},enteredCount:0,exitedCount:0,bitRotLosses:0,run:ts(),pausedFactory:null},achievements:{earned:{},counters:{pings:0}},guides:{seen:{},catalog:2},daily:{runs:{},results:{},rewarded:{},rewardTiers:{},repairs:{},checkpointReceipts:{},monthlySpeedWins:0,streak:0,checkpoints:0,streakPaid:0,rewardChoice:`ask`,autoPause:{}},hackathon:{level:0,joinedWeek:null,joinedAt:null,settledAt:null,problems:{},practice:{weekId:null,used:0},results:{},run:null,lastRun:null,seenDay:null,clock:{offsetMs:0,syncedAt:null}},prestigeDoublePpLevel:0,playtimeBonusUnlocked:!1,buyMaxUnlocked:!1,sleepModeCapLevel:0,cacheWarmUnlocked:!1,autobuyerJumpStartUnlocked:!1,scaleUpHeadStartLevel:0,factoryTuning:{scaleUp:0,overclock:0},prestigeSpeedBonusUnlocked:!1,speedBonusGrandfathered:!0,activePlaySeconds:0,scaleUpCount:0,scaleUpTierCounts:Object.fromEntries(q.map(e=>[e.id,0])),scaleUpTargetTierIndex:0,overclockLastClaimCompletedLevels:null,autoScaleUp:!1,autoXpTickspeed:!1,autoXpTickspeedEnabled:!0,computeAutoBoostUnlocked:!1,autoScaleUpEnabled:!0,autoGlobalTickspeed:!1,autoGlobalTickspeedEnabled:!0,lastTierXpConsumed:0,everUnlockedTierIds:q.reduce((e,t,n)=>({...e,[t.id]:n===0}),{}),purge:{xp:0,points:0,count:0,highestMilestone:El(1),cycleSeconds:0,remindMeLaterWait:null,highestAward:0,dividend:Na(),unboundedUnlocked:!1},era:{count:0},eons:{balance:0},hyperscalerCount:0,eonsUpgrades:{autoHyperscalerUnlocked:!1,autoHyperscalerEnabled:!0,eonAmplifierLevel:0,hyperscalerEfficiencyLevel:0},computeFlopsAutobuyers:Pi.reduce((e,t)=>({...e,[t.id]:null}),{}),computeFlopsAutobuyersEnabled:Pi.reduce((e,t)=>({...e,[t.id]:!0}),{}),computeFlopsAutobuyerAttemptBudgets:Pi.reduce((e,t)=>({...e,[t.id]:0}),{}),prestigeMuseum:{history:[],pinnedIds:[]},computeFlops:{pageUnlocked:!1,owned:Pi.reduce((e,t)=>({...e,[t.id]:0}),{}),cumulativeBoost:q.reduce((e,t)=>({...e,[t.id]:0}),{})},intro:{bits:0,capacity:8,foundrySpeedSelection:null,poolFoundrySpeedSelections:{},foundrySpeedSavedAtMs:null,foundrySpeedPracticeScope:null,byteCreated:!1,foundryResetCaps:null,lowerRebuild:null,mainGameUnlocked:!1,capacityUpgradeQueued:!1,capacityUpgradeProgress:0,speedUpgradeQueued:!1,speedUpgradeProgress:0,unlockedDiskSteps:1,poolExponentBonuses:{},bitrateGainLevel:0,bitsRemainder:0,byteCreditRemainder:0,disks:{},disksBuiltTotal:{},diskCache:{},diskReadCacheFlush:{},diskWriteCache:{},diskBuild:null,diskProvisionPasses:{},diskBuildQueued:!1,diskBuildQueuedByReplay:!1,poolBuffers:{},dataLakes:as(),poolResetRebuildingCount:0,poolFlushRecovery:null,poolResetCount:0,computeCores:0,computeCoresEverEarned:0,computeNodes:0,computeClusters:0,computeNetworks:0,computeGrids:0,computeFabrics:0,computeClouds:0,computeDatacenters:0,computeSupercomputers:0,computeMegacomputers:0,computeMergePageUnlocked:!1,chargerUnlockProgress:{},autoMergeCoresIntoNode:!1,autoMergeNodesIntoCluster:!1,autoMergeClustersIntoNetwork:!1,autoMergeNetworksIntoGrid:!1,autoMergeGridsIntoFabric:!1,autoMergeFabricsIntoCloud:!1,autoMergeCloudsIntoDatacenter:!1,autoMergeDatacentersIntoSupercomputer:!1,autoMergeSupercomputersIntoMegacomputer:!1,computeCoresMergeRemainingSeconds:0,computeNodesMergeRemainingSeconds:0,computeClustersMergeRemainingSeconds:0,computeNetworksMergeRemainingSeconds:0,computeGridsMergeRemainingSeconds:0,computeFabricsMergeRemainingSeconds:0,computeCloudsMergeRemainingSeconds:0,computeDatacentersMergeRemainingSeconds:0,computeSupercomputersMergeRemainingSeconds:0,computeChargeSeconds:{},computeAutoBoostType:`standard`,computeAutoBoostEnabled:!0,computeBoosts:{},dataStreamTapBonusPercent:0,poolTapBonusPercents:{}}}),ss=(e,t,n,r,i)=>xo(e,t)*So(n,r,i),cs=(e,t,n,r,i,a)=>{let o=So(n,r,a),s=xo(e,t);return s<=0?o:Math.min(o,Math.floor(Y(i)/s))},ls=e=>10**(10-Math.min(q.length-1,Math.max(0,e))),us=(e,t)=>ls(Math.max(0,Pn[e]??-1))**Math.max(0,Y(t)-1),ds=(e,t)=>us(e,t),fs=e=>1+Math.max(0,Pn[e]??-1)*1,ps=e=>11+Math.max(0,Pn[e]??-1)*1,ms=e=>{let t=Y(e.purge?.count??0),n=!1,r={...e.autobuyers},i={...e.tierTickspeedAutobuyer};q.forEach(e=>{(r[e.id]??null)===null&&t>=fs(e.id)&&(r[e.id]=1,n=!0),!i[e.id]&&t>=ps(e.id)&&(i[e.id]=!0,n=!0)});let a={};return!e.autoGlobalTickspeed&&t>=Si.speedUp&&(a.autoGlobalTickspeed=!0),!e.autoXpTickspeed&&t>=Si.restage&&(a.autoXpTickspeed=!0),!e.autoScaleUp&&t>=Si.scaleUp&&(a.autoScaleUp=!0),!e.autoOverclock&&t>=Si.overclock&&(a.autoOverclock=!0),(e.autoPurge??null)===null&&t>=Si.purge&&(a.autoPurge=1),!n&&Object.keys(a).length===0?e:{...e,...a,autobuyers:r,tierTickspeedAutobuyer:i}},hs=(e,t=vi)=>(1+t)**Y((e??1)-1),gs=e=>!!(e.runLevers||Z(e)),_s=e=>(gs(e)||Fc(e,`megahertzMyth`)?10:Ei)*10**Y(e.globalTickspeedMultiplier),vs=e=>_s(e)*8,ys=e=>(e.resources?.base??0)>=vs(e),bs=e=>(e.resources?.base??0)>=Ei*8,xs=e=>(e.globalTickspeedMultiplier??null)===null?gs(e)?(e.purchaseLevels?.tier01??1)>=2:bs(e)||e.guides?.accelerateRevealed===!0||!!e.guides?.seen?.accelerate||Fc(e,`tickTock`)||Fc(e,`megahertzMyth`)||lc(e)>0||(e.era?.count??0)>0:!0,Ss=e=>e.guides?.accelerateRevealed===!0||gs(e)||!xs(e)?e:{...e,guides:{...e.guides,accelerateRevealed:!0}},Cs=(e,t=0,n=0)=>{let r=Y(e??0);return(1+Ti*ol(t,n))**r},ws=e=>(e.scaleUpTierCounts?.[fo(e).id]??0)>=1,Ts=e=>nu(e,fo(e).id)>0,Es=e=>(1+ki)**Y(e),Ds=e=>Math.max(1,Math.ceil(Ai*Y(e))),Os=(e,t=!0)=>t?1+gi*Y(e):1,ks=e=>!!e.prestigeSpeedBonusUnlocked,As=e=>{if(e.prestigeSpeedBonusUnlocked||Y(e.purge.points)<1)return e;let t=wo(e);return{...t,purge:{...t.purge,points:t.purge.points-1},prestigeSpeedBonusUnlocked:!0}},js=e=>e.playtimeBonusUnlocked?1+_i*(Y(e.activePlaySeconds??0)/3600):1,Ms=e=>{if(e.playtimeBonusUnlocked||Y(e.purge.points)<100)return e;let t=wo(e);return{...t,purge:{...t.purge,points:t.purge.points-100},playtimeBonusUnlocked:!0}},Ns=e=>{if(e.cacheWarmUnlocked||Y(e.purge.points)<20)return e;let t=wo(e);return $s({...t,purge:{...t.purge,points:t.purge.points-20},cacheWarmUnlocked:!0})},Ps=e=>!!(Z(e)||e.runLevers||e.runPeaks),Fs=e=>e.autobuyerJumpStartUnlocked!==!0&&!Ps(e)&&Y(e.purge?.points)>=20,Is=e=>{if(!Fs(e))return e;let t=wo(e);return{...t,purge:{...t.purge,points:t.purge.points-20},autobuyerJumpStartUnlocked:!0}},Ls=(e,t)=>Ps(e)?0:Ta(e,t),Rs=(e,t)=>{let n=Ea(e,t);return n!==null&&!Ps(e)&&(Y(e.purge?.count)>0||Y(e.era?.count)>0)&&Y(e.purge?.points)>=n},zs=e=>t=>{if(!Rs(t,e))return t;let n=wo(t);return{...n,purge:{...n.purge,points:n.purge.points-Ea(t,e)},factoryTuning:{...Da(t),[e]:Ta(t,e)+1}}},Bs=e=>2+.5*wa(`scaleUp`,e),Vs=e=>(Math.round((1+Di)*100)+wa(`overclock`,e))/100,Hs=e=>Math.min(10,Math.floor(Y(e?.scaleUpHeadStartLevel??0))),Us=e=>{let t=Hs(e);return t<10?30*10**t:null},Ws=e=>{let t=Us(e);return t!==null&&Y(e.purge?.points)>=t&&!Ps(e)},Gs=e=>{if(!Ws(e))return e;let t=wo(e);return{...t,purge:{...t.purge,points:t.purge.points-Us(e)},scaleUpHeadStartLevel:Hs(e)+1}},Ks=e=>{let t=Hs(e);if(!t||Ps(e))return e;let n=e;for(let e=0;e<t;e++)n={...n,...G_(n)};return{...n,guides:{...n.guides,scaleUpRevealed:!0}}},qs=(e,t)=>$s(t?.runLevers||t?.runPeaks?e:Ks(e)),Js=e=>(e.purge?.dividend?.level??0)>=1||lc(e)>=16,Ys=e=>e.runLevers||e.runPeaks||(e.purge?.dividend?.level??0)>=1||lc(e)<16?e:{...e,purge:{...e.purge,dividend:{...Pa(e.purge?.dividend),level:1}}},Xs=e=>{let t=Ia(e.purge?.dividend);return t!==null&&(e.purge?.points??0)>=t&&!Ps(e)},Zs=e=>{if(!Xs(e))return e;let t=wo(e),n=t.purge.dividend??Pa(null);return{...t,purge:{...t.purge,points:t.purge.points-Ia(n),dividend:{...n,level:n.level+1}}}},Qs=e=>q[Math.min(q.length,Math.max(1,Qu(e)))-1],$s=e=>{if(!e.cacheWarmUnlocked||Z(e))return e;let t=Qs(e).id;if((e.purchaseLevels?.[t]??1)>1)return e;let n=Math.max(0,yo(e)-(e.purchaseLevelProgress?.[t]??0));return mc(e,{...e,resources:{...e.resources,[t]:(e.resources[t]??0)+n},owned:{...e.owned,[t]:(e.owned[t]??0)+n},purchased:{...e.purchased,[t]:nu(e,t)+n},purchaseLevels:{...e.purchaseLevels,[t]:2},purchaseLevelProgress:{...e.purchaseLevelProgress,[t]:0}},t)},ec=pi.length,tc=e=>Math.min(ec,Math.floor(Y(e?.sleepModeCapLevel??0))),nc=e=>Math.min(ui,di+fi*tc(e)),rc=e=>((e?.purge?.count??0)>=1||(e?.era?.count??0)>=1)&&tc(e)<ec,ic=e=>pi[e]??null,ac=e=>{let t=tc(e),n=ic(t);if(n===null||Y(e.purge.points)<n)return e;let r=wo(e);return{...r,purge:{...r.purge,points:r.purge.points-n},sleepModeCapLevel:t+1}},oc=e=>t=>({...t,activePlaySeconds:Y(t.activePlaySeconds??0)+Y(e)}),sc=(e,t)=>{let n=e.intro??{},r=!!n.byteCreated;return{...t.intro,byteCreated:r,foundrySpeedSelection:e.intro?.foundrySpeedSelection??null,poolFoundrySpeedSelections:e.intro?.poolFoundrySpeedSelections??{},foundrySpeedSavedAtMs:e.intro?.foundrySpeedSavedAtMs??null,foundrySpeedPracticeScope:e.intro?.foundrySpeedPracticeScope??null,bits:0,mainGameUnlocked:e.intro?.mainGameUnlocked??t.intro.mainGameUnlocked,poolExponentBonuses:{...e.intro?.poolExponentBonuses??{}},bitrateGainLevel:e.intro?.bitrateGainLevel,unlockedDiskSteps:_u(n),foundryResetCaps:h_(n.foundryResetCaps,m_(n)),chargerUnlockProgress:{...e.intro?.chargerUnlockProgress??{}},autoMergeCoresIntoNode:e.intro?.autoMergeCoresIntoNode??t.intro.autoMergeCoresIntoNode,autoMergeNodesIntoCluster:e.intro?.autoMergeNodesIntoCluster??t.intro.autoMergeNodesIntoCluster,autoMergeClustersIntoNetwork:e.intro?.autoMergeClustersIntoNetwork??t.intro.autoMergeClustersIntoNetwork,autoMergeNetworksIntoGrid:e.intro?.autoMergeNetworksIntoGrid??t.intro.autoMergeNetworksIntoGrid,autoMergeGridsIntoFabric:e.intro?.autoMergeGridsIntoFabric??t.intro.autoMergeGridsIntoFabric,autoMergeFabricsIntoCloud:e.intro?.autoMergeFabricsIntoCloud??t.intro.autoMergeFabricsIntoCloud,autoMergeCloudsIntoDatacenter:e.intro?.autoMergeCloudsIntoDatacenter??t.intro.autoMergeCloudsIntoDatacenter,autoMergeDatacentersIntoSupercomputer:e.intro?.autoMergeDatacentersIntoSupercomputer??t.intro.autoMergeDatacentersIntoSupercomputer,autoMergeSupercomputersIntoMegacomputer:e.intro?.autoMergeSupercomputersIntoMegacomputer??t.intro.autoMergeSupercomputersIntoMegacomputer,computeMergePageUnlocked:e.intro?.computeMergePageUnlocked??t.intro.computeMergePageUnlocked,computeAutoBoostType:e.intro?.computeAutoBoostType??t.intro.computeAutoBoostType,computeAutoBoostEnabled:e.intro?.computeAutoBoostEnabled??t.intro.computeAutoBoostEnabled}},cc=[`computeCores`,`computeNodes`,`computeClusters`,`computeNetworks`,`computeGrids`,`computeFabrics`,`computeClouds`,`computeDatacenters`,`computeSupercomputers`,`computeMegacomputers`],lc=e=>Math.max(e.achievements?.counters?.purges??0,e.purge?.count??0),uc=e=>e===`scaleUp`||e===`overclock`||/^unlock:tier\d{2}$/.test(e)&&(Pn[e.slice(7)]??0)>0,dc=(e,t)=>{let n=e.guides?.missionUses?.[t];return Number.isSafeInteger(n)?Math.min(10,Math.max(0,n)):0},fc=(e,t)=>{if(!e.intro?.mainGameUnlocked||Z(e))return e;let n=dc(e,t);return n>=10?e:{...e,guides:{...e.guides,missionUses:{...e.guides?.missionUses,[t]:n+1}}}},pc=(e,t,n)=>{let r=Nn[n];return(Pn[n]??0)===0||Tl(e)(r)||!Tl(t)(r)?t:fc(t,`unlock:${n}`)},mc=(e,t,n)=>{let r=Pn[n];if(e===t||r===void 0)return t;let i=pc(e,t,n),a=q[r+1];return a&&(e.purchaseLevels?.[n]??1)!==(t.purchaseLevels?.[n]??1)?pc(e,i,a.id):i},hc=e=>e.guides?.scaleUpRevealed===!0||!!e.guides?.seen?.scaleUp||(e.scaleUpCount??0)>0||(e.scaleUpTargetTierIndex??0)>0||lc(e)>0||(e.era?.count??0)>0||(e.purchaseLevels?.tier01??1)>2||q.some((t,n)=>n>0&&e.everUnlockedTierIds?.[t.id]===!0),gc=(e,t)=>t!==`tier01`||e.guides?.scaleUpRevealed===!0||(e.purchaseLevels?.tier01??1)<=2?e:{...e,guides:{...e.guides,scaleUpRevealed:!0}},_c=(e,t,n=1,r=`add`)=>{if(!rr.enabled)return e;let i=e.achievements??os().achievements,a=i.counters?.[t]??0,o=r===`max`?Math.max(a,n):r===`set`?n:a+n;return o===a&&i.counters?.[t]!==void 0?e:Lc({...e,achievements:{...i,counters:{...i.counters,[t]:o}}})},vc=e=>e.achievements?.counters?.queueJumpTierMask??0,yc=e=>{let t=vc(e);return q.filter((e,n)=>t&1<<n).length},bc=e=>q.every(t=>(e.autobuyers?.[t.id]??null)!==null),xc=e=>Sc(e.intro),Sc=e=>{let t=0;for(let n=1;n<=10;n+=1)Number(e?.poolExponentBonuses?.[n])>=1&&(t+=1);return t},Cc=e=>{let t=Sc(e);return Sr.filter(e=>t>=e).length},wc=(e,t)=>{let n=Cr.slice(0,Cc(e)).filter(e=>e.arrayStepGain);return n.length?n.at(-1).arrayStepGain:t},Tc=e=>ir.enabled&&((e.purge?.count??0)>=1||(e.era?.count??0)>=1),Ec=e=>Number(String(e).slice(1)),Dc=(e,t)=>{let n=e.challenges??{},r=Object.keys(n.completed??{}).filter(e=>n.completed[e]);switch(t.check){case`entered`:return(n.enteredCount??0)>=1;case`exited`:return(n.exitedCount??0)>=1;case`completed`:return!!n.completed?.[t.id];case`completedRange`:return Array.from({length:t.to-t.from+1},(e,n)=>`F${t.from+n}`).every(e=>n.completed?.[e]);case`completedAbove`:return r.some(e=>e.startsWith(`F`)&&Ec(e)>t.number);case`runRefreshes`:return(n.run?.refreshes??0)>=t.min;case`bitRotLoss`:return(n.bitRotLosses??0)>=1;default:return!1}},Oc=(e,t)=>{switch(t.kind){case`purgeWait`:return(e.purge?.remindMeLaterWait?.seconds??0)>hr;case`counter`:return(e.achievements?.counters?.[t.key]??0)>=t.min;case`introCapacity`:return(e.intro?.capacity??0)>=t.minBits;case`always`:return!0;case`byteCreated`:return!!e.intro?.byteCreated;case`factoryUnlocked`:return!!e.intro?.mainGameUnlocked;case`accelerateUnlocked`:return xs(e);case`challengesPageUnlocked`:return ou(e);case`dailyChallengesUnlocked`:return Tc(e);case`buyMaxUnlocked`:return au(e);case`foundrySpeedUnlocked`:return $u(e.intro)>=t.min;case`storagePoolMilestone`:return!!e.intro?.mainGameUnlocked||tf(e);case`tapeDrivesUnlocked`:return Object.keys(e.intro?.dataLakes??{}).some(t=>(tm(e,Number(t))[1e3]??0)>0);case`storageUnlocked`:return!!e.intro?.mainGameUnlocked||nf(e);case`scaleUpRevealed`:return hc(e);case`tierPurchased`:return(e.purchased?.[t.tierId]??0)>0||(e.purchaseLevels?.[t.tierId]??1)>1;case`clockSpeedLevel`:return(e.globalTickspeedMultiplier??0)>=t.min;case`overclocked`:return e.overclockLastClaimCompletedLevels!=null;case`tierLevel`:return(e.purchaseLevels?.[t.tierId]??1)>=t.min;case`poolsCompacted`:return xc(e)>=t.min;case`queueJumpTiers`:return yc(e)>=t.min;case`lifetimePurges`:return lc(e)>=t.min;case`kernelsEarned`:return Math.max(e.achievements?.counters?.kernelsEarned??0,e.eons?.balance??0)>=t.min;case`eraCount`:return(e.era?.count??0)>=t.min;case`challengeMilestone`:return Dc(e,t);case`doublePpLevel`:return(e.prestigeDoublePpLevel??0)>=t.min;case`onePowerPerPp`:return Il(e.prestigeDoublePpLevel??0)<=1;case`googolReached`:return(e.resources?.base??0)>=8e100||lc(e)>0||(e.era?.count??0)>0;case`fastAutoPurge`:return(e.autoPurge??null)!==null&&e_(e,`purge`)<=1;case`overflowPastGoogol`:return(e.achievements?.counters?.overflowPurges??0)>=1||fl(e)&&(e.resources?.base??0)>=8e100;case`superCloudOwned`:return(e.computeFlops?.owned?.flop10??0)>=1;case`computeFlopsPageUnlocked`:return Co(e);case`rebootReached`:return(e.era?.count??0)>0||Lo(e);case`achievementEarned`:return Fc(e,t.id);case`allGlobalAutomations`:return!!(e.autoGlobalTickspeed&&e.autoXpTickspeed&&e.autoScaleUp&&e.autoOverclock)&&(e.autoPurge??null)!==null;case`secretsEarned`:return Fr.filter(t=>t.secret&&Fc(e,t.id)).length>=t.min;case`legacyBuyMax`:return!!e.buyMaxUnlocked;case`anyOf`:return(t.conditions??[]).some(t=>Oc(e,t));case`powerPageUnlocked`:return ph(e)||!!e.intro?.computeMergePageUnlocked||(e.intro?.computeCoresEverEarned??0)>0||cc.some(t=>(e.intro?.[t]??0)>0);case`computeEntityBuilt`:return cc.slice(t.fromIndex).some(t=>(e.intro?.[t]??0)>0);case`autobuyers`:{let n=q.map(t=>(e.autobuyers?.[t.id]??null)!==null);return t.mode===`all`?n.every(Boolean):n.some(Boolean)}default:return!1}},kc=(e,t)=>{if(t.min<=1)return null;switch(t.kind){case`purgeWait`:return{current:e.purge?.remindMeLaterWait?.seconds??0,target:hr};case`counter`:return t.key===`maxFirstOverclock`?null:{current:e.achievements?.counters?.[t.key]??0,target:t.min};case`kernelsEarned`:return{current:Math.max(e.achievements?.counters?.kernelsEarned??0,e.eons?.balance??0),target:t.min};case`lifetimePurges`:return{current:lc(e),target:t.min};case`anyOf`:for(let n of t.conditions??[]){let t=kc(e,n);if(t)return t}return null;case`clockSpeedLevel`:return{current:e.globalTickspeedMultiplier??0,target:t.min};case`tierLevel`:return{current:Math.max(0,(e.purchaseLevels?.[t.tierId]??1)-1),target:t.min-1};case`poolsCompacted`:return{current:xc(e),target:t.min};case`queueJumpTiers`:return{current:yc(e),target:t.min};case`storageUnlocked`:case`storagePoolMilestone`:{let t=e=>Math.log2(Math.max(e,8)/8);return{current:Math.floor(t(e.intro?.capacity??0)),target:t(Kr)}}default:return null}},Ac=e=>e.bonus??e.shortBonus??null,jc=e=>e.short??e.trigger,Mc=e=>e.trigger??e.short,Nc=e=>e.shortBonus??e.bonus??null,Pc=e=>e>=1?Math.max(Oi,10/(1+Math.log10(e))):1/0,Fc=(e,t)=>!!e.achievements?.earned?.[t],Ic=(e,t)=>{if(!t||Fc(e,t.id))return!0;let n=Lr[t.id];if(n&&n.level>1&&!Fc(e,n.members[n.level-2]))return!1;let r=t.reveal===void 0?br.find(e=>e.id===t.group)?.reveal:t.reveal;return!r||Oc(e,r)},Lc=e=>{if(!rr.enabled)return e;let t=Fr.filter(t=>!Fc(e,t.id)&&Oc(e,t.condition)),n={...e.achievements?.earned};for(let e of t)n[e.id]=!0;let r=Math.max(Number(e.intro?.bitrateGainLevel)||0,Or.filter((e,t)=>n[`bitrateGain${t+1}`]).length),i=e.intro&&Number.isFinite(e.intro.bitrateGainLevel)&&e.intro.bitrateGainLevel!==r?{...e.intro,bitrateGainLevel:r}:e.intro;return t.length===0?i===e.intro?e:{...e,intro:i}:{...e,intro:i,achievements:{counters:{pings:0},...e.achievements,earned:n}}},Rc=(e,t)=>{let{base:n,combine:r}=jr[t];if(!rr.enabled||e?.runLevers)return n;let i=n;for(let n of Fr)n.effect?.kind===t&&Fc(e,n.id)&&(i=r===`min`?Math.min(i,n.effect.value):Math.max(i,n.effect.value));return i},zc=e=>br.filter(t=>{let n=Fr.filter(e=>e.group===t.id);return n.length>0&&n.every(t=>Fc(e,t.id))}).map(e=>e.id),Bc=.1,Vc=(e,t)=>{let n=Fr.filter(e=>e.group===t&&!e.platformDependent&&!e.secret),r=n.filter(t=>Fc(e,t.id)).length,i=n.length>0&&r===n.length,a=br.find(e=>e.id===t)?.completionBonusRate??Bc,o=Math.ceil(n.length*a);return{earned:r,bonus:i?o:0,total:n.length+o,complete:i}},Hc=e=>br.reduce((t,n)=>{let{earned:r,bonus:i}=Vc(e,n.id);return t+r+i},0),Uc=e=>rr.enabled?Math.round((1+dr*Hc(e))*1e6)/1e6:1,Wc=e=>Math.round((1+fr*Math.max(0,e.daily?.streak??0)+pr*Math.max(0,e.daily?.checkpoints??0)+mr*Math.max(0,e.daily?.monthlySpeedWins??0))*1e6)/1e6,Gc=e=>{for(let t=ei.length;t>=1;t--)if(Em(e,t))return t;return 0},Kc=e=>t=>{let n=ei[e-1];return!n||km(t,e)<1?t:{...t,intro:{...t.intro,[n]:(t.intro?.[n]??0)+1}}},qc=e=>t=>{let n=ei[e-1];if(!n)return t;let r=Xr[t.intro?.computeAutoBoostType]?t.intro.computeAutoBoostType:`standard`,i={...t,intro:{...t.intro,[n]:(t.intro?.[n]??0)+1}},a=i1(r,e)(i);return a===i?t:a},Jc=e=>{if(!Lo(e))return e;let t=os(),n=Ro(e),r=Y(e.era?.count??0)+1,i=Y(e.activePlaySeconds??0),a=e.era?.startedAtActiveSeconds??e.achievements?.counters?.lastRebootPlaySeconds,o=r===1?0:a,s=Oa(o)&&i>=o?i-o:null,c=fl(e);return qs(Qo({...t,prestigeMuseum:e.prestigeMuseum??t.prestigeMuseum,intro:sc(e,t),autobuyers:e.autobuyers??t.autobuyers,autobuyersEnabled:e.autobuyersEnabled??t.autobuyersEnabled,autobuyerIntervalLevels:e.autobuyerIntervalLevels??t.autobuyerIntervalLevels,automationIntervalLevels:e.automationIntervalLevels??t.automationIntervalLevels,tierTickspeedIntervalLevels:e.tierTickspeedIntervalLevels??t.tierTickspeedIntervalLevels,tierTickspeedAutobuyer:e.tierTickspeedAutobuyer??t.tierTickspeedAutobuyer,tierTickspeedAutobuyerEnabled:e.tierTickspeedAutobuyerEnabled??t.tierTickspeedAutobuyerEnabled,autoPurge:e.autoPurge??t.autoPurge,autoPurgeEnabled:e.autoPurgeEnabled??t.autoPurgeEnabled,autoPurgeSettings:e.autoPurgeSettings??t.autoPurgeSettings,autoScaleUp:e.autoScaleUp??t.autoScaleUp,autoScaleUpEnabled:e.autoScaleUpEnabled??t.autoScaleUpEnabled,autoXpTickspeed:e.autoXpTickspeed??t.autoXpTickspeed,autoXpTickspeedEnabled:e.autoXpTickspeedEnabled??t.autoXpTickspeedEnabled,autoOverclock:e.autoOverclock??t.autoOverclock,autoOverclockEnabled:e.autoOverclockEnabled??t.autoOverclockEnabled,computeAutoChargeEnabled:e.computeAutoChargeEnabled??t.computeAutoChargeEnabled,computeAutoBoostUnlocked:e.computeAutoBoostUnlocked??t.computeAutoBoostUnlocked,playtimeBonusUnlocked:e.playtimeBonusUnlocked??t.playtimeBonusUnlocked,buyMaxUnlocked:e.buyMaxUnlocked??t.buyMaxUnlocked,sleepModeCapLevel:e.sleepModeCapLevel??t.sleepModeCapLevel,cacheWarmUnlocked:e.cacheWarmUnlocked??t.cacheWarmUnlocked,autobuyerJumpStartUnlocked:e.autobuyerJumpStartUnlocked===!0,scaleUpHeadStartLevel:Hs(e),factoryTuning:Da(e),prestigeSpeedBonusUnlocked:e.prestigeSpeedBonusUnlocked??t.prestigeSpeedBonusUnlocked,speedBonusGrandfathered:e.speedBonusGrandfathered??t.speedBonusGrandfathered,activePlaySeconds:e.activePlaySeconds??t.activePlaySeconds,autoGlobalTickspeed:e.autoGlobalTickspeed??t.autoGlobalTickspeed,autoGlobalTickspeedEnabled:e.autoGlobalTickspeedEnabled??t.autoGlobalTickspeedEnabled,computeFlops:{pageUnlocked:!!e.computeFlops?.pageUnlocked,owned:t.computeFlops.owned,cumulativeBoost:t.computeFlops.cumulativeBoost},computeFlopsAutobuyers:e.computeFlopsAutobuyers??t.computeFlopsAutobuyers,computeFlopsAutobuyersEnabled:e.computeFlopsAutobuyersEnabled??t.computeFlopsAutobuyersEnabled,computeFlopsAutobuyerAttemptBudgets:t.computeFlopsAutobuyerAttemptBudgets,challenges:{...t.challenges,...e.challenges,active:null,activeSeconds:0,run:ts(),pausedFactory:null},achievements:e.achievements??t.achievements,guides:Ss(e).guides??t.guides,daily:e.daily??t.daily,hackathon:e.hackathon??t.hackathon,era:{count:r,startedAtActiveSeconds:i,recentPrestiges:Aa(e,`reboot`,r,s)},eons:{balance:Y(e.eons?.balance??0)+n},hyperscalerCount:Y(e.hyperscalerCount??0),eonsUpgrades:e.eonsUpgrades??t.eonsUpgrades,purge:{...t.purge,unboundedUnlocked:c,points:0,count:0,dividend:Na(e.purge?.dividend?.level)},prestigeDoublePpLevel:t.prestigeDoublePpLevel}),e)},Yc=e=>{let t=e.prestigeDoublePpLevel??0,n=Rl(t);if(Y(e.purge.points)<n)return e;let r=wo(e);return{...r,purge:{...r.purge,points:r.purge.points-n},prestigeDoublePpLevel:t+1}},Xc=e=>{let t=Fr.filter(t=>t.group===`levelPower`&&Fc(e,t.id)).length,n=Fc(e,`tier01Bought`)?lr:0;return Math.round((1+n+ur*t)*1e6)/1e6},Zc=(e,t=1)=>{let n=Math.max(0,Y(e)-1),r=Math.floor(n/10);return t**(n-r)*10**r},Qc=(e,t=0)=>Bs(t)**Y(e),$c=(e,t)=>io(e,`scaleUpNoDoubling`)||ao(e,`singleInstance`)===t?1:Qc(e.scaleUpTierCounts?.[t]??e.scaleUpCount??0,Ls(e,`scaleUp`))**so(e,`scaleUpPower`,1),el=e=>Math.min(Y(e.scaleUpTargetTierIndex??0),uo(e)-1),tl=e=>q[el(e)],nl=e=>3*(Math.max(0,Y(e.scaleUpCount??0)-(uo(e)-1))+1),rl=e=>{let t=al(e);return t===null?5:t+il(e)},il=e=>{let t=Fr.filter(t=>t.group===`overclockStep`&&Fc(e,t.id)).length;return Math.max(1,4-t)},al=e=>{let t=e.overclockLastClaimCompletedLevels??(Y(e.overclockCount??0)>0?e.overclockCount:null);return t==null?null:Y(t)},ol=(e,t=0)=>Vs(t)**Y(e),sl=e=>Si[e],cl=e=>({...os().autoPurgeSettings,...e.autoPurgeSettings??{}}),ll=e=>{let t=cl(e);if(t.minSeconds>0&&Y(e.purge?.cycleSeconds??0)<t.minSeconds-1e-9)return!1;if(!fl(e))return!0;let n=zl(e.resources[Bn],e.prestigeDoublePpLevel??0,!0);if(t.targetPpExponent>0&&n<10**t.targetPpExponent)return!1;let r=Y(e.purge?.highestAward??0);return!(t.bestMultiplier>0&&r>0&&n<t.bestMultiplier*r)},ul=(e,t)=>n=>{if(!(e===`targetPpExponent`?Number.isInteger(t)&&t>=0&&t<=100:e===`minSeconds`?Ri.includes(t):e===`bestMultiplier`&&zi.includes(t)))return n;let r=cl(n);return r[e]===t?n:{...n,autoPurgeSettings:{...r,[e]:t}}},dl=e=>1/e_(e,`purge`),fl=e=>!!e.purge?.unboundedUnlocked||(e.autoPurge??null)!==null&&e_(e,`purge`)<=1,pl=e=>{if(!io(e,`bitRot`))return 0;let t=Y(e.challenges?.run?.cycleSeconds)-120;return t<=0?0:Math.min(Qn,Zn*2**(t/30))/10**(_u(e.intro)-1)},ml=(e,{kind:t,key:n})=>t===`tierAutobuyer`?e.autobuyerIntervalLevels?.[n]??0:t===`tierTickspeed`?e.tierTickspeedIntervalLevels?.[n]??0:e.automationIntervalLevels?.[n]??0,hl=e=>{let{kind:t,key:n}=e.automation;return 5*(t===`tierAutobuyer`?fs(n):t===`tierTickspeed`?ps(n):sl(n))},gl=(e,t)=>{let n=tr[t];if(!n)return!1;if(e.challenges?.completed?.[t]||e.challenges?.active===t)return!0;let{kind:r,key:i}=n.automation;return(r===`tierAutobuyer`?e.autobuyers?.[i]!=null:r===`tierTickspeed`?!!e.tierTickspeedAutobuyer?.[i]:n_(e,i))&&Y(e.purge?.count??0)>=hl(n)},_l=e=>{let t=e.challenges?.completed??{},n=qn.filter(n=>no(n.id)&&!t[n.id]&&ml(e,n.automation)>0).map(e=>e.id);return n.length===0?e:{...e,challenges:{...os().challenges,...e.challenges,completed:{...t,...Object.fromEntries(n.map(e=>[e,!0]))}}}},vl=e=>t=>{if(!Z(t))return t;let n=t.challenges.run??ts();return{...t,challenges:{...t.challenges,activeSeconds:Y(t.challenges.activeSeconds)+e,run:{...n,cycleSeconds:Y(n.cycleSeconds)+e}}}},yl=(e,t)=>({...e,challenges:{...e.challenges,run:{...e.challenges.run??ts(),...t}}}),bl=(e,t,n)=>{if(n===t)return n;let r=n;if(ao(n,`cascadeDelete`)===e){let t=Pn[e],n={...r.owned},i={...r.resources};q.slice(0,t).forEach(e=>{n[e.id]=0,i[e.id]=0}),r={...r,owned:n,resources:i}}return ao(n,`writeLock`)===e&&(r=yl(r,{haltSeconds:10})),r},xl={hardRefresh:{interval:300,apply:(e,t)=>yl({...e,owned:{...e.owned,[t]:0},resources:{...e.resources,[t]:0}},{refreshes:(e.challenges.run?.refreshes??0)+1})},clockDrift:{interval:600,apply:(e,t)=>({...e,tickspeedLevels:{...e.tickspeedLevels,[t]:Math.max(1,(e.tickspeedLevels?.[t]??1)-1)}})},dutyCycle:{interval:30,apply:e=>e}},Sl=(e,t)=>{let n=t,r=ao(n,`memoryLeak`);if(r){let t=n.owned[r]??0,i=t*(1-(1-Xn)**e)+(n.challenges.run?.leakRemainder??0),a=Math.min(t,Math.floor(i));n=yl({...n,owned:{...n.owned,[r]:t-a},resources:{...n.resources,[r]:Math.max(0,(n.resources[r]??0)-a)}},{leakRemainder:i-Math.floor(i)})}if(io(n,`bitRot`)&&pl(n)>Y(n.resources.base)){let e=M_(n,!1);n={...e,challenges:{...e.challenges,run:{...ts(),refreshes:0},bitRotLosses:(e.challenges.bitRotLosses??0)+1}}}return n},Cl=(e,t,n,r,i)=>{let a=n,o=e;for(let e=0;o>1e-12&&e<2e4;e++){let e=Z(a);if(!e&&n.challenges.pausedFactory)return a;if(!e)return Gl(o,t,0,r,i)(a);let s=xl[e.effect],c=Y(a.challenges.activeSeconds),l=e.effect===`bitRot`?Math.min(o,1):o,u=!1;if(s){let e=(Math.floor(c/s.interval+1e-9)+1)*s.interval-c;e<=l+1e-9&&(l=Math.max(e,1e-9),u=!0)}let d=Y(a.challenges.run?.haltSeconds),f=d>0?yl(a,{haltSeconds:Math.max(0,d-l)}):a,p=(e=>Z(e)?vl(l)(e):e)(Gl(l,t,d,r,i)(f)),m=!Z(p)&&p.challenges.completed?.[e.id]?{...p,challenges:{...p.challenges,bestSeconds:{...p.challenges.bestSeconds,[e.id]:Math.min(a.challenges.bestSeconds?.[e.id]??1/0,c+l)}}}:p;a=Z(m)?Sl(l,m):m,u&&Z(a)&&(a=s.apply(a,e.automation.key)),o-=l}return a},wl=e=>!fl(e)&&Y(e.resources.base)>=ho(e),Tl=e=>t=>{let n=Pn[t.id]??-1;if(n>=uo(e))return!1;if(n===0||(e.owned[t.id]??0)>0||(e.purchaseLevels?.[t.id]??1)>1)return!0;if(!e.everUnlockedTierIds?.[t.id])return!1;let r=q[n-1];return(e.purchaseLevels?.[r.id]??1)>=3},El=e=>Dl(Y(e)/8),Dl=e=>{let t=Y(e);return t<1?0:Math.floor(Math.log10(t))},Ol=(e,t=Hn)=>{let n=t===8e100?Math.floor(Math.log10(Vn)):Math.round(Math.log10(t/8)),r=Dl(e)/n*100;return Math.min(100,Math.max(0,Math.round(r)))},kl=e=>{let t=yo(e),n=q.filter(Tl(e)).reduce((n,r)=>{let i=lo(e,r.id)??r;return Math.min(n,xo(i,e.purchaseLevels?.[r.id]??1)*t)},1/0);return Number.isFinite(n)?n:0},Al=(e,t)=>{let n=Y(e)/8,r=Y(t)/8;if(n<=0||r<=0)return 0;let i=10**Math.ceil(Math.log10(r));return Math.min(1,n/i)},jl=e=>io(e,`clockSpeedDisabled`)?1:Cs(e.globalTickspeedMultiplier??null,al(e)??0,Ls(e,`overclock`))**so(e,`clockSpeedPower`,1),Ml=e=>io(e,`clockSpeedDisabled`)?0:(1+Ti*ol(al(e)??0,Ls(e,`overclock`)))**so(e,`clockSpeedPower`,1)-1,Nl=e=>io(e,`scaleUpNoDoubling`)?1:Bs(Ls(e,`scaleUp`))**so(e,`scaleUpPower`,1),Pl=(e,t)=>{let n=hs(mo(e,t),ao(e,`halfStep`)===t?$n:vi)*(t===fo(e).id?Es(e.lastTierXpConsumed??0):1),r=jl(e),i=ao(e,`noisyNeighbour`),a=(ao(e,`clockSkew`)===t?2:1)*(i&&i!==t?(1+er)**Math.max(0,(e.tickspeedLevels?.[i]??1)-1):1),o=zn(t)*a/(n*r);return Number.isFinite(o)&&o>0?o:ns},Fl=()=>Math.log2(64),Il=(e=0)=>{let t=Y(e);return 64/2**Math.min(t,Fl())},Ll=(e=0)=>{let t=Y(e),n=Fl();return t>n?2**(t-n):1},Rl=(e=0)=>10**(Y(e)+1),zl=(e,t=0,n=!1)=>{let r=Y(e);if(r<8e100)return 0;let i=Math.floor(Math.log10(Vn)),a=n?Math.max(i,Dl(r/8)):i,o=Il(t),s=Ll(t);return Math.floor(a/o)*s},Bl=(e,t)=>{let n=El(Y(e[Bn]));return n<=0||n<=t.highestMilestone?t:{...t,xp:t.xp+(n-t.highestMilestone),highestMilestone:n}},Vl=200,Hl=(e,t,n,r,i)=>{let a=e,o=r+t/n,s=0;for(;o>=1-1e-9&&s<Vl;){let e=i(a);if(e===a){o=Math.min(o,1);break}a=e,--o,s+=1}return s>=Vl&&(o=Math.min(o,1)),{state:a,budget:o}},Ul=(e,t,n,r)=>{let{state:i,budget:a}=Hl(e,t,e_(e,n),e.automationAttemptBudgets?.[n]??0,r);return{...i,automationAttemptBudgets:{...i.automationAttemptBudgets,[n]:a}}},Wl=`unit`,Gl=(e,t,n,r,i,a)=>o=>{let s=Df(o),c=jd(e)(s),l=a===`compile`?c:Of(e)(c),u=Rd(sp(e)(Jd(e)(Zd(e)(l)))),d=Pp(e)(u),f=Op(e)(d),p=y_(Pp(0)(f)),m=ag.reduce((t,n)=>n(e)(t),p),h=Fm(e)(m),g=kg(e)(h),_=!g.intro.mainGameUnlocked&&nf(g)&&!Ps(g),v=a===`factory`||_,y=v?g:kf(g),b=Md(e)(y),x=Xm(sh(e,y)(b)),S=rh(e)(x),C=Xo(es(e)(Io(e)(S))),w=(C.autoPurge??null)!==null&&(C.autoPurgeEnabled??!0),T=t=>{let n=v?t:Up(Vp(t)),r=ip(e)(op(e)(n)),a=Df(r===t?t:Pp(0)(r));return i?qf(o,l,y,b,a):a};if(v)return T(C);if(wl(C)){if(!w)return T(C);let t=(C.autoPurgeAttemptBudget??0)+dl(C)*e;if(t>=1-1e-9&&ll(C)){let t=t1(C,e);return Z(C)&&C.challenges.pausedFactory?t:T(t)}return T({...C,autoPurgeAttemptBudget:t})}let E=C.prestigeSpeedBonusUnlocked?Y(C.purge.count):0,D=js(C)*Uc(C)*Wc(C),O=(r||rr.enabled&&Fc(C,`jumpTheQueue`)?[...q].sort((e,t)=>Number((C.owned?.[e.id]??0)>0)-Number((C.owned?.[t.id]??0)>0)):q).reduce((n,r)=>{if((n.autobuyers[r.id]??null)===null||!Tl(n)(r)||!(n.autobuyersEnabled?.[r.id]??!0))return n;if(n.autobuyerJumpStartUnlocked===!0&&!Ps(n)&&nu(n,r.id)===0){let e=iu(r.id,1)(n);if(e!==n)return{...e,autobuyerAttemptBudgets:{...e.autobuyerAttemptBudgets,[r.id]:0}}}let i=n,a=(n.autobuyerAttemptBudgets[r.id]??0)+e/Ug(n,r.id);for(;a>=1-Ua&&!(Math.floor(a+1e-9)<=0);){let e=i.purchaseLevelProgress?.[r.id]??0;if(t===`unit`){let e=iu(r.id,1)(i);if(e===i)break;i=e,--a;continue}let n=Gg(i,r.id);if(n>1&&e===0){let e=mu(r.id,n)(i);if(e!==i){i=e,--a;continue}}if(!lu(i,r))break;let o=iu(r.id,2**53-1)(i);if(o===i)break;i=o,--a}return{...i,autobuyerAttemptBudgets:{...i.autobuyerAttemptBudgets,[r.id]:a}}},C),k={...O.resources},A={...O.owned},j,M={...O.tierProductionAccumulators},ee=Math.max(n,Y(O.challenges?.run?.haltSeconds)),N=Math.max(0,e-ee),P=ee>0&&N<=0;q.forEach(e=>{if(!Tl(O)(e)||P)return;let t=Pl(O,e.id),n=(M[e.id]??0)+N,r=Math.floor((n+Ua)/t);if(M[e.id]=n-r*t,r<=0)return;let i=ao(O,`flatRate`)===e.id?1:Zc(O.purchaseLevels?.[e.id]??1,Xc(O)),a=co(O,e.id),o=hg(O.intro,Pn[e.id]+1),s=Po(O,e.id),c=$c(O,e.id),l=(O.owned[e.id]??0)*r*D*c*i*a*o*s,u=l*E,d=E===0?0:Number.isFinite(u)?u/(1/gi):E*gi*l,f=Math.floor(l+d);e.producesResourceId===`bytes`?f>0&&(k[Bn]=Y((k.base??0)+f*8)):k[e.producesResourceId]=Y((k[e.producesResourceId]??0)+f);let p=e.producesResourceId;if(Nn[p]){let e=A[p]??0,t=Y(e+f);A[p]=t,e===0&&t>0&&Pn[p]>0&&(j??=[]).push(p)}});let te=O.lastTierLevelCreditTimer??0,ne=Nn[Ha()],F=Math.max(0,(O.purchaseLevels?.[ne.id]??1)-1);if(F>0&&Fc(O,`quettaSpent`)&&Tl(O)(ne)&&!P){let e=Pc(F);te+=N;let t=Math.floor(te/e+Ua);t>0&&(te=Math.max(0,te-t*e),k[ne.id]=Y((k[ne.id]??0)+t),A[ne.id]=Y((A[ne.id]??0)+t))}let I=Ss({...O,lastTierLevelCreditTimer:te,resources:k,owned:A,tierProductionAccumulators:M,purge:Bl(k,O.purge),...w?{autoPurgeAttemptBudget:(O.autoPurgeAttemptBudget??0)+dl(O)*e}:{}});if(j)for(let e of j)I=pc(O,I,e);let L=I.runPeaks?oo(I.runPeaks,I):null,re=fl(I)&&Y(I.resources.base)>=8e100?_c(I,`overflowPurges`,1,`max`):I;if(fl(re)&&w&&Y(re.resources.base)>=ho(re)&&(re.autoPurgeAttemptBudget??0)>=1-1e-9&&ll(re)){let t=Z(re)&&re.challenges.pausedFactory;if(re=t1(re,e),t&&!Z(re))return re}let ie=re.autoOverclock&&(re.autoOverclockEnabled??!0)?Ul(re,e,`overclock`,W_):re,R=ie.autoScaleUp&&(ie.autoScaleUpEnabled??!0)?Ul(ie,e,`scaleUp`,H_):ie,ae=R.autoXpTickspeed&&(R.autoXpTickspeedEnabled??!0)?Ul(R,e,`restage`,e=>Q_(e.purge.xp)(e)):R,oe=L?{...ae,runPeaks:L}:ae,z=q.reduce((t,n)=>{if(!t.tierTickspeedAutobuyer?.[n.id]||!(t.tierTickspeedAutobuyerEnabled?.[n.id]??!0))return t;let{state:r,budget:i}=Hl(t,e,o_(t,n.id),t.tierTickspeedAttemptBudgets?.[n.id]??0,e=>zg(n.id)(e));return{...r,tierTickspeedAttemptBudgets:{...r.tierTickspeedAttemptBudgets,[n.id]:i}}},oe);return T(z.autoGlobalTickspeed&&(z.autoGlobalTickspeedEnabled??!0)?Ul(z,e,`speedUp`,p_):z)},Kl=e=>e.purge?.remindMeLaterWait?{...e,purge:{...e.purge,remindMeLaterWait:null}}:e,ql=(e,t,n)=>{if(!rr.enabled||e<=0||Fc(n,`remindMeLater`))return n;let r=Y(n.resources?.[Bn]);if(Z(n)||r<8e100)return Kl(n);let i=Y(t.resources?.[Bn]),a=fl(n),o=a?zl(r,n.prestigeDoublePpLevel,!0):null,s=n.purge.remindMeLaterWait,c=n.purge.count===t.purge.count&&i>=8e100&&!Z(t)&&fl(t)===a&&(!t.purge.remindMeLaterWait||s),l=o,u=0;if(c){let n=s&&s.startingPp!==null===a?s.seconds:0;if(a){let e=zl(i,t.prestigeDoublePpLevel,!0);l=s?.startingPp??e,(e-l)/l>=.1&&(l=e,n=0)}a&&(o-l)/l>=.1?l=o:u=Math.round((n+e)*1e6)/1e6}return{...n,purge:{...n.purge,remindMeLaterWait:{startingPp:l,seconds:u}}}},Jl=(e,t=1,{zeroOwnedAutobuyerPriority:n=!1,isActivePlay:r=!0,observeFoundryBuffers:i=!1,productionPause:a=null}={})=>o=>{let s=r?a:null,c=i?o:Gf(o),l=s===`reboot`||Ps(c)?c:Ra(c,e);if(s===`reboot`)return Lc(l);let u=Z(l)&&e>0?Cl(e,t,l,n,i):Gl(e,t,0,n,i,s)(l);if(l.challenges?.pausedFactory&&Z(l)&&!Z(u))return Lc(u);let d=Lc(r?ql(e,l,u):Kl(u));return s===`factory`||u===l||e<=0||d.purge?.count!==l.purge?.count?d:{...d,purge:{...d.purge,cycleSeconds:Y(d.purge.cycleSeconds??0)+e}}},Yl=(e,t=ui)=>{let n=Math.min(Y(e),t,ui);return Math.floor(n*(n>600?li:1))},Xl=(e,t=1)=>n=>{let r=Yl(e,nc(n)),i=n;for(let e=0;e<r;e++)i=Jl(1,t,{isActivePlay:!1})(i);return Zl(e)(i)},Zl=e=>t=>{let n=Math.min(24,Math.floor(Y(e)/3600));return n>0?_c(t,`longestSleepHours`,n,`max`):t},Ql=(e,t=ui)=>Math.floor(Math.min(Y(e),t,ui))-Yl(e,t),$l=(e,t=1,n)=>r=>{let i=Ql(e,n??nc(r)),a=r;for(let e=0;e<i;e++)a=Jl(1,t,{isActivePlay:!1})(a);return a},eu=e=>{let t=Math.max(0,Math.floor(Y(e))),n=Math.floor(t/3600),r=Math.floor(t%3600/60),i=t%60;return n>0?`${n}h ${r}m`:r>0?`${r}m ${i}s`:`${i}s`},tu=(e,t)=>e.resources[t.costResourceId]??0,nu=(e,t)=>e.purchased?.[t]??0,ru=(e,t)=>n=>{if(wl(n))return n;let r=lo(n,e);if(!r||!Tl(n)(r))return n;let i=n.purchaseLevels?.[e]??1,a=n.purchaseLevelProgress?.[e]??0,o=yo(n),s=cs(r,i,o,a,tu(n,r),t);if(s<=0)return n;let c=xo(r,i)*s,l=nu(n,e)+s,u=a+s,d=u>=o;return mc(n,gc({...Ss(n),resources:{...n.resources,[r.costResourceId]:Y((n.resources[r.costResourceId]??0)-c),[e]:(n.resources[e]??0)+s},owned:{...n.owned,[e]:(n.owned[e]??0)+s},purchased:{...n.purchased,[e]:l},purchaseLevels:{...n.purchaseLevels,[e]:d?i+1:i},purchaseLevelProgress:{...n.purchaseLevelProgress,[e]:d?0:u}},e),e)},iu=(e,t)=>n=>bl(e,n,ru(e,t)(n)),au=e=>!!e.buyMaxUnlocked||Fc(e,`buyMaxRush`),ou=e=>Y(e.purge?.count??0)>=1||Y(e.era?.count??0)>=1||Yr.some(t=>!!e.intro?.[t.autoFlagField]),su=e=>ou(e)||au(e),cu=e=>t=>{let n=t;for(let t=0;t<hi;t++){let t=e(n);if(t===n)break;n=t}return n},lu=(e,t)=>{let n=lo(e,t.id)??t,r=e.purchaseLevels?.[n.id]??1,i=yo(e),a=e.purchaseLevelProgress?.[n.id]??0;return cs(n,r,i,a,tu(e,n),i)>=i-a},uu=(e,t)=>{let n=lo(e,t.id)??t;if((e.purchaseLevelProgress?.[n.id]??0)>0)return!1;let r=e.purchaseLevels?.[n.id]??1,i=yo(e);return cs(n,r,i,0,tu(e,n),i)>=i},du=e=>t=>{if(wl(t))return t;let n=lo(t,e);if(!n||!Tl(t)(n))return t;if(!uu(t,n))return iu(e,2**53-1)(t);let r=t;for(let t=0;t<1024&&uu(r,n);t++){let t=iu(e,2**53-1)(r);if(t===r)break;r=t}return r},fu=e=>t=>bl(e,t,du(e)(t)),pu=(e,t)=>n=>{if(wl(n))return n;let r=lo(n,e);if(!r||!Tl(n)(r))return n;let i=n;for(let n=0;n<Math.min(t,hi)&&uu(i,r);n++){let t=iu(e,2**53-1)(i);if(t===i)break;i=t}return i},mu=(e,t)=>n=>bl(e,n,pu(e,t)(n)),hu=(e,t)=>{let n=lo(e,t);if(wl(e)||!n||!Tl(e)(n)||!uu(e,n))return{levels:0,cost:0,lastLevelCost:0,partialQuantity:0,partialCost:0};let r=e,i=0,a=0;for(let e=0;e<1024&&uu(r,n);e++){let e=iu(t,2**53-1)(r);if(e===r)break;let o=r.purchaseLevels?.[t]??1,s=yo(r);a=ss(n,o,s,0,s),i+=a,r=e}let o=yo(r),s=r.purchaseLevels?.[t]??1,c=Math.min(o-1,cs(n,s,o,0,tu(r,n),o));return{levels:(r.purchaseLevels?.[t]??1)-(e.purchaseLevels?.[t]??1),cost:i,lastLevelCost:a,partialQuantity:c,partialCost:c>0?ss(n,s,o,0,c):0}},gu=(e,t)=>n=>{if(!Nn[e]||t<=0)return n;let r=yo(n),i=n.purchaseLevels?.[e]??1,a=n.purchaseLevelProgress?.[e]??0,o=nu(n,e),s=a+t,c=Math.floor(s/r),l=s%r,u=i+c,d=o+t;return mc(n,gc({...n,resources:{...n.resources,[e]:(n.resources[e]??0)+t},owned:{...n.owned,[e]:(n.owned[e]??0)+t},purchased:{...n.purchased,[e]:d},purchaseLevels:{...n.purchaseLevels,[e]:u},purchaseLevelProgress:{...n.purchaseLevelProgress,[e]:l}},e),e)},_u=e=>{let t=Math.floor(Number(e?.unlockedDiskSteps));return Math.min(10*ti.length,Number.isFinite(t)&&t>=1?t:1)},vu=e=>{let t=_u(e),n=Math.floor((t-1)/ti.length),r=t-1-n,i=0;for(let n=1;n<=10;n+=1){let r=Math.min(ti.length-1,Math.max(0,t-1-(n-1)*ti.length)),a=Number(e?.poolExponentBonuses?.[n]);i+=Math.min(r,Number.isFinite(a)?Math.min(2,Math.max(0,Math.floor(a))):0)}let a=Gr,o=1-wc(e,(1-a)**2);return 1-(1-Wr)*a**(n+i)*o**(r-i)},yu=(e,t=Wr)=>{let n=e/8;return!Number.isFinite(n)||n<=0?0:n**t},bu=e=>Cr.slice(0,Cc(e)).some(e=>e.syncedBitrate),xu=e=>bu(e)?e.capacity??0:e.speedCapacity??e.capacity??0,Su=e=>{let t=Or,n=Math.floor(Number(e?.bitrateGainLevel));if(!Number.isFinite(n))return 2**t.length;let r=t.filter(t=>(e?.capacity??0)>=t).length;return 2**Math.min(t.length,Math.max(0,n,r))},Cu=e=>yu(xu(e),vu(e))*Su(e),wu=e=>e.capacity>0?Math.min(1,e.bits/e.capacity):0,Tu=e=>za(wu(e),ed(e)),Eu=e=>Tu(e),Du=e=>1+(e?.dataStreamTapBonusPercent??0)/100,Ou=e=>Eu(e)/100,ku=e=>Cu(e)*mg(e)*Du(e),Au=e=>ku(e)*Ou(e),ju=e=>e?.byteCreated&&!e.mainGameUnlocked&&e.capacity<8192,Mu=e=>{if(!ju(e))return e.capacity;let t=Math.max(8,e.capacity/2),n=10+Math.log2(t/8)*zr;return Math.ceil(n*yu(t)*Su(e))},Nu=e=>ju(e)?Math.ceil(Cu(e)*6):Hd(e),Pu=100,Fu=e=>{let t=!!e?.speedUpgradeQueued;if(!t&&!e?.capacityUpgradeQueued)return null;let n=t?Nu(e):Mu(e),r=t?e.speedUpgradeProgress:e.capacityUpgradeProgress,i=Number.isFinite(r)&&r>0?r:0,a=Du(e),o=Pu*a,s=Cu(e)*a;return{kind:t?`speed`:`capacity`,cost:n,progress:i,multiplierPercent:o,rate:s}},Iu=e=>{if(e.intro.byteCreated&&nf(e)){let t=e.intro.dataStreamTapBonusPercent??0;return t>=100?e:{...e,intro:{...e.intro,dataStreamTapBonusPercent:Math.min(100,t+Rc(e,`pingTap`))}}}if(e.intro.bits>=e.intro.capacity)return e;let t=e.intro.byteCreated?Math.max(1,Math.floor(Cu(e.intro))):1,n=Math.min(e.intro.capacity,e.intro.bits+t),r=n<e.intro.capacity?e.intro.bitsRemainder??0:0;return{...e,intro:{...e.intro,bits:n,bitsRemainder:r}}},Lu=e=>{if(!rr.enabled)return e;let t=e.achievements??os().achievements,n=Lc({...e,achievements:{...t,counters:{...t.counters,pings:(t.counters?.pings??0)+1}}});return bc(n)?_c(n,`automatedPings`,1,`max`):n},Ru=e=>{let t=Iu(e);return t===e?e:Lu(t)},zu=e=>e.intro.byteCreated||e.intro.bits<8?e:{...e,intro:{...e.intro,bits:e.intro.bits-8,byteCreated:!0,capacityUpgradeQueued:!1}},Bu=()=>10,Vu=e=>{let t=Wp(e);return t?Math.ceil(t/ti.length):null},Hu=(e,t)=>{if(!Number.isInteger(t)||t<1||t>Bu())return!1;let n=(t-1)*ti.length+1;return ti.every((t,r)=>{let i=Af(n+r);return(e.intro?.disksBuiltTotal?.[i]??0)>=9})},Uu=e=>{let t=(e-1)*ti.length+1;return ti.map((e,n)=>Af(t+n))},Wu=(e,t)=>Object.fromEntries(t.map(t=>[t,Math.max(e.disks?.[t]??0,(e.disksBuiltTotal?.[t]??0)-1)])),Gu=(e,t,n)=>{if(!e)return e;let r=Vu(t),i=e[r];return!i||n<=(i[t]??0)?e:{...e,[r]:{...i,[t]:Math.min(n,9)}}},Ku=(e,t)=>{let n=e.intro,r=n.poolFlushRecovery?.[t];if(!r&&!Ju(e,t))return null;let i=Uu(t),a=r??Wu(n,i),o=i.map(e=>Math.min(9,Math.max(0,Math.floor(Number(a[e])||0)))),s=i.length*9,c=o.reduce((e,t)=>e+t,0);return c===s?null:{total:s,restored:c,readSize:i[0],remainingSizes:i.filter((e,t)=>o[t]<9)}},qu=(e,t)=>Object.keys(e.intro?.dataLakes??{}).some(n=>{let r=Number(n);return r<t&&!!Jp(e,r)?.rebuilding}),Ju=(e,t)=>!!Jp(e,t)?.rebuilding,Yu=(e,t)=>!Number.isInteger(t)||t<1||t>Bu()?!1:t===1||Hu(e,t-1),Xu=e=>{let t=0;for(let n=1;n<=Bu()&&Yu(e,n);n+=1)t=n;return t},Zu=e=>8*Br**e,Qu=e=>$u(e.intro),$u=e=>{let t=1;for(let n=2;n<=Bu()&&!((e?.capacity??0)<Zu(n));n+=1)t=n;return t},ed=(e,t=$u(e))=>Number.isFinite(e?.foundrySpeedSelection)?Math.min(t,Math.max(1,e.foundrySpeedSelection)):t,td=[[`foundryHandoff`,60],[`foundrySlowWins`,600],[`foundrySprint`,3600]],nd=e=>td.find(([t])=>Fc(e,t))?.[1]??36e3,rd=(e,t)=>{let n=e.intro?.foundrySpeedSavedAtMs;if(!Number.isFinite(n))return 0;let r=nd(e);return Math.min(r,Math.max(0,r-(t-n)/1e3))},id=(e,t)=>{let n=e?.poolFoundrySpeedSelections?.[t];return Number.isInteger(n)&&n>=1&&n<=Bu()?n:null},ad=(e,t,n=$u(e))=>{let r=id(e,t);return r===null?ed(e,n):Math.min(n,r)},od=(e,t,n)=>n>=2&&Number.isFinite(t)&&rd(e,t)===0,sd=(e,t)=>Number.isInteger(e)&&e>=1&&e<=t,cd=(e,t,n,r=0)=>({...e,intro:{...t,foundrySpeedSavedAtMs:n,foundrySpeedPracticeScope:r}}),ld=(e,t)=>n=>{let r=$u(n.intro);return!od(n,t,r)||!sd(e,r)||e===ed(n.intro,r)?n:cd(n,{...n.intro,foundrySpeedSelection:e===r?null:e},t)},ud=(e,t,n)=>r=>{let i=$u(r.intro);if(!od(r,n,i)||!Number.isInteger(e)||e<1||e>i||t!==null&&!sd(t,i)||t===id(r.intro,e)||t!==null&&t===ad(r.intro,e,i))return r;let a={...r.intro.poolFoundrySpeedSelections};return t===null?delete a[e]:a[e]=t,cd(r,{...r.intro,poolFoundrySpeedSelections:a},n,e)},dd=(e,t,n,r,i,a,o)=>{if(!rr.enabled||o<2||Fc(e,`foundryHandoff`))return e;let s=id(e.intro,t),c=e.intro.foundrySpeedPracticeScope;if(c!==t&&(c!==0||s!==null))return e;let l=a===1?i:i/4;return l>0&&n<l&&r>=l?Fc(e,`foundrySprint`)?Fc(e,`foundrySlowWins`)?t>=4&&c===t&&s!==null&&a!==ed(e.intro,o)?_c(e,`foundryHandoff`,1,`max`):e:a>1?_c(e,`foundrySlowWins`,1,`max`):e:a===1?_c(e,`foundrySprint`,1,`max`):e:e},fd=[1,2,4,8,16,32,64,125,250,500],pd=e=>{if(!Number.isFinite(e))return 0;if(e<8)return Math.max(0,e);let t=Math.max(0,Math.round(Math.log2(e/8)));return fd[t%10]*1e3**Math.floor(t/10)*8},md=Math.log10(2),hd=e=>{if(!Number.isFinite(e))return 0;if(e<8)return Math.max(0,e);let t=Math.max(0,Math.round(Math.log2(e/8)));return 10**Math.floor(t*md)*8},gd=(e,t)=>{if(!Number.isInteger(t)||t<1||t>Qu(e))return 0;let n=(vd(e,t)/8)**vu(e.intro),r=Cu(e.intro??{})/8,i=pd(Math.min(r,n)*8),a=Math.max(0,Jp(e,t)?.bandwidthSteps??0);if(a===0)return i;let o=i;for(let e=0;e<a;e+=1)o=pd(o*Math.SQRT2);if(t>=Bu())return o;let s=gd(e,t+1);return Math.max(i,Math.min(o,s/2))},_d=(e,t)=>{let n=hd(e??0),r=t===1?Ur(1).startBits:Ur(t-1).endBits,i=Ur(t).endBits;return Math.min(Math.max(n,r),i)},vd=(e,t)=>!Number.isInteger(t)||t<1||t>Qu(e)?0:_d(e.intro?.capacity??0,t),yd=(e,t)=>vd(e,t),bd=(e,t)=>t<=Qu(e)?yd(e,t):_d(Zu(t),t),xd=(e,t)=>e.intro?.poolBuffers?.[t]??0,Sd=(e,t)=>{let n=yd(e,t);return n>0?Math.min(1,xd(e,t)/n):0},Cd=(e,t)=>za(Sd(e,t),ad(e.intro,t)),wd=(e,t)=>e.intro?.poolTapBonusPercents?.[t]??0,Td=(e,t)=>Cd(e,t),Ed=(e,t)=>1+wd(e,t)/100,Dd=(e,t)=>_g(e.intro,t)*Ed(e,t),Od=(e,t)=>Td(e,t)/100*Dd(e,t),kd=(e,t)=>{let n=Cu(e.intro??{});for(let r=1;r<t;r+=1)n=Math.max(0,n-gd(e,r));return Math.min(gd(e,t),n)},Ad=e=>t=>{if(!Number.isInteger(e)||e<1||e>Qu(t))return t;let n=wd(t,e);return n>=100?t:Lu({...t,intro:{...t.intro,poolTapBonusPercents:{...t.intro.poolTapBonusPercents??{},[e]:Math.min(100,n+Rc(t,`pingTap`))}}})},jd=e=>t=>{let n=Rc(t,`pingDecay`)*e,r=t.intro.dataStreamTapBonusPercent??0,i=n>0?Math.max(0,r-n):r,a=Math.min(i,100),o=t.intro.poolTapBonusPercents??{},s=!1,c={};return Object.keys(o).forEach(e=>{let t=o[e],r=n>0?Math.max(0,t-n):t,i=Math.min(r,100);i!==t&&(s=!0),c[e]=i}),a===r&&!s?t:{...t,intro:{...t.intro,dataStreamTapBonusPercent:a,poolTapBonusPercents:c}}},Md=e=>t=>{if(!nf(t))return t;let n=Qu(t);if(n<1)return t;let r=t.intro.bits,i={...t.intro.poolBuffers??{}},a={...t.intro.dataLakes},o=!1,s=t;for(let c=1;c<=n;c+=1){let l=kd(t,c);if(l<=0||r<=0)continue;let u=ad(t.intro,c,n),d=i[c]??0,f=yd(t,c),p=Math.max(0,f-d),m=l*Dd(t,c),h=e;if(p>0){let t=Va(d,f,m,e,u),a=Math.min(t,p,r);if(a>0&&(r-=a,i[c]=d+a,o=!0),a>0&&(s=dd(s,c,d,d+a,f,u,n)),a<p||r<=0)continue;let l=Ba(d,f,f,m,u)??e;h=Math.max(0,e-l)}if(h<=0||!Cm(t,c)||!Hu(t,c)||oh(t,c))continue;let{lake:g,remainingBits:_,changed:v}=th(t,c,l*Ed(t,c)*Sm(t,c),h,r);v&&(a[c]=g,r=_,o=!0)}return o?{...s,intro:{...s.intro,bits:r,poolBuffers:i,dataLakes:a}}:t},Nd=e=>{if(!e?.intro)return e;let t=!!e.intro.capacityUpgradeQueued&&(!e.intro.byteCreated||zd(e)),n=!!e.intro.speedUpgradeQueued&&(!e.intro.byteCreated||e.intro.capacityUpgradeQueued),r=t||n,i={...e.intro};t&&Object.assign(i,{capacityUpgradeQueued:!1,capacityUpgradeProgress:0}),n&&Object.assign(i,{speedUpgradeQueued:!1,speedUpgradeProgress:0});let a=Math.max(0,i.capacity??8);a!==i.capacity&&(r=!0,i.capacity=a);let o=1;for(let[e,t]of Object.entries(i.disksBuiltTotal??{}))t>0&&(o=Math.max(o,Wp(Number(e))??1));for(let[e,t]of Object.entries(i.diskProvisionPasses??{}))t>0&&(o=Math.max(o,Wp(Number(e))??1));i.diskBuild?.size>0&&(o=Math.max(o,Wp(i.diskBuild.size)??1)),o>_u(i)&&(r=!0,i.unlockedDiskSteps=o);let s={...i.poolExponentBonuses??{}};for(let t=1;t<=10;t+=1){let n=Number(i.dataLakes?.[t]?.resetCount),a=e.achievements?.earned??{},o=`pool${String(t).padStart(2,`0`)}Reset`,c=a[`${o}II`]?2:+!!a[`${o}I`],l=Number(s[t]),u=Number.isFinite(l)?Math.min(2,Math.max(0,Math.floor(l))):0,d=Math.max(u,Number.isFinite(n)?Math.min(2,Math.max(0,Math.floor(n))):0,c);d>u&&(s[t]=d,r=!0)}r&&(i.poolExponentBonuses=s);let c={...e,intro:i};if(i.poolBuffers){let e={...i.poolBuffers},t=!1;for(let n of Object.keys(e)){let r=Number(n);if(!Number.isInteger(r)||r<1||r>Bu())continue;let i=e[r]??0,a=bd(c,r),o=Math.min(Math.max(i,0),a);o!==i&&(e[r]=o,t=!0)}t&&(r=!0,i.poolBuffers=e)}if(i.diskProvisionPasses){let t=i.disksBuiltTotal??{},n={...i.diskProvisionPasses},a={...i.poolBuffers??{}},o=!1,s=!1;for(let r of Object.keys(n)){let c=Number(r),l=n[r]??0;if(!(l>0)||(t[c]??0)<9)continue;let u=Vu(c);if(u){let t=bd({...e,intro:{...i,poolBuffers:a}},u),n=a[u]??0,r=Math.min(t,n+l*c);r!==n&&(a[u]=r,s=!0)}delete n[r],o=!0}o&&(r=!0,i.diskProvisionPasses=n),s&&(r=!0,i.poolBuffers=a)}if(i.dataLakes){let e={...i.dataLakes},t=!1;for(let n of Object.keys(e)){let r=e[n];if(!r)continue;let i=r.capacityLevel??0,a=Math.min(Math.max(Math.trunc(i)||0,0),3),o=Number(n);if(!(o>=1&&o<=10))continue;let s=$m(o),c=Math.max(0,Math.trunc(Number(r.resetCount))||0),l=ci[a]+c*ri,u=Math.max($p(Qp(a,c),l),Math.min(Math.max(Math.trunc(Number(r.depositedUnits))||0,0),l-1)),d=Math.max(Math.trunc(Number(r.depositedUnits))||0,0),f=Math.max(Number(r.fillBits)||0,0);if(d>u&&(f+=(d-u)*s,d=u),f>s){let e=Math.min(Math.floor(f/s+1e-9),u-d);d+=e,f=Math.min(s,f-e*s)}let p=r.lakeTransfer??null;if(p){let e=Number(p.target),t=Number(p.movedBits);p=ai.includes(e)&&Number.isFinite(t)?{target:e,movedBits:Math.min(Math.max(t,0),e*s)}:null}let m=JSON.stringify(p)===JSON.stringify(r.lakeTransfer??null);a===i&&d===(r.depositedUnits??0)&&f===(r.fillBits??0)&&m||(e[n]={...r,capacityLevel:a,depositedUnits:d,fillBits:f,lakeTransfer:p},t=!0)}t&&(r=!0,i.dataLakes=e)}if(!i.diskBuild&&!i.diskBuildQueued){let t={...e,intro:i},n=Rf(t),a=Vf(t,n),o=zf(t,n),s=v_(t,n);a>0&&a<o&&s>0&&(r=!0,i.diskBuildQueued=!0,i.diskBuildQueuedByReplay=Number.isFinite(s))}let l=Math.min(Math.max(i.dataStreamTapBonusPercent??0,0),100);if(l!==i.dataStreamTapBonusPercent&&(r=!0,i.dataStreamTapBonusPercent=l),i.poolTapBonusPercents){let e={...i.poolTapBonusPercents},t=!1;for(let n of Object.keys(e)){let r=e[n],i=Math.min(Math.max(r??0,0),100);i!==r&&(e[n]=i,t=!0)}t&&(r=!0,i.poolTapBonusPercents=e)}return r?{...e,intro:i}:e},Pd=(e,t)=>{if((e.intro?.disks?.[t]??0)<=0||e.intro?.diskBuild?.size===t)return!1;let n=Ip(e,t);return!n||Pn[n.id]>=uo(e)?!1:(e.purchaseLevelProgress?.[n.id]??0)===0},Fd=e=>Object.keys(e.intro?.disks??{}).map(Number).some(t=>Pd(e,t)),Id=(e,t)=>{if(!t||t>Qu(e))return 0;let n=$m(t),r=e.intro?.diskCache?.[n]??0;return Math.max(0,n-r)},Ld=e=>{if(!nf(e)||e.intro.diskBuild||Pf(e)||Lf(e))return!1;let t=Rf(e);if(Vf(e,t)>=zf(e,t))return!0;let n=Vu(t);return Ju(e,n)||qu(e,n)?!1:gd(e,n)>0&&yd(e,n)>=t},Rd=e=>{if(!(e.intro?.poolResetRebuildingCount>0))return e;let t=e;for(let e=1;e<=Bu();e+=1){let n=Jp(t,e);if(!n?.rebuilding)continue;let r=Uu(e);if(!t.intro.poolFlushRecovery?.[e]){let{intro:n}=t;t={...t,intro:{...n,poolFlushRecovery:{...n.poolFlushRecovery,[e]:Wu(n,r)}}}}let i=r.find(e=>(t.intro.disksBuiltTotal?.[e]??0)<9);if(!i){t=Um(e,!1)({...t,intro:{...t.intro,poolResetRebuildingCount:Math.max(0,(t.intro.poolResetRebuildingCount??1)-1),dataLakes:{...t.intro.dataLakes,[e]:{...n,rebuilding:!1}}}});continue}if(yd(t,e)<i)continue;let a=t.intro.disksBuiltTotal?.[i]??0,o=t.intro.disks?.[i]??0;a>0&&o<a||(t={...t,intro:{...t.intro,disksBuiltTotal:{...t.intro.disksBuiltTotal,[i]:a+1},poolFlushRecovery:Gu(t.intro.poolFlushRecovery,i,a)}})}return t},zd=e=>{let t=Bu(),{endBits:n}=Ur(t);return vd(e,t)>=n},Bd=e=>{let t=e.intro.capacity,n=t<(e.intro.foundryResetCaps?.capacity??0),r=t>=Jr&&!n?ef(e):e,i=r.intro.capacity*2,a=bu(r.intro)?i:r.intro.speedCapacity??r.intro.capacity;return Ef({...r,intro:{...r.intro,speedCapacity:a,capacity:i,...t<8192&&i>=8192?{bitsRemainder:0,byteCreditRemainder:0}:{},capacityUpgradeQueued:!1,capacityUpgradeProgress:0}})},Vd=e=>{let t=e.intro??{};return t.capacityUpgradeQueued||t.speedUpgradeQueued||!t.byteCreated?!1:!zd(e)},Hd=e=>xu(e),Ud=e=>{let t=e.intro??{};return t.capacityUpgradeQueued||t.speedUpgradeQueued||!t.byteCreated||bu(t)?!1:Hd(t)*2<=t.capacity},Wd=e=>Ud(e)?{...e,intro:{...e.intro,speedUpgradeQueued:!0,speedUpgradeProgress:0}}:e,Gd=e=>{if(!e.intro?.speedUpgradeQueued||!bu(e.intro))return e;let t=Math.max(0,Number(e.intro.speedUpgradeProgress)||0);return{...e,intro:{...e.intro,bits:Math.min(e.intro.capacity,e.intro.bits+t),speedUpgradeQueued:!1,speedUpgradeProgress:0}}},Kd=(e,t,n,r)=>{let i=Math.min(t.cost,t.progress+n),a={...e.intro,bits:e.intro.bits-r},o=t.cost-i<=Ua;if(t.kind===`speed`)return o?{...e,intro:{...a,speedCapacity:xu(a)*2,speedUpgradeQueued:!1,speedUpgradeProgress:0}}:{...e,intro:{...a,speedUpgradeProgress:i}};let s={...e,intro:{...a,capacityUpgradeProgress:i}};return o?Bd(s):s},qd=(e,t,n)=>{let r=Math.max(0,Math.min(e.intro.bits,t.rate*n,t.cost-t.progress));return Kd(e,t,r,r)},Jd=e=>t=>t.intro?.speedUpgradeQueued?bu(t.intro)?Gd(t):qd(t,Fu(t.intro),e):t,Yd=e=>Xd(e),Xd=e=>Vd(e)?{...e,intro:{...e.intro,capacityUpgradeQueued:!0,capacityUpgradeProgress:0}}:e,Zd=e=>t=>t.intro?.capacityUpgradeQueued?zd(t)?Qd(t):qd(t,Fu(t.intro),e):t,Qd=e=>e.intro?.capacityUpgradeQueued??!1?{...e,intro:{...e.intro,bits:Math.min(e.intro.capacity,e.intro.bits+(e.intro.capacityUpgradeProgress??0)),capacityUpgradeQueued:!1,capacityUpgradeProgress:0}}:e,$d=[`computeCoresMergeRemainingSeconds`,`computeNodesMergeRemainingSeconds`,`computeClustersMergeRemainingSeconds`,`computeNetworksMergeRemainingSeconds`,`computeGridsMergeRemainingSeconds`,`computeFabricsMergeRemainingSeconds`,`computeCloudsMergeRemainingSeconds`,`computeDatacentersMergeRemainingSeconds`,`computeSupercomputersMergeRemainingSeconds`],ef=e=>{let t=e.intro??{},n=!1,r={...t};for(let e of ei)(r[e]??0)!==0&&(r[e]=0,n=!0);for(let e of $d)(r[e]??0)!==0&&(r[e]=0,n=!0);Object.keys(r.computeChargeSeconds??{}).length>0&&(r.computeChargeSeconds={},n=!0);let i=(r.computeBoostType??null)!==null||(r.computeBoostStacks??0)!==0||(r.computeBoostRemainingSeconds??0)!==0||r.computeBoostTierIndex!=null;return(Object.keys(r.computeBoosts??{}).length>0||i)&&(r.computeBoosts={},delete r.computeBoostType,delete r.computeBoostTierIndex,delete r.computeBoostStacks,delete r.computeBoostRemainingSeconds,n=!0),n?{...e,intro:r}:e},tf=e=>(e.intro?.capacity??0)>=Kr,nf=e=>tf(e)&&(!rr.enabled||Fc(e,`kibiNotKilo`)||Oc(e,Rr.kibiNotKilo.condition)),rf=[`B`,...q.map(e=>e.symbol)],af=1e3,of=[`b`,...rf.slice(1).map(e=>e.replace(/B$/,`b`))],sf=e=>{let t=1,n=0;for(;e/t>=af&&n<of.length-1;)t*=af,n+=1;return{symbol:of[n],divisor:t}},cf=e=>{let t=8,n=0;for(;e/t>=af&&n<rf.length-1;)t*=af,n+=1;return{symbol:rf[n],divisor:t}},lf=[`B`,...q.map(e=>e.symbol.replace(/B$/,`iB`))],uf=(e,t)=>{if(!t)return null;let n=8,r=0;for(;e/n>=1024&&r<lf.length-1;)n*=Br,r+=1;return{symbol:lf[r],divisor:n}},df=(e,t)=>Math.floor(e*10**t)/10**t,ff=e=>{let t=Math.floor(e);return`${X(t)} bit${t===1?``:`s`}`},pf=3,mf=5,hf=e=>e>=4?mf:4,gf=e=>{let t=e>=1?Math.floor(Math.log10(e))+1:1;return Math.min(pf,Math.max(0,hf(t)-t))},_f=(e,t)=>{if(t){let n=e/t.divisor,r=df(n,gf(n));return r>0&&r<1?ff(e):`${X(r)} ${t.symbol}`}return ff(e)},vf=Array.from({length:4},(e,t)=>new Intl.NumberFormat(`en-US`,{minimumFractionDigits:t,maximumFractionDigits:t})),yf=(e,t)=>{if(!t)return ff(e);let n=e/t.divisor,r=gf(n),i=df(n,r);return i>0&&i<1?ff(e):i===0?`${X(i)} ${t.symbol}`:`${vf[r].format(i)} ${t.symbol}`},bf=e=>{if(!(e>0))return`0`;let t=Math.min(1,10**(Math.floor(Math.log10(e))-2));return Number((Math.floor(e/t+1e-9)*t).toPrecision(12)).toLocaleString(`en-US`,{maximumFractionDigits:2})},xf=e=>e.replace(/^[\d,]*\.?\d+/,e=>bf(Number(e.replace(/,/g,``)))),Sf=e=>_f(e,uf(e,!0)),Cf=e=>_f(e,cf(e)),wf=e=>xo(q[0],e.purchaseLevels?.[q[0].id]??1)*8,Tf=e=>{let t=wf(e);return e.intro.bits<t?e:gu(q[0].id,1)({...e,intro:{...e.intro,bits:e.intro.bits-t}})},Ef=e=>{if(!tf(e)||!rr.enabled||Fc(e,`kibiNotKilo`))return e;let t=e.achievements??{counters:{pings:0}};return{...e,achievements:{...t,earned:{...t.earned,[yr]:!0}}}},Df=e=>{if(e.intro?.mainGameUnlocked||!nf(e))return e;let{disksBuiltTotal:t,disks:n}=e.intro;return[t,n].some(e=>Object.values(e??{}).some(e=>e>0))?{...e,intro:{...e.intro,mainGameUnlocked:!0}}:e},Of=e=>t=>{let n=t.intro;if(!n.byteCreated||e<=0)return t;let{bits:r,capacity:i}=n,a=i>=8192?8:1,o=a===1?`bitsRemainder`:`byteCreditRemainder`,s=n[o]??0;if(r>=i)return s===0?t:{...t,intro:{...n,[o]:0}};let c=ku(n);if(!(c>0))return t;let l=ed(n),u=Math.min(i,r+s),d=i-u,f=Va(u,i,c,e,l);if(f>=d&&(s+d)%a>1e-9){let t=d>0?Ba(u,i,i,c,l):0;f+=Math.max(0,e-t)*c/l}let p=s+f,m=Math.floor((p+Ua)/a)*a,h=Math.min(i,r+m),g=h<i?Math.max(0,p-m):0;return h===r&&g===s?t:{...t,intro:{...n,bits:h,[o]:g}}},kf=e=>{let t=q[0].id,n=e.purchaseLevelProgress?.[t]??0,r=So(yo(e),n,2**53-1),i=wf(e),a=i>0?Math.floor(e.intro.bits/i):r,o=Math.min(r,a);if(o>0){let n=o*i;return gu(t,o)({...e,intro:{...e.intro,bits:e.intro.bits-n}})}return e},Af=e=>qr*10**(Math.max(1,Number.isFinite(e)?Math.floor(e):1)-1),jf=e=>Xu(e)*ti.length,Mf=e=>Math.min(jf(e),_u(e.intro)),Nf=e=>Af(_u(e.intro)),Pf=e=>{let t=Rf(e);return t<Nf(e)&&!Ju(e,Vu(t))},Ff=e=>e.intro?.diskBuild||!Lf(e)?!1:_u(e.intro)<jf(e),If=e=>{if(!Ff(e))return e;let t=_u(e.intro)+1,n=r1(e);return{...n,intro:{...n.intro,unlockedDiskSteps:t}}},Lf=e=>((e.intro?.disksBuiltTotal??{})[Af(Mf(e))]??0)>=9,Rf=e=>{let t=e.intro?.disksBuiltTotal??{},n=Mf(e),r=1,i=Af(r);for(;r<n&&(t[i]??0)>=9;)r+=1,i=Af(r);return i},zf=(e,t)=>Math.min(10,(e.intro?.disksBuiltTotal?.[t]??0)+1),Bf=(e,t)=>t*zf(e,t),Vf=(e,t)=>e.intro?.diskProvisionPasses?.[t]??0,Q=Cf,Hf=e=>({symbol:rf[e]??rf[rf.length-1],divisor:8*af**e}),Uf=(e,t)=>_f(e,Hf(t)),Wf=Symbol(`foundry buffer observation`),Gf=e=>{if(!(Wf in e))return e;let{[Wf]:t,...n}=e;return n},Kf=(e,t)=>t?{bits:xd(e,t),capacity:yd(e,t)}:{bits:e.intro.bits,capacity:e.intro.capacity},qf=(e,t,n,r,i)=>{let a={},o=nf(i)?Qu(i):0;for(let s=0;s<=o;s+=1){let o=Kf(e,s),c=Kf(i,s),{bits:l,capacity:u}=c,d=u-l;if(o.capacity!==u||!(d>0))continue;let f=s?Kf(r,s).bits-Kf(n,s).bits:t.intro.bits-o.bits,p=o.bits-l+f;if(!(f>0&&p>0)||!(Math.abs(l-o.bits)<=Math.max(1,u*2**-52))&&d>Math.min(f,p))continue;let m=s?Hf(s):uf(u,i.intro.byteCreated);d<=(m?m.divisor/10**gf(u/m.divisor*(1-2**-52)):1)&&(a[s]=c)}return Object.keys(a).length===0?Gf(i):{...i,[Wf]:a}},Jf=(e,t=0)=>{let n=e[Wf]?.[t];if(!n)return!1;let{bits:r,capacity:i}=Kf(e,t);return r===n.bits&&i===n.capacity},Yf=(e,t)=>{let n=Hf(t);return e>0&&e<n.divisor?cf(e):n},Xf=(e,t)=>_f(e,Yf(e,t)),Zf=(e,t)=>yf(e,Yf(e,t)),Qf=e=>_f(e,sf(e)),$f=e=>{let t=e.intro?.disksBuiltTotal??{},n=e.intro?.disks??{},r=Rf(e),i=[];for(let t=1;t<=Qu(e);t+=1)i.push($m(t));return[...new Set([...Object.keys(t).map(Number),...Object.keys(n).map(Number),r,...i])].filter(e=>(t[e]??0)>0||(n[e]??0)>0||e===r||i.includes(e)).sort((e,t)=>e-t)},ep=e=>Ld(e)&&!Fd(e),tp=e=>!ep(e)||e.intro.diskBuildQueued?e:{...e,intro:{...e.intro,diskBuildQueued:!0,diskBuildQueuedByReplay:!1}},np=e=>!nf(e)||e.intro?.diskBuildQueued||Pf(e)||e.intro.diskBuild||Lf(e)?e:{...e,intro:{...e.intro,diskBuildQueued:!0,diskBuildQueuedByReplay:!1}},rp=e=>e.intro?.diskBuildQueued??!1?{...e,intro:{...e.intro,diskBuildQueued:!1,diskBuildQueuedByReplay:!1}}:e,ip=(e=0)=>t=>{if(!(t.intro?.diskBuildQueued??!1)||!ep(t))return t;let n=Rf(t),r=Vu(n),i=Vf(t,n),a=zf(t,n),o=!!t.intro?.diskBuildQueuedByReplay,s=o?v_(t,n):1/0;if(s<=0)return{...t,intro:{...t.intro,diskBuildQueued:!1,diskBuildQueuedByReplay:!1}};let c=i>=a,l=xd(t,r),u=Math.max(0,l-Id(t,r)),d=gd(t,r)*Ed(t,r),f=Math.max(0,Math.min(a-i,s)),p=c?0:Math.min(Math.max(0,e)*d,u,f*n);if(!c&&!(p>0))return t;let m=i+p/n,h={...t.intro.poolBuffers,[r]:l-p};if(c||m>=a-1e-9){let{[n]:e,...r}=t.intro.diskProvisionPasses??{};return{...t,intro:{...t.intro,poolBuffers:c?t.intro.poolBuffers:h,diskProvisionPasses:r,disksBuiltTotal:{...t.intro.disksBuiltTotal,[n]:(t.intro.disksBuiltTotal?.[n]??0)+1},diskBuildQueued:!1,diskBuildQueuedByReplay:!1}}}let g=o&&Number.isFinite(s)&&m-i>=s-1e-9;return{...t,intro:{...t.intro,poolBuffers:h,diskProvisionPasses:{...t.intro.diskProvisionPasses,[n]:m},...g?{diskBuildQueued:!1,diskBuildQueuedByReplay:!1}:null}}},ap=200,op=(e=0)=>t=>{if(!t.intro?.byteCreated)return t;if(!Pf(t))return t.intro.lowerRebuild?{...t,intro:{...t.intro,lowerRebuild:null}}:t;let n=t.intro,r=Math.max(0,e),i=!1;for(let e=0;e<ap;e+=1){let e={...t,intro:n};if(!Pf(e))break;let a=Rf(e),o=Vu(a);if(Ju(e,o)||qu(e,o)||yd(e,o)<a||n.diskBuild)break;let s=n.disksBuiltTotal?.[a]??0,c=n.disks?.[a]??0;if(s>=9&&c>=s)break;let l=gd(e,o)*Ed(e,o);if(!(l>0)||!Number.isFinite(l))break;let u=n.lowerRebuild?.size===a?n.lowerRebuild.progress:0,d=n.poolBuffers?.[o]??0,f=Math.max(0,d-Id(e,o)),p=Math.min(r*l,f,Math.max(0,1-u)*a);if(!(p>0))break;let m=u+p/a,h={...n.poolBuffers,[o]:d-p};if(r=Math.max(0,r-p/l),m<1-1e-9){n={...n,poolBuffers:h,lowerRebuild:{size:a,progress:m}},i=!0;break}n={...n,poolBuffers:h,disks:{...n.disks,[a]:c+1},disksBuiltTotal:{...n.disksBuiltTotal,[a]:Math.max(s,c+1)},lowerRebuild:null},i=!0}return i?{...t,intro:n}:t},sp=e=>t=>{let n=t.intro.diskBuild;if(!n)return t;let r=n.remainingSeconds-e;return r>1e-9?{...t,intro:{...t.intro,diskBuild:{...n,remainingSeconds:r}}}:{...t,intro:{...t.intro,diskBuild:null,disksBuiltTotal:{...t.intro.disksBuiltTotal,[n.size]:(t.intro.disksBuiltTotal?.[n.size]??0)+1}}}},cp=e=>{let t=Wp(e);return t?Af(t+1):e*10},lp=e=>{let t=Vu(e);return!!t&&Vu(cp(e))===t},up=(e,t)=>e.intro?.diskWriteCache?.[t]??null,dp=e=>e?Number.isFinite(e.collectedBits)?Math.max(0,e.collectedBits):Math.max(0,e.segmentsCollected??0)*(e.sourceSize??0):0,fp=e=>e?Array.isArray(e.transfers)?e.transfers:e.transferSize?[{size:e.transferSize,remainingSeconds:e.segmentRemainingSeconds??0,totalSeconds:e.segmentTotalSeconds??0}]:[]:[],pp=e=>e.totalSeconds>0?e.size*(1-e.remainingSeconds/e.totalSeconds):0,mp=e=>{if(!e||e.segmentsCollected>=10)return 0;let t=e.sourceSize??0;if(!(t>0))return 0;let n=Math.max(0,dp(e)-(e.segmentsCollected??0)*t),r=fp(e).reduce((e,t)=>e+pp(t),0);return Math.min(1,Math.max(0,(n+r)/t))},hp=e=>!e||e.segmentsCollected<10||e.flushTotalSeconds<=0?0:1-e.flushRemainingSeconds/e.flushTotalSeconds,gp=(e,t)=>{let n=up(e,t);if(!n||n.segmentsCollected>=10)return!1;let r=fp(n);return r.length>0&&r.every(t=>Lp(e,t.size))},_p=e=>{let t=Wp(e);if(!t||t<=1)return null;let n=Af(t-1),r=Vu(e);return r&&Vu(n)===r?n:null},vp=(e,t)=>!_p(t)||e.intro.diskBuild?.size===t||e.intro.diskWriteCache?.[t]?!1:(e.intro.disksBuiltTotal?.[t]??0)>(e.intro.disks?.[t]??0),yp=(e,t,n=!1)=>({sourceSize:_p(t),segmentsCollected:0,collectedBits:0,transfers:[],flushRemainingSeconds:0,flushTotalSeconds:0,expedite:n}),bp=(e,t)=>{if(!_p(t)||e.intro?.diskBuild?.size===t||(e.intro?.disksBuiltTotal?.[t]??0)<=(e.intro?.disks?.[t]??0))return!1;let n=up(e,t);return!n||!n.expedite&&n.segmentsCollected<10},xp=(e,t)=>!!up(e,t)?.expedite,Sp=e=>t=>{if(!bp(t,e))return t;let n=up(t,e);return{...t,intro:{...t.intro,diskWriteCache:{...t.intro.diskWriteCache??{},[e]:n?{...n,expedite:!0}:yp(t,e,!0)}}}},Cp=(e,t)=>{let n=e[t]??0;if(n<=1){let{[t]:n,...r}=e;return r}return{...e,[t]:n-1}},wp=(e,t)=>{let n=gd(e,Vu(t))*5;return t/Math.max(n,Number.MIN_VALUE)},Tp=(e,t,n,r)=>{let i=Vu(t),a={};for(let[n,r]of Object.entries(e.intro.diskWriteCache??{}))if(Number(n)!==t)for(let e of fp(r))a[e.size]=(a[e.size]??0)+1;for(let e of r)a[e.size]=(a[e.size]??0)+1;let o=[],s=n,c=Uu(i).filter(e=>e<t).sort((e,t)=>t-e);for(let t of c){if(e.intro.diskBuild?.size===t||Lp(e,t))continue;let n=(e.intro.disks?.[t]??0)-(a[t]??0);for(;n>0&&t<=s*(1+1e-9);)o.push(t),s-=t,--n}return o},Ep=1-1e-9,Dp=(e,t)=>e.length===t.length&&e.every((e,n)=>e.size===t[n].size&&e.remainingSeconds===t[n].remainingSeconds),Op=e=>t=>{let n=t.intro,r=n.disks??{},i=n.poolFlushRecovery,a={...n.diskWriteCache??{}},o=!1,s=null;for(let e of Object.keys(a).map(Number)){let i=a[e];if(!i)continue;let c=Vu(i.sourceSize);if(c===Vu(e)||(i.segmentsCollected??0)>=10)continue;let l=Math.max(0,i.segmentsCollected??0),u=r[i.sourceSize]??0,d=Math.max(0,(n.disksBuiltTotal?.[i.sourceSize]??0)-u),f=Math.min(d,l);f>0&&(r={...r,[i.sourceSize]:u+f});let p=(l-f)*i.sourceSize;p>0&&c&&(s??={...n.poolBuffers??{}},s[c]=Math.min((s[c]??0)+p,bd(t,c)));let{[e]:m,...h}=a;a=h,o=!0}let c={...t,intro:{...n}};Object.defineProperties(c.intro,{disks:{get:()=>r,enumerable:!0},diskWriteCache:{get:()=>a,enumerable:!0},poolBuffers:{get:()=>s??n.poolBuffers,enumerable:!0}});let l=Object.keys(n.disksBuiltTotal??{}).map(Number).sort((e,t)=>e-t);for(let e of l){let t=c;vp(t,e)&&(a[e]=yp(t,e),o=!0)}let u=Object.keys(a).map(Number).sort((e,t)=>+!!a[t]?.expedite-!!a[e]?.expedite||e-t);for(let l of u){let u=a[l];if(!u)continue;let d=Vu(l),f=Ed(t,d),p=(n.disksBuiltTotal?.[l]??0)>(r[l]??0);if((u.segmentsCollected??0)>=10){if(!p)continue;let t=u.flushRemainingSeconds-e*f;if(t>1e-9){t!==u.flushRemainingSeconds&&(a[l]={...u,flushRemainingSeconds:t},o=!0);continue}r={...r,[l]:(r[l]??0)+1},i=Gu(i,l,r[l]);let{[l]:n,...s}=a;a=s,o=!0;continue}if(!p)continue;let m=u.sourceSize??_p(l);if(!(m>0))continue;let h=fp(u),g=dp(u),_=[];for(let t of h){if(Lp(c,t.size)){_.push(t);continue}let n=t.remainingSeconds-e*f;n>1e-9?_.push({...t,remainingSeconds:n}):(r[t.size]??0)>0&&(r=Cp(r,t.size),g+=t.size)}if(d){let e=(s??n.poolBuffers??{})[d]??0,t=Math.max(0,e-Id(c,d)),r=Math.max(0,l-g);_.length>0&&t>=r&&(_=[]);let i=_.reduce((e,t)=>e+t.size,0),a=Math.min(t,Math.max(0,r-i));a>0&&(s??={...n.poolBuffers??{}},s[d]=e-a,g+=a)}if(u.expedite&&g<l*Ep){let e=_.reduce((e,t)=>e+t.size,0);for(let n of Tp(c,l,l-g-e,_)){let e=wp(t,n);_.push({size:n,remainingSeconds:e,totalSeconds:e})}}let{transferSize:v,segmentRemainingSeconds:y,segmentTotalSeconds:b,...x}=u,S={...x,sourceSize:m,transfers:_};if(g>=l*Ep){r={...r,[l]:(r[l]??0)+1},i=Gu(i,l,r[l]);let{[l]:e,...t}=a;a=t,o=!0}else S.collectedBits=g,S.segmentsCollected=Math.min(9,Math.floor(g/m+1e-9)),S.collectedBits===u.collectedBits&&S.segmentsCollected===u.segmentsCollected&&Array.isArray(u.transfers)&&Dp(S.transfers,u.transfers)&&S.flushRemainingSeconds===u.flushRemainingSeconds&&S.sourceSize===u.sourceSize||(a[l]=S,o=!0)}return o?{...t,intro:{...n,disks:r,diskWriteCache:a,poolFlushRecovery:i,...s?{poolBuffers:s}:null}}:t},kp=(e,t)=>e.intro?.diskReadCacheFlush?.[t]??null,Ap=(e,t)=>{let n=t/8,r=gd(e,Vu(t))*2;return n/Math.max(r,Number.MIN_VALUE)},jp=e=>!e||e.totalSeconds<=0?0:1-e.remainingSeconds/e.totalSeconds,Mp=(e,t)=>kp(e,t)?Lp(e,t):!1,Np=e=>Kp(e)===ti[0],Pp=(e=0)=>t=>{let n=t.intro?.disksBuiltTotal??{},r=t.intro.diskBuild?.size,i={...t.intro.poolBuffers??{}},a=e=>i[e]??0,o={...t.intro.disks??{}},s={...t.intro.diskCache??{}},c={...t.intro.diskReadCacheFlush??{}},l=t.intro.poolFlushRecovery,u=!1,d=Qu(t),f=e=>{if(!Np(e))return!1;let t=Vu(e);return!!t&&t<=d};for(let e in s){let n=Number(e);if(f(n))continue;let r=Vu(n);r&&(i[r]=Math.min(a(r)+s[n],bd(t,r))),delete s[n],u=!0}for(let e in c){let t=Number(e);f(t)||(delete c[t],u=!0)}let p=[];for(let e=1;e<=d;e+=1)p.push($m(e));let m=p.filter(e=>e!==r).sort((e,t)=>e-t);for(let e in c){let t=Number(e);(t===r||(n[t]??0)<=(o[t]??0))&&(delete c[t],u=!0)}for(let n of m){if(c[n])continue;let r=Vu(n),o=s[n]??0,l=a(r);if(o<n&&l>0&&e>0){let a=e*gd(t,r)*5*Ed(t,r),c=Math.min(n-o,l,a);if(c>0){i[r]=l-c;let e=o+c;s[n]=n-e<=n*1e-9?n:e,u=!0}}}for(let e of m){if(c[e]||up(t,e))continue;let r=(n[e]??0)>(o[e]??0),i=s[e]??0;if(!r||i<e||Lp(t,e))continue;let a=Ap(t,e);c[e]={remainingSeconds:a,totalSeconds:a},u=!0}let h=[];for(let e in c)h.push(Number(e));h.sort((e,t)=>e-t);let g={...t,intro:{...t.intro}};Object.defineProperties(g.intro,{poolBuffers:{get:()=>i,enumerable:!0},disks:{get:()=>o,enumerable:!0},diskCache:{get:()=>s,enumerable:!0},diskReadCacheFlush:{get:()=>c,enumerable:!0}});for(let r of h){let i=c[r];if(!i||Lp(g,r))continue;let a=i.remainingSeconds-e*Ed(t,Vu(r));if(a>1e-9){a!==i.remainingSeconds&&(c[r]={...i,remainingSeconds:a},u=!0);continue}let d=(n[r]??0)>(o[r]??0),f=s[r]??0;d&&f>=r&&(s[r]=f-r,o[r]=(o[r]??0)+1,l=Gu(l,r,o[r])),delete c[r],u=!0}return u?{...t,intro:{...t.intro,poolBuffers:i,disks:o,diskCache:s,diskReadCacheFlush:c,poolFlushRecovery:l}}:t},Fp=e=>{let t=Kp(e);return t?ti.indexOf(t)+1:null},Ip=(e,t)=>{let n=Gp(t),r=Fp(t);if(!n||!r)return;let i=q[n-1];if(i)return(e.purchaseLevels?.[i.id]??1)===r?i:void 0},Lp=(e,t)=>Ip(e,t)!==void 0,Rp=(e,t)=>{let n=Gp(t),r=Fp(t);if(!n||!r)return!1;let i=q[n-1];return i?(e.purchaseLevels?.[i.id]??1)>r:!1},zp=(e,t)=>Ip(e,t)?.name??null,Bp=e=>t=>{if(!Pd(t,e))return t;let n=Ip(t,e),r=t.intro.disks[e],{[e]:i,...a}=t.intro.disks,o=r>1?{...t.intro.disks,[e]:r-1}:a;return gu(n.id,yo(t))({...t,intro:{...t.intro,disks:o}})},Vp=e=>{let t=Object.keys(e.intro.disks??{}).map(Number).filter(t=>Pd(e,t)).sort((e,t)=>e-t)[0];return t===void 0?e:Bp(t)(e)},Hp=(e,t)=>{if(e<1||e>10)return null;let n=ti[t-1];return n===void 0?null:Af(Qm(e,n))},Up=e=>{let t=e,n=!1;for(let e of q){if(Pn[e.id]>=uo(t))continue;let r=t.purchaseLevels?.[e.id]??1;if(r!==1)continue;let i=Hp(Pn[e.id]+1,1);if(i===null||Pd(t,i)||t.intro.diskBuild?.size===i)continue;let a=t.intro.diskCache?.[i]??0,o=xo(e,r);if(!(o>0)||a<o)continue;let s=t.purchaseLevelProgress?.[e.id]??0,c=yo(t)-s,l=Math.min(c,Math.floor(a/o));if(l<=0)continue;let u=l*o,{[i]:d,...f}=t.intro.diskReadCacheFlush??{};t=gu(e.id,l)({...t,intro:{...t.intro,diskCache:{...t.intro.diskCache,[i]:a-u},diskReadCacheFlush:f}}),n=!0}return n?t:e},Wp=e=>{if(!(e>0)||!Number.isFinite(e))return null;let t=e/qr;if(t<1)return null;let n=Math.round(Math.log10(t))+1;return n<1||Af(n)!==e?null:n},Gp=e=>{let t=Wp(e);return!t||t>si?null:Math.floor((t-1)/ti.length)+1},Kp=e=>{let t=Wp(e);return!t||t>si?null:ti[(t-1)%ti.length]},qp=e=>oi[e-1]??null,Jp=(e,t)=>t<1||t>10?null:e.intro?.dataLakes?.[t]??is(),Yp=(e,t)=>Jp(e,t)?.capacityLevel??0,Xp=(e,t)=>Yp(e,t)>=3,Zp=(e,t)=>ci[Math.min(Yp(e,t),3)]+Math.max(0,Jp(e,t)?.resetCount??0)*ri,Qp=(e,t)=>{let n={};ti.forEach((t,r)=>{n[t]=r<e?ni[r]:0});let r=e>=3?Math.max(0,Math.trunc(Number(t))||0):0;return ii.forEach((e,t)=>{let i=Math.floor(r/(e/ri));n[e]=t===ii.length-1?i:Math.min(9,i)}),n},$p=(e,t)=>Math.min(t-1,ai.reduce((t,n)=>t+n*(e[n]??0),0)),em=e=>{let t=Math.max(0,Math.trunc(e)||0);return Object.fromEntries(ai.map((e,n)=>{let r=Math.floor(t/e);return[e,n===ai.length-1?r:r%10]}))},tm=(e,t)=>Qp(Yp(e,t),Jp(e,t)?.resetCount??0),nm=(e,t)=>$p(tm(e,t),Zp(e,t)),rm=(e,t)=>Math.min(Zp(e,t),nm(e,t)+1),im=(e,t)=>em(Jp(e,t)?.depositedUnits??0),am=(e,t)=>Jp(e,t)?.fillBits??0,om=(e,t)=>{let n=$m(t);return n>0&&am(e,t)>=n},sm=(e,t)=>{let n=$m(t);return n>0?Math.min(1,Math.max(0,am(e,t)/n)):0},cm=(e,t)=>Jp(e,t)?.lakeTransfer??null,lm=(e,t)=>{let n=cm(e,t);if(!n)return 0;let r=n.target*$m(t);return r>0?Math.min(1,Math.max(0,n.movedBits/r)):0},um=(e,t)=>(Jp(e,t)?.depositedUnits??0)+ +!!om(e,t),dm=(e,t)=>{let n=Jp(e,t),r=$m(t);return!n||!(r>0)?0:(n.depositedUnits??0)+(n.fillBits??0)/r+(n.lakeTransfer?.target??0)},fm=(e,t)=>{let n=Tm(t)(e);if(!(n>0)||!Number.isFinite(n))return 100;let r=dm(e,t);return r>=n*(1-1e-9)&&Im(e,t,n)!==null?100:Math.max(0,Math.min(99,Math.floor(r/n*100)))},pm=(e,t)=>Tm(t)(e)<=rm(e,t),mm=(e,t)=>!om(e,t),hm=(e,t)=>{let n=Jp(e,t);if(!n||n.lakeTransfer||!om(e,t))return null;let r=tm(e,t),i=n.depositedUnits??0;if(i+1>=Zp(e,t))return null;let a=em(i);for(let e=ai.length-1;e>=0;--e){let t=ai[e];if(!((r[t]??0)<=(a[t]??0))&&i%t===t-1)return t}return null},gm=(e,t,n)=>gd(e,t)*Ed(e,t)*(n===1?2:5),_m=(e,t)=>{let n=am(e,t);return n>0&&n<$m(t)},vm=(e,t)=>{let n=yd(e,t);return n>0&&xd(e,t)>=n},ym=(e,t)=>!!Jp(e,t)?.acquiring,bm=(e,t)=>_m(e,t)?!0:ym(e,t)?ih(e,t)&&!ah(e,t,!0)&&xd(e,t)>Id(e,t):vm(e,t),xm=e=>Cr.slice(0,Cc(e.intro)).reduce((e,t)=>e+(t.lakeSpeed??0),0),Sm=(e,t)=>Math.round((.1+.1*Math.max(0,Jp(e,t)?.resetCount??0)+xm(e))*1e6)/1e6,Cm=(e,t)=>(e.intro?.disksBuiltTotal?.[$m(t)]??0)>0,wm=(e,t)=>(Jp(e,t)?.boostersUnlocked??!1)||Cm(e,t),Tm=e=>t=>{let n=Jp(t,e);return n?(n.purchased??0)+1:0},Em=(e,t)=>{let n=Yr[t-1];return!!n&&(e.intro?.[n.autoFlagField]??!1)},Dm=(e,t)=>Em(e,t)?18:10,Om=(e,t)=>Dm(e,ei.indexOf(t)+1),km=(e,t)=>{let n=ei[t-1];return n?Math.max(0,Dm(e,t)-(e.intro?.[n]??0)):0},Am=(e,t)=>{if(!Em(e,t))return 0;let n=Yr[t-1];if((e.intro?.[n.timerField]??0)>0)return 8;let r=ei[t-1],i=e.intro?.[r]??0;return Math.min(8,Math.max(0,i-10)+Nm(e,t-1))},jm=(e,t)=>{let n=e.intro?.computeChargeSeconds?.[t];return Number.isFinite(n)&&n>=0?n:null},Mm=(e,t)=>jm(e,t)!==null,Nm=(e,t)=>{let n=jm(e,t);return n===null?0:Math.floor(+n+Ua)},Pm=()=>e=>e,Fm=e=>t=>{let n=t.intro?.computeChargeSeconds,r=n?Object.keys(n):[];if(r.length===0)return t;let i={...n},a={...t.intro};for(let n of r){let r=Number(n),o=Yr[r],s=jm(t,r),c=o?a[o.inputField]??0:0;if(!o||s===null||c<8||(a[o.outputField]??0)>=Om({...t,intro:a},o.outputField)){delete i[n];continue}let l=s+e;if(Math.max(0,c-10)+Math.floor(+l+1e-9)<8){i[n]=l;continue}delete i[n];let u=a[o.outputField]??0,d=Om({...t,intro:a},o.outputField);u>=d||(a={...a,[o.inputField]:c-8,[o.outputField]:Math.max(u,Math.min(u+1,d))})}return{...t,intro:{...a,computeChargeSeconds:i}}},Im=(e,t,n)=>{let r=Jp(e,t);if(!r||!(n>0))return null;let i=im(e,t),a=ai.map(e=>i[e]??0);om(e,t)&&(a[0]+=1);let o=(e,t)=>{if(t===0)return!0;if(e===a.length-1)return t<=a[e];for(let n=t%10;n<=Math.min(a[e],t);n+=10)if(o(e+1,(t-n)/10))return!0;return!1};if((tm(e,t)[1e3]??0)>0){let i=(r.depositedUnits??0)%ri,a=i+ +!!om(e,t),s=n%ri,c=Math.min(a,n);for(let e=c-(c-s+ri)%ri;e>=s;e-=ri){let t=(n-e)/ri;if(o(ti.length,t)){let t=Math.max(0,e-i);return{depositedUnits:n-t,bufferUnits:t}}}return null}for(let e=n%10;e<=Math.min(a[0],n);e+=10)if(o(1,(n-e)/10)){let t=Math.max(0,e-(i[1]??0));return{depositedUnits:n-t,bufferUnits:t}}return null},Lm=(e,t)=>wm(e,t)&&km(e,t)>0&&Im(e,t,Tm(t)(e))!==null,Rm=(e,t)=>km(e,t)<=0,zm=(e,t=1)=>n=>{let r=Jp(n,e);if(!r||!wm(n,e))return n;let i=ei[e-1];if(!i)return n;let a=km(n,e);if(a<=0)return n;let o=r,s=0,c=n,l=Math.min(t,a);for(;s<l;){let t=(o.purchased??0)+1,n=Im(c,e,t);if(n===null)break;o={...o,depositedUnits:(o.depositedUnits??0)-n.depositedUnits,fillBits:n.bufferUnits>0?0:o.fillBits??0,acquiring:!1,purchased:(o.purchased??0)+1},c={...c,intro:{...c.intro,dataLakes:{...c.intro.dataLakes,[e]:o}}},s+=1}if(s<=0)return n;let u=Zm(n.intro,e,i,s),d=o;return{...n,intro:{...n.intro,...u,dataLakes:{...n.intro.dataLakes,[e]:d}}}},Bm=(e,t)=>{let n=Tm(t)(e);if(Im(e,t,n)!==null)return 0;let r=$m(t);return Math.max(r,(n-dm(e,t))*r)},Vm=(e,t)=>{if(Hu(e,t)||!Cm(e,t))return!1;let n=$m(t);return Bm(e,t)<=n*1e-9||Tm(t)(e)>rm(e,t)||!mm(e,t)?!1:xd(e,t)>0&&bm(e,t)},Hm=e=>t=>{if(!Vm(t,e))return t;let n=Bm(t,e),r=xd(t,e),i=$m(e)-am(t,e),a=ym(t,e)&&!_m(t,e)?Math.max(0,r-Id(t,e)):r,o=Math.min(n,a,i);if(!(o>0))return t;let{unconsumedBits:s,...c}=eh(t,t.intro.dataLakes,e,o),l=o-s;return{...t,intro:{...t.intro,poolBuffers:{...t.intro.poolBuffers,[e]:r-l},dataLakes:{...t.intro.dataLakes,[e]:c}}}},Um=(e,t)=>n=>{let r=Jp(n,e);return r?{...n,intro:{...n.intro,dataLakes:{...n.intro.dataLakes,[e]:{...r,autoConvertActive:t}}}}:n},Wm=(e,t)=>Jp(e,t)?.autoConvertActive??!1,Gm=(e,t)=>!!Jp(e,t)?.boosterAuto||Hu(e,t),Km=(e,t)=>{let n=Jp(e,t);return!n||(n.autoConvertActive??!1)||n.boosterAuto||!wm(e,t)||!Cm(e,t)?!1:km(e,t)>0},qm=(e,t)=>{let n=Jp(e,t);return!n||n.rebuilding||!Hu(e,t)?!1:!n.lakeTransfer&&um(e,t)>=Zp(e,t)&&Tm(t)(e)>Zp(e,t)},Jm=e=>t=>{if(!qm(t,e))return t;let n=Jp(t,e),r=Uu(e),i=e=>Object.fromEntries(Object.entries(e??{}).filter(([e])=>!r.includes(Number(e)))),a=(n.resetCount??0)+1,o=Math.min(2,Math.max(0,Number(t.intro.poolExponentBonuses?.[e])||0)),s=Math.min(2,Math.max(o+1,a)),c=Vu(t.intro.diskBuild?.size)===e,l=Object.fromEntries(Object.entries(t.intro.diskWriteCache??{}).filter(([e,t])=>!r.includes(Number(e))&&!r.includes(Number(t?.sourceSize))));return Lc({...t,intro:{...t.intro,poolExponentBonuses:{...t.intro.poolExponentBonuses,[e]:s},disks:i(t.intro.disks),disksBuiltTotal:i(t.intro.disksBuiltTotal),diskCache:i(t.intro.diskCache),diskReadCacheFlush:i(t.intro.diskReadCacheFlush),diskWriteCache:l,diskProvisionPasses:i(t.intro.diskProvisionPasses),diskBuild:c?null:t.intro.diskBuild,diskBuildQueued:!c&&t.intro.diskBuildQueued,diskBuildQueuedByReplay:!c&&t.intro.diskBuildQueuedByReplay,poolBuffers:{...t.intro.poolBuffers,[e]:0},dataLakes:{...t.intro.dataLakes,[e]:{...n,depositedUnits:0,fillBits:0,lakeTransfer:null,acquiring:!1,autoConvertActive:!1,resetCount:a,rebuilding:!0}},poolFlushRecovery:{...t.intro.poolFlushRecovery,[e]:{}},poolResetRebuildingCount:(t.intro.poolResetRebuildingCount??0)+1,poolResetCount:(t.intro.poolResetCount??0)+1}})},Ym=e=>t=>{let n=Jp(t,e);return n&&!n.autoConvertActive&&!n.boosterAuto&&Lm(t,e)?zm(e,1)(t):Km(t,e)?Um(e,!0)(t):t},Xm=e=>{let t=e;for(let e=1;e<=10;e+=1){if(Hu(t,e)&&!Jp(t,e)?.boosterAuto){let n=Jp(t,e);t={...t,intro:{...t.intro,dataLakes:{...t.intro.dataLakes,[e]:{...n,boosterAuto:!0}}}}}Jp(t,e)?.boosterAuto&&Tm(e)(t)<=Zp(t,e)&&Lm(t,e)&&(t=zm(e,1)(t)),Wm(t,e)&&(km(t,e)<=0?t=Um(e,!1)(t):Cm(t,e)?Lm(t,e)?(t=zm(e,1)(t),t=Um(e,!1)(t)):t=Hm(e)(t):t=Um(e,!1)(t))}return t},Zm=(e,t,n,r=1)=>{let i=(e[n]??0)+r,a={[n]:i};return t===1&&(a.computeCoresEverEarned=(e.computeCoresEverEarned??0)+r,a.computeMergePageUnlocked=(e.computeMergePageUnlocked??!1)||a.computeCoresEverEarned>=8),a},Qm=(e,t)=>(e-1)*ti.length+ti.indexOf(t)+1,$m=e=>Af(Qm(e,ti[0])),eh=(e,t,n,r)=>{let i=t[n]??Jp(e,n),a=$m(n),o=Math.min(a,Math.max(0,i.fillBits??0)),s=Math.max(0,a-o),c=Math.min(s,Math.max(0,r)),l=o+c,u=l>=a*(1-1e-12)?a:l;return{...i,fillBits:u,boostersUnlocked:(i.boostersUnlocked??!1)||u>=a,acquiring:(i.acquiring??!1)||c>0,unconsumedBits:Math.max(0,r-c)}},th=(e,t,n,r,i)=>{let a=Jp(e,t),o=Math.max(0,$m(t)-(a.fillBits??0)),s=Math.min(i,Math.max(0,n*r),o);if(!(s>0))return{lake:a,remainingBits:i,changed:!1};let{unconsumedBits:c,...l}=eh(e,{[t]:a},t,s);return{lake:l,remainingBits:i-(s-c),changed:!0}},nh=(e,t,n)=>{let r=Jp(e,t);if(!r||!Cm(e,t))return r;let i=$m(t),a=r,o=Math.max(0,n);for(let n=0;n<8;n+=1){let n={...e,intro:{...e.intro,dataLakes:{...e.intro.dataLakes,[t]:a}}};if(!a.lakeTransfer){let e=hm(n,t);if(e===null)break;a={...a,depositedUnits:(a.depositedUnits??0)-(e-1),fillBits:0,lakeTransfer:{target:e,movedBits:0}};continue}let{target:r,movedBits:s}=a.lakeTransfer,c=gm(n,t,r);if(!(c>0))break;let l=Math.max(0,r*i-s)/c;if(l<=o*(1+1e-9))o=Math.max(0,o-l),a={...a,depositedUnits:(a.depositedUnits??0)+r,lakeTransfer:null,boostersUnlocked:!0};else{a={...a,lakeTransfer:{target:r,movedBits:s+c*o}};break}}return a},rh=e=>t=>{let n=null;for(let r=1;r<=10;r+=1){let i=Jp(t,r),a=nh(t,r,e);a!==i&&t.intro?.dataLakes?.[r]&&(n??={...t.intro.dataLakes},n[r]=a)}return n?{...t,intro:{...t.intro,dataLakes:n}}:t},ih=(e,t)=>Uu(t).every(t=>(e.intro?.disks?.[t]??0)>=(e.intro?.disksBuiltTotal?.[t]??0)),ah=(e,t,n=!1)=>{let r=e.intro??{};if(Ju(e,t))return!0;if(Pf(e)){let n=Rf(e);if(Vu(n)===t&&yd(e,t)>=n)return!0}if(r.diskBuild&&Vu(r.diskBuild.size)===t)return!0;let i=Uu(t);return!n&&i.some(t=>Vf(e,t)>0)?!0:!!r.diskBuildQueued&&i.includes(Rf(e))},oh=(e,t)=>!Cm(e,t)||!mm(e,t)?!1:_m(e,t)?xd(e,t)>0:(ym(e,t)||vm(e,t))&&ih(e,t)&&!ah(e,t,ym(e,t))&&xd(e,t)>Id(e,t),sh=(e,t=null)=>n=>{if(!(e>0))return n;let r=Qu(n),i=null,a=null;for(let o=1;o<=r;o+=1){if(t&&t.intro?.dataLakes?.[o]!==n.intro?.dataLakes?.[o]||!oh(n,o))continue;let r=xd(n,o),s=_m(n,o)?r:Math.max(0,r-Id(n,o));if(s<=0)continue;let c=gd(n,o)*Ed(n,o)*Sm(n,o),{lake:l,remainingBits:u,changed:d}=th(n,o,c,e,s);d&&(i??={...n.intro.poolBuffers??{}},a??={...n.intro.dataLakes},i[o]=r-(s-u),a[o]=l)}return i?{...n,intro:{...n.intro,poolBuffers:i,dataLakes:a}}:n},ch=(e,t)=>dm(e,t)*$m(t),lh=(e,t)=>Af(Qm(e,ti[t])),uh=(e,t)=>{if(t<1||t>10||Xp(e,t))return!1;let n=lh(t,Yp(e,t));return(e.intro?.disksBuiltTotal?.[n]??0)>=9},dh=(e,t)=>uh(e,t),fh=e=>t=>{if(!dh(t,e))return t;let n=Jp(t,e);return{...t,intro:{...t.intro,dataLakes:{...t.intro.dataLakes,[e]:{...n,depositedUnits:0,fillBits:0,lakeTransfer:null,acquiring:!1,capacityLevel:Yp(t,e)+1}}}}},ph=e=>Math.max(e.intro?.capacity??0,e.intro?.foundryResetCaps?.capacity??0)>=Jr,mh=(e,t)=>{let n=Number(e.intro?.chargerUnlockProgress?.[t]??0);return Number.isFinite(n)?Math.max(0,Math.min(10,Math.floor(n))):0},hh=(e,t,n)=>r=>{if(r.intro?.[n])return r;let i=r.intro?.[e]??0,a=mh(r,n),o=Math.min(10-a,Math.floor(i/8));if(o>0){let t=a+o;return{...r,intro:{...r.intro,[e]:i-o*8,chargerUnlockProgress:{...r.intro?.chargerUnlockProgress??{},[n]:t},...t>=10?{[n]:!0}:{}}}}let s=r.intro?.[t]??0,c=Math.max(0,Om(r,t)-s),l=Math.min(c,Math.floor(i/8));return l<=0?r:{...r,intro:{...r.intro,[e]:i-l*8,[t]:s+l}}},gh=hh(`computeCores`,`computeNodes`,`autoMergeCoresIntoNode`),_h=hh(`computeNodes`,`computeClusters`,`autoMergeNodesIntoCluster`),vh=hh(`computeClusters`,`computeNetworks`,`autoMergeClustersIntoNetwork`),yh=hh(`computeNetworks`,`computeGrids`,`autoMergeNetworksIntoGrid`),bh=hh(`computeGrids`,`computeFabrics`,`autoMergeGridsIntoFabric`),xh=hh(`computeFabrics`,`computeClouds`,`autoMergeFabricsIntoCloud`),Sh=hh(`computeClouds`,`computeDatacenters`,`autoMergeCloudsIntoDatacenter`),Ch=hh(`computeDatacenters`,`computeSupercomputers`,`autoMergeDatacentersIntoSupercomputer`),wh=hh(`computeSupercomputers`,`computeMegacomputers`,`autoMergeSupercomputersIntoMegacomputer`),Th=(e,t,n,r,i,a)=>o=>!(o.intro?.[n]??!1)||(o.intro?.[r]??0)>0||(o.intro?.[e]??0)<a||(o.intro?.[t]??0)>=Om(o,t)||!(i>0)?o:{...o,intro:{...o.intro,[e]:(o.intro?.[e]??0)-8,[r]:i}},Eh=(e,t,n)=>r=>{let i=r.intro?.[t]??0;if(i<=0)return r;let a=i-e;return a>0?{...r,intro:{...r.intro,[t]:a}}:{...r,intro:{...r.intro,[t]:0,[n]:Math.max(r.intro?.[n]??0,Math.min(Om(r,n),(r.intro?.[n]??0)+1))}}},Dh=(e,t,n,r,i,a)=>o=>{let s=o.intro?.[i]??0,c=!!o.intro?.[r]&&(o.computeAutoChargeEnabled??!0)&&!Mm(o,a)&&(o.intro?.[t]??0)>=18;if(!(s>0)&&!c)return o;let l=Oh(o,a),u=l>0&&s>l?{...o,intro:{...o.intro,[i]:l}}:o,d=c?Th(t,n,r,i,l,18)(u):u;return Eh(e,i,n)(d)},Oh=(e,t)=>{if(!Number.isInteger(t)||t<0||t>=Yr.length)return 0;let n=t+1,r=gd(e,n);return!(r>0)||!Number.isFinite(r)?0:8*Ap(e,Af((n-1)*ti.length+1))},kh=(e,t,n)=>!(e.intro?.[n]??!1)&&(e.intro?.[t]??0)>=10,Ah=(e,t)=>n=>kh(n,e,t)?{...n,intro:{...n.intro,[e]:(n.intro?.[e]??0)-10,[t]:!0}}:n,jh=e=>e,Mh=e=>Dh(e,`computeCores`,`computeNodes`,`autoMergeCoresIntoNode`,`computeCoresMergeRemainingSeconds`,0),Nh=Ah(`computeNodes`,`autoMergeCoresIntoNode`),Ph=jh,Fh=e=>Dh(e,`computeNodes`,`computeClusters`,`autoMergeNodesIntoCluster`,`computeNodesMergeRemainingSeconds`,1),Ih=Ah(`computeClusters`,`autoMergeNodesIntoCluster`),Lh=jh,Rh=e=>Dh(e,`computeClusters`,`computeNetworks`,`autoMergeClustersIntoNetwork`,`computeClustersMergeRemainingSeconds`,2),zh=Ah(`computeNetworks`,`autoMergeClustersIntoNetwork`),Bh=jh,Vh=e=>Dh(e,`computeNetworks`,`computeGrids`,`autoMergeNetworksIntoGrid`,`computeNetworksMergeRemainingSeconds`,3),Hh=Ah(`computeGrids`,`autoMergeNetworksIntoGrid`),Uh=jh,Wh=e=>Dh(e,`computeGrids`,`computeFabrics`,`autoMergeGridsIntoFabric`,`computeGridsMergeRemainingSeconds`,4),Gh=Ah(`computeFabrics`,`autoMergeGridsIntoFabric`),Kh=jh,qh=e=>Dh(e,`computeFabrics`,`computeClouds`,`autoMergeFabricsIntoCloud`,`computeFabricsMergeRemainingSeconds`,5),Jh=Ah(`computeClouds`,`autoMergeFabricsIntoCloud`),Yh=jh,Xh=e=>Dh(e,`computeClouds`,`computeDatacenters`,`autoMergeCloudsIntoDatacenter`,`computeCloudsMergeRemainingSeconds`,6),Zh=Ah(`computeDatacenters`,`autoMergeCloudsIntoDatacenter`),Qh=jh,$h=e=>Dh(e,`computeDatacenters`,`computeSupercomputers`,`autoMergeDatacentersIntoSupercomputer`,`computeDatacentersMergeRemainingSeconds`,7),eg=Ah(`computeSupercomputers`,`autoMergeDatacentersIntoSupercomputer`),tg=jh,ng=e=>Dh(e,`computeSupercomputers`,`computeMegacomputers`,`autoMergeSupercomputersIntoMegacomputer`,`computeSupercomputersMergeRemainingSeconds`,8),rg=Ah(`computeMegacomputers`,`autoMergeSupercomputersIntoMegacomputer`),ig=jh,ag=[Mh,Fh,Rh,Vh,Wh,qh,Xh,$h,ng],og=e=>Number.isInteger(e)&&e>=1&&e<=ei.length,sg=e=>og(e)?ei[e-1]:null,cg=(e,t)=>{let n=Xr[e];return!n||!og(t)?0:n.multiplier},lg=(e,t)=>{let n=Xr[e];return!n||!og(t)?0:n.durationSeconds},ug=e=>{let t=e?.computeBoostType??null;if(!t||!Xr[t])return null;let n=e.computeBoostTierIndex??1,r=og(n)?n:1,i=Xr[t].durationSeconds,a=e.computeBoostRemainingSeconds??0,o=Math.max(1,Math.min(e.computeBoostStacks??1,Math.ceil(a/i)));return{type:t,queue:Array(o).fill(r),remainingSeconds:a-(o-1)*i}},dg=e=>{let t=e?.computeBoosts??{},n=ug(e),r=[];for(let e of Object.keys(Xr)){let i=t[e];Array.isArray(i?.queue)&&i.queue.length>0?r.push({type:e,queue:i.queue,remainingSeconds:i.remainingSeconds??0}):n?.type===e&&r.push(n)}return r},fg=(e,t)=>dg(e).find(e=>e.type===t)??null,pg=(e,t)=>{let n={};for(let e of t)e.queue.length>0&&(n[e.type]={queue:e.queue,remainingSeconds:e.remainingSeconds});let{computeBoostType:r,computeBoostTierIndex:i,computeBoostStacks:a,computeBoostRemainingSeconds:o,...s}=e.intro;return{...e,intro:{...s,computeBoosts:n}}},mg=e=>dg(e).reduce((e,t)=>e+Xr[t.type].multiplier,0)||1,hg=(e,t)=>dg(e).reduce((e,n)=>e+(n.queue[0]>=t?Xr[n.type].multiplier:0),0)||1,gg=e=>dg(e).reduce((e,t)=>Math.max(e,t.queue[0]),0),_g=(e,t)=>1+dg(e).reduce((e,n)=>e+(n.queue[0]>=t?Xr[n.type].poolBonusPercent??0:0),0)/100,vg=(e,t,n)=>{if(!Xr[t])return!1;let r=sg(n);return!r||(fg(e.intro,t)?.queue.length??0)>=10?!1:(e.intro[r]??0)>=1},yg=(e,t,n)=>vg(e,t,n),bg=(e,t)=>{let n=fg(e.intro,t);return!!n&&vg(e,t,n.queue[0])},xg=(e,t)=>bg(e,t),Sg=(e,t)=>Math.max(0,(fg(e.intro,t)?.queue.length??0)-1),Cg=(e,t)=>Sg(e,t)>0,wg=e=>t=>{if(!Cg(t,e))return t;let n=dg(t.intro),r=n.find(t=>t.type===e),i=sg(r.queue[r.queue.length-1]),a=pg(t,n.map(e=>e===r?{...e,queue:e.queue.slice(0,-1)}:e));return{...a,intro:{...a.intro,[i]:(t.intro[i]??0)+1}}},Tg=(e,t)=>{let n=fg(e.intro,t);return!!n&&n.queue.length===1},Eg=e=>t=>Tg(t,e)?pg(t,dg(t.intro).filter(t=>t.type!==e)):t,Dg=(e,t)=>n=>{if(!yg(n,e,t))return n;let r=sg(t),i=dg(n.intro),a=i.find(t=>t.type===e),o;if(a){let e=a.queue.slice(),n=e.length;for(;n>1&&e[n-1]<t;)--n;e.splice(n,0,t),o={...a,queue:e}}else o={type:e,queue:[t],remainingSeconds:lg(e,t)};let s=pg(n,[...i.filter(e=>e!==a),o]);return{...s,intro:{...s.intro,[r]:(n.intro[r]??0)-1}}},Og=e=>t=>xg(t,e)?i1(e,fg(t.intro,e).queue[0])(t):t,kg=e=>t=>{let n=dg(t.intro);if(n.length===0)return t;let r=[];for(let t of n){let n=t.queue,i=t.remainingSeconds-e;for(;i<=0&&n.length>0&&(n=n.slice(1),n.length!==0);)i+=lg(t.type,n[0]);n.length>0&&r.push({type:t.type,queue:n,remainingSeconds:i})}return pg(t,r)},Ag=e=>t=>(t.intro?.computeAutoBoostEnabled??!0)===!!e?t:{...t,intro:{...t.intro,computeAutoBoostEnabled:!!e}},jg=e=>t=>!Xr[e]||(t.intro?.computeAutoBoostType??`standard`)===e?t:{...t,intro:{...t.intro,computeAutoBoostType:e}},Mg=e=>{for(let t=Gc(e);t>=1;t--)if(Em(e,t)&&yg(e,`sustain`,t))return t;return 0},Ng=e=>{if(!(e.intro?.computeAutoBoostEnabled??!0)||dg(e.intro).length>0)return e;let t=Mg(e);return t?i1(Zr,t)(e):e},Pg=(e,t)=>n=>(n.autobuyers[e]??null)===null?n:{...n,autobuyersEnabled:{...n.autobuyersEnabled,[e]:!!t}},Fg=(e,t,n)=>n+ +(ao(e,`egressFees`)===t),Ig=(e,t,n)=>{let r=Fg(e,t,n);return ao(e,`burnRate`)===t?us(t,r):ds(t,r)},Lg=(e,t,n)=>Math.max(us(t,Fg(e,t,n)),Ig(e,t,n)+(t===Ha()?0:1)),Rg=(e,t)=>{let n=e.tickspeedLevels?.[t]??1;if(ao(e,`clockGated`)===t||ao(e,`rateLimit`)===t&&n+1>4)return!0;if(ao(e,`daisyChain`)===t){let r=q[(Pn[t]??1)-1];if(n+1>(e.tickspeedLevels?.[r.id]??1))return!0}return!1},zg=e=>t=>{if(wl(t))return t;let n=Nn[e];if(!n||!Tl(t)(n))return t;let r=t.tickspeedLevels?.[e]??1;if(Rg(t,e))return t;let i=Ig(t,e,r+1),a=t.resources[n.id]??0;return a<Lg(t,e,r+1)?t:Lc({...t,resources:{...t.resources,[n.id]:Y(a-i)},owned:{...t.owned,[n.id]:Y(a-i)},tickspeedLevels:{...t.tickspeedLevels,[e]:r+1}})},Bg=e=>1*((Pn[e]??0)+1),Vg=e=>Math.max(0,Math.ceil(Math.log(xi/Bg(e))/Math.log(bi))),Hg=(e,t)=>Math.max(xi,Bg(e)*bi**t),Ug=(e,t)=>Hg(t,e.autobuyerIntervalLevels?.[t]??0),Wg=(e,t)=>Math.min(yi,Math.max(0,(e.autobuyerIntervalLevels?.[t]??0)-Vg(t))),Gg=(e,t)=>2**Wg(e,t),Kg=e=>Vg(e)+yi,qg=e=>fd[e%10]*1e3**Math.floor(e/10),Jg=(e,t)=>{let n=1,r=fd.indexOf(e);for(;r===-1&&n<e;)n*=10,r=fd.indexOf(e/n);if(r===-1)throw Error(`siCleanSeriesCost: base ${e} is not a series rung × 10^k`);return n*qg(r+t)},Yg=(e,t=q[0].id)=>((Pn[t]??0)+1)*Jg(10,e),Xg=(e,t,n)=>n<=.1&&n<t?_c(e,`fastAutobuyerUpgrade`,1,`max`):e,Zg=e=>t=>{if(wl(t)||_o(t,`tierAutobuyer`,e)||!Nn[e]||t.autobuyers[e]==null)return t;let n=t.autobuyerIntervalLevels?.[e]??0;if(n>=Kg(e))return t;let r=Yg(n,e);if(Y(t.purge.points)<r)return t;let i=wo(t),a={...i,purge:{...i.purge,points:i.purge.points-r},autobuyerIntervalLevels:{...i.autobuyerIntervalLevels,[e]:n+1}};return Xg(a,Ug(t,e),Ug(a,e))},Qg=e=>Math.max(0,Math.ceil(Math.log(xi/e)/Math.log(bi))),$g=e=>Qg(Ci[e].baseSeconds),e_=(e,t)=>Math.max(xi,Ci[t].baseSeconds*bi**(e.automationIntervalLevels?.[t]??0)),t_=(e,t)=>Jg(Ci[e].baseCost,t),n_=(e,t)=>t===`speedUp`?!!e.autoGlobalTickspeed:t===`scaleUp`?!!e.autoScaleUp:t===`restage`?!!e.autoXpTickspeed:t===`overclock`?!!e.autoOverclock:t===`purge`&&(e.autoPurge??null)!==null,r_=n_,i_=e=>t=>{if(!Ci[e]||wl(t)||_o(t,`global`,e)||!n_(t,e))return t;let n=t.automationIntervalLevels?.[e]??0;if(n>=$g(e))return t;let r=t_(e,n);if(Y(t.purge.points)<r)return t;let i=wo(t),a={...i,purge:{...i.purge,points:i.purge.points-r},automationIntervalLevels:{...i.automationIntervalLevels,[e]:n+1}};return e===`speedUp`?Xg(a,e_(t,e),e_(a,e)):a},a_=()=>Qg(wi.baseSeconds),o_=(e,t)=>Math.max(xi,wi.baseSeconds*bi**(e.tierTickspeedIntervalLevels?.[t]??0)),s_=(e,t=q[0].id)=>((Pn[t]??0)+1)*Jg(wi.baseCost,e),c_=e=>t=>{if(wl(t)||_o(t,`tierTickspeed`,e)||!Nn[e]||!t.tierTickspeedAutobuyer?.[e])return t;let n=t.tierTickspeedIntervalLevels?.[e]??0;if(n>=a_())return t;let r=s_(n,e);if(Y(t.purge.points)<r)return t;let i=wo(t),a={...i,purge:{...i.purge,points:i.purge.points-r},tierTickspeedIntervalLevels:{...i.tierTickspeedIntervalLevels,[e]:n+1}};return Xg(a,o_(t,e),o_(a,e))},l_=e=>t=>({...t,computeAutoChargeEnabled:!!e}),u_=e=>t=>t.autoOverclock?{...t,autoOverclockEnabled:!!e}:t,d_=(e,t)=>n=>n.tierTickspeedAutobuyer?.[e]?{...n,tierTickspeedAutobuyerEnabled:{...n.tierTickspeedAutobuyerEnabled,[e]:!!t}}:n,f_=e=>t=>(t.autoPurge??null)===null?t:{...t,autoPurgeEnabled:!!e},p_=e=>{if(wl(e)||io(e,`clockSpeedDisabled`)||!xs(e))return e;let t=vs(e),n=e.resources.base??0;if(n<t)return e;let r=(e.globalTickspeedMultiplier??0)+1,i={...Ss(e),resources:{...e.resources,[Bn]:n-t},globalTickspeedMultiplier:r,accelerateBoughtThisCycle:!0};return r===10&&!gs(e)?Lc(i):i},m_=e=>{let t=e?.disksBuiltTotal??{},n={};for(let[e,r]of Object.entries(t)){let t=Math.max(0,Math.floor(Y(r)));t>0&&(n[e]=t)}let r=e?.diskBuild?.size;if(r!=null){let e=String(r);n[e]=(n[e]??0)+1}let i=e?.diskProvisionPasses??{},a={};for(let[e,t]of Object.entries(i)){let n=Math.max(0,Math.floor(Y(t)));n>0&&(a[e]=n)}let o={};for(let[t,n]of Object.entries(e?.dataLakes??{})){let e=Math.max(0,Math.floor(Y(n?.capacityLevel??0))),r=Math.max(0,Math.floor(Y(n?.purchased??0)));(e>0||r>0)&&(o[t]={capacityLevel:e,purchased:r})}return{lakes:o,byteCreated:e?.byteCreated===!0,disksBuiltTotal:n,diskProvisionPasses:a,capacity:Math.max(8,Y(e?.capacity??8)),speedCapacity:Math.max(8,Y(e?.speedCapacity??e?.capacity??8))}},h_=(e,t)=>{let n=e??m_(null),r=t??m_(null),i={},a={},o=new Set([...Object.keys(n.disksBuiltTotal??{}),...Object.keys(r.disksBuiltTotal??{}),...Object.keys(n.diskProvisionPasses??{}),...Object.keys(r.diskProvisionPasses??{})]);for(let e of o){let t=n.disksBuiltTotal?.[e]??0,o=r.disksBuiltTotal?.[e]??0,s=n.diskProvisionPasses?.[e]??0,c=r.diskProvisionPasses?.[e]??0,l=t>o||t===o&&s>=c,u=l?t:o,d=l?s:c;u>0&&(i[e]=u),d>0&&(a[e]=d)}let s={};for(let e of new Set([...Object.keys(n.lakes??{}),...Object.keys(r.lakes??{})]))s[e]={capacityLevel:Math.max(n.lakes?.[e]?.capacityLevel??0,r.lakes?.[e]?.capacityLevel??0),purchased:Math.max(n.lakes?.[e]?.purchased??0,r.lakes?.[e]?.purchased??0)};return{lakes:s,byteCreated:n.byteCreated||r.byteCreated,disksBuiltTotal:i,diskProvisionPasses:a,capacity:Math.max(n.capacity??8,r.capacity??8),speedCapacity:Math.max(n.speedCapacity??n.capacity??8,r.speedCapacity??r.capacity??8)}},g_=(e,t)=>{let n=Rf(e),r=e.intro?.disksBuiltTotal?.[n]??0,i=t.disksBuiltTotal?.[String(n)]??t.disksBuiltTotal?.[n]??0;return r<i?!0:r>i?!1:Vf(e,n)<(t.diskProvisionPasses?.[String(n)]??t.diskProvisionPasses?.[n]??0)},__=e=>{let t=e.intro,n=t?.foundryResetCaps;return n?{compile:!(!n.byteCreated||t.byteCreated),capacity:(n.capacity??0)>(t.capacity??0),bitrate:!bu(t)&&(n.speedCapacity??n.capacity??0)>(t.speedCapacity??t.capacity??0),provision:!Pf(e)&&g_(e,n)}:{compile:!1,capacity:!1,bitrate:!1,provision:!1}},v_=(e,t)=>{let n=e.intro?.foundryResetCaps;if(!n||(e.intro?.disksBuiltTotal?.[t]??0)!==(n.disksBuiltTotal?.[String(t)]??n.disksBuiltTotal?.[t]??0))return 1/0;let r=Vf(e,t),i=n.diskProvisionPasses?.[String(t)]??n.diskProvisionPasses?.[t]??0;return Math.max(0,i-r)},y_=e=>{let t=e.intro?.foundryResetCaps;if(!t)return e;let n=e,r=!1;if(t.byteCreated&&!n.intro.byteCreated){let e=zu(n);e!==n&&(n=e,r=!0)}if(!Pf(n)&&g_(n,t)){let e=tp(n);e!==n&&(n=e.intro?.diskBuildQueued?{...e,intro:{...e.intro,diskBuildQueuedByReplay:!0}}:e,r=!0)}if(!n.intro?.capacityUpgradeQueued&&!n.intro?.speedUpgradeQueued){let e=!bu(n.intro)&&(t.speedCapacity??t.capacity??0)>(n.intro?.speedCapacity??n.intro?.capacity??0),i=(t.capacity??0)>(n.intro?.capacity??0),a=n;e&&(a=Wd(n)),a===n&&i&&(a=Xd(n)),a!==n&&(n=a,r=!0)}for(let[e,i]of Object.entries(t.lakes??{})){let t=Number(e);if((Jp(n,t)?.purchased??0)<(i.purchased??0)&&Lm(n,t)){let e=zm(t,(i.purchased??0)-(Jp(n,t)?.purchased??0))(n);e!==n&&(n=e,r=!0)}if(((Jp(n,t)?.purchased??0)>=(i.purchased??0)||Rm(n,t)||Tm(t)(n)>Zp(n,t))&&Yp(n,t)<(i.capacityLevel??0)){let e=fh(t)(n);e!==n&&(n=e,r=!0)}}return r?n:e},b_=e=>{let t=os().intro,n=e.intro??{},r=h_(n.foundryResetCaps,m_(n)),i={...t.dataLakes},a=t=>Em(e,t);for(let[e,t]of Object.entries(i)){let o=n.dataLakes?.[e],s=a(Number(e)),c=s?0:o?.purchased??0;i[e]={...t,boosterAuto:o?.boosterAuto??!1,purchased:c},!s&&r.lakes[e]&&(r.lakes[e].purchased=c)}let o=[...ei.filter((e,t)=>!a(t+1)),...Yr.map(({autoFlagField:e})=>e),`computeCoresEverEarned`,`computeMergePageUnlocked`,`chargerUnlockProgress`,`computeAutoBoostType`,`computeAutoBoostEnabled`],s=Object.fromEntries(o.map(e=>[e,n[e]??t[e]])),c=Object.fromEntries(dg(n).map(({type:e,queue:t,remainingSeconds:n})=>[e,{queue:t,remainingSeconds:n}]));return{...e,intro:{...t,...s,computeBoosts:c,dataLakes:i,mainGameUnlocked:n.mainGameUnlocked===!0,foundryResetCaps:r,foundrySpeedSelection:n.foundrySpeedSelection??null,poolFoundrySpeedSelections:n.poolFoundrySpeedSelections??{},foundrySpeedSavedAtMs:n.foundrySpeedSavedAtMs??null,foundrySpeedPracticeScope:n.foundrySpeedPracticeScope??null,unlockedDiskSteps:_u(n),poolExponentBonuses:{...n.poolExponentBonuses??{}},bitrateGainLevel:n.bitrateGainLevel}}},x_=[`resources`,`owned`,`purchased`,`purchaseLevels`,`purchaseLevelProgress`,`tickspeedLevels`,`tierProductionAccumulators`,`autobuyerAttemptBudgets`,`automationAttemptBudgets`,`tierTickspeedAttemptBudgets`,`autoPurgeAttemptBudget`,`computeFlopsAutobuyerAttemptBudgets`,`lastTierLevelCreditTimer`,`accelerateBoughtThisCycle`,`overclockFastCapExceeded`,`manualPurchaseThisCycle`,`globalTickspeedMultiplier`,`scaleUpCount`,`scaleUpTierCounts`,`scaleUpTargetTierIndex`,`overclockLastClaimCompletedLevels`,`lastTierXpConsumed`,`everUnlockedTierIds`],S_=[`xp`,`highestMilestone`,`cycleSeconds`,`remindMeLaterWait`],C_=(e,t)=>Object.fromEntries(t.filter(t=>Object.hasOwn(e??{},t)).map(t=>[t,e[t]])),w_=e=>Object.fromEntries(dg(e).map(({type:e,queue:t,remainingSeconds:n})=>[e,{queue:t,remainingSeconds:n}])),T_=(e,t)=>({challengeId:t,factory:C_(e,x_),purge:C_(e.purge,S_),dividendCycleSeconds:e.purge.dividend?.cycleSeconds??null,cumulativeBoost:e.computeFlops?.cumulativeBoost??{},computeBoosts:w_(e.intro)}),E_=(e,t)=>{let n=e=>e&&typeof e==`object`&&!Array.isArray(e),r=e=>Number.isFinite(e)&&e>=0;if(!no(t)||e?.challengeId!==t||!n(e.factory?.resources)||!r(e.factory.resources.base)||!n(e.factory.owned)||!n(e.purge))return null;let i=os();i.overclockFastCapExceeded=R_(e.factory);let a=(e,t)=>typeof t==`boolean`?typeof e==`boolean`?e:t:t===null?r(e)?e:null:typeof t==`number`?r(e)?e:t:Object.fromEntries(Object.entries(t).map(([t,n])=>[t,a(e?.[t],n)]));return{challengeId:t,factory:Object.fromEntries(x_.map(t=>[t,a(e.factory[t],i[t])])),purge:{xp:a(e.purge.xp,i.purge.xp),highestMilestone:a(e.purge.highestMilestone,i.purge.highestMilestone),cycleSeconds:a(e.purge.cycleSeconds,i.purge.cycleSeconds),remindMeLaterWait:null},dividendCycleSeconds:a(e.dividendCycleSeconds,null),cumulativeBoost:a(e.cumulativeBoost,i.computeFlops.cumulativeBoost),computeBoosts:Object.fromEntries(dg({computeBoosts:e.computeBoosts}).filter(({queue:e,remainingSeconds:t})=>e.length<=10&&e.every(og)&&r(t)).map(({type:e,queue:t,remainingSeconds:n})=>[e,{queue:t,remainingSeconds:n}]))}},D_=(e,t)=>{let n=e.challenges.pausedFactory;return n?{...t,...n.factory,purge:{...t.purge,...n.purge,dividend:{...t.purge.dividend,cycleSeconds:n.dividendCycleSeconds}},computeFlops:{...t.computeFlops,cumulativeBoost:n.cumulativeBoost},intro:{...t.intro,computeBoosts:n.computeBoosts}}:qs(t,e)},O_=e=>{if(Y(e.resources.base)<ho(e))return e;let t=Z(e);if(!t)return qs(M_(e,!0),e);let n=ro(e,t.id),r=Y(e.challenges.activeSeconds),i=e.challenges.bestSeconds?.[t.id];return D_(e,{...M_(e,!n),challenges:{...e.challenges,active:null,pausedFactory:null,activeSeconds:0,run:ts(),completed:{...e.challenges.completed,[t.id]:!0},bestSeconds:{...e.challenges.bestSeconds,[t.id]:i===void 0?r:Math.min(i,r)}}})},k_=e=>t=>{if(!no(e)||Z(t)||!gl(t,e))return t;let n={...os().challenges,...t.challenges};return Lc({...M_(t,!1),challenges:{...n,active:e,activeSeconds:0,enteredCount:n.enteredCount+1,run:ts(),pausedFactory:T_(t,e)}})},A_=e=>Z(e)?Lc(D_(e,{...M_(e,!1),challenges:{...e.challenges,active:null,activeSeconds:0,exitedCount:e.challenges.exitedCount+1,run:ts(),pausedFactory:null}})):e,j_=e=>{if(!e.intro?.mainGameUnlocked||wl(e))return e;let t=Kl(qs(M_(e,!1),e));return Z(e)?{...t,challenges:{...e.challenges,activeSeconds:0,run:ts()}}:t},M_=(e,t)=>{let n=e.prestigeDoublePpLevel??0,r=fl(e),i=t?zl(e.resources[Bn],n,r):0,a=os(),o=e.purge.count+ +!!t,s={id:`p${o}-${Date.now()}`,at:Date.now(),purgeNumber:o,pointsAwarded:i,moneyBits:Y(e.resources[Bn])},c=e.prestigeMuseum??a.prestigeMuseum,l=(t?[s,...c.history??[]]:c.history??[]).slice(0,20),u=new Set(l.map(e=>e.id)),d=(c.pinnedIds??[]).filter(e=>u.has(e));return ms({...a,challenges:e.challenges??a.challenges,achievements:e.achievements??a.achievements,guides:hc(e)?{...Ss(e).guides??a.guides,scaleUpRevealed:!0}:Ss(e).guides??a.guides,daily:e.daily??a.daily,hackathon:e.hackathon??a.hackathon,prestigeMuseum:{history:l,pinnedIds:d},intro:{...a.intro,mainGameUnlocked:e.intro?.mainGameUnlocked??a.intro.mainGameUnlocked,capacity:e.intro?.capacity??a.intro.capacity,byteCreated:e.intro?.byteCreated??a.intro.byteCreated,foundrySpeedSelection:e.intro?.foundrySpeedSelection??null,poolFoundrySpeedSelections:e.intro?.poolFoundrySpeedSelections??{},foundrySpeedSavedAtMs:e.intro?.foundrySpeedSavedAtMs??null,foundrySpeedPracticeScope:e.intro?.foundrySpeedPracticeScope??null,bits:e.intro?.bits??a.intro.bits,bitsRemainder:e.intro?.bitsRemainder??0,byteCreditRemainder:e.intro?.byteCreditRemainder??0,foundryResetCaps:e.intro?.foundryResetCaps??a.intro.foundryResetCaps,poolExponentBonuses:{...e.intro?.poolExponentBonuses??{}},bitrateGainLevel:e.intro?e.intro.bitrateGainLevel:a.intro.bitrateGainLevel,disks:e.intro?.disks??a.intro.disks,disksBuiltTotal:e.intro?.disksBuiltTotal??a.intro.disksBuiltTotal,diskCache:e.intro?.diskCache??a.intro.diskCache,diskBuild:e.intro?.diskBuild??a.intro.diskBuild,diskProvisionPasses:e.intro?.diskProvisionPasses??a.intro.diskProvisionPasses,diskBuildQueued:e.intro?.diskBuildQueued??a.intro.diskBuildQueued,diskBuildQueuedByReplay:e.intro?.diskBuildQueuedByReplay??a.intro.diskBuildQueuedByReplay,capacityUpgradeQueued:e.intro?.capacityUpgradeQueued??a.intro.capacityUpgradeQueued,capacityUpgradeProgress:e.intro?.capacityUpgradeProgress??a.intro.capacityUpgradeProgress,speedCapacity:e.intro?.speedCapacity,unlockedDiskSteps:_u(e.intro),speedUpgradeQueued:e.intro?.speedUpgradeQueued??a.intro.speedUpgradeQueued,speedUpgradeProgress:e.intro?.speedUpgradeProgress??a.intro.speedUpgradeProgress,poolBuffers:e.intro?.poolBuffers??a.intro.poolBuffers,lowerRebuild:e.intro?.lowerRebuild??a.intro.lowerRebuild,diskReadCacheFlush:e.intro?.diskReadCacheFlush??a.intro.diskReadCacheFlush,diskWriteCache:e.intro?.diskWriteCache??a.intro.diskWriteCache,dataLakes:e.intro?.dataLakes??a.intro.dataLakes,poolResetCount:e.intro?.poolResetCount??a.intro.poolResetCount,poolResetRebuildingCount:e.intro?.poolResetRebuildingCount??a.intro.poolResetRebuildingCount,poolFlushRecovery:e.intro?.poolFlushRecovery??a.intro.poolFlushRecovery,computeCores:e.intro?.computeCores??a.intro.computeCores,computeCoresEverEarned:e.intro?.computeCoresEverEarned??a.intro.computeCoresEverEarned,computeNodes:e.intro?.computeNodes??a.intro.computeNodes,computeClusters:e.intro?.computeClusters??a.intro.computeClusters,computeNetworks:e.intro?.computeNetworks??a.intro.computeNetworks,computeGrids:e.intro?.computeGrids??a.intro.computeGrids,computeFabrics:e.intro?.computeFabrics??a.intro.computeFabrics,computeClouds:e.intro?.computeClouds??a.intro.computeClouds,computeDatacenters:e.intro?.computeDatacenters??a.intro.computeDatacenters,computeSupercomputers:e.intro?.computeSupercomputers??a.intro.computeSupercomputers,computeMegacomputers:e.intro?.computeMegacomputers??a.intro.computeMegacomputers,computeMergePageUnlocked:e.intro?.computeMergePageUnlocked??a.intro.computeMergePageUnlocked,chargerUnlockProgress:{...e.intro?.chargerUnlockProgress??{}},autoMergeCoresIntoNode:e.intro?.autoMergeCoresIntoNode??a.intro.autoMergeCoresIntoNode,autoMergeNodesIntoCluster:e.intro?.autoMergeNodesIntoCluster??a.intro.autoMergeNodesIntoCluster,autoMergeClustersIntoNetwork:e.intro?.autoMergeClustersIntoNetwork??a.intro.autoMergeClustersIntoNetwork,autoMergeNetworksIntoGrid:e.intro?.autoMergeNetworksIntoGrid??a.intro.autoMergeNetworksIntoGrid,autoMergeGridsIntoFabric:e.intro?.autoMergeGridsIntoFabric??a.intro.autoMergeGridsIntoFabric,autoMergeFabricsIntoCloud:e.intro?.autoMergeFabricsIntoCloud??a.intro.autoMergeFabricsIntoCloud,autoMergeCloudsIntoDatacenter:e.intro?.autoMergeCloudsIntoDatacenter??a.intro.autoMergeCloudsIntoDatacenter,autoMergeDatacentersIntoSupercomputer:e.intro?.autoMergeDatacentersIntoSupercomputer??a.intro.autoMergeDatacentersIntoSupercomputer,autoMergeSupercomputersIntoMegacomputer:e.intro?.autoMergeSupercomputersIntoMegacomputer??a.intro.autoMergeSupercomputersIntoMegacomputer,computeAutoBoostType:e.intro?.computeAutoBoostType??a.intro.computeAutoBoostType,computeAutoBoostEnabled:e.intro?.computeAutoBoostEnabled??a.intro.computeAutoBoostEnabled,computeCoresMergeRemainingSeconds:e.intro?.computeCoresMergeRemainingSeconds??a.intro.computeCoresMergeRemainingSeconds,computeNodesMergeRemainingSeconds:e.intro?.computeNodesMergeRemainingSeconds??a.intro.computeNodesMergeRemainingSeconds,computeClustersMergeRemainingSeconds:e.intro?.computeClustersMergeRemainingSeconds??a.intro.computeClustersMergeRemainingSeconds,computeNetworksMergeRemainingSeconds:e.intro?.computeNetworksMergeRemainingSeconds??a.intro.computeNetworksMergeRemainingSeconds,computeGridsMergeRemainingSeconds:e.intro?.computeGridsMergeRemainingSeconds??a.intro.computeGridsMergeRemainingSeconds,computeFabricsMergeRemainingSeconds:e.intro?.computeFabricsMergeRemainingSeconds??a.intro.computeFabricsMergeRemainingSeconds,computeCloudsMergeRemainingSeconds:e.intro?.computeCloudsMergeRemainingSeconds??a.intro.computeCloudsMergeRemainingSeconds,computeDatacentersMergeRemainingSeconds:e.intro?.computeDatacentersMergeRemainingSeconds??a.intro.computeDatacentersMergeRemainingSeconds,computeSupercomputersMergeRemainingSeconds:e.intro?.computeSupercomputersMergeRemainingSeconds??a.intro.computeSupercomputersMergeRemainingSeconds,computeBoosts:t&&!Ps(e)?w_(e.intro):{}},autobuyers:e.autobuyers??a.autobuyers,autobuyersEnabled:e.autobuyersEnabled??a.autobuyersEnabled,autobuyerIntervalLevels:e.autobuyerIntervalLevels??a.autobuyerIntervalLevels,automationIntervalLevels:e.automationIntervalLevels??a.automationIntervalLevels,tierTickspeedIntervalLevels:e.tierTickspeedIntervalLevels??a.tierTickspeedIntervalLevels,tierTickspeedAutobuyer:e.tierTickspeedAutobuyer??a.tierTickspeedAutobuyer,tierTickspeedAutobuyerEnabled:e.tierTickspeedAutobuyerEnabled??a.tierTickspeedAutobuyerEnabled,autoPurge:e.autoPurge??a.autoPurge,autoPurgeEnabled:e.autoPurgeEnabled??a.autoPurgeEnabled,autoPurgeSettings:e.autoPurgeSettings??a.autoPurgeSettings,prestigeDoublePpLevel:e.prestigeDoublePpLevel??a.prestigeDoublePpLevel,autoScaleUp:e.autoScaleUp??a.autoScaleUp,autoScaleUpEnabled:e.autoScaleUpEnabled??a.autoScaleUpEnabled,autoXpTickspeed:e.autoXpTickspeed??a.autoXpTickspeed,autoXpTickspeedEnabled:e.autoXpTickspeedEnabled??a.autoXpTickspeedEnabled,autoOverclock:e.autoOverclock??a.autoOverclock,autoOverclockEnabled:e.autoOverclockEnabled??a.autoOverclockEnabled,computeAutoChargeEnabled:e.computeAutoChargeEnabled??a.computeAutoChargeEnabled,computeAutoBoostUnlocked:e.computeAutoBoostUnlocked??a.computeAutoBoostUnlocked,playtimeBonusUnlocked:e.playtimeBonusUnlocked??a.playtimeBonusUnlocked,buyMaxUnlocked:e.buyMaxUnlocked??a.buyMaxUnlocked,sleepModeCapLevel:e.sleepModeCapLevel??a.sleepModeCapLevel,cacheWarmUnlocked:e.cacheWarmUnlocked??a.cacheWarmUnlocked,autobuyerJumpStartUnlocked:e.autobuyerJumpStartUnlocked===!0,scaleUpHeadStartLevel:Hs(e),factoryTuning:Da(e),prestigeSpeedBonusUnlocked:e.prestigeSpeedBonusUnlocked??a.prestigeSpeedBonusUnlocked,speedBonusGrandfathered:e.speedBonusGrandfathered??a.speedBonusGrandfathered,activePlaySeconds:e.activePlaySeconds??a.activePlaySeconds,autoGlobalTickspeed:e.autoGlobalTickspeed??a.autoGlobalTickspeed,autoGlobalTickspeedEnabled:e.autoGlobalTickspeedEnabled??a.autoGlobalTickspeedEnabled,era:e.era??a.era,eons:e.eons??a.eons,hyperscalerCount:e.hyperscalerCount??a.hyperscalerCount,eonsUpgrades:e.eonsUpgrades??a.eonsUpgrades,computeFlopsAutobuyers:e.computeFlopsAutobuyers??a.computeFlopsAutobuyers,computeFlopsAutobuyersEnabled:e.computeFlopsAutobuyersEnabled??a.computeFlopsAutobuyersEnabled,computeFlops:{pageUnlocked:!!e.computeFlops?.pageUnlocked||Y(e.purge.points)+i>=100,owned:e.computeFlops?.owned??a.computeFlops.owned,cumulativeBoost:a.computeFlops.cumulativeBoost},purge:{...a.purge,points:Y(e.purge.points)+i,count:o,unboundedUnlocked:r,highestAward:Math.max(Y(e.purge.highestAward??0),i),dividend:{...e.purge.dividend??a.purge.dividend,cycleSeconds:0}}})},N_=e=>t=>{let n=t.prestigeMuseum??{history:[],pinnedIds:[]};return!(n.history??[]).some(t=>t.id===e)||(n.pinnedIds??[]).includes(e)||(n.pinnedIds??[]).length>=10?t:{...t,prestigeMuseum:{history:n.history??[],pinnedIds:[...n.pinnedIds??[],e]}}},P_=e=>t=>{let n=t.prestigeMuseum??{history:[],pinnedIds:[]};return(n.pinnedIds??[]).includes(e)?{...t,prestigeMuseum:{history:n.history??[],pinnedIds:(n.pinnedIds??[]).filter(t=>t!==e)}}:t},F_=(e,t)=>t!==e&&io(t,`bitRot`)?yl(t,{cycleSeconds:0}):t,I_=(e,t)=>t===e?t:$s(t),L_=e=>!io(e,`overclockDisabled`)&&(al(e)!==null||(e.purchaseLevels?.[fo(e).id]??1)-1>=rl(e)),R_=e=>typeof e.overclockFastCapExceeded==`boolean`?e.overclockFastCapExceeded:al(e)!==null,z_=e=>!R_(e)&&(e.scaleUpCount??0)<=10,B_=(e,t)=>{let n=F_(e,I_(e,K_(e)));if(n===e)return e;let r=fc(n,`scaleUp`);return t?U_(e,r):r},V_=e=>B_(e,!0),H_=e=>B_(e,!1),U_=(e,t)=>{if(!rr.enabled)return t;let n=Y(t.activePlaySeconds??0),r=e.achievements?.counters?.lastScaleUpPlaySeconds;return _c(r!=null&&n-r<=18?_c(t,`quickScaleUps`,1,`max`):t,`lastScaleUpPlaySeconds`,n,`set`)},W_=e=>{let t=J_(e);return t===e?F_(e,I_(e,t)):Lc(q_(e,fc({...F_(e,qs(t,e)),overclockFastCapExceeded:!z_(e)},`overclock`)))},G_=e=>{let t=el(e),n=q[t],r=q[t+1];return{scaleUpCount:(e.scaleUpCount??0)+1,scaleUpTargetTierIndex:Y(e.scaleUpTargetTierIndex??0)+1,scaleUpTierCounts:Object.fromEntries(q.map((n,r)=>[n.id,(e.scaleUpTierCounts?.[n.id]??0)+ +(r<=t)])),everUnlockedTierIds:{[q[0].id]:!0,...e.everUnlockedTierIds,[n.id]:!0,...r&&t+1<uo(e)?{[r.id]:!0}:{}}}},K_=e=>{if(wl(e))return e;let t=tl(e);if(Math.max(0,(e.purchaseLevels?.[t.id]??1)-1)<nl(e))return e;let n=os();return{...n,intro:e.intro??n.intro,autobuyers:e.autobuyers??n.autobuyers,autobuyersEnabled:e.autobuyersEnabled??n.autobuyersEnabled,autobuyerIntervalLevels:e.autobuyerIntervalLevels??n.autobuyerIntervalLevels,automationIntervalLevels:e.automationIntervalLevels??n.automationIntervalLevels,tierTickspeedIntervalLevels:e.tierTickspeedIntervalLevels??n.tierTickspeedIntervalLevels,tierTickspeedAutobuyer:e.tierTickspeedAutobuyer??n.tierTickspeedAutobuyer,tierTickspeedAutobuyerEnabled:e.tierTickspeedAutobuyerEnabled??n.tierTickspeedAutobuyerEnabled,autoPurge:e.autoPurge??n.autoPurge,autoPurgeEnabled:e.autoPurgeEnabled??n.autoPurgeEnabled,autoPurgeSettings:e.autoPurgeSettings??n.autoPurgeSettings,prestigeDoublePpLevel:e.prestigeDoublePpLevel??n.prestigeDoublePpLevel,autoScaleUp:e.autoScaleUp??n.autoScaleUp,autoScaleUpEnabled:e.autoScaleUpEnabled??n.autoScaleUpEnabled,autoXpTickspeed:e.autoXpTickspeed??n.autoXpTickspeed,autoXpTickspeedEnabled:e.autoXpTickspeedEnabled??n.autoXpTickspeedEnabled,autoOverclock:e.autoOverclock??n.autoOverclock,autoOverclockEnabled:e.autoOverclockEnabled??n.autoOverclockEnabled,computeAutoChargeEnabled:e.computeAutoChargeEnabled??n.computeAutoChargeEnabled,computeAutoBoostUnlocked:e.computeAutoBoostUnlocked??n.computeAutoBoostUnlocked,playtimeBonusUnlocked:e.playtimeBonusUnlocked??n.playtimeBonusUnlocked,buyMaxUnlocked:e.buyMaxUnlocked??n.buyMaxUnlocked,sleepModeCapLevel:e.sleepModeCapLevel??n.sleepModeCapLevel,cacheWarmUnlocked:e.cacheWarmUnlocked??n.cacheWarmUnlocked,autobuyerJumpStartUnlocked:e.autobuyerJumpStartUnlocked===!0,scaleUpHeadStartLevel:Hs(e),factoryTuning:Da(e),prestigeSpeedBonusUnlocked:e.prestigeSpeedBonusUnlocked??n.prestigeSpeedBonusUnlocked,speedBonusGrandfathered:e.speedBonusGrandfathered??n.speedBonusGrandfathered,activePlaySeconds:e.activePlaySeconds??n.activePlaySeconds,autoGlobalTickspeed:e.autoGlobalTickspeed??n.autoGlobalTickspeed,autoGlobalTickspeedEnabled:e.autoGlobalTickspeedEnabled??n.autoGlobalTickspeedEnabled,...G_(e),overclockFastCapExceeded:R_(e),prestigeMuseum:e.prestigeMuseum??n.prestigeMuseum,era:e.era??n.era,eons:e.eons??n.eons,hyperscalerCount:e.hyperscalerCount??n.hyperscalerCount,eonsUpgrades:e.eonsUpgrades??n.eonsUpgrades,computeFlopsAutobuyers:e.computeFlopsAutobuyers??n.computeFlopsAutobuyers,computeFlopsAutobuyersEnabled:e.computeFlopsAutobuyersEnabled??n.computeFlopsAutobuyersEnabled,computeFlops:{pageUnlocked:!!e.computeFlops?.pageUnlocked,owned:e.computeFlops?.owned??n.computeFlops.owned,cumulativeBoost:n.computeFlops.cumulativeBoost},challenges:e.challenges??n.challenges,achievements:e.achievements??n.achievements,guides:Ss(e).guides??n.guides,accelerateBoughtThisCycle:!!e.accelerateBoughtThisCycle,manualPurchaseThisCycle:!!e.manualPurchaseThisCycle,daily:e.daily??n.daily,hackathon:e.hackathon??n.hackathon,purge:{...e.purge,xp:n.purge.xp,highestMilestone:n.purge.highestMilestone,remindMeLaterWait:null},overclockLastClaimCompletedLevels:al(e)??n.overclockLastClaimCompletedLevels}},q_=(e,t)=>{let n=Math.max(0,(e.purchaseLevels?.[fo(e).id]??1)-1),r={pings:0,...t.achievements?.counters},i=al(e)===null,a={...r};return i&&(a.maxFirstOverclock=Math.max(r.maxFirstOverclock??0,n)),fl(e)&&n>=12&&Fc(e,`overclockStep2`)&&(a.overflowDeepOverclock=1),{...t,achievements:{earned:{},...t.achievements,counters:a}}},J_=e=>{if(wl(e)||io(e,`overclockDisabled`))return e;let t=fo(e),n=Math.max(0,(e.purchaseLevels?.[t.id]??1)-1);if(n<rl(e))return e;let r=os();return{...r,intro:e.intro??r.intro,autobuyers:e.autobuyers??r.autobuyers,autobuyersEnabled:e.autobuyersEnabled??r.autobuyersEnabled,autobuyerIntervalLevels:e.autobuyerIntervalLevels??r.autobuyerIntervalLevels,automationIntervalLevels:e.automationIntervalLevels??r.automationIntervalLevels,tierTickspeedIntervalLevels:e.tierTickspeedIntervalLevels??r.tierTickspeedIntervalLevels,tierTickspeedAutobuyer:e.tierTickspeedAutobuyer??r.tierTickspeedAutobuyer,tierTickspeedAutobuyerEnabled:e.tierTickspeedAutobuyerEnabled??r.tierTickspeedAutobuyerEnabled,autoPurge:e.autoPurge??r.autoPurge,autoPurgeEnabled:e.autoPurgeEnabled??r.autoPurgeEnabled,autoPurgeSettings:e.autoPurgeSettings??r.autoPurgeSettings,prestigeDoublePpLevel:e.prestigeDoublePpLevel??r.prestigeDoublePpLevel,autoScaleUp:e.autoScaleUp??r.autoScaleUp,autoScaleUpEnabled:e.autoScaleUpEnabled??r.autoScaleUpEnabled,autoXpTickspeed:e.autoXpTickspeed??r.autoXpTickspeed,autoXpTickspeedEnabled:e.autoXpTickspeedEnabled??r.autoXpTickspeedEnabled,autoOverclock:e.autoOverclock??r.autoOverclock,autoOverclockEnabled:e.autoOverclockEnabled??r.autoOverclockEnabled,computeAutoChargeEnabled:e.computeAutoChargeEnabled??r.computeAutoChargeEnabled,computeAutoBoostUnlocked:e.computeAutoBoostUnlocked??r.computeAutoBoostUnlocked,playtimeBonusUnlocked:e.playtimeBonusUnlocked??r.playtimeBonusUnlocked,buyMaxUnlocked:e.buyMaxUnlocked??r.buyMaxUnlocked,sleepModeCapLevel:e.sleepModeCapLevel??r.sleepModeCapLevel,cacheWarmUnlocked:e.cacheWarmUnlocked??r.cacheWarmUnlocked,autobuyerJumpStartUnlocked:e.autobuyerJumpStartUnlocked===!0,scaleUpHeadStartLevel:Hs(e),factoryTuning:Da(e),prestigeSpeedBonusUnlocked:e.prestigeSpeedBonusUnlocked??r.prestigeSpeedBonusUnlocked,speedBonusGrandfathered:e.speedBonusGrandfathered??r.speedBonusGrandfathered,activePlaySeconds:e.activePlaySeconds??r.activePlaySeconds,autoGlobalTickspeed:e.autoGlobalTickspeed??r.autoGlobalTickspeed,autoGlobalTickspeedEnabled:e.autoGlobalTickspeedEnabled??r.autoGlobalTickspeedEnabled,prestigeMuseum:e.prestigeMuseum??r.prestigeMuseum,era:e.era??r.era,eons:e.eons??r.eons,hyperscalerCount:e.hyperscalerCount??r.hyperscalerCount,eonsUpgrades:e.eonsUpgrades??r.eonsUpgrades,computeFlopsAutobuyers:e.computeFlopsAutobuyers??r.computeFlopsAutobuyers,computeFlopsAutobuyersEnabled:e.computeFlopsAutobuyersEnabled??r.computeFlopsAutobuyersEnabled,computeFlops:{pageUnlocked:!!e.computeFlops?.pageUnlocked,owned:e.computeFlops?.owned??r.computeFlops.owned,cumulativeBoost:r.computeFlops.cumulativeBoost},challenges:e.challenges??r.challenges,achievements:e.achievements??r.achievements,guides:Ss(e).guides??r.guides,accelerateBoughtThisCycle:!!e.accelerateBoughtThisCycle,manualPurchaseThisCycle:!!e.manualPurchaseThisCycle,daily:e.daily??r.daily,hackathon:e.hackathon??r.hackathon,purge:{...e.purge,xp:r.purge.xp,highestMilestone:r.purge.highestMilestone,remindMeLaterWait:null},scaleUpCount:r.scaleUpCount,overclockLastClaimCompletedLevels:n}},Y_=e=>t=>t.autoXpTickspeed?{...t,autoXpTickspeedEnabled:!!e}:t,X_=e=>t=>t.autoScaleUp?{...t,autoScaleUpEnabled:!!e}:t,Z_=e=>t=>t.autoGlobalTickspeed?{...t,autoGlobalTickspeedEnabled:!!e}:t,Q_=e=>t=>e1(e,!1)(t),$_=e=>t=>{if(!Ts(t))return t;let n=Y(t.owned?.[fo(t).id])<=0,r=e1(e,!0)(t);if(!n||r===t||!rr.enabled)return r;let i=r.achievements??os().achievements;return Lc({...r,achievements:{...i,counters:{...i.counters,emptyRestages:(i.counters?.emptyRestages??0)+1}}})},e1=(e,t)=>n=>{if(wl(n)||io(n,`restageDisabled`)||!ws(n))return n;let r=fo(n).id;if(!t&&Y(n.owned?.[r])<=0)return n;let i=Math.floor(Y(e));if(i<=0)return n;let a=n.lastTierXpConsumed??0;if(i<Ds(a))return n;let o=Y(n.purge.xp);if(i>o)return n;let s=q.filter(e=>e.id!==r).map(e=>e.id);return{...n,purge:{...n.purge,xp:o-i,remindMeLaterWait:null},lastTierXpConsumed:a+i,owned:{...n.owned,...s.reduce((e,t)=>({...e,[t]:0}),{})},resources:{...n.resources,[Bn]:0,...s.reduce((e,t)=>({...e,[t]:0}),{})}}},t1=(e,t=0)=>{let n=O_(e);if(n!==e&&n.purge.count>e.purge.count){let r=Z(e)?e.challenges.activeSeconds:e.purge?.cycleSeconds;n={...n,era:{...n.era,recentPrestiges:Aa(e,`purge`,lc(e)+1,Oa(r)?r+t:null)}}}if(n!==e&&n.purge.count>e.purge.count&&!Ps(e)){let t=e.purge.dividend?.cycleSeconds,r=zl(e.resources[Bn],e.prestigeDoublePpLevel,fl(e));n={...n,purge:{...n.purge,dividend:Fa(n.purge.dividend,r,t)}}}if(n===e||!rr.enabled)return n;let r=fl(e)&&Y(e.resources?.base)>=8e100?_c(n,`overflowPurges`,1,`max`):n;if(n.purge.count<=e.purge.count){let t=Z(e);return t?.layer===`F`&&Number.isFinite(e.challenges.bestSeconds?.[t.id])?_c(r,`factoryChallengeRepeatWin`,1,`max`):r}let i=_c(r,`purges`,lc(e)+1,`max`);Fc(e,`overclockStep1`)&&L_(e)&&z_(e)&&(i=_c(i,`acceleratelessOverclocks`,1,`max`));let a=e.runLevers||e.runPeaks?i:Ys(i);return e.manualPurchaseThisCycle?a:_c(a,`handsFreePurges`,1,`max`)},n1=e=>{let t=Jc(e);if(t===e||!rr.enabled)return t;let n=Ro(e),r=Y(t.activePlaySeconds??0),i=t.achievements?.counters?.lastRebootPlaySeconds,a=_c(t,`purges`,lc(e),`max`);return a=_c(a,`kernelsEarned`,Math.max(a.achievements.counters.kernelsEarned??0,Y(e.eons?.balance??0))+n,`max`),i!=null&&r-i<=3600&&(a=_c(a,`quickReboots`,1,`max`)),Ys(_c(a,`lastRebootPlaySeconds`,r,`set`))},r1=e=>{let t=b_(e);return t===e?t:_c(t,`reformats`,1)},i1=(e,t)=>n=>{let r=Dg(e,t)(n);if(r===n||!rr.enabled)return r;let i=e===`burst`?_c(r,`turboBoosts`,1,`max`):r;return(fg(i.intro,e)?.queue.length??0)>=10?_c(i,`maxBoostStack`,1,`max`):i},a1=(e,t,n)=>{let r=[...e?.key===t?e.times:[],n].filter(e=>n-e<=Dr),i=r.length>=10;return{rush:{key:t,times:i?[]:r},hit:i,count:r.length}},o1=()=>({key:null,times:[]}),s1=e=>t=>_c(t,`maxRapidClicks`,e,`max`),c1=e=>_c(e,`manualLinks`,1,`max`),l1=(e,t=1)=>n=>_c(n,e,t,`max`),u1=(e,t,n)=>r=>{let i=e(r);if(i===r)return r;let a=i.manualPurchaseThisCycle?i:{...i,manualPurchaseThisCycle:!0};if(!rr.enabled||Fc(r,`jumpTheQueue`))return a;let o=Pn[t];if(!(o>0)||(r.autobuyers?.[t]??null)===null||(r.owned[t]??0)!==0||(i.owned[t]??0)<=0)return a;let s=vc(r),c=1<<o;return s&c?a:q.slice(0,o).some(e=>{if((r.owned[e.id]??0)<=0||(r.autobuyers?.[e.id]??null)===null||!(r.autobuyersEnabled?.[e.id]??!0)||!Tl(r)(e))return!1;if(n!==`unit`)return lu(r,e);let t=lo(r,e.id);return tu(r,t)>=xo(t,r.purchaseLevels?.[e.id]??1)})?_c(a,`queueJumpTierMask`,s|c,`set`):a},d1=e=>e?.intro?.mainGameUnlocked?qn.filter(t=>nr.has(t.id)&&gl(e,t.id)).map(e=>e.id):[],f1=e=>{let t=Math.max(0,Math.floor(Number.isFinite(e)?e:0)),n=Math.floor(t/86400),r=Math.floor(t%86400/3600),i=Math.floor(t%3600/60);return n>0?`${n}d ${r}h`:r>0?`${r}h ${i}m`:i>0?`${i}m ${t%60}s`:`${t}s`},p1=e=>e===8e100?`1 Googol Bytes`:`10^${Math.round(Math.log10(e/8))} Bytes`,m1=e=>`Unlocks at Purge ${hl(e)}`,h1=e=>`${e.id} · ${e.codename}`,g1=e=>e.automation?.kind===`tierAutobuyer`?`${e.target} autobuyer`:e.automation?.kind===`tierTickspeed`?`${e.target.replace(/^⚙ /,``)} tickspeed`:e.target,_1=(e,t)=>t-e%t,v1=e=>{let t=Z(e);if(!t)return[];let n=e.challenges.activeSeconds??0,r=e.challenges.run??{};switch(t.effect){case`writeLock`:return[(r.haltSeconds??0)>0?`Production halted: ${f1(Math.ceil(r.haltSeconds))} left`:`Production running`];case`hardRefresh`:return[`Next refresh in ${f1(_1(n,300))} · ${r.refreshes??0} survived`];case`clockDrift`:return[`Next tickspeed loss in ${f1(_1(n,600))}`];case`dutyCycle`:return[`Tickspeed bonus ${Math.floor(n/30)%2==0?`ON`:`OFF`} for ${f1(Math.ceil(_1(n,30)))}`];case`bitRot`:return[`Corruption ${Qa(pl(e))} vs ${Qa(e.resources.base??0)} · ${e.challenges.bitRotLosses??0} cycles lost`];default:return[]}},y1;(function(e){e.Unimplemented=`UNIMPLEMENTED`,e.Unavailable=`UNAVAILABLE`})(y1||={});var b1=class extends Error{constructor(e,t,n){super(e),this.message=e,this.code=t,this.data=n}},x1=e=>e?.androidBridge?`android`:e?.webkit?.messageHandlers?.bridge?`ios`:`web`,S1=e=>{let t=e.CapacitorCustomPlatform||null,n=e.Capacitor||{},r=n.Plugins=n.Plugins||{},i=()=>t===null?x1(e):t.name,a=()=>i()!==`web`,o=e=>!!(l.get(e)?.platforms.has(i())||s(e)),s=e=>n.PluginHeaders?.find(t=>t.name===e),c=t=>e.console.error(t),l=new Map;return n.convertFileSrc||=e=>e,n.getPlatform=i,n.handleError=c,n.isNativePlatform=a,n.isPluginAvailable=o,n.registerPlugin=(e,a={})=>{let o=l.get(e);if(o)return console.warn(`Capacitor plugin "${e}" already registered. Cannot register plugins twice.`),o.proxy;let c=i(),u=s(e),d,f=async()=>(!d&&c in a?d=d=typeof a[c]==`function`?await a[c]():a[c]:t!==null&&!d&&`web`in a&&(d=d=typeof a.web==`function`?await a.web():a.web),d),p=(t,r)=>{if(u){let i=u?.methods.find(e=>r===e.name);if(i)return i.rtype===`promise`?t=>n.nativePromise(e,r.toString(),t):(t,i)=>n.nativeCallback(e,r.toString(),t,i);if(t)return t[r]?.bind(t)}else if(t)return t[r]?.bind(t);else throw new b1(`"${e}" plugin is not implemented on ${c}`,y1.Unimplemented)},m=t=>{let n,r=(...r)=>{let i=f().then(i=>{let a=p(i,t);if(a){let e=a(...r);return n=e?.remove,e}throw new b1(`"${e}.${t}()" is not implemented on ${c}`,y1.Unimplemented)});return t===`addListener`&&(i.remove=async()=>n()),i};return r.toString=()=>`${t.toString()}() { [capacitor code] }`,Object.defineProperty(r,"name",{value:t,writable:!1,configurable:!1}),r},h=m(`addListener`),g=m(`removeListener`),_=(e,t)=>{let n=h({eventName:e},t).then(e=>e),r=async()=>{let t=await n;await g({eventName:e,callbackId:t})},i=new Promise(e=>n.then(()=>e({remove:r})));return i.remove=async()=>{console.warn(`Using addListener() without 'await' is deprecated.`),await r()},i},v=new Proxy({},{get(e,t){switch(t){case`$$typeof`:return;case`toJSON`:return()=>({});case`addListener`:return u?_:h;case`removeListener`:return g;default:return m(t)}}});return r[e]=v,l.set(e,{name:e,proxy:v,platforms:new Set([...Object.keys(a),...u?[c]:[]])}),v},n.Exception=b1,n.DEBUG=!!n.DEBUG,n.isLoggingEnabled=!!n.isLoggingEnabled,n},C1=(e=>e.Capacitor=S1(e))(typeof globalThis<`u`?globalThis:typeof self<`u`?self:typeof window<`u`?window:typeof global<`u`?global:{}),w1=C1.registerPlugin,T1=class{constructor(){this.listeners={},this.retainedEventArguments={},this.windowListeners={}}addListener(e,t){let n=!1;this.listeners[e]||(this.listeners[e]=[],n=!0),this.listeners[e].push(t);let r=this.windowListeners[e];return r&&!r.registered&&this.addWindowListener(r),n&&this.sendRetainedArgumentsForEvent(e),Promise.resolve({remove:async()=>this.removeListener(e,t)})}async removeAllListeners(){this.listeners={};for(let e in this.windowListeners)this.removeWindowListener(this.windowListeners[e]);this.windowListeners={}}notifyListeners(e,t,n){let r=this.listeners[e];if(r)r.forEach(e=>e(t));else if(n){let n=this.retainedEventArguments[e];n||=[],n.push(t),this.retainedEventArguments[e]=n}}hasListeners(e){return!!this.listeners[e]?.length}registerWindowListener(e,t){this.windowListeners[t]={registered:!1,windowEventName:e,pluginEventName:t,handler:e=>{this.notifyListeners(t,e)}}}unimplemented(e=`not implemented`){return new C1.Exception(e,y1.Unimplemented)}unavailable(e=`not available`){return new C1.Exception(e,y1.Unavailable)}async removeListener(e,t){let n=this.listeners[e];if(!n)return;let r=n.indexOf(t);r!==-1&&this.listeners[e].splice(r,1),this.listeners[e].length||this.removeWindowListener(this.windowListeners[e])}addWindowListener(e){window.addEventListener(e.windowEventName,e.handler),e.registered=!0}removeWindowListener(e){e&&(window.removeEventListener(e.windowEventName,e.handler),e.registered=!1)}sendRetainedArgumentsForEvent(e){let t=this.retainedEventArguments[e];t&&(delete this.retainedEventArguments[e],t.forEach(t=>{this.notifyListeners(e,t)}))}},E1=e=>encodeURIComponent(e).replace(/%(2[346B]|5E|60|7C)/g,decodeURIComponent).replace(/[()]/g,escape),D1=e=>e.replace(/(%[\dA-F]{2})+/gi,decodeURIComponent),O1=class extends T1{async getCookies(){let e=document.cookie,t={};return e.split(`;`).forEach(e=>{if(e.length<=0)return;let[n,r]=e.replace(/=/,`CAP_COOKIE`).split(`CAP_COOKIE`);n=D1(n).trim(),r=D1(r).trim(),t[n]=r}),t}async setCookie(e){try{let t=E1(e.key),n=E1(e.value),r=e.expires?`; expires=${e.expires.replace(`expires=`,``)}`:``,i=(e.path||`/`).replace(`path=`,``),a=e.url!=null&&e.url.length>0?`domain=${e.url}`:``;document.cookie=`${t}=${n||``}${r}; path=${i}; ${a};`}catch(e){return Promise.reject(e)}}async deleteCookie(e){try{document.cookie=`${e.key}=; Max-Age=0`}catch(e){return Promise.reject(e)}}async clearCookies(){try{let e=document.cookie.split(`;`)||[];for(let t of e)document.cookie=t.replace(/^ +/,``).replace(/=.*/,`=;expires=${new Date().toUTCString()};path=/`)}catch(e){return Promise.reject(e)}}async clearAllCookies(){try{await this.clearCookies()}catch(e){return Promise.reject(e)}}};w1(`CapacitorCookies`,{web:()=>new O1});var k1=async e=>new Promise((t,n)=>{let r=new FileReader;r.onload=()=>{let e=r.result;t(e.indexOf(`,`)>=0?e.split(`,`)[1]:e)},r.onerror=e=>n(e),r.readAsDataURL(e)}),A1=(e={})=>{let t=Object.keys(e);return Object.keys(e).map(e=>e.toLocaleLowerCase()).reduce((n,r,i)=>(n[r]=e[t[i]],n),{})},j1=(e,t=!0)=>e?Object.entries(e).reduce((e,n)=>{let[r,i]=n,a,o;return Array.isArray(i)?(o=``,i.forEach(e=>{a=t?encodeURIComponent(e):e,o+=`${r}=${a}&`}),o.slice(0,-1)):(a=t?encodeURIComponent(i):i,o=`${r}=${a}`),`${e}&${o}`},``).substr(1):null,M1=(e,t={})=>{let n=Object.assign({method:e.method||`GET`,headers:e.headers},t),r=A1(e.headers)[`content-type`]||``;if(typeof e.data==`string`)n.body=e.data;else if(r.includes(`application/x-www-form-urlencoded`)){let t=new URLSearchParams;for(let[n,r]of Object.entries(e.data||{}))t.set(n,r);n.body=t.toString()}else if(r.includes(`multipart/form-data`)||e.data instanceof FormData){let t=new FormData;if(e.data instanceof FormData)e.data.forEach((e,n)=>{t.append(n,e)});else for(let n of Object.keys(e.data))t.append(n,e.data[n]);n.body=t;let r=new Headers(n.headers);r.delete(`content-type`),n.headers=r}else(r.includes(`application/json`)||typeof e.data==`object`)&&(n.body=JSON.stringify(e.data));return n},N1=class extends T1{async request(e){let t=M1(e,e.webFetchExtra),n=j1(e.params,e.shouldEncodeUrlParams),r=n?`${e.url}?${n}`:e.url,i=await fetch(r,t),a=i.headers.get(`content-type`)||``,{responseType:o=`text`}=i.ok?e:{};a.includes(`application/json`)&&(o=`json`);let s,c;switch(o){case`arraybuffer`:case`blob`:c=await i.blob(),s=await k1(c);break;case`json`:s=await i.json();break;default:s=await i.text()}let l={};return i.headers.forEach((e,t)=>{l[t]=e}),{data:s,headers:l,status:i.status,url:i.url}}async get(e){return this.request(Object.assign(Object.assign({},e),{method:`GET`}))}async post(e){return this.request(Object.assign(Object.assign({},e),{method:`POST`}))}async put(e){return this.request(Object.assign(Object.assign({},e),{method:`PUT`}))}async patch(e){return this.request(Object.assign(Object.assign({},e),{method:`PATCH`}))}async delete(e){return this.request(Object.assign(Object.assign({},e),{method:`DELETE`}))}};w1(`CapacitorHttp`,{web:()=>new N1});var P1;(function(e){e.Dark=`DARK`,e.Light=`LIGHT`,e.Default=`DEFAULT`})(P1||={});var F1;(function(e){e.StatusBar=`StatusBar`,e.NavigationBar=`NavigationBar`})(F1||={});var I1=class extends T1{async setStyle(){this.unavailable(`not available for web`)}async setAnimation(){this.unavailable(`not available for web`)}async show(){this.unavailable(`not available for web`)}async hide(){this.unavailable(`not available for web`)}};w1(`SystemBars`,{web:()=>new I1});var L1=s(),R1=w1(`GameHaptics`),z1=`tens_game_haptics`,B1={taps:`tens_game_haptics_taps`,events:`tens_game_haptics_events`},V1=`button, a[href], summary, input[type="button"], input[type="submit"], input[type="reset"], input[type="checkbox"], input[type="radio"], [role="button"], [role="tab"], [role="switch"], [role="checkbox"], [role="radio"], [role="menuitem"]`,H1,U1=()=>C1.getPlatform()===`ios`&&C1.isPluginAvailable(`GameHaptics`),W1=e=>{try{let t=window.localStorage,n=t.getItem(B1[e]);return n===`on`||n===`off`?n===`on`:t.getItem(z1)!==`off`}catch{return!0}},G1=()=>{document.visibilityState===`visible`&&Z1(`tap`)},K1=e=>{if(!e.isTrusted||e.button!==0)return null;let t=e.target?.closest?.(V1);return t&&!t.matches(`:disabled`)&&!t.closest(`[aria-disabled="true"], [inert]`)?t:null},q1=()=>!(!H1||H1.handled),J1=()=>{H1&&(H1.handled=!0)},Y1=(e,t=G1)=>{if(!K1(e))return;let n={handled:!1};H1=n,window.setTimeout(()=>{H1===n&&(H1=void 0),!n.handled&&!e.defaultPrevented&&t()},0)},X1=e=>{let[t,n]=(0,W.useState)(!1),[r,i]=(0,W.useState)(()=>W1(`taps`)),[a,o]=(0,W.useState)(()=>W1(`events`));(0,W.useEffect)(()=>{if(!U1())return;let e=!0;return R1.supports().then(t=>{e&&n(t?.supported===!0)}).catch(()=>{}),()=>{e=!1}},[]),(0,W.useEffect)(()=>{if(!t||!r)return;let e=!0,n=t=>Y1(t,()=>{e&&G1()});return window.addEventListener(`click`,n,!0),()=>{e=!1,window.removeEventListener(`click`,n,!0)}},[t,r]);let s=(0,W.useRef)(e);return(0,W.useEffect)(()=>{s.current!==e&&(s.current=e,e&&t&&a&&document.visibilityState===`visible`&&(performance.now()-e.at>150||e.sharesTap&&r||Z1(`tap`)))},[e,t,a,r]),{supported:t,taps:r,events:a,change:(e,t)=>{e===`taps`?i(!!t):o(!!t);try{window.localStorage.setItem(B1[e],t?`on`:`off`)}catch{}}}},Z1=e=>{e&&U1()&&R1.play({pulse:e}).catch(()=>{})},Q1=e=>e===`compile`||e===`scaleUp`,$1=Mn`
  from { opacity: 0.6; transform: translateY(5px) scale(0.98); }
  to { opacity: 1; transform: translateY(0) scale(1); }
`,e0=Mn`
  from { transform: scaleX(0.12); opacity: 0.7; }
  to { transform: scaleX(1); opacity: 1; }
`,t0=K.div`
  bottom: calc(var(--app-main-nav-height, 4.4rem) + env(safe-area-inset-bottom) + 0.8rem);
  display: grid;
  inset-inline: 0;
  justify-items: center;
  padding-inline: 0.75rem;
  pointer-events: none;
  position: fixed;
  z-index: 55;

  ${({$first:e})=>e&&G`
    align-content: center;
    inset-block: 0;
  `}

  ${({$first:e,$kind:t,$phase:n})=>e&&t===`reboot`&&n===0&&G`
    &::before {
      background: rgb(10 9 24 / 24%);
      content: '';
      inset: 0;
      position: fixed;
      z-index: -1;
    }
  `}
`,n0=K.div`
  align-items: center;
  animation: ${$1} ${({$first:e})=>e?`170ms`:`110ms`} ease-out;
  background: ${({theme:e})=>e.color.surfaceRaised};
  border: 1px solid ${({$kind:e,theme:t})=>Q1(e)?t.color.good:t.color.accent};
  border-radius: ${({theme:e})=>e.radius.lg};
  box-shadow: 0 4px 18px #0003;
  color: ${({theme:e})=>e.color.text};
  display: flex;
  font-size: 0.84rem;
  font-weight: 700;
  gap: 0.45rem;
  line-height: 1.35;
  max-width: min(25rem, 100%);
  padding: 0.55rem 0.85rem;

  ${({$first:e,theme:t})=>e&&G`
    display: grid;
    font-family: ${t.font.display};
    font-size: clamp(1rem, 4.6vw, 1.25rem);
    gap: 0.45rem;
    justify-items: center;
    min-width: min(15rem, 100%);
    padding: 0.95rem 1.25rem;
    text-align: center;
  `}

  @media (prefers-reduced-motion: reduce) { animation: none; }
`,r0=K.span`
  color: ${({$kind:e,theme:t})=>Q1(e)?t.color.good:t.color.accent};
  ${({$first:e})=>e&&G`font-size: 1.5rem; line-height: 1; margin-bottom: 0.2rem;`}
`,i0=K.span`
  background: ${({theme:e})=>e.color.surfaceSunken};
  border-radius: 999px;
  display: block;
  height: 3px;
  margin-top: 0.4rem;
  overflow: hidden;
  width: 7.5rem;

  &::before {
    animation: ${e0} ${({$ms:e})=>e}ms ease-out both;
    background: ${({$kind:e,theme:t})=>Q1(e)?t.color.good:t.color.accent};
    content: '';
    display: block;
    height: 100%;
    transform-origin: left;
  }
  @media (prefers-reduced-motion: reduce) { &::before { animation: none; } }
`,a0={compile:`◈`,scaleUp:`↗`,overclock:`⚡`,purge:`▣`,reformat:`◫`,reboot:`⏻`},o0=e=>{let[t,n]=(0,W.useState)(null);return(0,W.useLayoutEffect)(()=>{if(!e)return;let t=()=>{let e=Array.from(document.querySelectorAll(`dialog[open]`)).at(-1);if(!e){n(null);return}let t=e.getBoundingClientRect();if(!t.width||!t.height){n(null);return}let r=Math.max(0,t.left),i=Math.max(0,window.innerWidth-t.right),a=Math.max(0,t.top),o=Math.max(0,window.innerHeight-t.bottom);n(t=>t?.node===e&&t.left===r&&t.right===i&&t.top===a&&t.bottom===o?t:{node:e,left:r,right:i,top:a,bottom:o})},r=new MutationObserver(t);return r.observe(document.body,{subtree:!0,childList:!0,attributes:!0,attributeFilter:[`open`]}),window.addEventListener(`resize`,t),t(),()=>{r.disconnect(),window.removeEventListener(`resize`,t)}},[e]),t},s0=({event:e,haptics:t})=>{let[n,r]=(0,W.useState)(null),i=o0(e),a=(0,W.useRef)(null);(0,W.useLayoutEffect)(()=>{if(!e)return;let t,n=()=>{let i=performance.now();if(document.visibilityState!==`visible`||i>=e.until){r(null);return}let a=Math.max(0,e.beats.findLastIndex(t=>i>=e.at+t.at));r({event:e,phase:a});let o=e.beats[a+1]?.at;t=window.setTimeout(n,Math.max(1,Math.ceil((o==null?e.until:e.at+o)-i)))},i=()=>{window.clearTimeout(t),r(null)},a=()=>{document.visibilityState!==`visible`&&i()};return n(),window.addEventListener(`pagehide`,i),document.addEventListener(`visibilitychange`,a),()=>{window.clearTimeout(t),window.removeEventListener(`pagehide`,i),document.removeEventListener(`visibilitychange`,a)}},[e]);let o=e&&n?.event===e?n.phase:-1,s=o>=0?e.beats[o]:null;if((0,W.useEffect)(()=>{!s||document.visibilityState!==`visible`||performance.now()>=e.until||(a.current?.event!==e||a.current.phase!==o)&&(a.current={event:e,phase:o},t&&performance.now()-(e.at+s.at)<=130&&Z1(s.pulse))},[s,e,o,t]),!s)return null;let c=o===e.beats.length-1&&e.delta>0?` · +${X(e.delta)} ${e.id===`purge`?`PP`:`Kernels`}`:``,l=i&&{left:i.left,right:i.right,top:e.scope?i.top:`auto`,bottom:i.bottom+(e.scope?0:12)},u=(0,J.jsx)(t0,{style:l??void 0,$first:!!e.scope,$kind:e.id,$phase:o,"data-manual-feedback":e.id,"data-first-manual-feedback":e.scope?`true`:void 0,children:(0,J.jsxs)(n0,{$first:!!e.scope,$kind:e.id,role:`status`,children:[(0,J.jsx)(r0,{$kind:e.id,$first:!!e.scope,"aria-hidden":`true`,children:a0[e.id]}),(0,J.jsxs)(`span`,{children:[s.text,c]}),e.scope&&(0,J.jsx)(i0,{$kind:e.id,$ms:(e.beats[o+1]?.at??e.until-e.at)-s.at,"aria-hidden":`true`})]},o)});return i?(0,L1.createPortal)(u,i.node):u},c0=Symbol(`tier balance feedback`),l0=e=>{if(!e[c0])return e;let{[c0]:t,...n}=e;return n},u0=3e3,d0=(e,t,n,r=!1,i=e,a=t,o=`factory`)=>{if(!i||!a||i.resources===a.resources)return t;let s=q.filter(({id:e})=>(i.resources?.[e]??0)===0&&(a.resources?.[e]??0)>0);if(!s.length)return t;let c=e[c0]?.scope===o?e[c0]:void 0,l={...c?.lastRefill},u=!1;for(let{id:e}of s)n-(l[e]??-1/0)>=u0&&(u=!0),l[e]=n;return{...t,[c0]:{scope:o,lastRefill:l,cue:u?{at:n,sharesTap:r}:c?.cue}}},f0=Symbol(`manual game feedback`),p0=e=>{if(!e[f0])return e;let{[f0]:t,...n}=e;return n},m0={compile:[{at:0,text:`Data Stream online`,pulse:`light`}],scaleUp:[{at:0,text:`Scale Up complete`,pulse:`medium`}],overclock:[{at:0,text:`Overclock engaged`,pulse:`medium`},{at:100,text:`Production resumed`,pulse:`light`}],purge:[{at:0,text:`Factory cleared`,pulse:`medium`},{at:170,text:`Purge Points awarded`,pulse:`light`}],reformat:[{at:0,text:`Foundry reformatted`,pulse:`heavy`}],reboot:[{at:0,text:`Restarting the system`,pulse:`heavy`},{at:200,text:`New era online`,pulse:`light`}]},h0={compile:{duration:780,scope:`compile`,beats:[{at:0,text:`Data Stream starting`,pulse:`light`},{at:285,text:`Data Stream online`}]},purge:{duration:900,scope:`factory`,beats:[{at:0,text:`Factory cleared`,pulse:`medium`},{at:410,text:`Purge Points awarded`,pulse:`light`}]},reboot:{duration:1450,scope:`reboot`,beats:[{at:0,text:`Restarting the system`,pulse:`heavy`},{at:750,text:`New era online`,pulse:`light`}]}},g0=e=>Math.max(e.purge?.count??0,e.achievements?.counters?.purges??0),_0=(e,t)=>{switch(e){case`compile`:return!t.intro?.mainGameUnlocked&&!t.achievements?.earned?.itCompiles&&!(t.achievements?.counters?.reformats>0);case`purge`:return g0(t)===0&&(t.era?.count??0)===0;case`reboot`:return(t.era?.count??0)===0;default:return!1}},v0=(e,t)=>{switch(e){case`purge`:return t.autoPurge!=null&&t.autoPurgeEnabled!==!1;case`overclock`:return!!t.autoOverclock&&t.autoOverclockEnabled!==!1;case`scaleUp`:return!!t.autoScaleUp&&t.autoScaleUpEnabled!==!1;default:return!1}},y0=(e,t,{at:n,visible:r,reducedMotion:i})=>a=>{let o=t(a);if(o===a||!r||!m0[e]||v0(e,a)||e===`purge`&&a.challenges?.active)return o;let s=a[f0];if(s&&n<s.until&&s.scope)return{...o,[f0]:s};let c=(!i&&_0(e,a)?h0[e]:void 0)??{duration:i?500:450,beats:i?[{...m0[e].at(-1),at:0,pulse:m0[e][0].pulse}]:m0[e]},l=n+c.duration;return{...o,[f0]:{id:e,at:n,until:l,beats:c.beats,scope:c.scope,reducedMotion:i,delta:e===`purge`?Math.max(0,(o.purge?.points??0)-(a.purge?.points??0)):e===`reboot`?Math.max(0,(o.eons?.balance??0)-(a.eons?.balance??0)):null}}},b0=(e,t,n)=>{let r=e[f0];return!n||!r||t>=r.until?null:r.scope??null},x0=5350,S0=800,C0={leave:1300,arrive:2030},w0=[{leave:C0.arrive+1020,arrive:C0.arrive+1450},{leave:C0.arrive+1590,arrive:C0.arrive+2020},{leave:C0.arrive+2160,arrive:C0.arrive+2590}],T0=e=>`${(e/x0*100).toFixed(6)}%`,E0=(e,t)=>`${T0(e)} { ${t} }`,D0=(e,t,n=!1)=>E0(e,`transform: scaleX(${t});${n?` animation-timing-function: linear;`:``}`),O0=e=>Mn`
  0%, 100% { inset-inline-start: 0; opacity: 0; }
  ${e.map(({leave:e,arrive:t})=>[E0(e-1,`inset-inline-start: 0; opacity: 0;`),E0(e,`inset-inline-start: 0; opacity: 1;`),E0(t,`inset-inline-start: calc(100% - 0.5625rem); opacity: 1;`),E0(t+1,`inset-inline-start: calc(100% - 0.5625rem); opacity: 0;`)].join(`
`)).join(`
`)}
`,k0=O0([C0]),A0=O0(w0),j0=Mn`
  ${D0(0,0,!0)}
  ${D0(S0,1)}
  ${D0(C0.leave,0)}
  ${D0(C0.arrive+250,0,!0)}
  ${D0(C0.arrive+800,1)}
  ${D0(x0,1)}
`,M0=Mn`
  ${D0(0,0)}
  ${D0(C0.arrive,1)}
  ${D0(x0,1)}
`,N0=Mn`
  0% { opacity: 0; }
  ${E0(C0.arrive,`opacity: 1;`)}
  100% { opacity: 1; }
`,P0=[.75,.57,.4,.23],F0=[0,.18,.35,.52],I0=(e,t)=>Mn`
  ${D0(0,t[0])}
  ${w0.map((n,r)=>D0(n[e],t[r+1])).join(`
`)}
  ${D0(x0,t.at(-1))}
`,L0=I0(`leave`,P0),R0=I0(`arrive`,F0),z0=K.figure`
  background: ${e=>e.theme.color.surface};
  border: 1px solid ${e=>e.theme.color.border};
  border-radius: ${e=>e.theme.radius.lg};
  color: ${e=>e.theme.color.text};
  margin: 0;
  padding: 0.75rem;
`,B0=K.figcaption`
  align-items: center;
  display: flex;
  flex-wrap: wrap;
  gap: 0.375rem;
  justify-content: space-between;
  margin-bottom: 0.1875rem;

  > span {
    font: 700 0.9375rem/1.15 ${e=>e.theme.font.display};
  }
`,V0=K.button`
  background: ${e=>e.theme.color.surfaceSunken};
  border: 1px solid ${e=>e.theme.color.border};
  border-radius: ${e=>e.theme.radius.md};
  color: ${e=>e.theme.color.text};
  cursor: pointer;
  font: inherit;
  font-size: 0.75rem;
  min-height: 2.75rem;
  padding-inline: 0.625rem;
  &:focus-visible { outline: 2px solid ${e=>e.theme.color.accent}; outline-offset: 2px; }

  @media (prefers-reduced-motion: reduce) { display: none; }
`,H0=K.div`
  --flow-delay: ${e=>e.$firstDisk?`-${S0}ms`:`0ms`};
  --flow-color: ${e=>e.$cache?e.theme.color.accent:e.theme.color.good};

  & + & {
    border-top: 1px solid ${e=>e.theme.color.border};
    margin-top: 0.625rem;
    padding-top: 0.625rem;
  }
`,U0=K.div`
  align-items: center;
  display: grid;
  gap: 0.4375rem;
  grid-template-columns: minmax(0, 1fr) minmax(1.5rem, 0.45fr) minmax(0, 1fr);
`,W0=K.div`
  background: ${e=>e.theme.color.surfaceSunken};
  border: 1px solid ${e=>e.theme.color.border};
  border-radius: ${e=>e.theme.radius.md};
  display: grid;
  gap: 0.375rem;
  min-width: 0;
  padding: 0.4375rem;

  strong {
    font-size: 0.75rem;
    line-height: 1.18;
  }
`,G0=K.span`
  background: ${e=>e.theme.color.surface};
  border: 1px solid ${e=>e.theme.color.border};
  border-radius: ${e=>e.theme.radius.pill};
  display: block;
  height: 0.5rem;
  overflow: hidden;
  position: relative;

  &::before {
    background: var(--flow-color);
    border-radius: inherit;
    content: '';
    inset: 0;
    position: absolute;
    transform: scaleX(var(--level-fill));
    transform-origin: left;
    [dir='rtl'] & { transform-origin: right; }
  }

  @media (prefers-reduced-motion: no-preference) {
    &::before {
      animation: ${e=>e.$cache?e.$source?L0:R0:e.$source?j0:M0}
        ${x0}ms steps(1, end) var(--flow-delay) both;
    }
  }
`,K0=K.span`
  align-items: center;
  color: var(--flow-color);
  display: flex;
  height: 1rem;
  margin-inline: -0.4375rem;
  position: relative;

  &::before { border-top: 1px dashed currentColor; content: ''; flex: 1; }
  &::after {
    background: currentColor;
    border-radius: 0.125rem;
    content: '';
    height: 0.4375rem;
    inset-inline-start: 0;
    opacity: 0;
    position: absolute;
    width: 0.5625rem;
  }

  @media (prefers-reduced-motion: no-preference) {
    &::after {
      animation: ${e=>e.$cache?A0:k0} ${x0}ms linear var(--flow-delay) both;
    }
  }
`,q0=K.span`
  border-bottom: 1px solid currentColor;
  border-inline-end: 1px solid currentColor;
  height: 0.375rem;
  transform: rotate(-45deg);
  width: 0.375rem;

  [dir='rtl'] & { transform: rotate(45deg); }
`,J0=K.span`
  @media (prefers-reduced-motion: no-preference) {
    animation: ${N0} ${x0}ms steps(1, end) var(--flow-delay) both;
  }
`,Y0=K.p`
  color: ${e=>e.theme.color.textMuted};
  font-size: 0.75rem;
  line-height: 1.4;
  && { margin: 0.375rem 0 0; }
`,X0=({from:e,to:t,rule:n,fromIcon:r,firstDisk:i=!1,cacheRoute:a=!1})=>(0,J.jsxs)(H0,{$firstDisk:i,$cache:a,"data-funding-route":a?`cache`:`disk`,children:[(0,J.jsxs)(U0,{children:[(0,J.jsxs)(W0,{children:[(0,J.jsxs)(`strong`,{children:[(0,J.jsxs)(`span`,{"aria-hidden":`true`,children:[r,` `]}),e]}),(0,J.jsx)(G0,{"aria-hidden":`true`,"data-funding-source":!0,$source:!0,$cache:a,style:{"--level-fill":a?P0.at(-1):1}})]}),(0,J.jsx)(K0,{"aria-hidden":`true`,"data-funding-track":!0,$cache:a,children:(0,J.jsx)(q0,{})}),(0,J.jsxs)(W0,{children:[(0,J.jsxs)(`strong`,{children:[a?(0,J.jsx)(`span`,{"aria-hidden":`true`,children:`+ `}):(0,J.jsx)(J0,{"aria-hidden":`true`,children:`✓ `}),t]}),(0,J.jsx)(G0,{"aria-hidden":`true`,"data-funding-destination":!0,$cache:a,style:{"--level-fill":a?F0.at(-1):1}})]})]}),(0,J.jsx)(Y0,{children:n})]});function Z0({firstDisk:e=!1}){let t=(0,W.useId)(),[n,r]=(0,W.useState)(0);return(0,J.jsxs)(z0,{"aria-labelledby":t,children:[(0,J.jsxs)(B0,{children:[(0,J.jsx)(`span`,{id:t,children:e?`First disk → Byte Factory`:`Storage → Factory`}),(0,J.jsxs)(V0,{"aria-label":`Replay Factory funding animation`,onClick:()=>r(e=>e+1),type:`button`,children:[(0,J.jsx)(`span`,{"aria-hidden":`true`,children:`↻ `}),`Replay`]})]}),(0,J.jsxs)(`div`,{children:[(0,J.jsx)(X0,{firstDisk:e,from:e?`Completed disk`:`Disk`,fromIcon:`💾`,to:e?`Byte Factory`:`Matching level`,rule:e?`Full disks can build Factory levels automatically.`:`Fills, completes the matching untouched level, then refills.`}),!e&&(0,J.jsx)(X0,{cacheRoute:!0,from:`Read Cache`,fromIcon:`▤`,to:`Level 1 units`,rule:`No disk ready? Cache adds units to Level 1 as it can afford them.`})]},n)]})}var Q0=K.div`
  display: flex;
  flex-direction: column;
  font-variant-numeric: tabular-nums;
  margin-inline: auto;
  max-width: 29rem;
  min-height: 100%;
  padding: calc(1.5rem + env(safe-area-inset-top))
    calc(1.1875rem + env(safe-area-inset-right))
    calc(1.25rem + env(safe-area-inset-bottom))
    calc(1.1875rem + env(safe-area-inset-left));
  width: 100%;
`,$0=K.span`
  align-items: center;
  align-self: flex-start;
  background: color-mix(in srgb, ${({theme:e})=>e.color.good} 10%, ${({theme:e})=>e.color.surface});
  border: 1px solid color-mix(in srgb, ${({theme:e})=>e.color.good} 30%, ${({theme:e})=>e.color.border});
  border-radius: ${({theme:e})=>e.radius.pill};
  color: ${({theme:e})=>e.color.good};
  display: inline-flex;
  font-size: 0.625rem;
  font-weight: 700;
  gap: 0.4375rem;
  letter-spacing: 0.12em;
  padding: 0.3125rem 0.6875rem;
  text-transform: uppercase;

  &::before {
    background: currentColor;
    border-radius: 50%;
    content: '';
    flex: 0 0 0.375rem;
    height: 0.375rem;
  }
`,ev=K.header`
  margin-block: 1.75rem 1.375rem;
`,tv=K.h2`
  font: 700 clamp(1.875rem, 9.75vw, 2.375rem)/1.04 ${({theme:e})=>e.font.display};
  letter-spacing: -0.036em;
  margin: 0 0 0.75rem;
  outline: none;
`,nv=K.p`
  color: ${({theme:e})=>e.color.textMuted};
  font-size: 0.875rem;
  line-height: 1.5;
  margin: 0;
`,rv=K.article`
  background: ${({theme:e})=>e.color.surface};
  border: 1px solid ${({theme:e})=>e.color.border};
  border-radius: ${({theme:e})=>e.radius.lg};
  padding: 0.8125rem 0.75rem;
`,iv=K.span`
  background: ${({theme:e})=>e.color.surfaceSunken};
  border-radius: ${({theme:e})=>e.radius.md};
  display: grid;
  font-size: 1.1875rem;
  height: 2.375rem;
  place-items: center;
  width: 2.375rem;
`,av=K.footer`
  margin-top: auto;
  padding-top: 1.1875rem;

  button { min-height: 2.9375rem; width: 100%; }
  small {
    color: ${({theme:e})=>e.color.textMuted};
    display: block;
    font-size: 0.625rem;
    margin-top: 0.4375rem;
    text-align: center;
  }
`,ov=K.div`
  display: grid;
  gap: 0.75rem;
`,sv=K($0)`
  justify-self: start;
`,cv=K(ev)`
  margin: 0;
`,lv=K(tv)`
  font-size: clamp(1.375rem, 6.5vw, 1.875rem);
  margin-block-end: 0.375rem;
`,uv=K(av)`
  display: grid;
  gap: 0.5rem;
  margin: 0;
  padding: 0;
`,dv=({copyId:e,heading:t,onAcknowledge:n,purchase:r,title:i,titleId:a})=>(0,J.jsxs)(ov,{children:[(0,J.jsx)(sv,{children:`First disk complete`}),(0,J.jsxs)(cv,{children:[(0,J.jsx)(lv,{id:a,ref:t,tabIndex:-1,children:i}),(0,J.jsx)(nv,{id:e,children:`Your disk unlocked the Factory. KB units make Bytes for your next buy.`})]}),(0,J.jsx)(Z0,{firstDisk:!0}),(0,J.jsxs)(uv,{children:[r&&(0,J.jsxs)(aa,{disabled:!r.canBuy,onClick:r.onBuy,type:`button`,variant:`primary`,children:[`Buy 1 KB unit · `,r.cost]}),(0,J.jsxs)(aa,{onClick:n,type:`button`,variant:r?.canBuy?`ghost`:`primary`,children:[`Open Byte Factory `,(0,J.jsx)(`span`,{"aria-hidden":`true`,children:`→`})]})]})]}),fv=K($0)`
  background: color-mix(in srgb, ${({theme:e})=>e.color.accent} 8%, ${({theme:e})=>e.color.surface});
  border-color: color-mix(in srgb, ${({theme:e})=>e.color.accent} 25%, ${({theme:e})=>e.color.border});
  color: ${({theme:e})=>e.color.accent};
`,pv=K(tv)`
  margin-top: 0.75rem;
  overflow-wrap: anywhere;
`,mv=K.div`
  display: grid;
  gap: 0.5625rem;
`,hv=K.p`
  background: ${({theme:e})=>e.color.surfaceSunken};
  border-inline-start: 2px solid ${({theme:e})=>e.color.accent};
  color: ${({theme:e})=>e.color.text};
  font: 0.8rem/1.5 ${({theme:e})=>e.font.mono};
  margin: 0;
  overflow-wrap: anywhere;
  white-space: pre-line;
`,gv=K(rv)`
  background: ${({theme:e})=>e.color.surfaceSunken};

  p { padding-inline-start: 0.625rem; }
`,_v=({body:e,copyId:t,finishLabel:n,heading:r,icon:i,index:a,onAction:o,openingFinale:s,title:c,titleId:l,total:u})=>{let d=s?`Continue`:a===u-1?n:`Next`;return(0,J.jsxs)(Q0,{children:[(0,J.jsx)(fv,{children:`The Last Bit`}),(0,J.jsxs)(ev,{children:[(0,J.jsx)(iv,{"aria-hidden":`true`,children:i}),(0,J.jsx)(pv,{id:l,ref:r,tabIndex:-1,children:c})]}),(0,J.jsx)(mv,{id:t,children:e.split(`

`).map((e,t)=>e.includes(`
`)?(0,J.jsx)(gv,{children:(0,J.jsx)(hv,{children:e})},t):(0,J.jsx)(rv,{children:(0,J.jsx)(nv,{children:e})},t))}),(0,J.jsxs)(av,{children:[(0,J.jsxs)(aa,{onClick:o,"aria-label":d,type:`button`,variant:`primary`,children:[d,` `,(0,J.jsx)(`span`,{"aria-hidden":`true`,children:`→`})]}),(s||u>1)&&(0,J.jsx)(`small`,{children:s?`Final scene`:`Scene ${a+1} of ${u}`})]})]})},vv=Mn`
  0% { inset-inline-start: 0; opacity: 0; }
  15%, 85% { opacity: 1; }
  100% { inset-inline-start: calc(100% - 0.375rem); opacity: 0; }
`,yv=Mn`
  0%, 100% { box-shadow: none; }
  25% { box-shadow: inset 0 0 0 1px var(--guide-signal); }
`,bv=Mn`
  from { transform: scaleX(0); }
  to { transform: scaleX(var(--guide-fill)); }
`,xv=K.div`
  background: ${e=>e.theme.color.surface};
  border: 1px solid ${e=>e.theme.color.border};
  border-radius: ${e=>e.theme.radius.lg};
  margin-top: 0.75rem;
  overflow: hidden;
  padding: 0.5rem;
  --guide-signal: ${e=>e.theme.color.accent};
`,Sv=K.div`
  display: flex;
  justify-content: flex-end;
`,Cv=K.button`
  background: none;
  border: 0;
  border-radius: ${e=>e.theme.radius.md};
  color: ${e=>e.theme.color.textMuted};
  cursor: pointer;
  font: inherit;
  font-size: 0.75rem;
  min-height: 2.75rem;
  padding-inline: 0.625rem;
  &:focus-visible { outline: 2px solid ${e=>e.theme.color.accent}; }
  @media (prefers-reduced-motion: reduce) { display: none; }
`,wv=K.div`
  display: grid;
  gap: 0.5rem;
`,Tv=K.div`
  display: grid;
  gap: ${e=>e.$choices?`0.375rem`:0};
  grid-template-columns: ${e=>e.$choices?`repeat(${e.$count}, minmax(0, 1fr))`:Array.from({length:e.$count*2-1},(e,t)=>t%2?`clamp(0.75rem, 5vw, 2rem)`:`minmax(0, 1fr)`).join(` `)};
`,Ev=K.div`
  align-content: start;
  background: ${e=>e.theme.color.surfaceSunken};
  border: 1px solid ${e=>e.theme.color.border};
  border-radius: ${e=>e.theme.radius.md};
  display: grid;
  gap: 0.25rem;
  min-width: 0;
  overflow-wrap: anywhere;
  padding: 0.4375rem 0.375rem;
  text-align: center;

  > span:first-child { font-size: 1.125rem; line-height: 1.2; }
  strong { font-size: 0.75rem; line-height: 1.15; }
  small { color: ${e=>e.theme.color.textMuted}; font-size: 0.6875rem; line-height: 1.25; }

  @media (prefers-reduced-motion: no-preference) {
    animation: ${yv} 0.55s ease-out var(--guide-beat) both;
  }
`,Dv=K.span`
  background: ${e=>e.theme.color.surface};
  border: 1px solid ${e=>e.theme.color.border};
  border-radius: ${e=>e.theme.radius.pill};
  display: block;
  height: 0.375rem;
  margin-top: 0.1875rem;
  overflow: hidden;

  &::before {
    background: var(--guide-signal);
    content: '';
    display: block;
    height: 100%;
    transform: scaleX(var(--guide-fill));
    transform-origin: left;
    [dir='rtl'] & { transform-origin: right; }
  }

  @media (prefers-reduced-motion: no-preference) {
    &::before { animation: ${bv} 0.35s ease-out var(--guide-beat) both; }
  }
`,Ov=K.span`
  align-self: center;
  color: var(--guide-signal);
  position: relative;
  text-align: center;

  &::after {
    background: currentColor;
    border-radius: 0.0625rem;
    content: '';
    height: 0.375rem;
    inset-block-start: 35%;
    opacity: 0;
    position: absolute;
    width: 0.375rem;
  }
  @media (prefers-reduced-motion: no-preference) {
    &::after { animation: ${vv} 0.5s linear var(--guide-beat) both; }
  }
`,kv=630,Av=500;function jv({rows:e}){let[t,n]=(0,W.useState)(0);return(0,J.jsxs)(xv,{"data-mechanic-visual":!0,children:[(0,J.jsx)(Sv,{children:(0,J.jsxs)(Cv,{type:`button`,"aria-label":`Replay mechanic animation`,onClick:()=>n(e=>e+1),children:[(0,J.jsx)(`span`,{"aria-hidden":`true`,children:`↻ `}),`Replay`]})}),(0,J.jsx)(wv,{"aria-hidden":`true`,children:e.map(({nodes:e,choices:t},n)=>(0,J.jsx)(Tv,{$choices:t,$count:e.length,children:e.flatMap(({icon:e,title:r,detail:i,fill:a},o)=>{let s=250+n*300+(t?0:o*kv),c=(0,J.jsxs)(Ev,{style:{"--guide-beat":`${s}ms`},children:[(0,J.jsx)(`span`,{children:e}),(0,J.jsx)(`strong`,{children:r}),i&&(0,J.jsx)(`small`,{children:i}),a!=null&&(0,J.jsx)(Dv,{style:{"--guide-fill":a}})]},r);return o&&!t?[(0,J.jsx)(Ov,{style:{"--guide-beat":`${s-Av}ms`},children:`→`},`link-${r}`),c]:[c]})},n))},t)]})}var Mv=`🏷️`,Nv=Object.freeze([`⬡`,`🔋`,`🧩`,`🕸️`,`▦`,`🧵`,`☁️`,`🏢`,`🖥️`,`👑`]),Pv={burst:{icon:`💥`,label:`Turbo`},standard:{icon:`⏱️`,label:`Balanced`},sustain:{icon:`🍃`,label:`Eco`}},Fv=e=>eu(e).replace(/ 0[ms]$/,``),Iv=(e,t=`symbol`)=>e<=1?q[0][t]:`${q[0][t]}–${q[Math.min(e,q.length)-1][t]}`,Lv=K(aa)`
  font-size: 0.78em;
  padding: 0.35em 0.6em;
  flex: 0 0 auto;
`,Rv=K.div`
  display: flex;
  align-items: stretch;
  gap: ${e=>e.theme.space.xs};
  width: 100%;
`,zv=`2.8em`,Bv=K(Lv)`
  flex: 0 0 ${zv};
  width: ${zv};
  min-width: 0;
  padding-left: 0;
  padding-right: 0;
`,Vv=K.span`
  font-size: 0.78em; /* same em as CompactButton, so the widths match */
  flex: 0 0 ${zv};
  width: ${zv};
`,Hv=K.div`
  display: flex;
  flex-direction: column;
  gap: ${e=>e.theme.space.xs};
  width: 100%;
`,Uv=K.div`
  flex: 1 1 auto;
  min-width: 0;
  display: grid;
  grid-template-columns: minmax(max-content, 1fr) minmax(0, auto) minmax(max-content, 1fr);
  align-items: center;
  gap: ${e=>e.theme.space.sm};
  padding: 0.45em 0.75em;
  border-radius: ${e=>e.theme.radius.sm};
  border: 1px solid ${e=>e.theme.color.warn};
  background: linear-gradient(
    to right,
    color-mix(in srgb, ${e=>e.theme.color.warn} 28%, transparent) ${e=>e.$fill}%,
    ${e=>e.theme.color.surfaceRaised} ${e=>e.$fill}%
  );
  color: ${e=>e.theme.color.text};
  font-size: 0.85em;
  font-variant-numeric: tabular-nums;
  opacity: ${e=>e.$waiting?.7:1};
`,Wv=K.span`
  color: ${e=>e.theme.color.textMuted};
  text-align: left;
  white-space: nowrap;
`,Gv=K.span`
  font-weight: 700;
  min-width: 0;
  overflow: hidden;
  text-align: center;
  text-overflow: ellipsis;
  white-space: nowrap;
`,Kv=K.span`
  color: ${e=>e.theme.color.textMuted};
  text-align: right;
  white-space: nowrap;
`,qv=K.div`
  display: flex;
  flex-direction: column;
  gap: ${e=>e.theme.space.xs};
  width: 100%;
`,Jv=e=>{let t=[];for(let n of e){let e=t[t.length-1];e&&e.tierIndex===n?e.count+=1:t.push({tierIndex:n,count:1})}return t},Yv=({lane:e,state:t,actions:n})=>{let{type:r,queue:i,remainingSeconds:a}=e,o=Pv[r]??{icon:`⚡`,label:r},s=lg(r,i[0]),c=cg(r,i[0]),l=Jv(i),u=l.length-1;return(0,J.jsx)(Hv,{role:`group`,"aria-label":`${o.label} boost controls`,children:l.map((e,i)=>{let l=i>0,d=e.count*s,f=l?d:a+(e.count-1)*s,p=d>0?Math.min(100,f/d*100):0,m=Iv(e.tierIndex);return(0,J.jsxs)(Rv,{children:[i===u?Cg(t,r)?(0,J.jsx)(Bv,{"aria-label":`pop one queued ${o.label} compute boost`,onClick:()=>n.reclaimComputeBoost(r),title:`Pop: refund the last queued boost`,type:`button`,variant:`neutral`,children:(0,J.jsx)(la,{children:`↩`})}):(0,J.jsx)(Bv,{"aria-label":`forfeit the ${o.label} compute boost with no refund`,disabled:!Tg(t,r),onClick:()=>{window.confirm(`Forfeit the ${o.label} boost with no refund?`)&&n.forfeitComputeBoost(r)},title:`Forfeit: end the boost now with no refund — asks for confirmation`,type:`button`,variant:`danger`,children:(0,J.jsx)(la,{children:`✕`})}):(0,J.jsx)(Vv,{"aria-hidden":`true`}),(0,J.jsxs)(Uv,{"aria-label":l?`queued ${o.label} compute boost ${m}`:`active ${o.label} compute boost`,$fill:p,$waiting:l,title:`${o.label} boost ${l?`queued`:`active`}: ×${c} production on ${Iv(e.tierIndex,`name`)}, ${eu(f)}${l?` once it starts`:` left`}`,children:[(0,J.jsx)(Wv,{children:`${e.count}x`}),(0,J.jsx)(Gv,{children:`${m} ${o.icon} ×${c}`}),(0,J.jsx)(Kv,{children:eu(f)})]}),i===0?(0,J.jsx)(Bv,{"aria-label":`stack the ${o.label} compute boost`,disabled:!xg(t,r),onClick:()=>n.stackComputeBoost(r),title:`Queue another ${Fv(s)} ${o.label} boost — up to 10x`,type:`button`,variant:`prestige`,children:(0,J.jsx)(la,{children:`+`})}):(0,J.jsx)(Vv,{"aria-hidden":`true`})]},`${e.tierIndex}-${i}`)})})},Xv=({state:e,actions:t,tierIndex:n})=>{let r=dg(e.intro??{}).filter(e=>n==null||e.queue[0]===n);return r.length===0?null:(0,J.jsx)(qv,{role:`group`,"aria-label":`active boost controls`,children:r.map(n=>(0,J.jsx)(Yv,{lane:n,state:e,actions:t},n.type))})},$=(e,t,n,r)=>({icon:e,title:t,detail:n,fill:r}),Zv=(...e)=>({nodes:e}),Qv=(...e)=>({choices:!0,nodes:e}),$v=(...e)=>e,ey=e=>{let{icon:t,label:n}=Pv[e],{multiplier:r,durationSeconds:i}=Xr[e];return $(t,n,`×${r} · ${Fv(i)}`)},ty={byteFoundry:[$v(Zv($(`01`,`8 bits`),$(`🔥`,`Compile`),$(`▤`,`Data Stream`,`Fills on its own`,.85))),$v(Zv($(`▤`,`Data Stream`,`Bits drawn as it runs`,.65),$(`⚙`,`Upgrade`,`No up-front cost`,1)),Qv($(`▣`,`Capacity`,`Stores more`),$(`⚡`,`Bitrate`,`Fills faster`)))],storage:[$v(Zv($(`▤`,`Staging`,`Pool data`,.65),$(`⚙`,`Provision Disk`,`Builds over time`,1),$(`💾`,`First disk`,`Fills on its own`,1))),$v(Qv($(`👆`,`Ping pool`,`Faster transfers`,.85),$(`💾`,`Tap empty disk`,`Fill this one first`,1)))],poolSpeed:[$v(Qv($(`🔗`,`Follow Data Stream`),$(`🎚`,`Set pool speed`)),Zv($(`⚡`,`At higher speed`,`Fast start`,.72),$(`🐢`,`Near full`,`Slower finish`,1)))],accelerate:[$v(Zv($(`01`,`Factory Bytes`),$(`⚡`,`Accelerate`),$(`▥`,`All Factory tiers`,`Produce faster`,.9)))],scaleUp:[$v(Zv($(`✓`,`Required levels`,`See the Scale Up card`,1),$(`↻`,`Scale Up`,`Factory restarts`),$(`📈`,`×2 production`,`Next tier, if available`,.85)))],overclock:[$v(Zv($(`✓`,`Final tier levels`,`Complete the target`,1),$(`↻`,`Overclock`,`Factory restarts`),$(`⚡`,`Accelerate`,`Stronger future buys`,.92)))],power:[$v(Zv($(`💧`,`Data Lake`,`Stored data`,.8),$(Nv[0],`Cells`,`First Power unit`),$(`⚡`,`Boost or charge`,`Spend or tier up`))),$v(Zv($(Nv[0],`8 matching units`),$(`🔌`,`Charge up`),$(Nv[1],`Next tier`)),Zv($(`⚙`,`Build Charger`),$(`🤖`,`Auto-charge`,`Firmware → Automation`)))],boosts:[$v(Qv(ey(`burst`),ey(`standard`),ey(`sustain`)),Zv($(`🔋`,`Higher Power tiers`),$(`▥`,`Wider coverage`,`Factory and Foundry`)))],dataLakes:[$v(Zv($(`💾`,`First pool disk`),$(`💧`,`Data Lake`,`Small disks combine`,.75),$(Mv,`Tap price`,`Stored data → Power`,1)))],tapeDrives:[$v(Zv($(`▥`,`350 staged`,`1,000-unit bar`,.35),$(Mv,`Booster costs 345`),$(`▥`,`5 stays staged`)),Zv($(`📼`,`Tape Drives`),$(`✓`,`Still whole`,`Separate from staging`)))],googol:[$v(Zv($(`10¹⁰⁰`,`Googol`,`Reach the target`,1),$(`💿`,`Purge opens`),$(`🏁`,`Milestones`,`See the next goal`)))],prestigeLadder:[$v(Qv($(`📈`,`Scale Up`,`Production + tier`),$(`⚡`,`Overclock`,`Stronger Accelerate`),$(`💿`,`Purge`,`Points for upgrades`)))],purge:[$v(Zv($(`▥`,`Factory`,`Restarts`),$(`💿`,`Purge`,`You choose when`),$(`✦`,`Purge Points`,`Lasting Firmware upgrades`)),Zv($(`🔥`,`Foundry`),$(`✓`,`Keeps producing`,void 0,.8)))],firmware:[$v(Zv($(`✦`,`1 PP`),$(`🔧`,`Firmware → Prestige`),$(`⚡`,`Speed bonus`,`Grows with Purges`,.85)))],autobuyerJumpStart:[$v(Zv($(`🤖`,`Autobuyer on`,`Tier not bought yet`),$(`⚡`,`First generator`,`As soon as you can afford it`),$(`◷`,`Next buy`,`Normal wait`)))],scaleUpHeadStart:[$v(Zv($(`✦`,`30 PP`,`First upgrade`),$(`↻`,`Next Factory run`,`Current run unchanged`),$(`⏩`,`1 Scale Up done`,`Production bonus included`)))],purgeDividend:[$v(Zv($(`💿`,`Best Purge rate`,`PP per second`),$(`🔧`,`Purge Dividend`,`16 Purges → free 10%`),$(`✦`,`Earn PP`,`Every shortest-Purge interval`)),Zv($(`◷`,`Shorter interval`),$(`✦`,`Smaller payouts`,`Same PP per second`)))],tierAutobuyers:[$v(Zv($(`💿`,`Purge milestones`),$(`🤖`,`Autobuyers`,`Firmware → Automation`)),Zv($(`🏁`,`Factory challenges`),$(`⚡`,`Autobuyer upgrades`,`Faster buys`,.9)))],buyMax:[$v(Zv($(`🔧`,`Firmware → Prestige`),$(`🛒`,`Purchasing → Buy max`,`All affordable levels`,1)),Zv($(`01`,`Bits mode`),$(`＋`,`One unit per Buy`)))],factoryChallenges:[$v(Zv($(`↻`,`Restart Factory`,`A special rule`),$(`🏁`,`Beat the goal`,void 0,1),$(`⚡`,`Autobuyer speed upgrade`)))],trials:[$v(Qv($(`◷`,`Daily`),$(`◴`,`Weekly`),$(`◉`,`Monthly`)),Zv($(`🏁`,`Play alongside main game`),$(`🏆`,`Win rewards`),$(`🔥`,`Daily streak`,`Speed bonus`)))],compute:[$v(Zv($(`✦`,`100 PP opens Compute`),$(`▤`,`Compute tiers`,`Make Flops`,.8),$(`📈`,`Factory boost`)))],sleep:[$v(Zv($(`💤`,`Away`),$(`◷`,`Catch up on return`,`${li*100}% for longer absences`,li),$(`🔧`,`Sleep mode cap`,`Firmware → More time`)))],achievements:[$v(Zv($(`◎`,`Reach a goal`,void 0,.85),$(`⭐`,`Earn stars`),$(`🎁`,`Some give bonuses`,`More groups unlock`)))],reboot:[$v(Zv($(`◈`,`Current era`),$(`⏻`,`Start a new era`,`Only when you confirm`),$(`✦`,`Kernels`,`Upgrades survive Reboots`)))],rewardedAds:[$v(Qv($(`▶`,`Watch if offered`,`100% Sleep progress`,1),$(`☑`,`Ad-free: tap`,`100% Sleep progress`,1),$(`→`,`Leave as-is`,`${li*100}% Sleep progress`,li)))],store:[$v(Qv($(`🧪`,`Sandbox`),$(`💤`,`Sleep mode`),$(`♡`,`About → Support TENS`)),Zv($(`☑`,`Already purchased?`),$(`↻`,`Settings → Restore purchases`)))],cloudSave:[$v(Zv($(`☁`,`Cloud backup`,`Sign in & upload`),$(`📱`,`Another device`,`Sign in & restore`),$(`✓`,`Continue your progress`)))]},ny=K.dialog`
  background: ${({theme:e})=>e.color.surfaceRaised};
  border: 1px solid ${({theme:e})=>e.color.border};
  border-radius: ${({theme:e})=>e.radius.lg};
  color: ${({theme:e})=>e.color.text};
  inset: auto 0 calc(${({theme:e})=>e.space.md} + env(safe-area-inset-bottom));
  margin: 0 auto;
  max-height: min(34rem, calc(100dvh - 2rem - env(safe-area-inset-bottom) - env(safe-area-inset-top)));
  max-width: calc(100% - 2rem - env(safe-area-inset-left) - env(safe-area-inset-right));
  overflow: auto;
  overscroll-behavior: contain;
  padding: ${({theme:e})=>e.space.lg};
  width: 27rem;

  ${({$full:e,$chapter:t,theme:n})=>e&&G`
    background: ${t?n.color.page:`radial-gradient(ellipse at 50% 0%, ${n.color.surfaceRaised}, ${n.color.page} 72%)`};
    border: 0;
    border-radius: 0;
    box-sizing: border-box;
    height: 100dvh;
    inset: 0;
    margin: 0;
    max-height: none;
    max-width: none;
    padding: 0;
    width: 100%;

    &[open] { display: flex; }
  `}

  ${({$factoryChain:e})=>e&&G`
    box-sizing: border-box;
    height: fit-content;
    inset: env(safe-area-inset-top) env(safe-area-inset-right) env(safe-area-inset-bottom) env(safe-area-inset-left);
    margin: auto;
  `}

  &::backdrop {
    background: color-mix(in srgb, ${({theme:e})=>e.color.page} 68%, transparent);
  }
`,ry=K.div`
  margin: auto;
  max-width: 36rem;
  padding: calc(clamp(1.5rem, 6vh, 4rem) + env(safe-area-inset-top))
    calc(1.25rem + env(safe-area-inset-right))
    calc(1.5rem + env(safe-area-inset-bottom))
    calc(1.25rem + env(safe-area-inset-left));
  width: 100%;
`,iy=K.div`
  color: ${({theme:e})=>e.color.textMuted};
  font-family: ${({theme:e})=>e.font.mono};
  font-size: 0.75rem;
  letter-spacing: 0.12em;
  margin-bottom: 1rem;
  text-transform: uppercase;
`,ay=K.p`
  background: ${({theme:e})=>e.color.surfaceSunken};
  border-inline-start: 2px solid ${({theme:e})=>e.color.accent};
  color: ${({theme:e})=>e.color.text};
  font: 0.85rem/1.6 ${({theme:e})=>e.font.mono};
  margin: 0;
  overflow-wrap: anywhere;
  padding: 0.55rem 0.8rem;
  white-space: pre-line;
`,oy=K.div`
  display: grid;
  gap: 0.75rem;
`,sy=K.span`
  align-items: center;
  background: ${({theme:e})=>e.color.surfaceSunken};
  border-radius: ${({theme:e})=>e.radius.md};
  display: inline-flex;
  font-size: ${({theme:e})=>e.type.scale.lg.size};
  height: 2.5rem;
  justify-content: center;
  width: 2.5rem;
`,cy=K.h2`
  font-family: ${({theme:e})=>e.font.display};
  font-size: ${({$full:e,theme:t})=>e?`clamp(1.65rem, 6vw, 2.7rem)`:t.type.scale.lg.size};
  margin: ${({theme:e})=>e.space.md} 0 ${({theme:e})=>e.space.xs};
  outline: none;
`,ly=K.p`
  color: ${({theme:e})=>e.color.textMuted};
  line-height: 1.5;
  margin: 0;
`,uy=K.p`
  clip-path: inset(50%);
  height: 1px;
  margin: -1px;
  overflow: hidden;
  position: absolute;
  white-space: nowrap;
  width: 1px;
`,dy=K.div`
  display: flex;
  gap: ${({theme:e})=>e.space.xs};
  margin-top: ${({theme:e})=>e.space.md};
`,fy=K.span`
  background: ${({theme:e,$current:t})=>t?e.color.accent:e.color.border};
  border-radius: ${({theme:e})=>e.radius.pill};
  height: 0.375rem;
  width: ${({$current:e})=>e?`1rem`:`0.375rem`};
`,py=K.div`
  display: flex;
  flex-wrap: wrap;
  gap: ${({theme:e})=>e.space.xs};
  margin-top: ${({theme:e})=>e.space.md};

  > button:last-child {
    margin-inline-start: auto;
  }
`,my=({guide:e,factoryPurchase:t,initialIndex:n=0,onAcknowledge:r,onAdvance:i})=>{let a=(0,W.useRef)(null),o=(0,W.useRef)(null),s=(0,W.useId)(),c=(0,W.useId)(),[l,u]=(0,W.useState)(n),{title:d,body:f,icon:p,openingFinale:m}=e.steps[l],h=!!(e.firstRunOnly||m),g=e.layout===`factoryChain`,_=e.presentation===`full`&&!g,v=l===e.steps.length-1,y=ty[e.id]?.[l];(0,W.useLayoutEffect)(()=>{let e=a.current,t=document.activeElement;return typeof e.showModal==`function`?e.showModal():e.setAttribute(`open`,``),()=>{typeof e.close==`function`?e.close():e.removeAttribute(`open`),t?.isConnected&&(e.contains(document.activeElement)||document.activeElement===document.body)&&t.focus()}},[]),(0,W.useLayoutEffect)(()=>{a.current.scrollTop=0,o.current.focus()},[l]);let b=e=>{if(e.key===`Escape`&&(e.preventDefault(),e.stopPropagation()),e.key!==`Tab`)return;let t=Array.from(a.current.querySelectorAll(`button:not(:disabled)`)).filter(e=>e.getClientRects().length>0),n=t[0],r=t.at(-1);e.shiftKey&&(document.activeElement===n||document.activeElement===o.current)?(e.preventDefault(),r.focus()):!e.shiftKey&&document.activeElement===r&&(e.preventDefault(),n.focus())},x=()=>{let e=l+1;u(e),i?.(e)},S=!g&&!h&&(0,J.jsxs)(J.Fragment,{children:[_&&(0,J.jsx)(iy,{children:`TENS / Field guide`}),(0,J.jsx)(sy,{"aria-hidden":`true`,children:p}),(0,J.jsx)(cy,{$full:_,id:s,ref:o,tabIndex:-1,children:d}),y?(0,J.jsxs)(J.Fragment,{children:[(0,J.jsx)(uy,{id:c,children:f}),(0,J.jsx)(jv,{rows:y},l)]}):_?(0,J.jsx)(oy,{id:c,children:f.split(`

`).map((e,t)=>e.includes(`
`)?(0,J.jsx)(ay,{children:e},t):(0,J.jsx)(ly,{children:e},t))}):(0,J.jsx)(ly,{id:c,children:f}),e.steps.length>1&&(0,J.jsx)(dy,{"aria-label":`Step ${l+1} of ${e.steps.length}`,role:`img`,children:e.steps.map((e,t)=>(0,J.jsx)(fy,{$current:l===t},e.title))}),(0,J.jsx)(py,{children:(0,J.jsx)(aa,{onClick:v?r:x,type:`button`,variant:`primary`,children:v?e.finishLabel??`Got it`:`Next`})})]});return(0,J.jsx)(ny,{$chapter:h,$factoryChain:g,$full:_,"aria-describedby":c,"aria-labelledby":s,"aria-modal":`true`,"data-guide-sheet":!0,"data-guide-presentation":_?`full`:`sheet`,onCancel:e=>e.preventDefault(),onKeyDown:b,ref:a,role:`dialog`,children:g?(0,J.jsx)(dv,{copyId:c,heading:o,onAcknowledge:r,purchase:t,title:d,titleId:s}):h?(0,J.jsx)(_v,{body:f,copyId:c,heading:o,icon:p,index:l,openingFinale:m,title:d,titleId:s,finishLabel:e.finishLabel,onAction:v?r:x,total:e.steps.length}):_?(0,J.jsx)(ry,{children:S}):S})},hy={"overview section":null,"byte foundry section":null,"sleep mode section":null,"milestones section":{kind:`googolReached`},"storage section":{kind:`storageUnlocked`},"scale up section":{kind:`scaleUpRevealed`},"accelerate section":{kind:`accelerateUnlocked`},"overclock section":{kind:`anyOf`,conditions:[{kind:`tierPurchased`,tierId:`tier10`},{kind:`achievementEarned`,id:`tier10Bought`}]},"power section":{kind:`anyOf`,conditions:[{kind:`powerPageUnlocked`},{kind:`achievementEarned`,id:`powerUser`}]},"prestige section":{kind:`googolReached`},"prestige ladder section":{kind:`googolReached`},"factory challenges section":{kind:`challengesPageUnlocked`},"tier autobuyers section":{kind:`lifetimePurges`,min:1},"compute flops section":{kind:`computeFlopsPageUnlocked`},"reboot section":{kind:`rebootReached`},"achievements section":{kind:`storageUnlocked`}},gy=`0.47.0`,_y={kind:`always`},vy={kind:`byteCreated`},yy={kind:`lifetimePurges`,min:1};hy[`power section`];var by=(e,t,n)=>({title:e,body:t,icon:n}),xy={id:`lastBit`,introducedIn:`0.51.0`,updatedIn:`0.51.0`,page:`foundry`,manualSection:`overview section`,priority:1e3,trigger:_y,firstRunOnly:!0,previewOnly:!0,presentation:`full`,finishLabel:`Take the shift`,steps:[by(`No response`,`The machine had been silent for so long that the night shift stopped logging it as a fault. Then, at 03:17, a light came on behind the glass.

ARCHIVE UNREADABLE
SURVIVORS: 1 BIT

The incident report called this “better than zero.” It was the only part of the report anyone agreed on.`,`📟`),by(`The smallest possible reply`,`A bit couldn’t tell you who built the machine, what it had been counting, or why someone had left in such a hurry. But the bit was a 1.

Someone, somewhere, had answered yes. The machine had lost the question.`,`01`),by(`A very small Foundry`,`Under the console sat a workbench labelled BYTE FOUNDRY. Its manual had been stripped for parts. Somebody had pencilled a note on the cover:

If the big machine won’t start, build a smaller machine that will.

Beside it was a single button. The label had worn down to four letters: PING.`,`🔥`),by(`A note from the night shift`,`Beyond the workbench were ten dark inspection windows. You could just make out a production line behind the first. The others were too far away to see.

A note was stuck to the glass: If a machine further down the line starts up before you’ve built it, don’t panic. It did that to me too.

There was no signature. On the back, someone had written your shift number.`,`▤`),by(`Awaiting operator`,`The console flickered again.

ESTIMATED REPAIR TIME: OUT OF RANGE
OPERATOR PRESENT. THAT HELPS.

For the first time all night, the machine was waiting for something it couldn’t do by itself.`,`⏻`)]},Sy=2,Cy={...xy,steps:[by(`An answer`,`The night shift had stopped logging the silence. Now the console had answered, and nobody was here to hear it but you.

Then the screen went dark again. The workbench beside it stayed lit.`,`📟`),by(`The workbench`,`Someone had left a note on the workbench: If the big machine won’t start, build a smaller one that will.

There was no signature. On the back, someone had written your shift number.`,`🔥`)]},wy={...by(`Company at last`,`You took your hand off the button. The counter kept moving.

You turned over the note and wrote beneath your shift number: “It’s still running.”

For the first time all night, you weren’t the only one on shift.`,`◈`),openingFinale:!0},Ty=e=>e===Sy?Cy:xy,Ey=(e,t)=>Number.isInteger(e)&&e>=0&&e<Ty(t).steps.length,Dy=e=>!e?.seen?.lastBit&&(!Ey(e?.openingScene,e?.openingVersion)||e.openingScene===0&&e.openingVersion===Sy),Oy=(e,t)=>{if(t?.id===`lastBit`&&Ey(e.guides?.openingScene,e.guides?.openingVersion))return Ty(e.guides.openingVersion);if(t?.id===`byteFoundry`&&Ly(e,`lastBit`)){let e=by(`Upgrade the Data Stream`,`Upgrade Capacity stores more bits. Upgrade Bitrate makes them arrive faster. Either upgrade draws bits from the Data Stream until its bar fills; there’s no up-front payment.`,`⚡`);return{...t,steps:[wy,e]}}return t},ky=`openingPrelude`,Ay=[Cy,{id:ky,introducedIn:`0.57.0`,updatedIn:`0.57.0`,page:`foundry`,manualSection:`overview section`,priority:1e3,trigger:_y,firstRunOnly:!0,previewOnly:!0,presentation:`full`,finishLabel:`Start`,steps:[by(`One bit left`,`The Factory has gone quiet, but the Foundry console still responds.

Send a Ping. See what still answers.`,`📟`)]},{id:`byteFoundry`,milestone:`First Compile`,previewOnly:!0,presentation:`full`,introducedIn:`0.9.0`,updatedIn:`0.47.0`,page:`foundry`,manualSection:`byte foundry section`,priority:100,trigger:vy,steps:[by(`Byte Foundry`,`Compile turns your first 8 Bits into a generator. It fills the Data Stream on its own.`,`🔥`),by(`Upgrade the Data Stream`,`Tap Upgrade Capacity to store more, or Upgrade Bitrate to fill faster. You don’t pay up front: the upgrade draws bits from the Data Stream until the bar fills. After Compile, the generator fills the stream automatically.`,`⚡`)]},{id:`storage`,introducedIn:`0.11.0`,updatedIn:`0.45.0`,page:`foundry`,manualSection:`storage section`,priority:90,steps:[by(`Storage & Disks`,`Your Data Stream can now feed a Storage Pool. Tap Provision Disk to build your first 1 KB disk.`,`💾`),by(`Move data sooner`,`Ping a pool to boost its transfers. Tap an empty disk to prioritize filling it with available data.`,`⚡`)]},{id:`poolSpeed`,introducedIn:`0.49.0`,updatedIn:`0.49.0`,page:`foundry`,manualSection:`storage section`,priority:65,trigger:{kind:`foundrySpeedUnlocked`,min:2},steps:[by(`Pool speed`,`Open a pool to set its own speed or let it follow the Data Stream. Higher speeds fill the first part faster and the last part slower.`,`⚡`)]},{id:`factory`,milestone:`Byte Factory unlocked`,presentation:`full`,layout:`factoryChain`,introducedIn:`0.1.0`,updatedIn:`0.41.0`,page:`game`,manualSection:`overview section`,priority:100,trigger:{kind:`factoryUnlocked`},steps:[by(`Foundry feeds the Factory`,`Your first disk brought the Factory back online. The Foundry supplies data; the Factory puts it to work.`,`🏭`)]},{id:`accelerate`,introducedIn:`0.6.0`,updatedIn:`0.57.0`,whatsNew:{"0.57.0":`Accelerate opens at 1,000 B. Its first level costs 1,000 B until Megahertz myth lowers the starting price to 10 B.`},page:`game`,manualSection:`accelerate section`,priority:85,trigger:{kind:`anyOf`,conditions:[{kind:`accelerateUnlocked`},yy]},steps:[by(`Accelerate`,`Spend Bytes on Accelerate to make every Factory tier deliver more often.`,`⚡`)]},{id:`scaleUp`,introducedIn:`0.5.1`,updatedIn:`0.41.0`,page:`game`,manualSection:`scale up section`,priority:80,steps:[by(`Scale Up`,`Complete the levels shown on the card to Scale Up. It restarts Factory production, multiplies it by 2, and opens the next tier when one remains.`,`📈`)]},{id:`overclock`,introducedIn:`0.10.0`,updatedIn:`0.41.0`,page:`game`,manualSection:`overclock section`,priority:75,steps:[by(`Overclock`,`Complete levels of the final tier to Overclock. It restarts the Factory and strengthens future Accelerate purchases.`,`🌐`)]},{id:`power`,milestone:`Power unlocked`,presentation:`full`,introducedIn:`0.10.0`,updatedIn:`0.51.0`,whatsNew:{"0.51.0":`Reformat only resets Power tiers that have unlocked Auto-charge.`},page:`boosters`,manualSection:`power section`,priority:100,steps:[by(`Power`,`The console shows a new reading. Storage wasn’t only keeping a record; it was charging the machine. Data Lakes turn stored data into Power units, starting with Cells. Spend them on Boosts or charge them into the next tier.`,`⚡`),by(`Charge up`,`Charge ups use 8 units of the same tier. Build its Charger to unlock Auto-charge, then manage it in Firmware → Automation.`,`🔌`)]},{id:`boosts`,introducedIn:`0.11.0`,updatedIn:`0.59.0`,whatsNew:{"0.59.0":`Auto Boost now runs when you log in: with no Boost running, it starts a 10-hour Eco Boost from your highest automated Power tier.`},page:`boosters`,manualSection:`power section`,priority:80,trigger:{kind:`anyOf`,conditions:[{kind:`computeEntityBuilt`,fromIndex:0},{kind:`achievementEarned`,id:`powerUser`}]},steps:[by(`Boosts`,`Choose Turbo for a short, strong Boost, Eco for a longer one, or Balanced in between. Higher Power tiers can boost more of the Factory and Foundry.`,`🌟`)]},{id:`dataLakes`,introducedIn:`0.15.1`,updatedIn:`0.36.0`,page:`foundry`,manualSection:`storage section`,priority:70,trigger:{kind:`factoryUnlocked`},steps:[by(`Data Lakes`,`After building the pool’s first disk, use the lake’s price button to turn stored data into Power units. Smaller lake disks consolidate into larger ones.`,`💧`)]},{id:`tapeDrives`,introducedIn:`0.60.0`,updatedIn:`0.60.0`,page:`foundry`,manualSection:`storage section`,priority:71,trigger:{kind:`tapeDrivesUnlocked`},steps:[by(`Tape Drives`,`After your first Flush, the smaller disks share a 1,000-unit staging bar. A Booster can spend from that bar before it’s full; a cost of 345 leaves 5 if you have 350. Tape Drives consolidate automatically and spend whole. Larger sizes unlock after 10 and 100 Flushes of the same pool.`,`📼`)]},{id:`googol`,introducedIn:`0.2.0`,updatedIn:`0.42.0`,page:`milestones`,manualSection:`milestones section`,priority:90,steps:[by(`Go Googol`,`Reaching Googol opens the path to a Purge and permanent upgrades. Check Milestones for the next major goal.`,`🏁`)]},{id:`prestigeLadder`,introducedIn:`0.2.0`,updatedIn:`0.42.0`,page:`milestones`,manualSection:`prestige ladder section`,priority:80,steps:[by(`Prestige ladder`,`Scale Up, Overclock, and Purge restart different parts of a run. Each trades progress for a lasting boost or new unlock.`,`📈`)]},{id:`purge`,milestone:`Go Googol`,presentation:`full`,introducedIn:`0.2.0`,updatedIn:`0.42.0`,page:`game`,manualSection:`prestige section`,priority:95,steps:[by(`Purge`,`The console offers to clear the production floor. It doesn’t offer to make the decision for you. A Purge restarts the Factory in exchange for Purge Points, which buy lasting upgrades in Firmware. The Foundry keeps producing. Reading this doesn’t start a Purge.`,`💿`)]},{id:`firmware`,introducedIn:`0.2.0`,updatedIn:`0.43.0`,page:`perks`,manualSection:`prestige section`,priority:100,trigger:yy,steps:[by(`Firmware & Purge Points`,`Spend Purge Points on lasting upgrades in Firmware → Prestige. The Speed bonus costs 1 PP and grows with your Purge count.`,`🔧`)]},{id:`autobuyerJumpStart`,introducedIn:`0.68.0`,updatedIn:`0.68.0`,page:`perks`,manualSection:`prestige section`,priority:96,trigger:yy,eligible:e=>e.autobuyerJumpStartUnlocked===!0&&!e.challenges?.active&&!e.runLevers&&!e.runPeaks,steps:[by(`Autobuyer Jump Start`,`An enabled autobuyer buys your first generator in an untouched tier as soon as you can afford it. The next buy waits the full interval. Production ticks stay the same.`,`⚡`)]},{id:`scaleUpHeadStart`,introducedIn:`0.60.0`,updatedIn:`0.60.0`,page:`perks`,manualSection:`prestige section`,priority:96,trigger:yy,eligible:e=>!e.challenges?.active&&((e.purge?.points??0)>=30||(e.scaleUpHeadStartLevel??0)>0),steps:[by(`Scale Up Head Start`,`Start your next normal Factory run with Scale Ups already done and their production bonuses active. The first costs 30 PP; each further level costs ten times as much. Challenges and Sprints start as usual.`,`⏩`)]},{id:`purgeDividend`,introducedIn:`0.59.0`,updatedIn:`0.61.2`,whatsNew:{"0.61.2":`Your 16th Purge now unlocks level 1 for free. Level 2 costs 100 PP, and later levels cost 100 times more each.`},page:`perks`,manualSection:`prestige section`,priority:95,trigger:yy,eligible:Js,steps:[by(`Purge Dividend`,`Your 16th Purge unlocks 10% of your best Purge PP per second for free. Upgrade it in Firmware → Prestige. It pays a portion every time your shortest Purge duration elapses. A shorter interval means smaller, more frequent payouts, not a higher rate.`,`✦`)]},{id:`tierAutobuyers`,introducedIn:`0.3.0`,updatedIn:`0.45.0`,page:`perks`,manualSection:`tier autobuyers section`,priority:85,steps:[by(`Tier Autobuyers`,`Purge milestones unlock tier autobuyers. Pause or resume them in Firmware → Automation and clear Factory challenges to unlock speed upgrades.`,`🤖`)]},{id:`buyMax`,introducedIn:`0.25.0`,updatedIn:`0.43.0`,page:`perks`,manualSection:`overview section`,priority:80,trigger:{kind:`buyMaxUnlocked`},steps:[by(`Buy max`,`Turn on Buy max in Firmware → Prestige → Purchasing to buy all affordable levels at once. In Bits mode, Buy still buys one unit.`,`🛒`)]},{id:`factoryChallenges`,introducedIn:`0.35.0`,updatedIn:`0.62.0`,whatsNew:{"0.62.0":`Factory Challenges now pause your current Purge. Exit or finish to pick up where you left off.`},page:`challenges`,manualSection:`factory challenges section`,priority:85,steps:[by(`Factory challenges`,`Factory Challenges run under special rules while your current Purge waits. Beat the goal to unlock speed upgrades for that automation, or exit any time to resume your Purge.`,`🏁`)]},{id:`trials`,introducedIn:`0.35.0`,updatedIn:`0.50.0`,whatsNew:{"0.49.0":`Trial wins now pay rewards and build a streak that speeds up your Factory.`,"0.50.0":`Trials are now Sprints, in the new Arena. Auto-pause is now set per Sprint, in its details.`},page:`arena`,manualSection:`milestones section`,priority:90,trigger:{kind:`dailyChallengesUnlocked`},steps:[by(`Sprints`,`The Daily, Weekly, and Monthly Sprints run alongside your main game. Win them for rewards, and keep a Daily streak for a speed bonus.`,`🏆`)]},{id:`compute`,introducedIn:`0.14.0`,updatedIn:`0.41.0`,page:`compute`,manualSection:`compute flops section`,priority:90,steps:[by(`Compute (Flops)`,`Compute opens at 100 PP. Spend PP on Compute tiers to generate Flops and boost Factory production.`,`🖥️`)]},{id:`sleep`,introducedIn:`0.9.1`,updatedIn:`0.68.0`,page:`perks`,manualSection:`sleep mode section`,priority:65,trigger:yy,steps:[by(`Sleep mode`,`While you’re away, the game catches up at ${li*100}% speed for longer absences. Upgrade the cap in Firmware to catch up for longer. Sleep achievements count real time away, regardless of the cap.`,`💤`)]},{id:`achievements`,introducedIn:`0.36.0`,updatedIn:`0.59.0`,whatsNew:{"0.59.0":`Kilo-what? now raises every tier’s per-level multiplier from ×1 to ×1.1, and all ten Level power achievements take it to ×1.6.`,"0.49.0":`Each achievement shows ◎ what it takes until you earn it, then 🎁 what it gave. Tap ⓘ for the fine print in the Manual. Ping achievements now reward you: longer-lasting, stronger Pings. A few joke achievements moved to the secret Dark web.`},page:`achievements`,manualSection:`achievements section`,priority:90,availability:`achievements`,steps:[by(`Achievements`,`Earn stars for reaching goals and pick up bonuses from some achievements. New groups appear as you progress.`,`⭐`)]},{id:`reboot`,milestone:`First Reboot`,milestoneTrigger:{kind:`eraCount`,min:1},presentation:`full`,introducedIn:`0.14.0`,updatedIn:`0.43.0`,page:`hyperscale`,manualSection:`reboot section`,priority:90,steps:[by(`Reboot & Kernels`,`The machine is ready to start a new era. This time, it knows what to carry forward. A Reboot awards Kernels for upgrades that last across Reboots. You decide when to begin; the guide does not start a Reboot.`,`⏻`)]},{id:`rewardedAds`,introducedIn:`0.29.0`,updatedIn:`0.56.0`,whatsNew:{"0.56.0":`Ad-free players can claim full-speed Sleep mode with one tap and no video. If you don’t tap, you keep 50%.`},page:`settings`,manualSection:`sleep mode section`,priority:40,trigger:vy,legacyDeviceScoped:!0,availability:`rewardedAds`,steps:[by(`Rewarded video`,`When offered on the Sleep mode notice, a video (or one tap, if you’re ad-free) raises that return’s offline progress to full speed. Leave it and you keep 50%.`,`▶`)]},{id:`store`,introducedIn:`0.29.0`,updatedIn:`0.46.0`,page:`settings`,manualSection:`overview section`,priority:45,trigger:_y,legacyDeviceScoped:!0,availability:`store`,steps:[by(`Store`,`Find optional purchases where you use them, such as Sandbox, Sleep mode, and About. Use Restore purchases in Settings to recover supported purchases from your store account.`,`🛒`)]},{id:`cloudSave`,introducedIn:`0.29.0`,updatedIn:`0.29.0`,page:`settings`,manualSection:`overview section`,priority:50,trigger:_y,legacyDeviceScoped:!0,availability:`cloudSave`,steps:[by(`Cloud backup`,`Sign in under Settings → Cloud backup to back up your progress. Sign in on another device to restore it.`,`☁`)]}].map(e=>({...e,trigger:e.trigger??hy[e.manualSection]??_y})),jy=Object.assign(Object.create(null),Object.fromEntries(Ay.map(e=>[e.id,e]))),My=()=>({seen:{},catalog:2}),Ny=(e,t)=>{if(e===t)return 0;if(e===`next`)return 1;if(t===`next`)return-1;let n=String(e??``).split(`.`).map(e=>Number.parseInt(e,10)||0),r=String(t??``).split(`.`).map(e=>Number.parseInt(e,10)||0);for(let e=0;e<Math.max(n.length,r.length,3);e+=1){let t=(n[e]??0)-(r[e]??0);if(t!==0)return t<0?-1:1}return 0},Py=e=>{let t=JSON.stringify([e.steps,Object.values(e.whatsNew??{})]),n=0;for(let e=0;e<t.length;e+=1)n=Math.imul(n,31)+t.charCodeAt(e)|0;return`next:${n.toString(36)}`},Fy=e=>e.updatedIn===`next`?Py(e):e.updatedIn,Iy=e=>typeof e==`string`&&/^(?:\d+\.\d+\.\d+|next:-?[a-z0-9]+)$/.test(e),Ly=(e,t)=>Object.hasOwn(jy,t)&&Iy(e.guides?.seen?.[t]),Ry=(e,t)=>e.availability===`achievements`?rr.enabled:!e.availability||!!t[e.availability],zy=(e,t={})=>Ay.filter(n=>(!n.firstRunOnly||Ey(e.guides?.openingScene,e.guides?.openingVersion)&&!e.intro?.byteCreated&&!e.intro?.mainGameUnlocked)&&Ry(n,t)&&Oc(e,n.trigger)&&(!n.eligible||n.eligible(e))),By=(e,{capabilities:t}={})=>zy(e,t).filter(t=>!t.previewOnly&&!Ly(e,t.id)).sort((e,t)=>t.priority-e.priority),Vy=e=>t=>{let n=jy[e];if(!n||Ly(t,e))return t;let r={...t.guides??My()};return e===`lastBit`&&(delete r.openingScene,delete r.openingVersion),{...t,guides:{...r,seen:{...r.seen,[e]:Fy(n)}}}},Hy=e=>{let t=Object.fromEntries(Object.entries(e?.done??{}).filter(([,e])=>e===!0)),n=typeof e?.active==`string`?e.active:void 0;return n||Object.keys(t).length?{...n?{active:n}:{},done:t}:void 0},Uy=(e,t,n={})=>{let{seen:r,catalog:i}=t??{},a=Object.fromEntries(Object.entries(r??{}).filter(([e,t])=>Object.hasOwn(jy,e)&&Iy(t)));if(!i)for(let t of zy(e))t.legacyDeviceScoped||a[t.id]||Ny(t.introducedIn,gy)>0||(a[t.id]=gy);if(i!==2)for(let e of Ay){let t=n[e.id];e.legacyDeviceScoped&&!a[e.id]&&Iy(t)&&(a[e.id]=t)}let{openingScene:o,openingVersion:s}=t??{},c=Ey(o,s)&&!a.lastBit?{openingScene:o,...s===Sy?{openingVersion:s}:{}}:{},l=t?.scaleUpRevealed===!0?{scaleUpRevealed:!0}:{},u=Hy(t?.missions),d=Object.fromEntries(Object.entries(t?.missionUses??{}).filter(([e,t])=>uc(e)&&Number.isSafeInteger(t)&&t>0).map(([e,t])=>[e,Math.min(t,10)]));return Ss({...e,guides:{...My(),seen:a,...c,...l,...t?.accelerateRevealed===!0?{accelerateRevealed:!0}:{},...u?{missions:u}:{},...Object.keys(d).length?{missionUses:d}:{}}})},Wy=`modulepreload`,Gy=function(e){return`/tens/`+e},Ky={},qy={},Jy=function(e){return e.pathname.endsWith(`.css`)},Yy=function(e,t,n){if(t in e)return e[t];let r=n();if(!r){e[t]=void 0;return}let i=r.then(()=>{e[t]=void 0},n=>{throw delete e[t],n});return e[t]=i,i},Xy=function(e,t,n){let r=Promise.resolve();if(t&&t.length>0){let e,i=document.querySelector(`meta[property=csp-nonce]`),a=i?.nonce||i?.getAttribute(`nonce`);function o(e){return Promise.all(e.map(e=>Promise.resolve(e).then(e=>({status:`fulfilled`,value:e}),e=>({status:`rejected`,reason:e}))))}function s(e){return import.meta.resolve?new URL(import.meta.resolve(e)):new URL(e,import.meta.url)}r=o(t.map(t=>{t=Gy(t,n);let r=s(t),i=Jy(r);return Yy(Ky,r.href,()=>{if(e===void 0){e={all:new Set,styles:new Set};let t=document.getElementsByTagName(`link`);for(let n=t.length-1;n>=0;n--){let r=t[n];e.all.add(r.href),r.rel===`stylesheet`&&e.styles.add(r.href)}}let t=i?e.styles:e.all,n=i?qy[r.href]:void 0;if(!n&&t.has(r.href))return;let o=document.createElement(`link`);if(o.rel=i?`stylesheet`:Wy,i||(o.as=`script`),o.crossOrigin=``,o.href=r.href,a&&o.setAttribute(`nonce`,a),n&&delete qy[r.href],n?.isConnected?n.replaceWith(o):document.head.appendChild(o),i)return new Promise((e,t)=>{let n=i=>{o.removeEventListener(`load`,n),o.removeEventListener(`error`,n),i.type===`error`?(qy[r.href]=o,t(Error(`Unable to preload CSS for ${r}`))):e(i)};o.addEventListener(`load`,n),o.addEventListener(`error`,n)})})}).filter(e=>e!==void 0))}function i(e){let t=new Event(`vite:preloadError`,{cancelable:!0});if(t.payload=e,window.dispatchEvent(t),!t.defaultPrevented)throw e}return r.then(t=>{for(let e of t||[])e.status===`rejected`&&i(e.reason);return e().catch(i)})},Zy=()=>Xy(()=>import(`./sentryAdapter-CbEFNdKQ.js`),__vite__mapDeps([0,1])),Qy={dark:{page:`#0c0d11`,surface:`#16181f`,surfaceRaised:`#1e212a`,surfaceSunken:`#262a34`,border:`#2a2e39`,borderStrong:`#3a3f4d`,text:`#eef1f7`,textMuted:`#98a1b2`,textFaint:`#6b7280`,accent:`#7c9bff`,good:`#57d98a`,warn:`#f0c260`,info:`#56b6f0`,violet:`#b39bff`,danger:`#f87171`,disabled:`#7d8595`},light:{page:`#e8ecf2`,surface:`#ffffff`,surfaceRaised:`#ffffff`,surfaceSunken:`#dfe4ec`,border:`#d4dae4`,borderStrong:`#bec7d4`,text:`#171a21`,textMuted:`#5c6675`,textFaint:`#808a99`,accent:`#3b5bdb`,good:`#0a6b30`,warn:`#875600`,info:`#1f7ac0`,violet:`#7048c4`,danger:`#d64545`,disabled:`#9aa0ab`}},$y={dark:{sm:`0 1px 2px rgba(0, 0, 0, 0.45)`,md:`0 6px 18px rgba(0, 0, 0, 0.55)`},light:{sm:`0 1px 3px rgba(20, 30, 60, 0.08)`,md:`0 8px 24px rgba(20, 30, 60, 0.12)`}},e2={dark:[`#60a5fa`,`#f472b6`,`#a78bfa`,`#fb923c`,`#22d3ee`,`#38bdf8`,`#f87171`,`#818cf8`],light:[`#2563eb`,`#db2777`,`#7c3aed`,`#ea580c`,`#0891b2`,`#0284c7`,`#dc2626`,`#4f46e5`]},t2={xs:`0.25rem`,sm:`0.4rem`,md:`0.6rem`,lg:`0.85rem`,xl:`1.25rem`,"2xl":`2rem`},n2={sm:`6px`,md:`10px`,lg:`12px`,pill:`999px`},r2={minHeight:500,medium:600,expanded:900,wide:1360},i2={duration:{fast:`0.05s`,base:`0.15s`,slow:`0.4s`},easing:{standard:`ease`,out:`ease-out`,inOut:`ease-in-out`}},a2={display:`"Space Grotesk", system-ui, -apple-system, "Segoe UI", Roboto, Helvetica, Arial, sans-serif`,body:`"Inter", system-ui, -apple-system, "Segoe UI", Roboto, Helvetica, Arial, sans-serif`,mono:`ui-monospace, "SF Mono", Menlo, Consolas, "Liberation Mono", monospace`},o2={scale:{xs:{size:`0.72rem`,lineHeight:`1rem`},sm:{size:`0.82rem`,lineHeight:`1.15rem`},md:{size:`0.95rem`,lineHeight:`1.35rem`},lg:{size:`1.1rem`,lineHeight:`1.5rem`},xl:{size:`1.75rem`,lineHeight:`2.1rem`},hero:{size:`2.4rem`,lineHeight:`2.7rem`}},numeric:`tabular-nums`},s2={dark:{bevelHigh:`rgba(255, 255, 255, 0.09)`,bevelLow:`rgba(0, 0, 0, 0.45)`,depth:`rgba(0, 0, 0, 0.55)`},light:{bevelHigh:`rgba(255, 255, 255, 0.85)`,bevelLow:`rgba(20, 20, 50, 0.10)`,depth:`rgba(20, 20, 60, 0.22)`}},c2={tens:{label:`Tens`,description:`Game chrome in the original colours`,palette:{dark:{},light:{accent:`#3451c7`}},game:{dark:{frame:`#5b74d6`,glow:`#7c9bff`,heading:`#ffffff`,backdrop:[`#1c2340`,`#0c0d11`]},light:{frame:`#7088e2`,glow:`#3b5bdb`,heading:`#1e2f7a`,backdrop:[`#ffffff`,`#e8ecf2`]}}},tenspop:{label:`Tens Pop`,description:`Tens colours with round, glossy candy panels`,palette:{dark:{},light:{accent:`#3451c7`}},game:{dark:{frame:`#6f88ff`,glow:`#8fb0ff`,heading:`#ffffff`,backdrop:[`#25306a`,`#0c0d11`],corner:`16px`,pattern:`dots`,gloss:!0},light:{frame:`#6f8bff`,glow:`#3b5bdb`,heading:`#1e2f7a`,backdrop:[`#ffffff`,`#e4eaff`],corner:`16px`,pattern:`dots`,gloss:!0}}},tensneon:{label:`Tens Neon`,description:`Tens colours with a neon edge and bright glow`,palette:{dark:{},light:{accent:`#3451c7`}},game:{dark:{frame:`#7c9bff`,glow:`#a9bdff`,heading:`#ffffff`,backdrop:[`#1a2260`,`#05060a`],corner:`10px`,frameWidth:`2px`,edge:`linear-gradient(90deg, #2ee6ff, #7c9bff, #b39bff)`},light:{frame:`#5b74d6`,glow:`#3b5bdb`,heading:`#1e2f7a`,backdrop:[`#ffffff`,`#e6eaff`],corner:`10px`,frameWidth:`2px`,edge:`linear-gradient(90deg, #1f7ac0, #3451c7, #7048c4)`}}},tensretro:{label:`Tens Retro`,description:`Tens colours on square, scanlined panels`,palette:{dark:{},light:{accent:`#3451c7`}},game:{dark:{frame:`#5b74d6`,glow:`#7c9bff`,heading:`#ffffff`,backdrop:[`#141a33`,`#0c0d11`],corner:`0`,frameWidth:`3px`,pattern:`scanlines`},light:{frame:`#5b74d6`,glow:`#3b5bdb`,heading:`#1e2f7a`,backdrop:[`#f4f6fb`,`#e8ecf2`],corner:`0`,frameWidth:`3px`,pattern:`scanlines`}}},highcontrast:{label:`High Contrast`,description:`Black and white with bold outlines, for easy reading`,palette:{dark:{page:`#000000`,surface:`#000000`,surfaceRaised:`#0a0a0a`,surfaceSunken:`#121212`,border:`#ffffff`,borderStrong:`#ffffff`,text:`#ffffff`,textMuted:`#a6a6a6`,textFaint:`#8f8f8f`,accent:`#ffe14d`,good:`#4dff88`,warn:`#ffc233`,info:`#66ccff`,violet:`#d4b8ff`,danger:`#ff8080`,disabled:`#8c8c8c`},light:{page:`#ffffff`,surface:`#ffffff`,surfaceRaised:`#ffffff`,surfaceSunken:`#ececec`,border:`#000000`,borderStrong:`#000000`,text:`#000000`,textMuted:`#4a4a4a`,textFaint:`#5c5c5c`,accent:`#0033b3`,good:`#005a1f`,warn:`#6b3d00`,info:`#00467f`,violet:`#4b1fa6`,danger:`#990000`,disabled:`#6e6e6e`}},game:{dark:{frame:`#ffffff`,glow:`#ffe14d`,heading:`#ffffff`,backdrop:[`#000000`,`#000000`],corner:`6px`,frameWidth:`2px`,pattern:`none`},light:{frame:`#000000`,glow:`#0033b3`,heading:`#000000`,backdrop:[`#ffffff`,`#ffffff`],corner:`6px`,frameWidth:`2px`,pattern:`none`}}},classic:{label:`Classic`,description:`The original clean look`,palette:{dark:{},light:{}},game:null},arcade:{label:`Arcade`,description:`Neon cabinet glow`,palette:{dark:{page:`#0a0820`,surface:`#141036`,surfaceRaised:`#1b1645`,surfaceSunken:`#241d55`,border:`#382d78`,borderStrong:`#5a4bb0`,accent:`#2ee6ff`,textMuted:`#a7a2cf`,textFaint:`#7d77a8`},light:{page:`#ebe8ff`,surface:`#ffffff`,surfaceRaised:`#ffffff`,surfaceSunken:`#e6e2fb`,border:`#cfc7f5`,borderStrong:`#a99ce8`,accent:`#5124d6`,textMuted:`#57527a`}},game:{dark:{frame:`#7b5cff`,glow:`#2ee6ff`,heading:`#ffffff`,backdrop:[`#2a1a6b`,`#0a0820`]},light:{frame:`#8c72ff`,glow:`#5124d6`,heading:`#2c1580`,backdrop:[`#ffffff`,`#ebe8ff`]}}},forge:{label:`Forge`,description:`Brass, embers and iron`,palette:{dark:{page:`#130c07`,surface:`#1f150d`,surfaceRaised:`#291c11`,surfaceSunken:`#332315`,border:`#4d341f`,borderStrong:`#77532f`,accent:`#ff9b42`,textMuted:`#b3a08c`,textFaint:`#86735f`},light:{page:`#f1e6d6`,surface:`#fffaf2`,surfaceRaised:`#fffaf2`,surfaceSunken:`#f3e8d8`,border:`#dcc6a6`,borderStrong:`#c2a37c`,accent:`#a8470a`,textMuted:`#655645`}},game:{dark:{frame:`#c98d42`,glow:`#ffb35c`,heading:`#ffe2b8`,backdrop:[`#3a220f`,`#130c07`]},light:{frame:`#b8843a`,glow:`#a8470a`,heading:`#5b2c08`,backdrop:[`#fffaf2`,`#f1e6d6`]}}},circuit:{label:`Circuit`,description:`Phosphor-green terminal`,palette:{dark:{page:`#05110b`,surface:`#0c1d15`,surfaceRaised:`#11271c`,surfaceSunken:`#163024`,border:`#214b37`,borderStrong:`#2e6e50`,accent:`#45e6c8`,textMuted:`#95b3a5`,textFaint:`#6c8c7d`},light:{page:`#e2f0e7`,surface:`#ffffff`,surfaceRaised:`#ffffff`,surfaceSunken:`#e1efe6`,border:`#bcdcc7`,borderStrong:`#8fc1a0`,accent:`#0a6e5a`,textMuted:`#4d6358`}},game:{dark:{frame:`#2fa36b`,glow:`#45e6c8`,heading:`#d8ffe9`,backdrop:[`#0f3322`,`#05110b`]},light:{frame:`#3a9a68`,glow:`#0a6e5a`,heading:`#0c3d2a`,backdrop:[`#ffffff`,`#e2f0e7`]}}},beige:{label:`Beige`,description:`A 90s desktop PC`,palette:{dark:{page:`#1d1b17`,surface:`#2a2722`,surfaceRaised:`#333029`,surfaceSunken:`#3b3730`,border:`#4f4a40`,borderStrong:`#6d6658`,accent:`#8fb0ff`,textMuted:`#bdb6a6`,textFaint:`#8f8877`},light:{page:`#d6d1c4`,surface:`#f0ece2`,surfaceRaised:`#f5f2ea`,surfaceSunken:`#e2ddd0`,border:`#b4ad9c`,borderStrong:`#8f8877`,accent:`#1f3a8a`,textMuted:`#4f4a40`,good:`#08632c`}},game:{dark:{frame:`#a39b88`,glow:`#5fc4bc`,heading:`#f1ead8`,backdrop:[`#1f4a47`,`#1d1b17`],corner:`3px`},light:{frame:`#8f8877`,glow:`#1f3a8a`,heading:`#1c2b5e`,backdrop:[`#7fb9b3`,`#d6d1c4`],corner:`3px`}}},bios:{label:`BIOS`,description:`A blue setup screen`,palette:{dark:{page:`#000a4f`,surface:`#00106b`,surfaceRaised:`#001478`,surfaceSunken:`#001a85`,border:`#2a3aa8`,borderStrong:`#5566cc`,accent:`#ffe14d`,textMuted:`#b8c4ff`,textFaint:`#8090dd`},light:{page:`#d9def5`,surface:`#ffffff`,surfaceRaised:`#ffffff`,surfaceSunken:`#e3e7f8`,border:`#aab3e0`,borderStrong:`#7d88c9`,accent:`#0018a8`,textMuted:`#3d4580`}},game:{dark:{frame:`#c0c8ff`,glow:`#ffe14d`,heading:`#ffffff`,backdrop:[`#001a99`,`#000a4f`],corner:`0`,pattern:`none`},light:{frame:`#3344b8`,glow:`#0018a8`,heading:`#000f73`,backdrop:[`#ffffff`,`#d9def5`],corner:`0`,pattern:`none`}}},amber:{label:`Amber`,description:`A monochrome amber monitor`,palette:{dark:{page:`#0d0800`,surface:`#1a1100`,surfaceRaised:`#221700`,surfaceSunken:`#2a1c02`,border:`#4a3208`,borderStrong:`#6e4b0e`,accent:`#ffb000`,textMuted:`#d1a35a`,textFaint:`#9a7638`},light:{page:`#f5ead2`,surface:`#fffaf0`,surfaceRaised:`#fffaf0`,surfaceSunken:`#f2e6cc`,border:`#e0c896`,borderStrong:`#c9a560`,accent:`#8a5200`,textMuted:`#6b5330`}},game:{dark:{frame:`#b87a00`,glow:`#ffb000`,heading:`#ffcc66`,backdrop:[`#2e1d00`,`#0d0800`],pattern:`scanlines`},light:{frame:`#c18a2a`,glow:`#8a5200`,heading:`#5c3600`,backdrop:[`#fffaf0`,`#f5ead2`],pattern:`scanlines`}}},blueprint:{label:`Blueprint`,description:`A chip schematic`,palette:{dark:{page:`#0b2a4a`,surface:`#0d3057`,surfaceRaised:`#10365f`,surfaceSunken:`#133c68`,border:`#3d6a9a`,borderStrong:`#6d97c4`,accent:`#7cc2ff`,textMuted:`#b9d0e8`,textFaint:`#86a6c8`},light:{page:`#e4eef8`,surface:`#ffffff`,surfaceRaised:`#ffffff`,surfaceSunken:`#dde9f5`,border:`#a9c4e0`,borderStrong:`#6f97c2`,accent:`#0b4f94`,textMuted:`#3b5675`}},game:{dark:{frame:`#d8ecff`,glow:`#9fd3ff`,heading:`#ffffff`,backdrop:[`#14457a`,`#0b2a4a`],corner:`4px`,pattern:`dots`},light:{frame:`#2f6db0`,glow:`#0b4f94`,heading:`#0b2a4a`,backdrop:[`#ffffff`,`#e4eef8`],corner:`4px`,pattern:`dots`}}},silicon:{label:`Silicon`,description:`A polished wafer`,palette:{dark:{page:`#101215`,surface:`#1a1d22`,surfaceRaised:`#22262c`,surfaceSunken:`#2a2f36`,border:`#3a4049`,borderStrong:`#59616d`,accent:`#9ad8ff`,textMuted:`#aab3c0`,textFaint:`#7a8391`},light:{page:`#e6e9ee`,surface:`#fbfcfd`,surfaceRaised:`#fbfcfd`,surfaceSunken:`#e2e6ec`,border:`#c4cad3`,borderStrong:`#9aa3b0`,accent:`#3a4fb8`,textMuted:`#4d5562`}},game:{dark:{frame:`#9aa4b2`,glow:`#d29bff`,heading:`#eef2f7`,backdrop:[`#2a2140`,`#101215`],edge:`linear-gradient(90deg, #ff7eb3, #ffd36e, #7dffb0, #6ec8ff, #c98bff)`},light:{frame:`#8d97a6`,glow:`#7a3fd6`,heading:`#262c36`,backdrop:[`#ffffff`,`#e6e9ee`],edge:`linear-gradient(90deg, #e0457f, #d99a00, #1fae63, #1f8fd6, #8a4fe0)`}}},rpg:{label:`RPG Menu`,description:`Classic adventure menu windows`,palette:{dark:{page:`#05082a`,surface:`#0e1a5c`,surfaceRaised:`#12206b`,surfaceSunken:`#16277a`,border:`#3a4fa8`,borderStrong:`#8091d6`,accent:`#f5d77a`,textMuted:`#c3ccf2`,textFaint:`#8f9ad0`},light:{page:`#dfe4fb`,surface:`#ffffff`,surfaceRaised:`#ffffff`,surfaceSunken:`#e6eafb`,border:`#a7b2e6`,borderStrong:`#6c7bcc`,accent:`#1a2a8c`,textMuted:`#3f4a85`}},game:{dark:{frame:`#f2f4ff`,glow:`#ffffff`,heading:`#ffffff`,backdrop:[`#1b2a8a`,`#05082a`],corner:`6px`,pattern:`none`,frameWidth:`2px`},light:{frame:`#2b3ba3`,glow:`#1a2a8c`,heading:`#0e1a5c`,backdrop:[`#ffffff`,`#dfe4fb`],corner:`6px`,pattern:`none`,frameWidth:`2px`}}},scifi:{label:`Sci-fi HUD`,description:`A starship cockpit display`,palette:{dark:{page:`#03090f`,surface:`#07141f`,surfaceRaised:`#0a1a28`,surfaceSunken:`#0d2131`,border:`#164a63`,borderStrong:`#2a7899`,accent:`#3ff0ff`,textMuted:`#8fb8c8`,textFaint:`#5f8a9a`},light:{page:`#e3f2f6`,surface:`#fafeff`,surfaceRaised:`#fafeff`,surfaceSunken:`#ddeef3`,border:`#a3d0dc`,borderStrong:`#5fa8bd`,accent:`#006b80`,textMuted:`#3c5a64`}},game:{dark:{frame:`#2bd4e6`,glow:`#3ff0ff`,heading:`#e6fdff`,backdrop:[`#06324a`,`#03090f`],corner:`2px`},light:{frame:`#1497ad`,glow:`#006b80`,heading:`#03323d`,backdrop:[`#ffffff`,`#e3f2f6`],corner:`2px`}}},fantasy:{label:`Fantasy`,description:`Parchment, wood and gold`,palette:{dark:{page:`#1a120a`,surface:`#2a1e12`,surfaceRaised:`#322416`,surfaceSunken:`#3a2a19`,border:`#5c4326`,borderStrong:`#8a6a3a`,accent:`#e8c36a`,textMuted:`#cbb796`,textFaint:`#957f5e`},light:{page:`#e9dcbc`,surface:`#f7eed6`,surfaceRaised:`#faf3e0`,surfaceSunken:`#efe2c2`,border:`#cdb486`,borderStrong:`#a88a55`,accent:`#7a4a10`,textMuted:`#5c4a2e`,good:`#08632c`}},game:{dark:{frame:`#c9a24a`,glow:`#f0cf73`,heading:`#f6e3b4`,backdrop:[`#3d2a14`,`#1a120a`],pattern:`none`,frameWidth:`2px`},light:{frame:`#9a7a3a`,glow:`#7a4a10`,heading:`#4a2c08`,backdrop:[`#fbf4e2`,`#e9dcbc`],pattern:`none`,frameWidth:`2px`}}},voxel:{label:`Voxel`,description:`Blocks of grass and dirt`,palette:{dark:{page:`#141a10`,surface:`#222b1a`,surfaceRaised:`#283320`,surfaceSunken:`#2f3b25`,border:`#4a5a38`,borderStrong:`#6f8552`,accent:`#8fdc5a`,textMuted:`#b5c2a2`,textFaint:`#7f8f6c`},light:{page:`#d9e4c8`,surface:`#f6f9ef`,surfaceRaised:`#f6f9ef`,surfaceSunken:`#e3ebd4`,border:`#b4c69a`,borderStrong:`#86a064`,accent:`#2f6b12`,textMuted:`#4a5a38`}},game:{dark:{frame:`#8a7450`,glow:`#8fdc5a`,heading:`#eef5e2`,backdrop:[`#2a3a1c`,`#141a10`],corner:`0`,frameWidth:`3px`},light:{frame:`#8a7048`,glow:`#2f6b12`,heading:`#24400c`,backdrop:[`#f6f9ef`,`#d9e4c8`],corner:`0`,frameWidth:`3px`}}},candy:{label:`Candy`,description:`Bright, glossy and sweet`,palette:{dark:{page:`#1d0f22`,surface:`#2b1533`,surfaceRaised:`#331a3d`,surfaceSunken:`#3b1f47`,border:`#5e3570`,borderStrong:`#8d55a6`,accent:`#ff8fd0`,textMuted:`#d6b5e0`,textFaint:`#a07cab`},light:{page:`#ffe6f3`,surface:`#ffffff`,surfaceRaised:`#ffffff`,surfaceSunken:`#ffeaf5`,border:`#f5bcdc`,borderStrong:`#e88bc0`,accent:`#b0186e`,textMuted:`#6e3a5c`}},game:{dark:{frame:`#ff7ac4`,glow:`#ffb3e1`,heading:`#fff0fa`,backdrop:[`#4a1a52`,`#1d0f22`],corner:`16px`,pattern:`dots`,gloss:!0},light:{frame:`#f06aae`,glow:`#b0186e`,heading:`#7a0c4a`,backdrop:[`#ffffff`,`#ffe6f3`],corner:`16px`,pattern:`dots`,gloss:!0}}},sherbet:{label:`Sherbet`,description:`Peach, orange and raspberry stripes`,palette:{dark:{page:`#22120d`,surface:`#311a13`,surfaceRaised:`#3a2018`,surfaceSunken:`#43251c`,border:`#69402f`,borderStrong:`#9a6048`,accent:`#ff9cb5`,textMuted:`#e0bfae`,textFaint:`#a8836f`},light:{page:`#ffe9dc`,surface:`#ffffff`,surfaceRaised:`#ffffff`,surfaceSunken:`#fff0e6`,border:`#f7c9ad`,borderStrong:`#eb9f78`,accent:`#b3264f`,textMuted:`#6e4232`}},game:{dark:{frame:`#ff9a6b`,glow:`#ffc09e`,heading:`#fff1e8`,backdrop:[`#5a2a1a`,`#22120d`],corner:`16px`,pattern:`stripes`,gloss:!0},light:{frame:`#f08a5d`,glow:`#b3264f`,heading:`#7a1834`,backdrop:[`#ffffff`,`#ffe9dc`],corner:`16px`,pattern:`stripes`,gloss:!0}}},mintchip:{label:`Mint Chip`,description:`Mint green, flecked with chips`,palette:{dark:{page:`#0f1a15`,surface:`#16261f`,surfaceRaised:`#1b2e25`,surfaceSunken:`#20362c`,border:`#2f5242`,borderStrong:`#4a7a63`,accent:`#5fc596`,textMuted:`#bcd6c8`,textFaint:`#86a597`},light:{page:`#e3f7ee`,surface:`#ffffff`,surfaceRaised:`#ffffff`,surfaceSunken:`#eafaf3`,border:`#b5e5d0`,borderStrong:`#7fc9aa`,accent:`#5a3418`,textMuted:`#4f4034`}},game:{dark:{frame:`#7fdcb2`,glow:`#a8f0cf`,heading:`#eafff5`,backdrop:[`#1d4a38`,`#0f1a15`],corner:`16px`,pattern:`chips`,gloss:!0},light:{frame:`#6cc79e`,glow:`#5a3418`,heading:`#3b200c`,backdrop:[`#ffffff`,`#e3f7ee`],corner:`16px`,pattern:`chips`,gloss:!0}}},jelly:{label:`Jelly`,description:`Shiny teal and lime gummies`,palette:{dark:{page:`#06191a`,surface:`#0c2426`,surfaceRaised:`#102c2e`,surfaceSunken:`#143437`,border:`#1f5458`,borderStrong:`#2f8a8a`,accent:`#94d140`,textMuted:`#a9d4cf`,textFaint:`#77a39e`},light:{page:`#e2faf6`,surface:`#ffffff`,surfaceRaised:`#ffffff`,surfaceSunken:`#e8fbf7`,border:`#a9e8dc`,borderStrong:`#5fcdb9`,accent:`#00706a`,textMuted:`#2f5752`}},game:{dark:{frame:`#3fe0c8`,glow:`#c4ff6b`,heading:`#effff9`,backdrop:[`#0d4a46`,`#06191a`],corner:`20px`,pattern:`dots`,frameWidth:`2px`,gloss:!0},light:{frame:`#2cc4ad`,glow:`#00706a`,heading:`#00403c`,backdrop:[`#ffffff`,`#e2faf6`],corner:`20px`,pattern:`dots`,frameWidth:`2px`,gloss:!0}}},lagoon:{label:`Lagoon`,description:`Aqua and coral with bubbles`,palette:{dark:{page:`#071722`,surface:`#0d2230`,surfaceRaised:`#112a3a`,surfaceSunken:`#153244`,border:`#225066`,borderStrong:`#36809e`,accent:`#ff9a85`,textMuted:`#a9cfdd`,textFaint:`#76a0b0`},light:{page:`#e0f6fb`,surface:`#ffffff`,surfaceRaised:`#ffffff`,surfaceSunken:`#e9f8fc`,border:`#a8dfec`,borderStrong:`#62bfd6`,accent:`#b33a26`,textMuted:`#2f5361`}},game:{dark:{frame:`#4fd2ee`,glow:`#ffb4a3`,heading:`#ecfbff`,backdrop:[`#0d4660`,`#071722`],corner:`16px`,pattern:`bubbles`,gloss:!0},light:{frame:`#35b9d8`,glow:`#b33a26`,heading:`#0b3f52`,backdrop:[`#ffffff`,`#e0f6fb`],corner:`16px`,pattern:`bubbles`,gloss:!0}}},lemonade:{label:`Lemonade`,description:`Lemon yellow and sky blue`,palette:{dark:{page:`#181606`,surface:`#24210c`,surfaceRaised:`#2b2810`,surfaceSunken:`#332f13`,border:`#58501f`,borderStrong:`#8a7d30`,accent:`#8fd0ff`,textMuted:`#ddd3a6`,textFaint:`#a69d70`},light:{page:`#fff8cf`,surface:`#ffffff`,surfaceRaised:`#ffffff`,surfaceSunken:`#fffbe3`,border:`#f2e08a`,borderStrong:`#e0c547`,accent:`#1d5fa8`,textMuted:`#5a5130`}},game:{dark:{frame:`#ffe04d`,glow:`#9fd8ff`,heading:`#fffbe6`,backdrop:[`#4a4210`,`#181606`],corner:`16px`,pattern:`dots`,gloss:!0},light:{frame:`#f5c900`,glow:`#1d5fa8`,heading:`#0f3d73`,backdrop:[`#ffffff`,`#fff8cf`],corner:`16px`,pattern:`dots`,gloss:!0}}}},l2=Object.keys(c2),u2=[{id:`tens`,label:`Tens`,styles:[`tens`,`classic`,`highcontrast`,`tenspop`,`tensneon`,`tensretro`]},{id:`computers`,label:`Computers`,styles:[`circuit`,`beige`,`bios`,`amber`,`blueprint`,`silicon`]},{id:`worlds`,label:`Game worlds`,styles:[`arcade`,`forge`,`rpg`,`scifi`,`fantasy`,`voxel`]},{id:`playful`,label:`Bright & playful`,styles:[`candy`,`sherbet`,`mintchip`,`jelly`,`lagoon`,`lemonade`]}],d2=`tens`,f2={dark:{danger:`#ff8f8f`},light:{danger:`#b42323`,info:`#165f99`}},p2=[`dark`,`light`],m2=`dark`,h2=(e,t=d2)=>{let n=p2.includes(e)?e:m2,r=c2[t]?t:d2,i=c2[r],a=i.game?{...s2[n],...i.game[n]}:null;return{mode:n,style:r,color:{...Qy[n],...i.game?f2[n]:{},...i.palette[n]},shadow:$y[n],tierAccents:e2[n],game:a,space:t2,radius:n2,motion:i2,breakpoints:r2,font:a2,type:o2}},g2={dark:h2(`dark`),light:h2(`light`)},_2=Object.fromEntries(l2.flatMap(e=>p2.map(t=>[`${e}:${t}`,h2(t,e)]))),v2=Object.freeze({ios:`game-center`,android:`play-games`}),y2=null,b2=y2!==null,x2=Object.freeze([`tens`,`classic`,`highcontrast`]),S2=Object.freeze(l2.filter(e=>!x2.includes(e))),C2=e=>`theme:${e}`;({...Object.fromEntries(S2.map(e=>[C2(e),{id:`tens_theme_${e}`,type:`non_consumable`}]))});var w2=`https://tens.mohanpednekar.com/`,T2=`${w2}ios/`,E2=`${w2}android/`,D2=`${w2}privacy`,O2=`${w2}terms`,k2={hackathonWeek:{ios:void 0,android:void 0},hackathonLevel:{ios:void 0,android:void 0}},A2={duel:void 0,group:void 0},j2=!!(y2===`ios`&&A2.duel&&A2.group&&null),M2=Promise.resolve(),N2=()=>{let e=!1,t=[];return{connect:async({kind:e,partyCode:t,onRoster:n,onPacket:r,onFailure:i})=>{throw await M2,Error(`Min It is unavailable`)},send:e=>void 0,seal:()=>void 0,leave:()=>{if(e)return M2;e=!0;let n=t.splice(0);return M2=M2.catch(()=>{}).then(async()=>{await Promise.allSettled(n.map(e=>e.remove())),await void 0})}}},P2=()=>{let e={localPlayerId:`bot-match-local`,localName:`You`,players:[],expectedPlayerCount:0};return{connect:async()=>e,seal:async()=>e,send:async()=>{},leave:async()=>{}}},F2=`0.69.1`,I2=`tens@${F2}`,L2=({native:e=!1,devBuild:t=!1,dev:n=!1}={})=>t?`dev-build`:n?`development`:e?`native`:`production`,R2=`tens_error_reporting_player_id`,z2=/^[0-9a-f]{32}$/,B2=e=>{let t=new Uint8Array(16);return e.getRandomValues(t),Array.from(t,e=>e.toString(16).padStart(2,`0`)).join(``)},V2=()=>{try{return globalThis.localStorage}catch{return null}},H2=e=>{try{return e?.getItem(`tens_error_reporting_player_id`)??null}catch{return null}},U2=({storage:e=V2(),cryptoApi:t=globalThis.crypto}={})=>{let n=H2(e);if(typeof n==`string`&&z2.test(n))return n;let r;try{r=B2(t)}catch{return null}try{e?.setItem(R2,r)}catch{}return r},W2=10,G2=({load:e=Zy,dsn:t=`https://b9b259a339c567daf3f47888934d5b6c@o4512532522336256.ingest.us.sentry.io/4512532900675584`,environment:n,getPlayerId:r=U2}={})=>{let i=typeof t==`string`?t.trim():``,a=!!(e&&i),o=null,s=[],c=new Map,l=(e,t,n)=>{if(a)try{o?o.captureReactError(e,t,{handled:n}):s&&s.length<W2&&s.push([e,t,n])}catch{}},u=()=>a?e().then(e=>{let t=null;try{t=r()}catch{}e.init({dsn:i,release:I2,environment:n??L2(),...t?{playerId:t}:{}}),o=e,c.forEach((e,t)=>o.setTag?.(t,e));let a=s;return s=null,a.forEach(([e,t,n])=>l(e,t,n)),!0}).catch(()=>(s=null,!1)):Promise.resolve(!1),d=e=>(t,n)=>{l(t,n,e),console.error(t)};return{enabled:a,init:u,rootOptions:a?{onUncaughtError:d(!1),onCaughtError:d(!0),onRecoverableError:d(!0)}:{},setTag:(e,t)=>{if(a){c.set(e,t);try{o?.setTag?.(e,t)}catch{}}}}},K2=null,q2=()=>K2??=G2(),J2=Object.freeze({removeAds:!1,sandbox:!1,fullStack:!1,adFree:!1,themeBundle:!1,themes:Object.freeze([])}),Y2=()=>({adsAvailable:!1,iapAvailable:!1,removeAdsAvailable:!1,init:async()=>{},showRewarded:async()=>({shown:!1,rewarded:!1,reason:`ads_disabled`}),adPrivacyOptionsRequired:async()=>!1,adsBlockedByConsent:async()=>!1,showAdPrivacyOptions:async()=>({ok:!1,reason:`ads_disabled`}),purchase:async()=>({ok:!1,reason:`iap_disabled`}),restore:async()=>({ok:!1,reason:`iap_disabled`}),getSupportOffers:async()=>[],subscribeEntitlements:()=>()=>{},getRemoveAdsOffer:async()=>`unavailable`,getPrices:async()=>({}),getEntitlements:async()=>J2}),X2=[`supportTip`,`sponsorTip`],Z2=({loadAds:e=null,loadIap:t=null,demoAds:n=!1}={})=>{if(!e&&!t)return Y2();let r=null,i=null,a=null,o=!1,s=J2,c=new Set,l=()=>r??=(async()=>{let[n,r]=await Promise.all([e?e().catch(()=>null):null,t?t().catch(()=>null):null]);if(r)try{await r.init(),a=r,u(await a.getEntitlements()),a.listen?.(u)}catch{a=null}if(n)try{await n.init(),i=n}catch{i=null}})(),u=e=>{s=e,c.forEach(e=>e(s))},d=e=>(e?.entitlements&&u(e.entitlements),e);return{adsAvailable:!!e,iapAvailable:!!t,removeAdsAvailable:!!e&&!n,init:l,showRewarded:async e=>(await l(),s.adFree||s.removeAds?{shown:!1,rewarded:!0,reason:`ad_free`}:i?i.showRewarded(e):{shown:!1,rewarded:!1,reason:`ads_unavailable`}),adPrivacyOptionsRequired:async()=>(await l(),i?.privacyOptionsRequired?.()===!0),adsBlockedByConsent:async()=>(await l(),i?.consentBlocksAds?.()===!0),showAdPrivacyOptions:async()=>(await l(),i?.showPrivacyOptions?.()??{ok:!1,reason:`ads_unavailable`}),purchase:async t=>{if(t===`removeAds`&&(!e||n))return{ok:!1,reason:`ads_unavailable`};if(await l(),!a)return{ok:!1,reason:`iap_unavailable`};if(t===`removeAds`&&s.removeAds)return{ok:!0,entitlements:s};if(X2.includes(t)&&!s.fullStack)return{ok:!1,reason:`full_stack_required`};if(o)return{ok:!1,cancelled:!0,reason:`checkout_in_progress`};o=!0;try{return d(await a.purchase(t))}finally{o=!1}},restore:async()=>(await l(),a?d(await a.restore()):{ok:!1,reason:`iap_unavailable`}),subscribeEntitlements:e=>(c.add(e),()=>{c.delete(e)}),getSupportOffers:async()=>{if(await l(),!a||!s.fullStack)return[];let e=await Promise.all(X2.map(async e=>({key:e,price:await a.getProductPrice(e)})));return s.fullStack?e.filter(e=>e.price):[]},getRemoveAdsOffer:async()=>(await l(),s.removeAds||s.themeBundle||s.adFree?`owned`:!a||i?.isDemo!==!1?`unavailable`:await a.hasProduct(`removeAds`)?`available`:`unavailable`),getPrices:async e=>(await l(),a?.getPrices?a.getPrices(e):{}),getEntitlements:async()=>(await l(),s)}},Q2=null,$2=()=>Q2??=Z2({demoAds:!1,loadAds:null,loadIap:null}),e4=e=>`tens_icloud_sync_v1_${e}`,t4=e=>{try{let t=localStorage.getItem(e4(e));if(!t)return null;let n=JSON.parse(t);return typeof n?.accountToken!=`string`||!n.accountToken||typeof n?.version!=`string`||!n.version||!/^[0-9a-f]{64}$/.test(n?.localHash)?null:{raw:t,base:n}}catch{return null}},n4=e=>{try{let t=e4(e);return localStorage.getItem(t)===null||(localStorage.removeItem(t),localStorage.getItem(t)===null)}catch{return!1}},r4=e=>`tens_icloud_device_backup_v2_${e}`;function i4(e){try{let t=localStorage.getItem(r4(e));if(t!==null){let e=JSON.parse(t);return typeof e?.accountToken==`string`&&e.accountToken&&typeof e.enabled==`boolean`&&(e.version===null||typeof e.version==`string`)?e:null}}catch{return null}let t=t4(e)?.base;return t&&!t.paused?{enabled:!0,accountToken:t.accountToken,version:null}:null}function a4(e,t){try{let n=JSON.stringify(t);return localStorage.setItem(r4(e),n),localStorage.getItem(r4(e))===n}catch{return!1}}function o4(e){let t=i4(e);return t&&!a4(e,{...t,enabled:!1,version:null})?!1:n4(e)}var s4=`tens_guides_device_seen`,c4=()=>{try{let e=JSON.parse(localStorage.getItem(s4)??`{}`);return e&&typeof e==`object`&&!Array.isArray(e)?e:{}}catch{return{}}},l4=1e80,u4=30,d4=20,f4=2**53-1,p4=[{id:`10m`,cadence:`daily`,cadenceLabel:`Daily`,label:`10 minutes`,seconds:600,stepSeconds:1,botCeilingSeconds:540,style:`Hands-on: every second counts`,warmupSeconds:[14400,21600],startExponent:[3,9],modifierCount:[1,2],automations:`mix`,checkInSeconds:null},{id:`1h`,cadence:`weekly`,cadenceLabel:`Weekly`,label:`1 hour`,seconds:3600,stepSeconds:5,botCeilingSeconds:3e3,style:`Steady: check in now and then`,warmupSeconds:[7200,14400],startExponent:[3,9],modifierCount:[1,2],automations:`buying`,checkInSeconds:null},{id:`10h`,cadence:`monthly`,cadenceLabel:`Monthly`,label:`10 hours`,seconds:36e3,stepSeconds:120,botCeilingSeconds:28800,style:`Passive: a few well-timed decisions`,warmupSeconds:[0,3600],startExponent:[3,8],modifierCount:[1,2],automations:`all`,startPaused:[`scaleUp`,`restage`,`overclock`],checkInSeconds:12600}],m4=[1,2,5],h4=Object.fromEntries(p4.map(e=>[e.id,e])),g4=[{lever:`production`,values:[.25,.5,2,4],describe:e=>`Production ×${e}`},{lever:`clockSpeedPower`,values:[.5,.75,1.5,2],describe:e=>`Accelerate ^${e}`},{lever:`scaleUpPower`,values:[.5,.75,1.5,2],describe:e=>`Scale Up ^${e}`},{lever:`costMultiplier`,values:[.1,.5,5,25],describe:e=>`Costs ×${e}`}],_4=[...q.map(e=>({key:`buy:${e.id}`,group:`buy`,label:e.symbol,unlock:t=>({...t,autobuyers:{...t.autobuyers,[e.id]:1}}),set:t=>Pg(e.id,t),isOn:t=>t.autobuyersEnabled?.[e.id]??!0})),...q.map(e=>({key:`tickspeed:${e.id}`,group:`tickspeed`,label:e.symbol,unlock:t=>({...t,tierTickspeedAutobuyer:{...t.tierTickspeedAutobuyer,[e.id]:!0}}),set:t=>d_(e.id,t),isOn:t=>t.tierTickspeedAutobuyerEnabled?.[e.id]??!0})),{key:`speedUp`,group:`global`,label:`Accelerate`,unlock:e=>({...e,autoGlobalTickspeed:!0}),set:Z_,isOn:e=>e.autoGlobalTickspeedEnabled??!0},{key:`scaleUp`,group:`global`,label:`Scale Up`,unlock:e=>({...e,autoScaleUp:!0}),set:X_,isOn:e=>e.autoScaleUpEnabled??!0},{key:`restage`,group:`global`,label:`Restage`,unlock:e=>({...e,autoXpTickspeed:!0}),set:Y_,isOn:e=>e.autoXpTickspeedEnabled??!0},{key:`overclock`,group:`global`,label:`Overclock`,unlock:e=>({...e,autoOverclock:!0}),set:u_,isOn:e=>e.autoOverclockEnabled??!0}],v4=Object.fromEntries(_4.map(e=>[e.key,e])),y4=(e,t)=>!!v4[t]?.isOn(e),b4=e=>new Date(e).toISOString().slice(0,10),x4=(e,t)=>{let n=h4[e]?.cadence??`daily`;if(n===`monthly`)return new Date(t).toISOString().slice(0,7);if(n===`weekly`){let e=new Date(t),n=new Date(Date.UTC(e.getUTCFullYear(),e.getUTCMonth(),e.getUTCDate()));n.setUTCDate(n.getUTCDate()+4-(n.getUTCDay()||7));let r=Math.ceil(((n-Date.UTC(n.getUTCFullYear(),0,1))/864e5+1)/7);return`${n.getUTCFullYear()}-W${String(r).padStart(2,`0`)}`}return b4(t)},S4=(e,t)=>{let n=h4[e]?.cadence??`daily`,r=new Date(t),i=r.getUTCFullYear(),a=r.getUTCMonth(),o=r.getUTCDate();return n===`monthly`?Date.UTC(i,a+1,1)-t:n===`weekly`?Date.UTC(i,a,o+(8-(r.getUTCDay()||7)))-t:Date.UTC(i,a,o+1)-t},C4=e=>{let t=0x811c9dc5;for(let n=0;n<e.length;n++)t^=e.charCodeAt(n),t=Math.imul(t,16777619);return t>>>0},w4=e=>{let t=e>>>0;return()=>{t=t+0x6d2b79f5>>>0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}},T4=(e,[t,n])=>t+Math.floor(e()*(n-t+1)),E4=(e,t)=>{let n=_4.map(e=>e.key);if(t===`all`)return n;if(t===`buying`)return n.filter(e=>e.startsWith(`buy:`)||e===`speedUp`);let r=e()<.5,i=n.filter(t=>t===`buy:${q[0].id}`?!0:t.startsWith(`buy:`)?e()<.65:t.startsWith(`tickspeed:`)?r:e()<.5);return i.length===n.length?i.filter(e=>e!==`scaleUp`):i},D4=(e,t)=>e.runLevers===t?e:{...e,runLevers:t},O4=e=>e.startBytes*8,k4=e=>`${e.scaleUpCount??0}|${e.overclockLastClaimCompletedLevels??``}|${e.lastTierXpConsumed??0}`,A4=(e,t,n)=>{let r=D4(t,n.levers);return k4(e)===k4(r)?r:{...r,resources:{...r.resources,[Bn]:O4(n)}}},j4={buyTier:{make:e=>iu(e,f4)},tierTickspeed:{make:e=>zg(e)},clockSpeed:{make:()=>p_},scaleUp:{make:()=>V_},overclock:{make:()=>W_},restage:{make:e=>$_(e)},automation:{make:e=>Object.hasOwn(v4,e?.key??``)?v4[e.key].set(!!e.enabled):e=>e}},M4=q[q.length-1],N4=Object.entries({balance:{weight:2,amount:!0,describe:e=>`Reach a balance of ${X(e)} B`},own:{weight:1,amount:!0,wholeUnits:!0,perTier:!0,describe:(e,t)=>`Own ${X(e)} ${t.name}`},levels:{weight:1,perTier:!0,describe:(e,t)=>`Complete ${e} level${e===1?``:`s`} of ${t.name}`},clock:{weight:2,describe:e=>`Reach Accelerate level ${e}`},overclock:{weight:3,describe:e=>`Overclock at ${e} ${M4.symbol} levels`}}).flatMap(([e,t])=>t.perTier?q.map(n=>({key:`${e}:${n.id}`,kind:e,tier:n,...t})):[{key:e,kind:e,...t}]),P4=Object.fromEntries(N4.map(e=>[e.key,e])),F4=Object.fromEntries(N4.map(e=>[e.key,0])),I4={balance:0,clock:0,owned:{},purchaseLevels:{}},L4=(e,t=e)=>({...e,runPeaks:oo(e.runPeaks??I4,t)}),R4=(e,t,n)=>{let r=t.runPeaks,i={...n,balance:Math.max(n.balance,r.balance/8),clock:Math.max(n.clock,r.clock)};for(let e of q)i[`own:${e.id}`]=Math.max(n[`own:${e.id}`],r.owned[e.id]??0),i[`levels:${e.id}`]=Math.max(n[`levels:${e.id}`],(r.purchaseLevels[e.id]??1)-1);let a=al(t)??0;return a!==(al(e)??0)&&(i.overclock=Math.max(n.overclock,a)),i},z4=(e,t,n,r)=>{let i=e.game,a=A4(i,L4(Jl(n,f4,{zeroOwnedAutobuyerPriority:!0})(i)),t);return r&&k4(i)!==k4(a)&&r(a),{game:a,metrics:R4(i,a,e.metrics)}},B4=(e,t,n,r,i)=>{let a=e.game,o=j4[n].make(r)(a);if(o===a)return e;let s=A4(a,L4({...o,runPeaks:a.runPeaks},o),t);return i&&k4(a)!==k4(s)&&i(s),{game:s,metrics:R4(a,s,e.metrics)}},V4=[[`clockSpeed`],...q.map(e=>e.id).reverse().map(e=>[`buyTier`,e]),[`scaleUp`],[`overclock`]],H4=(e,t,n)=>{let r=e;for(let e=0;e<d4;e++){let e=r;for(let[r,i]of V4)e=B4(e,t,r,i,n);if(e===r)break;r=e}return r},U4=e=>({...e,runPeaks:oo(I4,e)}),W4=e=>({game:e,metrics:R4(e,e,F4)}),G4=(e,t,n,r,i)=>{let a=H4(W4(e),t,i),o=[a.metrics];for(let e=0;e<r;e++)a=H4(z4(a,t,n,i),t,i),o.push(a.metrics);return o},K4=(e,t=0)=>e.map(e=>[t,e,!0]),q4=[K4([`scaleUp`,`restage`,`overclock`]),K4([`scaleUp`,`restage`]),[...K4([`scaleUp`,`restage`]),...K4([`overclock`],1)],[...K4([`scaleUp`,`restage`]),...K4([`overclock`],2)],[...K4([`scaleUp`,`restage`,`overclock`]),[1,`overclock`,!1]],[...K4([`scaleUp`,`restage`,`overclock`]),[2,`scaleUp`,!1],[2,`overclock`,!1]],K4([`overclock`,`restage`])],J4=(e,t)=>{let n=new Map;for(let[r,i,a]of e){let e=r*t;n.set(e,[...n.get(e)??[],[`automation`,{key:i,enabled:a}]])}return[...n].map(([e,t])=>({step:e,actions:t})).sort((e,t)=>e.step-t.step)},Y4=(e,t,n,r,i)=>{let a=W4(e),o=[];for(let e=0;e<=r;e++){e>0&&(a=z4(a,t,n));let r=i.find(t=>t.step===e);if(r)for(let[e,n]of r.actions)a=B4(a,t,e,n);o.push(a.metrics)}return o},X4=(e,t)=>{if(!(e>0))return 0;let n=10**(Math.floor(Math.log10(e))-t+1),r=Math.floor(e/n)*n;for(;r>e;)r-=n;return r},Z4=e=>({scaleUps:Math.max(0,...Object.values(e.scaleUpTierCounts??{})),overclock:al(e)??0}),Q4=(e,t,n,r)=>{let i=Math.max(t,r);if(!e.amount)return n>i?n:null;for(let e=1;e<=4;e++){let t=X4(n,e);if(t>i)return t}return null},$4=(e,t)=>{let n=[...t],r=[];for(;n.length>0;){let t=e()*n.reduce((e,t)=>e+t.weight,0),i=n.findIndex(e=>(t-=e.weight)<0);i<0&&(i=n.length-1),r.push(...n.splice(i,1))}return r},e3=(e,t,n,r=``)=>{let i=h4[t],a=n===`fallback`,o=C4(`${r?`${r}|`:``}${e}|${t}|v12|${n}`),s=w4(o),c=a?1e6:m4[Math.floor(s()*m4.length)]*10**T4(s,i.startExponent),l=[];if(!a){let e=[...g4],t=T4(s,i.modifierCount);for(let n=0;n<t;n++){let[t]=e.splice(Math.floor(s()*e.length),1);l.push({lever:t.lever,value:t.values[Math.floor(s()*t.values.length)]})}}let u=Object.fromEntries(l.map(e=>[e.lever,e.value])),d=a?[]:E4(s,i.automations),f=!!i.checkInSeconds&&!a,p=a?0:T4(s,i.warmupSeconds.map(e=>e/u4))*u4,m=i.seconds/i.stepSeconds,h=m/2,g=i.botCeilingSeconds/i.stepSeconds,_=a?g:h+1+Math.floor(s()*(g-h)),v={dateId:e,formatId:t,seed:o,generatorVersion:12,limitSeconds:i.seconds,stepSeconds:i.stepSeconds,startBytes:c,levers:u,conditions:l.map(e=>g4.find(t=>t.lever===e.lever).describe(e.value)),automations:d},y=os();y.resources={...y.resources,[Bn]:O4(v)};for(let e of d)y=v4[e].unlock(y);y=U4(D4(y,u));let b=y;G4(y,v,u4,p/u4,e=>{b=e});for(let e of a?[]:i.startPaused??[])b=A4(b,v4[e].set(!1)(b),v);b=U4(b);let x=[W4(b).metrics];for(let e=W4(b),t=0;t<m;t++)e=z4(e,v,i.stepSeconds),x.push(e.metrics);if(x[m].balance>1e80)return null;let S=x[m],C=a?N4:$4(s,N4),w=(e,t)=>{let n=Q4(e,t[h][e.key],t[_][e.key],S[e.key]);if(n===null)return null;let r=t.findIndex(t=>t[e.key]>=n)*i.stepSeconds;return r>=i.seconds/2&&r<=i.botCeilingSeconds?{objective:e,target:n,botSeconds:r}:null},T=null;if(f){let e=q4.map(e=>J4(e,i.checkInSeconds/i.stepSeconds)).map(e=>({plan:e,series:Y4(b,v,i.stepSeconds,_,e)})).filter(e=>e.series[_].balance<=l4);for(let t of C){let n=e.reduce((e,n)=>!e||n.series[_][t.key]>e.series[_][t.key]?n:e,null),r=n&&w(t,n.series);if(r){T={...r,plan:n.plan};break}}}else{let e=G4(b,v,i.stepSeconds,_);if(e[_].balance>1e80)return null;for(let t of C)if(T=w(t,e)){T={...T,plan:null};break}}if(!T)return null;let{objective:E,target:D,botSeconds:O,plan:k}=T;return{def:{...v,objective:{key:E.key,kind:E.kind,target:D,label:E.describe(D,E.tier)},headStart:Z4(b)},startGame:b,validation:{attempt:n,warmupSeconds:p,botSeconds:O,plan:k}}},t3=new Map,n3=(e,t,n=``)=>{let r=`${n}|${e}|${t}`,i=t3.get(r);if(!i){for(let r=0;r<8&&!i;r++)i=e3(e,t,r,n);i??=e3(e,t,`fallback`),t3.size>64&&t3.clear(),t3.set(r,i)}return i},r3=(e,t)=>n3(e,t).def,i3=(e,t)=>{let{def:n,startGame:r}=n3(e,t);return Object.fromEntries(n.automations.map(e=>[e,y4(r,e)]))},a3={balance:[`Byte Me`,`An eye on the balance. A finger off the Buy button.`],own:[`Tier Pressure`,`One tier takes the spotlight. How many can you put to work?`],levels:[`Going Up`,`The units are only the beginning. Take one tier to the next level.`],clock:[`Local Motion`,`Make the clock work for you.`],overclock:[`Second Wind`,`Starting over is the plan. The trick is when.`]},o3=e=>{let t=e?.objective?.kind,[n,r]=(e?.formatId===`1h`?{own:[`Unit Economics`,`The whole Factory can work toward one tier. Where will you invest?`]}:e?.formatId===`10h`?{own:[`Stock Option`,`Build up one tier without losing sight of the rest of the Factory.`],levels:[`Release Management`,`One tier has a long runway. How far can you level it up?`]}:{})[t]??a3[t]??[`Factory Sprint`,`See what this run has in store.`];return{title:n,hook:r}};typeof DedicatedWorkerGlobalScope<`u`&&globalThis instanceof DedicatedWorkerGlobalScope&&globalThis.addEventListener(`message`,({data:e})=>{for(let{period:t,id:n}of e)globalThis.postMessage([t,n,o3(r3(t,n))])});var s3=(e,t,n)=>n3(e,t,n),c3=e=>e.metrics?.[e.def.objective?.key]??0,l3=e=>c3(e)>=e.def.objective?.target,u3=(e,t=null)=>{let n=e.def.objective;if(!n)return 0;let r=c3(e);if(r>=n.target)return 1;let i=P4[n.key]?.amount?e=>Math.log10(Math.max(1,e)):e=>e,a=i(Number.isFinite(t)?t:0),o=i(n.target)-a;return o>0?Math.min(1,Math.max(0,(i(r)-a)/o)):0},d3=/^\d{4}-\d{2}-\d{2}$/,f3=(e,t,n)=>({...e,daily:{...e.daily,runs:{...e.daily.runs,[t]:n}}}),p3=(e,t,n)=>{let r=e.daily.runs[t];if(!r)return e;let i=l3(r),a=r.simSeconds>=r.def.limitSeconds;if(!i&&!a)return e;let o=d3.test(r.def.dateId)&&h4[t].cadence!==`daily`?x4(t,r.startedAt):r.def.dateId,s=e.daily.results[o]?.[t]??{won:!1,bestSeconds:null,attempts:0},c=i?s.bestSeconds===null?r.simSeconds:Math.min(s.bestSeconds,r.simSeconds):s.bestSeconds,l={won:s.won||i,bestSeconds:c,attempts:s.attempts+1,lastOutcome:i?`won`:`expired`,lastFinishedAt:n},u=f3(e,t,null);return{...u,daily:{...u.daily,results:{...u.daily.results,[o]:{...u.daily.results[o],[t]:l}}}}},m3=(e,t,n)=>({def:e,game:t,startedAt:n,lastTickAt:n,simSeconds:0,metrics:W4(t).metrics}),h3=(e,t)=>{let{stepSeconds:n,limitSeconds:r}=e.def,i=Math.max(0,Math.round((r-e.simSeconds)/n)),a=Math.min(i,Math.max(0,Math.floor((t-e.lastTickAt)/1e3/n))),o=t<e.lastTickAt?t:e.lastTickAt+a*n*1e3;if(a===0&&o===e.lastTickAt)return e;let s={game:e.game,metrics:e.metrics},c=0;for(;c<a&&(s=z4(s,e.def,n),c++,!(s.metrics[e.def.objective.key]>=e.def.objective.target)););return{...e,...s,lastTickAt:o,simSeconds:e.simSeconds+c*n}},g3=e=>l3(e)||e.simSeconds>=e.def.limitSeconds,_3=(e,t,n)=>{if(!Object.hasOwn(j4,t))return e;let r={game:e.game,metrics:e.metrics},i=B4(r,e.def,t,n);return i===r?e:{...e,...i}},v3=(e,t,n)=>r=>{if(!Tc(r)||!h4[e]||r.daily.runs[e])return r;let i=x4(e,t);if(n&&n.period!==i)return r;let{def:a,startGame:o}=n3(i,e),s=o;for(let e of a.automations??[]){let t=n?.automations?.[e];typeof t==`boolean`&&(s=v4[e].set(t)(s))}return f3(r,e,m3(a,s,t))},y3=e=>t=>t.daily.runs[e]?f3(t,e,null):t,b3=(e,t)=>Number.isFinite(e.startedAt)?e.startedAt+S4(t,e.startedAt):1/0,x3=(e,t)=>e.daily?.autoPause?.[t]===!0,S3=e=>p4.some(({id:t})=>x3(e,t)),C3=(e,t,n)=>!!e&&Number.isFinite(e.pausedAt)&&!e.pauseLocked&&n<b3(e,t),w3=(e,t)=>({...e,lastTickAt:e.lastTickAt+Math.max(0,t-e.pausedAt),pausedAt:null}),T3=(e,t,n)=>{let r=e.daily.runs[t];return!!r&&!r.pauseLocked&&r.def.dateId===x4(t,n)},E3=(e,t)=>n=>{if(!T3(n,e,t))return n;let r=x3(n,e)&&C3(n.daily.runs[e],e,t),i=v3(e,t)(y3(e)(n)),a=i.daily.runs[e];return r&&a?f3(i,e,{...a,pausedAt:t}):i},D3=e=>t=>K3(e)(O3(e)(t)),O3=e=>t=>{let n=t;for(let t of p4){let r=n.daily?.runs?.[t.id];if(!r)continue;let i=r;if(i.def.generatorVersion!==12){n=f3(n,t.id,null);continue}let a=b3(i,t.id);if(Number.isFinite(i.pausedAt)){if(x3(n,t.id)&&C3(i,t.id,e))continue;i=w3(i,Math.min(e,a))}e>=a&&!i.pauseLocked&&(i={...i,pauseLocked:!0});let o=h3(i,e);o===i&&i.simSeconds<i.def.limitSeconds?i!==r&&(n=f3(n,t.id,i)):n=p3(f3(n,t.id,o),t.id,e)}return n},k3=(e,t,{fromLastTick:n=!1}={})=>r=>{if(!S3(r))return D3(t)(r);let i=n?r:D3(t)(r);for(let{id:r}of p4){let a=i.daily.runs[r];if(!a)continue;let o=b3(a,r);if(r===e&&Number.isFinite(a.pausedAt))i=f3(i,r,w3(a,Math.min(t,o)));else if(r!==e&&x3(i,r)&&!a.pauseLocked&&!Number.isFinite(a.pausedAt)){let e=n?Math.min(a.lastTickAt,t):t;e<o&&(i=f3(i,r,{...a,pausedAt:e}))}}return D3(t)(i)},A3=(e,t,n,r)=>i=>{if(!p4.some(({id:t})=>t===e)||x3(i,e)===t)return i;let a=D3(r)(i),o={...a.daily.autoPause??{}};return t?o[e]=!0:delete o[e],k3(n,r)({...a,daily:{...a.daily,autoPause:o}})},j3=(e,t,n,r)=>i=>{if(!Object.hasOwn(j4,t))return i;let a=D3(r)(i),o=a.daily.runs[e];if(!o)return a;if(C3(o,e,r)){let r=n?.key;if(t!==`automation`||!Object.hasOwn(v4,r)||!o.def.automations?.includes(r)||typeof n.enabled!=`boolean`)return a;let i=v4[r].set(n.enabled)(o.game);return i===o.game?a:f3(a,e,{...o,game:i})}let s=_3(o,t,n);return s===o?a:K3(r)(p3(f3(a,e,s),e,r))},M3={"10m":`booster`,"1h":`nextBooster`,"10h":`monthlySpeed`},N3=864e5,P3=e=>Date.parse(`${e}T00:00:00Z`),F3=e=>new Date(e).toISOString().slice(0,10),I3=(e,t)=>{let n=Math.max(1,Gc(e));return t===`1h`?Math.min(ei.length,n+1):n},L3=(e,t)=>`${e}|${t}`,R3=(e,t)=>{let n=e.daily?.results??{},r=e.daily?.repairs??{},i=Object.keys(n).filter(e=>d3.test(e)&&n[e]?.[`10m`]?.won).sort();if(i.length===0)return{streak:0,repair:null,forfeited:!1,run:0,milestones:0,milestoneDates:[]};let a=x4(`10m`,t),o=e.daily?.runs?.[`10m`]?.def?.dateId,s=P3(i[0]),c=P3(a),l=0,u=0,d=[],f=[],p=!1;for(let e=s;e<=c;e+=N3){let t=F3(e);if(n[t]?.[`10m`]?.won)l+=1,u+=1,f=[],p=!1,u>=10&&(d.push(t),u=0);else if(t===a||t===o){t!==a&&(u=0);continue}else{if(u=0,r[t]){f=[];continue}if(p)continue;f.push(t),l=Math.max(0,l-10),f.length>=10&&(p=!0,l=0,f=[])}}let m=F3(c-10*N3),h=f.filter(e=>e>=m),g=h.length>0?{dates:h,cost:h.length*(h.length+1)/2}:null;return{streak:l,repair:g,forfeited:p,run:u,milestones:d.length,milestoneDates:d}},z3=(e,t,n=R3(e,t))=>{let r=b4(t),i=P3(r),a=e.daily??{},o=a.results??{},s=a.runs?.[`10m`]?.def?.dateId,c=new Set(n.repair?.dates??[]),l=a.checkpointReceipts??{},u=o[r]?.[`10m`]?.won?i:i-N3,d=F3(u-9*N3),f=Object.keys(o).some(e=>d3.test(e)&&e<d&&o[e]?.[`10m`]?.won);return Array.from({length:10},(e,t)=>{let n=F3(u-(10-t-1)*N3),r;return o[n]?.[`10m`]?.won?(r=`won`,f=!0):r=a.repairs?.[n]?`repaired`:n===s?`pending`:c.has(n)?`repairable`:f?`missed`:`empty`,{date:n,status:r,checkpoints:l[n]??0}})},B3=e=>{let t=Object.entries(e.daily?.rewarded??{}).filter(([e,t])=>e.endsWith(`|10h`)&&t===!0).length,n=Object.values(e.daily?.repairs??{}).reduce((e,t)=>e+(Number.isFinite(t)?t:1),0);return Math.max(0,t+(e.daily?.streakPaid??0)-n)},V3=[`ask`,`save`,`spend`],H3=e=>V3.includes(e.daily?.rewardChoice)?e.daily.rewardChoice:`ask`,U3=e=>t=>!V3.includes(e)||!t.daily||H3(t)===e?t:{...t,daily:{...t.daily,rewardChoice:e}},W3=e=>{let t=[];for(let[n,r]of Object.entries(e.daily?.results??{}))for(let i of p4){let a=L3(n,i.id);if(M3[i.id]===`monthlySpeed`||!r?.[i.id]?.won||e.daily?.rewarded?.[a])continue;let o=e.daily?.rewardTiers?.[a]??I3(e,i.id);t.push({key:a,periodId:n,formatId:i.id,tier:o,full:km(e,o)<1})}return t},G3=(e,t,n)=>n===`spend`?qc(t)(e):Kc(t)(e),K3=e=>t=>{if(!t.daily)return t;let n=H3(t),r=t,i=t.daily.rewarded??{},a=t.daily.rewardTiers??{},o=a,s=0;for(let[e,a]of Object.entries(t.daily.results??{}))for(let t of p4){let c=L3(e,t.id);if(a?.[t.id]?.won&&!i[c]){if(M3[t.id]===`monthlySpeed`)s+=1,i={...i,[c]:`monthlySpeed`};else{{let e=o[c]??I3(r,t.id);o[c]===void 0&&(o={...o,[c]:e});let i=km(r,e)<1?`spend`:n===`ask`?null:n;if(!i)continue;let a=G3(r,e,i);if(a===r)continue;r=a}i={...i,[c]:!0}}}}let c=i===t.daily.rewarded&&o===a?r:{...r,daily:{...r.daily,rewarded:i,rewardTiers:o}},{streak:l,milestones:u,milestoneDates:d}=R3(c,e),f=c.daily.streakPaid??0,p=Math.max(f,u),m=B3({daily:{...c.daily,streakPaid:p}}),h=(c.daily.monthlySpeedWins??0)+s;if(c===t&&l===t.daily.streak&&m===t.daily.checkpoints&&p===f)return t;let g=c.daily.checkpointReceipts??{};if(p>f){let t=F3(P3(b4(e))-10*N3);g=Object.fromEntries(Object.entries(g).filter(([e])=>e>=t));for(let e of d.slice(f))e>=t&&(g[e]=(g[e]??0)+1)}return{...c,daily:{...c.daily,streak:l,checkpoints:m,streakPaid:p,checkpointReceipts:g,monthlySpeedWins:h}}},q3=(e,t,n)=>r=>{let i=W3(r).find(t=>t.key===e);if(!i||![`save`,`spend`].includes(t))return r;let a=G3(r,i.tier,t);return a===r?r:K3(n)({...a,daily:{...a.daily,rewarded:{...a.daily.rewarded??{},[e]:!0}}})},J3=e=>t=>{let{repair:n}=R3(t,e);if(!n||B3(t)<n.cost)return t;let r={...t.daily.repairs??{}};return n.dates.forEach((e,t)=>{r[e]=t+1}),K3(e)({...t,daily:{...t.daily,repairs:r}})},Y3=(e,t)=>{if(!Tc(e))return 0;let n=p4.filter(({id:n})=>!e.daily?.runs?.[n]&&!e.daily?.results?.[x4(n,t)]?.[n]).length;return!ph(e)||H3(e)!==`ask`?n:n+W3(e).filter(e=>!e.full).length},X3=6048e5,Z3=Date.UTC(2020,0,1),Q3=Date.UTC(2100,0,1),$3=20,e6=/^\d{4}-W\d{2}$/,t6=/^\d{4}-\d{2}-\d{2}$/,n6=e=>ar.enabled&&Tc(e),r6=e=>Math.min(10,Math.max(0,Math.floor(Number.isFinite(e)?e:0))),i6=e=>Math.max(1,r6(e)),a6=e=>{let t=i6(e),n=t<10?(10-t)*10:0,r=(t-1)*10;return{up:n,stay:100-n-r,down:r}},o6=(e,t)=>{let n=i6(e),{up:r,stay:i}=a6(n);return t<=r?r6(n+1):t<=r+i?n:r6(n-1)},s6=(e,t)=>{let n=1;for(let r=1;r<=t;r++)n=n*(e-t+r)/r;return n},c6=e=>s6(9,i6(e)-1)/512,l6=e=>{let t=i6(e),n=0;for(let e=1;e<t;e++)n+=c6(e);return[n,n+c6(t)]},u6=e=>10**(sr*(.5-e)),d6=e=>{let t=0x811c9dc5;for(let n=0;n<e.length;n++)t^=e.charCodeAt(n),t=Math.imul(t,16777619);return t>>>0},f6=e=>{let t=e||1;return()=>{t=t+0x6d2b79f5>>>0;let e=t;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}},p6=e=>11-r6(e),m6=({won:e,seconds:t,limitSeconds:n,progress:r})=>e&&Number.isFinite(t)&&t>0?t:r>0&&Number.isFinite(n)&&n>0?n/Math.min(r,1):1/0,h6=(e,t)=>{if(!(Number.isFinite(e)&&e>0&&Number.isFinite(t)&&t>0))return 0;let n=100*t/e;return Number.isFinite(n)?n:0},g6=(e,t)=>{let n=i6(t),[r,i]=l6(n),a=f6(d6(`hackathon|${e}|L${n}`)),o=[];for(let e=0;e<99;e++){let t=u6(r+(e+.5)/99*(i-r)),n=0;for(let e=0;e<7;e++)n+=100/(t*10**(cr*(2*a()-1)));o.push(n)}return o.sort((e,t)=>t-e)},_6=(e,t)=>1+t.filter(t=>t>e).length,v6=e=>{let t=new Date(e);return Date.UTC(t.getUTCFullYear(),t.getUTCMonth(),t.getUTCDate())-(t.getUTCDay()+6)%7*864e5},y6=e=>{let t=new Date(v6(e)),n=new Date(t.getTime()+2592e5),r=n.getUTCFullYear(),i=Math.ceil(((n-Date.UTC(r,0,1))/864e5+1)/7);return`${r}-W${String(i).padStart(2,`0`)}`},b6=()=>({level:0,joinedWeek:null,joinedAt:null,settledAt:null,problems:{},practice:{weekId:null,used:0},results:{},run:null,lastRun:null,seenDay:null,clock:{offsetMs:0,syncedAt:null}}),x6=e=>Number.isFinite(e)&&e>=Z3&&e<Q3?v6(e):null,S6=e=>typeof e==`object`&&!!e&&!Array.isArray(e),C6=e=>Number.isFinite(e)&&e>0?e:0,w6=e=>{let t=b6();if(!S6(e))return t;let n=(e,t,n)=>Object.fromEntries(Object.entries(S6(e)?e:{}).filter(([e,n])=>t.test(e)&&S6(n)).map(([e,t])=>[e,n(t)]));return{level:x6(e.joinedAt)===null?0:r6(e.level),joinedWeek:typeof e.joinedWeek==`string`&&e6.test(e.joinedWeek)?e.joinedWeek:null,joinedAt:x6(e.joinedAt),settledAt:x6(e.joinedAt)===null?null:x6(e.settledAt)??x6(e.joinedAt),problems:n(e.problems,t6,e=>({attempts:Math.min(11,Math.floor(C6(e.attempts))),bestPoints:C6(e.bestPoints)})),practice:S6(e.practice)&&typeof e.practice.weekId==`string`&&e6.test(e.practice.weekId)?{weekId:e.practice.weekId,used:Math.min(5,Math.floor(C6(e.practice.used)))}:t.practice,results:n(e.results,e6,e=>({level:r6(e.level),rank:e.rank===null?null:Math.min(100,Math.max(1,Math.floor(e.rank)||100)),outcome:[`up`,`stay`,`down`].includes(e.outcome)?e.outcome:`stay`,points:C6(e.points)})),run:E6(e.run),lastRun:D6(e.lastRun),clock:{offsetMs:T6(e.clock?.offsetMs)&&Math.abs(e.clock.offsetMs)<316224e5?e.clock.offsetMs:0,syncedAt:null},seenDay:typeof e.seenDay==`string`&&t6.test(e.seenDay)&&x6(Date.parse(`${e.seenDay}T00:00:00Z`))!==null?e.seenDay:null}},T6=e=>Number.isFinite(e),E6=e=>S6(e)&&typeof e.problemId==`string`&&t6.test(e.problemId)&&S6(e.def)&&S6(e.def.objective)&&S6(e.game)&&S6(e.metrics)&&[e.startedAt,e.lastTickAt,e.simSeconds,e.referenceSeconds,e.def.objective.target].every(T6)&&e.def.stepSeconds>0&&e.def.limitSeconds>0?{...e,practice:e.practice===!0,startValue:C6(e.startValue)}:null,D6=e=>S6(e)&&typeof e.problemId==`string`&&t6.test(e.problemId)?{problemId:e.problemId,practice:e.practice===!0,won:e.won===!0,seconds:T6(e.seconds)?e.seconds:null,points:C6(e.points)}:null,O6=e=>e.hackathon??b6(),k6=e=>new Date(e).toISOString().slice(0,10),A6=e=>y6(Date.parse(`${e}T00:00:00Z`)),j6=e=>t=>{let n=O6(t);if(!n6(t)||n.joinedAt!==null)return t;let r=v6(e);return{...t,hackathon:{...n,joinedWeek:y6(e),joinedAt:r,settledAt:r}}},M6=e=>k6(e),N6=(e,t)=>Math.max(0,p6(O6(e).level)-(O6(e).problems[t]?.attempts??0)),P6=(e,t)=>e.seenDay!==null&&e.seenDay!==void 0&&t<e.seenDay,F6=e=>t=>{let n=O6(t),r=M6(e);return n.joinedAt===null||n.seenDay&&n.seenDay>=r?t:{...t,hackathon:{...n,seenDay:r}}},I6=(e,t)=>n=>{let r=O6(n);if(!n6(n)||r.joinedAt===null||r.settledAt!==v6(t)||e!==M6(t)||P6(r,e)||N6(n,e)<=0)return n;let i=r.problems[e]??{attempts:0,bestPoints:0};return{...n,hackathon:{...r,problems:{...r.problems,[e]:{...i,attempts:i.attempts+1}}}}},L6=(e,t,n)=>r=>{let i=O6(r),a=i.problems[e];return!n6(r)||!a||a.attempts<=0||e!==M6(n)||!Number.isFinite(t)||!(t>a.bestPoints)?r:{...r,hackathon:{...i,problems:{...i.problems,[e]:{...a,bestPoints:t}}}}},R6=(e,t)=>{let n=O6(e);if(n.level<8)return 0;let r=n.practice?.weekId===y6(t)?n.practice.used:0;return Math.max(0,5-r)},z6=e=>t=>{let n=O6(t);if(!n6(t)||n.joinedAt===null||n.settledAt!==v6(e)||R6(t,e)<=0||P6(n,M6(e)))return t;let r=y6(e),i=n.practice?.weekId===r?n.practice.used:0;return{...t,hackathon:{...n,practice:{weekId:r,used:i+1}}}},B6=(e,t)=>Object.entries(O6(e).problems).filter(([e])=>A6(e)===t).reduce((e,[,t])=>e+t.bestPoints,0),V6=e=>Object.fromEntries(Object.entries(e).sort(([e],[t])=>e<t?1:-1).slice(0,10)),H6=Array(99).fill(0),U6=(e,t,n)=>{let r=r6(e);if(!(t>0))return{rank:null,next:0};if(r===0)return{rank:null,next:1};let i=_6(t,or.enabled?g6(n,r):H6);return{rank:i,next:Math.max(1,o6(r,i))}},W6=e=>t=>{let n=O6(t);if(n.joinedAt===null)return t;let r=v6(e),i=n.settledAt??n.joinedAt;if(i>=r)return t;let{level:a}=n;i<r-$3*X3&&(i=r-$3*X3,a=0);let o={...n.results};for(;i<r;i+=X3){let e=y6(i);if(o[e])continue;let n=B6(t,e),{rank:r,next:s}=U6(a,n,e);o[e]={level:a,rank:r,outcome:s>a?`up`:s<a?`down`:`stay`,points:n},a=s}let s=Object.fromEntries(Object.entries(n.problems).filter(([e])=>Date.parse(`${e}T00:00:00Z`)>=r));return{...t,hackathon:{...n,level:a,settledAt:r,problems:s,results:V6(o)}}},G6=864e5,K6=e=>Date.parse(`${e}T00:00:00Z`)+G6,q6=e=>{let{def:t,startGame:n,validation:r}=s3(e,`10m`,`hackathon`);return{def:t,startGame:n,referenceSeconds:r.botSeconds}},J6=e=>u3(e,e.startValue),Y6=e=>h6(m6({won:l3(e),seconds:e.simSeconds,limitSeconds:e.def.limitSeconds,progress:J6(e)}),e.referenceSeconds),X6=(e,t)=>({...e,hackathon:{...O6(e),...t}}),Z6=(e,t)=>{let{run:n}=O6(e);if(!n)return e;let r=l3(n),i=Y6(n),a=K6(n.problemId),o=Math.max(a-G6,Math.min(t,a-1));return X6(n.practice?e:L6(n.problemId,i,o)(e),{run:null,lastRun:{problemId:n.problemId,practice:n.practice,won:r,seconds:r?n.simSeconds:null,points:i}})},Q6=e=>t=>{let{run:n}=O6(t);if(!n)return t;if(n.def.generatorVersion!==12)return X6(t,{run:null});let r=K6(n.problemId),i=h3(n,Math.min(e,r)),a=i===n?t:X6(t,{run:i});return g3(i)||e>=r?Z6(a,e):a},$6=e=>n6(e)||O6(e).joinedAt!==null,eb=e=>t=>$6(t)?W6(e)(Q6(e)(F6(e)(j6(e)(t)))):t,tb=(e,t)=>n=>!Number.isFinite(e)||!Number.isFinite(t)?n:X6(n,{clock:{offsetMs:e,syncedAt:t}}),nb=(e,t)=>{let n=O6(e).clock?.syncedAt;return Number.isFinite(n)&&t>=n&&t-n<=6e4},rb=(e,{practice:t=!1}={})=>n=>{if(!nb(n,e))return n;let r=eb(e)(n),i=e=>X6(e,{clock:{...O6(e).clock,syncedAt:null}});if(O6(r).run)return i(r);let a=M6(e),o=t?z6(e)(r):I6(a,e)(r);if(o===r)return i(r);let{def:s,startGame:c,referenceSeconds:l}=q6(a),u=m3(s,c,e),{clock:d}=O6(o);return X6(o,{run:{...u,problemId:a,practice:t,startValue:c3(u),referenceSeconds:l},clock:{...d,syncedAt:null}})},ib=(e,t,n)=>r=>{let i=eb(n)(r),{run:a}=O6(i);if(!a)return i;let o=_3(a,e,t);if(o===a)return i;let s=X6(i,{run:o});return g3(o)?Z6(s,n):s},ab=e=>t=>Z6(eb(e)(t),e),ob=e=>!!e&&Object.prototype.toString.call(e)===`[object Object]`&&(Object.getPrototypeOf(e)===null||Object.getPrototypeOf(e)===Object.prototype),sb=new Set([`Tens`,`Thousands`,`Millions`,`Billions`,`Trillions`,`Quadrillions`,`Pentillions`,`Hexillions`,`Septillions`,`Octillions`,`Nonillions`,`Decillions`]),cb=[`resources`,`owned`,`purchased`,`purchaseLevels`,`purchaseLevelProgress`,`autobuyers`,`autobuyersEnabled`,`tickspeedLevels`,`autobuyerAttemptBudgets`,`tierProductionAccumulators`,`smartAutobuyer`,`tierTickspeedAutobuyer`,`tierTickspeedAutobuyerEnabled`,`everUnlockedTierIds`],lb=e=>e&&ob(e)&&Object.keys(e).some(e=>sb.has(e)),ub=e=>{if(!e||!ob(e)||e.saveSchemaVersion===3)return null;if(e.resources?.Ones!==void 0)return`legacy_money_id`;let t=e.intro;if(t===void 0){if(cb.some(t=>{let n=e[t];return n&&ob(n)&&Object.keys(n).length>0}))return`missing_intro`}else{if(t.completed!==void 0&&t.mainGameUnlocked===void 0)return`legacy_intro_gate`;if(t.storageBanks!==void 0||t.storageBanksBuiltTotal!==void 0||t.storageAutoRedeemedSizes!==void 0)return`legacy_storage_fields`}return e.prestige?.pp!==void 0&&e.prestige?.xp===void 0?`legacy_prestige_xp`:e.prestige?.level!==void 0&&e.prestige?.count===void 0?`legacy_prestige_count`:e.autobuyers&&Object.values(e.autobuyers).some(e=>e===!0||e===!1)?`legacy_boolean_autobuyers`:e.autoPrestige===!0||e.autoPrestige===!1?`legacy_boolean_auto_prestige`:cb.some(t=>lb(e[t]))?`legacy_tier_ids`:null},db=[[`reboot`,`purge`],[`prestige`,`purge`],[`autoReboot`,`autoPurge`],[`autoPrestige`,`autoPurge`],[`autoRebootEnabled`,`autoPurgeEnabled`],[`autoPrestigeEnabled`,`autoPurgeEnabled`],[`autoRebootAttemptBudget`,`autoPurgeAttemptBudget`],[`autoPrestigeAttemptBudget`,`autoPurgeAttemptBudget`]],fb=[[`latency`,`speedUp`],[`reboot`,`purge`],[`prestige`,`purge`]],pb=[[`rebootNumber`,`purgeNumber`],[`prestigeNumber`,`purgeNumber`]],mb=(e,t)=>{if(!e||typeof e!=`object`)return e;let n={...e};for(let[e,r]of t)e in n&&(r in n||(n[r]=n[e]),delete n[e]);return n},hb=e=>{let t=mb(e,db);return t.automationIntervalLevels&&=mb(t.automationIntervalLevels,fb),t.automationAttemptBudgets&&=mb(t.automationAttemptBudgets,fb),Array.isArray(t.prestigeMuseum?.history)&&(t.prestigeMuseum={...t.prestigeMuseum,history:t.prestigeMuseum.history.map(e=>mb(e,pb))}),t},gb=e=>!!e&&Object.prototype.toString.call(e)===`[object Object]`&&(Object.getPrototypeOf(e)===null||Object.getPrototypeOf(e)===Object.prototype),_b=e=>{let{saveSchemaVersion:t,...n}=e;return n},vb=e=>{if(!gb(e))return{ok:!1,reason:`invalid_payload`};if(e.saveSchemaVersion===3)return{ok:!0,payload:_b(e)};if(e.saveSchemaVersion===1||e.saveSchemaVersion===2)return{ok:!0,payload:hb(_b(e))};let t=ub(e);return t?{ok:!1,reason:t}:{ok:!0,payload:hb(e)}},yb=e=>!!e&&Object.prototype.toString.call(e)===`[object Object]`&&(Object.getPrototypeOf(e)===null||Object.getPrototypeOf(e)===Object.prototype),bb=e=>JSON.parse(e,(e,t)=>{if(e!==`__proto__`&&e!==`constructor`&&e!==`prototype`)return t}),xb=()=>Vb(),Sb=(e,t=xb())=>{if(!t)return vb(e);if(!e||typeof e!=`object`||Array.isArray(e))return{ok:!1,reason:`invalid_payload`};let{saveSchemaVersion:n,...r}=e;return{ok:!0,payload:hb(r)}},Cb=`tens_game_state`,wb=`tens_last_save_timestamp`,Tb=`tens_saves_meta`,Eb=`dev`,Db=`tens_dev_state`,Ob=`tens_dev_timestamp`,kb=`TENS-SUPPORT`,Ab=e=>`tens_icloud_before_copy_${e}`,jb=e=>e===Eb?Db:e===`0`?Cb:`tens_slot_${e}_state`,Mb=e=>e===Eb?Ob:e===`0`?wb:`tens_slot_${e}_timestamp`,Nb=e=>`Game ${e+1}`,Pb=()=>({activeSlotId:`0`,unlockedSlotCount:1,supporterUnlocked:!1,supporterSource:null,slots:[{id:`0`,name:Nb(0)}]}),Fb=e=>String(e??``).trim().toUpperCase().replace(/[\s_]+/g,`-`).replace(/-+/g,`-`),Ib=()=>{try{let e=localStorage.getItem(Tb);return e?bb(e):null}catch{return null}},Lb=e=>{try{localStorage.setItem(Tb,JSON.stringify(e))}catch{}},Rb=e=>{let t=e.supporterUnlocked?3:1,n=[],r=new Map;if(e.slots)for(let t of e.slots)r.set(t.id,t);for(let e=0;e<t;e+=1){let t=String(e);n.push(r.get(t)??{id:t,name:Nb(e)})}let i=n.some(t=>t.id===e.activeSlotId)?e.activeSlotId:`0`;return{...e,unlockedSlotCount:t,activeSlotId:i,slots:n,supporterUnlocked:!!e.supporterUnlocked,supporterSource:e.supporterSource??null}},zb=e=>{let t=Pb();if(!yb(e))return t;let n=!!e.supporterUnlocked,r=new Map;if(Array.isArray(e.slots))for(let t of e.slots){if(!yb(t))continue;let e=String(t.id??``);if(!/^\d+$/.test(e))continue;let n=Number(e);n<0||n>=3||r.set(e,{id:e,name:typeof t.name==`string`&&t.name.trim()&&t.name.trim()!==`Save ${n+1}`?t.name.trim():Nb(n)})}return Rb({...t,supporterUnlocked:n,supporterSource:e.supporterSource===`code`||e.supporterSource===`dummy_purchase`?e.supporterSource:n?`code`:null,activeSlotId:String(e.activeSlotId??`0`),slots:Array.from(r.values())})},Bb=()=>{let e=zb(Ib());return Lb(e),e},Vb=()=>!1,Hb=()=>Vb()?Eb:Bb().activeSlotId,Ub=()=>{let e=Bb();if(e.supporterUnlocked)return{ok:!0,already:!0,meta:e};let t=Rb({...e,supporterUnlocked:!0,supporterSource:`code`});return Lb(t),{ok:!0,meta:t}},Wb=e=>{try{return localStorage.getItem(jb(e))!=null}catch{return!1}},Gb=()=>{let e=Bb(),t=[],n=new Map;for(let t of e.slots)n.set(t.id,t);for(let r=0;r<3;r+=1){let i=String(r),a=r<e.unlockedSlotCount,o=n.get(i);t.push({id:i,name:o?.name??Nb(r),unlocked:a,isActive:e.activeSlotId===i,isEmpty:!a||!Wb(i)})}return t},Kb=e=>{if(Vb())return{ok:!1,reason:`dev_mode_active`};let t=String(e),n=Bb(),r=Number(t);if(!Number.isInteger(r)||r<0||r>=n.unlockedSlotCount)return{ok:!1,reason:`locked`};if(n.activeSlotId===t)return{ok:!0,already:!0,meta:n};let i={...n,activeSlotId:t};return Lb(i),{ok:!0,meta:i}},qb=(e,t)=>{let n=String(e),r=Bb(),i=String(t??``).trim();if(!i)return{ok:!1,reason:`empty`};let a=r.slots.findIndex(e=>e.id===n);if(a<0)return{ok:!1,reason:`missing`};let o=r.slots.map((e,t)=>t===a?{...e,name:i.slice(0,40)}:e),s={...r,slots:o};return Lb(s),{ok:!0,meta:s}},Jb=e=>Fb(e)===`TENS-SUPPORT`?Ub():{ok:!1,reason:`invalid`},Yb=()=>!1,Xb=()=>({ok:!1,reason:`unavailable`}),Zb=()=>{let e=Bb();return e.slots.find(t=>t.id===e.activeSlotId)?.name??Nb(0)},Qb=(e=!1)=>{if(e)return`Reset Sandbox progress and start from the Byte Foundry? This cannot be undone.`;let t=Bb(),n=Zb(),r=[];return t.unlockedSlotCount>1&&r.push(`other game slots`),t.supporterUnlocked&&r.push(`your Supporter unlock`),`Erase "${n}" (current game) and start over from the Byte Foundry?${r.length?`\n\nKept: ${r.join(` and `)}.`:``}\n\nThis cannot be undone.`},$b=e=>`Clear "${e?.name??`this game`}"${e?.isActive?` (currently active — you will restart at the Byte Foundry)`:``}?\n\nOther slots and your Supporter unlock (if any) stay.\n\nThis cannot be undone.`,e8=()=>`Erase ALL game progress on this device?\n\n${Bb().supporterUnlocked?`Your Supporter unlock and slot names stay.`:`Slot names stay.`}\n\nThis cannot be undone.`,t8=e=>{try{localStorage.removeItem(jb(e)),localStorage.removeItem(Mb(e)),localStorage.removeItem(v8(e)),localStorage.removeItem(Ab(e))}catch{}},n8=e=>{if(Vb())return{ok:!1,reason:`dev_mode_active`};let t=String(e),n=Bb(),r=Number(t);return!Number.isInteger(r)||r<0||r>=n.unlockedSlotCount?{ok:!1,reason:`locked`}:o4(t)?(t8(t),{ok:!0,clearedActive:n.activeSlotId===t,meta:n}):{ok:!1,reason:`storage_error`}},r8=()=>{if(Vb())return{ok:!1,reason:`dev_mode_active`};let e=Array.from({length:3},(e,t)=>String(t));for(let t of e)if(!o4(t))return{ok:!1,reason:`storage_error`};for(let t of e)t8(t);return{ok:!0,meta:Bb()}},i8=e=>{try{let t=Hb(),n=(e??localStorage).getItem(jb(t));return n?bb(n):null}catch{return null}},a8=()=>{let e=Hb(),t=i8();if(!t)return null;let n=Sb(t);return n.ok?null:(o4(e)&&t8(e),xb()?null:n.reason)},o8=(e,t)=>({...e,...t??{}}),s8=e=>yb(e)&&!(`depositedUnits`in e)&&(`deposits`in e||`transfers`in e),c8=e=>s8(e)&&Array.isArray(e.transfers)?e.transfers.length:0,l8=e=>{let t=e.deposits??{},n=ti.reduce((e,n)=>e+(Number(t[n])||0)*n,0),r=Math.max(0,Number(e.purchased)||0)+c8(e);return{depositedUnits:n,fillBits:0,purchased:r,boostersUnlocked:n>0||r>0,autoConvertActive:!1,capacityLevel:Math.max(0,Number(e.capacityLevel)||0)}},u8=(e,t)=>{let n=as(),r={};for(let e of Object.keys(n)){let i=t?.[e];if(s8(i)){n[e]={...n[e],...l8(i)};let t=c8(i);t>0&&(r[e]=t)}else n[e]={...n[e],...i??{}}}return{dataLakes:n,pendingComputeGrants:r}},d8=(e,t)=>{let n=Object.keys(t);if(n.length===0)return e;let r={...e};for(let e of n){let n=Number(e),i=ei[n-1];if(!i)continue;let a=t[e];r[i]=(r[i]??0)+a,n===1&&(r.computeCoresEverEarned=(r.computeCoresEverEarned??0)+a,r.computeMergePageUnlocked=(r.computeMergePageUnlocked??!1)||r.computeCoresEverEarned>=8)}return r},f8=(e,t)=>{let n={...e,...t??{}};return Vi.forEach(e=>{let t=Number(n[e.levelField]),r=Number.isFinite(t)?Math.max(0,Math.floor(t)):0;n[e.levelField]=e.maxLevel==null?r:Math.min(r,e.maxLevel)}),n},p8=e=>Object.fromEntries(p4.filter(({id:t})=>e===!0||e&&typeof e==`object`&&e[t]===!0).map(({id:e})=>[e,!0])),m8=e=>{let t=e,n=(e,t)=>Number.isFinite(e)&&e>=0&&e<t?e:0,r=os(),{lastTierTickspeedXpUnlocked:i,lastTierLevelCreditAccumulator:a,autobuyerBulkLevels:o,autoPrestigeAutobuyer:s,autoPrestigeAutobuyerEnabled:c,speedUpCount:l,autoSpeedUp:u,autoSpeedUpEnabled:d,scaledAfterOverclockAvailable:f,...p}=t,{dataLakes:m,pendingComputeGrants:h}=u8(r.intro.dataLakes,t.intro?.dataLakes),{introPingRechargeRemaining:g,tickSpeedSeconds:_,productionMultiplier:v,productionAccumulator:y,productionMilestoneTier:b,productionMilestoneTierClaims:x,computeFundedBandwidthClaims:S,computeBandwidthSacrificeIndex:C,computeMergeDurationUpgrades:w,foundrySpeedTrial:T,foundrySpeedBenchmark:E,foundrySpeedFills:D,foundrySpeedFillTimes:O,...k}=t.intro??{},A={...t.achievements?.earned??{}},j=t.achievements?.counters?.longestSleepHours,M=A.hibernate===!0&&!(Number.isFinite(j)&&j>=24);return M&&(delete A.hibernate,A.nap=!0),Uy(Ys(_l(ms(Nd(Qo({...r,...p,accelerateBoughtThisCycle:typeof t.accelerateBoughtThisCycle==`boolean`?t.accelerateBoughtThisCycle:t.globalTickspeedMultiplier!=null||t.overclockLastClaimCompletedLevels!=null||(t.overclockCount??0)>0||(t.scaleUpCount??0)>0,overclockFastCapExceeded:R_(t),manualPurchaseThisCycle:typeof t.manualPurchaseThisCycle==`boolean`?t.manualPurchaseThisCycle:Object.values(t.purchased??{}).some(e=>e>0)||t.globalTickspeedMultiplier!=null||t.overclockLastClaimCompletedLevels!=null||(t.overclockCount??0)>0||(t.scaleUpCount??l??0)>0,scaleUpCount:t.scaleUpCount??l??r.scaleUpCount,scaleUpTierCounts:o8(r.scaleUpTierCounts,t.scaleUpTierCounts??Object.fromEntries(Object.keys(r.scaleUpTierCounts).map(e=>[e,t.scaleUpCount??l??0]))),prestigeSpeedBonusUnlocked:t.prestigeSpeedBonusUnlocked===!0,autobuyerJumpStartUnlocked:t.autobuyerJumpStartUnlocked===!0,scaleUpHeadStartLevel:Hs(t),factoryTuning:Da(t),buyMaxUnlocked:t.buyMaxUnlocked===!0,autoScaleUp:t.autoScaleUp??u??r.autoScaleUp,autoScaleUpEnabled:t.autoScaleUpEnabled??d??r.autoScaleUpEnabled,resources:o8(r.resources,(({bytes:e,...t})=>t)(t.resources??{})),owned:o8(r.owned,t.owned),purchased:o8(r.purchased,t.purchased),purchaseLevels:o8(r.purchaseLevels,t.purchaseLevels),purchaseLevelProgress:o8(r.purchaseLevelProgress,t.purchaseLevelProgress),autobuyers:o8(r.autobuyers,t.autobuyers),autobuyersEnabled:o8(r.autobuyersEnabled,t.autobuyersEnabled),tickspeedLevels:o8(r.tickspeedLevels,t.tickspeedLevels),autobuyerAttemptBudgets:o8(r.autobuyerAttemptBudgets,t.autobuyerAttemptBudgets),tierProductionAccumulators:o8(r.tierProductionAccumulators,t.tierProductionAccumulators),autobuyerIntervalLevels:o8(r.autobuyerIntervalLevels,t.autobuyerIntervalLevels),automationIntervalLevels:{...r.automationIntervalLevels,...t.automationIntervalLevels??{}},tierTickspeedIntervalLevels:o8(r.tierTickspeedIntervalLevels,t.tierTickspeedIntervalLevels),automationAttemptBudgets:{...r.automationAttemptBudgets,...t.automationAttemptBudgets??{}},tierTickspeedAttemptBudgets:o8(r.tierTickspeedAttemptBudgets,t.tierTickspeedAttemptBudgets),autoOverclock:t.autoOverclock??r.autoOverclock,autoOverclockEnabled:t.autoOverclockEnabled??r.autoOverclockEnabled,computeAutoChargeEnabled:t.computeAutoChargeEnabled??r.computeAutoChargeEnabled,tierTickspeedAutobuyer:o8(r.tierTickspeedAutobuyer,t.tierTickspeedAutobuyer),tierTickspeedAutobuyerEnabled:o8(r.tierTickspeedAutobuyerEnabled,t.tierTickspeedAutobuyerEnabled),everUnlockedTierIds:o8(r.everUnlockedTierIds,t.everUnlockedTierIds),purge:{...r.purge,...t.purge??{},unboundedUnlocked:!!t.purge?.unboundedUnlocked,dividend:Pa(t.purge?.dividend),remindMeLaterWait:null},challenges:{...r.challenges,...t.challenges??{},completed:{...t.challenges?.completed??{}},run:{...r.challenges.run,...t.challenges?.run??{}},bestSeconds:{...t.challenges?.bestSeconds??{}},pausedFactory:E_(t.challenges?.pausedFactory,t.challenges?.active)},achievements:{earned:A,counters:{...r.achievements.counters,...t.achievements?.counters??{},...M?{longestSleepHours:Math.max(4,Number.isFinite(j)?j:0)}:{},...t.eons?.balance>(t.achievements?.counters?.kernelsEarned??0)?{kernelsEarned:t.eons.balance}:{}}},daily:{runs:{...t.daily?.runs??{}},results:t.daily&&!t.daily.rewarded?Object.fromEntries(Object.entries(t.daily.results??{}).map(([e,t])=>{if(!/^\d{4}-\d{2}-\d{2}$/.test(e)||!t?.[`10h`])return[e,t];let{"10h":n,...r}=t;return[e,r]})):{...t.daily?.results??{}},rewarded:t.daily&&!t.daily.rewarded?Object.fromEntries(Object.entries(t.daily.results??{}).flatMap(([e,t])=>[`10m`,`1h`].filter(e=>t?.[e]?.won).map(t=>[`${e}|${t}`,!0]))):{...t.daily?.rewarded??{}},rewardTiers:{...t.daily?.rewardTiers??{}},repairs:{...t.daily?.repairs??{}},checkpointReceipts:{...t.daily?.checkpointReceipts??{}},streak:t.daily?.streak??0,checkpoints:t.daily?.checkpoints??0,streakPaid:t.daily?.streakPaid??0,monthlySpeedWins:t.daily?.monthlySpeedWins??0,rewardChoice:t.daily?.rewardChoice??`ask`,autoPause:p8(t.daily?.autoPause)},hackathon:w6(t.hackathon),era:{...r.era,...t.era??{}},eons:{...r.eons,...t.eons??{}},hyperscalerCount:t.hyperscalerCount??r.hyperscalerCount,eonsUpgrades:f8(r.eonsUpgrades,t.eonsUpgrades),autoPurgeSettings:{...r.autoPurgeSettings,...t.autoPurgeSettings??{}},computeFlopsAutobuyers:o8(r.computeFlopsAutobuyers,t.computeFlopsAutobuyers),computeFlopsAutobuyersEnabled:o8(r.computeFlopsAutobuyersEnabled,t.computeFlopsAutobuyersEnabled),computeFlopsAutobuyerAttemptBudgets:o8(r.computeFlopsAutobuyerAttemptBudgets,t.computeFlopsAutobuyerAttemptBudgets),prestigeMuseum:{history:Array.isArray(t.prestigeMuseum?.history)?t.prestigeMuseum.history:r.prestigeMuseum.history,pinnedIds:Array.isArray(t.prestigeMuseum?.pinnedIds)?t.prestigeMuseum.pinnedIds:r.prestigeMuseum.pinnedIds},intro:d8({...r.intro,...k,bitsRemainder:(k.capacity??r.intro.capacity)<8192?n(k.bitsRemainder,1):0,byteCreditRemainder:(k.capacity??r.intro.capacity)>=8192?n(k.byteCreditRemainder,8):0,bitrateGainLevel:k.bitrateGainLevel??Or.length,foundrySpeedPracticeScope:Number.isInteger(k.foundrySpeedPracticeScope)&&k.foundrySpeedPracticeScope>=0&&k.foundrySpeedPracticeScope<=10?k.foundrySpeedPracticeScope:null,dataLakes:m},h),computeFlops:{pageUnlocked:!!t.computeFlops?.pageUnlocked||Math.max(0,Number(t.purge?.points)||0)>=100,owned:{...r.computeFlops.owned,...t.computeFlops?.owned??{}},cumulativeBoost:{...r.computeFlops.cumulativeBoost,...t.computeFlops?.cumulativeBoost??{}}}}))))),t.guides,t.guides?.catalog===2?void 0:c4())},h8=(e,t=Hb())=>{try{localStorage.setItem(jb(t),JSON.stringify({saveSchemaVersion:3,...e})),localStorage.setItem(Mb(t),String(Date.now()))}catch{}},g8=e=>{let{sandboxId:t,...n}=bb(e),r=Sb(n);return r.ok?m8(r.payload):null},_8=e=>{try{let t=i8(e);if(!t)return null;let n=Sb(t);return n.ok?m8(n.payload):null}catch{return null}},v8=e=>`${Mb(e)}_sleep_began`,y8=(e,t=Hb())=>{try{let n=v8(t),r=Number(localStorage.getItem(n));if(r>0&&r<=e)return;localStorage.setItem(n,String(e))}catch{}},b8=(e=Hb())=>{try{let t=v8(e),n=Number(localStorage.getItem(t));return localStorage.removeItem(t),Number.isFinite(n)&&n>0?n:null}catch{return null}},x8=()=>{let e=Hb();try{let t=localStorage.getItem(Mb(e));if(!t)return null;let n=Number(t);return Number.isFinite(n)?n:null}catch{return null}},S8=()=>{if(Vb())C8();else return n8(Hb())},C8=()=>Vb()?(t8(Eb),{ok:!0}):{ok:!1,reason:`dev_mode_inactive`},w8=(e,t)=>Object.keys(t).reduce((n,r)=>{if(r===`__proto__`||r===`constructor`||r===`prototype`)return n;let i=t[r],a=e[r];return n[r]=yb(i)&&yb(a)?w8(a,i):i,n},{...e}),T8=(e,t)=>{if(!Vb())return{ok:!1,reason:`dev_mode_inactive`};let n;try{n=bb(e)}catch{return{ok:!1,reason:`invalid_json`}}if(!yb(n))return{ok:!1,reason:`invalid_json`};let r={saveSchemaVersion:3,...yb(t)?w8(t,n):n};try{localStorage.setItem(Db,JSON.stringify(r))}catch{return{ok:!1,reason:`storage_error`}}let i=_8();return i?{ok:!0,state:i}:{ok:!1,reason:`invalid_state`}},E8=e=>JSON.stringify({saveSchemaVersion:3,...e}),D8=e=>{if(!Object.keys(e).some(e=>Object.hasOwn(os(),e))||e.resources!==void 0&&!yb(e.resources))return!1;let t=e.resources?.base;return t===void 0||Number.isFinite(t)},O8=e=>{let t;try{t=bb(e)}catch{return{ok:!1,reason:`invalid_json`}}if(!yb(t)||Object.hasOwn(t,`sandboxId`))return{ok:!1,reason:`invalid_json`};let n=Sb(t);return n.ok?!xb()&&!D8(n.payload)?{ok:!1,reason:`invalid_state`}:{ok:!0,state:m8(n.payload)}:{ok:!1,reason:`incompatible_save`}},k8=e=>{let t=O8(e);if(t.ok){let e=Hb();if(e!==Eb&&!o4(e))return{ok:!1,reason:`storage_error`};h8(t.state)}return t},A8=e=>{try{let t=JSON.parse(localStorage.getItem(Ab(e)));return typeof t?.payload==`string`&&typeof t?.savedAt==`string`?t:null}catch{return null}},j8=(e,t,n=null,r=null)=>{if(t===Eb||Hb()!==t)return{ok:!1,reason:`save_changed`};let i=O8(e);if(!i.ok)return i;let a=[];try{let e=Date.now(),o=Number.isFinite(n)&&n>0?Math.min(n,e):e,s=[...r===null?[]:[[Ab(t),JSON.stringify({payload:r,savedAt:new Date(e).toISOString()})]],[Mb(t),String(o)],[jb(t),E8(i.state)]].map(([e,t])=>[e,t,localStorage.getItem(e)]);for(let[e,t,n]of s)if(localStorage.setItem(e,t),a.push([e,n]),localStorage.getItem(e)!==t)throw Error(`iCloud restore write did not persist`);return i}catch{for(let[e,t]of a.reverse())try{t===null?localStorage.removeItem(e):localStorage.setItem(e,t)}catch{}return{ok:!1,reason:`storage_error`}}},M8=`tens_buy_max_mode`,N8=()=>{try{return localStorage.getItem(M8)===`true`}catch{return!1}},P8=e=>{try{localStorage.setItem(M8,e?`true`:`false`)}catch{}},F8=`tens_buy_unit_mode`,I8=()=>{try{return localStorage.getItem(F8)===`true`}catch{return!1}},L8=e=>{try{localStorage.setItem(F8,e?`true`:`false`)}catch{}},R8=`tens_theme_preference`,z8=()=>{try{let e=localStorage.getItem(R8);return e===`dark`||e===`light`||e===`system`?e:`system`}catch{return`system`}},B8=`tens_theme_style`,V8=[`tens`,`tenspop`,`tensneon`,`tensretro`,`highcontrast`,`classic`,`arcade`,`forge`,`circuit`,`beige`,`bios`,`amber`,`blueprint`,`silicon`,`rpg`,`scifi`,`fantasy`,`voxel`,`candy`,`sherbet`,`mintchip`,`jelly`,`lagoon`,`lemonade`],H8=()=>{try{let e=localStorage.getItem(B8);return V8.includes(e)?e:`tens`}catch{return`tens`}},U8=e=>{try{V8.includes(e)&&localStorage.setItem(B8,e)}catch{}},W8=e=>{try{(e===`dark`||e===`light`||e===`system`)&&localStorage.setItem(R8,e)}catch{}},G8,K8=({native:e=!1,platform:t=C1.getPlatform()}={})=>e&&t===`ios`,q8=async()=>{if(!K8())return null;try{let e=G8??=w1(`ICloudBackup`),t=await e.status();return t.configured?{...t.deviceSaves?{deviceAccount:()=>e.deviceAccount(),deviceRename:t=>e.deviceRename(t),deviceList:t=>e.deviceList(t),deviceBackup:t=>e.deviceBackup(t),deviceHistory:t=>e.deviceHistory(t),deviceRead:t=>e.deviceRead(t)}:{},inspect:t=>e.inspect(t),backup:t=>e.backup(t),...t.forceReconciliation?{forceReconcile:t=>e.forceReconcile(t)}:{},restore:t=>e.restore(t),fingerprint:t=>e.fingerprint(t),recoveryList:t=>e.recoveryList(t),recoveryRead:t=>e.recoveryRead(t),protectConflict:t=>e.protectConflict(t),foreground:t=>e.foreground(t),acknowledgeSnapshot:t=>e.acknowledgeSnapshot(t)}:null}catch{return null}},J8=e=>({not_configured:`iCloud backup is not configured in this build.`,no_account:`Sign in to iCloud in your device settings, then try again.`,account_changed:`The iCloud account changed. Refresh the backup and review it again.`,backup_changed:`The iCloud backup changed. Refresh and review the latest version before trying again.`,invalid_backup:`This iCloud backup could not be read.`,incompatible_backup:`This backup needs a newer version of TENS. Update the app before replacing or restoring it.`,reconciliation_pending:`The shared progress needs to be checked again. Reopen TENS before reviewing snapshots.`,reconciliation_applied:`iCloud was replaced, but this device could not finish switching. Reopen TENS to load the shared progress.`,another_device_active:`This save is being played on another device. Try again when it’s available.`,save_changed:`The active progress changed while you were reviewing this backup. Nothing was replaced.`,storage_error:`Could not save the backup on this device. Current progress was not switched. Check available storage and try again.`,too_large:`There isn’t enough iCloud space or this backup is too large. You can still use Back up progress.`})[e]??`Could not finish the iCloud request. Check your connection and try again.`,Y8=`tens_icloud_device_name`,X8=()=>{try{let e=JSON.parse(localStorage.getItem(Y8));if(typeof e?.name==`string`&&Number.isSafeInteger(e.revision))return e}catch{}return{name:``,revision:0}},Z8=12e4,Q8=e=>e.savesMeta?.activeSlotId??`0`,$8=(e,t)=>JSON.stringify(e)===JSON.stringify(t),ex=e=>({idle:`Backs up this device only. Other devices keep their own progress.`,uploaded:`This device is backed up.`,offline:`You can keep playing offline. Backup will retry when connected.`,backup_changed:`This device already has a different backup. Review it under Snapshots before backing up again.`,account_changed:`The Apple Account changed. Turn backup off and back on to choose the current account.`})[e]??J8(e);function tx(e){let[t,n]=(0,W.useState)(()=>K8()?void 0:null),[r,i]=(0,W.useState)(null),[a,o]=(0,W.useState)(()=>X8().name),[s,c]=(0,W.useState)(!1),l=(0,W.useRef)(!1),u=(0,W.useRef)(!1),d=(0,W.useRef)(!1),f=(0,W.useRef)(new Map),p=(0,W.useRef)(null),m=Q8(e),h=!(!t||e.sandboxActive||e.devModeActive),g=(0,W.useRef)(null);g.current={game:e,eligible:h},(0,W.useEffect)(()=>(l.current=!0,q8().then(e=>{l.current&&n(e?.deviceBackup?e:null)}),()=>{l.current=!1}),[]);let _=e=>l.current&&g.current.eligible&&Q8(g.current.game)===e&&Hb()===e,v=(e,t,n)=>{_(e)&&i({id:e,status:t,savedAt:n})},y=async e=>{if(!_(e)||g.current.game.incompatibleSaveReason)return;if(u.current){d.current=!0;return}let n=i4(e);if(!n?.enabled||f.current.has(e))return;if(navigator.onLine===!1){v(e,`offline`);return}let r=g.current.game.prepareCloudUpload()?.();if(r&&(p.current?.id!==e||p.current.account!==n.accountToken||p.current.version!==n.version||p.current.payload!==r)){u.current=!0;try{let i=X8(),a=await t.deviceBackup({slotId:e,accountToken:n.accountToken,schemaVersion:3,payload:r,deviceName:i.name,deviceNameRevision:i.revision,...n.version?{version:n.version}:{}});if(!a?.version)throw{code:`invalid_backup`};let o=i4(e);if($8(o,n)){if(!a4(e,{...o,version:a.version,savedAt:a.savedAt})){f.current.set(e,`storage_error`),v(e,`storage_error`);return}p.current={id:e,account:n.accountToken,version:a.version,payload:r},v(e,`uploaded`,a.savedAt)}}catch(t){if(!$8(i4(e),n))return;let r=t?.code??`server_error`;[`account_changed`,`backup_changed`,`incompatible_backup`].includes(r)&&f.current.set(e,r),v(e,r)}finally{u.current=!1,d.current&&(d.current=!1,y(Q8(g.current.game)))}}};(0,W.useEffect)(()=>{if(!h)return;i(null);let e=()=>void y(m);e();let t=window.setInterval(()=>{document.visibilityState!==`hidden`&&e()},Z8);return window.addEventListener(`online`,e),document.addEventListener(`visibilitychange`,e),()=>{window.clearInterval(t),window.removeEventListener(`online`,e),document.removeEventListener(`visibilitychange`,e)}},[m,h,t]);let b=async e=>{if(!_(m))return!1;let n=i4(m);if(!e)return n?a4(m,{...n,enabled:!1})?(f.current.delete(m),v(m,`idle`),!0):(v(m,`storage_error`),!1):!0;c(!0);try{let{accountToken:e}=await t.deviceAccount();if(!_(m)||!$8(i4(m),n))return!1;if(typeof e!=`string`||!e)throw{code:`no_account`};let r=n?.accountToken===e;return a4(m,{enabled:!0,accountToken:e,version:r?n.version:null,savedAt:r?n.savedAt:null})?(f.current.delete(m),v(m,`idle`),y(m),!0):(v(m,`storage_error`),!1)}catch(e){return v(m,e?.code??`server_error`),!1}finally{l.current&&c(!1)}},x=async e=>{if(!_(m))return!1;let n=typeof e==`string`?e.trim().slice(0,40):``,r=Math.max(Date.now(),X8().revision+1);try{if(localStorage.setItem(Y8,JSON.stringify({name:n,revision:r})),X8().revision!==r)return!1}catch{return!1}o(n);let i=i4(m);if(i?.enabled&&t.deviceRename)try{await t.deviceRename({slotId:m,accountToken:i.accountToken,deviceName:n,deviceNameRevision:r})}catch(e){v(m,e?.code??`server_error`)}return!0},S=e=>{if(!_(m))return;let t=i4(m);if(e&&t?.accountToken===e.accountToken){if(!a4(m,{...t,version:e.version})){f.current.set(m,`storage_error`),v(m,`storage_error`);return}f.current.delete(m)}t?.enabled&&y(m)},C=h?i4(m):null;return{backend:t,eligible:h,linked:!!C?.enabled,busy:s,setEnabled:b,afterCopy:S,deviceName:a,renameDevice:x,status:r?.id===m?r.status:`idle`,savedAt:r?.id===m&&r.savedAt?r.savedAt:C?.savedAt}}var nx=(e=$2())=>{let[t,n]=(0,W.useState)(null);return(0,W.useEffect)(()=>{let t=!0,r=e.subscribeEntitlements(e=>{t&&n(e)});return e.getEntitlements().then(e=>{t&&n(e)}).catch(()=>{}),()=>{t=!1,r()}},[e]),t},rx=!1,ix=(e,t=!1)=>!t||x2.includes(e),ax=(e,t,n=rx)=>!n||x2.includes(e)||t===null||!!t?.themeBundle||!!t?.themes?.includes(e),ox=({saved:e,preview:t=null,entitlements:n,forSale:r=rx,hidePaid:i=!1})=>t&&ix(t,i)?t:ix(e,i)&&ax(e,n,r)?e:d2,sx=`tens_achievement_notification_seconds`,cx=e=>Number.isInteger(e)&&e>=3&&e<=15,lx=()=>{try{let e=Number(localStorage.getItem(sx));if(cx(e))return e}catch{}return 10},ux=e=>{if(!cx(e))return!1;try{localStorage.setItem(sx,String(e))}catch{}return!0},dx={swipeDismiss:`tens_achievement_swipe_dismiss`,tapExpand:`tens_achievement_tap_expand`},fx={swipeDismiss:!0,tapExpand:!0},px=()=>{try{return Object.fromEntries(Object.entries(dx).map(([e,t])=>[e,localStorage.getItem(t)!==`off`]))}catch{return fx}},mx=(e,t)=>{try{localStorage.setItem(dx[e],t?`on`:`off`)}catch{}},hx=K.div`
  align-items: center;
  display: flex;
  flex-direction: column;
  gap: ${e=>e.theme.space.sm};
  left: 0;
  padding: calc(3.5rem + env(safe-area-inset-top)) 1rem 0;
  pointer-events: none;
  position: fixed;
  right: 0;
  top: 0;
  z-index: 940;
`,gx=K.div`
  background: ${e=>e.theme.color.surfaceRaised};
  border: 1px solid ${e=>e.theme.color.warn};
  border-radius: ${e=>e.theme.radius.md};
  box-shadow: ${e=>e.theme.shadow.md};
  color: ${e=>e.theme.color.text};
  max-width: 26rem;
  pointer-events: ${e=>e.$interactive?`auto`:`none`};
  position: relative;
  touch-action: ${e=>e.$swipe?`pan-y pinch-zoom`:`auto`};
  ${e=>e.$inverted&&G`transform: rotate(180deg);`}
  padding: ${e=>e.theme.space.sm} ${e=>e.theme.space.lg};
  text-align: center;
  width: 100%;
  ${e=>e.$secret&&yx}
`,_x={background:`linear-gradient(135deg, #120e1c 0%, #1e1631 100%)`,edge:`#b39bff`,text:`#ece8ff`,muted:`#a89fc4`},vx=Mn`
  from { filter: blur(6px); letter-spacing: 0.3em; opacity: 0.2; }
  to { filter: blur(0); letter-spacing: 0.02em; opacity: 1; }
`,yx=G`
  background: ${_x.background};
  border: 1px dashed ${_x.edge};
  box-shadow: 0 0 0 3px rgba(179, 155, 255, 0.18), 0 10px 28px rgba(0, 0, 0, 0.55);
  color: ${_x.text};
  font-family: ${e=>e.theme.font.mono};
  padding: ${e=>e.theme.space.md} ${e=>e.theme.space.lg};
`,bx=K.div`
  animation: ${vx} 0.9s ease-out both;
  font-size: 1.05rem;
  font-weight: 600;
  @media (prefers-reduced-motion: reduce) { animation: none; }
`,xx=K.div`
  color: ${e=>e.$secret?_x.edge:e.theme.color.warn};
  font-size: 0.75rem;
  letter-spacing: 0.04em;
  text-transform: uppercase;
`,Sx=K.div`
  color: ${e=>e.$secret?_x.muted:e.theme.color.textMuted};
  font-size: 0.8rem;
  margin-top: ${e=>e.theme.space.xs};
`,Cx=K(Sx)`
  border-top: 1px solid currentColor;
  color: ${e=>e.$secret?_x.edge:e.theme.color.good};
  font-weight: 600;
  margin-top: 0.35rem;
  padding-top: 0.3rem;
  text-align: center;
  overflow-wrap: anywhere;
`,wx=({children:e,...t})=>(0,J.jsxs)(Cx,{role:`group`,"aria-label":`Reward`,...t,children:[(0,J.jsx)(`span`,{"aria-hidden":`true`,children:`🎁\xA0`}),(0,J.jsx)(`span`,{children:e})]}),Tx=K.button`
  position: absolute;
  inset: 0;
  background: none;
  border: 0;
  border-radius: inherit;
  cursor: pointer;
  color: inherit;

  &:focus-visible {
    outline: 2px solid currentColor;
    outline-offset: -3px;
  }
`,Ex=K.button`
  position: absolute;
  top: 0;
  right: 0;
  min-height: 2.75rem;
  min-width: 2.75rem;
  background: none;
  border: 0;
  border-radius: inherit;
  color: inherit;
  cursor: pointer;
  font-size: 1rem;
  &::before { content: '×'; }
`,Dx=({def:e,gestures:t,expanded:n,toggleDetails:r,dismiss:i})=>{let a=(0,W.useId)(),o=(0,W.useRef)(null),s=(0,W.useRef)(!1),c=Nc(e),l=t.tapExpand&&n;return(0,J.jsxs)(gx,{$secret:e.secret,$inverted:e.invertToast,$interactive:t.tapExpand||t.swipeDismiss,$swipe:t.swipeDismiss,"data-achievement-toast":!0,"data-secret":e.secret?`true`:void 0,onPointerDown:e=>{(t.swipeDismiss||t.tapExpand)&&e.isPrimary&&e.button===0&&(s.current=!1,o.current={id:e.pointerId,x:e.clientX,y:e.clientY})},onPointerUp:e=>{let n=o.current;if(!n||n.id!==e.pointerId)return;o.current=null;let r=Math.abs(e.clientX-n.x),a=Math.abs(e.clientY-n.y);s.current=Math.hypot(r,a)>12,t.swipeDismiss&&r>=50&&r>a*1.4&&(e.preventDefault(),i())},onPointerCancel:()=>{o.current=null},children:[(0,J.jsx)(xx,{$secret:e.secret,children:e.secret?`🕵️ Secret unlocked`:`Achievement unlocked`}),e.secret?(0,J.jsx)(bx,{children:e.name}):e.name,e.unlockFlavor&&(0,J.jsx)(Sx,{$secret:e.secret,children:e.unlockFlavor}),c&&!e.toastRewardInDetails&&(0,J.jsx)(wx,{$secret:e.secret,children:c}),t.tapExpand&&(0,J.jsx)(Tx,{type:`button`,"aria-label":`Details for ${e.name}`,"aria-expanded":l,"aria-controls":a,onClick:e=>{e.detail!==0&&s.current?e.preventDefault():r()}}),t.swipeDismiss&&(0,J.jsx)(Ex,{type:`button`,"aria-label":`Dismiss ${e.name}`,onClick:i}),t.tapExpand&&(0,J.jsxs)(`div`,{id:a,hidden:!l,children:[l&&e.trigger&&(0,J.jsx)(Sx,{$secret:e.secret,children:e.trigger}),l&&(e.toastRewardInDetails?e.bonus??c:e.bonus!==c&&e.bonus)&&(0,J.jsx)(wx,{$secret:e.secret,children:e.bonus??c})]})]})},Ox=e=>Object.keys(e.achievements?.earned??{}).filter(t=>e.achievements.earned[t]),kx=()=>typeof document<`u`&&document.visibilityState===`hidden`,Ax=e=>{let t=1e4,n=[],r=[],i=null,a=0,o=0,s=null,c=null,l=!1,u=new Map,d=()=>e(r.map(e=>({...e,expanded:e.key===i}))),f=e=>{let t=setTimeout(()=>h(e.key),Math.max(0,e.hideAt-Date.now()));u.set(e.key,t)},p=()=>{u.forEach(clearTimeout),u.clear()},m=e=>{if(!(e===i||e!==null&&!r.some(t=>t.key===e))){if(i=e,p(),e===null){let e=c??Date.now();r=r.map((n,r)=>({...n,hideAt:e+t+r*250})),r.length&&(a=e+(r.length-1)*250),l&&c===null&&r.forEach(f)}d(),g()}},h=e=>{r.some(t=>t.key===e)&&(clearTimeout(u.get(e)),u.delete(e),r=r.filter(t=>t.key!==e),e===i?m(null):(d(),g()))};function g(){if(!l||(clearTimeout(s),s=null,c!==null||i!==null||n.length===0||kx()||r.length>=5))return;let e=a+250-Date.now();if(e>0){s=setTimeout(g,e);return}let u=n.shift(),p=Date.now();o+=1;let m={key:`${u}-${o}`,id:u,hideAt:p+t};r=[...r,m],a=p,d(),f(m),g()}let _=()=>{kx()||g()};return{mount(){l=!0,i===null&&c===null&&r.forEach(f),document.addEventListener(`visibilitychange`,_),g()},unmount(){l=!1,p(),clearTimeout(s),s=null,document.removeEventListener(`visibilitychange`,_)},setDuration(e){t=e*1e3},pause(e,t){if(t&&(e||c!==null)&&(n=[],p(),r=[],i=null,a=0,d()),e===(c!==null))return;if(e){c=Date.now(),p(),g();return}let o=Math.max(0,Date.now()-c);c=null,r=r.map(e=>({...e,hideAt:e.hideAt+o})),l&&i===null&&r.forEach(f),d(),g()},enqueue(e){n.push(...e),g()},dismiss:h,setExpanded:m,clearQueue(){n=[],m(null)}}},jx=[`dialog[open]`,`[role="dialog"][aria-modal="true"]`,`[role="alertdialog"][aria-modal="true"]`].map(e=>`${e}:not([data-guide-sheet])`).join(`, `),Mx=()=>{let[e,t]=(0,W.useState)(!1);return(0,W.useLayoutEffect)(()=>{let e=()=>t(Array.from(document.querySelectorAll(jx)).some(e=>!e.closest(`[hidden], [inert]`)&&getComputedStyle(e).display!==`none`&&getComputedStyle(e).visibility!==`hidden`));if(e(),typeof MutationObserver>`u`)return;let n=new MutationObserver(t=>{t.some(e=>e.type===`attributes`||[...e.addedNodes,...e.removedNodes].some(e=>e instanceof Element&&(e.matches(jx)||e.querySelector(jx))))&&e()});return n.observe(document.body,{subtree:!0,childList:!0,attributes:!0,attributeFilter:[`open`,`role`,`aria-modal`,`hidden`,`inert`,`data-guide-sheet`]}),()=>n.disconnect()},[]),e};function Nx({state:e,baseline:t,paused:n=!1,durationSeconds:r=10,gestures:i=fx}){let[a,o]=(0,W.useState)([]),s=Mx(),c=n||s,l=(0,W.useRef)(null),u=(0,W.useRef)(null),d=(0,W.useRef)(null);d.current===null&&(d.current=Ax(o)),(0,W.useLayoutEffect)(()=>{d.current.pause(c,u.current!==null&&u.current!==t.epoch)},[c,t.epoch]),(0,W.useEffect)(()=>{d.current.setDuration(r)},[r]),(0,W.useEffect)(()=>{i.tapExpand||d.current.setExpanded(null)},[i.tapExpand]),(0,W.useEffect)(()=>(d.current.mount(),()=>d.current.unmount()),[]);let f=rr.enabled?Ox(e):[],p=f.join(`,`);return(0,W.useEffect)(()=>{let e=new Set(f);(l.current===null||u.current!==t.epoch)&&(l.current!==null&&d.current.clearQueue(),u.current=t.epoch,l.current=new Set(Object.keys(t.earned??{}).filter(e=>t.earned[e])));let n=f.filter(e=>!l.current.has(e)&&Rr[e]);l.current=e,d.current.enqueue(n)},[p,t.epoch]),(0,J.jsx)(hx,{"data-toast-viewport":!0,"aria-atomic":`false`,"aria-label":`achievement notifications`,"aria-live":`polite`,"aria-relevant":`additions`,role:`status`,children:!c&&a.map(({key:e,id:t,expanded:n})=>(0,J.jsx)(Dx,{def:Rr[t],gestures:i,expanded:n,toggleDetails:()=>d.current.setExpanded(n?null:e),dismiss:()=>d.current.dismiss(e)},e))})}var Px=`high`,Fx=`normal`,Ix=(e=[])=>({level:e.includes(`high`)?Px:e.length?Fx:!1,weight:Math.min(4,e.length)}),Lx=e=>Array(Math.min(e,4)).fill(Fx),Rx=e=>e??!0,zx={speedUp:[`autoGlobalTickspeed`,`autoGlobalTickspeedEnabled`],scaleUp:[`autoScaleUp`,`autoScaleUpEnabled`],overclock:[`autoOverclock`,`autoOverclockEnabled`],purge:[`autoPurge`,`autoPurgeEnabled`]},Bx=(e,t)=>{let[n,r]=zx[t];return Rx(e[r])&&(t===`purge`?e[n]!=null:!!e[n])},Vx=(e,t,n)=>e?.[n]!=null&&Rx(t?.[n]),Hx=e=>{if(wl(e))return[];let t=yo(e),n=Tl(e);return q.filter(r=>{let i=lo(e,r.id)??r;if(!n(i)||Vx(e.autobuyers,e.autobuyersEnabled,i.id))return!1;let a=e.purchaseLevelProgress?.[i.id]??0,o=Math.max(0,t-a);return o>0&&cs(i,e.purchaseLevels?.[i.id]??1,t,a,tu(e,i),o)>=o})},Ux=e=>!wl(e)&&!Bx(e,`speedUp`)&&!io(e,`clockSpeedDisabled`)&&xs(e)&&ys(e),Wx=e=>{if(wl(e)||Bx(e,`scaleUp`))return!1;let t=tl(e);return Math.max(0,(e.purchaseLevels?.[t.id]??1)-1)>=nl(e)},Gx=e=>{if(wl(e)||Bx(e,`overclock`)||io(e,`overclockDisabled`))return!1;let t=fo(e);return Tl(e)(t)?Math.max(0,(e.purchaseLevels?.[t.id]??1)-1)>=rl(e):!1},Kx=e=>!Bx(e,`purge`)&&(e.resources?.base??0)>=ho(e),qx=e=>[...Lx(Hx(e).length),Kx(e)&&(wl(e)?`high`:`normal`),Ux(e)&&`normal`,Wx(e)&&`normal`,Gx(e)&&`normal`].filter(Boolean),Jx=e=>{let t=e.intro??{},n=t.bits??0,r=__(e);if(!t.byteCreated)return!r.compile&&n>=8?[Px]:[];let i=[],a=!r.capacity&&Vd(e)&&n>=t.capacity,o=!r.bitrate&&Ud(e)&&n>=Hd(t),s=n>=t.capacity&&!Jf(e);return a&&i.push(s?Px:Fx),o&&i.push(s&&!a?Px:Fx),!r.provision&&!t.diskBuildQueued&&!Pf(e)&&ep(e)&&i.push(Fx),Ff(e)&&i.push(Fx),i},Yx=e=>{if(!ph(e)||!e.intro?.computeMergePageUnlocked)return[];let t=e.intro??{},n=[];return Yr.forEach(({inputField:r,outputField:i,autoFlagField:a})=>{if(t[a])return;let o=t[r]??0,s=t[i]??0;o>=8&&(mh(e,a)<10||s<Om(e,i))&&n.push(Fx),s>=10&&n.push(Fx)}),n},Xx=e=>Co(e)?Pi.filter(t=>!Vx(e.computeFlopsAutobuyers,e.computeFlopsAutobuyersEnabled,t.id)&&Oo(e,t.id)):[],Zx=[`speedUp`,`scaleUp`,`restage`,`overclock`,`purge`],Qx=e=>{if((e.purge?.count??0)<1||wl(e))return 0;let t=e.purge?.points??0,n=Zx.filter(n=>{if(!r_(e,n)||_o(e,`global`,n))return!1;let r=e.automationIntervalLevels?.[n]??0;return r<$g(n)&&t>=t_(n,r)}).length;for(let{id:r}of q){let i=e.autobuyerIntervalLevels?.[r]??0;e.autobuyers?.[r]!=null&&!_o(e,`tierAutobuyer`,r)&&i<Kg(r)&&t>=Yg(i,r)&&n++;let a=e.tierTickspeedIntervalLevels?.[r]??0;e.tierTickspeedAutobuyer?.[r]&&!_o(e,`tierTickspeed`,r)&&a<a_()&&t>=s_(a,r)&&n++}return n},$x=e=>{if((e.purge?.count??0)<1)return 0;let t=e.purge?.points??0,n=ic(tc(e));return[t>=Rl(e.prestigeDoublePpLevel??0),!e.prestigeSpeedBonusUnlocked&&t>=1,!e.cacheWarmUnlocked&&t>=20,Fs(e),Xs(e),Ws(e),n!==null&&t>=n,!e.playtimeBonusUnlocked&&t>=100].filter(Boolean).length},e5=e=>e.era?.count>0||e.eons?.balance>0?[!(e.eonsUpgrades?.autoHyperscalerUnlocked&&Rx(e.eonsUpgrades.autoHyperscalerEnabled))&&Bo(e),qo(e),...Object.keys(Hi).map(t=>Go(e,t))].filter(Boolean).length:0,t5=e=>Qx(e)>0,n5=e=>$x(e)>0,r5=(e,t)=>Ix([e,t].filter(Boolean)).level,i5=(e,t)=>{let n=!1,r=0;for(let i of new Set(t)){let t=e[i];t?.level&&(n=r5(n,t.level),r+=t.weight)}return{level:n,weight:Math.min(4,r)}},a5=(e,t)=>qm(e,t)?{kind:`flush`,level:Px}:Lm(e,t)?{kind:`buy`,level:Fx}:uh(e,t)&&!Wm(e,t)&&!Rm(e,t)?{kind:`scale`,level:Fx}:null,o5=e=>Ix(Array.from({length:Qu(e)},(t,n)=>a5(e,n+1)?.level).filter(Boolean)),s5=e=>({automation:Ix(Lx(Qx(e))),prestige:Ix(Lx($x(e)))}),c5=(e,t=Date.now())=>({game:Ix(qx(e)),foundry:Ix(Jx(e)),boosters:Ix(Yx(e)),compute:Ix(Lx(Xx(e).length)),hyperscale:Ix([...Lx(e5(e)),...Lo(e)?[Fx]:[]]),perks:Ix(Lx(Qx(e)+$x(e))),arena:Ix(Lx(Y3(e,t))),settings:Ix([])}),l5=Mn`
  0%, 100% { transform: scale(1); opacity: 1; }
  50% { transform: scale(0.86); opacity: 0.85; }
`,u5=(e,t)=>(e===`high`?[0,10,11,12,12]:[0,4,6,8,10])[t],d5=K.span`
  background: ${e=>e.$emphasis===`high`?e.$dark?`#ff8b42`:`#bf4b00`:e.theme.color.good};
  border-radius: 50%;
  display: block;
  position: absolute;
  right: ${e=>e.$header?`0`:`0.22rem`};
  top: ${e=>e.$header?`0`:`0.18rem`};
  pointer-events: none;
  height: ${e=>u5(e.$emphasis,e.$weight)}px;
  width: ${e=>u5(e.$emphasis,e.$weight)}px;

  ${e=>e.$emphasis===`high`&&G`
    box-shadow: 0 0 0 2px ${e.theme.color.surfaceRaised};
    animation: ${l5} 1.4s ease-in-out infinite;
    @media (prefers-reduced-motion: reduce) {
      animation: none;
    }
  `}
`,f5=K.header`
  align-items: center;
  color: ${e=>e.theme.color.text};
  display: flex;
  flex-direction: column;
  gap: 0.2rem;
  text-align: center;
  width: 100%;
`,p5=Ui`
  color: ${e=>e.theme.game.heading};
  letter-spacing: 0.08em;
  text-shadow: 0 2px 0 ${e=>e.theme.game.depth}, 0 0 14px color-mix(in srgb, ${e=>e.theme.game.glow} 55%, transparent);
  text-transform: uppercase;

  &::after {
    background: linear-gradient(90deg, transparent, ${e=>e.theme.game.frame}, ${e=>e.theme.game.glow}, ${e=>e.theme.game.frame}, transparent);
    border-radius: 2px;
    content: '';
    display: block;
    height: 3px;
    margin: 0.35rem auto 0.15rem;
    width: min(14rem, 70%);
  }
`,m5=K.h1`
  font-family: ${e=>e.theme.font.display};
  font-size: 1.5rem;
  font-weight: 700;
  line-height: 1.2;
  margin: 0;
  min-width: 0;
  overflow-wrap: anywhere;
  ${p5}
`,h5=K.div`
  align-items: center;
  display: grid;
  grid-template-columns: 44px minmax(0, 1fr) 44px;
  width: 100%;

  > h1 { grid-column: 2; grid-row: 1; }
`,g5=K.button`
  appearance: none;
  position: relative;
  background: transparent;
  border: 0;
  border-radius: 0.7rem;
  color: inherit;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  font: inherit;
  grid-column: ${e=>e.$previous?1:3};
  grid-row: 1;
  height: 44px;
  padding: 0;
  width: 44px;

  [data-page-neighbor-icon] { opacity: 0.75; }
  &:hover [data-page-neighbor-icon], &:focus-visible [data-page-neighbor-icon] { opacity: 1; }
  [data-swipe-icon-hidden] { visibility: hidden; }
  &:focus-visible { outline: 2px solid ${e=>e.theme.color.accent}; outline-offset: -2px; }
`,_5=K.span`
  border: solid currentColor;
  border-width: 0 1.5px 1.5px 0;
  flex: 0 0 6px;
  height: 6px;
  opacity: 0.55;
  transform: rotate(${e=>e.$previous?`135deg`:`-45deg`});
`,v5=K.span`
  font-size: 0.82em;
  margin-inline-end: 0.36em;
  vertical-align: 0.04em;
  &[data-swipe-icon-hidden] { visibility: hidden; }
`,y5=K.span`
  display: inline-block;
  position: relative;
  & > [data-nav-attention] { right: .1em; top: -.15em; }
`,b5=K(d5)`
  &[data-swipe-attention-hidden] { visibility: hidden; }
`,x5=({signal:e})=>{let t=_n();return e?.level?(0,J.jsx)(b5,{$header:!0,$dark:t.mode===`dark`,$emphasis:e.level,$weight:e.weight,"data-nav-attention":!0,"aria-hidden":`true`}):null},S5=K.button`
  appearance: none;
  background: transparent;
  border: 0;
  border-radius: 0.25rem;
  color: inherit;
  cursor: pointer;
  font: inherit;
  padding: 0;
  &:focus-visible { outline: 2px solid currentColor; }
`,C5=K.p`
  color: ${e=>e.theme.color.textMuted};
  font-size: 0.9rem;
  margin: 0;
`,w5=(0,W.createContext)(!1),T5=(0,W.createContext)(void 0),E5=(0,W.createContext)(null),D5=({page:e,previous:t=!1,onNavigate:n,attention:r})=>{if(!e?.icon)return null;let i=e.title??e.label;return(0,J.jsxs)(g5,{$previous:t,"aria-label":`${t?`Previous`:`Next`} screen: ${i}`,"data-page-neighbor":t?`previous`:`next`,"aria-description":r?.level?`Action available on a screen to the ${t?`left`:`right`}`:void 0,onClick:n?e=>n(t?-1:1,e.detail===0?e.currentTarget:null):void 0,title:i,type:`button`,children:[t&&(0,J.jsx)(_5,{$previous:!0,"aria-hidden":`true`,"data-page-neighbor-chevron":``}),(0,J.jsx)(`span`,{"aria-hidden":`true`,"data-page-neighbor-icon":``,children:e.icon}),(0,J.jsx)(x5,{signal:r}),!t&&(0,J.jsx)(_5,{"aria-hidden":`true`,"data-page-neighbor-chevron":``})]})},O5=({title:e,icon:t,hidden:n=!1,children:r,iconAction:i})=>{let a=(0,W.useContext)(w5),o=(0,W.useContext)(T5),s=(0,W.useContext)(E5),c=(0,W.useRef)(null),l=s?.focusSource,u=s?.clearFocus;(0,W.useLayoutEffect)(()=>{l&&c.current&&((document.activeElement===document.body||document.activeElement===l)&&c.current.focus({preventScroll:!0}),u?.())},[l,u]);let d=t??o;if(a)return(0,J.jsxs)(J.Fragment,{children:[(0,J.jsx)(ua,{as:`h2`,children:e}),r&&(0,J.jsx)(f5,{children:r})]});if(n&&!o)return(0,J.jsx)(ua,{as:`h1`,children:e});let f=d&&(0,J.jsxs)(y5,{"aria-hidden":`true`,"data-page-title-glyph":``,children:[(0,J.jsx)(v5,{"data-page-title-icon":``,children:d}),(0,J.jsx)(x5,{signal:s?.currentAttention})]}),p=(0,J.jsxs)(m5,{ref:c,"aria-description":s?.currentAttention?.level?`Action available on this screen`:void 0,"aria-label":i?e:void 0,tabIndex:s?-1:void 0,children:[f&&(i?(0,J.jsx)(S5,{type:`button`,"aria-label":i.label,onClick:i.activate,children:f}):f),e]});return(0,J.jsxs)(f5,{children:[s?.previous?.icon||s?.next?.icon?(0,J.jsxs)(h5,{children:[(0,J.jsx)(D5,{page:s.previous,previous:!0,onNavigate:s.onNavigate,attention:s.previousAttention}),p,(0,J.jsx)(D5,{page:s.next,onNavigate:s.onNavigate,attention:s.nextAttention})]}):p,r]})},k5=`1.5rem`,A5=K.div`
  box-sizing: border-box;
  display: flex;
  gap: 0.5rem;
  margin: -4px;
  padding: 4px;
  overflow-x: auto;
  overscroll-behavior-x: contain;
  position: relative;
  scroll-snap-type: x proximity;
  scrollbar-width: none;
  width: calc(100% + 8px);
  ${({$fadeStart:e,$fadeEnd:t})=>{if(!e&&!t)return null;let n=`linear-gradient(to right, ${e?`transparent, #000 ${k5}`:`#000`}, ${t?`#000 calc(100% - ${k5}), transparent`:`#000`})`;return G`
    mask-image: ${n};
    -webkit-mask-image: ${n};
  `}}

  &::-webkit-scrollbar {
    display: none;
  }
`,j5=K(aa)`
  flex: 1 0 auto;
  font-size: 0.95rem;
  gap: 0.4rem;
  padding-inline: 0.9rem;
  position: relative;
  scroll-snap-align: center;
  white-space: nowrap;
`,M5=()=>typeof window<`u`&&window.matchMedia?.(`(prefers-reduced-motion: reduce)`).matches,N5=({label:e,tabs:t,value:n,onChange:r,panelId:i})=>{let a=(0,W.useRef)([]),o=(0,W.useRef)(null),[s,c]=(0,W.useState)({start:!1,end:!1}),l=t.findIndex(e=>e.id===n);(0,W.useLayoutEffect)(()=>{let e=o.current;if(!e)return;let t=()=>{let t=e.scrollWidth-e.clientWidth,n=t>1&&e.scrollLeft>1,r=t>1&&e.scrollLeft<t-1;c(e=>e.start===n&&e.end===r?e:{start:n,end:r})};t(),e.addEventListener(`scroll`,t,{passive:!0});let n=typeof ResizeObserver>`u`?null:new ResizeObserver(t);n?.observe(e);for(let e of a.current)e&&n?.observe(e);return()=>{e.removeEventListener(`scroll`,t),n?.disconnect()}},[t.length]);let u=(0,W.useRef)(!1);(0,W.useLayoutEffect)(()=>{let e=o.current,t=a.current[l];if(!e||!t||e.scrollWidth<=e.clientWidth)return;let n=t.offsetLeft-(e.clientWidth-t.offsetWidth)/2,r=u.current&&!M5()?`smooth`:`auto`;u.current=!0,typeof e.scrollTo==`function`?e.scrollTo({left:n,behavior:r}):e.scrollLeft=n},[l,t.length]);let d=(e,n)=>{let i=t.length-1,o={ArrowLeft:n===0?i:n-1,ArrowRight:n===i?0:n+1,Home:0,End:i}[e.key];Number.isInteger(o)&&(e.preventDefault(),a.current[o]?.focus(),r(t[o].id))};return(0,J.jsx)(A5,{ref:o,$fadeEnd:s.end,$fadeStart:s.start,role:`tablist`,"aria-label":e,children:t.map((e,t)=>{let o=e.id===n;return(0,J.jsxs)(j5,{ref:e=>{a.current[t]=e},"aria-controls":i,"aria-describedby":e.describedBy,"aria-label":e.ariaLabel,"aria-selected":o,id:e.tabId,onClick:()=>r(e.id),onKeyDown:e=>d(e,t),role:`tab`,tabIndex:o?0:-1,title:e.title,type:`button`,variant:o?`plain`:`neutral`,children:[e.icon&&(0,J.jsx)(`span`,{"aria-hidden":`true`,children:e.icon}),e.label,e.adornment]},e.id)})})},P5=K.div`
  display: flex;
  flex-direction: column;
  gap: 0.85rem;
  margin-inline: auto;
  padding-top: var(--tens-phone-page-top, calc(1.25rem + env(safe-area-inset-top)));
  width: min(880px, calc(100% - 2rem));
`,F5=K.div`
  ${e=>e.$grouped&&G`
    /* The shared title already owns the top safe-area inset. Custom page
       wrappers can consume the same content gap without adding it again. */
    --tens-grouped-page-gap: ${e.$compact?`0.65rem`:`0.85rem`};
    /* A page inside a SidePanelLayout keeps its <main> two wrappers down. */
    > main,
    > [data-side-panel] > [data-side-panel-main] > main { padding-top: var(--tens-grouped-page-gap); }
  `}
`,I5=[{id:`achievements`,icon:`⭐`,label:`Achievements`},{id:`milestones`,icon:`🚩`,label:`Milestones`},{id:`darkweb`,icon:`🧅`,label:`Dark web`}],L5=e=>I5.filter(t=>t.id!==`darkweb`||e),R5=e=>I5.some(t=>t.id===e),z5=({group:e,currentPage:t,onNavigate:n,wideProgress:r,showDarkWeb:i,titleIconAction:a,titleOverride:o,children:s})=>{let c=(0,W.useId)(),l=(0,W.useContext)(E5),u=`${c}-panel`,d=r&&rr.enabled,f=e?.pages.length>1,p=f||d,m=e?.pages.find(e=>e.id===t),h=o??m?.title??m?.label??`Progress`,g=d?L5(i).map(e=>({...e,tabId:`${c}-${e.id}`,ariaLabel:`open ${e.id}`})):[],_=m?.icon??(l?g.find(e=>e.id===t)?.icon:void 0);return(0,J.jsxs)(J.Fragment,{children:[p&&(0,J.jsxs)(P5,{children:[(0,J.jsx)(O5,{icon:_,iconAction:a,title:h}),d&&(0,J.jsx)(N5,{label:`progress views`,onChange:n,panelId:u,tabs:g,value:t})]}),(0,J.jsx)(F5,{$compact:f,$grouped:p,role:d?`tabpanel`:void 0,id:d?u:void 0,"aria-labelledby":d?`${c}-${t}`:void 0,tabIndex:d?0:void 0,children:(0,J.jsx)(w5.Provider,{value:p,children:(0,J.jsx)(T5.Provider,{value:m?.icon,children:s})})})]})},B5={page:`#241539`,surface:`#201631`,surfaceRaised:`#2d1e46`,surfaceSunken:`#32224e`,border:`#50386e`,borderStrong:`#715391`,text:`#ece8ff`,textMuted:`#c3b4dd`,textFaint:`#a99ac4`,accent:`#c9aaff`,warn:`#c9aaff`,good:`#7ee0a3`},V5=`linear-gradient(145deg, #372052 0, ${B5.page} 28rem)`,H5=e=>({...e,game:null,color:{...e.color,...B5}}),U5=e=>({...H5(e),font:{...e.font,display:e.font.mono,body:e.font.mono}}),W5=({frame:e,heading:t,pattern:n=`grid`})=>{let r=`color-mix(in srgb, ${e} 7%, transparent)`;if(n===`none`)return``;if(n===`scanlines`)return`repeating-linear-gradient(transparent 0 2px, color-mix(in srgb, ${e} 9%, transparent) 2px 3px) fixed,`;if(n===`dots`)return`radial-gradient(circle, color-mix(in srgb, ${e} 16%, transparent) 1px, transparent 1.5px) 0 0 / 24px 24px fixed,`;if(n===`stripes`)return`repeating-linear-gradient(135deg, color-mix(in srgb, ${e} 8%, transparent) 0 12px, transparent 12px 24px) fixed,`;if(n===`bubbles`){let t=`color-mix(in srgb, ${e} 18%, transparent)`;return`radial-gradient(circle, transparent 5px, ${t} 5.5px 6.5px, transparent 7px) 0 0 / 56px 56px fixed,
        radial-gradient(circle, transparent 2.5px, ${t} 3px 3.8px, transparent 4.3px) 28px 30px / 56px 56px fixed,`}if(n===`chips`){let e=`color-mix(in srgb, ${t} 16%, transparent)`;return`radial-gradient(3px 2px, ${e} 90%, transparent) 0 0 / 40px 40px fixed,
        radial-gradient(2px 3px, ${e} 90%, transparent) 20px 26px / 40px 40px fixed,`}return`linear-gradient(transparent 31px, ${r} 32px) 0 0 / 100% 32px fixed,
        linear-gradient(90deg, transparent 31px, ${r} 32px) 0 0 / 32px 100% fixed,`},G5=kn`
  * {
    box-sizing: border-box;
  }

  body {
    /* iPhone titles leave 6px of breathing room below the full system inset. */
    ${e=>e.$iPhone&&`--tens-phone-page-top: calc(env(safe-area-inset-top, 0px) + .375rem);`}
    margin: 0;
    font-family: ${e=>e.theme.font.body};
    font-variant-numeric: ${e=>e.theme.type.numeric};
    -webkit-font-smoothing: antialiased;
    -moz-osx-font-smoothing: grayscale;
    background: ${e=>e.$darkWeb?B5.page:e.theme.color.page};
    color: ${e=>e.theme.color.text};
  }

  ${e=>!e.$darkWeb&&e.theme.game&&`
    body {
      background:
        radial-gradient(120% 60% at 50% 0%, ${e.theme.game.backdrop[0]} 0%, transparent 70%) fixed,
        ${W5(e.theme.game)}
        ${e.theme.game.backdrop[1]};
    }
  `}

  ${e=>e.$foldSingle&&`
    html { background: ${e.$darkWeb?B5.page:e.theme.color.page}; }
    body {
      /*
       * The physical left panel is the one with navigation. Give the shell
       * and body portals the same containing block so fixed HUD and overlays
       * stay on that panel, even with compact/bottom navigation.
       */
      --tens-fixed-width: var(--tens-primary-segment-width);
      width: var(--tens-fixed-width);
      height: 100dvh;
      overflow: hidden;
      contain: layout paint;
    }

  `}

  ${e=>e.$maskedHinge&&`
    body { --tens-primary-segment-width: env(viewport-segment-right 0 0, 100vw); }

    /* Keep the full input-blocking scrim; shift only its content area. The
       percentage uses the fixed containing block, already segment-width in
       the unpaired layout. Anchored, non-modal dialog popovers never opt in. */
    body :is([data-modal-viewport], [data-toast-viewport]) {
      padding-right: calc(var(--tens-modal-inline-padding, 1rem) + max(0px, calc(100% - var(--tens-primary-segment-width))));
    }

    body [data-notice-center] {
      inset-inline: auto;
      left: min(50%, calc(var(--tens-primary-segment-width) / 2));
      max-width: calc(var(--tens-primary-segment-width) - 2rem);
    }

    /* Keep viewport-centered top-layer dialogs on the primary side even when both panes remain visible. */
    body dialog:modal {
      right: calc(100vw - var(--tens-primary-segment-width));
      max-width: calc(var(--tens-primary-segment-width) - 2rem);
      margin-left: auto;
      margin-right: auto;
    }
  `}

  button,
  input,
  textarea,
  select {
    font: inherit;
  }
`,K5=({width:e,height:t})=>!(t>=r2.minHeight)||!(e>=r2.medium)?`compact`:e<r2.expanded?`medium`:e<r2.wide?`expanded`:`wide`;r2.medium,r2.expanded,r2.wide;var q5={layoutClass:`compact`,width:0,height:0},J5=()=>{if(typeof window>`u`)return null;let e=window.visualViewport,t=Math.round(window.innerWidth||e?.width||0),n=Math.round(window.innerHeight||e?.height||0);return t>0&&n>0?{width:t,height:n}:null},Y5=()=>{let e=J5();return e?{...e,layoutClass:K5(e)}:q5},X5=()=>{let[e,t]=(0,W.useState)(Y5);return(0,W.useEffect)(()=>{if(typeof window>`u`)return;let e=null,n=window.requestAnimationFrame??(e=>setTimeout(e,16)),r=window.cancelAnimationFrame??clearTimeout,i=()=>{e=null;let n=Y5();t(e=>e.width===n.width&&e.height===n.height&&e.layoutClass===n.layoutClass?e:n)},a=()=>{e===null&&(e=n(i))};window.addEventListener(`resize`,a),window.addEventListener(`orientationchange`,a);let o=window.visualViewport;return o?.addEventListener(`resize`,a),a(),()=>{window.removeEventListener(`resize`,a),window.removeEventListener(`orientationchange`,a),o?.removeEventListener(`resize`,a),e!==null&&r(e)}},[]),e};(0,W.createContext)(q5);var Z5=()=>typeof window>`u`||typeof window.matchMedia!=`function`?m2:window.matchMedia(`(prefers-color-scheme: light)`).matches?`light`:`dark`,Q5=e=>e===`light`||e===`dark`?e:Z5(),$5=({mode:e=m2,themeStyle:t=d2,children:n})=>(0,J.jsx)(vn,{theme:_2[`${t}:${e}`]??g2[e]??g2.dark,children:n}),e7=`dialog, [role="dialog"], [role="alertdialog"]`,t7=`dialog[open], [role="dialog"][aria-modal="true"], [role="alertdialog"]`,n7=({enabled:e,width:t,viewport:n})=>!!e&&n.width>n.height&&t>=832,r7=(0,W.createContext)(null),i7=(e,t)=>{let[n,r]=(0,W.useState)(0);return(0,W.useLayoutEffect)(()=>{let n=e.current?.parentElement;if(!t||!n){r(0);return}let i=()=>r(Math.round(n.getBoundingClientRect().width));if(i(),typeof ResizeObserver!=`function`)return;let a=new ResizeObserver(i);return a.observe(n),()=>a.disconnect()},[e,t]),n},a7=(e,t)=>{let[n,r]=(0,W.useState)(0);return(0,W.useLayoutEffect)(()=>{let n=e.current?.parentElement;for(;n&&n!==document.body&&!/(auto|scroll)/.test(getComputedStyle(n).overflowY);)n=n.parentElement;if(!t||!n||n===document.body){r(0);return}let i=()=>r(n.clientHeight);if(i(),typeof ResizeObserver!=`function`)return;let a=new ResizeObserver(i);return a.observe(n),()=>a.disconnect()},[e,t]),n},o7=K.div`
  ${e=>!e.$wide&&G`display: contents;`}
  ${e=>e.$wide&&G`
    display: grid;
    grid-template-columns: minmax(18rem, ${e.$mainWidth}) minmax(0, 40rem);
    justify-content: center;
    align-items: start;
    column-gap: 1.5rem;
    padding-inline: 1.5rem;

    > [data-side-panel-main] > * {
      width: 100%;
    }
  `}
`,s7=K.div`
  grid-column: 1 / -1;
  display: grid;
  /* Same columns as the page and the panel below, so a pair lines up over them. */
  grid-template-columns: repeat(2, minmax(0, 1fr));
  grid-template-columns: subgrid;
  align-items: start;
  row-gap: 0.8rem;
  /* The Frame's gap: subgrid inherits it, the fallback columns need it. */
  column-gap: 1.5rem;
  padding-top: var(--tens-grouped-page-gap, var(--tens-phone-page-top, calc(1.25rem + env(safe-area-inset-top))));

  &:empty {
    display: none;
  }

  > * > * {
    grid-column: 1 / -1;
    min-width: 0;
  }

  > * > [data-side-panel-top-pair] {
    grid-column: auto;
  }

  /* The row above already clears the top of the screen. (The sticky panel keeps its own inset.) */
  &:not(:empty) ~ [data-side-panel-main] > * {
    padding-top: 0.8rem;
  }
`,c7=K.div`
  ${e=>!e.$wide&&G`display: contents;`}
`,l7=K.aside`
  position: sticky;
  top: 0;
  max-height: 100dvh;
  overflow: auto;
  overscroll-behavior: contain;
  padding: var(--tens-phone-page-top, calc(1.25rem + env(safe-area-inset-top))) 0 calc(1.25rem + env(safe-area-inset-bottom));
`,u7=K.div`
  background: ${e=>e.theme.color.surface};
  border: 1px solid ${e=>e.theme.color.border};
  border-radius: ${e=>e.theme.radius.lg};
  overflow: hidden;
`,d7=K.div`
  align-items: center;
  border-bottom: 1px solid ${e=>e.theme.color.border};
  display: flex;
  gap: 0.5rem;
  min-height: 2.75rem;
  padding: 0.35rem 0.4rem 0.35rem 0.85rem;

  h2 {
    flex: 1;
    font-size: 1rem;
    font-weight: 600;
    margin: 0;
    min-width: 0;
    outline: none;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }
`,f7=K.p`
  color: ${e=>e.theme.color.textMuted};
  margin: 0;
  padding: 1.25rem 0.85rem;
  text-align: center;
`,p7=({enabled:e,label:t,placeholder:n,closable:r=!0,defaultId:i=null,preferDefault:a=!1,requestedId:o=null,mainWidth:s=`27rem`,bare:c=!1,children:l})=>{let u=(0,W.useRef)(null),d=X5(),f=n7({enabled:e,width:i7(u,e),viewport:d}),p=a7(u,f),m=(0,W.useId)(),h=(0,W.useId)(),[g,_]=(0,W.useState)(null),[v,y]=(0,W.useState)(null),[b,x]=(0,W.useState)(null),[S,C]=(0,W.useState)(!1),w=(0,W.useRef)([]),[T,E]=(0,W.useState)(0),D=(0,W.useRef)([]),O=(0,W.useRef)(null),k=(0,W.useRef)(null),A=(0,W.useRef)(null),j=(0,W.useRef)(!1),M=(0,W.useCallback)((e,t)=>{let n=w.current.find(t=>t.id===e);return n?Object.assign(n,t):(w.current=[...w.current,{id:e,...t}],E(e=>e+1)),()=>{w.current=w.current.filter(t=>t.id!==e),D.current=D.current.filter(t=>t!==e),E(e=>e+1)}},[]),ee=(0,W.useCallback)((e,t)=>{D.current=D.current.filter(t=>t!==e),t&&D.current.push(e)},[]),N=()=>{let e=w.current.map(e=>e.id);return(e.includes(i)?i:e[0])??null},[P,te]=(0,W.useState)(f);if(f!==P&&(te(f),f)){let e=w.current.map(e=>e.id),t=a&&e.includes(i)?i:[...D.current].reverse().find(t=>e.includes(t));O.current=null,x(t??N()),C(!1)}(0,W.useLayoutEffect)(()=>{if(!f)return;let e=w.current.map(e=>e.id),t=N();b!=null&&e.includes(b)||b==null&&S&&r||t!==b&&(O.current=null,x(t))},[f,b,S,r,i,T]),(0,W.useEffect)(()=>{j.current&&(j.current=!1,k.current?.focus({preventScroll:!0}))},[b]);let ne=(0,W.useCallback)((e,t)=>{if(e==null){if(!r)return;x(null),C(!0)}else O.current=t??null,j.current=!!t,x(e),C(!1)},[r]);(0,W.useLayoutEffect)(()=>{f&&o&&w.current.some(e=>e.id===o)&&ne(o)},[f,o,ne]);let F=(0,W.useCallback)(()=>{let e=[...u.current?.querySelectorAll(`[aria-expanded="true"]`)??[]].find(e=>e.getAttribute(`aria-controls`)===m),t=O.current?.isConnected?O.current:e;ne(null),t?.focus({preventScroll:!0})},[ne,m]),I=f&&r&&b!=null;(0,W.useEffect)(()=>{let e=A.current;if(!e||!I)return;let t=e=>{e.key!==`Escape`||e.defaultPrevented||e.target?.closest?.(e7)||document.querySelector(t7)||(e.preventDefault(),F())};return e.addEventListener(`keydown`,t),()=>e.removeEventListener(`keydown`,t)},[I,F]);let L=!!e,re=(0,W.useMemo)(()=>({enabled:L,wide:f,selectedId:b,select:ne,register:M,noteOpen:ee,panelNode:g,topNode:v,panelId:m,closable:r}),[L,f,b,ne,M,ee,g,v,m,r]),ie=w.current.find(e=>e.id===b);return(0,J.jsx)(r7.Provider,{value:re,children:(0,J.jsxs)(o7,{$mainWidth:s,$wide:f,"data-side-panel":e?f?`wide`:`inline`:`off`,ref:u,children:[f&&(0,J.jsx)(s7,{"data-side-panel-top":!0,ref:y}),(0,J.jsx)(c7,{$wide:f,"data-side-panel-main":!0,children:l}),f&&(0,J.jsx)(l7,{"aria-labelledby":h,"data-no-view-swipe":!0,id:m,ref:A,style:p>0?{maxHeight:p}:void 0,children:(0,J.jsxs)(u7,{style:c?{display:`contents`}:void 0,children:[(0,J.jsxs)(d7,{style:c?{position:`absolute`,clipPath:`inset(50%)`,width:1,height:1,minHeight:0,padding:0,overflow:`hidden`}:void 0,children:[(0,J.jsx)(`h2`,{id:h,ref:k,tabIndex:-1,children:ie?.title??t}),r&&ie&&(0,J.jsx)(aa,{"aria-label":`Close ${ie.title}`,onClick:F,type:`button`,variant:`ghost`,children:`×`})]}),!ie&&n&&(0,J.jsx)(f7,{children:n}),(0,J.jsx)(`div`,{"aria-label":t,ref:_,role:`group`})]})})]})})},m7=({show:e=!0,children:t})=>{let n=(0,W.useContext)(r7),r=(0,W.useRef)(null),[i]=(0,W.useState)(()=>{if(typeof document>`u`)return null;let e=document.createElement(`div`);return e.style.display=`contents`,e}),a=(0,W.useCallback)(e=>{r.current=e,e&&i&&!i.parentNode&&e.appendChild(i)},[i]);return(0,W.useEffect)(()=>()=>i?.remove(),[i]),(0,W.useLayoutEffect)(()=>{let t=n?.wide&&e&&n.topNode?n.topNode:r.current;if(!i||!t||i.parentNode===t)return;let a=i.contains(document.activeElement)?document.activeElement:null;t.appendChild(i),a&&document.activeElement!==a&&a.focus({preventScroll:!0})}),(0,J.jsxs)(J.Fragment,{children:[(0,J.jsx)(`div`,{"data-side-panel-top-slot":!0,ref:a,style:{display:`contents`}}),i&&(0,L1.createPortal)(t,i)]})},h7=()=>!!(0,W.useContext)(r7)?.wide,g7=()=>!!(0,W.useContext)(r7)?.enabled,_7=(e,{title:t,defaultOpen:n=!1,open:r,onOpenChange:i}={})=>{let a=(0,W.useContext)(r7),o=r!==void 0,[s,c]=(0,W.useState)(n),[l,u]=(0,W.useState)(null),d=l??(o?!!r:s),f=!!a?.wide,p=f&&a.selectedId===e,m=(0,W.useRef)(i);m.current=i;let h=(0,W.useRef)(!1);(0,W.useLayoutEffect)(()=>a?.register(e,{title:t}),[a?.register,e,t]),(0,W.useLayoutEffect)(()=>{a?.noteOpen(e,d)},[a?.noteOpen,e,d]);let[g,_]=(0,W.useState)(f);if(f!==g&&(_(f),!f)){let t=!!a&&a.selectedId===e;o?u(t):c(t)}(0,W.useEffect)(()=>{l!=null&&(l===!!r?u(null):m.current?.(l,{byPlayer:!1}))},[l,r]);let v=(0,W.useRef)(!1);(0,W.useLayoutEffect)(()=>{let t=r&&!v.current;v.current=r;let n=h.current;h.current=!1,o&&f&&(t&&!p?a.select(e):!!r!==p&&(v.current=p,m.current?.(p,{byPlayer:n})))});let[y]=(0,W.useState)(()=>{if(typeof document>`u`)return null;let e=document.createElement(`div`);return e.style.display=`contents`,e}),b=(0,W.useRef)(null),x=f?p:d,S=(0,W.useRef)(null);S.current=y?.contains(document.activeElement)?document.activeElement:null,(0,W.useEffect)(()=>()=>y?.remove(),[y]),(0,W.useLayoutEffect)(()=>{let e=f?a?.panelNode:b.current;if(!x||!y||!e||y.parentNode===e)return;let t=S.current;e.appendChild(y),t?.isConnected&&document.activeElement!==t&&t.focus({preventScroll:!0})});let C=t=>{h.current=!0,f?p?a.closable?a.select(null):(h.current=!1,o&&m.current?.(!0,{byPlayer:!0})):a.select(e,t?.currentTarget):o?m.current?.(!d,{byPlayer:!0}):c(e=>!e)};return{open:x,wide:f,toggle:C,show:e=>{x||C(e)},render:e=>(0,J.jsxs)(J.Fragment,{children:[(0,J.jsx)(`div`,{ref:b,style:{display:`contents`}}),x&&y&&(0,L1.createPortal)(e,y)]}),controls:f?a.panelId:void 0}},v7=({id:e,title:t,defaultOpen:n,open:r,onOpenChange:i,children:a})=>a(_7(e,{title:t,defaultOpen:n,open:r,onOpenChange:i})),y7=K.section`
  background: ${e=>e.$raised?e.theme.color.surfaceRaised:e.theme.color.surface};
  border: 1px solid ${e=>e.theme.color.border};
  border-radius: ${e=>e.theme.radius.md};
  box-shadow: ${e=>e.theme.shadow.sm};
  color: ${e=>e.theme.color.text};
  display: flex;
  flex-direction: column;
  gap: 0.6rem;
  padding: 0.85rem 1rem;
  ${Gi}
`,b7=[],x7=e=>Array.from(e.querySelectorAll(`a[href], button, input, select, textarea, [contenteditable="true"], [tabindex]`)).filter(e=>e.tabIndex>=0&&!e.matches(`:disabled`)&&!e.closest(`[hidden], [inert]`)&&e.getClientRects().length>0&&getComputedStyle(e).visibility!==`hidden`);function S7({active:e,modalRef:t,initialFocusRef:n,onEscape:r,remountKey:i}){let a=(0,W.useRef)(r);a.current=r,(0,W.useLayoutEffect)(()=>{let r=t.current;if(!e||!r)return;let i=r.ownerDocument,o=i.defaultView,s=i.activeElement,c=o?.CSS?.supports?.(`selector(:modal)`),l=()=>{if(b7.at(-1)!==r)return!1;let e=c&&i.activeElement?.closest(`dialog:modal`);return!e||e.contains(r)},u=()=>{let e=n?.current;(e&&r.contains(e)&&!e.matches(`:disabled`)?e:x7(r)[0]??r).focus()};b7.push(r),u();let d=e=>{l()&&!r.contains(e.target)&&u()},f=e=>{if(!l()||e.defaultPrevented)return;if(e.key===`Escape`){e.preventDefault(),e.stopPropagation(),a.current?.(e);return}if(e.key!==`Tab`)return;let t=x7(r),n=t[0],o=t.at(-1),s=i.activeElement;if(!n||!t.includes(s)||s===(e.shiftKey?n:o)){e.preventDefault();let t=e.shiftKey?o:n;t?t.focus():u()}};return i.addEventListener(`focusin`,d),o?.addEventListener(`keydown`,f,!0),()=>{let e=b7.at(-1)===r,t=b7.indexOf(r);t>=0&&b7.splice(t,1),i.removeEventListener(`focusin`,d),o?.removeEventListener(`keydown`,f,!0);let n=i.activeElement;e&&(n===i.body||r.contains(n))&&s?.isConnected&&!s.matches(`:disabled`)&&!s.closest(`[hidden], [inert]`)&&s.focus({preventScroll:!0})}},[e,n,t,i])}var C7=`tens:confirm-cancelled`,w7=()=>window.dispatchEvent(new Event(C7)),T7=(e,t)=>{t&&w7(),e?.()},E7=()=>{if(typeof window>`u`||window.confirm.tensTracked)return;let e=window.confirm.bind(window),t=t=>{let n=e(t);return n||w7(),n};t.tensTracked=!0,window.confirm=t},D7=K.div`
  align-items: center;
  background: rgba(0, 0, 0, 0.72);
  bottom: 0;
  display: flex;
  justify-content: center;
  left: 0;
  overflow-y: auto;
  overscroll-behavior: contain;
  padding: calc(1.5rem + env(safe-area-inset-top)) calc(1rem + env(safe-area-inset-right))
    calc(1.5rem + env(safe-area-inset-bottom)) calc(1rem + env(safe-area-inset-left));
  position: fixed;
  right: 0;
  top: 0;
  z-index: 950;
  ${e=>e.$prestige&&G`
    backdrop-filter: blur(6px);
    background: rgba(0, 0, 0, 0.78);
    z-index: 1000;
  `}
`,O7=K(y7)`
  align-items: stretch;
  display: flex;
  flex-direction: column;
  gap: ${e=>e.theme.space.md};
  max-height: 100%;
  max-width: 26rem;
  overflow-y: auto;
  overscroll-behavior: contain;
  text-align: center;
  width: 100%;
  ${e=>e.$compactReset&&G`
    background: ${e=>e.theme.color.surfaceRaised};
    border: 1px solid ${e=>e.theme.color.border};
    box-shadow: none;
    gap: ${e=>e.theme.space.sm};
    max-width: 22rem;
    padding: ${e=>e.theme.space.lg};
  `}
  ${e=>e.$prestige&&G`
    background: ${e=>e.theme.color.surfaceRaised};
    border: 1px solid ${e=>e.theme.color.borderStrong};
    border-top: 4px solid ${e=>e.theme.color.warn};
    border-radius: ${e=>e.theme.radius.lg};
    box-shadow: ${e=>e.theme.shadow.md};
    gap: ${e=>e.theme.space.md};
    max-width: 24rem;
    padding: ${e=>e.theme.space.xl} ${e=>e.theme.space.lg} ${e=>e.theme.space.lg};
    ${Ui`
      box-shadow: inset 0 1px 0 ${e=>e.theme.game.bevelHigh}, 0 0 0 3px color-mix(in srgb, ${e=>e.theme.color.warn} 25%, transparent), 0 12px 32px ${e=>e.theme.game.depth};
    `}
  `}
`,k7=K.header`
  display: flex;
  flex-direction: column;
  flex: 0 0 auto;
  gap: ${e=>e.theme.space.xs};
  color: ${e=>e.theme.color.textMuted};

  .icon {
    font-size: ${e=>e.theme.type.scale.hero.size};
    line-height: 1;
  }

  p { margin: 0; }
`,A7=K.h2`
  color: ${e=>e.theme.color.text};
  font-family: ${e=>e.theme.font.display};
  font-size: ${e=>e.theme.type.scale.lg.size};
  flex: 0 0 auto;
  margin: 0;
  overflow-wrap: anywhere;
  ${e=>e.$compactReset&&G`
    text-align: start;
    font-family: inherit;
  `}
  ${e=>e.$prestige&&G`
    color: ${e=>e.theme.color.warn};
    font-size: ${e=>e.theme.type.scale.xl.size};
    font-weight: 700;
    line-height: ${e=>e.theme.type.scale.xl.lineHeight};
  `}
`,j7=K.div`
  color: ${e=>e.theme.color.textMuted};
  display: flex;
  flex-direction: column;
  gap: ${e=>e.theme.space.sm};
  margin: 0;
  min-height: 0;
  overflow-wrap: anywhere;
  overflow-y: auto;
  overscroll-behavior: contain;
  text-align: left;

  &:focus-visible {
    outline: 2px solid currentColor;
    outline-offset: -2px;
  }

  p {
    margin: 0;
  }
`,M7=K.div`
  display: flex;
  flex: 0 0 auto;
  flex-wrap: wrap;
  gap: ${e=>e.theme.space.sm};
  justify-content: center;
  width: 100%;

  > button {
    flex: 1 1 8rem;
    min-width: 44px;
    min-height: 44px;
    white-space: normal;
  }

  ${e=>e.$compactReset&&G`
    > button { flex-basis: 6.5rem; }
  `}

  ${e=>e.$prestige&&G`
    flex-direction: column;
    > button { flex: 0 0 auto; width: 100%; }
  `}
`,N7=({open:e,title:t,children:n,confirmLabel:r=`Confirm`,cancelLabel:i=`Cancel`,confirmVariant:a=`prestige`,onConfirm:o,confirmDisabled:s=!1,cancelDisabled:c=!1,dismissible:l=!0,trackCancellation:u=!0,onCancel:d,ariaLabel:f,prestige:p=!1,compactReset:m=!1,titleIcon:h,subtitle:g})=>{let _=()=>{l&&!c&&T7(d,u)},v=(0,W.useRef)(null),y=(0,W.useRef)(null),b=(0,W.useRef)(null),x=(0,W.useRef)(null),S=(0,W.useId)(),C=g7(),w=(0,W.useRef)(!1),T=e&&(w.current||C);if(w.current=T,(0,W.useLayoutEffect)(()=>{if(!e||!x.current)return;let t=x.current,n=()=>{t.tabIndex=t.scrollHeight>t.clientHeight?0:-1};n();let r=typeof ResizeObserver>`u`?null:new ResizeObserver(n);return r?.observe(t),()=>r?.disconnect()},[e,T]),S7({active:e,modalRef:b,initialFocusRef:l?v:y,remountKey:T,onEscape:_}),!e)return null;let E=(0,J.jsx)(aa,{type:`button`,variant:a,"aria-label":r,disabled:s,onClick:o,children:r}),D=(0,J.jsx)(aa,{ref:v,type:`button`,variant:`neutral`,"aria-label":i,disabled:c,onClick:_,children:i}),O=(0,J.jsx)(D7,{ref:b,"data-modal-viewport":!0,$prestige:p,tabIndex:-1,role:`dialog`,"aria-modal":`true`,"aria-labelledby":p&&f?void 0:S,"aria-label":f??t,onClick:e=>{e.target===e.currentTarget&&_()},children:(0,J.jsxs)(O7,{$raised:!0,$prestige:p,$compactReset:m,children:[p?(0,J.jsxs)(k7,{children:[h&&(0,J.jsx)(`div`,{className:`icon`,"aria-hidden":`true`,children:h}),(0,J.jsx)(A7,{id:S,ref:y,tabIndex:-1,$prestige:!0,children:t}),g&&(0,J.jsx)(`p`,{children:g})]}):(0,J.jsx)(A7,{id:S,ref:y,tabIndex:-1,$compactReset:m,children:t}),(0,J.jsx)(j7,{ref:x,tabIndex:-1,"aria-label":l?`Confirmation details`:`Reset details`,children:n}),(0,J.jsx)(M7,{$prestige:p,$compactReset:m,children:l?p?(0,J.jsxs)(J.Fragment,{children:[E,D]}):(0,J.jsxs)(J.Fragment,{children:[D,E]}):E})]})});return T?(0,L1.createPortal)(O,document.body):O},P7=`tens_reset_confirmations_v1`,F7=Object.freeze(Object.fromEntries([...[`purge`,`overclock`,`restage`,`reboot`,`restart`,`reformat`,`compactPool`,`scaleOut`].map(e=>[e,10]),...q.map(({id:e,symbol:t})=>[`scaleUp:${e}`,t===`QB`?20:10])])),I7=new Map,L7=e=>{let t={},n;try{n=e??globalThis.localStorage;let r=JSON.parse(n?.getItem(`tens_reset_confirmations_v1`)??`{}`);r&&typeof r==`object`&&!Array.isArray(r)&&(t=r)}catch{}return{store:n,counts:t}},R7=(e,t,n,r)=>{let i=Object.hasOwn(e,t)?e[t]:0;return Math.max(Number.isInteger(i)&&i>=0?Math.min(i,n):0,r?0:I7.get(t)??0)};function z7(e){let t=Object.hasOwn(F7,e)?F7[e]:0;return t?t-R7(L7().counts,e,t):0}function B7(e,t,n,{deferLast:r=!1}={}){if(t||!Object.hasOwn(F7,e))return null;let i=F7[e],{store:a,counts:o}=L7(n),s=R7(o,e,i,n);if(s>=i)return null;if(r&&s===i-1)return 0;try{if(!a)throw Error(`No local storage`);a.setItem(P7,JSON.stringify({...o,[e]:s+1})),n||I7.delete(e)}catch{n||I7.set(e,s+1)}return i-s-1}var V7=K.dl`
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 0.45rem;
  margin: 0;
  text-align: start;

  > .gain { grid-column: 1 / -1; }
  dt { font-weight: 700; }
  .symbol { margin-inline-end: 0.35em; }
  .gain dt, .keep dt { color: ${({theme:e})=>e.color.good}; }
  .lose dt { color: ${({theme:e})=>e.color.warn}; }
  dd { margin: 0.25rem 0 0; overflow-wrap: anywhere; }
  ul { display: grid; gap: 0.28rem; margin: 0; padding: 0; list-style: none; }
  .note { grid-column: 1 / -1; color: ${({theme:e})=>e.color.textMuted}; }
  > .disclosure {
    grid-column: 1 / -1;
    padding: 0;
    border: 0;
    background: none;
    text-align: center;
  }
  .disclosure dt { position: absolute; width: 1px; height: 1px; overflow: hidden; clip-path: inset(50%); }

  ${e=>!e.$prestige&&G`
    row-gap: ${e=>e.theme.space.sm};
    column-gap: ${e=>e.theme.space.md};
    font-size: ${e=>e.theme.type.scale.sm.size};

    .gain {
      display: flex;
      flex-wrap: wrap;
      align-items: baseline;
      gap: 0.2em 0.55em;
      padding: ${e=>e.theme.space.xs} 0 ${e=>e.theme.space.sm};
      border-bottom: 1px solid ${e=>e.theme.color.border};
    }
    .gain dd { margin: 0; flex: 1 1 10em; }
    dd { color: ${e=>e.theme.color.text}; }
    .note dd { color: inherit; }
  `}

  ${e=>e.$prestige&&G`
    border-top: 1px solid ${e=>e.theme.color.border};
    column-gap: ${e=>e.theme.space.sm};
    padding-top: ${e=>e.theme.space.sm};

    > div {
      padding: 0.2rem 0.45rem;
      border: 0;
      background: none;
      border-radius: 0;
    }
    dt {
      color: ${e=>e.theme.color.textMuted};
      font-size: ${e=>e.theme.type.scale.xs.size};
      letter-spacing: 0.06em;
      text-transform: uppercase;
    }
    dd { color: ${e=>e.theme.color.text}; font-size: ${e=>e.theme.type.scale.sm.size}; }
  `}
`,H7=K.button`
  grid-column: 1 / -1;
  justify-self: center;
  min-height: 44px;
  padding: 0 0.7rem;
  border: 0;
  border-radius: 0.4rem;
  background: transparent;
  color: ${e=>e.theme.color.text};
  font: inherit;
  font-size: ${e=>e.theme.type.scale.sm.size};
  text-decoration: underline;
  cursor: pointer;
`,U7=K.div`
  padding: 0.15rem 0;
  color: ${e=>e.theme.color.warn};
  font-family: ${e=>e.theme.font.display};
  font-size: ${e=>e.theme.type.scale.lg.size};
  font-variant-numeric: ${e=>e.theme.type.numeric};
  font-weight: 700;
  line-height: ${e=>e.theme.type.scale.lg.lineHeight};
  text-align: center;
  overflow-wrap: anywhere;

  ul { display: grid; gap: 0.2rem; margin: 0; padding: 0; list-style: none; }
  li + li { font-size: ${e=>e.theme.type.scale.sm.size}; line-height: 1.3; }
  .label { color: ${e=>e.theme.color.textMuted}; font-size: 0.78rem; letter-spacing: 0.06em; text-transform: uppercase; }
`,W7=Mn`
  0%, 100% { opacity: 1; }
  50% { opacity: 0.68; }
`,G7=K.div`
  color: ${({theme:e,$final:t})=>t?e.color.warn:e.color.textMuted};
  margin: 0.65rem 0 0;
  font-size: 0.8rem;
  text-align: ${e=>e.$prestige?`center`:`start`};
  p { margin: 0; }
  p + p { margin-top: 0.16rem; }
  ${e=>e.$final&&G`
    font-weight: 700;
    @media (prefers-reduced-motion: no-preference) {
      animation: ${W7} 560ms ease-in-out 1;
    }
  `}
`;function K7({items:e}){return(0,J.jsx)(`ul`,{role:`list`,"aria-label":`Gain`,children:[e].flat().map(e=>(0,J.jsx)(`li`,{children:e},e))})}function q7({label:e,symbol:t,items:n,listId:r}){return(0,J.jsxs)(`div`,{className:e.toLowerCase(),children:[(0,J.jsxs)(`dt`,{children:[(0,J.jsx)(`span`,{className:`symbol`,"aria-hidden":`true`,children:t}),(0,J.jsx)(`span`,{children:e})]}),(0,J.jsx)(`dd`,{children:(0,J.jsx)(`ul`,{id:r,role:`list`,"aria-label":e,children:n.map(e=>(0,J.jsx)(`li`,{children:e},e))})})]})}function J7({prestige:e,gain:t,keep:n,lose:r,keepExtra:i=[],loseExtra:a=[],note:o}){let[s,c]=(0,W.useState)(!1),l=(0,W.useId)(),u=`${l}-keep`,d=`${l}-lose`,f=i.length>0||a.length>0;return(0,J.jsxs)(V7,{$prestige:e,children:[!e&&(0,J.jsxs)(`div`,{className:`gain`,children:[(0,J.jsxs)(`dt`,{children:[(0,J.jsx)(`span`,{className:`symbol`,"aria-hidden":`true`,children:`+`}),(0,J.jsx)(`span`,{children:`Gain`})]}),(0,J.jsx)(`dd`,{children:(0,J.jsx)(K7,{items:t})})]}),(0,J.jsx)(q7,{label:`Keep`,symbol:`✓`,listId:u,items:s?[...n,...i]:n}),(0,J.jsx)(q7,{label:`Lose`,symbol:`−`,listId:d,items:s?[...r,...a]:r}),o&&(0,J.jsxs)(`div`,{className:`note`,children:[(0,J.jsx)(`dt`,{children:`Note`}),(0,J.jsx)(`dd`,{children:o})]}),f&&(0,J.jsxs)(`div`,{className:`disclosure`,children:[(0,J.jsx)(`dt`,{className:`sr-only`,children:`Additional tradeoffs`}),(0,J.jsx)(`dd`,{children:(0,J.jsx)(H7,{type:`button`,"aria-expanded":s,"aria-controls":`${u} ${d}`,onClick:()=>c(e=>!e),children:s?`Fewer details`:`More details`})})]})]})}function Y7(e){let[t,n]=(0,W.useState)(null),r=(0,W.useRef)(null),i=t?.scope===e?t:null,a=()=>{r.current=null,n(null)};(0,W.useEffect)(()=>{r.current&&r.current.scope!==e&&(r.current=null,n(null))},[e]);let o=({key:t,automated:i=!1,showOnly:a=!1,summaryOnly:o=!1,run:s,...c})=>{if(r.current?.scope===e)return;let l=o?null:B7(t,i,void 0,{deferLast:!0});if(l===null&&(!o||i)){a||s();return}let u={scope:e,resetKey:t,run:s,remaining:l,summaryOnly:o,...c};r.current=u,n(u)},s=i?.remaining===0,c=s&&i.confirmingLast;return{requestReset:o,dialog:i&&(0,J.jsx)(N7,{open:!0,title:i.title,ariaLabel:i.ariaLabel,confirmLabel:s&&!c?`Continue`:i.confirmLabel,onCancel:a,dismissible:!i.summaryOnly,prestige:i.prestige,compactReset:!i.prestige,titleIcon:i.icon,subtitle:i.status,onConfirm:()=>{if(r.current===i){if(s&&!c){let e={...i,confirmingLast:!0};r.current=e,n(e)}else s&&B7(i.resetKey,!1),a(),i.run()}},children:c?(0,J.jsx)(G7,{$prestige:i.prestige,$final:!0,children:(0,J.jsx)(`p`,{children:`You will never see this confirmation again.`})}):(0,J.jsxs)(J.Fragment,{children:[i.prestige&&(0,J.jsxs)(U7,{children:[(0,J.jsx)(`span`,{className:`label`,children:`Gain`}),(0,J.jsx)(`div`,{role:`group`,"aria-label":i.rewardLabel??`${i.confirmLabel} reward`,children:(0,J.jsx)(K7,{items:i.gain})})]}),(0,J.jsx)(J7,{...i}),!i.summaryOnly&&(0,J.jsxs)(G7,{$prestige:i.prestige,$final:s,children:[(0,J.jsx)(`p`,{children:i.remaining===0?`This is the last time you will see this confirmation.`:`You will see this confirmation only ${i.remaining} more ${i.remaining===1?`time`:`times`}.`}),(0,J.jsx)(`p`,{children:`Please read carefully`})]})]})},c?`confirm-last`:`review`)}}var X7=w1(`NativeAppNav`),Z7=`4.25rem`,Q7=e=>G`
  background: ${e=>e.theme.color.surfaceRaised};
  ${e?`border-left`:`border-right`}: 1px solid ${e=>e.theme.color.border};

  ${Ui`
    background: linear-gradient(to bottom, ${e=>e.theme.color.surfaceRaised}, ${e=>e.theme.color.surface});
    ${e?`border-left`:`border-right`}: 2px solid color-mix(in srgb, ${e=>e.theme.game.frame} 65%, ${e=>e.theme.color.border});
    box-shadow: ${e?`-6px`:`6px`} 0 18px ${e=>e.theme.game.depth};
  `}
`,$7=K.nav`
  background: ${e=>e.theme.color.surfaceRaised};
  border-top: 1px solid ${e=>e.theme.color.border};
  bottom: 0;
  left: 0;
  padding: 0 env(safe-area-inset-right) env(safe-area-inset-bottom) env(safe-area-inset-left);
  position: fixed;
  right: 0;
  z-index: 40;
  visibility: ${e=>e.$nativeVisible?`hidden`:`visible`};
  ${Ui`
    background: linear-gradient(to bottom, ${e=>e.theme.color.surfaceRaised}, ${e=>e.theme.color.surface});
    border-top: 2px solid color-mix(in srgb, ${e=>e.theme.game.frame} 65%, ${e=>e.theme.color.border});
    box-shadow: 0 -6px 18px ${e=>e.theme.game.depth};

  `}

  &[data-rail] {
    ${Q7(!1)}
    border-top: 0;
    padding: env(safe-area-inset-top) 0 env(safe-area-inset-bottom) env(safe-area-inset-left);
    right: auto;
    top: 0;
    width: var(--app-rail-edge);
  }
  &[data-rail-side='right'] {
    ${Q7(!0)}
    border-right: 0;
    left: auto;
    right: 0;
    padding-left: 0;
    padding-right: env(safe-area-inset-right);
  }

  &[data-platform='ios']:not([data-rail]) {
    background: transparent;
    border: 0;
    bottom: calc(0.3rem + env(safe-area-inset-bottom));
    left: calc(0.4rem + env(safe-area-inset-left));
    right: calc(0.4rem + env(safe-area-inset-right));
    padding: 0;
  }
`,e9=K.div`
  display: flex;
  gap: 0.15rem;
  justify-content: safe center;
  overflow-x: auto;
  overscroll-behavior-x: contain;
  padding: 0.35rem 0.4rem;
  scrollbar-width: none;

  [data-rail] & {
    flex-direction: column;
    height: 100%;
    justify-content: flex-start;
    overflow: auto;
    overscroll-behavior: contain;
  }

  [data-platform='ios']:not([data-rail]) & {
    background: color-mix(in srgb, ${e=>e.theme.color.surfaceRaised} 86%, transparent);
    backdrop-filter: blur(24px) saturate(150%);
    border: 1px solid ${e=>e.theme.color.border};
    border-radius: 2rem;
    box-shadow: 0 3px 16px #0003;
  }

  @media (prefers-reduced-transparency: reduce) {
    [data-platform='ios']:not([data-rail]) & {
      background: ${e=>e.theme.color.surfaceRaised};
      backdrop-filter: none;
    }
  }
`,t9=K.button`
  align-items: center;
  background: ${e=>e.$active?e.theme.color.surfaceSunken:`transparent`};
  border: 1px solid ${e=>e.$active?e.theme.color.borderStrong:`transparent`};
  border-radius: ${e=>e.theme.radius.sm};
  color: ${e=>e.$active?e.theme.color.accent:e.theme.color.textMuted};
  cursor: pointer;
  display: flex;
  flex: 1 0 4.1rem;
  flex-direction: column;
  font-family: ${e=>e.theme.font.body};
  font-size: 0.65rem;
  font-weight: ${e=>e.$active?600:500};
  gap: 0.15rem;
  justify-content: center;
  letter-spacing: 0.01em;
  max-width: 5.5rem;
  min-width: max-content;
  padding: 0.35rem 0.25rem;

  [data-grouped] & {
    flex: 1 1 0;
    min-width: max(44px, 3.45rem);
    padding-inline: 0.125rem;

    ${e=>e.$longLabel&&G`
      @media (max-width: 360px) {
        flex-grow: 1.6;
        padding-inline: 1px;
      }
    `}
  }
  min-height: max(44px, 2.75rem);
  position: relative;
  transition:
    color ${e=>e.theme.motion.duration.base} ${e=>e.theme.motion.easing.standard},
    background ${e=>e.theme.motion.duration.base} ${e=>e.theme.motion.easing.standard},
    border-color ${e=>e.theme.motion.duration.base} ${e=>e.theme.motion.easing.standard};

  [data-rail] & {
    flex: 0 0 auto;
    max-width: none;
    min-width: 0;
  }

  ${e=>e.$active&&Ui`
    background: linear-gradient(to bottom, color-mix(in srgb, ${e=>e.theme.game.glow} 18%, ${e=>e.theme.color.surfaceSunken}), ${e=>e.theme.color.surfaceSunken} 35%);
    border-color: color-mix(in srgb, ${e=>e.theme.game.glow} 60%, ${e=>e.theme.color.borderStrong});
    box-shadow: inset 0 1px 0 ${e=>e.theme.game.bevelHigh}, 0 0 10px color-mix(in srgb, ${e=>e.theme.game.glow} 35%, transparent);
    text-shadow: 0 0 8px color-mix(in srgb, ${e=>e.theme.game.glow} 60%, transparent);
  `}

  [data-platform='ios']:not([data-rail]) & {
    border-color: transparent;
    border-radius: 999px;
  }

  [data-platform='android'] & {
    background: transparent;
    border-color: transparent;
  }

  &:focus-visible {
    outline: 2px solid ${e=>e.theme.color.accent};
    outline-offset: -2px;
  }

  @media (prefers-reduced-motion: reduce) {
    transition: none;
  }
`,n9=K.span`
  font-size: 1.05rem;
  line-height: 1;

  [data-platform='android'] & {
    background: ${e=>e.$active?`color-mix(in srgb, ${e.theme.color.accent} 22%, ${e.theme.color.surfaceRaised})`:`transparent`};
    border-radius: 999px;
    padding: 0.15rem 0.65rem;
  }
`,r9=K.span`
  font-size: ${e=>e.$long?`clamp(0.59rem, 2.6vw, 0.68rem)`:`inherit`};
  line-height: 1.1;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  width: 100%;

  [data-grouped] & {
    overflow: visible;
    overflow-wrap: anywhere;
    white-space: normal;
  }

  [data-rail='icons'] & {
    display: none;
  }
`,i9=`tensNativeNavSelect`,a9=`tensNativeNavLayout`,o9=e=>Number.isFinite(e)&&e>0&&e<window.innerHeight,s9=`[role="dialog"], [role="alertdialog"], dialog[open], [data-nav-overlay]`,c9=(e,t,n)=>{let[r,i]=(0,W.useState)(!1),[a,o]=(0,W.useState)(null),s=(0,W.useEffectEvent)(({id:e})=>t(e)),c=n&&C1.getPlatform()===`ios`&&C1.isPluginAvailable(`NativeAppNav`),l=c?JSON.stringify(e):null;return(0,W.useEffect)(()=>{if(!c)return;let e=e=>{document.querySelector(s9)||s(e)},t=e=>{!document.querySelector(s9)&&o9(e.bottomClearance)&&o(e.bottomClearance)};return window.addEventListener(i9,e),window.addEventListener(a9,t),()=>{window.removeEventListener(i9,e),window.removeEventListener(a9,t),X7.hide().catch(()=>{})}},[c]),(0,W.useEffect)(()=>{if(l===null)return;let e=!1,t,n=()=>{let n=!!document.querySelector(s9);n!==t&&(t=n,n&&(i(!1),o(null)),(n?X7.hide():X7.render({snapshot:l})).then(r=>{!e&&t===n&&(!n&&o9(r?.bottomClearance)&&o(r.bottomClearance),i(!n))}).catch(()=>{e||i(!1)}))};n();let r=new MutationObserver(e=>{e.some(e=>e.type===`attributes`||[...e.addedNodes,...e.removedNodes].some(e=>e instanceof Element&&(e.matches(s9)||e.querySelector(s9))))&&n()});return r.observe(document.body,{subtree:!0,childList:!0,attributes:!0,attributeFilter:[`role`,`open`,`data-nav-overlay`]}),()=>{e=!0,r.disconnect()}},[l]),{visible:c&&r,clearance:a}},l9=({currentPage:e,groups:t=null,onNavigate:n,rail:r=!1,railSide:i=`left`,railLabels:a=!0,showTiers:o=!0,showBoosters:s=!1,showComputeFlops:c=!1,showHyperscale:l=!1,showPerks:u=!1,showChallenges:d=!1,showArena:f=!1,showMinute:p=!1,showDev:m=!1,attention:h={},themeMode:g,darkWeb:_=!1,onClearanceChange:v})=>{let y=t??[{id:`foundry`,ariaLabel:`open byte foundry`,icon:`🔥`,label:`Foundry`,title:`Byte Foundry — Data Stream and Storage`},s&&{id:`boosters`,ariaLabel:`open power`,icon:`⚡`,label:`Power`,title:`Power — Cells, charge chain, Boost`},c&&{id:`compute`,ariaLabel:`open compute`,icon:`🖥`,label:`Compute`,title:`Compute — PP Flops tiers boost Factory production`},o&&{id:`game`,ariaLabel:`open byte factory`,icon:`🏭`,label:`Factory`,title:`Byte Factory — buy and produce`},l&&{id:`hyperscale`,ariaLabel:`open hyperscale`,icon:`☁`,label:`Hyperscale`},u&&{id:`perks`,ariaLabel:`open upgrades`,icon:`🔧`,label:`Upgrades`,title:`Firmware Upgrades — automation and prestige upgrades`},d&&{id:`challenges`,ariaLabel:`open challenges`,icon:`🏁`,label:`Challenges`,title:`Challenges — Factory challenges`},f&&{id:`arena`,ariaLabel:`open arena`,icon:`🏆`,label:`Sprints`,title:`Daily, Weekly and Monthly Sprints`},p&&{id:`minute`,ariaLabel:`open Min It`,icon:`⏱`,label:`Min It`,title:`Min It`},{id:`progress`,ariaLabel:`open progress`,icon:`🏅`,label:`Progress`,title:`Achievements and milestones`},{id:`stats`,ariaLabel:`open stats`,icon:`📊`,label:`Stats`,title:`Game statistics`},{id:`info`,ariaLabel:`open manual`,icon:`📖`,label:`Manual`,title:`Tens manual`},{id:`settings`,ariaLabel:`open settings`,icon:`⚙️`,label:`Settings`,title:`Game settings`},m&&{id:`dev`,ariaLabel:`open dev mode`,icon:`🧪`,label:`Dev Mode`,title:`Dev Mode`}].filter(Boolean),b=t=>t.id===e&&(t.pages?.length??0)>1,x=e=>i5(h,e.pages?.map(e=>e.id)??[e.id]),S=(0,W.useRef)(null),C=(0,W.useRef)(null),w=(0,W.useRef)(null),{visible:T,clearance:E}=c9({accent:_n().color.accent,dark:_||g===`dark`,darkWeb:_,items:y.map(t=>{let{level:n,weight:r}=x(t);return{id:t.id,label:t.label,accessibilityLabel:t.ariaLabel,canCycle:b(t),active:e===t.id,attention:n||``,attentionWeight:r}})},e=>{Array.from(C.current?.querySelectorAll(`[data-nav-id]`)??[]).find(t=>t.dataset.navId===e)?.click()},!r);return(0,W.useLayoutEffect)(()=>{if(r||!v)return;if(T){v(E==null?`calc(74px + env(safe-area-inset-bottom))`:`${E}px`);return}let e=w.current,t=()=>v(`${e.getBoundingClientRect().height+(parseFloat(getComputedStyle(e).bottom)||0)}px`);if(t(),typeof ResizeObserver>`u`)return;let n=new ResizeObserver(t);return n.observe(e,{box:`border-box`}),()=>n.disconnect()},[r,T,E,v]),(0,W.useEffect)(()=>{let e=C.current,t=S.current;if(!e||!t)return;let n=()=>{let n=e.getBoundingClientRect(),i=t.getBoundingClientRect();r?i.top<n.top?e.scrollTop+=i.top-n.top:i.bottom>n.bottom&&(e.scrollTop+=i.bottom-n.bottom):i.left<n.left?e.scrollLeft+=i.left-n.left:i.right>n.right&&(e.scrollLeft+=i.right-n.right)};if(n(),typeof ResizeObserver>`u`)return;let i=new ResizeObserver(n);return i.observe(e),()=>i.disconnect()},[e,s,c,l,o,u,d,f,m,r]),(0,J.jsx)($7,{ref:w,"data-grouped":t?``:void 0,$nativeVisible:!r&&T,"aria-label":`main navigation`,"data-platform":C1.getPlatform(),"data-rail":r?a?`labels`:`icons`:void 0,"data-rail-side":r?i:void 0,children:(0,J.jsx)(e9,{ref:C,children:y.map(t=>{let r=e===t.id,i=t.label.length>10,{level:a,weight:o}=x(t),s=o?o===1?a===`high`?`Important action available`:`Action available`:a===`high`?`Multiple actions, including an important action`:`Multiple actions available`:``,c=[b(t)&&`Activate again to switch views`,s].filter(Boolean).join(`. `);return(0,J.jsxs)(t9,{"data-nav-id":t.id,ref:r?S:void 0,"aria-current":r?`page`:void 0,"aria-label":t.ariaLabel,"aria-description":c||void 0,$active:r,$longLabel:i,onClick:()=>{r&&!b(t)&&J1(),n(t.id)},title:t.title,type:`button`,children:[a&&(0,J.jsx)(d5,{"data-attention-level":a,"data-attention-weight":o,$dark:_||g===`dark`,$emphasis:a,$weight:o,"aria-label":a===`high`?`important action available`:`action available`}),(0,J.jsx)(n9,{$active:r,"aria-hidden":`true`,children:t.icon}),(0,J.jsx)(r9,{$long:i,children:t.label})]},t.id)})})})},u9=`var(--app-main-nav-height, calc(${Z7} + env(safe-area-inset-bottom)))`,d9=K.div`
  align-items: center;
  background: transparent;
  color: ${({theme:e})=>e.color.text};
  display: grid;
  grid-template-columns: minmax(0, 1fr) ${({$gap:e})=>e}px minmax(0, 1fr);
  height: ${({$height:e})=>e}px;
  inset: 0 0 auto;
  pointer-events: none;
  position: fixed;
  z-index: 925;
`,f9=K.div`
  color: ${({$points:e,theme:t})=>e?t.color.warn:t.color.text};
  font: 700 0.75rem/1.15 ${({theme:e})=>e.font.mono};
  grid-column: ${({$right:e})=>e?3:1};
  min-width: 0;
  padding-inline: 2px;
  text-align: center;
  /* Keep scrolled content behind the HUD, but outline the glyphs for contrast. */
  text-shadow: 0 0 2px ${({theme:e})=>e.color.page}, 0 0 4px ${({theme:e})=>e.color.page};

  .compact {
    display: none;
  }

  /* A 320px screen with a 215px notch has roughly 50px per shoulder. Preserve the unit
     and the order of magnitude there, with extra precision in the accessible label. */
  @media (max-width: ${({$gap:e})=>e+176}px) {
    .full { display: none; }
    .compact { display: block; }
    font-size: 0.6875rem;
  }
`,p9=e=>{let t=e.eons?.balance??0,n=(e.era?.count??0)>=1||t>0,r=e.purge?.points??0,i=n||(e.purge?.count??0)>=1||r>0,a={id:`pp`,label:`Purge Points`,unit:`PP`,amount:r};return n?[a,{id:`kernels`,label:`Kernels`,unit:`⏻`,amount:t}]:[{id:`bytes`,label:`Factory Bytes`,unit:`B`,amount:Math.floor((e.resources?.base??0)/8)},...i?[a]:[]]};function m9({state:e,shoulders:t}){return t?(0,J.jsx)(d9,{"aria-label":`Currency balances`,role:`group`,$gap:t.gap,$height:t.height,children:p9(e).map(({id:e,label:n,unit:r,amount:i},a)=>{let o=X(i),s=o.replace(/\.\d+e/,`e`);return(0,J.jsxs)(f9,{"aria-label":`${n}: ${o}`,role:`group`,$right:a===1,$points:e===`pp`,$gap:t.gap,children:[(0,J.jsxs)(`span`,{"aria-hidden":`true`,className:`full`,children:[o,` `,r]}),(0,J.jsxs)(`span`,{"aria-hidden":`true`,className:`compact`,children:[s,(0,J.jsx)(`br`,{}),r]})]},e)})}):null}var h9=({native:e,insetTop:t,width:n=0,height:r=1,screenShortSide:i=0})=>!e||!(t>=20)||i>500||n>=r?null:{height:t,gap:t>=51?140:215},g9=e=>{if(!e?.body)return null;let t=e.createElement(`div`);return t.setAttribute(`aria-hidden`,`true`),t.style.cssText=`position:fixed;top:0;left:0;width:0;visibility:hidden;pointer-events:none;height:env(safe-area-inset-top, 0px)`,e.body.appendChild(t),t},_9=e=>{let t=e?.getBoundingClientRect().height;return Number.isFinite(t)?t:0},v9=(e=globalThis.document)=>{let t=g9(e),n=_9(t);return t?.remove(),n},y9=(e,t)=>h9({native:e,insetTop:e?t():0,width:window.innerWidth,height:window.innerHeight,screenShortSide:Math.min(window.screen?.width??0,window.screen?.height??0)}),b9=({native:e=C1.isNativePlatform(),measure:t=v9}={})=>{let[n,r]=(0,W.useState)(()=>y9(e,t));return(0,W.useEffect)(()=>{if(!e)return;let n=t===v9?g9(document):null,i=n?()=>_9(n):t,a=()=>{let t=y9(e,i);r(e=>e?.height===t?.height&&e?.gap===t?.gap?e:t)},o=0,s=()=>{a(),cancelAnimationFrame(o),o=requestAnimationFrame(a)},c=n&&typeof ResizeObserver<`u`?new ResizeObserver(a):null;return c?.observe(n),a(),window.addEventListener(`resize`,s),window.addEventListener(`orientationchange`,s),document.addEventListener(`visibilitychange`,s),()=>{c?.disconnect(),n?.remove(),document.removeEventListener(`visibilitychange`,s),cancelAnimationFrame(o),window.removeEventListener(`resize`,s),window.removeEventListener(`orientationchange`,s)}},[e,t]),n},x9=e=>{for(let t=e.parentElement;t&&t!==document.body;t=t.parentElement){let{overflowY:e}=getComputedStyle(t);if((e===`auto`||e===`scroll`)&&t.scrollHeight>t.clientHeight)return t}return null},S9=(e,t,n=0)=>{let r=x9(e),i=r?r.getBoundingClientRect().top:0,a=r?r.scrollTop:window.scrollY,o=e.getBoundingClientRect().bottom+1,s=t?t.getBoundingClientRect().top-n:o,c=Math.max(0,Math.ceil(a+Math.max(o,s)-i));(r??window).scrollTo({top:c,behavior:`instant`})},C9=e=>{e&&(x9(e)??window).scrollTo({top:0,behavior:`instant`})},w9=[{id:`foundry`,label:`Data`,ariaLabel:`open data`,icon:`🔥`,pages:[{id:`foundry`,label:`Foundry`,title:`Byte Foundry`,icon:`🔥`},{id:`boosters`,label:`Power`,icon:`⚡`}]},{id:`game`,label:`Systems`,ariaLabel:`open systems`,icon:`🏭`,pages:[{id:`game`,label:`Factory`,title:`Byte Factory`,icon:`🏭`},{id:`compute`,label:`Compute`,icon:`🖥️`},{id:`hyperscale`,label:`Hyperscale`,icon:`☁`},{id:`perks`,label:`Upgrades`,title:`Firmware Upgrades`,icon:`🔧`}]},{id:`arena`,label:`Arena`,initialPage:`arena`,ariaLabel:`open arena`,icon:`🏟️`,pages:[{id:`challenges`,label:`Challenges`,title:`Factory Challenges`,icon:`🏁`},{id:`arena`,label:`Sprints`,icon:`🏆`},{id:`minute`,label:`Min It`,title:`Min It`,icon:`⏱`}]},{id:`progress`,label:`Progress`,ariaLabel:`open progress`,icon:`🏅`,pages:[{id:`achievements`,label:`Achievements`,icon:`⭐`},{id:`milestones`,label:`Milestones`,icon:`🚩`},{id:`stats`,label:`Stats`,title:`Game Statistics`,icon:`📊`},{id:`darkweb`,label:`Dark web`,icon:`🧅`}]},{id:`settings`,label:`Tools`,ariaLabel:`open tools`,icon:`⚙️`,pages:[{id:`settings`,label:`Settings`,icon:`⚙️`},{id:`info`,label:`Manual`,icon:`📖`},{id:`dev`,label:`Dev Mode`,icon:`🧪`}]}],[T9,E9,D9,O9,k9]=w9,A9=[{...E9,initialPage:`foundry`,pages:[T9.pages[0],...E9.pages.filter(e=>e.id!==`perks`)]},{id:`perks`,label:`Firmware`,ariaLabel:`open firmware`,icon:`🔧`,pages:[E9.pages.find(e=>e.id===`perks`)]},D9,O9,k9],j9=(e,t=w9)=>t.find(t=>t.pages.some(t=>t.id===e)),M9=(e,t=w9)=>t.map(t=>({...t,pages:t.pages.filter(t=>e.has(t.id))})).filter(e=>e.pages.length>0),N9=(e,t,n)=>{let r=e.pages.findIndex(e=>e.id===t);return r===-1?e.pages.find(e=>e.id===n)?.id??e.pages.find(t=>t.id===e.initialPage)?.id??e.pages[0]?.id:e.pages[(r+1)%e.pages.length]?.id},P9=K.div`
  display: flow-root;
  min-width: 0;
  position: relative;

  &[data-sliding] {
    clip-path: inset(0);
  }
`,F9=K.div`
  display: flow-root;
  min-width: 0;
`,I9=K.div`
  background: ${e=>e.$darkWeb?V5:e.theme.color.page};
  inset: 0;
  overflow: hidden;
  pointer-events: none;
  position: absolute;
  visibility: hidden;

  [data-sliding] > & {
    visibility: visible;
  }
`,L9=K.span`
  display: block;
  left: 0;
  pointer-events: none;
  position: absolute;
  text-align: center;
  top: 0;
  z-index: 1;

  &[hidden] { display: none; }
`,R9=K(L9)`
  border-radius: 50%;
`,z9=({swipe:e,renderPreview:t,children:n})=>{let[r]=(0,W.useState)(()=>typeof document>`u`?null:document.createElement(`div`)),i=(0,W.useEffectEvent)(()=>e.previewReady?.());return(0,W.useLayoutEffect)(()=>{let t=e.incoming.current;if(!r||!t||!e.preview)return;let n=()=>{let e=r.firstElementChild;if(!e?.querySelector(`[data-swipe-preview-ready]`))return!1;let n=e.cloneNode(!0);return n.style.removeProperty(`display`),n.querySelectorAll(`[id]`).forEach(e=>e.removeAttribute(`id`)),n.querySelectorAll(`dialog, [role="dialog"], [role="alertdialog"]`).forEach(e=>e.remove()),n.querySelectorAll(`[autofocus]`).forEach(e=>e.removeAttribute(`autofocus`)),t.replaceChildren(n),i(),!0},a=new MutationObserver(()=>{n()&&a.disconnect()});return n()||a.observe(r,{subtree:!0,childList:!0}),()=>{a.disconnect(),t.replaceChildren()}},[r,e.preview,e.incoming]),(0,J.jsxs)(P9,{ref:e.stage,"data-swipe-stage":``,children:[(0,J.jsx)(F9,{ref:e.outgoing,children:n}),(0,J.jsx)(I9,{$darkWeb:e.preview===`darkweb`,ref:e.incoming,"aria-hidden":`true`,inert:!0,"data-swipe-preview":``}),(0,J.jsx)(L9,{ref:e.flyingIcon,"aria-hidden":`true`,"data-swipe-icon-flight":``,hidden:!0}),(0,J.jsx)(R9,{ref:e.flyingAttention,"aria-hidden":`true`,"data-swipe-attention-flight":``,hidden:!0}),e.preview&&r&&(0,L1.createPortal)((0,J.jsx)(W.Activity,{mode:`hidden`,children:(0,J.jsx)(F9,{children:t(e.preview)},e.preview)}),r)]})},B9=K.div`
  align-items: center;
  background: ${e=>e.theme.color.surfaceRaised};
  border: 1px solid ${e=>e.theme.color.border};
  border-radius: 999px;
  bottom: ${e=>e.$inset};
  display: flex;
  gap: 5px;
  opacity: 0;
  padding: 5px 8px;
  pointer-events: none;
  position: fixed;
  transform: translateX(-50%);
  transition: opacity 160ms ease-out;
  width: max-content;
  z-index: 39;

  &[data-visible] {
    opacity: 1;
  }

  @media (prefers-reduced-motion: reduce) {
    transition: none;
  }
`,V9=K.span`
  background: ${e=>e.$current?e.theme.color.text:e.theme.color.textMuted};
  border-radius: 50%;
  height: 5px;
  opacity: ${e=>e.$current?1:.5};
  width: 5px;
`,H9=({swipe:e,inset:t})=>e.enabled&&(0,J.jsx)(B9,{ref:e.indicator,"aria-hidden":`true`,"data-page-indicator":``,$inset:t,children:e.views.map(t=>(0,J.jsx)(V9,{$current:t.id===e.active,"data-current":t.id===e.active?``:void 0},t.id))}),U9=(e,t,n)=>e+(t-e)*n,W9=({stage:e,outgoing:t,incoming:n,element:r,attentionElement:i,x:a,width:o,direction:s})=>{let c=s>0?`next`:`previous`,l=t.querySelector(`[data-page-neighbor="${c}"]`),u=l?.querySelector(`[data-page-neighbor-icon]`),d=n.querySelector(`[data-page-title-icon]`);if(!u||!d||u.textContent!==d.textContent||!r)return null;let f=e.getBoundingClientRect(),p=u.getBoundingClientRect(),m=d.getBoundingClientRect(),h=window.visualViewport,g=h?.offsetTop??0,_=g+(h?.height??window.innerHeight);if(!p.width||!m.width||p.bottom<=g||p.top>=_||m.bottom<=g||m.top>=_)return null;let v=getComputedStyle(u),y=getComputedStyle(d),b={x:p.left-f.left+p.width/2-a,y:p.top-f.top+p.height/2},x={x:m.left-f.left+m.width/2-a-o*s,y:m.top-f.top+m.height/2},S=-a*s/o,C=parseFloat(y.fontSize)/parseFloat(v.fontSize);if(!Number.isFinite(C)||C<=0)return null;let w=Number(v.opacity),T=Number(y.opacity),E=e=>{let t=-e*s/o;return t>=S?S===1?1:(t-S)/(1-S):0},D=e=>{let t=E(e),n=-e*s/o>=S?U9(b.x+a,x.x,t):b.x+e,r=U9(b.y,x.y,t);return{transform:`translate3d(${n-p.width/2}px, ${r-p.height/2}px, 0) scale(${U9(1,C,t)})`,opacity:U9(w,T,t)}},O=G9({source:l.querySelector(`[data-nav-attention]`),target:d.closest(`[data-page-title-glyph]`)?.querySelector(`[data-nav-attention]`),element:i,room:f,x:a,width:o,direction:s,progressAt:E});return r.textContent=u.textContent,Object.assign(r.style,{fontFamily:v.fontFamily,fontSize:v.fontSize,fontWeight:v.fontWeight,lineHeight:v.lineHeight,color:v.color,width:`${p.width}px`,height:`${p.height}px`,...D(a)}),r.hidden=!1,u.setAttribute(`data-swipe-icon-hidden`,``),d.setAttribute(`data-swipe-icon-hidden`,``),{track:e=>{Object.assign(r.style,D(e)),O?.track(e)},settle:(e,t,n)=>[r.animate([D(e),D(t)],n),...O?[O.settle(e,t,n)]:[]],clear:()=>{O?.clear(),r.hidden=!0,r.textContent=``,r.removeAttribute(`style`),u.removeAttribute(`data-swipe-icon-hidden`),d.removeAttribute(`data-swipe-icon-hidden`)}}};function G9({source:e,target:t,element:n,room:r,x:i,width:a,direction:o,progressAt:s}){if(!e||!t||!n)return null;let c=e.getBoundingClientRect(),l=t.getBoundingClientRect();if(!c.width||!l.width)return null;let u=getComputedStyle(e),d=getComputedStyle(t),f=c.left-r.left+c.width/2,p=c.top-r.top+c.height/2,m=l.left-r.left+l.width/2-i-a*o,h=l.top-r.top+l.height/2,g=u.backgroundColor,_=d.backgroundColor,v=u.boxShadow,y=d.boxShadow,b=Number(u.opacity),x=Number(d.opacity),S=e=>{let t=s(e),n=-e*o/a<-i*o/a?f+e-i:U9(f,m,t),r=U9(p,h,t);return{transform:`translate3d(${n-c.width/2}px, ${r-c.height/2}px, 0) scale(${U9(1,l.width/c.width,t)})`,backgroundColor:t<=0?g:t>=1?_:`color-mix(in srgb, ${g} ${100*(1-t)}%, ${_})`,boxShadow:t<.5?v:y,opacity:U9(b,x,t)}};return Object.assign(n.style,{width:`${c.width}px`,height:`${c.height}px`,...S(i)}),n.hidden=!1,e.setAttribute(`data-swipe-attention-hidden`,``),t.setAttribute(`data-swipe-attention-hidden`,``),{track:e=>Object.assign(n.style,S(e)),settle:(e,t,r)=>n.animate([S(e),S(t)],r),clear:()=>{n.hidden=!0,n.removeAttribute(`style`),e.removeAttribute(`data-swipe-attention-hidden`),t.removeAttribute(`data-swipe-attention-hidden`)}}}var K9=1e3,q9=1450,J9,Y9,X9=e=>{clearTimeout(e?.webTimer),clearTimeout(e?.nativeTimer)},Z9=e=>{if(!J9||e&&e!==J9.owner)return;let t=J9;J9=null,Y9?.disconnect(),X9(t),t.element.removeAttribute(`data-visible`),t.native&&X7.hidePageIndicator().catch(()=>{})},Q9=(e,t,n,{pageCount:r,pageIndex:i,tracking:a,rail:o,dark:s})=>{if(!t||r<2||document.querySelector(`dialog[open], [aria-modal="true"], [data-nav-overlay]`))return;J9?.owner!==e&&Z9(),X9(J9);let{left:c,width:l}=n.getBoundingClientRect(),u=c+l/2;t.style.left=`${u}px`;let d=C1.getPlatform()===`ios`&&C1.isPluginAvailable(`NativeAppNav`),f={owner:e,element:t,native:d};J9=f;let p=performance.now(),m=()=>{if(J9!==f)return;f.native=!1,clearTimeout(f.nativeTimer);let n=K9-(performance.now()-p);(a||n>0)&&t.setAttribute(`data-visible`,``),a||(f.webTimer=setTimeout(()=>Z9(e),Math.max(0,n)))};d?(X7.showPageIndicator({pageCount:r,pageIndex:i,tracking:a,centerX:u,dark:s,...o||n.closest(`[data-pane]`)?{bottomInset:12}:{}}).then(()=>{J9===f&&t.removeAttribute(`data-visible`)},m),a||(f.nativeTimer=setTimeout(()=>{f.native=!1,Z9(e)},q9))):m(),Y9?.disconnect(),Y9=new MutationObserver(t=>{t.some(e=>e.type===`attributes`||[...e.addedNodes].some(e=>e instanceof Element&&(e.matches(`dialog[open], [aria-modal="true"], [data-nav-overlay]`)||e.querySelector(`dialog[open], [aria-modal="true"], [data-nav-overlay]`))))&&document.querySelector(`dialog[open], [aria-modal="true"], [data-nav-overlay]`)&&Z9(e)}),Y9.observe(document.body,{childList:!0,subtree:!0,attributeFilter:[`open`,`aria-modal`,`data-nav-overlay`]})},$9=`[data-swipe-views]`,eS=`[data-view-scrollport]`,tS=`a,button,input,select,textarea,label,summary,[contenteditable]:not([contenteditable="false"]),[draggable="true"],[role="button"],[role="link"],[role="slider"],[role="switch"],[role="separator"],[role="tablist"],[role="dialog"],[role="alertdialog"],dialog,[data-no-view-swipe]`,nS=12,rS=52,iS=1.4,aS=700,oS=24,sS=180,cS=()=>window.matchMedia?.(`(prefers-reduced-motion: reduce)`).matches,lS=e=>`translate3d(${e}px, 0, 0)`,uS=(e,t,n)=>{let r=e?.findIndex(e=>e.id===t)??-1;return r===-1?void 0:e[r+n]},dS=(e,t)=>{for(let n=e;n&&n!==t;n=n.parentElement){if(n.scrollWidth-n.clientWidth<2)continue;let e=window.getComputedStyle(n).overflowX;if(e===`auto`||e===`scroll`||e===`overlay`)return!0}return!1},fS=(e,t,n,{blocked:r,inner:i,rail:a,dark:o}={})=>{let s=(0,W.useRef)(null),c=(0,W.useRef)(null),l=(0,W.useRef)(null),u=(0,W.useRef)(null),d=(0,W.useRef)(null),f=(0,W.useRef)(null),p=(0,W.useRef)(null),m=(0,W.useRef)(null),h=(0,W.useRef)(null),[g,_]=(0,W.useState)(null),[v,y]=(0,W.useState)(null),b=(0,W.useRef)(null),x=!!(n&&e?.length>1&&e.some(e=>e.id===t)),S=x&&!r,C=(0,W.useEffectEvent)(()=>({views:e,active:t})),w=n=>{let r=s.current;r&&S&&Q9(s,d.current,r,{pageCount:e.length,pageIndex:e.findIndex(e=>e.id===t),tracking:n,rail:a,dark:o})},T=(0,W.useEffectEvent)(w),E=()=>{let e=b.current;b.current=null,e?.stopWaiting?.(),e?.animations?.forEach(e=>e.cancel()),e?.iconFlight?.clear(),c.current?.removeAttribute(`data-sliding`),l.current?.style.removeProperty(`transform`),u.current?.style.removeProperty(`transform`),u.current?.style.removeProperty(`top`),_(null)},D=(0,W.useEffectEvent)(E),O=(0,W.useEffectEvent)(()=>{v&&v.id!==t&&y(null)}),k=S?e.map(e=>e.id).join(`|`):``;(0,W.useLayoutEffect)(()=>{if(D(),O(),!S){Z9(s);return}if(h.current===t){let e=s.current?.closest(eS),t=i?Math.max(0,(c.current?.getBoundingClientRect().top??0)-(e?.getBoundingClientRect().top??0)+(e?.scrollTop??window.scrollY)):0;(e?.scrollTop??window.scrollY)>t&&(e??window).scrollTo({top:t,behavior:`instant`})}h.current=null;let e=m.current,n=e===null;m.current={active:t,viewOrder:k},e?.active===t&&e.viewOrder===k||n&&i&&s.current?.parentElement?.closest($9)||T(!1)},[t,S,k,i]),(0,W.useLayoutEffect)(()=>()=>{b.current?.stopWaiting?.(),b.current?.animations?.forEach(e=>e.cancel()),b.current?.iconFlight?.clear(),b.current=null,Z9(s)},[]);let A=(e,t)=>{let n=c.current,r=n?.getBoundingClientRect().width;if(!r||!u.current||cS()||typeof l.current?.animate!=`function`)return null;let i=s.current?.closest(eS)?.getBoundingClientRect().top??0,a={next:e,width:r,x:0,direction:t};return b.current=a,u.current.style.top=`${Math.max(0,i-n.getBoundingClientRect().top)}px`,u.current.style.transform=lS(r*t),n.setAttribute(`data-sliding`,``),_(e),a},j=()=>{let e=b.current;!e||e.animations||e.iconFlight||(e.iconFlight=W9({stage:c.current,outgoing:l.current,incoming:u.current,element:f.current,attentionElement:p.current,x:e.x,width:e.width,direction:e.direction}))};function M(e,t,r=null){let i=b.current,a=()=>{e?(0,L1.flushSync)(()=>{h.current=t,y(r&&document.activeElement===r?{id:t,source:r}:null),E(),n(t)}):(E(),w(!1))};if(!i||cS()||!u.current?.firstElementChild){a();return}let{width:o,x:c,direction:d}=i,f=e?-o*d:0;if(c===f){a();return}let p={duration:Math.min(190,105+85*Math.abs(f-c)/o),easing:`cubic-bezier(.22,.75,.28,1)`,fill:`forwards`};i.animations=[l.current.animate([{transform:lS(c)},{transform:lS(f)}],p),u.current.animate([{transform:lS(c+o*d)},{transform:lS(f+o*d)}],p)],i.iconFlight&&i.animations.push(...i.iconFlight.settle(c,f,p)),i.animations[0].finished.then(()=>{b.current===i&&(document.querySelector(`dialog[open], [aria-modal="true"], [data-nav-overlay]`)?(E(),Z9(s)):a())}).catch(()=>{})}let ee=(0,W.useEffectEvent)(A),N=(0,W.useEffectEvent)((e,t)=>M(e,t));return(0,W.useEffect)(()=>{let e=s.current;if(!S||!e)return;let t=null;function n(n){if(t&&a(),t=null,b.current||n.touches.length!==1||n.defaultPrevented||document.querySelector(`dialog[open], [aria-modal="true"], [data-nav-overlay]`))return;let r=n.target;if(!(r instanceof Element)||r.closest($9)!==e||r.closest(tS)||dS(r,e))return;let i=n.touches[0],o=window.visualViewport;if((o?.scale??1)>1.01)return;let s=o?.offsetLeft??0,c=s+(o?.width??window.innerWidth);i.clientX-s<oS||c-i.clientX<oS||window.getSelection()?.isCollapsed!==!1&&(t={x:i.clientX,y:i.clientY,id:i.identifier,at:n.timeStamp,active:C().active,direction:0})}function r(e){if(!t)return;let n=e.touches[0],r=C();if(e.touches.length!==1||n.identifier!==t.id||!t.direction&&e.timeStamp-t.at>aS||r.active!==t.active||e.defaultPrevented||document.querySelector(`dialog[open], [aria-modal="true"], [data-nav-overlay]`)){a();return}let i=n.clientX-t.x,o=n.clientY-t.y;if(!t.direction){if(Math.max(Math.abs(i),Math.abs(o))<nS)return;if(Math.abs(i)<Math.abs(o)*iS){t=null;return}let e=i<0?1:-1,n=uS(r.views,r.active,e)?.id;if(!n){t=null;return}t.direction=e,ee(n,e),T(!0)}if(b.current){let{width:e,direction:t}=b.current,n=Math.min(e,Math.max(0,-i*t))*-t;b.current.x=n,b.current.iconFlight?.track(n),l.current.style.transform=lS(n),u.current.style.transform=lS(n+e*t)}e.cancelable&&e.preventDefault()}function i(e){let n=t;if(t=null,!n?.direction)return;let r=Array.from(e.changedTouches).find(e=>e.identifier===n.id),i=C();if(!r||i.active!==n.active||e.touches.length!==0||e.defaultPrevented||document.querySelector(`dialog[open], [aria-modal="true"], [data-nav-overlay]`)||window.getSelection()?.isCollapsed===!1){N(!1);return}let a=(n.x-r.clientX)*n.direction,o=Math.abs(r.clientY-n.y),s=uS(i.views,i.active,n.direction)?.id;a<rS||a<o*iS||!s?N(!1):(e.cancelable&&e.preventDefault(),N(!0,s))}function a(){t?.direction&&N(!1),t=null}function o(){t=null,D(),Z9(s)}return e.addEventListener(`touchstart`,n,{passive:!0}),e.addEventListener(`touchmove`,r,{passive:!1}),e.addEventListener(`touchend`,i,{passive:!1}),e.addEventListener(`touchcancel`,a,{passive:!0}),window.addEventListener(`resize`,o),window.addEventListener(`blur`,o),document.addEventListener(`visibilitychange`,o),()=>{window.removeEventListener(`resize`,o),window.removeEventListener(`blur`,o),document.removeEventListener(`visibilitychange`,o),e.removeEventListener(`touchstart`,n),e.removeEventListener(`touchmove`,r),e.removeEventListener(`touchend`,i),e.removeEventListener(`touchcancel`,a)}},[S,t,k]),{ref:s,enabled:S,stage:c,outgoing:l,incoming:u,preview:g,indicator:d,views:e,active:t,eligible:x,navigateAdjacent:(n,r)=>{let i=uS(e,t,n)?.id;if(!S||!i||b.current||document.querySelector(`dialog[open], [aria-modal="true"], [data-nav-overlay]`))return;let a=A(i,n);if(!a){M(!0,i,r);return}w(!0);let o=()=>{b.current===a&&(a.stopWaiting(),document.querySelector(`dialog[open], [aria-modal="true"], [data-nav-overlay]`)?(E(),Z9(s)):M(!0,i,r))},c=new MutationObserver(()=>{u.current?.firstElementChild&&o()});c.observe(u.current,{childList:!0});let l=setTimeout(o,sS);a.stopWaiting=()=>{c.disconnect(),clearTimeout(l)}},flyingIcon:f,flyingAttention:p,previewReady:j,keyboardLanding:v,clearKeyboardLanding:()=>y(null)}},pS={foundry:`Foundry`,boosters:`Power`,compute:`Compute`,hyperscale:`Hyperscale`,game:`Factory`,perks:`Upgrades`,challenges:`Challenges`,arena:`Sprints`,minute:`Min It`,milestones:`Milestones`,achievements:`Achievements`,darkweb:`Dark web`,stats:`Stats`,info:`Manual`,settings:`Settings`,dev:`Dev Mode`},mS={foundry:[`boosters`,`game`],boosters:[`foundry`],game:[`compute`,`boosters`,`foundry`],compute:[`perks`],perks:[`compute`,`game`],challenges:[`game`],arena:[`game`],milestones:[`achievements`],achievements:[`milestones`],darkweb:[`achievements`]},hS=(e,{available:t,gated:n,challengeActive:r})=>{let i=e=>t.has(e)&&(!n||e===`boosters`);return e===`game`&&r&&i(`challenges`)?`challenges`:mS[e]?.find(i)??null},gS=`(horizontal-viewport-segments: 2)`,_S=(e=globalThis.navigator)=>/\biPad\b/i.test(e?.userAgent??``)||(e?.maxTouchPoints??0)>1&&(/^Mac/i.test(e?.platform??``)||/\bMacintosh\b/i.test(e?.userAgent??``)),vS=new Set([`game`,`foundry`,`settings`,`info`,`arena`,`compute`,`hyperscale`,`achievements`,`perks`,`dev`]),yS=(e,t)=>t&&vS.has(e),bS=`tens_nav_side`,xS=[`left`,`right`],SS=()=>{try{return window.localStorage.getItem(bS)===`right`?`right`:`left`}catch{return`left`}},CS=e=>{if(xS.includes(e))try{window.localStorage.setItem(bS,e)}catch{}},wS=(e,t)=>`calc(${e?`5rem`:`56px`} + ${t?`max(env(safe-area-inset-left, 0px), env(safe-area-inset-right, 0px))`:`env(safe-area-inset-left, 0px)`})`,TS=K.div`
  ${e=>(e.$rail||e.$centerPrimary||e.$swipe||e.$foldSingle)&&G`
    display: flex;
    flex-direction: column;
    min-height: 100dvh;
  `}
  ${e=>e.$foldSingle&&G`
    display: flex;
    flex-direction: column;
    height: 100dvh;
  `}
  ${e=>e.$rail&&G`
    --app-rail-edge: ${e.$railInset};
    --pane-left: ${e.$mirrored||e.$railSide===`left`?`var(--app-rail-edge)`:`env(safe-area-inset-left, 0px)`};
    --pane-right: ${e.$mirrored||e.$railSide===`right`?`var(--app-rail-edge)`:`env(safe-area-inset-right, 0px)`};
    height: 100dvh;
    padding-left: var(--pane-left);
    padding-right: var(--pane-right);

  `}
`,ES=K.div`
  position: fixed;
  top: 0;
  bottom: 0;
  ${e=>e.$right?`right: 0;`:`left: 0;`}
  width: var(--app-rail-edge);
  pointer-events: none;
  ${e=>Q7(e.$right)}
`,DS=K.div`
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  ${e=>e.$fold&&G`
    /* Physical viewport segments, not the center of the content minus the rail. */
    --fold-left: env(viewport-segment-right 0 0, 50vw);
    --fold-right: env(viewport-segment-left 1 0, 50vw);
    grid-template-columns: minmax(0, calc(var(--fold-left) - var(--pane-left)))
      max(0px, calc(var(--fold-right) - var(--fold-left))) minmax(0, 1fr);
    > [data-pane="side"] { grid-column: 3; grid-row: 1; }
  `}
  ${e=>(e.$rail||e.$centerPrimary||e.$swipe||e.$foldSingle)&&G`
    flex: 1;
    min-height: 0;
  `}
`,OS=K.section`
  ${e=>e.$darkWeb&&G`
    background: ${V5};
    min-height: ${e.$rail?`0`:`100dvh`};
  `}
  ${e=>e.$ordinaryCompanion&&G`
    background: ${e.theme.color.page};
  `}
  min-width: 0;
  --tens-page-indicator-bottom: ${e=>e.$rail?`calc(12px + env(safe-area-inset-bottom))`:`calc(${u9} + 8px)`};
  padding-bottom: ${e=>e.$rail?`0`:u9};
  ${e=>(e.$rail||e.$foldSingle)&&G`
    overflow: auto;
    overscroll-behavior: contain;
    scrollbar-width: thin;
  `}

  ${e=>e.$swipe&&!e.$center&&G`
    display: flex;
    flex-direction: column;

    > [data-swipe-stage] { flex: 1 0 auto; }
  `}

  ${e=>e.$center&&G`
    display: grid;
    align-content: safe center;
  `}

  ${e=>e.$factoryFlipped&&G`
    height: ${e.$rail?`100%`:`calc(100dvh - var(--app-main-nav-height, calc(4.25rem + env(safe-area-inset-bottom))))`};
    overflow: auto;
    overscroll-behavior: contain;
    transform: rotate(180deg);
  `}

  /* Keep viewport-fixed game dialogs global. Use container queries for page density only. */
  container: game-pane / inline-size;

`,kS=({rail:e,foldSingle:t,railSide:n=`left`,railInset:r,mirrored:i,primary:a,centerPrimary:o,secondary:s,renderPage:c,factoryFlipped:l,navigation:u,banner:d,navClearance:f,swipeViews:p,onSwipeView:m,swipeBlocked:h,attention:g={}})=>{let _=_n(),v=fS(p,a,m,{blocked:h,rail:e,dark:a===`darkweb`||_.mode===`dark`}),{ref:y,enabled:b}=v,x=(0,W.useRef)(0),S=e||t,C=(0,W.useRef)(S);(0,W.useLayoutEffect)(()=>{let e=y.current;C.current!==S&&(S?e.scrollTop=x.current:window.scrollTo(0,x.current),C.current=S);let t=S?e:window,n=()=>{x.current=S?e.scrollTop:window.scrollY};return t.addEventListener(`scroll`,n,{passive:!0}),()=>t.removeEventListener(`scroll`,n)},[S]);let w=!!s,T=w?{"--pane-right":`calc(100vw - var(--fold-left))`}:void 0,E=w?{"--pane-left":`var(--fold-right)`}:void 0,D=(e,t=!1)=>{let n=p?.findIndex(t=>t.id===e)??-1,r=g[e],i=b&&!w&&n>=0?{currentAttention:r,previousAttention:i5(g,p.slice(0,n).map(e=>e.id)),nextAttention:i5(g,p.slice(n+1).map(e=>e.id)),previous:uS(p,e,-1),next:uS(p,e,1),onNavigate:t?void 0:v.navigateAdjacent,focusSource:!t&&v.keyboardLanding?.id===e?v.keyboardLanding.source:null,clearFocus:v.clearKeyboardLanding}:r?.level?{currentAttention:r}:null;return(0,J.jsx)(E5.Provider,{value:i,children:c(e,!0,t)})};return(0,J.jsxs)(TS,{$rail:e,$foldSingle:t,$railSide:n,$railInset:r,$mirrored:i,$centerPrimary:o,$swipe:v.eligible,style:!e&&f?{"--app-main-nav-height":f}:void 0,children:[d,(0,J.jsxs)(DS,{$rail:e,$foldSingle:t,$centerPrimary:o,$swipe:v.eligible,$fold:w,children:[(0,J.jsxs)(OS,{"data-factory-inverted":l&&a===`game`?``:void 0,$factoryFlipped:l&&a===`game`,ref:y,$foldSingle:t,"data-swipe-views":b?!0:void 0,$darkWeb:a===`darkweb`,$rail:e,$swipe:v.eligible,$center:o,"aria-label":e?`Primary: ${pS[a]}`:void 0,"data-pane":e?`primary`:void 0,"data-view-scrollport":S?``:void 0,style:T,children:[(0,J.jsx)(z9,{swipe:v,renderPreview:e=>D(e,!0),children:D(a)}),(0,J.jsx)(H9,{swipe:v,inset:`var(--tens-page-indicator-bottom)`})]}),w&&(0,J.jsx)(OS,{"data-factory-inverted":l&&s===`game`?``:void 0,$factoryFlipped:l&&s===`game`,$rail:!0,$darkWeb:s===`darkweb`,$ordinaryCompanion:a===`darkweb`&&s!==`darkweb`,"aria-label":`Side: ${pS[s]}`,"data-pane":`side`,"data-view-scrollport":!0,style:E,children:c(s,!1)})]}),e&&i&&(0,J.jsx)(ES,{"aria-hidden":`true`,$right:n===`left`,theme:a===`darkweb`?H5(_):_}),u]})};function AS({strictDisplay:e,displayUpsideDown:t,deviceUpsideDown:n}){return t||!e&&n}function jS({screen:e,orientation:t}=window){let n=e?.orientation?.type;return n?n===`portrait-secondary`:Math.abs(t)===180}function MS({beta:e,gamma:t}){return!Number.isFinite(e)||!Number.isFinite(t)?null:Math.sin(e*Math.PI/180)<=-Math.sqrt(3)/2}function NS({userAgent:e=``,platform:t=``,maxTouchPoints:n=0}){return/iPad/i.test(e)||t===`MacIntel`&&n>1}var PS=C1.getPlatform()===`ios`?w1(`FactoryOrientation`):null;function FS({visible:e,epoch:t,earned:n,onEarn:r}){let[i,a]=(0,W.useState)(!1),[o,s]=(0,W.useState)(null),c=(0,W.useRef)(null),l=(0,W.useRef)(!1),u=(0,W.useRef)({earned:n,onEarn:r});return(0,W.useLayoutEffect)(()=>{u.current={earned:n,onEarn:r}},[n,r]),(0,W.useLayoutEffect)(()=>{if(a(!1),s(null),!e)return;let t=!1,n=!1,r=null,i=null,o=!1,d=!1,f=!1,p=!1,m=l.current||NS(navigator),h,g,_=!1,v,y=navigator.maxTouchPoints>0&&/Android|iPhone|iPod|Mobile/i.test(navigator.userAgent),b=()=>document.visibilityState!==`hidden`,x=()=>{r=null,i=null},S=e=>{x(),o=e,a(e),C()},C=()=>{if(n||u.current.earned||!b())return x();let e=performance.now(),t=!PS&&jS();t&&(l.current=m=!0);let a=h&&e-g<=750,s=AS(PS?{strictDisplay:h?.strictDisplay??!0,displayUpsideDown:a&&h.displayUpsideDown,deviceUpsideDown:a&&h.deviceUpsideDown}:{strictDisplay:m,displayUpsideDown:t,deviceUpsideDown:_})?`real`:o?`simulated`:null;if(!s)return x();i!==s&&(i=s,r=e),e-r>=1e4&&(n=!0,u.current.onEarn())},w=()=>{s(PS?h&&!h.strictDisplay&&!h.motionAvailable?`flip`:null:m?null:!y||f?`flip`:d?null:`check`)},T=()=>{let e=m;C(),!e&&m&&(o&&S(!1),w())},E=e=>{if(!b())return;let t=MS(e);t!==null&&(d||(d=!0,f=!1,p=!1,clearTimeout(v),y&&o&&S(!1),w()),_=t,C())};c.current=async()=>{if(!(t||!b()||(PS?!h||h.strictDisplay||h.motionAvailable:m))){if(PS||!y||f)return S(!o);if(!(d||p)){p=!0;try{let e=window.DeviceOrientationEvent,n=typeof e==`function`&&(typeof e.requestPermission!=`function`||await e.requestPermission()===`granted`);if(t||!b()){p=!1;return}if(n&&!d){v=setTimeout(()=>{p=!1,!d&&b()&&(f=!0,S(!0)),w()},1200);return}n||(f=!0,S(!0))}catch{!t&&b()&&(f=!0,S(!0))}p=!1,t||w()}}};let D=e=>{e.key===`Escape`&&o&&!e.defaultPrevented&&(e.preventDefault(),S(!1))},O=()=>{x(),g=void 0,_=!1,!b()&&o&&S(!1)},k=()=>{x(),g=void 0,_=!1,o&&S(!1)};document.addEventListener(`visibilitychange`,O),window.addEventListener(`pagehide`,k),window.addEventListener(`keydown`,D),window.addEventListener(`deviceorientation`,E),window.addEventListener(`orientationchange`,T);let A=window.screen?.orientation;A?.addEventListener?.(`change`,T);let j=!1,M=async()=>{if(!b())return x();if(!PS)return T();if(!(h&&(n||u.current.earned))){if(j)return C();j=!0;try{let e=await PS.read();if(t||!b())return;let n=performance.now();(g===void 0||n-g>750)&&x();let r=!h||e.strictDisplay!==h.strictDisplay||e.motionAvailable!==h.motionAvailable;h=e,g=n,r&&(o&&(e.strictDisplay||e.motionAvailable)&&S(!1),w()),C()}catch{x()}finally{j=!1}}};w(),M();let ee=setInterval(M,200);return()=>{t=!0,c.current=null,clearInterval(ee),clearTimeout(v),document.removeEventListener(`visibilitychange`,O),window.removeEventListener(`pagehide`,k),window.removeEventListener(`keydown`,D),window.removeEventListener(`deviceorientation`,E),window.removeEventListener(`orientationchange`,T),A?.removeEventListener?.(`change`,T),PS&&PS.stop().catch(()=>{})}},[e,t]),{flipped:e&&i,control:e?o:null,toggle:()=>c.current?.()}}var IS=`tens_daily_thought`,LS=[`I tried to tell a joke about compression. Long story short.`,`The cloud leaked. Now it’s called rain.`,`Binary jokes have two outcomes: you get them, or you don’t.`,`I asked the server for a joke. It said it was all out of requests.`,`I told the disk a secret. It promised to keep it under wraps and over writes.`,`A bit walked into a bar. It ordered a byte to eat.`,`I told my computer it needed a break. It opened another tab.`,`I bought a used keyboard. The previous owner left no space.`,`The calculator broke up with its partner. Things just didn’t add up.`,`I would make a DNS joke, but it might take a while to resolve.`,`The programmer went camping to get away from all the bugs.`,`My clock has been putting in extra hours. It’s about time.`,`The router tried stand-up. It lost the room when the connection dropped.`,`My backup has my back. It’s the only file I trust behind me.`,`My monitor and I see things differently. It has a better resolution.`,`The easiest way to talk to a computer is bit by bit.`],RS=e=>Date.UTC(e.getFullYear(),e.getMonth(),e.getDate())/864e5,zS=e=>{try{return JSON.parse(e.getItem(IS))}catch{return null}},BS=(e,t=null)=>{try{let n=zS(t??window.localStorage);return n?.day===e&&typeof n.thought==`string`?n.thought:null}catch{return null}},VS=(e,t=null)=>{try{t??=window.localStorage;let n=zS(t);if(Number.isInteger(n?.day)&&n.day>=e)return null;let r=((Number.isInteger(n?.index)&&n.index>=0?n.index:-1)+1)%LS.length,i=LS[r];return t.setItem(IS,JSON.stringify({day:e,index:r,thought:i})),i}catch{return null}},HS=({claim:e,skip:t,signal:n,native:r=!1,getLocks:i=()=>navigator.locks})=>{let a=()=>{n.aborted||(r?e():t())};if(!n.aborted){try{let t=i();if(typeof t?.request==`function`)return t.request(IS,{signal:n},()=>{n.aborted||e()}).catch(a)}catch{}a()}},US=750,WS=1e4,GS=K.aside`
  background: ${e=>e.theme.color.surfaceRaised};
  border: 1px solid ${e=>e.theme.color.borderStrong};
  border-radius: ${e=>e.theme.radius.lg};
  box-shadow: ${e=>e.theme.shadow.md};
  color: ${e=>e.theme.color.text};
  display: flex;
  gap: ${e=>e.theme.space.sm};
  inline-size: min(21rem, calc(100% - 2rem));
  /* Keep the title, first balance, and the fixed Purge meter and navigation readable. */
  inset-block-end: calc(${e=>e.$bottomClearance??`var(--app-main-nav-height, calc(4.25rem + env(safe-area-inset-bottom)))`} + ${e=>e.$reserveMeter?`3.15rem`:`0.65rem`});
  inset-inline-start: ${e=>e.$rail?`auto`:`50%`};
  inset-inline-end: ${e=>e.$rail?`calc(1rem + ${e.$rightInset??`env(safe-area-inset-right, 0px)`})`:`auto`};
  padding: ${e=>e.theme.space.md} ${e=>e.theme.space.sm} ${e=>e.theme.space.md} ${e=>e.theme.space.lg};
  pointer-events: none;
  position: fixed;
  transform: ${e=>e.$rail?`none`:`translateX(-50%)`};
  z-index: 850;
`,KS=K.div`
  flex: 1;
  min-inline-size: 0;
  padding-block: 0.15rem;
`,qS=K.p`
  color: ${e=>e.theme.color.accent};
  font-size: 0.75rem;
  font-weight: 650;
  letter-spacing: 0.04em;
  margin: 0 0 ${e=>e.theme.space.xs};
  text-transform: uppercase;
`,JS=K.p`
  font-size: 0.925rem;
  line-height: 1.35;
  margin: 0;
`,YS=K.button`
  align-self: flex-start;
  background: transparent;
  border: 0;
  border-radius: ${e=>e.theme.radius.md};
  color: ${e=>e.theme.color.textMuted};
  cursor: pointer;
  flex: none;
  font: inherit;
  min-block-size: max(44px, 2.75rem);
  min-inline-size: max(44px, 2.75rem);
  pointer-events: auto;

  &:hover { background: ${e=>e.theme.color.surfaceSunken}; }
  &:focus-visible { outline: 2px solid ${e=>e.theme.color.accent}; }
`,XS=()=>document.visibilityState===`visible`?RS(new Date):null,ZS=({eligible:e,bottomClearance:t,rail:n,rightInset:r,reserveMeter:i})=>{let[a,o]=(0,W.useState)(XS),[s,c]=(0,W.useState)(null),[l,u]=(0,W.useState)(null),[d,f]=(0,W.useState)(!1),p=e&&a!==null&&l!==a&&s===null,m=ha(p||!!s);(0,W.useEffect)(()=>{let e=()=>{o(XS()),document.visibilityState!==`visible`&&(c(null),f(!1))};return document.addEventListener(`visibilitychange`,e),window.addEventListener(`pageshow`,e),()=>{document.removeEventListener(`visibilitychange`,e),window.removeEventListener(`pageshow`,e)}},[]);let h=(0,W.useEffectEvent)(t=>{e&&XS()===t&&!ma()&&(u(t),c(VS(t)))});(0,W.useEffect)(()=>{if(!p||m)return;let e=new AbortController,t=window.setTimeout(()=>{XS()!==a||ma()||HS({claim:()=>h(a),skip:()=>u(a),signal:e.signal,native:!1})},US);return()=>{window.clearTimeout(t),e.abort()}},[p,m,a]),(0,W.useEffect)(()=>{if(!s)return;if(!e||m){c(null),f(!1);return}if(d)return;let t=window.setTimeout(()=>c(null),WS);return()=>window.clearTimeout(t)},[s,e,m,d]);let g=!!(s&&e&&!m);return(0,J.jsxs)(J.Fragment,{children:[(0,J.jsx)(ua,{"aria-live":`polite`,"aria-atomic":`true`,children:g?`Thought for the day: ${s}`:``}),g&&(0,J.jsxs)(GS,{$bottomClearance:t,$rail:n,$rightInset:r,$reserveMeter:i,"aria-label":`Thought for the day`,"data-daily-thought":!0,children:[(0,J.jsxs)(KS,{children:[(0,J.jsx)(qS,{children:`Thought for the day`}),(0,J.jsx)(JS,{children:s})]}),(0,J.jsx)(YS,{"aria-label":`Dismiss thought for the day`,onFocus:()=>f(!0),onBlur:()=>f(!1),onClick:()=>{f(!1),c(null)},type:`button`,children:`×`})]})]})},QS=`tens_thought_first_session_started`;function $S(e){let[t]=(0,W.useState)(e),[n,r]=(0,W.useState)(!1),i=(0,W.useRef)(!1);return(0,W.useEffect)(()=>{let e=()=>{let e=document.visibilityState===`visible`;if(e!==i.current&&(i.current=e,e))try{let e=window.localStorage,n=e.getItem(QS)===`1`;n||e.setItem(QS,`1`),(t||n)&&r(!0)}catch{}},n=()=>{i.current=!1};return e(),document.addEventListener(`visibilitychange`,e),window.addEventListener(`pagehide`,n),window.addEventListener(`pageshow`,e),()=>{document.removeEventListener(`visibilitychange`,e),window.removeEventListener(`pagehide`,n),window.removeEventListener(`pageshow`,e)}},[t]),n}var eC=1e4,tC=400,nC=100,rC=K.div`
  align-items: center;
  background: rgba(0, 0, 0, 0.6);
  bottom: 0;
  display: flex;
  justify-content: center;
  left: 0;
  opacity: ${e=>+!e.$fading};
  padding: calc(1.5rem + env(safe-area-inset-top)) calc(1rem + env(safe-area-inset-right))
    calc(1.5rem + env(safe-area-inset-bottom)) calc(1rem + env(safe-area-inset-left));
  position: fixed;
  right: 0;
  top: 0;
  transition: opacity ${tC}ms ease;
  z-index: 900;

  @media (prefers-reduced-motion: reduce) {
    transition: none;
  }
`,iC=K(y7).attrs({$raised:!0})`
  align-items: stretch;
  gap: ${e=>e.theme.space.md};
  max-block-size: 100%;
  max-inline-size: 24rem;
  min-block-size: 0;
  overflow-wrap: anywhere;
  overflow-y: auto;
  overscroll-behavior: contain;
  text-align: center;
  width: 100%;
`,aC=K.h2`
  color: ${e=>e.theme.color.text};
  font-family: ${e=>e.theme.font.display};
  font-size: ${e=>e.theme.type.scale.lg.size};
  line-height: ${e=>e.theme.type.scale.lg.lineHeight};
  margin: 0;
`,oC=K.dl`
  display: grid;
  gap: ${e=>e.theme.space.sm};
  grid-template-columns: repeat(2, minmax(0, 1fr));
  margin: 0;
`,sC=K.div`
  background: ${e=>e.theme.color.surfaceSunken};
  border-radius: ${e=>e.theme.radius.md};
  display: flex;
  flex-direction: column;
  gap: 0.15rem;
  padding: 0.55rem 0.5rem;

  dt {
    color: ${e=>e.theme.color.textMuted};
    font-size: ${e=>e.theme.type.scale.sm.size};
    font-weight: 600;
  }

  dd {
    color: ${e=>e.theme.color.text};
    font-family: ${e=>e.theme.font.display};
    font-size: ${e=>e.theme.type.scale.xl.size};
    font-variant-numeric: ${e=>e.theme.type.numeric};
    font-weight: 700;
    line-height: ${e=>e.theme.type.scale.xl.lineHeight};
    margin: 0;
  }
`,cC=K.div`
  display: flex;
  flex-direction: column;
  gap: 0.3rem;
`,lC=K.div`
  background: ${e=>e.theme.color.surfaceSunken};
  border-radius: 999px;
  height: 0.5rem;
  overflow: hidden;
`,uC=K.div`
  background: ${e=>e.$full?e.theme.color.good:e.theme.color.accent};
  border-radius: inherit;
  height: 100%;
  width: ${e=>e.$percent}%;
`,dC=K.p`
  color: ${e=>e.theme.color.text};
  font-size: ${e=>e.theme.type.scale.md.size};
  line-height: ${e=>e.theme.type.scale.md.lineHeight};
  margin: 0;
`,fC=K.p`
  color: ${e=>e.theme.color.textMuted};
  font-size: ${e=>e.theme.type.scale.sm.size};
  line-height: ${e=>e.theme.type.scale.sm.lineHeight};
  margin: 0;
`,pC=K.div`
  display: flex;
  flex-direction: column;
  gap: ${e=>e.theme.space.sm};
`,mC=K(aa)`
  flex-direction: column;
  font-size: 1.05em;
  gap: 0.1rem;
  padding: 0.7em 0.9em;
  width: 100%;
`,hC=K.span`
  font-size: 0.8em;
  font-weight: 500;
`,gC=K(aa)`
  width: 100%;
`,_C={busy:`A video is already loading. Try again in a moment.`,load_failed:`No video is available right now. Try again later.`,failed_to_show:`The video couldn’t play. Try again later.`,ads_unavailable:`No video is available right now. Try again later.`},vC=new Set(Object.keys(_C)),yC=Math.round(li*100),bC=e=>!!(e?.adFree||e?.removeAds),xC=({offlineProgress:e,dismissOfflineProgress:t,claimOfflineAdReward:n,capRaisable:r=!1,monetization:i=$2()})=>{let a=_n(),[o,s]=(0,W.useState)(null),[c,l]=(0,W.useState)(!1),[u,d]=(0,W.useState)(`unavailable`),[f,p]=(0,W.useState)(!1),[m,h]=(0,W.useState)(null),[g,_]=(0,W.useState)(!1),[v,y]=(0,W.useState)(100),[b,x]=(0,W.useState)(!1),[S,C]=(0,W.useState)(null),w=o!==null,T=(0,W.useRef)(null),E=(0,W.useRef)(null);S7({active:!!e,modalRef:T,initialFocusRef:E,onEscape:()=>{w||t()}});let D=e?Ql(e.elapsedRealSeconds,e.capSeconds):0,O=!!n&&!!e&&!e.rewardClaimed&&D>0,k=O&&(i.adsAvailable&&!b||c);if((0,W.useEffect)(()=>{if(!e||!i.adsAvailable||!i.adsBlockedByConsent)return;let t=!0;return i.adsBlockedByConsent().then(e=>{t&&x(e)}).catch(()=>{}),()=>{t=!1}},[e,i]),(0,W.useEffect)(()=>{if(!O)return;let e=!0,t=0,n=n=>{let r=++t;n&&l(bC(n)),bC(n)?d(`owned`):(i.getEntitlements?.().then(n=>{e&&r===t&&l(bC(n))}).catch(()=>{}),i.adsAvailable&&i.getRemoveAdsOffer&&i.getRemoveAdsOffer().then(n=>{e&&r===t&&d(n)}).catch(()=>{}))},r=i.subscribeEntitlements?.(t=>{e&&n(t)});return n(),()=>{e=!1,r?.()}},[O,i]),(0,W.useEffect)(()=>{if(!e)return;let t=Date.now();h({start:t,end:t+eC}),_(!1),y(100),p(!1),C(null)},[e]),(0,W.useEffect)(()=>{if(w||!e)return;let t=Date.now();h(e=>e&&{start:t,end:t+eC})},[w,e]),(0,W.useEffect)(()=>{if(!e||!m||g||w)return;let{start:t,end:n}=m,r=n-t,i=()=>{let e=n-Date.now();e<=0?(y(0),_(!0)):y(Math.round(e/r*100))};i();let a=setInterval(i,nC);return()=>clearInterval(a)},[e,m,g,w]),(0,W.useEffect)(()=>{if(!g||w)return;let e=setTimeout(t,tC);return()=>clearTimeout(e)},[g,w,t]),!e)return null;let{elapsedRealSeconds:A,effectiveSeconds:j,capSeconds:M,rewardClaimed:ee}=e,N=Number.isFinite(M)&&A>M,P=N?M:A,te=ee||P<=0?100:Math.min(100,Math.round(j/P*100)),ne=async()=>{let t=e;_(!1),C(null),s(`video`);try{let e=await i.showRewarded(`offline_full_speed`);e.rewarded?n(t):e.reason===`consent_unavailable`?!i.adsBlockedByConsent||await i.adsBlockedByConsent().catch(()=>!1)?x(!0):C(_C.load_failed):vC.has(e.reason)&&C(_C[e.reason]??_C.load_failed)}catch{C(_C.load_failed)}finally{s(null)}},F=async()=>{_(!1),p(!1),s(`purchase`);try{let e=await i.purchase(`removeAds`);e.ok&&e.entitlements?.removeAds?(l(!0),d(`owned`)):e.cancelled||p(!0)}catch{p(!0)}finally{s(null)}},I=e=>{e.target===e.currentTarget&&!w&&t()},L=(0,J.jsx)(ua,{role:`progressbar`,"aria-label":`Time until this notice auto-dismisses`,"aria-valuenow":v,"aria-valuemin":0,"aria-valuemax":100});return(0,J.jsx)(rC,{"data-modal-viewport":!0,"data-nav-overlay":!0,$fading:g,onClick:I,children:(0,J.jsxs)(iC,{ref:T,role:`dialog`,"aria-modal":`true`,"aria-label":`offline progress notice`,tabIndex:-1,children:[(0,J.jsx)(aC,{ref:E,tabIndex:-1,children:`💤 Resumed from sleep`}),(0,J.jsxs)(oC,{children:[(0,J.jsxs)(sC,{children:[(0,J.jsx)(`dt`,{children:`Away`}),(0,J.jsx)(`dd`,{children:eu(A)})]}),(0,J.jsxs)(sC,{children:[(0,J.jsx)(`dt`,{children:`Progress made`}),(0,J.jsx)(`dd`,{children:eu(j)})]})]}),(0,J.jsxs)(cC,{children:[(0,J.jsx)(lC,{"aria-label":`Offline progress speed`,"aria-valuemax":100,"aria-valuemin":0,"aria-valuenow":te,role:`meter`,children:(0,J.jsx)(uC,{$full:te>=100,$percent:te})}),(0,J.jsx)(dC,{children:ee?`Caught up at 100% speed with the bonus.`:`Caught up at ${te}% speed.`})]}),N&&(0,J.jsxs)(fC,{children:[`Sleep mode covers up to `,eu(M),` away.`,r?` Raise the cap in Upgrades → Prestige.`:``]}),(0,J.jsxs)(pC,{children:[k?(0,J.jsxs)(mC,{"aria-label":c?`Claim 100% speed for your time away, without a video`:`Watch a video for 100% speed on your time away`,disabled:w,onClick:ne,title:c?`Claim the bonus without a video. If you leave it, you keep ${yC}%.`:`Watch a short video for 100% speed. If you leave it, you keep ${yC}%.`,type:`button`,variant:`primary`,$progress:v,$progressColor:a.color.borderStrong,children:[o===`video`?c?`Claiming…`:`Loading video…`:c?`⚡ Claim 100% speed`:`▶ Watch a video for 100% speed`,!w&&(0,J.jsxs)(hC,{children:[`+`,eu(D),` more progress · or keep `,yC,`%`]}),L]}):(0,J.jsxs)(gC,{"aria-label":`Continue: dismiss offline progress notice`,disabled:w,variant:`neutral`,onClick:t,title:`Close this notice`,type:`button`,$progress:v,$progressColor:a.color.textFaint,children:[`Continue`,L]}),k&&u===`available`&&(0,J.jsx)(aa,{disabled:w,onClick:F,type:`button`,variant:`ghost`,children:o===`purchase`?`Opening Store…`:`Remove ads`})]}),S&&(0,J.jsx)(fC,{role:`status`,children:S}),f&&(0,J.jsx)(fC,{role:`alert`,children:`Couldn’t complete the purchase. Please try again.`})]})})},SC=K.div`
  align-items: center;
  background: rgba(0, 0, 0, 0.82);
  bottom: 0;
  display: flex;
  justify-content: center;
  left: 0;
  padding: calc(1.5rem + env(safe-area-inset-top)) calc(1rem + env(safe-area-inset-right))
    calc(1.5rem + env(safe-area-inset-bottom)) calc(1rem + env(safe-area-inset-left));
  position: fixed;
  right: 0;
  top: 0;
  z-index: 960;
`,CC=K(y7)`
  align-items: stretch;
  display: flex;
  flex-direction: column;
  gap: ${e=>e.theme.space.md};
  max-block-size: 100%;
  max-inline-size: 26rem;
  min-block-size: 0;
  overflow-wrap: anywhere;
  overflow-y: auto;
  overscroll-behavior: contain;
  text-align: center;
  width: 100%;
`,wC=K.h2`
  color: ${e=>e.theme.color.text};
  font-family: ${e=>e.theme.font.display};
  font-size: ${e=>e.theme.type.scale.lg.size};
  margin: 0;
`,TC=K.p`
  color: ${e=>e.theme.color.textMuted};
  margin: 0;
  text-align: left;
`,EC=({onDismiss:e})=>{let t=(0,W.useRef)(null),n=(0,W.useRef)(null),r=(0,W.useId)(),i=(0,W.useId)();return S7({active:!0,modalRef:t,initialFocusRef:n}),(0,J.jsx)(SC,{ref:t,"data-modal-viewport":!0,role:`dialog`,"aria-modal":`true`,"aria-labelledby":r,"aria-describedby":i,tabIndex:-1,children:(0,J.jsxs)(CC,{$raised:!0,children:[(0,J.jsx)(wC,{id:r,ref:n,tabIndex:-1,children:`Progress not compatible`}),(0,J.jsx)(TC,{id:i,children:`This progress is from an older version of TENS and can no longer be loaded. It has been cleared so you can start fresh from the Byte Foundry.`}),(0,J.jsx)(aa,{type:`button`,variant:`prestige`,"aria-label":`Start fresh`,onClick:e,children:`Start fresh`})]})})},DC=`tens_whats_new_seen`,OC=/^\d+\.\d+\.\d+$/,kC=(e=null)=>{try{let t=(e??window.localStorage).getItem(DC);return OC.test(t??``)?t:null}catch{return null}},AC=(e,t=null)=>{try{(t??window.localStorage).setItem(DC,e)}catch{}},jC=(e,t)=>e!=null&&Ny(e,t)>=0,MC=(e,{seen:t,current:n,hasPlayed:r})=>jC(t,n)||t==null&&!r?[]:e.filter(e=>Ny(e.version,n)<=0&&(t==null?e.version===n:Ny(e.version,t)>0)),NC=(e,{itemLimit:t=6,versionLimit:n=3}={})=>{let r=t,i=0,a=[];e.forEach((e,t)=>{let o=[];for(let a of e.sections){if(i+=a.items.length,t>=n||r<=0)continue;let e=a.items.slice(0,r);r-=e.length,e.length&&o.push({...a,items:e})}o.length&&a.push({...e,sections:o})});let o=a.reduce((e,t)=>e+t.sections.reduce((e,t)=>e+t.items.length,0),0);return{entries:a,more:i-o}},PC=()=>Xy(()=>import(`./_virtual_tens-changelog-r3Xz6672.js`).then(e=>e.default),[]),FC=12,IC=K.div`
  align-items: center;
  background: rgba(0, 0, 0, 0.72);
  inset: 0;
  display: flex;
  justify-content: center;
  padding: calc(1.5rem + env(safe-area-inset-top)) calc(1rem + env(safe-area-inset-right))
    calc(1.5rem + env(safe-area-inset-bottom)) calc(1rem + env(safe-area-inset-left));
  position: fixed;
  z-index: 950;
`,LC=K(y7)`
  gap: ${e=>e.theme.space.lg};
  max-block-size: 100%;
  max-inline-size: 28rem;
  min-block-size: 0;
  overflow-wrap: anywhere;
  overflow-y: auto;
  overscroll-behavior: contain;
  width: 100%;
`,RC=K.header`
  display: grid;
  flex: none;
  gap: ${e=>e.theme.space.xs};
  text-align: center;
`,zC=K.p`
  color: ${e=>e.theme.color.accent};
  font-size: ${e=>e.theme.type.scale.xs.size};
  font-weight: 650;
  letter-spacing: 0.06em;
  margin: 0;
  text-transform: uppercase;
`,BC=K.h2`
  color: ${e=>e.theme.color.text};
  font-family: ${e=>e.theme.font.display};
  font-size: ${e=>e.theme.type.scale.lg.size};
  margin: 0;
`,VC=K.div`
  display: grid;
  gap: ${e=>e.theme.space.lg};
  min-block-size: min(4.5rem, 25dvh);
  overflow-y: auto;
  overscroll-behavior: contain;

  &:focus-visible { outline: 2px solid ${e=>e.theme.color.accent}; outline-offset: -2px; }
`,HC=K.section`
  display: grid;
  gap: ${e=>e.theme.space.sm};

  & + & {
    border-top: 1px solid ${e=>e.theme.color.border};
    padding-top: ${e=>e.theme.space.lg};
  }
`,UC=K.h3`
  align-items: baseline;
  display: flex;
  font-size: ${e=>e.theme.type.scale.md.size};
  gap: ${e=>e.theme.space.sm};
  justify-content: space-between;
  margin: 0;

  small {
    color: ${e=>e.theme.color.textMuted};
    font-size: ${e=>e.theme.type.scale.sm.size};
    font-weight: 400;
  }
`,WC=K.div`
  display: grid;
  gap: ${e=>e.theme.space.xs};
`,GC=K.h4`
  color: ${e=>e.theme.color[e.$tone]??e.theme.color.textMuted};
  font-size: ${e=>e.theme.type.scale.xs.size};
  font-weight: 650;
  letter-spacing: 0.05em;
  margin: 0;
  text-transform: uppercase;
`,KC=K.ul`
  color: ${e=>e.theme.color.text};
  display: grid;
  font-size: ${e=>e.theme.type.scale.md.size};
  gap: ${e=>e.theme.space.sm};
  line-height: ${e=>e.theme.type.scale.md.lineHeight};
  margin: 0;
  padding-inline-start: 1.1rem;

  ul {
    color: ${e=>e.theme.color.textMuted};
    font-size: ${e=>e.theme.type.scale.sm.size};
    gap: ${e=>e.theme.space.xs};
    line-height: ${e=>e.theme.type.scale.sm.lineHeight};
    margin-top: ${e=>e.theme.space.xs};
  }
`,qC=K.p`
  color: ${e=>e.theme.color.textMuted};
  font-size: ${e=>e.theme.type.scale.sm.size};
  margin: 0;
  text-align: center;
`,JC=K.div`
  display: flex;
  flex: none;
  flex-wrap: wrap;
  gap: ${e=>e.theme.space.sm};

  > button {
    flex: 1 1 8rem;
    min-width: 0;
  }
`,YC={Added:`accent`,Changed:`info`,Fixed:`good`,Removed:`warn`},XC=e=>{if(!e)return null;let t=new Date(`${e}T00:00:00Z`);return Number.isNaN(t.getTime())?null:t.toLocaleDateString(void 0,{day:`numeric`,month:`short`,year:`numeric`,timeZone:`UTC`})},ZC=({entry:e,showHeading:t=!0})=>(0,J.jsxs)(HC,{"aria-label":`Version ${e.version}`,children:[t&&(0,J.jsxs)(UC,{children:[(0,J.jsxs)(`span`,{children:[`Version `,e.version]}),e.date&&(0,J.jsx)(`small`,{children:XC(e.date)})]}),e.sections.map(e=>(0,J.jsxs)(WC,{children:[(0,J.jsx)(GC,{$tone:YC[e.kind],children:e.label}),(0,J.jsx)(KC,{children:e.items.map(e=>(0,J.jsxs)(`li`,{children:[e.text,e.details?.length>0&&(0,J.jsx)(KC,{as:`ul`,children:e.details.map(e=>(0,J.jsx)(`li`,{children:e},e))})]},e.text))})]},e.kind))]}),QC=({loader:e})=>{let[t,n]=(0,W.useState)(null),[r,i]=(0,W.useState)(!1),[a,o]=(0,W.useState)(FC);return(0,W.useEffect)(()=>{let t=!0;return e().then(e=>{t&&n(e)},()=>{t&&i(!0)}),()=>{t=!1}},[e]),r?(0,J.jsx)(qC,{role:`status`,children:`Couldn’t load the changelog. Try again later.`}):t?(0,J.jsxs)(J.Fragment,{children:[t.slice(0,a).map(e=>(0,J.jsx)(ZC,{entry:e},e.version)),a<t.length&&(0,J.jsx)(aa,{type:`button`,variant:`neutral`,onClick:()=>o(e=>e+FC),children:`Show older updates`})]}):(0,J.jsx)(qC,{role:`status`,children:`Loading…`})},$C=({version:e,entries:t=[],more:n=0,initialView:r=`recent`,onClose:i,loader:a=PC})=>{let[o,s]=(0,W.useState)(r),c=(0,W.useId)(),l=(0,W.useRef)(null),u=(0,W.useRef)(null),d=(0,W.useRef)(null);S7({active:!0,modalRef:l,initialFocusRef:u,onEscape:i}),(0,W.useEffect)(()=>{u.current?.focus({preventScroll:!0}),d.current?.scrollTo?.(0,0)},[o]);let f=o===`full`,p=t.length===1;return(0,L1.createPortal)((0,J.jsx)(IC,{ref:l,role:`dialog`,tabIndex:-1,"aria-modal":`true`,"aria-labelledby":c,"data-whats-new":!0,"data-modal-viewport":!0,onClick:e=>{e.target===e.currentTarget&&i?.()},children:(0,J.jsxs)(LC,{$raised:!0,children:[(0,J.jsxs)(RC,{children:[(0,J.jsx)(zC,{children:f?`Changelog`:`What’s new`}),(0,J.jsx)(BC,{id:c,ref:u,tabIndex:-1,children:f?`Every update to Tens`:`Version ${e}`})]}),(0,J.jsxs)(VC,{ref:d,role:`region`,"aria-label":`Release notes`,tabIndex:0,children:[f?(0,J.jsx)(QC,{loader:a}):t.map(t=>(0,J.jsx)(ZC,{entry:t,showHeading:!p||t.version!==e},t.version)),!f&&n>0&&(0,J.jsxs)(qC,{children:[`And `,n,` more `,n===1?`change`:`changes`,` in the full changelog.`]})]}),(0,J.jsx)(JC,{children:f?(0,J.jsxs)(J.Fragment,{children:[r!==`full`&&(0,J.jsx)(aa,{type:`button`,variant:`neutral`,onClick:()=>s(`recent`),children:`Back`}),(0,J.jsx)(aa,{type:`button`,variant:`primary`,onClick:()=>i?.(),children:`Close`})]}):(0,J.jsxs)(J.Fragment,{children:[(0,J.jsx)(aa,{type:`button`,variant:`neutral`,onClick:()=>s(`full`),children:`See full changelog`}),(0,J.jsx)(aa,{type:`button`,variant:`primary`,onClick:()=>i?.(),children:`Got it`})]})})]})}),document.body)},ew=1200,tw=({eligible:e,hasPlayed:t,isolated:n=!1,version:r=F2,loader:i=PC})=>{let[a,o]=(0,W.useState)(()=>jC(kC(),r)),[s,c]=(0,W.useState)(null);(0,W.useEffect)(()=>{!n&&!t&&kC()==null&&(AC(r),o(!0))},[n,t,r]);let l=e&&!n&&!a&&!s,u=ha(l);return(0,W.useEffect)(()=>{if(!l||u)return;let e=!0,n=window.setTimeout(()=>{i().then(n=>{if(!e||ma())return;let i=MC(n,{seen:kC(),current:r,hasPlayed:t});i.length===0?(AC(r),o(!0)):c(NC(i))},()=>{e&&o(!0)})},ew);return()=>{e=!1,window.clearTimeout(n)}},[l,u,i,r,t]),s?(0,J.jsx)($C,{version:r,entries:s.entries,more:s.more,loader:i,onClose:()=>{AC(r),o(!0),c(null)}}):null},nw=K.section`
  display: grid;
  gap: ${e=>e.theme.space.xs};
  border-top: 1px solid ${e=>e.theme.color.border};
  color: ${e=>e.theme.color.textMuted};
  padding: 0.6rem 0.75rem;
  font-size: ${e=>e.theme.type.scale.sm.size};

  &[hidden] { display: none; }

  label { color: ${e=>e.theme.color.text}; font-weight: 600; }
  input { width: 100%; margin: 0; accent-color: ${e=>e.theme.color.accent}; }
  button {
    background-color: color-mix(in srgb, ${e=>e.theme.color.surfaceSunken} 45%, ${e=>e.theme.color.surface});
    border-width: 1px;
    border-color: color-mix(in srgb, currentColor 45%, transparent);
  }
`,rw=K.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: ${e=>e.theme.space.sm};
  font-variant-numeric: tabular-nums;
`,iw=[`ArrowLeft`,`ArrowRight`,`ArrowDown`,`ArrowUp`,`Home`,`End`,`PageDown`,`PageUp`],aw=e=>`${e}× / ${Number((1/e).toFixed(3))}×`;function ow({state:e,speed:t,maximum:n,id:r,hidden:i,label:a=`Foundry speed`,followsDataStream:o,onSave:s,onFollowDataStream:c}){let[l,u]=(0,W.useState)(null),[d,f]=(0,W.useState)(Date.now),p=rd(e,d),m=`${r}-slider`,h=`${r}-cooldown`,g=`${r}-speed-hint`,_=l??Math.round(t),v=l!=null&&l!==t,y=p>0,b=e=>{l==null&&_!==t&&u(e.currentTarget.valueAsNumber)};return(0,W.useEffect)(()=>{if(!y)return;let e=window.setInterval(()=>f(Date.now()),1e3);return()=>window.clearInterval(e)},[y]),(0,J.jsxs)(nw,{id:r,hidden:i,"aria-label":a,children:[(0,J.jsxs)(rw,{children:[(0,J.jsx)(`label`,{htmlFor:m,children:a}),(0,J.jsxs)(`span`,{children:[o?`Data Stream ·`:`Active`,` `,aw(t)]})]}),(0,J.jsx)(`input`,{id:m,type:`range`,min:1,max:n,step:1,value:_,"aria-valuetext":aw(_),"aria-describedby":y?`${g} ${h}`:g,disabled:y,onClick:b,onKeyUp:e=>{iw.includes(e.key)&&b(e)},onChange:e=>u(Number(e.target.value))}),(0,J.jsx)(`span`,{id:g,children:(l??t)===1?`Fills steadily and reaches full sooner.`:`Fills faster when empty, slower near full.`}),v&&(0,J.jsxs)(rw,{children:[(0,J.jsxs)(`span`,{children:[`Pending `,aw(l)]}),(0,J.jsx)(aa,{variant:`primary`,disabled:y,onClick:()=>s(l),children:`Apply`})]}),!v&&!y&&c&&(0,J.jsx)(rw,{children:(0,J.jsx)(aa,{onClick:c,children:`Use Data Stream speed`})}),y&&(0,J.jsxs)(`span`,{id:h,children:[`Cooldown `,eu(Math.ceil(p))]})]})}var sw={burst:`Turbo`,standard:`Balanced`,sustain:`Eco`},cw=e=>gg(e)>0,lw=e=>cw(e),uw=(e,t)=>t<gg(e),dw=(e,t)=>t<=gg(e),fw=(e,t=0)=>{let n=dg(e).filter(e=>e.queue[0]>t);if(n.length===0)return null;let r=n.map(e=>{let t=e.queue.length-1,n=e.remainingSeconds+t*Xr[e.type].durationSeconds;return`${sw[e.type]??e.type} ×${Xr[e.type].multiplier} (${eu(n)} left${t>0?`, ${t} queued`:``})`});return`Boosted ×${hg(e,t+1)} production by Compute Boosts — ${r.join(` + `)}`},pw=G`
  --boost-glow: ${e=>e.theme.color.warn};
  box-shadow: 0 0 0 1px var(--boost-glow), 0 0 10px 1px var(--boost-glow);
  animation: ${Mn`
  0%, 100% { box-shadow: 0 0 0 1px var(--boost-glow), 0 0 6px 0 var(--boost-glow); }
  50% { box-shadow: 0 0 0 1px var(--boost-glow), 0 0 14px 2px var(--boost-glow); }
`} 2s ease-in-out infinite;

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }
`,mw=K.div`
  display: flex;
  flex-direction: column;
  align-items: stretch;
  gap: 6px;
  width: 100%;
`,hw=K.div`
  align-items: center;
  column-gap: ${e=>e.theme.space.sm};
  display: grid;
  grid-template-columns: 3.4rem minmax(0, 1fr);
  width: 100%;
`,gw=K.span`
  color: ${e=>e.theme.color.textMuted};
  font-size: 0.72rem;
  font-variant-numeric: tabular-nums;
  font-weight: 600;
  overflow: hidden;
  text-align: right;
  text-overflow: ellipsis;
  white-space: nowrap;
`,_w=K.p`
  margin: 0;
  width: 100%;
  text-align: center;
  font-size: ${e=>e.theme.type.scale.xs.size};
  color: ${e=>e.theme.color.accent};
`,vw=K.div`
  display: flex;
  flex-wrap: nowrap;
  gap: 4px;
  justify-content: space-between;
  width: 100%;
`,yw=Mn`
  0%, 100% { filter: brightness(1); }
  50% { filter: brightness(1.25); }
`,bw=e=>e.$activeKind===`rebuild`?e.theme.color.warn:e.theme.color.violet,xw=Mn`
  0%, 100% { box-shadow: 0 0 0 1px var(--disk-glow), 0 0 6px 1px var(--disk-glow); }
  50% { box-shadow: 0 0 0 1px var(--disk-glow), 0 0 14px 4px var(--disk-glow); }
`,Sw=K.div.attrs(e=>({style:e.$activeKind?{background:`conic-gradient(from 0deg, color-mix(in srgb, ${bw(e)} 70%, transparent) ${Math.round((e.$progress??0)*360)}deg, ${e.theme.color.surfaceSunken} 0deg)`}:void 0}))`
  flex: 1 1 1.2rem;
  min-width: 0;
  max-width: 2rem;
  aspect-ratio: 1;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  padding: 0;
  border-radius: 50%;
  position: relative;
  border: 1.5px solid ${e=>e.$activeKind?bw(e):e.$full?e.theme.color.accent:e.$empty?e.theme.color.textMuted:e.theme.color.surfaceSunken};
  background: ${e=>e.$full?e.$pullEligible?e.theme.color.good:`color-mix(in srgb, ${e.theme.color.accent} 40%, transparent)`:e.$empty?e.theme.color.surfaceSunken:`transparent`};
  ${e=>e.$activeKind?`--disk-glow: ${bw(e)}; box-shadow: 0 0 0 1px var(--disk-glow), 0 0 10px 2px var(--disk-glow);`:``}
  ${e=>e.$queued?`border-style: dashed; border-color: ${e.theme.color.info};`:``}
  animation: ${e=>e.$activeKind&&!e.$paused?xw:e.$pullEligible?yw:`none`} 1.4s ease-in-out infinite;
  font: inherit;
  color: inherit;
  cursor: ${e=>e.$clickable?`pointer`:`default`};

  &:focus-visible {
    outline: 2px solid ${e=>e.theme.color.accent};
    outline-offset: 2px;
  }

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }
`,Cw=K.div`
  display: flex;
  flex-wrap: nowrap;
  gap: 3px;
  width: 100%;
`,ww=K.div`
  flex: 1 1 1.2rem;
  min-width: 0;
  height: 1rem;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  padding: 0;
  border-radius: ${e=>e.theme.radius.sm};
  border: 1.5px solid ${e=>e.$flushing?e.theme.color.info:e.$full?e.theme.color.accent:e.theme.color.surfaceSunken};
  background: ${e=>e.$full?e.$flushing?e.theme.color.info:`color-mix(in srgb, ${e.theme.color.accent} 30%, transparent)`:`transparent`};
  overflow: hidden;
  position: relative;
`,Tw=K.div`
  position: absolute;
  inset: 0;
  background: ${e=>e.$flushing?e.theme.color.info:e.theme.color.accent};
  transform-origin: left center;
  transform: scaleX(${e=>e.$fill});
  opacity: 0.85;
  pointer-events: none;
`,Ew=K.div`
  display: flex;
  flex-wrap: nowrap;
  gap: 3px;
  width: 100%;
`,Dw=K.div`
  flex: 1 1 1.2rem;
  min-width: 0;
  /* The single full-width flush bar ($flushBar) spans roughly DISK_LADDER_SIZE_MULTIPLIER
     collecting segments' combined width; every segment and the flush bar share one thin height. */
  height: 0.75rem;
  border-radius: ${e=>e.theme.radius.sm};
  border: 1.5px solid ${e=>e.$active?e.theme.color.accent:e.theme.color.surfaceSunken};
  background: ${e=>e.$filled?`color-mix(in srgb, ${e.theme.color.accent} 30%, transparent)`:`transparent`};
  overflow: hidden;
  position: relative;
`,Ow=K.div`
  position: absolute;
  inset: 0;
  background: ${e=>e.theme.color.info};
  transform-origin: left center;
  transform: scaleX(${e=>e.$fill});
`,kw=({actions:e,size:t,state:n})=>{let{intro:r}=n,i=r.disks?.[t]??0,a=r.disksBuiltTotal??{},o=Math.max(a[t]??0,i),s=Math.max(0,o-i),c=zp(n,t),l=c!==null,u=Pd(n,t),d=Rp(n,t),f=r.diskBuild?.size===t,p=r.diskCache?.[t]??0,m=t/8,h=Q(t),g=Qf(m),_=f?(r.disksBuiltTotal?.[t]??0)+1:null,v=f?Math.ceil(r.diskBuild.remainingSeconds):null,y=Rf(n),b=Pf(n),x=t===y?Vf(n,t):0,S=t===y&&!b&&o<9&&(!!r.diskBuildQueued||x>0),C=t===y&&b&&i<9&&o<9,w=S?`provision`:C?`rebuild`:null,T=S?o:C?i:-1,E=S?Math.min(1,x/zf(n,t)):C&&r.lowerRebuild?.size===t?Math.min(1,r.lowerRebuild.progress??0):0,D=S&&(!r.diskBuildQueued||!ep(n)||Math.max(0,(xd(n,Vu(t))??0)-Id(n,Vu(t)))<=0),O=Math.round(E*100),k=up(n,t),A=k?gp(n,t):!1,j=k?mp(k):0,M=k?hp(k):0,ee=k&&k.segmentsCollected<10,N=k&&k.segmentsCollected>=10,P=bp(n,t)&&typeof e?.expediteDiskFill==`function`,te=xp(n,t),ne=fp(k).length>0,F=kp(n,t),I=!!F,L=I&&Mp(n,t),re=I?Math.max(0,1-jp(F)):1,ie=I?t*re:p,R=Np(t);return(0,J.jsxs)(mw,{children:[f?(0,J.jsx)(_w,{children:`Rebuilding ${h} x ${_} array - Ready in ${v}s`}):R?(0,J.jsxs)(hw,{children:[(0,J.jsx)(gw,{"aria-hidden":`true`,title:`${g} read-cache blocks`,children:g}),(0,J.jsx)(Cw,{role:`group`,"aria-label":I?`${h} read cache flushing to disk${L?` paused for tier match`:``}`:`${h} read cache`,children:Array.from({length:8},(e,r)=>{let i=Math.min(m,Math.max(0,ie-r*m)),a=i>=m,o=!a&&i>0?i/m:0;return(0,J.jsx)(ww,{role:`img`,"aria-label":I?`${h} cache block ${r+1} flushing to disk`:`${h} cache block ${r+1}`,title:I?L?`Flush paused — matching tier claims this size first`:`Flushing read cache to disk (${Math.ceil(F.remainingSeconds/Ed(n,Vu(t)))}s)`:a?`${g} banked toward ${c??`the matching tier`}`:o>0?`Filling from Staging (${Math.round(o*100)}%)`:`Filling from Staging`,$full:a,$flushing:I&&(a||o>0),children:o>0?(0,J.jsx)(Tw,{$fill:o,$flushing:I}):null},r)})})]}):null,k&&!f?(0,J.jsxs)(hw,{children:[(0,J.jsxs)(gw,{"aria-hidden":`true`,title:`${h} write cache`,children:[`→ `,h]}),(0,J.jsx)(Ew,{role:`progressbar`,"aria-label":N?`${h} write cache flushing to disk`:`${h} write cache collecting${A?` paused for tier match`:``}`,"aria-valuemin":0,"aria-valuemax":100,"aria-valuenow":Math.round((N?M:j)*100),children:ee?Array.from({length:10},(e,t)=>{let n=k.segmentsCollected,r=mp(k),i=t<n,a=t===n&&r>0;return(0,J.jsx)(Dw,{$filled:i||a,$active:a||t===n&&!A,title:A?`Collect paused — matching tier claims those smaller disks first`:i?`Collected`:a?ne?`Collecting from smaller disks and Staging`:`Filling from Staging`:te?`Filling from smaller disks and Staging`:`Waiting for Staging`},t)}):(0,J.jsx)(Dw,{$filled:!0,$active:!0,$flushBar:!0,style:{flex:`1 1 100%`},children:(0,J.jsx)(Ow,{$fill:M})})})]}):null,(0,J.jsxs)(hw,{children:[(0,J.jsx)(gw,{"aria-hidden":`true`,title:`${h} disks`,children:h}),(0,J.jsx)(vw,{role:`group`,"aria-label":`${h} disks`,children:Array.from({length:9},(n,r)=>{let a=r<i,o=!a&&r<i+s,p=w!==null&&r===T,m=o&&!p&&P,g=o&&!p&&te&&r===i;return(0,J.jsx)(Sw,{...p?{role:`progressbar`,"aria-valuemin":0,"aria-valuemax":100,"aria-valuenow":O}:m?null:{role:`img`},...m?{as:`button`,type:`button`,onClick:()=>e.expediteDiskFill(t)}:null,"aria-label":p?`${w===`provision`?`provisioning`:`rebuilding`} ${h} disk`:a?u?`${h} disk pulling into ${c}`:`full ${h} disk`:o?g?`empty ${h} disk queued for filling`:m?`empty ${h} disk — fill sooner from smaller disks`:`empty ${h} disk`:`not yet built ${h} disk`,title:p?`${w===`provision`?`Provisioning`:`Rebuilding`} this disk — ${O}%${D?` (paused)`:``}`:f?`This array is offline while it rebuilds`:a?u?`Pulling into 1 free ${c} — empties it, ready to fill again from Staging`:d?`${c??`Its matching tier`} has already moved past this size — can't fund that tier again until the next Purge${lp(t)?`, but can still fill a queued larger disk`:``}`:l?`Waiting its turn — the matching tier already has progress toward this level`:`Pulls automatically once ${h}'s own fixed corresponding tier reaches its matching level`:o?R?`Built, waiting to fill from read cache`:g?`Queued — filling from smaller disks and Staging at once`:m?`Filling from Staging — click to also fill it from smaller disks`:`Built, filling from Staging`:`Not yet built`,$full:a,$empty:o,$pullEligible:a&&u,$activeKind:p?w:null,$progress:p?E:0,$paused:p&&D,$clickable:m,$queued:g},r)})})]})]})},Aw=K.span.attrs({"aria-hidden":!0})`
  display: inline-block;
  width: 1rem;
  margin-right: 0.25rem;
  font-size: 0.75rem;
  line-height: 1;
  text-align: center;
  font-weight: 400;
`,jw=K.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: ${e=>e.theme.space.lg};
  max-width: 480px;
  margin: 0 auto;
  padding: var(--tens-grouped-page-gap, var(--tens-phone-page-top, calc(${e=>e.theme.space.xl} + env(safe-area-inset-top))))
    ${e=>e.theme.space.lg} ${e=>e.theme.space.xl};
  color: ${e=>e.theme.color.text};
`,Mw=K.p`
  margin: 0;
  color: ${e=>e.theme.color.textMuted};
  text-align: center;
`,Nw=K.div`
  display: flex;
  flex-direction: column;
  gap: 0;
  width: 100%;
`,Pw=K.div`
  align-items: center;
  display: flex;
  justify-content: center;
  min-height: 1.9rem;
  position: relative;
  width: 100%;

  &::before {
    border-left: 2px dashed ${e=>e.theme.color.borderStrong};
    bottom: 0;
    content: '';
    left: 50%;
    position: absolute;
    top: 0;
  }

  > * {
    position: relative;
  }
`,Fw=K.div`
  height: 0.6rem;
`,Iw=K.div`
  align-items: center;
  display: flex;
  flex: 0 0 auto;
  margin-left: auto;
  gap: 4px;
  ${e=>e.$inline?`flex-direction: column; align-items:stretch; width:calc((100% - 2 * var(--power-gap, 6px)) / 3);`:``}
`,Lw=K.span`
  color: ${e=>e.theme.color.textMuted};
  flex: 0 0 auto;
  font-size: 0.78em;
  font-weight: 400;
  white-space: nowrap;
`,Rw=K.div`
  display: flex;
  flex-direction: column;
  gap: 6px;
  width: 100%;
  padding: 0.45rem 0.6rem;
  border-radius: ${e=>e.theme.radius.lg};
  background: ${e=>e.theme.color.surface};
  border: 1px solid ${e=>e.$selected?e.theme.color.warn:e.theme.color.border};
  ${e=>e.$inline?`border:0; padding:0; background:transparent; border-radius:0; gap:2px;`:``}
`,zw=K.section`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: ${e=>e.theme.space.sm};
  width: 100%;
  padding: ${e=>e.theme.space.md};
  border-radius: ${e=>e.theme.radius.md};
  background: ${e=>e.theme.color.surface};
  border: 1px solid ${e=>e.theme.color.border};
`,Bw=K.div`
  display: flex;
  align-items: center;
  flex-wrap: ${e=>e.$inline?`nowrap`:`wrap`};
  gap: 4px ${e=>e.theme.space.xs};
  width: 100%;
`,Vw=K.button`
  display: flex;
  flex: 1 1 auto;
  align-items: center;
  gap: 0.5rem;
  min-width: fit-content;
  border: none;
  border-radius: ${e=>e.theme.radius.sm};
  background: none;
  padding: 4px;
  cursor: pointer;
  color: inherit;
  font: inherit;
  text-align: left;
  ${e=>e.$inline?`--tier-icon-width:1.15rem; --tier-label-gap:4px; min-width:0; gap:var(--tier-label-gap); min-height:44px; padding:0; align-items:flex-start;`:``}
  ${e=>e.$inline?`[data-inline-tier-title] {flex-wrap:wrap;gap:2px 4px;} [data-inline-tier-title][data-inline-merge-shown] {flex-wrap:nowrap;} [data-inline-tier-body] {gap:4px;min-width:0;} [data-inline-tier-symbol] {line-height:1.15;} [data-inline-tier-symbol] {width:var(--tier-icon-width);} [role=group] {gap:2px;} [role=group] > span {width:.54rem;height:.54rem;}`:``}

  &:hover {
    filter: brightness(1.15);
  }

  &:focus-visible {
    outline: 2px solid ${e=>e.theme.color.accent};
    outline-offset: 2px;
  }
`,Hw=K.span`
  flex: 0 0 auto;
  font-weight: 700;
  font-size: 0.95rem;
  white-space: nowrap;
`,Uw=K.span`
  display: flex;
  flex: 1 1 auto;
  flex-direction: column;
  gap: 5px;
`,Ww=K.span`
  align-items: baseline;
  display: flex;
  gap: 0.35rem;
  min-width: 0;
`,Gw=K(Lw)`
  flex-shrink: 1;
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
`,Kw=K.span`
  display: inline-flex;
  align-items: baseline;
  gap: 0.32em;
  margin-inline-start: auto;
  flex: 0 0 auto;
  color: ${e=>e.$phase===`running`?e.theme.color.warn:e.$phase===`ready`?e.theme.color.good:e.theme.color.textMuted};
  font-size: ${e=>e.theme.type.scale.xs.size};
  font-variant-numeric: tabular-nums;
  line-height: 1.15;
  white-space: nowrap;
`,qw=K.span`
  display: inline-grid;
  grid-template-columns: repeat(${8}, 1em);
  align-items: center;
  font-size: 0.58rem;
  text-align: center;
  color: ${e=>e.theme.color.text};
  & > :not([data-full]) {
    filter: grayscale(1);
    opacity: 0.34;
  }
`,Jw=K.span`
  flex: 0 0 auto;
  width: 1.6rem;
  font-size: 1.15rem;
  text-align: center;
`,Yw=K.div`
  display: flex;
  flex: 0 0 auto;
  flex-wrap: nowrap;
  justify-content: flex-start;
  gap: 3px;
`,Xw=K.span`
  width: ${e=>e.$alignHeader?`calc(100% + var(--tier-icon-width) + var(--tier-label-gap))`:e.$fullWidth?`100%`:`min(100%, 10rem)`};
  margin-inline-start: ${e=>e.$alignHeader?`calc(-1 * (var(--tier-icon-width) + var(--tier-label-gap)))`:`0`};
  margin-block-start: ${e=>e.$alignHeader?`.55rem`:`0`};
  display:grid;
  grid-template-columns:repeat(10,minmax(0,1fr));
  gap:2px;
  height:.38rem;
  & > i {
    border-radius:2px;
    background:${e=>e.theme.color.borderStrong};
  }
  & > i[data-full] {background:${e=>e.theme.color.good};}
`,Zw=K.span`
  flex: 0 0 auto;
  width: 0.62rem;
  height: 0.62rem;
  border-radius: 50%;
  border: 1.2px solid ${e=>e.$filled?e.theme.color.good:e.theme.color.borderStrong};
  background: ${e=>e.$filled?e.theme.color.good:`transparent`};
`,Qw=K(aa)`
  font-size: 0.78em;
  padding: 0.35em 0.6em;
  flex: 0 0 auto;
  ${e=>e.$largeTarget?`min-height:44px; min-width:44px;`:``}
`,$w=K(Qw)`
  border-radius: 999px;
  font-size: 0.72rem;
  min-height: 1.45rem;
  min-width: 4.5rem;
  padding: 0.1em 0.75em;
  ${e=>e.$largeTarget?`border-radius:.55rem; min-height:44px; min-width:44px; width:100%; padding-inline:.15rem;`:``}
`,eT=K(Qw)`
  min-height: 1.9rem;
  min-width: 3.9rem;
`,tT=K.span`
  align-items: center;
  background: ${e=>{let t=e.$running?e.theme.color.warn:e.theme.color.accent,n=e.$running?100:Math.round(e.$fill*100);return`linear-gradient(90deg, color-mix(in srgb, ${t} 28%, ${e.theme.color.surfaceSunken}) ${n}%, ${e.theme.color.surfaceSunken} ${n}%)`}};
  border: 1px solid ${e=>e.$running?e.theme.color.warn:e.theme.color.borderStrong};
  border-radius: ${e=>e.theme.radius.sm};
  color: ${e=>e.$running?e.theme.color.warn:e.theme.color.text};
  display: inline-flex;
  font-size: 0.78em;
  font-variant-numeric: tabular-nums;
  font-weight: 600;
  justify-content: center;
  min-height: 1.9rem;
  min-width: 3.9rem;
  padding: 0 0.6em;
  white-space: nowrap;
`,nT=K.p`
  margin: 0;
  font-size: ${e=>e.theme.type.scale.xs.size};
  color: ${e=>e.theme.color.textMuted};
  text-align: center;
`,rT=K(Qw)`
  &&, &&:disabled {
    min-height: 44px;
    padding: 0;
    border: 0;
    box-shadow: none;
    background: transparent;
  }
  &&:active:not(:disabled) { transform: none; }
  &&:active:not(:disabled) > span { transform: translateY(1px); }
`,iT=K.span`
  width: 100%;
  height: 27px;
  box-sizing: border-box;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 4px;
  white-space: nowrap;
  line-height: 1;
  font-size: .76rem;
  font-weight: 700;
  border: 1.5px solid currentColor;
  border-radius: 6px;
  background: ${e=>e.theme.color.surfaceSunken};
  ${e=>e.theme.game&&`
    border-width: 2px;
    border-radius: ${e.theme.game.corner??`9px`};
    background-image: linear-gradient(to bottom, ${e.theme.game.bevelHigh}, transparent 60%);
    box-shadow: inset 0 1px 0 ${e.theme.game.bevelHigh},
      0 2px 0 color-mix(in srgb, currentColor 45%, ${e.theme.game.depth});
  `}
`,aT=K.div`
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  justify-content: center;
  gap: ${e=>e.theme.space.sm};
  width: 100%;

  ${e=>e.$inCard?`display:grid; grid-template-columns:repeat(3,minmax(0,1fr));gap:var(--power-gap, 6px);margin-top:2px;`:``}
  > button {
    flex: 1 1 0;
    min-width: 0;
    ${e=>e.$inCard?`padding-inline: .15em;`:``}
    @media (max-width: 374px) {
      padding-inline: 0.15em;
    }
  }
`,oT=[{key:`core`,label:`Cells`,symbol:Nv[0],countField:`computeCores`,mergeOutputLabel:`Battery`,mergeOutputField:`computeNodes`,mergeAction:`mergeComputeCoresIntoNode`,autoFlagField:`autoMergeCoresIntoNode`,autoCostLabel:`Batteries`,autoCostField:`computeNodes`,enableAutoAction:`enableAutoMergeCoresIntoNode`,autoAriaLabel:`unlock the Charger for Cells into Batteries`,startAction:`startComputeCoresMerge`,timerField:`computeCoresMergeRemainingSeconds`},{key:`nodesIntoCluster`,label:`Batteries`,symbol:Nv[1],countField:`computeNodes`,mergeOutputLabel:`Pack`,mergeOutputField:`computeClusters`,mergeAction:`mergeComputeNodesIntoCluster`,autoFlagField:`autoMergeNodesIntoCluster`,autoCostLabel:`Packs`,autoCostField:`computeClusters`,enableAutoAction:`enableAutoMergeNodesIntoCluster`,autoAriaLabel:`unlock the Charger for Batteries into Packs`,startAction:`startComputeNodesMerge`,timerField:`computeNodesMergeRemainingSeconds`},{key:`clustersIntoNetwork`,label:`Packs`,symbol:Nv[2],countField:`computeClusters`,mergeOutputLabel:`Bank`,mergeOutputField:`computeNetworks`,mergeAction:`mergeComputeClustersIntoNetwork`,autoFlagField:`autoMergeClustersIntoNetwork`,autoCostLabel:`Banks`,autoCostField:`computeNetworks`,enableAutoAction:`enableAutoMergeClustersIntoNetwork`,autoAriaLabel:`unlock the Charger for Packs into Banks`,startAction:`startComputeClustersMerge`,timerField:`computeClustersMergeRemainingSeconds`},{key:`networksIntoGrid`,label:`Banks`,symbol:Nv[3],countField:`computeNetworks`,mergeOutputLabel:`Generator`,mergeOutputField:`computeGrids`,mergeAction:`mergeComputeNetworksIntoGrid`,autoFlagField:`autoMergeNetworksIntoGrid`,autoCostLabel:`Generators`,autoCostField:`computeGrids`,enableAutoAction:`enableAutoMergeNetworksIntoGrid`,autoAriaLabel:`unlock the Charger for Banks into Generators`,startAction:`startComputeNetworksMerge`,timerField:`computeNetworksMergeRemainingSeconds`},{key:`gridsIntoFabric`,label:`Generators`,symbol:Nv[4],countField:`computeGrids`,mergeOutputLabel:`Turbine`,mergeOutputField:`computeFabrics`,mergeAction:`mergeComputeGridsIntoFabric`,autoFlagField:`autoMergeGridsIntoFabric`,autoCostLabel:`Turbines`,autoCostField:`computeFabrics`,enableAutoAction:`enableAutoMergeGridsIntoFabric`,autoAriaLabel:`unlock the Charger for Generators into Turbines`,startAction:`startComputeGridsMerge`,timerField:`computeGridsMergeRemainingSeconds`},{key:`fabricsIntoCloud`,label:`Turbines`,symbol:Nv[5],countField:`computeFabrics`,mergeOutputLabel:`Plant`,mergeOutputField:`computeClouds`,mergeAction:`mergeComputeFabricsIntoCloud`,autoFlagField:`autoMergeFabricsIntoCloud`,autoCostLabel:`Plants`,autoCostField:`computeClouds`,enableAutoAction:`enableAutoMergeFabricsIntoCloud`,autoAriaLabel:`unlock the Charger for Turbines into Plants`,startAction:`startComputeFabricsMerge`,timerField:`computeFabricsMergeRemainingSeconds`},{key:`cloudsIntoDatacenter`,label:`Plants`,symbol:Nv[6],countField:`computeClouds`,mergeOutputLabel:`Grid`,mergeOutputField:`computeDatacenters`,mergeAction:`mergeComputeCloudsIntoDatacenter`,autoFlagField:`autoMergeCloudsIntoDatacenter`,autoCostLabel:`Grids`,autoCostField:`computeDatacenters`,enableAutoAction:`enableAutoMergeCloudsIntoDatacenter`,autoAriaLabel:`unlock the Charger for Plants into Grids`,startAction:`startComputeCloudsMerge`,timerField:`computeCloudsMergeRemainingSeconds`},{key:`datacentersIntoSupercomputer`,label:`Grids`,symbol:Nv[7],countField:`computeDatacenters`,mergeOutputLabel:`Reactor`,mergeOutputField:`computeSupercomputers`,mergeAction:`mergeComputeDatacentersIntoSupercomputer`,autoFlagField:`autoMergeDatacentersIntoSupercomputer`,autoCostLabel:`Reactors`,autoCostField:`computeSupercomputers`,enableAutoAction:`enableAutoMergeDatacentersIntoSupercomputer`,autoAriaLabel:`unlock the Charger for Grids into Reactors`,startAction:`startComputeDatacentersMerge`,timerField:`computeDatacentersMergeRemainingSeconds`},{key:`supercomputersIntoMegacomputer`,label:`Reactors`,symbol:Nv[8],countField:`computeSupercomputers`,mergeOutputLabel:`Fusion`,mergeOutputField:`computeMegacomputers`,mergeAction:`mergeComputeSupercomputersIntoMegacomputer`,autoFlagField:`autoMergeSupercomputersIntoMegacomputer`,autoCostLabel:`Fusions`,autoCostField:`computeMegacomputers`,enableAutoAction:`enableAutoMergeSupercomputersIntoMegacomputer`,autoAriaLabel:`unlock the Charger for Reactors into Fusions`,startAction:`startComputeSupercomputersMerge`,timerField:`computeSupercomputersMergeRemainingSeconds`},{key:`megacomputer`,label:`Fusions`,symbol:Nv[9],countField:`computeMegacomputers`}],sT=(e,t,n)=>e>=8&&t<n,cT=({game:e,requestedBoostTierIndex:t,embedded:n=!1,collapsed:r=!1,onOpen:i,phoneToggle:a=!1,boostStatus:o,tierLabel:s})=>{let c=(0,W.useId)(),l=(0,W.useRef)(null),u=(0,W.useRef)(!1),d=e=>{a&&(u.current=e.currentTarget===document.activeElement),i?.(e)};(0,W.useLayoutEffect)(()=>{u.current&&(u.current=!1,l.current?.focus({preventScroll:!0}))},[r]);let{actions:f,state:p}=e,{intro:m}=p,h=dg(m),g=h.length>0,_=n&&h.some(e=>e.queue[0]===t),v=h.map(e=>e.queue[0]),y=oT.reduce((e,t,n)=>(m[t.countField]??0)>0?n:t.autoFlagField&&(m[t.autoFlagField]||mh(p,t.autoFlagField)>0)?Math.max(e,n+1):e,0),b=Math.min(oT.length,y+2),x=e=>{let t=oT[e],n=oT[e-1];return e===0||oT.some((t,n)=>n>=e&&(m[t.countField]??0)>0)||t.autoFlagField&&m[t.autoFlagField]||(m[t.timerField]??0)>0||v.includes(e+1)||n&&((m[n.countField]??0)>=8||m[n.autoFlagField])},[S,C]=(0,W.useState)(()=>{if(n||m.computeMergePageUnlocked&&t>=1&&t<=b&&x(t-1))return t;let e=oT.reduce((e,t,n)=>t.autoFlagField&&m[t.autoFlagField]?n+1:e,0);return e>0?e:dg(m)[0]?.queue[0]??1}),w=m.computeMergePageUnlocked||n?S:1,T=w?oT[w-1]:null,E=n?oT[t-1]:null;if(n&&r&&E){let e=p.intro[E.countField]??0,{autoFlagField:n,mergeOutputField:r,mergeOutputLabel:i,mergeAction:a,label:c,symbol:u}=E,h=n&&mh(p,n)<10,g=m.computeMergePageUnlocked&&n&&!m[n]&&(h?e>=8:sT(e,m[r]??0,Om(p,r))),_=h?`this tier’s Charger`:`1 ${i?.toLowerCase()}`,v=h?`🔌`:oT[t]?.symbol;return(0,J.jsxs)(Rw,{$inline:!0,children:[(0,J.jsxs)(Vw,{ref:l,type:`button`,"aria-label":`${s} Power`,"aria-description":`${e} ready${o?`, ${o}`:``}`,"aria-expanded":!1,onClick:d,style:{minHeight:44,display:`grid`,alignContent:`center`,gap:5,width:`100%`,paddingInline:0},children:[(0,J.jsxs)(`span`,{style:{display:`flex`,justifyContent:`space-between`,alignItems:`baseline`,gap:6,width:`100%`},children:[(0,J.jsxs)(`span`,{style:{display:`flex`,alignItems:`baseline`,gap:6},children:[(0,J.jsx)(`span`,{"aria-hidden":`true`,children:E.symbol}),(0,J.jsx)(Hw,{children:E.label}),(0,J.jsxs)(Lw,{children:[`→ `,Iv(t)]})]}),(0,J.jsx)(Lw,{children:o??`${X(e)} ready`})]}),(0,J.jsx)(Xw,{$fullWidth:!0,"aria-hidden":`true`,"data-cell-meter":!0,children:Array.from({length:10},(t,n)=>(0,J.jsx)(`i`,{"data-full":n<e?``:void 0},n))})]}),g&&(0,J.jsx)($w,{$largeTarget:!0,type:`button`,variant:`success`,"aria-label":`Charge up 8 ${c.toLowerCase()} into ${_}`,onClick:e=>{e.currentTarget===document.activeElement&&l.current?.focus({preventScroll:!0}),f[a]()},children:(0,J.jsxs)(la,{children:[`Charge up `,(0,J.jsx)(`span`,{"aria-hidden":`true`,children:`8 ${u} → ${v}`})]})})]})}let D=`Costs 1 ${Qr[w-1]} per Boost`,O=T&&(0,J.jsxs)(J.Fragment,{children:[!m.computeMergePageUnlocked&&!n&&(0,J.jsx)(nT,{title:`Boosts ${Iv(w,`name`)}`,children:`Boosts ${Iv(w)}`}),!n&&(0,J.jsx)(nT,{title:D,children:`🏷️ 1 ${T.symbol}`}),(0,J.jsx)(aT,{$inCard:n,role:`group`,"aria-label":`compute boost`,children:Object.keys(Xr).map(e=>{let t=cg(e,w),r=lg(e,w),i=Pv[e].label,a=!!fg(m,e),o=`×${t} production, ${Fv(r)}`;return(0,J.jsx)(n?rT:Qw,{"aria-label":a?`queue ${i.toLowerCase()} compute boost`:`activate ${i.toLowerCase()} compute boost`,"aria-description":n?`${D}; ${o}`:void 0,disabled:!yg(p,e,w),onClick:()=>f.activateComputeBoost(e,w),title:a?`Queue ${i}: runs after the current one, ${o}. ${D} — up to 10x`:`${i}: ${o}. ${D} — runs alongside other boosts and adds up`,type:`button`,variant:`prestige`,children:n?(0,J.jsxs)(iT,{"aria-hidden":`true`,"data-boost-face":!0,children:[(0,J.jsxs)(`span`,{children:[Pv[e].icon,a?`+`:``]}),(0,J.jsxs)(`span`,{children:[`×`,t,` · `,Fv(r)]})]}):(0,J.jsx)(la,{children:`${Pv[e].icon} ×${t} · ${Fv(r)}`})},e)})})]});return(0,J.jsxs)(jw,{style:n?{padding:`0`,gap:0,maxWidth:`100%`,width:`100%`}:void 0,children:[!n&&(0,J.jsx)(O5,{hidden:g,title:`Power`}),g&&!n&&(0,J.jsx)(Xv,{actions:f,state:p}),!g&&!n&&(0,J.jsx)(nT,{children:`No boost running`}),!m.computeMergePageUnlocked&&!n&&(0,J.jsx)(zw,{"aria-label":`boost`,children:O}),m.computeMergePageUnlocked||n?(0,J.jsx)(Nw,{"aria-label":`compute entities`,children:oT.slice(0,n?t:b).map((e,r)=>{let a=r+1;if(n&&t!==a)return null;let u=m[e.countField]??0,h=!!e.autoFlagField&&(!n||m.computeMergePageUnlocked),g=h?!!m[e.autoFlagField]:!1,v=e.autoCostField?m[e.autoCostField]??0:0,y=h&&!g&&v>=10,b=h?mh(p,e.autoFlagField):0,S=h&&!g&&b<10,T=Math.min(100,v/10*100),E=e.timerField?m[e.timerField]??0:0,D=E>0,k=h?Om(p,e.mergeOutputField):10,A=h?Am(p,a):0,j=Math.min(u,10),M=!n||!g?null:D?`running`:p.computeAutoChargeEnabled??!0?(m[e.mergeOutputField]??0)>=k?`capped`:A>=8?Oh(p,r)>0?`ready`:`waiting`:`collecting`:`paused`,ee=`${A}/8`,N=M?`${ee} merge slots filled · ${{running:`Auto-charge running, ${eu(Math.ceil(E))} left`,paused:`Auto-charge paused`,capped:`${e.mergeOutputLabel} storage full`,ready:`Ready to auto-charge`,waiting:`Waiting for pool bandwidth`,collecting:`Collecting for auto-charge`}[M]}`:void 0,P=M===`running`?`⏳ ${Fv(Math.ceil(E))}`:{paused:`⏸`,capped:`⊘`,waiting:`…`}[M],te=h&&(!g||w===a||D||A>0);if(w!==a&&!x(r))return null;let ne=oT[r+1]?.symbol??`⬆`,F=h&&!g&&(0,J.jsx)($w,{$largeTarget:n,"aria-label":`charge up 8 ${e.label.toLowerCase()} into 1 ${e.mergeOutputLabel.toLowerCase()}`,disabled:S?u<8:!sT(u,m[e.mergeOutputField]??0,k),onClick:()=>f[e.mergeAction](),title:S?`Charge up: spend 8 ${e.label} into this tier's Charger (${b}/10) — the first 10 charges unlock Auto-charge, then it charges automatically`:(m[e.mergeOutputField]??0)>=k?`${e.mergeOutputLabel} is already at the max of ${k}`:`Charge up: spend 8 ${e.label} for 1 ${e.mergeOutputLabel}`,type:`button`,variant:`success`,children:n?(0,J.jsx)(la,{children:`8 ${e.symbol} · ${S?`${b}/10 🔌`:`→1 ${ne}`}`}):(0,J.jsx)(la,{children:`${e.symbol} 8→1 ${S?`🔌`:ne}`})}),I=h&&(g?(0,J.jsx)(tT,{$fill:A/8,$running:D,"aria-label":D?`${e.label} charger, auto-charge in progress, ${eu(E)} left`:`${e.label} charger, ${A}/8 filled`,role:`img`,title:D?`Auto-charging: ${eu(E)} left`:`Charger: ${A}/8 — fills past 10 held and charges on its own when full`,children:D?`⏳ ${eu(E)}`:`🔌 ${A}/8`}):y?(0,J.jsx)(eT,{"aria-label":e.autoAriaLabel,onClick:()=>f[e.enableAutoAction](),title:`Unlock this tier's Charger now: sacrifice 10 of your ${X(v)} ${e.autoCostLabel}`,type:`button`,variant:`info`,$progress:T,children:(0,J.jsx)(la,{children:`🔓 10/10`})}):(0,J.jsx)(tT,{$fill:b/10,"aria-label":`${e.label} charger unlock, ${b}/10 charges`,role:`img`,title:`Charger: ${b}/10 — this tier's first 10 charges build it, then it charges on its own whenever ${e.label} is completely full`,children:`🔓 ${b}/10`})),L=h&&!g&&te;return(0,J.jsxs)(W.Fragment,{children:[(0,J.jsxs)(Rw,{$inline:n,"data-boost-tier":!0,"aria-label":`${e.label} tier`,$selected:w===a,children:[(0,J.jsxs)(Bw,{$inline:n,children:[(0,J.jsxs)(Vw,{$inline:n,ref:n&&i?l:void 0,style:n&&g?{position:`relative`,paddingBottom:`.55rem`}:void 0,as:n&&!i?`div`:`button`,type:n&&!i?void 0:`button`,onClick:n?i?d:void 0:()=>C(a),"aria-pressed":n?void 0:w===a,"aria-expanded":n&&i?!0:void 0,"aria-label":n?`${s} Power`:`select ${e.label} to fund a compute boost`,"aria-description":n&&!M?`${e.label}, ${X(j)} ready`:void 0,"aria-describedby":M?c:void 0,title:`Select ${e.label} to show its Boost presets — they'll boost ${Iv(a,`name`)}`,$selected:w===a,children:[(0,J.jsx)(Jw,{"data-inline-tier-symbol":!0,"aria-hidden":`true`,children:e.symbol}),(0,J.jsxs)(Uw,{"data-inline-tier-body":!0,children:[(0,J.jsxs)(Ww,{"data-inline-tier-title":!0,"data-inline-merge-shown":M?``:void 0,children:[(0,J.jsxs)(Hw,{children:[e.label,(0,J.jsx)(ua,{children:` ${X(j)}/10`})]}),(0,J.jsxs)(Gw,{"aria-hidden":`true`,children:[`→ `,Iv(a)]}),M&&(0,J.jsxs)(Kw,{title:N,$phase:M,"data-inline-merge-status":!0,children:[(0,J.jsx)(qw,{"aria-hidden":`true`,"data-inline-merge-inputs":!0,children:Array.from({length:8},(t,n)=>(0,J.jsx)(`span`,{"data-full":n<A?``:void 0,children:e.symbol},n))}),(0,J.jsxs)(`span`,{"aria-hidden":`true`,"data-inline-merge-output":!0,children:[`→ `,ne]}),P&&(0,J.jsx)(`span`,{"aria-hidden":`true`,children:P}),(0,J.jsxs)(ua,{id:c,children:[e.label,`, `,X(j),` ready; `,e.label,` into `,e.mergeOutputLabel,`; `,N]})]})]}),n?!g&&(0,J.jsx)(Xw,{$alignHeader:!0,"aria-hidden":`true`,"data-cell-meter":!0,children:Array.from({length:10},(e,t)=>(0,J.jsx)(`i`,{"data-full":t<j?``:void 0},t))}):(0,J.jsx)(Yw,{role:`group`,"aria-label":`${e.label} slots`,children:Array.from({length:10},(e,t)=>(0,J.jsx)(Zw,{$filled:t<j,"aria-hidden":`true`},t))}),n&&o&&!_&&(0,J.jsx)(Lw,{children:o})]}),n&&g&&(0,J.jsx)(J.Fragment,{children:(0,J.jsx)(Xw,{$fullWidth:!0,"aria-hidden":`true`,"data-cell-meter":!0,style:{position:`absolute`,bottom:0,left:0},children:Array.from({length:10},(e,t)=>(0,J.jsx)(`i`,{"data-full":t<j?``:void 0},t))})})]}),!(n&&g)&&I&&(0,J.jsx)(Iw,{$inline:n,children:n&&L?(0,J.jsxs)(J.Fragment,{children:[F,y&&I]}):I})]}),w===a&&O]}),!n&&(L?(0,J.jsx)(Pw,{children:F}):(0,J.jsx)(Fw,{}))]},e.key)})}):(0,J.jsx)(Mw,{children:`${Nv[0]} ${X(m.computeCores??0)}/10 · ${Nv[1]} ${X(m.computeNodes??0)}/10`}),_&&(0,J.jsx)(Xv,{actions:f,state:p,tierIndex:t})]})},lT=K.div`
  display: flex;
  flex-direction: column;
  align-items: stretch;
  gap: ${e=>e.theme.space.md};
  width: 100%;
`,uT=K.div`
  width: 100%;
  display: flex;
  flex-direction: column;
  gap: 0.4rem;
`,dT=K.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: ${e=>e.theme.space.sm};
`,fT=K.h4`
  display: flex;
  align-items: baseline;
  gap: ${e=>e.theme.space.xs};
  margin: 0;
  min-width: 0;
  font-family: ${e=>e.theme.font.display};
  font-size: ${e=>e.theme.type.scale.sm.size};
  line-height: ${e=>e.theme.type.scale.sm.lineHeight};
  font-weight: 700;
  color: ${e=>e.theme.color.text};
`,pT=K.button`
  display: inline-flex;
  align-items: baseline;
  gap: inherit;
  padding: 0;
  border: 0;
  border-radius: 0.25rem;
  min-block-size: 24px;
  background: none;
  color: inherit;
  font: inherit;
  cursor: pointer;
  text-decoration: none;

  &:focus-visible {
    outline: 2px solid currentColor;
    outline-offset: 2px;
  }
`,mT=K.span`
  flex-shrink: 0;
`,hT=K.div`
  position: relative;
  width: 100%;
  /* Insets the text to the same left/right edges as the pool tile above; a header-only render's
     container (a collapsed pool card's lake row) supplies its own padding instead. */
  padding: ${e=>e.$flush?`0`:`0 0.25rem`};
  box-sizing: border-box;
  display: flex;
  flex-direction: column;
`,gT=K.span`
  display:inline-block;
  flex:none;
  width:.42rem;
  height:.42rem;
  margin-inline-start:.35rem;
  border-radius:50%;
  background:${e=>e.$important?e.theme.color.warn:e.theme.color.good};
`,_T=K.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: ${e=>e.theme.space.sm};
  font-variant-numeric: tabular-nums;
  font-size: ${e=>e.theme.type.scale.xs.size};
  color: ${e=>e.theme.color.textMuted};
  white-space: nowrap;

  & > p {
    text-align: left;
  }
`,vT=K.span`
  position: absolute;
  left: 50%;
  /* With the collapsed header's bar below, center on the title + sub rows only (bar = 4px + 0.3rem margin). */
  top: ${e=>e.$withBar?`calc(50% - 2px - 0.15rem)`:`50%`};
  transform: translate(-50%, -50%);
  pointer-events: none;
  color: ${e=>e.theme.color.text};
  font-family: ${e=>e.theme.font.display};
  font-size: ${e=>e.theme.type.scale.lg.size};
  line-height: ${e=>e.theme.type.scale.lg.lineHeight};
  font-weight: 700;
  font-variant-numeric: tabular-nums;
  white-space: nowrap;
  text-shadow: 0 0 2px ${e=>e.theme.color.surface};
`,yT=K.div`
  position: relative;
  width: 100%;
  height: 4px;
  margin-top: 0.3rem;
  border-radius: 2px;
  overflow: hidden;
  background: color-mix(in srgb, ${e=>e.theme.color.surfaceSunken} 70%, ${e=>e.theme.color.surface});

  &::after {
    content: '';
    position: absolute;
    inset: 0;
    background: ${e=>e.theme.color.accent};
    transform-origin: left center;
    transform: scaleX(${e=>e.$fill??0});
  }
`,bT=K.span`
  flex-shrink: 0;
  margin-left: auto;
  font-size: ${e=>e.theme.type.scale.xs.size};
  font-weight: 600;
  color: ${e=>e.theme.color.textMuted};
  font-variant-numeric: tabular-nums;
  white-space: nowrap;
`,xT=K.span`
  flex-shrink: 0;
  margin-left: auto;
  font-size: ${e=>e.theme.type.scale.xs.size};
  color: ${e=>e.theme.color.textMuted};
  font-variant-numeric: tabular-nums;
  white-space: nowrap;
`,ST=e=>{let t=Math.max(1,Math.ceil(e)),n=Math.floor(t/86400);return n>0?`${n}d ${Math.floor(t%86400/3600)}h`:eu(t)},CT=K.p`
  margin: 0;
  color: ${e=>e.theme.color.textMuted};
  text-align: center;
  font-variant-numeric: tabular-nums;
`,wT=K.div`
  display: flex;
  flex-wrap: nowrap;
  gap: 4px;
  justify-content: space-between;
  width: 100%;
`,TT=K.div`
  align-items: center;
  column-gap: ${e=>e.theme.space.sm};
  display: grid;
  grid-template-columns: ${e=>e.$tapeDrive?`minmax(3.4rem, max-content)`:`3.4rem`} minmax(0, 1fr);
  width: 100%;
`,ET=K.span`
  color: ${e=>e.theme.color.textMuted};
  font-size: 0.72rem;
  font-variant-numeric: tabular-nums;
  font-weight: 600;
  overflow: hidden;
  text-align: right;
  text-overflow: ellipsis;
  white-space: nowrap;
`,DT=K(ET)`
  line-height: 1.15;
  white-space: normal;

  > span {
    display: block;
    white-space: nowrap;
  }
`,OT=K.div`
  position: relative;
  width: 100%;
  min-height: 1.8rem;
  border-radius: ${e=>e.theme.radius.md};
  overflow: hidden;
  background: color-mix(in srgb, ${e=>e.theme.color.surfaceSunken} 45%, ${e=>e.theme.color.surface});
  display: flex;
  align-items: center;
  justify-content: center;
`,kT=K.div`
  position: absolute;
  inset: 0;
  background: ${e=>e.theme.color.accent};
  opacity: 0.35;
  transform-origin: left center;
  transform: scaleX(${e=>e.$fill});
`,AT=K.span`
  position: relative;
  font-family: ${e=>e.theme.font.display};
  font-size: ${e=>e.theme.type.scale.sm.size};
  font-weight: 600;
  color: ${e=>e.theme.color.text};
  font-variant-numeric: tabular-nums;
`,jT=K.div`
  color: ${e=>e.theme.color.textMuted};
  display: flex;
  font-size: 0.72rem;
  font-variant-numeric: tabular-nums;
  justify-content: space-between;
  margin-top: 0.15rem;
`,MT=K.div`
  position: relative;
  flex: 1 1 1.2rem;
  min-width: 0;
  max-width: 2rem;
  aspect-ratio: 1;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  overflow: hidden;
  border-radius: 50%;
  border: 1.5px solid ${e=>e.$full?e.theme.color.accent:e.theme.color.surfaceSunken};
  background: ${e=>e.$full?`color-mix(in srgb, ${e.theme.color.accent} 40%, transparent)`:`transparent`};
`,NT=K.div`
  position: absolute;
  inset: 0;
  background: ${e=>e.theme.color.accent};
  opacity: 0.8;
  transform-origin: left center;
  transform: scaleX(${e=>e.$fill});
`,PT=K(aa)`
  /* Left padding gives back the 1px border so the pill's text lines up with the title above. */
  padding: 0 0.5rem 0 calc(0.5rem - 1px);
  min-height: 0;
  border-width: 1px;
  font-size: ${e=>e.theme.type.scale.xs.size};
  /* 12px line + 1px borders = the 14px of the pool tile's own second line. */
  line-height: 12px;

  &::before {
    content: '';
    position: absolute;
    inset: -6px -1px;
  }
  /* The pill's own padding must not shift its label off the lake's left/right text edges. */
  margin: 0 -0.5rem;
`,FT=K.hr`
  width: 100%;
  border: none;
  border-top: 1px solid ${e=>e.theme.color.border};
  margin: 0;
`,IT=(e,t)=>`${e.toLocaleString(`en-US`)} ${t}`,LT=e=>{let t=[];for(let n=1;n<=10;n+=1){let r=getDataLakeDepositedUnits(n)(e),i=Jp(e,n),a=Yp(e,n)>0;(r>0||(i?.purchased??0)>0||(i?.boostersUnlocked??!1)||a)&&t.push(n)}return t},RT=({actions:e,state:t,bare:n=!1,tierIndex:r,section:i,onOpenPower:a,onToggle:o,expanded:s})=>{let c=i!==`body`,l=i!==`header`,u=i===`header`,{requestReset:d,dialog:f}=Y7([r,t.era?.count,t.purge?.count,JSON.stringify(t.intro?.poolResetCount??{})].join(`:`)),p=r==null?LT(t):[r];if(p.length===0)return null;let m=(0,J.jsx)(lT,{children:p.map(n=>{let r=qp(n),i=Tm(n)(t),f=$r[n-1]??`Cells`,p=Qr[n-1]??`Cell`,m=$m(n),h=Zp(t,n),g=!Xp(t,n)&&ci[Yp(t,n)+1],_=Uf(h*m,n),v=Uf(i*m,n),y=tm(t,n),b=im(t,n),x=am(t,n),S=cm(t,n),C=(y[1e3]??0)>0,w=ii.includes(S?.target),T=C?Math.min(ri,ti.reduce((e,t)=>e+(b[t]??0)*t,0)+sm(t,n)):0,E=fm(t,n),D=pm(t,n),O=uh(t,n),k=ch(t,n),A=Cm(t,n),j=Hu(t,n),M=Gm(t,n),ee=Lm(t,n),N=!ee&&Rm(t,n),P=Wm(t,n),te=qm(t,n),ne=dm(t,n)*m,F=mm(t,n),I=F&&oh(t,n),L=I||F&&j&&xd(t,n)>=yd(t,n)?gd(t,n)*(I?Ed(t,n):1)*Sm(t,n):0,re=te||O&&!P&&!N&&!ee,ie=o&&u?a5(t,n):null,R={flush:`Flush Pool`,scale:`Scale Out`,buy:`Buy ${p}`}[ie?.kind],ae=i*m,oe=!re&&A&&!N&&L>0&&i<=h&&ne<ae?ST((ae-ne)/L):null,z=A?E/100:0,B=(0,J.jsxs)(J.Fragment,{children:[(0,J.jsx)(Aw,{children:Mv}),v,(0,J.jsx)(`span`,{"aria-hidden":`true`,children:` → ${Nv[n-1]}`})]}),se=(0,J.jsxs)(J.Fragment,{children:[(0,J.jsxs)(mT,{children:[(0,J.jsx)(Aw,{children:`🏞️`}),r]}),(0,J.jsx)(`span`,{children:`Lake`})]}),ce=`${A?E:0}%`;return(0,J.jsxs)(uT,{"aria-label":c?`${r} lake`:void 0,children:[c&&(0,J.jsxs)(hT,{$flush:u,children:[(0,J.jsxs)(dT,{children:[(0,J.jsx)(fT,{title:`${r} Data Lake — funds ${f}`,children:o?(0,J.jsxs)(pT,{type:`button`,"aria-label":`${r} Lake`,"aria-description":u&&R?`${R} available`:void 0,"aria-expanded":s,onClick:o,children:[se,u&&R&&(0,J.jsx)(gT,{"data-lake-attention":R,"aria-hidden":`true`,$important:ie?.level===`high`})]}):a?(0,J.jsx)(pT,{type:`button`,"aria-label":`${r} Lake: Go to Power`,onClick:()=>a(n),children:se}):se}),(0,J.jsxs)(bT,{title:`Current fill speed`,children:[`⚡ `,Q(L),`/s`]})]}),(!o||!u)&&(0,J.jsxs)(_T,{children:[P?(0,J.jsx)(CT,{title:`Auto-converting toward the next ${p} — drawing from this pool's own staging until ${v} is banked, then buys 1 and stops`,children:B}):N?(0,J.jsx)(CT,{title:`${f} are already at the max — spend or charge it up first`,children:B}):M?(0,J.jsx)(CT,{title:`Automatically buys the next ${p} for ${v} whenever this lake has enough stored`,children:B}):ee?(0,J.jsx)(PT,{"aria-label":`buy 1 ${p} from the ${r} Data Lake`,onClick:()=>e.startDataLakeAutoConvert(n),title:`Buy 1 ${p} for ${v}`,type:`button`,variant:`success`,children:(0,J.jsx)(la,{children:B})}):A?(0,J.jsx)(PT,{"aria-label":`start converting toward 1 ${p} from the ${r} Data Lake`,onClick:()=>e.startDataLakeAutoConvert(n),title:`Draws from this pool's own staging automatically until ${v} is banked, then buys 1 ${p} and stops — automatic overflow fill takes over once this entire pool is built`,type:`button`,variant:`success`,children:(0,J.jsx)(la,{children:B})}):(0,J.jsx)(CT,{title:`Build a ${Q(m)} disk in Storage to unlock ${f} here`,children:B}),te?(0,J.jsx)(PT,{"aria-label":`flush the ${r} Storage Pool`,onClick:()=>d({key:`compactPool`,title:`Flush ${r} Storage Pool?`,confirmLabel:`Flush Pool`,gain:[`+${IT(1e3,r)} permanent Tape Drive capacity`,`Free rebuild`],lose:[`This pool’s live storage`,`This pool’s lake contents`],keep:[`Other pools`,`Power`,`Earlier pool bonuses`,`Factory progress`],run:()=>e.flushStoragePool(n)}),title:`Empty this pool and lake, add ${IT(1e3,r)} of permanent Tape Drive capacity, and begin free automatic disk rebuilding`,type:`button`,variant:`prestige`,children:(0,J.jsx)(la,{children:`🗜 Flush Pool`})}):O&&!P&&!N&&!ee?(0,J.jsx)(PT,{"aria-label":`increase the ${r} Data Lake's capacity ×10`,onClick:()=>d({key:`scaleOut`,title:`Scale Out ${r}?`,confirmLabel:`Scale Out`,gain:`Capacity: ${_} → ${Uf(g*m,n)}`,lose:[`Deposits in this lake`],keep:[`Storage Pool disks`,`Power`,`Other lakes`],run:()=>e.doubleDataLakeCapacity(n)}),title:`Empties the lake (${Q(k)} banked) to grow its capacity from ${_} to ${Uf(g*m,n)} — unlocked by completing that array in Storage`,type:`button`,variant:`prestige`,children:(0,J.jsx)(la,{children:`⚡ Scale Out`})}):oe?(0,J.jsxs)(xT,{title:`Time until the next Cell's cost is banked at the current fill speed`,children:[`⏳ `,oe]}):null]}),u?(0,J.jsx)(vT,{$withBar:!0,title:D?`Banked toward the next ${p} (${v})`:`The next ${p} costs more than this lake can hold (${v}) — Scale Out or Flush Pool`,children:ce}):(0,J.jsx)(vT,{$withBar:!0,title:`Currently filled`,children:xf(Xf(ne,n))}),(0,J.jsx)(yT,{role:`progressbar`,"aria-label":`${r} lake fill progress`,"aria-valuenow":A?E:0,"aria-valuemin":0,"aria-valuemax":100,$fill:z})]}),l&&C&&(0,J.jsxs)(OT,{role:`progressbar`,"aria-label":`${r} storage ready for Tape Drives`,"aria-valuenow":Math.floor(T*100)/100,"aria-valuemin":0,"aria-valuemax":1e3,"aria-valuetext":`${Uf(Math.floor(T*100)/100*m,n)} of ${IT(1e3,r)}`,title:`Spend the data already stored on Boosters, or let it fill before consolidating into a Tape Drive`,children:[(0,J.jsx)(kT,{$fill:T/1e3}),(0,J.jsxs)(AT,{children:[Uf(Math.floor(T*100)/100*m,n),` / `,IT(1e3,r)]})]}),l&&!C&&(()=>{let e=A?sm(t,n):0,i=Q(m);return(0,J.jsxs)(OT,{role:`progressbar`,"aria-label":`${r} lake pool — fills its ${i} buffer`,"aria-valuenow":Math.round(e*100),"aria-valuemin":0,"aria-valuemax":100,title:A?`${r} Lake buffer — pool input fills this permanent ${i} buffer first; each full buffer is then moved into a ${i} disk (or consolidated with 9 disks of every smaller size into a larger one)`:`${r} Lake pool — waiting on a ${i} disk to be built in Storage before this can start filling`,children:[(0,J.jsx)(kT,{$fill:e}),(0,J.jsx)(AT,{children:A?`${Q(x)} / ${i} buffer`:`Locked · 0 / ${i}`})]})})(),l&&S&&(!C||w)&&(()=>{let e=lm(t,n),i=w,a=i?`${IT(S.target,r)} Tape Drive`:`${Uf(m*S.target,n)} disk`;return(0,J.jsxs)(`div`,{title:`Moving the full buffer${S.target>1?` and all smaller storage`:``} into one ${a}`,children:[(0,J.jsxs)(jT,{children:[(0,J.jsxs)(`span`,{children:[`→ `,a]}),(0,J.jsxs)(`span`,{children:[Math.round(e*100),`%`]})]}),(0,J.jsx)(yT,{role:`progressbar`,"aria-label":i?`Building a ${a}`:`${r} lake transfer — building a ${a}`,"aria-valuenow":Math.round(e*100),"aria-valuemin":0,"aria-valuemax":100,$fill:e,style:{marginTop:`0.2rem`}})]})})(),l&&ai.filter(e=>(y[e]??0)>0&&(!C||ii.includes(e))).map(e=>{let i=b[e]??0,a=y[e],o=A&&S?.target===e,s=m*e,c=o?lm(t,n):0,l=ii.includes(e),u=l?IT(e,r):Uf(s,n),d=l?`${u} Tape Drive`:`${u} lake disk`;return(0,J.jsxs)(TT,{$tapeDrive:l,children:[l?(0,J.jsxs)(DT,{"aria-hidden":`true`,children:[(0,J.jsx)(`span`,{children:`Tape Drive`}),(0,J.jsx)(`span`,{children:u})]}):(0,J.jsx)(ET,{"aria-hidden":`true`,children:u}),(0,J.jsx)(wT,{role:`group`,"aria-label":l?`${d}s`:`${r} lake ${u} disks`,children:Array.from({length:a},(e,t)=>{let n=t<i,r=!n&&t===i&&o;return(0,J.jsx)(MT,{$full:n,"aria-label":n?`full ${d}`:r?`filling ${d}, ${Math.round(c*100)}%`:`empty ${d}`,children:r&&(0,J.jsx)(NT,{$fill:c})},t)})})]},e)}),l&&(0,J.jsx)(ua,{role:`progressbar`,"aria-label":`${r} lake deposits`,"aria-valuenow":Math.round((h>0?Math.min(1,dm(t,n)/h):0)*100),"aria-valuemin":0,"aria-valuemax":100})]},n)})});return n?(0,J.jsxs)(J.Fragment,{children:[c&&!u&&(0,J.jsx)(FT,{}),m,f]}):(0,J.jsxs)(y7,{"aria-label":`Data Lakes`,children:[m,f]})},zT=K.div`
  position: fixed;
  z-index: 60;
  width: 17rem;
  max-width: calc(var(--tens-fixed-width, 100vw) - 16px);
  box-sizing: border-box;
  max-height: 60vh;
  overflow-wrap: anywhere;
  overflow-y: auto;
  padding: ${e=>e.theme.space.sm} ${e=>e.theme.space.md};
  border: 1px solid ${e=>e.theme.color.border};
  border-radius: ${e=>e.theme.radius.md};
  background: ${e=>e.theme.color.surface};
  box-shadow: ${e=>e.theme.shadow.sm};
  color: ${e=>e.theme.color.text};
  font-size: ${e=>e.theme.type.scale.sm.size};
  line-height: ${e=>e.theme.type.scale.sm.lineHeight};
  text-align: left;

  &:focus {
    outline: none;
  }
`,BT=K.h4`
  margin: 0 0 ${e=>e.theme.space.xs};
  font-family: ${e=>e.theme.font.display};
  font-size: ${e=>e.theme.type.scale.sm.size};
`,VT=K.dl`
  display: grid;
  grid-template-columns: 1fr auto;
  gap: 2px ${e=>e.theme.space.sm};
  margin: 0;

  dt {
    color: ${e=>e.theme.color.textMuted};
  }

  dd {
    margin: 0;
    text-align: right;
    font-variant-numeric: tabular-nums;
    font-weight: 600;
  }
`,HT=K.p`
  margin: ${e=>e.theme.space.xs} 0 0;
  color: ${e=>e.theme.color.textMuted};
`,UT=8,WT=6,GT=({anchorRef:e,id:t,onClose:n,title:r,rows:i,note:a})=>{let o=(0,W.useRef)(null),[s,c]=(0,W.useState)(null);return(0,W.useLayoutEffect)(()=>{let t=e.current?.getBoundingClientRect();if(!t)return;let n=o.current?.offsetHeight??0,r=o.current?.offsetWidth??0,i=window.innerHeight-UT-n,a=t.bottom+WT,s=t.top-WT-n,l=a<=i||s<UT?Math.max(UT,Math.min(a,i)):s,u=document.body.clientWidth||window.innerWidth,d=u-t.right,f=Math.max(UT,u-r-UT),p=Math.max(UT,Math.min(d,f));c(e=>e?.top===l&&e?.right===p?e:{top:l,right:p})}),(0,W.useLayoutEffect)(()=>{let t=o.current,n=e.current;return t?.focus({preventScroll:!0}),()=>{t?.contains(document.activeElement)&&n?.focus({preventScroll:!0})}},[e]),(0,W.useEffect)(()=>{let t=e=>o.current?.contains(e),r=r=>{!t(r.target)&&!e.current?.contains(r.target)&&n()},i=e=>{t(e.target)||n()},a=e=>{e.key===`Escape`&&n()};return document.addEventListener(`pointerdown`,r,!0),document.addEventListener(`wheel`,i,{capture:!0,passive:!0}),document.addEventListener(`touchmove`,i,{capture:!0,passive:!0}),document.addEventListener(`scroll`,i,!0),document.addEventListener(`keydown`,a),window.addEventListener(`resize`,n),()=>{document.removeEventListener(`pointerdown`,r,!0),document.removeEventListener(`wheel`,i,{capture:!0}),document.removeEventListener(`touchmove`,i,{capture:!0}),document.removeEventListener(`scroll`,i,!0),document.removeEventListener(`keydown`,a),window.removeEventListener(`resize`,n)}},[e,n]),(0,L1.createPortal)((0,J.jsxs)(zT,{ref:o,id:t,role:`dialog`,"aria-label":r,tabIndex:-1,style:s??{top:0,right:UT,opacity:0},onClick:e=>e.stopPropagation(),children:[(0,J.jsx)(BT,{children:r}),(0,J.jsx)(VT,{children:i.map(({label:e,value:t})=>(0,J.jsxs)(`div`,{style:{display:`contents`},children:[(0,J.jsx)(`dt`,{children:e}),(0,J.jsx)(`dd`,{children:t})]},e))}),a&&(0,J.jsx)(HT,{children:a})]}),document.body)},KT=K.section`
  --mission-accent: ${e=>e.theme.color.accent};
  width: 100%;
  min-width: 0;
  box-sizing: border-box;
  display: grid;
  gap: 0.3rem;
  padding: 0.48rem 0.65rem;
  border: 1px solid ${e=>e.theme.color.borderStrong};
  border-radius: 0.65rem;
  background: ${e=>e.theme.color.surface};
  background:
    linear-gradient(112deg, color-mix(in srgb, var(--mission-accent) 13%, transparent), transparent 65%),
    ${e=>e.theme.color.surface};
  color: ${e=>e.theme.color.text};
  font-variant-numeric: tabular-nums;
  overflow-wrap: anywhere;

  p { margin: 0; }
`,qT=K.div`
  display: grid;
  grid-template-columns: auto minmax(0, 1fr) auto;
  align-items: baseline;
  gap: 0.42rem;

  h2 { margin: 0; font: 700 0.93rem/1.2 ${e=>e.theme.font.display}; }
`,JT=K.span`
  display: grid;
  place-items: center;
  width: 1.25em;
  height: 1.25em;
  align-self: center;
  color: var(--mission-accent);

`,YT=K.p`
  color: ${e=>e.theme.color.textMuted};
  font-size: 0.81rem;
  line-height: 1.33;
`,XT=K.span`
  white-space: nowrap;
  font: 600 0.72rem/1.2 ${e=>e.theme.font.mono};
`,ZT=K.div`
  height: 0.34rem;
  border-radius: 0.12rem;
  background: ${e=>e.theme.color.borderStrong};
  overflow: hidden;
  /* Ten visible segments; the actual fill stays continuous and exact. */
  mask-image: repeating-linear-gradient(to right, #000 0 calc(10% - 2px), transparent calc(10% - 2px) 10%);

  &::before {
    content: '';
    display: block;
    width: var(--mission-progress);
    height: 100%;
    background: var(--mission-accent);
  }
`,QT=K(YT)`
  display: flex;
  align-items: baseline;
  gap: 0.35rem;
`,$T=K.dl`
  display: flex;
  flex-wrap: wrap;
  gap: 0.2rem 0.8rem;
  margin: 0;
  color: ${e=>e.theme.color.textMuted};
  font-size: 0.75rem;
  line-height: 1.25;

  > div { display: flex; gap: 0.3rem; align-items: baseline; min-width: 0; }
  dd { margin: 0; min-width: 0; }
  dt {
    flex: none;
    font: 700 0.66rem/1.2 ${e=>e.theme.font.mono};
    text-transform: uppercase;
  }
`,eE=({label:e,step:t})=>t&&(0,J.jsxs)(`div`,{children:[(0,J.jsx)(`dt`,{children:e}),(0,J.jsxs)(`dd`,{children:[t.title,t.value&&` · ${t.value}`]})]}),tE=({mission:e,onContinue:t,continueLabel:n,onShown:r})=>{let i=(0,W.useId)(),a=e?.id;if((0,W.useEffect)(()=>{a&&r?.(a)},[a,r]),!e)return null;let{now:o,next:s,later:c}=e,l=o.progress,u=l?Math.max(0,Math.min(l.current,l.target)):0,d=l&&`${X(u)} / ${X(l.target)}`,f=l&&`${d} ${l.unit}`,p=e=>e&&e.title!==o.title&&e.title!==o.action,m=p(s),h=p(c)&&(!m||s.title!==c.title||s.value!==c.value);return(0,J.jsxs)(KT,{"aria-label":`Current mission`,children:[(0,J.jsxs)(qT,{children:[(0,J.jsx)(JT,{"aria-hidden":`true`,children:(0,J.jsx)(`svg`,{width:`100%`,height:`100%`,viewBox:`0 0 20 20`,fill:`none`,stroke:`currentColor`,strokeWidth:`1.5`,children:(0,J.jsx)(`path`,{d:`M10 2 18 10 10 18 2 10Z M10 6.5 13.5 10 10 13.5 6.5 10Z`})})}),(0,J.jsx)(`h2`,{id:i,children:o.title}),l&&(0,J.jsx)(XT,{"aria-hidden":`true`,children:d})]}),l&&(0,J.jsx)(ZT,{role:`progressbar`,"aria-label":l.label,"aria-labelledby":l.label?void 0:i,"aria-valuemin":0,"aria-valuemax":l.target,"aria-valuenow":u,"aria-valuetext":f,style:{"--mission-progress":`${l.target>0?100*u/l.target:0}%`}}),o.hint&&o.hint!==o.title&&(0,J.jsx)(YT,{children:o.hint}),o.tip&&(0,J.jsxs)(QT,{children:[(0,J.jsx)(`span`,{"aria-hidden":`true`,children:`⚡`}),(0,J.jsx)(`span`,{children:o.tip})]}),(m||h)&&(0,J.jsxs)($T,{children:[m&&(0,J.jsx)(eE,{label:`Next`,step:s}),h&&(0,J.jsx)(eE,{label:`Later`,step:c})]}),t&&(0,J.jsx)(aa,{type:`button`,variant:`primary`,onClick:t,children:o.action??n})]})},nE=e=>e>=8192?`1 KiB`:`${X(e/8)} B`,rE=`game`,iE=`foundry`,aE=(e,t)=>Math.max(0,(e.purchaseLevels?.[t.id]??1)-1),oE=(e,t,n)=>({current:Math.min(e,t),target:t,unit:n}),sE=(e,t,n,r,i)=>({id:e,page:t,now:n,next:r,later:i}),cE=e=>Math.max(0,Math.ceil(Math.log2(Kr/Math.max(e,8))/Math.log2(2))),lE=cE(8),uE=e=>oE(lE-cE(e),lE,`steps to 1 KiB`),dE=()=>sE(`openFactory`,rE,{title:`First disk ready`,action:`Open the Factory`}),fE=e=>{let{intro:t}=e,n=t.capacity;if(n>=8192)return sE(`buildFirstDisk`,iE,{title:`Build your first disk`,hint:t.diskBuildQueued||t.diskBuild?`Your Storage Pool is funding the first disk.`:`Tap Provision Disk to build a 1 KB disk.`});let r=Math.min(n*2,Kr),i=t.capacityUpgradeQueued?`Capacity upgrade running.`:t.speedUpgradeQueued?`Finish the Bitrate upgrade, then upgrade Capacity.`:`Tap ${bu(t)?`Upgrade`:`Upgrade Capacity`}.`;return sE(`growStream`,iE,{title:`Grow the Data Stream to ${nE(r)}`,hint:i,tip:Ud(e)?`Upgrade Bitrate to finish Capacity upgrades faster.`:void 0,progress:uE(n)},r===8192?{title:`Build your first disk`}:{title:`Reach 1 KiB to unlock Storage Pools`,value:`${nE(n)} / 1 KiB`})},pE=`reboot`,mE=`firstPurge`,hE=`purge`,gE=new Set([pE,mE,hE]),_E=95,vE=e=>`Unlock the ${e.symbol} tier`,yE=e=>{let t=e.intro;if(!t||Z(e))return null;if(!t.mainGameUnlocked){if(!t.byteCreated){if(!(t.bits>0||e.achievements?.counters?.pings>0))return null;let n=t.bits>=8;return sE(n?`compileByte`:`collectBits`,iE,{title:n?`Compile your first Byte`:`Collect 8 bits`,hint:n?`Compile starts a generator that makes bits automatically.`:`Each Ping adds 1 bit. Fill the Byte Generator, then Compile.`,progress:oE(t.bits,8,`bits`)})}return fE(e)}if(Lo(e)&&!xE(e,pE))return sE(pE,`hyperscale`,{title:(e.era?.count??0)>0?`Reboot again`:`Make your first Reboot`,hint:`Open Hyperscale to review what carries over before you Reboot.`,action:`Go to Hyperscale`});if(!wl(e)&&!Ly(e,`factory`)&&!lc(e)&&!(e.era?.count>0))return dE();let n=lc(e)>0||(e.era?.count??0)>0,r=El(e.resources?.base??0),i=n&&!Co(e)&&(e.purge?.points??0)>=10?{title:`Unlock Compute`,value:`${X(e.purge?.points??0)} / 100 PP`}:void 0;if(wl(e))return n?sE(hE,rE,{title:`Purge`,hint:`Use Purge to earn Purge Points and restart the Factory.`},void 0,i):sE(mE,rE,{title:`Make your first Purge`,hint:`Use Purge to restart Factory production and earn Purge Points.`},void 0,i);if(!fl(e)&&r>=_E)return sE(n?hE:`googol`,rE,{title:n?`Reach a googol to Purge`:`Reach a googol`,hint:`Build more levels and upgrade Accelerate to push the balance higher.`,progress:oE(r,100,`powers of ten`)},n?{title:`Purge`}:void 0,i);let a=Tl(e),o=q.filter(a),s=q[0],c=tl(e),l=nl(e),u=aE(e,c),d=fo(e),f={...oE(o.length,q.indexOf(d)+1,`tiers open now`),label:`Factory tier roadmap`},p=a(d),m=c===d?void 0:q[q.indexOf(c)+1],h=m&&!a(m)?m:void 0,g=al(e),_=rl(e),v=aE(e,d),y=!xE(e,`scaleUp`),b=!xE(e,`overclock`),x=y?{title:`Scale Up`}:void 0,S=b?{title:`Overclock`,value:`${X(Math.min(v,_))} / ${X(_)} ${d.symbol} levels`}:void 0,C=!n&&p&&g!==null&&r>=90?{title:`Reach a googol`,value:`10^${r} / 10^100 Bytes`}:void 0,w=!Ly(e,`power`)&&!Oc(e,{kind:`powerPageUnlocked`})&&t.capacity>=Jr/2&&t.capacity<Jr,T=C??i??(w?{title:`Unlock Power with one more Capacity upgrade in Foundry`}:void 0);if(!hc(e))return sE(`growFactory`,rE,{title:`Grow the Factory`,hint:aE(e,s)===0?`Tap Buy on KB to build your first level.`:`Build up the KB tier.`,progress:f},{title:`Complete 2 KB levels`},T);if(b&&p&&v>=_)return sE(`overclock`,rE,{title:`Overclock`,hint:`Use Overclock to strengthen Accelerate for the next climb.`,progress:f},void 0,T);let E=h?`unlock:${h.id}`:`scaleUp`;if(a(c)&&u>=l&&!xE(e,E)){let e=h?`Scale Up restarts the Factory. Rebuild ${c.symbol} to open ${h.symbol}.`:`Use Scale Up to boost Factory production.`;return sE(E,rE,{title:h?vE(h):`Scale Up`,hint:e,progress:f},p?S:void 0,T)}if(!a(c)&&!(p&&g===null)){let t=o.at(-1),r=q[q.indexOf(t)+1]??c,i=`unlock:${r.id}`;if(!xE(e,i)){let a=!n&&g===null&&e.scaleUpCount===1&&t===s;return sE(i,rE,{title:vE(r),hint:a?`Rebuild 2 KB levels to open MB.`:`Rebuild ${t.symbol} to open ${r.symbol}.`,progress:f},void 0,T)}}return b&&p&&(g===null||!y)?sE(`prepareOverclock`,rE,{title:`Prepare for Overclock`,hint:`Build ${d.symbol} levels.`,progress:f},S,T):sE(h?`unlock:${h.id}`:`prepareScaleUp`,rE,{title:h?vE(h):`Grow the Factory`,hint:`Build ${c.symbol} levels.`,progress:f},x,T)},bE=e=>e===`prepareScaleUp`?`scaleUp`:e===`prepareOverclock`?`overclock`:e,xE=(e,t)=>{if(t===pE)return(e.era?.count??0)>=10;if(t===hE||t===mE||t===`googol`)return lc(e)>=10;let n=bE(t);return uc(n)?dc(e,n)>=10:e.guides?.missions?.done?.[t]===!0},SE=e=>{let t=yE(e);return t&&!xE(e,t.id)?t:null},CE=e=>t=>{let n=t.guides??{},{active:r,done:i={}}=n.missions??{};if(!e||gE.has(e)||r===e||i[e]===!0)return t;let a=uc(bE(e)),o=r&&!uc(bE(r));return a&&!o?t:{...t,guides:{...n,missions:{...a?{}:{active:e},done:o?{...i,[r]:!0}:i}}}},wE=K.div`
  overflow: hidden;
  margin: 0.3rem 0;
  border: 1px solid ${e=>e.theme.color.border};
  border-radius: ${e=>e.theme.radius.sm};
  font-size: 0.75rem;
`,TE=K.div.attrs(ia)`
  box-sizing: border-box;
  display: grid;
  grid-template-columns: minmax(0, 1fr) auto minmax(0, 1fr);
  align-items: center;
  min-height: 3rem;
  gap: 0.35rem;
  padding: 0.3rem 0.55rem;
  ${ra}
`,EE=K.span`
  justify-self: end;
  color: ${e=>e.theme.color.text};
  text-align: right;
  line-height: 1.2;
`,DE=K.div.attrs(ia).attrs(e=>({$progressColor:e.theme.color.accent}))`
  position: relative;
  box-sizing: border-box;
  min-height: 3rem;
  border-top: 1px solid ${e=>e.theme.color.border};
  ${ra}
`,OE=K.div`
  position: absolute;
  inset: 0;
  display: grid;
  grid-template-columns: repeat(${e=>e.$total}, minmax(0, 1fr));

  > span:not(:last-child) {
    box-shadow: inset -1px 0 ${e=>e.theme.color.border};
  }
`,kE=K.strong`
  justify-self: center;
  font-family: ${e=>e.theme.font.display};
  font-size: ${e=>e.theme.type.scale.md.size};
  font-variant-numeric: tabular-nums;
`,AE=K(kE)`
  position: absolute;
  inset: 0;
  display: grid;
  place-content: center;
`,jE=(e,t,n,r)=>{let{intro:i}=e;if((i.disksBuiltTotal?.[n]??0)<=(i.disks?.[n]??0))return yd(e,t)<n?{label:`Waiting for pool capacity`,fill:0,priority:0}:{label:`Preparing next disk`,fill:0,priority:0};let a=up(e,n);if(a){if(a.segmentsCollected>=10)return{label:`Filling from write cache`,fill:hp(a),priority:3};let n=fp(a),r=xd(e,t)>Id(e,t),i=n.some(t=>!Lp(e,t.size));return{label:r||i?`Filling from write cache`:n.length?`Waiting for Factory demand to clear`:`Waiting for staging`,fill:((a.segmentsCollected??0)+mp(a))/10,priority:r||i?3:2}}if(n!==r)return{label:`Preparing next disk`,fill:0,priority:0};let o=kp(e,n),s=i.diskCache?.[n]??0;if(o){let t=Mp(e,n);return{label:t?`Waiting for Factory demand to clear`:`Filling from read cache`,fill:jp(o),priority:t?2:3}}if(s>=n&&Lp(e,n))return{label:`Waiting for Factory demand to clear`,fill:1,priority:2};let c=xd(e,t)>0;return{label:c?`Filling read cache`:`Waiting for staging`,fill:s/n,priority:c?3:2}},ME=({poolIndex:e,state:t})=>{let n=Ku(t,e);if(!n)return null;let{readSize:r,remainingSizes:i,restored:a,total:o}=n,s=i.map(n=>({size:n,...jE(t,e,n,r)})).reduce((e,t)=>!e||t.priority>e.priority?t:e,null),c=Math.min(100,Math.max(0,Math.floor(s.fill*100)||0)),l=`${Uf(s.size,e)} disk`;return(0,J.jsxs)(wE,{"aria-label":`Pool Flush recovery`,role:`region`,children:[(0,J.jsxs)(TE,{role:`progressbar`,"aria-label":s.label,"aria-valuenow":c,"aria-valuetext":`${c}% for ${l}`,"aria-valuemin":0,"aria-valuemax":100,$progress:c,children:[(0,J.jsx)(`strong`,{children:l}),(0,J.jsxs)(kE,{"aria-hidden":`true`,children:[c,`%`]}),(0,J.jsx)(EE,{children:s.label})]}),(0,J.jsxs)(DE,{role:`progressbar`,"aria-label":`Disks restored`,"aria-valuemax":o,"aria-valuemin":0,"aria-valuenow":a,"aria-valuetext":`${a} of ${o} disks restored`,$progress:a/o*100,children:[(0,J.jsx)(OE,{$total:o,"aria-hidden":`true`,children:Array.from({length:o},(e,t)=>(0,J.jsx)(`span`,{},t))}),(0,J.jsxs)(AE,{"aria-hidden":`true`,children:[a,`/`,o]})]})]})},NE=K.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: ${e=>e.theme.space.md};
  width: 100%;
  max-width: 480px;
  margin: 0 auto;
  padding: var(--tens-grouped-page-gap, var(--tens-phone-page-top, calc(1.25rem + env(safe-area-inset-top))))
    ${e=>e.theme.space.md} ${e=>e.theme.space.lg};
  color: ${e=>e.theme.color.text};

  ${e=>e.$tabletSinglePage&&G`
    /* Keep portrait comfortable to read and leave narrow or split panes on the
       compact layout. Width is measured inside the rail/safe-area, not at the screen. */
    @container game-pane (min-width: 640px) {
      max-width: 620px;
    }

    @media (orientation: landscape) {
      @container game-pane (min-width: 900px) {
        align-items: start;
        box-sizing: border-box;
        display: grid;
        grid-template-columns: repeat(${e.$multiplePools?2:1}, minmax(0, 1fr));
        gap: 0.8rem;
        max-width: min(970px, calc(100% - 3rem));
        padding-inline: 0;

        > * {
          grid-column: 1 / -1;
          min-width: 0;
        }

        /* The cards SidePanelTop keeps in the page's column span it, as before. */
        > [data-side-panel-top-slot] > * > * {
          grid-column: 1 / -1;
          min-width: 0;
        }

        ${e.$multiplePools&&G`
          > [data-foundry-pool] {
            grid-column: auto;
          }
        `}
      }
    }
  `}
`,PE=K.p`
  grid-area: 1 / 2 / ${e=>e.$bonusActive?2:-1} / 3;
  min-width: 0;
  margin: 0;
  font-family: ${e=>e.theme.font.display};
  font-size: ${e=>e.$bonusActive?e.theme.type.scale.md.size:e.theme.type.scale.xl.size};
  line-height: 1;
  font-weight: 700;
  text-align: center;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  text-shadow: 0 0 2px ${e=>e.theme.color.surface};

  @container game-pane (max-width: 360px) {
    ${e=>e.$bonusActive&&G`font-size: ${e.theme.type.scale.sm.size};`}
  }
`,FE=K.button`
  position: relative;
  width: 100%;
  aspect-ratio: 5 / 2;
  border: 1.5px solid ${e=>e.theme.color.accent};
  border-radius: ${e=>e.theme.radius.lg};
  background: ${e=>e.theme.color.surfaceSunken};
  color: ${e=>e.disabled?e.theme.color.disabled:e.theme.color.accent};
  font-family: ${e=>e.theme.font.display};
  font-size: ${e=>e.theme.type.scale.xl.size};
  font-weight: 700;
  cursor: pointer;
  transition: filter 0.15s ease, transform 0.05s ease;

  &:hover:not(:disabled):not([aria-disabled='true']) {
    filter: brightness(1.2);
  }

  &:active:not(:disabled):not([aria-disabled='true']) {
    transform: scale(0.98);
  }

  &:focus-visible {
    outline: 2px solid ${e=>e.theme.color.accent};
    outline-offset: 2px;
  }

  &:disabled {
    cursor: not-allowed;
  }
`,IE=({theme:e})=>G`
  border: 1.5px solid color-mix(in srgb, ${e.color.borderStrong} 65%, ${e.color.text});
  box-shadow: ${e.shadow.md};
`,LE=({theme:e})=>`color-mix(in srgb, ${e.color.surfaceSunken} 45%, ${e.color.surface})`,RE=K.div`
  display: flex;
  flex-direction: column;
  gap: ${e=>e.theme.space.sm};
  width: 100%;
  padding: ${e=>e.theme.space.sm} 0.5rem 0.5rem;

  ${e=>G`
  button {
    background-color: ${LE(e)};
    border-width: 1px;
    border-color: color-mix(in srgb, currentColor 45%, transparent);
  }
`}
`,zE=K(y7)`
  width: 100%;
  padding: 0;
  overflow: hidden;
  ${IE}
  ${e=>e.$showDiskPasses&&G`gap: 0;`}

  button {
    background-color: ${LE};
    border: 0;
    border-radius: 0;
    min-block-size: ${e=>e.$showDiskPasses?`3rem`:`auto`};
  }
`,BE=K.p`
  margin: 0;
  padding: 0.42rem 0.68rem;
  color: ${e=>e.theme.color.textMuted};
  font-size: 0.78rem;
  line-height: 1.35;
  border-top: 1px solid ${e=>e.theme.color.border};
`,VE=e=>{if(!Number.isFinite(e))return`—`;let t=Math.max(1,Math.ceil(e)),n=Math.floor(t/86400);return n>0?`${n}d ${Math.floor(t%86400/3600)}h`:eu(t)},HE=(e,t,n,r)=>Ba(e,t,t,n,r),UE=(e,t,n,r)=>{if(!(n>0))return 1/0;let i=Math.max(0,e-t);return i===0?e/n:r>0?Math.max(e/n,i/r):1/0},WE=(e,t,n,r)=>{let i=HE(e,t,n,r);return i===null?null:VE(i)},GE=K.div`
  display: flex;
  gap: ${e=>e.theme.space.sm};
  width: 100%;

  > button {
    flex: 1;
    min-width: 0;
  }
`,KE=K.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 2px;
  min-width: 0;
`,qE=Mn`
  from { clip-path: inset(0 100% 0 0); }
  to { clip-path: inset(0 0 0 0); }
`,JE=K.span`
  display: inline-block;
  animation: ${qE} 1.2s steps(4, jump-none) infinite;
  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }
`,YE=K.div`
  display: grid;
  grid-template-columns: minmax(0, 1fr) auto minmax(0, 1fr);
  grid-template-rows: auto auto;
  column-gap: ${e=>e.theme.space.md};
  width: 100%;
  min-width: 0;
  text-align: left;
`,XE=K.span`
  grid-column: 1;
  grid-row: 1;
  align-self: start;
  justify-self: start;
  font-family: ${e=>e.theme.font.display};
  font-size: ${e=>e.theme.type.scale.sm.size};
  line-height: ${e=>e.theme.type.scale.sm.lineHeight};
  font-weight: 700;
  max-width: 100%;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
`,ZE=K.span`
  grid-column: 1;
  grid-row: 2;
  align-self: end;
  justify-self: start;
  font-size: 0.7rem;
  font-weight: 500;
  opacity: 0.85;
  font-variant-numeric: tabular-nums;
  max-width: 100%;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  @container game-pane (max-width: 360px) {
    font-size: 0.62rem;
  }
`,QE=K.span`
  grid-column: 2;
  grid-row: 1 / span 2;
  align-self: center;
  justify-self: center;
  font-family: ${e=>e.theme.font.display};
  /* Same size as the Data Lake's filled balance (LakeFilledText). */
  font-size: ${e=>e.theme.type.scale.lg.size};
  /* Like the pool/stream balance, the figure must not make the tile taller than its two text rows. */
  line-height: 1;
  font-weight: 700;
  font-variant-numeric: tabular-nums;
  @container game-pane (max-width: 360px) {
    font-size: ${e=>e.theme.type.scale.md.size};
  }
`,$E=K.span`
  grid-column: 3;
  grid-row: 2;
  align-self: end;
  justify-self: end;
  font-size: 0.7rem;
  font-weight: 500;
  opacity: 0.85;
  font-variant-numeric: tabular-nums;
  white-space: nowrap;
`,eD=K.span`
  grid-column: 3;
  grid-row: 1;
  justify-self: end;
  font-size: ${e=>e.theme.type.scale.sm.size};
  font-weight: 600;
  font-variant-numeric: tabular-nums;
  white-space: nowrap;
`,tD=K(yT)`
  margin-top: 0;
`,nD=K.span`
  font-size: 0.75em;
  font-weight: 500;
  opacity: 0.85;
  max-width: 100%;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
`,rD=K(y7)`
  width: 100%;
  gap: 0;
  padding: 0;
  overflow: hidden;
  ${IE}
  ${e=>e.$boosted&&pw}
`,iD=K(y7)`
  width: 100%;
  display: grid;
  align-items: stretch;
  padding:0;
  gap:0;
  overflow:hidden;
  ${IE}
  ${e=>e.$boosted&&pw}
  & > * {min-width:0}
  & > :first-child {border:0;border-radius:0;box-shadow:none;background:none}
  & > :not(:first-child) {border-top:1px solid ${e=>e.theme.color.border}}
  ${e=>e.$selected&&G`border-color:${e=>e.theme.color.accent};`}
`,aD=K.section`
  display:flex;
  flex-direction:column;
  padding:${e=>e.$power?`.35rem .75rem .5rem`:`.55rem .75rem`};
  gap:.4rem;
  min-width:0;
`,oD=K.div`
  padding: calc(0.6rem - 1px) 0.75rem 0.6rem;
  border-top: 1px solid ${e=>e.theme.color.border};
  &:empty {
    display: none;
  }
`,sD=K.div`
  display: flex;
  flex-direction: column;
  gap: ${e=>e.theme.space.sm};
  padding: ${e=>e.theme.space.sm} 0.5rem 0.5rem;
`,cD=K.div`
  ${e=>e.$panel?G`padding-top: ${e.theme.space.xs};`:G`display: contents;`}
`,lD=K(y7)`
  width: 100%;
  gap: 0;
  padding: 0;
  overflow: hidden;
  ${IE}
  ${e=>e.$boosted&&pw}

  > :first-child {
    border-bottom-left-radius: 0;
    border-bottom-right-radius: 0;
  }
`,uD=K.button`
  position: absolute;
  inset: 0;
  z-index: 0;
  width: 100%;
  margin: 0;
  padding: 0;
  border: 0;
  border-radius: inherit;
  background: transparent;
  cursor: pointer;

  transition: background 0.15s ease;

  &:hover:not(:disabled) {
    background: color-mix(in srgb, currentColor 10%, transparent);
  }

  &:active:not(:disabled) {
    background: color-mix(in srgb, currentColor 18%, transparent);
  }

  &:focus-visible {
    outline: 2px solid ${e=>e.theme.color.accent};
    outline-offset: 2px;
  }

  &:disabled {
    cursor: not-allowed;
  }
`,dD=K.div`
  position: relative;
  z-index: 1;
  width: 100%;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.15rem;
  pointer-events: none;
`,fD=K.button`
  display: flex;
  align-items: baseline;
  gap: ${e=>e.theme.space.xs};
  margin: 0;
  padding: 0;
  border: 0;
  background: transparent;
  color: inherit;
  font: inherit;
  cursor: pointer;
  pointer-events: auto;
  border-radius: ${e=>e.theme.radius.sm};

  &:focus-visible {
    outline: 2px solid ${e=>e.theme.color.accent};
    outline-offset: 2px;
  }
`,pD=K.div`
  display: grid;
  grid-template-columns: minmax(0, 1fr) fit-content(42%) minmax(0, 1fr);
  grid-template-rows: minmax(1.25rem, auto) auto;
  align-items: center;
  column-gap: ${e=>e.theme.space.xs};
  row-gap: 0.15rem;
  width: 100%;

  > h3 {
    grid-area: 1 / 1;
    min-width: 0;

    > button, > span {
      min-width: 0;
      max-width: 100%;
    }
  }

  > button {
    grid-area: 1 / 3;
    max-width: 100%;
    overflow: hidden;
    text-overflow: ellipsis;
  }

  @container game-pane (max-width: 360px) {
    column-gap: 0.125rem;
  }
`,mD=K.h3`
  display: flex;
  align-items: baseline;
  gap: ${e=>e.theme.space.xs};
  margin: 0;
  min-width: 0;
  font-family: ${e=>e.theme.font.display};
  font-size: ${e=>e.theme.type.scale.sm.size};
  line-height: ${e=>e.theme.type.scale.sm.lineHeight};
  font-weight: 700;
  color: ${e=>e.theme.color.text};
`,hD=K.span`
  flex-shrink: 0;
`,gD=K(K.span`
  flex-shrink: 0;
  margin-left: auto;
  font-size: ${e=>e.theme.type.scale.sm.size};
  font-weight: 600;
  color: ${e=>e.$color??e.theme.color.textMuted};
  font-variant-numeric: tabular-nums;
  white-space: nowrap;
`).attrs({as:`button`,type:`button`})`
  margin: 0 0 0 auto;
  padding: 0;
  border: 0;
  background: transparent;
  font-family: inherit;
  line-height: inherit;
  cursor: pointer;
  pointer-events: auto;
  border-radius: ${e=>e.theme.radius.sm};

  &:focus-visible {
    outline: 2px solid ${e=>e.theme.color.accent};
    outline-offset: 2px;
  }
`,_D=K.div.attrs(ia)`
  width: 100%;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.3rem;
  padding: 0.6rem 0.75rem;
  border: 0;
  border-radius: ${e=>e.theme.radius.sm};
  color: ${e=>e.theme.color.text};
  ${ra}
  background-color: ${LE};
`,vD=K(_D)`
  position: relative;
`,yD=K(_D)`
  align-items: stretch;
  padding-top: calc(0.6rem - 1px);
  border-top: 1px solid ${e=>e.theme.color.border};
  border-radius: 0;
`,bD=K.div`
  position: absolute;
  inset: 0;
  display: flex;
  pointer-events: none;

  > span {
    flex: 1 1 0;
    box-shadow: inset -2px 0 ${e=>e.theme.color.surfaceSunken};
  }

  > span:last-child {
    box-shadow: none;
  }
`,xD=K(_D).attrs(e=>({$progressColor:e.theme.color.accent}))`
  position: relative;
  min-block-size: 3rem;
  box-sizing: border-box;
  display: grid;
  place-items: center;
  border-top: 1px solid ${e=>e.theme.color.border};
  border-radius: 0;
  padding-block: 0.35rem;

  > strong {
    position: relative;
    font-family: ${e=>e.theme.font.display};
    font-size: ${e=>e.theme.type.scale.lg.size};
    line-height: 1;
    font-variant-numeric: tabular-nums;

    @container game-pane (max-width: 360px) {
      font-size: ${e=>e.theme.type.scale.md.size};
    }
  }
`,SD=K(_D)`
  position: relative;
  border-bottom-left-radius: 0;
  border-bottom-right-radius: 0;
`,CD=(e,t,n,r=!0)=>{let i=uf(t,n),a=i&&e>0&&e<i.divisor?uf(e,n):i;return r?yf(e,a):_f(e,a)},wD=(e,t,n=``)=>{let r=uf(e,!0);return`${bf(e/r.divisor)} → ${bf(t/r.divisor)} ${r.symbol}${n}`},TD=(e,t)=>_f(e,uf(e,t)),ED=5e3,DD=e=>/^[\d,]+(\.0+)?(\s|$)/.test(e),OD=e=>{let[t,n]=(0,W.useState)(null),[r,i]=(0,W.useState)(0);return(0,W.useEffect)(()=>{let e=()=>i(e=>e+1);return window.addEventListener(`pointerdown`,e),window.addEventListener(`keydown`,e),()=>{window.removeEventListener(`pointerdown`,e),window.removeEventListener(`keydown`,e)}},[]),(0,W.useEffect)(()=>{if(n(null),!DD(e))return;let t=setTimeout(()=>n(e),ED);return()=>clearTimeout(t)},[e,r]),t===e},kD=({bits:e,capacity:t,poolIndex:n,bonusActive:r,fullForDisplay:i})=>{let a=i?Uf(t,n):Zf(e,n),o=OD(a)&&!i?Xf(e,n):a;return(0,J.jsx)(PE,{$bonusActive:r,children:o})},AD=e=>Math.min(100,Math.max(0,e)),jD=8,MD=K.div`
  display: grid;
  grid-area: 2 / 1 / 3 / -1;
  grid-template-columns: 1fr 40% 1fr;
  align-items: center;
  gap: ${e=>e.theme.space.sm};
  width: 100%;
  font-size: 0.7rem;
  font-variant-numeric: tabular-nums;

  ${e=>!e.$hasBonus&&G`
    display: contents;

    > span {
      grid-row: 2;
      min-width: 0;
      white-space: normal;
      overflow-wrap: anywhere;
      line-height: 1.1;
    }

    > :first-child {
      grid-column: 1;
    }
  `}
`,ND=K.span`
  justify-self: start;
  text-align: left;
  color: ${e=>e.theme.color.textMuted};
  white-space: nowrap;
`,PD=K.span`
  justify-self: end;
  font-weight: 600;
  color: ${e=>e.theme.color.warn};
  white-space: nowrap;
`,FD=K.span`
  grid-column: 3;
  justify-self: end;
  text-align: right;
  color: ${e=>e.theme.color.textMuted};
  white-space: nowrap;
`,ID=K.div`
  position: relative;
  min-width: 0;
  height: ${jD}px;
  border-radius: ${e=>e.theme.radius.pill};
  background: transparent;
  overflow: hidden;
`,LD=K(K.div`
  position: absolute;
  top: 0;
  bottom: 0;
  left: 50%;
  transform: translateX(-50%);
  width: ${e=>e.$widthPercent}%;
  border-radius: inherit;
  background: ${e=>e.theme.color.accent};
`)`
  background: ${e=>e.theme.color.warn};
`,RD=K.span`
  filter: drop-shadow(0 0 1px rgba(0, 0, 0, 0.85));
`,zD=({capacityText:e,bonusPercent:t=0,ariaLabel:n,timeLeftText:r=null,bufferNoun:i=`buffer`})=>{let a=Math.min(100,Math.max(0,t)),o=a>0;return(0,J.jsxs)(MD,{$hasBonus:o,children:[(0,J.jsxs)(ND,{children:[(0,J.jsx)(Aw,{children:`📦`}),e]}),o&&(0,J.jsx)(ID,{role:`progressbar`,"aria-label":`${n} ping bonus`,"aria-valuenow":Math.round(a),"aria-valuetext":`+${Math.round(a)}%`,"aria-valuemin":0,"aria-valuemax":100,children:(0,J.jsx)(LD,{$widthPercent:a/100*100})}),o&&(0,J.jsxs)(PD,{children:[`+`,Math.round(a),`% `,(0,J.jsx)(RD,{children:`👆`})]}),!o&&r&&(0,J.jsxs)(FD,{title:`Estimated time until this ${i} is full, following the fill multiplier and assuming nothing else draws from it`,children:[`⏳ `,r]})]})},BD=[[10,[229,72,77]],[100,[59,130,246]],[1e3,[48,164,108]]],VD=e=>{let t=BD.length-1;if(e<=BD[0][0])return`rgb(${BD[0][1].join(`,`)})`;if(e>=BD[t][0])return`rgb(${BD[t][1].join(`,`)})`;let n=BD.findIndex(([t])=>e<=t),[r,i]=BD[n-1],[a,o]=BD[n],s=Math.log(e/r)/Math.log(a/r);return`rgb(${i.map((e,t)=>Math.round(e+(o[t]-e)*s)).join(`,`)})`},HD=e=>{let{intro:t}=e,n=Lf(e),r=Pf(e);return r&&!t.diskBuild&&!Ff(e)&&!n?Vu(Rf(e)):t.diskBuild?Vu(t.diskBuild.size):t.diskBuildQueued&&!n&&!r?Vu(Nf(e)):null},UD=e=>{let t=e.intro;return Math.max(0,...ei.map((e,n)=>(t[e]??0)>0?n+1:0),...Yr.map(({autoFlagField:n},r)=>t[n]||mh(e,n)>0?r+2:0),...dg(t).flatMap(e=>e.queue))},WD=(e,t)=>{let n=e.filter(e=>e.queue[0]>=t),r=e.some(e=>e.queue[0]!==t&&e.queue.includes(t));return[n.length>1?`${n.length} boosts active`:n[0]?`${Pv[n[0].type].label} · ${Fv(n[0].remainingSeconds)}`:null,r?`Boost queued`:null].filter(Boolean).join(` · `)},GD=e=>{let{state:t}=e.game,n=Qu(t),r=e.inlinePower&&e.showPower?UD(t):0,i=Math.max(n,r),[a,o]=(0,W.useState)(null),[s,c]=(0,W.useState)(null),[l,u]=(0,W.useState)({tier:0}),d=e.powerEntry&&e.inlinePower&&n>0?Math.max(1,Math.min(i,e.powerEntry.tierIndex??1)):null;(0,W.useEffect)(()=>{d!=null&&(u({tier:d,power:!0}),c(d))},[e.powerEntry,d]),(0,W.useEffect)(()=>{o(null),c(e=>e>i?null:e)},[n,i]);let f=HD(t),p=s>=1&&s<=i?s:f>=1&&f<=n?f:n,m=!!(e.tabletSinglePage&&t.intro.mainGameUnlocked&&(nf(t)||r>0)&&i>0);return(0,J.jsx)(p7,{bare:e.inlinePower,closable:!1,defaultId:`pool-${p}`,requestedId:d==null?null:`pool-${d}`,enabled:m,label:e.inlinePower?`Tier details`:`Pool details`,mainWidth:e.inlinePower?`25rem`:`30rem`,preferDefault:!0,children:(0,J.jsx)(KD,{...e,highestPowerTier:r,openCards:l,setOpenCards:u,expandedPoolIndex:a,panelPool:p,setExpandedPoolIndex:o,setPickedPoolIndex:c})})},KD=({game:e,focusNonce:t=0,showOfflineProgress:n=!0,tabletSinglePage:r=!1,showMission:i=!0,onIntroPingMount:a,onOpenFactory:o,onOpenPower:s,expandedPoolIndex:c,panelPool:l,setExpandedPoolIndex:u,setPickedPoolIndex:d,openCards:f,setOpenCards:p,showPower:m,iPadLayout:h,inlinePower:g=!1,highestPowerTier:_=0})=>{let{actions:v,claimOfflineAdReward:y,dismissOfflineProgress:b,offlineProgress:x,state:S}=e,{intro:C}=S,w=h7(),T=HD(S)!=null,E=i?SE(S):null,D=E?.page===`foundry`||E?.now.action===`Open the Factory`?E:null,O=C.bits>=C.capacity,k=OD(CD(C.bits,C.capacity,C.byteCreated,!0)),A=!C.byteCreated&&C.bits>=8,j=nf(S),M=j&&![C.disksBuiltTotal,C.disks,C.poolExponentBonuses].some(e=>Object.values(e??{}).some(e=>e>0)),ee=Qu(S),N=ed(C,ee),P=ee>=2&&C.byteCreated,[te,ne]=(0,W.useState)(!1),F=(0,W.useId)(),I=w?l:c===0?null:c??ee,[L,re]=(0,W.useState)(null),ie=(0,W.useRef)(null),R=(0,W.useCallback)(()=>re(null),[]),ae=e=>re(t=>t===e?null:e),oe=e=>`${xf(Sf(e))}/s`,z=Cu(C),B=mg(C),se=C.byteCreated?oe(Au(C)):null,ce=Eu(C),le=C.dataStreamTapBonusPercent??0,V=WE(C.bits,C.capacity,z*B*Du(C),N),H=Pf(S),ue=Rf(S),de=Nf(S),fe=Bf(S,de),U=zf(S,de),pe=Vu(de),me=Math.max(0,xd(S,pe)-Id(S,pe)),he=Lf(S),ge=Ff(S),_e=vu(C).toFixed(3),ve=vu({...C,unlockedDiskSteps:_u(C)+1}).toFixed(3),ye=Q(Af(_u(C)+1)),{requestReset:be,dialog:xe}=Y7([e.savesMeta?.activeSlotId,e.sandboxActive,S.era?.count,_u(C),ge].join(`:`)),Se=()=>{ge&&be({key:`reformat`,prestige:!0,icon:`💿`,title:`Unlock ${ye} disks?`,confirmLabel:`Reformat`,gain:[`${ye} disks`,`Bitrate exponent ${_e} → ${ve}`],lose:[`Live Foundry balances`,`Pool compactions`,`Power units in automated tiers`],keep:[`Factory`,`Manual Power units`,`Previous upgrade levels for Data Stream, disks and lakes`],run:v.unlockNextDiskSize})},Ce=j?$f(S):[],we=!H&&ep(S),Te=C.diskBuild,Ee=!H&&!he&&Ld(S)&&!we&&!Te,De=Math.min(U,Vf(S,de)),Oe=Math.min(U,Math.floor(De+1e-9)),ke=Oe===U?100:AD((De-Oe)*100),Ae=ke===100?100:Math.min(99,Math.floor(ke+1e-9)),je=De>0||C.diskBuildQueued,Me=Te?AD(100-Te.remainingSeconds/Te.totalSeconds*100):he?100:je?AD(De/U*100):0,Ne=zp(S,de),Pe=Vd(S),Fe=Ud(S),Ie=!!C.capacityUpgradeQueued,Le=!!C.speedUpgradeQueued,Re=Ie||Le,ze=Mu(C),Be=Nu(C),Ve=C.capacity*2,He=TD(Ve,!0),Ue=bu(C),We=Cu(Ue?{...C,capacity:Ve}:{...C,speedCapacity:xu(C)*2}),Ge=`${Sf(We)}/s`,Ke=z>0?`×${Number((We/z).toFixed(2))}`:``,qe=AD(C.bits/8*100),Je=AD((C.capacityUpgradeProgress??0)/ze*100),Ye=AD((C.speedUpgradeProgress??0)/Be*100),Xe=Le?Ye:Je,Ze=Fu(C),Qe=Ze?.cost??0,$e=Ze?.progress??0,et=Ze?.multiplierPercent??100,tt=oe(Ze?.rate??0),nt=Ze?.rate??0,rt=VE(nt>0&&Qe>0?Math.max(0,Qe-$e)/nt:1/0),it=AD(C.bits/C.capacity*100),at=()=>{we?v.provisionDisk():v.queueDiskBuild()},ot=C.diskBuildQueued,st=`${Oe}/${U}`,ct=!je&&U>1?` · ${st}`:``,lt=`Provision ${Q(de)} Disk`,ut=!!ot&&!Te&&!he&&!H,dt=je&&!Te&&!he&&!H&&!ge,ft=we?me>0?`building`:`waiting for staging`:Ee?`after disk fill`:`waiting for pool`,pt=H&&!Te&&!ge&&!he,mt=Vu(ue),ht=pt?gd(S,mt)*Ed(S,mt):0,gt=pt?Math.max(0,xd(S,mt)-Id(S,mt)):0,_t=H?C.diskBuild?`waiting for build`:qu(S,mt)?`waiting for earlier pool`:Ju(S,mt)?`waiting for pool`:yd(S,mt)<ue||!(ht>0)?`waiting for pool capacity`:gt<=0?`waiting for staging`:null:null,vt=C.lowerRebuild?.size===ue?AD(C.lowerRebuild.progress*100):0,yt=pt?Af(_u(C)-1):ue,bt=yt>ue?`${Q(ue)} → ${Q(yt)}`:`${Q(ue)} disks`,xt=Math.min(99,Math.floor(vt)),St=Math.min(9,C.disksBuiltTotal?.[ue]??0),Ct=Math.max(0,(1-vt/100)*ue),wt=Math.min(Ct,gt),Tt=pt&&!_t?kd(S,mt)*Od(S,mt):0,Et=Ct>wt,Dt=_t?1/0:UE(Ct,wt,ht,Tt),Ot=Te?{icon:`🏗`,label:`Provisioning ${Q(Te.size)} Disk`,status:`${Math.ceil(Te.remainingSeconds)}s left`}:he?{icon:`✅`,label:`All Pools Complete (${Q(de)})`,status:null}:H?{icon:`🔁`,label:lt,status:`Rebuilding ${Q(ue)} first · ${_t??`automatic`}`}:ot?{icon:`⏳`,label:`Provisioning ${Q(de)} Disk`,status:`Queued · ${ft}`}:we?{icon:`🏦`,label:lt,status:`Ready · ${Mv} ${Q(fe)}${ct}`}:{icon:`🏦`,label:lt,status:`${Mv} ${Q(fe)}${ct} · tap to queue`,reason:Ee?`disk fill comes first`:`pool not ready (offline, rebuilding or too small)`},kt=Ed(S,H?mt:pe),At=100*kt,jt=H?ht:gd(S,pe)*kt,Mt=`${xf(Q(jt))}/s`,Nt=pt?vt:Me,Pt=Math.max(0,(U-De)*de),Ft=kd(S,pe)*Od(S,pe),It=Math.min(Pt,me),Lt=jt>0?It/jt+(Pt-It)/Math.max(Math.min(jt,Ft),Number.MIN_VALUE):1/0,Rt=H?VE(Dt):Ee?`—`:VE(Lt),zt=pt||j&&!he&&!Te&&jt>0&&ot,Bt=(0,J.jsx)(aa,{"aria-label":`reformat to unlock disk size`,onClick:Se,title:`Reformat the Byte Foundry to unlock ${ye} disks. The Foundry rebuilds automatically up to its previous upgrade levels. Power tiers with Auto-charge and pool compactions restart. The bitrate exponent rises ${_e} → ${ve}.`,type:`button`,variant:`prestige`,children:(0,J.jsxs)(KE,{children:[(0,J.jsxs)(`span`,{children:[`🔁 Reformat: unlock `,ye,` Disks`]}),(0,J.jsx)(nD,{children:`Bitrate exponent ${_e} → ${ve} · auto-rebuilds to your highs`})]})}),Vt=ge?Bt:(0,J.jsxs)(aa,{"aria-label":Te?`disk array rebuilding`:he?`disk ladder complete`:`provision disk`,"aria-description":Ot.reason?`${Ot.status} (${Ot.reason})`:Ot.status??void 0,disabled:!!Te||he||H,onClick:at,title:Te?`Provisioning ${Q(Te.size)} — ${Math.ceil(Te.remainingSeconds)}s (array offline)`:he?`All ${Bu()} storage pools are complete through ${Q(de)}`:H?`Smaller sizes are rebuilt first (one staging fill per disk, no provisioning cost) (${Q(ue)} now); ${Q(de)} unlocks for provisioning once they are done`:ot?`Armed — draws from the pool staging at the pool's fixed bandwidth${Ee?` once Disk Fill is done`:``} (${Oe}/${U} passes so far)`:we?C.mainGameUnlocked?Ne?`Costs ${Q(fe)}, paid in ${U} pass${U===1?``:`es`} of ${Q(de)} each (${Oe}/${U} collected) — creates an empty ${Q(de)} container; its cache fills it automatically, and once full it is pulled right away to complete a ${Ne} level`:`Costs ${Q(fe)}, paid in ${U} pass${U===1?``:`es`} of ${Q(de)} each (${Oe}/${U} collected) — creates an empty ${Q(de)} container; its cache fills it automatically; it is pulled once its matching tier reaches the matching level`:`Uses ${Q(fe)} from this Storage Pool. The disk starts empty and fills on its own.`:Ee?`Disk Fill comes first — click to arm this build so it starts the instant it is your turn`:`The pool isn't ready yet (offline, rebuilding or too small) — click to arm this build so it starts as soon as it is (${Oe}/${U} passes so far)`,type:`button`,variant:he||H?`neutral`:ot?`smart`:we?`info`:`neutral`,$progress:dt?ke:Nt,$pulse:ut,children:[zt?(0,J.jsxs)(YE,{children:[(0,J.jsxs)(XE,{children:[Ot.icon,` `,pt?bt:`${Q(de)} Disk…`]}),(0,J.jsx)(ZE,{children:pt?_t?_t[0].toUpperCase()+_t.slice(1):`Reprovisioning`:ft[0].toUpperCase()+ft.slice(1)}),(0,J.jsxs)(QE,{children:[pt?xt:dt?Ae:Math.floor(Nt),`%`]}),(!pt||!_t)&&(0,J.jsxs)(eD,{style:{color:VD(At)},title:`Pool fill bandwidth funding this disk`,children:[`⚡ `,Mt]}),Rt!==`—`&&(0,J.jsxs)($E,{title:pt?`Estimated time to fill the current disk at the present rate`:void 0,children:[`⏳ `,pt&&Et?`~`:``,Rt]})]}):(0,J.jsxs)(KE,{children:[(0,J.jsxs)(`span`,{children:[Ot.icon,` `,Ot.label,ut?`…`:``]}),(Ot.status||dt)&&(0,J.jsx)(nD,{children:[Ot.status,dt?`${Ae}% this pass`:null].filter(Boolean).join(` · `)})]}),!dt&&!pt&&(0,J.jsx)(ua,{role:`progressbar`,"aria-label":`byte foundry disk build progress`,"aria-valuenow":Math.round(Nt),"aria-valuemin":0,"aria-valuemax":100})]}),Ht=L===null||L===`stream`&&!!se||L===`upgrade`&&C.byteCreated&&Re&&!!Ze||j&&Array.from({length:ee},(e,t)=>`pool-${t+1}`).some(e=>L===e||L?.startsWith(`${e}-`));(0,W.useEffect)(()=>{Ht||re(null)},[Ht]);let Ut=L===`stream`,Wt=null;if(Ut){let e=Tu(C),t=0;for(let e=1;e<=ee;e+=1)t+=gd(S,e);Wt=[{label:`Bitrate now`,value:se},{label:`Base Bitrate`,value:oe(z)},...B===1?[]:[{label:`Compute Boost`,value:`×${B}`}],{label:`Fill multiplier`,value:`${Math.round(e)}%`},...le>0?[{label:`Remaining Ping bonus`,value:`+${Math.round(le)}%`}]:[],{label:`Bitrate exponent`,value:_e},...j&&ee>0?[{label:`Reserved by pools`,value:oe(Math.min(z,t))}]:[],...Ze?[{label:`Upgrade bar drawing`,value:tt}]:[],{label:`Buffer`,value:`${Math.floor(it*10)/10}% full`},{label:`Time to full`,value:V??(O?`Full`:`—`)},...Fe&&!Re?[{label:`After Upgrade Bitrate`,value:`${Ge} (${Ke})`}]:[]]}let Gt=L===`upgrade`&&!!Ze,Kt=Gt?[{label:`Draw now`,value:tt},{label:`Base Bitrate`,value:oe(z)},{label:`Data Stream delivers`,value:se},{label:`Progress`,value:`${Sf($e)} / ${Sf(Qe)}`},{label:`Time left`,value:rt},...Ze.kind===`speed`?[{label:`Bitrate after`,value:wD(z,We,`/s`)}]:[{label:`Capacity after`,value:wD(C.capacity,Ve)},...Ue?[{label:`Bitrate after`,value:wD(z,We,`/s`)}]:[]]]:null,qt=C.byteCreated&&j?(0,J.jsxs)(zE,{"aria-label":`Provision Disk`,$showDiskPasses:dt||pt,"data-side-panel-top-pair":!0,children:[Vt,dt&&(0,J.jsxs)(J.Fragment,{children:[(0,J.jsx)(ua,{role:`progressbar`,"aria-label":`Current disk provisioning pass`,"aria-valuemin":0,"aria-valuemax":100,"aria-valuenow":Ae}),(0,J.jsxs)(xD,{role:`progressbar`,"aria-label":`Disk provisioning passes completed`,"aria-valuemin":0,"aria-valuemax":U,"aria-valuenow":Oe,"aria-valuetext":`${Oe} of ${U} passes`,$progress:Oe/U*100,children:[(0,J.jsx)(bD,{"aria-hidden":`true`,"data-provision-pass-segments":!0,children:Array.from({length:U},(e,t)=>(0,J.jsx)(`span`,{},t))}),(0,J.jsx)(`strong`,{"aria-hidden":`true`,children:st})]})]}),pt&&(0,J.jsxs)(J.Fragment,{children:[(0,J.jsx)(ua,{role:`progressbar`,"aria-label":`Current disk refill during reprovisioning`,"aria-valuemin":0,"aria-valuemax":100,"aria-valuenow":xt}),(0,J.jsxs)(xD,{role:`progressbar`,"aria-label":`${Q(ue)} disks restored`,"aria-valuemin":0,"aria-valuemax":9,"aria-valuenow":St,"aria-valuetext":`${St} of 9 disks restored`,$progress:St/9*100,children:[(0,J.jsx)(bD,{"aria-hidden":`true`,"data-reprovision-disk-segments":!0,children:Array.from({length:9},(e,t)=>(0,J.jsx)(`span`,{},t))}),(0,J.jsxs)(`strong`,{"aria-hidden":`true`,children:[St,`/`,9]})]})]}),M&&(0,J.jsx)(BE,{children:C.mainGameUnlocked?`Disks fill with Foundry data and automatically complete matching Factory levels. Then they refill.`:`Provisioning uses data from this Storage Pool. A completed disk can fill and refill.`})]}):null;return(0,J.jsxs)(NE,{$tabletSinglePage:r&&C.mainGameUnlocked&&!w,$multiplePools:ee>1,children:[(0,J.jsxs)(m7,{show:!g&&T,children:[n&&(0,J.jsx)(xC,{capRaisable:rc(S),claimOfflineAdReward:y,dismissOfflineProgress:b,offlineProgress:x}),(0,J.jsx)(O5,{title:`Byte Foundry`}),(0,J.jsx)(tE,{mission:D,onShown:e.actions?.recordMissionShown,onContinue:C.mainGameUnlocked&&D?.now.action?o:void 0}),(0,J.jsxs)(lD,{"aria-label":`Data Stream`,$boosted:lw(C),"data-side-panel-top-pair":!0,children:[(0,J.jsx)(vD,{as:C.mainGameUnlocked?`div`:`section`,"aria-label":C.mainGameUnlocked?void 0:`data stream balance`,$progress:it,children:(0,J.jsxs)(dD,{children:[(0,J.jsxs)(pD,{children:[(0,J.jsx)(mD,{children:P?(0,J.jsx)(fD,{type:`button`,"aria-expanded":te,"aria-controls":F,onClick:()=>ne(e=>!e),children:(0,J.jsxs)(`span`,{children:[(0,J.jsx)(Aw,{children:`🌊`}),`Data Stream`]})}):(0,J.jsxs)(`span`,{children:[(0,J.jsx)(Aw,{children:`🌊`}),`Data Stream`]})}),(0,J.jsx)(PE,{$bonusActive:le>0,children:Jf(S)?TD(C.capacity,C.byteCreated):CD(C.bits,C.capacity,C.byteCreated,!k)}),se&&(0,J.jsxs)(gD,{ref:Ut?ie:void 0,$color:VD(ce),title:`Delivered bitrate at ${Math.round(ce)}% fill multiplier`,"aria-label":`data stream bitrate ${se}, show bitrate details`,"aria-haspopup":`dialog`,"aria-expanded":Ut,"aria-controls":Ut?`data-stream-speed-details`:void 0,onClick:()=>ae(`stream`),children:[`⚡ `,se]}),Ut&&(0,J.jsx)(GT,{anchorRef:ie,id:`data-stream-speed-details`,onClose:R,title:`Data Stream bitrate`,rows:Wt}),(0,J.jsx)(zD,{capacityText:TD(C.capacity,C.byteCreated),bonusPercent:le,timeLeftText:V,ariaLabel:`data stream fill-based bitrate multiplier`})]}),(0,J.jsx)(ua,{role:`progressbar`,"aria-label":`data stream bit balance`,"aria-valuenow":C.bits,"aria-valuemin":0,"aria-valuemax":C.capacity})]})}),C.byteCreated&&Re&&(0,J.jsxs)(yD,{"aria-label":Le?`upgrade bitrate`:`upgrade capacity`,as:`section`,title:Le?`Upgrading Bitrate — pulling the Data Stream's Bitrate into the bar`:`Upgrading to ${He} — pulling the Data Stream's base Bitrate into the bar`,children:[(0,J.jsxs)(YE,{children:[(0,J.jsxs)(XE,{children:[(0,J.jsx)(Aw,{children:`⏫`}),`Upgrading`,(0,J.jsx)(JE,{children:`…`})]}),(0,J.jsxs)(ZE,{children:[(0,J.jsx)(Aw,{children:Le?`⚡`:`📦`}),Le?wD(z,We,`/s`):wD(C.capacity,Ve)]}),(0,J.jsxs)(QE,{children:[Math.floor(Xe),`%`]}),(0,J.jsxs)(gD,{ref:Gt?ie:void 0,$color:VD(et),style:{gridColumn:3,gridRow:1,alignSelf:`start`,justifySelf:`end`},title:`Upgrade draw at a constant 1x Bitrate`,"aria-label":`upgrade draw bitrate ${tt}, show bitrate details`,"aria-haspopup":`dialog`,"aria-expanded":Gt,"aria-controls":Gt?`upgrade-speed-details`:void 0,onClick:()=>ae(`upgrade`),children:[`⚡ `,tt]}),Gt&&(0,J.jsx)(GT,{anchorRef:ie,id:`upgrade-speed-details`,onClose:R,title:Ze.kind===`speed`?`Upgrade Bitrate draw`:`Upgrade Capacity draw`,rows:Kt}),(0,J.jsxs)($E,{children:[`⏳ `,rt]})]}),(0,J.jsx)(tD,{$fill:Math.min(1,Math.max(0,Xe/100)),"aria-hidden":`true`}),(0,J.jsx)(ua,{role:`progressbar`,"aria-label":`data stream upgrade progress`,"aria-valuenow":Math.round(Xe),"aria-valuemin":0,"aria-valuemax":100})]}),(A||C.byteCreated&&!Re)&&(0,J.jsxs)(RE,{children:[A&&(0,J.jsxs)(aa,{"aria-label":`compile 8 bits into a Byte`,onClick:v.combineIntroByte,type:`button`,variant:`primary`,$progress:qe,children:[(0,J.jsx)(la,{children:`🔗 Compile into a Byte`}),(0,J.jsx)(ua,{role:`progressbar`,"aria-label":`byte foundry compile progress`,"aria-valuenow":C.bits,"aria-valuemin":0,"aria-valuemax":8})]}),C.byteCreated&&!Re&&(0,J.jsx)(GE,{children:!Re&&(0,J.jsxs)(J.Fragment,{children:[(0,J.jsx)(aa,{"aria-label":`upgrade data stream capacity`,disabled:!Pe,onClick:v.pickIntroCapacityMilestone,title:Pe?`Pull the Data Stream's base Bitrate into the upgrade; its bar filling doubles Capacity${Ue?` and raises Bitrate with it`:``}`:`Capacity is already at its maximum`,"aria-description":Pe?`Costs ${Sf(ze)}; capacity ${He}${Ue?` and bitrate ${Ge}`:``} after upgrading`:void 0,type:`button`,variant:Pe?`prestige`:`neutral`,children:(0,J.jsxs)(KE,{children:[(0,J.jsx)(`span`,{children:Ue?`Upgrade`:`Upgrade Capacity`}),(0,J.jsx)(nD,{children:Pe?`🏷️ ${Sf(ze)} · 📦 ×2${Ue?` · ⚡ ${Ke}`:``}`:`📦 Max capacity`})]})}),!Ue&&(0,J.jsx)(aa,{"aria-label":`upgrade data stream bitrate`,disabled:!Fe,onClick:v.queueIntroSpeedUpgrade,title:Fe?`Pull the Data Stream's base Bitrate into the upgrade; its bar filling raises Bitrate`:`Base Bitrate cannot exceed Capacity^${_e} — upgrade Capacity first`,"aria-description":Fe?`Costs ${Sf(Be)}; bitrate ${Ge} after upgrading`:void 0,type:`button`,variant:Fe?`prestige`:`neutral`,children:(0,J.jsxs)(KE,{children:[(0,J.jsx)(`span`,{children:`Upgrade Bitrate`}),(0,J.jsx)(nD,{children:Fe?`🏷️ ${Sf(Be)} · ⚡ ${Ke}`:`⚡ Needs Capacity`})]})})]})})]}),P&&(0,J.jsx)(ow,{state:S,speed:N,maximum:ee,id:F,hidden:!te,onSave:v.saveFoundrySpeed},`${ee}:${N}`)]}),!C.byteCreated&&(0,J.jsx)(FE,{ref:a,"aria-label":`ping to generate a bit`,disabled:O,onClick:v.tapIntroBit,type:`button`,children:`👆 Ping`}),(!g||!w)&&qt]}),Array.from({length:Math.max(j?ee:0,_)},(t,n)=>{let r=n+1;if(!j||r>ee){let t=q[n].symbol;return(0,J.jsx)(v7,{id:`pool-${r}`,title:`${t} Power`,onOpenChange:(e,{byPlayer:t}={})=>{e&&t&&d(r)},children:n=>{let i=e=>{n.wide?n.show(e):p(e=>e.tier===r?{...e,power:h||!e.power}:{tier:r,power:!0})},a=(a=!1)=>(0,J.jsx)(iD,{$selected:n.wide&&!a&&n.open,"data-tier-stack":r,"data-tier-detail":a||void 0,children:(0,J.jsx)(aD,{$power:!0,"aria-label":`${t} Power card`,children:(0,J.jsx)(cT,{game:e,requestedBoostTierIndex:r,embedded:!0,collapsed:!a&&(n.wide||!(h||f.tier===r&&f.power)),onOpen:a?void 0:i,phoneToggle:!n.wide&&!h,boostStatus:WD(dg(C),r),tierLabel:t})})});return(0,J.jsxs)(J.Fragment,{children:[a(),n.wide&&n.render((0,J.jsxs)(`div`,{style:{display:`grid`,gap:`.65rem`},children:[qt,a(!0)]}))]})}},r)}let i=kd(S,r),a=xd(S,r),o=yd(S,r),c=o>0?AD(a/o*100):0,l=a>=o,y=Td(S,r),b=wd(S,r),x=ad(C,r,ee),w=id(C,r),T=`${F}-pool-${r}`,E=WE(a,o,i*_g(C,r)*Ed(S,r),x),D=oh(S,r),O=Ce.filter(e=>Vu(e)===r),k=I===r,A=(e,{byPlayer:t}={})=>{u(t=>e?r:(t??ee)===r?0:t),t&&d(t=>e?r:t===r?null:t)},M=q[r-1]?.symbol??`#${r}`,N=e=>`${xf(Q(e))}/s`,te=N(i*Od(S,r)),ne=L===`pool-${r}`||L?.startsWith(`pool-${r}-`),re=null,oe=gd(S,r);if(ne){let e=0;for(let t=1;t<r;t+=1)e+=gd(S,t);let t=Cd(S,r);re=[{label:`Fill bandwidth now`,value:te},{label:`Available (before multiplier)`,value:N(i)},{label:`Bandwidth (theoretical)`,value:N(oe)},{label:`Data Stream bitrate`,value:N(z)},...r>1?[{label:`Taken by earlier pools`,value:N(Math.min(z,e))}]:[],{label:`Fill multiplier`,value:`${Math.round(t)}%`},{label:`Ping bonus (refill and transfers)`,value:`+${Math.round(b)}%`},{label:`Staging`,value:`${Math.floor(c*10)/10}% full`},{label:`Time to full`,value:E??(l?`Full`:`—`)},...D?[{label:`Draining to Data Lake`,value:N(oe*Ed(S,r))}]:[]]}return(0,J.jsx)(v7,{id:`pool-${r}`,onOpenChange:A,open:k,title:`${M} Pool`,children:t=>{let n=(n=!1)=>{let u=g&&t.wide?`pool-${r}-${n?`detail`:`list`}`:`pool-${r}`,d=L===u,D=e=>n||!t.wide&&(h||f.tier===r&&!!f[e]),k=dg(C),A=g&&m&&(Cm(S,r)||_>=r),j=(e,i)=>{t.wide?n||t.show(i):p(t=>t.tier===r?{...t,[e]:h||!t[e]}:{tier:r,[e]:!0})},N=g?D(`pool`):t.open,ne=D(`lake`),F=D(`power`),I=WD(k,r),z=(0,J.jsxs)(cD,{$panel:!g&&t.wide,children:[P&&(0,J.jsx)(ow,{id:T,label:`Pool speed`,state:S,speed:x,maximum:ee,followsDataStream:w===null,onSave:e=>v.savePoolFoundrySpeed(r,e),onFollowDataStream:w===null?void 0:()=>v.savePoolFoundrySpeed(r,null)},`${ee}:${x}:${w}`),(0,J.jsxs)(sD,{children:[O.map(e=>(0,J.jsx)(kw,{actions:v,size:e,state:S},e)),!g&&(0,J.jsx)(RT,{actions:v,onOpenPower:s,state:S,bare:!0,tierIndex:r})]})]}),B=(0,J.jsxs)(J.Fragment,{children:[(0,J.jsxs)(rD,{"data-foundry-pool":r,"aria-label":`pool ${r}`,$boosted:!g&&dw(C,r),children:[(0,J.jsxs)(SD,{$progress:c,children:[(0,J.jsx)(uD,{type:`button`,onClick:()=>{b>=100&&J1(),v.tapPoolBuffer(r)},"aria-label":`ping pool ${r} staging`}),(0,J.jsxs)(dD,{children:[(0,J.jsxs)(pD,{children:[(0,J.jsx)(mD,{children:(0,J.jsxs)(fD,{type:`button`,"aria-expanded":N,"aria-controls":t.wide?t.controls:N&&P?T:void 0,"aria-label":g?`${M} Pool`:t.wide?`pool ${r} details`:`${N?`collapse`:`expand`} pool ${r}`,onClick:g?e=>j(`pool`,e):t.toggle,children:[(0,J.jsxs)(hD,{"aria-hidden":`true`,children:[(0,J.jsx)(Aw,{children:`💧`}),M]}),(0,J.jsx)(`span`,{children:`Pool`})]})}),(0,J.jsx)(kD,{bits:a,capacity:o,poolIndex:r,bonusActive:b>0,fullForDisplay:l||Jf(S,r)}),(0,J.jsxs)(gD,{ref:d?ie:void 0,$color:VD(y),title:`Available fill bandwidth at ${Math.round(y)}% fill multiplier`,"aria-label":`pool ${r} bandwidth ${te}, show bandwidth details`,"aria-haspopup":`dialog`,"aria-expanded":d,"aria-controls":d?`pool-${r}-speed-details`:void 0,onClick:()=>ae(u),children:[`⚡ `,te]}),d&&(0,J.jsx)(GT,{anchorRef:ie,id:`pool-${r}-speed-details`,onClose:R,title:`${M} Pool bandwidth`,rows:re,note:i>=oe?void 0:r>1?`Limited by the Data Stream: earlier pools take their Bandwidth first.`:`Limited by the Data Stream's own bitrate.`}),(0,J.jsx)(zD,{capacityText:Uf(o,r),bonusPercent:b,timeLeftText:E,bufferNoun:`staging`,ariaLabel:`pool ${r} fill-based bandwidth multiplier`})]}),(0,J.jsx)(ua,{role:`progressbar`,"aria-label":`pool ${r} staging`,"aria-valuenow":Math.round(c),"aria-valuemin":0,"aria-valuemax":100})]})]}),(0,J.jsx)(ME,{poolIndex:r,state:S}),!g&&!N&&(0,J.jsx)(oD,{children:(0,J.jsx)(RT,{actions:v,onOpenPower:s,state:S,bare:!0,section:`header`,tierIndex:r})}),g?N&&z:t.render(z)]}),g&&(0,J.jsx)(aD,{"aria-label":`${M} Lake card`,children:(0,J.jsx)(RT,{actions:v,state:S,bare:!0,section:ne?void 0:`header`,tierIndex:r,expanded:ne,onToggle:e=>j(`lake`,e)})}),A&&(0,J.jsx)(aD,{$power:!0,"aria-label":`${M} Power card`,children:(0,J.jsx)(cT,{game:e,requestedBoostTierIndex:r,embedded:!0,collapsed:!F,onOpen:n?void 0:e=>j(`power`,e),phoneToggle:!t.wide&&!h,boostStatus:I,tierLabel:M})})]});return g?(0,J.jsx)(iD,{$selected:t.wide&&!n&&t.open,$boosted:dw(C,r),"data-tier-stack":r,"data-tier-detail":n||void 0,children:B}):B};return(0,J.jsxs)(J.Fragment,{children:[n(),g&&t.wide&&t.render((0,J.jsxs)(`div`,{style:{display:`grid`,gap:`.65rem`},children:[qt,n(!0)]}))]})}},r)}),xe]})},qD=K.b`
  color: ${e=>e.theme.color.text};
  font-size: 1.25em;
  padding: 0.25em 0;
  font-variant-numeric: tabular-nums;
`,JD=K.main`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.85rem;
  max-width: 520px;
  margin: 0 auto;
  padding: var(--tens-phone-page-top, calc(1.25rem + env(safe-area-inset-top))) 1rem calc(1.25rem + env(safe-area-inset-bottom));
  color: ${e=>e.theme.color.text};
  font-variant-numeric: tabular-nums;
`,YD=K.p`
  color: ${e=>e.theme.color.accent};
  font-family: ${e=>e.theme.font.display};
  font-size: 1.35rem;
  font-weight: 600;
  margin: 0;
`,XD=K.p`
  color: ${e=>e.theme.color.textMuted};
  font-size: 0.85rem;
  line-height: 1.4;
  margin: 0;
  text-align: center;
`,ZD=K.div`
  display: flex;
  flex-direction: column;
  gap: ${e=>e.theme.space.xs};
  width: 100%;
`,QD=K(y7)`
  align-items: center;
  border-left: 3px solid ${e=>e.$accent};
  column-gap: ${e=>e.theme.space.sm};
  display: grid;
  grid-template-areas:
    'name boost buy'
    'details details details';
  grid-template-columns: minmax(0, 1fr) auto 9rem;
  padding: 3px ${e=>e.theme.space.xs} 3px ${e=>e.theme.space.md};
  row-gap: 0;
  ${e=>e.$selected&&G`
    box-shadow: ${e.theme.shadow.sm}, inset 0 0 0 2px ${e.theme.color.accent};
  `}

  @container game-pane (max-width: 40rem) {
    column-gap: 6px;
    grid-template-columns: minmax(0, 1fr) auto 7.9rem;
    padding: 3px 3px 3px ${e=>e.theme.space.sm};
  }

  @container game-pane (max-width: 24.5rem) {
    grid-template-columns: minmax(0, 1fr) auto 7.3rem;
  }
`,$D=G`
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
`,eO=K.div`
  align-items: center;
  column-gap: ${e=>e.theme.space.xs};
  display: flex;
  grid-area: name;
  min-width: 0;
`,tO=K.button`
  background: none;
  border: 0;
  color: inherit;
  cursor: pointer;
  flex-shrink: 0;
  font-family: ${e=>e.theme.font.display};
  font-size: ${e=>e.theme.type.scale.md.size};
  font-weight: 700;
  line-height: ${e=>e.theme.type.scale.md.lineHeight};
  min-height: 44px;
  min-width: 44px;
  padding: 0;
  text-align: left;

  &:focus-visible {
    border-radius: ${e=>e.theme.radius.sm};
    outline: 2px solid ${e=>e.theme.color.accent};
    outline-offset: 2px;
  }
`,nO=K.span`
  font-size: ${e=>e.theme.type.scale.sm.size};
  font-weight: 500;
  ${$D}
`,rO=K.span`
  color: ${e=>e.theme.color.textMuted};
  font-size: ${e=>e.theme.type.scale.xs.size};
  grid-area: boost;
  text-align: right;
  ${$D}
`,iO=K(aa)`
  font-size: ${e=>e.theme.type.scale.sm.size};
  font-weight: 700;
  grid-area: buy;
  min-height: 44px;
  padding: 0.2em 0.6em;
  width: 100%;
  white-space: normal;
  overflow-wrap: anywhere;

  @container game-pane (max-width: 40rem) {
    font-size: ${e=>e.theme.type.scale.xs.size};
    padding: 0 0.5em;
  }
`,aO=K.div`
  border-top: 1px solid ${e=>e.theme.color.border};
  color: ${e=>e.theme.color.textMuted};
  font-size: ${e=>e.theme.type.scale.xs.size};
  grid-area: details;
  margin-top: ${e=>e.theme.space.xs};
  padding: ${e=>e.theme.space.xs} 0 2px;
`,oO=K.dl`
  display: grid;
  font-size: ${e=>e.theme.type.scale.sm.size};
  gap: 0.45rem 1rem;
  grid-template-columns: max-content minmax(0, 1fr);
  margin: 0;
  padding: 0.85rem;

  dt {
    color: ${e=>e.theme.color.textMuted};
  }

  dd {
    margin: 0;
    min-width: 0;
    overflow-wrap: anywhere;
  }
`,sO=Object.fromEntries(q.map(e=>[e.id,e])),cO=({game:e,tabletSinglePage:t=!1})=>{let{actions:n,state:r}=e,i=r.purge?.points??0,a=Mo(r),o=Co(r),s=_n(),c=(e,t)=>{e.open||n?.recordTitleDescriptionOpened?.(),e.toggle(t)},l=Pi.reduce((e,t,n)=>(r.computeFlops?.owned?.[t.id]??0)>0||Oo(r,t.id)?n:e,-1),u=Pi.slice(0,Math.max(1,l+2));return(0,J.jsx)(p7,{enabled:t,label:`Tier details`,placeholder:`Pick a tier to see its details.`,children:(0,J.jsxs)(JD,{"aria-label":`compute flops screen`,children:[(0,J.jsx)(O5,{title:`Compute`,children:(0,J.jsx)(YD,{"aria-label":`cumulative flops boost`,children:Fo(a)})}),!o&&(0,J.jsxs)(XD,{children:[`Unlocks at `,100,` PP — you have `,X(i),` PP.`]}),(0,J.jsx)(ZD,{"aria-label":`compute flops tiers`,children:u.map((e,t)=>{let a=r.computeFlops?.owned?.[e.id]??0,l=Po(r,e.boostsTierId),u=Do(e,a),d=Oo(r,e.id),f=sO[e.boostsTierId],p=f?.name??e.boostsTierId,m=(Ni*100).toFixed(2);return(0,J.jsx)(v7,{id:e.id,title:`${e.name} · ${e.outputLabel}`,children:r=>(0,J.jsxs)(QD,{$accent:s.tierAccents[t%s.tierAccents.length],$selected:r.wide&&r.open,"aria-label":`${e.name} · ${e.outputLabel} compute tier`,children:[(0,J.jsxs)(eO,{children:[(0,J.jsx)(tO,{"aria-controls":r.controls,"aria-expanded":r.open,"aria-label":`${e.symbol}: ${e.name} (${e.outputLabel}) details`,onClick:e=>c(r,e),type:`button`,title:`${e.name} · ${e.outputLabel}`,children:e.symbol}),(0,J.jsxs)(nO,{title:`Owned`,children:[(0,J.jsx)(ua,{children:`Owned: `}),X(a)]})]}),(0,J.jsxs)(rO,{title:`${p} production multiplier`,children:[f?.symbol??p,` ×`,l.toFixed(2)]}),(0,J.jsx)(iO,{"aria-label":`buy ${e.name} (${e.outputLabel}) for ${X(u)} Purge Points`,disabled:!o||!d,onClick:()=>n.buyComputeFlopsTier(e.id),title:o?d?`Spend ${X(u)} PP for +${m}%/s on ${p}`:`Costs ${X(u)} PP — you have ${X(i)} PP`:`Reach 100 PP to reveal Compute`,type:`button`,variant:`success`,children:(0,J.jsxs)(la,{children:[X(u),` PP`]})}),r.render(r.wide?(0,J.jsxs)(oO,{"aria-label":`${e.name} details`,children:[(0,J.jsx)(`dt`,{children:`Output`}),(0,J.jsx)(`dd`,{children:e.outputLabel}),(0,J.jsx)(`dt`,{children:`Owned`}),(0,J.jsx)(`dd`,{children:X(a)}),(0,J.jsx)(`dt`,{children:`Boosts`}),(0,J.jsxs)(`dd`,{children:[p,` production`]}),(0,J.jsx)(`dt`,{children:`Each adds`}),(0,J.jsxs)(`dd`,{children:[`+`,m,`%/s`]}),(0,J.jsxs)(`dt`,{children:[p,` now`]}),(0,J.jsxs)(`dd`,{children:[`×`,l.toFixed(4)]}),(0,J.jsx)(`dt`,{children:`Next costs`}),(0,J.jsxs)(`dd`,{children:[X(u),` PP`]})]}):(0,J.jsxs)(aO,{children:[e.name,` · `,e.outputLabel,` · +`,m,`%/s `,p,` production each ·`,` `,p,` ×`,l.toFixed(4)]}))]})},e.id)})})]})})},lO=({challenge:e,onExit:t,hasPausedPurge:n=!1})=>{let[r,i]=(0,W.useState)(!1);return(0,J.jsxs)(J.Fragment,{children:[(0,J.jsx)(aa,{"aria-label":`Exit challenge ${e.id} ${e.codename}`,onClick:()=>i(!0),title:`Abandon this challenge with no reward`,type:`button`,variant:`prestige`,children:`Exit`}),(0,J.jsx)(N7,{confirmLabel:`Exit challenge`,onCancel:()=>i(!1),onConfirm:()=>{i(!1),t()},open:r,title:`Exit ${e.id}?`,children:(0,J.jsxs)(`p`,{children:[`You’ll lose this challenge’s progress and earn no reward.`,n?` Your previous Purge resumes where you left off.`:` This challenge was started before Purge pausing was available, so the Factory will start a fresh cycle.`]})})]})},uO=K.section`
  min-width: 0;
  --challenge-accent: ${e=>e.theme.color.accent};
  padding: .12rem .72rem;
  background:
    linear-gradient(105deg, color-mix(in srgb, var(--challenge-accent) 11%, transparent), transparent 72%),
    ${e=>e.theme.color.surfaceRaised};
  border: 1px solid ${e=>e.theme.color.border};
  border-radius: ${e=>e.theme.radius.md};
  color: ${e=>e.theme.color.text};
`,dO=K.div`
  display: grid;
  grid-template-columns: minmax(0, 1fr) auto;
  align-items: center;
  column-gap: .6rem;
`,fO=K.button`
  display: flex;
  align-items: center;
  gap: .5rem;
  width: 100%;
  min-height: 44px;
  border: 0;
  background: none;
  color: inherit;
  cursor: pointer;
  font: inherit;
  font-size: ${e=>e.theme.type.scale.md.size};
  font-weight: 750;
  padding: 0;
  text-align: start;
  overflow-wrap: anywhere;
  &:focus-visible { outline: 2px solid ${e=>e.theme.color.accent}; outline-offset: 2px; }
`,pO=K.span`
  display: grid;
  place-items: center;
  flex: none;
  min-width: 2.3rem;
  min-height: 1.9rem;
  padding-inline: .22rem;
  border: 1px solid color-mix(in srgb, var(--challenge-accent) 44%, transparent);
  border-radius: .34rem;
  color: ${e=>e.theme.color.text};
  background:
    repeating-linear-gradient(90deg, transparent 0 4px, color-mix(in srgb, var(--challenge-accent) 42%, transparent) 4px 5px) bottom 3px center / 70% 2px no-repeat,
    color-mix(in srgb, var(--challenge-accent) 15%, transparent);
  font-family: ${e=>e.theme.font.mono};
  font-size: ${e=>e.theme.type.scale.xs.size};
  font-variant-numeric: tabular-nums;
`,mO=K.span`
  color: ${e=>e.theme.color.textMuted};
  flex: none;
`,hO=K.span`
  display: inline-flex;
  align-items: center;
  gap: .25rem;
  white-space: nowrap;
  color: ${e=>e.theme.color.textMuted};
  font-size: ${e=>e.theme.type.scale.sm.size};
  font-variant-numeric: tabular-nums;
  svg { width: .9rem; height: .9rem; color: var(--challenge-accent); flex: none; }
`,gO=K.p`
  margin: .15rem 0 .4rem;
  color: ${e=>e.$warning?e.theme.color.warn:e.theme.color.textMuted};
  font-size: ${e=>e.theme.type.scale.sm.size};
  overflow-wrap: anywhere;
`,_O=K.div`
  &:not([hidden]) { display: grid; }
  gap: .42rem;
  margin-top: .55rem;
  padding: .55rem 0;
  border-top: 1px solid ${e=>e.theme.color.border};
  color: ${e=>e.theme.color.textMuted};
  font-size: ${e=>e.theme.type.scale.sm.size};
  overflow-wrap: anywhere;
  .challenge-exit { justify-self: end; }
  .challenge-exit > button { min-width: 44px; min-height: 44px; }
`,vO=K.ul`
  display: grid;
  gap: .38rem;
  margin: 0;
  padding: 0;
  list-style: none;
  li {
    border-inline-start: 2px solid color-mix(in srgb, var(--challenge-accent) 45%, transparent);
    padding-inline-start: .5rem;
    line-height: 1.4;
  }
`,yO=()=>(0,J.jsxs)(`svg`,{viewBox:`0 0 16 16`,"aria-hidden":`true`,fill:`none`,stroke:`currentColor`,strokeWidth:`1.5`,strokeLinecap:`round`,children:[(0,J.jsx)(`circle`,{cx:`8`,cy:`8`,r:`5.75`}),(0,J.jsx)(`path`,{d:`M8 4.7V8l2 1.4`})]}),bO=({state:e,onExit:t,children:n})=>{let[r,i]=(0,W.useState)(!1),a=(0,W.useId)(),o=Z(e);if(!o)return null;let s=f1(e.challenges.activeSeconds),c=o.goal===8e100?null:p1(o.goal),l=o.effect===`writeLock`&&(e.challenges.run?.haltSeconds??0)>0,u=o.effect===`writeLock`&&!l?[]:v1(e);return(0,J.jsxs)(uO,{"aria-label":`active challenge banner`,children:[(0,J.jsxs)(dO,{children:[(0,J.jsxs)(fO,{"aria-expanded":r,"aria-controls":a,"aria-label":`${o.id} ${o.codename} details`,onClick:()=>i(e=>!e),type:`button`,children:[(0,J.jsx)(pO,{children:o.id}),o.codename,(0,J.jsx)(mO,{"aria-hidden":`true`,children:r?`▴`:`▾`})]}),(0,J.jsxs)(hO,{role:`timer`,"aria-label":`Elapsed time`,children:[(0,J.jsx)(yO,{}),` `,s]})]}),c&&(0,J.jsxs)(gO,{children:[`Purge target: `,(0,J.jsx)(`strong`,{children:c})]}),u.map(e=>(0,J.jsx)(gO,{$warning:l,"aria-label":`challenge status: ${e}`,children:e},e)),n,(0,J.jsx)(_O,{id:a,hidden:!r,children:r&&(0,J.jsxs)(J.Fragment,{children:[(0,J.jsx)(vO,{role:`list`,"aria-label":`Challenge rules`,children:o.rules.map(e=>(0,J.jsx)(`li`,{children:e},e))}),(0,J.jsx)(`div`,{className:`challenge-exit`,children:(0,J.jsx)(lO,{challenge:o,hasPausedPurge:!!e.challenges.pausedFactory,onExit:t})})]})})]})},xO=K.dl`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(100%, 7.5rem), 1fr));
  gap: 0.35rem;
  margin: 0;
  min-width: 0;
`,SO=K.div`
  display: grid;
  align-content: start;
  gap: 0.12rem;
  min-width: 0;
  padding: 0.37rem 0.48rem;
  border: 1px solid ${({theme:e})=>e.color.border};
  border-radius: 0.55rem;
  background: ${({theme:e})=>e.color.surfaceSunken};
  overflow-wrap: anywhere;

  dt { color: ${({theme:e})=>e.color.textMuted}; font-size: 0.78rem; }
  dd { color: ${({theme:e})=>e.color.text}; font-size: 0.875rem; line-height: 1.25; font-weight: 700; font-variant-numeric: tabular-nums; margin: 0; }
  small { display: block; color: ${({theme:e})=>e.color.textMuted}; font-size: 0.78rem; font-weight: 400; }
`,CO=K.p`
  color: ${({theme:e})=>e.color.textMuted};
  font-size: 0.8rem;
  line-height: 1.4;
  margin: 0.3rem 0 0;
  overflow-wrap: anywhere;
`;function wO({stats:e,note:t}){return(0,J.jsxs)(J.Fragment,{children:[(0,J.jsx)(xO,{children:e.map(([e,t,n])=>(0,J.jsxs)(SO,{children:[(0,J.jsx)(`dt`,{children:e}),(0,J.jsxs)(`dd`,{children:[t,n&&(0,J.jsx)(`small`,{children:n})]})]},e))}),t&&(0,J.jsx)(CO,{children:t})]})}var TO=`2.5rem`,EO=e=>G`
  @media (orientation: landscape) {
    @container game-pane (min-width: 52rem) { ${e} }
  }
`,DO=K.main`
  width: ${e=>e.$sprint?`100%`:`min(880px, calc(100% - 2rem))`};
  margin: 0 auto;
  display: flex;
  flex-direction: column;
  gap: 0.85rem;
  padding: ${e=>e.$sprint?e.theme.space.xs:`var(--tens-phone-page-top, calc(1.25rem + env(safe-area-inset-top)))`} 0 calc(1.25rem + env(safe-area-inset-bottom) + ${e=>e.$hasProgressBar?TO:`0px`});
  font-variant-numeric: tabular-nums;

  ${e=>e.$tabletSinglePage&&G`
    width: min(620px, calc(100% - 2rem));
    ${EO(G`
      width: min(970px, calc(100% - 3rem));
      padding-top: calc(1rem + env(safe-area-inset-top));
      gap: .75rem;
    `)}
  `}
`,OO=G`
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
`,kO=K.div`
  display: flex;
  flex-direction: column;
  gap: ${e=>e.theme.space.xs};

  ${e=>e.$tabletSinglePage&&EO(G`
    &:has(> :nth-child(2)) {
      display: grid;
      grid-template-columns: repeat(2, minmax(0, 1fr));
      align-items: start;
      gap: .55rem .8rem;
    }

    > [data-tier-id] {
      min-height: 52px;
      border-radius: 12px;
    }

    > [data-tier-id]:has([aria-expanded="true"]) {
      grid-column: 1 / -1;
    }
  `)}
`,AO=Mn`
  from { opacity: 0; transform: translateY(4px); }
  to { opacity: 1; transform: translateY(0); }
`,jO=K(y7)`
  display: grid;
  grid-template-areas:
    'name upgrade buy'
    'details details details';
  grid-template-columns: minmax(0, 1fr) 6.5rem 9rem;
  align-items: center;
  column-gap: ${e=>e.theme.space.sm};
  row-gap: 0;
  padding: 3px ${e=>e.theme.space.xs} 3px ${e=>e.theme.space.md};
  border-left: 3px solid ${e=>e.$accent};
  transition: border-color ${e=>e.theme.motion.duration.base} ${e=>e.theme.motion.easing.standard};
  animation: ${e=>e.$animateReveal?G`${AO} 0.4s ease-out`:`none`};
  ${e=>e.$boosted&&pw}

  &:hover {
    border-color: ${e=>e.theme.color.borderStrong};
    border-left-color: ${e=>e.$accent};
  }

  &:focus-visible {
    outline: 2px solid ${e=>e.$accent};
    outline-offset: 2px;
  }

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }

  /* Layout-class breakpoints (theme/layout.js, #1152) are 600/900/1360px; these 40rem/24.5rem/21rem
     phone-density literals don't map to them, so they stay as-is (no visual change). */
  @container game-pane (max-width: 40rem) {
    /* Same areas as desktop; narrower fixed button tracks for phone widths. */
    grid-template-columns: minmax(0, 1fr) 5.7rem 7.9rem;
    column-gap: 6px;
    padding: 3px 3px 3px ${e=>e.theme.space.sm};
  }

  @container game-pane (max-width: 24.5rem) {
    grid-template-columns: minmax(0, 1fr) 5.9rem 7.3rem;

    /* Symbol stacks over the owned count so the count gets the full name track (both lines
       together are still shorter than the 2rem buttons, so the row height is unchanged). */
    & > div:first-child {
      flex-direction: column;
      align-items: flex-start;
    }

    & h3 {
      font-size: ${e=>e.theme.type.scale.sm.size};
      line-height: 1.1;
    }

    & h3 > span {
      min-width: 0;
    }
  }

  @container game-pane (max-width: 21rem) {
    grid-template-columns: minmax(0, 1fr) 5.9rem 6.9rem;
    column-gap: 4px;

    & button > span:first-child {
      padding-right: 0.25em;
    }

    & button {
      font-size: 0.7rem;
      padding: 0 0.35em;
    }
  }
`,MO=e=>G`
  --feature-button-width: 9rem;
  align-items: center;
  border-left: 3px solid ${e};
  column-gap: ${e=>e.theme.space.sm};
  display: grid;
  grid-template-columns: minmax(0, 1fr) var(--feature-button-width);
  padding: 0.3rem ${e=>e.theme.space.xs} 0.3rem ${e=>e.theme.space.md};
  row-gap: 0.4rem;

  > details {
    min-width: 0;
  }

  > button {
    width: var(--feature-button-width);
  }

  &:has(> details[open]) {
    grid-template-columns: minmax(0, 1fr);

    > button {
      justify-self: end;
    }
  }

  h2 {
    font-family: ${e=>e.theme.font.display};
    font-size: 1rem;
    line-height: 1.2;
    margin: 0;
  }

  @container game-pane (max-width: 40rem) {
    --feature-button-width: 7.9rem;
    column-gap: 6px;
    padding: 0.3rem 3px 0.3rem ${e=>e.theme.space.sm};
  }

  @container game-pane (max-width: 24.5rem) {
    --feature-button-width: 7.3rem;
  }

  @container game-pane (max-width: 21rem) {
    --feature-button-width: 6.9rem;
    column-gap: 4px;
  }
`,NO=K.span`
  color: ${e=>e.theme.color.textMuted};
  font-size: 0.8rem;
  font-weight: 400;
  margin-left: auto;
  white-space: nowrap;
`,PO=K.div`
  align-items: baseline;
  display: flex;
  flex: 1 1 auto;
  flex-wrap: wrap;
  gap: 0.4rem;
  justify-content: space-between;
  max-width: 100%;
  min-width: 0;

  h2 {
    white-space: nowrap;
  }
`,FO=K(y7)`
  ${MO(`#0e7490`)}
`,IO=K(y7)`
  ${MO(`#1d4ed8`)}
`,LO=K(y7)`
  ${MO(`#8b5cf6`)}
`,RO=K(y7)`
  ${MO(`#c2410c`)}
`,zO=K.div`
  display: flex;
  flex-direction: column;
  gap: 0.4rem;

  > * {
    min-width: 0;
  }

  ${e=>e.$tabletSinglePage&&EO(G`
    &:has(> :nth-child(2)) {
      display: grid;
      grid-template-columns: repeat(2, minmax(0, 1fr));
      gap: .8rem;
    }
  `)}
`,BO=K(y7)`
  align-items: center;
  text-align: center;

  ${e=>e.$actionable&&G`
    cursor: pointer;

    &:hover {
      filter: brightness(1.15);
    }
  `}

  ${e=>e.$actionable&&G`
    &:focus-visible {
      outline: 2px solid ${e.theme.color.warn};
      outline-offset: 2px;
    }
  `}

`,VO=K.button.attrs({type:`button`})`
  background: transparent;
  border: 0;
  color: inherit;
  cursor: pointer;
  display: block;
  font: inherit;
  padding: 0;
  width: 100%;
  border-radius: ${e=>e.theme.radius.sm};

  &:hover {
    filter: brightness(1.15);
  }

  &:focus-visible {
    outline: 2px solid ${e=>e.theme.color.accent};
    outline-offset: 2px;
  }
`,HO=K.p`
  color: ${e=>e.theme.color.textMuted};
  margin: 0;
`,UO=K.b`
  color: ${e=>e.theme.color.warn};
  font-size: 1.25em;
  ${Ui`text-shadow: 0 0 10px color-mix(in srgb, ${e=>e.theme.color.warn} 55%, transparent);`}
`,WO=K(qD)`
  font-family: ${e=>e.theme.font.body};
  font-size: ${e=>e.theme.type.scale.hero.size};
  line-height: ${e=>e.theme.type.scale.hero.lineHeight};
  padding: 0;
  ${Ui`
    font-family: ${e=>e.theme.font.display};
    letter-spacing: 0.02em;
    text-shadow: 0 2px 0 ${e=>e.theme.game.depth}, 0 0 18px color-mix(in srgb, ${e=>e.theme.game.glow} 45%, transparent);
  `}
`,GO=K(HO)`
  text-align: center;
  font-size: ${e=>e.theme.type.scale.sm.size};
  line-height: 1;
  position: absolute;
  left: 0;
  right: 0;
  top: 100%;
  margin-top: 0.1rem;
  pointer-events: none;
`,KO=K.div`
  position: relative;
`,qO=K.div`
  display: flex;
  gap: 3px;
  margin-top: 0.5rem;
  width: 100%;
`,JO=K.span`
  background: ${e=>e.theme.color.surfaceSunken};
  border-radius: 2px;
  flex: 1;
  height: 0.4rem;
  ${Ui`
    border-radius: 3px;
    box-shadow: inset 0 1px 2px ${e=>e.theme.game.bevelLow};
    height: 0.55rem;
  `}
  min-width: 0;
  overflow: hidden;
`,YO=K.span`
  background: ${e=>e.theme.color.accent};
  display: block;
  height: 100%;
  transition: width ${e=>e.theme.motion.duration.slow} ${e=>e.theme.motion.easing.out};
  width: ${e=>e.$fraction*100}%;
  ${Ui`
    background: linear-gradient(to bottom, color-mix(in srgb, ${e=>e.theme.game.glow} 70%, #fff), ${e=>e.theme.game.glow});
    box-shadow: 0 0 8px color-mix(in srgb, ${e=>e.theme.game.glow} 70%, transparent);
  `}

  @media (prefers-reduced-motion: reduce) {
    transition: none;
  }
`,XO=K.div`
  background: ${e=>e.theme.color.surfaceRaised};
  border-top: 1px solid ${e=>e.theme.color.border};
  bottom: ${u9};
  left: 0;
  padding: ${e=>e.$interactive?`0.25rem`:`0.5rem`} calc(0.75rem + env(safe-area-inset-left)) ${e=>e.$interactive?`0.25rem`:`0.5rem`} calc(0.75rem + env(safe-area-inset-right));
  position: fixed;
  right: 0;
  z-index: 39;
  ${Ui`
    border-top: 2px solid color-mix(in srgb, ${e=>e.theme.game.frame} 60%, ${e=>e.theme.color.border});
    box-shadow: 0 -4px 14px ${e=>e.theme.game.depth};
  `}

  [data-pane] & {
    bottom: env(safe-area-inset-bottom);
    left: var(--pane-left);
    right: var(--pane-right);
  }

  /* The flipped scrollport's top is visually at the bottom. Stick to that
     edge in pane coordinates instead of using viewport insets. */
  [data-factory-inverted] & {
    position: sticky;
    inset: 0 auto auto;
    align-self: center;
    width: 100cqw;
  }
`,ZO=K.div.attrs(e=>ia({style:e.style,$progress:e.$percent}))`
  ${e=>ra({$progress:e.$percent,$progressColor:e.theme.color.accent,theme:e.theme})}
  align-items: center;
  border-radius: ${e=>e.theme.radius.pill};
  display: flex;
  height: 1.5rem;
  justify-content: center;
  margin: 0 auto;
  max-width: min(880px, calc(100vw - 2rem));
  width: 100%;
  ${Ui`
    border: 1.5px solid color-mix(in srgb, ${e=>e.theme.game.frame} 55%, ${e=>e.theme.color.border});
    box-shadow: inset 0 2px 3px ${e=>e.theme.game.bevelLow};
  `}
`,QO=K(ZO).attrs({as:`button`})`
  appearance: none;
  // Game styles keep PurgeProgressTrack's frame; only Classic gets the plain border.
  ${e=>e.theme.game?``:`border: 1px solid ${e.theme.color.border};`}
  color: ${e=>e.theme.color.text};
  cursor: pointer;
  font: inherit;
  gap: 0.45rem;
  height: 2rem;
  padding: 0 0.65rem;

  &:focus-visible {
    outline: 2px solid ${e=>e.theme.color.accent};
    outline-offset: 1px;
  }

  > span:first-child {
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }

  > span + span {
    flex: none;
    font-size: ${e=>e.theme.type.scale.xs.size};
    white-space: nowrap;
  }
`,$O=K.span`
  color: ${e=>e.theme.color.text};
  font-size: ${e=>e.theme.type.scale.xs.size};
  font-weight: 600;
`,ek=K(BO)`
  box-shadow: none;
  padding: 0.5rem 1rem;
`,tk=K.ul`
  color: ${e=>e.theme.color.textMuted};
  font-size: 0.8em;
  margin: 0.5rem 0 0;
  padding-left: 1.1rem;
  text-align: left;

  li {
    margin: 0.15rem 0;
  }
`,nk=K.div`
  background: ${e=>e.theme.color.page};
  display: flex;
  flex-direction: ${e=>e.$compressed?`row`:`column`};
  gap: ${e=>e.$compressed?`0.5rem`:`0.6rem`};
  ${e=>e.$sticky&&G`
    position: sticky;
    top: ${e.$belowBar?`${e.$belowBarHeight}px`:`env(safe-area-inset-top)`};
    z-index: 100;
    /* Keep the sticky background from flickering while scrolling in Chromium. */
    will-change: transform;
  `}
  ${Ui`
    background: ${e=>e.$compressed?e.theme.color.page:`transparent`};
  `}

  ${e=>e.$compressed&&G`
    box-shadow: ${e.theme.shadow.md};
    padding: 0.25rem 0;

    ${BO} {
      flex: 1;
      gap: 0.2rem;
      justify-content: center;
      min-width: 0;
      padding: 0.3rem 0.6rem;
    }

    /* CenteredCard's align-items: center (needed to center these cards' content when expanded)
       otherwise lets a flex-column child shrink-wrap to its own full content width instead of the
       card's allotted share — silently defeating the overflow/ellipsis rules below and letting a
       long balance or PP status string visually spill into the neighboring card. An explicit
       width pins each child to the card's actual width so truncation has something to truncate
       against. */
    ${qD} {
      font-size: 1em;
      overflow: hidden;
      padding: 0;
      text-overflow: ellipsis;
      white-space: nowrap;
      width: 100%;
    }

    p {
      font-size: 0.85em;
      margin: 0;
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
      width: 100%;
    }
  `}
`,rk=K.div`
  height: 16px;
  margin-top: calc(-0.85rem - 16px);
`,ik=K.div`
  align-items: center;
  column-gap: ${e=>e.theme.space.sm};
  display: flex;
  grid-area: name;
  min-width: 0;
  width: 100%;
`,ak=K.div`
  grid-area: details;
  font-size: ${e=>e.theme.type.scale.xs.size};
  line-height: ${e=>e.theme.type.scale.xs.lineHeight};
  margin-top: ${e=>e.theme.space.xs};
  padding-top: ${e=>e.theme.space.xs};
  border-top: 1px solid ${e=>e.theme.color.border};
`,ok=K.div`
  align-items: center;
  background: ${e=>e.theme.color.surfaceRaised};
  border-bottom: 2px solid ${e=>e.theme.color.warn};
  box-shadow: ${e=>e.theme.shadow.sm};
  color: ${e=>e.theme.color.text};
  display: flex;
  flex-wrap: wrap;
  gap: ${e=>e.theme.space.md};
  justify-content: center;
  left: 0;
  padding: calc(${e=>e.theme.space.sm} + env(safe-area-inset-top))
    calc(${e=>e.theme.space.lg} + env(safe-area-inset-right))
    ${e=>e.theme.space.sm}
    calc(${e=>e.theme.space.lg} + env(safe-area-inset-left));
  position: fixed;
  right: 0;
  top: 0;
  z-index: 900;

  [data-pane] & {
    position: sticky;
  }
`,sk=K.div`
  height: ${e=>e.$height}px;

  [data-pane] & {
    display: none;
  }
`,ck=K.p`
  color: ${e=>e.theme.color.textMuted};
  font-size: ${e=>e.theme.type.scale.sm.size};
  line-height: ${e=>e.theme.type.scale.sm.lineHeight};
  margin: 0;
`,lk=K.p`
  color: ${e=>e.theme.color.textMuted};
  margin: 0;
`,uk=K.h3`
  align-items: baseline;
  column-gap: ${e=>e.theme.space.sm};
  display: flex;
  font-family: ${e=>e.theme.font.display};
  font-size: ${e=>e.theme.type.scale.lg.size};
  line-height: ${e=>e.theme.type.scale.lg.lineHeight};
  font-weight: 700;
  flex-shrink: 0;
  margin: 0;

  @container game-pane (max-width: 40rem) {
    font-size: ${e=>e.theme.type.scale.md.size};
    line-height: ${e=>e.theme.type.scale.md.lineHeight};
  }
`,dk=K.span`
  cursor: pointer;
  flex-shrink: 0;
  min-width: 2.2rem;

  &:focus-visible {
    outline: 2px solid ${e=>e.theme.color.accent};
    outline-offset: 2px;
    border-radius: ${e=>e.theme.radius.sm};
  }
`,fk=K.details`
  summary {
    cursor: pointer;
    list-style: none;
    user-select: none;
    width: fit-content;
    max-width: 100%;
    border-radius: ${e=>e.theme.radius.sm};
  }

  summary:focus-visible {
    outline: 2px solid ${e=>e.theme.color.accent};
    outline-offset: 2px;
  }

  summary::-webkit-details-marker {
    display: none;
  }

  summary h2 {
    display: inline;
    margin: 0;
  }

  /* A summary holding a CardTitleGroup spans the card so its effect can sit at the right edge; only
     the name itself stays clickable (the empty gap must not toggle the disclosure). */
  summary:has(${PO}) {
    pointer-events: none;
    width: 100%;
  }

  summary:has(${PO}) h2 {
    pointer-events: auto;
  }

  p {
    margin-top: 0.3rem;
  }
`,pk=K.span`
  color: ${e=>e.theme.color.text};
  font-size: ${e=>e.theme.type.scale.sm.size};
  line-height: ${e=>e.theme.type.scale.sm.lineHeight};
  font-variant-numeric: tabular-nums;
  font-weight: 500;
  margin: 0;
  ${OO}

  @container game-pane (max-width: 24.5rem) {
    font-size: ${e=>e.theme.type.scale.xs.size};
    line-height: 1.15;
  }
`,mk=K(aa)`
  grid-area: buy;
  width: 100%;
  font-size: ${e=>e.theme.type.scale.sm.size};
  font-weight: 700;
  min-height: 2rem;
  padding: 0 0.6em;
  ${OO}

  @container game-pane (max-width: 40rem) {
    font-size: ${e=>e.theme.type.scale.xs.size};
    padding: 0 0.5em;
  }
`,hk=K(oa)`
  flex: 0 1 auto;
  min-width: 0;
  overflow: hidden;
  white-space: nowrap;
  text-overflow: ellipsis;
  padding-right: 0.5em;
  font-variant-numeric: tabular-nums;
`,gk=K.span`
  font-weight: 800;
`,_k=K(sa)`
  flex: 1 0 auto;
  text-align: right;
`,vk=K(aa)`
  grid-area: upgrade;
  width: 100%;
  font-size: ${e=>e.theme.type.scale.sm.size};
  min-height: 2rem;
  padding: 0 0.5em;
  ${OO}

  @container game-pane (max-width: 40rem) {
    font-size: ${e=>e.theme.type.scale.xs.size};
    padding: 0 0.4em;
  }
`,yk=(e,t)=>t===`base`?Qa(e):t===`bytes`?$a(e):`${X(e)} ${Rn(t)}`,bk=(e,t)=>Math.min(100,Math.round(e/t*100)),xk=e=>(Math.round(e*100)/100).toFixed(2).replace(/\.?0+$/,``),Sk=e=>Math.round((e-1)*100),Ck=e=>(Math.round((e-1)*100*100)/100).toFixed(2).replace(/\.?0+$/,``),wk=(e,{precise:t=!1}={})=>e>=2?`${xk(e)}x`:`+${t?Ck(e):Sk(e)}%`,Tk=({game:e,showOfflineProgress:t=!0,tabletSinglePage:n=!1,showMission:r=!0,factoryTitleAction:i,onOpenHyperscale:a,hasNotchBalances:o=!1,resetPreview:s=!1})=>{let c=(0,W.useId)(),{actions:l,claimOfflineAdReward:u,dismissOfflineProgress:d,offlineProgress:f,state:p}=e,m=_n(),{purge:h}=p,g=e.goal?null:SE(p),_=r?g:null,v=lc(p)===0&&(p.era?.count??0)===0&&!Z(p),y=v&&g?.id===`googol`,b=e.goal||!v||y,x=p.resources[Bn]>=ho(p),S=fl(p),C=p.prestigeDoublePpLevel??0,w=ks(p),T=Os(h.count,w),E=Uc(p),D=zl(p.resources[Bn],C,fl(p)),O=y?bk(g.now.progress.current,g.now.progress.target):Ol(p.resources[Bn],ho(p)),k=Al(p.resources[Bn],kl(p)),A=Math.round(k*100),j=p.resources[Bn],M=to(j),ee=Qa(j),N=!!Z(p)&&ro(p,Z(p).id),P=p1(ho(p)),te=N?0:Math.max(1,D),ne=S&&x?`Purge (optional — claim accumulated PP)`:`Purge (requires ${P})`,F=N?`${ne} — completes the challenge repeat, awards no Purge Points`:`${ne} — awards +${X(te)} Purge Point${te===1?``:`s`}`,[I]=(0,W.useState)(()=>new Set(q.filter(e=>Tl(p)(e)).map(e=>e.id))),[L,re]=(0,W.useState)(()=>new Set),ie=e=>{L.has(e)||l?.recordTitleDescriptionOpened?.(),re(t=>{let n=new Set(t);return n.has(e)?n.delete(e):n.add(e),n})},R=e=>{!e.defaultPrevented&&!e.currentTarget.parentElement.open&&l?.recordTitleDescriptionOpened?.()},ae=(0,W.useRef)(null),oe=(0,W.useRef)(new Map),z=(0,W.useRef)(new Map);(0,W.useEffect)(()=>{if(typeof IntersectionObserver>`u`)return;let e=new IntersectionObserver(e=>{e.forEach(e=>{if(e.isIntersecting)return;let t=e.target.dataset.tierId;re(e=>{if(!e.has(t))return e;let n=new Set(e);return n.delete(t),n})})});return ae.current=e,()=>e.disconnect()},[]);let B=e=>(z.current.has(e)||z.current.set(e,t=>{let n=ae.current,r=oe.current.get(e);n&&r&&r!==t&&n.unobserve(r),t?(oe.current.set(e,t),n&&n.observe(t)):oe.current.delete(e)}),z.current.get(e)),[se,ce]=(0,W.useState)(!1),le=`${c}-global-multipliers`,V=()=>{xt?(C9(vt.current),ce(!0)):ce(e=>!e)},H=wl(p),ue=Z(p),de=e=>ue?.effect===e,fe=ue?` — disabled by challenge ${ue.id} ${ue.codename}`:``,U=h.count===0,pe=!!e.buyUnitMode,me=!!e.buyMaxMode&&au(p)&&!pe,he=yo(p),ge=H&&U&&!ue,_e=H,ve=!!ue||_e||!!e.goal||dg(p.intro??{}).length>0,ye=fo(p),be=p.purchaseLevels?.[ye.id]??1,xe=Tl(p)(ye),Se=tl(p),Ce=p.purchaseLevels?.[Se.id]??1,we=p.scaleUpCount??0,Te=!!(ue||e.goal)||hc(p),Ee=nl(p),De=Math.max(0,be-1),Oe=Math.max(0,Ce-1),ke=Ee,Ae=bk(Oe,ke),je=!H&&Oe>=Ee,Me=Se.id===ye.id?null:q[q.indexOf(Se)+1],Ne=we>=q.length?null:Me?{symbol:Me.symbol,name:Me.name}:Se.symbol===`QB`&&!de(`overclockDisabled`)?{symbol:`⚡`,name:`Overclock`}:null,Pe=Nl(p),Fe=Number.isInteger(Pe)?String(Pe):Pe.toFixed(2),Ie=Pe===2?`doubles`:`multiplies by ${Fe}`,[Le,Re]=(0,W.useState)(xe);(0,W.useEffect)(()=>{xe&&Re(!0)},[xe]);let ze=al(p)??0,Be=rl(p),Ve=Be,He=1+Ml(p),Ue=1+Ml({...p,overclockLastClaimCompletedLevels:null,overclockCount:0}),We=1+Di,Ge=bk(De,Ve),Ke=!H&&!de(`overclockDisabled`)&&De>=Be,qe=(p.globalTickspeedMultiplier??null)!==null,Je=jl(p),Ye=_s(p),Xe=xs(p),Ze=!H&&!de(`clockSpeedDisabled`)&&Xe&&ys(p),Qe=ws(p),$e=Ts(p),et=p.owned[ye.id]??0,tt=p.lastTierXpConsumed??0,nt=Math.floor(p.purge.xp??0),rt=Ds(tt),it=bk(nt,rt),at=Qe&&$e&&!H&&!de(`restageDisabled`)&&nt>=rt,ot=wk(Es(nt)),st=[e.savesMeta?.activeSlotId,e.sandboxActive,ue?.id,p.era?.count,h.count,H,p.scaleUpCount,Se.id,ze,tt].join(`:`),{requestReset:ct,dialog:lt}=Y7(st),ut=()=>{at&&ct({key:`restage`,prestige:!0,icon:`🧬`,automated:!!(p.autoXpTickspeed&&(p.autoXpTickspeedEnabled??!0)),title:`Restage?`,confirmLabel:`Restage`,gain:`${ot} faster ${ye.symbol} ticks`,lose:[`${X(nt)} XP`,`Your bits`,`Other tiers’ owned units`],note:et>0?null:`You have no ${ye.name} units, so nothing will be left producing.`,keep:[`${ye.name} units`,`Completed tier levels`,`Foundry`,`Purge Points`],run:()=>l.consumeXpForLastTierTickspeed(nt)})},dt=(e=!1)=>{if(!x)return;let t=!!ue;ct({key:`purge`,showOnly:e===!0,prestige:!0,summaryOnly:H,automated:(p.autoPurge??null)!==null&&(p.autoPurgeEnabled??!0),title:ge?`Disk full`:t?H?`Challenge goal reached`:`Complete challenge?`:H?`Purge ready`:`Purge?`,ariaLabel:ge?`Purge required`:void 0,status:H?`Production stopped`:void 0,icon:H?`💾`:`✦`,rewardLabel:t?`Challenge reward`:`Purge reward`,confirmLabel:ge?`Purge now`:t?`Complete challenge`:`Purge`,gain:N?[`Challenge clear`,`No additional PP`]:t?`Unlock ${g1(ue)} speed upgrades`:`+${X(te)} Purge Point${te===1?``:`s`}`,lose:t?[`Progress in this challenge run`]:[`Factory balance`,`Tier levels`,`Accelerate`,`Scale Up`,`Overclock progress`],keep:t?[`Your main run`,`Foundry`,`Permanent progress`]:[`Foundry`,`Existing Purge Points`,`Upgrades`,`Active Power Boosts`],run:l.purge})},ft=()=>{je&&ct({key:`scaleUp:${Se.id}`,prestige:!0,icon:`⏩`,automated:!!(p.autoScaleUp&&(p.autoScaleUpEnabled??!0)),title:`Scale Up · ${Se.symbol}?`,confirmLabel:`Scale Up`,gain:[`×${Fe} production`,...Ne?[`Unlock ${Ne.name}`]:[]],lose:[`Factory balance`,`Tier levels`,`Accelerate progress`],keep:[`Foundry`,`Purge Points`,`Permanent upgrades`,`Prior Scale Up bonuses`],run:l.scaleUp})},pt=()=>{Ke&&ct({key:`overclock`,prestige:!0,icon:`⚡`,automated:!!(p.autoOverclock&&(p.autoOverclockEnabled??!0)),title:`Overclock?`,confirmLabel:`Overclock`,gain:`Accelerate bonus ×${We} per completed ${ye.symbol} level`,lose:[`Factory balance`,`Tier levels`,`Accelerate`,`Scale Up bonuses`],keep:[`Foundry`,`Purge Points`,`Permanent upgrades`],run:l.overclock})},mt=(0,W.useRef)(null);(0,W.useEffect)(()=>{!s&&H&&x&&mt.current!==st&&(mt.current=st,dt(!0))});let ht=bk(p.resources.base??0,vs(p)),[gt,_t]=(0,W.useState)(Xe);(0,W.useEffect)(()=>{Xe&&_t(!0)},[Xe]);let vt=(0,W.useRef)(null),[yt,bt]=(0,W.useState)(!1),xt=yt&&!o,St=se&&!xt;(0,W.useEffect)(()=>{let e=vt.current;if(o||!e||typeof IntersectionObserver>`u`)return;let t=new IntersectionObserver(e=>{let t=e.at(-1);t?.rootBounds&&(t.boundingClientRect.bottom<=t.rootBounds.top?bt(!0):t.intersectionRatio>=1&&bt(!1))},{threshold:[0,1]});return t.observe(e),()=>t.disconnect()},[o]);let Ct=(0,W.useRef)(null),[wt,Tt]=(0,W.useState)(60);(0,W.useEffect)(()=>{let e=Ct.current;if(!e||typeof ResizeObserver>`u`)return;let t=new ResizeObserver(()=>Tt(e.offsetHeight));return t.observe(e),()=>t.disconnect()},[_e]);let Et=(0,W.useRef)(!o&&h.count>=10),Dt=(0,W.useRef)(null),Ot=(0,W.useRef)(0);return Ot.current=_e?wt:null,(0,W.useEffect)(()=>{let e=vt.current;if(!Et.current||!e||typeof IntersectionObserver>`u`)return;let t=requestAnimationFrame(()=>{(0,L1.flushSync)(()=>bt(!0)),S9(e,Dt.current,Ot.current??v9())});return()=>cancelAnimationFrame(t)},[]),(0,J.jsxs)(DO,{$hasProgressBar:!!b,$tabletSinglePage:n,"data-tablet-factory":n?``:void 0,$sprint:!!e.goal?.onToggle,children:[(0,J.jsx)(bO,{onExit:l.exitChallenge,state:p}),_e&&(0,J.jsxs)(J.Fragment,{children:[(0,J.jsxs)(ok,{ref:Ct,"aria-label":`purge available banner`,children:[(0,J.jsxs)(ck,{children:[P,` reached — production has stopped.`]}),(0,J.jsxs)(aa,{"aria-label":F,variant:`prestige`,onClick:dt,title:`Awards Purge Points and resets your resources`,type:`button`,$pulse:!0,children:[(0,J.jsx)(oa,{children:`✦ `}),(0,J.jsx)(sa,{children:N?`Complete challenge`:`Purge +${X(te)} PP`})]})]}),(0,J.jsx)(sk,{$height:wt})]}),b&&(0,J.jsxs)(XO,{$interactive:!!e.goal?.onToggle,"aria-label":e.goal?`goal progress`:y?`googol progress`:`purge progress`,children:[(0,J.jsx)(ua,{role:`progressbar`,"aria-label":e.goal?e.goal.ariaLabel:y?`progress toward a googol`:`progress toward ${P}, when Purge becomes available`,"aria-valuenow":e.goal?e.goal.percent:O,"aria-valuemin":0,"aria-valuemax":100}),e.goal?.onToggle?(0,J.jsxs)(J.Fragment,{children:[(0,J.jsxs)(QO,{$percent:e.goal.percent,"aria-controls":e.goal.panelId,"aria-expanded":e.goal.open,"aria-haspopup":`dialog`,"aria-label":`Sprint progress and controls`,onClick:e.goal.onToggle,ref:e.goal.triggerRef,type:`button`,children:[(0,J.jsx)($O,{children:e.goal.label}),(0,J.jsx)(`span`,{children:e.goal.timeLeft}),(0,J.jsx)(`span`,{"aria-hidden":`true`,children:e.goal.open?`▾`:`▴`})]}),e.goal.panel]}):(0,J.jsx)(ZO,{$percent:e.goal?e.goal.percent:O,children:(0,J.jsx)($O,{children:e.goal?e.goal.label:`${O}% to ${y?`Googol`:`Purge`}`})})]}),(0,J.jsx)(O5,{hidden:ve,title:`Byte Factory`,icon:i?`🏭`:void 0,iconAction:i}),a&&!ue&&!e.goal&&(0,J.jsx)(aa,{type:`button`,variant:`prestige`,onClick:a,children:`⏻ Reboot`}),(0,J.jsx)(Xv,{actions:l,state:p}),t&&(0,J.jsx)(xC,{capRaisable:rc(p),claimOfflineAdReward:u,dismissOfflineProgress:d,offlineProgress:f}),(0,J.jsx)(rk,{ref:vt,"aria-hidden":`true`}),(0,J.jsxs)(nk,{ref:Dt,"data-layout":xt?`cards`:`full`,$sticky:!o,$compressed:xt,$belowBar:_e,$belowBarHeight:wt,children:[(0,J.jsxs)(BO,{$raised:!0,children:[(0,J.jsxs)(KO,{children:[(0,J.jsx)(VO,{"aria-controls":St?le:void 0,"aria-expanded":St,"aria-label":`Money display: ${M}`,onClick:V,title:`Show or hide the global production multipliers currently in effect`,children:(0,J.jsx)(WO,{children:M})}),!xt&&M!==ee&&(0,J.jsx)(GO,{"aria-label":`balance in bits: ${ee}`,children:ee})]}),!xt&&(0,J.jsxs)(J.Fragment,{children:[(0,J.jsx)(qO,{"aria-hidden":`true`,children:Array.from({length:8},(e,t)=>{let n=t/8,r=Math.min(1,Math.max(0,(k-n)/.125));return(0,J.jsx)(JO,{children:(0,J.jsx)(YO,{$fraction:r})},t)})}),(0,J.jsx)(ua,{role:`progressbar`,"aria-label":`progress toward the next power of ten Bytes`,"aria-valuenow":A,"aria-valuemin":0,"aria-valuemax":100})]}),St&&(0,J.jsxs)(tk,{id:le,"aria-label":`global production multipliers`,children:[!U&&(0,J.jsxs)(`li`,{children:[`Playtime bonus: `,p.playtimeBonusUnlocked?`${wk(js(p))} production speed from ${X(Math.floor((p.activePlaySeconds??0)/3600))}h active play`:`not yet unlocked (${X(100)} PP on Firmware → Prestige)`]}),!U&&(0,J.jsxs)(`li`,{children:[`Prestige speed bonus: `,w?`${wk(T)} production speed from ${X(h.count)} Purge${h.count===1?``:`s`}`:`not yet unlocked (${X(1)} PP on Firmware → Prestige)`]}),E>1&&(0,J.jsxs)(`li`,{children:[`Achievement stars: `,wk(E),` production speed`]}),Te&&(0,J.jsxs)(`li`,{children:[`Scale Up: `,we>0?`${we} activation${we===1?``:`s`}; multiplier varies by tier`:`not yet activated (reach ${X(ke)} completed levels on ${Se.name})`]}),gt&&(0,J.jsxs)(`li`,{children:[`Accelerate: `,qe?`${wk(Je,{precise:!0})} faster ticks on every tier`:`not yet active`]}),Le&&(0,J.jsxs)(`li`,{children:[`Overclock: `,ze>0?`The per-level speed bonus is now ${Ck(He)}% (was ${Ck(Ue)}%)`:`not yet claimed (reach ${X(Ve)} completed levels on ${ye.name})`]})]})]}),!U&&(0,J.jsx)(ek,{"aria-label":`purge points display`,$actionable:x,onClick:x?dt:void 0,onKeyDown:e=>{!x||e.key!==`Enter`&&e.key!==` `||(e.preventDefault(),dt())},role:x?`button`:void 0,tabIndex:x?0:void 0,title:x?`Awards Purge Points and resets your resources`:void 0,children:(0,J.jsxs)(HO,{children:[(0,J.jsxs)(UO,{children:[X(h.points),` PP`]}),w&&` · ${wk(T)} production speed`]})})]}),_?.page===`game`&&!_.now.action&&(0,J.jsx)(tE,{mission:_,onShown:e.actions?.recordMissionShown}),(gt||Qe)&&(0,J.jsxs)(zO,{$tabletSinglePage:n,children:[gt&&(0,J.jsxs)(IO,{"aria-label":`global accelerate panel`,children:[(0,J.jsxs)(fk,{children:[(0,J.jsx)(`summary`,{onClick:R,children:(0,J.jsxs)(PO,{children:[(0,J.jsx)(`h2`,{children:`Accelerate`}),(0,J.jsxs)(NO,{title:`Each Accelerate level makes every tier's production ticks faster by this factor (this is the live rate: Overclock raises it and some challenges weaken it)`,onClick:e=>{e.preventDefault(),e.stopPropagation()},children:[`🏭 +`,Ck(He),`%/lvl`]})]})}),(0,J.jsx)(lk,{children:qe?`${wk(Je,{precise:!0})} faster ticks on every tier.`:`Not active yet — spend Bytes to make every tier's production ticks faster, one level at a time.`})]}),(0,J.jsxs)(aa,{"aria-label":qe?`Upgrade Accelerate for ${$a(Ye)} (currently ${wk(Je,{precise:!0})} faster ticks on every tier)`:`Enable Accelerate for ${$a(Ye)}`,color:Ze?`#3b82f6`:`darkgrey`,disabled:!Ze,onClick:l.buyGlobalTickspeedMultiplier,title:`Spend Bytes to make every tier's production ticks faster (more frequent deliveries, not bigger ones) — each level costs the next power of ten${de(`clockSpeedDisabled`)?fe:``}`,type:`button`,$progress:ht,$progressColor:`#3b82f6`,$pulse:Ze,children:[(0,J.jsx)(oa,{children:`🌐 `}),(0,J.jsx)(sa,{children:$a(Ye)}),(0,J.jsx)(ua,{role:`progressbar`,"aria-label":`Accelerate progress`,"aria-valuenow":ht,"aria-valuemin":0,"aria-valuemax":100})]})]}),Qe&&(0,J.jsxs)(LO,{"aria-label":`restage panel`,children:[(0,J.jsxs)(fk,{children:[(0,J.jsx)(`summary`,{onClick:R,children:(0,J.jsxs)(PO,{children:[(0,J.jsx)(`h2`,{children:`Restage`}),(0,J.jsxs)(NO,{title:`Each XP consumed makes ${ye.name} ticks faster by this factor (compounding)`,onClick:e=>{e.preventDefault(),e.stopPropagation()},children:[ye.symbol,` +`,Sk(Es(1)),`%/XP`]})]})}),(0,J.jsxs)(lk,{children:[wk(Es(tt),{precise:!0}),` faster `,ye.name,` ticks`,` `,`from `,X(tt),` XP consumed. Next consumption needs at least `,X(rt),` XP.`]})]}),(0,J.jsxs)(aa,{"aria-label":`Restage: consume ${X(nt)} XP for ${ot} ${ye.name} tickspeed (resets every other tier's owned quantity and Bits to 0)${de(`restageDisabled`)?fe:``}`,variant:`smart`,disabled:!at,onClick:ut,title:$e?et>0?`Consume XP for a compounding +1% ${ye.name} tickspeed per XP (min ${X(rt)} XP right now) — resets every other tier's owned quantity and Bits to 0`:`No ${ye.name} owned right now — Restaging now resets everything with nothing left producing`:void 0,type:`button`,$progress:it,$pulse:at,children:[(0,J.jsx)(oa,{children:`🧬 `}),(0,J.jsxs)(sa,{children:[X(nt),` XP`]}),(0,J.jsx)(ua,{role:`progressbar`,"aria-label":`${ye.name} Restage progress`,"aria-valuenow":it,"aria-valuemin":0,"aria-valuemax":100})]})]})]}),(0,J.jsx)(kO,{$tabletSinglePage:n,children:q.map((e,t)=>{if(!Tl(p)(e))return null;let n=p.resources[e.id]??0,r=p.owned[e.id]??0,i=nu(p,e.id),a=tu(p,e),o=p.purchaseLevels?.[e.id]??1,s=Math.max(0,o-1),u=p.purchaseLevelProgress?.[e.id]??0,d=lo(p,e.id)??e,f=cs(d,o,he,u,a,2**53-1),h=pe?Math.min(1,f):f,g=ss(d,o,he,u,1),_=h>0?ss(d,o,he,u,h):g,v=f>0&&!H,y=u/he*100,b=h/he*100,x=p.tickspeedLevels?.[e.id]??1,S=hs(x)*(e.id===ye.id?Es(p.lastTierXpConsumed??0):1),C=wk(S),w=Zc(o,Xc(p)),D=$c(p,e.id),O=Math.floor(r*T*E*D*w*co(p,e.id)),k=e.producesResourceId===`base`?Qa(O):e.producesResourceId===`bytes`?$a(O):`${X(O)} ${Rn(e.producesResourceId)}`,A=zn(e.id),j=Pl(p,e.id),M=Ig(p,e.id,x+1),ee=Lg(p,e.id,x+1),N=n>=ee&&!H&&!Rg(p,e.id),P=me?hu(p,e.id):{levels:0,cost:0,lastLevelCost:0,partialQuantity:0,partialCost:0},te=P.levels>0?`Buy ${X(P.levels)} full level${P.levels===1?``:`s`} for ${Qa(P.cost)} total; highest level costs ${Qa(P.partialQuantity>0?P.partialCost:P.lastLevelCost)}${P.partialQuantity>0?` (${P.partialQuantity} of ${he} purchases toward the next level)`:``} (${X(s)} completed levels)`:`Buy${h>1?` ×${h}`:``} for ${Qa(_)} (${X(s)} completed levels, ${X(u)} of ${he} purchased toward the next)`,ne=`Tickspeed multiplier (+10% faster ticks) for ${yk(M,e.id)}${ee>M+1?` (requires ${yk(ee,e.id)} owned)`:``}`,F=P.levels>0?`+${X(P.levels)}`:``,re=`⚙ ${yk(M,e.id)}`,R=bk(n,ee),ae=m.tierAccents[t%m.tierAccents.length],oe=L.has(e.id),z=`${c}-${e.id}-details`,se=uw(p.intro,t);return(0,J.jsxs)(jO,{ref:B(e.id),"data-tier-id":e.id,"aria-label":`${e.name} layer`,$accent:ae,$animateReveal:!I.has(e.id),$boosted:se,children:[(0,J.jsxs)(ik,{children:[(0,J.jsx)(uk,{children:(0,J.jsxs)(dk,{title:e.name,role:`button`,tabIndex:0,"aria-expanded":oe,"aria-controls":z,onClick:()=>ie(e.id),onKeyDown:t=>{(t.key===`Enter`||t.key===` `)&&(t.preventDefault(),ie(e.id))},children:[(0,J.jsx)(ua,{children:e.name}),(0,J.jsx)(`span`,{"aria-hidden":`true`,children:e.symbol})]})}),(0,J.jsxs)(pk,{title:`Owned`,children:[(0,J.jsx)(ua,{children:`Owned: `}),X(r)]})]}),oe&&(0,J.jsx)(ak,{id:z,children:(0,J.jsx)(wO,{stats:[[`Output`,`+${k.replace(/ (B|b)$/,(e,t)=>t===`B`?` Bytes`:` bits`)}`,`Every ${xk(j)}s`],[`Next level`,`${X(u)} / ${he}`,`Buys spend bits`],...w>1?[[`Purchase bonus`,`×${xk(w)}`,`${X(i)} lifetime buys`]]:[],...D>1?[[`Scale Up bonus`,`×${xk(D)}`]]:[]],note:[...xk(A)===xk(j)?[]:[`Base ${xk(A)}s`],...S>1?[`Tier speed ×${xk(S)}`]:[],...Je>1?[`Global speed ×${xk(Je)}`]:[],...se?[fw(p.intro,t)]:[]].join(` · `)})}),(0,J.jsxs)(vk,{"aria-label":ne,variant:`success`,disabled:!N,onClick:()=>l.buyTickspeedMultiplier(e.id),title:`Tickspeed multiplier level ${x} (${C} faster ticks) — the next level makes it 10% more`,$progress:R,$pulse:N,children:[(0,J.jsx)(la,{children:re}),(0,J.jsx)(ua,{role:`progressbar`,"aria-label":`${e.name} tickspeed multiplier progress`,"aria-valuenow":R,"aria-valuemin":0,"aria-valuemax":100})]}),(0,J.jsxs)(mk,{"aria-label":te,variant:`plain`,disabled:!v,onClick:()=>l.buyTierQuantity(e.id),title:`Buy ${e.name} to increase your ${Rn(e.producesResourceId)} production — completing every level (${he} purchases) also multiplies it by ×${Xc(p)}`,$progress:y,$secondaryProgress:b,$pulse:v,children:[(0,J.jsxs)(hk,{children:[`🛒 `,X(s),F&&(0,J.jsx)(gk,{children:F})]}),(0,J.jsx)(_k,{children:Qa(P.levels>0?P.partialQuantity>0?P.partialCost:P.lastLevelCost:_)}),(0,J.jsx)(ua,{role:`progressbar`,"aria-label":`${e.name} cost-block progress`,"aria-valuenow":u,"aria-valuemin":0,"aria-valuemax":he})]})]},e.id)})}),(Te||Le)&&(0,J.jsxs)(zO,{$tabletSinglePage:n,children:[Te&&(0,J.jsxs)(FO,{"aria-label":`scale up panel`,children:[(0,J.jsxs)(fk,{children:[(0,J.jsx)(`summary`,{onClick:R,children:(0,J.jsxs)(PO,{children:[(0,J.jsx)(`h2`,{children:`Scale Up`}),(0,J.jsxs)(NO,{title:`${Pe===2?`Doubles`:`Multiplies`} production for tiers unlocked so far`,onClick:e=>{e.preventDefault(),e.stopPropagation()},children:[`🏭 ×`,Fe,Ne&&(0,J.jsxs)(J.Fragment,{children:[` · `,(0,J.jsxs)(`span`,{role:`img`,"aria-label":`Next unlock: ${Ne.name}`,children:[`🔓 `,Ne.symbol]})]})]})]})}),(0,J.jsxs)(lk,{children:[`Resets tiers and `,Ie,` production of every tier unlocked so far`,Ne?`, and leads to ${Ne.name}`:``,`. Needs `,X(ke),` completed `,Se.name,` levels.`]})]}),(0,J.jsxs)(aa,{"aria-label":`Scale Up (requires ${ke} completed ${Se.name} levels) — ${Ie} production for tiers unlocked so far${Ne?` and unlocks ${Ne.symbol===`⚡`?Ne.name:Ne.symbol}`:``}`,color:je?`#22d3ee`:`darkgrey`,disabled:!je,onClick:ft,title:`Resets tiers, ${Ie} production for tiers unlocked so far${Ne?`, and leads to ${Ne.name}`:``} — requires ${ke} completed ${Se.name} levels`,type:`button`,$progress:Ae,$progressColor:`#22d3ee`,$pulse:je,children:[(0,J.jsx)(oa,{children:`⏩ `}),(0,J.jsxs)(sa,{children:[Se.symbol,` `,X(Oe),`/`,X(ke)]}),(0,J.jsx)(ua,{role:`progressbar`,"aria-label":`Scale Up progress`,"aria-valuenow":Ae,"aria-valuemin":0,"aria-valuemax":100})]})]}),Le&&(0,J.jsxs)(RO,{"aria-label":`overclock panel`,children:[(0,J.jsxs)(fk,{children:[(0,J.jsx)(`summary`,{onClick:R,children:(0,J.jsxs)(PO,{children:[(0,J.jsx)(`h2`,{children:`Overclock`}),(0,J.jsxs)(NO,{title:`Each completed level multiplies the per-level speed bonus`,onClick:e=>{e.preventDefault(),e.stopPropagation()},children:[`🌐 +`,xk(10),`%/lvl`]})]})}),(0,J.jsx)(lk,{children:ze>0?`The per-level speed bonus is now ${Ck(He)}% (was ${Ck(Ue)}%).`:`Not claimed yet — reach ${X(Ve)} completed ${ye.name} levels. Each completed level then multiplies the per-level speed bonus by ×${We}.`})]}),(0,J.jsxs)(aa,{"aria-label":`Overclock (requires ${Ve} completed ${ye.name} levels) — resets Scale Up's bonus; each completed ${ye.name} level (${X(De)} now) multiplies the per-level speed bonus by ×${We}`,color:Ke?`#fb923c`:`darkgrey`,disabled:!Ke,onClick:pt,title:`Resets tiers (and Scale Up's bonus); each completed ${ye.name} level multiplies the per-level speed bonus by ×${We} — requires ${Ve} completed levels${de(`overclockDisabled`)?fe:``}`,type:`button`,$progress:Ge,$progressColor:`#fb923c`,$pulse:Ke,children:[(0,J.jsx)(oa,{children:`⚡ `}),(0,J.jsxs)(sa,{children:[ye.symbol,` `,X(De),`/`,X(Ve)]}),(0,J.jsx)(ua,{role:`progressbar`,"aria-label":`Overclock progress`,"aria-valuenow":Ge,"aria-valuemin":0,"aria-valuemax":100})]})]})]}),lt]})},Ek=5e3,Dk=Date.UTC(2020,0,1),Ok=Date.UTC(2100,0,1),kk=(e,t)=>{if(!e)return null;if(typeof e.get==`function`)return e.get(t);let n=Object.keys(e).find(e=>e.toLowerCase()===t);return n?e[n]:null},Ak=async e=>kk((await fetch(`/tens/?time-sync=${e}`,{method:`HEAD`,cache:`no-store`})).headers,`date`),jk=async({request:e=Ak,now:t=Date.now,timeoutMs:n=Ek}={})=>{let r=t(),i,a;try{i=await Promise.race([e(r),new Promise((e,t)=>{a=setTimeout(()=>t(Error(`timeout`)),n)})])}catch(e){return{ok:!1,reason:e?.message===`timeout`?`timeout`:`offline`}}finally{clearTimeout(a)}let o=t(),s=typeof i==`string`?Date.parse(i):NaN;if(!Number.isFinite(s)||s<Dk||s>=Ok)return{ok:!1,reason:`invalid`};let c=s+500+(o-r)/2;return{ok:!0,offsetMs:Math.round(c-o),serverNowMs:Math.round(c)}},Mk=e=>Number.isFinite(e)&&e>0?Math.round(e*100):0,Nk=12e4,{reportHackathon:Pk,ensureArenaAccount:Fk,showHackathonLeaderboard:Ik}=(({platform:e=y2,load:t=null,leaderboards:n=k2,signInTimeoutMs:r=Nk}={})=>{let i=null,a=null,o=new Map,s=()=>!t||!e||!Object.hasOwn(v2,e)?Promise.resolve(null):i??=t().then(t=>t?.platform===e&&t.provider===v2[e]?t:null,()=>null),c=async e=>{let t=a??Promise.race([e.signIn().then(e=>!!e?.signedIn,()=>!1),new Promise(e=>{setTimeout(()=>e(!1),r)})]);a=t;let n=await t;return!n&&a===t&&(a=null),n},l=async(e,t,r)=>{let i=await s(),a=i&&n[e]?.[i.platform];if(!a||o.get(e)===t)return`skipped`;if(!await c(i))return`failed`;try{return await i.submitScore(a,r),o.set(e,t),`sent`}catch{return`failed`}};return{reportHackathon:async({weekId:e,weekPoints:t,level:n})=>{let r=Mk(t),i=r>0?l(`hackathonWeek`,`${e}:${r}`,r):Promise.resolve(`skipped`),a=l(`hackathonLevel`,String(n),n);return{week:await i,level:await a}},ensureArenaAccount:async()=>{let e=await s();return!!e&&c(e)},showHackathonLeaderboard:async()=>{let e=await s(),t=e&&n.hackathonWeek[e.platform];if(!t||!await c(e))return!1;try{return await e.showLeaderboard(t),!0}catch{return!1}}}})(),Lk=2**53-1,Rk=e=>e?Wl:Lk,zk=(e,t=null)=>n=>{let r=k3(null,e,{fromLastTick:!0})(n);return t&&S3(n)?k3(t,e)(r):r},Bk=e=>S3(e)?zk(Date.now())(e):e,Vk=(e,t,n=Lk)=>{let r=e>0?Yl(e,nc(t)):0;return r<=0?null:{state:Xl(e,n)(zk(Date.now())(t)),offlineProgress:e>600?{elapsedRealSeconds:e,effectiveSeconds:r,capSeconds:nc(t)}:null}},Hk=()=>{Bb();let e=a8(),t=_8(),n=typeof document>`u`||document.visibilityState===`visible`?b8():null;if(!t)return{state:os(),offlineProgress:null,incompatibleSaveReason:e,baselineEarned:{},baselineChallengeIds:[]};let r=x8(),i=Date.now(),a=Vk(r?(i-r)/1e3:0,t,Rk(I8()))??{state:Bk(t),offlineProgress:null};return{...a,state:Ng(wo(n===null?a.state:Zl((i-n)/1e3)(a.state))),incompatibleSaveReason:null,baselineEarned:t.achievements?.earned??{},baselineChallengeIds:d1(t)}},Uk=e=>{let t=Vk(Number.isFinite(e.timestamp)?(Date.now()-e.timestamp)/1e3:0,e.state,Rk(e.buyUnitMode));return{state:t?.state??Bk(e.state),offlineProgress:t?.offlineProgress,baselineEarned:e.state.achievements?.earned,baselineChallengeIds:d1(e.state),buyMaxMode:e.buyMaxMode,buyUnitMode:e.buyUnitMode}},Wk=e=>`tens_player_sandbox_${e}`;w1(`SandboxFile`),Promise.resolve();var Gk=async e=>localStorage.getItem(Wk(e)),Kk=async e=>{let t=await Gk(e);if(t===null)return null;try{let{sandboxId:e,timestamp:n,state:r,buyMaxMode:i,buyUnitMode:a}=JSON.parse(t),o=typeof e==`string`&&g8(JSON.stringify(r));return o?{sandboxId:e,timestamp:n,state:o,buyMaxMode:!!i,buyUnitMode:!!a}:{incompatible:!0}}catch{return{incompatible:!0}}},qk=(e,t,{buyMaxMode:n,buyUnitMode:r})=>JSON.stringify({sandboxId:e,timestamp:Date.now(),buyMaxMode:n,buyUnitMode:r,state:{saveSchemaVersion:3,...t,sandboxId:e}}),Jk=()=>Object.assign(Error(`Sandbox already exists`),{code:`sandbox_exists`}),Yk=()=>Object.assign(Error(`Sandbox was replaced`),{code:`sandbox_replaced`}),Xk=async(e,t,n,r,i=`update`)=>{let a=qk(t,n,r),o=Wk(e),s=localStorage.getItem(o);if(i===`fork`&&s!==null)throw Jk();if((i===`update`||i===`restore`)&&JSON.parse(s)?.sandboxId!==t)throw Yk();localStorage.setItem(o,a)},Zk=`tens_sandbox_session`,Qk=()=>{try{let e=JSON.parse(localStorage.getItem(Zk));return e&&typeof e.sandboxId==`string`&&typeof e.slotId==`string`&&Number.isFinite(e.lastSeenAt)?e:null}catch{return null}},$k=e=>{try{localStorage.setItem(Zk,JSON.stringify(e))}catch{}},eA=e=>{try{Qk()?.sandboxId===e&&localStorage.removeItem(Zk)}catch{}},tA=6e4,nA=5e3,rA=6e4,iA=10,aA=()=>{let[e]=(0,W.useState)(Hk),[t,n]=(0,W.useState)(e.state),r=(0,W.useRef)(null),i=(0,W.useRef)(!1),a=(0,W.useCallback)(()=>!i.current&&document.visibilityState===`visible`?r.current:null,[]),o=(0,W.useCallback)((e,t)=>{(t||r.current===e)&&(r.current=t?e:null,n(k3(a(),Date.now())))},[a]),[s,c]=(0,W.useState)(e.offlineProgress),[l,u]=(0,W.useState)(e.incompatibleSaveReason),[d,f]=(0,W.useState)(()=>Bb()),[p,m]=(0,W.useState)(()=>Gb()),[h,g]=(0,W.useState)(()=>Vb()),[_,v]=(0,W.useState)(Yb),[y,b]=(0,W.useState)(null),[x]=(0,W.useState)(()=>{let e=Qk();return e&&!Vb()&&Date.now()-e.lastSeenAt<=6e5?e:null}),[S,C]=(0,W.useState)(!!x),[w,T]=(0,W.useState)(!1),E=(0,W.useRef)(0),D=(0,W.useRef)(null),O=(0,W.useRef)(!1),k=(0,W.useRef)(null),A=(0,W.useRef)(0),j=y!==null,M=(0,W.useRef)(null),[ee,N]=(0,W.useState)(!1),P=(0,W.useRef)(!1),te=(0,W.useRef)(-1/0),ne=(0,W.useRef)(null),F=(0,W.useRef)(0),I=e=>{F.current+=1,n(l0(p0(e)))},L=()=>`${Hb()}|${D.current??``}|${O.current}|${F.current}`,re=d.supporterUnlocked,[ie,R]=(0,W.useState)([]),[ae,oe]=(0,W.useState)(()=>({epoch:0,earned:e.baselineEarned,challengeIds:e.baselineChallengeIds})),z=(0,W.useCallback)((e,t=null)=>{oe(n=>({epoch:n.epoch+1,earned:t?.baselineEarned??e?.achievements?.earned??{},challengeIds:t?.baselineChallengeIds??d1(e)}))},[]),B=(0,W.useRef)(t);(0,W.useEffect)(()=>{B.current=t},[t]);let se=(0,W.useCallback)(()=>{f(Bb()),m(Gb())},[]),ce=(0,W.useCallback)((e,t)=>{J1();let r=performance.now(),i=document.visibilityState===`visible`,a=window.matchMedia?.(`(prefers-reduced-motion: reduce)`)?.matches===!0;n(y0(e,t,{at:r,visible:i,reducedMotion:a}))},[]),[le,V]=(0,W.useState)(N8),H=(0,W.useRef)(le),ue=(0,W.useCallback)(e=>{H.current=!!e,D.current||P8(!!e),V(!!e)},[]),[de,fe]=(0,W.useState)(I8),U=(0,W.useRef)(de),pe=(0,W.useCallback)(e=>{U.current=!!e,D.current||L8(!!e),fe(!!e);let t=e?2:1;n(e=>l1(`buyModesTried`,(e.achievements?.counters?.buyModesTried??0)|t)(e))},[]),me=(0,W.useCallback)(()=>({buyMaxMode:H.current,buyUnitMode:U.current}),[]),he=(0,W.useCallback)((e,t=!1)=>{e.sandboxId?(t||!O.current)&&(e.lastWriteAt=Date.now(),Xk(e.slotId,e.sandboxId,e.state,e).catch(()=>{})):h8(e.state,e.slotId)},[]),ge=(0,W.useCallback)((e,t)=>{let n=k.current;if(!n)return;let r=e(n.state);r!==n.state&&(n.state=r,he(n)),t&&(n.offlineProgress=t)},[he]);(0,W.useEffect)(()=>{let e=Date.now(),t=null,r=()=>{let t=Date.now(),r=(t-e)/1e3;if(D.current&&document.visibilityState===`visible`&&t-e>6e5&&T(!0),r>2){let i=Rk(U.current),o=k.current;if(o){let e=Vk(r,o.state,Rk(o.buyUnitMode));e&&ge(()=>e.state,e.offlineProgress)}let s=nc(B.current),l=Yl(r,s);if(l>0){let o=a(),u=document.visibilityState===`visible`;n(e=>{let n=Xl(r,i)(zk(t,o)(e));return u?Ng(n):n}),r>600&&c({elapsedRealSeconds:r,effectiveSeconds:l,capSeconds:s}),e=Date.now();return}}let i=.1,o=document.visibilityState===`visible`&&!S;if(r<=2&&k.current){let e=Rk(k.current.buyUnitMode);ge(Jl(i,e,{isActivePlay:!1}))}let s=performance.now(),l=o&&!a()&&!O.current;n(e=>{let t=b0(e,s,o),n=e[f0]?.until<=s?p0(e):e,r=Jl(i,Rk(U.current),{isActivePlay:o,observeFoundryBuffers:!0,productionPause:t})(n),a=o?oc(i)(r):r;return l&&!t?d0(e,a,s):a}),e=Date.now()},o=window.setInterval(r,100),s=()=>{i.current=!0;let e=Date.now();!D.current&&t===null&&(t={slotId:Hb(),at:e},y8(e,t.slotId));let r=k3(null,e);n(e=>r(l0(p0(e))))},l=()=>{if(document.visibilityState===`visible`){if(i.current=!1,!D.current){let e=Hb(),r=b8(e)??(t?.slotId===e?t.at:null);r!==null&&n(Zl((Date.now()-r)/1e3))}t=null,r(),n(Ng),n(k3(a(),Date.now()))}else s(),n(Kl),k.current?.sandboxId&&!O.current&&he(k.current,!0)},u=e=>{e.persisted&&document.visibilityState===`visible`&&l()};return document.addEventListener(`visibilitychange`,l),window.addEventListener(`pagehide`,s),window.addEventListener(`pageshow`,u),()=>{window.clearInterval(o),document.removeEventListener(`visibilitychange`,l),window.removeEventListener(`pagehide`,s),window.removeEventListener(`pageshow`,u)}},[a,he,S,ge]),(0,W.useEffect)(()=>{let e=window.setInterval(()=>{let e=Date.now(),t=performance.now(),r=ne.current;ne.current={now:e,mono:t},r&&Math.abs(e-r.now-(t-r.mono))>nA&&(M.current=null,te.current=-1/0,N(!1));let i=M.current,o=!b2||!ar.enabled||i===null?e=>e:eb(e+i);ge(t=>o(k3(null,e,{fromLastTick:!0})(t)));let s=a();n(n=>{let r=o(k3(s,e,{fromLastTick:!0})(n)),i=s&&n.daily?.runs?.[s],a=s&&r.daily?.runs?.[s];return i&&a&&i.startedAt===a.startedAt&&e-i.lastTickAt<2e3?d0(n,r,t,!1,i.game,a.game,`sprint:${s}:${i.startedAt}`):r}),b2&&ar.enabled&&i===null&&!P.current&&e-te.current>=tA&&($6(B.current)||k.current&&$6(k.current.state))&&(P.current=!0,te.current=e,jk().then(e=>{P.current=!1,e.ok&&(M.current=e.offsetMs,N(!0))}))},1e3);return()=>window.clearInterval(e)},[a,ge]);let _e=t.hackathon?.problems,ve=t.hackathon?.level,ye=t.hackathon?.joinedAt!=null,[be,xe]=(0,W.useState)(0),Se=(0,W.useRef)(0);(0,W.useEffect)(()=>{if(!b2||!ar.enabled||!ee||!ye||y||h||M.current===null)return;let e=y6(Date.now()+M.current),t=!1,n=null;return Pk({weekId:e,weekPoints:B6(B.current,e),level:ve}).then(e=>{t||(Object.values(e??{}).includes(`failed`)?(Se.current+=1,Se.current<=iA&&(n=window.setTimeout(()=>xe(e=>e+1),rA))):Se.current=0)}),()=>{t=!0,n!==null&&window.clearTimeout(n)}},[h,ye,ve,_e,ee,be,y]),(0,W.useEffect)(()=>{y===D.current&&(y?O.current||(A.current=Date.now(),Xk(k.current.slotId,y,t,me()).catch(()=>{})):h8(t,h?void 0:d.activeSlotId))},[le,de,me,h,y,d.activeSlotId,t]),(0,W.useEffect)(()=>{if(!y)return;let e=()=>{if(D.current!==y)return;let e=Date.now();E.current=e,$k({slotId:k.current.slotId,sandboxId:y,lastSeenAt:e})},t=document.visibilityState===`hidden`,n=()=>{t||D.current!==y||O.current||(t=!0,e())},r=()=>{document.visibilityState===`hidden`?n():Date.now()-E.current>6e5?T(!0):(t=!1,e())},i=window.setInterval(()=>{!t&&document.visibilityState===`visible`&&!O.current&&e()},1e3),a=e=>{e.persisted&&document.visibilityState===`visible`&&r()};return document.addEventListener(`visibilitychange`,r),window.addEventListener(`pagehide`,n),window.addEventListener(`pageshow`,a),()=>{window.clearInterval(i),document.removeEventListener(`visibilitychange`,r),window.removeEventListener(`pagehide`,n),window.removeEventListener(`pageshow`,a)}},[me,y]),(0,W.useEffect)(()=>{if(!re){R([]);return}let e=()=>{let e=B.current;R(t=>{let n=[...t,{t:Date.now(),money:e.resources?.base??0,prestigePoints:e.purge?.points??0}];return n.length>60?n.slice(n.length-60):n})};e();let t=window.setInterval(e,mi);return()=>window.clearInterval(t)},[re,d.activeSlotId,h,y]);let Ce=(0,W.useRef)(o1()),we=(0,W.useCallback)(e=>{if(!B.current.intro?.mainGameUnlocked)return;let{rush:t,count:r}=a1(Ce.current,e,Date.now());Ce.current=t,r>(B.current.achievements?.counters?.maxRapidClicks??0)&&n(s1(r))},[]),Te=(0,W.useMemo)(()=>{let e=(e,t)=>n(n=>(H.current&&au(n)?t:e)(n)),t=(e,t=!1)=>{let r=performance.now(),i=document.visibilityState===`visible`,a=q1();n(n=>{let o=t||U.current?u1(iu(e,1),e,t?void 0:Wl)(n):u1(H.current&&au(n)?fu(e):iu(e,Lk),e)(n);return i?d0(n,o,r,a):o})};return{recordButtonClick:we,openManualLink:()=>n(c1),recordEasterEgg:(e,t=1)=>n(l1(e,t)),recordTitleDescriptionOpened:()=>n(l1(`titleDescriptionOpened`)),markGuideSeen:e=>n(Vy(e)),recordMissionShown:e=>n(CE(e)),buyTierQuantity:e=>t(e),buySingleTierUnit:e=>t(e,!0),buyTickspeedMultiplier:t=>e(zg(t),cu(zg(t))),buyAutobuyerIntervalUpgrade:e=>n(Zg(e)),buyAutomationIntervalUpgrade:e=>n(i_(e)),buyTierTickspeedIntervalUpgrade:e=>n(c_(e)),setAutoOverclockEnabled:e=>n(u_(e)),startComputeCharge:e=>n(Pm(e)),setComputeAutoChargeEnabled:e=>n(l_(e)),buyGlobalTickspeedMultiplier:()=>e(p_,cu(p_)),buyPlaytimeBonus:()=>n(Ms),buyCacheWarm:()=>n(Ns),buyAutobuyerJumpStart:()=>n(Is),buyScaleUpHeadStart:()=>e(Gs,cu(Gs)),buyFactoryTuning:t=>{let n=zs(t);e(n,cu(n))},buyPurgeDividend:()=>e(Zs,cu(Zs)),buySleepModeCapUpgrade:()=>e(ac,cu(ac)),buyPrestigeSpeedBonus:()=>n(As),buyPrestigeDoublePp:()=>e(Yc,cu(Yc)),buyComputeFlopsTier:t=>e(Ao(t),cu(Ao(t))),buyHyperscaler:()=>n(Vo),setAutoPurgeSetting:(e,t)=>n(ul(e,t)),buyEonUpgrade:e=>n(Ko(e)),buyAutoHyperscaler:()=>n(Jo),setAutoHyperscalerEnabled:e=>n(Yo(e)),eraAscend:()=>ce(`reboot`,n1),enterChallenge:e=>n(k_(e)),exitChallenge:()=>n(A_),purge:()=>ce(`purge`,t1),dailyStart:(e,t)=>n(v3(e,Date.now(),t)),setTrialViewing:o,setTrialAutoPause:(e,t)=>n(A3(e,t,a(),Date.now())),dailyForfeit:e=>n(y3(e)),dailyRestart:e=>n(E3(e,Date.now())),dailyPlay:(e,t,r)=>{let i=Date.now(),o=performance.now(),s=a()===e&&t===`buyTier`,c=q1();n(n=>{let a=j3(e,t,r,i)(n),l=n.daily?.runs?.[e],u=a.daily?.runs?.[e];return s&&l&&u&&l.startedAt===u.startedAt&&i-l.lastTickAt<2e3?d0(n,a,o,c,l.game,u.game,`sprint:${e}:${l.startedAt}`):a})},dailyRepair:()=>n(J3(Date.now())),hackathonStart:async({practice:e=!1}={})=>{if(!b2)return{ok:!1,reason:`platform_unavailable`};if(!ar.enabled)return{ok:!1,reason:`feature_unavailable`};let t=L();if(!await Fk())return{ok:!1,reason:`account_required`};if(L()!==t)return{ok:!1,reason:`save_changed`};let r=await jk();return r.ok?(M.current=r.offsetMs,N(!0),L()===t?(n(t=>{let n=Date.now()+r.offsetMs;return rb(n,{practice:e})(tb(r.offsetMs,n)(t))}),r):{ok:!1,reason:`save_changed`}):r},hackathonPlay:(e,t)=>{b2&&ar.enabled&&M.current!==null&&n(ib(e,t,Date.now()+M.current))},hackathonFinish:()=>{b2&&ar.enabled&&M.current!==null&&n(ab(Date.now()+M.current))},dailyClaimReward:(e,t)=>n(q3(e,t,Date.now())),setTrialRewardChoice:e=>n(U3(e)),scaleUp:()=>ce(`scaleUp`,V_),overclock:()=>ce(`overclock`,W_),setComputeAutoBoostEnabled:e=>n(Ag(e)),setComputeAutoBoostType:e=>n(jg(e)),consumeXpForLastTierTickspeed:e=>n($_(e)),setAutoScaleUpEnabled:e=>n(X_(e)),setAutoXpTickspeedEnabled:e=>n(Y_(e)),setAutoGlobalTickspeedEnabled:e=>n(Z_(e)),setAutoPurgeEnabled:e=>n(f_(e)),setAutobuyerEnabled:(e,t)=>n(Pg(e,t)),setTierTickspeedAutobuyerEnabled:(e,t)=>n(d_(e,t)),setComputeFlopsAutobuyerEnabled:(e,t)=>n($o(e,t)),tapIntroBit:()=>n(Ru),saveFoundrySpeed:e=>n(ld(e,Date.now())),savePoolFoundrySpeed:(e,t)=>n(ud(e,t,Date.now())),tapPoolBuffer:e=>n(Ad(e)),combineIntroByte:()=>ce(`compile`,zu),pickIntroCapacityMilestone:()=>n(Yd),queueIntroSpeedUpgrade:()=>n(Wd),unlockNextDiskSize:()=>ce(`reformat`,If),clearIntroCapacityUpgradeQueue:()=>n(Qd),convertIntroBitsToKilobytes:()=>n(Tf),provisionDisk:()=>n(tp),queueDiskBuild:()=>n(np),clearDiskBuildQueue:()=>n(rp),expediteDiskFill:e=>n(Sp(e)),doubleDataLakeCapacity:e=>n(fh(e)),activateComputeBoost:(e,t)=>n(i1(e,t)),stackComputeBoost:e=>n(Og(e)),reclaimComputeBoost:e=>n(wg(e)),forfeitComputeBoost:e=>n(Eg(e)),mergeComputeCoresIntoNode:()=>n(gh),mergeComputeNodesIntoCluster:()=>n(_h),mergeComputeClustersIntoNetwork:()=>n(vh),mergeComputeNetworksIntoGrid:()=>n(yh),mergeComputeGridsIntoFabric:()=>n(bh),mergeComputeFabricsIntoCloud:()=>n(xh),mergeComputeCloudsIntoDatacenter:()=>n(Sh),mergeComputeDatacentersIntoSupercomputer:()=>n(Ch),mergeComputeSupercomputersIntoMegacomputer:()=>n(wh),enableAutoMergeCoresIntoNode:()=>n(Nh),enableAutoMergeNodesIntoCluster:()=>n(Ih),enableAutoMergeClustersIntoNetwork:()=>n(zh),enableAutoMergeNetworksIntoGrid:()=>n(Hh),enableAutoMergeGridsIntoFabric:()=>n(Gh),enableAutoMergeFabricsIntoCloud:()=>n(Jh),enableAutoMergeCloudsIntoDatacenter:()=>n(Zh),enableAutoMergeDatacentersIntoSupercomputer:()=>n(eg),enableAutoMergeSupercomputersIntoMegacomputer:()=>n(rg),startComputeCoresMerge:()=>n(Ph),startComputeNodesMerge:()=>n(Lh),startComputeClustersMerge:()=>n(Bh),startComputeNetworksMerge:()=>n(Uh),startComputeGridsMerge:()=>n(Kh),startComputeFabricsMerge:()=>n(Yh),startComputeCloudsMerge:()=>n(Qh),startComputeDatacentersMerge:()=>n(tg),startComputeSupercomputersMerge:()=>n(ig),startDataLakeAutoConvert:e=>n(Ym(e)),flushStoragePool:e=>n(Jm(e)),pinMuseumEntry:e=>n(N_(e)),unpinMuseumEntry:e=>n(P_(e))}},[a,ce,o]),Ee=(0,W.useCallback)(()=>{if(!D.current){let e=S8();if(e?.ok===!1)return e}z(null),I(os()),c(null),u(null),R([]),se()},[se]),De=(0,W.useCallback)(()=>{ce(`reformat`,r1)},[ce]),Oe=(0,W.useCallback)(()=>{n(j_)},[]),ke=(0,W.useCallback)(e=>{if(D.current)return{ok:!1,reason:`sandbox_active`};let t=n8(e);return t.ok&&(t.clearedActive&&(z(null),I(os()),c(null),u(null),R([])),se()),t},[se]),Ae=(0,W.useCallback)(()=>{if(D.current)return{ok:!1,reason:`sandbox_active`};let e=r8();return e.ok&&(z(null),I(os()),c(null),u(null),R([]),se()),e},[se]),je=(0,W.useCallback)(()=>c(null),[]),Me=(0,W.useRef)(new WeakSet),[Ne,Pe]=(0,W.useState)(0),Fe=(0,W.useRef)(0),Ie=(0,W.useCallback)(e=>Fe.current!==Ne||!e||e.rewardClaimed||Me.current.has(e)?!1:(Me.current.add(e),n(t=>$l(e.elapsedRealSeconds,Rk(U.current),e.capSeconds)(t)),c(t=>t===e?{...e,effectiveSeconds:e.effectiveSeconds+Ql(e.elapsedRealSeconds,e.capSeconds),rewardClaimed:!0}:t),!0),[Ne]),Le=(0,W.useCallback)(()=>{let e=Hb();(Vb()||o4(e))&&u(null)},[]),Re=(0,W.useCallback)(e=>{if(D.current||O.current)return{ok:!1,reason:`sandbox_active`};h8(B.current);let t=Kb(e);if(!t.ok)return t;if(t.already)return se(),t;k.current&&he(k.current,!0),k.current=null;let n=a8(),r=_8()??os(),i=x8(),a=Vk(i?(Date.now()-i)/1e3:0,r,Rk(U.current));return z(r),I(Ng(a?.state??Bk(r))),c(a?.offlineProgress??null),u(n),R([]),se(),t},[he,se]),ze=(0,W.useCallback)(()=>{},[he,se]),Be=(0,W.useCallback)(()=>{Vb()&&(C8(),z(null),I(os()),c(null),u(null),R([]))},[]),Ve=(0,W.useCallback)(e=>{let t=T8(e,B.current);return t.ok&&(z(t.state),I(t.state),c(null),u(null)),t},[]),He=(0,W.useCallback)(e=>{Vb()&&n(t=>Nd(e(t)))},[]),Ue=(0,W.useCallback)(e=>{if(!Vb()||D.current||!(e>0))return{ok:!1};let t=B.current,r=Vk(e,t,Rk(U.current));return r?(B.current=r.state,n(r.state),r.offlineProgress&&c(r.offlineProgress),{ok:!0,effectiveSeconds:Yl(e,nc(t))}):{ok:!1}},[]),We=()=>!Vb()&&!D.current&&!O.current,Ge=()=>We()?E8(B.current):null,Ke=()=>{if(D.current||O.current)return null;let e=E8(B.current),t=L(),r=!Vb()&&!O.current;return{json:e,complete:()=>{r&&!Vb()&&L()===t&&n(l1(`manualBackupMade`))}}},qe=(e,t,n)=>{if(!We()||L()!==t)return{ok:!1,reason:`save_changed`};let r=n(e);return r.ok&&(B.current=r.state,z(r.state),I(r.state),c(null),u(null)),r},Je=(e,t=L())=>qe(e,t,k8),Ye=()=>{if(!We())return null;let e=L();return()=>L()===e?Ge():null},Xe=()=>{if(!We())return null;let e=L();return t=>Je(t,e)},Ze=()=>{if(!We())return null;let e=Hb(),t=L();return(n,r=!1)=>qe(n,t,t=>j8(t,e,null,r?E8(B.current):null))},Qe=(0,W.useCallback)(async e=>{let t=D.current,n=k.current?.slotId;if(!t||n==null||O.current||Vb())return{ok:!1,reason:`sandbox_inactive`};O.current=!0;try{if(!Bb().supporterUnlocked)return{ok:!1,reason:`purchase_required`};let r=O8(e);if(!r.ok)return r;let i=Bk(r.state);await Xk(n,t,i,me(),`restore`);let a=Date.now();return A.current=a,E.current=a,$k({slotId:n,sandboxId:t,lastSeenAt:a}),Fe.current+=1,Pe(Fe.current),B.current=i,Ce.current=o1(),z(i),I(i),c(null),u(null),R([]),{ok:!0}}catch{return{ok:!1,reason:`storage_error`}}finally{O.current=!1}},[me,z]),$e=(0,W.useCallback)((e,t)=>{if(D.current)return{ok:!1,reason:`sandbox_active`};let n=qb(e,t);return n.ok&&se(),n},[se]),et=(0,W.useCallback)(e=>{if(D.current)return{ok:!1,reason:`sandbox_active`};let t=Jb(e);return t.ok&&se(),t},[se]),tt=(0,W.useCallback)(()=>{let e=Xb();return e.ok&&v(!0),e},[]),nt=(0,W.useCallback)(async(e,t=null)=>{if(O.current||Vb())return{ok:!1,reason:`unavailable`};let n=e===`exit`||e===`exit_without_saving`,r=D.current;if(n!==!!r)return{ok:!1,reason:`unavailable`};O.current=!0;try{let i,a=null;if(n){let t=!1;if(e===`exit`)try{await Xk(k.current.slotId,r,B.current,me()),t=!0}catch(e){if(e.code!==`sandbox_replaced`)throw e}i=k.current;let n=Kl(B.current);k.current=t?{slotId:i.slotId,sandboxId:r,state:n,offlineProgress:s,baselineEarned:n.achievements?.earned,baselineChallengeIds:d1(n),lastWriteAt:Date.now(),...me()}:null,eA(r)}else{if(e===`resume`){let e=k.current,n=e?.sandboxId&&e.slotId===d.activeSlotId?e:await Kk(d.activeSlotId);if(!n?.state||t&&(t.slotId!==d.activeSlotId||t.sandboxId!==n.sandboxId))return{ok:!1,reason:`missing_sandbox`};a=n.sandboxId,i=n===e?e:Uk(n)}else if(e===`fork`||e===`replace`)a=crypto.randomUUID(),i={state:B.current,...me()},await Xk(d.activeSlotId,a,i.state,i,e);else return{ok:!1,reason:`unavailable`};let n=Kl(B.current);k.current={slotId:d.activeSlotId,state:n,offlineProgress:s,baselineEarned:n.achievements?.earned,baselineChallengeIds:d1(n),...me()},h8(n,d.activeSlotId);let r=Date.now();E.current=r,$k({slotId:d.activeSlotId,sandboxId:a,lastSeenAt:r})}return Fe.current+=1,Pe(Fe.current),D.current=a,B.current=i.state,H.current=i.buyMaxMode,U.current=i.buyUnitMode,V(i.buyMaxMode),fe(i.buyUnitMode),Ce.current=o1(),b(a),z(i.state,i),I(i.state),c(i.offlineProgress??null),u(i.incompatibleSaveReason??null),R([]),{ok:!0}}catch(e){return{ok:!1,reason:e.code===`sandbox_exists`?e.code:`storage_error`}}finally{O.current=!1}},[me,s,z,d.activeSlotId]);(0,W.useEffect)(()=>{if(j||S||h)return;let e=d.activeSlotId;if(k.current?.slotId===e)return;let t=!0;return(async()=>{let n=await Kk(e);if(!n?.state||!t||!t||D.current||O.current||k.current)return;let r={...Uk(n),slotId:e,sandboxId:n.sandboxId,lastWriteAt:0};k.current=r,he(r,!0)})().catch(()=>{}),()=>{t=!1}},[h,he,S,j,d.activeSlotId]);let rt=(0,W.useRef)(!1);return(0,W.useEffect)(()=>{if(x)rt.current||(rt.current=!0,nt(`resume`,x).then(e=>{e.ok||eA(x.sandboxId),C(!1)}));else{let e=Qk();e&&Date.now()-e.lastSeenAt>6e5&&eA(e.sandboxId)}},[nt,x]),(0,W.useEffect)(()=>{w&&(T(!1),nt(`exit`).then(e=>{if(!e.ok)return nt(`exit_without_saving`)}))},[nt,w]),{actions:Te,applyCloudSave:Je,applyDevStateJson:Ve,buyMaxMode:le,buyUnitMode:de,changeSandbox:nt,claimOfflineAdReward:Ie,clearSlot:ke,devModeActive:h,dismissIncompatibleSaveNotice:Le,dismissOfflineProgress:je,eraseAllSaveProgress:Ae,exportSaveJson:Ge,incompatibleSaveReason:l,offlineProgress:s,achievementBaseline:ae,opsSamples:ie,prepareCloudRestore:Xe,prepareCloudUpload:Ye,prepareICloudRestore:Ze,prepareManualBackup:Ke,purchaseSupporterDummy:tt,redeemUnlockCode:et,renameSaveSlot:$e,resetByteFoundry:De,restartPurge:Oe,resetDevState:Be,resetGame:Ee,restoringSandbox:S,restoreSandboxBackup:Qe,sandboxActive:j,saveSlots:p,savesMeta:d,supporterUnlocked:re,setBuyMaxMode:ue,setBuyUnitMode:pe,setDevState:He,skipDevTime:Ue,state:t,tierBalanceFeedback:t[c0]?.cue,switchSaveSlot:Re,toggleDevMode:ze}},oA=()=>window.matchMedia?.(gS)?.matches===!0,sA=e=>{let t=window.matchMedia?.(gS);return t?.addEventListener?.(`change`,e),()=>t?.removeEventListener?.(`change`,e)},cA=e=>{let[t,n]=(0,W.useState)(!1);return(0,W.useLayoutEffect)(()=>{if(!e)return;let t=document.createElement(`div`);Object.assign(t.style,{position:`fixed`,visibility:`hidden`,pointerEvents:`none`,height:`0`,width:`max(0px, calc(env(viewport-segment-left 1 0, 0px) - env(viewport-segment-right 0 0, 0px)))`}),t.setAttribute(`aria-hidden`,`true`),document.body.append(t);let r=()=>n(t.getBoundingClientRect().width>0),i=typeof ResizeObserver==`function`?new ResizeObserver(r):null;return i?.observe(t),window.addEventListener(`resize`,r),r(),()=>{i?.disconnect(),window.removeEventListener(`resize`,r),t.remove()}},[e]),e&&t},lA=`tens_chunk_reload`,uA=(e,t=()=>window.location.reload(),n=Date.now)=>e().then(e=>{try{sessionStorage.removeItem(lA)}catch{}return e},e=>{try{let e=n(),r=Number(sessionStorage.getItem(lA)),i=e-r;if(!(r>0&&i>=0&&i<6e4))return sessionStorage.setItem(lA,String(e)),t(),new Promise(()=>{})}catch{}throw e}),dA=e=>(0,W.lazy)(()=>uA(e)),fA=dA(()=>Xy(()=>import(`./AchievementsPage-BZ37r2Ws.js`),__vite__mapDeps([2,1]))),pA=dA(()=>Xy(()=>import(`./ChallengesPage-CngpTyZc.js`).then(e=>e.t),__vite__mapDeps([3,1,4]))),mA=dA(()=>Xy(()=>import(`./PerksPage-CkxH98K9.js`),__vite__mapDeps([5,1,6,4]))),hA=dA(()=>Xy(()=>import(`./HyperscalePage-D0mzwDpS.js`),__vite__mapDeps([7,1,5,6,4]))),gA=dA(()=>Xy(()=>import(`./ArenaPage-8IukwHlY.js`),__vite__mapDeps([8,1,3,4,6]))),_A=dA(()=>Xy(()=>import(`./MinutePage-QhOWV_0q.js`),__vite__mapDeps([9,1,3,4]))),vA=dA(()=>Xy(()=>import(`./InfoPage-BzZI-FlC.js`),__vite__mapDeps([10,1]))),yA=dA(()=>Xy(()=>import(`./MilestonesPage-KB3iGX-b.js`),[])),bA=dA(()=>Xy(()=>import(`./SettingsPage-DEtHl9Ri.js`),__vite__mapDeps([11,1,6]))),xA=dA(()=>Xy(()=>import(`./StatsPage-CLmamVWn.js`),__vite__mapDeps([12,1]))),SA=e=>e,CA=[],wA=()=>Q5(z8());E7();var TA=([e,t])=>{let n=new Date().getHours();return e<=t?n>=e&&n<t:n>=e||n<t},EA=()=>rr.enabled?`achievements`:`milestones`,DA=new Set([`info`,`boosters`,`compute`,`milestones`,`achievements`,`darkweb`,`stats`,`settings`,`dev`]),OA=1100,kA=K.main`
  box-sizing: border-box;
  display: grid;
  align-content: center;
  justify-items: center;
  min-block-size: 100dvh;
  padding: max(1rem, env(safe-area-inset-top)) max(1rem, env(safe-area-inset-right))
    max(1rem, env(safe-area-inset-bottom)) max(1rem, env(safe-area-inset-left));
`,AA=K.div`
  width: min(calc(100% - 2rem), 34rem);
  margin: 0 auto;
  padding-block: calc(1.25rem + env(safe-area-inset-top));
  color: ${e=>e.theme.color.textMuted};
  text-align: center;
`,jA=K.div`
  width: min(100%, 24rem);
  position: relative;
`,MA=K.div`
  color: ${e=>e.theme.color.text};
  font-family: ${e=>e.theme.font.display};
  font-size: ${e=>e.theme.type.scale.xl.size};
  font-weight: 700;
  position: absolute;
  inset-inline: 0;
  inset-block-end: calc(100% + 1rem);
  text-align: center;

  small {
    display: block;
    margin-top: 0.25rem;
    color: ${e=>e.theme.color.textMuted};
    font-size: ${e=>e.theme.type.scale.sm.size};
    font-weight: 500;
  }

  @media (prefers-reduced-motion: no-preference) {
    &:not(:empty) { animation: first-ping-signal 220ms ease-out both; }
    @keyframes first-ping-signal {
      from { opacity: 0; transform: translateY(0.3rem); }
      to { opacity: 1; transform: translateY(0); }
    }
  }
`,NA=K.aside`
  align-items: center;
  background: ${e=>e.theme.color.surfaceRaised};
  border-bottom: 1px solid ${e=>e.theme.color.border};
  color: ${e=>e.theme.color.text};
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
  justify-content: center;
  padding: calc(0.3rem + env(safe-area-inset-top)) 0.75rem 0.3rem;
  position: sticky;
  top: 0;
  z-index: 30;
`;function PA(){let e=aA(),t=tx(e),[n,r]=(0,W.useState)(!1),i=X1(e.tierBalanceFeedback),{intro:a,guides:o,achievements:s}=e.state,c=$S(!!(a.byteCreated||a.mainGameUnlocked)),l=!e.devModeActive&&!e.sandboxActive&&!e.incompatibleSaveReason&&!a.byteCreated&&!a.mainGameUnlocked&&!(a.bits>0)&&!(s?.counters?.pings>0)&&!Object.values(s?.earned??{}).some(Boolean)&&Dy(o)&&!(e.state.purge?.count>0)&&!(e.state.era?.count>0),u=l&&!Ly(e.state,`openingPrelude`),d=(0,W.useRef)(!1),f=(0,W.useRef)(null),p=(0,W.useRef)(!1),m=(0,W.useCallback)(e=>{e&&p.current&&(p.current=!1,document.activeElement===document.body&&e.focus())},[]);(0,W.useLayoutEffect)(()=>{!u&&l&&d.current&&(d.current=!1,f.current?.focus())},[l,u]);let h=()=>{d.current=!0,e.actions.markGuideSeen(ky)},[g,_]=(0,W.useState)(!1),v=(0,W.useRef)(!1),y=l||g,b=()=>{l&&!v.current&&(v.current=!0,p.current=document.activeElement===f.current,_(!0),e.actions.tapIntroBit())};(0,W.useEffect)(()=>{if(!g)return;let e=setTimeout(()=>_(!1),OA);return()=>clearTimeout(e)},[g]),(0,W.useEffect)(()=>{l&&!g&&(v.current=!1)},[l,g]);let[x,S]=(0,W.useState)(px),C=(e,t)=>{S(n=>({...n,[e]:t})),mx(e,t)},[w,T]=(0,W.useState)(lx),[E,D]=(0,W.useState)(z8),[O,k]=(0,W.useState)(wA),[A,j]=(0,W.useState)(H8),[M,ee]=(0,W.useState)(null),N=nx(),P=ox({saved:A,preview:M,entitlements:N}),[te,ne]=(0,W.useState)(`game`),[F]=(0,W.useState)(()=>_S()),[I,L]=(0,W.useState)(SS),re=(0,W.useSyncExternalStore)(sA,oA,()=>!1),ie=cA(re&&!F),R=F||C1.getPlatform()===`ios`,[ae,oe]=(0,W.useState)(null),z=X5(),B=z.layoutClass!==`compact`,se=z.width>=r2.expanded,ce=F?I:`left`,le=wS(se,F),V=e=>{CS(e),L(e)},[H,ue]=(0,W.useState)(!1),[de,fe]=(0,W.useState)(!1),U=(0,W.useRef)(!1);(0,W.useEffect)(()=>{U.current&&!e.sandboxActive&&(ne(`game`),fe(!1)),U.current=e.sandboxActive},[e.sandboxActive]);let pe=(0,W.useRef)(null),[me,he]=(0,W.useState)(null),[ge,_e]=(0,W.useState)(0),ve=b9(),ye=e.state.intro.mainGameUnlocked,be=!!(ye&&ve),xe=!DA.has(te)&&(!ye||te===`foundry`),Se=R5(te),Ce=rr.enabled&&Oc(e.state,{kind:`secretsEarned`,min:1}),we=ph(e.state),Te=Co(e.state),Ee=ye,De=ye&&su(e.state),Oe=ye&&!Z(e.state)&&Oc(e.state,{kind:`rebootReached`}),ke=ye&&ou(e.state),Ae=ye&&Tc(e.state),je=Ae,Me=y2===`ios`&&!e.devModeActive,Ne=Ae&&!e.sandboxActive&&(!e.devModeActive&&j2||Me),Pe=new Set([(!we||R)&&`boosters`,!Te&&`compute`,!Oe&&`hyperscale`,!Ee&&`game`,!De&&`perks`,!ke&&`challenges`,!je&&`arena`,!Ne&&`minute`,`dev`,!rr.enabled&&`achievements`,!Ce&&`darkweb`]),Fe=new Set(Object.keys(pS).filter(e=>!Pe.has(e))),Ie=xe?`foundry`:Fe.has(te)?te:ye?`game`:`foundry`,Le=yS(Ie,F),Re=B?null:M9(Fe,R?A9:void 0),ze=Re?j9(Ie,Re)?.id:void 0,Be=Re?.find(e=>e.id===ze),Ve=(0,W.useRef)({});(0,W.useLayoutEffect)(()=>{ze&&(Ve.current[ze]=Ie)},[ze,Ie]);let He=R5(Ie)?`progress`:Ie,{recordEasterEgg:Ue}=e.actions,We=(0,W.useCallback)(e=>{ux(e)&&(T(e),e===5&&Ue(`selfDestructMessage`))},[Ue]),Ge=(0,W.useRef)(0),Ke=(0,W.useRef)(0),qe=(0,W.useRef)(new Set),Je=`${e.achievementBaseline.epoch}:${e.sandboxActive}`;(0,W.useEffect)(()=>{Ge.current=0,Ke.current=0,qe.current=new Set},[Je]);let Ye=[`foundry`,we&&!R&&`boosters`,Te&&`compute`,Oe&&`hyperscale`,Ee&&`game`,De&&`perks`,ke&&`challenges`,je&&`arena`,`progress`,`stats`,`info`,`settings`].filter(Boolean),Xe=e=>{qe.current.add(R5(e)?`progress`:e),!qe.current.done&&Ye.every(e=>qe.current.has(e))&&(qe.current.done=!0,Ue(`webCrawler`))};(0,W.useEffect)(()=>{Xe(He)},[He,Je,Ye.length]),(0,W.useEffect)(()=>{if(y||typeof navigator<`u`&&navigator.webdriver)return;let e=()=>{TA(Mr)&&document.visibilityState!==`hidden`&&Ue(`nightOwl`)};e();let t=setInterval(e,6e4);return()=>clearInterval(t)},[Ue,y]);let Ze=B&&!F&&re&&z.width>=784?hS(Ie,{available:Fe,gated:!ye,challengeActive:!!Z(e.state)}):null,Qe=ie&&(!Ze||u||y),$e=!e.restoringSandbox&&(Ie===`darkweb`||Ze===`darkweb`),et=(0,W.useRef)(new Set);(0,W.useLayoutEffect)(()=>{et.current.clear()},[$e,Je]);let tt=t=>{$e&&Fc(e.state,t)&&(Fc(e.state,`pandorasBox`)||Ue(`firstDarkWebLeakOpened`),Fc(e.state,`tearOne`)||et.current.size>=3||et.current.has(t)||(et.current.add(t),et.current.size===3&&Ue(`darkWebLeaksRead`,3)))},[nt,rt]=(0,W.useState)(null),it=t=>{e.actions.openManualLink(),ct(`info`),rt({section:`achievements section`,anchor:`manual-${t}`,nonce:Date.now()})},[at,ot]=(0,W.useState)(null),st=(0,W.useRef)(0),ct=(e,{boostTierIndex:t}={})=>{rt(null);let n=R&&e===`boosters`&&we,r=e===`storage`||n?`foundry`:e;Fe.has(r)&&(ot(n||r===`boosters`&&t!=null?{tierIndex:t??1,nonce:++st.current}:null),Xe(r),r===`foundry`&&_e(e=>e+1),ne(r))},lt=e=>{if(Re){if(R&&e===`perks`&&Ie===`perks`&&pe.current){pe.current.cycleTab();return}let t=Re.find(t=>t.id===e);t&&ct(N9(t,Ie,Ve.current[t.id]))}else if(e===`progress`){let e=L5(Ce).map(e=>e.id).filter(e=>Fe.has(e));ct(Se&&e.includes(te)?e[(e.indexOf(te)+1)%e.length]:EA())}else e===He&&pe.current?pe.current.cycleTab():ct(e)},ut=async(t=!1)=>{if(t&&!window.confirm(`Exit Sandbox and lose any unsaved progress?`))return;ue(!0);let n=await e.changeSandbox(t?`exit_without_saving`:`exit`);ue(!1),fe(!n.ok)},dt=()=>{wl(e.state)||window.confirm(Qb(e.sandboxActive))&&(e.resetGame()?.ok===!1?window.alert(`Could not disconnect local sync before resetting. Your progress has not been reset.`):ne(`game`))},{requestReset:ft,dialog:pt}=Y7([Ie,e.savesMeta?.activeSlotId,e.sandboxActive,e.state.era?.count,e.state.purge.count,e.state.scaleUpCount,e.state.overclockLastClaimCompletedLevels,Z(e.state)?.id,wl(e.state)].join(`:`)),mt=()=>{wl(e.state)||ft({key:`restart`,title:`Restart current Purge?`,confirmLabel:`Restart Purge`,gain:[`Fresh Factory run`,`No PP`],lose:[`Factory balance`,`Tier levels`,`Accelerate`,`Scale Up`,`Overclock`,`Active Power Boosts`],note:`A running Challenge restarts.`,keep:[`Foundry`,`Existing PP`,`Purge count`,`Permanent upgrades`,`Reboot progress`],run:e.restartPurge})},ht=()=>{wl(e.state)||ft({key:`reformat`,prestige:!0,icon:`💿`,title:`Reformat Byte Foundry?`,confirmLabel:`Reformat`,gain:`Fresh Foundry`,lose:[`Live Foundry balances`,`Disks`,`Pool compactions`,`Lake contents`,`Automated Power units`],keep:[`Factory`,`PP`,`Permanent upgrades`,`Power tiers without Auto-charge`,`Data Stream and disk rebuild milestones`],run:()=>{e.resetByteFoundry(),te===`boosters`&&ne(`foundry`)}})},{recordButtonClick:gt}=e.actions;(0,W.useEffect)(()=>{let e=!1,t=t=>{t.repeat&&t.key===`Enter`&&t.target?.closest?.(`button, [role="button"]`)&&(e=!0)},n=t=>{if(e){e=!1;return}let n=t.target?.closest?.(`button, [role="button"]`);n&&gt(n)};return document.addEventListener(`keydown`,t,!0),document.addEventListener(`click`,n,!0),()=>{document.removeEventListener(`keydown`,t,!0),document.removeEventListener(`click`,n,!0)}},[gt]),(0,W.useEffect)(()=>{let e=e=>{let t=e.target?.closest?.(`button`);t?.disabled&&/^buy\b/i.test((t.getAttribute(`aria-label`)??t.textContent??``).trim())&&(Ke.current+=1,Ue(`unaffordableTaps`,Ke.current))},t=()=>Ue(`confirmCancels`);return document.addEventListener(`pointerdown`,e,!0),window.addEventListener(C7,t),()=>{document.removeEventListener(`pointerdown`,e,!0),window.removeEventListener(C7,t)}},[Ue]),(0,W.useEffect)(()=>{if(E!==`system`||typeof window.matchMedia!=`function`)return;let e=window.matchMedia(`(prefers-color-scheme: light)`),t=()=>k(Q5(`system`));return e.addEventListener(`change`,t),()=>e.removeEventListener(`change`,t)},[E]);let _t=(0,W.useCallback)(e=>{U8(e),j(e),ee(null)},[]),vt=e=>{e!==E&&(Ge.current+=1,Ue(`themeSwitches`,Ge.current),Q5(e)===`light`&&TA(Nr)&&Ue(`flashbang`)),W8(e),D(e),k(Q5(e))},[yt,bt]=(0,W.useState)(null),[xt,St]=(0,W.useState)(null),Ct=e.devModeActive||e.sandboxActive,wt=ba(Je,e.achievementBaseline.challengeIds??CA,d1(e.state),!Ct),Tt=wt.ids.length>0,Et=$2(),Dt={capabilities:{rewardedAds:!Ct&&Et.adsAvailable,store:!Ct&&Et.iapAvailable,cloudSave:!Ct&&!1}},Ot=e.achievementBaseline.epoch,kt=Ie,At=yt?.epoch===Ot&&yt.page===kt?yt:null,jt=Z(e.state),Mt=!y&&!e.devModeActive&&kt!==`dev`&&!(jt&&kt===`game`),Nt=new Set([kt]);R&&kt===`foundry`&&we&&Nt.add(`boosters`),Ze&&Nt.add(Ze),jt&&Nt.delete(`game`);let Pt=lc(e.state)>0||e.state.era?.count>0,Ft=Mt?By(e.state,Dt).filter(t=>(!Pt||t.id!==`factory`&&t.id!==`purge`)&&!(e.state.era?.count>0&&t.id===`reboot`)):[],It=Ft.find(e=>Nt.has(e.page)||!jt&&e.layout===`factoryChain`&&kt===`foundry`),Lt=At?jy[At.id]:It,Rt=ha(!!Lt,{ignoreAchievementToasts:Lt?.id===`reboot`}),zt=xt?.epoch===Ot&&xt?.page===kt,Bt=e.state[f0],Vt=!Rt&&!Bt&&!e.incompatibleSaveReason?Lt:null,Ht=zt?jy[xt.id]:Vt,Ut=FS({visible:rr.enabled&&!e.restoringSandbox&&!y&&!Ht&&!Bt&&!e.incompatibleSaveReason&&(Ie===`game`||Ze===`game`)&&!(e.state.purge?.count===0&&wl(e.state)),earned:Fc(e.state,`upsideDownMonitor`),epoch:Je,onEarn:()=>Ue(`factoryUpsideDown`)});(0,W.useLayoutEffect)(()=>{!zt&&Vt&&St({id:Vt.id,epoch:Ot,page:kt,preview:!!At})},[zt,Vt,Ot,kt,At]);let Wt=zt?xt.preview:!!At,Gt=()=>{Wt||(e.actions.markGuideSeen(Ht.id),Ht.layout===`factoryChain`&&Ie!==`game`&&ct(`game`)),St(null),bt(null)},Kt=q[0],qt;if(Ht?.layout===`factoryChain`&&!Wt&&!jt){let t=e.state,n=xo(Kt,t.purchaseLevels?.[Kt.id]??1),r=Tl(t)(Kt)&&!wl(t)&&tu(t,Kt)>=n;qt={canBuy:r,cost:Sf(n),onBuy:()=>{r&&(e.actions.buySingleTierUnit(Kt.id),Gt())}}}let Jt=(n,a,o=!1)=>{let s=Ft.some(e=>e.presentation===`full`&&e.page===n),c=n===`game`&&!o&&!s&&Ut.control?{label:Ut.flipped?`Restore Factory orientation`:Ut.control===`check`?`Check Factory orientation`:`Flip Factory display`,activate:Ut.toggle}:void 0,l;if(n===`game`&&a&&!o&&!Wt&&Ht?.id===`factory`)l=(0,J.jsx)(`div`,{inert:!0,children:Jt(`foundry`,!1)});else if(s&&(n===`game`||n===`boosters`))l=(0,J.jsxs)(J.Fragment,{children:[n===`game`&&a&&!o&&(0,J.jsx)(xC,{capRaisable:rc(e.state),claimOfflineAdReward:e.claimOfflineAdReward,dismissOfflineProgress:e.dismissOfflineProgress,offlineProgress:e.offlineProgress}),(0,J.jsxs)(AA,{children:[(0,J.jsx)(O5,{title:n===`game`?`Byte Factory`:`Power`}),(0,J.jsx)(`p`,{children:`Intro first, then you can get started.`})]})]});else switch(n){case`foundry`:l=(0,J.jsx)(GD,{showMission:a&&!o,onIntroPingMount:a&&!o?m:void 0,onOpenFactory:()=>ct(`game`),inlinePower:R,iPadLayout:F,showPower:we,powerEntry:R&&a&&!o?at:void 0,onOpenPower:!R&&we&&!o?e=>ct(`boosters`,{boostTierIndex:e}):void 0,focusNonce:o?void 0:ge,game:e,showOfflineProgress:a&&!o,tabletSinglePage:B&&Le&&a&&!o});break;case`info`:l=(0,J.jsx)(vA,{focus:o?null:nt,game:e,tabletSinglePage:B&&Le&&a&&!o});break;case`boosters`:l=(0,J.jsx)(cT,{game:e,requestedBoostTierIndex:a&&!o?at?.tierIndex:void 0},a&&!o?at?.nonce:void 0);break;case`compute`:l=(0,J.jsx)(cO,{game:e,tabletSinglePage:B&&Le&&a&&!o});break;case`hyperscale`:l=(0,J.jsx)(hA,{game:e,rebootIntroPending:s,tabletSinglePage:B&&Le&&a&&!o});break;case`perks`:l=(0,J.jsx)(mA,{onTabChange:void 0,game:e,fullScreens:R,ref:a&&!o?pe:void 0,tabletSinglePage:B&&Le&&a&&!o});break;case`challenges`:l=(0,J.jsx)(pA,{game:e});break;case`arena`:l=(0,J.jsx)(gA,{game:e,tabletSinglePage:B&&Le&&a&&!o});break;case`minute`:l=(0,J.jsx)(_A,{game:e,allowBots:Me,eventHaptics:i.supported&&i.events,onRoundChange:a&&!o?r:void 0});break;case`milestones`:l=(0,J.jsx)(yA,{game:e,onNavigate:o?void 0:ct});break;case`stats`:l=(0,J.jsx)(xA,{game:e});break;case`achievements`:l=(0,J.jsx)(fA,{game:e,onOpenManual:it,tabletSinglePage:B&&Le&&a&&!o},Ot);break;case`darkweb`:l=(0,J.jsx)(fA,{darkWeb:!0,game:e,onOpenManual:it,onOpenLeak:o?void 0:tt},`darkweb:${Ot}`);break;case`dev`:l=null;break;case`settings`:l=(0,J.jsx)(bA,{iCloudSync:t,achievementGestures:x,onAchievementGestureChange:C,achievementNotificationSeconds:w,onAchievementNotificationSecondsChange:We,game:e,gameHaptics:i,navSide:I,onNavSideChange:F?V:void 0,onReset:dt,onResetByteFoundry:ht,onRestartPurge:mt,onSandboxOpened:()=>ne(`game`),onThemePreferenceChange:vt,themePreference:E,onThemeStyleChange:_t,themeStyle:A,themeEntitlements:N,themePreview:M,onThemePreviewChange:ee,tabletSinglePage:B&&Le&&a&&!o});break;default:l=(0,J.jsx)(Tk,{game:e,resetPreview:o,hasNotchBalances:be,onOpenHyperscale:!o&&Oe&&Lo(e.state)?()=>ct(`hyperscale`):void 0,factoryTitleAction:c,showMission:a&&!o,showOfflineProgress:a&&!o,tabletSinglePage:B&&Le&&a&&!o})}let u=(0,J.jsxs)(W.Suspense,{fallback:null,children:[l,o&&(0,J.jsx)(`span`,{hidden:!0,"data-swipe-preview-ready":!0})]}),d=a?(0,J.jsx)(z5,{group:Be,titleIconAction:c,currentPage:n,onNavigate:ct,wideProgress:B&&R5(n),showDarkWeb:Ce,children:u}):u;return(0,J.jsx)(vn,{theme:n===`darkweb`?H5:SA,children:d})},Yt=c5(e.state);return R&&(Yt.foundry=i5({...Yt,lakes:o5(e.state)},[`foundry`,`lakes`,`boosters`])),(0,J.jsxs)($5,{mode:O,themeStyle:P,children:[(0,J.jsx)(G5,{$darkWeb:Ie===`darkweb`,$iPhone:C1.getPlatform()===`ios`&&!F,$foldSingle:Qe,$maskedHinge:ie}),!e.restoringSandbox&&(0,J.jsxs)(J.Fragment,{children:[u?(0,J.jsx)(my,{guide:jy.openingPrelude,onAcknowledge:h},`opening-prelude`):y?(0,J.jsx)(kA,{children:(0,J.jsxs)(jA,{children:[(0,J.jsx)(MA,{role:`status`,children:g?(0,J.jsxs)(J.Fragment,{children:[(0,J.jsx)(`span`,{children:`0 → 1 bit`}),(0,J.jsx)(`small`,{children:`Now fill it.`})]}):null}),(0,J.jsx)(FE,{ref:f,"aria-label":`ping to generate a bit`,"aria-disabled":g,type:`button`,onClick:b,children:`👆 Ping`})]})}):(0,J.jsxs)(J.Fragment,{children:[be&&(0,J.jsx)(vn,{theme:Ie===`darkweb`?H5:SA,children:(0,J.jsx)(m9,{state:e.state,shoulders:ve})}),(0,J.jsx)(kS,{rail:B,foldSingle:Qe,navClearance:ae,attention:Yt,railSide:ce,railInset:le,mirrored:F,primary:Ie,swipeViews:Be?.pages??(B&&R5(Ie)&&rr.enabled?L5(Ce):void 0),onSwipeView:ct,swipeBlocked:!!(n||Ht||Bt||e.incompatibleSaveReason),centerPrimary:Ie===`foundry`&&!ye,secondary:n?null:Ze,renderPage:Jt,factoryFlipped:Ut.flipped,banner:e.sandboxActive&&(0,J.jsxs)(NA,{"aria-label":`Sandbox mode`,children:[(0,J.jsx)(`strong`,{children:`Sandbox`}),(0,J.jsx)(aa,{disabled:H,onClick:()=>ut(),type:`button`,variant:`primary`,children:(0,J.jsx)(la,{children:`Exit Sandbox`})}),de&&(0,J.jsxs)(J.Fragment,{children:[(0,J.jsx)(`span`,{role:`status`,children:`Could not keep your latest Sandbox progress.`}),(0,J.jsx)(aa,{disabled:H,onClick:()=>ut(!0),type:`button`,variant:`ghost`,children:(0,J.jsx)(la,{children:`Exit and discard latest progress…`})})]})]}),navigation:!n&&(0,J.jsx)(vn,{theme:Ie===`darkweb`?H5:SA,children:(0,J.jsx)(l9,{onClearanceChange:oe,attention:Yt,currentPage:ze??He,darkWeb:Ie===`darkweb`,groups:Re,onNavigate:lt,rail:B,railSide:ce,railLabels:se,showBoosters:we&&!R,showComputeFlops:Te,showHyperscale:Oe,showDev:!1,showPerks:De,showChallenges:ke,showArena:je,showMinute:Ne,showTiers:Ee,themeMode:O})})},e.sandboxActive?`sandbox`:`player`),Ht&&(0,J.jsx)(my,{guide:Oy(e.state,Ht),factoryPurchase:qt,onAcknowledge:Gt},`${Ot}:${Ht.id}`),(0,J.jsx)(s0,{event:Bt,haptics:i.supported&&i.events}),(0,J.jsx)(Sa,{ids:wt.ids,eligible:!Ht&&!Bt&&!jt&&!e.offlineProgress&&!e.incompatibleSaveReason&&ke,onDismiss:wt.dismiss,onOpen:()=>{wt.dismiss(),ct(`challenges`)},bottomClearance:B?`env(safe-area-inset-bottom)`:ae,reserveMeter:Ie===`game`||Ze===`game`}),(0,J.jsx)(ZS,{bottomClearance:B?`env(safe-area-inset-bottom)`:ae,rail:B,rightInset:F?le:void 0,reserveMeter:Ie===`game`||Ze===`game`,eligible:!Tt&&!Ct&&!Lt&&!Ht&&!Bt&&!jt&&c&&(a.byteCreated||ye)&&!e.incompatibleSaveReason&&(Ie===`foundry`||Ie===`game`)}),(0,J.jsx)(tw,{hasPlayed:!!(e.state.intro?.byteCreated||ye),isolated:Ct,eligible:!Tt&&!Lt&&!Ht&&!Bt&&!jt&&!e.incompatibleSaveReason&&!e.offlineProgress}),e.incompatibleSaveReason?(0,J.jsx)(EC,{onDismiss:e.dismissIncompatibleSaveNotice}):null]}),!1,pt,(0,J.jsx)(Nx,{paused:u||!!Ht,gestures:x,baseline:e.achievementBaseline,state:e.state,durationSeconds:w})]})]})}var FA=e=>{e&&e instanceof Function&&Xy(async()=>{let{onCLS:e,onINP:t,onFCP:n,onLCP:r,onTTFB:i}=await import(`./web-vitals-fK_gmnL2.js`);return{onCLS:e,onINP:t,onFCP:n,onLCP:r,onTTFB:i}},[]).then(({onCLS:t,onINP:n,onFCP:r,onLCP:i,onTTFB:a})=>{t(e),n(e),r(e),i(e),a(e)})},IA=document.getElementById(`root`);if(!IA)throw Error(`Root element not found`);var LA=q2();LA.init(),(0,Ee.createRoot)(IA,LA.rootOptions).render((0,J.jsx)(W.StrictMode,{children:(0,J.jsx)(PA,{})})),FA();export{i5 as $,Mn as $i,Il as $n,La as $r,w1 as $t,xS as A,ci as Ai,Kg as An,Jl as Ar,F2 as At,p7 as B,nr as Bi,Al as Bn,zo as Br,C2 as Bt,vk as C,ji as Ci,Nc as Cn,Tc as Cr,u3 as Ct,IS as D,Qr as Di,Vg as Dn,Js as Dr,C3 as Dt,$C as E,Yr as Ei,Gg as En,wl as Er,y4 as Et,Y7 as F,Li as Fi,kl as Fn,Mo as Fr,T2 as Ft,O5 as G,_i as Gi,lc as Gn,lo as Gr,_2 as Gt,h7 as H,Bn as Hi,$u as Hn,Lo as Hr,c2 as Ht,z7 as I,Si as Ii,Qs as In,Uo as Ir,S2 as It,N5 as J,fi as Ji,al as Jn,ro as Jr,hy as Jt,E5 as K,Pr as Ki,nc as Kn,go as Kr,jy as Kt,N7 as L,Bi as Li,hl as Ln,Ho as Lr,D2 as Lt,fS as M,Wr as Mi,$g as Mn,Go as Mr,N2 as Mt,H9 as N,Gr as Ni,e_ as Nn,Bo as Nr,j2 as Nt,RS as O,pr as Oi,Ug as On,nf as Or,x3 as Ot,z9 as P,Hi as Pi,t_ as Pn,Fo as Pr,E2 as Pt,n5 as Q,Ur as Qi,Rl as Qn,Ia as Qr,C1 as Qt,y7 as R,Jr as Ri,xc as Rn,Ro as Rr,w2 as Rt,ik as S,Ni as Si,jc as Sn,ph as Sr,I3 as St,lO as T,Pi as Ti,cl as Tn,fl as Tr,o3 as Tt,B5 as U,mr as Ui,sl as Un,yo as Ur,u2 as Ut,_7 as V,ui as Vi,Wc as Vn,Wo as Vr,d2 as Vt,U5 as W,li as Wi,vs as Wn,Z as Wr,h2 as Wt,s5 as X,q as Xi,Vs as Xn,Qa as Xr,Z0 as Xt,m5 as Y,pi as Yi,rl as Yn,X as Yr,Pv as Yt,t5 as Z,wi as Zi,js as Zn,to as Zr,Z1 as Zt,pk as _,Ci as _i,Vc as _n,Fc as _r,z3 as _t,mk as a,la as ai,p_ as an,Bs as ar,kb as at,uk as b,qn as bi,kc as bn,au as br,x4 as bt,JO as c,ua as ci,Fs as cn,Bu as cr,Hb as ct,NO as d,Gi as di,Ws as dn,a_ as dr,_4 as dt,K as ea,ka as ei,p1 as en,Ll as er,rx as et,PO as f,rr as fi,os as fn,o_ as fr,p4 as ft,KO as g,dr as gi,Rc as gn,Oc as gr,R3 as gt,WO as h,Lr as hi,eu as hn,Qu as hr,r3 as ht,GO as i,r as ia,aa as ii,m1 as in,Hs as ir,J8 as it,uS as j,ni as ji,fs as jn,qo as jr,P2 as jt,BS as k,fr as ki,Yg as kn,Tl as kr,$2 as kt,YO as l,qi as li,Rs as ln,ss as lr,A8 as lt,IO as m,br as mi,_f as mn,Lg as mr,T3 as mt,jk as n,G as na,Ea as ni,g1 as nn,Ol as nr,ax as nt,_k as o,oa as oi,zg as on,tc as or,$b as ot,BO as p,Fr as pi,Sf as pn,s_ as pr,M3 as pt,C5 as q,di as qi,uf as qn,ho as qr,Ly as qt,Tk as r,_n as ra,Ta as ri,h1 as rn,Us as rr,ex as rt,hk as s,sa as si,iu as sn,ic as sr,e8 as st,Kk as t,vn as ta,Oa as ti,f1 as tn,Os as tr,ix as tt,qO as u,Ui as ui,Xs as un,ps as ur,O8 as ut,jO as v,zi as vi,Mc as vn,Ic as vr,S4 as vt,wO as w,Mi as wi,Hc as wn,xs as wr,i3 as wt,dk as x,Xr as xi,Ac as xn,gl as xr,H3 as xt,kO as y,Ri as yi,Uc as yn,r_ as yr,W3 as yt,v7 as z,Kr as zi,zc as zn,Zo as zr,O2 as zt};