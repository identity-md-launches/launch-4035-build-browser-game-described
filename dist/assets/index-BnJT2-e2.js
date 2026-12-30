(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const r of document.querySelectorAll('link[rel="modulepreload"]'))i(r);new MutationObserver(r=>{for(const s of r)if(s.type==="childList")for(const o of s.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&i(o)}).observe(document,{childList:!0,subtree:!0});function t(r){const s={};return r.integrity&&(s.integrity=r.integrity),r.referrerPolicy&&(s.referrerPolicy=r.referrerPolicy),r.crossOrigin==="use-credentials"?s.credentials="include":r.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function i(r){if(r.ep)return;r.ep=!0;const s=t(r);fetch(r.href,s)}})();var fv={exports:{}},Sc={},dv={exports:{}},ft={};/**
 * @license React
 * react.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var fl=Symbol.for("react.element"),Ly=Symbol.for("react.portal"),Ny=Symbol.for("react.fragment"),Dy=Symbol.for("react.strict_mode"),Iy=Symbol.for("react.profiler"),Uy=Symbol.for("react.provider"),Fy=Symbol.for("react.context"),Oy=Symbol.for("react.forward_ref"),By=Symbol.for("react.suspense"),ky=Symbol.for("react.memo"),zy=Symbol.for("react.lazy"),Im=Symbol.iterator;function Hy(n){return n===null||typeof n!="object"?null:(n=Im&&n[Im]||n["@@iterator"],typeof n=="function"?n:null)}var pv={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},mv=Object.assign,gv={};function No(n,e,t){this.props=n,this.context=e,this.refs=gv,this.updater=t||pv}No.prototype.isReactComponent={};No.prototype.setState=function(n,e){if(typeof n!="object"&&typeof n!="function"&&n!=null)throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,n,e,"setState")};No.prototype.forceUpdate=function(n){this.updater.enqueueForceUpdate(this,n,"forceUpdate")};function vv(){}vv.prototype=No.prototype;function Kd(n,e,t){this.props=n,this.context=e,this.refs=gv,this.updater=t||pv}var Zd=Kd.prototype=new vv;Zd.constructor=Kd;mv(Zd,No.prototype);Zd.isPureReactComponent=!0;var Um=Array.isArray,_v=Object.prototype.hasOwnProperty,Jd={current:null},xv={key:!0,ref:!0,__self:!0,__source:!0};function yv(n,e,t){var i,r={},s=null,o=null;if(e!=null)for(i in e.ref!==void 0&&(o=e.ref),e.key!==void 0&&(s=""+e.key),e)_v.call(e,i)&&!xv.hasOwnProperty(i)&&(r[i]=e[i]);var a=arguments.length-2;if(a===1)r.children=t;else if(1<a){for(var l=Array(a),u=0;u<a;u++)l[u]=arguments[u+2];r.children=l}if(n&&n.defaultProps)for(i in a=n.defaultProps,a)r[i]===void 0&&(r[i]=a[i]);return{$$typeof:fl,type:n,key:s,ref:o,props:r,_owner:Jd.current}}function Gy(n,e){return{$$typeof:fl,type:n.type,key:e,ref:n.ref,props:n.props,_owner:n._owner}}function Qd(n){return typeof n=="object"&&n!==null&&n.$$typeof===fl}function Vy(n){var e={"=":"=0",":":"=2"};return"$"+n.replace(/[=:]/g,function(t){return e[t]})}var Fm=/\/+/g;function Xc(n,e){return typeof n=="object"&&n!==null&&n.key!=null?Vy(""+n.key):e.toString(36)}function _u(n,e,t,i,r){var s=typeof n;(s==="undefined"||s==="boolean")&&(n=null);var o=!1;if(n===null)o=!0;else switch(s){case"string":case"number":o=!0;break;case"object":switch(n.$$typeof){case fl:case Ly:o=!0}}if(o)return o=n,r=r(o),n=i===""?"."+Xc(o,0):i,Um(r)?(t="",n!=null&&(t=n.replace(Fm,"$&/")+"/"),_u(r,e,t,"",function(u){return u})):r!=null&&(Qd(r)&&(r=Gy(r,t+(!r.key||o&&o.key===r.key?"":(""+r.key).replace(Fm,"$&/")+"/")+n)),e.push(r)),1;if(o=0,i=i===""?".":i+":",Um(n))for(var a=0;a<n.length;a++){s=n[a];var l=i+Xc(s,a);o+=_u(s,e,t,l,r)}else if(l=Hy(n),typeof l=="function")for(n=l.call(n),a=0;!(s=n.next()).done;)s=s.value,l=i+Xc(s,a++),o+=_u(s,e,t,l,r);else if(s==="object")throw e=String(n),Error("Objects are not valid as a React child (found: "+(e==="[object Object]"?"object with keys {"+Object.keys(n).join(", ")+"}":e)+"). If you meant to render a collection of children, use an array instead.");return o}function Ml(n,e,t){if(n==null)return n;var i=[],r=0;return _u(n,i,"","",function(s){return e.call(t,s,r++)}),i}function Wy(n){if(n._status===-1){var e=n._result;e=e(),e.then(function(t){(n._status===0||n._status===-1)&&(n._status=1,n._result=t)},function(t){(n._status===0||n._status===-1)&&(n._status=2,n._result=t)}),n._status===-1&&(n._status=0,n._result=e)}if(n._status===1)return n._result.default;throw n._result}var Wn={current:null},xu={transition:null},Xy={ReactCurrentDispatcher:Wn,ReactCurrentBatchConfig:xu,ReactCurrentOwner:Jd};function Mv(){throw Error("act(...) is not supported in production builds of React.")}ft.Children={map:Ml,forEach:function(n,e,t){Ml(n,function(){e.apply(this,arguments)},t)},count:function(n){var e=0;return Ml(n,function(){e++}),e},toArray:function(n){return Ml(n,function(e){return e})||[]},only:function(n){if(!Qd(n))throw Error("React.Children.only expected to receive a single React element child.");return n}};ft.Component=No;ft.Fragment=Ny;ft.Profiler=Iy;ft.PureComponent=Kd;ft.StrictMode=Dy;ft.Suspense=By;ft.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=Xy;ft.act=Mv;ft.cloneElement=function(n,e,t){if(n==null)throw Error("React.cloneElement(...): The argument must be a React element, but you passed "+n+".");var i=mv({},n.props),r=n.key,s=n.ref,o=n._owner;if(e!=null){if(e.ref!==void 0&&(s=e.ref,o=Jd.current),e.key!==void 0&&(r=""+e.key),n.type&&n.type.defaultProps)var a=n.type.defaultProps;for(l in e)_v.call(e,l)&&!xv.hasOwnProperty(l)&&(i[l]=e[l]===void 0&&a!==void 0?a[l]:e[l])}var l=arguments.length-2;if(l===1)i.children=t;else if(1<l){a=Array(l);for(var u=0;u<l;u++)a[u]=arguments[u+2];i.children=a}return{$$typeof:fl,type:n.type,key:r,ref:s,props:i,_owner:o}};ft.createContext=function(n){return n={$$typeof:Fy,_currentValue:n,_currentValue2:n,_threadCount:0,Provider:null,Consumer:null,_defaultValue:null,_globalName:null},n.Provider={$$typeof:Uy,_context:n},n.Consumer=n};ft.createElement=yv;ft.createFactory=function(n){var e=yv.bind(null,n);return e.type=n,e};ft.createRef=function(){return{current:null}};ft.forwardRef=function(n){return{$$typeof:Oy,render:n}};ft.isValidElement=Qd;ft.lazy=function(n){return{$$typeof:zy,_payload:{_status:-1,_result:n},_init:Wy}};ft.memo=function(n,e){return{$$typeof:ky,type:n,compare:e===void 0?null:e}};ft.startTransition=function(n){var e=xu.transition;xu.transition={};try{n()}finally{xu.transition=e}};ft.unstable_act=Mv;ft.useCallback=function(n,e){return Wn.current.useCallback(n,e)};ft.useContext=function(n){return Wn.current.useContext(n)};ft.useDebugValue=function(){};ft.useDeferredValue=function(n){return Wn.current.useDeferredValue(n)};ft.useEffect=function(n,e){return Wn.current.useEffect(n,e)};ft.useId=function(){return Wn.current.useId()};ft.useImperativeHandle=function(n,e,t){return Wn.current.useImperativeHandle(n,e,t)};ft.useInsertionEffect=function(n,e){return Wn.current.useInsertionEffect(n,e)};ft.useLayoutEffect=function(n,e){return Wn.current.useLayoutEffect(n,e)};ft.useMemo=function(n,e){return Wn.current.useMemo(n,e)};ft.useReducer=function(n,e,t){return Wn.current.useReducer(n,e,t)};ft.useRef=function(n){return Wn.current.useRef(n)};ft.useState=function(n){return Wn.current.useState(n)};ft.useSyncExternalStore=function(n,e,t){return Wn.current.useSyncExternalStore(n,e,t)};ft.useTransition=function(){return Wn.current.useTransition()};ft.version="18.3.1";dv.exports=ft;var ga=dv.exports;/**
 * @license React
 * react-jsx-runtime.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Yy=ga,qy=Symbol.for("react.element"),$y=Symbol.for("react.fragment"),Ky=Object.prototype.hasOwnProperty,Zy=Yy.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,Jy={key:!0,ref:!0,__self:!0,__source:!0};function Sv(n,e,t){var i,r={},s=null,o=null;t!==void 0&&(s=""+t),e.key!==void 0&&(s=""+e.key),e.ref!==void 0&&(o=e.ref);for(i in e)Ky.call(e,i)&&!Jy.hasOwnProperty(i)&&(r[i]=e[i]);if(n&&n.defaultProps)for(i in e=n.defaultProps,e)r[i]===void 0&&(r[i]=e[i]);return{$$typeof:qy,type:n,key:s,ref:o,props:r,_owner:Zy.current}}Sc.Fragment=$y;Sc.jsx=Sv;Sc.jsxs=Sv;fv.exports=Sc;var wv=fv.exports;const yu={meshes:0,lit:0,unlit:0,custom:0,textured:0,relief:0,reflecting:0,lights:0,shadowLights:0,casters:0,environment:!1,fog:!1,post:!1},Qy="arcade-sdk",jy="arcade-host",Ev=2,rf=/^[a-z][a-z0-9-]{1,23}$/,Tv=4096;let Mu={phase:"title",score:0,progress:0,health:1,stats:{},tick:0,runSeconds:0,fps:0,triangles:0,drawCalls:0,shadows:!1,look:yu,audioPeak:0,camera:[0,0,0],yaw:0,pitch:0,device:"keyboard"},Om=!1,sf=new Set,of="",af=null,va=!1,lf=null,aa=!1,Su="",la=null;function ls(n){window.parent!==window&&window.parent.postMessage({ns:Qy,v:Ev,...n},"*")}window.addEventListener("message",n=>{if(window.parent===window||n.source!==window.parent)return;const e=n.data;!e||typeof e!="object"||e.ns!==jy||e.v!==Ev||(e.type==="inventory"&&Array.isArray(e.owned)&&e.owned.length<=16?(sf=new Set(e.owned.filter(t=>typeof t=="string"&&rf.test(t))),typeof e.saved=="string"&&e.saved.length<=Tv&&(of=e.saved),aa=e.store===!0,Su=typeof e.coin=="string"&&rf.test(e.coin)?e.coin:"",la==null||la(),la=null):e.type==="continue"&&va&&af?(va=!1,af()):e.type==="pause"&&lf&&lf())});function eM(n=600){return window.parent===window?Promise.resolve():new Promise(e=>{const t=window.setTimeout(e,n);la=()=>{window.clearTimeout(t),e()},ls({type:"hello"})})}const Sn={ready(){Om||(Om=!0,ls({type:"ready"}))},gameplayStart(){va=!1,ls({type:"gameplayStart"})},gameOver(n,e){va=!e,ls({type:"gameOver",score:Number.isFinite(n)?Math.max(0,Math.floor(n)):0,won:!!e})},report(n){Mu=n},owns(n){return sf.has(n)},setOwnedForPreview(n){sf=new Set(n.filter(e=>rf.test(e)))},onContinue(n){af=n},onPause(n){lf=n},hasStore(){return aa},hasContinue(){return aa&&Su!==""},openStore(){aa&&ls({type:"store"})},offerContinue(){aa&&Su&&va&&ls({type:"store",item:Su})},loadSaved(){return of},save(n){n.length>Tv||(of=n,ls({type:"save",data:n}))}};Object.defineProperty(window,"__gameState",{value:()=>({...Mu,stats:{...Mu.stats},camera:[...Mu.camera]}),writable:!1,configurable:!1});var Av={exports:{}},li={},bv={exports:{}},Cv={};/**
 * @license React
 * scheduler.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */(function(n){function e(F,N){var W=F.length;F.push(N);e:for(;0<W;){var Z=W-1>>>1,ae=F[Z];if(0<r(ae,N))F[Z]=N,F[W]=ae,W=Z;else break e}}function t(F){return F.length===0?null:F[0]}function i(F){if(F.length===0)return null;var N=F[0],W=F.pop();if(W!==N){F[0]=W;e:for(var Z=0,ae=F.length,Le=ae>>>1;Z<Le;){var Q=2*(Z+1)-1,he=F[Q],xe=Q+1,de=F[xe];if(0>r(he,W))xe<ae&&0>r(de,he)?(F[Z]=de,F[xe]=W,Z=xe):(F[Z]=he,F[Q]=W,Z=Q);else if(xe<ae&&0>r(de,W))F[Z]=de,F[xe]=W,Z=xe;else break e}}return N}function r(F,N){var W=F.sortIndex-N.sortIndex;return W!==0?W:F.id-N.id}if(typeof performance=="object"&&typeof performance.now=="function"){var s=performance;n.unstable_now=function(){return s.now()}}else{var o=Date,a=o.now();n.unstable_now=function(){return o.now()-a}}var l=[],u=[],c=1,h=null,f=3,d=!1,m=!1,M=!1,v=typeof setTimeout=="function"?setTimeout:null,p=typeof clearTimeout=="function"?clearTimeout:null,g=typeof setImmediate<"u"?setImmediate:null;typeof navigator<"u"&&navigator.scheduling!==void 0&&navigator.scheduling.isInputPending!==void 0&&navigator.scheduling.isInputPending.bind(navigator.scheduling);function _(F){for(var N=t(u);N!==null;){if(N.callback===null)i(u);else if(N.startTime<=F)i(u),N.sortIndex=N.expirationTime,e(l,N);else break;N=t(u)}}function y(F){if(M=!1,_(F),!m)if(t(l)!==null)m=!0,k(E);else{var N=t(u);N!==null&&I(y,N.startTime-F)}}function E(F,N){m=!1,M&&(M=!1,p(S),S=-1),d=!0;var W=f;try{for(_(N),h=t(l);h!==null&&(!(h.expirationTime>N)||F&&!D());){var Z=h.callback;if(typeof Z=="function"){h.callback=null,f=h.priorityLevel;var ae=Z(h.expirationTime<=N);N=n.unstable_now(),typeof ae=="function"?h.callback=ae:h===t(l)&&i(l),_(N)}else i(l);h=t(l)}if(h!==null)var Le=!0;else{var Q=t(u);Q!==null&&I(y,Q.startTime-N),Le=!1}return Le}finally{h=null,f=W,d=!1}}var w=!1,x=null,S=-1,R=5,b=-1;function D(){return!(n.unstable_now()-b<R)}function H(){if(x!==null){var F=n.unstable_now();b=F;var N=!0;try{N=x(!0,F)}finally{N?X():(w=!1,x=null)}}else w=!1}var X;if(typeof g=="function")X=function(){g(H)};else if(typeof MessageChannel<"u"){var L=new MessageChannel,U=L.port2;L.port1.onmessage=H,X=function(){U.postMessage(null)}}else X=function(){v(H,0)};function k(F){x=F,w||(w=!0,X())}function I(F,N){S=v(function(){F(n.unstable_now())},N)}n.unstable_IdlePriority=5,n.unstable_ImmediatePriority=1,n.unstable_LowPriority=4,n.unstable_NormalPriority=3,n.unstable_Profiling=null,n.unstable_UserBlockingPriority=2,n.unstable_cancelCallback=function(F){F.callback=null},n.unstable_continueExecution=function(){m||d||(m=!0,k(E))},n.unstable_forceFrameRate=function(F){0>F||125<F?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):R=0<F?Math.floor(1e3/F):5},n.unstable_getCurrentPriorityLevel=function(){return f},n.unstable_getFirstCallbackNode=function(){return t(l)},n.unstable_next=function(F){switch(f){case 1:case 2:case 3:var N=3;break;default:N=f}var W=f;f=N;try{return F()}finally{f=W}},n.unstable_pauseExecution=function(){},n.unstable_requestPaint=function(){},n.unstable_runWithPriority=function(F,N){switch(F){case 1:case 2:case 3:case 4:case 5:break;default:F=3}var W=f;f=F;try{return N()}finally{f=W}},n.unstable_scheduleCallback=function(F,N,W){var Z=n.unstable_now();switch(typeof W=="object"&&W!==null?(W=W.delay,W=typeof W=="number"&&0<W?Z+W:Z):W=Z,F){case 1:var ae=-1;break;case 2:ae=250;break;case 5:ae=1073741823;break;case 4:ae=1e4;break;default:ae=5e3}return ae=W+ae,F={id:c++,callback:N,priorityLevel:F,startTime:W,expirationTime:ae,sortIndex:-1},W>Z?(F.sortIndex=W,e(u,F),t(l)===null&&F===t(u)&&(M?(p(S),S=-1):M=!0,I(y,W-Z))):(F.sortIndex=ae,e(l,F),m||d||(m=!0,k(E))),F},n.unstable_shouldYield=D,n.unstable_wrapCallback=function(F){var N=f;return function(){var W=f;f=N;try{return F.apply(this,arguments)}finally{f=W}}}})(Cv);bv.exports=Cv;var tM=bv.exports;/**
 * @license React
 * react-dom.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var nM=ga,oi=tM;function ve(n){for(var e="https://reactjs.org/docs/error-decoder.html?invariant="+n,t=1;t<arguments.length;t++)e+="&args[]="+encodeURIComponent(arguments[t]);return"Minified React error #"+n+"; visit "+e+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}var Rv=new Set,Ia={};function Cs(n,e){go(n,e),go(n+"Capture",e)}function go(n,e){for(Ia[n]=e,n=0;n<e.length;n++)Rv.add(e[n])}var pr=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),uf=Object.prototype.hasOwnProperty,iM=/^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/,Bm={},km={};function rM(n){return uf.call(km,n)?!0:uf.call(Bm,n)?!1:iM.test(n)?km[n]=!0:(Bm[n]=!0,!1)}function sM(n,e,t,i){if(t!==null&&t.type===0)return!1;switch(typeof e){case"function":case"symbol":return!0;case"boolean":return i?!1:t!==null?!t.acceptsBooleans:(n=n.toLowerCase().slice(0,5),n!=="data-"&&n!=="aria-");default:return!1}}function oM(n,e,t,i){if(e===null||typeof e>"u"||sM(n,e,t,i))return!0;if(i)return!1;if(t!==null)switch(t.type){case 3:return!e;case 4:return e===!1;case 5:return isNaN(e);case 6:return isNaN(e)||1>e}return!1}function Xn(n,e,t,i,r,s,o){this.acceptsBooleans=e===2||e===3||e===4,this.attributeName=i,this.attributeNamespace=r,this.mustUseProperty=t,this.propertyName=n,this.type=e,this.sanitizeURL=s,this.removeEmptyString=o}var _n={};"children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(n){_n[n]=new Xn(n,0,!1,n,null,!1,!1)});[["acceptCharset","accept-charset"],["className","class"],["htmlFor","for"],["httpEquiv","http-equiv"]].forEach(function(n){var e=n[0];_n[e]=new Xn(e,1,!1,n[1],null,!1,!1)});["contentEditable","draggable","spellCheck","value"].forEach(function(n){_n[n]=new Xn(n,2,!1,n.toLowerCase(),null,!1,!1)});["autoReverse","externalResourcesRequired","focusable","preserveAlpha"].forEach(function(n){_n[n]=new Xn(n,2,!1,n,null,!1,!1)});"allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(n){_n[n]=new Xn(n,3,!1,n.toLowerCase(),null,!1,!1)});["checked","multiple","muted","selected"].forEach(function(n){_n[n]=new Xn(n,3,!0,n,null,!1,!1)});["capture","download"].forEach(function(n){_n[n]=new Xn(n,4,!1,n,null,!1,!1)});["cols","rows","size","span"].forEach(function(n){_n[n]=new Xn(n,6,!1,n,null,!1,!1)});["rowSpan","start"].forEach(function(n){_n[n]=new Xn(n,5,!1,n.toLowerCase(),null,!1,!1)});var jd=/[\-:]([a-z])/g;function ep(n){return n[1].toUpperCase()}"accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(n){var e=n.replace(jd,ep);_n[e]=new Xn(e,1,!1,n,null,!1,!1)});"xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(n){var e=n.replace(jd,ep);_n[e]=new Xn(e,1,!1,n,"http://www.w3.org/1999/xlink",!1,!1)});["xml:base","xml:lang","xml:space"].forEach(function(n){var e=n.replace(jd,ep);_n[e]=new Xn(e,1,!1,n,"http://www.w3.org/XML/1998/namespace",!1,!1)});["tabIndex","crossOrigin"].forEach(function(n){_n[n]=new Xn(n,1,!1,n.toLowerCase(),null,!1,!1)});_n.xlinkHref=new Xn("xlinkHref",1,!1,"xlink:href","http://www.w3.org/1999/xlink",!0,!1);["src","href","action","formAction"].forEach(function(n){_n[n]=new Xn(n,1,!1,n.toLowerCase(),null,!0,!0)});function tp(n,e,t,i){var r=_n.hasOwnProperty(e)?_n[e]:null;(r!==null?r.type!==0:i||!(2<e.length)||e[0]!=="o"&&e[0]!=="O"||e[1]!=="n"&&e[1]!=="N")&&(oM(e,t,r,i)&&(t=null),i||r===null?rM(e)&&(t===null?n.removeAttribute(e):n.setAttribute(e,""+t)):r.mustUseProperty?n[r.propertyName]=t===null?r.type===3?!1:"":t:(e=r.attributeName,i=r.attributeNamespace,t===null?n.removeAttribute(e):(r=r.type,t=r===3||r===4&&t===!0?"":""+t,i?n.setAttributeNS(i,e,t):n.setAttribute(e,t))))}var xr=nM.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED,Sl=Symbol.for("react.element"),Zs=Symbol.for("react.portal"),Js=Symbol.for("react.fragment"),np=Symbol.for("react.strict_mode"),cf=Symbol.for("react.profiler"),Pv=Symbol.for("react.provider"),Lv=Symbol.for("react.context"),ip=Symbol.for("react.forward_ref"),hf=Symbol.for("react.suspense"),ff=Symbol.for("react.suspense_list"),rp=Symbol.for("react.memo"),Cr=Symbol.for("react.lazy"),Nv=Symbol.for("react.offscreen"),zm=Symbol.iterator;function zo(n){return n===null||typeof n!="object"?null:(n=zm&&n[zm]||n["@@iterator"],typeof n=="function"?n:null)}var Yt=Object.assign,Yc;function ua(n){if(Yc===void 0)try{throw Error()}catch(t){var e=t.stack.trim().match(/\n( *(at )?)/);Yc=e&&e[1]||""}return`
`+Yc+n}var qc=!1;function $c(n,e){if(!n||qc)return"";qc=!0;var t=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{if(e)if(e=function(){throw Error()},Object.defineProperty(e.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(e,[])}catch(u){var i=u}Reflect.construct(n,[],e)}else{try{e.call()}catch(u){i=u}n.call(e.prototype)}else{try{throw Error()}catch(u){i=u}n()}}catch(u){if(u&&i&&typeof u.stack=="string"){for(var r=u.stack.split(`
`),s=i.stack.split(`
`),o=r.length-1,a=s.length-1;1<=o&&0<=a&&r[o]!==s[a];)a--;for(;1<=o&&0<=a;o--,a--)if(r[o]!==s[a]){if(o!==1||a!==1)do if(o--,a--,0>a||r[o]!==s[a]){var l=`
`+r[o].replace(" at new "," at ");return n.displayName&&l.includes("<anonymous>")&&(l=l.replace("<anonymous>",n.displayName)),l}while(1<=o&&0<=a);break}}}finally{qc=!1,Error.prepareStackTrace=t}return(n=n?n.displayName||n.name:"")?ua(n):""}function aM(n){switch(n.tag){case 5:return ua(n.type);case 16:return ua("Lazy");case 13:return ua("Suspense");case 19:return ua("SuspenseList");case 0:case 2:case 15:return n=$c(n.type,!1),n;case 11:return n=$c(n.type.render,!1),n;case 1:return n=$c(n.type,!0),n;default:return""}}function df(n){if(n==null)return null;if(typeof n=="function")return n.displayName||n.name||null;if(typeof n=="string")return n;switch(n){case Js:return"Fragment";case Zs:return"Portal";case cf:return"Profiler";case np:return"StrictMode";case hf:return"Suspense";case ff:return"SuspenseList"}if(typeof n=="object")switch(n.$$typeof){case Lv:return(n.displayName||"Context")+".Consumer";case Pv:return(n._context.displayName||"Context")+".Provider";case ip:var e=n.render;return n=n.displayName,n||(n=e.displayName||e.name||"",n=n!==""?"ForwardRef("+n+")":"ForwardRef"),n;case rp:return e=n.displayName||null,e!==null?e:df(n.type)||"Memo";case Cr:e=n._payload,n=n._init;try{return df(n(e))}catch{}}return null}function lM(n){var e=n.type;switch(n.tag){case 24:return"Cache";case 9:return(e.displayName||"Context")+".Consumer";case 10:return(e._context.displayName||"Context")+".Provider";case 18:return"DehydratedFragment";case 11:return n=e.render,n=n.displayName||n.name||"",e.displayName||(n!==""?"ForwardRef("+n+")":"ForwardRef");case 7:return"Fragment";case 5:return e;case 4:return"Portal";case 3:return"Root";case 6:return"Text";case 16:return df(e);case 8:return e===np?"StrictMode":"Mode";case 22:return"Offscreen";case 12:return"Profiler";case 21:return"Scope";case 13:return"Suspense";case 19:return"SuspenseList";case 25:return"TracingMarker";case 1:case 0:case 17:case 2:case 14:case 15:if(typeof e=="function")return e.displayName||e.name||null;if(typeof e=="string")return e}return null}function qr(n){switch(typeof n){case"boolean":case"number":case"string":case"undefined":return n;case"object":return n;default:return""}}function Dv(n){var e=n.type;return(n=n.nodeName)&&n.toLowerCase()==="input"&&(e==="checkbox"||e==="radio")}function uM(n){var e=Dv(n)?"checked":"value",t=Object.getOwnPropertyDescriptor(n.constructor.prototype,e),i=""+n[e];if(!n.hasOwnProperty(e)&&typeof t<"u"&&typeof t.get=="function"&&typeof t.set=="function"){var r=t.get,s=t.set;return Object.defineProperty(n,e,{configurable:!0,get:function(){return r.call(this)},set:function(o){i=""+o,s.call(this,o)}}),Object.defineProperty(n,e,{enumerable:t.enumerable}),{getValue:function(){return i},setValue:function(o){i=""+o},stopTracking:function(){n._valueTracker=null,delete n[e]}}}}function wl(n){n._valueTracker||(n._valueTracker=uM(n))}function Iv(n){if(!n)return!1;var e=n._valueTracker;if(!e)return!0;var t=e.getValue(),i="";return n&&(i=Dv(n)?n.checked?"true":"false":n.value),n=i,n!==t?(e.setValue(n),!0):!1}function Hu(n){if(n=n||(typeof document<"u"?document:void 0),typeof n>"u")return null;try{return n.activeElement||n.body}catch{return n.body}}function pf(n,e){var t=e.checked;return Yt({},e,{defaultChecked:void 0,defaultValue:void 0,value:void 0,checked:t??n._wrapperState.initialChecked})}function Hm(n,e){var t=e.defaultValue==null?"":e.defaultValue,i=e.checked!=null?e.checked:e.defaultChecked;t=qr(e.value!=null?e.value:t),n._wrapperState={initialChecked:i,initialValue:t,controlled:e.type==="checkbox"||e.type==="radio"?e.checked!=null:e.value!=null}}function Uv(n,e){e=e.checked,e!=null&&tp(n,"checked",e,!1)}function mf(n,e){Uv(n,e);var t=qr(e.value),i=e.type;if(t!=null)i==="number"?(t===0&&n.value===""||n.value!=t)&&(n.value=""+t):n.value!==""+t&&(n.value=""+t);else if(i==="submit"||i==="reset"){n.removeAttribute("value");return}e.hasOwnProperty("value")?gf(n,e.type,t):e.hasOwnProperty("defaultValue")&&gf(n,e.type,qr(e.defaultValue)),e.checked==null&&e.defaultChecked!=null&&(n.defaultChecked=!!e.defaultChecked)}function Gm(n,e,t){if(e.hasOwnProperty("value")||e.hasOwnProperty("defaultValue")){var i=e.type;if(!(i!=="submit"&&i!=="reset"||e.value!==void 0&&e.value!==null))return;e=""+n._wrapperState.initialValue,t||e===n.value||(n.value=e),n.defaultValue=e}t=n.name,t!==""&&(n.name=""),n.defaultChecked=!!n._wrapperState.initialChecked,t!==""&&(n.name=t)}function gf(n,e,t){(e!=="number"||Hu(n.ownerDocument)!==n)&&(t==null?n.defaultValue=""+n._wrapperState.initialValue:n.defaultValue!==""+t&&(n.defaultValue=""+t))}var ca=Array.isArray;function lo(n,e,t,i){if(n=n.options,e){e={};for(var r=0;r<t.length;r++)e["$"+t[r]]=!0;for(t=0;t<n.length;t++)r=e.hasOwnProperty("$"+n[t].value),n[t].selected!==r&&(n[t].selected=r),r&&i&&(n[t].defaultSelected=!0)}else{for(t=""+qr(t),e=null,r=0;r<n.length;r++){if(n[r].value===t){n[r].selected=!0,i&&(n[r].defaultSelected=!0);return}e!==null||n[r].disabled||(e=n[r])}e!==null&&(e.selected=!0)}}function vf(n,e){if(e.dangerouslySetInnerHTML!=null)throw Error(ve(91));return Yt({},e,{value:void 0,defaultValue:void 0,children:""+n._wrapperState.initialValue})}function Vm(n,e){var t=e.value;if(t==null){if(t=e.children,e=e.defaultValue,t!=null){if(e!=null)throw Error(ve(92));if(ca(t)){if(1<t.length)throw Error(ve(93));t=t[0]}e=t}e==null&&(e=""),t=e}n._wrapperState={initialValue:qr(t)}}function Fv(n,e){var t=qr(e.value),i=qr(e.defaultValue);t!=null&&(t=""+t,t!==n.value&&(n.value=t),e.defaultValue==null&&n.defaultValue!==t&&(n.defaultValue=t)),i!=null&&(n.defaultValue=""+i)}function Wm(n){var e=n.textContent;e===n._wrapperState.initialValue&&e!==""&&e!==null&&(n.value=e)}function Ov(n){switch(n){case"svg":return"http://www.w3.org/2000/svg";case"math":return"http://www.w3.org/1998/Math/MathML";default:return"http://www.w3.org/1999/xhtml"}}function _f(n,e){return n==null||n==="http://www.w3.org/1999/xhtml"?Ov(e):n==="http://www.w3.org/2000/svg"&&e==="foreignObject"?"http://www.w3.org/1999/xhtml":n}var El,Bv=function(n){return typeof MSApp<"u"&&MSApp.execUnsafeLocalFunction?function(e,t,i,r){MSApp.execUnsafeLocalFunction(function(){return n(e,t,i,r)})}:n}(function(n,e){if(n.namespaceURI!=="http://www.w3.org/2000/svg"||"innerHTML"in n)n.innerHTML=e;else{for(El=El||document.createElement("div"),El.innerHTML="<svg>"+e.valueOf().toString()+"</svg>",e=El.firstChild;n.firstChild;)n.removeChild(n.firstChild);for(;e.firstChild;)n.appendChild(e.firstChild)}});function Ua(n,e){if(e){var t=n.firstChild;if(t&&t===n.lastChild&&t.nodeType===3){t.nodeValue=e;return}}n.textContent=e}var _a={animationIterationCount:!0,aspectRatio:!0,borderImageOutset:!0,borderImageSlice:!0,borderImageWidth:!0,boxFlex:!0,boxFlexGroup:!0,boxOrdinalGroup:!0,columnCount:!0,columns:!0,flex:!0,flexGrow:!0,flexPositive:!0,flexShrink:!0,flexNegative:!0,flexOrder:!0,gridArea:!0,gridRow:!0,gridRowEnd:!0,gridRowSpan:!0,gridRowStart:!0,gridColumn:!0,gridColumnEnd:!0,gridColumnSpan:!0,gridColumnStart:!0,fontWeight:!0,lineClamp:!0,lineHeight:!0,opacity:!0,order:!0,orphans:!0,tabSize:!0,widows:!0,zIndex:!0,zoom:!0,fillOpacity:!0,floodOpacity:!0,stopOpacity:!0,strokeDasharray:!0,strokeDashoffset:!0,strokeMiterlimit:!0,strokeOpacity:!0,strokeWidth:!0},cM=["Webkit","ms","Moz","O"];Object.keys(_a).forEach(function(n){cM.forEach(function(e){e=e+n.charAt(0).toUpperCase()+n.substring(1),_a[e]=_a[n]})});function kv(n,e,t){return e==null||typeof e=="boolean"||e===""?"":t||typeof e!="number"||e===0||_a.hasOwnProperty(n)&&_a[n]?(""+e).trim():e+"px"}function zv(n,e){n=n.style;for(var t in e)if(e.hasOwnProperty(t)){var i=t.indexOf("--")===0,r=kv(t,e[t],i);t==="float"&&(t="cssFloat"),i?n.setProperty(t,r):n[t]=r}}var hM=Yt({menuitem:!0},{area:!0,base:!0,br:!0,col:!0,embed:!0,hr:!0,img:!0,input:!0,keygen:!0,link:!0,meta:!0,param:!0,source:!0,track:!0,wbr:!0});function xf(n,e){if(e){if(hM[n]&&(e.children!=null||e.dangerouslySetInnerHTML!=null))throw Error(ve(137,n));if(e.dangerouslySetInnerHTML!=null){if(e.children!=null)throw Error(ve(60));if(typeof e.dangerouslySetInnerHTML!="object"||!("__html"in e.dangerouslySetInnerHTML))throw Error(ve(61))}if(e.style!=null&&typeof e.style!="object")throw Error(ve(62))}}function yf(n,e){if(n.indexOf("-")===-1)return typeof e.is=="string";switch(n){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var Mf=null;function sp(n){return n=n.target||n.srcElement||window,n.correspondingUseElement&&(n=n.correspondingUseElement),n.nodeType===3?n.parentNode:n}var Sf=null,uo=null,co=null;function Xm(n){if(n=ml(n)){if(typeof Sf!="function")throw Error(ve(280));var e=n.stateNode;e&&(e=bc(e),Sf(n.stateNode,n.type,e))}}function Hv(n){uo?co?co.push(n):co=[n]:uo=n}function Gv(){if(uo){var n=uo,e=co;if(co=uo=null,Xm(n),e)for(n=0;n<e.length;n++)Xm(e[n])}}function Vv(n,e){return n(e)}function Wv(){}var Kc=!1;function Xv(n,e,t){if(Kc)return n(e,t);Kc=!0;try{return Vv(n,e,t)}finally{Kc=!1,(uo!==null||co!==null)&&(Wv(),Gv())}}function Fa(n,e){var t=n.stateNode;if(t===null)return null;var i=bc(t);if(i===null)return null;t=i[e];e:switch(e){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(i=!i.disabled)||(n=n.type,i=!(n==="button"||n==="input"||n==="select"||n==="textarea")),n=!i;break e;default:n=!1}if(n)return null;if(t&&typeof t!="function")throw Error(ve(231,e,typeof t));return t}var wf=!1;if(pr)try{var Ho={};Object.defineProperty(Ho,"passive",{get:function(){wf=!0}}),window.addEventListener("test",Ho,Ho),window.removeEventListener("test",Ho,Ho)}catch{wf=!1}function fM(n,e,t,i,r,s,o,a,l){var u=Array.prototype.slice.call(arguments,3);try{e.apply(t,u)}catch(c){this.onError(c)}}var xa=!1,Gu=null,Vu=!1,Ef=null,dM={onError:function(n){xa=!0,Gu=n}};function pM(n,e,t,i,r,s,o,a,l){xa=!1,Gu=null,fM.apply(dM,arguments)}function mM(n,e,t,i,r,s,o,a,l){if(pM.apply(this,arguments),xa){if(xa){var u=Gu;xa=!1,Gu=null}else throw Error(ve(198));Vu||(Vu=!0,Ef=u)}}function Rs(n){var e=n,t=n;if(n.alternate)for(;e.return;)e=e.return;else{n=e;do e=n,e.flags&4098&&(t=e.return),n=e.return;while(n)}return e.tag===3?t:null}function Yv(n){if(n.tag===13){var e=n.memoizedState;if(e===null&&(n=n.alternate,n!==null&&(e=n.memoizedState)),e!==null)return e.dehydrated}return null}function Ym(n){if(Rs(n)!==n)throw Error(ve(188))}function gM(n){var e=n.alternate;if(!e){if(e=Rs(n),e===null)throw Error(ve(188));return e!==n?null:n}for(var t=n,i=e;;){var r=t.return;if(r===null)break;var s=r.alternate;if(s===null){if(i=r.return,i!==null){t=i;continue}break}if(r.child===s.child){for(s=r.child;s;){if(s===t)return Ym(r),n;if(s===i)return Ym(r),e;s=s.sibling}throw Error(ve(188))}if(t.return!==i.return)t=r,i=s;else{for(var o=!1,a=r.child;a;){if(a===t){o=!0,t=r,i=s;break}if(a===i){o=!0,i=r,t=s;break}a=a.sibling}if(!o){for(a=s.child;a;){if(a===t){o=!0,t=s,i=r;break}if(a===i){o=!0,i=s,t=r;break}a=a.sibling}if(!o)throw Error(ve(189))}}if(t.alternate!==i)throw Error(ve(190))}if(t.tag!==3)throw Error(ve(188));return t.stateNode.current===t?n:e}function qv(n){return n=gM(n),n!==null?$v(n):null}function $v(n){if(n.tag===5||n.tag===6)return n;for(n=n.child;n!==null;){var e=$v(n);if(e!==null)return e;n=n.sibling}return null}var Kv=oi.unstable_scheduleCallback,qm=oi.unstable_cancelCallback,vM=oi.unstable_shouldYield,_M=oi.unstable_requestPaint,Jt=oi.unstable_now,xM=oi.unstable_getCurrentPriorityLevel,op=oi.unstable_ImmediatePriority,Zv=oi.unstable_UserBlockingPriority,Wu=oi.unstable_NormalPriority,yM=oi.unstable_LowPriority,Jv=oi.unstable_IdlePriority,wc=null,qi=null;function MM(n){if(qi&&typeof qi.onCommitFiberRoot=="function")try{qi.onCommitFiberRoot(wc,n,void 0,(n.current.flags&128)===128)}catch{}}var Ui=Math.clz32?Math.clz32:EM,SM=Math.log,wM=Math.LN2;function EM(n){return n>>>=0,n===0?32:31-(SM(n)/wM|0)|0}var Tl=64,Al=4194304;function ha(n){switch(n&-n){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return n&4194240;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return n&130023424;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 1073741824;default:return n}}function Xu(n,e){var t=n.pendingLanes;if(t===0)return 0;var i=0,r=n.suspendedLanes,s=n.pingedLanes,o=t&268435455;if(o!==0){var a=o&~r;a!==0?i=ha(a):(s&=o,s!==0&&(i=ha(s)))}else o=t&~r,o!==0?i=ha(o):s!==0&&(i=ha(s));if(i===0)return 0;if(e!==0&&e!==i&&!(e&r)&&(r=i&-i,s=e&-e,r>=s||r===16&&(s&4194240)!==0))return e;if(i&4&&(i|=t&16),e=n.entangledLanes,e!==0)for(n=n.entanglements,e&=i;0<e;)t=31-Ui(e),r=1<<t,i|=n[t],e&=~r;return i}function TM(n,e){switch(n){case 1:case 2:case 4:return e+250;case 8:case 16:case 32:case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return e+5e3;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return-1;case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function AM(n,e){for(var t=n.suspendedLanes,i=n.pingedLanes,r=n.expirationTimes,s=n.pendingLanes;0<s;){var o=31-Ui(s),a=1<<o,l=r[o];l===-1?(!(a&t)||a&i)&&(r[o]=TM(a,e)):l<=e&&(n.expiredLanes|=a),s&=~a}}function Tf(n){return n=n.pendingLanes&-1073741825,n!==0?n:n&1073741824?1073741824:0}function Qv(){var n=Tl;return Tl<<=1,!(Tl&4194240)&&(Tl=64),n}function Zc(n){for(var e=[],t=0;31>t;t++)e.push(n);return e}function dl(n,e,t){n.pendingLanes|=e,e!==536870912&&(n.suspendedLanes=0,n.pingedLanes=0),n=n.eventTimes,e=31-Ui(e),n[e]=t}function bM(n,e){var t=n.pendingLanes&~e;n.pendingLanes=e,n.suspendedLanes=0,n.pingedLanes=0,n.expiredLanes&=e,n.mutableReadLanes&=e,n.entangledLanes&=e,e=n.entanglements;var i=n.eventTimes;for(n=n.expirationTimes;0<t;){var r=31-Ui(t),s=1<<r;e[r]=0,i[r]=-1,n[r]=-1,t&=~s}}function ap(n,e){var t=n.entangledLanes|=e;for(n=n.entanglements;t;){var i=31-Ui(t),r=1<<i;r&e|n[i]&e&&(n[i]|=e),t&=~r}}var Tt=0;function jv(n){return n&=-n,1<n?4<n?n&268435455?16:536870912:4:1}var e_,lp,t_,n_,i_,Af=!1,bl=[],kr=null,zr=null,Hr=null,Oa=new Map,Ba=new Map,Dr=[],CM="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");function $m(n,e){switch(n){case"focusin":case"focusout":kr=null;break;case"dragenter":case"dragleave":zr=null;break;case"mouseover":case"mouseout":Hr=null;break;case"pointerover":case"pointerout":Oa.delete(e.pointerId);break;case"gotpointercapture":case"lostpointercapture":Ba.delete(e.pointerId)}}function Go(n,e,t,i,r,s){return n===null||n.nativeEvent!==s?(n={blockedOn:e,domEventName:t,eventSystemFlags:i,nativeEvent:s,targetContainers:[r]},e!==null&&(e=ml(e),e!==null&&lp(e)),n):(n.eventSystemFlags|=i,e=n.targetContainers,r!==null&&e.indexOf(r)===-1&&e.push(r),n)}function RM(n,e,t,i,r){switch(e){case"focusin":return kr=Go(kr,n,e,t,i,r),!0;case"dragenter":return zr=Go(zr,n,e,t,i,r),!0;case"mouseover":return Hr=Go(Hr,n,e,t,i,r),!0;case"pointerover":var s=r.pointerId;return Oa.set(s,Go(Oa.get(s)||null,n,e,t,i,r)),!0;case"gotpointercapture":return s=r.pointerId,Ba.set(s,Go(Ba.get(s)||null,n,e,t,i,r)),!0}return!1}function r_(n){var e=fs(n.target);if(e!==null){var t=Rs(e);if(t!==null){if(e=t.tag,e===13){if(e=Yv(t),e!==null){n.blockedOn=e,i_(n.priority,function(){t_(t)});return}}else if(e===3&&t.stateNode.current.memoizedState.isDehydrated){n.blockedOn=t.tag===3?t.stateNode.containerInfo:null;return}}}n.blockedOn=null}function wu(n){if(n.blockedOn!==null)return!1;for(var e=n.targetContainers;0<e.length;){var t=bf(n.domEventName,n.eventSystemFlags,e[0],n.nativeEvent);if(t===null){t=n.nativeEvent;var i=new t.constructor(t.type,t);Mf=i,t.target.dispatchEvent(i),Mf=null}else return e=ml(t),e!==null&&lp(e),n.blockedOn=t,!1;e.shift()}return!0}function Km(n,e,t){wu(n)&&t.delete(e)}function PM(){Af=!1,kr!==null&&wu(kr)&&(kr=null),zr!==null&&wu(zr)&&(zr=null),Hr!==null&&wu(Hr)&&(Hr=null),Oa.forEach(Km),Ba.forEach(Km)}function Vo(n,e){n.blockedOn===e&&(n.blockedOn=null,Af||(Af=!0,oi.unstable_scheduleCallback(oi.unstable_NormalPriority,PM)))}function ka(n){function e(r){return Vo(r,n)}if(0<bl.length){Vo(bl[0],n);for(var t=1;t<bl.length;t++){var i=bl[t];i.blockedOn===n&&(i.blockedOn=null)}}for(kr!==null&&Vo(kr,n),zr!==null&&Vo(zr,n),Hr!==null&&Vo(Hr,n),Oa.forEach(e),Ba.forEach(e),t=0;t<Dr.length;t++)i=Dr[t],i.blockedOn===n&&(i.blockedOn=null);for(;0<Dr.length&&(t=Dr[0],t.blockedOn===null);)r_(t),t.blockedOn===null&&Dr.shift()}var ho=xr.ReactCurrentBatchConfig,Yu=!0;function LM(n,e,t,i){var r=Tt,s=ho.transition;ho.transition=null;try{Tt=1,up(n,e,t,i)}finally{Tt=r,ho.transition=s}}function NM(n,e,t,i){var r=Tt,s=ho.transition;ho.transition=null;try{Tt=4,up(n,e,t,i)}finally{Tt=r,ho.transition=s}}function up(n,e,t,i){if(Yu){var r=bf(n,e,t,i);if(r===null)oh(n,e,i,qu,t),$m(n,i);else if(RM(r,n,e,t,i))i.stopPropagation();else if($m(n,i),e&4&&-1<CM.indexOf(n)){for(;r!==null;){var s=ml(r);if(s!==null&&e_(s),s=bf(n,e,t,i),s===null&&oh(n,e,i,qu,t),s===r)break;r=s}r!==null&&i.stopPropagation()}else oh(n,e,i,null,t)}}var qu=null;function bf(n,e,t,i){if(qu=null,n=sp(i),n=fs(n),n!==null)if(e=Rs(n),e===null)n=null;else if(t=e.tag,t===13){if(n=Yv(e),n!==null)return n;n=null}else if(t===3){if(e.stateNode.current.memoizedState.isDehydrated)return e.tag===3?e.stateNode.containerInfo:null;n=null}else e!==n&&(n=null);return qu=n,null}function s_(n){switch(n){case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 1;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"toggle":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 4;case"message":switch(xM()){case op:return 1;case Zv:return 4;case Wu:case yM:return 16;case Jv:return 536870912;default:return 16}default:return 16}}var Ur=null,cp=null,Eu=null;function o_(){if(Eu)return Eu;var n,e=cp,t=e.length,i,r="value"in Ur?Ur.value:Ur.textContent,s=r.length;for(n=0;n<t&&e[n]===r[n];n++);var o=t-n;for(i=1;i<=o&&e[t-i]===r[s-i];i++);return Eu=r.slice(n,1<i?1-i:void 0)}function Tu(n){var e=n.keyCode;return"charCode"in n?(n=n.charCode,n===0&&e===13&&(n=13)):n=e,n===10&&(n=13),32<=n||n===13?n:0}function Cl(){return!0}function Zm(){return!1}function ui(n){function e(t,i,r,s,o){this._reactName=t,this._targetInst=r,this.type=i,this.nativeEvent=s,this.target=o,this.currentTarget=null;for(var a in n)n.hasOwnProperty(a)&&(t=n[a],this[a]=t?t(s):s[a]);return this.isDefaultPrevented=(s.defaultPrevented!=null?s.defaultPrevented:s.returnValue===!1)?Cl:Zm,this.isPropagationStopped=Zm,this}return Yt(e.prototype,{preventDefault:function(){this.defaultPrevented=!0;var t=this.nativeEvent;t&&(t.preventDefault?t.preventDefault():typeof t.returnValue!="unknown"&&(t.returnValue=!1),this.isDefaultPrevented=Cl)},stopPropagation:function(){var t=this.nativeEvent;t&&(t.stopPropagation?t.stopPropagation():typeof t.cancelBubble!="unknown"&&(t.cancelBubble=!0),this.isPropagationStopped=Cl)},persist:function(){},isPersistent:Cl}),e}var Do={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(n){return n.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},hp=ui(Do),pl=Yt({},Do,{view:0,detail:0}),DM=ui(pl),Jc,Qc,Wo,Ec=Yt({},pl,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:fp,button:0,buttons:0,relatedTarget:function(n){return n.relatedTarget===void 0?n.fromElement===n.srcElement?n.toElement:n.fromElement:n.relatedTarget},movementX:function(n){return"movementX"in n?n.movementX:(n!==Wo&&(Wo&&n.type==="mousemove"?(Jc=n.screenX-Wo.screenX,Qc=n.screenY-Wo.screenY):Qc=Jc=0,Wo=n),Jc)},movementY:function(n){return"movementY"in n?n.movementY:Qc}}),Jm=ui(Ec),IM=Yt({},Ec,{dataTransfer:0}),UM=ui(IM),FM=Yt({},pl,{relatedTarget:0}),jc=ui(FM),OM=Yt({},Do,{animationName:0,elapsedTime:0,pseudoElement:0}),BM=ui(OM),kM=Yt({},Do,{clipboardData:function(n){return"clipboardData"in n?n.clipboardData:window.clipboardData}}),zM=ui(kM),HM=Yt({},Do,{data:0}),Qm=ui(HM),GM={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},VM={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},WM={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function XM(n){var e=this.nativeEvent;return e.getModifierState?e.getModifierState(n):(n=WM[n])?!!e[n]:!1}function fp(){return XM}var YM=Yt({},pl,{key:function(n){if(n.key){var e=GM[n.key]||n.key;if(e!=="Unidentified")return e}return n.type==="keypress"?(n=Tu(n),n===13?"Enter":String.fromCharCode(n)):n.type==="keydown"||n.type==="keyup"?VM[n.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:fp,charCode:function(n){return n.type==="keypress"?Tu(n):0},keyCode:function(n){return n.type==="keydown"||n.type==="keyup"?n.keyCode:0},which:function(n){return n.type==="keypress"?Tu(n):n.type==="keydown"||n.type==="keyup"?n.keyCode:0}}),qM=ui(YM),$M=Yt({},Ec,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),jm=ui($M),KM=Yt({},pl,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:fp}),ZM=ui(KM),JM=Yt({},Do,{propertyName:0,elapsedTime:0,pseudoElement:0}),QM=ui(JM),jM=Yt({},Ec,{deltaX:function(n){return"deltaX"in n?n.deltaX:"wheelDeltaX"in n?-n.wheelDeltaX:0},deltaY:function(n){return"deltaY"in n?n.deltaY:"wheelDeltaY"in n?-n.wheelDeltaY:"wheelDelta"in n?-n.wheelDelta:0},deltaZ:0,deltaMode:0}),eS=ui(jM),tS=[9,13,27,32],dp=pr&&"CompositionEvent"in window,ya=null;pr&&"documentMode"in document&&(ya=document.documentMode);var nS=pr&&"TextEvent"in window&&!ya,a_=pr&&(!dp||ya&&8<ya&&11>=ya),e0=" ",t0=!1;function l_(n,e){switch(n){case"keyup":return tS.indexOf(e.keyCode)!==-1;case"keydown":return e.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function u_(n){return n=n.detail,typeof n=="object"&&"data"in n?n.data:null}var Qs=!1;function iS(n,e){switch(n){case"compositionend":return u_(e);case"keypress":return e.which!==32?null:(t0=!0,e0);case"textInput":return n=e.data,n===e0&&t0?null:n;default:return null}}function rS(n,e){if(Qs)return n==="compositionend"||!dp&&l_(n,e)?(n=o_(),Eu=cp=Ur=null,Qs=!1,n):null;switch(n){case"paste":return null;case"keypress":if(!(e.ctrlKey||e.altKey||e.metaKey)||e.ctrlKey&&e.altKey){if(e.char&&1<e.char.length)return e.char;if(e.which)return String.fromCharCode(e.which)}return null;case"compositionend":return a_&&e.locale!=="ko"?null:e.data;default:return null}}var sS={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function n0(n){var e=n&&n.nodeName&&n.nodeName.toLowerCase();return e==="input"?!!sS[n.type]:e==="textarea"}function c_(n,e,t,i){Hv(i),e=$u(e,"onChange"),0<e.length&&(t=new hp("onChange","change",null,t,i),n.push({event:t,listeners:e}))}var Ma=null,za=null;function oS(n){M_(n,0)}function Tc(n){var e=to(n);if(Iv(e))return n}function aS(n,e){if(n==="change")return e}var h_=!1;if(pr){var eh;if(pr){var th="oninput"in document;if(!th){var i0=document.createElement("div");i0.setAttribute("oninput","return;"),th=typeof i0.oninput=="function"}eh=th}else eh=!1;h_=eh&&(!document.documentMode||9<document.documentMode)}function r0(){Ma&&(Ma.detachEvent("onpropertychange",f_),za=Ma=null)}function f_(n){if(n.propertyName==="value"&&Tc(za)){var e=[];c_(e,za,n,sp(n)),Xv(oS,e)}}function lS(n,e,t){n==="focusin"?(r0(),Ma=e,za=t,Ma.attachEvent("onpropertychange",f_)):n==="focusout"&&r0()}function uS(n){if(n==="selectionchange"||n==="keyup"||n==="keydown")return Tc(za)}function cS(n,e){if(n==="click")return Tc(e)}function hS(n,e){if(n==="input"||n==="change")return Tc(e)}function fS(n,e){return n===e&&(n!==0||1/n===1/e)||n!==n&&e!==e}var Oi=typeof Object.is=="function"?Object.is:fS;function Ha(n,e){if(Oi(n,e))return!0;if(typeof n!="object"||n===null||typeof e!="object"||e===null)return!1;var t=Object.keys(n),i=Object.keys(e);if(t.length!==i.length)return!1;for(i=0;i<t.length;i++){var r=t[i];if(!uf.call(e,r)||!Oi(n[r],e[r]))return!1}return!0}function s0(n){for(;n&&n.firstChild;)n=n.firstChild;return n}function o0(n,e){var t=s0(n);n=0;for(var i;t;){if(t.nodeType===3){if(i=n+t.textContent.length,n<=e&&i>=e)return{node:t,offset:e-n};n=i}e:{for(;t;){if(t.nextSibling){t=t.nextSibling;break e}t=t.parentNode}t=void 0}t=s0(t)}}function d_(n,e){return n&&e?n===e?!0:n&&n.nodeType===3?!1:e&&e.nodeType===3?d_(n,e.parentNode):"contains"in n?n.contains(e):n.compareDocumentPosition?!!(n.compareDocumentPosition(e)&16):!1:!1}function p_(){for(var n=window,e=Hu();e instanceof n.HTMLIFrameElement;){try{var t=typeof e.contentWindow.location.href=="string"}catch{t=!1}if(t)n=e.contentWindow;else break;e=Hu(n.document)}return e}function pp(n){var e=n&&n.nodeName&&n.nodeName.toLowerCase();return e&&(e==="input"&&(n.type==="text"||n.type==="search"||n.type==="tel"||n.type==="url"||n.type==="password")||e==="textarea"||n.contentEditable==="true")}function dS(n){var e=p_(),t=n.focusedElem,i=n.selectionRange;if(e!==t&&t&&t.ownerDocument&&d_(t.ownerDocument.documentElement,t)){if(i!==null&&pp(t)){if(e=i.start,n=i.end,n===void 0&&(n=e),"selectionStart"in t)t.selectionStart=e,t.selectionEnd=Math.min(n,t.value.length);else if(n=(e=t.ownerDocument||document)&&e.defaultView||window,n.getSelection){n=n.getSelection();var r=t.textContent.length,s=Math.min(i.start,r);i=i.end===void 0?s:Math.min(i.end,r),!n.extend&&s>i&&(r=i,i=s,s=r),r=o0(t,s);var o=o0(t,i);r&&o&&(n.rangeCount!==1||n.anchorNode!==r.node||n.anchorOffset!==r.offset||n.focusNode!==o.node||n.focusOffset!==o.offset)&&(e=e.createRange(),e.setStart(r.node,r.offset),n.removeAllRanges(),s>i?(n.addRange(e),n.extend(o.node,o.offset)):(e.setEnd(o.node,o.offset),n.addRange(e)))}}for(e=[],n=t;n=n.parentNode;)n.nodeType===1&&e.push({element:n,left:n.scrollLeft,top:n.scrollTop});for(typeof t.focus=="function"&&t.focus(),t=0;t<e.length;t++)n=e[t],n.element.scrollLeft=n.left,n.element.scrollTop=n.top}}var pS=pr&&"documentMode"in document&&11>=document.documentMode,js=null,Cf=null,Sa=null,Rf=!1;function a0(n,e,t){var i=t.window===t?t.document:t.nodeType===9?t:t.ownerDocument;Rf||js==null||js!==Hu(i)||(i=js,"selectionStart"in i&&pp(i)?i={start:i.selectionStart,end:i.selectionEnd}:(i=(i.ownerDocument&&i.ownerDocument.defaultView||window).getSelection(),i={anchorNode:i.anchorNode,anchorOffset:i.anchorOffset,focusNode:i.focusNode,focusOffset:i.focusOffset}),Sa&&Ha(Sa,i)||(Sa=i,i=$u(Cf,"onSelect"),0<i.length&&(e=new hp("onSelect","select",null,e,t),n.push({event:e,listeners:i}),e.target=js)))}function Rl(n,e){var t={};return t[n.toLowerCase()]=e.toLowerCase(),t["Webkit"+n]="webkit"+e,t["Moz"+n]="moz"+e,t}var eo={animationend:Rl("Animation","AnimationEnd"),animationiteration:Rl("Animation","AnimationIteration"),animationstart:Rl("Animation","AnimationStart"),transitionend:Rl("Transition","TransitionEnd")},nh={},m_={};pr&&(m_=document.createElement("div").style,"AnimationEvent"in window||(delete eo.animationend.animation,delete eo.animationiteration.animation,delete eo.animationstart.animation),"TransitionEvent"in window||delete eo.transitionend.transition);function Ac(n){if(nh[n])return nh[n];if(!eo[n])return n;var e=eo[n],t;for(t in e)if(e.hasOwnProperty(t)&&t in m_)return nh[n]=e[t];return n}var g_=Ac("animationend"),v_=Ac("animationiteration"),__=Ac("animationstart"),x_=Ac("transitionend"),y_=new Map,l0="abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");function Zr(n,e){y_.set(n,e),Cs(e,[n])}for(var ih=0;ih<l0.length;ih++){var rh=l0[ih],mS=rh.toLowerCase(),gS=rh[0].toUpperCase()+rh.slice(1);Zr(mS,"on"+gS)}Zr(g_,"onAnimationEnd");Zr(v_,"onAnimationIteration");Zr(__,"onAnimationStart");Zr("dblclick","onDoubleClick");Zr("focusin","onFocus");Zr("focusout","onBlur");Zr(x_,"onTransitionEnd");go("onMouseEnter",["mouseout","mouseover"]);go("onMouseLeave",["mouseout","mouseover"]);go("onPointerEnter",["pointerout","pointerover"]);go("onPointerLeave",["pointerout","pointerover"]);Cs("onChange","change click focusin focusout input keydown keyup selectionchange".split(" "));Cs("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" "));Cs("onBeforeInput",["compositionend","keypress","textInput","paste"]);Cs("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" "));Cs("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" "));Cs("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var fa="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),vS=new Set("cancel close invalid load scroll toggle".split(" ").concat(fa));function u0(n,e,t){var i=n.type||"unknown-event";n.currentTarget=t,mM(i,e,void 0,n),n.currentTarget=null}function M_(n,e){e=(e&4)!==0;for(var t=0;t<n.length;t++){var i=n[t],r=i.event;i=i.listeners;e:{var s=void 0;if(e)for(var o=i.length-1;0<=o;o--){var a=i[o],l=a.instance,u=a.currentTarget;if(a=a.listener,l!==s&&r.isPropagationStopped())break e;u0(r,a,u),s=l}else for(o=0;o<i.length;o++){if(a=i[o],l=a.instance,u=a.currentTarget,a=a.listener,l!==s&&r.isPropagationStopped())break e;u0(r,a,u),s=l}}}if(Vu)throw n=Ef,Vu=!1,Ef=null,n}function It(n,e){var t=e[If];t===void 0&&(t=e[If]=new Set);var i=n+"__bubble";t.has(i)||(S_(e,n,2,!1),t.add(i))}function sh(n,e,t){var i=0;e&&(i|=4),S_(t,n,i,e)}var Pl="_reactListening"+Math.random().toString(36).slice(2);function Ga(n){if(!n[Pl]){n[Pl]=!0,Rv.forEach(function(t){t!=="selectionchange"&&(vS.has(t)||sh(t,!1,n),sh(t,!0,n))});var e=n.nodeType===9?n:n.ownerDocument;e===null||e[Pl]||(e[Pl]=!0,sh("selectionchange",!1,e))}}function S_(n,e,t,i){switch(s_(e)){case 1:var r=LM;break;case 4:r=NM;break;default:r=up}t=r.bind(null,e,t,n),r=void 0,!wf||e!=="touchstart"&&e!=="touchmove"&&e!=="wheel"||(r=!0),i?r!==void 0?n.addEventListener(e,t,{capture:!0,passive:r}):n.addEventListener(e,t,!0):r!==void 0?n.addEventListener(e,t,{passive:r}):n.addEventListener(e,t,!1)}function oh(n,e,t,i,r){var s=i;if(!(e&1)&&!(e&2)&&i!==null)e:for(;;){if(i===null)return;var o=i.tag;if(o===3||o===4){var a=i.stateNode.containerInfo;if(a===r||a.nodeType===8&&a.parentNode===r)break;if(o===4)for(o=i.return;o!==null;){var l=o.tag;if((l===3||l===4)&&(l=o.stateNode.containerInfo,l===r||l.nodeType===8&&l.parentNode===r))return;o=o.return}for(;a!==null;){if(o=fs(a),o===null)return;if(l=o.tag,l===5||l===6){i=s=o;continue e}a=a.parentNode}}i=i.return}Xv(function(){var u=s,c=sp(t),h=[];e:{var f=y_.get(n);if(f!==void 0){var d=hp,m=n;switch(n){case"keypress":if(Tu(t)===0)break e;case"keydown":case"keyup":d=qM;break;case"focusin":m="focus",d=jc;break;case"focusout":m="blur",d=jc;break;case"beforeblur":case"afterblur":d=jc;break;case"click":if(t.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":d=Jm;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":d=UM;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":d=ZM;break;case g_:case v_:case __:d=BM;break;case x_:d=QM;break;case"scroll":d=DM;break;case"wheel":d=eS;break;case"copy":case"cut":case"paste":d=zM;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":d=jm}var M=(e&4)!==0,v=!M&&n==="scroll",p=M?f!==null?f+"Capture":null:f;M=[];for(var g=u,_;g!==null;){_=g;var y=_.stateNode;if(_.tag===5&&y!==null&&(_=y,p!==null&&(y=Fa(g,p),y!=null&&M.push(Va(g,y,_)))),v)break;g=g.return}0<M.length&&(f=new d(f,m,null,t,c),h.push({event:f,listeners:M}))}}if(!(e&7)){e:{if(f=n==="mouseover"||n==="pointerover",d=n==="mouseout"||n==="pointerout",f&&t!==Mf&&(m=t.relatedTarget||t.fromElement)&&(fs(m)||m[mr]))break e;if((d||f)&&(f=c.window===c?c:(f=c.ownerDocument)?f.defaultView||f.parentWindow:window,d?(m=t.relatedTarget||t.toElement,d=u,m=m?fs(m):null,m!==null&&(v=Rs(m),m!==v||m.tag!==5&&m.tag!==6)&&(m=null)):(d=null,m=u),d!==m)){if(M=Jm,y="onMouseLeave",p="onMouseEnter",g="mouse",(n==="pointerout"||n==="pointerover")&&(M=jm,y="onPointerLeave",p="onPointerEnter",g="pointer"),v=d==null?f:to(d),_=m==null?f:to(m),f=new M(y,g+"leave",d,t,c),f.target=v,f.relatedTarget=_,y=null,fs(c)===u&&(M=new M(p,g+"enter",m,t,c),M.target=_,M.relatedTarget=v,y=M),v=y,d&&m)t:{for(M=d,p=m,g=0,_=M;_;_=Ds(_))g++;for(_=0,y=p;y;y=Ds(y))_++;for(;0<g-_;)M=Ds(M),g--;for(;0<_-g;)p=Ds(p),_--;for(;g--;){if(M===p||p!==null&&M===p.alternate)break t;M=Ds(M),p=Ds(p)}M=null}else M=null;d!==null&&c0(h,f,d,M,!1),m!==null&&v!==null&&c0(h,v,m,M,!0)}}e:{if(f=u?to(u):window,d=f.nodeName&&f.nodeName.toLowerCase(),d==="select"||d==="input"&&f.type==="file")var E=aS;else if(n0(f))if(h_)E=hS;else{E=uS;var w=lS}else(d=f.nodeName)&&d.toLowerCase()==="input"&&(f.type==="checkbox"||f.type==="radio")&&(E=cS);if(E&&(E=E(n,u))){c_(h,E,t,c);break e}w&&w(n,f,u),n==="focusout"&&(w=f._wrapperState)&&w.controlled&&f.type==="number"&&gf(f,"number",f.value)}switch(w=u?to(u):window,n){case"focusin":(n0(w)||w.contentEditable==="true")&&(js=w,Cf=u,Sa=null);break;case"focusout":Sa=Cf=js=null;break;case"mousedown":Rf=!0;break;case"contextmenu":case"mouseup":case"dragend":Rf=!1,a0(h,t,c);break;case"selectionchange":if(pS)break;case"keydown":case"keyup":a0(h,t,c)}var x;if(dp)e:{switch(n){case"compositionstart":var S="onCompositionStart";break e;case"compositionend":S="onCompositionEnd";break e;case"compositionupdate":S="onCompositionUpdate";break e}S=void 0}else Qs?l_(n,t)&&(S="onCompositionEnd"):n==="keydown"&&t.keyCode===229&&(S="onCompositionStart");S&&(a_&&t.locale!=="ko"&&(Qs||S!=="onCompositionStart"?S==="onCompositionEnd"&&Qs&&(x=o_()):(Ur=c,cp="value"in Ur?Ur.value:Ur.textContent,Qs=!0)),w=$u(u,S),0<w.length&&(S=new Qm(S,n,null,t,c),h.push({event:S,listeners:w}),x?S.data=x:(x=u_(t),x!==null&&(S.data=x)))),(x=nS?iS(n,t):rS(n,t))&&(u=$u(u,"onBeforeInput"),0<u.length&&(c=new Qm("onBeforeInput","beforeinput",null,t,c),h.push({event:c,listeners:u}),c.data=x))}M_(h,e)})}function Va(n,e,t){return{instance:n,listener:e,currentTarget:t}}function $u(n,e){for(var t=e+"Capture",i=[];n!==null;){var r=n,s=r.stateNode;r.tag===5&&s!==null&&(r=s,s=Fa(n,t),s!=null&&i.unshift(Va(n,s,r)),s=Fa(n,e),s!=null&&i.push(Va(n,s,r))),n=n.return}return i}function Ds(n){if(n===null)return null;do n=n.return;while(n&&n.tag!==5);return n||null}function c0(n,e,t,i,r){for(var s=e._reactName,o=[];t!==null&&t!==i;){var a=t,l=a.alternate,u=a.stateNode;if(l!==null&&l===i)break;a.tag===5&&u!==null&&(a=u,r?(l=Fa(t,s),l!=null&&o.unshift(Va(t,l,a))):r||(l=Fa(t,s),l!=null&&o.push(Va(t,l,a)))),t=t.return}o.length!==0&&n.push({event:e,listeners:o})}var _S=/\r\n?/g,xS=/\u0000|\uFFFD/g;function h0(n){return(typeof n=="string"?n:""+n).replace(_S,`
`).replace(xS,"")}function Ll(n,e,t){if(e=h0(e),h0(n)!==e&&t)throw Error(ve(425))}function Ku(){}var Pf=null,Lf=null;function Nf(n,e){return n==="textarea"||n==="noscript"||typeof e.children=="string"||typeof e.children=="number"||typeof e.dangerouslySetInnerHTML=="object"&&e.dangerouslySetInnerHTML!==null&&e.dangerouslySetInnerHTML.__html!=null}var Df=typeof setTimeout=="function"?setTimeout:void 0,yS=typeof clearTimeout=="function"?clearTimeout:void 0,f0=typeof Promise=="function"?Promise:void 0,MS=typeof queueMicrotask=="function"?queueMicrotask:typeof f0<"u"?function(n){return f0.resolve(null).then(n).catch(SS)}:Df;function SS(n){setTimeout(function(){throw n})}function ah(n,e){var t=e,i=0;do{var r=t.nextSibling;if(n.removeChild(t),r&&r.nodeType===8)if(t=r.data,t==="/$"){if(i===0){n.removeChild(r),ka(e);return}i--}else t!=="$"&&t!=="$?"&&t!=="$!"||i++;t=r}while(t);ka(e)}function Gr(n){for(;n!=null;n=n.nextSibling){var e=n.nodeType;if(e===1||e===3)break;if(e===8){if(e=n.data,e==="$"||e==="$!"||e==="$?")break;if(e==="/$")return null}}return n}function d0(n){n=n.previousSibling;for(var e=0;n;){if(n.nodeType===8){var t=n.data;if(t==="$"||t==="$!"||t==="$?"){if(e===0)return n;e--}else t==="/$"&&e++}n=n.previousSibling}return null}var Io=Math.random().toString(36).slice(2),Wi="__reactFiber$"+Io,Wa="__reactProps$"+Io,mr="__reactContainer$"+Io,If="__reactEvents$"+Io,wS="__reactListeners$"+Io,ES="__reactHandles$"+Io;function fs(n){var e=n[Wi];if(e)return e;for(var t=n.parentNode;t;){if(e=t[mr]||t[Wi]){if(t=e.alternate,e.child!==null||t!==null&&t.child!==null)for(n=d0(n);n!==null;){if(t=n[Wi])return t;n=d0(n)}return e}n=t,t=n.parentNode}return null}function ml(n){return n=n[Wi]||n[mr],!n||n.tag!==5&&n.tag!==6&&n.tag!==13&&n.tag!==3?null:n}function to(n){if(n.tag===5||n.tag===6)return n.stateNode;throw Error(ve(33))}function bc(n){return n[Wa]||null}var Uf=[],no=-1;function Jr(n){return{current:n}}function Ut(n){0>no||(n.current=Uf[no],Uf[no]=null,no--)}function Nt(n,e){no++,Uf[no]=n.current,n.current=e}var $r={},Ln=Jr($r),$n=Jr(!1),ys=$r;function vo(n,e){var t=n.type.contextTypes;if(!t)return $r;var i=n.stateNode;if(i&&i.__reactInternalMemoizedUnmaskedChildContext===e)return i.__reactInternalMemoizedMaskedChildContext;var r={},s;for(s in t)r[s]=e[s];return i&&(n=n.stateNode,n.__reactInternalMemoizedUnmaskedChildContext=e,n.__reactInternalMemoizedMaskedChildContext=r),r}function Kn(n){return n=n.childContextTypes,n!=null}function Zu(){Ut($n),Ut(Ln)}function p0(n,e,t){if(Ln.current!==$r)throw Error(ve(168));Nt(Ln,e),Nt($n,t)}function w_(n,e,t){var i=n.stateNode;if(e=e.childContextTypes,typeof i.getChildContext!="function")return t;i=i.getChildContext();for(var r in i)if(!(r in e))throw Error(ve(108,lM(n)||"Unknown",r));return Yt({},t,i)}function Ju(n){return n=(n=n.stateNode)&&n.__reactInternalMemoizedMergedChildContext||$r,ys=Ln.current,Nt(Ln,n),Nt($n,$n.current),!0}function m0(n,e,t){var i=n.stateNode;if(!i)throw Error(ve(169));t?(n=w_(n,e,ys),i.__reactInternalMemoizedMergedChildContext=n,Ut($n),Ut(Ln),Nt(Ln,n)):Ut($n),Nt($n,t)}var or=null,Cc=!1,lh=!1;function E_(n){or===null?or=[n]:or.push(n)}function TS(n){Cc=!0,E_(n)}function Qr(){if(!lh&&or!==null){lh=!0;var n=0,e=Tt;try{var t=or;for(Tt=1;n<t.length;n++){var i=t[n];do i=i(!0);while(i!==null)}or=null,Cc=!1}catch(r){throw or!==null&&(or=or.slice(n+1)),Kv(op,Qr),r}finally{Tt=e,lh=!1}}return null}var io=[],ro=0,Qu=null,ju=0,fi=[],di=0,Ms=null,lr=1,ur="";function us(n,e){io[ro++]=ju,io[ro++]=Qu,Qu=n,ju=e}function T_(n,e,t){fi[di++]=lr,fi[di++]=ur,fi[di++]=Ms,Ms=n;var i=lr;n=ur;var r=32-Ui(i)-1;i&=~(1<<r),t+=1;var s=32-Ui(e)+r;if(30<s){var o=r-r%5;s=(i&(1<<o)-1).toString(32),i>>=o,r-=o,lr=1<<32-Ui(e)+r|t<<r|i,ur=s+n}else lr=1<<s|t<<r|i,ur=n}function mp(n){n.return!==null&&(us(n,1),T_(n,1,0))}function gp(n){for(;n===Qu;)Qu=io[--ro],io[ro]=null,ju=io[--ro],io[ro]=null;for(;n===Ms;)Ms=fi[--di],fi[di]=null,ur=fi[--di],fi[di]=null,lr=fi[--di],fi[di]=null}var ri=null,ii=null,Bt=!1,Ri=null;function A_(n,e){var t=pi(5,null,null,0);t.elementType="DELETED",t.stateNode=e,t.return=n,e=n.deletions,e===null?(n.deletions=[t],n.flags|=16):e.push(t)}function g0(n,e){switch(n.tag){case 5:var t=n.type;return e=e.nodeType!==1||t.toLowerCase()!==e.nodeName.toLowerCase()?null:e,e!==null?(n.stateNode=e,ri=n,ii=Gr(e.firstChild),!0):!1;case 6:return e=n.pendingProps===""||e.nodeType!==3?null:e,e!==null?(n.stateNode=e,ri=n,ii=null,!0):!1;case 13:return e=e.nodeType!==8?null:e,e!==null?(t=Ms!==null?{id:lr,overflow:ur}:null,n.memoizedState={dehydrated:e,treeContext:t,retryLane:1073741824},t=pi(18,null,null,0),t.stateNode=e,t.return=n,n.child=t,ri=n,ii=null,!0):!1;default:return!1}}function Ff(n){return(n.mode&1)!==0&&(n.flags&128)===0}function Of(n){if(Bt){var e=ii;if(e){var t=e;if(!g0(n,e)){if(Ff(n))throw Error(ve(418));e=Gr(t.nextSibling);var i=ri;e&&g0(n,e)?A_(i,t):(n.flags=n.flags&-4097|2,Bt=!1,ri=n)}}else{if(Ff(n))throw Error(ve(418));n.flags=n.flags&-4097|2,Bt=!1,ri=n}}}function v0(n){for(n=n.return;n!==null&&n.tag!==5&&n.tag!==3&&n.tag!==13;)n=n.return;ri=n}function Nl(n){if(n!==ri)return!1;if(!Bt)return v0(n),Bt=!0,!1;var e;if((e=n.tag!==3)&&!(e=n.tag!==5)&&(e=n.type,e=e!=="head"&&e!=="body"&&!Nf(n.type,n.memoizedProps)),e&&(e=ii)){if(Ff(n))throw b_(),Error(ve(418));for(;e;)A_(n,e),e=Gr(e.nextSibling)}if(v0(n),n.tag===13){if(n=n.memoizedState,n=n!==null?n.dehydrated:null,!n)throw Error(ve(317));e:{for(n=n.nextSibling,e=0;n;){if(n.nodeType===8){var t=n.data;if(t==="/$"){if(e===0){ii=Gr(n.nextSibling);break e}e--}else t!=="$"&&t!=="$!"&&t!=="$?"||e++}n=n.nextSibling}ii=null}}else ii=ri?Gr(n.stateNode.nextSibling):null;return!0}function b_(){for(var n=ii;n;)n=Gr(n.nextSibling)}function _o(){ii=ri=null,Bt=!1}function vp(n){Ri===null?Ri=[n]:Ri.push(n)}var AS=xr.ReactCurrentBatchConfig;function Xo(n,e,t){if(n=t.ref,n!==null&&typeof n!="function"&&typeof n!="object"){if(t._owner){if(t=t._owner,t){if(t.tag!==1)throw Error(ve(309));var i=t.stateNode}if(!i)throw Error(ve(147,n));var r=i,s=""+n;return e!==null&&e.ref!==null&&typeof e.ref=="function"&&e.ref._stringRef===s?e.ref:(e=function(o){var a=r.refs;o===null?delete a[s]:a[s]=o},e._stringRef=s,e)}if(typeof n!="string")throw Error(ve(284));if(!t._owner)throw Error(ve(290,n))}return n}function Dl(n,e){throw n=Object.prototype.toString.call(e),Error(ve(31,n==="[object Object]"?"object with keys {"+Object.keys(e).join(", ")+"}":n))}function _0(n){var e=n._init;return e(n._payload)}function C_(n){function e(p,g){if(n){var _=p.deletions;_===null?(p.deletions=[g],p.flags|=16):_.push(g)}}function t(p,g){if(!n)return null;for(;g!==null;)e(p,g),g=g.sibling;return null}function i(p,g){for(p=new Map;g!==null;)g.key!==null?p.set(g.key,g):p.set(g.index,g),g=g.sibling;return p}function r(p,g){return p=Yr(p,g),p.index=0,p.sibling=null,p}function s(p,g,_){return p.index=_,n?(_=p.alternate,_!==null?(_=_.index,_<g?(p.flags|=2,g):_):(p.flags|=2,g)):(p.flags|=1048576,g)}function o(p){return n&&p.alternate===null&&(p.flags|=2),p}function a(p,g,_,y){return g===null||g.tag!==6?(g=mh(_,p.mode,y),g.return=p,g):(g=r(g,_),g.return=p,g)}function l(p,g,_,y){var E=_.type;return E===Js?c(p,g,_.props.children,y,_.key):g!==null&&(g.elementType===E||typeof E=="object"&&E!==null&&E.$$typeof===Cr&&_0(E)===g.type)?(y=r(g,_.props),y.ref=Xo(p,g,_),y.return=p,y):(y=Nu(_.type,_.key,_.props,null,p.mode,y),y.ref=Xo(p,g,_),y.return=p,y)}function u(p,g,_,y){return g===null||g.tag!==4||g.stateNode.containerInfo!==_.containerInfo||g.stateNode.implementation!==_.implementation?(g=gh(_,p.mode,y),g.return=p,g):(g=r(g,_.children||[]),g.return=p,g)}function c(p,g,_,y,E){return g===null||g.tag!==7?(g=gs(_,p.mode,y,E),g.return=p,g):(g=r(g,_),g.return=p,g)}function h(p,g,_){if(typeof g=="string"&&g!==""||typeof g=="number")return g=mh(""+g,p.mode,_),g.return=p,g;if(typeof g=="object"&&g!==null){switch(g.$$typeof){case Sl:return _=Nu(g.type,g.key,g.props,null,p.mode,_),_.ref=Xo(p,null,g),_.return=p,_;case Zs:return g=gh(g,p.mode,_),g.return=p,g;case Cr:var y=g._init;return h(p,y(g._payload),_)}if(ca(g)||zo(g))return g=gs(g,p.mode,_,null),g.return=p,g;Dl(p,g)}return null}function f(p,g,_,y){var E=g!==null?g.key:null;if(typeof _=="string"&&_!==""||typeof _=="number")return E!==null?null:a(p,g,""+_,y);if(typeof _=="object"&&_!==null){switch(_.$$typeof){case Sl:return _.key===E?l(p,g,_,y):null;case Zs:return _.key===E?u(p,g,_,y):null;case Cr:return E=_._init,f(p,g,E(_._payload),y)}if(ca(_)||zo(_))return E!==null?null:c(p,g,_,y,null);Dl(p,_)}return null}function d(p,g,_,y,E){if(typeof y=="string"&&y!==""||typeof y=="number")return p=p.get(_)||null,a(g,p,""+y,E);if(typeof y=="object"&&y!==null){switch(y.$$typeof){case Sl:return p=p.get(y.key===null?_:y.key)||null,l(g,p,y,E);case Zs:return p=p.get(y.key===null?_:y.key)||null,u(g,p,y,E);case Cr:var w=y._init;return d(p,g,_,w(y._payload),E)}if(ca(y)||zo(y))return p=p.get(_)||null,c(g,p,y,E,null);Dl(g,y)}return null}function m(p,g,_,y){for(var E=null,w=null,x=g,S=g=0,R=null;x!==null&&S<_.length;S++){x.index>S?(R=x,x=null):R=x.sibling;var b=f(p,x,_[S],y);if(b===null){x===null&&(x=R);break}n&&x&&b.alternate===null&&e(p,x),g=s(b,g,S),w===null?E=b:w.sibling=b,w=b,x=R}if(S===_.length)return t(p,x),Bt&&us(p,S),E;if(x===null){for(;S<_.length;S++)x=h(p,_[S],y),x!==null&&(g=s(x,g,S),w===null?E=x:w.sibling=x,w=x);return Bt&&us(p,S),E}for(x=i(p,x);S<_.length;S++)R=d(x,p,S,_[S],y),R!==null&&(n&&R.alternate!==null&&x.delete(R.key===null?S:R.key),g=s(R,g,S),w===null?E=R:w.sibling=R,w=R);return n&&x.forEach(function(D){return e(p,D)}),Bt&&us(p,S),E}function M(p,g,_,y){var E=zo(_);if(typeof E!="function")throw Error(ve(150));if(_=E.call(_),_==null)throw Error(ve(151));for(var w=E=null,x=g,S=g=0,R=null,b=_.next();x!==null&&!b.done;S++,b=_.next()){x.index>S?(R=x,x=null):R=x.sibling;var D=f(p,x,b.value,y);if(D===null){x===null&&(x=R);break}n&&x&&D.alternate===null&&e(p,x),g=s(D,g,S),w===null?E=D:w.sibling=D,w=D,x=R}if(b.done)return t(p,x),Bt&&us(p,S),E;if(x===null){for(;!b.done;S++,b=_.next())b=h(p,b.value,y),b!==null&&(g=s(b,g,S),w===null?E=b:w.sibling=b,w=b);return Bt&&us(p,S),E}for(x=i(p,x);!b.done;S++,b=_.next())b=d(x,p,S,b.value,y),b!==null&&(n&&b.alternate!==null&&x.delete(b.key===null?S:b.key),g=s(b,g,S),w===null?E=b:w.sibling=b,w=b);return n&&x.forEach(function(H){return e(p,H)}),Bt&&us(p,S),E}function v(p,g,_,y){if(typeof _=="object"&&_!==null&&_.type===Js&&_.key===null&&(_=_.props.children),typeof _=="object"&&_!==null){switch(_.$$typeof){case Sl:e:{for(var E=_.key,w=g;w!==null;){if(w.key===E){if(E=_.type,E===Js){if(w.tag===7){t(p,w.sibling),g=r(w,_.props.children),g.return=p,p=g;break e}}else if(w.elementType===E||typeof E=="object"&&E!==null&&E.$$typeof===Cr&&_0(E)===w.type){t(p,w.sibling),g=r(w,_.props),g.ref=Xo(p,w,_),g.return=p,p=g;break e}t(p,w);break}else e(p,w);w=w.sibling}_.type===Js?(g=gs(_.props.children,p.mode,y,_.key),g.return=p,p=g):(y=Nu(_.type,_.key,_.props,null,p.mode,y),y.ref=Xo(p,g,_),y.return=p,p=y)}return o(p);case Zs:e:{for(w=_.key;g!==null;){if(g.key===w)if(g.tag===4&&g.stateNode.containerInfo===_.containerInfo&&g.stateNode.implementation===_.implementation){t(p,g.sibling),g=r(g,_.children||[]),g.return=p,p=g;break e}else{t(p,g);break}else e(p,g);g=g.sibling}g=gh(_,p.mode,y),g.return=p,p=g}return o(p);case Cr:return w=_._init,v(p,g,w(_._payload),y)}if(ca(_))return m(p,g,_,y);if(zo(_))return M(p,g,_,y);Dl(p,_)}return typeof _=="string"&&_!==""||typeof _=="number"?(_=""+_,g!==null&&g.tag===6?(t(p,g.sibling),g=r(g,_),g.return=p,p=g):(t(p,g),g=mh(_,p.mode,y),g.return=p,p=g),o(p)):t(p,g)}return v}var xo=C_(!0),R_=C_(!1),ec=Jr(null),tc=null,so=null,_p=null;function xp(){_p=so=tc=null}function yp(n){var e=ec.current;Ut(ec),n._currentValue=e}function Bf(n,e,t){for(;n!==null;){var i=n.alternate;if((n.childLanes&e)!==e?(n.childLanes|=e,i!==null&&(i.childLanes|=e)):i!==null&&(i.childLanes&e)!==e&&(i.childLanes|=e),n===t)break;n=n.return}}function fo(n,e){tc=n,_p=so=null,n=n.dependencies,n!==null&&n.firstContext!==null&&(n.lanes&e&&(qn=!0),n.firstContext=null)}function vi(n){var e=n._currentValue;if(_p!==n)if(n={context:n,memoizedValue:e,next:null},so===null){if(tc===null)throw Error(ve(308));so=n,tc.dependencies={lanes:0,firstContext:n}}else so=so.next=n;return e}var ds=null;function Mp(n){ds===null?ds=[n]:ds.push(n)}function P_(n,e,t,i){var r=e.interleaved;return r===null?(t.next=t,Mp(e)):(t.next=r.next,r.next=t),e.interleaved=t,gr(n,i)}function gr(n,e){n.lanes|=e;var t=n.alternate;for(t!==null&&(t.lanes|=e),t=n,n=n.return;n!==null;)n.childLanes|=e,t=n.alternate,t!==null&&(t.childLanes|=e),t=n,n=n.return;return t.tag===3?t.stateNode:null}var Rr=!1;function Sp(n){n.updateQueue={baseState:n.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,interleaved:null,lanes:0},effects:null}}function L_(n,e){n=n.updateQueue,e.updateQueue===n&&(e.updateQueue={baseState:n.baseState,firstBaseUpdate:n.firstBaseUpdate,lastBaseUpdate:n.lastBaseUpdate,shared:n.shared,effects:n.effects})}function cr(n,e){return{eventTime:n,lane:e,tag:0,payload:null,callback:null,next:null}}function Vr(n,e,t){var i=n.updateQueue;if(i===null)return null;if(i=i.shared,xt&2){var r=i.pending;return r===null?e.next=e:(e.next=r.next,r.next=e),i.pending=e,gr(n,t)}return r=i.interleaved,r===null?(e.next=e,Mp(i)):(e.next=r.next,r.next=e),i.interleaved=e,gr(n,t)}function Au(n,e,t){if(e=e.updateQueue,e!==null&&(e=e.shared,(t&4194240)!==0)){var i=e.lanes;i&=n.pendingLanes,t|=i,e.lanes=t,ap(n,t)}}function x0(n,e){var t=n.updateQueue,i=n.alternate;if(i!==null&&(i=i.updateQueue,t===i)){var r=null,s=null;if(t=t.firstBaseUpdate,t!==null){do{var o={eventTime:t.eventTime,lane:t.lane,tag:t.tag,payload:t.payload,callback:t.callback,next:null};s===null?r=s=o:s=s.next=o,t=t.next}while(t!==null);s===null?r=s=e:s=s.next=e}else r=s=e;t={baseState:i.baseState,firstBaseUpdate:r,lastBaseUpdate:s,shared:i.shared,effects:i.effects},n.updateQueue=t;return}n=t.lastBaseUpdate,n===null?t.firstBaseUpdate=e:n.next=e,t.lastBaseUpdate=e}function nc(n,e,t,i){var r=n.updateQueue;Rr=!1;var s=r.firstBaseUpdate,o=r.lastBaseUpdate,a=r.shared.pending;if(a!==null){r.shared.pending=null;var l=a,u=l.next;l.next=null,o===null?s=u:o.next=u,o=l;var c=n.alternate;c!==null&&(c=c.updateQueue,a=c.lastBaseUpdate,a!==o&&(a===null?c.firstBaseUpdate=u:a.next=u,c.lastBaseUpdate=l))}if(s!==null){var h=r.baseState;o=0,c=u=l=null,a=s;do{var f=a.lane,d=a.eventTime;if((i&f)===f){c!==null&&(c=c.next={eventTime:d,lane:0,tag:a.tag,payload:a.payload,callback:a.callback,next:null});e:{var m=n,M=a;switch(f=e,d=t,M.tag){case 1:if(m=M.payload,typeof m=="function"){h=m.call(d,h,f);break e}h=m;break e;case 3:m.flags=m.flags&-65537|128;case 0:if(m=M.payload,f=typeof m=="function"?m.call(d,h,f):m,f==null)break e;h=Yt({},h,f);break e;case 2:Rr=!0}}a.callback!==null&&a.lane!==0&&(n.flags|=64,f=r.effects,f===null?r.effects=[a]:f.push(a))}else d={eventTime:d,lane:f,tag:a.tag,payload:a.payload,callback:a.callback,next:null},c===null?(u=c=d,l=h):c=c.next=d,o|=f;if(a=a.next,a===null){if(a=r.shared.pending,a===null)break;f=a,a=f.next,f.next=null,r.lastBaseUpdate=f,r.shared.pending=null}}while(!0);if(c===null&&(l=h),r.baseState=l,r.firstBaseUpdate=u,r.lastBaseUpdate=c,e=r.shared.interleaved,e!==null){r=e;do o|=r.lane,r=r.next;while(r!==e)}else s===null&&(r.shared.lanes=0);ws|=o,n.lanes=o,n.memoizedState=h}}function y0(n,e,t){if(n=e.effects,e.effects=null,n!==null)for(e=0;e<n.length;e++){var i=n[e],r=i.callback;if(r!==null){if(i.callback=null,i=t,typeof r!="function")throw Error(ve(191,r));r.call(i)}}}var gl={},$i=Jr(gl),Xa=Jr(gl),Ya=Jr(gl);function ps(n){if(n===gl)throw Error(ve(174));return n}function wp(n,e){switch(Nt(Ya,e),Nt(Xa,n),Nt($i,gl),n=e.nodeType,n){case 9:case 11:e=(e=e.documentElement)?e.namespaceURI:_f(null,"");break;default:n=n===8?e.parentNode:e,e=n.namespaceURI||null,n=n.tagName,e=_f(e,n)}Ut($i),Nt($i,e)}function yo(){Ut($i),Ut(Xa),Ut(Ya)}function N_(n){ps(Ya.current);var e=ps($i.current),t=_f(e,n.type);e!==t&&(Nt(Xa,n),Nt($i,t))}function Ep(n){Xa.current===n&&(Ut($i),Ut(Xa))}var zt=Jr(0);function ic(n){for(var e=n;e!==null;){if(e.tag===13){var t=e.memoizedState;if(t!==null&&(t=t.dehydrated,t===null||t.data==="$?"||t.data==="$!"))return e}else if(e.tag===19&&e.memoizedProps.revealOrder!==void 0){if(e.flags&128)return e}else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===n)break;for(;e.sibling===null;){if(e.return===null||e.return===n)return null;e=e.return}e.sibling.return=e.return,e=e.sibling}return null}var uh=[];function Tp(){for(var n=0;n<uh.length;n++)uh[n]._workInProgressVersionPrimary=null;uh.length=0}var bu=xr.ReactCurrentDispatcher,ch=xr.ReactCurrentBatchConfig,Ss=0,Xt=null,nn=null,fn=null,rc=!1,wa=!1,qa=0,bS=0;function wn(){throw Error(ve(321))}function Ap(n,e){if(e===null)return!1;for(var t=0;t<e.length&&t<n.length;t++)if(!Oi(n[t],e[t]))return!1;return!0}function bp(n,e,t,i,r,s){if(Ss=s,Xt=e,e.memoizedState=null,e.updateQueue=null,e.lanes=0,bu.current=n===null||n.memoizedState===null?LS:NS,n=t(i,r),wa){s=0;do{if(wa=!1,qa=0,25<=s)throw Error(ve(301));s+=1,fn=nn=null,e.updateQueue=null,bu.current=DS,n=t(i,r)}while(wa)}if(bu.current=sc,e=nn!==null&&nn.next!==null,Ss=0,fn=nn=Xt=null,rc=!1,e)throw Error(ve(300));return n}function Cp(){var n=qa!==0;return qa=0,n}function Gi(){var n={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return fn===null?Xt.memoizedState=fn=n:fn=fn.next=n,fn}function _i(){if(nn===null){var n=Xt.alternate;n=n!==null?n.memoizedState:null}else n=nn.next;var e=fn===null?Xt.memoizedState:fn.next;if(e!==null)fn=e,nn=n;else{if(n===null)throw Error(ve(310));nn=n,n={memoizedState:nn.memoizedState,baseState:nn.baseState,baseQueue:nn.baseQueue,queue:nn.queue,next:null},fn===null?Xt.memoizedState=fn=n:fn=fn.next=n}return fn}function $a(n,e){return typeof e=="function"?e(n):e}function hh(n){var e=_i(),t=e.queue;if(t===null)throw Error(ve(311));t.lastRenderedReducer=n;var i=nn,r=i.baseQueue,s=t.pending;if(s!==null){if(r!==null){var o=r.next;r.next=s.next,s.next=o}i.baseQueue=r=s,t.pending=null}if(r!==null){s=r.next,i=i.baseState;var a=o=null,l=null,u=s;do{var c=u.lane;if((Ss&c)===c)l!==null&&(l=l.next={lane:0,action:u.action,hasEagerState:u.hasEagerState,eagerState:u.eagerState,next:null}),i=u.hasEagerState?u.eagerState:n(i,u.action);else{var h={lane:c,action:u.action,hasEagerState:u.hasEagerState,eagerState:u.eagerState,next:null};l===null?(a=l=h,o=i):l=l.next=h,Xt.lanes|=c,ws|=c}u=u.next}while(u!==null&&u!==s);l===null?o=i:l.next=a,Oi(i,e.memoizedState)||(qn=!0),e.memoizedState=i,e.baseState=o,e.baseQueue=l,t.lastRenderedState=i}if(n=t.interleaved,n!==null){r=n;do s=r.lane,Xt.lanes|=s,ws|=s,r=r.next;while(r!==n)}else r===null&&(t.lanes=0);return[e.memoizedState,t.dispatch]}function fh(n){var e=_i(),t=e.queue;if(t===null)throw Error(ve(311));t.lastRenderedReducer=n;var i=t.dispatch,r=t.pending,s=e.memoizedState;if(r!==null){t.pending=null;var o=r=r.next;do s=n(s,o.action),o=o.next;while(o!==r);Oi(s,e.memoizedState)||(qn=!0),e.memoizedState=s,e.baseQueue===null&&(e.baseState=s),t.lastRenderedState=s}return[s,i]}function D_(){}function I_(n,e){var t=Xt,i=_i(),r=e(),s=!Oi(i.memoizedState,r);if(s&&(i.memoizedState=r,qn=!0),i=i.queue,Rp(O_.bind(null,t,i,n),[n]),i.getSnapshot!==e||s||fn!==null&&fn.memoizedState.tag&1){if(t.flags|=2048,Ka(9,F_.bind(null,t,i,r,e),void 0,null),dn===null)throw Error(ve(349));Ss&30||U_(t,e,r)}return r}function U_(n,e,t){n.flags|=16384,n={getSnapshot:e,value:t},e=Xt.updateQueue,e===null?(e={lastEffect:null,stores:null},Xt.updateQueue=e,e.stores=[n]):(t=e.stores,t===null?e.stores=[n]:t.push(n))}function F_(n,e,t,i){e.value=t,e.getSnapshot=i,B_(e)&&k_(n)}function O_(n,e,t){return t(function(){B_(e)&&k_(n)})}function B_(n){var e=n.getSnapshot;n=n.value;try{var t=e();return!Oi(n,t)}catch{return!0}}function k_(n){var e=gr(n,1);e!==null&&Fi(e,n,1,-1)}function M0(n){var e=Gi();return typeof n=="function"&&(n=n()),e.memoizedState=e.baseState=n,n={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:$a,lastRenderedState:n},e.queue=n,n=n.dispatch=PS.bind(null,Xt,n),[e.memoizedState,n]}function Ka(n,e,t,i){return n={tag:n,create:e,destroy:t,deps:i,next:null},e=Xt.updateQueue,e===null?(e={lastEffect:null,stores:null},Xt.updateQueue=e,e.lastEffect=n.next=n):(t=e.lastEffect,t===null?e.lastEffect=n.next=n:(i=t.next,t.next=n,n.next=i,e.lastEffect=n)),n}function z_(){return _i().memoizedState}function Cu(n,e,t,i){var r=Gi();Xt.flags|=n,r.memoizedState=Ka(1|e,t,void 0,i===void 0?null:i)}function Rc(n,e,t,i){var r=_i();i=i===void 0?null:i;var s=void 0;if(nn!==null){var o=nn.memoizedState;if(s=o.destroy,i!==null&&Ap(i,o.deps)){r.memoizedState=Ka(e,t,s,i);return}}Xt.flags|=n,r.memoizedState=Ka(1|e,t,s,i)}function S0(n,e){return Cu(8390656,8,n,e)}function Rp(n,e){return Rc(2048,8,n,e)}function H_(n,e){return Rc(4,2,n,e)}function G_(n,e){return Rc(4,4,n,e)}function V_(n,e){if(typeof e=="function")return n=n(),e(n),function(){e(null)};if(e!=null)return n=n(),e.current=n,function(){e.current=null}}function W_(n,e,t){return t=t!=null?t.concat([n]):null,Rc(4,4,V_.bind(null,e,n),t)}function Pp(){}function X_(n,e){var t=_i();e=e===void 0?null:e;var i=t.memoizedState;return i!==null&&e!==null&&Ap(e,i[1])?i[0]:(t.memoizedState=[n,e],n)}function Y_(n,e){var t=_i();e=e===void 0?null:e;var i=t.memoizedState;return i!==null&&e!==null&&Ap(e,i[1])?i[0]:(n=n(),t.memoizedState=[n,e],n)}function q_(n,e,t){return Ss&21?(Oi(t,e)||(t=Qv(),Xt.lanes|=t,ws|=t,n.baseState=!0),e):(n.baseState&&(n.baseState=!1,qn=!0),n.memoizedState=t)}function CS(n,e){var t=Tt;Tt=t!==0&&4>t?t:4,n(!0);var i=ch.transition;ch.transition={};try{n(!1),e()}finally{Tt=t,ch.transition=i}}function $_(){return _i().memoizedState}function RS(n,e,t){var i=Xr(n);if(t={lane:i,action:t,hasEagerState:!1,eagerState:null,next:null},K_(n))Z_(e,t);else if(t=P_(n,e,t,i),t!==null){var r=zn();Fi(t,n,i,r),J_(t,e,i)}}function PS(n,e,t){var i=Xr(n),r={lane:i,action:t,hasEagerState:!1,eagerState:null,next:null};if(K_(n))Z_(e,r);else{var s=n.alternate;if(n.lanes===0&&(s===null||s.lanes===0)&&(s=e.lastRenderedReducer,s!==null))try{var o=e.lastRenderedState,a=s(o,t);if(r.hasEagerState=!0,r.eagerState=a,Oi(a,o)){var l=e.interleaved;l===null?(r.next=r,Mp(e)):(r.next=l.next,l.next=r),e.interleaved=r;return}}catch{}finally{}t=P_(n,e,r,i),t!==null&&(r=zn(),Fi(t,n,i,r),J_(t,e,i))}}function K_(n){var e=n.alternate;return n===Xt||e!==null&&e===Xt}function Z_(n,e){wa=rc=!0;var t=n.pending;t===null?e.next=e:(e.next=t.next,t.next=e),n.pending=e}function J_(n,e,t){if(t&4194240){var i=e.lanes;i&=n.pendingLanes,t|=i,e.lanes=t,ap(n,t)}}var sc={readContext:vi,useCallback:wn,useContext:wn,useEffect:wn,useImperativeHandle:wn,useInsertionEffect:wn,useLayoutEffect:wn,useMemo:wn,useReducer:wn,useRef:wn,useState:wn,useDebugValue:wn,useDeferredValue:wn,useTransition:wn,useMutableSource:wn,useSyncExternalStore:wn,useId:wn,unstable_isNewReconciler:!1},LS={readContext:vi,useCallback:function(n,e){return Gi().memoizedState=[n,e===void 0?null:e],n},useContext:vi,useEffect:S0,useImperativeHandle:function(n,e,t){return t=t!=null?t.concat([n]):null,Cu(4194308,4,V_.bind(null,e,n),t)},useLayoutEffect:function(n,e){return Cu(4194308,4,n,e)},useInsertionEffect:function(n,e){return Cu(4,2,n,e)},useMemo:function(n,e){var t=Gi();return e=e===void 0?null:e,n=n(),t.memoizedState=[n,e],n},useReducer:function(n,e,t){var i=Gi();return e=t!==void 0?t(e):e,i.memoizedState=i.baseState=e,n={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:n,lastRenderedState:e},i.queue=n,n=n.dispatch=RS.bind(null,Xt,n),[i.memoizedState,n]},useRef:function(n){var e=Gi();return n={current:n},e.memoizedState=n},useState:M0,useDebugValue:Pp,useDeferredValue:function(n){return Gi().memoizedState=n},useTransition:function(){var n=M0(!1),e=n[0];return n=CS.bind(null,n[1]),Gi().memoizedState=n,[e,n]},useMutableSource:function(){},useSyncExternalStore:function(n,e,t){var i=Xt,r=Gi();if(Bt){if(t===void 0)throw Error(ve(407));t=t()}else{if(t=e(),dn===null)throw Error(ve(349));Ss&30||U_(i,e,t)}r.memoizedState=t;var s={value:t,getSnapshot:e};return r.queue=s,S0(O_.bind(null,i,s,n),[n]),i.flags|=2048,Ka(9,F_.bind(null,i,s,t,e),void 0,null),t},useId:function(){var n=Gi(),e=dn.identifierPrefix;if(Bt){var t=ur,i=lr;t=(i&~(1<<32-Ui(i)-1)).toString(32)+t,e=":"+e+"R"+t,t=qa++,0<t&&(e+="H"+t.toString(32)),e+=":"}else t=bS++,e=":"+e+"r"+t.toString(32)+":";return n.memoizedState=e},unstable_isNewReconciler:!1},NS={readContext:vi,useCallback:X_,useContext:vi,useEffect:Rp,useImperativeHandle:W_,useInsertionEffect:H_,useLayoutEffect:G_,useMemo:Y_,useReducer:hh,useRef:z_,useState:function(){return hh($a)},useDebugValue:Pp,useDeferredValue:function(n){var e=_i();return q_(e,nn.memoizedState,n)},useTransition:function(){var n=hh($a)[0],e=_i().memoizedState;return[n,e]},useMutableSource:D_,useSyncExternalStore:I_,useId:$_,unstable_isNewReconciler:!1},DS={readContext:vi,useCallback:X_,useContext:vi,useEffect:Rp,useImperativeHandle:W_,useInsertionEffect:H_,useLayoutEffect:G_,useMemo:Y_,useReducer:fh,useRef:z_,useState:function(){return fh($a)},useDebugValue:Pp,useDeferredValue:function(n){var e=_i();return nn===null?e.memoizedState=n:q_(e,nn.memoizedState,n)},useTransition:function(){var n=fh($a)[0],e=_i().memoizedState;return[n,e]},useMutableSource:D_,useSyncExternalStore:I_,useId:$_,unstable_isNewReconciler:!1};function bi(n,e){if(n&&n.defaultProps){e=Yt({},e),n=n.defaultProps;for(var t in n)e[t]===void 0&&(e[t]=n[t]);return e}return e}function kf(n,e,t,i){e=n.memoizedState,t=t(i,e),t=t==null?e:Yt({},e,t),n.memoizedState=t,n.lanes===0&&(n.updateQueue.baseState=t)}var Pc={isMounted:function(n){return(n=n._reactInternals)?Rs(n)===n:!1},enqueueSetState:function(n,e,t){n=n._reactInternals;var i=zn(),r=Xr(n),s=cr(i,r);s.payload=e,t!=null&&(s.callback=t),e=Vr(n,s,r),e!==null&&(Fi(e,n,r,i),Au(e,n,r))},enqueueReplaceState:function(n,e,t){n=n._reactInternals;var i=zn(),r=Xr(n),s=cr(i,r);s.tag=1,s.payload=e,t!=null&&(s.callback=t),e=Vr(n,s,r),e!==null&&(Fi(e,n,r,i),Au(e,n,r))},enqueueForceUpdate:function(n,e){n=n._reactInternals;var t=zn(),i=Xr(n),r=cr(t,i);r.tag=2,e!=null&&(r.callback=e),e=Vr(n,r,i),e!==null&&(Fi(e,n,i,t),Au(e,n,i))}};function w0(n,e,t,i,r,s,o){return n=n.stateNode,typeof n.shouldComponentUpdate=="function"?n.shouldComponentUpdate(i,s,o):e.prototype&&e.prototype.isPureReactComponent?!Ha(t,i)||!Ha(r,s):!0}function Q_(n,e,t){var i=!1,r=$r,s=e.contextType;return typeof s=="object"&&s!==null?s=vi(s):(r=Kn(e)?ys:Ln.current,i=e.contextTypes,s=(i=i!=null)?vo(n,r):$r),e=new e(t,s),n.memoizedState=e.state!==null&&e.state!==void 0?e.state:null,e.updater=Pc,n.stateNode=e,e._reactInternals=n,i&&(n=n.stateNode,n.__reactInternalMemoizedUnmaskedChildContext=r,n.__reactInternalMemoizedMaskedChildContext=s),e}function E0(n,e,t,i){n=e.state,typeof e.componentWillReceiveProps=="function"&&e.componentWillReceiveProps(t,i),typeof e.UNSAFE_componentWillReceiveProps=="function"&&e.UNSAFE_componentWillReceiveProps(t,i),e.state!==n&&Pc.enqueueReplaceState(e,e.state,null)}function zf(n,e,t,i){var r=n.stateNode;r.props=t,r.state=n.memoizedState,r.refs={},Sp(n);var s=e.contextType;typeof s=="object"&&s!==null?r.context=vi(s):(s=Kn(e)?ys:Ln.current,r.context=vo(n,s)),r.state=n.memoizedState,s=e.getDerivedStateFromProps,typeof s=="function"&&(kf(n,e,s,t),r.state=n.memoizedState),typeof e.getDerivedStateFromProps=="function"||typeof r.getSnapshotBeforeUpdate=="function"||typeof r.UNSAFE_componentWillMount!="function"&&typeof r.componentWillMount!="function"||(e=r.state,typeof r.componentWillMount=="function"&&r.componentWillMount(),typeof r.UNSAFE_componentWillMount=="function"&&r.UNSAFE_componentWillMount(),e!==r.state&&Pc.enqueueReplaceState(r,r.state,null),nc(n,t,r,i),r.state=n.memoizedState),typeof r.componentDidMount=="function"&&(n.flags|=4194308)}function Mo(n,e){try{var t="",i=e;do t+=aM(i),i=i.return;while(i);var r=t}catch(s){r=`
Error generating stack: `+s.message+`
`+s.stack}return{value:n,source:e,stack:r,digest:null}}function dh(n,e,t){return{value:n,source:null,stack:t??null,digest:e??null}}function Hf(n,e){try{console.error(e.value)}catch(t){setTimeout(function(){throw t})}}var IS=typeof WeakMap=="function"?WeakMap:Map;function j_(n,e,t){t=cr(-1,t),t.tag=3,t.payload={element:null};var i=e.value;return t.callback=function(){ac||(ac=!0,Jf=i),Hf(n,e)},t}function ex(n,e,t){t=cr(-1,t),t.tag=3;var i=n.type.getDerivedStateFromError;if(typeof i=="function"){var r=e.value;t.payload=function(){return i(r)},t.callback=function(){Hf(n,e)}}var s=n.stateNode;return s!==null&&typeof s.componentDidCatch=="function"&&(t.callback=function(){Hf(n,e),typeof i!="function"&&(Wr===null?Wr=new Set([this]):Wr.add(this));var o=e.stack;this.componentDidCatch(e.value,{componentStack:o!==null?o:""})}),t}function T0(n,e,t){var i=n.pingCache;if(i===null){i=n.pingCache=new IS;var r=new Set;i.set(e,r)}else r=i.get(e),r===void 0&&(r=new Set,i.set(e,r));r.has(t)||(r.add(t),n=$S.bind(null,n,e,t),e.then(n,n))}function A0(n){do{var e;if((e=n.tag===13)&&(e=n.memoizedState,e=e!==null?e.dehydrated!==null:!0),e)return n;n=n.return}while(n!==null);return null}function b0(n,e,t,i,r){return n.mode&1?(n.flags|=65536,n.lanes=r,n):(n===e?n.flags|=65536:(n.flags|=128,t.flags|=131072,t.flags&=-52805,t.tag===1&&(t.alternate===null?t.tag=17:(e=cr(-1,1),e.tag=2,Vr(t,e,1))),t.lanes|=1),n)}var US=xr.ReactCurrentOwner,qn=!1;function On(n,e,t,i){e.child=n===null?R_(e,null,t,i):xo(e,n.child,t,i)}function C0(n,e,t,i,r){t=t.render;var s=e.ref;return fo(e,r),i=bp(n,e,t,i,s,r),t=Cp(),n!==null&&!qn?(e.updateQueue=n.updateQueue,e.flags&=-2053,n.lanes&=~r,vr(n,e,r)):(Bt&&t&&mp(e),e.flags|=1,On(n,e,i,r),e.child)}function R0(n,e,t,i,r){if(n===null){var s=t.type;return typeof s=="function"&&!Bp(s)&&s.defaultProps===void 0&&t.compare===null&&t.defaultProps===void 0?(e.tag=15,e.type=s,tx(n,e,s,i,r)):(n=Nu(t.type,null,i,e,e.mode,r),n.ref=e.ref,n.return=e,e.child=n)}if(s=n.child,!(n.lanes&r)){var o=s.memoizedProps;if(t=t.compare,t=t!==null?t:Ha,t(o,i)&&n.ref===e.ref)return vr(n,e,r)}return e.flags|=1,n=Yr(s,i),n.ref=e.ref,n.return=e,e.child=n}function tx(n,e,t,i,r){if(n!==null){var s=n.memoizedProps;if(Ha(s,i)&&n.ref===e.ref)if(qn=!1,e.pendingProps=i=s,(n.lanes&r)!==0)n.flags&131072&&(qn=!0);else return e.lanes=n.lanes,vr(n,e,r)}return Gf(n,e,t,i,r)}function nx(n,e,t){var i=e.pendingProps,r=i.children,s=n!==null?n.memoizedState:null;if(i.mode==="hidden")if(!(e.mode&1))e.memoizedState={baseLanes:0,cachePool:null,transitions:null},Nt(ao,ei),ei|=t;else{if(!(t&1073741824))return n=s!==null?s.baseLanes|t:t,e.lanes=e.childLanes=1073741824,e.memoizedState={baseLanes:n,cachePool:null,transitions:null},e.updateQueue=null,Nt(ao,ei),ei|=n,null;e.memoizedState={baseLanes:0,cachePool:null,transitions:null},i=s!==null?s.baseLanes:t,Nt(ao,ei),ei|=i}else s!==null?(i=s.baseLanes|t,e.memoizedState=null):i=t,Nt(ao,ei),ei|=i;return On(n,e,r,t),e.child}function ix(n,e){var t=e.ref;(n===null&&t!==null||n!==null&&n.ref!==t)&&(e.flags|=512,e.flags|=2097152)}function Gf(n,e,t,i,r){var s=Kn(t)?ys:Ln.current;return s=vo(e,s),fo(e,r),t=bp(n,e,t,i,s,r),i=Cp(),n!==null&&!qn?(e.updateQueue=n.updateQueue,e.flags&=-2053,n.lanes&=~r,vr(n,e,r)):(Bt&&i&&mp(e),e.flags|=1,On(n,e,t,r),e.child)}function P0(n,e,t,i,r){if(Kn(t)){var s=!0;Ju(e)}else s=!1;if(fo(e,r),e.stateNode===null)Ru(n,e),Q_(e,t,i),zf(e,t,i,r),i=!0;else if(n===null){var o=e.stateNode,a=e.memoizedProps;o.props=a;var l=o.context,u=t.contextType;typeof u=="object"&&u!==null?u=vi(u):(u=Kn(t)?ys:Ln.current,u=vo(e,u));var c=t.getDerivedStateFromProps,h=typeof c=="function"||typeof o.getSnapshotBeforeUpdate=="function";h||typeof o.UNSAFE_componentWillReceiveProps!="function"&&typeof o.componentWillReceiveProps!="function"||(a!==i||l!==u)&&E0(e,o,i,u),Rr=!1;var f=e.memoizedState;o.state=f,nc(e,i,o,r),l=e.memoizedState,a!==i||f!==l||$n.current||Rr?(typeof c=="function"&&(kf(e,t,c,i),l=e.memoizedState),(a=Rr||w0(e,t,a,i,f,l,u))?(h||typeof o.UNSAFE_componentWillMount!="function"&&typeof o.componentWillMount!="function"||(typeof o.componentWillMount=="function"&&o.componentWillMount(),typeof o.UNSAFE_componentWillMount=="function"&&o.UNSAFE_componentWillMount()),typeof o.componentDidMount=="function"&&(e.flags|=4194308)):(typeof o.componentDidMount=="function"&&(e.flags|=4194308),e.memoizedProps=i,e.memoizedState=l),o.props=i,o.state=l,o.context=u,i=a):(typeof o.componentDidMount=="function"&&(e.flags|=4194308),i=!1)}else{o=e.stateNode,L_(n,e),a=e.memoizedProps,u=e.type===e.elementType?a:bi(e.type,a),o.props=u,h=e.pendingProps,f=o.context,l=t.contextType,typeof l=="object"&&l!==null?l=vi(l):(l=Kn(t)?ys:Ln.current,l=vo(e,l));var d=t.getDerivedStateFromProps;(c=typeof d=="function"||typeof o.getSnapshotBeforeUpdate=="function")||typeof o.UNSAFE_componentWillReceiveProps!="function"&&typeof o.componentWillReceiveProps!="function"||(a!==h||f!==l)&&E0(e,o,i,l),Rr=!1,f=e.memoizedState,o.state=f,nc(e,i,o,r);var m=e.memoizedState;a!==h||f!==m||$n.current||Rr?(typeof d=="function"&&(kf(e,t,d,i),m=e.memoizedState),(u=Rr||w0(e,t,u,i,f,m,l)||!1)?(c||typeof o.UNSAFE_componentWillUpdate!="function"&&typeof o.componentWillUpdate!="function"||(typeof o.componentWillUpdate=="function"&&o.componentWillUpdate(i,m,l),typeof o.UNSAFE_componentWillUpdate=="function"&&o.UNSAFE_componentWillUpdate(i,m,l)),typeof o.componentDidUpdate=="function"&&(e.flags|=4),typeof o.getSnapshotBeforeUpdate=="function"&&(e.flags|=1024)):(typeof o.componentDidUpdate!="function"||a===n.memoizedProps&&f===n.memoizedState||(e.flags|=4),typeof o.getSnapshotBeforeUpdate!="function"||a===n.memoizedProps&&f===n.memoizedState||(e.flags|=1024),e.memoizedProps=i,e.memoizedState=m),o.props=i,o.state=m,o.context=l,i=u):(typeof o.componentDidUpdate!="function"||a===n.memoizedProps&&f===n.memoizedState||(e.flags|=4),typeof o.getSnapshotBeforeUpdate!="function"||a===n.memoizedProps&&f===n.memoizedState||(e.flags|=1024),i=!1)}return Vf(n,e,t,i,s,r)}function Vf(n,e,t,i,r,s){ix(n,e);var o=(e.flags&128)!==0;if(!i&&!o)return r&&m0(e,t,!1),vr(n,e,s);i=e.stateNode,US.current=e;var a=o&&typeof t.getDerivedStateFromError!="function"?null:i.render();return e.flags|=1,n!==null&&o?(e.child=xo(e,n.child,null,s),e.child=xo(e,null,a,s)):On(n,e,a,s),e.memoizedState=i.state,r&&m0(e,t,!0),e.child}function rx(n){var e=n.stateNode;e.pendingContext?p0(n,e.pendingContext,e.pendingContext!==e.context):e.context&&p0(n,e.context,!1),wp(n,e.containerInfo)}function L0(n,e,t,i,r){return _o(),vp(r),e.flags|=256,On(n,e,t,i),e.child}var Wf={dehydrated:null,treeContext:null,retryLane:0};function Xf(n){return{baseLanes:n,cachePool:null,transitions:null}}function sx(n,e,t){var i=e.pendingProps,r=zt.current,s=!1,o=(e.flags&128)!==0,a;if((a=o)||(a=n!==null&&n.memoizedState===null?!1:(r&2)!==0),a?(s=!0,e.flags&=-129):(n===null||n.memoizedState!==null)&&(r|=1),Nt(zt,r&1),n===null)return Of(e),n=e.memoizedState,n!==null&&(n=n.dehydrated,n!==null)?(e.mode&1?n.data==="$!"?e.lanes=8:e.lanes=1073741824:e.lanes=1,null):(o=i.children,n=i.fallback,s?(i=e.mode,s=e.child,o={mode:"hidden",children:o},!(i&1)&&s!==null?(s.childLanes=0,s.pendingProps=o):s=Dc(o,i,0,null),n=gs(n,i,t,null),s.return=e,n.return=e,s.sibling=n,e.child=s,e.child.memoizedState=Xf(t),e.memoizedState=Wf,n):Lp(e,o));if(r=n.memoizedState,r!==null&&(a=r.dehydrated,a!==null))return FS(n,e,o,i,a,r,t);if(s){s=i.fallback,o=e.mode,r=n.child,a=r.sibling;var l={mode:"hidden",children:i.children};return!(o&1)&&e.child!==r?(i=e.child,i.childLanes=0,i.pendingProps=l,e.deletions=null):(i=Yr(r,l),i.subtreeFlags=r.subtreeFlags&14680064),a!==null?s=Yr(a,s):(s=gs(s,o,t,null),s.flags|=2),s.return=e,i.return=e,i.sibling=s,e.child=i,i=s,s=e.child,o=n.child.memoizedState,o=o===null?Xf(t):{baseLanes:o.baseLanes|t,cachePool:null,transitions:o.transitions},s.memoizedState=o,s.childLanes=n.childLanes&~t,e.memoizedState=Wf,i}return s=n.child,n=s.sibling,i=Yr(s,{mode:"visible",children:i.children}),!(e.mode&1)&&(i.lanes=t),i.return=e,i.sibling=null,n!==null&&(t=e.deletions,t===null?(e.deletions=[n],e.flags|=16):t.push(n)),e.child=i,e.memoizedState=null,i}function Lp(n,e){return e=Dc({mode:"visible",children:e},n.mode,0,null),e.return=n,n.child=e}function Il(n,e,t,i){return i!==null&&vp(i),xo(e,n.child,null,t),n=Lp(e,e.pendingProps.children),n.flags|=2,e.memoizedState=null,n}function FS(n,e,t,i,r,s,o){if(t)return e.flags&256?(e.flags&=-257,i=dh(Error(ve(422))),Il(n,e,o,i)):e.memoizedState!==null?(e.child=n.child,e.flags|=128,null):(s=i.fallback,r=e.mode,i=Dc({mode:"visible",children:i.children},r,0,null),s=gs(s,r,o,null),s.flags|=2,i.return=e,s.return=e,i.sibling=s,e.child=i,e.mode&1&&xo(e,n.child,null,o),e.child.memoizedState=Xf(o),e.memoizedState=Wf,s);if(!(e.mode&1))return Il(n,e,o,null);if(r.data==="$!"){if(i=r.nextSibling&&r.nextSibling.dataset,i)var a=i.dgst;return i=a,s=Error(ve(419)),i=dh(s,i,void 0),Il(n,e,o,i)}if(a=(o&n.childLanes)!==0,qn||a){if(i=dn,i!==null){switch(o&-o){case 4:r=2;break;case 16:r=8;break;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:r=32;break;case 536870912:r=268435456;break;default:r=0}r=r&(i.suspendedLanes|o)?0:r,r!==0&&r!==s.retryLane&&(s.retryLane=r,gr(n,r),Fi(i,n,r,-1))}return Op(),i=dh(Error(ve(421))),Il(n,e,o,i)}return r.data==="$?"?(e.flags|=128,e.child=n.child,e=KS.bind(null,n),r._reactRetry=e,null):(n=s.treeContext,ii=Gr(r.nextSibling),ri=e,Bt=!0,Ri=null,n!==null&&(fi[di++]=lr,fi[di++]=ur,fi[di++]=Ms,lr=n.id,ur=n.overflow,Ms=e),e=Lp(e,i.children),e.flags|=4096,e)}function N0(n,e,t){n.lanes|=e;var i=n.alternate;i!==null&&(i.lanes|=e),Bf(n.return,e,t)}function ph(n,e,t,i,r){var s=n.memoizedState;s===null?n.memoizedState={isBackwards:e,rendering:null,renderingStartTime:0,last:i,tail:t,tailMode:r}:(s.isBackwards=e,s.rendering=null,s.renderingStartTime=0,s.last=i,s.tail=t,s.tailMode=r)}function ox(n,e,t){var i=e.pendingProps,r=i.revealOrder,s=i.tail;if(On(n,e,i.children,t),i=zt.current,i&2)i=i&1|2,e.flags|=128;else{if(n!==null&&n.flags&128)e:for(n=e.child;n!==null;){if(n.tag===13)n.memoizedState!==null&&N0(n,t,e);else if(n.tag===19)N0(n,t,e);else if(n.child!==null){n.child.return=n,n=n.child;continue}if(n===e)break e;for(;n.sibling===null;){if(n.return===null||n.return===e)break e;n=n.return}n.sibling.return=n.return,n=n.sibling}i&=1}if(Nt(zt,i),!(e.mode&1))e.memoizedState=null;else switch(r){case"forwards":for(t=e.child,r=null;t!==null;)n=t.alternate,n!==null&&ic(n)===null&&(r=t),t=t.sibling;t=r,t===null?(r=e.child,e.child=null):(r=t.sibling,t.sibling=null),ph(e,!1,r,t,s);break;case"backwards":for(t=null,r=e.child,e.child=null;r!==null;){if(n=r.alternate,n!==null&&ic(n)===null){e.child=r;break}n=r.sibling,r.sibling=t,t=r,r=n}ph(e,!0,t,null,s);break;case"together":ph(e,!1,null,null,void 0);break;default:e.memoizedState=null}return e.child}function Ru(n,e){!(e.mode&1)&&n!==null&&(n.alternate=null,e.alternate=null,e.flags|=2)}function vr(n,e,t){if(n!==null&&(e.dependencies=n.dependencies),ws|=e.lanes,!(t&e.childLanes))return null;if(n!==null&&e.child!==n.child)throw Error(ve(153));if(e.child!==null){for(n=e.child,t=Yr(n,n.pendingProps),e.child=t,t.return=e;n.sibling!==null;)n=n.sibling,t=t.sibling=Yr(n,n.pendingProps),t.return=e;t.sibling=null}return e.child}function OS(n,e,t){switch(e.tag){case 3:rx(e),_o();break;case 5:N_(e);break;case 1:Kn(e.type)&&Ju(e);break;case 4:wp(e,e.stateNode.containerInfo);break;case 10:var i=e.type._context,r=e.memoizedProps.value;Nt(ec,i._currentValue),i._currentValue=r;break;case 13:if(i=e.memoizedState,i!==null)return i.dehydrated!==null?(Nt(zt,zt.current&1),e.flags|=128,null):t&e.child.childLanes?sx(n,e,t):(Nt(zt,zt.current&1),n=vr(n,e,t),n!==null?n.sibling:null);Nt(zt,zt.current&1);break;case 19:if(i=(t&e.childLanes)!==0,n.flags&128){if(i)return ox(n,e,t);e.flags|=128}if(r=e.memoizedState,r!==null&&(r.rendering=null,r.tail=null,r.lastEffect=null),Nt(zt,zt.current),i)break;return null;case 22:case 23:return e.lanes=0,nx(n,e,t)}return vr(n,e,t)}var ax,Yf,lx,ux;ax=function(n,e){for(var t=e.child;t!==null;){if(t.tag===5||t.tag===6)n.appendChild(t.stateNode);else if(t.tag!==4&&t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return;t=t.return}t.sibling.return=t.return,t=t.sibling}};Yf=function(){};lx=function(n,e,t,i){var r=n.memoizedProps;if(r!==i){n=e.stateNode,ps($i.current);var s=null;switch(t){case"input":r=pf(n,r),i=pf(n,i),s=[];break;case"select":r=Yt({},r,{value:void 0}),i=Yt({},i,{value:void 0}),s=[];break;case"textarea":r=vf(n,r),i=vf(n,i),s=[];break;default:typeof r.onClick!="function"&&typeof i.onClick=="function"&&(n.onclick=Ku)}xf(t,i);var o;t=null;for(u in r)if(!i.hasOwnProperty(u)&&r.hasOwnProperty(u)&&r[u]!=null)if(u==="style"){var a=r[u];for(o in a)a.hasOwnProperty(o)&&(t||(t={}),t[o]="")}else u!=="dangerouslySetInnerHTML"&&u!=="children"&&u!=="suppressContentEditableWarning"&&u!=="suppressHydrationWarning"&&u!=="autoFocus"&&(Ia.hasOwnProperty(u)?s||(s=[]):(s=s||[]).push(u,null));for(u in i){var l=i[u];if(a=r!=null?r[u]:void 0,i.hasOwnProperty(u)&&l!==a&&(l!=null||a!=null))if(u==="style")if(a){for(o in a)!a.hasOwnProperty(o)||l&&l.hasOwnProperty(o)||(t||(t={}),t[o]="");for(o in l)l.hasOwnProperty(o)&&a[o]!==l[o]&&(t||(t={}),t[o]=l[o])}else t||(s||(s=[]),s.push(u,t)),t=l;else u==="dangerouslySetInnerHTML"?(l=l?l.__html:void 0,a=a?a.__html:void 0,l!=null&&a!==l&&(s=s||[]).push(u,l)):u==="children"?typeof l!="string"&&typeof l!="number"||(s=s||[]).push(u,""+l):u!=="suppressContentEditableWarning"&&u!=="suppressHydrationWarning"&&(Ia.hasOwnProperty(u)?(l!=null&&u==="onScroll"&&It("scroll",n),s||a===l||(s=[])):(s=s||[]).push(u,l))}t&&(s=s||[]).push("style",t);var u=s;(e.updateQueue=u)&&(e.flags|=4)}};ux=function(n,e,t,i){t!==i&&(e.flags|=4)};function Yo(n,e){if(!Bt)switch(n.tailMode){case"hidden":e=n.tail;for(var t=null;e!==null;)e.alternate!==null&&(t=e),e=e.sibling;t===null?n.tail=null:t.sibling=null;break;case"collapsed":t=n.tail;for(var i=null;t!==null;)t.alternate!==null&&(i=t),t=t.sibling;i===null?e||n.tail===null?n.tail=null:n.tail.sibling=null:i.sibling=null}}function En(n){var e=n.alternate!==null&&n.alternate.child===n.child,t=0,i=0;if(e)for(var r=n.child;r!==null;)t|=r.lanes|r.childLanes,i|=r.subtreeFlags&14680064,i|=r.flags&14680064,r.return=n,r=r.sibling;else for(r=n.child;r!==null;)t|=r.lanes|r.childLanes,i|=r.subtreeFlags,i|=r.flags,r.return=n,r=r.sibling;return n.subtreeFlags|=i,n.childLanes=t,e}function BS(n,e,t){var i=e.pendingProps;switch(gp(e),e.tag){case 2:case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return En(e),null;case 1:return Kn(e.type)&&Zu(),En(e),null;case 3:return i=e.stateNode,yo(),Ut($n),Ut(Ln),Tp(),i.pendingContext&&(i.context=i.pendingContext,i.pendingContext=null),(n===null||n.child===null)&&(Nl(e)?e.flags|=4:n===null||n.memoizedState.isDehydrated&&!(e.flags&256)||(e.flags|=1024,Ri!==null&&(ed(Ri),Ri=null))),Yf(n,e),En(e),null;case 5:Ep(e);var r=ps(Ya.current);if(t=e.type,n!==null&&e.stateNode!=null)lx(n,e,t,i,r),n.ref!==e.ref&&(e.flags|=512,e.flags|=2097152);else{if(!i){if(e.stateNode===null)throw Error(ve(166));return En(e),null}if(n=ps($i.current),Nl(e)){i=e.stateNode,t=e.type;var s=e.memoizedProps;switch(i[Wi]=e,i[Wa]=s,n=(e.mode&1)!==0,t){case"dialog":It("cancel",i),It("close",i);break;case"iframe":case"object":case"embed":It("load",i);break;case"video":case"audio":for(r=0;r<fa.length;r++)It(fa[r],i);break;case"source":It("error",i);break;case"img":case"image":case"link":It("error",i),It("load",i);break;case"details":It("toggle",i);break;case"input":Hm(i,s),It("invalid",i);break;case"select":i._wrapperState={wasMultiple:!!s.multiple},It("invalid",i);break;case"textarea":Vm(i,s),It("invalid",i)}xf(t,s),r=null;for(var o in s)if(s.hasOwnProperty(o)){var a=s[o];o==="children"?typeof a=="string"?i.textContent!==a&&(s.suppressHydrationWarning!==!0&&Ll(i.textContent,a,n),r=["children",a]):typeof a=="number"&&i.textContent!==""+a&&(s.suppressHydrationWarning!==!0&&Ll(i.textContent,a,n),r=["children",""+a]):Ia.hasOwnProperty(o)&&a!=null&&o==="onScroll"&&It("scroll",i)}switch(t){case"input":wl(i),Gm(i,s,!0);break;case"textarea":wl(i),Wm(i);break;case"select":case"option":break;default:typeof s.onClick=="function"&&(i.onclick=Ku)}i=r,e.updateQueue=i,i!==null&&(e.flags|=4)}else{o=r.nodeType===9?r:r.ownerDocument,n==="http://www.w3.org/1999/xhtml"&&(n=Ov(t)),n==="http://www.w3.org/1999/xhtml"?t==="script"?(n=o.createElement("div"),n.innerHTML="<script><\/script>",n=n.removeChild(n.firstChild)):typeof i.is=="string"?n=o.createElement(t,{is:i.is}):(n=o.createElement(t),t==="select"&&(o=n,i.multiple?o.multiple=!0:i.size&&(o.size=i.size))):n=o.createElementNS(n,t),n[Wi]=e,n[Wa]=i,ax(n,e,!1,!1),e.stateNode=n;e:{switch(o=yf(t,i),t){case"dialog":It("cancel",n),It("close",n),r=i;break;case"iframe":case"object":case"embed":It("load",n),r=i;break;case"video":case"audio":for(r=0;r<fa.length;r++)It(fa[r],n);r=i;break;case"source":It("error",n),r=i;break;case"img":case"image":case"link":It("error",n),It("load",n),r=i;break;case"details":It("toggle",n),r=i;break;case"input":Hm(n,i),r=pf(n,i),It("invalid",n);break;case"option":r=i;break;case"select":n._wrapperState={wasMultiple:!!i.multiple},r=Yt({},i,{value:void 0}),It("invalid",n);break;case"textarea":Vm(n,i),r=vf(n,i),It("invalid",n);break;default:r=i}xf(t,r),a=r;for(s in a)if(a.hasOwnProperty(s)){var l=a[s];s==="style"?zv(n,l):s==="dangerouslySetInnerHTML"?(l=l?l.__html:void 0,l!=null&&Bv(n,l)):s==="children"?typeof l=="string"?(t!=="textarea"||l!=="")&&Ua(n,l):typeof l=="number"&&Ua(n,""+l):s!=="suppressContentEditableWarning"&&s!=="suppressHydrationWarning"&&s!=="autoFocus"&&(Ia.hasOwnProperty(s)?l!=null&&s==="onScroll"&&It("scroll",n):l!=null&&tp(n,s,l,o))}switch(t){case"input":wl(n),Gm(n,i,!1);break;case"textarea":wl(n),Wm(n);break;case"option":i.value!=null&&n.setAttribute("value",""+qr(i.value));break;case"select":n.multiple=!!i.multiple,s=i.value,s!=null?lo(n,!!i.multiple,s,!1):i.defaultValue!=null&&lo(n,!!i.multiple,i.defaultValue,!0);break;default:typeof r.onClick=="function"&&(n.onclick=Ku)}switch(t){case"button":case"input":case"select":case"textarea":i=!!i.autoFocus;break e;case"img":i=!0;break e;default:i=!1}}i&&(e.flags|=4)}e.ref!==null&&(e.flags|=512,e.flags|=2097152)}return En(e),null;case 6:if(n&&e.stateNode!=null)ux(n,e,n.memoizedProps,i);else{if(typeof i!="string"&&e.stateNode===null)throw Error(ve(166));if(t=ps(Ya.current),ps($i.current),Nl(e)){if(i=e.stateNode,t=e.memoizedProps,i[Wi]=e,(s=i.nodeValue!==t)&&(n=ri,n!==null))switch(n.tag){case 3:Ll(i.nodeValue,t,(n.mode&1)!==0);break;case 5:n.memoizedProps.suppressHydrationWarning!==!0&&Ll(i.nodeValue,t,(n.mode&1)!==0)}s&&(e.flags|=4)}else i=(t.nodeType===9?t:t.ownerDocument).createTextNode(i),i[Wi]=e,e.stateNode=i}return En(e),null;case 13:if(Ut(zt),i=e.memoizedState,n===null||n.memoizedState!==null&&n.memoizedState.dehydrated!==null){if(Bt&&ii!==null&&e.mode&1&&!(e.flags&128))b_(),_o(),e.flags|=98560,s=!1;else if(s=Nl(e),i!==null&&i.dehydrated!==null){if(n===null){if(!s)throw Error(ve(318));if(s=e.memoizedState,s=s!==null?s.dehydrated:null,!s)throw Error(ve(317));s[Wi]=e}else _o(),!(e.flags&128)&&(e.memoizedState=null),e.flags|=4;En(e),s=!1}else Ri!==null&&(ed(Ri),Ri=null),s=!0;if(!s)return e.flags&65536?e:null}return e.flags&128?(e.lanes=t,e):(i=i!==null,i!==(n!==null&&n.memoizedState!==null)&&i&&(e.child.flags|=8192,e.mode&1&&(n===null||zt.current&1?sn===0&&(sn=3):Op())),e.updateQueue!==null&&(e.flags|=4),En(e),null);case 4:return yo(),Yf(n,e),n===null&&Ga(e.stateNode.containerInfo),En(e),null;case 10:return yp(e.type._context),En(e),null;case 17:return Kn(e.type)&&Zu(),En(e),null;case 19:if(Ut(zt),s=e.memoizedState,s===null)return En(e),null;if(i=(e.flags&128)!==0,o=s.rendering,o===null)if(i)Yo(s,!1);else{if(sn!==0||n!==null&&n.flags&128)for(n=e.child;n!==null;){if(o=ic(n),o!==null){for(e.flags|=128,Yo(s,!1),i=o.updateQueue,i!==null&&(e.updateQueue=i,e.flags|=4),e.subtreeFlags=0,i=t,t=e.child;t!==null;)s=t,n=i,s.flags&=14680066,o=s.alternate,o===null?(s.childLanes=0,s.lanes=n,s.child=null,s.subtreeFlags=0,s.memoizedProps=null,s.memoizedState=null,s.updateQueue=null,s.dependencies=null,s.stateNode=null):(s.childLanes=o.childLanes,s.lanes=o.lanes,s.child=o.child,s.subtreeFlags=0,s.deletions=null,s.memoizedProps=o.memoizedProps,s.memoizedState=o.memoizedState,s.updateQueue=o.updateQueue,s.type=o.type,n=o.dependencies,s.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext}),t=t.sibling;return Nt(zt,zt.current&1|2),e.child}n=n.sibling}s.tail!==null&&Jt()>So&&(e.flags|=128,i=!0,Yo(s,!1),e.lanes=4194304)}else{if(!i)if(n=ic(o),n!==null){if(e.flags|=128,i=!0,t=n.updateQueue,t!==null&&(e.updateQueue=t,e.flags|=4),Yo(s,!0),s.tail===null&&s.tailMode==="hidden"&&!o.alternate&&!Bt)return En(e),null}else 2*Jt()-s.renderingStartTime>So&&t!==1073741824&&(e.flags|=128,i=!0,Yo(s,!1),e.lanes=4194304);s.isBackwards?(o.sibling=e.child,e.child=o):(t=s.last,t!==null?t.sibling=o:e.child=o,s.last=o)}return s.tail!==null?(e=s.tail,s.rendering=e,s.tail=e.sibling,s.renderingStartTime=Jt(),e.sibling=null,t=zt.current,Nt(zt,i?t&1|2:t&1),e):(En(e),null);case 22:case 23:return Fp(),i=e.memoizedState!==null,n!==null&&n.memoizedState!==null!==i&&(e.flags|=8192),i&&e.mode&1?ei&1073741824&&(En(e),e.subtreeFlags&6&&(e.flags|=8192)):En(e),null;case 24:return null;case 25:return null}throw Error(ve(156,e.tag))}function kS(n,e){switch(gp(e),e.tag){case 1:return Kn(e.type)&&Zu(),n=e.flags,n&65536?(e.flags=n&-65537|128,e):null;case 3:return yo(),Ut($n),Ut(Ln),Tp(),n=e.flags,n&65536&&!(n&128)?(e.flags=n&-65537|128,e):null;case 5:return Ep(e),null;case 13:if(Ut(zt),n=e.memoizedState,n!==null&&n.dehydrated!==null){if(e.alternate===null)throw Error(ve(340));_o()}return n=e.flags,n&65536?(e.flags=n&-65537|128,e):null;case 19:return Ut(zt),null;case 4:return yo(),null;case 10:return yp(e.type._context),null;case 22:case 23:return Fp(),null;case 24:return null;default:return null}}var Ul=!1,bn=!1,zS=typeof WeakSet=="function"?WeakSet:Set,Fe=null;function oo(n,e){var t=n.ref;if(t!==null)if(typeof t=="function")try{t(null)}catch(i){$t(n,e,i)}else t.current=null}function qf(n,e,t){try{t()}catch(i){$t(n,e,i)}}var D0=!1;function HS(n,e){if(Pf=Yu,n=p_(),pp(n)){if("selectionStart"in n)var t={start:n.selectionStart,end:n.selectionEnd};else e:{t=(t=n.ownerDocument)&&t.defaultView||window;var i=t.getSelection&&t.getSelection();if(i&&i.rangeCount!==0){t=i.anchorNode;var r=i.anchorOffset,s=i.focusNode;i=i.focusOffset;try{t.nodeType,s.nodeType}catch{t=null;break e}var o=0,a=-1,l=-1,u=0,c=0,h=n,f=null;t:for(;;){for(var d;h!==t||r!==0&&h.nodeType!==3||(a=o+r),h!==s||i!==0&&h.nodeType!==3||(l=o+i),h.nodeType===3&&(o+=h.nodeValue.length),(d=h.firstChild)!==null;)f=h,h=d;for(;;){if(h===n)break t;if(f===t&&++u===r&&(a=o),f===s&&++c===i&&(l=o),(d=h.nextSibling)!==null)break;h=f,f=h.parentNode}h=d}t=a===-1||l===-1?null:{start:a,end:l}}else t=null}t=t||{start:0,end:0}}else t=null;for(Lf={focusedElem:n,selectionRange:t},Yu=!1,Fe=e;Fe!==null;)if(e=Fe,n=e.child,(e.subtreeFlags&1028)!==0&&n!==null)n.return=e,Fe=n;else for(;Fe!==null;){e=Fe;try{var m=e.alternate;if(e.flags&1024)switch(e.tag){case 0:case 11:case 15:break;case 1:if(m!==null){var M=m.memoizedProps,v=m.memoizedState,p=e.stateNode,g=p.getSnapshotBeforeUpdate(e.elementType===e.type?M:bi(e.type,M),v);p.__reactInternalSnapshotBeforeUpdate=g}break;case 3:var _=e.stateNode.containerInfo;_.nodeType===1?_.textContent="":_.nodeType===9&&_.documentElement&&_.removeChild(_.documentElement);break;case 5:case 6:case 4:case 17:break;default:throw Error(ve(163))}}catch(y){$t(e,e.return,y)}if(n=e.sibling,n!==null){n.return=e.return,Fe=n;break}Fe=e.return}return m=D0,D0=!1,m}function Ea(n,e,t){var i=e.updateQueue;if(i=i!==null?i.lastEffect:null,i!==null){var r=i=i.next;do{if((r.tag&n)===n){var s=r.destroy;r.destroy=void 0,s!==void 0&&qf(e,t,s)}r=r.next}while(r!==i)}}function Lc(n,e){if(e=e.updateQueue,e=e!==null?e.lastEffect:null,e!==null){var t=e=e.next;do{if((t.tag&n)===n){var i=t.create;t.destroy=i()}t=t.next}while(t!==e)}}function $f(n){var e=n.ref;if(e!==null){var t=n.stateNode;switch(n.tag){case 5:n=t;break;default:n=t}typeof e=="function"?e(n):e.current=n}}function cx(n){var e=n.alternate;e!==null&&(n.alternate=null,cx(e)),n.child=null,n.deletions=null,n.sibling=null,n.tag===5&&(e=n.stateNode,e!==null&&(delete e[Wi],delete e[Wa],delete e[If],delete e[wS],delete e[ES])),n.stateNode=null,n.return=null,n.dependencies=null,n.memoizedProps=null,n.memoizedState=null,n.pendingProps=null,n.stateNode=null,n.updateQueue=null}function hx(n){return n.tag===5||n.tag===3||n.tag===4}function I0(n){e:for(;;){for(;n.sibling===null;){if(n.return===null||hx(n.return))return null;n=n.return}for(n.sibling.return=n.return,n=n.sibling;n.tag!==5&&n.tag!==6&&n.tag!==18;){if(n.flags&2||n.child===null||n.tag===4)continue e;n.child.return=n,n=n.child}if(!(n.flags&2))return n.stateNode}}function Kf(n,e,t){var i=n.tag;if(i===5||i===6)n=n.stateNode,e?t.nodeType===8?t.parentNode.insertBefore(n,e):t.insertBefore(n,e):(t.nodeType===8?(e=t.parentNode,e.insertBefore(n,t)):(e=t,e.appendChild(n)),t=t._reactRootContainer,t!=null||e.onclick!==null||(e.onclick=Ku));else if(i!==4&&(n=n.child,n!==null))for(Kf(n,e,t),n=n.sibling;n!==null;)Kf(n,e,t),n=n.sibling}function Zf(n,e,t){var i=n.tag;if(i===5||i===6)n=n.stateNode,e?t.insertBefore(n,e):t.appendChild(n);else if(i!==4&&(n=n.child,n!==null))for(Zf(n,e,t),n=n.sibling;n!==null;)Zf(n,e,t),n=n.sibling}var mn=null,Ci=!1;function Mr(n,e,t){for(t=t.child;t!==null;)fx(n,e,t),t=t.sibling}function fx(n,e,t){if(qi&&typeof qi.onCommitFiberUnmount=="function")try{qi.onCommitFiberUnmount(wc,t)}catch{}switch(t.tag){case 5:bn||oo(t,e);case 6:var i=mn,r=Ci;mn=null,Mr(n,e,t),mn=i,Ci=r,mn!==null&&(Ci?(n=mn,t=t.stateNode,n.nodeType===8?n.parentNode.removeChild(t):n.removeChild(t)):mn.removeChild(t.stateNode));break;case 18:mn!==null&&(Ci?(n=mn,t=t.stateNode,n.nodeType===8?ah(n.parentNode,t):n.nodeType===1&&ah(n,t),ka(n)):ah(mn,t.stateNode));break;case 4:i=mn,r=Ci,mn=t.stateNode.containerInfo,Ci=!0,Mr(n,e,t),mn=i,Ci=r;break;case 0:case 11:case 14:case 15:if(!bn&&(i=t.updateQueue,i!==null&&(i=i.lastEffect,i!==null))){r=i=i.next;do{var s=r,o=s.destroy;s=s.tag,o!==void 0&&(s&2||s&4)&&qf(t,e,o),r=r.next}while(r!==i)}Mr(n,e,t);break;case 1:if(!bn&&(oo(t,e),i=t.stateNode,typeof i.componentWillUnmount=="function"))try{i.props=t.memoizedProps,i.state=t.memoizedState,i.componentWillUnmount()}catch(a){$t(t,e,a)}Mr(n,e,t);break;case 21:Mr(n,e,t);break;case 22:t.mode&1?(bn=(i=bn)||t.memoizedState!==null,Mr(n,e,t),bn=i):Mr(n,e,t);break;default:Mr(n,e,t)}}function U0(n){var e=n.updateQueue;if(e!==null){n.updateQueue=null;var t=n.stateNode;t===null&&(t=n.stateNode=new zS),e.forEach(function(i){var r=ZS.bind(null,n,i);t.has(i)||(t.add(i),i.then(r,r))})}}function wi(n,e){var t=e.deletions;if(t!==null)for(var i=0;i<t.length;i++){var r=t[i];try{var s=n,o=e,a=o;e:for(;a!==null;){switch(a.tag){case 5:mn=a.stateNode,Ci=!1;break e;case 3:mn=a.stateNode.containerInfo,Ci=!0;break e;case 4:mn=a.stateNode.containerInfo,Ci=!0;break e}a=a.return}if(mn===null)throw Error(ve(160));fx(s,o,r),mn=null,Ci=!1;var l=r.alternate;l!==null&&(l.return=null),r.return=null}catch(u){$t(r,e,u)}}if(e.subtreeFlags&12854)for(e=e.child;e!==null;)dx(e,n),e=e.sibling}function dx(n,e){var t=n.alternate,i=n.flags;switch(n.tag){case 0:case 11:case 14:case 15:if(wi(e,n),Bi(n),i&4){try{Ea(3,n,n.return),Lc(3,n)}catch(M){$t(n,n.return,M)}try{Ea(5,n,n.return)}catch(M){$t(n,n.return,M)}}break;case 1:wi(e,n),Bi(n),i&512&&t!==null&&oo(t,t.return);break;case 5:if(wi(e,n),Bi(n),i&512&&t!==null&&oo(t,t.return),n.flags&32){var r=n.stateNode;try{Ua(r,"")}catch(M){$t(n,n.return,M)}}if(i&4&&(r=n.stateNode,r!=null)){var s=n.memoizedProps,o=t!==null?t.memoizedProps:s,a=n.type,l=n.updateQueue;if(n.updateQueue=null,l!==null)try{a==="input"&&s.type==="radio"&&s.name!=null&&Uv(r,s),yf(a,o);var u=yf(a,s);for(o=0;o<l.length;o+=2){var c=l[o],h=l[o+1];c==="style"?zv(r,h):c==="dangerouslySetInnerHTML"?Bv(r,h):c==="children"?Ua(r,h):tp(r,c,h,u)}switch(a){case"input":mf(r,s);break;case"textarea":Fv(r,s);break;case"select":var f=r._wrapperState.wasMultiple;r._wrapperState.wasMultiple=!!s.multiple;var d=s.value;d!=null?lo(r,!!s.multiple,d,!1):f!==!!s.multiple&&(s.defaultValue!=null?lo(r,!!s.multiple,s.defaultValue,!0):lo(r,!!s.multiple,s.multiple?[]:"",!1))}r[Wa]=s}catch(M){$t(n,n.return,M)}}break;case 6:if(wi(e,n),Bi(n),i&4){if(n.stateNode===null)throw Error(ve(162));r=n.stateNode,s=n.memoizedProps;try{r.nodeValue=s}catch(M){$t(n,n.return,M)}}break;case 3:if(wi(e,n),Bi(n),i&4&&t!==null&&t.memoizedState.isDehydrated)try{ka(e.containerInfo)}catch(M){$t(n,n.return,M)}break;case 4:wi(e,n),Bi(n);break;case 13:wi(e,n),Bi(n),r=n.child,r.flags&8192&&(s=r.memoizedState!==null,r.stateNode.isHidden=s,!s||r.alternate!==null&&r.alternate.memoizedState!==null||(Ip=Jt())),i&4&&U0(n);break;case 22:if(c=t!==null&&t.memoizedState!==null,n.mode&1?(bn=(u=bn)||c,wi(e,n),bn=u):wi(e,n),Bi(n),i&8192){if(u=n.memoizedState!==null,(n.stateNode.isHidden=u)&&!c&&n.mode&1)for(Fe=n,c=n.child;c!==null;){for(h=Fe=c;Fe!==null;){switch(f=Fe,d=f.child,f.tag){case 0:case 11:case 14:case 15:Ea(4,f,f.return);break;case 1:oo(f,f.return);var m=f.stateNode;if(typeof m.componentWillUnmount=="function"){i=f,t=f.return;try{e=i,m.props=e.memoizedProps,m.state=e.memoizedState,m.componentWillUnmount()}catch(M){$t(i,t,M)}}break;case 5:oo(f,f.return);break;case 22:if(f.memoizedState!==null){O0(h);continue}}d!==null?(d.return=f,Fe=d):O0(h)}c=c.sibling}e:for(c=null,h=n;;){if(h.tag===5){if(c===null){c=h;try{r=h.stateNode,u?(s=r.style,typeof s.setProperty=="function"?s.setProperty("display","none","important"):s.display="none"):(a=h.stateNode,l=h.memoizedProps.style,o=l!=null&&l.hasOwnProperty("display")?l.display:null,a.style.display=kv("display",o))}catch(M){$t(n,n.return,M)}}}else if(h.tag===6){if(c===null)try{h.stateNode.nodeValue=u?"":h.memoizedProps}catch(M){$t(n,n.return,M)}}else if((h.tag!==22&&h.tag!==23||h.memoizedState===null||h===n)&&h.child!==null){h.child.return=h,h=h.child;continue}if(h===n)break e;for(;h.sibling===null;){if(h.return===null||h.return===n)break e;c===h&&(c=null),h=h.return}c===h&&(c=null),h.sibling.return=h.return,h=h.sibling}}break;case 19:wi(e,n),Bi(n),i&4&&U0(n);break;case 21:break;default:wi(e,n),Bi(n)}}function Bi(n){var e=n.flags;if(e&2){try{e:{for(var t=n.return;t!==null;){if(hx(t)){var i=t;break e}t=t.return}throw Error(ve(160))}switch(i.tag){case 5:var r=i.stateNode;i.flags&32&&(Ua(r,""),i.flags&=-33);var s=I0(n);Zf(n,s,r);break;case 3:case 4:var o=i.stateNode.containerInfo,a=I0(n);Kf(n,a,o);break;default:throw Error(ve(161))}}catch(l){$t(n,n.return,l)}n.flags&=-3}e&4096&&(n.flags&=-4097)}function GS(n,e,t){Fe=n,px(n)}function px(n,e,t){for(var i=(n.mode&1)!==0;Fe!==null;){var r=Fe,s=r.child;if(r.tag===22&&i){var o=r.memoizedState!==null||Ul;if(!o){var a=r.alternate,l=a!==null&&a.memoizedState!==null||bn;a=Ul;var u=bn;if(Ul=o,(bn=l)&&!u)for(Fe=r;Fe!==null;)o=Fe,l=o.child,o.tag===22&&o.memoizedState!==null?B0(r):l!==null?(l.return=o,Fe=l):B0(r);for(;s!==null;)Fe=s,px(s),s=s.sibling;Fe=r,Ul=a,bn=u}F0(n)}else r.subtreeFlags&8772&&s!==null?(s.return=r,Fe=s):F0(n)}}function F0(n){for(;Fe!==null;){var e=Fe;if(e.flags&8772){var t=e.alternate;try{if(e.flags&8772)switch(e.tag){case 0:case 11:case 15:bn||Lc(5,e);break;case 1:var i=e.stateNode;if(e.flags&4&&!bn)if(t===null)i.componentDidMount();else{var r=e.elementType===e.type?t.memoizedProps:bi(e.type,t.memoizedProps);i.componentDidUpdate(r,t.memoizedState,i.__reactInternalSnapshotBeforeUpdate)}var s=e.updateQueue;s!==null&&y0(e,s,i);break;case 3:var o=e.updateQueue;if(o!==null){if(t=null,e.child!==null)switch(e.child.tag){case 5:t=e.child.stateNode;break;case 1:t=e.child.stateNode}y0(e,o,t)}break;case 5:var a=e.stateNode;if(t===null&&e.flags&4){t=a;var l=e.memoizedProps;switch(e.type){case"button":case"input":case"select":case"textarea":l.autoFocus&&t.focus();break;case"img":l.src&&(t.src=l.src)}}break;case 6:break;case 4:break;case 12:break;case 13:if(e.memoizedState===null){var u=e.alternate;if(u!==null){var c=u.memoizedState;if(c!==null){var h=c.dehydrated;h!==null&&ka(h)}}}break;case 19:case 17:case 21:case 22:case 23:case 25:break;default:throw Error(ve(163))}bn||e.flags&512&&$f(e)}catch(f){$t(e,e.return,f)}}if(e===n){Fe=null;break}if(t=e.sibling,t!==null){t.return=e.return,Fe=t;break}Fe=e.return}}function O0(n){for(;Fe!==null;){var e=Fe;if(e===n){Fe=null;break}var t=e.sibling;if(t!==null){t.return=e.return,Fe=t;break}Fe=e.return}}function B0(n){for(;Fe!==null;){var e=Fe;try{switch(e.tag){case 0:case 11:case 15:var t=e.return;try{Lc(4,e)}catch(l){$t(e,t,l)}break;case 1:var i=e.stateNode;if(typeof i.componentDidMount=="function"){var r=e.return;try{i.componentDidMount()}catch(l){$t(e,r,l)}}var s=e.return;try{$f(e)}catch(l){$t(e,s,l)}break;case 5:var o=e.return;try{$f(e)}catch(l){$t(e,o,l)}}}catch(l){$t(e,e.return,l)}if(e===n){Fe=null;break}var a=e.sibling;if(a!==null){a.return=e.return,Fe=a;break}Fe=e.return}}var VS=Math.ceil,oc=xr.ReactCurrentDispatcher,Np=xr.ReactCurrentOwner,gi=xr.ReactCurrentBatchConfig,xt=0,dn=null,en=null,vn=0,ei=0,ao=Jr(0),sn=0,Za=null,ws=0,Nc=0,Dp=0,Ta=null,Yn=null,Ip=0,So=1/0,sr=null,ac=!1,Jf=null,Wr=null,Fl=!1,Fr=null,lc=0,Aa=0,Qf=null,Pu=-1,Lu=0;function zn(){return xt&6?Jt():Pu!==-1?Pu:Pu=Jt()}function Xr(n){return n.mode&1?xt&2&&vn!==0?vn&-vn:AS.transition!==null?(Lu===0&&(Lu=Qv()),Lu):(n=Tt,n!==0||(n=window.event,n=n===void 0?16:s_(n.type)),n):1}function Fi(n,e,t,i){if(50<Aa)throw Aa=0,Qf=null,Error(ve(185));dl(n,t,i),(!(xt&2)||n!==dn)&&(n===dn&&(!(xt&2)&&(Nc|=t),sn===4&&Ir(n,vn)),Zn(n,i),t===1&&xt===0&&!(e.mode&1)&&(So=Jt()+500,Cc&&Qr()))}function Zn(n,e){var t=n.callbackNode;AM(n,e);var i=Xu(n,n===dn?vn:0);if(i===0)t!==null&&qm(t),n.callbackNode=null,n.callbackPriority=0;else if(e=i&-i,n.callbackPriority!==e){if(t!=null&&qm(t),e===1)n.tag===0?TS(k0.bind(null,n)):E_(k0.bind(null,n)),MS(function(){!(xt&6)&&Qr()}),t=null;else{switch(jv(i)){case 1:t=op;break;case 4:t=Zv;break;case 16:t=Wu;break;case 536870912:t=Jv;break;default:t=Wu}t=Sx(t,mx.bind(null,n))}n.callbackPriority=e,n.callbackNode=t}}function mx(n,e){if(Pu=-1,Lu=0,xt&6)throw Error(ve(327));var t=n.callbackNode;if(po()&&n.callbackNode!==t)return null;var i=Xu(n,n===dn?vn:0);if(i===0)return null;if(i&30||i&n.expiredLanes||e)e=uc(n,i);else{e=i;var r=xt;xt|=2;var s=vx();(dn!==n||vn!==e)&&(sr=null,So=Jt()+500,ms(n,e));do try{YS();break}catch(a){gx(n,a)}while(!0);xp(),oc.current=s,xt=r,en!==null?e=0:(dn=null,vn=0,e=sn)}if(e!==0){if(e===2&&(r=Tf(n),r!==0&&(i=r,e=jf(n,r))),e===1)throw t=Za,ms(n,0),Ir(n,i),Zn(n,Jt()),t;if(e===6)Ir(n,i);else{if(r=n.current.alternate,!(i&30)&&!WS(r)&&(e=uc(n,i),e===2&&(s=Tf(n),s!==0&&(i=s,e=jf(n,s))),e===1))throw t=Za,ms(n,0),Ir(n,i),Zn(n,Jt()),t;switch(n.finishedWork=r,n.finishedLanes=i,e){case 0:case 1:throw Error(ve(345));case 2:cs(n,Yn,sr);break;case 3:if(Ir(n,i),(i&130023424)===i&&(e=Ip+500-Jt(),10<e)){if(Xu(n,0)!==0)break;if(r=n.suspendedLanes,(r&i)!==i){zn(),n.pingedLanes|=n.suspendedLanes&r;break}n.timeoutHandle=Df(cs.bind(null,n,Yn,sr),e);break}cs(n,Yn,sr);break;case 4:if(Ir(n,i),(i&4194240)===i)break;for(e=n.eventTimes,r=-1;0<i;){var o=31-Ui(i);s=1<<o,o=e[o],o>r&&(r=o),i&=~s}if(i=r,i=Jt()-i,i=(120>i?120:480>i?480:1080>i?1080:1920>i?1920:3e3>i?3e3:4320>i?4320:1960*VS(i/1960))-i,10<i){n.timeoutHandle=Df(cs.bind(null,n,Yn,sr),i);break}cs(n,Yn,sr);break;case 5:cs(n,Yn,sr);break;default:throw Error(ve(329))}}}return Zn(n,Jt()),n.callbackNode===t?mx.bind(null,n):null}function jf(n,e){var t=Ta;return n.current.memoizedState.isDehydrated&&(ms(n,e).flags|=256),n=uc(n,e),n!==2&&(e=Yn,Yn=t,e!==null&&ed(e)),n}function ed(n){Yn===null?Yn=n:Yn.push.apply(Yn,n)}function WS(n){for(var e=n;;){if(e.flags&16384){var t=e.updateQueue;if(t!==null&&(t=t.stores,t!==null))for(var i=0;i<t.length;i++){var r=t[i],s=r.getSnapshot;r=r.value;try{if(!Oi(s(),r))return!1}catch{return!1}}}if(t=e.child,e.subtreeFlags&16384&&t!==null)t.return=e,e=t;else{if(e===n)break;for(;e.sibling===null;){if(e.return===null||e.return===n)return!0;e=e.return}e.sibling.return=e.return,e=e.sibling}}return!0}function Ir(n,e){for(e&=~Dp,e&=~Nc,n.suspendedLanes|=e,n.pingedLanes&=~e,n=n.expirationTimes;0<e;){var t=31-Ui(e),i=1<<t;n[t]=-1,e&=~i}}function k0(n){if(xt&6)throw Error(ve(327));po();var e=Xu(n,0);if(!(e&1))return Zn(n,Jt()),null;var t=uc(n,e);if(n.tag!==0&&t===2){var i=Tf(n);i!==0&&(e=i,t=jf(n,i))}if(t===1)throw t=Za,ms(n,0),Ir(n,e),Zn(n,Jt()),t;if(t===6)throw Error(ve(345));return n.finishedWork=n.current.alternate,n.finishedLanes=e,cs(n,Yn,sr),Zn(n,Jt()),null}function Up(n,e){var t=xt;xt|=1;try{return n(e)}finally{xt=t,xt===0&&(So=Jt()+500,Cc&&Qr())}}function Es(n){Fr!==null&&Fr.tag===0&&!(xt&6)&&po();var e=xt;xt|=1;var t=gi.transition,i=Tt;try{if(gi.transition=null,Tt=1,n)return n()}finally{Tt=i,gi.transition=t,xt=e,!(xt&6)&&Qr()}}function Fp(){ei=ao.current,Ut(ao)}function ms(n,e){n.finishedWork=null,n.finishedLanes=0;var t=n.timeoutHandle;if(t!==-1&&(n.timeoutHandle=-1,yS(t)),en!==null)for(t=en.return;t!==null;){var i=t;switch(gp(i),i.tag){case 1:i=i.type.childContextTypes,i!=null&&Zu();break;case 3:yo(),Ut($n),Ut(Ln),Tp();break;case 5:Ep(i);break;case 4:yo();break;case 13:Ut(zt);break;case 19:Ut(zt);break;case 10:yp(i.type._context);break;case 22:case 23:Fp()}t=t.return}if(dn=n,en=n=Yr(n.current,null),vn=ei=e,sn=0,Za=null,Dp=Nc=ws=0,Yn=Ta=null,ds!==null){for(e=0;e<ds.length;e++)if(t=ds[e],i=t.interleaved,i!==null){t.interleaved=null;var r=i.next,s=t.pending;if(s!==null){var o=s.next;s.next=r,i.next=o}t.pending=i}ds=null}return n}function gx(n,e){do{var t=en;try{if(xp(),bu.current=sc,rc){for(var i=Xt.memoizedState;i!==null;){var r=i.queue;r!==null&&(r.pending=null),i=i.next}rc=!1}if(Ss=0,fn=nn=Xt=null,wa=!1,qa=0,Np.current=null,t===null||t.return===null){sn=1,Za=e,en=null;break}e:{var s=n,o=t.return,a=t,l=e;if(e=vn,a.flags|=32768,l!==null&&typeof l=="object"&&typeof l.then=="function"){var u=l,c=a,h=c.tag;if(!(c.mode&1)&&(h===0||h===11||h===15)){var f=c.alternate;f?(c.updateQueue=f.updateQueue,c.memoizedState=f.memoizedState,c.lanes=f.lanes):(c.updateQueue=null,c.memoizedState=null)}var d=A0(o);if(d!==null){d.flags&=-257,b0(d,o,a,s,e),d.mode&1&&T0(s,u,e),e=d,l=u;var m=e.updateQueue;if(m===null){var M=new Set;M.add(l),e.updateQueue=M}else m.add(l);break e}else{if(!(e&1)){T0(s,u,e),Op();break e}l=Error(ve(426))}}else if(Bt&&a.mode&1){var v=A0(o);if(v!==null){!(v.flags&65536)&&(v.flags|=256),b0(v,o,a,s,e),vp(Mo(l,a));break e}}s=l=Mo(l,a),sn!==4&&(sn=2),Ta===null?Ta=[s]:Ta.push(s),s=o;do{switch(s.tag){case 3:s.flags|=65536,e&=-e,s.lanes|=e;var p=j_(s,l,e);x0(s,p);break e;case 1:a=l;var g=s.type,_=s.stateNode;if(!(s.flags&128)&&(typeof g.getDerivedStateFromError=="function"||_!==null&&typeof _.componentDidCatch=="function"&&(Wr===null||!Wr.has(_)))){s.flags|=65536,e&=-e,s.lanes|=e;var y=ex(s,a,e);x0(s,y);break e}}s=s.return}while(s!==null)}xx(t)}catch(E){e=E,en===t&&t!==null&&(en=t=t.return);continue}break}while(!0)}function vx(){var n=oc.current;return oc.current=sc,n===null?sc:n}function Op(){(sn===0||sn===3||sn===2)&&(sn=4),dn===null||!(ws&268435455)&&!(Nc&268435455)||Ir(dn,vn)}function uc(n,e){var t=xt;xt|=2;var i=vx();(dn!==n||vn!==e)&&(sr=null,ms(n,e));do try{XS();break}catch(r){gx(n,r)}while(!0);if(xp(),xt=t,oc.current=i,en!==null)throw Error(ve(261));return dn=null,vn=0,sn}function XS(){for(;en!==null;)_x(en)}function YS(){for(;en!==null&&!vM();)_x(en)}function _x(n){var e=Mx(n.alternate,n,ei);n.memoizedProps=n.pendingProps,e===null?xx(n):en=e,Np.current=null}function xx(n){var e=n;do{var t=e.alternate;if(n=e.return,e.flags&32768){if(t=kS(t,e),t!==null){t.flags&=32767,en=t;return}if(n!==null)n.flags|=32768,n.subtreeFlags=0,n.deletions=null;else{sn=6,en=null;return}}else if(t=BS(t,e,ei),t!==null){en=t;return}if(e=e.sibling,e!==null){en=e;return}en=e=n}while(e!==null);sn===0&&(sn=5)}function cs(n,e,t){var i=Tt,r=gi.transition;try{gi.transition=null,Tt=1,qS(n,e,t,i)}finally{gi.transition=r,Tt=i}return null}function qS(n,e,t,i){do po();while(Fr!==null);if(xt&6)throw Error(ve(327));t=n.finishedWork;var r=n.finishedLanes;if(t===null)return null;if(n.finishedWork=null,n.finishedLanes=0,t===n.current)throw Error(ve(177));n.callbackNode=null,n.callbackPriority=0;var s=t.lanes|t.childLanes;if(bM(n,s),n===dn&&(en=dn=null,vn=0),!(t.subtreeFlags&2064)&&!(t.flags&2064)||Fl||(Fl=!0,Sx(Wu,function(){return po(),null})),s=(t.flags&15990)!==0,t.subtreeFlags&15990||s){s=gi.transition,gi.transition=null;var o=Tt;Tt=1;var a=xt;xt|=4,Np.current=null,HS(n,t),dx(t,n),dS(Lf),Yu=!!Pf,Lf=Pf=null,n.current=t,GS(t),_M(),xt=a,Tt=o,gi.transition=s}else n.current=t;if(Fl&&(Fl=!1,Fr=n,lc=r),s=n.pendingLanes,s===0&&(Wr=null),MM(t.stateNode),Zn(n,Jt()),e!==null)for(i=n.onRecoverableError,t=0;t<e.length;t++)r=e[t],i(r.value,{componentStack:r.stack,digest:r.digest});if(ac)throw ac=!1,n=Jf,Jf=null,n;return lc&1&&n.tag!==0&&po(),s=n.pendingLanes,s&1?n===Qf?Aa++:(Aa=0,Qf=n):Aa=0,Qr(),null}function po(){if(Fr!==null){var n=jv(lc),e=gi.transition,t=Tt;try{if(gi.transition=null,Tt=16>n?16:n,Fr===null)var i=!1;else{if(n=Fr,Fr=null,lc=0,xt&6)throw Error(ve(331));var r=xt;for(xt|=4,Fe=n.current;Fe!==null;){var s=Fe,o=s.child;if(Fe.flags&16){var a=s.deletions;if(a!==null){for(var l=0;l<a.length;l++){var u=a[l];for(Fe=u;Fe!==null;){var c=Fe;switch(c.tag){case 0:case 11:case 15:Ea(8,c,s)}var h=c.child;if(h!==null)h.return=c,Fe=h;else for(;Fe!==null;){c=Fe;var f=c.sibling,d=c.return;if(cx(c),c===u){Fe=null;break}if(f!==null){f.return=d,Fe=f;break}Fe=d}}}var m=s.alternate;if(m!==null){var M=m.child;if(M!==null){m.child=null;do{var v=M.sibling;M.sibling=null,M=v}while(M!==null)}}Fe=s}}if(s.subtreeFlags&2064&&o!==null)o.return=s,Fe=o;else e:for(;Fe!==null;){if(s=Fe,s.flags&2048)switch(s.tag){case 0:case 11:case 15:Ea(9,s,s.return)}var p=s.sibling;if(p!==null){p.return=s.return,Fe=p;break e}Fe=s.return}}var g=n.current;for(Fe=g;Fe!==null;){o=Fe;var _=o.child;if(o.subtreeFlags&2064&&_!==null)_.return=o,Fe=_;else e:for(o=g;Fe!==null;){if(a=Fe,a.flags&2048)try{switch(a.tag){case 0:case 11:case 15:Lc(9,a)}}catch(E){$t(a,a.return,E)}if(a===o){Fe=null;break e}var y=a.sibling;if(y!==null){y.return=a.return,Fe=y;break e}Fe=a.return}}if(xt=r,Qr(),qi&&typeof qi.onPostCommitFiberRoot=="function")try{qi.onPostCommitFiberRoot(wc,n)}catch{}i=!0}return i}finally{Tt=t,gi.transition=e}}return!1}function z0(n,e,t){e=Mo(t,e),e=j_(n,e,1),n=Vr(n,e,1),e=zn(),n!==null&&(dl(n,1,e),Zn(n,e))}function $t(n,e,t){if(n.tag===3)z0(n,n,t);else for(;e!==null;){if(e.tag===3){z0(e,n,t);break}else if(e.tag===1){var i=e.stateNode;if(typeof e.type.getDerivedStateFromError=="function"||typeof i.componentDidCatch=="function"&&(Wr===null||!Wr.has(i))){n=Mo(t,n),n=ex(e,n,1),e=Vr(e,n,1),n=zn(),e!==null&&(dl(e,1,n),Zn(e,n));break}}e=e.return}}function $S(n,e,t){var i=n.pingCache;i!==null&&i.delete(e),e=zn(),n.pingedLanes|=n.suspendedLanes&t,dn===n&&(vn&t)===t&&(sn===4||sn===3&&(vn&130023424)===vn&&500>Jt()-Ip?ms(n,0):Dp|=t),Zn(n,e)}function yx(n,e){e===0&&(n.mode&1?(e=Al,Al<<=1,!(Al&130023424)&&(Al=4194304)):e=1);var t=zn();n=gr(n,e),n!==null&&(dl(n,e,t),Zn(n,t))}function KS(n){var e=n.memoizedState,t=0;e!==null&&(t=e.retryLane),yx(n,t)}function ZS(n,e){var t=0;switch(n.tag){case 13:var i=n.stateNode,r=n.memoizedState;r!==null&&(t=r.retryLane);break;case 19:i=n.stateNode;break;default:throw Error(ve(314))}i!==null&&i.delete(e),yx(n,t)}var Mx;Mx=function(n,e,t){if(n!==null)if(n.memoizedProps!==e.pendingProps||$n.current)qn=!0;else{if(!(n.lanes&t)&&!(e.flags&128))return qn=!1,OS(n,e,t);qn=!!(n.flags&131072)}else qn=!1,Bt&&e.flags&1048576&&T_(e,ju,e.index);switch(e.lanes=0,e.tag){case 2:var i=e.type;Ru(n,e),n=e.pendingProps;var r=vo(e,Ln.current);fo(e,t),r=bp(null,e,i,n,r,t);var s=Cp();return e.flags|=1,typeof r=="object"&&r!==null&&typeof r.render=="function"&&r.$$typeof===void 0?(e.tag=1,e.memoizedState=null,e.updateQueue=null,Kn(i)?(s=!0,Ju(e)):s=!1,e.memoizedState=r.state!==null&&r.state!==void 0?r.state:null,Sp(e),r.updater=Pc,e.stateNode=r,r._reactInternals=e,zf(e,i,n,t),e=Vf(null,e,i,!0,s,t)):(e.tag=0,Bt&&s&&mp(e),On(null,e,r,t),e=e.child),e;case 16:i=e.elementType;e:{switch(Ru(n,e),n=e.pendingProps,r=i._init,i=r(i._payload),e.type=i,r=e.tag=QS(i),n=bi(i,n),r){case 0:e=Gf(null,e,i,n,t);break e;case 1:e=P0(null,e,i,n,t);break e;case 11:e=C0(null,e,i,n,t);break e;case 14:e=R0(null,e,i,bi(i.type,n),t);break e}throw Error(ve(306,i,""))}return e;case 0:return i=e.type,r=e.pendingProps,r=e.elementType===i?r:bi(i,r),Gf(n,e,i,r,t);case 1:return i=e.type,r=e.pendingProps,r=e.elementType===i?r:bi(i,r),P0(n,e,i,r,t);case 3:e:{if(rx(e),n===null)throw Error(ve(387));i=e.pendingProps,s=e.memoizedState,r=s.element,L_(n,e),nc(e,i,null,t);var o=e.memoizedState;if(i=o.element,s.isDehydrated)if(s={element:i,isDehydrated:!1,cache:o.cache,pendingSuspenseBoundaries:o.pendingSuspenseBoundaries,transitions:o.transitions},e.updateQueue.baseState=s,e.memoizedState=s,e.flags&256){r=Mo(Error(ve(423)),e),e=L0(n,e,i,t,r);break e}else if(i!==r){r=Mo(Error(ve(424)),e),e=L0(n,e,i,t,r);break e}else for(ii=Gr(e.stateNode.containerInfo.firstChild),ri=e,Bt=!0,Ri=null,t=R_(e,null,i,t),e.child=t;t;)t.flags=t.flags&-3|4096,t=t.sibling;else{if(_o(),i===r){e=vr(n,e,t);break e}On(n,e,i,t)}e=e.child}return e;case 5:return N_(e),n===null&&Of(e),i=e.type,r=e.pendingProps,s=n!==null?n.memoizedProps:null,o=r.children,Nf(i,r)?o=null:s!==null&&Nf(i,s)&&(e.flags|=32),ix(n,e),On(n,e,o,t),e.child;case 6:return n===null&&Of(e),null;case 13:return sx(n,e,t);case 4:return wp(e,e.stateNode.containerInfo),i=e.pendingProps,n===null?e.child=xo(e,null,i,t):On(n,e,i,t),e.child;case 11:return i=e.type,r=e.pendingProps,r=e.elementType===i?r:bi(i,r),C0(n,e,i,r,t);case 7:return On(n,e,e.pendingProps,t),e.child;case 8:return On(n,e,e.pendingProps.children,t),e.child;case 12:return On(n,e,e.pendingProps.children,t),e.child;case 10:e:{if(i=e.type._context,r=e.pendingProps,s=e.memoizedProps,o=r.value,Nt(ec,i._currentValue),i._currentValue=o,s!==null)if(Oi(s.value,o)){if(s.children===r.children&&!$n.current){e=vr(n,e,t);break e}}else for(s=e.child,s!==null&&(s.return=e);s!==null;){var a=s.dependencies;if(a!==null){o=s.child;for(var l=a.firstContext;l!==null;){if(l.context===i){if(s.tag===1){l=cr(-1,t&-t),l.tag=2;var u=s.updateQueue;if(u!==null){u=u.shared;var c=u.pending;c===null?l.next=l:(l.next=c.next,c.next=l),u.pending=l}}s.lanes|=t,l=s.alternate,l!==null&&(l.lanes|=t),Bf(s.return,t,e),a.lanes|=t;break}l=l.next}}else if(s.tag===10)o=s.type===e.type?null:s.child;else if(s.tag===18){if(o=s.return,o===null)throw Error(ve(341));o.lanes|=t,a=o.alternate,a!==null&&(a.lanes|=t),Bf(o,t,e),o=s.sibling}else o=s.child;if(o!==null)o.return=s;else for(o=s;o!==null;){if(o===e){o=null;break}if(s=o.sibling,s!==null){s.return=o.return,o=s;break}o=o.return}s=o}On(n,e,r.children,t),e=e.child}return e;case 9:return r=e.type,i=e.pendingProps.children,fo(e,t),r=vi(r),i=i(r),e.flags|=1,On(n,e,i,t),e.child;case 14:return i=e.type,r=bi(i,e.pendingProps),r=bi(i.type,r),R0(n,e,i,r,t);case 15:return tx(n,e,e.type,e.pendingProps,t);case 17:return i=e.type,r=e.pendingProps,r=e.elementType===i?r:bi(i,r),Ru(n,e),e.tag=1,Kn(i)?(n=!0,Ju(e)):n=!1,fo(e,t),Q_(e,i,r),zf(e,i,r,t),Vf(null,e,i,!0,n,t);case 19:return ox(n,e,t);case 22:return nx(n,e,t)}throw Error(ve(156,e.tag))};function Sx(n,e){return Kv(n,e)}function JS(n,e,t,i){this.tag=n,this.key=t,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.ref=null,this.pendingProps=e,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=i,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function pi(n,e,t,i){return new JS(n,e,t,i)}function Bp(n){return n=n.prototype,!(!n||!n.isReactComponent)}function QS(n){if(typeof n=="function")return Bp(n)?1:0;if(n!=null){if(n=n.$$typeof,n===ip)return 11;if(n===rp)return 14}return 2}function Yr(n,e){var t=n.alternate;return t===null?(t=pi(n.tag,e,n.key,n.mode),t.elementType=n.elementType,t.type=n.type,t.stateNode=n.stateNode,t.alternate=n,n.alternate=t):(t.pendingProps=e,t.type=n.type,t.flags=0,t.subtreeFlags=0,t.deletions=null),t.flags=n.flags&14680064,t.childLanes=n.childLanes,t.lanes=n.lanes,t.child=n.child,t.memoizedProps=n.memoizedProps,t.memoizedState=n.memoizedState,t.updateQueue=n.updateQueue,e=n.dependencies,t.dependencies=e===null?null:{lanes:e.lanes,firstContext:e.firstContext},t.sibling=n.sibling,t.index=n.index,t.ref=n.ref,t}function Nu(n,e,t,i,r,s){var o=2;if(i=n,typeof n=="function")Bp(n)&&(o=1);else if(typeof n=="string")o=5;else e:switch(n){case Js:return gs(t.children,r,s,e);case np:o=8,r|=8;break;case cf:return n=pi(12,t,e,r|2),n.elementType=cf,n.lanes=s,n;case hf:return n=pi(13,t,e,r),n.elementType=hf,n.lanes=s,n;case ff:return n=pi(19,t,e,r),n.elementType=ff,n.lanes=s,n;case Nv:return Dc(t,r,s,e);default:if(typeof n=="object"&&n!==null)switch(n.$$typeof){case Pv:o=10;break e;case Lv:o=9;break e;case ip:o=11;break e;case rp:o=14;break e;case Cr:o=16,i=null;break e}throw Error(ve(130,n==null?n:typeof n,""))}return e=pi(o,t,e,r),e.elementType=n,e.type=i,e.lanes=s,e}function gs(n,e,t,i){return n=pi(7,n,i,e),n.lanes=t,n}function Dc(n,e,t,i){return n=pi(22,n,i,e),n.elementType=Nv,n.lanes=t,n.stateNode={isHidden:!1},n}function mh(n,e,t){return n=pi(6,n,null,e),n.lanes=t,n}function gh(n,e,t){return e=pi(4,n.children!==null?n.children:[],n.key,e),e.lanes=t,e.stateNode={containerInfo:n.containerInfo,pendingChildren:null,implementation:n.implementation},e}function jS(n,e,t,i,r){this.tag=e,this.containerInfo=n,this.finishedWork=this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.pendingContext=this.context=null,this.callbackPriority=0,this.eventTimes=Zc(0),this.expirationTimes=Zc(-1),this.entangledLanes=this.finishedLanes=this.mutableReadLanes=this.expiredLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=Zc(0),this.identifierPrefix=i,this.onRecoverableError=r,this.mutableSourceEagerHydrationData=null}function kp(n,e,t,i,r,s,o,a,l){return n=new jS(n,e,t,a,l),e===1?(e=1,s===!0&&(e|=8)):e=0,s=pi(3,null,null,e),n.current=s,s.stateNode=n,s.memoizedState={element:i,isDehydrated:t,cache:null,transitions:null,pendingSuspenseBoundaries:null},Sp(s),n}function e1(n,e,t){var i=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:Zs,key:i==null?null:""+i,children:n,containerInfo:e,implementation:t}}function wx(n){if(!n)return $r;n=n._reactInternals;e:{if(Rs(n)!==n||n.tag!==1)throw Error(ve(170));var e=n;do{switch(e.tag){case 3:e=e.stateNode.context;break e;case 1:if(Kn(e.type)){e=e.stateNode.__reactInternalMemoizedMergedChildContext;break e}}e=e.return}while(e!==null);throw Error(ve(171))}if(n.tag===1){var t=n.type;if(Kn(t))return w_(n,t,e)}return e}function Ex(n,e,t,i,r,s,o,a,l){return n=kp(t,i,!0,n,r,s,o,a,l),n.context=wx(null),t=n.current,i=zn(),r=Xr(t),s=cr(i,r),s.callback=e??null,Vr(t,s,r),n.current.lanes=r,dl(n,r,i),Zn(n,i),n}function Ic(n,e,t,i){var r=e.current,s=zn(),o=Xr(r);return t=wx(t),e.context===null?e.context=t:e.pendingContext=t,e=cr(s,o),e.payload={element:n},i=i===void 0?null:i,i!==null&&(e.callback=i),n=Vr(r,e,o),n!==null&&(Fi(n,r,o,s),Au(n,r,o)),o}function cc(n){if(n=n.current,!n.child)return null;switch(n.child.tag){case 5:return n.child.stateNode;default:return n.child.stateNode}}function H0(n,e){if(n=n.memoizedState,n!==null&&n.dehydrated!==null){var t=n.retryLane;n.retryLane=t!==0&&t<e?t:e}}function zp(n,e){H0(n,e),(n=n.alternate)&&H0(n,e)}function t1(){return null}var Tx=typeof reportError=="function"?reportError:function(n){console.error(n)};function Hp(n){this._internalRoot=n}Uc.prototype.render=Hp.prototype.render=function(n){var e=this._internalRoot;if(e===null)throw Error(ve(409));Ic(n,e,null,null)};Uc.prototype.unmount=Hp.prototype.unmount=function(){var n=this._internalRoot;if(n!==null){this._internalRoot=null;var e=n.containerInfo;Es(function(){Ic(null,n,null,null)}),e[mr]=null}};function Uc(n){this._internalRoot=n}Uc.prototype.unstable_scheduleHydration=function(n){if(n){var e=n_();n={blockedOn:null,target:n,priority:e};for(var t=0;t<Dr.length&&e!==0&&e<Dr[t].priority;t++);Dr.splice(t,0,n),t===0&&r_(n)}};function Gp(n){return!(!n||n.nodeType!==1&&n.nodeType!==9&&n.nodeType!==11)}function Fc(n){return!(!n||n.nodeType!==1&&n.nodeType!==9&&n.nodeType!==11&&(n.nodeType!==8||n.nodeValue!==" react-mount-point-unstable "))}function G0(){}function n1(n,e,t,i,r){if(r){if(typeof i=="function"){var s=i;i=function(){var u=cc(o);s.call(u)}}var o=Ex(e,i,n,0,null,!1,!1,"",G0);return n._reactRootContainer=o,n[mr]=o.current,Ga(n.nodeType===8?n.parentNode:n),Es(),o}for(;r=n.lastChild;)n.removeChild(r);if(typeof i=="function"){var a=i;i=function(){var u=cc(l);a.call(u)}}var l=kp(n,0,!1,null,null,!1,!1,"",G0);return n._reactRootContainer=l,n[mr]=l.current,Ga(n.nodeType===8?n.parentNode:n),Es(function(){Ic(e,l,t,i)}),l}function Oc(n,e,t,i,r){var s=t._reactRootContainer;if(s){var o=s;if(typeof r=="function"){var a=r;r=function(){var l=cc(o);a.call(l)}}Ic(e,o,n,r)}else o=n1(t,e,n,r,i);return cc(o)}e_=function(n){switch(n.tag){case 3:var e=n.stateNode;if(e.current.memoizedState.isDehydrated){var t=ha(e.pendingLanes);t!==0&&(ap(e,t|1),Zn(e,Jt()),!(xt&6)&&(So=Jt()+500,Qr()))}break;case 13:Es(function(){var i=gr(n,1);if(i!==null){var r=zn();Fi(i,n,1,r)}}),zp(n,1)}};lp=function(n){if(n.tag===13){var e=gr(n,134217728);if(e!==null){var t=zn();Fi(e,n,134217728,t)}zp(n,134217728)}};t_=function(n){if(n.tag===13){var e=Xr(n),t=gr(n,e);if(t!==null){var i=zn();Fi(t,n,e,i)}zp(n,e)}};n_=function(){return Tt};i_=function(n,e){var t=Tt;try{return Tt=n,e()}finally{Tt=t}};Sf=function(n,e,t){switch(e){case"input":if(mf(n,t),e=t.name,t.type==="radio"&&e!=null){for(t=n;t.parentNode;)t=t.parentNode;for(t=t.querySelectorAll("input[name="+JSON.stringify(""+e)+'][type="radio"]'),e=0;e<t.length;e++){var i=t[e];if(i!==n&&i.form===n.form){var r=bc(i);if(!r)throw Error(ve(90));Iv(i),mf(i,r)}}}break;case"textarea":Fv(n,t);break;case"select":e=t.value,e!=null&&lo(n,!!t.multiple,e,!1)}};Vv=Up;Wv=Es;var i1={usingClientEntryPoint:!1,Events:[ml,to,bc,Hv,Gv,Up]},qo={findFiberByHostInstance:fs,bundleType:0,version:"18.3.1",rendererPackageName:"react-dom"},r1={bundleType:qo.bundleType,version:qo.version,rendererPackageName:qo.rendererPackageName,rendererConfig:qo.rendererConfig,overrideHookState:null,overrideHookStateDeletePath:null,overrideHookStateRenamePath:null,overrideProps:null,overridePropsDeletePath:null,overridePropsRenamePath:null,setErrorHandler:null,setSuspenseHandler:null,scheduleUpdate:null,currentDispatcherRef:xr.ReactCurrentDispatcher,findHostInstanceByFiber:function(n){return n=qv(n),n===null?null:n.stateNode},findFiberByHostInstance:qo.findFiberByHostInstance||t1,findHostInstancesForRefresh:null,scheduleRefresh:null,scheduleRoot:null,setRefreshHandler:null,getCurrentFiber:null,reconcilerVersion:"18.3.1-next-f1338f8080-20240426"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var Ol=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!Ol.isDisabled&&Ol.supportsFiber)try{wc=Ol.inject(r1),qi=Ol}catch{}}li.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=i1;li.createPortal=function(n,e){var t=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!Gp(e))throw Error(ve(200));return e1(n,e,null,t)};li.createRoot=function(n,e){if(!Gp(n))throw Error(ve(299));var t=!1,i="",r=Tx;return e!=null&&(e.unstable_strictMode===!0&&(t=!0),e.identifierPrefix!==void 0&&(i=e.identifierPrefix),e.onRecoverableError!==void 0&&(r=e.onRecoverableError)),e=kp(n,1,!1,null,null,t,!1,i,r),n[mr]=e.current,Ga(n.nodeType===8?n.parentNode:n),new Hp(e)};li.findDOMNode=function(n){if(n==null)return null;if(n.nodeType===1)return n;var e=n._reactInternals;if(e===void 0)throw typeof n.render=="function"?Error(ve(188)):(n=Object.keys(n).join(","),Error(ve(268,n)));return n=qv(e),n=n===null?null:n.stateNode,n};li.flushSync=function(n){return Es(n)};li.hydrate=function(n,e,t){if(!Fc(e))throw Error(ve(200));return Oc(null,n,e,!0,t)};li.hydrateRoot=function(n,e,t){if(!Gp(n))throw Error(ve(405));var i=t!=null&&t.hydratedSources||null,r=!1,s="",o=Tx;if(t!=null&&(t.unstable_strictMode===!0&&(r=!0),t.identifierPrefix!==void 0&&(s=t.identifierPrefix),t.onRecoverableError!==void 0&&(o=t.onRecoverableError)),e=Ex(e,null,n,1,t??null,r,!1,s,o),n[mr]=e.current,Ga(n),i)for(n=0;n<i.length;n++)t=i[n],r=t._getVersion,r=r(t._source),e.mutableSourceEagerHydrationData==null?e.mutableSourceEagerHydrationData=[t,r]:e.mutableSourceEagerHydrationData.push(t,r);return new Uc(e)};li.render=function(n,e,t){if(!Fc(e))throw Error(ve(200));return Oc(null,n,e,!1,t)};li.unmountComponentAtNode=function(n){if(!Fc(n))throw Error(ve(40));return n._reactRootContainer?(Es(function(){Oc(null,null,n,!1,function(){n._reactRootContainer=null,n[mr]=null})}),!0):!1};li.unstable_batchedUpdates=Up;li.unstable_renderSubtreeIntoContainer=function(n,e,t,i){if(!Fc(t))throw Error(ve(200));if(n==null||n._reactInternals===void 0)throw Error(ve(38));return Oc(n,e,t,!1,i)};li.version="18.3.1-next-f1338f8080-20240426";function Ax(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(Ax)}catch(n){console.error(n)}}Ax(),Av.exports=li;var s1=Av.exports,bx,V0=s1;bx=V0.createRoot,V0.hydrateRoot;/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Vp="187",o1=0,W0=1,a1=2,Du=1,Cx=2,da=3,Ts=0,Rn=1,rn=2,vs=0,ba=1,Ja=2,X0=3,Y0=4,l1=5,Ks=100,u1=101,c1=102,h1=103,f1=104,d1=200,p1=201,m1=202,g1=203,Rx=204,Px=205,v1=206,_1=207,x1=208,y1=209,M1=210,S1=211,w1=212,E1=213,T1=214,td=0,nd=1,id=2,Qa=3,rd=4,sd=5,od=6,ad=7,Bc=0,A1=1,b1=2,hr=0,Wp=1,Xp=2,Yp=3,kc=4,qp=5,$p=6,Kp=7,Lx=300,wo=301,ja=302,vh=303,_h=304,el=1e3,Li=1001,ld=1002,gn=1003,C1=1004,Bl=1005,Cn=1006,xh=1007,Or=1008,ni=1009,Nx=1010,Dx=1011,tl=1012,Zp=1013,Ki=1014,Ni=1015,Hn=1016,Jp=1017,Qp=1018,Eo=1020,Ix=35902,Ux=35899,Fx=1021,Ox=1022,Di=1023,Kr=1026,Br=1027,jp=1028,em=1029,As=1030,tm=1031,nm=1033,Iu=33776,Uu=33777,Fu=33778,Ou=33779,ud=35840,cd=35841,hd=35842,fd=35843,dd=36196,pd=37492,md=37496,gd=37488,vd=37489,hc=37490,_d=37491,xd=37808,yd=37809,Md=37810,Sd=37811,wd=37812,Ed=37813,Td=37814,Ad=37815,bd=37816,Cd=37817,Rd=37818,Pd=37819,Ld=37820,Nd=37821,Dd=36492,Id=36494,Ud=36495,Fd=36283,Od=36284,fc=36285,Bd=36286,R1=3200,To=0,P1=1,ar="",Bn="srgb",dc="srgb-linear",pc="linear",wt="srgb",yh=7680,L1=519,N1=512,D1=513,I1=514,Bx=515,U1=516,F1=517,kx=518,zx=519,O1=35044,q0="300 es",Ii=2e3,nl=2001;function B1(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function mc(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function k1(){const n=mc("canvas");return n.style.display="block",n}const $0={};function K0(...n){const e="THREE."+n.shift();console.log(e,...n)}function Hx(n){const e=n[0];if(typeof e=="string"&&e.startsWith("TSL:")){const t=n[1];t&&t.isStackTrace?n[0]+=" "+t.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function Ze(...n){n=Hx(n);const e="THREE."+n.shift();{const t=n[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...n)}}function St(...n){n=Hx(n);const e="THREE."+n.shift();{const t=n[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...n)}}function Bu(...n){const e=n.join(" ");e in $0||($0[e]=!0,Ze(...n))}function z1(n,e,t){return new Promise(function(i,r){function s(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:r();break;case n.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:i()}}setTimeout(s,t)})}const H1={[td]:td,[id]:od,[rd]:rd,[Qa]:sd,[nd]:nd,[od]:id,[ad]:ad,[sd]:Qa};class Ps{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){const i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){const i=this._listeners;if(i===void 0)return;const r=i[e];if(r!==void 0){const s=r.indexOf(t);s!==-1&&r.splice(s,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const i=t[e.type];if(i!==void 0){e.target=this;const r=i.slice(0);for(let s=0,o=r.length;s<o;s++)r[s].call(this,e);e.target=null}}}const Tn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Mh=Math.PI/180,kd=180/Math.PI;function Uo(){const n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Tn[n&255]+Tn[n>>8&255]+Tn[n>>16&255]+Tn[n>>24&255]+"-"+Tn[e&255]+Tn[e>>8&255]+"-"+Tn[e>>16&15|64]+Tn[e>>24&255]+"-"+Tn[t&63|128]+Tn[t>>8&255]+"-"+Tn[t>>16&255]+Tn[t>>24&255]+Tn[i&255]+Tn[i>>8&255]+Tn[i>>16&255]+Tn[i>>24&255]).toLowerCase()}function ct(n,e,t){return Math.max(e,Math.min(t,n))}function G1(n,e){return(n%e+e)%e}function Sh(n,e,t){return(1-t)*n+t*e}function V1(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function im(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function W1(n,e){if(e.constructor===Float32Array)return n;const t=im(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/t,-1)}function X1(n,e){if(e.constructor===Float32Array)return n;const t=im(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*t)}const Em=class Em{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,i=this.y,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6],this.y=r[1]*t+r[4]*i+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=ct(this.x,e.x,t.x),this.y=ct(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=ct(this.x,e,t),this.y=ct(this.y,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(ct(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(ct(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const i=Math.cos(t),r=Math.sin(t),s=this.x-e.x,o=this.y-e.y;return this.x=s*i-o*r+e.x,this.y=s*r+o*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Em.prototype.isVector2=!0;let Ee=Em;class Vn{constructor(e=0,t=0,i=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=r}static slerpFlat(e,t,i,r,s,o,a){let l=i[r+0],u=i[r+1],c=i[r+2],h=i[r+3],f=s[o+0],d=s[o+1],m=s[o+2],M=s[o+3];if(h!==M||l!==f||u!==d||c!==m){let v=l*f+u*d+c*m+h*M;v<0&&(f=-f,d=-d,m=-m,M=-M,v=-v);let p=1-a;if(v<.9995){const g=Math.acos(v),_=Math.sin(g);p=Math.sin(p*g)/_,a=Math.sin(a*g)/_,l=l*p+f*a,u=u*p+d*a,c=c*p+m*a,h=h*p+M*a}else{l=l*p+f*a,u=u*p+d*a,c=c*p+m*a,h=h*p+M*a;const g=1/Math.sqrt(l*l+u*u+c*c+h*h);l*=g,u*=g,c*=g,h*=g}}e[t]=l,e[t+1]=u,e[t+2]=c,e[t+3]=h}static multiplyQuaternionsFlat(e,t,i,r,s,o){const a=i[r],l=i[r+1],u=i[r+2],c=i[r+3],h=s[o],f=s[o+1],d=s[o+2],m=s[o+3];return e[t]=a*m+c*h+l*d-u*f,e[t+1]=l*m+c*f+u*h-a*d,e[t+2]=u*m+c*d+a*f-l*h,e[t+3]=c*m-a*h-l*f-u*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,r){return this._x=e,this._y=t,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const i=e._x,r=e._y,s=e._z,o=e._order,a=Math.cos,l=Math.sin,u=a(i/2),c=a(r/2),h=a(s/2),f=l(i/2),d=l(r/2),m=l(s/2);switch(o){case"XYZ":this._x=f*c*h+u*d*m,this._y=u*d*h-f*c*m,this._z=u*c*m+f*d*h,this._w=u*c*h-f*d*m;break;case"YXZ":this._x=f*c*h+u*d*m,this._y=u*d*h-f*c*m,this._z=u*c*m-f*d*h,this._w=u*c*h+f*d*m;break;case"ZXY":this._x=f*c*h-u*d*m,this._y=u*d*h+f*c*m,this._z=u*c*m+f*d*h,this._w=u*c*h-f*d*m;break;case"ZYX":this._x=f*c*h-u*d*m,this._y=u*d*h+f*c*m,this._z=u*c*m-f*d*h,this._w=u*c*h+f*d*m;break;case"YZX":this._x=f*c*h+u*d*m,this._y=u*d*h+f*c*m,this._z=u*c*m-f*d*h,this._w=u*c*h-f*d*m;break;case"XZY":this._x=f*c*h-u*d*m,this._y=u*d*h-f*c*m,this._z=u*c*m+f*d*h,this._w=u*c*h+f*d*m;break;default:Ze("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const i=t/2,r=Math.sin(i);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,i=t[0],r=t[4],s=t[8],o=t[1],a=t[5],l=t[9],u=t[2],c=t[6],h=t[10],f=i+a+h;if(f>0){const d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(c-l)*d,this._y=(s-u)*d,this._z=(o-r)*d}else if(i>a&&i>h){const d=2*Math.sqrt(1+i-a-h);this._w=(c-l)/d,this._x=.25*d,this._y=(r+o)/d,this._z=(s+u)/d}else if(a>h){const d=2*Math.sqrt(1+a-i-h);this._w=(s-u)/d,this._x=(r+o)/d,this._y=.25*d,this._z=(l+c)/d}else{const d=2*Math.sqrt(1+h-i-a);this._w=(o-r)/d,this._x=(s+u)/d,this._y=(l+c)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(ct(this.dot(e),-1,1)))}rotateTowards(e,t){const i=this.angleTo(e);if(i===0)return this;const r=Math.min(1,t/i);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const i=e._x,r=e._y,s=e._z,o=e._w,a=t._x,l=t._y,u=t._z,c=t._w;return this._x=i*c+o*a+r*u-s*l,this._y=r*c+o*l+s*a-i*u,this._z=s*c+o*u+i*l-r*a,this._w=o*c-i*a-r*l-s*u,this._onChangeCallback(),this}slerp(e,t){let i=e._x,r=e._y,s=e._z,o=e._w,a=this.dot(e);a<0&&(i=-i,r=-r,s=-s,o=-o,a=-a);let l=1-t;if(a<.9995){const u=Math.acos(a),c=Math.sin(u);l=Math.sin(l*u)/c,t=Math.sin(t*u)/c,this._x=this._x*l+i*t,this._y=this._y*l+r*t,this._z=this._z*l+s*t,this._w=this._w*l+o*t,this._onChangeCallback()}else this._x=this._x*l+i*t,this._y=this._y*l+r*t,this._z=this._z*l+s*t,this._w=this._w*l+o*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}const Tm=class Tm{constructor(e=0,t=0,i=0){this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Z0.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Z0.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6]*r,this.y=s[1]*t+s[4]*i+s[7]*r,this.z=s[2]*t+s[5]*i+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,i=this.y,r=this.z,s=e.elements,o=1/(s[3]*t+s[7]*i+s[11]*r+s[15]);return this.x=(s[0]*t+s[4]*i+s[8]*r+s[12])*o,this.y=(s[1]*t+s[5]*i+s[9]*r+s[13])*o,this.z=(s[2]*t+s[6]*i+s[10]*r+s[14])*o,this}applyQuaternion(e){const t=this.x,i=this.y,r=this.z,s=e.x,o=e.y,a=e.z,l=e.w,u=2*(o*r-a*i),c=2*(a*t-s*r),h=2*(s*i-o*t);return this.x=t+l*u+o*h-a*c,this.y=i+l*c+a*u-s*h,this.z=r+l*h+s*c-o*u,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[4]*i+s[8]*r,this.y=s[1]*t+s[5]*i+s[9]*r,this.z=s[2]*t+s[6]*i+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=ct(this.x,e.x,t.x),this.y=ct(this.y,e.y,t.y),this.z=ct(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=ct(this.x,e,t),this.y=ct(this.y,e,t),this.z=ct(this.z,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(ct(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const i=e.x,r=e.y,s=e.z,o=t.x,a=t.y,l=t.z;return this.x=r*l-s*a,this.y=s*o-i*l,this.z=i*a-r*o,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return wh.copy(this).projectOnVector(e),this.sub(wh)}reflect(e){return this.sub(wh.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(ct(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y,r=this.z-e.z;return t*t+i*i+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){const r=Math.sin(t)*e;return this.x=r*Math.sin(i),this.y=Math.cos(t)*e,this.z=r*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Tm.prototype.isVector3=!0;let P=Tm;const wh=new P,Z0=new Vn,Am=class Am{constructor(e,t,i,r,s,o,a,l,u){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,o,a,l,u)}set(e,t,i,r,s,o,a,l,u){const c=this.elements;return c[0]=e,c[1]=r,c[2]=a,c[3]=t,c[4]=s,c[5]=l,c[6]=i,c[7]=o,c[8]=u,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,r=t.elements,s=this.elements,o=i[0],a=i[3],l=i[6],u=i[1],c=i[4],h=i[7],f=i[2],d=i[5],m=i[8],M=r[0],v=r[3],p=r[6],g=r[1],_=r[4],y=r[7],E=r[2],w=r[5],x=r[8];return s[0]=o*M+a*g+l*E,s[3]=o*v+a*_+l*w,s[6]=o*p+a*y+l*x,s[1]=u*M+c*g+h*E,s[4]=u*v+c*_+h*w,s[7]=u*p+c*y+h*x,s[2]=f*M+d*g+m*E,s[5]=f*v+d*_+m*w,s[8]=f*p+d*y+m*x,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],u=e[7],c=e[8];return t*o*c-t*a*u-i*s*c+i*a*l+r*s*u-r*o*l}invert(){const e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],u=e[7],c=e[8],h=c*o-a*u,f=a*l-c*s,d=u*s-o*l,m=t*h+i*f+r*d;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);const M=1/m;return e[0]=h*M,e[1]=(r*u-c*i)*M,e[2]=(a*i-r*o)*M,e[3]=f*M,e[4]=(c*t-r*l)*M,e[5]=(r*s-a*t)*M,e[6]=d*M,e[7]=(i*l-u*t)*M,e[8]=(o*t-i*s)*M,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,r,s,o,a){const l=Math.cos(s),u=Math.sin(s);return this.set(i*l,i*u,-i*(l*o+u*a)+o+e,-r*u,r*l,-r*(-u*o+l*a)+a+t,0,0,1),this}scale(e,t){return Bu("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Eh.makeScale(e,t)),this}rotate(e){return Bu("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Eh.makeRotation(-e)),this}translate(e,t){return Bu("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Eh.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,i=e.elements;for(let r=0;r<9;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}};Am.prototype.isMatrix3=!0;let nt=Am;const Eh=new nt,J0=new nt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Q0=new nt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Y1(){const n={enabled:!0,workingColorSpace:dc,spaces:{},convert:function(r,s,o){return this.enabled===!1||s===o||!s||!o||(this.spaces[s].transfer===wt&&(r.r=fr(r.r),r.g=fr(r.g),r.b=fr(r.b)),this.spaces[s].primaries!==this.spaces[o].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===wt&&(r.r=mo(r.r),r.g=mo(r.g),r.b=mo(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===ar?pc:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,o){return r.copy(this.spaces[o].fromXYZ).multiply(this.spaces[s].toXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[dc]:{primaries:e,whitePoint:i,transfer:pc,toXYZ:J0,fromXYZ:Q0,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Bn},outputColorSpaceConfig:{drawingBufferColorSpace:Bn}},[Bn]:{primaries:e,whitePoint:i,transfer:wt,toXYZ:J0,fromXYZ:Q0,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Bn}}}),n}const mt=Y1();function fr(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function mo(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}let Is;class q1{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{Is===void 0&&(Is=mc("canvas")),Is.width=e.width,Is.height=e.height;const r=Is.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),i=Is}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=mc("canvas");t.width=e.width,t.height=e.height;const i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);const r=i.getImageData(0,0,e.width,e.height),s=r.data;for(let o=0;o<s.length;o++)s[o]=fr(s[o]/255)*255;return i.putImageData(r,0,0),t}else if(e.data){const t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(fr(t[i]/255)*255):t[i]=fr(t[i]);return{data:t,width:e.width,height:e.height}}else return Ze("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let $1=0;class rm{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:$1++}),this.uuid=Uo(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let o=0,a=r.length;o<a;o++)r[o].isDataTexture?s.push(Th(r[o].image)):s.push(Th(r[o]))}else s=Th(r);i.url=s}return t||(e.images[this.uuid]=i),i}}function Th(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?q1.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(Ze("Texture: Unable to serialize Texture."),{})}let K1=0;const Ah=new P;class Pn extends Ps{constructor(e=Pn.DEFAULT_IMAGE,t=Pn.DEFAULT_MAPPING,i=Li,r=Li,s=Cn,o=Or,a=Di,l=ni,u=Pn.DEFAULT_ANISOTROPY,c=ar){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:K1++}),this.uuid=Uo(),this.name="",this.source=new rm(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=r,this.magFilter=s,this.minFilter=o,this.anisotropy=u,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Ee(0,0),this.repeat=new Ee(1,1),this.center=new Ee(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new nt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=c,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Ah).x}get height(){return this.source.getSize(Ah).y}get depth(){return this.source.getSize(Ah).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const t in e){const i=e[t];if(i===void 0){Ze(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}const r=this[t];if(r===void 0){Ze(`Texture.setValues(): property '${t}' does not exist.`);continue}r&&i&&r.isVector2&&i.isVector2||r&&i&&r.isVector3&&i.isVector3||r&&i&&r.isMatrix3&&i.isMatrix3?r.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Lx)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case el:e.x=e.x-Math.floor(e.x);break;case Li:e.x=e.x<0?0:1;break;case ld:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case el:e.y=e.y-Math.floor(e.y);break;case Li:e.y=e.y<0?0:1;break;case ld:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Pn.DEFAULT_IMAGE=null;Pn.DEFAULT_MAPPING=Lx;Pn.DEFAULT_ANISOTROPY=1;const bm=class bm{constructor(e=0,t=0,i=0,r=1){this.x=e,this.y=t,this.z=i,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,r){return this.x=e,this.y=t,this.z=i,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,i=this.y,r=this.z,s=this.w,o=e.elements;return this.x=o[0]*t+o[4]*i+o[8]*r+o[12]*s,this.y=o[1]*t+o[5]*i+o[9]*r+o[13]*s,this.z=o[2]*t+o[6]*i+o[10]*r+o[14]*s,this.w=o[3]*t+o[7]*i+o[11]*r+o[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,r,s;const l=e.elements,u=l[0],c=l[4],h=l[8],f=l[1],d=l[5],m=l[9],M=l[2],v=l[6],p=l[10];if(Math.abs(c-f)<.01&&Math.abs(h-M)<.01&&Math.abs(m-v)<.01){if(Math.abs(c+f)<.1&&Math.abs(h+M)<.1&&Math.abs(m+v)<.1&&Math.abs(u+d+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const _=(u+1)/2,y=(d+1)/2,E=(p+1)/2,w=(c+f)/4,x=(h+M)/4,S=(m+v)/4;return _>y&&_>E?_<.01?(i=0,r=.707106781,s=.707106781):(i=Math.sqrt(_),r=w/i,s=x/i):y>E?y<.01?(i=.707106781,r=0,s=.707106781):(r=Math.sqrt(y),i=w/r,s=S/r):E<.01?(i=.707106781,r=.707106781,s=0):(s=Math.sqrt(E),i=x/s,r=S/s),this.set(i,r,s,t),this}let g=Math.sqrt((v-m)*(v-m)+(h-M)*(h-M)+(f-c)*(f-c));return Math.abs(g)<.001&&(g=1),this.x=(v-m)/g,this.y=(h-M)/g,this.z=(f-c)/g,this.w=Math.acos((u+d+p-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=ct(this.x,e.x,t.x),this.y=ct(this.y,e.y,t.y),this.z=ct(this.z,e.z,t.z),this.w=ct(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=ct(this.x,e,t),this.y=ct(this.y,e,t),this.z=ct(this.z,e,t),this.w=ct(this.w,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(ct(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};bm.prototype.isVector4=!0;let Ht=bm;class Z1 extends Ps{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Cn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new Ht(0,0,e,t),this.scissorTest=!1,this.viewport=new Ht(0,0,e,t),this.textures=[];const r=i.count;for(let s=0;s<r;s++)this.textures[s]=new Pn({width:e,height:t,depth:i.depth}),this.textures[s].isRenderTargetTexture=!0,this.textures[s].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){const t={minFilter:Cn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=i,this.textures[r].isData3DTexture!==!0&&(this.textures[r].isArrayTexture=this.textures[r].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const r=Object.assign({},e.textures[t].image);this.textures[t].source=new rm(r)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){const t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Gn extends Z1{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}}class Gx extends Pn{constructor(e=null,t=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=gn,this.minFilter=gn,this.wrapR=Li,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class J1 extends Pn{constructor(e=null,t=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=gn,this.minFilter=gn,this.wrapR=Li,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}}const Mc=class Mc{constructor(e,t,i,r,s,o,a,l,u,c,h,f,d,m,M,v){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,o,a,l,u,c,h,f,d,m,M,v)}set(e,t,i,r,s,o,a,l,u,c,h,f,d,m,M,v){const p=this.elements;return p[0]=e,p[4]=t,p[8]=i,p[12]=r,p[1]=s,p[5]=o,p[9]=a,p[13]=l,p[2]=u,p[6]=c,p[10]=h,p[14]=f,p[3]=d,p[7]=m,p[11]=M,p[15]=v,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Mc().fromArray(this.elements)}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){const t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();const t=this.elements,i=e.elements,r=1/Us.setFromMatrixColumn(e,0).length(),s=1/Us.setFromMatrixColumn(e,1).length(),o=1/Us.setFromMatrixColumn(e,2).length();return t[0]=i[0]*r,t[1]=i[1]*r,t[2]=i[2]*r,t[3]=0,t[4]=i[4]*s,t[5]=i[5]*s,t[6]=i[6]*s,t[7]=0,t[8]=i[8]*o,t[9]=i[9]*o,t[10]=i[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,i=e.x,r=e.y,s=e.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(r),u=Math.sin(r),c=Math.cos(s),h=Math.sin(s);if(e.order==="XYZ"){const f=o*c,d=o*h,m=a*c,M=a*h;t[0]=l*c,t[4]=-l*h,t[8]=u,t[1]=d+m*u,t[5]=f-M*u,t[9]=-a*l,t[2]=M-f*u,t[6]=m+d*u,t[10]=o*l}else if(e.order==="YXZ"){const f=l*c,d=l*h,m=u*c,M=u*h;t[0]=f+M*a,t[4]=m*a-d,t[8]=o*u,t[1]=o*h,t[5]=o*c,t[9]=-a,t[2]=d*a-m,t[6]=M+f*a,t[10]=o*l}else if(e.order==="ZXY"){const f=l*c,d=l*h,m=u*c,M=u*h;t[0]=f-M*a,t[4]=-o*h,t[8]=m+d*a,t[1]=d+m*a,t[5]=o*c,t[9]=M-f*a,t[2]=-o*u,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){const f=o*c,d=o*h,m=a*c,M=a*h;t[0]=l*c,t[4]=m*u-d,t[8]=f*u+M,t[1]=l*h,t[5]=M*u+f,t[9]=d*u-m,t[2]=-u,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){const f=o*l,d=o*u,m=a*l,M=a*u;t[0]=l*c,t[4]=M-f*h,t[8]=m*h+d,t[1]=h,t[5]=o*c,t[9]=-a*c,t[2]=-u*c,t[6]=d*h+m,t[10]=f-M*h}else if(e.order==="XZY"){const f=o*l,d=o*u,m=a*l,M=a*u;t[0]=l*c,t[4]=-h,t[8]=u*c,t[1]=f*h+M,t[5]=o*c,t[9]=d*h-m,t[2]=m*h-d,t[6]=a*c,t[10]=M*h+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Q1,e,j1)}lookAt(e,t,i){const r=this.elements;return Qn.subVectors(e,t),Qn.lengthSq()===0&&(Qn.z=1),Qn.normalize(),Sr.crossVectors(i,Qn),Sr.lengthSq()===0&&(Math.abs(i.z)===1?Qn.x+=1e-4:Qn.z+=1e-4,Qn.normalize(),Sr.crossVectors(i,Qn)),Sr.normalize(),kl.crossVectors(Qn,Sr),r[0]=Sr.x,r[4]=kl.x,r[8]=Qn.x,r[1]=Sr.y,r[5]=kl.y,r[9]=Qn.y,r[2]=Sr.z,r[6]=kl.z,r[10]=Qn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,r=t.elements,s=this.elements,o=i[0],a=i[4],l=i[8],u=i[12],c=i[1],h=i[5],f=i[9],d=i[13],m=i[2],M=i[6],v=i[10],p=i[14],g=i[3],_=i[7],y=i[11],E=i[15],w=r[0],x=r[4],S=r[8],R=r[12],b=r[1],D=r[5],H=r[9],X=r[13],L=r[2],U=r[6],k=r[10],I=r[14],F=r[3],N=r[7],W=r[11],Z=r[15];return s[0]=o*w+a*b+l*L+u*F,s[4]=o*x+a*D+l*U+u*N,s[8]=o*S+a*H+l*k+u*W,s[12]=o*R+a*X+l*I+u*Z,s[1]=c*w+h*b+f*L+d*F,s[5]=c*x+h*D+f*U+d*N,s[9]=c*S+h*H+f*k+d*W,s[13]=c*R+h*X+f*I+d*Z,s[2]=m*w+M*b+v*L+p*F,s[6]=m*x+M*D+v*U+p*N,s[10]=m*S+M*H+v*k+p*W,s[14]=m*R+M*X+v*I+p*Z,s[3]=g*w+_*b+y*L+E*F,s[7]=g*x+_*D+y*U+E*N,s[11]=g*S+_*H+y*k+E*W,s[15]=g*R+_*X+y*I+E*Z,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[4],r=e[8],s=e[12],o=e[1],a=e[5],l=e[9],u=e[13],c=e[2],h=e[6],f=e[10],d=e[14],m=e[3],M=e[7],v=e[11],p=e[15],g=l*d-u*f,_=a*d-u*h,y=a*f-l*h,E=o*d-u*c,w=o*f-l*c,x=o*h-a*c;return t*(M*g-v*_+p*y)-i*(m*g-v*E+p*w)+r*(m*_-M*E+p*x)-s*(m*y-M*w+v*x)}determinantAffine(){const e=this.elements,t=e[0],i=e[4],r=e[8],s=e[1],o=e[5],a=e[9],l=e[2],u=e[6],c=e[10];return t*(o*c-a*u)-i*(s*c-a*l)+r*(s*u-o*l)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){const r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=i),this}invert(){const e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],u=e[7],c=e[8],h=e[9],f=e[10],d=e[11],m=e[12],M=e[13],v=e[14],p=e[15],g=t*a-i*o,_=t*l-r*o,y=t*u-s*o,E=i*l-r*a,w=i*u-s*a,x=r*u-s*l,S=c*M-h*m,R=c*v-f*m,b=c*p-d*m,D=h*v-f*M,H=h*p-d*M,X=f*p-d*v,L=g*X-_*H+y*D+E*b-w*R+x*S;if(L===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const U=1/L;return e[0]=(a*X-l*H+u*D)*U,e[1]=(r*H-i*X-s*D)*U,e[2]=(M*x-v*w+p*E)*U,e[3]=(f*w-h*x-d*E)*U,e[4]=(l*b-o*X-u*R)*U,e[5]=(t*X-r*b+s*R)*U,e[6]=(v*y-m*x-p*_)*U,e[7]=(c*x-f*y+d*_)*U,e[8]=(o*H-a*b+u*S)*U,e[9]=(i*b-t*H-s*S)*U,e[10]=(m*w-M*y+p*g)*U,e[11]=(h*y-c*w-d*g)*U,e[12]=(a*R-o*D-l*S)*U,e[13]=(t*D-i*R+r*S)*U,e[14]=(M*_-m*E-v*g)*U,e[15]=(c*E-h*_+f*g)*U,this}scale(e){const t=this.elements,i=e.x,r=e.y,s=e.z;return t[0]*=i,t[4]*=r,t[8]*=s,t[1]*=i,t[5]*=r,t[9]*=s,t[2]*=i,t[6]*=r,t[10]*=s,t[3]*=i,t[7]*=r,t[11]*=s,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,r))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const i=Math.cos(t),r=Math.sin(t),s=1-i,o=e.x,a=e.y,l=e.z,u=s*o,c=s*a;return this.set(u*o+i,u*a-r*l,u*l+r*a,0,u*a+r*l,c*a+i,c*l-r*o,0,u*l-r*a,c*l+r*o,s*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,r,s,o){return this.set(1,i,s,0,e,1,o,0,t,r,1,0,0,0,0,1),this}compose(e,t,i){const r=this.elements,s=t._x,o=t._y,a=t._z,l=t._w,u=s+s,c=o+o,h=a+a,f=s*u,d=s*c,m=s*h,M=o*c,v=o*h,p=a*h,g=l*u,_=l*c,y=l*h,E=i.x,w=i.y,x=i.z;return r[0]=(1-(M+p))*E,r[1]=(d+y)*E,r[2]=(m-_)*E,r[3]=0,r[4]=(d-y)*w,r[5]=(1-(f+p))*w,r[6]=(v+g)*w,r[7]=0,r[8]=(m+_)*x,r[9]=(v-g)*x,r[10]=(1-(f+M))*x,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,i){const r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];const s=this.determinantAffine();if(s===0)return i.set(1,1,1),t.identity(),this;let o=Us.set(r[0],r[1],r[2]).length();const a=Us.set(r[4],r[5],r[6]).length(),l=Us.set(r[8],r[9],r[10]).length();s<0&&(o=-o),Ei.copy(this);const u=1/o,c=1/a,h=1/l;return Ei.elements[0]*=u,Ei.elements[1]*=u,Ei.elements[2]*=u,Ei.elements[4]*=c,Ei.elements[5]*=c,Ei.elements[6]*=c,Ei.elements[8]*=h,Ei.elements[9]*=h,Ei.elements[10]*=h,t.setFromRotationMatrix(Ei),i.x=o,i.y=a,i.z=l,this}makePerspective(e,t,i,r,s,o,a=Ii,l=!1){const u=this.elements,c=2*s/(t-e),h=2*s/(i-r),f=(t+e)/(t-e),d=(i+r)/(i-r);let m,M;if(l)m=s/(o-s),M=o*s/(o-s);else if(a===Ii)m=-(o+s)/(o-s),M=-2*o*s/(o-s);else if(a===nl)m=-o/(o-s),M=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return u[0]=c,u[4]=0,u[8]=f,u[12]=0,u[1]=0,u[5]=h,u[9]=d,u[13]=0,u[2]=0,u[6]=0,u[10]=m,u[14]=M,u[3]=0,u[7]=0,u[11]=-1,u[15]=0,this}makeOrthographic(e,t,i,r,s,o,a=Ii,l=!1){const u=this.elements,c=2/(t-e),h=2/(i-r),f=-(t+e)/(t-e),d=-(i+r)/(i-r);let m,M;if(l)m=1/(o-s),M=o/(o-s);else if(a===Ii)m=-2/(o-s),M=-(o+s)/(o-s);else if(a===nl)m=-1/(o-s),M=-s/(o-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return u[0]=c,u[4]=0,u[8]=0,u[12]=f,u[1]=0,u[5]=h,u[9]=0,u[13]=d,u[2]=0,u[6]=0,u[10]=m,u[14]=M,u[3]=0,u[7]=0,u[11]=0,u[15]=1,this}equals(e){const t=this.elements,i=e.elements;for(let r=0;r<16;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}};Mc.prototype.isMatrix4=!0;let ht=Mc;const Us=new P,Ei=new ht,Q1=new P(0,0,0),j1=new P(1,1,1),Sr=new P,kl=new P,Qn=new P,j0=new ht,eg=new Vn;class xi{constructor(e=0,t=0,i=0,r=xi.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,r=this._order){return this._x=e,this._y=t,this._z=i,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){const r=e.elements,s=r[0],o=r[4],a=r[8],l=r[1],u=r[5],c=r[9],h=r[2],f=r[6],d=r[10];switch(t){case"XYZ":this._y=Math.asin(ct(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-c,d),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(f,u),this._z=0);break;case"YXZ":this._x=Math.asin(-ct(c,-1,1)),Math.abs(c)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(l,u)):(this._y=Math.atan2(-h,s),this._z=0);break;case"ZXY":this._x=Math.asin(ct(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-h,d),this._z=Math.atan2(-o,u)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-ct(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-o,u));break;case"YZX":this._z=Math.asin(ct(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-c,u),this._y=Math.atan2(-h,s)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-ct(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,u),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-c,d),this._y=0);break;default:Ze("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return j0.makeRotationFromQuaternion(e),this.setFromRotationMatrix(j0,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return eg.setFromEuler(this),this.setFromQuaternion(eg,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}xi.DEFAULT_ORDER="XYZ";class Vx{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let ew=0;const tg=new P,Fs=new Vn,ji=new ht,zl=new P,$o=new P,tw=new P,nw=new Vn,ng=new P(1,0,0),ig=new P(0,1,0),rg=new P(0,0,1),sg={type:"added"},iw={type:"removed"},Os={type:"childadded",child:null},bh={type:"childremoved",child:null};class on extends Ps{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:ew++}),this.uuid=Uo(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=on.DEFAULT_UP.clone();const e=new P,t=new xi,i=new Vn,r=new P(1,1,1);function s(){i.setFromEuler(t,!1)}function o(){t.setFromQuaternion(i,void 0,!1)}t._onChange(s),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new ht},normalMatrix:{value:new nt}}),this.matrix=new ht,this.matrixWorld=new ht,this.matrixAutoUpdate=on.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=on.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Vx,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Fs.setFromAxisAngle(e,t),this.quaternion.multiply(Fs),this}rotateOnWorldAxis(e,t){return Fs.setFromAxisAngle(e,t),this.quaternion.premultiply(Fs),this}rotateX(e){return this.rotateOnAxis(ng,e)}rotateY(e){return this.rotateOnAxis(ig,e)}rotateZ(e){return this.rotateOnAxis(rg,e)}translateOnAxis(e,t){return tg.copy(e).applyQuaternion(this.quaternion),this.position.add(tg.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(ng,e)}translateY(e){return this.translateOnAxis(ig,e)}translateZ(e){return this.translateOnAxis(rg,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(ji.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?zl.copy(e):zl.set(e,t,i);const r=this.parent;this.updateWorldMatrix(!0,!1),$o.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ji.lookAt($o,zl,this.up):ji.lookAt(zl,$o,this.up),this.quaternion.setFromRotationMatrix(ji),r&&(ji.extractRotation(r.matrixWorld),Fs.setFromRotationMatrix(ji),this.quaternion.premultiply(Fs.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(St("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(sg),Os.child=e,this.dispatchEvent(Os),Os.child=null):St("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(iw),bh.child=e,this.dispatchEvent(bh),bh.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),ji.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),ji.multiply(e.parent.matrixWorld)),e.applyMatrix4(ji),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(sg),Os.child=e,this.dispatchEvent(Os),Os.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,r=this.children.length;i<r;i++){const o=this.children[i].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);const r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose($o,e,tw),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose($o,nw,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);const t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const e=this.pivot;if(e!==null){const t=e.x,i=e.y,r=e.z,s=this.matrix.elements;s[12]+=t-s[0]*t-s[4]*i-s[8]*r,s[13]+=i-s[1]*t-s[5]*i-s[9]*r,s[14]+=r-s[2]*t-s[6]*i-s[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t,i=!1){const r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),t===!0){const s=this.children;for(let o=0,a=s.length;o<a;o++)s[o].updateWorldMatrix(!1,!0,i)}}toJSON(e){const t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(a=>({...a})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function s(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const l=a.shapes;if(Array.isArray(l))for(let u=0,c=l.length;u<c;u++){const h=l[u];s(e.shapes,h)}else s(e.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let l=0,u=this.material.length;l<u;l++)a.push(s(e.materials,this.material[l]));r.material=a}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let a=0;a<this.children.length;a++)r.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let a=0;a<this.animations.length;a++){const l=this.animations[a];r.animations.push(s(e.animations,l))}}if(t){const a=o(e.geometries),l=o(e.materials),u=o(e.textures),c=o(e.images),h=o(e.shapes),f=o(e.skeletons),d=o(e.animations),m=o(e.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),u.length>0&&(i.textures=u),c.length>0&&(i.images=c),h.length>0&&(i.shapes=h),f.length>0&&(i.skeletons=f),d.length>0&&(i.animations=d),m.length>0&&(i.nodes=m)}return i.object=r,i;function o(a){const l=[];for(const u in a){const c=a[u];delete c.metadata,l.push(c)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){const r=e.children[i];this.add(r.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}}on.DEFAULT_UP=new P(0,1,0);on.DEFAULT_MATRIX_AUTO_UPDATE=!0;on.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;class Et extends on{constructor(){super(),this.isGroup=!0,this.type="Group"}}const rw={type:"move"};class Ch{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Et,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Et,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new P,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new P),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Et,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new P,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new P,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let r=null,s=null,o=null;const a=this._targetRay,l=this._grip,u=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(u&&e.hand){o=!0;for(const M of e.hand.values()){const v=t.getJointPose(M,i),p=this._getHandJoint(u,M);v!==null&&(p.matrix.fromArray(v.transform.matrix),p.matrix.decompose(p.position,p.quaternion,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=v.radius),p.visible=v!==null}const c=u.joints["index-finger-tip"],h=u.joints["thumb-tip"],f=c.position.distanceTo(h.position),d=.02,m=.005;u.inputState.pinching&&f>d+m?(u.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!u.inputState.pinching&&f<=d-m&&(u.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,i),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));a!==null&&(r=t.getPose(e.targetRaySpace,i),r===null&&s!==null&&(r=s),r!==null&&(a.matrix.fromArray(r.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,r.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(r.linearVelocity)):a.hasLinearVelocity=!1,r.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(r.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(rw)))}return a!==null&&(a.visible=r!==null),l!==null&&(l.visible=s!==null),u!==null&&(u.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const i=new Et;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}}const Wx={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},wr={h:0,s:0,l:0},Hl={h:0,s:0,l:0};function Rh(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}class De{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){const r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Bn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,mt.colorSpaceToWorking(this,t),this}setRGB(e,t,i,r=mt.workingColorSpace){return this.r=e,this.g=t,this.b=i,mt.colorSpaceToWorking(this,r),this}setHSL(e,t,i,r=mt.workingColorSpace){if(e=G1(e,1),t=ct(t,0,1),i=ct(i,0,1),t===0)this.r=this.g=this.b=i;else{const s=i<=.5?i*(1+t):i+t-i*t,o=2*i-s;this.r=Rh(o,s,e+1/3),this.g=Rh(o,s,e),this.b=Rh(o,s,e-1/3)}return mt.colorSpaceToWorking(this,r),this}setStyle(e,t=Bn){function i(s){s!==void 0&&parseFloat(s)<1&&Ze("Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s;const o=r[1],a=r[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(100,parseFloat(s[1]))/100,Math.min(100,parseFloat(s[2]))/100,Math.min(100,parseFloat(s[3]))/100,t);break;case"hsl":case"hsla":if(s=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:Ze("Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){const s=r[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(s,16),t);Ze("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Bn){const i=Wx[e.toLowerCase()];return i!==void 0?this.setHex(i,t):Ze("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=fr(e.r),this.g=fr(e.g),this.b=fr(e.b),this}copyLinearToSRGB(e){return this.r=mo(e.r),this.g=mo(e.g),this.b=mo(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Bn){return mt.workingToColorSpace(An.copy(this),e),Math.round(ct(An.r*255,0,255))*65536+Math.round(ct(An.g*255,0,255))*256+Math.round(ct(An.b*255,0,255))}getHexString(e=Bn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=mt.workingColorSpace){mt.workingToColorSpace(An.copy(this),t);const i=An.r,r=An.g,s=An.b,o=Math.max(i,r,s),a=Math.min(i,r,s);let l,u;const c=(a+o)/2;if(a===o)l=0,u=0;else{const h=o-a;switch(u=c<=.5?h/(o+a):h/(2-o-a),o){case i:l=(r-s)/h+(r<s?6:0);break;case r:l=(s-i)/h+2;break;case s:l=(i-r)/h+4;break}l/=6}return e.h=l,e.s=u,e.l=c,e}getRGB(e,t=mt.workingColorSpace){return mt.workingToColorSpace(An.copy(this),t),e.r=An.r,e.g=An.g,e.b=An.b,e}getStyle(e=Bn){mt.workingToColorSpace(An.copy(this),e);const t=An.r,i=An.g,r=An.b;return e!==Bn?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(r*255)})`}offsetHSL(e,t,i){return this.getHSL(wr),this.setHSL(wr.h+e,wr.s+t,wr.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(wr),e.getHSL(Hl);const i=Sh(wr.h,Hl.h,t),r=Sh(wr.s,Hl.s,t),s=Sh(wr.l,Hl.l,t);return this.setHSL(i,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,i=this.g,r=this.b,s=e.elements;return this.r=s[0]*t+s[3]*i+s[6]*r,this.g=s[1]*t+s[4]*i+s[7]*r,this.b=s[2]*t+s[5]*i+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const An=new De;De.NAMES=Wx;class sm{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new De(e),this.density=t}clone(){return new sm(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class om extends on{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new xi,this.environmentIntensity=1,this.environmentRotation=new xi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}}const Ti=new P,er=new P,Ph=new P,tr=new P,Bs=new P,ks=new P,og=new P,Lh=new P,Nh=new P,Dh=new P,Ih=new Ht,Uh=new Ht,Fh=new Ht;class Pi{constructor(e=new P,t=new P,i=new P){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,r){r.subVectors(i,t),Ti.subVectors(e,t),r.cross(Ti);const s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,t,i,r,s){Ti.subVectors(r,t),er.subVectors(i,t),Ph.subVectors(e,t);const o=Ti.dot(Ti),a=Ti.dot(er),l=Ti.dot(Ph),u=er.dot(er),c=er.dot(Ph),h=o*u-a*a;if(h===0)return s.set(0,0,0),null;const f=1/h,d=(u*l-a*c)*f,m=(o*c-a*l)*f;return s.set(1-d-m,m,d)}static containsPoint(e,t,i,r){return this.getBarycoord(e,t,i,r,tr)===null?!1:tr.x>=0&&tr.y>=0&&tr.x+tr.y<=1}static getInterpolation(e,t,i,r,s,o,a,l){return this.getBarycoord(e,t,i,r,tr)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,tr.x),l.addScaledVector(o,tr.y),l.addScaledVector(a,tr.z),l)}static getInterpolatedAttribute(e,t,i,r,s,o){return Ih.setScalar(0),Uh.setScalar(0),Fh.setScalar(0),Ih.fromBufferAttribute(e,t),Uh.fromBufferAttribute(e,i),Fh.fromBufferAttribute(e,r),o.setScalar(0),o.addScaledVector(Ih,s.x),o.addScaledVector(Uh,s.y),o.addScaledVector(Fh,s.z),o}static isFrontFacing(e,t,i,r){return Ti.subVectors(i,t),er.subVectors(e,t),Ti.cross(er).dot(r)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,r){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,i,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Ti.subVectors(this.c,this.b),er.subVectors(this.a,this.b),Ti.cross(er).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return Pi.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return Pi.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,r,s){return Pi.getInterpolation(e,this.a,this.b,this.c,t,i,r,s)}containsPoint(e){return Pi.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return Pi.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const i=this.a,r=this.b,s=this.c;let o,a;Bs.subVectors(r,i),ks.subVectors(s,i),Lh.subVectors(e,i);const l=Bs.dot(Lh),u=ks.dot(Lh);if(l<=0&&u<=0)return t.copy(i);Nh.subVectors(e,r);const c=Bs.dot(Nh),h=ks.dot(Nh);if(c>=0&&h<=c)return t.copy(r);const f=l*h-c*u;if(f<=0&&l>=0&&c<=0&&l-c>0)return o=l/(l-c),t.copy(i).addScaledVector(Bs,o);Dh.subVectors(e,s);const d=Bs.dot(Dh),m=ks.dot(Dh);if(m>=0&&d<=m)return t.copy(s);const M=d*u-l*m;if(M<=0&&u>=0&&m<=0)return a=u/(u-m),t.copy(i).addScaledVector(ks,a);const v=c*m-d*h;if(v<=0&&h-c>=0&&d-m>=0)return og.subVectors(s,r),a=(h-c)/(h-c+(d-m)),t.copy(r).addScaledVector(og,a);const p=1/(v+M+f);return o=M*p,a=f*p,t.copy(i).addScaledVector(Bs,o).addScaledVector(ks,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}class jr{constructor(e=new P(1/0,1/0,1/0),t=new P(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(Ai.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(Ai.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const i=Ai.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const i=e.geometry;if(i!==void 0){const s=i.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let o=0,a=s.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,Ai):Ai.fromBufferAttribute(s,o),Ai.applyMatrix4(e.matrixWorld),this.expandByPoint(Ai);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Gl.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Gl.copy(i.boundingBox)),Gl.applyMatrix4(e.matrixWorld),this.union(Gl)}const r=e.children;for(let s=0,o=r.length;s<o;s++)this.expandByObject(r[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Ai),Ai.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Ko),Vl.subVectors(this.max,Ko),zs.subVectors(e.a,Ko),Hs.subVectors(e.b,Ko),Gs.subVectors(e.c,Ko),Er.subVectors(Hs,zs),Tr.subVectors(Gs,Hs),ns.subVectors(zs,Gs);let t=[0,-Er.z,Er.y,0,-Tr.z,Tr.y,0,-ns.z,ns.y,Er.z,0,-Er.x,Tr.z,0,-Tr.x,ns.z,0,-ns.x,-Er.y,Er.x,0,-Tr.y,Tr.x,0,-ns.y,ns.x,0];return!Oh(t,zs,Hs,Gs,Vl)||(t=[1,0,0,0,1,0,0,0,1],!Oh(t,zs,Hs,Gs,Vl))?!1:(Wl.crossVectors(Er,Tr),t=[Wl.x,Wl.y,Wl.z],Oh(t,zs,Hs,Gs,Vl))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Ai).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Ai).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(nr[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),nr[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),nr[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),nr[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),nr[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),nr[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),nr[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),nr[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(nr),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const nr=[new P,new P,new P,new P,new P,new P,new P,new P],Ai=new P,Gl=new jr,zs=new P,Hs=new P,Gs=new P,Er=new P,Tr=new P,ns=new P,Ko=new P,Vl=new P,Wl=new P,is=new P;function Oh(n,e,t,i,r){for(let s=0,o=n.length-3;s<=o;s+=3){is.fromArray(n,s);const a=r.x*Math.abs(is.x)+r.y*Math.abs(is.y)+r.z*Math.abs(is.z),l=e.dot(is),u=t.dot(is),c=i.dot(is);if(Math.max(-Math.max(l,u,c),Math.min(l,u,c))>a)return!1}return!0}const jt=new P,Xl=new Ee;let sw=0;class Gt extends Ps{constructor(e,t,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:sw++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=O1,this.updateRanges=[],this.gpuType=Ni,this.version=0,this._normalizationScale=e!==void 0?im(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=t.array[i+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)Xl.fromBufferAttribute(this,t),Xl.applyMatrix3(e),this.setXY(t,Xl.x,Xl.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)jt.fromBufferAttribute(this,t),jt.applyMatrix3(e),this.setXYZ(t,jt.x,jt.y,jt.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)jt.fromBufferAttribute(this,t),jt.applyMatrix4(e),this.setXYZ(t,jt.x,jt.y,jt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)jt.fromBufferAttribute(this,t),jt.applyNormalMatrix(e),this.setXYZ(t,jt.x,jt.y,jt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)jt.fromBufferAttribute(this,t),jt.transformDirection(e),this.setXYZ(t,jt.x,jt.y,jt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this}setXYZW(e,t,i,r,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),r=this._normalize(r),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){const t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):W1(e,this.array)}_normalize(e){const t=this._normalizationScale;return t!==void 0?Math.round(e*t):X1(e,this.array)}}class Xx extends Gt{constructor(e,t,i){super(new Uint16Array(e),t,i)}}class Yx extends Gt{constructor(e,t,i){super(new Uint32Array(e),t,i)}}class et extends Gt{constructor(e,t,i){super(new Float32Array(e),t,i)}}const ow=new jr,Zo=new P,Bh=new P;class Ls{constructor(e=new P,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const i=this.center;t!==void 0?i.copy(t):ow.setFromPoints(e).getCenter(i);let r=0;for(let s=0,o=e.length;s<o;s++)r=Math.max(r,i.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Zo.subVectors(e,this.center);const t=Zo.lengthSq();if(t>this.radius*this.radius){const i=Math.sqrt(t),r=(i-this.radius)*.5;this.center.addScaledVector(Zo,r/i),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Bh.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Zo.copy(e.center).add(Bh)),this.expandByPoint(Zo.copy(e.center).sub(Bh))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}let aw=0;const hi=new ht,kh=new on,Vs=new P,jn=new jr,Jo=new jr,hn=new P;class Dt extends Ps{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:aw++}),this.uuid=Uo(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(B1(e)?Yx:Xx)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const s=new nt().getNormalMatrix(e);i.applyNormalMatrix(s),i.needsUpdate=!0}const r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return hi.makeRotationFromQuaternion(e),this.applyMatrix4(hi),this}rotateX(e){return hi.makeRotationX(e),this.applyMatrix4(hi),this}rotateY(e){return hi.makeRotationY(e),this.applyMatrix4(hi),this}rotateZ(e){return hi.makeRotationZ(e),this.applyMatrix4(hi),this}translate(e,t,i){return hi.makeTranslation(e,t,i),this.applyMatrix4(hi),this}scale(e,t,i){return hi.makeScale(e,t,i),this.applyMatrix4(hi),this}lookAt(e){return kh.lookAt(e),kh.updateMatrix(),this.applyMatrix4(kh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Vs).negate(),this.translate(Vs.x,Vs.y,Vs.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const i=[];for(let r=0,s=e.length;r<s;r++){const o=e[r];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new et(i,3))}else{const i=Math.min(e.length,t.count);for(let r=0;r<i;r++){const s=e[r];t.setXYZ(r,s.x,s.y,s.z||0)}e.length>t.count&&Ze("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new jr);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){St("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new P(-1/0,-1/0,-1/0),new P(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,r=t.length;i<r;i++){const s=t[i];jn.setFromBufferAttribute(s),this.morphTargetsRelative?(hn.addVectors(this.boundingBox.min,jn.min),this.boundingBox.expandByPoint(hn),hn.addVectors(this.boundingBox.max,jn.max),this.boundingBox.expandByPoint(hn)):(this.boundingBox.expandByPoint(jn.min),this.boundingBox.expandByPoint(jn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&St('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ls);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){St("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new P,1/0);return}if(e){const i=this.boundingSphere.center;if(jn.setFromBufferAttribute(e),t)for(let s=0,o=t.length;s<o;s++){const a=t[s];Jo.setFromBufferAttribute(a),this.morphTargetsRelative?(hn.addVectors(jn.min,Jo.min),jn.expandByPoint(hn),hn.addVectors(jn.max,Jo.max),jn.expandByPoint(hn)):(jn.expandByPoint(Jo.min),jn.expandByPoint(Jo.max))}jn.getCenter(i);let r=0;for(let s=0,o=e.count;s<o;s++)hn.fromBufferAttribute(e,s),r=Math.max(r,i.distanceToSquared(hn));if(t)for(let s=0,o=t.length;s<o;s++){const a=t[s],l=this.morphTargetsRelative;for(let u=0,c=a.count;u<c;u++)hn.fromBufferAttribute(a,u),l&&(Vs.fromBufferAttribute(e,u),hn.add(Vs)),r=Math.max(r,i.distanceToSquared(hn))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&St('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){St("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=t.position,r=t.normal,s=t.uv;let o=this.getAttribute("tangent");(o===void 0||o.count!==i.count)&&(o=new Gt(new Float32Array(4*i.count),4),this.setAttribute("tangent",o));const a=[],l=[],u=new Uint8Array(i.count);for(let R=0;R<i.count;R++)a[R]=new P,l[R]=new P;const c=new P,h=new P,f=new P,d=new Ee,m=new Ee,M=new Ee,v=new P,p=new P;function g(R,b,D){u[R]=u[b]=u[D]=1,c.fromBufferAttribute(i,R),h.fromBufferAttribute(i,b),f.fromBufferAttribute(i,D),d.fromBufferAttribute(s,R),m.fromBufferAttribute(s,b),M.fromBufferAttribute(s,D),h.sub(c),f.sub(c),m.sub(d),M.sub(d);const H=1/(m.x*M.y-M.x*m.y);isFinite(H)&&(v.copy(h).multiplyScalar(M.y).addScaledVector(f,-m.y).multiplyScalar(H),p.copy(f).multiplyScalar(m.x).addScaledVector(h,-M.x).multiplyScalar(H),a[R].add(v),a[b].add(v),a[D].add(v),l[R].add(p),l[b].add(p),l[D].add(p))}let _=this.groups;_.length===0&&(_=[{start:0,count:e.count}]);for(let R=0,b=_.length;R<b;++R){const D=_[R],H=D.start,X=D.count;for(let L=H,U=H+X;L<U;L+=3)g(e.getX(L+0),e.getX(L+1),e.getX(L+2))}const y=new P,E=new P,w=new P,x=new P;function S(R){w.fromBufferAttribute(r,R),x.copy(w);const b=a[R];y.copy(b),y.sub(w.multiplyScalar(w.dot(b))).normalize(),E.crossVectors(x,b);const H=E.dot(l[R])<0?-1:1;o.setXYZW(R,y.x,y.y,y.z,H)}for(let R=0,b=i.count;R<b;++R)u[R]&&S(R);this._transformed=!0}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==t.count)i=new Gt(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let f=0,d=i.count;f<d;f++)i.setXYZ(f,0,0,0);const r=new P,s=new P,o=new P,a=new P,l=new P,u=new P,c=new P,h=new P;if(e)for(let f=0,d=e.count;f<d;f+=3){const m=e.getX(f+0),M=e.getX(f+1),v=e.getX(f+2);r.fromBufferAttribute(t,m),s.fromBufferAttribute(t,M),o.fromBufferAttribute(t,v),c.subVectors(o,s),h.subVectors(r,s),c.cross(h),a.fromBufferAttribute(i,m),l.fromBufferAttribute(i,M),u.fromBufferAttribute(i,v),a.add(c),l.add(c),u.add(c),i.setXYZ(m,a.x,a.y,a.z),i.setXYZ(M,l.x,l.y,l.z),i.setXYZ(v,u.x,u.y,u.z)}else for(let f=0,d=t.count;f<d;f+=3)r.fromBufferAttribute(t,f+0),s.fromBufferAttribute(t,f+1),o.fromBufferAttribute(t,f+2),c.subVectors(o,s),h.subVectors(r,s),c.cross(h),i.setXYZ(f+0,c.x,c.y,c.z),i.setXYZ(f+1,c.x,c.y,c.z),i.setXYZ(f+2,c.x,c.y,c.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)hn.fromBufferAttribute(e,t),hn.normalize(),e.setXYZ(t,hn.x,hn.y,hn.z)}toNonIndexed(){function e(a,l){const u=a.array,c=a.itemSize,h=a.normalized,f=new u.constructor(l.length*c);let d=0,m=0;for(let M=0,v=l.length;M<v;M++){a.isInterleavedBufferAttribute?d=l[M]*a.data.stride+a.offset:d=l[M]*c;for(let p=0;p<c;p++)f[m++]=u[d++]}return new Gt(f,c,h)}if(this.index===null)return Ze("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new Dt,i=this.index.array,r=this.attributes;for(const a in r){const l=r[a],u=e(l,i);t.setAttribute(a,u)}const s=this.morphAttributes;for(const a in s){const l=[],u=s[a];for(let c=0,h=u.length;c<h;c++){const f=u[c],d=e(f,i);l.push(d)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,l=o.length;a<l;a++){const u=o[a];t.addGroup(u.start,u.count,u.materialIndex)}return t}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const l=this.parameters;for(const u in l)l[u]!==void 0&&(e[u]=l[u]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const i=this.attributes;for(const l in i){const u=i[l];e.data.attributes[l]=u.toJSON(e.data)}const r={};let s=!1;for(const l in this.morphAttributes){const u=this.morphAttributes[l],c=[];for(let h=0,f=u.length;h<f;h++){const d=u[h];c.push(d.toJSON(e.data))}c.length>0&&(r[l]=c,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const i=e.index;i!==null&&this.setIndex(i.clone());const r=e.attributes;for(const u in r){const c=r[u];this.setAttribute(u,c.clone(t))}const s=e.morphAttributes;for(const u in s){const c=[],h=s[u];for(let f=0,d=h.length;f<d;f++)c.push(h[f].clone(t));this.morphAttributes[u]=c}this.morphTargetsRelative=e.morphTargetsRelative;const o=e.groups;for(let u=0,c=o.length;u<c;u++){const h=o[u];this.addGroup(h.start,h.count,h.materialIndex)}const a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());const l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}const zh=new P,lw=new P,uw=new nt;class Pr{constructor(e=new P(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,r){return this.normal.set(e,t,i),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){const r=zh.subVectors(i,t).cross(lw.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,i=!0){const r=e.delta(zh),s=this.normal.dot(r);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const o=-(e.start.dot(this.normal)+this.constant)/s;return i===!0&&(o<0||o>1)?null:t.copy(e.start).addScaledVector(r,o)}intersectsLine(e){const t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const i=t||uw.getNormalMatrix(e),r=this.coplanarPoint(zh).applyMatrix4(e),s=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}}let cw=0;class Zi extends Ps{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:cw++}),this.uuid=Uo(),this.name="",this.type="Material",this.blending=ba,this.side=Ts,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Rx,this.blendDst=Px,this.blendEquation=Ks,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new De(0,0,0),this.blendAlpha=0,this.depthFunc=Qa,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=L1,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=yh,this.stencilZFail=yh,this.stencilZPass=yh,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const i=e[t];if(i===void 0){Ze(`Material: parameter '${t}' has value of undefined.`);continue}const r=this[t];if(r===void 0){Ze(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(i):r&&r.isVector2&&i&&i.isVector2||r&&r.isEuler&&i&&i.isEuler||r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(s=>s.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function r(s){const o=[];for(const a in s){const l=s[a];delete l.metadata,o.push(l)}return o}if(t){const s=r(e.textures),o=r(e.images);s.length>0&&(i.textures=s),o.length>0&&(i.images=o)}return i}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new De().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new Pr().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new Ee().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Ee().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let i=null;if(t!==null){const r=t.length;i=new Array(r);for(let s=0;s!==r;++s)i[s]=t[s].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}const ir=new P,Hh=new P,Yl=new P,ql=new P;class am{constructor(e=new P,t=new P(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ir)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=ir.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(ir.copy(this.origin).addScaledVector(this.direction,t),ir.distanceToSquared(e))}distanceSqToSegment(e,t,i,r){Hh.copy(e).add(t).multiplyScalar(.5),Yl.copy(t).sub(e).normalize(),ql.copy(this.origin).sub(Hh);const s=e.distanceTo(t)*.5,o=-this.direction.dot(Yl),a=ql.dot(this.direction),l=-ql.dot(Yl),u=ql.lengthSq(),c=Math.abs(1-o*o);let h,f,d,m;if(c>0)if(h=o*l-a,f=o*a-l,m=s*c,h>=0)if(f>=-m)if(f<=m){const M=1/c;h*=M,f*=M,d=h*(h+o*f+2*a)+f*(o*h+f+2*l)+u}else f=s,h=Math.max(0,-(o*f+a)),d=-h*h+f*(f+2*l)+u;else f=-s,h=Math.max(0,-(o*f+a)),d=-h*h+f*(f+2*l)+u;else f<=-m?(h=Math.max(0,-(-o*s+a)),f=h>0?-s:Math.min(Math.max(-s,-l),s),d=-h*h+f*(f+2*l)+u):f<=m?(h=0,f=Math.min(Math.max(-s,-l),s),d=f*(f+2*l)+u):(h=Math.max(0,-(o*s+a)),f=h>0?s:Math.min(Math.max(-s,-l),s),d=-h*h+f*(f+2*l)+u);else f=o>0?-s:s,h=Math.max(0,-(o*f+a)),d=-h*h+f*(f+2*l)+u;return i&&i.copy(this.origin).addScaledVector(this.direction,h),r&&r.copy(Hh).addScaledVector(Yl,f),d}intersectSphere(e,t){if(e.radius<0)return null;ir.subVectors(e.center,this.origin);const i=ir.dot(this.direction),r=ir.dot(ir)-i*i,s=e.radius*e.radius;if(r>s)return null;const o=Math.sqrt(s-r),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){const i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,r,s,o,a,l;const u=1/this.direction.x,c=1/this.direction.y,h=1/this.direction.z,f=this.origin;return u>=0?(i=(e.min.x-f.x)*u,r=(e.max.x-f.x)*u):(i=(e.max.x-f.x)*u,r=(e.min.x-f.x)*u),c>=0?(s=(e.min.y-f.y)*c,o=(e.max.y-f.y)*c):(s=(e.max.y-f.y)*c,o=(e.min.y-f.y)*c),i>o||s>r||((s>i||isNaN(i))&&(i=s),(o<r||isNaN(r))&&(r=o),h>=0?(a=(e.min.z-f.z)*h,l=(e.max.z-f.z)*h):(a=(e.max.z-f.z)*h,l=(e.min.z-f.z)*h),i>l||a>r)||((a>i||i!==i)&&(i=a),(l<r||r!==r)&&(r=l),r<0)?null:this.at(i>=0?i:r,t)}intersectsBox(e){return this.intersectBox(e,ir)!==null}intersectTriangle(e,t,i,r,s){const o=this.origin,a=this.direction,l=a.x,u=a.y,c=a.z,h=e.x-o.x,f=e.y-o.y,d=e.z-o.z,m=t.x-o.x,M=t.y-o.y,v=t.z-o.z,p=i.x-o.x,g=i.y-o.y,_=i.z-o.z,y=Math.abs(l),E=Math.abs(u),w=Math.abs(c);let x,S,R,b,D,H,X,L,U,k,I,F;if(y>=E&&y>=w?(R=l,H=h,U=m,F=p,l>=0?(x=u,S=c,b=f,D=d,X=M,L=v,k=g,I=_):(x=c,S=u,b=d,D=f,X=v,L=M,k=_,I=g)):E>=w?(R=u,H=f,U=M,F=g,u>=0?(x=c,S=l,b=d,D=h,X=v,L=m,k=_,I=p):(x=l,S=c,b=h,D=d,X=m,L=v,k=p,I=_)):(R=c,H=d,U=v,F=_,c>=0?(x=l,S=u,b=h,D=f,X=m,L=M,k=p,I=g):(x=u,S=l,b=f,D=h,X=M,L=m,k=g,I=p)),R===0)return null;const N=x/R,W=S/R,Z=1/R,ae=b-N*H,Le=D-W*H,Q=X-N*U,he=L-W*U,xe=k-N*F,de=I-W*F,pe=xe*he-de*Q,Ne=ae*de-Le*xe,gt=Q*Le-he*ae;if(r){if(pe<0||Ne<0||gt<0)return null}else if((pe<0||Ne<0||gt<0)&&(pe>0||Ne>0||gt>0))return null;const ze=pe+Ne+gt;if(ze===0)return null;const it=Z*(pe*H+Ne*U+gt*F);return(ze>0?it<0:it>0)?null:this.at(it/ze,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class il extends Zi{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new De(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new xi,this.combine=Bc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const ag=new ht,rs=new am,$l=new Ls,lg=new P,Kl=new P,Zl=new P,Jl=new P,Gh=new P,Ql=new P,ug=new P,jl=new P;class $e extends on{constructor(e=new Dt,t=new il){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){const a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(e,t){const i=this.geometry,r=i.attributes.position,s=i.morphAttributes.position,o=i.morphTargetsRelative;t.fromBufferAttribute(r,e);const a=this.morphTargetInfluences;if(s&&a){Ql.set(0,0,0);for(let l=0,u=s.length;l<u;l++){const c=a[l],h=s[l];c!==0&&(Gh.fromBufferAttribute(h,e),o?Ql.addScaledVector(Gh,c):Ql.addScaledVector(Gh.sub(t),c))}t.add(Ql)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const i=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),$l.copy(i.boundingSphere),$l.applyMatrix4(s),rs.copy(e.ray).recast(e.near),!($l.containsPoint(rs.origin)===!1&&(rs.intersectSphere($l,lg)===null||rs.origin.distanceToSquared(lg)>(e.far-e.near)**2))&&(ag.copy(s).invert(),rs.copy(e.ray).applyMatrix4(ag),!(i.boundingBox!==null&&rs.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,rs)))}_computeIntersections(e,t,i){let r;const s=this.geometry,o=this.material,a=s.index,l=s.attributes.position,u=s.attributes.uv,c=s.attributes.uv1,h=s.attributes.normal,f=s.groups,d=s.drawRange;if(a!==null)if(Array.isArray(o))for(let m=0,M=f.length;m<M;m++){const v=f[m],p=o[v.materialIndex],g=Math.max(v.start,d.start),_=Math.min(a.count,Math.min(v.start+v.count,d.start+d.count));for(let y=g,E=_;y<E;y+=3){const w=a.getX(y),x=a.getX(y+1),S=a.getX(y+2);r=eu(this,p,e,i,u,c,h,w,x,S),r&&(r.faceIndex=Math.floor(y/3),r.face.materialIndex=v.materialIndex,t.push(r))}}else{const m=Math.max(0,d.start),M=Math.min(a.count,d.start+d.count);for(let v=m,p=M;v<p;v+=3){const g=a.getX(v),_=a.getX(v+1),y=a.getX(v+2);r=eu(this,o,e,i,u,c,h,g,_,y),r&&(r.faceIndex=Math.floor(v/3),t.push(r))}}else if(l!==void 0)if(Array.isArray(o))for(let m=0,M=f.length;m<M;m++){const v=f[m],p=o[v.materialIndex],g=Math.max(v.start,d.start),_=Math.min(l.count,Math.min(v.start+v.count,d.start+d.count));for(let y=g,E=_;y<E;y+=3){const w=y,x=y+1,S=y+2;r=eu(this,p,e,i,u,c,h,w,x,S),r&&(r.faceIndex=Math.floor(y/3),r.face.materialIndex=v.materialIndex,t.push(r))}}else{const m=Math.max(0,d.start),M=Math.min(l.count,d.start+d.count);for(let v=m,p=M;v<p;v+=3){const g=v,_=v+1,y=v+2;r=eu(this,o,e,i,u,c,h,g,_,y),r&&(r.faceIndex=Math.floor(v/3),t.push(r))}}}}function hw(n,e,t,i,r,s,o,a){let l;if(e.side===Rn?l=i.intersectTriangle(o,s,r,!0,a):l=i.intersectTriangle(r,s,o,e.side===Ts,a),l===null)return null;jl.copy(a),jl.applyMatrix4(n.matrixWorld);const u=t.ray.origin.distanceTo(jl);return u<t.near||u>t.far?null:{distance:u,point:jl.clone(),object:n}}function eu(n,e,t,i,r,s,o,a,l,u){n.getVertexPosition(a,Kl),n.getVertexPosition(l,Zl),n.getVertexPosition(u,Jl);const c=hw(n,e,t,i,Kl,Zl,Jl,ug);if(c){const h=new P;Pi.getBarycoord(ug,Kl,Zl,Jl,h),r&&(c.uv=Pi.getInterpolatedAttribute(r,a,l,u,h,new Ee)),s&&(c.uv1=Pi.getInterpolatedAttribute(s,a,l,u,h,new Ee)),o&&(c.normal=Pi.getInterpolatedAttribute(o,a,l,u,h,new P),c.normal.dot(i.direction)>0&&c.normal.multiplyScalar(-1));const f={a,b:l,c:u,normal:new P,materialIndex:0};Pi.getNormal(Kl,Zl,Jl,f.normal),c.face=f,c.barycoord=h}return c}class lm extends Pn{constructor(e=null,t=1,i=1,r,s,o,a,l,u=gn,c=gn,h,f){super(null,o,a,l,u,c,r,s,h,f),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class gc extends Gt{constructor(e,t,i,r=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const Ws=new ht,cg=new ht,tu=[],hg=new jr,fw=new ht,Qo=new $e,jo=new Ls;class _s extends $e{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new gc(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<i;r++)this.setMatrixAt(r,fw)}computeBoundingBox(){const e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new jr),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Ws),hg.copy(e.boundingBox).applyMatrix4(Ws),this.boundingBox.union(hg)}computeBoundingSphere(){const e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Ls),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Ws),jo.copy(e.boundingSphere).applyMatrix4(Ws),this.boundingSphere.union(jo)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){const i=t.morphTargetInfluences,r=this.morphTexture.source.data.data,s=i.length+1,o=e*s+1;for(let a=0;a<i.length;a++)i[a]=r[o+a]}raycast(e,t){const i=this.matrixWorld,r=this.count;if(Qo.geometry=this.geometry,Qo.material=this.material,Qo.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),jo.copy(this.boundingSphere),jo.applyMatrix4(i),e.ray.intersectsSphere(jo)!==!1))for(let s=0;s<r;s++){this.getMatrixAt(s,Ws),cg.multiplyMatrices(i,Ws),Qo.matrixWorld=cg,Qo.raycast(e,tu);for(let o=0,a=tu.length;o<a;o++){const l=tu[o];l.instanceId=s,l.object=this,t.push(l)}tu.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new gc(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){const i=t.morphTargetInfluences,r=i.length+1;this.morphTexture===null&&(this.morphTexture=new lm(new Float32Array(r*this.count),r,this.count,jp,Ni));const s=this.morphTexture.source.data.data;let o=0;for(let u=0;u<i.length;u++)o+=i[u];const a=this.geometry.morphTargetsRelative?1:1-o,l=r*e;return s[l]=a,s.set(i,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const ss=new Ls,dw=new Ee(.5,.5),nu=new P;class rl{constructor(e=new Pr,t=new Pr,i=new Pr,r=new Pr,s=new Pr,o=new Pr){this.planes=[e,t,i,r,s,o]}set(e,t,i,r,s,o){const a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(i),a[3].copy(r),a[4].copy(s),a[5].copy(o),this}copy(e){const t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=Ii,i=!1){const r=this.planes,s=e.elements,o=s[0],a=s[1],l=s[2],u=s[3],c=s[4],h=s[5],f=s[6],d=s[7],m=s[8],M=s[9],v=s[10],p=s[11],g=s[12],_=s[13],y=s[14],E=s[15];if(r[0].setComponents(u-o,d-c,p-m,E-g).normalize(),r[1].setComponents(u+o,d+c,p+m,E+g).normalize(),r[2].setComponents(u+a,d+h,p+M,E+_).normalize(),r[3].setComponents(u-a,d-h,p-M,E-_).normalize(),i)r[4].setComponents(l,f,v,y).normalize(),r[5].setComponents(u-l,d-f,p-v,E-y).normalize();else if(r[4].setComponents(u-l,d-f,p-v,E-y).normalize(),t===Ii)r[5].setComponents(u+l,d+f,p+v,E+y).normalize();else if(t===nl)r[5].setComponents(l,f,v,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ss.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),ss.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ss)}intersectsSprite(e){ss.center.set(0,0,0);const t=dw.distanceTo(e.center);return ss.radius=.7071067811865476+t,ss.applyMatrix4(e.matrixWorld),this.intersectsSphere(ss)}intersectsSphere(e){const t=this.planes,i=e.center,r=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(i)<r)return!1;return!0}intersectsBox(e){const t=this.planes;for(let i=0;i<6;i++){const r=t[i];if(nu.x=r.normal.x>0?e.max.x:e.min.x,nu.y=r.normal.y>0?e.max.y:e.min.y,nu.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(nu)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}const fg=new ht;class um{constructor(){this.coordinateSystem=Ii,this._frustums=[],this._count=0}setFromArrayCamera(e){const t=e.cameras,i=this._frustums;for(let r=0;r<t.length;r++){const s=t[r];fg.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),i[r]===void 0&&(i[r]=new rl),i[r].setFromProjectionMatrix(fg,s.coordinateSystem,s.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsObject(e))return!0;return!1}intersectsSprite(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSprite(e))return!0;return!1}intersectsSphere(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSphere(e))return!0;return!1}intersectsBox(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsBox(e))return!0;return!1}containsPoint(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;const t=this._frustums,i=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new rl),t[r].copy(i[r]);return this._count=e._count,this}clone(){return new um().copy(this)}}class pw extends Zi{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new De(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const vc=new P,_c=new P,dg=new ht,ea=new am,iu=new Ls,Vh=new P,pg=new P;class mw extends on{constructor(e=new Dt,t=new pw){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,i=[0];for(let r=1,s=t.count;r<s;r++)vc.fromBufferAttribute(t,r-1),_c.fromBufferAttribute(t,r),i[r]=i[r-1],i[r]+=vc.distanceTo(_c);e.setAttribute("lineDistance",new et(i,1))}else Ze("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const i=this.geometry,r=this.matrixWorld,s=e.params.Line.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),iu.copy(i.boundingSphere),iu.applyMatrix4(r),iu.radius+=s,e.ray.intersectsSphere(iu)===!1)return;dg.copy(r).invert(),ea.copy(e.ray).applyMatrix4(dg);const a=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,u=this.isLineSegments?2:1,c=i.index,f=i.attributes.position;if(c!==null){const d=Math.max(0,o.start),m=Math.min(c.count,o.start+o.count);for(let M=d,v=m-1;M<v;M+=u){const p=c.getX(M),g=c.getX(M+1),_=ru(this,e,ea,l,p,g,M);_&&t.push(_)}if(this.isLineLoop){const M=c.getX(m-1),v=c.getX(d),p=ru(this,e,ea,l,M,v,m-1);p&&t.push(p)}}else{const d=Math.max(0,o.start),m=Math.min(f.count,o.start+o.count);for(let M=d,v=m-1;M<v;M+=u){const p=ru(this,e,ea,l,M,M+1,M);p&&t.push(p)}if(this.isLineLoop){const M=ru(this,e,ea,l,m-1,d,m-1);M&&t.push(M)}}}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){const a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}}function ru(n,e,t,i,r,s,o){const a=n.geometry.attributes.position;if(vc.fromBufferAttribute(a,r),_c.fromBufferAttribute(a,s),t.distanceSqToSegment(vc,_c,Vh,pg)>i)return;Vh.applyMatrix4(n.matrixWorld);const u=e.ray.origin.distanceTo(Vh);if(!(u<e.near||u>e.far))return{distance:u,point:pg.clone().applyMatrix4(n.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:n}}const mg=new P,gg=new P;class gw extends mw{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,i=[];for(let r=0,s=t.count;r<s;r+=2)mg.fromBufferAttribute(t,r),gg.fromBufferAttribute(t,r+1),i[r]=r===0?0:i[r-1],i[r+1]=i[r]+mg.distanceTo(gg);e.setAttribute("lineDistance",new et(i,1))}else Ze("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class cm extends Zi{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new De(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const vg=new ht,zd=new am,su=new Ls,ou=new P;class qx extends on{constructor(e=new Dt,t=new cm){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const i=this.geometry,r=this.matrixWorld,s=e.params.Points.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),su.copy(i.boundingSphere),su.applyMatrix4(r),su.radius+=s,e.ray.intersectsSphere(su)===!1)return;vg.copy(r).invert(),zd.copy(e.ray).applyMatrix4(vg);const a=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,u=i.index,h=i.attributes.position;if(u!==null){const f=Math.max(0,o.start),d=Math.min(u.count,o.start+o.count);for(let m=f,M=d;m<M;m++){const v=u.getX(m);ou.fromBufferAttribute(h,v),_g(ou,v,l,r,e,t,this)}}else{const f=Math.max(0,o.start),d=Math.min(h.count,o.start+o.count);for(let m=f,M=d;m<M;m++)ou.fromBufferAttribute(h,m),_g(ou,m,l,r,e,t,this)}}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){const a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}}function _g(n,e,t,i,r,s,o){const a=zd.distanceSqToPoint(n);if(a<t){const l=new P;zd.closestPointToPoint(n,l),l.applyMatrix4(i);const u=r.ray.origin.distanceTo(l);if(u<r.near||u>r.far)return;s.push({distance:u,distanceToRay:Math.sqrt(a),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}class $x extends Pn{constructor(e=[],t=wo,i,r,s,o,a,l,u,c){super(e,t,i,r,s,o,a,l,u,c),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class hm extends Pn{constructor(e,t,i,r,s,o,a,l,u){super(e,t,i,r,s,o,a,l,u),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Ao extends Pn{constructor(e,t,i=Ki,r,s,o,a=gn,l=gn,u,c=Kr,h=1){if(c!==Kr&&c!==Br)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const f={width:e,height:t,depth:h};super(f,r,s,o,a,l,c,i,u),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new rm(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}}class Kx extends Ao{constructor(e,t=Ki,i=wo,r,s,o=gn,a=gn,l,u=Kr){const c={width:e,height:e,depth:1},h=[c,c,c,c,c,c];super(e,e,t,i,r,s,o,a,l,u),this.image=h,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}}class Zx extends Pn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class Xi extends Dt{constructor(e=1,t=1,i=1,r=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:r,heightSegments:s,depthSegments:o};const a=this;r=Math.floor(r),s=Math.floor(s),o=Math.floor(o);const l=[],u=[],c=[],h=[];let f=0,d=0;m("z","y","x",-1,-1,i,t,e,o,s,0),m("z","y","x",1,-1,i,t,-e,o,s,1),m("x","z","y",1,1,e,i,t,r,o,2),m("x","z","y",1,-1,e,i,-t,r,o,3),m("x","y","z",1,-1,e,t,i,r,s,4),m("x","y","z",-1,-1,e,t,-i,r,s,5),this.setIndex(l),this.setAttribute("position",new et(u,3)),this.setAttribute("normal",new et(c,3)),this.setAttribute("uv",new et(h,2));function m(M,v,p,g,_,y,E,w,x,S,R){const b=y/x,D=E/S,H=y/2,X=E/2,L=w/2,U=x+1,k=S+1;let I=0,F=0;const N=new P;for(let W=0;W<k;W++){const Z=W*D-X;for(let ae=0;ae<U;ae++){const Le=ae*b-H;N[M]=Le*g,N[v]=Z*_,N[p]=L,u.push(N.x,N.y,N.z),N[M]=0,N[v]=0,N[p]=w>0?1:-1,c.push(N.x,N.y,N.z),h.push(ae/x),h.push(1-W/S),I+=1}}for(let W=0;W<S;W++)for(let Z=0;Z<x;Z++){const ae=f+Z+U*W,Le=f+Z+U*(W+1),Q=f+(Z+1)+U*(W+1),he=f+(Z+1)+U*W;l.push(ae,Le,he),l.push(Le,Q,he),F+=6}a.addGroup(d,F,R),d+=F,f+=I}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Xi(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}class vl extends Dt{constructor(e=1,t=1,i=4,r=8,s=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:i,radialSegments:r,heightSegments:s},t=Math.max(0,t),i=Math.max(1,Math.floor(i)),r=Math.max(3,Math.floor(r)),s=Math.max(1,Math.floor(s));const o=[],a=[],l=[],u=[],c=t/2,h=Math.PI/2*e,f=t,d=2*h+f,m=i*2+s,M=r+1,v=new P,p=new P;for(let g=0;g<=m;g++){let _=0,y=0,E=0,w=0;if(g<=i){const R=g/i,b=R*Math.PI/2;y=-c-e*Math.cos(b),E=e*Math.sin(b),w=-e*Math.cos(b),_=R*h}else if(g<=i+s){const R=(g-i)/s;y=-c+R*t,E=e,w=0,_=h+R*f}else{const R=(g-i-s)/i,b=R*Math.PI/2;y=c+e*Math.sin(b),E=e*Math.cos(b),w=e*Math.sin(b),_=h+f+R*h}const x=Math.max(0,Math.min(1,_/d));let S=0;g===0?S=.5/r:g===m&&(S=-.5/r);for(let R=0;R<=r;R++){const b=R/r,D=b*Math.PI*2,H=Math.sin(D),X=Math.cos(D);p.x=-E*X,p.y=y,p.z=E*H,a.push(p.x,p.y,p.z),v.set(-E*X,w,E*H),v.normalize(),l.push(v.x,v.y,v.z),u.push(b+S,x)}if(g>0){const R=(g-1)*M;for(let b=0;b<r;b++){const D=R+b,H=R+b+1,X=g*M+b,L=g*M+b+1;o.push(D,H,X),o.push(H,L,X)}}}this.setIndex(o),this.setAttribute("position",new et(a,3)),this.setAttribute("normal",new et(l,3)),this.setAttribute("uv",new et(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new vl(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}}class bo extends Dt{constructor(e=1,t=32,i=0,r=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:i,thetaLength:r},t=Math.max(3,t);const s=[],o=[],a=[],l=[],u=new P,c=new Ee;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let h=0,f=3;h<=t;h++,f+=3){const d=i+h/t*r;u.x=e*Math.cos(d),u.y=e*Math.sin(d),o.push(u.x,u.y,u.z),a.push(0,0,1),c.x=(o[f]/e+1)/2,c.y=(o[f+1]/e+1)/2,l.push(c.x,c.y)}for(let h=1;h<=t;h++)s.push(h,h+1,0);this.setIndex(s),this.setAttribute("position",new et(o,3)),this.setAttribute("normal",new et(a,3)),this.setAttribute("uv",new et(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new bo(e.radius,e.segments,e.thetaStart,e.thetaLength)}}class dr extends Dt{constructor(e=1,t=1,i=1,r=32,s=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:r,heightSegments:s,openEnded:o,thetaStart:a,thetaLength:l};const u=this;r=Math.floor(r),s=Math.floor(s);const c=[],h=[],f=[],d=[];let m=0;const M=[],v=i/2;let p=0;g(),o===!1&&(e>0&&_(!0),t>0&&_(!1)),this.setIndex(c),this.setAttribute("position",new et(h,3)),this.setAttribute("normal",new et(f,3)),this.setAttribute("uv",new et(d,2));function g(){const y=new P,E=new P;let w=0;const x=(t-e)/i;for(let S=0;S<=s;S++){const R=[],b=S/s,D=b*(t-e)+e;for(let H=0;H<=r;H++){const X=H/r,L=X*l+a,U=Math.sin(L),k=Math.cos(L);E.x=D*U,E.y=-b*i+v,E.z=D*k,h.push(E.x,E.y,E.z),y.set(U,x,k).normalize(),f.push(y.x,y.y,y.z),d.push(X,1-b),R.push(m++)}M.push(R)}for(let S=0;S<r;S++)for(let R=0;R<s;R++){const b=M[R][S],D=M[R+1][S],H=M[R+1][S+1],X=M[R][S+1];(e>0||R!==0)&&(c.push(b,D,X),w+=3),(t>0||R!==s-1)&&(c.push(D,H,X),w+=3)}u.addGroup(p,w,0),p+=w}function _(y){const E=m,w=new Ee,x=new P;let S=0;const R=y===!0?e:t,b=y===!0?1:-1;for(let H=1;H<=r;H++)h.push(0,v*b,0),f.push(0,b,0),d.push(.5,.5),m++;const D=m;for(let H=0;H<=r;H++){const L=H/r*l+a,U=Math.cos(L),k=Math.sin(L);x.x=R*k,x.y=v*b,x.z=R*U,h.push(x.x,x.y,x.z),f.push(0,b,0),w.x=U*.5+.5,w.y=k*.5*b+.5,d.push(w.x,w.y),m++}for(let H=0;H<r;H++){const X=E+H,L=D+H;y===!0?c.push(L,L+1,X):c.push(L+1,L,X),S+=3}u.addGroup(p,S,y===!0?1:2),p+=S}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new dr(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class zc extends Dt{constructor(e=[],t=[],i=1,r=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:r};const s=[],o=[];a(r),u(i),c(),this.setAttribute("position",new et(s,3)),this.setAttribute("normal",new et(s.slice(),3)),this.setAttribute("uv",new et(o,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function a(g){const _=new P,y=new P,E=new P;for(let w=0;w<t.length;w+=3)d(t[w+0],_),d(t[w+1],y),d(t[w+2],E),l(_,y,E,g)}function l(g,_,y,E){const w=E+1,x=[];for(let S=0;S<=w;S++){x[S]=[];const R=g.clone().lerp(y,S/w),b=_.clone().lerp(y,S/w),D=w-S;for(let H=0;H<=D;H++)H===0&&S===w?x[S][H]=R:x[S][H]=R.clone().lerp(b,H/D)}for(let S=0;S<w;S++)for(let R=0;R<2*(w-S)-1;R++){const b=Math.floor(R/2);R%2===0?(f(x[S][b+1]),f(x[S+1][b]),f(x[S][b])):(f(x[S][b+1]),f(x[S+1][b+1]),f(x[S+1][b]))}}function u(g){const _=new P;for(let y=0;y<s.length;y+=3)_.x=s[y+0],_.y=s[y+1],_.z=s[y+2],_.normalize().multiplyScalar(g),s[y+0]=_.x,s[y+1]=_.y,s[y+2]=_.z}function c(){const g=new P;for(let _=0;_<s.length;_+=3){g.x=s[_+0],g.y=s[_+1],g.z=s[_+2];const y=v(g)/2/Math.PI+.5,E=p(g)/Math.PI+.5;o.push(y,1-E)}m(),h()}function h(){for(let g=0;g<o.length;g+=6){const _=o[g+0],y=o[g+2],E=o[g+4],w=Math.max(_,y,E),x=Math.min(_,y,E);w>.9&&x<.1&&(_<.2&&(o[g+0]+=1),y<.2&&(o[g+2]+=1),E<.2&&(o[g+4]+=1))}}function f(g){s.push(g.x,g.y,g.z)}function d(g,_){const y=g*3;_.x=e[y+0],_.y=e[y+1],_.z=e[y+2]}function m(){const g=new P,_=new P,y=new P,E=new P,w=new Ee,x=new Ee,S=new Ee;for(let R=0,b=0;R<s.length;R+=9,b+=6){g.set(s[R+0],s[R+1],s[R+2]),_.set(s[R+3],s[R+4],s[R+5]),y.set(s[R+6],s[R+7],s[R+8]),w.set(o[b+0],o[b+1]),x.set(o[b+2],o[b+3]),S.set(o[b+4],o[b+5]),E.copy(g).add(_).add(y).divideScalar(3);const D=v(E);M(w,b+0,g,D),M(x,b+2,_,D),M(S,b+4,y,D)}}function M(g,_,y,E){E<0&&g.x===1&&(o[_]=g.x-1),y.x===0&&y.z===0&&(o[_]=E/2/Math.PI+.5)}function v(g){return Math.atan2(g.z,-g.x)}function p(g){return Math.atan2(-g.y,Math.sqrt(g.x*g.x+g.z*g.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new zc(e.vertices,e.indices,e.radius,e.detail)}}class Hc extends zc{constructor(e=1,t=0){const i=(1+Math.sqrt(5))/2,r=1/i,s=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-r,-i,0,-r,i,0,r,-i,0,r,i,-r,-i,0,-r,i,0,r,-i,0,r,i,0,-i,0,-r,i,0,-r,-i,0,r,i,0,r],o=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(s,o,e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new Hc(e.radius,e.detail)}}class Ji{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Ze("Curve: .getPoint() not implemented.")}getPointAt(e,t){const i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){const t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){const t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){const e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const t=[];let i,r=this.getPoint(0),s=0;t.push(0);for(let o=1;o<=e;o++)i=this.getPoint(o/e),s+=i.distanceTo(r),t.push(s),r=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){const i=this.getLengths();let r=0;const s=i.length;let o;t?o=t:o=e*i[s-1];let a=0,l=s-1,u;for(;a<=l;)if(r=Math.floor(a+(l-a)/2),u=i[r]-o,u<0)a=r+1;else if(u>0)l=r-1;else{l=r;break}if(r=l,i[r]===o)return r/(s-1);const c=i[r],f=i[r+1]-c,d=(o-c)/f;return(r+d)/(s-1)}getTangent(e,t){let r=e-1e-4,s=e+1e-4;r<0&&(r=0),s>1&&(s=1);const o=this.getPoint(r),a=this.getPoint(s),l=t||(o.isVector2?new Ee:new P);return l.copy(a).sub(o).normalize(),l}getTangentAt(e,t){const i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t=!1){const i=new P,r=[],s=[],o=[],a=new P,l=new ht;for(let d=0;d<=e;d++){const m=d/e;r[d]=this.getTangentAt(m,new P)}s[0]=new P,o[0]=new P;let u=Number.MAX_VALUE;const c=Math.abs(r[0].x),h=Math.abs(r[0].y),f=Math.abs(r[0].z);c<=u&&(u=c,i.set(1,0,0)),h<=u&&(u=h,i.set(0,1,0)),f<=u&&i.set(0,0,1),a.crossVectors(r[0],i).normalize(),s[0].crossVectors(r[0],a),o[0].crossVectors(r[0],s[0]);for(let d=1;d<=e;d++){if(s[d]=s[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(r[d-1],r[d]),a.length()>Number.EPSILON){a.normalize();const m=Math.acos(ct(r[d-1].dot(r[d]),-1,1));s[d].applyMatrix4(l.makeRotationAxis(a,m))}o[d].crossVectors(r[d],s[d])}if(t===!0){let d=Math.acos(ct(s[0].dot(s[e]),-1,1));d/=e,r[0].dot(a.crossVectors(s[0],s[e]))>0&&(d=-d);for(let m=1;m<=e;m++)s[m].applyMatrix4(l.makeRotationAxis(r[m],d*m)),o[m].crossVectors(r[m],s[m])}return{tangents:r,normals:s,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){const e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}}class fm extends Ji{constructor(e=0,t=0,i=1,r=1,s=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=r,this.aStartAngle=s,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(e,t=new Ee){const i=t,r=Math.PI*2;let s=this.aEndAngle-this.aStartAngle;const o=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=r;for(;s>r;)s-=r;s<Number.EPSILON&&(o?s=0:s=r),this.aClockwise===!0&&!o&&(s===r?s=-r:s=s-r);const a=this.aStartAngle+e*s;let l=this.aX+this.xRadius*Math.cos(a),u=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const c=Math.cos(this.aRotation),h=Math.sin(this.aRotation),f=l-this.aX,d=u-this.aY;l=f*c-d*h+this.aX,u=f*h+d*c+this.aY}return i.set(l,u)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){const e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}}class vw extends fm{constructor(e,t,i,r,s,o){super(e,t,i,i,r,s,o),this.isArcCurve=!0,this.type="ArcCurve"}}function dm(){let n=0,e=0,t=0,i=0;function r(s,o,a,l){n=s,e=a,t=-3*s+3*o-2*a-l,i=2*s-2*o+a+l}return{initCatmullRom:function(s,o,a,l,u){r(o,a,u*(a-s),u*(l-o))},initNonuniformCatmullRom:function(s,o,a,l,u,c,h){let f=(o-s)/u-(a-s)/(u+c)+(a-o)/c,d=(a-o)/c-(l-o)/(c+h)+(l-a)/h;f*=c,d*=c,r(o,a,f,d)},calc:function(s){const o=s*s,a=o*s;return n+e*s+t*o+i*a}}}const xg=new P,yg=new P,Wh=new dm,Xh=new dm,Yh=new dm;class xc extends Ji{constructor(e=[],t=!1,i="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=r}getPoint(e,t=new P){const i=t,r=this.points,s=r.length,o=(s-(this.closed?0:1))*e;let a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/s)+1)*s:l===0&&a===s-1&&(a=s-2,l=1);let u,c;this.closed||a>0?u=r[(a-1)%s]:(yg.subVectors(r[0],r[1]).add(r[0]),u=yg);const h=r[a%s],f=r[(a+1)%s];if(this.closed||a+2<s?c=r[(a+2)%s]:(xg.subVectors(r[s-1],r[s-2]).add(r[s-1]),c=xg),this.curveType==="centripetal"||this.curveType==="chordal"){const d=this.curveType==="chordal"?.5:.25;let m=Math.pow(u.distanceToSquared(h),d),M=Math.pow(h.distanceToSquared(f),d),v=Math.pow(f.distanceToSquared(c),d);M<1e-4&&(M=1),m<1e-4&&(m=M),v<1e-4&&(v=M),Wh.initNonuniformCatmullRom(u.x,h.x,f.x,c.x,m,M,v),Xh.initNonuniformCatmullRom(u.y,h.y,f.y,c.y,m,M,v),Yh.initNonuniformCatmullRom(u.z,h.z,f.z,c.z,m,M,v)}else this.curveType==="catmullrom"&&(Wh.initCatmullRom(u.x,h.x,f.x,c.x,this.tension),Xh.initCatmullRom(u.y,h.y,f.y,c.y,this.tension),Yh.initCatmullRom(u.z,h.z,f.z,c.z,this.tension));return i.set(Wh.calc(l),Xh.calc(l),Yh.calc(l)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){const r=e.points[t];this.points.push(r.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){const r=this.points[t];e.points.push(r.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){const r=e.points[t];this.points.push(new P().fromArray(r))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}}function Mg(n,e,t,i,r){const s=(i-e)*.5,o=(r-t)*.5,a=n*n,l=n*a;return(2*t-2*i+s+o)*l+(-3*t+3*i-2*s-o)*a+s*n+t}function _w(n,e){const t=1-n;return t*t*e}function xw(n,e){return 2*(1-n)*n*e}function yw(n,e){return n*n*e}function Ca(n,e,t,i){return _w(n,e)+xw(n,t)+yw(n,i)}function Mw(n,e){const t=1-n;return t*t*t*e}function Sw(n,e){const t=1-n;return 3*t*t*n*e}function ww(n,e){return 3*(1-n)*n*n*e}function Ew(n,e){return n*n*n*e}function Ra(n,e,t,i,r){return Mw(n,e)+Sw(n,t)+ww(n,i)+Ew(n,r)}class Jx extends Ji{constructor(e=new Ee,t=new Ee,i=new Ee,r=new Ee){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=r}getPoint(e,t=new Ee){const i=t,r=this.v0,s=this.v1,o=this.v2,a=this.v3;return i.set(Ra(e,r.x,s.x,o.x,a.x),Ra(e,r.y,s.y,o.y,a.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class Tw extends Ji{constructor(e=new P,t=new P,i=new P,r=new P){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=r}getPoint(e,t=new P){const i=t,r=this.v0,s=this.v1,o=this.v2,a=this.v3;return i.set(Ra(e,r.x,s.x,o.x,a.x),Ra(e,r.y,s.y,o.y,a.y),Ra(e,r.z,s.z,o.z,a.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class Qx extends Ji{constructor(e=new Ee,t=new Ee){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Ee){const i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Ee){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Aw extends Ji{constructor(e=new P,t=new P){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new P){const i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new P){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class jx extends Ji{constructor(e=new Ee,t=new Ee,i=new Ee){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new Ee){const i=t,r=this.v0,s=this.v1,o=this.v2;return i.set(Ca(e,r.x,s.x,o.x),Ca(e,r.y,s.y,o.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class pm extends Ji{constructor(e=new P,t=new P,i=new P){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new P){const i=t,r=this.v0,s=this.v1,o=this.v2;return i.set(Ca(e,r.x,s.x,o.x),Ca(e,r.y,s.y,o.y),Ca(e,r.z,s.z,o.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class ey extends Ji{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Ee){const i=t,r=this.points,s=(r.length-1)*e,o=Math.floor(s),a=s-o,l=r[o===0?o:o-1],u=r[o],c=r[o>r.length-2?r.length-1:o+1],h=r[o>r.length-3?r.length-1:o+2];return i.set(Mg(a,l.x,u.x,c.x,h.x),Mg(a,l.y,u.y,c.y,h.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){const r=e.points[t];this.points.push(r.clone())}return this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){const r=this.points[t];e.points.push(r.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){const r=e.points[t];this.points.push(new Ee().fromArray(r))}return this}}var Hd=Object.freeze({__proto__:null,ArcCurve:vw,CatmullRomCurve3:xc,CubicBezierCurve:Jx,CubicBezierCurve3:Tw,EllipseCurve:fm,LineCurve:Qx,LineCurve3:Aw,QuadraticBezierCurve:jx,QuadraticBezierCurve3:pm,SplineCurve:ey});class bw extends Ji{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){const e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){const i=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Hd[i](t,e))}return this}getPoint(e,t){const i=e*this.getLength(),r=this.getCurveLengths();let s=0;for(;s<r.length;){if(r[s]>=i){const o=r[s]-i,a=this.curves[s],l=a.getLength(),u=l===0?0:1-o/l;return a.getPointAt(u,t)}s++}return null}getLength(){const e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const e=[];let t=0;for(let i=0,r=this.curves.length;i<r;i++)t+=this.curves[i].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){const t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){const t=[];let i;for(let r=0,s=this.curves;r<s.length;r++){const o=s[r],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,l=o.getPoints(a);for(let u=0;u<l.length;u++){const c=l[u];i&&i.equals(c)||(t.push(c),i=c)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){const r=e.curves[t];this.curves.push(r.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){const e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,i=this.curves.length;t<i;t++){const r=this.curves[t];e.curves.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){const r=e.curves[t];this.curves.push(new Hd[r.type]().fromJSON(r))}return this.cacheLengths=null,this}}class Sg extends bw{constructor(e){super(),this.type="Path",this.currentPoint=new Ee,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,i=e.length;t<i;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){const i=new Qx(this.currentPoint.clone(),new Ee(e,t));return this.curves.push(i),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,i,r){const s=new jx(this.currentPoint.clone(),new Ee(e,t),new Ee(i,r));return this.curves.push(s),this.currentPoint.set(i,r),this}bezierCurveTo(e,t,i,r,s,o){const a=new Jx(this.currentPoint.clone(),new Ee(e,t),new Ee(i,r),new Ee(s,o));return this.curves.push(a),this.currentPoint.set(s,o),this}splineThru(e){const t=[this.currentPoint.clone()].concat(e),i=new ey(t);return this.curves.push(i),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,i,r,s,o){const a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+a,t+l,i,r,s,o),this}absarc(e,t,i,r,s,o){return this.absellipse(e,t,i,i,r,s,o),this}ellipse(e,t,i,r,s,o,a,l){const u=this.currentPoint.x,c=this.currentPoint.y;return this.absellipse(e+u,t+c,i,r,s,o,a,l),this}absellipse(e,t,i,r,s,o,a,l){const u=new fm(e,t,i,r,s,o,a,l);if(this.curves.length>0){const h=u.getPoint(0);h.equals(this.currentPoint)||this.lineTo(h.x,h.y)}this.curves.push(u);const c=u.getPoint(1);return this.currentPoint.copy(c),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){const e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}}class ty extends Sg{constructor(e){super(e),this.uuid=Uo(),this.type="Shape",this.holes=[]}getPointsHoles(e){const t=[];for(let i=0,r=this.holes.length;i<r;i++)t[i]=this.holes[i].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){const r=e.holes[t];this.holes.push(r.clone())}return this}toJSON(){const e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,i=this.holes.length;t<i;t++){const r=this.holes[t];e.holes.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){const r=e.holes[t];this.holes.push(new Sg().fromJSON(r))}return this}}function Cw(n,e,t=2){const i=e&&e.length,r=i?e[0]*t:n.length;let s=ny(n,0,r,t,!0);const o=[];if(!s||s.next===s.prev)return o;let a,l,u;if(i&&(s=Dw(n,e,s,t)),n.length>80*t){a=n[0],l=n[1];let c=a,h=l;for(let f=t;f<r;f+=t){const d=n[f],m=n[f+1];d<a&&(a=d),m<l&&(l=m),d>c&&(c=d),m>h&&(h=m)}u=Math.max(c-a,h-l),u=u!==0?32767/u:0}return sl(s,o,t,a,l,u,0),o}function ny(n,e,t,i,r){let s;if(r===Ww(n,e,t,i)>0)for(let o=e;o<t;o+=i)s=wg(o/i|0,n[o],n[o+1],s);else for(let o=t-i;o>=e;o-=i)s=wg(o/i|0,n[o],n[o+1],s);return s&&Co(s,s.next)&&(al(s),s=s.next),s}function bs(n,e){if(!n)return n;e||(e=n);let t=n,i;do if(i=!1,!t.steiner&&(Co(t,t.next)||Vt(t.prev,t,t.next)===0)){if(al(t),t=e=t.prev,t===t.next)break;i=!0}else t=t.next;while(i||t!==e);return e}function sl(n,e,t,i,r,s,o){if(!n)return;!o&&s&&Bw(n,i,r,s);let a=n;for(;n.prev!==n.next;){const l=n.prev,u=n.next;if(s?Pw(n,i,r,s):Rw(n)){e.push(l.i,n.i,u.i),al(n),n=u.next,a=u.next;continue}if(n=u,n===a){o?o===1?(n=Lw(bs(n),e),sl(n,e,t,i,r,s,2)):o===2&&Nw(n,e,t,i,r,s):sl(bs(n),e,t,i,r,s,1);break}}}function Rw(n){const e=n.prev,t=n,i=n.next;if(Vt(e,t,i)>=0)return!1;const r=e.x,s=t.x,o=i.x,a=e.y,l=t.y,u=i.y,c=Math.min(r,s,o),h=Math.min(a,l,u),f=Math.max(r,s,o),d=Math.max(a,l,u);let m=i.next;for(;m!==e;){if(m.x>=c&&m.x<=f&&m.y>=h&&m.y<=d&&pa(r,a,s,l,o,u,m.x,m.y)&&Vt(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function Pw(n,e,t,i){const r=n.prev,s=n,o=n.next;if(Vt(r,s,o)>=0)return!1;const a=r.x,l=s.x,u=o.x,c=r.y,h=s.y,f=o.y,d=Math.min(a,l,u),m=Math.min(c,h,f),M=Math.max(a,l,u),v=Math.max(c,h,f),p=Gd(d,m,e,t,i),g=Gd(M,v,e,t,i);let _=n.prevZ,y=n.nextZ;for(;_&&_.z>=p&&y&&y.z<=g;){if(_.x>=d&&_.x<=M&&_.y>=m&&_.y<=v&&_!==r&&_!==o&&pa(a,c,l,h,u,f,_.x,_.y)&&Vt(_.prev,_,_.next)>=0||(_=_.prevZ,y.x>=d&&y.x<=M&&y.y>=m&&y.y<=v&&y!==r&&y!==o&&pa(a,c,l,h,u,f,y.x,y.y)&&Vt(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;_&&_.z>=p;){if(_.x>=d&&_.x<=M&&_.y>=m&&_.y<=v&&_!==r&&_!==o&&pa(a,c,l,h,u,f,_.x,_.y)&&Vt(_.prev,_,_.next)>=0)return!1;_=_.prevZ}for(;y&&y.z<=g;){if(y.x>=d&&y.x<=M&&y.y>=m&&y.y<=v&&y!==r&&y!==o&&pa(a,c,l,h,u,f,y.x,y.y)&&Vt(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function Lw(n,e){let t=n;do{const i=t.prev,r=t.next.next;!Co(i,r)&&ry(i,t,t.next,r)&&ol(i,r)&&ol(r,i)&&(e.push(i.i,t.i,r.i),al(t),al(t.next),t=n=r),t=t.next}while(t!==n);return bs(t)}function Nw(n,e,t,i,r,s){let o=n;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&Hw(o,a)){let l=sy(o,a);o=bs(o,o.next),l=bs(l,l.next),sl(o,e,t,i,r,s,0),sl(l,e,t,i,r,s,0);return}a=a.next}o=o.next}while(o!==n)}function Dw(n,e,t,i){const r=[];for(let s=0,o=e.length;s<o;s++){const a=e[s]*i,l=s<o-1?e[s+1]*i:n.length,u=ny(n,a,l,i,!1);u===u.next&&(u.steiner=!0),r.push(zw(u))}r.sort(Iw);for(let s=0;s<r.length;s++)t=Uw(r[s],t);return t}function Iw(n,e){let t=n.x-e.x;if(t===0&&(t=n.y-e.y,t===0)){const i=(n.next.y-n.y)/(n.next.x-n.x),r=(e.next.y-e.y)/(e.next.x-e.x);t=i-r}return t}function Uw(n,e){const t=Fw(n,e);if(!t)return e;const i=sy(t,n);return bs(i,i.next),bs(t,t.next)}function Fw(n,e){let t=e;const i=n.x,r=n.y;let s=-1/0,o;if(Co(n,t))return t;do{if(Co(n,t.next))return t.next;if(r<=t.y&&r>=t.next.y&&t.next.y!==t.y){const h=t.x+(r-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(h<=i&&h>s&&(s=h,o=t.x<t.next.x?t:t.next,h===i))return o}t=t.next}while(t!==e);if(!o)return null;const a=o,l=o.x,u=o.y;let c=1/0;t=o;do{if(i>=t.x&&t.x>=l&&i!==t.x&&iy(r<u?i:s,r,l,u,r<u?s:i,r,t.x,t.y)){const h=Math.abs(r-t.y)/(i-t.x);ol(t,n)&&(h<c||h===c&&(t.x>o.x||t.x===o.x&&Ow(o,t)))&&(o=t,c=h)}t=t.next}while(t!==a);return o}function Ow(n,e){return Vt(n.prev,n,e.prev)<0&&Vt(e.next,n,n.next)<0}function Bw(n,e,t,i){let r=n;do r.z===0&&(r.z=Gd(r.x,r.y,e,t,i)),r.prevZ=r.prev,r.nextZ=r.next,r=r.next;while(r!==n);r.prevZ.nextZ=null,r.prevZ=null,kw(r)}function kw(n){let e,t=1;do{let i=n,r;n=null;let s=null;for(e=0;i;){e++;let o=i,a=0;for(let u=0;u<t&&(a++,o=o.nextZ,!!o);u++);let l=t;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||i.z<=o.z)?(r=i,i=i.nextZ,a--):(r=o,o=o.nextZ,l--),s?s.nextZ=r:n=r,r.prevZ=s,s=r;i=o}s.nextZ=null,t*=2}while(e>1);return n}function Gd(n,e,t,i,r){return n=(n-t)*r|0,e=(e-i)*r|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,n|e<<1}function zw(n){let e=n,t=n;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==n);return t}function iy(n,e,t,i,r,s,o,a){return(r-o)*(e-a)>=(n-o)*(s-a)&&(n-o)*(i-a)>=(t-o)*(e-a)&&(t-o)*(s-a)>=(r-o)*(i-a)}function pa(n,e,t,i,r,s,o,a){return!(n===o&&e===a)&&iy(n,e,t,i,r,s,o,a)}function Hw(n,e){return n.next.i!==e.i&&n.prev.i!==e.i&&!Gw(n,e)&&(ol(n,e)&&ol(e,n)&&Vw(n,e)&&(Vt(n.prev,n,e.prev)||Vt(n,e.prev,e))||Co(n,e)&&Vt(n.prev,n,n.next)>0&&Vt(e.prev,e,e.next)>0)}function Vt(n,e,t){return(e.y-n.y)*(t.x-e.x)-(e.x-n.x)*(t.y-e.y)}function Co(n,e){return n.x===e.x&&n.y===e.y}function ry(n,e,t,i){const r=lu(Vt(n,e,t)),s=lu(Vt(n,e,i)),o=lu(Vt(t,i,n)),a=lu(Vt(t,i,e));return!!(r!==s&&o!==a||r===0&&au(n,t,e)||s===0&&au(n,i,e)||o===0&&au(t,n,i)||a===0&&au(t,e,i))}function au(n,e,t){return e.x<=Math.max(n.x,t.x)&&e.x>=Math.min(n.x,t.x)&&e.y<=Math.max(n.y,t.y)&&e.y>=Math.min(n.y,t.y)}function lu(n){return n>0?1:n<0?-1:0}function Gw(n,e){let t=n;do{if(t.i!==n.i&&t.next.i!==n.i&&t.i!==e.i&&t.next.i!==e.i&&ry(t,t.next,n,e))return!0;t=t.next}while(t!==n);return!1}function ol(n,e){return Vt(n.prev,n,n.next)<0?Vt(n,e,n.next)>=0&&Vt(n,n.prev,e)>=0:Vt(n,e,n.prev)<0||Vt(n,n.next,e)<0}function Vw(n,e){let t=n,i=!1;const r=(n.x+e.x)/2,s=(n.y+e.y)/2;do t.y>s!=t.next.y>s&&t.next.y!==t.y&&r<(t.next.x-t.x)*(s-t.y)/(t.next.y-t.y)+t.x&&(i=!i),t=t.next;while(t!==n);return i}function sy(n,e){const t=Vd(n.i,n.x,n.y),i=Vd(e.i,e.x,e.y),r=n.next,s=e.prev;return n.next=e,e.prev=n,t.next=r,r.prev=t,i.next=t,t.prev=i,s.next=i,i.prev=s,i}function wg(n,e,t,i){const r=Vd(n,e,t);return i?(r.next=i.next,r.prev=i,i.next.prev=r,i.next=r):(r.prev=r,r.next=r),r}function al(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function Vd(n,e,t){return{i:n,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Ww(n,e,t,i){let r=0;for(let s=e,o=t-i;s<t;s+=i)r+=(n[o]-n[s])*(n[s+1]+n[o+1]),o=s;return r}class Xw{static triangulate(e,t,i=2){return Cw(e,t,i)}}class Pa{static area(e){const t=e.length;let i=0;for(let r=t-1,s=0;s<t;r=s++)i+=e[r].x*e[s].y-e[s].x*e[r].y;return i*.5}static isClockWise(e){return Pa.area(e)<0}static triangulateShape(e,t){const i=[],r=[],s=[];Eg(e),Tg(i,e);let o=e.length;t.forEach(Eg);for(let l=0;l<t.length;l++)r.push(o),o+=t[l].length,Tg(i,t[l]);const a=Xw.triangulate(i,r);for(let l=0;l<a.length;l+=3)s.push(a.slice(l,l+3));return s}}function Eg(n){const e=n.length;e>2&&n[e-1].equals(n[0])&&n.pop()}function Tg(n,e){for(let t=0;t<e.length;t++)n.push(e[t].x),n.push(e[t].y)}class mm extends zc{constructor(e=1,t=0){const i=(1+Math.sqrt(5))/2,r=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],s=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(r,s,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new mm(e.radius,e.detail)}}class Yi extends Dt{constructor(e=1,t=1,i=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:r};const s=e/2,o=t/2,a=Math.floor(i),l=Math.floor(r),u=a+1,c=l+1,h=e/a,f=t/l,d=[],m=[],M=[],v=[];for(let p=0;p<c;p++){const g=p*f-o;for(let _=0;_<u;_++){const y=_*h-s;m.push(y,-g,0),M.push(0,0,1),v.push(_/a),v.push(1-p/l)}}for(let p=0;p<l;p++)for(let g=0;g<a;g++){const _=g+u*p,y=g+u*(p+1),E=g+1+u*(p+1),w=g+1+u*p;d.push(_,y,w),d.push(y,E,w)}this.setIndex(d),this.setAttribute("position",new et(m,3)),this.setAttribute("normal",new et(M,3)),this.setAttribute("uv",new et(v,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Yi(e.width,e.height,e.widthSegments,e.heightSegments)}}class gm extends Dt{constructor(e=new ty([new Ee(0,.5),new Ee(-.5,-.5),new Ee(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};const i=[],r=[],s=[],o=[];let a=0,l=0;if(Array.isArray(e)===!1)u(e);else for(let c=0;c<e.length;c++)u(e[c]),this.addGroup(a,l,c),a+=l,l=0;this.setIndex(i),this.setAttribute("position",new et(r,3)),this.setAttribute("normal",new et(s,3)),this.setAttribute("uv",new et(o,2));function u(c){const h=r.length/3,f=c.extractPoints(t);let d=f.shape;const m=f.holes;Pa.isClockWise(d)===!1&&(d=d.reverse());for(let v=0,p=m.length;v<p;v++){const g=m[v];Pa.isClockWise(g)===!0&&(m[v]=g.reverse())}const M=Pa.triangulateShape(d,m);for(let v=0,p=m.length;v<p;v++){const g=m[v];d=d.concat(g)}for(let v=0,p=d.length;v<p;v++){const g=d[v];r.push(g.x,g.y,0),s.push(0,0,1),o.push(g.x,g.y)}for(let v=0,p=M.length;v<p;v++){const g=M[v],_=g[0]+h,y=g[1]+h,E=g[2]+h;i.push(_,y,E),l+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON(),t=this.parameters.shapes;return Yw(t,e)}static fromJSON(e,t){const i=[];for(let r=0,s=e.shapes.length;r<s;r++){const o=t[e.shapes[r]];i.push(o)}return new gm(i,e.curveSegments)}}function Yw(n,e){if(e.shapes=[],Array.isArray(n))for(let t=0,i=n.length;t<i;t++){const r=n[t];e.shapes.push(r.uuid)}else e.shapes.push(n.uuid);return e}class ai extends Dt{constructor(e=1,t=32,i=16,r=0,s=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:r,phiLength:s,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));const l=Math.min(o+a,Math.PI);let u=0;const c=[],h=new P,f=new P,d=[],m=[],M=[],v=[];for(let p=0;p<=i;p++){const g=[],_=p/i,y=o+_*a,E=e*Math.cos(y),w=Math.sqrt(e*e-E*E);let x=0;p===0&&o===0?x=.5/t:p===i&&l===Math.PI&&(x=-.5/t);for(let S=0;S<=t;S++){const R=S/t,b=r+R*s;h.x=-w*Math.cos(b),h.y=E,h.z=w*Math.sin(b),m.push(h.x,h.y,h.z),f.copy(h).normalize(),M.push(f.x,f.y,f.z),v.push(R+x,1-_),g.push(u++)}c.push(g)}for(let p=0;p<i;p++)for(let g=0;g<t;g++){const _=c[p][g+1],y=c[p][g],E=c[p+1][g],w=c[p+1][g+1];(p!==0||o>0)&&d.push(_,y,w),(p!==i-1||l<Math.PI)&&d.push(y,E,w)}this.setIndex(d),this.setAttribute("position",new et(m,3)),this.setAttribute("normal",new et(M,3)),this.setAttribute("uv",new et(v,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ai(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class La extends Dt{constructor(e=1,t=.4,i=12,r=48,s=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:r,arc:s,thetaStart:o,thetaLength:a},i=Math.floor(i),r=Math.floor(r);const l=[],u=[],c=[],h=[],f=new P,d=new P,m=new P;for(let M=0;M<=i;M++){const v=o+M/i*a;for(let p=0;p<=r;p++){const g=p/r*s;d.x=(e+t*Math.cos(v))*Math.cos(g),d.y=(e+t*Math.cos(v))*Math.sin(g),d.z=t*Math.sin(v),u.push(d.x,d.y,d.z),f.x=e*Math.cos(g),f.y=e*Math.sin(g),m.subVectors(d,f).normalize(),c.push(m.x,m.y,m.z),h.push(p/r),h.push(M/i)}}for(let M=1;M<=i;M++)for(let v=1;v<=r;v++){const p=(r+1)*M+v-1,g=(r+1)*(M-1)+v-1,_=(r+1)*(M-1)+v,y=(r+1)*M+v;l.push(p,g,y),l.push(g,_,y)}this.setIndex(l),this.setAttribute("position",new et(u,3)),this.setAttribute("normal",new et(c,3)),this.setAttribute("uv",new et(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new La(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}}class _l extends Dt{constructor(e=new pm(new P(-1,-1,0),new P(-1,1,0),new P(1,1,0)),t=64,i=1,r=8,s=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:i,radialSegments:r,closed:s};const o=e.computeFrenetFrames(t,s);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;const a=new P,l=new P,u=new Ee;let c=new P;const h=[],f=[],d=[],m=[];M(),this.setIndex(m),this.setAttribute("position",new et(h,3)),this.setAttribute("normal",new et(f,3)),this.setAttribute("uv",new et(d,2));function M(){for(let _=0;_<t;_++)v(_);v(s===!1?t:0),g(),p()}function v(_){c=e.getPointAt(_/t,c);const y=o.normals[_],E=o.binormals[_];for(let w=0;w<=r;w++){const x=w/r*Math.PI*2,S=Math.sin(x),R=-Math.cos(x);l.x=R*y.x+S*E.x,l.y=R*y.y+S*E.y,l.z=R*y.z+S*E.z,l.normalize(),f.push(l.x,l.y,l.z),a.x=c.x+i*l.x,a.y=c.y+i*l.y,a.z=c.z+i*l.z,h.push(a.x,a.y,a.z)}}function p(){for(let _=1;_<=t;_++)for(let y=1;y<=r;y++){const E=(r+1)*(_-1)+(y-1),w=(r+1)*_+(y-1),x=(r+1)*_+y,S=(r+1)*(_-1)+y;m.push(E,w,S),m.push(w,x,S)}}function g(){for(let _=0;_<=t;_++)for(let y=0;y<=r;y++)u.x=_/t,u.y=y/r,d.push(u.x,u.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new _l(new Hd[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}}function Ro(n){const e={};for(const t in n){e[t]={};for(const i in n[t]){const r=n[t][i];if(Ag(r))r.isRenderTargetTexture?(Ze("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=r.clone();else if(Array.isArray(r))if(Ag(r[0])){const s=[];for(let o=0,a=r.length;o<a;o++)s[o]=r[o].clone();e[t][i]=s}else e[t][i]=r.slice();else e[t][i]=r}}return e}function Un(n){const e={};for(let t=0;t<n.length;t++){const i=Ro(n[t]);for(const r in i)e[r]=i[r]}return e}function Ag(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function qw(n){const e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function oy(n){const e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:mt.workingColorSpace}const ll={clone:Ro,merge:Un};var $w=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Kw=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class kn extends Zi{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=$w,this.fragmentShader=Kw,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Ro(e.uniforms),this.uniformsGroups=qw(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const r in this.uniforms){const o=this.uniforms[r].value;o&&o.isTexture?t.uniforms[r]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[r]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[r]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[r]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[r]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[r]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[r]={type:"m4",value:o.toArray()}:t.uniforms[r]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const i={};for(const r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(const i in e.uniforms){const r=e.uniforms[i];switch(this.uniforms[i]={},r.type){case"t":this.uniforms[i].value=t[r.value]||null;break;case"c":this.uniforms[i].value=new De().setHex(r.value);break;case"v2":this.uniforms[i].value=new Ee().fromArray(r.value);break;case"v3":this.uniforms[i].value=new P().fromArray(r.value);break;case"v4":this.uniforms[i].value=new Ht().fromArray(r.value);break;case"m3":this.uniforms[i].value=new nt().fromArray(r.value);break;case"m4":this.uniforms[i].value=new ht().fromArray(r.value);break;default:this.uniforms[i].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(const i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}}class ay extends kn{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class lt extends Zi{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new De(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new De(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=To,this.normalScale=new Ee(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new xi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class Zw extends Zi{constructor(e){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new De(16777215),this.specular=new De(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new De(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=To,this.normalScale=new Ee(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new xi,this.combine=Bc,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.specular.copy(e.specular),this.shininess=e.shininess,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class bg extends Zi{constructor(e){super(),this.isMeshToonMaterial=!0,this.defines={TOON:""},this.type="MeshToonMaterial",this.color=new De(16777215),this.map=null,this.gradientMap=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new De(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=To,this.normalScale=new Ee(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.gradientMap=e.gradientMap,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.alphaMap=e.alphaMap,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}class Jw extends Zi{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new De(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new De(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=To,this.normalScale=new Ee(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new xi,this.combine=Bc,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class Qw extends Zi{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=R1,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class jw extends Zi{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}class Gc extends on{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new De(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}}class ly extends Gc{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(on.DEFAULT_UP),this.updateMatrix(),this.groundColor=new De(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){const t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}}const qh=new ht,Cg=new P,Rg=new P;class uy{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ee(512,512),this.mapType=ni,this.map=null,this.mapPass=null,this.matrix=new ht,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new rl,this._frameExtents=new Ee(1,1),this._viewportCount=1,this._viewports=[new Ht(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera;Cg.setFromMatrixPosition(e.matrixWorld),t.position.copy(Cg),Rg.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Rg),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,i,r){qh.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),i.setFromProjectionMatrix(qh,e.coordinateSystem,e.reversedDepth);const s=this._frameExtents,o=r?r.z/s.x:1,a=r?r.w/s.y:1,l=r?r.x/s.x:0,u=r?r.y/s.y:0;e.coordinateSystem===nl||e.reversedDepth?t.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+u,0,0,1,0,0,0,0,1):t.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+u,0,0,.5,.5,0,0,0,1),t.multiply(qh)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}const uu=new P,cu=new Vn,ki=new P;class cy extends on{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ht,this.projectionMatrix=new ht,this.projectionMatrixInverse=new ht,this.coordinateSystem=Ii,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(uu,cu,ki),ki.x===1&&ki.y===1&&ki.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(uu,cu,ki.set(1,1,1)).invert()}updateWorldMatrix(e,t,i=!1){super.updateWorldMatrix(e,t,i),this.matrixWorld.decompose(uu,cu,ki),ki.x===1&&ki.y===1&&ki.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(uu,cu,ki.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}}const Ar=new P,Pg=new Ee,Lg=new Ee;class ti extends cy{constructor(e=50,t=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=kd*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(Mh*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return kd*2*Math.atan(Math.tan(Mh*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){Ar.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Ar.x,Ar.y).multiplyScalar(-e/Ar.z),Ar.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Ar.x,Ar.y).multiplyScalar(-e/Ar.z)}getViewSize(e,t){return this.getViewBounds(e,Pg,Lg),t.subVectors(Lg,Pg)}setViewOffset(e,t,i,r,s,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(Mh*.5*this.fov)/this.zoom,i=2*t,r=this.aspect*i,s=-.5*r;const o=this.view;if(this.view!==null&&this.view.enabled){const l=o.fullWidth,u=o.fullHeight;s+=o.offsetX*r/l,t-=o.offsetY*i/u,r*=o.width/l,i*=o.height/u}const a=this.filmOffset;a!==0&&(s+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}class eE extends uy{constructor(){super(new ti(90,1,.5,500)),this.isPointLightShadow=!0}}class tE extends Gc{constructor(e,t,i=0,r=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=r,this.shadow=new eE}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}}class vm extends cy{constructor(e=-1,t=1,i=1,r=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=r,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,r,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2;let s=i-e,o=i+e,a=r+t,l=r-t;if(this.view!==null&&this.view.enabled){const u=(this.right-this.left)/this.view.fullWidth/this.zoom,c=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=u*this.view.offsetX,o=s+u*this.view.width,a-=c*this.view.offsetY,l=a-c*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class nE extends uy{constructor(){super(new vm(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Wd extends Gc{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(on.DEFAULT_UP),this.updateMatrix(),this.target=new on,this.shadow=new nE}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}}const Xs=-90,Ys=1;class Xd extends on{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const r=new ti(Xs,Ys,e,t);r.layers=this.layers,this.add(r);const s=new ti(Xs,Ys,e,t);s.layers=this.layers,this.add(s);const o=new ti(Xs,Ys,e,t);o.layers=this.layers,this.add(o);const a=new ti(Xs,Ys,e,t);a.layers=this.layers,this.add(a);const l=new ti(Xs,Ys,e,t);l.layers=this.layers,this.add(l);const u=new ti(Xs,Ys,e,t);u.layers=this.layers,this.add(u)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[i,r,s,o,a,l]=t;for(const u of t)this.remove(u);if(e===Ii)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===nl)i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const u of t)this.add(u),u.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[s,o,a,l,u,c]=this.children,h=e.getRenderTarget(),f=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;const M=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let v=!1;e.isWebGLRenderer===!0?v=e.state.buffers.depth.getReversed():v=e.reversedDepthBuffer,e.setRenderTarget(i,0,r),v&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(i,1,r),v&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(i,2,r),v&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(i,3,r),v&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(i,4,r),v&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),i.texture.mipmapsAutoUpdate=M,e.setRenderTarget(i,5,r),v&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),e.setRenderTarget(h,f,d),e.xr.enabled=m,i.texture.needsPMREMUpdate=!0}}class iE extends ti{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}}class rE{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(e){this._document=e,e.hidden!==void 0&&(this._pageVisibilityHandler=sE.bind(this),e.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(e){return this._timescale=e,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(e){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(e!==void 0?e:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}}function sE(){this._document.hidden===!1&&this.reset()}function Ng(n,e,t,i){const r=oE(i);switch(t){case Fx:return n*e;case jp:return n*e/r.components*r.byteLength;case em:return n*e/r.components*r.byteLength;case As:return n*e*2/r.components*r.byteLength;case tm:return n*e*2/r.components*r.byteLength;case Ox:return n*e*3/r.components*r.byteLength;case Di:return n*e*4/r.components*r.byteLength;case nm:return n*e*4/r.components*r.byteLength;case Iu:case Uu:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Fu:case Ou:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case cd:case fd:return Math.max(n,16)*Math.max(e,8)/4;case ud:case hd:return Math.max(n,8)*Math.max(e,8)/2;case dd:case pd:case gd:case vd:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case md:case hc:case _d:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case xd:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case yd:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case Md:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case Sd:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case wd:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case Ed:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case Td:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case Ad:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case bd:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case Cd:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case Rd:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case Pd:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case Ld:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case Nd:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case Dd:case Id:case Ud:return Math.ceil(n/4)*Math.ceil(e/4)*16;case Fd:case Od:return Math.ceil(n/4)*Math.ceil(e/4)*8;case fc:case Bd:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function oE(n){switch(n){case ni:case Nx:return{byteLength:1,components:1};case tl:case Dx:case Hn:return{byteLength:2,components:1};case Jp:case Qp:return{byteLength:2,components:4};case Ki:case Zp:case Ni:return{byteLength:4,components:1};case Ix:case Ux:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Vp}}));typeof window<"u"&&(window.__THREE__?Ze("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Vp);/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function hy(){let n=null,e=!1,t=null,i=null;function r(s,o){i=n.requestAnimationFrame(r),t(s,o)}return{start:function(){e!==!0&&t!==null&&n!==null&&(i=n.requestAnimationFrame(r),e=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){n=s}}}function aE(n){const e=new WeakMap;function t(a,l){const u=a.array,c=a.usage,h=u.byteLength,f=n.createBuffer();n.bindBuffer(l,f),n.bufferData(l,u,c),a.onUploadCallback();let d;if(u instanceof Float32Array)d=n.FLOAT;else if(typeof Float16Array<"u"&&u instanceof Float16Array)d=n.HALF_FLOAT;else if(u instanceof Uint16Array)a.isFloat16BufferAttribute?d=n.HALF_FLOAT:d=n.UNSIGNED_SHORT;else if(u instanceof Int16Array)d=n.SHORT;else if(u instanceof Uint32Array)d=n.UNSIGNED_INT;else if(u instanceof Int32Array)d=n.INT;else if(u instanceof Int8Array)d=n.BYTE;else if(u instanceof Uint8Array)d=n.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)d=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:f,type:d,bytesPerElement:u.BYTES_PER_ELEMENT,version:a.version,size:h}}function i(a,l,u){const c=l.array,h=l.updateRanges;if(n.bindBuffer(u,a),h.length===0)n.bufferSubData(u,0,c);else{h.sort((d,m)=>d.start-m.start);let f=0;for(let d=1;d<h.length;d++){const m=h[f],M=h[d];M.start<=m.start+m.count+1?m.count=Math.max(m.count,M.start+M.count-m.start):(++f,h[f]=M)}h.length=f+1;for(let d=0,m=h.length;d<m;d++){const M=h[d];n.bufferSubData(u,M.start*c.BYTES_PER_ELEMENT,c,M.start,M.count)}l.clearUpdateRanges()}l.onUploadCallback()}function r(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function s(a){a.isInterleavedBufferAttribute&&(a=a.data);const l=e.get(a);l&&(n.deleteBuffer(l.buffer),e.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const c=e.get(a);(!c||c.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const u=e.get(a);if(u===void 0)e.set(a,t(a,l));else if(u.version<a.version){if(u.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(u.buffer,a,l),u.version=a.version}}return{get:r,remove:s,update:o}}var lE=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,uE=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,cE=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,hE=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,fE=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,dE=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,pE=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,mE=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,gE=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,vE=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,_E=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,xE=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,yE=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,ME=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,SE=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,wE=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,EE=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,TE=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,AE=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,bE=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,CE=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,RE=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,PE=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,LE=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,NE=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,DE=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,IE=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,UE=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,FE=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,OE="gl_FragColor = linearToOutputTexel( gl_FragColor );",BE=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,kE=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,zE=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,HE=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,GE=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,VE=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,WE=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,XE=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,YE=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,qE=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,$E=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,KE=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,ZE=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,JE=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,QE=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif
#include <lightprobes_pars_fragment>`,jE=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					vec3 bentNormal = cross( bitangent, viewDir );
					bentNormal = normalize( cross( bentNormal, bitangent ) );
					bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
					return getIBLRetroRadiance( viewDir, bentNormal, roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,eT=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,tT=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,nT=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,iT=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,rT=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,sT=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = max( material.clearcoatRoughness, 0.045 );
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
 	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuse = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness ) * ( 1.0 - totalScatteringDielectric );
	#else
		vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	#endif
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,oT=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = texture2D( dfgLUT, vec2( material.roughness, dotNVms ) ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,aT=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,lT=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,uT=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5;
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,cT=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,hT=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,fT=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,dT=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,pT=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,mT=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,gT=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,vT=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,_T=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,xT=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,yT=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,MT=`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,ST=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,wT=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,ET=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,TT=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,AT=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,bT=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,CT=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,RT=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,PT=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,LT=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,NT=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,DT=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,IT=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,UT=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,FT=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,OT=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,BT=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,kT=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,zT=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,HT=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,GT=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,VT=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,WT=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,XT=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,YT=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,qT=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,$T=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,KT=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,ZT=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,JT=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,QT=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,jT=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,eA=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,tA=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,nA=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,iA=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,rA=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,sA=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,oA=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const aA=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,lA=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,uA=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cA=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,hA=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,fA=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,dA=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,pA=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,mA=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,gA=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,vA=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,_A=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,xA=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,yA=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,MA=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,SA=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,wA=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,EA=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,TA=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,AA=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,bA=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,CA=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,RA=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,PA=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,LA=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,NA=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,DA=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,IA=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,UA=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,FA=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,OA=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,BA=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,kA=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,zA=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,ut={alphahash_fragment:lE,alphahash_pars_fragment:uE,alphamap_fragment:cE,alphamap_pars_fragment:hE,alphatest_fragment:fE,alphatest_pars_fragment:dE,aomap_fragment:pE,aomap_pars_fragment:mE,batching_pars_vertex:gE,batching_vertex:vE,begin_vertex:_E,beginnormal_vertex:xE,bsdfs:yE,iridescence_fragment:ME,bumpmap_pars_fragment:SE,clipping_planes_fragment:wE,clipping_planes_pars_fragment:EE,clipping_planes_pars_vertex:TE,clipping_planes_vertex:AE,color_fragment:bE,color_pars_fragment:CE,color_pars_vertex:RE,color_vertex:PE,common:LE,defaultnormal_vertex:NE,displacementmap_pars_vertex:DE,displacementmap_vertex:IE,emissivemap_fragment:UE,emissivemap_pars_fragment:FE,colorspace_fragment:OE,colorspace_pars_fragment:BE,envmap_fragment:kE,envmap_common_pars_fragment:zE,envmap_pars_fragment:HE,envmap_pars_vertex:GE,envmap_physical_pars_fragment:jE,envmap_vertex:VE,fog_vertex:WE,fog_pars_vertex:XE,fog_fragment:YE,fog_pars_fragment:qE,gradientmap_pars_fragment:$E,lightmap_pars_fragment:KE,lights_lambert_fragment:ZE,lights_lambert_pars_fragment:JE,lights_pars_begin:QE,lights_toon_fragment:eT,lights_toon_pars_fragment:tT,lights_phong_fragment:nT,lights_phong_pars_fragment:iT,lights_physical_fragment:rT,lights_physical_pars_fragment:sT,lights_fragment_begin:oT,lights_fragment_maps:aT,lights_fragment_end:lT,lightprobes_pars_fragment:uT,logdepthbuf_fragment:cT,logdepthbuf_pars_fragment:hT,logdepthbuf_pars_vertex:fT,logdepthbuf_vertex:dT,map_fragment:pT,map_pars_fragment:mT,map_particle_fragment:gT,map_particle_pars_fragment:vT,metalnessmap_fragment:_T,metalnessmap_pars_fragment:xT,morphinstance_vertex:yT,morphcolor_vertex:MT,morphnormal_vertex:ST,morphtarget_pars_vertex:wT,morphtarget_vertex:ET,normal_fragment_begin:TT,normal_fragment_maps:AT,normal_pars_fragment:bT,normal_pars_vertex:CT,normal_vertex:RT,normalmap_pars_fragment:PT,clearcoat_normal_fragment_begin:LT,clearcoat_normal_fragment_maps:NT,clearcoat_pars_fragment:DT,iridescence_pars_fragment:IT,opaque_fragment:UT,packing:FT,premultiplied_alpha_fragment:OT,project_vertex:BT,dithering_fragment:kT,dithering_pars_fragment:zT,roughnessmap_fragment:HT,roughnessmap_pars_fragment:GT,shadowmap_pars_fragment:VT,shadowmap_pars_vertex:WT,shadowmap_vertex:XT,shadowmask_pars_fragment:YT,skinbase_vertex:qT,skinning_pars_vertex:$T,skinning_vertex:KT,skinnormal_vertex:ZT,specularmap_fragment:JT,specularmap_pars_fragment:QT,tonemapping_fragment:jT,tonemapping_pars_fragment:eA,transmission_fragment:tA,transmission_pars_fragment:nA,uv_pars_fragment:iA,uv_pars_vertex:rA,uv_vertex:sA,worldpos_vertex:oA,background_vert:aA,background_frag:lA,backgroundCube_vert:uA,backgroundCube_frag:cA,cube_vert:hA,cube_frag:fA,depth_vert:dA,depth_frag:pA,distance_vert:mA,distance_frag:gA,equirect_vert:vA,equirect_frag:_A,linedashed_vert:xA,linedashed_frag:yA,meshbasic_vert:MA,meshbasic_frag:SA,meshlambert_vert:wA,meshlambert_frag:EA,meshmatcap_vert:TA,meshmatcap_frag:AA,meshnormal_vert:bA,meshnormal_frag:CA,meshphong_vert:RA,meshphong_frag:PA,meshphysical_vert:LA,meshphysical_frag:NA,meshtoon_vert:DA,meshtoon_frag:IA,points_vert:UA,points_frag:FA,shadow_vert:OA,shadow_frag:BA,sprite_vert:kA,sprite_frag:zA},Re={common:{diffuse:{value:new De(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new nt},alphaMap:{value:null},alphaMapTransform:{value:new nt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new nt}},envmap:{envMap:{value:null},envMapRotation:{value:new nt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new nt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new nt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new nt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new nt},normalScale:{value:new Ee(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new nt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new nt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new nt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new nt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new De(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new De(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new nt},alphaTest:{value:0},uvTransform:{value:new nt}},sprite:{diffuse:{value:new De(16777215)},opacity:{value:1},center:{value:new Ee(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new nt},alphaMap:{value:null},alphaMapTransform:{value:new nt},alphaTest:{value:0}}},Vi={basic:{uniforms:Un([Re.common,Re.specularmap,Re.envmap,Re.aomap,Re.lightmap,Re.fog]),vertexShader:ut.meshbasic_vert,fragmentShader:ut.meshbasic_frag},lambert:{uniforms:Un([Re.common,Re.specularmap,Re.envmap,Re.aomap,Re.lightmap,Re.emissivemap,Re.bumpmap,Re.normalmap,Re.displacementmap,Re.fog,Re.lights,{emissive:{value:new De(0)},envMapIntensity:{value:1}}]),vertexShader:ut.meshlambert_vert,fragmentShader:ut.meshlambert_frag},phong:{uniforms:Un([Re.common,Re.specularmap,Re.envmap,Re.aomap,Re.lightmap,Re.emissivemap,Re.bumpmap,Re.normalmap,Re.displacementmap,Re.fog,Re.lights,{emissive:{value:new De(0)},specular:{value:new De(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ut.meshphong_vert,fragmentShader:ut.meshphong_frag},standard:{uniforms:Un([Re.common,Re.envmap,Re.aomap,Re.lightmap,Re.emissivemap,Re.bumpmap,Re.normalmap,Re.displacementmap,Re.roughnessmap,Re.metalnessmap,Re.fog,Re.lights,{emissive:{value:new De(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ut.meshphysical_vert,fragmentShader:ut.meshphysical_frag},toon:{uniforms:Un([Re.common,Re.aomap,Re.lightmap,Re.emissivemap,Re.bumpmap,Re.normalmap,Re.displacementmap,Re.gradientmap,Re.fog,Re.lights,{emissive:{value:new De(0)}}]),vertexShader:ut.meshtoon_vert,fragmentShader:ut.meshtoon_frag},matcap:{uniforms:Un([Re.common,Re.bumpmap,Re.normalmap,Re.displacementmap,Re.fog,{matcap:{value:null}}]),vertexShader:ut.meshmatcap_vert,fragmentShader:ut.meshmatcap_frag},points:{uniforms:Un([Re.points,Re.fog]),vertexShader:ut.points_vert,fragmentShader:ut.points_frag},dashed:{uniforms:Un([Re.common,Re.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ut.linedashed_vert,fragmentShader:ut.linedashed_frag},depth:{uniforms:Un([Re.common,Re.displacementmap]),vertexShader:ut.depth_vert,fragmentShader:ut.depth_frag},normal:{uniforms:Un([Re.common,Re.bumpmap,Re.normalmap,Re.displacementmap,{opacity:{value:1}}]),vertexShader:ut.meshnormal_vert,fragmentShader:ut.meshnormal_frag},sprite:{uniforms:Un([Re.sprite,Re.fog]),vertexShader:ut.sprite_vert,fragmentShader:ut.sprite_frag},background:{uniforms:{uvTransform:{value:new nt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ut.background_vert,fragmentShader:ut.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new nt}},vertexShader:ut.backgroundCube_vert,fragmentShader:ut.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ut.cube_vert,fragmentShader:ut.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ut.equirect_vert,fragmentShader:ut.equirect_frag},distance:{uniforms:Un([Re.common,Re.displacementmap,{referencePosition:{value:new P},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ut.distance_vert,fragmentShader:ut.distance_frag},shadow:{uniforms:Un([Re.lights,Re.fog,{color:{value:new De(0)},opacity:{value:1}}]),vertexShader:ut.shadow_vert,fragmentShader:ut.shadow_frag}};Vi.physical={uniforms:Un([Vi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new nt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new nt},clearcoatNormalScale:{value:new Ee(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new nt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new nt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new nt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new nt},sheen:{value:0},sheenColor:{value:new De(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new nt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new nt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new nt},transmissionSamplerSize:{value:new Ee},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new nt},attenuationDistance:{value:0},attenuationColor:{value:new De(0)},specularColor:{value:new De(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new nt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new nt},anisotropyVector:{value:new Ee},anisotropyMap:{value:null},anisotropyMapTransform:{value:new nt}}]),vertexShader:ut.meshphysical_vert,fragmentShader:ut.meshphysical_frag};const hu={r:0,b:0,g:0},HA=new ht,fy=new nt;fy.set(-1,0,0,0,1,0,0,0,1);function GA(n,e,t,i,r,s){const o=new De(0);let a=r===!0?0:1,l,u,c=null,h=0,f=null;function d(g){let _=g.isScene===!0?g.background:null;if(_&&_.isTexture){const y=g.backgroundBlurriness>0;_=e.get(_,y)}return _}function m(g){let _=!1;const y=d(g);y===null?v(o,a):y&&y.isColor&&(v(y,1),_=!0);const E=n.xr.getEnvironmentBlendMode();E==="additive"?t.buffers.color.setClear(0,0,0,1,s):E==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,s),(n.autoClear||_)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function M(g,_){const y=d(_);y&&y.isCubeTexture?(u===void 0&&(u=new $e(new Xi(1,1,1),new kn({name:"BackgroundCubeMaterial",uniforms:Ro(Vi.backgroundCube.uniforms),vertexShader:Vi.backgroundCube.vertexShader,fragmentShader:Vi.backgroundCube.fragmentShader,side:Rn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(E,w,x){this.matrixWorld.copyPosition(x.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(u)),u.material.uniforms.envMap.value=y,u.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(HA.makeRotationFromEuler(_.backgroundRotation)).transpose(),y.isRenderTargetTexture===!1&&u.material.uniforms.backgroundRotation.value.premultiply(fy),u.material.toneMapped=mt.getTransfer(y.colorSpace)!==wt,(c!==y||h!==y.version||f!==n.toneMapping)&&(u.material.needsUpdate=!0,c=y,h=y.version,f=n.toneMapping),u.layers.enableAll(),g.unshift(u,u.geometry,u.material,0,0,null)):y&&y.isTexture&&(l===void 0&&(l=new $e(new Yi(2,2),new kn({name:"BackgroundMaterial",uniforms:Ro(Vi.background.uniforms),vertexShader:Vi.background.vertexShader,fragmentShader:Vi.background.fragmentShader,side:Ts,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=y,l.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,l.material.toneMapped=mt.getTransfer(y.colorSpace)!==wt,y.matrixAutoUpdate===!0&&y.updateMatrix(),l.material.uniforms.uvTransform.value.copy(y.matrix),(c!==y||h!==y.version||f!==n.toneMapping)&&(l.material.needsUpdate=!0,c=y,h=y.version,f=n.toneMapping),l.layers.enableAll(),g.unshift(l,l.geometry,l.material,0,0,null))}function v(g,_){g.getRGB(hu,oy(n)),t.buffers.color.setClear(hu.r,hu.g,hu.b,_,s)}function p(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(g,_=1){o.set(g),a=_,v(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(g){a=g,v(o,a)},render:m,addToRenderList:M,dispose:p}}function VA(n,e){const t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},r=f(null);let s=r,o=!1;function a(D,H,X,L,U){let k=!1;const I=h(D,L,X,H);s!==I&&(s=I,u(s.object)),k=d(D,L,X,U),k&&m(D,L,X,U),U!==null&&e.update(U,n.ELEMENT_ARRAY_BUFFER),(k||o)&&(o=!1,y(D,H,X,L),U!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(U).buffer))}function l(){return n.createVertexArray()}function u(D){return n.bindVertexArray(D)}function c(D){return n.deleteVertexArray(D)}function h(D,H,X,L){const U=L.wireframe===!0;let k=i[H.id];k===void 0&&(k={},i[H.id]=k);const I=D.isInstancedMesh===!0?D.id:0;let F=k[I];F===void 0&&(F={},k[I]=F);let N=F[X.id];N===void 0&&(N={},F[X.id]=N);let W=N[U];return W===void 0&&(W=f(l()),N[U]=W),W}function f(D){const H=[],X=[],L=[];for(let U=0;U<t;U++)H[U]=0,X[U]=0,L[U]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:H,enabledAttributes:X,attributeDivisors:L,object:D,attributes:{},index:null}}function d(D,H,X,L){const U=s.attributes,k=H.attributes;let I=0;const F=X.getAttributes();for(const N in F)if(F[N].location>=0){const Z=U[N];let ae=k[N];if(ae===void 0&&(N==="instanceMatrix"&&D.instanceMatrix&&(ae=D.instanceMatrix),N==="instanceColor"&&D.instanceColor&&(ae=D.instanceColor)),Z===void 0||Z.attribute!==ae||ae&&Z.data!==ae.data)return!0;I++}return s.attributesNum!==I||s.index!==L}function m(D,H,X,L){const U={},k=H.attributes;let I=0;const F=X.getAttributes();for(const N in F)if(F[N].location>=0){let Z=k[N];Z===void 0&&(N==="instanceMatrix"&&D.instanceMatrix&&(Z=D.instanceMatrix),N==="instanceColor"&&D.instanceColor&&(Z=D.instanceColor));const ae={};ae.attribute=Z,Z&&Z.data&&(ae.data=Z.data),U[N]=ae,I++}s.attributes=U,s.attributesNum=I,s.index=L}function M(){const D=s.newAttributes;for(let H=0,X=D.length;H<X;H++)D[H]=0}function v(D){p(D,0)}function p(D,H){const X=s.newAttributes,L=s.enabledAttributes,U=s.attributeDivisors;X[D]=1,L[D]===0&&(n.enableVertexAttribArray(D),L[D]=1),U[D]!==H&&(n.vertexAttribDivisor(D,H),U[D]=H)}function g(){const D=s.newAttributes,H=s.enabledAttributes;for(let X=0,L=H.length;X<L;X++)H[X]!==D[X]&&(n.disableVertexAttribArray(X),H[X]=0)}function _(D,H,X,L,U,k,I){I===!0?n.vertexAttribIPointer(D,H,X,U,k):n.vertexAttribPointer(D,H,X,L,U,k)}function y(D,H,X,L){M();const U=L.attributes,k=X.getAttributes(),I=H.defaultAttributeValues;for(const F in k){const N=k[F];if(N.location>=0){let W=U[F];if(W===void 0&&(F==="instanceMatrix"&&D.instanceMatrix&&(W=D.instanceMatrix),F==="instanceColor"&&D.instanceColor&&(W=D.instanceColor)),W!==void 0){const Z=W.normalized,ae=W.itemSize,Le=e.get(W);if(Le===void 0)continue;const Q=Le.buffer,he=Le.type,xe=Le.bytesPerElement,de=he===n.INT||he===n.UNSIGNED_INT||W.gpuType===Zp;if(W.isInterleavedBufferAttribute){const pe=W.data,Ne=pe.isInterleavedBuffer===!0?pe.stride:pe.itemSize,gt=W.offset;if(pe.isInstancedInterleavedBuffer||pe.isInstancedBufferAttribute){for(let ze=0;ze<N.locationSize;ze++)p(N.location+ze,pe.meshPerAttribute);D.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=pe.meshPerAttribute*pe.count)}else for(let ze=0;ze<N.locationSize;ze++)v(N.location+ze);n.bindBuffer(n.ARRAY_BUFFER,Q);for(let ze=0;ze<N.locationSize;ze++)_(N.location+ze,ae/N.locationSize,he,Z,Ne*xe,(gt+ae/N.locationSize*ze)*xe,de)}else{if(W.isInstancedBufferAttribute){for(let pe=0;pe<N.locationSize;pe++)p(N.location+pe,W.meshPerAttribute);D.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=W.meshPerAttribute*W.count)}else for(let pe=0;pe<N.locationSize;pe++)v(N.location+pe);n.bindBuffer(n.ARRAY_BUFFER,Q);for(let pe=0;pe<N.locationSize;pe++)_(N.location+pe,ae/N.locationSize,he,Z,ae*xe,ae/N.locationSize*pe*xe,de)}}else if(I!==void 0){const Z=I[F];if(Z!==void 0)switch(Z.length){case 2:n.vertexAttrib2fv(N.location,Z);break;case 3:n.vertexAttrib3fv(N.location,Z);break;case 4:n.vertexAttrib4fv(N.location,Z);break;default:n.vertexAttrib1fv(N.location,Z)}}}}g()}function E(){R();for(const D in i){const H=i[D];for(const X in H){const L=H[X];for(const U in L){const k=L[U];for(const I in k)c(k[I].object),delete k[I];delete L[U]}}delete i[D]}}function w(D){if(i[D.id]===void 0)return;const H=i[D.id];for(const X in H){const L=H[X];for(const U in L){const k=L[U];for(const I in k)c(k[I].object),delete k[I];delete L[U]}}delete i[D.id]}function x(D){for(const H in i){const X=i[H];for(const L in X){const U=X[L];if(U[D.id]===void 0)continue;const k=U[D.id];for(const I in k)c(k[I].object),delete k[I];delete U[D.id]}}}function S(D){for(const H in i){const X=i[H],L=D.isInstancedMesh===!0?D.id:0,U=X[L];if(U!==void 0){for(const k in U){const I=U[k];for(const F in I)c(I[F].object),delete I[F];delete U[k]}delete X[L],Object.keys(X).length===0&&delete i[H]}}}function R(){b(),o=!0,s!==r&&(s=r,u(s.object))}function b(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:a,reset:R,resetDefaultState:b,dispose:E,releaseStatesOfGeometry:w,releaseStatesOfObject:S,releaseStatesOfProgram:x,initAttributes:M,enableAttribute:v,disableUnusedAttributes:g}}function WA(n,e,t){let i;function r(l){i=l}function s(l,u){n.drawArrays(i,l,u),t.update(u,i,1)}function o(l,u,c){c!==0&&(n.drawArraysInstanced(i,l,u,c),t.update(u,i,c))}function a(l,u,c){if(c===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,u,0,c);let f=0;for(let d=0;d<c;d++)f+=u[d];t.update(f,i,1)}this.setMode=r,this.render=s,this.renderInstances=o,this.renderMultiDraw=a}function XA(n,e,t,i){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){const x=e.get("EXT_texture_filter_anisotropic");r=n.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function o(x){return!(x!==Di&&i.convert(x)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(x){const S=x===Hn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(x!==ni&&x!==Ni&&!S&&i.convert(x)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function l(x){if(x==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let u=t.precision!==void 0?t.precision:"highp";const c=l(u);c!==u&&(Ze("WebGLRenderer:",u,"not supported, using",c,"instead."),u=c);const h=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),f=t.logarithmicDepthBuffer===!0&&h===!1;t.reversedDepthBuffer===!0&&h===!1&&Ze("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&h===!0&&Ze("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");const d=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),m=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),M=n.getParameter(n.MAX_TEXTURE_SIZE),v=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),p=n.getParameter(n.MAX_VERTEX_ATTRIBS),g=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),_=n.getParameter(n.MAX_VARYING_VECTORS),y=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),E=n.getParameter(n.MAX_SAMPLES),w=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:u,logarithmicDepthBuffer:f,reversedDepthBuffer:h,maxTextures:d,maxVertexTextures:m,maxTextureSize:M,maxCubemapSize:v,maxAttributes:p,maxVertexUniforms:g,maxVaryings:_,maxFragmentUniforms:y,maxSamples:E,samples:w}}function YA(n){const e=this;let t=null,i=0,r=!1,s=!1;const o=new Pr,a=new nt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,f){const d=h.length!==0||f||i!==0||r;return r=f,i=h.length,d},this.beginShadows=function(){s=!0,c(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(h,f){t=c(h,f,0)},this.setState=function(h,f,d){const m=h.clippingPlanes,M=h.clipIntersection,v=h.clipShadows,p=n.get(h);if(!r||m===null||m.length===0||s&&!v)s?c(null):u();else{const g=s?0:i,_=g*4;let y=p.clippingState||null;l.value=y,y=c(m,f,_,d);for(let E=0;E!==_;++E)y[E]=t[E];p.clippingState=y,this.numIntersection=M?this.numPlanes:0,this.numPlanes+=g}};function u(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function c(h,f,d,m){const M=h!==null?h.length:0;let v=null;if(M!==0){if(v=l.value,m!==!0||v===null){const p=d+M*4,g=f.matrixWorldInverse;a.getNormalMatrix(g),(v===null||v.length<p)&&(v=new Float32Array(p));for(let _=0,y=d;_!==M;++_,y+=4)o.copy(h[_]).applyMatrix4(g,a),o.normal.toArray(v,y),v[y+3]=o.constant}l.value=v,l.needsUpdate=!0}return e.numPlanes=M,e.numIntersection=0,v}}class _m extends Gn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const i={width:e,height:e,depth:1},r=[i,i,i,i,i,i];this.texture=new $x(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},r=new Xi(5,5,5),s=new kn({name:"CubemapFromEquirect",uniforms:Ro(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Rn,blending:vs});s.uniforms.tEquirect.value=t;const o=new $e(r,s),a=t.minFilter;return t.minFilter===Or&&(t.minFilter=Cn),new Xd(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,i=!0,r=!0){const s=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,i,r);e.setRenderTarget(s)}}const Dg=256,qA=3,$A=20,dy=256,py=16,KA=3,ZA=new P,JA=new De;class ul{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Xd(1,10,null),this._boxMesh=new $e(new Xi(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,i=.1,r=100,s={}){const{size:o=256,position:a=ZA}=s,l=this._renderer;this._setSize(o);const u=this._allocateTarget(),c=this._getSourceTarget(!0);t>0&&(c.texture.mipmapsAutoUpdate=!1);const h=l.autoClear,f=l.autoClearColor,d=l.autoClearDepth,m=l.autoClearStencil,M=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,M===null&&(e.background=l.getClearColor(JA));const v=new Xd(i,r,c);return v.position.copy(a),v.update(l,e),l.autoClear=h,l.autoClearColor=f,l.autoClearDepth=d,l.autoClearStencil=m,e.background=M,t>0&&(c.texture.mipmapsAutoUpdate=!0,this._blur(u,t)),this._applyPMREM(u),u}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Fg(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Ug(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Dg,V1(e))}_fromTexture(e,t){e.mapping===wo||e.mapping===ja?this._setSize(e.image.length===0?Dg:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);const i=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(i),i}_allocateTarget(){const e=this._cubeSize,t=Ig(e,!1,!1),i=Math.log2(e)-qA;for(let r=0;r<=i;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){const t=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==t||e&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=Ig(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,i){const r=this._boxMesh,s=this._cubeCamera;r.material=i,s.renderTarget=e,s.activeMipmapLevel=t;const o=e.width>>t;e.viewport.set(0,0,o,o),s.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===wo||e.mapping===ja?(this._cubemapMaterial===null&&(this._cubemapMaterial=Fg()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Ug()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=QA(),this._integrationMaterial=jA());const t=this._cubeSize,i=e.texture.mipmaps.length-1,r=this._ggxMaterial.uniforms;r.envMap.value=this._sourceTarget.texture;const s=this._integrationMaterial.uniforms;s.envMap.value=this._sourceTarget.texture,s.sourceLod.value=Math.log2(t/py);for(let o=0;o<=i;o++){const a=ul.lodToRoughness(o,i);if(o>i-KA)s.roughness.value=a,this._renderCube(e,o,this._integrationMaterial);else{const l=a>0?Math.log2(t)+.5*Math.log2(6/(dy*Math.pow(a,4)))+.5:0;r.roughness.value=a,r.lodBias.value=l,this._renderCube(e,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=e2());const i=this._blurMaterial,r=i.uniforms,s=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=s.texture,this._renderCube(e,0,i),r.envMap.value=e.texture,this._renderCube(s,0,i)}}function Ig(n,e,t){return new _m(n,{minFilter:Or,generateMipmaps:e,type:Hn,colorSpace:dc,depthBuffer:t})}function xl(n,e,t){return new kn({name:n,uniforms:e,vertexShader:ut.cube_vert,fragmentShader:t,side:Rn,blending:vs,depthTest:!1,depthWrite:!1})}function QA(){return xl("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${dy}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function jA(){return xl("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:py}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function e2(){return xl("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${$A}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function Ug(){return xl("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function Fg(){return xl("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function t2(n){let e=new WeakMap,t=new WeakMap,i=null;function r(f,d=!1){return f==null?null:d?o(f):s(f)}function s(f){if(f&&f.isTexture){const d=f.mapping;if(d===vh||d===_h)if(e.has(f)){const m=e.get(f).texture;return a(m,f.mapping)}else{const m=f.image;if(m&&m.height>0){const M=new _m(m.height);return M.fromEquirectangularTexture(n,f),e.set(f,M),f.addEventListener("dispose",u),a(M.texture,f.mapping)}else return null}}return f}function o(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){const d=f.mapping,m=d===vh||d===_h,M=d===wo||d===ja;if(m||M){let v=t.get(f);const p=v!==void 0?v.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==p)return i===null&&(i=new ul(n)),v=m?i.fromEquirectangular(f,v):i.fromCubemap(f,v),v.texture.pmremVersion=f.pmremVersion,t.set(f,v),v.texture;if(v!==void 0)return v.texture;{const g=f.image;return m&&g&&g.height>0||M&&g&&l(g)?(i===null&&(i=new ul(n)),v=m?i.fromEquirectangular(f):i.fromCubemap(f),v.texture.pmremVersion=f.pmremVersion,t.set(f,v),f.addEventListener("dispose",c),v.texture):null}}}return f}function a(f,d){return d===vh?f.mapping=wo:d===_h&&(f.mapping=ja),f}function l(f){let d=0;const m=6;for(let M=0;M<m;M++)f[M]!==void 0&&d++;return d===m}function u(f){const d=f.target;d.removeEventListener("dispose",u);const m=e.get(d);m!==void 0&&(e.delete(d),m.dispose())}function c(f){const d=f.target;d.removeEventListener("dispose",c);const m=t.get(d);m!==void 0&&(t.delete(d),m.dispose())}function h(){e=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:r,dispose:h}}function n2(n){const e={};function t(i){if(e[i]!==void 0)return e[i];const r=n.getExtension(i);return e[i]=r,r}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){const r=t(i);return r===null&&Bu("WebGLRenderer: "+i+" extension not supported."),r}}}function i2(n,e,t,i){const r={},s=new WeakMap,o=new FinalizationRegistry(m=>delete r[m]);function a(m){l(m.target)}function l(m){m.index!==null&&e.remove(m.index);for(const v in m.attributes)e.remove(m.attributes[v]);m.removeEventListener("dispose",a),delete r[m.id],o.unregister(m);const M=s.get(m);M&&(e.remove(M),s.delete(m)),i.releaseStatesOfGeometry(m),m.isInstancedBufferGeometry===!0&&delete m._maxInstanceCount,t.memory.geometries--}function u(m,M){return r[M.id]!==void 0||(M.addEventListener("dispose",a),r[M.id]=new WeakRef(M),o.register(M,M.id,M),t.memory.geometries++),M}function c(m){const M=m.attributes;for(const v in M)e.update(M[v],n.ARRAY_BUFFER)}function h(m){const M=m.index,v=m.attributes.position;let p=0;if(v===void 0)return;const g=M!==null?M.array.length:v.array.length/3-1,_=v.count>=65535?Yx:Xx,y=new _(Math.ceil(g/3)*6,1),E=y.array;if(M!==null){const x=M.array;p=M.version;for(let S=0,R=0;S<g;S+=3){const b=x[S+0],D=x[S+1],H=x[S+2];E[R++]=b,E[R++]=D,E[R++]=D,E[R++]=H,E[R++]=H,E[R++]=b}}else{p=v.version;for(let x=0,S=0;x<g;x+=3){const R=x+0,b=x+1,D=x+2;E[S++]=R,E[S++]=b,E[S++]=b,E[S++]=D,E[S++]=D,E[S++]=R}}y.version=p;const w=s.get(m);w&&e.remove(w),s.set(m,y)}function f(m){const M=s.get(m);if(M){const v=m.index;v!==null&&M.version<v.version&&h(m)}else h(m);return s.get(m)}function d(){for(const m in r){const M=r[m].deref();M!==void 0&&l(M)}}return{get:u,update:c,getWireframeAttribute:f,dispose:d}}function r2(n,e,t){let i;function r(h){i=h}let s,o;function a(h){s=h.type,o=h.bytesPerElement}function l(h,f){n.drawElements(i,f,s,h*o),t.update(f,i,1)}function u(h,f,d){d!==0&&(n.drawElementsInstanced(i,f,s,h*o,d),t.update(f,i,d))}function c(h,f,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,f,0,s,h,0,d);let M=0;for(let v=0;v<d;v++)M+=f[v];t.update(M,i,1)}this.setMode=r,this.setIndex=a,this.render=l,this.renderInstances=u,this.renderMultiDraw=c}function s2(n){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,o,a){switch(t.calls++,o){case n.TRIANGLES:t.triangles+=a*(s/3);break;case n.LINES:t.lines+=a*(s/2);break;case n.LINE_STRIP:t.lines+=a*(s-1);break;case n.LINE_LOOP:t.lines+=a*s;break;case n.POINTS:t.points+=a*s;break;default:St("WebGLInfo: Unknown draw mode:",o);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:i}}function o2(n,e,t){const i=new WeakMap,r=new Ht;function s(o,a,l){const u=o.morphTargetInfluences,c=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=c!==void 0?c.length:0;let f=i.get(a);if(f===void 0||f.count!==h){let b=function(){S.dispose(),i.delete(a),a.removeEventListener("dispose",b)};var d=b;f!==void 0&&f.texture.dispose();const m=a.morphAttributes.position!==void 0,M=a.morphAttributes.normal!==void 0,v=a.morphAttributes.color!==void 0,p=a.morphAttributes.position||[],g=a.morphAttributes.normal||[],_=a.morphAttributes.color||[];let y=0;m===!0&&(y=1),M===!0&&(y=2),v===!0&&(y=3);let E=a.attributes.position.count*y,w=1;E>e.maxTextureSize&&(w=Math.ceil(E/e.maxTextureSize),E=e.maxTextureSize);const x=new Float32Array(E*w*4*h),S=new Gx(x,E,w,h);S.type=Ni,S.needsUpdate=!0;const R=y*4;for(let D=0;D<h;D++){const H=p[D],X=g[D],L=_[D],U=E*w*4*D;for(let k=0;k<H.count;k++){const I=k*R;m===!0&&(r.fromBufferAttribute(H,k),x[U+I+0]=r.x,x[U+I+1]=r.y,x[U+I+2]=r.z,x[U+I+3]=0),M===!0&&(r.fromBufferAttribute(X,k),x[U+I+4]=r.x,x[U+I+5]=r.y,x[U+I+6]=r.z,x[U+I+7]=0),v===!0&&(r.fromBufferAttribute(L,k),x[U+I+8]=r.x,x[U+I+9]=r.y,x[U+I+10]=r.z,x[U+I+11]=L.itemSize===4?r.w:1)}}f={count:h,texture:S,size:new Ee(E,w)},i.set(a,f),a.addEventListener("dispose",b)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",o.morphTexture,t);else{let m=0;for(let v=0;v<u.length;v++)m+=u[v];const M=a.morphTargetsRelative?1:1-m;l.getUniforms().setValue(n,"morphTargetBaseInfluence",M),l.getUniforms().setValue(n,"morphTargetInfluences",u)}l.getUniforms().setValue(n,"morphTargetsTexture",f.texture,t),l.getUniforms().setValue(n,"morphTargetsTextureSize",f.size)}return{update:s}}function a2(n,e,t,i,r){let s=new WeakMap;function o(u){const c=r.render.frame,h=u.geometry,f=e.get(u,h);if(s.get(f)!==c&&(e.update(f),s.set(f,c)),u.isInstancedMesh&&(u.hasEventListener("dispose",l)===!1&&u.addEventListener("dispose",l),s.get(u)!==c&&(t.update(u.instanceMatrix,n.ARRAY_BUFFER),u.instanceColor!==null&&t.update(u.instanceColor,n.ARRAY_BUFFER),s.set(u,c))),u.isSkinnedMesh){const d=u.skeleton;s.get(d)!==c&&(d.update(),s.set(d,c))}return f}function a(){s=new WeakMap}function l(u){const c=u.target;c.removeEventListener("dispose",l),i.releaseStatesOfObject(c),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:o,dispose:a}}const l2={[Wp]:"LINEAR_TONE_MAPPING",[Xp]:"REINHARD_TONE_MAPPING",[Yp]:"CINEON_TONE_MAPPING",[kc]:"ACES_FILMIC_TONE_MAPPING",[$p]:"AGX_TONE_MAPPING",[Kp]:"NEUTRAL_TONE_MAPPING",[qp]:"CUSTOM_TONE_MAPPING"};function u2(n,e,t,i,r,s){const o=new Gn(e,t,{type:n,depthBuffer:r,stencilBuffer:s,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let a=null,l=null,u=null;const c=new Dt;c.setAttribute("position",new et([-1,3,0,-1,-1,0,3,-1,0],3)),c.setAttribute("uv",new et([0,2,0,0,2,0],2));const h=new ay({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),f=new $e(c,h),d=new vm(-1,1,1,-1,0,1);let m=null,M=null,v=!1,p,g=null,_=[],y=!1;this.setSize=function(E,w){o.setSize(E,w),a!==null&&a.setSize(E,w),l!==null&&l.setSize(E,w);for(let x=0;x<_.length;x++){const S=_[x];S.setSize&&S.setSize(E,w)}},this.setEffects=function(E){_=E,y=_.length>0&&_[0].isRenderPass===!0;const w=o.width,x=o.height;_.length>0&&a===null&&(a=new Gn(w,x,{type:Hn,depthBuffer:!1,stencilBuffer:!1}),l=new Gn(w,x,{type:Hn,depthBuffer:!1,stencilBuffer:!1}));const S=r===!0&&_.some(R=>R.needsDepthTexture===!0);S!==(o.depthTexture!==null)&&(S===!0&&u===null&&(u=new Ao(w,x),s===!0&&(u.format=Br,u.type=Eo)),o.dispose(),o.depthTexture=S?u:null,o.resolveDepthBuffer=S,o.storeMultisampledDepthBuffer=S);for(let R=0;R<_.length;R++){const b=_[R];b.setSize&&b.setSize(w,x),S&&b.needsDepthTexture===!0&&b.setDepthTexture&&b.setDepthTexture(u)}},this.begin=function(E,w){if(v||E.toneMapping===hr&&_.length===0)return!1;if(g=w,w!==null){const x=w.width,S=w.height;(o.width!==x||o.height!==S)&&this.setSize(x,S)}return y===!1&&E.setRenderTarget(o),p=E.toneMapping,E.toneMapping=hr,!0},this.hasRenderPass=function(){return y},this.end=function(E,w){E.toneMapping=p,v=!0;let x=o,S=a;for(let R=0;R<_.length;R++){const b=_[R];b.enabled!==!1&&(b.render(E,S,x,w),b.needsSwap!==!1&&(x=S,S=S===a?l:a))}if(m!==E.outputColorSpace||M!==E.toneMapping){m=E.outputColorSpace,M=E.toneMapping,h.defines={},mt.getTransfer(m)===wt&&(h.defines.SRGB_TRANSFER="");const R=l2[M];R&&(h.defines[R]=""),h.needsUpdate=!0}h.uniforms.tDiffuse.value=x.texture,E.setRenderTarget(g),E.render(f,d),g=null,v=!1},this.isCompositing=function(){return v},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),c.dispose(),h.dispose()}}const my=new Pn,gy=new Ao(1,1),vy=new Kx(1),_y=new Gx,xy=new J1,yy=new $x,Og=[],Bg=[],kg=new Float32Array(16),zg=new Float32Array(9),Hg=new Float32Array(4);function Fo(n,e,t){const i=n[0];if(i<=0||i>0)return n;const r=e*t;let s=Og[r];if(s===void 0&&(s=new Float32Array(r),Og[r]=s),e!==0){i.toArray(s,0);for(let o=1,a=0;o!==e;++o)a+=t,n[o].toArray(s,a)}return s}function an(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function ln(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function Vc(n,e){let t=Bg[e];t===void 0&&(t=new Int32Array(e),Bg[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function c2(n,e){const t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function h2(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(an(t,e))return;n.uniform2fv(this.addr,e),ln(t,e)}}function f2(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(an(t,e))return;n.uniform3fv(this.addr,e),ln(t,e)}}function d2(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(an(t,e))return;n.uniform4fv(this.addr,e),ln(t,e)}}function p2(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(an(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),ln(t,e)}else{if(an(t,i))return;Hg.set(i),n.uniformMatrix2fv(this.addr,!1,Hg),ln(t,i)}}function m2(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(an(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),ln(t,e)}else{if(an(t,i))return;zg.set(i),n.uniformMatrix3fv(this.addr,!1,zg),ln(t,i)}}function g2(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(an(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),ln(t,e)}else{if(an(t,i))return;kg.set(i),n.uniformMatrix4fv(this.addr,!1,kg),ln(t,i)}}function v2(n,e){const t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function _2(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(an(t,e))return;n.uniform2iv(this.addr,e),ln(t,e)}}function x2(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(an(t,e))return;n.uniform3iv(this.addr,e),ln(t,e)}}function y2(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(an(t,e))return;n.uniform4iv(this.addr,e),ln(t,e)}}function M2(n,e){const t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function S2(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(an(t,e))return;n.uniform2uiv(this.addr,e),ln(t,e)}}function w2(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(an(t,e))return;n.uniform3uiv(this.addr,e),ln(t,e)}}function E2(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(an(t,e))return;n.uniform4uiv(this.addr,e),ln(t,e)}}function Wc(n){return n.version===0&&(n.compareFunction=zx,n.needsUpdate=!0),n}function T2(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r);let s;this.type===n.SAMPLER_2D_SHADOW?s=Wc(gy):s=my,t.setTexture2D(e||s,r)}function A2(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture3D(e||xy,r)}function b2(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r);let s;this.type===n.SAMPLER_CUBE_SHADOW?s=Wc(vy):s=yy,t.setTextureCube(e||s,r)}function C2(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture2DArray(e||_y,r)}function R2(n){switch(n){case 5126:return c2;case 35664:return h2;case 35665:return f2;case 35666:return d2;case 35674:return p2;case 35675:return m2;case 35676:return g2;case 5124:case 35670:return v2;case 35667:case 35671:return _2;case 35668:case 35672:return x2;case 35669:case 35673:return y2;case 5125:return M2;case 36294:return S2;case 36295:return w2;case 36296:return E2;case 35678:case 36198:case 36298:case 36306:case 35682:return T2;case 35679:case 36299:case 36307:return A2;case 35680:case 36300:case 36308:case 36293:return b2;case 36289:case 36303:case 36311:case 36292:return C2}}function P2(n,e){n.uniform1fv(this.addr,e)}function L2(n,e){const t=Fo(e,this.size,2);n.uniform2fv(this.addr,t)}function N2(n,e){const t=Fo(e,this.size,3);n.uniform3fv(this.addr,t)}function D2(n,e){const t=Fo(e,this.size,4);n.uniform4fv(this.addr,t)}function I2(n,e){const t=Fo(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function U2(n,e){const t=Fo(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function F2(n,e){const t=Fo(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function O2(n,e){n.uniform1iv(this.addr,e)}function B2(n,e){n.uniform2iv(this.addr,e)}function k2(n,e){n.uniform3iv(this.addr,e)}function z2(n,e){n.uniform4iv(this.addr,e)}function H2(n,e){n.uniform1uiv(this.addr,e)}function G2(n,e){n.uniform2uiv(this.addr,e)}function V2(n,e){n.uniform3uiv(this.addr,e)}function W2(n,e){n.uniform4uiv(this.addr,e)}function X2(n,e,t){const i=this.cache,r=e.length,s=Vc(t,r);an(i,s)||(n.uniform1iv(this.addr,s),ln(i,s));let o;this.type===n.SAMPLER_2D_SHADOW?o=Wc(gy):o=my;for(let a=0;a!==r;++a)t.setTexture2D(e[a]||o,s[a])}function Y2(n,e,t){const i=this.cache,r=e.length,s=Vc(t,r);an(i,s)||(n.uniform1iv(this.addr,s),ln(i,s));for(let o=0;o!==r;++o)t.setTexture3D(e[o]||xy,s[o])}function q2(n,e,t){const i=this.cache,r=e.length,s=Vc(t,r);an(i,s)||(n.uniform1iv(this.addr,s),ln(i,s));let o;this.type===n.SAMPLER_CUBE_SHADOW?o=Wc(vy):o=yy;for(let a=0;a!==r;++a)t.setTextureCube(e[a]||o,s[a])}function $2(n,e,t){const i=this.cache,r=e.length,s=Vc(t,r);an(i,s)||(n.uniform1iv(this.addr,s),ln(i,s));for(let o=0;o!==r;++o)t.setTexture2DArray(e[o]||_y,s[o])}function K2(n){switch(n){case 5126:return P2;case 35664:return L2;case 35665:return N2;case 35666:return D2;case 35674:return I2;case 35675:return U2;case 35676:return F2;case 5124:case 35670:return O2;case 35667:case 35671:return B2;case 35668:case 35672:return k2;case 35669:case 35673:return z2;case 5125:return H2;case 36294:return G2;case 36295:return V2;case 36296:return W2;case 35678:case 36198:case 36298:case 36306:case 35682:return X2;case 35679:case 36299:case 36307:return Y2;case 35680:case 36300:case 36308:case 36293:return q2;case 36289:case 36303:case 36311:case 36292:return $2}}class Z2{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=R2(t.type)}}class J2{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=K2(t.type)}}class Q2{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){const r=this.seq;for(let s=0,o=r.length;s!==o;++s){const a=r[s];a.setValue(e,t[a.id],i)}}}const $h=/(\w+)(\])?(\[|\.)?/g;function Gg(n,e){n.seq.push(e),n.map[e.id]=e}function j2(n,e,t){const i=n.name,r=i.length;for($h.lastIndex=0;;){const s=$h.exec(i),o=$h.lastIndex;let a=s[1];const l=s[2]==="]",u=s[3];if(l&&(a=a|0),u===void 0||u==="["&&o+2===r){Gg(t,u===void 0?new Z2(a,n,e):new J2(a,n,e));break}else{let h=t.map[a];h===void 0&&(h=new Q2(a),Gg(t,h)),t=h}}}class ku{constructor(e,t){this.seq=[],this.map={};const i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let o=0;o<i;++o){const a=e.getActiveUniform(t,o),l=e.getUniformLocation(t,a.name);j2(a,l,this)}const r=[],s=[];for(const o of this.seq)o.type===e.SAMPLER_2D_SHADOW||o.type===e.SAMPLER_CUBE_SHADOW||o.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(o):s.push(o);r.length>0&&(this.seq=r.concat(s))}setValue(e,t,i,r){const s=this.map[t];s!==void 0&&s.setValue(e,i,r)}setOptional(e,t,i){const r=t[i];r!==void 0&&this.setValue(e,i,r)}static upload(e,t,i,r){for(let s=0,o=t.length;s!==o;++s){const a=t[s],l=i[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,r)}}static seqWithValue(e,t){const i=[];for(let r=0,s=e.length;r!==s;++r){const o=e[r];o.id in t&&i.push(o)}return i}}function Vg(n,e,t){const i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}const eb=37297;let tb=0;function nb(n,e){const t=n.split(`
`),i=[],r=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let o=r;o<s;o++){const a=o+1;i.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return i.join(`
`)}const Wg=new nt;function ib(n){mt._getMatrix(Wg,mt.workingColorSpace,n);const e=`mat3( ${Wg.elements.map(t=>t.toFixed(4))} )`;switch(mt.getTransfer(n)){case pc:return[e,"LinearTransferOETF"];case wt:return[e,"sRGBTransferOETF"];default:return Ze("WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function Xg(n,e,t){const i=n.getShaderParameter(e,n.COMPILE_STATUS),s=(n.getShaderInfoLog(e)||"").trim();if(i&&s==="")return"";const o=/ERROR: 0:(\d+)/.exec(s);if(o){const a=parseInt(o[1]);return t.toUpperCase()+`

`+s+`

`+nb(n.getShaderSource(e),a)}else return s}function rb(n,e){const t=ib(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}const sb={[Wp]:"Linear",[Xp]:"Reinhard",[Yp]:"Cineon",[kc]:"ACESFilmic",[$p]:"AgX",[Kp]:"Neutral",[qp]:"Custom"};function ob(n,e){const t=sb[e];return t===void 0?(Ze("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const fu=new P;function ab(){mt.getLuminanceCoefficients(fu);const n=fu.x.toFixed(4),e=fu.y.toFixed(4),t=fu.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function lb(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ma).join(`
`)}function ub(n){const e=[];for(const t in n){const i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function cb(n,e){const t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let r=0;r<i;r++){const s=n.getActiveAttrib(e,r),o=s.name;let a=1;s.type===n.FLOAT_MAT2&&(a=2),s.type===n.FLOAT_MAT3&&(a=3),s.type===n.FLOAT_MAT4&&(a=4),t[o]={type:s.type,location:n.getAttribLocation(e,o),locationSize:a}}return t}function ma(n){return n!==""}function Yg(n,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function qg(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const hb=/^[ \t]*#include +<([\w\d./]+)>/gm;function Yd(n){return n.replace(hb,fb)}function fb(n,e){const t=ut[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Yd(t)}const db=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function $g(n){return n.replace(db,pb)}function pb(n,e,t,i){let r="";for(let s=parseInt(e);s<parseInt(t);s++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function Kg(n){let e=`precision ${n.precision} float;
	precision ${n.precision} int;
	precision ${n.precision} sampler2D;
	precision ${n.precision} samplerCube;
	precision ${n.precision} sampler3D;
	precision ${n.precision} sampler2DArray;
	precision ${n.precision} sampler2DShadow;
	precision ${n.precision} samplerCubeShadow;
	precision ${n.precision} sampler2DArrayShadow;
	precision ${n.precision} isampler2D;
	precision ${n.precision} isampler3D;
	precision ${n.precision} isamplerCube;
	precision ${n.precision} isampler2DArray;
	precision ${n.precision} usampler2D;
	precision ${n.precision} usampler3D;
	precision ${n.precision} usamplerCube;
	precision ${n.precision} usampler2DArray;
	`;return n.precision==="highp"?e+=`
#define HIGH_PRECISION`:n.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}const mb={[Du]:"SHADOWMAP_TYPE_PCF",[da]:"SHADOWMAP_TYPE_VSM"};function gb(n){return mb[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const vb={[ja]:"ENVMAP_MODE_REFRACTION"};function _b(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":vb[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}const xb={[Bc]:"ENVMAP_BLENDING_MULTIPLY",[A1]:"ENVMAP_BLENDING_MIX",[b1]:"ENVMAP_BLENDING_ADD"};function yb(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":xb[n.combine]||"ENVMAP_BLENDING_NONE"}function Mb(n,e,t,i){const r=n.getContext(),s=t.defines;let o=t.vertexShader,a=t.fragmentShader;const l=gb(t),u=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",c=_b(t),h=yb(t),f=lb(t),d=ub(s),m=r.createProgram();let M,v,p=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(M=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(ma).join(`
`),M.length>0&&(M+=`
`),v=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(ma).join(`
`),v.length>0&&(v+=`
`)):(M=[Kg(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ma).join(`
`),v=[Kg(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==hr?"#define TONE_MAPPING":"",t.toneMapping!==hr?ut.tonemapping_pars_fragment:"",t.toneMapping!==hr?ob("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",ut.colorspace_pars_fragment,rb("linearToOutputTexel",t.outputColorSpace),ab(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(ma).join(`
`)),o=Yd(o),o=Yg(o,t),o=qg(o,t),a=Yd(a),a=Yg(a,t),a=qg(a,t),o=$g(o),a=$g(a),t.isRawShaderMaterial!==!0&&(p=`#version 300 es
`,M=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+M,v=["#define varying in",t.glslVersion===q0?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===q0?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+v);const g=p+M+o,_=p+v+a,y=Vg(r,r.VERTEX_SHADER,g),E=Vg(r,r.FRAGMENT_SHADER,_);r.attachShader(m,y),r.attachShader(m,E),t.index0AttributeName!==void 0?r.bindAttribLocation(m,0,t.index0AttributeName):t.hasPositionAttribute===!0&&r.bindAttribLocation(m,0,"position"),r.linkProgram(m);function w(b){if(n.debug.checkShaderErrors){const D=r.getProgramInfoLog(m)||"",H=r.getShaderInfoLog(y)||"",X=r.getShaderInfoLog(E)||"",L=D.trim(),U=H.trim(),k=X.trim();let I=!0,F=!0;if(r.getProgramParameter(m,r.LINK_STATUS)===!1)if(I=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(r,m,y,E);else{const N=Xg(r,y,"vertex"),W=Xg(r,E,"fragment");St("WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(m,r.VALIDATE_STATUS)+`

Material Name: `+b.name+`
Material Type: `+b.type+`

Program Info Log: `+L+`
`+N+`
`+W)}else L!==""?Ze("WebGLProgram: Program Info Log:",L):(U===""||k==="")&&(F=!1);F&&(b.diagnostics={runnable:I,programLog:L,vertexShader:{log:U,prefix:M},fragmentShader:{log:k,prefix:v}})}r.deleteShader(y),r.deleteShader(E),x=new ku(r,m),S=cb(r,m)}let x;this.getUniforms=function(){return x===void 0&&w(this),x};let S;this.getAttributes=function(){return S===void 0&&w(this),S};let R=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return R===!1&&(R=r.getProgramParameter(m,eb)),R},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(m),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=tb++,this.cacheKey=e,this.usedTimes=1,this.program=m,this.vertexShader=y,this.fragmentShader=E,this}let Sb=0;class wb{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,i){const r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(i)===!1&&(r.add(i),i.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){const t=this.shaderCache;let i=t.get(e);return i===void 0&&(i=new Eb(e),t.set(e,i)),i}}class Eb{constructor(e){this.id=Sb++,this.code=e,this.usedTimes=0}}function Tb(n){return n===As||n===hc||n===fc}function Ab(n,e,t,i,r,s){const o=new Vx,a=new wb,l=new Set,u=[],c=new Map,h=i.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(x){return l.add(x),x===0?"uv":`uv${x}`}function m(x,S,R,b,D,H){const X=b.fog,L=D.geometry,U=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?b.environment:null,k=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,I=e.get(x.envMap||U,k),F=f[x.type];let N=i.precision;x.precision!==null&&(N=i.getMaxPrecision(x.precision),N!==x.precision&&Ze("WebGLProgram.getParameters:",x.precision,"not supported, using",N,"instead."));const W=L.morphAttributes.position||L.morphAttributes.normal||L.morphAttributes.color,Z=W!==void 0?W.length:0;let ae=0;L.morphAttributes.position!==void 0&&(ae=1),L.morphAttributes.normal!==void 0&&(ae=2),L.morphAttributes.color!==void 0&&(ae=3);let Le,Q,he,xe;if(F){const V=Vi[F];Le=V.vertexShader,Q=V.fragmentShader}else{Le=x.vertexShader,Q=x.fragmentShader;const V=a.getVertexShaderStage(x),oe=a.getFragmentShaderStage(x);a.update(x,V,oe),he=V.id,xe=oe.id}const de=n.getRenderTarget(),pe=n.state.buffers.depth.getReversed(),Ne=D.isInstancedMesh===!0,gt=D.isBatchedMesh===!0,ze=!!x.map,it=!!x.matcap,Ke=!!I,Je=Ke&&I.isPMREMTexture===!0,At=!!x.aoMap,bt=!!x.lightMap,rt=!!x.bumpMap&&x.wireframe===!1,vt=!!x.normalMap,un=!!x.displacementMap,te=!!x.emissiveMap,we=!!x.metalnessMap,Ie=!!x.roughnessMap,Ve=x.anisotropy>0,z=x.clearcoat>0,tt=x.diffuseRoughness>0,qe=x.dispersion>0,Qe=x.retroreflectivity>0,ue=x.iridescence>0,st=x.sheen>0,be=x.transmission>0,We=Ve&&!!x.anisotropyMap,C=z&&!!x.clearcoatMap,T=z&&!!x.clearcoatNormalMap,q=z&&!!x.clearcoatRoughnessMap,ce=tt&&!!x.diffuseRoughnessMap,se=ue&&!!x.iridescenceMap,_e=ue&&!!x.iridescenceThicknessMap,Me=st&&!!x.sheenColorMap,ne=st&&!!x.sheenRoughnessMap,re=!!x.specularMap,me=!!x.specularColorMap,O=!!x.specularIntensityMap,ie=be&&!!x.transmissionMap,ee=be&&!!x.thicknessMap,ye=!!x.gradientMap,ge=!!x.alphaMap,B=x.alphaTest>0,$=!!x.alphaHash,le=!!x.extensions;let Y=hr;x.toneMapped&&(de===null||de.isXRRenderTarget===!0)&&(Y=n.toneMapping);const fe=Je?I.isCompressedCubeTexture?I.image[0].mipmaps:I.mipmaps:null,Ue={shaderID:F,shaderType:x.type,shaderName:x.name,vertexShader:Le,fragmentShader:Q,defines:x.defines,customVertexShaderID:he,customFragmentShaderID:xe,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:N,batching:gt,batchingColor:gt&&D._colorsTexture!==null,instancing:Ne,instancingColor:Ne&&D.instanceColor!==null,instancingMorph:Ne&&D.morphTexture!==null,outputColorSpace:de===null?n.outputColorSpace:de.isXRRenderTarget===!0?de.texture.colorSpace:mt.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:ze,matcap:it,envMap:Ke,envMapMode:Ke&&I.mapping,envMapPMREM:Je,envMapMaxLod:Je?fe.length-1:null,envMapSize:Je?fe[0].width:null,aoMap:At,lightMap:bt,bumpMap:rt,normalMap:vt,displacementMap:un,emissiveMap:te,normalMapObjectSpace:vt&&x.normalMapType===P1,normalMapTangentSpace:vt&&x.normalMapType===To,packedNormalMap:vt&&x.normalMapType===To&&Tb(x.normalMap.format),metalnessMap:we,roughnessMap:Ie,anisotropy:Ve,anisotropyMap:We,clearcoat:z,clearcoatMap:C,clearcoatNormalMap:T,clearcoatRoughnessMap:q,diffuseRoughness:tt,diffuseRoughnessMap:ce,dispersion:qe,retroreflection:Qe,iridescence:ue,iridescenceMap:se,iridescenceThicknessMap:_e,sheen:st,sheenColorMap:Me,sheenRoughnessMap:ne,specularMap:re,specularColorMap:me,specularIntensityMap:O,transmission:be,transmissionMap:ie,thicknessMap:ee,gradientMap:ye,opaque:x.transparent===!1&&x.blending===ba&&x.alphaToCoverage===!1,alphaMap:ge,alphaTest:B,alphaHash:$,combine:x.combine,mapUv:ze&&d(x.map.channel),aoMapUv:At&&d(x.aoMap.channel),lightMapUv:bt&&d(x.lightMap.channel),bumpMapUv:rt&&d(x.bumpMap.channel),normalMapUv:vt&&d(x.normalMap.channel),displacementMapUv:un&&d(x.displacementMap.channel),emissiveMapUv:te&&d(x.emissiveMap.channel),metalnessMapUv:we&&d(x.metalnessMap.channel),roughnessMapUv:Ie&&d(x.roughnessMap.channel),anisotropyMapUv:We&&d(x.anisotropyMap.channel),clearcoatMapUv:C&&d(x.clearcoatMap.channel),clearcoatNormalMapUv:T&&d(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:q&&d(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ce&&d(x.diffuseRoughnessMap.channel),iridescenceMapUv:se&&d(x.iridescenceMap.channel),iridescenceThicknessMapUv:_e&&d(x.iridescenceThicknessMap.channel),sheenColorMapUv:Me&&d(x.sheenColorMap.channel),sheenRoughnessMapUv:ne&&d(x.sheenRoughnessMap.channel),specularMapUv:re&&d(x.specularMap.channel),specularColorMapUv:me&&d(x.specularColorMap.channel),specularIntensityMapUv:O&&d(x.specularIntensityMap.channel),transmissionMapUv:ie&&d(x.transmissionMap.channel),thicknessMapUv:ee&&d(x.thicknessMap.channel),alphaMapUv:ge&&d(x.alphaMap.channel),vertexTangents:!!L.attributes.tangent&&(vt||Ve),vertexNormals:!!L.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!L.attributes.color&&L.attributes.color.itemSize===4,pointsUvs:D.isPoints===!0&&!!L.attributes.uv&&(ze||ge),fog:!!X,useFog:x.fog===!0,fogExp2:!!X&&X.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||L.attributes.normal===void 0&&vt===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:pe,skinning:D.isSkinnedMesh===!0,hasPositionAttribute:L.attributes.position!==void 0,morphTargets:L.morphAttributes.position!==void 0,morphNormals:L.morphAttributes.normal!==void 0,morphColors:L.morphAttributes.color!==void 0,morphTargetsCount:Z,morphTextureStride:ae,numSunLights:S.sun.length,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numSunLightShadows:S.sunShadowMap.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numLightProbeGrids:H.filter(V=>V.texture!==null).length,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:x.dithering,shadowMapEnabled:n.shadowMap.enabled&&R.length>0,shadowMapType:n.shadowMap.type,toneMapping:Y,decodeVideoTexture:ze&&x.map.isVideoTexture===!0&&mt.getTransfer(x.map.colorSpace)===wt,decodeVideoTextureEmissive:te&&x.emissiveMap.isVideoTexture===!0&&mt.getTransfer(x.emissiveMap.colorSpace)===wt,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===rn,flipSided:x.side===Rn,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:le&&x.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(le&&x.extensions.multiDraw===!0||gt)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return Ue.vertexUv1s=l.has(1),Ue.vertexUv2s=l.has(2),Ue.vertexUv3s=l.has(3),l.clear(),Ue}function M(x){const S=[];if(x.shaderID?S.push(x.shaderID):(S.push(x.customVertexShaderID),S.push(x.customFragmentShaderID)),x.defines!==void 0)for(const R in x.defines)S.push(R),S.push(x.defines[R]);return x.isRawShaderMaterial===!1&&(v(S,x),p(S,x),S.push(n.outputColorSpace)),S.push(x.customProgramCacheKey),S.join()}function v(x,S){x.push(S.precision),x.push(S.outputColorSpace),x.push(S.envMapMode),x.push(S.envMapPMREM),x.push(S.envMapMaxLod),x.push(S.envMapSize),x.push(S.mapUv),x.push(S.alphaMapUv),x.push(S.lightMapUv),x.push(S.aoMapUv),x.push(S.bumpMapUv),x.push(S.normalMapUv),x.push(S.displacementMapUv),x.push(S.emissiveMapUv),x.push(S.metalnessMapUv),x.push(S.roughnessMapUv),x.push(S.anisotropyMapUv),x.push(S.clearcoatMapUv),x.push(S.clearcoatNormalMapUv),x.push(S.clearcoatRoughnessMapUv),x.push(S.diffuseRoughnessMapUv),x.push(S.iridescenceMapUv),x.push(S.iridescenceThicknessMapUv),x.push(S.sheenColorMapUv),x.push(S.sheenRoughnessMapUv),x.push(S.specularMapUv),x.push(S.specularColorMapUv),x.push(S.specularIntensityMapUv),x.push(S.transmissionMapUv),x.push(S.thicknessMapUv),x.push(S.combine),x.push(S.fogExp2),x.push(S.sizeAttenuation),x.push(S.morphTargetsCount),x.push(S.numSunLights),x.push(S.numDirLights),x.push(S.numPointLights),x.push(S.numSpotLights),x.push(S.numSpotLightMaps),x.push(S.numHemiLights),x.push(S.numRectAreaLights),x.push(S.numSunLightShadows),x.push(S.numDirLightShadows),x.push(S.numPointLightShadows),x.push(S.numSpotLightShadows),x.push(S.numSpotLightShadowsWithMaps),x.push(S.numLightProbes),x.push(S.numLightProbeGrids),x.push(S.shadowMapType),x.push(S.toneMapping),x.push(S.numClippingPlanes),x.push(S.numClipIntersection),x.push(S.depthPacking)}function p(x,S){o.disableAll(),S.instancing&&o.enable(0),S.instancingColor&&o.enable(1),S.instancingMorph&&o.enable(2),S.matcap&&o.enable(3),S.envMap&&o.enable(4),S.normalMapObjectSpace&&o.enable(5),S.normalMapTangentSpace&&o.enable(6),S.clearcoat&&o.enable(7),S.iridescence&&o.enable(8),S.alphaTest&&o.enable(9),S.vertexColors&&o.enable(10),S.vertexAlphas&&o.enable(11),S.vertexUv1s&&o.enable(12),S.vertexUv2s&&o.enable(13),S.vertexUv3s&&o.enable(14),S.vertexTangents&&o.enable(15),S.anisotropy&&o.enable(16),S.alphaHash&&o.enable(17),S.batching&&o.enable(18),S.dispersion&&o.enable(19),S.retroreflection&&o.enable(24),S.diffuseRoughness&&o.enable(25),S.batchingColor&&o.enable(20),S.gradientMap&&o.enable(21),S.packedNormalMap&&o.enable(22),S.vertexNormals&&o.enable(23),x.push(o.mask),o.disableAll(),S.fog&&o.enable(0),S.useFog&&o.enable(1),S.flatShading&&o.enable(2),S.logarithmicDepthBuffer&&o.enable(3),S.reversedDepthBuffer&&o.enable(4),S.skinning&&o.enable(5),S.morphTargets&&o.enable(6),S.morphNormals&&o.enable(7),S.morphColors&&o.enable(8),S.premultipliedAlpha&&o.enable(9),S.shadowMapEnabled&&o.enable(10),S.doubleSided&&o.enable(11),S.flipSided&&o.enable(12),S.useDepthPacking&&o.enable(13),S.dithering&&o.enable(14),S.transmission&&o.enable(15),S.sheen&&o.enable(16),S.opaque&&o.enable(17),S.pointsUvs&&o.enable(18),S.decodeVideoTexture&&o.enable(19),S.decodeVideoTextureEmissive&&o.enable(20),S.alphaToCoverage&&o.enable(21),S.numLightProbeGrids>0&&o.enable(22),S.hasPositionAttribute&&o.enable(23),x.push(o.mask)}function g(x){const S=f[x.type];let R;if(S){const b=Vi[S];R=ll.clone(b.uniforms)}else R=x.uniforms;return R}function _(x,S){let R=c.get(S);return R!==void 0?++R.usedTimes:(R=new Mb(n,S,x,r),u.push(R),c.set(S,R)),R}function y(x){if(--x.usedTimes===0){const S=u.indexOf(x);u[S]=u[u.length-1],u.pop(),c.delete(x.cacheKey),x.destroy()}}function E(x){a.remove(x)}function w(){a.dispose()}return{getParameters:m,getProgramCacheKey:M,getUniforms:g,acquireProgram:_,releaseProgram:y,releaseShaderCache:E,programs:u,dispose:w}}function bb(){let n=new WeakMap;function e(o){return n.has(o)}function t(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function r(o,a,l){n.get(o)[a]=l}function s(){n=new WeakMap}return{has:e,get:t,remove:i,update:r,dispose:s}}function Cb(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.materialVariant!==e.materialVariant?n.materialVariant-e.materialVariant:n.z!==e.z?n.z-e.z:n.id-e.id}function Zg(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function Jg(){const n=[];let e=0;const t=[],i=[],r=[];function s(){e=0,t.length=0,i.length=0,r.length=0}function o(f){let d=0;return f.isInstancedMesh&&(d+=2),f.isSkinnedMesh&&(d+=1),d}function a(f,d,m,M,v,p){let g=n[e];return g===void 0?(g={id:f.id,object:f,geometry:d,material:m,materialVariant:o(f),groupOrder:M,renderOrder:f.renderOrder,z:v,group:p},n[e]=g):(g.id=f.id,g.object=f,g.geometry=d,g.material=m,g.materialVariant=o(f),g.groupOrder=M,g.renderOrder=f.renderOrder,g.z=v,g.group=p),e++,g}function l(f,d,m,M,v,p,g){g.reversedDepth===!0&&(v=-v);const _=a(f,d,m,M,v,p);m.transmission>0?i.push(_):m.transparent===!0?r.push(_):t.push(_)}function u(f,d,m,M,v,p){const g=a(f,d,m,M,v,p);m.transmission>0?i.unshift(g):m.transparent===!0?r.unshift(g):t.unshift(g)}function c(f,d){t.length>1&&t.sort(f||Cb),i.length>1&&i.sort(d||Zg),r.length>1&&r.sort(d||Zg)}function h(){for(let f=e,d=n.length;f<d;f++){const m=n[f];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:t,transmissive:i,transparent:r,init:s,push:l,unshift:u,finish:h,sort:c}}function Rb(){let n=new WeakMap;function e(i,r){const s=n.get(i);let o;return s===void 0?(o=new Jg,n.set(i,[o])):r>=s.length?(o=new Jg,s.push(o)):o=s[r],o}function t(){n=new WeakMap}return{get:e,dispose:t}}function Pb(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new P,color:new De};break;case"SpotLight":t={position:new P,direction:new P,color:new De,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new P,color:new De,distance:0,decay:0};break;case"HemisphereLight":t={direction:new P,skyColor:new De,groundColor:new De};break;case"RectAreaLight":t={color:new De,position:new P,halfWidth:new P,halfHeight:new P};break}return n[e.id]=t,t}}}function Lb(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ee};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ee};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ee,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}let Nb=0;function Db(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function Ib(n){const e=new Pb,t=Lb(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let u=0;u<9;u++)i.probe.push(new P);const r=new P,s=new ht,o=new ht;function a(u){let c=0,h=0,f=0;for(let H=0;H<9;H++)i.probe[H].set(0,0,0);let d=0,m=0,M=0,v=0,p=0,g=0,_=0,y=0,E=0,w=0,x=0,S=0,R=0,b=0;u.sort(Db);for(let H=0,X=u.length;H<X;H++){const L=u[H],U=L.color,k=L.intensity,I=L.distance;let F=null;if(L.shadow&&L.shadow.map&&(L.shadow.map.texture.format===As?F=L.shadow.map.texture:F=L.shadow.map.depthTexture||L.shadow.map.texture),L.isAmbientLight)c+=U.r*k,h+=U.g*k,f+=U.b*k;else if(L.isLightProbe){for(let N=0;N<9;N++)i.probe[N].addScaledVector(L.sh.coefficients[N],k);b++}else if(L.isSunLight){const N=e.get(L);if(N.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){const W=L.shadow,Z=t.get(L);Z.shadowIntensity=W.intensity,Z.shadowBias=W.bias,Z.shadowNormalBias=W.normalBias,Z.shadowRadius=W.radius,Z.shadowMapSize.copy(W.mapSize).multiply(W.getFrameExtents()),i.sunShadow[m]=Z,i.sunShadowMap[m]=F;const ae=W.getViewportCount();for(let Le=0;Le<ae;Le++)i.sunShadowMatrix[M+Le]=W.getMatrix(Le),i.sunShadowCascade[M+Le]=W._cascadeData[Le];M+=ae,m++}i.sun[d]=N,d++}else if(L.isDirectionalLight){const N=e.get(L);if(N.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){const W=L.shadow,Z=t.get(L);Z.shadowIntensity=W.intensity,Z.shadowBias=W.bias,Z.shadowNormalBias=W.normalBias,Z.shadowRadius=W.radius,Z.shadowMapSize=W.mapSize,i.directionalShadow[v]=Z,i.directionalShadowMap[v]=F,i.directionalShadowMatrix[v]=L.shadow.matrix,E++}i.directional[v]=N,v++}else if(L.isSpotLight){const N=e.get(L);N.position.setFromMatrixPosition(L.matrixWorld),N.color.copy(U).multiplyScalar(k),N.distance=I,N.coneCos=Math.cos(L.angle),N.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),N.decay=L.decay,i.spot[g]=N;const W=L.shadow;if(L.map&&(i.spotLightMap[S]=L.map,S++,W.updateMatrices(L),L.castShadow&&R++),i.spotLightMatrix[g]=W.matrix,L.castShadow){const Z=t.get(L);Z.shadowIntensity=W.intensity,Z.shadowBias=W.bias,Z.shadowNormalBias=W.normalBias,Z.shadowRadius=W.radius,Z.shadowMapSize=W.mapSize,i.spotShadow[g]=Z,i.spotShadowMap[g]=F,x++}g++}else if(L.isRectAreaLight){const N=e.get(L);N.color.copy(U).multiplyScalar(k),N.halfWidth.set(L.width*.5,0,0),N.halfHeight.set(0,L.height*.5,0),i.rectArea[_]=N,_++}else if(L.isPointLight){const N=e.get(L);if(N.color.copy(L.color).multiplyScalar(L.intensity),N.distance=L.distance,N.decay=L.decay,L.castShadow){const W=L.shadow,Z=t.get(L);Z.shadowIntensity=W.intensity,Z.shadowBias=W.bias,Z.shadowNormalBias=W.normalBias,Z.shadowRadius=W.radius,Z.shadowMapSize=W.mapSize,Z.shadowCameraNear=W.camera.near,Z.shadowCameraFar=W.camera.far,i.pointShadow[p]=Z,i.pointShadowMap[p]=F,i.pointShadowMatrix[p]=L.shadow.matrix,w++}i.point[p]=N,p++}else if(L.isHemisphereLight){const N=e.get(L);N.skyColor.copy(L.color).multiplyScalar(k),N.groundColor.copy(L.groundColor).multiplyScalar(k),i.hemi[y]=N,y++}}_>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Re.LTC_FLOAT_1,i.rectAreaLTC2=Re.LTC_FLOAT_2):(i.rectAreaLTC1=Re.LTC_HALF_1,i.rectAreaLTC2=Re.LTC_HALF_2)),i.ambient[0]=c,i.ambient[1]=h,i.ambient[2]=f;const D=i.hash;(D.sunLength!==d||D.directionalLength!==v||D.pointLength!==p||D.spotLength!==g||D.rectAreaLength!==_||D.hemiLength!==y||D.numSunShadows!==m||D.numDirectionalShadows!==E||D.numPointShadows!==w||D.numSpotShadows!==x||D.numSpotMaps!==S||D.numLightProbes!==b)&&(i.sun.length=d,i.directional.length=v,i.spot.length=g,i.rectArea.length=_,i.point.length=p,i.hemi.length=y,i.sunShadow.length=m,i.sunShadowMap.length=m,i.sunShadowMatrix.length=M,i.sunShadowCascade.length=M,i.directionalShadow.length=E,i.directionalShadowMap.length=E,i.directionalShadowMatrix.length=E,i.pointShadow.length=w,i.pointShadowMap.length=w,i.pointShadowMatrix.length=w,i.spotShadow.length=x,i.spotShadowMap.length=x,i.spotLightMatrix.length=x+S-R,i.spotLightMap.length=S,i.numSpotLightShadowsWithMaps=R,i.numLightProbes=b,D.sunLength=d,D.directionalLength=v,D.pointLength=p,D.spotLength=g,D.rectAreaLength=_,D.hemiLength=y,D.numSunShadows=m,D.numDirectionalShadows=E,D.numPointShadows=w,D.numSpotShadows=x,D.numSpotMaps=S,D.numLightProbes=b,i.version=Nb++)}function l(u,c){let h=0,f=0,d=0,m=0,M=0,v=0;const p=c.matrixWorldInverse;for(let g=0,_=u.length;g<_;g++){const y=u[g];if(y.isSunLight){const E=i.sun[h];E.direction.setFromMatrixPosition(y.matrixWorld),E.direction.transformDirection(p),h++}else if(y.isDirectionalLight){const E=i.directional[f];E.direction.setFromMatrixPosition(y.matrixWorld),r.setFromMatrixPosition(y.target.matrixWorld),E.direction.sub(r),E.direction.transformDirection(p),f++}else if(y.isSpotLight){const E=i.spot[m];E.position.setFromMatrixPosition(y.matrixWorld),E.position.applyMatrix4(p),E.direction.setFromMatrixPosition(y.matrixWorld),r.setFromMatrixPosition(y.target.matrixWorld),E.direction.sub(r),E.direction.transformDirection(p),m++}else if(y.isRectAreaLight){const E=i.rectArea[M];E.position.setFromMatrixPosition(y.matrixWorld),E.position.applyMatrix4(p),o.identity(),s.copy(y.matrixWorld),s.premultiply(p),o.extractRotation(s),E.halfWidth.set(y.width*.5,0,0),E.halfHeight.set(0,y.height*.5,0),E.halfWidth.applyMatrix4(o),E.halfHeight.applyMatrix4(o),M++}else if(y.isPointLight){const E=i.point[d];E.position.setFromMatrixPosition(y.matrixWorld),E.position.applyMatrix4(p),d++}else if(y.isHemisphereLight){const E=i.hemi[v];E.direction.setFromMatrixPosition(y.matrixWorld),E.direction.transformDirection(p),v++}}}return{setup:a,setupView:l,state:i}}function Qg(n){const e=new Ib(n),t=[],i=[],r=[];function s(h){c.camera=h,t.length=0,i.length=0,r.length=0}function o(h){h.isLightProbeGrid?r.push(h):t.push(h)}function a(h){i.push(h)}function l(){e.setup(t),r.sort((h,f)=>h.priority-f.priority||h.id-f.id)}function u(h){e.setupView(t,h)}const c={lightsArray:t,shadowsArray:i,lightProbeGridArray:r,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:s,state:c,setupLights:l,setupLightsView:u,pushLight:o,pushShadow:a}}function Ub(n){let e=new WeakMap;function t(r,s=0){const o=e.get(r);let a;return o===void 0?(a=new Qg(n),e.set(r,[a])):s>=o.length?(a=new Qg(n),o.push(a)):a=o[s],a}function i(){e=new WeakMap}return{get:t,dispose:i}}const Fb=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Ob=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,Bb=[new P(1,0,0),new P(-1,0,0),new P(0,1,0),new P(0,-1,0),new P(0,0,1),new P(0,0,-1)],kb=[new P(0,-1,0),new P(0,-1,0),new P(0,0,1),new P(0,0,-1),new P(0,-1,0),new P(0,-1,0)],jg=new ht,ta=new P,Kh=new P;function zb(n,e,t){let i=new rl;const r=new Ee,s=new Ee,o=new Ht,a=new Qw,l=new jw,u={},c=t.maxTextureSize,h={[Ts]:Rn,[Rn]:Ts,[rn]:rn},f=new kn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ee},radius:{value:4}},vertexShader:Fb,fragmentShader:Ob}),d=f.clone();d.defines.HORIZONTAL_PASS=1;const m=new Dt;m.setAttribute("position",new Gt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const M=new $e(m,f),v=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Du;let p=this.type;this.render=function(w,x,S){if(v.enabled===!1||v.autoUpdate===!1&&v.needsUpdate===!1||w.length===0)return;this.type===Cx&&(Ze("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Du);const R=n.getRenderTarget(),b=n.getActiveCubeFace(),D=n.getActiveMipmapLevel(),H=n.state;H.setBlending(vs),H.buffers.depth.getReversed()===!0?H.buffers.color.setClear(0,0,0,0):H.buffers.color.setClear(1,1,1,1),H.buffers.depth.setTest(!0),H.setScissorTest(!1);const X=p!==this.type;X&&x.traverse(function(L){L.material&&(Array.isArray(L.material)?L.material.forEach(U=>U.needsUpdate=!0):L.material.needsUpdate=!0)});for(let L=0,U=w.length;L<U;L++){const k=w[L],I=k.shadow;if(I===void 0){Ze("WebGLShadowMap:",k,"has no shadow.");continue}if(I.autoUpdate===!1&&I.needsUpdate===!1)continue;r.copy(I.mapSize);const F=I.getFrameExtents();r.multiply(F),s.copy(I.mapSize),(r.x>c||r.y>c)&&(r.x>c&&(s.x=Math.floor(c/F.x),r.x=s.x*F.x,I.mapSize.x=s.x),r.y>c&&(s.y=Math.floor(c/F.y),r.y=s.y*F.y,I.mapSize.y=s.y));const N=n.state.buffers.depth.getReversed();if(I.camera._reversedDepth=N,I.map===null||X===!0){if(I.map!==null&&(I.map.depthTexture!==null&&(I.map.depthTexture.dispose(),I.map.depthTexture=null),I.map.dispose()),this.type===da){if(k.isPointLight){Ze("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}I.map=new Gn(r.x,r.y,{format:As,type:Hn,minFilter:Cn,magFilter:Cn,generateMipmaps:!1}),I.map.texture.name=k.name+".shadowMap",I.map.depthTexture=new Ao(r.x,r.y,Ni),I.map.depthTexture.name=k.name+".shadowMapDepth",I.map.depthTexture.format=Kr,I.map.depthTexture.compareFunction=null,I.map.depthTexture.minFilter=gn,I.map.depthTexture.magFilter=gn}else k.isPointLight?(I.map=new _m(r.x),I.map.depthTexture=new Kx(r.x,Ki)):(I.map=new Gn(r.x,r.y),I.map.depthTexture=new Ao(r.x,r.y,Ki)),I.map.depthTexture.name=k.name+".shadowMap",I.map.depthTexture.format=Kr,this.type===Du?(I.map.depthTexture.compareFunction=N?kx:Bx,I.map.depthTexture.minFilter=Cn,I.map.depthTexture.magFilter=Cn):(I.map.depthTexture.compareFunction=null,I.map.depthTexture.minFilter=gn,I.map.depthTexture.magFilter=gn);I.camera.updateProjectionMatrix()}I.map.isWebGLCubeRenderTarget!==!0&&(I.map.width!==r.x||I.map.height!==r.y)&&I.map.setSize(r.x,r.y);const W=I.map.isWebGLCubeRenderTarget?6:I.getViewportCount();k.isPointLight!==!0&&I.updateMatrices(k,S);const Z=I.camera.layers.mask&4294967294?I.camera.layers:S.layers;for(let ae=0;ae<W;ae++){const Le=I.getCamera(ae);if(k.isPointLight){const Q=I.camera,he=I.matrix,xe=k.distance||Q.far;xe!==Q.far&&(Q.far=xe,Q.updateProjectionMatrix()),ta.setFromMatrixPosition(k.matrixWorld),Q.position.copy(ta),Kh.copy(Q.position),Kh.add(Bb[ae]),Q.up.copy(kb[ae]),Q.lookAt(Kh),Q.updateMatrixWorld(),he.makeTranslation(-ta.x,-ta.y,-ta.z),jg.multiplyMatrices(Q.projectionMatrix,Q.matrixWorldInverse),I._frustum.setFromProjectionMatrix(jg,Q.coordinateSystem,Q.reversedDepth)}if(I.map.isWebGLCubeRenderTarget)n.setRenderTarget(I.map,ae),n.clear();else{ae===0&&(n.setRenderTarget(I.map),n.clear());const Q=I.getViewport(ae);o.set(s.x*Q.x,s.y*Q.y,s.x*Q.z,s.y*Q.w),H.viewport(o)}i=I.getFrustum(ae),y(x,S,Le,k,Z,this.type)}I.isPointLightShadow!==!0&&this.type===da&&g(I,S),I.needsUpdate=!1}p=this.type,v.needsUpdate=!1,n.setRenderTarget(R,b,D)};function g(w,x){const S=e.update(M);f.defines.VSM_SAMPLES!==w.blurSamples&&(f.defines.VSM_SAMPLES=w.blurSamples,d.defines.VSM_SAMPLES=w.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),w.mapPass===null?w.mapPass=new Gn(r.x,r.y,{format:As,type:Hn}):(w.mapPass.width!==w.map.width||w.mapPass.height!==w.map.height)&&w.mapPass.setSize(w.map.width,w.map.height),f.uniforms.shadow_pass.value=w.map.depthTexture,f.uniforms.resolution.value.set(w.map.width,w.map.height),f.uniforms.radius.value=w.radius,n.setRenderTarget(w.mapPass),n.clear(),n.renderBufferDirect(x,null,S,f,M,null),d.uniforms.shadow_pass.value=w.mapPass.texture,d.uniforms.resolution.value.set(w.map.width,w.map.height),d.uniforms.radius.value=w.radius,n.setRenderTarget(w.map),n.clear(),n.renderBufferDirect(x,null,S,d,M,null)}function _(w,x,S,R){let b=null;const D=S.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(D!==void 0)b=D;else if(b=S.isPointLight===!0?l:a,n.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){const H=b.uuid,X=x.uuid;let L=u[H];L===void 0&&(L={},u[H]=L);let U=L[X];U===void 0&&(U=b.clone(),L[X]=U,x.addEventListener("dispose",E)),b=U}if(b.visible=x.visible,b.wireframe=x.wireframe,R===da?b.side=x.shadowSide!==null?x.shadowSide:x.side:b.side=x.shadowSide!==null?x.shadowSide:h[x.side],b.alphaMap=x.alphaMap,b.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,b.map=x.map,b.clipShadows=x.clipShadows,b.clippingPlanes=x.clippingPlanes,b.clipIntersection=x.clipIntersection,b.displacementMap=x.displacementMap,b.displacementScale=x.displacementScale,b.displacementBias=x.displacementBias,b.wireframeLinewidth=x.wireframeLinewidth,b.linewidth=x.linewidth,S.isPointLight===!0&&b.isMeshDistanceMaterial===!0){const H=n.properties.get(b);H.light=S}return b}function y(w,x,S,R,b,D){if(w.visible===!1)return;if(w.layers.test(b)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&D===da)&&(!w.frustumCulled||w.intersectsFrustum(i))){w.modelViewMatrix.multiplyMatrices(S.matrixWorldInverse,w.matrixWorld);const L=e.update(w),U=w.material;if(Array.isArray(U)){const k=L.groups;for(let I=0,F=k.length;I<F;I++){const N=k[I],W=U[N.materialIndex];if(W&&W.visible){const Z=_(w,W,R,D);w.onBeforeShadow(n,w,x,S,L,Z,N),n.renderBufferDirect(S,null,L,Z,w,N),w.onAfterShadow(n,w,x,S,L,Z,N)}}}else if(U.visible){const k=_(w,U,R,D);w.onBeforeShadow(n,w,x,S,L,k,null),n.renderBufferDirect(S,null,L,k,w,null),w.onAfterShadow(n,w,x,S,L,k,null)}}const X=w.children;for(let L=0,U=X.length;L<U;L++)y(X[L],x,S,R,b,D)}function E(w){w.target.removeEventListener("dispose",E);for(const S in u){const R=u[S],b=w.target.uuid;b in R&&(R[b].dispose(),delete R[b])}}}function Hb(n,e){function t(){let O=!1;const ie=new Ht;let ee=null;const ye=new Ht(0,0,0,0);return{setMask:function(ge){ee!==ge&&!O&&(n.colorMask(ge,ge,ge,ge),ee=ge)},setLocked:function(ge){O=ge},setClear:function(ge,B,$,le,Y){Y===!0&&(ge*=le,B*=le,$*=le),ie.set(ge,B,$,le),ye.equals(ie)===!1&&(n.clearColor(ge,B,$,le),ye.copy(ie))},reset:function(){O=!1,ee=null,ye.set(-1,0,0,0)}}}function i(){let O=!1,ie=!1,ee=null,ye=null,ge=null;return{setReversed:function(B){if(ie!==B){const $=e.get("EXT_clip_control");B?$.clipControlEXT($.LOWER_LEFT_EXT,$.ZERO_TO_ONE_EXT):$.clipControlEXT($.LOWER_LEFT_EXT,$.NEGATIVE_ONE_TO_ONE_EXT),ie=B;const le=ge;ge=null,this.setClear(le)}},getReversed:function(){return ie},setTest:function(B){B?pe(n.DEPTH_TEST):Ne(n.DEPTH_TEST)},setMask:function(B){ee!==B&&!O&&(n.depthMask(B),ee=B)},setFunc:function(B){if(ie&&(B=H1[B]),ye!==B){switch(B){case td:n.depthFunc(n.NEVER);break;case nd:n.depthFunc(n.ALWAYS);break;case id:n.depthFunc(n.LESS);break;case Qa:n.depthFunc(n.LEQUAL);break;case rd:n.depthFunc(n.EQUAL);break;case sd:n.depthFunc(n.GEQUAL);break;case od:n.depthFunc(n.GREATER);break;case ad:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}ye=B}},setLocked:function(B){O=B},setClear:function(B){ge!==B&&(ge=B,ie&&(B=1-B),n.clearDepth(B))},reset:function(){O=!1,ee=null,ye=null,ge=null,ie=!1}}}function r(){let O=!1,ie=null,ee=null,ye=null,ge=null,B=null,$=null,le=null,Y=null;return{setTest:function(fe){O||(fe?pe(n.STENCIL_TEST):Ne(n.STENCIL_TEST))},setMask:function(fe){ie!==fe&&!O&&(n.stencilMask(fe),ie=fe)},setFunc:function(fe,Ue,V){(ee!==fe||ye!==Ue||ge!==V)&&(n.stencilFunc(fe,Ue,V),ee=fe,ye=Ue,ge=V)},setOp:function(fe,Ue,V){(B!==fe||$!==Ue||le!==V)&&(n.stencilOp(fe,Ue,V),B=fe,$=Ue,le=V)},setLocked:function(fe){O=fe},setClear:function(fe){Y!==fe&&(n.clearStencil(fe),Y=fe)},reset:function(){O=!1,ie=null,ee=null,ye=null,ge=null,B=null,$=null,le=null,Y=null}}}const s=new t,o=new i,a=new r;let l={};const u=new WeakMap;let c={},h={},f={},d=new WeakMap,m=[],M=null,v=!1,p=null,g=null,_=null,y=null,E=null,w=null,x=null,S=new De(0,0,0),R=0,b=!1,D=null,H=null,X=null,L=null,U=null;const k=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let I=!1,F=0;const N=n.getParameter(n.VERSION);N.indexOf("WebGL")!==-1?(F=parseFloat(/^WebGL (\d)/.exec(N)[1]),I=F>=1):N.indexOf("OpenGL ES")!==-1&&(F=parseFloat(/^OpenGL ES (\d)/.exec(N)[1]),I=F>=2);let W=null,Z={};const ae=n.getParameter(n.SCISSOR_BOX),Le=n.getParameter(n.VIEWPORT),Q=new Ht().fromArray(ae),he=new Ht().fromArray(Le);function xe(O,ie,ee,ye){const ge=new Uint8Array(4),B=n.createTexture();n.bindTexture(O,B),n.texParameteri(O,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(O,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let $=0;$<ee;$++)O===n.TEXTURE_3D||O===n.TEXTURE_2D_ARRAY?n.texImage3D(ie,0,n.RGBA,1,1,ye,0,n.RGBA,n.UNSIGNED_BYTE,ge):n.texImage2D(ie+$,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,ge);return B}const de={};de[n.TEXTURE_2D]=xe(n.TEXTURE_2D,n.TEXTURE_2D,1),de[n.TEXTURE_CUBE_MAP]=xe(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),de[n.TEXTURE_2D_ARRAY]=xe(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),de[n.TEXTURE_3D]=xe(n.TEXTURE_3D,n.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),a.setClear(0),pe(n.DEPTH_TEST),o.setFunc(Qa),rt(!1),vt(W0),pe(n.CULL_FACE),At(vs);function pe(O){c[O]!==!0&&(n.enable(O),c[O]=!0)}function Ne(O){c[O]!==!1&&(n.disable(O),c[O]=!1)}function gt(O,ie){return f[O]!==ie?(n.bindFramebuffer(O,ie),f[O]=ie,O===n.DRAW_FRAMEBUFFER&&(f[n.FRAMEBUFFER]=ie),O===n.FRAMEBUFFER&&(f[n.DRAW_FRAMEBUFFER]=ie),!0):!1}function ze(O,ie){let ee=m,ye=!1;if(O){ee=d.get(ie),ee===void 0&&(ee=[],d.set(ie,ee));const ge=O.textures;if(ee.length!==ge.length||ee[0]!==n.COLOR_ATTACHMENT0){for(let B=0,$=ge.length;B<$;B++)ee[B]=n.COLOR_ATTACHMENT0+B;ee.length=ge.length,ye=!0}}else ee[0]!==n.BACK&&(ee[0]=n.BACK,ye=!0);ye&&n.drawBuffers(ee)}function it(O){return M!==O?(n.useProgram(O),M=O,!0):!1}const Ke={[Ks]:n.FUNC_ADD,[u1]:n.FUNC_SUBTRACT,[c1]:n.FUNC_REVERSE_SUBTRACT};Ke[h1]=n.MIN,Ke[f1]=n.MAX;const Je={[d1]:n.ZERO,[p1]:n.ONE,[m1]:n.SRC_COLOR,[Rx]:n.SRC_ALPHA,[M1]:n.SRC_ALPHA_SATURATE,[x1]:n.DST_COLOR,[v1]:n.DST_ALPHA,[g1]:n.ONE_MINUS_SRC_COLOR,[Px]:n.ONE_MINUS_SRC_ALPHA,[y1]:n.ONE_MINUS_DST_COLOR,[_1]:n.ONE_MINUS_DST_ALPHA,[S1]:n.CONSTANT_COLOR,[w1]:n.ONE_MINUS_CONSTANT_COLOR,[E1]:n.CONSTANT_ALPHA,[T1]:n.ONE_MINUS_CONSTANT_ALPHA};function At(O,ie,ee,ye,ge,B,$,le,Y,fe){if(O===vs){v===!0&&(Ne(n.BLEND),v=!1);return}if(v===!1&&(pe(n.BLEND),v=!0),O!==l1){if(O!==p||fe!==b){if((g!==Ks||E!==Ks)&&(n.blendEquation(n.FUNC_ADD),g=Ks,E=Ks),fe)switch(O){case ba:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Ja:n.blendFunc(n.ONE,n.ONE);break;case X0:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Y0:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:St("WebGLState: Invalid blending: ",O);break}else switch(O){case ba:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Ja:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case X0:St("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Y0:St("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:St("WebGLState: Invalid blending: ",O);break}_=null,y=null,w=null,x=null,S.set(0,0,0),R=0,p=O,b=fe}return}ge=ge||ie,B=B||ee,$=$||ye,(ie!==g||ge!==E)&&(n.blendEquationSeparate(Ke[ie],Ke[ge]),g=ie,E=ge),(ee!==_||ye!==y||B!==w||$!==x)&&(n.blendFuncSeparate(Je[ee],Je[ye],Je[B],Je[$]),_=ee,y=ye,w=B,x=$),(le.equals(S)===!1||Y!==R)&&(n.blendColor(le.r,le.g,le.b,Y),S.copy(le),R=Y),p=O,b=!1}function bt(O,ie){O.side===rn?Ne(n.CULL_FACE):pe(n.CULL_FACE);let ee=O.side===Rn;ie&&(ee=!ee),rt(ee),O.blending===ba&&O.transparent===!1?At(vs):At(O.blending,O.blendEquation,O.blendSrc,O.blendDst,O.blendEquationAlpha,O.blendSrcAlpha,O.blendDstAlpha,O.blendColor,O.blendAlpha,O.premultipliedAlpha),o.setFunc(O.depthFunc),o.setTest(O.depthTest),o.setMask(O.depthWrite),s.setMask(O.colorWrite);const ye=O.stencilWrite;a.setTest(ye),ye&&(a.setMask(O.stencilWriteMask),a.setFunc(O.stencilFunc,O.stencilRef,O.stencilFuncMask),a.setOp(O.stencilFail,O.stencilZFail,O.stencilZPass)),te(O.polygonOffset,O.polygonOffsetFactor,O.polygonOffsetUnits),O.alphaToCoverage===!0?pe(n.SAMPLE_ALPHA_TO_COVERAGE):Ne(n.SAMPLE_ALPHA_TO_COVERAGE)}function rt(O){D!==O&&(O?n.frontFace(n.CW):n.frontFace(n.CCW),D=O)}function vt(O){O!==o1?(pe(n.CULL_FACE),O!==H&&(O===W0?n.cullFace(n.BACK):O===a1?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Ne(n.CULL_FACE),H=O}function un(O){O!==X&&(I&&n.lineWidth(O),X=O)}function te(O,ie,ee){O?(pe(n.POLYGON_OFFSET_FILL),(L!==ie||U!==ee)&&(L=ie,U=ee,o.getReversed()&&(ie=-ie,ee=-ee),n.polygonOffset(ie,ee))):Ne(n.POLYGON_OFFSET_FILL)}function we(O){O?pe(n.SCISSOR_TEST):Ne(n.SCISSOR_TEST)}function Ie(O){O===void 0&&(O=n.TEXTURE0+k-1),W!==O&&(n.activeTexture(O),W=O)}function Ve(O,ie,ee){ee===void 0&&(W===null?ee=n.TEXTURE0+k-1:ee=W);let ye=Z[ee];ye===void 0&&(ye={type:void 0,texture:void 0},Z[ee]=ye),(ye.type!==O||ye.texture!==ie)&&(W!==ee&&(n.activeTexture(ee),W=ee),n.bindTexture(O,ie||de[O]),ye.type=O,ye.texture=ie)}function z(){const O=Z[W];O!==void 0&&O.type!==void 0&&(n.bindTexture(O.type,null),O.type=void 0,O.texture=void 0)}function tt(){try{n.compressedTexImage2D(...arguments)}catch(O){St("WebGLState:",O)}}function qe(){try{n.compressedTexImage3D(...arguments)}catch(O){St("WebGLState:",O)}}function Qe(){try{n.texSubImage2D(...arguments)}catch(O){St("WebGLState:",O)}}function ue(){try{n.texSubImage3D(...arguments)}catch(O){St("WebGLState:",O)}}function st(){try{n.compressedTexSubImage2D(...arguments)}catch(O){St("WebGLState:",O)}}function be(){try{n.compressedTexSubImage3D(...arguments)}catch(O){St("WebGLState:",O)}}function We(){try{n.texStorage2D(...arguments)}catch(O){St("WebGLState:",O)}}function C(){try{n.texStorage3D(...arguments)}catch(O){St("WebGLState:",O)}}function T(){try{n.texImage2D(...arguments)}catch(O){St("WebGLState:",O)}}function q(){try{n.texImage3D(...arguments)}catch(O){St("WebGLState:",O)}}function ce(O){return h[O]!==void 0?h[O]:n.getParameter(O)}function se(O,ie){h[O]!==ie&&(n.pixelStorei(O,ie),h[O]=ie)}function _e(O){Q.equals(O)===!1&&(n.scissor(O.x,O.y,O.z,O.w),Q.copy(O))}function Me(O){he.equals(O)===!1&&(n.viewport(O.x,O.y,O.z,O.w),he.copy(O))}function ne(O,ie){let ee=u.get(ie);ee===void 0&&(ee=new WeakMap,u.set(ie,ee));let ye=ee.get(O);ye===void 0&&(ye=n.getUniformBlockIndex(ie,O.name),n.uniformBlockBinding(ie,ye,ye),ee.set(O,ye))}function re(O,ie,ee){const ge=u.get(ie).get(O);l[ge]!==ee&&(n.bindBufferBase(n.UNIFORM_BUFFER,ge,ee),l[ge]=ee)}function me(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),c={},h={},W=null,Z={},f={},l={},d=new WeakMap,m=[],M=null,v=!1,p=null,g=null,_=null,y=null,E=null,w=null,x=null,S=new De(0,0,0),R=0,b=!1,D=null,H=null,X=null,L=null,U=null,Q.set(0,0,n.canvas.width,n.canvas.height),he.set(0,0,n.canvas.width,n.canvas.height),s.reset(),o.reset(),a.reset()}return{buffers:{color:s,depth:o,stencil:a},enable:pe,disable:Ne,bindFramebuffer:gt,drawBuffers:ze,useProgram:it,setBlending:At,setMaterial:bt,setFlipSided:rt,setCullFace:vt,setLineWidth:un,setPolygonOffset:te,setScissorTest:we,activeTexture:Ie,bindTexture:Ve,unbindTexture:z,compressedTexImage2D:tt,compressedTexImage3D:qe,texImage2D:T,texImage3D:q,pixelStorei:se,getParameter:ce,updateUBOMapping:ne,uniformBlockBinding:re,texStorage2D:We,texStorage3D:C,texSubImage2D:Qe,texSubImage3D:ue,compressedTexSubImage2D:st,compressedTexSubImage3D:be,scissor:_e,viewport:Me,reset:me}}function Gb(n,e,t,i,r,s,o){const a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),u=new Ee,c=new WeakMap,h=new Set;let f;const d=new WeakMap,m=new Set,M=new FinalizationRegistry(C=>m.delete(C));let v=!1;try{v=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(C,T){return v?new OffscreenCanvas(C,T):mc("canvas")}function g(C,T,q){let ce=1;const se=We(C);if((se.width>q||se.height>q)&&(ce=q/Math.max(se.width,se.height)),ce<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){const _e=Math.floor(ce*se.width),Me=Math.floor(ce*se.height);f===void 0&&(f=p(_e,Me));const ne=T?p(_e,Me):f;return ne.width=_e,ne.height=Me,ne.getContext("2d").drawImage(C,0,0,_e,Me),Ze("WebGLRenderer: Texture has been resized from ("+se.width+"x"+se.height+") to ("+_e+"x"+Me+")."),ne}else return"data"in C&&Ze("WebGLRenderer: Image in DataTexture is too big ("+se.width+"x"+se.height+")."),C;return C}function _(C){return C.generateMipmaps}function y(C){n.generateMipmap(C)}function E(C){return C.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?n.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function w(C,T,q,ce,se,_e=!1){if(C!==null){if(n[C]!==void 0)return n[C];Ze("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let Me;ce&&(Me=e.get("EXT_texture_norm16"),Me||Ze("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let ne=T;if(T===n.RED&&(q===n.FLOAT&&(ne=n.R32F),q===n.HALF_FLOAT&&(ne=n.R16F),q===n.UNSIGNED_BYTE&&(ne=n.R8),q===n.UNSIGNED_SHORT&&Me&&(ne=Me.R16_EXT),q===n.SHORT&&Me&&(ne=Me.R16_SNORM_EXT)),T===n.RED_INTEGER&&(q===n.UNSIGNED_BYTE&&(ne=n.R8UI),q===n.UNSIGNED_SHORT&&(ne=n.R16UI),q===n.UNSIGNED_INT&&(ne=n.R32UI),q===n.BYTE&&(ne=n.R8I),q===n.SHORT&&(ne=n.R16I),q===n.INT&&(ne=n.R32I)),T===n.RG&&(q===n.FLOAT&&(ne=n.RG32F),q===n.HALF_FLOAT&&(ne=n.RG16F),q===n.UNSIGNED_BYTE&&(ne=n.RG8),q===n.UNSIGNED_SHORT&&Me&&(ne=Me.RG16_EXT),q===n.SHORT&&Me&&(ne=Me.RG16_SNORM_EXT)),T===n.RG_INTEGER&&(q===n.UNSIGNED_BYTE&&(ne=n.RG8UI),q===n.UNSIGNED_SHORT&&(ne=n.RG16UI),q===n.UNSIGNED_INT&&(ne=n.RG32UI),q===n.BYTE&&(ne=n.RG8I),q===n.SHORT&&(ne=n.RG16I),q===n.INT&&(ne=n.RG32I)),T===n.RGB_INTEGER&&(q===n.UNSIGNED_BYTE&&(ne=n.RGB8UI),q===n.UNSIGNED_SHORT&&(ne=n.RGB16UI),q===n.UNSIGNED_INT&&(ne=n.RGB32UI),q===n.BYTE&&(ne=n.RGB8I),q===n.SHORT&&(ne=n.RGB16I),q===n.INT&&(ne=n.RGB32I)),T===n.RGBA_INTEGER&&(q===n.UNSIGNED_BYTE&&(ne=n.RGBA8UI),q===n.UNSIGNED_SHORT&&(ne=n.RGBA16UI),q===n.UNSIGNED_INT&&(ne=n.RGBA32UI),q===n.BYTE&&(ne=n.RGBA8I),q===n.SHORT&&(ne=n.RGBA16I),q===n.INT&&(ne=n.RGBA32I)),T===n.RGB&&(q===n.UNSIGNED_SHORT&&Me&&(ne=Me.RGB16_EXT),q===n.SHORT&&Me&&(ne=Me.RGB16_SNORM_EXT),q===n.UNSIGNED_INT_5_9_9_9_REV&&(ne=n.RGB9_E5),q===n.UNSIGNED_INT_10F_11F_11F_REV&&(ne=n.R11F_G11F_B10F)),T===n.RGBA){const re=_e?pc:mt.getTransfer(se);q===n.FLOAT&&(ne=n.RGBA32F),q===n.HALF_FLOAT&&(ne=n.RGBA16F),q===n.UNSIGNED_BYTE&&(ne=re===wt?n.SRGB8_ALPHA8:n.RGBA8),q===n.UNSIGNED_SHORT&&Me&&(ne=Me.RGBA16_EXT),q===n.SHORT&&Me&&(ne=Me.RGBA16_SNORM_EXT),q===n.UNSIGNED_SHORT_4_4_4_4&&(ne=n.RGBA4),q===n.UNSIGNED_SHORT_5_5_5_1&&(ne=n.RGB5_A1)}return(ne===n.R16F||ne===n.R32F||ne===n.RG16F||ne===n.RG32F||ne===n.RGBA16F||ne===n.RGBA32F)&&e.get("EXT_color_buffer_float"),ne}function x(C,T){let q;return C?T===null||T===Ki||T===Eo?q=n.DEPTH24_STENCIL8:T===Ni?q=n.DEPTH32F_STENCIL8:T===tl&&(q=n.DEPTH24_STENCIL8,Ze("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===Ki||T===Eo?q=n.DEPTH_COMPONENT24:T===Ni?q=n.DEPTH_COMPONENT32F:T===tl&&(q=n.DEPTH_COMPONENT16),q}function S(C,T){return _(C)===!0||C.isFramebufferTexture&&C.minFilter!==gn&&C.minFilter!==Cn?Math.log2(Math.max(T.width,T.height))+1:C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?T.mipmaps.length:1}function R(C){const T=new WeakRef(C);i.get(C).__ref=T,m.add(T),M.register(C,T,T)}function b(C){const T=i.get(C).__ref;T!==void 0&&(m.delete(T),M.unregister(T))}function D(C){X(C.target)}function H(C){L(C.target)}function X(C){C.removeEventListener("dispose",D),b(C),k(C),C.isVideoTexture&&c.delete(C),C.isHTMLTexture&&h.delete(C)}function L(C){C.removeEventListener("dispose",H),b(C),F(C)}function U(){for(const C of m){const T=C.deref();T!==void 0&&(T.isRenderTarget===!0?L(T):X(T))}m.clear(),h.clear()}function k(C){const T=i.get(C);if(T.__webglInit===void 0)return;const q=C.source,ce=d.get(q);if(ce){const se=ce[T.__cacheKey];se.usedTimes--,se.usedTimes===0&&I(C),Object.keys(ce).length===0&&d.delete(q)}i.remove(C)}function I(C){const T=i.get(C);n.deleteTexture(T.__webglTexture);const q=C.source,ce=d.get(q);delete ce[T.__cacheKey],o.memory.textures--}function F(C){const T=i.get(C);T.__depthDisposeCallback&&T.__depthDisposeCallback();const q=C.depthTexture;if(q&&q.renderTarget===C&&X(q),C.isWebGLCubeRenderTarget)for(let se=0;se<6;se++){if(Array.isArray(T.__webglFramebuffer[se]))for(let _e=0;_e<T.__webglFramebuffer[se].length;_e++)n.deleteFramebuffer(T.__webglFramebuffer[se][_e]);else n.deleteFramebuffer(T.__webglFramebuffer[se]);T.__webglDepthbuffer&&n.deleteRenderbuffer(T.__webglDepthbuffer[se])}else{if(Array.isArray(T.__webglFramebuffer))for(let se=0;se<T.__webglFramebuffer.length;se++)n.deleteFramebuffer(T.__webglFramebuffer[se]);else n.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&n.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&n.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let se=0;se<T.__webglColorRenderbuffer.length;se++)T.__webglColorRenderbuffer[se]&&n.deleteRenderbuffer(T.__webglColorRenderbuffer[se]);T.__webglDepthRenderbuffer&&n.deleteRenderbuffer(T.__webglDepthRenderbuffer)}const ce=C.textures;for(let se=0,_e=ce.length;se<_e;se++){const Me=i.get(ce[se]);Me.__webglTexture&&(n.deleteTexture(Me.__webglTexture),o.memory.textures--),i.remove(ce[se])}i.remove(C)}let N=0;function W(){N=0}function Z(){return N}function ae(C){N=C}function Le(){const C=N;return C>=r.maxTextures&&Ze("WebGLTextures: Trying to use "+(C+1)+" texture units while this GPU supports only "+r.maxTextures),N+=1,C}function Q(C){const T=[];return T.push(C.wrapS),T.push(C.wrapT),T.push(C.wrapR||0),T.push(C.magFilter),T.push(C.minFilter),T.push(C.anisotropy),T.push(C.internalFormat),T.push(C.format),T.push(C.type),T.push(C.generateMipmaps),T.push(C.mipmapsAutoUpdate),T.push(C.premultiplyAlpha),T.push(C.flipY),T.push(C.unpackAlignment),T.push(C.colorSpace),T.join()}function he(C,T){const q=i.get(C);if(C.isVideoTexture&&st(C),C.isRenderTargetTexture===!1&&C.isExternalTexture!==!0&&C.version>0&&q.__version!==C.version){const ce=C.image;if(ce===null)Ze("WebGLRenderer: Texture marked for update but no image data found.");else if(ce.complete===!1)Ze("WebGLRenderer: Texture marked for update but image is incomplete");else{bt(q,C,T);return}}else C.isExternalTexture&&(q.__webglTexture=C.sourceTexture?C.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,q.__webglTexture,n.TEXTURE0+T)}function xe(C,T){const q=i.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&q.__version!==C.version){bt(q,C,T);return}else C.isExternalTexture&&(q.__webglTexture=C.sourceTexture?C.sourceTexture:null);t.bindTexture(n.TEXTURE_2D_ARRAY,q.__webglTexture,n.TEXTURE0+T)}function de(C,T){const q=i.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&q.__version!==C.version){bt(q,C,T);return}t.bindTexture(n.TEXTURE_3D,q.__webglTexture,n.TEXTURE0+T)}function pe(C,T){const q=i.get(C);if(C.version>0&&q.__version!==C.version){rt(q,C,T);return}t.bindTexture(n.TEXTURE_CUBE_MAP,q.__webglTexture,n.TEXTURE0+T)}const Ne={[el]:n.REPEAT,[Li]:n.CLAMP_TO_EDGE,[ld]:n.MIRRORED_REPEAT},gt={[gn]:n.NEAREST,[C1]:n.NEAREST_MIPMAP_NEAREST,[Bl]:n.NEAREST_MIPMAP_LINEAR,[Cn]:n.LINEAR,[xh]:n.LINEAR_MIPMAP_NEAREST,[Or]:n.LINEAR_MIPMAP_LINEAR},ze={[N1]:n.NEVER,[zx]:n.ALWAYS,[D1]:n.LESS,[Bx]:n.LEQUAL,[I1]:n.EQUAL,[kx]:n.GEQUAL,[U1]:n.GREATER,[F1]:n.NOTEQUAL};function it(C,T){if(T.type===Ni&&e.has("OES_texture_float_linear")===!1&&(T.magFilter===Cn||T.magFilter===xh||T.magFilter===Bl||T.magFilter===Or||T.minFilter===Cn||T.minFilter===xh||T.minFilter===Bl||T.minFilter===Or)&&Ze("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(C,n.TEXTURE_WRAP_S,Ne[T.wrapS]),n.texParameteri(C,n.TEXTURE_WRAP_T,Ne[T.wrapT]),(C===n.TEXTURE_3D||C===n.TEXTURE_2D_ARRAY)&&n.texParameteri(C,n.TEXTURE_WRAP_R,Ne[T.wrapR]),n.texParameteri(C,n.TEXTURE_MAG_FILTER,gt[T.magFilter]),n.texParameteri(C,n.TEXTURE_MIN_FILTER,gt[T.minFilter]),T.compareFunction&&(n.texParameteri(C,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(C,n.TEXTURE_COMPARE_FUNC,ze[T.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===gn||T.minFilter!==Bl&&T.minFilter!==Or||T.type===Ni&&e.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||i.get(T).__currentAnisotropy){const q=e.get("EXT_texture_filter_anisotropic");n.texParameterf(C,q.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,r.getMaxAnisotropy())),i.get(T).__currentAnisotropy=T.anisotropy}}}function Ke(C,T){let q=!1;C.__webglInit===void 0&&(C.__webglInit=!0,T.addEventListener("dispose",D),R(T));const ce=T.source;let se=d.get(ce);se===void 0&&(se={},d.set(ce,se));const _e=Q(T);if(_e!==C.__cacheKey){se[_e]===void 0&&(se[_e]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,q=!0),se[_e].usedTimes++;const Me=se[C.__cacheKey];Me!==void 0&&(se[C.__cacheKey].usedTimes--,Me.usedTimes===0&&I(T)),C.__cacheKey=_e,C.__webglTexture=se[_e].texture}return q}function Je(C,T,q){return Math.floor(Math.floor(C/q)/T)}function At(C,T,q,ce){const _e=C.updateRanges;if(_e.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,T.width,T.height,q,ce,T.data);else{_e.sort((O,ie)=>O.start-ie.start);let Me=0;for(let O=1;O<_e.length;O++){const ie=_e[Me],ee=_e[O],ye=ie.start+ie.count,ge=Je(ee.start,T.width,4),B=Je(ie.start,T.width,4);ee.start<=ye+1&&ge===B&&Je(ee.start+ee.count-1,T.width,4)===ge?ie.count=Math.max(ie.count,ee.start+ee.count-ie.start):(++Me,_e[Me]=ee)}_e.length=Me+1;const ne=t.getParameter(n.UNPACK_ROW_LENGTH),re=t.getParameter(n.UNPACK_SKIP_PIXELS),me=t.getParameter(n.UNPACK_SKIP_ROWS);t.pixelStorei(n.UNPACK_ROW_LENGTH,T.width);for(let O=0,ie=_e.length;O<ie;O++){const ee=_e[O],ye=Math.floor(ee.start/4),ge=Math.ceil(ee.count/4),B=ye%T.width,$=Math.floor(ye/T.width),le=ge,Y=1;t.pixelStorei(n.UNPACK_SKIP_PIXELS,B),t.pixelStorei(n.UNPACK_SKIP_ROWS,$),t.texSubImage2D(n.TEXTURE_2D,0,B,$,le,Y,q,ce,T.data)}C.clearUpdateRanges(),t.pixelStorei(n.UNPACK_ROW_LENGTH,ne),t.pixelStorei(n.UNPACK_SKIP_PIXELS,re),t.pixelStorei(n.UNPACK_SKIP_ROWS,me)}}function bt(C,T,q){let ce=n.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(ce=n.TEXTURE_2D_ARRAY),T.isData3DTexture&&(ce=n.TEXTURE_3D);const se=Ke(C,T),_e=T.source;t.bindTexture(ce,C.__webglTexture,n.TEXTURE0+q);const Me=i.get(_e);if(_e.version!==Me.__version||se===!0){if(t.activeTexture(n.TEXTURE0+q),(typeof ImageBitmap<"u"&&T.image instanceof ImageBitmap)===!1){const Y=mt.getPrimaries(mt.workingColorSpace),fe=T.colorSpace===ar?null:mt.getPrimaries(T.colorSpace),Ue=T.colorSpace===ar||Y===fe?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,T.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ue)}t.pixelStorei(n.UNPACK_ALIGNMENT,T.unpackAlignment);let re=g(T.image,!1,r.maxTextureSize);re=be(T,re);const me=s.convert(T.format,T.colorSpace),O=s.convert(T.type);let ie=w(T.internalFormat,me,O,T.normalized,T.colorSpace,T.isVideoTexture);it(ce,T);let ee;const ye=T.mipmaps,ge=T.isVideoTexture!==!0,B=Me.__version===void 0||se===!0,$=_e.dataReady,le=S(T,re);if(T.isDepthTexture)ie=x(T.format===Br,T.type),B&&(ge?t.texStorage2D(n.TEXTURE_2D,1,ie,re.width,re.height):t.texImage2D(n.TEXTURE_2D,0,ie,re.width,re.height,0,me,O,null));else if(T.isDataTexture)if(ye.length>0){ge&&B&&t.texStorage2D(n.TEXTURE_2D,le,ie,ye[0].width,ye[0].height);for(let Y=0,fe=ye.length;Y<fe;Y++)ee=ye[Y],ge?$&&t.texSubImage2D(n.TEXTURE_2D,Y,0,0,ee.width,ee.height,me,O,ee.data):t.texImage2D(n.TEXTURE_2D,Y,ie,ee.width,ee.height,0,me,O,ee.data);T.generateMipmaps=!1}else ge?(B&&t.texStorage2D(n.TEXTURE_2D,le,ie,re.width,re.height),$&&At(T,re,me,O)):t.texImage2D(n.TEXTURE_2D,0,ie,re.width,re.height,0,me,O,re.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){ge&&B&&t.texStorage3D(n.TEXTURE_2D_ARRAY,le,ie,ye[0].width,ye[0].height,re.depth);for(let Y=0,fe=ye.length;Y<fe;Y++)if(ee=ye[Y],T.format!==Di)if(me!==null)if(ge){if($)if(T.layerUpdates.size>0){const Ue=Ng(ee.width,ee.height,T.format,T.type);for(const V of T.layerUpdates){const oe=ee.data.subarray(V*Ue/ee.data.BYTES_PER_ELEMENT,(V+1)*Ue/ee.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,Y,0,0,V,ee.width,ee.height,1,me,oe)}}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,Y,0,0,0,ee.width,ee.height,re.depth,me,ee.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,Y,ie,ee.width,ee.height,re.depth,0,ee.data,0,0);else Ze("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ge?$&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,Y,0,0,0,ee.width,ee.height,re.depth,me,O,ee.data):t.texImage3D(n.TEXTURE_2D_ARRAY,Y,ie,ee.width,ee.height,re.depth,0,me,O,ee.data);T.layerUpdates.size>0&&T.clearLayerUpdates()}else{ge&&B&&t.texStorage2D(n.TEXTURE_2D,le,ie,ye[0].width,ye[0].height);for(let Y=0,fe=ye.length;Y<fe;Y++)ee=ye[Y],T.format!==Di?me!==null?ge?$&&t.compressedTexSubImage2D(n.TEXTURE_2D,Y,0,0,ee.width,ee.height,me,ee.data):t.compressedTexImage2D(n.TEXTURE_2D,Y,ie,ee.width,ee.height,0,ee.data):Ze("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ge?$&&t.texSubImage2D(n.TEXTURE_2D,Y,0,0,ee.width,ee.height,me,O,ee.data):t.texImage2D(n.TEXTURE_2D,Y,ie,ee.width,ee.height,0,me,O,ee.data)}else if(T.isDataArrayTexture)if(ge){if(B&&t.texStorage3D(n.TEXTURE_2D_ARRAY,le,ie,re.width,re.height,re.depth),$)if(T.layerUpdates.size>0){const Y=Ng(re.width,re.height,T.format,T.type);for(const fe of T.layerUpdates){const Ue=re.data.subarray(fe*Y/re.data.BYTES_PER_ELEMENT,(fe+1)*Y/re.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,fe,re.width,re.height,1,me,O,Ue)}T.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,re.width,re.height,re.depth,me,O,re.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,ie,re.width,re.height,re.depth,0,me,O,re.data);else if(T.isData3DTexture)ge?(B&&t.texStorage3D(n.TEXTURE_3D,le,ie,re.width,re.height,re.depth),$&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,re.width,re.height,re.depth,me,O,re.data)):t.texImage3D(n.TEXTURE_3D,0,ie,re.width,re.height,re.depth,0,me,O,re.data);else if(T.isFramebufferTexture){if(B)if(ge)t.texStorage2D(n.TEXTURE_2D,le,ie,re.width,re.height);else{let Y=re.width,fe=re.height;for(let Ue=0;Ue<le;Ue++)t.texImage2D(n.TEXTURE_2D,Ue,ie,Y,fe,0,me,O,null),Y>>=1,fe>>=1}}else if(T.isHTMLTexture){if("texElementImage2D"in n){const Y=n.canvas;if(Y.hasAttribute("layoutsubtree")||Y.setAttribute("layoutsubtree","true"),re.parentNode!==Y){Y.appendChild(re),h.add(T),Y.onpaint=fe=>{const Ue=fe.changedElements;for(const V of h)Ue.includes(V.image)&&(V.needsUpdate=!0)},Y.requestPaint();return}if(n.texElementImage2D.length===3)n.texElementImage2D(n.TEXTURE_2D,n.RGBA8,re);else{const Ue=n.RGBA,V=n.RGBA,oe=n.UNSIGNED_BYTE;n.texElementImage2D(n.TEXTURE_2D,0,Ue,V,oe,re)}n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(ye.length>0){if(ge&&B){const Y=We(ye[0]);t.texStorage2D(n.TEXTURE_2D,le,ie,Y.width,Y.height)}for(let Y=0,fe=ye.length;Y<fe;Y++)ee=ye[Y],ge?$&&t.texSubImage2D(n.TEXTURE_2D,Y,0,0,me,O,ee):t.texImage2D(n.TEXTURE_2D,Y,ie,me,O,ee);T.generateMipmaps=!1}else if(ge){if(B){const Y=We(re);t.texStorage2D(n.TEXTURE_2D,le,ie,Y.width,Y.height)}$&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,me,O,re)}else t.texImage2D(n.TEXTURE_2D,0,ie,me,O,re);_(T)&&T.mipmapsAutoUpdate===!0&&y(ce),Me.__version=_e.version,T.onUpdate&&T.onUpdate(T)}C.__version=T.version}function rt(C,T,q){if(T.image.length!==6)return;const ce=Ke(C,T),se=T.source;t.bindTexture(n.TEXTURE_CUBE_MAP,C.__webglTexture,n.TEXTURE0+q);const _e=i.get(se);if(se.version!==_e.__version||ce===!0){t.activeTexture(n.TEXTURE0+q);const Me=mt.getPrimaries(mt.workingColorSpace),ne=T.colorSpace===ar?null:mt.getPrimaries(T.colorSpace),re=T.colorSpace===ar||Me===ne?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,T.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),t.pixelStorei(n.UNPACK_ALIGNMENT,T.unpackAlignment),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,re);const me=T.isCompressedTexture||T.image[0].isCompressedTexture,O=T.image[0]&&T.image[0].isDataTexture,ie=[];for(let V=0;V<6;V++)!me&&!O?ie[V]=g(T.image[V],!0,r.maxCubemapSize):ie[V]=O?T.image[V].image:T.image[V],ie[V]=be(T,ie[V]);const ee=ie[0],ye=s.convert(T.format,T.colorSpace),ge=s.convert(T.type);let B=w(T.internalFormat,ye,ge,T.normalized,T.colorSpace);const $=T.isVideoTexture!==!0,le=_e.__version===void 0||ce===!0,Y=se.dataReady;let fe=S(T,ee);it(n.TEXTURE_CUBE_MAP,T);let Ue;if(T.isDepthTexture){if(B=x(T.format===Br,T.type),le)if($)t.texStorage2D(n.TEXTURE_CUBE_MAP,1,B,ee.width,ee.height);else for(let V=0;V<6;V++)t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+V,0,B,ee.width,ee.height,0,ye,ge,null)}else if(me){$&&le&&t.texStorage2D(n.TEXTURE_CUBE_MAP,fe,B,ee.width,ee.height);for(let V=0;V<6;V++){Ue=ie[V].mipmaps;for(let oe=0;oe<Ue.length;oe++){const Se=Ue[oe];T.format!==Di?ye!==null?$?Y&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+V,oe,0,0,Se.width,Se.height,ye,Se.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+V,oe,B,Se.width,Se.height,0,Se.data):Ze("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):$?Y&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+V,oe,0,0,Se.width,Se.height,ye,ge,Se.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+V,oe,B,Se.width,Se.height,0,ye,ge,Se.data)}}}else{if(Ue=T.mipmaps,$&&le){Ue.length>0&&fe++;const V=We(ie[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,fe,B,V.width,V.height)}for(let V=0;V<6;V++)if(O){$?Y&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+V,0,0,0,ie[V].width,ie[V].height,ye,ge,ie[V].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+V,0,B,ie[V].width,ie[V].height,0,ye,ge,ie[V].data);for(let oe=0;oe<Ue.length;oe++){const Ge=Ue[oe].image[V].image;$?Y&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+V,oe+1,0,0,Ge.width,Ge.height,ye,ge,Ge.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+V,oe+1,B,Ge.width,Ge.height,0,ye,ge,Ge.data)}}else{$?Y&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+V,0,0,0,ye,ge,ie[V]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+V,0,B,ye,ge,ie[V]);for(let oe=0;oe<Ue.length;oe++){const Se=Ue[oe];$?Y&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+V,oe+1,0,0,ye,ge,Se.image[V]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+V,oe+1,B,ye,ge,Se.image[V])}}}_(T)&&T.mipmapsAutoUpdate===!0&&y(n.TEXTURE_CUBE_MAP),_e.__version=se.version,T.onUpdate&&T.onUpdate(T)}C.__version=T.version}function vt(C,T,q,ce,se,_e){const Me=s.convert(q.format,q.colorSpace),ne=s.convert(q.type),re=w(q.internalFormat,Me,ne,q.normalized,q.colorSpace),me=i.get(T),O=i.get(q);if(O.__renderTarget=T,!me.__hasExternalTextures){const ie=Math.max(1,T.width>>_e),ee=Math.max(1,T.height>>_e);se===n.TEXTURE_3D||se===n.TEXTURE_2D_ARRAY?t.texImage3D(se,_e,re,ie,ee,T.depth,0,Me,ne,null):t.texImage2D(se,_e,re,ie,ee,0,Me,ne,null)}t.bindFramebuffer(n.FRAMEBUFFER,C),ue(T)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ce,se,O.__webglTexture,0,Qe(T)):(se===n.TEXTURE_2D||se>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&se<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,ce,se,O.__webglTexture,_e),t.bindFramebuffer(n.FRAMEBUFFER,null)}function un(C,T,q){if(n.bindRenderbuffer(n.RENDERBUFFER,C),T.depthBuffer){const ce=T.depthTexture,se=ce&&ce.isDepthTexture?ce.type:null,_e=x(T.stencilBuffer,se),Me=T.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;ue(T)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Qe(T),_e,T.width,T.height):q?n.renderbufferStorageMultisample(n.RENDERBUFFER,Qe(T),_e,T.width,T.height):n.renderbufferStorage(n.RENDERBUFFER,_e,T.width,T.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Me,n.RENDERBUFFER,C)}else{const ce=T.textures;for(let se=0;se<ce.length;se++){const _e=ce[se],Me=s.convert(_e.format,_e.colorSpace),ne=s.convert(_e.type),re=w(_e.internalFormat,Me,ne,_e.normalized,_e.colorSpace);ue(T)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Qe(T),re,T.width,T.height):q?n.renderbufferStorageMultisample(n.RENDERBUFFER,Qe(T),re,T.width,T.height):n.renderbufferStorage(n.RENDERBUFFER,re,T.width,T.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function te(C,T,q){const ce=T.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(n.FRAMEBUFFER,C),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const se=i.get(T.depthTexture);se.__renderTarget=T;const _e=ce?T.depthTexture.image[0]:T.depthTexture.image;(!se.__webglTexture||_e.width!==T.width||_e.height!==T.height)&&(_e.width=T.width,_e.height=T.height,T.depthTexture.needsUpdate=!0),ce?pe(T.depthTexture,0):he(T.depthTexture,0);const Me=se.__webglTexture,ne=Qe(T),re=ce?n.TEXTURE_CUBE_MAP_POSITIVE_X+q:n.TEXTURE_2D,me=T.depthTexture.format===Br?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(T.depthTexture.format===Kr)ue(T)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,me,re,Me,0,ne):n.framebufferTexture2D(n.FRAMEBUFFER,me,re,Me,0);else if(T.depthTexture.format===Br)ue(T)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,me,re,Me,0,ne):n.framebufferTexture2D(n.FRAMEBUFFER,me,re,Me,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function we(C){const T=i.get(C),q=C.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==C.depthTexture){const ce=C.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),ce){const se=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,ce.removeEventListener("dispose",se)};ce.addEventListener("dispose",se),T.__depthDisposeCallback=se}T.__boundDepthTexture=ce}if(C.depthTexture&&!T.__autoAllocateDepthBuffer)if(q)for(let ce=0;ce<6;ce++)te(T.__webglFramebuffer[ce],C,ce);else C.texture.mipmaps.length>0?te(T.__webglFramebuffer[0],C,0):te(T.__webglFramebuffer,C,0);else if(q){T.__webglDepthbuffer=[];for(let ce=0;ce<6;ce++)if(t.bindFramebuffer(n.FRAMEBUFFER,T.__webglFramebuffer[ce]),T.__webglDepthbuffer[ce]===void 0)T.__webglDepthbuffer[ce]=n.createRenderbuffer(),un(T.__webglDepthbuffer[ce],C,!1);else{const se=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,_e=T.__webglDepthbuffer[ce];n.bindRenderbuffer(n.RENDERBUFFER,_e),n.framebufferRenderbuffer(n.FRAMEBUFFER,se,n.RENDERBUFFER,_e)}}else if(C.texture.mipmaps.length>0?t.bindFramebuffer(n.FRAMEBUFFER,T.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=n.createRenderbuffer(),un(T.__webglDepthbuffer,C,!1);else{const se=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,_e=T.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,_e),n.framebufferRenderbuffer(n.FRAMEBUFFER,se,n.RENDERBUFFER,_e)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function Ie(C,T,q){const ce=i.get(C);T!==void 0&&vt(ce.__webglFramebuffer,C,C.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),q!==void 0&&we(C)}function Ve(C){const T=C.texture,q=i.get(C),ce=i.get(T);C.addEventListener("dispose",H),R(C);const se=C.textures,_e=C.isWebGLCubeRenderTarget===!0,Me=se.length>1;if(Me||(ce.__webglTexture===void 0&&(ce.__webglTexture=n.createTexture()),ce.__version=T.version,o.memory.textures++),_e){q.__webglFramebuffer=[];for(let ne=0;ne<6;ne++)if(T.mipmaps.length>0){q.__webglFramebuffer[ne]=[];for(let re=0;re<T.mipmaps.length;re++)q.__webglFramebuffer[ne][re]=n.createFramebuffer()}else q.__webglFramebuffer[ne]=n.createFramebuffer()}else{if(T.mipmaps.length>0){q.__webglFramebuffer=[];for(let ne=0;ne<T.mipmaps.length;ne++)q.__webglFramebuffer[ne]=n.createFramebuffer()}else q.__webglFramebuffer=n.createFramebuffer();if(Me)for(let ne=0,re=se.length;ne<re;ne++){const me=i.get(se[ne]);me.__webglTexture===void 0&&(me.__webglTexture=n.createTexture(),o.memory.textures++)}if(C.samples>0&&ue(C)===!1){q.__webglMultisampledFramebuffer=n.createFramebuffer(),q.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,q.__webglMultisampledFramebuffer);for(let ne=0;ne<se.length;ne++){const re=se[ne];q.__webglColorRenderbuffer[ne]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,q.__webglColorRenderbuffer[ne]);const me=s.convert(re.format,re.colorSpace),O=s.convert(re.type),ie=w(re.internalFormat,me,O,re.normalized,re.colorSpace,C.isXRRenderTarget===!0),ee=Qe(C);n.renderbufferStorageMultisample(n.RENDERBUFFER,ee,ie,C.width,C.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ne,n.RENDERBUFFER,q.__webglColorRenderbuffer[ne])}n.bindRenderbuffer(n.RENDERBUFFER,null),C.depthBuffer&&(q.__webglDepthRenderbuffer=n.createRenderbuffer(),un(q.__webglDepthRenderbuffer,C,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(_e){t.bindTexture(n.TEXTURE_CUBE_MAP,ce.__webglTexture),it(n.TEXTURE_CUBE_MAP,T);for(let ne=0;ne<6;ne++)if(T.mipmaps.length>0)for(let re=0;re<T.mipmaps.length;re++)vt(q.__webglFramebuffer[ne][re],C,T,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ne,re);else vt(q.__webglFramebuffer[ne],C,T,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ne,0);_(T)?y(n.TEXTURE_CUBE_MAP):T.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),t.unbindTexture()}else if(Me){for(let ne=0,re=se.length;ne<re;ne++){const me=se[ne],O=i.get(me);let ie=n.TEXTURE_2D;(C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(ie=C.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(ie,O.__webglTexture),it(ie,me),vt(q.__webglFramebuffer,C,me,n.COLOR_ATTACHMENT0+ne,ie,0),_(me)&&y(ie)}t.unbindTexture()}else{let ne=n.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(ne=C.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(ne,ce.__webglTexture),it(ne,T),T.mipmaps.length>0)for(let re=0;re<T.mipmaps.length;re++)vt(q.__webglFramebuffer[re],C,T,n.COLOR_ATTACHMENT0,ne,re);else vt(q.__webglFramebuffer,C,T,n.COLOR_ATTACHMENT0,ne,0);_(T)?y(ne):T.mipmaps.length>0&&n.texParameteri(ne,n.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),t.unbindTexture()}C.depthBuffer&&we(C)}function z(C){const T=C.textures;for(let q=0,ce=T.length;q<ce;q++){const se=T[q];if(_(se)&&se.mipmapsAutoUpdate===!0){const _e=E(C),Me=i.get(se).__webglTexture;t.bindTexture(_e,Me),y(_e),t.unbindTexture()}}}const tt=[];function qe(C){if(C.samples>0){if(ue(C)===!1){const T=C.textures,q=C.width,ce=C.height;let se=n.COLOR_BUFFER_BIT;const _e=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Me=i.get(C),ne=T.length>1;if(ne)for(let me=0;me<T.length;me++)t.bindFramebuffer(n.FRAMEBUFFER,Me.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+me,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,Me.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+me,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,Me.__webglMultisampledFramebuffer),C.texture.mipmaps.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Me.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Me.__webglFramebuffer);for(let me=0;me<T.length;me++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(se|=n.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(se|=n.STENCIL_BUFFER_BIT)),ne){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Me.__webglColorRenderbuffer[me]);const O=i.get(T[me]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,O,0)}n.blitFramebuffer(0,0,q,ce,0,0,q,ce,se,n.NEAREST),l===!0&&(tt.length=0,tt.push(n.COLOR_ATTACHMENT0+me),C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&tt.push(_e),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,tt))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),ne)for(let me=0;me<T.length;me++){t.bindFramebuffer(n.FRAMEBUFFER,Me.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+me,n.RENDERBUFFER,Me.__webglColorRenderbuffer[me]);const O=i.get(T[me]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,Me.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+me,n.TEXTURE_2D,O,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Me.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&l){const T=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[T])}}}function Qe(C){return Math.min(r.maxSamples,C.samples)}function ue(C){const T=i.get(C);return C.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function st(C){const T=o.render.frame;c.get(C)!==T&&(c.set(C,T),C.update())}function be(C,T){const q=C.colorSpace,ce=C.format,se=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||q!==dc&&q!==ar&&(mt.getTransfer(q)===wt?(ce!==Di||se!==ni)&&Ze("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):St("WebGLTextures: Unsupported texture color space:",q)),T}function We(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(u.width=C.naturalWidth||C.width,u.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(u.width=C.displayWidth,u.height=C.displayHeight):(u.width=C.width,u.height=C.height),u}this.allocateTextureUnit=Le,this.resetTextureUnits=W,this.getTextureUnits=Z,this.setTextureUnits=ae,this.setTexture2D=he,this.setTexture2DArray=xe,this.setTexture3D=de,this.setTextureCube=pe,this.rebindTextures=Ie,this.setupRenderTarget=Ve,this.updateRenderTargetMipmap=z,this.updateMultisampleRenderTarget=qe,this.setupDepthRenderbuffer=we,this.setupFrameBufferTexture=vt,this.useMultisampledRTT=ue,this.dispose=U}function Vb(n,e){function t(i,r=ar){let s;const o=mt.getTransfer(r);if(i===ni)return n.UNSIGNED_BYTE;if(i===Jp)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Qp)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Ix)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Ux)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===Nx)return n.BYTE;if(i===Dx)return n.SHORT;if(i===tl)return n.UNSIGNED_SHORT;if(i===Zp)return n.INT;if(i===Ki)return n.UNSIGNED_INT;if(i===Ni)return n.FLOAT;if(i===Hn)return n.HALF_FLOAT;if(i===Fx)return n.ALPHA;if(i===Ox)return n.RGB;if(i===Di)return n.RGBA;if(i===Kr)return n.DEPTH_COMPONENT;if(i===Br)return n.DEPTH_STENCIL;if(i===jp)return n.RED;if(i===em)return n.RED_INTEGER;if(i===As)return n.RG;if(i===tm)return n.RG_INTEGER;if(i===nm)return n.RGBA_INTEGER;if(i===Iu||i===Uu||i===Fu||i===Ou)if(o===wt)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(i===Iu)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Uu)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Fu)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Ou)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(i===Iu)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Uu)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Fu)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Ou)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===ud||i===cd||i===hd||i===fd)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(i===ud)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===cd)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===hd)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===fd)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===dd||i===pd||i===md||i===gd||i===vd||i===hc||i===_d)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(i===dd||i===pd)return o===wt?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(i===md)return o===wt?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC;if(i===gd)return s.COMPRESSED_R11_EAC;if(i===vd)return s.COMPRESSED_SIGNED_R11_EAC;if(i===hc)return s.COMPRESSED_RG11_EAC;if(i===_d)return s.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===xd||i===yd||i===Md||i===Sd||i===wd||i===Ed||i===Td||i===Ad||i===bd||i===Cd||i===Rd||i===Pd||i===Ld||i===Nd)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(i===xd)return o===wt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===yd)return o===wt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Md)return o===wt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Sd)return o===wt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===wd)return o===wt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Ed)return o===wt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Td)return o===wt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Ad)return o===wt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===bd)return o===wt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Cd)return o===wt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Rd)return o===wt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Pd)return o===wt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Ld)return o===wt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Nd)return o===wt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Dd||i===Id||i===Ud)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(i===Dd)return o===wt?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Id)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Ud)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Fd||i===Od||i===fc||i===Bd)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(i===Fd)return s.COMPRESSED_RED_RGTC1_EXT;if(i===Od)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===fc)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Bd)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Eo?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}const Wb=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Xb=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`;class Yb{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){const i=new Zx(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,i=new kn({vertexShader:Wb,fragmentShader:Xb,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new $e(new Yi(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class qb extends Ps{constructor(e,t){super();const i=this;let r=null,s=1,o=null,a="local-floor",l=1,u=null,c=null,h=null,f=null,d=null,m=null;const M=typeof XRWebGLBinding<"u",v=new Yb,p={},g=t.getContextAttributes();let _=null,y=null;const E=[],w=[],x=new Ee;let S=null,R=null;const b=new ti;b.viewport=new Ht;const D=new ti;D.viewport=new Ht;const H=[b,D],X=new iE;let L=null,U=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Q){let he=E[Q];return he===void 0&&(he=new Ch,E[Q]=he),he.getTargetRaySpace()},this.getControllerGrip=function(Q){let he=E[Q];return he===void 0&&(he=new Ch,E[Q]=he),he.getGripSpace()},this.getHand=function(Q){let he=E[Q];return he===void 0&&(he=new Ch,E[Q]=he),he.getHandSpace()};function k(Q){const he=w.indexOf(Q.inputSource);if(he===-1)return;const xe=E[he];xe!==void 0&&(xe.update(Q.inputSource,Q.frame,u||o),xe.dispatchEvent({type:Q.type,data:Q.inputSource}))}function I(){r.removeEventListener("select",k),r.removeEventListener("selectstart",k),r.removeEventListener("selectend",k),r.removeEventListener("squeeze",k),r.removeEventListener("squeezestart",k),r.removeEventListener("squeezeend",k),r.removeEventListener("end",I),r.removeEventListener("inputsourceschange",F);for(let Q=0;Q<E.length;Q++){const he=w[Q];he!==null&&(w[Q]=null,E[Q].disconnect(he))}L=null,U=null,v.reset();for(const Q in p)delete p[Q];if(e.setRenderTarget(_),d=null,f=null,h=null,r=null,y=null,Le.stop(),i.isPresenting=!1,e.setPixelRatio(S),e.setSize(x.width,x.height,!1),R!==null){const Q=R.camera;Q.fov=R.fov,Q.zoom=R.zoom,Q.updateProjectionMatrix(),R=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Q){s=Q,i.isPresenting===!0&&Ze("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Q){a=Q,i.isPresenting===!0&&Ze("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return u||o},this.setReferenceSpace=function(Q){u=Q},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return h===null&&M&&(h=new XRWebGLBinding(r,t)),h},this.getFrame=function(){return m},this.getSession=function(){return r},this.setSession=async function(Q){if(r=Q,r!==null){if(_=e.getRenderTarget(),r.addEventListener("select",k),r.addEventListener("selectstart",k),r.addEventListener("selectend",k),r.addEventListener("squeeze",k),r.addEventListener("squeezestart",k),r.addEventListener("squeezeend",k),r.addEventListener("end",I),r.addEventListener("inputsourceschange",F),g.xrCompatible!==!0&&await t.makeXRCompatible(),S=e.getPixelRatio(),e.getSize(x),M&&"createProjectionLayer"in XRWebGLBinding.prototype){let xe=null,de=null,pe=null;g.depth&&(pe=g.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,xe=g.stencil?Br:Kr,de=g.stencil?Eo:Ki);const Ne={colorFormat:t.RGBA8,depthFormat:pe,scaleFactor:s};h=this.getBinding(),f=h.createProjectionLayer(Ne),r.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),y=new Gn(f.textureWidth,f.textureHeight,{format:Di,type:ni,depthTexture:new Ao(f.textureWidth,f.textureHeight,de,void 0,void 0,void 0,void 0,void 0,void 0,xe),stencilBuffer:g.stencil,colorSpace:e.outputColorSpace,samples:g.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{const xe={antialias:g.antialias,alpha:!0,depth:g.depth,stencil:g.stencil,framebufferScaleFactor:s};d=new XRWebGLLayer(r,t,xe),r.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),y=new Gn(d.framebufferWidth,d.framebufferHeight,{format:Di,type:ni,colorSpace:e.outputColorSpace,stencilBuffer:g.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),u=null,o=await r.requestReferenceSpace(a),Le.setContext(r),Le.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};function F(Q){for(let he=0;he<Q.removed.length;he++){const xe=Q.removed[he],de=w.indexOf(xe);de>=0&&(w[de]=null,E[de].disconnect(xe))}for(let he=0;he<Q.added.length;he++){const xe=Q.added[he];let de=w.indexOf(xe);if(de===-1){for(let Ne=0;Ne<E.length;Ne++)if(Ne>=w.length){w.push(xe),de=Ne;break}else if(w[Ne]===null){w[Ne]=xe,de=Ne;break}if(de===-1)break}const pe=E[de];pe&&pe.connect(xe)}}function N(Q,he){he===null?Q.matrixWorld.copy(Q.matrix):Q.matrixWorld.multiplyMatrices(he.matrixWorld,Q.matrix),Q.matrixWorldInverse.copy(Q.matrixWorld).invert()}this.updateCamera=function(Q){if(r===null)return;let he=Q.near,xe=Q.far;v.texture!==null&&(v.depthNear>0&&(he=v.depthNear),v.depthFar>0&&(xe=v.depthFar)),X.near=D.near=b.near=he,X.far=D.far=b.far=xe,(L!==X.near||U!==X.far)&&(r.updateRenderState({depthNear:X.near,depthFar:X.far}),L=X.near,U=X.far),X.layers.mask=Q.layers.mask|6,b.layers.mask=X.layers.mask&-5,D.layers.mask=X.layers.mask&-3;const de=Q.parent,pe=X.cameras;N(X,de);for(let Ne=0;Ne<pe.length;Ne++)N(pe[Ne],de);X.projectionMatrix.copy(b.projectionMatrix),X.projectionMatrixInverse.copy(b.projectionMatrixInverse),R===null&&Q.isPerspectiveCamera&&(R={camera:Q,fov:Q.fov,zoom:Q.zoom}),W(Q,X,de)};function W(Q,he,xe){xe===null?Q.matrix.copy(he.matrixWorld):(Q.matrix.copy(xe.matrixWorld),Q.matrix.invert(),Q.matrix.multiply(he.matrixWorld)),Q.matrix.decompose(Q.position,Q.quaternion,Q.scale),Q.updateMatrixWorld(!0),Q.projectionMatrix.copy(he.projectionMatrix),Q.projectionMatrixInverse.copy(he.projectionMatrixInverse),Q.isPerspectiveCamera&&(Q.fov=kd*2*Math.atan(1/Q.projectionMatrix.elements[5]),Q.zoom=1)}this.getCamera=function(){return X},this.getFoveation=function(){if(!(f===null&&d===null))return l},this.setFoveation=function(Q){l=Q,f!==null&&(f.fixedFoveation=Q),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=Q)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(X)},this.getCameraTexture=function(Q){return p[Q]};let Z=null;function ae(Q,he){if(c=he.getViewerPose(u||o),m=he,c!==null){const xe=c.views;d!==null&&(e.setRenderTargetFramebuffer(y,d.framebuffer),e.setRenderTarget(y));let de=!1;xe.length!==X.cameras.length&&(X.cameras.length=0,de=!0);for(let ze=0;ze<xe.length;ze++){const it=xe[ze];let Ke=null;if(d!==null)Ke=d.getViewport(it);else{const At=h.getViewSubImage(f,it);Ke=At.viewport,ze===0&&(e.setRenderTargetTextures(y,At.colorTexture,At.depthStencilTexture),e.setRenderTarget(y))}let Je=H[ze];Je===void 0&&(Je=new ti,Je.layers.enable(ze),Je.viewport=new Ht,H[ze]=Je),Je.matrix.fromArray(it.transform.matrix),Je.matrix.decompose(Je.position,Je.quaternion,Je.scale),Je.projectionMatrix.fromArray(it.projectionMatrix),Je.projectionMatrixInverse.copy(Je.projectionMatrix).invert(),Je.viewport.set(Ke.x,Ke.y,Ke.width,Ke.height),ze===0&&(X.matrix.copy(Je.matrix),X.matrix.decompose(X.position,X.quaternion,X.scale)),de===!0&&X.cameras.push(Je)}const pe=r.enabledFeatures;if(pe&&pe.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&M){h=i.getBinding();const ze=h.getDepthInformation(xe[0]);ze&&ze.isValid&&ze.texture&&v.init(ze,r.renderState)}if(pe&&pe.includes("camera-access")&&M){e.state.unbindTexture(),h=i.getBinding();for(let ze=0;ze<xe.length;ze++){const it=xe[ze].camera;if(it){let Ke=p[it];Ke||(Ke=new Zx,p[it]=Ke);const Je=h.getCameraImage(it);Ke.sourceTexture=Je}}}}for(let xe=0;xe<E.length;xe++){const de=w[xe],pe=E[xe];de!==null&&pe!==void 0&&pe.update(de,he,u||o)}Z&&Z(Q,he),he.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:he}),m=null}const Le=new hy;Le.setAnimationLoop(ae),this.setAnimationLoop=function(Q){Z=Q},this.dispose=function(){}}}const $b=new ht,My=new nt;My.set(-1,0,0,0,1,0,0,0,1);function Kb(n,e){function t(v,p){v.matrixAutoUpdate===!0&&v.updateMatrix(),p.value.copy(v.matrix)}function i(v,p){p.color.getRGB(v.fogColor.value,oy(n)),p.isFog?(v.fogNear.value=p.near,v.fogFar.value=p.far):p.isFogExp2&&(v.fogDensity.value=p.density)}function r(v,p,g,_,y){p.isNodeMaterial?p.uniformsNeedUpdate=!1:p.isMeshBasicMaterial?s(v,p):p.isMeshLambertMaterial?(s(v,p),p.envMap&&(v.envMapIntensity.value=p.envMapIntensity)):p.isMeshToonMaterial?(s(v,p),h(v,p)):p.isMeshPhongMaterial?(s(v,p),c(v,p),p.envMap&&(v.envMapIntensity.value=p.envMapIntensity)):p.isMeshStandardMaterial?(s(v,p),f(v,p),p.isMeshPhysicalMaterial&&d(v,p,y)):p.isMeshMatcapMaterial?(s(v,p),m(v,p)):p.isMeshDepthMaterial?s(v,p):p.isMeshDistanceMaterial?(s(v,p),M(v,p)):p.isMeshNormalMaterial?s(v,p):p.isLineBasicMaterial?(o(v,p),p.isLineDashedMaterial&&a(v,p)):p.isPointsMaterial?l(v,p,g,_):p.isSpriteMaterial?u(v,p):p.isShadowMaterial?(v.color.value.copy(p.color),v.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function s(v,p){v.opacity.value=p.opacity,p.color&&v.diffuse.value.copy(p.color),p.emissive&&v.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(v.map.value=p.map,t(p.map,v.mapTransform)),p.alphaMap&&(v.alphaMap.value=p.alphaMap,t(p.alphaMap,v.alphaMapTransform)),p.bumpMap&&(v.bumpMap.value=p.bumpMap,t(p.bumpMap,v.bumpMapTransform),v.bumpScale.value=p.bumpScale,p.side===Rn&&(v.bumpScale.value*=-1)),p.normalMap&&(v.normalMap.value=p.normalMap,t(p.normalMap,v.normalMapTransform),v.normalScale.value.copy(p.normalScale),p.side===Rn&&v.normalScale.value.negate()),p.displacementMap&&(v.displacementMap.value=p.displacementMap,t(p.displacementMap,v.displacementMapTransform),v.displacementScale.value=p.displacementScale,v.displacementBias.value=p.displacementBias),p.emissiveMap&&(v.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,v.emissiveMapTransform)),p.specularMap&&(v.specularMap.value=p.specularMap,t(p.specularMap,v.specularMapTransform)),p.alphaTest>0&&(v.alphaTest.value=p.alphaTest);const g=e.get(p),_=g.envMap,y=g.envMapRotation;_&&(v.envMap.value=_,v.envMapRotation.value.setFromMatrix4($b.makeRotationFromEuler(y)).transpose(),_.isCubeTexture&&_.isRenderTargetTexture===!1&&v.envMapRotation.value.premultiply(My),v.reflectivity.value=p.reflectivity,v.ior.value=p.ior,v.refractionRatio.value=p.refractionRatio),p.lightMap&&(v.lightMap.value=p.lightMap,v.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,v.lightMapTransform)),p.aoMap&&(v.aoMap.value=p.aoMap,v.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,v.aoMapTransform))}function o(v,p){v.diffuse.value.copy(p.color),v.opacity.value=p.opacity,p.map&&(v.map.value=p.map,t(p.map,v.mapTransform))}function a(v,p){v.dashSize.value=p.dashSize,v.totalSize.value=p.dashSize+p.gapSize,v.scale.value=p.scale}function l(v,p,g,_){v.diffuse.value.copy(p.color),v.opacity.value=p.opacity,v.size.value=p.size*g,v.scale.value=_*.5,p.map&&(v.map.value=p.map,t(p.map,v.uvTransform)),p.alphaMap&&(v.alphaMap.value=p.alphaMap,t(p.alphaMap,v.alphaMapTransform)),p.alphaTest>0&&(v.alphaTest.value=p.alphaTest)}function u(v,p){v.diffuse.value.copy(p.color),v.opacity.value=p.opacity,v.rotation.value=p.rotation,p.map&&(v.map.value=p.map,t(p.map,v.mapTransform)),p.alphaMap&&(v.alphaMap.value=p.alphaMap,t(p.alphaMap,v.alphaMapTransform)),p.alphaTest>0&&(v.alphaTest.value=p.alphaTest)}function c(v,p){v.specular.value.copy(p.specular),v.shininess.value=Math.max(p.shininess,1e-4)}function h(v,p){p.gradientMap&&(v.gradientMap.value=p.gradientMap)}function f(v,p){v.metalness.value=p.metalness,p.metalnessMap&&(v.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,v.metalnessMapTransform)),v.roughness.value=p.roughness,p.roughnessMap&&(v.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,v.roughnessMapTransform)),p.envMap&&(v.envMapIntensity.value=p.envMapIntensity)}function d(v,p,g){v.ior.value=p.ior,p.diffuseRoughness>0&&(v.diffuseRoughness.value=p.diffuseRoughness,p.diffuseRoughnessMap&&(v.diffuseRoughnessMap.value=p.diffuseRoughnessMap,t(p.diffuseRoughnessMap,v.diffuseRoughnessMapTransform))),p.sheen>0&&(v.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),v.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(v.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,v.sheenColorMapTransform)),p.sheenRoughnessMap&&(v.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,v.sheenRoughnessMapTransform))),p.clearcoat>0&&(v.clearcoat.value=p.clearcoat,v.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(v.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,v.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(v.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,v.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(v.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,v.clearcoatNormalMapTransform),v.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Rn&&v.clearcoatNormalScale.value.negate())),p.dispersion>0&&(v.dispersion.value=p.dispersion),p.retroreflectivity>0&&(v.retroreflectivity.value=p.retroreflectivity),p.iridescence>0&&(v.iridescence.value=p.iridescence,v.iridescenceIOR.value=p.iridescenceIOR,v.iridescenceThicknessMinimum.value=p.iridescenceThicknessMinimum,v.iridescenceThicknessMaximum.value=p.iridescenceThicknessMaximum,p.iridescenceMap&&(v.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,v.iridescenceMapTransform)),p.iridescenceThicknessMap&&(v.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,v.iridescenceThicknessMapTransform))),p.transmission>0&&(v.transmission.value=p.transmission,v.transmissionSamplerMap.value=g.texture,v.transmissionSamplerSize.value.set(g.width,g.height),p.transmissionMap&&(v.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,v.transmissionMapTransform)),v.thickness.value=p.thickness,p.thicknessMap&&(v.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,v.thicknessMapTransform)),v.attenuationDistance.value=p.attenuationDistance,v.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(v.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(v.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,v.anisotropyMapTransform))),v.specularIntensity.value=p.specularIntensity,v.specularColor.value.copy(p.specularColor),p.specularColorMap&&(v.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,v.specularColorMapTransform)),p.specularIntensityMap&&(v.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,v.specularIntensityMapTransform))}function m(v,p){p.matcap&&(v.matcap.value=p.matcap)}function M(v,p){const g=e.get(p).light;v.referencePosition.value.setFromMatrixPosition(g.matrixWorld),v.nearDistance.value=g.shadow.camera.near,v.farDistance.value=g.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:r}}function Zb(n,e,t,i){let r={},s={};function o(g,_){const y=_.program;i.uniformBlockBinding(g,y,r[g.id])}function a(g,_){let y=r[g.id];y===void 0&&(m(g),y=l(g),r[g.id]=y,g.addEventListener("dispose",v));const E=_.program;i.updateUBOMapping(g,E);const w=e.render.frame;s[g.id]!==w&&(u(g),s[g.id]=w)}function l(g){const _=n.createBuffer(),y=g.__size,E=g.usage;return n.bindBuffer(n.UNIFORM_BUFFER,_),n.bufferData(n.UNIFORM_BUFFER,y,E),n.bindBuffer(n.UNIFORM_BUFFER,null),_}function u(g){const _=r[g.id],y=g.uniforms,E=g.__cache;n.bindBuffer(n.UNIFORM_BUFFER,_);for(let w=0,x=y.length;w<x;w++){const S=y[w];if(Array.isArray(S))for(let R=0,b=S.length;R<b;R++)c(S[R],w,R,E);else c(S,w,0,E)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function c(g,_,y,E){if(f(g,_,y,E)===!0){const w=g.__offset,x=g.value;if(Array.isArray(x)){let S=0;for(let R=0;R<x.length;R++){const b=x[R],D=M(b,!0);h(b,g.__data,S),S+=D.storage/Float32Array.BYTES_PER_ELEMENT}}else h(x,g.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,w,g.__data)}}function h(g,_,y){typeof g=="number"||typeof g=="boolean"?_[y]=g:g.isMatrix3?(_[y]=g.elements[0],_[y+1]=g.elements[1],_[y+2]=g.elements[2],_[y+3]=0,_[y+4]=g.elements[3],_[y+5]=g.elements[4],_[y+6]=g.elements[5],_[y+7]=0,_[y+8]=g.elements[6],_[y+9]=g.elements[7],_[y+10]=g.elements[8],_[y+11]=0):ArrayBuffer.isView(g)?_.set(g.subarray(0,_.length-y),y):g.toArray(_,y)}function f(g,_,y,E){const w=g.value,x=_+"_"+y;if(Array.isArray(w)){E[x]===void 0&&(E[x]=[]);const S=E[x];let R=!1;for(let b=0;b<w.length;b++)d(w[b],S,b)===!0&&(R=!0);return R}return d(w,E,x)}function d(g,_,y){if(_[y]===void 0)return typeof g=="number"||typeof g=="boolean"?_[y]=g:ArrayBuffer.isView(g)?_[y]=g.slice():_[y]=g.clone(),!0;{const E=_[y];if(typeof g=="number"||typeof g=="boolean"){if(E!==g)return _[y]=g,!0}else{if(ArrayBuffer.isView(g))return!0;if(E.equals(g)===!1)return E.copy(g),!0}}return!1}function m(g){const _=g.uniforms;let y=0;const E=16;for(let x=0,S=_.length;x<S;x++){const R=Array.isArray(_[x])?_[x]:[_[x]];for(let b=0,D=R.length;b<D;b++){const H=R[b],X=Array.isArray(H.value)?H.value:[H.value],L=Array.isArray(_[x])||Array.isArray(H.value);let U=y;for(let I=0,F=X.length;I<F;I++){const N=X[I],W=M(N,L),Z=y%E,ae=Z%W.boundary,Le=Z+ae;y+=ae,Le!==0&&E-Le<W.storage&&(y+=E-Le),I===0&&(U=y),y+=W.storage}const k=H.type==="int"?Int32Array:H.type==="uint"?Uint32Array:Float32Array;H.__data=new k((y-U)/Float32Array.BYTES_PER_ELEMENT),H.__offset=U}}const w=y%E;return w>0&&(y+=E-w),g.__size=y,g.__cache={},this}function M(g,_){const y={boundary:0,storage:0};return typeof g=="number"||typeof g=="boolean"?(y.boundary=4,y.storage=4):g.isVector2?(y.boundary=8,y.storage=8):g.isVector3||g.isColor?(y.boundary=16,y.storage=12):g.isVector4?(y.boundary=16,y.storage=16):g.isMatrix3?(y.boundary=16,y.storage=48):g.isMatrix4?(y.boundary=16,y.storage=64):g.isTexture?Ze("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(g)?(y.boundary=16,y.storage=g.byteLength):Ze("WebGLRenderer: Unsupported uniform value type.",g),_===!0&&(y.boundary=16,y.storage=Math.ceil(y.storage/16)*16),y}function v(g){const _=g.target;_.removeEventListener("dispose",v),n.deleteBuffer(r[_.id]),delete r[_.id],delete s[_.id]}function p(){for(const g in r)n.deleteBuffer(r[g]);r={},s={}}return{bind:o,update:a,dispose:p}}const Jb=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let zi=null;function Qb(){return zi===null&&(zi=new lm(Jb,16,16,As,Hn),zi.name="DFG_LUT",zi.minFilter=Cn,zi.magFilter=Cn,zi.wrapS=Li,zi.wrapT=Li,zi.generateMipmaps=!1,zi.needsUpdate=!0),zi}class jb{constructor(e={}){const{canvas:t=k1(),context:i=null,depth:r=!0,stencil:s=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:u=!1,powerPreference:c="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:f=!1,outputBufferType:d=ni}=e;this.isWebGLRenderer=!0;let m;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=i.getContextAttributes().alpha}else m=o;const M=d,v=new Set([nm,tm,em]),p=new Set([ni,Ki,tl,Eo,Jp,Qp]),g=new Uint32Array(4),_=new Int32Array(4),y={textures:[],min:[],max:[],resolution:[]};let E=null,w=null;const x=[],S=[];let R=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=hr,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const b=this;let D=!1,H=null,X=null,L=null,U=null;this._outputColorSpace=Bn;let k=0,I=0,F=null,N=-1,W=null;const Z=new Ht,ae=new Ht;let Le=null;const Q=new De(0);let he=0,xe=t.width,de=t.height,pe=1,Ne=null,gt=null;const ze=new Ht(0,0,xe,de),it=new Ht(0,0,xe,de);let Ke=!1;const Je=new rl,At=new um;let bt=!1,rt=!1;const vt=new ht,un=new P,te=new Ht,we={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Ie=!1;function Ve(){return F===null?pe:1}let z=i;function tt(A,G){return t.getContext(A,G)}let qe,Qe,ue,st,be,We,C,T,q,ce,se,_e,Me,ne,re,me,O,ie,ee,ye,ge,B,$;try{const A={alpha:!0,depth:r,stencil:s,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:u,powerPreference:c,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${Vp}`),t.addEventListener("webglcontextlost",fe,!1),t.addEventListener("webglcontextrestored",Ue,!1),t.addEventListener("webglcontextcreationerror",V,!1),z===null){const G="webgl2";if(z=tt(G,A),z===null)throw tt(G)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}le()}catch(A){throw t.removeEventListener("webglcontextlost",fe,!1),t.removeEventListener("webglcontextrestored",Ue,!1),t.removeEventListener("webglcontextcreationerror",V,!1),St("WebGLRenderer: "+A.message),A}function le(){qe=new n2(z),qe.init(),ge=new Vb(z,qe),Qe=new XA(z,qe,e,ge),ue=new Hb(z,qe),Qe.reversedDepthBuffer&&f&&ue.buffers.depth.setReversed(!0),X=z.createFramebuffer(),L=z.createFramebuffer(),U=z.createFramebuffer(),st=new s2(z),be=new bb,We=new Gb(z,qe,ue,be,Qe,ge,st),C=new t2(b),T=new aE(z),B=new VA(z,T),q=new i2(z,T,st,B),ce=new a2(z,q,T,B,st),ie=new o2(z,Qe,We),re=new YA(be),se=new Ab(b,C,qe,Qe,B,re),_e=new Kb(b,be),Me=new Rb,ne=new Ub(qe),O=new GA(b,C,ue,ce,m,l),me=new zb(b,ce,Qe),$=new Zb(z,st,Qe,ue),ee=new WA(z,qe,st),ye=new r2(z,qe,st),st.programs=se.programs,b.capabilities=Qe,b.extensions=qe,b.properties=be,b.renderLists=Me,b.shadowMap=me,b.state=ue,b.info=st}M!==ni&&(R=new u2(M,t.width,t.height,a,r,s));const Y=new qb(b,z);this.xr=Y,this.getContext=function(){return z},this.getContextAttributes=function(){return z.getContextAttributes()},this.forceContextLoss=function(){const A=qe.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){const A=qe.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return pe},this.setPixelRatio=function(A){A!==void 0&&(pe=A,this.setSize(xe,de,!1))},this.getSize=function(A){return A.set(xe,de)},this.setSize=function(A,G,j=!0){if(Y.isPresenting){Ze("WebGLRenderer: Can't change size while VR device is presenting.");return}xe=A,de=G,t.width=Math.floor(A*pe),t.height=Math.floor(G*pe),j===!0&&(t.style.width=A+"px",t.style.height=G+"px"),R!==null&&R.setSize(t.width,t.height),this.setViewport(0,0,A,G)},this.getDrawingBufferSize=function(A){return A.set(xe*pe,de*pe).floor()},this.setDrawingBufferSize=function(A,G,j){xe=A,de=G,pe=j,t.width=Math.floor(A*j),t.height=Math.floor(G*j),this.setViewport(0,0,A,G)},this.setEffects=function(A){if(M===ni){St("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(A){for(let G=0;G<A.length;G++)if(A[G].isOutputPass===!0){Ze("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}R.setEffects(A||[])},this.getCurrentViewport=function(A){return A.copy(Z)},this.getViewport=function(A){return A.copy(ze)},this.setViewport=function(A,G,j,K){A.isVector4?ze.set(A.x,A.y,A.z,A.w):ze.set(A,G,j,K),ue.viewport(Z.copy(ze).multiplyScalar(Ve()).round())},this.getScissor=function(A){return A.copy(it)},this.setScissor=function(A,G,j,K){A.isVector4?it.set(A.x,A.y,A.z,A.w):it.set(A,G,j,K),ue.scissor(ae.copy(it).multiplyScalar(Ve()).round())},this.getScissorTest=function(){return Ke},this.setScissorTest=function(A){ue.setScissorTest(Ke=A)},this.setOpaqueSort=function(A){Ne=A},this.setTransparentSort=function(A){gt=A},this.getClearColor=function(A){return A.copy(O.getClearColor())},this.setClearColor=function(){O.setClearColor(...arguments)},this.getClearAlpha=function(){return O.getClearAlpha()},this.setClearAlpha=function(){O.setClearAlpha(...arguments)},this.clear=function(A=!0,G=!0,j=!0){let K=0;if(A){let J=!1;if(F!==null){const Ae=F.texture.format;J=v.has(Ae)}if(J){const Ae=F.texture.type,Oe=p.has(Ae),Te=O.getClearColor(),Pe=O.getClearAlpha(),He=Te.r,ot=Te.g,dt=Te.b;Oe?(g[0]=He,g[1]=ot,g[2]=dt,g[3]=Pe,z.clearBufferuiv(z.COLOR,0,g)):(_[0]=He,_[1]=ot,_[2]=dt,_[3]=Pe,z.clearBufferiv(z.COLOR,0,_))}else K|=z.COLOR_BUFFER_BIT}G&&(K|=z.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),j&&(K|=z.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),K!==0&&z.clear(K)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(A){A.setRenderer(this),H=A},this.dispose=function(){t.removeEventListener("webglcontextlost",fe,!1),t.removeEventListener("webglcontextrestored",Ue,!1),t.removeEventListener("webglcontextcreationerror",V,!1),O.dispose(),Me.dispose(),ne.dispose(),We.dispose(),be.dispose(),C.dispose(),ce.dispose(),q.dispose(),B.dispose(),$.dispose(),se.dispose(),Y.dispose(),Y.removeEventListener("sessionstart",Ft),Y.removeEventListener("sessionend",Zt),Pt.stop()};function fe(A){A.preventDefault(),K0("WebGLRenderer: Context Lost."),D=!0}function Ue(){K0("WebGLRenderer: Context Restored."),D=!1;const A=st.autoReset,G=me.enabled,j=me.autoUpdate,K=me.needsUpdate,J=me.type;le(),st.autoReset=A,me.enabled=G,me.autoUpdate=j,me.needsUpdate=K,me.type=J}function V(A){St("WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function oe(A){const G=A.target;G.removeEventListener("dispose",oe),Se(G)}function Se(A){Ge(A),be.remove(A)}function Ge(A){const G=be.get(A).programs;G!==void 0&&(G.forEach(function(j){se.releaseProgram(j)}),A.isShaderMaterial&&se.releaseShaderCache(A))}this.renderBufferDirect=function(A,G,j,K,J,Ae){G===null&&(G=we);const Oe=J.isMesh&&J.matrixWorld.determinantAffine()<0,Te=Cy(A,G,j,K,J);ue.setMaterial(K,Oe);let Pe=j.index,He=1;if(K.wireframe===!0){if(Pe=q.getWireframeAttribute(j),Pe===void 0)return;He=2}const ot=j.drawRange,dt=j.attributes.position;let Be=ot.start*He,pt=(ot.start+ot.count)*He;Ae!==null&&(Be=Math.max(Be,Ae.start*He),pt=Math.min(pt,(Ae.start+Ae.count)*He)),Pe!==null?(Be=Math.max(Be,0),pt=Math.min(pt,Pe.count)):dt!=null&&(Be=Math.max(Be,0),pt=Math.min(pt,dt.count));const Qt=pt-Be;if(Qt<0||Qt===1/0)return;B.setup(J,K,Te,j,Pe);let Lt,Ct=ee;if(Pe!==null&&(Lt=T.get(Pe),Ct=ye,Ct.setIndex(Lt)),J.isMesh)K.wireframe===!0?(ue.setLineWidth(K.wireframeLinewidth*Ve()),Ct.setMode(z.LINES)):Ct.setMode(z.TRIANGLES);else if(J.isLine){let yn=K.linewidth;yn===void 0&&(yn=1),ue.setLineWidth(yn*Ve()),J.isLineSegments?Ct.setMode(z.LINES):J.isLineLoop?Ct.setMode(z.LINE_LOOP):Ct.setMode(z.LINE_STRIP)}else J.isPoints?Ct.setMode(z.POINTS):J.isSprite&&Ct.setMode(z.TRIANGLES);if(J.isBatchedMesh)if(qe.get("WEBGL_multi_draw"))Ct.renderMultiDraw(J._multiDrawStarts,J._multiDrawCounts,J._multiDrawCount);else{const yn=J._multiDrawStarts,ke=J._multiDrawCounts,Nn=J._multiDrawCount,Mt=Pe?T.get(Pe).bytesPerElement:1,es=be.get(K).currentProgram.getUniforms();for(let Mn=0;Mn<Nn;Mn++)es.setValue(z,"_gl_DrawID",Mn),Ct.render(yn[Mn]/Mt,ke[Mn])}else if(J.isInstancedMesh)Ct.renderInstances(Be,Qt,J.count);else if(j.isInstancedBufferGeometry){const yn=j._maxInstanceCount!==void 0?j._maxInstanceCount:1/0,ke=Math.min(j.instanceCount,yn);Ct.renderInstances(Be,Qt,ke)}else Ct.render(Be,Qt)};function je(A,G,j,K){H!==null&&A.isNodeMaterial&&H.setObject(K,A),bt===!0&&re.setState(A,j,!1),A.transparent===!0&&A.side===rn&&A.forceSinglePass===!1?(A.side=Rn,A.needsUpdate=!0,ko(A,G,K),A.side=Ts,A.needsUpdate=!0,ko(A,G,K),A.side=rn):ko(A,G,K)}this.compile=function(A,G,j=null){j===null&&(j=A),H!==null&&H.renderStart(A,G,j),w=ne.get(j),w.init(G),S.push(w),j.traverseVisible(function(J){J.isLight&&J.layers.test(G.layers)&&(w.pushLight(J),J.castShadow&&w.pushShadow(J))}),A!==j&&A.traverseVisible(function(J){J.isLight&&J.layers.test(G.layers)&&(w.pushLight(J),J.castShadow&&w.pushShadow(J))}),w.setupLights(),H!==null&&H.updateLights(w.state.lightsArray),rt=this.localClippingEnabled,bt=re.init(this.clippingPlanes,rt),bt===!0&&re.setGlobalState(this.clippingPlanes,G),H!==null&&me.render(w.state.shadowsArray,j,G);const K=new Set;return A.traverse(function(J){if(!(J.isMesh||J.isPoints||J.isLine||J.isSprite))return;const Ae=J.material;if(Ae)if(Array.isArray(Ae))for(let Oe=0;Oe<Ae.length;Oe++){const Te=Ae[Oe];je(Te,j,G,J),K.add(Te)}else je(Ae,j,G,J),K.add(Ae)}),w=S.pop(),H!==null&&H.renderEnd(),K},this.compileAsync=function(A,G,j=null){const K=this.compile(A,G,j);return new Promise(J=>{function Ae(){if(K.forEach(function(Oe){const Pe=be.get(Oe).currentProgram;(Pe===void 0||Pe.isReady())&&K.delete(Oe)}),K.size===0){J(A);return}setTimeout(Ae,10)}qe.get("KHR_parallel_shader_compile")!==null?Ae():setTimeout(Ae,10)})};let at=null;function Rt(A){at&&at(A)}function Ft(){Pt.stop()}function Zt(){Pt.start()}const Pt=new hy;Pt.setAnimationLoop(Rt),typeof self<"u"&&Pt.setContext(self),this.setAnimationLoop=function(A){at=A,Y.setAnimationLoop(A),A===null?Pt.stop():Pt.start()},Y.addEventListener("sessionstart",Ft),Y.addEventListener("sessionend",Zt),this.render=function(A,G){if(G!==void 0&&G.isCamera!==!0){St("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(D===!0)return;H!==null&&H.renderStart(A,G);const j=Y.enabled===!0&&Y.isPresenting===!0,K=R!==null&&(F===null||j)&&R.begin(b,F);if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),G.parent===null&&G.matrixWorldAutoUpdate===!0&&G.updateMatrixWorld(),Y.enabled===!0&&Y.isPresenting===!0&&(R===null||R.isCompositing()===!1)&&(Y.cameraAutoUpdate===!0&&Y.updateCamera(G),G=Y.getCamera()),A.isScene===!0&&A.onBeforeRender(b,A,G,F),w=ne.get(A,S.length),w.init(G),w.state.textureUnits=We.getTextureUnits(),S.push(w),vt.multiplyMatrices(G.projectionMatrix,G.matrixWorldInverse),G.isArrayCamera?At.setFromArrayCamera(G):Je.setFromProjectionMatrix(vt,Ii,G.reversedDepth),rt=this.localClippingEnabled,bt=re.init(this.clippingPlanes,rt),E=Me.get(A,x.length),E.init(),x.push(E),this.info.render.frame++,Y.enabled===!0&&Y.isPresenting===!0){const Oe=b.xr.getDepthSensingMesh();Oe!==null&&Jn(Oe,G,-1/0,b.sortObjects)}Jn(A,G,0,b.sortObjects),E.finish(),H!==null&&H.updateLights(w.state.lightsArray),b.sortObjects===!0&&E.sort(Ne,gt),Ie=Y.enabled===!1||Y.isPresenting===!1||Y.hasDepthSensing()===!1,Ie&&O.addToRenderList(E,A),this.info.autoReset===!0&&this.info.reset(),bt===!0&&re.beginShadows();const J=w.state.shadowsArray;if(me.render(J,A,G),bt===!0&&re.endShadows(),(K&&R.hasRenderPass())===!1){const Oe=E.opaque,Te=E.transmissive;if(w.setupLights(),G.isArrayCamera){const Pe=G.cameras;if(Te.length>0)for(let He=0,ot=Pe.length;He<ot;He++){const dt=Pe[He];ci(Oe,Te,A,dt)}Ie&&O.render(A);for(let He=0,ot=Pe.length;He<ot;He++){const dt=Pe[He];yi(E,A,dt,dt.viewport)}}else Te.length>0&&ci(Oe,Te,A,G),Ie&&O.render(A),yi(E,A,G)}F!==null&&I===0&&(We.updateMultisampleRenderTarget(F),We.updateRenderTargetMipmap(F)),K&&R.end(b),A.isScene===!0&&A.onAfterRender(b,A,G),B.resetDefaultState(),N=-1,W=null,S.pop(),S.length>0?(w=S[S.length-1],We.setTextureUnits(w.state.textureUnits),bt===!0&&re.setGlobalState(b.clippingPlanes,w.state.camera)):w=null,x.pop(),x.length>0?E=x[x.length-1]:E=null,H!==null&&H.renderEnd()};function Jn(A,G,j,K){if(A.visible===!1)return;if(A.layers.test(G.layers)){if(A.isGroup)j=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(G);else if(A.isLight)w.pushLight(A),A.castShadow&&w.pushShadow(A);else if(A.isSprite){const Oe=G.isArrayCamera?At:Je;if(!A.frustumCulled||A.intersectsFrustum(Oe)){K&&te.setFromMatrixPosition(A.matrixWorld).applyMatrix4(vt);const Te=ce.update(A),Pe=A.material;Pe.visible&&E.push(A,Te,Pe,j,te.z,null,G)}}else if(A.isMesh||A.isLine||A.isPoints){const Oe=G.isArrayCamera?At:Je;if(!A.frustumCulled||A.intersectsFrustum(Oe)){const Te=ce.update(A),Pe=A.material;if(K&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),te.copy(A.boundingSphere.center)):(Te.boundingSphere===null&&Te.computeBoundingSphere(),te.copy(Te.boundingSphere.center)),te.applyMatrix4(A.matrixWorld).applyMatrix4(vt)),Array.isArray(Pe)){const He=Te.groups;for(let ot=0,dt=He.length;ot<dt;ot++){const Be=He[ot],pt=Pe[Be.materialIndex];pt&&pt.visible&&E.push(A,Te,pt,j,te.z,Be,G)}}else Pe.visible&&E.push(A,Te,Pe,j,te.z,null,G)}}}const Ae=A.children;for(let Oe=0,Te=Ae.length;Oe<Te;Oe++)Jn(Ae[Oe],G,j,K)}function yi(A,G,j,K){const{opaque:J,transmissive:Ae,transparent:Oe}=A;w.setupLightsView(j),bt===!0&&re.setGlobalState(b.clippingPlanes,j),K&&ue.viewport(Z.copy(K)),J.length>0&&Mi(J,G,j),Ae.length>0&&Mi(Ae,G,j),Oe.length>0&&Mi(Oe,G,j),ue.buffers.depth.setTest(!0),ue.buffers.depth.setMask(!0),ue.buffers.color.setMask(!0),ue.setPolygonOffset(!1)}function ci(A,G,j,K){if((j.isScene===!0?j.overrideMaterial:null)!==null)return;if(w.state.transmissionRenderTarget[K.id]===void 0){const Be=qe.has("EXT_color_buffer_half_float")||qe.has("EXT_color_buffer_float");w.state.transmissionRenderTarget[K.id]=new Gn(1,1,{generateMipmaps:!0,type:Be?Hn:ni,minFilter:Or,samples:Math.max(4,Qe.samples),stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:mt.workingColorSpace})}const Ae=w.state.transmissionRenderTarget[K.id],Oe=K.viewport||Z;Ae.setSize(Oe.z*b.transmissionResolutionScale,Oe.w*b.transmissionResolutionScale);const Te=b.getRenderTarget(),Pe=b.getActiveCubeFace(),He=b.getActiveMipmapLevel();b.setRenderTarget(Ae),b.getClearColor(Q),he=b.getClearAlpha(),he<1&&b.setClearColor(16777215,.5),b.clear(),Ie&&O.render(j);const ot=b.toneMapping;b.toneMapping=hr;const dt=K.viewport;if(K.viewport!==void 0&&(K.viewport=void 0),w.setupLightsView(K),bt===!0&&re.setGlobalState(b.clippingPlanes,K),Mi(A,j,K),We.updateMultisampleRenderTarget(Ae),We.updateRenderTargetMipmap(Ae),qe.has("WEBGL_multisampled_render_to_texture")===!1){let Be=!1;for(let pt=0,Qt=G.length;pt<Qt;pt++){const Lt=G[pt],{object:Ct,geometry:yn,material:ke,group:Nn}=Lt;if(ke.side===rn&&Ct.layers.test(K.layers)){const Mt=ke.side;ke.side=Rn,ke.needsUpdate=!0,Cm(Ct,j,K,yn,ke,Nn),ke.side=Mt,ke.needsUpdate=!0,Be=!0}}Be===!0&&(We.updateMultisampleRenderTarget(Ae),We.updateRenderTargetMipmap(Ae))}b.setRenderTarget(Te,Pe,He),b.setClearColor(Q,he),dt!==void 0&&(K.viewport=dt),b.toneMapping=ot}function Mi(A,G,j){const K=G.isScene===!0?G.overrideMaterial:null;for(let J=0,Ae=A.length;J<Ae;J++){const Oe=A[J],{object:Te,geometry:Pe,group:He}=Oe;let ot=Oe.material;ot.allowOverride===!0&&K!==null&&(ot=K),Te.layers.test(j.layers)&&Cm(Te,G,j,Pe,ot,He)}}function Cm(A,G,j,K,J,Ae){H!==null&&J.isNodeMaterial&&H.setObject(A,J),A.onBeforeRender(b,G,j,K,J,Ae),A.modelViewMatrix.multiplyMatrices(j.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),J.onBeforeRender(b,G,j,K,A,Ae),J.transparent===!0&&J.side===rn&&J.forceSinglePass===!1?(J.side=Rn,J.needsUpdate=!0,b.renderBufferDirect(j,G,K,J,A,Ae),J.side=Ts,J.needsUpdate=!0,b.renderBufferDirect(j,G,K,J,A,Ae),J.side=rn):b.renderBufferDirect(j,G,K,J,A,Ae),A.onAfterRender(b,G,j,K,J,Ae)}function Rm(A){let G=0;for(const j of A)j.texture!==null&&G++;return G}function ko(A,G,j){G.isScene!==!0&&(G=we);const K=be.get(A),J=w.state.lights,Ae=w.state.shadowsArray,Oe=J.state.version,Te=se.getParameters(A,J.state,Ae,G,j,w.state.lightProbeGridArray),Pe=se.getProgramCacheKey(Te);let He=K.programs;K.environment=A.isMeshStandardMaterial||A.isMeshLambertMaterial||A.isMeshPhongMaterial?G.environment:null,K.fog=G.fog;const ot=A.isMeshStandardMaterial||A.isMeshLambertMaterial&&!A.envMap||A.isMeshPhongMaterial&&!A.envMap;K.envMap=C.get(A.envMap||K.environment,ot),K.envMapRotation=K.environment!==null&&A.envMap===null?G.environmentRotation:A.envMapRotation,He===void 0&&(A.addEventListener("dispose",oe),He=new Map,K.programs=He,K.programVariants=new Map);let dt=He.get(Pe);if(dt!==void 0){if(K.currentProgram===dt&&K.lightsStateVersion===Oe)return Lm(A,Te),dt}else Te.uniforms=se.getUniforms(A),H!==null&&A.isNodeMaterial&&H.build(A,j,Te),A.onBeforeCompile(Te,b),dt=se.acquireProgram(Te,Pe),He.set(Pe,dt),K.uniforms=Te.uniforms;const Be=K.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(Be.clippingPlanes=re.uniform),Lm(A,Te),K.needsLights=Py(A),K.lightsStateVersion=Oe,K.needsLights&&(Be.ambientLightColor.value=J.state.ambient,Be.lightProbe.value=J.state.probe,Be.sunLights.value=J.state.sun,Be.sunLightShadows.value=J.state.sunShadow,Be.directionalLights.value=J.state.directional,Be.directionalLightShadows.value=J.state.directionalShadow,Be.spotLights.value=J.state.spot,Be.spotLightShadows.value=J.state.spotShadow,Be.rectAreaLights.value=J.state.rectArea,Be.ltc_1.value=J.state.rectAreaLTC1,Be.ltc_2.value=J.state.rectAreaLTC2,Be.pointLights.value=J.state.point,Be.pointLightShadows.value=J.state.pointShadow,Be.hemisphereLights.value=J.state.hemi,Be.sunShadowMatrix.value=J.state.sunShadowMatrix,Be.sunShadowCascade.value=J.state.sunShadowCascade,Be.directionalShadowMatrix.value=J.state.directionalShadowMatrix,Be.spotLightMatrix.value=J.state.spotLightMatrix,Be.spotLightMap.value=J.state.spotLightMap,Be.pointShadowMatrix.value=J.state.pointShadowMatrix),K.numLightProbeGrids=Rm(w.state.lightProbeGridArray),K.currentProgram=dt,K.uniformsList=null,dt}function by(A,G,j,K,J){const Ae=be.get(A),Oe=Ae.currentProgram.id+","+K+","+J;let Te=Ae.programVariants.get(Oe);return Te===void 0?(Te=ko(A,G,j),Ae.programVariants.set(Oe,Te)):(Ae.currentProgram=Te,Ae.uniformsList=null,Ae.outputColorSpace=K,Ae.toneMapping=J),Te}function Pm(A){if(A.uniformsList===null){const G=A.currentProgram.getUniforms();A.uniformsList=ku.seqWithValue(G.seq,A.uniforms)}return A.uniformsList}function Lm(A,G){const j=be.get(A);j.outputColorSpace=G.outputColorSpace,j.batching=G.batching,j.batchingColor=G.batchingColor,j.instancing=G.instancing,j.instancingColor=G.instancingColor,j.instancingMorph=G.instancingMorph,j.skinning=G.skinning,j.morphTargets=G.morphTargets,j.morphNormals=G.morphNormals,j.morphColors=G.morphColors,j.morphTargetsCount=G.morphTargetsCount,j.numClippingPlanes=G.numClippingPlanes,j.numIntersection=G.numClipIntersection,j.vertexAlphas=G.vertexAlphas,j.vertexTangents=G.vertexTangents,j.toneMapping=G.toneMapping}function Cy(A,G,j,K,J){G.isScene!==!0&&(G=we),We.resetTextureUnits();const Ae=G.fog,Oe=K.isMeshStandardMaterial||K.isMeshLambertMaterial||K.isMeshPhongMaterial?G.environment:null,Te=F===null?b.outputColorSpace:F.isXRRenderTarget===!0?F.texture.colorSpace:mt.workingColorSpace,Pe=K.isMeshStandardMaterial||K.isMeshLambertMaterial&&!K.envMap||K.isMeshPhongMaterial&&!K.envMap,He=C.get(K.envMap||Oe,Pe),ot=K.vertexColors===!0&&!!j.attributes.color&&j.attributes.color.itemSize===4,dt=!!j.attributes.tangent&&(!!K.normalMap||K.anisotropy>0),Be=!!j.morphAttributes.position,pt=!!j.morphAttributes.normal,Qt=!!j.morphAttributes.color;let Lt=hr;K.toneMapped&&(F===null||F.isXRRenderTarget===!0)&&(Lt=b.toneMapping);const Ct=j.morphAttributes.position||j.morphAttributes.normal||j.morphAttributes.color,yn=Ct!==void 0?Ct.length:0,ke=be.get(K),Nn=w.state.lights;if(bt===!0&&(rt===!0||A!==W)){const kt=A===W&&K.id===N;re.setState(K,A,kt)}let Mt=!1,es=!1;K.version===ke.__version?ke.needsLights&&ke.lightsStateVersion!==Nn.state.version||J.isBatchedMesh&&ke.batching===!1||!J.isBatchedMesh&&ke.batching===!0||J.isBatchedMesh&&ke.batchingColor===!0&&J._colorsTexture===null||J.isBatchedMesh&&ke.batchingColor===!1&&J._colorsTexture!==null||J.isInstancedMesh&&ke.instancing===!1||!J.isInstancedMesh&&ke.instancing===!0||J.isSkinnedMesh&&ke.skinning===!1||!J.isSkinnedMesh&&ke.skinning===!0||J.isInstancedMesh&&ke.instancingColor===!0&&J.instanceColor===null||J.isInstancedMesh&&ke.instancingColor===!1&&J.instanceColor!==null||J.isInstancedMesh&&ke.instancingMorph===!0&&J.morphTexture===null||J.isInstancedMesh&&ke.instancingMorph===!1&&J.morphTexture!==null||ke.envMap!==He||K.fog===!0&&ke.fog!==Ae||ke.numClippingPlanes!==void 0&&(ke.numClippingPlanes!==re.numPlanes||ke.numIntersection!==re.numIntersection)||ke.vertexAlphas!==ot||ke.vertexTangents!==dt||ke.morphTargets!==Be||ke.morphNormals!==pt||ke.morphColors!==Qt||ke.morphTargetsCount!==yn||ke.numLightProbeGrids!==Rm(w.state.lightProbeGridArray)?Mt=!0:(ke.outputColorSpace!==Te||ke.toneMapping!==Lt)&&(es=!0):(Mt=!0,ke.__version=K.version);let Mn=ke.currentProgram;(Mt===!0||es===!0)&&(Mn=es===!0?by(K,G,J,Te,Lt):ko(K,G,J),H&&K.isNodeMaterial&&H.onUpdateProgram(K,Mn,ke));let yl=!1,yr=!1,ts=!1;const _t=Mn.getUniforms(),pn=ke.uniforms;if(ue.useProgram(Mn.program)&&(yl=!0,yr=!0,ts=!0),K.id!==N&&(N=K.id,yr=!0),yl||W!==A){ue.buffers.depth.getReversed()&&A.reversedDepth!==!0&&(A._reversedDepth=!0,A.updateProjectionMatrix()),_t.setValue(z,"projectionMatrix",A.projectionMatrix),_t.setValue(z,"viewMatrix",A.matrixWorldInverse);const cn=_t.map.cameraPosition;cn!==void 0&&cn.setValue(z,un.setFromMatrixPosition(A.matrixWorld)),Qe.logarithmicDepthBuffer&&_t.setValue(z,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(K.isMeshPhongMaterial||K.isMeshToonMaterial||K.isMeshLambertMaterial||K.isMeshBasicMaterial||K.isMeshStandardMaterial||K.isShaderMaterial)&&_t.setValue(z,"isOrthographic",A.isOrthographicCamera===!0),W!==A&&(W=A,yr=!0,ts=!0)}if(ke.needsLights&&(Nn.state.sunShadowMap.length>0&&_t.setValue(z,"sunShadowMap",Nn.state.sunShadowMap,We),Nn.state.directionalShadowMap.length>0&&_t.setValue(z,"directionalShadowMap",Nn.state.directionalShadowMap,We),Nn.state.spotShadowMap.length>0&&_t.setValue(z,"spotShadowMap",Nn.state.spotShadowMap,We),Nn.state.pointShadowMap.length>0&&_t.setValue(z,"pointShadowMap",Nn.state.pointShadowMap,We)),J.isSkinnedMesh){_t.setOptional(z,J,"bindMatrix"),_t.setOptional(z,J,"bindMatrixInverse");const kt=J.skeleton;kt&&(kt.boneTexture===null&&kt.computeBoneTexture(),_t.setValue(z,"boneTexture",kt.boneTexture,We))}J.isBatchedMesh&&(_t.setOptional(z,J,"batchingTexture"),_t.setValue(z,"batchingTexture",J._matricesTexture,We),_t.setOptional(z,J,"batchingIdTexture"),_t.setValue(z,"batchingIdTexture",J._indirectTexture,We),_t.setOptional(z,J,"batchingColorTexture"),J._colorsTexture!==null&&_t.setValue(z,"batchingColorTexture",J._colorsTexture,We));const Si=j.morphAttributes;if((Si.position!==void 0||Si.normal!==void 0||Si.color!==void 0)&&ie.update(J,j,Mn),(yr||ke.receiveShadow!==J.receiveShadow)&&(ke.receiveShadow=J.receiveShadow,_t.setValue(z,"receiveShadow",J.receiveShadow)),(K.isMeshStandardMaterial||K.isMeshLambertMaterial||K.isMeshPhongMaterial)&&K.envMap===null&&G.environment!==null&&(pn.envMapIntensity.value=G.environmentIntensity),pn.dfgLUT!==void 0&&(pn.dfgLUT.value=Qb()),yr){if(_t.setValue(z,"toneMappingExposure",b.toneMappingExposure),ke.needsLights&&Ry(pn,ts),Ae&&K.fog===!0&&_e.refreshFogUniforms(pn,Ae),_e.refreshMaterialUniforms(pn,K,pe,de,w.state.transmissionRenderTarget[A.id]),ke.needsLights&&ke.numLightProbeGrids>0){const kt=y;let cn=0;for(const Qi of w.state.lightProbeGridArray)Qi.texture!==null&&(kt.textures[cn]=Qi.texture,kt.min[cn]=Qi.boundingBox.min,kt.max[cn]=Qi.boundingBox.max,kt.resolution[cn]=Qi.resolution,cn++);for(const Qi in kt)kt[Qi].length=cn;pn.probesSH.value=kt.textures,pn.probesMin.value=kt.min,pn.probesMax.value=kt.max,pn.probesResolution.value=kt.resolution}ku.upload(z,Pm(ke),pn,We)}if(K.isShaderMaterial&&K.uniformsNeedUpdate===!0&&(ku.upload(z,Pm(ke),pn,We),K.uniformsNeedUpdate=!1),K.isSpriteMaterial&&_t.setValue(z,"center",J.center),_t.setValue(z,"modelViewMatrix",J.modelViewMatrix),_t.setValue(z,"normalMatrix",J.normalMatrix),_t.setValue(z,"modelMatrix",J.matrixWorld),K.uniformsGroups!==void 0){const kt=K.uniformsGroups;for(let cn=0,Qi=kt.length;cn<Qi;cn++){const Dm=kt[cn];$.update(Dm,Mn),$.bind(Dm,Mn)}}return Mn}function Ry(A,G){A.ambientLightColor.needsUpdate=G,A.lightProbe.needsUpdate=G,A.sunLights.needsUpdate=G,A.sunLightShadows.needsUpdate=G,A.directionalLights.needsUpdate=G,A.directionalLightShadows.needsUpdate=G,A.pointLights.needsUpdate=G,A.pointLightShadows.needsUpdate=G,A.spotLights.needsUpdate=G,A.spotLightShadows.needsUpdate=G,A.rectAreaLights.needsUpdate=G,A.hemisphereLights.needsUpdate=G}function Py(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return k},this.getActiveMipmapLevel=function(){return I},this.getRenderTarget=function(){return F},this.setRenderTargetTextures=function(A,G,j){const K=be.get(A);K.__autoAllocateDepthBuffer=A.resolveDepthBuffer===!1,K.__autoAllocateDepthBuffer===!1&&(K.__useRenderToTexture=!1),be.get(A.texture).__webglTexture=G,be.get(A.depthTexture).__webglTexture=K.__autoAllocateDepthBuffer?void 0:j,K.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(A,G){const j=be.get(A);j.__webglFramebuffer=G,j.__useDefaultFramebuffer=G===void 0},this.setRenderTarget=function(A,G=0,j=0){F=A,k=G,I=j;let K=null,J=!1,Ae=!1;if(A){const Te=be.get(A);if(Te.__useDefaultFramebuffer!==void 0){ue.bindFramebuffer(z.FRAMEBUFFER,Te.__webglFramebuffer),Z.copy(A.viewport),ae.copy(A.scissor),Le=A.scissorTest,ue.viewport(Z),ue.scissor(ae),ue.setScissorTest(Le),N=-1;return}else if(Te.__webglFramebuffer===void 0)We.setupRenderTarget(A);else if(Te.__hasExternalTextures)We.rebindTextures(A,be.get(A.texture).__webglTexture,be.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){const ot=A.depthTexture;if(Te.__boundDepthTexture!==ot){if(ot!==null&&be.has(ot)&&(A.width!==ot.image.width||A.height!==ot.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");We.setupDepthRenderbuffer(A)}}const Pe=A.texture;(Pe.isData3DTexture||Pe.isDataArrayTexture||Pe.isCompressedArrayTexture)&&(Ae=!0);const He=be.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(He[G])?K=He[G][j]:K=He[G],J=!0):A.samples>0&&We.useMultisampledRTT(A)===!1?K=be.get(A).__webglMultisampledFramebuffer:Array.isArray(He)?K=He[j]:K=He,Z.copy(A.viewport),ae.copy(A.scissor),Le=A.scissorTest}else Z.copy(ze).multiplyScalar(pe).floor(),ae.copy(it).multiplyScalar(pe).floor(),Le=Ke;if(j!==0&&(K=X),ue.bindFramebuffer(z.FRAMEBUFFER,K)&&ue.drawBuffers(A,K),ue.viewport(Z),ue.scissor(ae),ue.setScissorTest(Le),J){const Te=be.get(A.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_CUBE_MAP_POSITIVE_X+G,Te.__webglTexture,j)}else if(Ae){const Te=G;for(let Pe=0;Pe<A.textures.length;Pe++){const He=be.get(A.textures[Pe]);z.framebufferTextureLayer(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0+Pe,He.__webglTexture,j,Te)}}else if(A!==null&&j!==0){const Te=be.get(A.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,Te.__webglTexture,j)}N=-1};function Nm(A){const G=be.get(A);return(G.__readFormat!==A.format||G.__readType!==A.type)&&(G.__readFormat=A.format,G.__readType=A.type,G.__formatReadable=Qe.textureFormatReadable(A.format),G.__typeReadable=Qe.textureTypeReadable(A.type)),G}this.readRenderTargetPixels=function(A,G,j,K,J,Ae,Oe,Te=0){if(!(A&&A.isWebGLRenderTarget)){St("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Pe=be.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Oe!==void 0&&(Pe=Pe[Oe],Array.isArray(Pe)&&(Pe=Pe[0])),Pe){ue.bindFramebuffer(z.FRAMEBUFFER,Pe);try{const He=A.textures[Te],ot=He.format,dt=He.type;A.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+Te);const Be=Nm(He);if(Be.__formatReadable===!1){St("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Be.__typeReadable===!1){St("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}G>=0&&G<=A.width-K&&j>=0&&j<=A.height-J&&z.readPixels(G,j,K,J,ge.convert(ot),ge.convert(dt),Ae)}finally{const He=F!==null?be.get(F).__webglFramebuffer:null;ue.bindFramebuffer(z.FRAMEBUFFER,He)}}},this.readRenderTargetPixelsAsync=async function(A,G,j,K,J,Ae,Oe,Te=0){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Pe=be.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Oe!==void 0&&(Pe=Pe[Oe],Array.isArray(Pe)&&(Pe=Pe[0])),Pe)if(G>=0&&G<=A.width-K&&j>=0&&j<=A.height-J){ue.bindFramebuffer(z.FRAMEBUFFER,Pe);const He=A.textures[Te],ot=He.format,dt=He.type;A.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+Te);const Be=Nm(He);if(Be.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Be.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const pt=z.createBuffer();z.bindBuffer(z.PIXEL_PACK_BUFFER,pt),z.bufferData(z.PIXEL_PACK_BUFFER,Ae.byteLength,z.STREAM_READ),z.readPixels(G,j,K,J,ge.convert(ot),ge.convert(dt),0),z.bindBuffer(z.PIXEL_PACK_BUFFER,null);const Qt=F!==null?be.get(F).__webglFramebuffer:null;ue.bindFramebuffer(z.FRAMEBUFFER,Qt);const Lt=z.fenceSync(z.SYNC_GPU_COMMANDS_COMPLETE,0);return z.flush(),await z1(z,Lt,4),z.bindBuffer(z.PIXEL_PACK_BUFFER,pt),z.getBufferSubData(z.PIXEL_PACK_BUFFER,0,Ae),z.bindBuffer(z.PIXEL_PACK_BUFFER,null),z.deleteBuffer(pt),z.deleteSync(Lt),Ae}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(A,G=null,j=0){const K=Math.pow(2,-j),J=Math.floor(A.image.width*K),Ae=Math.floor(A.image.height*K),Oe=G!==null?G.x:0,Te=G!==null?G.y:0;We.setTexture2D(A,0),z.copyTexSubImage2D(z.TEXTURE_2D,j,0,0,Oe,Te,J,Ae),ue.unbindTexture()},this.copyTextureToTexture=function(A,G,j=null,K=null,J=0,Ae=0){let Oe,Te,Pe,He,ot,dt,Be,pt,Qt;const Lt=A.isCompressedTexture?A.mipmaps[Ae]:A.image;if(j!==null)Oe=j.max.x-j.min.x,Te=j.max.y-j.min.y,Pe=j.isBox3?j.max.z-j.min.z:1,He=j.min.x,ot=j.min.y,dt=j.isBox3?j.min.z:0;else{const _t=Math.pow(2,-J);Oe=Math.floor(Lt.width*_t),Te=Math.floor(Lt.height*_t),A.isDataArrayTexture?Pe=Lt.depth:A.isData3DTexture?Pe=Math.floor(Lt.depth*_t):Pe=1,He=0,ot=0,dt=0}K!==null?(Be=K.x,pt=K.y,Qt=K.z):(Be=0,pt=0,Qt=0);const Ct=ge.convert(G.format),yn=ge.convert(G.type);let ke;G.isData3DTexture?(We.setTexture3D(G,0),ke=z.TEXTURE_3D):G.isDataArrayTexture||G.isCompressedArrayTexture?(We.setTexture2DArray(G,0),ke=z.TEXTURE_2D_ARRAY):(We.setTexture2D(G,0),ke=z.TEXTURE_2D),ue.activeTexture(z.TEXTURE0),ue.pixelStorei(z.UNPACK_FLIP_Y_WEBGL,G.flipY),ue.pixelStorei(z.UNPACK_PREMULTIPLY_ALPHA_WEBGL,G.premultiplyAlpha),ue.pixelStorei(z.UNPACK_ALIGNMENT,G.unpackAlignment);const Nn=ue.getParameter(z.UNPACK_ROW_LENGTH),Mt=ue.getParameter(z.UNPACK_IMAGE_HEIGHT),es=ue.getParameter(z.UNPACK_SKIP_PIXELS),Mn=ue.getParameter(z.UNPACK_SKIP_ROWS),yl=ue.getParameter(z.UNPACK_SKIP_IMAGES);ue.pixelStorei(z.UNPACK_ROW_LENGTH,Lt.width),ue.pixelStorei(z.UNPACK_IMAGE_HEIGHT,Lt.height),ue.pixelStorei(z.UNPACK_SKIP_PIXELS,He),ue.pixelStorei(z.UNPACK_SKIP_ROWS,ot),ue.pixelStorei(z.UNPACK_SKIP_IMAGES,dt);const yr=A.isDataArrayTexture||A.isData3DTexture,ts=G.isDataArrayTexture||G.isData3DTexture;if(A.isDepthTexture){const _t=be.get(A),pn=be.get(G),Si=be.get(_t.__renderTarget),kt=be.get(pn.__renderTarget);ue.bindFramebuffer(z.READ_FRAMEBUFFER,Si.__webglFramebuffer),ue.bindFramebuffer(z.DRAW_FRAMEBUFFER,kt.__webglFramebuffer);for(let cn=0;cn<Pe;cn++)yr&&(z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,be.get(A).__webglTexture,J,dt+cn),z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,be.get(G).__webglTexture,Ae,Qt+cn)),z.blitFramebuffer(He,ot,He+Oe,ot+Te,Be,pt,Be+Oe,pt+Te,z.DEPTH_BUFFER_BIT,z.NEAREST);ue.bindFramebuffer(z.READ_FRAMEBUFFER,null),ue.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else if(J!==0||A.isRenderTargetTexture||be.has(A)){const _t=be.get(A),pn=be.get(G);ue.bindFramebuffer(z.READ_FRAMEBUFFER,L),ue.bindFramebuffer(z.DRAW_FRAMEBUFFER,U);for(let Si=0;Si<Pe;Si++)yr?z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,_t.__webglTexture,J,dt+Si):z.framebufferTexture2D(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,_t.__webglTexture,J),ts?z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,pn.__webglTexture,Ae,Qt+Si):z.framebufferTexture2D(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,pn.__webglTexture,Ae),J!==0?z.blitFramebuffer(He,ot,He+Oe,ot+Te,Be,pt,Be+Oe,pt+Te,z.COLOR_BUFFER_BIT,z.NEAREST):ts?z.copyTexSubImage3D(ke,Ae,Be,pt,Qt+Si,He,ot,Oe,Te):z.copyTexSubImage2D(ke,Ae,Be,pt,He,ot,Oe,Te);ue.bindFramebuffer(z.READ_FRAMEBUFFER,null),ue.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else ts?A.isDataTexture||A.isData3DTexture?z.texSubImage3D(ke,Ae,Be,pt,Qt,Oe,Te,Pe,Ct,yn,Lt.data):G.isCompressedArrayTexture?z.compressedTexSubImage3D(ke,Ae,Be,pt,Qt,Oe,Te,Pe,Ct,Lt.data):z.texSubImage3D(ke,Ae,Be,pt,Qt,Oe,Te,Pe,Ct,yn,Lt):A.isDataTexture?z.texSubImage2D(z.TEXTURE_2D,Ae,Be,pt,Oe,Te,Ct,yn,Lt.data):A.isCompressedTexture?z.compressedTexSubImage2D(z.TEXTURE_2D,Ae,Be,pt,Lt.width,Lt.height,Ct,Lt.data):z.texSubImage2D(z.TEXTURE_2D,Ae,Be,pt,Oe,Te,Ct,yn,Lt);ue.pixelStorei(z.UNPACK_ROW_LENGTH,Nn),ue.pixelStorei(z.UNPACK_IMAGE_HEIGHT,Mt),ue.pixelStorei(z.UNPACK_SKIP_PIXELS,es),ue.pixelStorei(z.UNPACK_SKIP_ROWS,Mn),ue.pixelStorei(z.UNPACK_SKIP_IMAGES,yl),Ae===0&&G.generateMipmaps===!0&&G.mipmapsAutoUpdate===!0&&z.generateMipmap(ke),ue.unbindTexture()},this.initRenderTarget=function(A){be.get(A).__webglFramebuffer===void 0&&We.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?We.setTextureCube(A,0):A.isData3DTexture?We.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?We.setTexture2DArray(A,0):We.setTexture2D(A,0),ue.unbindTexture()},this.resetState=function(){k=0,I=0,F=null,ue.reset(),B.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ii}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=mt._getDrawingBufferColorSpace(e),t.unpackColorSpace=mt._getUnpackColorSpace()}}const zu={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform float opacity;

		uniform sampler2D tDiffuse;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = opacity * texel;


		}`};class Oo{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const eC=new vm(-1,1,1,-1,0,1);class tC extends Dt{constructor(){super(),this.setAttribute("position",new et([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new et([0,2,0,0,2,0],2))}}const nC=new tC;class xm{constructor(e){this._mesh=new $e(nC,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,eC)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}}class iC extends Oo{constructor(e,t="tDiffuse"){super(),this.textureID=t,this.uniforms=null,this.material=null,e instanceof kn?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=ll.clone(e.uniforms),this.material=new kn({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new xm(this.material)}render(e,t,i){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=i.texture),this._fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}class ev extends Oo{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,i){const r=e.getContext(),s=e.state;s.buffers.color.setMask(!1),s.buffers.depth.setMask(!1),s.buffers.color.setLocked(!0),s.buffers.depth.setLocked(!0);let o,a;this.inverse?(o=0,a=1):(o=1,a=0),s.buffers.stencil.setTest(!0),s.buffers.stencil.setOp(r.REPLACE,r.REPLACE,r.REPLACE),s.buffers.stencil.setFunc(r.ALWAYS,o,4294967295),s.buffers.stencil.setClear(a),s.buffers.stencil.setLocked(!0),e.setRenderTarget(i),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),s.buffers.color.setLocked(!1),s.buffers.depth.setLocked(!1),s.buffers.color.setMask(!0),s.buffers.depth.setMask(!0),s.buffers.stencil.setLocked(!1),s.buffers.stencil.setFunc(r.EQUAL,1,4294967295),s.buffers.stencil.setOp(r.KEEP,r.KEEP,r.KEEP),s.buffers.stencil.setLocked(!0)}}class rC extends Oo{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}}class sC{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){const i=e.getSize(new Ee);this._width=i.width,this._height=i.height,t=new Gn(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:Hn}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new iC(zu),this.copyPass.material.blending=vs,this.timer=new rE}swapBuffers(){const e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){const t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){this.timer.update(),e===void 0&&(e=this.timer.getDelta());const t=this.renderer.getRenderTarget();let i=!1;for(let r=0,s=this.passes.length;r<s;r++){const o=this.passes[r];if(o.enabled!==!1){if(o.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(r),o.render(this.renderer,this.writeBuffer,this.readBuffer,e,i),o.needsSwap){if(i){const a=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(a.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),l.setFunc(a.EQUAL,1,4294967295)}this.swapBuffers()}ev!==void 0&&(o instanceof ev?i=!0:o instanceof rC&&(i=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){const t=this.renderer.getSize(new Ee);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;const i=this._width*this._pixelRatio,r=this._height*this._pixelRatio;this.renderTarget1.setSize(i,r),this.renderTarget2.setSize(i,r);for(let s=0;s<this.passes.length;s++)this.passes[s].setSize(i,r)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}const du={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
		precision highp float;

		uniform mat4 modelViewMatrix;
		uniform mat4 projectionMatrix;

		attribute vec3 position;
		attribute vec2 uv;

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		precision highp float;

		uniform sampler2D tDiffuse;

		#include <tonemapping_pars_fragment>
		#include <colorspace_pars_fragment>

		varying vec2 vUv;

		void main() {

			gl_FragColor = texture2D( tDiffuse, vUv );

			// tone mapping

			#ifdef LINEAR_TONE_MAPPING

				gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );

			#elif defined( REINHARD_TONE_MAPPING )

				gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );

			#elif defined( CINEON_TONE_MAPPING )

				gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );

			#elif defined( ACES_FILMIC_TONE_MAPPING )

				gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );

			#elif defined( AGX_TONE_MAPPING )

				gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );

			#elif defined( NEUTRAL_TONE_MAPPING )

				gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );

			#elif defined( CUSTOM_TONE_MAPPING )

				gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );

			#endif

			// color space

			#ifdef SRGB_TRANSFER

				gl_FragColor = sRGBTransferOETF( gl_FragColor );

			#endif

		}`};class oC extends Oo{constructor(){super(),this.isOutputPass=!0,this.uniforms=ll.clone(du.uniforms),this.material=new ay({name:du.name,uniforms:this.uniforms,vertexShader:du.vertexShader,fragmentShader:du.fragmentShader}),this._fsQuad=new xm(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,i){this.uniforms.tDiffuse.value=i.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},mt.getTransfer(this._outputColorSpace)===wt&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===Wp?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===Xp?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===Yp?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===kc?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===$p?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===Kp?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===qp&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}class aC extends Oo{constructor(e,t,i=null,r=null,s=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=i,this.clearColor=r,this.clearAlpha=s,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new De}render(e,t,i){const r=e.autoClear;e.autoClear=!1;let s,o;this.overrideMaterial!==null&&(o=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(s=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:i),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(s),this.overrideMaterial!==null&&(this.scene.overrideMaterial=o),e.autoClear=r}}const lC={uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new De(0)},defaultOpacity:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;
		uniform vec3 defaultColor;
		uniform float defaultOpacity;
		uniform float luminosityThreshold;
		uniform float smoothWidth;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );

			float v = luminance( texel.xyz );

			vec4 outputColor = vec4( defaultColor.rgb, defaultOpacity );

			float alpha = smoothstep( luminosityThreshold, luminosityThreshold + smoothWidth, v );

			gl_FragColor = mix( outputColor, texel, alpha );

		}`};class Po extends Oo{constructor(e,t=1,i,r){super(),this.strength=t,this.radius=i,this.threshold=r,this.resolution=e!==void 0?new Ee(e.x,e.y):new Ee(256,256),this.clearColor=new De(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let s=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);this.renderTargetBright=new Gn(s,o,{type:Hn,depthBuffer:!1}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let c=0;c<this.nMips;c++){const h=new Gn(s,o,{type:Hn,depthBuffer:!1});h.texture.name="UnrealBloomPass.h"+c,h.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(h);const f=new Gn(s,o,{type:Hn,depthBuffer:!1});f.texture.name="UnrealBloomPass.v"+c,f.texture.generateMipmaps=!1,this.renderTargetsVertical.push(f),s=Math.round(s/2),o=Math.round(o/2)}const a=lC;this.highPassUniforms=ll.clone(a.uniforms),this.highPassUniforms.luminosityThreshold.value=r,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new kn({uniforms:this.highPassUniforms,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader}),this.separableBlurMaterials=[];const l=[6,10,14,18,22];s=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);for(let c=0;c<this.nMips;c++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(l[c])),this.separableBlurMaterials[c].uniforms.invSize.value=new Ee(1/s,1/o),s=Math.round(s/2),o=Math.round(o/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;const u=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=u,this.bloomTintColors=[new P(1,1,1),new P(1,1,1),new P(1,1,1),new P(1,1,1),new P(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=ll.clone(zu.uniforms),this.blendMaterial=new kn({uniforms:this.copyUniforms,vertexShader:zu.vertexShader,fragmentShader:zu.fragmentShader,premultipliedAlpha:!0,blending:Ja,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new De,this._oldClearAlpha=1,this._basic=new il,this._fsQuad=new xm(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,t){let i=Math.round(e/2),r=Math.round(t/2);this.renderTargetBright.setSize(i,r);for(let s=0;s<this.nMips;s++)this.renderTargetsHorizontal[s].setSize(i,r),this.renderTargetsVertical[s].setSize(i,r),this.separableBlurMaterials[s].uniforms.invSize.value=new Ee(1/i,1/r),i=Math.round(i/2),r=Math.round(r/2)}render(e,t,i,r,s){e.getClearColor(this._oldClearColor),this._oldClearAlpha=e.getClearAlpha();const o=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),s&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=i.texture,e.setRenderTarget(null),e.clear(),this._fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=i.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this._fsQuad.render(e);let a=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this._fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=a.texture,this.separableBlurMaterials[l].uniforms.direction.value=Po.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[l]),e.clear(),this._fsQuad.render(e),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=Po.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[l]),e.clear(),this._fsQuad.render(e),a=this.renderTargetsVertical[l];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this._fsQuad.render(e),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,s&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(i),this._fsQuad.render(e)),e.setClearColor(this._oldClearColor,this._oldClearAlpha),e.autoClear=o}_getSeparableBlurMaterial(e){const t=[],i=e/3;for(let o=0;o<e;o++)t.push(.39894*Math.exp(-.5*o*o/(i*i))/i);const r=[],s=[];for(let o=1;o<e;o+=2){const a=t[o],l=o+1<e?t[o+1]:0,u=a+l;r.push((o*a+(o+1)*l)/u),s.push(u)}return new kn({defines:{KERNEL_PAIRS:r.length},uniforms:{colorTexture:{value:null},invSize:{value:new Ee(.5,.5)},direction:{value:new Ee(.5,.5)},centerWeight:{value:t[0]},gaussianOffsets:{value:r},gaussianWeights:{value:s}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				#include <common>

				varying vec2 vUv;

				uniform sampler2D colorTexture;
				uniform vec2 invSize;
				uniform vec2 direction;
				uniform float centerWeight;
				uniform float gaussianOffsets[KERNEL_PAIRS];
				uniform float gaussianWeights[KERNEL_PAIRS];

				void main() {

					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * centerWeight;

					for ( int i = 0; i < KERNEL_PAIRS; i ++ ) {

						vec2 uvOffset = direction * invSize * gaussianOffsets[ i ];
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += ( sample1 + sample2 ) * gaussianWeights[ i ];

					}

					gl_FragColor = vec4( diffuseSum, 1.0 );

				}`})}_getCompositeMaterial(e){return new kn({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				varying vec2 vUv;

				uniform sampler2D blurTexture1;
				uniform sampler2D blurTexture2;
				uniform sampler2D blurTexture3;
				uniform sampler2D blurTexture4;
				uniform sampler2D blurTexture5;
				uniform float bloomStrength;
				uniform float bloomRadius;
				uniform float bloomFactors[NUM_MIPS];
				uniform vec3 bloomTintColors[NUM_MIPS];

				float lerpBloomFactor( const in float factor ) {

					float mirrorFactor = 1.2 - factor;
					return mix( factor, mirrorFactor, bloomRadius );

				}

				void main() {

					// 3.0 for backwards compatibility with previous alpha-based intensity
					vec3 bloom = 3.0 * bloomStrength * (
						lerpBloomFactor( bloomFactors[ 0 ] ) * bloomTintColors[ 0 ] * texture2D( blurTexture1, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 1 ] ) * bloomTintColors[ 1 ] * texture2D( blurTexture2, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 2 ] ) * bloomTintColors[ 2 ] * texture2D( blurTexture3, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 3 ] ) * bloomTintColors[ 3 ] * texture2D( blurTexture4, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 4 ] ) * bloomTintColors[ 4 ] * texture2D( blurTexture5, vUv ).rgb
					);

					float bloomAlpha = max( bloom.r, max( bloom.g, bloom.b ) );
					gl_FragColor = vec4( bloom, bloomAlpha );

				}`})}}Po.BlurDirectionX=new Ee(1,0);Po.BlurDirectionY=new Ee(0,1);function cl(n,e=!1){const t=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),r=new Set(Object.keys(n[0].morphAttributes)),s={},o={},a=n[0].morphTargetsRelative,l=new Dt;l.morphTargetsRelative=a;let u=0;for(let c=0;c<n.length;++c){const h=n[c];let f=0,d=0;if(t!==(h.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const m in h.attributes){if(!i.has(m))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+'. All geometries must have compatible attributes; make sure "'+m+'" attribute exists among all geometries, or in none of them.'),null;s[m]===void 0&&(s[m]=[]),s[m].push(h.attributes[m]),f++}if(f!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". Make sure all geometries have the same number of attributes."),null;if(a!==h.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const m in h.morphAttributes){if(!r.has(m))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+".  .morphAttributes must be consistent throughout all geometries."),null;if(h.morphAttributes[m].length!==n[0].morphAttributes[m].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+'. All geometries must have the same number of morph targets for the "'+m+'" morph attribute.'),null;o[m]===void 0&&(o[m]=[]),o[m].push(h.morphAttributes[m]),d++}if(d!==r.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". Make sure all geometries have the same number of morph attributes."),null;if(e){let m;if(t)m=h.index.count;else if(h.attributes.position!==void 0)m=h.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". The geometry must have either an index or a position attribute"),null;l.addGroup(u,m,c),u+=m}}if(t){let c=0;const h=[];for(let f=0;f<n.length;++f){const d=n[f].index;for(let m=0;m<d.count;++m)h.push(d.getX(m)+c);c+=n[f].attributes.position.count}l.setIndex(h)}for(const c in s){const h=tv(s[c]);if(!h)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+c+" attribute."),null;l.setAttribute(c,h)}for(const c in o){const h=o[c][0].length;if(h!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[c]=[];for(let f=0;f<h;++f){const d=[];for(let M=0;M<o[c].length;++M)d.push(o[c][M][f]);const m=tv(d);if(!m)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+c+" morphAttribute."),null;l.morphAttributes[c].push(m)}}}return l}function tv(n){let e,t,i,r=-1,s=0;for(let u=0;u<n.length;++u){const c=n[u];if(e===void 0&&(e=c.array.constructor),e!==c.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=c.itemSize),t!==c.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=c.normalized),i!==c.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(r===-1&&(r=c.gpuType),r!==c.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;s+=c.count*t}const o=new e(s),a=new Gt(o,t,i);let l=0;for(let u=0;u<n.length;++u){const c=n[u];if(c.isInterleavedBufferAttribute){const h=l/t;for(let f=0,d=c.count;f<d;f++)for(let m=0;m<t;m++){const M=c.getComponent(f,m);a.setComponent(f+h,m,M)}}else o.set(c.array,l);l+=c.count*t}return r!==void 0&&(a.gpuType=r),a}function xn(n){let e=n>>>0;return()=>{e=e+1831565813>>>0;let t=e;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}}const Ye=(n,e,t)=>Math.min(t,Math.max(e,n)),Xe=(n,e,t)=>n+(e-n)*t,Kt=(n,e,t)=>{const i=Ye((t-n)/(e-n),0,1);return i*i*(3-2*i)},yt=(n,e)=>1-Math.exp(-n*e),nv={low:.42,medium:.72,high:1};class si{constructor(e,t,i,r){this.size=e;const s=new Float32Array(e*e),o=xn(r);let a=.5,l=0,u=t;for(let f=0;f<i;f+=1){const d=new Float32Array(u*u);for(let M=0;M<d.length;M+=1)d[M]=o();const m=e/u;for(let M=0;M<e;M+=1){const v=Math.floor(M/m)%u,p=(v+1)%u;let g=M/m-Math.floor(M/m);g=g*g*(3-2*g);for(let _=0;_<e;_+=1){const y=Math.floor(_/m)%u,E=(y+1)%u;let w=_/m-Math.floor(_/m);w=w*w*(3-2*w);const x=d[v*u+y],S=d[v*u+E],R=d[p*u+y],b=d[p*u+E];s[M*e+_]+=a*(x+(S-x)*w+(R-x)*g+(x-S-R+b)*w*g)}}l+=a,a*=.5,u*=2}let c=1e9,h=-1e9;for(let f=0;f<s.length;f+=1)s[f]/=l,c=Math.min(c,s[f]),h=Math.max(h,s[f]);for(let f=0;f<s.length;f+=1)s[f]=(s[f]-c)/(h-c);this.data=s}at(e,t){const i=this.size,r=(e-Math.floor(e))*i,s=(t-Math.floor(t))*i,o=Math.floor(r)%i,a=Math.floor(s)%i,l=(o+1)%i,u=(a+1)%i,c=r-Math.floor(r),h=s-Math.floor(s),f=this.data,d=f[a*i+o],m=f[a*i+l],M=f[u*i+o],v=f[u*i+l];return d+(m-d)*c+(M-d)*h+(d-m-M+v)*c*h}}function Ns(n,e,t,i){const r=n.canvas2d(e,e),s=r.getContext("2d");if(s){const a=s.createImageData(e,e),l=[0,0,0,255];for(let u=0;u<e;u+=1)for(let c=0;c<e;c+=1){l[3]=255,t(c,u,l);const h=(u*e+c)*4;for(let f=0;f<4;f+=1)a.data[h+f]=Ye(l[f],0,255)}s.putImageData(a,0,0)}const o=new hm(r);return o.wrapS=el,o.wrapT=el,o.colorSpace=i?Bn:ar,o.anisotropy=8,o}function ym(n,e,t,i){return Ns(n,e,(r,s,o)=>{const a=t[s*e+(r+e-1)%e],l=t[s*e+(r+1)%e],u=t[(s+e-1)%e*e+r],c=t[(s+1)%e*e+r],h=(a-l)*i,f=(c-u)*i,d=Math.hypot(h,f,1);o[0]=h/d*127+128,o[1]=f/d*127+128,o[2]=1/d*127+128},!1)}function hl(n,e){const i=new si(512,4,6,e),r=new si(512,48,3,e+1),s=new si(512,9,5,e+2),o=new Float32Array(512*512),a=new Float32Array(512*512);for(let u=0;u<o.length;u+=1){const c=Math.max(0,.2-r.data[u])*1.5;a[u]=Ye((s.data[u]-.66)*14,0,1)*(.55+r.data[u]*.6),o[u]=i.data[u]*1.6+r.data[u]*.22-c+a[u]*.16}return{map:Ns(n,512,(u,c,h)=>{const f=c*512+u,d=142+i.data[f]*76+(r.data[f]-.5)*40-Math.max(0,.2-r.data[f])*170,m=a[f];h[0]=d*(1-m)+222*m,h[1]=d*.985*(1-m)+224*m,h[2]=d*.95*(1-m)+190*m},!0),normal:ym(n,512,o,5.5)}}function iv(n,e){const i=new si(512,6,6,e),r=new si(512,64,2,e+1),s=Ns(n,512,(a,l,u)=>{const c=l*512+a,h=Ye((i.data[c]-.16)*3.2,0,1),f=.6+r.data[c]*.7;u[0]=(116*(1-h)+104*h)*f,u[1]=(96*(1-h)+136*h)*f,u[2]=(66*(1-h)+52*h)*f},!0),o=new Float32Array(512*512);for(let a=0;a<o.length;a+=1)o[a]=i.data[a]+r.data[a]*.6;return{map:s,normal:ym(n,512,o,4)}}function Sy(n,e){const i=new si(256,8,5,e),r=new Float32Array(256*256);for(let o=0;o<256;o+=1)for(let a=0;a<256;a+=1)r[o*256+a]=Math.abs(Math.sin(a/256*Math.PI*12+i.at(a/256,o/256/3)*6))*.8+i.data[o*256+a]*.6;return{map:Ns(n,256,(o,a,l)=>{const u=.35+r[a*256+o]*.62;l[0]=146*u,l[1]=122*u,l[2]=98*u},!0),normal:ym(n,256,r,3)}}function Wt(n,e){const t=new si(128,16,3,e);return Ns(n,128,(i,r,s)=>{const o=205+t.data[r*128+i]*50;s[0]=o,s[1]=o,s[2]=o},!0)}function uC(n,e){const t=new si(256,8,5,e),i=new si(256,40,2,e+5);return Ns(n,256,(r,s,o)=>{const a=s*256+r;o[0]=t.data[a]*255,o[1]=i.data[a]*255,o[2]=0},!1)}function Mm(n,e){const t=new lt({color:12574958,map:Wt(n,e),roughness:.02,transparent:!0,envMapIntensity:1.7,depthWrite:!1});return t.onBeforeCompile=i=>{i.fragmentShader=i.fragmentShader.replace("#include <opaque_fragment>",`
      float rim = pow( 1.0 - abs( dot( normalize( vViewPosition ), normal ) ), 2.2 );
      float shine = max( max( reflectedLight.directSpecular.r, reflectedLight.indirectSpecular.r * 0.6 ), 0.0 );
      shine += pow( max( dot( normal, normalize( vec3( -0.35, 0.62, 0.7 ) ) ), 0.0 ), 46.0 ) * 1.1;
      outgoingLight = mix( diffuseColor.rgb * 0.55, vec3( 0.85, 0.95, 1.0 ), rim * 0.8 ) * ( 0.25 + 0.75 * clamp( reflectedLight.indirectDiffuse.g * 3.0 + reflectedLight.directDiffuse.g, 0.0, 1.0 ) ) + shine;
      diffuseColor.a = clamp( 0.3 + rim * 0.65 + shine, 0.0, 1.0 );
      #include <opaque_fragment>`)},t}function wy(n){const e=Ns(n,64,(t,i,r)=>{const s=Math.hypot(t-31.5,i-31.5)/31.5;r[0]=255,r[1]=255,r[2]=255,r[3]=Math.pow(Ye(1-s,0,1),1.8)*255},!0);return e.wrapS=Li,e.wrapT=Li,e}function cC(n,e){const i=n.canvas2d(256,256),r=i.getContext("2d"),s=xn(e);if(r)for(let a=0;a<46;a+=1){const l=s()*Math.PI*2,u=Math.sqrt(s())*256*.38,c=.62+s()*.5;r.save(),r.translate(256/2+Math.cos(l)*u,256/2+Math.sin(l)*u),r.rotate(s()*Math.PI*2),r.fillStyle=`rgb(${Math.floor(104*c)}, ${Math.floor(138*c)}, ${Math.floor(52*c)})`,r.beginPath(),r.moveTo(0,-20),r.quadraticCurveTo(13,-4,0,20),r.quadraticCurveTo(-13,-4,0,-20),r.fill(),r.strokeStyle="rgba(210, 220, 140, 0.35)",r.beginPath(),r.moveTo(0,-18),r.lineTo(0,18),r.stroke(),r.restore()}const o=new hm(i);return o.colorSpace=Bn,o}function Ey(n){const e=n.canvas2d(128,512),t=e.getContext("2d");if(t){t.strokeStyle="rgb(112, 120, 52)",t.lineWidth=5,t.beginPath(),t.moveTo(64,512),t.lineTo(64,14),t.stroke();for(let r=0;r<27;r+=1){const s=r/27,o=480-s*462,a=58*Math.sin(Math.PI*Math.min(1,.16+(1-s)*.86))+4;for(const l of[-1,1]){const u=.8+r*7%5*.07;t.fillStyle=`rgb(${Math.floor(92*u)}, ${Math.floor(134*u)}, ${Math.floor(50*u)})`,t.beginPath(),t.moveTo(64,o+7),t.quadraticCurveTo(64+l*a*.6,o+8,64+l*a,o-14),t.quadraticCurveTo(64+l*a*.5,o-12,64,o-6),t.fill()}}}const i=new hm(e);return i.colorSpace=Bn,i}const qt=26,mi=22.4,Lo=12,Fn=.45,Lr=2.1,Na=.05,pu={x:-18.4,v:1.7},hC=[{x:-5.4,v:3.5},{x:5,v:2.5},{x:16.6,v:3.4}];function xs(n){const e=Math.exp(-Math.pow((n-9.5)/2.7,2));return 6.5+.28*Math.sin(n*.4)+.18*Math.sin(n*1.1+1)-2.7*e}function _r(n){return xs(n)-Fn+Fn*Math.PI/2+Lr-.25}function Sm(n,e){return Kt(-.3,Fn*1.9,e-(xs(n)-Fn))}const qd=n=>.8*Math.sin(n*.11);function na(n,e,t,i){const r=xs(n),s=r-Fn,o=Fn*Math.PI/2,a=qd(n),l=a-Na*s-Fn;if(e<=s)t.set(n,e,a-Na*e),i.set(0,Na,1);else if(e<=s+o){const h=(e-s)/Fn;t.set(n,s+Fn*Math.sin(h),l+Fn*Math.cos(h)),i.set(0,Math.sin(h),Math.cos(h))}else if(e<=s+o+Lr)t.set(n,r,l-(e-s-o)),i.set(0,1,0);else if(e<=s+o*2+Lr){const h=(e-s-o-Lr)/Fn;t.set(n,s+Fn*Math.cos(h),l-Lr-Fn*Math.sin(h)),i.set(0,Math.cos(h),-Math.sin(h))}else t.set(n,Math.max(-.5,s-(e-s-o*2-Lr)),l-Lr-Fn),i.set(0,0,-1);const u=.088*Math.cos(n*.11),c=(xs(n+.05)-xs(n-.05))*10;i.x=-u*i.z-c*i.y,i.normalize()}function fC(n,e){const t=xs(n.x);if(Math.abs(n.x)>qt||n.y>t+e)return!1;const i=qd(n.x)-Na*Math.max(0,n.y);return n.z<i+e&&n.z>qd(n.x)-Na*t-Fn*2-Lr-e}const Nr=.0625,tn=Math.round(qt*2/Nr)+1,Hi=Math.round(Lo/Nr)+1,rv=[[.6,.58,.54],[.52,.52,.52],[.66,.6,.5],[.56,.5,.44],[.47,.5,.52],[.7,.67,.6],[.58,.49,.41]];class dC{constructor(e){this.relief=new Float32Array(tn*Hi),this.soft=new Float32Array(tn*Hi),this.tint=new Float32Array(tn*Hi*3),this.p=new P,this.q=new P,this.m=new P,this.layStones(e)}layStones(e){const t=xn(e),i=new si(256,6,4,e+1),r=new si(256,14,4,e+2),s=new si(256,5,5,e+3),o=[-.3];for(;o[o.length-1]<Lo+1;)o.push(o[o.length-1]+.62+t()*.62);const a=o.map(()=>{const c=[];let h=-qt-1-t();for(;h<qt+1;){const f=.75+t()*t()*2.3+t()*.35,d=rv[Math.floor(t()*rv.length)],m=.78+t()*.42;c.push({x0:h,x1:h+f,depth:t()*.24,tiltX:(t()-.5)*.24,tiltV:(t()-.5)*.3,split:f<1.25&&t()<.42?.35+t()*.3:0,r:d[0]*m,g:d[1]*m,b:d[2]*m}),h+=f}return c});for(let c=0;c<Hi;c+=1){const h=c*Nr;for(let f=0;f<tn;f+=1){const d=f*Nr-qt,m=d+(i.at(d*.09,h*.09)-.5)*.7,M=h+(i.at(d*.07+.4,h*.07+.3)-.5)*.75;let v=0;for(;v<o.length-2&&o[v+1]<M;)v+=1;const p=a[v];let g=0,_=p.length-1;for(;g<_;){const ae=g+_+1>>1;p[ae].x0<=m?g=ae:_=ae-1}const y=p[g];let E=o[v],w=o[v+1],x=1,S=y.tiltV;if(y.split>0){const ae=Xe(E,w,y.split);M<ae?w=ae:(E=ae,x=.86,S=-S)}const R=Math.min(m-y.x0,y.x1-m),b=Math.min(M-E,w-M),D=.2,H=R<D&&b<D?D-Math.hypot(D-R,D-b):Math.min(R,b),X=Ye((H-.015)/.19,0,1),L=Math.sqrt(1-(1-X)*(1-X)),U=r.at(d*.16,h*.16),k=y.depth+y.tiltX*((m-y.x0)/(y.x1-y.x0)-.5)+S*((M-E)/(w-E)-.5)+(U-.5)*.17;let I=Xe(-.24,k,L),F=Xe(.2,1,Math.pow(X,.7))*x*(.82+U*.36);for(const ae of hC){const Le=Math.pow(Math.abs((d-ae.x)/.95),3)+Math.pow(Math.abs((h-ae.v)/.72),3),Q=1-Kt(.55,1.15,Le);I=Xe(I,-.95+(U-.5)*.12,Q),F=Xe(F,.42,Q)}const N=c*tn+f;this.relief[N]=I;const W=Kt(.72,.8,s.at(d*.11,h*.11))*L*.8,Z=Kt(1.6,0,h)*.35;this.tint[N*3]=Xe(y.r*F,.62,W)*(1-Z),this.tint[N*3+1]=Xe(y.g*F,.5,W)*(1-Z*.85),this.tint[N*3+2]=Xe(y.b*F,.16,W)*(1-Z)}}const l=new Float32Array(tn*Hi),u=4;for(let c=0;c<Hi;c+=1)for(let h=0;h<tn;h+=1){let f=0;for(let d=-u;d<=u;d+=1)f+=this.relief[c*tn+Ye(h+d,0,tn-1)];l[c*tn+h]=f/(u*2+1)}for(let c=0;c<Hi;c+=1)for(let h=0;h<tn;h+=1){let f=0;for(let d=-u;d<=u;d+=1)f+=l[Ye(c+d,0,Hi-1)*tn+h];this.soft[c*tn+h]=f/(u*2+1)}}read(e,t,i){const r=Ye((t+qt)/Nr,0,tn-1.001),s=Ye(i/Nr,0,Hi-1.001),o=Math.floor(r),a=Math.floor(s),l=r-o,u=s-a,c=a*tn+o;return Xe(Xe(e[c],e[c+1],l),Xe(e[c+tn],e[c+tn+1],l),u)}stoneAt(e,t,i,r){this.sample(this.relief,.07,e,t,i,r)}restAt(e,t,i,r){this.sample(this.soft,.16,e,t,i,r)}sample(e,t,i,r,s,o){const{p:a,q:l,m:u}=this;na(i+t,r,a,u),a.addScaledVector(u,this.read(e,i+t,r)),na(i-t,r,l,u),l.addScaledVector(u,this.read(e,i-t,r));const c=a.x-l.x,h=a.y-l.y,f=a.z-l.z;na(i,r+t,a,u),a.addScaledVector(u,this.read(e,i,r+t)),na(i,r-t,l,u),l.addScaledVector(u,this.read(e,i,r-t));const d=a.x-l.x,m=a.y-l.y,M=a.z-l.z;o.set(h*M-f*m,f*d-c*M,c*m-h*d).normalize(),na(i,r,s,u),s.addScaledVector(u,this.read(e,i,r))}build(e,t){const i=new Et,r=e.quality==="low"?.13:.0867,s=[];for(let c=0;c<10.4;c+=r)s.push(c);for(let c=10.4;c<17;c+=.55)s.push(c);const o=8,a=Math.round(qt*2/o/r),l=new P,u=new P;for(let c=0;c<o;c+=1){const h=(a+1)*s.length,f=new Float32Array(h*3),d=new Float32Array(h*3),m=new Float32Array(h*3),M=new Float32Array(h*2),v=new Float32Array(h*2),p=[];let g=0;for(let E=0;E<s.length;E+=1){const w=s[E];for(let x=0;x<=a;x+=1){const S=-qt+(c+x/a)*qt*2/o;this.stoneAt(S,w,l,u),f.set([l.x,l.y,l.z],g*3),d.set([u.x,u.y,u.z],g*3);const R=Ye(Math.round((S+qt)/Nr),0,tn-1),D=(Ye(Math.round(w/Nr),0,Hi-1)*tn+R)*3;if(m.set([this.tint[D],this.tint[D+1],this.tint[D+2]],g*3),M.set([S/2.6,w/2.6],g*2),v.set([(S+qt)/(qt*2),w/Lo],g*2),E<s.length-1&&x<a){const H=g,X=g+1,L=g+a+1,U=L+1;p.push(H,X,U,H,U,L)}g+=1}}const _=new Dt;_.setAttribute("position",new Gt(f,3)),_.setAttribute("normal",new Gt(d,3)),_.setAttribute("color",new Gt(m,3)),_.setAttribute("uv",new Gt(M,2)),_.setAttribute("aField",new Gt(v,2)),_.setIndex(p);const y=new $e(_,t);y.castShadow=!0,y.receiveShadow=!0,i.add(y)}return i}}const Ot=416,In=96,qs=qt*2/Ot,$s=Lo/In;class pC{constructor(){this.cover=new Float32Array(Ot*In),this.lush=new Float32Array(Ot*In),this.fresh=new Float32Array(Ot*In),this.stain=new Float32Array(Ot*In),this.rough=new Float32Array(Ot*In),this.room=new Uint8Array(Ot*In),this.pixels=new Uint8Array(Ot*In*4),this.waves=[],this.cells=1,this.covered=0,this.slow=0,this.upload=0,this.dirty=!0;const e=xn(77);let t=0;for(let i=0;i<In;i+=1)for(let r=0;r<Ot;r+=1){const s=(r+.5)*qs-qt,o=(i+.5)*$s,a=Math.abs(s)<mi+.6&&o<_r(s)+.15;this.room[i*Ot+r]=a?1:0,this.rough[i*Ot+r]=.55+e()*.9,a&&(t+=1)}this.cells=t,this.texture=new lm(this.pixels,Ot,In,Di),this.texture.magFilter=Cn,this.texture.minFilter=Cn,this.texture.needsUpdate=!0}clear(){this.cover.fill(0),this.lush.fill(0),this.fresh.fill(0),this.waves.length=0,this.covered=0,this.dirty=!0}wetStreak(e,t){for(let i=0;i<In;i+=1){const r=(i+.5)*$s;if(r>t)break;const s=Math.sin(r*2.3+e)*.12+Math.sin(r*5.1+e*3)*.05,o=.2+(t-r)*.07;for(let a=0;a<Ot;a+=1){const l=Math.abs((a+.5)*qs-qt-e-s)/o;l<1.4&&(this.stain[i*Ot+a]=Math.max(this.stain[i*Ot+a],Kt(1.4,.5,l)*Kt(t+.05,t-.4,r)))}}this.dirty=!0}at(e,t,i){const r=Math.floor((t+qt)/qs),s=Math.floor(i/$s);return r<0||s<0||r>=Ot||s>=In?0:e[s*Ot+r]}coverAt(e,t){return this.at(this.cover,e,t)}lushAt(e,t){return this.at(this.lush,e,t)}get share(){return this.covered/this.cells}grow(e,t,i,r,s){const o=Ye(Math.floor((e-i+qt)/qs),0,Ot-1),a=Ye(Math.ceil((e+i+qt)/qs),0,Ot-1),l=Ye(Math.floor((t-i)/$s),0,In-1),u=Ye(Math.ceil((t+i)/$s),0,In-1);for(let c=l;c<=u;c+=1)for(let h=o;h<=a;h+=1){const f=c*Ot+h;if(this.room[f]===0)continue;const d=Math.hypot((h+.5)*qs-qt-e,(c+.5)*$s-t)/i;if(d>=1)continue;const m=(1-d*d)*this.rough[f],M=this.cover[f],v=Math.min(1,M+r*m);M<.4&&v>=.4&&(this.covered+=1,this.fresh[f]=1),this.cover[f]=v,this.lush[f]=Math.min(1,this.lush[f]+s*m)}this.dirty=!0}wave(e,t,i,r){this.waves.push({x:e,v:t,reach:i,at:.3,pace:r})}update(e,t){for(let i=this.waves.length-1;i>=0;i-=1){const r=this.waves[i];r.at+=r.pace*e,this.grow(r.x,r.v,Math.min(r.at,r.reach),e*2.6,e*1.1),r.at>r.reach+r.pace*.7&&this.waves.splice(i,1)}if(this.slow+=e,this.slow>.25){const i=this.slow;this.slow=0;const{cover:r,fresh:s,lush:o,room:a,rough:l}=this;for(let u=1;u<In-1;u+=1)for(let c=1;c<Ot-1;c+=1){const h=u*Ot+c;if(a[h]===0)continue;if(s[h]>0&&(s[h]=Math.max(0,s[h]-i*.16),this.dirty=!0),r[h]>=1){t>0&&(o[h]=Math.min(1,o[h]+i*.012*t));continue}const f=Math.max(r[h-1],r[h+1],r[h-Ot],r[h+Ot],r[h]);if(f<.55)continue;const d=r[h];r[h]=Math.min(1,d+i*(.004+.075*t)*l[h]*f),d<.4&&r[h]>=.4&&(this.covered+=1,s[h]=1),this.dirty=!0}}this.upload+=e,this.dirty&&this.upload>.045&&this.send()}send(){this.upload=0,this.dirty=!1;const{pixels:e,cover:t,lush:i,stain:r,fresh:s}=this;for(let o=0;o<t.length;o+=1)e[o*4]=t[o]*255,e[o*4+1]=i[o]*255,e[o*4+2]=r[o]*255,e[o*4+3]=s[o]*255;this.texture.needsUpdate=!0}}const Bo=`float faceDirection = 1.0;
vec3 normal = normalize( vNormal );
vec3 nonPerturbedNormal = normal;`;function mC(n,e){const t=hl(n,11),i=new lt({map:t.map,normalMap:t.normal,normalScale:new Ee(.75,.75),vertexColors:!0,roughness:.93,metalness:0});return i.onBeforeCompile=r=>{r.uniforms.uMoss=e.uMoss,r.uniforms.uGrain=e.uGrain,r.uniforms.uWet=e.uWet,r.vertexShader=`attribute vec2 aField;
varying vec2 vField;
varying float vUp;
uniform sampler2D uMoss;
${r.vertexShader}`.replace("#include <begin_vertex>",`#include <begin_vertex>
      vField = aField;
      vUp = objectNormal.y;
      vec4 seat = texture2D( uMoss, aField );
      transformed += objectNormal * smoothstep( 0.25, 0.9, seat.r ) * ( 0.03 + 0.14 * seat.g );`),r.fragmentShader=`varying vec2 vField;
varying float vUp;
uniform sampler2D uMoss;
uniform sampler2D uGrain;
uniform float uWet;
float mossK;
float wetK;
${r.fragmentShader}`.replace("#include <color_fragment>",`#include <color_fragment>
      vec4 field = texture2D( uMoss, vField );
      vec2 gr = texture2D( uGrain, vField * vec2( 18.0, 4.15 ) ).rg;
      mossK = smoothstep( 0.34, 0.58, field.r * ( 0.5 + gr.r * 0.55 + gr.g * 0.45 ) );
      wetK = max( field.b, uWet * ( 0.35 + 0.65 * smoothstep( -0.1, 0.5, vUp + ( gr.r - 0.5 ) * 0.5 ) ) );
      diffuseColor.rgb *= mix( vec3( 1.0 ), vec3( 0.42, 0.44, 0.43 ), wetK );
      vec3 thin = mix( vec3( 0.11, 0.12, 0.03 ), vec3( 0.26, 0.27, 0.07 ), gr.g );
      vec3 deep = mix( vec3( 0.03, 0.065, 0.012 ), vec3( 0.13, 0.22, 0.035 ), gr.g );
      vec3 green = mix( thin, deep, smoothstep( 0.1, 0.6, field.g ) ) + vec3( 0.1, 0.16, 0.02 ) * field.a;
      diffuseColor.rgb = mix( diffuseColor.rgb, green, mossK );`).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
roughnessFactor = mix( mix( roughnessFactor, 0.3, wetK * 0.85 ), 0.95, mossK );`)},i}function Ty(n,e){const t=xn(e),i=[];for(let r=0;r<n;r+=1){const s=r/n*Math.PI*2+t()*.7,o=r<2?.12:.35+t()*.75,a=.15+t()*.1,l=.017+t()*.009,u=[0,.5,1],c=[],h=[],f=[],d=[];for(const M of u){const v=Math.sin(o*(.5+M*.6))*a*M,p=Math.cos(o*(.5+M*.6))*a*M,g=l*(M===0?.8:M===.5?1:0);for(const _ of M===1?[0]:[-1,1])c.push(Math.cos(s)*v-Math.sin(s)*g*_,p,Math.sin(s)*v+Math.cos(s)*g*_),h.push(Math.cos(s)*.45,1,Math.sin(s)*.45),f.push(M,M,M),d.push(_*.5+.5,M)}const m=new Dt;m.setAttribute("position",new et(c,3)),m.setAttribute("normal",new et(h,3)),m.setAttribute("color",new et(f,3)),m.setAttribute("uv",new et(d,2)),m.setIndex([0,1,3,0,3,2,2,3,4]),i.push(m)}return cl(i)}function gC(n,e,t){const i=new Et,r=[],s=.175,o=Ty(8,5),a=new lt({map:Wt(n,21),vertexColors:!0,roughness:.85,side:rn});a.onBeforeCompile=g=>{g.uniforms.uMoss=t.uMoss,g.uniforms.uTime=t.uTime,g.uniforms.uWet=t.uWet,g.vertexShader=`attribute vec3 aSeat;
varying vec3 vKind;
varying float vTip;
uniform sampler2D uMoss;
uniform float uTime;
uniform float uWet;
${g.vertexShader}`.replace("#include <begin_vertex>",`#include <begin_vertex>
      vec4 seat = texture2D( uMoss, aSeat.xy );
      float up = smoothstep( 0.36, 0.95, seat.r );
      vKind = vec3( seat.g, seat.a, aSeat.z );
      vTip = color.r;
      transformed *= up * ( 0.62 + 0.6 * seat.g + 0.45 * aSeat.z );
      float sway = sin( uTime * 1.4 + aSeat.x * 190.0 + aSeat.y * 40.0 ) * 0.09 + uWet * sin( uTime * 13.0 + aSeat.z * 60.0 ) * 0.06;
      transformed.x += transformed.y * sway;
      transformed.y += smoothstep( 0.25, 0.9, seat.r ) * ( 0.02 + 0.14 * seat.g ) - 0.012;
      if ( up < 0.01 ) transformed = vec3( 0.0, -0.2, 0.0 );`),g.fragmentShader=`varying vec3 vKind;
varying float vTip;
uniform float uWet;
${g.fragmentShader}`.replace("#include <color_fragment>",`
      vec3 dry = mix( vec3( 0.07, 0.075, 0.018 ), vec3( 0.42, 0.42, 0.10 ), vTip );
      vec3 rich = mix( vec3( 0.014, 0.035, 0.007 ), mix( vec3( 0.17, 0.32, 0.045 ), vec3( 0.32, 0.42, 0.07 ), vKind.z ), vTip );
      diffuseColor.rgb *= mix( dry, rich, smoothstep( 0.05, 0.55, vKind.x ) ) + vec3( 0.20, 0.27, 0.03 ) * vKind.y * vTip;
      diffuseColor.rgb *= 1.0 - 0.2 * uWet;`).replace("#include <normal_fragment_begin>",Bo).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
roughnessFactor = mix( roughnessFactor, 0.42, uWet );`)};const l=xn(303),u=10,c=new P,h=new P,f=new P(0,1,0),d=new Vn,m=new Vn,M=new P(1,1,1),v=new ht,p=(mi+.6)*2;for(let g=0;g<u;g+=1){const _=-p/2+g*p/u,y=[];for(let S=0;S<p/u;S+=s)for(let R=.1;R<Lo;R+=s){const b=_+S+l()*s,D=R+l()*s,H=l(),X=l()*6.28;D>_r(b)+.15||(e.stoneAt(b,D,c,h),h.y+=.35,h.normalize(),m.setFromUnitVectors(f,h).multiply(d.setFromAxisAngle(f,X)),y.push({matrix:v.compose(c,m,M).clone(),seat:[(b+qt)/(qt*2),D/Lo,H]}))}for(let S=y.length-1;S>0;S-=1){const R=Math.floor(l()*(S+1)),b=y[S];y[S]=y[R],y[R]=b}const E=o.clone(),w=new gc(new Float32Array(y.length*3),3);E.setAttribute("aSeat",w);const x=new _s(E,a,y.length);y.forEach((S,R)=>{x.setMatrixAt(R,S.matrix),w.setXYZ(R,S.seat[0],S.seat[1],S.seat[2])}),r.push({mesh:x,full:y.length}),x.computeBoundingSphere(),x.receiveShadow=!0,i.add(x)}return{group:i,thin(g){for(const _ of r)_.mesh.count=Math.floor(_.full*g)}}}function vC(n,e){return{uMoss:{value:e.texture},uGrain:{value:uC(n,51)},uTime:{value:0},uWet:{value:0}}}const ia=640,Zh=[16777215,16773622,16169426,16769658,13219583,10471679];function _C(){const n=[];for(let i=0;i<5;i+=1){const r=new bo(.05,9);r.scale(.72,1,1),r.translate(0,.055,0);const s=r.attributes.position;for(let o=0;o<s.count;o+=1)s.setZ(o,s.getY(o)*s.getY(o)*2.6-Math.abs(s.getX(o))*.16);r.rotateX(-Math.PI/2),r.rotateY(i*Math.PI*2/5),n.push(r)}const e=cl(n),t=e.attributes.normal;for(let i=0;i<t.count;i+=1)t.setXYZ(i,e.attributes.position.getX(i)*4,1,e.attributes.position.getZ(i)*4);return e}class xC{constructor(e,t,i,r){this.wall=t,this.field=i,this.group=new Et,this.list=[],this.opens=new gc(new Float32Array(ia),1),this.rand=xn(1),this.normal=new P,this.point=new P,this.turn=new Vn,this.spin=new Vn,this.size=new P,this.up=new P(0,1,0),this.tint=new De,this.opened=0;const s=`
      float bend = sin( uTime * 1.6 + instanceMatrix[3][0] * 2.1 + instanceMatrix[3][1] * 1.3 ) * 0.16;
      transformed.x += bend * transformed.y;`,o=new lt({map:Wt(e,61),roughness:.6,side:rn});o.onBeforeCompile=h=>{h.uniforms.uTime=r.uTime,h.vertexShader=`attribute float aOpen;
uniform float uTime;
${h.vertexShader}`.replace("#include <begin_vertex>",`#include <begin_vertex>
      float far = length( transformed.xz );
      transformed.xz *= mix( 0.22, 1.0, aOpen );
      transformed.y += ( 1.0 - aOpen ) * far * 0.85 + 0.27;
      ${s}`),h.fragmentShader=h.fragmentShader.replace("#include <normal_fragment_begin>",Bo)};const a=h=>{h.uniforms.uTime=r.uTime,h.vertexShader=`uniform float uTime;
${h.vertexShader}`.replace("#include <begin_vertex>",`#include <begin_vertex>
${s}`)},l=new lt({color:15906354,map:Wt(e,62),roughness:.7});l.onBeforeCompile=a;const u=new lt({color:8231484,map:Wt(e,63),roughness:.8});u.onBeforeCompile=a;const c=_C();c.setAttribute("aOpen",this.opens),this.heads=new _s(c,o,ia),this.middles=new _s(new ai(.021,8,6).scale(1,.7,1).translate(0,.277,0),l,ia),this.stems=new _s(new dr(.005,.008,.27,4,3,!0).translate(0,.135,0),u,ia);for(const h of[this.heads,this.middles,this.stems])h.frustumCulled=!1,h.receiveShadow=!0,h.count=0,this.group.add(h);this.heads.castShadow=!0,this.heads.setColorAt(0,this.tint.set(16777215))}clear(e){this.list.length=0,this.opened=0,this.rand=xn(e);for(const t of[this.heads,this.middles,this.stems])t.count=0}get buds(){return this.list.length-this.opened}get total(){return this.list.length}place(e){return this.list.length>0?this.list[e%this.list.length].at:null}bud(e,t,i,r){let s=0;for(let o=0;o<r*9&&s<r&&this.list.length<ia;o+=1){const a=this.rand()*Math.PI*2,l=Math.sqrt(this.rand())*i,u=e+Math.cos(a)*l,c=t+Math.sin(a)*l;if(this.field.coverAt(u,c)<.5||this.list.some(v=>Math.hypot(v.x-u,v.v-c)<.2))continue;this.wall.stoneAt(u,c,this.point,this.normal),this.normal.y+=.75,this.normal.normalize(),this.turn.setFromUnitVectors(this.up,this.normal).multiply(this.spin.setFromAxisAngle(this.up,this.rand()*6.28));const h=.85+this.rand()*.75,f=this.list.length,d={x:u,v:c,open:0,opening:!1,wait:this.rand()*1.4+s*.07,size:.001,matrix:new ht,at:this.point.clone().addScaledVector(this.normal,.32*h)};d.matrix.compose(this.point,this.turn,this.size.setScalar(h));const m=Math.sin(u*1.3)+Math.sin(c*2.1+u*.4),M=Math.floor(((m+2)/4*Zh.length+this.rand()*1.2)%Zh.length);this.heads.setColorAt(f,this.tint.set(Zh[M])),this.heads.instanceColor&&(this.heads.instanceColor.needsUpdate=!0),this.list.push(d),s+=1}return s}update(e,t){let i=0;const r=new ht,s=new P;this.list.forEach((o,a)=>{if(t&&!o.opening&&(o.wait-=e,o.wait<=0&&(o.opening=!0,this.opened+=1,i+=1)),o.size>.999&&(o.open>.999||!o.opening)&&a<this.heads.count)return;o.size+=(1-o.size)*yt(3.2,e),1-o.size<.001&&(o.size=1),o.opening&&(o.open+=(1-o.open)*yt(2.2,e),1-o.open<.001&&(o.open=1)),this.opens.setX(a,o.open);const u=o.size*(.62+.38*o.open);r.copy(o.matrix).scale(s.set(u,u,u)),this.heads.setMatrixAt(a,r),this.middles.setMatrixAt(a,r),this.stems.setMatrixAt(a,r),this.opens.needsUpdate=!0;for(const c of[this.heads,this.middles,this.stems])c.instanceMatrix.needsUpdate=!0});for(const o of[this.heads,this.middles,this.stems])o.count=this.list.length;return i}}const Da=new si(128,5,4,900);function rr(n,e){const t=e<0?-e-4:e-9,i=Kt(0,60,t);return(Da.at(n*.012,e*.012)-.42)*17*i+(Da.at(n*.09,e*.09)-.5)*.3*Kt(-4,6,t)-(e>0?0:.02)}function hs(n,e,t,i){const r=new _s(n,e,Math.max(1,t.length));return t.forEach((s,o)=>r.setMatrixAt(o,s)),r.count=t.length,r.computeBoundingSphere(),r.castShadow=i,r.receiveShadow=!0,r}function Jh(n,e,t,i=!0){n.onBeforeCompile=r=>{r.uniforms.uTime=e.uTime,r.vertexShader=`uniform float uTime;
${r.vertexShader}`.replace("#include <begin_vertex>",`#include <begin_vertex>
      float gust = sin( uTime * 1.3 + instanceMatrix[3][0] * 0.45 + instanceMatrix[3][2] * 0.3 ) + 0.4 * sin( uTime * 3.1 + instanceMatrix[3][0] );
      transformed.x += gust * ${t.toFixed(3)} * position.y;
      transformed.z += gust * ${(t*.5).toFixed(3)} * position.y;`),i&&(r.fragmentShader=r.fragmentShader.replace("#include <normal_fragment_begin>",Bo))}}function Qh(n,e,t,i){const r=xn(t),s=new Et,o=Sy(n,t);o.map.repeat.set(2,5),o.normal.repeat.set(2,5);const a=new lt({map:o.map,normalMap:o.normal,roughness:.95}),l=[],u=[],c=(y,E,w,x,S)=>{const R=y.clone().addScaledVector(E,w*.5).add(new P((r()-.5)*w*.2,0,(r()-.5)*w*.2)),b=y.clone().addScaledVector(E,w),D=new _l(new xc([y,R,b]),7,1,8),H=D.attributes.position,X=new xc([y,R,b]),L=new P,U=new P;for(let I=0;I<=7;I+=1){X.getPointAt(I/7,L);const F=x*Xe(1,.6,I/7)*(S===0?1+.6*Math.pow(1-I/7,4):1);for(let N=0;N<=8;N+=1)U.fromBufferAttribute(H,I*9+N).sub(L).multiplyScalar(F).add(L),H.setXYZ(I*9+N,U.x,U.y,U.z)}if(l.push(D),S>=3){u.push(b);return}S===2&&u.push(b);const k=S===0?5:3;for(let I=0;I<k;I+=1){const F=I/k*Math.PI*2+r()*1.2,N=S===0?.75:.7,W=E.clone().multiplyScalar(.75).add(new P(Math.cos(F)*N,.18+r()*.25,Math.sin(F)*N)).normalize();c(b,W,w*(.52+r()*.2),x*.52,S+1)}};c(new P(0,-.3,0),new P(.05,1,.02).normalize(),i*.42,i*.042,0);const h=new $e(cl(l),a);h.castShadow=!0,h.receiveShadow=!0,s.add(h);const f=new Yi(1,1),d=new P(0,i*.72,0),m=new lt({map:cC(n,t+1),alphaTest:.4,side:rn,roughness:.8});m.onBeforeCompile=y=>{y.uniforms.uTime=e.uTime,y.vertexShader=`uniform float uTime;
${y.vertexShader}`.replace("#include <beginnormal_vertex>",`vec3 objectNormal = normalize( inverse( mat3( instanceMatrix ) ) * normalize( instanceMatrix[3].xyz - vec3( ${d.x.toFixed(1)}, ${(d.y-i*.15).toFixed(1)}, ${d.z.toFixed(1)} ) ) );`).replace("#include <begin_vertex>",`#include <begin_vertex>
  transformed.x += sin( uTime * 1.6 + instanceMatrix[3][0] * 1.7 + instanceMatrix[3][1] ) * 0.05;`),y.fragmentShader=y.fragmentShader.replace("#include <normal_fragment_begin>",Bo)};const M=[],v=new Vn,p=new xi,g=new P,_=n.quality==="low"?5:9;for(const y of u)for(let E=0;E<_;E+=1){const w=new P(r()-.5,(r()-.5)*.7,r()-.5).multiplyScalar(i*.21).add(y);M.push(new ht().compose(w,v.setFromEuler(p.set(r()*6,r()*6,r()*6)),g.setScalar(i*(.085+r()*.06))))}return s.add(hs(f,m,M,!0)),s}function yC(n,e){const t=new Et,i=xn(404),r=[],s=te=>(r.push({mesh:te,full:te.count}),te),o=new ht,a=new Vn,l=new xi,u=new P,c=new P,h=(te,we,Ie,Ve,z,tt,qe,Qe=0)=>o.compose(u.set(te,we,Ie),a.setFromEuler(l.set(Qe,Ve,Qe*.4)),c.set(z,tt,qe)).clone(),f=iv(n,41);f.map.repeat.set(70,70),f.normal.repeat.set(70,70);const d=new Yi(2,2,110,110).rotateX(-Math.PI/2),m=d.attributes.position;for(let te=0;te<m.count;te+=1){const we=Math.sign(m.getX(te))*Math.pow(Math.abs(m.getX(te)),2)*210,Ie=Math.sign(m.getZ(te))*Math.pow(Math.abs(m.getZ(te)),2)*210;m.setXYZ(te,we,rr(we,Ie),Ie),d.attributes.uv.setXY(te,we/420,Ie/420)}d.computeVertexNormals();const M=new $e(d,new lt({map:f.map,normalMap:f.normal,roughness:.96}));M.receiveShadow=!0,t.add(M);const v=(te,we,Ie,Ve)=>{const z=new Yi(te,we,1,2).translate(0,we/2,0),tt=z.attributes.position;for(let ue=0;ue<tt.count;ue+=1){const st=tt.getY(ue)/we;tt.setXYZ(ue,tt.getX(ue)*(1-st*.92),tt.getY(ue),st*st*Ve)}const qe=z.attributes.normal;for(let ue=0;ue<qe.count;ue+=1)qe.setXYZ(ue,0,1,.25);const Qe=new Float32Array(tt.count*3);for(let ue=0;ue<tt.count;ue+=1){const st=tt.getY(ue)/we;Qe.set([.28+st*.72,.34+st*.66,.2+st*.5],ue*3)}return z.setAttribute("color",new Gt(Qe,3)),z.rotateY(Ie).translate(Math.cos(Ie*3)*.05,0,Math.sin(Ie*3)*.05)},p=cl([0,1,2,3,4,5].map(te=>v(.055,.32+te%3*.1,te*.9,.08+te%4*.05))),g=new lt({color:10931288,map:Wt(n,42),vertexColors:!0,roughness:.9,side:rn});Jh(g,e,.09);const _=[],y=[];for(let te=0;te<5400;te+=1){const we=(i()*2-1)*34,Ie=.7+Math.pow(i(),.8)*15,Ve=Kt(1.9,1.2,Math.abs(Ie-7.2-Math.sin(we*.2)*.5));if(i()<Ve*.96)continue;const z=Ie<1.5?.62:.8+i()*.5;_.push(h(we,rr(we,Ie)-.02,Ie,i()*6.3,z,z*(.7+i()*.6),z))}for(let te=0;te<5600;te+=1){const we=(i()*2-1)*46,Ie=-4-Math.pow(i(),1.4)*42,Ve=1.3+i()*1.4;y.push(h(we,rr(we,Ie)-.04,Ie,i()*6.3,Ve,Ve*(.9+i()*.9),Ve))}t.add(s(hs(p,g,_,!1)),s(hs(p,g,y,!1)));const E=cl([0,1,2,3,4].map(te=>new bo(.07,6).scale(.6,1,1).translate(0,.07,0).rotateX(-1.2).rotateY(te*1.2566).translate(0,.95,0)));for(const[te,we]of[[16643818,520],[15245628,260],[12741262,260]]){const Ie=[];for(let z=0;z<we;z+=1){const tt=(i()*2-1)*40,qe=-4.5-Math.pow(i(),1.3)*34,Qe=tt+Math.sin(qe+tt)*2,ue=.9+i()*.7;Ie.push(h(Qe,rr(Qe,qe),qe,i()*6,ue,ue,ue,(i()-.5)*.3))}const Ve=new lt({color:te,map:Wt(n,43),roughness:.7,side:rn});Jh(Ve,e,.06),t.add(s(hs(E,Ve,Ie,!1)))}const w=new Yi(.42,1.5,2,9).translate(0,.75,0),x=w.attributes.position;for(let te=0;te<x.count;te+=1){const we=x.getY(te)/1.5;x.setXYZ(te,x.getX(te),Math.sin(we*2.1)*.82,(1-Math.cos(we*2.1))*.68-Math.abs(x.getX(te))*.25)}for(let te=0;te<x.count;te+=1)w.attributes.normal.setXYZ(te,x.getX(te)*.6,1,.35);const S=new lt({map:Ey(n),alphaTest:.42,side:rn,roughness:.85});Jh(S,e,.05);const R=[],b=[[-22.8,1.5,1.15],[-20.7,1.35,.7],[-12.6,1.2,.62],[-4,1.35,.7],[.9,1.3,.55],[7,1.6,.78],[11.6,1.7,.6],[16.4,1.8,.7],[22.6,1.8,1.1],[24.4,2.2,1.2]];for(let te=0;te<16;te+=1)b.push([(i()*2-1)*30,10.5+i()*7,1+i()*.6]);for(let te=0;te<22;te+=1)b.push([(i()*2-1)*26,-4.6-i()*9,1+i()*.6]);for(const[te,we,Ie]of b)for(let Ve=0;Ve<11;Ve+=1)R.push(h(te,rr(te,we)-.03,we,Ve/11*6.283+i()*.4,Ie,Ie*(.8+i()*.45),Ie));t.add(hs(w,S,R,!0));const D=hl(n,44),H=new Hc(.5,2),X=new lt({color:10722960,map:D.map,normalMap:D.normal,roughness:.9}),L=[];for(let te=0;te<74;te+=1){const we=-34+te*.92+i()*.3;L.push(h(we,-.04,7.2+Math.sin(we*.2)*.5+(i()-.5)*1.3,i()*6,1+i()*.6,.18,.8+i()*.5))}for(let te=0;te<30;te+=1){const we=te%3===0?-1:1,Ie=.45+i()*.95;L.push(h(9.5+(i()-.5)*6.4,Ie*.12,we>0?1.2+i()*2.2:-4-i()*2.4,i()*6,Ie,Ie*.62,Ie*.8,i()*.5))}t.add(hs(H,X,L,!0));const U=new bo(1,48).rotateX(-Math.PI/2),k=U.attributes.position;for(let te=1;te<k.count;te+=1){const we=Math.atan2(k.getZ(te),k.getX(te)),Ie=1+Math.sin(we*3+1)*.16+Math.sin(we*5)*.08;k.setXYZ(te,k.getX(te)*Ie*2.6,0,k.getZ(te)*Ie*1.1)}const I=new lt({color:2765110,map:Wt(n,45),normalMap:f.normal,normalScale:new Ee(.05,.05),roughness:.05,metalness:.55,envMapIntensity:2.4});for(const[te,we,Ie]of[[-7,7.3,1],[6.5,6.6,.7],[17,7.8,1.2]]){const Ve=new $e(U,I);Ve.position.set(te,.065,we),Ve.scale.setScalar(Ie),Ve.receiveShadow=!0,t.add(Ve)}const F=new Xi(2.3,7.6,3.5,6,14,6),N=F.attributes.position;for(let te=0;te<N.count;te+=1){const we=Da.at(N.getX(te)*.31+N.getY(te)*.07,N.getZ(te)*.27+N.getY(te)*.13)-.5;N.setXYZ(te,N.getX(te)+we*.42,N.getY(te)+3.6,N.getZ(te)+we*.42)}F.computeVertexNormals();const W=hl(n,46);W.map.repeat.set(1.4,3),W.normal.repeat.set(1.4,3);const Z=new lt({color:9406586,map:W.map,normalMap:W.normal,roughness:.92}),ae=new lt({color:11051668,map:W.map,normalMap:W.normal,roughness:.9});for(const te of[-1,1]){const we=new $e(F,Z);we.position.set(te*(qt+.6),0,te*.35-1.5);const Ie=new $e(new dr(1.1,2.1,.7,4,2).rotateY(Math.PI/4),ae);Ie.position.set(we.position.x,7.75,we.position.z);for(const Ve of[we,Ie])Ve.castShadow=!0,Ve.receiveShadow=!0,t.add(Ve)}const Le=Qh(n,e,7,15);Le.position.set(-23,0,7.5);const Q=Qh(n,e,17,11);Q.position.set(25,0,-8);const he=Qh(n,e,23,13);he.position.set(-9,rr(-9,-21),-21),t.add(Le,Q,he);const xe=new mm(1,n.quality==="high"?2:1),de=xe.attributes.position;for(let te=0;te<de.count;te+=1){const we=.78+Da.at(de.getX(te)*.7+.3*de.getZ(te),de.getY(te)*.7+.2)*.42;de.setXYZ(te,de.getX(te)*we,de.getY(te)*we,de.getZ(te)*we)}xe.computeVertexNormals();const pe=xe.attributes.normal;for(let te=0;te<pe.count;te+=1){const we=Math.hypot(pe.getX(te),pe.getY(te)+.7,pe.getZ(te))||1;pe.setXYZ(te,pe.getX(te)/we,(pe.getY(te)+.7)/we,pe.getZ(te)/we)}const Ne=iv(n,47);Ne.map.repeat.set(5,4),Ne.normal.repeat.set(5,4);const gt=new lt({color:11064424,map:Ne.map,normalMap:Ne.normal,normalScale:new Ee(2,2),roughness:.95}),ze=[],it=(te,we,Ie,Ve,z,tt)=>{for(let qe=0;qe<z;qe+=1){const Qe=(qe+i()*.6)/z,ue=Xe(te,Ie,Qe),st=Xe(we,Ve,Qe),be=tt*(.8+i()*.7);ze.push(h(ue,rr(ue,st)+be*.35,st,i()*6,be,be*(.75+i()*.6),be));for(let We=0;We<3;We+=1){const C=be*(.35+i()*.3);ze.push(h(ue+(i()-.5)*be*2,rr(ue,st)+be*(.7+i()*.5),st+(i()-.5)*be,i()*6,C,C,C))}}};it(-62,-46,-6,-52,30,2.4),it(4,-54,70,-44,34,2.4),it(-90,-96,100,-104,44,4.6),it(-60,30,60,34,34,3.4),it(-52,26,-50,-40,18,3),it(54,26,52,-40,18,3),t.add(hs(xe,gt,ze,!1));for(const[te,we,Ie,Ve]of[[150,26,8229992,1],[205,44,8558240,2]]){const z=new Yi(720,1,90,4),tt=z.attributes.position;for(let Qe=0;Qe<tt.count;Qe+=1){const ue=tt.getY(Qe)+.5,st=tt.getX(Qe),be=we*(.35+.9*Da.at(st*.0021+Ve*.37,Ve*.21));tt.setXYZ(Qe,st,ue*be-6,-te-ue*34)}z.computeVertexNormals();const qe=new $e(z,new lt({color:Ie,map:Ne.map,roughness:1}));t.add(qe)}const Ke=new Et,Je=new lt({color:15919314,map:D.map,normalMap:D.normal,roughness:.95}),At=new lt({color:10255436,map:Ne.map,normalMap:Ne.normal,roughness:1}),bt=new lt({color:2762272,map:Wt(n,48),emissive:16757850,emissiveIntensity:0,roughness:.3}),rt=new $e(new Xi(9,4,5.4).translate(0,2,0),Je),vt=new $e(new dr(.1,4.1,3.4,4,1).rotateY(Math.PI/4).scale(1.75,1,1.08).translate(0,5.6,0),At),un=new $e(new Xi(1,3,1).translate(3,6.4,0),Je);Ke.add(rt,vt,un);for(const te of[-2.6,.4,2.8])Ke.add(new $e(new Xi(1,1.2,.2).translate(te,2.2,2.75),bt));return Ke.position.set(21,rr(21,-62)-.2,-62),Ke.rotation.y=-.25,t.add(Ke),{group:t,thin(te){for(const we of r)we.mesh.count=Math.floor(we.full*te)},update(te,we){bt.emissiveIntensity=te*5,I.roughness=.05+we*.14,S.roughness=.85-we*.45}}}class MC{constructor(e,t){this.wall=t,this.group=new Et,this.at=new P,this.normal=new P(0,0,1),this.body=new Et,this.stalks=[],this.beads=[],this.light=new tE(14286746,0,5,1.6),this.aim=new P,this.spot=new P,this.turn=new Vn,this.up=new P(0,1,0),this.leanX=0,this.leanV=0,this.swell=0,this.clock=0;const i=xn(8),r=new lt({color:3363610,map:Wt(e,4),roughness:.95}),s=new $e(new ai(.33,24,12,0,Math.PI*2,0,Math.PI/2),r);s.scale.y=.62,s.castShadow=!0,this.body.add(s);const o=new lt({map:Wt(e,5),vertexColors:!0,roughness:.7,side:rn,emissive:5008400,emissiveIntensity:.55});o.onBeforeCompile=v=>{v.fragmentShader=v.fragmentShader.replace("#include <color_fragment>","diffuseColor.rgb *= mix( vec3( 0.05, 0.11, 0.015 ), vec3( 0.72, 0.92, 0.16 ), vColor.r );").replace("#include <normal_fragment_begin>",Bo)};const a=150,l=new _s(Ty(8,6),o,a),u=new ht,c=new P,h=new P;for(let v=0;v<a;v+=1){const p=1-v/a*.98,g=v*2.39996,_=Math.sqrt(1-p*p);c.set(Math.cos(g)*_,p,Math.sin(g)*_),this.spot.set(c.x*.33,c.y*.33*.62,c.z*.33),h.setScalar(.75+i()*.45),this.turn.setFromUnitVectors(this.up,c),l.setMatrixAt(v,u.compose(this.spot,this.turn,h))}l.castShadow=!0,l.receiveShadow=!0,this.body.add(l);const f=new lt({color:11030572,map:Wt(e,6),roughness:.6}),d=new lt({color:13666874,map:Wt(e,7),roughness:.45}),m=new vl(.026,.055,4,8);for(let v=0;v<9;v+=1){const p=new Et,g=v*2.4,_=.05+v/9*.17,y=.38+i()*.24,E=new pm(new P,new P(0,y*.7,0),new P(Math.cos(g)*.1,y,Math.sin(g)*.1)),w=new $e(new _l(E,6,.008,5),f);w.castShadow=!0;const x=new $e(m,d);x.position.set(Math.cos(g)*.115,y+.02,Math.sin(g)*.115),x.rotation.set(Math.sin(g)*.7,0,-Math.cos(g)*.7),x.castShadow=!0,p.add(w,x),p.position.set(Math.cos(g)*_,.17,Math.sin(g)*_),this.stalks.push(p),this.body.add(p)}const M=Mm(e,9);for(let v=0;v<8;v+=1){const p=new $e(new ai(.06,14,10),M),g=v*2.4+.8,_=.12+v/8*.24;p.position.set(Math.cos(g)*_,.31-_*.42,Math.sin(g)*_),this.beads.push(p),this.body.add(p)}this.light.position.y=.9,this.group.add(this.body,this.light)}place(e,t){this.wall.restAt(e,t,this.at,this.normal),this.leanX=0,this.leanV=0,this.swell=0}update(e,t,i){this.clock+=e,this.wall.restAt(t.x,t.v,this.spot,this.aim),this.at.lerp(this.spot,yt(14,e)),this.normal.lerp(this.aim,yt(6,e)).normalize(),this.group.position.copy(this.at).addScaledVector(this.normal,.05),this.turn.setFromUnitVectors(this.up,this.normal),this.group.quaternion.copy(this.turn),this.leanX=Xe(this.leanX,Ye(t.vx*.2,-.5,.5),yt(5,e)),this.leanV=Xe(this.leanV,Ye(t.vv*.2,-.5,.5),yt(5,e)),this.swell=Xe(this.swell,t.tending,yt(6,e));const r=Math.hypot(t.vx,t.vv),s=t.calm?0:Math.sin(this.clock*(1.6+r*2.2))*(.02+r*.018)+this.swell*Math.sin(this.clock*7)*.035,o=(.92+t.water*.16+this.swell*.16)*(1+s);this.body.scale.set(o*1.12+Math.abs(this.leanX)*.22,(.95+t.water*.12+this.swell*.1)*(1-s)*1.12,o*1.12+Math.abs(this.leanV)*.22),this.stalks.forEach((a,l)=>{const u=t.calm?0:Math.sin(this.clock*1.9+l*1.7)*.06+t.rain*Math.sin(this.clock*11+l*2.3)*.05;a.rotation.z=this.leanX*1.1+u,a.rotation.x=this.leanV*1.1+u*.6}),this.beads.forEach((a,l)=>{const u=Ye(t.water*8-l,0,1),c=Xe(a.scale.x,Math.max(.001,u*(.75+l%3*.2)),yt(8,e));a.scale.setScalar(c),a.visible=c>.03}),this.light.intensity=i*2.6}}function SC(n,e){const t=new Et,i=new lt({color:13211711,map:Wt(n,91),metalness:.85,roughness:.32}),r=hl(n,92),s=new lt({color:13088150,map:r.map,normalMap:r.normal,roughness:.7}),o=new lt({color:3112878,map:Wt(n,93),roughness:.08,envMapIntensity:2.4}),a=new lt({color:10119732,map:Wt(n,94),roughness:.45}),l=new lt({color:7164980,map:r.map,normalMap:r.normal,roughness:.95}),u=new lt({color:9329468,map:r.map,normalMap:r.normal,metalness:.5,roughness:.65}),c=new Et;for(let E=0;E<46;E+=1){const w=E/46,x=w*Math.PI*2*2.6,S=.36*Math.exp(-w*1.9),R=new $e(new ai(.115*Math.exp(-w*1.7),8,6),s);R.position.set(Math.cos(x)*S,.03,Math.sin(x)*S),R.scale.set(1.15,.8,.5),R.rotation.y=-x+Math.PI/2,c.add(R)}const h=new Et;h.add(new $e(new dr(.2,.2,.04,28),i),new $e(new La(.19,.03,8,28).rotateX(Math.PI/2),i));for(const[E,w]of[[.05,.05],[-.05,.05],[.05,-.05],[-.05,-.05]])h.add(new $e(new dr(.02,.02,.05,8).translate(E,.003,w),l));h.rotation.x=.2;const f=new Et;f.add(new $e(new La(.1,.075,14,26).rotateX(.9),o));const d=new Et,m=new $e(new vl(.1,.09,6,14),a),M=new $e(new ai(.13,16,8,0,Math.PI*2,0,Math.PI/2),l);M.position.y=.05,d.add(m,M),d.rotation.set(1.2,0,.4);const v=new Et;v.add(new $e(new La(.13,.03,8,22).rotateX(Math.PI/2),u),new $e(new dr(.028,.028,.5,8).rotateZ(Math.PI/2).translate(.37,0,0),u));for(const E of[.5,.58])v.add(new $e(new Xi(.045,.03,.13).translate(E,0,.07),u));const p=[],g=new P(0,1,0),_=new P,y=(E,w,x,S,R,b,D)=>{const H=new P;e.restAt(w,x,H,_);const X=new Et;X.add(E),X.position.copy(H).addScaledVector(_,S),X.quaternion.setFromUnitVectors(g,_),X.scale.setScalar(R),X.traverse(L=>{L.castShadow=!0,L.receiveShadow=!0}),t.add(X),p.push({place:{x:w,v:x},name:b,line:D,at:X.position,piece:X,found:!1,shine:0})};return y(c,-11.9,5,.02,1.15,"Ammonite","An ammonite, older than the hill the wall was cut from."),y(h,-4.4,_r(-4.4)-.9,.1,1,"Brass button","A brass button, off the coat of whoever built this."),y(f,4.6,_r(4.6)-1.2,.13,1.1,"Blue bead","A blue glass bead. A magpie must have left it here."),y(d,11.6,.95,.16,1.2,"Acorn","An acorn, tucked away and forgotten."),y(v,21.3,2.2,.08,1.15,"Old key","A rusted key. Its door is long gone."),{group:t,list:p}}class wC{constructor(e,t){this.flowers=t,this.group=new Et,this.each=[];const i=new ty;i.moveTo(0,-.02),i.bezierCurveTo(.05,.16,.2,.2,.19,.07),i.bezierCurveTo(.19,0,.1,0,.1,-.02),i.bezierCurveTo(.17,-.06,.12,-.18,.05,-.13),i.bezierCurveTo(.02,-.1,0,-.06,0,-.02);const r=new gm(i,6).rotateX(-Math.PI/2),s=r.clone().scale(-1,1,1),o=xn(66),a=new lt({color:2826523,map:Wt(e,95),roughness:.8});for(let l=0;l<6;l+=1){const u=new lt({color:[16049824,15921384,8366556][l%3],map:Wt(e,96),roughness:.7,side:rn}),c=new Et,h=new $e(s,u),f=new $e(r,u);h.castShadow=!0,f.castShadow=!0,c.add(new $e(new vl(.01,.12,3,6).rotateX(Math.PI/2),a),h,f);const d=new P((o()*2-1)*16,4+o()*4,2+o()*3);c.position.copy(d),this.group.add(c),this.each.push({body:c,left:h,right:f,goal:d.clone(),wait:o()*4,phase:o()*6,home:d,here:0})}}update(e,t,i,r){this.each.forEach((s,o)=>{const a=i>.5&&(o<2||this.flowers.opened>o*6)?1:0;if(s.here=Xe(s.here,a,yt(.8,e)),s.body.visible=s.here>.03,!s.body.visible)return;s.body.scale.setScalar(s.here),s.wait-=e;const l=s.body.position,u=l.distanceTo(s.goal);if(s.wait<0){s.wait=4+Math.random()*5;const d=this.flowers.opened>0&&Math.random()<.8?this.flowers.place(Math.floor(Math.random()*this.flowers.total)):null;d?s.goal.copy(d):s.goal.set(r.x+(Math.random()-.5)*9,Ye(r.y+(Math.random()-.3)*3,1,9),r.z+.8+Math.random()*2)}const c=u<.12,h=Math.min(1.7,u*1.4+.1);if(!c){const d=(s.goal.x-l.x)/u,m=(s.goal.y-l.y)/u,M=(s.goal.z-l.z)/u,v=Math.min(1,u)*.9;l.x+=(d*h+Math.sin(t*3.1+s.phase)*v)*e,l.y+=(m*h+Math.sin(t*5.3+s.phase*2)*v)*e,l.z+=(M*h+Math.cos(t*2.7+s.phase)*v*.6)*e,l.z=Math.max(l.z,l.y<6.8?.6-l.y*.04:-3),s.body.rotation.y=Math.atan2(-d,-M)}const f=c?.9+Math.sin(t*1.6+s.phase)*.5:Math.sin(t*21+s.phase)*1.05+.2;s.left.rotation.z=-f,s.right.rotation.z=f})}}class EC{constructor(e){this.seed=[];const t=e.quality==="low"?40:90,i=xn(5);this.pos=new Gt(new Float32Array(t*3),3),this.col=new Gt(new Float32Array(t*3),3);for(let s=0;s<t;s+=1)this.seed.push((i()*2-1)*25,.5+i()*7.5,i()<.7?1.2+i()*6:-4-i()*12,i()*6.28);const r=new Dt;r.setAttribute("position",this.pos),r.setAttribute("color",this.col),this.points=new qx(r,new cm({map:wy(e),size:.22,vertexColors:!0,transparent:!0,depthWrite:!1,blending:Ja})),this.points.frustumCulled=!1}update(e,t){if(this.points.visible=t>.02,!!this.points.visible){for(let i=0;i<this.pos.count;i+=1){const r=this.seed[i*4],s=this.seed[i*4+1],o=this.seed[i*4+2],a=this.seed[i*4+3];this.pos.setXYZ(i,r+Math.sin(e*.31+a)*1.2,s+Math.sin(e*.47+a*2)*.6,o+Math.cos(e*.27+a)*.8);const l=Math.pow(Math.max(0,Math.sin(e*.9+a*3)),2)*t*1.7;this.col.setXYZ(i,l,l*.92,l*.36)}this.pos.needsUpdate=!0,this.col.needsUpdate=!0}}}const os=new P;function sv(n){var e;(e=n.getContext("2d"))==null||e.clearRect(0,0,n.width,n.height)}function TC(n,e,t){const{free:i,shape:r}=e,s=r==="wide",o=s?Math.min(260,e.width*.24):Math.min(200,(i.right-i.left)*.5),a=s?e.width/2:(i.left+i.right)/2,l=s?20:11;let u=(s?e.inset.top+18:i.top+10)+l+6;const c=e.objective;s&&c&&c.right>a-o/2-16&&(u=Math.max(u,c.bottom+14+l));const h=M=>[a-o/2+M*o,u-Math.sin(Math.PI*M)*l],f=(M,v,p,g)=>{n.strokeStyle=p,n.lineWidth=g,n.beginPath();for(let _=0;_<=24;_+=1){const[y,E]=h(M+(v-M)*_/24);_===0?n.moveTo(y,E):n.lineTo(y,E)}n.stroke()};n.lineCap="round",f(0,1,"rgba(12, 20, 10, 0.45)",6),f(0,1,"rgba(244, 240, 220, 0.55)",2);for(const M of t.showers)f(M.from,M.to,"rgba(150, 205, 240, 0.95)",4);t.t>.004&&f(0,t.t,"rgba(255, 224, 150, 0.95)",2);const[d,m]=h(Ye(t.t,0,1));return n.fillStyle="rgba(12, 20, 10, 0.55)",n.beginPath(),n.arc(d,m,8.5,0,7),n.fill(),n.fillStyle=t.t>.9?"#ffb27a":"#ffe39a",n.beginPath(),n.arc(d,m,6,0,7),n.fill(),u+10}function AC(n,e,t,i,r,s){if(n.save(),n.translate(t,i),n.fillStyle="rgba(14, 24, 12, 0.72)",n.strokeStyle=r?"#d8f08a":"rgba(236, 240, 220, 0.75)",n.lineWidth=2,n.beginPath(),n.arc(0,0,15,0,7),n.fill(),n.stroke(),s!==null&&(n.save(),n.rotate(s),n.fillStyle=r?"#d8f08a":"rgba(236, 240, 220, 0.9)",n.beginPath(),n.moveTo(25,0),n.lineTo(18,-6),n.lineTo(18,6),n.closePath(),n.fill(),n.restore()),e==="drip")n.fillStyle="#a9dcf5",n.beginPath(),n.moveTo(0,-9),n.bezierCurveTo(2,-4,6,-1,6,3),n.arc(0,3,6,0,Math.PI),n.bezierCurveTo(-6,-1,-2,-4,0,-9),n.fill();else{n.strokeStyle="#f0c98c",n.lineWidth=2,n.lineCap="round",n.beginPath();for(let o=0;o<=30;o+=1){const a=o*.36,l=6.5*(1-o/34),u=-1+Math.cos(a)*l,c=-1+Math.sin(a)*l;o===0?n.moveTo(u,c):n.lineTo(u,c)}n.moveTo(-8,7),n.lineTo(7,7),n.lineTo(9,2),n.stroke()}n.restore()}function bC(n,e,t){const i=n.getContext("2d");if(!i)return;const r=n.width,s=n.height;i.clearRect(0,0,r,s);const o=e.free;if(o.bottom-o.top<60||o.right-o.left<80)return;const a=TC(i,e,t),l=32,u=o.left+l,c=o.right-l,h=Math.max(o.top,a)+l,f=o.bottom-l;if(c<=u||f<=h)return;const d=[];for(const m of t.signs){os.copy(m.at).project(t.camera);const M=os.z>1;let v=r/2+os.x*(r/2)*(M?-1:1),p=s/2-os.y*(s/2)*(M?-1:1);const g=!M&&v>u&&v<c&&p>h&&p<f;let _=null;if(g)!t.calm&&m.strong&&(p+=Math.sin(t.time*2.4)*3);else{const y=v,E=p;v=M?v>r/2?c:u:Ye(v,u,c),p=Ye(p,h,f),_=Math.atan2(E-p,y-v)}for(let y=0;y<d.length;y+=2)Math.hypot(d[y]-v,d[y+1]-p)<44&&(p=d[y+1]+(d[y+1]+46<f?46:-46));d.push(v,p),AC(i,m.kind,v,p,m.strong,_)}if(t.ring){os.copy(t.ring.at).project(t.camera);const m=Ye(r/2+os.x*(r/2),u,c),M=Ye(s/2-os.y*(s/2),h,f);i.lineCap="round",i.strokeStyle="rgba(14, 24, 12, 0.6)",i.lineWidth=8,i.beginPath(),i.arc(m,M,34,0,7),i.stroke(),i.strokeStyle="#d8f08a",i.lineWidth=4,i.beginPath(),i.arc(m,M,34,-Math.PI/2,-Math.PI/2+Ye(t.ring.fill,.01,1)*Math.PI*2),i.stroke()}}const as=(n,e,t,i,r,s,o,a)=>({t:n,power:r,fill:a,zenith:new De(e),horizon:new De(t),sun:new De(i),above:new De(s),below:new De(o)}),mu=[as(0,3957676,16756868,16754792,3,10795236,7362890,1.35),as(.12,4161488,16767400,16763790,3.9,11587056,7889992,1.35),as(.34,3111636,12181236,16773330,4.3,12376308,8288336,1.4),as(.6,3834064,13362414,16771782,4.2,12375278,8418892,1.4),as(.8,4882124,16765074,16758366,4.2,12106972,8676932,1.25),as(.92,4477600,16750176,16746052,2.9,10523852,6703676,1.15),as(1,2042982,12610194,16740432,.8,8687824,4735574,1.6)],CC="varying vec3 vDir; void main() { vDir = normalize( position ); vec4 p = projectionMatrix * mat4( mat3( viewMatrix ) ) * vec4( position, 1.0 ); gl_Position = p.xyww; }",RC=`
varying vec3 vDir;
uniform vec3 uZenith; uniform vec3 uHorizon; uniform vec3 uSun; uniform vec3 uSunDir; uniform float uCloud; uniform float uTime; uniform float uStars; uniform float uBow;
float hash( vec2 p ) { return fract( sin( dot( p, vec2( 127.1, 311.7 ) ) ) * 43758.5453 ); }
float noise( vec2 p ) { vec2 i = floor( p ); vec2 f = fract( p ); f = f * f * ( 3.0 - 2.0 * f );
  return mix( mix( hash( i ), hash( i + vec2( 1.0, 0.0 ) ), f.x ), mix( hash( i + vec2( 0.0, 1.0 ) ), hash( i + vec2( 1.0, 1.0 ) ), f.x ), f.y ); }
float fbm( vec2 p ) { float s = 0.0; float a = 0.5; for ( int i = 0; i < 5; i ++ ) { s += a * noise( p ); p = p * 2.03 + 7.1; a *= 0.5; } return s; }
void main() {
  vec3 d = normalize( vDir );
  float h = max( d.y, 0.0 );
  vec3 c = mix( uHorizon, uZenith, pow( smoothstep( 0.0, 0.75, h ), 0.62 ) );
  float s = max( dot( d, uSunDir ), 0.0 );
  c += uSun * ( pow( s, 6.0 ) * 0.22 + pow( s, 60.0 ) * 0.5 ) * ( 1.0 - uCloud * 0.8 );
  c += uSun * smoothstep( 0.9993, 0.9997, s ) * 9.0 * ( 1.0 - uCloud );
  vec2 q = d.xz / ( h + 0.16 ) * 1.1 + uTime * vec2( 0.006, 0.002 );
  float n = fbm( q );
  float k = smoothstep( mix( 0.56, 0.18, uCloud ), mix( 0.86, 0.62, uCloud ), n ) * smoothstep( 0.0, 0.14, h );
  vec3 lit = mix( uHorizon * 0.85 + uSun * 0.35, mix( uZenith, uHorizon, 0.55 ) * 0.8, clamp( uCloud * 0.85 + ( fbm( q + 0.35 ) - 0.4 ) * 0.9, 0.0, 1.0 ) );
  c = mix( c, lit, k * 0.9 );
  if ( uBow > 0.001 ) {
    float a = degrees( acos( clamp( dot( d, normalize( vec3( -uSunDir.x, -uSunDir.y * 0.55, -0.62 ) ) ), -1.0, 1.0 ) ) );
    float b = ( a - 38.0 ) / 4.5;
    if ( b > 0.0 && b < 1.0 ) {
      vec3 bow = clamp( abs( mod( ( 1.0 - b ) * 4.7 + vec3( 0.0, 4.0, 2.0 ), 6.0 ) - 3.0 ) - 1.0, 0.0, 1.0 );
      c += bow * sin( b * 3.14159 ) * uBow * 0.26 * smoothstep( 0.0, 0.1, h );
    }
  }
  if ( uStars > 0.001 ) {
    vec2 g = d.xz / ( h + 0.4 ) * 90.0;
    float r = hash( floor( g ) );
    c += vec3( 0.9, 0.95, 1.0 ) * step( 0.985, r ) * smoothstep( 0.34, 0.05, length( fract( g ) - 0.5 ) ) * uStars * ( 1.0 - k );
  }
  gl_FragColor = vec4( c, 1.0 );
}`;class PC{constructor(e,t){this.kit=e,this.scene=t,this.sun=new Wd(16777215,3),this.fill=new ly(16777215,0,1),this.fog=new sm(16777215,.011),this.direction=new P(0,1,0),this.dusk=0,this.light=1,this.u={uZenith:{value:new De},uHorizon:{value:new De},uSun:{value:new De},uSunDir:{value:new P(0,1,0)},uCloud:{value:0},uTime:{value:0},uStars:{value:0},uBow:{value:0}},this.grey=new De(9279907),this.slate=new De(6187896);const i=new $e(new ai(300,32,20),new kn({uniforms:this.u,vertexShader:CC,fragmentShader:RC,side:Rn,depthWrite:!1,fog:!1}));i.frustumCulled=!1,i.renderOrder=-10,this.sun.castShadow=e.quality!=="low";const r=e.quality==="high"?2048:1024;this.sun.shadow.mapSize.set(r,r);const s=this.sun.shadow.camera;s.left=-13,s.right=13,s.top=13,s.bottom=-13,s.near=1,s.far=70,this.sun.shadow.bias=-4e-4,this.sun.shadow.normalBias=.05,this.sun.shadow.radius=3,t.fog=this.fog,t.add(i,this.sun,this.sun.target,this.fill)}update(e,t,i,r,s){let o=0;for(;o<mu.length-2&&mu[o+1].t<t;)o+=1;const a=mu[o],l=mu[o+1],u=Kt(a.t,l.t,t),c=this.u;c.uTime.value+=e,c.uZenith.value.lerpColors(a.zenith,l.zenith,u).lerp(this.slate,i*.72),c.uHorizon.value.lerpColors(a.horizon,l.horizon,u).lerp(this.grey,i*.66),c.uSun.value.lerpColors(a.sun,l.sun,u),c.uCloud.value=i,c.uBow.value=r,this.dusk=Kt(.84,1,t),c.uStars.value=Kt(.92,1,t)*(1-i);const h=Math.PI*(.05+t*.9);this.direction.set(Math.cos(h)*1.05,.06+Math.sin(h)*.85,.58+Math.sin(h)*.2).normalize(),c.uSunDir.value.copy(this.direction),this.sun.color.copy(c.uSun.value),this.sun.intensity=Xe(a.power,l.power,u)*(1-i*.8);const f=26/this.sun.shadow.mapSize.x;this.sun.target.position.set(Math.round(s.x/f)*f,Math.round(s.y/f)*f,Math.round(s.z/f)*f),this.sun.position.copy(this.sun.target.position).addScaledVector(this.direction,34),this.fill.color.lerpColors(a.above,l.above,u).lerp(this.grey,i*.4),this.fill.groundColor.lerpColors(a.below,l.below,u),this.fill.intensity=Xe(a.fill,l.fill,u)*(1+i*.12),this.light=(1-this.dusk*.75)*(1-i*.3),this.scene.environmentIntensity=.42*this.light,this.fog.color.copy(c.uHorizon.value).lerp(c.uZenith.value,.18),this.fog.density=Xe(.0085,.021,i)+Kt(.16,0,t)*.009}}function LC(n){const e=new om,t=new ai(20,24,16),i=t.attributes.position,r=new Float32Array(i.count*3);for(let u=0;u<i.count;u+=1){const c=i.getY(u)/20,h=Kt(-.04,.12,c),f=Kt(.1,.9,c);r[u*3]=Xe(.12,Xe(.95,.32,f),h),r[u*3+1]=Xe(.14,Xe(.95,.55,f),h),r[u*3+2]=Xe(.06,Xe(.88,.95,f),h)}t.setAttribute("color",new Gt(r,3)),e.add(new $e(t,new il({vertexColors:!0,side:Rn})));const s=new il;s.color.setRGB(14,12,9);const o=new $e(new ai(1.6,12,8),s);o.position.set(6,11,10),e.add(o);const a=new ul(n.renderer),l=a.fromScene(e,.03).texture;return a.dispose(),l}const yc={x:-10.6,v:2.1};function NC(){const i=[],r=[],s=[],o=[],a=new De(14856818),l=new De(8013094),u=new De(15784360),c=new De;for(let f=0;f<=90;f+=1){const d=f/90,m=-.5+d*2.75*Math.PI*2,M=Math.exp(-d*2.35),v=.235*M,p=.165*M,g=.13*(1-M);for(let _=0;_<=14;_+=1){const y=_/14*Math.PI*2,E=v+Math.cos(y)*p;i.push(g*.55+Math.sin(y)*p*1.05,Math.sin(m+Math.PI)*E*-1,Math.cos(m+Math.PI)*E*-1);const w=Math.max(0,Math.cos(y*3+.6))*.85;if(c.copy(a).lerp(l,w).lerp(u,.25*(1-d)+.12*Math.sin(d*160)),r.push(c.r,c.g,c.b),s.push(d*9,_/14),f<90&&_<14){const x=f*15+_;o.push(x,x+14+1,x+1,x+1,x+14+1,x+14+2)}}}const h=new Dt;return h.setAttribute("position",new et(i,3)),h.setAttribute("color",new et(r,3)),h.setAttribute("uv",new et(s,2)),h.setIndex(o),h.computeVertexNormals(),h}function DC(){const t=[],i=[],r=[];for(let o=0;o<=26;o+=1){const a=o/26,l=-.52+a*1.05,u=Math.max(0,(a-.7)/.3),c=.15*Math.pow(Math.sin(Math.PI*Math.min(1,.06+a*.92)),.55)*(1-u*.22),h=(.05+.13*Math.sin(Math.PI*Ye(a*.95,0,1)))*(1-u*.15),f=u*u*.17;for(let d=0;d<=14;d+=1){const m=d/14*Math.PI*2,M=Math.sin(m);if(t.push(Math.cos(m)*c*(M<0?1.25:1),f+(M>0?M*h:M*.02)+.02,l),i.push(d/14*2,a*4),o<26&&d<14){const v=o*15+d;r.push(v,v+1,v+14+1,v+1,v+14+2,v+14+1)}}}const s=new Dt;return s.setAttribute("position",new et(t,3)),s.setAttribute("uv",new et(i,2)),s.setIndex(r),s.computeVertexNormals(),s}class IC{constructor(e,t,i){this.wall=t,this.field=i,this.group=new Et,this.at=new P,this.x=yc.x,this.v=yc.v,this.met=!1,this.wanting=!1,this.cover=0,this.body=new Et,this.horns=[],this.hood=new Et,this.fronds=[],this.out=1,this.heading=0,this.shown=0,this.clock=0,this.normal=new P(0,0,1),this.spot=new P,this.aim=new P,this.ahead=new P,this.side=new P,this.basis=new ht,this.turn=new Vn,this.spare=new P;const r=new lt({color:11901560,map:Wt(e,31),bumpMap:Wt(e,32),bumpScale:1.2,roughness:.35}),s=new $e(DC(),r);s.castShadow=!0,s.receiveShadow=!0,this.body.add(s);const o=new lt({color:1840402,map:Wt(e,33),roughness:.15});for(const[c,h,f]of[[-.06,.24,-.28],[.06,.24,.28],[-.05,.09,-.4],[.05,.09,.4]]){const d=new Et,m=new $e(new dr(.011,.019,h,7).translate(0,h/2,0),r),M=new $e(new ai(h>.1?.024:.013,10,8),h>.1?o:r);M.position.y=h,m.castShadow=!0,d.add(m,M),d.position.set(c,h>.1?.25:.18,h>.1?.43:.52),d.rotation.set(h>.1?.45:1.15,0,-f),this.horns.push(d),this.body.add(d)}this.shell=new $e(NC(),new lt({map:Wt(e,34),bumpMap:Wt(e,35),bumpScale:.8,vertexColors:!0,roughness:.38,side:rn})),this.shell.castShadow=!0,this.shell.receiveShadow=!0,this.shell.position.z=-.08,this.shell.scale.setScalar(1.12),this.group.add(this.body,this.shell),this.group.scale.setScalar(1.25);const a=new Yi(.4,1.15,2,8);a.translate(0,.575,0);const l=a.attributes.position;for(let c=0;c<l.count;c+=1){const h=l.getY(c)/1.15;l.setXYZ(c,l.getX(c),Math.sin(h*1.7)*.78,(1-Math.cos(h*1.7))*.36-Math.abs(l.getX(c))*.15)}for(let c=0;c<l.count;c+=1)a.attributes.normal.setXYZ(c,l.getX(c)*.6,1,-.5);const u=new lt({map:Ey(e),alphaTest:.45,side:rn,roughness:.75,emissive:1318662,emissiveIntensity:.5});u.onBeforeCompile=c=>{c.fragmentShader=c.fragmentShader.replace("#include <normal_fragment_begin>",Bo)};for(let c=0;c<11;c+=1){const h=new $e(a,u),f=c/11*Math.PI*2;h.position.set(Math.cos(f)*.86,-.05,Math.sin(f)*.86),h.rotation.y=-f-Math.PI/2+c*37%7*.05,h.castShadow=!0,this.fronds.push(h),this.hood.add(h)}this.group.add(this.hood)}reset(e,t){this.x=e,this.v=t,this.met=!1,this.wanting=!1,this.cover=0,this.shown=0,this.out=.35,this.heading=.4,this.wall.restAt(e,t,this.at,this.normal)}update(e,t,i,r){this.clock+=e;const s=t-this.x,o=i-this.v,a=Math.hypot(s,o),l=this.cover>=1,c=this.wanting&&!l?.12:this.met?1:.35;this.out=Xe(this.out,c,yt(2.2,e));let h=0;if(this.met&&!this.wanting&&this.cover<=0&&a>1.7){h=Xe(.22,1.15,Ye(this.field.coverAt(this.x,this.v)*1.3,0,1))*Ye((a-1.6)*1.4,0,1)*Ye(a/3,.75,1.6);let v=Math.atan2(o,s)-this.heading;for(;v>Math.PI;)v-=Math.PI*2;for(;v<-Math.PI;)v+=Math.PI*2;this.heading+=v*yt(1.8,e),this.x=Ye(this.x+Math.cos(this.heading)*h*e,-mi,mi),this.v=Ye(this.v+Math.sin(this.heading)*h*e,.6,_r(this.x)-.2)}this.wall.restAt(this.x,this.v,this.spot,this.aim),this.at.lerp(this.spot,yt(10,e)),this.normal.lerp(this.aim,yt(4,e)).normalize();const f=Sm(this.x,this.v);this.ahead.set(Math.cos(this.heading),Math.sin(this.heading)*(1-f),-Math.sin(this.heading)*f),this.ahead.addScaledVector(this.normal,-this.ahead.dot(this.normal)).normalize(),this.side.crossVectors(this.normal,this.ahead),this.basis.makeBasis(this.side,this.normal,this.ahead),this.turn.setFromRotationMatrix(this.basis),this.group.quaternion.slerp(this.turn,yt(6,e));const d=this.field.coverAt(this.x,this.v)*(.03+.12*this.field.lushAt(this.x,this.v));this.group.position.copy(this.at).addScaledVector(this.normal,d+.03);const m=r?0:Math.sin(this.clock*5)*.03*Ye(h*2,0,1);this.body.scale.set(.55+.45*this.out,.5+.5*this.out,(.3+.7*this.out)*(1+m)),this.shell.position.y=.3-.07*(1-this.out),this.shell.rotation.z=.98+(r?0:Math.sin(this.clock*1.7)*.03),this.horns.forEach((M,v)=>{M.scale.setScalar(Ye(this.out*1.6-.5,.05,1)),r||(M.rotation.y=Math.sin(this.clock*(.9+v*.23)+v)*.22)}),this.shown=Xe(this.shown,this.cover,yt(5,e)),this.hood.visible=this.shown>.01,this.fronds.forEach((M,v)=>{const p=Ye(this.shown*1.7-v%4*.2,.001,1);M.scale.set(.4+.6*p,p,p),M.rotation.x=r?0:Math.sin(this.clock*1.1+v)*.03})}above(e){return e.copy(this.group.position).add(this.spare.set(0,.9,.2))}}const UC=174.61,br=n=>UC*Math.pow(2,n/12),ra=[0,2,4,7,9,12,14,16,19,21,24],jh=[[-12,-5,4,9],[-10,-3,2,7],[-15,-3,0,7],[-7,0,5,9]];function FC(n){const{ctx:e,out:t}=n.audio,i=e.createGain();i.connect(t);const r=Math.floor(e.sampleRate*3),s=e.createBuffer(2,r,e.sampleRate);for(let L=0;L<2;L+=1){const U=s.getChannelData(L);for(let k=0;k<r;k+=1)U[k]=(Math.random()*2-1)*Math.pow(1-k/r,3.4)}const o=e.createConvolver();o.buffer=s;const a=e.createGain();a.gain.value=.3,o.connect(a).connect(t);const l=e.createBuffer(1,e.sampleRate*3,e.sampleRate),u=l.getChannelData(0);for(let L=0;L<u.length;L+=1)u[L]=Math.random()*2-1;const c=(L,U,k)=>{const I=e.createBufferSource();I.buffer=l,I.loop=!0;const F=e.createBiquadFilter();F.type=L,F.frequency.value=U,F.Q.value=k;const N=e.createGain();return N.gain.value=0,I.connect(F).connect(N).connect(i),I.start(0,Math.random()*2),{gain:N,filter:F}},h=c("bandpass",380,.5),f=c("bandpass",2600,.6),d=c("highpass",3200,.4),m=c("bandpass",700,.5),M=c("bandpass",1500,1.1),v=e.createBiquadFilter();v.type="lowpass",v.frequency.value=500;const p=e.createGain();p.gain.value=0,v.connect(p).connect(i),p.connect(o);const g=jh[0].map((L,U)=>[-4,5].map(k=>{const I=e.createOscillator();return I.type=U===0?"sine":"triangle",I.frequency.value=br(L),I.detune.value=k,I.connect(v),I.start(),I})),_=(L,U,k,I,F,N,W,Z=0,ae=.006)=>{const Le=e.createOscillator();Le.type=L,Le.frequency.setValueAtTime(U,I),k!==U&&Le.frequency.exponentialRampToValueAtTime(Math.max(20,k),I+F*.7);const Q=e.createGain();Q.gain.setValueAtTime(1e-4,I),Q.gain.exponentialRampToValueAtTime(Math.max(2e-4,N),I+ae),Q.gain.exponentialRampToValueAtTime(1e-4,I+F);const he=e.createStereoPanner();if(he.pan.value=Ye(Z,-1,1),Le.connect(Q).connect(he).connect(i),W>0){const xe=e.createGain();xe.gain.value=W,he.connect(xe).connect(o)}Le.start(I),Le.stop(I+F+.05)},y=(L,U,k,I=0)=>{_("sine",br(L),br(L),U,2.2,k,.8,I),_("triangle",br(L+12),br(L+12),U,.7,k*.22,.5,I)};let E=0,w=0,x=0,S=0,R=0,b=0,D=0,H=4;const X=L=>{const U=Math.random()*1.6-.8,k=2300+Math.random()*1900,I=Math.floor(Math.random()*3),F=2+Math.floor(Math.random()*5),N=.012+Math.random()*.02;for(let W=0;W<F;W+=1){const Z=L+W*(I===0?.13:.21);I===0?_("sine",k*(1+W%2*.22),k*(.86+W%2*.3),Z,.11,N,.7,U,.012):I===1?_("sine",k*.8,k*1.25,Z,.16,N,.8,U,.03):_("sine",k*(1.2-W*.07),k*(1.1-W*.07),Z,.18,N,.8,U,.02)}};return{update(L,U){E+=L;const k=e.currentTime,I=1-U.dusk;for(h.gain.gain.setTargetAtTime(.05+Math.sin(E*.21)*.018+U.rain*.03,k,.5),h.filter.frequency.setTargetAtTime(360+Math.sin(E*.13)*130,k,.6),f.gain.gain.setTargetAtTime(.012+Math.max(0,Math.sin(E*.33)*Math.sin(E*.11))*.026,k,.5),d.gain.gain.setTargetAtTime(U.rain*.075,k,.6),m.gain.gain.setTargetAtTime(U.rain*.11,k,.6),M.gain.gain.setTargetAtTime(U.speed*.014+U.growing*.04,k,.12),M.filter.frequency.setTargetAtTime(1100+U.growing*900+Math.sin(E*9)*200,k,.1),v.frequency.setTargetAtTime(420+U.share*1500+I*160,k,1.5),p.gain.setTargetAtTime(.03+U.share*.02,k,2),k>=x&&(x=k+11,w=(w+1)%jh.length,g.forEach((F,N)=>F.forEach(W=>W.frequency.setTargetAtTime(br(jh[w][N]),k,1.8)))),S<k-1&&(S=k+.4);S<k+.12;)Math.random()<.42&&(H=Ye(H+Math.floor(Math.random()*5)-2,0,ra.length-1),y(ra[H]+(U.dusk>.5?0:12),S,Xe(.028,.045,U.share*3),Math.random()*.8-.4)),S+=[.75,.75,1.5,2.25][Math.floor(Math.random()*4)];if(R<k-6&&(R=k+.5),k>R){const F=(1-U.rain)*I*Xe(1.3,.55,Ye(U.t*3,0,1));Math.random()<F&&X(k+.02),R=k+.7+Math.random()*Xe(6,2,Ye(F,0,1))}for(b<k-1&&(b=k);U.dusk>.15&&b<k+.1;){for(let F=0;F<3;F+=1)_("sine",4350,4300,b+F*.045,.035,.009*U.dusk,.3,Math.sin(E)*.7);b+=.42+Math.random()*.25}for(D<k-1&&(D=k);U.rain>.1&&D<k+.1;){const F=900+Math.random()*1600;_("sine",F,F*1.5,D,.05,.018*U.rain*Math.random(),.4,Math.random()*2-1,.002),D+=.03+Math.random()*.1}},play(L,U=1,k=0){const I=e.currentTime+.004;if(L==="drip"){const F=620+Math.random()*380;_("sine",F,F*2.1,I,.11,.09*U,.9,k,.002),_("sine",F*1.6,F*2.9,I+.05,.07,.035*U,.9,k,.002)}else if(L==="dew"){const F=ra[3+Math.floor(Math.random()*7)]+12;_("sine",br(F)*.92,br(F),I,.5,.09,.8,k)}else L==="bud"?(_("triangle",240,330,I,.14,.09,.4,k),_("triangle",330,440,I+.07,.16,.07,.4,k)):L==="open"?y(ra[Math.floor(Math.random()*ra.length)]+12,I+Math.random()*.1,.045*U,k):L==="reach"?([0,4,7,12,16,19].forEach((F,N)=>y(F,I+N*.11,.1,k*.5)),_("sine",300,900,I,.3,.1,.9,k,.01)):L==="shelter"?[-5,0,4,9,12].forEach((F,N)=>y(F,I+N*.17,.1)):L==="meet"?[7,4,9].forEach((F,N)=>y(F,I+N*.16,.09)):L==="find"?[12,19,16,24].forEach((F,N)=>y(F,I+N*.12,.07)):L==="none"?_("triangle",200,170,I,.16,.06,.2):L==="start"?[0,7,12].forEach((F,N)=>y(F,I+.1+N*.22,.09)):[12,9,7,4,0,-5].forEach((F,N)=>y(F,I+N*.32,.1))}}}const Ay=[{x:-14.4,v:2.7},{x:-8.4,v:4.9},{x:-1.8,v:1.7},{x:2.7,v:4.7},{x:9.3,v:2.1},{x:13.6,v:1.6},{x:19.6,v:4.6}],OC=1.15;class BC{constructor(e,t){this.most=t,this.next=0;const i=new Dt;this.pos=new Gt(new Float32Array(t*3),3),this.col=new Gt(new Float32Array(t*3),3),this.size=new Gt(new Float32Array(t),1),this.vel=new Float32Array(t*3),this.life=new Float32Array(t),this.span=new Float32Array(t).fill(1),this.fall=new Float32Array(t),this.big=new Float32Array(t),i.setAttribute("position",this.pos),i.setAttribute("color",this.col),i.setAttribute("aSize",this.size);const r=new cm({map:wy(e),vertexColors:!0,transparent:!0,depthWrite:!1,size:1,sizeAttenuation:!0,blending:Ja});r.onBeforeCompile=s=>{s.vertexShader=`attribute float aSize;
${s.vertexShader}`.replace("gl_PointSize = size;","gl_PointSize = size * aSize;")},this.points=new qx(i,r),this.points.frustumCulled=!1}add(e,t,i,r,s,o,a,l,u,c,h,f){const d=this.next;this.next=(this.next+1)%this.most,this.pos.setXYZ(d,e,t,i),this.col.setXYZ(d,c,h,f),this.vel[d*3]=r,this.vel[d*3+1]=s,this.vel[d*3+2]=o,this.life[d]=a,this.span[d]=a,this.fall[d]=u,this.big[d]=l}burst(e,t,i,r,s,o,a){for(let l=0;l<i;l+=1){const u=r*(.4+Math.random()*.8);this.add(e.x+(Math.random()-.5)*.25,e.y+(Math.random()-.5)*.25,e.z+(Math.random()-.5)*.25,(t.x+(Math.random()-.5)*1.8)*u,(t.y+(Math.random()-.3)*1.6)*u,(t.z+(Math.random()-.5)*1.8)*u,.5+Math.random()*.7,s*(.6+Math.random()*.8),o,a.r,a.g,a.b)}}update(e){for(let t=0;t<this.most;t+=1){if(this.life[t]<=0){this.size.getX(t)!==0&&this.size.setX(t,0);continue}this.life[t]-=e;const i=t*3;this.vel[i+1]-=this.fall[t]*e,this.pos.setXYZ(t,this.pos.getX(t)+this.vel[i]*e,this.pos.getY(t)+this.vel[i+1]*e,this.pos.getZ(t)+this.vel[i+2]*e);const r=Math.max(0,this.life[t]/this.span[t]);this.size.setX(t,this.big[t]*Math.sin(Math.PI*Math.min(1,r*1.15+.02)))}this.pos.needsUpdate=!0,this.col.needsUpdate=!0,this.size.needsUpdate=!0}}const kC=new De(.55,.7,.85);class zC{constructor(e,t,i){this.sparks=i,this.group=new Et,this.list=[],this.reached=0;const r=hl(e,71),s=Sy(e,72),o=new lt({color:9276030,map:r.map,normalMap:r.normal,roughness:.55}),a=new lt({color:9071180,map:s.map,normalMap:s.normal,roughness:.7}),l=Mm(e,73),u=new ai(1,16,10),c=new P;Ay.forEach((h,f)=>{const d=new P,m=new P,M=new P;if(t.stoneAt(h.x,h.v,d,m),t.restAt(h.x,h.v+OC,M,c),M.addScaledVector(c,.22),M.x=d.x,M.z=Math.max(M.z,d.z+.1),f%3===1)for(let _=0;_<4;_+=1){const y=_-1.5,E=xs(d.x+y*.5),w=new P,x=new P;t.restAt(d.x+y*.5,E+.75,w,c),w.addScaledVector(c,-.03),t.restAt(d.x+y*.42,E-.15,x,c),x.addScaledVector(c,.08);const S=new xc([w,x,new P(d.x+y*.24,Xe(M.y,x.y,.55),Math.max(M.z,Xe(M.z,x.z,.5))+.04),new P(d.x+y*.13,M.y+.35,M.z-.04),new P(d.x+y*.04,M.y+(_===1?.03:.16+_*.05),M.z)]),R=new $e(new _l(S,24,.035-_*.004,6),a);R.castShadow=!0,this.group.add(R)}else{const _=new Hc(.42,2),y=_.attributes.position;for(let w=0;w<y.count;w+=1)y.setXYZ(w,y.getX(w)*.95,y.getY(w)*.5+Math.sin(y.getX(w)*7+f)*.03,y.getZ(w)*1.15);_.computeVertexNormals();const E=new $e(_,o);E.position.set(M.x+.04,M.y+.17,M.z-.38),E.rotation.set(.24,f,.05*(f%2?1:-1)),E.castShadow=!0,E.receiveShadow=!0,this.group.add(E)}const v=new $e(u,l);this.group.add(v);const p=new Et,g=xn(90+f);for(let _=0;_<9;_+=1){const y=new $e(u,l),E=_===0?0:.16+g()*.3,w=g()*6.28;t.stoneAt(h.x+Math.cos(w)*E,h.v+Math.sin(w)*E-.05,y.position,c);const x=_===0?.13:.035+g()*.05;y.scale.set(x,x,x*.62),p.add(y)}this.group.add(p),this.list.push({place:h,at:d,normal:m,from:M,drop:v,pool:p,phase:g(),pace:.42+g()*.22,reached:!1,grown:0})})}reset(){this.reached=0;for(const e of this.list)e.reached=!1,e.grown=0}update(e,t,i){this.list.forEach((r,s)=>{r.phase+=e*r.pace*(1+t*1.4+(r.reached?.5:0));const o=.24;r.phase>=1&&(r.phase-=1,this.sparks.burst(r.at,r.normal,7,.9,.05,5,kC),i(s));const a=1-o;if(r.phase<a){const u=r.phase/a,c=.012+u*.045;r.drop.position.copy(r.from),r.drop.position.y-=c*1.1,r.drop.scale.set(c,c*(1+u*.5),c)}else{const u=(r.phase-a)/o;r.drop.position.lerpVectors(r.from,r.at,u*u),r.drop.scale.set(.045,.085,.045)}r.grown=Xe(r.grown,r.reached?1:0,yt(1.4,e)),r.pool.visible=!0;const l=.6+r.grown*.55;r.pool.children.forEach((u,c)=>{c===0&&u.scale.set(.13*l,.13*l,.08*l)})})}}const ef=46;class HC{constructor(e){this.spots=[],this.m=new ht,this.s=new P,this.q=new Vn;const t=Mm(e,81);this.mesh=new _s(new ai(.105,16,12),t,ef),this.mesh.frustumCulled=!1;for(let i=0;i<ef;i+=1)this.spots.push({at:new P,x:0,v:0,size:0,here:!1,taken:!0});this.draw()}settle(e,t){const i=new P;this.spots.forEach((r,s)=>{if(r.here&&!r.taken)return;const o=Math.floor(s/3)*3;r.x=Math.max(-mi,Math.min(mi,-mi+(o+1.5)/ef*mi*2+(t()-.5)*2.6)),r.v=.8+t()*(_r(r.x)-1.3),e.stoneAt(r.x,r.v,r.at,i),r.at.addScaledVector(i,.06),r.here=!0,r.taken=!1})}dry(){for(const e of this.spots)e.here=!1}clear(){for(const e of this.spots)e.here=!1,e.taken=!0,e.size=0;this.draw()}take(e,t,i){for(const r of this.spots)if(r.here&&!r.taken&&Math.hypot(r.x-e,r.v-t)<i)return r.taken=!0,r.at;return null}update(e){for(const t of this.spots)t.size=Xe(t.size,t.here&&!t.taken?1:0,yt(t.taken?14:1.2,e));this.draw()}draw(){this.spots.forEach((e,t)=>{const i=Math.max(1e-4,e.size*(.7+t*7%5*.12));this.mesh.setMatrixAt(t,this.m.compose(e.at,this.q,this.s.set(i,i*.92,i*.8)))}),this.mesh.instanceMatrix.needsUpdate=!0}}class GC{constructor(e){this.u={uTime:{value:0},uFade:{value:0},uAt:{value:new P},uLight:{value:new De(.6,.7,.8)}},this.splashIn=0,this.p=new P,this.n=new P;const t=e.quality==="low"?420:e.quality==="medium"?900:1500,i=new Float32Array(t*6),r=new Float32Array(t*2),s=xn(12);for(let l=0;l<t;l+=1){const u=s(),c=s(),h=s();i.set([u,c,h,u,c,h],l*6),r[l*2+1]=1}const o=new Dt;o.setAttribute("position",new Gt(i,3)),o.setAttribute("aEnd",new Gt(r,1));const a=new kn({uniforms:this.u,transparent:!0,depthWrite:!1,vertexShader:`attribute float aEnd; uniform float uTime; uniform vec3 uAt; varying float vA;
        void main() {
          vec3 box = vec3( 22.0, 14.0, 18.0 );
          vec3 p = position;
          p.y = fract( p.y - uTime * ( 0.85 + position.x * 0.3 ) );
          p.x = fract( p.x - uAt.x / box.x ); p.z = fract( p.z - uAt.z / box.z );
          vec3 w = uAt + ( p - 0.5 ) * box;
          w.y += aEnd * 0.42; w.x += aEnd * 0.05;
          vA = 1.0 - aEnd * 0.85;
          gl_Position = projectionMatrix * viewMatrix * vec4( w, 1.0 );
        }`,fragmentShader:"uniform float uFade; uniform vec3 uLight; varying float vA; void main() { gl_FragColor = vec4( uLight, uFade * 0.36 * vA ); }"});this.lines=new gw(o,a),this.lines.frustumCulled=!1}update(e,t,i,r,s,o,a,l){if(this.u.uTime.value+=e,this.u.uFade.value=t,this.u.uAt.value.copy(i),this.u.uLight.value.setRGB(.55+r*.3,.62+r*.3,.7+r*.3),this.lines.visible=t>.01,!(t<.15))for(this.splashIn-=e*t;this.splashIn<0;){this.splashIn+=.02;const u=o+(Math.random()-.5)*11,c=a+(Math.random()-.35)*7;if(!(c<.2||c>_r(u)||Sm(u,c)<.3&&Math.random()<.55)){s.stoneAt(u,c,this.p,this.n);for(let h=0;h<2;h+=1)l.add(this.p.x,this.p.y,this.p.z,this.n.x+(Math.random()-.5)*1.4,.8+Math.random()*.8,this.n.z*.9+(Math.random()-.5),.22,.045,7,.4,.47,.55)}}}}const sa=300,VC=.66,ov=1.65,WC=1.05,av=.1,oa=[{from:.39,to:.55,ask:"The noon sun is too warm for the snail. Tend beside it to grow some shade.",thanks:"Cool and green. The snail stretches out."},{from:.6,to:.74,ask:"Here comes the heavy rain. Tend beside the snail to shelter it.",thanks:"Rain drums on the fronds. The snail is dry."},{from:.86,to:1.01,ask:"The snail is sleepy. Tend beside it to make it a bed for the night.",thanks:"The snail draws in its horns and sleeps."}];function XC(n){const e=new om,t=new ti(48,16/9,.1,700);n.renderer.toneMappingExposure=1.08,e.environment=LC(n);const i=new dC(19),r=new pC;for(const V of Ay)r.wetStreak(V.x,V.v+1.1);const s=vC(n,r),o=gC(n,i,s);e.add(i.build(n,mC(n,s)),o.group);const a=yC(n,s);e.add(a.group);const l=new PC(n,e),u=new BC(n,n.quality==="low"?160:420),c=new zC(n,i,u),h=new HC(n),f=new GC(n),d=new MC(n,i),m=new xC(n,i,r,s),M=new IC(n,i,r),v=SC(n,i),p=new wC(n,m),g=new EC(n);e.add(u.points,c.group,h.mesh,f.lines,d.group,m.group,M.group,v.group,p.group,g.points);const _=FC(n),y=new De(.5,.65,.2),E=new De(.8,.6,.25),w=new De(.4,.6,.8);let x=0,S=0,R=!1,b=!1,D=!1,H=0,X=xn(1),L=[],U=pu.x,k=pu.v,I=0,F=0,N=.5,W=0,Z=0,ae=0,Le=0,Q=0,he=0,xe=0,de=0,pe=0,Ne=-1,gt=!1,ze=0,it=0,Ke=9,Je=!1,At=0,bt="E",rt="F";const vt=[],un=new P,te=new P,we=new P,Ie=new P;let Ve=0,z=0,tt=0,qe=0,Qe=7.4,ue=0;const st=V=>{let oe=0;for(const Se of L)oe=Math.max(oe,Se.hard*Kt(Se.from,Se.from+.018,V)*Kt(Se.to,Se.to-.022,V));return oe},be=V=>{let oe=0;for(const Se of L)oe=Math.max(oe,Se.hard*Kt(Se.from-.045,Se.from+.005,V)*Kt(Se.to+.03,Se.to-.012,V));return oe},We=V=>Ye((V-U)/9,-.9,.9),C=V=>{X=xn(V);const oe=()=>(X()-.5)*.03,Se=.22+oe(),Ge=.6+oe()*.6,je=.8+oe()*.4;L=[{from:Se,to:Se+.14,hard:.7},{from:Ge,to:Ge+.13,hard:1},{from:je,to:je+.05,hard:.42}],r.clear(),m.clear(V+3),c.reset(),h.clear();for(const at of v.list)at.found=!1,at.shine=0;I=0,F=0,N=.5,W=0,Z=0,ae=0,Le=0,Q=0,he=0,xe=0,de=0,pe=0,Ne=-1,gt=!1,ze=0,it=0,Ke=9,Je=!1,At=0,x=0,Ve=0,z=0,tt=0,qe=0},T=()=>{d.place(U,k),we.copy(d.at),ee(1,!0)},q=()=>{C(5),x=sa*.5,L=[],U=-5.6,k=5.3,N=1;for(const[V,oe,Se]of[[-5.6,5.2,2.1],[-8.3,4.6,1.8],[-3.2,6.1,1.7],[-6.9,2.6,1.5],[-10.8,5.4,1.6],[-1.8,2,1.7],[.4,5.8,1.5],[-13.2,3.2,1.9],[2.6,4.4,1.7],[-4.4,7.4,1.6],[-9.6,7,1.4]])r.grow(V,oe,Se,1.7,.9),m.bud(V,oe,Se*.85,11);r.send();for(let V=0;V<120;V+=1)m.update(.05,!0);M.reset(-7.5,4.9),M.met=!0,h.settle(i,X),D=!0,T()},ce=()=>{o.thin(nv[n.quality]),a.thin(nv[n.quality]),l.sun.castShadow=n.quality!=="low"},se=()=>{H+=1,ce(),C(H*97+13),U=pu.x,k=pu.v,M.reset(yc.x,yc.v),r.grow(U,k,1.35,1.6,.75),r.send(),h.settle(i,X),tt=-.42,ue=0,R=!0,b=!1,D=!1,T(),_.play("start"),n.hud.say("Dawn. Creep over the stone and moss will follow you.",6)},_e=(V,oe)=>{const Se=Math.hypot(oe.move.x,oe.move.y),Ge=Se>.05?(.62+N*.42)/Se:0,je=r.coverAt(Ye(U+oe.move.x*Ge,-mi,mi),Ye(k+oe.move.y*Ge,.55,_r(U)-.3)),at=Xe(VC,ov,je)*Xe(.72,1,Ye(N*4,0,1))*(1-W*.65);I=Xe(I,oe.move.x*at,yt(6.5,V)),F=Xe(F,oe.move.y*at,yt(6.5,V));const Rt=U,Ft=k;U=Ye(U+I*V,-mi,mi),k=Ye(k+F*V,.55,_r(U)-.3),U===Rt&&(I=0),k===Ft&&(F=0);const Zt=Math.hypot(U-Rt,k-Ft);pe+=Zt,je<.6&&(N=Math.max(0,N-Zt*.03));const Pt=.5+N*.42;r.grow(U,k,Pt,V*(Zt>0?3.4:1.2),V*(.12+N*.55)),Zt>.004&&Math.random()<V*9&&u.add(d.at.x+(Math.random()-.5)*.7,d.at.y+(Math.random()-.5)*.4,d.at.z+.2,(Math.random()-.5)*.4,.25+Math.random()*.3,.25,1.1,.05,.05,y.r*.6,y.g*.6,y.b*.6)},Me=V=>{c.list.forEach(Se=>{if(!(Math.hypot(Se.place.x-U,Se.place.v-k)>WC)){if(!Se.reached){Se.reached=!0,c.reached+=1,N=1,r.wave(Se.place.x,Se.place.v,2.5,1.5),u.burst(Se.at,Se.normal,34,1.9,.075,2.4,w),_.play("reach",1,We(Se.place.x));const je=c.list.length-c.reached;n.hud.say(je===0?"Every drip on the wall feeds you now.":"You drink. Moss runs out from the drip.",4)}N=Math.min(1,N+V*.4)}});const oe=h.take(U,k,.62);oe&&(he+=1,N=Math.min(1,N+.075),u.burst(oe,d.normal,9,1,.055,1.6,w),_.play("dew",1,We(oe.x))),N=Math.min(1,N+V*ae*.07)},ne=(V,oe)=>{if(Ke+=V,oe.pressed("primary")){const Ge=ae>.2;!Ge&&N<av?(Ke>5&&(n.hud.say("Buds need water. Drink at a drip or gather dew.",4),Ke=0),_.play("none")):m.bud(U,k,1.35,Ge?9:7)===0?(Ke>5&&(n.hud.say("This patch is full. Try some moss with no flowers yet.",4),Ke=0),_.play("none")):(Ge||(N=Math.max(0,N-av)),u.burst(d.at,d.normal,12,1.1,.05,.4,y),_.play("bud"),!Ge&&!Je&&(Je=!0,n.hud.say("Buds are set. They will open when it rains.",5)))}ae>.3&&(it+=V,it>1.6&&(it=0,m.bud(U,k,1.7,1)));const Se=m.update(V,ae>.2);for(let Ge=0;Ge<Math.min(Se,3);Ge+=1)_.play("open",1,Math.random()-.5)},re=(V,oe,Se)=>{let Ge=-1;oa.forEach((Ft,Zt)=>{Se>=Ft.from&&Se<Ft.to&&(Ge=Zt)}),Ge!==Ne&&(Ne=Ge,gt=!1,Z=0,Ne>=0&&n.hud.say(M.met?oa[Ne].ask:"Somewhere on the wall a snail is looking for shelter.",7)),M.wanting=Ne>=0&&!gt,Ne<0&&(M.cover=Math.max(0,M.cover-V*.6));const je=Math.hypot(M.x-U,M.v-k);!M.met&&je<1.7&&(M.met=!0,_.play("meet"),Ne<0?n.hud.say("A snail. It will follow you wherever the moss is.",5):n.hud.say(oa[Ne].ask,6));const at=oe.held("use"),Rt=M.wanting&&je<2;if(W=Xe(W,at?1:0,yt(8,V)),at&&Rt)Z=Math.min(1,Z+V/2),M.cover=Math.max(M.cover,Z*.98),r.grow(M.x,M.v,1.2,V*1.6,V*.7),Z>=1&&(gt=!0,M.cover=1,xe+=1,r.wave(M.x,M.v,1.9,1.3),u.burst(M.at,d.normal,26,1.3,.06,.5,E),_.play("shelter"),n.hud.say(oa[Ne].thanks,5));else if(!gt&&Z>0&&(Z=Math.max(0,Z-V*.4),M.cover=Z*.98),at){const Ft=N>.02||ae>.1?1:.3;r.grow(U,k,.8+W*.75,V*1.5*Ft,V*.95*Ft),N=Math.max(0,N-V*.045)}M.update(V,U,k,n.reducedMotion)},me=V=>{v.list.forEach(oe=>{!oe.found&&Math.hypot(oe.place.x-U,oe.place.v-k)<1&&(oe.found=!0,oe.shine=1,de+=1,u.burst(oe.at,d.normal,18,1.1,.055,.6,E),_.play("find",1,We(oe.place.x)),n.hud.say(oe.line,6)),oe.shine=Math.max(0,oe.shine-V*.6),oe.piece.scale.setScalar(1.1+(n.reducedMotion?0:Math.sin(oe.shine*Math.PI)*.35))})},O=()=>{At=Math.max(At,Math.floor(r.share*1e3)+c.reached*60+m.opened*3+xe*120+de*50+he*2)},ie=V=>{let oe="Spread, bloom and wander until dusk";M.wanting&&M.met?oe=`Shelter the snail: hold ${bt} beside it`:ae>.2?oe=`Rain. Press ${rt} to bloom`:x<14?oe="Creep over the stone":c.reached<c.list.length?oe="Creep to a drip and drink":M.met||(oe="Find the snail"),n.hud.objective(oe),n.hud.meter("water","Water",N),n.hud.counter("green","Wall green",`${Math.floor(r.share*100)}%`),n.hud.counter("flowers","Flowers",`${m.opened}`),vt.length=0;let Se=-1,Ge=1e9;c.list.forEach((at,Rt)=>{if(at.reached)return;const Ft=Math.hypot(at.place.x-U,at.place.v-k);Ft<Ge&&(Ge=Ft,Se=Rt)}),Se>=0&&vt.push({kind:"drip",at:c.list[Se].from,strong:!M.wanting});const je=Math.hypot(M.x-U,M.v-k);(M.wanting&&Z<=0||!M.met&&je<9||M.met&&je>6)&&vt.push({kind:"snail",at:M.above(un),strong:M.wanting}),bC(n.hud.canvas,n.hud.layout(),{camera:t,signs:vt,t:V,showers:L,time:S,calm:n.reducedMotion,ring:Z>0&&!gt?{at:M.at,fill:Z}:null})};function ee(V,oe){const Se=Sm(U,k);te.copy(d.at).addScaledVector(d.normal,.35),te.x+=Ye(I*.45,-.8,.8)-ue,te.y+=Xe(.25,.1,Se),we.lerp(te,oe?1:yt(3.6,V));const Ge=.088*Math.cos(U*.11);let je=Ye(Ve+tt-Ge,-1.25,1.25),at=Ye(Xe(.1,.52,Se)+z,-.22,1.15);const Rt=Qe*Xe(1,.94,Se);for(let Ft=0;Ft<9;Ft+=1){Ie.set(Math.sin(je)*Math.cos(at),Math.sin(at),Math.cos(je)*Math.cos(at));let Zt=!1;for(let Pt=1.1;Pt<Rt&&!Zt;Pt+=.55)Zt=fC(te.copy(we).addScaledVector(Ie,Pt),.42);if(!Zt)break;je*=.84,at=Math.min(1.15,at+.07)}Ie.multiplyScalar(Rt).add(we),Ie.y=Math.max(.55,Ie.y),t.position.lerp(Ie,oe?1:yt(9,V)),t.lookAt(we)}const ye=(V,oe)=>{S+=V,s.uTime.value=S,s.uWet.value=Xe(s.uWet.value,Math.min(1,ae*1.3),yt(ae>.1?.7:.16,V)),r.update(V,ae);let Se=0;for(const Ge of L)Se=Math.max(Se,Kt(Ge.to-.02,Ge.to,oe)*Kt(Ge.to+.085,Ge.to+.03,oe)*Ge.hard);Q=Xe(Q,Math.min(1,Se*1.5),yt(.8,V)),l.update(V,oe,Le,Q,we),a.update(l.dusk,s.uWet.value),d.update(V,{x:U,v:k,vx:I,vv:F,water:N,tending:W,rain:ae,calm:n.reducedMotion},l.dusk),c.update(V,ae,Ge=>{const je=c.list[Ge],at=Ye(1-Math.hypot(je.place.x-U,je.place.v-k)/11,0,1);at>.02&&_.play("drip",at*at,We(je.place.x))}),h.update(V),f.update(V,ae,t.position,l.light,i,U,k,u),u.update(V),p.update(V,S,(1-Le)*(1-l.dusk)*Kt(.04,.12,oe),d.at),g.update(S,l.dusk),_.update(V,{t:oe,rain:ae,dusk:l.dusk,growing:W,speed:Ye(Math.hypot(I,F)/ov,0,1),share:r.share})},ge=()=>{R=!1,b=!0,O(),sv(n.hud.canvas),_.play("evening");const V=Math.max(1,Math.round(r.share*100)),oe=xe>0&&gt?"The snail is asleep in the moss.":"Somewhere below, a drip is still falling.";n.end({won:!0,title:"Dusk settles on the wall",reason:`The light goes and the stone keeps a little warmth. ${oe}`,results:[{label:"Wall green",value:`${V}%`},{label:"Drips",value:`${c.reached} of ${c.list.length}`},{label:"Flowers",value:`${m.opened}`},{label:"Shelters",value:`${xe} of ${oa.length}`},{label:"Old things",value:`${de} of ${v.list.length}`},{label:"Dew beads",value:`${he}`}]})},B=new Ee;let $=null,le="";const Y=V=>{if(n.quality==="low"){V.render(e,t);return}if(V.getDrawingBufferSize(B),!$){const Se=new Gn(B.x,B.y,{type:Hn,samples:4});$=new sC(V,Se),$.addPass(new aC(e,t)),$.addPass(new Po(new Ee(B.x/2,B.y/2),.22,.6,1)),$.addPass(new oC)}const oe=`${B.x}x${B.y}`;oe!==le&&(le=oe,$.setPixelRatio(1),$.setSize(B.x,B.y)),$.render()},fe=(V,oe)=>{const Se=oe/Math.max(1,V);t.fov=Se>1.2?62:Se>.8?55:48,Qe=Se>1.2?8.4:7.4,t.updateProjectionMatrix()},Ue=()=>({score:At,progress:Ye(x/sa,0,1),health:1,stats:{water:Math.round(N*100),greenPercent:Math.floor(r.share*1e3)/10,dripsReached:c.reached,dripsTotal:c.list.length,budsWaiting:m.buds,flowersOpen:m.opened,snailMet:M.met?1:0,snailSheltered:xe,thingsFound:de,dewGathered:he,raining:ae>.2?1:0,distance:Math.round(pe*10)/10,wallX:Math.round(U*100)/100,wallUp:Math.round(k*100)/100}});return ce(),q(),{scene:e,camera:t,start:se,update(V,oe){if(!R)return;x=Math.min(sa,x+V);const Se=x/sa;bt=oe.device==="touch"?"Tend":oe.device==="gamepad"?"X":"E",rt=oe.device==="touch"?"Bloom":oe.device==="gamepad"?"the right trigger":"F",ae=st(Se),Le=be(Se),_e(V,oe),Me(V),ne(V,oe),re(V,oe,Se),me(V),L.forEach((at,Rt)=>{ze===Rt*2&&Se>at.from&&(h.dry(),ze+=1),ze===Rt*2+1&&Se>at.to-.01&&(h.settle(i,X),ze+=1)}),O();const Ge=Math.abs(oe.look.x)+Math.abs(oe.look.y)>4e-4;Ve=Ye(Ve-oe.look.x,-1.25,1.25),z=Ye(z-oe.look.y,-.6,.75),qe=Ge?0:qe+V;const je=Math.hypot(I,F);qe>3.5&&je>.25&&(Ve=Xe(Ve,0,yt(.7,V)),z=Xe(z,0,yt(.7,V))),tt=Xe(tt,je>.25?Ye(-I*.55,-.46,.46):tt,yt(.9,V)),ee(V,!1),ye(V,Se),ie(Se),x>=sa&&ge()},idle(V){!b&&!D&&(R=!1,sv(n.hud.canvas),q()),ae=0,Le=Xe(Le,.03,yt(.5,V)),I=0,F=0,W=0;const oe=n.reducedMotion?0:S;Ve=Xe(Ve,b?Math.sin(oe*.07)*.5:-.62+Math.sin(oe*.08)*.26,yt(.8,V)),z=Xe(z,b?.12:.02+Math.sin(oe*.06)*.06,yt(.8,V)),tt=Xe(tt,0,yt(.6,V)),ue=Xe(ue,t.aspect>1.1?2.4:0,yt(1.2,V)),m.update(V,!1),M.update(V,U,k,n.reducedMotion),ee(V,!1),ye(V,b?1:.68)},snapshot:Ue,render:Y,resize:fe}}const YC={title:"Moss",tagline:"A patch of moss, an old stone wall, one day",briefing:"Creep over the stone toward the drips and drink. Set buds, and they open when it rains. Give the snail shelter when the weather is too much for it. The day ends at dusk, and nothing here can go wrong.",theme:{accent:"#c3dc6e",ink:"#f4f1e2",surface:"#141c12"},actions:{primary:"Bloom",use:"Tend"},setup:XC},qC=["primary","secondary","jump","dash","use"],lv=[["Move","W A S D or arrow keys"],["Look","Mouse, or I J K L"]],uv={primary:{keyboard:"Left mouse button or F",controller:"Right trigger"},secondary:{keyboard:"Right mouse button or G",controller:"Left trigger"},jump:{keyboard:"Space",controller:"A"},dash:{keyboard:"Shift",controller:"B"},use:{keyboard:"E",controller:"X"}},gu={KeyF:"primary",KeyG:"secondary",Space:"jump",ShiftLeft:"dash",ShiftRight:"dash",KeyE:"use"},$C={7:"primary",6:"secondary",0:"jump",1:"dash",2:"use"},tf=56,KC=.16;class ZC{constructor(e){this.options=e,this.move={x:0,y:0},this.look={x:0,y:0},this.device="keyboard",this.keys=new Set,this.mouseButtons=new Set,this.touchHeld=new Set,this.tapped=new Set,this.lookPending={x:0,y:0},this.heldNow=new Set,this.heldBefore=new Set,this.stickId=null,this.stickOrigin={x:0,y:0},this.stickVector={x:0,y:0},this.lookTouches=new Map,this.padPauseHeld=!1,this.sawTouch=!1;const{surface:t}=e;window.addEventListener("keydown",r=>{if(r.code==="Escape"||r.code==="KeyP"){e.onPause();return}this.keys.add(r.code),this.tapped.add(r.code),this.device="keyboard",(r.code.startsWith("Arrow")||r.code==="Space")&&r.preventDefault()}),window.addEventListener("keyup",r=>this.keys.delete(r.code)),window.addEventListener("blur",()=>this.releaseAll()),t.addEventListener("contextmenu",r=>r.preventDefault()),window.addEventListener("pointerdown",r=>{r.pointerType==="touch"&&!this.sawTouch&&(this.sawTouch=!0,this.device="touch",e.onTouch())},!0),t.addEventListener("pointerdown",r=>{if(r.pointerType==="touch"){this.sawTouch||(this.sawTouch=!0,e.onTouch()),this.device="touch";const s=t.getBoundingClientRect();this.stickId===null&&r.clientX-s.left<s.width*.45?(this.stickId=r.pointerId,this.stickOrigin={x:r.clientX,y:r.clientY},this.stickVector={x:0,y:0},e.onStick({x:r.clientX-s.left,y:r.clientY-s.top,dx:0,dy:0})):this.lookTouches.set(r.pointerId,{x:r.clientX,y:r.clientY})}else this.device="keyboard",this.mouseButtons.add(r.button);try{t.setPointerCapture(r.pointerId)}catch{}}),t.addEventListener("pointermove",r=>{if(r.pointerType==="touch")if(r.pointerId===this.stickId){const s=r.clientX-this.stickOrigin.x,o=r.clientY-this.stickOrigin.y,a=Math.hypot(s,o)||1,l=Math.min(a,tf);this.stickVector={x:s/a*(l/tf),y:-o/a*(l/tf)};const u=t.getBoundingClientRect();e.onStick({x:this.stickOrigin.x-u.left,y:this.stickOrigin.y-u.top,dx:s/a*l,dy:o/a*l})}else{const s=this.lookTouches.get(r.pointerId);s&&(this.lookPending.x+=(r.clientX-s.x)*.006,this.lookPending.y-=(r.clientY-s.y)*.006,this.lookTouches.set(r.pointerId,{x:r.clientX,y:r.clientY}))}else(document.pointerLockElement===t||this.mouseButtons.size>0)&&(this.lookPending.x+=r.movementX*.0024,this.lookPending.y-=r.movementY*.0024)});const i=r=>{r.pointerType==="touch"?(r.pointerId===this.stickId&&(this.stickId=null,this.stickVector={x:0,y:0},e.onStick(null)),this.lookTouches.delete(r.pointerId)):this.mouseButtons.delete(r.button)};t.addEventListener("pointerup",i),t.addEventListener("pointercancel",i)}setTouchAction(e,t){this.device="touch",t?this.touchHeld.add(e):this.touchHeld.delete(e)}releaseAll(){this.keys.clear(),this.tapped.clear(),this.mouseButtons.clear(),this.touchHeld.clear(),this.stickId=null,this.stickVector={x:0,y:0},this.lookTouches.clear(),this.lookPending={x:0,y:0},this.options.onStick(null)}beginFrame(e){var f,d;const t=this.keys;let i=(t.has("KeyD")||t.has("ArrowRight")?1:0)-(t.has("KeyA")||t.has("ArrowLeft")?1:0),r=(t.has("KeyW")||t.has("ArrowUp")?1:0)-(t.has("KeyS")||t.has("ArrowDown")?1:0),s=this.lookPending.x+((t.has("KeyL")?1:0)-(t.has("KeyJ")?1:0))*2.2*e,o=this.lookPending.y+((t.has("KeyI")?1:0)-(t.has("KeyK")?1:0))*1.6*e;this.lookPending={x:0,y:0};const a=new Set(this.touchHeld);for(const m of t)gu[m]&&a.add(gu[m]);for(const m of this.tapped)gu[m]&&a.add(gu[m]);this.tapped.clear(),this.mouseButtons.has(0)&&a.add("primary"),this.mouseButtons.has(2)&&a.add("secondary"),i+=this.stickVector.x,r+=this.stickVector.y;let l=[];try{typeof navigator.getGamepads=="function"&&(l=navigator.getGamepads())}catch{}let u=!1;for(const m of l){if(!m||!m.connected)continue;const M=E=>Math.abs(m.axes[E]??0)>KC?m.axes[E]:0,v=M(0),p=M(1),g=M(2),_=M(3);let y=v!==0||p!==0||g!==0||_!==0;i+=v,r-=p,s+=g*2.6*e,o-=_*1.8*e;for(const[E,w]of Object.entries($C))(f=m.buttons[Number(E)])!=null&&f.pressed&&(a.add(w),y=!0);(d=m.buttons[9])!=null&&d.pressed&&(u=!0),y&&(this.device="gamepad")}u&&!this.padPauseHeld&&this.options.onPause(),this.padPauseHeld=u;const c=Math.hypot(i,r);c>1&&(i/=c,r/=c);const h=this.options.sensitivity();this.move={x:i,y:r},this.look={x:s*h,y:o*h*(this.options.invertY()?-1:1)},this.heldBefore=this.heldNow,this.heldNow=a}held(e){return this.heldNow.has(e)}pressed(e){return this.heldNow.has(e)&&!this.heldBefore.has(e)}}const JC=[],nf={items:JC},cv=nf==null?void 0:nf.items,wm=(Array.isArray(cv)?cv:[]).filter(n=>!!n&&typeof n.id=="string"&&typeof n.kind=="string"),QC=new Set(wm.map(n=>n.id)),hv=wm.some(n=>n.kind==="coin"),vu={volume:.8,sensitivity:1,invertY:!1,quality:"high",reducedMotion:!1},jC={low:1,medium:1.5,high:2},e3={low:1e6,medium:16e5,high:16e5},$d=new Set,Dn=n=>(n&&$d.size<4e3&&$d.add(n.slice(0,300)),n);Object.defineProperty(window,"__shownText",{value:()=>[...$d],writable:!1,configurable:!1});function Ce(n,e={},t=[]){const i=document.createElement(n);for(const[r,s]of Object.entries(e))r==="text"?i.textContent=String(s):r==="onclick"?i.addEventListener("click",s):r==="oninput"?i.addEventListener("input",s):s!==!1&&s!==null&&s!==void 0&&i.setAttribute(r,s===!0?"":String(s));for(const r of t)r&&i.append(r);return i}async function t3(n,e){var ge;await eM();let t={...vu},i={},r=0;try{const B=JSON.parse(Sn.loadSaved()||"{}");if(B&&typeof B=="object"){const $=B.settings||{};t={volume:typeof $.volume=="number"?Math.min(1,Math.max(0,$.volume)):vu.volume,sensitivity:typeof $.sensitivity=="number"?Math.min(3,Math.max(.2,$.sensitivity)):vu.sensitivity,invertY:$.invertY===!0,quality:["low","medium","high"].includes($.quality)?$.quality:vu.quality,reducedMotion:typeof $.reducedMotion=="boolean"?$.reducedMotion:window.matchMedia("(prefers-reduced-motion: reduce)").matches},B.store&&typeof B.store=="object"&&(i=B.store),typeof B.best=="number"&&Number.isFinite(B.best)&&(r=Math.max(0,Math.floor(B.best)))}}catch{}const s=()=>Sn.save(JSON.stringify({settings:t,store:i,best:r})),o=new URLSearchParams(window.location.search),a=o.has("preview"),l=o.has("still"),u=Ce("canvas",{id:"toki-view",tabindex:0}),c=Ce("canvas",{id:"toki-hud-canvas"}),h=Ce("div",{class:"toki-objective"}),f=Ce("div",{class:"toki-meters"}),d=Ce("div",{class:"toki-counters"}),m=Ce("div",{class:"toki-say",role:"status"}),M=Ce("div",{class:"toki-crosshair",hidden:!0}),v=Ce("div",{class:"toki-say-room"},[m]),p=Ce("div",{id:"toki-hud"},[h,f,d,v,M]),g=Ce("div",{class:"toki-safe"}),_=Ce("div",{class:"toki-stick",hidden:!0},[Ce("div",{class:"toki-knob"})]),y=Ce("div",{class:"toki-touch-buttons",hidden:!0}),E=Ce("button",{id:"toki-pause-button",type:"button","aria-label":"Pause",text:"II",hidden:!0,onclick:()=>Ie()}),w=Ce("div",{id:"toki-screen",hidden:!0}),x=Ce("div",{id:"toki-shell"},[u,c,p,_,y,E,w,g]);x.style.setProperty("--accent",n.theme.accent),x.style.setProperty("--ink",n.theme.ink),x.style.setProperty("--surface",n.theme.surface),e.replaceChildren(x),document.title=n.title;const S=new jb({canvas:u,antialias:t.quality!=="low",powerPreference:"high-performance"});S.shadowMap.enabled=t.quality!=="low",S.shadowMap.type=Cx,S.toneMapping=kc,S.info.autoReset=!1;let R=1,b=0,D=!1;const H=()=>{const B=Math.max(1,(e.clientWidth||1)*(e.clientHeight||1)),$=Math.sqrt(e3[t.quality]/B),le=Math.min(window.devicePixelRatio||1,jC[t.quality],$)*R;Math.abs(le-S.getPixelRatio())>.01&&S.setPixelRatio(le)};H();const X=new AudioContext,L=X.createGain(),U=X.createAnalyser();U.fftSize=512,L.gain.value=t.volume,L.connect(U),U.connect(X.destination);const k=new Float32Array(U.fftSize);let I=0;const F=new Map,N=new Map;let W=0,Z=null,ae=!1;const Le=[],Q=()=>{const B=x.getBoundingClientRect(),$=e.clientWidth||1,le=e.clientHeight||1,Y=ci=>{const Mi=ci.getBoundingClientRect();return Mi.width<1||Mi.height<1?null:Object.freeze({left:Math.floor(Mi.left-B.left),top:Math.floor(Mi.top-B.top),right:Math.ceil(Mi.right-B.left),bottom:Math.ceil(Mi.bottom-B.top)})},fe=window.getComputedStyle(g),Ue=ci=>Math.max(0,Math.round(parseFloat(ci)||0)),V=Object.freeze({top:Ue(fe.paddingTop),right:Ue(fe.paddingRight),bottom:Ue(fe.paddingBottom),left:Ue(fe.paddingLeft)}),oe=window.getComputedStyle(x).getPropertyValue("--toki-shape").trim(),Se=Y(h),Ge=Y(f),je=Y(d),at=Y(v),Rt=Y(y),Ft=Y(E);let Zt=V.left,Pt=V.top,Jn=$-V.right,yi=le-V.bottom;for(const ci of[Se,Ft,je,Ge,at])ci&&(ci.top+ci.bottom<le?Pt=Math.max(Pt,ci.bottom):yi=Math.min(yi,ci.top));return Rt&&Rt.top<yi&&Rt.bottom>Pt&&((Rt.left-Zt)*(yi-Pt)>=(Jn-Zt)*(Rt.top-Pt)?Jn=Math.min(Jn,Rt.left):yi=Rt.top),Jn=Math.max(Zt,Jn),yi=Math.max(Pt,yi),Object.freeze({width:$,height:le,shape:oe==="upright"||oe==="short"?oe:"wide",touch:!E.hidden,inset:V,objective:Se,meters:Ge,counters:je,say:at,actions:Rt,pause:Ft,free:Object.freeze({left:Zt,top:Pt,right:Jn,bottom:yi})})},he={layout(){return Z??(Z=Q())},onLayout(B){typeof B=="function"&&Le.length<8&&Le.push(B)},objective(B){h.textContent!==B&&(Z=null),h.textContent=Dn(B),h.hidden=!B},meter(B,$,le){let Y=F.get(B);if(le===null){Y==null||Y.row.remove(),F.delete(B),Z=null;return}if(!Y){Z=null;const fe=Ce("div",{class:"toki-meter-fill"}),Ue=Ce("div",{class:"toki-meter"},[Ce("span",{text:Dn($)}),Ce("div",{class:"toki-meter-track"},[fe])]);f.append(Ue),Y={row:Ue,fill:fe},F.set(B,Y)}Y.fill.style.width=`${Math.round(Math.min(1,Math.max(0,le))*100)}%`},counter(B,$,le){let Y=N.get(B);if(le===null){Y==null||Y.row.remove(),N.delete(B),Z=null;return}if(!Y){Z=null;const fe=Ce("strong"),Ue=Ce("div",{class:"toki-counter"},[Ce("span",{text:Dn($)}),fe]);d.append(Ue),Y={row:Ue,value:fe},N.set(B,Y)}Y.value.textContent!==le&&((Y.value.textContent||"").length!==le.length&&(Z=null),Y.value.textContent=Dn(le))},say(B,$=4){m.textContent=Dn(B),m.hidden=!B,Z=null,window.clearTimeout(W),B&&(W=window.setTimeout(()=>{m.hidden=!0,Z=null},$*1e3))},crosshair(B){M.hidden=!B},canvas:c},xe=()=>{var B;he.objective("");for(const $ of[...F.keys()])he.meter($,"",null);for(const $ of[...N.keys()])he.counter($,"",null);he.say(""),he.crosshair(!1),(B=c.getContext("2d"))==null||B.clearRect(0,0,c.width,c.height)};let de=a?"preview":"title",pe=!1,Ne={title:"",reason:"",results:[],newBest:!1};const gt=(B,$)=>typeof B=="string"||typeof B=="number"?String(B).replace(/\s+/g," ").trim().slice(0,$):"",ze={renderer:S,audio:{ctx:X,out:L},hud:he,owns:B=>QC.has(B)&&Sn.owns(B),get quality(){return t.quality},get reducedMotion(){return t.reducedMotion},canvas2d(B,$){const le=document.createElement("canvas");return le.width=Math.max(1,Math.min(4096,Math.floor(B))),le.height=Math.max(1,Math.min(4096,Math.floor($))),le},end(B){if(de!=="playing")return;de="ended",pe=!!(B!=null&&B.won),Ke.releaseAll(),bt();const $=Math.max(0,Math.floor(rt.snapshot().score||0)),le=(Array.isArray(B==null?void 0:B.results)?B.results:[]).slice(0,6).map(fe=>({label:gt(fe==null?void 0:fe.label,24),value:gt(fe==null?void 0:fe.value,24)})).filter(fe=>fe.label&&fe.value),Y=$>r;Y&&(r=$,s()),Ne={title:gt(B==null?void 0:B.title,40),reason:gt(B==null?void 0:B.reason,160),results:le,newBest:Y},Sn.gameOver($,pe),ce("ended")},store:{get:B=>i[B],set(B,$){B.length>32||Object.keys(i).length>=16&&!(B in i)||(i[B]=typeof $=="string"?$.slice(0,120):$,s())}}};if(a){const B=(o.get("preview")||"").split(",").filter(Boolean);Sn.setOwnedForPreview(B),p.hidden=!0;const $=new om;$.background=new De(1645345),$.add(new ly(14673663,2105898,1.1));const le=new Wd(16777215,2.4);le.position.set(3,5,4),le.castShadow=!0,$.add(le);const Y=new Wd(10467327,1.2);Y.position.set(-4,2,-3),$.add(Y);const fe=new $e(new bo(1.6,48),new lt({color:2369070,roughness:.9}));fe.rotation.x=-Math.PI/2,fe.receiveShadow=!0,$.add(fe);const Ue=n.preview?n.preview(ze,B):new Et,V=new jr().setFromObject(Ue),oe=V.getSize(new P),Se=V.getCenter(new P),Ge=1.5/Math.max(oe.x,oe.y,oe.z,.001),je=new Et;Ue.position.sub(Se),je.add(Ue),je.scale.setScalar(Ge),je.position.y=oe.y*Ge/2+.02,$.add(je);const at=new ti(38,1,.1,50);at.position.set(2.1,1.5,2.6),at.lookAt(0,.7,0);const Rt=()=>{const Pt=e.clientWidth||1,Jn=e.clientHeight||1;S.setSize(Pt,Jn,!1),at.aspect=Pt/Jn,at.updateProjectionMatrix()};new ResizeObserver(Rt).observe(e),Rt();let Ft=0;const Zt=Pt=>{l||(je.rotation.y=Pt*6e-4),S.info.reset(),S.render($,at),Ft+=1,Sn.report({phase:"preview",score:0,progress:0,health:1,stats:{},tick:Ft,runSeconds:0,fps:0,triangles:S.info.render.triangles,drawCalls:S.info.render.calls,shadows:!0,look:yu,audioPeak:0,camera:[at.position.x,at.position.y,at.position.z],yaw:0,pitch:0,device:"keyboard"}),Ft===3&&Sn.ready(),window.requestAnimationFrame(Zt)};window.requestAnimationFrame(Zt);return}const it=qC.filter(B=>typeof n.actions[B]=="string"),Ke=new ZC({surface:u,sensitivity:()=>t.sensitivity,invertY:()=>t.invertY,onPause:()=>{de==="playing"?Ie():de==="paused"&&qe==="pause"&&Ve()},onTouch:()=>{Qe=!0,ue()},onStick:B=>{_.hidden=!B,B&&(_.style.left=`${B.x}px`,_.style.top=`${B.y}px`,_.firstElementChild.style.transform=`translate(${B.dx}px, ${B.dy}px)`)}});for(const B of it){const $=Ce("button",{type:"button",class:`toki-touch toki-touch-${B}`,text:Dn(n.actions[B])}),le=Y=>fe=>{fe.preventDefault(),Ke.setTouchAction(B,Y)};$.addEventListener("pointerdown",le(!0));for(const Y of["pointerup","pointercancel","pointerleave"])$.addEventListener(Y,le(!1));y.append($)}let Je=!1;const At=()=>{var B;if(Ke.device==="keyboard")try{const $=u.requestPointerLock();(B=$==null?void 0:$.catch)==null||B.call($,()=>{})}catch{}},bt=()=>{document.pointerLockElement&&document.exitPointerLock(),Je=!1};document.addEventListener("pointerlockchange",()=>{document.pointerLockElement===u?Je=!0:Je&&de==="playing"&&(Je=!1,Ie())}),document.addEventListener("visibilitychange",()=>{document.hidden&&de==="playing"&&Ie()}),u.addEventListener("pointerdown",B=>{window.focus(),de==="playing"&&B.pointerType==="mouse"&&At()});const rt=n.setup(ze),vt={};for(const B of n.options||[])vt[B.id]=((ge=B.choices[0])==null?void 0:ge.id)??"";let un=0,te=0;const we=()=>{xe(),Ke.releaseAll(),rt.start({...vt}),un=0,te=0,I=0,de="playing",ce(null),X.resume(),Sn.gameplayStart(),At(),D=!1,b=0},Ie=()=>{de==="playing"&&(de="paused",Ke.releaseAll(),bt(),X.suspend(),ce("pause"))},Ve=()=>{de==="paused"&&(de="playing",ce(null),X.resume(),At())},z=()=>{xe(),de="title",X.resume(),ce("title")};Sn.onPause(()=>Ie()),Sn.onContinue(()=>{de!=="ended"||pe||!hv||!rt.resume||(Ke.releaseAll(),rt.resume(),de="playing",ce(null),X.resume())}),window.addEventListener("keydown",B=>{B.code!=="Enter"||B.repeat||qe!=="title"&&qe!=="ended"&&qe!=="pause"||(B.preventDefault(),qe==="pause"?Ve():we())});const tt=B=>{var $;B&&(window.parent===window||($=navigator.userActivation)!=null&&$.hasBeenActive)&&B.focus({preventScroll:!0})};let qe=null,Qe=!1;function ue(){const B=Qe&&qe===null;y.hidden===B&&(Z=null,ae=!0),y.hidden=!B,E.hidden=!B}let st="title";const be=(B,$,le,Y=!1)=>Ce("button",{id:B,type:"button",class:Y?"toki-button toki-primary":"toki-button",text:$,onclick:le}),We=(B,$,le,Y)=>Ce("div",{class:"toki-field"},[Ce("span",{class:"toki-label",text:B}),Ce("div",{class:"toki-segmented",role:"group","aria-label":B},$.map(fe=>Ce("button",{type:"button",class:"toki-segment","aria-pressed":String(le()===fe.id),text:fe.label,onclick:()=>{Y(fe.id),ce(qe)}})))]),C=(B,$,le,Y,fe,Ue)=>{const V=Ce("input",{type:"range",min:$,max:le,step:Y,value:fe,"aria-label":B,oninput:()=>{Ue(Number(V.value)),s()}});return Ce("label",{class:"toki-field"},[Ce("span",{class:"toki-label",text:B}),V])},T=(B,$,le)=>{const Y=Ce("input",{type:"checkbox","aria-label":B,oninput:()=>{le(Y.checked),s()}});return Y.checked=$,Ce("label",{class:"toki-field toki-toggle"},[Ce("span",{class:"toki-label",text:B}),Y])},q=()=>wm.length>0&&Sn.hasStore()?be("toki-store","Store",()=>Sn.openStore()):null;function ce(B){if(qe=B,ue(),w.hidden=B===null,w.dataset.screen=B??"",p.hidden=de!=="playing"&&de!=="paused",Z=null,B===null){w.replaceChildren(),tt(u);return}let $;if(B==="title")$=Ce("div",{class:"toki-panel toki-title"},[Ce("h1",{text:Dn(n.title)}),Ce("p",{class:"toki-tagline",text:Dn(n.tagline)}),Ce("p",{class:"toki-briefing",text:Dn(n.briefing)}),...(n.options||[]).map(le=>We(Dn(le.label),le.choices.map(Y=>({id:Y.id,label:Dn(Y.label)})),()=>vt[le.id],Y=>{vt[le.id]=Y})),Ce("div",{class:"toki-row"},[be("toki-play","Play",we,!0),q(),be("toki-settings","Settings",()=>{st="title",ce("settings")}),be("toki-controls","Controls",()=>{st="title",ce("controls")})])]);else if(B==="pause")$=Ce("div",{class:"toki-panel"},[Ce("h2",{text:"Paused"}),Ce("div",{class:"toki-column"},[be("toki-resume","Resume",Ve,!0),q(),be("toki-settings","Settings",()=>{st="pause",ce("settings")}),be("toki-controls","Controls",()=>{st="pause",ce("controls")}),be("toki-restart","Restart",we),be("toki-title","Quit to title",z)])]);else if(B==="ended"){const le=Math.max(0,Math.floor(rt.snapshot().score||0)),Y=fe=>fe.toLocaleString("en-US");$=Ce("div",{class:`toki-panel toki-ended ${pe?"toki-won":"toki-lost"}`},[Ce("p",{class:"toki-tagline",text:pe?"Run complete":"Run over"}),Ce("h2",{text:Dn(Ne.title)||(pe?"You made it":"Not this time")}),Ne.reason?Ce("p",{class:"toki-briefing",text:Dn(Ne.reason)}):null,Ce("div",{class:"toki-scoreline"},[Ce("div",{class:"toki-score"},[Ce("span",{class:"toki-label",text:"Score"}),Ce("strong",{text:Y(le)})]),Ce("div",{class:"toki-score toki-best"},[Ce("span",{class:"toki-label",text:Ne.newBest?"New best":"Best"}),Ce("strong",{text:Y(Math.max(r,le))})])]),Ne.results.length?Ce("dl",{class:"toki-results"},Ne.results.flatMap(fe=>[Ce("dt",{text:Dn(fe.label)}),Ce("dd",{text:Dn(fe.value)})])):null,Ce("div",{class:"toki-row"},[be("toki-again","Play again",we,!0),!pe&&hv&&rt.resume&&Sn.hasContinue()?be("toki-continue","Continue",()=>Sn.offerContinue()):null,q(),be("toki-title","Title",z)])])}else if(B==="settings")$=Ce("div",{class:"toki-panel"},[Ce("h2",{text:"Settings"}),C("Volume",0,1,.05,t.volume,le=>{t.volume=le,L.gain.value=le}),C("Look sensitivity",.2,3,.1,t.sensitivity,le=>{t.sensitivity=le}),T("Invert look up and down",t.invertY,le=>{t.invertY=le}),We("Quality",[{id:"low",label:"Low"},{id:"medium",label:"Medium"},{id:"high",label:"High"}],()=>t.quality,le=>{t.quality=le,S.shadowMap.enabled=le!=="low",R=1,D=!1,b=0,H(),s()}),T("Reduce motion",t.reducedMotion,le=>{t.reducedMotion=le}),Ce("div",{class:"toki-row"},[be("toki-back","Back",()=>ce(st),!0)])]);else{const le=[["Move",lv[0][1],"Left stick"],["Look",lv[1][1],"Right stick"],...it.map(Y=>[n.actions[Y],uv[Y].keyboard,uv[Y].controller]),["Pause","Esc or P","Start"]];$=Ce("div",{class:"toki-panel"},[Ce("h2",{text:"Controls"}),Ce("table",{class:"toki-table"},[Ce("thead",{},[Ce("tr",{},[Ce("th",{text:""}),Ce("th",{text:"Keyboard and mouse"}),Ce("th",{text:"Controller"})])]),Ce("tbody",{},le.map(([Y,fe,Ue])=>Ce("tr",{},[Ce("th",{text:Y}),Ce("td",{text:fe}),Ce("td",{text:Ue})])))]),Ce("p",{class:"toki-hint",text:"Touch: drag the left side of the screen to move and the right side to look. Buttons for the actions appear on the right."}),Ce("p",{class:"toki-hint",text:"If the mouse is not captured, hold a mouse button and drag to look."}),Ce("div",{class:"toki-row"},[be("toki-back","Back",()=>ce(st),!0)])])}w.replaceChildren($),w.scrollTop=0,tt($.querySelector(".toki-primary"))}const se=()=>{var le;const B=e.clientWidth||1,$=e.clientHeight||1;H(),S.setSize(B,$,!1),rt.camera.aspect=B/$,rt.camera.updateProjectionMatrix(),c.width=B,c.height=$,Z=null,ae=!0,(le=rt.resize)==null||le.call(rt,B,$)};new ResizeObserver(se).observe(e),se();const _e=new P,Me=new P;let ne=yu;const re=()=>{const B=rt.scene,$={...yu,environment:B.environment!==null,fog:B.fog!==null,post:typeof rt.render=="function"};return B.traverseVisible(le=>{if(le instanceof Gc){$.lights+=1,le.castShadow&&($.shadowLights+=1);return}if(!(le instanceof $e))return;$.meshes+=1,le.castShadow&&($.casters+=1);const Y=Array.isArray(le.material)?le.material[0]:le.material;Y&&(Y instanceof lt?($.lit+=1,(Y.map||Y.bumpMap||Y.normalMap||Y.roughnessMap)&&($.textured+=1),(Y.bumpMap||Y.normalMap)&&($.relief+=1),($.environment||Y.envMap)&&($.reflecting+=1)):Y instanceof Jw||Y instanceof Zw||Y instanceof bg?($.lit+=1,(Y.map||Y.bumpMap||Y.normalMap)&&($.textured+=1),(Y.bumpMap||Y.normalMap)&&($.relief+=1),!(Y instanceof bg)&&Y.envMap&&($.reflecting+=1)):Y instanceof il?$.unlit+=1:$.custom+=1)}),$},me=[];let O=performance.now(),ie=0,ee=0;const ye=B=>{var Se;const $=(B-O)/1e3;O=B;const le=Math.min(Math.max($,0),1/20);if(ee+=1,ae){ae=!1;const Ge=he.layout();for(const je of Le)je(Ge)}de==="playing"?(Ke.beginFrame(le),rt.update(le,Ke),un+=1,te+=le):(de==="title"||de==="ended")&&((Se=rt.idle)==null||Se.call(rt,le)),S.info.reset(),rt.render?rt.render(S):S.render(rt.scene,rt.camera);const Y=$>.25;de!=="paused"&&!Y&&(me.push($),me.length>90&&me.shift());const fe=me.reduce((Ge,je)=>Ge+je,0)/Math.max(1,me.length),Ue=fe>0?1/fe:0;if(ee%6===0&&X.state==="running"){U.getFloatTimeDomainData(k);let Ge=0;for(let je=0;je<k.length;je+=1)Ge+=k[je]*k[je];I=Math.max(I,Math.sqrt(Ge/k.length))}if(Y)ie=0;else if(de!=="paused"&&me.length>=45&&!D){if(b>0)Ue<b*1.1&&(D=!0,R=1,H(),me.length=0),b=0,ie=0;else if(ie=Ue<50?ie+$:0,ie>1.5&&R>.5){const Ge=R===1;Ge&&(b=Ue),R=Math.max(.5,R*(Ge?.7:.85)),H(),ie=0,me.length=0}}(ee===2||ee%60===0)&&(ne=re());const V=rt.snapshot();rt.camera.getWorldPosition(Me),rt.camera.getWorldDirection(_e);const oe={phase:de,score:Math.max(0,Math.floor(V.score||0)),progress:Math.min(1,Math.max(0,V.progress||0)),health:Math.min(1,Math.max(0,V.health??1)),stats:V.stats||{},tick:un,runSeconds:te,fps:Ue,triangles:S.info.render.triangles,drawCalls:S.info.render.calls,shadows:S.shadowMap.enabled,look:ne,audioPeak:I,camera:[Me.x,Me.y,Me.z],yaw:Math.atan2(_e.x,_e.z),pitch:Math.asin(Math.max(-1,Math.min(1,_e.y))),device:Ke.device};Sn.report(oe),ee===2&&Sn.ready(),window.requestAnimationFrame(ye)};ce("title"),window.requestAnimationFrame(ye)}function n3(){const n=ga.useRef(null),e=ga.useRef(!1);return ga.useEffect(()=>{e.current||!n.current||(e.current=!0,t3(YC,n.current))},[]),wv.jsx("div",{id:"game-root",ref:n,style:{width:"100%",height:"100%"}})}bx(document.getElementById("root")).render(wv.jsx(n3,{}));
