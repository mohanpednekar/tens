const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/sentryAdapter-9kdcjki3.js","assets/rolldown-runtime-BLXQ4ufn.js","assets/AchievementsPage-dCXRK8EC.js","assets/ChallengesPage-oFleq4pF.js","assets/FactoryTab-dXdEFM3d.js","assets/PerksPage-BSa0zXNv.js","assets/Switch-CwL8mf3P.js","assets/HyperscalePage-v1HBFu06.js","assets/ArenaPage-tUrpdJv8.js","assets/MinutePage-BI2s0bA0.js","assets/InfoPage-CqB8kJha.js","assets/SettingsPage-D74TwbEl.js","assets/StatsPage-CCA8DRXa.js"])))=>i.map(i=>d[i]);
import{r as e,t}from"./rolldown-runtime-BLXQ4ufn.js";(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))n(e);new MutationObserver(e=>{for(let t of e)if(t.type===`childList`)for(let e of t.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&n(e)}).observe(document,{childList:!0,subtree:!0});function t(e){let t={};return e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t}function n(e){if(e.ep)return;e.ep=!0;let n=t(e);fetch(e.href,n)}})();var n=t((e=>{var t=Symbol.for(`react.transitional.element`),n=Symbol.for(`react.portal`),r=Symbol.for(`react.fragment`),i=Symbol.for(`react.strict_mode`),a=Symbol.for(`react.profiler`),o=Symbol.for(`react.consumer`),s=Symbol.for(`react.context`),c=Symbol.for(`react.forward_ref`),l=Symbol.for(`react.suspense`),u=Symbol.for(`react.memo`),d=Symbol.for(`react.lazy`),f=Symbol.for(`react.activity`),p=Symbol.for(`react.view_transition`),m=Symbol.iterator;function h(e){return typeof e!=`object`||!e?null:(e=m&&e[m]||e[`@@iterator`],typeof e==`function`?e:null)}var g={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},_=Object.assign,v={};function y(e,t,n){this.props=e,this.context=t,this.refs=v,this.updater=n||g}y.prototype.isReactComponent={},y.prototype.setState=function(e,t){if(typeof e!=`object`&&typeof e!=`function`&&e!=null)throw Error(`takes an object of state variables to update or a function which returns an object of state variables.`);this.updater.enqueueSetState(this,e,t,`setState`)},y.prototype.forceUpdate=function(e){this.updater.enqueueForceUpdate(this,e,`forceUpdate`)};function b(){}b.prototype=y.prototype;function x(e,t,n){this.props=e,this.context=t,this.refs=v,this.updater=n||g}var S=x.prototype=new b;S.constructor=x,_(S,y.prototype),S.isPureReactComponent=!0;var C=Array.isArray;function w(){}var T={H:null,A:null,T:null,S:null},E=Object.prototype.hasOwnProperty;function D(e,n,r){var i=r.ref;return{$$typeof:t,type:e,key:n,ref:i===void 0?null:i,props:r}}function O(e,t){return D(e.type,t,e.props)}function k(e){return typeof e==`object`&&!!e&&e.$$typeof===t}function A(e){var t={"=":`=0`,":":`=2`};return`$`+e.replace(/[=:]/g,function(e){return t[e]})}var j=/\/+/g;function M(e,t){return typeof e==`object`&&e&&e.key!=null?A(``+e.key):t.toString(36)}function ee(e){switch(e.status){case`fulfilled`:return e.value;case`rejected`:throw e.reason;default:switch(typeof e.status==`string`?e.then(w,w):(e.status=`pending`,e.then(function(t){e.status===`pending`&&(e.status=`fulfilled`,e.value=t)},function(t){e.status===`pending`&&(e.status=`rejected`,e.reason=t)})),e.status){case`fulfilled`:return e.value;case`rejected`:throw e.reason}}throw e}function N(e,r,i,a,o){var s=typeof e;(s===`undefined`||s===`boolean`)&&(e=null);var c=!1;if(e===null)c=!0;else switch(s){case`bigint`:case`string`:case`number`:c=!0;break;case`object`:switch(e.$$typeof){case t:case n:c=!0;break;case d:return c=e._init,N(c(e._payload),r,i,a,o)}}if(c)return o=o(e),c=a===``?`.`+M(e,0):a,C(o)?(i=``,c!=null&&(i=c.replace(j,`$&/`)+`/`),N(o,r,i,``,function(e){return e})):o!=null&&(k(o)&&(o=O(o,i+(o.key==null||e&&e.key===o.key?``:(``+o.key).replace(j,`$&/`)+`/`)+c)),r.push(o)),1;c=0;var l=a===``?`.`:a+`:`;if(C(e))for(var u=0;u<e.length;u++)a=e[u],s=l+M(a,u),c+=N(a,r,i,s,o);else if(u=h(e),typeof u==`function`)for(e=u.call(e),u=0;!(a=e.next()).done;)a=a.value,s=l+M(a,u++),c+=N(a,r,i,s,o);else if(s===`object`){if(typeof e.then==`function`)return N(ee(e),r,i,a,o);throw r=String(e),Error(`Objects are not valid as a React child (found: `+(r===`[object Object]`?`object with keys {`+Object.keys(e).join(`, `)+`}`:r)+`). If you meant to render a collection of children, use an array instead.`)}return c}function P(e,t,n){if(e==null)return e;var r=[],i=0;return N(e,r,``,``,function(e){return t.call(n,e,i++)}),r}function te(e){if(e._status===-1){var t=(0,e._result)();t.then(function(n){(e._status===0||e._status===-1)&&(e._status=1,e._result=n,t.status===void 0&&(t.status=`fulfilled`,t.value=n))},function(n){(e._status===0||e._status===-1)&&(e._status=2,e._result=n,t.status===void 0&&(t.status=`rejected`,t.reason=n))}),e._status===-1&&(e._status=0,e._result=t)}if(e._status===1)return e._result.default;throw e._result}var F=typeof reportError==`function`?reportError:function(e){if(typeof window==`object`&&typeof window.ErrorEvent==`function`){var t=new window.ErrorEvent(`error`,{bubbles:!0,cancelable:!0,message:typeof e==`object`&&e&&typeof e.message==`string`?String(e.message):String(e),error:e});if(!window.dispatchEvent(t))return}else if(typeof process==`object`&&typeof process.emit==`function`){process.emit(`uncaughtException`,e);return}console.error(e)};function I(e){var t=T.T,n={};n.types=t===null?null:t.types,T.T=n;try{var r=e(),i=T.S;i!==null&&i(n,r),typeof r==`object`&&r&&typeof r.then==`function`&&r.then(w,F)}catch(e){F(e)}finally{t!==null&&n.types!==null&&(t.types=n.types),T.T=t}}function L(e){var t=T.T;if(t!==null){var n=t.types;n===null?t.types=[e]:n.indexOf(e)===-1&&n.push(e)}else I(L.bind(null,e))}var R={map:P,forEach:function(e,t,n){P(e,function(){t.apply(this,arguments)},n)},count:function(e){var t=0;return P(e,function(){t++}),t},toArray:function(e){return P(e,function(e){return e})||[]},only:function(e){if(!k(e))throw Error(`React.Children.only expected to receive a single React element child.`);return e}};e.Activity=f,e.Children=R,e.Component=y,e.Fragment=r,e.Profiler=a,e.PureComponent=x,e.StrictMode=i,e.Suspense=l,e.ViewTransition=p,e.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=T,e.__COMPILER_RUNTIME={__proto__:null,c:function(e){return T.H.useMemoCache(e)}},e.addTransitionType=L,e.cache=function(e){return function(){return e.apply(null,arguments)}},e.cacheSignal=function(){return null},e.cloneElement=function(e,t,n){if(e==null)throw Error(`The argument must be a React element, but you passed `+e+`.`);var r=_({},e.props),i=e.key;if(t!=null)for(a in t.key!==void 0&&(i=``+t.key),t)!E.call(t,a)||a===`key`||a===`__self`||a===`__source`||a===`ref`&&t.ref===void 0||(r[a]=t[a]);var a=arguments.length-2;if(a===1)r.children=n;else if(1<a){for(var o=Array(a),s=0;s<a;s++)o[s]=arguments[s+2];r.children=o}return D(e.type,i,r)},e.createContext=function(e){return e={$$typeof:s,_currentValue:e,_currentValue2:e,_threadCount:0,Provider:null,Consumer:null},e.Provider=e,e.Consumer={$$typeof:o,_context:e},e},e.createElement=function(e,t,n){var r,i={},a=null;if(t!=null)for(r in t.key!==void 0&&(a=``+t.key),t)E.call(t,r)&&r!==`key`&&r!==`__self`&&r!==`__source`&&(i[r]=t[r]);var o=arguments.length-2;if(o===1)i.children=n;else if(1<o){for(var s=Array(o),c=0;c<o;c++)s[c]=arguments[c+2];i.children=s}if(e&&e.defaultProps)for(r in o=e.defaultProps,o)i[r]===void 0&&(i[r]=o[r]);return D(e,a,i)},e.createRef=function(){return{current:null}},e.forwardRef=function(e){return{$$typeof:c,render:e}},e.isValidElement=k,e.lazy=function(e){return{$$typeof:d,_payload:{_status:-1,_result:e},_init:te}},e.memo=function(e,t){return{$$typeof:u,type:e,compare:t===void 0?null:t}},e.startTransition=I,e.unstable_useCacheRefresh=function(){return T.H.useCacheRefresh()},e.use=function(e){return T.H.use(e)},e.useActionState=function(e,t,n){return T.H.useActionState(e,t,n)},e.useCallback=function(e,t){return T.H.useCallback(e,t)},e.useContext=function(e){return T.H.useContext(e)},e.useDebugValue=function(){},e.useDeferredValue=function(e,t){return T.H.useDeferredValue(e,t)},e.useEffect=function(e,t){return T.H.useEffect(e,t)},e.useEffectEvent=function(e){return T.H.useEffectEvent(e)},e.useId=function(){return T.H.useId()},e.useImperativeHandle=function(e,t,n){return T.H.useImperativeHandle(e,t,n)},e.useInsertionEffect=function(e,t){return T.H.useInsertionEffect(e,t)},e.useLayoutEffect=function(e,t){return T.H.useLayoutEffect(e,t)},e.useMemo=function(e,t){return T.H.useMemo(e,t)},e.useOptimistic=function(e,t){return T.H.useOptimistic(e,t)},e.useReducer=function(e,t,n){return T.H.useReducer(e,t,n)},e.useRef=function(e){return T.H.useRef(e)},e.useState=function(e){return T.H.useState(e)},e.useSyncExternalStore=function(e,t,n){return T.H.useSyncExternalStore(e,t,n)},e.useTransition=function(){return T.H.useTransition()},e.version=`19.3.1`})),r=t(((e,t)=>{t.exports=n()})),i=t((e=>{function t(e,t){var n=e.length;for(e.push(t);0<n;){var r=n-1>>>1,a=e[r];if(0<i(a,t))e[r]=t,e[n]=a,n=r;else break}}function n(e){return e.length===0?null:e[0]}function r(e){if(e.length===0)return null;var t=e[0],n=e.pop();if(n!==t){e[0]=n;for(var r=0,a=e.length,o=a>>>1;r<o;){var s=2*(r+1)-1,c=e[s],l=s+1,u=e[l];if(0>i(c,n))l<a&&0>i(u,c)?(e[r]=u,e[l]=n,r=l):(e[r]=c,e[s]=n,r=s);else if(l<a&&0>i(u,n))e[r]=u,e[l]=n,r=l;else break}}return t}function i(e,t){var n=e.sortIndex-t.sortIndex;return n===0?e.id-t.id:n}if(e.unstable_now=void 0,typeof performance==`object`&&typeof performance.now==`function`){var a=performance;e.unstable_now=function(){return a.now()}}else{var o=Date,s=o.now();e.unstable_now=function(){return o.now()-s}}var c=[],l=[],u=1,d=null,f=3,p=!1,m=!1,h=!1,g=!1,_=typeof setTimeout==`function`?setTimeout:null,v=typeof clearTimeout==`function`?clearTimeout:null,y=typeof setImmediate<`u`?setImmediate:null;function b(e){for(var i=n(l);i!==null;){if(i.callback===null)r(l);else if(i.startTime<=e)r(l),i.sortIndex=i.expirationTime,t(c,i);else break;i=n(l)}}function x(e){if(h=!1,b(e),!m){if(n(c)!==null)m=!0,S||(S=!0,O());else{var t=n(l);t!==null&&j(x,t.startTime-e)}}}var S=!1,C=-1,w=5,T=-1;function E(){return g?!0:!(e.unstable_now()-T<w)}function D(){if(g=!1,S){var t=e.unstable_now();T=t;var i=!0;try{e:{m=!1,h&&(h=!1,v(C),C=-1),p=!0;var a=f;try{t:{for(b(t),d=n(c);d!==null&&!(d.expirationTime>t&&E());){var o=d.callback;if(typeof o==`function`){d.callback=null,f=d.priorityLevel;var s=o(d.expirationTime<=t);if(t=e.unstable_now(),typeof s==`function`){d.callback=s,b(t),i=!0;break t}d===n(c)&&r(c),b(t)}else r(c);d=n(c)}if(d!==null)i=!0;else{var u=n(l);u!==null&&j(x,u.startTime-t),i=!1}}break e}finally{d=null,f=a,p=!1}i=void 0}}finally{i?O():S=!1}}}var O;if(typeof y==`function`)O=function(){y(D)};else if(typeof MessageChannel<`u`){var k=new MessageChannel,A=k.port2;k.port1.onmessage=D,O=function(){A.postMessage(null)}}else O=function(){_(D,0)};function j(t,n){C=_(function(){t(e.unstable_now())},n)}e.unstable_IdlePriority=5,e.unstable_ImmediatePriority=1,e.unstable_LowPriority=4,e.unstable_NormalPriority=3,e.unstable_Profiling=null,e.unstable_UserBlockingPriority=2,e.unstable_cancelCallback=function(e){e.callback=null},e.unstable_forceFrameRate=function(e){0>e||125<e?console.error(`forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported`):w=0<e?Math.floor(1e3/e):5},e.unstable_getCurrentPriorityLevel=function(){return f},e.unstable_next=function(e){switch(f){case 1:case 2:case 3:var t=3;break;default:t=f}var n=f;f=t;try{return e()}finally{f=n}},e.unstable_requestPaint=function(){g=!0},e.unstable_runWithPriority=function(e,t){switch(e){case 1:case 2:case 3:case 4:case 5:break;default:e=3}var n=f;f=e;try{return t()}finally{f=n}},e.unstable_scheduleCallback=function(r,i,a){var o=e.unstable_now();switch(typeof a==`object`&&a?(a=a.delay,a=typeof a==`number`&&0<a?o+a:o):a=o,r){case 1:var s=-1;break;case 2:s=250;break;case 5:s=0x3fffffff;break;case 4:s=1e4;break;default:s=5e3}return s=a+s,r={id:u++,callback:i,priorityLevel:r,startTime:a,expirationTime:s,sortIndex:-1},a>o?(r.sortIndex=a,t(l,r),n(c)===null&&r===n(l)&&(h?(v(C),C=-1):h=!0,j(x,a-o))):(r.sortIndex=s,t(c,r),m||p||(m=!0,S||(S=!0,O()))),r},e.unstable_shouldYield=E,e.unstable_wrapCallback=function(e){var t=f;return function(){var n=f;f=t;try{return e.apply(this,arguments)}finally{f=n}}}})),a=t(((e,t)=>{t.exports=i()})),o=t((e=>{var t=r();function n(e){var t=`https://react.dev/errors/`+e;if(1<arguments.length){t+=`?args[]=`+encodeURIComponent(arguments[1]);for(var n=2;n<arguments.length;n++)t+=`&args[]=`+encodeURIComponent(arguments[n])}return`Minified React error #`+e+`; visit `+t+` for the full message or use the non-minified dev environment for full errors and additional helpful warnings.`}function i(){}var a={d:{f:i,r:function(){throw Error(n(522))},D:i,C:i,L:i,m:i,X:i,S:i,M:i},p:0,findDOMNode:null},o=Symbol.for(`react.portal`),s=Symbol.for(`react.recoverable`),c=Symbol.for(`react.optimistic_key`);function l(e,t,n){var r=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:o,key:r==null?null:r===c?c:``+r,children:e,containerInfo:t,implementation:n}}var u=t.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;function d(e,t){if(e===`font`)return``;if(typeof t==`string`)return t===`use-credentials`?t:``}e.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=a,e.browser=function(e){return{$$typeof:s,_reason:e}},e.createPortal=function(e,t){var r=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11)throw Error(n(299));return l(e,t,null,r)},e.flushSync=function(e){var t=u.T,n=a.p;try{if(u.T=null,a.p=2,e)return e()}finally{u.T=t,a.p=n,a.d.f()}},e.preconnect=function(e,t){typeof e==`string`&&(t?(t=t.crossOrigin,t=typeof t==`string`?t===`use-credentials`?t:``:void 0):t=null,a.d.C(e,t))},e.prefetchDNS=function(e){typeof e==`string`&&a.d.D(e)},e.preinit=function(e,t){if(typeof e==`string`&&t&&typeof t.as==`string`){var n=t.as,r=d(n,t.crossOrigin),i=typeof t.integrity==`string`?t.integrity:void 0,o=typeof t.fetchPriority==`string`?t.fetchPriority:void 0;n===`style`?a.d.S(e,typeof t.precedence==`string`?t.precedence:void 0,{crossOrigin:r,integrity:i,fetchPriority:o}):n===`script`&&a.d.X(e,{crossOrigin:r,integrity:i,fetchPriority:o,nonce:typeof t.nonce==`string`?t.nonce:void 0})}},e.preinitModule=function(e,t){if(typeof e==`string`){if(typeof t==`object`&&t){if(t.as==null||t.as===`script`){var n=d(t.as,t.crossOrigin);a.d.M(e,{crossOrigin:n,integrity:typeof t.integrity==`string`?t.integrity:void 0,nonce:typeof t.nonce==`string`?t.nonce:void 0,fetchPriority:typeof t.fetchPriority==`string`?t.fetchPriority:void 0})}}else t??a.d.M(e)}},e.preload=function(e,t){if(typeof e==`string`&&typeof t==`object`&&t&&typeof t.as==`string`){var n=t.as,r=d(n,t.crossOrigin);a.d.L(e,n,{crossOrigin:r,integrity:typeof t.integrity==`string`?t.integrity:void 0,nonce:typeof t.nonce==`string`?t.nonce:void 0,type:typeof t.type==`string`?t.type:void 0,fetchPriority:typeof t.fetchPriority==`string`?t.fetchPriority:void 0,referrerPolicy:typeof t.referrerPolicy==`string`?t.referrerPolicy:void 0,imageSrcSet:typeof t.imageSrcSet==`string`?t.imageSrcSet:void 0,imageSizes:typeof t.imageSizes==`string`?t.imageSizes:void 0,media:typeof t.media==`string`?t.media:void 0})}},e.preloadModule=function(e,t){if(typeof e==`string`){if(t){var n=d(t.as,t.crossOrigin);a.d.m(e,{as:typeof t.as==`string`&&t.as!==`script`?t.as:void 0,crossOrigin:n,integrity:typeof t.integrity==`string`?t.integrity:void 0,nonce:typeof t.nonce==`string`?t.nonce:void 0,fetchPriority:typeof t.fetchPriority==`string`?t.fetchPriority:void 0})}else a.d.m(e)}},e.requestFormReset=function(e){a.d.r(e)},e.unstable_batchedUpdates=function(e,t){return e(t)},e.useFormState=function(e,t,n){return u.H.useFormState(e,t,n)},e.useFormStatus=function(){return u.H.useHostTransitionStatus()},e.version=`19.3.1`})),s=t(((e,t)=>{function n(){if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<`u`&&typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE==`function`)try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(n)}catch(e){console.error(e)}}n(),t.exports=o()})),c=t((e=>{var t=a(),n=r(),i=s();function o(e){var t=`https://react.dev/errors/`+e;if(1<arguments.length){t+=`?args[]=`+encodeURIComponent(arguments[1]);for(var n=2;n<arguments.length;n++)t+=`&args[]=`+encodeURIComponent(arguments[n])}return`Minified React error #`+e+`; visit `+t+` for the full message or use the non-minified dev environment for full errors and additional helpful warnings.`}function c(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11)}function l(e){for(var t=e,n=t;n&&!n.alternate;)t=n,t.flags&4098&&(e=t.return),n=t.return;for(;t.return;)t=t.return;return t.tag===3?e:null}function u(e){if(e.tag===13){var t=e.memoizedState;if(t===null&&(e=e.alternate,e!==null&&(t=e.memoizedState)),t!==null)return t.dehydrated}return null}function d(e){if(e.tag===31){var t=e.memoizedState;if(t===null&&(e=e.alternate,e!==null&&(t=e.memoizedState)),t!==null)return t.dehydrated}return null}function f(e){if(l(e)!==e)throw Error(o(188))}function p(e){var t=e.alternate;if(!t){if(t=l(e),t===null)throw Error(o(188));return t===e?e:null}for(var n=e,r=t;;){var i=n.return;if(i===null)break;var a=i.alternate;if(a===null){if(r=i.return,r!==null){n=r;continue}break}if(i.child===a.child){for(a=i.child;a;){if(a===n)return f(i),e;if(a===r)return f(i),t;a=a.sibling}throw Error(o(188))}if(n.return!==r.return)n=i,r=a;else{for(var s=!1,c=i.child;c;){if(c===n){s=!0,n=i,r=a;break}if(c===r){s=!0,r=i,n=a;break}c=c.sibling}if(!s){for(c=a.child;c;){if(c===n){s=!0,n=a,r=i;break}if(c===r){s=!0,r=a,n=i;break}c=c.sibling}if(!s)throw Error(o(189))}}if(n.alternate!==r)throw Error(o(190))}if(n.tag!==3)throw Error(o(188));return n.stateNode.current===n?e:t}function m(e){var t=e.tag;if(t===5||t===26||t===27||t===6)return e;for(e=e.child;e!==null;){if(t=m(e),t!==null)return t;e=e.sibling}return null}function h(e,t,n,r,i,a){for(;e!==null;){if((e.tag===5||e.tag===27||e.tag===6)&&n(e,r,i,a)||(e.tag!==22||e.memoizedState===null)&&(t||e.tag!==5&&e.tag!==27)&&h(e.child,t,n,r,i,a))return!0;e=e.sibling}return!1}function g(e){for(e=e.return;e!==null;){if(e.tag===3||e.tag===5||e.tag===27)return e;e=e.return}return null}function _(e){var t=!1;for(e=e.return;e!==null&&(e.tag===4&&(t=!0),e.tag!==3&&e.tag!==5&&e.tag!==27);)e=e.return;return t}function v(e){var t=[null,null],n=g(e);return n===null||y(t,e,n.child,{foundSelf:!1}),t}function y(e,t,n,r){for(;n!==null;){if(n===t)r.foundSelf=!0;else if(n.tag===5||n.tag===27||n.tag===6){if(r.foundSelf)return e[1]=n,!0;e[0]=n}else if((n.tag!==22||n.memoizedState===null)&&y(e,t,n.child,r))return!0;n=n.sibling}return!1}function b(e){switch(e.tag){case 5:case 27:case 6:return e.stateNode;case 3:return e.stateNode.containerInfo;default:throw Error(o(559))}}var x=null,S=null;function C(e,t,n){return e===n||e===t&&(x=e,!0)}function w(e,t,n){return e===n?(S=e,!1):e===t&&(S!==null&&(x=e),!0)}function T(e){if(e===null)return null;do e=e===null?null:e.return;while(e&&e.tag!==5&&e.tag!==27&&e.tag!==3);return e||null}function E(e,t,n){for(var r=0,i=e;i;i=n(i))r++;i=0;for(var a=t;a;a=n(a))i++;for(;0<r-i;)e=n(e),r--;for(;0<i-r;)t=n(t),i--;for(;r--;){if(e===t||t!==null&&e===t.alternate)return e;e=n(e),t=n(t)}return null}var D=Object.assign,O=Symbol.for(`react.element`),k=Symbol.for(`react.transitional.element`),A=Symbol.for(`react.portal`),j=Symbol.for(`react.fragment`),M=Symbol.for(`react.strict_mode`),ee=Symbol.for(`react.profiler`),N=Symbol.for(`react.consumer`),P=Symbol.for(`react.context`),te=Symbol.for(`react.forward_ref`),F=Symbol.for(`react.suspense`),I=Symbol.for(`react.suspense_list`),L=Symbol.for(`react.memo`),R=Symbol.for(`react.lazy`),ne=Symbol.for(`react.activity`),re=Symbol.for(`react.legacy_hidden`),ie=Symbol.for(`react.memo_cache_sentinel`),ae=Symbol.for(`react.view_transition`),oe=Symbol.for(`react.recoverable`),z=Symbol.iterator;function B(e){return typeof e!=`object`||!e?null:(e=z&&e[z]||e[`@@iterator`],typeof e==`function`?e:null)}var se=Symbol.for(`react.client.reference`);function ce(e){if(e==null)return null;if(typeof e==`function`)return e.$$typeof===se?null:e.displayName||e.name||null;if(typeof e==`string`)return e;switch(e){case j:return`Fragment`;case ee:return`Profiler`;case M:return`StrictMode`;case F:return`Suspense`;case I:return`SuspenseList`;case ne:return`Activity`;case ae:return`ViewTransition`}if(typeof e==`object`)switch(e.$$typeof){case A:return`Portal`;case P:return e.displayName||`Context`;case N:return(e._context.displayName||`Context`)+`.Consumer`;case te:var t=e.render;return e=e.displayName,e||=(e=t.displayName||t.name||``,e===``?`ForwardRef`:`ForwardRef(`+e+`)`);case L:return t=e.displayName||null,t===null?ce(e.type)||`Memo`:t;case R:t=e._payload,e=e._init;try{return ce(e(t))}catch{}}return null}var le=Array.isArray,V=n.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,H=i.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,ue={pending:!1,data:null,method:null,action:null},de=[],fe=-1;function pe(e){return{current:e}}function me(e){0>fe||(e.current=de[fe],de[fe]=null,fe--)}function he(e,t){fe++,de[fe]=e.current,e.current=t}var ge=pe(null),_e=pe(null),ve=pe(null),ye=pe(null);function be(e,t){switch(he(ve,t),he(_e,e),he(ge,null),t.nodeType){case 9:case 11:e=(e=t.documentElement)&&(e=e.namespaceURI)?dp(e):0;break;default:if(e=t.tagName,t=t.namespaceURI)t=dp(t),e=fp(t,e);else switch(e){case`svg`:e=1;break;case`math`:e=2;break;default:e=0}}me(ge),he(ge,e)}function U(){me(ge),me(_e),me(ve)}function xe(e){var t=e.memoizedState;t!==null&&(ch._currentValue=t.memoizedState,he(ye,e)),t=ge.current;var n=fp(t,e.type);t!==n&&(he(_e,e),he(ge,n))}function Se(e){_e.current===e&&(me(ge),me(_e)),ye.current===e&&(me(ye),ch._currentValue=ue)}var Ce,we;function Te(e){if(Ce===void 0)try{throw Error()}catch(e){var t=e.stack.trim().match(/\n( *(at )?)/);Ce=t&&t[1]||``,we=-1<e.stack.indexOf(`
    at`)?` (<anonymous>)`:-1<e.stack.indexOf(`@`)?`@unknown:0:0`:``}return`
`+Ce+e+we}var Ee=!1;function W(e,t){if(!e||Ee)return``;Ee=!0;var n=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var r={DetermineComponentFrameRoot:function(){try{if(t){var n=function(){throw Error()};if(Object.defineProperty(n.prototype,"props",{set:function(){throw Error()}}),typeof Reflect==`object`&&Reflect.construct){try{Reflect.construct(n,[])}catch(e){var r=e}Reflect.construct(e,[],n)}else{try{n.call()}catch(e){r=e}n=!1;try{var i=Object.getOwnPropertyDescriptor(e.prototype,`props`);Object.defineProperty(e.prototype,"props",{configurable:!0,set:function(){throw Error()}}),n=!0,new e}finally{n&&(i===void 0?delete e.prototype.props:Object.defineProperty(e.prototype,"props",i))}}}else{try{throw Error()}catch(e){r=e}(n=e())&&typeof n.catch==`function`&&n.catch(function(){})}}catch(e){if(e&&r&&typeof e.stack==`string`)return[e.stack,r.stack]}return[null,null]}};r.DetermineComponentFrameRoot.displayName=`DetermineComponentFrameRoot`;var i=Object.getOwnPropertyDescriptor(r.DetermineComponentFrameRoot,`name`);i&&i.configurable&&Object.defineProperty(r.DetermineComponentFrameRoot,"name",{value:`DetermineComponentFrameRoot`});var a=r.DetermineComponentFrameRoot(),o=a[0],s=a[1];if(o&&s){var c=o.split(`
`),l=s.split(`
`);for(i=r=0;r<c.length&&!c[r].includes(`DetermineComponentFrameRoot`);)r++;for(;i<l.length&&!l[i].includes(`DetermineComponentFrameRoot`);)i++;if(r===c.length||i===l.length)for(r=c.length-1,i=l.length-1;1<=r&&0<=i&&c[r]!==l[i];)i--;for(;1<=r&&0<=i;r--,i--)if(c[r]!==l[i]){if(r!==1||i!==1)do if(r--,i--,0>i||c[r]!==l[i]){var u=`
`+c[r].replace(` at new `,` at `);return e.displayName&&u.includes(`<anonymous>`)&&(u=u.replace(`<anonymous>`,e.displayName)),u}while(1<=r&&0<=i);break}}}finally{Ee=!1,Error.prepareStackTrace=n}return(n=e?e.displayName||e.name:``)?Te(n):``}function De(e,t){switch(e.tag){case 26:case 27:case 5:return Te(e.type);case 16:return Te(`Lazy`);case 13:return e.child!==t&&t!==null?Te(`Suspense Fallback`):Te(`Suspense`);case 19:return Te(`SuspenseList`);case 0:case 15:return W(e.type,!1);case 11:return W(e.type.render,!1);case 1:return W(e.type,!0);case 31:return Te(`Activity`);case 30:return Te(`ViewTransition`);default:return``}}function Oe(e){try{var t=``,n=null;do t+=De(e,n),n=e,e=e.return;while(e);return t}catch(e){return`
Error generating stack: `+e.message+`
`+e.stack}}var ke=Object.prototype.hasOwnProperty,Ae=t.unstable_scheduleCallback,je=t.unstable_cancelCallback,Me=t.unstable_shouldYield,Ne=t.unstable_requestPaint,Pe=t.unstable_now,Fe=t.unstable_getCurrentPriorityLevel,Ie=t.unstable_ImmediatePriority,Le=t.unstable_UserBlockingPriority,G=t.unstable_NormalPriority,Re=t.unstable_LowPriority,ze=t.unstable_IdlePriority,Be=t.log,Ve=t.unstable_setDisableYieldValue,He=null,Ue=null;function We(e){if(typeof Be==`function`&&Ve(e),Ue&&typeof Ue.setStrictMode==`function`)try{Ue.setStrictMode(He,e)}catch{}}var Ge=Math.clz32?Math.clz32:Je,Ke=Math.log,qe=Math.LN2;function Je(e){return e>>>=0,e===0?32:31-(Ke(e)/qe|0)|0}var Ye=256,Xe=262144,Ze=4194304;function Qe(e){var t=e&42;if(t!==0)return t;switch(e&-e){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:return e&-e;case 262144:case 524288:case 1048576:case 2097152:return e&3932160;case 4194304:case 8388608:case 16777216:case 33554432:return e&62914560;case 67108864:return 67108864;case 0x8000000:return 0x8000000;case 268435456:return 268435456;case 536870912:return 536870912;case 0x40000000:return 0;default:return e}}function $e(e,t,n){var r=e.pendingLanes;if(r===0)return 0;var i=0,a=e.suspendedLanes,o=e.pingedLanes;e=e.warmLanes;var s=r&0x7ffffff;return s===0?(s=r&~a,s===0?o===0?n||(n=r&~e,n!==0&&(i=Qe(n))):i=Qe(o):i=Qe(s)):(r=s&~a,r===0?(o&=s,o===0?n||(n=s&~e,n!==0&&(i=Qe(n))):i=Qe(o)):i=Qe(r)),i===0?0:t!==0&&t!==i&&(t&a)===0&&(a=i&-i,n=t&-t,a>=n||a===32&&n&4194048)?t:i}function et(e,t){return(e.pendingLanes&~(e.suspendedLanes&~e.pingedLanes)&t)===0}function tt(e,t){t&8&&(t|=t&32);var n=e.entangledLanes;if(n!==0)for(e=e.entanglements,n&=t;0<n;){var r=31-Ge(n),i=1<<r;t|=e[r],n&=~i}return t}function nt(e,t){switch(e){case 1:case 2:case 4:case 8:case 64:return t+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return t+5e3;default:return-1}}function rt(){var e=Ze;return Ze<<=1,!(Ze&62914560)&&(Ze=4194304),e}function it(e){for(var t=[],n=0;31>n;n++)t.push(e);return t}function at(e,t){e.pendingLanes|=t,t!==268435456&&(e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0)}function ot(e,t,n,r,i,a){var o=e.pendingLanes;e.pendingLanes=n,e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0,e.expiredLanes&=n,e.entangledLanes&=n,e.errorRecoveryDisabledLanes&=n,e.shellSuspendCounter=0;var s=e.entanglements,c=e.expirationTimes,l=e.hiddenUpdates;for(n=o&~n;0<n;){var u=31-Ge(n),d=1<<u;s[u]=0,c[u]=-1;var f=l[u];if(f!==null)for(l[u]=null,u=0;u<f.length;u++){var p=f[u];p!==null&&(p.lane&=-536870913)}n&=~d}r!==0&&st(e,r,0),a!==0&&i===0&&e.tag!==0&&(e.suspendedLanes|=a&~(o&~t))}function st(e,t,n){e.pendingLanes|=t,e.suspendedLanes&=~t;var r=31-Ge(t);e.entangledLanes|=t,e.entanglements[r]=e.entanglements[r]|0x40000000|n&261930}function ct(e,t){var n=e.entangledLanes|=t;for(e=e.entanglements;n;){var r=31-Ge(n),i=1<<r;i&t|e[r]&t&&(e[r]|=t),n&=~i}}function lt(e,t){var n=t&-t;return n=n&42?1:ut(n),(n&(e.suspendedLanes|t))===0?n:0}function ut(e){switch(e){case 2:e=1;break;case 8:e=4;break;case 32:e=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:e=128;break;case 268435456:e=0x8000000;break;default:e=0}return e}function dt(e){return e&=-e,2<e?8<e?e&0x7ffffff?32:268435456:8:2}function ft(){var e=H.p;return e===0?(e=window.event,e===void 0?32:wh(e.type)):e}function pt(e,t){var n=H.p;try{return H.p=e,t()}finally{H.p=n}}var mt=Math.random().toString(36).slice(2),ht=`__reactFiber$`+mt,gt=`__reactProps$`+mt,_t=`__reactContainer$`+mt,vt=`__reactEvents$`+mt,yt=`__reactListeners$`+mt,bt=`__reactHandles$`+mt,xt=`__reactResources$`+mt,St=`__reactMarker$`+mt,Ct=`__reactLoad$`+mt;function wt(e){delete e[ht],delete e[gt],delete e[yt],delete e[bt]}function Tt(e){var t;if(t=e[ht])return t;for(var n=e.parentNode;n;){if(t=n[_t]||n[ht]){if(n=t.alternate,t.child!==null||n!==null&&n.child!==null)for(e=pm(e);e!==null;){if(n=e[ht])return n;e=pm(e)}return t}e=n,n=e.parentNode}return null}function Et(e){if(e=e[ht]||e[_t]){var t=e.tag;if(t===5||t===6||t===13||t===31||t===26||t===27||t===3)return e}return null}function Dt(e){var t=e.tag;if(t===5||t===26||t===27||t===6)return e.stateNode;throw Error(o(33))}function Ot(e){var t=e[xt];return t||=e[xt]={hoistableStyles:new Map,hoistableScripts:new Map}}function kt(e){e[St]=!0}function At(e){e[Ct]=void 0}var jt=new Set,Mt={};function Nt(e,t){Pt(e,t),Pt(e+`Capture`,t)}function Pt(e,t){for(Mt[e]=t,e=0;e<t.length;e++)jt.add(t[e])}var Ft=RegExp(`^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$`),It={},Lt={};function Rt(e){return ke.call(Lt,e)?!0:ke.call(It,e)?!1:Ft.test(e)?Lt[e]=!0:(It[e]=!0,!1)}var zt=!1;function Bt(){var e=zt;return zt=!1,e}function Vt(e,t,n){if(Rt(t)){if(n===null)e.removeAttribute(t);else{switch(typeof n){case`undefined`:case`function`:case`symbol`:e.removeAttribute(t);return;case`boolean`:var r=t.toLowerCase().slice(0,5);if(r!==`data-`&&r!==`aria-`){e.removeAttribute(t);return}}e.setAttribute(t,n)}}}function Ht(e,t,n){if(n===null)e.removeAttribute(t);else{switch(typeof n){case`undefined`:case`function`:case`symbol`:case`boolean`:e.removeAttribute(t);return}e.setAttribute(t,n)}}function Ut(e,t,n,r){if(r===null)e.removeAttribute(n);else{switch(typeof r){case`undefined`:case`function`:case`symbol`:case`boolean`:e.removeAttribute(n);return}e.setAttributeNS(t,n,r)}}function Wt(e){switch(typeof e){case`bigint`:case`boolean`:case`number`:case`string`:case`undefined`:case`object`:return e;default:return``}}function Gt(e){var t=e.type;return(e=e.nodeName)&&e.toLowerCase()===`input`&&(t===`checkbox`||t===`radio`)}function Kt(e,t,n){var r=Object.getOwnPropertyDescriptor(e.constructor.prototype,t);if(!e.hasOwnProperty(t)&&r!==void 0&&typeof r.get==`function`&&typeof r.set==`function`){var i=r.get,a=r.set;return Object.defineProperty(e,t,{configurable:!0,get:function(){return i.call(this)},set:function(e){n=``+e,a.call(this,e)}}),Object.defineProperty(e,t,{enumerable:r.enumerable}),{getValue:function(){return n},setValue:function(e){n=``+e},stopTracking:function(){e._valueTracker=null,delete e[t]}}}}function qt(e){if(!e._valueTracker){var t=Gt(e)?`checked`:`value`;e._valueTracker=Kt(e,t,``+e[t])}}function Jt(e){if(!e)return!1;var t=e._valueTracker;if(!t)return!0;var n=t.getValue(),r=``;return e&&(r=Gt(e)?e.checked?`true`:`false`:e.value),e=r,e!==n&&(t.setValue(e),!0)}var Yt=/[\n"\\]/g;function Xt(e){return e.replace(Yt,function(e){return`\\`+e.charCodeAt(0).toString(16)+` `})}function Zt(e,t,n,r,i,a,o,s){e.name=``,o!=null&&typeof o!=`function`&&typeof o!=`symbol`&&typeof o!=`boolean`?e.type=o:e.removeAttribute(`type`),t==null?o!==`submit`&&o!==`reset`||e.removeAttribute(`value`):o===`number`?(t===0&&e.value===``||e.value!=t)&&(e.value=``+Wt(t)):e.value!==``+Wt(t)&&(e.value=``+Wt(t)),t==null?n==null?r!=null&&e.removeAttribute(`value`):$t(e,Wt(n)):o===`number`&&e.value==t?$t(e,Wt(e.value)):$t(e,Wt(t)),i==null&&a!=null&&(e.defaultChecked=!!a),i!=null&&(e.checked=i&&typeof i!=`function`&&typeof i!=`symbol`),s!=null&&typeof s!=`function`&&typeof s!=`symbol`&&typeof s!=`boolean`?e.name=``+Wt(s):e.removeAttribute(`name`)}function Qt(e,t,n,r,i,a,o,s){if(a!=null&&typeof a!=`function`&&typeof a!=`symbol`&&typeof a!=`boolean`&&(e.type=a),t!=null||n!=null){if(!(a!==`submit`&&a!==`reset`||t!=null)){qt(e);return}n=n==null?``:``+Wt(n),t=t==null?n:``+Wt(t),s||t===e.value||(e.value=t),e.defaultValue=t}r??=i,r=typeof r!=`function`&&typeof r!=`symbol`&&!!r,e.checked=s?e.checked:!!r,e.defaultChecked=!!r,o!=null&&typeof o!=`function`&&typeof o!=`symbol`&&typeof o!=`boolean`&&(e.name=o),qt(e)}function $t(e,t){e.defaultValue!==``+t&&(e.defaultValue=``+t)}function en(e,t,n,r){if(e=e.options,t){t={};for(var i=0;i<n.length;i++)t[`$`+n[i]]=!0;for(n=0;n<e.length;n++)i=t.hasOwnProperty(`$`+e[n].value),e[n].selected!==i&&(e[n].selected=i),i&&r&&(e[n].defaultSelected=!0)}else{for(n=``+Wt(n),t=null,i=0;i<e.length;i++){if(e[i].value===n){e[i].selected=!0,r&&(e[i].defaultSelected=!0);return}t!==null||e[i].disabled||(t=e[i])}t!==null&&(t.selected=!0)}}function tn(e,t,n){t!=null&&(t=``+Wt(t),t!==e.value&&(e.value=t),n==null)?e.defaultValue!==t&&(e.defaultValue=t):e.defaultValue=n==null?``:``+Wt(n)}function nn(e,t,n,r){if(t==null){if(r!=null){if(n!=null)throw Error(o(92));if(le(r)){if(1<r.length)throw Error(o(93));r=r[0]}n=r}n??=``,t=n}n=Wt(t),e.defaultValue=n,r=e.textContent,r===n&&r!==``&&r!==null&&(e.value=r),qt(e)}function rn(e,t){if(t){var n=e.firstChild;if(n&&n===e.lastChild&&n.nodeType===3){n.nodeValue=t;return}}e.textContent=t}var an=new Set(`animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp`.split(` `));function on(e,t,n){var r=t.indexOf(`--`)===0;n==null||typeof n==`boolean`||n===``?r?e.setProperty(t,``):t===`float`?e.cssFloat=``:e[t]=``:r?e.setProperty(t,n):typeof n!=`number`||n===0||an.has(t)?t===`float`?e.cssFloat=n:e[t]=(``+n).trim():e[t]=n+`px`}function sn(e,t,n){if(t!=null&&typeof t!=`object`)throw Error(o(62));if(e=e.style,n!=null){for(var r in n)!n.hasOwnProperty(r)||t!=null&&t.hasOwnProperty(r)||(r.indexOf(`--`)===0?e.setProperty(r,``):r===`float`?e.cssFloat=``:e[r]=``,zt=!0);for(var i in t)r=t[i],t.hasOwnProperty(i)&&n[i]!==r&&(on(e,i,r),zt=!0)}else for(var a in t)t.hasOwnProperty(a)&&on(e,a,t[a])}function cn(e){if(e.indexOf(`-`)===-1)return!1;switch(e){case`annotation-xml`:case`color-profile`:case`font-face`:case`font-face-src`:case`font-face-uri`:case`font-face-format`:case`font-face-name`:case`missing-glyph`:return!1;default:return!0}}var ln=new Map([[`acceptCharset`,`accept-charset`],[`htmlFor`,`for`],[`httpEquiv`,`http-equiv`],[`crossOrigin`,`crossorigin`],[`accentHeight`,`accent-height`],[`alignmentBaseline`,`alignment-baseline`],[`arabicForm`,`arabic-form`],[`baselineShift`,`baseline-shift`],[`capHeight`,`cap-height`],[`clipPath`,`clip-path`],[`clipRule`,`clip-rule`],[`colorInterpolation`,`color-interpolation`],[`colorInterpolationFilters`,`color-interpolation-filters`],[`colorProfile`,`color-profile`],[`colorRendering`,`color-rendering`],[`dominantBaseline`,`dominant-baseline`],[`enableBackground`,`enable-background`],[`fillOpacity`,`fill-opacity`],[`fillRule`,`fill-rule`],[`floodColor`,`flood-color`],[`floodOpacity`,`flood-opacity`],[`fontFamily`,`font-family`],[`fontSize`,`font-size`],[`fontSizeAdjust`,`font-size-adjust`],[`fontStretch`,`font-stretch`],[`fontStyle`,`font-style`],[`fontVariant`,`font-variant`],[`fontWeight`,`font-weight`],[`glyphName`,`glyph-name`],[`glyphOrientationHorizontal`,`glyph-orientation-horizontal`],[`glyphOrientationVertical`,`glyph-orientation-vertical`],[`horizAdvX`,`horiz-adv-x`],[`horizOriginX`,`horiz-origin-x`],[`imageRendering`,`image-rendering`],[`letterSpacing`,`letter-spacing`],[`lightingColor`,`lighting-color`],[`markerEnd`,`marker-end`],[`markerMid`,`marker-mid`],[`markerStart`,`marker-start`],[`maskType`,`mask-type`],[`overlinePosition`,`overline-position`],[`overlineThickness`,`overline-thickness`],[`paintOrder`,`paint-order`],[`panose-1`,`panose-1`],[`pointerEvents`,`pointer-events`],[`renderingIntent`,`rendering-intent`],[`shapeRendering`,`shape-rendering`],[`stopColor`,`stop-color`],[`stopOpacity`,`stop-opacity`],[`strikethroughPosition`,`strikethrough-position`],[`strikethroughThickness`,`strikethrough-thickness`],[`strokeDasharray`,`stroke-dasharray`],[`strokeDashoffset`,`stroke-dashoffset`],[`strokeLinecap`,`stroke-linecap`],[`strokeLinejoin`,`stroke-linejoin`],[`strokeMiterlimit`,`stroke-miterlimit`],[`strokeOpacity`,`stroke-opacity`],[`strokeWidth`,`stroke-width`],[`textAnchor`,`text-anchor`],[`textDecoration`,`text-decoration`],[`textRendering`,`text-rendering`],[`transformOrigin`,`transform-origin`],[`underlinePosition`,`underline-position`],[`underlineThickness`,`underline-thickness`],[`unicodeBidi`,`unicode-bidi`],[`unicodeRange`,`unicode-range`],[`unitsPerEm`,`units-per-em`],[`vAlphabetic`,`v-alphabetic`],[`vHanging`,`v-hanging`],[`vIdeographic`,`v-ideographic`],[`vMathematical`,`v-mathematical`],[`vectorEffect`,`vector-effect`],[`vertAdvY`,`vert-adv-y`],[`vertOriginX`,`vert-origin-x`],[`vertOriginY`,`vert-origin-y`],[`wordSpacing`,`word-spacing`],[`writingMode`,`writing-mode`],[`xmlnsXlink`,`xmlns:xlink`],[`xHeight`,`x-height`]]),un=/^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;function dn(e){return un.test(``+e)?`javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')`:e}function fn(){}var pn=null;function mn(e){return e=e.target||e.srcElement||window,e.correspondingUseElement&&(e=e.correspondingUseElement),e.nodeType===3?e.parentNode:e}var hn=null,gn=null;function _n(e){var t=Et(e);if(t&&(e=t.stateNode)){var n=e[gt]||null;switch(e=t.stateNode,t.type){case`input`:if(Zt(e,n.value,n.defaultValue,n.defaultValue,n.checked,n.defaultChecked,n.type,n.name),t=n.name,n.type===`radio`&&t!=null){for(n=e;n.parentNode;)n=n.parentNode;for(n=n.querySelectorAll(`input[name="`+Xt(``+t)+`"][type="radio"]`),t=0;t<n.length;t++){var r=n[t];if(r!==e&&r.form===e.form){var i=r[gt]||null;if(!i)throw Error(o(90));Zt(r,i.value,i.defaultValue,i.defaultValue,i.checked,i.defaultChecked,i.type,i.name)}}for(t=0;t<n.length;t++)r=n[t],r.form===e.form&&Jt(r)}break;case`textarea`:tn(e,n.value,n.defaultValue);break;case`select`:t=n.value,t!=null&&en(e,!!n.multiple,t,!1)}}}var vn=!1;function yn(e,t,n){if(vn)return e(t,n);vn=!0;try{return e(t)}finally{if(vn=!1,(hn!==null||gn!==null)&&(Ld(),hn&&(t=hn,e=gn,gn=hn=null,_n(t),e)))for(t=0;t<e.length;t++)_n(e[t])}}function bn(e,t){var n=e.stateNode;if(n===null)return null;var r=n[gt]||null;if(r===null)return null;switch(n=r[t],t){case`onClick`:case`onClickCapture`:case`onDoubleClick`:case`onDoubleClickCapture`:case`onMouseDown`:case`onMouseDownCapture`:case`onMouseMove`:case`onMouseMoveCapture`:case`onMouseUp`:case`onMouseUpCapture`:case`onMouseEnter`:(r=!r.disabled)||(e=e.type,r=e!==`button`&&e!==`input`&&e!==`select`&&e!==`textarea`),e=!r;break;default:e=!1}if(e)return null;if(n&&typeof n!=`function`)throw Error(o(231,t,typeof n));return n}var xn=typeof window<`u`&&window.document!==void 0&&window.document.createElement!==void 0,Sn=!1;if(xn)try{var Cn={};Object.defineProperty(Cn,"passive",{get:function(){Sn=!0}}),window.addEventListener(`test`,Cn,Cn),window.removeEventListener(`test`,Cn,Cn)}catch{Sn=!1}var K=null,wn=null,Tn=null;function q(){if(Tn)return Tn;var e,t=wn,n=t.length,r,i=`value`in K?K.value:K.textContent,a=i.length;for(e=0;e<n&&t[e]===i[e];e++);var o=n-e;for(r=1;r<=o&&t[n-r]===i[a-r];r++);return Tn=i.slice(e,1<r?1-r:void 0)}function En(e){var t=e.keyCode;return`charCode`in e?(e=e.charCode,e===0&&t===13&&(e=13)):e=t,e===10&&(e=13),32<=e||e===13?e:0}function Dn(){return!0}function On(){return!1}function kn(e){function t(t,n,r,i,a){for(var o in this._reactName=t,this._targetInst=r,this.type=n,this.nativeEvent=i,this.target=a,this.currentTarget=null,e)e.hasOwnProperty(o)&&(t=e[o],this[o]=t?t(i):i[o]);return this.isDefaultPrevented=(i.defaultPrevented==null?!1===i.returnValue:i.defaultPrevented)?Dn:On,this.isPropagationStopped=On,this}return D(t.prototype,{preventDefault:function(){this.defaultPrevented=!0;var e=this.nativeEvent;e&&(e.preventDefault?e.preventDefault():typeof e.returnValue!=`unknown`&&(e.returnValue=!1),this.isDefaultPrevented=Dn)},stopPropagation:function(){var e=this.nativeEvent;e&&(e.stopPropagation?e.stopPropagation():typeof e.cancelBubble!=`unknown`&&(e.cancelBubble=!0),this.isPropagationStopped=Dn)},persist:function(){},isPersistent:Dn}),t}var An={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(e){return e.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},jn=kn(An),J=D({},An,{view:0,detail:0}),Mn=kn(J),Nn,Pn,Fn,In=D({},J,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:qn,button:0,buttons:0,relatedTarget:function(e){return e.relatedTarget===void 0?e.fromElement===e.srcElement?e.toElement:e.fromElement:e.relatedTarget},movementX:function(e){return`movementX`in e?e.movementX:(e!==Fn&&(Fn&&e.type===`mousemove`?(Nn=e.screenX-Fn.screenX,Pn=e.screenY-Fn.screenY):Pn=Nn=0,Fn=e),Nn)},movementY:function(e){return`movementY`in e?e.movementY:Pn}}),Ln=kn(In),Rn=kn(D({},In,{dataTransfer:0})),zn=kn(D({},J,{relatedTarget:0})),Bn=kn(D({},An,{animationName:0,elapsedTime:0,pseudoElement:0})),Vn=kn(D({},An,{clipboardData:function(e){return`clipboardData`in e?e.clipboardData:window.clipboardData}})),Hn=kn(D({},An,{data:0})),Un={Esc:`Escape`,Spacebar:` `,Left:`ArrowLeft`,Up:`ArrowUp`,Right:`ArrowRight`,Down:`ArrowDown`,Del:`Delete`,Win:`OS`,Menu:`ContextMenu`,Apps:`ContextMenu`,Scroll:`ScrollLock`,MozPrintableKey:`Unidentified`},Wn={8:`Backspace`,9:`Tab`,12:`Clear`,13:`Enter`,16:`Shift`,17:`Control`,18:`Alt`,19:`Pause`,20:`CapsLock`,27:`Escape`,32:` `,33:`PageUp`,34:`PageDown`,35:`End`,36:`Home`,37:`ArrowLeft`,38:`ArrowUp`,39:`ArrowRight`,40:`ArrowDown`,45:`Insert`,46:`Delete`,112:`F1`,113:`F2`,114:`F3`,115:`F4`,116:`F5`,117:`F6`,118:`F7`,119:`F8`,120:`F9`,121:`F10`,122:`F11`,123:`F12`,144:`NumLock`,145:`ScrollLock`,224:`Meta`},Gn={Alt:`altKey`,Control:`ctrlKey`,Meta:`metaKey`,Shift:`shiftKey`};function Kn(e){var t=this.nativeEvent;return t.getModifierState?t.getModifierState(e):(e=Gn[e])?!!t[e]:!1}function qn(){return Kn}var Jn=kn(D({},J,{key:function(e){if(e.key){var t=Un[e.key]||e.key;if(t!==`Unidentified`)return t}return e.type===`keypress`?(e=En(e),e===13?`Enter`:String.fromCharCode(e)):e.type===`keydown`||e.type===`keyup`?Wn[e.keyCode]||`Unidentified`:``},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:qn,charCode:function(e){return e.type===`keypress`?En(e):0},keyCode:function(e){return e.type===`keydown`||e.type===`keyup`?e.keyCode:0},which:function(e){return e.type===`keypress`?En(e):e.type===`keydown`||e.type===`keyup`?e.keyCode:0}})),Yn=kn(D({},In,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0})),Xn=kn(D({},An,{submitter:0})),Zn=kn(D({},J,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:qn})),Qn=kn(D({},An,{propertyName:0,elapsedTime:0,pseudoElement:0})),$n=kn(D({},In,{deltaX:function(e){return`deltaX`in e?e.deltaX:`wheelDeltaX`in e?-e.wheelDeltaX:0},deltaY:function(e){return`deltaY`in e?e.deltaY:`wheelDeltaY`in e?-e.wheelDeltaY:`wheelDelta`in e?-e.wheelDelta:0},deltaZ:0,deltaMode:0})),er=kn(D({},An,{newState:0,oldState:0,source:0})),tr=[9,13,27,32],nr=xn&&`CompositionEvent`in window,rr=null;xn&&`documentMode`in document&&(rr=document.documentMode);var ir=xn&&`TextEvent`in window&&!rr,ar=xn&&(!nr||rr&&8<rr&&11>=rr),or=` `,sr=!1;function cr(e,t){switch(e){case`keyup`:return tr.indexOf(t.keyCode)!==-1;case`keydown`:return t.keyCode!==229;case`keypress`:case`mousedown`:case`focusout`:return!0;default:return!1}}function lr(e){return e=e.detail,typeof e==`object`&&`data`in e?e.data:null}var ur=!1;function dr(e,t){switch(e){case`compositionend`:return lr(t);case`keypress`:return t.which===32?(sr=!0,or):null;case`textInput`:return e=t.data,e===or&&sr?null:e;default:return null}}function fr(e,t){if(ur)return e===`compositionend`||!nr&&cr(e,t)?(e=q(),Tn=wn=K=null,ur=!1,e):null;switch(e){case`paste`:return null;case`keypress`:if(!(t.ctrlKey||t.altKey||t.metaKey)||t.ctrlKey&&t.altKey){if(t.char&&1<t.char.length)return t.char;if(t.which)return String.fromCharCode(t.which)}return null;case`compositionend`:return ar&&t.locale!==`ko`?null:t.data;default:return null}}var pr={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function mr(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t===`input`?!!pr[e.type]:t===`textarea`}function hr(e,t,n,r){hn?gn?gn.push(r):gn=[r]:hn=r,t=Jf(t,`onChange`),0<t.length&&(n=new jn(`onChange`,`change`,null,n,r),e.push({event:n,listeners:t}))}var gr=null,_r=null;function vr(e){Bf(e,0)}function yr(e){if(Jt(Dt(e)))return e}function br(e,t){if(e===`change`)return t}var xr=!1;if(xn){var Sr;if(xn){var Cr=`oninput`in document;if(!Cr){var wr=document.createElement(`div`);wr.setAttribute(`oninput`,`return;`),Cr=typeof wr.oninput==`function`}Sr=Cr}else Sr=!1;xr=Sr&&(!document.documentMode||9<document.documentMode)}function Tr(){gr&&(gr.detachEvent(`onpropertychange`,Er),_r=gr=null)}function Er(e){if(e.propertyName===`value`&&yr(_r)){var t=[];hr(t,_r,e,mn(e)),yn(vr,t)}}function Dr(e,t,n){e===`focusin`?(Tr(),gr=t,_r=n,gr.attachEvent(`onpropertychange`,Er)):e===`focusout`&&Tr()}function Or(e){if(e===`selectionchange`||e===`keyup`||e===`keydown`)return yr(_r)}function kr(e,t){if(e===`click`)return yr(t)}function Ar(e,t){if(e===`input`||e===`change`)return yr(t)}function jr(e,t){return e===t&&(e!==0||1/e==1/t)||e!==e&&t!==t}var Mr=typeof Object.is==`function`?Object.is:jr;function Nr(e,t){if(Mr(e,t))return!0;if(typeof e!=`object`||!e||typeof t!=`object`||!t)return!1;var n=Object.keys(e),r=Object.keys(t);if(n.length!==r.length)return!1;for(r=0;r<n.length;r++){var i=n[r];if(!ke.call(t,i)||!Mr(e[i],t[i]))return!1}return!0}function Pr(e){if(e||=typeof document<`u`?document:void 0,e===void 0)return null;try{return e.activeElement||e.body}catch{return e.body}}function Fr(e){for(;e&&e.firstChild;)e=e.firstChild;return e}function Ir(e,t){var n=Fr(e);e=0;for(var r;n;){if(n.nodeType===3){if(r=e+n.textContent.length,e<=t&&r>=t)return{node:n,offset:t-e};e=r}e:{for(;n;){if(n.nextSibling){n=n.nextSibling;break e}n=n.parentNode}n=void 0}n=Fr(n)}}function Lr(e,t){return e&&t?e===t?!0:e&&e.nodeType===3?!1:t&&t.nodeType===3?Lr(e,t.parentNode):`contains`in e?e.contains(t):e.compareDocumentPosition?!!(e.compareDocumentPosition(t)&16):!1:!1}function Rr(e){e=e!=null&&e.ownerDocument!=null&&e.ownerDocument.defaultView!=null?e.ownerDocument.defaultView:window;for(var t=Pr(e.document);t instanceof e.HTMLIFrameElement;){try{var n=typeof t.contentWindow.location.href==`string`}catch{n=!1}if(n)e=t.contentWindow;else break;t=Pr(e.document)}return t}function zr(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t&&(t===`input`&&(e.type===`text`||e.type===`search`||e.type===`tel`||e.type===`url`||e.type===`password`)||t===`textarea`||e.contentEditable===`true`)}var Br=xn&&`documentMode`in document&&11>=document.documentMode,Vr=null,Hr=null,Ur=null,Wr=!1;function Gr(e,t,n){var r=n.window===n?n.document:n.nodeType===9?n:n.ownerDocument;Wr||Vr==null||Vr!==Pr(r)||(r=Vr,`selectionStart`in r&&zr(r)?r={start:r.selectionStart,end:r.selectionEnd}:(r=(r.ownerDocument&&r.ownerDocument.defaultView||window).getSelection(),r={anchorNode:r.anchorNode,anchorOffset:r.anchorOffset,focusNode:r.focusNode,focusOffset:r.focusOffset}),Ur&&Nr(Ur,r)||(Ur=r,r=Jf(Hr,`onSelect`),0<r.length&&(t=new jn(`onSelect`,`select`,null,t,n),e.push({event:t,listeners:r}),t.target=Vr)))}function Kr(e,t){var n={};return n[e.toLowerCase()]=t.toLowerCase(),n[`Webkit`+e]=`webkit`+t,n[`Moz`+e]=`moz`+t,n}var qr={animationend:Kr(`Animation`,`AnimationEnd`),animationiteration:Kr(`Animation`,`AnimationIteration`),animationstart:Kr(`Animation`,`AnimationStart`),transitionrun:Kr(`Transition`,`TransitionRun`),transitionstart:Kr(`Transition`,`TransitionStart`),transitioncancel:Kr(`Transition`,`TransitionCancel`),transitionend:Kr(`Transition`,`TransitionEnd`)},Jr={},Yr={};xn&&(Yr=document.createElement(`div`).style,`AnimationEvent`in window||(delete qr.animationend.animation,delete qr.animationiteration.animation,delete qr.animationstart.animation),`TransitionEvent`in window||delete qr.transitionend.transition);function Xr(e){if(Jr[e])return Jr[e];if(!qr[e])return e;var t=qr[e],n;for(n in t)if(t.hasOwnProperty(n)&&n in Yr)return Jr[e]=t[n];return e}var Zr=Xr(`animationend`),Qr=Xr(`animationiteration`),$r=Xr(`animationstart`),ei=Xr(`transitionrun`),ti=Xr(`transitionstart`),ni=Xr(`transitioncancel`),ri=Xr(`transitionend`),ii=new Map,ai=`abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel`.split(` `);ai.push(`scrollEnd`);function oi(e,t){ii.set(e,t),Nt(t,[e])}var si=0;function ci(e,t){if(e.name!=null&&e.name!==`auto`)return e.name;if(t.autoName!==null)return t.autoName;e=vd.identifierPrefix;var n=si++;return e=`_`+e+`t_`+n.toString(32)+`_`,t.autoName=e}function li(e){if(e==null||typeof e==`string`)return e;var t=null,n=Ed;if(n!==null)for(var r=0;r<n.length;r++){var i=e[n[r]];if(i!=null){if(i===`none`)return`none`;t=t==null?i:t+(` `+i)}}return t??e.default}function ui(e,t){return e=li(e),t=li(t),t==null?e===`auto`?null:e:t===`auto`?null:t}var di=typeof reportError==`function`?reportError:function(e){if(typeof window==`object`&&typeof window.ErrorEvent==`function`){var t=new window.ErrorEvent(`error`,{bubbles:!0,cancelable:!0,message:typeof e==`object`&&e&&typeof e.message==`string`?String(e.message):String(e),error:e});if(!window.dispatchEvent(t))return}else if(typeof process==`object`&&typeof process.emit==`function`){process.emit(`uncaughtException`,e);return}console.error(e)},fi=[],pi=0,mi=0;function hi(){for(var e=pi,t=mi=pi=0;t<e;){var n=fi[t];fi[t++]=null;var r=fi[t];fi[t++]=null;var i=fi[t];fi[t++]=null;var a=fi[t];if(fi[t++]=null,r!==null&&i!==null){var o=r.pending;o===null?i.next=i:(i.next=o.next,o.next=i),r.pending=i}a!==0&&yi(n,i,a)}}function gi(e,t,n,r){fi[pi++]=e,fi[pi++]=t,fi[pi++]=n,fi[pi++]=r,mi|=r,e.lanes|=r,e=e.alternate,e!==null&&(e.lanes|=r)}function _i(e,t,n,r){return gi(e,t,n,r),bi(e)}function vi(e,t){return gi(e,null,null,t),bi(e)}function yi(e,t,n){e.lanes|=n;var r=e.alternate;r!==null&&(r.lanes|=n);for(var i=!1,a=e.return;a!==null;)a.childLanes|=n,r=a.alternate,r!==null&&(r.childLanes|=n),a.tag===22&&(e=a.stateNode,e===null||e._visibility&1||(i=!0)),e=a,a=a.return;return e.tag===3?(a=e.stateNode,i&&t!==null&&(i=31-Ge(n),e=a.hiddenUpdates,r=e[i],r===null?e[i]=[t]:r.push(t),t.lane=n|536870912),a):null}function bi(e){if(50<Dd)throw Dd=0,Od=null,Error(o(185));for(var t=e.return;t!==null;)e=t,t=e.return;return e.tag===3?e.stateNode:null}var xi={};function Si(e,t,n,r){this.tag=e,this.key=n,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=t,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=r,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function Ci(e,t,n,r){return new Si(e,t,n,r)}function wi(e){return e=e.prototype,!(!e||!e.isReactComponent)}function Ti(e,t){var n=e.alternate;return n===null?(n=Ci(e.tag,t,e.key,e.mode),n.elementType=e.elementType,n.type=e.type,n.stateNode=e.stateNode,n.alternate=e,e.alternate=n):(n.pendingProps=t,n.type=e.type,n.flags=0,n.subtreeFlags=0,n.deletions=null),n.flags=e.flags&0x47f00000,n.childLanes=e.childLanes,n.lanes=e.lanes,n.child=e.child,n.memoizedProps=e.memoizedProps,n.memoizedState=e.memoizedState,n.updateQueue=e.updateQueue,t=e.dependencies,n.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext},n.sibling=e.sibling,n.index=e.index,n.ref=e.ref,n.refCleanup=e.refCleanup,n}function Ei(e,t){e.flags&=0x47f00002;var n=e.alternate;return n===null?(e.childLanes=0,e.lanes=t,e.child=null,e.subtreeFlags=0,e.memoizedProps=null,e.memoizedState=null,e.updateQueue=null,e.dependencies=null,e.stateNode=null):(e.childLanes=n.childLanes,e.lanes=n.lanes,e.child=n.child,e.subtreeFlags=0,e.deletions=null,e.memoizedProps=n.memoizedProps,e.memoizedState=n.memoizedState,e.updateQueue=n.updateQueue,e.type=n.type,t=n.dependencies,e.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext}),e}function Di(e,t,n,r,i,a){var s=0;if(r=e,typeof r==`function`)wi(r)&&(s=1);else if(typeof r==`string`)s=Jm(e,n,ge.current)?26:e===`html`||e===`head`||e===`body`?27:5;else e:switch(r){case ne:return e=Ci(31,n,t,i),e.elementType=ne,e.lanes=a,e;case j:return Oi(n.children,i,a,t);case M:s=8,i|=24;break;case ee:return e=Ci(12,n,t,i|2),e.elementType=ee,e.lanes=a,e;case F:return e=Ci(13,n,t,i),e.elementType=F,e.lanes=a,e;case I:return e=Ci(19,n,t,i),e.elementType=I,e.lanes=a,e;case re:case ae:return e=i|32,e=Ci(30,n,t,e),e.elementType=ae,e.lanes=a,e.stateNode={autoName:null,paired:null,clones:null,ref:null},e;default:if(typeof r==`object`&&r)switch(r.$$typeof){case P:s=10;break e;case N:s=9;break e;case te:s=11;break e;case L:s=14;break e;case R:s=16,r=null;break e}s=29,n=Error(o(130,e===null?`null`:typeof e,``)),r=null}return t=Ci(s,n,t,i),t.elementType=e,t.type=r,t.lanes=a,t}function Oi(e,t,n,r){return e=Ci(7,e,r,t),e.lanes=n,e}function ki(e,t,n){return e=Ci(6,e,null,t),e.lanes=n,e}function Ai(e){var t=Ci(18,null,null,0);return t.stateNode=e,t}function ji(e,t,n){return t=Ci(4,e.children===null?[]:e.children,e.key,t),t.lanes=n,t.stateNode={containerInfo:e.containerInfo,pendingChildren:null,implementation:e.implementation},t}var Mi=new WeakMap;function Ni(e,t){if(typeof e==`object`&&e){var n=Mi.get(e);return n===void 0?(t={value:e,source:t,stack:Oe(t)},Mi.set(e,t),t):n}return{value:e,source:t,stack:Oe(t)}}var Pi=[],Fi=0,Ii=null,Li=0,Ri=[],zi=0,Bi=null,Vi=1,Hi=``;function Ui(e,t){Pi[Fi++]=Li,Pi[Fi++]=Ii,Ii=e,Li=t}function Wi(e,t,n){Ri[zi++]=Vi,Ri[zi++]=Hi,Ri[zi++]=Bi,Bi=e;var r=Vi;e=Hi;var i=32-Ge(r)-1;r&=~(1<<i),n+=1;var a=32-Ge(t)+i;if(30<a){var o=i-i%5;a=(r&(1<<o)-1).toString(32),r>>=o,i-=o,Vi=1<<32-Ge(t)+i|n<<i|r,Hi=a+e}else Vi=1<<a|n<<i|r,Hi=e}function Gi(e){e.return!==null&&(Ui(e,1),Wi(e,1,0))}function Ki(e){for(;e===Ii;)Ii=Pi[--Fi],Pi[Fi]=null,Li=Pi[--Fi],Pi[Fi]=null;for(;e===Bi;)Bi=Ri[--zi],Ri[zi]=null,Hi=Ri[--zi],Ri[zi]=null,Vi=Ri[--zi],Ri[zi]=null}function Y(e,t){Ri[zi++]=Vi,Ri[zi++]=Hi,Ri[zi++]=Bi,Vi=t.id,Hi=t.overflow,Bi=e}var qi=null,Ji=null,Yi=!1,Xi=null,Zi=!1,Qi=Error(o(519));function $i(e){throw aa(Ni(Error(o(418,1<arguments.length&&arguments[1]!==void 0&&arguments[1]?`text`:`HTML`,``)),e)),Qi}function ea(e){var t=e.stateNode,n=e.type,r=e.memoizedProps;switch(t[ht]=e,t[gt]=r,n){case`dialog`:Vf(`cancel`,t),Vf(`close`,t);break;case`iframe`:case`object`:case`embed`:Vf(`load`,t);break;case`video`:case`audio`:for(n=0;n<Rf.length;n++)Vf(Rf[n],t);break;case`source`:Vf(`error`,t);break;case`img`:case`image`:case`link`:Vf(`error`,t),Vf(`load`,t);break;case`details`:Vf(`toggle`,t);break;case`input`:Vf(`invalid`,t),Qt(t,r.value,r.defaultValue,r.checked,r.defaultChecked,r.type,r.name,!0);break;case`select`:Vf(`invalid`,t);break;case`textarea`:Vf(`invalid`,t),nn(t,r.value,r.defaultValue,r.children)}n=r.children,typeof n!=`string`&&typeof n!=`number`&&typeof n!=`bigint`||t.textContent===``+n||!0===r.suppressHydrationWarning||ep(t.textContent,n)?(r.popover!=null&&(Vf(`beforetoggle`,t),Vf(`toggle`,t)),r.onScroll!=null&&Vf(`scroll`,t),r.onScrollEnd!=null&&Vf(`scrollend`,t),r.onClick!=null&&(t.onclick=fn),t=!0):t=!1,t||$i(e,!0)}function ta(e){for(qi=e.return;qi;)switch(qi.tag){case 5:case 31:case 13:Zi=!1;return;case 27:case 3:Zi=!0;return;default:qi=qi.return}}function na(e){if(e!==qi)return!1;if(!Yi)return ta(e),Yi=!0,!1;var t=e.tag,n;if((n=t!==3&&t!==27)&&((n=t===5)&&(n=e.type,n=n===`form`||n===`button`||mp(e.type,e.memoizedProps)),n=!n),n&&Ji&&$i(e),ta(e),t===13){if(e=e.memoizedState,e=e===null?null:e.dehydrated,!e)throw Error(o(317));Ji=fm(e)}else if(t===31){if(e=e.memoizedState,e=e===null?null:e.dehydrated,!e)throw Error(o(317));Ji=fm(e)}else t===27?(t=Ji,Cp(e.type)?(e=dm,dm=null,Ji=e):Ji=t):Ji=qi?um(e.stateNode.nextSibling):null;return!0}function ra(){Ji=qi=null,Yi=!1}function ia(){var e=Xi;return e!==null&&(ud===null?ud=e:ud.push.apply(ud,e),Xi=null),e}function aa(e){Xi===null?Xi=[e]:Xi.push(e)}var oa=pe(null),sa=null,ca=null;function la(e,t,n){he(oa,t._currentValue),t._currentValue=n}function ua(e){e._currentValue=oa.current,me(oa)}function da(e,t,n){for(;e!==null;){var r=e.alternate;if((e.childLanes&t)===t?r!==null&&(r.childLanes&t)!==t&&(r.childLanes|=t):(e.childLanes|=t,r!==null&&(r.childLanes|=t)),e===n)break;e=e.return}}function fa(e,t,n,r){var i=e.child;for(i!==null&&(i.return=e);i!==null;){var a=i.dependencies;if(a!==null){var s=i.child;a=a.firstContext;e:for(;a!==null;){var c=a;a=i;for(var l=0;l<t.length;l++)if(c.context===t[l]){a.lanes|=n,c=a.alternate,c!==null&&(c.lanes|=n),da(a.return,n,e),r||(s=null);break e}a=c.next}}else if(i.tag===18){if(s=i.return,s===null)throw Error(o(341));s.lanes|=n,a=s.alternate,a!==null&&(a.lanes|=n),da(s,n,e),s=null}else i.tag===13&&i.memoizedState!==null&&i.memoizedState.dehydrated===null?(i.lanes|=n,s=i.alternate,s!==null&&(s.lanes|=n),da(i.return,n,e),s=i.child,s=s===null?null:s.sibling):s=i.child;if(s!==null)s.return=i;else for(s=i;s!==null;){if(s===e){s=null;break}if(i=s.sibling,i!==null){i.return=s.return,s=i;break}s=s.return}i=s}}function pa(e,t,n,r){e=null;for(var i=t,a=!1;i!==null;){if(!a){if(i.flags&524288)a=!0;else if(i.flags&262144)break}if(i.tag===10){var s=i.alternate;if(s===null)throw Error(o(387));if(s=s.memoizedProps,s!==null){var c=i.type;Mr(i.pendingProps.value,s.value)||(e===null?e=[c]:e.push(c))}}else if(i===ye.current){if(s=i.alternate,s===null)throw Error(o(387));s.memoizedState.memoizedState!==i.memoizedState.memoizedState&&(e===null?e=[ch]:e.push(ch))}i=i.return}return e!==null&&fa(t,e,n,r),t.flags|=262144,e!==null}function ma(e){for(e=e.firstContext;e!==null;){if(!Mr(e.context._currentValue,e.memoizedValue))return!0;e=e.next}return!1}function ha(e){sa=e,ca=null,e=e.dependencies,e!==null&&(e.firstContext=null)}function ga(e){return va(sa,e)}function _a(e,t){return sa===null&&ha(e),va(e,t)}function va(e,t){var n=t._currentValue;if(t={context:t,memoizedValue:n,next:null},ca===null){if(e===null)throw Error(o(308));ca=t,e.dependencies={lanes:0,firstContext:t},e.flags|=524288}else ca=ca.next=t;return n}var ya=typeof AbortController<`u`?AbortController:function(){var e=[],t=this.signal={aborted:!1,addEventListener:function(t,n){e.push(n)}};this.abort=function(){t.aborted=!0,e.forEach(function(e){return e()})}},ba=t.unstable_scheduleCallback,xa=t.unstable_NormalPriority,Sa={$$typeof:P,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0};function Ca(){return{controller:new ya,data:new Map,refCount:0}}function wa(e){e.refCount--,e.refCount===0&&ba(xa,function(){e.controller.abort()})}function Ta(e,t){if(e.pendingLanes&4194048){var n=e.transitionTypes;for(n===null&&(n=e.transitionTypes=[]),e=0;e<t.length;e++){var r=t[e];n.indexOf(r)===-1&&n.push(r)}}}var Ea=null;function Da(e){var t=e.transitionTypes;return e.transitionTypes=null,t}var Oa=null,ka=0,Aa=0,ja=null;function Ma(e,t){if(Oa===null){var n=Oa=[];ka=0,Aa=Nf(),ja={status:`pending`,value:void 0,then:function(e){n.push(e)}}}return ka++,t.then(Na,Na),t}function Na(){if(--ka===0&&(Ea=null,Oa!==null)){ja!==null&&(ja.status=`fulfilled`);var e=Oa;Oa=null,Aa=0,ja=null;for(var t=0;t<e.length;t++)(0,e[t])()}}function Pa(e,t){var n=[],r={status:`pending`,value:null,reason:null,then:function(e){n.push(e)}};return e.then(function(){r.status=`fulfilled`,r.value=t;for(var e=0;e<n.length;e++)(0,n[e])(t)},function(e){for(r.status=`rejected`,r.reason=e,e=0;e<n.length;e++)(0,n[e])(void 0)}),r}var Fa=V.S;V.S=function(e,t){if(pd=Pe(),typeof t==`object`&&t&&typeof t.then==`function`&&Ma(e,t),Ea!==null)for(var n=yf;n!==null;)Ta(n,Ea),n=n.next;if(n=e.types,n!==null){for(var r=yf;r!==null;)Ta(r,n),r=r.next;if(Aa!==0){r=Ea,r===null&&(r=Ea=[]);for(var i=0;i<n.length;i++){var a=n[i];r.indexOf(a)===-1&&r.push(a)}}}Fa!==null&&Fa(e,t)};var Ia=pe(null);function La(){var e=Ia.current;return e===null?Ju.pooledCache:e}function Ra(e,t){t===null?he(Ia,Ia.current):he(Ia,t.pool)}function za(){var e=La();return e===null?null:{parent:Sa._currentValue,pool:e}}var Ba=Error(o(460)),Va=Error(o(474)),Ha=Error(o(542)),Ua={then:function(){}};function Wa(e){return e=e.status,e===`fulfilled`||e===`rejected`}function Ga(e,t,n){switch(n=e[n],n===void 0?e.push(t):n!==t&&(t.then(fn,fn),t=n),t.status){case`fulfilled`:return t.value;case`rejected`:throw e=t.reason,Ya(e),e===void 0&&!(`reason`in t)?Error(o(600)):e;default:if(typeof t.status==`string`)t.then(fn,fn);else{if(e=Ju,e!==null&&100<e.shellSuspendCounter)throw Error(o(482));e=t,e.status=`pending`,e.then(function(e){if(t.status===`pending`){var n=t;n.status=`fulfilled`,n.value=e}},function(e){if(t.status===`pending`){var n=t;n.status=`rejected`,n.reason=e}})}switch(t.status){case`fulfilled`:return t.value;case`rejected`:throw e=t.reason,Ya(e),e}throw qa=t,Ba}}function Ka(e){try{return(0,e._init)(e._payload)}catch(e){throw typeof e==`object`&&e&&typeof e.then==`function`?(qa=e,Ba):e}}var qa=null;function Ja(){if(qa===null)throw Error(o(459));var e=qa;return qa=null,e}function Ya(e){if(e===Ba||e===Ha)throw Error(o(483))}var Xa=null,Za=0;function Qa(e){var t=Za;return Za+=1,Xa===null&&(Xa=[]),Ga(Xa,e,t)}function $a(e,t){t=t.props.ref,e.ref=t===void 0?null:t}function eo(e,t){throw t.$$typeof===O?Error(o(525)):(e=Object.prototype.toString.call(t),Error(o(31,e===`[object Object]`?`object with keys {`+Object.keys(t).join(`, `)+`}`:e)))}function to(e){function t(t,n){if(e){var r=t.deletions;r===null?(t.deletions=[n],t.flags|=16):r.push(n)}}function n(n,r){if(!e)return null;for(;r!==null;)t(n,r),r=r.sibling;return null}function r(e){for(var t=new Map;e!==null;)e.key===null?t.set(e.index,e):t.set(e.key,e),e=e.sibling;return t}function i(e,t){return e=Ti(e,t),e.index=0,e.sibling=null,e}function a(t,n,r){return t.index=r,e?(r=t.alternate,r===null?(t.flags|=0x8000002,n):(r=r.index,r<n?(t.flags|=2,n):r)):(t.flags|=1048576,n)}function s(t){return e&&t.alternate===null&&(t.flags|=0x8000002),t}function c(e,t,n,r){return t===null||t.tag!==6?(t=ki(n,e.mode,r),t.return=e,t):(t=i(t,n),t.return=e,t)}function l(e,t,n,r){var a=n.type;return a===j?(e=d(e,t,n.props.children,r,n.key),$a(e,n),e):t!==null&&(t.elementType===a||typeof a==`object`&&a&&a.$$typeof===R&&Ka(a)===t.type)?(t=i(t,n.props),$a(t,n),t.return=e,t):(t=Di(n.type,n.key,n.props,null,e.mode,r),$a(t,n),t.return=e,t)}function u(e,t,n,r){return t===null||t.tag!==4||t.stateNode.containerInfo!==n.containerInfo||t.stateNode.implementation!==n.implementation?(t=ji(n,e.mode,r),t.return=e,t):(t=i(t,n.children||[]),t.return=e,t)}function d(e,t,n,r,a){return t===null||t.tag!==7?(t=Oi(n,e.mode,r,a),t.return=e,t):(t=i(t,n),t.return=e,t)}function f(e,t,n){if(typeof t==`string`&&t!==``||typeof t==`number`||typeof t==`bigint`)return t=ki(``+t,e.mode,n),t.return=e,t;if(typeof t==`object`&&t){switch(t.$$typeof){case k:return n=Di(t.type,t.key,t.props,null,e.mode,n),$a(n,t),n.return=e,n;case A:return t=ji(t,e.mode,n),t.return=e,t;case R:return t=Ka(t),f(e,t,n)}if(le(t)||B(t))return t=Oi(t,e.mode,n,null),t.return=e,t;if(typeof t.then==`function`)return f(e,Qa(t),n);if(t.$$typeof===P)return f(e,_a(e,t),n);eo(e,t)}return null}function p(e,t,n,r){var i=t===null?null:t.key;if(typeof n==`string`&&n!==``||typeof n==`number`||typeof n==`bigint`)return i===null?c(e,t,``+n,r):null;if(typeof n==`object`&&n){switch(n.$$typeof){case k:return n.key===i?l(e,t,n,r):null;case A:return n.key===i?u(e,t,n,r):null;case R:return n=Ka(n),p(e,t,n,r)}if(le(n)||B(n))return i===null?d(e,t,n,r,null):null;if(typeof n.then==`function`)return p(e,t,Qa(n),r);if(n.$$typeof===P)return p(e,t,_a(e,n),r);eo(e,n)}return null}function m(e,t,n,r,i){if(typeof r==`string`&&r!==``||typeof r==`number`||typeof r==`bigint`)return e=e.get(n)||null,c(t,e,``+r,i);if(typeof r==`object`&&r){switch(r.$$typeof){case k:return e=e.get(r.key===null?n:r.key)||null,l(t,e,r,i);case A:return e=e.get(r.key===null?n:r.key)||null,u(t,e,r,i);case R:return r=Ka(r),m(e,t,n,r,i)}if(le(r)||B(r))return e=e.get(n)||null,d(t,e,r,i,null);if(typeof r.then==`function`)return m(e,t,n,Qa(r),i);if(r.$$typeof===P)return m(e,t,n,_a(t,r),i);eo(t,r)}return null}function h(i,o,s,c){for(var l=null,u=null,d=o,h=o=0,g=null;d!==null&&h<s.length;h++){d.index>h?(g=d,d=null):g=d.sibling;var _=p(i,d,s[h],c);if(_===null){d===null&&(d=g);break}e&&d&&_.alternate===null&&t(i,d),o=a(_,o,h),u===null?l=_:u.sibling=_,u=_,d=g}if(h===s.length)return n(i,d),Yi&&Ui(i,h),l;if(d===null){for(;h<s.length;h++)d=f(i,s[h],c),d!==null&&(o=a(d,o,h),u===null?l=d:u.sibling=d,u=d);return Yi&&Ui(i,h),l}for(d=r(d);h<s.length;h++)g=m(d,i,h,s[h],c),g!==null&&(e&&(_=g.alternate,_!==null&&d.delete(_.key===null?h:_.key)),o=a(g,o,h),u===null?l=g:u.sibling=g,u=g);return e&&d.forEach(function(e){return t(i,e)}),Yi&&Ui(i,h),l}function g(i,s,c,l){if(c==null)throw Error(o(151));for(var u=null,d=null,h=s,g=s=0,_=null,v=c.next();h!==null&&!v.done;g++,v=c.next()){h.index>g?(_=h,h=null):_=h.sibling;var y=p(i,h,v.value,l);if(y===null){h===null&&(h=_);break}e&&h&&y.alternate===null&&t(i,h),s=a(y,s,g),d===null?u=y:d.sibling=y,d=y,h=_}if(v.done)return n(i,h),Yi&&Ui(i,g),u;if(h===null){for(;!v.done;g++,v=c.next())v=f(i,v.value,l),v!==null&&(s=a(v,s,g),d===null?u=v:d.sibling=v,d=v);return Yi&&Ui(i,g),u}for(h=r(h);!v.done;g++,v=c.next())v=m(h,i,g,v.value,l),v!==null&&(e&&(_=v.alternate,_!==null&&h.delete(_.key===null?g:_.key)),s=a(v,s,g),d===null?u=v:d.sibling=v,d=v);return e&&h.forEach(function(e){return t(i,e)}),Yi&&Ui(i,g),u}function _(e,r,a,c){if(typeof a==`object`&&a&&a.type===j&&a.key===null&&a.props.ref===void 0&&(a=a.props.children),typeof a==`object`&&a){switch(a.$$typeof){case k:e:{for(var l=a.key;r!==null;){if(r.key===l){if(l=a.type,l===j){if(r.tag===7){n(e,r.sibling),c=i(r,a.props.children),$a(c,a),c.return=e,e=c;break e}}else if(r.elementType===l||typeof l==`object`&&l&&l.$$typeof===R&&Ka(l)===r.type){n(e,r.sibling),c=i(r,a.props),$a(c,a),c.return=e,e=c;break e}n(e,r);break}t(e,r),r=r.sibling}a.type===j?(c=Oi(a.props.children,e.mode,c,a.key),$a(c,a),c.return=e,e=c):(c=Di(a.type,a.key,a.props,null,e.mode,c),$a(c,a),c.return=e,e=c)}return s(e);case A:e:{for(l=a.key;r!==null;){if(r.key===l){if(r.tag===4&&r.stateNode.containerInfo===a.containerInfo&&r.stateNode.implementation===a.implementation){n(e,r.sibling),c=i(r,a.children||[]),c.return=e,e=c;break e}n(e,r);break}t(e,r),r=r.sibling}c=ji(a,e.mode,c),c.return=e,e=c}return s(e);case R:return a=Ka(a),_(e,r,a,c)}if(le(a))return h(e,r,a,c);if(B(a)){if(l=B(a),typeof l!=`function`)throw Error(o(150));return a=l.call(a),g(e,r,a,c)}if(typeof a.then==`function`)return _(e,r,Qa(a),c);if(a.$$typeof===P)return _(e,r,_a(e,a),c);eo(e,a)}return typeof a==`string`&&a!==``||typeof a==`number`||typeof a==`bigint`?(a=``+a,r!==null&&r.tag===6?(n(e,r.sibling),c=i(r,a),c.return=e,e=c):(n(e,r),c=ki(a,e.mode,c),c.return=e,e=c),s(e)):n(e,r)}return function(e,t,n,r){try{Za=0;var i=_(e,t,n,r);return Xa=null,i}catch(t){if(t===Ba||t===Ha)throw t;var a=Ci(29,t,null,e.mode);return a.lanes=r,a.return=e,a}}}var no=to(!0),ro=to(!1),io=!1;function X(e){e.updateQueue={baseState:e.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function ao(e,t){e=e.updateQueue,t.updateQueue===e&&(t.updateQueue={baseState:e.baseState,firstBaseUpdate:e.firstBaseUpdate,lastBaseUpdate:e.lastBaseUpdate,shared:e.shared,callbacks:null})}function oo(e){return{lane:e,tag:0,payload:null,callback:null,next:null}}function so(e,t,n){var r=e.updateQueue;if(r===null)return null;if(r=r.shared,qu&2){var i=r.pending;return i===null?t.next=t:(t.next=i.next,i.next=t),r.pending=t,t=bi(e),yi(e,null,n),t}return gi(e,r,t,n),bi(e)}function co(e,t,n){if(t=t.updateQueue,t!==null&&(t=t.shared,n&4194048)){var r=t.lanes;r&=e.pendingLanes,n|=r,t.lanes=n,ct(e,n)}}function lo(e,t){var n=e.updateQueue,r=e.alternate;if(r!==null&&(r=r.updateQueue,n===r)){var i=null,a=null;if(n=n.firstBaseUpdate,n!==null){do{var o={lane:n.lane,tag:n.tag,payload:n.payload,callback:null,next:null};a===null?i=a=o:a=a.next=o,n=n.next}while(n!==null);a===null?i=a=t:a=a.next=t}else i=a=t;n={baseState:r.baseState,firstBaseUpdate:i,lastBaseUpdate:a,shared:r.shared,callbacks:r.callbacks},e.updateQueue=n}else e=n.lastBaseUpdate,e===null?n.firstBaseUpdate=t:e.next=t,n.lastBaseUpdate=t}var uo=!1;function fo(){if(uo){var e=ja;if(e!==null)throw e}}function po(e,t,n,r){uo=!1;var i=e.updateQueue;io=!1;var a=i.firstBaseUpdate,o=i.lastBaseUpdate,s=i.shared.pending;if(s!==null){i.shared.pending=null;var c=s,l=c.next;c.next=null,o===null?a=l:o.next=l,o=c;var u=e.alternate;u!==null&&(u=u.updateQueue,s=u.lastBaseUpdate,s!==o&&(s===null?u.firstBaseUpdate=l:s.next=l,u.lastBaseUpdate=c))}if(a!==null){var d=i.baseState;o=0,u=l=c=null,s=a;do{var f=s.lane&-536870913,p=f!==s.lane;if(p?(Xu&f)===f:(r&f)===f){f!==0&&f===Aa&&(uo=!0),u!==null&&(u=u.next={lane:0,tag:s.tag,payload:s.payload,callback:null,next:null});e:{var m=e,h=s;f=t;var g=n;switch(h.tag){case 1:if(m=h.payload,typeof m==`function`){d=m.call(g,d,f);break e}d=m;break e;case 3:m.flags=m.flags&-65537|128;case 0:if(m=h.payload,f=typeof m==`function`?m.call(g,d,f):m,f==null)break e;d=D({},d,f);break e;case 2:io=!0}}f=s.callback,f!==null&&(e.flags|=64,p&&(e.flags|=8192),p=i.callbacks,p===null?i.callbacks=[f]:p.push(f))}else p={lane:f,tag:s.tag,payload:s.payload,callback:s.callback,next:null},u===null?(l=u=p,c=d):u=u.next=p,o|=f;if(s=s.next,s===null){if(s=i.shared.pending,s===null)break;p=s,s=p.next,p.next=null,i.lastBaseUpdate=p,i.shared.pending=null}}while(1);u===null&&(c=d),i.baseState=c,i.firstBaseUpdate=l,i.lastBaseUpdate=u,a===null&&(i.shared.lanes=0),id|=o,e.lanes=o,e.memoizedState=d}}function Z(e,t){if(typeof e!=`function`)throw Error(o(191,e));e.call(t)}function mo(e,t){var n=e.callbacks;if(n!==null)for(e.callbacks=null,e=0;e<n.length;e++)Z(n[e],t)}var ho=pe(null),go=pe(0);function _o(e,t){e=nd,he(go,e),he(ho,t),nd=e|t.baseLanes}function vo(){he(go,nd),he(ho,ho.current)}function yo(){nd=go.current,me(ho),me(go)}var bo=pe(null),Q=null;function xo(e){var t=e.alternate;he(Eo,Eo.current&1),he(bo,e),Q===null&&(t===null||ho.current!==null||t.memoizedState!==null)&&(Q=e)}function So(e){he(Eo,Eo.current),he(bo,e),Q===null&&(Q=e)}function Co(e){e.tag===22?(he(Eo,Eo.current),he(bo,e),Q===null&&(Q=e)):wo()}function wo(){he(Eo,Eo.current),he(bo,bo.current)}function To(e){me(bo),Q===e&&(Q=null),me(Eo)}var Eo=pe(0);function Do(e,t){he(bo,bo.current),he(Eo,t)}function Oo(e){me(Eo),me(bo),Q===e&&(Q=null)}function ko(e){for(var t=e;t!==null;){if(t.tag===13){var n=t.memoizedState;if(n!==null&&(n=n.dehydrated,n===null||sm(n)||cm(n)))return t}else if(t.tag===19&&t.memoizedProps.revealOrder!==`independent`){if(t.flags&128)return t}else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return null;t=t.return}t.sibling.return=t.return,t=t.sibling}return null}var Ao=0,jo=null,Mo=null,No=null,Po=!1,Fo=!1,Io=!1,Lo=0,Ro=0,zo=null,Bo=0;function Vo(){throw Error(o(321))}function Ho(e,t){if(t===null)return!1;for(var n=0;n<t.length&&n<e.length;n++)if(!Mr(e[n],t[n]))return!1;return!0}function Uo(e,t,n,r,i,a){return Ao=a,jo=t,t.memoizedState=null,t.updateQueue=null,t.lanes=0,V.H=e===null||e.memoizedState===null?oc:sc,Io=!1,a=n(r,i),Io=!1,Fo&&(a=Go(t,n,r,i)),Wo(e),a}function Wo(e){V.H=ac;var t=Mo!==null&&Mo.next!==null;if(Ao=0,No=Mo=jo=null,Po=!1,Ro=0,zo=null,t)throw Error(o(300));e===null||wc||(e=e.dependencies,e!==null&&ma(e)&&(wc=!0))}function Go(e,t,n,r){jo=e;var i=0;do{if(Fo&&(zo=null),Ro=0,Fo=!1,25<=i)throw Error(o(301));if(i+=1,No=Mo=null,e.updateQueue!=null){var a=e.updateQueue;a.lastEffect=null,a.events=null,a.stores=null,a.memoCache!=null&&(a.memoCache.index=0)}V.H=cc,a=t(n,r)}while(Fo);return a}function Ko(){var e=V.H,t=e.useState()[0];return t=typeof t.then==`function`?$o(t):t,e=e.useState()[0],(Mo===null?null:Mo.memoizedState)!==e&&(jo.flags|=1024),t}function qo(){var e=Lo!==0;return Lo=0,e}function Jo(e,t,n){t.updateQueue=e.updateQueue,t.flags&=-2053,e.lanes&=~n}function Yo(e){if(Po){for(e=e.memoizedState;e!==null;){var t=e.queue;t!==null&&(t.pending=null),e=e.next}Po=!1}Ao=0,No=Mo=jo=null,Fo=!1,Ro=Lo=0,zo=null}function Xo(){var e={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return No===null?jo.memoizedState=No=e:No=No.next=e,No}function Zo(){if(Mo===null){var e=jo.alternate;e=e===null?null:e.memoizedState}else e=Mo.next;var t=No===null?jo.memoizedState:No.next;if(t!==null)No=t,Mo=e;else{if(e===null)throw jo.alternate===null?Error(o(467)):Error(o(310));Mo=e,e={memoizedState:Mo.memoizedState,baseState:Mo.baseState,baseQueue:Mo.baseQueue,queue:Mo.queue,next:null},No===null?jo.memoizedState=No=e:No=No.next=e}return No}function Qo(){return{lastEffect:null,events:null,stores:null,memoCache:null}}function $o(e){var t=Ro;return Ro+=1,zo===null&&(zo=[]),e=Ga(zo,e,t),t=jo,(No===null?t.memoizedState:No.next)===null&&(t=t.alternate,V.H=t===null||t.memoizedState===null?oc:sc),e}function es(e){if(typeof e==`object`&&e){if(typeof e.then==`function`)return $o(e);if(e.$$typeof===oe)return;if(e.$$typeof===P)return ga(e)}throw Error(o(438,String(e)))}function ts(e){var t=null,n=jo.updateQueue;if(n!==null&&(t=n.memoCache),t==null){var r=jo.alternate;r!==null&&(r=r.updateQueue,r!==null&&(r=r.memoCache,r!=null&&(t={data:r.data.map(function(e){return e.slice()}),index:0})))}if(t??={data:[],index:0},n===null&&(n=Qo(),jo.updateQueue=n),n.memoCache=t,n=t.data[t.index],n===void 0)for(n=t.data[t.index]=Array(e),r=0;r<e;r++)n[r]=ie;return t.index++,n}function ns(e,t){return typeof t==`function`?t(e):t}function rs(e){return is(Zo(),Mo,e)}function is(e,t,n){var r=e.queue;if(r===null)throw Error(o(311));r.lastRenderedReducer=n;var i=e.baseQueue,a=r.pending;if(a!==null){if(i!==null){var s=i.next;i.next=a.next,a.next=s}t.baseQueue=i=a,r.pending=null}if(a=e.baseState,i===null)e.memoizedState=a;else{t=i.next;var c=s=null,l=null,u=t,d=!1;do{var f=u.lane&-536870913;if(f===u.lane?(Ao&f)===f:(Xu&f)===f){var p=u.revertLane;if(p===0)l!==null&&(l=l.next={lane:0,revertLane:0,gesture:null,action:u.action,hasEagerState:u.hasEagerState,eagerState:u.eagerState,next:null}),f===Aa&&(d=!0);else if((Ao&p)===p){u=u.next,p===Aa&&(d=!0);continue}else f={lane:0,revertLane:u.revertLane,gesture:null,action:u.action,hasEagerState:u.hasEagerState,eagerState:u.eagerState,next:null},l===null?(c=l=f,s=a):l=l.next=f,jo.lanes|=p,id|=p;f=u.action,Io&&n(a,f),a=u.hasEagerState?u.eagerState:n(a,f)}else p={lane:f,revertLane:u.revertLane,gesture:u.gesture,action:u.action,hasEagerState:u.hasEagerState,eagerState:u.eagerState,next:null},l===null?(c=l=p,s=a):l=l.next=p,jo.lanes|=f,id|=f;u=u.next}while(u!==null&&u!==t);if(l===null?s=a:l.next=c,!Mr(a,e.memoizedState)&&(wc=!0,d&&(n=ja,n!==null)))throw n;e.memoizedState=a,e.baseState=s,e.baseQueue=l,r.lastRenderedState=a}return i===null&&(r.lanes=0),[e.memoizedState,r.dispatch]}function as(e){var t=Zo(),n=t.queue;if(n===null)throw Error(o(311));n.lastRenderedReducer=e;var r=n.dispatch,i=n.pending,a=t.memoizedState;if(i!==null){n.pending=null;var s=i=i.next;do a=e(a,s.action),s=s.next;while(s!==i);Mr(a,t.memoizedState)||(wc=!0),t.memoizedState=a,t.baseQueue===null&&(t.baseState=a),n.lastRenderedState=a}return[a,r]}function os(e,t,n){var r=jo,i=Zo(),a=Yi;if(a){if(n===void 0)throw Error(o(407));n=n()}else n=t();var s=!Mr((Mo||i).memoizedState,n);if(s&&(i.memoizedState=n,wc=!0),i=i.queue,js(ls.bind(null,r,i,e),[e]),e=i.getSnapshot!==t||s||No!==null&&!!(No.memoizedState.tag&1),Es(e?9:8,{destroy:void 0},cs.bind(null,r,i,n,t),null),e){if(r.flags|=2048,Ju===null)throw Error(o(349));a||Ao&127||ss(r,t,n)}return n}function ss(e,t,n){e.flags|=16384,e={getSnapshot:t,value:n},t=jo.updateQueue,t===null?(t=Qo(),jo.updateQueue=t,t.stores=[e]):(n=t.stores,n===null?t.stores=[e]:n.push(e))}function cs(e,t,n,r){t.value=n,t.getSnapshot=r,us(t)&&ds(e)}function ls(e,t,n){return n(function(){us(t)&&ds(e)})}function us(e){var t=e.getSnapshot;e=e.value;try{var n=t();return!Mr(e,n)}catch{return!0}}function ds(e){var t=vi(e,2);t!==null&&Md(t,e,2)}function fs(e){var t=Xo();if(typeof e==`function`){var n=e;if(e=n(),Io){We(!0);try{n()}finally{We(!1)}}}return t.memoizedState=t.baseState=e,t.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:ns,lastRenderedState:e},t}function ps(e,t,n,r){return e.baseState=n,is(e,Mo,typeof r==`function`?r:ns)}function ms(e,t,n,r,i){if(nc(e))throw Error(o(485));if(e=t.action,e!==null){var a={payload:i,action:e,next:null,isTransition:!0,status:`pending`,value:null,reason:null,listeners:[],then:function(e){a.listeners.push(e)}};V.T===null?a.isTransition=!1:n(!0),r(a),n=t.pending,n===null?(a.next=t.pending=a,hs(t,a)):(a.next=n.next,t.pending=n.next=a)}}function hs(e,t){var n=t.action,r=t.payload,i=e.state;if(t.isTransition){var a=V.T,o={};o.types=a===null?null:a.types,V.T=o;try{var s=n(i,r),c=V.S;c!==null&&c(o,s),gs(e,t,s)}catch(n){vs(e,t,n)}finally{a!==null&&o.types!==null&&(a.types=o.types),V.T=a}}else try{a=n(i,r),gs(e,t,a)}catch(n){vs(e,t,n)}}function gs(e,t,n){typeof n==`object`&&n&&typeof n.then==`function`?n.then(function(n){_s(e,t,n)},function(n){return vs(e,t,n)}):_s(e,t,n)}function _s(e,t,n){t.status=`fulfilled`,t.value=n,ys(t),e.state=n,t=e.pending,t!==null&&(n=t.next,n===t?e.pending=null:(n=n.next,t.next=n,hs(e,n)))}function vs(e,t,n){var r=e.pending;if(e.pending=null,r!==null){r=r.next;do t.status=`rejected`,t.reason=n,ys(t),t=t.next;while(t!==r)}e.action=null}function ys(e){e=e.listeners;for(var t=0;t<e.length;t++)(0,e[t])()}function bs(e,t){return t}function xs(e,t){if(Yi){var n=Ju.formState;if(n!==null){e:{var r=jo;if(Yi){if(Ji){t:{for(var i=Ji,a=Zi;i.nodeType!==8;)if(!a||(i=um(i.nextSibling),i===null)){i=null;break t}a=i.data,i=a===`F!`||a===`F`?i:null}if(i){Ji=um(i.nextSibling),r=i.data===`F!`;break e}}$i(r)}r=!1}r&&(t=n[0])}}return n=Xo(),n.memoizedState=n.baseState=t,r={pending:null,lanes:0,dispatch:null,lastRenderedReducer:bs,lastRenderedState:t},n.queue=r,n=$s.bind(null,jo,r),r.dispatch=n,r=fs(!1),a=tc.bind(null,jo,!1,r.queue),r=Xo(),i={state:t,dispatch:null,action:e,pending:null},r.queue=i,n=ms.bind(null,jo,i,a,n),i.dispatch=n,r.memoizedState=e,[t,n,!1]}function Ss(e){return Cs(Zo(),Mo,e)}function Cs(e,t,n){if(t=is(e,t,bs)[0],e=rs(ns)[0],typeof t==`object`&&t&&typeof t.then==`function`)try{var r=$o(t)}catch(e){throw e===Ba?Ha:e}else r=t;t=Zo();var i=t.queue,a=i.dispatch;return n!==t.memoizedState&&(jo.flags|=2048,Es(9,{destroy:void 0},ws.bind(null,i,n),null)),[r,a,e]}function ws(e,t){e.action=t}function Ts(e){var t=Zo(),n=Mo;if(n!==null)return Cs(t,n,e);Zo(),t=t.memoizedState,n=Zo();var r=n.queue.dispatch;return n.memoizedState=e,[t,r,!1]}function Es(e,t,n,r){return e={tag:e,create:n,deps:r,inst:t,next:null},t=jo.updateQueue,t===null&&(t=Qo(),jo.updateQueue=t),n=t.lastEffect,n===null?t.lastEffect=e.next=e:(r=n.next,n.next=e,e.next=r,t.lastEffect=e),e}function Ds(){return Zo().memoizedState}function Os(e,t,n,r){var i=Xo();jo.flags|=e,i.memoizedState=Es(1|t,{destroy:void 0},n,r===void 0?null:r)}function ks(e,t,n,r){var i=Zo();r=r===void 0?null:r;var a=i.memoizedState.inst;Mo!==null&&r!==null&&Ho(r,Mo.memoizedState.deps)?i.memoizedState=Es(t,a,n,r):(jo.flags|=e,i.memoizedState=Es(1|t,a,n,r))}function As(e,t){Os(8390656,8,e,t)}function js(e,t){ks(2048,8,e,t)}function Ms(e){jo.flags|=4;var t=jo.updateQueue;if(t===null)t=Qo(),jo.updateQueue=t,t.events=[e];else{var n=t.events;n===null?t.events=[e]:n.push(e)}}function Ns(e){var t=Zo().memoizedState;return Ms({ref:t,nextImpl:e}),function(){if(qu&2)throw Error(o(440));return t.impl.apply(void 0,arguments)}}function Ps(e,t){return ks(4,2,e,t)}function Fs(e,t){return ks(4,4,e,t)}function Is(e,t){if(typeof t==`function`){e=e();var n=t(e);return function(){typeof n==`function`?n():t(null)}}if(t!=null)return e=e(),t.current=e,function(){t.current=null}}function Ls(e,t,n){n=n==null?null:n.concat([e]),ks(4,4,Is.bind(null,t,e),n)}function Rs(){}function zs(e,t){var n=Zo();t=t===void 0?null:t;var r=n.memoizedState;return t!==null&&Ho(t,r[1])?r[0]:(n.memoizedState=[e,t],e)}function Bs(e,t){var n=Zo();t=t===void 0?null:t;var r=n.memoizedState;if(t!==null&&Ho(t,r[1]))return r[0];if(r=e(),Io){We(!0);try{e()}finally{We(!1)}}return n.memoizedState=[r,t],r}function Vs(e,t,n){return n===void 0||Ao&0x40000000&&!(Xu&261930)?e.memoizedState=t:(e.memoizedState=n,e=Ad(),jo.lanes|=e,id|=e,n)}function Hs(e,t,n,r){return Mr(n,t)?n:ho.current===null?!(Ao&106)||Ao&0x40000000&&!(Xu&261930)?(wc=!0,e.memoizedState=n):(e=Ad(),jo.lanes|=e,id|=e,t):(e=Vs(e,n,r),Mr(e,t)||(wc=!0),e)}function Us(e,t,n,r,i){var a=H.p;H.p=a!==0&&8>a?a:8;var o=V.T,s={};s.types=o===null?null:o.types,V.T=s,tc(e,!1,t,n);try{var c=i(),l=V.S;l!==null&&l(s,c),typeof c==`object`&&c&&typeof c.then==`function`?ec(e,t,Pa(c,r),kd(e)):ec(e,t,r,kd(e))}catch(n){ec(e,t,{then:function(){},status:`rejected`,reason:n},kd())}finally{H.p=a,o!==null&&s.types!==null&&(o.types=s.types),V.T=o}}function Ws(){}function Gs(e,t,n,r){if(e.tag!==5)throw Error(o(476));Us(e,Ks(e).queue,t,ue,n===null?Ws:function(){return qs(e),n(r)})}function Ks(e){var t=e.memoizedState;if(t!==null)return t;t={memoizedState:ue,baseState:ue,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:ns,lastRenderedState:ue},next:null};var n={};return t.next={memoizedState:n,baseState:n,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:ns,lastRenderedState:n},next:null},e.memoizedState=t,e=e.alternate,e!==null&&(e.memoizedState=t),t}function qs(e){var t=Ks(e);t.next===null&&(t=e.alternate.memoizedState),ec(e,t.next.queue,{},kd())}function Js(){return ga(ch)}function Ys(){return Zo().memoizedState}function Xs(){return Zo().memoizedState}function Zs(e){for(var t=e.return;t!==null;){switch(t.tag){case 24:case 3:var n=kd();e=oo(n);var r=so(t,e,n);r!==null&&(Md(r,t,n),co(r,t,n)),t={cache:Ca()},e.payload=t;return}t=t.return}}function Qs(e,t,n){var r=kd();n={lane:r,revertLane:0,gesture:null,action:n,hasEagerState:!1,eagerState:null,next:null},nc(e)?rc(t,n):(n=_i(e,t,n,r),n!==null&&(Md(n,e,r),ic(n,t,r)))}function $s(e,t,n){ec(e,t,n,kd())}function ec(e,t,n,r){var i={lane:r,revertLane:0,gesture:null,action:n,hasEagerState:!1,eagerState:null,next:null};if(nc(e))rc(t,i);else{var a=e.alternate;if(e.lanes===0&&(a===null||a.lanes===0)&&(a=t.lastRenderedReducer,a!==null))try{var o=t.lastRenderedState,s=a(o,n);if(i.hasEagerState=!0,i.eagerState=s,Mr(s,o))return gi(e,t,i,0),Ju===null&&hi(),!1}catch{}if(n=_i(e,t,i,r),n!==null)return Md(n,e,r),ic(n,t,r),!0}return!1}function tc(e,t,n,r){if(r={lane:2,revertLane:Nf(),gesture:null,action:r,hasEagerState:!1,eagerState:null,next:null},nc(e)){if(t)throw Error(o(479))}else t=_i(e,n,r,2),t!==null&&Md(t,e,2)}function nc(e){var t=e.alternate;return e===jo||t!==null&&t===jo}function rc(e,t){Fo=Po=!0;var n=e.pending;n===null?t.next=t:(t.next=n.next,n.next=t),e.pending=t}function ic(e,t,n){if(n&4194048){var r=t.lanes;r&=e.pendingLanes,n|=r,t.lanes=n,ct(e,n)}}var ac={readContext:ga,use:es,useCallback:Vo,useContext:Vo,useEffect:Vo,useImperativeHandle:Vo,useLayoutEffect:Vo,useInsertionEffect:Vo,useMemo:Vo,useReducer:Vo,useRef:Vo,useState:Vo,useDebugValue:Vo,useDeferredValue:Vo,useTransition:Vo,useSyncExternalStore:Vo,useId:Vo,useHostTransitionStatus:Vo,useFormState:Vo,useActionState:Vo,useOptimistic:Vo,useMemoCache:Vo,useCacheRefresh:Vo,useEffectEvent:Vo},oc={readContext:ga,use:es,useCallback:function(e,t){return Xo().memoizedState=[e,t===void 0?null:t],e},useContext:ga,useEffect:As,useImperativeHandle:function(e,t,n){n=n==null?null:n.concat([e]),Os(4194308,4,Is.bind(null,t,e),n)},useLayoutEffect:function(e,t){return Os(4194308,4,e,t)},useInsertionEffect:function(e,t){Os(4,2,e,t)},useMemo:function(e,t){var n=Xo();t=t===void 0?null:t;var r=e();if(Io){We(!0);try{e()}finally{We(!1)}}return n.memoizedState=[r,t],r},useReducer:function(e,t,n){var r=Xo();if(n!==void 0){var i=n(t);if(Io){We(!0);try{n(t)}finally{We(!1)}}}else i=t;return r.memoizedState=r.baseState=i,e={pending:null,lanes:0,dispatch:null,lastRenderedReducer:e,lastRenderedState:i},r.queue=e,e=e.dispatch=Qs.bind(null,jo,e),[r.memoizedState,e]},useRef:function(e){var t=Xo();return e={current:e},t.memoizedState=e},useState:function(e){e=fs(e);var t=e.queue,n=$s.bind(null,jo,t);return t.dispatch=n,[e.memoizedState,n]},useDebugValue:Rs,useDeferredValue:function(e,t){return Vs(Xo(),e,t)},useTransition:function(){var e=fs(!1);return e=Us.bind(null,jo,e.queue,!0,!1),Xo().memoizedState=e,[!1,e]},useSyncExternalStore:function(e,t,n){var r=jo,i=Xo();if(Yi){if(n===void 0)throw Error(o(407));n=n()}else{if(n=t(),Ju===null)throw Error(o(349));Xu&127||ss(r,t,n)}i.memoizedState=n;var a={value:n,getSnapshot:t};return i.queue=a,As(ls.bind(null,r,a,e),[e]),r.flags|=2048,Es(9,{destroy:void 0},cs.bind(null,r,a,n,t),null),n},useId:function(){var e=Xo(),t=Ju.identifierPrefix;if(Yi){var n=Hi,r=Vi;n=(r&~(1<<32-Ge(r)-1)).toString(32)+n,t=`_`+t+`R_`+n,n=Lo++,0<n&&(t+=`H`+n.toString(32)),t+=`_`}else n=Bo++,t=`_`+t+`r_`+n.toString(32)+`_`;return e.memoizedState=t},useHostTransitionStatus:Js,useFormState:xs,useActionState:xs,useOptimistic:function(e){var t=Xo();t.memoizedState=t.baseState=e;var n={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return t.queue=n,t=tc.bind(null,jo,!0,n),n.dispatch=t,[e,t]},useMemoCache:ts,useCacheRefresh:function(){return Xo().memoizedState=Zs.bind(null,jo)},useEffectEvent:function(e){var t=Xo(),n={impl:e};return t.memoizedState=n,function(){if(qu&2)throw Error(o(440));return n.impl.apply(void 0,arguments)}}},sc={readContext:ga,use:es,useCallback:zs,useContext:ga,useEffect:js,useImperativeHandle:Ls,useInsertionEffect:Ps,useLayoutEffect:Fs,useMemo:Bs,useReducer:rs,useRef:Ds,useState:function(){return rs(ns)},useDebugValue:Rs,useDeferredValue:function(e,t){return Hs(Zo(),Mo.memoizedState,e,t)},useTransition:function(){var e=rs(ns)[0],t=Zo().memoizedState;return[typeof e==`boolean`?e:$o(e),t]},useSyncExternalStore:os,useId:Ys,useHostTransitionStatus:Js,useFormState:Ss,useActionState:Ss,useOptimistic:function(e,t){return ps(Zo(),Mo,e,t)},useMemoCache:ts,useCacheRefresh:Xs,useEffectEvent:Ns},cc={readContext:ga,use:es,useCallback:zs,useContext:ga,useEffect:js,useImperativeHandle:Ls,useInsertionEffect:Ps,useLayoutEffect:Fs,useMemo:Bs,useReducer:as,useRef:Ds,useState:function(){return as(ns)},useDebugValue:Rs,useDeferredValue:function(e,t){var n=Zo();return Mo===null?Vs(n,e,t):Hs(n,Mo.memoizedState,e,t)},useTransition:function(){var e=as(ns)[0],t=Zo().memoizedState;return[typeof e==`boolean`?e:$o(e),t]},useSyncExternalStore:os,useId:Ys,useHostTransitionStatus:Js,useFormState:Ts,useActionState:Ts,useOptimistic:function(e,t){var n=Zo();return Mo===null?(n.baseState=e,[e,n.queue.dispatch]):ps(n,Mo,e,t)},useMemoCache:ts,useCacheRefresh:Xs,useEffectEvent:Ns};function lc(e,t,n,r){t=e.memoizedState,n=n(r,t),n=n==null?t:D({},t,n),e.memoizedState=n,e.lanes===0&&(e.updateQueue.baseState=n)}var uc={enqueueSetState:function(e,t,n){e=e._reactInternals;var r=kd(),i=oo(r);i.payload=t,n!=null&&(i.callback=n),t=so(e,i,r),t!==null&&(Md(t,e,r),co(t,e,r))},enqueueReplaceState:function(e,t,n){e=e._reactInternals;var r=kd(),i=oo(r);i.tag=1,i.payload=t,n!=null&&(i.callback=n),t=so(e,i,r),t!==null&&(Md(t,e,r),co(t,e,r))},enqueueForceUpdate:function(e,t){e=e._reactInternals;var n=kd(),r=oo(n);r.tag=2,t!=null&&(r.callback=t),t=so(e,r,n),t!==null&&(Md(t,e,n),co(t,e,n))}};function dc(e,t,n,r,i,a,o){return e=e.stateNode,typeof e.shouldComponentUpdate==`function`?e.shouldComponentUpdate(r,a,o):t.prototype&&t.prototype.isPureReactComponent?!Nr(n,r)||!Nr(i,a):!0}function fc(e,t,n,r){e=t.state,typeof t.componentWillReceiveProps==`function`&&t.componentWillReceiveProps(n,r),typeof t.UNSAFE_componentWillReceiveProps==`function`&&t.UNSAFE_componentWillReceiveProps(n,r),t.state!==e&&uc.enqueueReplaceState(t,t.state,null)}function pc(e,t){var n=t;if(`ref`in t)for(var r in n={},t)r!==`ref`&&(n[r]=t[r]);if(e=e.defaultProps)for(var i in n===t&&(n=D({},n)),e)n[i]===void 0&&(n[i]=e[i]);return n}function mc(e){di(e)}function hc(e){console.error(e)}function gc(e){di(e)}function _c(e,t){try{(0,e.onUncaughtError)(t.value,{componentStack:t.stack})}catch(e){setTimeout(function(){throw e})}}function vc(e,t,n){try{(0,e.onCaughtError)(n.value,{componentStack:n.stack,errorBoundary:t.tag===1?t.stateNode:null})}catch(e){setTimeout(function(){throw e})}}function yc(e,t,n){return n=oo(n),n.tag=3,n.payload={element:null},n.callback=function(){_c(e,t)},n}function bc(e){return e=oo(e),e.tag=3,e}function xc(e,t,n,r){var i=n.type.getDerivedStateFromError;if(typeof i==`function`){var a=r.value;e.payload=function(){return i(a)},e.callback=function(){vc(t,n,r)}}var o=n.stateNode;o!==null&&typeof o.componentDidCatch==`function`&&(e.callback=function(){vc(t,n,r),typeof i!=`function`&&(gd===null?gd=new Set([this]):gd.add(this));var e=r.stack;this.componentDidCatch(r.value,{componentStack:e===null?``:e})})}function Sc(e,t,n,r,i){if(n.flags|=32768,typeof r==`object`&&r&&typeof r.then==`function`){if(t=n.alternate,t!==null&&pa(t,n,i,!0),n=bo.current,n!==null){switch(n.tag){case 31:case 13:case 19:return Q===null?Wd():n.alternate===null&&rd===0&&(rd=3),n.flags&=-257,n.flags|=65536,n.lanes=i,r===Ua?n.flags|=16384:(t=n.updateQueue,t===null?n.updateQueue=new Set([r]):t.add(r),pf(e,r,i)),!1;case 22:return n.flags|=65536,r===Ua?n.flags|=16384:(t=n.updateQueue,t===null?(t={transitions:null,markerInstances:null,retryQueue:new Set([r])},n.updateQueue=t):(n=t.retryQueue,n===null?t.retryQueue=new Set([r]):n.add(r)),pf(e,r,i)),!1}throw Error(o(435,n.tag))}return pf(e,r,i),Wd(),!1}if(Yi)return t=bo.current,t===null?(r!==Qi&&(t=Error(o(423),{cause:r}),aa(Ni(t,n))),e=e.current.alternate,e.flags|=65536,i&=-i,e.lanes|=i,r=Ni(r,n),i=yc(e.stateNode,r,i),lo(e,i),rd!==4&&(rd=2)):(!(t.flags&65536)&&(t.flags|=256),t.flags|=65536,t.lanes=i,r!==Qi&&(e=Error(o(422),{cause:r}),aa(Ni(e,n)))),!1;var a=Error(o(520),{cause:r});if(a=Ni(a,n),ld===null?ld=[a]:ld.push(a),rd!==4&&(rd=2),t===null)return!0;r=Ni(r,n),n=t;do{switch(n.tag){case 3:return n.flags|=65536,e=i&-i,n.lanes|=e,e=yc(n.stateNode,r,e),lo(n,e),!1;case 1:if(t=n.type,a=n.stateNode,!(n.flags&128)&&(typeof t.getDerivedStateFromError==`function`||a!==null&&typeof a.componentDidCatch==`function`&&(gd===null||!gd.has(a))))return n.flags|=65536,i&=-i,n.lanes|=i,i=bc(i),xc(i,e,n,r),lo(n,i),!1;break;case 22:if(n.memoizedState!==null)return n.flags|=65536,!1}n=n.return}while(n!==null);return!1}var Cc=Error(o(461)),wc=!1;function Tc(e,t,n,r){t.child=e===null?ro(t,null,n,r):no(t,e.child,n,r)}function Ec(e,t,n,r,i){n=n.render;var a=t.ref;if(`ref`in r){var o={};for(var s in r)s!==`ref`&&(o[s]=r[s])}else o=r;return ha(t),r=Uo(e,t,n,o,a,i),s=qo(),e!==null&&!wc?(Jo(e,t,i),el(e,t,i)):(Yi&&s&&Gi(t),t.flags|=1,Tc(e,t,r,i),t.child)}function Dc(e,t,n,r,i){if(e===null){var a=n.type;return typeof a==`function`&&!wi(a)&&a.defaultProps===void 0&&n.compare===null?(t.tag=15,t.type=a,Oc(e,t,a,r,i)):(e=Di(n.type,null,r,t,t.mode,i),e.ref=t.ref,e.return=t,t.child=e)}if(a=e.child,!tl(e,i)){var o=a.memoizedProps;if(n=n.compare,n=n===null?Nr:n,n(o,r)&&e.ref===t.ref)return el(e,t,i)}return t.flags|=1,e=Ti(a,r),e.ref=t.ref,e.return=t,t.child=e}function Oc(e,t,n,r,i){if(e!==null){var a=e.memoizedProps;if(Nr(a,r)&&e.ref===t.ref){if(wc=!1,t.pendingProps=r=a,tl(e,i))e.flags&131072&&(wc=!0);else return t.lanes=e.lanes,el(e,t,i)}}return Ic(e,t,n,r,i)}function kc(e,t,n,r){var i=r.children,a=e===null?null:e.memoizedState;if(e===null&&t.stateNode===null&&(t.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),r.mode===`hidden`){if(t.flags&128){if(a=a===null?n:a.baseLanes|n,e!==null){for(r=t.child=e.child,i=0;r!==null;)i=i|r.lanes|r.childLanes,r=r.sibling;r=i&~a}else r=0,t.child=null;return jc(e,t,a,n,r)}if(n&536870912)t.memoizedState={baseLanes:0,cachePool:null},e!==null&&Ra(t,a===null?null:a.cachePool),a===null?vo():_o(t,a),Co(t);else return r=t.lanes=536870912,jc(e,t,a===null?n:a.baseLanes|n,n,r)}else a===null?(e!==null&&Ra(t,null),vo(),wo()):(Ra(t,a.cachePool),_o(t,a),wo(),t.memoizedState=null);return Tc(e,t,i,n),t.child}function Ac(e,t){return e!==null&&e.tag===22||t.stateNode!==null||(t.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),t.sibling}function jc(e,t,n,r,i){var a=La();return a=a===null?null:{parent:Sa._currentValue,pool:a},t.memoizedState={baseLanes:n,cachePool:a},e!==null&&Ra(t,null),vo(),Co(t),e!==null&&pa(e,t,r,!0),t.childLanes=i,null}function Mc(e,t){return t=Gc({mode:t.mode,children:t.children},e.mode),t.ref=e.ref,e.child=t,t.return=e,t}function Nc(e,t,n){return no(t,e.child,null,n),e=Mc(t,t.pendingProps),e.flags|=2,To(t),t.memoizedState=null,e}function Pc(e,t,n){var r=t.pendingProps,i=!!(t.flags&128);if(t.flags&=-129,e===null){if(Yi){if(r.mode===`hidden`)return e=Mc(t,r),t.lanes=536870912,e.memoizedState={baseLanes:0,cachePool:null},Ac(null,e);if(So(t),(e=Ji)?(e=om(e,Zi),e=e!==null&&e.data===`&`?e:null,e!==null&&(t.memoizedState={dehydrated:e,treeContext:Bi===null?null:{id:Vi,overflow:Hi},retryLane:536870912,hydrationErrors:null},n=Ai(e),n.return=t,t.child=n,qi=t,Ji=null)):e=null,e===null)throw $i(t);return t.lanes=536870912,null}return Mc(t,r)}var a=e.memoizedState;if(a!==null){var s=a.dehydrated;if(So(t),i){if(t.flags&256)t.flags&=-257,t=Nc(e,t,n);else if(t.memoizedState!==null)t.child=e.child,t.flags|=128,t=null;else throw Error(o(558))}else if(wc||pa(e,t,n,!1),i=(n&e.childLanes)!==0,wc||i){if(ho.current===null){if(r=Ju,r!==null&&(s=lt(r,n),s!==0&&s!==a.retryLane))throw a.retryLane=s,vi(e,s),Md(r,e,s),Cc;Wd()}t=Nc(e,t,n)}else e=a.treeContext,Ji=um(s.nextSibling),qi=t,Yi=!0,Xi=null,Zi=!1,e!==null&&Y(t,e),t=Mc(t,r),t.flags|=0x8001000;return t}return e=Ti(e.child,{mode:r.mode,children:r.children}),e.ref=t.ref,t.child=e,e.return=t,e}function Fc(e,t){var n=t.ref;if(n===null)e!==null&&e.ref!==null&&(t.flags|=4194816);else{if(typeof n!=`function`&&typeof n!=`object`)throw Error(o(284));(e===null||e.ref!==n)&&(t.flags|=4194816)}}function Ic(e,t,n,r,i){return ha(t),n=Uo(e,t,n,r,void 0,i),r=qo(),e!==null&&!wc?(Jo(e,t,i),el(e,t,i)):(Yi&&r&&Gi(t),t.flags|=1,Tc(e,t,n,i),t.child)}function Lc(e,t,n,r,i,a){return ha(t),t.updateQueue=null,n=Go(t,r,n,i),Wo(e),r=qo(),e!==null&&!wc?(Jo(e,t,a),el(e,t,a)):(Yi&&r&&Gi(t),t.flags|=1,Tc(e,t,n,a),t.child)}function Rc(e,t,n,r,i){if(ha(t),t.stateNode===null){var a=xi,o=n.contextType;typeof o==`object`&&o&&(a=ga(o)),a=new n(r,a),t.memoizedState=a.state!==null&&a.state!==void 0?a.state:null,a.updater=uc,t.stateNode=a,a._reactInternals=t,a=t.stateNode,a.props=r,a.state=t.memoizedState,a.refs={},X(t),o=n.contextType,a.context=typeof o==`object`&&o?ga(o):xi,a.state=t.memoizedState,o=n.getDerivedStateFromProps,typeof o==`function`&&(lc(t,n,o,r),a.state=t.memoizedState),typeof n.getDerivedStateFromProps==`function`||typeof a.getSnapshotBeforeUpdate==`function`||typeof a.UNSAFE_componentWillMount!=`function`&&typeof a.componentWillMount!=`function`||(o=a.state,typeof a.componentWillMount==`function`&&a.componentWillMount(),typeof a.UNSAFE_componentWillMount==`function`&&a.UNSAFE_componentWillMount(),o!==a.state&&uc.enqueueReplaceState(a,a.state,null),po(t,r,a,i),fo(),a.state=t.memoizedState),typeof a.componentDidMount==`function`&&(t.flags|=4194308),r=!0}else if(e===null){a=t.stateNode;var s=t.memoizedProps,c=pc(n,s);a.props=c;var l=a.context,u=n.contextType;o=xi,typeof u==`object`&&u&&(o=ga(u));var d=n.getDerivedStateFromProps;u=typeof d==`function`||typeof a.getSnapshotBeforeUpdate==`function`,s=t.pendingProps!==s,u||typeof a.UNSAFE_componentWillReceiveProps!=`function`&&typeof a.componentWillReceiveProps!=`function`||(s||l!==o)&&fc(t,a,r,o),io=!1;var f=t.memoizedState;a.state=f,po(t,r,a,i),fo(),l=t.memoizedState,s||f!==l||io?(typeof d==`function`&&(lc(t,n,d,r),l=t.memoizedState),(c=io||dc(t,n,c,r,f,l,o))?(u||typeof a.UNSAFE_componentWillMount!=`function`&&typeof a.componentWillMount!=`function`||(typeof a.componentWillMount==`function`&&a.componentWillMount(),typeof a.UNSAFE_componentWillMount==`function`&&a.UNSAFE_componentWillMount()),typeof a.componentDidMount==`function`&&(t.flags|=4194308)):(typeof a.componentDidMount==`function`&&(t.flags|=4194308),t.memoizedProps=r,t.memoizedState=l),a.props=r,a.state=l,a.context=o,r=c):(typeof a.componentDidMount==`function`&&(t.flags|=4194308),r=!1)}else{a=t.stateNode,ao(e,t),o=t.memoizedProps,u=pc(n,o),a.props=u,d=t.pendingProps,f=a.context,l=n.contextType,c=xi,typeof l==`object`&&l&&(c=ga(l)),s=n.getDerivedStateFromProps,(l=typeof s==`function`||typeof a.getSnapshotBeforeUpdate==`function`)||typeof a.UNSAFE_componentWillReceiveProps!=`function`&&typeof a.componentWillReceiveProps!=`function`||(o!==d||f!==c)&&fc(t,a,r,c),io=!1,f=t.memoizedState,a.state=f,po(t,r,a,i),fo();var p=t.memoizedState;o!==d||f!==p||io||e!==null&&e.dependencies!==null&&ma(e.dependencies)?(typeof s==`function`&&(lc(t,n,s,r),p=t.memoizedState),(u=io||dc(t,n,u,r,f,p,c)||e!==null&&e.dependencies!==null&&ma(e.dependencies))?(l||typeof a.UNSAFE_componentWillUpdate!=`function`&&typeof a.componentWillUpdate!=`function`||(typeof a.componentWillUpdate==`function`&&a.componentWillUpdate(r,p,c),typeof a.UNSAFE_componentWillUpdate==`function`&&a.UNSAFE_componentWillUpdate(r,p,c)),typeof a.componentDidUpdate==`function`&&(t.flags|=4),typeof a.getSnapshotBeforeUpdate==`function`&&(t.flags|=1024)):(typeof a.componentDidUpdate!=`function`||o===e.memoizedProps&&f===e.memoizedState||(t.flags|=4),typeof a.getSnapshotBeforeUpdate!=`function`||o===e.memoizedProps&&f===e.memoizedState||(t.flags|=1024),t.memoizedProps=r,t.memoizedState=p),a.props=r,a.state=p,a.context=c,r=u):(typeof a.componentDidUpdate!=`function`||o===e.memoizedProps&&f===e.memoizedState||(t.flags|=4),typeof a.getSnapshotBeforeUpdate!=`function`||o===e.memoizedProps&&f===e.memoizedState||(t.flags|=1024),r=!1)}return a=r,Fc(e,t),r=!!(t.flags&128),a||r?(a=t.stateNode,n=r&&typeof n.getDerivedStateFromError!=`function`?null:a.render(),t.flags|=1,e!==null&&r?(t.child=no(t,e.child,null,i),t.child=no(t,null,n,i)):Tc(e,t,n,i),t.memoizedState=a.state,e=t.child):e=el(e,t,i),e}function zc(e,t,n,r){return ra(),t.flags|=256,Tc(e,t,n,r),t.child}var Bc={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null};function Vc(e){return{baseLanes:e,cachePool:za()}}function Hc(e,t,n){return e=e===null?0:e.childLanes&~n,t&&(e|=sd),e}function Uc(e,t,n){var r=t.pendingProps,i=!1,a=!!(t.flags&128),o;if((o=a)||(o=e!==null&&e.memoizedState===null?!1:!!(Eo.current&2)),o&&(i=!0,t.flags&=-129),o=!!(t.flags&32),t.flags&=-33,e===null){if(Yi){if(i?xo(t):wo(),(e=Ji)?(e=om(e,Zi),e=e!==null&&e.data!==`&`?e:null,e!==null&&(t.memoizedState={dehydrated:e,treeContext:Bi===null?null:{id:Vi,overflow:Hi},retryLane:536870912,hydrationErrors:null},n=Ai(e),n.return=t,t.child=n,qi=t,Ji=null)):e=null,e===null)throw $i(t);return t.lanes=cm(e)?32:536870912,null}return a=r.children,r=r.fallback,i?(wo(),i=t.mode,a=Gc({mode:`hidden`,children:a},i),r=Oi(r,i,n,null),a.return=t,r.return=t,a.sibling=r,t.child=a,r=t.child,r.memoizedState=Vc(n),r.childLanes=Hc(e,o,n),t.memoizedState=Bc,Ac(null,r)):(xo(t),Wc(t,a))}var s=e.memoizedState;if(s!==null){var c=s.dehydrated;if(c!==null)return qc(e,t,a,o,r,c,s,n)}return i?(wo(),i=r.fallback,a=t.mode,s=e.child,c=s.sibling,r=Ti(s,{mode:`hidden`,children:r.children}),r.subtreeFlags=s.subtreeFlags&0x47f00000,c===null?(i=Oi(i,a,n,null),i.flags|=2):i=Ti(c,i),i.return=t,r.return=t,r.sibling=i,t.child=r,Ac(null,r),r=t.child,i=e.child.memoizedState,i===null?i=Vc(n):(a=i.cachePool,a===null?a=za():(s=Sa._currentValue,a=a.parent===s?a:{parent:s,pool:s}),i={baseLanes:i.baseLanes|n,cachePool:a}),r.memoizedState=i,r.childLanes=Hc(e,o,n),t.memoizedState=Bc,Ac(e.child,r)):(xo(t),n=e.child,e=n.sibling,n=Ti(n,{mode:`visible`,children:r.children}),n.return=t,n.sibling=null,e!==null&&(o=t.deletions,o===null?(t.deletions=[e],t.flags|=16):o.push(e)),t.child=n,t.memoizedState=null,n)}function Wc(e,t){return t=Gc({mode:`visible`,children:t},e.mode),t.return=e,e.child=t}function Gc(e,t){return e=Ci(22,e,null,t),e.lanes=0,e}function Kc(e,t,n){return no(t,e.child,null,n),e=Wc(t,t.pendingProps.children),e.flags|=2,t.memoizedState=null,e}function qc(e,t,n,r,i,a,s,c){if(n)return t.flags&256?(xo(t),t.flags&=-257,Kc(e,t,c)):t.memoizedState===null?(wo(),a=i.fallback,s=t.mode,i=Gc({mode:`visible`,children:i.children},s),a=Oi(a,s,c,null),a.flags|=2,i.return=t,a.return=t,i.sibling=a,t.child=i,no(t,e.child,null,c),i=t.child,i.memoizedState=Vc(c),i.childLanes=Hc(e,r,c),t.memoizedState=Bc,Ac(null,i)):(wo(),t.child=e.child,t.flags|=128,null);if(xo(t),cm(a)){if(r=a.nextSibling&&a.nextSibling.dataset)var l=r.dgst;return r=l,r!==``&&(i=Error(o(419)),i.stack=``,i.digest=r,aa({value:i,source:null,stack:null})),Kc(e,t,c)}if(wc||pa(e,t,c,!1),r=(c&e.childLanes)!==0,wc||r){if(ho.current!==null)return Kc(e,t,c);if(r=Ju,r!==null&&(i=lt(r,c),i!==0&&i!==s.retryLane))throw s.retryLane=i,vi(e,i),Md(r,e,i),Cc;return sm(a)||Wd(),Kc(e,t,c)}return sm(a)?(t.flags|=192,t.child=e.child,null):(e=s.treeContext,Ji=um(a.nextSibling),qi=t,Yi=!0,Xi=null,Zi=!1,e!==null&&Y(t,e),t=Wc(t,i.children),t.flags|=0x8001000,t)}function Jc(e,t,n){e.lanes|=t;var r=e.alternate;r!==null&&(r.lanes|=t),da(e.return,t,n)}function Yc(e){for(var t=null;e!==null;){var n=e.alternate;n!==null&&ko(n)===null&&(t=e),e=e.sibling}return t}function Xc(e,t,n,r,i,a){var o=e.memoizedState;o===null?e.memoizedState={isBackwards:t,rendering:null,renderingStartTime:0,last:r,tail:n,tailMode:i,treeForkCount:a}:(o.isBackwards=t,o.rendering=null,o.renderingStartTime=0,o.last=r,o.tail=n,o.tailMode=i,o.treeForkCount=a)}function Zc(e){var t=e.child;for(e.child=null;t!==null;){var n=t.sibling;t.sibling=e.child,e.child=t,t=n}}function Qc(e,t,n){var r=t.pendingProps,i=r.revealOrder,a=r.tail;r=r.children;var o=Eo.current;if(t.flags&128)return Do(t,o),null;var s=!!(o&2);if(s?(o=o&1|2,t.flags|=128):o&=1,Do(t,o),i===`backwards`&&e!==null?(Zc(e),Tc(e,t,r,n),Zc(e)):Tc(e,t,r,n),r=Yi?Li:0,!s&&e!==null&&e.flags&128)e:for(e=t.child;e!==null;){if(e.tag===13)e.memoizedState!==null&&Jc(e,n,t);else if(e.tag===19)Jc(e,n,t);else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===t)break;for(;e.sibling===null;){if(e.return===null||e.return===t)break e;e=e.return}e.sibling.return=e.return,e=e.sibling}switch(i){case`backwards`:n=Yc(t.child),n===null?(i=t.child,t.child=null):(i=n.sibling,n.sibling=null,Zc(t)),Xc(t,!0,i,null,a,r);break;case`unstable_legacy-backwards`:for(n=null,i=t.child,t.child=null;i!==null;){if(e=i.alternate,e!==null&&ko(e)===null){t.child=i;break}e=i.sibling,i.sibling=n,n=i,i=e}Xc(t,!0,n,null,a,r);break;case`together`:Xc(t,!1,null,null,void 0,r);break;case`independent`:t.memoizedState=null;break;default:n=Yc(t.child),n===null?(i=t.child,t.child=null):(i=n.sibling,n.sibling=null),Xc(t,!1,i,n,a,r)}return t.child}function $c(e,t,n){var r=t.pendingProps;return la(t,t.type,r.value),Tc(e,t,r.children,n),t.child}function el(e,t,n){if(e!==null&&(t.dependencies=e.dependencies),id|=t.lanes,(n&t.childLanes)===0){if(e!==null){if(pa(e,t,n,!1),(n&t.childLanes)===0)return null}else return null}if(e!==null&&t.child!==e.child)throw Error(o(153));if(t.child!==null){for(e=t.child,n=Ti(e,e.pendingProps),t.child=n,n.return=t;e.sibling!==null;)e=e.sibling,n=n.sibling=Ti(e,e.pendingProps),n.return=t;n.sibling=null}return t.child}function tl(e,t){return(e.lanes&t)!==0||(e=e.dependencies,!!(e!==null&&ma(e)))}function nl(e,t,n){switch(t.tag){case 3:be(t,t.stateNode.containerInfo),la(t,Sa,e.memoizedState.cache),ra();break;case 27:case 5:xe(t);break;case 4:be(t,t.stateNode.containerInfo);break;case 10:la(t,t.type,t.memoizedProps.value);break;case 31:if(t.memoizedState!==null)return t.flags|=128,So(t),null;break;case 13:var r=t.memoizedState;if(r!==null){if(r.dehydrated!==null)return xo(t),t.flags|=128,null;r=pa(e,t,n,!1);var i=t.child.childLanes;return r||(n&i)!==0?Uc(e,t,n):(xo(t),e=el(e,t,n),e===null?null:e.sibling)}xo(t);break;case 19:if(t.flags&128)return Qc(e,t,n);if(i=!!(e.flags&128),r=(n&t.childLanes)!==0,r||=(pa(e,t,n,!1),(n&t.childLanes)!==0),i){if(r)return Qc(e,t,n);t.flags|=128}if(i=t.memoizedState,i!==null&&(i.rendering=null,i.tail=null,i.lastEffect=null),Do(t,Eo.current),r)break;return null;case 22:return t.lanes=0,kc(e,t,n,t.pendingProps);case 24:la(t,Sa,e.memoizedState.cache)}return el(e,t,n)}function rl(e,t,n){if(e!==null){if(e.memoizedProps!==t.pendingProps)wc=!0;else{if(!tl(e,n)&&!(t.flags&128))return wc=!1,nl(e,t,n);wc=!!(e.flags&131072)}}else wc=!1,Yi&&t.flags&1048576&&Wi(t,Li,t.index);switch(t.lanes=0,t.tag){case 16:e:{var r=t.pendingProps;if(e=Ka(t.elementType),t.type=e,typeof e==`function`)wi(e)?(r=pc(e,r),t.tag=1,t=Rc(null,t,e,r,n)):(t.tag=0,t=Ic(null,t,e,r,n));else{if(e!=null){var i=e.$$typeof;if(i===te){t.tag=11,t=Ec(null,t,e,r,n);break e}if(i===L){t.tag=14,t=Dc(null,t,e,r,n);break e}if(i===P){t.tag=10,t.type=e,t=$c(null,t,n);break e}}throw t=ce(e)||e,Error(o(306,t,``))}}return t;case 0:return Ic(e,t,t.type,t.pendingProps,n);case 1:return r=t.type,i=pc(r,t.pendingProps),Rc(e,t,r,i,n);case 3:e:{if(be(t,t.stateNode.containerInfo),e===null)throw Error(o(387));r=t.pendingProps;var a=t.memoizedState;i=a.element,ao(e,t),po(t,r,null,n);var s=t.memoizedState;if(r=s.cache,la(t,Sa,r),r!==a.cache&&fa(t,[Sa],n,!0),fo(),r=s.element,a.isDehydrated){if(a={element:r,isDehydrated:!1,cache:s.cache},t.updateQueue.baseState=a,t.memoizedState=a,t.flags&256){t=zc(e,t,r,n);break e}if(r!==i){i=Ni(Error(o(424)),t),aa(i),t=zc(e,t,r,n);break e}for(e=t.stateNode.containerInfo,e=e.nodeType===9?e.body:e.nodeName===`HTML`?e.ownerDocument.body:e,Ji=um(e.firstChild),qi=t,Yi=!0,Xi=null,Zi=!0,n=ro(t,null,r,n),t.child=n;n;)n.flags=n.flags&-3|0x8001000,n=n.sibling}else{if(ra(),r===i){t=el(e,t,n);break e}Tc(e,t,r,n)}t=t.child}return t;case 26:return Fc(e,t),e===null?(n=Pm(t.type,null,t.pendingProps,null))?t.memoizedState=n:Yi||(t.stateNode=pp(t.type,t.pendingProps,ve.current,t)):t.memoizedState=Pm(t.type,e.memoizedProps,t.pendingProps,e.memoizedState),null;case 27:return xe(t),e===null&&Yi&&(r=t.stateNode=gm(t.type,t.pendingProps,ve.current),qi=t,Zi=!0,i=Ji,Cp(t.type)?(dm=i,Ji=um(r.firstChild)):Ji=i),Tc(e,t,t.pendingProps.children,n),Fc(e,t),e===null&&(t.flags|=4194304),t.child;case 5:return e===null&&Yi&&((i=r=Ji)&&(r=im(r,t.type,t.pendingProps,Zi),r===null?i=!1:(t.stateNode=r,qi=t,Ji=um(r.firstChild),Zi=!1,i=!0)),i||$i(t)),xe(t),i=t.type,a=t.pendingProps,s=e===null?null:e.memoizedProps,r=a.children,mp(i,a)?r=null:s!==null&&mp(i,s)&&(t.flags|=32),t.memoizedState!==null&&(i=Uo(e,t,Ko,null,null,n),ch._currentValue=i),Fc(e,t),Tc(e,t,r,n),t.child;case 6:return e===null&&Yi&&((e=n=Ji)&&(n=am(n,t.pendingProps,Zi),n===null?e=!1:(t.stateNode=n,qi=t,Ji=null,e=!0)),e||$i(t)),null;case 13:return Uc(e,t,n);case 4:return be(t,t.stateNode.containerInfo),r=t.pendingProps,e===null?t.child=no(t,null,r,n):Tc(e,t,r,n),t.child;case 11:return Ec(e,t,t.type,t.pendingProps,n);case 7:return r=t.pendingProps,Fc(e,t),Tc(e,t,r,n),t.child;case 8:case 12:return Tc(e,t,t.pendingProps.children,n),t.child;case 10:return $c(e,t,n);case 9:return i=t.type._context,r=t.pendingProps.children,ha(t),i=ga(i),r=r(i),t.flags|=1,Tc(e,t,r,n),t.child;case 14:return Dc(e,t,t.type,t.pendingProps,n);case 15:return Oc(e,t,t.type,t.pendingProps,n);case 19:return Qc(e,t,n);case 31:return Pc(e,t,n);case 22:return kc(e,t,n,t.pendingProps);case 24:return ha(t),r=ga(Sa),e===null?(i=La(),i===null&&(i=Ju,a=Ca(),i.pooledCache=a,a.refCount++,a!==null&&(i.pooledCacheLanes|=n),i=a),t.memoizedState={parent:r,cache:i},X(t),la(t,Sa,i)):((e.lanes&n)!==0&&(ao(e,t),po(t,null,null,n),fo()),i=e.memoizedState,a=t.memoizedState,i.parent===r?(r=a.cache,la(t,Sa,r),r!==i.cache&&fa(t,[Sa],n,!0)):(i={parent:r,cache:r},t.memoizedState=i,t.lanes===0&&(t.memoizedState=t.updateQueue.baseState=i),la(t,Sa,r))),Tc(e,t,t.pendingProps.children,n),t.child;case 30:return t.stateNode===null&&(t.stateNode={autoName:null,paired:null,clones:null,ref:null}),r=t.pendingProps,r.name!=null&&r.name!==`auto`?t.flags|=e===null?18882560:18874368:Yi&&Gi(t),e!==null&&e.memoizedProps.name!==r.name?t.flags|=4194816:Fc(e,t),Tc(e,t,r.children,n),t.child;case 29:throw t.pendingProps}throw Error(o(156,t.tag))}function il(e){e.flags|=4}function al(e,t,n,r,i){var a;if((a=!!(e.mode&32))&&(a=n===null?Ym(t,r):Ym(t,r)&&(r.src!==n.src||r.srcSet!==n.srcSet)),a){if(e.flags|=16777216,(i&335544128)===i){if(e.stateNode.complete)e.flags|=8192;else if(Vd())e.flags|=8192;else throw qa=Ua,Va}}else e.flags&=-16777217}function ol(e,t){if(t.type!==`stylesheet`||t.state.loading&4)e.flags&=-16777217;else if(e.flags|=16777216,!Xm(t)){if(Vd())e.flags|=8192;else throw qa=Ua,Va}}function sl(e,t){t!==null&&(e.flags|=4),e.flags&16384&&(t=e.tag===22?536870912:rt(),e.lanes|=t,cd|=t)}function cl(e,t){if(!Yi)switch(e.tailMode){case`visible`:break;case`collapsed`:for(var n=e.tail,r=null;n!==null;)n.alternate!==null&&(r=n),n=n.sibling;r===null?t||e.tail===null?e.tail=null:e.tail.sibling=null:r.sibling=null;break;default:for(t=e.tail,n=null;t!==null;)t.alternate!==null&&(n=t),t=t.sibling;n===null?e.tail=null:n.sibling=null}}function ll(e){var t=e.alternate!==null&&e.alternate.child===e.child,n=0,r=0;if(t)for(var i=e.child;i!==null;)n|=i.lanes|i.childLanes,r|=i.subtreeFlags&0x47f00000,r|=i.flags&0x47f00000,i.return=e,i=i.sibling;else for(i=e.child;i!==null;)n|=i.lanes|i.childLanes,r|=i.subtreeFlags,r|=i.flags,i.return=e,i=i.sibling;return e.subtreeFlags|=r,e.childLanes=n,t}function ul(e,t,n){var r=t.pendingProps;switch(Ki(t),t.tag){case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:case 1:return ll(t),null;case 3:return n=t.stateNode,r=null,e!==null&&(r=e.memoizedState.cache),t.memoizedState.cache!==r&&(t.flags|=2048),ua(Sa),U(),n.pendingContext&&(n.context=n.pendingContext,n.pendingContext=null),(e===null||e.child===null)&&(na(t)?il(t):e===null||e.memoizedState.isDehydrated&&!(t.flags&256)||(t.flags|=1024,ia())),ll(t),null;case 26:var i=t.type,a=t.memoizedState;return e===null?(il(t),a===null?(ll(t),al(t,i,null,r,n)):(ll(t),ol(t,a))):a?a===e.memoizedState?(ll(t),t.flags&=-16777217):(il(t),ll(t),ol(t,a)):(e=e.memoizedProps,e!==r&&il(t),ll(t),al(t,i,e,r,n)),null;case 27:if(Se(t),n=ve.current,i=t.type,e!==null&&t.stateNode!=null)e.memoizedProps!==r&&il(t);else{if(!r){if(t.stateNode===null)throw Error(o(166));return ll(t),t.subtreeFlags&=-33554433,null}e=ge.current,na(t)?ea(t,e):(e=gm(i,r,n),t.stateNode=e,il(t))}return ll(t),t.subtreeFlags&=-33554433,null;case 5:if(Se(t),i=t.type,e!==null&&t.stateNode!=null)e.memoizedProps!==r&&il(t);else{if(!r){if(t.stateNode===null)throw Error(o(166));return ll(t),t.subtreeFlags&=-33554433,null}if(a=ge.current,na(t))ea(t,a);else{var s=up(ve.current);switch(a){case 1:a=s.createElementNS(`http://www.w3.org/2000/svg`,i);break;case 2:a=s.createElementNS(`http://www.w3.org/1998/Math/MathML`,i);break;default:switch(i){case`svg`:a=s.createElementNS(`http://www.w3.org/2000/svg`,i);break;case`math`:a=s.createElementNS(`http://www.w3.org/1998/Math/MathML`,i);break;case`script`:a=s.createElement(`div`),a.innerHTML=`<script><\/script>`,a=a.removeChild(a.firstChild);break;case`select`:a=typeof r.is==`string`?s.createElement(`select`,{is:r.is}):s.createElement(`select`),r.multiple?a.multiple=!0:r.size&&(a.size=r.size);break;default:a=typeof r.is==`string`?s.createElement(i,{is:r.is}):s.createElement(i)}}a[ht]=t,a[gt]=r;e:for(s=t.child;s!==null;){if(s.tag===5||s.tag===6)a.appendChild(s.stateNode);else if(s.tag!==4&&s.tag!==27&&s.child!==null){s.child.return=s,s=s.child;continue}if(s===t)break;for(;s.sibling===null;){if(s.return===null||s.return===t)break e;s=s.return}s.sibling.return=s.return,s=s.sibling}switch(t.stateNode=a,rp(a,i,r),i){case`button`:case`input`:case`select`:case`textarea`:r=!!r.autoFocus;break;case`img`:r=!0;break;default:r=!1}r&&il(t)}}return ll(t),t.subtreeFlags&=-33554433,al(t,t.type,e===null?null:e.memoizedProps,t.pendingProps,n),null;case 6:if(e&&t.stateNode!=null)e.memoizedProps!==r&&il(t);else{if(typeof r!=`string`&&t.stateNode===null)throw Error(o(166));if(e=ve.current,na(t)){if(e=t.stateNode,n=t.memoizedProps,r=null,i=qi,i!==null)switch(i.tag){case 27:case 5:r=i.memoizedProps}e[ht]=t,e=!!(e.nodeValue===n||r!==null&&!0===r.suppressHydrationWarning||ep(e.nodeValue,n)),e||$i(t,!0)}else e=up(e).createTextNode(r),e[ht]=t,t.stateNode=e}return ll(t),null;case 31:if(n=t.memoizedState,e===null||e.memoizedState!==null){if(r=na(t),n!==null){if(e===null){if(!r)throw Error(o(318));if(e=t.memoizedState,e=e===null?null:e.dehydrated,!e)throw Error(o(557));e[ht]=t}else ra(),!(t.flags&128)&&(t.memoizedState=null),t.flags|=4;ll(t),e=!1}else n=ia(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=n),e=!0;if(!e)return t.flags&256?(To(t),t):(To(t),null);if(t.flags&128)throw Error(o(558))}return ll(t),null;case 13:if(r=t.memoizedState,e===null||e.memoizedState!==null&&e.memoizedState.dehydrated!==null){if(i=na(t),r!==null&&r.dehydrated!==null){if(e===null){if(!i)throw Error(o(318));if(i=t.memoizedState,i=i===null?null:i.dehydrated,!i)throw Error(o(317));i[ht]=t}else ra(),!(t.flags&128)&&(t.memoizedState=null),t.flags|=4;ll(t),i=!1}else i=ia(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=i),i=!0;if(!i)return t.flags&256?(To(t),t):(To(t),null)}return To(t),t.flags&128?(t.lanes=n,t):(n=r!==null,e=e!==null&&e.memoizedState!==null,n&&(r=t.child,i=null,r.alternate!==null&&r.alternate.memoizedState!==null&&r.alternate.memoizedState.cachePool!==null&&(i=r.alternate.memoizedState.cachePool.pool),a=null,r.memoizedState!==null&&r.memoizedState.cachePool!==null&&(a=r.memoizedState.cachePool.pool),a!==i&&(r.flags|=2048)),n!==e&&n&&(t.child.flags|=8192),sl(t,t.updateQueue),ll(t),null);case 4:return U(),e===null&&Wf(t.stateNode.containerInfo),t.flags|=67108864,ll(t),null;case 10:return ua(t.type),ll(t),null;case 19:if(Oo(t),r=t.memoizedState,r===null)return ll(t),null;if(i=!!(t.flags&128),a=r.rendering,a===null){if(i)cl(r,!1);else{if(rd!==0||e!==null&&e.flags&128)for(e=t.child;e!==null;){if(a=ko(e),a!==null){for(t.flags|=128,cl(r,!1),e=a.updateQueue,t.updateQueue=e,sl(t,e),t.subtreeFlags=0,e=n,n=t.child;n!==null;)Ei(n,e),n=n.sibling;return Do(t,Eo.current&1|2),Yi&&Ui(t,r.treeForkCount),t.child}e=e.sibling}r.tail!==null&&Pe()>md&&(t.flags|=128,i=!0,cl(r,!1),t.lanes=4194304)}}else{if(!i){if(e=ko(a),e!==null){if(t.flags|=128,i=!0,e=e.updateQueue,t.updateQueue=e,sl(t,e),cl(r,!0),r.tail===null&&r.tailMode!==`collapsed`&&r.tailMode!==`visible`&&!a.alternate&&!Yi)return ll(t),null}else 2*Pe()-r.renderingStartTime>md&&n!==536870912&&(t.flags|=128,i=!0,cl(r,!1),t.lanes=4194304)}r.isBackwards?(a.sibling=t.child,t.child=a):(e=r.last,e===null?t.child=a:e.sibling=a,r.last=a)}if(r.tail!==null){e=r.tail;e:{for(n=e;n!==null;){if(n.alternate!==null){n=!1;break e}n=n.sibling}n=!0}return r.rendering=e,r.tail=e.sibling,r.renderingStartTime=Pe(),e.sibling=null,a=Eo.current,a=i?a&1|2:a&1,r.tailMode===`visible`||r.tailMode===`collapsed`||!n||Yi?Do(t,a):(n=a,he(bo,t),he(Eo,n),Q===null&&(Q=t)),Yi&&Ui(t,r.treeForkCount),e}return ll(t),null;case 22:case 23:return To(t),yo(),r=t.memoizedState!==null,e===null?r&&(t.flags|=8192):e.memoizedState!==null!==r&&(t.flags|=8192),r?n&536870912&&!(t.flags&128)&&(ll(t),t.subtreeFlags&6&&(t.flags|=8192)):ll(t),n=t.updateQueue,n!==null&&sl(t,n.retryQueue),n=null,e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(n=e.memoizedState.cachePool.pool),r=null,t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(r=t.memoizedState.cachePool.pool),r!==n&&(t.flags|=2048),e!==null&&me(Ia),null;case 24:return n=null,e!==null&&(n=e.memoizedState.cache),t.memoizedState.cache!==n&&(t.flags|=2048),ua(Sa),ll(t),null;case 25:return null;case 30:return t.flags|=33554432,ll(t),null}throw Error(o(156,t.tag))}function dl(e,t){switch(Ki(t),t.tag){case 1:return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 3:return ua(Sa),U(),e=t.flags,e&65536&&!(e&128)?(t.flags=e&-65537|128,t):null;case 26:case 27:case 5:return Se(t),null;case 31:if(t.memoizedState!==null){if(To(t),t.alternate===null)throw Error(o(340));ra()}return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 13:if(To(t),e=t.memoizedState,e!==null&&e.dehydrated!==null){if(t.alternate===null)throw Error(o(340));ra()}return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 19:return Oo(t),e=t.flags,e&65536?(t.flags=e&-65537|128,e=t.memoizedState,e!==null&&(e.rendering=null,e.tail=null),t.flags|=4,t):null;case 4:return U(),null;case 10:return ua(t.type),null;case 22:case 23:return To(t),yo(),e!==null&&me(Ia),e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 24:return ua(Sa),null;default:return null}}function fl(e,t){switch(Ki(t),t.tag){case 3:ua(Sa),U();break;case 26:case 27:case 5:Se(t);break;case 4:U();break;case 31:t.memoizedState!==null&&To(t);break;case 13:To(t);break;case 19:Oo(t);break;case 10:ua(t.type);break;case 22:case 23:To(t),yo(),e!==null&&me(Ia);break;case 24:ua(Sa)}}function pl(e,t){try{var n=t.updateQueue,r=n===null?null:n.lastEffect;if(r!==null){var i=r.next;n=i;do{if((n.tag&e)===e){r=void 0;var a=n.create,o=n.inst;r=a(),o.destroy=r}n=n.next}while(n!==i)}}catch(e){ff(t,t.return,e)}}function ml(e,t,n){try{var r=t.updateQueue,i=r===null?null:r.lastEffect;if(i!==null){var a=i.next;r=a;do{if((r.tag&e)===e){var o=r.inst,s=o.destroy;if(s!==void 0){o.destroy=void 0,i=t;var c=n,l=s;try{l()}catch(e){ff(i,c,e)}}}r=r.next}while(r!==a)}}catch(e){ff(t,t.return,e)}}function hl(e){var t=e.updateQueue;if(t!==null){var n=e.stateNode;try{mo(t,n)}catch(t){ff(e,e.return,t)}}}function gl(e,t,n){n.props=pc(e.type,e.memoizedProps),n.state=e.memoizedState;try{n.componentWillUnmount()}catch(n){ff(e,t,n)}}function _l(e,t){try{var n=e.ref;if(n!==null){switch(e.tag){case 26:case 27:case 5:var r=e.stateNode;break;case 30:var i=e.stateNode,a=ci(e.memoizedProps,i);(i.ref===null||i.ref.name!==a)&&(i.ref=Fp(a)),r=i.ref;break;case 7:if(e.stateNode===null){var o=new Ip(e);h(e.child,!1,$p,o,void 0,void 0),e.stateNode=o}r=e.stateNode;break;default:r=e.stateNode}typeof n==`function`?e.refCleanup=n(r):n.current=r}}catch(n){ff(e,t,n)}}function vl(e,t){var n=e.ref,r=e.refCleanup;if(n!==null){if(typeof r==`function`)try{r()}catch(n){ff(e,t,n)}finally{e.refCleanup=null,e=e.alternate,e!=null&&(e.refCleanup=null)}else if(typeof n==`function`)try{n(null)}catch(n){ff(e,t,n)}else n.current=null}}function yl(e,t){if((e.tag===5||e.tag===27||e.tag===6)&&e.alternate===null&&t!==null)for(var n=0;n<t.length;n++)tm(e.stateNode,t[n])}function bl(e){for(var t=e.return;t!==null&&(Cl(t)&&tm(e.stateNode,t.stateNode),!Sl(t));)t=t.return}function xl(e){for(var t=e.return;t!==null&&(Cl(t)&&nm(e.stateNode,t.stateNode),!Sl(t));)t=t.return}function Sl(e){return e.tag===5||e.tag===3||e.tag===27}function Cl(e){return e&&e.tag===7&&e.stateNode!==null}function wl(e){var t=e.type,n=e.memoizedProps,r=e.stateNode;try{switch(t){case`button`:case`input`:case`select`:case`textarea`:n.autoFocus&&r.focus();break;case`img`:n.src?r.src=n.src:n.srcSet&&(r.srcset=n.srcSet)}}catch(t){ff(e,e.return,t)}}function Tl(e,t,n){try{var r=e.stateNode;ap(r,e.type,n,t),r[gt]=t}catch(t){ff(e,e.return,t)}}function El(e){return e.tag===5||e.tag===3||e.tag===26||e.tag===27&&Cp(e.type)||e.tag===4}function Dl(e){e:for(;;){for(;e.sibling===null;){if(e.return===null||El(e.return))return null;e=e.return}for(e.sibling.return=e.return,e=e.sibling;e.tag!==5&&e.tag!==6&&e.tag!==18;){if(e.tag===27&&Cp(e.type)||e.flags&2||e.child===null||e.tag===4)continue e;e.child.return=e,e=e.child}if(!(e.flags&2))return e.stateNode}}function Ol(e,t,n,r){var i=e.tag;if(i===5||i===6)i=e.stateNode,t?(n.nodeType===9?n.body:n.nodeName===`HTML`?n.ownerDocument.body:n).insertBefore(i,t):(t=n.nodeType===9?n.body:n.nodeName===`HTML`?n.ownerDocument.body:n,t.appendChild(i),n=n._reactRootContainer,n!=null||t.onclick!==null||(t.onclick=fn)),yl(e,r),zt=!0;else if(i!==4&&(i===27&&(yl(e,r),r=null,Cp(e.type)&&(n=e.stateNode,t=null)),e=e.child,e!==null))for(Ol(e,t,n,r),e=e.sibling;e!==null;)Ol(e,t,n,r),e=e.sibling}function kl(e,t,n,r){var i=e.tag;if(i===5||i===6)i=e.stateNode,t?n.insertBefore(i,t):n.appendChild(i),yl(e,r),zt=!0;else if(i!==4&&(i===27&&(yl(e,r),r=null,Cp(e.type)&&(n=e.stateNode)),e=e.child,e!==null))for(kl(e,t,n,r),e=e.sibling;e!==null;)kl(e,t,n,r),e=e.sibling}function Al(e){var t=e.stateNode,n=e.memoizedProps;try{for(var r=e.type,i=t.attributes;i.length;)t.removeAttributeNode(i[0]);rp(t,r,n),t[ht]=e,t[gt]=n}catch(t){ff(e,e.return,t)}}var jl=!1,Ml=null;function Nl(e){(e.tag===30||e.subtreeFlags&33554432)&&(jl=!0)}var Pl=null;function Fl(){var e=Pl;return Pl=null,e}var Il=0;function Ll(e,t,n,r,i){return Il=0,Rl(e.child,t,n,r,i)}function Rl(e,t,n,r,i){for(var a=!1;e!==null;){if(e.tag===5){var o=e.stateNode;if(r!==null){var s=kp(o);r.push(s),s.view&&(a=!0)}else a||kp(o).view&&(a=!0);jl=!0,Ep(o,Il===0?t:t+`_`+Il,n),Il++}else e.tag===22&&e.memoizedState!==null||e.tag===30&&i||Rl(e.child,t,n,r,i)&&(a=!0);e=e.sibling}return a}function zl(e,t){for(;e!==null;)e.tag===5?Dp(e.stateNode,e.memoizedProps):e.tag===22&&e.memoizedState!==null||e.tag===30&&t||zl(e.child,t),e=e.sibling}function Bl(e){if(e.subtreeFlags&18874368)for(e=e.child;e!==null;){if((e.tag!==22||e.memoizedState===null)&&(Bl(e),e.tag===30&&e.flags&18874368&&e.stateNode.paired)){var t=e.memoizedProps;if(t.name==null||t.name===`auto`)throw Error(o(544));var n=t.name;t=ui(t.default,t.share),t!==`none`&&(Ll(e,n,t,null,!1)||zl(e.child,!1))}e=e.sibling}}function Vl(e,t){if(e.tag===30){var n=e.stateNode,r=e.memoizedProps,i=ci(r,n),a=ui(r.default,n.paired?r.share:r.enter);a===`none`?Bl(e):Ll(e,i,a,null,!1)?(Bl(e),n.paired||t||jd(e,r.onEnter)):zl(e.child,!1)}else if(e.subtreeFlags&33554432)for(e=e.child;e!==null;)Vl(e,t),e=e.sibling;else Bl(e)}function Hl(e){if(Ml!==null&&Ml.size!==0){var t=Ml;if(e.subtreeFlags&18874368)for(e=e.child;e!==null;){if(e.tag!==22||e.memoizedState===null){if(e.tag===30&&e.flags&18874368){var n=e.memoizedProps,r=n.name;if(r!=null&&r!==`auto`){var i=t.get(r);if(i!==void 0){var a=ui(n.default,n.share);if(a!==`none`&&(Ll(e,r,a,null,!1)?(a=e.stateNode,i.paired=a,a.paired=i,jd(e,n.onShare)):zl(e.child,!1)),t.delete(r),t.size===0)break}}}Hl(e)}e=e.sibling}}}function Ul(e){if(e.tag===30){var t=e.memoizedProps,n=ci(t,e.stateNode),r=Ml===null?void 0:Ml.get(n),i=ui(t.default,r===void 0?t.exit:t.share);i!==`none`&&(Ll(e,n,i,null,!1)?r===void 0?jd(e,t.onExit):(i=e.stateNode,r.paired=i,i.paired=r,Ml.delete(n),jd(e,t.onShare)):zl(e.child,!1)),Ml!==null&&Hl(e)}else if(e.subtreeFlags&33554432)for(e=e.child;e!==null;)Ul(e),e=e.sibling;else Ml!==null&&Hl(e)}function Wl(e){for(e=e.child;e!==null;){if(e.tag===30){var t=e.memoizedProps,n=ci(t,e.stateNode);t=ui(t.default,t.update),e.flags&=-5,t!==`none`&&Ll(e,n,t,e.memoizedState=[],!1)}else e.subtreeFlags&33554432&&Wl(e);e=e.sibling}}function Gl(e){if(e.subtreeFlags&18874368)for(e=e.child;e!==null;){if(e.tag!==22||e.memoizedState===null){if(e.tag===30&&e.flags&18874368){var t=e.stateNode;t.paired!==null&&(t.paired=null,zl(e.child,!1))}Gl(e)}e=e.sibling}}function Kl(e){if(e.tag===30)e.stateNode.paired=null,zl(e.child,!1),Gl(e);else if(e.subtreeFlags&33554432)for(e=e.child;e!==null;)Kl(e),e=e.sibling;else Gl(e)}function ql(e){for(e=e.child;e!==null;)e.tag===30?zl(e.child,!1):e.subtreeFlags&33554432&&ql(e),e=e.sibling}function Jl(e,t,n,r,i,a,o){for(var s=!1;t!==null;){if(t.tag===5){var c=t.stateNode;if(a!==null&&Il<a.length){var l=a[Il],u=kp(c);(l.view||u.view)&&(s=!0);var d;if(d=!(e.flags&4)){if(u.clip)d=!0;else{d=l.rect;var f=u.rect;d=d.y!==f.y||d.x!==f.x||d.height!==f.height||d.width!==f.width}}d&&(e.flags|=4),u.abs?u=!l.abs:(l=l.rect,u=u.rect,u=l.height!==u.height||l.width!==u.width),u&&(e.flags|=32)}else e.flags|=32;e.flags&4&&Ep(c,Il===0?n:n+`_`+Il,i),s&&e.flags&4||(Pl===null&&(Pl=[]),Pl.push(c,Il===0?r:r+`_`+Il,t.memoizedProps)),Il++}else(t.tag!==22||t.memoizedState===null)&&(t.tag===30&&o?e.flags|=t.flags&32:Jl(e,t.child,n,r,i,a,o)&&(s=!0));t=t.sibling}return s}function Yl(e,t){for(e=e.child;e!==null;){if(e.tag===30){var n=e.memoizedProps,r=e.stateNode,i=ci(n,r),a=ui(n.default,n.update);if(t){r=r.clones;var o=r===null?null:r.map(Ap)}else o=e.memoizedState,e.memoizedState=null;r=e;var s=e.child;Il=0,i=Jl(r,s,i,i,a,o,!1),e.flags&4&&i&&(t||jd(e,n.onUpdate))}else e.subtreeFlags&33554432&&Yl(e,t);e=e.sibling}}var Xl=!1,Zl=!1,Ql=!1,$l=!1,eu=typeof WeakSet==`function`?WeakSet:Set,tu=null,nu=!1,ru=!1,iu=!1,au=!1;function ou(e,t,n){if(e=e.containerInfo,cp=_h,e=Rr(e),zr(e)){if(`selectionStart`in e)var r={start:e.selectionStart,end:e.selectionEnd};else e:{r=(r=e.ownerDocument)&&r.defaultView||window;var i=r.getSelection&&r.getSelection();if(i&&i.rangeCount!==0){r=i.anchorNode;var a=i.anchorOffset,o=i.focusNode;i=i.focusOffset;try{r.nodeType,o.nodeType}catch{r=null;break e}var s=0,c=-1,l=-1,u=0,d=0,f=e,p=null;t:for(;;){for(var m;f!==r||a!==0&&f.nodeType!==3||(c=s+a),f!==o||i!==0&&f.nodeType!==3||(l=s+i),f.nodeType===3&&(s+=f.nodeValue.length),(m=f.firstChild)!==null;)p=f,f=m;for(;;){if(f===e)break t;if(p===r&&++u===a&&(c=s),p===o&&++d===i&&(l=s),(m=f.nextSibling)!==null)break;f=p,p=f.parentNode}f=m}r=c===-1||l===-1?null:{start:c,end:l}}else r=null}r||={start:0,end:0}}else r=null;for(lp={focusedElem:e,selectionRange:r},_h=!1,n=(n&335544064)===n,tu=t,t=n?9270:1024;tu!==null;){if(e=tu,n&&(r=e.deletions,r!==null))for(a=0;a<r.length;a++)n&&Ul(r[a]);if(e.alternate===null&&e.flags&2)n&&Nl(e),su(n);else{if(e.tag===22){if(r=e.alternate,e.memoizedState!==null){r!==null&&r.memoizedState===null&&n&&Ul(r),su(n);continue}if(r!==null&&r.memoizedState!==null){n&&Nl(e),su(n);continue}}r=e.child,(e.subtreeFlags&t)!==0&&r!==null?(r.return=e,tu=r):(n&&Wl(e),su(n))}}Ml=null}function su(e){for(;tu!==null;){var t=tu,n=e,r=t.alternate,i=t.flags;switch(t.tag){case 0:case 11:case 15:break;case 1:if(i&1024&&r!==null){n=void 0,i=r.memoizedProps,r=r.memoizedState;var a=t.stateNode;try{var s=pc(t.type,i);n=a.getSnapshotBeforeUpdate(s,r),a.__reactInternalSnapshotBeforeUpdate=n}catch(e){ff(t,t.return,e)}}break;case 3:if(i&1024){if(r=t.stateNode.containerInfo,n=r.nodeType,n===9)rm(r);else if(n===1)switch(r.nodeName){case`HEAD`:case`HTML`:case`BODY`:rm(r);break;default:r.textContent=``}}break;case 5:case 26:case 27:case 6:case 4:case 17:break;case 30:n&&r!==null&&(n=ci(r.memoizedProps,r.stateNode),i=t.memoizedProps,i=ui(i.default,i.update),i!==`none`&&Ll(r,n,i,r.memoizedState=[],!0));break;default:if(i&1024)throw Error(o(163))}if(r=t.sibling,r!==null){r.return=t.return,tu=r;break}tu=t.return}}function cu(e,t,n){var r=n.flags;switch(n.tag){case 0:case 11:case 15:Ou(e,n),r&4&&pl(5,n);break;case 1:if(Ou(e,n),r&4){if(e=n.stateNode,t===null)try{e.componentDidMount()}catch(e){ff(n,n.return,e)}else{var i=pc(n.type,t.memoizedProps);t=t.memoizedState;try{e.componentDidUpdate(i,t,e.__reactInternalSnapshotBeforeUpdate)}catch(e){ff(n,n.return,e)}}}r&64&&hl(n),r&512&&_l(n,n.return);break;case 3:if(Ou(e,n),r&64&&(e=n.updateQueue,e!==null)){if(t=null,n.child!==null)switch(n.child.tag){case 27:case 5:case 1:t=n.child.stateNode}try{mo(e,t)}catch(e){ff(n,n.return,e)}}break;case 27:t===null&&r&4&&Al(n);case 26:case 5:Ou(e,n),t===null&&r&4&&wl(n),r&512&&_l(n,n.return);break;case 12:Ou(e,n);break;case 31:Ou(e,n),r&4&&_u(e,n);break;case 13:Ou(e,n),r&4&&vu(e,n),r&64&&(e=n.memoizedState,e!==null&&(e=e.dehydrated,e!==null&&(n=gf.bind(null,n),lm(e,n))));break;case 22:if(r=n.memoizedState!==null||Xl,!r){var a=t!==null&&t.memoizedState!==null||Zl;t=Xl,i=Zl,Xl=r,(Zl=a)&&!i?(r=2,n.subtreeFlags&8772&&(r|=1),Au(e,n,r)):Ou(e,n),Xl=t,Zl=i}break;case 30:Ou(e,n),r&512&&_l(n,n.return);break;case 7:r&512&&_l(n,n.return);default:Ou(e,n)}}function lu(e,t){for(e=e.child;e!==null;)uu(e,t),e=e.sibling}function uu(e,t){switch(e.tag){case 5:case 26:try{var n=e.stateNode;if(t){var r=n.style;typeof r.setProperty==`function`?r.setProperty(`display`,`none`,`important`):r.display=`none`}else{var i=e.stateNode,a=e.memoizedProps.style,o=a!=null&&a.hasOwnProperty(`display`)?a.display:null;i.style.display=o==null||typeof o==`boolean`?``:(``+o).trim()}}catch(t){ff(e,e.return,t)}du(e,t);break;case 6:try{e.stateNode.nodeValue=t?``:e.memoizedProps,zt=!0}catch(t){ff(e,e.return,t)}break;case 18:try{var s=e.stateNode;t?Tp(s,!0):Tp(e.stateNode,!1)}catch(t){ff(e,e.return,t)}break;case 22:case 23:e.memoizedState===null&&lu(e,t);break;default:lu(e,t)}}function du(e,t){if(e.subtreeFlags&67108864)for(e=e.child;e!==null;){e:{var n=e,r=t;switch(n.tag){case 4:uu(n,r);break e;case 22:n.memoizedState===null&&du(n,r);break e;default:du(n,r)}}e=e.sibling}}function fu(e){var t=e.alternate;t!==null&&(e.alternate=null,fu(t)),e.child=null,e.deletions=null,e.sibling=null,e.tag===5&&(t=e.stateNode,t!==null&&wt(t)),e.stateNode=null,e.return=null,e.dependencies=null,e.memoizedProps=null,e.memoizedState=null,e.pendingProps=null,e.stateNode=null,e.updateQueue=null}var pu=null,mu=!1;function hu(e,t,n){for(n=n.child;n!==null;)gu(e,t,n),n=n.sibling}function gu(e,t,n){if(Ue&&typeof Ue.onCommitFiberUnmount==`function`)try{Ue.onCommitFiberUnmount(He,n)}catch{}switch(n.tag){case 26:Zl||vl(n,t),hu(e,t,n),n.memoizedState?n.memoizedState.count--:n.stateNode&&!Zl&&(n=n.stateNode,n.parentNode.removeChild(n));break;case 27:Zl||vl(n,t),xl(n);var r=pu,i=mu;Cp(n.type)&&(pu=n.stateNode,mu=!1),hu(e,t,n),_m(n.stateNode,n.type,n.memoizedProps),pu=r,mu=i;break;case 5:Zl||vl(n,t),xl(n);case 6:if(n.tag===6&&xl(n),r=pu,i=mu,pu=null,hu(e,t,n),pu=r,mu=i,pu!==null){if(mu)try{(pu.nodeType===9?pu.body:pu.nodeName===`HTML`?pu.ownerDocument.body:pu).removeChild(n.stateNode),zt=!0}catch(e){ff(n,t,e)}else try{pu.removeChild(n.stateNode),zt=!0}catch(e){ff(n,t,e)}}break;case 18:pu!==null&&(mu?(e=pu,wp(e.nodeType===9?e.body:e.nodeName===`HTML`?e.ownerDocument.body:e,n.stateNode),Uh(e)):wp(pu,n.stateNode));break;case 4:r=pu,i=mu,pu=n.stateNode.containerInfo,mu=!0,hu(e,t,n),pu=r,mu=i;break;case 0:case 11:case 14:case 15:ml(2,n,t),Zl||ml(4,n,t),hu(e,t,n);break;case 1:Zl||(vl(n,t),r=n.stateNode,typeof r.componentWillUnmount==`function`&&gl(n,t,r)),hu(e,t,n);break;case 21:hu(e,t,n);break;case 22:Zl=(r=Zl)||n.memoizedState!==null,hu(e,t,n),Zl=r;break;case 30:vl(n,t),hu(e,t,n);break;case 7:Zl||vl(n,t),hu(e,t,n);break;default:hu(e,t,n)}}function _u(e,t){if(t.memoizedState===null&&(e=t.alternate,e!==null&&(e=e.memoizedState,e!==null))){e=e.dehydrated;try{Uh(e)}catch(e){ff(t,t.return,e)}}}function vu(e,t){if(t.memoizedState===null&&(e=t.alternate,e!==null&&(e=e.memoizedState,e!==null&&(e=e.dehydrated,e!==null))))try{Uh(e)}catch(e){ff(t,t.return,e)}}function yu(e){switch(e.tag){case 31:case 13:case 19:var t=e.stateNode;return t===null&&(t=e.stateNode=new eu),t;case 22:return e=e.stateNode,t=e._retryCache,t===null&&(t=e._retryCache=new eu),t;default:throw Error(o(435,e.tag))}}function bu(e,t){var n=yu(e);t.forEach(function(t){if(!n.has(t)){n.add(t);var r=_f.bind(null,e,t);t.then(r,r)}})}function xu(e,t,n){var r=t.deletions;if(r!==null)for(var i=0;i<r.length;i++){var a=r[i],s=e,c=t,l=c;e:for(;l!==null;){switch(l.tag){case 27:if(Cp(l.type)){pu=l.stateNode,mu=!1;break e}break;case 5:pu=l.stateNode,mu=!1;break e;case 3:case 4:pu=l.stateNode.containerInfo,mu=!0;break e}l=l.return}if(pu===null)throw Error(o(160));gu(s,c,a),pu=null,mu=!1,s=a.alternate,s!==null&&(s.return=null),a.return=null}if(t.subtreeFlags&13886)for(t=t.child;t!==null;)Cu(t,e,n),t=t.sibling}var Su=null;function Cu(e,t,n){var r=e.alternate,i=e.flags;switch(e.tag){case 0:case 11:case 14:case 15:if(i&4&&(r=e.updateQueue,r=r===null?null:r.events,r!==null))for(var a=0;a<r.length;a++){var s=r[a];s.ref.impl=s.nextImpl}xu(t,e,n),wu(e),i&4&&(ml(3,e,e.return),pl(3,e),ml(5,e,e.return));break;case 1:xu(t,e,n),wu(e),i&512&&(Zl||r===null||vl(r,r.return)),i&64&&Xl&&(e=e.updateQueue,e!==null&&(t=e.callbacks,t!==null&&(n=e.shared.hiddenCallbacks,e.shared.hiddenCallbacks=n===null?t:n.concat(t))));break;case 26:if(a=Su,xu(t,e,n),wu(e),i&512&&(Zl||r===null||vl(r,r.return)),i&4){if(i=r===null?null:r.memoizedState,n=e.memoizedState,r===null){if(n===null){if(e.stateNode===null){if(Xl)e.stateNode=pp(e.type,e.memoizedProps,t.containerInfo,e);else{e:{t=e.type,n=e.memoizedProps,i=a.ownerDocument||a;t:switch(t){case`title`:r=i.getElementsByTagName(`title`)[0],(!r||r[St]||r[ht]||r.namespaceURI===`http://www.w3.org/2000/svg`||r.hasAttribute(`itemprop`))&&(r=i.createElement(t),i.head.insertBefore(r,i.querySelector(`head > title`))),rp(r,t,n),r[ht]=e,kt(r),t=r;break e;case`link`:if(a=Km(`link`,`href`,i).get(t+(n.href||``))){for(s=0;s<a.length;s++)if(r=a[s],r.getAttribute(`href`)===(n.href==null||n.href===``?null:n.href)&&r.getAttribute(`rel`)===(n.rel==null?null:n.rel)&&r.getAttribute(`title`)===(n.title==null?null:n.title)&&r.getAttribute(`crossorigin`)===(n.crossOrigin==null?null:n.crossOrigin)){a.splice(s,1);break t}}r=i.createElement(t),rp(r,t,n),i.head.appendChild(r);break;case`meta`:if(a=Km(`meta`,`content`,i).get(t+(n.content||``))){for(s=0;s<a.length;s++)if(r=a[s],r.getAttribute(`content`)===(n.content==null?null:``+n.content)&&r.getAttribute(`name`)===(n.name==null?null:n.name)&&r.getAttribute(`property`)===(n.property==null?null:n.property)&&r.getAttribute(`http-equiv`)===(n.httpEquiv==null?null:n.httpEquiv)&&r.getAttribute(`charset`)===(n.charSet==null?null:n.charSet)){a.splice(s,1);break t}}r=i.createElement(t),rp(r,t,n),i.head.appendChild(r);break;default:throw Error(o(468,t))}r[ht]=e,kt(r),t=r}e.stateNode=t}}else Xl||qm(a,e.type,e.stateNode)}else e.stateNode=Vm(a,n,e.memoizedProps)}else i===n?n===null&&e.stateNode!==null&&Tl(e,e.memoizedProps,r.memoizedProps):(i===null?(t=r.stateNode,t===null||Zl||t.parentNode.removeChild(t)):i.count--,n===null?Xl||qm(a,e.type,e.stateNode):Vm(a,n,e.memoizedProps))}break;case 27:xu(t,e,n),wu(e),i&512&&(Zl||r===null||vl(r,r.return)),r!==null&&i&4&&Tl(e,e.memoizedProps,r.memoizedProps);break;case 5:if(a=Ql,Ql=!1,xu(t,e,n),Ql=a,wu(e),i&512&&(Zl||r===null||vl(r,r.return)),e.flags&32){t=e.stateNode;try{rn(t,``),zt=!0}catch(t){ff(e,e.return,t)}}i&4&&e.stateNode!=null&&(t=e.memoizedProps,Tl(e,t,r===null?t:r.memoizedProps)),i&1024&&($l=!0);break;case 6:if(xu(t,e,n),wu(e),i&4){if(e.stateNode===null)throw Error(o(162));t=e.memoizedProps,n=e.stateNode;try{n.nodeValue=t,zt=!0}catch(t){ff(e,e.return,t)}}break;case 3:if(zt=!1,Gm=null,a=Su,Su=xm(t.containerInfo),xu(t,e,n),Su=a,wu(e),i&4&&r!==null&&r.memoizedState.isDehydrated)try{Uh(t.containerInfo)}catch(t){ff(e,e.return,t)}$l&&($l=!1,Tu(e)),zt=!1;break;case 4:i=Ql,Ql=Xl,r=Bt(),a=Su,Su=xm(e.stateNode.containerInfo),xu(t,e,n),wu(e),Su=a,zt&&ru&&(iu=!0),zt=r,Ql=i;break;case 12:xu(t,e,n),wu(e);break;case 31:xu(t,e,n),wu(e),i&4&&(t=e.updateQueue,t!==null&&(e.updateQueue=null,bu(e,t)));break;case 13:xu(t,e,n),wu(e),e.child.flags&8192&&e.memoizedState!==null!=(r!==null&&r.memoizedState!==null)&&(fd=Pe()),i&4&&(t=e.updateQueue,t!==null&&(e.updateQueue=null,bu(e,t)));break;case 22:a=e.memoizedState!==null,s=r!==null&&r.memoizedState!==null;var c=Xl,l=Zl,u=Ql;Xl=c||a,Ql=u||a,Zl=l||s,xu(t,e,n),Zl=l,Ql=u,Xl=c,wu(e),i&8192&&(t=e.stateNode,t._visibility=a?t._visibility&-2:t._visibility|1,!a||r===null||s||Xl||Zl||(t=s||Zl,n=Xl,r=Zl,Xl=a||Xl,Zl=t,ku(e,2),Xl=n,Zl=r),!a&&Ql||lu(e,a)),i&4&&(t=e.updateQueue,t!==null&&(n=t.retryQueue,n!==null&&(t.retryQueue=null,bu(e,n))));break;case 19:xu(t,e,n),wu(e),i&4&&(t=e.updateQueue,t!==null&&(e.updateQueue=null,bu(e,t)));break;case 30:i&512&&(Zl||r===null||vl(r,r.return)),i=Bt(),a=ru,s=(n&335544064)===n,c=e.memoizedProps,ru=s&&ui(c.default,c.update)!==`none`,xu(t,e,n),wu(e),s&&r!==null&&zt&&(e.flags|=4),ru=a,zt=i;break;case 21:break;case 7:i&512&&(Zl||r===null||vl(r,r.return)),r&&r.stateNode!==null&&(r.stateNode._fragmentFiber=e);default:xu(t,e,n),wu(e)}}function wu(e){var t=e.flags;if(t&2){try{for(var n,r=e.return;r!==null;){if(El(r)){n=r;break}r=r.return}r=null;for(var i=e.return;i!==null;){if(Cl(i)){var a=i.stateNode;r===null?r=[a]:r.push(a)}if(Sl(i))break;i=i.return}var s=r;if(n==null)throw Error(o(160));switch(n.tag){case 27:var c=n.stateNode;kl(e,Dl(e),c,s);break;case 5:var l=n.stateNode;n.flags&32&&(rn(l,``),n.flags&=-33),kl(e,Dl(e),l,s);break;case 3:case 4:var u=n.stateNode.containerInfo;Ol(e,Dl(e),u,s);break;default:throw Error(o(161))}}catch(t){ff(e,e.return,t)}e.flags&=-3}t&4096&&(e.flags&=-4097)}function Tu(e){if(e.subtreeFlags&1024)for(e=e.child;e!==null;){var t=e;Tu(t),t.tag===5&&t.flags&1024&&(t=t.stateNode,_h=!0,t.reset(),_h=!1),e=e.sibling}}function Eu(e,t){if(t.subtreeFlags&9270)for(t=t.child;t!==null;)Du(t,e),t=t.sibling;else Yl(t,!1)}function Du(e,t){var n=e.alternate;if(n===null)Vl(e,!1);else switch(e.tag){case 3:if(au=nu=!1,Fl(),Eu(t,e),!nu&&!iu){if(e=Pl,e!==null)for(var r=0;r<e.length;r+=3){n=e[r];var i=e[r+1];Dp(n,e[r+2]),n=n.ownerDocument.documentElement,n!==null&&n.animate({opacity:[0,0],pointerEvents:[`none`,`none`]},{duration:0,fill:`forwards`,pseudoElement:`::view-transition-group(`+i+`)`})}e=t.containerInfo,e=e.nodeType===9?e.documentElement:e.ownerDocument.documentElement,e!==null&&e.style.viewTransitionName===``&&(e.style.viewTransitionName=`none`,e.animate({opacity:[0,0],pointerEvents:[`none`,`none`]},{duration:0,fill:`forwards`,pseudoElement:`::view-transition-group(root)`}),e.animate({width:[0,0],height:[0,0]},{duration:0,fill:`forwards`,pseudoElement:`::view-transition`})),au=!0}Pl=null;break;case 5:Eu(t,e);break;case 4:r=nu,nu=!1,Eu(t,e),nu&&(iu=!0),nu=r;break;case 22:e.memoizedState===null&&(n.memoizedState===null?Eu(t,e):Vl(e,!1));break;case 30:r=nu,i=Fl(),nu=!1,Eu(t,e),nu&&(e.flags|=4);var a=e.memoizedProps,o=e.stateNode;t=ci(a,o),o=ci(n.memoizedProps,o);var s=ui(a.default,a.update);s===`none`?t=!1:(a=n.memoizedState,n.memoizedState=null,n=e.child,Il=0,t=Jl(e,n,t,o,s,a,!0),Il!==(a===null?0:a.length)&&(e.flags|=32)),e.flags&4&&t?(jd(e,e.memoizedProps.onUpdate),Pl=i):i!==null&&(i.push.apply(i,Pl),Pl=i),nu=e.flags&32?!0:r;break;default:Eu(t,e)}}function Ou(e,t){if(t.subtreeFlags&8772)for(t=t.child;t!==null;)cu(e,t.alternate,t),t=t.sibling}function ku(e,t){for(e=e.child;e!==null;){var n=e,r=t;switch(n.tag){case 0:case 11:case 14:case 15:ml(4,n,n.return),ku(n,r);break;case 1:vl(n,n.return);var i=n.stateNode;typeof i.componentWillUnmount==`function`&&gl(n,n.return,i),ku(n,r);break;case 27:r&2&&_m(n.stateNode,n.type,n.memoizedProps);case 5:vl(n,n.return),n.tag!==5&&n.tag!==27||xl(n),ku(n,r);break;case 6:xl(n);break;case 26:vl(n,n.return),i=n.stateNode,n.memoizedState!==null||i===null||Zl||i.parentNode.removeChild(i),ku(n,r);break;case 22:n.memoizedState===null&&ku(n,r);break;case 30:vl(n,n.return),ku(n,r);break;case 7:vl(n,n.return);default:ku(n,r)}e=e.sibling}}function Au(e,t,n){for(n=t.subtreeFlags&8772?n:n&-2,t=t.child;t!==null;){var r=t.alternate,i=e,a=t,o=a.flags,s=!!(n&1);switch(a.tag){case 0:case 11:case 15:Au(i,a,n),pl(4,a);break;case 1:if(Au(i,a,n),r=a,i=r.stateNode,typeof i.componentDidMount==`function`)try{i.componentDidMount()}catch(e){ff(r,r.return,e)}if(r=a,i=r.updateQueue,i!==null){var c=r.stateNode;try{var l=i.shared.hiddenCallbacks;if(l!==null)for(i.shared.hiddenCallbacks=null,i=0;i<l.length;i++)Z(l[i],c)}catch(e){ff(r,r.return,e)}}s&&o&64&&hl(a),_l(a,a.return);break;case 27:n&2&&Al(a);case 5:a.tag!==5&&a.tag!==27||bl(a),Au(i,a,n),s&&r===null&&o&4&&wl(a),_l(a,a.return);break;case 6:bl(a);break;case 26:c=a.stateNode,a.memoizedState!==null||c===null||Xl||qm(xm(c.ownerDocument),a.type,c),Au(i,a,n),s&&r===null&&o&4&&wl(a),_l(a,a.return);break;case 12:Au(i,a,n);break;case 31:Au(i,a,n),s&&o&4&&_u(i,a);break;case 13:Au(i,a,n),s&&o&4&&vu(i,a);break;case 22:a.memoizedState===null&&Au(i,a,n),_l(a,a.return);break;case 30:Au(i,a,n),_l(a,a.return);break;case 7:_l(a,a.return);default:Au(i,a,n)}t=t.sibling}}function ju(e,t){var n=null;e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(n=e.memoizedState.cachePool.pool),e=null,t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(e=t.memoizedState.cachePool.pool),e!==n&&(e!=null&&e.refCount++,n!=null&&wa(n))}function Mu(e,t){e=null,t.alternate!==null&&(e=t.alternate.memoizedState.cache),t=t.memoizedState.cache,t!==e&&(t.refCount++,e!=null&&wa(e))}function Nu(e,t,n,r){var i=(n&335544064)===n;if(t.subtreeFlags&(i?10262:10256))for(t=t.child;t!==null;)Pu(e,t,n,r),t=t.sibling;else i&&ql(t)}function Pu(e,t,n,r){var i=(n&335544064)===n;i&&t.alternate===null&&t.return!==null&&t.return.alternate!==null&&Kl(t);var a=t.flags;switch(t.tag){case 0:case 11:case 15:Nu(e,t,n,r),a&2048&&pl(9,t);break;case 1:Nu(e,t,n,r);break;case 3:Nu(e,t,n,r),i&&au&&(e=e.containerInfo,e=e.nodeType===9?e.body:e.nodeName===`HTML`?e.ownerDocument.body:e,e.style.viewTransitionName===`root`&&(e.style.viewTransitionName=``),e=e.ownerDocument.documentElement,e!==null&&e.style.viewTransitionName===`none`&&(e.style.viewTransitionName=``)),a&2048&&(a=null,t.alternate!==null&&(a=t.alternate.memoizedState.cache),t=t.memoizedState.cache,t!==a&&(t.refCount++,a!=null&&wa(a)));break;case 12:if(a&2048){Nu(e,t,n,r),a=t.stateNode;try{var o=t.memoizedProps,s=o.id,c=o.onPostCommit;typeof c==`function`&&c(s,t.alternate===null?`mount`:`update`,a.passiveEffectDuration,-0)}catch(e){ff(t,t.return,e)}}else Nu(e,t,n,r);break;case 31:case 13:Nu(e,t,n,r);break;case 23:break;case 22:o=t.stateNode,s=t.alternate,t.memoizedState===null?(i&&s!==null&&s.memoizedState!==null&&Kl(t),o._visibility&2?Nu(e,t,n,r):(o._visibility|=2,Fu(e,t,n,r,!!(t.subtreeFlags&10256)||!1))):(i&&s!==null&&s.memoizedState===null&&Kl(s),o._visibility&2?Nu(e,t,n,r):Iu(e,t)),a&2048&&ju(s,t);break;case 24:Nu(e,t,n,r),a&2048&&Mu(t.alternate,t);break;case 30:i&&(a=t.alternate,a!==null&&(zl(a.child,!0),zl(t.child,!0))),Nu(e,t,n,r);break;default:Nu(e,t,n,r)}}function Fu(e,t,n,r,i){for(i&&=!!(t.subtreeFlags&10256)||!1,t=t.child;t!==null;){var a=e,o=t,s=n,c=r,l=o.flags;switch(o.tag){case 0:case 11:case 15:Fu(a,o,s,c,i),pl(8,o);break;case 23:break;case 22:var u=o.stateNode;o.memoizedState===null?(u._visibility|=2,Fu(a,o,s,c,i)):u._visibility&2?Fu(a,o,s,c,i):Iu(a,o),i&&l&2048&&ju(o.alternate,o);break;case 24:Fu(a,o,s,c,i),i&&l&2048&&Mu(o.alternate,o);break;default:Fu(a,o,s,c,i)}t=t.sibling}}function Iu(e,t){if(t.subtreeFlags&10256)for(t=t.child;t!==null;){var n=e,r=t,i=r.flags;switch(r.tag){case 22:Iu(n,r),i&2048&&ju(r.alternate,r);break;case 24:Iu(n,r),i&2048&&Mu(r.alternate,r);break;default:Iu(n,r)}t=t.sibling}}var Lu=8192;function Ru(e,t,n){if(e.subtreeFlags&Lu)for(e=e.child;e!==null;)zu(e,t,n),e=e.sibling}function zu(e,t,n){switch(e.tag){case 26:Ru(e,t,n),e.flags&Lu&&(e.memoizedState===null?(e=e.stateNode,(t&335544128)===t&&Qm(n,e)):$m(n,Su,e.memoizedState,e.memoizedProps));break;case 5:Ru(e,t,n),e.flags&Lu&&(e=e.stateNode,(t&335544128)===t&&Qm(n,e));break;case 3:case 4:var r=Su;Su=xm(e.stateNode.containerInfo),Ru(e,t,n),Su=r;break;case 22:e.memoizedState===null&&(r=e.alternate,r!==null&&r.memoizedState!==null?(r=Lu,Lu=16777216,Ru(e,t,n),Lu=r):Ru(e,t,n));break;case 30:if((e.flags&Lu)!==0&&(r=e.memoizedProps.name,r!=null&&r!==`auto`)){var i=e.stateNode;i.paired=null,Ml===null&&(Ml=new Map),Ml.set(r,i)}Ru(e,t,n);break;default:Ru(e,t,n)}}function Bu(e){var t=e.alternate;if(t!==null&&(e=t.child,e!==null)){t.child=null;do t=e.sibling,e.sibling=null,e=t;while(e!==null)}}function Vu(e){var t=e.deletions;if(e.flags&16){if(t!==null)for(var n=0;n<t.length;n++){var r=t[n];tu=r,Wu(r,e)}Bu(e)}if(e.subtreeFlags&10256)for(e=e.child;e!==null;)Hu(e),e=e.sibling}function Hu(e){switch(e.tag){case 0:case 11:case 15:Vu(e),e.flags&2048&&ml(9,e,e.return);break;case 3:case 12:Vu(e);break;case 22:var t=e.stateNode;e.memoizedState!==null&&t._visibility&2&&(e.return===null||e.return.tag!==13)?(t._visibility&=-3,Uu(e)):Vu(e);break;default:Vu(e)}}function Uu(e){var t=e.deletions;if(e.flags&16){if(t!==null)for(var n=0;n<t.length;n++){var r=t[n];tu=r,Wu(r,e)}Bu(e)}for(e=e.child;e!==null;){switch(t=e,t.tag){case 0:case 11:case 15:ml(8,t,t.return),Uu(t);break;case 22:n=t.stateNode,n._visibility&2&&(n._visibility&=-3,Uu(t));break;default:Uu(t)}e=e.sibling}}function Wu(e,t){for(;tu!==null;){var n=tu;switch(n.tag){case 0:case 11:case 15:ml(8,n,t);break;case 23:case 22:if(n.memoizedState!==null&&n.memoizedState.cachePool!==null){var r=n.memoizedState.cachePool.pool;r!=null&&r.refCount++}break;case 24:wa(n.memoizedState.cache)}if(r=n.child,r!==null)r.return=n,tu=r;else for(n=e;tu!==null;){r=tu;var i=r.sibling,a=r.return;if(fu(r),r===n){tu=null;break}if(i!==null){i.return=a,tu=i;break}tu=a}}}var Gu={getCacheForType:function(e){var t=ga(Sa),n=t.data.get(e);return n===void 0&&(n=e(),t.data.set(e,n)),n},cacheSignal:function(){return ga(Sa).controller.signal}},Ku=typeof WeakMap==`function`?WeakMap:Map,qu=0,Ju=null,Yu=null,Xu=0,Zu=0,Qu=null,$u=!1,ed=!1,td=!1,nd=0,rd=0,id=0,ad=0,od=0,sd=0,cd=0,ld=null,ud=null,dd=!1,fd=0,pd=0,md=1/0,hd=null,gd=null,_d=0,vd=null,yd=null,bd=0,xd=0,Sd=null,Cd=null,wd=null,Td=null,Ed=null,Dd=0,Od=null;function kd(){return qu&2&&Xu!==0?Xu&-Xu:V.T===null?ft():Nf()}function Ad(){if(sd===0){if(!(Xu&536870912)||Yi){var e=Xe;Xe<<=1,!(Xe&3932160)&&(Xe=262144),sd=e}else sd=536870912}return e=bo.current,e!==null&&(e.flags|=32),sd}function jd(e,t){if(t!=null){var n=e.stateNode,r=n.ref;r===null&&(r=n.ref=Fp(ci(e.memoizedProps,n))),Td===null&&(Td=[]),Td.push(t.bind(null,r))}}function Md(e,t,n){(e===Ju&&(Zu===2||Zu===9)||e.cancelPendingCommit!==null)&&(zd(e,0),Id(e,Xu,sd,!1)),at(e,n),qu&2&&e===Ju||(e===Ju&&(!(qu&2)&&(ad|=n),rd===4&&Id(e,Xu,sd,!1)),Tf(e))}function Nd(e,t,n){if(qu&6)throw Error(o(327));var r=!n&&!(t&127)&&(t&e.expiredLanes)===0||et(e,t),i=r?qd(e,t):Gd(e,t,!0),a=r;do{if(i===0){ed&&!r&&Id(e,t,0,!1);break}if(n=e.current.alternate,a&&!Fd(n))i=Gd(e,t,!1),a=!1;else{if(i===2){if(a=t,e.errorRecoveryDisabledLanes&a)var s=0;else s=e.pendingLanes&-536870913,s=s===0?s&536870912?536870912:0:s;if(s!==0){t=s;e:{var c=e;i=ld;var l=c.current.memoizedState.isDehydrated;if(l&&(zd(c,s).flags|=256),s=Gd(c,s,!1),s!==2&&s!==6){if(td&&!l){c.errorRecoveryDisabledLanes|=a,ad|=a,i=4;break e}a=ud,ud=i,a!==null&&(ud===null?ud=a:ud.push.apply(ud,a))}i=s}if(a=!1,i!==2)continue}}if(i===1){zd(e,0),Id(e,t,0,!0);break}e:{switch(r=e,a=i){case 0:case 1:throw Error(o(345));case 4:if((t&4194048)!==t&&(t&62914560)!==t)break;case 6:Id(r,t,sd,!$u);break e;case 2:ud=null;break;case 3:case 5:break;default:throw Error(o(329))}if((t&62914560)===t&&(i=fd+300-Pe(),10<i)){if(Id(r,t,sd,!$u),$e(r,0,!0)!==0)break e;bd=t,r.timeoutHandle=_p(Pd.bind(null,r,n,ud,hd,dd,t,sd,ad,cd,$u,a,`Throttled`,-0,0),i);break e}Pd(r,n,ud,hd,dd,t,sd,ad,cd,$u,a,null,-0,0)}break}}while(1);Tf(e)}function Pd(e,t,n,r,i,a,o,s,c,l,u,d,f,p){e.timeoutHandle=-1;var m=t.subtreeFlags,h=(a&335544064)===a;d=null,(h||m&8192||(m&16785408)==16785408)&&(d={stylesheets:null,count:0,imgCount:0,imgBytes:0,suspenseyImages:[],waitingForImages:!0,waitingForViewTransition:!1,unsuspend:fn},Ml=null,zu(t,a,d),h&&(m=d,h=e.containerInfo,h=(h.nodeType===9?h:h.ownerDocument).__reactViewTransition,h!=null&&(m.count++,m.waitingForViewTransition=!0,m=rh.bind(m),h.finished.then(m,m))),m=(a&62914560)===a?fd-Pe():(a&4194048)===a?pd-Pe():0,m=th(d,m),m!==null)?(bd=a,e.cancelPendingCommit=m(ef.bind(null,e,t,a,n,r,i,o,s,c,l,u,d,null,f,p)),Id(e,a,o,!l)):ef(e,t,a,n,r,i,o,s,c,l,u,d)}function Fd(e){for(var t=e;;){var n=t.tag;if((n===0||n===11||n===15)&&t.flags&16384&&(n=t.updateQueue,n!==null&&(n=n.stores,n!==null)))for(var r=0;r<n.length;r++){var i=n[r],a=i.getSnapshot;i=i.value;try{if(!Mr(a(),i))return!1}catch{return!1}}if(n=t.child,t.subtreeFlags&16384&&n!==null)n.return=t,t=n;else{if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return!0;t=t.return}t.sibling.return=t.return,t=t.sibling}}return!0}function Id(e,t,n,r){t=tt(e,t),t&=~od,t&=~ad,e.suspendedLanes|=t,e.pingedLanes&=~t,r&&(e.warmLanes|=t),r=e.expirationTimes;for(var i=t;0<i;){var a=31-Ge(i),o=1<<a;r[a]=-1,i&=~o}n!==0&&st(e,n,t)}function Ld(){return qu&6?!0:(Ef(0,!1),!1)}function Rd(){if(Yu!==null){if(Zu===0)var e=Yu.return;else e=Yu,ca=sa=null,Yo(e),Xa=null,Za=0,e=Yu;for(;e!==null;)fl(e.alternate,e),e=e.return;Yu=null}}function zd(e,t){var n=e.timeoutHandle;return n!==-1&&(e.timeoutHandle=-1,vp(n)),n=e.cancelPendingCommit,n!==null&&(e.cancelPendingCommit=null,n()),bd=0,Rd(),Ju=e,Yu=n=Ti(e.current,null),Xu=t,Zu=0,Qu=null,$u=!1,ed=et(e,t),td=!1,cd=sd=od=ad=id=rd=0,ud=ld=null,dd=!1,nd=tt(e,t),hi(),n}function Bd(e,t){jo=null,V.H=ac,t===Ba||t===Ha?(t=Ja(),Zu=3):t===Va?(t=Ja(),Zu=4):Zu=t===Cc?8:typeof t==`object`&&t&&typeof t.then==`function`?6:1,Qu=t,Yu===null&&(rd=1,_c(e,Ni(t,e.current)))}function Vd(){var e=bo.current;return e===null?!0:(Xu&4194048)===Xu?Q===null:(Xu&62914560)===Xu||Xu&536870912?e===Q:!1}function Hd(){var e=V.H;return V.H=ac,e===null?ac:e}function Ud(){var e=V.A;return V.A=Gu,e}function Wd(){rd=4,$u||(Xu&4194048)!==Xu&&bo.current!==null||(ed=!0),!(id&0x7ffffff)&&!(ad&0x7ffffff)||Ju===null||Id(Ju,Xu,sd,!1)}function Gd(e,t,n){var r=qu;qu|=2;var i=Hd(),a=Ud();(Ju!==e||Xu!==t)&&(hd=null,zd(e,t)),t=!1;var o=rd;e:do try{if(Zu!==0&&Yu!==null){var s=Yu,c=Qu;switch(Zu){case 8:Rd(),o=6;break e;case 3:case 2:case 9:case 6:bo.current===null&&(t=!0);var l=Zu;if(Zu=0,Qu=null,Zd(e,s,c,l),n&&ed){o=0;break e}break;default:l=Zu,Zu=0,Qu=null,Zd(e,s,c,l)}}Kd(),o=rd;break}catch(t){Bd(e,t)}while(1);return t&&e.shellSuspendCounter++,ca=sa=null,qu=r,V.H=i,V.A=a,Yu===null&&(Ju=null,Xu=0,hi()),o}function Kd(){for(;Yu!==null;)Yd(Yu)}function qd(e,t){var n=qu;qu|=2;var r=Hd(),i=Ud();Ju!==e||Xu!==t?(hd=null,md=Pe()+500,zd(e,t)):ed=et(e,t);e:do try{if(Zu!==0&&Yu!==null){t=Yu;var a=Qu;t:switch(Zu){case 1:Zu=0,Qu=null,Zd(e,t,a,1);break;case 2:case 9:if(Wa(a)){Zu=0,Qu=null,Xd(t);break}t=function(){Zu!==2&&Zu!==9||Ju!==e||(Zu=7),Tf(e)},a.then(t,t);break e;case 3:Zu=7;break e;case 4:Zu=5;break e;case 7:Wa(a)?(Zu=0,Qu=null,Xd(t)):(Zu=0,Qu=null,Zd(e,t,a,7));break;case 5:var s=null;switch(Yu.tag){case 26:s=Yu.memoizedState;case 5:case 27:var c=Yu;if(s?Xm(s):c.stateNode.complete){Zu=0,Qu=null;var l=c.sibling;if(l!==null)Yu=l;else{var u=c.return;u===null?Yu=null:(Yu=u,Qd(u))}break t}}Zu=0,Qu=null,Zd(e,t,a,5);break;case 6:Zu=0,Qu=null,Zd(e,t,a,6);break;case 8:Rd(),rd=6;break e;default:throw Error(o(462))}}Jd();break}catch(t){Bd(e,t)}while(1);return ca=sa=null,V.H=r,V.A=i,qu=n,Yu===null?(Ju=null,Xu=0,hi(),rd):0}function Jd(){for(;Yu!==null&&!Me();)Yd(Yu)}function Yd(e){var t=rl(e.alternate,e,nd);e.memoizedProps=e.pendingProps,t===null?Qd(e):Yu=t}function Xd(e){var t=e,n=t.alternate;switch(t.tag){case 15:case 0:t=Lc(n,t,t.pendingProps,t.type,void 0,Xu);break;case 11:t=Lc(n,t,t.pendingProps,t.type.render,t.ref,Xu);break;case 5:Yo(t);var r=t;r===qi&&(Yi?(ta(r),r.tag===5&&r.stateNode!=null&&(Ji=r.stateNode)):(ta(r),Yi=!0));default:fl(n,t),t=Yu=Ei(t,nd),t=rl(n,t,nd)}e.memoizedProps=e.pendingProps,t===null?Qd(e):Yu=t}function Zd(e,t,n,r){ca=sa=null,Yo(t),Xa=null,Za=0;var i=t.return;try{if(Sc(e,i,t,n,Xu)){rd=1,_c(e,Ni(n,e.current)),Yu=null;return}}catch(t){if(i!==null)throw Yu=i,t;rd=1,_c(e,Ni(n,e.current)),Yu=null;return}t.flags&32768?(Yi||r===1?e=!0:ed||Xu&536870912?e=!1:($u=e=!0,(r===2||r===9||r===3||r===6)&&(r=bo.current,r!==null&&r.tag===13&&(r.flags|=16384))),$d(t,e)):Qd(t)}function Qd(e){var t=e;do{if(t.flags&32768){$d(t,$u);return}e=t.return;var n=ul(t.alternate,t,nd);if(n!==null){Yu=n;return}if(t=t.sibling,t!==null){Yu=t;return}Yu=t=e}while(t!==null);rd===0&&(rd=5)}function $d(e,t){do{var n=dl(e.alternate,e);if(n!==null){n.flags&=32767,Yu=n;return}if(n=e.return,n!==null&&(n.flags|=32768,n.subtreeFlags=0,n.deletions=null),!t&&(e=e.sibling,e!==null)){Yu=e;return}Yu=e=n}while(e!==null);rd=6,Yu=null}function ef(e,t,n,r,i,a,s,c,l,u,d,f){e.cancelPendingCommit=null;do lf();while(_d!==0);if(qu&6)throw Error(o(327));if(t!==null){if(t===e.current)throw Error(o(177));e===Ju&&(Yu=Ju=null,Xu=0),yd=t,vd=e,bd=n,Sd=i,Cd=r,tf(e,t,n,s,c,l,f)}}function tf(e,t,n,r,i,a,o){var s=t.lanes|t.childLanes;if(xd=s,s|=mi,ot(e,n,s,r,i,a),Td=null,(n&335544064)===n?(Ed=Da(e),r=10262):(Ed=null,r=10256),(t.subtreeFlags&r)!==0||(t.flags&r)!==0?(e.callbackNode=null,e.callbackPriority=0,vf(G,function(){return uf(),null})):(e.callbackNode=null,e.callbackPriority=0),jl=!1,r=!!(t.flags&13878),t.subtreeFlags&13878||r){r=V.T,V.T=null,i=H.p,H.p=2,a=qu,qu|=4;try{ou(e,t,n)}finally{qu=a,H.p=i,V.T=r}}_d=1,jl?wd=Np(o,e.containerInfo,Ed,af,of,rf,sf,uf,nf,null,null):(af(),of(),sf())}function nf(e){_d!==0&&(0,vd.onRecoverableError)(e,{componentStack:null})}function rf(){_d===3&&(_d=0,Du(yd,vd),_d=4)}function af(){if(_d===1){_d=0;var e=vd,t=yd,n=bd,r=!!(t.flags&13878);if(t.subtreeFlags&13878||r){r=V.T,V.T=null;var i=H.p;H.p=2;var a=qu;qu|=4;try{ru=iu=!1,Cu(t,e,n),n=lp;var o=Rr(e.containerInfo),s=n.focusedElem,c=n.selectionRange;if(o!==s&&s&&s.ownerDocument&&Lr(s.ownerDocument.documentElement,s)){if(c!==null&&zr(s)){var l=c.start,u=c.end;if(u===void 0&&(u=l),`selectionStart`in s)s.selectionStart=l,s.selectionEnd=Math.min(u,s.value.length);else{var d=s.ownerDocument||document,f=d&&d.defaultView||window;if(f.getSelection){var p=f.getSelection(),m=s.textContent.length,h=Math.min(c.start,m),g=c.end===void 0?h:Math.min(c.end,m);!p.extend&&h>g&&(o=g,g=h,h=o);var _=Ir(s,h),v=Ir(s,g);if(_&&v&&(p.rangeCount!==1||p.anchorNode!==_.node||p.anchorOffset!==_.offset||p.focusNode!==v.node||p.focusOffset!==v.offset)){var y=d.createRange();y.setStart(_.node,_.offset),p.removeAllRanges(),h>g?(p.addRange(y),p.extend(v.node,v.offset)):(y.setEnd(v.node,v.offset),p.addRange(y))}}}}for(d=[],p=s;p=p.parentNode;)p.nodeType===1&&d.push({element:p,left:p.scrollLeft,top:p.scrollTop});for(typeof s.focus==`function`&&s.focus(),s=0;s<d.length;s++){var b=d[s];b.element.scrollLeft=b.left,b.element.scrollTop=b.top}}_h=!!cp,lp=cp=null}finally{qu=a,H.p=i,V.T=r}}e.current=t,_d=2}}function of(){if(_d===2){_d=0;var e=vd,t=yd,n=!!(t.flags&8772);if(t.subtreeFlags&8772||n){n=V.T,V.T=null;var r=H.p;H.p=2;var i=qu;qu|=4;try{cu(e,t.alternate,t)}finally{qu=i,H.p=r,V.T=n}}_d=3}}function sf(){if(_d===4||_d===3){_d=0;var e=wd;wd=null,Ne();var t=vd,n=yd,r=bd,i=Cd,a=(r&335544064)===r?10262:10256;if((n.subtreeFlags&a)!==0||(n.flags&a)!==0?_d=5:(_d=0,yd=vd=null,cf(t,t.pendingLanes)),a=t.pendingLanes,a===0&&(gd=null),dt(r),n=n.stateNode,Ue&&typeof Ue.onCommitFiberRoot==`function`)try{Ue.onCommitFiberRoot(He,n,void 0,(n.current.flags&128)==128)}catch{}if(i!==null){n=V.T,a=H.p,H.p=2,V.T=null;try{for(var o=t.onRecoverableError,s=0;s<i.length;s++){var c=i[s];o(c.value,{componentStack:c.stack})}}finally{V.T=n,H.p=a}}if(i=Td,o=Ed,Ed=null,i!==null&&(Td=null,o===null&&(o=[]),e!==null))for(c=0;c<i.length;c++)n=(0,i[c])(o),n!==void 0&&e.finished.finally(n);bd&3&&lf(),Tf(t),a=t.pendingLanes,r&261930&&a&42?t===Od?Dd++:(Dd=0,Od=t):(Dd=0,Od=null),Ef(0,!1)}}function cf(e,t){(e.pooledCacheLanes&=t)===0&&(t=e.pooledCache,t!=null&&(e.pooledCache=null,wa(t)))}function lf(){return wd!==null&&(wd.skipTransition(),wd=null),af(),of(),sf(),uf()}function uf(){if(_d!==5)return!1;var e=vd,t=xd;xd=0;var n=dt(bd),r=V.T,i=H.p;try{H.p=32>n?32:n,V.T=null,n=Sd,Sd=null;var a=vd,s=bd;if(_d=0,yd=vd=null,bd=0,qu&6)throw Error(o(331));var c=qu;if(qu|=4,Hu(a.current),Pu(a,a.current,s,n),qu=c,Ef(0,!1),Ue&&typeof Ue.onPostCommitFiberRoot==`function`)try{Ue.onPostCommitFiberRoot(He,a)}catch{}return!0}finally{H.p=i,V.T=r,cf(e,t)}}function df(e,t,n){t=Ni(n,t),t=yc(e.stateNode,t,2),e=so(e,t,2),e!==null&&(at(e,2),Tf(e))}function ff(e,t,n){if(e.tag===3)df(e,e,n);else for(;t!==null;){if(t.tag===3){df(t,e,n);break}if(t.tag===1){var r=t.stateNode;if(typeof t.type.getDerivedStateFromError==`function`||typeof r.componentDidCatch==`function`&&(gd===null||!gd.has(r))){e=Ni(n,e),n=bc(2),r=so(t,n,2),r!==null&&(xc(n,r,t,e),at(r,2),Tf(r));break}}t=t.return}}function pf(e,t,n){var r=e.pingCache;if(r===null){r=e.pingCache=new Ku;var i=new Set;r.set(t,i)}else i=r.get(t),i===void 0&&(i=new Set,r.set(t,i));i.has(n)||(td=!0,i.add(n),e=mf.bind(null,e,t,n),t.then(e,e))}function mf(e,t,n){var r=e.pingCache;r!==null&&r.delete(t),e.pingedLanes|=e.suspendedLanes&n,e.warmLanes&=~n,Ju===e&&(Xu&n)===n&&(rd===4||rd===3&&(Xu&62914560)===Xu&&300>Pe()-fd?qu&2?od|=n:zd(e,0):od|=n,cd===Xu&&(cd=0)),Tf(e)}function hf(e,t){t===0&&(t=rt()),e=vi(e,t),e!==null&&(at(e,t),Tf(e))}function gf(e){var t=e.memoizedState,n=0;t!==null&&(n=t.retryLane),hf(e,n)}function _f(e,t){var n=0;switch(e.tag){case 31:case 13:var r=e.stateNode,i=e.memoizedState;i!==null&&(n=i.retryLane);break;case 19:r=e.stateNode;break;case 22:r=e.stateNode._retryCache;break;default:throw Error(o(314))}r!==null&&r.delete(t),hf(e,n)}function vf(e,t){return Ae(e,t)}var yf=null,bf=null,xf=!1,Sf=!1,Cf=!1,wf=0;function Tf(e){e!==bf&&e.next===null&&(bf===null?yf=bf=e:bf=bf.next=e),Sf=!0,xf||(xf=!0,Mf())}function Ef(e,t){if(!Cf&&Sf){Cf=!0;do for(var n=!1,r=yf;r!==null;){if(!t){if(e!==0){var i=r.pendingLanes;if(i===0)var a=0;else{var o=r.suspendedLanes,s=r.pingedLanes;a=(1<<31-Ge(42|e)+1)-1,a&=i&~(o&~s),a=a&0xc000095?a&0xc000095|1:a?a|2:0}a!==0&&(n=!0,jf(r,a))}else a=Xu,a=$e(r,r===Ju?a:0,r.cancelPendingCommit!==null||r.timeoutHandle!==-1),!(a&3)||et(r,a)||(n=!0,jf(r,a))}r=r.next}while(n);Cf=!1}}function Df(){Of()}function Of(){Sf=xf=!1;var e=0;wf!==0&&gp()&&(e=wf);for(var t=Pe(),n=null,r=yf;r!==null;){var i=r.next,a=kf(r,t);a===0?(r.next=null,n===null?yf=i:n.next=i,i===null&&(bf=n)):(n=r,(e!==0||a&3)&&(Sf=!0)),r=i}_d!==0&&_d!==5||Ef(e,!1),wf!==0&&(wf=0)}function kf(e,t){for(var n=e.suspendedLanes,r=e.pingedLanes,i=e.expirationTimes,a=e.pendingLanes&-62914561;0<a;){var o=31-Ge(a),s=1<<o,c=i[o];c===-1?((s&n)===0||(s&r)!==0)&&(i[o]=nt(s,t)):c<=t&&(e.expiredLanes|=s),a&=~s}if(t=Ju,n=Xu,n=$e(e,e===t?n:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),r=e.callbackNode,n===0||e===t&&(Zu===2||Zu===9)||e.cancelPendingCommit!==null)return r!==null&&r!==null&&je(r),e.callbackNode=null,e.callbackPriority=0;if(!(n&3)||et(e,n)){if(t=n&-n,t===e.callbackPriority)return t;switch(r!==null&&je(r),dt(n)){case 2:case 8:n=Le;break;case 32:n=G;break;case 268435456:n=ze;break;default:n=G}return r=Af.bind(null,e),n=Ae(n,r),e.callbackPriority=t,e.callbackNode=n,t}return r!==null&&r!==null&&je(r),e.callbackPriority=2,e.callbackNode=null,2}function Af(e,t){if(_d!==0&&_d!==5)return e.callbackNode=null,e.callbackPriority=0,null;var n=e.callbackNode;if(lf()&&e.callbackNode!==n)return null;var r=Xu;return r=$e(e,e===Ju?r:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),r===0?null:(Nd(e,r,t),kf(e,Pe()),e.callbackNode!=null&&e.callbackNode===n?Af.bind(null,e):null)}function jf(e,t){if(lf())return null;Nd(e,t,!0)}function Mf(){xp(function(){qu&6?Ae(Ie,Df):Of()})}function Nf(){if(wf===0){var e=Aa;e===0&&(e=Ye,Ye<<=1,!(Ye&261888)&&(Ye=256)),wf=e}return wf}function Pf(e){return e==null||typeof e==`symbol`||typeof e==`boolean`?null:typeof e==`function`?e:dn(e)}function Ff(e,t,n,r,i){if(t===`submit`&&n&&n.stateNode===i){var a=Pf((i[gt]||null).action),o=r.submitter;o&&(t=(t=o[gt]||null)?Pf(t.formAction):o.getAttribute(`formAction`),t!==null&&(a=t,o=null));var s=new jn(`action`,`action`,null,r,i);e.push({event:s,listeners:[{instance:null,listener:function(){if(r.defaultPrevented){if(wf!==0){var e=new FormData(i,o);Gs(n,{pending:!0,data:e,method:i.method,action:a},null,e)}}else typeof a==`function`&&(s.preventDefault(),e=new FormData(i,o),Gs(n,{pending:!0,data:e,method:i.method,action:a},a,e))},currentTarget:i}]})}}for(var If=0;If<ai.length;If++){var Lf=ai[If];oi(Lf.toLowerCase(),`on`+(Lf[0].toUpperCase()+Lf.slice(1)))}oi(Zr,`onAnimationEnd`),oi(Qr,`onAnimationIteration`),oi($r,`onAnimationStart`),oi(`dblclick`,`onDoubleClick`),oi(`focusin`,`onFocus`),oi(`focusout`,`onBlur`),oi(ei,`onTransitionRun`),oi(ti,`onTransitionStart`),oi(ni,`onTransitionCancel`),oi(ri,`onTransitionEnd`),Pt(`onMouseEnter`,[`mouseout`,`mouseover`]),Pt(`onMouseLeave`,[`mouseout`,`mouseover`]),Pt(`onPointerEnter`,[`pointerout`,`pointerover`]),Pt(`onPointerLeave`,[`pointerout`,`pointerover`]),Nt(`onChange`,`change click focusin focusout input keydown keyup selectionchange`.split(` `)),Nt(`onSelect`,`focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange`.split(` `)),Nt(`onBeforeInput`,[`compositionend`,`keypress`,`textInput`,`paste`]),Nt(`onCompositionEnd`,`compositionend focusout keydown keypress keyup mousedown`.split(` `)),Nt(`onCompositionStart`,`compositionstart focusout keydown keypress keyup mousedown`.split(` `)),Nt(`onCompositionUpdate`,`compositionupdate focusout keydown keypress keyup mousedown`.split(` `));var Rf=`abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting`.split(` `),zf=new Set(`beforetoggle cancel close invalid load scroll scrollend toggle`.split(` `).concat(Rf));function Bf(e,t){t=!!(t&4);for(var n=0;n<e.length;n++){var r=e[n],i=r.event;r=r.listeners;e:{var a=void 0;if(t)for(var o=r.length-1;0<=o;o--){var s=r[o],c=s.instance,l=s.currentTarget;if(s=s.listener,c!==a&&i.isPropagationStopped())break e;a=s,i.currentTarget=l;try{a(i)}catch(e){di(e)}i.currentTarget=null,a=c}else for(o=0;o<r.length;o++){if(s=r[o],c=s.instance,l=s.currentTarget,s=s.listener,c!==a&&i.isPropagationStopped())break e;a=s,i.currentTarget=l;try{a(i)}catch(e){di(e)}i.currentTarget=null,a=c}}}}function Vf(e,t){var n=t[vt];n===void 0&&(n=t[vt]=new Set);var r=e+`__bubble`;n.has(r)||(Gf(t,e,2,!1),n.add(r))}function Hf(e,t,n){var r=0;t&&(r|=4),Gf(n,e,r,t)}var Uf=`_reactListening`+Math.random().toString(36).slice(2);function Wf(e){if(!e[Uf]){e[Uf]=!0,jt.forEach(function(t){t!==`selectionchange`&&(zf.has(t)||Hf(t,!1,e),Hf(t,!0,e))});var t=e.nodeType===9?e:e.ownerDocument;t===null||t[Uf]||(t[Uf]=!0,Hf(`selectionchange`,!1,t))}}function Gf(e,t,n,r){switch(wh(t)){case 2:var i=vh;break;case 8:i=yh;break;default:i=bh}n=i.bind(null,t,n,e),i=void 0,!Sn||t!==`touchstart`&&t!==`touchmove`&&t!==`wheel`||(i=!0),r?i===void 0?e.addEventListener(t,n,!0):e.addEventListener(t,n,{capture:!0,passive:i}):i===void 0?e.addEventListener(t,n,!1):e.addEventListener(t,n,{passive:i})}function Kf(e,t,n,r,i){var a=r;if(!(t&1)&&!(t&2)&&r!==null)e:for(;;){if(r===null)return;var o=r.tag;if(o===3||o===4){var s=r.stateNode.containerInfo;if(s===i)break;if(o===4)for(o=r.return;o!==null;){var c=o.tag;if((c===3||c===4)&&o.stateNode.containerInfo===i)return;o=o.return}for(;s!==null;){if(o=Tt(s),o===null)return;if(c=o.tag,c===5||c===6||c===26||c===27){r=a=o;continue e}s=s.parentNode}}r=r.return}yn(function(){var r=a,i=mn(n),o=[];e:{var s=ii.get(e);if(s!==void 0){var c=jn,u=e;switch(e){case`keypress`:if(En(n)===0)break e;case`keydown`:case`keyup`:c=Jn;break;case`focusin`:u=`focus`,c=zn;break;case`focusout`:u=`blur`,c=zn;break;case`beforeblur`:case`afterblur`:c=zn;break;case`click`:if(n.button===2)break e;case`auxclick`:case`dblclick`:case`mousedown`:case`mousemove`:case`mouseup`:case`mouseout`:case`mouseover`:case`contextmenu`:c=Ln;break;case`drag`:case`dragend`:case`dragenter`:case`dragexit`:case`dragleave`:case`dragover`:case`dragstart`:case`drop`:c=Rn;break;case`touchcancel`:case`touchend`:case`touchmove`:case`touchstart`:c=Zn;break;case Zr:case Qr:case $r:c=Bn;break;case ri:c=Qn;break;case`scroll`:case`scrollend`:c=Mn;break;case`wheel`:c=$n;break;case`copy`:case`cut`:case`paste`:c=Vn;break;case`gotpointercapture`:case`lostpointercapture`:case`pointercancel`:case`pointerdown`:case`pointermove`:case`pointerout`:case`pointerover`:case`pointerup`:c=Yn;break;case`submit`:c=Xn;break;case`toggle`:case`beforetoggle`:c=er}var d=!!(t&4),f=!d&&(e===`scroll`||e===`scrollend`),p=d?s===null?null:s+`Capture`:s;d=[];for(var m=r,h;m!==null;){var g=m;if(h=g.stateNode,g=g.tag,g!==5&&g!==26&&g!==27||h===null||p===null||(g=bn(m,p),g!=null&&d.push(qf(m,g,h))),f)break;m=m.return}0<d.length&&(s=new c(s,u,null,n,i),o.push({event:s,listeners:d}))}}if(!(t&7)){e:{if(c=e===`mouseover`||e===`pointerover`,s=e===`mouseout`||e===`pointerout`,c&&n!==pn&&(u=n.relatedTarget||n.fromElement)&&(Tt(u)||u[_t]))break e;(s||c)&&(u=i.window===i?i:(c=i.ownerDocument)?c.defaultView||c.parentWindow:window,s?(c=n.relatedTarget||n.toElement,s=r,c=c?Tt(c):null,c!==null&&(f=l(c),d=c.tag,c!==f||d!==5&&d!==27&&d!==6)&&(c=null)):(s=null,c=r),s!==c&&(d=Ln,g=`onMouseLeave`,p=`onMouseEnter`,m=`mouse`,(e===`pointerout`||e===`pointerover`)&&(d=Yn,g=`onPointerLeave`,p=`onPointerEnter`,m=`pointer`),f=s==null?u:Dt(s),h=c==null?u:Dt(c),u=new d(g,m+`leave`,s,n,i),u.target=f,u.relatedTarget=h,g=null,Tt(i)===r&&(d=new d(p,m+`enter`,c,n,i),d.target=h,d.relatedTarget=f,g=d),f=g,d=s&&c?E(s,c,Yf):null,s!==null&&Xf(o,u,s,d,!1),c!==null&&f!==null&&Xf(o,f,c,d,!0)))}e:{if(s=r?Dt(r):window,c=s.nodeName&&s.nodeName.toLowerCase(),c===`select`||c===`input`&&s.type===`file`)var _=br;else if(mr(s)){if(xr)_=Ar;else{_=Or;var v=Dr}}else c=s.nodeName,!c||c.toLowerCase()!==`input`||s.type!==`checkbox`&&s.type!==`radio`?r&&cn(r.elementType)&&(_=br):_=kr;if(_&&=_(e,r)){hr(o,_,n,i);break e}v&&v(e,s,r)}switch(v=r?Dt(r):window,e){case`focusin`:(mr(v)||v.contentEditable===`true`)&&(Vr=v,Hr=r,Ur=null);break;case`focusout`:Ur=Hr=Vr=null;break;case`mousedown`:Wr=!0;break;case`contextmenu`:case`mouseup`:case`dragend`:Wr=!1,Gr(o,n,i);break;case`selectionchange`:if(Br)break;case`keydown`:case`keyup`:Gr(o,n,i)}var y;if(nr)e:{switch(e){case`compositionstart`:var b=`onCompositionStart`;break e;case`compositionend`:b=`onCompositionEnd`;break e;case`compositionupdate`:b=`onCompositionUpdate`;break e}b=void 0}else ur?cr(e,n)&&(b=`onCompositionEnd`):e===`keydown`&&n.keyCode===229&&(b=`onCompositionStart`);b&&(ar&&n.locale!==`ko`&&(ur||b!==`onCompositionStart`?b===`onCompositionEnd`&&ur&&(y=q()):(K=i,wn=`value`in K?K.value:K.textContent,ur=!0)),v=Jf(r,b),0<v.length&&(b=new Hn(b,e,null,n,i),o.push({event:b,listeners:v}),y?b.data=y:(y=lr(n),y!==null&&(b.data=y)))),(y=ir?dr(e,n):fr(e,n))&&(b=Jf(r,`onBeforeInput`),0<b.length&&(v=new Hn(`onBeforeInput`,`beforeinput`,null,n,i),o.push({event:v,listeners:b}),v.data=y)),Ff(o,e,r,n,i)}Bf(o,t)})}function qf(e,t,n){return{instance:e,listener:t,currentTarget:n}}function Jf(e,t){for(var n=t+`Capture`,r=[];e!==null;){var i=e,a=i.stateNode;if(i=i.tag,i!==5&&i!==26&&i!==27||a===null||(i=bn(e,n),i!=null&&r.unshift(qf(e,i,a)),i=bn(e,t),i!=null&&r.push(qf(e,i,a))),e.tag===3)return r;e=e.return}return[]}function Yf(e){if(e===null)return null;do e=e.return;while(e&&e.tag!==5&&e.tag!==27);return e||null}function Xf(e,t,n,r,i){for(var a=t._reactName,o=[];n!==null&&n!==r;){var s=n,c=s.alternate,l=s.stateNode;if(s=s.tag,c!==null&&c===r)break;s!==5&&s!==26&&s!==27||l===null||(c=l,i?(l=bn(n,a),l!=null&&o.unshift(qf(n,l,c))):i||(l=bn(n,a),l!=null&&o.push(qf(n,l,c)))),n=n.return}o.length!==0&&e.push({event:t,listeners:o})}var Zf=/\r\n?/g,Qf=/\u0000|\uFFFD/g;function $f(e){return(typeof e==`string`?e:``+e).replace(Zf,`
`).replace(Qf,``)}function ep(e,t){return t=$f(t),$f(e)===t}function tp(e,t,n,r,i,a){switch(n){case`children`:if(typeof r==`string`)t===`body`||t===`textarea`&&r===``||rn(e,r);else if(typeof r==`number`||typeof r==`bigint`)t!==`body`&&rn(e,``+r);else return;break;case`className`:Ht(e,`class`,r);break;case`tabIndex`:Ht(e,`tabindex`,r);break;case`dir`:case`role`:case`viewBox`:case`width`:case`height`:Ht(e,n,r);break;case`style`:sn(e,r,a);return;case`data`:if(t!==`object`){Ht(e,`data`,r);break}case`src`:case`href`:if(r===``&&(t!==`a`||n!==`href`)||r==null||typeof r==`function`||typeof r==`symbol`||typeof r==`boolean`){e.removeAttribute(n);break}r=dn(r),e.setAttribute(n,r);break;case`action`:case`formAction`:if(typeof r==`function`){e.setAttribute(n,`javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')`);break}if(typeof a==`function`&&(n===`formAction`?(t!==`input`&&tp(e,t,`name`,i.name,i,null),tp(e,t,`formEncType`,i.formEncType,i,null),tp(e,t,`formMethod`,i.formMethod,i,null),tp(e,t,`formTarget`,i.formTarget,i,null)):(tp(e,t,`encType`,i.encType,i,null),tp(e,t,`method`,i.method,i,null),tp(e,t,`target`,i.target,i,null))),r==null||typeof r==`symbol`||typeof r==`boolean`){e.removeAttribute(n);break}r=dn(r),e.setAttribute(n,r);break;case`onClick`:r!=null&&(e.onclick=fn);return;case`onScroll`:r!=null&&Vf(`scroll`,e);return;case`onScrollEnd`:r!=null&&Vf(`scrollend`,e);return;case`dangerouslySetInnerHTML`:if(r!=null){if(typeof r!=`object`||!(`__html`in r))throw Error(o(61));if(n=r.__html,n!=null){if(i.children!=null)throw Error(o(60));a?.__html!==n&&(e.innerHTML=n)}}break;case`multiple`:e.multiple=r&&typeof r!=`function`&&typeof r!=`symbol`;break;case`muted`:e.muted=r&&typeof r!=`function`&&typeof r!=`symbol`;break;case`suppressContentEditableWarning`:case`suppressHydrationWarning`:case`defaultValue`:case`defaultChecked`:case`innerHTML`:case`ref`:case`autoFocus`:break;case`xlinkHref`:if(r==null||typeof r==`function`||typeof r==`boolean`||typeof r==`symbol`){e.removeAttribute(`xlink:href`);break}n=dn(r),e.setAttributeNS(`http://www.w3.org/1999/xlink`,`xlink:href`,n);break;case`contentEditable`:case`spellCheck`:case`draggable`:case`value`:case`autoReverse`:case`externalResourcesRequired`:case`focusable`:case`preserveAlpha`:r!=null&&typeof r!=`function`&&typeof r!=`symbol`?e.setAttribute(n,r):e.removeAttribute(n);break;case`inert`:case`allowFullScreen`:case`async`:case`autoPlay`:case`controls`:case`credentialless`:case`default`:case`defer`:case`disabled`:case`disablePictureInPicture`:case`disableRemotePlayback`:case`formNoValidate`:case`hidden`:case`loop`:case`noModule`:case`noValidate`:case`open`:case`playsInline`:case`readOnly`:case`required`:case`reversed`:case`scoped`:case`seamless`:case`itemScope`:r&&typeof r!=`function`&&typeof r!=`symbol`?e.setAttribute(n,``):e.removeAttribute(n);break;case`capture`:case`download`:!0===r?e.setAttribute(n,``):!1!==r&&r!=null&&typeof r!=`function`&&typeof r!=`symbol`?e.setAttribute(n,r):e.removeAttribute(n);break;case`cols`:case`rows`:case`size`:case`span`:r!=null&&typeof r!=`function`&&typeof r!=`symbol`&&!isNaN(r)&&1<=r?e.setAttribute(n,r):e.removeAttribute(n);break;case`rowSpan`:case`start`:r==null||typeof r==`function`||typeof r==`symbol`||isNaN(r)?e.removeAttribute(n):e.setAttribute(n,r);break;case`popover`:Vf(`beforetoggle`,e),Vf(`toggle`,e),Vt(e,`popover`,r);break;case`xlinkActuate`:Ut(e,`http://www.w3.org/1999/xlink`,`xlink:actuate`,r);break;case`xlinkArcrole`:Ut(e,`http://www.w3.org/1999/xlink`,`xlink:arcrole`,r);break;case`xlinkRole`:Ut(e,`http://www.w3.org/1999/xlink`,`xlink:role`,r);break;case`xlinkShow`:Ut(e,`http://www.w3.org/1999/xlink`,`xlink:show`,r);break;case`xlinkTitle`:Ut(e,`http://www.w3.org/1999/xlink`,`xlink:title`,r);break;case`xlinkType`:Ut(e,`http://www.w3.org/1999/xlink`,`xlink:type`,r);break;case`xmlBase`:Ut(e,`http://www.w3.org/XML/1998/namespace`,`xml:base`,r);break;case`xmlLang`:Ut(e,`http://www.w3.org/XML/1998/namespace`,`xml:lang`,r);break;case`xmlSpace`:Ut(e,`http://www.w3.org/XML/1998/namespace`,`xml:space`,r);break;case`is`:Vt(e,`is`,r);break;case`innerText`:case`textContent`:return;default:if(!(2<n.length)||n[0]!==`o`&&n[0]!==`O`||n[1]!==`n`&&n[1]!==`N`)n=ln.get(n)||n,Vt(e,n,r);else return}zt=!0}function np(e,t,n,r,i,a){switch(n){case`style`:sn(e,r,a);return;case`dangerouslySetInnerHTML`:if(r!=null){if(typeof r!=`object`||!(`__html`in r))throw Error(o(61));if(n=r.__html,n!=null){if(i.children!=null)throw Error(o(60));a?.__html!==n&&(e.innerHTML=n)}}break;case`children`:if(typeof r==`string`)rn(e,r);else if(typeof r==`number`||typeof r==`bigint`)rn(e,``+r);else return;break;case`onScroll`:r!=null&&Vf(`scroll`,e);return;case`onScrollEnd`:r!=null&&Vf(`scrollend`,e);return;case`onClick`:r!=null&&(e.onclick=fn);return;case`suppressContentEditableWarning`:case`suppressHydrationWarning`:case`innerHTML`:case`ref`:case`innerText`:case`textContent`:return;default:if(!Mt.hasOwnProperty(n))e:{if(n[0]===`o`&&n[1]===`n`&&(i=n.endsWith(`Capture`),a=n.slice(2,i?n.length-7:void 0),t=e[gt]||null,t=t==null?null:t[n],typeof t==`function`&&e.removeEventListener(a,t,i),typeof r==`function`)){typeof t!=`function`&&t!==null&&(n in e?e[n]=null:e.hasAttribute(n)&&e.removeAttribute(n)),e.addEventListener(a,r,i);break e}zt=!0,n in e?e[n]=r:!0===r?e.setAttribute(n,``):Vt(e,n,r)}return}zt=!0}function rp(e,t,n){switch(t){case`div`:case`span`:case`svg`:case`path`:case`a`:case`g`:case`p`:case`li`:break;case`img`:Vf(`error`,e),Vf(`load`,e);var r=!1,i=!1,a;for(a in n)if(n.hasOwnProperty(a)){var s=n[a];if(s!=null)switch(a){case`src`:r=!0;break;case`srcSet`:i=!0;break;case`children`:case`dangerouslySetInnerHTML`:throw Error(o(137,t));default:tp(e,t,a,s,n,null)}}i&&tp(e,t,`srcSet`,n.srcSet,n,null),r&&tp(e,t,`src`,n.src,n,null);return;case`input`:Vf(`invalid`,e);var c=a=s=i=null,l=null,u=null;for(r in n)if(n.hasOwnProperty(r)){var d=n[r];if(d!=null)switch(r){case`name`:i=d;break;case`type`:s=d;break;case`checked`:l=d;break;case`defaultChecked`:u=d;break;case`value`:a=d;break;case`defaultValue`:c=d;break;case`children`:case`dangerouslySetInnerHTML`:if(d!=null)throw Error(o(137,t));break;default:tp(e,t,r,d,n,null)}}Qt(e,a,c,l,u,s,i,!1);return;case`select`:for(i in Vf(`invalid`,e),r=s=a=null,n)if(n.hasOwnProperty(i)&&(c=n[i],c!=null))switch(i){case`value`:a=c;break;case`defaultValue`:s=c;break;case`multiple`:r=c;default:tp(e,t,i,c,n,null)}t=a,n=s,e.multiple=!!r,t==null?n!=null&&en(e,!!r,n,!0):en(e,!!r,t,!1);return;case`textarea`:for(s in Vf(`invalid`,e),a=i=r=null,n)if(n.hasOwnProperty(s)&&(c=n[s],c!=null))switch(s){case`value`:r=c;break;case`defaultValue`:i=c;break;case`children`:a=c;break;case`dangerouslySetInnerHTML`:if(c!=null)throw Error(o(91));break;default:tp(e,t,s,c,n,null)}nn(e,r,i,a);return;case`option`:for(l in n)n.hasOwnProperty(l)&&(r=n[l],r!=null)&&(l===`selected`?e.selected=r&&typeof r!=`function`&&typeof r!=`symbol`:tp(e,t,l,r,n,null));return;case`dialog`:Vf(`beforetoggle`,e),Vf(`toggle`,e),Vf(`cancel`,e),Vf(`close`,e);break;case`iframe`:case`object`:Vf(`load`,e);break;case`video`:case`audio`:for(r=0;r<Rf.length;r++)Vf(Rf[r],e);break;case`image`:Vf(`error`,e),Vf(`load`,e);break;case`details`:Vf(`toggle`,e);break;case`embed`:case`source`:case`link`:Vf(`error`,e),Vf(`load`,e);case`area`:case`base`:case`br`:case`col`:case`hr`:case`keygen`:case`meta`:case`param`:case`track`:case`wbr`:case`menuitem`:for(u in n)if(n.hasOwnProperty(u)&&(r=n[u],r!=null))switch(u){case`children`:case`dangerouslySetInnerHTML`:throw Error(o(137,t));default:tp(e,t,u,r,n,null)}return;default:if(cn(t)){for(d in n)n.hasOwnProperty(d)&&(r=n[d],r!==void 0&&np(e,t,d,r,n,void 0));return}}for(c in n)n.hasOwnProperty(c)&&(r=n[c],r!=null&&tp(e,t,c,r,n,null))}var ip={};function ap(e,t,n,r){switch(t){case`div`:case`span`:case`svg`:case`path`:case`a`:case`g`:case`p`:case`li`:break;case`input`:var i=null,a=null,s=null,c=null,l=null,u=null,d=null;for(m in n){var f=n[m];if(n.hasOwnProperty(m)&&f!=null)switch(m){case`checked`:case`value`:break;case`defaultValue`:l=f;default:r.hasOwnProperty(m)||tp(e,t,m,null,r,f)}}for(var p in r){var m=r[p];if(f=n[p],r.hasOwnProperty(p)&&(m!=null||f!=null))switch(p){case`type`:m!==f&&(zt=!0),a=m;break;case`name`:m!==f&&(zt=!0),i=m;break;case`checked`:m!==f&&(zt=!0),u=m;break;case`defaultChecked`:m!==f&&(zt=!0),d=m;break;case`value`:m!==f&&(zt=!0),s=m;break;case`defaultValue`:m!==f&&(zt=!0),c=m;break;case`children`:case`dangerouslySetInnerHTML`:if(m!=null)throw Error(o(137,t));break;default:m!==f&&tp(e,t,p,m,r,f)}}Zt(e,s,c,l,u,d,a,i);return;case`select`:for(a in m=s=c=p=null,n)if(l=n[a],n.hasOwnProperty(a)&&l!=null)switch(a){case`value`:break;case`multiple`:m=l;default:r.hasOwnProperty(a)||tp(e,t,a,null,r,l)}for(i in r)if(a=r[i],l=n[i],r.hasOwnProperty(i)&&(a!=null||l!=null))switch(i){case`value`:a!==l&&(zt=!0),p=a;break;case`defaultValue`:a!==l&&(zt=!0),c=a;break;case`multiple`:a!==l&&(zt=!0),s=a;default:a!==l&&tp(e,t,i,a,r,l)}t=c,n=s,r=m,p==null?!!r!=!!n&&(t==null?en(e,!!n,n?[]:``,!1):en(e,!!n,t,!0)):en(e,!!n,p,!1);return;case`textarea`:for(c in m=p=null,n)if(i=n[c],n.hasOwnProperty(c)&&i!=null&&!r.hasOwnProperty(c))switch(c){case`value`:case`children`:break;default:tp(e,t,c,null,r,i)}for(s in r)if(i=r[s],a=n[s],r.hasOwnProperty(s)&&(i!=null||a!=null))switch(s){case`value`:i!==a&&(zt=!0),p=i;break;case`defaultValue`:i!==a&&(zt=!0),m=i;break;case`children`:break;case`dangerouslySetInnerHTML`:if(i!=null)throw Error(o(91));break;default:i!==a&&tp(e,t,s,i,r,a)}tn(e,p,m);return;case`option`:for(var h in n)p=n[h],n.hasOwnProperty(h)&&p!=null&&!r.hasOwnProperty(h)&&(h===`selected`?e.selected=!1:tp(e,t,h,null,r,p));for(l in r)p=r[l],m=n[l],r.hasOwnProperty(l)&&p!==m&&(p!=null||m!=null)&&(l===`selected`?(p!==m&&(zt=!0),e.selected=p&&typeof p!=`function`&&typeof p!=`symbol`):tp(e,t,l,p,r,m));return;case`img`:case`link`:case`area`:case`base`:case`br`:case`col`:case`embed`:case`hr`:case`keygen`:case`meta`:case`param`:case`source`:case`track`:case`wbr`:case`menuitem`:for(var g in n)p=n[g],n.hasOwnProperty(g)&&p!=null&&!r.hasOwnProperty(g)&&tp(e,t,g,null,r,p);for(u in r)if(p=r[u],m=n[u],r.hasOwnProperty(u)&&p!==m&&(p!=null||m!=null))switch(u){case`children`:case`dangerouslySetInnerHTML`:if(p!=null)throw Error(o(137,t));break;default:tp(e,t,u,p,r,m)}return;default:if(cn(t)){for(var _ in n)p=n[_],n.hasOwnProperty(_)&&p!==void 0&&!r.hasOwnProperty(_)&&np(e,t,_,void 0,r,p);for(d in r)p=r[d],m=n[d],!r.hasOwnProperty(d)||p===m||p===void 0&&m===void 0||np(e,t,d,p,r,m);return}}for(var v in n)p=n[v],n.hasOwnProperty(v)&&p!=null&&!r.hasOwnProperty(v)&&tp(e,t,v,null,r,p);for(f in r)p=r[f],m=n[f],!r.hasOwnProperty(f)||p===m||p==null&&m==null||tp(e,t,f,p,r,m)}function op(e){switch(e){case`css`:case`script`:case`font`:case`img`:case`image`:case`input`:case`link`:return!0;default:return!1}}function sp(){if(typeof performance.getEntriesByType==`function`){for(var e=0,t=0,n=performance.getEntriesByType(`resource`),r=0;r<n.length;r++){var i=n[r],a=i.transferSize,o=i.initiatorType,s=i.duration;if(a&&s&&op(o)){for(o=0,s=i.responseEnd,r+=1;r<n.length;r++){var c=n[r],l=c.startTime;if(l>s)break;var u=c.transferSize,d=c.initiatorType;u&&op(d)&&(c=c.responseEnd,o+=u*(c<s?1:(s-l)/(c-l)))}if(--r,t+=8*(a+o)/(i.duration/1e3),e++,10<e)break}}if(0<e)return t/e/1e6}return navigator.connection&&(e=navigator.connection.downlink,typeof e==`number`)?e:5}var cp=null,lp=null;function up(e){return e.nodeType===9?e:e.ownerDocument}function dp(e){switch(e){case`http://www.w3.org/2000/svg`:return 1;case`http://www.w3.org/1998/Math/MathML`:return 2;default:return 0}}function fp(e,t){if(e===0)switch(t){case`svg`:return 1;case`math`:return 2;default:return 0}return e===1&&t===`foreignObject`?0:e}function pp(e,t,n,r){return n=up(n).createElement(e),n[ht]=r,n[gt]=t,rp(n,e,t),kt(n),n}function mp(e,t){return e===`textarea`||e===`noscript`||typeof t.children==`string`||typeof t.children==`number`||typeof t.children==`bigint`||typeof t.dangerouslySetInnerHTML==`object`&&t.dangerouslySetInnerHTML!==null&&t.dangerouslySetInnerHTML.__html!=null}var hp=null;function gp(){var e=window.event;return e&&e.type===`popstate`?e!==hp&&(hp=e,!0):(hp=null,!1)}var _p=typeof setTimeout==`function`?setTimeout:void 0,vp=typeof clearTimeout==`function`?clearTimeout:void 0,yp=typeof Promise==`function`?Promise:void 0,bp=typeof requestAnimationFrame==`function`?requestAnimationFrame:_p,xp=typeof queueMicrotask==`function`?queueMicrotask:yp===void 0?_p:function(e){return yp.resolve(null).then(e).catch(Sp)};function Sp(e){setTimeout(function(){throw e})}function Cp(e){return e===`head`}function wp(e,t){var n=t,r=0;do{var i=n.nextSibling;if(e.removeChild(n),i&&i.nodeType===8){if(n=i.data,n===`/$`||n===`/&`){if(r===0){e.removeChild(i),Uh(t);return}r--}else if(n===`$`||n===`$?`||n===`$~`||n===`$!`||n===`&`)r++;else if(n===`html`)vm(e.ownerDocument.documentElement);else if(n===`head`){n=e.ownerDocument.head,vm(n);for(var a=n.firstChild;a;){var o=a.nextSibling,s=a.nodeName;a[St]||s===`SCRIPT`||s===`STYLE`||s===`LINK`&&a.rel.toLowerCase()===`stylesheet`||n.removeChild(a),a=o}}else n===`body`&&vm(e.ownerDocument.body)}n=i}while(n);Uh(t)}function Tp(e,t){var n=e;e=0;do{var r=n.nextSibling;if(n.nodeType===1?t?(n._stashedDisplay=n.style.display,n.style.display=`none`):(n.style.display=n._stashedDisplay||``,n.getAttribute(`style`)===``&&n.removeAttribute(`style`)):n.nodeType===3&&(t?(n._stashedText=n.nodeValue,n.nodeValue=``):n.nodeValue=n._stashedText||``),r&&r.nodeType===8){if(n=r.data,n===`/$`){if(e===0)break;e--}else n!==`$`&&n!==`$?`&&n!==`$~`&&n!==`$!`||e++}n=r}while(n)}function Ep(e,t,n){if(t=CSS.escape(t)===t?t:`r-`+btoa(t).replace(/=/g,``),e.style.viewTransitionName=t,n!=null&&(e.style.viewTransitionClass=n),n=getComputedStyle(e),n.display===`inline`){if(t=e.getClientRects(),t.length===1)var r=1;else for(var i=r=0;i<t.length;i++){var a=t[i];0<a.width&&0<a.height&&r++}r===1&&(e=e.style,e.display=t.length===1?`inline-block`:`block`,e.marginTop=`-`+n.paddingTop,e.marginBottom=`-`+n.paddingBottom)}}function Dp(e,t){e=e.style,t=t.style;var n=t==null?null:t.hasOwnProperty(`viewTransitionName`)?t.viewTransitionName:t.hasOwnProperty(`view-transition-name`)?t[`view-transition-name`]:null;e.viewTransitionName=n==null||typeof n==`boolean`?``:(``+n).trim(),n=t==null?null:t.hasOwnProperty(`viewTransitionClass`)?t.viewTransitionClass:t.hasOwnProperty(`view-transition-class`)?t[`view-transition-class`]:null,e.viewTransitionClass=n==null||typeof n==`boolean`?``:(``+n).trim(),e.display===`inline-block`&&(t==null?e.display=e.margin=``:(n=t.display,e.display=n==null||typeof n==`boolean`?``:n,n=t.margin,n==null?(n=t.hasOwnProperty(`marginTop`)?t.marginTop:t[`margin-top`],e.marginTop=n==null||typeof n==`boolean`?``:n,t=t.hasOwnProperty(`marginBottom`)?t.marginBottom:t[`margin-bottom`],e.marginBottom=t==null||typeof t==`boolean`?``:t):e.margin=n))}function Op(e,t,n){return n=n.ownerDocument.defaultView,{rect:e,abs:t.position===`absolute`||t.position===`fixed`,clip:t.clipPath!==`none`||t.overflow!==`visible`||t.filter!==`none`||t.mask!==`none`||t.mask!==`none`||t.borderRadius!==`0px`,view:0<=e.bottom&&0<=e.right&&e.top<=n.innerHeight&&e.left<=n.innerWidth}}function kp(e){return Op(e.getBoundingClientRect(),getComputedStyle(e),e)}function Ap(e){var t=e.getBoundingClientRect();t=new DOMRect(t.x+2e4,t.y+2e4,t.width,t.height);var n=getComputedStyle(e);return Op(t,n,e)}function jp(e){return e.documentElement.clientHeight}function Mp(e){this.addEventListener(`load`,e),this.addEventListener(`error`,e)}function Np(e,t,n,r,i,a,o,s,c){var l=t.nodeType===9?t:t.ownerDocument;try{var u=l.startViewTransition({update:function(){var t=l.defaultView,n=t.navigation&&t.navigation.transition,o=l.fonts.status;r();var s=[];if(o===`loaded`&&(jp(l),l.fonts.status===`loading`&&s.push(l.fonts.ready)),o=s.length,e!==null)for(var c=e.suspenseyImages,u=0,d=0;d<c.length;d++){var f=c[d];if(!f.complete){var p=f.getBoundingClientRect();if(0<p.bottom&&0<p.right&&p.top<t.innerHeight&&p.left<t.innerWidth){if(u+=Zm(f),u>eh){s.length=o;break}f=new Promise(Mp.bind(f)),s.push(f)}}}if(0<s.length)return t=Promise.race([Promise.all(s),new Promise(function(e){return setTimeout(e,500)})]).then(i,i),(n?Promise.allSettled([n.finished,t]):t).then(a,a);if(i(),n)return n.finished.then(a,a);a()},types:n});l.__reactViewTransition=u;var d=[];return u.ready.then(function(){for(var e=l.documentElement.getAnimations({subtree:!0}),t=0;t<e.length;t++){var n=e[t],r=n.effect,i=r.pseudoElement;if(i!=null&&i.startsWith(`::view-transition`)){d.push(n),n=r.getKeyframes();for(var a=i=void 0,s=!0,c=0;c<n.length;c++){var u=n[c],f=u.width;if(i===void 0)i=f;else if(i!==f){s=!1;break}if(f=u.height,a===void 0)a=f;else if(a!==f){s=!1;break}delete u.width,delete u.height,u.transform===`none`&&delete u.transform}s&&i!==void 0&&a!==void 0&&(r.setKeyframes(n),s=getComputedStyle(r.target,r.pseudoElement),s.width!==i||s.height!==a)&&(s=n[0],s.width=i,s.height=a,s=n[n.length-1],s.width=i,s.height=a,r.setKeyframes(n))}}o()},function(e){l.__reactViewTransition===u&&(l.__reactViewTransition=null);try{if(typeof e==`object`&&e)switch(e.name){case`InvalidStateError`:(e.message===`View transition was skipped because document visibility state is hidden.`||e.message===`Skipping view transition because document visibility state has become hidden.`||e.message===`Skipping view transition because viewport size changed.`||e.message===`Transition was aborted because of invalid state`)&&(e=null)}e!==null&&c(e)}finally{r(),i(),o()}}),u.finished.finally(function(){for(var e=0;e<d.length;e++)d[e].cancel();l.__reactViewTransition===u&&(l.__reactViewTransition=null),s()}),u}catch{return r(),i(),o(),null}}function Pp(e,t){this._scope=document.documentElement,this._selector=`::view-transition-`+e+`(`+t+`)`}Pp.prototype.animate=function(e,t){return t=typeof t==`number`?{duration:t}:D({},t),t.pseudoElement=this._selector,this._scope.animate(e,t)},Pp.prototype.getAnimations=function(){for(var e=this._scope,t=this._selector,n=e.getAnimations({subtree:!0}),r=[],i=0;i<n.length;i++){var a=n[i].effect;a!==null&&a.target===e&&a.pseudoElement===t&&r.push(n[i])}return r},Pp.prototype.getComputedStyle=function(){return getComputedStyle(this._scope,this._selector)};function Fp(e){return{name:e,group:new Pp(`group`,e),imagePair:new Pp(`image-pair`,e),old:new Pp(`old`,e),new:new Pp(`new`,e)}}function Ip(e){this._fragmentFiber=e,this._observers=this._eventListeners=null}Ip.prototype.addEventListener=function(e,t,n){var r=null,i=null;if(!(n!=null&&typeof n!=`boolean`&&(r=n.signal||null,r!==null&&r.aborted))){this._eventListeners===null&&(this._eventListeners=[]);var a=this._eventListeners;if(Vp(a,e,t,n)===-1){var o=this,s=t;n!=null&&typeof n!=`boolean`&&!0===n.once&&(s=function(r){o.removeEventListener(e,t,n),typeof t==`function`?t.call(this,r):t.handleEvent(r)}),r!==null&&(i=o.removeEventListener.bind(o,e,t,n),r.addEventListener(`abort`,i,{once:!0}),i=r.removeEventListener.bind(r,`abort`,i)),r=zp(n),a.push({type:e,listener:t,optionsOrUseCapture:n,attachedListener:s,cleanup:i}),h(this._fragmentFiber.child,!1,Lp,e,s,r)}this._eventListeners=a}};function Lp(e,t,n,r){return b(e).addEventListener(t,n,r),!1}Ip.prototype.removeEventListener=function(e,t,n){var r=this._eventListeners;if(r!==null&&(t=Vp(r,e,t,n),t!==-1)){var i=r[t];n=i.attachedListener;var a=i.cleanup;i=zp(i.optionsOrUseCapture),h(this._fragmentFiber.child,!1,Rp,e,n,i),r.splice(t,1),a!==null&&a()}};function Rp(e,t,n,r){return b(e).removeEventListener(t,n,r),!1}function zp(e){return e!=null&&typeof e!=`boolean`&&(!0===e.once||e.signal instanceof AbortSignal)?{capture:e.capture,passive:e.passive}:e}function Bp(e){return e==null?`c=0`:typeof e==`boolean`?`c=`+(e?`1`:`0`):`c=`+(e.capture?`1`:`0`)}function Vp(e,t,n,r){if(e.length===0)return-1;r=Bp(r);for(var i=0;i<e.length;i++){var a=e[i];if(a.type===t&&a.listener===n&&Bp(a.optionsOrUseCapture)===r)return i}return-1}Ip.prototype.dispatchEvent=function(e){var t=g(this._fragmentFiber);if(t===null)return!0;t=b(t);var n=this._eventListeners;if(n!==null&&0<n.length||!e.bubbles){var r=t.nodeType===9?t.createComment(``):document.createTextNode(``);if(n)for(var i=0;i<n.length;i++){var a=n[i];r.addEventListener(a.type,a.attachedListener,zp(a.optionsOrUseCapture))}if(t.appendChild(r),e=r.dispatchEvent(e),n)for(i=0;i<n.length;i++)a=n[i],r.removeEventListener(a.type,a.attachedListener,zp(a.optionsOrUseCapture));return t.removeChild(r),e}return t.dispatchEvent(e)},Ip.prototype.focus=function(e){h(this._fragmentFiber.child,!0,Hp,e,void 0,void 0)};function Hp(e,t){return e.tag!==6&&(e=b(e),mm(e,t))}Ip.prototype.focusLast=function(e){var t=[];h(this._fragmentFiber.child,!0,Up,t,void 0,void 0);for(var n=t.length-1;0<=n&&!Hp(t[n],e);n--);};function Up(e,t){return t.push(e),!1}Ip.prototype.blur=function(){var e=g(this._fragmentFiber);e!==null&&(e=b(e),e=up(e).activeElement,e!==null&&h(this._fragmentFiber.child,!1,Wp,e,void 0,void 0))};function Wp(e,t){return e.tag!==6&&(e=b(e),e===t||e.contains(t)?(t.blur(),!0):!1)}Ip.prototype.observeUsing=function(e){this._observers===null&&(this._observers=new Set),this._observers.add(e),h(this._fragmentFiber.child,!1,Gp,e,void 0,void 0)};function Gp(e,t){return e.tag===6||(e=b(e),t.observe(e)),!1}Ip.prototype.unobserveUsing=function(e){var t=this._observers;if(t!==null&&t.has(e)){t.delete(e),h(this._fragmentFiber.child,!1,Kp,e,void 0,void 0);for(var n=t=0;n<qp.length;n++){var r=qp[n];r.fragmentInstance===this&&r.observer===e?e.unobserve(r.instance):qp[t++]=r}qp.length=t}};function Kp(e,t){return e.tag===6||(e=b(e),t.unobserve(e)),!1}var qp=[],Jp=!1;function Yp(e,t,n){qp.push({fragmentInstance:e,observer:t,instance:n}),Jp||(Jp=!0,hm(function(){Jp=!1;var e=qp;qp=[];for(var t=0;t<e.length;t++){var n=e[t];n.observer.unobserve(n.instance)}}))}Ip.prototype.getClientRects=function(){var e=[];return h(this._fragmentFiber.child,!1,Xp,e,void 0,void 0),e};function Xp(e,t){if(e.tag===6){e=e.stateNode;var n=e.ownerDocument.createRange();n.selectNodeContents(e),t.push.apply(t,n.getClientRects())}else e=b(e),t.push.apply(t,e.getClientRects());return!1}Ip.prototype.getRootNode=function(e){var t=g(this._fragmentFiber);return t===null?this:b(t).getRootNode(e)},Ip.prototype.compareDocumentPosition=function(e){var t=g(this._fragmentFiber);if(t===null)return Node.DOCUMENT_POSITION_DISCONNECTED;var n=[];h(this._fragmentFiber.child,!1,Up,n,void 0,void 0);var r=b(t);if(n.length===0){if(n=r,_(this._fragmentFiber)){e:{for(t=this._fragmentFiber.return;t!==null;){if(t.tag===4){t=t.stateNode.containerInfo;break e}if(t.tag===3||t.tag===5||t.tag===27)break;t=t.return}t=null}t!=null&&(n=t)}t=this._fragmentFiber;var i=r=n.compareDocumentPosition(e);return n===e?i=Node.DOCUMENT_POSITION_CONTAINS:r&Node.DOCUMENT_POSITION_CONTAINED_BY&&(n=v(t)[1],n===null?i=Node.DOCUMENT_POSITION_PRECEDING:(e=b(n).compareDocumentPosition(e),i=e===0||e&Node.DOCUMENT_POSITION_FOLLOWING?Node.DOCUMENT_POSITION_FOLLOWING:Node.DOCUMENT_POSITION_PRECEDING)),i|=Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC}t=b(n[0]),i=b(n[n.length-1]);var a=_(this._fragmentFiber)?t.parentElement:r;if(a==null)return Node.DOCUMENT_POSITION_DISCONNECTED;r=a.compareDocumentPosition(t)&Node.DOCUMENT_POSITION_CONTAINED_BY,a=a.compareDocumentPosition(i)&Node.DOCUMENT_POSITION_CONTAINED_BY;var o=t.compareDocumentPosition(e),s=i.compareDocumentPosition(e),c=o&Node.DOCUMENT_POSITION_CONTAINED_BY||s&Node.DOCUMENT_POSITION_CONTAINED_BY;return s=r&&a&&o&Node.DOCUMENT_POSITION_FOLLOWING&&s&Node.DOCUMENT_POSITION_PRECEDING,t=r&&t===e||a&&i===e||c||s?Node.DOCUMENT_POSITION_CONTAINED_BY:!r&&t===e||!a&&i===e?Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC:o,t&Node.DOCUMENT_POSITION_DISCONNECTED||t&Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC||Zp(t,this._fragmentFiber,n[0],n[n.length-1],e)?t:Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC};function Zp(e,t,n,r,i){var a=Tt(i);if(e&Node.DOCUMENT_POSITION_CONTAINED_BY){if(n=!!a)e:{for(;a!==null;){if(a.tag===7&&(a===t||a.alternate===t)){n=!0;break e}a=a.return}n=!1}return n}if(e&Node.DOCUMENT_POSITION_CONTAINS){if(a===null)return a=i.ownerDocument,i===a||i===a.documentElement||i===a.body;e:{for(a=t,t=g(t);a!==null;){if(!(a.tag!==5&&a.tag!==3&&a.tag!==27||a!==t&&a.alternate!==t)){a=!0;break e}a=a.return}a=!1}return a}return e&Node.DOCUMENT_POSITION_PRECEDING?((t=!!a)&&!(t=a===n)&&(t=E(n,a,T),t===null?t=!1:(h(t,!0,C,a,n),a=x,x=null,t=a!==null)),t):e&Node.DOCUMENT_POSITION_FOLLOWING?((t=!!a)&&!(t=a===r)&&(t=E(r,a,T),t===null?t=!1:(h(t,!0,w,a,r),a=x,S=x=null,t=a!==null)),t):!1}function Qp(e,t){var n=e.ownerDocument.createRange();n.selectNodeContents(e),e=n.getBoundingClientRect(),window.scrollTo(window.scrollX+e.left,t?window.scrollY+e.top:window.scrollY+e.bottom-window.innerHeight)}Ip.prototype.scrollIntoView=function(e){if(typeof e==`object`)throw Error(o(566));var t=[];h(this._fragmentFiber.child,!1,Up,t,void 0,void 0);var n=!1!==e;if(t.length===0){var r=v(this._fragmentFiber);if(r=n?r[1]||r[0]||g(this._fragmentFiber):r[0]||r[1],r===null)return;if(r.tag===6){e=b(r),Qp(e,n);return}if(r=b(r),r.nodeType!==9){if(r.nodeType===11){n=`host`in r?r.host:null,n!==null&&n.scrollIntoView(e);return}r.scrollIntoView(e)}}for(r=n?t.length-1:0;r!==(n?-1:t.length);){var i=t[r];i.tag===6?(i=b(i),Qp(i,n)):b(i).scrollIntoView(e),r+=n?-1:1}};function $p(e,t){return e=b(e),em(e,t),!1}function em(e,t){e.reactFragments??=new Set,e.reactFragments.add(t)}function tm(e,t){var n=t._eventListeners;if(n!==null)for(var r=0;r<n.length;r++){var i=n[r];e.addEventListener(i.type,i.attachedListener,zp(i.optionsOrUseCapture))}e.nodeType!==3&&(n=t._observers,n!==null&&n.forEach(function(n){for(var r=0,i=0;i<qp.length;i++){var a=qp[i];(a.fragmentInstance!==t||a.observer!==n||a.instance!==e)&&(qp[r++]=a)}qp.length=r,n.observe(e)}),em(e,t))}function nm(e,t){var n=t._eventListeners;if(n!==null)for(var r=0;r<n.length;r++){var i=n[r];e.removeEventListener(i.type,i.attachedListener,zp(i.optionsOrUseCapture))}e.nodeType!==3&&(n=t._observers,n!==null&&n.forEach(function(n){typeof n.rootMargin==`string`?Yp(t,n,e):n.unobserve(e)}),e.reactFragments!=null&&e.reactFragments.delete(t))}function rm(e){var t=e.firstChild;for(t&&t.nodeType===10&&(t=t.nextSibling);t;){var n=t;switch(t=t.nextSibling,n.nodeName){case`HTML`:case`HEAD`:case`BODY`:rm(n),wt(n);continue;case`SCRIPT`:case`STYLE`:continue;case`LINK`:if(n.rel.toLowerCase()===`stylesheet`)continue}e.removeChild(n)}}function im(e,t,n,r){for(;e.nodeType===1;){var i=n;if(e.nodeName.toLowerCase()!==t.toLowerCase()){if(!r&&(e.nodeName!==`INPUT`||e.type!==`hidden`))break}else if(!r){if(t===`input`&&e.type===`hidden`){var a=i.name==null?null:``+i.name;if(i.type===`hidden`&&e.getAttribute(`name`)===a)return e}else return e}else if(!e[St])switch(t){case`meta`:if(!e.hasAttribute(`itemprop`))break;return e;case`link`:if(a=e.getAttribute(`rel`),a===`stylesheet`&&e.hasAttribute(`data-precedence`)||a!==i.rel||e.getAttribute(`href`)!==(i.href==null||i.href===``?null:i.href)||e.getAttribute(`crossorigin`)!==(i.crossOrigin==null?null:i.crossOrigin)||e.getAttribute(`title`)!==(i.title==null?null:i.title))break;return e;case`style`:if(e.hasAttribute(`data-precedence`))break;return e;case`script`:if(a=e.getAttribute(`src`),(a!==(i.src==null?null:i.src)||e.getAttribute(`type`)!==(i.type==null?null:i.type)||e.getAttribute(`crossorigin`)!==(i.crossOrigin==null?null:i.crossOrigin))&&a&&e.hasAttribute(`async`)&&!e.hasAttribute(`itemprop`))break;return e;default:return e}if(e=um(e.nextSibling),e===null)break}return null}function am(e,t,n){if(t===``)return null;for(;e.nodeType!==3;)if((e.nodeType!==1||e.nodeName!==`INPUT`||e.type!==`hidden`)&&!n||(e=um(e.nextSibling),e===null))return null;return e}function om(e,t){for(;e.nodeType!==8;)if((e.nodeType!==1||e.nodeName!==`INPUT`||e.type!==`hidden`)&&!t||(e=um(e.nextSibling),e===null))return null;return e}function sm(e){return e.data===`$?`||e.data===`$~`}function cm(e){return e.data===`$!`||e.data===`$?`&&e.ownerDocument.readyState!==`loading`}function lm(e,t){var n=e.ownerDocument;if(e.data===`$~`)e._reactRetry=t;else if(e.data!==`$?`||n.readyState!==`loading`)t();else{var r=function(){t(),n.removeEventListener(`DOMContentLoaded`,r)};n.addEventListener(`DOMContentLoaded`,r),e._reactRetry=r}}function um(e){for(;e!=null;e=e.nextSibling){var t=e.nodeType;if(t===1||t===3)break;if(t===8){if(t=e.data,t===`$`||t===`$!`||t===`$?`||t===`$~`||t===`&`||t===`F!`||t===`F`)break;if(t===`/$`||t===`/&`)return null}}return e}var dm=null;function fm(e){e=e.nextSibling;for(var t=0;e;){if(e.nodeType===8){var n=e.data;if(n===`/$`||n===`/&`){if(t===0)return um(e.nextSibling);t--}else n!==`$`&&n!==`$!`&&n!==`$?`&&n!==`$~`&&n!==`&`||t++}e=e.nextSibling}return null}function pm(e){e=e.previousSibling;for(var t=0;e;){if(e.nodeType===8){var n=e.data;if(n===`$`||n===`$!`||n===`$?`||n===`$~`||n===`&`){if(t===0)return e;t--}else n!==`/$`&&n!==`/&`||t++}e=e.previousSibling}return null}function mm(e,t){function n(){r=!0}if(e.ownerDocument.activeElement===e)return!0;var r=!1;try{e.ownerDocument.addEventListener(`focus`,n,!0),(e.focus||HTMLElement.prototype.focus).call(e,t)}finally{e.ownerDocument.removeEventListener(`focus`,n,!0)}return r}function hm(e){bp(function(){bp(function(t){return e(t)})})}function gm(e,t,n){switch(t=up(n),e){case`html`:if(e=t.documentElement,!e)throw Error(o(452));return e;case`head`:if(e=t.head,!e)throw Error(o(453));return e;case`body`:if(e=t.body,!e)throw Error(o(454));return e;default:throw Error(o(451))}}function _m(e,t,n){for(var r in n){var i=n[r];n.hasOwnProperty(r)&&i!=null&&tp(e,t,r,null,ip,i)}n.dangerouslySetInnerHTML!=null&&(e.textContent=``),e.onclick===fn&&(e.onclick=null),wt(e)}function vm(e){for(var t=e.attributes;t.length;)e.removeAttributeNode(t[0]);wt(e)}var ym=new Map,bm=new Set;function xm(e){if(typeof e.getRootNode==`function`){var t=e.getRootNode();if(t.nodeType===9||t.nodeType===11)return t}return e.nodeType===9?e:e.ownerDocument}var Sm=H.d;H.d={f:Cm,r:wm,D:Dm,C:Om,L:km,m:Am,X:Mm,S:jm,M:Nm};function Cm(){var e=Sm.f(),t=Ld();return e||t}function wm(e){var t=Et(e);t!==null&&t.tag===5&&t.type===`form`?qs(t):Sm.r(e)}var Tm=typeof document>`u`?null:document;function Em(e,t,n){var r=Tm;if(r&&typeof t==`string`&&t){var i=Xt(t);i=`link[rel="`+e+`"][href="`+i+`"]`,typeof n==`string`&&(i+=`[crossorigin="`+n+`"]`),bm.has(i)||(bm.add(i),e={rel:e,crossOrigin:n,href:t},r.querySelector(i)===null&&(t=r.createElement(`link`),rp(t,`link`,e),kt(t),r.head.appendChild(t)))}}function Dm(e){Sm.D(e),Em(`dns-prefetch`,e,null)}function Om(e,t){Sm.C(e,t),Em(`preconnect`,e,t)}function km(e,t,n){Sm.L(e,t,n);var r=Tm;if(r&&e&&t){var i=`link[rel="preload"][as="`+Xt(t)+`"]`;t===`image`&&n&&n.imageSrcSet?(i+=`[imagesrcset="`+Xt(n.imageSrcSet)+`"]`,typeof n.imageSizes==`string`&&(i+=`[imagesizes="`+Xt(n.imageSizes)+`"]`)):i+=`[href="`+Xt(e)+`"]`;var a=i;switch(t){case`style`:a=Fm(e);break;case`script`:a=zm(e)}if(!(ym.has(a)||(e=D({rel:`preload`,href:t===`image`&&n&&n.imageSrcSet?void 0:e,as:t},n),ym.set(a,e),r.querySelector(i)!==null||t===`style`&&r.querySelector(Im(a))||t===`script`&&r.querySelector(Bm(a))))){var o=r.createElement(`link`);rp(o,`link`,e),t===`style`&&(o[Ct]=!0,o.onload=o.onerror=function(){At(o)}),kt(o),r.head.appendChild(o)}}}function Am(e,t){Sm.m(e,t);var n=Tm;if(n&&e){var r=t&&typeof t.as==`string`?t.as:`script`,i=`link[rel="modulepreload"][as="`+Xt(r)+`"][href="`+Xt(e)+`"]`,a=i;switch(r){case`audioworklet`:case`paintworklet`:case`serviceworker`:case`sharedworker`:case`worker`:case`script`:a=zm(e)}if(!ym.has(a)&&(e=D({rel:`modulepreload`,href:e},t),ym.set(a,e),n.querySelector(i)===null)){switch(r){case`audioworklet`:case`paintworklet`:case`serviceworker`:case`sharedworker`:case`worker`:case`script`:if(n.querySelector(Bm(a)))return}r=n.createElement(`link`),rp(r,`link`,e),kt(r),n.head.appendChild(r)}}}function jm(e,t,n){Sm.S(e,t,n);var r=Tm;if(r&&e){var i=Ot(r).hoistableStyles,a=Fm(e);t||=`default`;var o=i.get(a);if(!o){var s={loading:0,preload:null};if(o=r.querySelector(Im(a)))s.loading=5;else{e=D({rel:`stylesheet`,href:e,"data-precedence":t},n),(n=ym.get(a))&&Um(e,n);var c=o=r.createElement(`link`);kt(c),rp(c,`link`,e),c._p=new Promise(function(e,t){c.onload=e,c.onerror=t}),c.addEventListener(`load`,function(){s.loading|=1}),c.addEventListener(`error`,function(){s.loading|=2}),s.loading|=4,Hm(o,t,r)}o={type:`stylesheet`,instance:o,count:1,state:s},i.set(a,o)}}}function Mm(e,t){Sm.X(e,t);var n=Tm;if(n&&e){var r=Ot(n).hoistableScripts,i=zm(e),a=r.get(i);a||(a=n.querySelector(Bm(i)),a||(e=D({src:e,async:!0},t),(t=ym.get(i))&&Wm(e,t),a=n.createElement(`script`),kt(a),rp(a,`link`,e),n.head.appendChild(a)),a={type:`script`,instance:a,count:1,state:null},r.set(i,a))}}function Nm(e,t){Sm.M(e,t);var n=Tm;if(n&&e){var r=Ot(n).hoistableScripts,i=zm(e),a=r.get(i);a||(a=n.querySelector(Bm(i)),a||(e=D({src:e,async:!0,type:`module`},t),(t=ym.get(i))&&Wm(e,t),a=n.createElement(`script`),kt(a),rp(a,`link`,e),n.head.appendChild(a)),a={type:`script`,instance:a,count:1,state:null},r.set(i,a))}}function Pm(e,t,n,r){var i=(i=ve.current)?xm(i):null;if(!i)throw Error(o(446));switch(e){case`meta`:case`title`:return null;case`style`:return typeof n.precedence==`string`&&typeof n.href==`string`?(n=Fm(n.href),t=Ot(i).hoistableStyles,r=t.get(n),r||(r={type:`style`,instance:null,count:0,state:null},t.set(n,r)),r):{type:`void`,instance:null,count:0,state:null};case`link`:if(n.rel===`stylesheet`&&typeof n.href==`string`&&typeof n.precedence==`string`){e=Fm(n.href);var a=Ot(i).hoistableStyles,s=a.get(e);if(s||(i=i.ownerDocument||i,s={type:`stylesheet`,instance:null,count:0,state:{loading:0,preload:null}},a.set(e,s),(a=i.querySelector(Im(e)))?a._p||(s.instance=a,s.state.loading=5):(a=ym.get(e),a||(a={rel:`preload`,as:`style`,href:n.href,crossOrigin:n.crossOrigin,integrity:n.integrity,media:n.media,hrefLang:n.hrefLang,referrerPolicy:n.referrerPolicy},ym.set(e,a)),Rm(i,e,a,s.state))),t&&r===null)throw Error(o(528,``));return s}if(t&&r!==null)throw Error(o(529,``));return null;case`script`:return t=n.async,n=n.src,typeof n==`string`&&t&&typeof t!=`function`&&typeof t!=`symbol`?(n=zm(n),t=Ot(i).hoistableScripts,r=t.get(n),r||(r={type:`script`,instance:null,count:0,state:null},t.set(n,r)),r):{type:`void`,instance:null,count:0,state:null};default:throw Error(o(444,e))}}function Fm(e){return`href="`+Xt(e)+`"`}function Im(e){return`link[rel="stylesheet"][`+e+`]`}function Lm(e){return D({},e,{"data-precedence":e.precedence,precedence:null})}function Rm(e,t,n,r){if(t=e.querySelector(`link[rel="preload"][as="style"][`+t+`]`)){if(!0!==t[Ct]){r.loading=1;return}}else t=e.createElement(`link`),t[Ct]=!0,t.onload=t.onerror=At.bind(null,t),rp(t,`link`,n),kt(t),e.head.appendChild(t);r.preload=t,t.addEventListener(`load`,function(){return r.loading|=1}),t.addEventListener(`error`,function(){return r.loading|=2})}function zm(e){return`[src="`+Xt(e)+`"]`}function Bm(e){return`script[async]`+e}function Vm(e,t,n){if(t.count++,t.instance===null)switch(t.type){case`style`:var r=e.querySelector(`style[data-href~="`+Xt(n.href)+`"]`);if(r)return t.instance=r,kt(r),r;var i=D({},n,{"data-href":n.href,"data-precedence":n.precedence,href:null,precedence:null});return r=(e.ownerDocument||e).createElement(`style`),kt(r),rp(r,`style`,i),Hm(r,n.precedence,e),t.instance=r;case`stylesheet`:i=Fm(n.href);var a=e.querySelector(Im(i));if(a)return t.state.loading|=4,t.instance=a,kt(a),a;r=Lm(n),(i=ym.get(i))&&Um(r,i),a=(e.ownerDocument||e).createElement(`link`),kt(a);var s=a;return s._p=new Promise(function(e,t){s.onload=e,s.onerror=t}),rp(a,`link`,r),t.state.loading|=4,Hm(a,n.precedence,e),t.instance=a;case`script`:return a=zm(n.src),(i=e.querySelector(Bm(a)))?(t.instance=i,kt(i),i):(r=n,(i=ym.get(a))&&(r=D({},n),Wm(r,i)),e=e.ownerDocument||e,i=e.createElement(`script`),kt(i),rp(i,`link`,r),e.head.appendChild(i),t.instance=i);case`void`:return null;default:throw Error(o(443,t.type))}else t.type===`stylesheet`&&!(t.state.loading&4)&&(r=t.instance,t.state.loading|=4,Hm(r,n.precedence,e));return t.instance}function Hm(e,t,n){for(var r=n.querySelectorAll(`link[rel="stylesheet"][data-precedence],style[data-precedence]`),i=r.length?r[r.length-1]:null,a=i,o=0;o<r.length;o++){var s=r[o];if(s.dataset.precedence===t)a=s;else if(a!==i)break}a?a.parentNode.insertBefore(e,a.nextSibling):(t=n.nodeType===9?n.head:n,t.insertBefore(e,t.firstChild))}function Um(e,t){e.crossOrigin??=t.crossOrigin,e.referrerPolicy??=t.referrerPolicy,e.title??=t.title}function Wm(e,t){e.crossOrigin??=t.crossOrigin,e.referrerPolicy??=t.referrerPolicy,e.integrity??=t.integrity}var Gm=null;function Km(e,t,n){if(Gm===null){var r=new Map,i=Gm=new Map;i.set(n,r)}else i=Gm,r=i.get(n),r||(r=new Map,i.set(n,r));if(r.has(e))return r;for(r.set(e,null),n=n.getElementsByTagName(e),i=0;i<n.length;i++){var a=n[i];if(!(a[St]||a[ht]||e===`link`&&a.getAttribute(`rel`)===`stylesheet`)&&a.namespaceURI!==`http://www.w3.org/2000/svg`){var o=a.getAttribute(t)||``;o=e+o;var s=r.get(o);s?s.push(a):r.set(o,[a])}}return r}function qm(e,t,n){e=e.ownerDocument||e,e.head.insertBefore(n,t===`title`?e.querySelector(`head > title`):null)}function Jm(e,t,n){if(n===1||t.itemProp!=null)return!1;switch(e){case`meta`:case`title`:return!0;case`style`:if(typeof t.precedence!=`string`||typeof t.href!=`string`||t.href===``)break;return!0;case`link`:if(typeof t.rel!=`string`||typeof t.href!=`string`||t.href===``||t.onLoad||t.onError)break;return t.rel!==`stylesheet`||(e=t.disabled,typeof t.precedence==`string`&&e==null);case`script`:if(t.async&&typeof t.async!=`function`&&typeof t.async!=`symbol`&&!t.onLoad&&!t.onError&&t.src&&typeof t.src==`string`)return!0}return!1}function Ym(e,t){return e===`img`&&t.src!=null&&t.src!==``&&t.onLoad==null&&t.loading!==`lazy`}function Xm(e){return!(e.type===`stylesheet`&&!(e.state.loading&3))}function Zm(e){return(e.width||100)*(e.height||100)*(typeof devicePixelRatio==`number`?devicePixelRatio:1)*.25}function Qm(e,t){typeof t.decode==`function`&&(e.imgCount++,t.complete||(e.imgBytes+=Zm(t),e.suspenseyImages.push(t)),e=ih.bind(e),t.decode().then(e,e))}function $m(e,t,n,r){if(n.type===`stylesheet`&&(typeof r.media!=`string`||!1!==matchMedia(r.media).matches)&&!(n.state.loading&4)){if(n.instance===null){var i=Fm(r.href),a=t.querySelector(Im(i));if(a){t=a._p,typeof t==`object`&&t&&typeof t.then==`function`&&(e.count++,e=rh.bind(e),t.then(e,e)),n.state.loading|=4,n.instance=a,kt(a);return}a=t.ownerDocument||t,r=Lm(r),(i=ym.get(i))&&Um(r,i),a=a.createElement(`link`),kt(a);var o=a;o._p=new Promise(function(e,t){o.onload=e,o.onerror=t}),rp(a,`link`,r),n.instance=a}e.stylesheets===null&&(e.stylesheets=new Map),e.stylesheets.set(n,t),(t=n.state.preload)&&!(n.state.loading&3)&&(e.count++,n=rh.bind(e),t.addEventListener(`load`,n),t.addEventListener(`error`,n))}}var eh=0;function th(e,t){return e.stylesheets&&e.count===0&&oh(e,e.stylesheets),0<e.count||0<e.imgCount?function(n){var r=setTimeout(function(){if(e.stylesheets&&oh(e,e.stylesheets),e.unsuspend){var t=e.unsuspend;e.unsuspend=null,t()}},6e4+t);0<e.imgBytes&&eh===0&&(eh=62500*sp());var i=setTimeout(function(){if(e.waitingForImages=!1,e.count===0&&(e.stylesheets&&oh(e,e.stylesheets),e.unsuspend)){var t=e.unsuspend;e.unsuspend=null,t()}},(e.imgBytes>eh?50:800)+t);return e.unsuspend=n,function(){e.unsuspend=null,clearTimeout(r),clearTimeout(i)}}:null}function nh(e){if(e.count===0&&(e.imgCount===0||!e.waitingForImages)){if(e.stylesheets)oh(e,e.stylesheets);else if(e.unsuspend){var t=e.unsuspend;e.unsuspend=null,t()}}}function rh(){this.count--,nh(this)}function ih(){this.imgCount--,nh(this)}var ah=null;function oh(e,t){e.stylesheets=null,e.unsuspend!==null&&(e.count++,ah=new Map,t.forEach(sh,e),ah=null,rh.call(e))}function sh(e,t){if(!(t.state.loading&4)){var n=ah.get(e);if(n)var r=n.get(null);else{n=new Map,ah.set(e,n);for(var i=e.querySelectorAll(`link[data-precedence],style[data-precedence]`),a=0;a<i.length;a++){var o=i[a];(o.nodeName===`LINK`||o.getAttribute(`media`)!==`not all`)&&(n.set(o.dataset.precedence,o),r=o)}r&&n.set(null,r)}i=t.instance,o=i.getAttribute(`data-precedence`),a=n.get(o)||r,a===r&&n.set(null,i),n.set(o,i),this.count++,r=rh.bind(this),i.addEventListener(`load`,r),i.addEventListener(`error`,r),a?a.parentNode.insertBefore(i,a.nextSibling):(e=e.nodeType===9?e.head:e,e.insertBefore(i,e.firstChild)),t.state.loading|=4}}var ch={$$typeof:P,Provider:null,Consumer:null,_currentValue:ue,_currentValue2:ue,_threadCount:0};function lh(e,t,n,r,i,a,o,s,c){this.tag=1,this.containerInfo=e,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=it(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=it(0),this.hiddenUpdates=it(null),this.identifierPrefix=r,this.onUncaughtError=i,this.onCaughtError=a,this.onRecoverableError=o,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=c,this.transitionTypes=null,this.incompleteTransitions=new Map}function uh(e,t,n,r,i,a,o,s,c,l,u,d){return e=new lh(e,t,n,o,c,l,u,d,s),t=1,!0===a&&(t|=24),a=Ci(3,null,null,t),e.current=a,a.stateNode=e,t=Ca(),t.refCount++,e.pooledCache=t,t.refCount++,a.memoizedState={element:r,isDehydrated:n,cache:t},X(a),e}function dh(e){return e?e=xi:xi}function fh(e,t,n,r,i,a){i=dh(i),r.context===null?r.context=i:r.pendingContext=i,r=oo(t),r.payload={element:n},a=a===void 0?null:a,a!==null&&(r.callback=a),n=so(e,r,t),n!==null&&(Md(n,e,t),co(n,e,t))}function ph(e,t){if(e=e.memoizedState,e!==null&&e.dehydrated!==null){var n=e.retryLane;e.retryLane=n!==0&&n<t?n:t}}function mh(e,t){ph(e,t),(e=e.alternate)&&ph(e,t)}function hh(e){if(e.tag===13||e.tag===31){var t=vi(e,67108864);t!==null&&Md(t,e,67108864),mh(e,67108864)}}function gh(e){if(e.tag===13||e.tag===31){var t=kd();t=ut(t);var n=vi(e,t);n!==null&&Md(n,e,t),mh(e,t)}}var _h=!0;function vh(e,t,n,r){var i=V.T;V.T=null;var a=H.p;try{H.p=2,bh(e,t,n,r)}finally{H.p=a,V.T=i}}function yh(e,t,n,r){var i=V.T;V.T=null;var a=H.p;try{H.p=8,bh(e,t,n,r)}finally{H.p=a,V.T=i}}function bh(e,t,n,r){if(_h){var i=xh(r);if(i===null)Kf(e,t,r,Sh,n),Nh(e,r);else if(Fh(i,e,t,n,r))r.stopPropagation();else if(Nh(e,r),t&4&&-1<Mh.indexOf(e)){for(;i!==null;){var a=Et(i);if(a!==null)switch(a.tag){case 3:if(a=a.stateNode,a.current.memoizedState.isDehydrated){var o=Qe(a.pendingLanes);if(o!==0){var s=a;for(s.pendingLanes|=2,s.entangledLanes|=2;o;){var c=1<<31-Ge(o);s.entanglements[1]|=c,o&=~c}Tf(a),!(qu&6)&&(md=Pe()+500,Ef(0,!1))}}break;case 31:case 13:s=vi(a,2),s!==null&&Md(s,a,2),Ld(),mh(a,2)}if(a=xh(r),a===null&&Kf(e,t,r,Sh,n),a===i)break;i=a}i!==null&&r.stopPropagation()}else Kf(e,t,r,null,n)}}function xh(e){return e=mn(e),Ch(e)}var Sh=null;function Ch(e){if(Sh=null,e=Tt(e),e!==null){var t=l(e);if(t===null)e=null;else{var n=t.tag;if(n===13){if(e=u(t),e!==null)return e;e=null}else if(n===31){if(e=d(t),e!==null)return e;e=null}else if(n===3){if(t.stateNode.current.memoizedState.isDehydrated)return t.tag===3?t.stateNode.containerInfo:null;e=null}else t!==e&&(e=null)}}return Sh=e,null}function wh(e){switch(e){case`beforetoggle`:case`cancel`:case`click`:case`close`:case`contextmenu`:case`copy`:case`cut`:case`auxclick`:case`dblclick`:case`dragend`:case`dragstart`:case`drop`:case`focusin`:case`focusout`:case`input`:case`invalid`:case`keydown`:case`keypress`:case`keyup`:case`mousedown`:case`mouseup`:case`paste`:case`pause`:case`play`:case`pointercancel`:case`pointerdown`:case`pointerup`:case`ratechange`:case`reset`:case`seeked`:case`submit`:case`toggle`:case`touchcancel`:case`touchend`:case`touchstart`:case`volumechange`:case`change`:case`selectionchange`:case`textInput`:case`compositionstart`:case`compositionend`:case`compositionupdate`:case`beforeblur`:case`afterblur`:case`beforeinput`:case`blur`:case`fullscreenchange`:case`fullscreenerror`:case`focus`:case`hashchange`:case`popstate`:case`select`:case`selectstart`:return 2;case`drag`:case`dragenter`:case`dragexit`:case`dragleave`:case`dragover`:case`mousemove`:case`mouseout`:case`mouseover`:case`pointermove`:case`pointerout`:case`pointerover`:case`resize`:case`scroll`:case`touchmove`:case`wheel`:case`mouseenter`:case`mouseleave`:case`pointerenter`:case`pointerleave`:return 8;case`message`:switch(Fe()){case Ie:return 2;case Le:return 8;case G:case Re:return 32;case ze:return 268435456;default:return 32}default:return 32}}var Th=!1,Eh=null,Dh=null,Oh=null,kh=new Map,Ah=new Map,jh=[],Mh=`mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset`.split(` `);function Nh(e,t){switch(e){case`focusin`:case`focusout`:Eh=null;break;case`dragenter`:case`dragleave`:Dh=null;break;case`mouseover`:case`mouseout`:Oh=null;break;case`pointerover`:case`pointerout`:kh.delete(t.pointerId);break;case`gotpointercapture`:case`lostpointercapture`:Ah.delete(t.pointerId)}}function Ph(e,t,n,r,i,a){return e===null||e.nativeEvent!==a?(e={blockedOn:t,domEventName:n,eventSystemFlags:r,nativeEvent:a,targetContainers:[i]},t!==null&&(t=Et(t),t!==null&&hh(t)),e):(e.eventSystemFlags|=r,t=e.targetContainers,i!==null&&t.indexOf(i)===-1&&t.push(i),e)}function Fh(e,t,n,r,i){switch(t){case`focusin`:return Eh=Ph(Eh,e,t,n,r,i),!0;case`dragenter`:return Dh=Ph(Dh,e,t,n,r,i),!0;case`mouseover`:return Oh=Ph(Oh,e,t,n,r,i),!0;case`pointerover`:var a=i.pointerId;return kh.set(a,Ph(kh.get(a)||null,e,t,n,r,i)),!0;case`gotpointercapture`:return a=i.pointerId,Ah.set(a,Ph(Ah.get(a)||null,e,t,n,r,i)),!0}return!1}function Ih(e){var t=Tt(e.target);if(t!==null){var n=l(t);if(n!==null){if(t=n.tag,t===13){if(t=u(n),t!==null){e.blockedOn=t,pt(e.priority,function(){gh(n)});return}}else if(t===31){if(t=d(n),t!==null){e.blockedOn=t,pt(e.priority,function(){gh(n)});return}}else if(t===3&&n.stateNode.current.memoizedState.isDehydrated){e.blockedOn=n.tag===3?n.stateNode.containerInfo:null;return}}}e.blockedOn=null}function Lh(e){if(e.blockedOn!==null)return!1;for(var t=e.targetContainers;0<t.length;){var n=xh(e.nativeEvent);if(n===null){n=e.nativeEvent;var r=new n.constructor(n.type,n);pn=r,n.target.dispatchEvent(r),pn=null}else return t=Et(n),t!==null&&hh(t),e.blockedOn=n,!1;t.shift()}return!0}function Rh(e,t,n){Lh(e)&&n.delete(t)}function zh(){Th=!1,Eh!==null&&Lh(Eh)&&(Eh=null),Dh!==null&&Lh(Dh)&&(Dh=null),Oh!==null&&Lh(Oh)&&(Oh=null),kh.forEach(Rh),Ah.forEach(Rh)}function Bh(e,n){e.blockedOn===n&&(e.blockedOn=null,Th||(Th=!0,t.unstable_scheduleCallback(t.unstable_NormalPriority,zh)))}var Vh=null;function Hh(e){Vh!==e&&(Vh=e,t.unstable_scheduleCallback(t.unstable_NormalPriority,function(){Vh===e&&(Vh=null);for(var t=0;t<e.length;t+=3){var n=e[t],r=e[t+1],i=e[t+2];if(typeof r!=`function`){if(Ch(r||n)===null)continue;break}var a=Et(n);a!==null&&(e.splice(t,3),t-=3,Gs(a,{pending:!0,data:i,method:n.method,action:r},r,i))}}))}function Uh(e){function t(t){return Bh(t,e)}Eh!==null&&Bh(Eh,e),Dh!==null&&Bh(Dh,e),Oh!==null&&Bh(Oh,e),kh.forEach(t),Ah.forEach(t);for(var n=0;n<jh.length;n++){var r=jh[n];r.blockedOn===e&&(r.blockedOn=null)}for(;0<jh.length&&(n=jh[0],n.blockedOn===null);)Ih(n),n.blockedOn===null&&jh.shift();if(n=(e.ownerDocument||e).$$reactFormReplay,n!=null)for(r=0;r<n.length;r+=3){var i=n[r],a=n[r+1],o=i[gt]||null;if(typeof a==`function`)o||Hh(n);else if(o){var s=null;if(a&&a.hasAttribute(`formAction`)){if(i=a,o=a[gt]||null)s=o.formAction;else if(Ch(i)!==null)continue}else s=o.action;typeof s==`function`?n[r+1]=s:(n.splice(r,3),r-=3),Hh(n)}}}function Wh(){function e(e){e.canIntercept&&e.info===`react-transition`&&e.intercept({handler:function(){return new Promise(function(e){return i=e})},focusReset:`manual`,scroll:`manual`})}function t(){i!==null&&(i(),i=null),r||setTimeout(n,20)}function n(){if(!r&&!navigation.transition){var e=navigation.currentEntry;e&&e.url!=null&&navigation.navigate(e.url,{state:e.getState(),info:`react-transition`,history:`replace`})}}if(typeof navigation==`object`){var r=!1,i=null;return navigation.addEventListener(`navigate`,e),navigation.addEventListener(`navigatesuccess`,t),navigation.addEventListener(`navigateerror`,t),setTimeout(n,100),function(){r=!0,navigation.removeEventListener(`navigate`,e),navigation.removeEventListener(`navigatesuccess`,t),navigation.removeEventListener(`navigateerror`,t),i!==null&&(i(),i=null)}}}function Gh(e){this._internalRoot=e}Kh.prototype.render=Gh.prototype.render=function(e){var t=this._internalRoot;if(t===null)throw Error(o(409));fh(t.current,kd(),e,t,null,null)},Kh.prototype.unmount=Gh.prototype.unmount=function(){var e=this._internalRoot;if(e!==null){this._internalRoot=null;var t=e.containerInfo;fh(e.current,2,null,e,null,null),Ld(),t[_t]=null}};function Kh(e){this._internalRoot=e}Kh.prototype.unstable_scheduleHydration=function(e){if(e){var t=ft();e={blockedOn:null,target:e,priority:t};for(var n=0;n<jh.length&&t!==0&&t<jh[n].priority;n++);jh.splice(n,0,e),n===0&&Ih(e)}};var qh=n.version;if(qh!==`19.3.1`)throw Error(o(527,qh,`19.3.1`));H.findDOMNode=function(e){var t=e._reactInternals;if(t===void 0)throw typeof e.render==`function`?Error(o(188)):(e=Object.keys(e).join(`,`),Error(o(268,e)));return e=p(t),e=e===null?null:m(e),e=e===null?null:e.stateNode};var Jh={bundleType:0,version:`19.3.1`,rendererPackageName:`react-dom`,currentDispatcherRef:V,reconcilerVersion:`19.3.1`};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<`u`){var Yh=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!Yh.isDisabled&&Yh.supportsFiber)try{He=Yh.inject(Jh),Ue=Yh}catch{}}e.createRoot=function(e,t){if(!c(e))throw Error(o(299));var n=!1,r=``,i=mc,a=hc,s=gc;return t!=null&&(!0===t.unstable_strictMode&&(n=!0),t.identifierPrefix!==void 0&&(r=t.identifierPrefix),t.onUncaughtError!==void 0&&(i=t.onUncaughtError),t.onCaughtError!==void 0&&(a=t.onCaughtError),t.onRecoverableError!==void 0&&(s=t.onRecoverableError)),t=uh(e,1,!1,null,null,n,r,null,i,a,s,Wh),e[_t]=t.current,Wf(e),new Gh(t)}})),l=t(((e,t)=>{function n(){if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<`u`&&typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE==`function`)try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(n)}catch(e){console.error(e)}}n(),t.exports=c()})),u=`-ms-`,d=`-moz-`,f=`-webkit-`,p=`comm`,m=`rule`,h=`decl`,g=`@import`,_=`@namespace`,v=`@keyframes`,y=`@layer`,b=Math.abs,x=String.fromCharCode,S=Object.assign;function C(e,t){return O(e,0)^45?(((t<<2^O(e,0))<<2^O(e,1))<<2^O(e,2))<<2^O(e,3):0}function w(e){return e.trim()}function T(e,t){return(e=t.exec(e))?e[0]:e}function E(e,t,n){return e.replace(t,n)}function D(e,t,n){return e.indexOf(t,n)}function O(e,t){return e.charCodeAt(t)|0}function k(e,t,n){return e.slice(t,n)}function A(e){return e.length}function j(e){return e.length}function M(e,t){return t.push(e),e}function ee(e,t){return e.map(t).join(``)}function N(e,t){return e.filter(function(e){return!T(e,t)})}var P=1,te=1,F=0,I=0,L=0,R=``;function ne(e,t,n,r,i,a,o,s){return{value:e,root:t,parent:n,type:r,props:i,children:a,line:P,column:te,length:o,return:``,siblings:s}}function re(e,t){return S(ne(``,null,null,``,null,null,0,e.siblings),e,{length:-e.length},t)}function ie(e){for(;e.root;)e=re(e.root,{children:[e]});M(e,e.siblings)}function ae(){return L}function oe(){return L=I>0?O(R,--I):0,te--,L===10&&(te=1,P--),L}function z(){return L=I<F?O(R,I++):0,te++,L===10&&(te=1,P++),L}function B(){return O(R,I)}function se(){return I}function ce(e,t){return k(R,e,t)}function le(e){switch(e){case 0:case 9:case 10:case 13:case 32:return 5;case 33:case 43:case 44:case 47:case 62:case 64:case 126:case 59:case 123:case 125:return 4;case 58:return 3;case 34:case 39:case 40:case 91:return 2;case 41:case 93:return 1}return 0}function V(e){return P=te=1,F=A(R=e),I=0,[]}function H(e){return R=``,e}function ue(e){return w(ce(I-1,pe(e===91?e+2:e===40?e+1:e)))}function de(e){for(;(L=B())&&L<33;)z();return le(e)>2||le(L)>3?``:` `}function fe(e,t){for(;--t&&z()&&!(L<48||L>102||L>57&&L<65||L>70&&L<97););return ce(e,se()+(t<6&&B()==32&&z()==32))}function pe(e){for(;z();)switch(L){case e:return I;case 34:case 39:e!==34&&e!==39&&pe(L);break;case 40:e===41&&pe(e);break;case 92:z()}return I}function me(e,t){for(;z()&&e+L!==57&&(e+L!==84||B()!==47););return`/*`+ce(t,I-1)+`*`+x(e===47?e:z())}function he(e){for(;!le(B());)z();return ce(e,I)}function ge(e){return H(_e(``,null,null,null,[``],e=V(e),0,[0],e))}function _e(e,t,n,r,i,a,o,s,c){for(var l=0,u=0,d=o,f=0,p=0,m=0,h=1,g=1,_=1,v=0,y=``,S=i,C=a,w=r,T=y;g;)switch(m=v,v=z()){case 40:if(m!=108&&O(T,d-1)==58){D(T+=E(ue(v),`&`,`&\f`),`&\f`,b(l?s[l-1]:0))!=-1&&(_=-1);break}case 34:case 39:case 91:T+=ue(v);break;case 9:case 10:case 13:case 32:T+=de(m);break;case 92:T+=fe(se()-1,7);continue;case 47:switch(B()){case 42:case 47:M(ye(me(z(),se()),t,n,c),c),(le(m||1)==5||le(B()||1)==5)&&A(T)&&k(T,-1,void 0)!==` `&&(T+=` `);break;default:T+=`/`}break;case 123*h:s[l++]=A(T)*_;case 125*h:case 59:case 0:switch(v){case 0:case 125:g=0;case 59+u:_==-1&&(T=E(T,/\f/g,``)),p>0&&(A(T)-d||h===0&&m===47)&&M(p>32?be(T+`;`,r,n,d-1,c):be(E(T,` `,``)+`;`,r,n,d-2,c),c);break;case 59:T+=`;`;default:if(M(w=ve(T,t,n,l,u,i,s,y,S=[],C=[],d,a),a),v===123){if(u===0)_e(T,t,w,w,S,a,d,s,C);else{switch(f){case 99:if(O(T,3)===110)break;case 108:if(O(T,2)===97)break;default:u=0;case 100:case 109:case 115:}u?_e(e,w,w,r&&M(ve(e,w,w,0,0,i,s,y,i,S=[],d,C),C),i,C,d,s,r?S:C):_e(T,w,w,w,[``],C,0,s,C)}}}l=u=p=0,h=_=1,y=T=``,d=o;break;case 58:d=1+A(T),p=m;default:if(h<1){if(v==123)--h;else if(v==125&&h++==0&&oe()==125)continue}switch(T+=x(v),v*h){case 38:_=u>0?1:(T+=`\f`,-1);break;case 44:s[l++]=(A(T)-1)*_,_=1;break;case 64:B()===45&&(T+=ue(z())),f=B(),u=d=A(y=T+=he(se())),v++;break;case 45:m===45&&A(T)==2&&(h=0)}}return a}function ve(e,t,n,r,i,a,o,s,c,l,u,d){for(var f=i-1,p=i===0?a:[``],h=j(p),g=0,_=0,v=0;g<r;++g)for(var y=0,x=k(e,f+1,f=b(_=o[g])),S=e;y<h;++y)(S=w(_>0?p[y]+` `+x:E(x,/&\f/g,p[y])))&&(c[v++]=S);return ne(e,t,n,i===0?m:s,c,l,u,d)}function ye(e,t,n,r){return ne(e,t,n,p,x(ae()),k(e,2,-2),0,r)}function be(e,t,n,r,i){return ne(e,t,n,h,k(e,0,r),k(e,r+1,-1),r,i)}function U(e,t,n){switch(C(e,t)){case 5103:return f+`print-`+e+e;case 5737:case 4201:case 3177:case 3433:case 1641:case 4457:case 2921:case 5572:case 6356:case 5844:case 3191:case 6645:case 3005:case 4215:case 6389:case 5109:case 5365:case 5621:case 3829:case 6391:case 5879:case 5623:case 6135:case 4599:return f+e+e;case 4855:return f+e.replace(`add`,`source-over`).replace(`substract`,`source-out`).replace(`intersect`,`source-in`).replace(`exclude`,`xor`)+e;case 4789:return d+e+e;case 5349:case 4246:case 4810:case 6968:case 2756:return f+e+d+e+u+e+e;case 5936:switch(O(e,t+11)){case 114:return f+e+u+E(e,/[svh]\w+-[tblr]{2}/,`tb`)+e;case 108:return f+e+u+E(e,/[svh]\w+-[tblr]{2}/,`tb-rl`)+e;case 45:return f+e+u+E(e,/[svh]\w+-[tblr]{2}/,`lr`)+e}case 6828:case 4268:case 2903:return f+e+u+e+e;case 6165:return f+e+u+`flex-`+e+e;case 5187:return f+e+E(e,/(\w+).+(:[^]+)/,f+`box-$1$2`+u+`flex-$1$2`)+e;case 5443:return f+e+u+`flex-item-`+E(e,/flex-|-self/g,``)+(T(e,/flex-|baseline/)?``:u+`grid-row-`+E(e,/flex-|-self/g,``))+e;case 4675:return f+e+u+`flex-line-pack`+E(e,/align-content|flex-|-self/g,``)+e;case 5548:return f+e+u+E(e,`shrink`,`negative`)+e;case 5292:return f+e+u+E(e,`basis`,`preferred-size`)+e;case 6060:return f+`box-`+E(e,`-grow`,``)+f+e+u+E(e,`grow`,`positive`)+e;case 4554:return f+E(e,/([^-])(transform)/g,`$1`+f+`$2`)+e;case 6187:return E(E(E(e,/(zoom-|grab)/,f+`$1`),/(image-set)/,f+`$1`),e,``)+e;case 5495:case 3959:return E(e,/(image-set\([^]*)/,f+"$1$`$1");case 4968:return E(E(e,/(.+:)(flex-)?(.*)/,f+`box-pack:$3`+u+`flex-pack:$3`),/space-between/,`justify`)+f+e+e;case 4200:if(!T(e,/flex-|baseline/))return u+`grid-column-align`+k(e,t)+e;break;case 2592:case 3360:return u+E(e,`template-`,``)+e;case 4384:case 3616:return n&&n.some(function(e,n){return t=n,T(e.props,/grid-\w+-end/)})?~D(e+(n=n[t].value),`span`,0)?e:u+E(e,`-start`,``)+e+u+`grid-row-span:`+(~D(n,`span`,0)?T(n,/\d+/):+T(n,/\d+/)-T(e,/\d+/))+`;`:u+E(e,`-start`,``)+e;case 4896:case 4128:return n&&n.some(function(e){return T(e.props,/grid-\w+-start/)})?e:u+E(E(e,`-end`,`-span`),`span `,``)+e;case 4095:case 3583:case 4068:case 2532:return E(e,/(.+)-inline(.+)/,f+`$1$2`)+e;case 8116:case 7059:case 5753:case 5535:case 5445:case 5701:case 4933:case 4677:case 5533:case 5789:case 5021:case 4765:if(A(e)-1-t>6)switch(O(e,t+1)){case 109:if(O(e,t+4)!==45)break;case 102:return E(e,/(.+:)(.+)-([^]+)/,`$1`+f+`$2-$3$1`+d+(O(e,t+3)==108?`$3`:`$2-$3`))+e;case 115:return~D(e,`stretch`,0)?U(E(e,`stretch`,`fill-available`),t,n)+e:e}break;case 5152:case 5920:return E(e,/(.+?):(\d+)(\s*\/\s*(span)?\s*(\d+))?(.*)/,function(t,n,r,i,a,o,s){return u+n+`:`+r+s+(i?u+n+`-span:`+(a?o:+o-r)+s:``)+e});case 4949:if(O(e,t+6)===121)return E(e,`:`,`:`+f)+e;break;case 6444:switch(O(e,O(e,14)===45?18:11)){case 120:return E(e,/(.+:)([^;\s!]+)(;|(\s+)?!.+)?/,`$1`+f+(O(e,14)===45?`inline-`:``)+`box$3$1`+f+`$2$3$1`+u+`$2box$3`)+e;case 100:return E(e,`:`,`:`+u)+e}break;case 5719:case 2647:case 2135:case 3927:case 2391:return E(e,`scroll-`,`scroll-snap-`)+e}return e}function xe(e,t){for(var n=``,r=0;r<e.length;r++)n+=t(e[r],r,e,t)||``;return n}function Se(e,t,n,r){switch(e.type){case y:if(e.children.length)break;case g:case _:case h:return e.return=e.return||e.value;case p:return``;case v:return e.return=e.value+`{`+xe(e.children,r)+`}`;case m:if(!A(e.value=e.props.join(`,`)))return``}return A(n=xe(e.children,r))?e.return=e.value+`{`+n+`}`:``}function Ce(e){var t=j(e);return function(n,r,i,a){for(var o=``,s=0;s<t;s++)o+=e[s](n,r,i,a)||``;return o}}function we(e){return function(t){t.root||(t=t.return)&&e(t)}}function Te(e,t,n,r){if(e.length>-1&&!e.return)switch(e.type){case h:e.return=U(e.value,e.length,n);return;case v:return xe([re(e,{value:E(e.value,`@`,`@`+f)})],r);case m:if(e.length)return ee(n=e.props,function(t){switch(T(t,r=/(::plac\w+|:read-\w+)/)){case`:read-only`:case`:read-write`:ie(re(e,{props:[E(t,/:(read-\w+)/,`:`+d+`$1`)]})),ie(re(e,{props:[t]})),S(e,{props:N(n,r)});break;case`::placeholder`:ie(re(e,{props:[E(t,/:(plac\w+)/,`:`+f+`input-$1`)]})),ie(re(e,{props:[E(t,/:(plac\w+)/,`:`+d+`$1`)]})),ie(re(e,{props:[E(t,/:(plac\w+)/,u+`input-$1`)]})),ie(re(e,{props:[t]})),S(e,{props:N(n,r)})}return``})}}var Ee=l(),W=e(r());function De(e,...t){return Error(`An error occurred. See https://github.com/styled-components/styled-components/blob/main/packages/styled-components/src/utils/errors.md#${e} for more information.${t.length>0?` Args: ${t.join(`, `)}`:``}`)}var Oe=typeof process<`u`&&({}.REACT_APP_SC_ATTR||{}.SC_ATTR)||`data-styled`,ke=`active`,Ae=`data-styled-version`,je=`6.7.0`,Me=`/*!sc*/
`,Ne=typeof window<`u`&&typeof document<`u`;if(!W.createContext)throw De(19);function Pe(e){if(typeof process<`u`){let t={}[e];if(t!==void 0&&t!==``)return t!==`false`}}var Fe=!!(typeof SC_DISABLE_SPEEDY==`boolean`?SC_DISABLE_SPEEDY:Pe(`REACT_APP_SC_DISABLE_SPEEDY`)??Pe(`SC_DISABLE_SPEEDY`)??(typeof process<`u`&&!1)),Ie=`sc-keyframes-`,Le={},G=new Map,Re=new Map,ze=1,Be=e=>{if(G.has(e))return G.get(e);for(;Re.has(ze);)ze++;let t=ze++;return G.set(e,t),Re.set(t,e),t},Ve=e=>Re.get(e),He=(e,t)=>{ze=t+1,G.set(e,t),Re.set(t,e)},Ue=Object.freeze([]),We=Object.freeze({});function Ge(e,t,n=We){return e.theme!==n.theme&&e.theme||t||n.theme}var Ke=/[!"#$%&'()*+,./:;<=>?@[\\\]^`{|}~-]+/g,qe=/(^-|-$)/g;function Je(e){return e.replace(Ke,`-`).replace(qe,``)}var Ye=/(a)(d)/gi,Xe=e=>String.fromCharCode(e+(e>25?39:97));function Ze(e){let t,n=``;for(t=Math.abs(e);t>52;t=t/52|0)n=Xe(t%52)+n;return(Xe(t%52)+n).replace(Ye,`$1-$2`)}var Qe=5381,$e=(e,t)=>{let n=t.length;for(;n;)e=33*e^t.charCodeAt(--n);return e},et=e=>$e(Qe,e);function tt(e){return Ze(et(e)>>>0)}function nt(e){return e.displayName||e.name||`Component`}function rt(e){return typeof e==`string`&&!0}function it(e){return rt(e)?`styled.${e}`:`Styled(${nt(e)})`}var at=Symbol.for(`react.memo`),ot=Symbol.for(`react.forward_ref`),st={contextType:!0,defaultProps:!0,displayName:!0,getDerivedStateFromError:!0,getDerivedStateFromProps:!0,propTypes:!0,type:!0},ct={name:!0,length:!0,prototype:!0,caller:!0,callee:!0,arguments:!0,arity:!0},lt={$$typeof:!0,compare:!0,defaultProps:!0,displayName:!0,propTypes:!0,type:!0},ut={[ot]:{$$typeof:!0,render:!0,defaultProps:!0,displayName:!0,propTypes:!0},[at]:lt};function dt(e){return(`type`in(t=e)&&t.type.$$typeof)===at?lt:`$$typeof`in e?ut[e.$$typeof]:st;var t}var ft=Object.defineProperty,pt=Object.getOwnPropertyNames,mt=Object.getOwnPropertySymbols,ht=Object.getOwnPropertyDescriptor,gt=Object.getPrototypeOf,_t=Object.prototype;function vt(e,t,n){if(typeof t!=`string`){let r=gt(t);r&&r!==_t&&vt(e,r,n);let i=pt(t).concat(mt(t)),a=dt(e),o=dt(t);for(let r=0;r<i.length;++r){let s=i[r];if(!(s in ct||n&&n[s]||o&&s in o||a&&s in a)){let n=ht(t,s);try{ft(e,s,n)}catch{}}}}return e}function yt(e){return typeof e==`function`}var bt=Symbol.for(`react.forward_ref`);function xt(e){return e!=null&&(typeof e==`object`||typeof e==`function`)&&e.$$typeof===bt&&(St(e)||!0===e.styledComponentId)}function St(e){let t=e.styledComponentId;return typeof t==`string`&&t.length>0}function Ct(e,t){return e&&t?e+` `+t:e||t||``}function wt(e,t){return e.join(t||``)}function Tt(e){return typeof e==`object`&&!!e&&e.constructor.name===Object.name&&!(`props`in e&&e.$$typeof)}function Et(e,t,n=!1){if(!n&&!Tt(e)&&!Array.isArray(e))return t;if(Array.isArray(t))for(let n=0;n<t.length;n++)e[n]=Et(e[n],t[n]);else if(Tt(t))for(let n in t)e[n]=Et(e[n],t[n]);return e}function Dt(e,t){Object.defineProperty(e,"toString",{value:t})}var Ot=class{constructor(e){this.groupSizes=new Uint32Array(512),this.length=512,this.tag=e,this._cGroup=0,this._cIndex=0}indexOfGroup(e){if(e===this._cGroup)return this._cIndex;let t=this._cIndex;if(e>this._cGroup)for(let n=this._cGroup;n<e;n++)t+=this.groupSizes[n];else for(let n=this._cGroup-1;n>=e;n--)t-=this.groupSizes[n];return this._cGroup=e,this._cIndex=t,t}insertRules(e,t){if(e>=this.groupSizes.length){let t=this.groupSizes,n=t.length,r=n;for(;e>=r;)if(r<<=1,r<0)throw De(16,`${e}`);this.groupSizes=new Uint32Array(r),this.groupSizes.set(t),this.length=r;for(let e=n;e<r;e++)this.groupSizes[e]=0}let n=this.indexOfGroup(e+1),r=0;for(let i=0,a=t.length;i<a;i++)this.tag.insertRule(n,t[i])&&(this.groupSizes[e]++,n++,r++);r>0&&this._cGroup>e&&(this._cIndex+=r)}clearGroup(e){if(e<this.length){let t=this.groupSizes[e],n=this.indexOfGroup(e),r=n+t;this.groupSizes[e]=0;for(let e=n;e<r;e++)this.tag.deleteRule(n);t>0&&this._cGroup>e&&(this._cIndex-=t)}}getGroup(e){let t=``;if(e>=this.length||this.groupSizes[e]===0)return t;let n=this.groupSizes[e],r=this.indexOfGroup(e),i=r+n;for(let e=r;e<i;e++)t+=this.tag.getRule(e)+Me;return t}},kt=`style[${Oe}][${Ae}="${je}"]`,At=RegExp(`^${Oe}\\.g(\\d+)\\[id="([\\w\\d-]+)"\\].*?"([^"]*)`),jt=e=>typeof ShadowRoot<`u`&&e instanceof ShadowRoot||`host`in e&&e.nodeType===11,Mt=e=>{if(!e)return document;if(jt(e))return e;if(`getRootNode`in e){let t=e.getRootNode();if(jt(t))return t}return document},Nt=(e,t,n)=>{let r=n.split(`,`),i;for(let n=0,a=r.length;n<a;n++)(i=r[n])&&e.registerName(t,i)},Pt=(e,t)=>{let n=(t.textContent??``).split(Me),r=[];for(let t=0,i=n.length;t<i;t++){let i=n[t].trim();if(!i)continue;let a=i.match(At);if(a){let t=0|parseInt(a[1],10),n=a[2];t!==0&&(He(n,t),Nt(e,n,a[3]),e.getTag().insertRules(t,r)),r.length=0}else r.push(i)}},Ft=e=>{let t=Mt(e.options.target).querySelectorAll(kt);for(let n=0,r=t.length;n<r;n++){let r=t[n];r&&r.getAttribute(Oe)!==ke&&(Pt(e,r),r.parentNode&&r.parentNode.removeChild(r))}},It=!1;function Lt(){if(!1!==It)return It;if(typeof document<`u`){let e=document.head.querySelector(`meta[property="csp-nonce"]`);if(e)return It=e.nonce||e.getAttribute(`content`)||void 0;let t=document.head.querySelector(`meta[name="sc-nonce"]`);if(t)return It=t.getAttribute(`content`)||void 0}return It=typeof __webpack_nonce__<`u`?__webpack_nonce__:void 0}var Rt=(e,t)=>{if(typeof document>`u`)throw De(20);let n=document.head,r=e||n,i=document.createElement(`style`),a=(e=>{let t=Array.from(e.querySelectorAll(`style[${Oe}]`));return t[t.length-1]})(r),o=a===void 0?null:a.nextSibling;i.setAttribute(Oe,ke),i.setAttribute(Ae,je);let s=t||Lt();return s&&i.setAttribute(`nonce`,s),r.insertBefore(i,o),i},zt=class{constructor(e,t){this.element=Rt(e,t),this.element.appendChild(document.createTextNode(``)),this.sheet=(e=>{if(e.sheet)return e.sheet;let t=e.getRootNode().styleSheets??document.styleSheets;for(let n=0,r=t.length;n<r;n++){let r=t[n];if(r.ownerNode===e)return r}throw De(17)})(this.element),this.length=0}insertRule(e,t){try{return this.sheet.insertRule(t,e),this.length++,!0}catch{return!1}}deleteRule(e){this.sheet.deleteRule(e),this.length--}getRule(e){let t=this.sheet.cssRules[e];return t&&t.cssText?t.cssText:``}},Bt=class{constructor(e,t){this.element=Rt(e,t),this.nodes=this.element.childNodes,this.length=0}insertRule(e,t){if(e<=this.length&&e>=0){let n=document.createTextNode(t);return this.element.insertBefore(n,this.nodes[e]||null),this.length++,!0}return!1}deleteRule(e){this.element.removeChild(this.nodes[e]),this.length--}getRule(e){return e<this.length?this.nodes[e].textContent:``}},Vt=Ne,Ht={isServer:!Ne,useCSSOMInjection:!Fe},Ut=class e{static registerId(e){return Be(e)}constructor(e=We,t={},n){this.options=Object.assign(Object.assign({},Ht),e),this.gs=t,this.keyframeIds=new Set,this.names=new Map(n),this.server=!!e.isServer,!this.server&&Ne&&Vt&&(Vt=!1,Ft(this)),Dt(this,()=>(e=>{let t=e.getTag(),{length:n}=t,r=``;for(let i=0;i<n;i++){let n=Ve(i);if(n===void 0)continue;let a=e.names.get(n);if(a===void 0||!a.size)continue;let o=t.getGroup(i);if(o.length===0)continue;let s=Oe+`.g`+i+`[id="`+n+`"]`,c=``;for(let e of a)e.length>0&&(c+=e+`,`);r+=o+s+`{content:"`+c+`"}/*!sc*/
`}return r})(this))}rehydrate(){!this.server&&Ne&&Ft(this)}reconstructWithOptions(t,n=!0){let r=new e(Object.assign(Object.assign({},this.options),t),this.gs,n&&this.names||void 0);return r.keyframeIds=new Set(this.keyframeIds),!this.server&&Ne&&t.target!==this.options.target&&Mt(this.options.target)!==Mt(t.target)&&Ft(r),r}allocateGSInstance(e){return this.gs[e]=(this.gs[e]||0)+1}getTag(){return this.tag||=(e=(({useCSSOMInjection:e,target:t,nonce:n})=>e?new zt(t,n):new Bt(t,n))(this.options),new Ot(e));var e}hasNameForId(e,t){var n;return(n=this.names.get(e)?.has(t))!=null&&n}registerName(e,t){Be(e),e.startsWith(Ie)&&this.keyframeIds.add(e);let n=this.names.get(e);n?n.add(t):this.names.set(e,new Set([t]))}insertRules(e,t,n){this.registerName(e,t),this.getTag().insertRules(Be(e),n)}clearNames(e){this.names.has(e)&&this.names.get(e).clear()}clearRules(e){this.getTag().clearGroup(Be(e)),this.clearNames(e)}clearTag(){this.tag=void 0}},Wt=new WeakSet,Gt=new Set(`WebkitLineClamp animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth columnCount columns fillOpacity flex flexGrow flexShrink floodOpacity fontSizeAdjust fontWeight gridColumn gridColumnEnd gridColumnSpan gridColumnStart gridRow gridRowEnd gridRowSpan gridRowStart hyphenateLimitChars initialLetter lineHeight maskBorderOutset maskBorderSlice maskBorderWidth mathDepth opacity order orphans scale shapeImageThreshold stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth tabSize widows zIndex zoom`.split(` `));function Kt(e,t){return t==null||typeof t==`boolean`||t===``?``:typeof t!=`number`||t===0||Gt.has(e)||e.startsWith(`--`)?String(t).trim():t+`px`}var qt=47;function Jt(e){if(e.charCodeAt(0)===45&&e.charCodeAt(1)===45)return e;let t=``;for(let n=0;n<e.length;n++){let r=e.charCodeAt(n);t+=r>=65&&r<=90?`-`+String.fromCharCode(r+32):e[n]}return t.startsWith(`ms-`)?`-`+t:t}var Yt=Symbol.for(`sc-keyframes`);function Xt(e){return typeof e==`object`&&!!e&&Yt in e}function Zt(e){return yt(e)&&!(e.prototype&&e.prototype.isReactComponent)}var Qt=e=>e==null||!1===e||e===``,$t=Symbol.for(`react.client.reference`);function en(e){return e.$$typeof===$t}function tn(e,t){for(let n in e){let r=e[n];e.hasOwnProperty(n)&&!Qt(r)&&(Array.isArray(r)&&Wt.has(r)||yt(r)?t.push(Jt(n)+`:`,r,`;`):Tt(r)?(t.push(n+` {`),tn(r,t),t.push(`}`)):t.push(Jt(n)+`: `+Kt(n,r)+`;`))}}function nn(e,t,n,r,i=[]){if(Qt(e))return i;if(typeof e==`string`)return i.push(e),i;if(typeof e==`function`)return en(e)?i:St(e)?(i.push(`.${e.styledComponentId}`),i):Zt(e)&&t?nn(e(t),t,n,r,i):(i.push(e),i);if(Array.isArray(e)){for(let a=0;a<e.length;a++)nn(e[a],t,n,r,i);return i}if(typeof e==`object`){if(en(e))return i;if(St(e))return i.push(`.${e.styledComponentId}`),i;if(Xt(e))return n?(e.inject(n,r),i.push(e.getName(r))):i.push(e),i;if(Tt(e))return e.toString===Object.prototype.toString?(tn(e,i),i):(i.push(e.toString()),i)}return i.push(e.toString()),i}var rn=et(je),an=class{constructor(e,t,n){this.rules=e,this.componentId=t,this.baseHash=$e(rn,t),this.baseStyle=n,Ut.registerId(t)}generateAndInjectStyles(e,t,n){let r=this.baseStyle?this.baseStyle.generateAndInjectStyles(e,t,n):``;{let i=``;for(let r=0;r<this.rules.length;r++){let a=this.rules[r];if(typeof a==`string`)i+=a;else if(a){if(Zt(a)){let r=a(e);typeof r==`string`?i+=r:r!=null&&!1!==r&&(i+=wt(nn(r,e,t,n)))}else i+=wt(nn(a,e,t,n))}}if(i){this.dynamicNameCache||=new Map;let e=n.hash?n.hash+i:i,a=this.dynamicNameCache.get(e);if(!a){if(a=Ze($e($e(this.baseHash,n.hash),i)>>>0),this.dynamicNameCache.size>=200){let e=this.dynamicNameCache.keys().next().value;e!==void 0&&this.dynamicNameCache.delete(e)}this.dynamicNameCache.set(e,a)}if(!t.hasNameForId(this.componentId,a)){let e=n(i,`.`+a,void 0,this.componentId);t.insertRules(this.componentId,a,e)}r=Ct(r,a)}}return r}},on=/&/g;function sn(e,t){let n=0;for(;--t>=0&&e.charCodeAt(t)===92;)n++;return!(1&~n)}function cn(e){let t=e.length,n=``,r=0,i=0,a=0,o=!1,s=!1;for(let c=0;c<t;c++){let l=e.charCodeAt(c);if(a!==0||o||l!==qt||e.charCodeAt(c+1)!==42){if(o)l===42&&e.charCodeAt(c+1)===qt&&(o=!1,c++);else if(l!==34&&l!==39||sn(e,c)){if(a===0){if(l===123)i++;else if(l===125){if(i--,i<0){s=!0;let n=c+1;for(;n<t;){let t=e.charCodeAt(n);if(t===59||t===10)break;n++}n<t&&e.charCodeAt(n)===59&&n++,i=0,c=n-1,r=n;continue}i===0&&(n+=e.substring(r,c+1),r=c+1)}else l===59&&i===0&&(n+=e.substring(r,c+1),r=c+1)}}else a===0?a=l:a===l&&(a=0)}else o=!0,c++}return s||i!==0||a!==0?(r<t&&i===0&&a===0&&(n+=e.substring(r)),n):e}function ln(e,t){let n=t+` `,r=`,`+n;for(let i=0;i<e.length;i++){let a=e[i];if(a.type===`rule`){a.value=(n+a.value).replaceAll(`,`,r);let e=a.props,t=[];for(let r=0;r<e.length;r++)t[r]=n+e[r];a.props=t}Array.isArray(a.children)&&a.type!==`@keyframes`&&ln(a.children,t)}return e}function un({options:e=We,plugins:t=Ue}=We){let n,r,i,a=(e,t,i)=>i.startsWith(r)&&i.endsWith(r)&&i.replaceAll(r,``).length>0?`.${n}`:e,o=t.slice();o.push(e=>{e.type===`rule`&&e.value.includes(`&`)&&(i||=RegExp(`\\${r}\\b`,`g`),e.props[0]=e.props[0].replace(on,r).replace(i,a))}),e.prefix&&o.push(Te),o.push(Se);let s=[],c=Ce(o.concat(we(e=>s.push(e)))),l=(t,a=``,o=``,l=`&`)=>{n=l,r=a,i=void 0;let u=function(e){let t=e.indexOf(`//`)!==-1,n=e.indexOf(`}`)!==-1;if(!t&&!n)return e;if(!t)return cn(e);let r=e.length,i=``,a=0,o=0,s=0,c=0,l=0,u=!1;for(;o<r;){let t=e.charCodeAt(o);if(t!==34&&t!==39||sn(e,o)){if(s===0){if(t===qt&&o+1<r&&e.charCodeAt(o+1)===42){for(o+=2;o+1<r&&(e.charCodeAt(o)!==42||e.charCodeAt(o+1)!==qt);)o++;o+=2}else if(t!==40){if(t!==41){if(c>0)o++;else if(t===42&&o+1<r&&e.charCodeAt(o+1)===qt)i+=e.substring(a,o),o+=2,a=o,u=!0;else if(t===qt&&o+1<r&&e.charCodeAt(o+1)===qt){for(i+=e.substring(a,o);o<r&&e.charCodeAt(o)!==10;)o++;a=o,u=!0}else t===123?l++:t===125&&l--,o++}else c>0&&c--,o++}else c++,o++}else o++}else s===0?s=t:s===t&&(s=0),o++}return u?(a<r&&(i+=e.substring(a)),l===0?i:cn(i)):l===0?e:cn(e)}(t),d=ge(o||a?o+` `+a+` { `+u+` }`:u);return e.namespace&&(d=ln(d,e.namespace)),s=[],xe(d,c),s},u=e,d=Qe;for(let e=0;e<t.length;e++){if(!t[e].name)throw De(15);d=$e(d,t[e].name)}return u!=null&&u.namespace&&(d=$e(d,u.namespace)),u!=null&&u.prefix&&(d=$e(d,`p`)),l.hash=d===Qe?``:d.toString(),l}var dn=new Ut,fn=un(),pn=W.createContext({shouldForwardProp:void 0,styleSheet:dn,stylis:fn,stylisPlugins:void 0});pn.Consumer;function mn(){return W.useContext(pn)}var hn=W.createContext(void 0);hn.Consumer;function gn(){let e=W.useContext(hn);if(!e)throw De(18);return e}function _n(e){let t=W.useContext(hn),n=W.useMemo(()=>function(e,t){if(!e)throw De(14);if(yt(e))return e(t);if(Array.isArray(e)||typeof e!=`object`)throw De(8);return t?Object.assign(Object.assign({},t),e):e}(e.theme,t),[e.theme,t]);return e.children?W.createElement(hn.Provider,{value:n},e.children):null}var vn={};function yn(e,t){let n=typeof e==`string`?Je(e):`sc`;vn[n]=(vn[n]||0)+1;let r=n+`-`+tt(je+n+vn[n]);return t?t+`-`+r:r}function bn(e,t,n){let r=xt(e),i=e,a=!rt(e),{attrs:o=Ue,componentId:s=yn(t.displayName,t.parentComponentId),displayName:c=it(e)}=t,l=t.displayName&&t.componentId?Je(t.displayName)+`-`+t.componentId:t.componentId||s,u=r&&i.attrs?i.attrs.concat(o).filter(Boolean):o,{shouldForwardProp:d}=t;if(r&&i.shouldForwardProp){let e=i.shouldForwardProp;if(t.shouldForwardProp){let n=t.shouldForwardProp;d=(t,r)=>e(t,r)&&n(t,r)}else d=e}let f=new an(n,l,r?i.componentStyle:void 0);function p(e,t){return function(e,t,n){let{attrs:r,componentStyle:i,defaultProps:a,foldedComponentIds:o,styledComponentId:s,target:c}=e,l=W.useContext(hn),u=mn(),d=e.shouldForwardProp||u.shouldForwardProp,f=Ge(t,l,a)||We,[p,m]=function(e,t,n){let r=Object.assign(Object.assign({},t),{className:void 0,theme:n}),i=null,a=e.length>1;for(let t=0;t<e.length;t++){let n=e[t],o=yt(n)?n(a?Object.assign({},r):r):n;for(let e in o)e===`className`?r.className=Ct(r.className,o[e]):e===`style`?r.style=Object.assign(Object.assign({},r.style),o[e]):o[e]===void 0?e in r&&(r[e]!==void 0&&(i||=[]).push(e),r[e]=void 0):r[e]=o[e]}return`className`in t&&typeof t.className==`string`&&(r.className=Ct(r.className,t.className)),[r,i]}(r,t,f),h=i.generateAndInjectStyles(p,u.styleSheet,u.stylis),g=p.as||c,_=rt(g),v=function(e,t,n,r,i,a){let o={};for(let s in e)s[0]===`$`||s===`as`||s===`theme`&&e.theme===n||(s===`forwardedAs`?e.forwardedAs!==void 0&&(o.as=e.forwardedAs):e[s]===void 0?s===`className`||i||a!==null&&a.indexOf(s)!==-1||r&&!r(s,t)||(o[s]=void 0):r&&!r(s,t)||(o[s]=e[s]));return o}(p,g,f,d,_,m),y=Ct(o,s);return h&&(y+=` `+h),p.className&&(y+=` `+p.className),v[_&&g.includes(`-`)?`class`:`className`]=y,n&&(v.ref=n),(0,W.createElement)(g,v)}(m,e,t)}p.displayName=c;let m=W.forwardRef(p);return m.attrs=u,m.componentStyle=f,m.displayName=c,m.shouldForwardProp=d,m.foldedComponentIds=r?Ct(i.foldedComponentIds,i.styledComponentId):``,m.styledComponentId=l,m.target=r?i.target:e,Object.defineProperty(m,"defaultProps",{get(){return this._foldedDefaultProps},set(e){this._foldedDefaultProps=r?function(e,...t){for(let n of t)Et(e,n,!0);return e}({},i.defaultProps,e):e}}),Dt(m,()=>`.${m.styledComponentId}`),a&&vt(m,e,{attrs:!0,componentStyle:!0,displayName:!0,foldedComponentIds:!0,shouldForwardProp:!0,styledComponentId:!0,target:!0}),m}var xn=new Set(`a.abbr.address.area.article.aside.audio.b.bdi.bdo.blockquote.body.button.br.canvas.caption.cite.code.col.colgroup.data.datalist.dd.del.details.dfn.dialog.div.dl.dt.em.embed.fieldset.figcaption.figure.footer.form.h1.h2.h3.h4.h5.h6.header.hgroup.hr.html.i.iframe.img.input.ins.kbd.label.legend.li.main.map.mark.menu.meter.nav.object.ol.optgroup.option.output.p.picture.pre.progress.q.rp.rt.ruby.s.samp.search.section.select.slot.small.span.strong.sub.summary.sup.table.tbody.td.template.textarea.tfoot.th.thead.time.tr.u.ul.var.video.wbr.circle.clipPath.defs.ellipse.feBlend.feColorMatrix.feComponentTransfer.feComposite.feConvolveMatrix.feDiffuseLighting.feDisplacementMap.feDistantLight.feDropShadow.feFlood.feFuncA.feFuncB.feFuncG.feFuncR.feGaussianBlur.feImage.feMerge.feMergeNode.feMorphology.feOffset.fePointLight.feSpecularLighting.feSpotLight.feTile.feTurbulence.filter.foreignObject.g.image.line.linearGradient.marker.mask.path.pattern.polygon.polyline.radialGradient.rect.stop.svg.switch.symbol.text.textPath.tspan.use`.split(`.`));function Sn(e,t){let n=[e[0]];for(let r=0,i=t.length;r<i;r+=1)n.push(t[r],e[r+1]);return n}var Cn=e=>(Wt.add(e),e);function K(e,...t){if(yt(e)||Tt(e))return Cn(nn(Sn(Ue,[e,...t])));let n=e;return t.length===0&&n.length===1&&typeof n[0]==`string`?nn(n):Cn(nn(Sn(n,t)))}function wn(e,t,n=We){if(!t)throw De(1,t);let r=(r,...i)=>e(t,n,K(r,...i));return r.attrs=r=>wn(e,t,Object.assign(Object.assign({},n),{attrs:Array.prototype.concat(n.attrs,r).filter(Boolean)})),r.withConfig=r=>wn(e,t,Object.assign(Object.assign({},n),r)),r}var Tn=e=>wn(bn,e),q=Tn;xn.forEach(e=>{q[e]=Tn(e)});var En=new WeakMap,Dn=class{constructor(e,t){this.rules=e,this.componentId=t,this.isStatic=function(e){for(let t=0;t<e.length;t+=1)if(yt(e[t]))return!1;return!0}(e),Ut.registerId(this.componentId)}removeStyles(e,t){(function(e,t,n){let r=En.get(e),i=r?.get(t);r!==void 0&&i!==void 0&&(i.delete(n),i.size===0&&r.delete(t))})(t,this.componentId,e),this.rebuildGroup(t,En.get(t)?.get(this.componentId))}renderStyles(e,t,n,r){let i=this.componentId;if(this.isStatic){if(n.hasNameForId(i,i+e))(function(e,t,n){return(En.get(e)?.get(t))?.get(n)})(n,i,e)===void 0&&this.computeRules(e,t,n,r);else{let a=this.computeRules(e,t,n,r);n.insertRules(i,a.name,a.rules)}return}let a=this.buildEntry(e,t,n,r),o=this.entriesFor(n),s=o.get(e);if(o.set(e,a),n.server&&!s)n.insertRules(i,a.name,a.rules);else{if(!n.server&&s){let e=s.rules,t=a.rules;if(e.length===t.length){let n=!0;for(let r=0;r<e.length;r++)if(e[r]!==t[r]){n=!1;break}if(n)return}}this.rebuildGroup(n,o)}}buildEntry(e,t,n,r){let i=wt(nn(this.rules,t,n,r));return{name:this.componentId+e,rules:r(i,``)}}computeRules(e,t,n,r){let i=this.buildEntry(e,t,n,r);return this.entriesFor(n).set(e,i),i}entriesFor(e){let t=En.get(e);t===void 0&&(t=new Map,En.set(e,t));let n=t.get(this.componentId);return n===void 0&&(n=new Map,t.set(this.componentId,n)),n}rebuildGroup(e,t){if(e.clearRules(this.componentId),t!==void 0)for(let n of t.values())e.insertRules(this.componentId,n.name,n.rules)}};function On(e,...t){let n=K(e,...t),r=`sc-global-${tt(JSON.stringify(n))}`,i=new Dn(n,r),a=e=>{let t=mn(),n=W.useContext(hn),a;{let e=W.useRef(null);e.current!==null&&e.current.sheet===t.styleSheet||(e.current={instance:t.styleSheet.allocateGSInstance(r),sheet:t.styleSheet}),a=e.current.instance}return t.styleSheet.server&&o(a,e,t.styleSheet,n,t.stylis),W.useLayoutEffect(()=>{t.styleSheet.server||o(a,e,t.styleSheet,n,t.stylis)},i.isStatic?[a,t.styleSheet,i]:[a,e,t.styleSheet,n,t.stylis,i]),W.useLayoutEffect(()=>()=>{t.styleSheet.server||i.removeStyles(a,t.styleSheet)},[a,t.styleSheet,i]),null};function o(e,t,n,r,o){if(i.isStatic)i.renderStyles(e,Le,n,o);else{let s=Object.assign(Object.assign({},t),{theme:Ge(t,r,a.defaultProps)});i.renderStyles(e,s,n,o)}}return W.memo(a)}var kn,An=class{constructor(e,t){this[kn]=!0,this.inject=(e,t=fn)=>{let n=this.getName(t);if(!e.hasNameForId(this.id,n)){let r=t(this.rules,n,`@keyframes`);e.insertRules(this.id,n,r)}},this.name=e,this.id=Ie+e,this.rules=t,Be(this.id),Dt(this,()=>{throw De(12,String(this.name))})}getName(e=fn){return e.hash?this.name+Ze(e.hash>>>0):this.name}};function jn(e,...t){let n=wt(K(e,...t));return new An(tt(n),n)}kn=Yt,`${Oe}`,`${Oe}`,`${Oe}`;var J=[{id:`tier01`,name:`Kilobytes`,symbol:`KB`,baseCost:1e3,costResourceId:`base`,producesResourceId:`bytes`,baseTickSpeedSeconds:1},{id:`tier02`,name:`Megabytes`,symbol:`MB`,baseCost:1e6,costResourceId:`base`,producesResourceId:`tier01`,baseTickSpeedSeconds:2},{id:`tier03`,name:`Gigabytes`,symbol:`GB`,baseCost:1e9,costResourceId:`base`,producesResourceId:`tier02`,baseTickSpeedSeconds:3},{id:`tier04`,name:`Terabytes`,symbol:`TB`,baseCost:1e12,costResourceId:`base`,producesResourceId:`tier03`,baseTickSpeedSeconds:4},{id:`tier05`,name:`Petabytes`,symbol:`PB`,baseCost:1e15,costResourceId:`base`,producesResourceId:`tier04`,baseTickSpeedSeconds:5},{id:`tier06`,name:`Exabytes`,symbol:`EB`,baseCost:1e18,costResourceId:`base`,producesResourceId:`tier05`,baseTickSpeedSeconds:6},{id:`tier07`,name:`Zettabytes`,symbol:`ZB`,baseCost:1e21,costResourceId:`base`,producesResourceId:`tier06`,baseTickSpeedSeconds:7},{id:`tier08`,name:`Yottabytes`,symbol:`YB`,baseCost:1e24,costResourceId:`base`,producesResourceId:`tier07`,baseTickSpeedSeconds:8},{id:`tier09`,name:`Ronnabytes`,symbol:`RB`,baseCost:1e27,costResourceId:`base`,producesResourceId:`tier08`,baseTickSpeedSeconds:9},{id:`tier10`,name:`Quettabytes`,symbol:`QB`,baseCost:1e30,costResourceId:`base`,producesResourceId:`tier09`,baseTickSpeedSeconds:10}],Mn=Object.assign(Object.create(null),Object.fromEntries(J.map(e=>[e.id,e]))),Nn=Object.assign(Object.create(null),Object.fromEntries(J.map((e,t)=>[e.id,t]))),Pn=Object.fromEntries(J.map(e=>[e.id,e.symbol])),Fn=Object.fromEntries(J.map(e=>[e.id,e.baseTickSpeedSeconds])),In=`bytes`,Ln=e=>e===`bytes`?`B`:Pn[e]||`b`,Rn=e=>Fn[e]??1,zn=`base`,Bn=1e100,Vn=Bn*8,Hn=10**120*8,Un=(e,t,n,r,i,a,o={})=>({id:t,layer:`F`,target:`${n===`tierTickspeed`?`⚙ `:``}${J[e].name}`,codename:r,automation:{kind:n,key:J[e].id},effect:i,rule:a,goal:Vn,levers:o}),Wn=[Un(0,`F1`,`tierAutobuyer`,`Half Duplex`,`halfDuplex`,`Kilobytes produce at half speed.`,{clockSpeedPower:.85}),Un(1,`F2`,`tierAutobuyer`,`Write Lock`,`writeLock`,`Buying Megabytes pauses production briefly.`,{scaleUpPower:.9}),Un(2,`F3`,`tierAutobuyer`,`Cascade Delete`,`cascadeDelete`,`Buying Gigabytes resets lower tiers' owned counts.`,{costMultiplier:3}),Un(3,`F4`,`tierAutobuyer`,`Premium Tier`,`premiumTier`,`Terabytes cost ×1000.`,{clockSpeedPower:.85}),Un(4,`F5`,`tierAutobuyer`,`Hard Refresh`,`hardRefresh`,`Petabytes owned resets every 10s.`),Un(5,`F6`,`tierAutobuyer`,`Address Space`,`addressSpace`,`Exabytes is the top tier.`,{scaleUpPower:2,clockSpeedPower:1.5}),Un(6,`F7`,`tierAutobuyer`,`Single Instance`,`singleInstance`,`Scale Up never doubles Zettabytes.`,{costMultiplier:3}),Un(7,`F8`,`tierAutobuyer`,`Memory Leak`,`memoryLeak`,`Yottabytes lose 1% owned per second.`),Un(8,`F9`,`tierAutobuyer`,`Bit Rot`,`bitRot`,`Corruption grows exponentially; if it passes your Bits, the cycle restarts.`,{scaleUpPower:.85}),Un(9,`F10`,`tierAutobuyer`,`Flat Rate`,`flatRate`,`Quettabytes get no level multiplier.`),Un(0,`F11`,`tierTickspeed`,`Clock Gated`,`clockGated`,`Kilobytes tickspeed disabled.`,{clockSpeedPower:.4}),Un(1,`F12`,`tierTickspeed`,`Half Step`,`halfStep`,`Megabytes tickspeed gives 5% per level, not 10%.`,{scaleUpPower:.75}),Un(2,`F13`,`tierTickspeed`,`Clock Skew`,`clockSkew`,`Gigabytes delivery period ×2.`,{costMultiplier:10}),Un(3,`F14`,`tierTickspeed`,`Rate Limit`,`rateLimit`,`Terabytes tickspeed capped at +3 levels.`,{scaleUpPower:.65,costMultiplier:3}),Un(4,`F15`,`tierTickspeed`,`Clock Drift`,`clockDrift`,`Petabytes tickspeed loses a level every 10 min.`,{clockSpeedPower:.75,costMultiplier:10}),Un(5,`F16`,`tierTickspeed`,`Egress Fees`,`egressFees`,`Exabytes tickspeed levels cost one level more.`,{costMultiplier:20}),Un(6,`F17`,`tierTickspeed`,`Noisy Neighbour`,`noisyNeighbour`,`Each Zettabytes tickspeed level slows other tiers 2%.`,{production:.5,clockSpeedPower:.75}),Un(7,`F18`,`tierTickspeed`,`Daisy Chain`,`daisyChain`,`Yottabytes tickspeed capped at Zettabytes' level.`,{scaleUpPower:.6}),Un(8,`F19`,`tierTickspeed`,`Duty Cycle`,`dutyCycle`,`Ronnabytes tickspeed alternates 30 s on, 30 s off.`,{clockSpeedPower:.25}),Un(9,`F20`,`tierTickspeed`,`Burn Rate`,`burnRate`,`Quettabytes tickspeed spends its full requirement.`,{production:.5,scaleUpPower:.75,costMultiplier:3}),{id:`F21`,layer:`F`,target:`Accelerate`,codename:`Base Clock`,automation:{kind:`global`,key:`speedUp`},effect:`clockSpeedDisabled`,rule:`Accelerate is disabled.`,goal:Vn,levers:{costMultiplier:30}},{id:`F22`,layer:`F`,target:`Scale Up`,codename:`Scale Out`,automation:{kind:`global`,key:`scaleUp`},effect:`scaleUpNoDoubling`,rule:`Scale Up doubles nothing.`,goal:Vn},{id:`F23`,layer:`F`,target:`Restage`,codename:`Code Freeze`,automation:{kind:`global`,key:`restage`},effect:`restageDisabled`,rule:`Restage disabled.`,goal:Vn,levers:{costMultiplier:250}},{id:`F24`,layer:`F`,target:`Overclock`,codename:`Stock Cooling`,automation:{kind:`global`,key:`overclock`},effect:`overclockDisabled`,rule:`Overclock is disabled.`,goal:Vn,levers:{scaleUpPower:.5,clockSpeedPower:.5,costMultiplier:40}},{id:`F25`,layer:`F`,target:`Purge`,codename:`Scope Creep`,automation:{kind:`global`,key:`purge`},effect:`raisedGoal`,rule:`Higher Purge goal; no freeze at 1 Googol.`,goal:Hn,levers:{clockSpeedPower:.5,costMultiplier:30}}],Gn=({production:e,clockSpeedPower:t,scaleUpPower:n,costMultiplier:r}={})=>[e!=null&&`Production ×${e}.`,t!=null&&`Accelerate ^${t}.`,n!=null&&`Scale Up ^${n}.`,r!=null&&`Costs ×${r}.`].filter(Boolean),Kn=Wn.map(e=>{let t=[e.rule,...Gn(e.levers)];return{...e,rules:t,rule:t.join(` `)}}),qn=.5,Jn=1e3,Yn=.01,Xn=1e3,Zn=1e6,Qn=.05,$n=.02,er=Object.fromEntries(Kn.map(e=>[e.id,e])),tr=new Set(Kn.map(e=>e.id)),nr={enabled:!0},rr={enabled:!0},ir={enabled:!1},ar={enabled:!1},or=.4,sr=.02,cr=.1,lr=.05,ur=.01,dr=.01,fr=.02,pr=.1,mr=3600,hr=e=>Math.max(5,e),gr=[1,2,3,4,5,6,7,8,9,10],_r=Math.round((1.1+lr*gr.length)*1e6)/1e6,vr=`kibiNotKilo`,yr=[{id:`firstSession`,name:`First session`,boostArea:`foundry`,reveal:null},{id:`foundry`,name:`Foundry`,boostArea:`foundry`,reveal:{kind:`storageUnlocked`}},{id:`foundrySpeed`,name:`Foundry speed`,boostArea:`foundry`,reveal:{kind:`foundrySpeedUnlocked`,min:2}},{id:`power`,name:`Power`,boostArea:`power`,reveal:{kind:`anyOf`,conditions:[{kind:`powerPageUnlocked`},{kind:`achievementEarned`,id:`powerUser`}]}},{id:`tierLadder`,name:`Tier ladder`,boostArea:`factory`,reveal:{kind:`storageUnlocked`}},{id:`earlyFactory`,name:`Early Factory`,boostArea:`factory`,reveal:{kind:`factoryUnlocked`}},{id:`levelPower`,name:`Level power`,boostArea:`factory`,reveal:{kind:`storageUnlocked`}},{id:`overclockStep`,name:`Overclock step`,boostArea:`factory`,reveal:{kind:`anyOf`,conditions:[{kind:`tierPurchased`,tierId:`tier10`},{kind:`achievementEarned`,id:`tier10Bought`}]}},{id:`firstPurge`,name:`First Purge and after`,boostArea:`purgePoints`,reveal:{kind:`googolReached`}},{id:`latePurge`,name:`Late Purge layer`,boostArea:`purgePoints`,reveal:{kind:`lifetimePurges`,min:1}},{id:`factoryChallenges`,name:`Factory Challenges`,boostArea:`factory`,completionBonusRate:0,reveal:{kind:`challengesPageUnlocked`}},{id:`reboot`,name:`Reboot`,boostArea:`kernels`,reveal:{kind:`rebootReached`}},{id:`secrets`,name:`Dark web`,boostArea:null,reveal:{kind:`secretsEarned`,min:1}}],br=[`Kilo-what?`,`Mega bite`,`Giga-what now`,`Tera-fying`,`Peta-fied`,`Exa-ggerated`,`Zetta slow`,`Yotta be kidding me`,`Ronna-way process`,`Quetta while`],xr=[1,3,6,8,J.length],Sr=[{arrayStepGain:.02},{arrayStepGain:.03},{lakeSpeed:.05},{lakeSpeed:.05},{syncedBitrate:!0}],Cr=e=>`${Math.round(e*1e3)/10}%`,wr=({arrayStepGain:e,lakeSpeed:t,syncedBitrate:n})=>{let r=[],i=[];return e&&(r.push(`Disk step ${Cr(e)}`),i.push(`Disk steps close ${Cr(e)} of the gap (was 1%)`)),t&&(r.push(`Lake speed +${Cr(t)}`),i.push(`Every Data Lake +${Cr(t)} of pool Bandwidth`)),n&&(r.push(`One Upgrade does both`),i.push(`Bitrate always matches Capacity`)),{shortBonus:r.join(`, `),bonus:i.join(`. `),rewardReplaces:e?`diskStep`:null,details:[e&&`Disk steps are the size steps inside a pool that have no Flush Pool upgrade yet; each closes part of its gap to 1.0.`,n&&`There is no separate Upgrade Bitrate; every Upgrade raises both.`].filter(Boolean).join(` `)||null}},Tr=`buyMaxRush`,Er=1e3,Dr=[10,100,1e3].map(e=>e*8),Or=.5,kr=1024,Ar={pingDecay:{base:1,combine:`min`},pingTap:{base:5,combine:`max`}},jr=[2,4],Mr=[22,6],Nr=3e3,Pr=[{id:`helloWorld`,name:`Hello, World`,group:`firstSession`,trigger:`Ping for the first time`,short:`Ping`,shortBonus:`Byte Generator unlocked.`,condition:{kind:`counter`,key:`pings`,min:1}},{id:`itCompiles`,name:`It compiles, ship it`,group:`firstSession`,trigger:`Compile for the first time`,short:`Compile`,shortBonus:`Starts automatic bit production`,condition:{kind:`byteCreated`}},{id:`pingOfDeath`,details:`Counts every Ping you have ever made, across Purges and Reboots.`,name:`Ping of Death`,group:`firstSession`,trigger:`Ping 256 times`,short:`Ping ×256`,shortBonus:`Ping bonus lasts 2× as long`,bonus:`Ping bonus fades ${Or}%/s (was 1%/s)`,effect:{kind:`pingDecay`,value:Or},condition:{kind:`counter`,key:`pings`,min:256}},{id:`pressAnyKey`,name:`Press any key`,group:`firstSession`,trigger:`Ping ${kr} times`,short:`Ping ×${kr}`,shortBonus:`Each Ping +10%`,bonus:`Each Ping adds 10% bonus (was 5%)`,effect:{kind:`pingTap`,value:10},condition:{kind:`counter`,key:`pings`,min:kr}},...Dr.map((e,t)=>({id:`bitrateGain${t+1}`,name:[`Baud to the bone`,`Bit by bit`,`Full throttle`][t],group:`firstSession`,trigger:`Reach ${e/8} B Capacity`,short:`${e/8} B Capacity`,shortBonus:`Bitrate ×2`,bonus:t===2?`Bitrate ×2 (full pace)`:`Bitrate ×2`,...t===2?{details:`Full pace: Bitrate = √Capacity in B/s.`}:{},condition:{kind:`introCapacity`,minBits:e}})),{id:vr,name:`A round thousand`,group:`firstSession`,trigger:`Reach 1 KB Data Stream capacity`,short:`1 KB Capacity`,shortBonus:`Unlocks Storage Pools`,condition:{kind:`storagePoolMilestone`}},...[[`foundrySprint`,`Steady Does It`,`Apply 1× and let a Storage Pool fill`,`Fill Staging at 1×`,`1 hour`,`Apply 1× on a pool or the Data Stream and wait for an affected pool’s Staging to fill. No benchmark needed.`],[`foundrySlowWins`,`Quick Start`,`Apply a faster speed and reach 25% Staging`,`Reach 25% at a faster speed`,`10 minutes`,`After Steady Does It, apply a speed above 1× while Staging is below a quarter. Let an affected pool reach 25%.`],[`foundryHandoff`,`Local Control`,`Try a different speed in a TB+ pool`,`Use a different speed in a TB+ pool`,`1 minute`,`After Quick Start, apply a speed different from the Data Stream in a TB or larger pool. Let it reach full at 1× or 25% at a faster speed.`]].map(([e,t,n,r,i,a])=>({id:e,name:t,trigger:n,short:r,details:a,group:`foundrySpeed`,shortBonus:`Speed cooldown ${i}`,bonus:`Foundry speed cooldown: ${i}`,condition:{kind:`counter`,key:e,min:1},...e===`foundryHandoff`?{reveal:{kind:`foundrySpeedUnlocked`,min:4}}:{}})),...xr.map((e,t)=>({id:`reclaim${t+1}`,name:[`Flush with success`,`Garbage, collected`,`Marie Kondo'd`,`Swamp drained`,`The Great Flushening`][t],group:`foundry`,trigger:e===1?`Flush a Storage pool for the first time`:t===xr.length-1?`Flush every Storage pool at least once`:`Flush ${e} different Storage pools`,short:e===1?`Flush a pool`:t===xr.length-1?`Flush every pool`:`Flush ${e} pools`,...wr(Sr[t]),condition:{kind:`poolsCompacted`,min:e}})),...J.map((e,t)=>({id:`tier${String(t+1).padStart(2,`0`)}Bought`,name:br[t],group:`tierLadder`,trigger:`Buy your first ${e.name}`,short:`Buy ${e.symbol}`,...t===0&&{shortBonus:`+0.1 per-level multiplier`,bonus:`Per-level multiplier ×${1 .toFixed(1)} → ×${1.1.toFixed(1)}`},condition:{kind:`tierPurchased`,tierId:e.id}})),{id:`quettaSpent`,details:`You must click Restage yourself; Auto Restage does not count. Afterwards Quettabytes arrive 1 every 10 s at 1 completed level, every 5 s at 10, every 3.33 s at 100.`,name:`Quetta broke`,group:`tierLadder`,trigger:`Restage while holding 0 Quettabytes`,short:`Restage at 0 QB`,reveal:{kind:`anyOf`,conditions:[{kind:`tierPurchased`,tierId:`tier10`},{kind:`achievementEarned`,id:`tier10Bought`}]},shortBonus:`QB credited without balance`,bonus:`Quettabytes credited regardless of balance`,condition:{kind:`counter`,key:`emptyRestages`,min:1}},{id:`mooresLaw`,name:`Moore's Law`,group:`earlyFactory`,trigger:`Scale Up twice within 18 seconds of play`,short:`Scale Up ×2 in 18 s`,reveal:{kind:`anyOf`,conditions:[{kind:`scaleUpRevealed`},{kind:`achievementEarned`,id:`mooresLaw`}]},condition:{kind:`counter`,key:`quickScaleUps`,min:1}},{id:`tickTock`,name:`Tick tock`,group:`earlyFactory`,trigger:`Buy your first Accelerate level`,short:`Accelerate 1`,condition:{kind:`clockSpeedLevel`,min:1}},{id:`megahertzMyth`,name:`Megahertz myth`,group:`earlyFactory`,trigger:`Reach Accelerate level 10`,short:`Accelerate 10`,shortBonus:`Accelerate starts at 10 B`,bonus:`Accelerate starts at 10 B instead of 1,000 B.`,condition:{kind:`clockSpeedLevel`,min:10}},{id:`warrantyVoid`,name:`Warranty void`,group:`earlyFactory`,trigger:`Overclock for the first time`,short:`Overclock`,reveal:{kind:`anyOf`,conditions:[{kind:`tierPurchased`,tierId:`tier10`},{kind:`achievementEarned`,id:`tier10Bought`}]},condition:{kind:`overclocked`}},{id:Tr,details:`Any button on any screen works, as long as all ten clicks are on the same one. Automation does not count, and clicking a different button in between starts the count over. Buy max makes each purchase buy every affordable level.`,name:`Click fast, buy max`,group:`earlyFactory`,trigger:`Click one button 10× within 1 second`,short:`Click ×10 in 1 s`,shortBonus:`Unlocks Buy max`,bonus:`Unlocks Buy max (Firmware → Prestige)`,progressLabel:`Best`,condition:{kind:`anyOf`,conditions:[{kind:`counter`,key:`maxRapidClicks`,min:10},{kind:`legacyBuyMax`}]}},...gr.map((e,t)=>({id:`levelPower${t+1}`,name:[`High five`,`Five alive`,`Take five`,`The Fifth Element`,`Jackson 5`,`Six pack`,`Lucky seven`,`Eight is enough`,`Cloud nine`,`Perfect ten`][t],group:`levelPower`,trigger:`Complete ${hr(e)} levels on ${J[e-1].name}`,short:`${J[e-1].symbol} level ${hr(e)}`,shortBonus:`+${lr} per-level multiplier`,bonus:`Per-level multiplier +${lr} (×${_r} with all ten)`,condition:{kind:`tierLevel`,tierId:J[e-1].id,min:hr(e)+1}})),{id:`overclockStep1`,name:`Patient Overclock`,group:`overclockStep`,short:`First Overclock at 6+`,shortBonus:`Overclock step −1`,trigger:`First Overclock of a Purge at 6+ levels`,bonus:`Overclock step +4 → +3`,details:`Levels are completed last-tier levels. The Overclock step is how many more completed levels each later Overclock needs than the one before.`,condition:{kind:`counter`,key:`maxFirstOverclock`,min:6}},{id:`overclockStep2`,name:`Overclock fast`,group:`overclockStep`,short:`Purge with ≤10 Scale Ups per Overclock`,shortBonus:`Overclock step −1`,trigger:`Purge with ≤10 Scale Ups per Overclock`,bonus:`Overclock step +3 → +2`,details:`After earning Patient Overclock, reach Overclock readiness and Purge. The Scale Up counter must stay at 10 or less in each stretch, including the stretch before Purge. Each Overclock starts a new count. Scale Up Head Start counts; Accelerate is allowed.`,condition:{kind:`counter`,key:`acceleratelessOverclocks`,min:1}},{id:`overclockStep3`,name:`Beyond Googol`,group:`overclockStep`,short:`DeGoogol, Overclock at 12+`,shortBonus:`Overclock step −1`,trigger:`After DeGoogol, Overclock at 12+ levels`,bonus:`Overclock step +2 → +1`,details:`Counts only after Overclock fast. Levels are completed last-tier levels.`,condition:{kind:`counter`,key:`overflowDeepOverclock`,min:1}},{id:`powerUser`,name:`Power user`,group:`power`,trigger:`Unlock Power (find it under the Data tab)`,short:`Unlock Power`,condition:{kind:`powerPageUnlocked`}},{id:`batteriesIncluded`,name:`Batteries included`,group:`power`,trigger:`Build your first Battery`,short:`First Battery`,condition:{kind:`computeEntityBuilt`,fromIndex:1}},{id:`turboButton`,name:`Turbo button`,group:`power`,trigger:`Activate your first Turbo Boost`,short:`First Turbo`,condition:{kind:`counter`,key:`turboBoosts`,min:1}},{id:`stackOverflow`,name:`Stack Overflow`,group:`power`,trigger:`Stack a Boost to its maximum`,short:`Max Boost stack`,condition:{kind:`counter`,key:`maxBoostStack`,min:1}},{id:`coldFusion`,name:`Cold fusion`,group:`power`,trigger:`Build your first Fusion`,short:`First Fusion`,condition:{kind:`computeEntityBuilt`,fromIndex:9}},{id:`justGoogolIt`,name:`Just Googol it`,group:`firstPurge`,trigger:`Reach 1 Googol Bytes`,short:`1 Googol Bytes`,reveal:{kind:`storageUnlocked`},condition:{kind:`googolReached`}},{id:`remindMeLater`,name:`Remind me later`,group:`secrets`,secret:!0,trigger:`Leave a Purge pending for over 1 hour of play`,short:`Purge pending >1 h`,shortBonus:`A snooze button for your snooze button`,condition:{kind:`purgeWait`}},{id:`nap`,name:`Nap`,group:`firstPurge`,trigger:`Stay away for 4 hours in one go`,short:`4 h away`,progressLabel:`Best (h)`,condition:{kind:`counter`,key:`longestSleepHours`,min:4}},{id:`siesta`,name:`Siesta`,group:`firstPurge`,trigger:`Stay away for 8 hours in one go`,short:`8 h away`,progressLabel:`Best (h)`,condition:{kind:`counter`,key:`longestSleepHours`,min:8}},{id:`sweetDreams`,name:`Sweet Dreams`,group:`firstPurge`,trigger:`Stay away for 16 hours in one go`,short:`16 h away`,progressLabel:`Best (h)`,condition:{kind:`counter`,key:`longestSleepHours`,min:16}},{id:`hibernate`,name:`Hibernate`,group:`firstPurge`,trigger:`Stay away for 24 hours in one go`,short:`24 h away`,progressLabel:`Best (h)`,condition:{kind:`counter`,key:`longestSleepHours`,min:24}},{id:`startAllOver`,name:`Wait, do I start all over?`,group:`firstPurge`,trigger:`Purge for the first time`,short:`Purge`,condition:{kind:`lifetimePurges`,min:1}},{id:`tenTypes`,name:`There are 10 types of people`,group:`firstPurge`,trigger:`Purge at least 2 times`,short:`Purge ×2`,condition:{kind:`lifetimePurges`,min:2}},{id:`scriptKiddie`,name:`Script kiddie`,group:`firstPurge`,trigger:`Unlock your first autobuyer`,short:`First autobuyer`,condition:{kind:`autobuyers`,mode:`any`}},{id:`jumpTheQueue`,name:`Jump the Queue`,group:`firstPurge`,reveal:{kind:`autobuyers`,mode:`any`},short:`Start 3 tiers ahead of autobuyers`,trigger:`Start 3 tiers ahead of a lower autobuyer`,details:`Your chosen tier must have zero owned units and an unlocked autobuyer. A lower tier must own units and have an enabled autobuyer that can afford its next purchase from the same Bits balance before you buy. The current Buy mode decides whether it needs one unit or the rest of a level. Each tier counts once, across resets. Afterwards tier autobuyers prioritize tiers with zero owned units, in KB → QB order within each group.`,shortBonus:`Autobuyers start empty tiers first`,bonus:`Autobuyers fill empty tiers first`,condition:{kind:`queueJumpTiers`,min:3}},{id:`hex10`,name:`0x10`,group:`firstPurge`,trigger:`Purge at least 16 times`,short:`Purge ×16`,shortBonus:`Purge Dividend level 1, free`,bonus:`Unlocks a 10% Purge Dividend`,condition:{kind:`lifetimePurges`,min:16}},{id:`cronJob`,name:`Cron job`,group:`firstPurge`,trigger:`Unlock every tier autobuyer`,short:`All autobuyers`,condition:{kind:`autobuyers`,mode:`all`}},{id:`noHands`,name:`Look ma, no hands`,group:`secrets`,secret:!0,trigger:`Purge with no manual tier purchase`,short:`Hands-free Purge`,shortBonus:`A round of applause. No hands involved.`,condition:{kind:`counter`,key:`handsFreePurges`,min:1}},{id:`stillClicker`,name:`Oh, it's still a clicker game!`,group:`secrets`,secret:!0,trigger:`Ping while every tier autobuyer is unlocked`,short:`Ping, all automated`,shortBonus:`A mouse click, signed by the mouse`,condition:{kind:`counter`,key:`automatedPings`,min:1}},{id:`lossless`,name:`Lossless`,group:`latePurge`,trigger:`Buy your first Compression level`,short:`Compression 1`,condition:{kind:`doublePpLevel`,min:1}},{id:`middleOut`,name:`Middle-out`,group:`latePurge`,trigger:`Reach Compression level 5`,short:`Compression 5`,condition:{kind:`doublePpLevel`,min:5}},{id:`zipBomb`,name:`Zip bomb`,group:`latePurge`,trigger:`Compress until 1 power earns 1 PP`,short:`1 power per PP`,condition:{kind:`onePowerPerPp`}},{id:`howHardCanItBe`,name:`How hard can it be?`,group:`factoryChallenges`,trigger:`Enter your first challenge`,short:`Enter a challenge`,shortBonus:`No points. Still worth a star.`,condition:{kind:`challengeMilestone`,check:`entered`}},{id:`altF4`,name:`Alt+F4`,group:`factoryChallenges`,trigger:`Exit a challenge`,short:`Exit a challenge`,shortBonus:`No points. Still worth a star.`,condition:{kind:`challengeMilestone`,check:`exited`}},{id:`f1ForHelp`,name:`F1 for help`,group:`factoryChallenges`,trigger:`Complete F1`,short:`Complete F1`,condition:{kind:`challengeMilestone`,check:`completed`,id:`F1`}},{id:`f5f5f5`,name:`F5 F5 F5`,group:`factoryChallenges`,trigger:`Survive three refreshes in one F5 run`,short:`3 refreshes in F5`,condition:{kind:`challengeMilestone`,check:`runRefreshes`,min:3}},{id:`outOfMemory`,name:`Out of memory`,group:`factoryChallenges`,trigger:`Complete F8`,short:`Complete F8`,condition:{kind:`challengeMilestone`,check:`completed`,id:`F8`}},{id:`blueScreen`,name:`Blue Screen`,group:`factoryChallenges`,trigger:`Lose a cycle to Bit Rot in F9`,short:`Bit Rot restart`,shortBonus:`No points. Still worth a star.`,condition:{kind:`challengeMilestone`,check:`bitRotLoss`}},{id:`functionRow`,name:`Function row`,group:`factoryChallenges`,trigger:`Complete F1–F12`,short:`Complete F1–F12`,shortBonus:`No points. Still worth a star.`,condition:{kind:`challengeMilestone`,check:`completedRange`,from:1,to:12}},{id:`f13Exists`,name:`F13 exists, apparently`,group:`factoryChallenges`,trigger:`Complete any challenge past F12`,short:`Complete F13+`,shortBonus:`No points. Still worth a star.`,condition:{kind:`challengeMilestone`,check:`completedAbove`,number:12}},{id:`brokenPencil`,name:`Broken Pencil`,group:`factoryChallenges`,trigger:`Win a Factory challenge you have already beaten`,short:`Win a repeated Factory challenge`,shortBonus:`No points. Still worth a star.`,condition:{kind:`counter`,key:`factoryChallengeRepeatWin`,min:1}},{id:`whileTrue`,name:`while (true)`,group:`latePurge`,trigger:`Run Auto-Purge at a 1 second interval`,short:`Auto-Purge 1 s`,condition:{kind:`fastAutoPurge`}},{id:`notABug`,name:`It's not a bug, it's a feature`,group:`latePurge`,trigger:`Pass 1 Googol Bytes in Overflow mode`,short:`Googol in Overflow`,reveal:{kind:`fastAutoPurge`},condition:{kind:`overflowPastGoogol`}},{id:`bit64`,name:`64-bit upgrade`,group:`latePurge`,trigger:`Purge at least 64 times`,short:`Purge ×64`,condition:{kind:`lifetimePurges`,min:64}},{id:`devOps`,name:`DevOps`,group:`latePurge`,trigger:`Unlock every global automation`,short:`Unlock every automation`,condition:{kind:`allGlobalAutomations`}},{id:`someoneElsesComputer`,name:`The cloud is just someone else's computer`,group:`latePurge`,trigger:`Buy your first Supercloud`,short:`First Supercloud`,reveal:{kind:`computeFlopsPageUnlocked`},condition:{kind:`superCloudOwned`}},{id:`offAndOn`,name:`Have you tried turning it off and on again?`,group:`reboot`,trigger:`Reboot for the first time`,short:`Reboot`,condition:{kind:`eraCount`,min:1}},{id:`rmRf`,name:`rm -rf`,group:`reboot`,trigger:`Reformat the Byte Foundry`,short:`Reformat Foundry`,condition:{kind:`counter`,key:`reformats`,min:1}},{id:`broadband`,name:`Broadband`,group:`reboot`,trigger:`Reformat the Byte Foundry 5 times`,short:`Reformat Foundry ×5`,condition:{kind:`counter`,key:`reformats`,min:5}},{id:`kernelPanic`,name:`Kernel panic`,group:`secrets`,secret:!0,trigger:`Reboot twice within an hour of play`,short:`Reboot ×2 in 1 h`,shortBonus:`A rubber duck in crisis counselling`,condition:{kind:`counter`,key:`quickReboots`,min:1}},{id:`blinkOfAnEye`,name:`Blink of an eye`,group:`secrets`,secret:!0,short:`Upgrade any autobuyer to 100 ms or less`,shortBonus:`A photo of your eyelids, from the inside`,condition:{kind:`counter`,key:`fastAutobuyerUpgrade`,min:1}},{id:`selfDestructMessage`,name:`This message will self-destruct in 5 seconds`,group:`secrets`,secret:!0,short:`Set achievement notifications to 5 seconds`,shortBonus:`A receipt that’s already ash`,condition:{kind:`counter`,key:`selfDestructMessage`,min:1}},{id:`titleDeed`,name:`Title Deed`,group:`secrets`,secret:!0,short:`Expand a title to read its description`,shortBonus:`A deed to one square pixel`,condition:{kind:`counter`,key:`titleDescriptionOpened`,min:1}},{id:`feelingWacky`,name:`Im feeling wacky`,group:`secrets`,secret:!0,short:`Jump to the first Manual search result`,shortBonus:`A search engine with no brakes`,condition:{kind:`counter`,key:`manualLuckySearch`,min:1}},{id:`bitsOrBytes`,name:`2B || ~2b?`,group:`secrets`,secret:!0,short:`Select both Buy modes`,shortBonus:`A bit part in Hamlet.`,unlockFlavor:`That’s the question.`,condition:{kind:`counter`,key:`buyModesTried`,min:3}},{id:`loremIpsum`,name:`Lorem Ipsum`,group:`secrets`,secret:!0,short:`Find the filler text in the Manual`,shortBonus:`Placeholder reward goes here`,condition:{kind:`counter`,key:`manualPlaceholderOpened`,min:1}},{id:`writeThatDown`,name:`Write that down!`,group:`secrets`,secret:!0,short:`Make a local backup of your progress`,shortBonus:`A pen with unlimited undo`,condition:{kind:`counter`,key:`manualBackupMade`,min:1}},{id:`rtfm`,name:`RTFM`,group:`secrets`,secret:!0,trigger:`Open the Manual from an achievement`,short:`Tap an achievement ⓘ`,shortBonus:`A bookmark for the page you won’t read`,condition:{kind:`counter`,key:`manualLinks`,min:1}},{id:`darkModeEnjoyer`,name:`Dark mode enjoyer`,group:`secrets`,secret:!0,trigger:`Switch the theme 10 times in one session`,short:`Switch theme 10× in a session`,shortBonus:`Sunglasses for your monitor`,condition:{kind:`counter`,key:`themeSwitches`,min:10}},{id:`notFound`,name:`404 Not Found`,group:`secrets`,secret:!0,short:`Open the onion address on the Dark Web`,shortBonus:`An onion with no forwarding address`,condition:{kind:`counter`,key:`darkWebAddressTapped`,min:1}},{id:`theCodeIsALie`,name:`The Code Is a Lie`,group:`secrets`,secret:!0,short:`Tap Cheat Codes in the Manual`,shortBonus:`A slice of cake that isn’t there`,condition:{kind:`counter`,key:`manualCheatCodesOpened`,min:1}},{id:`ctrlAltDel`,name:`Ctrl+Alt+Del`,group:`secrets`,secret:!0,short:`Open the Task Manager`,shortBonus:`One spare Ctrl key. Still no Esc.`,condition:{kind:`counter`,key:`taskManagerOpened`,min:1}},{id:`agreeToTerms`,name:`I have read and agree to the Terms`,group:`secrets`,secret:!0,trigger:`Open the Terms and return within ${Nr/1e3} s`,short:`Skim the Terms in ${Nr/1e3} s`,shortBonus:`A diploma in not reading the fine print`,condition:{kind:`counter`,key:`termsSkimmed`,min:1}},{id:`areYouSure`,name:`Are you sure? [y/N]`,group:`secrets`,secret:!0,short:`Cancel a confirmation`,shortBonus:`A trophy for almost doing something`,condition:{kind:`counter`,key:`confirmCancels`,min:1}},{id:`paymentRequired`,name:`402 Payment Required`,group:`secrets`,secret:!0,trigger:`Tap an unaffordable Buy 10 times in a session`,short:`Tap 10× on a Buy you can't afford`,shortBonus:`A coupon for one free declined payment`,condition:{kind:`counter`,key:`unaffordableTaps`,min:10}},{id:`nightOwl`,name:`Night owl`,group:`secrets`,secret:!0,trigger:`Play between ${jr[0]} and ${jr[1]} AM`,short:`Play at ${jr[0]}–${jr[1]} AM`,shortBonus:`A mug of imaginary coffee`,condition:{kind:`counter`,key:`nightOwl`,min:1}},{id:`flashbang`,name:`Flashbang`,group:`secrets`,secret:!0,trigger:`Switch to the light theme between ${Mr[0]}:00 and ${Mr[1]}:00`,short:`Go light theme at night`,shortBonus:`An apology from the colour white`,condition:{kind:`counter`,key:`flashbang`,min:1}},{id:`webCrawler`,name:`Web crawler`,group:`secrets`,secret:!0,trigger:`Visit every page in the menu in one session`,short:`Visit every page in a session`,shortBonus:`A tiny pair of shoes. You need four.`,condition:{kind:`counter`,key:`webCrawler`,min:1}},{id:`onionRouting`,name:`Onion routing`,group:`secrets`,secret:!0,trigger:`Earn 10 other secret achievements`,short:`Peel 10 secret layers`,shortBonus:`An onion that refuses to identify itself`,condition:{kind:`secretsEarned`,min:10}},{id:`upsideDownMonitor`,name:`Why is my monitor upside down?`,group:`secrets`,secret:!0,short:`Keep the Factory upside down for 10 seconds`,shortBonus:`A gravity-defying warranty.`,unlockFlavor:`Nothing wrong with the hardware. It’s the software that flipped.`,invertToast:!0,condition:{kind:`counter`,key:`factoryUpsideDown`,min:1}},{id:`pandorasBox`,name:`Pandora’s Box`,group:`secrets`,secret:!0,short:`Open your first Dark Web leak`,shortBonus:`A box with no undo button.`,unlockFlavor:`The FBI would like to know your location.`,condition:{kind:`counter`,key:`firstDarkWebLeakOpened`,min:1}},{id:`tearOne`,name:`Tear One`,group:`secrets`,secret:!0,trigger:`Open 3 different leak details in one visit`,short:`Read three discovered leaks in one visit`,shortBonus:`One tissue, end-to-end encrypted.`,unlockFlavor:`Peel back enough layers and even incognito can’t hide the tears.`,condition:{kind:`counter`,key:`darkWebLeaksRead`,min:3}},{id:`popcorn`,name:`Popcorn`,group:`reboot`,trigger:`Earn 100 Kernels in total`,short:`100 Kernels`,condition:{kind:`kernelsEarned`,min:100}}].map(e=>({secret:!1,platformDependent:!1,progressLabel:null,details:null,trigger:null,bonus:null,rewardReplaces:null,effect:null,short:null,shortBonus:null,reveal:void 0,...e})),Fr=[{id:`ping`,name:`Ping`,members:[`helloWorld`,`pingOfDeath`,`pressAnyKey`]},{id:`bitrateGain`,name:`Bitrate gain`,members:Dr.map((e,t)=>`bitrateGain${t+1}`)},{id:`poolReset`,name:`Reclamation`,members:xr.map((e,t)=>`reclaim${t+1}`)},{id:`tierBought`,name:`First purchase`,members:J.map((e,t)=>`tier${String(t+1).padStart(2,`0`)}Bought`)},{id:`accelerate`,name:`Accelerate`,members:[`tickTock`,`megahertzMyth`]},{id:`levelPower`,name:`Level power`,members:gr.map((e,t)=>`levelPower${t+1}`)},{id:`overclockStep`,name:`Overclock step`,members:[`overclockStep1`,`overclockStep2`,`overclockStep3`]}],Ir=Object.fromEntries(Fr.flatMap(e=>e.members.map((t,n)=>[t,{...e,level:n+1}]))),Lr=Object.fromEntries(Pr.map(e=>[e.id,e])),Rr=1024,zr=1e3,Br=1e3,Vr=8*Br**2/10,Hr=(e=1)=>({startBits:8,endBits:.8*Br**(Math.max(1,Math.floor(Number(e)||1))+1)}),Ur=.5,Wr=.9,Gr=8*zr,Kr=8e3,qr=Vr,Jr=[{inputField:`computeCores`,outputField:`computeNodes`,autoFlagField:`autoMergeCoresIntoNode`,timerField:`computeCoresMergeRemainingSeconds`,label:`Cells→Batteries`},{inputField:`computeNodes`,outputField:`computeClusters`,autoFlagField:`autoMergeNodesIntoCluster`,timerField:`computeNodesMergeRemainingSeconds`,label:`Batteries→Packs`},{inputField:`computeClusters`,outputField:`computeNetworks`,autoFlagField:`autoMergeClustersIntoNetwork`,timerField:`computeClustersMergeRemainingSeconds`,label:`Packs→Banks`},{inputField:`computeNetworks`,outputField:`computeGrids`,autoFlagField:`autoMergeNetworksIntoGrid`,timerField:`computeNetworksMergeRemainingSeconds`,label:`Banks→Generators`},{inputField:`computeGrids`,outputField:`computeFabrics`,autoFlagField:`autoMergeGridsIntoFabric`,timerField:`computeGridsMergeRemainingSeconds`,label:`Generators→Turbines`},{inputField:`computeFabrics`,outputField:`computeClouds`,autoFlagField:`autoMergeFabricsIntoCloud`,timerField:`computeFabricsMergeRemainingSeconds`,label:`Turbines→Plants`},{inputField:`computeClouds`,outputField:`computeDatacenters`,autoFlagField:`autoMergeCloudsIntoDatacenter`,timerField:`computeCloudsMergeRemainingSeconds`,label:`Plants→Grids`},{inputField:`computeDatacenters`,outputField:`computeSupercomputers`,autoFlagField:`autoMergeDatacentersIntoSupercomputer`,timerField:`computeDatacentersMergeRemainingSeconds`,label:`Grids→Reactors`},{inputField:`computeSupercomputers`,outputField:`computeMegacomputers`,autoFlagField:`autoMergeSupercomputersIntoMegacomputer`,timerField:`computeSupercomputersMergeRemainingSeconds`,label:`Reactors→Fusions`}],Yr={burst:{multiplier:20,durationSeconds:600,poolBonusPercent:200},standard:{multiplier:5,durationSeconds:3600,poolBonusPercent:50},sustain:{multiplier:2,durationSeconds:36e3,poolBonusPercent:10}},Xr=`sustain`,Zr=[`Cell`,`Battery`,`Pack`,`Bank`,`Generator`,`Turbine`,`Plant`,`Grid`,`Reactor`,`Fusion`],Qr=[`Cells`,`Batteries`,`Packs`,`Banks`,`Generators`,`Turbines`,`Plants`,`Grids`,`Reactors`,`Fusions`],$r=[`computeCores`,`computeNodes`,`computeClusters`,`computeNetworks`,`computeGrids`,`computeFabrics`,`computeClouds`,`computeDatacenters`,`computeSupercomputers`,`computeMegacomputers`],ei=[1,10,100],ti=[9,9,9],ni=1e3,ri=[ni,1e4,1e5],ii=[...ei,...ri],ai=[`KB`,`MB`,`GB`,`TB`,`PB`,`EB`,`ZB`,`YB`,`RB`,`QB`],oi=10*ei.length,si=[1,10,100,1e3],ci=.5,li=86400,ui=14400,di=14400,fi=[4,40,400,4e3,4e4],pi=2e3,mi=1024,hi=.1,gi=.01,_i=.1,vi=Math.floor(Math.log2(mi)),yi=.9,bi=.01,xi={speedUp:8,scaleUp:16,restage:32,overclock:64,purge:128},Si={speedUp:{baseCost:8,baseSeconds:1},scaleUp:{baseCost:16,baseSeconds:64},restage:{baseCost:32,baseSeconds:128},overclock:{baseCost:32,baseSeconds:256},purge:{baseCost:64,baseSeconds:1024}},Ci={baseCost:100,baseSeconds:16},wi=.01,Ti=1e3,Ei=.1,Di=.01,Oi=.01,ki=.1,Ai=1e3,ji=1e30,Mi=1e-4,Ni=[{id:`flop01`,name:`Cores`,outputLabel:`KFlops`,symbol:`KF`,baseCostPP:1e3,boostsTierId:`tier01`},{id:`flop02`,name:`Chips`,outputLabel:`MFlops`,symbol:`MF`,baseCostPP:1e6,boostsTierId:`tier02`},{id:`flop03`,name:`Servers`,outputLabel:`GFlops`,symbol:`GF`,baseCostPP:1e9,boostsTierId:`tier03`},{id:`flop04`,name:`Racks`,outputLabel:`TFlops`,symbol:`TF`,baseCostPP:1e12,boostsTierId:`tier04`},{id:`flop05`,name:`Pods`,outputLabel:`PFlops`,symbol:`PF`,baseCostPP:1e15,boostsTierId:`tier05`},{id:`flop06`,name:`Clusters`,outputLabel:`EFlops`,symbol:`EF`,baseCostPP:1e18,boostsTierId:`tier06`},{id:`flop07`,name:`Datacenters`,outputLabel:`ZFlops`,symbol:`ZF`,baseCostPP:1e21,boostsTierId:`tier07`},{id:`flop08`,name:`Regions`,outputLabel:`YFlops`,symbol:`YF`,baseCostPP:1e24,boostsTierId:`tier08`},{id:`flop09`,name:`Clouds`,outputLabel:`RFlops`,symbol:`RF`,baseCostPP:1e27,boostsTierId:`tier09`},{id:`flop10`,name:`Superclouds`,outputLabel:`QFlops`,symbol:`QF`,baseCostPP:1e30,boostsTierId:`tier10`}],Pi=Object.assign(Object.create(null),Object.fromEntries(Ni.map(e=>[e.id,e]))),Fi=Object.assign(Object.create(null),Object.fromEntries(Ni.map((e,t)=>[e.id,t]))),Ii=Bn,Li=[0,10,60,600,3600,21600,86400],Ri=[0,1.5,2,5,10,100],zi=1e-5,Bi=[{id:`hyperscalerEfficiency`,levelField:`hyperscalerEfficiencyLevel`,costBase:1,costGrowth:10,maxLevel:10},{id:`eonAmplifier`,levelField:`eonAmplifierLevel`,costBase:10,costGrowth:10,maxLevel:9}],Vi=Object.assign(Object.create(null),Object.fromEntries(Bi.map(e=>[e.id,e]))),Hi=(...e)=>t=>t.theme.game?K(...e):null,Ui={light:{frame:14,white:20},dark:{frame:10,white:4}},Wi=Hi`
  border: ${e=>e.theme.game.frameWidth??`1.5px`} solid color-mix(in srgb, ${e=>e.theme.game.frame} 55%, ${e=>e.theme.color.border});
  border-radius: ${e=>e.theme.game.corner??e.theme.radius.lg};
  background-image: ${e=>e.theme.game.edge?`${e.theme.game.edge}, `:``}linear-gradient(
    to bottom,
    ${e=>e.theme.game.gloss?`color-mix(in srgb, ${e.theme.game.frame} ${Ui[e.theme.mode].frame}%, color-mix(in srgb, white ${Ui[e.theme.mode].white}%, transparent)), transparent 1.4rem`:`color-mix(in srgb, ${e.theme.game.frame} 9%, transparent), transparent 2.5rem`}
  );
  ${e=>e.theme.game.edge&&`background-size: 100% 2px, auto; background-repeat: no-repeat;`}
  box-shadow:
    inset 0 1px 0 ${e=>e.theme.game.bevelHigh},
    inset 0 -2px 0 ${e=>e.theme.game.bevelLow},
    0 4px 14px ${e=>e.theme.game.depth};
`,Gi=t((e=>{var t=Symbol.for(`react.transitional.element`),n=Symbol.for(`react.fragment`);function r(e,n,r){var i=null;if(r!==void 0&&(i=``+r),n.key!==void 0&&(i=``+n.key),`key`in n)for(var a in r={},n)a!==`key`&&(r[a]=n[a]);else r=n;return n=r.ref,{$$typeof:t,type:e,key:i,ref:n===void 0?null:n,props:r}}e.Fragment=n,e.jsx=r,e.jsxs=r})),Ki=t(((e,t)=>{t.exports=Gi()})),Y=Ki(),qi={primary:`accent`,success:`good`,prestige:`warn`,info:`info`,smart:`violet`,neutral:`textMuted`,ghost:`textMuted`,danger:`danger`,plain:`text`},Ji=({variant:e,color:t,theme:n,disabled:r})=>{let i=e&&qi[e];return i?r?n.color.disabled:n.color[i]:t},Yi={white:`255, 255, 255`,darkgrey:`169, 169, 169`},Xi=e=>{let t=e.replace(`#`,``),n=t.length===3?t.split(``).map(e=>e+e).join(``):t,r=parseInt(n,16);return`${r>>16&255}, ${r>>8&255}, ${r&255}`},Zi=e=>e?e.startsWith(`#`)?Xi(e):Yi[e]??`255, 255, 255`:`255, 255, 255`,Qi=jn`
  0%, 100% { box-shadow: 0 0 0 0 rgba(var(--glow-rgb), 0); }
  50% { box-shadow: 0 0 8px 2px rgba(var(--glow-rgb), 0.55); }
`,$i=jn`
  0%, 100% { box-shadow: var(--game-bevel), 0 3px 0 var(--game-ledge), 0 0 0 0 rgba(var(--glow-rgb), 0); }
  50% { box-shadow: var(--game-bevel), 0 3px 0 var(--game-ledge), 0 0 10px 2px rgba(var(--glow-rgb), 0.6); }
`,ea=Hi`
  --game-bevel: inset 0 1px 0 ${e=>e.theme.game.bevelHigh};
  --game-ledge: color-mix(in srgb, ${e=>Ji(e)??e.theme.color.borderStrong} 45%, ${e=>e.theme.game.depth});
  border-width: 2px;
  border-radius: ${e=>e.theme.game.corner??`9px`};
  background-image: ${e=>e.$progress==null&&e.$secondaryProgress==null?`linear-gradient(to bottom, ${e.theme.game.bevelHigh}, transparent 60%)`:null};
  box-shadow: var(--game-bevel), 0 3px 0 var(--game-ledge);
  animation: ${e=>e.$pulse&&!e.disabled?K`${$i} 1.8s ease-in-out infinite`:`none`};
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
`,ta=e=>Math.min(100,Math.max(0,e??0)),na=({disabled:e,$progress:t,$secondaryProgress:n,$progressColor:r,$secondaryProgressColor:i,theme:a})=>{if(t==null&&n==null)return null;let o=r??a.color.good,s=i??a.color.warn,c=e?`20`:`61`,l=e?`20`:`52`;return K`
    background: linear-gradient(
      to right,
      ${o}${c} 0%,
      ${o}${c} var(--fill-start, 0%),
      ${s}${l} var(--fill-start, 0%),
      ${s}${l} var(--fill-end, 0%),
      transparent var(--fill-end, 0%),
      transparent 100%
    ), ${a.color.surfaceSunken};
  `},ra=({style:e,$progress:t,$secondaryProgress:n})=>{if(t==null&&n==null)return{style:e};let r=ta(t),i=ta(r+(n??0));return{style:{...e,"--fill-start":`${r}%`,"--fill-end":`${i}%`}}},ia=q.button.withConfig({shouldForwardProp:e=>e!==`variant`}).attrs(ra)`
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 0.95em;
  font-weight: 600;
  margin: 0;
  padding: 0.5em 0.9em;
  border-radius: 6px;
  color: ${Ji};
  border: 1.5px solid ${Ji};
  background: ${e=>e.theme.color.surfaceSunken};
  ${na}
  cursor: ${e=>e.disabled?`not-allowed`:`pointer`};
  --glow-rgb: ${e=>Zi(Ji(e))};
  animation: ${e=>e.$pulse&&!e.disabled?K`${Qi} 1.8s ease-in-out infinite`:`none`};
  transition: filter 0.15s ease, transform 0.05s ease;

  &:hover:not(:disabled) {
    filter: brightness(1.25);
  }

  &:active:not(:disabled) {
    transform: scale(0.97);
  }

  &:focus-visible {
    outline: 2px solid ${Ji};
    outline-offset: 2px;
  }

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }

  ${ea}
`,aa=q.span.attrs({"aria-hidden":!0})`
  flex: 0 0 auto;
`,oa=q.span`
  flex: 1 1 auto;
  min-width: 0;
  overflow: hidden;
  text-align: center;
  text-overflow: ellipsis;
  white-space: nowrap;
`,sa=/^[^\p{L}\p{N}$€£(\[{"'“‘…+\-−×]/u,ca=({children:e})=>{let t=Array.isArray(e)?e:[e];if(!t.every(e=>typeof e==`string`||typeof e==`number`))return(0,Y.jsx)(oa,{children:e});let n=t.join(``),r=n.indexOf(` `);return r===-1||!sa.test(n)?(0,Y.jsx)(oa,{children:n}):(0,Y.jsxs)(Y.Fragment,{children:[(0,Y.jsx)(aa,{children:n.slice(0,r+1)}),(0,Y.jsx)(oa,{children:n.slice(r+1)})]})},la=q.span`
  position: absolute;
  width: 1px;
  height: 1px;
  padding: 0;
  margin: -1px;
  overflow: hidden;
  clip: rect(0, 0, 0, 0);
  white-space: nowrap;
  border: 0;
`,ua=`[aria-modal="true"]:not([data-guide-sheet]), [data-nav-overlay], [data-guide-blocker]`,da=`[data-achievement-toast]`,fa=[`aria-modal`,`data-guide-sheet`,`data-nav-overlay`,`data-guide-blocker`,`data-achievement-toast`],pa=(e=!1)=>!!document.querySelector(e?ua:`${ua}, ${da}`),ma=(e,{ignoreAchievementToasts:t=!1}={})=>{let[n,r]=(0,W.useState)(null);return(0,W.useLayoutEffect)(()=>{if(!e){r(null);return}let n=()=>{let e=pa(t);r(n=>n?.ignoreAchievementToasts===t&&n.blocked===e?n:{ignoreAchievementToasts:t,blocked:e})},i=new MutationObserver(n);return i.observe(document.body,{childList:!0,subtree:!0,attributeFilter:fa}),n(),()=>i.disconnect()},[e,t]),e&&(n?.ignoreAchievementToasts!==t||n.blocked)},ha=12e3,ga=q.aside`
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
`,_a=e=>(document.addEventListener(`visibilitychange`,e),()=>document.removeEventListener(`visibilitychange`,e)),va=()=>document.visibilityState!==`hidden`,ya=(e,t,n,r=!0)=>{let i=(0,W.useRef)(null),[a,o]=(0,W.useState)(null),s=n.join(`,`);return(0,W.useEffect)(()=>{if(i.current?.epoch!==e&&(i.current={epoch:e,ids:new Set(t)}),!r)return;let n=s?s.split(`,`).filter(e=>!i.current.ids.has(e)):[];if(n.length){for(let e of n)i.current.ids.add(e);o(t=>({epoch:e,ids:[...t?.epoch===e?t.ids:[],...n]}))}},[e,t,s,r]),{ids:r&&a?.epoch===e?a.ids.filter(e=>n.includes(e)):[],dismiss:()=>o(null)}},ba=({title:e,summary:t,bottomClearance:n,reserveMeter:r,onOpen:i,onDismiss:a})=>{let[o,s]=(0,W.useState)(!1),[c,l]=(0,W.useState)(!1),u=(0,W.useRef)(a);return(0,W.useEffect)(()=>{u.current=a},[a]),(0,W.useEffect)(()=>{if(o||c)return;let e=setTimeout(()=>u.current(),ha);return()=>clearTimeout(e)},[o,c]),(0,Y.jsxs)(ga,{"data-notice-center":!0,"aria-label":`New Factory Challenges`,$bottomClearance:n,$reserveMeter:r,onPointerEnter:e=>{e.pointerType===`mouse`&&s(!0)},onPointerLeave:()=>s(!1),onFocus:()=>l(!0),onBlur:e=>{e.currentTarget.contains(e.relatedTarget)||l(!1)},children:[(0,Y.jsxs)(`div`,{children:[(0,Y.jsx)(`p`,{children:(0,Y.jsx)(`strong`,{children:e})}),(0,Y.jsx)(`small`,{children:t})]}),(0,Y.jsxs)(`div`,{className:`actions`,children:[(0,Y.jsx)(`button`,{type:`button`,onClick:i,children:`View Challenges`}),(0,Y.jsx)(`button`,{type:`button`,onClick:a,children:`Dismiss`})]})]})},xa=({ids:e,eligible:t,...n})=>{let r=(0,W.useSyncExternalStore)(_a,va,()=>!0),i=!!(t&&e.length&&r),a=ma(i),o=i&&!a,s=o?e.map(e=>er[e]?.codename).filter(Boolean):[],c=e.length===1?`Factory Challenge unlocked`:`${e.length} Factory Challenges unlocked`,l=s.slice(0,2).join(` · `)+(s.length>2?` +${s.length-2} more`:``);return(0,Y.jsxs)(Y.Fragment,{children:[(0,Y.jsx)(la,{"aria-live":`polite`,"aria-atomic":`true`,role:`status`,children:o?`${c}. ${l}`:``}),o&&(0,Y.jsx)(ba,{title:c,summary:l,...n},e.join(`,`))]})},Sa={scaleUp:{startCost:10,maxLevel:6},overclock:{startCost:50,maxLevel:10}},Ca=(e,t)=>{let n=Object.hasOwn(Sa,e)?Sa[e].maxLevel:0;return Number.isFinite(t)?Math.max(0,Math.min(n,Math.floor(t))):0},wa=(e,t)=>Ca(t,e?.factoryTuning?.[t]),Ta=(e,t)=>{if(!Object.hasOwn(Sa,t))return null;let n=Sa[t],r=wa(e,t);return r<n.maxLevel?n.startCost*10**r:null},Ea=e=>({scaleUp:wa(e,`scaleUp`),overclock:wa(e,`overclock`)}),Da=e=>Number.isFinite(e)&&e>=0,Oa=e=>{if(Array.isArray(e.era?.recentPrestiges))return e.era.recentPrestiges.slice(0,10);let t=e.prestigeMuseum?.history;return Array.isArray(t)?t.slice(0,10).map(e=>({kind:`purge`,number:e?.purgeNumber,seconds:null})):[]},ka=(e,t,n,r)=>[{kind:t,number:n,seconds:Da(r)?r:null},...Oa(e).slice(0,9)],Aa=[`restage`,`scaleUp`,`overclock`],ja=e=>Number.isSafeInteger(e)&&e>=0,Ma=e=>Number.isFinite(e)&&e>=0,Na=(e,t)=>t(e)?e:null,Pa=e=>Math.round(e*100)/100,Fa=e=>Object.fromEntries(Aa.map(t=>[t,e(t)])),Ia=e=>{let t=(Array.isArray(e?.runs)?e.runs:[]).filter(e=>Array.isArray(e)&&ja(e[0])&&e[0]>0).slice(0,20).map(([e,t])=>[e,Na(t,Ma)]);return{number:Na(e?.number,ja),within:Na(e?.within,ja),count:Math.max(t.length,ja(e?.count)?e.count:0),runs:t,...e?.endedEarly===!0?{endedEarly:!0}:{}}},La=e=>({purge:Na(e?.purge,ja),overclocks:Na(e?.overclocks,ja),restages:Na(e?.restages,ja),since:Fa(t=>Na(e?.since?.[t],Ma)),open:Fa(t=>e?.open?.[t]===!0&&Ia(e?.groups?.[t]?.[0]).runs.length>0),groups:Fa(t=>(Array.isArray(e?.groups?.[t])?e.groups[t]:[]).slice(0,10).map(Ia).filter(e=>e.runs.length>0))}),Ra=(e,t,{clock:n,startedAt:r,run:i,number:a,within:o})=>{if(i===null)return e;let s=e.groups[t],c=Ma(r)&&n>=r?Pa(n-r):null,l=e.open[t]&&s.length>0?s[0]:{count:0,runs:[]},u={number:a,within:o,count:l.count+1,runs:l.runs.length<20?[...l.runs,[i,c]]:l.runs},d=e.open[t]?s.slice(1):s;return{...e,open:{...e.open,[t]:!0},groups:{...e.groups,[t]:[u,...d].slice(0,10)}}},za={restage:0,scaleUp:1,overclock:2,cycle:3,abandon:3},Ba={scaleUp:`within`,overclock:`number`},Va=(e,t,{clock:n=0,purge:r=null,scaleUps:i=0,overclocked:a=!1,restaged:o=!1}={})=>{let s=e??La(null),c=s.purge??r,l=za[t]===za.cycle,u=a?s.overclocks:0,d=o?s.restages:0,f=!a&&i===0;t===`restage`?s=Ra(s,`restage`,{clock:n,startedAt:s.since.restage,run:d===null?null:d+1,number:i+1,within:u===null?null:u+1}):t===`scaleUp`?s=Ra(s,`scaleUp`,{clock:n,startedAt:s.since.scaleUp??(f?0:null),run:i+1,number:u===null?null:u+1,within:c}):t===`overclock`&&(s=Ra(s,`overclock`,{clock:n,startedAt:s.since.overclock??(a?null:0),run:u===null?null:u+1,number:c,within:null}));let p=za[t],m=l?0:n,h=t!==`abandon`||c===null?s.groups:Fa(e=>s.groups[e].map(t=>Ba[e]&&t[Ba[e]]===c?{...t,endedEarly:!0}:t));return{...s,groups:h,purge:l?null:c,overclocks:l?0:t===`overclock`&&u!==null?u+1:u,restages:t===`restage`?d===null?null:d+1:0,since:Fa(e=>za[e]<=p?m:s.since[e]),open:Fa(e=>za[e]<p?!1:s.open[e])}},Ha=e=>(e?.runs??[]).filter(([,e])=>e!==null),Ua=e=>e.length>0?e.reduce((e,t)=>e+t,0)/e.length:null,Wa=(e,t)=>e>0&&t>0?e/t:null,Ga=e=>Ua(Ha(e).map(([,e])=>e)),Ka=(e,t)=>{let n=new Map(Ha(t)),r=Ha(e).filter(([e])=>n.has(e)).map(([e,t])=>({number:e,seconds:t,earlierSeconds:n.get(e),ratio:Wa(n.get(e),t)})),i=Ua(r.map(e=>e.seconds)),a=Ua(r.map(e=>e.earlierSeconds));return{runs:r,average:i,earlierAverage:a,ratio:Wa(a,i)}},qa=e=>Number.isFinite(e)&&e>0?e:0,Ja=e=>Math.min(10,Math.floor(qa(e))),Ya=(e=0)=>({level:Ja(e),shortest:0,bestAward:0,bestSeconds:0,cycleSeconds:0,progress:0,pending:0}),Xa=e=>{if(!e||typeof e!=`object`)return{...Ya(),cycleSeconds:null};let t=qa(e.shortest),n=qa(e.bestAward),r=qa(e.bestSeconds);return{level:Ja(e.level),cycleSeconds:Number.isFinite(e.cycleSeconds)&&e.cycleSeconds>=0?e.cycleSeconds:null,shortest:t&&n&&r?Math.max(.001,Math.min(t,r)):0,bestAward:t&&r?n:0,bestSeconds:t&&n?Math.max(.001,r):0,progress:Ja(e.level)>0&&Number.isFinite(e.progress)&&e.progress>=0&&e.progress<1?e.progress:0,pending:Ja(e.level)?qa(e.pending):0}},Za=(e,t,n)=>{let r=Xa(e);if(!qa(t)||!qa(n))return r;let i=Math.max(.001,n),a=t/i,o=r.bestSeconds?r.bestAward/r.bestSeconds:0,s=a>o||a===o&&t>r.bestAward;return{...r,shortest:r.shortest?Math.min(r.shortest,i):i,bestAward:s?t:r.bestAward,bestSeconds:s?i:r.bestSeconds}},Qa=e=>{let t=Ja(e?.level);return t===0||t>=10?null:100**t},$a=e=>{let t=Math.round(e),n=4*2**-52*Math.abs(e);return t-e>0&&t-e<=n?t:Math.floor(e)},eo=(e,t=e?.level)=>{let n=e?.shortest??0,r=e?.bestSeconds??0,i=Ja(t)/10;return{amount:r>0?(e.bestAward??0)*(n/r)*i:0,interval:n}},to=(e,t)=>{if(!qa(t))return e;let n=e.purge?.dividend??Xa(null),r=n.cycleSeconds==null?null:n.cycleSeconds+t,{amount:i,interval:a}=eo(n);if(!n.level||!qa(i)||!qa(a))return r===n.cycleSeconds?e:{...e,purge:{...e.purge,dividend:{...n,cycleSeconds:r}}};let o=t/a,s=n.progress+o,c=Math.floor(s+1e-10),l=Math.max(0,s-c),u=n.pending??0,d=i*n.progress,f=Math.abs(u-d)<=2**-52*16*Math.max(d,u),p=u-d,m=c>0||f?i*l:p+i*s,h=f?i:p+i,g=c>0?$a(h)+(c-1)*$a(i):0;if(!Number.isFinite(g)||!Number.isFinite(m))return e;let _=Math.min(Number.MAX_VALUE,$a(e.purge.points??0)+g);return{...e,purge:{...e.purge,points:_,dividend:{...n,cycleSeconds:r,progress:l,pending:m}}}},no=(e,t=1)=>100*t**(1-2*Math.min(1,Math.max(0,e))),ro=(e,t,n,r,i=1)=>{if(!(n>0&&r>0))return null;let a=Math.max(0,e),o=Math.min(n,t);if(o<=a)return null;if(i===1)return(o-a)/r;let s=2*Math.log(i);return n/r*i**(2*a/n-1)*Math.expm1(s*((o-a)/n))/s},io=(e,t,n,r,i=1)=>{if(!(t>0&&n>0&&r>0))return 0;let a=Math.max(0,e),o=t-a;if(o<=0)return 0;if(i===1)return Math.min(o,n*r);if(r>=ro(a,t,t,n,i))return o;let s=2*Math.log(i);return Math.min(o,Math.log1p(n/t*s*i**(1-2*a/t)*r)/s*t)},X=e=>Math.max(0,Number.isFinite(e)?e:0),ao=()=>J[J.length-1].id,oo=1e-9,so=new Intl.NumberFormat(`en-US`),co=new Intl.NumberFormat(`en-US`,{maximumFractionDigits:0}),lo=1e4,uo=1e3,fo=1+1e-12,po=e=>{let t=Math.floor(Math.log10(e)),n=e/10**t*fo;n>=10&&(n/=10,t+=1),n<1&&(n*=10,--t);let r=Math.floor(n*uo)/uo;return`${Number(r.toFixed(3))}e${t}`},Z=e=>{let t=X(e);return t<lo?so.format(t):po(t)},mo=1e-9,ho=e=>{let t=Math.floor(Math.log10(e)),n=e/10**t;return Math.abs(n-8)>mo?null:`${po(10**t)} ${Ln(In)}`},go=e=>{let t=Math.floor(X(e)),n=Ln(zn);return t<lo?`${co.format(t)} ${n}`:ho(t)??`${po(t)} ${n}`},_o=e=>{let t=Math.floor(X(e)),n=Ln(In);return t<lo?`${co.format(t)} ${n}`:`${po(t)} ${n}`},vo=8e3,yo=e=>{let t=Math.floor(X(e));if(t<vo)return go(t);let n=Math.floor(t/8);return n<lo?`${co.format(n)} B`:`${po(n)} B`},bo=e=>!!er[e]&&tr.has(e),Q=e=>{let t=e.challenges?.active;return t&&bo(t)?er[t]:null},xo=(e,t)=>!!e.challenges?.completed?.[t],So=(e,t)=>Q(e)?.effect===t,Co=(e,t)=>{let n=Q(e);return n?.effect===t?n.automation.key:null},wo=(e,t)=>({balance:Math.max(e.balance??0,X(t.resources?.[zn])),clock:Math.max(e.clock??0,t.globalTickspeedMultiplier??0),owned:Object.fromEntries(J.map(n=>[n.id,Math.max(e.owned?.[n.id]??0,t.owned?.[n.id]??0)])),purchaseLevels:Object.fromEntries(J.map(n=>[n.id,Math.max(e.purchaseLevels?.[n.id]??1,t.purchaseLevels?.[n.id]??1)]))}),To=(e,t,n)=>Q(e)?.levers?.[t]??e.runLevers?.[t]??n,Eo=(e,t)=>(Co(e,`halfDuplex`)===t?qn:1)*To(e,`production`,1),Do=(e,t)=>{let n=Mn[t];if(!n)return n;let r=(Co(e,`premiumTier`)===t?Jn:1)*To(e,`costMultiplier`,1);return r===1?n:{...n,baseCost:n.baseCost*r}},Oo=e=>So(e,`addressSpace`)?6:J.length,ko=e=>J[Oo(e)-1],Ao=e=>Math.floor(X(e.challenges?.activeSeconds)/30+1e-9)%2==0,jo=(e,t)=>{let n=e.tickspeedLevels?.[t]??1;if(!Q(e))return n;if(Co(e,`clockGated`)===t||Co(e,`dutyCycle`)===t&&!Ao(e))return 1;if(Co(e,`daisyChain`)===t){let r=J[(Nn[t]??1)-1];return Math.min(n,e.tickspeedLevels?.[r.id]??1)}return n},Mo=e=>Q(e)?.goal??8e100,No=(e,t)=>Kn.find(n=>n.automation.kind===e&&n.automation.key===t&&bo(n.id))??null,Po=(e,t,n)=>{let r=No(t,n);return!!r&&!xo(e,r.id)},Fo=e=>{let t=X(e);return t===0?1:2+(t-1)*t/2},Io=e=>{let t=e.purchaseLevels?.[ao()]??1,n=Math.max(0,t-1);return 8+1*Math.floor(n/100)},Lo=(e,t)=>{let n=Nn[e?.id];if(n===void 0)return Fo(t);let r=X(t);if(r<=2)return r+1;let i=r-2,a=Math.floor(i/10),o=i-a*10,s=10*(a*(a-1))/2+a*o;return 3+(n+1)*i+s},Ro=(e,t)=>{let n=Math.max(0,t-1);return e.baseCost*10**(Lo(e,n)-1)},zo=(e,t,n)=>{let r=Math.max(0,X(e)-X(t));return Math.max(0,Math.min(X(n),r))},Bo=e=>!!e.computeFlops?.pageUnlocked||X(e.purge?.points??0)>=100,Vo=e=>e.computeFlops?.pageUnlocked||X(e.purge?.points??0)<100?e:{...e,computeFlops:{...e.computeFlops,pageUnlocked:!0}},Ho=(e,t,n)=>{let r=Pi[t];if(!r)return{affordable:0,totalCost:0};let i=X(e.computeFlops?.owned?.[t]??0),a=X(e.purge?.points??0);if(a===1/0)return{affordable:n,totalCost:0};let o=0,s=0,c=i;for(;o<n;){let e=Wo(r,c);if(a<e)break;a-=e,s+=e,o++,c++}return{affordable:o,totalCost:s}},Uo=(e,t,n)=>r=>{if(t<=0)return r;let i=Vo(r),a=X(i.computeFlops?.owned?.[e]??0);return{...i,purge:{...i.purge,points:(i.purge?.points??0)-n},computeFlops:{...i.computeFlops,owned:{...i.computeFlops.owned,[e]:a+t}}}},Wo=(e,t=0)=>{let n=t+1;return Ro({baseCost:e.baseCostPP},n)},Go=(e,t)=>{let n=Pi[t];if(!n)return!1;let r=Wo(n,X(e.computeFlops?.owned?.[t]??0));return X(e.purge?.points??0)>=r},Ko=(e,t,n,r)=>{if(n===1/0)return{affordable:r,totalCost:0};let i=0,a=n,o=t;for(;i<r;){let t=Wo(e,o);if(a>=t)a-=t,i++,o++;else break}return{affordable:i,totalCost:n-a}},qo=(e,t=1)=>n=>{let r=Pi[e];if(!r)return n;let i=Vo(n),a=X(i.computeFlops?.owned?.[e]??0),{affordable:o,totalCost:s}=Ko(r,a,X(i.purge?.points??0),t);return o===0?n:{...i,purge:{...i.purge,points:i.purge.points-s},computeFlops:{...i.computeFlops,owned:{...i.computeFlops.owned,[e]:X(a+o)}}}},Jo=e=>10**X(e),Yo=e=>Ni.reduce((t,n,r)=>t+X(e.computeFlops?.cumulativeBoost?.[n.boostsTierId]??0)*Jo(r),0),Xo=e=>{let t=X(e.hyperscalerCount??0);return t<=0?0:t*(Mi+X(e.eonsUpgrades?.hyperscalerEfficiencyLevel??0)*zi)},Zo=(e,t)=>1+X(e.computeFlops?.cumulativeBoost?.[t]??0),Qo=e=>{let t=X(e);return t===0?`0 Flops`:`${Z(t)} Flops`},$o=e=>t=>{if(e<=0)return Vo(t);let n=Vo(t),r=n.computeFlops?.owned??{},i=!1,a={...n.computeFlops.cumulativeBoost},o=Xo(n)*e;return Ni.forEach(t=>{let n=X(r[t.id]??0)*Mi*e+o;if(n<=0)return;let s=t.boostsTierId;a[s]=X((a[s]??0)+n),i=!0}),i?{...n,computeFlops:{...n.computeFlops,cumulativeBoost:a}}:n},es=e=>X(e.purge?.points??0)>=Ii,ts=e=>10**X(e.eonsUpgrades?.eonAmplifierLevel??0),ns=e=>10**X(e),rs=e=>X(e.eons?.balance??0)>=ns(e.hyperscalerCount??0),is=e=>{if(!rs(e))return e;let t=ns(e.hyperscalerCount??0);return{...e,eons:{...e.eons,balance:X(e.eons.balance)-t},hyperscalerCount:X(e.hyperscalerCount??0)+1}},as=(e,t)=>{let n=Vi[t];return n?X(e.eonsUpgrades?.[n.levelField]??0):0},os=(e,t)=>{let n=Vi[e];return n?n.costBase*n.costGrowth**X(t):1/0},ss=(e,t)=>{let n=Vi[t];return!n||n.maxLevel!=null&&as(e,t)>=n.maxLevel},cs=(e,t)=>!ss(e,t)&&X(e.eons?.balance??0)>=os(t,as(e,t)),ls=e=>t=>{if(!cs(t,e))return t;let n=Vi[e],r=as(t,e);return{...t,eons:{...t.eons,balance:X(t.eons.balance)-os(e,r)},eonsUpgrades:{...t.eonsUpgrades,[n.levelField]:r+1}}},us=e=>!e.eonsUpgrades?.autoHyperscalerUnlocked&&X(e.eons?.balance??0)>=100,ds=e=>us(e)?{...e,eons:{...e.eons,balance:X(e.eons.balance)-100},eonsUpgrades:{...e.eonsUpgrades,autoHyperscalerUnlocked:!0}}:e,fs=e=>t=>{let n=!!e;return(t.eonsUpgrades?.autoHyperscalerEnabled??!0)===n?t:{...t,eonsUpgrades:{...t.eonsUpgrades,autoHyperscalerEnabled:n}}},ps=e=>{if(!e.eonsUpgrades?.autoHyperscalerUnlocked||!(e.eonsUpgrades.autoHyperscalerEnabled??!0))return e;let t=e;for(;rs(t);)t=is(t);return t},ms=e=>1+Math.max(0,Fi[e]??-1)*1,hs=e=>{let t=X(e.era?.count??0),n=!1,r={...e.computeFlopsAutobuyers};return Ni.forEach(e=>{(r[e.id]??null)===null&&t>=ms(e.id)&&(r[e.id]=1,n=!0)}),n?{...e,computeFlopsAutobuyers:r}:e},gs=(e,t)=>n=>!Ni.some(t=>t.id===e)||(n.computeFlopsAutobuyers?.[e]??null)===null?n:{...n,computeFlopsAutobuyersEnabled:{...n.computeFlopsAutobuyersEnabled,[e]:t}},_s=e=>t=>{if(e<=0)return t;let n=t;return Ni.forEach(t=>{if((n.computeFlopsAutobuyers?.[t.id]??null)===null||!(n.computeFlopsAutobuyersEnabled?.[t.id]??!0))return;let r=(n.computeFlopsAutobuyerAttemptBudgets?.[t.id]??0)+e,i=Math.floor(r+oo);if(i>=1){let{affordable:e,totalCost:a}=Ho(n,t.id,i);e>0&&(n=Uo(t.id,e,a)(n),r-=e)}n={...n,computeFlopsAutobuyerAttemptBudgets:{...n.computeFlopsAutobuyerAttemptBudgets,[t.id]:r}}}),n},vs=()=>({cycleSeconds:0,refreshes:0,haltSeconds:0,leakRemainder:0}),ys=1e-9,bs=()=>{let e=new Set([zn]);return J.forEach(t=>{e.add(t.costResourceId),t.producesResourceId!==`bytes`&&e.add(t.producesResourceId)}),[...e]},xs=()=>({depositedUnits:0,fillBits:0,lakeTransfer:null,acquiring:!1,purchased:0,boostersUnlocked:!1,autoConvertActive:!1,capacityLevel:0,boosterAuto:!1,resetCount:0,rebuilding:!1,bandwidthSteps:0}),Ss=()=>{let e={};for(let t=1;t<=10;t+=1)e[t]=xs();return e},Cs=()=>({resources:bs().reduce((e,t)=>({...e,[t]:+(t===`base`)}),{}),owned:J.reduce((e,t)=>({...e,[t.id]:0}),{}),purchased:J.reduce((e,t)=>({...e,[t.id]:0}),{}),purchaseLevels:J.reduce((e,t)=>({...e,[t.id]:1}),{}),purchaseLevelProgress:J.reduce((e,t)=>({...e,[t.id]:0}),{}),autobuyers:J.reduce((e,t)=>({...e,[t.id]:null}),{}),autobuyersEnabled:J.reduce((e,t)=>({...e,[t.id]:!0}),{}),tickspeedLevels:J.reduce((e,t)=>({...e,[t.id]:1}),{}),autobuyerAttemptBudgets:J.reduce((e,t)=>({...e,[t.id]:0}),{}),autobuyerIntervalLevels:J.reduce((e,t)=>({...e,[t.id]:0}),{}),automationIntervalLevels:{speedUp:0,scaleUp:0,restage:0,overclock:0,purge:0},tierTickspeedIntervalLevels:J.reduce((e,t)=>({...e,[t.id]:0}),{}),automationAttemptBudgets:{speedUp:0,scaleUp:0,restage:0,overclock:0},tierTickspeedAttemptBudgets:J.reduce((e,t)=>({...e,[t.id]:0}),{}),autoOverclock:!1,autoOverclockEnabled:!0,computeAutoChargeEnabled:!0,tierTickspeedAutobuyer:J.reduce((e,t)=>({...e,[t.id]:!1}),{}),tierTickspeedAutobuyerEnabled:J.reduce((e,t)=>({...e,[t.id]:!0}),{}),tierProductionAccumulators:J.reduce((e,t)=>({...e,[t.id]:0}),{}),lastTierLevelCreditTimer:0,accelerateBoughtThisCycle:!1,overclockFastCapExceeded:!1,manualPurchaseThisCycle:!1,autoPurge:null,autoPurgeEnabled:!0,autoPurgeSettings:{targetPpExponent:0,minSeconds:0,bestMultiplier:0},globalTickspeedMultiplier:null,autoPurgeAttemptBudget:0,challenges:{active:null,activeSeconds:0,completed:{},bestSeconds:{},enteredCount:0,exitedCount:0,bitRotLosses:0,run:vs(),pausedFactory:null},achievements:{earned:{},counters:{pings:0}},guides:{seen:{},catalog:2},daily:{runs:{},results:{},rewarded:{},rewardTiers:{},repairs:{},checkpointReceipts:{},monthlySpeedWins:0,streak:0,checkpoints:0,streakPaid:0,autoPause:{}},hackathon:{level:0,joinedWeek:null,joinedAt:null,settledAt:null,problems:{},practice:{weekId:null,used:0},results:{},run:null,lastRun:null,seenDay:null,clock:{offsetMs:0,syncedAt:null}},prestigeDoublePpLevel:0,playtimeBonusUnlocked:!1,buyMaxUnlocked:!1,sleepModeCapLevel:0,cacheWarmUnlocked:!1,autobuyerJumpStartUnlocked:!1,scaleUpHeadStartLevel:0,factoryTuning:{scaleUp:0,overclock:0},prestigeSpeedBonusUnlocked:!1,speedBonusGrandfathered:!0,activePlaySeconds:0,scaleUpCount:0,scaleUpTierCounts:Object.fromEntries(J.map(e=>[e.id,0])),scaleUpTargetTierIndex:0,overclockLastClaimCompletedLevels:null,autoScaleUp:!1,autoXpTickspeed:!1,autoXpTickspeedEnabled:!0,computeAutoBoostUnlocked:!1,autoScaleUpEnabled:!0,autoGlobalTickspeed:!1,autoGlobalTickspeedEnabled:!0,lastTierXpConsumed:0,everUnlockedTierIds:J.reduce((e,t,n)=>({...e,[t.id]:n===0}),{}),purge:{xp:0,points:0,count:0,highestMilestone:Gl(1),cycleSeconds:0,remindMeLaterWait:null,highestAward:0,dividend:Ya(),unboundedUnlocked:!1},era:{count:0},eons:{balance:0},hyperscalerCount:0,eonsUpgrades:{autoHyperscalerUnlocked:!1,autoHyperscalerEnabled:!0,eonAmplifierLevel:0,hyperscalerEfficiencyLevel:0},computeFlopsAutobuyers:Ni.reduce((e,t)=>({...e,[t.id]:null}),{}),computeFlopsAutobuyersEnabled:Ni.reduce((e,t)=>({...e,[t.id]:!0}),{}),computeFlopsAutobuyerAttemptBudgets:Ni.reduce((e,t)=>({...e,[t.id]:0}),{}),prestigeMuseum:{history:[],pinnedIds:[]},computeFlops:{pageUnlocked:!1,owned:Ni.reduce((e,t)=>({...e,[t.id]:0}),{}),cumulativeBoost:J.reduce((e,t)=>({...e,[t.id]:0}),{})},intro:{bits:0,capacity:8,foundrySpeedSelection:null,poolFoundrySpeedSelections:{},foundrySpeedSavedAtMs:null,foundrySpeedPracticeScope:null,byteCreated:!1,foundryResetCaps:null,lowerRebuild:null,mainGameUnlocked:!1,capacityUpgradeQueued:!1,capacityUpgradeProgress:0,speedUpgradeQueued:!1,speedUpgradeProgress:0,unlockedDiskSteps:1,poolExponentBonuses:{},bitrateGainLevel:0,bitsRemainder:0,byteCreditRemainder:0,disks:{},disksBuiltTotal:{},diskCache:{},diskReadCacheFlush:{},diskWriteCache:{},diskBuild:null,diskProvisionPasses:{},diskBuildQueued:!1,diskBuildQueuedByReplay:!1,poolBuffers:{},dataLakes:Ss(),poolResetRebuildingCount:0,poolFlushRecovery:null,poolResetCount:0,computeCores:0,computeCoresEverEarned:0,computeNodes:0,computeClusters:0,computeNetworks:0,computeGrids:0,computeFabrics:0,computeClouds:0,computeDatacenters:0,computeSupercomputers:0,computeMegacomputers:0,computeMergePageUnlocked:!1,chargerUnlockProgress:{},autoMergeCoresIntoNode:!1,autoMergeNodesIntoCluster:!1,autoMergeClustersIntoNetwork:!1,autoMergeNetworksIntoGrid:!1,autoMergeGridsIntoFabric:!1,autoMergeFabricsIntoCloud:!1,autoMergeCloudsIntoDatacenter:!1,autoMergeDatacentersIntoSupercomputer:!1,autoMergeSupercomputersIntoMegacomputer:!1,computeCoresMergeRemainingSeconds:0,computeNodesMergeRemainingSeconds:0,computeClustersMergeRemainingSeconds:0,computeNetworksMergeRemainingSeconds:0,computeGridsMergeRemainingSeconds:0,computeFabricsMergeRemainingSeconds:0,computeCloudsMergeRemainingSeconds:0,computeDatacentersMergeRemainingSeconds:0,computeSupercomputersMergeRemainingSeconds:0,computeChargeSeconds:{},computeDefaultBoostType:null,computeAutoBoostEnabled:!0,computeBoosts:{},dataStreamTapBonusPercent:0,poolTapBonusPercents:{}}}),ws=(e,t,n,r,i)=>Ro(e,t)*zo(n,r,i),Ts=(e,t,n,r,i,a)=>{let o=zo(n,r,a),s=Ro(e,t);return s<=0?o:Math.min(o,Math.floor(X(i)/s))},Es=e=>10**(10-Math.min(J.length-1,Math.max(0,e))),Ds=(e,t)=>Es(Math.max(0,Nn[e]??-1))**Math.max(0,X(t)-1),Os=(e,t)=>Ds(e,t),ks=e=>1+Math.max(0,Nn[e]??-1)*1,As=e=>11+Math.max(0,Nn[e]??-1)*1,js=e=>{let t=X(e.purge?.count??0),n=!1,r={...e.autobuyers},i={...e.tierTickspeedAutobuyer};J.forEach(e=>{(r[e.id]??null)===null&&t>=ks(e.id)&&(r[e.id]=1,n=!0),!i[e.id]&&t>=As(e.id)&&(i[e.id]=!0,n=!0)});let a={};return!e.autoGlobalTickspeed&&t>=xi.speedUp&&(a.autoGlobalTickspeed=!0),!e.autoXpTickspeed&&t>=xi.restage&&(a.autoXpTickspeed=!0),!e.autoScaleUp&&t>=xi.scaleUp&&(a.autoScaleUp=!0),!e.autoOverclock&&t>=xi.overclock&&(a.autoOverclock=!0),(e.autoPurge??null)===null&&t>=xi.purge&&(a.autoPurge=1),!n&&Object.keys(a).length===0?e:{...e,...a,autobuyers:r,tierTickspeedAutobuyer:i}},Ms=(e,t=_i)=>(1+t)**X((e??1)-1),Ns=e=>!!(e.runLevers||Q(e)),Ps=e=>(Ns(e)||el(e,`megahertzMyth`)?10:Ti)*10**X(e.globalTickspeedMultiplier),Fs=e=>Ps(e)*8,Is=e=>(e.resources?.base??0)>=Fs(e),Ls=e=>(e.resources?.base??0)>=Ti*8,Rs=e=>(e.globalTickspeedMultiplier??null)===null?Ns(e)?(e.purchaseLevels?.tier01??1)>=2:Ls(e)||e.guides?.accelerateRevealed===!0||!!e.guides?.seen?.accelerate||el(e,`tickTock`)||el(e,`megahertzMyth`)||Ec(e)>0||(e.era?.count??0)>0:!0,zs=e=>e.guides?.accelerateRevealed===!0||Ns(e)||!Rs(e)?e:{...e,guides:{...e.guides,accelerateRevealed:!0}},Bs=(e,t=0,n=0)=>{let r=X(e??0);return(1+wi*Tl(t,n))**r},Vs=e=>(e.scaleUpTierCounts?.[ko(e).id]??0)>=1,Hs=e=>Su(e,ko(e).id)>0,Us=e=>(1+Oi)**X(e),Ws=e=>Math.max(1,Math.ceil(ki*X(e))),Gs=(e,t=!0)=>t?1+hi*X(e):1,Ks=e=>!!e.prestigeSpeedBonusUnlocked,qs=e=>{if(e.prestigeSpeedBonusUnlocked||X(e.purge.points)<1)return e;let t=Vo(e);return{...t,purge:{...t.purge,points:t.purge.points-1},prestigeSpeedBonusUnlocked:!0}},Js=e=>e.playtimeBonusUnlocked?1+gi*(X(e.activePlaySeconds??0)/3600):1,Ys=e=>{if(e.playtimeBonusUnlocked||X(e.purge.points)<100)return e;let t=Vo(e);return{...t,purge:{...t.purge,points:t.purge.points-100},playtimeBonusUnlocked:!0}},Xs=e=>{if(e.cacheWarmUnlocked||X(e.purge.points)<20)return e;let t=Vo(e);return gc({...t,purge:{...t.purge,points:t.purge.points-20},cacheWarmUnlocked:!0})},Zs=e=>!!(Q(e)||e.runLevers||e.runPeaks),Qs=e=>e.autobuyerJumpStartUnlocked!==!0&&!Zs(e)&&X(e.purge?.points)>=20,$s=e=>{if(!Qs(e))return e;let t=Vo(e);return{...t,purge:{...t.purge,points:t.purge.points-20},autobuyerJumpStartUnlocked:!0}},ec=(e,t)=>Zs(e)?0:wa(e,t),tc=(e,t)=>{let n=Ta(e,t);return n!==null&&!Zs(e)&&(X(e.purge?.count)>0||X(e.era?.count)>0)&&X(e.purge?.points)>=n},nc=e=>t=>{if(!tc(t,e))return t;let n=Vo(t);return{...n,purge:{...n.purge,points:n.purge.points-Ta(t,e)},factoryTuning:{...Ea(t),[e]:wa(t,e)+1}}},rc=e=>2+.5*Ca(`scaleUp`,e),ic=e=>(Math.round((1+Ei)*100)+Ca(`overclock`,e))/100,ac=e=>Math.min(10,Math.floor(X(e?.scaleUpHeadStartLevel??0))),oc=e=>{let t=ac(e);return t<10?30*10**t:null},sc=e=>{let t=oc(e);return t!==null&&X(e.purge?.points)>=t&&!Zs(e)},cc=e=>{if(!sc(e))return e;let t=Vo(e);return{...t,purge:{...t.purge,points:t.purge.points-oc(e)},scaleUpHeadStartLevel:ac(e)+1}},lc=e=>{let t=ac(e);if(!t||Zs(e))return e;let n=e;for(let e=0;e<t;e++)n={...n,...A1(n)};return{...n,guides:{...n.guides,scaleUpRevealed:!0}}},uc=(e,t)=>gc(t?.runLevers||t?.runPeaks?e:lc(e)),dc=e=>(e.purge?.dividend?.level??0)>=1||Ec(e)>=16,fc=e=>e.runLevers||e.runPeaks||(e.purge?.dividend?.level??0)>=1||Ec(e)<16?e:{...e,purge:{...e.purge,dividend:{...Xa(e.purge?.dividend),level:1}}},pc=e=>{let t=Qa(e.purge?.dividend);return t!==null&&(e.purge?.points??0)>=t&&!Zs(e)},mc=e=>{if(!pc(e))return e;let t=Vo(e),n=t.purge.dividend??Xa(null);return{...t,purge:{...t.purge,points:t.purge.points-Qa(n),dividend:{...n,level:n.level+1}}}},hc=e=>J[Math.min(J.length,Math.max(1,Td(e)))-1],gc=e=>{if(!e.cacheWarmUnlocked||Q(e))return e;let t=hc(e).id;if((e.purchaseLevels?.[t]??1)>1)return e;let n=Math.max(0,Io(e)-(e.purchaseLevelProgress?.[t]??0));return Nc(e,{...e,resources:{...e.resources,[t]:(e.resources[t]??0)+n},owned:{...e.owned,[t]:(e.owned[t]??0)+n},purchased:{...e.purchased,[t]:Su(e,t)+n},purchaseLevels:{...e.purchaseLevels,[t]:2},purchaseLevelProgress:{...e.purchaseLevelProgress,[t]:0}},t)},_c=fi.length,vc=e=>Math.min(_c,Math.floor(X(e?.sleepModeCapLevel??0))),yc=e=>Math.min(li,ui+di*vc(e)),bc=e=>((e?.purge?.count??0)>=1||(e?.era?.count??0)>=1)&&vc(e)<_c,xc=e=>fi[e]??null,Sc=e=>{let t=vc(e),n=xc(t);if(n===null||X(e.purge.points)<n)return e;let r=Vo(e);return{...r,purge:{...r.purge,points:r.purge.points-n},sleepModeCapLevel:t+1}},Cc=e=>t=>({...t,activePlaySeconds:X(t.activePlaySeconds??0)+X(e)}),wc=(e,t)=>{let n=e.intro??{},r=!!n.byteCreated;return{...t.intro,byteCreated:r,foundrySpeedSelection:e.intro?.foundrySpeedSelection??null,poolFoundrySpeedSelections:e.intro?.poolFoundrySpeedSelections??{},foundrySpeedSavedAtMs:e.intro?.foundrySpeedSavedAtMs??null,foundrySpeedPracticeScope:e.intro?.foundrySpeedPracticeScope??null,bits:0,mainGameUnlocked:e.intro?.mainGameUnlocked??t.intro.mainGameUnlocked,poolExponentBonuses:{...e.intro?.poolExponentBonuses??{}},bitrateGainLevel:e.intro?.bitrateGainLevel,unlockedDiskSteps:Lu(n),foundryResetCaps:$_(n.foundryResetCaps,Q_(n)),chargerUnlockProgress:{...e.intro?.chargerUnlockProgress??{}},autoMergeCoresIntoNode:e.intro?.autoMergeCoresIntoNode??t.intro.autoMergeCoresIntoNode,autoMergeNodesIntoCluster:e.intro?.autoMergeNodesIntoCluster??t.intro.autoMergeNodesIntoCluster,autoMergeClustersIntoNetwork:e.intro?.autoMergeClustersIntoNetwork??t.intro.autoMergeClustersIntoNetwork,autoMergeNetworksIntoGrid:e.intro?.autoMergeNetworksIntoGrid??t.intro.autoMergeNetworksIntoGrid,autoMergeGridsIntoFabric:e.intro?.autoMergeGridsIntoFabric??t.intro.autoMergeGridsIntoFabric,autoMergeFabricsIntoCloud:e.intro?.autoMergeFabricsIntoCloud??t.intro.autoMergeFabricsIntoCloud,autoMergeCloudsIntoDatacenter:e.intro?.autoMergeCloudsIntoDatacenter??t.intro.autoMergeCloudsIntoDatacenter,autoMergeDatacentersIntoSupercomputer:e.intro?.autoMergeDatacentersIntoSupercomputer??t.intro.autoMergeDatacentersIntoSupercomputer,autoMergeSupercomputersIntoMegacomputer:e.intro?.autoMergeSupercomputersIntoMegacomputer??t.intro.autoMergeSupercomputersIntoMegacomputer,computeMergePageUnlocked:e.intro?.computeMergePageUnlocked??t.intro.computeMergePageUnlocked,computeDefaultBoostType:e.intro?.computeDefaultBoostType??t.intro.computeDefaultBoostType,computeAutoBoostEnabled:e.intro?.computeAutoBoostEnabled??t.intro.computeAutoBoostEnabled}},Tc=[`computeCores`,`computeNodes`,`computeClusters`,`computeNetworks`,`computeGrids`,`computeFabrics`,`computeClouds`,`computeDatacenters`,`computeSupercomputers`,`computeMegacomputers`],Ec=e=>Math.max(e.achievements?.counters?.purges??0,e.purge?.count??0),Dc=e=>!e.intro?.mainGameUnlocked||Zs(e)||e.scaleUpCount>0||wl(e)!==null||Ac(e,`scaleUp`)||Ac(e,`overclock`)||Ec(e)||e.era?.count>0?!1:Lu(e.intro)>1||[e.intro.disksBuiltTotal,e.intro.foundryResetCaps?.disksBuiltTotal].some(e=>Object.values(e??{}).some(e=>e>0)),Oc=(e,t)=>t===J[0].id&&Dc(e)?10:1,kc=e=>e===`scaleUp`||e===`overclock`||/^unlock:tier\d{2}$/.test(e)&&(Nn[e.slice(7)]??0)>0,Ac=(e,t)=>{let n=e.guides?.missionUses?.[t];return Number.isSafeInteger(n)?Math.min(10,Math.max(0,n)):0},jc=(e,t)=>{if(!e.intro?.mainGameUnlocked||Q(e))return e;let n=Ac(e,t);return n>=10?e:{...e,guides:{...e.guides,missionUses:{...e.guides?.missionUses,[t]:n+1}}}},Mc=(e,t,n)=>{let r=Mn[n];return(Nn[n]??0)===0||Wl(e)(r)||!Wl(t)(r)?t:jc(t,`unlock:${n}`)},Nc=(e,t,n)=>{let r=Nn[n];if(e===t||r===void 0)return t;let i=Mc(e,t,n),a=J[r+1];return a&&(e.purchaseLevels?.[n]??1)!==(t.purchaseLevels?.[n]??1)?Mc(e,i,a.id):i},Pc=e=>e.guides?.scaleUpRevealed===!0||!!e.guides?.seen?.scaleUp||(e.scaleUpCount??0)>0||(e.scaleUpTargetTierIndex??0)>0||Ec(e)>0||(e.era?.count??0)>0||(e.purchaseLevels?.tier01??1)>2||J.some((t,n)=>n>0&&e.everUnlockedTierIds?.[t.id]===!0),Fc=(e,t)=>t!==`tier01`||e.guides?.scaleUpRevealed===!0||(e.purchaseLevels?.tier01??1)<=2?e:{...e,guides:{...e.guides,scaleUpRevealed:!0}},Ic=(e,t,n=1,r=`add`)=>{if(!nr.enabled)return e;let i=e.achievements??Cs().achievements,a=i.counters?.[t]??0,o=r===`max`?Math.max(a,n):r===`set`?n:a+n;return o===a&&i.counters?.[t]!==void 0?e:nl({...e,achievements:{...i,counters:{...i.counters,[t]:o}}})},Lc=e=>e.achievements?.counters?.queueJumpTierMask??0,Rc=e=>{let t=Lc(e);return J.filter((e,n)=>t&1<<n).length},zc=e=>J.every(t=>(e.autobuyers?.[t.id]??null)!==null),Bc=e=>Vc(e.intro),Vc=e=>{let t=0;for(let n=1;n<=10;n+=1)Number(e?.poolExponentBonuses?.[n])>=1&&(t+=1);return t},Hc=e=>{let t=Vc(e);return xr.filter(e=>t>=e).length},Uc=(e,t)=>{let n=Sr.slice(0,Hc(e)).filter(e=>e.arrayStepGain);return n.length?n.at(-1).arrayStepGain:t},Wc=e=>rr.enabled&&((e.purge?.count??0)>=1||(e.era?.count??0)>=1),Gc=e=>Number(String(e).slice(1)),Kc=(e,t)=>{let n=e.challenges??{},r=Object.keys(n.completed??{}).filter(e=>n.completed[e]);switch(t.check){case`entered`:return(n.enteredCount??0)>=1;case`exited`:return(n.exitedCount??0)>=1;case`completed`:return!!n.completed?.[t.id];case`completedRange`:return Array.from({length:t.to-t.from+1},(e,n)=>`F${t.from+n}`).every(e=>n.completed?.[e]);case`completedAbove`:return r.some(e=>e.startsWith(`F`)&&Gc(e)>t.number);case`runRefreshes`:return(n.run?.refreshes??0)>=t.min;case`bitRotLoss`:return(n.bitRotLosses??0)>=1;default:return!1}},qc=(e,t)=>{switch(t.kind){case`purgeWait`:return(e.purge?.remindMeLaterWait?.seconds??0)>mr;case`counter`:return(e.achievements?.counters?.[t.key]??0)>=t.min;case`introCapacity`:return(e.intro?.capacity??0)>=t.minBits;case`always`:return!0;case`byteCreated`:return!!e.intro?.byteCreated;case`factoryUnlocked`:return!!e.intro?.mainGameUnlocked;case`accelerateUnlocked`:return Rs(e);case`challengesPageUnlocked`:return Eu(e);case`dailyChallengesUnlocked`:return Wc(e);case`buyMaxUnlocked`:return Tu(e);case`foundrySpeedUnlocked`:return Ed(e.intro)>=t.min;case`storagePoolMilestone`:return!!e.intro?.mainGameUnlocked||Nf(e);case`tapeDrivesUnlocked`:return Object.keys(e.intro?.dataLakes??{}).some(t=>(Rm(e,Number(t))[1e3]??0)>0);case`storageUnlocked`:return!!e.intro?.mainGameUnlocked||Pf(e);case`scaleUpRevealed`:return Pc(e);case`tierPurchased`:return(e.purchased?.[t.tierId]??0)>0||(e.purchaseLevels?.[t.tierId]??1)>1;case`clockSpeedLevel`:return(e.globalTickspeedMultiplier??0)>=t.min;case`overclocked`:return e.overclockLastClaimCompletedLevels!=null;case`tierLevel`:return(e.purchaseLevels?.[t.tierId]??1)>=t.min;case`poolsCompacted`:return Bc(e)>=t.min;case`queueJumpTiers`:return Rc(e)>=t.min;case`lifetimePurges`:return Ec(e)>=t.min;case`kernelsEarned`:return Math.max(e.achievements?.counters?.kernelsEarned??0,e.eons?.balance??0)>=t.min;case`eraCount`:return(e.era?.count??0)>=t.min;case`challengeMilestone`:return Kc(e,t);case`doublePpLevel`:return(e.prestigeDoublePpLevel??0)>=t.min;case`onePowerPerPp`:return tu(e.prestigeDoublePpLevel??0)<=1;case`googolReached`:return(e.resources?.base??0)>=8e100||Ec(e)>0||(e.era?.count??0)>0;case`fastAutoPurge`:return(e.autoPurge??null)!==null&&R_(e,`purge`)<=1;case`overflowPastGoogol`:return(e.achievements?.counters?.overflowPurges??0)>=1||jl(e)&&(e.resources?.base??0)>=8e100;case`superCloudOwned`:return(e.computeFlops?.owned?.flop10??0)>=1;case`computeFlopsPageUnlocked`:return Bo(e);case`rebootReached`:return(e.era?.count??0)>0||es(e);case`achievementEarned`:return el(e,t.id);case`allGlobalAutomations`:return!!(e.autoGlobalTickspeed&&e.autoXpTickspeed&&e.autoScaleUp&&e.autoOverclock)&&(e.autoPurge??null)!==null;case`secretsEarned`:return Pr.filter(t=>t.secret&&el(e,t.id)).length>=t.min;case`legacyBuyMax`:return!!e.buyMaxUnlocked;case`anyOf`:return(t.conditions??[]).some(t=>qc(e,t));case`powerPageUnlocked`:return Xh(e)||!!e.intro?.computeMergePageUnlocked||(e.intro?.computeCoresEverEarned??0)>0||Tc.some(t=>(e.intro?.[t]??0)>0);case`computeEntityBuilt`:return Tc.slice(t.fromIndex).some(t=>(e.intro?.[t]??0)>0);case`autobuyers`:{let n=J.map(t=>(e.autobuyers?.[t.id]??null)!==null);return t.mode===`all`?n.every(Boolean):n.some(Boolean)}default:return!1}},Jc=(e,t)=>{if(t.min<=1)return null;switch(t.kind){case`purgeWait`:return{current:e.purge?.remindMeLaterWait?.seconds??0,target:mr};case`counter`:return t.key===`maxFirstOverclock`?null:{current:e.achievements?.counters?.[t.key]??0,target:t.min};case`kernelsEarned`:return{current:Math.max(e.achievements?.counters?.kernelsEarned??0,e.eons?.balance??0),target:t.min};case`lifetimePurges`:return{current:Ec(e),target:t.min};case`anyOf`:for(let n of t.conditions??[]){let t=Jc(e,n);if(t)return t}return null;case`clockSpeedLevel`:return{current:e.globalTickspeedMultiplier??0,target:t.min};case`tierLevel`:return{current:Math.max(0,(e.purchaseLevels?.[t.tierId]??1)-1),target:t.min-1};case`poolsCompacted`:return{current:Bc(e),target:t.min};case`queueJumpTiers`:return{current:Rc(e),target:t.min};case`storageUnlocked`:case`storagePoolMilestone`:{let t=e=>nd(Math.max(e,8));return{current:t(e.intro?.capacity??0),target:t(Gr)}}default:return null}},Yc=e=>e.bonus??e.shortBonus??null,Xc=e=>e.short??e.trigger,Zc=e=>e.trigger??e.short,Qc=e=>e.shortBonus??e.bonus??null,$c=e=>e>=1?Math.max(Di,10/(1+Math.log10(e))):1/0,el=(e,t)=>!!e.achievements?.earned?.[t],tl=(e,t)=>{if(!t||el(e,t.id))return!0;let n=Ir[t.id];if(n&&n.level>1&&!el(e,n.members[n.level-2]))return!1;let r=t.reveal===void 0?yr.find(e=>e.id===t.group)?.reveal:t.reveal;return!r||qc(e,r)},nl=e=>{if(!nr.enabled)return e;let t=Pr.filter(t=>!el(e,t.id)&&qc(e,t.condition)),n={...e.achievements?.earned};for(let e of t)n[e.id]=!0;let r=Math.max(Number(e.intro?.bitrateGainLevel)||0,Dr.filter((e,t)=>n[`bitrateGain${t+1}`]).length),i=e.intro&&Number.isFinite(e.intro.bitrateGainLevel)&&e.intro.bitrateGainLevel!==r?{...e.intro,bitrateGainLevel:r}:e.intro;return t.length===0?i===e.intro?e:{...e,intro:i}:{...e,intro:i,achievements:{counters:{pings:0},...e.achievements,earned:n}}},rl=(e,t)=>{let{base:n,combine:r}=Ar[t];if(!nr.enabled||e?.runLevers)return n;let i=n;for(let n of Pr)n.effect?.kind===t&&el(e,n.id)&&(i=r===`min`?Math.min(i,n.effect.value):Math.max(i,n.effect.value));return i},il=e=>yr.filter(t=>{let n=Pr.filter(e=>e.group===t.id);return n.length>0&&n.every(t=>el(e,t.id))}).map(e=>e.id),al=.1,ol=(e,t)=>{let n=Pr.filter(e=>e.group===t&&!e.platformDependent&&!e.secret),r=n.filter(t=>el(e,t.id)).length,i=n.length>0&&r===n.length,a=yr.find(e=>e.id===t)?.completionBonusRate??al,o=Math.ceil(n.length*a);return{earned:r,bonus:i?o:0,total:n.length+o,complete:i}},sl=e=>yr.reduce((t,n)=>{let{earned:r,bonus:i}=ol(e,n.id);return t+r+i},0),cl=e=>nr.enabled?Math.round((1+ur*sl(e))*1e6)/1e6:1,ll=e=>Math.round((1+dr*Math.max(0,e.daily?.streak??0)+fr*Math.max(0,e.daily?.checkpoints??0)+pr*Math.max(0,e.daily?.monthlySpeedWins??0))*1e6)/1e6,ul=e=>{for(let t=$r.length;t>=1;t--)if(lh(e,t))return t;return 0},dl=e=>t=>{let n=$r[e-1];return!n||fh(t,e)<1?t:{...t,intro:{...t.intro,[n]:(t.intro?.[n]??0)+1}}},fl=e=>t=>{let n=$r[e-1];if(!n)return t;let r=m_(t),i={...t,intro:{...t.intro,[n]:(t.intro?.[n]??0)+1}},a=U1(r,e)(i);return a===i?t:a},pl=e=>{if(!es(e))return e;let t=Cs(),n=ts(e),r=X(e.era?.count??0)+1,i=X(e.activePlaySeconds??0),a=e.era?.startedAtActiveSeconds??e.achievements?.counters?.lastRebootPlaySeconds,o=r===1?0:a,s=Da(o)&&i>=o?i-o:null,c=jl(e);return uc(hs({...t,prestigeMuseum:e.prestigeMuseum??t.prestigeMuseum,intro:wc(e,t),autobuyers:e.autobuyers??t.autobuyers,autobuyersEnabled:e.autobuyersEnabled??t.autobuyersEnabled,autobuyerIntervalLevels:e.autobuyerIntervalLevels??t.autobuyerIntervalLevels,automationIntervalLevels:e.automationIntervalLevels??t.automationIntervalLevels,tierTickspeedIntervalLevels:e.tierTickspeedIntervalLevels??t.tierTickspeedIntervalLevels,tierTickspeedAutobuyer:e.tierTickspeedAutobuyer??t.tierTickspeedAutobuyer,tierTickspeedAutobuyerEnabled:e.tierTickspeedAutobuyerEnabled??t.tierTickspeedAutobuyerEnabled,autoPurge:e.autoPurge??t.autoPurge,autoPurgeEnabled:e.autoPurgeEnabled??t.autoPurgeEnabled,autoPurgeSettings:e.autoPurgeSettings??t.autoPurgeSettings,autoScaleUp:e.autoScaleUp??t.autoScaleUp,autoScaleUpEnabled:e.autoScaleUpEnabled??t.autoScaleUpEnabled,autoXpTickspeed:e.autoXpTickspeed??t.autoXpTickspeed,autoXpTickspeedEnabled:e.autoXpTickspeedEnabled??t.autoXpTickspeedEnabled,autoOverclock:e.autoOverclock??t.autoOverclock,autoOverclockEnabled:e.autoOverclockEnabled??t.autoOverclockEnabled,computeAutoChargeEnabled:e.computeAutoChargeEnabled??t.computeAutoChargeEnabled,computeAutoBoostUnlocked:e.computeAutoBoostUnlocked??t.computeAutoBoostUnlocked,playtimeBonusUnlocked:e.playtimeBonusUnlocked??t.playtimeBonusUnlocked,buyMaxUnlocked:e.buyMaxUnlocked??t.buyMaxUnlocked,sleepModeCapLevel:e.sleepModeCapLevel??t.sleepModeCapLevel,cacheWarmUnlocked:e.cacheWarmUnlocked??t.cacheWarmUnlocked,autobuyerJumpStartUnlocked:e.autobuyerJumpStartUnlocked===!0,scaleUpHeadStartLevel:ac(e),factoryTuning:Ea(e),prestigeSpeedBonusUnlocked:e.prestigeSpeedBonusUnlocked??t.prestigeSpeedBonusUnlocked,speedBonusGrandfathered:e.speedBonusGrandfathered??t.speedBonusGrandfathered,activePlaySeconds:e.activePlaySeconds??t.activePlaySeconds,autoGlobalTickspeed:e.autoGlobalTickspeed??t.autoGlobalTickspeed,autoGlobalTickspeedEnabled:e.autoGlobalTickspeedEnabled??t.autoGlobalTickspeedEnabled,computeFlops:{pageUnlocked:!!e.computeFlops?.pageUnlocked,owned:t.computeFlops.owned,cumulativeBoost:t.computeFlops.cumulativeBoost},computeFlopsAutobuyers:e.computeFlopsAutobuyers??t.computeFlopsAutobuyers,computeFlopsAutobuyersEnabled:e.computeFlopsAutobuyersEnabled??t.computeFlopsAutobuyersEnabled,computeFlopsAutobuyerAttemptBudgets:t.computeFlopsAutobuyerAttemptBudgets,challenges:{...t.challenges,...e.challenges,active:null,activeSeconds:0,run:vs(),pausedFactory:null},achievements:e.achievements??t.achievements,guides:zs(e).guides??t.guides,daily:e.daily??t.daily,hackathon:e.hackathon??t.hackathon,era:{count:r,startedAtActiveSeconds:i,recentPrestiges:ka(e,`reboot`,r,s),...e.era?.resetTrends?{resetTrends:Va(e.era.resetTrends,`abandon`,{purge:Ec(e)+1})}:{}},eons:{balance:X(e.eons?.balance??0)+n},hyperscalerCount:X(e.hyperscalerCount??0),eonsUpgrades:e.eonsUpgrades??t.eonsUpgrades,purge:{...t.purge,unboundedUnlocked:c,points:0,count:0,dividend:Ya(e.purge?.dividend?.level)},prestigeDoublePpLevel:t.prestigeDoublePpLevel}),e)},ml=e=>{let t=e.prestigeDoublePpLevel??0,n=ru(t);if(X(e.purge.points)<n)return e;let r=Vo(e);return{...r,purge:{...r.purge,points:r.purge.points-n},prestigeDoublePpLevel:t+1}},hl=e=>{let t=Pr.filter(t=>t.group===`levelPower`&&el(e,t.id)).length,n=el(e,`tier01Bought`)?cr:0;return Math.round((1+n+lr*t)*1e6)/1e6},gl=(e,t=1)=>{let n=Math.max(0,X(e)-1),r=Math.floor(n/10);return t**(n-r)*10**r},_l=(e,t=0)=>rc(t)**X(e),vl=(e,t)=>So(e,`scaleUpNoDoubling`)||Co(e,`singleInstance`)===t?1:_l(e.scaleUpTierCounts?.[t]??e.scaleUpCount??0,ec(e,`scaleUp`))**To(e,`scaleUpPower`,1),yl=e=>Math.min(X(e.scaleUpTargetTierIndex??0),Oo(e)-1),bl=e=>J[yl(e)],xl=e=>3*(Math.max(0,X(e.scaleUpCount??0)-(Oo(e)-1))+1),Sl=e=>{let t=wl(e);return t===null?5:t+Cl(e)},Cl=e=>{let t=Pr.filter(t=>t.group===`overclockStep`&&el(e,t.id)).length;return Math.max(1,4-t)},wl=e=>{let t=e.overclockLastClaimCompletedLevels??(X(e.overclockCount??0)>0?e.overclockCount:null);return t==null?null:X(t)},Tl=(e,t=0)=>ic(t)**X(e),El=e=>xi[e],Dl=e=>({...Cs().autoPurgeSettings,...e.autoPurgeSettings??{}}),Ol=e=>{let t=Dl(e);if(t.minSeconds>0&&X(e.purge?.cycleSeconds??0)<t.minSeconds-1e-9)return!1;if(!jl(e))return!0;let n=iu(e.resources[zn],e.prestigeDoublePpLevel??0,!0);if(t.targetPpExponent>0&&n<10**t.targetPpExponent)return!1;let r=X(e.purge?.highestAward??0);return!(t.bestMultiplier>0&&r>0&&n<t.bestMultiplier*r)},kl=(e,t)=>n=>{if(!(e===`targetPpExponent`?Number.isInteger(t)&&t>=0&&t<=100:e===`minSeconds`?Li.includes(t):e===`bestMultiplier`&&Ri.includes(t)))return n;let r=Dl(n);return r[e]===t?n:{...n,autoPurgeSettings:{...r,[e]:t}}},Al=e=>1/R_(e,`purge`),jl=e=>!!e.purge?.unboundedUnlocked||(e.autoPurge??null)!==null&&R_(e,`purge`)<=1,Ml=e=>{if(!So(e,`bitRot`))return 0;let t=X(e.challenges?.run?.cycleSeconds)-120;return t<=0?0:Math.min(Zn,Xn*2**(t/30))/10**(Lu(e.intro)-1)},Nl=(e,{kind:t,key:n})=>t===`tierAutobuyer`?e.autobuyerIntervalLevels?.[n]??0:t===`tierTickspeed`?e.tierTickspeedIntervalLevels?.[n]??0:e.automationIntervalLevels?.[n]??0,Pl=e=>{let{kind:t,key:n}=e.automation;return 5*(t===`tierAutobuyer`?ks(n):t===`tierTickspeed`?As(n):El(n))},Fl=(e,t)=>{let n=er[t];if(!n)return!1;if(e.challenges?.completed?.[t]||e.challenges?.active===t)return!0;let{kind:r,key:i}=n.automation;return(r===`tierAutobuyer`?e.autobuyers?.[i]!=null:r===`tierTickspeed`?!!e.tierTickspeedAutobuyer?.[i]:B_(e,i))&&X(e.purge?.count??0)>=Pl(n)},Il=e=>{let t=e.challenges?.completed??{},n=Kn.filter(n=>bo(n.id)&&!t[n.id]&&Nl(e,n.automation)>0).map(e=>e.id);return n.length===0?e:{...e,challenges:{...Cs().challenges,...e.challenges,completed:{...t,...Object.fromEntries(n.map(e=>[e,!0]))}}}},Ll=e=>t=>{if(!Q(t))return t;let n=t.challenges.run??vs();return{...t,challenges:{...t.challenges,activeSeconds:X(t.challenges.activeSeconds)+e,run:{...n,cycleSeconds:X(n.cycleSeconds)+e}}}},Rl=(e,t)=>({...e,challenges:{...e.challenges,run:{...e.challenges.run??vs(),...t}}}),zl=(e,t,n)=>{if(n===t)return n;let r=n;if(Co(n,`cascadeDelete`)===e){let t=Nn[e],n={...r.owned},i={...r.resources};J.slice(0,t).forEach(e=>{n[e.id]=0,i[e.id]=0}),r={...r,owned:n,resources:i}}return Co(n,`writeLock`)===e&&(r=Rl(r,{haltSeconds:10})),r},Bl={hardRefresh:{interval:10,apply:(e,t)=>Rl({...e,owned:{...e.owned,[t]:0},resources:{...e.resources,[t]:0}},{refreshes:(e.challenges.run?.refreshes??0)+1})},clockDrift:{interval:600,apply:(e,t)=>({...e,tickspeedLevels:{...e.tickspeedLevels,[t]:Math.max(1,(e.tickspeedLevels?.[t]??1)-1)}})},dutyCycle:{interval:30,apply:e=>e}},Vl=(e,t)=>{let n=t,r=Co(n,`memoryLeak`);if(r){let t=n.owned[r]??0,i=t*(1-(1-Yn)**e)+(n.challenges.run?.leakRemainder??0),a=Math.min(t,Math.floor(i));n=Rl({...n,owned:{...n.owned,[r]:t-a},resources:{...n.resources,[r]:Math.max(0,(n.resources[r]??0)-a)}},{leakRemainder:i-Math.floor(i)})}if(So(n,`bitRot`)&&Ml(n)>X(n.resources.base)){let e=g1(n,!1);n={...e,challenges:{...e.challenges,run:{...vs(),refreshes:0},bitRotLosses:(e.challenges.bitRotLosses??0)+1}}}return n},Hl=(e,t,n,r,i)=>{let a=n,o=e;for(let e=0;o>1e-12&&e<2e4;e++){let e=Q(a);if(!e&&n.challenges.pausedFactory)return a;if(!e)return uu(o,t,0,r,i)(a);let s=Bl[e.effect],c=X(a.challenges.activeSeconds),l=e.effect===`bitRot`?Math.min(o,1):o,u=!1;if(s){let e=(Math.floor(c/s.interval+1e-9)+1)*s.interval-c;e<=l+1e-9&&(l=Math.max(e,1e-9),u=!0)}let d=X(a.challenges.run?.haltSeconds),f=d>0?Rl(a,{haltSeconds:Math.max(0,d-l)}):a,p=(e=>Q(e)?Ll(l)(e):e)(uu(l,t,d,r,i)(f)),m=!Q(p)&&p.challenges.completed?.[e.id]?{...p,challenges:{...p.challenges,bestSeconds:{...p.challenges.bestSeconds,[e.id]:Math.min(a.challenges.bestSeconds?.[e.id]??1/0,c+l)}}}:p;a=Q(m)?Vl(l,m):m,u&&Q(a)&&(a=s.apply(a,e.automation.key)),o-=l}return a},Ul=e=>!jl(e)&&X(e.resources.base)>=Mo(e),Wl=e=>t=>{let n=Nn[t.id]??-1;if(n>=Oo(e))return!1;if(n===0||(e.owned[t.id]??0)>0||(e.purchaseLevels?.[t.id]??1)>1)return!0;if(!e.everUnlockedTierIds?.[t.id])return!1;let r=J[n-1];return(e.purchaseLevels?.[r.id]??1)>=3},Gl=e=>Kl(X(e)/8),Kl=e=>{let t=X(e);return t<1?0:Math.floor(Math.log10(t))},ql=(e,t=Vn)=>{let n=t===8e100?Math.floor(Math.log10(Bn)):Math.round(Math.log10(t/8)),r=Kl(e)/n*100;return Math.min(100,Math.max(0,Math.round(r)))},Jl=e=>{let t=Io(e),n=J.filter(Wl(e)).reduce((n,r)=>{let i=Do(e,r.id)??r;return Math.min(n,Ro(i,e.purchaseLevels?.[r.id]??1)*t)},1/0);return Number.isFinite(n)?n:0},Yl=(e,t)=>{let n=X(e)/8,r=X(t)/8;if(n<=0||r<=0)return 0;let i=10**Math.ceil(Math.log10(r));return Math.min(1,n/i)},Xl=e=>So(e,`clockSpeedDisabled`)?1:Bs(e.globalTickspeedMultiplier??null,wl(e)??0,ec(e,`overclock`))**To(e,`clockSpeedPower`,1),Zl=e=>So(e,`clockSpeedDisabled`)?0:(1+wi*Tl(wl(e)??0,ec(e,`overclock`)))**To(e,`clockSpeedPower`,1)-1,Ql=e=>So(e,`scaleUpNoDoubling`)?1:rc(ec(e,`scaleUp`))**To(e,`scaleUpPower`,1),$l=(e,t)=>{let n=Ms(jo(e,t),Co(e,`halfStep`)===t?Qn:_i)*(t===ko(e).id?Us(e.lastTierXpConsumed??0):1),r=Xl(e),i=Co(e,`noisyNeighbour`),a=(Co(e,`clockSkew`)===t?2:1)*(i&&i!==t?(1+$n)**Math.max(0,(e.tickspeedLevels?.[i]??1)-1):1),o=Rn(t)*a/(n*r);return Number.isFinite(o)&&o>0?o:ys},eu=()=>Math.log2(64),tu=(e=0)=>{let t=X(e);return 64/2**Math.min(t,eu())},nu=(e=0)=>{let t=X(e),n=eu();return t>n?2**(t-n):1},ru=(e=0)=>10**(X(e)+1),iu=(e,t=0,n=!1)=>{let r=X(e);if(r<8e100)return 0;let i=Math.floor(Math.log10(Bn)),a=n?Math.max(i,Kl(r/8)):i,o=tu(t),s=nu(t);return Math.floor(a/o)*s},au=(e,t)=>{let n=Gl(X(e[zn]));return n<=0||n<=t.highestMilestone?t:{...t,xp:t.xp+(n-t.highestMilestone),highestMilestone:n}},ou=200,su=(e,t,n,r,i)=>{let a=e,o=r+t/n,s=0;for(;o>=1-1e-9&&s<ou;){let e=i(a);if(e===a){o=Math.min(o,1);break}a=e,--o,s+=1}return s>=ou&&(o=Math.min(o,1)),{state:a,budget:o}},cu=(e,t,n,r)=>{let{state:i,budget:a}=su(e,t,R_(e,n),e.automationAttemptBudgets?.[n]??0,r);return{...i,automationAttemptBudgets:{...i.automationAttemptBudgets,[n]:a}}},lu=`unit`,uu=(e,t,n,r,i,a)=>o=>{let s=sp(o),c=af(e)(s),l=a===`compile`?c:cp(e)(c),u=ff(Wp(e)(Ef(e)(kf(e)(l)))),d=_m(e)(u),f=dm(e)(d),p=r1(_m(0)(f)),m=Hg.reduce((t,n)=>n(e)(t),p),h=vh(e)(m),g=f_(e)(h),_=!g.intro.mainGameUnlocked&&Pf(g)&&!Zs(g),v=a===`factory`||_,y=v?g:lp(g),b=of(e)(y),x=Nh(Wh(e,y)(b)),S=Bh(e)(x),C=ps(_s(e)($o(e)(S))),w=(C.autoPurge??null)!==null&&(C.autoPurgeEnabled??!0),T=t=>{let n=v?t:Em(wm(t)),r=Vp(e)(Up(e)(n)),a=sp(r===t?t:_m(0)(r));return i?Op(o,l,y,b,a):a};if(v)return T(C);if(Ul(C)){if(!w)return T(C);let t=(C.autoPurgeAttemptBudget??0)+Al(C)*e;if(t>=1-1e-9&&Ol(C)){let t=B1(C,e);return Q(C)&&C.challenges.pausedFactory?t:T(t)}return T({...C,autoPurgeAttemptBudget:t})}let E=C.prestigeSpeedBonusUnlocked?X(C.purge.count):0,D=Js(C)*cl(C)*ll(C),O=(r||nr.enabled&&el(C,`jumpTheQueue`)?[...J].sort((e,t)=>Number((C.owned?.[e.id]??0)>0)-Number((C.owned?.[t.id]??0)>0)):J).reduce((n,r)=>{if((n.autobuyers[r.id]??null)===null||!Wl(n)(r)||!(n.autobuyersEnabled?.[r.id]??!0))return n;if(n.autobuyerJumpStartUnlocked===!0&&!Zs(n)&&Su(n,r.id)===0){let e=wu(r.id,1)(n);if(e!==n)return{...e,autobuyerAttemptBudgets:{...e.autobuyerAttemptBudgets,[r.id]:0}}}let i=n,a=(n.autobuyerAttemptBudgets[r.id]??0)+e/D_(n,r.id);for(;a>=1-oo&&!(Math.floor(a+1e-9)<=0);){let e=i.purchaseLevelProgress?.[r.id]??0;if(t===`unit`){let e=wu(r.id,1)(i);if(e===i)break;i=e,--a;continue}let n=k_(i,r.id);if(n>1&&e===0){let e=Pu(r.id,n)(i);if(e!==i){i=e,--a;continue}}if(!ku(i,r))break;let o=wu(r.id,2**53-1)(i);if(o===i)break;i=o,--a}return{...i,autobuyerAttemptBudgets:{...i.autobuyerAttemptBudgets,[r.id]:a}}},C),k={...O.resources},A={...O.owned},j,M={...O.tierProductionAccumulators},ee=Math.max(n,X(O.challenges?.run?.haltSeconds)),N=Math.max(0,e-ee),P=ee>0&&N<=0;J.forEach(e=>{if(!Wl(O)(e)||P)return;let t=$l(O,e.id),n=(M[e.id]??0)+N,r=Math.floor((n+oo)/t);if(M[e.id]=n-r*t,r<=0)return;let i=Co(O,`flatRate`)===e.id?1:gl(O.purchaseLevels?.[e.id]??1,hl(O)),a=Eo(O,e.id),o=Qg(O.intro,Nn[e.id]+1),s=Zo(O,e.id),c=vl(O,e.id),l=Oc(O,e.id),u=(O.owned[e.id]??0)*r*D*c*l*i*a*o*s,d=u*E,f=E===0?0:Number.isFinite(d)?d/(1/hi):E*hi*u,p=Math.floor(u+f);e.producesResourceId===`bytes`?p>0&&(k[zn]=X((k.base??0)+p*8)):k[e.producesResourceId]=X((k[e.producesResourceId]??0)+p);let m=e.producesResourceId;if(Mn[m]){let e=A[m]??0,t=X(e+p);A[m]=t,e===0&&t>0&&Nn[m]>0&&(j??=[]).push(m)}});let te=O.lastTierLevelCreditTimer??0,F=Mn[ao()],I=Math.max(0,(O.purchaseLevels?.[F.id]??1)-1);if(I>0&&el(O,`quettaSpent`)&&Wl(O)(F)&&!P){let e=$c(I);te+=N;let t=Math.floor(te/e+oo);t>0&&(te=Math.max(0,te-t*e),k[F.id]=X((k[F.id]??0)+t),A[F.id]=X((A[F.id]??0)+t))}let L=zs({...O,lastTierLevelCreditTimer:te,resources:k,owned:A,tierProductionAccumulators:M,purge:au(k,O.purge),...w?{autoPurgeAttemptBudget:(O.autoPurgeAttemptBudget??0)+Al(O)*e}:{}});if(j)for(let e of j)L=Mc(O,L,e);let R=L.runPeaks?wo(L.runPeaks,L):null,ne=jl(L)&&X(L.resources.base)>=8e100?Ic(L,`overflowPurges`,1,`max`):L;if(jl(ne)&&w&&X(ne.resources.base)>=Mo(ne)&&(ne.autoPurgeAttemptBudget??0)>=1-1e-9&&Ol(ne)){let t=Q(ne)&&ne.challenges.pausedFactory;if(ne=B1(ne,e),t&&!Q(ne))return ne}let re=ne.autoOverclock&&(ne.autoOverclockEnabled??!0)?cu(ne,e,`overclock`,k1):ne,ie=re.autoScaleUp&&(re.autoScaleUpEnabled??!0)?cu(re,e,`scaleUp`,D1):re,ae=ie.autoXpTickspeed&&(ie.autoXpTickspeedEnabled??!0)?cu(ie,e,`restage`,e=>L1(e.purge.xp)(e)):ie,oe=R?{...ae,runPeaks:R}:ae,z=J.reduce((t,n)=>{if(!t.tierTickspeedAutobuyer?.[n.id]||!(t.tierTickspeedAutobuyerEnabled?.[n.id]??!0))return t;let{state:r,budget:i}=su(t,e,W_(t,n.id),t.tierTickspeedAttemptBudgets?.[n.id]??0,e=>C_(n.id)(e));return{...r,tierTickspeedAttemptBudgets:{...r.tierTickspeedAttemptBudgets,[n.id]:i}}},oe);return T(z.autoGlobalTickspeed&&(z.autoGlobalTickspeedEnabled??!0)?cu(z,e,`speedUp`,Z_):z)},du=e=>e.purge?.remindMeLaterWait?{...e,purge:{...e.purge,remindMeLaterWait:null}}:e,fu=(e,t,n)=>{if(!nr.enabled||e<=0||el(n,`remindMeLater`))return n;let r=X(n.resources?.[zn]);if(Q(n)||r<8e100)return du(n);let i=X(t.resources?.[zn]),a=jl(n),o=a?iu(r,n.prestigeDoublePpLevel,!0):null,s=n.purge.remindMeLaterWait,c=n.purge.count===t.purge.count&&i>=8e100&&!Q(t)&&jl(t)===a&&(!t.purge.remindMeLaterWait||s),l=o,u=0;if(c){let n=s&&s.startingPp!==null===a?s.seconds:0;if(a){let e=iu(i,t.prestigeDoublePpLevel,!0);l=s?.startingPp??e,(e-l)/l>=.1&&(l=e,n=0)}a&&(o-l)/l>=.1?l=o:u=Math.round((n+e)*1e6)/1e6}return{...n,purge:{...n.purge,remindMeLaterWait:{startingPp:l,seconds:u}}}},pu=(e,t=1,{zeroOwnedAutobuyerPriority:n=!1,isActivePlay:r=!0,observeFoundryBuffers:i=!1,productionPause:a=null}={})=>o=>{let s=r?a:null,c=i?o:Ep(o),l=s===`reboot`||Zs(c)?c:to(c,e);if(s===`reboot`)return nl(l);let u=Q(l)&&e>0?Hl(e,t,l,n,i):uu(e,t,0,n,i,s)(l);if(l.challenges?.pausedFactory&&Q(l)&&!Q(u))return nl(u);let d=nl(r?fu(e,l,u):du(u));return s===`factory`||u===l||e<=0||d.purge?.count!==l.purge?.count?d:{...d,purge:{...d.purge,cycleSeconds:X(d.purge.cycleSeconds??0)+e}}},mu=(e,t=li)=>{let n=Math.min(X(e),t,li);return Math.floor(n*(n>600?ci:1))},hu=(e,t=1)=>n=>{let r=mu(e,yc(n)),i=n;for(let e=0;e<r;e++)i=pu(1,t,{isActivePlay:!1})(i);return gu(e)(i)},gu=e=>t=>{let n=Math.min(24,Math.floor(X(e)/3600));return n>0?Ic(t,`longestSleepHours`,n,`max`):t},_u=(e,t=li)=>Math.floor(Math.min(X(e),t,li))-mu(e,t),vu=(e,t=1,n)=>r=>{let i=_u(e,n??yc(r)),a=r;for(let e=0;e<i;e++)a=pu(1,t,{isActivePlay:!1})(a);return a},yu=e=>{let t=Math.max(0,Math.floor(X(e))),n=Math.floor(t/3600),r=Math.floor(t%3600/60),i=t%60;return n>0?`${n}h ${r}m`:r>0?`${r}m ${i}s`:`${i}s`},bu=e=>{let t=J[0],n=e.prestigeSpeedBonusUnlocked?X(e.purge?.count??0):0,r=Co(e,`flatRate`)===t.id;return Math.floor((e.owned?.[t.id]??0)*Js(e)*cl(e)*ll(e)*(1+n*hi)*vl(e,t.id)*Oc(e,t.id)*(r?1:gl(e.purchaseLevels?.[t.id]??1,hl(e)))*Eo(e,t.id)*Qg(e.intro,Nn[t.id]+1)*Zo(e,t.id))*8/$l(e,t.id)},xu=(e,t)=>e.resources[t.costResourceId]??0,Su=(e,t)=>e.purchased?.[t]??0,Cu=(e,t)=>n=>{if(Ul(n))return n;let r=Do(n,e);if(!r||!Wl(n)(r))return n;let i=n.purchaseLevels?.[e]??1,a=n.purchaseLevelProgress?.[e]??0,o=Io(n),s=Ts(r,i,o,a,xu(n,r),t);if(s<=0)return n;let c=Ro(r,i)*s,l=Su(n,e)+s,u=a+s,d=u>=o;return Nc(n,Fc({...zs(n),resources:{...n.resources,[r.costResourceId]:X((n.resources[r.costResourceId]??0)-c),[e]:(n.resources[e]??0)+s},owned:{...n.owned,[e]:(n.owned[e]??0)+s},purchased:{...n.purchased,[e]:l},purchaseLevels:{...n.purchaseLevels,[e]:d?i+1:i},purchaseLevelProgress:{...n.purchaseLevelProgress,[e]:d?0:u}},e),e)},wu=(e,t)=>n=>zl(e,n,Cu(e,t)(n)),Tu=e=>!!e.buyMaxUnlocked||el(e,`buyMaxRush`),Eu=e=>X(e.purge?.count??0)>=1||X(e.era?.count??0)>=1||Jr.some(t=>!!e.intro?.[t.autoFlagField]),Du=e=>Eu(e)||Tu(e),Ou=e=>t=>{let n=t;for(let t=0;t<mi;t++){let t=e(n);if(t===n)break;n=t}return n},ku=(e,t)=>{let n=Do(e,t.id)??t,r=e.purchaseLevels?.[n.id]??1,i=Io(e),a=e.purchaseLevelProgress?.[n.id]??0;return Ts(n,r,i,a,xu(e,n),i)>=i-a},Au=(e,t)=>{let n=Do(e,t.id)??t;if((e.purchaseLevelProgress?.[n.id]??0)>0)return!1;let r=e.purchaseLevels?.[n.id]??1,i=Io(e);return Ts(n,r,i,0,xu(e,n),i)>=i},ju=e=>t=>{if(Ul(t))return t;let n=Do(t,e);if(!n||!Wl(t)(n))return t;if(!Au(t,n))return wu(e,2**53-1)(t);let r=t;for(let t=0;t<1024&&Au(r,n);t++){let t=wu(e,2**53-1)(r);if(t===r)break;r=t}return r},Mu=e=>t=>zl(e,t,ju(e)(t)),Nu=(e,t)=>n=>{if(Ul(n))return n;let r=Do(n,e);if(!r||!Wl(n)(r))return n;let i=n;for(let n=0;n<Math.min(t,mi)&&Au(i,r);n++){let t=wu(e,2**53-1)(i);if(t===i)break;i=t}return i},Pu=(e,t)=>n=>zl(e,n,Nu(e,t)(n)),Fu=(e,t)=>{let n=Do(e,t);if(Ul(e)||!n||!Wl(e)(n)||!Au(e,n))return{levels:0,cost:0,lastLevelCost:0,partialQuantity:0,partialCost:0};let r=e,i=0,a=0;for(let e=0;e<1024&&Au(r,n);e++){let e=wu(t,2**53-1)(r);if(e===r)break;let o=r.purchaseLevels?.[t]??1,s=Io(r);a=ws(n,o,s,0,s),i+=a,r=e}let o=Io(r),s=r.purchaseLevels?.[t]??1,c=Math.min(o-1,Ts(n,s,o,0,xu(r,n),o));return{levels:(r.purchaseLevels?.[t]??1)-(e.purchaseLevels?.[t]??1),cost:i,lastLevelCost:a,partialQuantity:c,partialCost:c>0?ws(n,s,o,0,c):0}},Iu=(e,t)=>n=>{if(!Mn[e]||t<=0)return n;let r=Io(n),i=n.purchaseLevels?.[e]??1,a=n.purchaseLevelProgress?.[e]??0,o=Su(n,e),s=a+t,c=Math.floor(s/r),l=s%r,u=i+c,d=o+t;return Nc(n,Fc({...n,resources:{...n.resources,[e]:(n.resources[e]??0)+t},owned:{...n.owned,[e]:(n.owned[e]??0)+t},purchased:{...n.purchased,[e]:d},purchaseLevels:{...n.purchaseLevels,[e]:u},purchaseLevelProgress:{...n.purchaseLevelProgress,[e]:l}},e),e)},Lu=e=>{let t=Math.floor(Number(e?.unlockedDiskSteps));return Math.min(10*ei.length,Number.isFinite(t)&&t>=1?t:1)},Ru=e=>{let t=Lu(e),n=Math.floor((t-1)/ei.length),r=t-1-n,i=0;for(let n=1;n<=10;n+=1){let r=Math.min(ei.length-1,Math.max(0,t-1-(n-1)*ei.length)),a=Number(e?.poolExponentBonuses?.[n]);i+=Math.min(r,Number.isFinite(a)?Math.min(2,Math.max(0,Math.floor(a))):0)}let a=Wr,o=1-Uc(e,(1-a)**2);return 1-(1-Ur)*a**(n+i)*o**(r-i)},zu=(e,t=Ur)=>{let n=e/8;return!Number.isFinite(n)||n<=0?0:n**t},Bu=e=>Sr.slice(0,Hc(e)).some(e=>e.syncedBitrate),Vu=(e,t)=>{if(!(e>=8)||!Number.isFinite(e))return Math.max(0,e);let n=8;for(;Bd(n*t)<=e;)n*=t;return n},Hu=e=>Vu(e,2),Uu=e=>Vu(e,4),Wu=e=>!(e>8)||!Number.isFinite(e)?e:8*4**Math.ceil(Math.log(e/8)/Math.log(4)-1e-9),Gu=e=>Bu(e)?Hu(e.capacity??0):e.speedCapacity??e.capacity??0,Ku=e=>{let t=Dr,n=Math.floor(Number(e?.bitrateGainLevel));if(!Number.isFinite(n))return 2**t.length;let r=t.filter(t=>(e?.capacity??0)>=t).length;return 2**Math.min(t.length,Math.max(0,n,r))},qu=e=>zu(Gu(e),Ru(e))*Ku(e),Ju=e=>e.capacity>0?Math.min(1,e.bits/e.capacity):0,Yu=e=>no(Ju(e),Dd(e)),Xu=e=>Yu(e),Zu=e=>1+(e?.dataStreamTapBonusPercent??0)/100,Qu=e=>Xu(e)/100,$u=e=>qu(e)*Zg(e)*Zu(e),ed=e=>$u(e)*Qu(e),td=e=>e?.byteCreated&&!e.mainGameUnlocked&&e.capacity<8e3,nd=e=>Math.floor(Math.log10(e/8)+1e-9),rd=e=>8*10**(nd(Math.max(e,8))+1),id=e=>{if(!(e>8)||!Number.isFinite(e))return e;let t=nd(Hr(pd()).endBits);if(nd(e)>=t)return 8*10**t;let n=8*10**nd(e);if(Math.abs(e-n)<=n*1e-9)return n;let r=Bd(e)/8;return 8*10**Math.ceil(Math.log10(r)-1e-9)},ad=e=>e.capacity,od=e=>td(e)?Math.max(8,Bd(Math.ceil(qu(e)*6))):gf(e),sd=100,cd=e=>{let t=!!e?.speedUpgradeQueued;if(!t&&!e?.capacityUpgradeQueued)return null;let n=t?od(e):ad(e),r=t?e.speedUpgradeProgress:e.capacityUpgradeProgress,i=Number.isFinite(r)&&r>0?r:0,a=Zu(e),o=sd*a,s=qu(e)*a;return{kind:t?`speed`:`capacity`,cost:n,progress:i,multiplierPercent:o,rate:s}},ld=e=>{if(e.intro.byteCreated&&Pf(e)){let t=e.intro.dataStreamTapBonusPercent??0;return t>=100?e:{...e,intro:{...e.intro,dataStreamTapBonusPercent:Math.min(100,t+rl(e,`pingTap`))}}}if(e.intro.bits>=e.intro.capacity)return e;let t=e.intro.byteCreated?Math.max(1,Math.floor(qu(e.intro))):1,n=Math.min(e.intro.capacity,e.intro.bits+t),r=n<e.intro.capacity?e.intro.bitsRemainder??0:0;return{...e,intro:{...e.intro,bits:n,bitsRemainder:r}}},ud=e=>{if(!nr.enabled)return e;let t=e.achievements??Cs().achievements,n=nl({...e,achievements:{...t,counters:{...t.counters,pings:(t.counters?.pings??0)+1}}});return zc(n)?Ic(n,`automatedPings`,1,`max`):n},dd=e=>{let t=ld(e);return t===e?e:ud(t)},fd=e=>e.intro.byteCreated||e.intro.bits<8?e:{...e,intro:{...e.intro,bits:e.intro.bits-8,byteCreated:!0,capacityUpgradeQueued:!1}},pd=()=>10,md=e=>{let t=Dm(e);return t?Math.ceil(t/ei.length):null},hd=(e,t)=>{if(!Number.isInteger(t)||t<1||t>pd())return!1;let n=(t-1)*ei.length+1;return ei.every((t,r)=>{let i=up(n+r);return(e.intro?.disksBuiltTotal?.[i]??0)>=9})},gd=e=>{let t=(e-1)*ei.length+1;return ei.map((e,n)=>up(t+n))},_d=(e,t)=>Object.fromEntries(t.map(t=>[t,Math.max(e.disks?.[t]??0,(e.disksBuiltTotal?.[t]??0)-1)])),vd=(e,t,n)=>{if(!e)return e;let r=md(t),i=e[r];return!i||n<=(i[t]??0)?e:{...e,[r]:{...i,[t]:Math.min(n,9)}}},yd=(e,t)=>{let n=e.intro,r=n.poolFlushRecovery?.[t];if(!r&&!xd(e,t))return null;let i=gd(t),a=r??_d(n,i),o=i.map(e=>Math.min(9,Math.max(0,Math.floor(Number(a[e])||0)))),s=i.length*9,c=o.reduce((e,t)=>e+t,0);return c===s?null:{total:s,restored:c,readSize:i[0],remainingSizes:i.filter((e,t)=>o[t]<9)}},bd=(e,t)=>Object.keys(e.intro?.dataLakes??{}).some(n=>{let r=Number(n);return r<t&&!!jm(e,r)?.rebuilding}),xd=(e,t)=>!!jm(e,t)?.rebuilding,Sd=(e,t)=>!Number.isInteger(t)||t<1||t>pd()?!1:t===1||hd(e,t-1),Cd=e=>{let t=0;for(let n=1;n<=pd()&&Sd(e,n);n+=1)t=n;return t},wd=e=>8*zr**e,Td=e=>Ed(e.intro),Ed=e=>{let t=1;for(let n=2;n<=pd()&&!((e?.capacity??0)<wd(n));n+=1)t=n;return t},Dd=(e,t=Ed(e))=>Number.isFinite(e?.foundrySpeedSelection)?Math.min(t,Math.max(1,e.foundrySpeedSelection)):t,Od=[[`foundryHandoff`,60],[`foundrySlowWins`,600],[`foundrySprint`,3600]],kd=e=>Od.find(([t])=>el(e,t))?.[1]??36e3,Ad=(e,t)=>{let n=e.intro?.foundrySpeedSavedAtMs;if(!Number.isFinite(n))return 0;let r=kd(e);return Math.min(r,Math.max(0,r-(t-n)/1e3))},jd=(e,t)=>{let n=e?.poolFoundrySpeedSelections?.[t];return Number.isInteger(n)&&n>=1&&n<=pd()?n:null},Md=(e,t,n=Ed(e))=>{let r=jd(e,t);return r===null?Dd(e,n):Math.min(n,r)},Nd=(e,t,n)=>n>=2&&Number.isFinite(t)&&Ad(e,t)===0,Pd=(e,t)=>Number.isInteger(e)&&e>=1&&e<=t,Fd=(e,t,n,r=0)=>({...e,intro:{...t,foundrySpeedSavedAtMs:n,foundrySpeedPracticeScope:r}}),Id=(e,t)=>n=>{let r=Ed(n.intro);return!Nd(n,t,r)||!Pd(e,r)||e===Dd(n.intro,r)?n:Fd(n,{...n.intro,foundrySpeedSelection:e===r?null:e},t)},Ld=(e,t,n)=>r=>{let i=Ed(r.intro);if(!Nd(r,n,i)||!Number.isInteger(e)||e<1||e>i||t!==null&&!Pd(t,i)||t===jd(r.intro,e)||t!==null&&t===Md(r.intro,e,i))return r;let a={...r.intro.poolFoundrySpeedSelections};return t===null?delete a[e]:a[e]=t,Fd(r,{...r.intro,poolFoundrySpeedSelections:a},n,e)},Rd=(e,t,n,r,i,a,o)=>{if(!nr.enabled||o<2||el(e,`foundryHandoff`))return e;let s=jd(e.intro,t),c=e.intro.foundrySpeedPracticeScope;if(c!==t&&(c!==0||s!==null))return e;let l=a===1?i:i/4;return l>0&&n<l&&r>=l?el(e,`foundrySprint`)?el(e,`foundrySlowWins`)?t>=4&&c===t&&s!==null&&a!==Dd(e.intro,o)?Ic(e,`foundryHandoff`,1,`max`):e:a>1?Ic(e,`foundrySlowWins`,1,`max`):e:a===1?Ic(e,`foundrySprint`,1,`max`):e:e},zd=[1,2,4,8,16,32,64,125,250,500],Bd=e=>{if(!Number.isFinite(e))return 0;if(e<8)return Math.max(0,e);let t=Math.max(0,Math.round(Math.log2(e/8)));return zd[t%10]*1e3**Math.floor(t/10)*8},Vd=e=>Number.isFinite(e)?e<8?Math.max(0,e):8*2**Math.round(Math.log2(e/8)):0,Hd=e=>Number.isFinite(e)?e<8?Math.max(0,e):10**nd(e)*8:0,Ud=(e,t)=>{if(!Number.isInteger(t)||t<1||t>Td(e))return 0;let n=(Gd(e,t)/8)**Ru(e.intro),r=qu(e.intro??{})/8,i=Vd(Math.min(r,n)*8),a=Math.max(0,jm(e,t)?.bandwidthSteps??0);if(a===0)return i;let o=i;for(let e=0;e<a;e+=1)o=Vd(o*Math.SQRT2);if(t>=pd())return o;let s=Ud(e,t+1);return Math.max(i,Math.min(o,s/2))},Wd=(e,t)=>{let n=Hd(e??0),r=t===1?Hr(1).startBits:Hr(t-1).endBits,i=Hr(t).endBits;return Math.min(Math.max(n,r),i)},Gd=(e,t)=>!Number.isInteger(t)||t<1||t>Td(e)?0:Wd(e.intro?.capacity??0,t),Kd=(e,t)=>Gd(e,t),qd=(e,t)=>t<=Td(e)?Kd(e,t):Wd(wd(t),t),Jd=(e,t)=>e.intro?.poolBuffers?.[t]??0,Yd=(e,t)=>{let n=Kd(e,t);return n>0?Math.min(1,Jd(e,t)/n):0},Xd=(e,t)=>no(Yd(e,t),Md(e.intro,t)),Zd=(e,t)=>e.intro?.poolTapBonusPercents?.[t]??0,Qd=(e,t)=>Xd(e,t),$d=(e,t)=>1+Zd(e,t)/100,ef=(e,t)=>e_(e.intro,t)*$d(e,t),tf=(e,t)=>Qd(e,t)/100*ef(e,t),nf=(e,t)=>{let n=qu(e.intro??{});for(let r=1;r<t;r+=1)n=Math.max(0,n-Ud(e,r));return Math.min(Ud(e,t),n)},rf=e=>t=>{if(!Number.isInteger(e)||e<1||e>Td(t))return t;let n=Zd(t,e);return n>=100?t:ud({...t,intro:{...t.intro,poolTapBonusPercents:{...t.intro.poolTapBonusPercents??{},[e]:Math.min(100,n+rl(t,`pingTap`))}}})},af=e=>t=>{let n=rl(t,`pingDecay`)*e,r=t.intro.dataStreamTapBonusPercent??0,i=n>0?Math.max(0,r-n):r,a=Math.min(i,100),o=t.intro.poolTapBonusPercents??{},s=!1,c={};return Object.keys(o).forEach(e=>{let t=o[e],r=n>0?Math.max(0,t-n):t,i=Math.min(r,100);i!==t&&(s=!0),c[e]=i}),a===r&&!s?t:{...t,intro:{...t.intro,dataStreamTapBonusPercent:a,poolTapBonusPercents:c}}},of=e=>t=>{if(!Pf(t))return t;let n=Td(t);if(n<1)return t;let r=t.intro.bits,i={...t.intro.poolBuffers??{}},a={...t.intro.dataLakes},o=!1,s=t;for(let c=1;c<=n;c+=1){let l=nf(t,c);if(l<=0||r<=0)continue;let u=Md(t.intro,c,n),d=i[c]??0,f=Kd(t,c),p=Math.max(0,f-d),m=l*ef(t,c),h=e;if(p>0){let t=io(d,f,m,e,u),a=Math.min(t,p,r);if(a>0&&(r-=a,i[c]=d+a,o=!0),a>0&&(s=Rd(s,c,d,d+a,f,u,n)),a<p||r<=0)continue;let l=ro(d,f,f,m,u)??e;h=Math.max(0,e-l)}if(h<=0||!oh(t,c)||!hd(t,c)||Uh(t,c))continue;let{lake:g,remainingBits:_,changed:v}=Rh(t,c,l*$d(t,c)*ah(t,c),h,r);v&&(a[c]=g,r=_,o=!0)}return o?{...s,intro:{...s.intro,bits:r,poolBuffers:i,dataLakes:a}}:t},sf=e=>{if(!e?.intro)return e;let t=!!e.intro.capacityUpgradeQueued&&(!e.intro.byteCreated||pf(e)),n=!!e.intro.speedUpgradeQueued&&(!e.intro.byteCreated||e.intro.capacityUpgradeQueued),r=t||n,i={...e.intro};t&&Object.assign(i,{capacityUpgradeQueued:!1,capacityUpgradeProgress:0}),n&&Object.assign(i,{speedUpgradeQueued:!1,speedUpgradeProgress:0});let a=Math.max(0,i.capacity??8);a!==i.capacity&&(r=!0,i.capacity=a);let o=1;for(let[e,t]of Object.entries(i.disksBuiltTotal??{}))t>0&&(o=Math.max(o,Dm(Number(e))??1));for(let[e,t]of Object.entries(i.diskProvisionPasses??{}))t>0&&(o=Math.max(o,Dm(Number(e))??1));i.diskBuild?.size>0&&(o=Math.max(o,Dm(i.diskBuild.size)??1)),o>Lu(i)&&(r=!0,i.unlockedDiskSteps=o);let s={...i.poolExponentBonuses??{}};for(let t=1;t<=10;t+=1){let n=Number(i.dataLakes?.[t]?.resetCount),a=e.achievements?.earned??{},o=`pool${String(t).padStart(2,`0`)}Reset`,c=a[`${o}II`]?2:+!!a[`${o}I`],l=Number(s[t]),u=Number.isFinite(l)?Math.min(2,Math.max(0,Math.floor(l))):0,d=Math.max(u,Number.isFinite(n)?Math.min(2,Math.max(0,Math.floor(n))):0,c);d>u&&(s[t]=d,r=!0)}r&&(i.poolExponentBonuses=s);let c={...e,intro:i};if(i.poolBuffers){let e={...i.poolBuffers},t=!1;for(let n of Object.keys(e)){let r=Number(n);if(!Number.isInteger(r)||r<1||r>pd())continue;let i=e[r]??0,a=qd(c,r),o=Math.min(Math.max(i,0),a);o!==i&&(e[r]=o,t=!0)}t&&(r=!0,i.poolBuffers=e)}if(i.diskProvisionPasses){let t=i.disksBuiltTotal??{},n={...i.diskProvisionPasses},a={...i.poolBuffers??{}},o=!1,s=!1;for(let r of Object.keys(n)){let c=Number(r),l=n[r]??0;if(!(l>0)||(t[c]??0)<9)continue;let u=md(c);if(u){let t=qd({...e,intro:{...i,poolBuffers:a}},u),n=a[u]??0,r=Math.min(t,n+l*c);r!==n&&(a[u]=r,s=!0)}delete n[r],o=!0}o&&(r=!0,i.diskProvisionPasses=n),s&&(r=!0,i.poolBuffers=a)}if(i.dataLakes){let e={...i.dataLakes},t=!1;for(let n of Object.keys(e)){let r=e[n];if(!r)continue;let i=r.capacityLevel??0,a=Math.min(Math.max(Math.trunc(i)||0,0),3),o=Number(n);if(!(o>=1&&o<=10))continue;let s=Ih(o),c=Math.max(0,Math.trunc(Number(r.resetCount))||0),l=si[a]+c*ni,u=Math.max(Im(Fm(a,c),l),Math.min(Math.max(Math.trunc(Number(r.depositedUnits))||0,0),l-1)),d=Math.max(Math.trunc(Number(r.depositedUnits))||0,0),f=Math.max(Number(r.fillBits)||0,0);if(d>u&&(f+=(d-u)*s,d=u),f>s){let e=Math.min(Math.floor(f/s+1e-9),u-d);d+=e,f=Math.min(s,f-e*s)}let p=r.lakeTransfer??null;if(p){let e=Number(p.target),t=Number(p.movedBits);p=ii.includes(e)&&Number.isFinite(t)?{target:e,movedBits:Math.min(Math.max(t,0),e*s)}:null}let m=JSON.stringify(p)===JSON.stringify(r.lakeTransfer??null);a===i&&d===(r.depositedUnits??0)&&f===(r.fillBits??0)&&m||(e[n]={...r,capacityLevel:a,depositedUnits:d,fillBits:f,lakeTransfer:p},t=!0)}t&&(r=!0,i.dataLakes=e)}if(!i.diskBuild&&!i.diskBuildQueued){let t={...e,intro:i},n=vp(t),a=xp(t,n),o=yp(t,n),s=n1(t,n);a>0&&a<o&&s>0&&(r=!0,i.diskBuildQueued=!0,i.diskBuildQueuedByReplay=Number.isFinite(s))}let l=Math.min(Math.max(i.dataStreamTapBonusPercent??0,0),100);if(l!==i.dataStreamTapBonusPercent&&(r=!0,i.dataStreamTapBonusPercent=l),i.poolTapBonusPercents){let e={...i.poolTapBonusPercents},t=!1;for(let n of Object.keys(e)){let r=e[n],i=Math.min(Math.max(r??0,0),100);i!==r&&(e[n]=i,t=!0)}t&&(r=!0,i.poolTapBonusPercents=e)}return r?{...e,intro:i}:e},cf=(e,t)=>{if((e.intro?.disks?.[t]??0)<=0||e.intro?.diskBuild?.size===t)return!1;let n=ym(e,t);return!n||Nn[n.id]>=Oo(e)?!1:(e.purchaseLevelProgress?.[n.id]??0)===0},lf=e=>Object.keys(e.intro?.disks??{}).map(Number).some(t=>cf(e,t)),uf=(e,t)=>{if(!t||t>Td(e))return 0;let n=Ih(t),r=e.intro?.diskCache?.[n]??0;return Math.max(0,n-r)},df=e=>{if(!Pf(e)||e.intro.diskBuild||mp(e)||_p(e))return!1;let t=vp(e);if(xp(e,t)>=yp(e,t))return!0;let n=md(t);return xd(e,n)||bd(e,n)?!1:Ud(e,n)>0&&Kd(e,n)>=t},ff=e=>{if(!(e.intro?.poolResetRebuildingCount>0))return e;let t=e;for(let e=1;e<=pd();e+=1){let n=jm(t,e);if(!n?.rebuilding)continue;let r=gd(e);if(!t.intro.poolFlushRecovery?.[e]){let{intro:n}=t;t={...t,intro:{...n,poolFlushRecovery:{...n.poolFlushRecovery,[e]:_d(n,r)}}}}let i=r.find(e=>(t.intro.disksBuiltTotal?.[e]??0)<9);if(!i){t=Eh(e,!1)({...t,intro:{...t.intro,poolResetRebuildingCount:Math.max(0,(t.intro.poolResetRebuildingCount??1)-1),dataLakes:{...t.intro.dataLakes,[e]:{...n,rebuilding:!1}}}});continue}if(Kd(t,e)<i)continue;let a=t.intro.disksBuiltTotal?.[i]??0,o=t.intro.disks?.[i]??0;a>0&&o<a||(t={...t,intro:{...t.intro,disksBuiltTotal:{...t.intro.disksBuiltTotal,[i]:a+1},poolFlushRecovery:vd(t.intro.poolFlushRecovery,i,a)}})}return t},pf=e=>{let t=pd(),{endBits:n}=Hr(t);return Gd(e,t)>=n},mf=e=>{let t=e.intro.capacity,n=t<(e.intro.foundryResetCaps?.capacity??0),r=t>=qr&&!n?Mf(e):e,i=rd(r.intro.capacity),a=Bu(r.intro)?i:r.intro.speedCapacity??r.intro.capacity;return op({...r,intro:{...r.intro,speedCapacity:a,capacity:i,...t<8e3&&i>=8e3?{bitsRemainder:0,byteCreditRemainder:0}:{},capacityUpgradeQueued:!1,capacityUpgradeProgress:0}})},hf=e=>{let t=e.intro??{};return t.capacityUpgradeQueued||t.speedUpgradeQueued||!t.byteCreated?!1:!pf(e)},gf=e=>Bd(Gu(e)*2),_f=e=>Gu(e)*4,vf=e=>{let t=e.intro??{};return t.capacityUpgradeQueued||t.speedUpgradeQueued||!t.byteCreated||Bu(t)?!1:Bd(_f(t))<=t.capacity},yf=e=>{let t=e.intro??{};return(td(t)||Dc(e))&&!t.capacityUpgradeQueued&&!Bu(t)&&Bd(_f(t))<=t.capacity},bf=e=>vf(e)?Tf({...e,intro:{...e.intro,speedUpgradeQueued:!0,speedUpgradeProgress:0}}):e,xf=e=>{if(!e.intro?.speedUpgradeQueued||!Bu(e.intro))return e;let t=Math.max(0,Number(e.intro.speedUpgradeProgress)||0);return{...e,intro:{...e.intro,bits:Math.min(e.intro.capacity,e.intro.bits+t),speedUpgradeQueued:!1,speedUpgradeProgress:0}}},Sf=(e,t,n,r)=>{let i=Math.min(t.cost,t.progress+n),a={...e.intro,bits:e.intro.bits-r},o=t.cost-i<=oo;if(t.kind===`speed`)return o?{...e,intro:{...a,speedCapacity:_f(a),speedUpgradeQueued:!1,speedUpgradeProgress:0}}:{...e,intro:{...a,speedUpgradeProgress:i}};let s={...e,intro:{...a,capacityUpgradeProgress:i}};return o?mf(s):s},Cf=(e,t,n)=>{let{intro:r}=e;if(!r.diskBuildQueued||r.diskBuildQueuedByReplay||Td(e)!==1||!Fp(e))return 0;let i=Math.max(0,Kd(e,1)-Jd(e,1)),a=nf(e,1)*ef(e,1);return Math.min(i,Math.min(a,t.rate/2)*n)},wf=(e,t,n)=>{let r=e.intro.bits-Cf(e,t,n),i=Math.max(0,Math.min(r,t.rate*n,t.cost-t.progress));return Sf(e,t,i,i)},Tf=e=>{if(!td(e.intro))return e;let t=cd(e.intro),n=Math.max(0,Math.min(e.intro.bits,t.cost-t.progress));return n>0?Sf(e,t,n,n):e},Ef=e=>t=>t.intro?.speedUpgradeQueued?Bu(t.intro)?xf(t):wf(t,cd(t.intro),e):t,Df=e=>Of(e),Of=e=>hf(e)?Tf({...e,intro:{...e.intro,capacityUpgradeQueued:!0,capacityUpgradeProgress:0}}):e,kf=e=>t=>t.intro?.capacityUpgradeQueued?pf(t)?Af(t):wf(t,cd(t.intro),e):t,Af=e=>e.intro?.capacityUpgradeQueued??!1?{...e,intro:{...e.intro,bits:Math.min(e.intro.capacity,e.intro.bits+(e.intro.capacityUpgradeProgress??0)),capacityUpgradeQueued:!1,capacityUpgradeProgress:0}}:e,jf=[`computeCoresMergeRemainingSeconds`,`computeNodesMergeRemainingSeconds`,`computeClustersMergeRemainingSeconds`,`computeNetworksMergeRemainingSeconds`,`computeGridsMergeRemainingSeconds`,`computeFabricsMergeRemainingSeconds`,`computeCloudsMergeRemainingSeconds`,`computeDatacentersMergeRemainingSeconds`,`computeSupercomputersMergeRemainingSeconds`],Mf=e=>{let t=e.intro??{},n=!1,r={...t};for(let e of $r)(r[e]??0)!==0&&(r[e]=0,n=!0);for(let e of jf)(r[e]??0)!==0&&(r[e]=0,n=!0);Object.keys(r.computeChargeSeconds??{}).length>0&&(r.computeChargeSeconds={},n=!0);let i=(r.computeBoostType??null)!==null||(r.computeBoostStacks??0)!==0||(r.computeBoostRemainingSeconds??0)!==0||r.computeBoostTierIndex!=null;return(Object.keys(r.computeBoosts??{}).length>0||i)&&(r.computeBoosts={},delete r.computeBoostType,delete r.computeBoostTierIndex,delete r.computeBoostStacks,delete r.computeBoostRemainingSeconds,n=!0),n?{...e,intro:r}:e},Nf=e=>(e.intro?.capacity??0)>=Gr,Pf=e=>Nf(e)&&(!nr.enabled||el(e,`kibiNotKilo`)||qc(e,Lr.kibiNotKilo.condition)),Ff=[`B`,...J.map(e=>e.symbol)],If=1e3,Lf=[`b`,...Ff.slice(1).map(e=>e.replace(/B$/,`b`))],Rf=e=>{let t=1,n=0;for(;e/t>=If&&n<Lf.length-1;)t*=If,n+=1;return{symbol:Lf[n],divisor:t}},zf=e=>{let t=8,n=0;for(;e/t>=If&&n<Ff.length-1;)t*=If,n+=1;return{symbol:Ff[n],divisor:t}},Bf=[`B`,...J.map(e=>e.symbol)],Vf=(e,t)=>{if(!t)return null;let n=8,r=0;for(;e/n>=1e3&&r<Bf.length-1;)n*=zr,r+=1;return{symbol:Bf[r],divisor:n}},Hf=(e,t)=>Math.floor(e*10**t*(1+1e-12))/10**t,Uf=e=>{let t=Math.floor(e);return`${Z(t)} bit${t===1?``:`s`}`},Wf=3,Gf=5,Kf=e=>e>=4?Gf:4,qf=e=>{let t=e>=1?Math.floor(Math.log10(e))+1:1;return Math.min(Wf,Math.max(0,Kf(t)-t))},Jf=(e,t)=>{if(t){let n=e/t.divisor,r=Hf(n,qf(n));return r>0&&r<1?Uf(e):`${Z(r)} ${t.symbol}`}return Uf(e)},Yf=Array.from({length:4},(e,t)=>new Intl.NumberFormat(`en-US`,{minimumFractionDigits:t,maximumFractionDigits:t})),Xf=(e,t)=>{if(!t)return Uf(e);let n=e/t.divisor,r=qf(n),i=Hf(n,r);return i>0&&i<1?Uf(e):i===0?`${Z(i)} ${t.symbol}`:`${Yf[r].format(i)} ${t.symbol}`},Zf=e=>{if(!(e>0))return`0`;let t=Math.min(1,10**(Math.floor(Math.log10(e))-2));return Number((Math.floor(e/t+1e-9)*t).toPrecision(12)).toLocaleString(`en-US`,{maximumFractionDigits:2})},Qf=e=>e.replace(/^[\d,]*\.?\d+/,e=>Zf(Number(e.replace(/,/g,``)))),$f=e=>Jf(e,Vf(e,!0)),ep=[`B`,...J.map(e=>e.symbol.replace(/B$/,`iB`))],tp=e=>{let t=8,n=0;for(;e/t>=1024&&n<ep.length-1;)t*=Rr,n+=1;return{symbol:ep[n],divisor:t}},np=e=>Jf(e,tp(e)),rp=e=>Jf(e,zf(e)),ip=e=>Ro(J[0],e.purchaseLevels?.[J[0].id]??1)*8,ap=e=>{let t=ip(e);return e.intro.bits<t?e:Iu(J[0].id,1)({...e,intro:{...e.intro,bits:e.intro.bits-t}})},op=e=>{if(!Nf(e)||!nr.enabled||el(e,`kibiNotKilo`))return e;let t=e.achievements??{counters:{pings:0}};return{...e,achievements:{...t,earned:{...t.earned,[vr]:!0}}}},sp=e=>{if(e.intro?.mainGameUnlocked||!Pf(e))return e;let{disksBuiltTotal:t,disks:n}=e.intro;return[t,n].some(e=>Object.values(e??{}).some(e=>e>0))?{...e,intro:{...e.intro,mainGameUnlocked:!0}}:e},cp=e=>t=>{let n=t.intro;if(!n.byteCreated||e<=0)return t;let{bits:r,capacity:i}=n,a=i>=8e3?8:1,o=a===1?`bitsRemainder`:`byteCreditRemainder`,s=n[o]??0;if(r>=i)return s===0?t:{...t,intro:{...n,[o]:0}};let c=$u(n);if(!(c>0))return t;let l=Dd(n),u=Math.min(i,r+s),d=i-u,f=io(u,i,c,e,l);if(f>=d&&(s+d)%a>1e-9){let t=d>0?ro(u,i,i,c,l):0;f+=Math.max(0,e-t)*c/l}let p=s+f,m=Math.floor((p+oo)/a)*a,h=Math.min(i,r+m),g=h<i?Math.max(0,p-m):0;return h===r&&g===s?t:{...t,intro:{...n,bits:h,[o]:g}}},lp=e=>{let t=J[0].id,n=e.purchaseLevelProgress?.[t]??0,r=zo(Io(e),n,2**53-1),i=ip(e),a=i>0?Math.floor(e.intro.bits/i):r,o=Math.min(r,a);if(o>0){let n=o*i;return Iu(t,o)({...e,intro:{...e.intro,bits:e.intro.bits-n}})}return e},up=e=>Kr*10**(Math.max(1,Number.isFinite(e)?Math.floor(e):1)-1),dp=e=>Cd(e)*ei.length,fp=e=>Math.min(dp(e),Lu(e.intro)),pp=e=>up(Lu(e.intro)),mp=e=>{let t=vp(e);return t<pp(e)&&!xd(e,md(t))},hp=e=>e.intro?.diskBuild||!_p(e)?!1:Lu(e.intro)<dp(e),gp=e=>{if(!hp(e))return e;let t=Lu(e.intro)+1,n=H1(e);return{...n,intro:{...n.intro,unlockedDiskSteps:t}}},_p=e=>((e.intro?.disksBuiltTotal??{})[up(fp(e))]??0)>=9,vp=e=>{let t=e.intro?.disksBuiltTotal??{},n=fp(e),r=1,i=up(r);for(;r<n&&(t[i]??0)>=9;)r+=1,i=up(r);return i},yp=(e,t)=>Math.min(10,(e.intro?.disksBuiltTotal?.[t]??0)+1),bp=(e,t)=>t*yp(e,t),xp=(e,t)=>e.intro?.diskProvisionPasses?.[t]??0,Sp=rp,Cp=e=>({symbol:Ff[e]??Ff[Ff.length-1],divisor:8*If**e}),wp=(e,t)=>Jf(e,Cp(t)),Tp=Symbol(`foundry buffer observation`),Ep=e=>{if(!(Tp in e))return e;let{[Tp]:t,...n}=e;return n},Dp=(e,t)=>t?{bits:Jd(e,t),capacity:Kd(e,t)}:{bits:e.intro.bits,capacity:e.intro.capacity},Op=(e,t,n,r,i)=>{let a={},o=Pf(i)?Td(i):0;for(let s=0;s<=o;s+=1){let o=Dp(e,s),c=Dp(i,s),{bits:l,capacity:u}=c,d=u-l;if(o.capacity!==u||!(d>0))continue;let f=s?Dp(r,s).bits-Dp(n,s).bits:t.intro.bits-o.bits,p=o.bits-l+f;if(!(f>0&&p>0)||!(Math.abs(l-o.bits)<=Math.max(1,u*2**-52))&&d>Math.min(f,p))continue;let m=s?Cp(s):Vf(u,i.intro.byteCreated);d<=(m?m.divisor/10**qf(u/m.divisor*(1-2**-52)):1)&&(a[s]=c)}return Object.keys(a).length===0?Ep(i):{...i,[Tp]:a}},kp=(e,t=0)=>{let n=e[Tp]?.[t];if(!n)return!1;let{bits:r,capacity:i}=Dp(e,t);return r===n.bits&&i===n.capacity},Ap=(e,t)=>{let n=Cp(t);return e>0&&e<n.divisor?zf(e):n},jp=(e,t)=>Jf(e,Ap(e,t)),Mp=(e,t)=>Xf(e,Ap(e,t)),Np=e=>Jf(e,Rf(e)),Pp=e=>{let t=e.intro?.disksBuiltTotal??{},n=e.intro?.disks??{},r=vp(e),i=[];for(let t=1;t<=Td(e);t+=1)i.push(Ih(t));return[...new Set([...Object.keys(t).map(Number),...Object.keys(n).map(Number),r,...i])].filter(e=>(t[e]??0)>0||(n[e]??0)>0||e===r||i.includes(e)).sort((e,t)=>e-t)},Fp=e=>df(e)&&!lf(e),Ip=e=>{let t=e.intro??{};return!Pf(e)||t.mainGameUnlocked||t.diskBuild?!1:![t.disksBuiltTotal,t.disks,t.poolExponentBonuses].some(e=>Object.values(e??{}).some(e=>e>0))},Lp=e=>{if(!Ip(e))return e;let t=vp(e);return sp({...e,intro:{...e.intro,disksBuiltTotal:{...e.intro.disksBuiltTotal,[t]:1},diskProvisionPasses:{},diskBuildQueued:!1,diskBuildQueuedByReplay:!1}})},Rp=e=>!Fp(e)||e.intro.diskBuildQueued?e:{...e,intro:{...e.intro,diskBuildQueued:!0,diskBuildQueuedByReplay:!1}},zp=e=>!Pf(e)||e.intro?.diskBuildQueued||mp(e)||e.intro.diskBuild||_p(e)?e:{...e,intro:{...e.intro,diskBuildQueued:!0,diskBuildQueuedByReplay:!1}},Bp=e=>e.intro?.diskBuildQueued??!1?{...e,intro:{...e.intro,diskBuildQueued:!1,diskBuildQueuedByReplay:!1}}:e,Vp=(e=0)=>t=>{if(!(t.intro?.diskBuildQueued??!1)||!Fp(t))return t;let n=vp(t),r=md(n),i=xp(t,n),a=yp(t,n),o=!!t.intro?.diskBuildQueuedByReplay,s=o?n1(t,n):1/0;if(s<=0)return{...t,intro:{...t.intro,diskBuildQueued:!1,diskBuildQueuedByReplay:!1}};let c=i>=a,l=Jd(t,r),u=Math.max(0,l-uf(t,r)),d=Ud(t,r)*$d(t,r),f=Math.max(0,Math.min(a-i,s)),p=c?0:Math.min(Math.max(0,e)*d,u,f*n);if(!c&&!(p>0))return t;let m=i+p/n,h={...t.intro.poolBuffers,[r]:l-p};if(c||m>=a-1e-9){let{[n]:e,...r}=t.intro.diskProvisionPasses??{};return{...t,intro:{...t.intro,poolBuffers:c?t.intro.poolBuffers:h,diskProvisionPasses:r,disksBuiltTotal:{...t.intro.disksBuiltTotal,[n]:(t.intro.disksBuiltTotal?.[n]??0)+1},diskBuildQueued:!1,diskBuildQueuedByReplay:!1}}}let g=o&&Number.isFinite(s)&&m-i>=s-1e-9;return{...t,intro:{...t.intro,poolBuffers:h,diskProvisionPasses:{...t.intro.diskProvisionPasses,[n]:m},...g?{diskBuildQueued:!1,diskBuildQueuedByReplay:!1}:null}}},Hp=200,Up=(e=0)=>t=>{if(!t.intro?.byteCreated)return t;if(!mp(t))return t.intro.lowerRebuild?{...t,intro:{...t.intro,lowerRebuild:null}}:t;let n=t.intro,r=Math.max(0,e),i=!1;for(let e=0;e<Hp;e+=1){let e={...t,intro:n};if(!mp(e))break;let a=vp(e),o=md(a);if(xd(e,o)||bd(e,o)||Kd(e,o)<a||n.diskBuild)break;let s=n.disksBuiltTotal?.[a]??0,c=n.disks?.[a]??0;if(s>=9&&c>=s)break;let l=Ud(e,o)*$d(e,o);if(!(l>0)||!Number.isFinite(l))break;let u=n.lowerRebuild?.size===a?n.lowerRebuild.progress:0,d=n.poolBuffers?.[o]??0,f=Math.max(0,d-uf(e,o)),p=Math.min(r*l,f,Math.max(0,1-u)*a);if(!(p>0))break;let m=u+p/a,h={...n.poolBuffers,[o]:d-p};if(r=Math.max(0,r-p/l),m<1-1e-9){n={...n,poolBuffers:h,lowerRebuild:{size:a,progress:m}},i=!0;break}n={...n,poolBuffers:h,disks:{...n.disks,[a]:c+1},disksBuiltTotal:{...n.disksBuiltTotal,[a]:Math.max(s,c+1)},lowerRebuild:null},i=!0}return i?{...t,intro:n}:t},Wp=e=>t=>{let n=t.intro.diskBuild;if(!n)return t;let r=n.remainingSeconds-e;return r>1e-9?{...t,intro:{...t.intro,diskBuild:{...n,remainingSeconds:r}}}:{...t,intro:{...t.intro,diskBuild:null,disksBuiltTotal:{...t.intro.disksBuiltTotal,[n.size]:(t.intro.disksBuiltTotal?.[n.size]??0)+1}}}},Gp=e=>{let t=Dm(e);return t?up(t+1):e*10},Kp=e=>{let t=md(e);return!!t&&md(Gp(e))===t},qp=(e,t)=>e.intro?.diskWriteCache?.[t]??null,Jp=e=>e?Number.isFinite(e.collectedBits)?Math.max(0,e.collectedBits):Math.max(0,e.segmentsCollected??0)*(e.sourceSize??0):0,Yp=e=>e?Array.isArray(e.transfers)?e.transfers:e.transferSize?[{size:e.transferSize,remainingSeconds:e.segmentRemainingSeconds??0,totalSeconds:e.segmentTotalSeconds??0}]:[]:[],Xp=e=>e.totalSeconds>0?e.size*(1-e.remainingSeconds/e.totalSeconds):0,Zp=e=>{if(!e||e.segmentsCollected>=10)return 0;let t=e.sourceSize??0;if(!(t>0))return 0;let n=Math.max(0,Jp(e)-(e.segmentsCollected??0)*t),r=Yp(e).reduce((e,t)=>e+Xp(t),0);return Math.min(1,Math.max(0,(n+r)/t))},Qp=e=>!e||e.segmentsCollected<10||e.flushTotalSeconds<=0?0:1-e.flushRemainingSeconds/e.flushTotalSeconds,$p=(e,t)=>{let n=qp(e,t);if(!n||n.segmentsCollected>=10)return!1;let r=Yp(n);return r.length>0&&r.every(t=>bm(e,t.size))},em=e=>{let t=Dm(e);if(!t||t<=1)return null;let n=up(t-1),r=md(e);return r&&md(n)===r?n:null},tm=(e,t)=>!em(t)||e.intro.diskBuild?.size===t||e.intro.diskWriteCache?.[t]?!1:(e.intro.disksBuiltTotal?.[t]??0)>(e.intro.disks?.[t]??0),nm=(e,t,n=!1)=>({sourceSize:em(t),segmentsCollected:0,collectedBits:0,transfers:[],flushRemainingSeconds:0,flushTotalSeconds:0,expedite:n}),rm=(e,t)=>{if(!em(t)||e.intro?.diskBuild?.size===t||(e.intro?.disksBuiltTotal?.[t]??0)<=(e.intro?.disks?.[t]??0))return!1;let n=qp(e,t);return!n||!n.expedite&&n.segmentsCollected<10},im=(e,t)=>!!qp(e,t)?.expedite,am=e=>t=>{if(!rm(t,e))return t;let n=qp(t,e);return{...t,intro:{...t.intro,diskWriteCache:{...t.intro.diskWriteCache??{},[e]:n?{...n,expedite:!0}:nm(t,e,!0)}}}},om=(e,t)=>{let n=e[t]??0;if(n<=1){let{[t]:n,...r}=e;return r}return{...e,[t]:n-1}},sm=(e,t)=>{let n=Ud(e,md(t))*5;return t/Math.max(n,Number.MIN_VALUE)},cm=(e,t,n,r)=>{let i=md(t),a={};for(let[n,r]of Object.entries(e.intro.diskWriteCache??{}))if(Number(n)!==t)for(let e of Yp(r))a[e.size]=(a[e.size]??0)+1;for(let e of r)a[e.size]=(a[e.size]??0)+1;let o=[],s=n,c=gd(i).filter(e=>e<t).sort((e,t)=>t-e);for(let t of c){if(e.intro.diskBuild?.size===t||bm(e,t))continue;let n=(e.intro.disks?.[t]??0)-(a[t]??0);for(;n>0&&t<=s*(1+1e-9);)o.push(t),s-=t,--n}return o},lm=1-1e-9,um=(e,t)=>e.length===t.length&&e.every((e,n)=>e.size===t[n].size&&e.remainingSeconds===t[n].remainingSeconds),dm=e=>t=>{let n=t.intro,r=n.disks??{},i=n.poolFlushRecovery,a={...n.diskWriteCache??{}},o=!1,s=null;for(let e of Object.keys(a).map(Number)){let i=a[e];if(!i)continue;let c=md(i.sourceSize);if(c===md(e)||(i.segmentsCollected??0)>=10)continue;let l=Math.max(0,i.segmentsCollected??0),u=r[i.sourceSize]??0,d=Math.max(0,(n.disksBuiltTotal?.[i.sourceSize]??0)-u),f=Math.min(d,l);f>0&&(r={...r,[i.sourceSize]:u+f});let p=(l-f)*i.sourceSize;p>0&&c&&(s??={...n.poolBuffers??{}},s[c]=Math.min((s[c]??0)+p,qd(t,c)));let{[e]:m,...h}=a;a=h,o=!0}let c={...t,intro:{...n}};Object.defineProperties(c.intro,{disks:{get:()=>r,enumerable:!0},diskWriteCache:{get:()=>a,enumerable:!0},poolBuffers:{get:()=>s??n.poolBuffers,enumerable:!0}});let l=Object.keys(n.disksBuiltTotal??{}).map(Number).sort((e,t)=>e-t);for(let e of l){let t=c;tm(t,e)&&(a[e]=nm(t,e),o=!0)}let u=Object.keys(a).map(Number).sort((e,t)=>+!!a[t]?.expedite-!!a[e]?.expedite||e-t);for(let l of u){let u=a[l];if(!u)continue;let d=md(l),f=$d(t,d),p=(n.disksBuiltTotal?.[l]??0)>(r[l]??0);if((u.segmentsCollected??0)>=10){if(!p)continue;let t=u.flushRemainingSeconds-e*f;if(t>1e-9){t!==u.flushRemainingSeconds&&(a[l]={...u,flushRemainingSeconds:t},o=!0);continue}r={...r,[l]:(r[l]??0)+1},i=vd(i,l,r[l]);let{[l]:n,...s}=a;a=s,o=!0;continue}if(!p)continue;let m=u.sourceSize??em(l);if(!(m>0))continue;let h=Yp(u),g=Jp(u),_=[];for(let t of h){if(bm(c,t.size)){_.push(t);continue}let n=t.remainingSeconds-e*f;n>1e-9?_.push({...t,remainingSeconds:n}):(r[t.size]??0)>0&&(r=om(r,t.size),g+=t.size)}if(d){let e=(s??n.poolBuffers??{})[d]??0,t=Math.max(0,e-uf(c,d)),r=Math.max(0,l-g);_.length>0&&t>=r&&(_=[]);let i=_.reduce((e,t)=>e+t.size,0),a=Math.min(t,Math.max(0,r-i));a>0&&(s??={...n.poolBuffers??{}},s[d]=e-a,g+=a)}if(u.expedite&&g<l*lm){let e=_.reduce((e,t)=>e+t.size,0);for(let n of cm(c,l,l-g-e,_)){let e=sm(t,n);_.push({size:n,remainingSeconds:e,totalSeconds:e})}}let{transferSize:v,segmentRemainingSeconds:y,segmentTotalSeconds:b,...x}=u,S={...x,sourceSize:m,transfers:_};if(g>=l*lm){r={...r,[l]:(r[l]??0)+1},i=vd(i,l,r[l]);let{[l]:e,...t}=a;a=t,o=!0}else S.collectedBits=g,S.segmentsCollected=Math.min(9,Math.floor(g/m+1e-9)),S.collectedBits===u.collectedBits&&S.segmentsCollected===u.segmentsCollected&&Array.isArray(u.transfers)&&um(S.transfers,u.transfers)&&S.flushRemainingSeconds===u.flushRemainingSeconds&&S.sourceSize===u.sourceSize||(a[l]=S,o=!0)}return o?{...t,intro:{...n,disks:r,diskWriteCache:a,poolFlushRecovery:i,...s?{poolBuffers:s}:null}}:t},fm=(e,t)=>e.intro?.diskReadCacheFlush?.[t]??null,pm=(e,t)=>{let n=t/8,r=Ud(e,md(t))*2;return n/Math.max(r,Number.MIN_VALUE)},mm=e=>!e||e.totalSeconds<=0?0:1-e.remainingSeconds/e.totalSeconds,hm=(e,t)=>fm(e,t)?bm(e,t):!1,gm=e=>km(e)===ei[0],_m=(e=0)=>t=>{let n=t.intro?.disksBuiltTotal??{},r=t.intro.diskBuild?.size,i={...t.intro.poolBuffers??{}},a=e=>i[e]??0,o={...t.intro.disks??{}},s={...t.intro.diskCache??{}},c={...t.intro.diskReadCacheFlush??{}},l=t.intro.poolFlushRecovery,u=!1,d=Td(t),f=e=>{if(!gm(e))return!1;let t=md(e);return!!t&&t<=d};for(let e in s){let n=Number(e);if(f(n))continue;let r=md(n);r&&(i[r]=Math.min(a(r)+s[n],qd(t,r))),delete s[n],u=!0}for(let e in c){let t=Number(e);f(t)||(delete c[t],u=!0)}let p=[];for(let e=1;e<=d;e+=1)p.push(Ih(e));let m=p.filter(e=>e!==r).sort((e,t)=>e-t);for(let e in c){let t=Number(e);(t===r||(n[t]??0)<=(o[t]??0))&&(delete c[t],u=!0)}for(let n of m){if(c[n])continue;let r=md(n),o=s[n]??0,l=a(r);if(o<n&&l>0&&e>0){let a=e*Ud(t,r)*5*$d(t,r),c=Math.min(n-o,l,a);if(c>0){i[r]=l-c;let e=o+c;s[n]=n-e<=n*1e-9?n:e,u=!0}}}for(let e of m){if(c[e]||qp(t,e))continue;let r=(n[e]??0)>(o[e]??0),i=s[e]??0;if(!r||i<e||bm(t,e))continue;let a=pm(t,e);c[e]={remainingSeconds:a,totalSeconds:a},u=!0}let h=[];for(let e in c)h.push(Number(e));h.sort((e,t)=>e-t);let g={...t,intro:{...t.intro}};Object.defineProperties(g.intro,{poolBuffers:{get:()=>i,enumerable:!0},disks:{get:()=>o,enumerable:!0},diskCache:{get:()=>s,enumerable:!0},diskReadCacheFlush:{get:()=>c,enumerable:!0}});for(let r of h){let i=c[r];if(!i||bm(g,r))continue;let a=i.remainingSeconds-e*$d(t,md(r));if(a>1e-9){a!==i.remainingSeconds&&(c[r]={...i,remainingSeconds:a},u=!0);continue}let d=(n[r]??0)>(o[r]??0),f=s[r]??0;d&&f>=r&&(s[r]=f-r,o[r]=(o[r]??0)+1,l=vd(l,r,o[r])),delete c[r],u=!0}return u?{...t,intro:{...t.intro,poolBuffers:i,disks:o,diskCache:s,diskReadCacheFlush:c,poolFlushRecovery:l}}:t},vm=e=>{let t=km(e);return t?ei.indexOf(t)+1:null},ym=(e,t)=>{let n=Om(t),r=vm(t);if(!n||!r)return;let i=J[n-1];if(i)return(e.purchaseLevels?.[i.id]??1)===r?i:void 0},bm=(e,t)=>ym(e,t)!==void 0,xm=(e,t)=>{let n=Om(t),r=vm(t);if(!n||!r)return!1;let i=J[n-1];return i?(e.purchaseLevels?.[i.id]??1)>r:!1},Sm=(e,t)=>ym(e,t)?.name??null,Cm=e=>t=>{if(!cf(t,e))return t;let n=ym(t,e),r=t.intro.disks[e],{[e]:i,...a}=t.intro.disks,o=r>1?{...t.intro.disks,[e]:r-1}:a;return Iu(n.id,Io(t))({...t,intro:{...t.intro,disks:o}})},wm=e=>{let t=Object.keys(e.intro.disks??{}).map(Number).filter(t=>cf(e,t)).sort((e,t)=>e-t)[0];return t===void 0?e:Cm(t)(e)},Tm=(e,t)=>{if(e<1||e>10)return null;let n=ei[t-1];return n===void 0?null:up(Fh(e,n))},Em=e=>{let t=e,n=!1;for(let e of J){if(Nn[e.id]>=Oo(t))continue;let r=t.purchaseLevels?.[e.id]??1;if(r!==1)continue;let i=Tm(Nn[e.id]+1,1);if(i===null||cf(t,i)||t.intro.diskBuild?.size===i)continue;let a=t.intro.diskCache?.[i]??0,o=Ro(e,r);if(!(o>0)||a<o)continue;let s=t.purchaseLevelProgress?.[e.id]??0,c=Io(t)-s,l=Math.min(c,Math.floor(a/o));if(l<=0)continue;let u=l*o,{[i]:d,...f}=t.intro.diskReadCacheFlush??{};t=Iu(e.id,l)({...t,intro:{...t.intro,diskCache:{...t.intro.diskCache,[i]:a-u},diskReadCacheFlush:f}}),n=!0}return n?t:e},Dm=e=>{if(!(e>0)||!Number.isFinite(e))return null;let t=e/Kr;if(t<1)return null;let n=Math.round(Math.log10(t))+1;return n<1||up(n)!==e?null:n},Om=e=>{let t=Dm(e);return!t||t>oi?null:Math.floor((t-1)/ei.length)+1},km=e=>{let t=Dm(e);return!t||t>oi?null:ei[(t-1)%ei.length]},Am=e=>ai[e-1]??null,jm=(e,t)=>t<1||t>10?null:e.intro?.dataLakes?.[t]??xs(),Mm=(e,t)=>jm(e,t)?.capacityLevel??0,Nm=(e,t)=>Mm(e,t)>=3,Pm=(e,t)=>si[Math.min(Mm(e,t),3)]+Math.max(0,jm(e,t)?.resetCount??0)*ni,Fm=(e,t)=>{let n={};ei.forEach((t,r)=>{n[t]=r<e?ti[r]:0});let r=e>=3?Math.max(0,Math.trunc(Number(t))||0):0;return ri.forEach((e,t)=>{let i=Math.floor(r/(e/ni));n[e]=t===ri.length-1?i:Math.min(9,i)}),n},Im=(e,t)=>Math.min(t-1,ii.reduce((t,n)=>t+n*(e[n]??0),0)),Lm=e=>{let t=Math.max(0,Math.trunc(e)||0);return Object.fromEntries(ii.map((e,n)=>{let r=Math.floor(t/e);return[e,n===ii.length-1?r:r%10]}))},Rm=(e,t)=>Fm(Mm(e,t),jm(e,t)?.resetCount??0),zm=(e,t)=>Im(Rm(e,t),Pm(e,t)),Bm=(e,t)=>Math.min(Pm(e,t),zm(e,t)+1),Vm=(e,t)=>Lm(jm(e,t)?.depositedUnits??0),Hm=(e,t)=>jm(e,t)?.fillBits??0,Um=(e,t)=>{let n=Ih(t);return n>0&&Hm(e,t)>=n},Wm=(e,t)=>{let n=Ih(t);return n>0?Math.min(1,Math.max(0,Hm(e,t)/n)):0},Gm=(e,t)=>jm(e,t)?.lakeTransfer??null,Km=(e,t)=>{let n=Gm(e,t);if(!n)return 0;let r=n.target*Ih(t);return r>0?Math.min(1,Math.max(0,n.movedBits/r)):0},qm=(e,t)=>(jm(e,t)?.depositedUnits??0)+ +!!Um(e,t),Jm=(e,t)=>{let n=jm(e,t),r=Ih(t);return!n||!(r>0)?0:(n.depositedUnits??0)+(n.fillBits??0)/r+(n.lakeTransfer?.target??0)},Ym=(e,t)=>{let n=ch(t)(e);if(!(n>0)||!Number.isFinite(n))return 100;let r=Jm(e,t);return r>=n*(1-1e-9)&&yh(e,t,n)!==null?100:Math.max(0,Math.min(99,Math.floor(r/n*100)))},Xm=(e,t)=>ch(t)(e)<=Bm(e,t),Zm=(e,t)=>!Um(e,t),Qm=(e,t)=>{let n=jm(e,t);if(!n||n.lakeTransfer||!Um(e,t))return null;let r=Rm(e,t),i=n.depositedUnits??0;if(i+1>=Pm(e,t))return null;let a=Lm(i);for(let e=ii.length-1;e>=0;--e){let t=ii[e];if(!((r[t]??0)<=(a[t]??0))&&i%t===t-1)return t}return null},$m=(e,t,n)=>Ud(e,t)*$d(e,t)*(n===1?2:5),eh=(e,t)=>{let n=Hm(e,t);return n>0&&n<Ih(t)},th=(e,t)=>{let n=Kd(e,t);return n>0&&Jd(e,t)>=n},nh=(e,t)=>!!jm(e,t)?.acquiring,rh=(e,t)=>eh(e,t)?!0:nh(e,t)?Vh(e,t)&&!Hh(e,t,!0)&&Jd(e,t)>uf(e,t):th(e,t),ih=e=>Sr.slice(0,Hc(e.intro)).reduce((e,t)=>e+(t.lakeSpeed??0),0),ah=(e,t)=>Math.round((.1+.1*Math.max(0,jm(e,t)?.resetCount??0)+ih(e))*1e6)/1e6,oh=(e,t)=>(e.intro?.disksBuiltTotal?.[Ih(t)]??0)>0,sh=(e,t)=>(jm(e,t)?.boostersUnlocked??!1)||oh(e,t),ch=e=>t=>{let n=jm(t,e);return n?(n.purchased??0)+1:0},lh=(e,t)=>{let n=Jr[t-1];return!!n&&(e.intro?.[n.autoFlagField]??!1)},uh=(e,t)=>lh(e,t)?18:10,dh=(e,t)=>uh(e,$r.indexOf(t)+1),fh=(e,t)=>{let n=$r[t-1];return n?Math.max(0,uh(e,t)-(e.intro?.[n]??0)):0},ph=(e,t)=>{if(!lh(e,t))return 0;let n=Jr[t-1];if((e.intro?.[n.timerField]??0)>0)return 8;let r=$r[t-1],i=e.intro?.[r]??0;return Math.min(8,Math.max(0,i-10)+gh(e,t-1))},mh=(e,t)=>{let n=e.intro?.computeChargeSeconds?.[t];return Number.isFinite(n)&&n>=0?n:null},hh=(e,t)=>mh(e,t)!==null,gh=(e,t)=>{let n=mh(e,t);return n===null?0:Math.floor(+n+oo)},_h=()=>e=>e,vh=e=>t=>{let n=t.intro?.computeChargeSeconds,r=n?Object.keys(n):[];if(r.length===0)return t;let i={...n},a={...t.intro};for(let n of r){let r=Number(n),o=Jr[r],s=mh(t,r),c=o?a[o.inputField]??0:0;if(!o||s===null||c<8||(a[o.outputField]??0)>=dh({...t,intro:a},o.outputField)){delete i[n];continue}let l=s+e;if(Math.max(0,c-10)+Math.floor(+l+1e-9)<8){i[n]=l;continue}delete i[n];let u=a[o.outputField]??0,d=dh({...t,intro:a},o.outputField);u>=d||(a={...a,[o.inputField]:c-8,[o.outputField]:Math.max(u,Math.min(u+1,d))})}return{...t,intro:{...a,computeChargeSeconds:i}}},yh=(e,t,n)=>{let r=jm(e,t);if(!r||!(n>0))return null;let i=Vm(e,t),a=ii.map(e=>i[e]??0);Um(e,t)&&(a[0]+=1);let o=(e,t)=>{if(t===0)return!0;if(e===a.length-1)return t<=a[e];for(let n=t%10;n<=Math.min(a[e],t);n+=10)if(o(e+1,(t-n)/10))return!0;return!1};if((Rm(e,t)[1e3]??0)>0){let i=(r.depositedUnits??0)%ni,a=i+ +!!Um(e,t),s=n%ni,c=Math.min(a,n);for(let e=c-(c-s+ni)%ni;e>=s;e-=ni){let t=(n-e)/ni;if(o(ei.length,t)){let t=Math.max(0,e-i);return{depositedUnits:n-t,bufferUnits:t}}}return null}for(let e=n%10;e<=Math.min(a[0],n);e+=10)if(o(1,(n-e)/10)){let t=Math.max(0,e-(i[1]??0));return{depositedUnits:n-t,bufferUnits:t}}return null},bh=(e,t)=>sh(e,t)&&fh(e,t)>0&&yh(e,t,ch(t)(e))!==null,xh=(e,t)=>fh(e,t)<=0,Sh=(e,t=1)=>n=>{let r=jm(n,e);if(!r||!sh(n,e))return n;let i=$r[e-1];if(!i)return n;let a=fh(n,e);if(a<=0)return n;let o=r,s=0,c=n,l=Math.min(t,a);for(;s<l;){let t=(o.purchased??0)+1,n=yh(c,e,t);if(n===null)break;o={...o,depositedUnits:(o.depositedUnits??0)-n.depositedUnits,fillBits:n.bufferUnits>0?0:o.fillBits??0,acquiring:!1,purchased:(o.purchased??0)+1},c={...c,intro:{...c.intro,dataLakes:{...c.intro.dataLakes,[e]:o}}},s+=1}if(s<=0)return n;let u=Ph(n.intro,e,i,s),d=o;return{...n,intro:{...n.intro,...u,dataLakes:{...n.intro.dataLakes,[e]:d}}}},Ch=(e,t)=>{let n=ch(t)(e);if(yh(e,t,n)!==null)return 0;let r=Ih(t);return Math.max(r,(n-Jm(e,t))*r)},wh=(e,t)=>{if(hd(e,t)||!oh(e,t))return!1;let n=Ih(t);return Ch(e,t)<=n*1e-9||ch(t)(e)>Bm(e,t)||!Zm(e,t)?!1:Jd(e,t)>0&&rh(e,t)},Th=e=>t=>{if(!wh(t,e))return t;let n=Ch(t,e),r=Jd(t,e),i=Ih(e)-Hm(t,e),a=nh(t,e)&&!eh(t,e)?Math.max(0,r-uf(t,e)):r,o=Math.min(n,a,i);if(!(o>0))return t;let{unconsumedBits:s,...c}=Lh(t,t.intro.dataLakes,e,o),l=o-s;return{...t,intro:{...t.intro,poolBuffers:{...t.intro.poolBuffers,[e]:r-l},dataLakes:{...t.intro.dataLakes,[e]:c}}}},Eh=(e,t)=>n=>{let r=jm(n,e);return r?{...n,intro:{...n.intro,dataLakes:{...n.intro.dataLakes,[e]:{...r,autoConvertActive:t}}}}:n},Dh=(e,t)=>jm(e,t)?.autoConvertActive??!1,Oh=(e,t)=>!!jm(e,t)?.boosterAuto||hd(e,t),kh=(e,t)=>{let n=jm(e,t);return!n||(n.autoConvertActive??!1)||n.boosterAuto||!sh(e,t)||!oh(e,t)?!1:fh(e,t)>0},Ah=(e,t)=>{let n=jm(e,t);return!n||n.rebuilding||!hd(e,t)?!1:!n.lakeTransfer&&qm(e,t)>=Pm(e,t)&&ch(t)(e)>Pm(e,t)},jh=e=>t=>{if(!Ah(t,e))return t;let n=jm(t,e),r=gd(e),i=e=>Object.fromEntries(Object.entries(e??{}).filter(([e])=>!r.includes(Number(e)))),a=(n.resetCount??0)+1,o=Math.min(2,Math.max(0,Number(t.intro.poolExponentBonuses?.[e])||0)),s=Math.min(2,Math.max(o+1,a)),c=md(t.intro.diskBuild?.size)===e,l=Object.fromEntries(Object.entries(t.intro.diskWriteCache??{}).filter(([e,t])=>!r.includes(Number(e))&&!r.includes(Number(t?.sourceSize))));return nl({...t,intro:{...t.intro,poolExponentBonuses:{...t.intro.poolExponentBonuses,[e]:s},disks:i(t.intro.disks),disksBuiltTotal:i(t.intro.disksBuiltTotal),diskCache:i(t.intro.diskCache),diskReadCacheFlush:i(t.intro.diskReadCacheFlush),diskWriteCache:l,diskProvisionPasses:i(t.intro.diskProvisionPasses),diskBuild:c?null:t.intro.diskBuild,diskBuildQueued:!c&&t.intro.diskBuildQueued,diskBuildQueuedByReplay:!c&&t.intro.diskBuildQueuedByReplay,poolBuffers:{...t.intro.poolBuffers,[e]:0},dataLakes:{...t.intro.dataLakes,[e]:{...n,depositedUnits:0,fillBits:0,lakeTransfer:null,acquiring:!1,autoConvertActive:!1,resetCount:a,rebuilding:!0}},poolFlushRecovery:{...t.intro.poolFlushRecovery,[e]:{}},poolResetRebuildingCount:(t.intro.poolResetRebuildingCount??0)+1,poolResetCount:(t.intro.poolResetCount??0)+1}})},Mh=e=>t=>{let n=jm(t,e);return n&&!n.autoConvertActive&&!n.boosterAuto&&bh(t,e)?Sh(e,1)(t):kh(t,e)?Eh(e,!0)(t):t},Nh=e=>{let t=e;for(let e=1;e<=10;e+=1){if(hd(t,e)&&!jm(t,e)?.boosterAuto){let n=jm(t,e);t={...t,intro:{...t.intro,dataLakes:{...t.intro.dataLakes,[e]:{...n,boosterAuto:!0}}}}}jm(t,e)?.boosterAuto&&ch(e)(t)<=Pm(t,e)&&bh(t,e)&&(t=Sh(e,1)(t)),Dh(t,e)&&(fh(t,e)<=0?t=Eh(e,!1)(t):oh(t,e)?bh(t,e)?(t=Sh(e,1)(t),t=Eh(e,!1)(t)):t=Th(e)(t):t=Eh(e,!1)(t))}return t},Ph=(e,t,n,r=1)=>{let i=(e[n]??0)+r,a={[n]:i};return t===1&&(a.computeCoresEverEarned=(e.computeCoresEverEarned??0)+r,a.computeMergePageUnlocked=(e.computeMergePageUnlocked??!1)||a.computeCoresEverEarned>=8),a},Fh=(e,t)=>(e-1)*ei.length+ei.indexOf(t)+1,Ih=e=>up(Fh(e,ei[0])),Lh=(e,t,n,r)=>{let i=t[n]??jm(e,n),a=Ih(n),o=Math.min(a,Math.max(0,i.fillBits??0)),s=Math.max(0,a-o),c=Math.min(s,Math.max(0,r)),l=o+c,u=l>=a*(1-1e-12)?a:l;return{...i,fillBits:u,boostersUnlocked:(i.boostersUnlocked??!1)||u>=a,acquiring:(i.acquiring??!1)||c>0,unconsumedBits:Math.max(0,r-c)}},Rh=(e,t,n,r,i)=>{let a=jm(e,t),o=Math.max(0,Ih(t)-(a.fillBits??0)),s=Math.min(i,Math.max(0,n*r),o);if(!(s>0))return{lake:a,remainingBits:i,changed:!1};let{unconsumedBits:c,...l}=Lh(e,{[t]:a},t,s);return{lake:l,remainingBits:i-(s-c),changed:!0}},zh=(e,t,n)=>{let r=jm(e,t);if(!r||!oh(e,t))return r;let i=Ih(t),a=r,o=Math.max(0,n);for(let n=0;n<8;n+=1){let n={...e,intro:{...e.intro,dataLakes:{...e.intro.dataLakes,[t]:a}}};if(!a.lakeTransfer){let e=Qm(n,t);if(e===null)break;a={...a,depositedUnits:(a.depositedUnits??0)-(e-1),fillBits:0,lakeTransfer:{target:e,movedBits:0}};continue}let{target:r,movedBits:s}=a.lakeTransfer,c=$m(n,t,r);if(!(c>0))break;let l=Math.max(0,r*i-s)/c;if(l<=o*(1+1e-9))o=Math.max(0,o-l),a={...a,depositedUnits:(a.depositedUnits??0)+r,lakeTransfer:null,boostersUnlocked:!0};else{a={...a,lakeTransfer:{target:r,movedBits:s+c*o}};break}}return a},Bh=e=>t=>{let n=null;for(let r=1;r<=10;r+=1){let i=jm(t,r),a=zh(t,r,e);a!==i&&t.intro?.dataLakes?.[r]&&(n??={...t.intro.dataLakes},n[r]=a)}return n?{...t,intro:{...t.intro,dataLakes:n}}:t},Vh=(e,t)=>gd(t).every(t=>(e.intro?.disks?.[t]??0)>=(e.intro?.disksBuiltTotal?.[t]??0)),Hh=(e,t,n=!1)=>{let r=e.intro??{};if(xd(e,t))return!0;if(mp(e)){let n=vp(e);if(md(n)===t&&Kd(e,t)>=n)return!0}if(r.diskBuild&&md(r.diskBuild.size)===t)return!0;let i=gd(t);return!n&&i.some(t=>xp(e,t)>0)?!0:!!r.diskBuildQueued&&i.includes(vp(e))},Uh=(e,t)=>!oh(e,t)||!Zm(e,t)?!1:eh(e,t)?Jd(e,t)>0:(nh(e,t)||th(e,t))&&Vh(e,t)&&!Hh(e,t,nh(e,t))&&Jd(e,t)>uf(e,t),Wh=(e,t=null)=>n=>{if(!(e>0))return n;let r=Td(n),i=null,a=null;for(let o=1;o<=r;o+=1){if(t&&t.intro?.dataLakes?.[o]!==n.intro?.dataLakes?.[o]||!Uh(n,o))continue;let r=Jd(n,o),s=eh(n,o)?r:Math.max(0,r-uf(n,o));if(s<=0)continue;let c=Ud(n,o)*$d(n,o)*ah(n,o),{lake:l,remainingBits:u,changed:d}=Rh(n,o,c,e,s);d&&(i??={...n.intro.poolBuffers??{}},a??={...n.intro.dataLakes},i[o]=r-(s-u),a[o]=l)}return i?{...n,intro:{...n.intro,poolBuffers:i,dataLakes:a}}:n},Gh=(e,t)=>Jm(e,t)*Ih(t),Kh=(e,t)=>up(Fh(e,ei[t])),qh=(e,t)=>{if(t<1||t>10||Nm(e,t))return!1;let n=Kh(t,Mm(e,t));return(e.intro?.disksBuiltTotal?.[n]??0)>=9},Jh=(e,t)=>qh(e,t),Yh=e=>t=>{if(!Jh(t,e))return t;let n=jm(t,e);return{...t,intro:{...t.intro,dataLakes:{...t.intro.dataLakes,[e]:{...n,depositedUnits:0,fillBits:0,lakeTransfer:null,acquiring:!1,capacityLevel:Mm(t,e)+1}}}}},Xh=e=>Math.max(e.intro?.capacity??0,e.intro?.foundryResetCaps?.capacity??0)>=qr,Zh=(e,t)=>{let n=Number(e.intro?.chargerUnlockProgress?.[t]??0);return Number.isFinite(n)?Math.max(0,Math.min(10,Math.floor(n))):0},Qh=(e,t,n)=>r=>{if(r.intro?.[n])return r;let i=r.intro?.[e]??0,a=Zh(r,n),o=Math.min(10-a,Math.floor(i/8));if(o>0){let t=a+o;return{...r,intro:{...r.intro,[e]:i-o*8,chargerUnlockProgress:{...r.intro?.chargerUnlockProgress??{},[n]:t},...t>=10?{[n]:!0}:{}}}}let s=r.intro?.[t]??0,c=Math.max(0,dh(r,t)-s),l=Math.min(c,Math.floor(i/8));return l<=0?r:{...r,intro:{...r.intro,[e]:i-l*8,[t]:s+l}}},$h=Qh(`computeCores`,`computeNodes`,`autoMergeCoresIntoNode`),eg=Qh(`computeNodes`,`computeClusters`,`autoMergeNodesIntoCluster`),tg=Qh(`computeClusters`,`computeNetworks`,`autoMergeClustersIntoNetwork`),ng=Qh(`computeNetworks`,`computeGrids`,`autoMergeNetworksIntoGrid`),rg=Qh(`computeGrids`,`computeFabrics`,`autoMergeGridsIntoFabric`),ig=Qh(`computeFabrics`,`computeClouds`,`autoMergeFabricsIntoCloud`),ag=Qh(`computeClouds`,`computeDatacenters`,`autoMergeCloudsIntoDatacenter`),og=Qh(`computeDatacenters`,`computeSupercomputers`,`autoMergeDatacentersIntoSupercomputer`),sg=Qh(`computeSupercomputers`,`computeMegacomputers`,`autoMergeSupercomputersIntoMegacomputer`),cg=(e,t,n,r,i,a)=>o=>!(o.intro?.[n]??!1)||(o.intro?.[r]??0)>0||(o.intro?.[e]??0)<a||(o.intro?.[t]??0)>=dh(o,t)||!(i>0)?o:{...o,intro:{...o.intro,[e]:(o.intro?.[e]??0)-8,[r]:i}},lg=(e,t,n)=>r=>{let i=r.intro?.[t]??0;if(i<=0)return r;let a=i-e;return a>0?{...r,intro:{...r.intro,[t]:a}}:{...r,intro:{...r.intro,[t]:0,[n]:Math.max(r.intro?.[n]??0,Math.min(dh(r,n),(r.intro?.[n]??0)+1))}}},ug=(e,t,n,r,i,a)=>o=>{let s=o.intro?.[i]??0,c=!!o.intro?.[r]&&(o.computeAutoChargeEnabled??!0)&&!hh(o,a)&&(o.intro?.[t]??0)>=18;if(!(s>0)&&!c)return o;let l=dg(o,a),u=l>0&&s>l?{...o,intro:{...o.intro,[i]:l}}:o,d=c?cg(t,n,r,i,l,18)(u):u;return lg(e,i,n)(d)},dg=(e,t)=>{if(!Number.isInteger(t)||t<0||t>=Jr.length)return 0;let n=t+1,r=Ud(e,n);return!(r>0)||!Number.isFinite(r)?0:8*pm(e,up((n-1)*ei.length+1))},fg=(e,t,n)=>!(e.intro?.[n]??!1)&&(e.intro?.[t]??0)>=10,pg=(e,t)=>n=>fg(n,e,t)?{...n,intro:{...n.intro,[e]:(n.intro?.[e]??0)-10,[t]:!0}}:n,mg=e=>e,hg=e=>ug(e,`computeCores`,`computeNodes`,`autoMergeCoresIntoNode`,`computeCoresMergeRemainingSeconds`,0),gg=pg(`computeNodes`,`autoMergeCoresIntoNode`),_g=mg,vg=e=>ug(e,`computeNodes`,`computeClusters`,`autoMergeNodesIntoCluster`,`computeNodesMergeRemainingSeconds`,1),yg=pg(`computeClusters`,`autoMergeNodesIntoCluster`),bg=mg,xg=e=>ug(e,`computeClusters`,`computeNetworks`,`autoMergeClustersIntoNetwork`,`computeClustersMergeRemainingSeconds`,2),Sg=pg(`computeNetworks`,`autoMergeClustersIntoNetwork`),Cg=mg,wg=e=>ug(e,`computeNetworks`,`computeGrids`,`autoMergeNetworksIntoGrid`,`computeNetworksMergeRemainingSeconds`,3),Tg=pg(`computeGrids`,`autoMergeNetworksIntoGrid`),Eg=mg,Dg=e=>ug(e,`computeGrids`,`computeFabrics`,`autoMergeGridsIntoFabric`,`computeGridsMergeRemainingSeconds`,4),Og=pg(`computeFabrics`,`autoMergeGridsIntoFabric`),kg=mg,Ag=e=>ug(e,`computeFabrics`,`computeClouds`,`autoMergeFabricsIntoCloud`,`computeFabricsMergeRemainingSeconds`,5),jg=pg(`computeClouds`,`autoMergeFabricsIntoCloud`),Mg=mg,Ng=e=>ug(e,`computeClouds`,`computeDatacenters`,`autoMergeCloudsIntoDatacenter`,`computeCloudsMergeRemainingSeconds`,6),Pg=pg(`computeDatacenters`,`autoMergeCloudsIntoDatacenter`),Fg=mg,Ig=e=>ug(e,`computeDatacenters`,`computeSupercomputers`,`autoMergeDatacentersIntoSupercomputer`,`computeDatacentersMergeRemainingSeconds`,7),Lg=pg(`computeSupercomputers`,`autoMergeDatacentersIntoSupercomputer`),Rg=mg,zg=e=>ug(e,`computeSupercomputers`,`computeMegacomputers`,`autoMergeSupercomputersIntoMegacomputer`,`computeSupercomputersMergeRemainingSeconds`,8),Bg=pg(`computeMegacomputers`,`autoMergeSupercomputersIntoMegacomputer`),Vg=mg,Hg=[hg,vg,xg,wg,Dg,Ag,Ng,Ig,zg],Ug=e=>Number.isInteger(e)&&e>=1&&e<=$r.length,Wg=e=>Ug(e)?$r[e-1]:null,Gg=(e,t)=>{let n=Yr[e];return!n||!Ug(t)?0:n.multiplier},Kg=(e,t)=>{let n=Yr[e];return!n||!Ug(t)?0:n.durationSeconds},qg=e=>{let t=e?.computeBoostType??null;if(!t||!Yr[t])return null;let n=e.computeBoostTierIndex??1,r=Ug(n)?n:1,i=Yr[t].durationSeconds,a=e.computeBoostRemainingSeconds??0,o=Math.max(1,Math.min(e.computeBoostStacks??1,Math.ceil(a/i)));return{type:t,queue:Array(o).fill(r),remainingSeconds:a-(o-1)*i}},Jg=e=>{let t=e?.computeBoosts??{},n=qg(e),r=[];for(let e of Object.keys(Yr)){let i=t[e];Array.isArray(i?.queue)&&i.queue.length>0?r.push({type:e,queue:i.queue,remainingSeconds:i.remainingSeconds??0}):n?.type===e&&r.push(n)}return r},Yg=(e,t)=>Jg(e).find(e=>e.type===t)??null,Xg=(e,t)=>{let n={};for(let e of t)e.queue.length>0&&(n[e.type]={queue:e.queue,remainingSeconds:e.remainingSeconds});let{computeBoostType:r,computeBoostTierIndex:i,computeBoostStacks:a,computeBoostRemainingSeconds:o,...s}=e.intro;return{...e,intro:{...s,computeBoosts:n}}},Zg=e=>Jg(e).reduce((e,t)=>e+Yr[t.type].multiplier,0)||1,Qg=(e,t)=>Jg(e).reduce((e,n)=>e+(n.queue[0]>=t?Yr[n.type].multiplier:0),0)||1,$g=e=>Jg(e).reduce((e,t)=>Math.max(e,t.queue[0]),0),e_=(e,t)=>1+Jg(e).reduce((e,n)=>e+(n.queue[0]>=t?Yr[n.type].poolBonusPercent??0:0),0)/100,t_=(e,t,n)=>{if(!Yr[t])return!1;let r=Wg(n);return!r||(Yg(e.intro,t)?.queue.length??0)>=10?!1:(e.intro[r]??0)>=1},n_=(e,t,n)=>t_(e,t,n),r_=(e,t)=>{let n=Yg(e.intro,t);return!!n&&t_(e,t,n.queue[0])},i_=(e,t)=>r_(e,t),a_=(e,t)=>Math.max(0,(Yg(e.intro,t)?.queue.length??0)-1),o_=(e,t)=>a_(e,t)>0,s_=e=>t=>{if(!o_(t,e))return t;let n=Jg(t.intro),r=n.find(t=>t.type===e),i=Wg(r.queue[r.queue.length-1]),a=Xg(t,n.map(e=>e===r?{...e,queue:e.queue.slice(0,-1)}:e));return{...a,intro:{...a.intro,[i]:(t.intro[i]??0)+1}}},c_=(e,t)=>{let n=Yg(e.intro,t);return!!n&&n.queue.length===1},l_=e=>t=>c_(t,e)?Xg(t,Jg(t.intro).filter(t=>t.type!==e)):t,u_=(e,t)=>n=>{if(!n_(n,e,t))return n;let r=Wg(t),i=Jg(n.intro),a=i.find(t=>t.type===e),o;if(a){let e=a.queue.slice(),n=e.length;for(;n>1&&e[n-1]<t;)--n;e.splice(n,0,t),o={...a,queue:e}}else o={type:e,queue:[t],remainingSeconds:Kg(e,t)};let s=Xg(n,[...i.filter(e=>e!==a),o]);return{...s,intro:{...s.intro,[r]:(n.intro[r]??0)-1}}},d_=e=>t=>i_(t,e)?U1(e,Yg(t.intro,e).queue[0])(t):t,f_=e=>t=>{let n=Jg(t.intro);if(n.length===0)return t;let r=[];for(let t of n){let n=t.queue,i=t.remainingSeconds-e;for(;i<=0&&n.length>0&&(n=n.slice(1),n.length!==0);)i+=Kg(t.type,n[0]);n.length>0&&r.push({type:t.type,queue:n,remainingSeconds:i})}return Xg(t,r)},p_=e=>t=>(t.intro?.computeAutoBoostEnabled??!0)===!!e?t:{...t,intro:{...t.intro,computeAutoBoostEnabled:!!e}},m_=e=>{let t=e.intro?.computeDefaultBoostType;return Object.hasOwn(Yr,t)?t:Xr},h_=e=>t=>!Object.hasOwn(Yr,e)||t.intro?.computeDefaultBoostType===e?t:{...t,intro:{...t.intro,computeDefaultBoostType:e}},g_=e=>{for(let t=ul(e);t>=1;t--)if(lh(e,t)&&n_(e,m_(e),t))return t;return 0},__=e=>{if(!(e.intro?.computeAutoBoostEnabled??!0)||Jg(e.intro).length>0)return e;let t=g_(e);return t?U1(m_(e),t)(e):e},v_=(e,t)=>n=>(n.autobuyers[e]??null)===null?n:{...n,autobuyersEnabled:{...n.autobuyersEnabled,[e]:!!t}},y_=(e,t,n)=>n+ +(Co(e,`egressFees`)===t),b_=(e,t,n)=>{let r=y_(e,t,n);return Co(e,`burnRate`)===t?Ds(t,r):Os(t,r)},x_=(e,t,n)=>Math.max(Ds(t,y_(e,t,n)),b_(e,t,n)+(t===ao()?0:1)),S_=(e,t)=>{let n=e.tickspeedLevels?.[t]??1;if(Co(e,`clockGated`)===t||Co(e,`rateLimit`)===t&&n+1>4)return!0;if(Co(e,`daisyChain`)===t){let r=J[(Nn[t]??1)-1];if(n+1>(e.tickspeedLevels?.[r.id]??1))return!0}return!1},C_=e=>t=>{if(Ul(t))return t;let n=Mn[e];if(!n||!Wl(t)(n))return t;let r=t.tickspeedLevels?.[e]??1;if(S_(t,e))return t;let i=b_(t,e,r+1),a=t.resources[n.id]??0;return a<x_(t,e,r+1)?t:nl({...t,resources:{...t.resources,[n.id]:X(a-i)},owned:{...t.owned,[n.id]:X(a-i)},tickspeedLevels:{...t.tickspeedLevels,[e]:r+1}})},w_=e=>1*((Nn[e]??0)+1),T_=e=>Math.max(0,Math.ceil(Math.log(bi/w_(e))/Math.log(yi))),E_=(e,t)=>Math.max(bi,w_(e)*yi**t),D_=(e,t)=>E_(t,e.autobuyerIntervalLevels?.[t]??0),O_=(e,t)=>Math.min(vi,Math.max(0,(e.autobuyerIntervalLevels?.[t]??0)-T_(t))),k_=(e,t)=>2**O_(e,t),A_=e=>T_(e)+vi,j_=e=>zd[e%10]*1e3**Math.floor(e/10),M_=(e,t)=>{let n=1,r=zd.indexOf(e);for(;r===-1&&n<e;)n*=10,r=zd.indexOf(e/n);if(r===-1)throw Error(`siCleanSeriesCost: base ${e} is not a series rung × 10^k`);return n*j_(r+t)},N_=(e,t=J[0].id)=>((Nn[t]??0)+1)*M_(10,e),P_=(e,t,n)=>n<=.1&&n<t?Ic(e,`fastAutobuyerUpgrade`,1,`max`):e,F_=e=>t=>{if(Ul(t)||Po(t,`tierAutobuyer`,e)||!Mn[e]||t.autobuyers[e]==null)return t;let n=t.autobuyerIntervalLevels?.[e]??0;if(n>=A_(e))return t;let r=N_(n,e);if(X(t.purge.points)<r)return t;let i=Vo(t),a={...i,purge:{...i.purge,points:i.purge.points-r},autobuyerIntervalLevels:{...i.autobuyerIntervalLevels,[e]:n+1}};return P_(a,D_(t,e),D_(a,e))},I_=e=>Math.max(0,Math.ceil(Math.log(bi/e)/Math.log(yi))),L_=e=>I_(Si[e].baseSeconds),R_=(e,t)=>Math.max(bi,Si[t].baseSeconds*yi**(e.automationIntervalLevels?.[t]??0)),z_=(e,t)=>M_(Si[e].baseCost,t),B_=(e,t)=>t===`speedUp`?!!e.autoGlobalTickspeed:t===`scaleUp`?!!e.autoScaleUp:t===`restage`?!!e.autoXpTickspeed:t===`overclock`?!!e.autoOverclock:t===`purge`&&(e.autoPurge??null)!==null,V_=B_,H_=e=>t=>{if(!Si[e]||Ul(t)||Po(t,`global`,e)||!B_(t,e))return t;let n=t.automationIntervalLevels?.[e]??0;if(n>=L_(e))return t;let r=z_(e,n);if(X(t.purge.points)<r)return t;let i=Vo(t),a={...i,purge:{...i.purge,points:i.purge.points-r},automationIntervalLevels:{...i.automationIntervalLevels,[e]:n+1}};return e===`speedUp`?P_(a,R_(t,e),R_(a,e)):a},U_=()=>I_(Ci.baseSeconds),W_=(e,t)=>Math.max(bi,Ci.baseSeconds*yi**(e.tierTickspeedIntervalLevels?.[t]??0)),G_=(e,t=J[0].id)=>((Nn[t]??0)+1)*M_(Ci.baseCost,e),K_=e=>t=>{if(Ul(t)||Po(t,`tierTickspeed`,e)||!Mn[e]||!t.tierTickspeedAutobuyer?.[e])return t;let n=t.tierTickspeedIntervalLevels?.[e]??0;if(n>=U_())return t;let r=G_(n,e);if(X(t.purge.points)<r)return t;let i=Vo(t),a={...i,purge:{...i.purge,points:i.purge.points-r},tierTickspeedIntervalLevels:{...i.tierTickspeedIntervalLevels,[e]:n+1}};return P_(a,W_(t,e),W_(a,e))},q_=e=>t=>({...t,computeAutoChargeEnabled:!!e}),J_=e=>t=>t.autoOverclock?{...t,autoOverclockEnabled:!!e}:t,Y_=(e,t)=>n=>n.tierTickspeedAutobuyer?.[e]?{...n,tierTickspeedAutobuyerEnabled:{...n.tierTickspeedAutobuyerEnabled,[e]:!!t}}:n,X_=e=>t=>(t.autoPurge??null)===null?t:{...t,autoPurgeEnabled:!!e},Z_=e=>{if(Ul(e)||So(e,`clockSpeedDisabled`)||!Rs(e))return e;let t=Fs(e),n=e.resources.base??0;if(n<t)return e;let r=(e.globalTickspeedMultiplier??0)+1,i={...zs(e),resources:{...e.resources,[zn]:n-t},globalTickspeedMultiplier:r,accelerateBoughtThisCycle:!0};return r===10&&!Ns(e)?nl(i):i},Q_=e=>{let t=e?.disksBuiltTotal??{},n={};for(let[e,r]of Object.entries(t)){let t=Math.max(0,Math.floor(X(r)));t>0&&(n[e]=t)}let r=e?.diskBuild?.size;if(r!=null){let e=String(r);n[e]=(n[e]??0)+1}let i=e?.diskProvisionPasses??{},a={};for(let[e,t]of Object.entries(i)){let n=Math.max(0,Math.floor(X(t)));n>0&&(a[e]=n)}let o={};for(let[t,n]of Object.entries(e?.dataLakes??{})){let e=Math.max(0,Math.floor(X(n?.capacityLevel??0))),r=Math.max(0,Math.floor(X(n?.purchased??0)));(e>0||r>0)&&(o[t]={capacityLevel:e,purchased:r})}return{lakes:o,byteCreated:e?.byteCreated===!0,disksBuiltTotal:n,diskProvisionPasses:a,capacity:Math.max(8,X(e?.capacity??8)),speedCapacity:Math.max(8,X(e?.speedCapacity??e?.capacity??8))}},$_=(e,t)=>{let n=e??Q_(null),r=t??Q_(null),i={},a={},o=new Set([...Object.keys(n.disksBuiltTotal??{}),...Object.keys(r.disksBuiltTotal??{}),...Object.keys(n.diskProvisionPasses??{}),...Object.keys(r.diskProvisionPasses??{})]);for(let e of o){let t=n.disksBuiltTotal?.[e]??0,o=r.disksBuiltTotal?.[e]??0,s=n.diskProvisionPasses?.[e]??0,c=r.diskProvisionPasses?.[e]??0,l=t>o||t===o&&s>=c,u=l?t:o,d=l?s:c;u>0&&(i[e]=u),d>0&&(a[e]=d)}let s={};for(let e of new Set([...Object.keys(n.lakes??{}),...Object.keys(r.lakes??{})]))s[e]={capacityLevel:Math.max(n.lakes?.[e]?.capacityLevel??0,r.lakes?.[e]?.capacityLevel??0),purchased:Math.max(n.lakes?.[e]?.purchased??0,r.lakes?.[e]?.purchased??0)};let c=Math.max(n.capacity??8,r.capacity??8);return{lakes:s,byteCreated:n.byteCreated||r.byteCreated,disksBuiltTotal:i,diskProvisionPasses:a,capacity:c,speedCapacity:Math.min(Uu(c),Math.max(n.speedCapacity??n.capacity??8,r.speedCapacity??r.capacity??8))}},e1=(e,t)=>{let n=vp(e),r=e.intro?.disksBuiltTotal?.[n]??0,i=t.disksBuiltTotal?.[String(n)]??t.disksBuiltTotal?.[n]??0;return r<i?!0:r>i?!1:xp(e,n)<(t.diskProvisionPasses?.[String(n)]??t.diskProvisionPasses?.[n]??0)},t1=e=>{let t=e.intro,n=t?.foundryResetCaps;return n?{compile:!(!n.byteCreated||t.byteCreated),capacity:(n.capacity??0)>(t.capacity??0),bitrate:!Bu(t)&&(n.speedCapacity??n.capacity??0)>(t.speedCapacity??t.capacity??0),provision:!mp(e)&&e1(e,n)}:{compile:!1,capacity:!1,bitrate:!1,provision:!1}},n1=(e,t)=>{let n=e.intro?.foundryResetCaps;if(!n||(e.intro?.disksBuiltTotal?.[t]??0)!==(n.disksBuiltTotal?.[String(t)]??n.disksBuiltTotal?.[t]??0))return 1/0;let r=xp(e,t),i=n.diskProvisionPasses?.[String(t)]??n.diskProvisionPasses?.[t]??0;return Math.max(0,i-r)},r1=e=>{let t=e.intro?.foundryResetCaps;if(!t)return e;let n=e,r=!1;if(t.byteCreated&&!n.intro.byteCreated){let e=fd(n);e!==n&&(n=e,r=!0)}if(!mp(n)&&e1(n,t)){let e=Rp(n);e!==n&&(n=e.intro?.diskBuildQueued?{...e,intro:{...e.intro,diskBuildQueuedByReplay:!0}}:e,r=!0)}if(!n.intro?.capacityUpgradeQueued&&!n.intro?.speedUpgradeQueued){let e=!Bu(n.intro)&&(t.speedCapacity??t.capacity??0)>(n.intro?.speedCapacity??n.intro?.capacity??0),i=(t.capacity??0)>(n.intro?.capacity??0),a=n;e&&(a=bf(n)),a===n&&i&&(a=Of(n)),a!==n&&(n=a,r=!0)}for(let[e,i]of Object.entries(t.lakes??{})){let t=Number(e);if((jm(n,t)?.purchased??0)<(i.purchased??0)&&bh(n,t)){let e=Sh(t,(i.purchased??0)-(jm(n,t)?.purchased??0))(n);e!==n&&(n=e,r=!0)}if(((jm(n,t)?.purchased??0)>=(i.purchased??0)||xh(n,t)||ch(t)(n)>Pm(n,t))&&Mm(n,t)<(i.capacityLevel??0)){let e=Yh(t)(n);e!==n&&(n=e,r=!0)}}return r?n:e},i1=e=>{let t=Cs().intro,n=e.intro??{},r=$_(n.foundryResetCaps,Q_(n)),i={...t.dataLakes},a=t=>lh(e,t);for(let[e,t]of Object.entries(i)){let o=n.dataLakes?.[e],s=a(Number(e)),c=s?0:o?.purchased??0;i[e]={...t,boosterAuto:o?.boosterAuto??!1,purchased:c},!s&&r.lakes[e]&&(r.lakes[e].purchased=c)}let o=[...$r.filter((e,t)=>!a(t+1)),...Jr.map(({autoFlagField:e})=>e),`computeCoresEverEarned`,`computeMergePageUnlocked`,`chargerUnlockProgress`,`computeDefaultBoostType`,`computeAutoBoostEnabled`],s=Object.fromEntries(o.map(e=>[e,n[e]??t[e]])),c=Object.fromEntries(Jg(n).map(({type:e,queue:t,remainingSeconds:n})=>[e,{queue:t,remainingSeconds:n}]));return{...e,intro:{...t,...s,computeBoosts:c,dataLakes:i,mainGameUnlocked:n.mainGameUnlocked===!0,foundryResetCaps:r,foundrySpeedSelection:n.foundrySpeedSelection??null,poolFoundrySpeedSelections:n.poolFoundrySpeedSelections??{},foundrySpeedSavedAtMs:n.foundrySpeedSavedAtMs??null,foundrySpeedPracticeScope:n.foundrySpeedPracticeScope??null,unlockedDiskSteps:Lu(n),poolExponentBonuses:{...n.poolExponentBonuses??{}},bitrateGainLevel:n.bitrateGainLevel}}},a1=[`resources`,`owned`,`purchased`,`purchaseLevels`,`purchaseLevelProgress`,`tickspeedLevels`,`tierProductionAccumulators`,`autobuyerAttemptBudgets`,`automationAttemptBudgets`,`tierTickspeedAttemptBudgets`,`autoPurgeAttemptBudget`,`computeFlopsAutobuyerAttemptBudgets`,`lastTierLevelCreditTimer`,`accelerateBoughtThisCycle`,`overclockFastCapExceeded`,`manualPurchaseThisCycle`,`globalTickspeedMultiplier`,`scaleUpCount`,`scaleUpTierCounts`,`scaleUpTargetTierIndex`,`overclockLastClaimCompletedLevels`,`lastTierXpConsumed`,`everUnlockedTierIds`],o1=[`xp`,`highestMilestone`,`cycleSeconds`,`remindMeLaterWait`],s1=(e,t)=>Object.fromEntries(t.filter(t=>Object.hasOwn(e??{},t)).map(t=>[t,e[t]])),c1=e=>Object.fromEntries(Jg(e).map(({type:e,queue:t,remainingSeconds:n})=>[e,{queue:t,remainingSeconds:n}])),l1=(e,t)=>({challengeId:t,factory:s1(e,a1),purge:s1(e.purge,o1),dividendCycleSeconds:e.purge.dividend?.cycleSeconds??null,cumulativeBoost:e.computeFlops?.cumulativeBoost??{},computeBoosts:c1(e.intro)}),u1=(e,t)=>{let n=e=>e&&typeof e==`object`&&!Array.isArray(e),r=e=>Number.isFinite(e)&&e>=0;if(!bo(t)||e?.challengeId!==t||!n(e.factory?.resources)||!r(e.factory.resources.base)||!n(e.factory.owned)||!n(e.purge))return null;let i=Cs();i.overclockFastCapExceeded=S1(e.factory);let a=(e,t)=>typeof t==`boolean`?typeof e==`boolean`?e:t:t===null?r(e)?e:null:typeof t==`number`?r(e)?e:t:Object.fromEntries(Object.entries(t).map(([t,n])=>[t,a(e?.[t],n)]));return{challengeId:t,factory:Object.fromEntries(a1.map(t=>[t,a(e.factory[t],i[t])])),purge:{xp:a(e.purge.xp,i.purge.xp),highestMilestone:a(e.purge.highestMilestone,i.purge.highestMilestone),cycleSeconds:a(e.purge.cycleSeconds,i.purge.cycleSeconds),remindMeLaterWait:null},dividendCycleSeconds:a(e.dividendCycleSeconds,null),cumulativeBoost:a(e.cumulativeBoost,i.computeFlops.cumulativeBoost),computeBoosts:Object.fromEntries(Jg({computeBoosts:e.computeBoosts}).filter(({queue:e,remainingSeconds:t})=>e.length<=10&&e.every(Ug)&&r(t)).map(({type:e,queue:t,remainingSeconds:n})=>[e,{queue:t,remainingSeconds:n}]))}},d1=(e,t)=>{let n=e.challenges.pausedFactory;return n?{...t,...n.factory,purge:{...t.purge,...n.purge,dividend:{...t.purge.dividend,cycleSeconds:n.dividendCycleSeconds}},computeFlops:{...t.computeFlops,cumulativeBoost:n.cumulativeBoost},intro:{...t.intro,computeBoosts:n.computeBoosts}}:uc(t,e)},f1=e=>{if(X(e.resources.base)<Mo(e))return e;let t=Q(e);if(!t)return uc(g1(e,!0),e);let n=xo(e,t.id),r=X(e.challenges.activeSeconds),i=e.challenges.bestSeconds?.[t.id];return d1(e,{...g1(e,!n),challenges:{...e.challenges,active:null,pausedFactory:null,activeSeconds:0,run:vs(),completed:{...e.challenges.completed,[t.id]:!0},bestSeconds:{...e.challenges.bestSeconds,[t.id]:i===void 0?r:Math.min(i,r)}}})},p1=e=>t=>{if(!bo(e)||Q(t)||!Fl(t,e))return t;let n={...Cs().challenges,...t.challenges};return nl({...g1(t,!1),challenges:{...n,active:e,activeSeconds:0,enteredCount:n.enteredCount+1,run:vs(),pausedFactory:l1(t,e)}})},m1=e=>Q(e)?nl(d1(e,{...g1(e,!1),challenges:{...e.challenges,active:null,activeSeconds:0,exitedCount:e.challenges.exitedCount+1,run:vs(),pausedFactory:null}})):e,h1=e=>{if(!e.intro?.mainGameUnlocked||Ul(e))return e;let t=w1(e,du(uc(g1(e,!1),e)),`abandon`);return Q(e)?{...t,challenges:{...e.challenges,activeSeconds:0,run:vs()}}:t},g1=(e,t)=>{let n=e.prestigeDoublePpLevel??0,r=jl(e),i=t?iu(e.resources[zn],n,r):0,a=Cs(),o=e.purge.count+ +!!t,s={id:`p${o}-${Date.now()}`,at:Date.now(),purgeNumber:o,pointsAwarded:i,moneyBits:X(e.resources[zn])},c=e.prestigeMuseum??a.prestigeMuseum,l=(t?[s,...c.history??[]]:c.history??[]).slice(0,20),u=new Set(l.map(e=>e.id)),d=(c.pinnedIds??[]).filter(e=>u.has(e));return js({...a,challenges:e.challenges??a.challenges,achievements:e.achievements??a.achievements,guides:Pc(e)?{...zs(e).guides??a.guides,scaleUpRevealed:!0}:zs(e).guides??a.guides,daily:e.daily??a.daily,hackathon:e.hackathon??a.hackathon,prestigeMuseum:{history:l,pinnedIds:d},intro:{...a.intro,mainGameUnlocked:e.intro?.mainGameUnlocked??a.intro.mainGameUnlocked,capacity:e.intro?.capacity??a.intro.capacity,byteCreated:e.intro?.byteCreated??a.intro.byteCreated,foundrySpeedSelection:e.intro?.foundrySpeedSelection??null,poolFoundrySpeedSelections:e.intro?.poolFoundrySpeedSelections??{},foundrySpeedSavedAtMs:e.intro?.foundrySpeedSavedAtMs??null,foundrySpeedPracticeScope:e.intro?.foundrySpeedPracticeScope??null,bits:e.intro?.bits??a.intro.bits,bitsRemainder:e.intro?.bitsRemainder??0,byteCreditRemainder:e.intro?.byteCreditRemainder??0,foundryResetCaps:e.intro?.foundryResetCaps??a.intro.foundryResetCaps,poolExponentBonuses:{...e.intro?.poolExponentBonuses??{}},bitrateGainLevel:e.intro?e.intro.bitrateGainLevel:a.intro.bitrateGainLevel,disks:e.intro?.disks??a.intro.disks,disksBuiltTotal:e.intro?.disksBuiltTotal??a.intro.disksBuiltTotal,diskCache:e.intro?.diskCache??a.intro.diskCache,diskBuild:e.intro?.diskBuild??a.intro.diskBuild,diskProvisionPasses:e.intro?.diskProvisionPasses??a.intro.diskProvisionPasses,diskBuildQueued:e.intro?.diskBuildQueued??a.intro.diskBuildQueued,diskBuildQueuedByReplay:e.intro?.diskBuildQueuedByReplay??a.intro.diskBuildQueuedByReplay,capacityUpgradeQueued:e.intro?.capacityUpgradeQueued??a.intro.capacityUpgradeQueued,capacityUpgradeProgress:e.intro?.capacityUpgradeProgress??a.intro.capacityUpgradeProgress,speedCapacity:e.intro?.speedCapacity,unlockedDiskSteps:Lu(e.intro),speedUpgradeQueued:e.intro?.speedUpgradeQueued??a.intro.speedUpgradeQueued,speedUpgradeProgress:e.intro?.speedUpgradeProgress??a.intro.speedUpgradeProgress,poolBuffers:e.intro?.poolBuffers??a.intro.poolBuffers,lowerRebuild:e.intro?.lowerRebuild??a.intro.lowerRebuild,diskReadCacheFlush:e.intro?.diskReadCacheFlush??a.intro.diskReadCacheFlush,diskWriteCache:e.intro?.diskWriteCache??a.intro.diskWriteCache,dataLakes:e.intro?.dataLakes??a.intro.dataLakes,poolResetCount:e.intro?.poolResetCount??a.intro.poolResetCount,poolResetRebuildingCount:e.intro?.poolResetRebuildingCount??a.intro.poolResetRebuildingCount,poolFlushRecovery:e.intro?.poolFlushRecovery??a.intro.poolFlushRecovery,computeCores:e.intro?.computeCores??a.intro.computeCores,computeCoresEverEarned:e.intro?.computeCoresEverEarned??a.intro.computeCoresEverEarned,computeNodes:e.intro?.computeNodes??a.intro.computeNodes,computeClusters:e.intro?.computeClusters??a.intro.computeClusters,computeNetworks:e.intro?.computeNetworks??a.intro.computeNetworks,computeGrids:e.intro?.computeGrids??a.intro.computeGrids,computeFabrics:e.intro?.computeFabrics??a.intro.computeFabrics,computeClouds:e.intro?.computeClouds??a.intro.computeClouds,computeDatacenters:e.intro?.computeDatacenters??a.intro.computeDatacenters,computeSupercomputers:e.intro?.computeSupercomputers??a.intro.computeSupercomputers,computeMegacomputers:e.intro?.computeMegacomputers??a.intro.computeMegacomputers,computeMergePageUnlocked:e.intro?.computeMergePageUnlocked??a.intro.computeMergePageUnlocked,chargerUnlockProgress:{...e.intro?.chargerUnlockProgress??{}},autoMergeCoresIntoNode:e.intro?.autoMergeCoresIntoNode??a.intro.autoMergeCoresIntoNode,autoMergeNodesIntoCluster:e.intro?.autoMergeNodesIntoCluster??a.intro.autoMergeNodesIntoCluster,autoMergeClustersIntoNetwork:e.intro?.autoMergeClustersIntoNetwork??a.intro.autoMergeClustersIntoNetwork,autoMergeNetworksIntoGrid:e.intro?.autoMergeNetworksIntoGrid??a.intro.autoMergeNetworksIntoGrid,autoMergeGridsIntoFabric:e.intro?.autoMergeGridsIntoFabric??a.intro.autoMergeGridsIntoFabric,autoMergeFabricsIntoCloud:e.intro?.autoMergeFabricsIntoCloud??a.intro.autoMergeFabricsIntoCloud,autoMergeCloudsIntoDatacenter:e.intro?.autoMergeCloudsIntoDatacenter??a.intro.autoMergeCloudsIntoDatacenter,autoMergeDatacentersIntoSupercomputer:e.intro?.autoMergeDatacentersIntoSupercomputer??a.intro.autoMergeDatacentersIntoSupercomputer,autoMergeSupercomputersIntoMegacomputer:e.intro?.autoMergeSupercomputersIntoMegacomputer??a.intro.autoMergeSupercomputersIntoMegacomputer,computeDefaultBoostType:e.intro?.computeDefaultBoostType??a.intro.computeDefaultBoostType,computeAutoBoostEnabled:e.intro?.computeAutoBoostEnabled??a.intro.computeAutoBoostEnabled,computeCoresMergeRemainingSeconds:e.intro?.computeCoresMergeRemainingSeconds??a.intro.computeCoresMergeRemainingSeconds,computeNodesMergeRemainingSeconds:e.intro?.computeNodesMergeRemainingSeconds??a.intro.computeNodesMergeRemainingSeconds,computeClustersMergeRemainingSeconds:e.intro?.computeClustersMergeRemainingSeconds??a.intro.computeClustersMergeRemainingSeconds,computeNetworksMergeRemainingSeconds:e.intro?.computeNetworksMergeRemainingSeconds??a.intro.computeNetworksMergeRemainingSeconds,computeGridsMergeRemainingSeconds:e.intro?.computeGridsMergeRemainingSeconds??a.intro.computeGridsMergeRemainingSeconds,computeFabricsMergeRemainingSeconds:e.intro?.computeFabricsMergeRemainingSeconds??a.intro.computeFabricsMergeRemainingSeconds,computeCloudsMergeRemainingSeconds:e.intro?.computeCloudsMergeRemainingSeconds??a.intro.computeCloudsMergeRemainingSeconds,computeDatacentersMergeRemainingSeconds:e.intro?.computeDatacentersMergeRemainingSeconds??a.intro.computeDatacentersMergeRemainingSeconds,computeSupercomputersMergeRemainingSeconds:e.intro?.computeSupercomputersMergeRemainingSeconds??a.intro.computeSupercomputersMergeRemainingSeconds,computeBoosts:t&&!Zs(e)?c1(e.intro):{}},autobuyers:e.autobuyers??a.autobuyers,autobuyersEnabled:e.autobuyersEnabled??a.autobuyersEnabled,autobuyerIntervalLevels:e.autobuyerIntervalLevels??a.autobuyerIntervalLevels,automationIntervalLevels:e.automationIntervalLevels??a.automationIntervalLevels,tierTickspeedIntervalLevels:e.tierTickspeedIntervalLevels??a.tierTickspeedIntervalLevels,tierTickspeedAutobuyer:e.tierTickspeedAutobuyer??a.tierTickspeedAutobuyer,tierTickspeedAutobuyerEnabled:e.tierTickspeedAutobuyerEnabled??a.tierTickspeedAutobuyerEnabled,autoPurge:e.autoPurge??a.autoPurge,autoPurgeEnabled:e.autoPurgeEnabled??a.autoPurgeEnabled,autoPurgeSettings:e.autoPurgeSettings??a.autoPurgeSettings,prestigeDoublePpLevel:e.prestigeDoublePpLevel??a.prestigeDoublePpLevel,autoScaleUp:e.autoScaleUp??a.autoScaleUp,autoScaleUpEnabled:e.autoScaleUpEnabled??a.autoScaleUpEnabled,autoXpTickspeed:e.autoXpTickspeed??a.autoXpTickspeed,autoXpTickspeedEnabled:e.autoXpTickspeedEnabled??a.autoXpTickspeedEnabled,autoOverclock:e.autoOverclock??a.autoOverclock,autoOverclockEnabled:e.autoOverclockEnabled??a.autoOverclockEnabled,computeAutoChargeEnabled:e.computeAutoChargeEnabled??a.computeAutoChargeEnabled,computeAutoBoostUnlocked:e.computeAutoBoostUnlocked??a.computeAutoBoostUnlocked,playtimeBonusUnlocked:e.playtimeBonusUnlocked??a.playtimeBonusUnlocked,buyMaxUnlocked:e.buyMaxUnlocked??a.buyMaxUnlocked,sleepModeCapLevel:e.sleepModeCapLevel??a.sleepModeCapLevel,cacheWarmUnlocked:e.cacheWarmUnlocked??a.cacheWarmUnlocked,autobuyerJumpStartUnlocked:e.autobuyerJumpStartUnlocked===!0,scaleUpHeadStartLevel:ac(e),factoryTuning:Ea(e),prestigeSpeedBonusUnlocked:e.prestigeSpeedBonusUnlocked??a.prestigeSpeedBonusUnlocked,speedBonusGrandfathered:e.speedBonusGrandfathered??a.speedBonusGrandfathered,activePlaySeconds:e.activePlaySeconds??a.activePlaySeconds,autoGlobalTickspeed:e.autoGlobalTickspeed??a.autoGlobalTickspeed,autoGlobalTickspeedEnabled:e.autoGlobalTickspeedEnabled??a.autoGlobalTickspeedEnabled,era:e.era??a.era,eons:e.eons??a.eons,hyperscalerCount:e.hyperscalerCount??a.hyperscalerCount,eonsUpgrades:e.eonsUpgrades??a.eonsUpgrades,computeFlopsAutobuyers:e.computeFlopsAutobuyers??a.computeFlopsAutobuyers,computeFlopsAutobuyersEnabled:e.computeFlopsAutobuyersEnabled??a.computeFlopsAutobuyersEnabled,computeFlops:{pageUnlocked:!!e.computeFlops?.pageUnlocked||X(e.purge.points)+i>=100,owned:e.computeFlops?.owned??a.computeFlops.owned,cumulativeBoost:a.computeFlops.cumulativeBoost},purge:{...a.purge,points:X(e.purge.points)+i,count:o,unboundedUnlocked:r,highestAward:Math.max(X(e.purge.highestAward??0),i),dividend:{...e.purge.dividend??a.purge.dividend,cycleSeconds:0}}})},_1=e=>t=>{let n=t.prestigeMuseum??{history:[],pinnedIds:[]};return!(n.history??[]).some(t=>t.id===e)||(n.pinnedIds??[]).includes(e)||(n.pinnedIds??[]).length>=10?t:{...t,prestigeMuseum:{history:n.history??[],pinnedIds:[...n.pinnedIds??[],e]}}},v1=e=>t=>{let n=t.prestigeMuseum??{history:[],pinnedIds:[]};return(n.pinnedIds??[]).includes(e)?{...t,prestigeMuseum:{history:n.history??[],pinnedIds:(n.pinnedIds??[]).filter(t=>t!==e)}}:t},y1=(e,t)=>t!==e&&So(t,`bitRot`)?Rl(t,{cycleSeconds:0}):t,b1=(e,t)=>t===e?t:gc(t),x1=e=>!So(e,`overclockDisabled`)&&(wl(e)!==null||(e.purchaseLevels?.[ko(e).id]??1)-1>=Sl(e)),S1=e=>typeof e.overclockFastCapExceeded==`boolean`?e.overclockFastCapExceeded:wl(e)!==null,C1=e=>!S1(e)&&(e.scaleUpCount??0)<=10,w1=(e,t,n)=>t===e||Zs(e)?t:{...t,era:{...t.era,resetTrends:Va(e.era?.resetTrends,n,{clock:X(e.purge?.cycleSeconds??0),purge:Ec(e)+1,scaleUps:X(e.scaleUpCount??0),overclocked:wl(e)!==null,restaged:X(e.lastTierXpConsumed??0)>0})}},T1=(e,t)=>{let n=w1(e,y1(e,b1(e,j1(e))),`scaleUp`);if(n===e)return e;let r=jc(n,`scaleUp`);return t?O1(e,r):r},E1=e=>T1(e,!0),D1=e=>T1(e,!1),O1=(e,t)=>{if(!nr.enabled)return t;let n=X(t.activePlaySeconds??0),r=e.achievements?.counters?.lastScaleUpPlaySeconds;return Ic(r!=null&&n-r<=18?Ic(t,`quickScaleUps`,1,`max`):t,`lastScaleUpPlaySeconds`,n,`set`)},k1=e=>{let t=N1(e);return t===e?y1(e,b1(e,t)):nl(M1(e,jc(w1(e,{...y1(e,uc(t,e)),overclockFastCapExceeded:!C1(e)},`overclock`),`overclock`)))},A1=e=>{let t=yl(e),n=J[t],r=J[t+1];return{scaleUpCount:(e.scaleUpCount??0)+1,scaleUpTargetTierIndex:X(e.scaleUpTargetTierIndex??0)+1,scaleUpTierCounts:Object.fromEntries(J.map((n,r)=>[n.id,(e.scaleUpTierCounts?.[n.id]??0)+ +(r<=t)])),everUnlockedTierIds:{[J[0].id]:!0,...e.everUnlockedTierIds,[n.id]:!0,...r&&t+1<Oo(e)?{[r.id]:!0}:{}}}},j1=e=>{if(Ul(e))return e;let t=bl(e);if(Math.max(0,(e.purchaseLevels?.[t.id]??1)-1)<xl(e))return e;let n=Cs();return{...n,intro:e.intro??n.intro,autobuyers:e.autobuyers??n.autobuyers,autobuyersEnabled:e.autobuyersEnabled??n.autobuyersEnabled,autobuyerIntervalLevels:e.autobuyerIntervalLevels??n.autobuyerIntervalLevels,automationIntervalLevels:e.automationIntervalLevels??n.automationIntervalLevels,tierTickspeedIntervalLevels:e.tierTickspeedIntervalLevels??n.tierTickspeedIntervalLevels,tierTickspeedAutobuyer:e.tierTickspeedAutobuyer??n.tierTickspeedAutobuyer,tierTickspeedAutobuyerEnabled:e.tierTickspeedAutobuyerEnabled??n.tierTickspeedAutobuyerEnabled,autoPurge:e.autoPurge??n.autoPurge,autoPurgeEnabled:e.autoPurgeEnabled??n.autoPurgeEnabled,autoPurgeSettings:e.autoPurgeSettings??n.autoPurgeSettings,prestigeDoublePpLevel:e.prestigeDoublePpLevel??n.prestigeDoublePpLevel,autoScaleUp:e.autoScaleUp??n.autoScaleUp,autoScaleUpEnabled:e.autoScaleUpEnabled??n.autoScaleUpEnabled,autoXpTickspeed:e.autoXpTickspeed??n.autoXpTickspeed,autoXpTickspeedEnabled:e.autoXpTickspeedEnabled??n.autoXpTickspeedEnabled,autoOverclock:e.autoOverclock??n.autoOverclock,autoOverclockEnabled:e.autoOverclockEnabled??n.autoOverclockEnabled,computeAutoChargeEnabled:e.computeAutoChargeEnabled??n.computeAutoChargeEnabled,computeAutoBoostUnlocked:e.computeAutoBoostUnlocked??n.computeAutoBoostUnlocked,playtimeBonusUnlocked:e.playtimeBonusUnlocked??n.playtimeBonusUnlocked,buyMaxUnlocked:e.buyMaxUnlocked??n.buyMaxUnlocked,sleepModeCapLevel:e.sleepModeCapLevel??n.sleepModeCapLevel,cacheWarmUnlocked:e.cacheWarmUnlocked??n.cacheWarmUnlocked,autobuyerJumpStartUnlocked:e.autobuyerJumpStartUnlocked===!0,scaleUpHeadStartLevel:ac(e),factoryTuning:Ea(e),prestigeSpeedBonusUnlocked:e.prestigeSpeedBonusUnlocked??n.prestigeSpeedBonusUnlocked,speedBonusGrandfathered:e.speedBonusGrandfathered??n.speedBonusGrandfathered,activePlaySeconds:e.activePlaySeconds??n.activePlaySeconds,autoGlobalTickspeed:e.autoGlobalTickspeed??n.autoGlobalTickspeed,autoGlobalTickspeedEnabled:e.autoGlobalTickspeedEnabled??n.autoGlobalTickspeedEnabled,...A1(e),overclockFastCapExceeded:S1(e),prestigeMuseum:e.prestigeMuseum??n.prestigeMuseum,era:e.era??n.era,eons:e.eons??n.eons,hyperscalerCount:e.hyperscalerCount??n.hyperscalerCount,eonsUpgrades:e.eonsUpgrades??n.eonsUpgrades,computeFlopsAutobuyers:e.computeFlopsAutobuyers??n.computeFlopsAutobuyers,computeFlopsAutobuyersEnabled:e.computeFlopsAutobuyersEnabled??n.computeFlopsAutobuyersEnabled,computeFlops:{pageUnlocked:!!e.computeFlops?.pageUnlocked,owned:e.computeFlops?.owned??n.computeFlops.owned,cumulativeBoost:n.computeFlops.cumulativeBoost},challenges:e.challenges??n.challenges,achievements:e.achievements??n.achievements,guides:zs(e).guides??n.guides,accelerateBoughtThisCycle:!!e.accelerateBoughtThisCycle,manualPurchaseThisCycle:!!e.manualPurchaseThisCycle,daily:e.daily??n.daily,hackathon:e.hackathon??n.hackathon,purge:{...e.purge,xp:n.purge.xp,highestMilestone:n.purge.highestMilestone,remindMeLaterWait:null},overclockLastClaimCompletedLevels:wl(e)??n.overclockLastClaimCompletedLevels}},M1=(e,t)=>{let n=Math.max(0,(e.purchaseLevels?.[ko(e).id]??1)-1),r={pings:0,...t.achievements?.counters},i=wl(e)===null,a={...r};return i&&(a.maxFirstOverclock=Math.max(r.maxFirstOverclock??0,n)),jl(e)&&n>=12&&el(e,`overclockStep2`)&&(a.overflowDeepOverclock=1),{...t,achievements:{earned:{},...t.achievements,counters:a}}},N1=e=>{if(Ul(e)||So(e,`overclockDisabled`))return e;let t=ko(e),n=Math.max(0,(e.purchaseLevels?.[t.id]??1)-1);if(n<Sl(e))return e;let r=Cs();return{...r,intro:e.intro??r.intro,autobuyers:e.autobuyers??r.autobuyers,autobuyersEnabled:e.autobuyersEnabled??r.autobuyersEnabled,autobuyerIntervalLevels:e.autobuyerIntervalLevels??r.autobuyerIntervalLevels,automationIntervalLevels:e.automationIntervalLevels??r.automationIntervalLevels,tierTickspeedIntervalLevels:e.tierTickspeedIntervalLevels??r.tierTickspeedIntervalLevels,tierTickspeedAutobuyer:e.tierTickspeedAutobuyer??r.tierTickspeedAutobuyer,tierTickspeedAutobuyerEnabled:e.tierTickspeedAutobuyerEnabled??r.tierTickspeedAutobuyerEnabled,autoPurge:e.autoPurge??r.autoPurge,autoPurgeEnabled:e.autoPurgeEnabled??r.autoPurgeEnabled,autoPurgeSettings:e.autoPurgeSettings??r.autoPurgeSettings,prestigeDoublePpLevel:e.prestigeDoublePpLevel??r.prestigeDoublePpLevel,autoScaleUp:e.autoScaleUp??r.autoScaleUp,autoScaleUpEnabled:e.autoScaleUpEnabled??r.autoScaleUpEnabled,autoXpTickspeed:e.autoXpTickspeed??r.autoXpTickspeed,autoXpTickspeedEnabled:e.autoXpTickspeedEnabled??r.autoXpTickspeedEnabled,autoOverclock:e.autoOverclock??r.autoOverclock,autoOverclockEnabled:e.autoOverclockEnabled??r.autoOverclockEnabled,computeAutoChargeEnabled:e.computeAutoChargeEnabled??r.computeAutoChargeEnabled,computeAutoBoostUnlocked:e.computeAutoBoostUnlocked??r.computeAutoBoostUnlocked,playtimeBonusUnlocked:e.playtimeBonusUnlocked??r.playtimeBonusUnlocked,buyMaxUnlocked:e.buyMaxUnlocked??r.buyMaxUnlocked,sleepModeCapLevel:e.sleepModeCapLevel??r.sleepModeCapLevel,cacheWarmUnlocked:e.cacheWarmUnlocked??r.cacheWarmUnlocked,autobuyerJumpStartUnlocked:e.autobuyerJumpStartUnlocked===!0,scaleUpHeadStartLevel:ac(e),factoryTuning:Ea(e),prestigeSpeedBonusUnlocked:e.prestigeSpeedBonusUnlocked??r.prestigeSpeedBonusUnlocked,speedBonusGrandfathered:e.speedBonusGrandfathered??r.speedBonusGrandfathered,activePlaySeconds:e.activePlaySeconds??r.activePlaySeconds,autoGlobalTickspeed:e.autoGlobalTickspeed??r.autoGlobalTickspeed,autoGlobalTickspeedEnabled:e.autoGlobalTickspeedEnabled??r.autoGlobalTickspeedEnabled,prestigeMuseum:e.prestigeMuseum??r.prestigeMuseum,era:e.era??r.era,eons:e.eons??r.eons,hyperscalerCount:e.hyperscalerCount??r.hyperscalerCount,eonsUpgrades:e.eonsUpgrades??r.eonsUpgrades,computeFlopsAutobuyers:e.computeFlopsAutobuyers??r.computeFlopsAutobuyers,computeFlopsAutobuyersEnabled:e.computeFlopsAutobuyersEnabled??r.computeFlopsAutobuyersEnabled,computeFlops:{pageUnlocked:!!e.computeFlops?.pageUnlocked,owned:e.computeFlops?.owned??r.computeFlops.owned,cumulativeBoost:r.computeFlops.cumulativeBoost},challenges:e.challenges??r.challenges,achievements:e.achievements??r.achievements,guides:zs(e).guides??r.guides,accelerateBoughtThisCycle:!!e.accelerateBoughtThisCycle,manualPurchaseThisCycle:!!e.manualPurchaseThisCycle,daily:e.daily??r.daily,hackathon:e.hackathon??r.hackathon,purge:{...e.purge,xp:r.purge.xp,highestMilestone:r.purge.highestMilestone,remindMeLaterWait:null},scaleUpCount:r.scaleUpCount,overclockLastClaimCompletedLevels:n}},P1=e=>t=>t.autoXpTickspeed?{...t,autoXpTickspeedEnabled:!!e}:t,F1=e=>t=>t.autoScaleUp?{...t,autoScaleUpEnabled:!!e}:t,I1=e=>t=>t.autoGlobalTickspeed?{...t,autoGlobalTickspeedEnabled:!!e}:t,L1=e=>t=>z1(e,!1)(t),R1=e=>t=>{if(!Hs(t))return t;let n=X(t.owned?.[ko(t).id])<=0,r=z1(e,!0)(t);if(!n||r===t||!nr.enabled)return r;let i=r.achievements??Cs().achievements;return nl({...r,achievements:{...i,counters:{...i.counters,emptyRestages:(i.counters?.emptyRestages??0)+1}}})},z1=(e,t)=>n=>{if(Ul(n)||So(n,`restageDisabled`)||!Vs(n))return n;let r=ko(n).id;if(!t&&X(n.owned?.[r])<=0)return n;let i=Math.floor(X(e));if(i<=0)return n;let a=n.lastTierXpConsumed??0;if(i<Ws(a))return n;let o=X(n.purge.xp);if(i>o)return n;let s=J.filter(e=>e.id!==r).map(e=>e.id);return w1(n,{...n,purge:{...n.purge,xp:o-i,remindMeLaterWait:null},lastTierXpConsumed:a+i,owned:{...n.owned,...s.reduce((e,t)=>({...e,[t]:0}),{})},resources:{...n.resources,[zn]:0,...s.reduce((e,t)=>({...e,[t]:0}),{})}},`restage`)},B1=(e,t=0)=>{let n=w1(e,f1(e),`cycle`);if(n!==e&&n.purge.count>e.purge.count){let r=Q(e)?e.challenges.activeSeconds:e.purge?.cycleSeconds;n={...n,era:{...n.era,recentPrestiges:ka(e,`purge`,Ec(e)+1,Da(r)?r+t:null)}}}if(n!==e&&n.purge.count>e.purge.count&&!Zs(e)){let t=e.purge.dividend?.cycleSeconds,r=iu(e.resources[zn],e.prestigeDoublePpLevel,jl(e));n={...n,purge:{...n.purge,dividend:Za(n.purge.dividend,r,t)}}}if(n===e||!nr.enabled)return n;let r=jl(e)&&X(e.resources?.base)>=8e100?Ic(n,`overflowPurges`,1,`max`):n;if(n.purge.count<=e.purge.count){let t=Q(e);return t?.layer===`F`&&Number.isFinite(e.challenges.bestSeconds?.[t.id])?Ic(r,`factoryChallengeRepeatWin`,1,`max`):r}let i=Ic(r,`purges`,Ec(e)+1,`max`);el(e,`overclockStep1`)&&x1(e)&&C1(e)&&(i=Ic(i,`acceleratelessOverclocks`,1,`max`));let a=e.runLevers||e.runPeaks?i:fc(i);return e.manualPurchaseThisCycle?a:Ic(a,`handsFreePurges`,1,`max`)},V1=e=>{let t=pl(e);if(t===e||!nr.enabled)return t;let n=ts(e),r=X(t.activePlaySeconds??0),i=t.achievements?.counters?.lastRebootPlaySeconds,a=Ic(t,`purges`,Ec(e),`max`);return a=Ic(a,`kernelsEarned`,Math.max(a.achievements.counters.kernelsEarned??0,X(e.eons?.balance??0))+n,`max`),i!=null&&r-i<=3600&&(a=Ic(a,`quickReboots`,1,`max`)),fc(Ic(a,`lastRebootPlaySeconds`,r,`set`))},H1=e=>{let t=i1(e);return t===e?t:Ic(t,`reformats`,1)},U1=(e,t)=>n=>{let r=u_(e,t)(n);if(r===n||!nr.enabled)return r;let i=e===`burst`?Ic(r,`turboBoosts`,1,`max`):r;return(Yg(i.intro,e)?.queue.length??0)>=10?Ic(i,`maxBoostStack`,1,`max`):i},W1=(e,t,n)=>{let r=[...e?.key===t?e.times:[],n].filter(e=>n-e<=Er),i=r.length>=10;return{rush:{key:t,times:i?[]:r},hit:i,count:r.length}},G1=()=>({key:null,times:[]}),K1=e=>t=>Ic(t,`maxRapidClicks`,e,`max`),q1=e=>Ic(e,`manualLinks`,1,`max`),J1=(e,t=1)=>n=>Ic(n,e,t,`max`),Y1=(e,t,n)=>r=>{let i=e(r);if(i===r)return r;let a=i.manualPurchaseThisCycle?i:{...i,manualPurchaseThisCycle:!0};if(!nr.enabled||el(r,`jumpTheQueue`))return a;let o=Nn[t];if(!(o>0)||(r.autobuyers?.[t]??null)===null||(r.owned[t]??0)!==0||(i.owned[t]??0)<=0)return a;let s=Lc(r),c=1<<o;return s&c?a:J.slice(0,o).some(e=>{if((r.owned[e.id]??0)<=0||(r.autobuyers?.[e.id]??null)===null||!(r.autobuyersEnabled?.[e.id]??!0)||!Wl(r)(e))return!1;if(n!==`unit`)return ku(r,e);let t=Do(r,e.id);return xu(r,t)>=Ro(t,r.purchaseLevels?.[e.id]??1)})?Ic(a,`queueJumpTierMask`,s|c,`set`):a},X1=e=>e?.intro?.mainGameUnlocked?Kn.filter(t=>tr.has(t.id)&&Fl(e,t.id)).map(e=>e.id):[],Z1=e=>{let t=Math.max(0,Math.floor(Number.isFinite(e)?e:0)),n=Math.floor(t/86400),r=Math.floor(t%86400/3600),i=Math.floor(t%3600/60);return n>0?`${n}d ${r}h`:r>0?`${r}h ${i}m`:i>0?`${i}m ${t%60}s`:`${t}s`},Q1=e=>e===8e100?`1 Googol Bytes`:`10^${Math.round(Math.log10(e/8))} Bytes`,$1=e=>`Unlocks at Purge ${Pl(e)}`,e0=e=>`${e.id} · ${e.codename}`,t0=e=>e.automation?.kind===`tierAutobuyer`?`${e.target} autobuyer`:e.automation?.kind===`tierTickspeed`?`${e.target.replace(/^⚙ /,``)} tickspeed`:e.target,n0=(e,t)=>t===`F1`&&!xo(e,`F1`),r0=e=>{let t=Q(e);if(!n0(e,t?.id))return null;if((e.resources.base??0)>=t.goal)return{cue:`Purge`,detail:`Purge to finish Half Duplex.`};let[n,r]=J;return wl(e)>0||(e.scaleUpCount??0)>1||(e.owned?.[r.id]??0)>0?null:Wl(e)(r)?{cue:`Buy Megabytes`,detail:`Move past the half-speed Kilobytes by buying Megabytes.`}:(e.scaleUpCount??0)>0?{cue:`Rebuild Kilobytes`,detail:`Build Kilobyte levels to reveal Megabytes again.`}:(e.owned?.[n.id]??0)>0?{cue:`Scale Up`,detail:`Build up Kilobytes, then Scale Up to open Megabytes.`}:{cue:`Get Kilobytes`,detail:`Let the Foundry supply your first Kilobytes.`}},i0=(e,t)=>t-e%t,a0=e=>{let t=Q(e);if(!t)return[];let n=e.challenges.activeSeconds??0,r=e.challenges.run??{};switch(t.effect){case`writeLock`:return[(r.haltSeconds??0)>0?`Production halted: ${Z1(Math.ceil(r.haltSeconds))} left`:`Production running`];case`hardRefresh`:return[`Next refresh in ${Z1(Math.ceil(i0(n,10)))} · ${r.refreshes??0} survived`];case`clockDrift`:return[`Next tickspeed loss in ${Z1(i0(n,600))}`];case`dutyCycle`:return[`Tickspeed bonus ${Math.floor(n/30)%2==0?`ON`:`OFF`} for ${Z1(Math.ceil(i0(n,30)))}`];case`bitRot`:return[`Corruption ${go(Ml(e))} vs ${go(e.resources.base??0)} · ${e.challenges.bitRotLosses??0} cycles lost`];default:return[]}},o0;(function(e){e.Unimplemented=`UNIMPLEMENTED`,e.Unavailable=`UNAVAILABLE`})(o0||={});var s0=class extends Error{constructor(e,t,n){super(e),this.message=e,this.code=t,this.data=n}},c0=e=>e?.androidBridge?`android`:e?.webkit?.messageHandlers?.bridge?`ios`:`web`,l0=e=>{let t=e.CapacitorCustomPlatform||null,n=e.Capacitor||{},r=n.Plugins=n.Plugins||{},i=()=>t===null?c0(e):t.name,a=()=>i()!==`web`,o=e=>!!(l.get(e)?.platforms.has(i())||s(e)),s=e=>n.PluginHeaders?.find(t=>t.name===e),c=t=>e.console.error(t),l=new Map;return n.convertFileSrc||=e=>e,n.getPlatform=i,n.handleError=c,n.isNativePlatform=a,n.isPluginAvailable=o,n.registerPlugin=(e,a={})=>{let o=l.get(e);if(o)return console.warn(`Capacitor plugin "${e}" already registered. Cannot register plugins twice.`),o.proxy;let c=i(),u=s(e),d,f=async()=>(!d&&c in a?d=d=typeof a[c]==`function`?await a[c]():a[c]:t!==null&&!d&&`web`in a&&(d=d=typeof a.web==`function`?await a.web():a.web),d),p=(t,r)=>{if(u){let i=u?.methods.find(e=>r===e.name);if(i)return i.rtype===`promise`?t=>n.nativePromise(e,r.toString(),t):(t,i)=>n.nativeCallback(e,r.toString(),t,i);if(t)return t[r]?.bind(t)}else if(t)return t[r]?.bind(t);else throw new s0(`"${e}" plugin is not implemented on ${c}`,o0.Unimplemented)},m=t=>{let n,r=(...r)=>{let i=f().then(i=>{let a=p(i,t);if(a){let e=a(...r);return n=e?.remove,e}throw new s0(`"${e}.${t}()" is not implemented on ${c}`,o0.Unimplemented)});return t===`addListener`&&(i.remove=async()=>n()),i};return r.toString=()=>`${t.toString()}() { [capacitor code] }`,Object.defineProperty(r,"name",{value:t,writable:!1,configurable:!1}),r},h=m(`addListener`),g=m(`removeListener`),_=(e,t)=>{let n=h({eventName:e},t).then(e=>e),r=async()=>{let t=await n;await g({eventName:e,callbackId:t})},i=new Promise(e=>n.then(()=>e({remove:r})));return i.remove=async()=>{console.warn(`Using addListener() without 'await' is deprecated.`),await r()},i},v=new Proxy({},{get(e,t){switch(t){case`$$typeof`:return;case`toJSON`:return()=>({});case`addListener`:return u?_:h;case`removeListener`:return g;default:return m(t)}}});return r[e]=v,l.set(e,{name:e,proxy:v,platforms:new Set([...Object.keys(a),...u?[c]:[]])}),v},n.Exception=s0,n.DEBUG=!!n.DEBUG,n.isLoggingEnabled=!!n.isLoggingEnabled,n},u0=(e=>e.Capacitor=l0(e))(typeof globalThis<`u`?globalThis:typeof self<`u`?self:typeof window<`u`?window:typeof global<`u`?global:{}),d0=u0.registerPlugin,f0=class{constructor(){this.listeners={},this.retainedEventArguments={},this.windowListeners={}}addListener(e,t){let n=!1;this.listeners[e]||(this.listeners[e]=[],n=!0),this.listeners[e].push(t);let r=this.windowListeners[e];return r&&!r.registered&&this.addWindowListener(r),n&&this.sendRetainedArgumentsForEvent(e),Promise.resolve({remove:async()=>this.removeListener(e,t)})}async removeAllListeners(){this.listeners={};for(let e in this.windowListeners)this.removeWindowListener(this.windowListeners[e]);this.windowListeners={}}notifyListeners(e,t,n){let r=this.listeners[e];if(r)r.forEach(e=>e(t));else if(n){let n=this.retainedEventArguments[e];n||=[],n.push(t),this.retainedEventArguments[e]=n}}hasListeners(e){return!!this.listeners[e]?.length}registerWindowListener(e,t){this.windowListeners[t]={registered:!1,windowEventName:e,pluginEventName:t,handler:e=>{this.notifyListeners(t,e)}}}unimplemented(e=`not implemented`){return new u0.Exception(e,o0.Unimplemented)}unavailable(e=`not available`){return new u0.Exception(e,o0.Unavailable)}async removeListener(e,t){let n=this.listeners[e];if(!n)return;let r=n.indexOf(t);r!==-1&&this.listeners[e].splice(r,1),this.listeners[e].length||this.removeWindowListener(this.windowListeners[e])}addWindowListener(e){window.addEventListener(e.windowEventName,e.handler),e.registered=!0}removeWindowListener(e){e&&(window.removeEventListener(e.windowEventName,e.handler),e.registered=!1)}sendRetainedArgumentsForEvent(e){let t=this.retainedEventArguments[e];t&&(delete this.retainedEventArguments[e],t.forEach(t=>{this.notifyListeners(e,t)}))}},p0=e=>encodeURIComponent(e).replace(/%(2[346B]|5E|60|7C)/g,decodeURIComponent).replace(/[()]/g,escape),m0=e=>e.replace(/(%[\dA-F]{2})+/gi,decodeURIComponent),h0=class extends f0{async getCookies(){let e=document.cookie,t={};return e.split(`;`).forEach(e=>{if(e.length<=0)return;let[n,r]=e.replace(/=/,`CAP_COOKIE`).split(`CAP_COOKIE`);n=m0(n).trim(),r=m0(r).trim(),t[n]=r}),t}async setCookie(e){try{let t=p0(e.key),n=p0(e.value),r=e.expires?`; expires=${e.expires.replace(`expires=`,``)}`:``,i=(e.path||`/`).replace(`path=`,``),a=e.url!=null&&e.url.length>0?`domain=${e.url}`:``;document.cookie=`${t}=${n||``}${r}; path=${i}; ${a};`}catch(e){return Promise.reject(e)}}async deleteCookie(e){try{document.cookie=`${e.key}=; Max-Age=0`}catch(e){return Promise.reject(e)}}async clearCookies(){try{let e=document.cookie.split(`;`)||[];for(let t of e)document.cookie=t.replace(/^ +/,``).replace(/=.*/,`=;expires=${new Date().toUTCString()};path=/`)}catch(e){return Promise.reject(e)}}async clearAllCookies(){try{await this.clearCookies()}catch(e){return Promise.reject(e)}}};d0(`CapacitorCookies`,{web:()=>new h0});var g0=async e=>new Promise((t,n)=>{let r=new FileReader;r.onload=()=>{let e=r.result;t(e.indexOf(`,`)>=0?e.split(`,`)[1]:e)},r.onerror=e=>n(e),r.readAsDataURL(e)}),_0=(e={})=>{let t=Object.keys(e);return Object.keys(e).map(e=>e.toLocaleLowerCase()).reduce((n,r,i)=>(n[r]=e[t[i]],n),{})},v0=(e,t=!0)=>e?Object.entries(e).reduce((e,n)=>{let[r,i]=n,a,o;return Array.isArray(i)?(o=``,i.forEach(e=>{a=t?encodeURIComponent(e):e,o+=`${r}=${a}&`}),o.slice(0,-1)):(a=t?encodeURIComponent(i):i,o=`${r}=${a}`),`${e}&${o}`},``).substr(1):null,y0=(e,t={})=>{let n=Object.assign({method:e.method||`GET`,headers:e.headers},t),r=_0(e.headers)[`content-type`]||``;if(typeof e.data==`string`)n.body=e.data;else if(r.includes(`application/x-www-form-urlencoded`)){let t=new URLSearchParams;for(let[n,r]of Object.entries(e.data||{}))t.set(n,r);n.body=t.toString()}else if(r.includes(`multipart/form-data`)||e.data instanceof FormData){let t=new FormData;if(e.data instanceof FormData)e.data.forEach((e,n)=>{t.append(n,e)});else for(let n of Object.keys(e.data))t.append(n,e.data[n]);n.body=t;let r=new Headers(n.headers);r.delete(`content-type`),n.headers=r}else(r.includes(`application/json`)||typeof e.data==`object`)&&(n.body=JSON.stringify(e.data));return n},b0=class extends f0{async request(e){let t=y0(e,e.webFetchExtra),n=v0(e.params,e.shouldEncodeUrlParams),r=n?`${e.url}?${n}`:e.url,i=await fetch(r,t),a=i.headers.get(`content-type`)||``,{responseType:o=`text`}=i.ok?e:{};a.includes(`application/json`)&&(o=`json`);let s,c;switch(o){case`arraybuffer`:case`blob`:c=await i.blob(),s=await g0(c);break;case`json`:s=await i.json();break;default:s=await i.text()}let l={};return i.headers.forEach((e,t)=>{l[t]=e}),{data:s,headers:l,status:i.status,url:i.url}}async get(e){return this.request(Object.assign(Object.assign({},e),{method:`GET`}))}async post(e){return this.request(Object.assign(Object.assign({},e),{method:`POST`}))}async put(e){return this.request(Object.assign(Object.assign({},e),{method:`PUT`}))}async patch(e){return this.request(Object.assign(Object.assign({},e),{method:`PATCH`}))}async delete(e){return this.request(Object.assign(Object.assign({},e),{method:`DELETE`}))}};d0(`CapacitorHttp`,{web:()=>new b0});var x0;(function(e){e.Dark=`DARK`,e.Light=`LIGHT`,e.Default=`DEFAULT`})(x0||={});var S0;(function(e){e.StatusBar=`StatusBar`,e.NavigationBar=`NavigationBar`})(S0||={});var C0=class extends f0{async setStyle(){this.unavailable(`not available for web`)}async getStyle(){throw this.unavailable(`not available for web`)}async setAnimation(){this.unavailable(`not available for web`)}async show(){this.unavailable(`not available for web`)}async hide(){this.unavailable(`not available for web`)}};d0(`SystemBars`,{web:()=>new C0});var w0=s(),T0=(0,W.createContext)(null),E0=()=>(0,W.useContext)(T0)??(typeof document>`u`?null:document.body),D0=()=>(0,W.useContext)(T0)?.parentElement??(typeof document>`u`?null:document),O0=d0(`GameHaptics`),k0=`tens_game_haptics`,A0={taps:`tens_game_haptics_taps`,events:`tens_game_haptics_events`},j0=`button, a[href], summary, input[type="button"], input[type="submit"], input[type="reset"], input[type="checkbox"], input[type="radio"], [role="button"], [role="tab"], [role="switch"], [role="checkbox"], [role="radio"], [role="menuitem"]`,M0,N0=()=>u0.getPlatform()===`ios`&&u0.isPluginAvailable(`GameHaptics`),P0=e=>{try{let t=window.localStorage,n=t.getItem(A0[e]);return n===`on`||n===`off`?n===`on`:t.getItem(k0)!==`off`}catch{return!0}},F0=()=>{document.visibilityState===`visible`&&V0(`tap`)},I0=e=>{if(!e.isTrusted||e.button!==0)return null;let t=e.target?.closest?.(j0);return t&&!t.matches(`:disabled`)&&!t.closest(`[aria-disabled="true"], [inert]`)?t:null},L0=()=>!(!M0||M0.handled),R0=()=>{M0&&(M0.handled=!0)},z0=(e,t=F0)=>{if(!I0(e))return;let n={handled:!1};M0=n,window.setTimeout(()=>{M0===n&&(M0=void 0),!n.handled&&!e.defaultPrevented&&t()},0)},B0=e=>{let[t,n]=(0,W.useState)(!1),[r,i]=(0,W.useState)(()=>P0(`taps`)),[a,o]=(0,W.useState)(()=>P0(`events`));(0,W.useEffect)(()=>{if(!N0())return;let e=!0;return O0.supports().then(t=>{e&&n(t?.supported===!0)}).catch(()=>{}),()=>{e=!1}},[]),(0,W.useEffect)(()=>{if(!t||!r)return;let e=!0,n=t=>z0(t,()=>{e&&F0()});return window.addEventListener(`click`,n,!0),()=>{e=!1,window.removeEventListener(`click`,n,!0)}},[t,r]);let s=(0,W.useRef)(e);return(0,W.useEffect)(()=>{s.current!==e&&(s.current=e,e&&t&&a&&document.visibilityState===`visible`&&(performance.now()-e.at>150||e.sharesTap&&r||V0(`tap`)))},[e,t,a,r]),{supported:t,taps:r,events:a,change:(e,t)=>{e===`taps`?i(!!t):o(!!t);try{window.localStorage.setItem(A0[e],t?`on`:`off`)}catch{}}}},V0=e=>{e&&N0()&&O0.play({pulse:e}).catch(()=>{})},H0=e=>e===`compile`||e===`scaleUp`,U0=jn`
  from { opacity: 0.6; transform: translateY(5px) scale(0.98); }
  to { opacity: 1; transform: translateY(0) scale(1); }
`,W0=jn`
  from { transform: scaleX(0.12); opacity: 0.7; }
  to { transform: scaleX(1); opacity: 1; }
`,G0=q.div`
  bottom: calc(var(--app-main-nav-height, 4.4rem) + env(safe-area-inset-bottom) + 0.8rem);
  display: grid;
  inset-inline: 0;
  justify-items: center;
  padding-inline: 0.75rem;
  pointer-events: none;
  position: fixed;
  z-index: 55;

  ${({$first:e})=>e&&K`
    align-content: center;
    inset-block: 0;
  `}

  ${({$first:e,$kind:t,$phase:n})=>e&&t===`reboot`&&n===0&&K`
    &::before {
      background: rgb(10 9 24 / 24%);
      content: '';
      inset: 0;
      position: fixed;
      z-index: -1;
    }
  `}
`,K0=q.div`
  align-items: center;
  animation: ${U0} ${({$first:e})=>e?`170ms`:`110ms`} ease-out;
  background: ${({theme:e})=>e.color.surfaceRaised};
  border: 1px solid ${({$kind:e,theme:t})=>H0(e)?t.color.good:t.color.accent};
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

  ${({$first:e,theme:t})=>e&&K`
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
`,q0=q.span`
  color: ${({$kind:e,theme:t})=>H0(e)?t.color.good:t.color.accent};
  ${({$first:e})=>e&&K`font-size: 1.5rem; line-height: 1; margin-bottom: 0.2rem;`}
`,J0=q.span`
  background: ${({theme:e})=>e.color.surfaceSunken};
  border-radius: 999px;
  display: block;
  height: 3px;
  margin-top: 0.4rem;
  overflow: hidden;
  width: 7.5rem;

  &::before {
    animation: ${W0} ${({$ms:e})=>e}ms ease-out both;
    background: ${({$kind:e,theme:t})=>H0(e)?t.color.good:t.color.accent};
    content: '';
    display: block;
    height: 100%;
    transform-origin: left;
  }
  @media (prefers-reduced-motion: reduce) { &::before { animation: none; } }
`,Y0={compile:`◈`,scaleUp:`↗`,overclock:`⚡`,purge:`▣`,reformat:`◫`,reboot:`⏻`},X0=e=>{let[t,n]=(0,W.useState)(null),r=D0();return(0,W.useLayoutEffect)(()=>{if(!e)return;let t=()=>{let e=Array.from(r.querySelectorAll(`dialog[open]`)).at(-1);if(!e){n(null);return}let t=e.getBoundingClientRect();if(!t.width||!t.height){n(null);return}let i=Math.max(0,t.left),a=Math.max(0,window.innerWidth-t.right),o=Math.max(0,t.top),s=Math.max(0,window.innerHeight-t.bottom);n(t=>t?.node===e&&t.left===i&&t.right===a&&t.top===o&&t.bottom===s?t:{node:e,left:i,right:a,top:o,bottom:s})},i=new MutationObserver(t);return i.observe(r===document?document.body:r,{subtree:!0,childList:!0,attributes:!0,attributeFilter:[`open`]}),window.addEventListener(`resize`,t),t(),()=>{i.disconnect(),window.removeEventListener(`resize`,t)}},[e,r]),t},Z0=({event:e,haptics:t})=>{let[n,r]=(0,W.useState)(null),i=X0(e),a=(0,W.useRef)(null);(0,W.useLayoutEffect)(()=>{if(!e)return;let t,n=()=>{let i=performance.now();if(document.visibilityState!==`visible`||i>=e.until){r(null);return}let a=Math.max(0,e.beats.findLastIndex(t=>i>=e.at+t.at));r({event:e,phase:a});let o=e.beats[a+1]?.at;t=window.setTimeout(n,Math.max(1,Math.ceil((o==null?e.until:e.at+o)-i)))},i=()=>{window.clearTimeout(t),r(null)},a=()=>{document.visibilityState!==`visible`&&i()};return n(),window.addEventListener(`pagehide`,i),document.addEventListener(`visibilitychange`,a),()=>{window.clearTimeout(t),window.removeEventListener(`pagehide`,i),document.removeEventListener(`visibilitychange`,a)}},[e]);let o=e&&n?.event===e?n.phase:-1,s=o>=0?e.beats[o]:null;if((0,W.useEffect)(()=>{!s||document.visibilityState!==`visible`||performance.now()>=e.until||(a.current?.event!==e||a.current.phase!==o)&&(a.current={event:e,phase:o},t&&performance.now()-(e.at+s.at)<=130&&V0(s.pulse))},[s,e,o,t]),!s)return null;let c=o===e.beats.length-1&&e.delta>0?` · +${Z(e.delta)} ${e.id===`purge`?`PP`:`Kernels`}`:``,l=i&&{left:i.left,right:i.right,top:e.scope?i.top:`auto`,bottom:i.bottom+(e.scope?0:12)},u=(0,Y.jsx)(G0,{style:l??void 0,$first:!!e.scope,$kind:e.id,$phase:o,"data-manual-feedback":e.id,"data-first-manual-feedback":e.scope?`true`:void 0,children:(0,Y.jsxs)(K0,{$first:!!e.scope,$kind:e.id,role:`status`,children:[(0,Y.jsx)(q0,{$kind:e.id,$first:!!e.scope,"aria-hidden":`true`,children:Y0[e.id]}),(0,Y.jsxs)(`span`,{children:[s.text,c]}),e.scope&&(0,Y.jsx)(J0,{$kind:e.id,$ms:(e.beats[o+1]?.at??e.until-e.at)-s.at,"aria-hidden":`true`})]},o)});return i?(0,w0.createPortal)(u,i.node):u},Q0=Symbol(`tier balance feedback`),$0=e=>{if(!e[Q0])return e;let{[Q0]:t,...n}=e;return n},ev=3e3,tv=(e,t,n,r=!1,i=e,a=t,o=`factory`)=>{if(!i||!a||i.resources===a.resources)return t;let s=J.filter(({id:e})=>(i.resources?.[e]??0)===0&&(a.resources?.[e]??0)>0);if(!s.length)return t;let c=e[Q0]?.scope===o?e[Q0]:void 0,l={...c?.lastRefill},u=!1;for(let{id:e}of s)n-(l[e]??-1/0)>=ev&&(u=!0),l[e]=n;return{...t,[Q0]:{scope:o,lastRefill:l,cue:u?{at:n,sharesTap:r}:c?.cue}}},nv=Symbol(`manual game feedback`),rv=e=>{if(!e[nv])return e;let{[nv]:t,...n}=e;return n},iv={compile:[{at:0,text:`Data Stream online`,pulse:`light`}],scaleUp:[{at:0,text:`Scale Up complete`,pulse:`medium`}],overclock:[{at:0,text:`Overclock engaged`,pulse:`medium`},{at:100,text:`Production resumed`,pulse:`light`}],purge:[{at:0,text:`Factory cleared`,pulse:`medium`},{at:170,text:`Purge Points awarded`,pulse:`light`}],reformat:[{at:0,text:`Foundry reformatted`,pulse:`heavy`}],reboot:[{at:0,text:`Restarting the system`,pulse:`heavy`},{at:200,text:`New era online`,pulse:`light`}]},av={compile:{duration:780,scope:`compile`,beats:[{at:0,text:`Data Stream starting`,pulse:`light`},{at:285,text:`Data Stream online`}]},purge:{duration:900,scope:`factory`,beats:[{at:0,text:`Factory cleared`,pulse:`medium`},{at:410,text:`Purge Points awarded`,pulse:`light`}]},reboot:{duration:1450,scope:`reboot`,beats:[{at:0,text:`Restarting the system`,pulse:`heavy`},{at:750,text:`New era online`,pulse:`light`}]}},ov=e=>Math.max(e.purge?.count??0,e.achievements?.counters?.purges??0),sv=(e,t)=>{switch(e){case`compile`:return!t.intro?.mainGameUnlocked&&!t.achievements?.earned?.itCompiles&&!(t.achievements?.counters?.reformats>0);case`purge`:return ov(t)===0&&(t.era?.count??0)===0;case`reboot`:return(t.era?.count??0)===0;default:return!1}},cv=(e,t)=>{switch(e){case`purge`:return t.autoPurge!=null&&t.autoPurgeEnabled!==!1;case`overclock`:return!!t.autoOverclock&&t.autoOverclockEnabled!==!1;case`scaleUp`:return!!t.autoScaleUp&&t.autoScaleUpEnabled!==!1;default:return!1}},lv=(e,t,{at:n,visible:r,reducedMotion:i})=>a=>{let o=t(a);if(o===a||!r||!iv[e]||cv(e,a)||e===`purge`&&a.challenges?.active)return o;let s=a[nv];if(s&&n<s.until&&s.scope)return{...o,[nv]:s};let c=(!i&&sv(e,a)?av[e]:void 0)??{duration:i?500:450,beats:i?[{...iv[e].at(-1),at:0,pulse:iv[e][0].pulse}]:iv[e]},l=n+c.duration;return{...o,[nv]:{id:e,at:n,until:l,beats:c.beats,scope:c.scope,reducedMotion:i,delta:e===`purge`?Math.max(0,(o.purge?.points??0)-(a.purge?.points??0)):e===`reboot`?Math.max(0,(o.eons?.balance??0)-(a.eons?.balance??0)):null}}},uv=(e,t,n)=>{let r=e[nv];return!n||!r||t>=r.until?null:r.scope??null},dv=5350,fv=800,pv={leave:1300,arrive:2030},mv=[{leave:pv.arrive+1020,arrive:pv.arrive+1450},{leave:pv.arrive+1590,arrive:pv.arrive+2020},{leave:pv.arrive+2160,arrive:pv.arrive+2590}],hv=e=>`${(e/dv*100).toFixed(6)}%`,gv=(e,t)=>`${hv(e)} { ${t} }`,_v=(e,t,n=!1)=>gv(e,`transform: scaleX(${t});${n?` animation-timing-function: linear;`:``}`),vv=e=>jn`
  0%, 100% { inset-inline-start: 0; opacity: 0; }
  ${e.map(({leave:e,arrive:t})=>[gv(e-1,`inset-inline-start: 0; opacity: 0;`),gv(e,`inset-inline-start: 0; opacity: 1;`),gv(t,`inset-inline-start: calc(100% - 0.5625rem); opacity: 1;`),gv(t+1,`inset-inline-start: calc(100% - 0.5625rem); opacity: 0;`)].join(`
`)).join(`
`)}
`,yv=vv([pv]),bv=vv(mv),xv=jn`
  ${_v(0,0,!0)}
  ${_v(fv,1)}
  ${_v(pv.leave,0)}
  ${_v(pv.arrive+250,0,!0)}
  ${_v(pv.arrive+800,1)}
  ${_v(dv,1)}
`,Sv=jn`
  ${_v(0,0)}
  ${_v(pv.arrive,1)}
  ${_v(dv,1)}
`,Cv=jn`
  0% { opacity: 0; }
  ${gv(pv.arrive,`opacity: 1;`)}
  100% { opacity: 1; }
`,wv=[.75,.57,.4,.23],Tv=[0,.18,.35,.52],Ev=(e,t)=>jn`
  ${_v(0,t[0])}
  ${mv.map((n,r)=>_v(n[e],t[r+1])).join(`
`)}
  ${_v(dv,t.at(-1))}
`,Dv=Ev(`leave`,wv),Ov=Ev(`arrive`,Tv),kv=q.figure`
  background: ${e=>e.theme.color.surface};
  border: 1px solid ${e=>e.theme.color.border};
  border-radius: ${e=>e.theme.radius.lg};
  color: ${e=>e.theme.color.text};
  margin: 0;
  padding: 0.75rem;
`,Av=q.figcaption`
  align-items: center;
  display: flex;
  flex-wrap: wrap;
  gap: 0.375rem;
  justify-content: space-between;
  margin-bottom: 0.1875rem;

  > span {
    font: 700 0.9375rem/1.15 ${e=>e.theme.font.display};
  }
`,jv=q.button`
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
`,Mv=q.div`
  --flow-delay: ${e=>e.$firstDisk?`-${fv}ms`:`0ms`};
  --flow-color: ${e=>e.$cache?e.theme.color.accent:e.theme.color.good};

  & + & {
    border-top: 1px solid ${e=>e.theme.color.border};
    margin-top: 0.625rem;
    padding-top: 0.625rem;
  }
`,Nv=q.div`
  align-items: center;
  display: grid;
  gap: 0.4375rem;
  grid-template-columns: minmax(0, 1fr) minmax(1.5rem, 0.45fr) minmax(0, 1fr);
`,Pv=q.div`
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
`,Fv=q.span`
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
      animation: ${e=>e.$cache?e.$source?Dv:Ov:e.$source?xv:Sv}
        ${dv}ms steps(1, end) var(--flow-delay) both;
    }
  }
`,Iv=q.span`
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
      animation: ${e=>e.$cache?bv:yv} ${dv}ms linear var(--flow-delay) both;
    }
  }
`,Lv=q.span`
  border-bottom: 1px solid currentColor;
  border-inline-end: 1px solid currentColor;
  height: 0.375rem;
  transform: rotate(-45deg);
  width: 0.375rem;

  [dir='rtl'] & { transform: rotate(45deg); }
`,Rv=q.span`
  @media (prefers-reduced-motion: no-preference) {
    animation: ${Cv} ${dv}ms steps(1, end) var(--flow-delay) both;
  }
`,zv=q.p`
  color: ${e=>e.theme.color.textMuted};
  font-size: 0.75rem;
  line-height: 1.4;
  && { margin: 0.375rem 0 0; }
`,Bv=({from:e,to:t,rule:n,fromIcon:r,firstDisk:i=!1,cacheRoute:a=!1})=>(0,Y.jsxs)(Mv,{$firstDisk:i,$cache:a,"data-funding-route":a?`cache`:`disk`,children:[(0,Y.jsxs)(Nv,{children:[(0,Y.jsxs)(Pv,{children:[(0,Y.jsxs)(`strong`,{children:[(0,Y.jsxs)(`span`,{"aria-hidden":`true`,children:[r,` `]}),e]}),(0,Y.jsx)(Fv,{"aria-hidden":`true`,"data-funding-source":!0,$source:!0,$cache:a,style:{"--level-fill":a?wv.at(-1):1}})]}),(0,Y.jsx)(Iv,{"aria-hidden":`true`,"data-funding-track":!0,$cache:a,children:(0,Y.jsx)(Lv,{})}),(0,Y.jsxs)(Pv,{children:[(0,Y.jsxs)(`strong`,{children:[a?(0,Y.jsx)(`span`,{"aria-hidden":`true`,children:`+ `}):(0,Y.jsx)(Rv,{"aria-hidden":`true`,children:`✓ `}),t]}),(0,Y.jsx)(Fv,{"aria-hidden":`true`,"data-funding-destination":!0,$cache:a,style:{"--level-fill":a?Tv.at(-1):1}})]})]}),(0,Y.jsx)(zv,{children:n})]});function Vv({firstDisk:e=!1}){let t=(0,W.useId)(),[n,r]=(0,W.useState)(0);return(0,Y.jsxs)(kv,{"aria-labelledby":t,children:[(0,Y.jsxs)(Av,{children:[(0,Y.jsx)(`span`,{id:t,children:e?`First disk → Byte Factory`:`Storage → Factory`}),(0,Y.jsxs)(jv,{"aria-label":`Replay Factory funding animation`,onClick:()=>r(e=>e+1),type:`button`,children:[(0,Y.jsx)(`span`,{"aria-hidden":`true`,children:`↻ `}),`Replay`]})]}),(0,Y.jsxs)(`div`,{children:[(0,Y.jsx)(Bv,{firstDisk:e,from:e?`Completed disk`:`Disk`,fromIcon:`💾`,to:e?`Byte Factory`:`Matching level`,rule:e?`Full disks can build Factory levels automatically.`:`Fills, completes the matching untouched level, then refills.`}),!e&&(0,Y.jsx)(Bv,{cacheRoute:!0,from:`Read Cache`,fromIcon:`▤`,to:`Level 1 units`,rule:`No disk ready? Cache adds units to Level 1 as it can afford them.`})]},n)]})}var Hv=q.div`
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
`,Uv=q.span`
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
`,Wv=q.header`
  margin-block: 1.75rem 1.375rem;
`,Gv=q.h2`
  font: 700 clamp(1.875rem, 9.75vw, 2.375rem)/1.04 ${({theme:e})=>e.font.display};
  letter-spacing: -0.036em;
  margin: 0 0 0.75rem;
  outline: none;
`,Kv=q.p`
  color: ${({theme:e})=>e.color.textMuted};
  font-size: 0.875rem;
  line-height: 1.5;
  margin: 0;
`,qv=q.article`
  background: ${({theme:e})=>e.color.surface};
  border: 1px solid ${({theme:e})=>e.color.border};
  border-radius: ${({theme:e})=>e.radius.lg};
  padding: 0.8125rem 0.75rem;
`,Jv=q.span`
  background: ${({theme:e})=>e.color.surfaceSunken};
  border-radius: ${({theme:e})=>e.radius.md};
  display: grid;
  font-size: 1.1875rem;
  height: 2.375rem;
  place-items: center;
  width: 2.375rem;
`,Yv=q.footer`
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
`,Xv=q.div`
  display: grid;
  gap: 0.75rem;
`,Zv=q(Uv)`
  justify-self: start;
`,Qv=q(Wv)`
  margin: 0;
`,$v=q(Gv)`
  font-size: clamp(1.375rem, 6.5vw, 1.875rem);
  margin-block-end: 0.375rem;
`,ey=q(Yv)`
  display: grid;
  gap: 0.5rem;
  margin: 0;
  padding: 0;
`,ty=({copyId:e,heading:t,onAcknowledge:n,purchase:r,title:i,titleId:a})=>(0,Y.jsxs)(Xv,{children:[(0,Y.jsx)(Zv,{children:`First disk complete`}),(0,Y.jsxs)(Qv,{children:[(0,Y.jsx)($v,{id:a,ref:t,tabIndex:-1,children:i}),(0,Y.jsx)(Kv,{id:e,children:`Your disk unlocked the Factory. KB units make Bytes for your next buy.`})]}),(0,Y.jsx)(Vv,{firstDisk:!0}),(0,Y.jsxs)(ey,{children:[r&&(0,Y.jsxs)(ia,{disabled:!r.canBuy,onClick:r.onBuy,type:`button`,variant:`primary`,children:[`Buy 1 KB unit · `,r.cost]}),(0,Y.jsxs)(ia,{onClick:n,type:`button`,variant:r?.canBuy?`ghost`:`primary`,children:[`Open Byte Factory `,(0,Y.jsx)(`span`,{"aria-hidden":`true`,children:`→`})]})]})]}),ny=q(Uv)`
  background: color-mix(in srgb, ${({theme:e})=>e.color.accent} 8%, ${({theme:e})=>e.color.surface});
  border-color: color-mix(in srgb, ${({theme:e})=>e.color.accent} 25%, ${({theme:e})=>e.color.border});
  color: ${({theme:e})=>e.color.accent};
`,ry=q(Gv)`
  margin-top: 0.75rem;
  overflow-wrap: anywhere;
`,iy=q.div`
  display: grid;
  gap: 0.5625rem;
`,ay=q.p`
  background: ${({theme:e})=>e.color.surfaceSunken};
  border-inline-start: 2px solid ${({theme:e})=>e.color.accent};
  color: ${({theme:e})=>e.color.text};
  font: 0.8rem/1.5 ${({theme:e})=>e.font.mono};
  margin: 0;
  overflow-wrap: anywhere;
  white-space: pre-line;
`,oy=q(qv)`
  background: ${({theme:e})=>e.color.surfaceSunken};

  p { padding-inline-start: 0.625rem; }
`,sy=({body:e,copyId:t,finishLabel:n,heading:r,icon:i,index:a,onAction:o,openingFinale:s,title:c,titleId:l,total:u})=>{let d=s?`Continue`:a===u-1?n:`Next`;return(0,Y.jsxs)(Hv,{children:[(0,Y.jsx)(ny,{children:`The Last Bit`}),(0,Y.jsxs)(Wv,{children:[(0,Y.jsx)(Jv,{"aria-hidden":`true`,children:i}),(0,Y.jsx)(ry,{id:l,ref:r,tabIndex:-1,children:c})]}),(0,Y.jsx)(iy,{id:t,children:e.split(`

`).map((e,t)=>e.includes(`
`)?(0,Y.jsx)(oy,{children:(0,Y.jsx)(ay,{children:e})},t):(0,Y.jsx)(qv,{children:(0,Y.jsx)(Kv,{children:e})},t))}),(0,Y.jsxs)(Yv,{children:[(0,Y.jsxs)(ia,{onClick:o,"aria-label":d,type:`button`,variant:`primary`,children:[d,` `,(0,Y.jsx)(`span`,{"aria-hidden":`true`,children:`→`})]}),(s||u>1)&&(0,Y.jsx)(`small`,{children:s?`Final scene`:`Scene ${a+1} of ${u}`})]})]})},cy=jn`
  0% { inset-inline-start: 0; opacity: 0; }
  15%, 85% { opacity: 1; }
  100% { inset-inline-start: calc(100% - 0.375rem); opacity: 0; }
`,ly=jn`
  0%, 100% { box-shadow: none; }
  25% { box-shadow: inset 0 0 0 1px var(--guide-signal); }
`,uy=jn`
  from { transform: scaleX(0); }
  to { transform: scaleX(var(--guide-fill)); }
`,dy=q.div`
  background: ${e=>e.theme.color.surface};
  border: 1px solid ${e=>e.theme.color.border};
  border-radius: ${e=>e.theme.radius.lg};
  margin-top: 0.75rem;
  overflow: hidden;
  padding: 0.5rem;
  --guide-signal: ${e=>e.theme.color.accent};
`,fy=q.div`
  display: flex;
  justify-content: flex-end;
`,py=q.button`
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
`,my=q.div`
  display: grid;
  gap: 0.5rem;
`,hy=q.div`
  display: grid;
  gap: ${e=>e.$choices?`0.375rem`:0};
  grid-template-columns: ${e=>e.$choices?`repeat(${e.$count}, minmax(0, 1fr))`:Array.from({length:e.$count*2-1},(e,t)=>t%2?`clamp(0.75rem, 5vw, 2rem)`:`minmax(0, 1fr)`).join(` `)};
`,gy=q.div`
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
    animation: ${ly} 0.55s ease-out var(--guide-beat) both;
  }
`,_y=q.span`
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
    &::before { animation: ${uy} 0.35s ease-out var(--guide-beat) both; }
  }
`,vy=q.span`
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
    &::after { animation: ${cy} 0.5s linear var(--guide-beat) both; }
  }
`,yy=630,by=500;function xy({rows:e}){let[t,n]=(0,W.useState)(0);return(0,Y.jsxs)(dy,{"data-mechanic-visual":!0,children:[(0,Y.jsx)(fy,{children:(0,Y.jsxs)(py,{type:`button`,"aria-label":`Replay mechanic animation`,onClick:()=>n(e=>e+1),children:[(0,Y.jsx)(`span`,{"aria-hidden":`true`,children:`↻ `}),`Replay`]})}),(0,Y.jsx)(my,{"aria-hidden":`true`,children:e.map(({nodes:e,choices:t},n)=>(0,Y.jsx)(hy,{$choices:t,$count:e.length,children:e.flatMap(({icon:e,title:r,detail:i,fill:a},o)=>{let s=250+n*300+(t?0:o*yy),c=(0,Y.jsxs)(gy,{style:{"--guide-beat":`${s}ms`},children:[(0,Y.jsx)(`span`,{children:e}),(0,Y.jsx)(`strong`,{children:r}),i&&(0,Y.jsx)(`small`,{children:i}),a!=null&&(0,Y.jsx)(_y,{style:{"--guide-fill":a}})]},r);return o&&!t?[(0,Y.jsx)(vy,{style:{"--guide-beat":`${s-by}ms`},children:`→`},`link-${r}`),c]:[c]})},n))},t)]})}var Sy=`🏷️`,Cy=Object.freeze([`⬡`,`🔋`,`🧩`,`🕸️`,`▦`,`🧵`,`☁️`,`🏢`,`🖥️`,`👑`]),wy={burst:{icon:`💥`,label:`Turbo`},standard:{icon:`⏱️`,label:`Balanced`},sustain:{icon:`🍃`,label:`Eco`}},Ty=e=>yu(e).replace(/ 0[ms]$/,``),Ey=(e,t=`symbol`)=>e<=1?J[0][t]:`${J[0][t]}–${J[Math.min(e,J.length)-1][t]}`,Dy=q(ia)`
  font-size: 0.78em;
  padding: 0.35em 0.6em;
  flex: 0 0 auto;
`,Oy=q.div`
  display: flex;
  align-items: stretch;
  gap: ${e=>e.theme.space.xs};
  width: 100%;
`,ky=`2.8em`,Ay=q(Dy)`
  flex: 0 0 ${ky};
  width: ${ky};
  min-width: 0;
  padding-left: 0;
  padding-right: 0;
`,jy=q.span`
  font-size: 0.78em; /* same em as CompactButton, so the widths match */
  flex: 0 0 ${ky};
  width: ${ky};
`,My=q.div`
  display: flex;
  flex-direction: column;
  gap: ${e=>e.theme.space.xs};
  width: 100%;
`,Ny=q.div`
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
`,Py=q.span`
  color: ${e=>e.theme.color.textMuted};
  text-align: left;
  white-space: nowrap;
`,Fy=q.span`
  font-weight: 700;
  min-width: 0;
  overflow: hidden;
  text-align: center;
  text-overflow: ellipsis;
  white-space: nowrap;
`,Iy=q.span`
  color: ${e=>e.theme.color.textMuted};
  text-align: right;
  white-space: nowrap;
`,Ly=q.div`
  display: flex;
  flex-direction: column;
  gap: ${e=>e.theme.space.xs};
  width: 100%;
`,Ry=e=>{let t=[];for(let n of e){let e=t[t.length-1];e&&e.tierIndex===n?e.count+=1:t.push({tierIndex:n,count:1})}return t},zy=({lane:e,state:t,actions:n})=>{let{type:r,queue:i,remainingSeconds:a}=e,o=wy[r]??{icon:`⚡`,label:r},s=Kg(r,i[0]),c=Gg(r,i[0]),l=Ry(i),u=l.length-1;return(0,Y.jsx)(My,{role:`group`,"aria-label":`${o.label} boost controls`,children:l.map((e,i)=>{let l=i>0,d=e.count*s,f=l?d:a+(e.count-1)*s,p=d>0?Math.min(100,f/d*100):0,m=Ey(e.tierIndex);return(0,Y.jsxs)(Oy,{children:[i===u?o_(t,r)?(0,Y.jsx)(Ay,{"aria-label":`pop one queued ${o.label} compute boost`,onClick:()=>n.reclaimComputeBoost(r),title:`Pop: refund the last queued boost`,type:`button`,variant:`neutral`,children:(0,Y.jsx)(ca,{children:`↩`})}):(0,Y.jsx)(Ay,{"aria-label":`forfeit the ${o.label} compute boost with no refund`,disabled:!c_(t,r),onClick:()=>{window.confirm(`Forfeit the ${o.label} boost with no refund?`)&&n.forfeitComputeBoost(r)},title:`Forfeit: end the boost now with no refund — asks for confirmation`,type:`button`,variant:`danger`,children:(0,Y.jsx)(ca,{children:`✕`})}):(0,Y.jsx)(jy,{"aria-hidden":`true`}),(0,Y.jsxs)(Ny,{"aria-label":l?`queued ${o.label} compute boost ${m}`:`active ${o.label} compute boost`,$fill:p,$waiting:l,title:`${o.label} boost ${l?`queued`:`active`}: ×${c} production on ${Ey(e.tierIndex,`name`)}, ${yu(f)}${l?` once it starts`:` left`}`,children:[(0,Y.jsx)(Py,{children:`${e.count}x`}),(0,Y.jsx)(Fy,{children:`${m} ${o.icon} ×${c}`}),(0,Y.jsx)(Iy,{children:yu(f)})]}),i===0?(0,Y.jsx)(Ay,{"aria-label":`stack the ${o.label} compute boost`,disabled:!i_(t,r),onClick:()=>n.stackComputeBoost(r),title:`Queue another ${Ty(s)} ${o.label} boost — up to 10x`,type:`button`,variant:`prestige`,children:(0,Y.jsx)(ca,{children:`+`})}):(0,Y.jsx)(jy,{"aria-hidden":`true`})]},`${e.tierIndex}-${i}`)})})},By=({state:e,actions:t,tierIndex:n})=>{let r=Jg(e.intro??{}).filter(e=>n==null||e.queue[0]===n);return r.length===0?null:(0,Y.jsx)(Ly,{role:`group`,"aria-label":`active boost controls`,children:r.map(n=>(0,Y.jsx)(zy,{lane:n,state:e,actions:t},n.type))})},$=(e,t,n,r)=>({icon:e,title:t,detail:n,fill:r}),Vy=(...e)=>({nodes:e}),Hy=(...e)=>({choices:!0,nodes:e}),Uy=(...e)=>e,Wy=e=>{let{icon:t,label:n}=wy[e],{multiplier:r,durationSeconds:i}=Yr[e];return $(t,n,`×${r} · ${Ty(i)}`)},Gy={byteFoundry:[Uy(Vy($(`01`,`8 bits`),$(`🔥`,`Compile`),$(`▤`,`Data Stream`,`Fills on its own`,.85))),Uy(Vy($(`▤`,`Data Stream`,`Bits drawn as it runs`,.65),$(`⚙`,`Upgrade`,`No up-front cost`,1)),Hy($(`▣`,`Capacity`,`Stores more`),$(`📶`,`Bitrate`,`Fills faster`)))],storage:[Uy(Vy($(`▤`,`Staging`,`Pool data`,.65),$(`⚙`,`Build Disk`,`Uses pool data`,1),$(`💾`,`First disk`,`Fills on its own`,1))),Uy(Hy($(`👆`,`Ping pool`,`Faster transfers`,.85),$(`💾`,`Tap empty disk`,`Fill this one first`,1)))],poolSpeed:[Uy(Hy($(`🔗`,`Follow Data Stream`),$(`🎚`,`Set pool speed`)),Vy($(`⚡`,`At higher speed`,`Fast start`,.72),$(`🐢`,`Near full`,`Slower finish`,1)))],accelerate:[Uy(Vy($(`01`,`Factory Bytes`),$(`⚡`,`Accelerate`),$(`▥`,`All Factory tiers`,`Produce faster`,.9)))],scaleUp:[Uy(Vy($(`✓`,`Required levels`,`See the Scale Up card`,1),$(`↻`,`Scale Up`,`Factory restarts`),$(`📈`,`×2 production`,`Next tier, if available`,.85)))],overclock:[Uy(Vy($(`✓`,`Final tier levels`,`Complete the target`,1),$(`↻`,`Overclock`,`Factory restarts`),$(`⚡`,`Accelerate`,`Stronger future buys`,.92)))],power:[Uy(Vy($(`💧`,`Data Lake`,`Stored data`,.8),$(Cy[0],`Cells`,`First Power unit`),$(`⚡`,`Boost or charge`,`Spend or tier up`))),Uy(Vy($(Cy[0],`8 matching units`),$(`🔌`,`Charge up`),$(Cy[1],`Next tier`)),Vy($(`⚙`,`Build Charger`),$(`🤖`,`Auto-charge`,`Firmware → Automation`)))],boosts:[Uy(Hy(Wy(`burst`),Wy(`standard`),Wy(`sustain`)),Vy($(`🔋`,`Higher Power tiers`),$(`▥`,`Wider coverage`,`Factory and Foundry`)))],dataLakes:[Uy(Vy($(`💾`,`First pool disk`),$(`💧`,`Data Lake`,`Small disks combine`,.75),$(Sy,`Tap price`,`Stored data → Power`,1)))],tapeDrives:[Uy(Vy($(`▥`,`350 staged`,`1,000-unit bar`,.35),$(Sy,`Booster costs 345`),$(`▥`,`5 stays staged`)),Vy($(`📼`,`Tape Drives`),$(`✓`,`Still whole`,`Separate from staging`)))],googol:[Uy(Vy($(`10¹⁰⁰`,`Googol`,`Reach the target`,1),$(`💿`,`Purge opens`),$(`🏁`,`Milestones`,`See the next goal`)))],prestigeLadder:[Uy(Hy($(`📈`,`Scale Up`,`Production + tier`),$(`⚡`,`Overclock`,`Stronger Accelerate`),$(`💿`,`Purge`,`Points for upgrades`)))],purge:[Uy(Vy($(`▥`,`Factory`,`Restarts`),$(`💿`,`Purge`,`You choose when`),$(`✦`,`Purge Points`,`Lasting Firmware upgrades`)),Vy($(`🔥`,`Foundry`),$(`✓`,`Keeps producing`,void 0,.8)))],firmware:[Uy(Vy($(`✦`,`1 PP`),$(`🔧`,`Firmware → Prestige`),$(`⚡`,`Speed bonus`,`Grows with Purges`,.85)))],autobuyerJumpStart:[Uy(Vy($(`🤖`,`Autobuyer on`,`Tier not bought yet`),$(`⚡`,`First generator`,`As soon as you can afford it`),$(`◷`,`Next buy`,`Normal wait`)))],scaleUpHeadStart:[Uy(Vy($(`✦`,`30 PP`,`First upgrade`),$(`↻`,`Next Factory run`,`Current run unchanged`),$(`⏩`,`1 Scale Up done`,`Production bonus included`)))],purgeDividend:[Uy(Vy($(`💿`,`Best Purge rate`,`PP per second`),$(`🔧`,`Purge Dividend`,`16 Purges → free 10%`),$(`✦`,`Earn PP`,`Every shortest-Purge interval`)),Vy($(`◷`,`Shorter interval`),$(`✦`,`Whole PP only`,`Rounded down`)))],tierAutobuyers:[Uy(Vy($(`💿`,`Purge milestones`),$(`🤖`,`Autobuyers`,`Firmware → Automation`)),Vy($(`🏁`,`Factory challenges`),$(`⚡`,`Autobuyer upgrades`,`Faster buys`,.9)))],buyMax:[Uy(Vy($(`🔧`,`Firmware → Prestige`),$(`🛒`,`Purchasing → Buy max`,`All affordable levels`,1)),Vy($(`01`,`Bits mode`),$(`＋`,`One unit per Buy`)))],factoryChallenges:[Uy(Vy($(`↻`,`Restart Factory`,`A special rule`),$(`🏁`,`Beat the goal`,void 0,1),$(`⚡`,`Autobuyer speed upgrade`)))],trials:[Uy(Hy($(`◷`,`Daily`),$(`◴`,`Weekly`),$(`◉`,`Monthly`)),Vy($(`🏁`,`Play alongside main game`),$(`🏆`,`Win rewards`),$(`🔥`,`Daily streak`,`Speed bonus`)))],compute:[Uy(Vy($(`✦`,`100 PP opens Compute`),$(`▤`,`Compute tiers`,`Make Flops`,.8),$(`📈`,`Factory boost`)))],sleep:[Uy(Vy($(`💤`,`Away`),$(`◷`,`Catch up on return`,`${ci*100}% for longer absences`,ci),$(`🔧`,`Sleep mode cap`,`Firmware → More time`)))],achievements:[Uy(Vy($(`◎`,`Reach a goal`,void 0,.85),$(`⭐`,`Earn stars`),$(`🎁`,`Some give bonuses`,`More groups unlock`)))],reboot:[Uy(Vy($(`◈`,`Current era`),$(`⏻`,`Start a new era`,`Only when you confirm`),$(`✦`,`Kernels`,`Upgrades survive Reboots`)))],rewardedAds:[Uy(Hy($(`▶`,`Watch if offered`,`100% Sleep progress`,1),$(`☑`,`Ad-free: tap`,`100% Sleep progress`,1),$(`→`,`Leave as-is`,`${ci*100}% Sleep progress`,ci)))],store:[Uy(Hy($(`🧪`,`Sandbox`),$(`💤`,`Sleep mode`),$(`♡`,`About → Support TENS`)),Vy($(`☑`,`Already purchased?`),$(`↻`,`Settings → Restore purchases`)))],cloudSave:[Uy(Vy($(`☁`,`Cloud backup`,`Sign in & upload`),$(`📱`,`Another device`,`Sign in & restore`),$(`✓`,`Continue your progress`)))]},Ky=q.dialog`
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

  ${({$full:e,$chapter:t,theme:n})=>e&&K`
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

  ${({$factoryChain:e})=>e&&K`
    box-sizing: border-box;
    height: fit-content;
    inset: env(safe-area-inset-top) env(safe-area-inset-right) env(safe-area-inset-bottom) env(safe-area-inset-left);
    margin: auto;
  `}

  &::backdrop {
    background: color-mix(in srgb, ${({theme:e})=>e.color.page} 68%, transparent);
  }
`,qy=q.div`
  margin: auto;
  max-width: 36rem;
  padding: calc(clamp(1.5rem, 6vh, 4rem) + env(safe-area-inset-top))
    calc(1.25rem + env(safe-area-inset-right))
    calc(1.5rem + env(safe-area-inset-bottom))
    calc(1.25rem + env(safe-area-inset-left));
  width: 100%;
`,Jy=q.div`
  color: ${({theme:e})=>e.color.textMuted};
  font-family: ${({theme:e})=>e.font.mono};
  font-size: 0.75rem;
  letter-spacing: 0.12em;
  margin-bottom: 1rem;
  text-transform: uppercase;
`,Yy=q.p`
  background: ${({theme:e})=>e.color.surfaceSunken};
  border-inline-start: 2px solid ${({theme:e})=>e.color.accent};
  color: ${({theme:e})=>e.color.text};
  font: 0.85rem/1.6 ${({theme:e})=>e.font.mono};
  margin: 0;
  overflow-wrap: anywhere;
  padding: 0.55rem 0.8rem;
  white-space: pre-line;
`,Xy=q.div`
  display: grid;
  gap: 0.75rem;
`,Zy=q.span`
  align-items: center;
  background: ${({theme:e})=>e.color.surfaceSunken};
  border-radius: ${({theme:e})=>e.radius.md};
  display: inline-flex;
  font-size: ${({theme:e})=>e.type.scale.lg.size};
  height: 2.5rem;
  justify-content: center;
  width: 2.5rem;
`,Qy=q.h2`
  font-family: ${({theme:e})=>e.font.display};
  font-size: ${({$full:e,theme:t})=>e?`clamp(1.65rem, 6vw, 2.7rem)`:t.type.scale.lg.size};
  margin: ${({theme:e})=>e.space.md} 0 ${({theme:e})=>e.space.xs};
  outline: none;
`,$y=q.p`
  color: ${({theme:e})=>e.color.textMuted};
  line-height: 1.5;
  margin: 0;
`,e2=q.p`
  clip-path: inset(50%);
  height: 1px;
  margin: -1px;
  overflow: hidden;
  position: absolute;
  white-space: nowrap;
  width: 1px;
`,t2=q.div`
  display: flex;
  gap: ${({theme:e})=>e.space.xs};
  margin-top: ${({theme:e})=>e.space.md};
`,n2=q.span`
  background: ${({theme:e,$current:t})=>t?e.color.accent:e.color.border};
  border-radius: ${({theme:e})=>e.radius.pill};
  height: 0.375rem;
  width: ${({$current:e})=>e?`1rem`:`0.375rem`};
`,r2=q.div`
  display: flex;
  flex-wrap: wrap;
  gap: ${({theme:e})=>e.space.xs};
  margin-top: ${({theme:e})=>e.space.md};

  > button:last-child {
    margin-inline-start: auto;
  }
`,i2=({guide:e,factoryPurchase:t,initialIndex:n=0,onAcknowledge:r,onAdvance:i})=>{let a=(0,W.useRef)(null),o=(0,W.useRef)(null),s=(0,W.useId)(),c=(0,W.useId)(),[l,u]=(0,W.useState)(n),{title:d,body:f,icon:p,openingFinale:m}=e.steps[l],h=!!(e.firstRunOnly||m),g=e.layout===`factoryChain`,_=e.presentation===`full`&&!g,v=l===e.steps.length-1,y=Gy[e.id]?.[l];(0,W.useLayoutEffect)(()=>{let e=a.current,t=document.activeElement;return typeof e.showModal==`function`?e.showModal():e.setAttribute(`open`,``),()=>{typeof e.close==`function`?e.close():e.removeAttribute(`open`),t?.isConnected&&(e.contains(document.activeElement)||document.activeElement===document.body)&&t.focus()}},[]),(0,W.useLayoutEffect)(()=>{a.current.scrollTop=0,o.current.focus()},[l]);let b=e=>{if(e.key===`Escape`&&(e.preventDefault(),e.stopPropagation()),e.key!==`Tab`)return;let t=Array.from(a.current.querySelectorAll(`button:not(:disabled)`)).filter(e=>e.getClientRects().length>0),n=t[0],r=t.at(-1);e.shiftKey&&(document.activeElement===n||document.activeElement===o.current)?(e.preventDefault(),r.focus()):!e.shiftKey&&document.activeElement===r&&(e.preventDefault(),n.focus())},x=()=>{let e=l+1;u(e),i?.(e)},S=!g&&!h&&(0,Y.jsxs)(Y.Fragment,{children:[_&&(0,Y.jsx)(Jy,{children:`TENS / Field guide`}),(0,Y.jsx)(Zy,{"aria-hidden":`true`,children:p}),(0,Y.jsx)(Qy,{$full:_,id:s,ref:o,tabIndex:-1,children:d}),y?(0,Y.jsxs)(Y.Fragment,{children:[(0,Y.jsx)(e2,{id:c,children:f}),(0,Y.jsx)(xy,{rows:y},l)]}):_?(0,Y.jsx)(Xy,{id:c,children:f.split(`

`).map((e,t)=>e.includes(`
`)?(0,Y.jsx)(Yy,{children:e},t):(0,Y.jsx)($y,{children:e},t))}):(0,Y.jsx)($y,{id:c,children:f}),e.steps.length>1&&(0,Y.jsx)(t2,{"aria-label":`Step ${l+1} of ${e.steps.length}`,role:`img`,children:e.steps.map((e,t)=>(0,Y.jsx)(n2,{$current:l===t},e.title))}),(0,Y.jsx)(r2,{children:(0,Y.jsx)(ia,{onClick:v?r:x,type:`button`,variant:`primary`,children:v?e.finishLabel??`Got it`:`Next`})})]});return(0,Y.jsx)(Ky,{$chapter:h,$factoryChain:g,$full:_,"aria-describedby":c,"aria-labelledby":s,"aria-modal":`true`,"data-guide-sheet":!0,"data-guide-presentation":_?`full`:`sheet`,onCancel:e=>e.preventDefault(),onKeyDown:b,ref:a,role:`dialog`,children:g?(0,Y.jsx)(ty,{copyId:c,heading:o,onAcknowledge:r,purchase:t,title:d,titleId:s}):h?(0,Y.jsx)(sy,{body:f,copyId:c,heading:o,icon:p,index:l,openingFinale:m,title:d,titleId:s,finishLabel:e.finishLabel,onAction:v?r:x,total:e.steps.length}):_?(0,Y.jsx)(qy,{children:S}):S})},a2={"overview section":null,"byte foundry section":null,"sleep mode section":null,"milestones section":{kind:`googolReached`},"storage section":{kind:`storageUnlocked`},"scale up section":{kind:`scaleUpRevealed`},"accelerate section":{kind:`accelerateUnlocked`},"overclock section":{kind:`anyOf`,conditions:[{kind:`tierPurchased`,tierId:`tier10`},{kind:`achievementEarned`,id:`tier10Bought`}]},"power section":{kind:`anyOf`,conditions:[{kind:`powerPageUnlocked`},{kind:`achievementEarned`,id:`powerUser`}]},"prestige section":{kind:`googolReached`},"prestige ladder section":{kind:`googolReached`},"factory challenges section":{kind:`challengesPageUnlocked`},"tier autobuyers section":{kind:`lifetimePurges`,min:1},"compute flops section":{kind:`computeFlopsPageUnlocked`},"reboot section":{kind:`rebootReached`},"achievements section":{kind:`storageUnlocked`}},o2=`0.47.0`,s2={kind:`always`},c2={kind:`byteCreated`},l2={kind:`lifetimePurges`,min:1};a2[`power section`];var u2=(e,t,n)=>({title:e,body:t,icon:n}),d2={id:`lastBit`,introducedIn:`0.51.0`,updatedIn:`0.51.0`,page:`foundry`,manualSection:`overview section`,priority:1e3,trigger:s2,firstRunOnly:!0,previewOnly:!0,presentation:`full`,finishLabel:`Take the shift`,steps:[u2(`No response`,`The machine had been silent for so long that the night shift stopped logging it as a fault. Then, at 03:17, a light came on behind the glass.

ARCHIVE UNREADABLE
SURVIVORS: 1 BIT

The incident report called this “better than zero.” It was the only part of the report anyone agreed on.`,`📟`),u2(`The smallest possible reply`,`A bit couldn’t tell you who built the machine, what it had been counting, or why someone had left in such a hurry. But the bit was a 1.

Someone, somewhere, had answered yes. The machine had lost the question.`,`01`),u2(`A very small Foundry`,`Under the console sat a workbench labelled BYTE FOUNDRY. Its manual had been stripped for parts. Somebody had pencilled a note on the cover:

If the big machine won’t start, build a smaller machine that will.

Beside it was a single button. The label had worn down to four letters: PING.`,`🔥`),u2(`A note from the night shift`,`Beyond the workbench were ten dark inspection windows. You could just make out a production line behind the first. The others were too far away to see.

A note was stuck to the glass: If a machine further down the line starts up before you’ve built it, don’t panic. It did that to me too.

There was no signature. On the back, someone had written your shift number.`,`▤`),u2(`Awaiting operator`,`The console flickered again.

ESTIMATED REPAIR TIME: OUT OF RANGE
OPERATOR PRESENT. THAT HELPS.

For the first time all night, the machine was waiting for something it couldn’t do by itself.`,`⏻`)]},f2=2,p2={...d2,steps:[u2(`An answer`,`The night shift had stopped logging the silence. Now the console had answered, and nobody was here to hear it but you.

Then the screen went dark again. The workbench beside it stayed lit.`,`📟`),u2(`The workbench`,`Someone had left a note on the workbench: If the big machine won’t start, build a smaller one that will.

There was no signature. On the back, someone had written your shift number.`,`🔥`)]},m2={...u2(`Company at last`,`You took your hand off the button. The counter kept moving.

You turned over the note and wrote beneath your shift number: “It’s still running.”

For the first time all night, you weren’t the only one on shift.`,`◈`),openingFinale:!0},h2=e=>e===f2?p2:d2,g2=(e,t)=>Number.isInteger(e)&&e>=0&&e<h2(t).steps.length,_2=e=>!e?.seen?.lastBit&&(!g2(e?.openingScene,e?.openingVersion)||e.openingScene===0&&e.openingVersion===f2),v2=(e,t)=>{if(t?.id===`lastBit`&&g2(e.guides?.openingScene,e.guides?.openingVersion))return h2(e.guides.openingVersion);if(t?.id===`byteFoundry`&&D2(e,`lastBit`)){let e=u2(`Upgrade the Data Stream`,`Upgrade Capacity stores more bits. Upgrade Bitrate makes them arrive faster. Either upgrade takes your stored bits at once, then new ones until its bar fills.`,`📶`);return{...t,steps:[m2,e]}}return t},y2=`openingPrelude`,b2=[p2,{id:y2,introducedIn:`0.57.0`,updatedIn:`0.57.0`,page:`foundry`,manualSection:`overview section`,priority:1e3,trigger:s2,firstRunOnly:!0,previewOnly:!0,presentation:`full`,finishLabel:`Start`,steps:[u2(`One bit left`,`The Factory has gone quiet, but the Foundry console still responds.

Send a Ping. See what still answers.`,`📟`)]},{id:`byteFoundry`,milestone:`First Compile`,previewOnly:!0,presentation:`full`,introducedIn:`0.9.0`,updatedIn:`0.72.0`,whatsNew:{"0.72.0":`Every Capacity upgrade is now ×10 and costs the Capacity you had, and sizes read in KB and MB. In your first Factory run, Kilobytes make ×10 and Capacity waits for Bitrate.`},page:`foundry`,manualSection:`byte foundry section`,priority:100,trigger:c2,steps:[u2(`Byte Foundry`,`Compile turns your first 8 Bits into a generator. It fills the Data Stream on its own.`,`🔥`),u2(`Upgrade the Data Stream`,`Tap Upgrade Capacity to hold more bits, or Upgrade Bitrate to get them faster. The upgrade takes your stored bits at once, then new ones until its bar fills. After Compile, the generator fills the stream automatically.`,`📶`)]},{id:`storage`,introducedIn:`0.11.0`,updatedIn:`0.72.0`,whatsNew:{"0.72.0":`Your first disk now installs free with one tap.`},page:`foundry`,manualSection:`storage section`,priority:90,steps:[u2(`Storage & Disks`,`Your Data Stream can now feed a Storage Pool, which builds disks. Tap Install 1 KB disk: the first one is free.`,`💾`),u2(`Move data sooner`,`Ping a pool to boost its transfers. Tap an empty disk to prioritize filling it with available data.`,`⚡`)]},{id:`poolSpeed`,introducedIn:`0.49.0`,updatedIn:`0.49.0`,page:`foundry`,manualSection:`storage section`,priority:65,trigger:{kind:`foundrySpeedUnlocked`,min:2},steps:[u2(`Pool speed`,`Open a pool to set its own speed or let it follow the Data Stream. Higher speeds fill the first part faster and the last part slower.`,`⚡`)]},{id:`factory`,milestone:`Byte Factory unlocked`,presentation:`full`,layout:`factoryChain`,introducedIn:`0.1.0`,updatedIn:`0.41.0`,page:`game`,manualSection:`overview section`,priority:100,trigger:{kind:`factoryUnlocked`},steps:[u2(`Foundry feeds the Factory`,`Your first disk brought the Factory back online. The Foundry supplies data; the Factory puts it to work.`,`🏭`)]},{id:`accelerate`,introducedIn:`0.6.0`,updatedIn:`0.57.0`,whatsNew:{"0.57.0":`Accelerate opens at 1,000 B. Its first level costs 1,000 B until Megahertz myth lowers the starting price to 10 B.`},page:`game`,manualSection:`accelerate section`,priority:85,trigger:{kind:`anyOf`,conditions:[{kind:`accelerateUnlocked`},l2]},steps:[u2(`Accelerate`,`Spend Bytes on Accelerate to make every Factory tier deliver more often.`,`⚡`)]},{id:`scaleUp`,introducedIn:`0.5.1`,updatedIn:`0.41.0`,page:`game`,manualSection:`scale up section`,priority:80,steps:[u2(`Scale Up`,`Complete the levels shown on the card to Scale Up. It restarts Factory production, multiplies it by 2, and opens the next tier when one remains.`,`📈`)]},{id:`overclock`,introducedIn:`0.10.0`,updatedIn:`0.41.0`,page:`game`,manualSection:`overclock section`,priority:75,steps:[u2(`Overclock`,`Complete levels of the final tier to Overclock. It restarts the Factory and strengthens future Accelerate purchases.`,`🌐`)]},{id:`power`,milestone:`Power unlocked`,presentation:`full`,introducedIn:`0.10.0`,updatedIn:`0.51.0`,whatsNew:{"0.51.0":`Reformat only resets Power tiers that have unlocked Auto-charge.`},page:`boosters`,manualSection:`power section`,priority:100,steps:[u2(`Power`,`The console shows a new reading. Storage wasn’t only keeping a record; it was charging the machine. Data Lakes turn stored data into Power units, starting with Cells. Spend them on Boosts or charge them into the next tier.`,`⚡`),u2(`Charge up`,`Charge ups use 8 units of the same tier. Build its Charger to unlock Auto-charge, then manage it in Firmware → Automation.`,`🔌`)]},{id:`boosts`,introducedIn:`0.11.0`,updatedIn:`0.70.0`,whatsNew:{"0.59.0":`Auto Boost now runs when you log in: with no Boost running, it starts a 10-hour Eco Boost from your highest automated Power tier.`,"0.70.0":`Sprint rewards store first. Set Default Boost once in Firmware for both overflow rewards and login Auto Boost.`},page:`boosters`,manualSection:`power section`,priority:80,trigger:{kind:`anyOf`,conditions:[{kind:`computeEntityBuilt`,fromIndex:0},{kind:`achievementEarned`,id:`powerUser`}]},steps:[u2(`Boosts`,`Choose Turbo for a short, strong Boost, Eco for a longer one, or Balanced in between. Higher Power tiers can boost more of the Factory and Foundry. For automatic spending, set Default Boost in Firmware → Automation. It starts on Eco.`,`🌟`)]},{id:`dataLakes`,introducedIn:`0.15.1`,updatedIn:`0.36.0`,page:`foundry`,manualSection:`storage section`,priority:70,trigger:{kind:`factoryUnlocked`},steps:[u2(`Data Lakes`,`After building the pool’s first disk, use the lake’s price button to turn stored data into Power units. Smaller lake disks consolidate into larger ones.`,`💧`)]},{id:`tapeDrives`,introducedIn:`0.60.0`,updatedIn:`0.60.0`,page:`foundry`,manualSection:`storage section`,priority:71,trigger:{kind:`tapeDrivesUnlocked`},steps:[u2(`Tape Drives`,`After your first Flush, the smaller disks share a 1,000-unit staging bar. A Booster can spend from that bar before it’s full; a cost of 345 leaves 5 if you have 350. Tape Drives consolidate automatically and spend whole. Larger sizes unlock after 10 and 100 Flushes of the same pool.`,`📼`)]},{id:`googol`,introducedIn:`0.2.0`,updatedIn:`0.42.0`,page:`milestones`,manualSection:`milestones section`,priority:90,steps:[u2(`Go Googol`,`Reaching Googol opens the path to a Purge and permanent upgrades. Check Milestones for the next major goal.`,`🏁`)]},{id:`prestigeLadder`,introducedIn:`0.2.0`,updatedIn:`0.42.0`,page:`milestones`,manualSection:`prestige ladder section`,priority:80,steps:[u2(`Prestige ladder`,`Scale Up, Overclock, and Purge restart different parts of a run. Each trades progress for a lasting boost or new unlock.`,`📈`)]},{id:`purge`,milestone:`Go Googol`,presentation:`full`,introducedIn:`0.2.0`,updatedIn:`0.42.0`,page:`game`,manualSection:`prestige section`,priority:95,steps:[u2(`Purge`,`The console offers to clear the production floor. It doesn’t offer to make the decision for you. A Purge restarts the Factory in exchange for Purge Points, which buy lasting upgrades in Firmware. The Foundry keeps producing. Reading this doesn’t start a Purge.`,`💿`)]},{id:`firmware`,introducedIn:`0.2.0`,updatedIn:`0.43.0`,page:`perks`,manualSection:`prestige section`,priority:100,trigger:l2,steps:[u2(`Firmware & Purge Points`,`Spend Purge Points on lasting upgrades in Firmware → Prestige. The Speed bonus costs 1 PP and grows with your Purge count.`,`🔧`)]},{id:`autobuyerJumpStart`,introducedIn:`0.68.0`,updatedIn:`0.68.0`,page:`perks`,manualSection:`prestige section`,priority:96,trigger:l2,eligible:e=>e.autobuyerJumpStartUnlocked===!0&&!e.challenges?.active&&!e.runLevers&&!e.runPeaks,steps:[u2(`Autobuyer Jump Start`,`An enabled autobuyer buys your first generator in an untouched tier as soon as you can afford it. The next buy waits the full interval. Production ticks stay the same.`,`⚡`)]},{id:`scaleUpHeadStart`,introducedIn:`0.60.0`,updatedIn:`0.60.0`,page:`perks`,manualSection:`prestige section`,priority:96,trigger:l2,eligible:e=>!e.challenges?.active&&((e.purge?.points??0)>=30||(e.scaleUpHeadStartLevel??0)>0),steps:[u2(`Scale Up Head Start`,`Start your next normal Factory run with Scale Ups already done and their production bonuses active. The first costs 30 PP; each further level costs ten times as much. Challenges and Sprints start as usual.`,`⏩`)]},{id:`purgeDividend`,introducedIn:`0.59.0`,updatedIn:`0.70.0`,whatsNew:{"0.61.2":`Your 16th Purge now unlocks level 1 for free. Level 2 costs 100 PP, and later levels cost 100 times more each.`,"0.70.0":`Each payout now rounds down to whole PP. A payout under 1 PP pays nothing.`},page:`perks`,manualSection:`prestige section`,priority:95,trigger:l2,eligible:dc,steps:[u2(`Purge Dividend`,`Your 16th Purge unlocks 10% of your best Purge PP per second for free. Upgrade it in Firmware → Prestige. It pays a portion every time your shortest Purge duration elapses. Payouts round down to whole PP; fractions are discarded.`,`✦`)]},{id:`tierAutobuyers`,introducedIn:`0.3.0`,updatedIn:`0.45.0`,page:`perks`,manualSection:`tier autobuyers section`,priority:85,steps:[u2(`Tier Autobuyers`,`Purge milestones unlock tier autobuyers. Pause or resume them in Firmware → Automation and clear Factory challenges to unlock speed upgrades.`,`🤖`)]},{id:`buyMax`,introducedIn:`0.25.0`,updatedIn:`0.43.0`,page:`perks`,manualSection:`overview section`,priority:80,trigger:{kind:`buyMaxUnlocked`},steps:[u2(`Buy max`,`Turn on Buy max in Firmware → Prestige → Purchasing to buy all affordable levels at once. In Bits mode, Buy still buys one unit.`,`🛒`)]},{id:`factoryChallenges`,introducedIn:`0.35.0`,updatedIn:`0.70.0`,whatsNew:{"0.70.0":`Your first F1 clear has optional contextual help. Open How challenges work for an overview.`,"0.62.0":`Factory Challenges now pause your current Purge. Exit or finish to pick up where you left off.`},page:`challenges`,manualSection:`factory challenges section`,priority:85,steps:[u2(`Factory challenges`,`Factory Challenges run under special rules while your current Purge waits. Beat the goal to unlock speed upgrades for that automation, or exit any time to resume your Purge.`,`🏁`)]},{id:`trials`,introducedIn:`0.35.0`,updatedIn:`0.50.0`,whatsNew:{"0.49.0":`Trial wins now pay rewards and build a streak that speeds up your Factory.`,"0.50.0":`Trials are now Sprints, in the new Arena. Auto-pause is now set per Sprint, in its details.`},page:`arena`,manualSection:`milestones section`,priority:90,trigger:{kind:`dailyChallengesUnlocked`},steps:[u2(`Sprints`,`The Daily, Weekly, and Monthly Sprints run alongside your main game. Win them for rewards, and keep a Daily streak for a speed bonus.`,`🏆`)]},{id:`compute`,introducedIn:`0.14.0`,updatedIn:`0.41.0`,page:`compute`,manualSection:`compute flops section`,priority:90,steps:[u2(`Compute (Flops)`,`Compute opens at 100 PP. Spend PP on Compute tiers to generate Flops and boost Factory production.`,`🖥️`)]},{id:`sleep`,introducedIn:`0.9.1`,updatedIn:`0.68.0`,page:`perks`,manualSection:`sleep mode section`,priority:65,trigger:l2,steps:[u2(`Sleep mode`,`While you’re away, the game catches up at ${ci*100}% speed for longer absences. Upgrade the cap in Firmware to catch up for longer. Sleep achievements count real time away, regardless of the cap.`,`💤`)]},{id:`achievements`,introducedIn:`0.36.0`,updatedIn:`0.59.0`,whatsNew:{"0.59.0":`Kilo-what? now raises every tier’s per-level multiplier from ×1 to ×1.1, and all ten Level power achievements take it to ×1.6.`,"0.49.0":`Each achievement shows ◎ what it takes until you earn it, then 🎁 what it gave. Tap ⓘ for the fine print in the Manual. Ping achievements now reward you: longer-lasting, stronger Pings. A few joke achievements moved to the secret Dark web.`},page:`achievements`,manualSection:`achievements section`,priority:90,availability:`achievements`,steps:[u2(`Achievements`,`Earn stars for reaching goals and pick up bonuses from some achievements. New groups appear as you progress.`,`⭐`)]},{id:`reboot`,milestone:`First Reboot`,milestoneTrigger:{kind:`eraCount`,min:1},presentation:`full`,introducedIn:`0.14.0`,updatedIn:`0.43.0`,page:`hyperscale`,manualSection:`reboot section`,priority:90,steps:[u2(`Reboot & Kernels`,`The machine is ready to start a new era. This time, it knows what to carry forward. A Reboot awards Kernels for upgrades that last across Reboots. You decide when to begin; the guide does not start a Reboot.`,`⏻`)]},{id:`rewardedAds`,introducedIn:`0.29.0`,updatedIn:`0.56.0`,whatsNew:{"0.56.0":`Ad-free players can claim full-speed Sleep mode with one tap and no video. If you don’t tap, you keep 50%.`},page:`settings`,manualSection:`sleep mode section`,priority:40,trigger:c2,legacyDeviceScoped:!0,availability:`rewardedAds`,steps:[u2(`Rewarded video`,`When offered on the Sleep mode notice, a video (or one tap, if you’re ad-free) raises that return’s offline progress to full speed. Leave it and you keep 50%.`,`▶`)]},{id:`store`,introducedIn:`0.29.0`,updatedIn:`0.46.0`,page:`settings`,manualSection:`overview section`,priority:45,trigger:s2,legacyDeviceScoped:!0,availability:`store`,steps:[u2(`Store`,`Find optional purchases where you use them, such as Sandbox, Sleep mode, and About. Use Restore purchases in Settings to recover supported purchases from your store account.`,`🛒`)]},{id:`cloudSave`,introducedIn:`0.29.0`,updatedIn:`0.29.0`,page:`settings`,manualSection:`overview section`,priority:50,trigger:s2,legacyDeviceScoped:!0,availability:`cloudSave`,steps:[u2(`Cloud backup`,`Sign in under Settings → Cloud backup to back up your progress. Sign in on another device to restore it.`,`☁`)]}].map(e=>({...e,trigger:e.trigger??a2[e.manualSection]??s2})),x2=Object.assign(Object.create(null),Object.fromEntries(b2.map(e=>[e.id,e]))),S2=()=>({seen:{},catalog:2}),C2=(e,t)=>{if(e===t)return 0;if(e===`next`)return 1;if(t===`next`)return-1;let n=String(e??``).split(`.`).map(e=>Number.parseInt(e,10)||0),r=String(t??``).split(`.`).map(e=>Number.parseInt(e,10)||0);for(let e=0;e<Math.max(n.length,r.length,3);e+=1){let t=(n[e]??0)-(r[e]??0);if(t!==0)return t<0?-1:1}return 0},w2=e=>{let t=JSON.stringify([e.steps,Object.values(e.whatsNew??{})]),n=0;for(let e=0;e<t.length;e+=1)n=Math.imul(n,31)+t.charCodeAt(e)|0;return`next:${n.toString(36)}`},T2=e=>e.updatedIn===`next`?w2(e):e.updatedIn,E2=e=>typeof e==`string`&&/^(?:\d+\.\d+\.\d+|next:-?[a-z0-9]+)$/.test(e),D2=(e,t)=>Object.hasOwn(x2,t)&&E2(e.guides?.seen?.[t]),O2=(e,t)=>e.availability===`achievements`?nr.enabled:!e.availability||!!t[e.availability],k2=(e,t={})=>b2.filter(n=>(!n.firstRunOnly||g2(e.guides?.openingScene,e.guides?.openingVersion)&&!e.intro?.byteCreated&&!e.intro?.mainGameUnlocked)&&O2(n,t)&&qc(e,n.trigger)&&(!n.eligible||n.eligible(e))),A2=(e,{capabilities:t}={})=>k2(e,t).filter(t=>!t.previewOnly&&!D2(e,t.id)).sort((e,t)=>t.priority-e.priority),j2=e=>t=>{let n=x2[e];if(!n||D2(t,e))return t;let r={...t.guides??S2()};return e===`lastBit`&&(delete r.openingScene,delete r.openingVersion),{...t,guides:{...r,seen:{...r.seen,[e]:T2(n)}}}},M2=e=>{let t=Object.fromEntries(Object.entries(e?.done??{}).filter(([,e])=>e===!0)),n=typeof e?.active==`string`?e.active:void 0;return n||Object.keys(t).length?{...n?{active:n}:{},done:t}:void 0},N2=(e,t,n={})=>{let{seen:r,catalog:i}=t??{},a=Object.fromEntries(Object.entries(r??{}).filter(([e,t])=>Object.hasOwn(x2,e)&&E2(t)));if(!i)for(let t of k2(e))t.legacyDeviceScoped||a[t.id]||C2(t.introducedIn,o2)>0||(a[t.id]=o2);if(i!==2)for(let e of b2){let t=n[e.id];e.legacyDeviceScoped&&!a[e.id]&&E2(t)&&(a[e.id]=t)}let{openingScene:o,openingVersion:s}=t??{},c=g2(o,s)&&!a.lastBit?{openingScene:o,...s===f2?{openingVersion:s}:{}}:{},l=t?.scaleUpRevealed===!0?{scaleUpRevealed:!0}:{},u=M2(t?.missions),d=Object.fromEntries(Object.entries(t?.missionUses??{}).filter(([e,t])=>kc(e)&&Number.isSafeInteger(t)&&t>0).map(([e,t])=>[e,Math.min(t,10)]));return zs({...e,guides:{...S2(),seen:a,...c,...l,...t?.accelerateRevealed===!0?{accelerateRevealed:!0}:{},...u?{missions:u}:{},...Object.keys(d).length?{missionUses:d}:{}}})},P2=`modulepreload`,F2=function(e){return`/tens/`+e},I2={},L2={},R2=function(e){return e.pathname.endsWith(`.css`)},z2=function(e,t,n){if(t in e)return e[t];let r=n();if(!r){e[t]=void 0;return}let i=r.then(()=>{e[t]=void 0},n=>{throw delete e[t],n});return e[t]=i,i},B2=function(e,t,n){let r=Promise.resolve();if(t&&t.length>0){let e,i=document.querySelector(`meta[property=csp-nonce]`),a=i?.nonce||i?.getAttribute(`nonce`);function o(e){return Promise.all(e.map(e=>Promise.resolve(e).then(e=>({status:`fulfilled`,value:e}),e=>({status:`rejected`,reason:e}))))}function s(e){return import.meta.resolve?new URL(import.meta.resolve(e)):new URL(e,import.meta.url)}r=o(t.map(t=>{t=F2(t,n);let r=s(t),i=R2(r);return z2(I2,r.href,()=>{if(e===void 0){e={all:new Set,styles:new Set};let t=document.getElementsByTagName(`link`);for(let n=t.length-1;n>=0;n--){let r=t[n];e.all.add(r.href),r.rel===`stylesheet`&&e.styles.add(r.href)}}let t=i?e.styles:e.all,n=i?L2[r.href]:void 0;if(!n&&t.has(r.href))return;let o=document.createElement(`link`);if(o.rel=i?`stylesheet`:P2,i||(o.as=`script`),o.crossOrigin=``,o.href=r.href,a&&o.setAttribute(`nonce`,a),n&&delete L2[r.href],n?.isConnected?n.replaceWith(o):document.head.appendChild(o),i)return new Promise((e,t)=>{let n=i=>{o.removeEventListener(`load`,n),o.removeEventListener(`error`,n),i.type===`error`?(L2[r.href]=o,t(Error(`Unable to preload CSS for ${r}`))):e(i)};o.addEventListener(`load`,n),o.addEventListener(`error`,n)})})}).filter(e=>e!==void 0))}function i(e){let t=new Event(`vite:preloadError`,{cancelable:!0});if(t.payload=e,window.dispatchEvent(t),!t.defaultPrevented)throw e}return r.then(t=>{for(let e of t||[])e.status===`rejected`&&i(e.reason);return e().catch(i)})},V2=()=>B2(()=>import(`./sentryAdapter-9kdcjki3.js`),__vite__mapDeps([0,1])),H2={dark:{page:`#0c0d11`,surface:`#16181f`,surfaceRaised:`#1e212a`,surfaceSunken:`#262a34`,border:`#2a2e39`,borderStrong:`#3a3f4d`,text:`#eef1f7`,textMuted:`#98a1b2`,textFaint:`#6b7280`,accent:`#7c9bff`,good:`#57d98a`,warn:`#f0c260`,info:`#56b6f0`,violet:`#b39bff`,danger:`#f87171`,disabled:`#7d8595`},light:{page:`#e8ecf2`,surface:`#ffffff`,surfaceRaised:`#ffffff`,surfaceSunken:`#dfe4ec`,border:`#d4dae4`,borderStrong:`#bec7d4`,text:`#171a21`,textMuted:`#5c6675`,textFaint:`#808a99`,accent:`#3b5bdb`,good:`#0a6b30`,warn:`#875600`,info:`#1f7ac0`,violet:`#7048c4`,danger:`#d64545`,disabled:`#9aa0ab`}},U2={dark:{sm:`0 1px 2px rgba(0, 0, 0, 0.45)`,md:`0 6px 18px rgba(0, 0, 0, 0.55)`},light:{sm:`0 1px 3px rgba(20, 30, 60, 0.08)`,md:`0 8px 24px rgba(20, 30, 60, 0.12)`}},W2={dark:[`#60a5fa`,`#f472b6`,`#a78bfa`,`#fb923c`,`#22d3ee`,`#38bdf8`,`#f87171`,`#818cf8`],light:[`#2563eb`,`#db2777`,`#7c3aed`,`#ea580c`,`#0891b2`,`#0284c7`,`#dc2626`,`#4f46e5`]},G2={xs:`0.25rem`,sm:`0.4rem`,md:`0.6rem`,lg:`0.85rem`,xl:`1.25rem`,"2xl":`2rem`},K2={sm:`6px`,md:`10px`,lg:`12px`,pill:`999px`},q2={minHeight:500,medium:600,expanded:900,wide:1360},J2={duration:{fast:`0.05s`,base:`0.15s`,slow:`0.4s`},easing:{standard:`ease`,out:`ease-out`,inOut:`ease-in-out`}},Y2={display:`"Space Grotesk", system-ui, -apple-system, "Segoe UI", Roboto, Helvetica, Arial, sans-serif`,body:`"Inter", system-ui, -apple-system, "Segoe UI", Roboto, Helvetica, Arial, sans-serif`,mono:`ui-monospace, "SF Mono", Menlo, Consolas, "Liberation Mono", monospace`},X2={scale:{xs:{size:`0.72rem`,lineHeight:`1rem`},sm:{size:`0.82rem`,lineHeight:`1.15rem`},md:{size:`0.95rem`,lineHeight:`1.35rem`},lg:{size:`1.1rem`,lineHeight:`1.5rem`},xl:{size:`1.75rem`,lineHeight:`2.1rem`},hero:{size:`2.4rem`,lineHeight:`2.7rem`}},numeric:`tabular-nums`},Z2={dark:{bevelHigh:`rgba(255, 255, 255, 0.09)`,bevelLow:`rgba(0, 0, 0, 0.45)`,depth:`rgba(0, 0, 0, 0.55)`},light:{bevelHigh:`rgba(255, 255, 255, 0.85)`,bevelLow:`rgba(20, 20, 50, 0.10)`,depth:`rgba(20, 20, 60, 0.22)`}},Q2={tens:{label:`Tens`,description:`Game chrome in the original colours`,palette:{dark:{},light:{accent:`#3451c7`}},game:{dark:{frame:`#5b74d6`,glow:`#7c9bff`,heading:`#ffffff`,backdrop:[`#1c2340`,`#0c0d11`]},light:{frame:`#7088e2`,glow:`#3b5bdb`,heading:`#1e2f7a`,backdrop:[`#ffffff`,`#e8ecf2`]}}},tenspop:{label:`Tens Pop`,description:`Tens colours with round, glossy candy panels`,palette:{dark:{},light:{accent:`#3451c7`}},game:{dark:{frame:`#6f88ff`,glow:`#8fb0ff`,heading:`#ffffff`,backdrop:[`#25306a`,`#0c0d11`],corner:`16px`,pattern:`dots`,gloss:!0},light:{frame:`#6f8bff`,glow:`#3b5bdb`,heading:`#1e2f7a`,backdrop:[`#ffffff`,`#e4eaff`],corner:`16px`,pattern:`dots`,gloss:!0}}},tensneon:{label:`Tens Neon`,description:`Tens colours with a neon edge and bright glow`,palette:{dark:{},light:{accent:`#3451c7`}},game:{dark:{frame:`#7c9bff`,glow:`#a9bdff`,heading:`#ffffff`,backdrop:[`#1a2260`,`#05060a`],corner:`10px`,frameWidth:`2px`,edge:`linear-gradient(90deg, #2ee6ff, #7c9bff, #b39bff)`},light:{frame:`#5b74d6`,glow:`#3b5bdb`,heading:`#1e2f7a`,backdrop:[`#ffffff`,`#e6eaff`],corner:`10px`,frameWidth:`2px`,edge:`linear-gradient(90deg, #1f7ac0, #3451c7, #7048c4)`}}},tensretro:{label:`Tens Retro`,description:`Tens colours on square, scanlined panels`,palette:{dark:{},light:{accent:`#3451c7`}},game:{dark:{frame:`#5b74d6`,glow:`#7c9bff`,heading:`#ffffff`,backdrop:[`#141a33`,`#0c0d11`],corner:`0`,frameWidth:`3px`,pattern:`scanlines`},light:{frame:`#5b74d6`,glow:`#3b5bdb`,heading:`#1e2f7a`,backdrop:[`#f4f6fb`,`#e8ecf2`],corner:`0`,frameWidth:`3px`,pattern:`scanlines`}}},highcontrast:{label:`High Contrast`,description:`Black and white with bold outlines, for easy reading`,palette:{dark:{page:`#000000`,surface:`#000000`,surfaceRaised:`#0a0a0a`,surfaceSunken:`#121212`,border:`#ffffff`,borderStrong:`#ffffff`,text:`#ffffff`,textMuted:`#a6a6a6`,textFaint:`#8f8f8f`,accent:`#ffe14d`,good:`#4dff88`,warn:`#ffc233`,info:`#66ccff`,violet:`#d4b8ff`,danger:`#ff8080`,disabled:`#8c8c8c`},light:{page:`#ffffff`,surface:`#ffffff`,surfaceRaised:`#ffffff`,surfaceSunken:`#ececec`,border:`#000000`,borderStrong:`#000000`,text:`#000000`,textMuted:`#4a4a4a`,textFaint:`#5c5c5c`,accent:`#0033b3`,good:`#005a1f`,warn:`#6b3d00`,info:`#00467f`,violet:`#4b1fa6`,danger:`#990000`,disabled:`#6e6e6e`}},game:{dark:{frame:`#ffffff`,glow:`#ffe14d`,heading:`#ffffff`,backdrop:[`#000000`,`#000000`],corner:`6px`,frameWidth:`2px`,pattern:`none`},light:{frame:`#000000`,glow:`#0033b3`,heading:`#000000`,backdrop:[`#ffffff`,`#ffffff`],corner:`6px`,frameWidth:`2px`,pattern:`none`}}},classic:{label:`Classic`,description:`The original clean look`,palette:{dark:{},light:{}},game:null},arcade:{label:`Arcade`,description:`Neon cabinet glow`,palette:{dark:{page:`#0a0820`,surface:`#141036`,surfaceRaised:`#1b1645`,surfaceSunken:`#241d55`,border:`#382d78`,borderStrong:`#5a4bb0`,accent:`#2ee6ff`,textMuted:`#a7a2cf`,textFaint:`#7d77a8`},light:{page:`#ebe8ff`,surface:`#ffffff`,surfaceRaised:`#ffffff`,surfaceSunken:`#e6e2fb`,border:`#cfc7f5`,borderStrong:`#a99ce8`,accent:`#5124d6`,textMuted:`#57527a`}},game:{dark:{frame:`#7b5cff`,glow:`#2ee6ff`,heading:`#ffffff`,backdrop:[`#2a1a6b`,`#0a0820`]},light:{frame:`#8c72ff`,glow:`#5124d6`,heading:`#2c1580`,backdrop:[`#ffffff`,`#ebe8ff`]}}},forge:{label:`Forge`,description:`Brass, embers and iron`,palette:{dark:{page:`#130c07`,surface:`#1f150d`,surfaceRaised:`#291c11`,surfaceSunken:`#332315`,border:`#4d341f`,borderStrong:`#77532f`,accent:`#ff9b42`,textMuted:`#b3a08c`,textFaint:`#86735f`},light:{page:`#f1e6d6`,surface:`#fffaf2`,surfaceRaised:`#fffaf2`,surfaceSunken:`#f3e8d8`,border:`#dcc6a6`,borderStrong:`#c2a37c`,accent:`#a8470a`,textMuted:`#655645`}},game:{dark:{frame:`#c98d42`,glow:`#ffb35c`,heading:`#ffe2b8`,backdrop:[`#3a220f`,`#130c07`]},light:{frame:`#b8843a`,glow:`#a8470a`,heading:`#5b2c08`,backdrop:[`#fffaf2`,`#f1e6d6`]}}},circuit:{label:`Circuit`,description:`Phosphor-green terminal`,palette:{dark:{page:`#05110b`,surface:`#0c1d15`,surfaceRaised:`#11271c`,surfaceSunken:`#163024`,border:`#214b37`,borderStrong:`#2e6e50`,accent:`#45e6c8`,textMuted:`#95b3a5`,textFaint:`#6c8c7d`},light:{page:`#e2f0e7`,surface:`#ffffff`,surfaceRaised:`#ffffff`,surfaceSunken:`#e1efe6`,border:`#bcdcc7`,borderStrong:`#8fc1a0`,accent:`#0a6e5a`,textMuted:`#4d6358`}},game:{dark:{frame:`#2fa36b`,glow:`#45e6c8`,heading:`#d8ffe9`,backdrop:[`#0f3322`,`#05110b`]},light:{frame:`#3a9a68`,glow:`#0a6e5a`,heading:`#0c3d2a`,backdrop:[`#ffffff`,`#e2f0e7`]}}},beige:{label:`Beige`,description:`A 90s desktop PC`,palette:{dark:{page:`#1d1b17`,surface:`#2a2722`,surfaceRaised:`#333029`,surfaceSunken:`#3b3730`,border:`#4f4a40`,borderStrong:`#6d6658`,accent:`#8fb0ff`,textMuted:`#bdb6a6`,textFaint:`#8f8877`},light:{page:`#d6d1c4`,surface:`#f0ece2`,surfaceRaised:`#f5f2ea`,surfaceSunken:`#e2ddd0`,border:`#b4ad9c`,borderStrong:`#8f8877`,accent:`#1f3a8a`,textMuted:`#4f4a40`,good:`#08632c`}},game:{dark:{frame:`#a39b88`,glow:`#5fc4bc`,heading:`#f1ead8`,backdrop:[`#1f4a47`,`#1d1b17`],corner:`3px`},light:{frame:`#8f8877`,glow:`#1f3a8a`,heading:`#1c2b5e`,backdrop:[`#7fb9b3`,`#d6d1c4`],corner:`3px`}}},bios:{label:`BIOS`,description:`A blue setup screen`,palette:{dark:{page:`#000a4f`,surface:`#00106b`,surfaceRaised:`#001478`,surfaceSunken:`#001a85`,border:`#2a3aa8`,borderStrong:`#5566cc`,accent:`#ffe14d`,textMuted:`#b8c4ff`,textFaint:`#8090dd`},light:{page:`#d9def5`,surface:`#ffffff`,surfaceRaised:`#ffffff`,surfaceSunken:`#e3e7f8`,border:`#aab3e0`,borderStrong:`#7d88c9`,accent:`#0018a8`,textMuted:`#3d4580`}},game:{dark:{frame:`#c0c8ff`,glow:`#ffe14d`,heading:`#ffffff`,backdrop:[`#001a99`,`#000a4f`],corner:`0`,pattern:`none`},light:{frame:`#3344b8`,glow:`#0018a8`,heading:`#000f73`,backdrop:[`#ffffff`,`#d9def5`],corner:`0`,pattern:`none`}}},amber:{label:`Amber`,description:`A monochrome amber monitor`,palette:{dark:{page:`#0d0800`,surface:`#1a1100`,surfaceRaised:`#221700`,surfaceSunken:`#2a1c02`,border:`#4a3208`,borderStrong:`#6e4b0e`,accent:`#ffb000`,textMuted:`#d1a35a`,textFaint:`#9a7638`},light:{page:`#f5ead2`,surface:`#fffaf0`,surfaceRaised:`#fffaf0`,surfaceSunken:`#f2e6cc`,border:`#e0c896`,borderStrong:`#c9a560`,accent:`#8a5200`,textMuted:`#6b5330`}},game:{dark:{frame:`#b87a00`,glow:`#ffb000`,heading:`#ffcc66`,backdrop:[`#2e1d00`,`#0d0800`],pattern:`scanlines`},light:{frame:`#c18a2a`,glow:`#8a5200`,heading:`#5c3600`,backdrop:[`#fffaf0`,`#f5ead2`],pattern:`scanlines`}}},blueprint:{label:`Blueprint`,description:`A chip schematic`,palette:{dark:{page:`#0b2a4a`,surface:`#0d3057`,surfaceRaised:`#10365f`,surfaceSunken:`#133c68`,border:`#3d6a9a`,borderStrong:`#6d97c4`,accent:`#7cc2ff`,textMuted:`#b9d0e8`,textFaint:`#86a6c8`},light:{page:`#e4eef8`,surface:`#ffffff`,surfaceRaised:`#ffffff`,surfaceSunken:`#dde9f5`,border:`#a9c4e0`,borderStrong:`#6f97c2`,accent:`#0b4f94`,textMuted:`#3b5675`}},game:{dark:{frame:`#d8ecff`,glow:`#9fd3ff`,heading:`#ffffff`,backdrop:[`#14457a`,`#0b2a4a`],corner:`4px`,pattern:`dots`},light:{frame:`#2f6db0`,glow:`#0b4f94`,heading:`#0b2a4a`,backdrop:[`#ffffff`,`#e4eef8`],corner:`4px`,pattern:`dots`}}},silicon:{label:`Silicon`,description:`A polished wafer`,palette:{dark:{page:`#101215`,surface:`#1a1d22`,surfaceRaised:`#22262c`,surfaceSunken:`#2a2f36`,border:`#3a4049`,borderStrong:`#59616d`,accent:`#9ad8ff`,textMuted:`#aab3c0`,textFaint:`#7a8391`},light:{page:`#e6e9ee`,surface:`#fbfcfd`,surfaceRaised:`#fbfcfd`,surfaceSunken:`#e2e6ec`,border:`#c4cad3`,borderStrong:`#9aa3b0`,accent:`#3a4fb8`,textMuted:`#4d5562`}},game:{dark:{frame:`#9aa4b2`,glow:`#d29bff`,heading:`#eef2f7`,backdrop:[`#2a2140`,`#101215`],edge:`linear-gradient(90deg, #ff7eb3, #ffd36e, #7dffb0, #6ec8ff, #c98bff)`},light:{frame:`#8d97a6`,glow:`#7a3fd6`,heading:`#262c36`,backdrop:[`#ffffff`,`#e6e9ee`],edge:`linear-gradient(90deg, #e0457f, #d99a00, #1fae63, #1f8fd6, #8a4fe0)`}}},rpg:{label:`RPG Menu`,description:`Classic adventure menu windows`,palette:{dark:{page:`#05082a`,surface:`#0e1a5c`,surfaceRaised:`#12206b`,surfaceSunken:`#16277a`,border:`#3a4fa8`,borderStrong:`#8091d6`,accent:`#f5d77a`,textMuted:`#c3ccf2`,textFaint:`#8f9ad0`},light:{page:`#dfe4fb`,surface:`#ffffff`,surfaceRaised:`#ffffff`,surfaceSunken:`#e6eafb`,border:`#a7b2e6`,borderStrong:`#6c7bcc`,accent:`#1a2a8c`,textMuted:`#3f4a85`}},game:{dark:{frame:`#f2f4ff`,glow:`#ffffff`,heading:`#ffffff`,backdrop:[`#1b2a8a`,`#05082a`],corner:`6px`,pattern:`none`,frameWidth:`2px`},light:{frame:`#2b3ba3`,glow:`#1a2a8c`,heading:`#0e1a5c`,backdrop:[`#ffffff`,`#dfe4fb`],corner:`6px`,pattern:`none`,frameWidth:`2px`}}},scifi:{label:`Sci-fi HUD`,description:`A starship cockpit display`,palette:{dark:{page:`#03090f`,surface:`#07141f`,surfaceRaised:`#0a1a28`,surfaceSunken:`#0d2131`,border:`#164a63`,borderStrong:`#2a7899`,accent:`#3ff0ff`,textMuted:`#8fb8c8`,textFaint:`#5f8a9a`},light:{page:`#e3f2f6`,surface:`#fafeff`,surfaceRaised:`#fafeff`,surfaceSunken:`#ddeef3`,border:`#a3d0dc`,borderStrong:`#5fa8bd`,accent:`#006b80`,textMuted:`#3c5a64`}},game:{dark:{frame:`#2bd4e6`,glow:`#3ff0ff`,heading:`#e6fdff`,backdrop:[`#06324a`,`#03090f`],corner:`2px`},light:{frame:`#1497ad`,glow:`#006b80`,heading:`#03323d`,backdrop:[`#ffffff`,`#e3f2f6`],corner:`2px`}}},fantasy:{label:`Fantasy`,description:`Parchment, wood and gold`,palette:{dark:{page:`#1a120a`,surface:`#2a1e12`,surfaceRaised:`#322416`,surfaceSunken:`#3a2a19`,border:`#5c4326`,borderStrong:`#8a6a3a`,accent:`#e8c36a`,textMuted:`#cbb796`,textFaint:`#957f5e`},light:{page:`#e9dcbc`,surface:`#f7eed6`,surfaceRaised:`#faf3e0`,surfaceSunken:`#efe2c2`,border:`#cdb486`,borderStrong:`#a88a55`,accent:`#7a4a10`,textMuted:`#5c4a2e`,good:`#08632c`}},game:{dark:{frame:`#c9a24a`,glow:`#f0cf73`,heading:`#f6e3b4`,backdrop:[`#3d2a14`,`#1a120a`],pattern:`none`,frameWidth:`2px`},light:{frame:`#9a7a3a`,glow:`#7a4a10`,heading:`#4a2c08`,backdrop:[`#fbf4e2`,`#e9dcbc`],pattern:`none`,frameWidth:`2px`}}},voxel:{label:`Voxel`,description:`Blocks of grass and dirt`,palette:{dark:{page:`#141a10`,surface:`#222b1a`,surfaceRaised:`#283320`,surfaceSunken:`#2f3b25`,border:`#4a5a38`,borderStrong:`#6f8552`,accent:`#8fdc5a`,textMuted:`#b5c2a2`,textFaint:`#7f8f6c`},light:{page:`#d9e4c8`,surface:`#f6f9ef`,surfaceRaised:`#f6f9ef`,surfaceSunken:`#e3ebd4`,border:`#b4c69a`,borderStrong:`#86a064`,accent:`#2f6b12`,textMuted:`#4a5a38`}},game:{dark:{frame:`#8a7450`,glow:`#8fdc5a`,heading:`#eef5e2`,backdrop:[`#2a3a1c`,`#141a10`],corner:`0`,frameWidth:`3px`},light:{frame:`#8a7048`,glow:`#2f6b12`,heading:`#24400c`,backdrop:[`#f6f9ef`,`#d9e4c8`],corner:`0`,frameWidth:`3px`}}},candy:{label:`Candy`,description:`Bright, glossy and sweet`,palette:{dark:{page:`#1d0f22`,surface:`#2b1533`,surfaceRaised:`#331a3d`,surfaceSunken:`#3b1f47`,border:`#5e3570`,borderStrong:`#8d55a6`,accent:`#ff8fd0`,textMuted:`#d6b5e0`,textFaint:`#a07cab`},light:{page:`#ffe6f3`,surface:`#ffffff`,surfaceRaised:`#ffffff`,surfaceSunken:`#ffeaf5`,border:`#f5bcdc`,borderStrong:`#e88bc0`,accent:`#b0186e`,textMuted:`#6e3a5c`}},game:{dark:{frame:`#ff7ac4`,glow:`#ffb3e1`,heading:`#fff0fa`,backdrop:[`#4a1a52`,`#1d0f22`],corner:`16px`,pattern:`dots`,gloss:!0},light:{frame:`#f06aae`,glow:`#b0186e`,heading:`#7a0c4a`,backdrop:[`#ffffff`,`#ffe6f3`],corner:`16px`,pattern:`dots`,gloss:!0}}},sherbet:{label:`Sherbet`,description:`Peach, orange and raspberry stripes`,palette:{dark:{page:`#22120d`,surface:`#311a13`,surfaceRaised:`#3a2018`,surfaceSunken:`#43251c`,border:`#69402f`,borderStrong:`#9a6048`,accent:`#ff9cb5`,textMuted:`#e0bfae`,textFaint:`#a8836f`},light:{page:`#ffe9dc`,surface:`#ffffff`,surfaceRaised:`#ffffff`,surfaceSunken:`#fff0e6`,border:`#f7c9ad`,borderStrong:`#eb9f78`,accent:`#b3264f`,textMuted:`#6e4232`}},game:{dark:{frame:`#ff9a6b`,glow:`#ffc09e`,heading:`#fff1e8`,backdrop:[`#5a2a1a`,`#22120d`],corner:`16px`,pattern:`stripes`,gloss:!0},light:{frame:`#f08a5d`,glow:`#b3264f`,heading:`#7a1834`,backdrop:[`#ffffff`,`#ffe9dc`],corner:`16px`,pattern:`stripes`,gloss:!0}}},mintchip:{label:`Mint Chip`,description:`Mint green, flecked with chips`,palette:{dark:{page:`#0f1a15`,surface:`#16261f`,surfaceRaised:`#1b2e25`,surfaceSunken:`#20362c`,border:`#2f5242`,borderStrong:`#4a7a63`,accent:`#5fc596`,textMuted:`#bcd6c8`,textFaint:`#86a597`},light:{page:`#e3f7ee`,surface:`#ffffff`,surfaceRaised:`#ffffff`,surfaceSunken:`#eafaf3`,border:`#b5e5d0`,borderStrong:`#7fc9aa`,accent:`#5a3418`,textMuted:`#4f4034`}},game:{dark:{frame:`#7fdcb2`,glow:`#a8f0cf`,heading:`#eafff5`,backdrop:[`#1d4a38`,`#0f1a15`],corner:`16px`,pattern:`chips`,gloss:!0},light:{frame:`#6cc79e`,glow:`#5a3418`,heading:`#3b200c`,backdrop:[`#ffffff`,`#e3f7ee`],corner:`16px`,pattern:`chips`,gloss:!0}}},jelly:{label:`Jelly`,description:`Shiny teal and lime gummies`,palette:{dark:{page:`#06191a`,surface:`#0c2426`,surfaceRaised:`#102c2e`,surfaceSunken:`#143437`,border:`#1f5458`,borderStrong:`#2f8a8a`,accent:`#94d140`,textMuted:`#a9d4cf`,textFaint:`#77a39e`},light:{page:`#e2faf6`,surface:`#ffffff`,surfaceRaised:`#ffffff`,surfaceSunken:`#e8fbf7`,border:`#a9e8dc`,borderStrong:`#5fcdb9`,accent:`#00706a`,textMuted:`#2f5752`}},game:{dark:{frame:`#3fe0c8`,glow:`#c4ff6b`,heading:`#effff9`,backdrop:[`#0d4a46`,`#06191a`],corner:`20px`,pattern:`dots`,frameWidth:`2px`,gloss:!0},light:{frame:`#2cc4ad`,glow:`#00706a`,heading:`#00403c`,backdrop:[`#ffffff`,`#e2faf6`],corner:`20px`,pattern:`dots`,frameWidth:`2px`,gloss:!0}}},lagoon:{label:`Lagoon`,description:`Aqua and coral with bubbles`,palette:{dark:{page:`#071722`,surface:`#0d2230`,surfaceRaised:`#112a3a`,surfaceSunken:`#153244`,border:`#225066`,borderStrong:`#36809e`,accent:`#ff9a85`,textMuted:`#a9cfdd`,textFaint:`#76a0b0`},light:{page:`#e0f6fb`,surface:`#ffffff`,surfaceRaised:`#ffffff`,surfaceSunken:`#e9f8fc`,border:`#a8dfec`,borderStrong:`#62bfd6`,accent:`#b33a26`,textMuted:`#2f5361`}},game:{dark:{frame:`#4fd2ee`,glow:`#ffb4a3`,heading:`#ecfbff`,backdrop:[`#0d4660`,`#071722`],corner:`16px`,pattern:`bubbles`,gloss:!0},light:{frame:`#35b9d8`,glow:`#b33a26`,heading:`#0b3f52`,backdrop:[`#ffffff`,`#e0f6fb`],corner:`16px`,pattern:`bubbles`,gloss:!0}}},lemonade:{label:`Lemonade`,description:`Lemon yellow and sky blue`,palette:{dark:{page:`#181606`,surface:`#24210c`,surfaceRaised:`#2b2810`,surfaceSunken:`#332f13`,border:`#58501f`,borderStrong:`#8a7d30`,accent:`#8fd0ff`,textMuted:`#ddd3a6`,textFaint:`#a69d70`},light:{page:`#fff8cf`,surface:`#ffffff`,surfaceRaised:`#ffffff`,surfaceSunken:`#fffbe3`,border:`#f2e08a`,borderStrong:`#e0c547`,accent:`#1d5fa8`,textMuted:`#5a5130`}},game:{dark:{frame:`#ffe04d`,glow:`#9fd8ff`,heading:`#fffbe6`,backdrop:[`#4a4210`,`#181606`],corner:`16px`,pattern:`dots`,gloss:!0},light:{frame:`#f5c900`,glow:`#1d5fa8`,heading:`#0f3d73`,backdrop:[`#ffffff`,`#fff8cf`],corner:`16px`,pattern:`dots`,gloss:!0}}}},$2=Object.keys(Q2),e4=[{id:`tens`,label:`Tens`,styles:[`tens`,`classic`,`highcontrast`,`tenspop`,`tensneon`,`tensretro`]},{id:`computers`,label:`Computers`,styles:[`circuit`,`beige`,`bios`,`amber`,`blueprint`,`silicon`]},{id:`worlds`,label:`Game worlds`,styles:[`arcade`,`forge`,`rpg`,`scifi`,`fantasy`,`voxel`]},{id:`playful`,label:`Bright & playful`,styles:[`candy`,`sherbet`,`mintchip`,`jelly`,`lagoon`,`lemonade`]}],t4=`tens`,n4={dark:{danger:`#ff8f8f`},light:{danger:`#b42323`,info:`#165f99`}},r4=[`dark`,`light`],i4=`dark`,a4=(e,t=t4)=>{let n=r4.includes(e)?e:i4,r=Q2[t]?t:t4,i=Q2[r],a=i.game?{...Z2[n],...i.game[n]}:null;return{mode:n,style:r,color:{...H2[n],...i.game?n4[n]:{},...i.palette[n]},shadow:U2[n],tierAccents:W2[n],game:a,space:G2,radius:K2,motion:J2,breakpoints:q2,font:Y2,type:X2}},o4={dark:a4(`dark`),light:a4(`light`)},s4=Object.fromEntries($2.flatMap(e=>r4.map(t=>[`${e}:${t}`,a4(t,e)]))),c4=Object.freeze({ios:`game-center`,android:`play-games`}),l4=null,u4=l4!==null,d4=Object.freeze([`tens`,`classic`,`highcontrast`]),f4=Object.freeze($2.filter(e=>!d4.includes(e))),p4=e=>`theme:${e}`;({...Object.fromEntries(f4.map(e=>[p4(e),{id:`tens_theme_${e}`,type:`non_consumable`}]))});var m4=`https://tens.mohanpednekar.com/`,h4=`${m4}ios/`,g4=`${m4}android/`,_4=`${m4}privacy`,v4=`${m4}terms`,y4={hackathonWeek:{ios:void 0,android:void 0},hackathonLevel:{ios:void 0,android:void 0}},b4={duel:void 0,group:void 0},x4=!!(l4===`ios`&&b4.duel&&b4.group&&null),S4=Promise.resolve(),C4=({canonical:e=!1}={})=>{let t=!1,n=[];return{connect:async({kind:e,partyCode:t,onRoster:n,onPacket:r,onFailure:i})=>{throw await S4,Error(`Min It is unavailable`)},send:e=>void 0,seal:()=>void 0,leave:()=>{if(t)return S4;t=!0;let e=n.splice(0);return S4=S4.catch(()=>{}).then(async()=>{await Promise.allSettled(e.map(e=>e.remove())),await void 0})}}},w4=()=>{let e={localPlayerId:`bot-match-local`,localName:`You`,players:[],expectedPlayerCount:0};return{connect:async()=>e,seal:async()=>e,send:async()=>{},leave:async()=>{}}},T4=`0.72.0`,E4=`tens@${T4}`,D4=({native:e=!1,devBuild:t=!1,dev:n=!1}={})=>t?`dev-build`:n?`development`:e?`native`:`production`,O4=`tens_error_reporting_player_id`,k4=/^[0-9a-f]{32}$/,A4=e=>{let t=new Uint8Array(16);return e.getRandomValues(t),Array.from(t,e=>e.toString(16).padStart(2,`0`)).join(``)},j4=()=>{try{return globalThis.localStorage}catch{return null}},M4=e=>{try{return e?.getItem(`tens_error_reporting_player_id`)??null}catch{return null}},N4=({storage:e=j4(),cryptoApi:t=globalThis.crypto}={})=>{let n=M4(e);if(typeof n==`string`&&k4.test(n))return n;let r;try{r=A4(t)}catch{return null}try{e?.setItem(O4,r)}catch{}return r},P4=10,F4=({load:e=V2,dsn:t=`https://b9b259a339c567daf3f47888934d5b6c@o4512532522336256.ingest.us.sentry.io/4512532900675584`,environment:n,getPlayerId:r=N4}={})=>{let i=typeof t==`string`?t.trim():``,a=!!(e&&i),o=null,s=[],c=new Map,l=(e,t,n)=>{if(a)try{o?o.captureReactError(e,t,{handled:n}):s&&s.length<P4&&s.push([e,t,n])}catch{}},u=()=>a?e().then(e=>{let t=null;try{t=r()}catch{}e.init({dsn:i,release:E4,environment:n??D4(),...t?{playerId:t}:{}}),o=e,c.forEach((e,t)=>o.setTag?.(t,e));let a=s;return s=null,a.forEach(([e,t,n])=>l(e,t,n)),!0}).catch(()=>(s=null,!1)):Promise.resolve(!1),d=e=>(t,n)=>{l(t,n,e),console.error(t)};return{enabled:a,init:u,rootOptions:a?{onUncaughtError:d(!1),onCaughtError:d(!0),onRecoverableError:d(!0)}:{},setTag:(e,t)=>{if(a){c.set(e,t);try{o?.setTag?.(e,t)}catch{}}}}},I4=null,L4=()=>I4??=F4(),R4=Object.freeze({removeAds:!1,sandbox:!1,fullStack:!1,adFree:!1,themeBundle:!1,themes:Object.freeze([])}),z4=()=>({adsAvailable:!1,iapAvailable:!1,removeAdsAvailable:!1,init:async()=>{},showRewarded:async()=>({shown:!1,rewarded:!1,reason:`ads_disabled`}),adPrivacyOptionsRequired:async()=>!1,adsBlockedByConsent:async()=>!1,showAdPrivacyOptions:async()=>({ok:!1,reason:`ads_disabled`}),purchase:async()=>({ok:!1,reason:`iap_disabled`}),restore:async()=>({ok:!1,reason:`iap_disabled`}),getSupportOffers:async()=>[],subscribeEntitlements:()=>()=>{},getRemoveAdsOffer:async()=>`unavailable`,getPrices:async()=>({}),getEntitlements:async()=>R4}),B4=[`supportTip`,`sponsorTip`],V4=({loadAds:e=null,loadIap:t=null,demoAds:n=!1,webMode:r=!1}={})=>{if(!e&&!t)return z4();let i=null,a=null,o=null,s=!1,c=R4,l=new Set,u=()=>i??=(async()=>{let[n,r]=await Promise.all([e?e().catch(()=>null):null,t?t().catch(()=>null):null]);if(r)try{await r.init(),o=r,d(await o.getEntitlements()),o.listen?.(d)}catch{o=null}if(n)try{await n.init(),a=n}catch{a=null}})(),d=e=>{c=e,l.forEach(e=>e(c))},f=e=>(e?.entitlements&&d(e.entitlements),e);return{adsAvailable:!!e,iapAvailable:!!t,removeAdsAvailable:!!e&&!n,init:u,showRewarded:e=>{let t=()=>c.adFree||c.removeAds?Promise.resolve({shown:!1,rewarded:!0,reason:`ad_free`}):a?a.showRewarded(e):Promise.resolve({shown:!1,rewarded:!1,reason:`ads_unavailable`});return r?a?t():Promise.resolve({shown:!1,rewarded:!1,reason:`load_failed`}):u().then(t)},adPrivacyOptionsRequired:async()=>(await u(),a?.privacyOptionsRequired?.()===!0),adsBlockedByConsent:async()=>(await u(),a?.consentBlocksAds?.()===!0),showAdPrivacyOptions:async()=>(await u(),a?.showPrivacyOptions?.()??{ok:!1,reason:`ads_unavailable`}),purchase:async t=>{if(t===`removeAds`&&(!e||n))return{ok:!1,reason:`ads_unavailable`};if(await u(),!o)return{ok:!1,reason:`iap_unavailable`};if(t===`removeAds`&&c.removeAds)return{ok:!0,entitlements:c};if(B4.includes(t)&&!c.fullStack)return{ok:!1,reason:`full_stack_required`};if(s)return{ok:!1,cancelled:!0,reason:`checkout_in_progress`};s=!0;try{return f(await o.purchase(t))}finally{s=!1}},restore:async()=>(await u(),o?f(await o.restore()):{ok:!1,reason:`iap_unavailable`}),subscribeEntitlements:e=>(l.add(e),()=>{l.delete(e)}),getSupportOffers:async()=>{if(await u(),!o||!c.fullStack)return[];let e=await Promise.all(B4.map(async e=>({key:e,price:await o.getProductPrice(e)})));return c.fullStack?e.filter(e=>e.price):[]},getRemoveAdsOffer:async()=>(await u(),c.removeAds||c.themeBundle||c.adFree?`owned`:!o||a?.isDemo!==!1?`unavailable`:await o.hasProduct(`removeAds`)?`available`:`unavailable`),getPrices:async e=>(await u(),o?.getPrices?o.getPrices(e):{}),getEntitlements:async()=>(await u(),c)}},H4=null,U4=()=>H4??=V4({demoAds:!1,webMode:!1,loadAds:null,loadIap:null}),W4=e=>`tens_icloud_sync_v1_${e}`,G4=e=>{try{let t=localStorage.getItem(W4(e));if(!t)return null;let n=JSON.parse(t);return typeof n?.accountToken!=`string`||!n.accountToken||typeof n?.version!=`string`||!n.version||!/^[0-9a-f]{64}$/.test(n?.localHash)?null:{raw:t,base:n}}catch{return null}},K4=e=>{try{let t=W4(e);return localStorage.getItem(t)===null||(localStorage.removeItem(t),localStorage.getItem(t)===null)}catch{return!1}},q4=e=>`tens_icloud_device_backup_v2_${e}`;function J4(e){try{let t=localStorage.getItem(q4(e));if(t!==null){let e=JSON.parse(t);return typeof e?.accountToken==`string`&&e.accountToken&&typeof e.enabled==`boolean`&&(e.version===null||typeof e.version==`string`)?e:null}}catch{return null}let t=G4(e)?.base;return t&&!t.paused?{enabled:!0,accountToken:t.accountToken,version:null}:null}function Y4(e,t){try{let n=JSON.stringify(t);return localStorage.setItem(q4(e),n),localStorage.getItem(q4(e))===n}catch{return!1}}function X4(e){return K4(e)}var Z4=`tens_guides_device_seen`,Q4=()=>{try{let e=JSON.parse(localStorage.getItem(Z4)??`{}`);return e&&typeof e==`object`&&!Array.isArray(e)?e:{}}catch{return{}}},$4=1e80,e3=30,t3=20,n3=2**53-1,r3=[{id:`10m`,cadence:`daily`,cadenceLabel:`Daily`,label:`10 minutes`,seconds:600,stepSeconds:1,botCeilingSeconds:540,style:`Hands-on: every second counts`,warmupSeconds:[14400,21600],startExponent:[3,9],modifierCount:[1,2],automations:`mix`,checkInSeconds:null},{id:`1h`,cadence:`weekly`,cadenceLabel:`Weekly`,label:`1 hour`,seconds:3600,stepSeconds:5,botCeilingSeconds:3e3,style:`Steady: check in now and then`,warmupSeconds:[7200,14400],startExponent:[3,9],modifierCount:[1,2],automations:`buying`,checkInSeconds:null},{id:`10h`,cadence:`monthly`,cadenceLabel:`Monthly`,label:`10 hours`,seconds:36e3,stepSeconds:120,botCeilingSeconds:28800,style:`Passive: a few well-timed decisions`,warmupSeconds:[0,3600],startExponent:[3,8],modifierCount:[1,2],automations:`all`,startPaused:[`scaleUp`,`restage`,`overclock`],checkInSeconds:12600}],i3=[1,2,5],a3=Object.fromEntries(r3.map(e=>[e.id,e])),o3=[{lever:`production`,values:[.25,.5,2,4],describe:e=>`Production ×${e}`},{lever:`clockSpeedPower`,values:[.5,.75,1.5,2],describe:e=>`Accelerate ^${e}`},{lever:`scaleUpPower`,values:[.5,.75,1.5,2],describe:e=>`Scale Up ^${e}`},{lever:`costMultiplier`,values:[.1,.5,5,25],describe:e=>`Costs ×${e}`}],s3=[...J.map(e=>({key:`buy:${e.id}`,group:`buy`,label:e.symbol,unlock:t=>({...t,autobuyers:{...t.autobuyers,[e.id]:1}}),set:t=>v_(e.id,t),isOn:t=>t.autobuyersEnabled?.[e.id]??!0})),...J.map(e=>({key:`tickspeed:${e.id}`,group:`tickspeed`,label:e.symbol,unlock:t=>({...t,tierTickspeedAutobuyer:{...t.tierTickspeedAutobuyer,[e.id]:!0}}),set:t=>Y_(e.id,t),isOn:t=>t.tierTickspeedAutobuyerEnabled?.[e.id]??!0})),{key:`speedUp`,group:`global`,label:`Accelerate`,unlock:e=>({...e,autoGlobalTickspeed:!0}),set:I1,isOn:e=>e.autoGlobalTickspeedEnabled??!0},{key:`scaleUp`,group:`global`,label:`Scale Up`,unlock:e=>({...e,autoScaleUp:!0}),set:F1,isOn:e=>e.autoScaleUpEnabled??!0},{key:`restage`,group:`global`,label:`Restage`,unlock:e=>({...e,autoXpTickspeed:!0}),set:P1,isOn:e=>e.autoXpTickspeedEnabled??!0},{key:`overclock`,group:`global`,label:`Overclock`,unlock:e=>({...e,autoOverclock:!0}),set:J_,isOn:e=>e.autoOverclockEnabled??!0}],c3=Object.fromEntries(s3.map(e=>[e.key,e])),l3=(e,t)=>!!c3[t]?.isOn(e),u3=e=>new Date(e).toISOString().slice(0,10),d3=(e,t)=>{let n=a3[e]?.cadence??`daily`;if(n===`monthly`)return new Date(t).toISOString().slice(0,7);if(n===`weekly`){let e=new Date(t),n=new Date(Date.UTC(e.getUTCFullYear(),e.getUTCMonth(),e.getUTCDate()));n.setUTCDate(n.getUTCDate()+4-(n.getUTCDay()||7));let r=Math.ceil(((n-Date.UTC(n.getUTCFullYear(),0,1))/864e5+1)/7);return`${n.getUTCFullYear()}-W${String(r).padStart(2,`0`)}`}return u3(t)},f3=(e,t)=>{let n=a3[e]?.cadence??`daily`,r=new Date(t),i=r.getUTCFullYear(),a=r.getUTCMonth(),o=r.getUTCDate();return n===`monthly`?Date.UTC(i,a+1,1)-t:n===`weekly`?Date.UTC(i,a,o+(8-(r.getUTCDay()||7)))-t:Date.UTC(i,a,o+1)-t},p3=e=>{let t=0x811c9dc5;for(let n=0;n<e.length;n++)t^=e.charCodeAt(n),t=Math.imul(t,16777619);return t>>>0},m3=e=>{let t=e>>>0;return()=>{t=t+0x6d2b79f5>>>0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}},h3=(e,[t,n])=>t+Math.floor(e()*(n-t+1)),g3=(e,t)=>{let n=s3.map(e=>e.key);if(t===`all`)return n;if(t===`buying`)return n.filter(e=>e.startsWith(`buy:`)||e===`speedUp`);let r=e()<.5,i=n.filter(t=>t===`buy:${J[0].id}`?!0:t.startsWith(`buy:`)?e()<.65:t.startsWith(`tickspeed:`)?r:e()<.5);return i.length===n.length?i.filter(e=>e!==`scaleUp`):i},_3=(e,t)=>e.runLevers===t?e:{...e,runLevers:t},v3=e=>e.startBytes*8,y3=e=>`${e.scaleUpCount??0}|${e.overclockLastClaimCompletedLevels??``}|${e.lastTierXpConsumed??0}`,b3=(e,t,n)=>{let r=_3(t,n.levers);return y3(e)===y3(r)?r:{...r,resources:{...r.resources,[zn]:v3(n)}}},x3={buyTier:{make:e=>wu(e,n3)},tierTickspeed:{make:e=>C_(e)},clockSpeed:{make:()=>Z_},scaleUp:{make:()=>E1},overclock:{make:()=>k1},restage:{make:e=>R1(e)},automation:{make:e=>Object.hasOwn(c3,e?.key??``)?c3[e.key].set(!!e.enabled):e=>e}},S3=J[J.length-1],C3=Object.entries({balance:{weight:2,amount:!0,describe:e=>`Reach a balance of ${Z(e)} B`},own:{weight:1,amount:!0,wholeUnits:!0,perTier:!0,describe:(e,t)=>`Own ${Z(e)} ${t.name}`},levels:{weight:1,perTier:!0,describe:(e,t)=>`Complete ${e} level${e===1?``:`s`} of ${t.name}`},clock:{weight:2,describe:e=>`Reach Accelerate level ${e}`},overclock:{weight:3,describe:e=>`Overclock at ${e} ${S3.symbol} levels`}}).flatMap(([e,t])=>t.perTier?J.map(n=>({key:`${e}:${n.id}`,kind:e,tier:n,...t})):[{key:e,kind:e,...t}]),w3=Object.fromEntries(C3.map(e=>[e.key,e])),T3=Object.fromEntries(C3.map(e=>[e.key,0])),E3={balance:0,clock:0,owned:{},purchaseLevels:{}},D3=(e,t=e)=>({...e,runPeaks:wo(e.runPeaks??E3,t)}),O3=(e,t,n)=>{let r=t.runPeaks,i={...n,balance:Math.max(n.balance,r.balance/8),clock:Math.max(n.clock,r.clock)};for(let e of J)i[`own:${e.id}`]=Math.max(n[`own:${e.id}`],r.owned[e.id]??0),i[`levels:${e.id}`]=Math.max(n[`levels:${e.id}`],(r.purchaseLevels[e.id]??1)-1);let a=wl(t)??0;return a!==(wl(e)??0)&&(i.overclock=Math.max(n.overclock,a)),i},k3=(e,t,n,r)=>{let i=e.game,a=b3(i,D3(pu(n,n3,{zeroOwnedAutobuyerPriority:!0})(i)),t);return r&&y3(i)!==y3(a)&&r(a),{game:a,metrics:O3(i,a,e.metrics)}},A3=(e,t,n,r,i)=>{let a=e.game,o=x3[n].make(r)(a);if(o===a)return e;let s=b3(a,D3({...o,runPeaks:a.runPeaks},o),t);return i&&y3(a)!==y3(s)&&i(s),{game:s,metrics:O3(a,s,e.metrics)}},j3=[[`clockSpeed`],...J.map(e=>e.id).reverse().map(e=>[`buyTier`,e]),[`scaleUp`],[`overclock`]],M3=(e,t,n)=>{let r=e;for(let e=0;e<t3;e++){let e=r;for(let[r,i]of j3)e=A3(e,t,r,i,n);if(e===r)break;r=e}return r},N3=e=>({...e,runPeaks:wo(E3,e)}),P3=e=>({game:e,metrics:O3(e,e,T3)}),F3=(e,t,n,r,i)=>{let a=M3(P3(e),t,i),o=[a.metrics];for(let e=0;e<r;e++)a=M3(k3(a,t,n,i),t,i),o.push(a.metrics);return o},I3=(e,t=0)=>e.map(e=>[t,e,!0]),L3=[I3([`scaleUp`,`restage`,`overclock`]),I3([`scaleUp`,`restage`]),[...I3([`scaleUp`,`restage`]),...I3([`overclock`],1)],[...I3([`scaleUp`,`restage`]),...I3([`overclock`],2)],[...I3([`scaleUp`,`restage`,`overclock`]),[1,`overclock`,!1]],[...I3([`scaleUp`,`restage`,`overclock`]),[2,`scaleUp`,!1],[2,`overclock`,!1]],I3([`overclock`,`restage`])],R3=(e,t)=>{let n=new Map;for(let[r,i,a]of e){let e=r*t;n.set(e,[...n.get(e)??[],[`automation`,{key:i,enabled:a}]])}return[...n].map(([e,t])=>({step:e,actions:t})).sort((e,t)=>e.step-t.step)},z3=(e,t,n,r,i)=>{let a=P3(e),o=[];for(let e=0;e<=r;e++){e>0&&(a=k3(a,t,n));let r=i.find(t=>t.step===e);if(r)for(let[e,n]of r.actions)a=A3(a,t,e,n);o.push(a.metrics)}return o},B3=(e,t)=>{if(!(e>0))return 0;let n=10**(Math.floor(Math.log10(e))-t+1),r=Math.floor(e/n)*n;for(;r>e;)r-=n;return r},V3=e=>({scaleUps:Math.max(0,...Object.values(e.scaleUpTierCounts??{})),overclock:wl(e)??0}),H3=(e,t,n,r)=>{let i=Math.max(t,r);if(!e.amount)return n>i?n:null;for(let e=1;e<=4;e++){let t=B3(n,e);if(t>i)return t}return null},U3=(e,t)=>{let n=[...t],r=[];for(;n.length>0;){let t=e()*n.reduce((e,t)=>e+t.weight,0),i=n.findIndex(e=>(t-=e.weight)<0);i<0&&(i=n.length-1),r.push(...n.splice(i,1))}return r},W3=(e,t,n,r=``)=>{let i=a3[t],a=n===`fallback`,o=p3(`${r?`${r}|`:``}${e}|${t}|v12|${n}`),s=m3(o),c=a?1e6:i3[Math.floor(s()*i3.length)]*10**h3(s,i.startExponent),l=[];if(!a){let e=[...o3],t=h3(s,i.modifierCount);for(let n=0;n<t;n++){let[t]=e.splice(Math.floor(s()*e.length),1);l.push({lever:t.lever,value:t.values[Math.floor(s()*t.values.length)]})}}let u=Object.fromEntries(l.map(e=>[e.lever,e.value])),d=a?[]:g3(s,i.automations),f=!!i.checkInSeconds&&!a,p=a?0:h3(s,i.warmupSeconds.map(e=>e/e3))*e3,m=i.seconds/i.stepSeconds,h=m/2,g=i.botCeilingSeconds/i.stepSeconds,_=a?g:h+1+Math.floor(s()*(g-h)),v={dateId:e,formatId:t,seed:o,generatorVersion:12,limitSeconds:i.seconds,stepSeconds:i.stepSeconds,startBytes:c,levers:u,conditions:l.map(e=>o3.find(t=>t.lever===e.lever).describe(e.value)),automations:d},y=Cs();y.resources={...y.resources,[zn]:v3(v)};for(let e of d)y=c3[e].unlock(y);y=N3(_3(y,u));let b=y;F3(y,v,e3,p/e3,e=>{b=e});for(let e of a?[]:i.startPaused??[])b=b3(b,c3[e].set(!1)(b),v);b=N3(b);let x=[P3(b).metrics];for(let e=P3(b),t=0;t<m;t++)e=k3(e,v,i.stepSeconds),x.push(e.metrics);if(x[m].balance>1e80)return null;let S=x[m],C=a?C3:U3(s,C3),w=(e,t)=>{let n=H3(e,t[h][e.key],t[_][e.key],S[e.key]);if(n===null)return null;let r=t.findIndex(t=>t[e.key]>=n)*i.stepSeconds;return r>=i.seconds/2&&r<=i.botCeilingSeconds?{objective:e,target:n,botSeconds:r}:null},T=null;if(f){let e=L3.map(e=>R3(e,i.checkInSeconds/i.stepSeconds)).map(e=>({plan:e,series:z3(b,v,i.stepSeconds,_,e)})).filter(e=>e.series[_].balance<=$4);for(let t of C){let n=e.reduce((e,n)=>!e||n.series[_][t.key]>e.series[_][t.key]?n:e,null),r=n&&w(t,n.series);if(r){T={...r,plan:n.plan};break}}}else{let e=F3(b,v,i.stepSeconds,_);if(e[_].balance>1e80)return null;for(let t of C)if(T=w(t,e)){T={...T,plan:null};break}}if(!T)return null;let{objective:E,target:D,botSeconds:O,plan:k}=T;return{def:{...v,objective:{key:E.key,kind:E.kind,target:D,label:E.describe(D,E.tier)},headStart:V3(b)},startGame:b,validation:{attempt:n,warmupSeconds:p,botSeconds:O,plan:k}}},G3=new Map,K3=(e,t,n=``)=>{let r=`${n}|${e}|${t}`,i=G3.get(r);if(!i){for(let r=0;r<8&&!i;r++)i=W3(e,t,r,n);i??=W3(e,t,`fallback`),G3.size>64&&G3.clear(),G3.set(r,i)}return i},q3=(e,t)=>K3(e,t).def,J3=(e,t)=>{let{def:n,startGame:r}=K3(e,t);return Object.fromEntries(n.automations.map(e=>[e,l3(r,e)]))},Y3={balance:[`Byte Me`,`An eye on the balance. A finger off the Buy button.`],own:[`Tier Pressure`,`One tier takes the spotlight. How many can you put to work?`],levels:[`Going Up`,`The units are only the beginning. Take one tier to the next level.`],clock:[`Local Motion`,`Make the clock work for you.`],overclock:[`Second Wind`,`Starting over is the plan. The trick is when.`]},X3=e=>{let t=e?.objective?.kind,[n,r]=(e?.formatId===`1h`?{own:[`Unit Economics`,`The whole Factory can work toward one tier. Where will you invest?`]}:e?.formatId===`10h`?{own:[`Stock Option`,`Build up one tier without losing sight of the rest of the Factory.`],levels:[`Release Management`,`One tier has a long runway. How far can you level it up?`]}:{})[t]??Y3[t]??[`Factory Sprint`,`See what this run has in store.`];return{title:n,hook:r}};typeof DedicatedWorkerGlobalScope<`u`&&globalThis instanceof DedicatedWorkerGlobalScope&&globalThis.addEventListener(`message`,({data:e})=>{for(let{period:t,id:n}of e)globalThis.postMessage([t,n,X3(q3(t,n))])});var Z3=(e,t,n)=>K3(e,t,n),Q3=e=>e.metrics?.[e.def.objective?.key]??0,$3=e=>Q3(e)>=e.def.objective?.target,e6=(e,t=null)=>{let n=e.def.objective;if(!n)return 0;let r=Q3(e);if(r>=n.target)return 1;let i=w3[n.key]?.amount?e=>Math.log10(Math.max(1,e)):e=>e,a=i(Number.isFinite(t)?t:0),o=i(n.target)-a;return o>0?Math.min(1,Math.max(0,(i(r)-a)/o)):0},t6=/^\d{4}-\d{2}-\d{2}$/,n6=(e,t,n)=>({...e,daily:{...e.daily,runs:{...e.daily.runs,[t]:n}}}),r6=(e,t,n)=>{let r=e.daily.runs[t];if(!r)return e;let i=$3(r),a=r.simSeconds>=r.def.limitSeconds;if(!i&&!a)return e;let o=t6.test(r.def.dateId)&&a3[t].cadence!==`daily`?d3(t,r.startedAt):r.def.dateId,s=e.daily.results[o]?.[t]??{won:!1,bestSeconds:null,attempts:0},c=i?s.bestSeconds===null?r.simSeconds:Math.min(s.bestSeconds,r.simSeconds):s.bestSeconds,l={won:s.won||i,bestSeconds:c,attempts:s.attempts+1,lastOutcome:i?`won`:`expired`,lastFinishedAt:n},u=n6(e,t,null);return{...u,daily:{...u.daily,results:{...u.daily.results,[o]:{...u.daily.results[o],[t]:l}}}}},i6=(e,t,n)=>({def:e,game:t,startedAt:n,lastTickAt:n,simSeconds:0,metrics:P3(t).metrics}),a6=(e,t)=>{let{stepSeconds:n,limitSeconds:r}=e.def,i=Math.max(0,Math.round((r-e.simSeconds)/n)),a=Math.min(i,Math.max(0,Math.floor((t-e.lastTickAt)/1e3/n))),o=t<e.lastTickAt?t:e.lastTickAt+a*n*1e3;if(a===0&&o===e.lastTickAt)return e;let s={game:e.game,metrics:e.metrics},c=0;for(;c<a&&(s=k3(s,e.def,n),c++,!(s.metrics[e.def.objective.key]>=e.def.objective.target)););return{...e,...s,lastTickAt:o,simSeconds:e.simSeconds+c*n}},o6=e=>$3(e)||e.simSeconds>=e.def.limitSeconds,s6=(e,t,n)=>{if(!Object.hasOwn(x3,t))return e;let r={game:e.game,metrics:e.metrics},i=A3(r,e.def,t,n);return i===r?e:{...e,...i}},c6=(e,t,n)=>r=>{if(!Wc(r)||!a3[e]||r.daily.runs[e])return r;let i=d3(e,t);if(n&&n.period!==i)return r;let{def:a,startGame:o}=K3(i,e),s=o;for(let e of a.automations??[]){let t=n?.automations?.[e];typeof t==`boolean`&&(s=c3[e].set(t)(s))}return n6(r,e,i6(a,s,t))},l6=e=>t=>t.daily.runs[e]?n6(t,e,null):t,u6=(e,t)=>Number.isFinite(e.startedAt)?e.startedAt+f3(t,e.startedAt):1/0,d6=(e,t)=>e.daily?.autoPause?.[t]===!0,f6=e=>r3.some(({id:t})=>d6(e,t)),p6=(e,t,n)=>!!e&&Number.isFinite(e.pausedAt)&&!e.pauseLocked&&n<u6(e,t),m6=(e,t)=>({...e,lastTickAt:e.lastTickAt+Math.max(0,t-e.pausedAt),pausedAt:null}),h6=(e,t,n)=>{let r=e.daily.runs[t];return!!r&&!r.pauseLocked&&r.def.dateId===d3(t,n)},g6=(e,t)=>n=>{if(!h6(n,e,t))return n;let r=d6(n,e)&&p6(n.daily.runs[e],e,t),i=c6(e,t)(l6(e)(n)),a=i.daily.runs[e];return r&&a?n6(i,e,{...a,pausedAt:t}):i},_6=e=>t=>M6(e)(v6(e)(t)),v6=e=>t=>{let n=t;for(let t of r3){let r=n.daily?.runs?.[t.id];if(!r)continue;let i=r;if(i.def.generatorVersion!==12){n=n6(n,t.id,null);continue}let a=u6(i,t.id);if(Number.isFinite(i.pausedAt)){if(d6(n,t.id)&&p6(i,t.id,e))continue;i=m6(i,Math.min(e,a))}e>=a&&!i.pauseLocked&&(i={...i,pauseLocked:!0});let o=a6(i,e);o===i&&i.simSeconds<i.def.limitSeconds?i!==r&&(n=n6(n,t.id,i)):n=r6(n6(n,t.id,o),t.id,e)}return n},y6=(e,t,{fromLastTick:n=!1}={})=>r=>{if(!f6(r))return _6(t)(r);let i=n?r:_6(t)(r);for(let{id:r}of r3){let a=i.daily.runs[r];if(!a)continue;let o=u6(a,r);if(r===e&&Number.isFinite(a.pausedAt))i=n6(i,r,m6(a,Math.min(t,o)));else if(r!==e&&d6(i,r)&&!a.pauseLocked&&!Number.isFinite(a.pausedAt)){let e=n?Math.min(a.lastTickAt,t):t;e<o&&(i=n6(i,r,{...a,pausedAt:e}))}}return _6(t)(i)},b6=(e,t,n,r)=>i=>{if(!r3.some(({id:t})=>t===e)||d6(i,e)===t)return i;let a=_6(r)(i),o={...a.daily.autoPause??{}};return t?o[e]=!0:delete o[e],y6(n,r)({...a,daily:{...a.daily,autoPause:o}})},x6=(e,t,n,r)=>i=>{if(!Object.hasOwn(x3,t))return i;let a=_6(r)(i),o=a.daily.runs[e];if(!o)return a;if(p6(o,e,r)){let r=n?.key;if(t!==`automation`||!Object.hasOwn(c3,r)||!o.def.automations?.includes(r)||typeof n.enabled!=`boolean`)return a;let i=c3[r].set(n.enabled)(o.game);return i===o.game?a:n6(a,e,{...o,game:i})}let s=s6(o,t,n);return s===o?a:M6(r)(r6(n6(a,e,s),e,r))},S6={"10m":`booster`,"1h":`nextBooster`,"10h":`monthlySpeed`},C6=864e5,w6=e=>Date.parse(`${e}T00:00:00Z`),T6=e=>new Date(e).toISOString().slice(0,10),E6=(e,t)=>{let n=Math.max(1,ul(e));return t===`1h`?Math.min($r.length,n+1):n},D6=(e,t)=>`${e}|${t}`,O6=(e,t)=>{let n=e.daily?.results??{},r=e.daily?.repairs??{},i=Object.keys(n).filter(e=>t6.test(e)&&n[e]?.[`10m`]?.won).sort();if(i.length===0)return{streak:0,repair:null,forfeited:!1,run:0,milestones:0,milestoneDates:[]};let a=d3(`10m`,t),o=e.daily?.runs?.[`10m`]?.def?.dateId,s=w6(i[0]),c=w6(a),l=0,u=0,d=[],f=[],p=!1;for(let e=s;e<=c;e+=C6){let t=T6(e);if(n[t]?.[`10m`]?.won)l+=1,u+=1,f=[],p=!1,u>=10&&(d.push(t),u=0);else if(t===a||t===o){t!==a&&(u=0);continue}else{if(u=0,r[t]){f=[];continue}if(p)continue;f.push(t),l=Math.max(0,l-10),f.length>=10&&(p=!0,l=0,f=[])}}let m=T6(c-10*C6),h=f.filter(e=>e>=m),g=h.length>0?{dates:h,cost:h.length*(h.length+1)/2}:null;return{streak:l,repair:g,forfeited:p,run:u,milestones:d.length,milestoneDates:d}},k6=(e,t,n=O6(e,t))=>{let r=u3(t),i=w6(r),a=e.daily??{},o=a.results??{},s=a.runs?.[`10m`]?.def?.dateId,c=new Set(n.repair?.dates??[]),l=a.checkpointReceipts??{},u=o[r]?.[`10m`]?.won?i:i-C6,d=T6(u-9*C6),f=Object.keys(o).some(e=>t6.test(e)&&e<d&&o[e]?.[`10m`]?.won);return Array.from({length:10},(e,t)=>{let n=T6(u-(10-t-1)*C6),r;return o[n]?.[`10m`]?.won?(r=`won`,f=!0):r=a.repairs?.[n]?`repaired`:n===s?`pending`:c.has(n)?`repairable`:f?`missed`:`empty`,{date:n,status:r,checkpoints:l[n]??0}})},A6=e=>{let t=Object.entries(e.daily?.rewarded??{}).filter(([e,t])=>e.endsWith(`|10h`)&&t===!0).length,n=Object.values(e.daily?.repairs??{}).reduce((e,t)=>e+(Number.isFinite(t)?t:1),0);return Math.max(0,t+(e.daily?.streakPaid??0)-n)},j6=e=>{let t=[];for(let[n,r]of Object.entries(e.daily?.results??{}))for(let i of r3){let a=D6(n,i.id);if(S6[i.id]===`monthlySpeed`||!r?.[i.id]?.won||e.daily?.rewarded?.[a])continue;let o=e.daily?.rewardTiers?.[a]??E6(e,i.id);t.push({key:a,periodId:n,formatId:i.id,tier:o,full:fh(e,o)<1})}return t},M6=e=>t=>{if(!t.daily)return t;let n=t,r=t.daily.rewarded??{},i=t.daily.rewardTiers??{},a=i,o=0;for(let[e,i]of Object.entries(t.daily.results??{}))for(let t of r3){let s=D6(e,t.id);if(i?.[t.id]?.won&&!r[s]){if(S6[t.id]===`monthlySpeed`)o+=1,r={...r,[s]:`monthlySpeed`};else{{let e=a[s]??E6(n,t.id);a[s]===void 0&&(a={...a,[s]:e});let r=(fh(n,e)<1?fl(e):dl(e))(n);if(r===n)continue;n=r}r={...r,[s]:!0}}}}let s=r===t.daily.rewarded&&a===i?n:{...n,daily:{...n.daily,rewarded:r,rewardTiers:a}},{streak:c,milestones:l,milestoneDates:u}=O6(s,e),d=s.daily.streakPaid??0,f=Math.max(d,l),p=A6({daily:{...s.daily,streakPaid:f}}),m=(s.daily.monthlySpeedWins??0)+o;if(s===t&&c===t.daily.streak&&p===t.daily.checkpoints&&f===d)return t;let h=s.daily.checkpointReceipts??{};if(f>d){let t=T6(w6(u3(e))-10*C6);h=Object.fromEntries(Object.entries(h).filter(([e])=>e>=t));for(let e of u.slice(d))e>=t&&(h[e]=(h[e]??0)+1)}return{...s,daily:{...s.daily,streak:c,checkpoints:p,streakPaid:f,checkpointReceipts:h,monthlySpeedWins:m}}},N6=e=>t=>{let{repair:n}=O6(t,e);if(!n||A6(t)<n.cost)return t;let r={...t.daily.repairs??{}};return n.dates.forEach((e,t)=>{r[e]=t+1}),M6(e)({...t,daily:{...t.daily,repairs:r}})},P6=(e,t)=>Wc(e)?r3.filter(({id:n})=>!e.daily?.runs?.[n]&&!e.daily?.results?.[d3(n,t)]?.[n]).length:0,F6=6048e5,I6=Date.UTC(2020,0,1),L6=Date.UTC(2100,0,1),R6=20,z6=/^\d{4}-W\d{2}$/,B6=/^\d{4}-\d{2}-\d{2}$/,V6=e=>ir.enabled&&Wc(e),H6=e=>Math.min(10,Math.max(0,Math.floor(Number.isFinite(e)?e:0))),U6=e=>Math.max(1,H6(e)),W6=e=>{let t=U6(e),n=t<10?(10-t)*10:0,r=(t-1)*10;return{up:n,stay:100-n-r,down:r}},G6=(e,t)=>{let n=U6(e),{up:r,stay:i}=W6(n);return t<=r?H6(n+1):t<=r+i?n:H6(n-1)},K6=(e,t)=>{let n=1;for(let r=1;r<=t;r++)n=n*(e-t+r)/r;return n},q6=e=>K6(9,U6(e)-1)/512,J6=e=>{let t=U6(e),n=0;for(let e=1;e<t;e++)n+=q6(e);return[n,n+q6(t)]},Y6=e=>10**(or*(.5-e)),X6=e=>{let t=0x811c9dc5;for(let n=0;n<e.length;n++)t^=e.charCodeAt(n),t=Math.imul(t,16777619);return t>>>0},Z6=e=>{let t=e||1;return()=>{t=t+0x6d2b79f5>>>0;let e=t;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}},Q6=e=>11-H6(e),$6=({won:e,seconds:t,limitSeconds:n,progress:r})=>e&&Number.isFinite(t)&&t>0?t:r>0&&Number.isFinite(n)&&n>0?n/Math.min(r,1):1/0,eb=(e,t)=>{if(!(Number.isFinite(e)&&e>0&&Number.isFinite(t)&&t>0))return 0;let n=100*t/e;return Number.isFinite(n)?n:0},tb=(e,t)=>{let n=U6(t),[r,i]=J6(n),a=Z6(X6(`hackathon|${e}|L${n}`)),o=[];for(let e=0;e<99;e++){let t=Y6(r+(e+.5)/99*(i-r)),n=0;for(let e=0;e<7;e++)n+=100/(t*10**(sr*(2*a()-1)));o.push(n)}return o.sort((e,t)=>t-e)},nb=(e,t)=>1+t.filter(t=>t>e).length,rb=e=>{let t=new Date(e);return Date.UTC(t.getUTCFullYear(),t.getUTCMonth(),t.getUTCDate())-(t.getUTCDay()+6)%7*864e5},ib=e=>{let t=new Date(rb(e)),n=new Date(t.getTime()+2592e5),r=n.getUTCFullYear(),i=Math.ceil(((n-Date.UTC(r,0,1))/864e5+1)/7);return`${r}-W${String(i).padStart(2,`0`)}`},ab=()=>({level:0,joinedWeek:null,joinedAt:null,settledAt:null,problems:{},practice:{weekId:null,used:0},results:{},run:null,lastRun:null,seenDay:null,clock:{offsetMs:0,syncedAt:null}}),ob=e=>Number.isFinite(e)&&e>=I6&&e<L6?rb(e):null,sb=e=>typeof e==`object`&&!!e&&!Array.isArray(e),cb=e=>Number.isFinite(e)&&e>0?e:0,lb=e=>{let t=ab();if(!sb(e))return t;let n=(e,t,n)=>Object.fromEntries(Object.entries(sb(e)?e:{}).filter(([e,n])=>t.test(e)&&sb(n)).map(([e,t])=>[e,n(t)]));return{level:ob(e.joinedAt)===null?0:H6(e.level),joinedWeek:typeof e.joinedWeek==`string`&&z6.test(e.joinedWeek)?e.joinedWeek:null,joinedAt:ob(e.joinedAt),settledAt:ob(e.joinedAt)===null?null:ob(e.settledAt)??ob(e.joinedAt),problems:n(e.problems,B6,e=>({attempts:Math.min(11,Math.floor(cb(e.attempts))),bestPoints:cb(e.bestPoints)})),practice:sb(e.practice)&&typeof e.practice.weekId==`string`&&z6.test(e.practice.weekId)?{weekId:e.practice.weekId,used:Math.min(5,Math.floor(cb(e.practice.used)))}:t.practice,results:n(e.results,z6,e=>({level:H6(e.level),rank:e.rank===null?null:Math.min(100,Math.max(1,Math.floor(e.rank)||100)),outcome:[`up`,`stay`,`down`].includes(e.outcome)?e.outcome:`stay`,points:cb(e.points)})),run:db(e.run),lastRun:fb(e.lastRun),clock:{offsetMs:ub(e.clock?.offsetMs)&&Math.abs(e.clock.offsetMs)<316224e5?e.clock.offsetMs:0,syncedAt:null},seenDay:typeof e.seenDay==`string`&&B6.test(e.seenDay)&&ob(Date.parse(`${e.seenDay}T00:00:00Z`))!==null?e.seenDay:null}},ub=e=>Number.isFinite(e),db=e=>sb(e)&&typeof e.problemId==`string`&&B6.test(e.problemId)&&sb(e.def)&&sb(e.def.objective)&&sb(e.game)&&sb(e.metrics)&&[e.startedAt,e.lastTickAt,e.simSeconds,e.referenceSeconds,e.def.objective.target].every(ub)&&e.def.stepSeconds>0&&e.def.limitSeconds>0?{...e,practice:e.practice===!0,startValue:cb(e.startValue)}:null,fb=e=>sb(e)&&typeof e.problemId==`string`&&B6.test(e.problemId)?{problemId:e.problemId,practice:e.practice===!0,won:e.won===!0,seconds:ub(e.seconds)?e.seconds:null,points:cb(e.points)}:null,pb=e=>e.hackathon??ab(),mb=e=>new Date(e).toISOString().slice(0,10),hb=e=>ib(Date.parse(`${e}T00:00:00Z`)),gb=e=>t=>{let n=pb(t);if(!V6(t)||n.joinedAt!==null)return t;let r=rb(e);return{...t,hackathon:{...n,joinedWeek:ib(e),joinedAt:r,settledAt:r}}},_b=e=>mb(e),vb=(e,t)=>Math.max(0,Q6(pb(e).level)-(pb(e).problems[t]?.attempts??0)),yb=(e,t)=>e.seenDay!==null&&e.seenDay!==void 0&&t<e.seenDay,bb=e=>t=>{let n=pb(t),r=_b(e);return n.joinedAt===null||n.seenDay&&n.seenDay>=r?t:{...t,hackathon:{...n,seenDay:r}}},xb=(e,t)=>n=>{let r=pb(n);if(!V6(n)||r.joinedAt===null||r.settledAt!==rb(t)||e!==_b(t)||yb(r,e)||vb(n,e)<=0)return n;let i=r.problems[e]??{attempts:0,bestPoints:0};return{...n,hackathon:{...r,problems:{...r.problems,[e]:{...i,attempts:i.attempts+1}}}}},Sb=(e,t,n)=>r=>{let i=pb(r),a=i.problems[e];return!V6(r)||!a||a.attempts<=0||e!==_b(n)||!Number.isFinite(t)||!(t>a.bestPoints)?r:{...r,hackathon:{...i,problems:{...i.problems,[e]:{...a,bestPoints:t}}}}},Cb=(e,t)=>{let n=pb(e);if(n.level<8)return 0;let r=n.practice?.weekId===ib(t)?n.practice.used:0;return Math.max(0,5-r)},wb=e=>t=>{let n=pb(t);if(!V6(t)||n.joinedAt===null||n.settledAt!==rb(e)||Cb(t,e)<=0||yb(n,_b(e)))return t;let r=ib(e),i=n.practice?.weekId===r?n.practice.used:0;return{...t,hackathon:{...n,practice:{weekId:r,used:i+1}}}},Tb=(e,t)=>Object.entries(pb(e).problems).filter(([e])=>hb(e)===t).reduce((e,[,t])=>e+t.bestPoints,0),Eb=e=>Object.fromEntries(Object.entries(e).sort(([e],[t])=>e<t?1:-1).slice(0,10)),Db=Array(99).fill(0),Ob=(e,t,n)=>{let r=H6(e);if(!(t>0))return{rank:null,next:0};if(r===0)return{rank:null,next:1};let i=nb(t,ar.enabled?tb(n,r):Db);return{rank:i,next:Math.max(1,G6(r,i))}},kb=e=>t=>{let n=pb(t);if(n.joinedAt===null)return t;let r=rb(e),i=n.settledAt??n.joinedAt;if(i>=r)return t;let{level:a}=n;i<r-R6*F6&&(i=r-R6*F6,a=0);let o={...n.results};for(;i<r;i+=F6){let e=ib(i);if(o[e])continue;let n=Tb(t,e),{rank:r,next:s}=Ob(a,n,e);o[e]={level:a,rank:r,outcome:s>a?`up`:s<a?`down`:`stay`,points:n},a=s}let s=Object.fromEntries(Object.entries(n.problems).filter(([e])=>Date.parse(`${e}T00:00:00Z`)>=r));return{...t,hackathon:{...n,level:a,settledAt:r,problems:s,results:Eb(o)}}},Ab=864e5,jb=e=>Date.parse(`${e}T00:00:00Z`)+Ab,Mb=e=>{let{def:t,startGame:n,validation:r}=Z3(e,`10m`,`hackathon`);return{def:t,startGame:n,referenceSeconds:r.botSeconds}},Nb=e=>e6(e,e.startValue),Pb=e=>eb($6({won:$3(e),seconds:e.simSeconds,limitSeconds:e.def.limitSeconds,progress:Nb(e)}),e.referenceSeconds),Fb=(e,t)=>({...e,hackathon:{...pb(e),...t}}),Ib=(e,t)=>{let{run:n}=pb(e);if(!n)return e;let r=$3(n),i=Pb(n),a=jb(n.problemId),o=Math.max(a-Ab,Math.min(t,a-1));return Fb(n.practice?e:Sb(n.problemId,i,o)(e),{run:null,lastRun:{problemId:n.problemId,practice:n.practice,won:r,seconds:r?n.simSeconds:null,points:i}})},Lb=e=>t=>{let{run:n}=pb(t);if(!n)return t;if(n.def.generatorVersion!==12)return Fb(t,{run:null});let r=jb(n.problemId),i=a6(n,Math.min(e,r)),a=i===n?t:Fb(t,{run:i});return o6(i)||e>=r?Ib(a,e):a},Rb=e=>V6(e)||pb(e).joinedAt!==null,zb=e=>t=>Rb(t)?kb(e)(Lb(e)(bb(e)(gb(e)(t)))):t,Bb=(e,t)=>n=>!Number.isFinite(e)||!Number.isFinite(t)?n:Fb(n,{clock:{offsetMs:e,syncedAt:t}}),Vb=(e,t)=>{let n=pb(e).clock?.syncedAt;return Number.isFinite(n)&&t>=n&&t-n<=6e4},Hb=(e,{practice:t=!1}={})=>n=>{if(!Vb(n,e))return n;let r=zb(e)(n),i=e=>Fb(e,{clock:{...pb(e).clock,syncedAt:null}});if(pb(r).run)return i(r);let a=_b(e),o=t?wb(e)(r):xb(a,e)(r);if(o===r)return i(r);let{def:s,startGame:c,referenceSeconds:l}=Mb(a),u=i6(s,c,e),{clock:d}=pb(o);return Fb(o,{run:{...u,problemId:a,practice:t,startValue:Q3(u),referenceSeconds:l},clock:{...d,syncedAt:null}})},Ub=(e,t,n)=>r=>{let i=zb(n)(r),{run:a}=pb(i);if(!a)return i;let o=s6(a,e,t);if(o===a)return i;let s=Fb(i,{run:o});return o6(o)?Ib(s,n):s},Wb=e=>t=>Ib(zb(e)(t),e),Gb=e=>!!e&&Object.prototype.toString.call(e)===`[object Object]`&&(Object.getPrototypeOf(e)===null||Object.getPrototypeOf(e)===Object.prototype),Kb=new Set([`Tens`,`Thousands`,`Millions`,`Billions`,`Trillions`,`Quadrillions`,`Pentillions`,`Hexillions`,`Septillions`,`Octillions`,`Nonillions`,`Decillions`]),qb=[`resources`,`owned`,`purchased`,`purchaseLevels`,`purchaseLevelProgress`,`autobuyers`,`autobuyersEnabled`,`tickspeedLevels`,`autobuyerAttemptBudgets`,`tierProductionAccumulators`,`smartAutobuyer`,`tierTickspeedAutobuyer`,`tierTickspeedAutobuyerEnabled`,`everUnlockedTierIds`],Jb=e=>e&&Gb(e)&&Object.keys(e).some(e=>Kb.has(e)),Yb=e=>{if(!e||!Gb(e)||e.saveSchemaVersion===3)return null;if(e.resources?.Ones!==void 0)return`legacy_money_id`;let t=e.intro;if(t===void 0){if(qb.some(t=>{let n=e[t];return n&&Gb(n)&&Object.keys(n).length>0}))return`missing_intro`}else{if(t.completed!==void 0&&t.mainGameUnlocked===void 0)return`legacy_intro_gate`;if(t.storageBanks!==void 0||t.storageBanksBuiltTotal!==void 0||t.storageAutoRedeemedSizes!==void 0)return`legacy_storage_fields`}return e.prestige?.pp!==void 0&&e.prestige?.xp===void 0?`legacy_prestige_xp`:e.prestige?.level!==void 0&&e.prestige?.count===void 0?`legacy_prestige_count`:e.autobuyers&&Object.values(e.autobuyers).some(e=>e===!0||e===!1)?`legacy_boolean_autobuyers`:e.autoPrestige===!0||e.autoPrestige===!1?`legacy_boolean_auto_prestige`:qb.some(t=>Jb(e[t]))?`legacy_tier_ids`:null},Xb=[[`reboot`,`purge`],[`prestige`,`purge`],[`autoReboot`,`autoPurge`],[`autoPrestige`,`autoPurge`],[`autoRebootEnabled`,`autoPurgeEnabled`],[`autoPrestigeEnabled`,`autoPurgeEnabled`],[`autoRebootAttemptBudget`,`autoPurgeAttemptBudget`],[`autoPrestigeAttemptBudget`,`autoPurgeAttemptBudget`]],Zb=[[`latency`,`speedUp`],[`reboot`,`purge`],[`prestige`,`purge`]],Qb=[[`rebootNumber`,`purgeNumber`],[`prestigeNumber`,`purgeNumber`]],$b=(e,t)=>{if(!e||typeof e!=`object`)return e;let n={...e};for(let[e,r]of t)e in n&&(r in n||(n[r]=n[e]),delete n[e]);return n},e8=e=>{let t=$b(e,Xb);return t.automationIntervalLevels&&=$b(t.automationIntervalLevels,Zb),t.automationAttemptBudgets&&=$b(t.automationAttemptBudgets,Zb),Array.isArray(t.prestigeMuseum?.history)&&(t.prestigeMuseum={...t.prestigeMuseum,history:t.prestigeMuseum.history.map(e=>$b(e,Qb))}),t},t8=e=>!!e&&Object.prototype.toString.call(e)===`[object Object]`&&(Object.getPrototypeOf(e)===null||Object.getPrototypeOf(e)===Object.prototype),n8=e=>{let{saveSchemaVersion:t,...n}=e;return n},r8=e=>{if(!t8(e))return{ok:!1,reason:`invalid_payload`};if(e.saveSchemaVersion===3)return{ok:!0,payload:n8(e)};if(e.saveSchemaVersion===1||e.saveSchemaVersion===2)return{ok:!0,payload:e8(n8(e))};let t=Yb(e);return t?{ok:!1,reason:t}:{ok:!0,payload:e8(e)}},i8=e=>!!e&&Object.prototype.toString.call(e)===`[object Object]`&&(Object.getPrototypeOf(e)===null||Object.getPrototypeOf(e)===Object.prototype),a8=e=>JSON.parse(e,(e,t)=>{if(e!==`__proto__`&&e!==`constructor`&&e!==`prototype`)return t}),o8=()=>T8(),s8=(e,t=o8())=>{if(!t)return r8(e);if(!e||typeof e!=`object`||Array.isArray(e))return{ok:!1,reason:`invalid_payload`};let{saveSchemaVersion:n,...r}=e;return{ok:!0,payload:e8(r)}},c8=`tens_game_state`,l8=`tens_last_save_timestamp`,u8=`tens_saves_meta`,d8=`dev`,f8=`tens_dev_state`,p8=`tens_dev_timestamp`,m8=`TENS-SUPPORT`,h8=e=>`tens_icloud_before_copy_${e}`,g8=e=>e===d8?f8:e===`0`?c8:`tens_slot_${e}_state`,_8=e=>e===d8?p8:e===`0`?l8:`tens_slot_${e}_timestamp`,v8=e=>`Game ${e+1}`,y8=()=>({activeSlotId:`0`,unlockedSlotCount:1,supporterUnlocked:!1,supporterSource:null,slots:[{id:`0`,name:v8(0)}]}),b8=()=>{try{let e=localStorage.getItem(u8);return e?a8(e):null}catch{return null}},x8=e=>{try{localStorage.setItem(u8,JSON.stringify(e))}catch{}},S8=e=>{let t=e.supporterUnlocked?3:1,n=[],r=new Map;if(e.slots)for(let t of e.slots)r.set(t.id,t);for(let e=0;e<t;e+=1){let t=String(e);n.push(r.get(t)??{id:t,name:v8(e)})}let i=n.some(t=>t.id===e.activeSlotId)?e.activeSlotId:`0`;return{...e,unlockedSlotCount:t,activeSlotId:i,slots:n,supporterUnlocked:!!e.supporterUnlocked,supporterSource:e.supporterSource??null}},C8=e=>{let t=y8();if(!i8(e))return t;let n=!!e.supporterUnlocked,r=new Map;if(Array.isArray(e.slots))for(let t of e.slots){if(!i8(t))continue;let e=String(t.id??``);if(!/^\d+$/.test(e))continue;let n=Number(e);n<0||n>=3||r.set(e,{id:e,name:typeof t.name==`string`&&t.name.trim()&&t.name.trim()!==`Save ${n+1}`?t.name.trim():v8(n)})}return S8({...t,supporterUnlocked:n,supporterSource:e.supporterSource===`code`||e.supporterSource===`dummy_purchase`?e.supporterSource:n?`code`:null,activeSlotId:String(e.activeSlotId??`0`),slots:Array.from(r.values())})},w8=()=>{let e=C8(b8());return x8(e),e},T8=()=>!1,E8=()=>T8()?d8:w8().activeSlotId,D8=e=>!1,O8=(e,t)=>e.activeSlotId===t||!1,k8=e=>{try{return localStorage.getItem(g8(e))!=null}catch{return!1}},A8=()=>{let e=w8();return[{...e.slots.find(t=>t.id===e.activeSlotId),unlocked:!0,isActive:!0,isEmpty:!k8(e.activeSlotId)}]},j8=e=>{if(T8())return{ok:!1,reason:`dev_mode_active`};let t=String(e),n=w8();if(!O8(n,t))return{ok:!1,reason:`locked`};if(n.activeSlotId===t)return{ok:!0,already:!0,meta:n};let r={...n,activeSlotId:t};return x8(r),{ok:!0,meta:r}},M8=(e,t)=>{let n=String(e),r=w8();if(!O8(r,n))return{ok:!1,reason:`locked`};let i=String(t??``).trim();if(!i)return{ok:!1,reason:`empty`};let a=r.slots.findIndex(e=>e.id===n);if(a<0)return{ok:!1,reason:`missing`};let o=r.slots.map((e,t)=>t===a?{...e,name:i.slice(0,40)}:e),s={...r,slots:o};return x8(s),{ok:!0,meta:s}},N8=e=>({ok:!1,reason:`unavailable`}),P8=()=>!1,F8=()=>({ok:!1,reason:`unavailable`}),I8=()=>{let e=w8();return e.slots.find(t=>t.id===e.activeSlotId)?.name??v8(0)},L8=(e=!1)=>{if(e)return`Reset Sandbox progress and start from the Byte Foundry? This cannot be undone.`;let t=w8(),n=I8(),r=[];return t.unlockedSlotCount>1&&r.push(`other game slots`),t.supporterUnlocked&&r.push(`your Supporter unlock`),`Erase "${n}" (current game) and start over from the Byte Foundry?${r.length?`\n\nKept: ${r.join(` and `)}.`:``}\n\nThis cannot be undone.`},R8=e=>`Clear "${e?.name??`this game`}"${e?.isActive?` (currently active — you will restart at the Byte Foundry)`:``}?\n\nOther slots and your Supporter unlock (if any) stay.\n\nThis cannot be undone.`,z8=()=>`Erase ALL game progress on this device?\n\n${w8().supporterUnlocked?`Your Supporter unlock and slot names stay.`:`Slot names stay.`}\n\nThis cannot be undone.`,B8=e=>{try{localStorage.removeItem(g8(e)),localStorage.removeItem(_8(e)),localStorage.removeItem(rx(e)),localStorage.removeItem(h8(e))}catch{}},V8=e=>{if(T8())return{ok:!1,reason:`dev_mode_active`};let t=String(e),n=w8();return O8(n,t)?X4(t)?(B8(t),{ok:!0,clearedActive:n.activeSlotId===t,meta:n}):{ok:!1,reason:`storage_error`}:{ok:!1,reason:`locked`}},H8=()=>T8()?{ok:!1,reason:`dev_mode_active`}:{ok:!1,reason:`unavailable`},U8=e=>{try{let t=E8(),n=(e??localStorage).getItem(g8(t));return n?a8(n):null}catch{return null}},W8=()=>{let e=E8(),t=U8();if(!t)return null;let n=s8(t);return n.ok?null:(X4(e)&&B8(e),o8()?null:n.reason)},G8=(e,t)=>({...e,...t??{}}),K8=e=>i8(e)&&!(`depositedUnits`in e)&&(`deposits`in e||`transfers`in e),q8=e=>K8(e)&&Array.isArray(e.transfers)?e.transfers.length:0,J8=e=>{let t=e.deposits??{},n=ei.reduce((e,n)=>e+(Number(t[n])||0)*n,0),r=Math.max(0,Number(e.purchased)||0)+q8(e);return{depositedUnits:n,fillBits:0,purchased:r,boostersUnlocked:n>0||r>0,autoConvertActive:!1,capacityLevel:Math.max(0,Number(e.capacityLevel)||0)}},Y8=(e,t)=>{let n=Ss(),r={};for(let e of Object.keys(n)){let i=t?.[e];if(K8(i)){n[e]={...n[e],...J8(i)};let t=q8(i);t>0&&(r[e]=t)}else n[e]={...n[e],...i??{}}}return{dataLakes:n,pendingComputeGrants:r}},X8=(e,t)=>{let n=Object.keys(t);if(n.length===0)return e;let r={...e};for(let e of n){let n=Number(e),i=$r[n-1];if(!i)continue;let a=t[e];r[i]=(r[i]??0)+a,n===1&&(r.computeCoresEverEarned=(r.computeCoresEverEarned??0)+a,r.computeMergePageUnlocked=(r.computeMergePageUnlocked??!1)||r.computeCoresEverEarned>=8)}return r},Z8=(e,t)=>{let n={...e,...t??{}};return Bi.forEach(e=>{let t=Number(n[e.levelField]),r=Number.isFinite(t)?Math.max(0,Math.floor(t)):0;n[e.levelField]=e.maxLevel==null?r:Math.min(r,e.maxLevel)}),n},Q8=e=>Object.fromEntries(r3.filter(({id:t})=>e===!0||e&&typeof e==`object`&&e[t]===!0).map(({id:e})=>[e,!0])),$8=e=>{let{capacity:t,foundryResetCaps:n}=e,r={};if(Number.isFinite(t)&&id(t)!==t&&(r.capacity=id(t),e.speedCapacity===void 0&&(r.speedCapacity=Wu(t))),Number.isFinite(e.speedCapacity)&&(r.speedCapacity=Wu(e.speedCapacity)),Number.isFinite(n?.capacity)){let e=id(n.capacity);r.foundryResetCaps={...n,capacity:e};let t=n.speedCapacity??(e===n.capacity?void 0:n.capacity);Number.isFinite(t)&&(r.foundryResetCaps.speedCapacity=Math.min(Wu(t),Uu(e)))}return r},ex=e=>{let t=e,n=(e,t)=>Number.isFinite(e)&&e>=0&&e<t?e:0,r=Cs(),{lastTierTickspeedXpUnlocked:i,lastTierLevelCreditAccumulator:a,autobuyerBulkLevels:o,autoPrestigeAutobuyer:s,autoPrestigeAutobuyerEnabled:c,speedUpCount:l,autoSpeedUp:u,autoSpeedUpEnabled:d,scaledAfterOverclockAvailable:f,...p}=t,{dataLakes:m,pendingComputeGrants:h}=Y8(r.intro.dataLakes,t.intro?.dataLakes),{introPingRechargeRemaining:g,tickSpeedSeconds:_,productionMultiplier:v,productionAccumulator:y,productionMilestoneTier:b,productionMilestoneTierClaims:x,computeFundedBandwidthClaims:S,computeBandwidthSacrificeIndex:C,computeMergeDurationUpgrades:w,foundrySpeedTrial:T,foundrySpeedBenchmark:E,foundrySpeedFills:D,foundrySpeedFillTimes:O,computeAutoBoostType:k,...A}=t.intro??{},j={...t.achievements?.earned??{}},M=t.achievements?.counters?.longestSleepHours,ee=j.hibernate===!0&&!(Number.isFinite(M)&&M>=24);return ee&&(delete j.hibernate,j.nap=!0),N2(fc(Il(js(sf(hs({...r,...p,accelerateBoughtThisCycle:typeof t.accelerateBoughtThisCycle==`boolean`?t.accelerateBoughtThisCycle:t.globalTickspeedMultiplier!=null||t.overclockLastClaimCompletedLevels!=null||(t.overclockCount??0)>0||(t.scaleUpCount??0)>0,overclockFastCapExceeded:S1(t),manualPurchaseThisCycle:typeof t.manualPurchaseThisCycle==`boolean`?t.manualPurchaseThisCycle:Object.values(t.purchased??{}).some(e=>e>0)||t.globalTickspeedMultiplier!=null||t.overclockLastClaimCompletedLevels!=null||(t.overclockCount??0)>0||(t.scaleUpCount??l??0)>0,scaleUpCount:t.scaleUpCount??l??r.scaleUpCount,scaleUpTierCounts:G8(r.scaleUpTierCounts,t.scaleUpTierCounts??Object.fromEntries(Object.keys(r.scaleUpTierCounts).map(e=>[e,t.scaleUpCount??l??0]))),prestigeSpeedBonusUnlocked:t.prestigeSpeedBonusUnlocked===!0,autobuyerJumpStartUnlocked:t.autobuyerJumpStartUnlocked===!0,scaleUpHeadStartLevel:ac(t),factoryTuning:Ea(t),buyMaxUnlocked:t.buyMaxUnlocked===!0,autoScaleUp:t.autoScaleUp??u??r.autoScaleUp,autoScaleUpEnabled:t.autoScaleUpEnabled??d??r.autoScaleUpEnabled,resources:G8(r.resources,(({bytes:e,...t})=>t)(t.resources??{})),owned:G8(r.owned,t.owned),purchased:G8(r.purchased,t.purchased),purchaseLevels:G8(r.purchaseLevels,t.purchaseLevels),purchaseLevelProgress:G8(r.purchaseLevelProgress,t.purchaseLevelProgress),autobuyers:G8(r.autobuyers,t.autobuyers),autobuyersEnabled:G8(r.autobuyersEnabled,t.autobuyersEnabled),tickspeedLevels:G8(r.tickspeedLevels,t.tickspeedLevels),autobuyerAttemptBudgets:G8(r.autobuyerAttemptBudgets,t.autobuyerAttemptBudgets),tierProductionAccumulators:G8(r.tierProductionAccumulators,t.tierProductionAccumulators),autobuyerIntervalLevels:G8(r.autobuyerIntervalLevels,t.autobuyerIntervalLevels),automationIntervalLevels:{...r.automationIntervalLevels,...t.automationIntervalLevels??{}},tierTickspeedIntervalLevels:G8(r.tierTickspeedIntervalLevels,t.tierTickspeedIntervalLevels),automationAttemptBudgets:{...r.automationAttemptBudgets,...t.automationAttemptBudgets??{}},tierTickspeedAttemptBudgets:G8(r.tierTickspeedAttemptBudgets,t.tierTickspeedAttemptBudgets),autoOverclock:t.autoOverclock??r.autoOverclock,autoOverclockEnabled:t.autoOverclockEnabled??r.autoOverclockEnabled,computeAutoChargeEnabled:t.computeAutoChargeEnabled??r.computeAutoChargeEnabled,tierTickspeedAutobuyer:G8(r.tierTickspeedAutobuyer,t.tierTickspeedAutobuyer),tierTickspeedAutobuyerEnabled:G8(r.tierTickspeedAutobuyerEnabled,t.tierTickspeedAutobuyerEnabled),everUnlockedTierIds:G8(r.everUnlockedTierIds,t.everUnlockedTierIds),purge:{...r.purge,...t.purge??{},points:Number.isFinite(t.purge?.points)?Math.max(0,$a(t.purge.points)):r.purge.points,unboundedUnlocked:!!t.purge?.unboundedUnlocked,dividend:Xa(t.purge?.dividend),remindMeLaterWait:null},challenges:{...r.challenges,...t.challenges??{},completed:{...t.challenges?.completed??{}},run:{...r.challenges.run,...t.challenges?.run??{}},bestSeconds:{...t.challenges?.bestSeconds??{}},pausedFactory:u1(t.challenges?.pausedFactory,t.challenges?.active)},achievements:{earned:j,counters:{...r.achievements.counters,...t.achievements?.counters??{},...ee?{longestSleepHours:Math.max(4,Number.isFinite(M)?M:0)}:{},...t.eons?.balance>(t.achievements?.counters?.kernelsEarned??0)?{kernelsEarned:t.eons.balance}:{}}},daily:{runs:{...t.daily?.runs??{}},results:t.daily&&!t.daily.rewarded?Object.fromEntries(Object.entries(t.daily.results??{}).map(([e,t])=>{if(!/^\d{4}-\d{2}-\d{2}$/.test(e)||!t?.[`10h`])return[e,t];let{"10h":n,...r}=t;return[e,r]})):{...t.daily?.results??{}},rewarded:t.daily&&!t.daily.rewarded?Object.fromEntries(Object.entries(t.daily.results??{}).flatMap(([e,t])=>[`10m`,`1h`].filter(e=>t?.[e]?.won).map(t=>[`${e}|${t}`,!0]))):{...t.daily?.rewarded??{}},rewardTiers:{...t.daily?.rewardTiers??{}},repairs:{...t.daily?.repairs??{}},checkpointReceipts:{...t.daily?.checkpointReceipts??{}},streak:t.daily?.streak??0,checkpoints:t.daily?.checkpoints??0,streakPaid:t.daily?.streakPaid??0,monthlySpeedWins:t.daily?.monthlySpeedWins??0,autoPause:Q8(t.daily?.autoPause)},hackathon:lb(t.hackathon),era:{...r.era,...t.era??{},...t.era?.resetTrends===void 0?{}:{resetTrends:La(t.era.resetTrends)}},eons:{...r.eons,...t.eons??{}},hyperscalerCount:t.hyperscalerCount??r.hyperscalerCount,eonsUpgrades:Z8(r.eonsUpgrades,t.eonsUpgrades),autoPurgeSettings:{...r.autoPurgeSettings,...t.autoPurgeSettings??{}},computeFlopsAutobuyers:G8(r.computeFlopsAutobuyers,t.computeFlopsAutobuyers),computeFlopsAutobuyersEnabled:G8(r.computeFlopsAutobuyersEnabled,t.computeFlopsAutobuyersEnabled),computeFlopsAutobuyerAttemptBudgets:G8(r.computeFlopsAutobuyerAttemptBudgets,t.computeFlopsAutobuyerAttemptBudgets),prestigeMuseum:{history:Array.isArray(t.prestigeMuseum?.history)?t.prestigeMuseum.history:r.prestigeMuseum.history,pinnedIds:Array.isArray(t.prestigeMuseum?.pinnedIds)?t.prestigeMuseum.pinnedIds:r.prestigeMuseum.pinnedIds},intro:X8({...r.intro,...A,...$8(A),computeDefaultBoostType:Object.hasOwn(A,`computeDefaultBoostType`)?[`burst`,`standard`,`sustain`].includes(A.computeDefaultBoostType)?A.computeDefaultBoostType:null:[`burst`,`sustain`].includes(k)?k:null,bitsRemainder:id(A.capacity??r.intro.capacity)<8e3?n(A.bitsRemainder,1):0,byteCreditRemainder:id(A.capacity??r.intro.capacity)>=8e3?n(A.byteCreditRemainder,8):0,bitrateGainLevel:A.bitrateGainLevel??Dr.length,foundrySpeedPracticeScope:Number.isInteger(A.foundrySpeedPracticeScope)&&A.foundrySpeedPracticeScope>=0&&A.foundrySpeedPracticeScope<=10?A.foundrySpeedPracticeScope:null,dataLakes:m},h),computeFlops:{pageUnlocked:!!t.computeFlops?.pageUnlocked||Math.max(0,Number(t.purge?.points)||0)>=100,owned:{...r.computeFlops.owned,...t.computeFlops?.owned??{}},cumulativeBoost:{...r.computeFlops.cumulativeBoost,...t.computeFlops?.cumulativeBoost??{}}}}))))),t.guides,t.guides?.catalog===2?void 0:Q4())},tx=(e,t=E8())=>{try{localStorage.setItem(g8(t),JSON.stringify({saveSchemaVersion:3,...e})),localStorage.setItem(_8(t),String(Date.now()))}catch{}},nx=e=>{try{let t=U8(e);if(!t)return null;let n=s8(t);return n.ok?ex(n.payload):null}catch{return null}},rx=e=>`${_8(e)}_sleep_began`,ix=(e,t=E8())=>{try{let n=rx(t),r=Number(localStorage.getItem(n));if(r>0&&r<=e)return;localStorage.setItem(n,String(e))}catch{}},ax=(e=E8())=>{try{let t=rx(e),n=Number(localStorage.getItem(t));return localStorage.removeItem(t),Number.isFinite(n)&&n>0?n:null}catch{return null}},ox=()=>{let e=E8();try{let t=localStorage.getItem(_8(e));if(!t)return null;let n=Number(t);return Number.isFinite(n)?n:null}catch{return null}},sx=()=>{if(T8())cx();else return V8(E8())},cx=()=>T8()?(B8(d8),{ok:!0}):{ok:!1,reason:`dev_mode_inactive`},lx=(e,t)=>Object.keys(t).reduce((n,r)=>{if(r===`__proto__`||r===`constructor`||r===`prototype`)return n;let i=t[r],a=e[r];return n[r]=i8(i)&&i8(a)?lx(a,i):i,n},{...e}),ux=(e,t)=>{let n;try{n=a8(e)}catch{return{ok:!1,reason:`invalid_json`}}return i8(n)?{ok:!0,state:{...i8(t)?lx(t,n):n,saveSchemaVersion:3}}:{ok:!1,reason:`invalid_json`}},dx=(e,t)=>{if(!T8())return{ok:!1,reason:`dev_mode_inactive`};let n=ux(e,t);if(!n.ok)return n;try{localStorage.setItem(f8,JSON.stringify(n.state))}catch{return{ok:!1,reason:`storage_error`}}let r=nx();return r?{ok:!0,state:r}:{ok:!1,reason:`invalid_state`}},fx=e=>JSON.stringify({saveSchemaVersion:3,...e}),px=e=>{if(!Object.keys(e).some(e=>Object.hasOwn(Cs(),e))||e.resources!==void 0&&!i8(e.resources))return!1;let t=e.resources?.base;return t===void 0||Number.isFinite(t)},mx=(e,{devBuild:t=o8()}={})=>{let n;try{n=a8(e)}catch{return{ok:!1,reason:`invalid_json`}}if(!i8(n)||Object.hasOwn(n,`sandboxId`))return{ok:!1,reason:`invalid_json`};let r=s8(n,t);return r.ok?!t&&!px(r.payload)?{ok:!1,reason:`invalid_state`}:{ok:!0,state:ex(r.payload)}:{ok:!1,reason:`incompatible_save`}},hx=e=>{let t=mx(e);if(t.ok){let e=E8();if(e!==d8&&!X4(e))return{ok:!1,reason:`storage_error`};tx(t.state)}return t},gx=e=>{try{let t=JSON.parse(localStorage.getItem(h8(e)));return typeof t?.payload==`string`&&typeof t?.savedAt==`string`?t:null}catch{return null}},_x=(e,t,n=null,r=null)=>{if(t===d8||E8()!==t)return{ok:!1,reason:`save_changed`};let i=mx(e);if(!i.ok)return i;let a=[];try{let e=Date.now(),o=Number.isFinite(n)&&n>0?Math.min(n,e):e,s=[...r===null?[]:[[h8(t),JSON.stringify({payload:r,savedAt:new Date(e).toISOString()})]],[_8(t),String(o)],[g8(t),fx(i.state)]].map(([e,t])=>[e,t,localStorage.getItem(e)]);for(let[e,t,n]of s)if(localStorage.setItem(e,t),a.push([e,n]),localStorage.getItem(e)!==t)throw Error(`iCloud restore write did not persist`);return i}catch{for(let[e,t]of a.reverse())try{t===null?localStorage.removeItem(e):localStorage.setItem(e,t)}catch{}return{ok:!1,reason:`storage_error`}}},vx=`tens_buy_max_mode`,yx=()=>{try{return localStorage.getItem(vx)===`true`}catch{return!1}},bx=e=>{try{localStorage.setItem(vx,e?`true`:`false`)}catch{}},xx=`tens_buy_unit_mode`,Sx=()=>{try{return localStorage.getItem(xx)===`true`}catch{return!1}},Cx=e=>{try{localStorage.setItem(xx,e?`true`:`false`)}catch{}},wx=`tens_theme_preference`,Tx=()=>{try{let e=localStorage.getItem(wx);return e===`dark`||e===`light`||e===`system`?e:`system`}catch{return`system`}},Ex=`tens_theme_style`,Dx=[`tens`,`tenspop`,`tensneon`,`tensretro`,`highcontrast`,`classic`,`arcade`,`forge`,`circuit`,`beige`,`bios`,`amber`,`blueprint`,`silicon`,`rpg`,`scifi`,`fantasy`,`voxel`,`candy`,`sherbet`,`mintchip`,`jelly`,`lagoon`,`lemonade`],Ox=()=>{try{let e=localStorage.getItem(Ex);return Dx.includes(e)?e:`tens`}catch{return`tens`}},kx=e=>{try{Dx.includes(e)&&localStorage.setItem(Ex,e)}catch{}},Ax=e=>{try{(e===`dark`||e===`light`||e===`system`)&&localStorage.setItem(wx,e)}catch{}},jx,Mx=({native:e=!1,platform:t=u0.getPlatform()}={})=>!1,Nx=async()=>{if(!Mx())return null;try{let e=jx??=d0(`ICloudBackup`),t=await e.status();return t.configured?{...t.onlineSaves?{onlineRead:t=>e.onlineRead(t),onlineCommit:t=>e.onlineCommit(t)}:{},...t.onlineMigrationClaims?{claimOnlineMigration:t=>e.claimOnlineMigration(t)}:{},...t.deviceSaves?{deviceAccount:()=>e.deviceAccount(),deviceRename:t=>e.deviceRename(t),deviceList:t=>e.deviceList(t),deviceBackup:t=>e.deviceBackup(t),deviceHistory:t=>e.deviceHistory(t),deviceRead:t=>e.deviceRead(t)}:{},inspect:t=>e.inspect(t),backup:t=>e.backup(t),...t.forceReconciliation?{forceReconcile:t=>e.forceReconcile(t)}:{},restore:t=>e.restore(t),fingerprint:t=>e.fingerprint(t),recoveryList:t=>e.recoveryList(t),recoveryRead:t=>e.recoveryRead(t),protectConflict:t=>e.protectConflict(t),foreground:t=>e.foreground(t),acknowledgeSnapshot:t=>e.acknowledgeSnapshot(t)}:null}catch{return null}},Px=e=>({not_configured:`iCloud backup is not configured in this build.`,no_account:`Sign in to iCloud in your device settings, then try again.`,account_changed:`The iCloud account changed. Refresh the backup and review it again.`,backup_changed:`The iCloud backup changed. Refresh and review the latest version before trying again.`,invalid_backup:`This iCloud backup could not be read.`,incompatible_backup:`This backup needs a newer version of TENS. Update the app before replacing or restoring it.`,reconciliation_pending:`The shared progress needs to be checked again. Reopen TENS before reviewing snapshots.`,reconciliation_applied:`iCloud was replaced, but this device could not finish switching. Reopen TENS to load the shared progress.`,another_device_active:`This save is being played on another device. Try again when it’s available.`,save_changed:`The active progress changed while you were reviewing this backup. Nothing was replaced.`,storage_error:`Could not save the backup on this device. Current progress was not switched. Check available storage and try again.`,too_large:`There isn’t enough iCloud space or this backup is too large. You can still use Back up progress.`})[e]??`Could not finish the iCloud request. Check your connection and try again.`,Fx=`tens_icloud_device_name`,Ix=()=>{try{let e=JSON.parse(localStorage.getItem(Fx));if(typeof e?.name==`string`&&Number.isSafeInteger(e.revision))return e}catch{}return{name:``,revision:0}},Lx=12e4,Rx=e=>e.savesMeta?.activeSlotId??`0`,zx=(e,t)=>JSON.stringify(e)===JSON.stringify(t),Bx=[`backup_changed`,`incompatible_backup`],Vx=e=>({idle:`Backs up this device automatically. Other devices keep their own progress.`,uploaded:`This device is backed up. Other devices keep their own progress.`,offline:`You can keep playing offline. Backup will retry when connected.`,no_account:`Sign in to iCloud in your device settings to back up this device.`,backup_changed:`iCloud already has a different backup from this device. Review it under Snapshots, or back up this progress instead.`})[e]??Px(e);function Hx(e){let[t,n]=(0,W.useState)(()=>Mx()?void 0:null),[r,i]=(0,W.useState)(null),[a,o]=(0,W.useState)(()=>Ix().name),[s,c]=(0,W.useState)(!1),l=(0,W.useRef)(!1),u=(0,W.useRef)(!1),d=(0,W.useRef)(!1),f=(0,W.useRef)(new Map),p=(0,W.useRef)(null),m=(0,W.useRef)(new Map),h=Rx(e),g=!(!t||e.onlineAuthoritative||e.sandboxActive||e.devModeActive),_=(0,W.useRef)(null);_.current={game:e,eligible:g},(0,W.useEffect)(()=>(l.current=!0,e.onlineAuthoritative||Nx().then(e=>{l.current&&n(e?.deviceBackup?e:null)}),()=>{l.current=!1}),[]);let v=e=>l.current&&_.current.eligible&&Rx(_.current.game)===e&&E8()===e,y=(e,t,n)=>{v(e)&&i({id:e,status:t,savedAt:n})},b=async e=>{let n=J4(e),{accountToken:r}=await t.deviceAccount()??{};if(!v(e)||!zx(J4(e),n))return null;if(typeof r!=`string`||!r)throw{code:`no_account`};let i=n?.accountToken===r;if(i&&n.enabled)return n;let a={enabled:!0,accountToken:r,version:i?n.version:null,savedAt:i?n.savedAt??null:null};if(!Y4(e,a))throw{code:`storage_error`};return a},x=async e=>{if(!v(e)||_.current.game.incompatibleSaveReason)return;if(u.current){d.current=!0;return}if(navigator.onLine===!1){y(e,f.current.get(e)?.code??`offline`);return}u.current=!0;let n=J4(e);try{let r=f.current.get(e);if(r){let{accountToken:i}=await t.deviceAccount()??{};if(!v(e))return;if(!i||i===r.account||!zx(J4(e),n)){y(e,r.code);return}if(f.current.delete(e),n=await b(e),!n)return}let i=m.current.get(e);if(i){if(!zx(n,i.before))m.current.delete(e);else if(Y4(e,i.after))m.current.delete(e),n=i.after;else throw{code:`storage_error`}}if(!n?.enabled&&(n=await b(e),!n))return;let a=_.current.game.prepareCloudUpload()?.();if(!a||!v(e)||p.current?.id===e&&p.current.account===n.accountToken&&p.current.version===n.version&&p.current.payload===a)return;let o=Ix(),s=await t.deviceBackup({slotId:e,accountToken:n.accountToken,schemaVersion:3,payload:a,deviceName:o.name,deviceNameRevision:o.revision,...n.version?{version:n.version}:{}});if(!s?.version)throw{code:`invalid_backup`};let c=J4(e);if(zx(c,n)){let t={...c,version:s.version,savedAt:s.savedAt};if(!Y4(e,t)){m.current.set(e,{before:c,after:t}),y(e,`storage_error`);return}p.current={id:e,account:n.accountToken,version:s.version,payload:a},y(e,`uploaded`,s.savedAt)}}catch(t){if(!zx(J4(e),n))return;let r=t?.code??`server_error`;if(r===`account_changed`)try{let t=await b(e);if(t&&t.accountToken!==n?.accountToken){d.current=!0;return}}catch(t){y(e,t?.code??`server_error`);return}Bx.includes(r)&&f.current.set(e,{code:r,account:n?.accountToken}),y(e,r)}finally{u.current=!1,d.current&&(d.current=!1,x(Rx(_.current.game)))}};(0,W.useEffect)(()=>{if(!g)return;i(null);let e=()=>void x(h);e();let t=window.setInterval(()=>{document.visibilityState!==`hidden`&&e()},Lx);return window.addEventListener(`online`,e),document.addEventListener(`visibilitychange`,e),()=>{window.clearInterval(t),window.removeEventListener(`online`,e),document.removeEventListener(`visibilitychange`,e)}},[h,g,t]);let S=async()=>{if(!v(h))return!1;c(!0);try{let e=await t.deviceList({slotId:h});if(!v(h))return!1;if(typeof e?.accountToken!=`string`||!e.accountToken||!Array.isArray(e.entries))throw{code:`invalid_backup`};let n=e.entries.find(t=>t?.id===e.localId&&typeof t.version==`string`);if(n&&n.schemaVersion>3)throw{code:`incompatible_backup`};if(!Y4(h,{enabled:!0,accountToken:e.accountToken,version:n?.version??null,savedAt:n?.savedAt??null}))throw{code:`storage_error`};return f.current.delete(h),m.current.delete(h),p.current=null,y(h,`idle`),x(h),!0}catch(e){return y(h,e?.code??`server_error`),!1}finally{l.current&&c(!1)}},C=async e=>{if(!v(h))return!1;let n=typeof e==`string`?e.trim().slice(0,40):``,r=Math.max(Date.now(),Ix().revision+1);try{if(localStorage.setItem(Fx,JSON.stringify({name:n,revision:r})),Ix().revision!==r)return!1}catch{return!1}o(n);let i=J4(h);if(i?.enabled&&t.deviceRename)try{await t.deviceRename({slotId:h,accountToken:i.accountToken,deviceName:n,deviceNameRevision:r})}catch(e){y(h,e?.code??`server_error`)}return!0},w=e=>{if(!v(h))return;let t=J4(h);if(e&&t?.accountToken===e.accountToken){if(!Y4(h,{...t,enabled:!0,version:e.version})){y(h,`storage_error`);return}f.current.delete(h),m.current.delete(h)}x(h)},T=g?J4(h):null;return{backend:t,eligible:g,linked:!!T?.enabled,busy:s,backUpThisProgress:S,afterCopy:w,deviceName:a,renameDevice:C,status:r?.id===h?r.status:`idle`,savedAt:r?.id===h&&r.savedAt?r.savedAt:T?.savedAt}}var Ux=(e=U4())=>{let[t,n]=(0,W.useState)(null);return(0,W.useEffect)(()=>{let t=!0,r=e.subscribeEntitlements(e=>{t&&n(e)});return e.getEntitlements().then(e=>{t&&n(e)}).catch(()=>{}),()=>{t=!1,r()}},[e]),t},Wx=!1,Gx=(e,t=!0)=>!t||d4.includes(e),Kx=(e,t,n=Wx)=>!n||d4.includes(e)||t===null||!!t?.themeBundle||!!t?.themes?.includes(e),qx=({saved:e,preview:t=null,entitlements:n,forSale:r=Wx,hidePaid:i=!0})=>t&&Gx(t,i)?t:Gx(e,i)&&Kx(e,n,r)?e:t4,Jx=`tens_achievement_notification_seconds`,Yx=e=>Number.isInteger(e)&&e>=3&&e<=15,Xx=()=>{try{let e=Number(localStorage.getItem(Jx));if(Yx(e))return e}catch{}return 10},Zx=e=>{if(!Yx(e))return!1;try{localStorage.setItem(Jx,String(e))}catch{}return!0},Qx={swipeDismiss:`tens_achievement_swipe_dismiss`,tapExpand:`tens_achievement_tap_expand`},$x={swipeDismiss:!0,tapExpand:!0},e5=()=>{try{return Object.fromEntries(Object.entries(Qx).map(([e,t])=>[e,localStorage.getItem(t)!==`off`]))}catch{return $x}},t5=(e,t)=>{try{localStorage.setItem(Qx[e],t?`on`:`off`)}catch{}},n5=q.div`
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
`,r5=q.div`
  background: ${e=>e.theme.color.surfaceRaised};
  border: 1px solid ${e=>e.theme.color.warn};
  border-radius: ${e=>e.theme.radius.md};
  box-shadow: ${e=>e.theme.shadow.md};
  color: ${e=>e.theme.color.text};
  max-width: 26rem;
  pointer-events: ${e=>e.$interactive?`auto`:`none`};
  position: relative;
  touch-action: ${e=>e.$swipe?`pan-y pinch-zoom`:`auto`};
  ${e=>e.$inverted&&K`transform: rotate(180deg);`}
  padding: ${e=>e.theme.space.sm} ${e=>e.theme.space.lg};
  text-align: center;
  width: 100%;
  ${e=>e.$secret&&o5}
`,i5={background:`linear-gradient(135deg, #120e1c 0%, #1e1631 100%)`,edge:`#b39bff`,text:`#ece8ff`,muted:`#a89fc4`},a5=jn`
  from { filter: blur(6px); letter-spacing: 0.3em; opacity: 0.2; }
  to { filter: blur(0); letter-spacing: 0.02em; opacity: 1; }
`,o5=K`
  background: ${i5.background};
  border: 1px dashed ${i5.edge};
  box-shadow: 0 0 0 3px rgba(179, 155, 255, 0.18), 0 10px 28px rgba(0, 0, 0, 0.55);
  color: ${i5.text};
  font-family: ${e=>e.theme.font.mono};
  padding: ${e=>e.theme.space.md} ${e=>e.theme.space.lg};
`,s5=q.div`
  animation: ${a5} 0.9s ease-out both;
  font-size: 1.05rem;
  font-weight: 600;
  @media (prefers-reduced-motion: reduce) { animation: none; }
`,c5=q.div`
  color: ${e=>e.$secret?i5.edge:e.theme.color.warn};
  font-size: 0.75rem;
  letter-spacing: 0.04em;
  text-transform: uppercase;
`,l5=q.div`
  color: ${e=>e.$secret?i5.muted:e.theme.color.textMuted};
  font-size: 0.8rem;
  margin-top: ${e=>e.theme.space.xs};
`,u5=q(l5)`
  border-top: 1px solid currentColor;
  color: ${e=>e.$secret?i5.edge:e.theme.color.good};
  font-weight: 600;
  margin-top: 0.35rem;
  padding-top: 0.3rem;
  text-align: center;
  overflow-wrap: anywhere;
`,d5=({children:e,...t})=>(0,Y.jsxs)(u5,{role:`group`,"aria-label":`Reward`,...t,children:[(0,Y.jsx)(`span`,{"aria-hidden":`true`,children:`🎁\xA0`}),(0,Y.jsx)(`span`,{children:e})]}),f5=q.button`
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
`,p5=q.button`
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
`,m5=({def:e,gestures:t,expanded:n,toggleDetails:r,dismiss:i})=>{let a=(0,W.useId)(),o=(0,W.useRef)(null),s=(0,W.useRef)(!1),c=Qc(e),l=t.tapExpand&&n;return(0,Y.jsxs)(r5,{$secret:e.secret,$inverted:e.invertToast,$interactive:t.tapExpand||t.swipeDismiss,$swipe:t.swipeDismiss,"data-achievement-toast":!0,"data-secret":e.secret?`true`:void 0,onPointerDown:e=>{(t.swipeDismiss||t.tapExpand)&&e.isPrimary&&e.button===0&&(s.current=!1,o.current={id:e.pointerId,x:e.clientX,y:e.clientY})},onPointerUp:e=>{let n=o.current;if(!n||n.id!==e.pointerId)return;o.current=null;let r=Math.abs(e.clientX-n.x),a=Math.abs(e.clientY-n.y);s.current=Math.hypot(r,a)>12,t.swipeDismiss&&r>=50&&r>a*1.4&&(e.preventDefault(),i())},onPointerCancel:()=>{o.current=null},children:[(0,Y.jsx)(c5,{$secret:e.secret,children:e.secret?`🕵️ Secret unlocked`:`Achievement unlocked`}),e.secret?(0,Y.jsx)(s5,{children:e.name}):e.name,e.unlockFlavor&&(0,Y.jsx)(l5,{$secret:e.secret,children:e.unlockFlavor}),c&&!e.toastRewardInDetails&&(0,Y.jsx)(d5,{$secret:e.secret,children:c}),t.tapExpand&&(0,Y.jsx)(f5,{type:`button`,"aria-label":`Details for ${e.name}`,"aria-expanded":l,"aria-controls":a,onClick:e=>{e.detail!==0&&s.current?e.preventDefault():r()}}),t.swipeDismiss&&(0,Y.jsx)(p5,{type:`button`,"aria-label":`Dismiss ${e.name}`,onClick:i}),t.tapExpand&&(0,Y.jsxs)(`div`,{id:a,hidden:!l,children:[l&&e.trigger&&(0,Y.jsx)(l5,{$secret:e.secret,children:e.trigger}),l&&(e.toastRewardInDetails?e.bonus??c:e.bonus!==c&&e.bonus)&&(0,Y.jsx)(d5,{$secret:e.secret,children:e.bonus??c})]})]})},h5=e=>Object.keys(e.achievements?.earned??{}).filter(t=>e.achievements.earned[t]),g5=()=>typeof document<`u`&&document.visibilityState===`hidden`,_5=e=>{let t=1e4,n=[],r=[],i=null,a=0,o=0,s=null,c=null,l=!1,u=new Map,d=()=>e(r.map(e=>({...e,expanded:e.key===i}))),f=e=>{let t=setTimeout(()=>h(e.key),Math.max(0,e.hideAt-Date.now()));u.set(e.key,t)},p=()=>{u.forEach(clearTimeout),u.clear()},m=e=>{if(!(e===i||e!==null&&!r.some(t=>t.key===e))){if(i=e,p(),e===null){let e=c??Date.now();r=r.map((n,r)=>({...n,hideAt:e+t+r*250})),r.length&&(a=e+(r.length-1)*250),l&&c===null&&r.forEach(f)}d(),g()}},h=e=>{r.some(t=>t.key===e)&&(clearTimeout(u.get(e)),u.delete(e),r=r.filter(t=>t.key!==e),e===i?m(null):(d(),g()))};function g(){if(!l||(clearTimeout(s),s=null,c!==null||i!==null||n.length===0||g5()||r.length>=5))return;let e=a+250-Date.now();if(e>0){s=setTimeout(g,e);return}let u=n.shift(),p=Date.now();o+=1;let m={key:`${u}-${o}`,id:u,hideAt:p+t};r=[...r,m],a=p,d(),f(m),g()}let _=()=>{g5()||g()};return{mount(){l=!0,i===null&&c===null&&r.forEach(f),document.addEventListener(`visibilitychange`,_),g()},unmount(){l=!1,p(),clearTimeout(s),s=null,document.removeEventListener(`visibilitychange`,_)},setDuration(e){t=e*1e3},pause(e,t){if(t&&(e||c!==null)&&(n=[],p(),r=[],i=null,a=0,d()),e===(c!==null))return;if(e){c=Date.now(),p(),g();return}let o=Math.max(0,Date.now()-c);c=null,r=r.map(e=>({...e,hideAt:e.hideAt+o})),l&&i===null&&r.forEach(f),d(),g()},enqueue(e){n.push(...e),g()},dismiss:h,setExpanded:m,clearQueue(){n=[],m(null)}}},v5=[`dialog[open]`,`[role="dialog"][aria-modal="true"]`,`[role="alertdialog"][aria-modal="true"]`].map(e=>`${e}:not([data-guide-sheet])`).join(`, `),y5=()=>{let[e,t]=(0,W.useState)(!1);return(0,W.useLayoutEffect)(()=>{let e=()=>t(Array.from(document.querySelectorAll(v5)).some(e=>!e.closest(`[hidden], [inert]`)&&getComputedStyle(e).display!==`none`&&getComputedStyle(e).visibility!==`hidden`));if(e(),typeof MutationObserver>`u`)return;let n=new MutationObserver(t=>{t.some(e=>e.type===`attributes`||[...e.addedNodes,...e.removedNodes].some(e=>e instanceof Element&&(e.matches(v5)||e.querySelector(v5))))&&e()});return n.observe(document.body,{subtree:!0,childList:!0,attributes:!0,attributeFilter:[`open`,`role`,`aria-modal`,`hidden`,`inert`,`data-guide-sheet`]}),()=>n.disconnect()},[]),e};function b5({state:e,baseline:t,paused:n=!1,durationSeconds:r=10,gestures:i=$x}){let[a,o]=(0,W.useState)([]),s=y5(),c=n||s,l=(0,W.useRef)(null),u=(0,W.useRef)(null),d=(0,W.useRef)(null);d.current===null&&(d.current=_5(o)),(0,W.useLayoutEffect)(()=>{d.current.pause(c,u.current!==null&&u.current!==t.epoch)},[c,t.epoch]),(0,W.useEffect)(()=>{d.current.setDuration(r)},[r]),(0,W.useEffect)(()=>{i.tapExpand||d.current.setExpanded(null)},[i.tapExpand]),(0,W.useEffect)(()=>(d.current.mount(),()=>d.current.unmount()),[]);let f=nr.enabled?h5(e):[],p=f.join(`,`);return(0,W.useEffect)(()=>{let e=new Set(f);(l.current===null||u.current!==t.epoch)&&(l.current!==null&&d.current.clearQueue(),u.current=t.epoch,l.current=new Set(Object.keys(t.earned??{}).filter(e=>t.earned[e])));let n=f.filter(e=>!l.current.has(e)&&Lr[e]&&!Lr[e].secret);l.current=e,d.current.enqueue(n)},[p,t.epoch]),(0,Y.jsx)(n5,{"data-toast-viewport":!0,"aria-atomic":`false`,"aria-label":`achievement notifications`,"aria-live":`polite`,"aria-relevant":`additions`,role:`status`,children:!c&&a.map(({key:e,id:t,expanded:n})=>(0,Y.jsx)(m5,{def:Lr[t],gestures:i,expanded:n,toggleDetails:()=>d.current.setExpanded(n?null:e),dismiss:()=>d.current.dismiss(e)},e))})}var x5=e=>e>=8e3?`1 KB`:`${Z(e/8)} B`,S5=`game`,C5=`foundry`,w5=(e,t)=>Math.max(0,(e.purchaseLevels?.[t.id]??1)-1),T5=(e,t,n)=>({current:Math.min(e,t),target:t,unit:n}),E5=(e,t,n,r,i)=>({id:e,page:t,now:n,next:r,later:i}),D5=e=>{let t=0;for(let n=Math.max(e,8);n<Gr;n=rd(n))t+=1;return t},O5=D5(8),k5=e=>T5(O5-D5(e),O5,`steps to 1 KB`),A5=()=>E5(`openFactory`,S5,{title:`First disk ready`,action:`Open the Factory`}),j5=e=>{let{intro:t}=e,n=t.capacity;if(n>=8e3)return E5(`buildFirstDisk`,C5,{title:`Add your first disk`,hint:`Tap Install 1 KB disk. It’s free.`});let r=rd(n),i=t.capacityUpgradeQueued?`Capacity upgrade running.`:t.speedUpgradeQueued?`Finish the Bitrate upgrade, then upgrade Capacity.`:yf(e)?`Tap Upgrade Bitrate first. Then Capacity fills much sooner.`:`Tap ${Bu(t)?`Upgrade`:`Upgrade Capacity`}. Saved bits go in at once.`;return E5(`growStream`,C5,{title:`Grow the Data Stream to ${x5(r)}`,hint:i,tip:vf(e)?`Upgrade Bitrate makes bits arrive faster.`:void 0,progress:k5(n)},r===8e3?{title:`Add your first disk`}:{title:`Reach 1 KB to unlock Storage Pools`,value:`${x5(n)} / 1 KB`})},M5=`reboot`,N5=`firstPurge`,P5=`purge`,F5=new Set([M5,N5,P5]),I5=95,L5=e=>`Unlock the ${e.symbol} tier`,R5=e=>{let t=e.intro;if(!t||Q(e))return null;if(!t.mainGameUnlocked){if(!t.byteCreated){if(!(t.bits>0||e.achievements?.counters?.pings>0))return null;let n=t.bits>=8;return E5(n?`compileByte`:`collectBits`,C5,{title:n?`Compile your first Byte`:`Collect 8 bits`,hint:n?`Compile turns them into a generator that makes bits for you.`:`Bits are your money. Each Ping adds 1.`,progress:T5(t.bits,8,`bits`)})}return j5(e)}if(es(e)&&!B5(e,M5))return E5(M5,`hyperscale`,{title:(e.era?.count??0)>0?`Reboot again`:`Make your first Reboot`,hint:`Open Hyperscale to review what carries over before you Reboot.`,action:`Go to Hyperscale`});if(!Ul(e)&&!D2(e,`factory`)&&!Ec(e)&&!(e.era?.count>0))return A5();let n=Ec(e)>0||(e.era?.count??0)>0,r=Gl(e.resources?.base??0),i=n&&!Bo(e)&&(e.purge?.points??0)>=10?{title:`Unlock Compute`,value:`${Z(e.purge?.points??0)} / 100 PP`}:void 0;if(Ul(e))return n?E5(P5,S5,{title:`Purge`,hint:`Use Purge to earn Purge Points and restart the Factory.`},void 0,i):E5(N5,S5,{title:`Make your first Purge`,hint:`Use Purge to restart Factory production and earn Purge Points.`},void 0,i);if(!jl(e)&&r>=I5)return E5(n?P5:`googol`,S5,{title:n?`Reach a googol to Purge`:`Reach a googol`,hint:`Build more levels and upgrade Accelerate to push the balance higher.`,progress:T5(r,100,`powers of ten`)},n?{title:`Purge`}:void 0,i);let a=Wl(e),o=J.filter(a),s=J[0],c=bl(e),l=xl(e),u=w5(e,c),d=ko(e),f={...T5(o.length,J.indexOf(d)+1,`tiers open now`),label:`Factory tier roadmap`},p=a(d),m=c===d?void 0:J[J.indexOf(c)+1],h=m&&!a(m)?m:void 0,g=wl(e),_=Sl(e),v=w5(e,d),y=!B5(e,`scaleUp`),b=!B5(e,`overclock`),x=y?{title:`Scale Up`}:void 0,S=b?{title:`Overclock`,value:`${Z(Math.min(v,_))} / ${Z(_)} ${d.symbol} levels`}:void 0,C=!n&&p&&g!==null&&r>=90?{title:`Reach a googol`,value:`10^${r} / 10^100 Bytes`}:void 0,w=!D2(e,`power`)&&!qc(e,{kind:`powerPageUnlocked`})&&t.capacity>=qr/10&&t.capacity<qr,T=C??i??(w?{title:`Unlock Power with one more Capacity upgrade in Foundry`}:void 0);if(!Pc(e))return E5(`growFactory`,S5,{title:`Grow the Factory`,hint:w5(e,s)===0?`Each KB makes Bytes. Tap Buy on the KB row for more.`:`Buy more KB. Disks also complete levels for free.`,progress:f},{title:`Complete 2 KB levels`},T);if(b&&p&&v>=_)return E5(`overclock`,S5,{title:`Overclock`,hint:`Use Overclock to strengthen Accelerate for the next climb.`,progress:f},void 0,T);let E=h?`unlock:${h.id}`:`scaleUp`;if(a(c)&&u>=l&&!B5(e,E)){let e=h?`Scale Up restarts the Factory. Rebuild ${c.symbol} to open ${h.symbol}.`:`Use Scale Up to boost Factory production.`;return E5(E,S5,{title:h?L5(h):`Scale Up`,hint:e,progress:f},p?S:void 0,T)}if(!a(c)&&!(p&&g===null)){let t=o.at(-1),r=J[J.indexOf(t)+1]??c,i=`unlock:${r.id}`;if(!B5(e,i)){let a=!n&&g===null&&e.scaleUpCount===1&&t===s;return E5(i,S5,{title:L5(r),hint:a?`Rebuild 2 KB levels to open MB.`:`Rebuild ${t.symbol} to open ${r.symbol}.`,progress:f},void 0,T)}}return b&&p&&(g===null||!y)?E5(`prepareOverclock`,S5,{title:`Prepare for Overclock`,hint:`Build ${d.symbol} levels.`,progress:f},S,T):E5(h?`unlock:${h.id}`:`prepareScaleUp`,S5,{title:h?L5(h):`Grow the Factory`,hint:`Build ${c.symbol} levels.`,progress:f},x,T)},z5=e=>e===`prepareScaleUp`?`scaleUp`:e===`prepareOverclock`?`overclock`:e,B5=(e,t)=>{if(t===M5)return(e.era?.count??0)>=10;if(t===P5||t===N5||t===`googol`)return Ec(e)>=10;let n=z5(t);return kc(n)?Ac(e,n)>=10:e.guides?.missions?.done?.[t]===!0},V5=(e,t)=>{if(e===`game`)return H5;let n=t.intro;if(e===`foundry`&&n?.byteCreated)return[[`Bits`,`Your money. The Data Stream collects them on its own.`],[`Max`,`The most bits the stream can hold. Upgrade Capacity raises it.`],[`📶 Bitrate`,`How fast bits arrive. Upgrade Bitrate raises it.`],[`Upgrades`,td(n)?`They take your stored bits at once, then new ones as they arrive.`:`They draw bits from the stream until their bar fills.`],...Pf(t)?[[`Storage Pool`,`Collects bits from the stream to build disks. Tap it to speed it up for a while.`],[`Disks`,n.mainGameUnlocked?`Built from pool data. Each fills itself, then completes a Factory level for free.`:`Built from pool data. Each fills itself.`]]:[],...n.mainGameUnlocked?[[`Factory`,`KB units make Bytes. Spend Bytes on more units.`]]:[]]},H5=[[`KB`,`A generator. Every KB you own makes Bytes on its own.`],[`Bytes`,`Your money, shown at the top. Spend it on more units.`],[`🛒 Buy`,`The number is levels completed. ⏳ is how long until you can afford more. The fill is progress to the next level.`],[`⚙ Speed up`,`Spends units of that tier to make it deliver more often.`],[`Disks`,`Disks built in the Foundry fill up and complete levels for you, free.`]],U5=e=>{let t=R5(e);return t&&!B5(e,t.id)?t:null},W5=e=>t=>{let n=t.guides??{},{active:r,done:i={}}=n.missions??{};if(!e||F5.has(e)||r===e||i[e]===!0)return t;let a=kc(z5(e)),o=r&&!kc(z5(r));return a&&!o?t:{...t,guides:{...n,missions:{...a?{}:{active:e},done:o?{...i,[r]:!0}:i}}}},G5=`high`,K5=`normal`,q5=(e=[])=>({level:e.includes(`high`)?G5:e.length?K5:!1,weight:Math.min(4,e.length)}),J5=e=>Array(Math.min(e,4)).fill(K5),Y5=e=>e??!0,X5={speedUp:[`autoGlobalTickspeed`,`autoGlobalTickspeedEnabled`],scaleUp:[`autoScaleUp`,`autoScaleUpEnabled`],overclock:[`autoOverclock`,`autoOverclockEnabled`],purge:[`autoPurge`,`autoPurgeEnabled`]},Z5=(e,t)=>{let[n,r]=X5[t];return Y5(e[r])&&(t===`purge`?e[n]!=null:!!e[n])},Q5=(e,t,n)=>e?.[n]!=null&&Y5(t?.[n]),$5=e=>{if(Ul(e))return[];let t=Io(e),n=Wl(e);return J.filter(r=>{let i=Do(e,r.id)??r;if(!n(i)||Q5(e.autobuyers,e.autobuyersEnabled,i.id))return!1;let a=e.purchaseLevelProgress?.[i.id]??0,o=Math.max(0,t-a);return o>0&&Ts(i,e.purchaseLevels?.[i.id]??1,t,a,xu(e,i),o)>=o})},e7=e=>!Ul(e)&&!Z5(e,`speedUp`)&&!So(e,`clockSpeedDisabled`)&&Rs(e)&&Is(e),t7=e=>{if(Ul(e)||Z5(e,`scaleUp`))return!1;let t=bl(e);return Math.max(0,(e.purchaseLevels?.[t.id]??1)-1)>=xl(e)},n7=e=>{if(Ul(e)||Z5(e,`overclock`)||So(e,`overclockDisabled`))return!1;let t=ko(e);return Wl(e)(t)?Math.max(0,(e.purchaseLevels?.[t.id]??1)-1)>=Sl(e):!1},r7=e=>!Z5(e,`purge`)&&(e.resources?.base??0)>=Mo(e),i7=e=>[...J5($5(e).length),r7(e)&&(Ul(e)?`high`:`normal`),e7(e)&&`normal`,t7(e)&&`normal`,n7(e)&&`normal`].filter(Boolean),a7=e=>{let t=e.intro??{},n=t.bits??0,r=t1(e);if(!t.byteCreated)return!r.compile&&n>=8?[G5]:[];let i=[],a=!r.capacity&&!yf(e)&&hf(e)&&n>=t.capacity,o=!r.bitrate&&vf(e)&&n>=gf(t),s=n>=t.capacity&&!kp(e);return a&&i.push(s?G5:K5),o&&i.push(s&&!a?G5:K5),!r.provision&&!t.diskBuildQueued&&!mp(e)&&Fp(e)&&i.push(K5),hp(e)&&i.push(K5),i},o7=e=>{if(!Xh(e)||!e.intro?.computeMergePageUnlocked)return[];let t=e.intro??{},n=[];return Jr.forEach(({inputField:r,outputField:i,autoFlagField:a})=>{if(t[a])return;let o=t[r]??0,s=t[i]??0;o>=8&&(Zh(e,a)<10||s<dh(e,i))&&n.push(K5),s>=10&&n.push(K5)}),n},s7=e=>Bo(e)?Ni.filter(t=>!Q5(e.computeFlopsAutobuyers,e.computeFlopsAutobuyersEnabled,t.id)&&Go(e,t.id)):[],c7=[`speedUp`,`scaleUp`,`restage`,`overclock`,`purge`],l7=e=>{if((e.purge?.count??0)<1||Ul(e))return 0;let t=e.purge?.points??0,n=c7.filter(n=>{if(!V_(e,n)||Po(e,`global`,n))return!1;let r=e.automationIntervalLevels?.[n]??0;return r<L_(n)&&t>=z_(n,r)}).length;for(let{id:r}of J){let i=e.autobuyerIntervalLevels?.[r]??0;e.autobuyers?.[r]!=null&&!Po(e,`tierAutobuyer`,r)&&i<A_(r)&&t>=N_(i,r)&&n++;let a=e.tierTickspeedIntervalLevels?.[r]??0;e.tierTickspeedAutobuyer?.[r]&&!Po(e,`tierTickspeed`,r)&&a<U_()&&t>=G_(a,r)&&n++}return n},u7=e=>{if((e.purge?.count??0)<1)return 0;let t=e.purge?.points??0,n=xc(vc(e));return[t>=ru(e.prestigeDoublePpLevel??0),!e.prestigeSpeedBonusUnlocked&&t>=1,!e.cacheWarmUnlocked&&t>=20,Qs(e),pc(e),sc(e),n!==null&&t>=n,!e.playtimeBonusUnlocked&&t>=100].filter(Boolean).length},d7=e=>e.era?.count>0||e.eons?.balance>0?[!(e.eonsUpgrades?.autoHyperscalerUnlocked&&Y5(e.eonsUpgrades.autoHyperscalerEnabled))&&rs(e),us(e),...Object.keys(Vi).map(t=>cs(e,t))].filter(Boolean).length:0,f7=e=>l7(e)>0,p7=e=>u7(e)>0,m7=(e,t)=>q5([e,t].filter(Boolean)).level,h7=(e,t)=>{let n=!1,r=0;for(let i of new Set(t)){let t=e[i];t?.level&&(n=m7(n,t.level),r+=t.weight)}return{level:n,weight:Math.min(4,r)}},g7=(e,t)=>Ah(e,t)?{kind:`flush`,level:G5}:bh(e,t)?{kind:`buy`,level:K5}:qh(e,t)&&!Dh(e,t)&&!xh(e,t)?{kind:`scale`,level:K5}:null,_7=e=>q5(Array.from({length:Td(e)},(t,n)=>g7(e,n+1)?.level).filter(Boolean)),v7=e=>({upgrades:q5(J5(l7(e))),prestige:q5(J5(u7(e)))}),y7=(e,t=Date.now())=>({game:q5(i7(e)),foundry:q5(a7(e)),boosters:q5(o7(e)),compute:q5(J5(s7(e).length)),hyperscale:q5([...J5(d7(e)),...es(e)?[K5]:[]]),perks:q5(J5(l7(e)+u7(e))),arena:q5(J5(P6(e,t))),settings:q5([])}),b7=jn`
  0%, 100% { transform: scale(1); opacity: 1; }
  50% { transform: scale(0.86); opacity: 0.85; }
`,x7=(e,t)=>(e===`high`?[0,10,11,12,12]:[0,4,6,8,10])[t],S7=q.span`
  background: ${e=>e.$emphasis===`high`?e.$dark?`#ff8b42`:`#bf4b00`:e.theme.color.good};
  border-radius: 50%;
  display: block;
  position: absolute;
  right: ${e=>e.$header?`0`:`0.22rem`};
  top: ${e=>e.$header?`0`:`0.18rem`};
  pointer-events: none;
  height: ${e=>x7(e.$emphasis,e.$weight)}px;
  width: ${e=>x7(e.$emphasis,e.$weight)}px;

  ${e=>e.$emphasis===`high`&&K`
    box-shadow: 0 0 0 2px ${e.theme.color.surfaceRaised};
    animation: ${b7} 1.4s ease-in-out infinite;
    @media (prefers-reduced-motion: reduce) {
      animation: none;
    }
  `}
`,C7=q.div`
  position: fixed;
  /* Above the Factory's sticky balances (100), below notices (850+), toasts and dialogs. */
  z-index: 800;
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
`,w7=q.h4`
  margin: 0 0 ${e=>e.theme.space.xs};
  font-family: ${e=>e.theme.font.display};
  font-size: ${e=>e.theme.type.scale.sm.size};
`,T7=q.dl`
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
`,E7=q.p`
  margin: ${e=>e.theme.space.xs} 0 0;
  color: ${e=>e.theme.color.textMuted};
`,D7=8,O7=6,k7=({anchorRef:e,id:t,onClose:n,title:r,rows:i,note:a,children:o})=>{let s=E0(),c=(0,W.useRef)(null),[l,u]=(0,W.useState)(null);return(0,W.useLayoutEffect)(()=>{let t=e.current?.getBoundingClientRect();if(!t)return;let n=c.current?.offsetHeight??0,r=c.current?.offsetWidth??0,i=window.innerHeight-D7-n,a=t.bottom+O7,o=t.top-O7-n,s=a<=i||o<D7?Math.max(D7,Math.min(a,i)):o,l=document.body.clientWidth||window.innerWidth,d=l-t.right,f=Math.max(D7,l-r-D7),p=Math.max(D7,Math.min(d,f));u(e=>e?.top===s&&e?.right===p?e:{top:s,right:p})}),(0,W.useLayoutEffect)(()=>{let t=c.current,n=e.current;return t?.focus({preventScroll:!0}),()=>{t?.contains(document.activeElement)&&n?.focus({preventScroll:!0})}},[e]),(0,W.useEffect)(()=>{let t=()=>!!c.current?.closest(`[inert]`),r=e=>c.current?.contains(e),i=i=>{t()||r(i.target)||e.current?.contains(i.target)||n()},a=e=>{!t()&&!r(e.target)&&n()},o=e=>{!t()&&e.key===`Escape`&&n()};document.addEventListener(`pointerdown`,i,!0),document.addEventListener(`wheel`,a,{capture:!0,passive:!0}),document.addEventListener(`touchmove`,a,{capture:!0,passive:!0}),document.addEventListener(`scroll`,a,!0),document.addEventListener(`keydown`,o);let s=()=>{t()||n()};return window.addEventListener(`resize`,s),()=>{document.removeEventListener(`pointerdown`,i,!0),document.removeEventListener(`wheel`,a,{capture:!0}),document.removeEventListener(`touchmove`,a,{capture:!0}),document.removeEventListener(`scroll`,a,!0),document.removeEventListener(`keydown`,o),window.removeEventListener(`resize`,s)}},[e,n]),(0,w0.createPortal)((0,Y.jsxs)(C7,{ref:c,id:t,role:`dialog`,"aria-label":r,tabIndex:-1,style:l??{top:0,right:D7,opacity:0},onClick:e=>e.stopPropagation(),children:[(0,Y.jsx)(w7,{children:r}),o??(0,Y.jsx)(T7,{children:i.map(({label:e,value:t})=>(0,Y.jsxs)(`div`,{style:{display:`contents`},children:[(0,Y.jsx)(`dt`,{children:e}),(0,Y.jsx)(`dd`,{children:t})]},e))}),a&&(0,Y.jsx)(E7,{children:a})]}),s)},A7=q.header`
  align-items: center;
  color: ${e=>e.theme.color.text};
  display: flex;
  flex-direction: column;
  gap: 0.2rem;
  text-align: center;
  width: 100%;
`,j7=Hi`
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
`,M7=q.h1`
  font-family: ${e=>e.theme.font.display};
  font-size: 1.5rem;
  font-weight: 700;
  line-height: 1.2;
  margin: 0;
  min-width: 0;
  overflow-wrap: anywhere;
  ${j7}
`,N7=q.div`
  align-items: center;
  display: grid;
  /* With both a neighbor and "?" on the right, the sides flex so a phone-width title stays on one line. */
  grid-template-columns: ${e=>e.$wide?`minmax(36px, 1fr) auto minmax(68px, 1fr)`:`44px minmax(0, 1fr) 44px`};
  width: 100%;

  > h1 { grid-column: 2; grid-row: 1; }
  ${e=>e.$wide&&`> button, > div > button { width: 36px; }`}
`,P7=q.button`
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
`,F7=q.span`
  border: solid currentColor;
  border-width: 0 1.5px 1.5px 0;
  flex: 0 0 6px;
  height: 6px;
  opacity: 0.55;
  transform: rotate(${e=>e.$previous?`135deg`:`-45deg`});
`,I7=q.span`
  font-size: 0.82em;
  margin-inline-end: 0.36em;
  vertical-align: 0.04em;
  &[data-swipe-icon-hidden] { visibility: hidden; }
`,L7=q.span`
  display: inline-block;
  position: relative;
  & > [data-nav-attention] { right: .1em; top: -.15em; }
`,R7=q(S7)`
  &[data-swipe-attention-hidden] { visibility: hidden; }
`,z7=({signal:e})=>{let t=gn();return e?.level?(0,Y.jsx)(R7,{$header:!0,$dark:t.mode===`dark`,$emphasis:e.level,$weight:e.weight,"data-nav-attention":!0,"aria-hidden":`true`}):null},B7=q.button`
  appearance: none;
  background: transparent;
  border: 0;
  border-radius: 0.25rem;
  color: inherit;
  cursor: pointer;
  font: inherit;
  padding: 0;
  &:focus-visible { outline: 2px solid currentColor; }
`,V7=q.p`
  color: ${e=>e.theme.color.textMuted};
  font-size: 0.9rem;
  margin: 0;
`,H7=(0,W.createContext)(!1),U7=(0,W.createContext)(void 0),W7=(0,W.createContext)(null),G7=({page:e,previous:t=!1,onNavigate:n,attention:r})=>{if(!e?.icon)return null;let i=e.title??e.label;return(0,Y.jsxs)(P7,{$previous:t,"aria-label":`${t?`Previous`:`Next`} screen: ${i}`,"data-page-neighbor":t?`previous`:`next`,"aria-description":r?.level?`Action available on a screen to the ${t?`left`:`right`}`:void 0,onClick:n?e=>n(t?-1:1,e.detail===0?e.currentTarget:null):void 0,title:i,type:`button`,children:[t&&(0,Y.jsx)(F7,{$previous:!0,"aria-hidden":`true`,"data-page-neighbor-chevron":``}),(0,Y.jsx)(`span`,{"aria-hidden":`true`,"data-page-neighbor-icon":``,children:e.icon}),(0,Y.jsx)(z7,{signal:r}),!t&&(0,Y.jsx)(F7,{"aria-hidden":`true`,"data-page-neighbor-chevron":``})]})},K7=q.button`
  appearance: none;
  background: transparent;
  border: 0;
  border-radius: 50%;
  color: ${e=>e.theme.color.textMuted};
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  flex: 0 0 32px;
  font: inherit;
  height: 44px;
  padding: 0;
  width: 32px;

  > span {
    border: 1.5px solid currentColor;
    border-radius: 50%;
    display: grid;
    place-items: center;
    width: 1.5rem;
    height: 1.5rem;
    font-size: 0.9rem;
    font-weight: 700;
    line-height: 1;
  }
  &:hover, &[aria-expanded='true'] { color: ${e=>e.theme.color.text}; }
  &:focus-visible { outline: 2px solid ${e=>e.theme.color.accent}; outline-offset: -2px; }
`,q7=q.div`
  display: flex;
  align-items: center;
  justify-content: flex-end;
  grid-column: 3;
  grid-row: 1;
`,J7=q.div`
  display: flex;
  justify-content: flex-end;
  width: 100%;
`,Y7=q.dl`
  display: grid;
  grid-template-columns: auto minmax(0, 1fr);
  gap: 0.4rem 0.7rem;
  margin: 0;

  dt { font-weight: 700; }
  dd { margin: 0; color: ${e=>e.theme.color.textMuted}; }
`,X7=({items:e})=>{let[t,n]=(0,W.useState)(!1),r=(0,W.useRef)(null),i=(0,W.useId)(),a=(0,W.useCallback)(()=>n(!1),[]);return(0,Y.jsxs)(Y.Fragment,{children:[(0,Y.jsx)(K7,{ref:r,type:`button`,"aria-label":`How it works`,title:`How it works`,"aria-haspopup":`dialog`,"aria-expanded":t,"aria-controls":t?i:void 0,onClick:()=>n(e=>!e),children:(0,Y.jsx)(`span`,{"aria-hidden":`true`,children:`?`})}),t&&(0,Y.jsx)(k7,{anchorRef:r,id:i,onClose:a,title:`How it works`,children:(0,Y.jsx)(Y7,{children:e.map(([e,t])=>[(0,Y.jsx)(`dt`,{children:e},`${e}-term`),(0,Y.jsx)(`dd`,{children:t},`${e}-text`)])})})]})},Z7=({title:e,icon:t,hidden:n=!1,children:r,iconAction:i,help:a})=>{let o=(0,W.useContext)(H7),s=(0,W.useContext)(U7),c=(0,W.useContext)(W7),l=(0,W.useRef)(null),u=c?.focusSource,d=c?.clearFocus;(0,W.useLayoutEffect)(()=>{u&&l.current&&((document.activeElement===document.body||document.activeElement===u)&&l.current.focus({preventScroll:!0}),d?.())},[u,d]);let f=t??s;if(o)return(0,Y.jsxs)(Y.Fragment,{children:[(0,Y.jsx)(la,{as:`h2`,children:e}),r&&(0,Y.jsx)(A7,{children:r})]});if(n&&!s){let t=(0,Y.jsx)(la,{as:`h1`,children:e});return a?(0,Y.jsxs)(J7,{children:[t,(0,Y.jsx)(X7,{items:a})]}):t}let p=f&&(0,Y.jsxs)(L7,{"aria-hidden":`true`,"data-page-title-glyph":``,children:[(0,Y.jsx)(I7,{"data-page-title-icon":``,children:f}),(0,Y.jsx)(z7,{signal:c?.currentAttention})]}),m=(0,Y.jsxs)(M7,{ref:l,"aria-description":c?.currentAttention?.level?`Action available on this screen`:void 0,"aria-label":i?e:void 0,tabIndex:c?-1:void 0,children:[p&&(i?(0,Y.jsx)(B7,{type:`button`,"aria-label":i.label,onClick:i.activate,children:p}):p),e]}),h=!!(c?.previous?.icon||c?.next?.icon);return(0,Y.jsxs)(A7,{children:[h||a?(0,Y.jsxs)(N7,{$wide:!!(a&&h),children:[h&&(0,Y.jsx)(G7,{page:c.previous,previous:!0,onNavigate:c.onNavigate,attention:c.previousAttention}),m,a?(0,Y.jsxs)(q7,{children:[h&&(0,Y.jsx)(G7,{page:c.next,onNavigate:c.onNavigate,attention:c.nextAttention}),(0,Y.jsx)(X7,{items:a})]}):(0,Y.jsx)(G7,{page:c.next,onNavigate:c.onNavigate,attention:c.nextAttention})]}):m,r]})},Q7=`1.5rem`,$7=q.div`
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
  ${({$fadeStart:e,$fadeEnd:t})=>{if(!e&&!t)return null;let n=`linear-gradient(to right, ${e?`transparent, #000 ${Q7}`:`#000`}, ${t?`#000 calc(100% - ${Q7}), transparent`:`#000`})`;return K`
    mask-image: ${n};
    -webkit-mask-image: ${n};
  `}}

  &::-webkit-scrollbar {
    display: none;
  }
`,e9=q(ia)`
  flex: 1 0 auto;
  font-size: 0.95rem;
  gap: 0.4rem;
  padding-inline: 0.9rem;
  position: relative;
  scroll-snap-align: center;
  white-space: nowrap;
`,t9=()=>typeof window<`u`&&window.matchMedia?.(`(prefers-reduced-motion: reduce)`).matches,n9=({label:e,tabs:t,value:n,onChange:r,panelId:i})=>{let a=(0,W.useRef)([]),o=(0,W.useRef)(null),[s,c]=(0,W.useState)({start:!1,end:!1}),l=t.findIndex(e=>e.id===n);(0,W.useLayoutEffect)(()=>{let e=o.current;if(!e)return;let t=()=>{let t=e.scrollWidth-e.clientWidth,n=t>1&&e.scrollLeft>1,r=t>1&&e.scrollLeft<t-1;c(e=>e.start===n&&e.end===r?e:{start:n,end:r})};t(),e.addEventListener(`scroll`,t,{passive:!0});let n=typeof ResizeObserver>`u`?null:new ResizeObserver(t);n?.observe(e);for(let e of a.current)e&&n?.observe(e);return()=>{e.removeEventListener(`scroll`,t),n?.disconnect()}},[t.length]);let u=(0,W.useRef)(!1);(0,W.useLayoutEffect)(()=>{let e=o.current,t=a.current[l];if(!e||!t||e.scrollWidth<=e.clientWidth)return;let n=t.offsetLeft-(e.clientWidth-t.offsetWidth)/2,r=u.current&&!t9()?`smooth`:`auto`;u.current=!0,typeof e.scrollTo==`function`?e.scrollTo({left:n,behavior:r}):e.scrollLeft=n},[l,t.length]);let d=(e,n)=>{let i=t.length-1,o={ArrowLeft:n===0?i:n-1,ArrowRight:n===i?0:n+1,Home:0,End:i}[e.key];Number.isInteger(o)&&(e.preventDefault(),a.current[o]?.focus(),r(t[o].id))};return(0,Y.jsx)($7,{ref:o,$fadeEnd:s.end,$fadeStart:s.start,role:`tablist`,"aria-label":e,children:t.map((e,t)=>{let o=e.id===n;return(0,Y.jsxs)(e9,{ref:e=>{a.current[t]=e},"aria-controls":i,"aria-describedby":e.describedBy,"aria-label":e.ariaLabel,"aria-selected":o,id:e.tabId,onClick:()=>r(e.id),onKeyDown:e=>d(e,t),role:`tab`,tabIndex:o?0:-1,title:e.title,type:`button`,variant:o?`plain`:`neutral`,children:[e.icon&&(0,Y.jsx)(`span`,{"aria-hidden":`true`,children:e.icon}),e.label,e.adornment]},e.id)})})},r9=q.div`
  display: flex;
  flex-direction: column;
  gap: 0.85rem;
  margin-inline: auto;
  padding-top: var(--tens-phone-page-top, calc(1.25rem + env(safe-area-inset-top)));
  width: min(880px, calc(100% - 2rem));
`,i9=q.div`
  ${e=>e.$grouped&&K`
    /* The shared title already owns the top safe-area inset. Custom page
       wrappers can consume the same content gap without adding it again. */
    --tens-grouped-page-gap: ${e.$compact?`0.65rem`:`0.85rem`};
    /* The Dark web's dotted frame adds a border to the already centered
       title row. Count that frame in the compact content gap, not after it. */
    ${e.$compact&&`--tens-grouped-dark-page-gap: .25rem;`}
    /* A page inside a SidePanelLayout keeps its <main> two wrappers down. */
    > main,
    > [data-side-panel] > [data-side-panel-main] > main { padding-top: var(--tens-grouped-page-gap); }
  `}
`,a9=[{id:`achievements`,icon:`⭐`,label:`Achievements`},{id:`milestones`,icon:`🚩`,label:`Milestones`},{id:`darkweb`,icon:`🧅`,label:`Dark web`}],o9=e=>a9.filter(t=>t.id!==`darkweb`||e),s9=e=>a9.some(t=>t.id===e),c9=({group:e,currentPage:t,onNavigate:n,wideProgress:r,showDarkWeb:i,titleIconAction:a,titleOverride:o,help:s,children:c})=>{let l=(0,W.useId)(),u=(0,W.useContext)(W7),d=`${l}-panel`,f=r&&nr.enabled,p=e?.pages.length>1,m=p||f,h=e?.pages.find(e=>e.id===t),g=o??h?.title??h?.label??`Progress`,_=f?o9(i).map(e=>({...e,tabId:`${l}-${e.id}`,ariaLabel:`open ${e.id}`})):[],v=h?.icon??(u?_.find(e=>e.id===t)?.icon:void 0);return(0,Y.jsxs)(Y.Fragment,{children:[m&&(0,Y.jsxs)(r9,{children:[(0,Y.jsx)(Z7,{icon:v,iconAction:a,title:g,help:s}),f&&(0,Y.jsx)(n9,{label:`progress views`,onChange:n,panelId:d,tabs:_,value:t})]}),(0,Y.jsx)(i9,{$compact:p,$grouped:m,role:f?`tabpanel`:void 0,id:f?d:void 0,"aria-labelledby":f?`${l}-${t}`:void 0,tabIndex:f?0:void 0,children:(0,Y.jsx)(H7.Provider,{value:m,children:(0,Y.jsx)(U7.Provider,{value:h?.icon,children:c})})})]})},l9={page:`#241539`,surface:`#201631`,surfaceRaised:`#2d1e46`,surfaceSunken:`#32224e`,border:`#50386e`,borderStrong:`#715391`,text:`#ece8ff`,textMuted:`#c3b4dd`,textFaint:`#a99ac4`,accent:`#c9aaff`,warn:`#c9aaff`,good:`#7ee0a3`},u9=`linear-gradient(145deg, #372052 0, ${l9.page} 28rem)`,d9=e=>({...e,game:null,color:{...e.color,...l9}}),f9=e=>({...d9(e),font:{...e.font,display:e.font.mono,body:e.font.mono}}),p9=({frame:e,heading:t,pattern:n=`grid`})=>{let r=`color-mix(in srgb, ${e} 7%, transparent)`;if(n===`none`)return``;if(n===`scanlines`)return`repeating-linear-gradient(transparent 0 2px, color-mix(in srgb, ${e} 9%, transparent) 2px 3px) fixed,`;if(n===`dots`)return`radial-gradient(circle, color-mix(in srgb, ${e} 16%, transparent) 1px, transparent 1.5px) 0 0 / 24px 24px fixed,`;if(n===`stripes`)return`repeating-linear-gradient(135deg, color-mix(in srgb, ${e} 8%, transparent) 0 12px, transparent 12px 24px) fixed,`;if(n===`bubbles`){let t=`color-mix(in srgb, ${e} 18%, transparent)`;return`radial-gradient(circle, transparent 5px, ${t} 5.5px 6.5px, transparent 7px) 0 0 / 56px 56px fixed,
        radial-gradient(circle, transparent 2.5px, ${t} 3px 3.8px, transparent 4.3px) 28px 30px / 56px 56px fixed,`}if(n===`chips`){let e=`color-mix(in srgb, ${t} 16%, transparent)`;return`radial-gradient(3px 2px, ${e} 90%, transparent) 0 0 / 40px 40px fixed,
        radial-gradient(2px 3px, ${e} 90%, transparent) 20px 26px / 40px 40px fixed,`}return`linear-gradient(transparent 31px, ${r} 32px) 0 0 / 100% 32px fixed,
        linear-gradient(90deg, transparent 31px, ${r} 32px) 0 0 / 32px 100% fixed,`},m9=On`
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
    background: ${e=>e.$darkWeb?l9.page:e.theme.color.page};
    color: ${e=>e.theme.color.text};
  }

  ${e=>!e.$darkWeb&&e.theme.game&&`
    body {
      background:
        radial-gradient(120% 60% at 50% 0%, ${e.theme.game.backdrop[0]} 0%, transparent 70%) fixed,
        ${p9(e.theme.game)}
        ${e.theme.game.backdrop[1]};
    }
  `}

  ${e=>e.$foldSingle&&`
    html { background: ${e.$darkWeb?l9.page:e.theme.color.page}; }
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
`,h9=({width:e,height:t})=>!(t>=q2.minHeight)||!(e>=q2.medium)?`compact`:e<q2.expanded?`medium`:e<q2.wide?`expanded`:`wide`;q2.medium,q2.expanded,q2.wide;var g9={layoutClass:`compact`,width:0,height:0},_9=()=>{if(typeof window>`u`)return null;let e=window.visualViewport,t=Math.round(window.innerWidth||e?.width||0),n=Math.round(window.innerHeight||e?.height||0);return t>0&&n>0?{width:t,height:n}:null},v9=()=>{let e=_9();return e?{...e,layoutClass:h9(e)}:g9},y9=()=>{let[e,t]=(0,W.useState)(v9);return(0,W.useEffect)(()=>{if(typeof window>`u`)return;let e=null,n=window.requestAnimationFrame??(e=>setTimeout(e,16)),r=window.cancelAnimationFrame??clearTimeout,i=()=>{e=null;let n=v9();t(e=>e.width===n.width&&e.height===n.height&&e.layoutClass===n.layoutClass?e:n)},a=()=>{e===null&&(e=n(i))};window.addEventListener(`resize`,a),window.addEventListener(`orientationchange`,a);let o=window.visualViewport;return o?.addEventListener(`resize`,a),a(),()=>{window.removeEventListener(`resize`,a),window.removeEventListener(`orientationchange`,a),o?.removeEventListener(`resize`,a),e!==null&&r(e)}},[]),e};(0,W.createContext)(g9);var b9=()=>typeof window>`u`||typeof window.matchMedia!=`function`?i4:window.matchMedia(`(prefers-color-scheme: light)`).matches?`light`:`dark`,x9=e=>e===`light`||e===`dark`?e:b9(),S9=({mode:e=i4,themeStyle:t=t4,children:n})=>(0,Y.jsx)(_n,{theme:s4[`${t}:${e}`]??o4[e]??o4.dark,children:n}),C9=`dialog, [role="dialog"], [role="alertdialog"]`,w9=`dialog[open], [role="dialog"][aria-modal="true"], [role="alertdialog"]`,T9=({enabled:e,width:t,viewport:n})=>!!e&&n.width>n.height&&t>=832,E9=(0,W.createContext)(null),D9=(e,t)=>{let[n,r]=(0,W.useState)(0);return(0,W.useLayoutEffect)(()=>{let n=e.current?.parentElement;if(!t||!n){r(0);return}let i=()=>r(Math.round(n.getBoundingClientRect().width));if(i(),typeof ResizeObserver!=`function`)return;let a=new ResizeObserver(i);return a.observe(n),()=>a.disconnect()},[e,t]),n},O9=(e,t)=>{let[n,r]=(0,W.useState)(0);return(0,W.useLayoutEffect)(()=>{let n=e.current?.parentElement;for(;n&&n!==document.body&&!/(auto|scroll)/.test(getComputedStyle(n).overflowY);)n=n.parentElement;if(!t||!n||n===document.body){r(0);return}let i=()=>r(n.clientHeight);if(i(),typeof ResizeObserver!=`function`)return;let a=new ResizeObserver(i);return a.observe(n),()=>a.disconnect()},[e,t]),n},k9=q.div`
  ${e=>!e.$wide&&K`display: contents;`}
  ${e=>e.$wide&&K`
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
`,A9=q.div`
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
`,j9=q.div`
  ${e=>!e.$wide&&K`display: contents;`}
`,M9=q.aside`
  position: sticky;
  top: 0;
  max-height: 100dvh;
  overflow: auto;
  overscroll-behavior: contain;
  padding: var(--tens-phone-page-top, calc(1.25rem + env(safe-area-inset-top))) 0 calc(1.25rem + env(safe-area-inset-bottom));
`,N9=q.div`
  background: ${e=>e.theme.color.surface};
  border: 1px solid ${e=>e.theme.color.border};
  border-radius: ${e=>e.theme.radius.lg};
  overflow: hidden;
`,P9=q.div`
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
`,F9=q.p`
  color: ${e=>e.theme.color.textMuted};
  margin: 0;
  padding: 1.25rem 0.85rem;
  text-align: center;
`,I9=({enabled:e,label:t,placeholder:n,closable:r=!0,defaultId:i=null,preferDefault:a=!1,requestedId:o=null,mainWidth:s=`27rem`,bare:c=!1,children:l})=>{let u=(0,W.useRef)(null),d=y9(),f=T9({enabled:e,width:D9(u,e),viewport:d}),p=O9(u,f),m=(0,W.useId)(),h=(0,W.useId)(),[g,_]=(0,W.useState)(null),[v,y]=(0,W.useState)(null),[b,x]=(0,W.useState)(null),[S,C]=(0,W.useState)(!1),w=(0,W.useRef)([]),[T,E]=(0,W.useState)(0),D=(0,W.useRef)([]),O=(0,W.useRef)(null),k=(0,W.useRef)(null),A=(0,W.useRef)(null),j=(0,W.useRef)(!1),M=(0,W.useCallback)((e,t)=>{let n=w.current.find(t=>t.id===e);return n?Object.assign(n,t):(w.current=[...w.current,{id:e,...t}],E(e=>e+1)),()=>{w.current=w.current.filter(t=>t.id!==e),D.current=D.current.filter(t=>t!==e),E(e=>e+1)}},[]),ee=(0,W.useCallback)((e,t)=>{D.current=D.current.filter(t=>t!==e),t&&D.current.push(e)},[]),N=()=>{let e=w.current.map(e=>e.id);return(e.includes(i)?i:e[0])??null},[P,te]=(0,W.useState)(f);if(f!==P&&(te(f),f)){let e=w.current.map(e=>e.id),t=a&&e.includes(i)?i:[...D.current].reverse().find(t=>e.includes(t));O.current=null,x(t??N()),C(!1)}(0,W.useLayoutEffect)(()=>{if(!f)return;let e=w.current.map(e=>e.id),t=N();b!=null&&e.includes(b)||b==null&&S&&r||t!==b&&(O.current=null,x(t))},[f,b,S,r,i,T]),(0,W.useEffect)(()=>{j.current&&(j.current=!1,k.current?.focus({preventScroll:!0}))},[b]);let F=(0,W.useCallback)((e,t)=>{if(e==null){if(!r)return;x(null),C(!0)}else O.current=t??null,j.current=!!t,x(e),C(!1)},[r]);(0,W.useLayoutEffect)(()=>{f&&o&&w.current.some(e=>e.id===o)&&F(o)},[f,o,F]);let I=(0,W.useCallback)(()=>{let e=[...u.current?.querySelectorAll(`[aria-expanded="true"]`)??[]].find(e=>e.getAttribute(`aria-controls`)===m),t=O.current?.isConnected?O.current:e;F(null),t?.focus({preventScroll:!0})},[F,m]),L=f&&r&&b!=null;(0,W.useEffect)(()=>{let e=A.current;if(!e||!L)return;let t=e=>{e.key!==`Escape`||e.defaultPrevented||e.target?.closest?.(C9)||document.querySelector(w9)||(e.preventDefault(),I())};return e.addEventListener(`keydown`,t),()=>e.removeEventListener(`keydown`,t)},[L,I]);let R=!!e,ne=(0,W.useMemo)(()=>({enabled:R,wide:f,selectedId:b,select:F,register:M,noteOpen:ee,panelNode:g,topNode:v,panelId:m,closable:r}),[R,f,b,F,M,ee,g,v,m,r]),re=w.current.find(e=>e.id===b);return(0,Y.jsx)(E9.Provider,{value:ne,children:(0,Y.jsxs)(k9,{$mainWidth:s,$wide:f,"data-side-panel":e?f?`wide`:`inline`:`off`,ref:u,children:[f&&(0,Y.jsx)(A9,{"data-side-panel-top":!0,ref:y}),(0,Y.jsx)(j9,{$wide:f,"data-side-panel-main":!0,children:l}),f&&(0,Y.jsx)(M9,{"aria-labelledby":h,"data-no-view-swipe":!0,id:m,ref:A,style:p>0?{maxHeight:p}:void 0,children:(0,Y.jsxs)(N9,{style:c?{display:`contents`}:void 0,children:[(0,Y.jsxs)(P9,{style:c?{position:`absolute`,clipPath:`inset(50%)`,width:1,height:1,minHeight:0,padding:0,overflow:`hidden`}:void 0,children:[(0,Y.jsx)(`h2`,{id:h,ref:k,tabIndex:-1,children:re?.title??t}),r&&re&&(0,Y.jsx)(ia,{"aria-label":`Close ${re.title}`,onClick:I,type:`button`,variant:`ghost`,children:`×`})]}),!re&&n&&(0,Y.jsx)(F9,{children:n}),(0,Y.jsx)(`div`,{"aria-label":t,ref:_,role:`group`})]})})]})})},L9=({show:e=!0,children:t})=>{let n=(0,W.useContext)(E9),r=(0,W.useRef)(null),[i]=(0,W.useState)(()=>{if(typeof document>`u`)return null;let e=document.createElement(`div`);return e.style.display=`contents`,e}),a=(0,W.useCallback)(e=>{r.current=e,e&&i&&!i.parentNode&&e.appendChild(i)},[i]);return(0,W.useEffect)(()=>()=>i?.remove(),[i]),(0,W.useLayoutEffect)(()=>{let t=n?.wide&&e&&n.topNode?n.topNode:r.current;if(!i||!t||i.parentNode===t)return;let a=i.contains(document.activeElement)?document.activeElement:null;t.appendChild(i),a&&document.activeElement!==a&&a.focus({preventScroll:!0})}),(0,Y.jsxs)(Y.Fragment,{children:[(0,Y.jsx)(`div`,{"data-side-panel-top-slot":!0,ref:a,style:{display:`contents`}}),i&&(0,w0.createPortal)(t,i)]})},R9=()=>!!(0,W.useContext)(E9)?.wide,z9=()=>!!(0,W.useContext)(E9)?.enabled,B9=(e,{title:t,defaultOpen:n=!1,open:r,onOpenChange:i}={})=>{let a=(0,W.useContext)(E9),o=r!==void 0,[s,c]=(0,W.useState)(n),[l,u]=(0,W.useState)(null),d=l??(o?!!r:s),f=!!a?.wide,p=f&&a.selectedId===e,m=(0,W.useRef)(i);m.current=i;let h=(0,W.useRef)(!1);(0,W.useLayoutEffect)(()=>a?.register(e,{title:t}),[a?.register,e,t]),(0,W.useLayoutEffect)(()=>{a?.noteOpen(e,d)},[a?.noteOpen,e,d]);let[g,_]=(0,W.useState)(f);if(f!==g&&(_(f),!f)){let t=!!a&&a.selectedId===e;o?u(t):c(t)}(0,W.useEffect)(()=>{l!=null&&(l===!!r?u(null):m.current?.(l,{byPlayer:!1}))},[l,r]);let v=(0,W.useRef)(!1);(0,W.useLayoutEffect)(()=>{let t=r&&!v.current;v.current=r;let n=h.current;h.current=!1,o&&f&&(t&&!p?a.select(e):!!r!==p&&(v.current=p,m.current?.(p,{byPlayer:n})))});let[y]=(0,W.useState)(()=>{if(typeof document>`u`)return null;let e=document.createElement(`div`);return e.style.display=`contents`,e}),b=(0,W.useRef)(null),x=f?p:d,S=(0,W.useRef)(null);S.current=y?.contains(document.activeElement)?document.activeElement:null,(0,W.useEffect)(()=>()=>y?.remove(),[y]),(0,W.useLayoutEffect)(()=>{let e=f?a?.panelNode:b.current;if(!x||!y||!e||y.parentNode===e)return;let t=S.current;e.appendChild(y),t?.isConnected&&document.activeElement!==t&&t.focus({preventScroll:!0})});let C=t=>{h.current=!0,f?p?a.closable?a.select(null):(h.current=!1,o&&m.current?.(!0,{byPlayer:!0})):a.select(e,t?.currentTarget):o?m.current?.(!d,{byPlayer:!0}):c(e=>!e)};return{open:x,wide:f,toggle:C,show:e=>{x||C(e)},render:e=>(0,Y.jsxs)(Y.Fragment,{children:[(0,Y.jsx)(`div`,{ref:b,style:{display:`contents`}}),x&&y&&(0,w0.createPortal)(e,y)]}),controls:f?a.panelId:void 0}},V9=({id:e,title:t,defaultOpen:n,open:r,onOpenChange:i,children:a})=>a(B9(e,{title:t,defaultOpen:n,open:r,onOpenChange:i})),H9=q.section`
  background: ${e=>e.$raised?e.theme.color.surfaceRaised:e.theme.color.surface};
  border: 1px solid ${e=>e.theme.color.border};
  border-radius: ${e=>e.theme.radius.md};
  box-shadow: ${e=>e.theme.shadow.sm};
  color: ${e=>e.theme.color.text};
  display: flex;
  flex-direction: column;
  gap: 0.6rem;
  padding: 0.85rem 1rem;
  ${Wi}
`,U9=[],W9=e=>Array.from(e.querySelectorAll(`a[href], button, input, select, textarea, [contenteditable="true"], [tabindex]`)).filter(e=>e.tabIndex>=0&&!e.matches(`:disabled`)&&!e.closest(`[hidden], [inert]`)&&e.getClientRects().length>0&&getComputedStyle(e).visibility!==`hidden`);function G9({active:e,modalRef:t,initialFocusRef:n,onEscape:r,remountKey:i}){let a=(0,W.useRef)(r);a.current=r,(0,W.useLayoutEffect)(()=>{let r=t.current;if(!e||!r)return;let i=r.ownerDocument,o=i.defaultView,s=i.activeElement,c=o?.CSS?.supports?.(`selector(:modal)`),l=()=>{if(U9.at(-1)!==r||r.closest(`[inert]`))return!1;let e=c&&i.activeElement?.closest(`dialog:modal`);return!e||e.contains(r)},u=()=>{let e=n?.current;(e&&r.contains(e)&&!e.matches(`:disabled`)?e:W9(r)[0]??r).focus()};U9.push(r),r.closest(`[inert]`)||u();let d=e=>{l()&&!r.contains(e.target)&&u()},f=e=>{if(!l()||e.defaultPrevented)return;if(e.key===`Escape`){e.preventDefault(),e.stopPropagation(),a.current?.(e);return}if(e.key!==`Tab`)return;let t=W9(r),n=t[0],o=t.at(-1),s=i.activeElement;if(!n||!t.includes(s)||s===(e.shiftKey?n:o)){e.preventDefault();let t=e.shiftKey?o:n;t?t.focus():u()}};return i.addEventListener(`focusin`,d),o?.addEventListener(`keydown`,f,!0),()=>{let e=U9.at(-1)===r,t=U9.indexOf(r);t>=0&&U9.splice(t,1),i.removeEventListener(`focusin`,d),o?.removeEventListener(`keydown`,f,!0);let n=i.activeElement;e&&(n===i.body||r.contains(n))&&s?.isConnected&&!s.matches(`:disabled`)&&!s.closest(`[hidden], [inert]`)&&s.focus({preventScroll:!0})}},[e,n,t,i])}var K9=`tens:confirm-cancelled`,q9=()=>window.dispatchEvent(new Event(K9)),J9=(e,t)=>{t&&q9(),e?.()},Y9=()=>{if(typeof window>`u`||window.confirm.tensTracked)return;let e=window.confirm.bind(window),t=t=>{let n=e(t);return n||q9(),n};t.tensTracked=!0,window.confirm=t},X9=q.div`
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
  ${e=>e.$prestige&&K`
    backdrop-filter: blur(6px);
    background: rgba(0, 0, 0, 0.78);
    z-index: 1000;
  `}
`,Z9=q(H9)`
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
  ${e=>e.$compactReset&&K`
    background: ${e=>e.theme.color.surfaceRaised};
    border: 1px solid ${e=>e.theme.color.border};
    box-shadow: none;
    gap: ${e=>e.theme.space.sm};
    max-width: 22rem;
    padding: ${e=>e.theme.space.lg};
  `}
  ${e=>e.$prestige&&K`
    background: ${e=>e.theme.color.surfaceRaised};
    border: 1px solid ${e=>e.theme.color.borderStrong};
    border-top: 4px solid ${e=>e.theme.color.warn};
    border-radius: ${e=>e.theme.radius.lg};
    box-shadow: ${e=>e.theme.shadow.md};
    gap: ${e=>e.theme.space.md};
    max-width: 24rem;
    padding: ${e=>e.theme.space.xl} ${e=>e.theme.space.lg} ${e=>e.theme.space.lg};
    ${Hi`
      box-shadow: inset 0 1px 0 ${e=>e.theme.game.bevelHigh}, 0 0 0 3px color-mix(in srgb, ${e=>e.theme.color.warn} 25%, transparent), 0 12px 32px ${e=>e.theme.game.depth};
    `}
  `}
`,Q9=q.header`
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
`,$9=q.h2`
  color: ${e=>e.theme.color.text};
  font-family: ${e=>e.theme.font.display};
  font-size: ${e=>e.theme.type.scale.lg.size};
  flex: 0 0 auto;
  margin: 0;
  overflow-wrap: anywhere;
  ${e=>e.$compactReset&&K`
    text-align: start;
    font-family: inherit;
  `}
  ${e=>e.$prestige&&K`
    color: ${e=>e.theme.color.warn};
    font-size: ${e=>e.theme.type.scale.xl.size};
    font-weight: 700;
    line-height: ${e=>e.theme.type.scale.xl.lineHeight};
  `}
`,eS=q.div`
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
`,tS=q.div`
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

  ${e=>e.$compactReset&&K`
    > button { flex-basis: 6.5rem; }
  `}

  ${e=>e.$prestige&&K`
    flex-direction: column;
    > button { flex: 0 0 auto; width: 100%; }
  `}
`,nS=({open:e,title:t,children:n,confirmLabel:r=`Confirm`,cancelLabel:i=`Cancel`,confirmVariant:a=`prestige`,onConfirm:o,confirmDisabled:s=!1,cancelDisabled:c=!1,dismissible:l=!0,trackCancellation:u=!0,onCancel:d,ariaLabel:f,prestige:p=!1,compactReset:m=!1,titleIcon:h,subtitle:g})=>{let _=()=>{l&&!c&&J9(d,u)},v=(0,W.useRef)(null),y=(0,W.useRef)(null),b=(0,W.useRef)(null),x=(0,W.useRef)(null),S=(0,W.useId)(),C=z9(),w=E0(),T=(0,W.useRef)(!1),E=e&&(T.current||C);if(T.current=E,(0,W.useLayoutEffect)(()=>{if(!e||!x.current)return;let t=x.current,n=()=>{t.tabIndex=t.scrollHeight>t.clientHeight?0:-1};n();let r=typeof ResizeObserver>`u`?null:new ResizeObserver(n);return r?.observe(t),()=>r?.disconnect()},[e,E]),G9({active:e,modalRef:b,initialFocusRef:l?v:y,remountKey:E,onEscape:_}),!e)return null;let D=(0,Y.jsx)(ia,{type:`button`,variant:a,"aria-label":r,disabled:s,onClick:o,children:r}),O=(0,Y.jsx)(ia,{ref:v,type:`button`,variant:`neutral`,"aria-label":i,disabled:c,onClick:_,children:i}),k=(0,Y.jsx)(X9,{ref:b,"data-modal-viewport":!0,$prestige:p,tabIndex:-1,role:`dialog`,"aria-modal":`true`,"aria-labelledby":p&&f?void 0:S,"aria-label":f??t,onClick:e=>{e.target===e.currentTarget&&_()},children:(0,Y.jsxs)(Z9,{$raised:!0,$prestige:p,$compactReset:m,children:[p?(0,Y.jsxs)(Q9,{children:[h&&(0,Y.jsx)(`div`,{className:`icon`,"aria-hidden":`true`,children:h}),(0,Y.jsx)($9,{id:S,ref:y,tabIndex:-1,$prestige:!0,children:t}),g&&(0,Y.jsx)(`p`,{children:g})]}):(0,Y.jsx)($9,{id:S,ref:y,tabIndex:-1,$compactReset:m,children:t}),(0,Y.jsx)(eS,{ref:x,tabIndex:-1,"aria-label":l?`Confirmation details`:`Reset details`,children:n}),(0,Y.jsx)(tS,{$prestige:p,$compactReset:m,children:l?p?(0,Y.jsxs)(Y.Fragment,{children:[D,O]}):(0,Y.jsxs)(Y.Fragment,{children:[O,D]}):D})]})});return E?(0,w0.createPortal)(k,w):k},rS=`tens_reset_confirmations_v1`,iS=Object.freeze(Object.fromEntries([...[`purge`,`overclock`,`restage`,`reboot`,`restart`,`reformat`,`compactPool`,`scaleOut`].map(e=>[e,10]),...J.map(({id:e,symbol:t})=>[`scaleUp:${e}`,t===`QB`?20:10])])),aS=new Map,oS=e=>{let t={},n;try{n=e??globalThis.localStorage;let r=JSON.parse(n?.getItem(`tens_reset_confirmations_v1`)??`{}`);r&&typeof r==`object`&&!Array.isArray(r)&&(t=r)}catch{}return{store:n,counts:t}},sS=(e,t,n,r)=>{let i=Object.hasOwn(e,t)?e[t]:0;return Math.max(Number.isInteger(i)&&i>=0?Math.min(i,n):0,r?0:aS.get(t)??0)};function cS(e){let t=Object.hasOwn(iS,e)?iS[e]:0;return t?t-sS(oS().counts,e,t):0}function lS(e,t,n,{deferLast:r=!1}={}){if(t||!Object.hasOwn(iS,e))return null;let i=iS[e],{store:a,counts:o}=oS(n),s=sS(o,e,i,n);if(s>=i)return null;if(r&&s===i-1)return 0;try{if(!a)throw Error(`No local storage`);a.setItem(rS,JSON.stringify({...o,[e]:s+1})),n||aS.delete(e)}catch{n||aS.set(e,s+1)}return i-s-1}var uS=q.dl`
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

  ${e=>!e.$prestige&&K`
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

  ${e=>e.$prestige&&K`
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
`,dS=q.button`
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
`,fS=q.div`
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
`,pS=jn`
  0%, 100% { opacity: 1; }
  50% { opacity: 0.68; }
`,mS=q.div`
  color: ${({theme:e,$final:t})=>t?e.color.warn:e.color.textMuted};
  margin: 0.65rem 0 0;
  font-size: 0.8rem;
  text-align: ${e=>e.$prestige?`center`:`start`};
  p { margin: 0; }
  p + p { margin-top: 0.16rem; }
  ${e=>e.$final&&K`
    font-weight: 700;
    @media (prefers-reduced-motion: no-preference) {
      animation: ${pS} 560ms ease-in-out 1;
    }
  `}
`;function hS({items:e}){return(0,Y.jsx)(`ul`,{role:`list`,"aria-label":`Gain`,children:[e].flat().map(e=>(0,Y.jsx)(`li`,{children:e},e))})}function gS({label:e,symbol:t,items:n,listId:r}){return(0,Y.jsxs)(`div`,{className:e.toLowerCase(),children:[(0,Y.jsxs)(`dt`,{children:[(0,Y.jsx)(`span`,{className:`symbol`,"aria-hidden":`true`,children:t}),(0,Y.jsx)(`span`,{children:e})]}),(0,Y.jsx)(`dd`,{children:(0,Y.jsx)(`ul`,{id:r,role:`list`,"aria-label":e,children:n.map(e=>(0,Y.jsx)(`li`,{children:e},e))})})]})}function _S({prestige:e,gain:t,keep:n,lose:r,keepExtra:i=[],loseExtra:a=[],note:o}){let[s,c]=(0,W.useState)(!1),l=(0,W.useId)(),u=`${l}-keep`,d=`${l}-lose`,f=i.length>0||a.length>0;return(0,Y.jsxs)(uS,{$prestige:e,children:[!e&&(0,Y.jsxs)(`div`,{className:`gain`,children:[(0,Y.jsxs)(`dt`,{children:[(0,Y.jsx)(`span`,{className:`symbol`,"aria-hidden":`true`,children:`+`}),(0,Y.jsx)(`span`,{children:`Gain`})]}),(0,Y.jsx)(`dd`,{children:(0,Y.jsx)(hS,{items:t})})]}),(0,Y.jsx)(gS,{label:`Keep`,symbol:`✓`,listId:u,items:s?[...n,...i]:n}),(0,Y.jsx)(gS,{label:`Lose`,symbol:`−`,listId:d,items:s?[...r,...a]:r}),o&&(0,Y.jsxs)(`div`,{className:`note`,children:[(0,Y.jsx)(`dt`,{children:`Note`}),(0,Y.jsx)(`dd`,{children:o})]}),f&&(0,Y.jsxs)(`div`,{className:`disclosure`,children:[(0,Y.jsx)(`dt`,{className:`sr-only`,children:`Additional tradeoffs`}),(0,Y.jsx)(`dd`,{children:(0,Y.jsx)(dS,{type:`button`,"aria-expanded":s,"aria-controls":`${u} ${d}`,onClick:()=>c(e=>!e),children:s?`Fewer details`:`More details`})})]})]})}function vS(e){let[t,n]=(0,W.useState)(null),r=(0,W.useRef)(null),i=t?.scope===e?t:null,a=()=>{r.current=null,n(null)};(0,W.useEffect)(()=>{r.current&&r.current.scope!==e&&(r.current=null,n(null))},[e]);let o=({key:t,automated:i=!1,showOnly:a=!1,summaryOnly:o=!1,run:s,...c})=>{if(r.current?.scope===e)return;let l=o?null:lS(t,i,void 0,{deferLast:!0});if(l===null&&(!o||i)){a||s();return}let u={scope:e,resetKey:t,run:s,remaining:l,summaryOnly:o,...c};r.current=u,n(u)},s=i?.remaining===0,c=s&&i.confirmingLast;return{requestReset:o,dialog:i&&(0,Y.jsx)(nS,{open:!0,title:i.title,ariaLabel:i.ariaLabel,confirmLabel:s&&!c?`Continue`:i.confirmLabel,onCancel:a,dismissible:!i.summaryOnly,prestige:i.prestige,compactReset:!i.prestige,titleIcon:i.icon,subtitle:i.status,onConfirm:()=>{if(r.current===i){if(s&&!c){let e={...i,confirmingLast:!0};r.current=e,n(e)}else s&&lS(i.resetKey,!1),a(),i.run()}},children:c?(0,Y.jsx)(mS,{$prestige:i.prestige,$final:!0,children:(0,Y.jsx)(`p`,{children:`You will never see this confirmation again.`})}):(0,Y.jsxs)(Y.Fragment,{children:[i.prestige&&(0,Y.jsxs)(fS,{children:[(0,Y.jsx)(`span`,{className:`label`,children:`Gain`}),(0,Y.jsx)(`div`,{role:`group`,"aria-label":i.rewardLabel??`${i.confirmLabel} reward`,children:(0,Y.jsx)(hS,{items:i.gain})})]}),(0,Y.jsx)(_S,{...i}),!i.summaryOnly&&(0,Y.jsxs)(mS,{$prestige:i.prestige,$final:s,children:[(0,Y.jsx)(`p`,{children:i.remaining===0?`This is the last time you will see this confirmation.`:`You will see this confirmation only ${i.remaining} more ${i.remaining===1?`time`:`times`}.`}),(0,Y.jsx)(`p`,{children:`Please read carefully`})]})]})},c?`confirm-last`:`review`)}}var yS=d0(`NativeAppNav`),bS=[{id:`game`,label:`Systems`,initialPage:`foundry`,ariaLabel:`open systems`,icon:`🏭`,pages:[{id:`foundry`,label:`Foundry`,title:`Byte Foundry`,icon:`🔥`},{id:`boosters`,label:`Power`,icon:`⚡`},{id:`game`,label:`Factory`,title:`Byte Factory`,icon:`🏭`},{id:`compute`,label:`Compute`,icon:`🖥️`},{id:`hyperscale`,label:`Hyperscale`,icon:`☁`}]},{id:`perks`,label:`Firmware`,ariaLabel:`open firmware`,icon:`🔧`,pages:[{id:`perks`,label:`Upgrades`,title:`Firmware Upgrades`,icon:`🔧`}]},{id:`challenges`,label:`Challenges`,initialPage:`arena`,ariaLabel:`open challenges`,icon:`🏁`,pages:[{id:`challenges`,label:`Challenges`,title:`Factory Challenges`,icon:`🏁`},{id:`arena`,label:`Sprints`,icon:`🏆`}]},{id:`progress`,label:`Progress`,ariaLabel:`open progress`,icon:`🏅`,pages:[{id:`achievements`,label:`Achievements`,icon:`⭐`},{id:`milestones`,label:`Milestones`,icon:`🚩`},{id:`stats`,label:`Stats`,title:`Game Statistics`,icon:`📊`},{id:`darkweb`,label:`Dark web`,icon:`🧅`}]},{id:`arena`,label:`Arena`,ariaLabel:`open arena`,icon:`🏟️`,prominent:!0,pages:[{id:`minute`,label:`Min It`,title:`Min It`,icon:`⏱`}]}],xS=[{id:`settings`,label:`Settings`,ariaLabel:`open settings`,icon:`⚙️`},{id:`info`,label:`Manual`,ariaLabel:`open manual`,icon:`?`},{id:`dev`,label:`Dev Mode`,ariaLabel:`open dev mode`,icon:`🧪`}],SS=(e,t=bS)=>t.find(t=>t.pages.some(t=>t.id===e)),CS=(e,t=bS)=>t.map(t=>({...t,pages:t.pages.filter(t=>e.has(t.id))})).filter(e=>e.pages.length>0),wS=(e,t,n)=>{let r=e.pages.findIndex(e=>e.id===t);return r===-1?e.pages.find(e=>e.id===n)?.id??e.pages.find(t=>t.id===e.initialPage)?.id??e.pages[0]?.id:e.pages[(r+1)%e.pages.length]?.id},TS=`4.25rem`,ES=e=>K`
  background: ${e=>e.theme.color.surfaceRaised};
  ${e?`border-left`:`border-right`}: 1px solid ${e=>e.theme.color.border};

  ${Hi`
    background: linear-gradient(to bottom, ${e=>e.theme.color.surfaceRaised}, ${e=>e.theme.color.surface});
    ${e?`border-left`:`border-right`}: 2px solid color-mix(in srgb, ${e=>e.theme.game.frame} 65%, ${e=>e.theme.color.border});
    box-shadow: ${e?`-6px`:`6px`} 0 18px ${e=>e.theme.game.depth};
  `}
`,DS=q.nav`
  background: ${e=>e.theme.color.surfaceRaised};
  border-top: 1px solid ${e=>e.theme.color.border};
  bottom: 0;
  left: 0;
  padding: 0 env(safe-area-inset-right) env(safe-area-inset-bottom) env(safe-area-inset-left);
  position: fixed;
  right: 0;
  z-index: 40;
  visibility: ${e=>e.$nativeVisible?`hidden`:`visible`};
  ${Hi`
    background: linear-gradient(to bottom, ${e=>e.theme.color.surfaceRaised}, ${e=>e.theme.color.surface});
    border-top: 2px solid color-mix(in srgb, ${e=>e.theme.game.frame} 65%, ${e=>e.theme.color.border});
    box-shadow: 0 -6px 18px ${e=>e.theme.game.depth};

  `}

  &[data-rail] {
    ${ES(!1)}
    display: flex;
    flex-direction: column;
    border-top: 0;
    padding: env(safe-area-inset-top) 0 env(safe-area-inset-bottom) env(safe-area-inset-left);
    right: auto;
    top: 0;
    width: var(--app-rail-edge);
  }
  &[data-rail-side='right'] {
    ${ES(!0)}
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
`,OS=q.div`
  display: flex;
  gap: 0.15rem;
  justify-content: safe center;
  overflow-x: auto;
  overscroll-behavior-x: contain;
  padding: 0.35rem 0.4rem;
  scrollbar-width: none;

  [data-rail] & {
    flex-direction: column;
    flex: 1;
    min-height: 0;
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
`,kS=q.button`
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

    ${e=>e.$longLabel&&K`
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

  ${e=>e.$active&&Hi`
    background: linear-gradient(to bottom, color-mix(in srgb, ${e=>e.theme.game.glow} 18%, ${e=>e.theme.color.surfaceSunken}), ${e=>e.theme.color.surfaceSunken} 35%);
    border-color: color-mix(in srgb, ${e=>e.theme.game.glow} 60%, ${e=>e.theme.color.borderStrong});
    box-shadow: inset 0 1px 0 ${e=>e.theme.game.bevelHigh}, 0 0 10px color-mix(in srgb, ${e=>e.theme.game.glow} 35%, transparent);
    text-shadow: 0 0 8px color-mix(in srgb, ${e=>e.theme.game.glow} 60%, transparent);
  `}

  ${e=>e.$prominent&&K`
    border-color: ${e=>e.theme.color.accent};
    color: ${e=>e.theme.color.accent};
  `}

  [data-platform='ios']:not([data-rail]) & {
    border-color: ${e=>e.$prominent?e.theme.color.accent:`transparent`};
    border-radius: 999px;
  }

  [data-platform='android'] & {
    background: transparent;
    border-color: ${e=>e.$prominent?e.theme.color.accent:`transparent`};
  }

  &:focus-visible {
    outline: 2px solid ${e=>e.theme.color.accent};
    outline-offset: -2px;
  }

  @media (prefers-reduced-motion: reduce) {
    transition: none;
  }
`,AS=q.span`
  font-size: 1.05rem;
  line-height: 1;

  [data-platform='android'] & {
    background: ${e=>e.$active?`color-mix(in srgb, ${e.theme.color.accent} 22%, ${e.theme.color.surfaceRaised})`:`transparent`};
    border-radius: 999px;
    padding: 0.15rem 0.65rem;
  }
`,jS=q.span`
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
`,MS=q.nav`
  display: flex;
  align-items: center;
  justify-content: flex-end;
  padding-inline: max(.25rem, env(safe-area-inset-left, 0px)) max(.25rem, env(safe-area-inset-right, 0px));
  min-height: 44px;
  /* Only the gear/help controls, not empty space across the entire screen,
     may overlay the scrolled page or intercept a title's neighbor button. */
  width: fit-content;
  margin-inline-start: auto;
  margin-top: env(safe-area-inset-top, 0px);
  position: sticky;
  top: env(safe-area-inset-top, 0px);
  z-index: 39;
  /* The game/scrolling content remains visible behind the individual keys. */
  background: transparent;
  [data-rail] & {
    position: relative;
    width: 100%;
    margin: 0;
    padding: .25rem 0;
    /* Internal builds can hide Dev in Sandbox without shifting the rail's
       ordinary utility anchors or changing its scrollable navigation height. */
    padding-block-start: ${e=>e.$reserveDev?`calc(.25rem + 44px)`:`.25rem`};
    border-top: 1px solid ${e=>e.theme.color.border};
    flex-direction: column;
    flex: none;
  }
`,NS=q(kS)`
  flex: 0 0 auto;
  width: 44px;
  min-width: 44px;
  min-height: 44px;
  height: 44px;
  font-size: .72rem;
  padding: 0;
  [data-rail] & { width: 100%; }

  ${e=>e.$optional&&K`
    position: absolute;
    inset-block-start: 0;
    inset-inline-end: calc(max(.25rem, env(safe-area-inset-right, 0px)) + 88px);
    [data-rail] & {
      inset-block-start: .25rem;
      inset-inline: 0;
    }
  `}

  ${e=>!e.$rail&&K`
    /* A 44px target with a smaller visual surface, not a solid toolbar. */
    background: transparent;
    border: 0;
    border-radius: 50%;
    box-shadow: none;
    text-shadow: none;
    color: ${e=>e.theme.color.text};

    > span {
      align-items: center;
      justify-content: center;
      display: flex;
      width: 32px;
      height: 32px;
      border-radius: 50%;
      background: color-mix(in srgb, ${e=>e.theme.color.surfaceRaised} 60%, transparent);
      border: 1px solid color-mix(in srgb, ${e=>e.theme.color.border} 55%, transparent);
      backdrop-filter: blur(8px);
      font-size: 1.05rem;
      font-weight: 700;
    }

    &[aria-current='page'] > span {
      background: ${e=>e.theme.color.surfaceRaised};
      border-color: ${e=>e.theme.color.accent};
      color: ${e=>e.theme.color.accent};
    }
    &:hover > span, &:focus-visible > span {
      border-color: ${e=>e.theme.color.borderStrong};
    }
    @media (prefers-reduced-transparency: reduce), (prefers-contrast: more) {
      > span {
        background: ${e=>e.theme.color.surfaceRaised};
        border-color: ${e=>e.theme.color.borderStrong};
        backdrop-filter: none;
      }
    }
  `}
`,PS=xS.filter(e=>e.id!==`dev`);xS.find(e=>e.id===`dev`);var FS=({currentPage:e,onNavigate:t,showDev:n,rail:r=!1})=>(0,Y.jsx)(MS,{"aria-label":`utility navigation`,$reserveDev:r&&!1,children:PS.map(n=>(0,Y.jsxs)(NS,{"aria-label":n.ariaLabel,title:n.label,"aria-current":e===n.id?`page`:void 0,$active:e===n.id,$optional:n.id===`dev`,$rail:r,type:`button`,onClick:()=>t(n.id),children:[(0,Y.jsx)(AS,{"aria-hidden":`true`,children:n.icon}),r&&(0,Y.jsx)(jS,{children:n.label})]},n.id))}),IS=`tensNativeNavSelect`,LS=`tensNativeNavLayout`,RS=e=>Number.isFinite(e)&&e>0&&e<window.innerHeight,zS=`[role="dialog"], [role="alertdialog"], dialog[open], [data-nav-overlay]`,BS=(e,t,n)=>{let[r,i]=(0,W.useState)(!1),[a,o]=(0,W.useState)(null),s=(0,W.useEffectEvent)(({id:e})=>t(e)),c=n&&u0.getPlatform()===`ios`&&u0.isPluginAvailable(`NativeAppNav`),l=c?JSON.stringify(e):null;return(0,W.useEffect)(()=>{if(!c)return;let e=e=>{document.querySelector(zS)||s(e)},t=e=>{!document.querySelector(zS)&&RS(e.bottomClearance)&&o(e.bottomClearance)};return window.addEventListener(IS,e),window.addEventListener(LS,t),()=>{window.removeEventListener(IS,e),window.removeEventListener(LS,t),yS.hide().catch(()=>{})}},[c]),(0,W.useEffect)(()=>{if(l===null)return;let e=!1,t,n=()=>{let n=!!document.querySelector(zS);n!==t&&(t=n,n&&(i(!1),o(null)),(n?yS.hide():yS.render({snapshot:l})).then(r=>{!e&&t===n&&(!n&&RS(r?.bottomClearance)&&o(r.bottomClearance),i(!n))}).catch(()=>{e||i(!1)}))};n();let r=new MutationObserver(e=>{e.some(e=>e.type===`attributes`||[...e.addedNodes,...e.removedNodes].some(e=>e instanceof Element&&(e.matches(zS)||e.querySelector(zS))))&&n()});return r.observe(document.body,{subtree:!0,childList:!0,attributes:!0,attributeFilter:[`role`,`open`,`data-nav-overlay`]}),()=>{e=!0,r.disconnect()}},[l]),{visible:c&&r,clearance:a}},VS=({currentPage:e,groups:t=null,onNavigate:n,onUtilityNavigate:r=n,rail:i=!1,railSide:a=`left`,railLabels:o=!0,showTiers:s=!0,showBoosters:c=!1,showComputeFlops:l=!1,showHyperscale:u=!1,showPerks:d=!1,cycleFirmware:f=!1,showChallenges:p=!1,showArena:m=!1,showMinute:h=!1,showDev:g=!1,attention:_={},themeMode:v,darkWeb:y=!1,onClearanceChange:b})=>{let x=t??[{id:`foundry`,ariaLabel:`open byte foundry`,icon:`🔥`,label:`Foundry`,title:`Byte Foundry — Data Stream and Storage`},c&&{id:`boosters`,ariaLabel:`open power`,icon:`⚡`,label:`Power`,title:`Power — Cells, charge chain, Boost`},s&&{id:`game`,ariaLabel:`open byte factory`,icon:`🏭`,label:`Factory`,title:`Byte Factory — buy and produce`},l&&{id:`compute`,ariaLabel:`open compute`,icon:`🖥`,label:`Compute`,title:`Compute — PP Flops tiers boost Factory production`},u&&{id:`hyperscale`,ariaLabel:`open hyperscale`,icon:`☁`,label:`Hyperscale`},d&&{id:`perks`,ariaLabel:`open upgrades`,icon:`🔧`,label:`Upgrades`,title:`Firmware Upgrades — automation and prestige upgrades`},p&&{id:`challenges`,ariaLabel:`open challenges`,icon:`🏁`,label:`Challenges`,title:`Challenges — Factory challenges`},m&&{id:`arena`,ariaLabel:`open sprints`,icon:`🏆`,label:`Sprints`,title:`Daily, Weekly and Monthly Sprints`},{id:`progress`,ariaLabel:`open progress`,icon:`🏅`,label:`Progress`,title:`Achievements and milestones`},{id:`stats`,ariaLabel:`open stats`,icon:`📊`,label:`Stats`,title:`Game statistics`},h&&{id:`minute`,ariaLabel:`open Min It`,icon:`🏟️`,label:`Arena`,title:`Min It`,prominent:!0}].filter(Boolean),S=t=>t.id===e&&((t.pages?.length??0)>1||t.id===`perks`&&f),C=e=>h7(_,e.pages?.map(e=>e.id)??[e.id]),w=(0,W.useRef)(null),T=(0,W.useRef)(null),E=(0,W.useRef)(null),{visible:D,clearance:O}=BS({accent:gn().color.accent,dark:y||v===`dark`,darkWeb:y,items:x.map(t=>{let{level:n,weight:r}=C(t);return{id:t.id,label:t.label,accessibilityLabel:t.ariaLabel,canCycle:S(t),active:e===t.id,attention:n||``,attentionWeight:r}})},e=>{Array.from(T.current?.querySelectorAll(`[data-nav-id]`)??[]).find(t=>t.dataset.navId===e)?.click()},!i);return(0,W.useLayoutEffect)(()=>{if(i||!b)return;if(D){b(O==null?`calc(74px + env(safe-area-inset-bottom))`:`${O}px`);return}let e=E.current,t=()=>b(`${e.getBoundingClientRect().height+(parseFloat(getComputedStyle(e).bottom)||0)}px`);if(t(),typeof ResizeObserver>`u`)return;let n=new ResizeObserver(t);return n.observe(e,{box:`border-box`}),()=>n.disconnect()},[i,D,O,b]),(0,W.useEffect)(()=>{let e=T.current,t=w.current;if(!e||!t)return;let n=()=>{let n=e.getBoundingClientRect(),r=t.getBoundingClientRect();i?r.top<n.top?e.scrollTop+=r.top-n.top:r.bottom>n.bottom&&(e.scrollTop+=r.bottom-n.bottom):r.left<n.left?e.scrollLeft+=r.left-n.left:r.right>n.right&&(e.scrollLeft+=r.right-n.right)};if(n(),typeof ResizeObserver>`u`)return;let r=new ResizeObserver(n);return r.observe(e),()=>r.disconnect()},[e,c,l,u,s,d,p,m,g,i]),(0,Y.jsxs)(DS,{ref:E,"data-grouped":t?``:void 0,$nativeVisible:!i&&D,"aria-label":`main navigation`,"data-platform":u0.getPlatform(),"data-rail":i?o?`labels`:`icons`:void 0,"data-rail-side":i?a:void 0,children:[(0,Y.jsx)(OS,{ref:T,children:x.map(t=>{let r=e===t.id,i=t.label.length>9,{level:a,weight:o}=C(t),s=o?o===1?a===`high`?`Important action available`:`Action available`:a===`high`?`Multiple actions, including an important action`:`Multiple actions available`:``,c=[S(t)&&`Activate again to switch views`,s].filter(Boolean).join(`. `);return(0,Y.jsxs)(kS,{"data-nav-id":t.id,ref:r?w:void 0,"aria-current":r?`page`:void 0,"aria-label":t.ariaLabel,"aria-description":c||void 0,$active:r,$longLabel:i,$prominent:t.prominent,onClick:()=>{r&&!S(t)&&R0(),n(t.id)},title:t.title,type:`button`,children:[a&&(0,Y.jsx)(S7,{"data-attention-level":a,"data-attention-weight":o,$dark:y||v===`dark`,$emphasis:a,$weight:o,"aria-label":a===`high`?`important action available`:`action available`}),(0,Y.jsx)(AS,{$active:r,"aria-hidden":`true`,children:t.icon}),(0,Y.jsx)(jS,{$long:i,children:t.label})]},t.id)})}),i&&(0,Y.jsx)(FS,{rail:!0,currentPage:e,onNavigate:r,showDev:g})]})},HS=`var(--app-main-nav-height, calc(${TS} + env(safe-area-inset-bottom)))`,US=q.div`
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
`,WS=q.div`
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
`,GS=e=>{let t=e.eons?.balance??0,n=(e.era?.count??0)>=1||t>0,r=e.purge?.points??0,i=n||(e.purge?.count??0)>=1||r>0,a={id:`pp`,label:`Purge Points`,unit:`PP`,amount:r};return n?[a,{id:`kernels`,label:`Kernels`,unit:`⏻`,amount:t}]:[{id:`bytes`,label:`Factory Bytes`,unit:`B`,amount:Math.floor((e.resources?.base??0)/8)},...i?[a]:[]]};function KS({state:e,shoulders:t}){return t?(0,Y.jsx)(US,{"aria-label":`Currency balances`,role:`group`,$gap:t.gap,$height:t.height,children:GS(e).map(({id:e,label:n,unit:r,amount:i},a)=>{let o=Z(i),s=o.replace(/\.\d+e/,`e`);return(0,Y.jsxs)(WS,{"aria-label":`${n}: ${o}`,role:`group`,$right:a===1,$points:e===`pp`,$gap:t.gap,children:[(0,Y.jsxs)(`span`,{"aria-hidden":`true`,className:`full`,children:[o,` `,r]}),(0,Y.jsxs)(`span`,{"aria-hidden":`true`,className:`compact`,children:[s,(0,Y.jsx)(`br`,{}),r]})]},e)})}):null}var qS=({native:e,insetTop:t,width:n=0,height:r=1,screenShortSide:i=0})=>!e||!(t>=20)||i>500||n>=r?null:{height:t,gap:t>=51?140:215},JS=e=>{if(!e?.body)return null;let t=e.createElement(`div`);return t.setAttribute(`aria-hidden`,`true`),t.style.cssText=`position:fixed;top:0;left:0;width:0;visibility:hidden;pointer-events:none;height:env(safe-area-inset-top, 0px)`,e.body.appendChild(t),t},YS=e=>{let t=e?.getBoundingClientRect().height;return Number.isFinite(t)?t:0},XS=(e=globalThis.document)=>{let t=JS(e),n=YS(t);return t?.remove(),n},ZS=(e,t)=>qS({native:e,insetTop:e?t():0,width:window.innerWidth,height:window.innerHeight,screenShortSide:Math.min(window.screen?.width??0,window.screen?.height??0)}),QS=({native:e=u0.isNativePlatform(),measure:t=XS}={})=>{let[n,r]=(0,W.useState)(()=>ZS(e,t));return(0,W.useEffect)(()=>{if(!e)return;let n=t===XS?JS(document):null,i=n?()=>YS(n):t,a=()=>{let t=ZS(e,i);r(e=>e?.height===t?.height&&e?.gap===t?.gap?e:t)},o=0,s=()=>{a(),cancelAnimationFrame(o),o=requestAnimationFrame(a)},c=n&&typeof ResizeObserver<`u`?new ResizeObserver(a):null;return c?.observe(n),a(),window.addEventListener(`resize`,s),window.addEventListener(`orientationchange`,s),document.addEventListener(`visibilitychange`,s),()=>{c?.disconnect(),n?.remove(),document.removeEventListener(`visibilitychange`,s),cancelAnimationFrame(o),window.removeEventListener(`resize`,s),window.removeEventListener(`orientationchange`,s)}},[e,t]),n},$S=e=>{for(let t=e.parentElement;t&&t!==document.body;t=t.parentElement){let{overflowY:e}=getComputedStyle(t);if((e===`auto`||e===`scroll`)&&t.scrollHeight>t.clientHeight)return t}return null},eC=(e,t,n=0)=>{let r=$S(e),i=r?r.getBoundingClientRect().top:0,a=r?r.scrollTop:window.scrollY,o=e.getBoundingClientRect().bottom+1,s=t?t.getBoundingClientRect().top-n:o,c=Math.max(0,Math.ceil(a+Math.max(o,s)-i));(r??window).scrollTo({top:c,behavior:`instant`})},tC=e=>{e&&($S(e)??window).scrollTo({top:0,behavior:`instant`})},nC=q.div`
  display: flow-root;
  min-width: 0;
  position: relative;

  &[data-sliding] {
    clip-path: inset(0);
  }
`,rC=q.div`
  display: flow-root;
  min-width: 0;
`,iC=q.div`
  background: ${e=>e.$darkWeb?u9:e.theme.color.page};
  inset: 0;
  overflow: hidden;
  pointer-events: none;
  position: absolute;
  visibility: hidden;

  [data-sliding] > & {
    visibility: visible;
  }
`,aC=q.span`
  display: block;
  left: 0;
  pointer-events: none;
  position: absolute;
  text-align: center;
  top: 0;
  z-index: 1;

  &[hidden] { display: none; }
`,oC=q(aC)`
  border-radius: 50%;
`,sC=({swipe:e,renderPreview:t,children:n})=>{let[r]=(0,W.useState)(()=>typeof document>`u`?null:document.createElement(`div`)),i=(0,W.useEffectEvent)(()=>e.previewReady?.());return(0,W.useLayoutEffect)(()=>{let t=e.incoming.current;if(!r||!t||!e.preview)return;let n=()=>{let e=r.firstElementChild;if(!e?.querySelector(`[data-swipe-preview-ready]`))return!1;let n=e.cloneNode(!0);return n.style.removeProperty(`display`),n.querySelectorAll(`[id]`).forEach(e=>e.removeAttribute(`id`)),n.querySelectorAll(`dialog, [role="dialog"], [role="alertdialog"]`).forEach(e=>e.remove()),n.querySelectorAll(`[autofocus]`).forEach(e=>e.removeAttribute(`autofocus`)),t.replaceChildren(n),i(),!0},a=new MutationObserver(()=>{n()&&a.disconnect()});return n()||a.observe(r,{subtree:!0,childList:!0}),()=>{a.disconnect(),t.replaceChildren()}},[r,e.preview,e.incoming]),(0,Y.jsxs)(nC,{ref:e.stage,"data-swipe-stage":``,children:[(0,Y.jsx)(rC,{ref:e.outgoing,children:n}),(0,Y.jsx)(iC,{$darkWeb:e.preview===`darkweb`,ref:e.incoming,"aria-hidden":`true`,inert:!0,"data-swipe-preview":``}),(0,Y.jsx)(aC,{ref:e.flyingIcon,"aria-hidden":`true`,"data-swipe-icon-flight":``,hidden:!0}),(0,Y.jsx)(oC,{ref:e.flyingAttention,"aria-hidden":`true`,"data-swipe-attention-flight":``,hidden:!0}),e.preview&&r&&(0,w0.createPortal)((0,Y.jsx)(W.Activity,{mode:`hidden`,children:(0,Y.jsx)(rC,{children:t(e.preview)},e.preview)}),r)]})},cC=q.div`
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
`,lC=q.span`
  background: ${e=>e.$current?e.theme.color.text:e.theme.color.textMuted};
  border-radius: 50%;
  height: 5px;
  opacity: ${e=>e.$current?1:.5};
  width: 5px;
`,uC=({swipe:e,inset:t})=>e.enabled&&(0,Y.jsx)(cC,{ref:e.indicator,"aria-hidden":`true`,"data-page-indicator":``,$inset:t,children:e.views.map(t=>(0,Y.jsx)(lC,{$current:t.id===e.active,"data-current":t.id===e.active?``:void 0},t.id))}),dC=(e,t,n)=>e+(t-e)*n,fC=({stage:e,outgoing:t,incoming:n,element:r,attentionElement:i,x:a,width:o,direction:s})=>{let c=s>0?`next`:`previous`,l=t.querySelector(`[data-page-neighbor="${c}"]`),u=l?.querySelector(`[data-page-neighbor-icon]`),d=n.querySelector(`[data-page-title-icon]`);if(!u||!d||u.textContent!==d.textContent||!r)return null;let f=e.getBoundingClientRect(),p=u.getBoundingClientRect(),m=d.getBoundingClientRect(),h=window.visualViewport,g=h?.offsetTop??0,_=g+(h?.height??window.innerHeight);if(!p.width||!m.width||p.bottom<=g||p.top>=_||m.bottom<=g||m.top>=_)return null;let v=getComputedStyle(u),y=getComputedStyle(d),b={x:p.left-f.left+p.width/2-a,y:p.top-f.top+p.height/2},x={x:m.left-f.left+m.width/2-a-o*s,y:m.top-f.top+m.height/2},S=-a*s/o,C=parseFloat(y.fontSize)/parseFloat(v.fontSize);if(!Number.isFinite(C)||C<=0)return null;let w=Number(v.opacity),T=Number(y.opacity),E=e=>{let t=-e*s/o;return t>=S?S===1?1:(t-S)/(1-S):0},D=e=>{let t=E(e),n=-e*s/o>=S?dC(b.x+a,x.x,t):b.x+e,r=dC(b.y,x.y,t);return{transform:`translate3d(${n-p.width/2}px, ${r-p.height/2}px, 0) scale(${dC(1,C,t)})`,opacity:dC(w,T,t)}},O=pC({source:l.querySelector(`[data-nav-attention]`),target:d.closest(`[data-page-title-glyph]`)?.querySelector(`[data-nav-attention]`),element:i,room:f,x:a,width:o,direction:s,progressAt:E});return r.textContent=u.textContent,Object.assign(r.style,{fontFamily:v.fontFamily,fontSize:v.fontSize,fontWeight:v.fontWeight,lineHeight:v.lineHeight,color:v.color,width:`${p.width}px`,height:`${p.height}px`,...D(a)}),r.hidden=!1,u.setAttribute(`data-swipe-icon-hidden`,``),d.setAttribute(`data-swipe-icon-hidden`,``),{track:e=>{Object.assign(r.style,D(e)),O?.track(e)},settle:(e,t,n)=>[r.animate([D(e),D(t)],n),...O?[O.settle(e,t,n)]:[]],clear:()=>{O?.clear(),r.hidden=!0,r.textContent=``,r.removeAttribute(`style`),u.removeAttribute(`data-swipe-icon-hidden`),d.removeAttribute(`data-swipe-icon-hidden`)}}};function pC({source:e,target:t,element:n,room:r,x:i,width:a,direction:o,progressAt:s}){if(!e||!t||!n)return null;let c=e.getBoundingClientRect(),l=t.getBoundingClientRect();if(!c.width||!l.width)return null;let u=getComputedStyle(e),d=getComputedStyle(t),f=c.left-r.left+c.width/2,p=c.top-r.top+c.height/2,m=l.left-r.left+l.width/2-i-a*o,h=l.top-r.top+l.height/2,g=u.backgroundColor,_=d.backgroundColor,v=u.boxShadow,y=d.boxShadow,b=Number(u.opacity),x=Number(d.opacity),S=e=>{let t=s(e),n=-e*o/a<-i*o/a?f+e-i:dC(f,m,t),r=dC(p,h,t);return{transform:`translate3d(${n-c.width/2}px, ${r-c.height/2}px, 0) scale(${dC(1,l.width/c.width,t)})`,backgroundColor:t<=0?g:t>=1?_:`color-mix(in srgb, ${g} ${100*(1-t)}%, ${_})`,boxShadow:t<.5?v:y,opacity:dC(b,x,t)}};return Object.assign(n.style,{width:`${c.width}px`,height:`${c.height}px`,...S(i)}),n.hidden=!1,e.setAttribute(`data-swipe-attention-hidden`,``),t.setAttribute(`data-swipe-attention-hidden`,``),{track:e=>Object.assign(n.style,S(e)),settle:(e,t,r)=>n.animate([S(e),S(t)],r),clear:()=>{n.hidden=!0,n.removeAttribute(`style`),e.removeAttribute(`data-swipe-attention-hidden`),t.removeAttribute(`data-swipe-attention-hidden`)}}}var mC=1e3,hC=1450,gC,_C,vC=e=>{clearTimeout(e?.webTimer),clearTimeout(e?.nativeTimer)},yC=e=>{if(!gC||e&&e!==gC.owner)return;let t=gC;gC=null,_C?.disconnect(),vC(t),t.element.removeAttribute(`data-visible`),t.native&&yS.hidePageIndicator().catch(()=>{})},bC=(e,t,n,{pageCount:r,pageIndex:i,tracking:a,rail:o,dark:s})=>{if(!t||r<2||document.querySelector(`dialog[open], [aria-modal="true"], [data-nav-overlay]`))return;gC?.owner!==e&&yC(),vC(gC);let{left:c,width:l}=n.getBoundingClientRect(),u=c+l/2;t.style.left=`${u}px`;let d=u0.getPlatform()===`ios`&&u0.isPluginAvailable(`NativeAppNav`),f={owner:e,element:t,native:d};gC=f;let p=performance.now(),m=()=>{if(gC!==f)return;f.native=!1,clearTimeout(f.nativeTimer);let n=mC-(performance.now()-p);(a||n>0)&&t.setAttribute(`data-visible`,``),a||(f.webTimer=setTimeout(()=>yC(e),Math.max(0,n)))};d?(yS.showPageIndicator({pageCount:r,pageIndex:i,tracking:a,centerX:u,dark:s,...o||n.closest(`[data-pane]`)?{bottomInset:12}:{}}).then(()=>{gC===f&&t.removeAttribute(`data-visible`)},m),a||(f.nativeTimer=setTimeout(()=>{f.native=!1,yC(e)},hC))):m(),_C?.disconnect(),_C=new MutationObserver(t=>{t.some(e=>e.type===`attributes`||[...e.addedNodes].some(e=>e instanceof Element&&(e.matches(`dialog[open], [aria-modal="true"], [data-nav-overlay]`)||e.querySelector(`dialog[open], [aria-modal="true"], [data-nav-overlay]`))))&&document.querySelector(`dialog[open], [aria-modal="true"], [data-nav-overlay]`)&&yC(e)}),_C.observe(document.body,{childList:!0,subtree:!0,attributeFilter:[`open`,`aria-modal`,`data-nav-overlay`]})},xC=`[data-swipe-views]`,SC=`[data-view-scrollport]`,CC=`a,button,input,select,textarea,label,summary,[contenteditable]:not([contenteditable="false"]),[draggable="true"],[role="button"],[role="link"],[role="slider"],[role="switch"],[role="separator"],[role="tablist"],[role="dialog"],[role="alertdialog"],dialog,[data-no-view-swipe]`,wC=12,TC=52,EC=1.4,DC=700,OC=24,kC=180,AC=()=>window.matchMedia?.(`(prefers-reduced-motion: reduce)`).matches,jC=e=>`translate3d(${e}px, 0, 0)`,MC=(e,t,n)=>{let r=e?.findIndex(e=>e.id===t)??-1;return r===-1?void 0:e[r+n]},NC=(e,t)=>{for(let n=e;n&&n!==t;n=n.parentElement){if(n.scrollWidth-n.clientWidth<2)continue;let e=window.getComputedStyle(n).overflowX;if(e===`auto`||e===`scroll`||e===`overlay`)return!0}return!1},PC=(e,t,n,{blocked:r,inner:i,rail:a,dark:o}={})=>{let s=(0,W.useRef)(null),c=(0,W.useRef)(null),l=(0,W.useRef)(null),u=(0,W.useRef)(null),d=(0,W.useRef)(null),f=(0,W.useRef)(null),p=(0,W.useRef)(null),m=(0,W.useRef)(null),h=(0,W.useRef)(null),[g,_]=(0,W.useState)(null),[v,y]=(0,W.useState)(null),b=(0,W.useRef)(null),x=!!(n&&e?.length>1&&e.some(e=>e.id===t)),S=x&&!r,C=(0,W.useEffectEvent)(()=>({views:e,active:t})),w=n=>{let r=s.current;r&&S&&bC(s,d.current,r,{pageCount:e.length,pageIndex:e.findIndex(e=>e.id===t),tracking:n,rail:a,dark:o})},T=(0,W.useEffectEvent)(w),E=()=>{let e=b.current;b.current=null,e?.stopWaiting?.(),e?.animations?.forEach(e=>e.cancel()),e?.iconFlight?.clear(),c.current?.removeAttribute(`data-sliding`),l.current?.style.removeProperty(`transform`),u.current?.style.removeProperty(`transform`),u.current?.style.removeProperty(`top`),_(null)},D=(0,W.useEffectEvent)(E),O=(0,W.useEffectEvent)(()=>{v&&v.id!==t&&y(null)}),k=S?e.map(e=>e.id).join(`|`):``;(0,W.useLayoutEffect)(()=>{if(D(),O(),!S){yC(s);return}if(h.current===t){let e=s.current?.closest(SC),t=i?Math.max(0,(c.current?.getBoundingClientRect().top??0)-(e?.getBoundingClientRect().top??0)+(e?.scrollTop??window.scrollY)):0;(e?.scrollTop??window.scrollY)>t&&(e??window).scrollTo({top:t,behavior:`instant`})}h.current=null;let e=m.current,n=e===null;m.current={active:t,viewOrder:k},e?.active===t&&e.viewOrder===k||n&&i&&s.current?.parentElement?.closest(xC)||T(!1)},[t,S,k,i]),(0,W.useLayoutEffect)(()=>()=>{b.current?.stopWaiting?.(),b.current?.animations?.forEach(e=>e.cancel()),b.current?.iconFlight?.clear(),b.current=null,yC(s)},[]);let A=(e,t)=>{let n=c.current,r=n?.getBoundingClientRect().width;if(!r||!u.current||AC()||typeof l.current?.animate!=`function`)return null;let i=s.current?.closest(SC)?.getBoundingClientRect().top??0,a={next:e,width:r,x:0,direction:t};return b.current=a,u.current.style.top=`${Math.max(0,i-n.getBoundingClientRect().top)}px`,u.current.style.transform=jC(r*t),n.setAttribute(`data-sliding`,``),_(e),a},j=()=>{let e=b.current;!e||e.animations||e.iconFlight||(e.iconFlight=fC({stage:c.current,outgoing:l.current,incoming:u.current,element:f.current,attentionElement:p.current,x:e.x,width:e.width,direction:e.direction}))};function M(e,t,r=null){let i=b.current,a=()=>{e?(0,w0.flushSync)(()=>{h.current=t,y(r&&document.activeElement===r?{id:t,source:r}:null),E(),n(t)}):(E(),w(!1))};if(!i||AC()||!u.current?.firstElementChild){a();return}let{width:o,x:c,direction:d}=i,f=e?-o*d:0;if(c===f){a();return}let p={duration:Math.min(190,105+85*Math.abs(f-c)/o),easing:`cubic-bezier(.22,.75,.28,1)`,fill:`forwards`};i.animations=[l.current.animate([{transform:jC(c)},{transform:jC(f)}],p),u.current.animate([{transform:jC(c+o*d)},{transform:jC(f+o*d)}],p)],i.iconFlight&&i.animations.push(...i.iconFlight.settle(c,f,p)),i.animations[0].finished.then(()=>{b.current===i&&(document.querySelector(`dialog[open], [aria-modal="true"], [data-nav-overlay]`)?(E(),yC(s)):a())}).catch(()=>{})}let ee=(0,W.useEffectEvent)(A),N=(0,W.useEffectEvent)((e,t)=>M(e,t));return(0,W.useEffect)(()=>{let e=s.current;if(!S||!e)return;let t=null;function n(n){if(t&&a(),t=null,b.current||n.touches.length!==1||n.defaultPrevented||document.querySelector(`dialog[open], [aria-modal="true"], [data-nav-overlay]`))return;let r=n.target;if(!(r instanceof Element)||r.closest(xC)!==e||r.closest(CC)||NC(r,e))return;let i=n.touches[0],o=window.visualViewport;if((o?.scale??1)>1.01)return;let s=o?.offsetLeft??0,c=s+(o?.width??window.innerWidth);i.clientX-s<OC||c-i.clientX<OC||window.getSelection()?.isCollapsed!==!1&&(t={x:i.clientX,y:i.clientY,id:i.identifier,at:n.timeStamp,active:C().active,direction:0})}function r(e){if(!t)return;let n=e.touches[0],r=C();if(e.touches.length!==1||n.identifier!==t.id||!t.direction&&e.timeStamp-t.at>DC||r.active!==t.active||e.defaultPrevented||document.querySelector(`dialog[open], [aria-modal="true"], [data-nav-overlay]`)){a();return}let i=n.clientX-t.x,o=n.clientY-t.y;if(!t.direction){if(Math.max(Math.abs(i),Math.abs(o))<wC)return;if(Math.abs(i)<Math.abs(o)*EC){t=null;return}let e=i<0?1:-1,n=MC(r.views,r.active,e)?.id;if(!n){t=null;return}t.direction=e,ee(n,e),T(!0)}if(b.current){let{width:e,direction:t}=b.current,n=Math.min(e,Math.max(0,-i*t))*-t;b.current.x=n,b.current.iconFlight?.track(n),l.current.style.transform=jC(n),u.current.style.transform=jC(n+e*t)}e.cancelable&&e.preventDefault()}function i(e){let n=t;if(t=null,!n?.direction)return;let r=Array.from(e.changedTouches).find(e=>e.identifier===n.id),i=C();if(!r||i.active!==n.active||e.touches.length!==0||e.defaultPrevented||document.querySelector(`dialog[open], [aria-modal="true"], [data-nav-overlay]`)||window.getSelection()?.isCollapsed===!1){N(!1);return}let a=(n.x-r.clientX)*n.direction,o=Math.abs(r.clientY-n.y),s=MC(i.views,i.active,n.direction)?.id;a<TC||a<o*EC||!s?N(!1):(e.cancelable&&e.preventDefault(),N(!0,s))}function a(){t?.direction&&N(!1),t=null}function o(){t=null,D(),yC(s)}return e.addEventListener(`touchstart`,n,{passive:!0}),e.addEventListener(`touchmove`,r,{passive:!1}),e.addEventListener(`touchend`,i,{passive:!1}),e.addEventListener(`touchcancel`,a,{passive:!0}),window.addEventListener(`resize`,o),window.addEventListener(`blur`,o),document.addEventListener(`visibilitychange`,o),()=>{window.removeEventListener(`resize`,o),window.removeEventListener(`blur`,o),document.removeEventListener(`visibilitychange`,o),e.removeEventListener(`touchstart`,n),e.removeEventListener(`touchmove`,r),e.removeEventListener(`touchend`,i),e.removeEventListener(`touchcancel`,a)}},[S,t,k]),{ref:s,enabled:S,stage:c,outgoing:l,incoming:u,preview:g,indicator:d,views:e,active:t,eligible:x,navigateAdjacent:(n,r)=>{let i=MC(e,t,n)?.id;if(!S||!i||b.current||document.querySelector(`dialog[open], [aria-modal="true"], [data-nav-overlay]`))return;let a=A(i,n);if(!a){M(!0,i,r);return}w(!0);let o=()=>{b.current===a&&(a.stopWaiting(),document.querySelector(`dialog[open], [aria-modal="true"], [data-nav-overlay]`)?(E(),yC(s)):M(!0,i,r))},c=new MutationObserver(()=>{u.current?.firstElementChild&&o()});c.observe(u.current,{childList:!0});let l=setTimeout(o,kC);a.stopWaiting=()=>{c.disconnect(),clearTimeout(l)}},flyingIcon:f,flyingAttention:p,previewReady:j,keyboardLanding:v,clearKeyboardLanding:()=>y(null)}},FC={foundry:`Foundry`,boosters:`Power`,compute:`Compute`,hyperscale:`Hyperscale`,game:`Factory`,perks:`Upgrades`,challenges:`Challenges`,arena:`Sprints`,minute:`Min It`,milestones:`Milestones`,achievements:`Achievements`,darkweb:`Dark web`,stats:`Stats`,info:`Manual`,settings:`Settings`,dev:`Dev Mode`},IC={foundry:[`boosters`,`game`],boosters:[`foundry`],game:[`compute`,`boosters`,`foundry`],compute:[`perks`],perks:[`compute`,`game`],challenges:[`game`],arena:[`game`],milestones:[`achievements`],achievements:[`milestones`],darkweb:[`achievements`]},LC=(e,{available:t,gated:n,challengeActive:r})=>{let i=e=>t.has(e)&&(!n||e===`boosters`);return e===`game`&&r&&i(`challenges`)?`challenges`:IC[e]?.find(i)??null},RC=`(horizontal-viewport-segments: 2)`,zC=(e=globalThis.navigator)=>/\biPad\b/i.test(e?.userAgent??``)||(e?.maxTouchPoints??0)>1&&(/^Mac/i.test(e?.platform??``)||/\bMacintosh\b/i.test(e?.userAgent??``)),BC=new Set([`game`,`foundry`,`settings`,`info`,`arena`,`compute`,`hyperscale`,`achievements`,`perks`,`dev`]),VC=(e,t)=>t&&BC.has(e),HC=`tens_nav_side`,UC=[`left`,`right`],WC=()=>{try{return window.localStorage.getItem(HC)===`right`?`right`:`left`}catch{return`left`}},GC=e=>{if(UC.includes(e))try{window.localStorage.setItem(HC,e)}catch{}},KC=(e,t)=>`calc(${e?`5rem`:`56px`} + ${t?`max(env(safe-area-inset-left, 0px), env(safe-area-inset-right, 0px))`:`env(safe-area-inset-left, 0px)`})`,qC=q.div`
  /* AppLayout transfers a player's explicit scroll offset between the page
     and pane on fold/rotation. Browser scroll anchoring must not rebase it
     on a moving child (the utility strip switches between frame and rail). */
  overflow-anchor: none;
  ${e=>e.$utility&&K`
    --tens-phone-page-top: .375rem;
    --app-utility-height: calc(44px + env(safe-area-inset-top, 0px));
  `}
  ${e=>(e.$rail||e.$centerPrimary||e.$swipe||e.$foldSingle)&&K`
    display: flex;
    flex-direction: column;
    min-height: 100dvh;
  `}
  ${e=>e.$foldSingle&&K`
    display: flex;
    flex-direction: column;
    height: 100dvh;
  `}
  ${e=>e.$rail&&K`
    --app-rail-edge: ${e.$railInset};
    --pane-left: ${e.$mirrored||e.$railSide===`left`?`var(--app-rail-edge)`:`env(safe-area-inset-left, 0px)`};
    --pane-right: ${e.$mirrored||e.$railSide===`right`?`var(--app-rail-edge)`:`env(safe-area-inset-right, 0px)`};
    height: 100dvh;
    padding-left: var(--pane-left);
    padding-right: var(--pane-right);

  `}
`,JC=q.div`
  position: fixed;
  top: 0;
  bottom: 0;
  ${e=>e.$right?`right: 0;`:`left: 0;`}
  width: var(--app-rail-edge);
  pointer-events: none;
  ${e=>ES(e.$right)}
`,YC=q.div`
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  ${e=>e.$fold&&K`
    /* Physical viewport segments, not the center of the content minus the rail. */
    --fold-left: env(viewport-segment-right 0 0, 50vw);
    --fold-right: env(viewport-segment-left 1 0, 50vw);
    grid-template-columns: minmax(0, calc(var(--fold-left) - var(--pane-left)))
      max(0px, calc(var(--fold-right) - var(--fold-left))) minmax(0, 1fr);
    > [data-pane="side"] { grid-column: 3; grid-row: 1; }
  `}
  ${e=>(e.$rail||e.$centerPrimary||e.$swipe||e.$foldSingle)&&K`
    flex: 1;
    min-height: 0;
  `}
`,XC=q.section`
  ${e=>e.$darkWeb&&K`
    background: ${u9};
    min-height: ${e.$rail?`0`:`100dvh`};
  `}
  ${e=>e.$ordinaryCompanion&&K`
    background: ${e.theme.color.page};
  `}
  min-width: 0;
  --tens-page-indicator-bottom: ${e=>e.$rail?`calc(12px + env(safe-area-inset-bottom))`:`calc(${HS} + 8px)`};
  padding-bottom: ${e=>e.$rail?`0`:HS};
  ${e=>(e.$rail||e.$foldSingle)&&K`
    overflow: auto;
    overflow-anchor: none;
    overscroll-behavior: contain;
    scrollbar-width: thin;
  `}

  ${e=>e.$swipe&&!e.$center&&K`
    display: flex;
    flex-direction: column;

    > [data-swipe-stage] { flex: 1 0 auto; }
  `}

  ${e=>e.$center&&K`
    display: grid;
    align-content: safe center;
  `}

  ${e=>e.$factoryFlipped&&K`
    height: ${e.$rail?`100%`:`calc(100dvh - var(--app-main-nav-height, calc(4.25rem + env(safe-area-inset-bottom))) - var(--app-utility-height, 0px))`};
    overflow: auto;
    overscroll-behavior: contain;
    transform: rotate(180deg);
  `}

  /* Keep viewport-fixed game dialogs global. Use container queries for page density only. */
  container: game-pane / inline-size;

`,ZC=({rail:e,foldSingle:t,railSide:n=`left`,railInset:r,mirrored:i,primary:a,centerPrimary:o,secondary:s,renderPage:c,factoryFlipped:l,navigation:u,utilityNavigation:d,banner:f,navClearance:p,swipeViews:m,onSwipeView:h,swipeBlocked:g,attention:_={}})=>{let v=gn(),y=PC(m,a,h,{blocked:g,rail:e,dark:a===`darkweb`||v.mode===`dark`}),{ref:b,enabled:x}=y,S=(0,W.useRef)(0),C=e||t,w=(0,W.useRef)(C),T=(0,W.useRef)(0);(0,W.useLayoutEffect)(()=>{let e=b.current,t=C?e:window,n=!1,r=null;if(w.current!==C){let t=S.current,i=T.current,a=()=>{C?e.scrollTop=t:window.scrollTo(0,t)};n=!0,a(),r=requestAnimationFrame(()=>{T.current===i&&a(),S.current=C?e.scrollTop:window.scrollY,n=!1}),w.current=C}let i=()=>{n||(S.current=C?e.scrollTop:window.scrollY)};return t.addEventListener(`scroll`,i,{passive:!0}),()=>{t.removeEventListener(`scroll`,i),r!==null&&cancelAnimationFrame(r)}},[C]);let E=(0,W.useRef)(a);(0,W.useLayoutEffect)(()=>{let e=E.current!==a,t=xS.some(e=>e.id===a||e.id===E.current);E.current=a,e&&t&&(C&&b.current?b.current.scrollTop=0:window.scrollY&&window.scrollTo(0,0),S.current=0,T.current+=1)},[a,C]);let D=!!s,O=D?{"--pane-right":`calc(100vw - var(--fold-left))`}:void 0,k=D?{"--pane-left":`var(--fold-right)`}:void 0,A=(e,t=!1)=>{let n=m?.findIndex(t=>t.id===e)??-1,r=_[e],i=x&&!D&&n>=0?{currentAttention:r,previousAttention:h7(_,m.slice(0,n).map(e=>e.id)),nextAttention:h7(_,m.slice(n+1).map(e=>e.id)),previous:MC(m,e,-1),next:MC(m,e,1),onNavigate:t?void 0:y.navigateAdjacent,focusSource:!t&&y.keyboardLanding?.id===e?y.keyboardLanding.source:null,clearFocus:y.clearKeyboardLanding}:r?.level?{currentAttention:r}:null;return(0,Y.jsx)(W7.Provider,{value:i,children:c(e,!0,t)})};return(0,Y.jsxs)(qC,{$utility:!!d,$rail:e,$foldSingle:t,$railSide:n,$railInset:r,$mirrored:i,$centerPrimary:o,$swipe:y.eligible,style:!e&&p?{"--app-main-nav-height":p}:void 0,children:[d,f,(0,Y.jsxs)(YC,{$rail:e,$foldSingle:t,$centerPrimary:o,$swipe:y.eligible,$fold:D,children:[(0,Y.jsxs)(XC,{"data-factory-inverted":l&&a===`game`?``:void 0,$factoryFlipped:l&&a===`game`,ref:b,$foldSingle:t,"data-swipe-views":x?!0:void 0,$darkWeb:a===`darkweb`,$rail:e,$swipe:y.eligible,$center:o,"aria-label":e?`Primary: ${FC[a]}`:void 0,"data-pane":e?`primary`:void 0,"data-view-scrollport":C?``:void 0,style:O,children:[(0,Y.jsx)(sC,{swipe:y,renderPreview:e=>A(e,!0),children:A(a)}),(0,Y.jsx)(uC,{swipe:y,inset:`var(--tens-page-indicator-bottom)`})]}),D&&(0,Y.jsx)(XC,{"data-factory-inverted":l&&s===`game`?``:void 0,$factoryFlipped:l&&s===`game`,$rail:!0,$darkWeb:s===`darkweb`,$ordinaryCompanion:a===`darkweb`&&s!==`darkweb`,"aria-label":`Side: ${FC[s]}`,"data-pane":`side`,"data-view-scrollport":!0,style:k,children:c(s,!1)})]}),e&&i&&(0,Y.jsx)(JC,{"aria-hidden":`true`,$right:n===`left`,theme:a===`darkweb`?d9(v):v}),u]})};function QC({strictDisplay:e,displayUpsideDown:t,deviceUpsideDown:n}){return t||!e&&n}function $C({screen:e,orientation:t}=window){let n=e?.orientation?.type;return n?n===`portrait-secondary`:Math.abs(t)===180}function ew({beta:e,gamma:t}){return!Number.isFinite(e)||!Number.isFinite(t)?null:Math.sin(e*Math.PI/180)<=-Math.sqrt(3)/2}function tw({userAgent:e=``,platform:t=``,maxTouchPoints:n=0}){return/iPad/i.test(e)||t===`MacIntel`&&n>1}var nw=u0.getPlatform()===`ios`?d0(`FactoryOrientation`):null;function rw({visible:e,epoch:t,earned:n,onEarn:r}){let[i,a]=(0,W.useState)(!1),[o,s]=(0,W.useState)(null),c=(0,W.useRef)(null),l=(0,W.useRef)(!1),u=(0,W.useRef)({earned:n,onEarn:r});return(0,W.useLayoutEffect)(()=>{u.current={earned:n,onEarn:r}},[n,r]),(0,W.useLayoutEffect)(()=>{if(a(!1),s(null),!e)return;let t=!1,n=!1,r=null,i=null,o=!1,d=!1,f=!1,p=!1,m=l.current||tw(navigator),h,g,_=!1,v,y=navigator.maxTouchPoints>0&&/Android|iPhone|iPod|Mobile/i.test(navigator.userAgent),b=()=>document.visibilityState!==`hidden`,x=()=>{r=null,i=null},S=e=>{x(),o=e,a(e),C()},C=()=>{if(n||u.current.earned||!b())return x();let e=performance.now(),t=!nw&&$C();t&&(l.current=m=!0);let a=h&&e-g<=750,s=QC(nw?{strictDisplay:h?.strictDisplay??!0,displayUpsideDown:a&&h.displayUpsideDown,deviceUpsideDown:a&&h.deviceUpsideDown}:{strictDisplay:m,displayUpsideDown:t,deviceUpsideDown:_})?`real`:o?`simulated`:null;if(!s)return x();i!==s&&(i=s,r=e),e-r>=1e4&&(n=!0,u.current.onEarn())},w=()=>{s(nw?h&&!h.strictDisplay&&!h.motionAvailable?`flip`:null:m?null:!y||f?`flip`:d?null:`check`)},T=()=>{let e=m;C(),!e&&m&&(o&&S(!1),w())},E=e=>{if(!b())return;let t=ew(e);t!==null&&(d||(d=!0,f=!1,p=!1,clearTimeout(v),y&&o&&S(!1),w()),_=t,C())};c.current=async()=>{if(!(t||!b()||(nw?!h||h.strictDisplay||h.motionAvailable:m))){if(nw||!y||f)return S(!o);if(!(d||p)){p=!0;try{let e=window.DeviceOrientationEvent,n=typeof e==`function`&&(typeof e.requestPermission!=`function`||await e.requestPermission()===`granted`);if(t||!b()){p=!1;return}if(n&&!d){v=setTimeout(()=>{p=!1,!d&&b()&&(f=!0,S(!0)),w()},1200);return}n||(f=!0,S(!0))}catch{!t&&b()&&(f=!0,S(!0))}p=!1,t||w()}}};let D=e=>{e.key===`Escape`&&o&&!e.defaultPrevented&&(e.preventDefault(),S(!1))},O=()=>{x(),g=void 0,_=!1,!b()&&o&&S(!1)},k=()=>{x(),g=void 0,_=!1,o&&S(!1)};document.addEventListener(`visibilitychange`,O),window.addEventListener(`pagehide`,k),window.addEventListener(`keydown`,D),window.addEventListener(`deviceorientation`,E),window.addEventListener(`orientationchange`,T);let A=window.screen?.orientation;A?.addEventListener?.(`change`,T);let j=!1,M=async()=>{if(!b())return x();if(!nw)return T();if(!(h&&(n||u.current.earned))){if(j)return C();j=!0;try{let e=await nw.read();if(t||!b())return;let n=performance.now();(g===void 0||n-g>750)&&x();let r=!h||e.strictDisplay!==h.strictDisplay||e.motionAvailable!==h.motionAvailable;h=e,g=n,r&&(o&&(e.strictDisplay||e.motionAvailable)&&S(!1),w()),C()}catch{x()}finally{j=!1}}};w(),M();let ee=setInterval(M,200);return()=>{t=!0,c.current=null,clearInterval(ee),clearTimeout(v),document.removeEventListener(`visibilitychange`,O),window.removeEventListener(`pagehide`,k),window.removeEventListener(`keydown`,D),window.removeEventListener(`deviceorientation`,E),window.removeEventListener(`orientationchange`,T),A?.removeEventListener?.(`change`,T),nw&&nw.stop().catch(()=>{})}},[e,t]),{flipped:e&&i,control:e?o:null,toggle:()=>c.current?.()}}var iw=`tens_daily_thought`,aw=[`I tried to tell a joke about compression. Long story short.`,`The cloud leaked. Now it’s called rain.`,`Binary jokes have two outcomes: you get them, or you don’t.`,`I asked the server for a joke. It said it was all out of requests.`,`I told the disk a secret. It promised to keep it under wraps and over writes.`,`A bit walked into a bar. It ordered a byte to eat.`,`I told my computer it needed a break. It opened another tab.`,`I bought a used keyboard. The previous owner left no space.`,`The calculator broke up with its partner. Things just didn’t add up.`,`I would make a DNS joke, but it might take a while to resolve.`,`The programmer went camping to get away from all the bugs.`,`My clock has been putting in extra hours. It’s about time.`,`The router tried stand-up. It lost the room when the connection dropped.`,`My backup has my back. It’s the only file I trust behind me.`,`My monitor and I see things differently. It has a better resolution.`,`The easiest way to talk to a computer is bit by bit.`],ow=e=>Date.UTC(e.getFullYear(),e.getMonth(),e.getDate())/864e5,sw=e=>{try{return JSON.parse(e.getItem(iw))}catch{return null}},cw=(e,t=null)=>{try{let n=sw(t??window.localStorage);return n?.day===e&&typeof n.thought==`string`?n.thought:null}catch{return null}},lw=(e,t=null)=>{try{t??=window.localStorage;let n=sw(t);if(Number.isInteger(n?.day)&&n.day>=e)return null;let r=((Number.isInteger(n?.index)&&n.index>=0?n.index:-1)+1)%aw.length,i=aw[r];return t.setItem(iw,JSON.stringify({day:e,index:r,thought:i})),i}catch{return null}},uw=({claim:e,skip:t,signal:n,native:r=!1,getLocks:i=()=>navigator.locks})=>{let a=()=>{n.aborted||(r?e():t())};if(!n.aborted){try{let t=i();if(typeof t?.request==`function`)return t.request(iw,{signal:n},()=>{n.aborted||e()}).catch(a)}catch{}a()}},dw=750,fw=1e4,pw=q.aside`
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
`,mw=q.div`
  flex: 1;
  min-inline-size: 0;
  padding-block: 0.15rem;
`,hw=q.p`
  color: ${e=>e.theme.color.accent};
  font-size: 0.75rem;
  font-weight: 650;
  letter-spacing: 0.04em;
  margin: 0 0 ${e=>e.theme.space.xs};
  text-transform: uppercase;
`,gw=q.p`
  font-size: 0.925rem;
  line-height: 1.35;
  margin: 0;
`,_w=q.button`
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
`,vw=()=>document.visibilityState===`visible`?ow(new Date):null,yw=({eligible:e,bottomClearance:t,rail:n,rightInset:r,reserveMeter:i})=>{let[a,o]=(0,W.useState)(vw),[s,c]=(0,W.useState)(null),[l,u]=(0,W.useState)(null),[d,f]=(0,W.useState)(!1),p=e&&a!==null&&l!==a&&s===null,m=ma(p||!!s);(0,W.useEffect)(()=>{let e=()=>{o(vw()),document.visibilityState!==`visible`&&(c(null),f(!1))};return document.addEventListener(`visibilitychange`,e),window.addEventListener(`pageshow`,e),()=>{document.removeEventListener(`visibilitychange`,e),window.removeEventListener(`pageshow`,e)}},[]);let h=(0,W.useEffectEvent)(t=>{e&&vw()===t&&!pa()&&(u(t),c(lw(t)))});(0,W.useEffect)(()=>{if(!p||m)return;let e=new AbortController,t=window.setTimeout(()=>{vw()!==a||pa()||uw({claim:()=>h(a),skip:()=>u(a),signal:e.signal,native:!1})},dw);return()=>{window.clearTimeout(t),e.abort()}},[p,m,a]),(0,W.useEffect)(()=>{if(!s)return;if(!e||m){c(null),f(!1);return}if(d)return;let t=window.setTimeout(()=>c(null),fw);return()=>window.clearTimeout(t)},[s,e,m,d]);let g=!!(s&&e&&!m);return(0,Y.jsxs)(Y.Fragment,{children:[(0,Y.jsx)(la,{"aria-live":`polite`,"aria-atomic":`true`,children:g?`Thought for the day: ${s}`:``}),g&&(0,Y.jsxs)(pw,{$bottomClearance:t,$rail:n,$rightInset:r,$reserveMeter:i,"aria-label":`Thought for the day`,"data-daily-thought":!0,children:[(0,Y.jsxs)(mw,{children:[(0,Y.jsx)(hw,{children:`Thought for the day`}),(0,Y.jsx)(gw,{children:s})]}),(0,Y.jsx)(_w,{"aria-label":`Dismiss thought for the day`,onFocus:()=>f(!0),onBlur:()=>f(!1),onClick:()=>{f(!1),c(null)},type:`button`,children:`×`})]})]})},bw=`tens_thought_first_session_started`;function xw(e){let[t]=(0,W.useState)(e),[n,r]=(0,W.useState)(!1),i=(0,W.useRef)(!1);return(0,W.useEffect)(()=>{let e=()=>{let e=document.visibilityState===`visible`;if(e!==i.current&&(i.current=e,e))try{let e=window.localStorage,n=e.getItem(bw)===`1`;n||e.setItem(bw,`1`),(t||n)&&r(!0)}catch{}},n=()=>{i.current=!1};return e(),document.addEventListener(`visibilitychange`,e),window.addEventListener(`pagehide`,n),window.addEventListener(`pageshow`,e),()=>{document.removeEventListener(`visibilitychange`,e),window.removeEventListener(`pagehide`,n),window.removeEventListener(`pageshow`,e)}},[t]),n}var Sw=!1,Cw=0,ww=0,Tw=Date.now(),Ew=e=>{ww+=Math.max(0,e-Tw),Tw=e},Dw=(e=Date.now())=>(Ew(e),{playing:Sw,revision:Cw,activeMs:ww}),Ow=1e4,kw=400,Aw=100,jw=q.div`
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
  transition: opacity ${kw}ms ease;
  z-index: 900;

  @media (prefers-reduced-motion: reduce) {
    transition: none;
  }
`,Mw=q(H9).attrs({$raised:!0})`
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
`,Nw=q.h2`
  color: ${e=>e.theme.color.text};
  font-family: ${e=>e.theme.font.display};
  font-size: ${e=>e.theme.type.scale.lg.size};
  line-height: ${e=>e.theme.type.scale.lg.lineHeight};
  margin: 0;
`,Pw=q.dl`
  display: grid;
  gap: ${e=>e.theme.space.sm};
  grid-template-columns: repeat(2, minmax(0, 1fr));
  margin: 0;
`,Fw=q.div`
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
`,Iw=q.div`
  display: flex;
  flex-direction: column;
  gap: 0.3rem;
`,Lw=q.div`
  background: ${e=>e.theme.color.surfaceSunken};
  border-radius: 999px;
  height: 0.5rem;
  overflow: hidden;
`,Rw=q.div`
  background: ${e=>e.$full?e.theme.color.good:e.theme.color.accent};
  border-radius: inherit;
  height: 100%;
  width: ${e=>e.$percent}%;
`,zw=q.p`
  color: ${e=>e.theme.color.text};
  font-size: ${e=>e.theme.type.scale.md.size};
  line-height: ${e=>e.theme.type.scale.md.lineHeight};
  margin: 0;
`,Bw=q.p`
  color: ${e=>e.theme.color.textMuted};
  font-size: ${e=>e.theme.type.scale.sm.size};
  line-height: ${e=>e.theme.type.scale.sm.lineHeight};
  margin: 0;
`,Vw=q.div`
  display: flex;
  flex-direction: column;
  gap: ${e=>e.theme.space.sm};
`,Hw=q(ia)`
  flex-direction: column;
  font-size: 1.05em;
  gap: 0.1rem;
  padding: 0.7em 0.9em;
  width: 100%;
`,Uw=q.span`
  font-size: 0.8em;
  font-weight: 500;
`,Ww=q(ia)`
  width: 100%;
`,Gw={busy:`A video is already loading. Try again in a moment.`,load_failed:`No video is available right now. Try again later.`,failed_to_show:`The video couldn’t play. Try again later.`,ads_unavailable:`No video is available right now. Try again later.`},Kw=new Set(Object.keys(Gw)),qw=Math.round(ci*100),Jw=e=>!!(e?.adFree||e?.removeAds),Yw=({offlineProgress:e,dismissOfflineProgress:t,claimOfflineAdReward:n,capRaisable:r=!1,requiredChoice:i=!1,onRewardPending:a,monetization:o=U4()})=>{let s=gn(),[c,l]=(0,W.useState)(null),[u,d]=(0,W.useState)(!1),[f,p]=(0,W.useState)(`unavailable`),[m,h]=(0,W.useState)(!1),[g,_]=(0,W.useState)(null),[v,y]=(0,W.useState)(!1),[b,x]=(0,W.useState)(100),[S,C]=(0,W.useState)(!1),[w,T]=(0,W.useState)(null),E=c!==null,D=(0,W.useRef)(null),O=(0,W.useRef)(null);(0,W.useLayoutEffect)(()=>{},[c]),G9({active:!!e&&!0,modalRef:D,initialFocusRef:O,onEscape:()=>{!i&&!E&&t()}});let k=e?_u(e.elapsedRealSeconds,e.capSeconds):0,A=!!n&&!!e&&!e.rewardClaimed&&k>0,j=A&&(o.adsAvailable&&!S||u);if((0,W.useEffect)(()=>{if(!e||!o.adsAvailable||!o.adsBlockedByConsent)return;let t=!0;return o.adsBlockedByConsent().then(e=>{t&&C(e)}).catch(()=>{}),()=>{t=!1}},[e,o]),(0,W.useEffect)(()=>{if(!A)return;let e=!0,t=0,n=n=>{let r=++t;n&&d(Jw(n)),Jw(n)?p(`owned`):(o.getEntitlements?.().then(n=>{e&&r===t&&d(Jw(n))}).catch(()=>{}),o.adsAvailable&&o.getRemoveAdsOffer&&o.getRemoveAdsOffer().then(n=>{e&&r===t&&p(n)}).catch(()=>{}))},r=o.subscribeEntitlements?.(t=>{e&&n(t)});return n(),()=>{e=!1,r?.()}},[A,o]),(0,W.useEffect)(()=>{if(!e)return;let t=Date.now();_({start:t,end:t+Ow}),y(!1),x(100),h(!1),T(null)},[e]),(0,W.useEffect)(()=>{if(E||!e)return;let t=Date.now();_(e=>e&&{start:t,end:t+Ow})},[E,e]),(0,W.useEffect)(()=>{if(i||!e||!g||v||E)return;let{start:t,end:n}=g,r=n-t,a=()=>{let e=n-Date.now();e<=0?(x(0),y(!0)):x(Math.round(e/r*100))};a();let o=setInterval(a,Aw);return()=>clearInterval(o)},[e,g,v,E,i]),(0,W.useEffect)(()=>{if(i||!v||E)return;let e=setTimeout(t,kw);return()=>clearTimeout(e)},[v,E,t,i]),!e)return null;let{elapsedRealSeconds:M,effectiveSeconds:ee,capSeconds:N,rewardClaimed:P}=e,te=Number.isFinite(N)&&M>N,F=te?N:M,I=P||F<=0?100:Math.min(100,Math.round(ee/F*100)),L=async()=>{let t=e;y(!1),T(null),l(`video`),a?.(!0);try{let e=await o.showRewarded(`offline_full_speed`);e.rewarded?await n(t):e.reason===`consent_unavailable`?!o.adsBlockedByConsent||await o.adsBlockedByConsent().catch(()=>!1)?C(!0):T(Gw.load_failed):Kw.has(e.reason)&&T(Gw[e.reason]??Gw.load_failed)}catch{T(Gw.load_failed)}finally{a?.(!1),l(null)}},R=async()=>{y(!1),h(!1),l(`purchase`);try{let e=await o.purchase(`removeAds`);e.ok&&e.entitlements?.removeAds?(d(!0),p(`owned`)):e.cancelled||h(!0)}catch{h(!0)}finally{l(null)}},ne=e=>{!i&&e.target===e.currentTarget&&!E&&t()},re=i?null:(0,Y.jsx)(la,{role:`progressbar`,"aria-label":`Time until this notice auto-dismisses`,"aria-valuenow":b,"aria-valuemin":0,"aria-valuemax":100});return(0,Y.jsx)(jw,{"data-modal-viewport":!0,"data-nav-overlay":!0,$fading:v,onClick:ne,children:(0,Y.jsxs)(Mw,{ref:D,role:`dialog`,"aria-modal":`true`,"aria-label":`offline progress notice`,tabIndex:-1,children:[(0,Y.jsx)(Nw,{ref:O,tabIndex:-1,children:`💤 Resumed from sleep`}),(0,Y.jsxs)(Pw,{children:[(0,Y.jsxs)(Fw,{children:[(0,Y.jsx)(`dt`,{children:`Away`}),(0,Y.jsx)(`dd`,{children:yu(M)})]}),(0,Y.jsxs)(Fw,{children:[(0,Y.jsx)(`dt`,{children:i?`Available progress`:`Progress made`}),(0,Y.jsx)(`dd`,{children:yu(ee)})]})]}),(0,Y.jsxs)(Iw,{children:[(0,Y.jsx)(Lw,{"aria-label":`Offline progress speed`,"aria-valuemax":100,"aria-valuemin":0,"aria-valuenow":I,role:`meter`,children:(0,Y.jsx)(Rw,{$full:I>=100,$percent:I})}),(0,Y.jsx)(zw,{children:i?`Ready to catch up at ${I}% speed.`:P?`Caught up at 100% speed with the bonus.`:`Caught up at ${I}% speed.`})]}),te&&(0,Y.jsxs)(Bw,{children:[`Sleep mode covers up to `,yu(N),` away.`,r?` Raise the cap in Upgrades → Prestige.`:``]}),(0,Y.jsxs)(Vw,{children:[j&&(0,Y.jsxs)(Hw,{"aria-label":u?`Claim 100% speed for your time away, without a video`:`Watch a video for 100% speed on your time away`,disabled:E,onClick:L,title:u?`Claim the bonus without a video. If you leave it, you keep ${qw}%.`:`Watch a short video for 100% speed. If you leave it, you keep ${qw}%.`,type:`button`,variant:`primary`,$progress:b,$progressColor:s.color.borderStrong,children:[c===`video`?u?`Claiming…`:`Loading video…`:u?`⚡ Claim 100% speed`:`▶ Watch a video for 100% speed`,!E&&(0,Y.jsxs)(Uw,{children:[`+`,yu(k),` more progress · or keep `,qw,`%`,!1]}),re]}),(i||!j)&&(0,Y.jsxs)(Ww,{"aria-label":i?`Continue at ${I}% speed`:`Continue: dismiss offline progress notice`,disabled:E,variant:i&&!j?`primary`:`neutral`,onClick:t,title:i?`Commit the selected offline progress`:`Close this notice`,type:`button`,$progress:b,$progressColor:s.color.textFaint,children:[i?`Continue at ${I}%`:`Continue`,re]}),!i&&j&&f===`available`&&(0,Y.jsx)(ia,{disabled:E,onClick:R,type:`button`,variant:`ghost`,children:c===`purchase`?`Opening Store…`:`Remove ads`})]}),w&&(0,Y.jsx)(Bw,{role:`status`,children:w}),m&&(0,Y.jsx)(Bw,{role:`alert`,children:`Couldn’t complete the purchase. Please try again.`})]})})},Xw=q.div`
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
`,Zw=q(H9)`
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
`,Qw=q.h2`
  color: ${e=>e.theme.color.text};
  font-family: ${e=>e.theme.font.display};
  font-size: ${e=>e.theme.type.scale.lg.size};
  margin: 0;
`,$w=q.p`
  color: ${e=>e.theme.color.textMuted};
  margin: 0;
  text-align: left;
`,eT=({onDismiss:e})=>{let t=(0,W.useRef)(null),n=(0,W.useRef)(null),r=(0,W.useId)(),i=(0,W.useId)();return G9({active:!0,modalRef:t,initialFocusRef:n}),(0,Y.jsx)(Xw,{ref:t,"data-modal-viewport":!0,role:`dialog`,"aria-modal":`true`,"aria-labelledby":r,"aria-describedby":i,tabIndex:-1,children:(0,Y.jsxs)(Zw,{$raised:!0,children:[(0,Y.jsx)(Qw,{id:r,ref:n,tabIndex:-1,children:`Progress not compatible`}),(0,Y.jsx)($w,{id:i,children:`This progress is from an older version of TENS and can no longer be loaded. It has been cleared so you can start fresh from the Byte Foundry.`}),(0,Y.jsx)(ia,{type:`button`,variant:`prestige`,"aria-label":`Start fresh`,onClick:e,children:`Start fresh`})]})})},tT=`tens_whats_new_seen`,nT=/^\d+\.\d+\.\d+$/,rT=(e=null)=>{try{let t=(e??window.localStorage).getItem(tT);return nT.test(t??``)?t:null}catch{return null}},iT=(e,t=null)=>{try{(t??window.localStorage).setItem(tT,e)}catch{}},aT=(e,t)=>e!=null&&C2(e,t)>=0,oT=(e,{seen:t,current:n,hasPlayed:r})=>aT(t,n)||t==null&&!r?[]:e.filter(e=>C2(e.version,n)<=0&&(t==null?e.version===n:C2(e.version,t)>0)),sT=(e,{itemLimit:t=6,versionLimit:n=3}={})=>{let r=t,i=0,a=[];e.forEach((e,t)=>{let o=[];for(let a of e.sections){if(i+=a.items.length,t>=n||r<=0)continue;let e=a.items.slice(0,r);r-=e.length,e.length&&o.push({...a,items:e})}o.length&&a.push({...e,sections:o})});let o=a.reduce((e,t)=>e+t.sections.reduce((e,t)=>e+t.items.length,0),0);return{entries:a,more:i-o}},cT=()=>B2(()=>import(`./_virtual_tens-changelog-RayvYp1x.js`).then(e=>e.default),[]),lT=12,uT=q.div`
  align-items: center;
  background: rgba(0, 0, 0, 0.72);
  inset: 0;
  display: flex;
  justify-content: center;
  padding: calc(1.5rem + env(safe-area-inset-top)) calc(1rem + env(safe-area-inset-right))
    calc(1.5rem + env(safe-area-inset-bottom)) calc(1rem + env(safe-area-inset-left));
  position: fixed;
  z-index: 950;
`,dT=q(H9)`
  gap: ${e=>e.theme.space.lg};
  max-block-size: 100%;
  max-inline-size: 28rem;
  min-block-size: 0;
  overflow-wrap: anywhere;
  overflow-y: auto;
  overscroll-behavior: contain;
  width: 100%;
`,fT=q.header`
  display: grid;
  flex: none;
  gap: ${e=>e.theme.space.xs};
  text-align: center;
`,pT=q.p`
  color: ${e=>e.theme.color.accent};
  font-size: ${e=>e.theme.type.scale.xs.size};
  font-weight: 650;
  letter-spacing: 0.06em;
  margin: 0;
  text-transform: uppercase;
`,mT=q.h2`
  color: ${e=>e.theme.color.text};
  font-family: ${e=>e.theme.font.display};
  font-size: ${e=>e.theme.type.scale.lg.size};
  margin: 0;
`,hT=q.div`
  display: grid;
  gap: ${e=>e.theme.space.lg};
  min-block-size: min(4.5rem, 25dvh);
  overflow-y: auto;
  overscroll-behavior: contain;

  &:focus-visible { outline: 2px solid ${e=>e.theme.color.accent}; outline-offset: -2px; }
`,gT=q.section`
  display: grid;
  gap: ${e=>e.theme.space.sm};

  & + & {
    border-top: 1px solid ${e=>e.theme.color.border};
    padding-top: ${e=>e.theme.space.lg};
  }
`,_T=q.h3`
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
`,vT=q.div`
  display: grid;
  gap: ${e=>e.theme.space.xs};
`,yT=q.h4`
  color: ${e=>e.theme.color[e.$tone]??e.theme.color.textMuted};
  font-size: ${e=>e.theme.type.scale.xs.size};
  font-weight: 650;
  letter-spacing: 0.05em;
  margin: 0;
  text-transform: uppercase;
`,bT=q.ul`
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
`,xT=q.p`
  color: ${e=>e.theme.color.textMuted};
  font-size: ${e=>e.theme.type.scale.sm.size};
  margin: 0;
  text-align: center;
`,ST=q.div`
  display: flex;
  flex: none;
  flex-wrap: wrap;
  gap: ${e=>e.theme.space.sm};

  > button {
    flex: 1 1 8rem;
    min-width: 0;
  }
`,CT={Added:`accent`,Changed:`info`,Fixed:`good`,Removed:`warn`},wT=e=>{if(!e)return null;let t=new Date(`${e}T00:00:00Z`);return Number.isNaN(t.getTime())?null:t.toLocaleDateString(void 0,{day:`numeric`,month:`short`,year:`numeric`,timeZone:`UTC`})},TT=({entry:e,showHeading:t=!0})=>(0,Y.jsxs)(gT,{"aria-label":`Version ${e.version}`,children:[t&&(0,Y.jsxs)(_T,{children:[(0,Y.jsxs)(`span`,{children:[`Version `,e.version]}),e.date&&(0,Y.jsx)(`small`,{children:wT(e.date)})]}),e.sections.map(e=>(0,Y.jsxs)(vT,{children:[(0,Y.jsx)(yT,{$tone:CT[e.kind],children:e.label}),(0,Y.jsx)(bT,{children:e.items.map(e=>(0,Y.jsxs)(`li`,{children:[e.text,e.details?.length>0&&(0,Y.jsx)(bT,{as:`ul`,children:e.details.map(e=>(0,Y.jsx)(`li`,{children:e},e))})]},e.text))})]},e.kind))]}),ET=({loader:e})=>{let[t,n]=(0,W.useState)(null),[r,i]=(0,W.useState)(!1),[a,o]=(0,W.useState)(lT);return(0,W.useEffect)(()=>{let t=!0;return e().then(e=>{t&&n(e)},()=>{t&&i(!0)}),()=>{t=!1}},[e]),r?(0,Y.jsx)(xT,{role:`status`,children:`Couldn’t load the changelog. Try again later.`}):t?(0,Y.jsxs)(Y.Fragment,{children:[t.slice(0,a).map(e=>(0,Y.jsx)(TT,{entry:e},e.version)),a<t.length&&(0,Y.jsx)(ia,{type:`button`,variant:`neutral`,onClick:()=>o(e=>e+lT),children:`Show older updates`})]}):(0,Y.jsx)(xT,{role:`status`,children:`Loading…`})},DT=({version:e,entries:t=[],more:n=0,initialView:r=`recent`,onClose:i,loader:a=cT})=>{let[o,s]=(0,W.useState)(r),c=(0,W.useId)(),l=E0(),u=(0,W.useRef)(null),d=(0,W.useRef)(null),f=(0,W.useRef)(null);G9({active:!0,modalRef:u,initialFocusRef:d,onEscape:i}),(0,W.useEffect)(()=>{d.current?.focus({preventScroll:!0}),f.current?.scrollTo?.(0,0)},[o]);let p=o===`full`,m=t.length===1;return(0,w0.createPortal)((0,Y.jsx)(uT,{ref:u,role:`dialog`,tabIndex:-1,"aria-modal":`true`,"aria-labelledby":c,"data-whats-new":!0,"data-modal-viewport":!0,onClick:e=>{e.target===e.currentTarget&&i?.()},children:(0,Y.jsxs)(dT,{$raised:!0,children:[(0,Y.jsxs)(fT,{children:[(0,Y.jsx)(pT,{children:p?`Changelog`:`What’s new`}),(0,Y.jsx)(mT,{id:c,ref:d,tabIndex:-1,children:p?`Every update to Tens`:`Version ${e}`})]}),(0,Y.jsxs)(hT,{ref:f,role:`region`,"aria-label":`Release notes`,tabIndex:0,children:[p?(0,Y.jsx)(ET,{loader:a}):t.map(t=>(0,Y.jsx)(TT,{entry:t,showHeading:!m||t.version!==e},t.version)),!p&&n>0&&(0,Y.jsxs)(xT,{children:[`And `,n,` more `,n===1?`change`:`changes`,` in the full changelog.`]})]}),(0,Y.jsx)(ST,{children:p?(0,Y.jsxs)(Y.Fragment,{children:[r!==`full`&&(0,Y.jsx)(ia,{type:`button`,variant:`neutral`,onClick:()=>s(`recent`),children:`Back`}),(0,Y.jsx)(ia,{type:`button`,variant:`primary`,onClick:()=>i?.(),children:`Close`})]}):(0,Y.jsxs)(Y.Fragment,{children:[(0,Y.jsx)(ia,{type:`button`,variant:`neutral`,onClick:()=>s(`full`),children:`See full changelog`}),(0,Y.jsx)(ia,{type:`button`,variant:`primary`,onClick:()=>i?.(),children:`Got it`})]})})]})}),l)},OT=1200,kT=({eligible:e,hasPlayed:t,isolated:n=!1,version:r=T4,loader:i=cT})=>{let[a,o]=(0,W.useState)(()=>aT(rT(),r)),[s,c]=(0,W.useState)(null);(0,W.useEffect)(()=>{!n&&!t&&rT()==null&&(iT(r),o(!0))},[n,t,r]);let l=e&&!n&&!a&&!s,u=ma(l);return(0,W.useEffect)(()=>{if(!l||u)return;let e=!0,n=window.setTimeout(()=>{i().then(n=>{if(!e||pa())return;let i=oT(n,{seen:rT(),current:r,hasPlayed:t});i.length===0?(iT(r),o(!0)):c(sT(i))},()=>{e&&o(!0)})},OT);return()=>{e=!1,window.clearTimeout(n)}},[l,u,i,r,t]),s?(0,Y.jsx)(DT,{version:r,entries:s.entries,more:s.more,loader:i,onClose:()=>{iT(r),o(!0),c(null)}}):null},AT=q.section`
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
`,jT=q.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: ${e=>e.theme.space.sm};
  font-variant-numeric: tabular-nums;
`,MT=[`ArrowLeft`,`ArrowRight`,`ArrowDown`,`ArrowUp`,`Home`,`End`,`PageDown`,`PageUp`],NT=e=>`${e}× / ${Number((1/e).toFixed(3))}×`;function PT({state:e,speed:t,maximum:n,id:r,hidden:i,label:a=`Foundry speed`,followsDataStream:o,onSave:s,onFollowDataStream:c}){let[l,u]=(0,W.useState)(null),[d,f]=(0,W.useState)(Date.now),p=Ad(e,d),m=`${r}-slider`,h=`${r}-cooldown`,g=`${r}-speed-hint`,_=l??Math.round(t),v=l!=null&&l!==t,y=p>0,b=e=>{l==null&&_!==t&&u(e.currentTarget.valueAsNumber)};return(0,W.useEffect)(()=>{if(!y)return;let e=window.setInterval(()=>f(Date.now()),1e3);return()=>window.clearInterval(e)},[y]),(0,Y.jsxs)(AT,{id:r,hidden:i,"aria-label":a,children:[(0,Y.jsxs)(jT,{children:[(0,Y.jsx)(`label`,{htmlFor:m,children:a}),(0,Y.jsxs)(`span`,{children:[o?`Data Stream ·`:`Active`,` `,NT(t)]})]}),(0,Y.jsx)(`input`,{id:m,type:`range`,min:1,max:n,step:1,value:_,"aria-valuetext":NT(_),"aria-describedby":y?`${g} ${h}`:g,disabled:y,onClick:b,onKeyUp:e=>{MT.includes(e.key)&&b(e)},onChange:e=>u(Number(e.target.value))}),(0,Y.jsx)(`span`,{id:g,children:(l??t)===1?`Fills steadily and reaches full sooner.`:`Fills faster when empty, slower near full.`}),v&&(0,Y.jsxs)(jT,{children:[(0,Y.jsxs)(`span`,{children:[`Pending `,NT(l)]}),(0,Y.jsx)(ia,{variant:`primary`,disabled:y,onClick:()=>s(l),children:`Apply`})]}),!v&&!y&&c&&(0,Y.jsx)(jT,{children:(0,Y.jsx)(ia,{onClick:c,children:`Use Data Stream speed`})}),y&&(0,Y.jsxs)(`span`,{id:h,children:[`Cooldown `,yu(Math.ceil(p))]})]})}var FT={burst:`Turbo`,standard:`Balanced`,sustain:`Eco`},IT=e=>$g(e)>0,LT=e=>IT(e),RT=(e,t)=>t<$g(e),zT=(e,t)=>t<=$g(e),BT=(e,t=0)=>{let n=Jg(e).filter(e=>e.queue[0]>t);if(n.length===0)return null;let r=n.map(e=>{let t=e.queue.length-1,n=e.remainingSeconds+t*Yr[e.type].durationSeconds;return`${FT[e.type]??e.type} ×${Yr[e.type].multiplier} (${yu(n)} left${t>0?`, ${t} queued`:``})`});return`Boosted ×${Qg(e,t+1)} production by Compute Boosts — ${r.join(` + `)}`},VT=K`
  --boost-glow: ${e=>e.theme.color.warn};
  box-shadow: 0 0 0 1px var(--boost-glow), 0 0 10px 1px var(--boost-glow);
  animation: ${jn`
  0%, 100% { box-shadow: 0 0 0 1px var(--boost-glow), 0 0 6px 0 var(--boost-glow); }
  50% { box-shadow: 0 0 0 1px var(--boost-glow), 0 0 14px 2px var(--boost-glow); }
`} 2s ease-in-out infinite;

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }
`,HT=q.div`
  display: flex;
  flex-direction: column;
  align-items: stretch;
  gap: 6px;
  width: 100%;
`,UT=q.div`
  align-items: center;
  column-gap: ${e=>e.theme.space.sm};
  display: grid;
  grid-template-columns: 3.4rem minmax(0, 1fr);
  width: 100%;
`,WT=q.span`
  color: ${e=>e.theme.color.textMuted};
  font-size: 0.72rem;
  font-variant-numeric: tabular-nums;
  font-weight: 600;
  overflow: hidden;
  text-align: right;
  text-overflow: ellipsis;
  white-space: nowrap;
`,GT=q.p`
  margin: 0;
  width: 100%;
  text-align: center;
  font-size: ${e=>e.theme.type.scale.xs.size};
  color: ${e=>e.theme.color.accent};
`,KT=q.div`
  display: flex;
  flex-wrap: nowrap;
  gap: 4px;
  justify-content: space-between;
  width: 100%;
`,qT=jn`
  0%, 100% { filter: brightness(1); }
  50% { filter: brightness(1.25); }
`,JT=e=>e.$activeKind===`rebuild`?e.theme.color.warn:e.theme.color.violet,YT=jn`
  0%, 100% { box-shadow: 0 0 0 1px var(--disk-glow), 0 0 6px 1px var(--disk-glow); }
  50% { box-shadow: 0 0 0 1px var(--disk-glow), 0 0 14px 4px var(--disk-glow); }
`,XT=q.div.attrs(e=>({style:e.$activeKind?{background:`conic-gradient(from 0deg, color-mix(in srgb, ${JT(e)} 70%, transparent) ${Math.round((e.$progress??0)*360)}deg, ${e.theme.color.surfaceSunken} 0deg)`}:void 0}))`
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
  border: 1.5px solid ${e=>e.$activeKind?JT(e):e.$full?e.theme.color.accent:e.$empty?e.theme.color.textMuted:e.theme.color.surfaceSunken};
  background: ${e=>e.$full?e.$pullEligible?e.theme.color.good:`color-mix(in srgb, ${e.theme.color.accent} 40%, transparent)`:e.$empty?e.theme.color.surfaceSunken:`transparent`};
  ${e=>e.$activeKind?`--disk-glow: ${JT(e)}; box-shadow: 0 0 0 1px var(--disk-glow), 0 0 10px 2px var(--disk-glow);`:``}
  ${e=>e.$queued?`border-style: dashed; border-color: ${e.theme.color.info};`:``}
  animation: ${e=>e.$activeKind&&!e.$paused?YT:e.$pullEligible?qT:`none`} 1.4s ease-in-out infinite;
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
`,ZT=q.div`
  display: flex;
  flex-wrap: nowrap;
  gap: 3px;
  width: 100%;
`,QT=q.div`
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
`,$T=q.div`
  position: absolute;
  inset: 0;
  background: ${e=>e.$flushing?e.theme.color.info:e.theme.color.accent};
  transform-origin: left center;
  transform: scaleX(${e=>e.$fill});
  opacity: 0.85;
  pointer-events: none;
`,eE=q.div`
  display: flex;
  flex-wrap: nowrap;
  gap: 3px;
  width: 100%;
`,tE=q.div`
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
`,nE=q.div`
  position: absolute;
  inset: 0;
  background: ${e=>e.theme.color.info};
  transform-origin: left center;
  transform: scaleX(${e=>e.$fill});
`,rE=({actions:e,size:t,state:n})=>{let{intro:r}=n,i=r.disks?.[t]??0,a=r.disksBuiltTotal??{},o=Math.max(a[t]??0,i),s=Math.max(0,o-i),c=Sm(n,t),l=c!==null,u=cf(n,t),d=xm(n,t),f=r.diskBuild?.size===t,p=r.diskCache?.[t]??0,m=t/8,h=Sp(t),g=Np(m),_=f?(r.disksBuiltTotal?.[t]??0)+1:null,v=f?Math.ceil(r.diskBuild.remainingSeconds):null,y=vp(n),b=mp(n),x=t===y?xp(n,t):0,S=t===y&&!b&&o<9&&(!!r.diskBuildQueued||x>0),C=t===y&&b&&i<9&&o<9,w=S?`provision`:C?`rebuild`:null,T=S?o:C?i:-1,E=S?Math.min(1,x/yp(n,t)):C&&r.lowerRebuild?.size===t?Math.min(1,r.lowerRebuild.progress??0):0,D=S&&(!r.diskBuildQueued||!Fp(n)||Math.max(0,(Jd(n,md(t))??0)-uf(n,md(t)))<=0),O=Math.round(E*100),k=qp(n,t),A=k?$p(n,t):!1,j=k?Zp(k):0,M=k?Qp(k):0,ee=k&&k.segmentsCollected<10,N=k&&k.segmentsCollected>=10,P=rm(n,t)&&typeof e?.expediteDiskFill==`function`,te=im(n,t),F=Yp(k).length>0,I=fm(n,t),L=!!I,R=L&&hm(n,t),ne=L?Math.max(0,1-mm(I)):1,re=L?t*ne:p,ie=gm(t);return(0,Y.jsxs)(HT,{children:[f?(0,Y.jsx)(GT,{children:`Rebuilding ${h} x ${_} array - Ready in ${v}s`}):ie?(0,Y.jsxs)(UT,{children:[(0,Y.jsx)(WT,{"aria-hidden":`true`,title:`${g} read-cache blocks`,children:g}),(0,Y.jsx)(ZT,{role:`group`,"aria-label":L?`${h} read cache flushing to disk${R?` paused for tier match`:``}`:`${h} read cache`,children:Array.from({length:8},(e,r)=>{let i=Math.min(m,Math.max(0,re-r*m)),a=i>=m,o=!a&&i>0?i/m:0;return(0,Y.jsx)(QT,{role:`img`,"aria-label":L?`${h} cache block ${r+1} flushing to disk`:`${h} cache block ${r+1}`,title:L?R?`Flush paused — matching tier claims this size first`:`Flushing read cache to disk (${Math.ceil(I.remainingSeconds/$d(n,md(t)))}s)`:a?`${g} banked toward ${c??`the matching tier`}`:o>0?`Filling from Staging (${Math.round(o*100)}%)`:`Filling from Staging`,$full:a,$flushing:L&&(a||o>0),children:o>0?(0,Y.jsx)($T,{$fill:o,$flushing:L}):null},r)})})]}):null,k&&!f?(0,Y.jsxs)(UT,{children:[(0,Y.jsxs)(WT,{"aria-hidden":`true`,title:`${h} write cache`,children:[`→ `,h]}),(0,Y.jsx)(eE,{role:`progressbar`,"aria-label":N?`${h} write cache flushing to disk`:`${h} write cache collecting${A?` paused for tier match`:``}`,"aria-valuemin":0,"aria-valuemax":100,"aria-valuenow":Math.round((N?M:j)*100),children:ee?Array.from({length:10},(e,t)=>{let n=k.segmentsCollected,r=Zp(k),i=t<n,a=t===n&&r>0;return(0,Y.jsx)(tE,{$filled:i||a,$active:a||t===n&&!A,title:A?`Collect paused — matching tier claims those smaller disks first`:i?`Collected`:a?F?`Collecting from smaller disks and Staging`:`Filling from Staging`:te?`Filling from smaller disks and Staging`:`Waiting for Staging`},t)}):(0,Y.jsx)(tE,{$filled:!0,$active:!0,$flushBar:!0,style:{flex:`1 1 100%`},children:(0,Y.jsx)(nE,{$fill:M})})})]}):null,(0,Y.jsxs)(UT,{children:[(0,Y.jsx)(WT,{"aria-hidden":`true`,title:`${h} disks`,children:h}),(0,Y.jsx)(KT,{role:`group`,"aria-label":`${h} disks`,children:Array.from({length:9},(n,r)=>{let a=r<i,o=!a&&r<i+s,p=w!==null&&r===T,m=o&&!p&&P,g=o&&!p&&te&&r===i;return(0,Y.jsx)(XT,{...p?{role:`progressbar`,"aria-valuemin":0,"aria-valuemax":100,"aria-valuenow":O}:m?null:{role:`img`},...m?{as:`button`,type:`button`,onClick:()=>e.expediteDiskFill(t)}:null,"aria-label":p?`${w===`provision`?`building`:`rebuilding`} ${h} disk`:a?u?`${h} disk pulling into ${c}`:`full ${h} disk`:o?g?`empty ${h} disk queued for filling`:m?`empty ${h} disk — fill sooner from smaller disks`:`empty ${h} disk`:`not yet built ${h} disk`,title:p?`${w===`provision`?`Building`:`Rebuilding`} this disk — ${O}%${D?` (paused)`:``}`:f?`This array is offline while it rebuilds`:a?u?`Pulling into 1 free ${c} — empties it, ready to fill again from Staging`:d?`${c??`Its matching tier`} has already moved past this size — can't fund that tier again until the next Purge${Kp(t)?`, but can still fill a queued larger disk`:``}`:l?`Waiting its turn — the matching tier already has progress toward this level`:`Pulls automatically once ${h}'s own fixed corresponding tier reaches its matching level`:o?ie?`Built, waiting to fill from read cache`:g?`Queued — filling from smaller disks and Staging at once`:m?`Filling from Staging — click to also fill it from smaller disks`:`Built, filling from Staging`:`Not yet built`,$full:a,$empty:o,$pullEligible:a&&u,$activeKind:p?w:null,$progress:p?E:0,$paused:p&&D,$clickable:m,$queued:g},r)})})]})]})},iE=q.span.attrs({"aria-hidden":!0})`
  display: inline-block;
  width: 1rem;
  margin-right: 0.25rem;
  font-size: 0.75rem;
  line-height: 1;
  text-align: center;
  font-weight: 400;
`,aE=q.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: ${e=>e.theme.space.lg};
  max-width: 480px;
  margin: 0 auto;
  padding: var(--tens-grouped-page-gap, var(--tens-phone-page-top, calc(${e=>e.theme.space.xl} + env(safe-area-inset-top))))
    ${e=>e.theme.space.lg} ${e=>e.theme.space.xl};
  color: ${e=>e.theme.color.text};
`,oE=q.p`
  margin: 0;
  color: ${e=>e.theme.color.textMuted};
  text-align: center;
`,sE=q.div`
  display: flex;
  flex-direction: column;
  gap: 0;
  width: 100%;
`,cE=q.div`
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
`,lE=q.div`
  height: 0.6rem;
`,uE=q.div`
  align-items: center;
  display: flex;
  flex: 0 0 auto;
  margin-left: auto;
  gap: 4px;
  ${e=>e.$inline?`flex-direction: column; align-items:stretch; width:calc((100% - 2 * var(--power-gap, 6px)) / 3);`:``}
`,dE=q.span`
  color: ${e=>e.theme.color.textMuted};
  flex: 0 0 auto;
  font-size: 0.78em;
  font-weight: 400;
  white-space: nowrap;
`,fE=q.div`
  display: flex;
  flex-direction: column;
  gap: 6px;
  width: 100%;
  padding: 0.45rem 0.6rem;
  border-radius: ${e=>e.theme.radius.lg};
  background: ${e=>e.theme.color.surface};
  border: 1px solid ${e=>e.$selected?e.theme.color.warn:e.theme.color.border};
  ${e=>e.$inline?`border:0; padding:0; background:transparent; border-radius:0; gap:2px;`:``}
`,pE=q.section`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: ${e=>e.theme.space.sm};
  width: 100%;
  padding: ${e=>e.theme.space.md};
  border-radius: ${e=>e.theme.radius.md};
  background: ${e=>e.theme.color.surface};
  border: 1px solid ${e=>e.theme.color.border};
`,mE=q.div`
  display: flex;
  align-items: center;
  flex-wrap: ${e=>e.$inline?`nowrap`:`wrap`};
  gap: 4px ${e=>e.theme.space.xs};
  width: 100%;
`,hE=q.button`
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
`,gE=q.span`
  flex: 0 0 auto;
  font-weight: 700;
  font-size: 0.95rem;
  white-space: nowrap;
`,_E=q.span`
  display: flex;
  flex: 1 1 auto;
  flex-direction: column;
  gap: 5px;
`,vE=q.span`
  align-items: baseline;
  display: flex;
  gap: 0.35rem;
  min-width: 0;
`,yE=q(dE)`
  flex-shrink: 1;
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
`,bE=q.span`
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
`,xE=q.span`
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
`,SE=q.span`
  flex: 0 0 auto;
  width: 1.6rem;
  font-size: 1.15rem;
  text-align: center;
`,CE=q.div`
  display: flex;
  flex: 0 0 auto;
  flex-wrap: nowrap;
  justify-content: flex-start;
  gap: 3px;
`,wE=q.span`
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
`,TE=q.span`
  flex: 0 0 auto;
  width: 0.62rem;
  height: 0.62rem;
  border-radius: 50%;
  border: 1.2px solid ${e=>e.$filled?e.theme.color.good:e.theme.color.borderStrong};
  background: ${e=>e.$filled?e.theme.color.good:`transparent`};
`,EE=q(ia)`
  font-size: 0.78em;
  padding: 0.35em 0.6em;
  flex: 0 0 auto;
  ${e=>e.$largeTarget?`min-height:44px; min-width:44px;`:``}
`,DE=q(EE)`
  border-radius: 999px;
  font-size: 0.72rem;
  min-height: 1.45rem;
  min-width: 4.5rem;
  padding: 0.1em 0.75em;
  ${e=>e.$largeTarget?`border-radius:.55rem; min-height:44px; min-width:44px; width:100%; padding-inline:.15rem;`:``}
`,OE=q(EE)`
  min-height: 1.9rem;
  min-width: 3.9rem;
`,kE=q.span`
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
`,AE=q.p`
  margin: 0;
  font-size: ${e=>e.theme.type.scale.xs.size};
  color: ${e=>e.theme.color.textMuted};
  text-align: center;
`,jE=q(EE)`
  &&, &&:disabled {
    min-height: 44px;
    padding: 0;
    border: 0;
    box-shadow: none;
    background: transparent;
  }
  &&:active:not(:disabled) { transform: none; }
  &&:active:not(:disabled) > span { transform: translateY(1px); }
`,ME=q.span`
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
`,NE=q.div`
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
`,PE=[{key:`core`,label:`Cells`,symbol:Cy[0],countField:`computeCores`,mergeOutputLabel:`Battery`,mergeOutputField:`computeNodes`,mergeAction:`mergeComputeCoresIntoNode`,autoFlagField:`autoMergeCoresIntoNode`,autoCostLabel:`Batteries`,autoCostField:`computeNodes`,enableAutoAction:`enableAutoMergeCoresIntoNode`,autoAriaLabel:`unlock the Charger for Cells into Batteries`,startAction:`startComputeCoresMerge`,timerField:`computeCoresMergeRemainingSeconds`},{key:`nodesIntoCluster`,label:`Batteries`,symbol:Cy[1],countField:`computeNodes`,mergeOutputLabel:`Pack`,mergeOutputField:`computeClusters`,mergeAction:`mergeComputeNodesIntoCluster`,autoFlagField:`autoMergeNodesIntoCluster`,autoCostLabel:`Packs`,autoCostField:`computeClusters`,enableAutoAction:`enableAutoMergeNodesIntoCluster`,autoAriaLabel:`unlock the Charger for Batteries into Packs`,startAction:`startComputeNodesMerge`,timerField:`computeNodesMergeRemainingSeconds`},{key:`clustersIntoNetwork`,label:`Packs`,symbol:Cy[2],countField:`computeClusters`,mergeOutputLabel:`Bank`,mergeOutputField:`computeNetworks`,mergeAction:`mergeComputeClustersIntoNetwork`,autoFlagField:`autoMergeClustersIntoNetwork`,autoCostLabel:`Banks`,autoCostField:`computeNetworks`,enableAutoAction:`enableAutoMergeClustersIntoNetwork`,autoAriaLabel:`unlock the Charger for Packs into Banks`,startAction:`startComputeClustersMerge`,timerField:`computeClustersMergeRemainingSeconds`},{key:`networksIntoGrid`,label:`Banks`,symbol:Cy[3],countField:`computeNetworks`,mergeOutputLabel:`Generator`,mergeOutputField:`computeGrids`,mergeAction:`mergeComputeNetworksIntoGrid`,autoFlagField:`autoMergeNetworksIntoGrid`,autoCostLabel:`Generators`,autoCostField:`computeGrids`,enableAutoAction:`enableAutoMergeNetworksIntoGrid`,autoAriaLabel:`unlock the Charger for Banks into Generators`,startAction:`startComputeNetworksMerge`,timerField:`computeNetworksMergeRemainingSeconds`},{key:`gridsIntoFabric`,label:`Generators`,symbol:Cy[4],countField:`computeGrids`,mergeOutputLabel:`Turbine`,mergeOutputField:`computeFabrics`,mergeAction:`mergeComputeGridsIntoFabric`,autoFlagField:`autoMergeGridsIntoFabric`,autoCostLabel:`Turbines`,autoCostField:`computeFabrics`,enableAutoAction:`enableAutoMergeGridsIntoFabric`,autoAriaLabel:`unlock the Charger for Generators into Turbines`,startAction:`startComputeGridsMerge`,timerField:`computeGridsMergeRemainingSeconds`},{key:`fabricsIntoCloud`,label:`Turbines`,symbol:Cy[5],countField:`computeFabrics`,mergeOutputLabel:`Plant`,mergeOutputField:`computeClouds`,mergeAction:`mergeComputeFabricsIntoCloud`,autoFlagField:`autoMergeFabricsIntoCloud`,autoCostLabel:`Plants`,autoCostField:`computeClouds`,enableAutoAction:`enableAutoMergeFabricsIntoCloud`,autoAriaLabel:`unlock the Charger for Turbines into Plants`,startAction:`startComputeFabricsMerge`,timerField:`computeFabricsMergeRemainingSeconds`},{key:`cloudsIntoDatacenter`,label:`Plants`,symbol:Cy[6],countField:`computeClouds`,mergeOutputLabel:`Grid`,mergeOutputField:`computeDatacenters`,mergeAction:`mergeComputeCloudsIntoDatacenter`,autoFlagField:`autoMergeCloudsIntoDatacenter`,autoCostLabel:`Grids`,autoCostField:`computeDatacenters`,enableAutoAction:`enableAutoMergeCloudsIntoDatacenter`,autoAriaLabel:`unlock the Charger for Plants into Grids`,startAction:`startComputeCloudsMerge`,timerField:`computeCloudsMergeRemainingSeconds`},{key:`datacentersIntoSupercomputer`,label:`Grids`,symbol:Cy[7],countField:`computeDatacenters`,mergeOutputLabel:`Reactor`,mergeOutputField:`computeSupercomputers`,mergeAction:`mergeComputeDatacentersIntoSupercomputer`,autoFlagField:`autoMergeDatacentersIntoSupercomputer`,autoCostLabel:`Reactors`,autoCostField:`computeSupercomputers`,enableAutoAction:`enableAutoMergeDatacentersIntoSupercomputer`,autoAriaLabel:`unlock the Charger for Grids into Reactors`,startAction:`startComputeDatacentersMerge`,timerField:`computeDatacentersMergeRemainingSeconds`},{key:`supercomputersIntoMegacomputer`,label:`Reactors`,symbol:Cy[8],countField:`computeSupercomputers`,mergeOutputLabel:`Fusion`,mergeOutputField:`computeMegacomputers`,mergeAction:`mergeComputeSupercomputersIntoMegacomputer`,autoFlagField:`autoMergeSupercomputersIntoMegacomputer`,autoCostLabel:`Fusions`,autoCostField:`computeMegacomputers`,enableAutoAction:`enableAutoMergeSupercomputersIntoMegacomputer`,autoAriaLabel:`unlock the Charger for Reactors into Fusions`,startAction:`startComputeSupercomputersMerge`,timerField:`computeSupercomputersMergeRemainingSeconds`},{key:`megacomputer`,label:`Fusions`,symbol:Cy[9],countField:`computeMegacomputers`}],FE=(e,t,n)=>e>=8&&t<n,IE=({game:e,requestedBoostTierIndex:t,embedded:n=!1,collapsed:r=!1,onOpen:i,phoneToggle:a=!1,boostStatus:o,tierLabel:s})=>{let c=(0,W.useId)(),l=(0,W.useRef)(null),u=(0,W.useRef)(!1),d=e=>{a&&(u.current=e.currentTarget===document.activeElement),i?.(e)};(0,W.useLayoutEffect)(()=>{u.current&&(u.current=!1,l.current?.focus({preventScroll:!0}))},[r]);let{actions:f,state:p}=e,{intro:m}=p,h=Jg(m),g=h.length>0,_=n&&h.some(e=>e.queue[0]===t),v=h.map(e=>e.queue[0]),y=PE.reduce((e,t,n)=>(m[t.countField]??0)>0?n:t.autoFlagField&&(m[t.autoFlagField]||Zh(p,t.autoFlagField)>0)?Math.max(e,n+1):e,0),b=Math.min(PE.length,y+2),x=e=>{let t=PE[e],n=PE[e-1];return e===0||PE.some((t,n)=>n>=e&&(m[t.countField]??0)>0)||t.autoFlagField&&m[t.autoFlagField]||(m[t.timerField]??0)>0||v.includes(e+1)||n&&((m[n.countField]??0)>=8||m[n.autoFlagField])},[S,C]=(0,W.useState)(()=>{if(n||m.computeMergePageUnlocked&&t>=1&&t<=b&&x(t-1))return t;let e=PE.reduce((e,t,n)=>t.autoFlagField&&m[t.autoFlagField]?n+1:e,0);return e>0?e:Jg(m)[0]?.queue[0]??1}),w=m.computeMergePageUnlocked||n?S:1,T=w?PE[w-1]:null,E=n?PE[t-1]:null;if(n&&r&&E){let e=p.intro[E.countField]??0,{autoFlagField:n,mergeOutputField:r,mergeOutputLabel:i,mergeAction:a,label:c,symbol:u}=E,h=n&&Zh(p,n)<10,g=m.computeMergePageUnlocked&&n&&!m[n]&&(h?e>=8:FE(e,m[r]??0,dh(p,r))),_=h?`this tier’s Charger`:`1 ${i?.toLowerCase()}`,v=h?`🔌`:PE[t]?.symbol;return(0,Y.jsxs)(fE,{$inline:!0,children:[(0,Y.jsxs)(hE,{ref:l,type:`button`,"aria-label":`${s} Power`,"aria-description":`${e} ready${o?`, ${o}`:``}`,"aria-expanded":!1,onClick:d,style:{minHeight:44,display:`grid`,alignContent:`center`,gap:5,width:`100%`,paddingInline:0},children:[(0,Y.jsxs)(`span`,{style:{display:`flex`,justifyContent:`space-between`,alignItems:`baseline`,gap:6,width:`100%`},children:[(0,Y.jsxs)(`span`,{style:{display:`flex`,alignItems:`baseline`,gap:6},children:[(0,Y.jsx)(`span`,{"aria-hidden":`true`,children:E.symbol}),(0,Y.jsx)(gE,{children:E.label}),(0,Y.jsxs)(dE,{children:[`→ `,Ey(t)]})]}),(0,Y.jsx)(dE,{children:o??`${Z(e)} ready`})]}),(0,Y.jsx)(wE,{$fullWidth:!0,"aria-hidden":`true`,"data-cell-meter":!0,children:Array.from({length:10},(t,n)=>(0,Y.jsx)(`i`,{"data-full":n<e?``:void 0},n))})]}),g&&(0,Y.jsx)(DE,{$largeTarget:!0,type:`button`,variant:`success`,"aria-label":`Charge up 8 ${c.toLowerCase()} into ${_}`,onClick:e=>{e.currentTarget===document.activeElement&&l.current?.focus({preventScroll:!0}),f[a]()},children:(0,Y.jsxs)(ca,{children:[`Charge up `,(0,Y.jsx)(`span`,{"aria-hidden":`true`,children:`8 ${u} → ${v}`})]})})]})}let D=`Costs 1 ${Zr[w-1]} per Boost`,O=T&&(0,Y.jsxs)(Y.Fragment,{children:[!m.computeMergePageUnlocked&&!n&&(0,Y.jsx)(AE,{title:`Boosts ${Ey(w,`name`)}`,children:`Boosts ${Ey(w)}`}),!n&&(0,Y.jsx)(AE,{title:D,children:`🏷️ 1 ${T.symbol}`}),(0,Y.jsx)(NE,{$inCard:n,role:`group`,"aria-label":`compute boost`,children:Object.keys(Yr).map(e=>{let t=Gg(e,w),r=Kg(e,w),i=wy[e].label,a=!!Yg(m,e),o=`×${t} production, ${Ty(r)}`;return(0,Y.jsx)(n?jE:EE,{"aria-label":a?`queue ${i.toLowerCase()} compute boost`:`activate ${i.toLowerCase()} compute boost`,"aria-description":n?`${D}; ${o}`:void 0,disabled:!n_(p,e,w),onClick:()=>f.activateComputeBoost(e,w),title:a?`Queue ${i}: runs after the current one, ${o}. ${D} — up to 10x`:`${i}: ${o}. ${D} — runs alongside other boosts and adds up`,type:`button`,variant:`prestige`,children:n?(0,Y.jsxs)(ME,{"aria-hidden":`true`,"data-boost-face":!0,children:[(0,Y.jsxs)(`span`,{children:[wy[e].icon,a?`+`:``]}),(0,Y.jsxs)(`span`,{children:[`×`,t,` · `,Ty(r)]})]}):(0,Y.jsx)(ca,{children:`${wy[e].icon} ×${t} · ${Ty(r)}`})},e)})})]});return(0,Y.jsxs)(aE,{style:n?{padding:`0`,gap:0,maxWidth:`100%`,width:`100%`}:void 0,children:[!n&&(0,Y.jsx)(Z7,{hidden:g,title:`Power`}),g&&!n&&(0,Y.jsx)(By,{actions:f,state:p}),!g&&!n&&(0,Y.jsx)(AE,{children:`No boost running`}),!m.computeMergePageUnlocked&&!n&&(0,Y.jsx)(pE,{"aria-label":`boost`,children:O}),m.computeMergePageUnlocked||n?(0,Y.jsx)(sE,{"aria-label":`compute entities`,children:PE.slice(0,n?t:b).map((e,r)=>{let a=r+1;if(n&&t!==a)return null;let u=m[e.countField]??0,h=!!e.autoFlagField&&(!n||m.computeMergePageUnlocked),g=h?!!m[e.autoFlagField]:!1,v=e.autoCostField?m[e.autoCostField]??0:0,y=h&&!g&&v>=10,b=h?Zh(p,e.autoFlagField):0,S=h&&!g&&b<10,T=Math.min(100,v/10*100),E=e.timerField?m[e.timerField]??0:0,D=E>0,k=h?dh(p,e.mergeOutputField):10,A=h?ph(p,a):0,j=Math.min(u,10),M=!n||!g?null:D?`running`:p.computeAutoChargeEnabled??!0?(m[e.mergeOutputField]??0)>=k?`capped`:A>=8?dg(p,r)>0?`ready`:`waiting`:`collecting`:`paused`,ee=`${A}/8`,N=M?`${ee} merge slots filled · ${{running:`Auto-charge running, ${yu(Math.ceil(E))} left`,paused:`Auto-charge paused`,capped:`${e.mergeOutputLabel} storage full`,ready:`Ready to auto-charge`,waiting:`Waiting for pool bandwidth`,collecting:`Collecting for auto-charge`}[M]}`:void 0,P=M===`running`?`⏳ ${Ty(Math.ceil(E))}`:{paused:`⏸`,capped:`⊘`,waiting:`…`}[M],te=h&&(!g||w===a||D||A>0);if(w!==a&&!x(r))return null;let F=PE[r+1]?.symbol??`⬆`,I=h&&!g&&(0,Y.jsx)(DE,{$largeTarget:n,"aria-label":`charge up 8 ${e.label.toLowerCase()} into 1 ${e.mergeOutputLabel.toLowerCase()}`,disabled:S?u<8:!FE(u,m[e.mergeOutputField]??0,k),onClick:()=>f[e.mergeAction](),title:S?`Charge up: spend 8 ${e.label} into this tier's Charger (${b}/10) — the first 10 charges unlock Auto-charge, then it charges automatically`:(m[e.mergeOutputField]??0)>=k?`${e.mergeOutputLabel} is already at the max of ${k}`:`Charge up: spend 8 ${e.label} for 1 ${e.mergeOutputLabel}`,type:`button`,variant:`success`,children:n?(0,Y.jsx)(ca,{children:`8 ${e.symbol} · ${S?`${b}/10 🔌`:`→1 ${F}`}`}):(0,Y.jsx)(ca,{children:`${e.symbol} 8→1 ${S?`🔌`:F}`})}),L=h&&(g?(0,Y.jsx)(kE,{$fill:A/8,$running:D,"aria-label":D?`${e.label} charger, auto-charge in progress, ${yu(E)} left`:`${e.label} charger, ${A}/8 filled`,role:`img`,title:D?`Auto-charging: ${yu(E)} left`:`Charger: ${A}/8 — fills past 10 held and charges on its own when full`,children:D?`⏳ ${yu(E)}`:`🔌 ${A}/8`}):y?(0,Y.jsx)(OE,{"aria-label":e.autoAriaLabel,onClick:()=>f[e.enableAutoAction](),title:`Unlock this tier's Charger now: sacrifice 10 of your ${Z(v)} ${e.autoCostLabel}`,type:`button`,variant:`info`,$progress:T,children:(0,Y.jsx)(ca,{children:`🔓 10/10`})}):(0,Y.jsx)(kE,{$fill:b/10,"aria-label":`${e.label} charger unlock, ${b}/10 charges`,role:`img`,title:`Charger: ${b}/10 — this tier's first 10 charges build it, then it charges on its own whenever ${e.label} is completely full`,children:`🔓 ${b}/10`})),R=h&&!g&&te;return(0,Y.jsxs)(W.Fragment,{children:[(0,Y.jsxs)(fE,{$inline:n,"data-boost-tier":!0,"aria-label":`${e.label} tier`,$selected:w===a,children:[(0,Y.jsxs)(mE,{$inline:n,children:[(0,Y.jsxs)(hE,{$inline:n,ref:n&&i?l:void 0,style:n&&g?{position:`relative`,paddingBottom:`.55rem`}:void 0,as:n&&!i?`div`:`button`,type:n&&!i?void 0:`button`,onClick:n?i?d:void 0:()=>C(a),"aria-pressed":n?void 0:w===a,"aria-expanded":n&&i?!0:void 0,"aria-label":n?`${s} Power`:`select ${e.label} to fund a compute boost`,"aria-description":n&&!M?`${e.label}, ${Z(j)} ready`:void 0,"aria-describedby":M?c:void 0,title:`Select ${e.label} to show its Boost presets — they'll boost ${Ey(a,`name`)}`,$selected:w===a,children:[(0,Y.jsx)(SE,{"data-inline-tier-symbol":!0,"aria-hidden":`true`,children:e.symbol}),(0,Y.jsxs)(_E,{"data-inline-tier-body":!0,children:[(0,Y.jsxs)(vE,{"data-inline-tier-title":!0,"data-inline-merge-shown":M?``:void 0,children:[(0,Y.jsxs)(gE,{children:[e.label,(0,Y.jsx)(la,{children:` ${Z(j)}/10`})]}),(0,Y.jsxs)(yE,{"aria-hidden":`true`,children:[`→ `,Ey(a)]}),M&&(0,Y.jsxs)(bE,{title:N,$phase:M,"data-inline-merge-status":!0,children:[(0,Y.jsx)(xE,{"aria-hidden":`true`,"data-inline-merge-inputs":!0,children:Array.from({length:8},(t,n)=>(0,Y.jsx)(`span`,{"data-full":n<A?``:void 0,children:e.symbol},n))}),(0,Y.jsxs)(`span`,{"aria-hidden":`true`,"data-inline-merge-output":!0,children:[`→ `,F]}),P&&(0,Y.jsx)(`span`,{"aria-hidden":`true`,children:P}),(0,Y.jsxs)(la,{id:c,children:[e.label,`, `,Z(j),` ready; `,e.label,` into `,e.mergeOutputLabel,`; `,N]})]})]}),n?!g&&(0,Y.jsx)(wE,{$alignHeader:!0,"aria-hidden":`true`,"data-cell-meter":!0,children:Array.from({length:10},(e,t)=>(0,Y.jsx)(`i`,{"data-full":t<j?``:void 0},t))}):(0,Y.jsx)(CE,{role:`group`,"aria-label":`${e.label} slots`,children:Array.from({length:10},(e,t)=>(0,Y.jsx)(TE,{$filled:t<j,"aria-hidden":`true`},t))}),n&&o&&!_&&(0,Y.jsx)(dE,{children:o})]}),n&&g&&(0,Y.jsx)(Y.Fragment,{children:(0,Y.jsx)(wE,{$fullWidth:!0,"aria-hidden":`true`,"data-cell-meter":!0,style:{position:`absolute`,bottom:0,left:0},children:Array.from({length:10},(e,t)=>(0,Y.jsx)(`i`,{"data-full":t<j?``:void 0},t))})})]}),!(n&&g)&&L&&(0,Y.jsx)(uE,{$inline:n,children:n&&R?(0,Y.jsxs)(Y.Fragment,{children:[I,y&&L]}):L})]}),w===a&&O]}),!n&&(R?(0,Y.jsx)(cE,{children:I}):(0,Y.jsx)(lE,{}))]},e.key)})}):(0,Y.jsx)(oE,{children:`${Cy[0]} ${Z(m.computeCores??0)}/10 · ${Cy[1]} ${Z(m.computeNodes??0)}/10`}),_&&(0,Y.jsx)(By,{actions:f,state:p,tierIndex:t})]})},LE=e=>{let t=e.intro;return Math.max(0,...$r.map((e,n)=>(t[e]??0)>0?n+1:0),...Jr.map(({autoFlagField:n},r)=>t[n]||Zh(e,n)>0?r+2:0),...Jg(t).flatMap(e=>e.queue))},RE=(e,t)=>{let n=e.filter(e=>e.queue[0]>=t),r=e.some(e=>e.queue[0]!==t&&e.queue.includes(t));return[n.length>1?`${n.length} boosts active`:n[0]?`${wy[n[0].type].label} · ${Ty(n[0].remainingSeconds)}`:null,r?`Boost queued`:null].filter(Boolean).join(` · `)},zE=q.main`
  display: grid;
  align-content: start;
  gap: .65rem;
  max-width: 480px;
  margin-inline: auto;
  padding: var(--tens-grouped-page-gap, var(--tens-phone-page-top, 1.25rem)) 1rem 1.25rem;
  @container game-pane (min-width: 850px) {
    max-width: 850px;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    > header { grid-column: 1 / -1; }
  }
`;function BE({game:e,requestedBoostTierIndex:t}){let{state:n}=e,r=LE(n),i=Math.max(1,Td(n),r),a=Array.from({length:Math.min(i,J.length)},(e,t)=>t+1).filter(e=>e===1||e<=r||oh(n,e)),[o,s]=(0,W.useState)(t??null),c=Jg(n.intro);return(0,Y.jsxs)(zE,{children:[(0,Y.jsx)(Z7,{title:`Power`}),a.map(t=>{let n=J[t-1].symbol;return(0,Y.jsx)(`section`,{"aria-label":`${n} Power card`,children:(0,Y.jsx)(IE,{game:e,requestedBoostTierIndex:t,embedded:!0,collapsed:o!==t,phoneToggle:!0,onOpen:()=>s(e=>e===t?null:t),boostStatus:RE(c,t),tierLabel:n})},t)})]})}var VE=q.div`
  display: flex;
  flex-direction: column;
  align-items: stretch;
  gap: ${e=>e.theme.space.md};
  width: 100%;
`,HE=q.div`
  width: 100%;
  display: flex;
  flex-direction: column;
  gap: 0.4rem;
`,UE=q.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: ${e=>e.theme.space.sm};
`,WE=q.h4`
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
`,GE=q.button`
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
`,KE=q.span`
  flex-shrink: 0;
`,qE=q.div`
  position: relative;
  width: 100%;
  /* Insets the text to the same left/right edges as the pool tile above; a header-only render's
     container (a collapsed pool card's lake row) supplies its own padding instead. */
  padding: ${e=>e.$flush?`0`:`0 0.25rem`};
  box-sizing: border-box;
  display: flex;
  flex-direction: column;
`,JE=q.span`
  display:inline-block;
  flex:none;
  width:.42rem;
  height:.42rem;
  margin-inline-start:.35rem;
  border-radius:50%;
  background:${e=>e.$important?e.theme.color.warn:e.theme.color.good};
`,YE=q.div`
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
`,XE=q.span`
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
`,ZE=q.div`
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
`,QE=q.span`
  flex-shrink: 0;
  margin-left: auto;
  font-size: ${e=>e.theme.type.scale.xs.size};
  font-weight: 600;
  color: ${e=>e.theme.color.textMuted};
  font-variant-numeric: tabular-nums;
  white-space: nowrap;
`,$E=q.span`
  flex-shrink: 0;
  margin-left: auto;
  font-size: ${e=>e.theme.type.scale.xs.size};
  color: ${e=>e.theme.color.textMuted};
  font-variant-numeric: tabular-nums;
  white-space: nowrap;
`,eD=e=>{let t=Math.max(1,Math.ceil(e)),n=Math.floor(t/86400);return n>0?`${n}d ${Math.floor(t%86400/3600)}h`:yu(t)},tD=q.p`
  margin: 0;
  color: ${e=>e.theme.color.textMuted};
  text-align: center;
  font-variant-numeric: tabular-nums;
`,nD=q.div`
  display: flex;
  flex-wrap: nowrap;
  gap: 4px;
  justify-content: space-between;
  width: 100%;
`,rD=q.div`
  align-items: center;
  column-gap: ${e=>e.theme.space.sm};
  display: grid;
  grid-template-columns: ${e=>e.$tapeDrive?`minmax(3.4rem, max-content)`:`3.4rem`} minmax(0, 1fr);
  width: 100%;
`,iD=q.span`
  color: ${e=>e.theme.color.textMuted};
  font-size: 0.72rem;
  font-variant-numeric: tabular-nums;
  font-weight: 600;
  overflow: hidden;
  text-align: right;
  text-overflow: ellipsis;
  white-space: nowrap;
`,aD=q(iD)`
  line-height: 1.15;
  white-space: normal;

  > span {
    display: block;
    white-space: nowrap;
  }
`,oD=q.div`
  position: relative;
  width: 100%;
  min-height: 1.8rem;
  border-radius: ${e=>e.theme.radius.md};
  overflow: hidden;
  background: color-mix(in srgb, ${e=>e.theme.color.surfaceSunken} 45%, ${e=>e.theme.color.surface});
  display: flex;
  align-items: center;
  justify-content: center;
`,sD=q.div`
  position: absolute;
  inset: 0;
  background: ${e=>e.theme.color.accent};
  opacity: 0.35;
  transform-origin: left center;
  transform: scaleX(${e=>e.$fill});
`,cD=q.span`
  position: relative;
  font-family: ${e=>e.theme.font.display};
  font-size: ${e=>e.theme.type.scale.sm.size};
  font-weight: 600;
  color: ${e=>e.theme.color.text};
  font-variant-numeric: tabular-nums;
`,lD=q.div`
  color: ${e=>e.theme.color.textMuted};
  display: flex;
  font-size: 0.72rem;
  font-variant-numeric: tabular-nums;
  justify-content: space-between;
  margin-top: 0.15rem;
`,uD=q.div`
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
`,dD=q.div`
  position: absolute;
  inset: 0;
  background: ${e=>e.theme.color.accent};
  opacity: 0.8;
  transform-origin: left center;
  transform: scaleX(${e=>e.$fill});
`,fD=q(ia)`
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
`,pD=q.hr`
  width: 100%;
  border: none;
  border-top: 1px solid ${e=>e.theme.color.border};
  margin: 0;
`,mD=(e,t)=>`${e.toLocaleString(`en-US`)} ${t}`,hD=e=>{let t=[];for(let n=1;n<=10;n+=1){let r=getDataLakeDepositedUnits(n)(e),i=jm(e,n),a=Mm(e,n)>0;(r>0||(i?.purchased??0)>0||(i?.boostersUnlocked??!1)||a)&&t.push(n)}return t},gD=({actions:e,state:t,bare:n=!1,tierIndex:r,section:i,onOpenPower:a,onToggle:o,expanded:s})=>{let c=i!==`body`,l=i!==`header`,u=i===`header`,{requestReset:d,dialog:f}=vS([r,t.era?.count,t.purge?.count,JSON.stringify(t.intro?.poolResetCount??{})].join(`:`)),p=r==null?hD(t):[r];if(p.length===0)return null;let m=(0,Y.jsx)(VE,{children:p.map(n=>{let r=Am(n),i=ch(n)(t),f=Qr[n-1]??`Cells`,p=Zr[n-1]??`Cell`,m=Ih(n),h=Pm(t,n),g=!Nm(t,n)&&si[Mm(t,n)+1],_=wp(h*m,n),v=wp(i*m,n),y=Rm(t,n),b=Vm(t,n),x=Hm(t,n),S=Gm(t,n),C=(y[1e3]??0)>0,w=ri.includes(S?.target),T=C?Math.min(ni,ei.reduce((e,t)=>e+(b[t]??0)*t,0)+Wm(t,n)):0,E=Ym(t,n),D=Xm(t,n),O=qh(t,n),k=Gh(t,n),A=oh(t,n),j=hd(t,n),M=Oh(t,n),ee=bh(t,n),N=!ee&&xh(t,n),P=Dh(t,n),te=Ah(t,n),F=Jm(t,n)*m,I=Zm(t,n),L=I&&Uh(t,n),R=L||I&&j&&Jd(t,n)>=Kd(t,n)?Ud(t,n)*(L?$d(t,n):1)*ah(t,n):0,ne=te||O&&!P&&!N&&!ee,re=o&&u?g7(t,n):null,ie={flush:`Flush Pool`,scale:`Scale Out`,buy:`Buy ${p}`}[re?.kind],ae=i*m,oe=!ne&&A&&!N&&R>0&&i<=h&&F<ae?eD((ae-F)/R):null,z=A?E/100:0,B=(0,Y.jsxs)(Y.Fragment,{children:[(0,Y.jsx)(iE,{children:Sy}),v,(0,Y.jsx)(`span`,{"aria-hidden":`true`,children:` → ${Cy[n-1]}`})]}),se=(0,Y.jsxs)(Y.Fragment,{children:[(0,Y.jsxs)(KE,{children:[(0,Y.jsx)(iE,{children:`🏞️`}),r]}),(0,Y.jsx)(`span`,{children:`Lake`})]}),ce=`${A?E:0}%`;return(0,Y.jsxs)(HE,{"aria-label":c?`${r} lake`:void 0,children:[c&&(0,Y.jsxs)(qE,{$flush:u,children:[(0,Y.jsxs)(UE,{children:[(0,Y.jsx)(WE,{title:`${r} Data Lake — funds ${f}`,children:o?(0,Y.jsxs)(GE,{type:`button`,"aria-label":`${r} Lake`,"aria-description":u&&ie?`${ie} available`:void 0,"aria-expanded":s,onClick:o,children:[se,u&&ie&&(0,Y.jsx)(JE,{"data-lake-attention":ie,"aria-hidden":`true`,$important:re?.level===`high`})]}):a?(0,Y.jsx)(GE,{type:`button`,"aria-label":`${r} Lake: Go to Power`,onClick:()=>a(n),children:se}):se}),(0,Y.jsxs)(QE,{title:`Current fill speed`,children:[`⚡ `,np(R),`/s`]})]}),o&&a&&!u&&(0,Y.jsx)(GE,{type:`button`,"aria-label":`${r} Lake: Go to Power`,style:{minHeight:44},onClick:()=>a(n),children:`⚡ Power →`}),(!o||!u)&&(0,Y.jsxs)(YE,{children:[P?(0,Y.jsx)(tD,{title:`Auto-converting toward the next ${p} — drawing from this pool's own staging until ${v} is banked, then buys 1 and stops`,children:B}):N?(0,Y.jsx)(tD,{title:`${f} are already at the max — spend or charge it up first`,children:B}):M?(0,Y.jsx)(tD,{title:`Automatically buys the next ${p} for ${v} whenever this lake has enough stored`,children:B}):ee?(0,Y.jsx)(fD,{"aria-label":`buy 1 ${p} from the ${r} Data Lake`,onClick:()=>e.startDataLakeAutoConvert(n),title:`Buy 1 ${p} for ${v}`,type:`button`,variant:`success`,children:(0,Y.jsx)(ca,{children:B})}):A?(0,Y.jsx)(fD,{"aria-label":`start converting toward 1 ${p} from the ${r} Data Lake`,onClick:()=>e.startDataLakeAutoConvert(n),title:`Draws from this pool's own staging automatically until ${v} is banked, then buys 1 ${p} and stops — automatic overflow fill takes over once this entire pool is built`,type:`button`,variant:`success`,children:(0,Y.jsx)(ca,{children:B})}):(0,Y.jsx)(tD,{title:`Build a ${Sp(m)} disk in Storage to unlock ${f} here`,children:B}),te?(0,Y.jsx)(fD,{"aria-label":`flush the ${r} Storage Pool`,onClick:()=>d({key:`compactPool`,title:`Flush ${r} Storage Pool?`,confirmLabel:`Flush Pool`,gain:[`+${mD(1e3,r)} permanent Tape Drive capacity`,`Free rebuild`],lose:[`This pool’s live storage`,`This pool’s lake contents`],keep:[`Other pools`,`Power`,`Earlier pool bonuses`,`Factory progress`],run:()=>e.flushStoragePool(n)}),title:`Empty this pool and lake, add ${mD(1e3,r)} of permanent Tape Drive capacity, and begin free automatic disk rebuilding`,type:`button`,variant:`prestige`,children:(0,Y.jsx)(ca,{children:`🗜 Flush Pool`})}):O&&!P&&!N&&!ee?(0,Y.jsx)(fD,{"aria-label":`increase the ${r} Data Lake's capacity ×10`,onClick:()=>d({key:`scaleOut`,title:`Scale Out ${r}?`,confirmLabel:`Scale Out`,gain:`Capacity: ${_} → ${wp(g*m,n)}`,lose:[`Deposits in this lake`],keep:[`Storage Pool disks`,`Power`,`Other lakes`],run:()=>e.doubleDataLakeCapacity(n)}),title:`Empties the lake (${Sp(k)} banked) to grow its capacity from ${_} to ${wp(g*m,n)} — unlocked by completing that array in Storage`,type:`button`,variant:`prestige`,children:(0,Y.jsx)(ca,{children:`⚡ Scale Out`})}):oe?(0,Y.jsxs)($E,{title:`Time until the next Cell's cost is banked at the current fill speed`,children:[`⏳ `,oe]}):null]}),u?(0,Y.jsx)(XE,{$withBar:!0,title:D?`Banked toward the next ${p} (${v})`:`The next ${p} costs more than this lake can hold (${v}) — Scale Out or Flush Pool`,children:ce}):(0,Y.jsx)(XE,{$withBar:!0,title:`Currently filled`,children:Qf(jp(F,n))}),(0,Y.jsx)(ZE,{role:`progressbar`,"aria-label":`${r} lake fill progress`,"aria-valuenow":A?E:0,"aria-valuemin":0,"aria-valuemax":100,$fill:z})]}),l&&C&&(0,Y.jsxs)(oD,{role:`progressbar`,"aria-label":`${r} storage ready for Tape Drives`,"aria-valuenow":Math.floor(T*100)/100,"aria-valuemin":0,"aria-valuemax":1e3,"aria-valuetext":`${wp(Math.floor(T*100)/100*m,n)} of ${mD(1e3,r)}`,title:`Spend the data already stored on Boosters, or let it fill before consolidating into a Tape Drive`,children:[(0,Y.jsx)(sD,{$fill:T/1e3}),(0,Y.jsxs)(cD,{children:[wp(Math.floor(T*100)/100*m,n),` / `,mD(1e3,r)]})]}),l&&!C&&(()=>{let e=A?Wm(t,n):0,i=Sp(m);return(0,Y.jsxs)(oD,{role:`progressbar`,"aria-label":`${r} lake pool — fills its ${i} buffer`,"aria-valuenow":Math.round(e*100),"aria-valuemin":0,"aria-valuemax":100,title:A?`${r} Lake buffer — pool input fills this permanent ${i} buffer first; each full buffer is then moved into a ${i} disk (or consolidated with 9 disks of every smaller size into a larger one)`:`${r} Lake pool — waiting on a ${i} disk to be built in Storage before this can start filling`,children:[(0,Y.jsx)(sD,{$fill:e}),(0,Y.jsx)(cD,{children:A?`${Sp(x)} / ${i} buffer`:`Locked · 0 / ${i}`})]})})(),l&&S&&(!C||w)&&(()=>{let e=Km(t,n),i=w,a=i?`${mD(S.target,r)} Tape Drive`:`${wp(m*S.target,n)} disk`;return(0,Y.jsxs)(`div`,{title:`Moving the full buffer${S.target>1?` and all smaller storage`:``} into one ${a}`,children:[(0,Y.jsxs)(lD,{children:[(0,Y.jsxs)(`span`,{children:[`→ `,a]}),(0,Y.jsxs)(`span`,{children:[Math.round(e*100),`%`]})]}),(0,Y.jsx)(ZE,{role:`progressbar`,"aria-label":i?`Building a ${a}`:`${r} lake transfer — building a ${a}`,"aria-valuenow":Math.round(e*100),"aria-valuemin":0,"aria-valuemax":100,$fill:e,style:{marginTop:`0.2rem`}})]})})(),l&&ii.filter(e=>(y[e]??0)>0&&(!C||ri.includes(e))).map(e=>{let i=b[e]??0,a=y[e],o=A&&S?.target===e,s=m*e,c=o?Km(t,n):0,l=ri.includes(e),u=l?mD(e,r):wp(s,n),d=l?`${u} Tape Drive`:`${u} lake disk`;return(0,Y.jsxs)(rD,{$tapeDrive:l,children:[l?(0,Y.jsxs)(aD,{"aria-hidden":`true`,children:[(0,Y.jsx)(`span`,{children:`Tape Drive`}),(0,Y.jsx)(`span`,{children:u})]}):(0,Y.jsx)(iD,{"aria-hidden":`true`,children:u}),(0,Y.jsx)(nD,{role:`group`,"aria-label":l?`${d}s`:`${r} lake ${u} disks`,children:Array.from({length:a},(e,t)=>{let n=t<i,r=!n&&t===i&&o;return(0,Y.jsx)(uD,{$full:n,"aria-label":n?`full ${d}`:r?`filling ${d}, ${Math.round(c*100)}%`:`empty ${d}`,children:r&&(0,Y.jsx)(dD,{$fill:c})},t)})})]},e)}),l&&(0,Y.jsx)(la,{role:`progressbar`,"aria-label":`${r} lake deposits`,"aria-valuenow":Math.round((h>0?Math.min(1,Jm(t,n)/h):0)*100),"aria-valuemin":0,"aria-valuemax":100})]},n)})});return n?(0,Y.jsxs)(Y.Fragment,{children:[c&&!u&&(0,Y.jsx)(pD,{}),m,f]}):(0,Y.jsxs)(H9,{"aria-label":`Data Lakes`,children:[m,f]})},_D=q.section`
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
`,vD=q.div`
  display: grid;
  grid-template-columns: auto minmax(0, 1fr) auto;
  align-items: baseline;
  gap: 0.42rem;

  h2 { margin: 0; font: 700 0.93rem/1.2 ${e=>e.theme.font.display}; }
`,yD=q.span`
  display: grid;
  place-items: center;
  width: 1.25em;
  height: 1.25em;
  align-self: center;
  color: var(--mission-accent);

`,bD=q.p`
  color: ${e=>e.theme.color.textMuted};
  font-size: 0.81rem;
  line-height: 1.33;
`,xD=q.span`
  white-space: nowrap;
  font: 600 0.72rem/1.2 ${e=>e.theme.font.mono};
`,SD=q.div`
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
`,CD=q(bD)`
  display: flex;
  align-items: baseline;
  gap: 0.35rem;
`,wD=q.dl`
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
`,TD=({label:e,step:t})=>t&&(0,Y.jsxs)(`div`,{children:[(0,Y.jsx)(`dt`,{children:e}),(0,Y.jsxs)(`dd`,{children:[t.title,t.value&&` · ${t.value}`]})]}),ED=({mission:e,onContinue:t,continueLabel:n,onShown:r})=>{let i=(0,W.useId)(),a=e?.id;if((0,W.useEffect)(()=>{a&&r?.(a)},[a,r]),!e)return null;let{now:o,next:s,later:c}=e,l=o.progress,u=l?Math.max(0,Math.min(l.current,l.target)):0,d=l&&`${Z(u)} / ${Z(l.target)}`,f=l&&`${d} ${l.unit}`,p=e=>e&&e.title!==o.title&&e.title!==o.action,m=p(s),h=p(c)&&(!m||s.title!==c.title||s.value!==c.value);return(0,Y.jsxs)(_D,{"aria-label":`Current mission`,children:[(0,Y.jsxs)(vD,{children:[(0,Y.jsx)(yD,{"aria-hidden":`true`,children:(0,Y.jsx)(`svg`,{width:`100%`,height:`100%`,viewBox:`0 0 20 20`,fill:`none`,stroke:`currentColor`,strokeWidth:`1.5`,children:(0,Y.jsx)(`path`,{d:`M10 2 18 10 10 18 2 10Z M10 6.5 13.5 10 10 13.5 6.5 10Z`})})}),(0,Y.jsx)(`h2`,{id:i,children:o.title}),l&&(0,Y.jsx)(xD,{"aria-hidden":`true`,children:d})]}),l&&(0,Y.jsx)(SD,{role:`progressbar`,"aria-label":l.label,"aria-labelledby":l.label?void 0:i,"aria-valuemin":0,"aria-valuemax":l.target,"aria-valuenow":u,"aria-valuetext":f,style:{"--mission-progress":`${l.target>0?100*u/l.target:0}%`}}),o.hint&&o.hint!==o.title&&(0,Y.jsx)(bD,{children:o.hint}),o.tip&&(0,Y.jsxs)(CD,{children:[(0,Y.jsx)(`span`,{"aria-hidden":`true`,children:`📶`}),(0,Y.jsx)(`span`,{children:o.tip})]}),(m||h)&&(0,Y.jsxs)(wD,{children:[m&&(0,Y.jsx)(TD,{label:`Next`,step:s}),h&&(0,Y.jsx)(TD,{label:`Later`,step:c})]}),t&&(0,Y.jsx)(ia,{type:`button`,variant:`primary`,onClick:t,children:o.action??n})]})},DD=q.div`
  overflow: hidden;
  margin: 0.3rem 0;
  border: 1px solid ${e=>e.theme.color.border};
  border-radius: ${e=>e.theme.radius.sm};
  font-size: 0.75rem;
`,OD=q.div.attrs(ra)`
  box-sizing: border-box;
  display: grid;
  grid-template-columns: minmax(0, 1fr) auto minmax(0, 1fr);
  align-items: center;
  min-height: 3rem;
  gap: 0.35rem;
  padding: 0.3rem 0.55rem;
  ${na}
`,kD=q.span`
  justify-self: end;
  color: ${e=>e.theme.color.text};
  text-align: right;
  line-height: 1.2;
`,AD=q.div.attrs(ra).attrs(e=>({$progressColor:e.theme.color.accent}))`
  position: relative;
  box-sizing: border-box;
  min-height: 3rem;
  border-top: 1px solid ${e=>e.theme.color.border};
  ${na}
`,jD=q.div`
  position: absolute;
  inset: 0;
  display: grid;
  grid-template-columns: repeat(${e=>e.$total}, minmax(0, 1fr));

  > span:not(:last-child) {
    box-shadow: inset -1px 0 ${e=>e.theme.color.border};
  }
`,MD=q.strong`
  justify-self: center;
  font-family: ${e=>e.theme.font.display};
  font-size: ${e=>e.theme.type.scale.md.size};
  font-variant-numeric: tabular-nums;
`,ND=q(MD)`
  position: absolute;
  inset: 0;
  display: grid;
  place-content: center;
`,PD=(e,t,n,r)=>{let{intro:i}=e;if((i.disksBuiltTotal?.[n]??0)<=(i.disks?.[n]??0))return Kd(e,t)<n?{label:`Waiting for pool capacity`,fill:0,priority:0}:{label:`Preparing next disk`,fill:0,priority:0};let a=qp(e,n);if(a){if(a.segmentsCollected>=10)return{label:`Filling from write cache`,fill:Qp(a),priority:3};let n=Yp(a),r=Jd(e,t)>uf(e,t),i=n.some(t=>!bm(e,t.size));return{label:r||i?`Filling from write cache`:n.length?`Waiting for Factory demand to clear`:`Waiting for staging`,fill:((a.segmentsCollected??0)+Zp(a))/10,priority:r||i?3:2}}if(n!==r)return{label:`Preparing next disk`,fill:0,priority:0};let o=fm(e,n),s=i.diskCache?.[n]??0;if(o){let t=hm(e,n);return{label:t?`Waiting for Factory demand to clear`:`Filling from read cache`,fill:mm(o),priority:t?2:3}}if(s>=n&&bm(e,n))return{label:`Waiting for Factory demand to clear`,fill:1,priority:2};let c=Jd(e,t)>0;return{label:c?`Filling read cache`:`Waiting for staging`,fill:s/n,priority:c?3:2}},FD=({poolIndex:e,state:t})=>{let n=yd(t,e);if(!n)return null;let{readSize:r,remainingSizes:i,restored:a,total:o}=n,s=i.map(n=>({size:n,...PD(t,e,n,r)})).reduce((e,t)=>!e||t.priority>e.priority?t:e,null),c=Math.min(100,Math.max(0,Math.floor(s.fill*100)||0)),l=`${wp(s.size,e)} disk`;return(0,Y.jsxs)(DD,{"aria-label":`Pool Flush recovery`,role:`region`,children:[(0,Y.jsxs)(OD,{role:`progressbar`,"aria-label":s.label,"aria-valuenow":c,"aria-valuetext":`${c}% for ${l}`,"aria-valuemin":0,"aria-valuemax":100,$progress:c,children:[(0,Y.jsx)(`strong`,{children:l}),(0,Y.jsxs)(MD,{"aria-hidden":`true`,children:[c,`%`]}),(0,Y.jsx)(kD,{children:s.label})]}),(0,Y.jsxs)(AD,{role:`progressbar`,"aria-label":`Disks restored`,"aria-valuemax":o,"aria-valuemin":0,"aria-valuenow":a,"aria-valuetext":`${a} of ${o} disks restored`,$progress:a/o*100,children:[(0,Y.jsx)(jD,{$total:o,"aria-hidden":`true`,children:Array.from({length:o},(e,t)=>(0,Y.jsx)(`span`,{},t))}),(0,Y.jsxs)(ND,{"aria-hidden":`true`,children:[a,`/`,o]})]})]})},ID=q.div`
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

  ${e=>e.$tabletSinglePage&&K`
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

        ${e.$multiplePools&&K`
          > [data-foundry-pool] {
            grid-column: auto;
          }
        `}
      }
    }
  `}
`,LD=q.p`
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
    ${e=>e.$bonusActive&&K`font-size: ${e.theme.type.scale.sm.size};`}
  }
`,RD=q.button`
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
`,zD=({theme:e})=>K`
  border: 1.5px solid color-mix(in srgb, ${e.color.borderStrong} 65%, ${e.color.text});
  box-shadow: ${e.shadow.md};
`,BD=({theme:e})=>`color-mix(in srgb, ${e.color.surfaceSunken} 45%, ${e.color.surface})`,VD=q.div`
  display: flex;
  flex-direction: column;
  gap: ${e=>e.theme.space.sm};
  width: 100%;
  padding: ${e=>e.theme.space.sm} 0.5rem 0.5rem;

  ${e=>K`
  button {
    background-color: ${BD(e)};
    border-width: 1px;
    border-color: color-mix(in srgb, currentColor 45%, transparent);
  }
`}
`,HD=q(H9)`
  width: 100%;
  padding: 0;
  overflow: hidden;
  ${zD}
  ${e=>e.$showDiskPasses&&K`gap: 0;`}

  button {
    background-color: ${BD};
    border: 0;
    border-radius: 0;
    min-block-size: ${e=>e.$showDiskPasses?`3rem`:`auto`};
  }
`,UD=q.p`
  margin: 0;
  padding: 0.42rem 0.68rem;
  color: ${e=>e.theme.color.textMuted};
  font-size: 0.78rem;
  line-height: 1.35;
  border-top: 1px solid ${e=>e.theme.color.border};
`,WD=e=>{if(!Number.isFinite(e))return`—`;let t=Math.max(1,Math.ceil(e)),n=Math.floor(t/86400);return n>0?`${n}d ${Math.floor(t%86400/3600)}h`:yu(t)},GD=(e,t,n,r)=>ro(e,t,t,n,r),KD=(e,t,n,r)=>{if(!(n>0))return 1/0;let i=Math.max(0,e-t);return i===0?e/n:r>0?Math.max(e/n,i/r):1/0},qD=(e,t,n,r)=>{let i=GD(e,t,n,r);return i===null?null:WD(i)},JD=q.div`
  display: flex;
  gap: ${e=>e.theme.space.sm};
  width: 100%;

  > button {
    flex: 1;
    min-width: 0;
  }
`,YD=q.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 2px;
  min-width: 0;
`,XD=jn`
  from { clip-path: inset(0 100% 0 0); }
  to { clip-path: inset(0 0 0 0); }
`,ZD=q.span`
  display: inline-block;
  animation: ${XD} 1.2s steps(4, jump-none) infinite;
  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }
`,QD=q.div`
  display: grid;
  grid-template-columns: minmax(0, 1fr) auto minmax(0, 1fr);
  grid-template-rows: auto auto;
  column-gap: ${e=>e.theme.space.md};
  width: 100%;
  min-width: 0;
  text-align: left;
`,$D=q.span`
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
`,eO=q.span`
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
`,tO=q.span`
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
`,nO=q.span`
  grid-column: 3;
  grid-row: 2;
  align-self: end;
  justify-self: end;
  font-size: 0.7rem;
  font-weight: 500;
  opacity: 0.85;
  font-variant-numeric: tabular-nums;
  white-space: nowrap;
`,rO=q.span`
  grid-column: 3;
  grid-row: 1;
  justify-self: end;
  font-size: ${e=>e.theme.type.scale.sm.size};
  font-weight: 600;
  font-variant-numeric: tabular-nums;
  white-space: nowrap;
`,iO=q(ZE)`
  margin-top: 0;
`,aO=q.span`
  font-size: 0.75em;
  font-weight: 500;
  opacity: 0.85;
  max-width: 100%;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
`,oO=q(H9)`
  width: 100%;
  gap: 0;
  padding: 0;
  overflow: hidden;
  ${zD}
  ${e=>e.$boosted&&VT}
`,sO=q(H9)`
  width: 100%;
  display: grid;
  align-items: stretch;
  padding:0;
  gap:0;
  overflow:hidden;
  ${zD}
  ${e=>e.$boosted&&VT}
  & > * {min-width:0}
  & > :first-child {border:0;border-radius:0;box-shadow:none;background:none}
  & > :not(:first-child) {border-top:1px solid ${e=>e.theme.color.border}}
  ${e=>e.$selected&&K`border-color:${e=>e.theme.color.accent};`}
`,cO=q.section`
  display:flex;
  flex-direction:column;
  padding:${e=>e.$power?`.35rem .75rem .5rem`:`.55rem .75rem`};
  gap:.4rem;
  min-width:0;
`,lO=q.div`
  padding: calc(0.6rem - 1px) 0.75rem 0.6rem;
  border-top: 1px solid ${e=>e.theme.color.border};
  &:empty {
    display: none;
  }
`,uO=q.div`
  display: flex;
  flex-direction: column;
  gap: ${e=>e.theme.space.sm};
  padding: ${e=>e.theme.space.sm} 0.5rem 0.5rem;
`,dO=q.div`
  ${e=>e.$panel?K`padding-top: ${e.theme.space.xs};`:K`display: contents;`}
`,fO=q(H9)`
  width: 100%;
  gap: 0;
  padding: 0;
  overflow: hidden;
  ${zD}
  ${e=>e.$boosted&&VT}

  > :first-child {
    border-bottom-left-radius: 0;
    border-bottom-right-radius: 0;
  }
`,pO=q.button`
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
`,mO=q.div`
  position: relative;
  z-index: 1;
  width: 100%;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.15rem;
  pointer-events: none;
`,hO=q.button`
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
`,gO=q.div`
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
`,_O=q.h3`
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
`,vO=q.span`
  flex-shrink: 0;
`,yO=q(q.span`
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
`,bO=q.div.attrs(ra)`
  width: 100%;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.3rem;
  padding: 0.6rem 0.75rem;
  border: 0;
  border-radius: ${e=>e.theme.radius.sm};
  color: ${e=>e.theme.color.text};
  ${na}
  background-color: ${BD};
`,xO=q(bO)`
  position: relative;
`,SO=q(bO)`
  align-items: stretch;
  padding-top: calc(0.6rem - 1px);
  border-top: 1px solid ${e=>e.theme.color.border};
  border-radius: 0;
`,CO=q.div`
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
`,wO=q(bO).attrs(e=>({$progressColor:e.theme.color.accent}))`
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
`,TO=q(bO)`
  position: relative;
  border-bottom-left-radius: 0;
  border-bottom-right-radius: 0;
`,EO=(e,t,n,r=!0)=>{let i=Vf(t,n),a=i&&e>0&&e<i.divisor?Vf(e,n):i;return r?Xf(e,a):Jf(e,a)},DO=(e,t,n=``)=>{let r=n===`/s`?tp(e):Vf(e,!0);return`${Zf(e/r.divisor)} → ${Zf(t/r.divisor)} ${r.symbol}${n}`},OO=(e,t)=>Jf(e,Vf(e,t)),kO=5e3,AO=e=>/^[\d,]+(\.0+)?(\s|$)/.test(e),jO=e=>{let[t,n]=(0,W.useState)(null),[r,i]=(0,W.useState)(0);return(0,W.useEffect)(()=>{let e=()=>i(e=>e+1);return window.addEventListener(`pointerdown`,e),window.addEventListener(`keydown`,e),()=>{window.removeEventListener(`pointerdown`,e),window.removeEventListener(`keydown`,e)}},[]),(0,W.useEffect)(()=>{if(n(null),!AO(e))return;let t=setTimeout(()=>n(e),kO);return()=>clearTimeout(t)},[e,r]),t===e},MO=({bits:e,capacity:t,poolIndex:n,bonusActive:r,fullForDisplay:i})=>{let a=i?wp(t,n):Mp(e,n),o=jO(a)&&!i?jp(e,n):a;return(0,Y.jsx)(LD,{$bonusActive:r,children:o})},NO=e=>Math.min(100,Math.max(0,e)),PO=q.span`
  font-size: 0.7rem;
  color: ${e=>e.theme.color.textMuted};
`,FO=8,IO=q.div`
  display: grid;
  grid-area: 2 / 1 / 3 / -1;
  grid-template-columns: 1fr 40% 1fr;
  align-items: center;
  gap: ${e=>e.theme.space.sm};
  width: 100%;
  font-size: 0.7rem;
  font-variant-numeric: tabular-nums;

  ${e=>!e.$hasBonus&&K`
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
`,LO=q.span`
  justify-self: start;
  text-align: left;
  color: ${e=>e.theme.color.textMuted};
  white-space: nowrap;
`,RO=q.span`
  justify-self: end;
  font-weight: 600;
  color: ${e=>e.theme.color.warn};
  white-space: nowrap;
`,zO=q.span`
  grid-column: 3;
  justify-self: end;
  text-align: right;
  color: ${e=>e.theme.color.textMuted};
  white-space: nowrap;
`,BO=q.div`
  position: relative;
  min-width: 0;
  height: ${FO}px;
  border-radius: ${e=>e.theme.radius.pill};
  background: transparent;
  overflow: hidden;
`,VO=q(q.div`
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
`,HO=q.span`
  filter: drop-shadow(0 0 1px rgba(0, 0, 0, 0.85));
`,UO=({capacityText:e,bonusPercent:t=0,ariaLabel:n,timeLeftText:r=null,bufferNoun:i=`buffer`})=>{let a=Math.min(100,Math.max(0,t)),o=a>0;return(0,Y.jsxs)(IO,{$hasBonus:o,children:[(0,Y.jsxs)(LO,{children:[`max `,e]}),o&&(0,Y.jsx)(BO,{role:`progressbar`,"aria-label":`${n} ping bonus`,"aria-valuenow":Math.round(a),"aria-valuetext":`+${Math.round(a)}%`,"aria-valuemin":0,"aria-valuemax":100,children:(0,Y.jsx)(VO,{$widthPercent:a/100*100})}),o&&(0,Y.jsxs)(RO,{children:[`+`,Math.round(a),`% `,(0,Y.jsx)(HO,{children:`👆`})]}),!o&&r&&(0,Y.jsxs)(zO,{title:`Estimated time until this ${i} is full, following the fill multiplier and assuming nothing else draws from it`,children:[`⏳ `,r]})]})},WO=[[10,[229,72,77]],[100,[59,130,246]],[1e3,[48,164,108]]],GO=e=>{let t=WO.length-1;if(e<=WO[0][0])return`rgb(${WO[0][1].join(`,`)})`;if(e>=WO[t][0])return`rgb(${WO[t][1].join(`,`)})`;let n=WO.findIndex(([t])=>e<=t),[r,i]=WO[n-1],[a,o]=WO[n],s=Math.log(e/r)/Math.log(a/r);return`rgb(${i.map((e,t)=>Math.round(e+(o[t]-e)*s)).join(`,`)})`},KO=e=>{let{intro:t}=e,n=_p(e),r=mp(e);return r&&!t.diskBuild&&!hp(e)&&!n?md(vp(e)):t.diskBuild?md(t.diskBuild.size):t.diskBuildQueued&&!n&&!r?md(pp(e)):null},qO=e=>{let{state:t}=e.game,n=Td(t),r=e.inlinePower&&e.showPower?LE(t):0,i=Math.max(n,r),[a,o]=(0,W.useState)(null),[s,c]=(0,W.useState)(null),[l,u]=(0,W.useState)({tier:0}),d=e.powerEntry&&e.inlinePower&&n>0?Math.max(1,Math.min(i,e.powerEntry.tierIndex??1)):null;(0,W.useEffect)(()=>{d!=null&&(u({tier:d,power:!0}),c(d))},[e.powerEntry,d]),(0,W.useEffect)(()=>{o(null),c(e=>e>i?null:e)},[n,i]);let f=KO(t),p=s>=1&&s<=i?s:f>=1&&f<=n?f:n,m=!!(e.tabletSinglePage&&t.intro.mainGameUnlocked&&(Pf(t)||r>0)&&i>0);return(0,Y.jsx)(I9,{bare:e.inlinePower,closable:!1,defaultId:`pool-${p}`,requestedId:d==null?null:`pool-${d}`,enabled:m,label:e.inlinePower?`Tier details`:`Pool details`,mainWidth:e.inlinePower?`25rem`:`30rem`,preferDefault:!0,children:(0,Y.jsx)(JO,{...e,highestPowerTier:r,openCards:l,setOpenCards:u,expandedPoolIndex:a,panelPool:p,setExpandedPoolIndex:o,setPickedPoolIndex:c})})},JO=({game:e,focusNonce:t=0,showOfflineProgress:n=!0,tabletSinglePage:r=!1,showMission:i=!0,onIntroPingMount:a,onOpenFactory:o,onOpenPower:s,expandedPoolIndex:c,panelPool:l,setExpandedPoolIndex:u,setPickedPoolIndex:d,openCards:f,setOpenCards:p,showPower:m,iPadLayout:h,inlinePower:g=!1,highestPowerTier:_=0})=>{let{actions:v,claimOfflineAdReward:y,dismissOfflineProgress:b,offlineProgress:x,state:S}=e,{intro:C}=S,w=R9(),T=KO(S)!=null,E=i?U5(S):null,D=E?.page===`foundry`||E?.now.action===`Open the Factory`?E:null,O=C.bits>=C.capacity,k=jO(EO(C.bits,C.capacity,C.byteCreated,!0)),A=!C.byteCreated&&C.bits>=8,j=Pf(S),M=j&&![C.disksBuiltTotal,C.disks,C.poolExponentBonuses].some(e=>Object.values(e??{}).some(e=>e>0)),ee=Td(S),N=Dd(C,ee),P=ee>=2&&C.byteCreated,[te,F]=(0,W.useState)(!1),I=(0,W.useId)(),L=w?l:c===0?null:c??ee,[R,ne]=(0,W.useState)(null),re=(0,W.useRef)(null),ie=(0,W.useCallback)(()=>ne(null),[]),ae=e=>ne(t=>t===e?null:e),oe=e=>`${Qf(np(e))}/s`,z=qu(C),B=Zg(C),se=C.byteCreated?oe(ed(C)):null,ce=Xu(C),le=C.dataStreamTapBonusPercent??0,V=C.byteCreated?qD(C.bits,C.capacity,z*B*Zu(C),N):null,H=mp(S),ue=vp(S),de=pp(S),fe=bp(S,de),pe=yp(S,de),me=md(de),he=Math.max(0,Jd(S,me)-uf(S,me)),ge=_p(S),_e=hp(S),ve=Ru(C).toFixed(3),ye=Ru({...C,unlockedDiskSteps:Lu(C)+1}).toFixed(3),be=Sp(up(Lu(C)+1)),{requestReset:U,dialog:xe}=vS([e.savesMeta?.activeSlotId,e.sandboxActive,S.era?.count,Lu(C),_e].join(`:`)),Se=()=>{_e&&U({key:`reformat`,prestige:!0,icon:`💿`,title:`Unlock ${be} disks?`,confirmLabel:`Reformat`,gain:[`${be} disks`,`Bitrate exponent ${ve} → ${ye}`],lose:[`Live Foundry balances`,`Pool compactions`,`Power units in automated tiers`],keep:[`Factory`,`Manual Power units`,`Previous upgrade levels for Data Stream, disks and lakes`],run:v.unlockNextDiskSize})},Ce=j?Pp(S):[],we=!H&&Fp(S),Te=C.diskBuild,Ee=!H&&!ge&&df(S)&&!we&&!Te,De=Math.min(pe,xp(S,de)),Oe=Math.min(pe,Math.floor(De+1e-9)),ke=Oe===pe?100:NO((De-Oe)*100),Ae=ke===100?100:Math.min(99,Math.floor(ke+1e-9)),je=De>0||C.diskBuildQueued,Me=Te?NO(100-Te.remainingSeconds/Te.totalSeconds*100):ge?100:je?NO(De/pe*100):0,Ne=Sm(S,de),Pe=yf(S),Fe=!Pe&&hf(S),Ie=vf(S),Le=!!C.capacityUpgradeQueued,G=!!C.speedUpgradeQueued,Re=Le||G,ze=ad(C),Be=od(C),Ve=rd(C.capacity),He=`×${Zf(Ve/C.capacity)}`,Ue=OO(Ve,!0),We=Bu(C),Ge=qu(We?{...C,capacity:Ve}:{...C,speedCapacity:_f(C)}),Ke=`${np(Ge)}/s`,qe=z>0?`×${Number((Ge/z).toFixed(2))}`:``,Je=NO(C.bits/8*100),Ye=NO((C.capacityUpgradeProgress??0)/ze*100),Xe=NO((C.speedUpgradeProgress??0)/Be*100),Ze=G?Xe:Ye,Qe=cd(C),$e=Qe?.cost??0,et=Qe?.progress??0,tt=Qe?.multiplierPercent??100,nt=oe(Qe?.rate??0),rt=Qe?.rate??0,it=WD(rt>0&&$e>0?Math.max(0,$e-et)/rt:1/0),at=NO(C.bits/C.capacity*100),ot=()=>{we?v.provisionDisk():v.queueDiskBuild()},st=C.diskBuildQueued,ct=`${Oe}/${pe}`,lt=!je&&pe>1?` · ${ct}`:``,ut=`Build ${Sp(de)} Disk`,dt=!!st&&!Te&&!ge&&!H,ft=je&&!Te&&!ge&&!H&&!_e,pt=we?he>0?`building`:`waiting for staging`:Ee?`after disk fill`:`waiting for pool`,mt=H&&!Te&&!_e&&!ge,ht=md(ue),gt=mt?Ud(S,ht)*$d(S,ht):0,_t=mt?Math.max(0,Jd(S,ht)-uf(S,ht)):0,vt=H?C.diskBuild?`waiting for build`:bd(S,ht)?`waiting for earlier pool`:xd(S,ht)?`waiting for pool`:Kd(S,ht)<ue||!(gt>0)?`waiting for pool capacity`:_t<=0?`waiting for staging`:null:null,yt=C.lowerRebuild?.size===ue?NO(C.lowerRebuild.progress*100):0,bt=mt?up(Lu(C)-1):ue,xt=bt>ue?`${Sp(ue)} → ${Sp(bt)}`:`${Sp(ue)} disks`,St=Math.min(99,Math.floor(yt)),Ct=Math.min(9,C.disksBuiltTotal?.[ue]??0),wt=Math.max(0,(1-yt/100)*ue),Tt=Math.min(wt,_t),Et=mt&&!vt?nf(S,ht)*tf(S,ht):0,Dt=wt>Tt,Ot=vt?1/0:KD(wt,Tt,gt,Et),kt=Te?{icon:`🏗`,label:`Building ${Sp(Te.size)} Disk`,status:`${Math.ceil(Te.remainingSeconds)}s left`}:ge?{icon:`✅`,label:`All Pools Complete (${Sp(de)})`,status:null}:H?{icon:`🔁`,label:ut,status:`Rebuilding ${Sp(ue)} first · ${vt??`automatic`}`}:st?{icon:`⏳`,label:`Building ${Sp(de)} Disk`,status:`Queued · ${pt}`}:we?{icon:`🏦`,label:ut,status:`Ready · ${Sy} ${Sp(fe)}${lt}`}:{icon:`🏦`,label:ut,status:`${Sy} ${Sp(fe)}${lt} · tap to queue`,reason:Ee?`disk fill comes first`:`pool not ready (offline, rebuilding or too small)`},At=$d(S,H?ht:me),jt=100*At,Mt=H?gt:Ud(S,me)*At,Nt=`${Qf(np(Mt))}/s`,Pt=mt?yt:Me,Ft=Math.max(0,(pe-De)*de),It=nf(S,me)*tf(S,me),Lt=Math.min(Ft,he),Rt=Mt>0?Lt/Mt+(Ft-Lt)/Math.max(Math.min(Mt,It),Number.MIN_VALUE):1/0,zt=H?WD(Ot):Ee?`—`:WD(Rt),Bt=mt||j&&!ge&&!Te&&Mt>0&&st,Vt=(0,Y.jsx)(ia,{"aria-label":`reformat to unlock disk size`,onClick:Se,title:`Reformat the Byte Foundry to unlock ${be} disks. The Foundry rebuilds automatically up to its previous upgrade levels. Power tiers with Auto-charge and pool compactions restart. The bitrate exponent rises ${ve} → ${ye}.`,type:`button`,variant:`prestige`,children:(0,Y.jsxs)(YD,{children:[(0,Y.jsxs)(`span`,{children:[`🔁 Reformat: unlock `,be,` Disks`]}),(0,Y.jsx)(aO,{children:`Bitrate exponent ${ve} → ${ye} · auto-rebuilds to your highs`})]})}),Ht=Ip(S),Ut=(0,Y.jsx)(ia,{"aria-label":`install first disk`,onClick:v.installStarterDisk,type:`button`,variant:`info`,$pulse:!0,children:(0,Y.jsxs)(YD,{children:[(0,Y.jsxs)(`span`,{children:[`💾 Install `,Sp(de),` Disk`]}),(0,Y.jsx)(aO,{children:`Free · ready at once`})]})}),Wt=_e?Vt:Ht?Ut:(0,Y.jsxs)(ia,{"aria-label":Te?`disk array rebuilding`:ge?`disk ladder complete`:`build disk`,"aria-description":kt.reason?`${kt.status} (${kt.reason})`:kt.status??void 0,disabled:!!Te||ge||H,onClick:ot,title:Te?`Building ${Sp(Te.size)} — ${Math.ceil(Te.remainingSeconds)}s (array offline)`:ge?`All ${pd()} storage pools are complete through ${Sp(de)}`:H?`Smaller sizes are rebuilt first (one staging fill per disk, no provisioning cost) (${Sp(ue)} now); ${Sp(de)} unlocks for provisioning once they are done`:st?`Armed — draws from the pool staging at the pool's fixed bandwidth${Ee?` once Disk Fill is done`:``} (${Oe}/${pe} passes so far)`:we?C.mainGameUnlocked?Ne?`Costs ${Sp(fe)}, paid in ${pe} pass${pe===1?``:`es`} of ${Sp(de)} each (${Oe}/${pe} collected) — creates an empty ${Sp(de)} container; its cache fills it automatically, and once full it is pulled right away to complete a ${Ne} level`:`Costs ${Sp(fe)}, paid in ${pe} pass${pe===1?``:`es`} of ${Sp(de)} each (${Oe}/${pe} collected) — creates an empty ${Sp(de)} container; its cache fills it automatically; it is pulled once its matching tier reaches the matching level`:`Uses ${Sp(fe)} from this Storage Pool. The disk starts empty and fills on its own.`:Ee?`Disk Fill comes first — click to arm this build so it starts the instant it is your turn`:`The pool isn't ready yet (offline, rebuilding or too small) — click to arm this build so it starts as soon as it is (${Oe}/${pe} passes so far)`,type:`button`,variant:ge||H?`neutral`:st?`smart`:we?`info`:`neutral`,$progress:ft?ke:Pt,$pulse:dt,children:[Bt?(0,Y.jsxs)(QD,{children:[(0,Y.jsxs)($D,{children:[kt.icon,` `,mt?xt:`${Sp(de)} Disk…`]}),(0,Y.jsx)(eO,{children:mt?vt?vt[0].toUpperCase()+vt.slice(1):`Reprovisioning`:pt[0].toUpperCase()+pt.slice(1)}),(0,Y.jsxs)(tO,{children:[mt?St:ft?Ae:Math.floor(Pt),`%`]}),(!mt||!vt)&&(0,Y.jsxs)(rO,{style:{color:GO(jt)},title:`Pool fill bandwidth funding this disk`,children:[`📶 `,Nt]}),zt!==`—`&&(0,Y.jsxs)(nO,{title:mt?`Estimated time to fill the current disk at the present rate`:void 0,children:[`⏳ `,mt&&Dt?`~`:``,zt]})]}):(0,Y.jsxs)(YD,{children:[(0,Y.jsxs)(`span`,{children:[kt.icon,` `,kt.label,dt?`…`:``]}),(kt.status||ft)&&(0,Y.jsx)(aO,{children:[kt.status,ft?`${Ae}% this pass`:null].filter(Boolean).join(` · `)})]}),!ft&&!mt&&(0,Y.jsx)(la,{role:`progressbar`,"aria-label":`byte foundry disk build progress`,"aria-valuenow":Math.round(Pt),"aria-valuemin":0,"aria-valuemax":100})]}),Gt=R===null||R===`stream`&&!!se||R===`upgrade`&&C.byteCreated&&Re&&!!Qe||j&&Array.from({length:ee},(e,t)=>`pool-${t+1}`).some(e=>R===e||R?.startsWith(`${e}-`));(0,W.useEffect)(()=>{Gt||ne(null)},[Gt]);let Kt=R===`stream`,qt=null;if(Kt){let e=Yu(C),t=0;for(let e=1;e<=ee;e+=1)t+=Ud(S,e);qt=[{label:`Bitrate now`,value:se},{label:`Base Bitrate`,value:oe(z)},...B===1?[]:[{label:`Compute Boost`,value:`×${B}`}],{label:`Fill multiplier`,value:`${Math.round(e)}%`},...le>0?[{label:`Remaining Ping bonus`,value:`+${Math.round(le)}%`}]:[],{label:`Bitrate exponent`,value:ve},...j&&ee>0?[{label:`Reserved by pools`,value:oe(Math.min(z,t))}]:[],...Qe?[{label:`Upgrade bar drawing`,value:nt}]:[],{label:`Buffer`,value:`${Math.floor(at*10)/10}% full`},{label:`Time to full`,value:V??(O?`Full`:`—`)},...Ie&&!Re?[{label:`After Upgrade Bitrate`,value:`${Ke} (${qe})`}]:[]]}let Jt=R===`upgrade`&&!!Qe,Yt=Jt?[{label:`Draw now`,value:nt},{label:`Base Bitrate`,value:oe(z)},{label:`Data Stream delivers`,value:se},{label:`Progress`,value:`${$f(et)} / ${$f($e)}`},{label:`Time left`,value:it},...Qe.kind===`speed`?[{label:`Bitrate after`,value:DO(z,Ge,`/s`)}]:[{label:`Capacity after`,value:DO(C.capacity,Ve)},...We?[{label:`Bitrate after`,value:DO(z,Ge,`/s`)}]:[]]]:null,Xt=C.byteCreated&&j?(0,Y.jsxs)(HD,{"aria-label":`Disks`,$showDiskPasses:ft||mt,"data-side-panel-top-pair":!0,children:[Wt,ft&&(0,Y.jsxs)(Y.Fragment,{children:[(0,Y.jsx)(la,{role:`progressbar`,"aria-label":`Current disk build pass`,"aria-valuemin":0,"aria-valuemax":100,"aria-valuenow":Ae}),(0,Y.jsxs)(wO,{role:`progressbar`,"aria-label":`Disk build passes completed`,"aria-valuemin":0,"aria-valuemax":pe,"aria-valuenow":Oe,"aria-valuetext":`${Oe} of ${pe} passes`,$progress:Oe/pe*100,children:[(0,Y.jsx)(CO,{"aria-hidden":`true`,"data-provision-pass-segments":!0,children:Array.from({length:pe},(e,t)=>(0,Y.jsx)(`span`,{},t))}),(0,Y.jsx)(`strong`,{"aria-hidden":`true`,children:ct})]})]}),mt&&(0,Y.jsxs)(Y.Fragment,{children:[(0,Y.jsx)(la,{role:`progressbar`,"aria-label":`Current disk refill during reprovisioning`,"aria-valuemin":0,"aria-valuemax":100,"aria-valuenow":St}),(0,Y.jsxs)(wO,{role:`progressbar`,"aria-label":`${Sp(ue)} disks restored`,"aria-valuemin":0,"aria-valuemax":9,"aria-valuenow":Ct,"aria-valuetext":`${Ct} of 9 disks restored`,$progress:Ct/9*100,children:[(0,Y.jsx)(CO,{"aria-hidden":`true`,"data-reprovision-disk-segments":!0,children:Array.from({length:9},(e,t)=>(0,Y.jsx)(`span`,{},t))}),(0,Y.jsxs)(`strong`,{"aria-hidden":`true`,children:[Ct,`/`,9]})]})]}),M&&!Ht&&(0,Y.jsx)(UD,{children:C.mainGameUnlocked?`Disks fill with Foundry data and automatically complete matching Factory levels. Then they refill.`:`Building uses data from this Storage Pool. A finished disk fills and refills.`})]}):null;return(0,Y.jsxs)(ID,{$tabletSinglePage:r&&C.mainGameUnlocked&&!w,$multiplePools:ee>1,children:[(0,Y.jsxs)(L9,{show:!g&&T,children:[n&&(0,Y.jsx)(Yw,{capRaisable:bc(S),claimOfflineAdReward:y,dismissOfflineProgress:b,offlineProgress:x}),(0,Y.jsx)(Z7,{title:`Byte Foundry`,help:V5(`foundry`,S)}),(0,Y.jsx)(ED,{mission:D,onShown:e.actions?.recordMissionShown,onContinue:C.mainGameUnlocked&&D?.now.action?o:void 0}),s&&m&&!D2(S,`power`)&&qc(S,{kind:`powerPageUnlocked`})&&(0,Y.jsx)(ia,{type:`button`,variant:`primary`,onClick:()=>s(),children:`⚡ Power is unlocked: open it`}),(0,Y.jsxs)(fO,{"aria-label":`Data Stream`,$boosted:LT(C),"data-side-panel-top-pair":!0,children:[(0,Y.jsx)(xO,{as:C.mainGameUnlocked?`div`:`section`,"aria-label":C.mainGameUnlocked?void 0:`data stream balance`,$progress:at,children:(0,Y.jsxs)(mO,{children:[(0,Y.jsxs)(gO,{children:[(0,Y.jsx)(_O,{children:P?(0,Y.jsx)(hO,{type:`button`,"aria-expanded":te,"aria-controls":I,onClick:()=>F(e=>!e),children:(0,Y.jsxs)(`span`,{children:[(0,Y.jsx)(iE,{children:`🌊`}),`Data Stream`]})}):(0,Y.jsxs)(`span`,{children:[(0,Y.jsx)(iE,{children:`🌊`}),`Data Stream`]})}),(0,Y.jsx)(LD,{$bonusActive:le>0,children:kp(S)?OO(C.capacity,C.byteCreated):EO(C.bits,C.capacity,C.byteCreated,!k)}),se&&(0,Y.jsxs)(yO,{ref:Kt?re:void 0,$color:GO(ce),title:`Delivered bitrate at ${Math.round(ce)}% fill multiplier`,"aria-label":`data stream bitrate ${se}, show bitrate details`,"aria-haspopup":`dialog`,"aria-expanded":Kt,"aria-controls":Kt?`data-stream-speed-details`:void 0,onClick:()=>ae(`stream`),children:[`📶 `,se]}),Kt&&(0,Y.jsx)(k7,{anchorRef:re,id:`data-stream-speed-details`,onClose:ie,title:`Data Stream bitrate`,rows:qt}),(0,Y.jsx)(UO,{capacityText:OO(C.capacity,C.byteCreated),bonusPercent:le,timeLeftText:V,ariaLabel:`data stream fill-based bitrate multiplier`})]}),(0,Y.jsx)(la,{role:`progressbar`,"aria-label":`data stream bit balance`,"aria-valuenow":C.bits,"aria-valuemin":0,"aria-valuemax":C.capacity})]})}),C.byteCreated&&Re&&(0,Y.jsxs)(SO,{"aria-label":G?`upgrade bitrate`:`upgrade capacity`,as:`section`,title:G?`Upgrading Bitrate — pulling the Data Stream's Bitrate into the bar`:`Upgrading to ${Ue} — pulling the Data Stream's base Bitrate into the bar`,children:[(0,Y.jsxs)(QD,{children:[(0,Y.jsxs)($D,{children:[(0,Y.jsx)(iE,{children:`⏫`}),`Upgrading`,(0,Y.jsx)(ZD,{children:`…`})]}),(0,Y.jsxs)(eO,{children:[(0,Y.jsx)(iE,{children:G?`📶`:`🌊`}),G?DO(z,Ge,`/s`):DO(C.capacity,Ve)]}),(0,Y.jsxs)(tO,{children:[Math.floor(Ze),`%`]}),(0,Y.jsxs)(yO,{ref:Jt?re:void 0,$color:GO(tt),style:{gridColumn:3,gridRow:1,alignSelf:`start`,justifySelf:`end`},title:`Upgrade draw at a constant 1x Bitrate`,"aria-label":`upgrade draw bitrate ${nt}, show bitrate details`,"aria-haspopup":`dialog`,"aria-expanded":Jt,"aria-controls":Jt?`upgrade-speed-details`:void 0,onClick:()=>ae(`upgrade`),children:[`📶 `,nt]}),Jt&&(0,Y.jsx)(k7,{anchorRef:re,id:`upgrade-speed-details`,onClose:ie,title:Qe.kind===`speed`?`Upgrade Bitrate draw`:`Upgrade Capacity draw`,rows:Yt}),(0,Y.jsxs)(nO,{children:[`⏳ `,it]})]}),(0,Y.jsx)(iO,{$fill:Math.min(1,Math.max(0,Ze/100)),"aria-hidden":`true`}),(0,Y.jsx)(la,{role:`progressbar`,"aria-label":`data stream upgrade progress`,"aria-valuenow":Math.round(Ze),"aria-valuemin":0,"aria-valuemax":100})]}),(A||C.byteCreated&&!Re)&&(0,Y.jsxs)(VD,{children:[A&&(0,Y.jsxs)(ia,{"aria-label":`compile 8 bits into a Byte`,onClick:v.combineIntroByte,type:`button`,variant:`primary`,$progress:Je,children:[(0,Y.jsx)(ca,{children:`🔗 Compile into a Byte`}),(0,Y.jsx)(la,{role:`progressbar`,"aria-label":`byte foundry compile progress`,"aria-valuenow":C.bits,"aria-valuemin":0,"aria-valuemax":8})]}),C.byteCreated&&!Re&&(0,Y.jsx)(JD,{children:!Re&&(0,Y.jsxs)(Y.Fragment,{children:[(0,Y.jsx)(ia,{"aria-label":`upgrade data stream capacity`,disabled:!Fe,onClick:v.pickIntroCapacityMilestone,title:Fe?`Pull the Data Stream's base Bitrate into the upgrade; its bar filling makes Capacity ten times bigger${We?` and raises Bitrate with it`:``}`:Pe?`Upgrade Bitrate first: it is much quicker`:`Capacity is already at its maximum`,"aria-description":Fe?`Costs ${$f(ze)}; capacity ${Ue}${We?` and bitrate ${Ke}`:``} after upgrading`:void 0,type:`button`,variant:Fe?`prestige`:`neutral`,children:(0,Y.jsxs)(YD,{children:[(0,Y.jsx)(`span`,{children:We?`Upgrade`:`Upgrade Capacity`}),(0,Y.jsx)(aO,{children:Fe?`🏷️ ${$f(ze)} · holds ${He}${We?` · 📶 ${qe}`:``}`:Pe?`Upgrade Bitrate first`:`Max capacity`})]})}),!We&&(0,Y.jsx)(ia,{"aria-label":`upgrade data stream bitrate`,disabled:!Ie,onClick:v.queueIntroSpeedUpgrade,title:Ie?`Pull the Data Stream's base Bitrate into the upgrade; its bar filling raises Bitrate`:`Base Bitrate cannot exceed Capacity^${ve} — upgrade Capacity first`,"aria-description":Ie?`Costs ${$f(Be)}; bitrate ${Ke} after upgrading`:void 0,type:`button`,variant:Ie?`prestige`:`neutral`,children:(0,Y.jsxs)(YD,{children:[(0,Y.jsx)(`span`,{children:`Upgrade Bitrate`}),(0,Y.jsx)(aO,{children:Ie?`🏷️ ${$f(Be)} · ${qe} faster`:`Needs Capacity`})]})})]})})]}),P&&(0,Y.jsx)(PT,{state:S,speed:N,maximum:ee,id:I,hidden:!te,onSave:v.saveFoundrySpeed},`${ee}:${N}`)]}),!C.byteCreated&&(0,Y.jsx)(RD,{ref:a,"aria-label":`ping to generate a bit`,disabled:O,onClick:v.tapIntroBit,type:`button`,children:`👆 Ping`}),(!g||!w)&&Xt]}),Array.from({length:Math.max(j?ee:0,_)},(t,n)=>{let r=n+1;if(!j||r>ee){let t=J[n].symbol;return(0,Y.jsx)(V9,{id:`pool-${r}`,title:`${t} Power`,onOpenChange:(e,{byPlayer:t}={})=>{e&&t&&d(r)},children:n=>{let i=e=>{n.wide?n.show(e):p(e=>e.tier===r?{...e,power:h||!e.power}:{tier:r,power:!0})},a=(a=!1)=>(0,Y.jsx)(sO,{$selected:n.wide&&!a&&n.open,"data-tier-stack":r,"data-tier-detail":a||void 0,children:(0,Y.jsx)(cO,{$power:!0,"aria-label":`${t} Power card`,children:(0,Y.jsx)(IE,{game:e,requestedBoostTierIndex:r,embedded:!0,collapsed:!a&&(n.wide||!(h||f.tier===r&&f.power)),onOpen:a?void 0:i,phoneToggle:!n.wide&&!h,boostStatus:RE(Jg(C),r),tierLabel:t})})});return(0,Y.jsxs)(Y.Fragment,{children:[a(),n.wide&&n.render((0,Y.jsxs)(`div`,{style:{display:`grid`,gap:`.65rem`},children:[Xt,a(!0)]}))]})}},r)}let i=nf(S,r),a=Jd(S,r),o=Kd(S,r),c=o>0?NO(a/o*100):0,l=a>=o,y=Qd(S,r),b=Zd(S,r),x=Md(C,r,ee),w=jd(C,r),T=`${I}-pool-${r}`,E=qD(a,o,i*e_(C,r)*$d(S,r),x),D=Uh(S,r),O=Ce.filter(e=>md(e)===r),k=L===r,A=(e,{byPlayer:t}={})=>{u(t=>e?r:(t??ee)===r?0:t),t&&d(t=>e?r:t===r?null:t)},M=J[r-1]?.symbol??`#${r}`,N=e=>`${Qf(np(e))}/s`,te=N(i*tf(S,r)),F=R===`pool-${r}`||R?.startsWith(`pool-${r}-`),ne=null,oe=Ud(S,r);if(F){let e=0;for(let t=1;t<r;t+=1)e+=Ud(S,t);let t=Xd(S,r);ne=[{label:`Fill bandwidth now`,value:te},{label:`Available (before multiplier)`,value:N(i)},{label:`Bandwidth (theoretical)`,value:N(oe)},{label:`Data Stream bitrate`,value:N(z)},...r>1?[{label:`Taken by earlier pools`,value:N(Math.min(z,e))}]:[],{label:`Fill multiplier`,value:`${Math.round(t)}%`},{label:`Ping bonus (refill and transfers)`,value:`+${Math.round(b)}%`},{label:`Staging`,value:`${Math.floor(c*10)/10}% full`},{label:`Time to full`,value:E??(l?`Full`:`—`)},...D?[{label:`Draining to Data Lake`,value:N(oe*$d(S,r))}]:[]]}return(0,Y.jsx)(V9,{id:`pool-${r}`,onOpenChange:A,open:k,title:`${M} Pool`,children:t=>{let n=(n=!1)=>{let u=g&&t.wide?`pool-${r}-${n?`detail`:`list`}`:`pool-${r}`,d=R===u,D=e=>n||!t.wide&&(h||f.tier===r&&!!f[e]),k=Jg(C),A=g&&m&&(oh(S,r)||_>=r),j=(e,i)=>{t.wide?n||t.show(i):p(t=>t.tier===r?{...t,[e]:h||!t[e]}:{tier:r,[e]:!0})},N=g?D(`pool`):t.open,F=D(`lake`),I=D(`power`),L=RE(k,r),z=(0,Y.jsxs)(dO,{$panel:!g&&t.wide,children:[P&&(0,Y.jsx)(PT,{id:T,label:`Pool speed`,state:S,speed:x,maximum:ee,followsDataStream:w===null,onSave:e=>v.savePoolFoundrySpeed(r,e),onFollowDataStream:w===null?void 0:()=>v.savePoolFoundrySpeed(r,null)},`${ee}:${x}:${w}`),(0,Y.jsxs)(uO,{children:[O.map(e=>(0,Y.jsx)(rE,{actions:v,size:e,state:S},e)),!g&&(0,Y.jsx)(gD,{actions:v,onOpenPower:s,state:S,bare:!0,tierIndex:r})]})]}),B=(0,Y.jsxs)(Y.Fragment,{children:[(0,Y.jsxs)(oO,{"data-foundry-pool":r,"aria-label":`pool ${r}`,$boosted:!g&&zT(C,r),children:[(0,Y.jsxs)(TO,{$progress:c,children:[(0,Y.jsx)(pO,{type:`button`,onClick:()=>{b>=100&&R0(),v.tapPoolBuffer(r)},"aria-label":`ping pool ${r} staging`}),(0,Y.jsxs)(mO,{children:[(0,Y.jsxs)(gO,{children:[(0,Y.jsx)(_O,{children:(0,Y.jsxs)(hO,{type:`button`,"aria-expanded":N,"aria-controls":t.wide?t.controls:N&&P?T:void 0,"aria-label":g?`${M} Pool`:t.wide?`pool ${r} details`:`${N?`collapse`:`expand`} pool ${r}`,onClick:g?e=>j(`pool`,e):t.toggle,children:[(0,Y.jsxs)(vO,{"aria-hidden":`true`,children:[(0,Y.jsx)(iE,{children:`💧`}),M]}),(0,Y.jsx)(`span`,{children:`Pool`})]})}),(0,Y.jsx)(MO,{bits:a,capacity:o,poolIndex:r,bonusActive:b>0,fullForDisplay:l||kp(S,r)}),(0,Y.jsxs)(yO,{ref:d?re:void 0,$color:GO(y),title:`Available fill bandwidth at ${Math.round(y)}% fill multiplier`,"aria-label":`pool ${r} bandwidth ${te}, show bandwidth details`,"aria-haspopup":`dialog`,"aria-expanded":d,"aria-controls":d?`pool-${r}-speed-details`:void 0,onClick:()=>ae(u),children:[`📶 `,te]}),d&&(0,Y.jsx)(k7,{anchorRef:re,id:`pool-${r}-speed-details`,onClose:ie,title:`${M} Pool bandwidth`,rows:ne,note:i>=oe?void 0:r>1?`Limited by the Data Stream: earlier pools take their Bandwidth first.`:`Limited by the Data Stream's own bitrate.`}),(0,Y.jsx)(UO,{capacityText:wp(o,r),bonusPercent:b,timeLeftText:E,bufferNoun:`staging`,ariaLabel:`pool ${r} fill-based bandwidth multiplier`})]}),(0,Y.jsx)(PO,{"aria-hidden":`true`,children:`👆 Tap to speed up`}),(0,Y.jsx)(la,{role:`progressbar`,"aria-label":`pool ${r} staging`,"aria-valuenow":Math.round(c),"aria-valuemin":0,"aria-valuemax":100})]})]}),(0,Y.jsx)(FD,{poolIndex:r,state:S}),!g&&!N&&(0,Y.jsx)(lO,{children:(0,Y.jsx)(gD,{actions:v,onOpenPower:s,state:S,bare:!0,section:`header`,tierIndex:r})}),g?N&&z:t.render(z)]}),g&&(0,Y.jsx)(cO,{"aria-label":`${M} Lake card`,children:(0,Y.jsx)(gD,{actions:v,state:S,bare:!0,section:F?void 0:`header`,tierIndex:r,expanded:F,onOpenPower:s,onToggle:e=>j(`lake`,e)})}),A&&(0,Y.jsx)(cO,{$power:!0,"aria-label":`${M} Power card`,children:(0,Y.jsx)(IE,{game:e,requestedBoostTierIndex:r,embedded:!0,collapsed:!I,onOpen:n?void 0:e=>j(`power`,e),phoneToggle:!t.wide&&!h,boostStatus:L,tierLabel:M})})]});return g?(0,Y.jsx)(sO,{$selected:t.wide&&!n&&t.open,$boosted:zT(C,r),"data-tier-stack":r,"data-tier-detail":n||void 0,children:B}):B};return(0,Y.jsxs)(Y.Fragment,{children:[n(),g&&t.wide&&t.render((0,Y.jsxs)(`div`,{style:{display:`grid`,gap:`.65rem`},children:[Xt,n(!0)]}))]})}},r)}),xe]})},YO=({challenge:e,onExit:t,hasPausedPurge:n=!1})=>{let[r,i]=(0,W.useState)(!1);return(0,Y.jsxs)(Y.Fragment,{children:[(0,Y.jsx)(ia,{"aria-label":`Exit challenge ${e.id} ${e.codename}`,onClick:()=>i(!0),title:`Abandon this challenge with no reward`,type:`button`,variant:`prestige`,children:`Exit`}),(0,Y.jsx)(nS,{confirmLabel:`Exit challenge`,onCancel:()=>i(!1),onConfirm:()=>{i(!1),t()},open:r,title:`Exit ${e.id}?`,children:(0,Y.jsxs)(`p`,{children:[`You’ll lose this challenge’s progress and earn no reward.`,n?` Your previous Purge resumes where you left off.`:` This challenge was started before Purge pausing was available, so the Factory will start a fresh cycle.`]})})]})},XO=q.section`
  min-width: 0;
  --challenge-accent: ${e=>e.theme.color.accent};
  padding: .12rem .72rem;
  background:
    linear-gradient(105deg, color-mix(in srgb, var(--challenge-accent) 11%, transparent), transparent 72%),
    ${e=>e.theme.color.surfaceRaised};
  border: 1px solid ${e=>e.theme.color.border};
  border-radius: ${e=>e.theme.radius.md};
  color: ${e=>e.theme.color.text};
`,ZO=q.div`
  display: grid;
  grid-template-columns: minmax(0, 1fr) auto;
  align-items: center;
  column-gap: .6rem;
`,QO=q.button`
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
`,$O=q.span`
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
`,ek=q.span`
  color: ${e=>e.theme.color.textMuted};
  flex: none;
`,tk=q.span`
  display: inline-flex;
  align-items: center;
  gap: .25rem;
  white-space: nowrap;
  color: ${e=>e.theme.color.textMuted};
  font-size: ${e=>e.theme.type.scale.sm.size};
  font-variant-numeric: tabular-nums;
  svg { width: .9rem; height: .9rem; color: var(--challenge-accent); flex: none; }
`,nk=q.p`
  margin: .15rem 0 .4rem;
  color: ${e=>e.$warning?e.theme.color.warn:e.theme.color.textMuted};
  font-size: ${e=>e.theme.type.scale.sm.size};
  overflow-wrap: anywhere;
`,rk=q.details`
  padding: 0 .5rem;
  margin-block: 0 .4rem;
  border-inline-start: 2px solid var(--challenge-accent);
  background: color-mix(in srgb, var(--challenge-accent) 9%, transparent);
  border-radius: .34rem;
  font-size: ${e=>e.theme.type.scale.sm.size};
  line-height: 1.35;
  summary {
    cursor: pointer; min-height: 44px; display: flex; align-items: center; gap: .5rem; list-style: none;
    &:focus-visible { outline: 2px solid var(--challenge-accent); }
    &::-webkit-details-marker { display: none; }
  }
  strong { flex: none; font-family: ${e=>e.theme.font.mono}; color: ${e=>e.theme.color.accent}; }
  .help-arrow { margin-inline-start: auto; }
  &[open] .help-arrow { transform: rotate(180deg); }
  p { margin: 0 0 .5rem; }
`,ik=q.div`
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
`,ak=q.ul`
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
`,ok=()=>(0,Y.jsxs)(`svg`,{viewBox:`0 0 16 16`,"aria-hidden":`true`,fill:`none`,stroke:`currentColor`,strokeWidth:`1.5`,strokeLinecap:`round`,children:[(0,Y.jsx)(`circle`,{cx:`8`,cy:`8`,r:`5.75`}),(0,Y.jsx)(`path`,{d:`M8 4.7V8l2 1.4`})]}),sk=({state:e,onExit:t,children:n})=>{let[r,i]=(0,W.useState)(!1),a=(0,W.useId)(),o=Q(e);if(!o)return null;let s=Z1(e.challenges.activeSeconds),c=o.goal===8e100?null:Q1(o.goal),l=o.effect===`writeLock`&&(e.challenges.run?.haltSeconds??0)>0,u=r0(e),d=o.effect===`writeLock`&&!l?[]:a0(e);return(0,Y.jsxs)(XO,{"aria-label":`active challenge banner`,children:[(0,Y.jsxs)(ZO,{children:[(0,Y.jsxs)(QO,{"aria-expanded":r,"aria-controls":a,"aria-label":`${o.id} ${o.codename} details`,onClick:()=>i(e=>!e),type:`button`,children:[(0,Y.jsx)($O,{children:o.id}),o.codename,(0,Y.jsx)(ek,{"aria-hidden":`true`,children:r?`▴`:`▾`})]}),(0,Y.jsxs)(tk,{role:`timer`,"aria-label":`Elapsed time`,children:[(0,Y.jsx)(ok,{}),` `,s]})]}),u&&(0,Y.jsxs)(rk,{children:[(0,Y.jsxs)(`summary`,{"aria-label":`F1 for help: ${u.cue}`,children:[(0,Y.jsx)(`strong`,{"aria-hidden":`true`,children:`F1?`}),(0,Y.jsx)(`span`,{children:u.cue}),(0,Y.jsx)(`span`,{className:`help-arrow`,"aria-hidden":`true`,children:`⌄`})]}),(0,Y.jsx)(`p`,{children:u.detail})]},u.cue),c&&(0,Y.jsxs)(nk,{children:[`Purge target: `,(0,Y.jsx)(`strong`,{children:c})]}),d.map(e=>(0,Y.jsx)(nk,{$warning:l,"aria-label":`challenge status: ${e}`,children:e},e)),n,(0,Y.jsx)(ik,{id:a,hidden:!r,children:r&&(0,Y.jsxs)(Y.Fragment,{children:[(0,Y.jsx)(ak,{role:`list`,"aria-label":`Challenge rules`,children:o.rules.map(e=>(0,Y.jsx)(`li`,{children:e},e))}),(0,Y.jsx)(`div`,{className:`challenge-exit`,children:(0,Y.jsx)(YO,{challenge:o,hasPausedPurge:!!e.challenges.pausedFactory,onExit:t})})]})})]})},ck=q.b`
  color: ${e=>e.theme.color.text};
  font-size: 1.25em;
  padding: 0.25em 0;
  font-variant-numeric: tabular-nums;
`,lk=q.dl`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(100%, 7.5rem), 1fr));
  gap: 0.35rem;
  margin: 0;
  min-width: 0;
`,uk=q.div`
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
`,dk=q.p`
  color: ${({theme:e})=>e.color.textMuted};
  font-size: 0.8rem;
  line-height: 1.4;
  margin: 0.3rem 0 0;
  overflow-wrap: anywhere;
`;function fk({stats:e,note:t}){return(0,Y.jsxs)(Y.Fragment,{children:[(0,Y.jsx)(lk,{children:e.map(([e,t,n])=>(0,Y.jsxs)(uk,{children:[(0,Y.jsx)(`dt`,{children:e}),(0,Y.jsxs)(`dd`,{children:[t,n&&(0,Y.jsx)(`small`,{children:n})]})]},e))}),t&&(0,Y.jsx)(dk,{children:t})]})}var pk=`2.5rem`,mk=e=>K`
  @media (orientation: landscape) {
    @container game-pane (min-width: 52rem) { ${e} }
  }
`,hk=q.main`
  width: ${e=>e.$sprint?`100%`:`min(880px, calc(100% - 2rem))`};
  margin: 0 auto;
  display: flex;
  flex-direction: column;
  gap: 0.85rem;
  padding: ${e=>e.$sprint?e.theme.space.xs:`var(--tens-phone-page-top, calc(1.25rem + env(safe-area-inset-top)))`} 0 calc(1.25rem + env(safe-area-inset-bottom) + ${e=>e.$hasProgressBar?pk:`0px`});
  font-variant-numeric: tabular-nums;

  ${e=>e.$tabletSinglePage&&K`
    width: min(620px, calc(100% - 2rem));
    ${mk(K`
      width: min(970px, calc(100% - 3rem));
      padding-top: calc(1rem + env(safe-area-inset-top));
      gap: .75rem;
    `)}
  `}
`,gk=K`
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
`,_k=q.div`
  display: flex;
  flex-direction: column;
  gap: ${e=>e.theme.space.xs};

  ${e=>e.$tabletSinglePage&&mk(K`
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
`,vk=jn`
  from { opacity: 0; transform: translateY(4px); }
  to { opacity: 1; transform: translateY(0); }
`,yk=q.p`
  margin: 0;
  text-align: center;
  color: ${e=>e.theme.color.textMuted};
  font-size: 0.8rem;
`,bk=q.div`
  display: grid;
  grid-template-columns: minmax(0, 1fr) 6.5rem 9rem;
  column-gap: ${e=>e.theme.space.sm};
  width: 100%;
  box-sizing: border-box;
  padding: 0 ${e=>e.theme.space.xs} 0 ${e=>e.theme.space.md};
  /* TierLine's 3px accent edge, so the tracks line up. */
  border-left: 3px solid transparent;
  color: ${e=>e.theme.color.textMuted};
  font-size: 0.7rem;

  > span:not(:first-child) { text-align: center; }

  @container game-pane (max-width: 40rem) {
    grid-template-columns: minmax(0, 1fr) 5.7rem 7.9rem;
    column-gap: 6px;
    padding: 0 3px 0 ${e=>e.theme.space.sm};
  }

  @container game-pane (max-width: 24.5rem) {
    grid-template-columns: minmax(0, 1fr) 5.9rem 7.3rem;
  }

  @container game-pane (max-width: 21rem) {
    grid-template-columns: minmax(0, 1fr) 5.9rem 6.9rem;
    column-gap: 4px;
  }

  /* Two tier columns on a wide tablet: one heading row would line up with neither. */
  ${e=>e.$tabletSinglePage&&mk(K`display: none;`)}
`,xk=q(H9)`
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
  animation: ${e=>e.$animateReveal?K`${vk} 0.4s ease-out`:`none`};
  ${e=>e.$boosted&&VT}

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
`,Sk=e=>K`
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
`,Ck=q.span`
  color: ${e=>e.theme.color.textMuted};
  font-size: 0.8rem;
  font-weight: 400;
  margin-left: auto;
  white-space: nowrap;
`,wk=q.div`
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
`,Tk=q(H9)`
  ${Sk(`#0e7490`)}
`,Ek=q(H9)`
  ${Sk(`#1d4ed8`)}
`,Dk=q(H9)`
  ${Sk(`#8b5cf6`)}
`,Ok=q(H9)`
  ${Sk(`#c2410c`)}
`,kk=q.div`
  display: flex;
  flex-direction: column;
  gap: 0.4rem;

  > * {
    min-width: 0;
  }

  ${e=>e.$tabletSinglePage&&mk(K`
    &:has(> :nth-child(2)) {
      display: grid;
      grid-template-columns: repeat(2, minmax(0, 1fr));
      gap: .8rem;
    }
  `)}
`,Ak=q(H9)`
  align-items: center;
  text-align: center;

  ${e=>e.$actionable&&K`
    cursor: pointer;

    &:hover {
      filter: brightness(1.15);
    }
  `}

  ${e=>e.$actionable&&K`
    &:focus-visible {
      outline: 2px solid ${e.theme.color.warn};
      outline-offset: 2px;
    }
  `}

`,jk=q.button.attrs({type:`button`})`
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
`,Mk=q.p`
  color: ${e=>e.theme.color.textMuted};
  margin: 0;
`,Nk=q.b`
  color: ${e=>e.theme.color.warn};
  font-size: 1.25em;
  ${Hi`text-shadow: 0 0 10px color-mix(in srgb, ${e=>e.theme.color.warn} 55%, transparent);`}
`,Pk=q(ck)`
  font-family: ${e=>e.theme.font.body};
  font-size: ${e=>e.theme.type.scale.hero.size};
  line-height: ${e=>e.theme.type.scale.hero.lineHeight};
  padding: 0;
  ${Hi`
    font-family: ${e=>e.theme.font.display};
    letter-spacing: 0.02em;
    text-shadow: 0 2px 0 ${e=>e.theme.game.depth}, 0 0 18px color-mix(in srgb, ${e=>e.theme.game.glow} 45%, transparent);
  `}
`,Fk=q(Mk)`
  text-align: center;
  font-size: ${e=>e.theme.type.scale.sm.size};
  line-height: 1;
  position: absolute;
  left: 0;
  right: 0;
  top: 100%;
  margin-top: 0.1rem;
  pointer-events: none;
`,Ik=q.div`
  position: relative;
`,Lk=q.div`
  display: flex;
  gap: 3px;
  margin-top: 0.5rem;
  width: 100%;
`,Rk=q.span`
  background: ${e=>e.theme.color.surfaceSunken};
  border-radius: 2px;
  flex: 1;
  height: 0.4rem;
  ${Hi`
    border-radius: 3px;
    box-shadow: inset 0 1px 2px ${e=>e.theme.game.bevelLow};
    height: 0.55rem;
  `}
  min-width: 0;
  overflow: hidden;
`,zk=q.span`
  background: ${e=>e.theme.color.accent};
  display: block;
  height: 100%;
  transition: width ${e=>e.theme.motion.duration.slow} ${e=>e.theme.motion.easing.out};
  width: ${e=>e.$fraction*100}%;
  ${Hi`
    background: linear-gradient(to bottom, color-mix(in srgb, ${e=>e.theme.game.glow} 70%, #fff), ${e=>e.theme.game.glow});
    box-shadow: 0 0 8px color-mix(in srgb, ${e=>e.theme.game.glow} 70%, transparent);
  `}

  @media (prefers-reduced-motion: reduce) {
    transition: none;
  }
`,Bk=q.div`
  background: ${e=>e.theme.color.surfaceRaised};
  border-top: 1px solid ${e=>e.theme.color.border};
  bottom: ${HS};
  left: 0;
  padding: ${e=>e.$interactive?`0.25rem`:`0.5rem`} calc(0.75rem + env(safe-area-inset-left)) ${e=>e.$interactive?`0.25rem`:`0.5rem`} calc(0.75rem + env(safe-area-inset-right));
  position: fixed;
  right: 0;
  z-index: 39;
  ${Hi`
    border-top: 2px solid color-mix(in srgb, ${e=>e.theme.game.frame} 60%, ${e=>e.theme.color.border});
    box-shadow: 0 -4px 14px ${e=>e.theme.game.depth};
  `}
  ${e=>e.$transparentTrack&&K`
    background: transparent;
    border-top-color: transparent;
    box-shadow: none;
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
`,Vk=q.div.attrs(e=>ra({style:e.style,$progress:e.$percent}))`
  ${e=>na({$progress:e.$percent,$progressColor:e.theme.color.accent,theme:e.theme})}
  align-items: center;
  border-radius: ${e=>e.theme.radius.pill};
  display: flex;
  height: 1.5rem;
  justify-content: center;
  margin: 0 auto;
  max-width: min(880px, calc(100vw - 2rem));
  width: 100%;
  ${Hi`
    border: 1.5px solid color-mix(in srgb, ${e=>e.theme.game.frame} 55%, ${e=>e.theme.color.border});
    box-shadow: inset 0 2px 3px ${e=>e.theme.game.bevelLow};
  `}
  ${e=>e.$transparentTrack&&K`
    --purge-fill: color-mix(in srgb, ${e.theme.color.accent} 38%, ${e.theme.color.surfaceSunken});
    background: linear-gradient(to right,
      var(--purge-fill) 0 var(--fill-start, 0%),
      transparent var(--fill-start, 0%) 100%);
    border-color: transparent;
    box-shadow: none;
  `}
`,Hk=q(Vk).attrs({as:`button`})`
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
`,Uk=q.span`
  ${e=>e.$transparentTrack&&K`
    text-shadow: 0 0 2px ${e.theme.color.page}, 0 0 4px ${e.theme.color.page};
  `}
  color: ${e=>e.theme.color.text};
  font-size: ${e=>e.theme.type.scale.xs.size};
  font-weight: 600;
`,Wk=q(Ak)`
  box-shadow: none;
  padding: 0.5rem 1rem;
`,Gk=q.ul`
  color: ${e=>e.theme.color.textMuted};
  font-size: 0.8em;
  margin: 0.5rem 0 0;
  padding-left: 1.1rem;
  text-align: left;

  li {
    margin: 0.15rem 0;
  }
`,Kk=q.div`
  background: ${e=>e.theme.color.page};
  display: flex;
  flex-direction: ${e=>e.$compressed?`row`:`column`};
  gap: ${e=>e.$compressed?`0.5rem`:`0.6rem`};
  ${e=>e.$sticky&&K`
    position: sticky;
    top: ${e.$belowBar?`${e.$belowBarHeight}px`:`env(safe-area-inset-top)`};
    z-index: 100;
    /* Keep the sticky background from flickering while scrolling in Chromium. */
    will-change: transform;
  `}
  ${Hi`
    background: ${e=>e.$compressed?e.theme.color.page:`transparent`};
  `}

  ${e=>e.$compressed&&K`
    box-shadow: ${e.theme.shadow.md};
    padding: 0.25rem 0;

    ${Ak} {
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
    ${ck} {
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
`,qk=q.div`
  height: 16px;
  margin-top: calc(-0.85rem - 16px);
`,Jk=q.div`
  align-items: center;
  column-gap: ${e=>e.theme.space.sm};
  display: flex;
  grid-area: name;
  min-width: 0;
  width: 100%;
`,Yk=q.div`
  grid-area: details;
  font-size: ${e=>e.theme.type.scale.xs.size};
  line-height: ${e=>e.theme.type.scale.xs.lineHeight};
  margin-top: ${e=>e.theme.space.xs};
  padding-top: ${e=>e.theme.space.xs};
  border-top: 1px solid ${e=>e.theme.color.border};
`,Xk=q.div`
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
`,Zk=q.div`
  height: ${e=>e.$height}px;

  [data-pane] & {
    display: none;
  }
`,Qk=q.p`
  color: ${e=>e.theme.color.textMuted};
  font-size: ${e=>e.theme.type.scale.sm.size};
  line-height: ${e=>e.theme.type.scale.sm.lineHeight};
  margin: 0;
`,$k=q.p`
  color: ${e=>e.theme.color.textMuted};
  margin: 0;
`,eA=q.h3`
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
`,tA=q.span`
  cursor: pointer;
  flex-shrink: 0;
  min-width: 2.2rem;

  &:focus-visible {
    outline: 2px solid ${e=>e.theme.color.accent};
    outline-offset: 2px;
    border-radius: ${e=>e.theme.radius.sm};
  }
`,nA=q.details`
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
  summary:has(${wk}) {
    pointer-events: none;
    width: 100%;
  }

  summary:has(${wk}) h2 {
    pointer-events: auto;
  }

  p {
    margin-top: 0.3rem;
  }
`,rA=q.span`
  color: ${e=>e.theme.color.text};
  font-size: ${e=>e.theme.type.scale.sm.size};
  line-height: ${e=>e.theme.type.scale.sm.lineHeight};
  font-variant-numeric: tabular-nums;
  font-weight: 500;
  margin: 0;
  ${gk}

  @container game-pane (max-width: 24.5rem) {
    font-size: ${e=>e.theme.type.scale.xs.size};
    line-height: 1.15;
  }
`,iA=q(ia)`
  grid-area: buy;
  width: 100%;
  font-size: ${e=>e.theme.type.scale.sm.size};
  font-weight: 700;
  min-height: 2rem;
  padding: 0 0.6em;
  ${gk}

  @container game-pane (max-width: 40rem) {
    font-size: ${e=>e.theme.type.scale.xs.size};
    padding: 0 0.5em;
  }
`,aA=q(aa)`
  flex: 0 1 auto;
  min-width: 0;
  overflow: hidden;
  white-space: nowrap;
  text-overflow: ellipsis;
  padding-right: 0.5em;
  font-variant-numeric: tabular-nums;
`,oA=q.span`
  font-weight: 800;
`,sA=q(oa)`
  flex: 1 0 auto;
  text-align: right;
`,cA=q(ia)`
  grid-area: upgrade;
  width: 100%;
  font-size: ${e=>e.theme.type.scale.sm.size};
  min-height: 2rem;
  padding: 0 0.5em;
  ${gk}

  @container game-pane (max-width: 40rem) {
    font-size: ${e=>e.theme.type.scale.xs.size};
    padding: 0 0.4em;
  }
`,lA=(e,t)=>t===`base`?go(e):t===`bytes`?_o(e):`${Z(e)} ${Ln(t)}`,uA=(e,t)=>Math.min(100,Math.round(e/t*100)),dA=e=>(Math.round(e*100)/100).toFixed(2).replace(/\.?0+$/,``),fA=e=>Math.round((e-1)*100),pA=e=>(Math.round((e-1)*100*100)/100).toFixed(2).replace(/\.?0+$/,``),mA=(e,{precise:t=!1}={})=>e>=2?`${dA(e)}x`:`+${t?pA(e):fA(e)}%`,hA=e=>e<60?`${e}s`:e<3600?`${Math.ceil(e/60)}m`:`${Math.ceil(e/3600)}h`,gA=({game:e,showOfflineProgress:t=!0,tabletSinglePage:n=!1,showMission:r=!0,factoryTitleAction:i,onOpenHyperscale:a,hasNotchBalances:o=!1,resetPreview:s=!1})=>{let c=(0,W.useId)(),{actions:l,claimOfflineAdReward:u,dismissOfflineProgress:d,offlineProgress:f,state:p}=e,m=gn(),{purge:h}=p,g=e.goal?null:U5(p),_=r?g:null,v=Ec(p)===0&&(p.era?.count??0)===0&&!Q(p),y=v&&g?.id===`googol`,b=e.goal||!v||y,x=!e.goal&&!y,S=p.resources[zn]>=Mo(p),C=jl(p),w=p.prestigeDoublePpLevel??0,T=Ks(p),E=Gs(h.count,T),D=cl(p),O=iu(p.resources[zn],w,jl(p)),k=y?uA(g.now.progress.current,g.now.progress.target):ql(p.resources[zn],Mo(p)),A=Yl(p.resources[zn],Jl(p)),j=Math.round(A*100),M=p.resources[zn],ee=yo(M),N=go(M),P=!!Q(p)&&xo(p,Q(p).id),te=Q1(Mo(p)),F=P?0:Math.max(1,O),I=C&&S?`Purge (optional — claim accumulated PP)`:`Purge (requires ${te})`,L=P?`${I} — completes the challenge repeat, awards no Purge Points`:`${I} — awards +${Z(F)} Purge Point${F===1?``:`s`}`,[R]=(0,W.useState)(()=>new Set(J.filter(e=>Wl(p)(e)).map(e=>e.id))),[ne,re]=(0,W.useState)(()=>new Set),ie=e=>{ne.has(e)||l?.recordTitleDescriptionOpened?.(),re(t=>{let n=new Set(t);return n.has(e)?n.delete(e):n.add(e),n})},ae=e=>{!e.defaultPrevented&&!e.currentTarget.parentElement.open&&l?.recordTitleDescriptionOpened?.()},oe=(0,W.useRef)(null),z=(0,W.useRef)(new Map),B=(0,W.useRef)(new Map);(0,W.useEffect)(()=>{if(typeof IntersectionObserver>`u`)return;let e=new IntersectionObserver(e=>{e.forEach(e=>{if(e.isIntersecting)return;let t=e.target.dataset.tierId;re(e=>{if(!e.has(t))return e;let n=new Set(e);return n.delete(t),n})})});return oe.current=e,()=>e.disconnect()},[]);let se=e=>(B.current.has(e)||B.current.set(e,t=>{let n=oe.current,r=z.current.get(e);n&&r&&r!==t&&n.unobserve(r),t?(z.current.set(e,t),n&&n.observe(t)):z.current.delete(e)}),B.current.get(e)),[ce,le]=(0,W.useState)(!1),V=`${c}-global-multipliers`,H=()=>{St?(tC(yt.current),le(!0)):le(e=>!e)},ue=Ul(p),de=Q(p),fe=e=>de?.effect===e,pe=de?` — disabled by challenge ${de.id} ${de.codename}`:``,me=h.count===0,he=!!e.buyUnitMode,ge=!!e.buyMaxMode&&Tu(p)&&!he,_e=Io(p),ve=ue&&me&&!de,ye=ue,be=!!de||ye||!!e.goal||Jg(p.intro??{}).length>0,U=ko(p),xe=bu(p),Se=p.purchaseLevels?.[U.id]??1,Ce=Wl(p)(U),we=bl(p),Te=p.purchaseLevels?.[we.id]??1,Ee=p.scaleUpCount??0,De=!!(de||e.goal)||Pc(p),Oe=xl(p),ke=Math.max(0,Se-1),Ae=Math.max(0,Te-1),je=Oe,Me=uA(Ae,je),Ne=!ue&&Ae>=Oe,Pe=we.id===U.id?null:J[J.indexOf(we)+1],Fe=Ee>=J.length?null:Pe?{symbol:Pe.symbol,name:Pe.name}:we.symbol===`QB`&&!fe(`overclockDisabled`)?{symbol:`⚡`,name:`Overclock`}:null,Ie=Ql(p),Le=Number.isInteger(Ie)?String(Ie):Ie.toFixed(2),G=Ie===2?`doubles`:`multiplies by ${Le}`,[Re,ze]=(0,W.useState)(Ce);(0,W.useEffect)(()=>{Ce&&ze(!0)},[Ce]);let Be=wl(p)??0,Ve=Sl(p),He=Ve,Ue=1+Zl(p),We=1+Zl({...p,overclockLastClaimCompletedLevels:null,overclockCount:0}),Ge=1+Ei,Ke=uA(ke,He),qe=!ue&&!fe(`overclockDisabled`)&&ke>=Ve,Je=(p.globalTickspeedMultiplier??null)!==null,Ye=Xl(p),Xe=Ps(p),Ze=Rs(p),Qe=!ue&&!fe(`clockSpeedDisabled`)&&Ze&&Is(p),$e=Vs(p),et=Hs(p),tt=p.owned[U.id]??0,nt=p.lastTierXpConsumed??0,rt=Math.floor(p.purge.xp??0),it=Ws(nt),at=uA(rt,it),ot=$e&&et&&!ue&&!fe(`restageDisabled`)&&rt>=it,st=mA(Us(rt)),ct=[e.savesMeta?.activeSlotId,e.sandboxActive,de?.id,p.era?.count,h.count,ue,p.scaleUpCount,we.id,Be,nt].join(`:`),{requestReset:lt,dialog:ut}=vS(ct),dt=()=>{ot&&lt({key:`restage`,prestige:!0,icon:`🧬`,automated:!!(p.autoXpTickspeed&&(p.autoXpTickspeedEnabled??!0)),title:`Restage?`,confirmLabel:`Restage`,gain:`${st} faster ${U.symbol} ticks`,lose:[`${Z(rt)} XP`,`Your bits`,`Other tiers’ owned units`],note:tt>0?null:`You have no ${U.name} units, so nothing will be left producing.`,keep:[`${U.name} units`,`Completed tier levels`,`Foundry`,`Purge Points`],run:()=>l.consumeXpForLastTierTickspeed(rt)})},ft=(e=!1)=>{if(!S)return;let t=!!de;lt({key:`purge`,showOnly:e===!0,prestige:!0,summaryOnly:ue,automated:(p.autoPurge??null)!==null&&(p.autoPurgeEnabled??!0),title:ve?`Disk full`:t?ue?`Challenge goal reached`:`Complete challenge?`:ue?`Purge ready`:`Purge?`,ariaLabel:ve?`Purge required`:void 0,status:ue?`Production stopped`:void 0,icon:ue?`💾`:`✦`,rewardLabel:t?`Challenge reward`:`Purge reward`,confirmLabel:ve?`Purge now`:t?`Complete challenge`:`Purge`,gain:P?[`Challenge clear`,`No additional PP`]:t?`Unlock ${t0(de)} speed upgrades`:`+${Z(F)} Purge Point${F===1?``:`s`}`,lose:t?[`Progress in this challenge run`]:[`Factory balance`,`Tier levels`,`Accelerate`,`Scale Up`,`Overclock progress`],keep:t?[`Your main run`,`Foundry`,`Permanent progress`]:[`Foundry`,`Existing Purge Points`,`Upgrades`,`Active Power Boosts`],run:l.purge})},pt=()=>{Ne&&lt({key:`scaleUp:${we.id}`,prestige:!0,icon:`⏩`,automated:!!(p.autoScaleUp&&(p.autoScaleUpEnabled??!0)),title:`Scale Up · ${we.symbol}?`,confirmLabel:`Scale Up`,gain:[`×${Le} production`,...Fe?[`Unlock ${Fe.name}`]:[]],lose:[`Factory balance`,`Tier levels`,`Accelerate progress`],keep:[`Foundry`,`Purge Points`,`Permanent upgrades`,`Prior Scale Up bonuses`],run:l.scaleUp})},mt=()=>{qe&&lt({key:`overclock`,prestige:!0,icon:`⚡`,automated:!!(p.autoOverclock&&(p.autoOverclockEnabled??!0)),title:`Overclock?`,confirmLabel:`Overclock`,gain:`Accelerate bonus ×${Ge} per completed ${U.symbol} level`,lose:[`Factory balance`,`Tier levels`,`Accelerate`,`Scale Up bonuses`],keep:[`Foundry`,`Purge Points`,`Permanent upgrades`],run:l.overclock})},ht=(0,W.useRef)(null);(0,W.useEffect)(()=>{!s&&ue&&S&&ht.current!==ct&&(ht.current=ct,ft(!0))});let gt=uA(p.resources.base??0,Fs(p)),[_t,vt]=(0,W.useState)(Ze);(0,W.useEffect)(()=>{Ze&&vt(!0)},[Ze]);let yt=(0,W.useRef)(null),[bt,xt]=(0,W.useState)(!1),St=bt&&!o,Ct=ce&&!St;(0,W.useEffect)(()=>{let e=yt.current;if(o||!e||typeof IntersectionObserver>`u`)return;let t=new IntersectionObserver(e=>{let t=e.at(-1);t?.rootBounds&&(t.boundingClientRect.bottom<=t.rootBounds.top?xt(!0):t.intersectionRatio>=1&&xt(!1))},{threshold:[0,1]});return t.observe(e),()=>t.disconnect()},[o]);let wt=(0,W.useRef)(null),[Tt,Et]=(0,W.useState)(60);(0,W.useEffect)(()=>{let e=wt.current;if(!e||typeof ResizeObserver>`u`)return;let t=new ResizeObserver(()=>Et(e.offsetHeight));return t.observe(e),()=>t.disconnect()},[ye]);let Dt=(0,W.useRef)(!o&&h.count>=10),Ot=(0,W.useRef)(null),kt=(0,W.useRef)(0);return kt.current=ye?Tt:null,(0,W.useEffect)(()=>{let e=yt.current;if(!Dt.current||!e||typeof IntersectionObserver>`u`)return;let t=requestAnimationFrame(()=>{(0,w0.flushSync)(()=>xt(!0)),eC(e,Ot.current,kt.current??XS())});return()=>cancelAnimationFrame(t)},[]),(0,Y.jsxs)(hk,{$hasProgressBar:!!b,$tabletSinglePage:n,"data-tablet-factory":n?``:void 0,$sprint:!!e.goal?.onToggle,children:[(0,Y.jsx)(sk,{onExit:l.exitChallenge,state:p}),ye&&(0,Y.jsxs)(Y.Fragment,{children:[(0,Y.jsxs)(Xk,{ref:wt,"aria-label":`purge available banner`,children:[(0,Y.jsxs)(Qk,{children:[te,` reached — production has stopped.`]}),(0,Y.jsxs)(ia,{"aria-label":L,variant:`prestige`,onClick:ft,title:`Awards Purge Points and resets your resources`,type:`button`,$pulse:!0,children:[(0,Y.jsx)(aa,{children:`✦ `}),(0,Y.jsx)(oa,{children:P?`Complete challenge`:`Purge +${Z(F)} PP`})]})]}),(0,Y.jsx)(Zk,{$height:Tt})]}),b&&(0,Y.jsxs)(Bk,{$transparentTrack:x,$interactive:!!e.goal?.onToggle,"aria-label":e.goal?`goal progress`:y?`googol progress`:`purge progress`,children:[(0,Y.jsx)(la,{role:`progressbar`,"aria-label":e.goal?e.goal.ariaLabel:y?`progress toward a googol`:`progress toward ${te}, when Purge becomes available`,"aria-valuenow":e.goal?e.goal.percent:k,"aria-valuemin":0,"aria-valuemax":100}),e.goal?.onToggle?(0,Y.jsxs)(Y.Fragment,{children:[(0,Y.jsxs)(Hk,{$percent:e.goal.percent,"aria-controls":e.goal.panelId,"aria-expanded":e.goal.open,"aria-haspopup":`dialog`,"aria-label":`Sprint progress and controls`,onClick:e.goal.onToggle,ref:e.goal.triggerRef,type:`button`,children:[(0,Y.jsx)(Uk,{children:e.goal.label}),(0,Y.jsx)(`span`,{children:e.goal.timeLeft}),(0,Y.jsx)(`span`,{"aria-hidden":`true`,children:e.goal.open?`▾`:`▴`})]}),e.goal.panel]}):(0,Y.jsx)(Vk,{$transparentTrack:x,$percent:e.goal?e.goal.percent:k,children:(0,Y.jsx)(Uk,{$transparentTrack:x,children:e.goal?e.goal.label:`${k}% to ${y?`Googol`:`Purge`}`})})]}),(0,Y.jsx)(Z7,{hidden:be,title:`Byte Factory`,icon:i?`🏭`:void 0,iconAction:i,help:V5(`game`,p)}),a&&!de&&!e.goal&&(0,Y.jsx)(ia,{type:`button`,variant:`prestige`,onClick:a,children:`⏻ Reboot`}),(0,Y.jsx)(By,{actions:l,state:p}),t&&(0,Y.jsx)(Yw,{capRaisable:bc(p),claimOfflineAdReward:u,dismissOfflineProgress:d,offlineProgress:f}),(0,Y.jsx)(qk,{ref:yt,"aria-hidden":`true`}),(0,Y.jsxs)(Kk,{ref:Ot,"data-layout":St?`cards`:`full`,$sticky:!o,$compressed:St,$belowBar:ye,$belowBarHeight:Tt,children:[(0,Y.jsxs)(Ak,{$raised:!0,children:[(0,Y.jsxs)(Ik,{children:[(0,Y.jsx)(jk,{"aria-controls":Ct?V:void 0,"aria-expanded":Ct,"aria-label":`Money display: ${ee}`,onClick:H,title:`Show or hide the global production multipliers currently in effect`,children:(0,Y.jsx)(Pk,{children:ee})}),!St&&ee!==N&&(0,Y.jsx)(Fk,{"aria-label":`balance in bits: ${N}`,children:N})]}),!St&&(0,Y.jsxs)(Y.Fragment,{children:[(0,Y.jsx)(Lk,{"aria-hidden":`true`,children:Array.from({length:8},(e,t)=>{let n=t/8,r=Math.min(1,Math.max(0,(A-n)/.125));return(0,Y.jsx)(Rk,{children:(0,Y.jsx)(zk,{$fraction:r})},t)})}),(0,Y.jsx)(la,{role:`progressbar`,"aria-label":`progress toward the next power of ten Bytes`,"aria-valuenow":j,"aria-valuemin":0,"aria-valuemax":100})]}),Ct&&(0,Y.jsxs)(Gk,{id:V,"aria-label":`global production multipliers`,children:[!me&&(0,Y.jsxs)(`li`,{children:[`Playtime bonus: `,p.playtimeBonusUnlocked?`${mA(Js(p))} production speed from ${Z(Math.floor((p.activePlaySeconds??0)/3600))}h active play`:`not yet unlocked (${Z(100)} PP on Firmware → Prestige)`]}),!me&&(0,Y.jsxs)(`li`,{children:[`Prestige speed bonus: `,T?`${mA(E)} production speed from ${Z(h.count)} Purge${h.count===1?``:`s`}`:`not yet unlocked (${Z(1)} PP on Firmware → Prestige)`]}),D>1&&(0,Y.jsxs)(`li`,{children:[`Achievement stars: `,mA(D),` production speed`]}),De&&(0,Y.jsxs)(`li`,{children:[`Scale Up: `,Ee>0?`${Ee} activation${Ee===1?``:`s`}; multiplier varies by tier`:`not yet activated (reach ${Z(je)} completed levels on ${we.name})`]}),_t&&(0,Y.jsxs)(`li`,{children:[`Accelerate: `,Je?`${mA(Ye,{precise:!0})} faster ticks on every tier`:`not yet active`]}),Re&&(0,Y.jsxs)(`li`,{children:[`Overclock: `,Be>0?`The per-level speed bonus is now ${pA(Ue)}% (was ${pA(We)}%)`:`not yet claimed (reach ${Z(He)} completed levels on ${U.name})`]})]})]}),!me&&(0,Y.jsx)(Wk,{"aria-label":`purge points display`,$actionable:S,onClick:S?ft:void 0,onKeyDown:e=>{!S||e.key!==`Enter`&&e.key!==` `||(e.preventDefault(),ft())},role:S?`button`:void 0,tabIndex:S?0:void 0,title:S?`Awards Purge Points and resets your resources`:void 0,children:(0,Y.jsxs)(Mk,{children:[(0,Y.jsxs)(Nk,{children:[Z(h.points),` PP`]}),T&&` · ${mA(E)} production speed`]})})]}),_?.page===`game`&&!_.now.action&&(0,Y.jsx)(ED,{mission:_,onShown:e.actions?.recordMissionShown}),(_t||$e)&&(0,Y.jsxs)(kk,{$tabletSinglePage:n,children:[_t&&(0,Y.jsxs)(Ek,{"aria-label":`global accelerate panel`,children:[(0,Y.jsxs)(nA,{children:[(0,Y.jsx)(`summary`,{onClick:ae,children:(0,Y.jsxs)(wk,{children:[(0,Y.jsx)(`h2`,{children:`Accelerate`}),(0,Y.jsxs)(Ck,{title:`Each Accelerate level makes every tier's production ticks faster by this factor (this is the live rate: Overclock raises it and some challenges weaken it)`,onClick:e=>{e.preventDefault(),e.stopPropagation()},children:[`🏭 +`,pA(Ue),`%/lvl`]})]})}),(0,Y.jsx)($k,{children:Je?`${mA(Ye,{precise:!0})} faster ticks on every tier.`:`Not active yet — spend Bytes to make every tier's production ticks faster, one level at a time.`})]}),(0,Y.jsxs)(ia,{"aria-label":Je?`Upgrade Accelerate for ${_o(Xe)} (currently ${mA(Ye,{precise:!0})} faster ticks on every tier)`:`Enable Accelerate for ${_o(Xe)}`,color:Qe?`#3b82f6`:`darkgrey`,disabled:!Qe,onClick:l.buyGlobalTickspeedMultiplier,title:`Spend Bytes to make every tier's production ticks faster (more frequent deliveries, not bigger ones) — each level costs the next power of ten${fe(`clockSpeedDisabled`)?pe:``}`,type:`button`,$progress:gt,$progressColor:`#3b82f6`,$pulse:Qe,children:[(0,Y.jsx)(aa,{children:`🌐 `}),(0,Y.jsx)(oa,{children:_o(Xe)}),(0,Y.jsx)(la,{role:`progressbar`,"aria-label":`Accelerate progress`,"aria-valuenow":gt,"aria-valuemin":0,"aria-valuemax":100})]})]}),$e&&(0,Y.jsxs)(Dk,{"aria-label":`restage panel`,children:[(0,Y.jsxs)(nA,{children:[(0,Y.jsx)(`summary`,{onClick:ae,children:(0,Y.jsxs)(wk,{children:[(0,Y.jsx)(`h2`,{children:`Restage`}),(0,Y.jsxs)(Ck,{title:`Each XP consumed makes ${U.name} ticks faster by this factor (compounding)`,onClick:e=>{e.preventDefault(),e.stopPropagation()},children:[U.symbol,` +`,fA(Us(1)),`%/XP`]})]})}),(0,Y.jsxs)($k,{children:[mA(Us(nt),{precise:!0}),` faster `,U.name,` ticks`,` `,`from `,Z(nt),` XP consumed. Next consumption needs at least `,Z(it),` XP.`]})]}),(0,Y.jsxs)(ia,{"aria-label":`Restage: consume ${Z(rt)} XP for ${st} ${U.name} tickspeed (resets every other tier's owned quantity and Bits to 0)${fe(`restageDisabled`)?pe:``}`,variant:`smart`,disabled:!ot,onClick:dt,title:et?tt>0?`Consume XP for a compounding +1% ${U.name} tickspeed per XP (min ${Z(it)} XP right now) — resets every other tier's owned quantity and Bits to 0`:`No ${U.name} owned right now — Restaging now resets everything with nothing left producing`:void 0,type:`button`,$progress:at,$pulse:ot,children:[(0,Y.jsx)(aa,{children:`🧬 `}),(0,Y.jsxs)(oa,{children:[Z(rt),` XP`]}),(0,Y.jsx)(la,{role:`progressbar`,"aria-label":`${U.name} Restage progress`,"aria-valuenow":at,"aria-valuemin":0,"aria-valuemax":100})]})]})]}),Dc(p)&&(0,Y.jsxs)(yk,{children:[`🚀 First run: Kilobytes make ×`,10,` until your first Scale Up, which doubles the normal rate.`]}),(0,Y.jsxs)(bk,{"aria-hidden":`true`,$tabletSinglePage:n,children:[(0,Y.jsx)(`span`,{children:`Tier · owned`}),(0,Y.jsx)(`span`,{children:`Speed up`}),(0,Y.jsx)(`span`,{children:`Buy · levels done`})]}),(0,Y.jsx)(_k,{$tabletSinglePage:n,children:J.map((e,t)=>{if(!Wl(p)(e))return null;let n=p.resources[e.id]??0,r=p.owned[e.id]??0,i=Su(p,e.id),a=xu(p,e),o=p.purchaseLevels?.[e.id]??1,s=Math.max(0,o-1),u=p.purchaseLevelProgress?.[e.id]??0,d=Do(p,e.id)??e,f=Ts(d,o,_e,u,a,2**53-1),h=he?Math.min(1,f):f,g=ws(d,o,_e,u,1),_=h>0?ws(d,o,_e,u,h):g,v=f>0&&!ue,y=u/_e*100,b=h/_e*100,x=p.tickspeedLevels?.[e.id]??1,S=Ms(x)*(e.id===U.id?Us(p.lastTierXpConsumed??0):1),C=mA(S),w=gl(o,hl(p)),T=vl(p,e.id),O=Math.floor(r*E*D*T*Oc(p,e.id)*w*Eo(p,e.id)),k=e.producesResourceId===`base`?go(O):e.producesResourceId===`bytes`?_o(O):`${Z(O)} ${Ln(e.producesResourceId)}`,A=Rn(e.id),j=$l(p,e.id),M=b_(p,e.id,x+1),ee=x_(p,e.id,x+1),N=n>=ee&&!ue&&!S_(p,e.id),P=ge?Fu(p,e.id):{levels:0,cost:0,lastLevelCost:0,partialQuantity:0,partialCost:0},te=P.levels>0?`Buy ${Z(P.levels)} full level${P.levels===1?``:`s`} for ${go(P.cost)} total; highest level costs ${go(P.partialQuantity>0?P.partialCost:P.lastLevelCost)}${P.partialQuantity>0?` (${P.partialQuantity} of ${_e} purchases toward the next level)`:``} (${Z(s)} completed levels)`:`Buy${h>1?` ×${h}`:``} for ${go(_)} (${Z(s)} completed levels, ${Z(u)} of ${_e} purchased toward the next)`,F=`Tickspeed multiplier (+10% faster ticks) for ${lA(M,e.id)}${ee>M+1?` (requires ${lA(ee,e.id)} owned)`:``}`,I=P.levels>0?`+${Z(P.levels)}`:``,L=`⚙ ${lA(M,e.id)}`,re=uA(n,ee),ae=_-a,oe=!v&&!ue&&ae>0&&xe>0&&ae/xe<86400?hA(Math.ceil(ae/xe)):null,z=m.tierAccents[t%m.tierAccents.length],B=ne.has(e.id),ce=`${c}-${e.id}-details`,le=RT(p.intro,t);return(0,Y.jsxs)(xk,{ref:se(e.id),"data-tier-id":e.id,"aria-label":`${e.name} layer`,$accent:z,$animateReveal:!R.has(e.id),$boosted:le,children:[(0,Y.jsxs)(Jk,{children:[(0,Y.jsx)(eA,{children:(0,Y.jsxs)(tA,{title:e.name,role:`button`,tabIndex:0,"aria-expanded":B,"aria-controls":ce,onClick:()=>ie(e.id),onKeyDown:t=>{(t.key===`Enter`||t.key===` `)&&(t.preventDefault(),ie(e.id))},children:[(0,Y.jsx)(la,{children:e.name}),(0,Y.jsx)(`span`,{"aria-hidden":`true`,children:e.symbol})]})}),(0,Y.jsxs)(rA,{title:`Owned`,children:[(0,Y.jsx)(la,{children:`Owned: `}),Z(r)]})]}),B&&(0,Y.jsx)(Yk,{id:ce,children:(0,Y.jsx)(fk,{stats:[[`Output`,`+${k.replace(/ (B|b)$/,(e,t)=>t===`B`?` Bytes`:` bits`)}`,`Every ${dA(j)}s`],[`Next level`,`${Z(u)} / ${_e}`,`Buys spend bits`],...w>1?[[`Purchase bonus`,`×${dA(w)}`,`${Z(i)} lifetime buys`]]:[],...T>1?[[`Scale Up bonus`,`×${dA(T)}`]]:[]],note:[...dA(A)===dA(j)?[]:[`Base ${dA(A)}s`],...S>1?[`Tier speed ×${dA(S)}`]:[],...Ye>1?[`Global speed ×${dA(Ye)}`]:[],...le?[BT(p.intro,t)]:[]].join(` · `)})}),(0,Y.jsxs)(cA,{"aria-label":F,variant:`success`,disabled:!N,onClick:()=>l.buyTickspeedMultiplier(e.id),title:`Tickspeed multiplier level ${x} (${C} faster ticks) — the next level makes it 10% more`,$progress:re,$pulse:N,children:[(0,Y.jsx)(ca,{children:L}),(0,Y.jsx)(la,{role:`progressbar`,"aria-label":`${e.name} tickspeed multiplier progress`,"aria-valuenow":re,"aria-valuemin":0,"aria-valuemax":100})]}),(0,Y.jsxs)(iA,{"aria-label":te,variant:`plain`,disabled:!v,onClick:()=>l.buyTierQuantity(e.id),title:`Buy ${e.name} to increase your ${Ln(e.producesResourceId)} production — completing every level (${_e} purchases) also multiplies it by ×${hl(p)}`,$progress:y,$secondaryProgress:b,$pulse:v,children:[(0,Y.jsxs)(aA,{children:[`🛒 `,Z(s),I&&(0,Y.jsx)(oA,{children:I}),oe&&` ⏳${oe}`]}),(0,Y.jsx)(sA,{children:go(P.levels>0?P.partialQuantity>0?P.partialCost:P.lastLevelCost:_)}),(0,Y.jsx)(la,{role:`progressbar`,"aria-label":`${e.name} cost-block progress`,"aria-valuenow":u,"aria-valuemin":0,"aria-valuemax":_e})]})]},e.id)})}),(De||Re)&&(0,Y.jsxs)(kk,{$tabletSinglePage:n,children:[De&&(0,Y.jsxs)(Tk,{"aria-label":`scale up panel`,children:[(0,Y.jsxs)(nA,{children:[(0,Y.jsx)(`summary`,{onClick:ae,children:(0,Y.jsxs)(wk,{children:[(0,Y.jsx)(`h2`,{children:`Scale Up`}),(0,Y.jsxs)(Ck,{title:`${Ie===2?`Doubles`:`Multiplies`} production for tiers unlocked so far`,onClick:e=>{e.preventDefault(),e.stopPropagation()},children:[`🏭 ×`,Le,Fe&&(0,Y.jsxs)(Y.Fragment,{children:[` · `,(0,Y.jsxs)(`span`,{role:`img`,"aria-label":`Next unlock: ${Fe.name}`,children:[`🔓 `,Fe.symbol]})]})]})]})}),(0,Y.jsxs)($k,{children:[`Resets tiers and `,G,` production of every tier unlocked so far`,Fe?`, and leads to ${Fe.name}`:``,`. Needs `,Z(je),` completed `,we.name,` levels.`]})]}),(0,Y.jsxs)(ia,{"aria-label":`Scale Up (requires ${je} completed ${we.name} levels) — ${G} production for tiers unlocked so far${Fe?` and unlocks ${Fe.symbol===`⚡`?Fe.name:Fe.symbol}`:``}`,color:Ne?`#22d3ee`:`darkgrey`,disabled:!Ne,onClick:pt,title:`Resets tiers, ${G} production for tiers unlocked so far${Fe?`, and leads to ${Fe.name}`:``} — requires ${je} completed ${we.name} levels`,type:`button`,$progress:Me,$progressColor:`#22d3ee`,$pulse:Ne,children:[(0,Y.jsx)(aa,{children:`⏩ `}),(0,Y.jsxs)(oa,{children:[we.symbol,` `,Z(Ae),`/`,Z(je)]}),(0,Y.jsx)(la,{role:`progressbar`,"aria-label":`Scale Up progress`,"aria-valuenow":Me,"aria-valuemin":0,"aria-valuemax":100})]})]}),Re&&(0,Y.jsxs)(Ok,{"aria-label":`overclock panel`,children:[(0,Y.jsxs)(nA,{children:[(0,Y.jsx)(`summary`,{onClick:ae,children:(0,Y.jsxs)(wk,{children:[(0,Y.jsx)(`h2`,{children:`Overclock`}),(0,Y.jsxs)(Ck,{title:`Each completed level multiplies the per-level speed bonus`,onClick:e=>{e.preventDefault(),e.stopPropagation()},children:[`🌐 +`,dA(10),`%/lvl`]})]})}),(0,Y.jsx)($k,{children:Be>0?`The per-level speed bonus is now ${pA(Ue)}% (was ${pA(We)}%).`:`Not claimed yet — reach ${Z(He)} completed ${U.name} levels. Each completed level then multiplies the per-level speed bonus by ×${Ge}.`})]}),(0,Y.jsxs)(ia,{"aria-label":`Overclock (requires ${He} completed ${U.name} levels) — resets Scale Up's bonus; each completed ${U.name} level (${Z(ke)} now) multiplies the per-level speed bonus by ×${Ge}`,color:qe?`#fb923c`:`darkgrey`,disabled:!qe,onClick:mt,title:`Resets tiers (and Scale Up's bonus); each completed ${U.name} level multiplies the per-level speed bonus by ×${Ge} — requires ${He} completed levels${fe(`overclockDisabled`)?pe:``}`,type:`button`,$progress:Ke,$progressColor:`#fb923c`,$pulse:qe,children:[(0,Y.jsx)(aa,{children:`⚡ `}),(0,Y.jsxs)(oa,{children:[U.symbol,` `,Z(ke),`/`,Z(He)]}),(0,Y.jsx)(la,{role:`progressbar`,"aria-label":`Overclock progress`,"aria-valuenow":Ke,"aria-valuemin":0,"aria-valuemax":100})]})]})]}),ut]})},_A=class extends Error{constructor(e){super(e),this.code=e}},vA=800,yA=e=>{let t=mx(e,{devBuild:!1});if(!t.ok)throw new _A(t.reason??`invalid_online_save`);return t.state},bA=({initialState:e,session:t,view:n})=>{let[r,i]=(0,W.useState)(e),a=(0,W.useRef)(null),o=(0,W.useRef)([]),s=(0,W.useRef)(!1),c=(0,W.useRef)(null),l=(0,W.useRef)(!1),u=(0,W.useRef)(null),d=(0,W.useRef)(!0),f=(0,W.useRef)(t);f.current=t;let p=(0,W.useCallback)(()=>{c.current!==null&&window.clearTimeout(c.current),c.current=null,o.current=[],s.current=!1},[]);(0,W.useEffect)(()=>(d.current=!0,()=>{d.current=!1,p()}),[p]),(0,W.useEffect)(()=>{t&&n?.status!==`ready`&&p()},[p,t,n?.status]);let m=(0,W.useMemo)(()=>{if(!t)return null;let r=n?.confirmed;if(!r)return e;let i=u.current;return i?.payload===r.progress&&i.revision===r.revision?i.state:yA(r.progress)},[e,t,n?.confirmed?.progress,n?.confirmed?.revision]),h=(0,W.useCallback)((e=!1)=>{let t=f.current;if(!t||!d.current||l.current)return!1;let n=t.view();if(n.status!==`ready`||navigator.onLine===!1||document.visibilityState!==`visible`)return p(),!1;let r=o.current;if(p(),!e&&r.length===0)return!0;if(r.some(e=>e.revision!==n.revision))return!1;let i=n.liveWindow.elapsedMs;if(i>5e3)return t.suspend(),!1;let s=a.current?i:0,c=u.current,m,h,g=n.buyUnitMode;try{m=c?.payload===n.progress&&c.revision===n.revision?c.state:yA(n.progress),s>0&&(m=a.current(m,s,n.buyUnitMode,n.liveWindow.fromMs+s));for(let{reducer:e,replacementBuyMode:t}of r)e!==null&&(m=typeof e==`function`?e(m):e),t!==void 0&&(g=t);h=fx(m)}catch{return t.suspend(),!1}if(!e&&s===0&&h===n.progress&&g===n.buyUnitMode)return!0;l.current=!0;let _={payload:h,state:m,revision:n.revision+1};return u.current=_,t.checkpoint({expectedRevision:n.revision,elapsedMs:s,reduce:e=>{if(e.progress!==n.progress||e.revision!==n.revision||e.liveWindow.fromMs!==n.liveWindow.fromMs||e.liveWindow.observedMs!==n.liveWindow.observedMs)throw new _A(`stale_revision`);return{progress:h,buyUnitMode:g}}}).catch(()=>{u.current===_&&(u.current=null)}).finally(()=>{l.current=!1}),!0},[p]),g=(0,W.useCallback)((e,t)=>{let n=f.current;if(!n)return i(e),!0;let r=n.view();return!d.current||l.current||r.status!==`ready`||navigator.onLine===!1||document.visibilityState!==`visible`?!1:(o.current.push({reducer:e,replacementBuyMode:t,revision:r.revision}),s.current||(s.current=!0,queueMicrotask(()=>{s.current&&(s.current=!1,h())})),!0)},[h]),_=(0,W.useCallback)(e=>g(e),[g]),v=(0,W.useCallback)(e=>{let t=f.current;return!t||(a.current=e,!d.current||l.current||t.view().status!==`ready`||navigator.onLine===!1||document.visibilityState!==`visible`)?!1:(c.current===null&&(c.current=window.setTimeout(()=>h(!0),vA)),!0)},[h]),y=(0,W.useCallback)(async e=>{let t=f.current;if(!t||!d.current||l.current||t.view().status!==`ready`||navigator.onLine===!1||document.visibilityState!==`visible`)return{ok:!1,reason:`online_busy`};let n=t.view(),r;try{let t=e(yA(n.progress));if(!t)return{ok:!1,reason:`reset_forbidden`};r=fx(t)}catch{return{ok:!1,reason:`invalid_online_save`}}p(),l.current=!0;try{let e=await t.reset({expectedRevision:n.revision,progress:r});return e.status!==`ready`||e.confirmed?.progress!==r?{ok:!1,pending:!0}:{ok:!0}}catch(e){return{ok:!1,reason:e?.code??`commit_unconfirmed`,pending:!0}}finally{l.current=!1}},[p]),b=(0,W.useCallback)((e,t)=>g(t,!!e),[g]);return{state:t?m:r,dispatch:_,tick:v,setCanonicalBuyUnitMode:b,resetConfirmed:y}},xA=(e,t)=>`tens_online_experiment_v1:`+JSON.stringify([e.accountToken,e.playerToken,e.writer,t]),SA=(e,t)=>!!e&&!!t&&e.accountToken===t.accountToken&&e.playerToken===t.playerToken&&e.writer===t.writer&&e.writerEpoch===t.writerEpoch,CA=e=>({ok:!1,reason:e}),wA=({session:e,storage:t,ready:n,encode:r,decode:i,fresh:a,devEnabled:o=!1,sandboxStore:s=null})=>{let c=0,l=null,u=null,d=!1,f=!1,p=e.scope(),m=new Set,h=()=>{if(!n()||e.view().status!==`ready`)return null;let t=e.scope();return t&&[t.accountToken,t.playerToken,t.writer].every(e=>typeof e==`string`&&e.length>0)&&Number.isSafeInteger(t.writerEpoch)?t:null},g=()=>{for(let e of m)e()},_=()=>{let t=e.scope();!t&&p||t&&!SA(p,t)?(p=t,l=null,u=null,c+=1,g()):l?.mode===`sandbox`&&SA(l.scope,t)&&x(t)},v=()=>({mode:l?.mode??`main`,generation:c,state:l?.state??null,preferences:l?.preferences??null,sandboxError:l?.error??null}),y=e=>xA(e,`sandbox-return`),b=e=>{try{t.removeItem(y(e))}catch{}},x=r=>{let i=e.view().liveWindow?.observedMs;if(n()&&e.view().status===`ready`&&Number.isSafeInteger(i))try{t.setItem(y(r),String(i))}catch{}},S=(e,t,n={})=>({mode:`sandbox`,scope:e,state:t,preferences:{buyMaxMode:!!n.buyMaxMode,buyUnitMode:!!n.buyUnitMode},pending:0,tail:Promise.resolve(),error:null,lastTickMs:null}),C=(e,t)=>{if(e===null)return null;let n=JSON.parse(e);if(n.version!==1||typeof n.progress!=`string`||typeof n.buyMaxMode!=`boolean`||typeof n.buyUnitMode!=`boolean`)throw Error(`invalid_experiment`);let r=i(n.progress);if(!r)throw Error(`invalid_experiment`);return S(t,r,n)},w=(e,t)=>JSON.stringify({version:1,progress:r(e),...t}),T=(e,n)=>{let i=r(n),a=xA(e.scope,e.mode);if(t.setItem(a,i),t.getItem(a)!==i)throw Error(`storage_error`);e.state=n},E=e=>{if(!o||l||e!==c)return CA(`experiment_unavailable`);let n=h();if(!n||!SA(p,n))return CA(`online_busy`);try{let e=t.getItem(xA(n,`dev`)),r=e===null?a():i(e);if(!r)return CA(`invalid_experiment`);let o={mode:`dev`,scope:n,state:r};return e===null&&T(o,r),l=o,c+=1,g(),{ok:!0,state:r}}catch{return CA(`storage_error`)}},D=async(t,r=e.scope(),i=!1)=>{let a=performance.now()+3e3;for(;n()&&!l&&t===c&&SA(r,e.scope());){if(R(t)&&(!i||!d))return!0;if(![`ready`,`settling`].includes(e.view().status)||performance.now()>=a)break;await new Promise(e=>setTimeout(e,50))}return!1},O=async t=>{if(!s||!await D(t,e.scope(),!0))return CA(`online_busy`);let n=h();if(!n||d)return CA(`online_busy`);d=!0;try{if(!await s.entitled())return R(t)&&SA(n,h())&&te(),CA(`purchase_required`);if(!await D(t,n))return CA(`save_changed`);if(u&&SA(n,u.scope))return{ok:!0,exists:!0};let e=await s.read(n);return await D(t,n)?(u=C(e,n),{ok:!0,exists:!!u}):CA(`save_changed`)}catch{return R(t)&&SA(n,h())&&te(),CA(`storage_error`)}finally{d=!1}},k=async e=>{let t=await O(e);if(!t.ok||t.exists)return t;let n=h();try{let r=await s.legacy();return await D(e,n)?{...t,legacy:!!r}:CA(`save_changed`)}catch{return t}},A=async(t,n,a,o={})=>{if(f)return CA(`online_busy`);f=!0;try{let d=await O(n);if(!d.ok)return d;let f=e.scope();if(!await D(n,f))return CA(`online_busy`);if(t===`resume`){if(!u)return CA(`missing_sandbox`);if(await u.tail,!await D(n,f))return CA(`save_changed`);if(u.error){let e=await s.read(f);if(!await D(n,f))return CA(`save_changed`);let t=C(e,f);if(!t)return CA(`missing_sandbox`);u=t}}else if([`fork`,`replace`,`legacy`].includes(t)){if(t!==`replace`&&u)return CA(`sandbox_exists`);let e=u;e&&await e.tail;let c=t===`legacy`?await s.legacy():null,l=t===`legacy`?c?.state:a();if(!l||!await D(n,f))return CA(`save_changed`);let d=i(r(l));if(!d)return CA(`invalid_experiment`);let p=S(f,d,c??o);if(await s.write(f,w(p.state,p.preferences)),!await D(n,f))return CA(`save_changed`);u=p}else return CA(`experiment_unavailable`);return!u||!await D(n,u.scope)?CA(`save_changed`):(l=u,x(f),c+=1,g(),{ok:!0,state:l.state})}catch{return CA(`storage_error`)}finally{f=!1}},j=async n=>{let r=h();if(!s||!R(n)||!r)return CA(`online_busy`);let i;try{i=t.getItem(y(r))}catch{return CA(`storage_error`)}if(i===null)return CA(`missing_sandbox`);let a=e.view().liveWindow?.observedMs-Number(i);return!Number.isFinite(a)||a<0||a>6e5?(b(r),CA(`expired`)):A(`resume`,n)},M=(t,n,r,i=!1,a={})=>{let o=()=>u===t&&SA(t.scope,h())&&(i?l!==t:l===t&&c===n);return!t||f||t.error||!o()||i&&t.pending>0?CA(`online_busy`):(t.pending+=1,t.tail=t.tail.then(async()=>{if(!o()||t.error)return CA(`online_busy`);try{let n={...t.preferences,...a},i=typeof r==`function`?r(structuredClone(t.state),t.preferences):r;return!i||!o()?CA(`save_changed`):(await s.write(t.scope,w(i,n)),t.state=i,t.preferences=n,l===t&&SA(t.scope,e.scope())&&g(),{ok:!0,state:i})}catch{return t.error=`storage_error`,l===t&&g(),CA(`storage_error`)}}).finally(()=>{--t.pending}),{ok:!0,pending:!0,completion:t.tail})},ee=(e,t=null,n=100,r=5e3)=>{let i=u;if(f||!i||i.pending>0||!SA(i.scope,h()))return CA(`online_busy`);if(t===null)return M(i,c,e,l!==i);if(!Number.isSafeInteger(t))return CA(`online_busy`);if(i.lastTickMs===null)return i.lastTickMs=t,CA(`clock_pending`);let a=Math.floor((t-i.lastTickMs)/n)*n;return a<0||a>r?(i.lastTickMs=t,CA(`clock_pending`)):a?(i.lastTickMs+=a,M(i,c,(t,n)=>e(t,n,a),l!==i)):CA(`clock_pending`)},N=async(e,t=!1)=>{let n=l;if(!n||n.mode!==`sandbox`||c!==e||f)return CA(`experiment_unavailable`);f=!0;try{return!t&&(await n.tail,n.error)?CA(`storage_error`):l!==n||c!==e?CA(`save_changed`):(t&&(u=null),b(n.scope),F(e))}finally{f=!1}},P=async e=>{let t=h();if(!s||!u||!t||c!==e)return!1;let n=!1;try{n=await s.entitled()}catch{}return c!==e||!SA(t,h())?!1:(n||te(),n)},te=()=>{u&&b(u.scope),l?.mode===`sandbox`&&(l=null,c+=1,g()),u=null},F=e=>!l||e!==c?CA(`experiment_unavailable`):(l=null,c+=1,g(),{ok:!0}),I=(e,t)=>{let n=l;if(!n||e!==c||!SA(n.scope,h()))return CA(`online_busy`);if(n.mode===`sandbox`)return M(n,e,t);try{let r=structuredClone(n.state),i=typeof t==`function`?t(r):t;return!i||!SA(n.scope,h())||l!==n||e!==c?CA(`experiment_unavailable`):(T(n,i),g(),{ok:!0,state:i})}catch{return CA(`storage_error`)}},L=(e,t,n,r=e=>e)=>![`buyMaxMode`,`buyUnitMode`].includes(t)||l?.mode!==`sandbox`?CA(`experiment_unavailable`):M(l,e,r,!1,{[t]:!!n}),R=e=>!l&&e===c&&SA(p,h());return{view:v,sync:_,enterDev:E,enterSandbox:A,inspectSandbox:k,loadEntitledSandbox:O,restoreRecentSandbox:j,setSandboxPreference:L,leaveSandbox:N,tickSandbox:ee,revalidateSandbox:P,revokeSandbox:te,leave:F,dispatch:I,validMain:R,validExperiment:e=>!!l&&e===c&&SA(l.scope,h()),subscribe(e){return m.add(e),()=>m.delete(e)}}},TA=(e,t,n)=>Object.hasOwn(a3,e)&&Number.isSafeInteger(t)&&t>0&&typeof n==`string`&&d3(e,t)===n&&f3(e,t)>5e3,EA=({type:e,formatId:t,expectedPeriod:n,automations:r,enabled:i,viewed:a,actionName:o,arg:s},c)=>l=>{if(!Number.isSafeInteger(c)||c<=0)return l;switch(e){case`start`:return TA(t,c,n)?y6(a,c)(c6(t,c,{period:n,automations:r})(_6(c)(l))):l;case`restart`:{if(!TA(t,c,n))return l;let e=_6(c)(l);return h6(e,t,c)?g6(t,c)(e):e}case`forfeit`:return l6(t)(_6(c)(l));case`view`:return y6(a,c)(l);case`autoPause`:return b6(t,i,a,c)(l);case`play`:return x6(t,o,s,c)(l);case`repair`:return N6(c)(l);default:return l}},DA=5e3,OA=Date.UTC(2020,0,1),kA=Date.UTC(2100,0,1),AA=(e,t)=>{if(!e)return null;if(typeof e.get==`function`)return e.get(t);let n=Object.keys(e).find(e=>e.toLowerCase()===t);return n?e[n]:null},jA=async e=>AA((await fetch(`/tens/?time-sync=${e}`,{method:`HEAD`,cache:`no-store`})).headers,`date`),MA=async({request:e=jA,now:t=Date.now,timeoutMs:n=DA}={})=>{let r=t(),i,a;try{i=await Promise.race([e(r),new Promise((e,t)=>{a=setTimeout(()=>t(Error(`timeout`)),n)})])}catch(e){return{ok:!1,reason:e?.message===`timeout`?`timeout`:`offline`}}finally{clearTimeout(a)}let o=t(),s=typeof i==`string`?Date.parse(i):NaN;if(!Number.isFinite(s)||s<OA||s>=kA)return{ok:!1,reason:`invalid`};let c=s+500+(o-r)/2;return{ok:!0,offsetMs:Math.round(c-o),serverNowMs:Math.round(c)}},NA=e=>Number.isFinite(e)&&e>0?Math.round(e*100):0,PA=12e4,{reportHackathon:FA,ensureArenaAccount:IA,showHackathonLeaderboard:LA,authenticateOnlinePlayer:RA}=(({platform:e=l4,load:t=null,leaderboards:n=y4,signInTimeoutMs:r=PA}={})=>{let i=null,a=null,o=new Map,s=()=>!t||!e||!Object.hasOwn(c4,e)?Promise.resolve(null):i??=t().then(t=>t?.platform===e&&t.provider===c4[e]?t:null,()=>null),c=async e=>{let t=a??Promise.race([e.signIn().then(e=>!!e?.signedIn,()=>!1),new Promise(e=>{setTimeout(()=>e(!1),r)})]);a=t;let n=await t;return!n&&a===t&&(a=null),n},l=async(e,t,r)=>{let i=await s(),a=i&&n[e]?.[i.platform];if(!a||o.get(e)===t)return`skipped`;if(!await c(i))return`failed`;try{return await i.submitScore(a,r),o.set(e,t),`sent`}catch{return`failed`}};return{reportHackathon:async({weekId:e,weekPoints:t,level:n})=>{let r=NA(t),i=r>0?l(`hackathonWeek`,`${e}:${r}`,r):Promise.resolve(`skipped`),a=l(`hackathonLevel`,String(n),n);return{week:await i,level:await a}},ensureArenaAccount:async()=>{let e=await s();return!!e&&c(e)},authenticateOnlinePlayer:async()=>{let e=await s();if(!e||e.platform!==`ios`)return!1;try{return!!(await e.signIn())?.signedIn}catch{return!1}},showHackathonLeaderboard:async()=>{let e=await s(),t=e&&n.hackathonWeek[e.platform];if(!t||!await c(e))return!1;try{return await e.showLeaderboard(t),!0}catch{return!1}}}})(),zA=2**53-1,BA=e=>e?lu:zA,VA=(e,t=null)=>n=>{let r=y6(null,e,{fromLastTick:!0})(n);return t&&f6(n)?y6(t,e)(r):r},HA=e=>f6(e)?VA(Date.now())(e):e,UA=(e,t,n=zA)=>{let r=e>0?mu(e,yc(t)):0;return r<=0?null:{state:hu(e,n)(VA(Date.now())(t)),offlineProgress:e>600?{elapsedRealSeconds:e,effectiveSeconds:r,capSeconds:yc(t)}:null}},WA=()=>{w8();let e=W8(),t=nx(),n=typeof document>`u`||document.visibilityState===`visible`?ax():null;if(!t)return{state:Cs(),offlineProgress:null,incompatibleSaveReason:e,baselineEarned:{},baselineChallengeIds:[]};let r=ox(),i=Date.now(),a=UA(r?(i-r)/1e3:0,t,BA(Sx()))??{state:HA(t),offlineProgress:null};return{...a,state:__(Vo(n===null?a.state:gu((i-n)/1e3)(a.state))),incompatibleSaveReason:null,baselineEarned:t.achievements?.earned??{},baselineChallengeIds:X1(t)}},GA=e=>`tens_player_sandbox_${e}`;d0(`SandboxFile`),Promise.resolve();var KA=(e,t,{buyMaxMode:n,buyUnitMode:r})=>JSON.stringify({sandboxId:e,timestamp:Date.now(),buyMaxMode:n,buyUnitMode:r,state:{saveSchemaVersion:3,...t,sandboxId:e}}),qA=()=>Object.assign(Error(`Sandbox already exists`),{code:`sandbox_exists`}),JA=()=>Object.assign(Error(`Sandbox was replaced`),{code:`sandbox_replaced`}),YA=async(e,t,n,r,i=`update`)=>{let a=KA(t,n,r),o=GA(e),s=localStorage.getItem(o);if(i===`fork`&&s!==null)throw qA();if((i===`update`||i===`restore`)&&JSON.parse(s)?.sandboxId!==t)throw JA();localStorage.setItem(o,a)},XA=`tens_sandbox_session`,ZA=e=>{try{localStorage.setItem(XA,JSON.stringify(e))}catch{}};Promise.resolve();var QA=6e4,$A=5e3,ej=6e4,tj=10,nj=({onlineSession:e=null,onlineView:t=null}={})=>{let n=!!e,[r]=(0,W.useState)(()=>{if(!n)return WA();let e=yA(t?.confirmed?.progress);return{state:e,offlineProgress:null,incompatibleSaveReason:null,baselineEarned:e.achievements?.earned??{},baselineChallengeIds:X1(e)}}),{state:i,dispatch:a,tick:o,setCanonicalBuyUnitMode:s,resetConfirmed:c}=bA({initialState:r.state,session:e,view:t}),[l]=(0,W.useState)(()=>n?wA({session:e,storage:localStorage,devEnabled:!1,sandboxStore:null,ready:()=>navigator.onLine!==!1&&document.visibilityState===`visible`,encode:fx,decode:e=>{let t=mx(e,{devBuild:!0});return t.ok?t.state:null},fresh:Cs}):null),[u,d]=(0,W.useState)(()=>l?.view());(0,W.useEffect)(()=>{if(!l)return;let t=()=>d(l.view()),n=l.subscribe(t),r=e.subscribe(()=>l.sync());return t(),()=>{n(),r()}},[l,e]);let f=u?.generation,p=u?.mode===`dev`,m=u?.mode===`sandbox`,h=p||m,g=h?u.state:i,_=(0,W.useCallback)(e=>l?h?l.dispatch(f,e).ok:l.validMain(f)&&a(e):a(e),[a,l,h,f]),v=(0,W.useRef)(null),y=(0,W.useRef)(!1),b=(0,W.useCallback)(()=>!y.current&&document.visibilityState===`visible`?v.current:null,[]),x=()=>{let t=e?.view();return t?.status===`ready`?t.liveWindow.observedMs:null},S=e=>{let t=x();return t===null||[`start`,`restart`].includes(e.type)&&!TA(e.formatId,t,e.expectedPeriod)?!1:_(EA(e,t))},C=(0,W.useCallback)((e,t)=>{if(!(l&&l.view().generation!==f)&&(t||v.current===e)){if(v.current=t?e:null,n){let e=x();e!==null&&_(EA({type:`view`,viewed:b()},e))}else _(y6(b(),Date.now()))}},[b,_,l,f]),[w,T]=(0,W.useState)(r.offlineProgress),[E,D]=(0,W.useState)(r.incompatibleSaveReason),[O,k]=(0,W.useState)(()=>n?{activeSlotId:t?.confirmed?.slotId,slots:[],supporterUnlocked:!1}:w8()),[A,j]=(0,W.useState)(()=>n?[]:A8()),[M,ee]=(0,W.useState)(()=>!n&&T8()),N=p||M,[P,te]=(0,W.useState)(()=>!n&&P8()),[F,I]=(0,W.useState)(null),[L]=(0,W.useState)(()=>null),[R,ne]=(0,W.useState)(!!L),[re,ie]=(0,W.useState)(!1),ae=(0,W.useRef)(0),oe=(0,W.useRef)(null),z=(0,W.useRef)(!1),B=(0,W.useRef)(null),se=(0,W.useRef)(0),ce=m||F!==null,le=(0,W.useRef)(null),[V,H]=(0,W.useState)(!1),ue=(0,W.useRef)(!1),de=(0,W.useRef)(-1/0),fe=(0,W.useRef)(null),pe=(0,W.useRef)(0),me=e=>{pe.current+=1,_($0(rv(e)))},he=()=>n?`online:${e.view().confirmed?.slotId}:${e.view().confirmed?.writerEpoch}`:`${E8()}|${oe.current??``}|${z.current}|${pe.current}`,ge=!n&&D8(O),[_e,ve]=(0,W.useState)([]),[ye,be]=(0,W.useState)(()=>({epoch:0,earned:r.baselineEarned,challengeIds:r.baselineChallengeIds})),U=(0,W.useCallback)((e,t=null)=>{be(n=>({epoch:n.epoch+1,earned:t?.baselineEarned??e?.achievements?.earned??{},challengeIds:t?.baselineChallengeIds??X1(e)}))},[]),xe=(0,W.useRef)(g);(0,W.useEffect)(()=>{xe.current=g},[g]);let Se=(0,W.useRef)(t?.confirmed?.writerEpoch);(0,W.useEffect)(()=>{let e=t?.confirmed?.writerEpoch;n&&e!=null&&e!==Se.current&&(Se.current=e,U(g),ve([]))},[n,t?.confirmed?.writerEpoch,g,U]);let Ce=(0,W.useRef)(G1()),we=(0,W.useRef)(f);(0,W.useEffect)(()=>{l&&we.current!==f&&(we.current=f,v.current=null,Ce.current=G1(),U(g),T(null),ve([]))},[f,l,g,U]);let Te=(0,W.useCallback)(()=>{n||(k(w8()),j(n?[]:A8()))},[]),Ee=(0,W.useCallback)((e,t)=>{R0();let n=performance.now(),r=document.visibilityState===`visible`,i=window.matchMedia?.(`(prefers-reduced-motion: reduce)`)?.matches===!0;_(lv(e,t,{at:n,visible:r,reducedMotion:i}))},[_]),[De,Oe]=(0,W.useState)(yx),ke=(0,W.useRef)(De),Ae=(0,W.useRef)(De),je=(0,W.useCallback)(e=>{m?l.setSandboxPreference(f,`buyMaxMode`,e):l&&(h?!l.validExperiment(f):!l.validMain(f))||(ke.current=!!e,!h&&!oe.current&&(Ae.current=!!e,bx(!!e)),Oe(!!e))},[l,h,m,f]),[Me,Ne]=(0,W.useState)(()=>n?!!t?.confirmed?.buyUnitMode:Sx()),Pe=(0,W.useRef)(Me);(0,W.useEffect)(()=>{if(!n||!t?.confirmed||h)return;let e=t.confirmed.buyUnitMode;Pe.current=e,Ne(e)},[n,t?.confirmed?.buyUnitMode,h]),(0,W.useEffect)(()=>{l&&(ke.current=m?u.preferences?.buyMaxMode??!1:!h&&Ae.current,Oe(ke.current),h&&(Pe.current=m?u.preferences?.buyUnitMode??!1:!1,Ne(Pe.current)))},[l,h,m,u?.preferences?.buyMaxMode,u?.preferences?.buyUnitMode]);let Fe=(0,W.useCallback)(e=>{if(m){let t=e?2:1;l.setSandboxPreference(f,`buyUnitMode`,e,e=>J1(`buyModesTried`,(e.achievements?.counters?.buyModesTried??0)|t)(e));return}if(n&&!h){if(!l.validMain(f))return;let t=e?2:1;s(e,e=>J1(`buyModesTried`,(e.achievements?.counters?.buyModesTried??0)|t)(e));return}if(h&&!l.validExperiment(f))return;Pe.current=!!e,!h&&!oe.current&&Cx(!!e),Ne(!!e);let t=e?2:1;_(e=>J1(`buyModesTried`,(e.achievements?.counters?.buyModesTried??0)|t)(e))},[_,l,h,m,f,s]);(0,W.useEffect)(()=>{},[!1,l,e,f]);let Ie=(0,W.useCallback)(()=>({buyMaxMode:ke.current,buyUnitMode:Pe.current}),[]),Le=(0,W.useCallback)((e,t=!1)=>{e.sandboxId?(t||!z.current)&&(e.lastWriteAt=Date.now(),YA(e.slotId,e.sandboxId,e.state,e).catch(()=>{})):tx(e.state,e.slotId)},[]),G=(0,W.useCallback)((e,t)=>{let n=B.current;if(!n)return;let r=e(n.state);r!==n.state&&(n.state=r,Le(n)),t&&(n.offlineProgress=t)},[Le]);(0,W.useEffect)(()=>{let t=Date.now(),r=Dw(t),i=0,a=null,s=()=>{let a=Date.now();if(n){if(document.visibilityState!==`visible`||e.view().status!==`ready`||navigator.onLine===!1){t=a;return}if(a-t>2e3){t=a,e.suspend();return}let n=l.view();n.mode,n.mode===`dev`&&l.dispatch(n.generation,t=>{let n=.1,r=uv(t,performance.now(),!0),i=pu(n,BA(Pe.current),{isActivePlay:!0,observeFoundryBuffers:!0,productionPause:r})(t),a=Cc(n)(i);return y6(b(),e.view().liveWindow.observedMs,{fromLastTick:!0})(a)}),o((e,t,n,r)=>{let i=l.view().mode!==`main`,a=.1,o=performance.now(),s=e;for(let e=0;e<t;e+=100){let e=s,t=uv(e,o,!0),r=e[nv]?.until<=o?rv(e):e,c=pu(a,BA(n),{isActivePlay:!i,observeFoundryBuffers:!i,productionPause:t})(r),l=i?c:Cc(a)(c);s=i||t||b()?l:tv(e,l,o)}let c=i?null:b(),u=y6(c,r,{fromLastTick:!0})(s),d=c&&s.daily?.runs?.[c],f=c&&u.daily?.runs?.[c];return d&&f&&d.startedAt===f.startedAt&&r-d.lastTickAt<2e3?tv(s,u,o,!1,d.game,f.game,`sprint:${c}:${d.startedAt}`):u}),t=a;return}let s=Dw(a),c=s.playing||s.revision!==r.revision||i>0,u=c?Math.max(0,s.activeMs-r.activeMs)+i:a-t;if(r=s,s.playing){i=u,t=a;return}if(i=0,c&&u<100){t=a;return}let d=u/1e3;if(oe.current&&document.visibilityState===`visible`&&u>6e5&&ie(!0),d>2){let e=BA(Pe.current),n=B.current;if(n){let e=UA(d,n.state,BA(n.buyUnitMode));e&&G(()=>e.state,e.offlineProgress)}let i=yc(xe.current),o=mu(d,i);if(o>0){let n=b(),s=document.visibilityState===`visible`;_(t=>{let r=hu(d,e)(VA(a,n)(t));return s?__(r):r}),d>600&&T({elapsedRealSeconds:d,effectiveSeconds:o,capSeconds:i}),t=Date.now(),r=Dw(t);return}}let f=d>.2&&d<=2?d:.1,p=document.visibilityState===`visible`&&!R;if(d<=2&&B.current){let e=BA(B.current.buyUnitMode);G(pu(f,e,{isActivePlay:!1}))}let m=performance.now(),h=p&&!b()&&!z.current;_(e=>{let t=uv(e,m,p),n=e[nv]?.until<=m?rv(e):e,r=pu(f,BA(Pe.current),{isActivePlay:p,observeFoundryBuffers:!0,productionPause:t})(n),i=p?Cc(f)(r):r;return h&&!t?tv(e,i,m):i}),t=Date.now(),r=Dw(t)},c=window.setInterval(s,100),u=()=>{if(y.current=!0,n)return;let e=Date.now();!oe.current&&a===null&&(a={slotId:E8(),at:e},ix(e,a.slotId));let t=y6(null,e);_(e=>t($0(rv(e))))},d=()=>{if(n)y.current=document.visibilityState!==`visible`,t=Date.now();else if(document.visibilityState===`visible`){if(y.current=!1,!oe.current){let e=E8(),t=ax(e)??(a?.slotId===e?a.at:null);t!==null&&_(gu((Date.now()-t)/1e3))}a=null,s(),_(__),_(y6(b(),Date.now()))}else u(),_(du),B.current?.sandboxId&&!z.current&&Le(B.current,!0)},f=e=>{e.persisted&&document.visibilityState===`visible`&&d()};return document.addEventListener(`visibilitychange`,d),window.addEventListener(`pagehide`,u),window.addEventListener(`pageshow`,f),()=>{window.clearInterval(c),document.removeEventListener(`visibilitychange`,d),window.removeEventListener(`pagehide`,u),window.removeEventListener(`pageshow`,f)}},[b,Le,R,G,n,e,o,l,_,!1]),(0,W.useEffect)(()=>{if(n)return;let e=window.setInterval(()=>{let e=Date.now(),t=performance.now(),n=fe.current;fe.current={now:e,mono:t},n&&Math.abs(e-n.now-(t-n.mono))>$A&&(le.current=null,de.current=-1/0,H(!1));let r=le.current,i=!u4||!ir.enabled||r===null?e=>e:zb(e+r);G(t=>i(y6(null,e,{fromLastTick:!0})(t)));let a=b();_(n=>{let r=i(y6(a,e,{fromLastTick:!0})(n)),o=a&&n.daily?.runs?.[a],s=a&&r.daily?.runs?.[a];return o&&s&&o.startedAt===s.startedAt&&e-o.lastTickAt<2e3?tv(n,r,t,!1,o.game,s.game,`sprint:${a}:${o.startedAt}`):r}),u4&&ir.enabled&&r===null&&!ue.current&&e-de.current>=QA&&(Rb(xe.current)||B.current&&Rb(B.current.state))&&(ue.current=!0,de.current=e,MA().then(e=>{ue.current=!1,e.ok&&(le.current=e.offsetMs,H(!0))}))},1e3);return()=>window.clearInterval(e)},[b,G,n]);let Re=g.hackathon?.problems,ze=g.hackathon?.level,Be=g.hackathon?.joinedAt!=null,[Ve,He]=(0,W.useState)(0),Ue=(0,W.useRef)(0);(0,W.useEffect)(()=>{if(n||!u4||!ir.enabled||!V||!Be||F||N||le.current===null)return;let e=ib(Date.now()+le.current),t=!1,r=null;return FA({weekId:e,weekPoints:Tb(xe.current,e),level:ze}).then(e=>{t||(Object.values(e??{}).includes(`failed`)?(Ue.current+=1,Ue.current<=tj&&(r=window.setTimeout(()=>He(e=>e+1),ej))):Ue.current=0)}),()=>{t=!0,r!==null&&window.clearTimeout(r)}},[N,Be,ze,Re,V,Ve,F]),(0,W.useEffect)(()=>{n||F!==oe.current||(F?z.current||(se.current=Date.now(),YA(B.current.slotId,F,g,Ie()).catch(()=>{})):tx(g,N?void 0:O.activeSlotId))},[De,Me,Ie,N,F,O.activeSlotId,g,n]),(0,W.useEffect)(()=>{if(!F)return;let e=()=>{if(oe.current!==F)return;let e=Date.now();ae.current=e,ZA({slotId:B.current.slotId,sandboxId:F,lastSeenAt:e})},t=document.visibilityState===`hidden`,n=()=>{t||oe.current!==F||z.current||(t=!0,e())},r=()=>{document.visibilityState===`hidden`?n():Date.now()-ae.current>6e5?ie(!0):(t=!1,e())},i=window.setInterval(()=>{!t&&document.visibilityState===`visible`&&!z.current&&e()},1e3),a=e=>{e.persisted&&document.visibilityState===`visible`&&r()};return document.addEventListener(`visibilitychange`,r),window.addEventListener(`pagehide`,n),window.addEventListener(`pageshow`,a),()=>{window.clearInterval(i),document.removeEventListener(`visibilitychange`,r),window.removeEventListener(`pagehide`,n),window.removeEventListener(`pageshow`,a)}},[Ie,F]),(0,W.useEffect)(()=>{if(!ge){ve([]);return}let e=()=>{let e=xe.current;ve(t=>{let n=[...t,{t:Date.now(),money:e.resources?.base??0,prestigePoints:e.purge?.points??0}];return n.length>60?n.slice(n.length-60):n})};e();let t=window.setInterval(e,pi);return()=>window.clearInterval(t)},[ge,O.activeSlotId,N,F]);let We=(0,W.useCallback)(e=>{if(l&&l.view().generation!==f||!xe.current.intro?.mainGameUnlocked)return;let{rush:t,count:n}=W1(Ce.current,e,Date.now());Ce.current=t,n>(xe.current.achievements?.counters?.maxRapidClicks??0)&&_(K1(n))},[_,l,f]),Ge=(0,W.useMemo)(()=>{let e=(e,t)=>_(n=>(ke.current&&Tu(n)?t:e)(n)),t=(e,t=!1)=>{let n=performance.now(),r=document.visibilityState===`visible`,i=L0();_(a=>{let o=t||Pe.current?Y1(wu(e,1),e,t?void 0:lu)(a):Y1(ke.current&&Tu(a)?Mu(e):wu(e,zA),e)(a);return r?tv(a,o,n,i):o})};return{recordButtonClick:We,openManualLink:()=>_(q1),recordEasterEgg:(e,t=1)=>_(J1(e,t)),recordTitleDescriptionOpened:()=>_(J1(`titleDescriptionOpened`)),markGuideSeen:e=>_(j2(e)),recordMissionShown:e=>_(W5(e)),buyTierQuantity:e=>t(e),buySingleTierUnit:e=>t(e,!0),buyTickspeedMultiplier:t=>e(C_(t),Ou(C_(t))),buyAutobuyerIntervalUpgrade:e=>_(F_(e)),buyAutomationIntervalUpgrade:e=>_(H_(e)),buyTierTickspeedIntervalUpgrade:e=>_(K_(e)),setAutoOverclockEnabled:e=>_(J_(e)),startComputeCharge:e=>_(_h(e)),setComputeAutoChargeEnabled:e=>_(q_(e)),buyGlobalTickspeedMultiplier:()=>e(Z_,Ou(Z_)),buyPlaytimeBonus:()=>_(Ys),buyCacheWarm:()=>_(Xs),buyAutobuyerJumpStart:()=>_($s),buyScaleUpHeadStart:()=>e(cc,Ou(cc)),buyFactoryTuning:t=>{let n=nc(t);e(n,Ou(n))},buyPurgeDividend:()=>e(mc,Ou(mc)),buySleepModeCapUpgrade:()=>e(Sc,Ou(Sc)),buyPrestigeSpeedBonus:()=>_(qs),buyPrestigeDoublePp:()=>e(ml,Ou(ml)),buyComputeFlopsTier:t=>e(qo(t),Ou(qo(t))),buyHyperscaler:()=>_(is),setAutoPurgeSetting:(e,t)=>_(kl(e,t)),buyEonUpgrade:e=>_(ls(e)),buyAutoHyperscaler:()=>_(ds),setAutoHyperscalerEnabled:e=>_(fs(e)),eraAscend:()=>Ee(`reboot`,V1),enterChallenge:e=>_(p1(e)),exitChallenge:()=>_(m1),purge:()=>Ee(`purge`,B1),dailyStart:(e,t)=>n?S({type:`start`,formatId:e,expectedPeriod:t?.period,automations:t?.automations,viewed:e}):_(c6(e,Date.now(),t)),setTrialViewing:C,setTrialAutoPause:(e,t)=>n?S({type:`autoPause`,formatId:e,enabled:t,viewed:b()}):_(b6(e,t,b(),Date.now())),dailyForfeit:e=>n?S({type:`forfeit`,formatId:e}):_(l6(e)),dailyRestart:(e,t)=>n?S({type:`restart`,formatId:e,expectedPeriod:t}):_(g6(e,Date.now())),dailyPlay:(e,t,r)=>{let i=n?x():Date.now();if(i===null)return!1;let a=performance.now(),o=b()===e&&t===`buyTier`,s=L0();_(c=>{let l=n?EA({type:`play`,formatId:e,actionName:t,arg:r},i)(c):x6(e,t,r,i)(c),u=c.daily?.runs?.[e],d=l.daily?.runs?.[e];return o&&u&&d&&u.startedAt===d.startedAt&&i-u.lastTickAt<2e3?tv(c,l,a,s,u.game,d.game,`sprint:${e}:${u.startedAt}`):l})},dailyRepair:()=>n?S({type:`repair`}):_(N6(Date.now())),hackathonStart:async({practice:e=!1}={})=>{if(n)return{ok:!1,reason:`online_operation_unavailable`};if(!u4)return{ok:!1,reason:`platform_unavailable`};if(!ir.enabled)return{ok:!1,reason:`feature_unavailable`};let t=he();if(!await IA())return{ok:!1,reason:`account_required`};if(he()!==t)return{ok:!1,reason:`save_changed`};let r=await MA();return r.ok?(le.current=r.offsetMs,H(!0),he()===t?(_(t=>{let n=Date.now()+r.offsetMs;return Hb(n,{practice:e})(Bb(r.offsetMs,n)(t))}),r):{ok:!1,reason:`save_changed`}):r},hackathonPlay:(e,t)=>{!n&&u4&&ir.enabled&&le.current!==null&&_(Ub(e,t,Date.now()+le.current))},hackathonFinish:()=>{!n&&u4&&ir.enabled&&le.current!==null&&_(Wb(Date.now()+le.current))},scaleUp:()=>Ee(`scaleUp`,E1),overclock:()=>Ee(`overclock`,k1),setComputeAutoBoostEnabled:e=>_(p_(e)),setDefaultComputeBoostType:e=>_(h_(e)),consumeXpForLastTierTickspeed:e=>_(R1(e)),setAutoScaleUpEnabled:e=>_(F1(e)),setAutoXpTickspeedEnabled:e=>_(P1(e)),setAutoGlobalTickspeedEnabled:e=>_(I1(e)),setAutoPurgeEnabled:e=>_(X_(e)),setAutobuyerEnabled:(e,t)=>_(v_(e,t)),setTierTickspeedAutobuyerEnabled:(e,t)=>_(Y_(e,t)),setComputeFlopsAutobuyerEnabled:(e,t)=>_(gs(e,t)),tapIntroBit:()=>_(dd),saveFoundrySpeed:e=>_(Id(e,Date.now())),savePoolFoundrySpeed:(e,t)=>_(Ld(e,t,Date.now())),tapPoolBuffer:e=>_(rf(e)),combineIntroByte:()=>Ee(`compile`,fd),pickIntroCapacityMilestone:()=>_(Df),queueIntroSpeedUpgrade:()=>_(bf),unlockNextDiskSize:()=>Ee(`reformat`,gp),clearIntroCapacityUpgradeQueue:()=>_(Af),convertIntroBitsToKilobytes:()=>_(ap),provisionDisk:()=>_(Rp),installStarterDisk:()=>_(Lp),queueDiskBuild:()=>_(zp),clearDiskBuildQueue:()=>_(Bp),expediteDiskFill:e=>_(am(e)),doubleDataLakeCapacity:e=>_(Yh(e)),activateComputeBoost:(e,t)=>_(U1(e,t)),stackComputeBoost:e=>_(d_(e)),reclaimComputeBoost:e=>_(s_(e)),forfeitComputeBoost:e=>_(l_(e)),mergeComputeCoresIntoNode:()=>_($h),mergeComputeNodesIntoCluster:()=>_(eg),mergeComputeClustersIntoNetwork:()=>_(tg),mergeComputeNetworksIntoGrid:()=>_(ng),mergeComputeGridsIntoFabric:()=>_(rg),mergeComputeFabricsIntoCloud:()=>_(ig),mergeComputeCloudsIntoDatacenter:()=>_(ag),mergeComputeDatacentersIntoSupercomputer:()=>_(og),mergeComputeSupercomputersIntoMegacomputer:()=>_(sg),enableAutoMergeCoresIntoNode:()=>_(gg),enableAutoMergeNodesIntoCluster:()=>_(yg),enableAutoMergeClustersIntoNetwork:()=>_(Sg),enableAutoMergeNetworksIntoGrid:()=>_(Tg),enableAutoMergeGridsIntoFabric:()=>_(Og),enableAutoMergeFabricsIntoCloud:()=>_(jg),enableAutoMergeCloudsIntoDatacenter:()=>_(Pg),enableAutoMergeDatacentersIntoSupercomputer:()=>_(Lg),enableAutoMergeSupercomputersIntoMegacomputer:()=>_(Bg),startComputeCoresMerge:()=>_(_g),startComputeNodesMerge:()=>_(bg),startComputeClustersMerge:()=>_(Cg),startComputeNetworksMerge:()=>_(Eg),startComputeGridsMerge:()=>_(kg),startComputeFabricsMerge:()=>_(Mg),startComputeCloudsMerge:()=>_(Fg),startComputeDatacentersMerge:()=>_(Rg),startComputeSupercomputersMerge:()=>_(Vg),startDataLakeAutoConvert:e=>_(Mh(e)),flushStoragePool:e=>_(jh(e)),pinMuseumEntry:e=>ge&&_(_1(e)),unpinMuseumEntry:e=>ge&&_(v1(e))}},[b,Ee,C,_,We,ge]),Ke=(0,W.useCallback)(()=>{if(m){let e=l.dispatch(f,()=>Cs());return e.completion?.then(e=>(e.ok&&l.view().generation===f&&(U(null),T(null),ve([])),e))??e}if(p){let e=l.dispatch(f,()=>Cs());return e.ok&&(U(null),T(null),ve([])),e}if(n&&!l.validMain(f))return{ok:!1,reason:`online_busy`};if(n)return c(e=>Ul(e)?null:Cs());if(!oe.current){let e=sx();if(e?.ok===!1)return e}U(null),me(Cs()),T(null),D(null),ve([]),Te()},[Te,n,c,l,p,m,f,U]),qe=(0,W.useCallback)(()=>{Ee(`reformat`,H1)},[Ee]),Je=(0,W.useCallback)(()=>{_(h1)},[_]),Ye=(0,W.useCallback)(e=>{if(n)return{ok:!1,reason:`online_operation_unavailable`};if(oe.current)return{ok:!1,reason:`sandbox_active`};let t=V8(e);return t.ok&&(t.clearedActive&&(U(null),me(Cs()),T(null),D(null),ve([])),Te()),t},[Te]),Xe=(0,W.useCallback)(()=>{if(n)return{ok:!1,reason:`online_operation_unavailable`};if(oe.current)return{ok:!1,reason:`sandbox_active`};let e=H8();return e.ok&&(U(null),me(Cs()),T(null),D(null),ve([]),Te()),e},[Te]),Ze=(0,W.useCallback)(()=>T(null),[]),Qe=(0,W.useRef)(new WeakSet),[$e,et]=(0,W.useState)(0),tt=(0,W.useRef)(0),nt=(0,W.useCallback)(e=>n||tt.current!==$e||!e||e.rewardClaimed||Qe.current.has(e)?!1:(Qe.current.add(e),_(t=>vu(e.elapsedRealSeconds,BA(Pe.current),e.capSeconds)(t)),T(t=>t===e?{...e,effectiveSeconds:e.effectiveSeconds+_u(e.elapsedRealSeconds,e.capSeconds),rewardClaimed:!0}:t),!0),[$e]),rt=(0,W.useCallback)(()=>{if(n)return;let e=E8();(T8()||X4(e))&&D(null)},[]),it=(0,W.useCallback)(e=>{if(n)return{ok:!1,reason:`online_operation_unavailable`};if(oe.current||z.current)return{ok:!1,reason:`sandbox_active`};tx(xe.current);let t=j8(e);if(!t.ok)return t;if(t.already)return Te(),t;B.current&&Le(B.current,!0),B.current=null;let r=W8(),i=nx()??Cs(),a=ox(),o=UA(a?(Date.now()-a)/1e3:0,i,BA(Pe.current));return U(i),me(__(o?.state??HA(i))),T(o?.offlineProgress??null),D(r),ve([]),Te(),t},[Le,Te]),at=(0,W.useCallback)(()=>{if(n)return p?l.leave(f):l.enterDev(f)},[Le,Te,l,p,f]),ot=(0,W.useCallback)(()=>{if(n){if(!p)return;let e=l.dispatch(f,()=>Cs());return e.ok&&(U(null),T(null),ve([])),e}T8()&&(cx(),U(null),me(Cs()),T(null),D(null),ve([]))},[l,p,f,_,U]),st=(0,W.useCallback)(e=>{if(n){if(!p||!l.validExperiment(f))return{ok:!1,reason:`dev_mode_inactive`};let t=ux(e,l.view().state);if(!t.ok)return t;let n=mx(JSON.stringify(t.state),{devBuild:!0});if(!n.ok)return n;let r=l.dispatch(f,n.state);return r.ok&&(U(r.state),T(null)),r}let t=dx(e,xe.current);return t.ok&&(U(t.state),me(t.state),T(null),D(null)),t},[l,p,f,U,_]),ct=(0,W.useCallback)(e=>{(n?!p:!T8())||_(t=>sf(e(t)))},[_,p]),lt=(0,W.useCallback)(e=>{if((n?!p:!T8())||oe.current||!(e>0)||p&&!l.validExperiment(f))return{ok:!1};let t=p?l.view().state:xe.current,r=UA(e,t,BA(Pe.current));if(!r)return{ok:!1};if(n){if(!l.dispatch(f,r.state).ok)return{ok:!1}}else xe.current=r.state,_(r.state);return r.offlineProgress&&T(r.offlineProgress),{ok:!0,effectiveSeconds:mu(e,yc(t))}},[l,p,f,_]),ut=()=>!n&&!T8()&&!oe.current&&!z.current,dt=()=>ut()?fx(xe.current):null,ft=()=>{if(n||oe.current||z.current)return null;let e=fx(xe.current),t=he(),r=!T8()&&!z.current;return{json:e,complete:()=>{r&&!T8()&&he()===t&&_(J1(`manualBackupMade`))}}},pt=(e,t,n)=>{if(!ut()||he()!==t)return{ok:!1,reason:`save_changed`};let r=n(e);return r.ok&&(xe.current=r.state,U(r.state),me(r.state),T(null),D(null)),r},mt=(e,t=he())=>pt(e,t,hx),ht=()=>{if(!ut())return null;let e=he();return()=>he()===e?dt():null},gt=()=>{if(!ut())return null;let e=he();return t=>mt(t,e)},_t=()=>{if(!ut())return null;let e=E8(),t=he();return(n,r=!1)=>pt(n,t,t=>_x(t,e,null,r?fx(xe.current):null))},vt=(0,W.useCallback)(async e=>{if(n){if(!m||!l.validExperiment(f)||!await l.revalidateSandbox(f))return{ok:!1,reason:`purchase_required`};let t=mx(e,{devBuild:!1});if(!t.ok)return t;let n=l.dispatch(f,HA(t.state)),r=n.completion?await n.completion:n;return r.ok&&l.view().generation===f&&(U(r.state),T(null),ve([])),r}let t=oe.current,r=B.current?.slotId;if(!t||r==null||z.current||T8())return{ok:!1,reason:`sandbox_inactive`};z.current=!0;try{if(!D8(w8()))return{ok:!1,reason:`purchase_required`};let n=mx(e);if(!n.ok)return n;let i=HA(n.state);await YA(r,t,i,Ie(),`restore`);let a=Date.now();return se.current=a,ae.current=a,ZA({slotId:r,sandboxId:t,lastSeenAt:a}),tt.current+=1,et(tt.current),xe.current=i,Ce.current=G1(),U(i),me(i),T(null),D(null),ve([]),{ok:!0}}catch{return{ok:!1,reason:`storage_error`}}finally{z.current=!1}},[Ie,U,l,m,f]),yt=(0,W.useCallback)((e,t)=>{if(n)return{ok:!1,reason:`online_operation_unavailable`};if(oe.current)return{ok:!1,reason:`sandbox_active`};let r=M8(e,t);return r.ok&&Te(),r},[Te]),bt=(0,W.useCallback)(e=>{if(n)return{ok:!1,reason:`online_operation_unavailable`};if(oe.current)return{ok:!1,reason:`sandbox_active`};let t=N8(e);return t.ok&&Te(),t},[Te]),xt=(0,W.useCallback)(()=>{if(n)return{ok:!1,reason:`online_operation_unavailable`};let e=F8();return e.ok&&te(!0),e},[]),St=(0,W.useCallback)(()=>l?.inspectSandbox(f),[l,f]),Ct=(0,W.useCallback)(async(e,t=null)=>({ok:!1,reason:`unavailable`}),[Ie,w,U,O.activeSlotId,!1,l,f,e]);return(0,W.useEffect)(()=>{},[N,Le,R,ce,O.activeSlotId,n]),(0,W.useRef)(!1),(0,W.useEffect)(()=>{},[Ct,L]),(0,W.useEffect)(()=>{re&&(ie(!1),Ct(`exit`).then(e=>{if(!e.ok)return Ct(`exit_without_saving`)}))},[Ct,re]),{onlineAuthoritative:n,onlineSandboxAvailable:!1,sandboxSaveError:u?.sandboxError,inspectOnlineSandbox:St,onlineTimeMs:n?t?.confirmed?.serverObservedMs:void 0,actions:Ge,applyCloudSave:mt,applyDevStateJson:st,buyMaxMode:De,buyUnitMode:Me,changeSandbox:Ct,claimOfflineAdReward:nt,clearSlot:Ye,devModeActive:N,dismissIncompatibleSaveNotice:rt,dismissOfflineProgress:Ze,eraseAllSaveProgress:Xe,exportSaveJson:dt,incompatibleSaveReason:E,offlineProgress:w,achievementBaseline:ye,opsSamples:_e,prepareCloudRestore:gt,prepareCloudUpload:ht,prepareICloudRestore:_t,prepareManualBackup:ft,purchaseSupporterDummy:xt,redeemUnlockCode:bt,renameSaveSlot:yt,resetByteFoundry:qe,restartPurge:Je,resetDevState:ot,resetGame:Ke,restoringSandbox:R,restoreSandboxBackup:vt,sandboxActive:ce,saveSlots:A,savesMeta:O,supporterUnlocked:ge,setBuyMaxMode:je,setBuyUnitMode:Fe,setDevState:ct,skipDevTime:lt,state:g,tierBalanceFeedback:g[Q0]?.cue,switchSaveSlot:it,toggleDevMode:at}},rj=()=>window.matchMedia?.(RC)?.matches===!0,ij=e=>{let t=window.matchMedia?.(RC);return t?.addEventListener?.(`change`,e),()=>t?.removeEventListener?.(`change`,e)},aj=e=>{let[t,n]=(0,W.useState)(!1);return(0,W.useLayoutEffect)(()=>{if(!e)return;let t=document.createElement(`div`);Object.assign(t.style,{position:`fixed`,visibility:`hidden`,pointerEvents:`none`,height:`0`,width:`max(0px, calc(env(viewport-segment-left 1 0, 0px) - env(viewport-segment-right 0 0, 0px)))`}),t.setAttribute(`aria-hidden`,`true`),document.body.append(t);let r=()=>n(t.getBoundingClientRect().width>0),i=typeof ResizeObserver==`function`?new ResizeObserver(r):null;return i?.observe(t),window.addEventListener(`resize`,r),r(),()=>{i?.disconnect(),window.removeEventListener(`resize`,r),t.remove()}},[e]),e&&t},oj=`tens_chunk_reload`,sj=(e,t=()=>window.location.reload(),n=Date.now)=>e().then(e=>{try{sessionStorage.removeItem(oj)}catch{}return e},e=>{try{let e=n(),r=Number(sessionStorage.getItem(oj)),i=e-r;if(!(r>0&&i>=0&&i<6e4))return sessionStorage.setItem(oj,String(e)),t(),new Promise(()=>{})}catch{}throw e}),cj=e=>(0,W.lazy)(()=>sj(e)),lj=cj(()=>B2(()=>import(`./AchievementsPage-dCXRK8EC.js`),__vite__mapDeps([2,1]))),uj=cj(()=>B2(()=>import(`./ChallengesPage-oFleq4pF.js`).then(e=>e.t),__vite__mapDeps([3,1,4]))),dj=cj(()=>B2(()=>import(`./PerksPage-BSa0zXNv.js`),__vite__mapDeps([5,1,6,4]))),fj=cj(()=>B2(()=>import(`./ComputeFlopsPage-CEYr6IYw.js`),[])),pj=cj(()=>B2(()=>import(`./HyperscalePage-v1HBFu06.js`),__vite__mapDeps([7,1,5,6,4]))),mj=cj(()=>B2(()=>import(`./ArenaPage-tUrpdJv8.js`),__vite__mapDeps([8,1,3,4,6]))),hj=cj(()=>B2(()=>import(`./MinutePage-BI2s0bA0.js`),__vite__mapDeps([9,1,3,4]))),gj=cj(()=>B2(()=>import(`./InfoPage-CqB8kJha.js`),__vite__mapDeps([10,1]))),_j=cj(()=>B2(()=>import(`./MilestonesPage-CGlYaaTa.js`),[])),vj=cj(()=>B2(()=>import(`./SettingsPage-D74TwbEl.js`),__vite__mapDeps([11,1,6]))),yj=cj(()=>B2(()=>import(`./StatsPage-CCA8DRXa.js`),__vite__mapDeps([12,1]))),bj=e=>e,xj=[],Sj=()=>x9(Tx());Y9();var Cj=([e,t])=>{let n=new Date().getHours();return e<=t?n>=e&&n<t:n>=e||n<t},wj=()=>nr.enabled?`achievements`:`milestones`,Tj=new Set([`info`,`boosters`,`compute`,`milestones`,`achievements`,`darkweb`,`stats`,`settings`,`dev`]),Ej=1100,Dj=q.main`
  box-sizing: border-box;
  display: grid;
  align-content: center;
  justify-items: center;
  min-block-size: 100dvh;
  padding: max(1rem, env(safe-area-inset-top)) max(1rem, env(safe-area-inset-right))
    max(1rem, env(safe-area-inset-bottom)) max(1rem, env(safe-area-inset-left));
`,Oj=q.div`
  width: min(calc(100% - 2rem), 34rem);
  margin: 0 auto;
  padding-block: calc(1.25rem + env(safe-area-inset-top));
  color: ${e=>e.theme.color.textMuted};
  text-align: center;
`,kj=q.div`
  width: min(100%, 24rem);
  position: relative;
`,Aj=q.div`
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
`,jj=q.aside`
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
`;function Mj({onlineSession:e=null,onlineView:t=null,onlineAccount:n=null}={}){let r=nj({onlineSession:e,onlineView:t}),i=Hx(r),[a,o]=(0,W.useState)(!1),s=B0(r.tierBalanceFeedback),{intro:c,guides:l,achievements:u}=r.state,d=xw(!!(c.byteCreated||c.mainGameUnlocked)),f=!r.devModeActive&&!r.sandboxActive&&!r.incompatibleSaveReason&&!c.byteCreated&&!c.mainGameUnlocked&&!(c.bits>0)&&!(u?.counters?.pings>0)&&!Object.values(u?.earned??{}).some(Boolean)&&_2(l)&&!(r.state.purge?.count>0)&&!(r.state.era?.count>0),p=f&&!D2(r.state,`openingPrelude`),m=(0,W.useRef)(!1),h=(0,W.useRef)(null),g=(0,W.useRef)(!1),_=(0,W.useCallback)(e=>{e&&g.current&&(g.current=!1,document.activeElement===document.body&&e.focus())},[]);(0,W.useLayoutEffect)(()=>{!p&&f&&m.current&&(m.current=!1,h.current?.focus())},[f,p]);let v=()=>{m.current=!0,r.actions.markGuideSeen(y2)},[y,b]=(0,W.useState)(!1),x=(0,W.useRef)(!1),S=(0,W.useRef)(!1),C=f||y,w=()=>{f&&!x.current&&(x.current=!0,g.current=document.activeElement===h.current,r.onlineAuthoritative?(S.current=!0,r.actions.tapIntroBit()||(S.current=!1,x.current=!1)):(b(!0),r.actions.tapIntroBit()))};(0,W.useLayoutEffect)(()=>{r.onlineAuthoritative&&S.current&&t?.status===`ready`&&(S.current=!1,c.bits>0&&!f?b(!0):x.current=!1)},[r.onlineAuthoritative,t?.status,c.bits,f]),(0,W.useEffect)(()=>{if(!y)return;let e=setTimeout(()=>b(!1),Ej);return()=>clearTimeout(e)},[y]),(0,W.useEffect)(()=>{f&&!y&&!S.current&&(x.current=!1)},[f,y]);let[T,E]=(0,W.useState)(e5),D=(e,t)=>{E(n=>({...n,[e]:t})),t5(e,t)},[O,k]=(0,W.useState)(Xx),[A,j]=(0,W.useState)(Tx),[M,ee]=(0,W.useState)(Sj),[N,P]=(0,W.useState)(Ox),[te,F]=(0,W.useState)(null),I=Ux(),L=qx({saved:N,preview:te,entitlements:I}),[R,ne]=(0,W.useState)(`game`),[re]=(0,W.useState)(()=>zC()),[ie,ae]=(0,W.useState)(WC),oe=(0,W.useSyncExternalStore)(ij,rj,()=>!1),z=aj(oe&&!re),B=re||u0.getPlatform()===`ios`,[se,ce]=(0,W.useState)(null),le=y9(),V=le.layoutClass!==`compact`,H=le.width>=q2.expanded,ue=re?ie:`left`,de=KC(H,re),fe=e=>{GC(e),ae(e)},[pe,me]=(0,W.useState)(!1),[he,ge]=(0,W.useState)(!1),_e=(0,W.useRef)(!1);(0,W.useEffect)(()=>{_e.current&&!r.sandboxActive&&(ne(`game`),ge(!1)),_e.current=r.sandboxActive},[r.sandboxActive]);let ve=(0,W.useRef)(null),[ye,be]=(0,W.useState)(null),[U,xe]=(0,W.useState)(0),Se=QS(),Ce=r.state.intro.mainGameUnlocked,we=!!(Ce&&Se),Te=!Tj.has(R)&&(!Ce||R===`foundry`),Ee=s9(R),De=Xh(r.state),Oe=Bo(r.state),ke=Ce,Ae=Ce&&Du(r.state),je=(r.state.purge?.count??0)>=1||(r.state.era?.count??0)>=1||Tu(r.state)&&Jr.some(e=>r.state.intro?.[e.autoFlagField]),Me=Ce&&!Q(r.state)&&qc(r.state,{kind:`rebootReached`}),Ne=Ce&&Eu(r.state),Pe=Ce&&Wc(r.state),Fe=l4===`ios`&&!r.devModeActive,Ie=new Set([!De&&`boosters`,!Oe&&`compute`,!Me&&`hyperscale`,!ke&&`game`,!Ae&&`perks`,!Ne&&`challenges`,!Pe&&`arena`,`minute`,`dev`,!nr.enabled&&`achievements`,`darkweb`]),Le=new Set(Object.keys(FC).filter(e=>!Ie.has(e))),G=Te?`foundry`:Le.has(R)?R:Ce?`game`:`foundry`,Re=VC(G,re),ze=V?null:CS(Le),Be=ze?SS(G,ze)?.id:void 0,Ve=ze?.find(e=>e.id===Be),He=(0,W.useRef)({});(0,W.useLayoutEffect)(()=>{Be&&(He.current[Be]=G)},[Be,G]);let Ue=s9(G)?`progress`:G,{recordEasterEgg:We}=r.actions,Ge=(0,W.useCallback)(e=>{Zx(e)&&(k(e),e===5&&We(`selfDestructMessage`))},[We]),Ke=(0,W.useRef)(0),qe=(0,W.useRef)(0),Je=(0,W.useRef)(new Set),Ye=`${r.achievementBaseline.epoch}:${r.sandboxActive}`;(0,W.useEffect)(()=>{Ke.current=0,qe.current=0,Je.current=new Set},[Ye]);let Xe=[`foundry`,De&&`boosters`,Oe&&`compute`,Me&&`hyperscale`,ke&&`game`,Ae&&`perks`,Ne&&`challenges`,Pe&&`arena`,`progress`,`stats`,`info`,`settings`].filter(Boolean),Ze=e=>{Je.current.add(s9(e)?`progress`:e),!Je.current.done&&Xe.every(e=>Je.current.has(e))&&(Je.current.done=!0,We(`webCrawler`))};(0,W.useEffect)(()=>{Ze(Ue)},[Ue,Ye,Xe.length]),(0,W.useEffect)(()=>{if(C||typeof navigator<`u`&&navigator.webdriver)return;let e=()=>{Cj(jr)&&document.visibilityState!==`hidden`&&We(`nightOwl`)};e();let t=setInterval(e,6e4);return()=>clearInterval(t)},[We,C]);let Qe=V&&!re&&oe&&le.width>=784?LC(G,{available:Le,gated:!Ce,challengeActive:!!Q(r.state)}):null,$e=z&&(!Qe||p||C),et=!r.restoringSandbox&&(G===`darkweb`||Qe===`darkweb`),tt=(0,W.useRef)(new Set);(0,W.useLayoutEffect)(()=>{tt.current.clear()},[et,Ye]);let nt=e=>{et&&el(r.state,e)&&(el(r.state,`pandorasBox`)||We(`firstDarkWebLeakOpened`),el(r.state,`tearOne`)||tt.current.size>=3||tt.current.has(e)||(tt.current.add(e),tt.current.size===3&&We(`darkWebLeaksRead`,3)))},[rt,it]=(0,W.useState)(null),at=e=>{r.actions.openManualLink(),lt(`info`),it({section:`achievements section`,anchor:`manual-${e}`,nonce:Date.now()})},[ot,st]=(0,W.useState)(null),ct=(0,W.useRef)(0),lt=(e,{boostTierIndex:t}={})=>{it(null);let n=e===`storage`?`foundry`:e;Le.has(n)&&(st(n===`boosters`&&t!=null?{tierIndex:t,nonce:++ct.current}:null),Ze(n),n===`foundry`&&xe(e=>e+1),ne(n))},ut=e=>{if(ze){if(je&&e===`perks`&&G===`perks`&&ve.current){ve.current.cycleTab();return}let t=ze.find(t=>t.id===e);t&&lt(wS(t,G,He.current[t.id]))}else if(e===`progress`){let e=o9(!1).map(e=>e.id).filter(e=>Le.has(e));lt(Ee&&e.includes(R)?e[(e.indexOf(R)+1)%e.length]:wj())}else e===Ue&&ve.current?ve.current.cycleTab():lt(e)},dt=async(e=!1)=>{if(e&&!window.confirm(`Exit Sandbox and lose any unsaved progress?`))return;me(!0);let t=await r.changeSandbox(e?`exit_without_saving`:`exit`);me(!1),ge(!t.ok)},ft=async()=>{if(Ul(r.state))return;let e=r.onlineAuthoritative&&!r.devModeActive&&!r.sandboxActive?`Erase the current online game on all devices and start over from the Byte Foundry?

Other game slots and account-level attempts are kept. This cannot be undone.`:r.devModeActive&&r.onlineAuthoritative?`Reset only the detached Dev experiment? Your online game is kept.`:L8(r.sandboxActive);if(!window.confirm(e))return;let t=r.onlineAuthoritative?await r.resetGame():r.resetGame();t?.ok===!1?window.alert(r.onlineAuthoritative?t.pending?`The reset is awaiting online verification. Reconnect before repeating it.`:`The online save is busy or unavailable. No reset was requested.`:`Could not disconnect local sync before resetting. Your progress has not been reset.`):ne(`game`)},{requestReset:pt,dialog:mt}=vS([G,r.savesMeta?.activeSlotId,r.sandboxActive,r.devModeActive,r.state.era?.count,r.state.purge.count,r.state.scaleUpCount,r.state.overclockLastClaimCompletedLevels,Q(r.state)?.id,Ul(r.state)].join(`:`)),ht=()=>{Ul(r.state)||pt({key:`restart`,title:`Restart current Purge?`,confirmLabel:`Restart Purge`,gain:[`Fresh Factory run`,`No PP`],lose:[`Factory balance`,`Tier levels`,`Accelerate`,`Scale Up`,`Overclock`,`Active Power Boosts`],note:`A running Challenge restarts.`,keep:[`Foundry`,`Existing PP`,`Purge count`,`Permanent upgrades`,`Reboot progress`],run:r.restartPurge})},gt=()=>{Ul(r.state)||pt({key:`reformat`,prestige:!0,icon:`💿`,title:`Reformat Byte Foundry?`,confirmLabel:`Reformat`,gain:`Fresh Foundry`,lose:[`Live Foundry balances`,`Disks`,`Pool compactions`,`Lake contents`,`Automated Power units`],keep:[`Factory`,`PP`,`Permanent upgrades`,`Power tiers without Auto-charge`,`Data Stream and disk rebuild milestones`],run:()=>{r.resetByteFoundry(),R===`boosters`&&ne(`foundry`)}})},{recordButtonClick:_t}=r.actions;(0,W.useEffect)(()=>{let e=!1,t=t=>{t.repeat&&t.key===`Enter`&&t.target?.closest?.(`button, [role="button"]`)&&(e=!0)},n=t=>{if(e){e=!1;return}let n=t.target?.closest?.(`button, [role="button"]`);n&&_t(n)};return document.addEventListener(`keydown`,t,!0),document.addEventListener(`click`,n,!0),()=>{document.removeEventListener(`keydown`,t,!0),document.removeEventListener(`click`,n,!0)}},[_t]),(0,W.useEffect)(()=>{let e=e=>{let t=e.target?.closest?.(`button`);t?.disabled&&/^buy\b/i.test((t.getAttribute(`aria-label`)??t.textContent??``).trim())&&(qe.current+=1,We(`unaffordableTaps`,qe.current))},t=()=>We(`confirmCancels`);return document.addEventListener(`pointerdown`,e,!0),window.addEventListener(K9,t),()=>{document.removeEventListener(`pointerdown`,e,!0),window.removeEventListener(K9,t)}},[We]),(0,W.useEffect)(()=>{if(A!==`system`||typeof window.matchMedia!=`function`)return;let e=window.matchMedia(`(prefers-color-scheme: light)`),t=()=>ee(x9(`system`));return e.addEventListener(`change`,t),()=>e.removeEventListener(`change`,t)},[A]);let vt=(0,W.useCallback)(e=>{kx(e),P(e),F(null)},[]),yt=e=>{e!==A&&(Ke.current+=1,We(`themeSwitches`,Ke.current),x9(e)===`light`&&Cj(Mr)&&We(`flashbang`)),Ax(e),j(e),ee(x9(e))},[bt,xt]=(0,W.useState)(null),[St,Ct]=(0,W.useState)(null),wt=r.devModeActive||r.sandboxActive,Tt=ya(Ye,r.achievementBaseline.challengeIds??xj,X1(r.state),!wt),Et=Tt.ids.length>0,Dt=U4(),Ot={capabilities:{rewardedAds:!wt&&Dt.adsAvailable,store:!wt&&Dt.iapAvailable,cloudSave:!r.onlineAuthoritative&&!wt&&!1}},kt=r.achievementBaseline.epoch,At=G,jt=bt?.epoch===kt&&bt.page===At?bt:null,Mt=Q(r.state),Nt=!C&&!r.devModeActive&&At!==`dev`&&!(Mt&&At===`game`),Pt=new Set([At]);Qe&&Pt.add(Qe),Mt&&Pt.delete(`game`);let Ft=Ec(r.state)>0||r.state.era?.count>0,It=Nt?A2(r.state,Ot).filter(e=>(!Ft||e.id!==`factory`&&e.id!==`purge`)&&!(r.state.era?.count>0&&e.id===`reboot`)):[],Lt=It.find(e=>Pt.has(e.page)||!Mt&&e.layout===`factoryChain`&&At===`foundry`),Rt=jt?x2[jt.id]:Lt,zt=ma(!!Rt,{ignoreAchievementToasts:Rt?.id===`reboot`}),Bt=St?.epoch===kt&&St?.page===At,Vt=r.state[nv],Ht=!zt&&!Vt&&!r.incompatibleSaveReason?Rt:null,Ut=Bt?x2[St.id]:Ht,Wt=rw({visible:nr.enabled&&!r.restoringSandbox&&!C&&!Ut&&!Vt&&!r.incompatibleSaveReason&&(G===`game`||Qe===`game`)&&!(r.state.purge?.count===0&&Ul(r.state)),earned:el(r.state,`upsideDownMonitor`),epoch:Ye,onEarn:()=>We(`factoryUpsideDown`)});(0,W.useLayoutEffect)(()=>{!Bt&&Ht&&Ct({id:Ht.id,epoch:kt,page:At,preview:!!jt})},[Bt,Ht,kt,At,jt]);let Gt=Bt?St.preview:!!jt,Kt=()=>{Gt||(r.actions.markGuideSeen(Ut.id),Ut.layout===`factoryChain`&&G!==`game`&&lt(`game`)),Ct(null),xt(null)},qt=J[0],Jt;if(Ut?.layout===`factoryChain`&&!Gt&&!Mt){let e=r.state,t=Ro(qt,e.purchaseLevels?.[qt.id]??1),n=Wl(e)(qt)&&!Ul(e)&&xu(e,qt)>=t;Jt={canBuy:n,cost:$f(t),onBuy:()=>{n&&(r.actions.buySingleTierUnit(qt.id),Kt())}}}let Yt=(t,a,c=!1)=>{let l=It.some(e=>e.presentation===`full`&&e.page===t),u=t===`game`&&!c&&!l&&Wt.control?{label:Wt.flipped?`Restore Factory orientation`:Wt.control===`check`?`Check Factory orientation`:`Flip Factory display`,activate:Wt.toggle}:void 0,d;if(t===`game`&&a&&!c&&!Gt&&Ut?.id===`factory`)d=(0,Y.jsx)(`div`,{inert:!0,children:Yt(`foundry`,!1)});else if(l&&(t===`game`||t===`boosters`))d=(0,Y.jsxs)(Y.Fragment,{children:[t===`game`&&a&&!c&&(0,Y.jsx)(Yw,{capRaisable:bc(r.state),claimOfflineAdReward:r.claimOfflineAdReward,dismissOfflineProgress:r.dismissOfflineProgress,offlineProgress:r.offlineProgress}),(0,Y.jsxs)(Oj,{children:[(0,Y.jsx)(Z7,{title:t===`game`?`Byte Factory`:`Power`}),(0,Y.jsx)(`p`,{children:`Intro first, then you can get started.`})]})]});else switch(t){case`foundry`:d=(0,Y.jsx)(qO,{showMission:a&&!c,onIntroPingMount:a&&!c?_:void 0,onOpenFactory:()=>lt(`game`),inlinePower:B,iPadLayout:re,showPower:!1,onOpenPower:De&&!c?e=>lt(`boosters`,{boostTierIndex:e}):void 0,focusNonce:c?void 0:U,game:r,showOfflineProgress:a&&!c,tabletSinglePage:V&&Re&&a&&!c});break;case`info`:d=(0,Y.jsx)(gj,{focus:c?null:rt,game:r,tabletSinglePage:V&&Re&&a&&!c});break;case`boosters`:d=(0,Y.jsx)(B?BE:IE,{game:r,requestedBoostTierIndex:a&&!c?ot?.tierIndex:void 0},a&&!c?ot?.nonce:void 0);break;case`compute`:d=(0,Y.jsx)(fj,{game:r,tabletSinglePage:V&&Re&&a&&!c});break;case`hyperscale`:d=(0,Y.jsx)(pj,{game:r,rebootIntroPending:l,tabletSinglePage:V&&Re&&a&&!c});break;case`perks`:d=(0,Y.jsx)(dj,{onTabChange:void 0,game:r,fullScreens:B,ref:a&&!c?ve:void 0,tabletSinglePage:V&&Re&&a&&!c});break;case`challenges`:d=(0,Y.jsx)(uj,{game:r});break;case`arena`:d=(0,Y.jsx)(mj,{game:r,tabletSinglePage:V&&Re&&a&&!c});break;case`minute`:d=(0,Y.jsx)(hj,{game:r,onlineAccount:n,onlineSession:e,allowBots:Fe,eventHaptics:s.supported&&s.events,onRoundChange:a&&!c?o:void 0});break;case`milestones`:d=(0,Y.jsx)(_j,{game:r,onNavigate:c?void 0:lt});break;case`stats`:d=(0,Y.jsx)(yj,{game:r});break;case`achievements`:d=(0,Y.jsx)(lj,{game:r,onOpenManual:at,tabletSinglePage:V&&Re&&a&&!c},kt);break;case`darkweb`:d=(0,Y.jsx)(lj,{darkWeb:!0,game:r,onOpenManual:at,onOpenLeak:c?void 0:nt},`darkweb:${kt}`);break;case`dev`:d=null;break;case`settings`:d=(0,Y.jsx)(vj,{onlineAccount:n,iCloudSync:i,achievementGestures:T,onAchievementGestureChange:D,achievementNotificationSeconds:O,onAchievementNotificationSecondsChange:Ge,game:r,gameHaptics:s,navSide:ie,onNavSideChange:re?fe:void 0,onReset:ft,onResetByteFoundry:gt,onRestartPurge:ht,onSandboxOpened:()=>ne(`game`),onThemePreferenceChange:yt,themePreference:A,onThemeStyleChange:vt,themeStyle:N,themeEntitlements:I,themePreview:te,onThemePreviewChange:F,tabletSinglePage:V&&Re&&a&&!c});break;default:d=(0,Y.jsx)(gA,{game:r,resetPreview:c,hasNotchBalances:we,onOpenHyperscale:!c&&Me&&es(r.state)?()=>lt(`hyperscale`):void 0,factoryTitleAction:u,showMission:a&&!c,showOfflineProgress:a&&!c,tabletSinglePage:V&&Re&&a&&!c})}let f=(0,Y.jsxs)(W.Suspense,{fallback:null,children:[d,c&&(0,Y.jsx)(`span`,{hidden:!0,"data-swipe-preview-ready":!0})]}),p=a?(0,Y.jsx)(c9,{group:Ve,titleIconAction:u,help:l?void 0:V5(t,r.state),currentPage:t,onNavigate:lt,wideProgress:V&&s9(t),showDarkWeb:!1,children:f}):f;return(0,Y.jsx)(_n,{theme:t===`darkweb`?d9:bj,children:p})},Xt=y7(r.state,r.onlineTimeMs);return B&&(Xt.foundry=h7({...Xt,lakes:_7(r.state)},[`foundry`,`lakes`])),(0,Y.jsxs)(S9,{mode:M,themeStyle:L,children:[(0,Y.jsx)(m9,{$darkWeb:G===`darkweb`,$iPhone:u0.getPlatform()===`ios`&&!re,$foldSingle:$e,$maskedHinge:z}),!r.restoringSandbox&&(0,Y.jsxs)(Y.Fragment,{children:[p?(0,Y.jsx)(i2,{guide:x2.openingPrelude,onAcknowledge:v},`opening-prelude`):C?(0,Y.jsx)(Dj,{children:(0,Y.jsxs)(kj,{children:[(0,Y.jsx)(Aj,{role:`status`,children:y?(0,Y.jsxs)(Y.Fragment,{children:[(0,Y.jsx)(`span`,{children:`0 → 1 bit`}),(0,Y.jsx)(`small`,{children:`Now fill it.`})]}):null}),(0,Y.jsx)(RD,{ref:h,"aria-label":`ping to generate a bit`,"aria-disabled":y,type:`button`,onClick:w,children:`👆 Ping`})]})}):(0,Y.jsxs)(Y.Fragment,{children:[we&&(0,Y.jsx)(_n,{theme:G===`darkweb`?d9:bj,children:(0,Y.jsx)(KS,{state:r.state,shoulders:Se})}),(0,Y.jsx)(ZC,{rail:V,foldSingle:$e,navClearance:se,attention:Xt,railSide:ue,railInset:de,mirrored:re,primary:G,swipeViews:Ve?.pages??(V&&s9(G)&&nr.enabled?o9(!1):void 0),onSwipeView:lt,swipeBlocked:!!(a||Ut||Vt||r.incompatibleSaveReason),centerPrimary:G===`foundry`&&!Ce,secondary:a?null:Qe,renderPage:Yt,factoryFlipped:Wt.flipped,banner:r.sandboxActive&&(0,Y.jsxs)(jj,{"aria-label":`Sandbox mode`,children:[(0,Y.jsx)(`strong`,{children:`Sandbox`}),(0,Y.jsx)(ia,{disabled:pe,onClick:()=>dt(),type:`button`,variant:`primary`,children:(0,Y.jsx)(ca,{children:`Exit Sandbox`})}),(he||r.sandboxSaveError)&&(0,Y.jsxs)(Y.Fragment,{children:[(0,Y.jsx)(`span`,{role:`status`,children:`Could not keep your latest Sandbox progress.`}),(0,Y.jsx)(ia,{disabled:pe,onClick:()=>dt(!0),type:`button`,variant:`ghost`,children:(0,Y.jsx)(ca,{children:`Exit and discard latest progress…`})})]})]}),utilityNavigation:!V&&!a&&(0,Y.jsx)(_n,{theme:G===`darkweb`?d9:bj,children:(0,Y.jsx)(FS,{currentPage:G,onNavigate:lt,showDev:!1})}),navigation:!a&&(0,Y.jsx)(_n,{theme:G===`darkweb`?d9:bj,children:(0,Y.jsx)(VS,{onClearanceChange:ce,attention:Xt,currentPage:Be??Ue,darkWeb:G===`darkweb`,groups:ze,onNavigate:ut,onUtilityNavigate:lt,rail:V,railSide:ue,railLabels:H,showBoosters:De,showComputeFlops:Oe,showHyperscale:Me,showDev:!1,showPerks:Ae,cycleFirmware:je,showChallenges:Ne,showArena:Pe,showMinute:!1,showTiers:ke,themeMode:M})})},r.sandboxActive?`sandbox`:`player`),Ut&&(0,Y.jsx)(i2,{guide:v2(r.state,Ut),factoryPurchase:Jt,onAcknowledge:Kt},`${kt}:${Ut.id}`),(0,Y.jsx)(Z0,{event:Vt,haptics:s.supported&&s.events}),(0,Y.jsx)(xa,{ids:Tt.ids,eligible:!Ut&&!Vt&&!Mt&&!r.offlineProgress&&!r.incompatibleSaveReason&&Ne,onDismiss:Tt.dismiss,onOpen:()=>{Tt.dismiss(),lt(`challenges`)},bottomClearance:V?`env(safe-area-inset-bottom)`:se,reserveMeter:G===`game`||Qe===`game`}),(0,Y.jsx)(yw,{bottomClearance:V?`env(safe-area-inset-bottom)`:se,rail:V,rightInset:re?de:void 0,reserveMeter:G===`game`||Qe===`game`,eligible:!Et&&!wt&&!Rt&&!Ut&&!Vt&&!Mt&&d&&(c.byteCreated||Ce)&&!r.incompatibleSaveReason&&(G===`foundry`||G===`game`)}),(0,Y.jsx)(kT,{hasPlayed:!!(r.state.intro?.byteCreated||Ce),isolated:wt,eligible:!Et&&!Rt&&!Ut&&!Vt&&!Mt&&!r.incompatibleSaveReason&&!r.offlineProgress}),r.incompatibleSaveReason?(0,Y.jsx)(eT,{onDismiss:r.dismissIncompatibleSaveNotice}):null]}),!1,mt,(0,Y.jsx)(b5,{paused:p||!!Ut,gestures:T,baseline:r.achievementBaseline,state:r.state,durationSeconds:O})]})]})}var Nj=36e5,Pj=`tens:minute:attempt-bank:v1`,Fj=/^match-v[1-9]\d*-[0-9a-f]{32}$/,Ij=64,Lj=(e,t)=>{if(e===null)return{balance:1,accruedAt:t,spent:[]};let n=JSON.parse(e);if(!Number.isInteger(n?.balance)||n.balance<0||n.balance>10||!Number.isSafeInteger(n?.accruedAt)||n.accruedAt<0||!Array.isArray(n?.spent)||n.spent.length>Ij||n.spent.some(e=>typeof e!=`string`||!Fj.test(e)))throw Error(`Invalid attempt bank`);return n},Rj=(e,t)=>{if(t<e.accruedAt||e.balance===10)return e;let n=Math.floor((t-e.accruedAt)/Nj);if(n<=0)return e;let r=Math.min(10,e.balance+n);return{...e,balance:r,accruedAt:r===10?t:e.accruedAt+n*Nj}},zj=(e,t)=>{if(!Number.isSafeInteger(t)||t<0)throw Error(`Invalid time`);let n=e.getItem(Pj);return{record:Rj(Lj(n,t),t),raw:n}},Bj=(e,t,n)=>{let r=JSON.stringify(n);t!==r&&e.setItem(Pj,r)},Vj=(e,t)=>{try{let{record:n,raw:r}=zj(e,t);return Bj(e,r,n),{balance:n.balance,nextAt:n.balance>=10?null:n.accruedAt+Nj}}catch{return null}},Hj=(e,t,n)=>{if(typeof t!=`string`||!Fj.test(t))return!1;try{let{record:r,raw:i}=zj(e,n);return r.spent.includes(t)?!0:r.balance?(Bj(e,i,{...r,balance:r.balance-1,accruedAt:r.balance===10?Math.max(n,r.accruedAt):r.accruedAt,spent:[...r.spent,t].slice(-64)}),!0):!1}catch{return!1}},Uj=[`0`,`1`,`2`],Wj=e=>Uj.map(t=>({id:t,name:e?.[t]??`Game ${Number(t)+1}`,unlocked:t===`0`})),Gj=e=>typeof e==`string`&&e.trim()===e&&e.length>0&&new TextEncoder().encode(e).length<=128&&!/[\u0000-\u001f\u007f]/.test(e);q.section`
  display: grid;
  align-content: center;
  justify-items: center;
  gap: 0.75rem;
  min-height: 100dvh;
  padding: 1rem;
  text-align: center;
  color: ${e=>e.theme.color.text};
  h1 { margin: 0; font-size: 1.25rem; }
  /* Programmatic focus announces the heading; interactive controls retain their themed focus rings. */
  h1:focus { outline: none; }
  p { max-width: 30rem; margin: 0; color: ${e=>e.theme.color.textMuted}; }
  ${e=>e.$retained&&`
    position: fixed;
    inset: 0;
    z-index: 1200;
    min-height: 0;
    width: 100%;
    height: 100%;
    max-width: none;
    max-height: none;
    margin: 0;
    border: 0;
    overflow-y: auto;
    align-content: safe center;
    background: ${e.theme.color.page};
    padding: max(1rem, env(safe-area-inset-top)) max(1rem, env(safe-area-inset-right))
      max(1rem, env(safe-area-inset-bottom)) max(1rem, env(safe-area-inset-left));
  `}
`,q.div`
  position: fixed;
  top: max(0.5rem, env(safe-area-inset-top));
  left: 50%;
  transform: translateX(-50%);
  z-index: 1200;
  max-width: calc(100% - 2rem);
  padding: 0.35rem 0.75rem;
  border-radius: 1rem;
  text-align: center;
  background: ${e=>e.theme.color.page};
  color: ${e=>e.theme.color.text};
  pointer-events: none;
`,q.div`
  width: min(100%, 24rem);
  display: grid;
  gap: 0.5rem;
`;var Kj=e=>{e&&e instanceof Function&&B2(async()=>{let{onCLS:e,onINP:t,onFCP:n,onLCP:r,onTTFB:i}=await import(`./web-vitals-fK_gmnL2.js`);return{onCLS:e,onINP:t,onFCP:n,onLCP:r,onTTFB:i}},[]).then(({onCLS:t,onINP:n,onFCP:r,onLCP:i,onTTFB:a})=>{t(e),n(e),r(e),i(e),a(e)})},qj=document.getElementById(`root`);if(!qj)throw Error(`Root element not found`);var Jj=L4();Jj.init(),(0,Ee.createRoot)(qj,Jj.rootOptions).render((0,Y.jsx)(W.StrictMode,{children:(0,Y.jsx)(Mj,{})})),Kj();export{n9 as $,tr as $i,Vf as $n,Q as $r,wy as $t,YO as A,Si as Ai,Dl as An,jl as Ar,l3 as At,vS as B,Zr as Bi,Jl as Bn,Qo as Br,f4 as Bt,xk as C,Hi as Ci,Zc as Cn,el as Cr,f3 as Ct,Jk as D,yr as Di,Xc as Dn,Fl as Dr,e6 as Dt,tA as E,Pr as Ei,Yc as En,Tu as Er,E6 as Et,UC as F,Mi as Fi,A_ as Fn,pu as Fr,w4 as Ft,I9 as G,Ur as Gi,Yl as Gn,as as Gr,t4 as Gt,nS as H,dr as Hi,Pl as Hn,Zo as Hr,m4 as Ht,MC as I,Ai as Ii,ks as In,us as Ir,C4 as It,l9 as J,Ii as Ji,Ed as Jn,ns as Jr,a4 as Jt,B9 as K,Wr as Ki,ll as Kn,ts as Kr,Q2 as Kt,PC as L,ji as Li,L_ as Ln,Go as Lr,x4 as Lt,iw as M,Li as Mi,T_ as Mn,dc as Mr,d6 as Mt,ow as N,Kn as Ni,D_ as Nn,Pf as Nr,U4 as Nt,cA as O,Ir as Oi,Qc as On,Xh as Or,J3 as Ot,cw as P,Yr as Pi,N_ as Pn,Wl as Pr,T4 as Pt,V7 as Q,Gr as Qi,yc as Qn,Io as Qr,a2 as Qt,uC as R,Ni as Ri,R_ as Rn,cs as Rr,g4 as Rt,rA as S,Ki as Si,ol as Sn,qc as Sr,k6 as St,eA as T,nr as Ti,Jc as Tn,V_ as Tr,d3 as Tt,H9 as U,si as Ui,Bc as Un,Yo as Ur,v4 as Ut,cS as V,fr as Vi,hc as Vn,Wo as Vr,_4 as Vt,V9 as W,ti as Wi,il as Wn,os as Wr,p4 as Wt,Z7 as X,zi as Xi,Fs as Xn,ss as Xr,x2 as Xt,f9 as Y,xi as Yi,El as Yn,Bo as Yr,s4 as Yt,W7 as Z,qr as Zi,Ec as Zn,es as Zr,D2 as Zt,wk as _,r as _a,ia as _i,Cs as _n,U_ as _r,r3 as _t,Hj as a,Nr as aa,go as ai,Z1 as an,tu as ar,Wx as at,Pk as b,oa as bi,yu as bn,x_ as br,q3 as bt,gA as c,fi as ca,Qa as ci,$1 as cn,ql as cr,Vx as ct,sA as d,Hr as da,Ka as di,C_ as dn,rc as dr,R8 as dt,li as ea,Do as ei,Vv as en,wl as er,M7 as et,aA as f,jn as fa,Ga as fi,wu as fn,vc as fr,z8 as ft,Ck as g,gn as ga,wa as gi,sc as gn,As as gr,s3 as gt,Lk as h,K as ha,Ta as hi,pc as hn,ws as hr,mx as ht,Vj as i,gi as ia,Z as ii,Q1 as in,ru as ir,h7 as it,DT as j,Ri as ji,k_ as jn,Ul as jr,p6 as jt,fk as k,ur as ki,sl as kn,Rs as kr,X3 as kt,Fk as l,J as la,eo as li,n0 as ln,oc as lr,Px as lt,zk as m,_n as ma,Da as mi,tc as mn,pd as mr,gx as mt,Gj as n,pr as na,Mo as ni,u0 as nn,ic as nr,f7 as nt,MA as o,ui as oa,yo as oi,t0 as on,nu as or,Gx as ot,Rk as p,q as pa,Oa as pi,Qs as pn,xc as pr,E8 as pt,R9 as q,Vi as qi,m_ as qn,ms as qr,e4 as qt,Nj as r,ci as ra,xo as ri,d0 as rn,Js as rr,p7 as rt,TA as s,di as sa,$a as si,e0 as sn,Gs as sr,Kx as st,Wj as t,zn as ta,No as ti,V0 as tn,Sl as tr,v7 as tt,iA as u,Ci as ua,Aa as ui,Z_ as un,ac as ur,m8 as ut,Ak as v,ca as vi,$f as vn,W_ as vr,S6 as vt,_k as w,Wi as wi,cl as wn,tl as wr,j6 as wt,Ik as x,la as xi,rl as xn,Td as xr,O6 as xt,Ek as y,aa as yi,Jf as yn,G_ as yr,h6 as yt,sC as z,Jr as zi,z_ as zn,rs as zr,h4 as zt};