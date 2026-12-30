(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const r of document.querySelectorAll('link[rel="modulepreload"]'))i(r);new MutationObserver(r=>{for(const s of r)if(s.type==="childList")for(const o of s.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&i(o)}).observe(document,{childList:!0,subtree:!0});function t(r){const s={};return r.integrity&&(s.integrity=r.integrity),r.referrerPolicy&&(s.referrerPolicy=r.referrerPolicy),r.crossOrigin==="use-credentials"?s.credentials="include":r.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function i(r){if(r.ep)return;r.ep=!0;const s=t(r);fetch(r.href,s)}})();var u_={exports:{}},jc={},c_={exports:{}},gt={};/**
 * @license React
 * react.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var kl=Symbol.for("react.element"),Py=Symbol.for("react.portal"),Ly=Symbol.for("react.fragment"),Iy=Symbol.for("react.strict_mode"),Ny=Symbol.for("react.profiler"),Dy=Symbol.for("react.provider"),Uy=Symbol.for("react.context"),Fy=Symbol.for("react.forward_ref"),Oy=Symbol.for("react.suspense"),ky=Symbol.for("react.memo"),zy=Symbol.for("react.lazy"),y0=Symbol.iterator;function By(n){return n===null||typeof n!="object"?null:(n=y0&&n[y0]||n["@@iterator"],typeof n=="function"?n:null)}var h_={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},f_=Object.assign,d_={};function ia(n,e,t){this.props=n,this.context=e,this.refs=d_,this.updater=t||h_}ia.prototype.isReactComponent={};ia.prototype.setState=function(n,e){if(typeof n!="object"&&typeof n!="function"&&n!=null)throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,n,e,"setState")};ia.prototype.forceUpdate=function(n){this.updater.enqueueForceUpdate(this,n,"forceUpdate")};function p_(){}p_.prototype=ia.prototype;function Bp(n,e,t){this.props=n,this.context=e,this.refs=d_,this.updater=t||h_}var Hp=Bp.prototype=new p_;Hp.constructor=Bp;f_(Hp,ia.prototype);Hp.isPureReactComponent=!0;var M0=Array.isArray,m_=Object.prototype.hasOwnProperty,Gp={current:null},g_={key:!0,ref:!0,__self:!0,__source:!0};function v_(n,e,t){var i,r={},s=null,o=null;if(e!=null)for(i in e.ref!==void 0&&(o=e.ref),e.key!==void 0&&(s=""+e.key),e)m_.call(e,i)&&!g_.hasOwnProperty(i)&&(r[i]=e[i]);var a=arguments.length-2;if(a===1)r.children=t;else if(1<a){for(var l=Array(a),u=0;u<a;u++)l[u]=arguments[u+2];r.children=l}if(n&&n.defaultProps)for(i in a=n.defaultProps,a)r[i]===void 0&&(r[i]=a[i]);return{$$typeof:kl,type:n,key:s,ref:o,props:r,_owner:Gp.current}}function Hy(n,e){return{$$typeof:kl,type:n.type,key:e,ref:n.ref,props:n.props,_owner:n._owner}}function Vp(n){return typeof n=="object"&&n!==null&&n.$$typeof===kl}function Gy(n){var e={"=":"=0",":":"=2"};return"$"+n.replace(/[=:]/g,function(t){return e[t]})}var S0=/\/+/g;function Lh(n,e){return typeof n=="object"&&n!==null&&n.key!=null?Gy(""+n.key):e.toString(36)}function Xu(n,e,t,i,r){var s=typeof n;(s==="undefined"||s==="boolean")&&(n=null);var o=!1;if(n===null)o=!0;else switch(s){case"string":case"number":o=!0;break;case"object":switch(n.$$typeof){case kl:case Py:o=!0}}if(o)return o=n,r=r(o),n=i===""?"."+Lh(o,0):i,M0(r)?(t="",n!=null&&(t=n.replace(S0,"$&/")+"/"),Xu(r,e,t,"",function(u){return u})):r!=null&&(Vp(r)&&(r=Hy(r,t+(!r.key||o&&o.key===r.key?"":(""+r.key).replace(S0,"$&/")+"/")+n)),e.push(r)),1;if(o=0,i=i===""?".":i+":",M0(n))for(var a=0;a<n.length;a++){s=n[a];var l=i+Lh(s,a);o+=Xu(s,e,t,l,r)}else if(l=By(n),typeof l=="function")for(n=l.call(n),a=0;!(s=n.next()).done;)s=s.value,l=i+Lh(s,a++),o+=Xu(s,e,t,l,r);else if(s==="object")throw e=String(n),Error("Objects are not valid as a React child (found: "+(e==="[object Object]"?"object with keys {"+Object.keys(n).join(", ")+"}":e)+"). If you meant to render a collection of children, use an array instead.");return o}function Xl(n,e,t){if(n==null)return n;var i=[],r=0;return Xu(n,i,"","",function(s){return e.call(t,s,r++)}),i}function Vy(n){if(n._status===-1){var e=n._result;e=e(),e.then(function(t){(n._status===0||n._status===-1)&&(n._status=1,n._result=t)},function(t){(n._status===0||n._status===-1)&&(n._status=2,n._result=t)}),n._status===-1&&(n._status=0,n._result=e)}if(n._status===1)return n._result.default;throw n._result}var Kn={current:null},Yu={transition:null},Wy={ReactCurrentDispatcher:Kn,ReactCurrentBatchConfig:Yu,ReactCurrentOwner:Gp};function __(){throw Error("act(...) is not supported in production builds of React.")}gt.Children={map:Xl,forEach:function(n,e,t){Xl(n,function(){e.apply(this,arguments)},t)},count:function(n){var e=0;return Xl(n,function(){e++}),e},toArray:function(n){return Xl(n,function(e){return e})||[]},only:function(n){if(!Vp(n))throw Error("React.Children.only expected to receive a single React element child.");return n}};gt.Component=ia;gt.Fragment=Ly;gt.Profiler=Ny;gt.PureComponent=Bp;gt.StrictMode=Iy;gt.Suspense=Oy;gt.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=Wy;gt.act=__;gt.cloneElement=function(n,e,t){if(n==null)throw Error("React.cloneElement(...): The argument must be a React element, but you passed "+n+".");var i=f_({},n.props),r=n.key,s=n.ref,o=n._owner;if(e!=null){if(e.ref!==void 0&&(s=e.ref,o=Gp.current),e.key!==void 0&&(r=""+e.key),n.type&&n.type.defaultProps)var a=n.type.defaultProps;for(l in e)m_.call(e,l)&&!g_.hasOwnProperty(l)&&(i[l]=e[l]===void 0&&a!==void 0?a[l]:e[l])}var l=arguments.length-2;if(l===1)i.children=t;else if(1<l){a=Array(l);for(var u=0;u<l;u++)a[u]=arguments[u+2];i.children=a}return{$$typeof:kl,type:n.type,key:r,ref:s,props:i,_owner:o}};gt.createContext=function(n){return n={$$typeof:Uy,_currentValue:n,_currentValue2:n,_threadCount:0,Provider:null,Consumer:null,_defaultValue:null,_globalName:null},n.Provider={$$typeof:Dy,_context:n},n.Consumer=n};gt.createElement=v_;gt.createFactory=function(n){var e=v_.bind(null,n);return e.type=n,e};gt.createRef=function(){return{current:null}};gt.forwardRef=function(n){return{$$typeof:Fy,render:n}};gt.isValidElement=Vp;gt.lazy=function(n){return{$$typeof:zy,_payload:{_status:-1,_result:n},_init:Vy}};gt.memo=function(n,e){return{$$typeof:ky,type:n,compare:e===void 0?null:e}};gt.startTransition=function(n){var e=Yu.transition;Yu.transition={};try{n()}finally{Yu.transition=e}};gt.unstable_act=__;gt.useCallback=function(n,e){return Kn.current.useCallback(n,e)};gt.useContext=function(n){return Kn.current.useContext(n)};gt.useDebugValue=function(){};gt.useDeferredValue=function(n){return Kn.current.useDeferredValue(n)};gt.useEffect=function(n,e){return Kn.current.useEffect(n,e)};gt.useId=function(){return Kn.current.useId()};gt.useImperativeHandle=function(n,e,t){return Kn.current.useImperativeHandle(n,e,t)};gt.useInsertionEffect=function(n,e){return Kn.current.useInsertionEffect(n,e)};gt.useLayoutEffect=function(n,e){return Kn.current.useLayoutEffect(n,e)};gt.useMemo=function(n,e){return Kn.current.useMemo(n,e)};gt.useReducer=function(n,e,t){return Kn.current.useReducer(n,e,t)};gt.useRef=function(n){return Kn.current.useRef(n)};gt.useState=function(n){return Kn.current.useState(n)};gt.useSyncExternalStore=function(n,e,t){return Kn.current.useSyncExternalStore(n,e,t)};gt.useTransition=function(){return Kn.current.useTransition()};gt.version="18.3.1";c_.exports=gt;var Ha=c_.exports;/**
 * @license React
 * react-jsx-runtime.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Xy=Ha,Yy=Symbol.for("react.element"),qy=Symbol.for("react.fragment"),$y=Object.prototype.hasOwnProperty,Ky=Xy.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,Zy={key:!0,ref:!0,__self:!0,__source:!0};function x_(n,e,t){var i,r={},s=null,o=null;t!==void 0&&(s=""+t),e.key!==void 0&&(s=""+e.key),e.ref!==void 0&&(o=e.ref);for(i in e)$y.call(e,i)&&!Zy.hasOwnProperty(i)&&(r[i]=e[i]);if(n&&n.defaultProps)for(i in e=n.defaultProps,e)r[i]===void 0&&(r[i]=e[i]);return{$$typeof:Yy,type:n,key:s,ref:o,props:r,_owner:Ky.current}}jc.Fragment=qy;jc.jsx=x_;jc.jsxs=x_;u_.exports=jc;var y_=u_.exports;const qu={meshes:0,lit:0,unlit:0,custom:0,textured:0,relief:0,reflecting:0,lights:0,shadowLights:0,casters:0,environment:!1,fog:!1,post:!1},Jy="arcade-sdk",Qy="arcade-host",M_=2,qf=/^[a-z][a-z0-9-]{1,23}$/,S_=4096;let $u={phase:"title",score:0,progress:0,health:1,stats:{},tick:0,runSeconds:0,fps:0,triangles:0,drawCalls:0,shadows:!1,look:qu,audioPeak:0,camera:[0,0,0],yaw:0,pitch:0,device:"keyboard"},w0=!1,$f=new Set,Kf="",Zf=null,Ga=!1,Jf=null,Ia=!1,Ku="",Na=null;function ws(n){window.parent!==window&&window.parent.postMessage({ns:Jy,v:M_,...n},"*")}window.addEventListener("message",n=>{if(window.parent===window||n.source!==window.parent)return;const e=n.data;!e||typeof e!="object"||e.ns!==Qy||e.v!==M_||(e.type==="inventory"&&Array.isArray(e.owned)&&e.owned.length<=16?($f=new Set(e.owned.filter(t=>typeof t=="string"&&qf.test(t))),typeof e.saved=="string"&&e.saved.length<=S_&&(Kf=e.saved),Ia=e.store===!0,Ku=typeof e.coin=="string"&&qf.test(e.coin)?e.coin:"",Na==null||Na(),Na=null):e.type==="continue"&&Ga&&Zf?(Ga=!1,Zf()):e.type==="pause"&&Jf&&Jf())});function jy(n=600){return window.parent===window?Promise.resolve():new Promise(e=>{const t=window.setTimeout(e,n);Na=()=>{window.clearTimeout(t),e()},ws({type:"hello"})})}const En={ready(){w0||(w0=!0,ws({type:"ready"}))},gameplayStart(){Ga=!1,ws({type:"gameplayStart"})},gameOver(n,e){Ga=!e,ws({type:"gameOver",score:Number.isFinite(n)?Math.max(0,Math.floor(n)):0,won:!!e})},report(n){$u=n},owns(n){return $f.has(n)},setOwnedForPreview(n){$f=new Set(n.filter(e=>qf.test(e)))},onContinue(n){Zf=n},onPause(n){Jf=n},hasStore(){return Ia},hasContinue(){return Ia&&Ku!==""},openStore(){Ia&&ws({type:"store"})},offerContinue(){Ia&&Ku&&Ga&&ws({type:"store",item:Ku})},loadSaved(){return Kf},save(n){n.length>S_||(Kf=n,ws({type:"save",data:n}))}};Object.defineProperty(window,"__gameState",{value:()=>({...$u,stats:{...$u.stats},camera:[...$u.camera]}),writable:!1,configurable:!1});var w_={exports:{}},vi={},E_={exports:{}},T_={};/**
 * @license React
 * scheduler.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */(function(n){function e(O,N){var D=O.length;O.push(N);e:for(;0<D;){var G=D-1>>>1,Z=O[G];if(0<r(Z,N))O[G]=N,O[D]=Z,D=G;else break e}}function t(O){return O.length===0?null:O[0]}function i(O){if(O.length===0)return null;var N=O[0],D=O.pop();if(D!==N){O[0]=D;e:for(var G=0,Z=O.length,te=Z>>>1;G<te;){var V=2*(G+1)-1,fe=O[V],Te=V+1,ue=O[Te];if(0>r(fe,D))Te<Z&&0>r(ue,fe)?(O[G]=ue,O[Te]=D,G=Te):(O[G]=fe,O[V]=D,G=V);else if(Te<Z&&0>r(ue,D))O[G]=ue,O[Te]=D,G=Te;else break e}}return N}function r(O,N){var D=O.sortIndex-N.sortIndex;return D!==0?D:O.id-N.id}if(typeof performance=="object"&&typeof performance.now=="function"){var s=performance;n.unstable_now=function(){return s.now()}}else{var o=Date,a=o.now();n.unstable_now=function(){return o.now()-a}}var l=[],u=[],c=1,h=null,f=3,p=!1,m=!1,M=!1,g=typeof setTimeout=="function"?setTimeout:null,d=typeof clearTimeout=="function"?clearTimeout:null,v=typeof setImmediate<"u"?setImmediate:null;typeof navigator<"u"&&navigator.scheduling!==void 0&&navigator.scheduling.isInputPending!==void 0&&navigator.scheduling.isInputPending.bind(navigator.scheduling);function y(O){for(var N=t(u);N!==null;){if(N.callback===null)i(u);else if(N.startTime<=O)i(u),N.sortIndex=N.expirationTime,e(l,N);else break;N=t(u)}}function x(O){if(M=!1,y(O),!m)if(t(l)!==null)m=!0,ee(E);else{var N=t(u);N!==null&&Y(x,N.startTime-O)}}function E(O,N){m=!1,M&&(M=!1,d(S),S=-1),p=!0;var D=f;try{for(y(N),h=t(l);h!==null&&(!(h.expirationTime>N)||O&&!I());){var G=h.callback;if(typeof G=="function"){h.callback=null,f=h.priorityLevel;var Z=G(h.expirationTime<=N);N=n.unstable_now(),typeof Z=="function"?h.callback=Z:h===t(l)&&i(l),y(N)}else i(l);h=t(l)}if(h!==null)var te=!0;else{var V=t(u);V!==null&&Y(x,V.startTime-N),te=!1}return te}finally{h=null,f=D,p=!1}}var T=!1,_=null,S=-1,R=5,b=-1;function I(){return!(n.unstable_now()-b<R)}function k(){if(_!==null){var O=n.unstable_now();b=O;var N=!0;try{N=_(!0,O)}finally{N?X():(T=!1,_=null)}}else T=!1}var X;if(typeof v=="function")X=function(){v(k)};else if(typeof MessageChannel<"u"){var U=new MessageChannel,q=U.port2;U.port1.onmessage=k,X=function(){q.postMessage(null)}}else X=function(){g(k,0)};function ee(O){_=O,T||(T=!0,X())}function Y(O,N){S=g(function(){O(n.unstable_now())},N)}n.unstable_IdlePriority=5,n.unstable_ImmediatePriority=1,n.unstable_LowPriority=4,n.unstable_NormalPriority=3,n.unstable_Profiling=null,n.unstable_UserBlockingPriority=2,n.unstable_cancelCallback=function(O){O.callback=null},n.unstable_continueExecution=function(){m||p||(m=!0,ee(E))},n.unstable_forceFrameRate=function(O){0>O||125<O?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):R=0<O?Math.floor(1e3/O):5},n.unstable_getCurrentPriorityLevel=function(){return f},n.unstable_getFirstCallbackNode=function(){return t(l)},n.unstable_next=function(O){switch(f){case 1:case 2:case 3:var N=3;break;default:N=f}var D=f;f=N;try{return O()}finally{f=D}},n.unstable_pauseExecution=function(){},n.unstable_requestPaint=function(){},n.unstable_runWithPriority=function(O,N){switch(O){case 1:case 2:case 3:case 4:case 5:break;default:O=3}var D=f;f=O;try{return N()}finally{f=D}},n.unstable_scheduleCallback=function(O,N,D){var G=n.unstable_now();switch(typeof D=="object"&&D!==null?(D=D.delay,D=typeof D=="number"&&0<D?G+D:G):D=G,O){case 1:var Z=-1;break;case 2:Z=250;break;case 5:Z=1073741823;break;case 4:Z=1e4;break;default:Z=5e3}return Z=D+Z,O={id:c++,callback:N,priorityLevel:O,startTime:D,expirationTime:Z,sortIndex:-1},D>G?(O.sortIndex=D,e(u,O),t(l)===null&&O===t(u)&&(M?(d(S),S=-1):M=!0,Y(x,D-G))):(O.sortIndex=Z,e(l,O),m||p||(m=!0,ee(E))),O},n.unstable_shouldYield=I,n.unstable_wrapCallback=function(O){var N=f;return function(){var D=f;f=N;try{return O.apply(this,arguments)}finally{f=D}}}})(T_);E_.exports=T_;var eM=E_.exports;/**
 * @license React
 * react-dom.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var tM=Ha,mi=eM;function we(n){for(var e="https://reactjs.org/docs/error-decoder.html?invariant="+n,t=1;t<arguments.length;t++)e+="&args[]="+encodeURIComponent(arguments[t]);return"Minified React error #"+n+"; visit "+e+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}var A_=new Set,sl={};function Xs(n,e){Go(n,e),Go(n+"Capture",e)}function Go(n,e){for(sl[n]=e,n=0;n<e.length;n++)A_.add(e[n])}var Er=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),Qf=Object.prototype.hasOwnProperty,nM=/^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/,E0={},T0={};function iM(n){return Qf.call(T0,n)?!0:Qf.call(E0,n)?!1:nM.test(n)?T0[n]=!0:(E0[n]=!0,!1)}function rM(n,e,t,i){if(t!==null&&t.type===0)return!1;switch(typeof e){case"function":case"symbol":return!0;case"boolean":return i?!1:t!==null?!t.acceptsBooleans:(n=n.toLowerCase().slice(0,5),n!=="data-"&&n!=="aria-");default:return!1}}function sM(n,e,t,i){if(e===null||typeof e>"u"||rM(n,e,t,i))return!0;if(i)return!1;if(t!==null)switch(t.type){case 3:return!e;case 4:return e===!1;case 5:return isNaN(e);case 6:return isNaN(e)||1>e}return!1}function Zn(n,e,t,i,r,s,o){this.acceptsBooleans=e===2||e===3||e===4,this.attributeName=i,this.attributeNamespace=r,this.mustUseProperty=t,this.propertyName=n,this.type=e,this.sanitizeURL=s,this.removeEmptyString=o}var xn={};"children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(n){xn[n]=new Zn(n,0,!1,n,null,!1,!1)});[["acceptCharset","accept-charset"],["className","class"],["htmlFor","for"],["httpEquiv","http-equiv"]].forEach(function(n){var e=n[0];xn[e]=new Zn(e,1,!1,n[1],null,!1,!1)});["contentEditable","draggable","spellCheck","value"].forEach(function(n){xn[n]=new Zn(n,2,!1,n.toLowerCase(),null,!1,!1)});["autoReverse","externalResourcesRequired","focusable","preserveAlpha"].forEach(function(n){xn[n]=new Zn(n,2,!1,n,null,!1,!1)});"allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(n){xn[n]=new Zn(n,3,!1,n.toLowerCase(),null,!1,!1)});["checked","multiple","muted","selected"].forEach(function(n){xn[n]=new Zn(n,3,!0,n,null,!1,!1)});["capture","download"].forEach(function(n){xn[n]=new Zn(n,4,!1,n,null,!1,!1)});["cols","rows","size","span"].forEach(function(n){xn[n]=new Zn(n,6,!1,n,null,!1,!1)});["rowSpan","start"].forEach(function(n){xn[n]=new Zn(n,5,!1,n.toLowerCase(),null,!1,!1)});var Wp=/[\-:]([a-z])/g;function Xp(n){return n[1].toUpperCase()}"accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(n){var e=n.replace(Wp,Xp);xn[e]=new Zn(e,1,!1,n,null,!1,!1)});"xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(n){var e=n.replace(Wp,Xp);xn[e]=new Zn(e,1,!1,n,"http://www.w3.org/1999/xlink",!1,!1)});["xml:base","xml:lang","xml:space"].forEach(function(n){var e=n.replace(Wp,Xp);xn[e]=new Zn(e,1,!1,n,"http://www.w3.org/XML/1998/namespace",!1,!1)});["tabIndex","crossOrigin"].forEach(function(n){xn[n]=new Zn(n,1,!1,n.toLowerCase(),null,!1,!1)});xn.xlinkHref=new Zn("xlinkHref",1,!1,"xlink:href","http://www.w3.org/1999/xlink",!0,!1);["src","href","action","formAction"].forEach(function(n){xn[n]=new Zn(n,1,!1,n.toLowerCase(),null,!0,!0)});function Yp(n,e,t,i){var r=xn.hasOwnProperty(e)?xn[e]:null;(r!==null?r.type!==0:i||!(2<e.length)||e[0]!=="o"&&e[0]!=="O"||e[1]!=="n"&&e[1]!=="N")&&(sM(e,t,r,i)&&(t=null),i||r===null?iM(e)&&(t===null?n.removeAttribute(e):n.setAttribute(e,""+t)):r.mustUseProperty?n[r.propertyName]=t===null?r.type===3?!1:"":t:(e=r.attributeName,i=r.attributeNamespace,t===null?n.removeAttribute(e):(r=r.type,t=r===3||r===4&&t===!0?"":""+t,i?n.setAttributeNS(i,e,t):n.setAttribute(e,t))))}var Cr=tM.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED,Yl=Symbol.for("react.element"),wo=Symbol.for("react.portal"),Eo=Symbol.for("react.fragment"),qp=Symbol.for("react.strict_mode"),jf=Symbol.for("react.profiler"),b_=Symbol.for("react.provider"),C_=Symbol.for("react.context"),$p=Symbol.for("react.forward_ref"),ed=Symbol.for("react.suspense"),td=Symbol.for("react.suspense_list"),Kp=Symbol.for("react.memo"),kr=Symbol.for("react.lazy"),R_=Symbol.for("react.offscreen"),A0=Symbol.iterator;function ha(n){return n===null||typeof n!="object"?null:(n=A0&&n[A0]||n["@@iterator"],typeof n=="function"?n:null)}var Wt=Object.assign,Ih;function Da(n){if(Ih===void 0)try{throw Error()}catch(t){var e=t.stack.trim().match(/\n( *(at )?)/);Ih=e&&e[1]||""}return`
`+Ih+n}var Nh=!1;function Dh(n,e){if(!n||Nh)return"";Nh=!0;var t=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{if(e)if(e=function(){throw Error()},Object.defineProperty(e.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(e,[])}catch(u){var i=u}Reflect.construct(n,[],e)}else{try{e.call()}catch(u){i=u}n.call(e.prototype)}else{try{throw Error()}catch(u){i=u}n()}}catch(u){if(u&&i&&typeof u.stack=="string"){for(var r=u.stack.split(`
`),s=i.stack.split(`
`),o=r.length-1,a=s.length-1;1<=o&&0<=a&&r[o]!==s[a];)a--;for(;1<=o&&0<=a;o--,a--)if(r[o]!==s[a]){if(o!==1||a!==1)do if(o--,a--,0>a||r[o]!==s[a]){var l=`
`+r[o].replace(" at new "," at ");return n.displayName&&l.includes("<anonymous>")&&(l=l.replace("<anonymous>",n.displayName)),l}while(1<=o&&0<=a);break}}}finally{Nh=!1,Error.prepareStackTrace=t}return(n=n?n.displayName||n.name:"")?Da(n):""}function oM(n){switch(n.tag){case 5:return Da(n.type);case 16:return Da("Lazy");case 13:return Da("Suspense");case 19:return Da("SuspenseList");case 0:case 2:case 15:return n=Dh(n.type,!1),n;case 11:return n=Dh(n.type.render,!1),n;case 1:return n=Dh(n.type,!0),n;default:return""}}function nd(n){if(n==null)return null;if(typeof n=="function")return n.displayName||n.name||null;if(typeof n=="string")return n;switch(n){case Eo:return"Fragment";case wo:return"Portal";case jf:return"Profiler";case qp:return"StrictMode";case ed:return"Suspense";case td:return"SuspenseList"}if(typeof n=="object")switch(n.$$typeof){case C_:return(n.displayName||"Context")+".Consumer";case b_:return(n._context.displayName||"Context")+".Provider";case $p:var e=n.render;return n=n.displayName,n||(n=e.displayName||e.name||"",n=n!==""?"ForwardRef("+n+")":"ForwardRef"),n;case Kp:return e=n.displayName||null,e!==null?e:nd(n.type)||"Memo";case kr:e=n._payload,n=n._init;try{return nd(n(e))}catch{}}return null}function aM(n){var e=n.type;switch(n.tag){case 24:return"Cache";case 9:return(e.displayName||"Context")+".Consumer";case 10:return(e._context.displayName||"Context")+".Provider";case 18:return"DehydratedFragment";case 11:return n=e.render,n=n.displayName||n.name||"",e.displayName||(n!==""?"ForwardRef("+n+")":"ForwardRef");case 7:return"Fragment";case 5:return e;case 4:return"Portal";case 3:return"Root";case 6:return"Text";case 16:return nd(e);case 8:return e===qp?"StrictMode":"Mode";case 22:return"Offscreen";case 12:return"Profiler";case 21:return"Scope";case 13:return"Suspense";case 19:return"SuspenseList";case 25:return"TracingMarker";case 1:case 0:case 17:case 2:case 14:case 15:if(typeof e=="function")return e.displayName||e.name||null;if(typeof e=="string")return e}return null}function rs(n){switch(typeof n){case"boolean":case"number":case"string":case"undefined":return n;case"object":return n;default:return""}}function P_(n){var e=n.type;return(n=n.nodeName)&&n.toLowerCase()==="input"&&(e==="checkbox"||e==="radio")}function lM(n){var e=P_(n)?"checked":"value",t=Object.getOwnPropertyDescriptor(n.constructor.prototype,e),i=""+n[e];if(!n.hasOwnProperty(e)&&typeof t<"u"&&typeof t.get=="function"&&typeof t.set=="function"){var r=t.get,s=t.set;return Object.defineProperty(n,e,{configurable:!0,get:function(){return r.call(this)},set:function(o){i=""+o,s.call(this,o)}}),Object.defineProperty(n,e,{enumerable:t.enumerable}),{getValue:function(){return i},setValue:function(o){i=""+o},stopTracking:function(){n._valueTracker=null,delete n[e]}}}}function ql(n){n._valueTracker||(n._valueTracker=lM(n))}function L_(n){if(!n)return!1;var e=n._valueTracker;if(!e)return!0;var t=e.getValue(),i="";return n&&(i=P_(n)?n.checked?"true":"false":n.value),n=i,n!==t?(e.setValue(n),!0):!1}function mc(n){if(n=n||(typeof document<"u"?document:void 0),typeof n>"u")return null;try{return n.activeElement||n.body}catch{return n.body}}function id(n,e){var t=e.checked;return Wt({},e,{defaultChecked:void 0,defaultValue:void 0,value:void 0,checked:t??n._wrapperState.initialChecked})}function b0(n,e){var t=e.defaultValue==null?"":e.defaultValue,i=e.checked!=null?e.checked:e.defaultChecked;t=rs(e.value!=null?e.value:t),n._wrapperState={initialChecked:i,initialValue:t,controlled:e.type==="checkbox"||e.type==="radio"?e.checked!=null:e.value!=null}}function I_(n,e){e=e.checked,e!=null&&Yp(n,"checked",e,!1)}function rd(n,e){I_(n,e);var t=rs(e.value),i=e.type;if(t!=null)i==="number"?(t===0&&n.value===""||n.value!=t)&&(n.value=""+t):n.value!==""+t&&(n.value=""+t);else if(i==="submit"||i==="reset"){n.removeAttribute("value");return}e.hasOwnProperty("value")?sd(n,e.type,t):e.hasOwnProperty("defaultValue")&&sd(n,e.type,rs(e.defaultValue)),e.checked==null&&e.defaultChecked!=null&&(n.defaultChecked=!!e.defaultChecked)}function C0(n,e,t){if(e.hasOwnProperty("value")||e.hasOwnProperty("defaultValue")){var i=e.type;if(!(i!=="submit"&&i!=="reset"||e.value!==void 0&&e.value!==null))return;e=""+n._wrapperState.initialValue,t||e===n.value||(n.value=e),n.defaultValue=e}t=n.name,t!==""&&(n.name=""),n.defaultChecked=!!n._wrapperState.initialChecked,t!==""&&(n.name=t)}function sd(n,e,t){(e!=="number"||mc(n.ownerDocument)!==n)&&(t==null?n.defaultValue=""+n._wrapperState.initialValue:n.defaultValue!==""+t&&(n.defaultValue=""+t))}var Ua=Array.isArray;function Uo(n,e,t,i){if(n=n.options,e){e={};for(var r=0;r<t.length;r++)e["$"+t[r]]=!0;for(t=0;t<n.length;t++)r=e.hasOwnProperty("$"+n[t].value),n[t].selected!==r&&(n[t].selected=r),r&&i&&(n[t].defaultSelected=!0)}else{for(t=""+rs(t),e=null,r=0;r<n.length;r++){if(n[r].value===t){n[r].selected=!0,i&&(n[r].defaultSelected=!0);return}e!==null||n[r].disabled||(e=n[r])}e!==null&&(e.selected=!0)}}function od(n,e){if(e.dangerouslySetInnerHTML!=null)throw Error(we(91));return Wt({},e,{value:void 0,defaultValue:void 0,children:""+n._wrapperState.initialValue})}function R0(n,e){var t=e.value;if(t==null){if(t=e.children,e=e.defaultValue,t!=null){if(e!=null)throw Error(we(92));if(Ua(t)){if(1<t.length)throw Error(we(93));t=t[0]}e=t}e==null&&(e=""),t=e}n._wrapperState={initialValue:rs(t)}}function N_(n,e){var t=rs(e.value),i=rs(e.defaultValue);t!=null&&(t=""+t,t!==n.value&&(n.value=t),e.defaultValue==null&&n.defaultValue!==t&&(n.defaultValue=t)),i!=null&&(n.defaultValue=""+i)}function P0(n){var e=n.textContent;e===n._wrapperState.initialValue&&e!==""&&e!==null&&(n.value=e)}function D_(n){switch(n){case"svg":return"http://www.w3.org/2000/svg";case"math":return"http://www.w3.org/1998/Math/MathML";default:return"http://www.w3.org/1999/xhtml"}}function ad(n,e){return n==null||n==="http://www.w3.org/1999/xhtml"?D_(e):n==="http://www.w3.org/2000/svg"&&e==="foreignObject"?"http://www.w3.org/1999/xhtml":n}var $l,U_=function(n){return typeof MSApp<"u"&&MSApp.execUnsafeLocalFunction?function(e,t,i,r){MSApp.execUnsafeLocalFunction(function(){return n(e,t,i,r)})}:n}(function(n,e){if(n.namespaceURI!=="http://www.w3.org/2000/svg"||"innerHTML"in n)n.innerHTML=e;else{for($l=$l||document.createElement("div"),$l.innerHTML="<svg>"+e.valueOf().toString()+"</svg>",e=$l.firstChild;n.firstChild;)n.removeChild(n.firstChild);for(;e.firstChild;)n.appendChild(e.firstChild)}});function ol(n,e){if(e){var t=n.firstChild;if(t&&t===n.lastChild&&t.nodeType===3){t.nodeValue=e;return}}n.textContent=e}var Va={animationIterationCount:!0,aspectRatio:!0,borderImageOutset:!0,borderImageSlice:!0,borderImageWidth:!0,boxFlex:!0,boxFlexGroup:!0,boxOrdinalGroup:!0,columnCount:!0,columns:!0,flex:!0,flexGrow:!0,flexPositive:!0,flexShrink:!0,flexNegative:!0,flexOrder:!0,gridArea:!0,gridRow:!0,gridRowEnd:!0,gridRowSpan:!0,gridRowStart:!0,gridColumn:!0,gridColumnEnd:!0,gridColumnSpan:!0,gridColumnStart:!0,fontWeight:!0,lineClamp:!0,lineHeight:!0,opacity:!0,order:!0,orphans:!0,tabSize:!0,widows:!0,zIndex:!0,zoom:!0,fillOpacity:!0,floodOpacity:!0,stopOpacity:!0,strokeDasharray:!0,strokeDashoffset:!0,strokeMiterlimit:!0,strokeOpacity:!0,strokeWidth:!0},uM=["Webkit","ms","Moz","O"];Object.keys(Va).forEach(function(n){uM.forEach(function(e){e=e+n.charAt(0).toUpperCase()+n.substring(1),Va[e]=Va[n]})});function F_(n,e,t){return e==null||typeof e=="boolean"||e===""?"":t||typeof e!="number"||e===0||Va.hasOwnProperty(n)&&Va[n]?(""+e).trim():e+"px"}function O_(n,e){n=n.style;for(var t in e)if(e.hasOwnProperty(t)){var i=t.indexOf("--")===0,r=F_(t,e[t],i);t==="float"&&(t="cssFloat"),i?n.setProperty(t,r):n[t]=r}}var cM=Wt({menuitem:!0},{area:!0,base:!0,br:!0,col:!0,embed:!0,hr:!0,img:!0,input:!0,keygen:!0,link:!0,meta:!0,param:!0,source:!0,track:!0,wbr:!0});function ld(n,e){if(e){if(cM[n]&&(e.children!=null||e.dangerouslySetInnerHTML!=null))throw Error(we(137,n));if(e.dangerouslySetInnerHTML!=null){if(e.children!=null)throw Error(we(60));if(typeof e.dangerouslySetInnerHTML!="object"||!("__html"in e.dangerouslySetInnerHTML))throw Error(we(61))}if(e.style!=null&&typeof e.style!="object")throw Error(we(62))}}function ud(n,e){if(n.indexOf("-")===-1)return typeof e.is=="string";switch(n){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var cd=null;function Zp(n){return n=n.target||n.srcElement||window,n.correspondingUseElement&&(n=n.correspondingUseElement),n.nodeType===3?n.parentNode:n}var hd=null,Fo=null,Oo=null;function L0(n){if(n=Hl(n)){if(typeof hd!="function")throw Error(we(280));var e=n.stateNode;e&&(e=rh(e),hd(n.stateNode,n.type,e))}}function k_(n){Fo?Oo?Oo.push(n):Oo=[n]:Fo=n}function z_(){if(Fo){var n=Fo,e=Oo;if(Oo=Fo=null,L0(n),e)for(n=0;n<e.length;n++)L0(e[n])}}function B_(n,e){return n(e)}function H_(){}var Uh=!1;function G_(n,e,t){if(Uh)return n(e,t);Uh=!0;try{return B_(n,e,t)}finally{Uh=!1,(Fo!==null||Oo!==null)&&(H_(),z_())}}function al(n,e){var t=n.stateNode;if(t===null)return null;var i=rh(t);if(i===null)return null;t=i[e];e:switch(e){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(i=!i.disabled)||(n=n.type,i=!(n==="button"||n==="input"||n==="select"||n==="textarea")),n=!i;break e;default:n=!1}if(n)return null;if(t&&typeof t!="function")throw Error(we(231,e,typeof t));return t}var fd=!1;if(Er)try{var fa={};Object.defineProperty(fa,"passive",{get:function(){fd=!0}}),window.addEventListener("test",fa,fa),window.removeEventListener("test",fa,fa)}catch{fd=!1}function hM(n,e,t,i,r,s,o,a,l){var u=Array.prototype.slice.call(arguments,3);try{e.apply(t,u)}catch(c){this.onError(c)}}var Wa=!1,gc=null,vc=!1,dd=null,fM={onError:function(n){Wa=!0,gc=n}};function dM(n,e,t,i,r,s,o,a,l){Wa=!1,gc=null,hM.apply(fM,arguments)}function pM(n,e,t,i,r,s,o,a,l){if(dM.apply(this,arguments),Wa){if(Wa){var u=gc;Wa=!1,gc=null}else throw Error(we(198));vc||(vc=!0,dd=u)}}function Ys(n){var e=n,t=n;if(n.alternate)for(;e.return;)e=e.return;else{n=e;do e=n,e.flags&4098&&(t=e.return),n=e.return;while(n)}return e.tag===3?t:null}function V_(n){if(n.tag===13){var e=n.memoizedState;if(e===null&&(n=n.alternate,n!==null&&(e=n.memoizedState)),e!==null)return e.dehydrated}return null}function I0(n){if(Ys(n)!==n)throw Error(we(188))}function mM(n){var e=n.alternate;if(!e){if(e=Ys(n),e===null)throw Error(we(188));return e!==n?null:n}for(var t=n,i=e;;){var r=t.return;if(r===null)break;var s=r.alternate;if(s===null){if(i=r.return,i!==null){t=i;continue}break}if(r.child===s.child){for(s=r.child;s;){if(s===t)return I0(r),n;if(s===i)return I0(r),e;s=s.sibling}throw Error(we(188))}if(t.return!==i.return)t=r,i=s;else{for(var o=!1,a=r.child;a;){if(a===t){o=!0,t=r,i=s;break}if(a===i){o=!0,i=r,t=s;break}a=a.sibling}if(!o){for(a=s.child;a;){if(a===t){o=!0,t=s,i=r;break}if(a===i){o=!0,i=s,t=r;break}a=a.sibling}if(!o)throw Error(we(189))}}if(t.alternate!==i)throw Error(we(190))}if(t.tag!==3)throw Error(we(188));return t.stateNode.current===t?n:e}function W_(n){return n=mM(n),n!==null?X_(n):null}function X_(n){if(n.tag===5||n.tag===6)return n;for(n=n.child;n!==null;){var e=X_(n);if(e!==null)return e;n=n.sibling}return null}var Y_=mi.unstable_scheduleCallback,N0=mi.unstable_cancelCallback,gM=mi.unstable_shouldYield,vM=mi.unstable_requestPaint,Jt=mi.unstable_now,_M=mi.unstable_getCurrentPriorityLevel,Jp=mi.unstable_ImmediatePriority,q_=mi.unstable_UserBlockingPriority,_c=mi.unstable_NormalPriority,xM=mi.unstable_LowPriority,$_=mi.unstable_IdlePriority,eh=null,ir=null;function yM(n){if(ir&&typeof ir.onCommitFiberRoot=="function")try{ir.onCommitFiberRoot(eh,n,void 0,(n.current.flags&128)===128)}catch{}}var Wi=Math.clz32?Math.clz32:wM,MM=Math.log,SM=Math.LN2;function wM(n){return n>>>=0,n===0?32:31-(MM(n)/SM|0)|0}var Kl=64,Zl=4194304;function Fa(n){switch(n&-n){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return n&4194240;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return n&130023424;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 1073741824;default:return n}}function xc(n,e){var t=n.pendingLanes;if(t===0)return 0;var i=0,r=n.suspendedLanes,s=n.pingedLanes,o=t&268435455;if(o!==0){var a=o&~r;a!==0?i=Fa(a):(s&=o,s!==0&&(i=Fa(s)))}else o=t&~r,o!==0?i=Fa(o):s!==0&&(i=Fa(s));if(i===0)return 0;if(e!==0&&e!==i&&!(e&r)&&(r=i&-i,s=e&-e,r>=s||r===16&&(s&4194240)!==0))return e;if(i&4&&(i|=t&16),e=n.entangledLanes,e!==0)for(n=n.entanglements,e&=i;0<e;)t=31-Wi(e),r=1<<t,i|=n[t],e&=~r;return i}function EM(n,e){switch(n){case 1:case 2:case 4:return e+250;case 8:case 16:case 32:case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return e+5e3;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return-1;case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function TM(n,e){for(var t=n.suspendedLanes,i=n.pingedLanes,r=n.expirationTimes,s=n.pendingLanes;0<s;){var o=31-Wi(s),a=1<<o,l=r[o];l===-1?(!(a&t)||a&i)&&(r[o]=EM(a,e)):l<=e&&(n.expiredLanes|=a),s&=~a}}function pd(n){return n=n.pendingLanes&-1073741825,n!==0?n:n&1073741824?1073741824:0}function K_(){var n=Kl;return Kl<<=1,!(Kl&4194240)&&(Kl=64),n}function Fh(n){for(var e=[],t=0;31>t;t++)e.push(n);return e}function zl(n,e,t){n.pendingLanes|=e,e!==536870912&&(n.suspendedLanes=0,n.pingedLanes=0),n=n.eventTimes,e=31-Wi(e),n[e]=t}function AM(n,e){var t=n.pendingLanes&~e;n.pendingLanes=e,n.suspendedLanes=0,n.pingedLanes=0,n.expiredLanes&=e,n.mutableReadLanes&=e,n.entangledLanes&=e,e=n.entanglements;var i=n.eventTimes;for(n=n.expirationTimes;0<t;){var r=31-Wi(t),s=1<<r;e[r]=0,i[r]=-1,n[r]=-1,t&=~s}}function Qp(n,e){var t=n.entangledLanes|=e;for(n=n.entanglements;t;){var i=31-Wi(t),r=1<<i;r&e|n[i]&e&&(n[i]|=e),t&=~r}}var At=0;function Z_(n){return n&=-n,1<n?4<n?n&268435455?16:536870912:4:1}var J_,jp,Q_,j_,ex,md=!1,Jl=[],Kr=null,Zr=null,Jr=null,ll=new Map,ul=new Map,Vr=[],bM="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");function D0(n,e){switch(n){case"focusin":case"focusout":Kr=null;break;case"dragenter":case"dragleave":Zr=null;break;case"mouseover":case"mouseout":Jr=null;break;case"pointerover":case"pointerout":ll.delete(e.pointerId);break;case"gotpointercapture":case"lostpointercapture":ul.delete(e.pointerId)}}function da(n,e,t,i,r,s){return n===null||n.nativeEvent!==s?(n={blockedOn:e,domEventName:t,eventSystemFlags:i,nativeEvent:s,targetContainers:[r]},e!==null&&(e=Hl(e),e!==null&&jp(e)),n):(n.eventSystemFlags|=i,e=n.targetContainers,r!==null&&e.indexOf(r)===-1&&e.push(r),n)}function CM(n,e,t,i,r){switch(e){case"focusin":return Kr=da(Kr,n,e,t,i,r),!0;case"dragenter":return Zr=da(Zr,n,e,t,i,r),!0;case"mouseover":return Jr=da(Jr,n,e,t,i,r),!0;case"pointerover":var s=r.pointerId;return ll.set(s,da(ll.get(s)||null,n,e,t,i,r)),!0;case"gotpointercapture":return s=r.pointerId,ul.set(s,da(ul.get(s)||null,n,e,t,i,r)),!0}return!1}function tx(n){var e=bs(n.target);if(e!==null){var t=Ys(e);if(t!==null){if(e=t.tag,e===13){if(e=V_(t),e!==null){n.blockedOn=e,ex(n.priority,function(){Q_(t)});return}}else if(e===3&&t.stateNode.current.memoizedState.isDehydrated){n.blockedOn=t.tag===3?t.stateNode.containerInfo:null;return}}}n.blockedOn=null}function Zu(n){if(n.blockedOn!==null)return!1;for(var e=n.targetContainers;0<e.length;){var t=gd(n.domEventName,n.eventSystemFlags,e[0],n.nativeEvent);if(t===null){t=n.nativeEvent;var i=new t.constructor(t.type,t);cd=i,t.target.dispatchEvent(i),cd=null}else return e=Hl(t),e!==null&&jp(e),n.blockedOn=t,!1;e.shift()}return!0}function U0(n,e,t){Zu(n)&&t.delete(e)}function RM(){md=!1,Kr!==null&&Zu(Kr)&&(Kr=null),Zr!==null&&Zu(Zr)&&(Zr=null),Jr!==null&&Zu(Jr)&&(Jr=null),ll.forEach(U0),ul.forEach(U0)}function pa(n,e){n.blockedOn===e&&(n.blockedOn=null,md||(md=!0,mi.unstable_scheduleCallback(mi.unstable_NormalPriority,RM)))}function cl(n){function e(r){return pa(r,n)}if(0<Jl.length){pa(Jl[0],n);for(var t=1;t<Jl.length;t++){var i=Jl[t];i.blockedOn===n&&(i.blockedOn=null)}}for(Kr!==null&&pa(Kr,n),Zr!==null&&pa(Zr,n),Jr!==null&&pa(Jr,n),ll.forEach(e),ul.forEach(e),t=0;t<Vr.length;t++)i=Vr[t],i.blockedOn===n&&(i.blockedOn=null);for(;0<Vr.length&&(t=Vr[0],t.blockedOn===null);)tx(t),t.blockedOn===null&&Vr.shift()}var ko=Cr.ReactCurrentBatchConfig,yc=!0;function PM(n,e,t,i){var r=At,s=ko.transition;ko.transition=null;try{At=1,em(n,e,t,i)}finally{At=r,ko.transition=s}}function LM(n,e,t,i){var r=At,s=ko.transition;ko.transition=null;try{At=4,em(n,e,t,i)}finally{At=r,ko.transition=s}}function em(n,e,t,i){if(yc){var r=gd(n,e,t,i);if(r===null)Yh(n,e,i,Mc,t),D0(n,i);else if(CM(r,n,e,t,i))i.stopPropagation();else if(D0(n,i),e&4&&-1<bM.indexOf(n)){for(;r!==null;){var s=Hl(r);if(s!==null&&J_(s),s=gd(n,e,t,i),s===null&&Yh(n,e,i,Mc,t),s===r)break;r=s}r!==null&&i.stopPropagation()}else Yh(n,e,i,null,t)}}var Mc=null;function gd(n,e,t,i){if(Mc=null,n=Zp(i),n=bs(n),n!==null)if(e=Ys(n),e===null)n=null;else if(t=e.tag,t===13){if(n=V_(e),n!==null)return n;n=null}else if(t===3){if(e.stateNode.current.memoizedState.isDehydrated)return e.tag===3?e.stateNode.containerInfo:null;n=null}else e!==n&&(n=null);return Mc=n,null}function nx(n){switch(n){case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 1;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"toggle":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 4;case"message":switch(_M()){case Jp:return 1;case q_:return 4;case _c:case xM:return 16;case $_:return 536870912;default:return 16}default:return 16}}var Xr=null,tm=null,Ju=null;function ix(){if(Ju)return Ju;var n,e=tm,t=e.length,i,r="value"in Xr?Xr.value:Xr.textContent,s=r.length;for(n=0;n<t&&e[n]===r[n];n++);var o=t-n;for(i=1;i<=o&&e[t-i]===r[s-i];i++);return Ju=r.slice(n,1<i?1-i:void 0)}function Qu(n){var e=n.keyCode;return"charCode"in n?(n=n.charCode,n===0&&e===13&&(n=13)):n=e,n===10&&(n=13),32<=n||n===13?n:0}function Ql(){return!0}function F0(){return!1}function _i(n){function e(t,i,r,s,o){this._reactName=t,this._targetInst=r,this.type=i,this.nativeEvent=s,this.target=o,this.currentTarget=null;for(var a in n)n.hasOwnProperty(a)&&(t=n[a],this[a]=t?t(s):s[a]);return this.isDefaultPrevented=(s.defaultPrevented!=null?s.defaultPrevented:s.returnValue===!1)?Ql:F0,this.isPropagationStopped=F0,this}return Wt(e.prototype,{preventDefault:function(){this.defaultPrevented=!0;var t=this.nativeEvent;t&&(t.preventDefault?t.preventDefault():typeof t.returnValue!="unknown"&&(t.returnValue=!1),this.isDefaultPrevented=Ql)},stopPropagation:function(){var t=this.nativeEvent;t&&(t.stopPropagation?t.stopPropagation():typeof t.cancelBubble!="unknown"&&(t.cancelBubble=!0),this.isPropagationStopped=Ql)},persist:function(){},isPersistent:Ql}),e}var ra={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(n){return n.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},nm=_i(ra),Bl=Wt({},ra,{view:0,detail:0}),IM=_i(Bl),Oh,kh,ma,th=Wt({},Bl,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:im,button:0,buttons:0,relatedTarget:function(n){return n.relatedTarget===void 0?n.fromElement===n.srcElement?n.toElement:n.fromElement:n.relatedTarget},movementX:function(n){return"movementX"in n?n.movementX:(n!==ma&&(ma&&n.type==="mousemove"?(Oh=n.screenX-ma.screenX,kh=n.screenY-ma.screenY):kh=Oh=0,ma=n),Oh)},movementY:function(n){return"movementY"in n?n.movementY:kh}}),O0=_i(th),NM=Wt({},th,{dataTransfer:0}),DM=_i(NM),UM=Wt({},Bl,{relatedTarget:0}),zh=_i(UM),FM=Wt({},ra,{animationName:0,elapsedTime:0,pseudoElement:0}),OM=_i(FM),kM=Wt({},ra,{clipboardData:function(n){return"clipboardData"in n?n.clipboardData:window.clipboardData}}),zM=_i(kM),BM=Wt({},ra,{data:0}),k0=_i(BM),HM={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},GM={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},VM={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function WM(n){var e=this.nativeEvent;return e.getModifierState?e.getModifierState(n):(n=VM[n])?!!e[n]:!1}function im(){return WM}var XM=Wt({},Bl,{key:function(n){if(n.key){var e=HM[n.key]||n.key;if(e!=="Unidentified")return e}return n.type==="keypress"?(n=Qu(n),n===13?"Enter":String.fromCharCode(n)):n.type==="keydown"||n.type==="keyup"?GM[n.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:im,charCode:function(n){return n.type==="keypress"?Qu(n):0},keyCode:function(n){return n.type==="keydown"||n.type==="keyup"?n.keyCode:0},which:function(n){return n.type==="keypress"?Qu(n):n.type==="keydown"||n.type==="keyup"?n.keyCode:0}}),YM=_i(XM),qM=Wt({},th,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),z0=_i(qM),$M=Wt({},Bl,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:im}),KM=_i($M),ZM=Wt({},ra,{propertyName:0,elapsedTime:0,pseudoElement:0}),JM=_i(ZM),QM=Wt({},th,{deltaX:function(n){return"deltaX"in n?n.deltaX:"wheelDeltaX"in n?-n.wheelDeltaX:0},deltaY:function(n){return"deltaY"in n?n.deltaY:"wheelDeltaY"in n?-n.wheelDeltaY:"wheelDelta"in n?-n.wheelDelta:0},deltaZ:0,deltaMode:0}),jM=_i(QM),eS=[9,13,27,32],rm=Er&&"CompositionEvent"in window,Xa=null;Er&&"documentMode"in document&&(Xa=document.documentMode);var tS=Er&&"TextEvent"in window&&!Xa,rx=Er&&(!rm||Xa&&8<Xa&&11>=Xa),B0=" ",H0=!1;function sx(n,e){switch(n){case"keyup":return eS.indexOf(e.keyCode)!==-1;case"keydown":return e.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function ox(n){return n=n.detail,typeof n=="object"&&"data"in n?n.data:null}var To=!1;function nS(n,e){switch(n){case"compositionend":return ox(e);case"keypress":return e.which!==32?null:(H0=!0,B0);case"textInput":return n=e.data,n===B0&&H0?null:n;default:return null}}function iS(n,e){if(To)return n==="compositionend"||!rm&&sx(n,e)?(n=ix(),Ju=tm=Xr=null,To=!1,n):null;switch(n){case"paste":return null;case"keypress":if(!(e.ctrlKey||e.altKey||e.metaKey)||e.ctrlKey&&e.altKey){if(e.char&&1<e.char.length)return e.char;if(e.which)return String.fromCharCode(e.which)}return null;case"compositionend":return rx&&e.locale!=="ko"?null:e.data;default:return null}}var rS={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function G0(n){var e=n&&n.nodeName&&n.nodeName.toLowerCase();return e==="input"?!!rS[n.type]:e==="textarea"}function ax(n,e,t,i){k_(i),e=Sc(e,"onChange"),0<e.length&&(t=new nm("onChange","change",null,t,i),n.push({event:t,listeners:e}))}var Ya=null,hl=null;function sS(n){_x(n,0)}function nh(n){var e=Co(n);if(L_(e))return n}function oS(n,e){if(n==="change")return e}var lx=!1;if(Er){var Bh;if(Er){var Hh="oninput"in document;if(!Hh){var V0=document.createElement("div");V0.setAttribute("oninput","return;"),Hh=typeof V0.oninput=="function"}Bh=Hh}else Bh=!1;lx=Bh&&(!document.documentMode||9<document.documentMode)}function W0(){Ya&&(Ya.detachEvent("onpropertychange",ux),hl=Ya=null)}function ux(n){if(n.propertyName==="value"&&nh(hl)){var e=[];ax(e,hl,n,Zp(n)),G_(sS,e)}}function aS(n,e,t){n==="focusin"?(W0(),Ya=e,hl=t,Ya.attachEvent("onpropertychange",ux)):n==="focusout"&&W0()}function lS(n){if(n==="selectionchange"||n==="keyup"||n==="keydown")return nh(hl)}function uS(n,e){if(n==="click")return nh(e)}function cS(n,e){if(n==="input"||n==="change")return nh(e)}function hS(n,e){return n===e&&(n!==0||1/n===1/e)||n!==n&&e!==e}var Yi=typeof Object.is=="function"?Object.is:hS;function fl(n,e){if(Yi(n,e))return!0;if(typeof n!="object"||n===null||typeof e!="object"||e===null)return!1;var t=Object.keys(n),i=Object.keys(e);if(t.length!==i.length)return!1;for(i=0;i<t.length;i++){var r=t[i];if(!Qf.call(e,r)||!Yi(n[r],e[r]))return!1}return!0}function X0(n){for(;n&&n.firstChild;)n=n.firstChild;return n}function Y0(n,e){var t=X0(n);n=0;for(var i;t;){if(t.nodeType===3){if(i=n+t.textContent.length,n<=e&&i>=e)return{node:t,offset:e-n};n=i}e:{for(;t;){if(t.nextSibling){t=t.nextSibling;break e}t=t.parentNode}t=void 0}t=X0(t)}}function cx(n,e){return n&&e?n===e?!0:n&&n.nodeType===3?!1:e&&e.nodeType===3?cx(n,e.parentNode):"contains"in n?n.contains(e):n.compareDocumentPosition?!!(n.compareDocumentPosition(e)&16):!1:!1}function hx(){for(var n=window,e=mc();e instanceof n.HTMLIFrameElement;){try{var t=typeof e.contentWindow.location.href=="string"}catch{t=!1}if(t)n=e.contentWindow;else break;e=mc(n.document)}return e}function sm(n){var e=n&&n.nodeName&&n.nodeName.toLowerCase();return e&&(e==="input"&&(n.type==="text"||n.type==="search"||n.type==="tel"||n.type==="url"||n.type==="password")||e==="textarea"||n.contentEditable==="true")}function fS(n){var e=hx(),t=n.focusedElem,i=n.selectionRange;if(e!==t&&t&&t.ownerDocument&&cx(t.ownerDocument.documentElement,t)){if(i!==null&&sm(t)){if(e=i.start,n=i.end,n===void 0&&(n=e),"selectionStart"in t)t.selectionStart=e,t.selectionEnd=Math.min(n,t.value.length);else if(n=(e=t.ownerDocument||document)&&e.defaultView||window,n.getSelection){n=n.getSelection();var r=t.textContent.length,s=Math.min(i.start,r);i=i.end===void 0?s:Math.min(i.end,r),!n.extend&&s>i&&(r=i,i=s,s=r),r=Y0(t,s);var o=Y0(t,i);r&&o&&(n.rangeCount!==1||n.anchorNode!==r.node||n.anchorOffset!==r.offset||n.focusNode!==o.node||n.focusOffset!==o.offset)&&(e=e.createRange(),e.setStart(r.node,r.offset),n.removeAllRanges(),s>i?(n.addRange(e),n.extend(o.node,o.offset)):(e.setEnd(o.node,o.offset),n.addRange(e)))}}for(e=[],n=t;n=n.parentNode;)n.nodeType===1&&e.push({element:n,left:n.scrollLeft,top:n.scrollTop});for(typeof t.focus=="function"&&t.focus(),t=0;t<e.length;t++)n=e[t],n.element.scrollLeft=n.left,n.element.scrollTop=n.top}}var dS=Er&&"documentMode"in document&&11>=document.documentMode,Ao=null,vd=null,qa=null,_d=!1;function q0(n,e,t){var i=t.window===t?t.document:t.nodeType===9?t:t.ownerDocument;_d||Ao==null||Ao!==mc(i)||(i=Ao,"selectionStart"in i&&sm(i)?i={start:i.selectionStart,end:i.selectionEnd}:(i=(i.ownerDocument&&i.ownerDocument.defaultView||window).getSelection(),i={anchorNode:i.anchorNode,anchorOffset:i.anchorOffset,focusNode:i.focusNode,focusOffset:i.focusOffset}),qa&&fl(qa,i)||(qa=i,i=Sc(vd,"onSelect"),0<i.length&&(e=new nm("onSelect","select",null,e,t),n.push({event:e,listeners:i}),e.target=Ao)))}function jl(n,e){var t={};return t[n.toLowerCase()]=e.toLowerCase(),t["Webkit"+n]="webkit"+e,t["Moz"+n]="moz"+e,t}var bo={animationend:jl("Animation","AnimationEnd"),animationiteration:jl("Animation","AnimationIteration"),animationstart:jl("Animation","AnimationStart"),transitionend:jl("Transition","TransitionEnd")},Gh={},fx={};Er&&(fx=document.createElement("div").style,"AnimationEvent"in window||(delete bo.animationend.animation,delete bo.animationiteration.animation,delete bo.animationstart.animation),"TransitionEvent"in window||delete bo.transitionend.transition);function ih(n){if(Gh[n])return Gh[n];if(!bo[n])return n;var e=bo[n],t;for(t in e)if(e.hasOwnProperty(t)&&t in fx)return Gh[n]=e[t];return n}var dx=ih("animationend"),px=ih("animationiteration"),mx=ih("animationstart"),gx=ih("transitionend"),vx=new Map,$0="abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");function ls(n,e){vx.set(n,e),Xs(e,[n])}for(var Vh=0;Vh<$0.length;Vh++){var Wh=$0[Vh],pS=Wh.toLowerCase(),mS=Wh[0].toUpperCase()+Wh.slice(1);ls(pS,"on"+mS)}ls(dx,"onAnimationEnd");ls(px,"onAnimationIteration");ls(mx,"onAnimationStart");ls("dblclick","onDoubleClick");ls("focusin","onFocus");ls("focusout","onBlur");ls(gx,"onTransitionEnd");Go("onMouseEnter",["mouseout","mouseover"]);Go("onMouseLeave",["mouseout","mouseover"]);Go("onPointerEnter",["pointerout","pointerover"]);Go("onPointerLeave",["pointerout","pointerover"]);Xs("onChange","change click focusin focusout input keydown keyup selectionchange".split(" "));Xs("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" "));Xs("onBeforeInput",["compositionend","keypress","textInput","paste"]);Xs("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" "));Xs("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" "));Xs("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var Oa="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),gS=new Set("cancel close invalid load scroll toggle".split(" ").concat(Oa));function K0(n,e,t){var i=n.type||"unknown-event";n.currentTarget=t,pM(i,e,void 0,n),n.currentTarget=null}function _x(n,e){e=(e&4)!==0;for(var t=0;t<n.length;t++){var i=n[t],r=i.event;i=i.listeners;e:{var s=void 0;if(e)for(var o=i.length-1;0<=o;o--){var a=i[o],l=a.instance,u=a.currentTarget;if(a=a.listener,l!==s&&r.isPropagationStopped())break e;K0(r,a,u),s=l}else for(o=0;o<i.length;o++){if(a=i[o],l=a.instance,u=a.currentTarget,a=a.listener,l!==s&&r.isPropagationStopped())break e;K0(r,a,u),s=l}}}if(vc)throw n=dd,vc=!1,dd=null,n}function Dt(n,e){var t=e[wd];t===void 0&&(t=e[wd]=new Set);var i=n+"__bubble";t.has(i)||(xx(e,n,2,!1),t.add(i))}function Xh(n,e,t){var i=0;e&&(i|=4),xx(t,n,i,e)}var eu="_reactListening"+Math.random().toString(36).slice(2);function dl(n){if(!n[eu]){n[eu]=!0,A_.forEach(function(t){t!=="selectionchange"&&(gS.has(t)||Xh(t,!1,n),Xh(t,!0,n))});var e=n.nodeType===9?n:n.ownerDocument;e===null||e[eu]||(e[eu]=!0,Xh("selectionchange",!1,e))}}function xx(n,e,t,i){switch(nx(e)){case 1:var r=PM;break;case 4:r=LM;break;default:r=em}t=r.bind(null,e,t,n),r=void 0,!fd||e!=="touchstart"&&e!=="touchmove"&&e!=="wheel"||(r=!0),i?r!==void 0?n.addEventListener(e,t,{capture:!0,passive:r}):n.addEventListener(e,t,!0):r!==void 0?n.addEventListener(e,t,{passive:r}):n.addEventListener(e,t,!1)}function Yh(n,e,t,i,r){var s=i;if(!(e&1)&&!(e&2)&&i!==null)e:for(;;){if(i===null)return;var o=i.tag;if(o===3||o===4){var a=i.stateNode.containerInfo;if(a===r||a.nodeType===8&&a.parentNode===r)break;if(o===4)for(o=i.return;o!==null;){var l=o.tag;if((l===3||l===4)&&(l=o.stateNode.containerInfo,l===r||l.nodeType===8&&l.parentNode===r))return;o=o.return}for(;a!==null;){if(o=bs(a),o===null)return;if(l=o.tag,l===5||l===6){i=s=o;continue e}a=a.parentNode}}i=i.return}G_(function(){var u=s,c=Zp(t),h=[];e:{var f=vx.get(n);if(f!==void 0){var p=nm,m=n;switch(n){case"keypress":if(Qu(t)===0)break e;case"keydown":case"keyup":p=YM;break;case"focusin":m="focus",p=zh;break;case"focusout":m="blur",p=zh;break;case"beforeblur":case"afterblur":p=zh;break;case"click":if(t.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":p=O0;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":p=DM;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":p=KM;break;case dx:case px:case mx:p=OM;break;case gx:p=JM;break;case"scroll":p=IM;break;case"wheel":p=jM;break;case"copy":case"cut":case"paste":p=zM;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":p=z0}var M=(e&4)!==0,g=!M&&n==="scroll",d=M?f!==null?f+"Capture":null:f;M=[];for(var v=u,y;v!==null;){y=v;var x=y.stateNode;if(y.tag===5&&x!==null&&(y=x,d!==null&&(x=al(v,d),x!=null&&M.push(pl(v,x,y)))),g)break;v=v.return}0<M.length&&(f=new p(f,m,null,t,c),h.push({event:f,listeners:M}))}}if(!(e&7)){e:{if(f=n==="mouseover"||n==="pointerover",p=n==="mouseout"||n==="pointerout",f&&t!==cd&&(m=t.relatedTarget||t.fromElement)&&(bs(m)||m[Tr]))break e;if((p||f)&&(f=c.window===c?c:(f=c.ownerDocument)?f.defaultView||f.parentWindow:window,p?(m=t.relatedTarget||t.toElement,p=u,m=m?bs(m):null,m!==null&&(g=Ys(m),m!==g||m.tag!==5&&m.tag!==6)&&(m=null)):(p=null,m=u),p!==m)){if(M=O0,x="onMouseLeave",d="onMouseEnter",v="mouse",(n==="pointerout"||n==="pointerover")&&(M=z0,x="onPointerLeave",d="onPointerEnter",v="pointer"),g=p==null?f:Co(p),y=m==null?f:Co(m),f=new M(x,v+"leave",p,t,c),f.target=g,f.relatedTarget=y,x=null,bs(c)===u&&(M=new M(d,v+"enter",m,t,c),M.target=y,M.relatedTarget=g,x=M),g=x,p&&m)t:{for(M=p,d=m,v=0,y=M;y;y=Qs(y))v++;for(y=0,x=d;x;x=Qs(x))y++;for(;0<v-y;)M=Qs(M),v--;for(;0<y-v;)d=Qs(d),y--;for(;v--;){if(M===d||d!==null&&M===d.alternate)break t;M=Qs(M),d=Qs(d)}M=null}else M=null;p!==null&&Z0(h,f,p,M,!1),m!==null&&g!==null&&Z0(h,g,m,M,!0)}}e:{if(f=u?Co(u):window,p=f.nodeName&&f.nodeName.toLowerCase(),p==="select"||p==="input"&&f.type==="file")var E=oS;else if(G0(f))if(lx)E=cS;else{E=lS;var T=aS}else(p=f.nodeName)&&p.toLowerCase()==="input"&&(f.type==="checkbox"||f.type==="radio")&&(E=uS);if(E&&(E=E(n,u))){ax(h,E,t,c);break e}T&&T(n,f,u),n==="focusout"&&(T=f._wrapperState)&&T.controlled&&f.type==="number"&&sd(f,"number",f.value)}switch(T=u?Co(u):window,n){case"focusin":(G0(T)||T.contentEditable==="true")&&(Ao=T,vd=u,qa=null);break;case"focusout":qa=vd=Ao=null;break;case"mousedown":_d=!0;break;case"contextmenu":case"mouseup":case"dragend":_d=!1,q0(h,t,c);break;case"selectionchange":if(dS)break;case"keydown":case"keyup":q0(h,t,c)}var _;if(rm)e:{switch(n){case"compositionstart":var S="onCompositionStart";break e;case"compositionend":S="onCompositionEnd";break e;case"compositionupdate":S="onCompositionUpdate";break e}S=void 0}else To?sx(n,t)&&(S="onCompositionEnd"):n==="keydown"&&t.keyCode===229&&(S="onCompositionStart");S&&(rx&&t.locale!=="ko"&&(To||S!=="onCompositionStart"?S==="onCompositionEnd"&&To&&(_=ix()):(Xr=c,tm="value"in Xr?Xr.value:Xr.textContent,To=!0)),T=Sc(u,S),0<T.length&&(S=new k0(S,n,null,t,c),h.push({event:S,listeners:T}),_?S.data=_:(_=ox(t),_!==null&&(S.data=_)))),(_=tS?nS(n,t):iS(n,t))&&(u=Sc(u,"onBeforeInput"),0<u.length&&(c=new k0("onBeforeInput","beforeinput",null,t,c),h.push({event:c,listeners:u}),c.data=_))}_x(h,e)})}function pl(n,e,t){return{instance:n,listener:e,currentTarget:t}}function Sc(n,e){for(var t=e+"Capture",i=[];n!==null;){var r=n,s=r.stateNode;r.tag===5&&s!==null&&(r=s,s=al(n,t),s!=null&&i.unshift(pl(n,s,r)),s=al(n,e),s!=null&&i.push(pl(n,s,r))),n=n.return}return i}function Qs(n){if(n===null)return null;do n=n.return;while(n&&n.tag!==5);return n||null}function Z0(n,e,t,i,r){for(var s=e._reactName,o=[];t!==null&&t!==i;){var a=t,l=a.alternate,u=a.stateNode;if(l!==null&&l===i)break;a.tag===5&&u!==null&&(a=u,r?(l=al(t,s),l!=null&&o.unshift(pl(t,l,a))):r||(l=al(t,s),l!=null&&o.push(pl(t,l,a)))),t=t.return}o.length!==0&&n.push({event:e,listeners:o})}var vS=/\r\n?/g,_S=/\u0000|\uFFFD/g;function J0(n){return(typeof n=="string"?n:""+n).replace(vS,`
`).replace(_S,"")}function tu(n,e,t){if(e=J0(e),J0(n)!==e&&t)throw Error(we(425))}function wc(){}var xd=null,yd=null;function Md(n,e){return n==="textarea"||n==="noscript"||typeof e.children=="string"||typeof e.children=="number"||typeof e.dangerouslySetInnerHTML=="object"&&e.dangerouslySetInnerHTML!==null&&e.dangerouslySetInnerHTML.__html!=null}var Sd=typeof setTimeout=="function"?setTimeout:void 0,xS=typeof clearTimeout=="function"?clearTimeout:void 0,Q0=typeof Promise=="function"?Promise:void 0,yS=typeof queueMicrotask=="function"?queueMicrotask:typeof Q0<"u"?function(n){return Q0.resolve(null).then(n).catch(MS)}:Sd;function MS(n){setTimeout(function(){throw n})}function qh(n,e){var t=e,i=0;do{var r=t.nextSibling;if(n.removeChild(t),r&&r.nodeType===8)if(t=r.data,t==="/$"){if(i===0){n.removeChild(r),cl(e);return}i--}else t!=="$"&&t!=="$?"&&t!=="$!"||i++;t=r}while(t);cl(e)}function Qr(n){for(;n!=null;n=n.nextSibling){var e=n.nodeType;if(e===1||e===3)break;if(e===8){if(e=n.data,e==="$"||e==="$!"||e==="$?")break;if(e==="/$")return null}}return n}function j0(n){n=n.previousSibling;for(var e=0;n;){if(n.nodeType===8){var t=n.data;if(t==="$"||t==="$!"||t==="$?"){if(e===0)return n;e--}else t==="/$"&&e++}n=n.previousSibling}return null}var sa=Math.random().toString(36).slice(2),tr="__reactFiber$"+sa,ml="__reactProps$"+sa,Tr="__reactContainer$"+sa,wd="__reactEvents$"+sa,SS="__reactListeners$"+sa,wS="__reactHandles$"+sa;function bs(n){var e=n[tr];if(e)return e;for(var t=n.parentNode;t;){if(e=t[Tr]||t[tr]){if(t=e.alternate,e.child!==null||t!==null&&t.child!==null)for(n=j0(n);n!==null;){if(t=n[tr])return t;n=j0(n)}return e}n=t,t=n.parentNode}return null}function Hl(n){return n=n[tr]||n[Tr],!n||n.tag!==5&&n.tag!==6&&n.tag!==13&&n.tag!==3?null:n}function Co(n){if(n.tag===5||n.tag===6)return n.stateNode;throw Error(we(33))}function rh(n){return n[ml]||null}var Ed=[],Ro=-1;function us(n){return{current:n}}function Ut(n){0>Ro||(n.current=Ed[Ro],Ed[Ro]=null,Ro--)}function Nt(n,e){Ro++,Ed[Ro]=n.current,n.current=e}var ss={},Un=us(ss),ti=us(!1),Us=ss;function Vo(n,e){var t=n.type.contextTypes;if(!t)return ss;var i=n.stateNode;if(i&&i.__reactInternalMemoizedUnmaskedChildContext===e)return i.__reactInternalMemoizedMaskedChildContext;var r={},s;for(s in t)r[s]=e[s];return i&&(n=n.stateNode,n.__reactInternalMemoizedUnmaskedChildContext=e,n.__reactInternalMemoizedMaskedChildContext=r),r}function ni(n){return n=n.childContextTypes,n!=null}function Ec(){Ut(ti),Ut(Un)}function eg(n,e,t){if(Un.current!==ss)throw Error(we(168));Nt(Un,e),Nt(ti,t)}function yx(n,e,t){var i=n.stateNode;if(e=e.childContextTypes,typeof i.getChildContext!="function")return t;i=i.getChildContext();for(var r in i)if(!(r in e))throw Error(we(108,aM(n)||"Unknown",r));return Wt({},t,i)}function Tc(n){return n=(n=n.stateNode)&&n.__reactInternalMemoizedMergedChildContext||ss,Us=Un.current,Nt(Un,n),Nt(ti,ti.current),!0}function tg(n,e,t){var i=n.stateNode;if(!i)throw Error(we(169));t?(n=yx(n,e,Us),i.__reactInternalMemoizedMergedChildContext=n,Ut(ti),Ut(Un),Nt(Un,n)):Ut(ti),Nt(ti,t)}var vr=null,sh=!1,$h=!1;function Mx(n){vr===null?vr=[n]:vr.push(n)}function ES(n){sh=!0,Mx(n)}function cs(){if(!$h&&vr!==null){$h=!0;var n=0,e=At;try{var t=vr;for(At=1;n<t.length;n++){var i=t[n];do i=i(!0);while(i!==null)}vr=null,sh=!1}catch(r){throw vr!==null&&(vr=vr.slice(n+1)),Y_(Jp,cs),r}finally{At=e,$h=!1}}return null}var Po=[],Lo=0,Ac=null,bc=0,yi=[],Mi=0,Fs=null,xr=1,yr="";function Es(n,e){Po[Lo++]=bc,Po[Lo++]=Ac,Ac=n,bc=e}function Sx(n,e,t){yi[Mi++]=xr,yi[Mi++]=yr,yi[Mi++]=Fs,Fs=n;var i=xr;n=yr;var r=32-Wi(i)-1;i&=~(1<<r),t+=1;var s=32-Wi(e)+r;if(30<s){var o=r-r%5;s=(i&(1<<o)-1).toString(32),i>>=o,r-=o,xr=1<<32-Wi(e)+r|t<<r|i,yr=s+n}else xr=1<<s|t<<r|i,yr=n}function om(n){n.return!==null&&(Es(n,1),Sx(n,1,0))}function am(n){for(;n===Ac;)Ac=Po[--Lo],Po[Lo]=null,bc=Po[--Lo],Po[Lo]=null;for(;n===Fs;)Fs=yi[--Mi],yi[Mi]=null,yr=yi[--Mi],yi[Mi]=null,xr=yi[--Mi],yi[Mi]=null}var di=null,fi=null,kt=!1,ki=null;function wx(n,e){var t=wi(5,null,null,0);t.elementType="DELETED",t.stateNode=e,t.return=n,e=n.deletions,e===null?(n.deletions=[t],n.flags|=16):e.push(t)}function ng(n,e){switch(n.tag){case 5:var t=n.type;return e=e.nodeType!==1||t.toLowerCase()!==e.nodeName.toLowerCase()?null:e,e!==null?(n.stateNode=e,di=n,fi=Qr(e.firstChild),!0):!1;case 6:return e=n.pendingProps===""||e.nodeType!==3?null:e,e!==null?(n.stateNode=e,di=n,fi=null,!0):!1;case 13:return e=e.nodeType!==8?null:e,e!==null?(t=Fs!==null?{id:xr,overflow:yr}:null,n.memoizedState={dehydrated:e,treeContext:t,retryLane:1073741824},t=wi(18,null,null,0),t.stateNode=e,t.return=n,n.child=t,di=n,fi=null,!0):!1;default:return!1}}function Td(n){return(n.mode&1)!==0&&(n.flags&128)===0}function Ad(n){if(kt){var e=fi;if(e){var t=e;if(!ng(n,e)){if(Td(n))throw Error(we(418));e=Qr(t.nextSibling);var i=di;e&&ng(n,e)?wx(i,t):(n.flags=n.flags&-4097|2,kt=!1,di=n)}}else{if(Td(n))throw Error(we(418));n.flags=n.flags&-4097|2,kt=!1,di=n}}}function ig(n){for(n=n.return;n!==null&&n.tag!==5&&n.tag!==3&&n.tag!==13;)n=n.return;di=n}function nu(n){if(n!==di)return!1;if(!kt)return ig(n),kt=!0,!1;var e;if((e=n.tag!==3)&&!(e=n.tag!==5)&&(e=n.type,e=e!=="head"&&e!=="body"&&!Md(n.type,n.memoizedProps)),e&&(e=fi)){if(Td(n))throw Ex(),Error(we(418));for(;e;)wx(n,e),e=Qr(e.nextSibling)}if(ig(n),n.tag===13){if(n=n.memoizedState,n=n!==null?n.dehydrated:null,!n)throw Error(we(317));e:{for(n=n.nextSibling,e=0;n;){if(n.nodeType===8){var t=n.data;if(t==="/$"){if(e===0){fi=Qr(n.nextSibling);break e}e--}else t!=="$"&&t!=="$!"&&t!=="$?"||e++}n=n.nextSibling}fi=null}}else fi=di?Qr(n.stateNode.nextSibling):null;return!0}function Ex(){for(var n=fi;n;)n=Qr(n.nextSibling)}function Wo(){fi=di=null,kt=!1}function lm(n){ki===null?ki=[n]:ki.push(n)}var TS=Cr.ReactCurrentBatchConfig;function ga(n,e,t){if(n=t.ref,n!==null&&typeof n!="function"&&typeof n!="object"){if(t._owner){if(t=t._owner,t){if(t.tag!==1)throw Error(we(309));var i=t.stateNode}if(!i)throw Error(we(147,n));var r=i,s=""+n;return e!==null&&e.ref!==null&&typeof e.ref=="function"&&e.ref._stringRef===s?e.ref:(e=function(o){var a=r.refs;o===null?delete a[s]:a[s]=o},e._stringRef=s,e)}if(typeof n!="string")throw Error(we(284));if(!t._owner)throw Error(we(290,n))}return n}function iu(n,e){throw n=Object.prototype.toString.call(e),Error(we(31,n==="[object Object]"?"object with keys {"+Object.keys(e).join(", ")+"}":n))}function rg(n){var e=n._init;return e(n._payload)}function Tx(n){function e(d,v){if(n){var y=d.deletions;y===null?(d.deletions=[v],d.flags|=16):y.push(v)}}function t(d,v){if(!n)return null;for(;v!==null;)e(d,v),v=v.sibling;return null}function i(d,v){for(d=new Map;v!==null;)v.key!==null?d.set(v.key,v):d.set(v.index,v),v=v.sibling;return d}function r(d,v){return d=ns(d,v),d.index=0,d.sibling=null,d}function s(d,v,y){return d.index=y,n?(y=d.alternate,y!==null?(y=y.index,y<v?(d.flags|=2,v):y):(d.flags|=2,v)):(d.flags|=1048576,v)}function o(d){return n&&d.alternate===null&&(d.flags|=2),d}function a(d,v,y,x){return v===null||v.tag!==6?(v=tf(y,d.mode,x),v.return=d,v):(v=r(v,y),v.return=d,v)}function l(d,v,y,x){var E=y.type;return E===Eo?c(d,v,y.props.children,x,y.key):v!==null&&(v.elementType===E||typeof E=="object"&&E!==null&&E.$$typeof===kr&&rg(E)===v.type)?(x=r(v,y.props),x.ref=ga(d,v,y),x.return=d,x):(x=sc(y.type,y.key,y.props,null,d.mode,x),x.ref=ga(d,v,y),x.return=d,x)}function u(d,v,y,x){return v===null||v.tag!==4||v.stateNode.containerInfo!==y.containerInfo||v.stateNode.implementation!==y.implementation?(v=nf(y,d.mode,x),v.return=d,v):(v=r(v,y.children||[]),v.return=d,v)}function c(d,v,y,x,E){return v===null||v.tag!==7?(v=Ls(y,d.mode,x,E),v.return=d,v):(v=r(v,y),v.return=d,v)}function h(d,v,y){if(typeof v=="string"&&v!==""||typeof v=="number")return v=tf(""+v,d.mode,y),v.return=d,v;if(typeof v=="object"&&v!==null){switch(v.$$typeof){case Yl:return y=sc(v.type,v.key,v.props,null,d.mode,y),y.ref=ga(d,null,v),y.return=d,y;case wo:return v=nf(v,d.mode,y),v.return=d,v;case kr:var x=v._init;return h(d,x(v._payload),y)}if(Ua(v)||ha(v))return v=Ls(v,d.mode,y,null),v.return=d,v;iu(d,v)}return null}function f(d,v,y,x){var E=v!==null?v.key:null;if(typeof y=="string"&&y!==""||typeof y=="number")return E!==null?null:a(d,v,""+y,x);if(typeof y=="object"&&y!==null){switch(y.$$typeof){case Yl:return y.key===E?l(d,v,y,x):null;case wo:return y.key===E?u(d,v,y,x):null;case kr:return E=y._init,f(d,v,E(y._payload),x)}if(Ua(y)||ha(y))return E!==null?null:c(d,v,y,x,null);iu(d,y)}return null}function p(d,v,y,x,E){if(typeof x=="string"&&x!==""||typeof x=="number")return d=d.get(y)||null,a(v,d,""+x,E);if(typeof x=="object"&&x!==null){switch(x.$$typeof){case Yl:return d=d.get(x.key===null?y:x.key)||null,l(v,d,x,E);case wo:return d=d.get(x.key===null?y:x.key)||null,u(v,d,x,E);case kr:var T=x._init;return p(d,v,y,T(x._payload),E)}if(Ua(x)||ha(x))return d=d.get(y)||null,c(v,d,x,E,null);iu(v,x)}return null}function m(d,v,y,x){for(var E=null,T=null,_=v,S=v=0,R=null;_!==null&&S<y.length;S++){_.index>S?(R=_,_=null):R=_.sibling;var b=f(d,_,y[S],x);if(b===null){_===null&&(_=R);break}n&&_&&b.alternate===null&&e(d,_),v=s(b,v,S),T===null?E=b:T.sibling=b,T=b,_=R}if(S===y.length)return t(d,_),kt&&Es(d,S),E;if(_===null){for(;S<y.length;S++)_=h(d,y[S],x),_!==null&&(v=s(_,v,S),T===null?E=_:T.sibling=_,T=_);return kt&&Es(d,S),E}for(_=i(d,_);S<y.length;S++)R=p(_,d,S,y[S],x),R!==null&&(n&&R.alternate!==null&&_.delete(R.key===null?S:R.key),v=s(R,v,S),T===null?E=R:T.sibling=R,T=R);return n&&_.forEach(function(I){return e(d,I)}),kt&&Es(d,S),E}function M(d,v,y,x){var E=ha(y);if(typeof E!="function")throw Error(we(150));if(y=E.call(y),y==null)throw Error(we(151));for(var T=E=null,_=v,S=v=0,R=null,b=y.next();_!==null&&!b.done;S++,b=y.next()){_.index>S?(R=_,_=null):R=_.sibling;var I=f(d,_,b.value,x);if(I===null){_===null&&(_=R);break}n&&_&&I.alternate===null&&e(d,_),v=s(I,v,S),T===null?E=I:T.sibling=I,T=I,_=R}if(b.done)return t(d,_),kt&&Es(d,S),E;if(_===null){for(;!b.done;S++,b=y.next())b=h(d,b.value,x),b!==null&&(v=s(b,v,S),T===null?E=b:T.sibling=b,T=b);return kt&&Es(d,S),E}for(_=i(d,_);!b.done;S++,b=y.next())b=p(_,d,S,b.value,x),b!==null&&(n&&b.alternate!==null&&_.delete(b.key===null?S:b.key),v=s(b,v,S),T===null?E=b:T.sibling=b,T=b);return n&&_.forEach(function(k){return e(d,k)}),kt&&Es(d,S),E}function g(d,v,y,x){if(typeof y=="object"&&y!==null&&y.type===Eo&&y.key===null&&(y=y.props.children),typeof y=="object"&&y!==null){switch(y.$$typeof){case Yl:e:{for(var E=y.key,T=v;T!==null;){if(T.key===E){if(E=y.type,E===Eo){if(T.tag===7){t(d,T.sibling),v=r(T,y.props.children),v.return=d,d=v;break e}}else if(T.elementType===E||typeof E=="object"&&E!==null&&E.$$typeof===kr&&rg(E)===T.type){t(d,T.sibling),v=r(T,y.props),v.ref=ga(d,T,y),v.return=d,d=v;break e}t(d,T);break}else e(d,T);T=T.sibling}y.type===Eo?(v=Ls(y.props.children,d.mode,x,y.key),v.return=d,d=v):(x=sc(y.type,y.key,y.props,null,d.mode,x),x.ref=ga(d,v,y),x.return=d,d=x)}return o(d);case wo:e:{for(T=y.key;v!==null;){if(v.key===T)if(v.tag===4&&v.stateNode.containerInfo===y.containerInfo&&v.stateNode.implementation===y.implementation){t(d,v.sibling),v=r(v,y.children||[]),v.return=d,d=v;break e}else{t(d,v);break}else e(d,v);v=v.sibling}v=nf(y,d.mode,x),v.return=d,d=v}return o(d);case kr:return T=y._init,g(d,v,T(y._payload),x)}if(Ua(y))return m(d,v,y,x);if(ha(y))return M(d,v,y,x);iu(d,y)}return typeof y=="string"&&y!==""||typeof y=="number"?(y=""+y,v!==null&&v.tag===6?(t(d,v.sibling),v=r(v,y),v.return=d,d=v):(t(d,v),v=tf(y,d.mode,x),v.return=d,d=v),o(d)):t(d,v)}return g}var Xo=Tx(!0),Ax=Tx(!1),Cc=us(null),Rc=null,Io=null,um=null;function cm(){um=Io=Rc=null}function hm(n){var e=Cc.current;Ut(Cc),n._currentValue=e}function bd(n,e,t){for(;n!==null;){var i=n.alternate;if((n.childLanes&e)!==e?(n.childLanes|=e,i!==null&&(i.childLanes|=e)):i!==null&&(i.childLanes&e)!==e&&(i.childLanes|=e),n===t)break;n=n.return}}function zo(n,e){Rc=n,um=Io=null,n=n.dependencies,n!==null&&n.firstContext!==null&&(n.lanes&e&&(ei=!0),n.firstContext=null)}function Ti(n){var e=n._currentValue;if(um!==n)if(n={context:n,memoizedValue:e,next:null},Io===null){if(Rc===null)throw Error(we(308));Io=n,Rc.dependencies={lanes:0,firstContext:n}}else Io=Io.next=n;return e}var Cs=null;function fm(n){Cs===null?Cs=[n]:Cs.push(n)}function bx(n,e,t,i){var r=e.interleaved;return r===null?(t.next=t,fm(e)):(t.next=r.next,r.next=t),e.interleaved=t,Ar(n,i)}function Ar(n,e){n.lanes|=e;var t=n.alternate;for(t!==null&&(t.lanes|=e),t=n,n=n.return;n!==null;)n.childLanes|=e,t=n.alternate,t!==null&&(t.childLanes|=e),t=n,n=n.return;return t.tag===3?t.stateNode:null}var zr=!1;function dm(n){n.updateQueue={baseState:n.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,interleaved:null,lanes:0},effects:null}}function Cx(n,e){n=n.updateQueue,e.updateQueue===n&&(e.updateQueue={baseState:n.baseState,firstBaseUpdate:n.firstBaseUpdate,lastBaseUpdate:n.lastBaseUpdate,shared:n.shared,effects:n.effects})}function Mr(n,e){return{eventTime:n,lane:e,tag:0,payload:null,callback:null,next:null}}function jr(n,e,t){var i=n.updateQueue;if(i===null)return null;if(i=i.shared,xt&2){var r=i.pending;return r===null?e.next=e:(e.next=r.next,r.next=e),i.pending=e,Ar(n,t)}return r=i.interleaved,r===null?(e.next=e,fm(i)):(e.next=r.next,r.next=e),i.interleaved=e,Ar(n,t)}function ju(n,e,t){if(e=e.updateQueue,e!==null&&(e=e.shared,(t&4194240)!==0)){var i=e.lanes;i&=n.pendingLanes,t|=i,e.lanes=t,Qp(n,t)}}function sg(n,e){var t=n.updateQueue,i=n.alternate;if(i!==null&&(i=i.updateQueue,t===i)){var r=null,s=null;if(t=t.firstBaseUpdate,t!==null){do{var o={eventTime:t.eventTime,lane:t.lane,tag:t.tag,payload:t.payload,callback:t.callback,next:null};s===null?r=s=o:s=s.next=o,t=t.next}while(t!==null);s===null?r=s=e:s=s.next=e}else r=s=e;t={baseState:i.baseState,firstBaseUpdate:r,lastBaseUpdate:s,shared:i.shared,effects:i.effects},n.updateQueue=t;return}n=t.lastBaseUpdate,n===null?t.firstBaseUpdate=e:n.next=e,t.lastBaseUpdate=e}function Pc(n,e,t,i){var r=n.updateQueue;zr=!1;var s=r.firstBaseUpdate,o=r.lastBaseUpdate,a=r.shared.pending;if(a!==null){r.shared.pending=null;var l=a,u=l.next;l.next=null,o===null?s=u:o.next=u,o=l;var c=n.alternate;c!==null&&(c=c.updateQueue,a=c.lastBaseUpdate,a!==o&&(a===null?c.firstBaseUpdate=u:a.next=u,c.lastBaseUpdate=l))}if(s!==null){var h=r.baseState;o=0,c=u=l=null,a=s;do{var f=a.lane,p=a.eventTime;if((i&f)===f){c!==null&&(c=c.next={eventTime:p,lane:0,tag:a.tag,payload:a.payload,callback:a.callback,next:null});e:{var m=n,M=a;switch(f=e,p=t,M.tag){case 1:if(m=M.payload,typeof m=="function"){h=m.call(p,h,f);break e}h=m;break e;case 3:m.flags=m.flags&-65537|128;case 0:if(m=M.payload,f=typeof m=="function"?m.call(p,h,f):m,f==null)break e;h=Wt({},h,f);break e;case 2:zr=!0}}a.callback!==null&&a.lane!==0&&(n.flags|=64,f=r.effects,f===null?r.effects=[a]:f.push(a))}else p={eventTime:p,lane:f,tag:a.tag,payload:a.payload,callback:a.callback,next:null},c===null?(u=c=p,l=h):c=c.next=p,o|=f;if(a=a.next,a===null){if(a=r.shared.pending,a===null)break;f=a,a=f.next,f.next=null,r.lastBaseUpdate=f,r.shared.pending=null}}while(!0);if(c===null&&(l=h),r.baseState=l,r.firstBaseUpdate=u,r.lastBaseUpdate=c,e=r.shared.interleaved,e!==null){r=e;do o|=r.lane,r=r.next;while(r!==e)}else s===null&&(r.shared.lanes=0);ks|=o,n.lanes=o,n.memoizedState=h}}function og(n,e,t){if(n=e.effects,e.effects=null,n!==null)for(e=0;e<n.length;e++){var i=n[e],r=i.callback;if(r!==null){if(i.callback=null,i=t,typeof r!="function")throw Error(we(191,r));r.call(i)}}}var Gl={},rr=us(Gl),gl=us(Gl),vl=us(Gl);function Rs(n){if(n===Gl)throw Error(we(174));return n}function pm(n,e){switch(Nt(vl,e),Nt(gl,n),Nt(rr,Gl),n=e.nodeType,n){case 9:case 11:e=(e=e.documentElement)?e.namespaceURI:ad(null,"");break;default:n=n===8?e.parentNode:e,e=n.namespaceURI||null,n=n.tagName,e=ad(e,n)}Ut(rr),Nt(rr,e)}function Yo(){Ut(rr),Ut(gl),Ut(vl)}function Rx(n){Rs(vl.current);var e=Rs(rr.current),t=ad(e,n.type);e!==t&&(Nt(gl,n),Nt(rr,t))}function mm(n){gl.current===n&&(Ut(rr),Ut(gl))}var Ht=us(0);function Lc(n){for(var e=n;e!==null;){if(e.tag===13){var t=e.memoizedState;if(t!==null&&(t=t.dehydrated,t===null||t.data==="$?"||t.data==="$!"))return e}else if(e.tag===19&&e.memoizedProps.revealOrder!==void 0){if(e.flags&128)return e}else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===n)break;for(;e.sibling===null;){if(e.return===null||e.return===n)return null;e=e.return}e.sibling.return=e.return,e=e.sibling}return null}var Kh=[];function gm(){for(var n=0;n<Kh.length;n++)Kh[n]._workInProgressVersionPrimary=null;Kh.length=0}var ec=Cr.ReactCurrentDispatcher,Zh=Cr.ReactCurrentBatchConfig,Os=0,Vt=null,sn=null,hn=null,Ic=!1,$a=!1,_l=0,AS=0;function Tn(){throw Error(we(321))}function vm(n,e){if(e===null)return!1;for(var t=0;t<e.length&&t<n.length;t++)if(!Yi(n[t],e[t]))return!1;return!0}function _m(n,e,t,i,r,s){if(Os=s,Vt=e,e.memoizedState=null,e.updateQueue=null,e.lanes=0,ec.current=n===null||n.memoizedState===null?PS:LS,n=t(i,r),$a){s=0;do{if($a=!1,_l=0,25<=s)throw Error(we(301));s+=1,hn=sn=null,e.updateQueue=null,ec.current=IS,n=t(i,r)}while($a)}if(ec.current=Nc,e=sn!==null&&sn.next!==null,Os=0,hn=sn=Vt=null,Ic=!1,e)throw Error(we(300));return n}function xm(){var n=_l!==0;return _l=0,n}function ji(){var n={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return hn===null?Vt.memoizedState=hn=n:hn=hn.next=n,hn}function Ai(){if(sn===null){var n=Vt.alternate;n=n!==null?n.memoizedState:null}else n=sn.next;var e=hn===null?Vt.memoizedState:hn.next;if(e!==null)hn=e,sn=n;else{if(n===null)throw Error(we(310));sn=n,n={memoizedState:sn.memoizedState,baseState:sn.baseState,baseQueue:sn.baseQueue,queue:sn.queue,next:null},hn===null?Vt.memoizedState=hn=n:hn=hn.next=n}return hn}function xl(n,e){return typeof e=="function"?e(n):e}function Jh(n){var e=Ai(),t=e.queue;if(t===null)throw Error(we(311));t.lastRenderedReducer=n;var i=sn,r=i.baseQueue,s=t.pending;if(s!==null){if(r!==null){var o=r.next;r.next=s.next,s.next=o}i.baseQueue=r=s,t.pending=null}if(r!==null){s=r.next,i=i.baseState;var a=o=null,l=null,u=s;do{var c=u.lane;if((Os&c)===c)l!==null&&(l=l.next={lane:0,action:u.action,hasEagerState:u.hasEagerState,eagerState:u.eagerState,next:null}),i=u.hasEagerState?u.eagerState:n(i,u.action);else{var h={lane:c,action:u.action,hasEagerState:u.hasEagerState,eagerState:u.eagerState,next:null};l===null?(a=l=h,o=i):l=l.next=h,Vt.lanes|=c,ks|=c}u=u.next}while(u!==null&&u!==s);l===null?o=i:l.next=a,Yi(i,e.memoizedState)||(ei=!0),e.memoizedState=i,e.baseState=o,e.baseQueue=l,t.lastRenderedState=i}if(n=t.interleaved,n!==null){r=n;do s=r.lane,Vt.lanes|=s,ks|=s,r=r.next;while(r!==n)}else r===null&&(t.lanes=0);return[e.memoizedState,t.dispatch]}function Qh(n){var e=Ai(),t=e.queue;if(t===null)throw Error(we(311));t.lastRenderedReducer=n;var i=t.dispatch,r=t.pending,s=e.memoizedState;if(r!==null){t.pending=null;var o=r=r.next;do s=n(s,o.action),o=o.next;while(o!==r);Yi(s,e.memoizedState)||(ei=!0),e.memoizedState=s,e.baseQueue===null&&(e.baseState=s),t.lastRenderedState=s}return[s,i]}function Px(){}function Lx(n,e){var t=Vt,i=Ai(),r=e(),s=!Yi(i.memoizedState,r);if(s&&(i.memoizedState=r,ei=!0),i=i.queue,ym(Dx.bind(null,t,i,n),[n]),i.getSnapshot!==e||s||hn!==null&&hn.memoizedState.tag&1){if(t.flags|=2048,yl(9,Nx.bind(null,t,i,r,e),void 0,null),fn===null)throw Error(we(349));Os&30||Ix(t,e,r)}return r}function Ix(n,e,t){n.flags|=16384,n={getSnapshot:e,value:t},e=Vt.updateQueue,e===null?(e={lastEffect:null,stores:null},Vt.updateQueue=e,e.stores=[n]):(t=e.stores,t===null?e.stores=[n]:t.push(n))}function Nx(n,e,t,i){e.value=t,e.getSnapshot=i,Ux(e)&&Fx(n)}function Dx(n,e,t){return t(function(){Ux(e)&&Fx(n)})}function Ux(n){var e=n.getSnapshot;n=n.value;try{var t=e();return!Yi(n,t)}catch{return!0}}function Fx(n){var e=Ar(n,1);e!==null&&Xi(e,n,1,-1)}function ag(n){var e=ji();return typeof n=="function"&&(n=n()),e.memoizedState=e.baseState=n,n={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:xl,lastRenderedState:n},e.queue=n,n=n.dispatch=RS.bind(null,Vt,n),[e.memoizedState,n]}function yl(n,e,t,i){return n={tag:n,create:e,destroy:t,deps:i,next:null},e=Vt.updateQueue,e===null?(e={lastEffect:null,stores:null},Vt.updateQueue=e,e.lastEffect=n.next=n):(t=e.lastEffect,t===null?e.lastEffect=n.next=n:(i=t.next,t.next=n,n.next=i,e.lastEffect=n)),n}function Ox(){return Ai().memoizedState}function tc(n,e,t,i){var r=ji();Vt.flags|=n,r.memoizedState=yl(1|e,t,void 0,i===void 0?null:i)}function oh(n,e,t,i){var r=Ai();i=i===void 0?null:i;var s=void 0;if(sn!==null){var o=sn.memoizedState;if(s=o.destroy,i!==null&&vm(i,o.deps)){r.memoizedState=yl(e,t,s,i);return}}Vt.flags|=n,r.memoizedState=yl(1|e,t,s,i)}function lg(n,e){return tc(8390656,8,n,e)}function ym(n,e){return oh(2048,8,n,e)}function kx(n,e){return oh(4,2,n,e)}function zx(n,e){return oh(4,4,n,e)}function Bx(n,e){if(typeof e=="function")return n=n(),e(n),function(){e(null)};if(e!=null)return n=n(),e.current=n,function(){e.current=null}}function Hx(n,e,t){return t=t!=null?t.concat([n]):null,oh(4,4,Bx.bind(null,e,n),t)}function Mm(){}function Gx(n,e){var t=Ai();e=e===void 0?null:e;var i=t.memoizedState;return i!==null&&e!==null&&vm(e,i[1])?i[0]:(t.memoizedState=[n,e],n)}function Vx(n,e){var t=Ai();e=e===void 0?null:e;var i=t.memoizedState;return i!==null&&e!==null&&vm(e,i[1])?i[0]:(n=n(),t.memoizedState=[n,e],n)}function Wx(n,e,t){return Os&21?(Yi(t,e)||(t=K_(),Vt.lanes|=t,ks|=t,n.baseState=!0),e):(n.baseState&&(n.baseState=!1,ei=!0),n.memoizedState=t)}function bS(n,e){var t=At;At=t!==0&&4>t?t:4,n(!0);var i=Zh.transition;Zh.transition={};try{n(!1),e()}finally{At=t,Zh.transition=i}}function Xx(){return Ai().memoizedState}function CS(n,e,t){var i=ts(n);if(t={lane:i,action:t,hasEagerState:!1,eagerState:null,next:null},Yx(n))qx(e,t);else if(t=bx(n,e,t,i),t!==null){var r=Yn();Xi(t,n,i,r),$x(t,e,i)}}function RS(n,e,t){var i=ts(n),r={lane:i,action:t,hasEagerState:!1,eagerState:null,next:null};if(Yx(n))qx(e,r);else{var s=n.alternate;if(n.lanes===0&&(s===null||s.lanes===0)&&(s=e.lastRenderedReducer,s!==null))try{var o=e.lastRenderedState,a=s(o,t);if(r.hasEagerState=!0,r.eagerState=a,Yi(a,o)){var l=e.interleaved;l===null?(r.next=r,fm(e)):(r.next=l.next,l.next=r),e.interleaved=r;return}}catch{}finally{}t=bx(n,e,r,i),t!==null&&(r=Yn(),Xi(t,n,i,r),$x(t,e,i))}}function Yx(n){var e=n.alternate;return n===Vt||e!==null&&e===Vt}function qx(n,e){$a=Ic=!0;var t=n.pending;t===null?e.next=e:(e.next=t.next,t.next=e),n.pending=e}function $x(n,e,t){if(t&4194240){var i=e.lanes;i&=n.pendingLanes,t|=i,e.lanes=t,Qp(n,t)}}var Nc={readContext:Ti,useCallback:Tn,useContext:Tn,useEffect:Tn,useImperativeHandle:Tn,useInsertionEffect:Tn,useLayoutEffect:Tn,useMemo:Tn,useReducer:Tn,useRef:Tn,useState:Tn,useDebugValue:Tn,useDeferredValue:Tn,useTransition:Tn,useMutableSource:Tn,useSyncExternalStore:Tn,useId:Tn,unstable_isNewReconciler:!1},PS={readContext:Ti,useCallback:function(n,e){return ji().memoizedState=[n,e===void 0?null:e],n},useContext:Ti,useEffect:lg,useImperativeHandle:function(n,e,t){return t=t!=null?t.concat([n]):null,tc(4194308,4,Bx.bind(null,e,n),t)},useLayoutEffect:function(n,e){return tc(4194308,4,n,e)},useInsertionEffect:function(n,e){return tc(4,2,n,e)},useMemo:function(n,e){var t=ji();return e=e===void 0?null:e,n=n(),t.memoizedState=[n,e],n},useReducer:function(n,e,t){var i=ji();return e=t!==void 0?t(e):e,i.memoizedState=i.baseState=e,n={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:n,lastRenderedState:e},i.queue=n,n=n.dispatch=CS.bind(null,Vt,n),[i.memoizedState,n]},useRef:function(n){var e=ji();return n={current:n},e.memoizedState=n},useState:ag,useDebugValue:Mm,useDeferredValue:function(n){return ji().memoizedState=n},useTransition:function(){var n=ag(!1),e=n[0];return n=bS.bind(null,n[1]),ji().memoizedState=n,[e,n]},useMutableSource:function(){},useSyncExternalStore:function(n,e,t){var i=Vt,r=ji();if(kt){if(t===void 0)throw Error(we(407));t=t()}else{if(t=e(),fn===null)throw Error(we(349));Os&30||Ix(i,e,t)}r.memoizedState=t;var s={value:t,getSnapshot:e};return r.queue=s,lg(Dx.bind(null,i,s,n),[n]),i.flags|=2048,yl(9,Nx.bind(null,i,s,t,e),void 0,null),t},useId:function(){var n=ji(),e=fn.identifierPrefix;if(kt){var t=yr,i=xr;t=(i&~(1<<32-Wi(i)-1)).toString(32)+t,e=":"+e+"R"+t,t=_l++,0<t&&(e+="H"+t.toString(32)),e+=":"}else t=AS++,e=":"+e+"r"+t.toString(32)+":";return n.memoizedState=e},unstable_isNewReconciler:!1},LS={readContext:Ti,useCallback:Gx,useContext:Ti,useEffect:ym,useImperativeHandle:Hx,useInsertionEffect:kx,useLayoutEffect:zx,useMemo:Vx,useReducer:Jh,useRef:Ox,useState:function(){return Jh(xl)},useDebugValue:Mm,useDeferredValue:function(n){var e=Ai();return Wx(e,sn.memoizedState,n)},useTransition:function(){var n=Jh(xl)[0],e=Ai().memoizedState;return[n,e]},useMutableSource:Px,useSyncExternalStore:Lx,useId:Xx,unstable_isNewReconciler:!1},IS={readContext:Ti,useCallback:Gx,useContext:Ti,useEffect:ym,useImperativeHandle:Hx,useInsertionEffect:kx,useLayoutEffect:zx,useMemo:Vx,useReducer:Qh,useRef:Ox,useState:function(){return Qh(xl)},useDebugValue:Mm,useDeferredValue:function(n){var e=Ai();return sn===null?e.memoizedState=n:Wx(e,sn.memoizedState,n)},useTransition:function(){var n=Qh(xl)[0],e=Ai().memoizedState;return[n,e]},useMutableSource:Px,useSyncExternalStore:Lx,useId:Xx,unstable_isNewReconciler:!1};function Fi(n,e){if(n&&n.defaultProps){e=Wt({},e),n=n.defaultProps;for(var t in n)e[t]===void 0&&(e[t]=n[t]);return e}return e}function Cd(n,e,t,i){e=n.memoizedState,t=t(i,e),t=t==null?e:Wt({},e,t),n.memoizedState=t,n.lanes===0&&(n.updateQueue.baseState=t)}var ah={isMounted:function(n){return(n=n._reactInternals)?Ys(n)===n:!1},enqueueSetState:function(n,e,t){n=n._reactInternals;var i=Yn(),r=ts(n),s=Mr(i,r);s.payload=e,t!=null&&(s.callback=t),e=jr(n,s,r),e!==null&&(Xi(e,n,r,i),ju(e,n,r))},enqueueReplaceState:function(n,e,t){n=n._reactInternals;var i=Yn(),r=ts(n),s=Mr(i,r);s.tag=1,s.payload=e,t!=null&&(s.callback=t),e=jr(n,s,r),e!==null&&(Xi(e,n,r,i),ju(e,n,r))},enqueueForceUpdate:function(n,e){n=n._reactInternals;var t=Yn(),i=ts(n),r=Mr(t,i);r.tag=2,e!=null&&(r.callback=e),e=jr(n,r,i),e!==null&&(Xi(e,n,i,t),ju(e,n,i))}};function ug(n,e,t,i,r,s,o){return n=n.stateNode,typeof n.shouldComponentUpdate=="function"?n.shouldComponentUpdate(i,s,o):e.prototype&&e.prototype.isPureReactComponent?!fl(t,i)||!fl(r,s):!0}function Kx(n,e,t){var i=!1,r=ss,s=e.contextType;return typeof s=="object"&&s!==null?s=Ti(s):(r=ni(e)?Us:Un.current,i=e.contextTypes,s=(i=i!=null)?Vo(n,r):ss),e=new e(t,s),n.memoizedState=e.state!==null&&e.state!==void 0?e.state:null,e.updater=ah,n.stateNode=e,e._reactInternals=n,i&&(n=n.stateNode,n.__reactInternalMemoizedUnmaskedChildContext=r,n.__reactInternalMemoizedMaskedChildContext=s),e}function cg(n,e,t,i){n=e.state,typeof e.componentWillReceiveProps=="function"&&e.componentWillReceiveProps(t,i),typeof e.UNSAFE_componentWillReceiveProps=="function"&&e.UNSAFE_componentWillReceiveProps(t,i),e.state!==n&&ah.enqueueReplaceState(e,e.state,null)}function Rd(n,e,t,i){var r=n.stateNode;r.props=t,r.state=n.memoizedState,r.refs={},dm(n);var s=e.contextType;typeof s=="object"&&s!==null?r.context=Ti(s):(s=ni(e)?Us:Un.current,r.context=Vo(n,s)),r.state=n.memoizedState,s=e.getDerivedStateFromProps,typeof s=="function"&&(Cd(n,e,s,t),r.state=n.memoizedState),typeof e.getDerivedStateFromProps=="function"||typeof r.getSnapshotBeforeUpdate=="function"||typeof r.UNSAFE_componentWillMount!="function"&&typeof r.componentWillMount!="function"||(e=r.state,typeof r.componentWillMount=="function"&&r.componentWillMount(),typeof r.UNSAFE_componentWillMount=="function"&&r.UNSAFE_componentWillMount(),e!==r.state&&ah.enqueueReplaceState(r,r.state,null),Pc(n,t,r,i),r.state=n.memoizedState),typeof r.componentDidMount=="function"&&(n.flags|=4194308)}function qo(n,e){try{var t="",i=e;do t+=oM(i),i=i.return;while(i);var r=t}catch(s){r=`
Error generating stack: `+s.message+`
`+s.stack}return{value:n,source:e,stack:r,digest:null}}function jh(n,e,t){return{value:n,source:null,stack:t??null,digest:e??null}}function Pd(n,e){try{console.error(e.value)}catch(t){setTimeout(function(){throw t})}}var NS=typeof WeakMap=="function"?WeakMap:Map;function Zx(n,e,t){t=Mr(-1,t),t.tag=3,t.payload={element:null};var i=e.value;return t.callback=function(){Uc||(Uc=!0,Bd=i),Pd(n,e)},t}function Jx(n,e,t){t=Mr(-1,t),t.tag=3;var i=n.type.getDerivedStateFromError;if(typeof i=="function"){var r=e.value;t.payload=function(){return i(r)},t.callback=function(){Pd(n,e)}}var s=n.stateNode;return s!==null&&typeof s.componentDidCatch=="function"&&(t.callback=function(){Pd(n,e),typeof i!="function"&&(es===null?es=new Set([this]):es.add(this));var o=e.stack;this.componentDidCatch(e.value,{componentStack:o!==null?o:""})}),t}function hg(n,e,t){var i=n.pingCache;if(i===null){i=n.pingCache=new NS;var r=new Set;i.set(e,r)}else r=i.get(e),r===void 0&&(r=new Set,i.set(e,r));r.has(t)||(r.add(t),n=qS.bind(null,n,e,t),e.then(n,n))}function fg(n){do{var e;if((e=n.tag===13)&&(e=n.memoizedState,e=e!==null?e.dehydrated!==null:!0),e)return n;n=n.return}while(n!==null);return null}function dg(n,e,t,i,r){return n.mode&1?(n.flags|=65536,n.lanes=r,n):(n===e?n.flags|=65536:(n.flags|=128,t.flags|=131072,t.flags&=-52805,t.tag===1&&(t.alternate===null?t.tag=17:(e=Mr(-1,1),e.tag=2,jr(t,e,1))),t.lanes|=1),n)}var DS=Cr.ReactCurrentOwner,ei=!1;function Vn(n,e,t,i){e.child=n===null?Ax(e,null,t,i):Xo(e,n.child,t,i)}function pg(n,e,t,i,r){t=t.render;var s=e.ref;return zo(e,r),i=_m(n,e,t,i,s,r),t=xm(),n!==null&&!ei?(e.updateQueue=n.updateQueue,e.flags&=-2053,n.lanes&=~r,br(n,e,r)):(kt&&t&&om(e),e.flags|=1,Vn(n,e,i,r),e.child)}function mg(n,e,t,i,r){if(n===null){var s=t.type;return typeof s=="function"&&!Rm(s)&&s.defaultProps===void 0&&t.compare===null&&t.defaultProps===void 0?(e.tag=15,e.type=s,Qx(n,e,s,i,r)):(n=sc(t.type,null,i,e,e.mode,r),n.ref=e.ref,n.return=e,e.child=n)}if(s=n.child,!(n.lanes&r)){var o=s.memoizedProps;if(t=t.compare,t=t!==null?t:fl,t(o,i)&&n.ref===e.ref)return br(n,e,r)}return e.flags|=1,n=ns(s,i),n.ref=e.ref,n.return=e,e.child=n}function Qx(n,e,t,i,r){if(n!==null){var s=n.memoizedProps;if(fl(s,i)&&n.ref===e.ref)if(ei=!1,e.pendingProps=i=s,(n.lanes&r)!==0)n.flags&131072&&(ei=!0);else return e.lanes=n.lanes,br(n,e,r)}return Ld(n,e,t,i,r)}function jx(n,e,t){var i=e.pendingProps,r=i.children,s=n!==null?n.memoizedState:null;if(i.mode==="hidden")if(!(e.mode&1))e.memoizedState={baseLanes:0,cachePool:null,transitions:null},Nt(Do,ui),ui|=t;else{if(!(t&1073741824))return n=s!==null?s.baseLanes|t:t,e.lanes=e.childLanes=1073741824,e.memoizedState={baseLanes:n,cachePool:null,transitions:null},e.updateQueue=null,Nt(Do,ui),ui|=n,null;e.memoizedState={baseLanes:0,cachePool:null,transitions:null},i=s!==null?s.baseLanes:t,Nt(Do,ui),ui|=i}else s!==null?(i=s.baseLanes|t,e.memoizedState=null):i=t,Nt(Do,ui),ui|=i;return Vn(n,e,r,t),e.child}function e1(n,e){var t=e.ref;(n===null&&t!==null||n!==null&&n.ref!==t)&&(e.flags|=512,e.flags|=2097152)}function Ld(n,e,t,i,r){var s=ni(t)?Us:Un.current;return s=Vo(e,s),zo(e,r),t=_m(n,e,t,i,s,r),i=xm(),n!==null&&!ei?(e.updateQueue=n.updateQueue,e.flags&=-2053,n.lanes&=~r,br(n,e,r)):(kt&&i&&om(e),e.flags|=1,Vn(n,e,t,r),e.child)}function gg(n,e,t,i,r){if(ni(t)){var s=!0;Tc(e)}else s=!1;if(zo(e,r),e.stateNode===null)nc(n,e),Kx(e,t,i),Rd(e,t,i,r),i=!0;else if(n===null){var o=e.stateNode,a=e.memoizedProps;o.props=a;var l=o.context,u=t.contextType;typeof u=="object"&&u!==null?u=Ti(u):(u=ni(t)?Us:Un.current,u=Vo(e,u));var c=t.getDerivedStateFromProps,h=typeof c=="function"||typeof o.getSnapshotBeforeUpdate=="function";h||typeof o.UNSAFE_componentWillReceiveProps!="function"&&typeof o.componentWillReceiveProps!="function"||(a!==i||l!==u)&&cg(e,o,i,u),zr=!1;var f=e.memoizedState;o.state=f,Pc(e,i,o,r),l=e.memoizedState,a!==i||f!==l||ti.current||zr?(typeof c=="function"&&(Cd(e,t,c,i),l=e.memoizedState),(a=zr||ug(e,t,a,i,f,l,u))?(h||typeof o.UNSAFE_componentWillMount!="function"&&typeof o.componentWillMount!="function"||(typeof o.componentWillMount=="function"&&o.componentWillMount(),typeof o.UNSAFE_componentWillMount=="function"&&o.UNSAFE_componentWillMount()),typeof o.componentDidMount=="function"&&(e.flags|=4194308)):(typeof o.componentDidMount=="function"&&(e.flags|=4194308),e.memoizedProps=i,e.memoizedState=l),o.props=i,o.state=l,o.context=u,i=a):(typeof o.componentDidMount=="function"&&(e.flags|=4194308),i=!1)}else{o=e.stateNode,Cx(n,e),a=e.memoizedProps,u=e.type===e.elementType?a:Fi(e.type,a),o.props=u,h=e.pendingProps,f=o.context,l=t.contextType,typeof l=="object"&&l!==null?l=Ti(l):(l=ni(t)?Us:Un.current,l=Vo(e,l));var p=t.getDerivedStateFromProps;(c=typeof p=="function"||typeof o.getSnapshotBeforeUpdate=="function")||typeof o.UNSAFE_componentWillReceiveProps!="function"&&typeof o.componentWillReceiveProps!="function"||(a!==h||f!==l)&&cg(e,o,i,l),zr=!1,f=e.memoizedState,o.state=f,Pc(e,i,o,r);var m=e.memoizedState;a!==h||f!==m||ti.current||zr?(typeof p=="function"&&(Cd(e,t,p,i),m=e.memoizedState),(u=zr||ug(e,t,u,i,f,m,l)||!1)?(c||typeof o.UNSAFE_componentWillUpdate!="function"&&typeof o.componentWillUpdate!="function"||(typeof o.componentWillUpdate=="function"&&o.componentWillUpdate(i,m,l),typeof o.UNSAFE_componentWillUpdate=="function"&&o.UNSAFE_componentWillUpdate(i,m,l)),typeof o.componentDidUpdate=="function"&&(e.flags|=4),typeof o.getSnapshotBeforeUpdate=="function"&&(e.flags|=1024)):(typeof o.componentDidUpdate!="function"||a===n.memoizedProps&&f===n.memoizedState||(e.flags|=4),typeof o.getSnapshotBeforeUpdate!="function"||a===n.memoizedProps&&f===n.memoizedState||(e.flags|=1024),e.memoizedProps=i,e.memoizedState=m),o.props=i,o.state=m,o.context=l,i=u):(typeof o.componentDidUpdate!="function"||a===n.memoizedProps&&f===n.memoizedState||(e.flags|=4),typeof o.getSnapshotBeforeUpdate!="function"||a===n.memoizedProps&&f===n.memoizedState||(e.flags|=1024),i=!1)}return Id(n,e,t,i,s,r)}function Id(n,e,t,i,r,s){e1(n,e);var o=(e.flags&128)!==0;if(!i&&!o)return r&&tg(e,t,!1),br(n,e,s);i=e.stateNode,DS.current=e;var a=o&&typeof t.getDerivedStateFromError!="function"?null:i.render();return e.flags|=1,n!==null&&o?(e.child=Xo(e,n.child,null,s),e.child=Xo(e,null,a,s)):Vn(n,e,a,s),e.memoizedState=i.state,r&&tg(e,t,!0),e.child}function t1(n){var e=n.stateNode;e.pendingContext?eg(n,e.pendingContext,e.pendingContext!==e.context):e.context&&eg(n,e.context,!1),pm(n,e.containerInfo)}function vg(n,e,t,i,r){return Wo(),lm(r),e.flags|=256,Vn(n,e,t,i),e.child}var Nd={dehydrated:null,treeContext:null,retryLane:0};function Dd(n){return{baseLanes:n,cachePool:null,transitions:null}}function n1(n,e,t){var i=e.pendingProps,r=Ht.current,s=!1,o=(e.flags&128)!==0,a;if((a=o)||(a=n!==null&&n.memoizedState===null?!1:(r&2)!==0),a?(s=!0,e.flags&=-129):(n===null||n.memoizedState!==null)&&(r|=1),Nt(Ht,r&1),n===null)return Ad(e),n=e.memoizedState,n!==null&&(n=n.dehydrated,n!==null)?(e.mode&1?n.data==="$!"?e.lanes=8:e.lanes=1073741824:e.lanes=1,null):(o=i.children,n=i.fallback,s?(i=e.mode,s=e.child,o={mode:"hidden",children:o},!(i&1)&&s!==null?(s.childLanes=0,s.pendingProps=o):s=ch(o,i,0,null),n=Ls(n,i,t,null),s.return=e,n.return=e,s.sibling=n,e.child=s,e.child.memoizedState=Dd(t),e.memoizedState=Nd,n):Sm(e,o));if(r=n.memoizedState,r!==null&&(a=r.dehydrated,a!==null))return US(n,e,o,i,a,r,t);if(s){s=i.fallback,o=e.mode,r=n.child,a=r.sibling;var l={mode:"hidden",children:i.children};return!(o&1)&&e.child!==r?(i=e.child,i.childLanes=0,i.pendingProps=l,e.deletions=null):(i=ns(r,l),i.subtreeFlags=r.subtreeFlags&14680064),a!==null?s=ns(a,s):(s=Ls(s,o,t,null),s.flags|=2),s.return=e,i.return=e,i.sibling=s,e.child=i,i=s,s=e.child,o=n.child.memoizedState,o=o===null?Dd(t):{baseLanes:o.baseLanes|t,cachePool:null,transitions:o.transitions},s.memoizedState=o,s.childLanes=n.childLanes&~t,e.memoizedState=Nd,i}return s=n.child,n=s.sibling,i=ns(s,{mode:"visible",children:i.children}),!(e.mode&1)&&(i.lanes=t),i.return=e,i.sibling=null,n!==null&&(t=e.deletions,t===null?(e.deletions=[n],e.flags|=16):t.push(n)),e.child=i,e.memoizedState=null,i}function Sm(n,e){return e=ch({mode:"visible",children:e},n.mode,0,null),e.return=n,n.child=e}function ru(n,e,t,i){return i!==null&&lm(i),Xo(e,n.child,null,t),n=Sm(e,e.pendingProps.children),n.flags|=2,e.memoizedState=null,n}function US(n,e,t,i,r,s,o){if(t)return e.flags&256?(e.flags&=-257,i=jh(Error(we(422))),ru(n,e,o,i)):e.memoizedState!==null?(e.child=n.child,e.flags|=128,null):(s=i.fallback,r=e.mode,i=ch({mode:"visible",children:i.children},r,0,null),s=Ls(s,r,o,null),s.flags|=2,i.return=e,s.return=e,i.sibling=s,e.child=i,e.mode&1&&Xo(e,n.child,null,o),e.child.memoizedState=Dd(o),e.memoizedState=Nd,s);if(!(e.mode&1))return ru(n,e,o,null);if(r.data==="$!"){if(i=r.nextSibling&&r.nextSibling.dataset,i)var a=i.dgst;return i=a,s=Error(we(419)),i=jh(s,i,void 0),ru(n,e,o,i)}if(a=(o&n.childLanes)!==0,ei||a){if(i=fn,i!==null){switch(o&-o){case 4:r=2;break;case 16:r=8;break;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:r=32;break;case 536870912:r=268435456;break;default:r=0}r=r&(i.suspendedLanes|o)?0:r,r!==0&&r!==s.retryLane&&(s.retryLane=r,Ar(n,r),Xi(i,n,r,-1))}return Cm(),i=jh(Error(we(421))),ru(n,e,o,i)}return r.data==="$?"?(e.flags|=128,e.child=n.child,e=$S.bind(null,n),r._reactRetry=e,null):(n=s.treeContext,fi=Qr(r.nextSibling),di=e,kt=!0,ki=null,n!==null&&(yi[Mi++]=xr,yi[Mi++]=yr,yi[Mi++]=Fs,xr=n.id,yr=n.overflow,Fs=e),e=Sm(e,i.children),e.flags|=4096,e)}function _g(n,e,t){n.lanes|=e;var i=n.alternate;i!==null&&(i.lanes|=e),bd(n.return,e,t)}function ef(n,e,t,i,r){var s=n.memoizedState;s===null?n.memoizedState={isBackwards:e,rendering:null,renderingStartTime:0,last:i,tail:t,tailMode:r}:(s.isBackwards=e,s.rendering=null,s.renderingStartTime=0,s.last=i,s.tail=t,s.tailMode=r)}function i1(n,e,t){var i=e.pendingProps,r=i.revealOrder,s=i.tail;if(Vn(n,e,i.children,t),i=Ht.current,i&2)i=i&1|2,e.flags|=128;else{if(n!==null&&n.flags&128)e:for(n=e.child;n!==null;){if(n.tag===13)n.memoizedState!==null&&_g(n,t,e);else if(n.tag===19)_g(n,t,e);else if(n.child!==null){n.child.return=n,n=n.child;continue}if(n===e)break e;for(;n.sibling===null;){if(n.return===null||n.return===e)break e;n=n.return}n.sibling.return=n.return,n=n.sibling}i&=1}if(Nt(Ht,i),!(e.mode&1))e.memoizedState=null;else switch(r){case"forwards":for(t=e.child,r=null;t!==null;)n=t.alternate,n!==null&&Lc(n)===null&&(r=t),t=t.sibling;t=r,t===null?(r=e.child,e.child=null):(r=t.sibling,t.sibling=null),ef(e,!1,r,t,s);break;case"backwards":for(t=null,r=e.child,e.child=null;r!==null;){if(n=r.alternate,n!==null&&Lc(n)===null){e.child=r;break}n=r.sibling,r.sibling=t,t=r,r=n}ef(e,!0,t,null,s);break;case"together":ef(e,!1,null,null,void 0);break;default:e.memoizedState=null}return e.child}function nc(n,e){!(e.mode&1)&&n!==null&&(n.alternate=null,e.alternate=null,e.flags|=2)}function br(n,e,t){if(n!==null&&(e.dependencies=n.dependencies),ks|=e.lanes,!(t&e.childLanes))return null;if(n!==null&&e.child!==n.child)throw Error(we(153));if(e.child!==null){for(n=e.child,t=ns(n,n.pendingProps),e.child=t,t.return=e;n.sibling!==null;)n=n.sibling,t=t.sibling=ns(n,n.pendingProps),t.return=e;t.sibling=null}return e.child}function FS(n,e,t){switch(e.tag){case 3:t1(e),Wo();break;case 5:Rx(e);break;case 1:ni(e.type)&&Tc(e);break;case 4:pm(e,e.stateNode.containerInfo);break;case 10:var i=e.type._context,r=e.memoizedProps.value;Nt(Cc,i._currentValue),i._currentValue=r;break;case 13:if(i=e.memoizedState,i!==null)return i.dehydrated!==null?(Nt(Ht,Ht.current&1),e.flags|=128,null):t&e.child.childLanes?n1(n,e,t):(Nt(Ht,Ht.current&1),n=br(n,e,t),n!==null?n.sibling:null);Nt(Ht,Ht.current&1);break;case 19:if(i=(t&e.childLanes)!==0,n.flags&128){if(i)return i1(n,e,t);e.flags|=128}if(r=e.memoizedState,r!==null&&(r.rendering=null,r.tail=null,r.lastEffect=null),Nt(Ht,Ht.current),i)break;return null;case 22:case 23:return e.lanes=0,jx(n,e,t)}return br(n,e,t)}var r1,Ud,s1,o1;r1=function(n,e){for(var t=e.child;t!==null;){if(t.tag===5||t.tag===6)n.appendChild(t.stateNode);else if(t.tag!==4&&t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return;t=t.return}t.sibling.return=t.return,t=t.sibling}};Ud=function(){};s1=function(n,e,t,i){var r=n.memoizedProps;if(r!==i){n=e.stateNode,Rs(rr.current);var s=null;switch(t){case"input":r=id(n,r),i=id(n,i),s=[];break;case"select":r=Wt({},r,{value:void 0}),i=Wt({},i,{value:void 0}),s=[];break;case"textarea":r=od(n,r),i=od(n,i),s=[];break;default:typeof r.onClick!="function"&&typeof i.onClick=="function"&&(n.onclick=wc)}ld(t,i);var o;t=null;for(u in r)if(!i.hasOwnProperty(u)&&r.hasOwnProperty(u)&&r[u]!=null)if(u==="style"){var a=r[u];for(o in a)a.hasOwnProperty(o)&&(t||(t={}),t[o]="")}else u!=="dangerouslySetInnerHTML"&&u!=="children"&&u!=="suppressContentEditableWarning"&&u!=="suppressHydrationWarning"&&u!=="autoFocus"&&(sl.hasOwnProperty(u)?s||(s=[]):(s=s||[]).push(u,null));for(u in i){var l=i[u];if(a=r!=null?r[u]:void 0,i.hasOwnProperty(u)&&l!==a&&(l!=null||a!=null))if(u==="style")if(a){for(o in a)!a.hasOwnProperty(o)||l&&l.hasOwnProperty(o)||(t||(t={}),t[o]="");for(o in l)l.hasOwnProperty(o)&&a[o]!==l[o]&&(t||(t={}),t[o]=l[o])}else t||(s||(s=[]),s.push(u,t)),t=l;else u==="dangerouslySetInnerHTML"?(l=l?l.__html:void 0,a=a?a.__html:void 0,l!=null&&a!==l&&(s=s||[]).push(u,l)):u==="children"?typeof l!="string"&&typeof l!="number"||(s=s||[]).push(u,""+l):u!=="suppressContentEditableWarning"&&u!=="suppressHydrationWarning"&&(sl.hasOwnProperty(u)?(l!=null&&u==="onScroll"&&Dt("scroll",n),s||a===l||(s=[])):(s=s||[]).push(u,l))}t&&(s=s||[]).push("style",t);var u=s;(e.updateQueue=u)&&(e.flags|=4)}};o1=function(n,e,t,i){t!==i&&(e.flags|=4)};function va(n,e){if(!kt)switch(n.tailMode){case"hidden":e=n.tail;for(var t=null;e!==null;)e.alternate!==null&&(t=e),e=e.sibling;t===null?n.tail=null:t.sibling=null;break;case"collapsed":t=n.tail;for(var i=null;t!==null;)t.alternate!==null&&(i=t),t=t.sibling;i===null?e||n.tail===null?n.tail=null:n.tail.sibling=null:i.sibling=null}}function An(n){var e=n.alternate!==null&&n.alternate.child===n.child,t=0,i=0;if(e)for(var r=n.child;r!==null;)t|=r.lanes|r.childLanes,i|=r.subtreeFlags&14680064,i|=r.flags&14680064,r.return=n,r=r.sibling;else for(r=n.child;r!==null;)t|=r.lanes|r.childLanes,i|=r.subtreeFlags,i|=r.flags,r.return=n,r=r.sibling;return n.subtreeFlags|=i,n.childLanes=t,e}function OS(n,e,t){var i=e.pendingProps;switch(am(e),e.tag){case 2:case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return An(e),null;case 1:return ni(e.type)&&Ec(),An(e),null;case 3:return i=e.stateNode,Yo(),Ut(ti),Ut(Un),gm(),i.pendingContext&&(i.context=i.pendingContext,i.pendingContext=null),(n===null||n.child===null)&&(nu(e)?e.flags|=4:n===null||n.memoizedState.isDehydrated&&!(e.flags&256)||(e.flags|=1024,ki!==null&&(Vd(ki),ki=null))),Ud(n,e),An(e),null;case 5:mm(e);var r=Rs(vl.current);if(t=e.type,n!==null&&e.stateNode!=null)s1(n,e,t,i,r),n.ref!==e.ref&&(e.flags|=512,e.flags|=2097152);else{if(!i){if(e.stateNode===null)throw Error(we(166));return An(e),null}if(n=Rs(rr.current),nu(e)){i=e.stateNode,t=e.type;var s=e.memoizedProps;switch(i[tr]=e,i[ml]=s,n=(e.mode&1)!==0,t){case"dialog":Dt("cancel",i),Dt("close",i);break;case"iframe":case"object":case"embed":Dt("load",i);break;case"video":case"audio":for(r=0;r<Oa.length;r++)Dt(Oa[r],i);break;case"source":Dt("error",i);break;case"img":case"image":case"link":Dt("error",i),Dt("load",i);break;case"details":Dt("toggle",i);break;case"input":b0(i,s),Dt("invalid",i);break;case"select":i._wrapperState={wasMultiple:!!s.multiple},Dt("invalid",i);break;case"textarea":R0(i,s),Dt("invalid",i)}ld(t,s),r=null;for(var o in s)if(s.hasOwnProperty(o)){var a=s[o];o==="children"?typeof a=="string"?i.textContent!==a&&(s.suppressHydrationWarning!==!0&&tu(i.textContent,a,n),r=["children",a]):typeof a=="number"&&i.textContent!==""+a&&(s.suppressHydrationWarning!==!0&&tu(i.textContent,a,n),r=["children",""+a]):sl.hasOwnProperty(o)&&a!=null&&o==="onScroll"&&Dt("scroll",i)}switch(t){case"input":ql(i),C0(i,s,!0);break;case"textarea":ql(i),P0(i);break;case"select":case"option":break;default:typeof s.onClick=="function"&&(i.onclick=wc)}i=r,e.updateQueue=i,i!==null&&(e.flags|=4)}else{o=r.nodeType===9?r:r.ownerDocument,n==="http://www.w3.org/1999/xhtml"&&(n=D_(t)),n==="http://www.w3.org/1999/xhtml"?t==="script"?(n=o.createElement("div"),n.innerHTML="<script><\/script>",n=n.removeChild(n.firstChild)):typeof i.is=="string"?n=o.createElement(t,{is:i.is}):(n=o.createElement(t),t==="select"&&(o=n,i.multiple?o.multiple=!0:i.size&&(o.size=i.size))):n=o.createElementNS(n,t),n[tr]=e,n[ml]=i,r1(n,e,!1,!1),e.stateNode=n;e:{switch(o=ud(t,i),t){case"dialog":Dt("cancel",n),Dt("close",n),r=i;break;case"iframe":case"object":case"embed":Dt("load",n),r=i;break;case"video":case"audio":for(r=0;r<Oa.length;r++)Dt(Oa[r],n);r=i;break;case"source":Dt("error",n),r=i;break;case"img":case"image":case"link":Dt("error",n),Dt("load",n),r=i;break;case"details":Dt("toggle",n),r=i;break;case"input":b0(n,i),r=id(n,i),Dt("invalid",n);break;case"option":r=i;break;case"select":n._wrapperState={wasMultiple:!!i.multiple},r=Wt({},i,{value:void 0}),Dt("invalid",n);break;case"textarea":R0(n,i),r=od(n,i),Dt("invalid",n);break;default:r=i}ld(t,r),a=r;for(s in a)if(a.hasOwnProperty(s)){var l=a[s];s==="style"?O_(n,l):s==="dangerouslySetInnerHTML"?(l=l?l.__html:void 0,l!=null&&U_(n,l)):s==="children"?typeof l=="string"?(t!=="textarea"||l!=="")&&ol(n,l):typeof l=="number"&&ol(n,""+l):s!=="suppressContentEditableWarning"&&s!=="suppressHydrationWarning"&&s!=="autoFocus"&&(sl.hasOwnProperty(s)?l!=null&&s==="onScroll"&&Dt("scroll",n):l!=null&&Yp(n,s,l,o))}switch(t){case"input":ql(n),C0(n,i,!1);break;case"textarea":ql(n),P0(n);break;case"option":i.value!=null&&n.setAttribute("value",""+rs(i.value));break;case"select":n.multiple=!!i.multiple,s=i.value,s!=null?Uo(n,!!i.multiple,s,!1):i.defaultValue!=null&&Uo(n,!!i.multiple,i.defaultValue,!0);break;default:typeof r.onClick=="function"&&(n.onclick=wc)}switch(t){case"button":case"input":case"select":case"textarea":i=!!i.autoFocus;break e;case"img":i=!0;break e;default:i=!1}}i&&(e.flags|=4)}e.ref!==null&&(e.flags|=512,e.flags|=2097152)}return An(e),null;case 6:if(n&&e.stateNode!=null)o1(n,e,n.memoizedProps,i);else{if(typeof i!="string"&&e.stateNode===null)throw Error(we(166));if(t=Rs(vl.current),Rs(rr.current),nu(e)){if(i=e.stateNode,t=e.memoizedProps,i[tr]=e,(s=i.nodeValue!==t)&&(n=di,n!==null))switch(n.tag){case 3:tu(i.nodeValue,t,(n.mode&1)!==0);break;case 5:n.memoizedProps.suppressHydrationWarning!==!0&&tu(i.nodeValue,t,(n.mode&1)!==0)}s&&(e.flags|=4)}else i=(t.nodeType===9?t:t.ownerDocument).createTextNode(i),i[tr]=e,e.stateNode=i}return An(e),null;case 13:if(Ut(Ht),i=e.memoizedState,n===null||n.memoizedState!==null&&n.memoizedState.dehydrated!==null){if(kt&&fi!==null&&e.mode&1&&!(e.flags&128))Ex(),Wo(),e.flags|=98560,s=!1;else if(s=nu(e),i!==null&&i.dehydrated!==null){if(n===null){if(!s)throw Error(we(318));if(s=e.memoizedState,s=s!==null?s.dehydrated:null,!s)throw Error(we(317));s[tr]=e}else Wo(),!(e.flags&128)&&(e.memoizedState=null),e.flags|=4;An(e),s=!1}else ki!==null&&(Vd(ki),ki=null),s=!0;if(!s)return e.flags&65536?e:null}return e.flags&128?(e.lanes=t,e):(i=i!==null,i!==(n!==null&&n.memoizedState!==null)&&i&&(e.child.flags|=8192,e.mode&1&&(n===null||Ht.current&1?on===0&&(on=3):Cm())),e.updateQueue!==null&&(e.flags|=4),An(e),null);case 4:return Yo(),Ud(n,e),n===null&&dl(e.stateNode.containerInfo),An(e),null;case 10:return hm(e.type._context),An(e),null;case 17:return ni(e.type)&&Ec(),An(e),null;case 19:if(Ut(Ht),s=e.memoizedState,s===null)return An(e),null;if(i=(e.flags&128)!==0,o=s.rendering,o===null)if(i)va(s,!1);else{if(on!==0||n!==null&&n.flags&128)for(n=e.child;n!==null;){if(o=Lc(n),o!==null){for(e.flags|=128,va(s,!1),i=o.updateQueue,i!==null&&(e.updateQueue=i,e.flags|=4),e.subtreeFlags=0,i=t,t=e.child;t!==null;)s=t,n=i,s.flags&=14680066,o=s.alternate,o===null?(s.childLanes=0,s.lanes=n,s.child=null,s.subtreeFlags=0,s.memoizedProps=null,s.memoizedState=null,s.updateQueue=null,s.dependencies=null,s.stateNode=null):(s.childLanes=o.childLanes,s.lanes=o.lanes,s.child=o.child,s.subtreeFlags=0,s.deletions=null,s.memoizedProps=o.memoizedProps,s.memoizedState=o.memoizedState,s.updateQueue=o.updateQueue,s.type=o.type,n=o.dependencies,s.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext}),t=t.sibling;return Nt(Ht,Ht.current&1|2),e.child}n=n.sibling}s.tail!==null&&Jt()>$o&&(e.flags|=128,i=!0,va(s,!1),e.lanes=4194304)}else{if(!i)if(n=Lc(o),n!==null){if(e.flags|=128,i=!0,t=n.updateQueue,t!==null&&(e.updateQueue=t,e.flags|=4),va(s,!0),s.tail===null&&s.tailMode==="hidden"&&!o.alternate&&!kt)return An(e),null}else 2*Jt()-s.renderingStartTime>$o&&t!==1073741824&&(e.flags|=128,i=!0,va(s,!1),e.lanes=4194304);s.isBackwards?(o.sibling=e.child,e.child=o):(t=s.last,t!==null?t.sibling=o:e.child=o,s.last=o)}return s.tail!==null?(e=s.tail,s.rendering=e,s.tail=e.sibling,s.renderingStartTime=Jt(),e.sibling=null,t=Ht.current,Nt(Ht,i?t&1|2:t&1),e):(An(e),null);case 22:case 23:return bm(),i=e.memoizedState!==null,n!==null&&n.memoizedState!==null!==i&&(e.flags|=8192),i&&e.mode&1?ui&1073741824&&(An(e),e.subtreeFlags&6&&(e.flags|=8192)):An(e),null;case 24:return null;case 25:return null}throw Error(we(156,e.tag))}function kS(n,e){switch(am(e),e.tag){case 1:return ni(e.type)&&Ec(),n=e.flags,n&65536?(e.flags=n&-65537|128,e):null;case 3:return Yo(),Ut(ti),Ut(Un),gm(),n=e.flags,n&65536&&!(n&128)?(e.flags=n&-65537|128,e):null;case 5:return mm(e),null;case 13:if(Ut(Ht),n=e.memoizedState,n!==null&&n.dehydrated!==null){if(e.alternate===null)throw Error(we(340));Wo()}return n=e.flags,n&65536?(e.flags=n&-65537|128,e):null;case 19:return Ut(Ht),null;case 4:return Yo(),null;case 10:return hm(e.type._context),null;case 22:case 23:return bm(),null;case 24:return null;default:return null}}var su=!1,Pn=!1,zS=typeof WeakSet=="function"?WeakSet:Set,ze=null;function No(n,e){var t=n.ref;if(t!==null)if(typeof t=="function")try{t(null)}catch(i){$t(n,e,i)}else t.current=null}function Fd(n,e,t){try{t()}catch(i){$t(n,e,i)}}var xg=!1;function BS(n,e){if(xd=yc,n=hx(),sm(n)){if("selectionStart"in n)var t={start:n.selectionStart,end:n.selectionEnd};else e:{t=(t=n.ownerDocument)&&t.defaultView||window;var i=t.getSelection&&t.getSelection();if(i&&i.rangeCount!==0){t=i.anchorNode;var r=i.anchorOffset,s=i.focusNode;i=i.focusOffset;try{t.nodeType,s.nodeType}catch{t=null;break e}var o=0,a=-1,l=-1,u=0,c=0,h=n,f=null;t:for(;;){for(var p;h!==t||r!==0&&h.nodeType!==3||(a=o+r),h!==s||i!==0&&h.nodeType!==3||(l=o+i),h.nodeType===3&&(o+=h.nodeValue.length),(p=h.firstChild)!==null;)f=h,h=p;for(;;){if(h===n)break t;if(f===t&&++u===r&&(a=o),f===s&&++c===i&&(l=o),(p=h.nextSibling)!==null)break;h=f,f=h.parentNode}h=p}t=a===-1||l===-1?null:{start:a,end:l}}else t=null}t=t||{start:0,end:0}}else t=null;for(yd={focusedElem:n,selectionRange:t},yc=!1,ze=e;ze!==null;)if(e=ze,n=e.child,(e.subtreeFlags&1028)!==0&&n!==null)n.return=e,ze=n;else for(;ze!==null;){e=ze;try{var m=e.alternate;if(e.flags&1024)switch(e.tag){case 0:case 11:case 15:break;case 1:if(m!==null){var M=m.memoizedProps,g=m.memoizedState,d=e.stateNode,v=d.getSnapshotBeforeUpdate(e.elementType===e.type?M:Fi(e.type,M),g);d.__reactInternalSnapshotBeforeUpdate=v}break;case 3:var y=e.stateNode.containerInfo;y.nodeType===1?y.textContent="":y.nodeType===9&&y.documentElement&&y.removeChild(y.documentElement);break;case 5:case 6:case 4:case 17:break;default:throw Error(we(163))}}catch(x){$t(e,e.return,x)}if(n=e.sibling,n!==null){n.return=e.return,ze=n;break}ze=e.return}return m=xg,xg=!1,m}function Ka(n,e,t){var i=e.updateQueue;if(i=i!==null?i.lastEffect:null,i!==null){var r=i=i.next;do{if((r.tag&n)===n){var s=r.destroy;r.destroy=void 0,s!==void 0&&Fd(e,t,s)}r=r.next}while(r!==i)}}function lh(n,e){if(e=e.updateQueue,e=e!==null?e.lastEffect:null,e!==null){var t=e=e.next;do{if((t.tag&n)===n){var i=t.create;t.destroy=i()}t=t.next}while(t!==e)}}function Od(n){var e=n.ref;if(e!==null){var t=n.stateNode;switch(n.tag){case 5:n=t;break;default:n=t}typeof e=="function"?e(n):e.current=n}}function a1(n){var e=n.alternate;e!==null&&(n.alternate=null,a1(e)),n.child=null,n.deletions=null,n.sibling=null,n.tag===5&&(e=n.stateNode,e!==null&&(delete e[tr],delete e[ml],delete e[wd],delete e[SS],delete e[wS])),n.stateNode=null,n.return=null,n.dependencies=null,n.memoizedProps=null,n.memoizedState=null,n.pendingProps=null,n.stateNode=null,n.updateQueue=null}function l1(n){return n.tag===5||n.tag===3||n.tag===4}function yg(n){e:for(;;){for(;n.sibling===null;){if(n.return===null||l1(n.return))return null;n=n.return}for(n.sibling.return=n.return,n=n.sibling;n.tag!==5&&n.tag!==6&&n.tag!==18;){if(n.flags&2||n.child===null||n.tag===4)continue e;n.child.return=n,n=n.child}if(!(n.flags&2))return n.stateNode}}function kd(n,e,t){var i=n.tag;if(i===5||i===6)n=n.stateNode,e?t.nodeType===8?t.parentNode.insertBefore(n,e):t.insertBefore(n,e):(t.nodeType===8?(e=t.parentNode,e.insertBefore(n,t)):(e=t,e.appendChild(n)),t=t._reactRootContainer,t!=null||e.onclick!==null||(e.onclick=wc));else if(i!==4&&(n=n.child,n!==null))for(kd(n,e,t),n=n.sibling;n!==null;)kd(n,e,t),n=n.sibling}function zd(n,e,t){var i=n.tag;if(i===5||i===6)n=n.stateNode,e?t.insertBefore(n,e):t.appendChild(n);else if(i!==4&&(n=n.child,n!==null))for(zd(n,e,t),n=n.sibling;n!==null;)zd(n,e,t),n=n.sibling}var gn=null,Oi=!1;function Pr(n,e,t){for(t=t.child;t!==null;)u1(n,e,t),t=t.sibling}function u1(n,e,t){if(ir&&typeof ir.onCommitFiberUnmount=="function")try{ir.onCommitFiberUnmount(eh,t)}catch{}switch(t.tag){case 5:Pn||No(t,e);case 6:var i=gn,r=Oi;gn=null,Pr(n,e,t),gn=i,Oi=r,gn!==null&&(Oi?(n=gn,t=t.stateNode,n.nodeType===8?n.parentNode.removeChild(t):n.removeChild(t)):gn.removeChild(t.stateNode));break;case 18:gn!==null&&(Oi?(n=gn,t=t.stateNode,n.nodeType===8?qh(n.parentNode,t):n.nodeType===1&&qh(n,t),cl(n)):qh(gn,t.stateNode));break;case 4:i=gn,r=Oi,gn=t.stateNode.containerInfo,Oi=!0,Pr(n,e,t),gn=i,Oi=r;break;case 0:case 11:case 14:case 15:if(!Pn&&(i=t.updateQueue,i!==null&&(i=i.lastEffect,i!==null))){r=i=i.next;do{var s=r,o=s.destroy;s=s.tag,o!==void 0&&(s&2||s&4)&&Fd(t,e,o),r=r.next}while(r!==i)}Pr(n,e,t);break;case 1:if(!Pn&&(No(t,e),i=t.stateNode,typeof i.componentWillUnmount=="function"))try{i.props=t.memoizedProps,i.state=t.memoizedState,i.componentWillUnmount()}catch(a){$t(t,e,a)}Pr(n,e,t);break;case 21:Pr(n,e,t);break;case 22:t.mode&1?(Pn=(i=Pn)||t.memoizedState!==null,Pr(n,e,t),Pn=i):Pr(n,e,t);break;default:Pr(n,e,t)}}function Mg(n){var e=n.updateQueue;if(e!==null){n.updateQueue=null;var t=n.stateNode;t===null&&(t=n.stateNode=new zS),e.forEach(function(i){var r=KS.bind(null,n,i);t.has(i)||(t.add(i),i.then(r,r))})}}function Ii(n,e){var t=e.deletions;if(t!==null)for(var i=0;i<t.length;i++){var r=t[i];try{var s=n,o=e,a=o;e:for(;a!==null;){switch(a.tag){case 5:gn=a.stateNode,Oi=!1;break e;case 3:gn=a.stateNode.containerInfo,Oi=!0;break e;case 4:gn=a.stateNode.containerInfo,Oi=!0;break e}a=a.return}if(gn===null)throw Error(we(160));u1(s,o,r),gn=null,Oi=!1;var l=r.alternate;l!==null&&(l.return=null),r.return=null}catch(u){$t(r,e,u)}}if(e.subtreeFlags&12854)for(e=e.child;e!==null;)c1(e,n),e=e.sibling}function c1(n,e){var t=n.alternate,i=n.flags;switch(n.tag){case 0:case 11:case 14:case 15:if(Ii(e,n),$i(n),i&4){try{Ka(3,n,n.return),lh(3,n)}catch(M){$t(n,n.return,M)}try{Ka(5,n,n.return)}catch(M){$t(n,n.return,M)}}break;case 1:Ii(e,n),$i(n),i&512&&t!==null&&No(t,t.return);break;case 5:if(Ii(e,n),$i(n),i&512&&t!==null&&No(t,t.return),n.flags&32){var r=n.stateNode;try{ol(r,"")}catch(M){$t(n,n.return,M)}}if(i&4&&(r=n.stateNode,r!=null)){var s=n.memoizedProps,o=t!==null?t.memoizedProps:s,a=n.type,l=n.updateQueue;if(n.updateQueue=null,l!==null)try{a==="input"&&s.type==="radio"&&s.name!=null&&I_(r,s),ud(a,o);var u=ud(a,s);for(o=0;o<l.length;o+=2){var c=l[o],h=l[o+1];c==="style"?O_(r,h):c==="dangerouslySetInnerHTML"?U_(r,h):c==="children"?ol(r,h):Yp(r,c,h,u)}switch(a){case"input":rd(r,s);break;case"textarea":N_(r,s);break;case"select":var f=r._wrapperState.wasMultiple;r._wrapperState.wasMultiple=!!s.multiple;var p=s.value;p!=null?Uo(r,!!s.multiple,p,!1):f!==!!s.multiple&&(s.defaultValue!=null?Uo(r,!!s.multiple,s.defaultValue,!0):Uo(r,!!s.multiple,s.multiple?[]:"",!1))}r[ml]=s}catch(M){$t(n,n.return,M)}}break;case 6:if(Ii(e,n),$i(n),i&4){if(n.stateNode===null)throw Error(we(162));r=n.stateNode,s=n.memoizedProps;try{r.nodeValue=s}catch(M){$t(n,n.return,M)}}break;case 3:if(Ii(e,n),$i(n),i&4&&t!==null&&t.memoizedState.isDehydrated)try{cl(e.containerInfo)}catch(M){$t(n,n.return,M)}break;case 4:Ii(e,n),$i(n);break;case 13:Ii(e,n),$i(n),r=n.child,r.flags&8192&&(s=r.memoizedState!==null,r.stateNode.isHidden=s,!s||r.alternate!==null&&r.alternate.memoizedState!==null||(Tm=Jt())),i&4&&Mg(n);break;case 22:if(c=t!==null&&t.memoizedState!==null,n.mode&1?(Pn=(u=Pn)||c,Ii(e,n),Pn=u):Ii(e,n),$i(n),i&8192){if(u=n.memoizedState!==null,(n.stateNode.isHidden=u)&&!c&&n.mode&1)for(ze=n,c=n.child;c!==null;){for(h=ze=c;ze!==null;){switch(f=ze,p=f.child,f.tag){case 0:case 11:case 14:case 15:Ka(4,f,f.return);break;case 1:No(f,f.return);var m=f.stateNode;if(typeof m.componentWillUnmount=="function"){i=f,t=f.return;try{e=i,m.props=e.memoizedProps,m.state=e.memoizedState,m.componentWillUnmount()}catch(M){$t(i,t,M)}}break;case 5:No(f,f.return);break;case 22:if(f.memoizedState!==null){wg(h);continue}}p!==null?(p.return=f,ze=p):wg(h)}c=c.sibling}e:for(c=null,h=n;;){if(h.tag===5){if(c===null){c=h;try{r=h.stateNode,u?(s=r.style,typeof s.setProperty=="function"?s.setProperty("display","none","important"):s.display="none"):(a=h.stateNode,l=h.memoizedProps.style,o=l!=null&&l.hasOwnProperty("display")?l.display:null,a.style.display=F_("display",o))}catch(M){$t(n,n.return,M)}}}else if(h.tag===6){if(c===null)try{h.stateNode.nodeValue=u?"":h.memoizedProps}catch(M){$t(n,n.return,M)}}else if((h.tag!==22&&h.tag!==23||h.memoizedState===null||h===n)&&h.child!==null){h.child.return=h,h=h.child;continue}if(h===n)break e;for(;h.sibling===null;){if(h.return===null||h.return===n)break e;c===h&&(c=null),h=h.return}c===h&&(c=null),h.sibling.return=h.return,h=h.sibling}}break;case 19:Ii(e,n),$i(n),i&4&&Mg(n);break;case 21:break;default:Ii(e,n),$i(n)}}function $i(n){var e=n.flags;if(e&2){try{e:{for(var t=n.return;t!==null;){if(l1(t)){var i=t;break e}t=t.return}throw Error(we(160))}switch(i.tag){case 5:var r=i.stateNode;i.flags&32&&(ol(r,""),i.flags&=-33);var s=yg(n);zd(n,s,r);break;case 3:case 4:var o=i.stateNode.containerInfo,a=yg(n);kd(n,a,o);break;default:throw Error(we(161))}}catch(l){$t(n,n.return,l)}n.flags&=-3}e&4096&&(n.flags&=-4097)}function HS(n,e,t){ze=n,h1(n)}function h1(n,e,t){for(var i=(n.mode&1)!==0;ze!==null;){var r=ze,s=r.child;if(r.tag===22&&i){var o=r.memoizedState!==null||su;if(!o){var a=r.alternate,l=a!==null&&a.memoizedState!==null||Pn;a=su;var u=Pn;if(su=o,(Pn=l)&&!u)for(ze=r;ze!==null;)o=ze,l=o.child,o.tag===22&&o.memoizedState!==null?Eg(r):l!==null?(l.return=o,ze=l):Eg(r);for(;s!==null;)ze=s,h1(s),s=s.sibling;ze=r,su=a,Pn=u}Sg(n)}else r.subtreeFlags&8772&&s!==null?(s.return=r,ze=s):Sg(n)}}function Sg(n){for(;ze!==null;){var e=ze;if(e.flags&8772){var t=e.alternate;try{if(e.flags&8772)switch(e.tag){case 0:case 11:case 15:Pn||lh(5,e);break;case 1:var i=e.stateNode;if(e.flags&4&&!Pn)if(t===null)i.componentDidMount();else{var r=e.elementType===e.type?t.memoizedProps:Fi(e.type,t.memoizedProps);i.componentDidUpdate(r,t.memoizedState,i.__reactInternalSnapshotBeforeUpdate)}var s=e.updateQueue;s!==null&&og(e,s,i);break;case 3:var o=e.updateQueue;if(o!==null){if(t=null,e.child!==null)switch(e.child.tag){case 5:t=e.child.stateNode;break;case 1:t=e.child.stateNode}og(e,o,t)}break;case 5:var a=e.stateNode;if(t===null&&e.flags&4){t=a;var l=e.memoizedProps;switch(e.type){case"button":case"input":case"select":case"textarea":l.autoFocus&&t.focus();break;case"img":l.src&&(t.src=l.src)}}break;case 6:break;case 4:break;case 12:break;case 13:if(e.memoizedState===null){var u=e.alternate;if(u!==null){var c=u.memoizedState;if(c!==null){var h=c.dehydrated;h!==null&&cl(h)}}}break;case 19:case 17:case 21:case 22:case 23:case 25:break;default:throw Error(we(163))}Pn||e.flags&512&&Od(e)}catch(f){$t(e,e.return,f)}}if(e===n){ze=null;break}if(t=e.sibling,t!==null){t.return=e.return,ze=t;break}ze=e.return}}function wg(n){for(;ze!==null;){var e=ze;if(e===n){ze=null;break}var t=e.sibling;if(t!==null){t.return=e.return,ze=t;break}ze=e.return}}function Eg(n){for(;ze!==null;){var e=ze;try{switch(e.tag){case 0:case 11:case 15:var t=e.return;try{lh(4,e)}catch(l){$t(e,t,l)}break;case 1:var i=e.stateNode;if(typeof i.componentDidMount=="function"){var r=e.return;try{i.componentDidMount()}catch(l){$t(e,r,l)}}var s=e.return;try{Od(e)}catch(l){$t(e,s,l)}break;case 5:var o=e.return;try{Od(e)}catch(l){$t(e,o,l)}}}catch(l){$t(e,e.return,l)}if(e===n){ze=null;break}var a=e.sibling;if(a!==null){a.return=e.return,ze=a;break}ze=e.return}}var GS=Math.ceil,Dc=Cr.ReactCurrentDispatcher,wm=Cr.ReactCurrentOwner,Ei=Cr.ReactCurrentBatchConfig,xt=0,fn=null,en=null,_n=0,ui=0,Do=us(0),on=0,Ml=null,ks=0,uh=0,Em=0,Za=null,jn=null,Tm=0,$o=1/0,gr=null,Uc=!1,Bd=null,es=null,ou=!1,Yr=null,Fc=0,Ja=0,Hd=null,ic=-1,rc=0;function Yn(){return xt&6?Jt():ic!==-1?ic:ic=Jt()}function ts(n){return n.mode&1?xt&2&&_n!==0?_n&-_n:TS.transition!==null?(rc===0&&(rc=K_()),rc):(n=At,n!==0||(n=window.event,n=n===void 0?16:nx(n.type)),n):1}function Xi(n,e,t,i){if(50<Ja)throw Ja=0,Hd=null,Error(we(185));zl(n,t,i),(!(xt&2)||n!==fn)&&(n===fn&&(!(xt&2)&&(uh|=t),on===4&&Wr(n,_n)),ii(n,i),t===1&&xt===0&&!(e.mode&1)&&($o=Jt()+500,sh&&cs()))}function ii(n,e){var t=n.callbackNode;TM(n,e);var i=xc(n,n===fn?_n:0);if(i===0)t!==null&&N0(t),n.callbackNode=null,n.callbackPriority=0;else if(e=i&-i,n.callbackPriority!==e){if(t!=null&&N0(t),e===1)n.tag===0?ES(Tg.bind(null,n)):Mx(Tg.bind(null,n)),yS(function(){!(xt&6)&&cs()}),t=null;else{switch(Z_(i)){case 1:t=Jp;break;case 4:t=q_;break;case 16:t=_c;break;case 536870912:t=$_;break;default:t=_c}t=x1(t,f1.bind(null,n))}n.callbackPriority=e,n.callbackNode=t}}function f1(n,e){if(ic=-1,rc=0,xt&6)throw Error(we(327));var t=n.callbackNode;if(Bo()&&n.callbackNode!==t)return null;var i=xc(n,n===fn?_n:0);if(i===0)return null;if(i&30||i&n.expiredLanes||e)e=Oc(n,i);else{e=i;var r=xt;xt|=2;var s=p1();(fn!==n||_n!==e)&&(gr=null,$o=Jt()+500,Ps(n,e));do try{XS();break}catch(a){d1(n,a)}while(!0);cm(),Dc.current=s,xt=r,en!==null?e=0:(fn=null,_n=0,e=on)}if(e!==0){if(e===2&&(r=pd(n),r!==0&&(i=r,e=Gd(n,r))),e===1)throw t=Ml,Ps(n,0),Wr(n,i),ii(n,Jt()),t;if(e===6)Wr(n,i);else{if(r=n.current.alternate,!(i&30)&&!VS(r)&&(e=Oc(n,i),e===2&&(s=pd(n),s!==0&&(i=s,e=Gd(n,s))),e===1))throw t=Ml,Ps(n,0),Wr(n,i),ii(n,Jt()),t;switch(n.finishedWork=r,n.finishedLanes=i,e){case 0:case 1:throw Error(we(345));case 2:Ts(n,jn,gr);break;case 3:if(Wr(n,i),(i&130023424)===i&&(e=Tm+500-Jt(),10<e)){if(xc(n,0)!==0)break;if(r=n.suspendedLanes,(r&i)!==i){Yn(),n.pingedLanes|=n.suspendedLanes&r;break}n.timeoutHandle=Sd(Ts.bind(null,n,jn,gr),e);break}Ts(n,jn,gr);break;case 4:if(Wr(n,i),(i&4194240)===i)break;for(e=n.eventTimes,r=-1;0<i;){var o=31-Wi(i);s=1<<o,o=e[o],o>r&&(r=o),i&=~s}if(i=r,i=Jt()-i,i=(120>i?120:480>i?480:1080>i?1080:1920>i?1920:3e3>i?3e3:4320>i?4320:1960*GS(i/1960))-i,10<i){n.timeoutHandle=Sd(Ts.bind(null,n,jn,gr),i);break}Ts(n,jn,gr);break;case 5:Ts(n,jn,gr);break;default:throw Error(we(329))}}}return ii(n,Jt()),n.callbackNode===t?f1.bind(null,n):null}function Gd(n,e){var t=Za;return n.current.memoizedState.isDehydrated&&(Ps(n,e).flags|=256),n=Oc(n,e),n!==2&&(e=jn,jn=t,e!==null&&Vd(e)),n}function Vd(n){jn===null?jn=n:jn.push.apply(jn,n)}function VS(n){for(var e=n;;){if(e.flags&16384){var t=e.updateQueue;if(t!==null&&(t=t.stores,t!==null))for(var i=0;i<t.length;i++){var r=t[i],s=r.getSnapshot;r=r.value;try{if(!Yi(s(),r))return!1}catch{return!1}}}if(t=e.child,e.subtreeFlags&16384&&t!==null)t.return=e,e=t;else{if(e===n)break;for(;e.sibling===null;){if(e.return===null||e.return===n)return!0;e=e.return}e.sibling.return=e.return,e=e.sibling}}return!0}function Wr(n,e){for(e&=~Em,e&=~uh,n.suspendedLanes|=e,n.pingedLanes&=~e,n=n.expirationTimes;0<e;){var t=31-Wi(e),i=1<<t;n[t]=-1,e&=~i}}function Tg(n){if(xt&6)throw Error(we(327));Bo();var e=xc(n,0);if(!(e&1))return ii(n,Jt()),null;var t=Oc(n,e);if(n.tag!==0&&t===2){var i=pd(n);i!==0&&(e=i,t=Gd(n,i))}if(t===1)throw t=Ml,Ps(n,0),Wr(n,e),ii(n,Jt()),t;if(t===6)throw Error(we(345));return n.finishedWork=n.current.alternate,n.finishedLanes=e,Ts(n,jn,gr),ii(n,Jt()),null}function Am(n,e){var t=xt;xt|=1;try{return n(e)}finally{xt=t,xt===0&&($o=Jt()+500,sh&&cs())}}function zs(n){Yr!==null&&Yr.tag===0&&!(xt&6)&&Bo();var e=xt;xt|=1;var t=Ei.transition,i=At;try{if(Ei.transition=null,At=1,n)return n()}finally{At=i,Ei.transition=t,xt=e,!(xt&6)&&cs()}}function bm(){ui=Do.current,Ut(Do)}function Ps(n,e){n.finishedWork=null,n.finishedLanes=0;var t=n.timeoutHandle;if(t!==-1&&(n.timeoutHandle=-1,xS(t)),en!==null)for(t=en.return;t!==null;){var i=t;switch(am(i),i.tag){case 1:i=i.type.childContextTypes,i!=null&&Ec();break;case 3:Yo(),Ut(ti),Ut(Un),gm();break;case 5:mm(i);break;case 4:Yo();break;case 13:Ut(Ht);break;case 19:Ut(Ht);break;case 10:hm(i.type._context);break;case 22:case 23:bm()}t=t.return}if(fn=n,en=n=ns(n.current,null),_n=ui=e,on=0,Ml=null,Em=uh=ks=0,jn=Za=null,Cs!==null){for(e=0;e<Cs.length;e++)if(t=Cs[e],i=t.interleaved,i!==null){t.interleaved=null;var r=i.next,s=t.pending;if(s!==null){var o=s.next;s.next=r,i.next=o}t.pending=i}Cs=null}return n}function d1(n,e){do{var t=en;try{if(cm(),ec.current=Nc,Ic){for(var i=Vt.memoizedState;i!==null;){var r=i.queue;r!==null&&(r.pending=null),i=i.next}Ic=!1}if(Os=0,hn=sn=Vt=null,$a=!1,_l=0,wm.current=null,t===null||t.return===null){on=1,Ml=e,en=null;break}e:{var s=n,o=t.return,a=t,l=e;if(e=_n,a.flags|=32768,l!==null&&typeof l=="object"&&typeof l.then=="function"){var u=l,c=a,h=c.tag;if(!(c.mode&1)&&(h===0||h===11||h===15)){var f=c.alternate;f?(c.updateQueue=f.updateQueue,c.memoizedState=f.memoizedState,c.lanes=f.lanes):(c.updateQueue=null,c.memoizedState=null)}var p=fg(o);if(p!==null){p.flags&=-257,dg(p,o,a,s,e),p.mode&1&&hg(s,u,e),e=p,l=u;var m=e.updateQueue;if(m===null){var M=new Set;M.add(l),e.updateQueue=M}else m.add(l);break e}else{if(!(e&1)){hg(s,u,e),Cm();break e}l=Error(we(426))}}else if(kt&&a.mode&1){var g=fg(o);if(g!==null){!(g.flags&65536)&&(g.flags|=256),dg(g,o,a,s,e),lm(qo(l,a));break e}}s=l=qo(l,a),on!==4&&(on=2),Za===null?Za=[s]:Za.push(s),s=o;do{switch(s.tag){case 3:s.flags|=65536,e&=-e,s.lanes|=e;var d=Zx(s,l,e);sg(s,d);break e;case 1:a=l;var v=s.type,y=s.stateNode;if(!(s.flags&128)&&(typeof v.getDerivedStateFromError=="function"||y!==null&&typeof y.componentDidCatch=="function"&&(es===null||!es.has(y)))){s.flags|=65536,e&=-e,s.lanes|=e;var x=Jx(s,a,e);sg(s,x);break e}}s=s.return}while(s!==null)}g1(t)}catch(E){e=E,en===t&&t!==null&&(en=t=t.return);continue}break}while(!0)}function p1(){var n=Dc.current;return Dc.current=Nc,n===null?Nc:n}function Cm(){(on===0||on===3||on===2)&&(on=4),fn===null||!(ks&268435455)&&!(uh&268435455)||Wr(fn,_n)}function Oc(n,e){var t=xt;xt|=2;var i=p1();(fn!==n||_n!==e)&&(gr=null,Ps(n,e));do try{WS();break}catch(r){d1(n,r)}while(!0);if(cm(),xt=t,Dc.current=i,en!==null)throw Error(we(261));return fn=null,_n=0,on}function WS(){for(;en!==null;)m1(en)}function XS(){for(;en!==null&&!gM();)m1(en)}function m1(n){var e=_1(n.alternate,n,ui);n.memoizedProps=n.pendingProps,e===null?g1(n):en=e,wm.current=null}function g1(n){var e=n;do{var t=e.alternate;if(n=e.return,e.flags&32768){if(t=kS(t,e),t!==null){t.flags&=32767,en=t;return}if(n!==null)n.flags|=32768,n.subtreeFlags=0,n.deletions=null;else{on=6,en=null;return}}else if(t=OS(t,e,ui),t!==null){en=t;return}if(e=e.sibling,e!==null){en=e;return}en=e=n}while(e!==null);on===0&&(on=5)}function Ts(n,e,t){var i=At,r=Ei.transition;try{Ei.transition=null,At=1,YS(n,e,t,i)}finally{Ei.transition=r,At=i}return null}function YS(n,e,t,i){do Bo();while(Yr!==null);if(xt&6)throw Error(we(327));t=n.finishedWork;var r=n.finishedLanes;if(t===null)return null;if(n.finishedWork=null,n.finishedLanes=0,t===n.current)throw Error(we(177));n.callbackNode=null,n.callbackPriority=0;var s=t.lanes|t.childLanes;if(AM(n,s),n===fn&&(en=fn=null,_n=0),!(t.subtreeFlags&2064)&&!(t.flags&2064)||ou||(ou=!0,x1(_c,function(){return Bo(),null})),s=(t.flags&15990)!==0,t.subtreeFlags&15990||s){s=Ei.transition,Ei.transition=null;var o=At;At=1;var a=xt;xt|=4,wm.current=null,BS(n,t),c1(t,n),fS(yd),yc=!!xd,yd=xd=null,n.current=t,HS(t),vM(),xt=a,At=o,Ei.transition=s}else n.current=t;if(ou&&(ou=!1,Yr=n,Fc=r),s=n.pendingLanes,s===0&&(es=null),yM(t.stateNode),ii(n,Jt()),e!==null)for(i=n.onRecoverableError,t=0;t<e.length;t++)r=e[t],i(r.value,{componentStack:r.stack,digest:r.digest});if(Uc)throw Uc=!1,n=Bd,Bd=null,n;return Fc&1&&n.tag!==0&&Bo(),s=n.pendingLanes,s&1?n===Hd?Ja++:(Ja=0,Hd=n):Ja=0,cs(),null}function Bo(){if(Yr!==null){var n=Z_(Fc),e=Ei.transition,t=At;try{if(Ei.transition=null,At=16>n?16:n,Yr===null)var i=!1;else{if(n=Yr,Yr=null,Fc=0,xt&6)throw Error(we(331));var r=xt;for(xt|=4,ze=n.current;ze!==null;){var s=ze,o=s.child;if(ze.flags&16){var a=s.deletions;if(a!==null){for(var l=0;l<a.length;l++){var u=a[l];for(ze=u;ze!==null;){var c=ze;switch(c.tag){case 0:case 11:case 15:Ka(8,c,s)}var h=c.child;if(h!==null)h.return=c,ze=h;else for(;ze!==null;){c=ze;var f=c.sibling,p=c.return;if(a1(c),c===u){ze=null;break}if(f!==null){f.return=p,ze=f;break}ze=p}}}var m=s.alternate;if(m!==null){var M=m.child;if(M!==null){m.child=null;do{var g=M.sibling;M.sibling=null,M=g}while(M!==null)}}ze=s}}if(s.subtreeFlags&2064&&o!==null)o.return=s,ze=o;else e:for(;ze!==null;){if(s=ze,s.flags&2048)switch(s.tag){case 0:case 11:case 15:Ka(9,s,s.return)}var d=s.sibling;if(d!==null){d.return=s.return,ze=d;break e}ze=s.return}}var v=n.current;for(ze=v;ze!==null;){o=ze;var y=o.child;if(o.subtreeFlags&2064&&y!==null)y.return=o,ze=y;else e:for(o=v;ze!==null;){if(a=ze,a.flags&2048)try{switch(a.tag){case 0:case 11:case 15:lh(9,a)}}catch(E){$t(a,a.return,E)}if(a===o){ze=null;break e}var x=a.sibling;if(x!==null){x.return=a.return,ze=x;break e}ze=a.return}}if(xt=r,cs(),ir&&typeof ir.onPostCommitFiberRoot=="function")try{ir.onPostCommitFiberRoot(eh,n)}catch{}i=!0}return i}finally{At=t,Ei.transition=e}}return!1}function Ag(n,e,t){e=qo(t,e),e=Zx(n,e,1),n=jr(n,e,1),e=Yn(),n!==null&&(zl(n,1,e),ii(n,e))}function $t(n,e,t){if(n.tag===3)Ag(n,n,t);else for(;e!==null;){if(e.tag===3){Ag(e,n,t);break}else if(e.tag===1){var i=e.stateNode;if(typeof e.type.getDerivedStateFromError=="function"||typeof i.componentDidCatch=="function"&&(es===null||!es.has(i))){n=qo(t,n),n=Jx(e,n,1),e=jr(e,n,1),n=Yn(),e!==null&&(zl(e,1,n),ii(e,n));break}}e=e.return}}function qS(n,e,t){var i=n.pingCache;i!==null&&i.delete(e),e=Yn(),n.pingedLanes|=n.suspendedLanes&t,fn===n&&(_n&t)===t&&(on===4||on===3&&(_n&130023424)===_n&&500>Jt()-Tm?Ps(n,0):Em|=t),ii(n,e)}function v1(n,e){e===0&&(n.mode&1?(e=Zl,Zl<<=1,!(Zl&130023424)&&(Zl=4194304)):e=1);var t=Yn();n=Ar(n,e),n!==null&&(zl(n,e,t),ii(n,t))}function $S(n){var e=n.memoizedState,t=0;e!==null&&(t=e.retryLane),v1(n,t)}function KS(n,e){var t=0;switch(n.tag){case 13:var i=n.stateNode,r=n.memoizedState;r!==null&&(t=r.retryLane);break;case 19:i=n.stateNode;break;default:throw Error(we(314))}i!==null&&i.delete(e),v1(n,t)}var _1;_1=function(n,e,t){if(n!==null)if(n.memoizedProps!==e.pendingProps||ti.current)ei=!0;else{if(!(n.lanes&t)&&!(e.flags&128))return ei=!1,FS(n,e,t);ei=!!(n.flags&131072)}else ei=!1,kt&&e.flags&1048576&&Sx(e,bc,e.index);switch(e.lanes=0,e.tag){case 2:var i=e.type;nc(n,e),n=e.pendingProps;var r=Vo(e,Un.current);zo(e,t),r=_m(null,e,i,n,r,t);var s=xm();return e.flags|=1,typeof r=="object"&&r!==null&&typeof r.render=="function"&&r.$$typeof===void 0?(e.tag=1,e.memoizedState=null,e.updateQueue=null,ni(i)?(s=!0,Tc(e)):s=!1,e.memoizedState=r.state!==null&&r.state!==void 0?r.state:null,dm(e),r.updater=ah,e.stateNode=r,r._reactInternals=e,Rd(e,i,n,t),e=Id(null,e,i,!0,s,t)):(e.tag=0,kt&&s&&om(e),Vn(null,e,r,t),e=e.child),e;case 16:i=e.elementType;e:{switch(nc(n,e),n=e.pendingProps,r=i._init,i=r(i._payload),e.type=i,r=e.tag=JS(i),n=Fi(i,n),r){case 0:e=Ld(null,e,i,n,t);break e;case 1:e=gg(null,e,i,n,t);break e;case 11:e=pg(null,e,i,n,t);break e;case 14:e=mg(null,e,i,Fi(i.type,n),t);break e}throw Error(we(306,i,""))}return e;case 0:return i=e.type,r=e.pendingProps,r=e.elementType===i?r:Fi(i,r),Ld(n,e,i,r,t);case 1:return i=e.type,r=e.pendingProps,r=e.elementType===i?r:Fi(i,r),gg(n,e,i,r,t);case 3:e:{if(t1(e),n===null)throw Error(we(387));i=e.pendingProps,s=e.memoizedState,r=s.element,Cx(n,e),Pc(e,i,null,t);var o=e.memoizedState;if(i=o.element,s.isDehydrated)if(s={element:i,isDehydrated:!1,cache:o.cache,pendingSuspenseBoundaries:o.pendingSuspenseBoundaries,transitions:o.transitions},e.updateQueue.baseState=s,e.memoizedState=s,e.flags&256){r=qo(Error(we(423)),e),e=vg(n,e,i,t,r);break e}else if(i!==r){r=qo(Error(we(424)),e),e=vg(n,e,i,t,r);break e}else for(fi=Qr(e.stateNode.containerInfo.firstChild),di=e,kt=!0,ki=null,t=Ax(e,null,i,t),e.child=t;t;)t.flags=t.flags&-3|4096,t=t.sibling;else{if(Wo(),i===r){e=br(n,e,t);break e}Vn(n,e,i,t)}e=e.child}return e;case 5:return Rx(e),n===null&&Ad(e),i=e.type,r=e.pendingProps,s=n!==null?n.memoizedProps:null,o=r.children,Md(i,r)?o=null:s!==null&&Md(i,s)&&(e.flags|=32),e1(n,e),Vn(n,e,o,t),e.child;case 6:return n===null&&Ad(e),null;case 13:return n1(n,e,t);case 4:return pm(e,e.stateNode.containerInfo),i=e.pendingProps,n===null?e.child=Xo(e,null,i,t):Vn(n,e,i,t),e.child;case 11:return i=e.type,r=e.pendingProps,r=e.elementType===i?r:Fi(i,r),pg(n,e,i,r,t);case 7:return Vn(n,e,e.pendingProps,t),e.child;case 8:return Vn(n,e,e.pendingProps.children,t),e.child;case 12:return Vn(n,e,e.pendingProps.children,t),e.child;case 10:e:{if(i=e.type._context,r=e.pendingProps,s=e.memoizedProps,o=r.value,Nt(Cc,i._currentValue),i._currentValue=o,s!==null)if(Yi(s.value,o)){if(s.children===r.children&&!ti.current){e=br(n,e,t);break e}}else for(s=e.child,s!==null&&(s.return=e);s!==null;){var a=s.dependencies;if(a!==null){o=s.child;for(var l=a.firstContext;l!==null;){if(l.context===i){if(s.tag===1){l=Mr(-1,t&-t),l.tag=2;var u=s.updateQueue;if(u!==null){u=u.shared;var c=u.pending;c===null?l.next=l:(l.next=c.next,c.next=l),u.pending=l}}s.lanes|=t,l=s.alternate,l!==null&&(l.lanes|=t),bd(s.return,t,e),a.lanes|=t;break}l=l.next}}else if(s.tag===10)o=s.type===e.type?null:s.child;else if(s.tag===18){if(o=s.return,o===null)throw Error(we(341));o.lanes|=t,a=o.alternate,a!==null&&(a.lanes|=t),bd(o,t,e),o=s.sibling}else o=s.child;if(o!==null)o.return=s;else for(o=s;o!==null;){if(o===e){o=null;break}if(s=o.sibling,s!==null){s.return=o.return,o=s;break}o=o.return}s=o}Vn(n,e,r.children,t),e=e.child}return e;case 9:return r=e.type,i=e.pendingProps.children,zo(e,t),r=Ti(r),i=i(r),e.flags|=1,Vn(n,e,i,t),e.child;case 14:return i=e.type,r=Fi(i,e.pendingProps),r=Fi(i.type,r),mg(n,e,i,r,t);case 15:return Qx(n,e,e.type,e.pendingProps,t);case 17:return i=e.type,r=e.pendingProps,r=e.elementType===i?r:Fi(i,r),nc(n,e),e.tag=1,ni(i)?(n=!0,Tc(e)):n=!1,zo(e,t),Kx(e,i,r),Rd(e,i,r,t),Id(null,e,i,!0,n,t);case 19:return i1(n,e,t);case 22:return jx(n,e,t)}throw Error(we(156,e.tag))};function x1(n,e){return Y_(n,e)}function ZS(n,e,t,i){this.tag=n,this.key=t,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.ref=null,this.pendingProps=e,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=i,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function wi(n,e,t,i){return new ZS(n,e,t,i)}function Rm(n){return n=n.prototype,!(!n||!n.isReactComponent)}function JS(n){if(typeof n=="function")return Rm(n)?1:0;if(n!=null){if(n=n.$$typeof,n===$p)return 11;if(n===Kp)return 14}return 2}function ns(n,e){var t=n.alternate;return t===null?(t=wi(n.tag,e,n.key,n.mode),t.elementType=n.elementType,t.type=n.type,t.stateNode=n.stateNode,t.alternate=n,n.alternate=t):(t.pendingProps=e,t.type=n.type,t.flags=0,t.subtreeFlags=0,t.deletions=null),t.flags=n.flags&14680064,t.childLanes=n.childLanes,t.lanes=n.lanes,t.child=n.child,t.memoizedProps=n.memoizedProps,t.memoizedState=n.memoizedState,t.updateQueue=n.updateQueue,e=n.dependencies,t.dependencies=e===null?null:{lanes:e.lanes,firstContext:e.firstContext},t.sibling=n.sibling,t.index=n.index,t.ref=n.ref,t}function sc(n,e,t,i,r,s){var o=2;if(i=n,typeof n=="function")Rm(n)&&(o=1);else if(typeof n=="string")o=5;else e:switch(n){case Eo:return Ls(t.children,r,s,e);case qp:o=8,r|=8;break;case jf:return n=wi(12,t,e,r|2),n.elementType=jf,n.lanes=s,n;case ed:return n=wi(13,t,e,r),n.elementType=ed,n.lanes=s,n;case td:return n=wi(19,t,e,r),n.elementType=td,n.lanes=s,n;case R_:return ch(t,r,s,e);default:if(typeof n=="object"&&n!==null)switch(n.$$typeof){case b_:o=10;break e;case C_:o=9;break e;case $p:o=11;break e;case Kp:o=14;break e;case kr:o=16,i=null;break e}throw Error(we(130,n==null?n:typeof n,""))}return e=wi(o,t,e,r),e.elementType=n,e.type=i,e.lanes=s,e}function Ls(n,e,t,i){return n=wi(7,n,i,e),n.lanes=t,n}function ch(n,e,t,i){return n=wi(22,n,i,e),n.elementType=R_,n.lanes=t,n.stateNode={isHidden:!1},n}function tf(n,e,t){return n=wi(6,n,null,e),n.lanes=t,n}function nf(n,e,t){return e=wi(4,n.children!==null?n.children:[],n.key,e),e.lanes=t,e.stateNode={containerInfo:n.containerInfo,pendingChildren:null,implementation:n.implementation},e}function QS(n,e,t,i,r){this.tag=e,this.containerInfo=n,this.finishedWork=this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.pendingContext=this.context=null,this.callbackPriority=0,this.eventTimes=Fh(0),this.expirationTimes=Fh(-1),this.entangledLanes=this.finishedLanes=this.mutableReadLanes=this.expiredLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=Fh(0),this.identifierPrefix=i,this.onRecoverableError=r,this.mutableSourceEagerHydrationData=null}function Pm(n,e,t,i,r,s,o,a,l){return n=new QS(n,e,t,a,l),e===1?(e=1,s===!0&&(e|=8)):e=0,s=wi(3,null,null,e),n.current=s,s.stateNode=n,s.memoizedState={element:i,isDehydrated:t,cache:null,transitions:null,pendingSuspenseBoundaries:null},dm(s),n}function jS(n,e,t){var i=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:wo,key:i==null?null:""+i,children:n,containerInfo:e,implementation:t}}function y1(n){if(!n)return ss;n=n._reactInternals;e:{if(Ys(n)!==n||n.tag!==1)throw Error(we(170));var e=n;do{switch(e.tag){case 3:e=e.stateNode.context;break e;case 1:if(ni(e.type)){e=e.stateNode.__reactInternalMemoizedMergedChildContext;break e}}e=e.return}while(e!==null);throw Error(we(171))}if(n.tag===1){var t=n.type;if(ni(t))return yx(n,t,e)}return e}function M1(n,e,t,i,r,s,o,a,l){return n=Pm(t,i,!0,n,r,s,o,a,l),n.context=y1(null),t=n.current,i=Yn(),r=ts(t),s=Mr(i,r),s.callback=e??null,jr(t,s,r),n.current.lanes=r,zl(n,r,i),ii(n,i),n}function hh(n,e,t,i){var r=e.current,s=Yn(),o=ts(r);return t=y1(t),e.context===null?e.context=t:e.pendingContext=t,e=Mr(s,o),e.payload={element:n},i=i===void 0?null:i,i!==null&&(e.callback=i),n=jr(r,e,o),n!==null&&(Xi(n,r,o,s),ju(n,r,o)),o}function kc(n){if(n=n.current,!n.child)return null;switch(n.child.tag){case 5:return n.child.stateNode;default:return n.child.stateNode}}function bg(n,e){if(n=n.memoizedState,n!==null&&n.dehydrated!==null){var t=n.retryLane;n.retryLane=t!==0&&t<e?t:e}}function Lm(n,e){bg(n,e),(n=n.alternate)&&bg(n,e)}function ew(){return null}var S1=typeof reportError=="function"?reportError:function(n){console.error(n)};function Im(n){this._internalRoot=n}fh.prototype.render=Im.prototype.render=function(n){var e=this._internalRoot;if(e===null)throw Error(we(409));hh(n,e,null,null)};fh.prototype.unmount=Im.prototype.unmount=function(){var n=this._internalRoot;if(n!==null){this._internalRoot=null;var e=n.containerInfo;zs(function(){hh(null,n,null,null)}),e[Tr]=null}};function fh(n){this._internalRoot=n}fh.prototype.unstable_scheduleHydration=function(n){if(n){var e=j_();n={blockedOn:null,target:n,priority:e};for(var t=0;t<Vr.length&&e!==0&&e<Vr[t].priority;t++);Vr.splice(t,0,n),t===0&&tx(n)}};function Nm(n){return!(!n||n.nodeType!==1&&n.nodeType!==9&&n.nodeType!==11)}function dh(n){return!(!n||n.nodeType!==1&&n.nodeType!==9&&n.nodeType!==11&&(n.nodeType!==8||n.nodeValue!==" react-mount-point-unstable "))}function Cg(){}function tw(n,e,t,i,r){if(r){if(typeof i=="function"){var s=i;i=function(){var u=kc(o);s.call(u)}}var o=M1(e,i,n,0,null,!1,!1,"",Cg);return n._reactRootContainer=o,n[Tr]=o.current,dl(n.nodeType===8?n.parentNode:n),zs(),o}for(;r=n.lastChild;)n.removeChild(r);if(typeof i=="function"){var a=i;i=function(){var u=kc(l);a.call(u)}}var l=Pm(n,0,!1,null,null,!1,!1,"",Cg);return n._reactRootContainer=l,n[Tr]=l.current,dl(n.nodeType===8?n.parentNode:n),zs(function(){hh(e,l,t,i)}),l}function ph(n,e,t,i,r){var s=t._reactRootContainer;if(s){var o=s;if(typeof r=="function"){var a=r;r=function(){var l=kc(o);a.call(l)}}hh(e,o,n,r)}else o=tw(t,e,n,r,i);return kc(o)}J_=function(n){switch(n.tag){case 3:var e=n.stateNode;if(e.current.memoizedState.isDehydrated){var t=Fa(e.pendingLanes);t!==0&&(Qp(e,t|1),ii(e,Jt()),!(xt&6)&&($o=Jt()+500,cs()))}break;case 13:zs(function(){var i=Ar(n,1);if(i!==null){var r=Yn();Xi(i,n,1,r)}}),Lm(n,1)}};jp=function(n){if(n.tag===13){var e=Ar(n,134217728);if(e!==null){var t=Yn();Xi(e,n,134217728,t)}Lm(n,134217728)}};Q_=function(n){if(n.tag===13){var e=ts(n),t=Ar(n,e);if(t!==null){var i=Yn();Xi(t,n,e,i)}Lm(n,e)}};j_=function(){return At};ex=function(n,e){var t=At;try{return At=n,e()}finally{At=t}};hd=function(n,e,t){switch(e){case"input":if(rd(n,t),e=t.name,t.type==="radio"&&e!=null){for(t=n;t.parentNode;)t=t.parentNode;for(t=t.querySelectorAll("input[name="+JSON.stringify(""+e)+'][type="radio"]'),e=0;e<t.length;e++){var i=t[e];if(i!==n&&i.form===n.form){var r=rh(i);if(!r)throw Error(we(90));L_(i),rd(i,r)}}}break;case"textarea":N_(n,t);break;case"select":e=t.value,e!=null&&Uo(n,!!t.multiple,e,!1)}};B_=Am;H_=zs;var nw={usingClientEntryPoint:!1,Events:[Hl,Co,rh,k_,z_,Am]},_a={findFiberByHostInstance:bs,bundleType:0,version:"18.3.1",rendererPackageName:"react-dom"},iw={bundleType:_a.bundleType,version:_a.version,rendererPackageName:_a.rendererPackageName,rendererConfig:_a.rendererConfig,overrideHookState:null,overrideHookStateDeletePath:null,overrideHookStateRenamePath:null,overrideProps:null,overridePropsDeletePath:null,overridePropsRenamePath:null,setErrorHandler:null,setSuspenseHandler:null,scheduleUpdate:null,currentDispatcherRef:Cr.ReactCurrentDispatcher,findHostInstanceByFiber:function(n){return n=W_(n),n===null?null:n.stateNode},findFiberByHostInstance:_a.findFiberByHostInstance||ew,findHostInstancesForRefresh:null,scheduleRefresh:null,scheduleRoot:null,setRefreshHandler:null,getCurrentFiber:null,reconcilerVersion:"18.3.1-next-f1338f8080-20240426"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var au=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!au.isDisabled&&au.supportsFiber)try{eh=au.inject(iw),ir=au}catch{}}vi.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=nw;vi.createPortal=function(n,e){var t=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!Nm(e))throw Error(we(200));return jS(n,e,null,t)};vi.createRoot=function(n,e){if(!Nm(n))throw Error(we(299));var t=!1,i="",r=S1;return e!=null&&(e.unstable_strictMode===!0&&(t=!0),e.identifierPrefix!==void 0&&(i=e.identifierPrefix),e.onRecoverableError!==void 0&&(r=e.onRecoverableError)),e=Pm(n,1,!1,null,null,t,!1,i,r),n[Tr]=e.current,dl(n.nodeType===8?n.parentNode:n),new Im(e)};vi.findDOMNode=function(n){if(n==null)return null;if(n.nodeType===1)return n;var e=n._reactInternals;if(e===void 0)throw typeof n.render=="function"?Error(we(188)):(n=Object.keys(n).join(","),Error(we(268,n)));return n=W_(e),n=n===null?null:n.stateNode,n};vi.flushSync=function(n){return zs(n)};vi.hydrate=function(n,e,t){if(!dh(e))throw Error(we(200));return ph(null,n,e,!0,t)};vi.hydrateRoot=function(n,e,t){if(!Nm(n))throw Error(we(405));var i=t!=null&&t.hydratedSources||null,r=!1,s="",o=S1;if(t!=null&&(t.unstable_strictMode===!0&&(r=!0),t.identifierPrefix!==void 0&&(s=t.identifierPrefix),t.onRecoverableError!==void 0&&(o=t.onRecoverableError)),e=M1(e,null,n,1,t??null,r,!1,s,o),n[Tr]=e.current,dl(n),i)for(n=0;n<i.length;n++)t=i[n],r=t._getVersion,r=r(t._source),e.mutableSourceEagerHydrationData==null?e.mutableSourceEagerHydrationData=[t,r]:e.mutableSourceEagerHydrationData.push(t,r);return new fh(e)};vi.render=function(n,e,t){if(!dh(e))throw Error(we(200));return ph(null,n,e,!1,t)};vi.unmountComponentAtNode=function(n){if(!dh(n))throw Error(we(40));return n._reactRootContainer?(zs(function(){ph(null,null,n,!1,function(){n._reactRootContainer=null,n[Tr]=null})}),!0):!1};vi.unstable_batchedUpdates=Am;vi.unstable_renderSubtreeIntoContainer=function(n,e,t,i){if(!dh(t))throw Error(we(200));if(n==null||n._reactInternals===void 0)throw Error(we(38));return ph(n,e,t,!1,i)};vi.version="18.3.1-next-f1338f8080-20240426";function w1(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(w1)}catch(n){console.error(n)}}w1(),w_.exports=vi;var rw=w_.exports,E1,Rg=rw;E1=Rg.createRoot,Rg.hydrateRoot;/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Dm="187",sw=0,Pg=1,ow=2,oc=1,T1=2,ka=3,Bs=0,Nn=1,Kt=2,Is=0,Qa=1,Sl=2,Lg=3,Ig=4,aw=5,So=100,lw=101,uw=102,cw=103,hw=104,fw=200,dw=201,pw=202,mw=203,A1=204,b1=205,gw=206,vw=207,_w=208,xw=209,yw=210,Mw=211,Sw=212,ww=213,Ew=214,Wd=0,Xd=1,Yd=2,wl=3,qd=4,$d=5,Kd=6,Zd=7,mh=0,Tw=1,Aw=2,Sr=0,Um=1,Fm=2,Om=3,gh=4,km=5,zm=6,Bm=7,C1=300,Ko=301,El=302,rf=303,sf=304,Tl=1e3,zi=1001,Jd=1002,vn=1003,bw=1004,lu=1005,Ln=1006,of=1007,qr=1008,hi=1009,R1=1010,P1=1011,Al=1012,Hm=1013,or=1014,Bi=1015,qn=1016,Gm=1017,Vm=1018,Zo=1020,L1=35902,I1=35899,N1=1021,D1=1022,Hi=1023,os=1026,$r=1027,Wm=1028,Xm=1029,Hs=1030,Ym=1031,qm=1033,ac=33776,lc=33777,uc=33778,cc=33779,Qd=35840,jd=35841,ep=35842,tp=35843,np=36196,ip=37492,rp=37496,sp=37488,op=37489,zc=37490,ap=37491,lp=37808,up=37809,cp=37810,hp=37811,fp=37812,dp=37813,pp=37814,mp=37815,gp=37816,vp=37817,_p=37818,xp=37819,yp=37820,Mp=37821,Sp=36492,wp=36494,Ep=36495,Tp=36283,Ap=36284,Bc=36285,bp=36286,Cw=3200,Jo=0,Rw=1,_r="",Wn="srgb",Hc="srgb-linear",Gc="linear",Tt="srgb",af=7680,Pw=519,Lw=512,Iw=513,Nw=514,U1=515,Dw=516,Uw=517,F1=518,O1=519,k1=35044,Ng="300 es",Gi=2e3,bl=2001;function Fw(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function Vc(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Ow(){const n=Vc("canvas");return n.style.display="block",n}const Dg={};function Wc(...n){const e="THREE."+n.shift();console.log(e,...n)}function z1(n){const e=n[0];if(typeof e=="string"&&e.startsWith("TSL:")){const t=n[1];t&&t.isStackTrace?n[0]+=" "+t.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function et(...n){n=z1(n);const e="THREE."+n.shift();{const t=n[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...n)}}function Mt(...n){n=z1(n);const e="THREE."+n.shift();{const t=n[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...n)}}function hc(...n){const e=n.join(" ");e in Dg||(Dg[e]=!0,et(...n))}function kw(n,e,t){return new Promise(function(i,r){function s(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:r();break;case n.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:i()}}setTimeout(s,t)})}const zw={[Wd]:Wd,[Yd]:Kd,[qd]:qd,[wl]:$d,[Xd]:Xd,[Kd]:Yd,[Zd]:Zd,[$d]:wl};class qs{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){const i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){const i=this._listeners;if(i===void 0)return;const r=i[e];if(r!==void 0){const s=r.indexOf(t);s!==-1&&r.splice(s,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const i=t[e.type];if(i!==void 0){e.target=this;const r=i.slice(0);for(let s=0,o=r.length;s<o;s++)r[s].call(this,e);e.target=null}}}const bn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],lf=Math.PI/180,Cp=180/Math.PI;function hs(){const n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(bn[n&255]+bn[n>>8&255]+bn[n>>16&255]+bn[n>>24&255]+"-"+bn[e&255]+bn[e>>8&255]+"-"+bn[e>>16&15|64]+bn[e>>24&255]+"-"+bn[t&63|128]+bn[t>>8&255]+"-"+bn[t>>16&255]+bn[t>>24&255]+bn[i&255]+bn[i>>8&255]+bn[i>>16&255]+bn[i>>24&255]).toLowerCase()}function mt(n,e,t){return Math.max(e,Math.min(t,n))}function Bw(n,e){return(n%e+e)%e}function uf(n,e,t){return(1-t)*n+t*e}function Hw(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function vh(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function B1(n,e){if(e.constructor===Float32Array)return n;const t=vh(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/t,-1)}function H1(n,e){if(e.constructor===Float32Array)return n;const t=vh(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*t)}const m0=class m0{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,i=this.y,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6],this.y=r[1]*t+r[4]*i+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=mt(this.x,e.x,t.x),this.y=mt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=mt(this.x,e,t),this.y=mt(this.y,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(mt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(mt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const i=Math.cos(t),r=Math.sin(t),s=this.x-e.x,o=this.y-e.y;return this.x=s*i-o*r+e.x,this.y=s*r+o*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};m0.prototype.isVector2=!0;let Ee=m0;class dn{constructor(e=0,t=0,i=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=r}static slerpFlat(e,t,i,r,s,o,a){let l=i[r+0],u=i[r+1],c=i[r+2],h=i[r+3],f=s[o+0],p=s[o+1],m=s[o+2],M=s[o+3];if(h!==M||l!==f||u!==p||c!==m){let g=l*f+u*p+c*m+h*M;g<0&&(f=-f,p=-p,m=-m,M=-M,g=-g);let d=1-a;if(g<.9995){const v=Math.acos(g),y=Math.sin(v);d=Math.sin(d*v)/y,a=Math.sin(a*v)/y,l=l*d+f*a,u=u*d+p*a,c=c*d+m*a,h=h*d+M*a}else{l=l*d+f*a,u=u*d+p*a,c=c*d+m*a,h=h*d+M*a;const v=1/Math.sqrt(l*l+u*u+c*c+h*h);l*=v,u*=v,c*=v,h*=v}}e[t]=l,e[t+1]=u,e[t+2]=c,e[t+3]=h}static multiplyQuaternionsFlat(e,t,i,r,s,o){const a=i[r],l=i[r+1],u=i[r+2],c=i[r+3],h=s[o],f=s[o+1],p=s[o+2],m=s[o+3];return e[t]=a*m+c*h+l*p-u*f,e[t+1]=l*m+c*f+u*h-a*p,e[t+2]=u*m+c*p+a*f-l*h,e[t+3]=c*m-a*h-l*f-u*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,r){return this._x=e,this._y=t,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const i=e._x,r=e._y,s=e._z,o=e._order,a=Math.cos,l=Math.sin,u=a(i/2),c=a(r/2),h=a(s/2),f=l(i/2),p=l(r/2),m=l(s/2);switch(o){case"XYZ":this._x=f*c*h+u*p*m,this._y=u*p*h-f*c*m,this._z=u*c*m+f*p*h,this._w=u*c*h-f*p*m;break;case"YXZ":this._x=f*c*h+u*p*m,this._y=u*p*h-f*c*m,this._z=u*c*m-f*p*h,this._w=u*c*h+f*p*m;break;case"ZXY":this._x=f*c*h-u*p*m,this._y=u*p*h+f*c*m,this._z=u*c*m+f*p*h,this._w=u*c*h-f*p*m;break;case"ZYX":this._x=f*c*h-u*p*m,this._y=u*p*h+f*c*m,this._z=u*c*m-f*p*h,this._w=u*c*h+f*p*m;break;case"YZX":this._x=f*c*h+u*p*m,this._y=u*p*h+f*c*m,this._z=u*c*m-f*p*h,this._w=u*c*h-f*p*m;break;case"XZY":this._x=f*c*h-u*p*m,this._y=u*p*h-f*c*m,this._z=u*c*m+f*p*h,this._w=u*c*h+f*p*m;break;default:et("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const i=t/2,r=Math.sin(i);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,i=t[0],r=t[4],s=t[8],o=t[1],a=t[5],l=t[9],u=t[2],c=t[6],h=t[10],f=i+a+h;if(f>0){const p=.5/Math.sqrt(f+1);this._w=.25/p,this._x=(c-l)*p,this._y=(s-u)*p,this._z=(o-r)*p}else if(i>a&&i>h){const p=2*Math.sqrt(1+i-a-h);this._w=(c-l)/p,this._x=.25*p,this._y=(r+o)/p,this._z=(s+u)/p}else if(a>h){const p=2*Math.sqrt(1+a-i-h);this._w=(s-u)/p,this._x=(r+o)/p,this._y=.25*p,this._z=(l+c)/p}else{const p=2*Math.sqrt(1+h-i-a);this._w=(o-r)/p,this._x=(s+u)/p,this._y=(l+c)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(mt(this.dot(e),-1,1)))}rotateTowards(e,t){const i=this.angleTo(e);if(i===0)return this;const r=Math.min(1,t/i);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const i=e._x,r=e._y,s=e._z,o=e._w,a=t._x,l=t._y,u=t._z,c=t._w;return this._x=i*c+o*a+r*u-s*l,this._y=r*c+o*l+s*a-i*u,this._z=s*c+o*u+i*l-r*a,this._w=o*c-i*a-r*l-s*u,this._onChangeCallback(),this}slerp(e,t){let i=e._x,r=e._y,s=e._z,o=e._w,a=this.dot(e);a<0&&(i=-i,r=-r,s=-s,o=-o,a=-a);let l=1-t;if(a<.9995){const u=Math.acos(a),c=Math.sin(u);l=Math.sin(l*u)/c,t=Math.sin(t*u)/c,this._x=this._x*l+i*t,this._y=this._y*l+r*t,this._z=this._z*l+s*t,this._w=this._w*l+o*t,this._onChangeCallback()}else this._x=this._x*l+i*t,this._y=this._y*l+r*t,this._z=this._z*l+s*t,this._w=this._w*l+o*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}const g0=class g0{constructor(e=0,t=0,i=0){this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Ug.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Ug.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6]*r,this.y=s[1]*t+s[4]*i+s[7]*r,this.z=s[2]*t+s[5]*i+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,i=this.y,r=this.z,s=e.elements,o=1/(s[3]*t+s[7]*i+s[11]*r+s[15]);return this.x=(s[0]*t+s[4]*i+s[8]*r+s[12])*o,this.y=(s[1]*t+s[5]*i+s[9]*r+s[13])*o,this.z=(s[2]*t+s[6]*i+s[10]*r+s[14])*o,this}applyQuaternion(e){const t=this.x,i=this.y,r=this.z,s=e.x,o=e.y,a=e.z,l=e.w,u=2*(o*r-a*i),c=2*(a*t-s*r),h=2*(s*i-o*t);return this.x=t+l*u+o*h-a*c,this.y=i+l*c+a*u-s*h,this.z=r+l*h+s*c-o*u,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[4]*i+s[8]*r,this.y=s[1]*t+s[5]*i+s[9]*r,this.z=s[2]*t+s[6]*i+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=mt(this.x,e.x,t.x),this.y=mt(this.y,e.y,t.y),this.z=mt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=mt(this.x,e,t),this.y=mt(this.y,e,t),this.z=mt(this.z,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(mt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const i=e.x,r=e.y,s=e.z,o=t.x,a=t.y,l=t.z;return this.x=r*l-s*a,this.y=s*o-i*l,this.z=i*a-r*o,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return cf.copy(this).projectOnVector(e),this.sub(cf)}reflect(e){return this.sub(cf.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(mt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y,r=this.z-e.z;return t*t+i*i+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){const r=Math.sin(t)*e;return this.x=r*Math.sin(i),this.y=Math.cos(t)*e,this.z=r*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};g0.prototype.isVector3=!0;let C=g0;const cf=new C,Ug=new dn,v0=class v0{constructor(e,t,i,r,s,o,a,l,u){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,o,a,l,u)}set(e,t,i,r,s,o,a,l,u){const c=this.elements;return c[0]=e,c[1]=r,c[2]=a,c[3]=t,c[4]=s,c[5]=l,c[6]=i,c[7]=o,c[8]=u,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,r=t.elements,s=this.elements,o=i[0],a=i[3],l=i[6],u=i[1],c=i[4],h=i[7],f=i[2],p=i[5],m=i[8],M=r[0],g=r[3],d=r[6],v=r[1],y=r[4],x=r[7],E=r[2],T=r[5],_=r[8];return s[0]=o*M+a*v+l*E,s[3]=o*g+a*y+l*T,s[6]=o*d+a*x+l*_,s[1]=u*M+c*v+h*E,s[4]=u*g+c*y+h*T,s[7]=u*d+c*x+h*_,s[2]=f*M+p*v+m*E,s[5]=f*g+p*y+m*T,s[8]=f*d+p*x+m*_,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],u=e[7],c=e[8];return t*o*c-t*a*u-i*s*c+i*a*l+r*s*u-r*o*l}invert(){const e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],u=e[7],c=e[8],h=c*o-a*u,f=a*l-c*s,p=u*s-o*l,m=t*h+i*f+r*p;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);const M=1/m;return e[0]=h*M,e[1]=(r*u-c*i)*M,e[2]=(a*i-r*o)*M,e[3]=f*M,e[4]=(c*t-r*l)*M,e[5]=(r*s-a*t)*M,e[6]=p*M,e[7]=(i*l-u*t)*M,e[8]=(o*t-i*s)*M,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,r,s,o,a){const l=Math.cos(s),u=Math.sin(s);return this.set(i*l,i*u,-i*(l*o+u*a)+o+e,-r*u,r*l,-r*(-u*o+l*a)+a+t,0,0,1),this}scale(e,t){return hc("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(hf.makeScale(e,t)),this}rotate(e){return hc("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(hf.makeRotation(-e)),this}translate(e,t){return hc("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(hf.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,i=e.elements;for(let r=0;r<9;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}};v0.prototype.isMatrix3=!0;let st=v0;const hf=new st,Fg=new st().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Og=new st().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Gw(){const n={enabled:!0,workingColorSpace:Hc,spaces:{},convert:function(r,s,o){return this.enabled===!1||s===o||!s||!o||(this.spaces[s].transfer===Tt&&(r.r=wr(r.r),r.g=wr(r.g),r.b=wr(r.b)),this.spaces[s].primaries!==this.spaces[o].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Tt&&(r.r=Ho(r.r),r.g=Ho(r.g),r.b=Ho(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===_r?Gc:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,o){return r.copy(this.spaces[o].fromXYZ).multiply(this.spaces[s].toXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Hc]:{primaries:e,whitePoint:i,transfer:Gc,toXYZ:Fg,fromXYZ:Og,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Wn},outputColorSpaceConfig:{drawingBufferColorSpace:Wn}},[Wn]:{primaries:e,whitePoint:i,transfer:Tt,toXYZ:Fg,fromXYZ:Og,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Wn}}}),n}const vt=Gw();function wr(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Ho(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}let js;class Vw{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{js===void 0&&(js=Vc("canvas")),js.width=e.width,js.height=e.height;const r=js.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),i=js}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=Vc("canvas");t.width=e.width,t.height=e.height;const i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);const r=i.getImageData(0,0,e.width,e.height),s=r.data;for(let o=0;o<s.length;o++)s[o]=wr(s[o]/255)*255;return i.putImageData(r,0,0),t}else if(e.data){const t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(wr(t[i]/255)*255):t[i]=wr(t[i]);return{data:t,width:e.width,height:e.height}}else return et("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let Ww=0;class $m{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Ww++}),this.uuid=hs(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let o=0,a=r.length;o<a;o++)r[o].isDataTexture?s.push(ff(r[o].image)):s.push(ff(r[o]))}else s=ff(r);i.url=s}return t||(e.images[this.uuid]=i),i}}function ff(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Vw.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(et("Texture: Unable to serialize Texture."),{})}let Xw=0;const df=new C;class Dn extends qs{constructor(e=Dn.DEFAULT_IMAGE,t=Dn.DEFAULT_MAPPING,i=zi,r=zi,s=Ln,o=qr,a=Hi,l=hi,u=Dn.DEFAULT_ANISOTROPY,c=_r){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Xw++}),this.uuid=hs(),this.name="",this.source=new $m(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=r,this.magFilter=s,this.minFilter=o,this.anisotropy=u,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Ee(0,0),this.repeat=new Ee(1,1),this.center=new Ee(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new st,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=c,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(df).x}get height(){return this.source.getSize(df).y}get depth(){return this.source.getSize(df).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const t in e){const i=e[t];if(i===void 0){et(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}const r=this[t];if(r===void 0){et(`Texture.setValues(): property '${t}' does not exist.`);continue}r&&i&&r.isVector2&&i.isVector2||r&&i&&r.isVector3&&i.isVector3||r&&i&&r.isMatrix3&&i.isMatrix3?r.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==C1)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Tl:e.x=e.x-Math.floor(e.x);break;case zi:e.x=e.x<0?0:1;break;case Jd:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Tl:e.y=e.y-Math.floor(e.y);break;case zi:e.y=e.y<0?0:1;break;case Jd:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Dn.DEFAULT_IMAGE=null;Dn.DEFAULT_MAPPING=C1;Dn.DEFAULT_ANISOTROPY=1;const _0=class _0{constructor(e=0,t=0,i=0,r=1){this.x=e,this.y=t,this.z=i,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,r){return this.x=e,this.y=t,this.z=i,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,i=this.y,r=this.z,s=this.w,o=e.elements;return this.x=o[0]*t+o[4]*i+o[8]*r+o[12]*s,this.y=o[1]*t+o[5]*i+o[9]*r+o[13]*s,this.z=o[2]*t+o[6]*i+o[10]*r+o[14]*s,this.w=o[3]*t+o[7]*i+o[11]*r+o[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,r,s;const l=e.elements,u=l[0],c=l[4],h=l[8],f=l[1],p=l[5],m=l[9],M=l[2],g=l[6],d=l[10];if(Math.abs(c-f)<.01&&Math.abs(h-M)<.01&&Math.abs(m-g)<.01){if(Math.abs(c+f)<.1&&Math.abs(h+M)<.1&&Math.abs(m+g)<.1&&Math.abs(u+p+d-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const y=(u+1)/2,x=(p+1)/2,E=(d+1)/2,T=(c+f)/4,_=(h+M)/4,S=(m+g)/4;return y>x&&y>E?y<.01?(i=0,r=.707106781,s=.707106781):(i=Math.sqrt(y),r=T/i,s=_/i):x>E?x<.01?(i=.707106781,r=0,s=.707106781):(r=Math.sqrt(x),i=T/r,s=S/r):E<.01?(i=.707106781,r=.707106781,s=0):(s=Math.sqrt(E),i=_/s,r=S/s),this.set(i,r,s,t),this}let v=Math.sqrt((g-m)*(g-m)+(h-M)*(h-M)+(f-c)*(f-c));return Math.abs(v)<.001&&(v=1),this.x=(g-m)/v,this.y=(h-M)/v,this.z=(f-c)/v,this.w=Math.acos((u+p+d-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=mt(this.x,e.x,t.x),this.y=mt(this.y,e.y,t.y),this.z=mt(this.z,e.z,t.z),this.w=mt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=mt(this.x,e,t),this.y=mt(this.y,e,t),this.z=mt(this.z,e,t),this.w=mt(this.w,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(mt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};_0.prototype.isVector4=!0;let zt=_0;class Yw extends qs{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ln,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new zt(0,0,e,t),this.scissorTest=!1,this.viewport=new zt(0,0,e,t),this.textures=[];const r=i.count;for(let s=0;s<r;s++)this.textures[s]=new Dn({width:e,height:t,depth:i.depth}),this.textures[s].isRenderTargetTexture=!0,this.textures[s].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){const t={minFilter:Ln,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=i,this.textures[r].isData3DTexture!==!0&&(this.textures[r].isArrayTexture=this.textures[r].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const r=Object.assign({},e.textures[t].image);this.textures[t].source=new $m(r)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){const t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class $n extends Yw{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}}class G1 extends Dn{constructor(e=null,t=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=vn,this.minFilter=vn,this.wrapR=zi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class qw extends Dn{constructor(e=null,t=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=vn,this.minFilter=vn,this.wrapR=zi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}}const Qc=class Qc{constructor(e,t,i,r,s,o,a,l,u,c,h,f,p,m,M,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,o,a,l,u,c,h,f,p,m,M,g)}set(e,t,i,r,s,o,a,l,u,c,h,f,p,m,M,g){const d=this.elements;return d[0]=e,d[4]=t,d[8]=i,d[12]=r,d[1]=s,d[5]=o,d[9]=a,d[13]=l,d[2]=u,d[6]=c,d[10]=h,d[14]=f,d[3]=p,d[7]=m,d[11]=M,d[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Qc().fromArray(this.elements)}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){const t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();const t=this.elements,i=e.elements,r=1/eo.setFromMatrixColumn(e,0).length(),s=1/eo.setFromMatrixColumn(e,1).length(),o=1/eo.setFromMatrixColumn(e,2).length();return t[0]=i[0]*r,t[1]=i[1]*r,t[2]=i[2]*r,t[3]=0,t[4]=i[4]*s,t[5]=i[5]*s,t[6]=i[6]*s,t[7]=0,t[8]=i[8]*o,t[9]=i[9]*o,t[10]=i[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,i=e.x,r=e.y,s=e.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(r),u=Math.sin(r),c=Math.cos(s),h=Math.sin(s);if(e.order==="XYZ"){const f=o*c,p=o*h,m=a*c,M=a*h;t[0]=l*c,t[4]=-l*h,t[8]=u,t[1]=p+m*u,t[5]=f-M*u,t[9]=-a*l,t[2]=M-f*u,t[6]=m+p*u,t[10]=o*l}else if(e.order==="YXZ"){const f=l*c,p=l*h,m=u*c,M=u*h;t[0]=f+M*a,t[4]=m*a-p,t[8]=o*u,t[1]=o*h,t[5]=o*c,t[9]=-a,t[2]=p*a-m,t[6]=M+f*a,t[10]=o*l}else if(e.order==="ZXY"){const f=l*c,p=l*h,m=u*c,M=u*h;t[0]=f-M*a,t[4]=-o*h,t[8]=m+p*a,t[1]=p+m*a,t[5]=o*c,t[9]=M-f*a,t[2]=-o*u,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){const f=o*c,p=o*h,m=a*c,M=a*h;t[0]=l*c,t[4]=m*u-p,t[8]=f*u+M,t[1]=l*h,t[5]=M*u+f,t[9]=p*u-m,t[2]=-u,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){const f=o*l,p=o*u,m=a*l,M=a*u;t[0]=l*c,t[4]=M-f*h,t[8]=m*h+p,t[1]=h,t[5]=o*c,t[9]=-a*c,t[2]=-u*c,t[6]=p*h+m,t[10]=f-M*h}else if(e.order==="XZY"){const f=o*l,p=o*u,m=a*l,M=a*u;t[0]=l*c,t[4]=-h,t[8]=u*c,t[1]=f*h+M,t[5]=o*c,t[9]=p*h-m,t[2]=m*h-p,t[6]=a*c,t[10]=M*h+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose($w,e,Kw)}lookAt(e,t,i){const r=this.elements;return ai.subVectors(e,t),ai.lengthSq()===0&&(ai.z=1),ai.normalize(),Lr.crossVectors(i,ai),Lr.lengthSq()===0&&(Math.abs(i.z)===1?ai.x+=1e-4:ai.z+=1e-4,ai.normalize(),Lr.crossVectors(i,ai)),Lr.normalize(),uu.crossVectors(ai,Lr),r[0]=Lr.x,r[4]=uu.x,r[8]=ai.x,r[1]=Lr.y,r[5]=uu.y,r[9]=ai.y,r[2]=Lr.z,r[6]=uu.z,r[10]=ai.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,r=t.elements,s=this.elements,o=i[0],a=i[4],l=i[8],u=i[12],c=i[1],h=i[5],f=i[9],p=i[13],m=i[2],M=i[6],g=i[10],d=i[14],v=i[3],y=i[7],x=i[11],E=i[15],T=r[0],_=r[4],S=r[8],R=r[12],b=r[1],I=r[5],k=r[9],X=r[13],U=r[2],q=r[6],ee=r[10],Y=r[14],O=r[3],N=r[7],D=r[11],G=r[15];return s[0]=o*T+a*b+l*U+u*O,s[4]=o*_+a*I+l*q+u*N,s[8]=o*S+a*k+l*ee+u*D,s[12]=o*R+a*X+l*Y+u*G,s[1]=c*T+h*b+f*U+p*O,s[5]=c*_+h*I+f*q+p*N,s[9]=c*S+h*k+f*ee+p*D,s[13]=c*R+h*X+f*Y+p*G,s[2]=m*T+M*b+g*U+d*O,s[6]=m*_+M*I+g*q+d*N,s[10]=m*S+M*k+g*ee+d*D,s[14]=m*R+M*X+g*Y+d*G,s[3]=v*T+y*b+x*U+E*O,s[7]=v*_+y*I+x*q+E*N,s[11]=v*S+y*k+x*ee+E*D,s[15]=v*R+y*X+x*Y+E*G,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[4],r=e[8],s=e[12],o=e[1],a=e[5],l=e[9],u=e[13],c=e[2],h=e[6],f=e[10],p=e[14],m=e[3],M=e[7],g=e[11],d=e[15],v=l*p-u*f,y=a*p-u*h,x=a*f-l*h,E=o*p-u*c,T=o*f-l*c,_=o*h-a*c;return t*(M*v-g*y+d*x)-i*(m*v-g*E+d*T)+r*(m*y-M*E+d*_)-s*(m*x-M*T+g*_)}determinantAffine(){const e=this.elements,t=e[0],i=e[4],r=e[8],s=e[1],o=e[5],a=e[9],l=e[2],u=e[6],c=e[10];return t*(o*c-a*u)-i*(s*c-a*l)+r*(s*u-o*l)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){const r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=i),this}invert(){const e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],u=e[7],c=e[8],h=e[9],f=e[10],p=e[11],m=e[12],M=e[13],g=e[14],d=e[15],v=t*a-i*o,y=t*l-r*o,x=t*u-s*o,E=i*l-r*a,T=i*u-s*a,_=r*u-s*l,S=c*M-h*m,R=c*g-f*m,b=c*d-p*m,I=h*g-f*M,k=h*d-p*M,X=f*d-p*g,U=v*X-y*k+x*I+E*b-T*R+_*S;if(U===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const q=1/U;return e[0]=(a*X-l*k+u*I)*q,e[1]=(r*k-i*X-s*I)*q,e[2]=(M*_-g*T+d*E)*q,e[3]=(f*T-h*_-p*E)*q,e[4]=(l*b-o*X-u*R)*q,e[5]=(t*X-r*b+s*R)*q,e[6]=(g*x-m*_-d*y)*q,e[7]=(c*_-f*x+p*y)*q,e[8]=(o*k-a*b+u*S)*q,e[9]=(i*b-t*k-s*S)*q,e[10]=(m*T-M*x+d*v)*q,e[11]=(h*x-c*T-p*v)*q,e[12]=(a*R-o*I-l*S)*q,e[13]=(t*I-i*R+r*S)*q,e[14]=(M*y-m*E-g*v)*q,e[15]=(c*E-h*y+f*v)*q,this}scale(e){const t=this.elements,i=e.x,r=e.y,s=e.z;return t[0]*=i,t[4]*=r,t[8]*=s,t[1]*=i,t[5]*=r,t[9]*=s,t[2]*=i,t[6]*=r,t[10]*=s,t[3]*=i,t[7]*=r,t[11]*=s,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,r))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const i=Math.cos(t),r=Math.sin(t),s=1-i,o=e.x,a=e.y,l=e.z,u=s*o,c=s*a;return this.set(u*o+i,u*a-r*l,u*l+r*a,0,u*a+r*l,c*a+i,c*l-r*o,0,u*l-r*a,c*l+r*o,s*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,r,s,o){return this.set(1,i,s,0,e,1,o,0,t,r,1,0,0,0,0,1),this}compose(e,t,i){const r=this.elements,s=t._x,o=t._y,a=t._z,l=t._w,u=s+s,c=o+o,h=a+a,f=s*u,p=s*c,m=s*h,M=o*c,g=o*h,d=a*h,v=l*u,y=l*c,x=l*h,E=i.x,T=i.y,_=i.z;return r[0]=(1-(M+d))*E,r[1]=(p+x)*E,r[2]=(m-y)*E,r[3]=0,r[4]=(p-x)*T,r[5]=(1-(f+d))*T,r[6]=(g+v)*T,r[7]=0,r[8]=(m+y)*_,r[9]=(g-v)*_,r[10]=(1-(f+M))*_,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,i){const r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];const s=this.determinantAffine();if(s===0)return i.set(1,1,1),t.identity(),this;let o=eo.set(r[0],r[1],r[2]).length();const a=eo.set(r[4],r[5],r[6]).length(),l=eo.set(r[8],r[9],r[10]).length();s<0&&(o=-o),Ni.copy(this);const u=1/o,c=1/a,h=1/l;return Ni.elements[0]*=u,Ni.elements[1]*=u,Ni.elements[2]*=u,Ni.elements[4]*=c,Ni.elements[5]*=c,Ni.elements[6]*=c,Ni.elements[8]*=h,Ni.elements[9]*=h,Ni.elements[10]*=h,t.setFromRotationMatrix(Ni),i.x=o,i.y=a,i.z=l,this}makePerspective(e,t,i,r,s,o,a=Gi,l=!1){const u=this.elements,c=2*s/(t-e),h=2*s/(i-r),f=(t+e)/(t-e),p=(i+r)/(i-r);let m,M;if(l)m=s/(o-s),M=o*s/(o-s);else if(a===Gi)m=-(o+s)/(o-s),M=-2*o*s/(o-s);else if(a===bl)m=-o/(o-s),M=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return u[0]=c,u[4]=0,u[8]=f,u[12]=0,u[1]=0,u[5]=h,u[9]=p,u[13]=0,u[2]=0,u[6]=0,u[10]=m,u[14]=M,u[3]=0,u[7]=0,u[11]=-1,u[15]=0,this}makeOrthographic(e,t,i,r,s,o,a=Gi,l=!1){const u=this.elements,c=2/(t-e),h=2/(i-r),f=-(t+e)/(t-e),p=-(i+r)/(i-r);let m,M;if(l)m=1/(o-s),M=o/(o-s);else if(a===Gi)m=-2/(o-s),M=-(o+s)/(o-s);else if(a===bl)m=-1/(o-s),M=-s/(o-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return u[0]=c,u[4]=0,u[8]=0,u[12]=f,u[1]=0,u[5]=h,u[9]=0,u[13]=p,u[2]=0,u[6]=0,u[10]=m,u[14]=M,u[3]=0,u[7]=0,u[11]=0,u[15]=1,this}equals(e){const t=this.elements,i=e.elements;for(let r=0;r<16;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}};Qc.prototype.isMatrix4=!0;let ft=Qc;const eo=new C,Ni=new ft,$w=new C(0,0,0),Kw=new C(1,1,1),Lr=new C,uu=new C,ai=new C,kg=new ft,zg=new dn;class gi{constructor(e=0,t=0,i=0,r=gi.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,r=this._order){return this._x=e,this._y=t,this._z=i,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){const r=e.elements,s=r[0],o=r[4],a=r[8],l=r[1],u=r[5],c=r[9],h=r[2],f=r[6],p=r[10];switch(t){case"XYZ":this._y=Math.asin(mt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-c,p),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(f,u),this._z=0);break;case"YXZ":this._x=Math.asin(-mt(c,-1,1)),Math.abs(c)<.9999999?(this._y=Math.atan2(a,p),this._z=Math.atan2(l,u)):(this._y=Math.atan2(-h,s),this._z=0);break;case"ZXY":this._x=Math.asin(mt(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-h,p),this._z=Math.atan2(-o,u)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-mt(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(f,p),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-o,u));break;case"YZX":this._z=Math.asin(mt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-c,u),this._y=Math.atan2(-h,s)):(this._x=0,this._y=Math.atan2(a,p));break;case"XZY":this._z=Math.asin(-mt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,u),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-c,p),this._y=0);break;default:et("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return kg.makeRotationFromQuaternion(e),this.setFromRotationMatrix(kg,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return zg.setFromEuler(this),this.setFromQuaternion(zg,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}gi.DEFAULT_ORDER="XYZ";class V1{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let Zw=0;const Bg=new C,to=new dn,cr=new ft,cu=new C,xa=new C,Jw=new C,Qw=new dn,Hg=new C(1,0,0),Gg=new C(0,1,0),Vg=new C(0,0,1),Wg={type:"added"},jw={type:"removed"},no={type:"childadded",child:null},pf={type:"childremoved",child:null};class tn extends qs{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Zw++}),this.uuid=hs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=tn.DEFAULT_UP.clone();const e=new C,t=new gi,i=new dn,r=new C(1,1,1);function s(){i.setFromEuler(t,!1)}function o(){t.setFromQuaternion(i,void 0,!1)}t._onChange(s),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new ft},normalMatrix:{value:new st}}),this.matrix=new ft,this.matrixWorld=new ft,this.matrixAutoUpdate=tn.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=tn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new V1,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return to.setFromAxisAngle(e,t),this.quaternion.multiply(to),this}rotateOnWorldAxis(e,t){return to.setFromAxisAngle(e,t),this.quaternion.premultiply(to),this}rotateX(e){return this.rotateOnAxis(Hg,e)}rotateY(e){return this.rotateOnAxis(Gg,e)}rotateZ(e){return this.rotateOnAxis(Vg,e)}translateOnAxis(e,t){return Bg.copy(e).applyQuaternion(this.quaternion),this.position.add(Bg.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Hg,e)}translateY(e){return this.translateOnAxis(Gg,e)}translateZ(e){return this.translateOnAxis(Vg,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(cr.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?cu.copy(e):cu.set(e,t,i);const r=this.parent;this.updateWorldMatrix(!0,!1),xa.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?cr.lookAt(xa,cu,this.up):cr.lookAt(cu,xa,this.up),this.quaternion.setFromRotationMatrix(cr),r&&(cr.extractRotation(r.matrixWorld),to.setFromRotationMatrix(cr),this.quaternion.premultiply(to.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Mt("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Wg),no.child=e,this.dispatchEvent(no),no.child=null):Mt("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(jw),pf.child=e,this.dispatchEvent(pf),pf.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),cr.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),cr.multiply(e.parent.matrixWorld)),e.applyMatrix4(cr),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Wg),no.child=e,this.dispatchEvent(no),no.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,r=this.children.length;i<r;i++){const o=this.children[i].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);const r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(xa,e,Jw),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(xa,Qw,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);const t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const e=this.pivot;if(e!==null){const t=e.x,i=e.y,r=e.z,s=this.matrix.elements;s[12]+=t-s[0]*t-s[4]*i-s[8]*r,s[13]+=i-s[1]*t-s[5]*i-s[9]*r,s[14]+=r-s[2]*t-s[6]*i-s[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t,i=!1){const r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),t===!0){const s=this.children;for(let o=0,a=s.length;o<a;o++)s[o].updateWorldMatrix(!1,!0,i)}}toJSON(e){const t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(a=>({...a})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function s(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const l=a.shapes;if(Array.isArray(l))for(let u=0,c=l.length;u<c;u++){const h=l[u];s(e.shapes,h)}else s(e.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let l=0,u=this.material.length;l<u;l++)a.push(s(e.materials,this.material[l]));r.material=a}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let a=0;a<this.children.length;a++)r.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let a=0;a<this.animations.length;a++){const l=this.animations[a];r.animations.push(s(e.animations,l))}}if(t){const a=o(e.geometries),l=o(e.materials),u=o(e.textures),c=o(e.images),h=o(e.shapes),f=o(e.skeletons),p=o(e.animations),m=o(e.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),u.length>0&&(i.textures=u),c.length>0&&(i.images=c),h.length>0&&(i.shapes=h),f.length>0&&(i.skeletons=f),p.length>0&&(i.animations=p),m.length>0&&(i.nodes=m)}return i.object=r,i;function o(a){const l=[];for(const u in a){const c=a[u];delete c.metadata,l.push(c)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){const r=e.children[i];this.add(r.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}}tn.DEFAULT_UP=new C(0,1,0);tn.DEFAULT_MATRIX_AUTO_UPDATE=!0;tn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;class ht extends tn{constructor(){super(),this.isGroup=!0,this.type="Group"}}const eE={type:"move"};class mf{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ht,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ht,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new C,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new C),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ht,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new C,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new C,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let r=null,s=null,o=null;const a=this._targetRay,l=this._grip,u=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(u&&e.hand){o=!0;for(const M of e.hand.values()){const g=t.getJointPose(M,i),d=this._getHandJoint(u,M);g!==null&&(d.matrix.fromArray(g.transform.matrix),d.matrix.decompose(d.position,d.quaternion,d.scale),d.matrixWorldNeedsUpdate=!0,d.jointRadius=g.radius),d.visible=g!==null}const c=u.joints["index-finger-tip"],h=u.joints["thumb-tip"],f=c.position.distanceTo(h.position),p=.02,m=.005;u.inputState.pinching&&f>p+m?(u.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!u.inputState.pinching&&f<=p-m&&(u.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,i),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));a!==null&&(r=t.getPose(e.targetRaySpace,i),r===null&&s!==null&&(r=s),r!==null&&(a.matrix.fromArray(r.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,r.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(r.linearVelocity)):a.hasLinearVelocity=!1,r.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(r.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(eE)))}return a!==null&&(a.visible=r!==null),l!==null&&(l.visible=s!==null),u!==null&&(u.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const i=new ht;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}}const W1={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ir={h:0,s:0,l:0},hu={h:0,s:0,l:0};function gf(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}class De{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){const r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Wn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,vt.colorSpaceToWorking(this,t),this}setRGB(e,t,i,r=vt.workingColorSpace){return this.r=e,this.g=t,this.b=i,vt.colorSpaceToWorking(this,r),this}setHSL(e,t,i,r=vt.workingColorSpace){if(e=Bw(e,1),t=mt(t,0,1),i=mt(i,0,1),t===0)this.r=this.g=this.b=i;else{const s=i<=.5?i*(1+t):i+t-i*t,o=2*i-s;this.r=gf(o,s,e+1/3),this.g=gf(o,s,e),this.b=gf(o,s,e-1/3)}return vt.colorSpaceToWorking(this,r),this}setStyle(e,t=Wn){function i(s){s!==void 0&&parseFloat(s)<1&&et("Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s;const o=r[1],a=r[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(100,parseFloat(s[1]))/100,Math.min(100,parseFloat(s[2]))/100,Math.min(100,parseFloat(s[3]))/100,t);break;case"hsl":case"hsla":if(s=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:et("Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){const s=r[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(s,16),t);et("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Wn){const i=W1[e.toLowerCase()];return i!==void 0?this.setHex(i,t):et("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=wr(e.r),this.g=wr(e.g),this.b=wr(e.b),this}copyLinearToSRGB(e){return this.r=Ho(e.r),this.g=Ho(e.g),this.b=Ho(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Wn){return vt.workingToColorSpace(Cn.copy(this),e),Math.round(mt(Cn.r*255,0,255))*65536+Math.round(mt(Cn.g*255,0,255))*256+Math.round(mt(Cn.b*255,0,255))}getHexString(e=Wn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=vt.workingColorSpace){vt.workingToColorSpace(Cn.copy(this),t);const i=Cn.r,r=Cn.g,s=Cn.b,o=Math.max(i,r,s),a=Math.min(i,r,s);let l,u;const c=(a+o)/2;if(a===o)l=0,u=0;else{const h=o-a;switch(u=c<=.5?h/(o+a):h/(2-o-a),o){case i:l=(r-s)/h+(r<s?6:0);break;case r:l=(s-i)/h+2;break;case s:l=(i-r)/h+4;break}l/=6}return e.h=l,e.s=u,e.l=c,e}getRGB(e,t=vt.workingColorSpace){return vt.workingToColorSpace(Cn.copy(this),t),e.r=Cn.r,e.g=Cn.g,e.b=Cn.b,e}getStyle(e=Wn){vt.workingToColorSpace(Cn.copy(this),e);const t=Cn.r,i=Cn.g,r=Cn.b;return e!==Wn?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(r*255)})`}offsetHSL(e,t,i){return this.getHSL(Ir),this.setHSL(Ir.h+e,Ir.s+t,Ir.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(Ir),e.getHSL(hu);const i=uf(Ir.h,hu.h,t),r=uf(Ir.s,hu.s,t),s=uf(Ir.l,hu.l,t);return this.setHSL(i,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,i=this.g,r=this.b,s=e.elements;return this.r=s[0]*t+s[3]*i+s[6]*r,this.g=s[1]*t+s[4]*i+s[7]*r,this.b=s[2]*t+s[5]*i+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Cn=new De;De.NAMES=W1;class Km{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new De(e),this.density=t}clone(){return new Km(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class Zm extends tn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new gi,this.environmentIntensity=1,this.environmentRotation=new gi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}}const Di=new C,hr=new C,vf=new C,fr=new C,io=new C,ro=new C,Xg=new C,_f=new C,xf=new C,yf=new C,Mf=new zt,Sf=new zt,wf=new zt;class Si{constructor(e=new C,t=new C,i=new C){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,r){r.subVectors(i,t),Di.subVectors(e,t),r.cross(Di);const s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,t,i,r,s){Di.subVectors(r,t),hr.subVectors(i,t),vf.subVectors(e,t);const o=Di.dot(Di),a=Di.dot(hr),l=Di.dot(vf),u=hr.dot(hr),c=hr.dot(vf),h=o*u-a*a;if(h===0)return s.set(0,0,0),null;const f=1/h,p=(u*l-a*c)*f,m=(o*c-a*l)*f;return s.set(1-p-m,m,p)}static containsPoint(e,t,i,r){return this.getBarycoord(e,t,i,r,fr)===null?!1:fr.x>=0&&fr.y>=0&&fr.x+fr.y<=1}static getInterpolation(e,t,i,r,s,o,a,l){return this.getBarycoord(e,t,i,r,fr)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,fr.x),l.addScaledVector(o,fr.y),l.addScaledVector(a,fr.z),l)}static getInterpolatedAttribute(e,t,i,r,s,o){return Mf.setScalar(0),Sf.setScalar(0),wf.setScalar(0),Mf.fromBufferAttribute(e,t),Sf.fromBufferAttribute(e,i),wf.fromBufferAttribute(e,r),o.setScalar(0),o.addScaledVector(Mf,s.x),o.addScaledVector(Sf,s.y),o.addScaledVector(wf,s.z),o}static isFrontFacing(e,t,i,r){return Di.subVectors(i,t),hr.subVectors(e,t),Di.cross(hr).dot(r)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,r){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,i,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Di.subVectors(this.c,this.b),hr.subVectors(this.a,this.b),Di.cross(hr).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return Si.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return Si.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,r,s){return Si.getInterpolation(e,this.a,this.b,this.c,t,i,r,s)}containsPoint(e){return Si.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return Si.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const i=this.a,r=this.b,s=this.c;let o,a;io.subVectors(r,i),ro.subVectors(s,i),_f.subVectors(e,i);const l=io.dot(_f),u=ro.dot(_f);if(l<=0&&u<=0)return t.copy(i);xf.subVectors(e,r);const c=io.dot(xf),h=ro.dot(xf);if(c>=0&&h<=c)return t.copy(r);const f=l*h-c*u;if(f<=0&&l>=0&&c<=0&&l-c>0)return o=l/(l-c),t.copy(i).addScaledVector(io,o);yf.subVectors(e,s);const p=io.dot(yf),m=ro.dot(yf);if(m>=0&&p<=m)return t.copy(s);const M=p*u-l*m;if(M<=0&&u>=0&&m<=0)return a=u/(u-m),t.copy(i).addScaledVector(ro,a);const g=c*m-p*h;if(g<=0&&h-c>=0&&p-m>=0)return Xg.subVectors(s,r),a=(h-c)/(h-c+(p-m)),t.copy(r).addScaledVector(Xg,a);const d=1/(g+M+f);return o=M*d,a=f*d,t.copy(i).addScaledVector(io,o).addScaledVector(ro,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}class fs{constructor(e=new C(1/0,1/0,1/0),t=new C(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(Ui.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(Ui.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const i=Ui.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const i=e.geometry;if(i!==void 0){const s=i.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let o=0,a=s.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,Ui):Ui.fromBufferAttribute(s,o),Ui.applyMatrix4(e.matrixWorld),this.expandByPoint(Ui);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),fu.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),fu.copy(i.boundingBox)),fu.applyMatrix4(e.matrixWorld),this.union(fu)}const r=e.children;for(let s=0,o=r.length;s<o;s++)this.expandByObject(r[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Ui),Ui.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(ya),du.subVectors(this.max,ya),so.subVectors(e.a,ya),oo.subVectors(e.b,ya),ao.subVectors(e.c,ya),Nr.subVectors(oo,so),Dr.subVectors(ao,oo),gs.subVectors(so,ao);let t=[0,-Nr.z,Nr.y,0,-Dr.z,Dr.y,0,-gs.z,gs.y,Nr.z,0,-Nr.x,Dr.z,0,-Dr.x,gs.z,0,-gs.x,-Nr.y,Nr.x,0,-Dr.y,Dr.x,0,-gs.y,gs.x,0];return!Ef(t,so,oo,ao,du)||(t=[1,0,0,0,1,0,0,0,1],!Ef(t,so,oo,ao,du))?!1:(pu.crossVectors(Nr,Dr),t=[pu.x,pu.y,pu.z],Ef(t,so,oo,ao,du))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Ui).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Ui).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(dr[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),dr[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),dr[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),dr[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),dr[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),dr[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),dr[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),dr[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(dr),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const dr=[new C,new C,new C,new C,new C,new C,new C,new C],Ui=new C,fu=new fs,so=new C,oo=new C,ao=new C,Nr=new C,Dr=new C,gs=new C,ya=new C,du=new C,pu=new C,vs=new C;function Ef(n,e,t,i,r){for(let s=0,o=n.length-3;s<=o;s+=3){vs.fromArray(n,s);const a=r.x*Math.abs(vs.x)+r.y*Math.abs(vs.y)+r.z*Math.abs(vs.z),l=e.dot(vs),u=t.dot(vs),c=i.dot(vs);if(Math.max(-Math.max(l,u,c),Math.min(l,u,c))>a)return!1}return!0}const jt=new C,mu=new Ee;let tE=0;class Ct extends qs{constructor(e,t,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:tE++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=k1,this.updateRanges=[],this.gpuType=Bi,this.version=0,this._normalizationScale=e!==void 0?vh(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=t.array[i+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)mu.fromBufferAttribute(this,t),mu.applyMatrix3(e),this.setXY(t,mu.x,mu.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)jt.fromBufferAttribute(this,t),jt.applyMatrix3(e),this.setXYZ(t,jt.x,jt.y,jt.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)jt.fromBufferAttribute(this,t),jt.applyMatrix4(e),this.setXYZ(t,jt.x,jt.y,jt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)jt.fromBufferAttribute(this,t),jt.applyNormalMatrix(e),this.setXYZ(t,jt.x,jt.y,jt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)jt.fromBufferAttribute(this,t),jt.transformDirection(e),this.setXYZ(t,jt.x,jt.y,jt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this}setXYZW(e,t,i,r,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),r=this._normalize(r),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){const t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):B1(e,this.array)}_normalize(e){const t=this._normalizationScale;return t!==void 0?Math.round(e*t):H1(e,this.array)}}class X1 extends Ct{constructor(e,t,i){super(new Uint16Array(e),t,i)}}class Y1 extends Ct{constructor(e,t,i){super(new Uint32Array(e),t,i)}}class rt extends Ct{constructor(e,t,i){super(new Float32Array(e),t,i)}}const nE=new fs,Ma=new C,Tf=new C;class $s{constructor(e=new C,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const i=this.center;t!==void 0?i.copy(t):nE.setFromPoints(e).getCenter(i);let r=0;for(let s=0,o=e.length;s<o;s++)r=Math.max(r,i.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Ma.subVectors(e,this.center);const t=Ma.lengthSq();if(t>this.radius*this.radius){const i=Math.sqrt(t),r=(i-this.radius)*.5;this.center.addScaledVector(Ma,r/i),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Tf.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Ma.copy(e.center).add(Tf)),this.expandByPoint(Ma.copy(e.center).sub(Tf))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}let iE=0;const xi=new ft,Af=new tn,lo=new C,li=new fs,Sa=new fs,cn=new C;class Rt extends qs{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:iE++}),this.uuid=hs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Fw(e)?Y1:X1)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const s=new st().getNormalMatrix(e);i.applyNormalMatrix(s),i.needsUpdate=!0}const r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return xi.makeRotationFromQuaternion(e),this.applyMatrix4(xi),this}rotateX(e){return xi.makeRotationX(e),this.applyMatrix4(xi),this}rotateY(e){return xi.makeRotationY(e),this.applyMatrix4(xi),this}rotateZ(e){return xi.makeRotationZ(e),this.applyMatrix4(xi),this}translate(e,t,i){return xi.makeTranslation(e,t,i),this.applyMatrix4(xi),this}scale(e,t,i){return xi.makeScale(e,t,i),this.applyMatrix4(xi),this}lookAt(e){return Af.lookAt(e),Af.updateMatrix(),this.applyMatrix4(Af.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(lo).negate(),this.translate(lo.x,lo.y,lo.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const i=[];for(let r=0,s=e.length;r<s;r++){const o=e[r];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new rt(i,3))}else{const i=Math.min(e.length,t.count);for(let r=0;r<i;r++){const s=e[r];t.setXYZ(r,s.x,s.y,s.z||0)}e.length>t.count&&et("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new fs);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Mt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new C(-1/0,-1/0,-1/0),new C(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,r=t.length;i<r;i++){const s=t[i];li.setFromBufferAttribute(s),this.morphTargetsRelative?(cn.addVectors(this.boundingBox.min,li.min),this.boundingBox.expandByPoint(cn),cn.addVectors(this.boundingBox.max,li.max),this.boundingBox.expandByPoint(cn)):(this.boundingBox.expandByPoint(li.min),this.boundingBox.expandByPoint(li.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Mt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new $s);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Mt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new C,1/0);return}if(e){const i=this.boundingSphere.center;if(li.setFromBufferAttribute(e),t)for(let s=0,o=t.length;s<o;s++){const a=t[s];Sa.setFromBufferAttribute(a),this.morphTargetsRelative?(cn.addVectors(li.min,Sa.min),li.expandByPoint(cn),cn.addVectors(li.max,Sa.max),li.expandByPoint(cn)):(li.expandByPoint(Sa.min),li.expandByPoint(Sa.max))}li.getCenter(i);let r=0;for(let s=0,o=e.count;s<o;s++)cn.fromBufferAttribute(e,s),r=Math.max(r,i.distanceToSquared(cn));if(t)for(let s=0,o=t.length;s<o;s++){const a=t[s],l=this.morphTargetsRelative;for(let u=0,c=a.count;u<c;u++)cn.fromBufferAttribute(a,u),l&&(lo.fromBufferAttribute(e,u),cn.add(lo)),r=Math.max(r,i.distanceToSquared(cn))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&Mt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Mt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=t.position,r=t.normal,s=t.uv;let o=this.getAttribute("tangent");(o===void 0||o.count!==i.count)&&(o=new Ct(new Float32Array(4*i.count),4),this.setAttribute("tangent",o));const a=[],l=[],u=new Uint8Array(i.count);for(let R=0;R<i.count;R++)a[R]=new C,l[R]=new C;const c=new C,h=new C,f=new C,p=new Ee,m=new Ee,M=new Ee,g=new C,d=new C;function v(R,b,I){u[R]=u[b]=u[I]=1,c.fromBufferAttribute(i,R),h.fromBufferAttribute(i,b),f.fromBufferAttribute(i,I),p.fromBufferAttribute(s,R),m.fromBufferAttribute(s,b),M.fromBufferAttribute(s,I),h.sub(c),f.sub(c),m.sub(p),M.sub(p);const k=1/(m.x*M.y-M.x*m.y);isFinite(k)&&(g.copy(h).multiplyScalar(M.y).addScaledVector(f,-m.y).multiplyScalar(k),d.copy(f).multiplyScalar(m.x).addScaledVector(h,-M.x).multiplyScalar(k),a[R].add(g),a[b].add(g),a[I].add(g),l[R].add(d),l[b].add(d),l[I].add(d))}let y=this.groups;y.length===0&&(y=[{start:0,count:e.count}]);for(let R=0,b=y.length;R<b;++R){const I=y[R],k=I.start,X=I.count;for(let U=k,q=k+X;U<q;U+=3)v(e.getX(U+0),e.getX(U+1),e.getX(U+2))}const x=new C,E=new C,T=new C,_=new C;function S(R){T.fromBufferAttribute(r,R),_.copy(T);const b=a[R];x.copy(b),x.sub(T.multiplyScalar(T.dot(b))).normalize(),E.crossVectors(_,b);const k=E.dot(l[R])<0?-1:1;o.setXYZW(R,x.x,x.y,x.z,k)}for(let R=0,b=i.count;R<b;++R)u[R]&&S(R);this._transformed=!0}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==t.count)i=new Ct(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let f=0,p=i.count;f<p;f++)i.setXYZ(f,0,0,0);const r=new C,s=new C,o=new C,a=new C,l=new C,u=new C,c=new C,h=new C;if(e)for(let f=0,p=e.count;f<p;f+=3){const m=e.getX(f+0),M=e.getX(f+1),g=e.getX(f+2);r.fromBufferAttribute(t,m),s.fromBufferAttribute(t,M),o.fromBufferAttribute(t,g),c.subVectors(o,s),h.subVectors(r,s),c.cross(h),a.fromBufferAttribute(i,m),l.fromBufferAttribute(i,M),u.fromBufferAttribute(i,g),a.add(c),l.add(c),u.add(c),i.setXYZ(m,a.x,a.y,a.z),i.setXYZ(M,l.x,l.y,l.z),i.setXYZ(g,u.x,u.y,u.z)}else for(let f=0,p=t.count;f<p;f+=3)r.fromBufferAttribute(t,f+0),s.fromBufferAttribute(t,f+1),o.fromBufferAttribute(t,f+2),c.subVectors(o,s),h.subVectors(r,s),c.cross(h),i.setXYZ(f+0,c.x,c.y,c.z),i.setXYZ(f+1,c.x,c.y,c.z),i.setXYZ(f+2,c.x,c.y,c.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)cn.fromBufferAttribute(e,t),cn.normalize(),e.setXYZ(t,cn.x,cn.y,cn.z)}toNonIndexed(){function e(a,l){const u=a.array,c=a.itemSize,h=a.normalized,f=new u.constructor(l.length*c);let p=0,m=0;for(let M=0,g=l.length;M<g;M++){a.isInterleavedBufferAttribute?p=l[M]*a.data.stride+a.offset:p=l[M]*c;for(let d=0;d<c;d++)f[m++]=u[p++]}return new Ct(f,c,h)}if(this.index===null)return et("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new Rt,i=this.index.array,r=this.attributes;for(const a in r){const l=r[a],u=e(l,i);t.setAttribute(a,u)}const s=this.morphAttributes;for(const a in s){const l=[],u=s[a];for(let c=0,h=u.length;c<h;c++){const f=u[c],p=e(f,i);l.push(p)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,l=o.length;a<l;a++){const u=o[a];t.addGroup(u.start,u.count,u.materialIndex)}return t}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const l=this.parameters;for(const u in l)l[u]!==void 0&&(e[u]=l[u]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const i=this.attributes;for(const l in i){const u=i[l];e.data.attributes[l]=u.toJSON(e.data)}const r={};let s=!1;for(const l in this.morphAttributes){const u=this.morphAttributes[l],c=[];for(let h=0,f=u.length;h<f;h++){const p=u[h];c.push(p.toJSON(e.data))}c.length>0&&(r[l]=c,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const i=e.index;i!==null&&this.setIndex(i.clone());const r=e.attributes;for(const u in r){const c=r[u];this.setAttribute(u,c.clone(t))}const s=e.morphAttributes;for(const u in s){const c=[],h=s[u];for(let f=0,p=h.length;f<p;f++)c.push(h[f].clone(t));this.morphAttributes[u]=c}this.morphTargetsRelative=e.morphTargetsRelative;const o=e.groups;for(let u=0,c=o.length;u<c;u++){const h=o[u];this.addGroup(h.start,h.count,h.materialIndex)}const a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());const l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}class rE{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=k1,this.updateRanges=[],this.version=0,this.uuid=hs()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,i){e*=this.stride,i*=t.stride;for(let r=0,s=this.stride;r<s;r++)this.array[e+r]=t.array[i+r];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});const t=Yg(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);const i=new this.array.constructor(e.arrayBuffers[t]),r=new this.constructor(i,this.stride);return r.setUsage(this.usage),r}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});const t=Yg(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));const i={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return i.usage=this.usage,i}}function Yg(n){return n.buffer._uuid===void 0&&(n.buffer._uuid=hs()),n.byteOffset===0&&n.byteLength===n.buffer.byteLength?n.buffer._uuid:n.buffer._uuid+":"+n.byteOffset+":"+n.byteLength}const kn=new C;class Xc{constructor(e,t,i,r=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=i,this.normalized=r,this._normalizationScale=e!==void 0?vh(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,i=this.data.count;t<i;t++)kn.fromBufferAttribute(this,t),kn.applyMatrix4(e),this.setXYZ(t,kn.x,kn.y,kn.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)kn.fromBufferAttribute(this,t),kn.applyNormalMatrix(e),this.setXYZ(t,kn.x,kn.y,kn.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)kn.fromBufferAttribute(this,t),kn.transformDirection(e),this.setXYZ(t,kn.x,kn.y,kn.z);return this}getComponent(e,t){let i=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.data.array[e*this.data.stride+this.offset+t]=i,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.data.array[e+0]=t,this.data.array[e+1]=i,this}setXYZ(e,t,i,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=r,this}setXYZW(e,t,i,r,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i),r=this._normalize(r),s=this._normalize(s)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=r,this.data.array[e+3]=s,this}clone(e){if(e===void 0){Wc("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let i=0;i<this.count;i++){const r=i*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[r+s])}return new Ct(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new Xc(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){Wc("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let i=0;i<this.count;i++){const r=i*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[r+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){const t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):B1(e,this.data.array)}_normalize(e){const t=this._normalizationScale;return t!==void 0?Math.round(e*t):H1(e,this.data.array)}}const bf=new C,sE=new C,oE=new st;class Br{constructor(e=new C(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,r){return this.normal.set(e,t,i),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){const r=bf.subVectors(i,t).cross(sE.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,i=!0){const r=e.delta(bf),s=this.normal.dot(r);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const o=-(e.start.dot(this.normal)+this.constant)/s;return i===!0&&(o<0||o>1)?null:t.copy(e.start).addScaledVector(r,o)}intersectsLine(e){const t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const i=t||oE.getNormalMatrix(e),r=this.coplanarPoint(bf).applyMatrix4(e),s=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}}let aE=0;class qi extends qs{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:aE++}),this.uuid=hs(),this.name="",this.type="Material",this.blending=Qa,this.side=Bs,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=A1,this.blendDst=b1,this.blendEquation=So,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new De(0,0,0),this.blendAlpha=0,this.depthFunc=wl,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Pw,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=af,this.stencilZFail=af,this.stencilZPass=af,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const i=e[t];if(i===void 0){et(`Material: parameter '${t}' has value of undefined.`);continue}const r=this[t];if(r===void 0){et(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(i):r&&r.isVector2&&i&&i.isVector2||r&&r.isEuler&&i&&i.isEuler||r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(s=>s.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function r(s){const o=[];for(const a in s){const l=s[a];delete l.metadata,o.push(l)}return o}if(t){const s=r(e.textures),o=r(e.images);s.length>0&&(i.textures=s),o.length>0&&(i.images=o)}return i}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new De().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new Br().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new Ee().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Ee().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let i=null;if(t!==null){const r=t.length;i=new Array(r);for(let s=0;s!==r;++s)i[s]=t[s].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}class q1 extends qi{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new De(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}let uo;const wa=new C,co=new C,ho=new C,fo=new Ee,Ea=new Ee,$1=new ft,gu=new C,Ta=new C,vu=new C,qg=new Ee,Cf=new Ee,$g=new Ee;class lE extends tn{constructor(e=new q1){if(super(),this.isSprite=!0,this.type="Sprite",uo===void 0){uo=new Rt;const t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new rE(t,5);uo.setIndex([0,1,2,0,2,3]),uo.setAttribute("position",new Xc(i,3,0,!1)),uo.setAttribute("uv",new Xc(i,2,3,!1))}this.geometry=uo,this.material=e,this.center=new Ee(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&Mt('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),co.setFromMatrixScale(this.matrixWorld),$1.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),ho.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&co.multiplyScalar(-ho.z);const i=this.material.rotation;let r,s;i!==0&&(s=Math.cos(i),r=Math.sin(i));const o=this.center;_u(gu.set(-.5,-.5,0),ho,o,co,r,s),_u(Ta.set(.5,-.5,0),ho,o,co,r,s),_u(vu.set(.5,.5,0),ho,o,co,r,s),qg.set(0,0),Cf.set(1,0),$g.set(1,1);let a=e.ray.intersectTriangle(gu,Ta,vu,!1,wa);if(a===null&&(_u(Ta.set(-.5,.5,0),ho,o,co,r,s),Cf.set(0,1),a=e.ray.intersectTriangle(gu,vu,Ta,!1,wa),a===null))return;const l=e.ray.origin.distanceTo(wa);l<e.near||l>e.far||t.push({distance:l,point:wa.clone(),uv:Si.getInterpolation(wa,gu,Ta,vu,qg,Cf,$g,new Ee),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}toJSON(e){const t=super.toJSON(e);return t.object.center=this.center.toArray(),t}}function _u(n,e,t,i,r,s){fo.subVectors(n,t).addScalar(.5).multiply(i),r!==void 0?(Ea.x=s*fo.x-r*fo.y,Ea.y=r*fo.x+s*fo.y):Ea.copy(fo),n.copy(e),n.x+=Ea.x,n.y+=Ea.y,n.applyMatrix4($1)}const pr=new C,Rf=new C,xu=new C,yu=new C;class Jm{constructor(e=new C,t=new C(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,pr)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=pr.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(pr.copy(this.origin).addScaledVector(this.direction,t),pr.distanceToSquared(e))}distanceSqToSegment(e,t,i,r){Rf.copy(e).add(t).multiplyScalar(.5),xu.copy(t).sub(e).normalize(),yu.copy(this.origin).sub(Rf);const s=e.distanceTo(t)*.5,o=-this.direction.dot(xu),a=yu.dot(this.direction),l=-yu.dot(xu),u=yu.lengthSq(),c=Math.abs(1-o*o);let h,f,p,m;if(c>0)if(h=o*l-a,f=o*a-l,m=s*c,h>=0)if(f>=-m)if(f<=m){const M=1/c;h*=M,f*=M,p=h*(h+o*f+2*a)+f*(o*h+f+2*l)+u}else f=s,h=Math.max(0,-(o*f+a)),p=-h*h+f*(f+2*l)+u;else f=-s,h=Math.max(0,-(o*f+a)),p=-h*h+f*(f+2*l)+u;else f<=-m?(h=Math.max(0,-(-o*s+a)),f=h>0?-s:Math.min(Math.max(-s,-l),s),p=-h*h+f*(f+2*l)+u):f<=m?(h=0,f=Math.min(Math.max(-s,-l),s),p=f*(f+2*l)+u):(h=Math.max(0,-(o*s+a)),f=h>0?s:Math.min(Math.max(-s,-l),s),p=-h*h+f*(f+2*l)+u);else f=o>0?-s:s,h=Math.max(0,-(o*f+a)),p=-h*h+f*(f+2*l)+u;return i&&i.copy(this.origin).addScaledVector(this.direction,h),r&&r.copy(Rf).addScaledVector(xu,f),p}intersectSphere(e,t){if(e.radius<0)return null;pr.subVectors(e.center,this.origin);const i=pr.dot(this.direction),r=pr.dot(pr)-i*i,s=e.radius*e.radius;if(r>s)return null;const o=Math.sqrt(s-r),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){const i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,r,s,o,a,l;const u=1/this.direction.x,c=1/this.direction.y,h=1/this.direction.z,f=this.origin;return u>=0?(i=(e.min.x-f.x)*u,r=(e.max.x-f.x)*u):(i=(e.max.x-f.x)*u,r=(e.min.x-f.x)*u),c>=0?(s=(e.min.y-f.y)*c,o=(e.max.y-f.y)*c):(s=(e.max.y-f.y)*c,o=(e.min.y-f.y)*c),i>o||s>r||((s>i||isNaN(i))&&(i=s),(o<r||isNaN(r))&&(r=o),h>=0?(a=(e.min.z-f.z)*h,l=(e.max.z-f.z)*h):(a=(e.max.z-f.z)*h,l=(e.min.z-f.z)*h),i>l||a>r)||((a>i||i!==i)&&(i=a),(l<r||r!==r)&&(r=l),r<0)?null:this.at(i>=0?i:r,t)}intersectsBox(e){return this.intersectBox(e,pr)!==null}intersectTriangle(e,t,i,r,s){const o=this.origin,a=this.direction,l=a.x,u=a.y,c=a.z,h=e.x-o.x,f=e.y-o.y,p=e.z-o.z,m=t.x-o.x,M=t.y-o.y,g=t.z-o.z,d=i.x-o.x,v=i.y-o.y,y=i.z-o.z,x=Math.abs(l),E=Math.abs(u),T=Math.abs(c);let _,S,R,b,I,k,X,U,q,ee,Y,O;if(x>=E&&x>=T?(R=l,k=h,q=m,O=d,l>=0?(_=u,S=c,b=f,I=p,X=M,U=g,ee=v,Y=y):(_=c,S=u,b=p,I=f,X=g,U=M,ee=y,Y=v)):E>=T?(R=u,k=f,q=M,O=v,u>=0?(_=c,S=l,b=p,I=h,X=g,U=m,ee=y,Y=d):(_=l,S=c,b=h,I=p,X=m,U=g,ee=d,Y=y)):(R=c,k=p,q=g,O=y,c>=0?(_=l,S=u,b=h,I=f,X=m,U=M,ee=d,Y=v):(_=u,S=l,b=f,I=h,X=M,U=m,ee=v,Y=d)),R===0)return null;const N=_/R,D=S/R,G=1/R,Z=b-N*k,te=I-D*k,V=X-N*q,fe=U-D*q,Te=ee-N*O,ue=Y-D*O,pe=Te*fe-ue*V,Pe=Z*ue-te*Te,Ke=V*te-fe*Z;if(r){if(pe<0||Pe<0||Ke<0)return null}else if((pe<0||Pe<0||Ke<0)&&(pe>0||Pe>0||Ke>0))return null;const He=pe+Pe+Ke;if(He===0)return null;const ot=G*(pe*k+Pe*q+Ke*O);return(He>0?ot<0:ot>0)?null:this.at(ot/He,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Cl extends qi{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new De(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new gi,this.combine=mh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const Kg=new ft,_s=new Jm,Mu=new $s,Zg=new C,Su=new C,wu=new C,Eu=new C,Pf=new C,Tu=new C,Jg=new C,Au=new C;class Ve extends tn{constructor(e=new Rt,t=new Cl){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){const a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(e,t){const i=this.geometry,r=i.attributes.position,s=i.morphAttributes.position,o=i.morphTargetsRelative;t.fromBufferAttribute(r,e);const a=this.morphTargetInfluences;if(s&&a){Tu.set(0,0,0);for(let l=0,u=s.length;l<u;l++){const c=a[l],h=s[l];c!==0&&(Pf.fromBufferAttribute(h,e),o?Tu.addScaledVector(Pf,c):Tu.addScaledVector(Pf.sub(t),c))}t.add(Tu)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const i=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Mu.copy(i.boundingSphere),Mu.applyMatrix4(s),_s.copy(e.ray).recast(e.near),!(Mu.containsPoint(_s.origin)===!1&&(_s.intersectSphere(Mu,Zg)===null||_s.origin.distanceToSquared(Zg)>(e.far-e.near)**2))&&(Kg.copy(s).invert(),_s.copy(e.ray).applyMatrix4(Kg),!(i.boundingBox!==null&&_s.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,_s)))}_computeIntersections(e,t,i){let r;const s=this.geometry,o=this.material,a=s.index,l=s.attributes.position,u=s.attributes.uv,c=s.attributes.uv1,h=s.attributes.normal,f=s.groups,p=s.drawRange;if(a!==null)if(Array.isArray(o))for(let m=0,M=f.length;m<M;m++){const g=f[m],d=o[g.materialIndex],v=Math.max(g.start,p.start),y=Math.min(a.count,Math.min(g.start+g.count,p.start+p.count));for(let x=v,E=y;x<E;x+=3){const T=a.getX(x),_=a.getX(x+1),S=a.getX(x+2);r=bu(this,d,e,i,u,c,h,T,_,S),r&&(r.faceIndex=Math.floor(x/3),r.face.materialIndex=g.materialIndex,t.push(r))}}else{const m=Math.max(0,p.start),M=Math.min(a.count,p.start+p.count);for(let g=m,d=M;g<d;g+=3){const v=a.getX(g),y=a.getX(g+1),x=a.getX(g+2);r=bu(this,o,e,i,u,c,h,v,y,x),r&&(r.faceIndex=Math.floor(g/3),t.push(r))}}else if(l!==void 0)if(Array.isArray(o))for(let m=0,M=f.length;m<M;m++){const g=f[m],d=o[g.materialIndex],v=Math.max(g.start,p.start),y=Math.min(l.count,Math.min(g.start+g.count,p.start+p.count));for(let x=v,E=y;x<E;x+=3){const T=x,_=x+1,S=x+2;r=bu(this,d,e,i,u,c,h,T,_,S),r&&(r.faceIndex=Math.floor(x/3),r.face.materialIndex=g.materialIndex,t.push(r))}}else{const m=Math.max(0,p.start),M=Math.min(l.count,p.start+p.count);for(let g=m,d=M;g<d;g+=3){const v=g,y=g+1,x=g+2;r=bu(this,o,e,i,u,c,h,v,y,x),r&&(r.faceIndex=Math.floor(g/3),t.push(r))}}}}function uE(n,e,t,i,r,s,o,a){let l;if(e.side===Nn?l=i.intersectTriangle(o,s,r,!0,a):l=i.intersectTriangle(r,s,o,e.side===Bs,a),l===null)return null;Au.copy(a),Au.applyMatrix4(n.matrixWorld);const u=t.ray.origin.distanceTo(Au);return u<t.near||u>t.far?null:{distance:u,point:Au.clone(),object:n}}function bu(n,e,t,i,r,s,o,a,l,u){n.getVertexPosition(a,Su),n.getVertexPosition(l,wu),n.getVertexPosition(u,Eu);const c=uE(n,e,t,i,Su,wu,Eu,Jg);if(c){const h=new C;Si.getBarycoord(Jg,Su,wu,Eu,h),r&&(c.uv=Si.getInterpolatedAttribute(r,a,l,u,h,new Ee)),s&&(c.uv1=Si.getInterpolatedAttribute(s,a,l,u,h,new Ee)),o&&(c.normal=Si.getInterpolatedAttribute(o,a,l,u,h,new C),c.normal.dot(i.direction)>0&&c.normal.multiplyScalar(-1));const f={a,b:l,c:u,normal:new C,materialIndex:0};Si.getNormal(Su,wu,Eu,f.normal),c.face=f,c.barycoord=h}return c}class Qm extends Dn{constructor(e=null,t=1,i=1,r,s,o,a,l,u=vn,c=vn,h,f){super(null,o,a,l,u,c,r,s,h,f),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Yc extends Ct{constructor(e,t,i,r=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const po=new ft,Qg=new ft,Cu=[],jg=new fs,cE=new ft,Aa=new Ve,ba=new $s;class sr extends Ve{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Yc(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<i;r++)this.setMatrixAt(r,cE)}computeBoundingBox(){const e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new fs),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,po),jg.copy(e.boundingBox).applyMatrix4(po),this.boundingBox.union(jg)}computeBoundingSphere(){const e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new $s),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,po),ba.copy(e.boundingSphere).applyMatrix4(po),this.boundingSphere.union(ba)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){const i=t.morphTargetInfluences,r=this.morphTexture.source.data.data,s=i.length+1,o=e*s+1;for(let a=0;a<i.length;a++)i[a]=r[o+a]}raycast(e,t){const i=this.matrixWorld,r=this.count;if(Aa.geometry=this.geometry,Aa.material=this.material,Aa.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ba.copy(this.boundingSphere),ba.applyMatrix4(i),e.ray.intersectsSphere(ba)!==!1))for(let s=0;s<r;s++){this.getMatrixAt(s,po),Qg.multiplyMatrices(i,po),Aa.matrixWorld=Qg,Aa.raycast(e,Cu);for(let o=0,a=Cu.length;o<a;o++){const l=Cu[o];l.instanceId=s,l.object=this,t.push(l)}Cu.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new Yc(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){const i=t.morphTargetInfluences,r=i.length+1;this.morphTexture===null&&(this.morphTexture=new Qm(new Float32Array(r*this.count),r,this.count,Wm,Bi));const s=this.morphTexture.source.data.data;let o=0;for(let u=0;u<i.length;u++)o+=i[u];const a=this.geometry.morphTargetsRelative?1:1-o,l=r*e;return s[l]=a,s.set(i,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const xs=new $s,hE=new Ee(.5,.5),Ru=new C;class Rl{constructor(e=new Br,t=new Br,i=new Br,r=new Br,s=new Br,o=new Br){this.planes=[e,t,i,r,s,o]}set(e,t,i,r,s,o){const a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(i),a[3].copy(r),a[4].copy(s),a[5].copy(o),this}copy(e){const t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=Gi,i=!1){const r=this.planes,s=e.elements,o=s[0],a=s[1],l=s[2],u=s[3],c=s[4],h=s[5],f=s[6],p=s[7],m=s[8],M=s[9],g=s[10],d=s[11],v=s[12],y=s[13],x=s[14],E=s[15];if(r[0].setComponents(u-o,p-c,d-m,E-v).normalize(),r[1].setComponents(u+o,p+c,d+m,E+v).normalize(),r[2].setComponents(u+a,p+h,d+M,E+y).normalize(),r[3].setComponents(u-a,p-h,d-M,E-y).normalize(),i)r[4].setComponents(l,f,g,x).normalize(),r[5].setComponents(u-l,p-f,d-g,E-x).normalize();else if(r[4].setComponents(u-l,p-f,d-g,E-x).normalize(),t===Gi)r[5].setComponents(u+l,p+f,d+g,E+x).normalize();else if(t===bl)r[5].setComponents(l,f,g,x).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),xs.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),xs.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(xs)}intersectsSprite(e){xs.center.set(0,0,0);const t=hE.distanceTo(e.center);return xs.radius=.7071067811865476+t,xs.applyMatrix4(e.matrixWorld),this.intersectsSphere(xs)}intersectsSphere(e){const t=this.planes,i=e.center,r=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(i)<r)return!1;return!0}intersectsBox(e){const t=this.planes;for(let i=0;i<6;i++){const r=t[i];if(Ru.x=r.normal.x>0?e.max.x:e.min.x,Ru.y=r.normal.y>0?e.max.y:e.min.y,Ru.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(Ru)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}const ev=new ft;class jm{constructor(){this.coordinateSystem=Gi,this._frustums=[],this._count=0}setFromArrayCamera(e){const t=e.cameras,i=this._frustums;for(let r=0;r<t.length;r++){const s=t[r];ev.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),i[r]===void 0&&(i[r]=new Rl),i[r].setFromProjectionMatrix(ev,s.coordinateSystem,s.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsObject(e))return!0;return!1}intersectsSprite(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSprite(e))return!0;return!1}intersectsSphere(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSphere(e))return!0;return!1}intersectsBox(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsBox(e))return!0;return!1}containsPoint(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;const t=this._frustums,i=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new Rl),t[r].copy(i[r]);return this._count=e._count,this}clone(){return new jm().copy(this)}}class fE extends qi{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new De(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const qc=new C,$c=new C,tv=new ft,Ca=new Jm,Pu=new $s,Lf=new C,nv=new C;class dE extends tn{constructor(e=new Rt,t=new fE){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,i=[0];for(let r=1,s=t.count;r<s;r++)qc.fromBufferAttribute(t,r-1),$c.fromBufferAttribute(t,r),i[r]=i[r-1],i[r]+=qc.distanceTo($c);e.setAttribute("lineDistance",new rt(i,1))}else et("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const i=this.geometry,r=this.matrixWorld,s=e.params.Line.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Pu.copy(i.boundingSphere),Pu.applyMatrix4(r),Pu.radius+=s,e.ray.intersectsSphere(Pu)===!1)return;tv.copy(r).invert(),Ca.copy(e.ray).applyMatrix4(tv);const a=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,u=this.isLineSegments?2:1,c=i.index,f=i.attributes.position;if(c!==null){const p=Math.max(0,o.start),m=Math.min(c.count,o.start+o.count);for(let M=p,g=m-1;M<g;M+=u){const d=c.getX(M),v=c.getX(M+1),y=Lu(this,e,Ca,l,d,v,M);y&&t.push(y)}if(this.isLineLoop){const M=c.getX(m-1),g=c.getX(p),d=Lu(this,e,Ca,l,M,g,m-1);d&&t.push(d)}}else{const p=Math.max(0,o.start),m=Math.min(f.count,o.start+o.count);for(let M=p,g=m-1;M<g;M+=u){const d=Lu(this,e,Ca,l,M,M+1,M);d&&t.push(d)}if(this.isLineLoop){const M=Lu(this,e,Ca,l,m-1,p,m-1);M&&t.push(M)}}}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){const a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}}function Lu(n,e,t,i,r,s,o){const a=n.geometry.attributes.position;if(qc.fromBufferAttribute(a,r),$c.fromBufferAttribute(a,s),t.distanceSqToSegment(qc,$c,Lf,nv)>i)return;Lf.applyMatrix4(n.matrixWorld);const u=e.ray.origin.distanceTo(Lf);if(!(u<e.near||u>e.far))return{distance:u,point:nv.clone().applyMatrix4(n.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:n}}const iv=new C,rv=new C;class pE extends dE{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,i=[];for(let r=0,s=t.count;r<s;r+=2)iv.fromBufferAttribute(t,r),rv.fromBufferAttribute(t,r+1),i[r]=r===0?0:i[r-1],i[r+1]=i[r]+iv.distanceTo(rv);e.setAttribute("lineDistance",new rt(i,1))}else et("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class _h extends qi{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new De(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const sv=new ft,Rp=new Jm,Iu=new $s,Nu=new C;class e0 extends tn{constructor(e=new Rt,t=new _h){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const i=this.geometry,r=this.matrixWorld,s=e.params.Points.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Iu.copy(i.boundingSphere),Iu.applyMatrix4(r),Iu.radius+=s,e.ray.intersectsSphere(Iu)===!1)return;sv.copy(r).invert(),Rp.copy(e.ray).applyMatrix4(sv);const a=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,u=i.index,h=i.attributes.position;if(u!==null){const f=Math.max(0,o.start),p=Math.min(u.count,o.start+o.count);for(let m=f,M=p;m<M;m++){const g=u.getX(m);Nu.fromBufferAttribute(h,g),ov(Nu,g,l,r,e,t,this)}}else{const f=Math.max(0,o.start),p=Math.min(h.count,o.start+o.count);for(let m=f,M=p;m<M;m++)Nu.fromBufferAttribute(h,m),ov(Nu,m,l,r,e,t,this)}}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){const a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}}function ov(n,e,t,i,r,s,o){const a=Rp.distanceSqToPoint(n);if(a<t){const l=new C;Rp.closestPointToPoint(n,l),l.applyMatrix4(i);const u=r.ray.origin.distanceTo(l);if(u<r.near||u>r.far)return;s.push({distance:u,distanceToRay:Math.sqrt(a),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}class K1 extends Dn{constructor(e=[],t=Ko,i,r,s,o,a,l,u,c){super(e,t,i,r,s,o,a,l,u,c),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class t0 extends Dn{constructor(e,t,i,r,s,o,a,l,u){super(e,t,i,r,s,o,a,l,u),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Qo extends Dn{constructor(e,t,i=or,r,s,o,a=vn,l=vn,u,c=os,h=1){if(c!==os&&c!==$r)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const f={width:e,height:t,depth:h};super(f,r,s,o,a,l,c,i,u),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new $m(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}}class Z1 extends Qo{constructor(e,t=or,i=Ko,r,s,o=vn,a=vn,l,u=os){const c={width:e,height:e,depth:1},h=[c,c,c,c,c,c];super(e,e,t,i,r,s,o,a,l,u),this.image=h,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}}class J1 extends Dn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class Vi extends Rt{constructor(e=1,t=1,i=1,r=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:r,heightSegments:s,depthSegments:o};const a=this;r=Math.floor(r),s=Math.floor(s),o=Math.floor(o);const l=[],u=[],c=[],h=[];let f=0,p=0;m("z","y","x",-1,-1,i,t,e,o,s,0),m("z","y","x",1,-1,i,t,-e,o,s,1),m("x","z","y",1,1,e,i,t,r,o,2),m("x","z","y",1,-1,e,i,-t,r,o,3),m("x","y","z",1,-1,e,t,i,r,s,4),m("x","y","z",-1,-1,e,t,-i,r,s,5),this.setIndex(l),this.setAttribute("position",new rt(u,3)),this.setAttribute("normal",new rt(c,3)),this.setAttribute("uv",new rt(h,2));function m(M,g,d,v,y,x,E,T,_,S,R){const b=x/_,I=E/S,k=x/2,X=E/2,U=T/2,q=_+1,ee=S+1;let Y=0,O=0;const N=new C;for(let D=0;D<ee;D++){const G=D*I-X;for(let Z=0;Z<q;Z++){const te=Z*b-k;N[M]=te*v,N[g]=G*y,N[d]=U,u.push(N.x,N.y,N.z),N[M]=0,N[g]=0,N[d]=T>0?1:-1,c.push(N.x,N.y,N.z),h.push(Z/_),h.push(1-D/S),Y+=1}}for(let D=0;D<S;D++)for(let G=0;G<_;G++){const Z=f+G+q*D,te=f+G+q*(D+1),V=f+(G+1)+q*(D+1),fe=f+(G+1)+q*D;l.push(Z,te,fe),l.push(te,V,fe),O+=6}a.addGroup(p,O,R),p+=O,f+=Y}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Vi(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}class as extends Rt{constructor(e=1,t=1,i=4,r=8,s=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:i,radialSegments:r,heightSegments:s},t=Math.max(0,t),i=Math.max(1,Math.floor(i)),r=Math.max(3,Math.floor(r)),s=Math.max(1,Math.floor(s));const o=[],a=[],l=[],u=[],c=t/2,h=Math.PI/2*e,f=t,p=2*h+f,m=i*2+s,M=r+1,g=new C,d=new C;for(let v=0;v<=m;v++){let y=0,x=0,E=0,T=0;if(v<=i){const R=v/i,b=R*Math.PI/2;x=-c-e*Math.cos(b),E=e*Math.sin(b),T=-e*Math.cos(b),y=R*h}else if(v<=i+s){const R=(v-i)/s;x=-c+R*t,E=e,T=0,y=h+R*f}else{const R=(v-i-s)/i,b=R*Math.PI/2;x=c+e*Math.sin(b),E=e*Math.cos(b),T=e*Math.sin(b),y=h+f+R*h}const _=Math.max(0,Math.min(1,y/p));let S=0;v===0?S=.5/r:v===m&&(S=-.5/r);for(let R=0;R<=r;R++){const b=R/r,I=b*Math.PI*2,k=Math.sin(I),X=Math.cos(I);d.x=-E*X,d.y=x,d.z=E*k,a.push(d.x,d.y,d.z),g.set(-E*X,T,E*k),g.normalize(),l.push(g.x,g.y,g.z),u.push(b+S,_)}if(v>0){const R=(v-1)*M;for(let b=0;b<r;b++){const I=R+b,k=R+b+1,X=v*M+b,U=v*M+b+1;o.push(I,k,X),o.push(k,U,X)}}}this.setIndex(o),this.setAttribute("position",new rt(a,3)),this.setAttribute("normal",new rt(l,3)),this.setAttribute("uv",new rt(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new as(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}}class Gs extends Rt{constructor(e=1,t=32,i=0,r=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:i,thetaLength:r},t=Math.max(3,t);const s=[],o=[],a=[],l=[],u=new C,c=new Ee;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let h=0,f=3;h<=t;h++,f+=3){const p=i+h/t*r;u.x=e*Math.cos(p),u.y=e*Math.sin(p),o.push(u.x,u.y,u.z),a.push(0,0,1),c.x=(o[f]/e+1)/2,c.y=(o[f+1]/e+1)/2,l.push(c.x,c.y)}for(let h=1;h<=t;h++)s.push(h,h+1,0);this.setIndex(s),this.setAttribute("position",new rt(o,3)),this.setAttribute("normal",new rt(a,3)),this.setAttribute("uv",new rt(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Gs(e.radius,e.segments,e.thetaStart,e.thetaLength)}}class ri extends Rt{constructor(e=1,t=1,i=1,r=32,s=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:r,heightSegments:s,openEnded:o,thetaStart:a,thetaLength:l};const u=this;r=Math.floor(r),s=Math.floor(s);const c=[],h=[],f=[],p=[];let m=0;const M=[],g=i/2;let d=0;v(),o===!1&&(e>0&&y(!0),t>0&&y(!1)),this.setIndex(c),this.setAttribute("position",new rt(h,3)),this.setAttribute("normal",new rt(f,3)),this.setAttribute("uv",new rt(p,2));function v(){const x=new C,E=new C;let T=0;const _=(t-e)/i;for(let S=0;S<=s;S++){const R=[],b=S/s,I=b*(t-e)+e;for(let k=0;k<=r;k++){const X=k/r,U=X*l+a,q=Math.sin(U),ee=Math.cos(U);E.x=I*q,E.y=-b*i+g,E.z=I*ee,h.push(E.x,E.y,E.z),x.set(q,_,ee).normalize(),f.push(x.x,x.y,x.z),p.push(X,1-b),R.push(m++)}M.push(R)}for(let S=0;S<r;S++)for(let R=0;R<s;R++){const b=M[R][S],I=M[R+1][S],k=M[R+1][S+1],X=M[R][S+1];(e>0||R!==0)&&(c.push(b,I,X),T+=3),(t>0||R!==s-1)&&(c.push(I,k,X),T+=3)}u.addGroup(d,T,0),d+=T}function y(x){const E=m,T=new Ee,_=new C;let S=0;const R=x===!0?e:t,b=x===!0?1:-1;for(let k=1;k<=r;k++)h.push(0,g*b,0),f.push(0,b,0),p.push(.5,.5),m++;const I=m;for(let k=0;k<=r;k++){const U=k/r*l+a,q=Math.cos(U),ee=Math.sin(U);_.x=R*ee,_.y=g*b,_.z=R*q,h.push(_.x,_.y,_.z),f.push(0,b,0),T.x=q*.5+.5,T.y=ee*.5*b+.5,p.push(T.x,T.y),m++}for(let k=0;k<r;k++){const X=E+k,U=I+k;x===!0?c.push(U,U+1,X):c.push(U+1,U,X),S+=3}u.addGroup(d,S,x===!0?1:2),d+=S}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ri(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Pl extends ri{constructor(e=1,t=1,i=32,r=1,s=!1,o=0,a=Math.PI*2){super(0,e,t,i,r,s,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:i,heightSegments:r,openEnded:s,thetaStart:o,thetaLength:a}}static fromJSON(e){return new Pl(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class xh extends Rt{constructor(e=[],t=[],i=1,r=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:r};const s=[],o=[];a(r),u(i),c(),this.setAttribute("position",new rt(s,3)),this.setAttribute("normal",new rt(s.slice(),3)),this.setAttribute("uv",new rt(o,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function a(v){const y=new C,x=new C,E=new C;for(let T=0;T<t.length;T+=3)p(t[T+0],y),p(t[T+1],x),p(t[T+2],E),l(y,x,E,v)}function l(v,y,x,E){const T=E+1,_=[];for(let S=0;S<=T;S++){_[S]=[];const R=v.clone().lerp(x,S/T),b=y.clone().lerp(x,S/T),I=T-S;for(let k=0;k<=I;k++)k===0&&S===T?_[S][k]=R:_[S][k]=R.clone().lerp(b,k/I)}for(let S=0;S<T;S++)for(let R=0;R<2*(T-S)-1;R++){const b=Math.floor(R/2);R%2===0?(f(_[S][b+1]),f(_[S+1][b]),f(_[S][b])):(f(_[S][b+1]),f(_[S+1][b+1]),f(_[S+1][b]))}}function u(v){const y=new C;for(let x=0;x<s.length;x+=3)y.x=s[x+0],y.y=s[x+1],y.z=s[x+2],y.normalize().multiplyScalar(v),s[x+0]=y.x,s[x+1]=y.y,s[x+2]=y.z}function c(){const v=new C;for(let y=0;y<s.length;y+=3){v.x=s[y+0],v.y=s[y+1],v.z=s[y+2];const x=g(v)/2/Math.PI+.5,E=d(v)/Math.PI+.5;o.push(x,1-E)}m(),h()}function h(){for(let v=0;v<o.length;v+=6){const y=o[v+0],x=o[v+2],E=o[v+4],T=Math.max(y,x,E),_=Math.min(y,x,E);T>.9&&_<.1&&(y<.2&&(o[v+0]+=1),x<.2&&(o[v+2]+=1),E<.2&&(o[v+4]+=1))}}function f(v){s.push(v.x,v.y,v.z)}function p(v,y){const x=v*3;y.x=e[x+0],y.y=e[x+1],y.z=e[x+2]}function m(){const v=new C,y=new C,x=new C,E=new C,T=new Ee,_=new Ee,S=new Ee;for(let R=0,b=0;R<s.length;R+=9,b+=6){v.set(s[R+0],s[R+1],s[R+2]),y.set(s[R+3],s[R+4],s[R+5]),x.set(s[R+6],s[R+7],s[R+8]),T.set(o[b+0],o[b+1]),_.set(o[b+2],o[b+3]),S.set(o[b+4],o[b+5]),E.copy(v).add(y).add(x).divideScalar(3);const I=g(E);M(T,b+0,v,I),M(_,b+2,y,I),M(S,b+4,x,I)}}function M(v,y,x,E){E<0&&v.x===1&&(o[y]=v.x-1),x.x===0&&x.z===0&&(o[y]=E/2/Math.PI+.5)}function g(v){return Math.atan2(v.z,-v.x)}function d(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new xh(e.vertices,e.indices,e.radius,e.detail)}}class yh extends xh{constructor(e=1,t=0){const i=(1+Math.sqrt(5))/2,r=1/i,s=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-r,-i,0,-r,i,0,r,-i,0,r,i,-r,-i,0,-r,i,0,r,-i,0,r,i,0,-i,0,-r,i,0,-r,-i,0,r,i,0,r],o=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(s,o,e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new yh(e.radius,e.detail)}}class lr{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){et("Curve: .getPoint() not implemented.")}getPointAt(e,t){const i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){const t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){const t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){const e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const t=[];let i,r=this.getPoint(0),s=0;t.push(0);for(let o=1;o<=e;o++)i=this.getPoint(o/e),s+=i.distanceTo(r),t.push(s),r=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){const i=this.getLengths();let r=0;const s=i.length;let o;t?o=t:o=e*i[s-1];let a=0,l=s-1,u;for(;a<=l;)if(r=Math.floor(a+(l-a)/2),u=i[r]-o,u<0)a=r+1;else if(u>0)l=r-1;else{l=r;break}if(r=l,i[r]===o)return r/(s-1);const c=i[r],f=i[r+1]-c,p=(o-c)/f;return(r+p)/(s-1)}getTangent(e,t){let r=e-1e-4,s=e+1e-4;r<0&&(r=0),s>1&&(s=1);const o=this.getPoint(r),a=this.getPoint(s),l=t||(o.isVector2?new Ee:new C);return l.copy(a).sub(o).normalize(),l}getTangentAt(e,t){const i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t=!1){const i=new C,r=[],s=[],o=[],a=new C,l=new ft;for(let p=0;p<=e;p++){const m=p/e;r[p]=this.getTangentAt(m,new C)}s[0]=new C,o[0]=new C;let u=Number.MAX_VALUE;const c=Math.abs(r[0].x),h=Math.abs(r[0].y),f=Math.abs(r[0].z);c<=u&&(u=c,i.set(1,0,0)),h<=u&&(u=h,i.set(0,1,0)),f<=u&&i.set(0,0,1),a.crossVectors(r[0],i).normalize(),s[0].crossVectors(r[0],a),o[0].crossVectors(r[0],s[0]);for(let p=1;p<=e;p++){if(s[p]=s[p-1].clone(),o[p]=o[p-1].clone(),a.crossVectors(r[p-1],r[p]),a.length()>Number.EPSILON){a.normalize();const m=Math.acos(mt(r[p-1].dot(r[p]),-1,1));s[p].applyMatrix4(l.makeRotationAxis(a,m))}o[p].crossVectors(r[p],s[p])}if(t===!0){let p=Math.acos(mt(s[0].dot(s[e]),-1,1));p/=e,r[0].dot(a.crossVectors(s[0],s[e]))>0&&(p=-p);for(let m=1;m<=e;m++)s[m].applyMatrix4(l.makeRotationAxis(r[m],p*m)),o[m].crossVectors(r[m],s[m])}return{tangents:r,normals:s,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){const e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}}class n0 extends lr{constructor(e=0,t=0,i=1,r=1,s=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=r,this.aStartAngle=s,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(e,t=new Ee){const i=t,r=Math.PI*2;let s=this.aEndAngle-this.aStartAngle;const o=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=r;for(;s>r;)s-=r;s<Number.EPSILON&&(o?s=0:s=r),this.aClockwise===!0&&!o&&(s===r?s=-r:s=s-r);const a=this.aStartAngle+e*s;let l=this.aX+this.xRadius*Math.cos(a),u=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const c=Math.cos(this.aRotation),h=Math.sin(this.aRotation),f=l-this.aX,p=u-this.aY;l=f*c-p*h+this.aX,u=f*h+p*c+this.aY}return i.set(l,u)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){const e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}}class mE extends n0{constructor(e,t,i,r,s,o){super(e,t,i,i,r,s,o),this.isArcCurve=!0,this.type="ArcCurve"}}function i0(){let n=0,e=0,t=0,i=0;function r(s,o,a,l){n=s,e=a,t=-3*s+3*o-2*a-l,i=2*s-2*o+a+l}return{initCatmullRom:function(s,o,a,l,u){r(o,a,u*(a-s),u*(l-o))},initNonuniformCatmullRom:function(s,o,a,l,u,c,h){let f=(o-s)/u-(a-s)/(u+c)+(a-o)/c,p=(a-o)/c-(l-o)/(c+h)+(l-a)/h;f*=c,p*=c,r(o,a,f,p)},calc:function(s){const o=s*s,a=o*s;return n+e*s+t*o+i*a}}}const av=new C,lv=new C,If=new i0,Nf=new i0,Df=new i0;class Kc extends lr{constructor(e=[],t=!1,i="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=r}getPoint(e,t=new C){const i=t,r=this.points,s=r.length,o=(s-(this.closed?0:1))*e;let a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/s)+1)*s:l===0&&a===s-1&&(a=s-2,l=1);let u,c;this.closed||a>0?u=r[(a-1)%s]:(lv.subVectors(r[0],r[1]).add(r[0]),u=lv);const h=r[a%s],f=r[(a+1)%s];if(this.closed||a+2<s?c=r[(a+2)%s]:(av.subVectors(r[s-1],r[s-2]).add(r[s-1]),c=av),this.curveType==="centripetal"||this.curveType==="chordal"){const p=this.curveType==="chordal"?.5:.25;let m=Math.pow(u.distanceToSquared(h),p),M=Math.pow(h.distanceToSquared(f),p),g=Math.pow(f.distanceToSquared(c),p);M<1e-4&&(M=1),m<1e-4&&(m=M),g<1e-4&&(g=M),If.initNonuniformCatmullRom(u.x,h.x,f.x,c.x,m,M,g),Nf.initNonuniformCatmullRom(u.y,h.y,f.y,c.y,m,M,g),Df.initNonuniformCatmullRom(u.z,h.z,f.z,c.z,m,M,g)}else this.curveType==="catmullrom"&&(If.initCatmullRom(u.x,h.x,f.x,c.x,this.tension),Nf.initCatmullRom(u.y,h.y,f.y,c.y,this.tension),Df.initCatmullRom(u.z,h.z,f.z,c.z,this.tension));return i.set(If.calc(l),Nf.calc(l),Df.calc(l)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){const r=e.points[t];this.points.push(r.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){const r=this.points[t];e.points.push(r.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){const r=e.points[t];this.points.push(new C().fromArray(r))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}}function uv(n,e,t,i,r){const s=(i-e)*.5,o=(r-t)*.5,a=n*n,l=n*a;return(2*t-2*i+s+o)*l+(-3*t+3*i-2*s-o)*a+s*n+t}function gE(n,e){const t=1-n;return t*t*e}function vE(n,e){return 2*(1-n)*n*e}function _E(n,e){return n*n*e}function ja(n,e,t,i){return gE(n,e)+vE(n,t)+_E(n,i)}function xE(n,e){const t=1-n;return t*t*t*e}function yE(n,e){const t=1-n;return 3*t*t*n*e}function ME(n,e){return 3*(1-n)*n*n*e}function SE(n,e){return n*n*n*e}function el(n,e,t,i,r){return xE(n,e)+yE(n,t)+ME(n,i)+SE(n,r)}class Q1 extends lr{constructor(e=new Ee,t=new Ee,i=new Ee,r=new Ee){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=r}getPoint(e,t=new Ee){const i=t,r=this.v0,s=this.v1,o=this.v2,a=this.v3;return i.set(el(e,r.x,s.x,o.x,a.x),el(e,r.y,s.y,o.y,a.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class wE extends lr{constructor(e=new C,t=new C,i=new C,r=new C){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=r}getPoint(e,t=new C){const i=t,r=this.v0,s=this.v1,o=this.v2,a=this.v3;return i.set(el(e,r.x,s.x,o.x,a.x),el(e,r.y,s.y,o.y,a.y),el(e,r.z,s.z,o.z,a.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class j1 extends lr{constructor(e=new Ee,t=new Ee){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Ee){const i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Ee){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class EE extends lr{constructor(e=new C,t=new C){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new C){const i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new C){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class ey extends lr{constructor(e=new Ee,t=new Ee,i=new Ee){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new Ee){const i=t,r=this.v0,s=this.v1,o=this.v2;return i.set(ja(e,r.x,s.x,o.x),ja(e,r.y,s.y,o.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Mh extends lr{constructor(e=new C,t=new C,i=new C){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new C){const i=t,r=this.v0,s=this.v1,o=this.v2;return i.set(ja(e,r.x,s.x,o.x),ja(e,r.y,s.y,o.y),ja(e,r.z,s.z,o.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class ty extends lr{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Ee){const i=t,r=this.points,s=(r.length-1)*e,o=Math.floor(s),a=s-o,l=r[o===0?o:o-1],u=r[o],c=r[o>r.length-2?r.length-1:o+1],h=r[o>r.length-3?r.length-1:o+2];return i.set(uv(a,l.x,u.x,c.x,h.x),uv(a,l.y,u.y,c.y,h.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){const r=e.points[t];this.points.push(r.clone())}return this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){const r=this.points[t];e.points.push(r.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){const r=e.points[t];this.points.push(new Ee().fromArray(r))}return this}}var Pp=Object.freeze({__proto__:null,ArcCurve:mE,CatmullRomCurve3:Kc,CubicBezierCurve:Q1,CubicBezierCurve3:wE,EllipseCurve:n0,LineCurve:j1,LineCurve3:EE,QuadraticBezierCurve:ey,QuadraticBezierCurve3:Mh,SplineCurve:ty});class TE extends lr{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){const e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){const i=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Pp[i](t,e))}return this}getPoint(e,t){const i=e*this.getLength(),r=this.getCurveLengths();let s=0;for(;s<r.length;){if(r[s]>=i){const o=r[s]-i,a=this.curves[s],l=a.getLength(),u=l===0?0:1-o/l;return a.getPointAt(u,t)}s++}return null}getLength(){const e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const e=[];let t=0;for(let i=0,r=this.curves.length;i<r;i++)t+=this.curves[i].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){const t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){const t=[];let i;for(let r=0,s=this.curves;r<s.length;r++){const o=s[r],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,l=o.getPoints(a);for(let u=0;u<l.length;u++){const c=l[u];i&&i.equals(c)||(t.push(c),i=c)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){const r=e.curves[t];this.curves.push(r.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){const e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,i=this.curves.length;t<i;t++){const r=this.curves[t];e.curves.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){const r=e.curves[t];this.curves.push(new Pp[r.type]().fromJSON(r))}return this.cacheLengths=null,this}}class cv extends TE{constructor(e){super(),this.type="Path",this.currentPoint=new Ee,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,i=e.length;t<i;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){const i=new j1(this.currentPoint.clone(),new Ee(e,t));return this.curves.push(i),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,i,r){const s=new ey(this.currentPoint.clone(),new Ee(e,t),new Ee(i,r));return this.curves.push(s),this.currentPoint.set(i,r),this}bezierCurveTo(e,t,i,r,s,o){const a=new Q1(this.currentPoint.clone(),new Ee(e,t),new Ee(i,r),new Ee(s,o));return this.curves.push(a),this.currentPoint.set(s,o),this}splineThru(e){const t=[this.currentPoint.clone()].concat(e),i=new ty(t);return this.curves.push(i),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,i,r,s,o){const a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+a,t+l,i,r,s,o),this}absarc(e,t,i,r,s,o){return this.absellipse(e,t,i,i,r,s,o),this}ellipse(e,t,i,r,s,o,a,l){const u=this.currentPoint.x,c=this.currentPoint.y;return this.absellipse(e+u,t+c,i,r,s,o,a,l),this}absellipse(e,t,i,r,s,o,a,l){const u=new n0(e,t,i,r,s,o,a,l);if(this.curves.length>0){const h=u.getPoint(0);h.equals(this.currentPoint)||this.lineTo(h.x,h.y)}this.curves.push(u);const c=u.getPoint(1);return this.currentPoint.copy(c),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){const e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}}class r0 extends cv{constructor(e){super(e),this.uuid=hs(),this.type="Shape",this.holes=[]}getPointsHoles(e){const t=[];for(let i=0,r=this.holes.length;i<r;i++)t[i]=this.holes[i].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){const r=e.holes[t];this.holes.push(r.clone())}return this}toJSON(){const e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,i=this.holes.length;t<i;t++){const r=this.holes[t];e.holes.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){const r=e.holes[t];this.holes.push(new cv().fromJSON(r))}return this}}function AE(n,e,t=2){const i=e&&e.length,r=i?e[0]*t:n.length;let s=ny(n,0,r,t,!0);const o=[];if(!s||s.next===s.prev)return o;let a,l,u;if(i&&(s=LE(n,e,s,t)),n.length>80*t){a=n[0],l=n[1];let c=a,h=l;for(let f=t;f<r;f+=t){const p=n[f],m=n[f+1];p<a&&(a=p),m<l&&(l=m),p>c&&(c=p),m>h&&(h=m)}u=Math.max(c-a,h-l),u=u!==0?32767/u:0}return Ll(s,o,t,a,l,u,0),o}function ny(n,e,t,i,r){let s;if(r===GE(n,e,t,i)>0)for(let o=e;o<t;o+=i)s=hv(o/i|0,n[o],n[o+1],s);else for(let o=t-i;o>=e;o-=i)s=hv(o/i|0,n[o],n[o+1],s);return s&&jo(s,s.next)&&(Nl(s),s=s.next),s}function Vs(n,e){if(!n)return n;e||(e=n);let t=n,i;do if(i=!1,!t.steiner&&(jo(t,t.next)||Gt(t.prev,t,t.next)===0)){if(Nl(t),t=e=t.prev,t===t.next)break;i=!0}else t=t.next;while(i||t!==e);return e}function Ll(n,e,t,i,r,s,o){if(!n)return;!o&&s&&FE(n,i,r,s);let a=n;for(;n.prev!==n.next;){const l=n.prev,u=n.next;if(s?CE(n,i,r,s):bE(n)){e.push(l.i,n.i,u.i),Nl(n),n=u.next,a=u.next;continue}if(n=u,n===a){o?o===1?(n=RE(Vs(n),e),Ll(n,e,t,i,r,s,2)):o===2&&PE(n,e,t,i,r,s):Ll(Vs(n),e,t,i,r,s,1);break}}}function bE(n){const e=n.prev,t=n,i=n.next;if(Gt(e,t,i)>=0)return!1;const r=e.x,s=t.x,o=i.x,a=e.y,l=t.y,u=i.y,c=Math.min(r,s,o),h=Math.min(a,l,u),f=Math.max(r,s,o),p=Math.max(a,l,u);let m=i.next;for(;m!==e;){if(m.x>=c&&m.x<=f&&m.y>=h&&m.y<=p&&za(r,a,s,l,o,u,m.x,m.y)&&Gt(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function CE(n,e,t,i){const r=n.prev,s=n,o=n.next;if(Gt(r,s,o)>=0)return!1;const a=r.x,l=s.x,u=o.x,c=r.y,h=s.y,f=o.y,p=Math.min(a,l,u),m=Math.min(c,h,f),M=Math.max(a,l,u),g=Math.max(c,h,f),d=Lp(p,m,e,t,i),v=Lp(M,g,e,t,i);let y=n.prevZ,x=n.nextZ;for(;y&&y.z>=d&&x&&x.z<=v;){if(y.x>=p&&y.x<=M&&y.y>=m&&y.y<=g&&y!==r&&y!==o&&za(a,c,l,h,u,f,y.x,y.y)&&Gt(y.prev,y,y.next)>=0||(y=y.prevZ,x.x>=p&&x.x<=M&&x.y>=m&&x.y<=g&&x!==r&&x!==o&&za(a,c,l,h,u,f,x.x,x.y)&&Gt(x.prev,x,x.next)>=0))return!1;x=x.nextZ}for(;y&&y.z>=d;){if(y.x>=p&&y.x<=M&&y.y>=m&&y.y<=g&&y!==r&&y!==o&&za(a,c,l,h,u,f,y.x,y.y)&&Gt(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;x&&x.z<=v;){if(x.x>=p&&x.x<=M&&x.y>=m&&x.y<=g&&x!==r&&x!==o&&za(a,c,l,h,u,f,x.x,x.y)&&Gt(x.prev,x,x.next)>=0)return!1;x=x.nextZ}return!0}function RE(n,e){let t=n;do{const i=t.prev,r=t.next.next;!jo(i,r)&&ry(i,t,t.next,r)&&Il(i,r)&&Il(r,i)&&(e.push(i.i,t.i,r.i),Nl(t),Nl(t.next),t=n=r),t=t.next}while(t!==n);return Vs(t)}function PE(n,e,t,i,r,s){let o=n;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&zE(o,a)){let l=sy(o,a);o=Vs(o,o.next),l=Vs(l,l.next),Ll(o,e,t,i,r,s,0),Ll(l,e,t,i,r,s,0);return}a=a.next}o=o.next}while(o!==n)}function LE(n,e,t,i){const r=[];for(let s=0,o=e.length;s<o;s++){const a=e[s]*i,l=s<o-1?e[s+1]*i:n.length,u=ny(n,a,l,i,!1);u===u.next&&(u.steiner=!0),r.push(kE(u))}r.sort(IE);for(let s=0;s<r.length;s++)t=NE(r[s],t);return t}function IE(n,e){let t=n.x-e.x;if(t===0&&(t=n.y-e.y,t===0)){const i=(n.next.y-n.y)/(n.next.x-n.x),r=(e.next.y-e.y)/(e.next.x-e.x);t=i-r}return t}function NE(n,e){const t=DE(n,e);if(!t)return e;const i=sy(t,n);return Vs(i,i.next),Vs(t,t.next)}function DE(n,e){let t=e;const i=n.x,r=n.y;let s=-1/0,o;if(jo(n,t))return t;do{if(jo(n,t.next))return t.next;if(r<=t.y&&r>=t.next.y&&t.next.y!==t.y){const h=t.x+(r-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(h<=i&&h>s&&(s=h,o=t.x<t.next.x?t:t.next,h===i))return o}t=t.next}while(t!==e);if(!o)return null;const a=o,l=o.x,u=o.y;let c=1/0;t=o;do{if(i>=t.x&&t.x>=l&&i!==t.x&&iy(r<u?i:s,r,l,u,r<u?s:i,r,t.x,t.y)){const h=Math.abs(r-t.y)/(i-t.x);Il(t,n)&&(h<c||h===c&&(t.x>o.x||t.x===o.x&&UE(o,t)))&&(o=t,c=h)}t=t.next}while(t!==a);return o}function UE(n,e){return Gt(n.prev,n,e.prev)<0&&Gt(e.next,n,n.next)<0}function FE(n,e,t,i){let r=n;do r.z===0&&(r.z=Lp(r.x,r.y,e,t,i)),r.prevZ=r.prev,r.nextZ=r.next,r=r.next;while(r!==n);r.prevZ.nextZ=null,r.prevZ=null,OE(r)}function OE(n){let e,t=1;do{let i=n,r;n=null;let s=null;for(e=0;i;){e++;let o=i,a=0;for(let u=0;u<t&&(a++,o=o.nextZ,!!o);u++);let l=t;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||i.z<=o.z)?(r=i,i=i.nextZ,a--):(r=o,o=o.nextZ,l--),s?s.nextZ=r:n=r,r.prevZ=s,s=r;i=o}s.nextZ=null,t*=2}while(e>1);return n}function Lp(n,e,t,i,r){return n=(n-t)*r|0,e=(e-i)*r|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,n|e<<1}function kE(n){let e=n,t=n;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==n);return t}function iy(n,e,t,i,r,s,o,a){return(r-o)*(e-a)>=(n-o)*(s-a)&&(n-o)*(i-a)>=(t-o)*(e-a)&&(t-o)*(s-a)>=(r-o)*(i-a)}function za(n,e,t,i,r,s,o,a){return!(n===o&&e===a)&&iy(n,e,t,i,r,s,o,a)}function zE(n,e){return n.next.i!==e.i&&n.prev.i!==e.i&&!BE(n,e)&&(Il(n,e)&&Il(e,n)&&HE(n,e)&&(Gt(n.prev,n,e.prev)||Gt(n,e.prev,e))||jo(n,e)&&Gt(n.prev,n,n.next)>0&&Gt(e.prev,e,e.next)>0)}function Gt(n,e,t){return(e.y-n.y)*(t.x-e.x)-(e.x-n.x)*(t.y-e.y)}function jo(n,e){return n.x===e.x&&n.y===e.y}function ry(n,e,t,i){const r=Uu(Gt(n,e,t)),s=Uu(Gt(n,e,i)),o=Uu(Gt(t,i,n)),a=Uu(Gt(t,i,e));return!!(r!==s&&o!==a||r===0&&Du(n,t,e)||s===0&&Du(n,i,e)||o===0&&Du(t,n,i)||a===0&&Du(t,e,i))}function Du(n,e,t){return e.x<=Math.max(n.x,t.x)&&e.x>=Math.min(n.x,t.x)&&e.y<=Math.max(n.y,t.y)&&e.y>=Math.min(n.y,t.y)}function Uu(n){return n>0?1:n<0?-1:0}function BE(n,e){let t=n;do{if(t.i!==n.i&&t.next.i!==n.i&&t.i!==e.i&&t.next.i!==e.i&&ry(t,t.next,n,e))return!0;t=t.next}while(t!==n);return!1}function Il(n,e){return Gt(n.prev,n,n.next)<0?Gt(n,e,n.next)>=0&&Gt(n,n.prev,e)>=0:Gt(n,e,n.prev)<0||Gt(n,n.next,e)<0}function HE(n,e){let t=n,i=!1;const r=(n.x+e.x)/2,s=(n.y+e.y)/2;do t.y>s!=t.next.y>s&&t.next.y!==t.y&&r<(t.next.x-t.x)*(s-t.y)/(t.next.y-t.y)+t.x&&(i=!i),t=t.next;while(t!==n);return i}function sy(n,e){const t=Ip(n.i,n.x,n.y),i=Ip(e.i,e.x,e.y),r=n.next,s=e.prev;return n.next=e,e.prev=n,t.next=r,r.prev=t,i.next=t,t.prev=i,s.next=i,i.prev=s,i}function hv(n,e,t,i){const r=Ip(n,e,t);return i?(r.next=i.next,r.prev=i,i.next.prev=r,i.next=r):(r.prev=r,r.next=r),r}function Nl(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function Ip(n,e,t){return{i:n,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function GE(n,e,t,i){let r=0;for(let s=e,o=t-i;s<t;s+=i)r+=(n[o]-n[s])*(n[s+1]+n[o+1]),o=s;return r}class VE{static triangulate(e,t,i=2){return AE(e,t,i)}}class tl{static area(e){const t=e.length;let i=0;for(let r=t-1,s=0;s<t;r=s++)i+=e[r].x*e[s].y-e[s].x*e[r].y;return i*.5}static isClockWise(e){return tl.area(e)<0}static triangulateShape(e,t){const i=[],r=[],s=[];fv(e),dv(i,e);let o=e.length;t.forEach(fv);for(let l=0;l<t.length;l++)r.push(o),o+=t[l].length,dv(i,t[l]);const a=VE.triangulate(i,r);for(let l=0;l<a.length;l+=3)s.push(a.slice(l,l+3));return s}}function fv(n){const e=n.length;e>2&&n[e-1].equals(n[0])&&n.pop()}function dv(n,e){for(let t=0;t<e.length;t++)n.push(e[t].x),n.push(e[t].y)}class Sh extends xh{constructor(e=1,t=0){const i=(1+Math.sqrt(5))/2,r=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],s=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(r,s,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new Sh(e.radius,e.detail)}}class nr extends Rt{constructor(e=1,t=1,i=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:r};const s=e/2,o=t/2,a=Math.floor(i),l=Math.floor(r),u=a+1,c=l+1,h=e/a,f=t/l,p=[],m=[],M=[],g=[];for(let d=0;d<c;d++){const v=d*f-o;for(let y=0;y<u;y++){const x=y*h-s;m.push(x,-v,0),M.push(0,0,1),g.push(y/a),g.push(1-d/l)}}for(let d=0;d<l;d++)for(let v=0;v<a;v++){const y=v+u*d,x=v+u*(d+1),E=v+1+u*(d+1),T=v+1+u*d;p.push(y,x,T),p.push(x,E,T)}this.setIndex(p),this.setAttribute("position",new rt(m,3)),this.setAttribute("normal",new rt(M,3)),this.setAttribute("uv",new rt(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new nr(e.width,e.height,e.widthSegments,e.heightSegments)}}class wh extends Rt{constructor(e=new r0([new Ee(0,.5),new Ee(-.5,-.5),new Ee(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};const i=[],r=[],s=[],o=[];let a=0,l=0;if(Array.isArray(e)===!1)u(e);else for(let c=0;c<e.length;c++)u(e[c]),this.addGroup(a,l,c),a+=l,l=0;this.setIndex(i),this.setAttribute("position",new rt(r,3)),this.setAttribute("normal",new rt(s,3)),this.setAttribute("uv",new rt(o,2));function u(c){const h=r.length/3,f=c.extractPoints(t);let p=f.shape;const m=f.holes;tl.isClockWise(p)===!1&&(p=p.reverse());for(let g=0,d=m.length;g<d;g++){const v=m[g];tl.isClockWise(v)===!0&&(m[g]=v.reverse())}const M=tl.triangulateShape(p,m);for(let g=0,d=m.length;g<d;g++){const v=m[g];p=p.concat(v)}for(let g=0,d=p.length;g<d;g++){const v=p[g];r.push(v.x,v.y,0),s.push(0,0,1),o.push(v.x,v.y)}for(let g=0,d=M.length;g<d;g++){const v=M[g],y=v[0]+h,x=v[1]+h,E=v[2]+h;i.push(y,x,E),l+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON(),t=this.parameters.shapes;return WE(t,e)}static fromJSON(e,t){const i=[];for(let r=0,s=e.shapes.length;r<s;r++){const o=t[e.shapes[r]];i.push(o)}return new wh(i,e.curveSegments)}}function WE(n,e){if(e.shapes=[],Array.isArray(n))for(let t=0,i=n.length;t<i;t++){const r=n[t];e.shapes.push(r.uuid)}else e.shapes.push(n.uuid);return e}class yn extends Rt{constructor(e=1,t=32,i=16,r=0,s=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:r,phiLength:s,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));const l=Math.min(o+a,Math.PI);let u=0;const c=[],h=new C,f=new C,p=[],m=[],M=[],g=[];for(let d=0;d<=i;d++){const v=[],y=d/i,x=o+y*a,E=e*Math.cos(x),T=Math.sqrt(e*e-E*E);let _=0;d===0&&o===0?_=.5/t:d===i&&l===Math.PI&&(_=-.5/t);for(let S=0;S<=t;S++){const R=S/t,b=r+R*s;h.x=-T*Math.cos(b),h.y=E,h.z=T*Math.sin(b),m.push(h.x,h.y,h.z),f.copy(h).normalize(),M.push(f.x,f.y,f.z),g.push(R+_,1-y),v.push(u++)}c.push(v)}for(let d=0;d<i;d++)for(let v=0;v<t;v++){const y=c[d][v+1],x=c[d][v],E=c[d+1][v],T=c[d+1][v+1];(d!==0||o>0)&&p.push(y,x,T),(d!==i-1||l<Math.PI)&&p.push(x,E,T)}this.setIndex(p),this.setAttribute("position",new rt(m,3)),this.setAttribute("normal",new rt(M,3)),this.setAttribute("uv",new rt(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new yn(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class Ns extends Rt{constructor(e=1,t=.4,i=12,r=48,s=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:r,arc:s,thetaStart:o,thetaLength:a},i=Math.floor(i),r=Math.floor(r);const l=[],u=[],c=[],h=[],f=new C,p=new C,m=new C;for(let M=0;M<=i;M++){const g=o+M/i*a;for(let d=0;d<=r;d++){const v=d/r*s;p.x=(e+t*Math.cos(g))*Math.cos(v),p.y=(e+t*Math.cos(g))*Math.sin(v),p.z=t*Math.sin(g),u.push(p.x,p.y,p.z),f.x=e*Math.cos(v),f.y=e*Math.sin(v),m.subVectors(p,f).normalize(),c.push(m.x,m.y,m.z),h.push(d/r),h.push(M/i)}}for(let M=1;M<=i;M++)for(let g=1;g<=r;g++){const d=(r+1)*M+g-1,v=(r+1)*(M-1)+g-1,y=(r+1)*(M-1)+g,x=(r+1)*M+g;l.push(d,v,x),l.push(v,y,x)}this.setIndex(l),this.setAttribute("position",new rt(u,3)),this.setAttribute("normal",new rt(c,3)),this.setAttribute("uv",new rt(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ns(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}}class oa extends Rt{constructor(e=new Mh(new C(-1,-1,0),new C(-1,1,0),new C(1,1,0)),t=64,i=1,r=8,s=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:i,radialSegments:r,closed:s};const o=e.computeFrenetFrames(t,s);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;const a=new C,l=new C,u=new Ee;let c=new C;const h=[],f=[],p=[],m=[];M(),this.setIndex(m),this.setAttribute("position",new rt(h,3)),this.setAttribute("normal",new rt(f,3)),this.setAttribute("uv",new rt(p,2));function M(){for(let y=0;y<t;y++)g(y);g(s===!1?t:0),v(),d()}function g(y){c=e.getPointAt(y/t,c);const x=o.normals[y],E=o.binormals[y];for(let T=0;T<=r;T++){const _=T/r*Math.PI*2,S=Math.sin(_),R=-Math.cos(_);l.x=R*x.x+S*E.x,l.y=R*x.y+S*E.y,l.z=R*x.z+S*E.z,l.normalize(),f.push(l.x,l.y,l.z),a.x=c.x+i*l.x,a.y=c.y+i*l.y,a.z=c.z+i*l.z,h.push(a.x,a.y,a.z)}}function d(){for(let y=1;y<=t;y++)for(let x=1;x<=r;x++){const E=(r+1)*(y-1)+(x-1),T=(r+1)*y+(x-1),_=(r+1)*y+x,S=(r+1)*(y-1)+x;m.push(E,T,S),m.push(T,_,S)}}function v(){for(let y=0;y<=t;y++)for(let x=0;x<=r;x++)u.x=y/t,u.y=x/r,p.push(u.x,u.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new oa(new Pp[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}}function ea(n){const e={};for(const t in n){e[t]={};for(const i in n[t]){const r=n[t][i];if(pv(r))r.isRenderTargetTexture?(et("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=r.clone();else if(Array.isArray(r))if(pv(r[0])){const s=[];for(let o=0,a=r.length;o<a;o++)s[o]=r[o].clone();e[t][i]=s}else e[t][i]=r.slice();else e[t][i]=r}}return e}function Hn(n){const e={};for(let t=0;t<n.length;t++){const i=ea(n[t]);for(const r in i)e[r]=i[r]}return e}function pv(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function XE(n){const e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function oy(n){const e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:vt.workingColorSpace}const Dl={clone:ea,merge:Hn};var YE=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,qE=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Xn extends qi{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=YE,this.fragmentShader=qE,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=ea(e.uniforms),this.uniformsGroups=XE(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const r in this.uniforms){const o=this.uniforms[r].value;o&&o.isTexture?t.uniforms[r]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[r]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[r]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[r]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[r]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[r]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[r]={type:"m4",value:o.toArray()}:t.uniforms[r]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const i={};for(const r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(const i in e.uniforms){const r=e.uniforms[i];switch(this.uniforms[i]={},r.type){case"t":this.uniforms[i].value=t[r.value]||null;break;case"c":this.uniforms[i].value=new De().setHex(r.value);break;case"v2":this.uniforms[i].value=new Ee().fromArray(r.value);break;case"v3":this.uniforms[i].value=new C().fromArray(r.value);break;case"v4":this.uniforms[i].value=new zt().fromArray(r.value);break;case"m3":this.uniforms[i].value=new st().fromArray(r.value);break;case"m4":this.uniforms[i].value=new ft().fromArray(r.value);break;default:this.uniforms[i].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(const i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}}class ay extends Xn{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class Qe extends qi{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new De(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new De(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Jo,this.normalScale=new Ee(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new gi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class $E extends qi{constructor(e){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new De(16777215),this.specular=new De(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new De(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Jo,this.normalScale=new Ee(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new gi,this.combine=mh,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.specular.copy(e.specular),this.shininess=e.shininess,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class mv extends qi{constructor(e){super(),this.isMeshToonMaterial=!0,this.defines={TOON:""},this.type="MeshToonMaterial",this.color=new De(16777215),this.map=null,this.gradientMap=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new De(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Jo,this.normalScale=new Ee(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.gradientMap=e.gradientMap,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.alphaMap=e.alphaMap,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}class KE extends qi{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new De(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new De(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Jo,this.normalScale=new Ee(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new gi,this.combine=mh,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class ZE extends qi{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Cw,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class JE extends qi{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}class Eh extends tn{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new De(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}}class ly extends Eh{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(tn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new De(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){const t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}}const Uf=new ft,gv=new C,vv=new C;class uy{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ee(512,512),this.mapType=hi,this.map=null,this.mapPass=null,this.matrix=new ft,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Rl,this._frameExtents=new Ee(1,1),this._viewportCount=1,this._viewports=[new zt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera;gv.setFromMatrixPosition(e.matrixWorld),t.position.copy(gv),vv.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(vv),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,i,r){Uf.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),i.setFromProjectionMatrix(Uf,e.coordinateSystem,e.reversedDepth);const s=this._frameExtents,o=r?r.z/s.x:1,a=r?r.w/s.y:1,l=r?r.x/s.x:0,u=r?r.y/s.y:0;e.coordinateSystem===bl||e.reversedDepth?t.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+u,0,0,1,0,0,0,0,1):t.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+u,0,0,.5,.5,0,0,0,1),t.multiply(Uf)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}const Fu=new C,Ou=new dn,Ki=new C;class cy extends tn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ft,this.projectionMatrix=new ft,this.projectionMatrixInverse=new ft,this.coordinateSystem=Gi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Fu,Ou,Ki),Ki.x===1&&Ki.y===1&&Ki.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Fu,Ou,Ki.set(1,1,1)).invert()}updateWorldMatrix(e,t,i=!1){super.updateWorldMatrix(e,t,i),this.matrixWorld.decompose(Fu,Ou,Ki),Ki.x===1&&Ki.y===1&&Ki.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Fu,Ou,Ki.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}}const Ur=new C,_v=new Ee,xv=new Ee;class ci extends cy{constructor(e=50,t=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=Cp*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(lf*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Cp*2*Math.atan(Math.tan(lf*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){Ur.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Ur.x,Ur.y).multiplyScalar(-e/Ur.z),Ur.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Ur.x,Ur.y).multiplyScalar(-e/Ur.z)}getViewSize(e,t){return this.getViewBounds(e,_v,xv),t.subVectors(xv,_v)}setViewOffset(e,t,i,r,s,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(lf*.5*this.fov)/this.zoom,i=2*t,r=this.aspect*i,s=-.5*r;const o=this.view;if(this.view!==null&&this.view.enabled){const l=o.fullWidth,u=o.fullHeight;s+=o.offsetX*r/l,t-=o.offsetY*i/u,r*=o.width/l,i*=o.height/u}const a=this.filmOffset;a!==0&&(s+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}class QE extends uy{constructor(){super(new ci(90,1,.5,500)),this.isPointLightShadow=!0}}class jE extends Eh{constructor(e,t,i=0,r=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=r,this.shadow=new QE}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}}class s0 extends cy{constructor(e=-1,t=1,i=1,r=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=r,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,r,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2;let s=i-e,o=i+e,a=r+t,l=r-t;if(this.view!==null&&this.view.enabled){const u=(this.right-this.left)/this.view.fullWidth/this.zoom,c=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=u*this.view.offsetX,o=s+u*this.view.width,a-=c*this.view.offsetY,l=a-c*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class eT extends uy{constructor(){super(new s0(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Np extends Eh{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(tn.DEFAULT_UP),this.updateMatrix(),this.target=new tn,this.shadow=new eT}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}}const mo=-90,go=1;class Dp extends tn{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const r=new ci(mo,go,e,t);r.layers=this.layers,this.add(r);const s=new ci(mo,go,e,t);s.layers=this.layers,this.add(s);const o=new ci(mo,go,e,t);o.layers=this.layers,this.add(o);const a=new ci(mo,go,e,t);a.layers=this.layers,this.add(a);const l=new ci(mo,go,e,t);l.layers=this.layers,this.add(l);const u=new ci(mo,go,e,t);u.layers=this.layers,this.add(u)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[i,r,s,o,a,l]=t;for(const u of t)this.remove(u);if(e===Gi)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===bl)i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const u of t)this.add(u),u.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[s,o,a,l,u,c]=this.children,h=e.getRenderTarget(),f=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;const M=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let g=!1;e.isWebGLRenderer===!0?g=e.state.buffers.depth.getReversed():g=e.reversedDepthBuffer,e.setRenderTarget(i,0,r),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(i,1,r),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(i,2,r),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(i,3,r),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(i,4,r),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),i.texture.mipmapsAutoUpdate=M,e.setRenderTarget(i,5,r),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),e.setRenderTarget(h,f,p),e.xr.enabled=m,i.texture.needsPMREMUpdate=!0}}class tT extends ci{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}}class nT{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(e){this._document=e,e.hidden!==void 0&&(this._pageVisibilityHandler=iT.bind(this),e.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(e){return this._timescale=e,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(e){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(e!==void 0?e:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}}function iT(){this._document.hidden===!1&&this.reset()}function yv(n,e,t,i){const r=rT(i);switch(t){case N1:return n*e;case Wm:return n*e/r.components*r.byteLength;case Xm:return n*e/r.components*r.byteLength;case Hs:return n*e*2/r.components*r.byteLength;case Ym:return n*e*2/r.components*r.byteLength;case D1:return n*e*3/r.components*r.byteLength;case Hi:return n*e*4/r.components*r.byteLength;case qm:return n*e*4/r.components*r.byteLength;case ac:case lc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case uc:case cc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case jd:case tp:return Math.max(n,16)*Math.max(e,8)/4;case Qd:case ep:return Math.max(n,8)*Math.max(e,8)/2;case np:case ip:case sp:case op:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case rp:case zc:case ap:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case lp:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case up:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case cp:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case hp:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case fp:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case dp:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case pp:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case mp:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case gp:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case vp:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case _p:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case xp:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case yp:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case Mp:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case Sp:case wp:case Ep:return Math.ceil(n/4)*Math.ceil(e/4)*16;case Tp:case Ap:return Math.ceil(n/4)*Math.ceil(e/4)*8;case Bc:case bp:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function rT(n){switch(n){case hi:case R1:return{byteLength:1,components:1};case Al:case P1:case qn:return{byteLength:2,components:1};case Gm:case Vm:return{byteLength:2,components:4};case or:case Hm:case Bi:return{byteLength:4,components:1};case L1:case I1:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Dm}}));typeof window<"u"&&(window.__THREE__?et("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Dm);/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function hy(){let n=null,e=!1,t=null,i=null;function r(s,o){i=n.requestAnimationFrame(r),t(s,o)}return{start:function(){e!==!0&&t!==null&&n!==null&&(i=n.requestAnimationFrame(r),e=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){n=s}}}function sT(n){const e=new WeakMap;function t(a,l){const u=a.array,c=a.usage,h=u.byteLength,f=n.createBuffer();n.bindBuffer(l,f),n.bufferData(l,u,c),a.onUploadCallback();let p;if(u instanceof Float32Array)p=n.FLOAT;else if(typeof Float16Array<"u"&&u instanceof Float16Array)p=n.HALF_FLOAT;else if(u instanceof Uint16Array)a.isFloat16BufferAttribute?p=n.HALF_FLOAT:p=n.UNSIGNED_SHORT;else if(u instanceof Int16Array)p=n.SHORT;else if(u instanceof Uint32Array)p=n.UNSIGNED_INT;else if(u instanceof Int32Array)p=n.INT;else if(u instanceof Int8Array)p=n.BYTE;else if(u instanceof Uint8Array)p=n.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)p=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:f,type:p,bytesPerElement:u.BYTES_PER_ELEMENT,version:a.version,size:h}}function i(a,l,u){const c=l.array,h=l.updateRanges;if(n.bindBuffer(u,a),h.length===0)n.bufferSubData(u,0,c);else{h.sort((p,m)=>p.start-m.start);let f=0;for(let p=1;p<h.length;p++){const m=h[f],M=h[p];M.start<=m.start+m.count+1?m.count=Math.max(m.count,M.start+M.count-m.start):(++f,h[f]=M)}h.length=f+1;for(let p=0,m=h.length;p<m;p++){const M=h[p];n.bufferSubData(u,M.start*c.BYTES_PER_ELEMENT,c,M.start,M.count)}l.clearUpdateRanges()}l.onUploadCallback()}function r(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function s(a){a.isInterleavedBufferAttribute&&(a=a.data);const l=e.get(a);l&&(n.deleteBuffer(l.buffer),e.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const c=e.get(a);(!c||c.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const u=e.get(a);if(u===void 0)e.set(a,t(a,l));else if(u.version<a.version){if(u.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(u.buffer,a,l),u.version=a.version}}return{get:r,remove:s,update:o}}var oT=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,aT=`#ifdef USE_ALPHAHASH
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
#endif`,lT=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,uT=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,cT=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,hT=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,fT=`#ifdef USE_AOMAP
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
#endif`,dT=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,pT=`#ifdef USE_BATCHING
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
#endif`,mT=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,gT=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,vT=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,_T=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,xT=`#ifdef USE_IRIDESCENCE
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
#endif`,yT=`#ifdef USE_BUMPMAP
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
#endif`,MT=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,ST=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,wT=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,ET=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,TT=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,AT=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,bT=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,CT=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,RT=`#define PI 3.141592653589793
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
} // validated`,PT=`vec3 transformedNormal = objectNormal;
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
#endif`,LT=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,IT=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,NT=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,DT=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,UT="gl_FragColor = linearToOutputTexel( gl_FragColor );",FT=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,OT=`#ifdef USE_ENVMAP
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
#endif`,kT=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,zT=`#ifdef USE_ENVMAP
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
#endif`,BT=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,HT=`#ifdef USE_ENVMAP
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
#endif`,GT=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,VT=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,WT=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,XT=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,YT=`#ifdef USE_GRADIENTMAP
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
}`,qT=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,$T=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,KT=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,ZT=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,JT=`#ifdef USE_ENVMAP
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
#endif`,QT=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,jT=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,e2=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,t2=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,n2=`PhysicalMaterial material;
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
#endif`,i2=`uniform sampler2D dfgLUT;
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
}`,r2=`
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
#endif`,s2=`#if defined( RE_IndirectDiffuse )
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
#endif`,o2=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,a2=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,l2=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,u2=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,c2=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,h2=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,f2=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,d2=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,p2=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,m2=`#if defined( USE_POINTS_UV )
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
#endif`,g2=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,v2=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,_2=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,x2=`#if defined( USE_MORPHCOLORS )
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
#endif`,y2=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,M2=`#ifdef USE_MORPHTARGETS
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
#endif`,S2=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,w2=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,E2=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,T2=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,A2=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,b2=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,C2=`#ifdef USE_NORMALMAP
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
#endif`,R2=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,P2=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,L2=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,I2=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,N2=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,D2=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,U2=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,F2=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,O2=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,k2=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,z2=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,B2=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,H2=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,G2=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,V2=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,W2=`float getShadowMask() {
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
}`,X2=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Y2=`#ifdef USE_SKINNING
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
#endif`,q2=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,$2=`#ifdef USE_SKINNING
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
#endif`,K2=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Z2=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,J2=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Q2=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,j2=`#ifdef USE_TRANSMISSION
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
#endif`,eA=`#ifdef USE_TRANSMISSION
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
#endif`,tA=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,nA=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,iA=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,rA=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const sA=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,oA=`uniform sampler2D t2D;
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
}`,aA=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,lA=`uniform float backgroundBlurriness;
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
}`,uA=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cA=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,hA=`#include <common>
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
}`,fA=`#if DEPTH_PACKING == 3200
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
}`,dA=`#define DISTANCE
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
}`,pA=`#define DISTANCE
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
}`,mA=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,gA=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,vA=`uniform float scale;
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
}`,_A=`uniform vec3 diffuse;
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
}`,xA=`#include <common>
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
}`,yA=`uniform vec3 diffuse;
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
}`,MA=`#define LAMBERT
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
}`,SA=`#define LAMBERT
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
}`,wA=`#define MATCAP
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
}`,EA=`#define MATCAP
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
}`,TA=`#define NORMAL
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
}`,AA=`#define NORMAL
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
}`,bA=`#define PHONG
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
}`,CA=`#define PHONG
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
}`,RA=`#define STANDARD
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
}`,PA=`#define STANDARD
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
}`,LA=`#define TOON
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
}`,NA=`uniform float size;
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
}`,DA=`uniform vec3 diffuse;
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
}`,UA=`#include <common>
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
}`,FA=`uniform vec3 color;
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
}`,OA=`uniform float rotation;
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
}`,kA=`uniform vec3 diffuse;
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
}`,ct={alphahash_fragment:oT,alphahash_pars_fragment:aT,alphamap_fragment:lT,alphamap_pars_fragment:uT,alphatest_fragment:cT,alphatest_pars_fragment:hT,aomap_fragment:fT,aomap_pars_fragment:dT,batching_pars_vertex:pT,batching_vertex:mT,begin_vertex:gT,beginnormal_vertex:vT,bsdfs:_T,iridescence_fragment:xT,bumpmap_pars_fragment:yT,clipping_planes_fragment:MT,clipping_planes_pars_fragment:ST,clipping_planes_pars_vertex:wT,clipping_planes_vertex:ET,color_fragment:TT,color_pars_fragment:AT,color_pars_vertex:bT,color_vertex:CT,common:RT,defaultnormal_vertex:PT,displacementmap_pars_vertex:LT,displacementmap_vertex:IT,emissivemap_fragment:NT,emissivemap_pars_fragment:DT,colorspace_fragment:UT,colorspace_pars_fragment:FT,envmap_fragment:OT,envmap_common_pars_fragment:kT,envmap_pars_fragment:zT,envmap_pars_vertex:BT,envmap_physical_pars_fragment:JT,envmap_vertex:HT,fog_vertex:GT,fog_pars_vertex:VT,fog_fragment:WT,fog_pars_fragment:XT,gradientmap_pars_fragment:YT,lightmap_pars_fragment:qT,lights_lambert_fragment:$T,lights_lambert_pars_fragment:KT,lights_pars_begin:ZT,lights_toon_fragment:QT,lights_toon_pars_fragment:jT,lights_phong_fragment:e2,lights_phong_pars_fragment:t2,lights_physical_fragment:n2,lights_physical_pars_fragment:i2,lights_fragment_begin:r2,lights_fragment_maps:s2,lights_fragment_end:o2,lightprobes_pars_fragment:a2,logdepthbuf_fragment:l2,logdepthbuf_pars_fragment:u2,logdepthbuf_pars_vertex:c2,logdepthbuf_vertex:h2,map_fragment:f2,map_pars_fragment:d2,map_particle_fragment:p2,map_particle_pars_fragment:m2,metalnessmap_fragment:g2,metalnessmap_pars_fragment:v2,morphinstance_vertex:_2,morphcolor_vertex:x2,morphnormal_vertex:y2,morphtarget_pars_vertex:M2,morphtarget_vertex:S2,normal_fragment_begin:w2,normal_fragment_maps:E2,normal_pars_fragment:T2,normal_pars_vertex:A2,normal_vertex:b2,normalmap_pars_fragment:C2,clearcoat_normal_fragment_begin:R2,clearcoat_normal_fragment_maps:P2,clearcoat_pars_fragment:L2,iridescence_pars_fragment:I2,opaque_fragment:N2,packing:D2,premultiplied_alpha_fragment:U2,project_vertex:F2,dithering_fragment:O2,dithering_pars_fragment:k2,roughnessmap_fragment:z2,roughnessmap_pars_fragment:B2,shadowmap_pars_fragment:H2,shadowmap_pars_vertex:G2,shadowmap_vertex:V2,shadowmask_pars_fragment:W2,skinbase_vertex:X2,skinning_pars_vertex:Y2,skinning_vertex:q2,skinnormal_vertex:$2,specularmap_fragment:K2,specularmap_pars_fragment:Z2,tonemapping_fragment:J2,tonemapping_pars_fragment:Q2,transmission_fragment:j2,transmission_pars_fragment:eA,uv_pars_fragment:tA,uv_pars_vertex:nA,uv_vertex:iA,worldpos_vertex:rA,background_vert:sA,background_frag:oA,backgroundCube_vert:aA,backgroundCube_frag:lA,cube_vert:uA,cube_frag:cA,depth_vert:hA,depth_frag:fA,distance_vert:dA,distance_frag:pA,equirect_vert:mA,equirect_frag:gA,linedashed_vert:vA,linedashed_frag:_A,meshbasic_vert:xA,meshbasic_frag:yA,meshlambert_vert:MA,meshlambert_frag:SA,meshmatcap_vert:wA,meshmatcap_frag:EA,meshnormal_vert:TA,meshnormal_frag:AA,meshphong_vert:bA,meshphong_frag:CA,meshphysical_vert:RA,meshphysical_frag:PA,meshtoon_vert:LA,meshtoon_frag:IA,points_vert:NA,points_frag:DA,shadow_vert:UA,shadow_frag:FA,sprite_vert:OA,sprite_frag:kA},Ne={common:{diffuse:{value:new De(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new st},alphaMap:{value:null},alphaMapTransform:{value:new st},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new st}},envmap:{envMap:{value:null},envMapRotation:{value:new st},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new st}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new st}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new st},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new st},normalScale:{value:new Ee(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new st},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new st}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new st}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new st}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new De(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new De(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new st},alphaTest:{value:0},uvTransform:{value:new st}},sprite:{diffuse:{value:new De(16777215)},opacity:{value:1},center:{value:new Ee(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new st},alphaMap:{value:null},alphaMapTransform:{value:new st},alphaTest:{value:0}}},er={basic:{uniforms:Hn([Ne.common,Ne.specularmap,Ne.envmap,Ne.aomap,Ne.lightmap,Ne.fog]),vertexShader:ct.meshbasic_vert,fragmentShader:ct.meshbasic_frag},lambert:{uniforms:Hn([Ne.common,Ne.specularmap,Ne.envmap,Ne.aomap,Ne.lightmap,Ne.emissivemap,Ne.bumpmap,Ne.normalmap,Ne.displacementmap,Ne.fog,Ne.lights,{emissive:{value:new De(0)},envMapIntensity:{value:1}}]),vertexShader:ct.meshlambert_vert,fragmentShader:ct.meshlambert_frag},phong:{uniforms:Hn([Ne.common,Ne.specularmap,Ne.envmap,Ne.aomap,Ne.lightmap,Ne.emissivemap,Ne.bumpmap,Ne.normalmap,Ne.displacementmap,Ne.fog,Ne.lights,{emissive:{value:new De(0)},specular:{value:new De(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ct.meshphong_vert,fragmentShader:ct.meshphong_frag},standard:{uniforms:Hn([Ne.common,Ne.envmap,Ne.aomap,Ne.lightmap,Ne.emissivemap,Ne.bumpmap,Ne.normalmap,Ne.displacementmap,Ne.roughnessmap,Ne.metalnessmap,Ne.fog,Ne.lights,{emissive:{value:new De(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ct.meshphysical_vert,fragmentShader:ct.meshphysical_frag},toon:{uniforms:Hn([Ne.common,Ne.aomap,Ne.lightmap,Ne.emissivemap,Ne.bumpmap,Ne.normalmap,Ne.displacementmap,Ne.gradientmap,Ne.fog,Ne.lights,{emissive:{value:new De(0)}}]),vertexShader:ct.meshtoon_vert,fragmentShader:ct.meshtoon_frag},matcap:{uniforms:Hn([Ne.common,Ne.bumpmap,Ne.normalmap,Ne.displacementmap,Ne.fog,{matcap:{value:null}}]),vertexShader:ct.meshmatcap_vert,fragmentShader:ct.meshmatcap_frag},points:{uniforms:Hn([Ne.points,Ne.fog]),vertexShader:ct.points_vert,fragmentShader:ct.points_frag},dashed:{uniforms:Hn([Ne.common,Ne.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ct.linedashed_vert,fragmentShader:ct.linedashed_frag},depth:{uniforms:Hn([Ne.common,Ne.displacementmap]),vertexShader:ct.depth_vert,fragmentShader:ct.depth_frag},normal:{uniforms:Hn([Ne.common,Ne.bumpmap,Ne.normalmap,Ne.displacementmap,{opacity:{value:1}}]),vertexShader:ct.meshnormal_vert,fragmentShader:ct.meshnormal_frag},sprite:{uniforms:Hn([Ne.sprite,Ne.fog]),vertexShader:ct.sprite_vert,fragmentShader:ct.sprite_frag},background:{uniforms:{uvTransform:{value:new st},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ct.background_vert,fragmentShader:ct.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new st}},vertexShader:ct.backgroundCube_vert,fragmentShader:ct.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ct.cube_vert,fragmentShader:ct.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ct.equirect_vert,fragmentShader:ct.equirect_frag},distance:{uniforms:Hn([Ne.common,Ne.displacementmap,{referencePosition:{value:new C},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ct.distance_vert,fragmentShader:ct.distance_frag},shadow:{uniforms:Hn([Ne.lights,Ne.fog,{color:{value:new De(0)},opacity:{value:1}}]),vertexShader:ct.shadow_vert,fragmentShader:ct.shadow_frag}};er.physical={uniforms:Hn([er.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new st},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new st},clearcoatNormalScale:{value:new Ee(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new st},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new st},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new st},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new st},sheen:{value:0},sheenColor:{value:new De(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new st},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new st},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new st},transmissionSamplerSize:{value:new Ee},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new st},attenuationDistance:{value:0},attenuationColor:{value:new De(0)},specularColor:{value:new De(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new st},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new st},anisotropyVector:{value:new Ee},anisotropyMap:{value:null},anisotropyMapTransform:{value:new st}}]),vertexShader:ct.meshphysical_vert,fragmentShader:ct.meshphysical_frag};const ku={r:0,b:0,g:0},zA=new ft,fy=new st;fy.set(-1,0,0,0,1,0,0,0,1);function BA(n,e,t,i,r,s){const o=new De(0);let a=r===!0?0:1,l,u,c=null,h=0,f=null;function p(v){let y=v.isScene===!0?v.background:null;if(y&&y.isTexture){const x=v.backgroundBlurriness>0;y=e.get(y,x)}return y}function m(v){let y=!1;const x=p(v);x===null?g(o,a):x&&x.isColor&&(g(x,1),y=!0);const E=n.xr.getEnvironmentBlendMode();E==="additive"?t.buffers.color.setClear(0,0,0,1,s):E==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,s),(n.autoClear||y)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function M(v,y){const x=p(y);x&&x.isCubeTexture?(u===void 0&&(u=new Ve(new Vi(1,1,1),new Xn({name:"BackgroundCubeMaterial",uniforms:ea(er.backgroundCube.uniforms),vertexShader:er.backgroundCube.vertexShader,fragmentShader:er.backgroundCube.fragmentShader,side:Nn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(E,T,_){this.matrixWorld.copyPosition(_.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(u)),u.material.uniforms.envMap.value=x,u.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(zA.makeRotationFromEuler(y.backgroundRotation)).transpose(),x.isRenderTargetTexture===!1&&u.material.uniforms.backgroundRotation.value.premultiply(fy),u.material.toneMapped=vt.getTransfer(x.colorSpace)!==Tt,(c!==x||h!==x.version||f!==n.toneMapping)&&(u.material.needsUpdate=!0,c=x,h=x.version,f=n.toneMapping),u.layers.enableAll(),v.unshift(u,u.geometry,u.material,0,0,null)):x&&x.isTexture&&(l===void 0&&(l=new Ve(new nr(2,2),new Xn({name:"BackgroundMaterial",uniforms:ea(er.background.uniforms),vertexShader:er.background.vertexShader,fragmentShader:er.background.fragmentShader,side:Bs,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=x,l.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,l.material.toneMapped=vt.getTransfer(x.colorSpace)!==Tt,x.matrixAutoUpdate===!0&&x.updateMatrix(),l.material.uniforms.uvTransform.value.copy(x.matrix),(c!==x||h!==x.version||f!==n.toneMapping)&&(l.material.needsUpdate=!0,c=x,h=x.version,f=n.toneMapping),l.layers.enableAll(),v.unshift(l,l.geometry,l.material,0,0,null))}function g(v,y){v.getRGB(ku,oy(n)),t.buffers.color.setClear(ku.r,ku.g,ku.b,y,s)}function d(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(v,y=1){o.set(v),a=y,g(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(v){a=v,g(o,a)},render:m,addToRenderList:M,dispose:d}}function HA(n,e){const t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},r=f(null);let s=r,o=!1;function a(I,k,X,U,q){let ee=!1;const Y=h(I,U,X,k);s!==Y&&(s=Y,u(s.object)),ee=p(I,U,X,q),ee&&m(I,U,X,q),q!==null&&e.update(q,n.ELEMENT_ARRAY_BUFFER),(ee||o)&&(o=!1,x(I,k,X,U),q!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(q).buffer))}function l(){return n.createVertexArray()}function u(I){return n.bindVertexArray(I)}function c(I){return n.deleteVertexArray(I)}function h(I,k,X,U){const q=U.wireframe===!0;let ee=i[k.id];ee===void 0&&(ee={},i[k.id]=ee);const Y=I.isInstancedMesh===!0?I.id:0;let O=ee[Y];O===void 0&&(O={},ee[Y]=O);let N=O[X.id];N===void 0&&(N={},O[X.id]=N);let D=N[q];return D===void 0&&(D=f(l()),N[q]=D),D}function f(I){const k=[],X=[],U=[];for(let q=0;q<t;q++)k[q]=0,X[q]=0,U[q]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:k,enabledAttributes:X,attributeDivisors:U,object:I,attributes:{},index:null}}function p(I,k,X,U){const q=s.attributes,ee=k.attributes;let Y=0;const O=X.getAttributes();for(const N in O)if(O[N].location>=0){const G=q[N];let Z=ee[N];if(Z===void 0&&(N==="instanceMatrix"&&I.instanceMatrix&&(Z=I.instanceMatrix),N==="instanceColor"&&I.instanceColor&&(Z=I.instanceColor)),G===void 0||G.attribute!==Z||Z&&G.data!==Z.data)return!0;Y++}return s.attributesNum!==Y||s.index!==U}function m(I,k,X,U){const q={},ee=k.attributes;let Y=0;const O=X.getAttributes();for(const N in O)if(O[N].location>=0){let G=ee[N];G===void 0&&(N==="instanceMatrix"&&I.instanceMatrix&&(G=I.instanceMatrix),N==="instanceColor"&&I.instanceColor&&(G=I.instanceColor));const Z={};Z.attribute=G,G&&G.data&&(Z.data=G.data),q[N]=Z,Y++}s.attributes=q,s.attributesNum=Y,s.index=U}function M(){const I=s.newAttributes;for(let k=0,X=I.length;k<X;k++)I[k]=0}function g(I){d(I,0)}function d(I,k){const X=s.newAttributes,U=s.enabledAttributes,q=s.attributeDivisors;X[I]=1,U[I]===0&&(n.enableVertexAttribArray(I),U[I]=1),q[I]!==k&&(n.vertexAttribDivisor(I,k),q[I]=k)}function v(){const I=s.newAttributes,k=s.enabledAttributes;for(let X=0,U=k.length;X<U;X++)k[X]!==I[X]&&(n.disableVertexAttribArray(X),k[X]=0)}function y(I,k,X,U,q,ee,Y){Y===!0?n.vertexAttribIPointer(I,k,X,q,ee):n.vertexAttribPointer(I,k,X,U,q,ee)}function x(I,k,X,U){M();const q=U.attributes,ee=X.getAttributes(),Y=k.defaultAttributeValues;for(const O in ee){const N=ee[O];if(N.location>=0){let D=q[O];if(D===void 0&&(O==="instanceMatrix"&&I.instanceMatrix&&(D=I.instanceMatrix),O==="instanceColor"&&I.instanceColor&&(D=I.instanceColor)),D!==void 0){const G=D.normalized,Z=D.itemSize,te=e.get(D);if(te===void 0)continue;const V=te.buffer,fe=te.type,Te=te.bytesPerElement,ue=fe===n.INT||fe===n.UNSIGNED_INT||D.gpuType===Hm;if(D.isInterleavedBufferAttribute){const pe=D.data,Pe=pe.isInterleavedBuffer===!0?pe.stride:pe.itemSize,Ke=D.offset;if(pe.isInstancedInterleavedBuffer||pe.isInstancedBufferAttribute){for(let He=0;He<N.locationSize;He++)d(N.location+He,pe.meshPerAttribute);I.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=pe.meshPerAttribute*pe.count)}else for(let He=0;He<N.locationSize;He++)g(N.location+He);n.bindBuffer(n.ARRAY_BUFFER,V);for(let He=0;He<N.locationSize;He++)y(N.location+He,Z/N.locationSize,fe,G,Pe*Te,(Ke+Z/N.locationSize*He)*Te,ue)}else{if(D.isInstancedBufferAttribute){for(let pe=0;pe<N.locationSize;pe++)d(N.location+pe,D.meshPerAttribute);I.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=D.meshPerAttribute*D.count)}else for(let pe=0;pe<N.locationSize;pe++)g(N.location+pe);n.bindBuffer(n.ARRAY_BUFFER,V);for(let pe=0;pe<N.locationSize;pe++)y(N.location+pe,Z/N.locationSize,fe,G,Z*Te,Z/N.locationSize*pe*Te,ue)}}else if(Y!==void 0){const G=Y[O];if(G!==void 0)switch(G.length){case 2:n.vertexAttrib2fv(N.location,G);break;case 3:n.vertexAttrib3fv(N.location,G);break;case 4:n.vertexAttrib4fv(N.location,G);break;default:n.vertexAttrib1fv(N.location,G)}}}}v()}function E(){R();for(const I in i){const k=i[I];for(const X in k){const U=k[X];for(const q in U){const ee=U[q];for(const Y in ee)c(ee[Y].object),delete ee[Y];delete U[q]}}delete i[I]}}function T(I){if(i[I.id]===void 0)return;const k=i[I.id];for(const X in k){const U=k[X];for(const q in U){const ee=U[q];for(const Y in ee)c(ee[Y].object),delete ee[Y];delete U[q]}}delete i[I.id]}function _(I){for(const k in i){const X=i[k];for(const U in X){const q=X[U];if(q[I.id]===void 0)continue;const ee=q[I.id];for(const Y in ee)c(ee[Y].object),delete ee[Y];delete q[I.id]}}}function S(I){for(const k in i){const X=i[k],U=I.isInstancedMesh===!0?I.id:0,q=X[U];if(q!==void 0){for(const ee in q){const Y=q[ee];for(const O in Y)c(Y[O].object),delete Y[O];delete q[ee]}delete X[U],Object.keys(X).length===0&&delete i[k]}}}function R(){b(),o=!0,s!==r&&(s=r,u(s.object))}function b(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:a,reset:R,resetDefaultState:b,dispose:E,releaseStatesOfGeometry:T,releaseStatesOfObject:S,releaseStatesOfProgram:_,initAttributes:M,enableAttribute:g,disableUnusedAttributes:v}}function GA(n,e,t){let i;function r(l){i=l}function s(l,u){n.drawArrays(i,l,u),t.update(u,i,1)}function o(l,u,c){c!==0&&(n.drawArraysInstanced(i,l,u,c),t.update(u,i,c))}function a(l,u,c){if(c===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,u,0,c);let f=0;for(let p=0;p<c;p++)f+=u[p];t.update(f,i,1)}this.setMode=r,this.render=s,this.renderInstances=o,this.renderMultiDraw=a}function VA(n,e,t,i){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){const _=e.get("EXT_texture_filter_anisotropic");r=n.getParameter(_.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function o(_){return!(_!==Hi&&i.convert(_)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(_){const S=_===qn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(_!==hi&&_!==Bi&&!S&&i.convert(_)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function l(_){if(_==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";_="mediump"}return _==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let u=t.precision!==void 0?t.precision:"highp";const c=l(u);c!==u&&(et("WebGLRenderer:",u,"not supported, using",c,"instead."),u=c);const h=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),f=t.logarithmicDepthBuffer===!0&&h===!1;t.reversedDepthBuffer===!0&&h===!1&&et("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&h===!0&&et("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");const p=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),m=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),M=n.getParameter(n.MAX_TEXTURE_SIZE),g=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),d=n.getParameter(n.MAX_VERTEX_ATTRIBS),v=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),y=n.getParameter(n.MAX_VARYING_VECTORS),x=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),E=n.getParameter(n.MAX_SAMPLES),T=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:u,logarithmicDepthBuffer:f,reversedDepthBuffer:h,maxTextures:p,maxVertexTextures:m,maxTextureSize:M,maxCubemapSize:g,maxAttributes:d,maxVertexUniforms:v,maxVaryings:y,maxFragmentUniforms:x,maxSamples:E,samples:T}}function WA(n){const e=this;let t=null,i=0,r=!1,s=!1;const o=new Br,a=new st,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,f){const p=h.length!==0||f||i!==0||r;return r=f,i=h.length,p},this.beginShadows=function(){s=!0,c(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(h,f){t=c(h,f,0)},this.setState=function(h,f,p){const m=h.clippingPlanes,M=h.clipIntersection,g=h.clipShadows,d=n.get(h);if(!r||m===null||m.length===0||s&&!g)s?c(null):u();else{const v=s?0:i,y=v*4;let x=d.clippingState||null;l.value=x,x=c(m,f,y,p);for(let E=0;E!==y;++E)x[E]=t[E];d.clippingState=x,this.numIntersection=M?this.numPlanes:0,this.numPlanes+=v}};function u(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function c(h,f,p,m){const M=h!==null?h.length:0;let g=null;if(M!==0){if(g=l.value,m!==!0||g===null){const d=p+M*4,v=f.matrixWorldInverse;a.getNormalMatrix(v),(g===null||g.length<d)&&(g=new Float32Array(d));for(let y=0,x=p;y!==M;++y,x+=4)o.copy(h[y]).applyMatrix4(v,a),o.normal.toArray(g,x),g[x+3]=o.constant}l.value=g,l.needsUpdate=!0}return e.numPlanes=M,e.numIntersection=0,g}}class o0 extends $n{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const i={width:e,height:e,depth:1},r=[i,i,i,i,i,i];this.texture=new K1(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new Vi(5,5,5),s=new Xn({name:"CubemapFromEquirect",uniforms:ea(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Nn,blending:Is});s.uniforms.tEquirect.value=t;const o=new Ve(r,s),a=t.minFilter;return t.minFilter===qr&&(t.minFilter=Ln),new Dp(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,i=!0,r=!0){const s=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,i,r);e.setRenderTarget(s)}}const Mv=256,XA=3,YA=20,dy=256,py=16,qA=3,$A=new C,KA=new De;class Ul{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Dp(1,10,null),this._boxMesh=new Ve(new Vi(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,i=.1,r=100,s={}){const{size:o=256,position:a=$A}=s,l=this._renderer;this._setSize(o);const u=this._allocateTarget(),c=this._getSourceTarget(!0);t>0&&(c.texture.mipmapsAutoUpdate=!1);const h=l.autoClear,f=l.autoClearColor,p=l.autoClearDepth,m=l.autoClearStencil,M=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,M===null&&(e.background=l.getClearColor(KA));const g=new Dp(i,r,c);return g.position.copy(a),g.update(l,e),l.autoClear=h,l.autoClearColor=f,l.autoClearDepth=p,l.autoClearStencil=m,e.background=M,t>0&&(c.texture.mipmapsAutoUpdate=!0,this._blur(u,t)),this._applyPMREM(u),u}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Ev(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=wv(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Mv,Hw(e))}_fromTexture(e,t){e.mapping===Ko||e.mapping===El?this._setSize(e.image.length===0?Mv:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);const i=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(i),i}_allocateTarget(){const e=this._cubeSize,t=Sv(e,!1,!1),i=Math.log2(e)-XA;for(let r=0;r<=i;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){const t=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==t||e&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=Sv(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,i){const r=this._boxMesh,s=this._cubeCamera;r.material=i,s.renderTarget=e,s.activeMipmapLevel=t;const o=e.width>>t;e.viewport.set(0,0,o,o),s.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===Ko||e.mapping===El?(this._cubemapMaterial===null&&(this._cubemapMaterial=Ev()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=wv()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=ZA(),this._integrationMaterial=JA());const t=this._cubeSize,i=e.texture.mipmaps.length-1,r=this._ggxMaterial.uniforms;r.envMap.value=this._sourceTarget.texture;const s=this._integrationMaterial.uniforms;s.envMap.value=this._sourceTarget.texture,s.sourceLod.value=Math.log2(t/py);for(let o=0;o<=i;o++){const a=Ul.lodToRoughness(o,i);if(o>i-qA)s.roughness.value=a,this._renderCube(e,o,this._integrationMaterial);else{const l=a>0?Math.log2(t)+.5*Math.log2(6/(dy*Math.pow(a,4)))+.5:0;r.roughness.value=a,r.lodBias.value=l,this._renderCube(e,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=QA());const i=this._blurMaterial,r=i.uniforms,s=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=s.texture,this._renderCube(e,0,i),r.envMap.value=e.texture,this._renderCube(s,0,i)}}function Sv(n,e,t){return new o0(n,{minFilter:qr,generateMipmaps:e,type:qn,colorSpace:Hc,depthBuffer:t})}function Vl(n,e,t){return new Xn({name:n,uniforms:e,vertexShader:ct.cube_vert,fragmentShader:t,side:Nn,blending:Is,depthTest:!1,depthWrite:!1})}function ZA(){return Vl("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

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
	`)}function JA(){return Vl("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:py}},`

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
	`)}function QA(){return Vl("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${YA}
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
	`)}function wv(){return Vl("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Ev(){return Vl("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function jA(n){let e=new WeakMap,t=new WeakMap,i=null;function r(f,p=!1){return f==null?null:p?o(f):s(f)}function s(f){if(f&&f.isTexture){const p=f.mapping;if(p===rf||p===sf)if(e.has(f)){const m=e.get(f).texture;return a(m,f.mapping)}else{const m=f.image;if(m&&m.height>0){const M=new o0(m.height);return M.fromEquirectangularTexture(n,f),e.set(f,M),f.addEventListener("dispose",u),a(M.texture,f.mapping)}else return null}}return f}function o(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){const p=f.mapping,m=p===rf||p===sf,M=p===Ko||p===El;if(m||M){let g=t.get(f);const d=g!==void 0?g.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==d)return i===null&&(i=new Ul(n)),g=m?i.fromEquirectangular(f,g):i.fromCubemap(f,g),g.texture.pmremVersion=f.pmremVersion,t.set(f,g),g.texture;if(g!==void 0)return g.texture;{const v=f.image;return m&&v&&v.height>0||M&&v&&l(v)?(i===null&&(i=new Ul(n)),g=m?i.fromEquirectangular(f):i.fromCubemap(f),g.texture.pmremVersion=f.pmremVersion,t.set(f,g),f.addEventListener("dispose",c),g.texture):null}}}return f}function a(f,p){return p===rf?f.mapping=Ko:p===sf&&(f.mapping=El),f}function l(f){let p=0;const m=6;for(let M=0;M<m;M++)f[M]!==void 0&&p++;return p===m}function u(f){const p=f.target;p.removeEventListener("dispose",u);const m=e.get(p);m!==void 0&&(e.delete(p),m.dispose())}function c(f){const p=f.target;p.removeEventListener("dispose",c);const m=t.get(p);m!==void 0&&(t.delete(p),m.dispose())}function h(){e=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:r,dispose:h}}function eb(n){const e={};function t(i){if(e[i]!==void 0)return e[i];const r=n.getExtension(i);return e[i]=r,r}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){const r=t(i);return r===null&&hc("WebGLRenderer: "+i+" extension not supported."),r}}}function tb(n,e,t,i){const r={},s=new WeakMap,o=new FinalizationRegistry(m=>delete r[m]);function a(m){l(m.target)}function l(m){m.index!==null&&e.remove(m.index);for(const g in m.attributes)e.remove(m.attributes[g]);m.removeEventListener("dispose",a),delete r[m.id],o.unregister(m);const M=s.get(m);M&&(e.remove(M),s.delete(m)),i.releaseStatesOfGeometry(m),m.isInstancedBufferGeometry===!0&&delete m._maxInstanceCount,t.memory.geometries--}function u(m,M){return r[M.id]!==void 0||(M.addEventListener("dispose",a),r[M.id]=new WeakRef(M),o.register(M,M.id,M),t.memory.geometries++),M}function c(m){const M=m.attributes;for(const g in M)e.update(M[g],n.ARRAY_BUFFER)}function h(m){const M=m.index,g=m.attributes.position;let d=0;if(g===void 0)return;const v=M!==null?M.array.length:g.array.length/3-1,y=g.count>=65535?Y1:X1,x=new y(Math.ceil(v/3)*6,1),E=x.array;if(M!==null){const _=M.array;d=M.version;for(let S=0,R=0;S<v;S+=3){const b=_[S+0],I=_[S+1],k=_[S+2];E[R++]=b,E[R++]=I,E[R++]=I,E[R++]=k,E[R++]=k,E[R++]=b}}else{d=g.version;for(let _=0,S=0;_<v;_+=3){const R=_+0,b=_+1,I=_+2;E[S++]=R,E[S++]=b,E[S++]=b,E[S++]=I,E[S++]=I,E[S++]=R}}x.version=d;const T=s.get(m);T&&e.remove(T),s.set(m,x)}function f(m){const M=s.get(m);if(M){const g=m.index;g!==null&&M.version<g.version&&h(m)}else h(m);return s.get(m)}function p(){for(const m in r){const M=r[m].deref();M!==void 0&&l(M)}}return{get:u,update:c,getWireframeAttribute:f,dispose:p}}function nb(n,e,t){let i;function r(h){i=h}let s,o;function a(h){s=h.type,o=h.bytesPerElement}function l(h,f){n.drawElements(i,f,s,h*o),t.update(f,i,1)}function u(h,f,p){p!==0&&(n.drawElementsInstanced(i,f,s,h*o,p),t.update(f,i,p))}function c(h,f,p){if(p===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,f,0,s,h,0,p);let M=0;for(let g=0;g<p;g++)M+=f[g];t.update(M,i,1)}this.setMode=r,this.setIndex=a,this.render=l,this.renderInstances=u,this.renderMultiDraw=c}function ib(n){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,o,a){switch(t.calls++,o){case n.TRIANGLES:t.triangles+=a*(s/3);break;case n.LINES:t.lines+=a*(s/2);break;case n.LINE_STRIP:t.lines+=a*(s-1);break;case n.LINE_LOOP:t.lines+=a*s;break;case n.POINTS:t.points+=a*s;break;default:Mt("WebGLInfo: Unknown draw mode:",o);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:i}}function rb(n,e,t){const i=new WeakMap,r=new zt;function s(o,a,l){const u=o.morphTargetInfluences,c=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=c!==void 0?c.length:0;let f=i.get(a);if(f===void 0||f.count!==h){let b=function(){S.dispose(),i.delete(a),a.removeEventListener("dispose",b)};var p=b;f!==void 0&&f.texture.dispose();const m=a.morphAttributes.position!==void 0,M=a.morphAttributes.normal!==void 0,g=a.morphAttributes.color!==void 0,d=a.morphAttributes.position||[],v=a.morphAttributes.normal||[],y=a.morphAttributes.color||[];let x=0;m===!0&&(x=1),M===!0&&(x=2),g===!0&&(x=3);let E=a.attributes.position.count*x,T=1;E>e.maxTextureSize&&(T=Math.ceil(E/e.maxTextureSize),E=e.maxTextureSize);const _=new Float32Array(E*T*4*h),S=new G1(_,E,T,h);S.type=Bi,S.needsUpdate=!0;const R=x*4;for(let I=0;I<h;I++){const k=d[I],X=v[I],U=y[I],q=E*T*4*I;for(let ee=0;ee<k.count;ee++){const Y=ee*R;m===!0&&(r.fromBufferAttribute(k,ee),_[q+Y+0]=r.x,_[q+Y+1]=r.y,_[q+Y+2]=r.z,_[q+Y+3]=0),M===!0&&(r.fromBufferAttribute(X,ee),_[q+Y+4]=r.x,_[q+Y+5]=r.y,_[q+Y+6]=r.z,_[q+Y+7]=0),g===!0&&(r.fromBufferAttribute(U,ee),_[q+Y+8]=r.x,_[q+Y+9]=r.y,_[q+Y+10]=r.z,_[q+Y+11]=U.itemSize===4?r.w:1)}}f={count:h,texture:S,size:new Ee(E,T)},i.set(a,f),a.addEventListener("dispose",b)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",o.morphTexture,t);else{let m=0;for(let g=0;g<u.length;g++)m+=u[g];const M=a.morphTargetsRelative?1:1-m;l.getUniforms().setValue(n,"morphTargetBaseInfluence",M),l.getUniforms().setValue(n,"morphTargetInfluences",u)}l.getUniforms().setValue(n,"morphTargetsTexture",f.texture,t),l.getUniforms().setValue(n,"morphTargetsTextureSize",f.size)}return{update:s}}function sb(n,e,t,i,r){let s=new WeakMap;function o(u){const c=r.render.frame,h=u.geometry,f=e.get(u,h);if(s.get(f)!==c&&(e.update(f),s.set(f,c)),u.isInstancedMesh&&(u.hasEventListener("dispose",l)===!1&&u.addEventListener("dispose",l),s.get(u)!==c&&(t.update(u.instanceMatrix,n.ARRAY_BUFFER),u.instanceColor!==null&&t.update(u.instanceColor,n.ARRAY_BUFFER),s.set(u,c))),u.isSkinnedMesh){const p=u.skeleton;s.get(p)!==c&&(p.update(),s.set(p,c))}return f}function a(){s=new WeakMap}function l(u){const c=u.target;c.removeEventListener("dispose",l),i.releaseStatesOfObject(c),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:o,dispose:a}}const ob={[Um]:"LINEAR_TONE_MAPPING",[Fm]:"REINHARD_TONE_MAPPING",[Om]:"CINEON_TONE_MAPPING",[gh]:"ACES_FILMIC_TONE_MAPPING",[zm]:"AGX_TONE_MAPPING",[Bm]:"NEUTRAL_TONE_MAPPING",[km]:"CUSTOM_TONE_MAPPING"};function ab(n,e,t,i,r,s){const o=new $n(e,t,{type:n,depthBuffer:r,stencilBuffer:s,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let a=null,l=null,u=null;const c=new Rt;c.setAttribute("position",new rt([-1,3,0,-1,-1,0,3,-1,0],3)),c.setAttribute("uv",new rt([0,2,0,0,2,0],2));const h=new ay({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new Ve(c,h),p=new s0(-1,1,1,-1,0,1);let m=null,M=null,g=!1,d,v=null,y=[],x=!1;this.setSize=function(E,T){o.setSize(E,T),a!==null&&a.setSize(E,T),l!==null&&l.setSize(E,T);for(let _=0;_<y.length;_++){const S=y[_];S.setSize&&S.setSize(E,T)}},this.setEffects=function(E){y=E,x=y.length>0&&y[0].isRenderPass===!0;const T=o.width,_=o.height;y.length>0&&a===null&&(a=new $n(T,_,{type:qn,depthBuffer:!1,stencilBuffer:!1}),l=new $n(T,_,{type:qn,depthBuffer:!1,stencilBuffer:!1}));const S=r===!0&&y.some(R=>R.needsDepthTexture===!0);S!==(o.depthTexture!==null)&&(S===!0&&u===null&&(u=new Qo(T,_),s===!0&&(u.format=$r,u.type=Zo)),o.dispose(),o.depthTexture=S?u:null,o.resolveDepthBuffer=S,o.storeMultisampledDepthBuffer=S);for(let R=0;R<y.length;R++){const b=y[R];b.setSize&&b.setSize(T,_),S&&b.needsDepthTexture===!0&&b.setDepthTexture&&b.setDepthTexture(u)}},this.begin=function(E,T){if(g||E.toneMapping===Sr&&y.length===0)return!1;if(v=T,T!==null){const _=T.width,S=T.height;(o.width!==_||o.height!==S)&&this.setSize(_,S)}return x===!1&&E.setRenderTarget(o),d=E.toneMapping,E.toneMapping=Sr,!0},this.hasRenderPass=function(){return x},this.end=function(E,T){E.toneMapping=d,g=!0;let _=o,S=a;for(let R=0;R<y.length;R++){const b=y[R];b.enabled!==!1&&(b.render(E,S,_,T),b.needsSwap!==!1&&(_=S,S=S===a?l:a))}if(m!==E.outputColorSpace||M!==E.toneMapping){m=E.outputColorSpace,M=E.toneMapping,h.defines={},vt.getTransfer(m)===Tt&&(h.defines.SRGB_TRANSFER="");const R=ob[M];R&&(h.defines[R]=""),h.needsUpdate=!0}h.uniforms.tDiffuse.value=_.texture,E.setRenderTarget(v),E.render(f,p),v=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),c.dispose(),h.dispose()}}const my=new Dn,gy=new Qo(1,1),vy=new Z1(1),_y=new G1,xy=new qw,yy=new K1,Tv=[],Av=[],bv=new Float32Array(16),Cv=new Float32Array(9),Rv=new Float32Array(4);function aa(n,e,t){const i=n[0];if(i<=0||i>0)return n;const r=e*t;let s=Tv[r];if(s===void 0&&(s=new Float32Array(r),Tv[r]=s),e!==0){i.toArray(s,0);for(let o=1,a=0;o!==e;++o)a+=t,n[o].toArray(s,a)}return s}function an(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function ln(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function Th(n,e){let t=Av[e];t===void 0&&(t=new Int32Array(e),Av[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function lb(n,e){const t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function ub(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(an(t,e))return;n.uniform2fv(this.addr,e),ln(t,e)}}function cb(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(an(t,e))return;n.uniform3fv(this.addr,e),ln(t,e)}}function hb(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(an(t,e))return;n.uniform4fv(this.addr,e),ln(t,e)}}function fb(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(an(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),ln(t,e)}else{if(an(t,i))return;Rv.set(i),n.uniformMatrix2fv(this.addr,!1,Rv),ln(t,i)}}function db(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(an(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),ln(t,e)}else{if(an(t,i))return;Cv.set(i),n.uniformMatrix3fv(this.addr,!1,Cv),ln(t,i)}}function pb(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(an(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),ln(t,e)}else{if(an(t,i))return;bv.set(i),n.uniformMatrix4fv(this.addr,!1,bv),ln(t,i)}}function mb(n,e){const t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function gb(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(an(t,e))return;n.uniform2iv(this.addr,e),ln(t,e)}}function vb(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(an(t,e))return;n.uniform3iv(this.addr,e),ln(t,e)}}function _b(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(an(t,e))return;n.uniform4iv(this.addr,e),ln(t,e)}}function xb(n,e){const t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function yb(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(an(t,e))return;n.uniform2uiv(this.addr,e),ln(t,e)}}function Mb(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(an(t,e))return;n.uniform3uiv(this.addr,e),ln(t,e)}}function Sb(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(an(t,e))return;n.uniform4uiv(this.addr,e),ln(t,e)}}function Ah(n){return n.version===0&&(n.compareFunction=O1,n.needsUpdate=!0),n}function wb(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r);let s;this.type===n.SAMPLER_2D_SHADOW?s=Ah(gy):s=my,t.setTexture2D(e||s,r)}function Eb(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture3D(e||xy,r)}function Tb(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r);let s;this.type===n.SAMPLER_CUBE_SHADOW?s=Ah(vy):s=yy,t.setTextureCube(e||s,r)}function Ab(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture2DArray(e||_y,r)}function bb(n){switch(n){case 5126:return lb;case 35664:return ub;case 35665:return cb;case 35666:return hb;case 35674:return fb;case 35675:return db;case 35676:return pb;case 5124:case 35670:return mb;case 35667:case 35671:return gb;case 35668:case 35672:return vb;case 35669:case 35673:return _b;case 5125:return xb;case 36294:return yb;case 36295:return Mb;case 36296:return Sb;case 35678:case 36198:case 36298:case 36306:case 35682:return wb;case 35679:case 36299:case 36307:return Eb;case 35680:case 36300:case 36308:case 36293:return Tb;case 36289:case 36303:case 36311:case 36292:return Ab}}function Cb(n,e){n.uniform1fv(this.addr,e)}function Rb(n,e){const t=aa(e,this.size,2);n.uniform2fv(this.addr,t)}function Pb(n,e){const t=aa(e,this.size,3);n.uniform3fv(this.addr,t)}function Lb(n,e){const t=aa(e,this.size,4);n.uniform4fv(this.addr,t)}function Ib(n,e){const t=aa(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function Nb(n,e){const t=aa(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function Db(n,e){const t=aa(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function Ub(n,e){n.uniform1iv(this.addr,e)}function Fb(n,e){n.uniform2iv(this.addr,e)}function Ob(n,e){n.uniform3iv(this.addr,e)}function kb(n,e){n.uniform4iv(this.addr,e)}function zb(n,e){n.uniform1uiv(this.addr,e)}function Bb(n,e){n.uniform2uiv(this.addr,e)}function Hb(n,e){n.uniform3uiv(this.addr,e)}function Gb(n,e){n.uniform4uiv(this.addr,e)}function Vb(n,e,t){const i=this.cache,r=e.length,s=Th(t,r);an(i,s)||(n.uniform1iv(this.addr,s),ln(i,s));let o;this.type===n.SAMPLER_2D_SHADOW?o=Ah(gy):o=my;for(let a=0;a!==r;++a)t.setTexture2D(e[a]||o,s[a])}function Wb(n,e,t){const i=this.cache,r=e.length,s=Th(t,r);an(i,s)||(n.uniform1iv(this.addr,s),ln(i,s));for(let o=0;o!==r;++o)t.setTexture3D(e[o]||xy,s[o])}function Xb(n,e,t){const i=this.cache,r=e.length,s=Th(t,r);an(i,s)||(n.uniform1iv(this.addr,s),ln(i,s));let o;this.type===n.SAMPLER_CUBE_SHADOW?o=Ah(vy):o=yy;for(let a=0;a!==r;++a)t.setTextureCube(e[a]||o,s[a])}function Yb(n,e,t){const i=this.cache,r=e.length,s=Th(t,r);an(i,s)||(n.uniform1iv(this.addr,s),ln(i,s));for(let o=0;o!==r;++o)t.setTexture2DArray(e[o]||_y,s[o])}function qb(n){switch(n){case 5126:return Cb;case 35664:return Rb;case 35665:return Pb;case 35666:return Lb;case 35674:return Ib;case 35675:return Nb;case 35676:return Db;case 5124:case 35670:return Ub;case 35667:case 35671:return Fb;case 35668:case 35672:return Ob;case 35669:case 35673:return kb;case 5125:return zb;case 36294:return Bb;case 36295:return Hb;case 36296:return Gb;case 35678:case 36198:case 36298:case 36306:case 35682:return Vb;case 35679:case 36299:case 36307:return Wb;case 35680:case 36300:case 36308:case 36293:return Xb;case 36289:case 36303:case 36311:case 36292:return Yb}}class $b{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=bb(t.type)}}class Kb{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=qb(t.type)}}class Zb{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){const r=this.seq;for(let s=0,o=r.length;s!==o;++s){const a=r[s];a.setValue(e,t[a.id],i)}}}const Ff=/(\w+)(\])?(\[|\.)?/g;function Pv(n,e){n.seq.push(e),n.map[e.id]=e}function Jb(n,e,t){const i=n.name,r=i.length;for(Ff.lastIndex=0;;){const s=Ff.exec(i),o=Ff.lastIndex;let a=s[1];const l=s[2]==="]",u=s[3];if(l&&(a=a|0),u===void 0||u==="["&&o+2===r){Pv(t,u===void 0?new $b(a,n,e):new Kb(a,n,e));break}else{let h=t.map[a];h===void 0&&(h=new Zb(a),Pv(t,h)),t=h}}}class fc{constructor(e,t){this.seq=[],this.map={};const i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let o=0;o<i;++o){const a=e.getActiveUniform(t,o),l=e.getUniformLocation(t,a.name);Jb(a,l,this)}const r=[],s=[];for(const o of this.seq)o.type===e.SAMPLER_2D_SHADOW||o.type===e.SAMPLER_CUBE_SHADOW||o.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(o):s.push(o);r.length>0&&(this.seq=r.concat(s))}setValue(e,t,i,r){const s=this.map[t];s!==void 0&&s.setValue(e,i,r)}setOptional(e,t,i){const r=t[i];r!==void 0&&this.setValue(e,i,r)}static upload(e,t,i,r){for(let s=0,o=t.length;s!==o;++s){const a=t[s],l=i[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,r)}}static seqWithValue(e,t){const i=[];for(let r=0,s=e.length;r!==s;++r){const o=e[r];o.id in t&&i.push(o)}return i}}function Lv(n,e,t){const i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}const Qb=37297;let jb=0;function e3(n,e){const t=n.split(`
`),i=[],r=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let o=r;o<s;o++){const a=o+1;i.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return i.join(`
`)}const Iv=new st;function t3(n){vt._getMatrix(Iv,vt.workingColorSpace,n);const e=`mat3( ${Iv.elements.map(t=>t.toFixed(4))} )`;switch(vt.getTransfer(n)){case Gc:return[e,"LinearTransferOETF"];case Tt:return[e,"sRGBTransferOETF"];default:return et("WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function Nv(n,e,t){const i=n.getShaderParameter(e,n.COMPILE_STATUS),s=(n.getShaderInfoLog(e)||"").trim();if(i&&s==="")return"";const o=/ERROR: 0:(\d+)/.exec(s);if(o){const a=parseInt(o[1]);return t.toUpperCase()+`

`+s+`

`+e3(n.getShaderSource(e),a)}else return s}function n3(n,e){const t=t3(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}const i3={[Um]:"Linear",[Fm]:"Reinhard",[Om]:"Cineon",[gh]:"ACESFilmic",[zm]:"AgX",[Bm]:"Neutral",[km]:"Custom"};function r3(n,e){const t=i3[e];return t===void 0?(et("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const zu=new C;function s3(){vt.getLuminanceCoefficients(zu);const n=zu.x.toFixed(4),e=zu.y.toFixed(4),t=zu.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function o3(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ba).join(`
`)}function a3(n){const e=[];for(const t in n){const i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function l3(n,e){const t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let r=0;r<i;r++){const s=n.getActiveAttrib(e,r),o=s.name;let a=1;s.type===n.FLOAT_MAT2&&(a=2),s.type===n.FLOAT_MAT3&&(a=3),s.type===n.FLOAT_MAT4&&(a=4),t[o]={type:s.type,location:n.getAttribLocation(e,o),locationSize:a}}return t}function Ba(n){return n!==""}function Dv(n,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Uv(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const u3=/^[ \t]*#include +<([\w\d./]+)>/gm;function Up(n){return n.replace(u3,c3)}function c3(n,e){const t=ct[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Up(t)}const h3=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Fv(n){return n.replace(h3,f3)}function f3(n,e,t,i){let r="";for(let s=parseInt(e);s<parseInt(t);s++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function Ov(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}const d3={[oc]:"SHADOWMAP_TYPE_PCF",[ka]:"SHADOWMAP_TYPE_VSM"};function p3(n){return d3[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const m3={[El]:"ENVMAP_MODE_REFRACTION"};function g3(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":m3[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}const v3={[mh]:"ENVMAP_BLENDING_MULTIPLY",[Tw]:"ENVMAP_BLENDING_MIX",[Aw]:"ENVMAP_BLENDING_ADD"};function _3(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":v3[n.combine]||"ENVMAP_BLENDING_NONE"}function x3(n,e,t,i){const r=n.getContext(),s=t.defines;let o=t.vertexShader,a=t.fragmentShader;const l=p3(t),u=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",c=g3(t),h=_3(t),f=o3(t),p=a3(s),m=r.createProgram();let M,g,d=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(M=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(Ba).join(`
`),M.length>0&&(M+=`
`),g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(Ba).join(`
`),g.length>0&&(g+=`
`)):(M=[Ov(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ba).join(`
`),g=[Ov(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Sr?"#define TONE_MAPPING":"",t.toneMapping!==Sr?ct.tonemapping_pars_fragment:"",t.toneMapping!==Sr?r3("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",ct.colorspace_pars_fragment,n3("linearToOutputTexel",t.outputColorSpace),s3(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Ba).join(`
`)),o=Up(o),o=Dv(o,t),o=Uv(o,t),a=Up(a),a=Dv(a,t),a=Uv(a,t),o=Fv(o),a=Fv(a),t.isRawShaderMaterial!==!0&&(d=`#version 300 es
`,M=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+M,g=["#define varying in",t.glslVersion===Ng?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Ng?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);const v=d+M+o,y=d+g+a,x=Lv(r,r.VERTEX_SHADER,v),E=Lv(r,r.FRAGMENT_SHADER,y);r.attachShader(m,x),r.attachShader(m,E),t.index0AttributeName!==void 0?r.bindAttribLocation(m,0,t.index0AttributeName):t.hasPositionAttribute===!0&&r.bindAttribLocation(m,0,"position"),r.linkProgram(m);function T(b){if(n.debug.checkShaderErrors){const I=r.getProgramInfoLog(m)||"",k=r.getShaderInfoLog(x)||"",X=r.getShaderInfoLog(E)||"",U=I.trim(),q=k.trim(),ee=X.trim();let Y=!0,O=!0;if(r.getProgramParameter(m,r.LINK_STATUS)===!1)if(Y=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(r,m,x,E);else{const N=Nv(r,x,"vertex"),D=Nv(r,E,"fragment");Mt("WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(m,r.VALIDATE_STATUS)+`

Material Name: `+b.name+`
Material Type: `+b.type+`

Program Info Log: `+U+`
`+N+`
`+D)}else U!==""?et("WebGLProgram: Program Info Log:",U):(q===""||ee==="")&&(O=!1);O&&(b.diagnostics={runnable:Y,programLog:U,vertexShader:{log:q,prefix:M},fragmentShader:{log:ee,prefix:g}})}r.deleteShader(x),r.deleteShader(E),_=new fc(r,m),S=l3(r,m)}let _;this.getUniforms=function(){return _===void 0&&T(this),_};let S;this.getAttributes=function(){return S===void 0&&T(this),S};let R=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return R===!1&&(R=r.getProgramParameter(m,Qb)),R},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(m),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=jb++,this.cacheKey=e,this.usedTimes=1,this.program=m,this.vertexShader=x,this.fragmentShader=E,this}let y3=0;class M3{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,i){const r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(i)===!1&&(r.add(i),i.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){const t=this.shaderCache;let i=t.get(e);return i===void 0&&(i=new S3(e),t.set(e,i)),i}}class S3{constructor(e){this.id=y3++,this.code=e,this.usedTimes=0}}function w3(n){return n===Hs||n===zc||n===Bc}function E3(n,e,t,i,r,s){const o=new V1,a=new M3,l=new Set,u=[],c=new Map,h=i.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(_){return l.add(_),_===0?"uv":`uv${_}`}function m(_,S,R,b,I,k){const X=b.fog,U=I.geometry,q=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?b.environment:null,ee=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap,Y=e.get(_.envMap||q,ee),O=f[_.type];let N=i.precision;_.precision!==null&&(N=i.getMaxPrecision(_.precision),N!==_.precision&&et("WebGLProgram.getParameters:",_.precision,"not supported, using",N,"instead."));const D=U.morphAttributes.position||U.morphAttributes.normal||U.morphAttributes.color,G=D!==void 0?D.length:0;let Z=0;U.morphAttributes.position!==void 0&&(Z=1),U.morphAttributes.normal!==void 0&&(Z=2),U.morphAttributes.color!==void 0&&(Z=3);let te,V,fe,Te;if(O){const ye=er[O];te=ye.vertexShader,V=ye.fragmentShader}else{te=_.vertexShader,V=_.fragmentShader;const ye=a.getVertexShaderStage(_),at=a.getFragmentShaderStage(_);a.update(_,ye,at),fe=ye.id,Te=at.id}const ue=n.getRenderTarget(),pe=n.state.buffers.depth.getReversed(),Pe=I.isInstancedMesh===!0,Ke=I.isBatchedMesh===!0,He=!!_.map,ot=!!_.matcap,tt=!!Y,Ze=tt&&Y.isPMREMTexture===!0,wt=!!_.aoMap,Et=!!_.lightMap,Ye=!!_.bumpMap&&_.wireframe===!1,dt=!!_.normalMap,Xt=!!_.displacementMap,ie=!!_.emissiveMap,Ae=!!_.metalnessMap,Be=!!_.roughnessMap,$e=_.anisotropy>0,B=_.clearcoat>0,ut=_.diffuseRoughness>0,qe=_.dispersion>0,Xe=_.retroreflectivity>0,ce=_.iridescence>0,it=_.sheen>0,Ce=_.transmission>0,We=$e&&!!_.anisotropyMap,P=B&&!!_.clearcoatMap,A=B&&!!_.clearcoatNormalMap,J=B&&!!_.clearcoatRoughnessMap,he=ut&&!!_.diffuseRoughnessMap,ae=ce&&!!_.iridescenceMap,Me=ce&&!!_.iridescenceThicknessMap,Se=it&&!!_.sheenColorMap,se=it&&!!_.sheenRoughnessMap,oe=!!_.specularMap,me=!!_.specularColorMap,F=!!_.specularIntensityMap,re=Ce&&!!_.transmissionMap,ne=Ce&&!!_.thicknessMap,be=!!_.gradientMap,_e=!!_.alphaMap,z=_.alphaTest>0,j=!!_.alphaHash,le=!!_.extensions;let K=Sr;_.toneMapped&&(ue===null||ue.isXRRenderTarget===!0)&&(K=n.toneMapping);const ge=Ze?Y.isCompressedCubeTexture?Y.image[0].mipmaps:Y.mipmaps:null,Ue={shaderID:O,shaderType:_.type,shaderName:_.name,vertexShader:te,fragmentShader:V,defines:_.defines,customVertexShaderID:fe,customFragmentShaderID:Te,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:N,batching:Ke,batchingColor:Ke&&I._colorsTexture!==null,instancing:Pe,instancingColor:Pe&&I.instanceColor!==null,instancingMorph:Pe&&I.morphTexture!==null,outputColorSpace:ue===null?n.outputColorSpace:ue.isXRRenderTarget===!0?ue.texture.colorSpace:vt.workingColorSpace,alphaToCoverage:!!_.alphaToCoverage,map:He,matcap:ot,envMap:tt,envMapMode:tt&&Y.mapping,envMapPMREM:Ze,envMapMaxLod:Ze?ge.length-1:null,envMapSize:Ze?ge[0].width:null,aoMap:wt,lightMap:Et,bumpMap:Ye,normalMap:dt,displacementMap:Xt,emissiveMap:ie,normalMapObjectSpace:dt&&_.normalMapType===Rw,normalMapTangentSpace:dt&&_.normalMapType===Jo,packedNormalMap:dt&&_.normalMapType===Jo&&w3(_.normalMap.format),metalnessMap:Ae,roughnessMap:Be,anisotropy:$e,anisotropyMap:We,clearcoat:B,clearcoatMap:P,clearcoatNormalMap:A,clearcoatRoughnessMap:J,diffuseRoughness:ut,diffuseRoughnessMap:he,dispersion:qe,retroreflection:Xe,iridescence:ce,iridescenceMap:ae,iridescenceThicknessMap:Me,sheen:it,sheenColorMap:Se,sheenRoughnessMap:se,specularMap:oe,specularColorMap:me,specularIntensityMap:F,transmission:Ce,transmissionMap:re,thicknessMap:ne,gradientMap:be,opaque:_.transparent===!1&&_.blending===Qa&&_.alphaToCoverage===!1,alphaMap:_e,alphaTest:z,alphaHash:j,combine:_.combine,mapUv:He&&p(_.map.channel),aoMapUv:wt&&p(_.aoMap.channel),lightMapUv:Et&&p(_.lightMap.channel),bumpMapUv:Ye&&p(_.bumpMap.channel),normalMapUv:dt&&p(_.normalMap.channel),displacementMapUv:Xt&&p(_.displacementMap.channel),emissiveMapUv:ie&&p(_.emissiveMap.channel),metalnessMapUv:Ae&&p(_.metalnessMap.channel),roughnessMapUv:Be&&p(_.roughnessMap.channel),anisotropyMapUv:We&&p(_.anisotropyMap.channel),clearcoatMapUv:P&&p(_.clearcoatMap.channel),clearcoatNormalMapUv:A&&p(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:J&&p(_.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:he&&p(_.diffuseRoughnessMap.channel),iridescenceMapUv:ae&&p(_.iridescenceMap.channel),iridescenceThicknessMapUv:Me&&p(_.iridescenceThicknessMap.channel),sheenColorMapUv:Se&&p(_.sheenColorMap.channel),sheenRoughnessMapUv:se&&p(_.sheenRoughnessMap.channel),specularMapUv:oe&&p(_.specularMap.channel),specularColorMapUv:me&&p(_.specularColorMap.channel),specularIntensityMapUv:F&&p(_.specularIntensityMap.channel),transmissionMapUv:re&&p(_.transmissionMap.channel),thicknessMapUv:ne&&p(_.thicknessMap.channel),alphaMapUv:_e&&p(_.alphaMap.channel),vertexTangents:!!U.attributes.tangent&&(dt||$e),vertexNormals:!!U.attributes.normal,vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!U.attributes.color&&U.attributes.color.itemSize===4,pointsUvs:I.isPoints===!0&&!!U.attributes.uv&&(He||_e),fog:!!X,useFog:_.fog===!0,fogExp2:!!X&&X.isFogExp2,flatShading:_.wireframe===!1&&(_.flatShading===!0||U.attributes.normal===void 0&&dt===!1&&(_.isMeshLambertMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isMeshPhysicalMaterial)),sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:pe,skinning:I.isSkinnedMesh===!0,hasPositionAttribute:U.attributes.position!==void 0,morphTargets:U.morphAttributes.position!==void 0,morphNormals:U.morphAttributes.normal!==void 0,morphColors:U.morphAttributes.color!==void 0,morphTargetsCount:G,morphTextureStride:Z,numSunLights:S.sun.length,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numSunLightShadows:S.sunShadowMap.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numLightProbeGrids:k.filter(ye=>ye.texture!==null).length,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:_.dithering,shadowMapEnabled:n.shadowMap.enabled&&R.length>0,shadowMapType:n.shadowMap.type,toneMapping:K,decodeVideoTexture:He&&_.map.isVideoTexture===!0&&vt.getTransfer(_.map.colorSpace)===Tt,decodeVideoTextureEmissive:ie&&_.emissiveMap.isVideoTexture===!0&&vt.getTransfer(_.emissiveMap.colorSpace)===Tt,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===Kt,flipSided:_.side===Nn,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:le&&_.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(le&&_.extensions.multiDraw===!0||Ke)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return Ue.vertexUv1s=l.has(1),Ue.vertexUv2s=l.has(2),Ue.vertexUv3s=l.has(3),l.clear(),Ue}function M(_){const S=[];if(_.shaderID?S.push(_.shaderID):(S.push(_.customVertexShaderID),S.push(_.customFragmentShaderID)),_.defines!==void 0)for(const R in _.defines)S.push(R),S.push(_.defines[R]);return _.isRawShaderMaterial===!1&&(g(S,_),d(S,_),S.push(n.outputColorSpace)),S.push(_.customProgramCacheKey),S.join()}function g(_,S){_.push(S.precision),_.push(S.outputColorSpace),_.push(S.envMapMode),_.push(S.envMapPMREM),_.push(S.envMapMaxLod),_.push(S.envMapSize),_.push(S.mapUv),_.push(S.alphaMapUv),_.push(S.lightMapUv),_.push(S.aoMapUv),_.push(S.bumpMapUv),_.push(S.normalMapUv),_.push(S.displacementMapUv),_.push(S.emissiveMapUv),_.push(S.metalnessMapUv),_.push(S.roughnessMapUv),_.push(S.anisotropyMapUv),_.push(S.clearcoatMapUv),_.push(S.clearcoatNormalMapUv),_.push(S.clearcoatRoughnessMapUv),_.push(S.diffuseRoughnessMapUv),_.push(S.iridescenceMapUv),_.push(S.iridescenceThicknessMapUv),_.push(S.sheenColorMapUv),_.push(S.sheenRoughnessMapUv),_.push(S.specularMapUv),_.push(S.specularColorMapUv),_.push(S.specularIntensityMapUv),_.push(S.transmissionMapUv),_.push(S.thicknessMapUv),_.push(S.combine),_.push(S.fogExp2),_.push(S.sizeAttenuation),_.push(S.morphTargetsCount),_.push(S.numSunLights),_.push(S.numDirLights),_.push(S.numPointLights),_.push(S.numSpotLights),_.push(S.numSpotLightMaps),_.push(S.numHemiLights),_.push(S.numRectAreaLights),_.push(S.numSunLightShadows),_.push(S.numDirLightShadows),_.push(S.numPointLightShadows),_.push(S.numSpotLightShadows),_.push(S.numSpotLightShadowsWithMaps),_.push(S.numLightProbes),_.push(S.numLightProbeGrids),_.push(S.shadowMapType),_.push(S.toneMapping),_.push(S.numClippingPlanes),_.push(S.numClipIntersection),_.push(S.depthPacking)}function d(_,S){o.disableAll(),S.instancing&&o.enable(0),S.instancingColor&&o.enable(1),S.instancingMorph&&o.enable(2),S.matcap&&o.enable(3),S.envMap&&o.enable(4),S.normalMapObjectSpace&&o.enable(5),S.normalMapTangentSpace&&o.enable(6),S.clearcoat&&o.enable(7),S.iridescence&&o.enable(8),S.alphaTest&&o.enable(9),S.vertexColors&&o.enable(10),S.vertexAlphas&&o.enable(11),S.vertexUv1s&&o.enable(12),S.vertexUv2s&&o.enable(13),S.vertexUv3s&&o.enable(14),S.vertexTangents&&o.enable(15),S.anisotropy&&o.enable(16),S.alphaHash&&o.enable(17),S.batching&&o.enable(18),S.dispersion&&o.enable(19),S.retroreflection&&o.enable(24),S.diffuseRoughness&&o.enable(25),S.batchingColor&&o.enable(20),S.gradientMap&&o.enable(21),S.packedNormalMap&&o.enable(22),S.vertexNormals&&o.enable(23),_.push(o.mask),o.disableAll(),S.fog&&o.enable(0),S.useFog&&o.enable(1),S.flatShading&&o.enable(2),S.logarithmicDepthBuffer&&o.enable(3),S.reversedDepthBuffer&&o.enable(4),S.skinning&&o.enable(5),S.morphTargets&&o.enable(6),S.morphNormals&&o.enable(7),S.morphColors&&o.enable(8),S.premultipliedAlpha&&o.enable(9),S.shadowMapEnabled&&o.enable(10),S.doubleSided&&o.enable(11),S.flipSided&&o.enable(12),S.useDepthPacking&&o.enable(13),S.dithering&&o.enable(14),S.transmission&&o.enable(15),S.sheen&&o.enable(16),S.opaque&&o.enable(17),S.pointsUvs&&o.enable(18),S.decodeVideoTexture&&o.enable(19),S.decodeVideoTextureEmissive&&o.enable(20),S.alphaToCoverage&&o.enable(21),S.numLightProbeGrids>0&&o.enable(22),S.hasPositionAttribute&&o.enable(23),_.push(o.mask)}function v(_){const S=f[_.type];let R;if(S){const b=er[S];R=Dl.clone(b.uniforms)}else R=_.uniforms;return R}function y(_,S){let R=c.get(S);return R!==void 0?++R.usedTimes:(R=new x3(n,S,_,r),u.push(R),c.set(S,R)),R}function x(_){if(--_.usedTimes===0){const S=u.indexOf(_);u[S]=u[u.length-1],u.pop(),c.delete(_.cacheKey),_.destroy()}}function E(_){a.remove(_)}function T(){a.dispose()}return{getParameters:m,getProgramCacheKey:M,getUniforms:v,acquireProgram:y,releaseProgram:x,releaseShaderCache:E,programs:u,dispose:T}}function T3(){let n=new WeakMap;function e(o){return n.has(o)}function t(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function r(o,a,l){n.get(o)[a]=l}function s(){n=new WeakMap}return{has:e,get:t,remove:i,update:r,dispose:s}}function A3(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.materialVariant!==e.materialVariant?n.materialVariant-e.materialVariant:n.z!==e.z?n.z-e.z:n.id-e.id}function kv(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function zv(){const n=[];let e=0;const t=[],i=[],r=[];function s(){e=0,t.length=0,i.length=0,r.length=0}function o(f){let p=0;return f.isInstancedMesh&&(p+=2),f.isSkinnedMesh&&(p+=1),p}function a(f,p,m,M,g,d){let v=n[e];return v===void 0?(v={id:f.id,object:f,geometry:p,material:m,materialVariant:o(f),groupOrder:M,renderOrder:f.renderOrder,z:g,group:d},n[e]=v):(v.id=f.id,v.object=f,v.geometry=p,v.material=m,v.materialVariant=o(f),v.groupOrder=M,v.renderOrder=f.renderOrder,v.z=g,v.group=d),e++,v}function l(f,p,m,M,g,d,v){v.reversedDepth===!0&&(g=-g);const y=a(f,p,m,M,g,d);m.transmission>0?i.push(y):m.transparent===!0?r.push(y):t.push(y)}function u(f,p,m,M,g,d){const v=a(f,p,m,M,g,d);m.transmission>0?i.unshift(v):m.transparent===!0?r.unshift(v):t.unshift(v)}function c(f,p){t.length>1&&t.sort(f||A3),i.length>1&&i.sort(p||kv),r.length>1&&r.sort(p||kv)}function h(){for(let f=e,p=n.length;f<p;f++){const m=n[f];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:t,transmissive:i,transparent:r,init:s,push:l,unshift:u,finish:h,sort:c}}function b3(){let n=new WeakMap;function e(i,r){const s=n.get(i);let o;return s===void 0?(o=new zv,n.set(i,[o])):r>=s.length?(o=new zv,s.push(o)):o=s[r],o}function t(){n=new WeakMap}return{get:e,dispose:t}}function C3(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new C,color:new De};break;case"SpotLight":t={position:new C,direction:new C,color:new De,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new C,color:new De,distance:0,decay:0};break;case"HemisphereLight":t={direction:new C,skyColor:new De,groundColor:new De};break;case"RectAreaLight":t={color:new De,position:new C,halfWidth:new C,halfHeight:new C};break}return n[e.id]=t,t}}}function R3(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ee};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ee};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ee,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}let P3=0;function L3(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function I3(n){const e=new C3,t=R3(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let u=0;u<9;u++)i.probe.push(new C);const r=new C,s=new ft,o=new ft;function a(u){let c=0,h=0,f=0;for(let k=0;k<9;k++)i.probe[k].set(0,0,0);let p=0,m=0,M=0,g=0,d=0,v=0,y=0,x=0,E=0,T=0,_=0,S=0,R=0,b=0;u.sort(L3);for(let k=0,X=u.length;k<X;k++){const U=u[k],q=U.color,ee=U.intensity,Y=U.distance;let O=null;if(U.shadow&&U.shadow.map&&(U.shadow.map.texture.format===Hs?O=U.shadow.map.texture:O=U.shadow.map.depthTexture||U.shadow.map.texture),U.isAmbientLight)c+=q.r*ee,h+=q.g*ee,f+=q.b*ee;else if(U.isLightProbe){for(let N=0;N<9;N++)i.probe[N].addScaledVector(U.sh.coefficients[N],ee);b++}else if(U.isSunLight){const N=e.get(U);if(N.color.copy(U.color).multiplyScalar(U.intensity),U.castShadow){const D=U.shadow,G=t.get(U);G.shadowIntensity=D.intensity,G.shadowBias=D.bias,G.shadowNormalBias=D.normalBias,G.shadowRadius=D.radius,G.shadowMapSize.copy(D.mapSize).multiply(D.getFrameExtents()),i.sunShadow[m]=G,i.sunShadowMap[m]=O;const Z=D.getViewportCount();for(let te=0;te<Z;te++)i.sunShadowMatrix[M+te]=D.getMatrix(te),i.sunShadowCascade[M+te]=D._cascadeData[te];M+=Z,m++}i.sun[p]=N,p++}else if(U.isDirectionalLight){const N=e.get(U);if(N.color.copy(U.color).multiplyScalar(U.intensity),U.castShadow){const D=U.shadow,G=t.get(U);G.shadowIntensity=D.intensity,G.shadowBias=D.bias,G.shadowNormalBias=D.normalBias,G.shadowRadius=D.radius,G.shadowMapSize=D.mapSize,i.directionalShadow[g]=G,i.directionalShadowMap[g]=O,i.directionalShadowMatrix[g]=U.shadow.matrix,E++}i.directional[g]=N,g++}else if(U.isSpotLight){const N=e.get(U);N.position.setFromMatrixPosition(U.matrixWorld),N.color.copy(q).multiplyScalar(ee),N.distance=Y,N.coneCos=Math.cos(U.angle),N.penumbraCos=Math.cos(U.angle*(1-U.penumbra)),N.decay=U.decay,i.spot[v]=N;const D=U.shadow;if(U.map&&(i.spotLightMap[S]=U.map,S++,D.updateMatrices(U),U.castShadow&&R++),i.spotLightMatrix[v]=D.matrix,U.castShadow){const G=t.get(U);G.shadowIntensity=D.intensity,G.shadowBias=D.bias,G.shadowNormalBias=D.normalBias,G.shadowRadius=D.radius,G.shadowMapSize=D.mapSize,i.spotShadow[v]=G,i.spotShadowMap[v]=O,_++}v++}else if(U.isRectAreaLight){const N=e.get(U);N.color.copy(q).multiplyScalar(ee),N.halfWidth.set(U.width*.5,0,0),N.halfHeight.set(0,U.height*.5,0),i.rectArea[y]=N,y++}else if(U.isPointLight){const N=e.get(U);if(N.color.copy(U.color).multiplyScalar(U.intensity),N.distance=U.distance,N.decay=U.decay,U.castShadow){const D=U.shadow,G=t.get(U);G.shadowIntensity=D.intensity,G.shadowBias=D.bias,G.shadowNormalBias=D.normalBias,G.shadowRadius=D.radius,G.shadowMapSize=D.mapSize,G.shadowCameraNear=D.camera.near,G.shadowCameraFar=D.camera.far,i.pointShadow[d]=G,i.pointShadowMap[d]=O,i.pointShadowMatrix[d]=U.shadow.matrix,T++}i.point[d]=N,d++}else if(U.isHemisphereLight){const N=e.get(U);N.skyColor.copy(U.color).multiplyScalar(ee),N.groundColor.copy(U.groundColor).multiplyScalar(ee),i.hemi[x]=N,x++}}y>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Ne.LTC_FLOAT_1,i.rectAreaLTC2=Ne.LTC_FLOAT_2):(i.rectAreaLTC1=Ne.LTC_HALF_1,i.rectAreaLTC2=Ne.LTC_HALF_2)),i.ambient[0]=c,i.ambient[1]=h,i.ambient[2]=f;const I=i.hash;(I.sunLength!==p||I.directionalLength!==g||I.pointLength!==d||I.spotLength!==v||I.rectAreaLength!==y||I.hemiLength!==x||I.numSunShadows!==m||I.numDirectionalShadows!==E||I.numPointShadows!==T||I.numSpotShadows!==_||I.numSpotMaps!==S||I.numLightProbes!==b)&&(i.sun.length=p,i.directional.length=g,i.spot.length=v,i.rectArea.length=y,i.point.length=d,i.hemi.length=x,i.sunShadow.length=m,i.sunShadowMap.length=m,i.sunShadowMatrix.length=M,i.sunShadowCascade.length=M,i.directionalShadow.length=E,i.directionalShadowMap.length=E,i.directionalShadowMatrix.length=E,i.pointShadow.length=T,i.pointShadowMap.length=T,i.pointShadowMatrix.length=T,i.spotShadow.length=_,i.spotShadowMap.length=_,i.spotLightMatrix.length=_+S-R,i.spotLightMap.length=S,i.numSpotLightShadowsWithMaps=R,i.numLightProbes=b,I.sunLength=p,I.directionalLength=g,I.pointLength=d,I.spotLength=v,I.rectAreaLength=y,I.hemiLength=x,I.numSunShadows=m,I.numDirectionalShadows=E,I.numPointShadows=T,I.numSpotShadows=_,I.numSpotMaps=S,I.numLightProbes=b,i.version=P3++)}function l(u,c){let h=0,f=0,p=0,m=0,M=0,g=0;const d=c.matrixWorldInverse;for(let v=0,y=u.length;v<y;v++){const x=u[v];if(x.isSunLight){const E=i.sun[h];E.direction.setFromMatrixPosition(x.matrixWorld),E.direction.transformDirection(d),h++}else if(x.isDirectionalLight){const E=i.directional[f];E.direction.setFromMatrixPosition(x.matrixWorld),r.setFromMatrixPosition(x.target.matrixWorld),E.direction.sub(r),E.direction.transformDirection(d),f++}else if(x.isSpotLight){const E=i.spot[m];E.position.setFromMatrixPosition(x.matrixWorld),E.position.applyMatrix4(d),E.direction.setFromMatrixPosition(x.matrixWorld),r.setFromMatrixPosition(x.target.matrixWorld),E.direction.sub(r),E.direction.transformDirection(d),m++}else if(x.isRectAreaLight){const E=i.rectArea[M];E.position.setFromMatrixPosition(x.matrixWorld),E.position.applyMatrix4(d),o.identity(),s.copy(x.matrixWorld),s.premultiply(d),o.extractRotation(s),E.halfWidth.set(x.width*.5,0,0),E.halfHeight.set(0,x.height*.5,0),E.halfWidth.applyMatrix4(o),E.halfHeight.applyMatrix4(o),M++}else if(x.isPointLight){const E=i.point[p];E.position.setFromMatrixPosition(x.matrixWorld),E.position.applyMatrix4(d),p++}else if(x.isHemisphereLight){const E=i.hemi[g];E.direction.setFromMatrixPosition(x.matrixWorld),E.direction.transformDirection(d),g++}}}return{setup:a,setupView:l,state:i}}function Bv(n){const e=new I3(n),t=[],i=[],r=[];function s(h){c.camera=h,t.length=0,i.length=0,r.length=0}function o(h){h.isLightProbeGrid?r.push(h):t.push(h)}function a(h){i.push(h)}function l(){e.setup(t),r.sort((h,f)=>h.priority-f.priority||h.id-f.id)}function u(h){e.setupView(t,h)}const c={lightsArray:t,shadowsArray:i,lightProbeGridArray:r,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:s,state:c,setupLights:l,setupLightsView:u,pushLight:o,pushShadow:a}}function N3(n){let e=new WeakMap;function t(r,s=0){const o=e.get(r);let a;return o===void 0?(a=new Bv(n),e.set(r,[a])):s>=o.length?(a=new Bv(n),o.push(a)):a=o[s],a}function i(){e=new WeakMap}return{get:t,dispose:i}}const D3=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,U3=`uniform sampler2D shadow_pass;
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
}`,F3=[new C(1,0,0),new C(-1,0,0),new C(0,1,0),new C(0,-1,0),new C(0,0,1),new C(0,0,-1)],O3=[new C(0,-1,0),new C(0,-1,0),new C(0,0,1),new C(0,0,-1),new C(0,-1,0),new C(0,-1,0)],Hv=new ft,Ra=new C,Of=new C;function k3(n,e,t){let i=new Rl;const r=new Ee,s=new Ee,o=new zt,a=new ZE,l=new JE,u={},c=t.maxTextureSize,h={[Bs]:Nn,[Nn]:Bs,[Kt]:Kt},f=new Xn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ee},radius:{value:4}},vertexShader:D3,fragmentShader:U3}),p=f.clone();p.defines.HORIZONTAL_PASS=1;const m=new Rt;m.setAttribute("position",new Ct(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const M=new Ve(m,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=oc;let d=this.type;this.render=function(T,_,S){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||T.length===0)return;this.type===T1&&(et("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=oc);const R=n.getRenderTarget(),b=n.getActiveCubeFace(),I=n.getActiveMipmapLevel(),k=n.state;k.setBlending(Is),k.buffers.depth.getReversed()===!0?k.buffers.color.setClear(0,0,0,0):k.buffers.color.setClear(1,1,1,1),k.buffers.depth.setTest(!0),k.setScissorTest(!1);const X=d!==this.type;X&&_.traverse(function(U){U.material&&(Array.isArray(U.material)?U.material.forEach(q=>q.needsUpdate=!0):U.material.needsUpdate=!0)});for(let U=0,q=T.length;U<q;U++){const ee=T[U],Y=ee.shadow;if(Y===void 0){et("WebGLShadowMap:",ee,"has no shadow.");continue}if(Y.autoUpdate===!1&&Y.needsUpdate===!1)continue;r.copy(Y.mapSize);const O=Y.getFrameExtents();r.multiply(O),s.copy(Y.mapSize),(r.x>c||r.y>c)&&(r.x>c&&(s.x=Math.floor(c/O.x),r.x=s.x*O.x,Y.mapSize.x=s.x),r.y>c&&(s.y=Math.floor(c/O.y),r.y=s.y*O.y,Y.mapSize.y=s.y));const N=n.state.buffers.depth.getReversed();if(Y.camera._reversedDepth=N,Y.map===null||X===!0){if(Y.map!==null&&(Y.map.depthTexture!==null&&(Y.map.depthTexture.dispose(),Y.map.depthTexture=null),Y.map.dispose()),this.type===ka){if(ee.isPointLight){et("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}Y.map=new $n(r.x,r.y,{format:Hs,type:qn,minFilter:Ln,magFilter:Ln,generateMipmaps:!1}),Y.map.texture.name=ee.name+".shadowMap",Y.map.depthTexture=new Qo(r.x,r.y,Bi),Y.map.depthTexture.name=ee.name+".shadowMapDepth",Y.map.depthTexture.format=os,Y.map.depthTexture.compareFunction=null,Y.map.depthTexture.minFilter=vn,Y.map.depthTexture.magFilter=vn}else ee.isPointLight?(Y.map=new o0(r.x),Y.map.depthTexture=new Z1(r.x,or)):(Y.map=new $n(r.x,r.y),Y.map.depthTexture=new Qo(r.x,r.y,or)),Y.map.depthTexture.name=ee.name+".shadowMap",Y.map.depthTexture.format=os,this.type===oc?(Y.map.depthTexture.compareFunction=N?F1:U1,Y.map.depthTexture.minFilter=Ln,Y.map.depthTexture.magFilter=Ln):(Y.map.depthTexture.compareFunction=null,Y.map.depthTexture.minFilter=vn,Y.map.depthTexture.magFilter=vn);Y.camera.updateProjectionMatrix()}Y.map.isWebGLCubeRenderTarget!==!0&&(Y.map.width!==r.x||Y.map.height!==r.y)&&Y.map.setSize(r.x,r.y);const D=Y.map.isWebGLCubeRenderTarget?6:Y.getViewportCount();ee.isPointLight!==!0&&Y.updateMatrices(ee,S);const G=Y.camera.layers.mask&4294967294?Y.camera.layers:S.layers;for(let Z=0;Z<D;Z++){const te=Y.getCamera(Z);if(ee.isPointLight){const V=Y.camera,fe=Y.matrix,Te=ee.distance||V.far;Te!==V.far&&(V.far=Te,V.updateProjectionMatrix()),Ra.setFromMatrixPosition(ee.matrixWorld),V.position.copy(Ra),Of.copy(V.position),Of.add(F3[Z]),V.up.copy(O3[Z]),V.lookAt(Of),V.updateMatrixWorld(),fe.makeTranslation(-Ra.x,-Ra.y,-Ra.z),Hv.multiplyMatrices(V.projectionMatrix,V.matrixWorldInverse),Y._frustum.setFromProjectionMatrix(Hv,V.coordinateSystem,V.reversedDepth)}if(Y.map.isWebGLCubeRenderTarget)n.setRenderTarget(Y.map,Z),n.clear();else{Z===0&&(n.setRenderTarget(Y.map),n.clear());const V=Y.getViewport(Z);o.set(s.x*V.x,s.y*V.y,s.x*V.z,s.y*V.w),k.viewport(o)}i=Y.getFrustum(Z),x(_,S,te,ee,G,this.type)}Y.isPointLightShadow!==!0&&this.type===ka&&v(Y,S),Y.needsUpdate=!1}d=this.type,g.needsUpdate=!1,n.setRenderTarget(R,b,I)};function v(T,_){const S=e.update(M);f.defines.VSM_SAMPLES!==T.blurSamples&&(f.defines.VSM_SAMPLES=T.blurSamples,p.defines.VSM_SAMPLES=T.blurSamples,f.needsUpdate=!0,p.needsUpdate=!0),T.mapPass===null?T.mapPass=new $n(r.x,r.y,{format:Hs,type:qn}):(T.mapPass.width!==T.map.width||T.mapPass.height!==T.map.height)&&T.mapPass.setSize(T.map.width,T.map.height),f.uniforms.shadow_pass.value=T.map.depthTexture,f.uniforms.resolution.value.set(T.map.width,T.map.height),f.uniforms.radius.value=T.radius,n.setRenderTarget(T.mapPass),n.clear(),n.renderBufferDirect(_,null,S,f,M,null),p.uniforms.shadow_pass.value=T.mapPass.texture,p.uniforms.resolution.value.set(T.map.width,T.map.height),p.uniforms.radius.value=T.radius,n.setRenderTarget(T.map),n.clear(),n.renderBufferDirect(_,null,S,p,M,null)}function y(T,_,S,R){let b=null;const I=S.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(I!==void 0)b=I;else if(b=S.isPointLight===!0?l:a,n.localClippingEnabled&&_.clipShadows===!0&&Array.isArray(_.clippingPlanes)&&_.clippingPlanes.length!==0||_.displacementMap&&_.displacementScale!==0||_.alphaMap&&_.alphaTest>0||_.map&&_.alphaTest>0||_.alphaToCoverage===!0){const k=b.uuid,X=_.uuid;let U=u[k];U===void 0&&(U={},u[k]=U);let q=U[X];q===void 0&&(q=b.clone(),U[X]=q,_.addEventListener("dispose",E)),b=q}if(b.visible=_.visible,b.wireframe=_.wireframe,R===ka?b.side=_.shadowSide!==null?_.shadowSide:_.side:b.side=_.shadowSide!==null?_.shadowSide:h[_.side],b.alphaMap=_.alphaMap,b.alphaTest=_.alphaToCoverage===!0?.5:_.alphaTest,b.map=_.map,b.clipShadows=_.clipShadows,b.clippingPlanes=_.clippingPlanes,b.clipIntersection=_.clipIntersection,b.displacementMap=_.displacementMap,b.displacementScale=_.displacementScale,b.displacementBias=_.displacementBias,b.wireframeLinewidth=_.wireframeLinewidth,b.linewidth=_.linewidth,S.isPointLight===!0&&b.isMeshDistanceMaterial===!0){const k=n.properties.get(b);k.light=S}return b}function x(T,_,S,R,b,I){if(T.visible===!1)return;if(T.layers.test(b)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&I===ka)&&(!T.frustumCulled||T.intersectsFrustum(i))){T.modelViewMatrix.multiplyMatrices(S.matrixWorldInverse,T.matrixWorld);const U=e.update(T),q=T.material;if(Array.isArray(q)){const ee=U.groups;for(let Y=0,O=ee.length;Y<O;Y++){const N=ee[Y],D=q[N.materialIndex];if(D&&D.visible){const G=y(T,D,R,I);T.onBeforeShadow(n,T,_,S,U,G,N),n.renderBufferDirect(S,null,U,G,T,N),T.onAfterShadow(n,T,_,S,U,G,N)}}}else if(q.visible){const ee=y(T,q,R,I);T.onBeforeShadow(n,T,_,S,U,ee,null),n.renderBufferDirect(S,null,U,ee,T,null),T.onAfterShadow(n,T,_,S,U,ee,null)}}const X=T.children;for(let U=0,q=X.length;U<q;U++)x(X[U],_,S,R,b,I)}function E(T){T.target.removeEventListener("dispose",E);for(const S in u){const R=u[S],b=T.target.uuid;b in R&&(R[b].dispose(),delete R[b])}}}function z3(n,e){function t(){let F=!1;const re=new zt;let ne=null;const be=new zt(0,0,0,0);return{setMask:function(_e){ne!==_e&&!F&&(n.colorMask(_e,_e,_e,_e),ne=_e)},setLocked:function(_e){F=_e},setClear:function(_e,z,j,le,K){K===!0&&(_e*=le,z*=le,j*=le),re.set(_e,z,j,le),be.equals(re)===!1&&(n.clearColor(_e,z,j,le),be.copy(re))},reset:function(){F=!1,ne=null,be.set(-1,0,0,0)}}}function i(){let F=!1,re=!1,ne=null,be=null,_e=null;return{setReversed:function(z){if(re!==z){const j=e.get("EXT_clip_control");z?j.clipControlEXT(j.LOWER_LEFT_EXT,j.ZERO_TO_ONE_EXT):j.clipControlEXT(j.LOWER_LEFT_EXT,j.NEGATIVE_ONE_TO_ONE_EXT),re=z;const le=_e;_e=null,this.setClear(le)}},getReversed:function(){return re},setTest:function(z){z?pe(n.DEPTH_TEST):Pe(n.DEPTH_TEST)},setMask:function(z){ne!==z&&!F&&(n.depthMask(z),ne=z)},setFunc:function(z){if(re&&(z=zw[z]),be!==z){switch(z){case Wd:n.depthFunc(n.NEVER);break;case Xd:n.depthFunc(n.ALWAYS);break;case Yd:n.depthFunc(n.LESS);break;case wl:n.depthFunc(n.LEQUAL);break;case qd:n.depthFunc(n.EQUAL);break;case $d:n.depthFunc(n.GEQUAL);break;case Kd:n.depthFunc(n.GREATER);break;case Zd:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}be=z}},setLocked:function(z){F=z},setClear:function(z){_e!==z&&(_e=z,re&&(z=1-z),n.clearDepth(z))},reset:function(){F=!1,ne=null,be=null,_e=null,re=!1}}}function r(){let F=!1,re=null,ne=null,be=null,_e=null,z=null,j=null,le=null,K=null;return{setTest:function(ge){F||(ge?pe(n.STENCIL_TEST):Pe(n.STENCIL_TEST))},setMask:function(ge){re!==ge&&!F&&(n.stencilMask(ge),re=ge)},setFunc:function(ge,Ue,ye){(ne!==ge||be!==Ue||_e!==ye)&&(n.stencilFunc(ge,Ue,ye),ne=ge,be=Ue,_e=ye)},setOp:function(ge,Ue,ye){(z!==ge||j!==Ue||le!==ye)&&(n.stencilOp(ge,Ue,ye),z=ge,j=Ue,le=ye)},setLocked:function(ge){F=ge},setClear:function(ge){K!==ge&&(n.clearStencil(ge),K=ge)},reset:function(){F=!1,re=null,ne=null,be=null,_e=null,z=null,j=null,le=null,K=null}}}const s=new t,o=new i,a=new r;let l={};const u=new WeakMap;let c={},h={},f={},p=new WeakMap,m=[],M=null,g=!1,d=null,v=null,y=null,x=null,E=null,T=null,_=null,S=new De(0,0,0),R=0,b=!1,I=null,k=null,X=null,U=null,q=null;const ee=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let Y=!1,O=0;const N=n.getParameter(n.VERSION);N.indexOf("WebGL")!==-1?(O=parseFloat(/^WebGL (\d)/.exec(N)[1]),Y=O>=1):N.indexOf("OpenGL ES")!==-1&&(O=parseFloat(/^OpenGL ES (\d)/.exec(N)[1]),Y=O>=2);let D=null,G={};const Z=n.getParameter(n.SCISSOR_BOX),te=n.getParameter(n.VIEWPORT),V=new zt().fromArray(Z),fe=new zt().fromArray(te);function Te(F,re,ne,be){const _e=new Uint8Array(4),z=n.createTexture();n.bindTexture(F,z),n.texParameteri(F,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(F,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let j=0;j<ne;j++)F===n.TEXTURE_3D||F===n.TEXTURE_2D_ARRAY?n.texImage3D(re,0,n.RGBA,1,1,be,0,n.RGBA,n.UNSIGNED_BYTE,_e):n.texImage2D(re+j,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,_e);return z}const ue={};ue[n.TEXTURE_2D]=Te(n.TEXTURE_2D,n.TEXTURE_2D,1),ue[n.TEXTURE_CUBE_MAP]=Te(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),ue[n.TEXTURE_2D_ARRAY]=Te(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),ue[n.TEXTURE_3D]=Te(n.TEXTURE_3D,n.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),a.setClear(0),pe(n.DEPTH_TEST),o.setFunc(wl),Ye(!1),dt(Pg),pe(n.CULL_FACE),wt(Is);function pe(F){c[F]!==!0&&(n.enable(F),c[F]=!0)}function Pe(F){c[F]!==!1&&(n.disable(F),c[F]=!1)}function Ke(F,re){return f[F]!==re?(n.bindFramebuffer(F,re),f[F]=re,F===n.DRAW_FRAMEBUFFER&&(f[n.FRAMEBUFFER]=re),F===n.FRAMEBUFFER&&(f[n.DRAW_FRAMEBUFFER]=re),!0):!1}function He(F,re){let ne=m,be=!1;if(F){ne=p.get(re),ne===void 0&&(ne=[],p.set(re,ne));const _e=F.textures;if(ne.length!==_e.length||ne[0]!==n.COLOR_ATTACHMENT0){for(let z=0,j=_e.length;z<j;z++)ne[z]=n.COLOR_ATTACHMENT0+z;ne.length=_e.length,be=!0}}else ne[0]!==n.BACK&&(ne[0]=n.BACK,be=!0);be&&n.drawBuffers(ne)}function ot(F){return M!==F?(n.useProgram(F),M=F,!0):!1}const tt={[So]:n.FUNC_ADD,[lw]:n.FUNC_SUBTRACT,[uw]:n.FUNC_REVERSE_SUBTRACT};tt[cw]=n.MIN,tt[hw]=n.MAX;const Ze={[fw]:n.ZERO,[dw]:n.ONE,[pw]:n.SRC_COLOR,[A1]:n.SRC_ALPHA,[yw]:n.SRC_ALPHA_SATURATE,[_w]:n.DST_COLOR,[gw]:n.DST_ALPHA,[mw]:n.ONE_MINUS_SRC_COLOR,[b1]:n.ONE_MINUS_SRC_ALPHA,[xw]:n.ONE_MINUS_DST_COLOR,[vw]:n.ONE_MINUS_DST_ALPHA,[Mw]:n.CONSTANT_COLOR,[Sw]:n.ONE_MINUS_CONSTANT_COLOR,[ww]:n.CONSTANT_ALPHA,[Ew]:n.ONE_MINUS_CONSTANT_ALPHA};function wt(F,re,ne,be,_e,z,j,le,K,ge){if(F===Is){g===!0&&(Pe(n.BLEND),g=!1);return}if(g===!1&&(pe(n.BLEND),g=!0),F!==aw){if(F!==d||ge!==b){if((v!==So||E!==So)&&(n.blendEquation(n.FUNC_ADD),v=So,E=So),ge)switch(F){case Qa:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Sl:n.blendFunc(n.ONE,n.ONE);break;case Lg:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Ig:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:Mt("WebGLState: Invalid blending: ",F);break}else switch(F){case Qa:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Sl:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case Lg:Mt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Ig:Mt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Mt("WebGLState: Invalid blending: ",F);break}y=null,x=null,T=null,_=null,S.set(0,0,0),R=0,d=F,b=ge}return}_e=_e||re,z=z||ne,j=j||be,(re!==v||_e!==E)&&(n.blendEquationSeparate(tt[re],tt[_e]),v=re,E=_e),(ne!==y||be!==x||z!==T||j!==_)&&(n.blendFuncSeparate(Ze[ne],Ze[be],Ze[z],Ze[j]),y=ne,x=be,T=z,_=j),(le.equals(S)===!1||K!==R)&&(n.blendColor(le.r,le.g,le.b,K),S.copy(le),R=K),d=F,b=!1}function Et(F,re){F.side===Kt?Pe(n.CULL_FACE):pe(n.CULL_FACE);let ne=F.side===Nn;re&&(ne=!ne),Ye(ne),F.blending===Qa&&F.transparent===!1?wt(Is):wt(F.blending,F.blendEquation,F.blendSrc,F.blendDst,F.blendEquationAlpha,F.blendSrcAlpha,F.blendDstAlpha,F.blendColor,F.blendAlpha,F.premultipliedAlpha),o.setFunc(F.depthFunc),o.setTest(F.depthTest),o.setMask(F.depthWrite),s.setMask(F.colorWrite);const be=F.stencilWrite;a.setTest(be),be&&(a.setMask(F.stencilWriteMask),a.setFunc(F.stencilFunc,F.stencilRef,F.stencilFuncMask),a.setOp(F.stencilFail,F.stencilZFail,F.stencilZPass)),ie(F.polygonOffset,F.polygonOffsetFactor,F.polygonOffsetUnits),F.alphaToCoverage===!0?pe(n.SAMPLE_ALPHA_TO_COVERAGE):Pe(n.SAMPLE_ALPHA_TO_COVERAGE)}function Ye(F){I!==F&&(F?n.frontFace(n.CW):n.frontFace(n.CCW),I=F)}function dt(F){F!==sw?(pe(n.CULL_FACE),F!==k&&(F===Pg?n.cullFace(n.BACK):F===ow?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Pe(n.CULL_FACE),k=F}function Xt(F){F!==X&&(Y&&n.lineWidth(F),X=F)}function ie(F,re,ne){F?(pe(n.POLYGON_OFFSET_FILL),(U!==re||q!==ne)&&(U=re,q=ne,o.getReversed()&&(re=-re,ne=-ne),n.polygonOffset(re,ne))):Pe(n.POLYGON_OFFSET_FILL)}function Ae(F){F?pe(n.SCISSOR_TEST):Pe(n.SCISSOR_TEST)}function Be(F){F===void 0&&(F=n.TEXTURE0+ee-1),D!==F&&(n.activeTexture(F),D=F)}function $e(F,re,ne){ne===void 0&&(D===null?ne=n.TEXTURE0+ee-1:ne=D);let be=G[ne];be===void 0&&(be={type:void 0,texture:void 0},G[ne]=be),(be.type!==F||be.texture!==re)&&(D!==ne&&(n.activeTexture(ne),D=ne),n.bindTexture(F,re||ue[F]),be.type=F,be.texture=re)}function B(){const F=G[D];F!==void 0&&F.type!==void 0&&(n.bindTexture(F.type,null),F.type=void 0,F.texture=void 0)}function ut(){try{n.compressedTexImage2D(...arguments)}catch(F){Mt("WebGLState:",F)}}function qe(){try{n.compressedTexImage3D(...arguments)}catch(F){Mt("WebGLState:",F)}}function Xe(){try{n.texSubImage2D(...arguments)}catch(F){Mt("WebGLState:",F)}}function ce(){try{n.texSubImage3D(...arguments)}catch(F){Mt("WebGLState:",F)}}function it(){try{n.compressedTexSubImage2D(...arguments)}catch(F){Mt("WebGLState:",F)}}function Ce(){try{n.compressedTexSubImage3D(...arguments)}catch(F){Mt("WebGLState:",F)}}function We(){try{n.texStorage2D(...arguments)}catch(F){Mt("WebGLState:",F)}}function P(){try{n.texStorage3D(...arguments)}catch(F){Mt("WebGLState:",F)}}function A(){try{n.texImage2D(...arguments)}catch(F){Mt("WebGLState:",F)}}function J(){try{n.texImage3D(...arguments)}catch(F){Mt("WebGLState:",F)}}function he(F){return h[F]!==void 0?h[F]:n.getParameter(F)}function ae(F,re){h[F]!==re&&(n.pixelStorei(F,re),h[F]=re)}function Me(F){V.equals(F)===!1&&(n.scissor(F.x,F.y,F.z,F.w),V.copy(F))}function Se(F){fe.equals(F)===!1&&(n.viewport(F.x,F.y,F.z,F.w),fe.copy(F))}function se(F,re){let ne=u.get(re);ne===void 0&&(ne=new WeakMap,u.set(re,ne));let be=ne.get(F);be===void 0&&(be=n.getUniformBlockIndex(re,F.name),n.uniformBlockBinding(re,be,be),ne.set(F,be))}function oe(F,re,ne){const _e=u.get(re).get(F);l[_e]!==ne&&(n.bindBufferBase(n.UNIFORM_BUFFER,_e,ne),l[_e]=ne)}function me(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),c={},h={},D=null,G={},f={},l={},p=new WeakMap,m=[],M=null,g=!1,d=null,v=null,y=null,x=null,E=null,T=null,_=null,S=new De(0,0,0),R=0,b=!1,I=null,k=null,X=null,U=null,q=null,V.set(0,0,n.canvas.width,n.canvas.height),fe.set(0,0,n.canvas.width,n.canvas.height),s.reset(),o.reset(),a.reset()}return{buffers:{color:s,depth:o,stencil:a},enable:pe,disable:Pe,bindFramebuffer:Ke,drawBuffers:He,useProgram:ot,setBlending:wt,setMaterial:Et,setFlipSided:Ye,setCullFace:dt,setLineWidth:Xt,setPolygonOffset:ie,setScissorTest:Ae,activeTexture:Be,bindTexture:$e,unbindTexture:B,compressedTexImage2D:ut,compressedTexImage3D:qe,texImage2D:A,texImage3D:J,pixelStorei:ae,getParameter:he,updateUBOMapping:se,uniformBlockBinding:oe,texStorage2D:We,texStorage3D:P,texSubImage2D:Xe,texSubImage3D:ce,compressedTexSubImage2D:it,compressedTexSubImage3D:Ce,scissor:Me,viewport:Se,reset:me}}function B3(n,e,t,i,r,s,o){const a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),u=new Ee,c=new WeakMap,h=new Set;let f;const p=new WeakMap,m=new Set,M=new FinalizationRegistry(P=>m.delete(P));let g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function d(P,A){return g?new OffscreenCanvas(P,A):Vc("canvas")}function v(P,A,J){let he=1;const ae=We(P);if((ae.width>J||ae.height>J)&&(he=J/Math.max(ae.width,ae.height)),he<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){const Me=Math.floor(he*ae.width),Se=Math.floor(he*ae.height);f===void 0&&(f=d(Me,Se));const se=A?d(Me,Se):f;return se.width=Me,se.height=Se,se.getContext("2d").drawImage(P,0,0,Me,Se),et("WebGLRenderer: Texture has been resized from ("+ae.width+"x"+ae.height+") to ("+Me+"x"+Se+")."),se}else return"data"in P&&et("WebGLRenderer: Image in DataTexture is too big ("+ae.width+"x"+ae.height+")."),P;return P}function y(P){return P.generateMipmaps}function x(P){n.generateMipmap(P)}function E(P){return P.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?n.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function T(P,A,J,he,ae,Me=!1){if(P!==null){if(n[P]!==void 0)return n[P];et("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let Se;he&&(Se=e.get("EXT_texture_norm16"),Se||et("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let se=A;if(A===n.RED&&(J===n.FLOAT&&(se=n.R32F),J===n.HALF_FLOAT&&(se=n.R16F),J===n.UNSIGNED_BYTE&&(se=n.R8),J===n.UNSIGNED_SHORT&&Se&&(se=Se.R16_EXT),J===n.SHORT&&Se&&(se=Se.R16_SNORM_EXT)),A===n.RED_INTEGER&&(J===n.UNSIGNED_BYTE&&(se=n.R8UI),J===n.UNSIGNED_SHORT&&(se=n.R16UI),J===n.UNSIGNED_INT&&(se=n.R32UI),J===n.BYTE&&(se=n.R8I),J===n.SHORT&&(se=n.R16I),J===n.INT&&(se=n.R32I)),A===n.RG&&(J===n.FLOAT&&(se=n.RG32F),J===n.HALF_FLOAT&&(se=n.RG16F),J===n.UNSIGNED_BYTE&&(se=n.RG8),J===n.UNSIGNED_SHORT&&Se&&(se=Se.RG16_EXT),J===n.SHORT&&Se&&(se=Se.RG16_SNORM_EXT)),A===n.RG_INTEGER&&(J===n.UNSIGNED_BYTE&&(se=n.RG8UI),J===n.UNSIGNED_SHORT&&(se=n.RG16UI),J===n.UNSIGNED_INT&&(se=n.RG32UI),J===n.BYTE&&(se=n.RG8I),J===n.SHORT&&(se=n.RG16I),J===n.INT&&(se=n.RG32I)),A===n.RGB_INTEGER&&(J===n.UNSIGNED_BYTE&&(se=n.RGB8UI),J===n.UNSIGNED_SHORT&&(se=n.RGB16UI),J===n.UNSIGNED_INT&&(se=n.RGB32UI),J===n.BYTE&&(se=n.RGB8I),J===n.SHORT&&(se=n.RGB16I),J===n.INT&&(se=n.RGB32I)),A===n.RGBA_INTEGER&&(J===n.UNSIGNED_BYTE&&(se=n.RGBA8UI),J===n.UNSIGNED_SHORT&&(se=n.RGBA16UI),J===n.UNSIGNED_INT&&(se=n.RGBA32UI),J===n.BYTE&&(se=n.RGBA8I),J===n.SHORT&&(se=n.RGBA16I),J===n.INT&&(se=n.RGBA32I)),A===n.RGB&&(J===n.UNSIGNED_SHORT&&Se&&(se=Se.RGB16_EXT),J===n.SHORT&&Se&&(se=Se.RGB16_SNORM_EXT),J===n.UNSIGNED_INT_5_9_9_9_REV&&(se=n.RGB9_E5),J===n.UNSIGNED_INT_10F_11F_11F_REV&&(se=n.R11F_G11F_B10F)),A===n.RGBA){const oe=Me?Gc:vt.getTransfer(ae);J===n.FLOAT&&(se=n.RGBA32F),J===n.HALF_FLOAT&&(se=n.RGBA16F),J===n.UNSIGNED_BYTE&&(se=oe===Tt?n.SRGB8_ALPHA8:n.RGBA8),J===n.UNSIGNED_SHORT&&Se&&(se=Se.RGBA16_EXT),J===n.SHORT&&Se&&(se=Se.RGBA16_SNORM_EXT),J===n.UNSIGNED_SHORT_4_4_4_4&&(se=n.RGBA4),J===n.UNSIGNED_SHORT_5_5_5_1&&(se=n.RGB5_A1)}return(se===n.R16F||se===n.R32F||se===n.RG16F||se===n.RG32F||se===n.RGBA16F||se===n.RGBA32F)&&e.get("EXT_color_buffer_float"),se}function _(P,A){let J;return P?A===null||A===or||A===Zo?J=n.DEPTH24_STENCIL8:A===Bi?J=n.DEPTH32F_STENCIL8:A===Al&&(J=n.DEPTH24_STENCIL8,et("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):A===null||A===or||A===Zo?J=n.DEPTH_COMPONENT24:A===Bi?J=n.DEPTH_COMPONENT32F:A===Al&&(J=n.DEPTH_COMPONENT16),J}function S(P,A){return y(P)===!0||P.isFramebufferTexture&&P.minFilter!==vn&&P.minFilter!==Ln?Math.log2(Math.max(A.width,A.height))+1:P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?A.mipmaps.length:1}function R(P){const A=new WeakRef(P);i.get(P).__ref=A,m.add(A),M.register(P,A,A)}function b(P){const A=i.get(P).__ref;A!==void 0&&(m.delete(A),M.unregister(A))}function I(P){X(P.target)}function k(P){U(P.target)}function X(P){P.removeEventListener("dispose",I),b(P),ee(P),P.isVideoTexture&&c.delete(P),P.isHTMLTexture&&h.delete(P)}function U(P){P.removeEventListener("dispose",k),b(P),O(P)}function q(){for(const P of m){const A=P.deref();A!==void 0&&(A.isRenderTarget===!0?U(A):X(A))}m.clear(),h.clear()}function ee(P){const A=i.get(P);if(A.__webglInit===void 0)return;const J=P.source,he=p.get(J);if(he){const ae=he[A.__cacheKey];ae.usedTimes--,ae.usedTimes===0&&Y(P),Object.keys(he).length===0&&p.delete(J)}i.remove(P)}function Y(P){const A=i.get(P);n.deleteTexture(A.__webglTexture);const J=P.source,he=p.get(J);delete he[A.__cacheKey],o.memory.textures--}function O(P){const A=i.get(P);A.__depthDisposeCallback&&A.__depthDisposeCallback();const J=P.depthTexture;if(J&&J.renderTarget===P&&X(J),P.isWebGLCubeRenderTarget)for(let ae=0;ae<6;ae++){if(Array.isArray(A.__webglFramebuffer[ae]))for(let Me=0;Me<A.__webglFramebuffer[ae].length;Me++)n.deleteFramebuffer(A.__webglFramebuffer[ae][Me]);else n.deleteFramebuffer(A.__webglFramebuffer[ae]);A.__webglDepthbuffer&&n.deleteRenderbuffer(A.__webglDepthbuffer[ae])}else{if(Array.isArray(A.__webglFramebuffer))for(let ae=0;ae<A.__webglFramebuffer.length;ae++)n.deleteFramebuffer(A.__webglFramebuffer[ae]);else n.deleteFramebuffer(A.__webglFramebuffer);if(A.__webglDepthbuffer&&n.deleteRenderbuffer(A.__webglDepthbuffer),A.__webglMultisampledFramebuffer&&n.deleteFramebuffer(A.__webglMultisampledFramebuffer),A.__webglColorRenderbuffer)for(let ae=0;ae<A.__webglColorRenderbuffer.length;ae++)A.__webglColorRenderbuffer[ae]&&n.deleteRenderbuffer(A.__webglColorRenderbuffer[ae]);A.__webglDepthRenderbuffer&&n.deleteRenderbuffer(A.__webglDepthRenderbuffer)}const he=P.textures;for(let ae=0,Me=he.length;ae<Me;ae++){const Se=i.get(he[ae]);Se.__webglTexture&&(n.deleteTexture(Se.__webglTexture),o.memory.textures--),i.remove(he[ae])}i.remove(P)}let N=0;function D(){N=0}function G(){return N}function Z(P){N=P}function te(){const P=N;return P>=r.maxTextures&&et("WebGLTextures: Trying to use "+(P+1)+" texture units while this GPU supports only "+r.maxTextures),N+=1,P}function V(P){const A=[];return A.push(P.wrapS),A.push(P.wrapT),A.push(P.wrapR||0),A.push(P.magFilter),A.push(P.minFilter),A.push(P.anisotropy),A.push(P.internalFormat),A.push(P.format),A.push(P.type),A.push(P.generateMipmaps),A.push(P.mipmapsAutoUpdate),A.push(P.premultiplyAlpha),A.push(P.flipY),A.push(P.unpackAlignment),A.push(P.colorSpace),A.join()}function fe(P,A){const J=i.get(P);if(P.isVideoTexture&&it(P),P.isRenderTargetTexture===!1&&P.isExternalTexture!==!0&&P.version>0&&J.__version!==P.version){const he=P.image;if(he===null)et("WebGLRenderer: Texture marked for update but no image data found.");else if(he.complete===!1)et("WebGLRenderer: Texture marked for update but image is incomplete");else{Et(J,P,A);return}}else P.isExternalTexture&&(J.__webglTexture=P.sourceTexture?P.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,J.__webglTexture,n.TEXTURE0+A)}function Te(P,A){const J=i.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&J.__version!==P.version){Et(J,P,A);return}else P.isExternalTexture&&(J.__webglTexture=P.sourceTexture?P.sourceTexture:null);t.bindTexture(n.TEXTURE_2D_ARRAY,J.__webglTexture,n.TEXTURE0+A)}function ue(P,A){const J=i.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&J.__version!==P.version){Et(J,P,A);return}t.bindTexture(n.TEXTURE_3D,J.__webglTexture,n.TEXTURE0+A)}function pe(P,A){const J=i.get(P);if(P.version>0&&J.__version!==P.version){Ye(J,P,A);return}t.bindTexture(n.TEXTURE_CUBE_MAP,J.__webglTexture,n.TEXTURE0+A)}const Pe={[Tl]:n.REPEAT,[zi]:n.CLAMP_TO_EDGE,[Jd]:n.MIRRORED_REPEAT},Ke={[vn]:n.NEAREST,[bw]:n.NEAREST_MIPMAP_NEAREST,[lu]:n.NEAREST_MIPMAP_LINEAR,[Ln]:n.LINEAR,[of]:n.LINEAR_MIPMAP_NEAREST,[qr]:n.LINEAR_MIPMAP_LINEAR},He={[Lw]:n.NEVER,[O1]:n.ALWAYS,[Iw]:n.LESS,[U1]:n.LEQUAL,[Nw]:n.EQUAL,[F1]:n.GEQUAL,[Dw]:n.GREATER,[Uw]:n.NOTEQUAL};function ot(P,A){if(A.type===Bi&&e.has("OES_texture_float_linear")===!1&&(A.magFilter===Ln||A.magFilter===of||A.magFilter===lu||A.magFilter===qr||A.minFilter===Ln||A.minFilter===of||A.minFilter===lu||A.minFilter===qr)&&et("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(P,n.TEXTURE_WRAP_S,Pe[A.wrapS]),n.texParameteri(P,n.TEXTURE_WRAP_T,Pe[A.wrapT]),(P===n.TEXTURE_3D||P===n.TEXTURE_2D_ARRAY)&&n.texParameteri(P,n.TEXTURE_WRAP_R,Pe[A.wrapR]),n.texParameteri(P,n.TEXTURE_MAG_FILTER,Ke[A.magFilter]),n.texParameteri(P,n.TEXTURE_MIN_FILTER,Ke[A.minFilter]),A.compareFunction&&(n.texParameteri(P,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(P,n.TEXTURE_COMPARE_FUNC,He[A.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(A.magFilter===vn||A.minFilter!==lu&&A.minFilter!==qr||A.type===Bi&&e.has("OES_texture_float_linear")===!1)return;if(A.anisotropy>1||i.get(A).__currentAnisotropy){const J=e.get("EXT_texture_filter_anisotropic");n.texParameterf(P,J.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(A.anisotropy,r.getMaxAnisotropy())),i.get(A).__currentAnisotropy=A.anisotropy}}}function tt(P,A){let J=!1;P.__webglInit===void 0&&(P.__webglInit=!0,A.addEventListener("dispose",I),R(A));const he=A.source;let ae=p.get(he);ae===void 0&&(ae={},p.set(he,ae));const Me=V(A);if(Me!==P.__cacheKey){ae[Me]===void 0&&(ae[Me]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,J=!0),ae[Me].usedTimes++;const Se=ae[P.__cacheKey];Se!==void 0&&(ae[P.__cacheKey].usedTimes--,Se.usedTimes===0&&Y(A)),P.__cacheKey=Me,P.__webglTexture=ae[Me].texture}return J}function Ze(P,A,J){return Math.floor(Math.floor(P/J)/A)}function wt(P,A,J,he){const Me=P.updateRanges;if(Me.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,A.width,A.height,J,he,A.data);else{Me.sort((F,re)=>F.start-re.start);let Se=0;for(let F=1;F<Me.length;F++){const re=Me[Se],ne=Me[F],be=re.start+re.count,_e=Ze(ne.start,A.width,4),z=Ze(re.start,A.width,4);ne.start<=be+1&&_e===z&&Ze(ne.start+ne.count-1,A.width,4)===_e?re.count=Math.max(re.count,ne.start+ne.count-re.start):(++Se,Me[Se]=ne)}Me.length=Se+1;const se=t.getParameter(n.UNPACK_ROW_LENGTH),oe=t.getParameter(n.UNPACK_SKIP_PIXELS),me=t.getParameter(n.UNPACK_SKIP_ROWS);t.pixelStorei(n.UNPACK_ROW_LENGTH,A.width);for(let F=0,re=Me.length;F<re;F++){const ne=Me[F],be=Math.floor(ne.start/4),_e=Math.ceil(ne.count/4),z=be%A.width,j=Math.floor(be/A.width),le=_e,K=1;t.pixelStorei(n.UNPACK_SKIP_PIXELS,z),t.pixelStorei(n.UNPACK_SKIP_ROWS,j),t.texSubImage2D(n.TEXTURE_2D,0,z,j,le,K,J,he,A.data)}P.clearUpdateRanges(),t.pixelStorei(n.UNPACK_ROW_LENGTH,se),t.pixelStorei(n.UNPACK_SKIP_PIXELS,oe),t.pixelStorei(n.UNPACK_SKIP_ROWS,me)}}function Et(P,A,J){let he=n.TEXTURE_2D;(A.isDataArrayTexture||A.isCompressedArrayTexture)&&(he=n.TEXTURE_2D_ARRAY),A.isData3DTexture&&(he=n.TEXTURE_3D);const ae=tt(P,A),Me=A.source;t.bindTexture(he,P.__webglTexture,n.TEXTURE0+J);const Se=i.get(Me);if(Me.version!==Se.__version||ae===!0){if(t.activeTexture(n.TEXTURE0+J),(typeof ImageBitmap<"u"&&A.image instanceof ImageBitmap)===!1){const K=vt.getPrimaries(vt.workingColorSpace),ge=A.colorSpace===_r?null:vt.getPrimaries(A.colorSpace),Ue=A.colorSpace===_r||K===ge?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,A.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ue)}t.pixelStorei(n.UNPACK_ALIGNMENT,A.unpackAlignment);let oe=v(A.image,!1,r.maxTextureSize);oe=Ce(A,oe);const me=s.convert(A.format,A.colorSpace),F=s.convert(A.type);let re=T(A.internalFormat,me,F,A.normalized,A.colorSpace,A.isVideoTexture);ot(he,A);let ne;const be=A.mipmaps,_e=A.isVideoTexture!==!0,z=Se.__version===void 0||ae===!0,j=Me.dataReady,le=S(A,oe);if(A.isDepthTexture)re=_(A.format===$r,A.type),z&&(_e?t.texStorage2D(n.TEXTURE_2D,1,re,oe.width,oe.height):t.texImage2D(n.TEXTURE_2D,0,re,oe.width,oe.height,0,me,F,null));else if(A.isDataTexture)if(be.length>0){_e&&z&&t.texStorage2D(n.TEXTURE_2D,le,re,be[0].width,be[0].height);for(let K=0,ge=be.length;K<ge;K++)ne=be[K],_e?j&&t.texSubImage2D(n.TEXTURE_2D,K,0,0,ne.width,ne.height,me,F,ne.data):t.texImage2D(n.TEXTURE_2D,K,re,ne.width,ne.height,0,me,F,ne.data);A.generateMipmaps=!1}else _e?(z&&t.texStorage2D(n.TEXTURE_2D,le,re,oe.width,oe.height),j&&wt(A,oe,me,F)):t.texImage2D(n.TEXTURE_2D,0,re,oe.width,oe.height,0,me,F,oe.data);else if(A.isCompressedTexture)if(A.isCompressedArrayTexture){_e&&z&&t.texStorage3D(n.TEXTURE_2D_ARRAY,le,re,be[0].width,be[0].height,oe.depth);for(let K=0,ge=be.length;K<ge;K++)if(ne=be[K],A.format!==Hi)if(me!==null)if(_e){if(j)if(A.layerUpdates.size>0){const Ue=yv(ne.width,ne.height,A.format,A.type);for(const ye of A.layerUpdates){const at=ne.data.subarray(ye*Ue/ne.data.BYTES_PER_ELEMENT,(ye+1)*Ue/ne.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,K,0,0,ye,ne.width,ne.height,1,me,at)}}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,K,0,0,0,ne.width,ne.height,oe.depth,me,ne.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,K,re,ne.width,ne.height,oe.depth,0,ne.data,0,0);else et("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else _e?j&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,K,0,0,0,ne.width,ne.height,oe.depth,me,F,ne.data):t.texImage3D(n.TEXTURE_2D_ARRAY,K,re,ne.width,ne.height,oe.depth,0,me,F,ne.data);A.layerUpdates.size>0&&A.clearLayerUpdates()}else{_e&&z&&t.texStorage2D(n.TEXTURE_2D,le,re,be[0].width,be[0].height);for(let K=0,ge=be.length;K<ge;K++)ne=be[K],A.format!==Hi?me!==null?_e?j&&t.compressedTexSubImage2D(n.TEXTURE_2D,K,0,0,ne.width,ne.height,me,ne.data):t.compressedTexImage2D(n.TEXTURE_2D,K,re,ne.width,ne.height,0,ne.data):et("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):_e?j&&t.texSubImage2D(n.TEXTURE_2D,K,0,0,ne.width,ne.height,me,F,ne.data):t.texImage2D(n.TEXTURE_2D,K,re,ne.width,ne.height,0,me,F,ne.data)}else if(A.isDataArrayTexture)if(_e){if(z&&t.texStorage3D(n.TEXTURE_2D_ARRAY,le,re,oe.width,oe.height,oe.depth),j)if(A.layerUpdates.size>0){const K=yv(oe.width,oe.height,A.format,A.type);for(const ge of A.layerUpdates){const Ue=oe.data.subarray(ge*K/oe.data.BYTES_PER_ELEMENT,(ge+1)*K/oe.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,ge,oe.width,oe.height,1,me,F,Ue)}A.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,oe.width,oe.height,oe.depth,me,F,oe.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,re,oe.width,oe.height,oe.depth,0,me,F,oe.data);else if(A.isData3DTexture)_e?(z&&t.texStorage3D(n.TEXTURE_3D,le,re,oe.width,oe.height,oe.depth),j&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,oe.width,oe.height,oe.depth,me,F,oe.data)):t.texImage3D(n.TEXTURE_3D,0,re,oe.width,oe.height,oe.depth,0,me,F,oe.data);else if(A.isFramebufferTexture){if(z)if(_e)t.texStorage2D(n.TEXTURE_2D,le,re,oe.width,oe.height);else{let K=oe.width,ge=oe.height;for(let Ue=0;Ue<le;Ue++)t.texImage2D(n.TEXTURE_2D,Ue,re,K,ge,0,me,F,null),K>>=1,ge>>=1}}else if(A.isHTMLTexture){if("texElementImage2D"in n){const K=n.canvas;if(K.hasAttribute("layoutsubtree")||K.setAttribute("layoutsubtree","true"),oe.parentNode!==K){K.appendChild(oe),h.add(A),K.onpaint=ge=>{const Ue=ge.changedElements;for(const ye of h)Ue.includes(ye.image)&&(ye.needsUpdate=!0)},K.requestPaint();return}if(n.texElementImage2D.length===3)n.texElementImage2D(n.TEXTURE_2D,n.RGBA8,oe);else{const Ue=n.RGBA,ye=n.RGBA,at=n.UNSIGNED_BYTE;n.texElementImage2D(n.TEXTURE_2D,0,Ue,ye,at,oe)}n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(be.length>0){if(_e&&z){const K=We(be[0]);t.texStorage2D(n.TEXTURE_2D,le,re,K.width,K.height)}for(let K=0,ge=be.length;K<ge;K++)ne=be[K],_e?j&&t.texSubImage2D(n.TEXTURE_2D,K,0,0,me,F,ne):t.texImage2D(n.TEXTURE_2D,K,re,me,F,ne);A.generateMipmaps=!1}else if(_e){if(z){const K=We(oe);t.texStorage2D(n.TEXTURE_2D,le,re,K.width,K.height)}j&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,me,F,oe)}else t.texImage2D(n.TEXTURE_2D,0,re,me,F,oe);y(A)&&A.mipmapsAutoUpdate===!0&&x(he),Se.__version=Me.version,A.onUpdate&&A.onUpdate(A)}P.__version=A.version}function Ye(P,A,J){if(A.image.length!==6)return;const he=tt(P,A),ae=A.source;t.bindTexture(n.TEXTURE_CUBE_MAP,P.__webglTexture,n.TEXTURE0+J);const Me=i.get(ae);if(ae.version!==Me.__version||he===!0){t.activeTexture(n.TEXTURE0+J);const Se=vt.getPrimaries(vt.workingColorSpace),se=A.colorSpace===_r?null:vt.getPrimaries(A.colorSpace),oe=A.colorSpace===_r||Se===se?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,A.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),t.pixelStorei(n.UNPACK_ALIGNMENT,A.unpackAlignment),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,oe);const me=A.isCompressedTexture||A.image[0].isCompressedTexture,F=A.image[0]&&A.image[0].isDataTexture,re=[];for(let ye=0;ye<6;ye++)!me&&!F?re[ye]=v(A.image[ye],!0,r.maxCubemapSize):re[ye]=F?A.image[ye].image:A.image[ye],re[ye]=Ce(A,re[ye]);const ne=re[0],be=s.convert(A.format,A.colorSpace),_e=s.convert(A.type);let z=T(A.internalFormat,be,_e,A.normalized,A.colorSpace);const j=A.isVideoTexture!==!0,le=Me.__version===void 0||he===!0,K=ae.dataReady;let ge=S(A,ne);ot(n.TEXTURE_CUBE_MAP,A);let Ue;if(A.isDepthTexture){if(z=_(A.format===$r,A.type),le)if(j)t.texStorage2D(n.TEXTURE_CUBE_MAP,1,z,ne.width,ne.height);else for(let ye=0;ye<6;ye++)t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ye,0,z,ne.width,ne.height,0,be,_e,null)}else if(me){j&&le&&t.texStorage2D(n.TEXTURE_CUBE_MAP,ge,z,ne.width,ne.height);for(let ye=0;ye<6;ye++){Ue=re[ye].mipmaps;for(let at=0;at<Ue.length;at++){const bt=Ue[at];A.format!==Hi?be!==null?j?K&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ye,at,0,0,bt.width,bt.height,be,bt.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ye,at,z,bt.width,bt.height,0,bt.data):et("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):j?K&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ye,at,0,0,bt.width,bt.height,be,_e,bt.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ye,at,z,bt.width,bt.height,0,be,_e,bt.data)}}}else{if(Ue=A.mipmaps,j&&le){Ue.length>0&&ge++;const ye=We(re[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,ge,z,ye.width,ye.height)}for(let ye=0;ye<6;ye++)if(F){j?K&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ye,0,0,0,re[ye].width,re[ye].height,be,_e,re[ye].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ye,0,z,re[ye].width,re[ye].height,0,be,_e,re[ye].data);for(let at=0;at<Ue.length;at++){const Lt=Ue[at].image[ye].image;j?K&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ye,at+1,0,0,Lt.width,Lt.height,be,_e,Lt.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ye,at+1,z,Lt.width,Lt.height,0,be,_e,Lt.data)}}else{j?K&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ye,0,0,0,be,_e,re[ye]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ye,0,z,be,_e,re[ye]);for(let at=0;at<Ue.length;at++){const bt=Ue[at];j?K&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ye,at+1,0,0,be,_e,bt.image[ye]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ye,at+1,z,be,_e,bt.image[ye])}}}y(A)&&A.mipmapsAutoUpdate===!0&&x(n.TEXTURE_CUBE_MAP),Me.__version=ae.version,A.onUpdate&&A.onUpdate(A)}P.__version=A.version}function dt(P,A,J,he,ae,Me){const Se=s.convert(J.format,J.colorSpace),se=s.convert(J.type),oe=T(J.internalFormat,Se,se,J.normalized,J.colorSpace),me=i.get(A),F=i.get(J);if(F.__renderTarget=A,!me.__hasExternalTextures){const re=Math.max(1,A.width>>Me),ne=Math.max(1,A.height>>Me);ae===n.TEXTURE_3D||ae===n.TEXTURE_2D_ARRAY?t.texImage3D(ae,Me,oe,re,ne,A.depth,0,Se,se,null):t.texImage2D(ae,Me,oe,re,ne,0,Se,se,null)}t.bindFramebuffer(n.FRAMEBUFFER,P),ce(A)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,he,ae,F.__webglTexture,0,Xe(A)):(ae===n.TEXTURE_2D||ae>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&ae<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,he,ae,F.__webglTexture,Me),t.bindFramebuffer(n.FRAMEBUFFER,null)}function Xt(P,A,J){if(n.bindRenderbuffer(n.RENDERBUFFER,P),A.depthBuffer){const he=A.depthTexture,ae=he&&he.isDepthTexture?he.type:null,Me=_(A.stencilBuffer,ae),Se=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;ce(A)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Xe(A),Me,A.width,A.height):J?n.renderbufferStorageMultisample(n.RENDERBUFFER,Xe(A),Me,A.width,A.height):n.renderbufferStorage(n.RENDERBUFFER,Me,A.width,A.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Se,n.RENDERBUFFER,P)}else{const he=A.textures;for(let ae=0;ae<he.length;ae++){const Me=he[ae],Se=s.convert(Me.format,Me.colorSpace),se=s.convert(Me.type),oe=T(Me.internalFormat,Se,se,Me.normalized,Me.colorSpace);ce(A)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Xe(A),oe,A.width,A.height):J?n.renderbufferStorageMultisample(n.RENDERBUFFER,Xe(A),oe,A.width,A.height):n.renderbufferStorage(n.RENDERBUFFER,oe,A.width,A.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function ie(P,A,J){const he=A.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(n.FRAMEBUFFER,P),!(A.depthTexture&&A.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const ae=i.get(A.depthTexture);ae.__renderTarget=A;const Me=he?A.depthTexture.image[0]:A.depthTexture.image;(!ae.__webglTexture||Me.width!==A.width||Me.height!==A.height)&&(Me.width=A.width,Me.height=A.height,A.depthTexture.needsUpdate=!0),he?pe(A.depthTexture,0):fe(A.depthTexture,0);const Se=ae.__webglTexture,se=Xe(A),oe=he?n.TEXTURE_CUBE_MAP_POSITIVE_X+J:n.TEXTURE_2D,me=A.depthTexture.format===$r?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(A.depthTexture.format===os)ce(A)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,me,oe,Se,0,se):n.framebufferTexture2D(n.FRAMEBUFFER,me,oe,Se,0);else if(A.depthTexture.format===$r)ce(A)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,me,oe,Se,0,se):n.framebufferTexture2D(n.FRAMEBUFFER,me,oe,Se,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Ae(P){const A=i.get(P),J=P.isWebGLCubeRenderTarget===!0;if(A.__boundDepthTexture!==P.depthTexture){const he=P.depthTexture;if(A.__depthDisposeCallback&&A.__depthDisposeCallback(),he){const ae=()=>{delete A.__boundDepthTexture,delete A.__depthDisposeCallback,he.removeEventListener("dispose",ae)};he.addEventListener("dispose",ae),A.__depthDisposeCallback=ae}A.__boundDepthTexture=he}if(P.depthTexture&&!A.__autoAllocateDepthBuffer)if(J)for(let he=0;he<6;he++)ie(A.__webglFramebuffer[he],P,he);else P.texture.mipmaps.length>0?ie(A.__webglFramebuffer[0],P,0):ie(A.__webglFramebuffer,P,0);else if(J){A.__webglDepthbuffer=[];for(let he=0;he<6;he++)if(t.bindFramebuffer(n.FRAMEBUFFER,A.__webglFramebuffer[he]),A.__webglDepthbuffer[he]===void 0)A.__webglDepthbuffer[he]=n.createRenderbuffer(),Xt(A.__webglDepthbuffer[he],P,!1);else{const ae=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Me=A.__webglDepthbuffer[he];n.bindRenderbuffer(n.RENDERBUFFER,Me),n.framebufferRenderbuffer(n.FRAMEBUFFER,ae,n.RENDERBUFFER,Me)}}else if(P.texture.mipmaps.length>0?t.bindFramebuffer(n.FRAMEBUFFER,A.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,A.__webglFramebuffer),A.__webglDepthbuffer===void 0)A.__webglDepthbuffer=n.createRenderbuffer(),Xt(A.__webglDepthbuffer,P,!1);else{const ae=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Me=A.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,Me),n.framebufferRenderbuffer(n.FRAMEBUFFER,ae,n.RENDERBUFFER,Me)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function Be(P,A,J){const he=i.get(P);A!==void 0&&dt(he.__webglFramebuffer,P,P.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),J!==void 0&&Ae(P)}function $e(P){const A=P.texture,J=i.get(P),he=i.get(A);P.addEventListener("dispose",k),R(P);const ae=P.textures,Me=P.isWebGLCubeRenderTarget===!0,Se=ae.length>1;if(Se||(he.__webglTexture===void 0&&(he.__webglTexture=n.createTexture()),he.__version=A.version,o.memory.textures++),Me){J.__webglFramebuffer=[];for(let se=0;se<6;se++)if(A.mipmaps.length>0){J.__webglFramebuffer[se]=[];for(let oe=0;oe<A.mipmaps.length;oe++)J.__webglFramebuffer[se][oe]=n.createFramebuffer()}else J.__webglFramebuffer[se]=n.createFramebuffer()}else{if(A.mipmaps.length>0){J.__webglFramebuffer=[];for(let se=0;se<A.mipmaps.length;se++)J.__webglFramebuffer[se]=n.createFramebuffer()}else J.__webglFramebuffer=n.createFramebuffer();if(Se)for(let se=0,oe=ae.length;se<oe;se++){const me=i.get(ae[se]);me.__webglTexture===void 0&&(me.__webglTexture=n.createTexture(),o.memory.textures++)}if(P.samples>0&&ce(P)===!1){J.__webglMultisampledFramebuffer=n.createFramebuffer(),J.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,J.__webglMultisampledFramebuffer);for(let se=0;se<ae.length;se++){const oe=ae[se];J.__webglColorRenderbuffer[se]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,J.__webglColorRenderbuffer[se]);const me=s.convert(oe.format,oe.colorSpace),F=s.convert(oe.type),re=T(oe.internalFormat,me,F,oe.normalized,oe.colorSpace,P.isXRRenderTarget===!0),ne=Xe(P);n.renderbufferStorageMultisample(n.RENDERBUFFER,ne,re,P.width,P.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+se,n.RENDERBUFFER,J.__webglColorRenderbuffer[se])}n.bindRenderbuffer(n.RENDERBUFFER,null),P.depthBuffer&&(J.__webglDepthRenderbuffer=n.createRenderbuffer(),Xt(J.__webglDepthRenderbuffer,P,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(Me){t.bindTexture(n.TEXTURE_CUBE_MAP,he.__webglTexture),ot(n.TEXTURE_CUBE_MAP,A);for(let se=0;se<6;se++)if(A.mipmaps.length>0)for(let oe=0;oe<A.mipmaps.length;oe++)dt(J.__webglFramebuffer[se][oe],P,A,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+se,oe);else dt(J.__webglFramebuffer[se],P,A,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+se,0);y(A)?x(n.TEXTURE_CUBE_MAP):A.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,A.mipmaps.length-1),t.unbindTexture()}else if(Se){for(let se=0,oe=ae.length;se<oe;se++){const me=ae[se],F=i.get(me);let re=n.TEXTURE_2D;(P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(re=P.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(re,F.__webglTexture),ot(re,me),dt(J.__webglFramebuffer,P,me,n.COLOR_ATTACHMENT0+se,re,0),y(me)&&x(re)}t.unbindTexture()}else{let se=n.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(se=P.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(se,he.__webglTexture),ot(se,A),A.mipmaps.length>0)for(let oe=0;oe<A.mipmaps.length;oe++)dt(J.__webglFramebuffer[oe],P,A,n.COLOR_ATTACHMENT0,se,oe);else dt(J.__webglFramebuffer,P,A,n.COLOR_ATTACHMENT0,se,0);y(A)?x(se):A.mipmaps.length>0&&n.texParameteri(se,n.TEXTURE_MAX_LEVEL,A.mipmaps.length-1),t.unbindTexture()}P.depthBuffer&&Ae(P)}function B(P){const A=P.textures;for(let J=0,he=A.length;J<he;J++){const ae=A[J];if(y(ae)&&ae.mipmapsAutoUpdate===!0){const Me=E(P),Se=i.get(ae).__webglTexture;t.bindTexture(Me,Se),x(Me),t.unbindTexture()}}}const ut=[];function qe(P){if(P.samples>0){if(ce(P)===!1){const A=P.textures,J=P.width,he=P.height;let ae=n.COLOR_BUFFER_BIT;const Me=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Se=i.get(P),se=A.length>1;if(se)for(let me=0;me<A.length;me++)t.bindFramebuffer(n.FRAMEBUFFER,Se.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+me,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,Se.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+me,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,Se.__webglMultisampledFramebuffer),P.texture.mipmaps.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Se.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Se.__webglFramebuffer);for(let me=0;me<A.length;me++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(ae|=n.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(ae|=n.STENCIL_BUFFER_BIT)),se){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Se.__webglColorRenderbuffer[me]);const F=i.get(A[me]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,F,0)}n.blitFramebuffer(0,0,J,he,0,0,J,he,ae,n.NEAREST),l===!0&&(ut.length=0,ut.push(n.COLOR_ATTACHMENT0+me),P.depthBuffer&&P.storeMultisampledDepthBuffer===!1&&ut.push(Me),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,ut))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),se)for(let me=0;me<A.length;me++){t.bindFramebuffer(n.FRAMEBUFFER,Se.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+me,n.RENDERBUFFER,Se.__webglColorRenderbuffer[me]);const F=i.get(A[me]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,Se.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+me,n.TEXTURE_2D,F,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Se.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.storeMultisampledDepthBuffer===!1&&l){const A=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[A])}}}function Xe(P){return Math.min(r.maxSamples,P.samples)}function ce(P){const A=i.get(P);return P.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&A.__useRenderToTexture!==!1}function it(P){const A=o.render.frame;c.get(P)!==A&&(c.set(P,A),P.update())}function Ce(P,A){const J=P.colorSpace,he=P.format,ae=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||J!==Hc&&J!==_r&&(vt.getTransfer(J)===Tt?(he!==Hi||ae!==hi)&&et("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Mt("WebGLTextures: Unsupported texture color space:",J)),A}function We(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(u.width=P.naturalWidth||P.width,u.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(u.width=P.displayWidth,u.height=P.displayHeight):(u.width=P.width,u.height=P.height),u}this.allocateTextureUnit=te,this.resetTextureUnits=D,this.getTextureUnits=G,this.setTextureUnits=Z,this.setTexture2D=fe,this.setTexture2DArray=Te,this.setTexture3D=ue,this.setTextureCube=pe,this.rebindTextures=Be,this.setupRenderTarget=$e,this.updateRenderTargetMipmap=B,this.updateMultisampleRenderTarget=qe,this.setupDepthRenderbuffer=Ae,this.setupFrameBufferTexture=dt,this.useMultisampledRTT=ce,this.dispose=q}function H3(n,e){function t(i,r=_r){let s;const o=vt.getTransfer(r);if(i===hi)return n.UNSIGNED_BYTE;if(i===Gm)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Vm)return n.UNSIGNED_SHORT_5_5_5_1;if(i===L1)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===I1)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===R1)return n.BYTE;if(i===P1)return n.SHORT;if(i===Al)return n.UNSIGNED_SHORT;if(i===Hm)return n.INT;if(i===or)return n.UNSIGNED_INT;if(i===Bi)return n.FLOAT;if(i===qn)return n.HALF_FLOAT;if(i===N1)return n.ALPHA;if(i===D1)return n.RGB;if(i===Hi)return n.RGBA;if(i===os)return n.DEPTH_COMPONENT;if(i===$r)return n.DEPTH_STENCIL;if(i===Wm)return n.RED;if(i===Xm)return n.RED_INTEGER;if(i===Hs)return n.RG;if(i===Ym)return n.RG_INTEGER;if(i===qm)return n.RGBA_INTEGER;if(i===ac||i===lc||i===uc||i===cc)if(o===Tt)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(i===ac)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===lc)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===uc)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===cc)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(i===ac)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===lc)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===uc)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===cc)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Qd||i===jd||i===ep||i===tp)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(i===Qd)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===jd)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===ep)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===tp)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===np||i===ip||i===rp||i===sp||i===op||i===zc||i===ap)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(i===np||i===ip)return o===Tt?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(i===rp)return o===Tt?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC;if(i===sp)return s.COMPRESSED_R11_EAC;if(i===op)return s.COMPRESSED_SIGNED_R11_EAC;if(i===zc)return s.COMPRESSED_RG11_EAC;if(i===ap)return s.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===lp||i===up||i===cp||i===hp||i===fp||i===dp||i===pp||i===mp||i===gp||i===vp||i===_p||i===xp||i===yp||i===Mp)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(i===lp)return o===Tt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===up)return o===Tt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===cp)return o===Tt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===hp)return o===Tt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===fp)return o===Tt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===dp)return o===Tt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===pp)return o===Tt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===mp)return o===Tt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===gp)return o===Tt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===vp)return o===Tt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===_p)return o===Tt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===xp)return o===Tt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===yp)return o===Tt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Mp)return o===Tt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Sp||i===wp||i===Ep)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(i===Sp)return o===Tt?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===wp)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Ep)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Tp||i===Ap||i===Bc||i===bp)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(i===Tp)return s.COMPRESSED_RED_RGTC1_EXT;if(i===Ap)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Bc)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===bp)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Zo?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}const G3=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,V3=`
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

}`;class W3{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){const i=new J1(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,i=new Xn({vertexShader:G3,fragmentShader:V3,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Ve(new nr(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class X3 extends qs{constructor(e,t){super();const i=this;let r=null,s=1,o=null,a="local-floor",l=1,u=null,c=null,h=null,f=null,p=null,m=null;const M=typeof XRWebGLBinding<"u",g=new W3,d={},v=t.getContextAttributes();let y=null,x=null;const E=[],T=[],_=new Ee;let S=null,R=null;const b=new ci;b.viewport=new zt;const I=new ci;I.viewport=new zt;const k=[b,I],X=new tT;let U=null,q=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(V){let fe=E[V];return fe===void 0&&(fe=new mf,E[V]=fe),fe.getTargetRaySpace()},this.getControllerGrip=function(V){let fe=E[V];return fe===void 0&&(fe=new mf,E[V]=fe),fe.getGripSpace()},this.getHand=function(V){let fe=E[V];return fe===void 0&&(fe=new mf,E[V]=fe),fe.getHandSpace()};function ee(V){const fe=T.indexOf(V.inputSource);if(fe===-1)return;const Te=E[fe];Te!==void 0&&(Te.update(V.inputSource,V.frame,u||o),Te.dispatchEvent({type:V.type,data:V.inputSource}))}function Y(){r.removeEventListener("select",ee),r.removeEventListener("selectstart",ee),r.removeEventListener("selectend",ee),r.removeEventListener("squeeze",ee),r.removeEventListener("squeezestart",ee),r.removeEventListener("squeezeend",ee),r.removeEventListener("end",Y),r.removeEventListener("inputsourceschange",O);for(let V=0;V<E.length;V++){const fe=T[V];fe!==null&&(T[V]=null,E[V].disconnect(fe))}U=null,q=null,g.reset();for(const V in d)delete d[V];if(e.setRenderTarget(y),p=null,f=null,h=null,r=null,x=null,te.stop(),i.isPresenting=!1,e.setPixelRatio(S),e.setSize(_.width,_.height,!1),R!==null){const V=R.camera;V.fov=R.fov,V.zoom=R.zoom,V.updateProjectionMatrix(),R=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(V){s=V,i.isPresenting===!0&&et("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(V){a=V,i.isPresenting===!0&&et("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return u||o},this.setReferenceSpace=function(V){u=V},this.getBaseLayer=function(){return f!==null?f:p},this.getBinding=function(){return h===null&&M&&(h=new XRWebGLBinding(r,t)),h},this.getFrame=function(){return m},this.getSession=function(){return r},this.setSession=async function(V){if(r=V,r!==null){if(y=e.getRenderTarget(),r.addEventListener("select",ee),r.addEventListener("selectstart",ee),r.addEventListener("selectend",ee),r.addEventListener("squeeze",ee),r.addEventListener("squeezestart",ee),r.addEventListener("squeezeend",ee),r.addEventListener("end",Y),r.addEventListener("inputsourceschange",O),v.xrCompatible!==!0&&await t.makeXRCompatible(),S=e.getPixelRatio(),e.getSize(_),M&&"createProjectionLayer"in XRWebGLBinding.prototype){let Te=null,ue=null,pe=null;v.depth&&(pe=v.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Te=v.stencil?$r:os,ue=v.stencil?Zo:or);const Pe={colorFormat:t.RGBA8,depthFormat:pe,scaleFactor:s};h=this.getBinding(),f=h.createProjectionLayer(Pe),r.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),x=new $n(f.textureWidth,f.textureHeight,{format:Hi,type:hi,depthTexture:new Qo(f.textureWidth,f.textureHeight,ue,void 0,void 0,void 0,void 0,void 0,void 0,Te),stencilBuffer:v.stencil,colorSpace:e.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{const Te={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:s};p=new XRWebGLLayer(r,t,Te),r.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),x=new $n(p.framebufferWidth,p.framebufferHeight,{format:Hi,type:hi,colorSpace:e.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}x.isXRRenderTarget=!0,this.setFoveation(l),u=null,o=await r.requestReferenceSpace(a),te.setContext(r),te.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function O(V){for(let fe=0;fe<V.removed.length;fe++){const Te=V.removed[fe],ue=T.indexOf(Te);ue>=0&&(T[ue]=null,E[ue].disconnect(Te))}for(let fe=0;fe<V.added.length;fe++){const Te=V.added[fe];let ue=T.indexOf(Te);if(ue===-1){for(let Pe=0;Pe<E.length;Pe++)if(Pe>=T.length){T.push(Te),ue=Pe;break}else if(T[Pe]===null){T[Pe]=Te,ue=Pe;break}if(ue===-1)break}const pe=E[ue];pe&&pe.connect(Te)}}function N(V,fe){fe===null?V.matrixWorld.copy(V.matrix):V.matrixWorld.multiplyMatrices(fe.matrixWorld,V.matrix),V.matrixWorldInverse.copy(V.matrixWorld).invert()}this.updateCamera=function(V){if(r===null)return;let fe=V.near,Te=V.far;g.texture!==null&&(g.depthNear>0&&(fe=g.depthNear),g.depthFar>0&&(Te=g.depthFar)),X.near=I.near=b.near=fe,X.far=I.far=b.far=Te,(U!==X.near||q!==X.far)&&(r.updateRenderState({depthNear:X.near,depthFar:X.far}),U=X.near,q=X.far),X.layers.mask=V.layers.mask|6,b.layers.mask=X.layers.mask&-5,I.layers.mask=X.layers.mask&-3;const ue=V.parent,pe=X.cameras;N(X,ue);for(let Pe=0;Pe<pe.length;Pe++)N(pe[Pe],ue);X.projectionMatrix.copy(b.projectionMatrix),X.projectionMatrixInverse.copy(b.projectionMatrixInverse),R===null&&V.isPerspectiveCamera&&(R={camera:V,fov:V.fov,zoom:V.zoom}),D(V,X,ue)};function D(V,fe,Te){Te===null?V.matrix.copy(fe.matrixWorld):(V.matrix.copy(Te.matrixWorld),V.matrix.invert(),V.matrix.multiply(fe.matrixWorld)),V.matrix.decompose(V.position,V.quaternion,V.scale),V.updateMatrixWorld(!0),V.projectionMatrix.copy(fe.projectionMatrix),V.projectionMatrixInverse.copy(fe.projectionMatrixInverse),V.isPerspectiveCamera&&(V.fov=Cp*2*Math.atan(1/V.projectionMatrix.elements[5]),V.zoom=1)}this.getCamera=function(){return X},this.getFoveation=function(){if(!(f===null&&p===null))return l},this.setFoveation=function(V){l=V,f!==null&&(f.fixedFoveation=V),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=V)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(X)},this.getCameraTexture=function(V){return d[V]};let G=null;function Z(V,fe){if(c=fe.getViewerPose(u||o),m=fe,c!==null){const Te=c.views;p!==null&&(e.setRenderTargetFramebuffer(x,p.framebuffer),e.setRenderTarget(x));let ue=!1;Te.length!==X.cameras.length&&(X.cameras.length=0,ue=!0);for(let He=0;He<Te.length;He++){const ot=Te[He];let tt=null;if(p!==null)tt=p.getViewport(ot);else{const wt=h.getViewSubImage(f,ot);tt=wt.viewport,He===0&&(e.setRenderTargetTextures(x,wt.colorTexture,wt.depthStencilTexture),e.setRenderTarget(x))}let Ze=k[He];Ze===void 0&&(Ze=new ci,Ze.layers.enable(He),Ze.viewport=new zt,k[He]=Ze),Ze.matrix.fromArray(ot.transform.matrix),Ze.matrix.decompose(Ze.position,Ze.quaternion,Ze.scale),Ze.projectionMatrix.fromArray(ot.projectionMatrix),Ze.projectionMatrixInverse.copy(Ze.projectionMatrix).invert(),Ze.viewport.set(tt.x,tt.y,tt.width,tt.height),He===0&&(X.matrix.copy(Ze.matrix),X.matrix.decompose(X.position,X.quaternion,X.scale)),ue===!0&&X.cameras.push(Ze)}const pe=r.enabledFeatures;if(pe&&pe.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&M){h=i.getBinding();const He=h.getDepthInformation(Te[0]);He&&He.isValid&&He.texture&&g.init(He,r.renderState)}if(pe&&pe.includes("camera-access")&&M){e.state.unbindTexture(),h=i.getBinding();for(let He=0;He<Te.length;He++){const ot=Te[He].camera;if(ot){let tt=d[ot];tt||(tt=new J1,d[ot]=tt);const Ze=h.getCameraImage(ot);tt.sourceTexture=Ze}}}}for(let Te=0;Te<E.length;Te++){const ue=T[Te],pe=E[Te];ue!==null&&pe!==void 0&&pe.update(ue,fe,u||o)}G&&G(V,fe),fe.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:fe}),m=null}const te=new hy;te.setAnimationLoop(Z),this.setAnimationLoop=function(V){G=V},this.dispose=function(){}}}const Y3=new ft,My=new st;My.set(-1,0,0,0,1,0,0,0,1);function q3(n,e){function t(g,d){g.matrixAutoUpdate===!0&&g.updateMatrix(),d.value.copy(g.matrix)}function i(g,d){d.color.getRGB(g.fogColor.value,oy(n)),d.isFog?(g.fogNear.value=d.near,g.fogFar.value=d.far):d.isFogExp2&&(g.fogDensity.value=d.density)}function r(g,d,v,y,x){d.isNodeMaterial?d.uniformsNeedUpdate=!1:d.isMeshBasicMaterial?s(g,d):d.isMeshLambertMaterial?(s(g,d),d.envMap&&(g.envMapIntensity.value=d.envMapIntensity)):d.isMeshToonMaterial?(s(g,d),h(g,d)):d.isMeshPhongMaterial?(s(g,d),c(g,d),d.envMap&&(g.envMapIntensity.value=d.envMapIntensity)):d.isMeshStandardMaterial?(s(g,d),f(g,d),d.isMeshPhysicalMaterial&&p(g,d,x)):d.isMeshMatcapMaterial?(s(g,d),m(g,d)):d.isMeshDepthMaterial?s(g,d):d.isMeshDistanceMaterial?(s(g,d),M(g,d)):d.isMeshNormalMaterial?s(g,d):d.isLineBasicMaterial?(o(g,d),d.isLineDashedMaterial&&a(g,d)):d.isPointsMaterial?l(g,d,v,y):d.isSpriteMaterial?u(g,d):d.isShadowMaterial?(g.color.value.copy(d.color),g.opacity.value=d.opacity):d.isShaderMaterial&&(d.uniformsNeedUpdate=!1)}function s(g,d){g.opacity.value=d.opacity,d.color&&g.diffuse.value.copy(d.color),d.emissive&&g.emissive.value.copy(d.emissive).multiplyScalar(d.emissiveIntensity),d.map&&(g.map.value=d.map,t(d.map,g.mapTransform)),d.alphaMap&&(g.alphaMap.value=d.alphaMap,t(d.alphaMap,g.alphaMapTransform)),d.bumpMap&&(g.bumpMap.value=d.bumpMap,t(d.bumpMap,g.bumpMapTransform),g.bumpScale.value=d.bumpScale,d.side===Nn&&(g.bumpScale.value*=-1)),d.normalMap&&(g.normalMap.value=d.normalMap,t(d.normalMap,g.normalMapTransform),g.normalScale.value.copy(d.normalScale),d.side===Nn&&g.normalScale.value.negate()),d.displacementMap&&(g.displacementMap.value=d.displacementMap,t(d.displacementMap,g.displacementMapTransform),g.displacementScale.value=d.displacementScale,g.displacementBias.value=d.displacementBias),d.emissiveMap&&(g.emissiveMap.value=d.emissiveMap,t(d.emissiveMap,g.emissiveMapTransform)),d.specularMap&&(g.specularMap.value=d.specularMap,t(d.specularMap,g.specularMapTransform)),d.alphaTest>0&&(g.alphaTest.value=d.alphaTest);const v=e.get(d),y=v.envMap,x=v.envMapRotation;y&&(g.envMap.value=y,g.envMapRotation.value.setFromMatrix4(Y3.makeRotationFromEuler(x)).transpose(),y.isCubeTexture&&y.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(My),g.reflectivity.value=d.reflectivity,g.ior.value=d.ior,g.refractionRatio.value=d.refractionRatio),d.lightMap&&(g.lightMap.value=d.lightMap,g.lightMapIntensity.value=d.lightMapIntensity,t(d.lightMap,g.lightMapTransform)),d.aoMap&&(g.aoMap.value=d.aoMap,g.aoMapIntensity.value=d.aoMapIntensity,t(d.aoMap,g.aoMapTransform))}function o(g,d){g.diffuse.value.copy(d.color),g.opacity.value=d.opacity,d.map&&(g.map.value=d.map,t(d.map,g.mapTransform))}function a(g,d){g.dashSize.value=d.dashSize,g.totalSize.value=d.dashSize+d.gapSize,g.scale.value=d.scale}function l(g,d,v,y){g.diffuse.value.copy(d.color),g.opacity.value=d.opacity,g.size.value=d.size*v,g.scale.value=y*.5,d.map&&(g.map.value=d.map,t(d.map,g.uvTransform)),d.alphaMap&&(g.alphaMap.value=d.alphaMap,t(d.alphaMap,g.alphaMapTransform)),d.alphaTest>0&&(g.alphaTest.value=d.alphaTest)}function u(g,d){g.diffuse.value.copy(d.color),g.opacity.value=d.opacity,g.rotation.value=d.rotation,d.map&&(g.map.value=d.map,t(d.map,g.mapTransform)),d.alphaMap&&(g.alphaMap.value=d.alphaMap,t(d.alphaMap,g.alphaMapTransform)),d.alphaTest>0&&(g.alphaTest.value=d.alphaTest)}function c(g,d){g.specular.value.copy(d.specular),g.shininess.value=Math.max(d.shininess,1e-4)}function h(g,d){d.gradientMap&&(g.gradientMap.value=d.gradientMap)}function f(g,d){g.metalness.value=d.metalness,d.metalnessMap&&(g.metalnessMap.value=d.metalnessMap,t(d.metalnessMap,g.metalnessMapTransform)),g.roughness.value=d.roughness,d.roughnessMap&&(g.roughnessMap.value=d.roughnessMap,t(d.roughnessMap,g.roughnessMapTransform)),d.envMap&&(g.envMapIntensity.value=d.envMapIntensity)}function p(g,d,v){g.ior.value=d.ior,d.diffuseRoughness>0&&(g.diffuseRoughness.value=d.diffuseRoughness,d.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=d.diffuseRoughnessMap,t(d.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),d.sheen>0&&(g.sheenColor.value.copy(d.sheenColor).multiplyScalar(d.sheen),g.sheenRoughness.value=d.sheenRoughness,d.sheenColorMap&&(g.sheenColorMap.value=d.sheenColorMap,t(d.sheenColorMap,g.sheenColorMapTransform)),d.sheenRoughnessMap&&(g.sheenRoughnessMap.value=d.sheenRoughnessMap,t(d.sheenRoughnessMap,g.sheenRoughnessMapTransform))),d.clearcoat>0&&(g.clearcoat.value=d.clearcoat,g.clearcoatRoughness.value=d.clearcoatRoughness,d.clearcoatMap&&(g.clearcoatMap.value=d.clearcoatMap,t(d.clearcoatMap,g.clearcoatMapTransform)),d.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=d.clearcoatRoughnessMap,t(d.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),d.clearcoatNormalMap&&(g.clearcoatNormalMap.value=d.clearcoatNormalMap,t(d.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(d.clearcoatNormalScale),d.side===Nn&&g.clearcoatNormalScale.value.negate())),d.dispersion>0&&(g.dispersion.value=d.dispersion),d.retroreflectivity>0&&(g.retroreflectivity.value=d.retroreflectivity),d.iridescence>0&&(g.iridescence.value=d.iridescence,g.iridescenceIOR.value=d.iridescenceIOR,g.iridescenceThicknessMinimum.value=d.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=d.iridescenceThicknessMaximum,d.iridescenceMap&&(g.iridescenceMap.value=d.iridescenceMap,t(d.iridescenceMap,g.iridescenceMapTransform)),d.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=d.iridescenceThicknessMap,t(d.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),d.transmission>0&&(g.transmission.value=d.transmission,g.transmissionSamplerMap.value=v.texture,g.transmissionSamplerSize.value.set(v.width,v.height),d.transmissionMap&&(g.transmissionMap.value=d.transmissionMap,t(d.transmissionMap,g.transmissionMapTransform)),g.thickness.value=d.thickness,d.thicknessMap&&(g.thicknessMap.value=d.thicknessMap,t(d.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=d.attenuationDistance,g.attenuationColor.value.copy(d.attenuationColor)),d.anisotropy>0&&(g.anisotropyVector.value.set(d.anisotropy*Math.cos(d.anisotropyRotation),d.anisotropy*Math.sin(d.anisotropyRotation)),d.anisotropyMap&&(g.anisotropyMap.value=d.anisotropyMap,t(d.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=d.specularIntensity,g.specularColor.value.copy(d.specularColor),d.specularColorMap&&(g.specularColorMap.value=d.specularColorMap,t(d.specularColorMap,g.specularColorMapTransform)),d.specularIntensityMap&&(g.specularIntensityMap.value=d.specularIntensityMap,t(d.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,d){d.matcap&&(g.matcap.value=d.matcap)}function M(g,d){const v=e.get(d).light;g.referencePosition.value.setFromMatrixPosition(v.matrixWorld),g.nearDistance.value=v.shadow.camera.near,g.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:r}}function $3(n,e,t,i){let r={},s={};function o(v,y){const x=y.program;i.uniformBlockBinding(v,x,r[v.id])}function a(v,y){let x=r[v.id];x===void 0&&(m(v),x=l(v),r[v.id]=x,v.addEventListener("dispose",g));const E=y.program;i.updateUBOMapping(v,E);const T=e.render.frame;s[v.id]!==T&&(u(v),s[v.id]=T)}function l(v){const y=n.createBuffer(),x=v.__size,E=v.usage;return n.bindBuffer(n.UNIFORM_BUFFER,y),n.bufferData(n.UNIFORM_BUFFER,x,E),n.bindBuffer(n.UNIFORM_BUFFER,null),y}function u(v){const y=r[v.id],x=v.uniforms,E=v.__cache;n.bindBuffer(n.UNIFORM_BUFFER,y);for(let T=0,_=x.length;T<_;T++){const S=x[T];if(Array.isArray(S))for(let R=0,b=S.length;R<b;R++)c(S[R],T,R,E);else c(S,T,0,E)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function c(v,y,x,E){if(f(v,y,x,E)===!0){const T=v.__offset,_=v.value;if(Array.isArray(_)){let S=0;for(let R=0;R<_.length;R++){const b=_[R],I=M(b,!0);h(b,v.__data,S),S+=I.storage/Float32Array.BYTES_PER_ELEMENT}}else h(_,v.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,T,v.__data)}}function h(v,y,x){typeof v=="number"||typeof v=="boolean"?y[x]=v:v.isMatrix3?(y[x]=v.elements[0],y[x+1]=v.elements[1],y[x+2]=v.elements[2],y[x+3]=0,y[x+4]=v.elements[3],y[x+5]=v.elements[4],y[x+6]=v.elements[5],y[x+7]=0,y[x+8]=v.elements[6],y[x+9]=v.elements[7],y[x+10]=v.elements[8],y[x+11]=0):ArrayBuffer.isView(v)?y.set(v.subarray(0,y.length-x),x):v.toArray(y,x)}function f(v,y,x,E){const T=v.value,_=y+"_"+x;if(Array.isArray(T)){E[_]===void 0&&(E[_]=[]);const S=E[_];let R=!1;for(let b=0;b<T.length;b++)p(T[b],S,b)===!0&&(R=!0);return R}return p(T,E,_)}function p(v,y,x){if(y[x]===void 0)return typeof v=="number"||typeof v=="boolean"?y[x]=v:ArrayBuffer.isView(v)?y[x]=v.slice():y[x]=v.clone(),!0;{const E=y[x];if(typeof v=="number"||typeof v=="boolean"){if(E!==v)return y[x]=v,!0}else{if(ArrayBuffer.isView(v))return!0;if(E.equals(v)===!1)return E.copy(v),!0}}return!1}function m(v){const y=v.uniforms;let x=0;const E=16;for(let _=0,S=y.length;_<S;_++){const R=Array.isArray(y[_])?y[_]:[y[_]];for(let b=0,I=R.length;b<I;b++){const k=R[b],X=Array.isArray(k.value)?k.value:[k.value],U=Array.isArray(y[_])||Array.isArray(k.value);let q=x;for(let Y=0,O=X.length;Y<O;Y++){const N=X[Y],D=M(N,U),G=x%E,Z=G%D.boundary,te=G+Z;x+=Z,te!==0&&E-te<D.storage&&(x+=E-te),Y===0&&(q=x),x+=D.storage}const ee=k.type==="int"?Int32Array:k.type==="uint"?Uint32Array:Float32Array;k.__data=new ee((x-q)/Float32Array.BYTES_PER_ELEMENT),k.__offset=q}}const T=x%E;return T>0&&(x+=E-T),v.__size=x,v.__cache={},this}function M(v,y){const x={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(x.boundary=4,x.storage=4):v.isVector2?(x.boundary=8,x.storage=8):v.isVector3||v.isColor?(x.boundary=16,x.storage=12):v.isVector4?(x.boundary=16,x.storage=16):v.isMatrix3?(x.boundary=16,x.storage=48):v.isMatrix4?(x.boundary=16,x.storage=64):v.isTexture?et("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(v)?(x.boundary=16,x.storage=v.byteLength):et("WebGLRenderer: Unsupported uniform value type.",v),y===!0&&(x.boundary=16,x.storage=Math.ceil(x.storage/16)*16),x}function g(v){const y=v.target;y.removeEventListener("dispose",g),n.deleteBuffer(r[y.id]),delete r[y.id],delete s[y.id]}function d(){for(const v in r)n.deleteBuffer(r[v]);r={},s={}}return{bind:o,update:a,dispose:d}}const K3=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let Zi=null;function Z3(){return Zi===null&&(Zi=new Qm(K3,16,16,Hs,qn),Zi.name="DFG_LUT",Zi.minFilter=Ln,Zi.magFilter=Ln,Zi.wrapS=zi,Zi.wrapT=zi,Zi.generateMipmaps=!1,Zi.needsUpdate=!0),Zi}class J3{constructor(e={}){const{canvas:t=Ow(),context:i=null,depth:r=!0,stencil:s=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:u=!1,powerPreference:c="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:f=!1,outputBufferType:p=hi}=e;this.isWebGLRenderer=!0;let m;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=i.getContextAttributes().alpha}else m=o;const M=p,g=new Set([qm,Ym,Xm]),d=new Set([hi,or,Al,Zo,Gm,Vm]),v=new Uint32Array(4),y=new Int32Array(4),x={textures:[],min:[],max:[],resolution:[]};let E=null,T=null;const _=[],S=[];let R=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Sr,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const b=this;let I=!1,k=null,X=null,U=null,q=null;this._outputColorSpace=Wn;let ee=0,Y=0,O=null,N=-1,D=null;const G=new zt,Z=new zt;let te=null;const V=new De(0);let fe=0,Te=t.width,ue=t.height,pe=1,Pe=null,Ke=null;const He=new zt(0,0,Te,ue),ot=new zt(0,0,Te,ue);let tt=!1;const Ze=new Rl,wt=new jm;let Et=!1,Ye=!1;const dt=new ft,Xt=new C,ie=new zt,Ae={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Be=!1;function $e(){return O===null?pe:1}let B=i;function ut(w,L){return t.getContext(w,L)}let qe,Xe,ce,it,Ce,We,P,A,J,he,ae,Me,Se,se,oe,me,F,re,ne,be,_e,z,j;try{const w={alpha:!0,depth:r,stencil:s,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:u,powerPreference:c,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${Dm}`),t.addEventListener("webglcontextlost",ge,!1),t.addEventListener("webglcontextrestored",Ue,!1),t.addEventListener("webglcontextcreationerror",ye,!1),B===null){const L="webgl2";if(B=ut(L,w),B===null)throw ut(L)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}le()}catch(w){throw t.removeEventListener("webglcontextlost",ge,!1),t.removeEventListener("webglcontextrestored",Ue,!1),t.removeEventListener("webglcontextcreationerror",ye,!1),Mt("WebGLRenderer: "+w.message),w}function le(){qe=new eb(B),qe.init(),_e=new H3(B,qe),Xe=new VA(B,qe,e,_e),ce=new z3(B,qe),Xe.reversedDepthBuffer&&f&&ce.buffers.depth.setReversed(!0),X=B.createFramebuffer(),U=B.createFramebuffer(),q=B.createFramebuffer(),it=new ib(B),Ce=new T3,We=new B3(B,qe,ce,Ce,Xe,_e,it),P=new jA(b),A=new sT(B),z=new HA(B,A),J=new tb(B,A,it,z),he=new sb(B,J,A,z,it),re=new rb(B,Xe,We),oe=new WA(Ce),ae=new E3(b,P,qe,Xe,z,oe),Me=new q3(b,Ce),Se=new b3,se=new N3(qe),F=new BA(b,P,ce,he,m,l),me=new k3(b,he,Xe),j=new $3(B,it,Xe,ce),ne=new GA(B,qe,it),be=new nb(B,qe,it),it.programs=ae.programs,b.capabilities=Xe,b.extensions=qe,b.properties=Ce,b.renderLists=Se,b.shadowMap=me,b.state=ce,b.info=it}M!==hi&&(R=new ab(M,t.width,t.height,a,r,s));const K=new X3(b,B);this.xr=K,this.getContext=function(){return B},this.getContextAttributes=function(){return B.getContextAttributes()},this.forceContextLoss=function(){const w=qe.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){const w=qe.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return pe},this.setPixelRatio=function(w){w!==void 0&&(pe=w,this.setSize(Te,ue,!1))},this.getSize=function(w){return w.set(Te,ue)},this.setSize=function(w,L,$=!0){if(K.isPresenting){et("WebGLRenderer: Can't change size while VR device is presenting.");return}Te=w,ue=L,t.width=Math.floor(w*pe),t.height=Math.floor(L*pe),$===!0&&(t.style.width=w+"px",t.style.height=L+"px"),R!==null&&R.setSize(t.width,t.height),this.setViewport(0,0,w,L)},this.getDrawingBufferSize=function(w){return w.set(Te*pe,ue*pe).floor()},this.setDrawingBufferSize=function(w,L,$){Te=w,ue=L,pe=$,t.width=Math.floor(w*$),t.height=Math.floor(L*$),this.setViewport(0,0,w,L)},this.setEffects=function(w){if(M===hi){Mt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(w){for(let L=0;L<w.length;L++)if(w[L].isOutputPass===!0){et("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}R.setEffects(w||[])},this.getCurrentViewport=function(w){return w.copy(G)},this.getViewport=function(w){return w.copy(He)},this.setViewport=function(w,L,$,H){w.isVector4?He.set(w.x,w.y,w.z,w.w):He.set(w,L,$,H),ce.viewport(G.copy(He).multiplyScalar($e()).round())},this.getScissor=function(w){return w.copy(ot)},this.setScissor=function(w,L,$,H){w.isVector4?ot.set(w.x,w.y,w.z,w.w):ot.set(w,L,$,H),ce.scissor(Z.copy(ot).multiplyScalar($e()).round())},this.getScissorTest=function(){return tt},this.setScissorTest=function(w){ce.setScissorTest(tt=w)},this.setOpaqueSort=function(w){Pe=w},this.setTransparentSort=function(w){Ke=w},this.getClearColor=function(w){return w.copy(F.getClearColor())},this.setClearColor=function(){F.setClearColor(...arguments)},this.getClearAlpha=function(){return F.getClearAlpha()},this.setClearAlpha=function(){F.setClearAlpha(...arguments)},this.clear=function(w=!0,L=!0,$=!0){let H=0;if(w){let W=!1;if(O!==null){const ve=O.texture.format;W=g.has(ve)}if(W){const ve=O.texture.type,Re=d.has(ve),de=F.getClearColor(),xe=F.getClearAlpha(),Fe=de.r,je=de.g,nt=de.b;Re?(v[0]=Fe,v[1]=je,v[2]=nt,v[3]=xe,B.clearBufferuiv(B.COLOR,0,v)):(y[0]=Fe,y[1]=je,y[2]=nt,y[3]=xe,B.clearBufferiv(B.COLOR,0,y))}else H|=B.COLOR_BUFFER_BIT}L&&(H|=B.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),$&&(H|=B.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),H!==0&&B.clear(H)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(w){w.setRenderer(this),k=w},this.dispose=function(){t.removeEventListener("webglcontextlost",ge,!1),t.removeEventListener("webglcontextrestored",Ue,!1),t.removeEventListener("webglcontextcreationerror",ye,!1),F.dispose(),Se.dispose(),se.dispose(),We.dispose(),Ce.dispose(),P.dispose(),he.dispose(),J.dispose(),z.dispose(),j.dispose(),ae.dispose(),K.dispose(),K.removeEventListener("sessionstart",Ci),K.removeEventListener("sessionend",si),qt.stop()};function ge(w){w.preventDefault(),Wc("WebGLRenderer: Context Lost."),I=!0}function Ue(){Wc("WebGLRenderer: Context Restored."),I=!1;const w=it.autoReset,L=me.enabled,$=me.autoUpdate,H=me.needsUpdate,W=me.type;le(),it.autoReset=w,me.enabled=L,me.autoUpdate=$,me.needsUpdate=H,me.type=W}function ye(w){Mt("WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function at(w){const L=w.target;L.removeEventListener("dispose",at),bt(L)}function bt(w){Lt(w),Ce.remove(w)}function Lt(w){const L=Ce.get(w).programs;L!==void 0&&(L.forEach(function($){ae.releaseProgram($)}),w.isShaderMaterial&&ae.releaseShaderCache(w))}this.renderBufferDirect=function(w,L,$,H,W,ve){L===null&&(L=Ae);const Re=W.isMesh&&W.matrixWorld.determinantAffine()<0,de=Ch(w,L,$,H,W);ce.setMaterial(H,Re);let xe=$.index,Fe=1;if(H.wireframe===!0){if(xe=J.getWireframeAttribute($),xe===void 0)return;Fe=2}const je=$.drawRange,nt=$.attributes.position;let Oe=je.start*Fe,lt=(je.start+je.count)*Fe;ve!==null&&(Oe=Math.max(Oe,ve.start*Fe),lt=Math.min(lt,(ve.start+ve.count)*Fe)),xe!==null?(Oe=Math.max(Oe,0),lt=Math.min(lt,xe.count)):nt!=null&&(Oe=Math.max(Oe,0),lt=Math.min(lt,nt.count));const Qt=lt-Oe;if(Qt<0||Qt===1/0)return;z.setup(W,H,de,$,xe);let It,Pt=ne;if(xe!==null&&(It=A.get(xe),Pt=be,Pt.setIndex(It)),W.isMesh)H.wireframe===!0?(ce.setLineWidth(H.wireframeLinewidth*$e()),Pt.setMode(B.LINES)):Pt.setMode(B.TRIANGLES);else if(W.isLine){let Sn=H.linewidth;Sn===void 0&&(Sn=1),ce.setLineWidth(Sn*$e()),W.isLineSegments?Pt.setMode(B.LINES):W.isLineLoop?Pt.setMode(B.LINE_LOOP):Pt.setMode(B.LINE_STRIP)}else W.isPoints?Pt.setMode(B.POINTS):W.isSprite&&Pt.setMode(B.TRIANGLES);if(W.isBatchedMesh)if(qe.get("WEBGL_multi_draw"))Pt.renderMultiDraw(W._multiDrawStarts,W._multiDrawCounts,W._multiDrawCount);else{const Sn=W._multiDrawStarts,Ge=W._multiDrawCounts,On=W._multiDrawCount,St=xe?A.get(xe).bytesPerElement:1,ps=Ce.get(H).currentProgram.getUniforms();for(let wn=0;wn<On;wn++)ps.setValue(B,"_gl_DrawID",wn),Pt.render(Sn[wn]/St,Ge[wn])}else if(W.isInstancedMesh)Pt.renderInstances(Oe,Qt,W.count);else if($.isInstancedBufferGeometry){const Sn=$._maxInstanceCount!==void 0?$._maxInstanceCount:1/0,Ge=Math.min($.instanceCount,Sn);Pt.renderInstances(Oe,Qt,Ge)}else Pt.render(Oe,Qt)};function Yt(w,L,$,H){k!==null&&w.isNodeMaterial&&k.setObject(H,w),Et===!0&&oe.setState(w,$,!1),w.transparent===!0&&w.side===Kt&&w.forceSinglePass===!1?(w.side=Nn,w.needsUpdate=!0,ds(w,L,H),w.side=Bs,w.needsUpdate=!0,ds(w,L,H),w.side=Kt):ds(w,L,H)}this.compile=function(w,L,$=null){$===null&&($=w),k!==null&&k.renderStart(w,L,$),T=se.get($),T.init(L),S.push(T),$.traverseVisible(function(W){W.isLight&&W.layers.test(L.layers)&&(T.pushLight(W),W.castShadow&&T.pushShadow(W))}),w!==$&&w.traverseVisible(function(W){W.isLight&&W.layers.test(L.layers)&&(T.pushLight(W),W.castShadow&&T.pushShadow(W))}),T.setupLights(),k!==null&&k.updateLights(T.state.lightsArray),Ye=this.localClippingEnabled,Et=oe.init(this.clippingPlanes,Ye),Et===!0&&oe.setGlobalState(this.clippingPlanes,L),k!==null&&me.render(T.state.shadowsArray,$,L);const H=new Set;return w.traverse(function(W){if(!(W.isMesh||W.isPoints||W.isLine||W.isSprite))return;const ve=W.material;if(ve)if(Array.isArray(ve))for(let Re=0;Re<ve.length;Re++){const de=ve[Re];Yt(de,$,L,W),H.add(de)}else Yt(ve,$,L,W),H.add(ve)}),T=S.pop(),k!==null&&k.renderEnd(),H},this.compileAsync=function(w,L,$=null){const H=this.compile(w,L,$);return new Promise(W=>{function ve(){if(H.forEach(function(Re){const xe=Ce.get(Re).currentProgram;(xe===void 0||xe.isReady())&&H.delete(Re)}),H.size===0){W(w);return}setTimeout(ve,10)}qe.get("KHR_parallel_shader_compile")!==null?ve():setTimeout(ve,10)})};let pn=null;function Mn(w){pn&&pn(w)}function Ci(){qt.stop()}function si(){qt.start()}const qt=new hy;qt.setAnimationLoop(Mn),typeof self<"u"&&qt.setContext(self),this.setAnimationLoop=function(w){pn=w,K.setAnimationLoop(w),w===null?qt.stop():qt.start()},K.addEventListener("sessionstart",Ci),K.addEventListener("sessionend",si),this.render=function(w,L){if(L!==void 0&&L.isCamera!==!0){Mt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(I===!0)return;k!==null&&k.renderStart(w,L);const $=K.enabled===!0&&K.isPresenting===!0,H=R!==null&&(O===null||$)&&R.begin(b,O);if(w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),L.parent===null&&L.matrixWorldAutoUpdate===!0&&L.updateMatrixWorld(),K.enabled===!0&&K.isPresenting===!0&&(R===null||R.isCompositing()===!1)&&(K.cameraAutoUpdate===!0&&K.updateCamera(L),L=K.getCamera()),w.isScene===!0&&w.onBeforeRender(b,w,L,O),T=se.get(w,S.length),T.init(L),T.state.textureUnits=We.getTextureUnits(),S.push(T),dt.multiplyMatrices(L.projectionMatrix,L.matrixWorldInverse),L.isArrayCamera?wt.setFromArrayCamera(L):Ze.setFromProjectionMatrix(dt,Gi,L.reversedDepth),Ye=this.localClippingEnabled,Et=oe.init(this.clippingPlanes,Ye),E=Se.get(w,_.length),E.init(),_.push(E),this.info.render.frame++,K.enabled===!0&&K.isPresenting===!0){const Re=b.xr.getDepthSensingMesh();Re!==null&&Fn(Re,L,-1/0,b.sortObjects)}Fn(w,L,0,b.sortObjects),E.finish(),k!==null&&k.updateLights(T.state.lightsArray),b.sortObjects===!0&&E.sort(Pe,Ke),Be=K.enabled===!1||K.isPresenting===!1||K.hasDepthSensing()===!1,Be&&F.addToRenderList(E,w),this.info.autoReset===!0&&this.info.reset(),Et===!0&&oe.beginShadows();const W=T.state.shadowsArray;if(me.render(W,w,L),Et===!0&&oe.endShadows(),(H&&R.hasRenderPass())===!1){const Re=E.opaque,de=E.transmissive;if(T.setupLights(),L.isArrayCamera){const xe=L.cameras;if(de.length>0)for(let Fe=0,je=xe.length;Fe<je;Fe++){const nt=xe[Fe];Qn(Re,de,w,nt)}Be&&F.render(w);for(let Fe=0,je=xe.length;Fe<je;Fe++){const nt=xe[Fe];Jn(E,w,nt,nt.viewport)}}else de.length>0&&Qn(Re,de,w,L),Be&&F.render(w),Jn(E,w,L)}O!==null&&Y===0&&(We.updateMultisampleRenderTarget(O),We.updateRenderTargetMipmap(O)),H&&R.end(b),w.isScene===!0&&w.onAfterRender(b,w,L),z.resetDefaultState(),N=-1,D=null,S.pop(),S.length>0?(T=S[S.length-1],We.setTextureUnits(T.state.textureUnits),Et===!0&&oe.setGlobalState(b.clippingPlanes,T.state.camera)):T=null,_.pop(),_.length>0?E=_[_.length-1]:E=null,k!==null&&k.renderEnd()};function Fn(w,L,$,H){if(w.visible===!1)return;if(w.layers.test(L.layers)){if(w.isGroup)$=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(L);else if(w.isLight)T.pushLight(w),w.castShadow&&T.pushShadow(w);else if(w.isSprite){const Re=L.isArrayCamera?wt:Ze;if(!w.frustumCulled||w.intersectsFrustum(Re)){H&&ie.setFromMatrixPosition(w.matrixWorld).applyMatrix4(dt);const de=he.update(w),xe=w.material;xe.visible&&E.push(w,de,xe,$,ie.z,null,L)}}else if(w.isMesh||w.isLine||w.isPoints){const Re=L.isArrayCamera?wt:Ze;if(!w.frustumCulled||w.intersectsFrustum(Re)){const de=he.update(w),xe=w.material;if(H&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),ie.copy(w.boundingSphere.center)):(de.boundingSphere===null&&de.computeBoundingSphere(),ie.copy(de.boundingSphere.center)),ie.applyMatrix4(w.matrixWorld).applyMatrix4(dt)),Array.isArray(xe)){const Fe=de.groups;for(let je=0,nt=Fe.length;je<nt;je++){const Oe=Fe[je],lt=xe[Oe.materialIndex];lt&&lt.visible&&E.push(w,de,lt,$,ie.z,Oe,L)}}else xe.visible&&E.push(w,de,xe,$,ie.z,null,L)}}}const ve=w.children;for(let Re=0,de=ve.length;Re<de;Re++)Fn(ve[Re],L,$,H)}function Jn(w,L,$,H){const{opaque:W,transmissive:ve,transparent:Re}=w;T.setupLightsView($),Et===!0&&oe.setGlobalState(b.clippingPlanes,$),H&&ce.viewport(G.copy(H)),W.length>0&&oi(W,L,$),ve.length>0&&oi(ve,L,$),Re.length>0&&oi(Re,L,$),ce.buffers.depth.setTest(!0),ce.buffers.depth.setMask(!0),ce.buffers.color.setMask(!0),ce.setPolygonOffset(!1)}function Qn(w,L,$,H){if(($.isScene===!0?$.overrideMaterial:null)!==null)return;if(T.state.transmissionRenderTarget[H.id]===void 0){const Oe=qe.has("EXT_color_buffer_half_float")||qe.has("EXT_color_buffer_float");T.state.transmissionRenderTarget[H.id]=new $n(1,1,{generateMipmaps:!0,type:Oe?qn:hi,minFilter:qr,samples:Math.max(4,Xe.samples),stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:vt.workingColorSpace})}const ve=T.state.transmissionRenderTarget[H.id],Re=H.viewport||G;ve.setSize(Re.z*b.transmissionResolutionScale,Re.w*b.transmissionResolutionScale);const de=b.getRenderTarget(),xe=b.getActiveCubeFace(),Fe=b.getActiveMipmapLevel();b.setRenderTarget(ve),b.getClearColor(V),fe=b.getClearAlpha(),fe<1&&b.setClearColor(16777215,.5),b.clear(),Be&&F.render($);const je=b.toneMapping;b.toneMapping=Sr;const nt=H.viewport;if(H.viewport!==void 0&&(H.viewport=void 0),T.setupLightsView(H),Et===!0&&oe.setGlobalState(b.clippingPlanes,H),oi(w,$,H),We.updateMultisampleRenderTarget(ve),We.updateRenderTargetMipmap(ve),qe.has("WEBGL_multisampled_render_to_texture")===!1){let Oe=!1;for(let lt=0,Qt=L.length;lt<Qt;lt++){const It=L[lt],{object:Pt,geometry:Sn,material:Ge,group:On}=It;if(Ge.side===Kt&&Pt.layers.test(H.layers)){const St=Ge.side;Ge.side=Nn,Ge.needsUpdate=!0,Js(Pt,$,H,Sn,Ge,On),Ge.side=St,Ge.needsUpdate=!0,Oe=!0}}Oe===!0&&(We.updateMultisampleRenderTarget(ve),We.updateRenderTargetMipmap(ve))}b.setRenderTarget(de,xe,Fe),b.setClearColor(V,fe),nt!==void 0&&(H.viewport=nt),b.toneMapping=je}function oi(w,L,$){const H=L.isScene===!0?L.overrideMaterial:null;for(let W=0,ve=w.length;W<ve;W++){const Re=w[W],{object:de,geometry:xe,group:Fe}=Re;let je=Re.material;je.allowOverride===!0&&H!==null&&(je=H),de.layers.test($.layers)&&Js(de,L,$,xe,je,Fe)}}function Js(w,L,$,H,W,ve){k!==null&&W.isNodeMaterial&&k.setObject(w,W),w.onBeforeRender(b,L,$,H,W,ve),w.modelViewMatrix.multiplyMatrices($.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),W.onBeforeRender(b,L,$,H,w,ve),W.transparent===!0&&W.side===Kt&&W.forceSinglePass===!1?(W.side=Nn,W.needsUpdate=!0,b.renderBufferDirect($,L,H,W,w,ve),W.side=Bs,W.needsUpdate=!0,b.renderBufferDirect($,L,H,W,w,ve),W.side=Kt):b.renderBufferDirect($,L,H,W,w,ve),w.onAfterRender(b,L,$,H,W,ve)}function ua(w){let L=0;for(const $ of w)$.texture!==null&&L++;return L}function ds(w,L,$){L.isScene!==!0&&(L=Ae);const H=Ce.get(w),W=T.state.lights,ve=T.state.shadowsArray,Re=W.state.version,de=ae.getParameters(w,W.state,ve,L,$,T.state.lightProbeGridArray),xe=ae.getProgramCacheKey(de);let Fe=H.programs;H.environment=w.isMeshStandardMaterial||w.isMeshLambertMaterial||w.isMeshPhongMaterial?L.environment:null,H.fog=L.fog;const je=w.isMeshStandardMaterial||w.isMeshLambertMaterial&&!w.envMap||w.isMeshPhongMaterial&&!w.envMap;H.envMap=P.get(w.envMap||H.environment,je),H.envMapRotation=H.environment!==null&&w.envMap===null?L.environmentRotation:w.envMapRotation,Fe===void 0&&(w.addEventListener("dispose",at),Fe=new Map,H.programs=Fe,H.programVariants=new Map);let nt=Fe.get(xe);if(nt!==void 0){if(H.currentProgram===nt&&H.lightsStateVersion===Re)return ca(w,de),nt}else de.uniforms=ae.getUniforms(w),k!==null&&w.isNodeMaterial&&k.build(w,$,de),w.onBeforeCompile(de,b),nt=ae.acquireProgram(de,xe),Fe.set(xe,nt),H.uniforms=de.uniforms;const Oe=H.uniforms;return(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)&&(Oe.clippingPlanes=oe.uniform),ca(w,de),H.needsLights=Ph(w),H.lightsStateVersion=Re,H.needsLights&&(Oe.ambientLightColor.value=W.state.ambient,Oe.lightProbe.value=W.state.probe,Oe.sunLights.value=W.state.sun,Oe.sunLightShadows.value=W.state.sunShadow,Oe.directionalLights.value=W.state.directional,Oe.directionalLightShadows.value=W.state.directionalShadow,Oe.spotLights.value=W.state.spot,Oe.spotLightShadows.value=W.state.spotShadow,Oe.rectAreaLights.value=W.state.rectArea,Oe.ltc_1.value=W.state.rectAreaLTC1,Oe.ltc_2.value=W.state.rectAreaLTC2,Oe.pointLights.value=W.state.point,Oe.pointLightShadows.value=W.state.pointShadow,Oe.hemisphereLights.value=W.state.hemi,Oe.sunShadowMatrix.value=W.state.sunShadowMatrix,Oe.sunShadowCascade.value=W.state.sunShadowCascade,Oe.directionalShadowMatrix.value=W.state.directionalShadowMatrix,Oe.spotLightMatrix.value=W.state.spotLightMatrix,Oe.spotLightMap.value=W.state.spotLightMap,Oe.pointShadowMatrix.value=W.state.pointShadowMatrix),H.numLightProbeGrids=ua(T.state.lightProbeGridArray),H.currentProgram=nt,H.uniformsList=null,nt}function Ri(w,L,$,H,W){const ve=Ce.get(w),Re=ve.currentProgram.id+","+H+","+W;let de=ve.programVariants.get(Re);return de===void 0?(de=ds(w,L,$),ve.programVariants.set(Re,de)):(ve.currentProgram=de,ve.uniformsList=null,ve.outputColorSpace=H,ve.toneMapping=W),de}function Pi(w){if(w.uniformsList===null){const L=w.currentProgram.getUniforms();w.uniformsList=fc.seqWithValue(L.seq,w.uniforms)}return w.uniformsList}function ca(w,L){const $=Ce.get(w);$.outputColorSpace=L.outputColorSpace,$.batching=L.batching,$.batchingColor=L.batchingColor,$.instancing=L.instancing,$.instancingColor=L.instancingColor,$.instancingMorph=L.instancingMorph,$.skinning=L.skinning,$.morphTargets=L.morphTargets,$.morphNormals=L.morphNormals,$.morphColors=L.morphColors,$.morphTargetsCount=L.morphTargetsCount,$.numClippingPlanes=L.numClippingPlanes,$.numIntersection=L.numClipIntersection,$.vertexAlphas=L.vertexAlphas,$.vertexTangents=L.vertexTangents,$.toneMapping=L.toneMapping}function Ch(w,L,$,H,W){L.isScene!==!0&&(L=Ae),We.resetTextureUnits();const ve=L.fog,Re=H.isMeshStandardMaterial||H.isMeshLambertMaterial||H.isMeshPhongMaterial?L.environment:null,de=O===null?b.outputColorSpace:O.isXRRenderTarget===!0?O.texture.colorSpace:vt.workingColorSpace,xe=H.isMeshStandardMaterial||H.isMeshLambertMaterial&&!H.envMap||H.isMeshPhongMaterial&&!H.envMap,Fe=P.get(H.envMap||Re,xe),je=H.vertexColors===!0&&!!$.attributes.color&&$.attributes.color.itemSize===4,nt=!!$.attributes.tangent&&(!!H.normalMap||H.anisotropy>0),Oe=!!$.morphAttributes.position,lt=!!$.morphAttributes.normal,Qt=!!$.morphAttributes.color;let It=Sr;H.toneMapped&&(O===null||O.isXRRenderTarget===!0)&&(It=b.toneMapping);const Pt=$.morphAttributes.position||$.morphAttributes.normal||$.morphAttributes.color,Sn=Pt!==void 0?Pt.length:0,Ge=Ce.get(H),On=T.state.lights;if(Et===!0&&(Ye===!0||w!==D)){const Bt=w===D&&H.id===N;oe.setState(H,w,Bt)}let St=!1,ps=!1;H.version===Ge.__version?Ge.needsLights&&Ge.lightsStateVersion!==On.state.version||W.isBatchedMesh&&Ge.batching===!1||!W.isBatchedMesh&&Ge.batching===!0||W.isBatchedMesh&&Ge.batchingColor===!0&&W._colorsTexture===null||W.isBatchedMesh&&Ge.batchingColor===!1&&W._colorsTexture!==null||W.isInstancedMesh&&Ge.instancing===!1||!W.isInstancedMesh&&Ge.instancing===!0||W.isSkinnedMesh&&Ge.skinning===!1||!W.isSkinnedMesh&&Ge.skinning===!0||W.isInstancedMesh&&Ge.instancingColor===!0&&W.instanceColor===null||W.isInstancedMesh&&Ge.instancingColor===!1&&W.instanceColor!==null||W.isInstancedMesh&&Ge.instancingMorph===!0&&W.morphTexture===null||W.isInstancedMesh&&Ge.instancingMorph===!1&&W.morphTexture!==null||Ge.envMap!==Fe||H.fog===!0&&Ge.fog!==ve||Ge.numClippingPlanes!==void 0&&(Ge.numClippingPlanes!==oe.numPlanes||Ge.numIntersection!==oe.numIntersection)||Ge.vertexAlphas!==je||Ge.vertexTangents!==nt||Ge.morphTargets!==Oe||Ge.morphNormals!==lt||Ge.morphColors!==Qt||Ge.morphTargetsCount!==Sn||Ge.numLightProbeGrids!==ua(T.state.lightProbeGridArray)?St=!0:(Ge.outputColorSpace!==de||Ge.toneMapping!==It)&&(ps=!0):(St=!0,Ge.__version=H.version);let wn=Ge.currentProgram;(St===!0||ps===!0)&&(wn=ps===!0?Ri(H,L,W,de,It):ds(H,L,W),k&&H.isNodeMaterial&&k.onUpdateProgram(H,wn,Ge));let Wl=!1,Rr=!1,ms=!1;const _t=wn.getUniforms(),mn=Ge.uniforms;if(ce.useProgram(wn.program)&&(Wl=!0,Rr=!0,ms=!0),H.id!==N&&(N=H.id,Rr=!0),Wl||D!==w){ce.buffers.depth.getReversed()&&w.reversedDepth!==!0&&(w._reversedDepth=!0,w.updateProjectionMatrix()),_t.setValue(B,"projectionMatrix",w.projectionMatrix),_t.setValue(B,"viewMatrix",w.matrixWorldInverse);const un=_t.map.cameraPosition;un!==void 0&&un.setValue(B,Xt.setFromMatrixPosition(w.matrixWorld)),Xe.logarithmicDepthBuffer&&_t.setValue(B,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2)),(H.isMeshPhongMaterial||H.isMeshToonMaterial||H.isMeshLambertMaterial||H.isMeshBasicMaterial||H.isMeshStandardMaterial||H.isShaderMaterial)&&_t.setValue(B,"isOrthographic",w.isOrthographicCamera===!0),D!==w&&(D=w,Rr=!0,ms=!0)}if(Ge.needsLights&&(On.state.sunShadowMap.length>0&&_t.setValue(B,"sunShadowMap",On.state.sunShadowMap,We),On.state.directionalShadowMap.length>0&&_t.setValue(B,"directionalShadowMap",On.state.directionalShadowMap,We),On.state.spotShadowMap.length>0&&_t.setValue(B,"spotShadowMap",On.state.spotShadowMap,We),On.state.pointShadowMap.length>0&&_t.setValue(B,"pointShadowMap",On.state.pointShadowMap,We)),W.isSkinnedMesh){_t.setOptional(B,W,"bindMatrix"),_t.setOptional(B,W,"bindMatrixInverse");const Bt=W.skeleton;Bt&&(Bt.boneTexture===null&&Bt.computeBoneTexture(),_t.setValue(B,"boneTexture",Bt.boneTexture,We))}W.isBatchedMesh&&(_t.setOptional(B,W,"batchingTexture"),_t.setValue(B,"batchingTexture",W._matricesTexture,We),_t.setOptional(B,W,"batchingIdTexture"),_t.setValue(B,"batchingIdTexture",W._indirectTexture,We),_t.setOptional(B,W,"batchingColorTexture"),W._colorsTexture!==null&&_t.setValue(B,"batchingColorTexture",W._colorsTexture,We));const Li=$.morphAttributes;if((Li.position!==void 0||Li.normal!==void 0||Li.color!==void 0)&&re.update(W,$,wn),(Rr||Ge.receiveShadow!==W.receiveShadow)&&(Ge.receiveShadow=W.receiveShadow,_t.setValue(B,"receiveShadow",W.receiveShadow)),(H.isMeshStandardMaterial||H.isMeshLambertMaterial||H.isMeshPhongMaterial)&&H.envMap===null&&L.environment!==null&&(mn.envMapIntensity.value=L.environmentIntensity),mn.dfgLUT!==void 0&&(mn.dfgLUT.value=Z3()),Rr){if(_t.setValue(B,"toneMappingExposure",b.toneMappingExposure),Ge.needsLights&&Rh(mn,ms),ve&&H.fog===!0&&Me.refreshFogUniforms(mn,ve),Me.refreshMaterialUniforms(mn,H,pe,ue,T.state.transmissionRenderTarget[w.id]),Ge.needsLights&&Ge.numLightProbeGrids>0){const Bt=x;let un=0;for(const ur of T.state.lightProbeGridArray)ur.texture!==null&&(Bt.textures[un]=ur.texture,Bt.min[un]=ur.boundingBox.min,Bt.max[un]=ur.boundingBox.max,Bt.resolution[un]=ur.resolution,un++);for(const ur in Bt)Bt[ur].length=un;mn.probesSH.value=Bt.textures,mn.probesMin.value=Bt.min,mn.probesMax.value=Bt.max,mn.probesResolution.value=Bt.resolution}fc.upload(B,Pi(Ge),mn,We)}if(H.isShaderMaterial&&H.uniformsNeedUpdate===!0&&(fc.upload(B,Pi(Ge),mn,We),H.uniformsNeedUpdate=!1),H.isSpriteMaterial&&_t.setValue(B,"center",W.center),_t.setValue(B,"modelViewMatrix",W.modelViewMatrix),_t.setValue(B,"normalMatrix",W.normalMatrix),_t.setValue(B,"modelMatrix",W.matrixWorld),H.uniformsGroups!==void 0){const Bt=H.uniformsGroups;for(let un=0,ur=Bt.length;un<ur;un++){const x0=Bt[un];j.update(x0,wn),j.bind(x0,wn)}}return wn}function Rh(w,L){w.ambientLightColor.needsUpdate=L,w.lightProbe.needsUpdate=L,w.sunLights.needsUpdate=L,w.sunLightShadows.needsUpdate=L,w.directionalLights.needsUpdate=L,w.directionalLightShadows.needsUpdate=L,w.pointLights.needsUpdate=L,w.pointLightShadows.needsUpdate=L,w.spotLights.needsUpdate=L,w.spotLightShadows.needsUpdate=L,w.rectAreaLights.needsUpdate=L,w.hemisphereLights.needsUpdate=L}function Ph(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return ee},this.getActiveMipmapLevel=function(){return Y},this.getRenderTarget=function(){return O},this.setRenderTargetTextures=function(w,L,$){const H=Ce.get(w);H.__autoAllocateDepthBuffer=w.resolveDepthBuffer===!1,H.__autoAllocateDepthBuffer===!1&&(H.__useRenderToTexture=!1),Ce.get(w.texture).__webglTexture=L,Ce.get(w.depthTexture).__webglTexture=H.__autoAllocateDepthBuffer?void 0:$,H.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(w,L){const $=Ce.get(w);$.__webglFramebuffer=L,$.__useDefaultFramebuffer=L===void 0},this.setRenderTarget=function(w,L=0,$=0){O=w,ee=L,Y=$;let H=null,W=!1,ve=!1;if(w){const de=Ce.get(w);if(de.__useDefaultFramebuffer!==void 0){ce.bindFramebuffer(B.FRAMEBUFFER,de.__webglFramebuffer),G.copy(w.viewport),Z.copy(w.scissor),te=w.scissorTest,ce.viewport(G),ce.scissor(Z),ce.setScissorTest(te),N=-1;return}else if(de.__webglFramebuffer===void 0)We.setupRenderTarget(w);else if(de.__hasExternalTextures)We.rebindTextures(w,Ce.get(w.texture).__webglTexture,Ce.get(w.depthTexture).__webglTexture);else if(w.depthBuffer){const je=w.depthTexture;if(de.__boundDepthTexture!==je){if(je!==null&&Ce.has(je)&&(w.width!==je.image.width||w.height!==je.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");We.setupDepthRenderbuffer(w)}}const xe=w.texture;(xe.isData3DTexture||xe.isDataArrayTexture||xe.isCompressedArrayTexture)&&(ve=!0);const Fe=Ce.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(Array.isArray(Fe[L])?H=Fe[L][$]:H=Fe[L],W=!0):w.samples>0&&We.useMultisampledRTT(w)===!1?H=Ce.get(w).__webglMultisampledFramebuffer:Array.isArray(Fe)?H=Fe[$]:H=Fe,G.copy(w.viewport),Z.copy(w.scissor),te=w.scissorTest}else G.copy(He).multiplyScalar(pe).floor(),Z.copy(ot).multiplyScalar(pe).floor(),te=tt;if($!==0&&(H=X),ce.bindFramebuffer(B.FRAMEBUFFER,H)&&ce.drawBuffers(w,H),ce.viewport(G),ce.scissor(Z),ce.setScissorTest(te),W){const de=Ce.get(w.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_CUBE_MAP_POSITIVE_X+L,de.__webglTexture,$)}else if(ve){const de=L;for(let xe=0;xe<w.textures.length;xe++){const Fe=Ce.get(w.textures[xe]);B.framebufferTextureLayer(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0+xe,Fe.__webglTexture,$,de)}}else if(w!==null&&$!==0){const de=Ce.get(w.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,de.__webglTexture,$)}N=-1};function Q(w){const L=Ce.get(w);return(L.__readFormat!==w.format||L.__readType!==w.type)&&(L.__readFormat=w.format,L.__readType=w.type,L.__formatReadable=Xe.textureFormatReadable(w.format),L.__typeReadable=Xe.textureTypeReadable(w.type)),L}this.readRenderTargetPixels=function(w,L,$,H,W,ve,Re,de=0){if(!(w&&w.isWebGLRenderTarget)){Mt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let xe=Ce.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&Re!==void 0&&(xe=xe[Re],Array.isArray(xe)&&(xe=xe[0])),xe){ce.bindFramebuffer(B.FRAMEBUFFER,xe);try{const Fe=w.textures[de],je=Fe.format,nt=Fe.type;w.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+de);const Oe=Q(Fe);if(Oe.__formatReadable===!1){Mt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Oe.__typeReadable===!1){Mt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}L>=0&&L<=w.width-H&&$>=0&&$<=w.height-W&&B.readPixels(L,$,H,W,_e.convert(je),_e.convert(nt),ve)}finally{const Fe=O!==null?Ce.get(O).__webglFramebuffer:null;ce.bindFramebuffer(B.FRAMEBUFFER,Fe)}}},this.readRenderTargetPixelsAsync=async function(w,L,$,H,W,ve,Re,de=0){if(!(w&&w.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let xe=Ce.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&Re!==void 0&&(xe=xe[Re],Array.isArray(xe)&&(xe=xe[0])),xe)if(L>=0&&L<=w.width-H&&$>=0&&$<=w.height-W){ce.bindFramebuffer(B.FRAMEBUFFER,xe);const Fe=w.textures[de],je=Fe.format,nt=Fe.type;w.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+de);const Oe=Q(Fe);if(Oe.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Oe.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const lt=B.createBuffer();B.bindBuffer(B.PIXEL_PACK_BUFFER,lt),B.bufferData(B.PIXEL_PACK_BUFFER,ve.byteLength,B.STREAM_READ),B.readPixels(L,$,H,W,_e.convert(je),_e.convert(nt),0),B.bindBuffer(B.PIXEL_PACK_BUFFER,null);const Qt=O!==null?Ce.get(O).__webglFramebuffer:null;ce.bindFramebuffer(B.FRAMEBUFFER,Qt);const It=B.fenceSync(B.SYNC_GPU_COMMANDS_COMPLETE,0);return B.flush(),await kw(B,It,4),B.bindBuffer(B.PIXEL_PACK_BUFFER,lt),B.getBufferSubData(B.PIXEL_PACK_BUFFER,0,ve),B.bindBuffer(B.PIXEL_PACK_BUFFER,null),B.deleteBuffer(lt),B.deleteSync(It),ve}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(w,L=null,$=0){const H=Math.pow(2,-$),W=Math.floor(w.image.width*H),ve=Math.floor(w.image.height*H),Re=L!==null?L.x:0,de=L!==null?L.y:0;We.setTexture2D(w,0),B.copyTexSubImage2D(B.TEXTURE_2D,$,0,0,Re,de,W,ve),ce.unbindTexture()},this.copyTextureToTexture=function(w,L,$=null,H=null,W=0,ve=0){let Re,de,xe,Fe,je,nt,Oe,lt,Qt;const It=w.isCompressedTexture?w.mipmaps[ve]:w.image;if($!==null)Re=$.max.x-$.min.x,de=$.max.y-$.min.y,xe=$.isBox3?$.max.z-$.min.z:1,Fe=$.min.x,je=$.min.y,nt=$.isBox3?$.min.z:0;else{const _t=Math.pow(2,-W);Re=Math.floor(It.width*_t),de=Math.floor(It.height*_t),w.isDataArrayTexture?xe=It.depth:w.isData3DTexture?xe=Math.floor(It.depth*_t):xe=1,Fe=0,je=0,nt=0}H!==null?(Oe=H.x,lt=H.y,Qt=H.z):(Oe=0,lt=0,Qt=0);const Pt=_e.convert(L.format),Sn=_e.convert(L.type);let Ge;L.isData3DTexture?(We.setTexture3D(L,0),Ge=B.TEXTURE_3D):L.isDataArrayTexture||L.isCompressedArrayTexture?(We.setTexture2DArray(L,0),Ge=B.TEXTURE_2D_ARRAY):(We.setTexture2D(L,0),Ge=B.TEXTURE_2D),ce.activeTexture(B.TEXTURE0),ce.pixelStorei(B.UNPACK_FLIP_Y_WEBGL,L.flipY),ce.pixelStorei(B.UNPACK_PREMULTIPLY_ALPHA_WEBGL,L.premultiplyAlpha),ce.pixelStorei(B.UNPACK_ALIGNMENT,L.unpackAlignment);const On=ce.getParameter(B.UNPACK_ROW_LENGTH),St=ce.getParameter(B.UNPACK_IMAGE_HEIGHT),ps=ce.getParameter(B.UNPACK_SKIP_PIXELS),wn=ce.getParameter(B.UNPACK_SKIP_ROWS),Wl=ce.getParameter(B.UNPACK_SKIP_IMAGES);ce.pixelStorei(B.UNPACK_ROW_LENGTH,It.width),ce.pixelStorei(B.UNPACK_IMAGE_HEIGHT,It.height),ce.pixelStorei(B.UNPACK_SKIP_PIXELS,Fe),ce.pixelStorei(B.UNPACK_SKIP_ROWS,je),ce.pixelStorei(B.UNPACK_SKIP_IMAGES,nt);const Rr=w.isDataArrayTexture||w.isData3DTexture,ms=L.isDataArrayTexture||L.isData3DTexture;if(w.isDepthTexture){const _t=Ce.get(w),mn=Ce.get(L),Li=Ce.get(_t.__renderTarget),Bt=Ce.get(mn.__renderTarget);ce.bindFramebuffer(B.READ_FRAMEBUFFER,Li.__webglFramebuffer),ce.bindFramebuffer(B.DRAW_FRAMEBUFFER,Bt.__webglFramebuffer);for(let un=0;un<xe;un++)Rr&&(B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Ce.get(w).__webglTexture,W,nt+un),B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Ce.get(L).__webglTexture,ve,Qt+un)),B.blitFramebuffer(Fe,je,Fe+Re,je+de,Oe,lt,Oe+Re,lt+de,B.DEPTH_BUFFER_BIT,B.NEAREST);ce.bindFramebuffer(B.READ_FRAMEBUFFER,null),ce.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else if(W!==0||w.isRenderTargetTexture||Ce.has(w)){const _t=Ce.get(w),mn=Ce.get(L);ce.bindFramebuffer(B.READ_FRAMEBUFFER,U),ce.bindFramebuffer(B.DRAW_FRAMEBUFFER,q);for(let Li=0;Li<xe;Li++)Rr?B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,_t.__webglTexture,W,nt+Li):B.framebufferTexture2D(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,_t.__webglTexture,W),ms?B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,mn.__webglTexture,ve,Qt+Li):B.framebufferTexture2D(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,mn.__webglTexture,ve),W!==0?B.blitFramebuffer(Fe,je,Fe+Re,je+de,Oe,lt,Oe+Re,lt+de,B.COLOR_BUFFER_BIT,B.NEAREST):ms?B.copyTexSubImage3D(Ge,ve,Oe,lt,Qt+Li,Fe,je,Re,de):B.copyTexSubImage2D(Ge,ve,Oe,lt,Fe,je,Re,de);ce.bindFramebuffer(B.READ_FRAMEBUFFER,null),ce.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else ms?w.isDataTexture||w.isData3DTexture?B.texSubImage3D(Ge,ve,Oe,lt,Qt,Re,de,xe,Pt,Sn,It.data):L.isCompressedArrayTexture?B.compressedTexSubImage3D(Ge,ve,Oe,lt,Qt,Re,de,xe,Pt,It.data):B.texSubImage3D(Ge,ve,Oe,lt,Qt,Re,de,xe,Pt,Sn,It):w.isDataTexture?B.texSubImage2D(B.TEXTURE_2D,ve,Oe,lt,Re,de,Pt,Sn,It.data):w.isCompressedTexture?B.compressedTexSubImage2D(B.TEXTURE_2D,ve,Oe,lt,It.width,It.height,Pt,It.data):B.texSubImage2D(B.TEXTURE_2D,ve,Oe,lt,Re,de,Pt,Sn,It);ce.pixelStorei(B.UNPACK_ROW_LENGTH,On),ce.pixelStorei(B.UNPACK_IMAGE_HEIGHT,St),ce.pixelStorei(B.UNPACK_SKIP_PIXELS,ps),ce.pixelStorei(B.UNPACK_SKIP_ROWS,wn),ce.pixelStorei(B.UNPACK_SKIP_IMAGES,Wl),ve===0&&L.generateMipmaps===!0&&L.mipmapsAutoUpdate===!0&&B.generateMipmap(Ge),ce.unbindTexture()},this.initRenderTarget=function(w){Ce.get(w).__webglFramebuffer===void 0&&We.setupRenderTarget(w)},this.initTexture=function(w){w.isCubeTexture?We.setTextureCube(w,0):w.isData3DTexture?We.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?We.setTexture2DArray(w,0):We.setTexture2D(w,0),ce.unbindTexture()},this.resetState=function(){ee=0,Y=0,O=null,ce.reset(),z.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Gi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=vt._getDrawingBufferColorSpace(e),t.unpackColorSpace=vt._getUnpackColorSpace()}}const dc={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};class la{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const Q3=new s0(-1,1,1,-1,0,1);class j3 extends Rt{constructor(){super(),this.setAttribute("position",new rt([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new rt([0,2,0,0,2,0],2))}}const eC=new j3;class a0{constructor(e){this._mesh=new Ve(eC,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,Q3)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}}class tC extends la{constructor(e,t="tDiffuse"){super(),this.textureID=t,this.uniforms=null,this.material=null,e instanceof Xn?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=Dl.clone(e.uniforms),this.material=new Xn({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new a0(this.material)}render(e,t,i){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=i.texture),this._fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}class Gv extends la{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,i){const r=e.getContext(),s=e.state;s.buffers.color.setMask(!1),s.buffers.depth.setMask(!1),s.buffers.color.setLocked(!0),s.buffers.depth.setLocked(!0);let o,a;this.inverse?(o=0,a=1):(o=1,a=0),s.buffers.stencil.setTest(!0),s.buffers.stencil.setOp(r.REPLACE,r.REPLACE,r.REPLACE),s.buffers.stencil.setFunc(r.ALWAYS,o,4294967295),s.buffers.stencil.setClear(a),s.buffers.stencil.setLocked(!0),e.setRenderTarget(i),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),s.buffers.color.setLocked(!1),s.buffers.depth.setLocked(!1),s.buffers.color.setMask(!0),s.buffers.depth.setMask(!0),s.buffers.stencil.setLocked(!1),s.buffers.stencil.setFunc(r.EQUAL,1,4294967295),s.buffers.stencil.setOp(r.KEEP,r.KEEP,r.KEEP),s.buffers.stencil.setLocked(!0)}}class nC extends la{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}}class iC{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){const i=e.getSize(new Ee);this._width=i.width,this._height=i.height,t=new $n(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:qn}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new tC(dc),this.copyPass.material.blending=Is,this.timer=new nT}swapBuffers(){const e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){const t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){this.timer.update(),e===void 0&&(e=this.timer.getDelta());const t=this.renderer.getRenderTarget();let i=!1;for(let r=0,s=this.passes.length;r<s;r++){const o=this.passes[r];if(o.enabled!==!1){if(o.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(r),o.render(this.renderer,this.writeBuffer,this.readBuffer,e,i),o.needsSwap){if(i){const a=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(a.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),l.setFunc(a.EQUAL,1,4294967295)}this.swapBuffers()}Gv!==void 0&&(o instanceof Gv?i=!0:o instanceof nC&&(i=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){const t=this.renderer.getSize(new Ee);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;const i=this._width*this._pixelRatio,r=this._height*this._pixelRatio;this.renderTarget1.setSize(i,r),this.renderTarget2.setSize(i,r);for(let s=0;s<this.passes.length;s++)this.passes[s].setSize(i,r)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}const Bu={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};class rC extends la{constructor(){super(),this.isOutputPass=!0,this.uniforms=Dl.clone(Bu.uniforms),this.material=new ay({name:Bu.name,uniforms:this.uniforms,vertexShader:Bu.vertexShader,fragmentShader:Bu.fragmentShader}),this._fsQuad=new a0(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,i){this.uniforms.tDiffuse.value=i.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},vt.getTransfer(this._outputColorSpace)===Tt&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===Um?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===Fm?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===Om?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===gh?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===zm?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===Bm?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===km&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}class sC extends la{constructor(e,t,i=null,r=null,s=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=i,this.clearColor=r,this.clearAlpha=s,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new De}render(e,t,i){const r=e.autoClear;e.autoClear=!1;let s,o;this.overrideMaterial!==null&&(o=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(s=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:i),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(s),this.overrideMaterial!==null&&(this.scene.overrideMaterial=o),e.autoClear=r}}const oC={uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new De(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};class ta extends la{constructor(e,t=1,i,r){super(),this.strength=t,this.radius=i,this.threshold=r,this.resolution=e!==void 0?new Ee(e.x,e.y):new Ee(256,256),this.clearColor=new De(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let s=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);this.renderTargetBright=new $n(s,o,{type:qn,depthBuffer:!1}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let c=0;c<this.nMips;c++){const h=new $n(s,o,{type:qn,depthBuffer:!1});h.texture.name="UnrealBloomPass.h"+c,h.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(h);const f=new $n(s,o,{type:qn,depthBuffer:!1});f.texture.name="UnrealBloomPass.v"+c,f.texture.generateMipmaps=!1,this.renderTargetsVertical.push(f),s=Math.round(s/2),o=Math.round(o/2)}const a=oC;this.highPassUniforms=Dl.clone(a.uniforms),this.highPassUniforms.luminosityThreshold.value=r,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new Xn({uniforms:this.highPassUniforms,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader}),this.separableBlurMaterials=[];const l=[6,10,14,18,22];s=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);for(let c=0;c<this.nMips;c++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(l[c])),this.separableBlurMaterials[c].uniforms.invSize.value=new Ee(1/s,1/o),s=Math.round(s/2),o=Math.round(o/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;const u=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=u,this.bloomTintColors=[new C(1,1,1),new C(1,1,1),new C(1,1,1),new C(1,1,1),new C(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=Dl.clone(dc.uniforms),this.blendMaterial=new Xn({uniforms:this.copyUniforms,vertexShader:dc.vertexShader,fragmentShader:dc.fragmentShader,premultipliedAlpha:!0,blending:Sl,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new De,this._oldClearAlpha=1,this._basic=new Cl,this._fsQuad=new a0(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,t){let i=Math.round(e/2),r=Math.round(t/2);this.renderTargetBright.setSize(i,r);for(let s=0;s<this.nMips;s++)this.renderTargetsHorizontal[s].setSize(i,r),this.renderTargetsVertical[s].setSize(i,r),this.separableBlurMaterials[s].uniforms.invSize.value=new Ee(1/i,1/r),i=Math.round(i/2),r=Math.round(r/2)}render(e,t,i,r,s){e.getClearColor(this._oldClearColor),this._oldClearAlpha=e.getClearAlpha();const o=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),s&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=i.texture,e.setRenderTarget(null),e.clear(),this._fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=i.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this._fsQuad.render(e);let a=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this._fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=a.texture,this.separableBlurMaterials[l].uniforms.direction.value=ta.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[l]),e.clear(),this._fsQuad.render(e),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=ta.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[l]),e.clear(),this._fsQuad.render(e),a=this.renderTargetsVertical[l];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this._fsQuad.render(e),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,s&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(i),this._fsQuad.render(e)),e.setClearColor(this._oldClearColor,this._oldClearAlpha),e.autoClear=o}_getSeparableBlurMaterial(e){const t=[],i=e/3;for(let o=0;o<e;o++)t.push(.39894*Math.exp(-.5*o*o/(i*i))/i);const r=[],s=[];for(let o=1;o<e;o+=2){const a=t[o],l=o+1<e?t[o+1]:0,u=a+l;r.push((o*a+(o+1)*l)/u),s.push(u)}return new Xn({defines:{KERNEL_PAIRS:r.length},uniforms:{colorTexture:{value:null},invSize:{value:new Ee(.5,.5)},direction:{value:new Ee(.5,.5)},centerWeight:{value:t[0]},gaussianOffsets:{value:r},gaussianWeights:{value:s}},vertexShader:`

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

				}`})}_getCompositeMaterial(e){return new Xn({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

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

				}`})}}ta.BlurDirectionX=new Ee(1,0);ta.BlurDirectionY=new Ee(0,1);function ar(n,e=!1){const t=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),r=new Set(Object.keys(n[0].morphAttributes)),s={},o={},a=n[0].morphTargetsRelative,l=new Rt;l.morphTargetsRelative=a;let u=0;for(let c=0;c<n.length;++c){const h=n[c];let f=0,p=0;if(t!==(h.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const m in h.attributes){if(!i.has(m))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+'. All geometries must have compatible attributes; make sure "'+m+'" attribute exists among all geometries, or in none of them.'),null;s[m]===void 0&&(s[m]=[]),s[m].push(h.attributes[m]),f++}if(f!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". Make sure all geometries have the same number of attributes."),null;if(a!==h.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const m in h.morphAttributes){if(!r.has(m))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+".  .morphAttributes must be consistent throughout all geometries."),null;if(h.morphAttributes[m].length!==n[0].morphAttributes[m].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+'. All geometries must have the same number of morph targets for the "'+m+'" morph attribute.'),null;o[m]===void 0&&(o[m]=[]),o[m].push(h.morphAttributes[m]),p++}if(p!==r.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". Make sure all geometries have the same number of morph attributes."),null;if(e){let m;if(t)m=h.index.count;else if(h.attributes.position!==void 0)m=h.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". The geometry must have either an index or a position attribute"),null;l.addGroup(u,m,c),u+=m}}if(t){let c=0;const h=[];for(let f=0;f<n.length;++f){const p=n[f].index;for(let m=0;m<p.count;++m)h.push(p.getX(m)+c);c+=n[f].attributes.position.count}l.setIndex(h)}for(const c in s){const h=Vv(s[c]);if(!h)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+c+" attribute."),null;l.setAttribute(c,h)}for(const c in o){const h=o[c][0].length;if(h!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[c]=[];for(let f=0;f<h;++f){const p=[];for(let M=0;M<o[c].length;++M)p.push(o[c][M][f]);const m=Vv(p);if(!m)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+c+" morphAttribute."),null;l.morphAttributes[c].push(m)}}}return l}function Vv(n){let e,t,i,r=-1,s=0;for(let u=0;u<n.length;++u){const c=n[u];if(e===void 0&&(e=c.array.constructor),e!==c.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=c.itemSize),t!==c.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=c.normalized),i!==c.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(r===-1&&(r=c.gpuType),r!==c.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;s+=c.count*t}const o=new e(s),a=new Ct(o,t,i);let l=0;for(let u=0;u<n.length;++u){const c=n[u];if(c.isInterleavedBufferAttribute){const h=l/t;for(let f=0,p=c.count;f<p;f++)for(let m=0;m<t;m++){const M=c.getComponent(f,m);a.setComponent(f+h,m,M)}}else o.set(c.array,l);l+=c.count*t}return r!==void 0&&(a.gpuType=r),a}function nn(n){let e=n>>>0;return()=>{e=e+1831565813>>>0;let t=e;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}}const ke=(n,e,t)=>Math.min(t,Math.max(e,n)),Ie=(n,e,t)=>n+(e-n)*t,pt=(n,e,t)=>{const i=ke((t-n)/(e-n),0,1);return i*i*(3-2*i)},Je=(n,e)=>1-Math.exp(-n*e),Wv={low:.42,medium:.72,high:1};class pi{constructor(e,t,i,r){this.size=e;const s=new Float32Array(e*e),o=nn(r);let a=.5,l=0,u=t;for(let f=0;f<i;f+=1){const p=new Float32Array(u*u);for(let M=0;M<p.length;M+=1)p[M]=o();const m=e/u;for(let M=0;M<e;M+=1){const g=Math.floor(M/m)%u,d=(g+1)%u;let v=M/m-Math.floor(M/m);v=v*v*(3-2*v);for(let y=0;y<e;y+=1){const x=Math.floor(y/m)%u,E=(x+1)%u;let T=y/m-Math.floor(y/m);T=T*T*(3-2*T);const _=p[g*u+x],S=p[g*u+E],R=p[d*u+x],b=p[d*u+E];s[M*e+y]+=a*(_+(S-_)*T+(R-_)*v+(_-S-R+b)*T*v)}}l+=a,a*=.5,u*=2}let c=1e9,h=-1e9;for(let f=0;f<s.length;f+=1)s[f]/=l,c=Math.min(c,s[f]),h=Math.max(h,s[f]);for(let f=0;f<s.length;f+=1)s[f]=(s[f]-c)/(h-c);this.data=s}at(e,t){const i=this.size,r=(e-Math.floor(e))*i,s=(t-Math.floor(t))*i,o=Math.floor(r)%i,a=Math.floor(s)%i,l=(o+1)%i,u=(a+1)%i,c=r-Math.floor(r),h=s-Math.floor(s),f=this.data,p=f[a*i+o],m=f[a*i+l],M=f[u*i+o],g=f[u*i+l];return p+(m-p)*c+(M-p)*h+(p-m-M+g)*c*h}}function Ks(n,e,t,i){const r=n.canvas2d(e,e),s=r.getContext("2d");if(s){const a=s.createImageData(e,e),l=[0,0,0,255];for(let u=0;u<e;u+=1)for(let c=0;c<e;c+=1){l[3]=255,t(c,u,l);const h=(u*e+c)*4;for(let f=0;f<4;f+=1)a.data[h+f]=ke(l[f],0,255)}s.putImageData(a,0,0)}const o=new t0(r);return o.wrapS=Tl,o.wrapT=Tl,o.colorSpace=i?Wn:_r,o.anisotropy=8,o}function l0(n,e,t,i){return Ks(n,e,(r,s,o)=>{const a=t[s*e+(r+e-1)%e],l=t[s*e+(r+1)%e],u=t[(s+e-1)%e*e+r],c=t[(s+1)%e*e+r],h=(a-l)*i,f=(c-u)*i,p=Math.hypot(h,f,1);o[0]=h/p*127+128,o[1]=f/p*127+128,o[2]=1/p*127+128},!1)}function Fl(n,e){const i=new pi(512,4,6,e),r=new pi(512,48,3,e+1),s=new pi(512,9,5,e+2),o=new Float32Array(512*512),a=new Float32Array(512*512);for(let u=0;u<o.length;u+=1){const c=Math.max(0,.2-r.data[u])*1.5;a[u]=ke((s.data[u]-.66)*14,0,1)*(.55+r.data[u]*.6),o[u]=i.data[u]*1.6+r.data[u]*.22-c+a[u]*.16}return{map:Ks(n,512,(u,c,h)=>{const f=c*512+u,p=142+i.data[f]*76+(r.data[f]-.5)*40-Math.max(0,.2-r.data[f])*170,m=a[f];h[0]=p*(1-m)+222*m,h[1]=p*.985*(1-m)+224*m,h[2]=p*.95*(1-m)+190*m},!0),normal:l0(n,512,o,5.5)}}function Xv(n,e){const i=new pi(512,6,6,e),r=new pi(512,64,2,e+1),s=Ks(n,512,(a,l,u)=>{const c=l*512+a,h=ke((i.data[c]-.16)*3.2,0,1),f=.6+r.data[c]*.7;u[0]=(116*(1-h)+104*h)*f,u[1]=(96*(1-h)+136*h)*f,u[2]=(66*(1-h)+52*h)*f},!0),o=new Float32Array(512*512);for(let a=0;a<o.length;a+=1)o[a]=i.data[a]+r.data[a]*.6;return{map:s,normal:l0(n,512,o,4)}}function u0(n,e){const i=new pi(256,8,5,e),r=new Float32Array(256*256);for(let o=0;o<256;o+=1)for(let a=0;a<256;a+=1)r[o*256+a]=Math.abs(Math.sin(a/256*Math.PI*12+i.at(a/256,o/256/3)*6))*.8+i.data[o*256+a]*.6;return{map:Ks(n,256,(o,a,l)=>{const u=.35+r[a*256+o]*.62;l[0]=146*u,l[1]=122*u,l[2]=98*u},!0),normal:l0(n,256,r,3)}}function yt(n,e){const t=new pi(128,16,3,e);return Ks(n,128,(i,r,s)=>{const o=205+t.data[r*128+i]*50;s[0]=o,s[1]=o,s[2]=o},!0)}function aC(n,e){const t=new pi(256,8,5,e),i=new pi(256,40,2,e+5);return Ks(n,256,(r,s,o)=>{const a=s*256+r;o[0]=t.data[a]*255,o[1]=i.data[a]*255,o[2]=0},!1)}function bh(n,e){const t=new Qe({color:12574958,map:yt(n,e),roughness:.02,transparent:!0,envMapIntensity:1.7,depthWrite:!1});return t.onBeforeCompile=i=>{i.fragmentShader=i.fragmentShader.replace("#include <opaque_fragment>",`
      float rim = pow( 1.0 - abs( dot( normalize( vViewPosition ), normal ) ), 2.2 );
      float shine = max( max( reflectedLight.directSpecular.r, reflectedLight.indirectSpecular.r * 0.6 ), 0.0 );
      shine += pow( max( dot( normal, normalize( vec3( -0.35, 0.62, 0.7 ) ) ), 0.0 ), 46.0 ) * 1.1;
      outgoingLight = mix( diffuseColor.rgb * 0.55, vec3( 0.85, 0.95, 1.0 ), rim * 0.8 ) * ( 0.25 + 0.75 * clamp( reflectedLight.indirectDiffuse.g * 3.0 + reflectedLight.directDiffuse.g, 0.0, 1.0 ) ) + shine;
      diffuseColor.a = clamp( 0.3 + rim * 0.65 + shine, 0.0, 1.0 );
      #include <opaque_fragment>`)},t}function c0(n){const e=Ks(n,64,(t,i,r)=>{const s=Math.hypot(t-31.5,i-31.5)/31.5;r[0]=255,r[1]=255,r[2]=255,r[3]=Math.pow(ke(1-s,0,1),1.8)*255},!0);return e.wrapS=zi,e.wrapT=zi,e}function lC(n,e){const i=n.canvas2d(256,256),r=i.getContext("2d"),s=nn(e);if(r)for(let a=0;a<46;a+=1){const l=s()*Math.PI*2,u=Math.sqrt(s())*256*.38,c=.62+s()*.5;r.save(),r.translate(256/2+Math.cos(l)*u,256/2+Math.sin(l)*u),r.rotate(s()*Math.PI*2),r.fillStyle=`rgb(${Math.floor(104*c)}, ${Math.floor(138*c)}, ${Math.floor(52*c)})`,r.beginPath(),r.moveTo(0,-20),r.quadraticCurveTo(13,-4,0,20),r.quadraticCurveTo(-13,-4,0,-20),r.fill(),r.strokeStyle="rgba(210, 220, 140, 0.35)",r.beginPath(),r.moveTo(0,-18),r.lineTo(0,18),r.stroke(),r.restore()}const o=new t0(i);return o.colorSpace=Wn,o}function Sy(n){const e=n.canvas2d(128,512),t=e.getContext("2d");if(t){t.strokeStyle="rgb(112, 120, 52)",t.lineWidth=5,t.beginPath(),t.moveTo(64,512),t.lineTo(64,14),t.stroke();for(let r=0;r<27;r+=1){const s=r/27,o=480-s*462,a=58*Math.sin(Math.PI*Math.min(1,.16+(1-s)*.86))+4;for(const l of[-1,1]){const u=.8+r*7%5*.07;t.fillStyle=`rgb(${Math.floor(92*u)}, ${Math.floor(134*u)}, ${Math.floor(50*u)})`,t.beginPath(),t.moveTo(64,o+7),t.quadraticCurveTo(64+l*a*.6,o+8,64+l*a,o-14),t.quadraticCurveTo(64+l*a*.5,o-12,64,o-6),t.fill()}}}const i=new t0(e);return i.colorSpace=Wn,i}const Ot=26,In=22.4,Ws=12,Gn=.45,Hr=2.1,nl=.05,Hu={x:-18.4,v:1.7},wy=[{x:-5.4,v:3.5},{x:5,v:2.5},{x:16.6,v:3.4}];function is(n){const e=Math.exp(-Math.pow((n-9.5)/2.7,2));return 6.5+.28*Math.sin(n*.4)+.18*Math.sin(n*1.1+1)-2.7*e}function bi(n){return is(n)-Gn+Gn*Math.PI/2+Hr-.25}function h0(n,e){return pt(-.3,Gn*1.9,e-(is(n)-Gn))}const Fp=n=>.8*Math.sin(n*.11);function Pa(n,e,t,i){const r=is(n),s=r-Gn,o=Gn*Math.PI/2,a=Fp(n),l=a-nl*s-Gn;if(e<=s)t.set(n,e,a-nl*e),i.set(0,nl,1);else if(e<=s+o){const h=(e-s)/Gn;t.set(n,s+Gn*Math.sin(h),l+Gn*Math.cos(h)),i.set(0,Math.sin(h),Math.cos(h))}else if(e<=s+o+Hr)t.set(n,r,l-(e-s-o)),i.set(0,1,0);else if(e<=s+o*2+Hr){const h=(e-s-o-Hr)/Gn;t.set(n,s+Gn*Math.cos(h),l-Hr-Gn*Math.sin(h)),i.set(0,Math.cos(h),-Math.sin(h))}else t.set(n,Math.max(-.5,s-(e-s-o*2-Hr)),l-Hr-Gn),i.set(0,0,-1);const u=.088*Math.cos(n*.11),c=(is(n+.05)-is(n-.05))*10;i.x=-u*i.z-c*i.y,i.normalize()}function uC(n,e){const t=is(n.x);if(Math.abs(n.x)>Ot||n.y>t+e)return!1;const i=Fp(n.x)-nl*Math.max(0,n.y);return n.z<i+e&&n.z>Fp(n.x)-nl*t-Gn*2-Hr-e}const Gr=.0625,rn=Math.round(Ot*2/Gr)+1,Ji=Math.round(Ws/Gr)+1,Yv=[[.6,.58,.54],[.52,.52,.52],[.66,.6,.5],[.56,.5,.44],[.47,.5,.52],[.7,.67,.6],[.58,.49,.41]];class cC{constructor(e){this.relief=new Float32Array(rn*Ji),this.soft=new Float32Array(rn*Ji),this.tint=new Float32Array(rn*Ji*3),this.p=new C,this.q=new C,this.m=new C,this.layStones(e)}layStones(e){const t=nn(e),i=new pi(256,6,4,e+1),r=new pi(256,14,4,e+2),s=new pi(256,5,5,e+3),o=[-.3];for(;o[o.length-1]<Ws+1;)o.push(o[o.length-1]+.62+t()*.62);const a=o.map(()=>{const c=[];let h=-Ot-1-t();for(;h<Ot+1;){const f=.75+t()*t()*2.3+t()*.35,p=Yv[Math.floor(t()*Yv.length)],m=.78+t()*.42;c.push({x0:h,x1:h+f,depth:t()*.24,tiltX:(t()-.5)*.24,tiltV:(t()-.5)*.3,split:f<1.25&&t()<.42?.35+t()*.3:0,r:p[0]*m,g:p[1]*m,b:p[2]*m}),h+=f}return c});for(let c=0;c<Ji;c+=1){const h=c*Gr;for(let f=0;f<rn;f+=1){const p=f*Gr-Ot,m=p+(i.at(p*.09,h*.09)-.5)*.7,M=h+(i.at(p*.07+.4,h*.07+.3)-.5)*.75;let g=0;for(;g<o.length-2&&o[g+1]<M;)g+=1;const d=a[g];let v=0,y=d.length-1;for(;v<y;){const Z=v+y+1>>1;d[Z].x0<=m?v=Z:y=Z-1}const x=d[v];let E=o[g],T=o[g+1],_=1,S=x.tiltV;if(x.split>0){const Z=Ie(E,T,x.split);M<Z?T=Z:(E=Z,_=.86,S=-S)}const R=Math.min(m-x.x0,x.x1-m),b=Math.min(M-E,T-M),I=.2,k=R<I&&b<I?I-Math.hypot(I-R,I-b):Math.min(R,b),X=ke((k-.015)/.19,0,1),U=Math.sqrt(1-(1-X)*(1-X)),q=r.at(p*.16,h*.16),ee=x.depth+x.tiltX*((m-x.x0)/(x.x1-x.x0)-.5)+S*((M-E)/(T-E)-.5)+(q-.5)*.17;let Y=Ie(-.24,ee,U),O=Ie(.2,1,Math.pow(X,.7))*_*(.82+q*.36);for(const Z of wy){const te=Math.pow(Math.abs((p-Z.x)/.95),3)+Math.pow(Math.abs((h-Z.v)/.72),3),V=1-pt(.55,1.15,te);Y=Ie(Y,-.95+(q-.5)*.12,V),O=Ie(O,.42,V)}const N=c*rn+f;this.relief[N]=Y;const D=pt(.72,.8,s.at(p*.11,h*.11))*U*.8,G=pt(1.6,0,h)*.35;this.tint[N*3]=Ie(x.r*O,.62,D)*(1-G),this.tint[N*3+1]=Ie(x.g*O,.5,D)*(1-G*.85),this.tint[N*3+2]=Ie(x.b*O,.16,D)*(1-G)}}const l=new Float32Array(rn*Ji),u=4;for(let c=0;c<Ji;c+=1)for(let h=0;h<rn;h+=1){let f=0;for(let p=-u;p<=u;p+=1)f+=this.relief[c*rn+ke(h+p,0,rn-1)];l[c*rn+h]=f/(u*2+1)}for(let c=0;c<Ji;c+=1)for(let h=0;h<rn;h+=1){let f=0;for(let p=-u;p<=u;p+=1)f+=l[ke(c+p,0,Ji-1)*rn+h];this.soft[c*rn+h]=f/(u*2+1)}}read(e,t,i){const r=ke((t+Ot)/Gr,0,rn-1.001),s=ke(i/Gr,0,Ji-1.001),o=Math.floor(r),a=Math.floor(s),l=r-o,u=s-a,c=a*rn+o;return Ie(Ie(e[c],e[c+1],l),Ie(e[c+rn],e[c+rn+1],l),u)}stoneAt(e,t,i,r){this.sample(this.relief,.07,e,t,i,r)}restAt(e,t,i,r){this.sample(this.soft,.16,e,t,i,r)}sample(e,t,i,r,s,o){const{p:a,q:l,m:u}=this;Pa(i+t,r,a,u),a.addScaledVector(u,this.read(e,i+t,r)),Pa(i-t,r,l,u),l.addScaledVector(u,this.read(e,i-t,r));const c=a.x-l.x,h=a.y-l.y,f=a.z-l.z;Pa(i,r+t,a,u),a.addScaledVector(u,this.read(e,i,r+t)),Pa(i,r-t,l,u),l.addScaledVector(u,this.read(e,i,r-t));const p=a.x-l.x,m=a.y-l.y,M=a.z-l.z;o.set(h*M-f*m,f*p-c*M,c*m-h*p).normalize(),Pa(i,r,s,u),s.addScaledVector(u,this.read(e,i,r))}build(e,t){const i=new ht,r=e.quality==="low"?.13:.0867,s=[];for(let c=0;c<10.4;c+=r)s.push(c);for(let c=10.4;c<17;c+=.55)s.push(c);const o=8,a=Math.round(Ot*2/o/r),l=new C,u=new C;for(let c=0;c<o;c+=1){const h=(a+1)*s.length,f=new Float32Array(h*3),p=new Float32Array(h*3),m=new Float32Array(h*3),M=new Float32Array(h*2),g=new Float32Array(h*2),d=[];let v=0;for(let E=0;E<s.length;E+=1){const T=s[E];for(let _=0;_<=a;_+=1){const S=-Ot+(c+_/a)*Ot*2/o;this.stoneAt(S,T,l,u),f.set([l.x,l.y,l.z],v*3),p.set([u.x,u.y,u.z],v*3);const R=ke(Math.round((S+Ot)/Gr),0,rn-1),I=(ke(Math.round(T/Gr),0,Ji-1)*rn+R)*3;if(m.set([this.tint[I],this.tint[I+1],this.tint[I+2]],v*3),M.set([S/2.6,T/2.6],v*2),g.set([(S+Ot)/(Ot*2),T/Ws],v*2),E<s.length-1&&_<a){const k=v,X=v+1,U=v+a+1,q=U+1;d.push(k,X,q,k,q,U)}v+=1}}const y=new Rt;y.setAttribute("position",new Ct(f,3)),y.setAttribute("normal",new Ct(p,3)),y.setAttribute("color",new Ct(m,3)),y.setAttribute("uv",new Ct(M,2)),y.setAttribute("aField",new Ct(g,2)),y.setIndex(d);const x=new Ve(y,t);x.castShadow=!0,x.receiveShadow=!0,i.add(x)}return i}}const Ft=416,Bn=96,vo=Ot*2/Ft,_o=Ws/Bn,Ol=4,Ey=`
uniform vec4 uRings[ ${Ol} ];
float ringAt( vec2 at ) {
  vec2 here = at * vec2( ${(Ot*2).toFixed(1)}, ${Ws.toFixed(1)} ) - vec2( ${Ot.toFixed(1)}, 0.0 );
  float sum = 0.0;
  for ( int i = 0; i < ${Ol}; i ++ ) { float d = distance( here, uRings[ i ].xy ) - uRings[ i ].z; sum += exp( -d * d * 11.0 ) * uRings[ i ].w; }
  return min( sum, 1.4 );
}
`;class hC{constructor(e){this.u=e,this.each=[],this.next=0;for(let t=0;t<Ol;t+=1)this.each.push({reach:1,pace:1,power:0,far:0})}start(e,t,i,r){const s=this.next;this.next=(s+1)%Ol;const o=this.each[s];o.reach=i,o.pace=1.6+i*.9,o.power=r,o.far=.15,this.u.uRings.value[s].set(e,t,o.far,r)}clear(){this.each.forEach((e,t)=>{e.power=0,this.u.uRings.value[t].w=0})}update(e,t){this.each.forEach((i,r)=>{if(i.power<=0)return;i.far+=i.pace*e;const s=1-i.far/i.reach;s<=0&&(i.power=0);const o=this.u.uRings.value[r];o.z=i.far,o.w=Math.max(0,s)*i.power*(t?.35:1)})}}class fC{constructor(){this.cover=new Float32Array(Ft*Bn),this.lush=new Float32Array(Ft*Bn),this.fresh=new Float32Array(Ft*Bn),this.stain=new Float32Array(Ft*Bn),this.rough=new Float32Array(Ft*Bn),this.room=new Uint8Array(Ft*Bn),this.pixels=new Uint8Array(Ft*Bn*4),this.waves=[],this.cells=1,this.covered=0,this.slow=0,this.upload=0,this.dirty=!0;const e=nn(77);let t=0;for(let i=0;i<Bn;i+=1)for(let r=0;r<Ft;r+=1){const s=(r+.5)*vo-Ot,o=(i+.5)*_o,a=Math.abs(s)<In+.6&&o<bi(s)+.15;this.room[i*Ft+r]=a?1:0,this.rough[i*Ft+r]=.55+e()*.9,a&&(t+=1)}this.cells=t,this.texture=new Qm(this.pixels,Ft,Bn,Hi),this.texture.magFilter=Ln,this.texture.minFilter=Ln,this.texture.needsUpdate=!0}clear(){this.cover.fill(0),this.lush.fill(0),this.fresh.fill(0),this.waves.length=0,this.covered=0,this.dirty=!0}wetStreak(e,t){for(let i=0;i<Bn;i+=1){const r=(i+.5)*_o;if(r>t)break;const s=Math.sin(r*2.3+e)*.12+Math.sin(r*5.1+e*3)*.05,o=.2+(t-r)*.07;for(let a=0;a<Ft;a+=1){const l=Math.abs((a+.5)*vo-Ot-e-s)/o;l<1.4&&(this.stain[i*Ft+a]=Math.max(this.stain[i*Ft+a],pt(1.4,.5,l)*pt(t+.05,t-.4,r)))}}this.dirty=!0}at(e,t,i){const r=Math.floor((t+Ot)/vo),s=Math.floor(i/_o);return r<0||s<0||r>=Ft||s>=Bn?0:e[s*Ft+r]}coverAt(e,t){return this.at(this.cover,e,t)}lushAt(e,t){return this.at(this.lush,e,t)}get share(){return this.covered/this.cells}grow(e,t,i,r,s){const o=ke(Math.floor((e-i+Ot)/vo),0,Ft-1),a=ke(Math.ceil((e+i+Ot)/vo),0,Ft-1),l=ke(Math.floor((t-i)/_o),0,Bn-1),u=ke(Math.ceil((t+i)/_o),0,Bn-1);for(let c=l;c<=u;c+=1)for(let h=o;h<=a;h+=1){const f=c*Ft+h;if(this.room[f]===0)continue;const p=Math.hypot((h+.5)*vo-Ot-e,(c+.5)*_o-t)/i;if(p>=1)continue;const m=(1-p*p)*this.rough[f],M=this.cover[f],g=Math.min(1,M+r*m);M<.4&&g>=.4&&(this.covered+=1,this.fresh[f]=1),this.cover[f]=g,this.lush[f]=Math.min(1,this.lush[f]+s*m)}this.dirty=!0}wave(e,t,i,r){this.waves.push({x:e,v:t,reach:i,at:.3,pace:r})}update(e,t){for(let i=this.waves.length-1;i>=0;i-=1){const r=this.waves[i];r.at+=r.pace*e,this.grow(r.x,r.v,Math.min(r.at,r.reach),e*2.6,e*1.1),r.at>r.reach+r.pace*.7&&this.waves.splice(i,1)}if(this.slow+=e,this.slow>.25){const i=this.slow;this.slow=0;const{cover:r,fresh:s,lush:o,room:a,rough:l}=this;for(let u=1;u<Bn-1;u+=1)for(let c=1;c<Ft-1;c+=1){const h=u*Ft+c;if(a[h]===0)continue;if(s[h]>0&&(s[h]=Math.max(0,s[h]-i*.16),this.dirty=!0),r[h]>=1){t>0&&(o[h]=Math.min(1,o[h]+i*.012*t));continue}const f=Math.max(r[h-1],r[h+1],r[h-Ft],r[h+Ft],r[h]);if(f<.55)continue;const p=r[h];r[h]=Math.min(1,p+i*(.004+.075*t)*l[h]*f),p<.4&&r[h]>=.4&&(this.covered+=1,s[h]=1),this.dirty=!0}}this.upload+=e,this.dirty&&this.upload>.045&&this.send()}send(){this.upload=0,this.dirty=!1;const{pixels:e,cover:t,lush:i,stain:r,fresh:s}=this;for(let o=0;o<t.length;o+=1)e[o*4]=t[o]*255,e[o*4+1]=i[o]*255,e[o*4+2]=r[o]*255,e[o*4+3]=s[o]*255;this.texture.needsUpdate=!0}}const Zs=`float faceDirection = 1.0;
vec3 normal = normalize( vNormal );
vec3 nonPerturbedNormal = normal;`;function dC(n,e){const t=Fl(n,11),i=new Qe({map:t.map,normalMap:t.normal,normalScale:new Ee(.75,.75),vertexColors:!0,roughness:.93,metalness:0});return i.onBeforeCompile=r=>{r.uniforms.uMoss=e.uMoss,r.uniforms.uGrain=e.uGrain,r.uniforms.uWet=e.uWet,r.uniforms.uRings=e.uRings,r.vertexShader=`attribute vec2 aField;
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
${Ey}${r.fragmentShader}`.replace("#include <color_fragment>",`#include <color_fragment>
      vec4 field = texture2D( uMoss, vField );
      vec2 gr = texture2D( uGrain, vField * vec2( 18.0, 4.15 ) ).rg;
      mossK = smoothstep( 0.34, 0.58, field.r * ( 0.5 + gr.r * 0.55 + gr.g * 0.45 ) );
      wetK = max( field.b, uWet * ( 0.35 + 0.65 * smoothstep( -0.1, 0.5, vUp + ( gr.r - 0.5 ) * 0.5 ) ) );
      diffuseColor.rgb *= mix( vec3( 1.0 ), vec3( 0.42, 0.44, 0.43 ), wetK );
      vec3 thin = mix( vec3( 0.11, 0.12, 0.03 ), vec3( 0.26, 0.27, 0.07 ), gr.g );
      vec3 deep = mix( vec3( 0.03, 0.065, 0.012 ), vec3( 0.13, 0.22, 0.035 ), gr.g );
      vec3 green = mix( thin, deep, smoothstep( 0.1, 0.6, field.g ) ) + vec3( 0.1, 0.16, 0.02 ) * field.a;
      float ring = ringAt( vField );
      diffuseColor.rgb = mix( diffuseColor.rgb * ( 1.0 + ring * 0.7 ), green + vec3( 0.14, 0.2, 0.03 ) * ring, mossK );`).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
roughnessFactor = mix( mix( roughnessFactor, 0.3, wetK * 0.85 ), 0.95, mossK );`)},i}function f0(n,e){const t=nn(e),i=[];for(let r=0;r<n;r+=1){const s=r/n*Math.PI*2+t()*.7,o=r<2?.12:.35+t()*.75,a=.15+t()*.1,l=.017+t()*.009,u=[0,.5,1],c=[],h=[],f=[],p=[];for(const M of u){const g=Math.sin(o*(.5+M*.6))*a*M,d=Math.cos(o*(.5+M*.6))*a*M,v=l*(M===0?.8:M===.5?1:0);for(const y of M===1?[0]:[-1,1])c.push(Math.cos(s)*g-Math.sin(s)*v*y,d,Math.sin(s)*g+Math.cos(s)*v*y),h.push(Math.cos(s)*.45,1,Math.sin(s)*.45),f.push(M,M,M),p.push(y*.5+.5,M)}const m=new Rt;m.setAttribute("position",new rt(c,3)),m.setAttribute("normal",new rt(h,3)),m.setAttribute("color",new rt(f,3)),m.setAttribute("uv",new rt(p,2)),m.setIndex([0,1,3,0,3,2,2,3,4]),i.push(m)}return ar(i)}function pC(n,e,t){const i=new ht,r=[],s=.175,o=f0(8,5),a=new Qe({map:yt(n,21),vertexColors:!0,roughness:.85,side:Kt});a.onBeforeCompile=v=>{v.uniforms.uMoss=t.uMoss,v.uniforms.uTime=t.uTime,v.uniforms.uWet=t.uWet,v.uniforms.uRings=t.uRings,v.vertexShader=`attribute vec3 aSeat;
varying vec3 vKind;
varying float vTip;
uniform sampler2D uMoss;
uniform float uTime;
uniform float uWet;
${Ey}${v.vertexShader}`.replace("#include <begin_vertex>",`#include <begin_vertex>
      vec4 seat = texture2D( uMoss, aSeat.xy );
      float ring = ringAt( aSeat.xy );
      float up = smoothstep( 0.36, 0.95, seat.r );
      vKind = vec3( seat.g, seat.a + ring * 0.9, aSeat.z );
      vTip = color.r;
      transformed *= up * ( 0.62 + 0.6 * seat.g + 0.45 * aSeat.z ) * ( 1.0 + ring * 0.35 );
      float sway = sin( uTime * 1.4 + aSeat.x * 190.0 + aSeat.y * 40.0 ) * 0.09 + uWet * sin( uTime * 13.0 + aSeat.z * 60.0 ) * 0.06;
      transformed.x += transformed.y * sway;
      transformed.y += smoothstep( 0.25, 0.9, seat.r ) * ( 0.02 + 0.14 * seat.g ) - 0.012;
      if ( up < 0.01 ) transformed = vec3( 0.0, -0.2, 0.0 );`),v.fragmentShader=`varying vec3 vKind;
varying float vTip;
uniform float uWet;
${v.fragmentShader}`.replace("#include <color_fragment>",`
      vec3 dry = mix( vec3( 0.07, 0.075, 0.018 ), vec3( 0.42, 0.42, 0.10 ), vTip );
      vec3 rich = mix( vec3( 0.014, 0.035, 0.007 ), mix( vec3( 0.17, 0.32, 0.045 ), vec3( 0.32, 0.42, 0.07 ), vKind.z ), vTip );
      diffuseColor.rgb *= mix( dry, rich, smoothstep( 0.05, 0.55, vKind.x ) ) + vec3( 0.20, 0.27, 0.03 ) * vKind.y * vTip;
      diffuseColor.rgb *= 1.0 - 0.2 * uWet;`).replace("#include <normal_fragment_begin>",Zs).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
roughnessFactor = mix( roughnessFactor, 0.42, uWet );`)};const l=nn(303),u=10,c=new C,h=new C,f=new C(0,1,0),p=new dn,m=new dn,M=new C(1,1,1),g=new ft,d=(In+.6)*2;for(let v=0;v<u;v+=1){const y=-d/2+v*d/u,x=[];for(let S=0;S<d/u;S+=s)for(let R=.1;R<Ws;R+=s){const b=y+S+l()*s,I=R+l()*s,k=l(),X=l()*6.28;I>bi(b)+.15||(e.stoneAt(b,I,c,h),h.y+=.35,h.normalize(),m.setFromUnitVectors(f,h).multiply(p.setFromAxisAngle(f,X)),x.push({matrix:g.compose(c,m,M).clone(),seat:[(b+Ot)/(Ot*2),I/Ws,k]}))}for(let S=x.length-1;S>0;S-=1){const R=Math.floor(l()*(S+1)),b=x[S];x[S]=x[R],x[R]=b}const E=o.clone(),T=new Yc(new Float32Array(x.length*3),3);E.setAttribute("aSeat",T);const _=new sr(E,a,x.length);x.forEach((S,R)=>{_.setMatrixAt(R,S.matrix),T.setXYZ(R,S.seat[0],S.seat[1],S.seat[2])}),r.push({mesh:_,full:x.length}),_.computeBoundingSphere(),_.receiveShadow=!0,i.add(_)}return{group:i,thin(v){for(const y of r)y.mesh.count=Math.floor(y.full*v)}}}function mC(n,e){return{uMoss:{value:e.texture},uGrain:{value:aC(n,51)},uTime:{value:0},uWet:{value:0},uRings:{value:Array.from({length:Ol},()=>new zt)}}}const xo=900,kf=[16777215,16773622,16169426,16769658,13219583,10471679];function gC(){const n=[];for(let i=0;i<5;i+=1){const r=new Gs(.05,9);r.scale(.72,1,1),r.translate(0,.055,0);const s=r.attributes.position;for(let o=0;o<s.count;o+=1)s.setZ(o,s.getY(o)*s.getY(o)*2.6-Math.abs(s.getX(o))*.16);r.rotateX(-Math.PI/2),r.rotateY(i*Math.PI*2/5),n.push(r)}const e=ar(n),t=e.attributes.normal;for(let i=0;i<t.count;i+=1)t.setXYZ(i,e.attributes.position.getX(i)*4,1,e.attributes.position.getZ(i)*4);return e}class vC{constructor(e,t,i,r){this.wall=t,this.field=i,this.group=new ht,this.list=[],this.opens=new Yc(new Float32Array(xo),1),this.rand=nn(1),this.normal=new C,this.point=new C,this.turn=new dn,this.spin=new dn,this.size=new C,this.up=new C(0,1,0),this.tint=new De,this.glow={value:0},this.opened=0;const s=`
      float bend = sin( uTime * 1.6 + instanceMatrix[3][0] * 2.1 + instanceMatrix[3][1] * 1.3 ) * 0.16;
      transformed.x += bend * transformed.y;`,o=new Qe({map:yt(e,61),roughness:.6,side:Kt});o.onBeforeCompile=h=>{h.uniforms.uTime=r.uTime,h.uniforms.uGlow=this.glow,h.vertexShader=`attribute float aOpen;
varying float vOpen;
uniform float uTime;
${h.vertexShader}`.replace("#include <begin_vertex>",`#include <begin_vertex>
      vOpen = aOpen;
      float far = length( transformed.xz );
      transformed.xz *= mix( 0.22, 1.0, aOpen );
      transformed.y += ( 1.0 - aOpen ) * far * 0.85 + 0.27;
      ${s}`),h.fragmentShader=`uniform float uGlow;
varying float vOpen;
${h.fragmentShader}`.replace("#include <normal_fragment_begin>",Zs).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
totalEmissiveRadiance += diffuseColor.rgb * uGlow * vOpen;`)};const a=h=>{h.uniforms.uTime=r.uTime,h.vertexShader=`uniform float uTime;
${h.vertexShader}`.replace("#include <begin_vertex>",`#include <begin_vertex>
${s}`)},l=new Qe({color:15906354,map:yt(e,62),roughness:.7});l.onBeforeCompile=a;const u=new Qe({color:8231484,map:yt(e,63),roughness:.8});u.onBeforeCompile=a;const c=gC();c.setAttribute("aOpen",this.opens),this.heads=new sr(c,o,xo),this.middles=new sr(new yn(.021,8,6).scale(1,.7,1).translate(0,.277,0),l,xo),this.stems=new sr(new ri(.005,.008,.27,4,3,!0).translate(0,.135,0),u,xo);for(const h of[this.heads,this.middles,this.stems])h.frustumCulled=!1,h.receiveShadow=!0,h.count=0,this.group.add(h);this.heads.castShadow=!0,this.heads.setColorAt(0,this.tint.set(16777215))}clear(e){this.list.length=0,this.opened=0,this.rand=nn(e);for(const t of[this.heads,this.middles,this.stems])t.count=0}get buds(){return this.list.length-this.opened}get full(){return this.list.length>=xo}get total(){return this.list.length}place(e){return this.list.length>0?this.list[e%this.list.length].at:null}openNear(e,t,i){let r=0;for(const s of this.list)s.opening&&Math.hypot(s.x-e,s.v-t)<i&&(r+=1);return r}allNear(e,t,i){let r=0;for(const s of this.list)Math.hypot(s.x-e,s.v-t)<i&&(r+=1);return r}pick(e,t,i,r){const s=Math.floor(Math.random()*Math.max(1,this.list.length));for(let o=0;o<this.list.length;o+=1){const a=this.list[(s+o)%this.list.length];if(a.opening===e&&Math.hypot(a.x-t,a.v-i)<r)return a}return null}wake(e,t,i,r){let s=0;for(const o of this.list){if(s>=r)break;o.opening||Math.hypot(o.x-e,o.v-t)>i||(o.opening=!0,this.opened+=1,s+=1)}return s}bud(e,t,i,r){let s=0;for(let o=0;o<r*9&&s<r&&this.list.length<xo;o+=1){const a=this.rand()*Math.PI*2,l=Math.sqrt(this.rand())*i,u=e+Math.cos(a)*l,c=t+Math.sin(a)*l;if(this.field.coverAt(u,c)<.5||this.list.some(g=>Math.hypot(g.x-u,g.v-c)<.2))continue;this.wall.stoneAt(u,c,this.point,this.normal),this.normal.y+=.75,this.normal.normalize(),this.turn.setFromUnitVectors(this.up,this.normal).multiply(this.spin.setFromAxisAngle(this.up,this.rand()*6.28));const h=.85+this.rand()*.75,f=this.list.length,p={x:u,v:c,open:0,opening:!1,wait:this.rand()*1.4+s*.07,size:.001,matrix:new ft,at:this.point.clone().addScaledVector(this.normal,.32*h)};p.matrix.compose(this.point,this.turn,this.size.setScalar(h));const m=Math.sin(u*1.3)+Math.sin(c*2.1+u*.4),M=Math.floor(((m+2)/4*kf.length+this.rand()*1.2)%kf.length);this.heads.setColorAt(f,this.tint.set(kf[M])),this.heads.instanceColor&&(this.heads.instanceColor.needsUpdate=!0),this.list.push(p),s+=1}return s}light(e){this.glow.value=e*.62}update(e,t,i){let r=0;const s=new ft,o=new C;this.list.forEach((a,l)=>{if(t&&!a.opening&&(a.wait-=e,a.wait<=0&&(a.opening=!0,this.opened+=1,r+=1,i(a.at))),a.size>.999&&(a.open>.999||!a.opening)&&l<this.heads.count)return;a.size+=(1-a.size)*Je(3.2,e),1-a.size<.001&&(a.size=1),a.opening&&(a.open+=(1-a.open)*Je(2.2,e),1-a.open<.001&&(a.open=1)),this.opens.setX(l,a.open);const c=a.size*(.62+.38*a.open);s.copy(a.matrix).scale(o.set(c,c,c)),this.heads.setMatrixAt(l,s),this.middles.setMatrixAt(l,s),this.stems.setMatrixAt(l,s),this.opens.needsUpdate=!0;for(const h of[this.heads,this.middles,this.stems])h.instanceMatrix.needsUpdate=!0});for(const a of[this.heads,this.middles,this.stems])a.count=this.list.length;return r}}const il=new pi(128,5,4,900);function mr(n,e){const t=e<0?-e-4:e-9,i=pt(0,60,t);return(il.at(n*.012,e*.012)-.42)*17*i+(il.at(n*.09,e*.09)-.5)*.3*pt(-4,6,t)-(e>0?0:.02)}function As(n,e,t,i){const r=new sr(n,e,Math.max(1,t.length));return t.forEach((s,o)=>r.setMatrixAt(o,s)),r.count=t.length,r.computeBoundingSphere(),r.castShadow=i,r.receiveShadow=!0,r}function zf(n,e,t,i=!0){n.onBeforeCompile=r=>{r.uniforms.uTime=e.uTime,r.vertexShader=`uniform float uTime;
${r.vertexShader}`.replace("#include <begin_vertex>",`#include <begin_vertex>
      float gust = sin( uTime * 1.3 + instanceMatrix[3][0] * 0.45 + instanceMatrix[3][2] * 0.3 ) + 0.4 * sin( uTime * 3.1 + instanceMatrix[3][0] );
      transformed.x += gust * ${t.toFixed(3)} * position.y;
      transformed.z += gust * ${(t*.5).toFixed(3)} * position.y;`),i&&(r.fragmentShader=r.fragmentShader.replace("#include <normal_fragment_begin>",Zs))}}function Bf(n,e,t,i){const r=nn(t),s=new ht,o=u0(n,t);o.map.repeat.set(2,5),o.normal.repeat.set(2,5);const a=new Qe({map:o.map,normalMap:o.normal,roughness:.95}),l=[],u=[],c=(x,E,T,_,S)=>{const R=x.clone().addScaledVector(E,T*.5).add(new C((r()-.5)*T*.2,0,(r()-.5)*T*.2)),b=x.clone().addScaledVector(E,T),I=new oa(new Kc([x,R,b]),7,1,8),k=I.attributes.position,X=new Kc([x,R,b]),U=new C,q=new C;for(let Y=0;Y<=7;Y+=1){X.getPointAt(Y/7,U);const O=_*Ie(1,.6,Y/7)*(S===0?1+.6*Math.pow(1-Y/7,4):1);for(let N=0;N<=8;N+=1)q.fromBufferAttribute(k,Y*9+N).sub(U).multiplyScalar(O).add(U),k.setXYZ(Y*9+N,q.x,q.y,q.z)}if(l.push(I),S>=3){u.push(b);return}S===2&&u.push(b);const ee=S===0?5:3;for(let Y=0;Y<ee;Y+=1){const O=Y/ee*Math.PI*2+r()*1.2,N=S===0?.75:.7,D=E.clone().multiplyScalar(.75).add(new C(Math.cos(O)*N,.18+r()*.25,Math.sin(O)*N)).normalize();c(b,D,T*(.52+r()*.2),_*.52,S+1)}};c(new C(0,-.3,0),new C(.05,1,.02).normalize(),i*.42,i*.042,0);const h=new Ve(ar(l),a);h.castShadow=!0,h.receiveShadow=!0,s.add(h);const f=new nr(1,1),p=new C(0,i*.72,0),m=new Qe({map:lC(n,t+1),alphaTest:.4,side:Kt,roughness:.8});m.onBeforeCompile=x=>{x.uniforms.uTime=e.uTime,x.vertexShader=`uniform float uTime;
${x.vertexShader}`.replace("#include <beginnormal_vertex>",`vec3 objectNormal = normalize( inverse( mat3( instanceMatrix ) ) * normalize( instanceMatrix[3].xyz - vec3( ${p.x.toFixed(1)}, ${(p.y-i*.15).toFixed(1)}, ${p.z.toFixed(1)} ) ) );`).replace("#include <begin_vertex>",`#include <begin_vertex>
  transformed.x += sin( uTime * 1.6 + instanceMatrix[3][0] * 1.7 + instanceMatrix[3][1] ) * 0.05;`),x.fragmentShader=x.fragmentShader.replace("#include <normal_fragment_begin>",Zs)};const M=[],g=new dn,d=new gi,v=new C,y=n.quality==="low"?5:9;for(const x of u)for(let E=0;E<y;E+=1){const T=new C(r()-.5,(r()-.5)*.7,r()-.5).multiplyScalar(i*.21).add(x);M.push(new ft().compose(T,g.setFromEuler(d.set(r()*6,r()*6,r()*6)),v.setScalar(i*(.085+r()*.06))))}return s.add(As(f,m,M,!0)),s}function _C(n,e){const t=new ht,i=nn(404),r=[],s=ie=>(r.push({mesh:ie,full:ie.count}),ie),o=new ft,a=new dn,l=new gi,u=new C,c=new C,h=(ie,Ae,Be,$e,B,ut,qe,Xe=0)=>o.compose(u.set(ie,Ae,Be),a.setFromEuler(l.set(Xe,$e,Xe*.4)),c.set(B,ut,qe)).clone(),f=Xv(n,41);f.map.repeat.set(70,70),f.normal.repeat.set(70,70);const p=new nr(2,2,110,110).rotateX(-Math.PI/2),m=p.attributes.position;for(let ie=0;ie<m.count;ie+=1){const Ae=Math.sign(m.getX(ie))*Math.pow(Math.abs(m.getX(ie)),2)*210,Be=Math.sign(m.getZ(ie))*Math.pow(Math.abs(m.getZ(ie)),2)*210;m.setXYZ(ie,Ae,mr(Ae,Be),Be),p.attributes.uv.setXY(ie,Ae/420,Be/420)}p.computeVertexNormals();const M=new Ve(p,new Qe({map:f.map,normalMap:f.normal,roughness:.96}));M.receiveShadow=!0,t.add(M);const g=(ie,Ae,Be,$e)=>{const B=new nr(ie,Ae,1,2).translate(0,Ae/2,0),ut=B.attributes.position;for(let ce=0;ce<ut.count;ce+=1){const it=ut.getY(ce)/Ae;ut.setXYZ(ce,ut.getX(ce)*(1-it*.92),ut.getY(ce),it*it*$e)}const qe=B.attributes.normal;for(let ce=0;ce<qe.count;ce+=1)qe.setXYZ(ce,0,1,.25);const Xe=new Float32Array(ut.count*3);for(let ce=0;ce<ut.count;ce+=1){const it=ut.getY(ce)/Ae;Xe.set([.28+it*.72,.34+it*.66,.2+it*.5],ce*3)}return B.setAttribute("color",new Ct(Xe,3)),B.rotateY(Be).translate(Math.cos(Be*3)*.05,0,Math.sin(Be*3)*.05)},d=ar([0,1,2,3,4,5].map(ie=>g(.055,.32+ie%3*.1,ie*.9,.08+ie%4*.05))),v=new Qe({color:10931288,map:yt(n,42),vertexColors:!0,roughness:.9,side:Kt});zf(v,e,.09);const y=[],x=[];for(let ie=0;ie<5400;ie+=1){const Ae=(i()*2-1)*34,Be=.7+Math.pow(i(),.8)*15,$e=pt(1.9,1.2,Math.abs(Be-7.2-Math.sin(Ae*.2)*.5));if(i()<$e*.96)continue;const B=Be<1.5?.62:.8+i()*.5;y.push(h(Ae,mr(Ae,Be)-.02,Be,i()*6.3,B,B*(.7+i()*.6),B))}for(let ie=0;ie<5600;ie+=1){const Ae=(i()*2-1)*46,Be=-4-Math.pow(i(),1.4)*42,$e=1.3+i()*1.4;x.push(h(Ae,mr(Ae,Be)-.04,Be,i()*6.3,$e,$e*(.9+i()*.9),$e))}t.add(s(As(d,v,y,!1)),s(As(d,v,x,!1)));const E=ar([0,1,2,3,4].map(ie=>new Gs(.07,6).scale(.6,1,1).translate(0,.07,0).rotateX(-1.2).rotateY(ie*1.2566).translate(0,.95,0)));for(const[ie,Ae]of[[16643818,520],[15245628,260],[12741262,260]]){const Be=[];for(let B=0;B<Ae;B+=1){const ut=(i()*2-1)*40,qe=-4.5-Math.pow(i(),1.3)*34,Xe=ut+Math.sin(qe+ut)*2,ce=.9+i()*.7;Be.push(h(Xe,mr(Xe,qe),qe,i()*6,ce,ce,ce,(i()-.5)*.3))}const $e=new Qe({color:ie,map:yt(n,43),roughness:.7,side:Kt});zf($e,e,.06),t.add(s(As(E,$e,Be,!1)))}const T=new nr(.42,1.5,2,9).translate(0,.75,0),_=T.attributes.position;for(let ie=0;ie<_.count;ie+=1){const Ae=_.getY(ie)/1.5;_.setXYZ(ie,_.getX(ie),Math.sin(Ae*2.1)*.82,(1-Math.cos(Ae*2.1))*.68-Math.abs(_.getX(ie))*.25)}for(let ie=0;ie<_.count;ie+=1)T.attributes.normal.setXYZ(ie,_.getX(ie)*.6,1,.35);const S=new Qe({map:Sy(n),alphaTest:.42,side:Kt,roughness:.85});zf(S,e,.05);const R=[],b=[[-22.8,1.5,1.15],[-20.7,1.35,.7],[-12.6,1.2,.62],[-4,1.35,.7],[.9,1.3,.55],[7,1.6,.78],[11.6,1.7,.6],[16.4,1.8,.7],[22.6,1.8,1.1],[24.4,2.2,1.2]];for(let ie=0;ie<16;ie+=1)b.push([(i()*2-1)*30,10.5+i()*7,1+i()*.6]);for(let ie=0;ie<22;ie+=1)b.push([(i()*2-1)*26,-4.6-i()*9,1+i()*.6]);for(const[ie,Ae,Be]of b)for(let $e=0;$e<11;$e+=1)R.push(h(ie,mr(ie,Ae)-.03,Ae,$e/11*6.283+i()*.4,Be,Be*(.8+i()*.45),Be));t.add(As(T,S,R,!0));const I=Fl(n,44),k=new yh(.5,2),X=new Qe({color:10722960,map:I.map,normalMap:I.normal,roughness:.9}),U=[];for(let ie=0;ie<74;ie+=1){const Ae=-34+ie*.92+i()*.3;U.push(h(Ae,-.04,7.2+Math.sin(Ae*.2)*.5+(i()-.5)*1.3,i()*6,1+i()*.6,.18,.8+i()*.5))}for(let ie=0;ie<30;ie+=1){const Ae=ie%3===0?-1:1,Be=.45+i()*.95;U.push(h(9.5+(i()-.5)*6.4,Be*.12,Ae>0?1.2+i()*2.2:-4-i()*2.4,i()*6,Be,Be*.62,Be*.8,i()*.5))}t.add(As(k,X,U,!0));const q=new Gs(1,48).rotateX(-Math.PI/2),ee=q.attributes.position;for(let ie=1;ie<ee.count;ie+=1){const Ae=Math.atan2(ee.getZ(ie),ee.getX(ie)),Be=1+Math.sin(Ae*3+1)*.16+Math.sin(Ae*5)*.08;ee.setXYZ(ie,ee.getX(ie)*Be*2.6,0,ee.getZ(ie)*Be*1.1)}const Y=new Qe({color:2765110,map:yt(n,45),normalMap:f.normal,normalScale:new Ee(.05,.05),roughness:.05,metalness:.55,envMapIntensity:2.4});for(const[ie,Ae,Be]of[[-7,7.3,1],[6.5,6.6,.7],[17,7.8,1.2]]){const $e=new Ve(q,Y);$e.position.set(ie,.065,Ae),$e.scale.setScalar(Be),$e.receiveShadow=!0,t.add($e)}const O=new Vi(2.3,7.6,3.5,6,14,6),N=O.attributes.position;for(let ie=0;ie<N.count;ie+=1){const Ae=il.at(N.getX(ie)*.31+N.getY(ie)*.07,N.getZ(ie)*.27+N.getY(ie)*.13)-.5;N.setXYZ(ie,N.getX(ie)+Ae*.42,N.getY(ie)+3.6,N.getZ(ie)+Ae*.42)}O.computeVertexNormals();const D=Fl(n,46);D.map.repeat.set(1.4,3),D.normal.repeat.set(1.4,3);const G=new Qe({color:9406586,map:D.map,normalMap:D.normal,roughness:.92}),Z=new Qe({color:11051668,map:D.map,normalMap:D.normal,roughness:.9});for(const ie of[-1,1]){const Ae=new Ve(O,G);Ae.position.set(ie*(Ot+.6),0,ie*.35-1.5);const Be=new Ve(new ri(1.1,2.1,.7,4,2).rotateY(Math.PI/4),Z);Be.position.set(Ae.position.x,7.75,Ae.position.z);for(const $e of[Ae,Be])$e.castShadow=!0,$e.receiveShadow=!0,t.add($e)}const te=Bf(n,e,7,15);te.position.set(-23,0,7.5);const V=Bf(n,e,17,11);V.position.set(25,0,-8);const fe=Bf(n,e,23,13);fe.position.set(-9,mr(-9,-21),-21),t.add(te,V,fe);const Te=new Sh(1,n.quality==="high"?2:1),ue=Te.attributes.position;for(let ie=0;ie<ue.count;ie+=1){const Ae=.78+il.at(ue.getX(ie)*.7+.3*ue.getZ(ie),ue.getY(ie)*.7+.2)*.42;ue.setXYZ(ie,ue.getX(ie)*Ae,ue.getY(ie)*Ae,ue.getZ(ie)*Ae)}Te.computeVertexNormals();const pe=Te.attributes.normal;for(let ie=0;ie<pe.count;ie+=1){const Ae=Math.hypot(pe.getX(ie),pe.getY(ie)+.7,pe.getZ(ie))||1;pe.setXYZ(ie,pe.getX(ie)/Ae,(pe.getY(ie)+.7)/Ae,pe.getZ(ie)/Ae)}const Pe=Xv(n,47);Pe.map.repeat.set(5,4),Pe.normal.repeat.set(5,4);const Ke=new Qe({color:11064424,map:Pe.map,normalMap:Pe.normal,normalScale:new Ee(2,2),roughness:.95}),He=[],ot=(ie,Ae,Be,$e,B,ut)=>{for(let qe=0;qe<B;qe+=1){const Xe=(qe+i()*.6)/B,ce=Ie(ie,Be,Xe),it=Ie(Ae,$e,Xe),Ce=ut*(.8+i()*.7);He.push(h(ce,mr(ce,it)+Ce*.35,it,i()*6,Ce,Ce*(.75+i()*.6),Ce));for(let We=0;We<3;We+=1){const P=Ce*(.35+i()*.3);He.push(h(ce+(i()-.5)*Ce*2,mr(ce,it)+Ce*(.7+i()*.5),it+(i()-.5)*Ce,i()*6,P,P,P))}}};ot(-62,-46,-6,-52,30,2.4),ot(4,-54,70,-44,34,2.4),ot(-90,-96,100,-104,44,4.6),ot(-60,30,60,34,34,3.4),ot(-52,26,-50,-40,18,3),ot(54,26,52,-40,18,3),t.add(As(Te,Ke,He,!1));for(const[ie,Ae,Be,$e]of[[150,26,8229992,1],[205,44,8558240,2]]){const B=new nr(720,1,90,4),ut=B.attributes.position;for(let Xe=0;Xe<ut.count;Xe+=1){const ce=ut.getY(Xe)+.5,it=ut.getX(Xe),Ce=Ae*(.35+.9*il.at(it*.0021+$e*.37,$e*.21));ut.setXYZ(Xe,it,ce*Ce-6,-ie-ce*34)}B.computeVertexNormals();const qe=new Ve(B,new Qe({color:Be,map:Pe.map,roughness:1}));t.add(qe)}const tt=new ht,Ze=new Qe({color:15919314,map:I.map,normalMap:I.normal,roughness:.95}),wt=new Qe({color:10255436,map:Pe.map,normalMap:Pe.normal,roughness:1}),Et=new Qe({color:2762272,map:yt(n,48),emissive:16757850,emissiveIntensity:0,roughness:.3}),Ye=new Ve(new Vi(9,4,5.4).translate(0,2,0),Ze),dt=new Ve(new ri(.1,4.1,3.4,4,1).rotateY(Math.PI/4).scale(1.75,1,1.08).translate(0,5.6,0),wt),Xt=new Ve(new Vi(1,3,1).translate(3,6.4,0),Ze);tt.add(Ye,dt,Xt);for(const ie of[-2.6,.4,2.8])tt.add(new Ve(new Vi(1,1.2,.2).translate(ie,2.2,2.75),Et));return tt.position.set(21,mr(21,-62)-.2,-62),tt.rotation.y=-.25,t.add(tt),{group:t,thin(ie){for(const Ae of r)Ae.mesh.count=Math.floor(Ae.full*ie)},update(ie,Ae){Et.emissiveIntensity=ie*5,Y.roughness=.05+Ae*.14,S.roughness=.85-Ae*.45}}}const Fr={drips:5,flowers:200,guests:3,shelters:2,green:60};class xC{constructor(){this.list=[{kind:"drip",label:`Drink at ${Fr.drips} drips`,short:"Drips",goal:Fr.drips,have:0,done:!1,unit:"",since:99},{kind:"flower",label:`Open ${Fr.flowers} flowers`,short:"Flowers",goal:Fr.flowers,have:0,done:!1,unit:"",since:99},{kind:"hollow",label:"Give a home to three guests",short:"Guests",goal:Fr.guests,have:0,done:!1,unit:"",since:99},{kind:"snail",label:"Shelter the snail twice",short:"Shelters",goal:Fr.shelters,have:0,done:!1,unit:"",since:99},{kind:"green",label:`Turn ${Fr.green}% of the wall green`,short:"Green",goal:Fr.green,have:0,done:!1,unit:"%",since:99}]}reset(){for(const e of this.list)e.have=0,e.done=!1,e.since=99}get met(){return this.list.filter(e=>e.done).length}update(e,t){let i=null;const r=[t.drips,t.flowers,t.guests,t.shelters,t.green];return this.list.forEach((s,o)=>{s.since+=e;const a=Math.min(s.goal,Math.floor(r[o])),l=s.goal>20?s.goal/5:1;Math.floor(a/l)>Math.floor(s.have/l)&&(s.since=0),s.have=Math.max(s.have,a),!s.done&&s.have>=s.goal&&(s.done=!0,s.since=0,i=s)}),i}}class yC{constructor(e){this.kit=e,this.queue=[],this.left=0}clear(){this.queue.length=0,this.left=0}say(e,t=5,i=!1){this.queue.some(r=>r.text===e)||(i?this.queue.unshift({text:e,long:t}):this.queue.push({text:e,long:t}),this.queue.length>3&&(this.queue.length=3),i&&(this.left=Math.min(this.left,1.2)))}update(e){if(this.left-=this.queue.length>0?e*1.35:e,this.left>0)return;const t=this.queue.shift();t&&(this.left=t.long,this.kit.hud.say(t.text,t.long))}}const qv=n=>n==="touch"?{bloom:"Bloom",tend:"Tend",spores:"Spores"}:n==="gamepad"?{bloom:"right trigger",tend:"X",spores:"left trigger"}:{bloom:"F",tend:"E",spores:"G"},ys=[{done:n=>n.travelled>2.4,text:()=>"Creep over the stone",hint:"none",long:40},{done:n=>n.drips>0,text:()=>"Creep to the drip and drink",hint:"drip",long:60},{done:n=>n.raised>0,text:n=>`Hold ${n.tend} on moss to raise spores`,hint:"none",long:45},{done:n=>n.gathered>0,text:()=>"Creep over the stalks to gather",hint:"stalk",long:35},{done:n=>n.sown>0,text:n=>`Press ${n.spores} to send out a spore`,hint:"none",long:40},{done:n=>n.budded>0,text:n=>`Press ${n.bloom} to set buds for the rain`,hint:"none",long:40}];class MC{constructor(){this.lesson=0,this.spent=0,this.hint="none"}reset(){this.lesson=0,this.spent=0,this.hint="none"}get learning(){return this.lesson<ys.length}line(e,t,i){for(;this.lesson<ys.length&&(ys[this.lesson].done(t)||this.spent>ys[this.lesson].long);)this.lesson+=1,this.spent=0;if(t.snail==="wants")return this.hint="snail",`Shelter the snail: hold ${i.tend}`;if(this.lesson<ys.length)return this.spent+=e,this.hint=ys[this.lesson].hint,ys[this.lesson].text(i);if(this.hint="none",t.atHollow)return`Hold ${i.tend} here to line the hollow`;if(t.raining)return`Rain. Press ${i.bloom} and buds open at once`;if(t.snail==="close")return this.hint="snail","Creep to the snail and say hello";const r=s=>t.aims.some(o=>o.kind===s&&!o.done);return t.beeWants>0?(this.hint="hollow","Set buds by the hollow for the bee"):r("hollow")&&!t.toadWaits?(this.hint="hollow","Find a hollow and line it for a guest"):r("drip")?(this.hint="drip","Creep to a drip and drink"):t.snail==="unmet"?(this.hint="snail","Find the snail"):r("green")?t.held>0?`Press ${i.spores} to green more stone`:(this.hint="stalk",`Raise spores with ${i.tend} and spread the green`):r("flower")?`Set buds with ${i.bloom} where moss is bare`:r("snail")?"Keep the snail near until it needs you":r("hollow")?"The toad comes with the afternoon rain":t.hidden>0?`Every aim is met. ${t.hidden} old ${t.hidden===1?"thing":"things"} to find`:"Every aim is met. Wander until dusk"}}class SC{constructor(e,t){this.wall=t,this.group=new ht,this.at=new C,this.normal=new C(0,0,1),this.body=new ht,this.stalks=[],this.beads=[],this.light=new jE(14286746,0,5,1.6),this.aim=new C,this.spot=new C,this.turn=new dn,this.up=new C(0,1,0),this.leanX=0,this.leanV=0,this.swell=0,this.clock=0,this.spring=0,this.springing=0,this.flash=0;const i=nn(8),r=new Qe({color:3363610,map:yt(e,4),roughness:.95}),s=new Ve(new yn(.33,24,12,0,Math.PI*2,0,Math.PI/2),r);s.scale.y=.62,s.castShadow=!0,this.body.add(s);const o=new Qe({map:yt(e,5),vertexColors:!0,roughness:.7,side:Kt,emissive:5008400,emissiveIntensity:.55});o.onBeforeCompile=g=>{g.fragmentShader=g.fragmentShader.replace("#include <color_fragment>","diffuseColor.rgb *= mix( vec3( 0.05, 0.11, 0.015 ), vec3( 0.72, 0.92, 0.16 ), vColor.r );").replace("#include <normal_fragment_begin>",Zs)};const a=150,l=new sr(f0(8,6),o,a),u=new ft,c=new C,h=new C;for(let g=0;g<a;g+=1){const d=1-g/a*.98,v=g*2.39996,y=Math.sqrt(1-d*d);c.set(Math.cos(v)*y,d,Math.sin(v)*y),this.spot.set(c.x*.33,c.y*.33*.62,c.z*.33),h.setScalar(.75+i()*.45),this.turn.setFromUnitVectors(this.up,c),l.setMatrixAt(g,u.compose(this.spot,this.turn,h))}l.castShadow=!0,l.receiveShadow=!0,this.body.add(l);const f=new Qe({color:11030572,map:yt(e,6),roughness:.6}),p=new Qe({color:13666874,map:yt(e,7),roughness:.45}),m=new as(.026,.055,4,8);for(let g=0;g<9;g+=1){const d=new ht,v=g*2.4,y=.05+g/9*.17,x=.38+i()*.24,E=new Mh(new C,new C(0,x*.7,0),new C(Math.cos(v)*.1,x,Math.sin(v)*.1)),T=new Ve(new oa(E,6,.008,5),f);T.castShadow=!0;const _=new Ve(m,p);_.position.set(Math.cos(v)*.115,x+.02,Math.sin(v)*.115),_.rotation.set(Math.sin(v)*.7,0,-Math.cos(v)*.7),_.castShadow=!0,d.add(T,_),d.position.set(Math.cos(v)*y,.17,Math.sin(v)*y),this.stalks.push(d),this.body.add(d)}const M=bh(e,9);for(let g=0;g<8;g+=1){const d=new Ve(new yn(.06,14,10),M),v=g*2.4+.8,y=.12+g/8*.24;d.position.set(Math.cos(v)*y,.31-y*.42,Math.sin(v)*y),this.beads.push(d),this.body.add(d)}this.light.position.y=.9,this.group.add(this.body,this.light)}kick(e,t){this.springing+=e*6,this.flash=Math.max(this.flash,Math.abs(e)),this.light.color.set(t)}place(e,t){this.wall.restAt(e,t,this.at,this.normal),this.leanX=0,this.leanV=0,this.swell=0,this.spring=0,this.springing=0,this.flash=0}update(e,t,i){this.clock+=e,this.wall.restAt(t.x,t.v,this.spot,this.aim),this.at.lerp(this.spot,Je(14,e)),this.normal.lerp(this.aim,Je(6,e)).normalize(),this.group.position.copy(this.at).addScaledVector(this.normal,.05),this.turn.setFromUnitVectors(this.up,this.normal),this.group.quaternion.copy(this.turn),this.leanX=Ie(this.leanX,ke(t.vx*.2,-.5,.5),Je(5,e)),this.leanV=Ie(this.leanV,ke(t.vv*.2,-.5,.5),Je(5,e)),this.swell=Ie(this.swell,t.tending,Je(6,e)),this.springing+=(-this.spring*210-this.springing*13)*e,this.spring=ke(this.spring+this.springing*e,-.3,.3),this.flash=Math.max(0,this.flash-e*1.9);const r=Math.hypot(t.vx,t.vv),o=(t.calm?0:Math.sin(this.clock*(1.6+r*2.2))*(.02+r*.018)+this.swell*Math.sin(this.clock*7)*.035)+this.spring*(t.calm?.3:1),a=(.92+t.water*.16+this.swell*.16)*(1+o);this.body.scale.set(a*1.12+Math.abs(this.leanX)*.22,(.95+t.water*.12+this.swell*.1)*(1-o)*1.12,a*1.12+Math.abs(this.leanV)*.22),this.stalks.forEach((l,u)=>{const c=t.calm?0:Math.sin(this.clock*1.9+u*1.7)*.06+t.rain*Math.sin(this.clock*11+u*2.3)*.05;l.rotation.z=this.leanX*1.1+c,l.rotation.x=this.leanV*1.1+c*.6}),this.beads.forEach((l,u)=>{const c=ke(t.water*8-u,0,1),h=Ie(l.scale.x,Math.max(.001,c*(.75+u%3*.2)),Je(8,e));l.scale.setScalar(h),l.visible=h>.03}),this.light.intensity=i*2.6+this.flash*this.flash*(t.calm?1.5:6)}}function Zt(n,e){const t=n.index?n.toNonIndexed():n,i=t.attributes.position,r=new Float32Array(i.count*3);for(let s=0;s<i.count;s+=1)r.set(e(i.getX(s),i.getY(s),i.getZ(s)),s*3);return t.setAttribute("color",new Ct(r,3)),t}const Rn=(n,e,t,i,r,s)=>new yn(1,20,14).scale(i,r,s).translate(n,e,t);function d0(n,e,t,i){return new Qe({map:yt(n,e),bumpMap:yt(n,e+1),bumpScale:i,vertexColors:!0,roughness:t})}function Ds(n,e){const t=new Ve(ar(n),e);return t.castShadow=!0,t.receiveShadow=!0,t}const pc=()=>[.035,.03,.028];class wC{constructor(e,t,i,r){this.home=t,this.seat=i,this.flowers=r,this.group=new ht,this.here=!1,this.wings=[],this.goal=new C,this.spot={x:0,v:0},this.wait=0,this.errand="home",this.shown=0;const s=Ds([Zt(Rn(0,0,-.07,.115,.11,.155),(a,l,u)=>u>-.1&&u<-.03?[.9,.4,.025]:u<-.165?[.95,.92,.82]:[.05,.04,.035]),Zt(Rn(0,.015,.09,.095,.095,.085),(a,l,u)=>u>.05?[.9,.4,.025]:[.05,.04,.035]),Zt(Rn(0,0,.185,.055,.055,.05),pc),...[-1,1].map(a=>Zt(new ri(.004,.006,.1,5).translate(0,.05,0).rotateX(.9).rotateZ(-a*.5).translate(a*.02,.03,.21),pc)),...[-1,1].flatMap(a=>[-.02,.04,.1].map(l=>Zt(new ri(.007,.004,.11,5).translate(0,-.055,0).rotateZ(a*.5).translate(a*.05,-.06,l),pc)))],d0(e,121,.95,2.4)),o=new Qe({color:15134450,map:yt(e,123),transparent:!0,opacity:.5,roughness:.2,side:Kt,depthWrite:!1});for(const a of[-1,1])for(const[l,u,c]of[[.2,.075,.06],[.14,.055,-.01]]){const h=new Ve(new Gs(1,14).scale(l/2,u,1).translate(a*l/2,0,0).rotateX(-Math.PI/2).rotateY(a*.35),o);h.position.set(a*.03,.09,c),this.wings.push(h),this.group.add(h)}this.group.add(s),this.reset()}reset(){this.here=!1,this.shown=0,this.group.visible=!1,this.errand="home",this.wait=0}arrive(){this.here=!0,this.group.position.copy(this.seat).add(new C(6,3,5)),this.goal.copy(this.seat),this.errand="home",this.wait=1.2}settle(){this.here=!0,this.shown=1,this.group.position.copy(this.seat),this.wait=.3}get hum(){return this.here&&!this.resting?1:0}get resting(){return this.group.position.distanceTo(this.goal)<.06}update(e,t,i){if(this.shown=Ie(this.shown,this.here?1:0,Je(3,e)),this.group.visible=this.shown>.02,!this.group.visible)return;this.group.scale.setScalar(this.shown*1.65);const r=this.group.position,s=t.rain>.25||t.t>.93;if(this.resting&&(this.wait-=e,this.wait<=0&&!(s&&this.errand==="home"))){this.errand!=="home"&&i(this.spot.x,this.spot.v,r,this.errand==="bud");const l=this.flowers.pick(!1,t.x,t.v,6)??this.flowers.pick(!1,this.home.x,this.home.v,8),u=l?null:this.flowers.pick(!0,Math.random()<.6?t.x:this.home.x,Math.random()<.6?t.v:this.home.v,7),c=s?null:l??u;this.errand=c?l?"bud":"flower":"home",c?(this.goal.copy(c.at),this.goal.y+=.12,this.goal.z+=.06,this.spot.x=c.x,this.spot.v=c.v):this.goal.copy(this.seat),this.wait=c?.9:3}const o=r.distanceTo(this.goal);if(o>.05){const l=Math.min(2.6,o*2.2+.25),u=Math.min(1,l*e/o),c=this.goal.x-r.x,h=this.goal.z-r.z,f=Math.min(1,o)*(t.calm?.25:.8);r.x+=c*u+Math.sin(t.clock*4.3)*f*e,r.y+=(this.goal.y-r.y)*u+Math.sin(t.clock*6.1)*f*e,r.z+=h*u+pt(.4,2,o)*e*.9,o>.25&&(this.group.rotation.y=Ty(this.group.rotation.y,Math.atan2(c,h+.001),Je(6,e)))}const a=this.resting&&this.errand!=="bud";this.wings.forEach((l,u)=>{const c=u<2?-1:1;l.rotation.z=c*(a?-.15:.3+Math.sin(t.clock*(t.calm?24:58)+u)*.6)})}}function Ty(n,e,t){let i=e-n;for(;i>Math.PI;)i-=Math.PI*2;for(;i<-Math.PI;)i+=Math.PI*2;return n+i*t}class EC{constructor(e,t,i,r,s){this.home=t,this.perch=i,this.wall=r,this.field=s,this.group=new ht,this.here=!1,this.wings=[],this.from=new C,this.to=new C,this.normal=new C,this.spot={x:0,v:0},this.state="home",this.age=0,this.long=1,this.songIn=3,this.singing=0,this.shown=0;const o=d0(e,131,.85,1.6),a=(l,u,c)=>{const h=Math.sin(c*70)*.06;return u>.02?[.2+h,.088+h*.5,.034+h*.2]:[.52,.36,.21]};this.body=Ds([Zt(Rn(0,0,0,.17,.16,.2).rotateX(-.35),a),Zt(new Vi(.085,.24,.02,1,6,1).translate(0,.14,0).rotateX(-.45).translate(0,.07,-.17),(l,u)=>{const c=Math.sin(u*90)*.08;return[.19+c,.085+c*.5,.032+c*.2]}),...[-1,1].map(l=>Zt(new ri(.008,.008,.14,5).translate(l*.05,-.2,.02),()=>[.4,.2,.1]))],o),this.head=Ds([Zt(Rn(0,0,0,.115,.11,.12),(l,u,c)=>Math.abs(u-.04)<.018&&c>-.02?[.8,.66,.44]:u>0?[.19,.085,.032]:[.56,.4,.25]),Zt(new Pl(.02,.12,6).rotateX(Math.PI/2-.1).translate(0,0,.16),()=>[.07,.05,.03]),...[-1,1].map(l=>Zt(Rn(l*.092,.015,.055,.019,.019,.019),pc))],o);for(const l of[-1,1]){const u=Ds([Zt(Rn(l*.02,-.02,-.07,.026,.085,.16),a)],o);u.position.set(l*.155,.04,.03),this.wings.push(u),this.body.add(u)}this.group.add(this.body,this.head),this.reset()}reset(){this.here=!1,this.shown=0,this.group.visible=!1,this.state="home",this.age=0}arrive(){this.here=!0,this.state="back",this.from.copy(this.perch).add(new C(7,4,7)),this.to.copy(this.perch),this.age=0,this.long=2.2,this.group.position.copy(this.from)}update(e,t,i,r){if(this.shown=Ie(this.shown,this.here?1:0,Je(4,e)),this.group.visible=this.shown>.02,!this.group.visible)return;this.group.scale.setScalar(this.shown*1.5),this.age+=e;const s=this.state==="out"||this.state==="back";if(s){const l=ke(this.age/this.long,0,1),u=l*l*(3-2*l);this.group.position.lerpVectors(this.from,this.to,u);const c=Math.sin(Math.PI*l);this.group.position.y+=c*.7,this.group.position.z+=c*1.5;const h=this.to.x-this.from.x;this.group.rotation.y=Ty(this.group.rotation.y,l>.85?Math.sign(h)*.5:Math.atan2(h,this.to.z-this.from.z+.4),Je(8,e)),l>=1&&(this.age=0,this.state=this.state==="out"?"peck":"home")}else this.state==="peck"?this.age>1.1&&(i(this.spot.x,this.spot.v,this.group.position,this.normal),this.fly("back",this.perch)):(this.group.position.copy(this.perch),t.rain<.3&&t.t<.9&&this.age>9&&this.leave(t),this.songIn-=e,this.songIn<0&&t.rain<.3&&(this.songIn=7+Math.random()*6,this.singing=1.4,r()));this.singing=Math.max(0,this.singing-e);const o=s?0:this.state==="peck"?Math.max(0,Math.sin(this.age*11))*.06:Math.abs(Math.sin(t.clock*2.2))*.012;this.body.position.y=.24+o;const a=this.state==="peck"?Math.max(0,Math.sin(this.age*11))*.9:this.singing>0?-.55+Math.sin(this.singing*40)*.05:Math.sin(t.clock*.7)*.12;this.head.position.set(0,.42+o-Math.max(0,a)*.08,.13+Math.max(0,a)*.05),this.head.rotation.set(a,s?0:Math.sin(Math.floor(t.clock*1.3)*2.4)*.55,0),this.wings.forEach((l,u)=>{const c=u===0?-1:1;l.rotation.z=s?c*(.9+Math.sin(t.clock*(t.calm?18:42))*.9):0})}fly(e,t){this.state=e,this.age=0,this.from.copy(this.group.position),this.to.copy(t),this.long=.7+this.from.distanceTo(this.to)*.16}leave(e){let t=2;for(let i=0;i<24;i+=1){const r=ke((i%3===0?e.x:this.home.x)+(Math.random()-.5)*15,-In+.6,In-.6),s=1+Math.random()*(bi(r)-1.8);if(Math.hypot(r-this.home.x,s-this.home.v)<2)continue;const o=(this.field.coverAt(r,s)+this.field.coverAt(r+.8,s)+this.field.coverAt(r-.8,s)+this.field.coverAt(r,s+.8))/4;o<t&&(t=o,this.spot.x=r,this.spot.v=s)}this.wall.restAt(this.spot.x,this.spot.v,this.to,this.normal),this.fly("out",this.to.clone().addScaledVector(this.normal,.16))}}class TC{constructor(e,t,i,r){this.home=t,this.seat=i,this.wall=r,this.group=new ht,this.pool=new ht,this.here=!1,this.lids=[],this.spot=new C,this.normal=new C,this.coming=0,this.shown=0,this.croakIn=2,this.croaking=0;const s=d0(e,141,.62,3.2),o=(u,c,h)=>{const f=Math.sin(u*47)*Math.sin(h*41+c*23)>.42?.07:0;return c<-.05?[.44,.36,.17]:[.15+f,.115+f*.7,.035+f*.3]};this.body=Ds([Zt(Rn(0,0,0,.26,.17,.27).rotateX(-.28),o),Zt(Rn(0,.085,.2,.19,.115,.15),o),...[-1,1].flatMap(u=>[Zt(Rn(u*.11,.19,.22,.06,.06,.06),o),Zt(Rn(u*.135,.195,.245,.042,.042,.042),(c,h)=>Math.abs(h-.195)<.012?[.02,.02,.02]:[.9,.42,.04]),Zt(Rn(u*.25,-.08,-.1,.09,.08,.17).rotateY(u*.25),o),Zt(Rn(u*.2,-.12,.17,.05,.09,.05),o),Zt(Rn(u*.23,-.17,.23,.07,.02,.07),o)])],s),this.throat=Ds([Zt(Rn(0,0,0,.12,.075,.08),()=>[.6,.5,.26])],s),this.throat.position.set(0,.02,.27),this.body.add(this.throat);for(const u of[-1,1]){const c=Ds([Zt(Rn(0,0,0,.047,.047,.047),o)],s);c.position.set(u*.133,.197,.246),this.lids.push(c),this.body.add(c)}this.group.add(this.body);const a=bh(e,143),l=new yn(1,16,10);for(let u=0;u<9;u+=1){const c=new Ve(l,a),h=.05+u*5%4*.022;c.position.set(i.x+(u-4)*.155,i.y-.06-u%3*.05,i.z+.26+u%2*.07),c.scale.set(h*1.3,h*.8,h),this.pool.add(c)}this.reset()}reset(){this.here=!1,this.shown=0,this.coming=0,this.group.visible=!1,this.pool.visible=!1}arrive(){this.here=!0,this.coming=0}get settled(){return this.here&&this.coming>=1}update(e,t,i){if(this.shown=Ie(this.shown,this.here?1:0,Je(3,e)),this.group.visible=this.shown>.02,!this.group.visible)return;this.group.scale.setScalar(this.shown*1.4),this.coming=Math.min(1,this.coming+e/4.5);const r=this.coming*6,s=ke(r%1*1.8-.4,0,1),o=this.coming>=1?1:(Math.floor(r)+s)/6;if(this.coming<1){const h=Ie(.25,this.home.v-.85,o);this.wall.restAt(this.home.x+(1-o)*2.4,h,this.spot,this.normal),this.spot.addScaledVector(this.normal,.24),this.spot.lerp(this.seat,pt(.8,1,o));const f=Math.sin(Math.PI*s);this.spot.y+=f*.35,this.spot.z+=f*.4,this.group.position.lerp(this.spot,this.coming<.02?1:Je(22,e)),this.group.rotation.set(-.5*(1-o),-.35*(1-o),0)}else this.group.position.lerp(this.seat,Je(8,e)),this.group.rotation.set(0,Math.sin(t.clock*.23)*.3,0);this.pool.visible=this.coming>=1,this.croakIn-=e;const a=t.rain>.2||t.t>.8;this.coming>=1&&this.croakIn<0&&(this.croakIn=(a?4:11)+Math.random()*5,this.croaking=.9,i()),this.croaking=Math.max(0,this.croaking-e);const l=this.croaking>0?1+Math.sin(this.croaking*14)*.25+.5:1+Math.sin(t.clock*6)*.05;this.throat.scale.setScalar(l);const u=Math.sin(t.clock*2.1)*.02;this.body.scale.set(1+u,1-u+s*(this.coming<1?.12:0),1);const c=Math.sin(t.clock*.9)>.985||Math.sin(t.clock*.61+2)>.99;for(const h of this.lids)h.scale.setScalar(c?1.08:.86)}}const AC=["bee","wren","toad"],Op=5,$v=3.4;class bC{constructor(e,t,i,r){this.flowers=r,this.group=new ht,this.list=[];const s=new C,o=new Qe({map:yt(e,151),vertexColors:!0,roughness:.8,side:Kt,emissive:2900488,emissiveIntensity:.4});o.onBeforeCompile=d=>{d.fragmentShader=d.fragmentShader.replace("#include <color_fragment>","diffuseColor.rgb *= mix( vec3( 0.05, 0.09, 0.015 ), vec3( 0.5, 0.66, 0.14 ), vColor.r );").replace("#include <normal_fragment_begin>",Zs)};const a=u0(e,152),l=new Qe({color:16047264,map:a.map,normalMap:a.normal,roughness:.9}),u=f0(7,15),c=nn(515),h=new ft,f=new dn,p=new C,m=new C,M=new C,g=new C(0,1,0);wy.forEach((d,v)=>{const y=new C;t.stoneAt(d.x,d.v,y,s),y.y-=.34,y.z+=.6;const x=new ht;x.position.set(y.x,y.y-.14,y.z-.05);const E=[];for(let b=0;b<12;b+=1)f.setFromEuler(new gi(Math.PI/2+(c()-.5)*.34,(c()-.5)*.3,c()*6)),h.compose(m.set(0,-.09+b*.016,0),f,M.set(1.25,.85,1)),E.push(new Ns(.42+c()*.13,.009+c()*.008,5,34).applyMatrix4(h));const T=new Ve(ar(E),l);T.castShadow=!0,T.receiveShadow=!0,x.add(T);const _=74,S=new sr(u,o,_);for(let b=0;b<_;b+=1){const I=b/_*Math.PI*2+c()*.2,k=c();m.set(Math.cos(I)*(.5+k*.17)*1.22,-.12+(1-k)*.12,Math.sin(I)*(.5+k*.17)*.85),p.set(Math.cos(I)*(.35+k),1,Math.sin(I)*(.35+k)).normalize(),M.setScalar(.75+c()*.5),S.setMatrixAt(b,h.compose(m,f.setFromUnitVectors(g,p),M))}S.castShadow=!0,S.receiveShadow=!0,x.add(S),x.visible=!1,this.group.add(x);const R=new C(y.x,y.y+.95,y.z+.2);this.list.push({place:d,kind:AC[v],seat:y,sign:R,lined:0,taken:!1,waiting:0,nest:x,shown:0})}),this.bee=new wC(e,this.list[0].place,this.list[0].seat,r),this.wren=new EC(e,this.list[1].place,this.list[1].seat,t,i),this.toad=new TC(e,this.list[2].place,this.list[2].seat,t),this.group.add(this.bee.group,this.wren.group,this.toad.group,this.toad.pool)}reset(){for(const e of this.list)e.lined=0,e.taken=!1,e.waiting=0,e.shown=0,e.nest.visible=!1;this.bee.reset(),this.wren.reset(),this.toad.reset()}showcase(){this.reset();const e=this.list[0];e.lined=1,e.taken=!0,e.shown=1,this.bee.settle()}get lined(){return this.list.filter(e=>e.lined>=1).length}get guests(){return this.list.filter(e=>e.taken).length}get bare(){return this.list.filter(e=>e.lined<1).map(e=>e.place)}near(e,t,i){let r=null,s=i;for(const o of this.list){const a=Math.hypot(o.place.x-e,o.place.v-t);a<s&&(s=a,r=o)}return r}line(e,t){return e.lined>=1?!1:(e.lined=Math.min(1,e.lined+t),e.lined>=1)}get beeFlowers(){const e=this.list[0].place;return this.flowers.openNear(e.x,e.v,$v)}get beeBuds(){const e=this.list[0];return e.lined<1||e.taken?0:Math.max(0,Op-this.flowers.allNear(e.place.x,e.place.v,$v))}ready(e,t){return e.lined<1||e.waiting<1.6?!1:e.kind==="bee"?this.beeFlowers>=Op&&t.rain<.25:e.kind==="toad"?t.rain>.2&&t.t>.5||t.t>.8:!0}update(e,t,i){for(const r of this.list)r.lined>=1&&(r.waiting+=e),!r.taken&&this.ready(r,t)&&(r.taken=!0,r.kind==="bee"?this.bee.arrive():r.kind==="wren"?this.wren.arrive():this.toad.arrive(),i.arrived(r)),r.shown=Ie(r.shown,r.lined,Je(4,e)),r.nest.visible=r.shown>.02,r.nest.scale.set(.6+.4*r.shown,Math.max(.01,r.shown),.6+.4*r.shown);this.bee.update(e,t,(r,s,o,a)=>i.beeVisit(r,s,o,a)),this.wren.update(e,t,(r,s,o,a)=>i.wrenSow(r,s,o,a),()=>i.wrenSing(this.list[1].place.x)),this.toad.update(e,t,()=>i.toadCroak(this.list[2].place.x))}}const Hf=[{t:.375,line:"The sun climbs and the stone grows warm."},{t:.565,line:"Afternoon. Seed fluff drifts by, and the sky is filling with rain."},{t:.765,line:"The light turns gold. Swallows are hunting over the lane."},{t:.905,line:"Evening dew. The last buds open, and fireflies come to them."}];function CC(n){const e=Math.floor((6+n*15)*60/10)*10,t=e%60;return`${Math.floor(e/60)}:${t<10?"0":""}${t}`}class RC{constructor(e,t){this.group=new ht,this.mist=[],this.seeds=[],this.birds=[],this.lizard=new ht,this.spots=[],this.spot=0,this.there=0,this.hideFor=0,this.run=0,this.fluffK=0,this.birdK=0;const i=nn(616),r=c0(e);this.mistMat=new q1({map:r,color:16777215,transparent:!0,opacity:0,depthWrite:!1,fog:!1});for(let y=0;y<16;y+=1){const x=new lE(this.mistMat),E=y%2===0;x.position.set(y/16*60-30+i()*4,.5+i()*.6,E?-7-i()*14:5+i()*5),x.scale.set(15+i()*9,2+i()*1.4,1),this.mist.push(x),this.group.add(x)}const s=e.quality==="low"?60:150,o=new Rt;this.fluffAt=new Ct(new Float32Array(s*3),3),o.setAttribute("position",this.fluffAt);for(let y=0;y<s;y+=1)this.seeds.push(i()*40,i()*8.5+.4,i()*11-3,i()*6.28);this.fluffMat=new _h({map:r,color:16774879,size:.13,transparent:!0,opacity:0,depthWrite:!1}),this.fluff=new e0(o,this.fluffMat),this.fluff.frustumCulled=!1,this.group.add(this.fluff);const a=new r0;a.moveTo(0,.09),a.quadraticCurveTo(.4,.17,.85,-.2),a.quadraticCurveTo(.36,-.01,0,-.07);const l=new wh(a,6).rotateX(-Math.PI/2),u=l.clone().scale(-1,1,1),c=ar([new as(.06,.24,4,8).rotateX(Math.PI/2).toNonIndexed(),new Pl(.035,.42,4).rotateX(Math.PI/2+.05).rotateY(.2).translate(.05,0,.32).toNonIndexed(),new Pl(.035,.42,4).rotateX(Math.PI/2+.05).rotateY(-.2).translate(-.05,0,.32).toNonIndexed()]),h=new Qe({color:2568783,map:yt(e,161),roughness:.45,side:Kt});for(let y=0;y<7;y+=1){const x=new ht,E=new Ve(u,h),T=new Ve(l,h);x.add(new Ve(c,h),E,T),x.visible=!1,this.group.add(x),this.birds.push({body:x,left:E,right:T,phase:i()*6.28+y,wide:9+i()*9})}const f=new Qe({map:yt(e,162),bumpMap:yt(e,163),bumpScale:2,vertexColors:!0,roughness:.55}),p=y=>{const x=y.toNonIndexed(),E=x.attributes.position,T=new Float32Array(E.count*3);for(let _=0;_<E.count;_+=1){const S=Math.abs(Math.abs(E.getX(_))-.045)<.014&&E.getY(_)>.05,R=Math.sin(E.getZ(_)*60)*Math.sin(E.getX(_)*90+1)>.5?.6:1;S?T.set([.6,.52,.18],_*3):T.set([.2*R,.16*R,.05*R],_*3)}return x.setAttribute("color",new Ct(T,3)),x},m=[];for(const[y,x,E]of[[-1,.15,.6],[1,.15,-.6],[-1,-.12,-.5],[1,-.12,.5]])m.push(p(new as(.017,.13,3,6).rotateZ(Math.PI/2-y*.35).translate(y*.1,.03,0).rotateY(E).translate(0,0,x)));const M=new Ve(ar([p(new yn(1,14,10).scale(.075,.055,.24).translate(0,.06,0)),p(new yn(1,12,10).scale(.056,.045,.1).translate(0,.09,.27)),...m]),f),g=new ri(.045,.004,.56,7,8).rotateX(Math.PI/2).translate(0,.05,-.28),d=g.attributes.position;for(let y=0;y<d.count;y+=1){const x=ke(-d.getZ(y)/.56,0,1);d.setX(y,d.getX(y)+Math.sin(x*3.4)*.1*x),d.setY(y,d.getY(y)-x*.03)}this.tail=new Ve(p(g),f),this.tail.position.z=-.19,this.lizard.add(M,this.tail);for(const y of[M,this.tail])y.castShadow=!0,y.receiveShadow=!0;this.lizard.visible=!1,this.group.add(this.lizard);const v=new C;for(const y of[-12.5,-1.5,6.2,14.5]){const x=new C;t.restAt(y,is(y)+.35,x,v),x.addScaledVector(v,.02),this.spots.push({at:x,turn:1.2+i()*.7})}}reset(){this.there=0,this.hideFor=0,this.run=0,this.spot=1,this.fluffK=0,this.birdK=0}update(e,t,i,r,s,o,a){const l=pt(.17,.02,i),u=pt(.9,1,i)*.55;this.mistMat.opacity=Ie(this.mistMat.opacity,Math.max(l*.34,u*.4,s*(1-r)*.2),Je(.6,e));const c=pt(.1,0,i)+pt(.86,.95,i)*.8;if(this.mistMat.color.setRGB(1,Ie(1,.86,c),Ie(1,.8,c)),this.mist.forEach((M,g)=>{M.position.x+=e*(.12+g%3*.06),M.position.x>32&&(M.position.x=-32),M.visible=this.mistMat.opacity>.01}),this.fluffK=Ie(this.fluffK,pt(.45,.55,i)*pt(.8,.72,i)*(1-r),Je(.7,e)),this.fluff.visible=this.fluffK>.02,this.fluffMat.opacity=this.fluffK*.9,this.fluff.visible){for(let M=0;M<this.fluffAt.count;M+=1){const g=M*4;this.seeds[g]+=e*(.7+Math.sin(t*.4+this.seeds[g+3])*.35);const d=((this.seeds[g]-o.x)%40+60)%40-20+o.x;this.fluffAt.setXYZ(M,d,this.seeds[g+1]+Math.sin(t*.8+this.seeds[g+3])*.4,this.seeds[g+2]+Math.cos(t*.5+this.seeds[g+3])*.5)}this.fluffAt.needsUpdate=!0}this.birdK=Ie(this.birdK,pt(.74,.79,i)*pt(.97,.92,i)*(r>.5?.3:1),Je(.5,e)),this.birds.forEach((M,g)=>{if(M.body.visible=this.birdK>(g+.5)/this.birds.length,!M.body.visible)return;const d=t*(.34+g%3*.05)+M.phase,v=o.x+Math.sin(d)*M.wide,y=8.6+Math.sin(d*1.7+M.phase)*2.2+g%3,x=-11+Math.cos(d*1.31)*7,E=M.body.position,T=v-E.x,_=y-E.y,S=x-E.z,R=Math.hypot(T,S)||1;E.set(v,y,x),M.body.rotation.set(ke(_/R,-.7,.7),Math.atan2(-T,-S),Math.cos(d)*.6,"YXZ");const b=Math.sin(t*9+M.phase)>-.2?Math.sin(t*19+M.phase)*.55:.12;M.left.rotation.z=-b,M.right.rotation.z=b});const h=i>.36&&i<.6&&r<.05;this.hideFor-=e;const p=this.spots[this.spot].at.distanceTo(o)<2.3;h&&p&&this.there>.5&&this.run<=0&&(this.run=.7,this.hideFor=6),this.run>0&&(this.run=Math.max(0,this.run-e));const m=h&&this.hideFor<0&&!p;if(this.there<.02&&this.run<=0){let M=99;this.spots.forEach((g,d)=>{const v=g.at.distanceTo(o);v>3&&v<M&&(M=v,this.spot=d)})}if(this.there=Ie(this.there,m||this.run>0?1:0,Je(this.run>0?9:3,e)),this.lizard.visible=this.there>.02,this.lizard.visible){const M=this.spots[this.spot],g=this.hideFor>0?.7-this.run:0;this.lizard.position.set(M.at.x+Math.sin(M.turn)*g*2.6,M.at.y+.02,M.at.z+Math.cos(M.turn)*g*2.6-g*1.5),this.lizard.rotation.y=M.turn+(g>0&&!a?Math.sin(t*34)*.16:0),this.lizard.scale.setScalar(1.5*this.there),this.tail.rotation.y=Math.sin(t*(g>0?30:.8))*(g>0?.3:.14)}}}function PC(n,e){const t=new ht,i=new Qe({color:13211711,map:yt(n,91),metalness:.85,roughness:.32}),r=Fl(n,92),s=new Qe({color:13088150,map:r.map,normalMap:r.normal,roughness:.7}),o=new Qe({color:3112878,map:yt(n,93),roughness:.08,envMapIntensity:2.4}),a=new Qe({color:10119732,map:yt(n,94),roughness:.45}),l=new Qe({color:7164980,map:r.map,normalMap:r.normal,roughness:.95}),u=new Qe({color:9329468,map:r.map,normalMap:r.normal,metalness:.5,roughness:.65}),c=new ht;for(let E=0;E<46;E+=1){const T=E/46,_=T*Math.PI*2*2.6,S=.36*Math.exp(-T*1.9),R=new Ve(new yn(.115*Math.exp(-T*1.7),8,6),s);R.position.set(Math.cos(_)*S,.03,Math.sin(_)*S),R.scale.set(1.15,.8,.5),R.rotation.y=-_+Math.PI/2,c.add(R)}const h=new ht;h.add(new Ve(new ri(.2,.2,.04,28),i),new Ve(new Ns(.19,.03,8,28).rotateX(Math.PI/2),i));for(const[E,T]of[[.05,.05],[-.05,.05],[.05,-.05],[-.05,-.05]])h.add(new Ve(new ri(.02,.02,.05,8).translate(E,.003,T),l));h.rotation.x=.2;const f=new ht;f.add(new Ve(new Ns(.1,.075,14,26).rotateX(.9),o));const p=new ht,m=new Ve(new as(.1,.09,6,14),a),M=new Ve(new yn(.13,16,8,0,Math.PI*2,0,Math.PI/2),l);M.position.y=.05,p.add(m,M),p.rotation.set(1.2,0,.4);const g=new ht;g.add(new Ve(new Ns(.13,.03,8,22).rotateX(Math.PI/2),u),new Ve(new ri(.028,.028,.5,8).rotateZ(Math.PI/2).translate(.37,0,0),u));for(const E of[.5,.58])g.add(new Ve(new Vi(.045,.03,.13).translate(E,0,.07),u));const d=[],v=new C(0,1,0),y=new C,x=(E,T,_,S,R,b,I)=>{const k=new C;e.restAt(T,_,k,y);const X=new ht;X.add(E),X.position.copy(k).addScaledVector(y,S),X.quaternion.setFromUnitVectors(v,y),X.scale.setScalar(R),X.traverse(U=>{U.castShadow=!0,U.receiveShadow=!0}),t.add(X),d.push({place:{x:T,v:_},name:b,line:I,at:X.position,piece:X,found:!1,shine:0})};return x(c,-11.9,5,.02,1.15,"Ammonite","An ammonite, older than the hill the wall was cut from."),x(h,-4.4,bi(-4.4)-.9,.1,1,"Brass button","A brass button, off the coat of whoever built this."),x(f,4.6,bi(4.6)-1.2,.13,1.1,"Blue bead","A blue glass bead. A magpie must have left it here."),x(p,11.6,.95,.16,1.2,"Acorn","An acorn, tucked away and forgotten."),x(g,21.3,2.2,.08,1.15,"Old key","A rusted key. Its door is long gone."),{group:t,list:d}}class LC{constructor(e,t){this.flowers=t,this.group=new ht,this.each=[];const i=new r0;i.moveTo(0,-.02),i.bezierCurveTo(.05,.16,.2,.2,.19,.07),i.bezierCurveTo(.19,0,.1,0,.1,-.02),i.bezierCurveTo(.17,-.06,.12,-.18,.05,-.13),i.bezierCurveTo(.02,-.1,0,-.06,0,-.02);const r=new wh(i,6).rotateX(-Math.PI/2),s=r.clone().scale(-1,1,1),o=nn(66),a=new Qe({color:2826523,map:yt(e,95),roughness:.8});for(let l=0;l<6;l+=1){const u=new Qe({color:[16049824,15921384,8366556][l%3],map:yt(e,96),roughness:.7,side:Kt}),c=new ht,h=new Ve(s,u),f=new Ve(r,u);h.castShadow=!0,f.castShadow=!0,c.add(new Ve(new as(.01,.12,3,6).rotateX(Math.PI/2),a),h,f);const p=new C((o()*2-1)*16,4+o()*4,2+o()*3);c.position.copy(p),this.group.add(c),this.each.push({body:c,left:h,right:f,goal:p.clone(),wait:o()*4,phase:o()*6,home:p,here:0})}}update(e,t,i,r){this.each.forEach((s,o)=>{const a=i>.5&&(o<2||this.flowers.opened>o*6)?1:0;if(s.here=Ie(s.here,a,Je(.8,e)),s.body.visible=s.here>.03,!s.body.visible)return;s.body.scale.setScalar(s.here),s.wait-=e;const l=s.body.position,u=l.distanceTo(s.goal);if(s.wait<0){s.wait=4+Math.random()*5;const p=this.flowers.opened>0&&Math.random()<.8?this.flowers.place(Math.floor(Math.random()*this.flowers.total)):null;p?s.goal.copy(p):s.goal.set(r.x+(Math.random()-.5)*9,ke(r.y+(Math.random()-.3)*3,1,9),r.z+.8+Math.random()*2)}const c=u<.12,h=Math.min(1.7,u*1.4+.1);if(!c){const p=(s.goal.x-l.x)/u,m=(s.goal.y-l.y)/u,M=(s.goal.z-l.z)/u,g=Math.min(1,u)*.9;l.x+=(p*h+Math.sin(t*3.1+s.phase)*g)*e,l.y+=(m*h+Math.sin(t*5.3+s.phase*2)*g)*e,l.z+=(M*h+Math.cos(t*2.7+s.phase)*g*.6)*e,l.z=Math.max(l.z,l.y<6.8?.6-l.y*.04:-3),s.body.rotation.y=Math.atan2(-p,-M)}const f=c?.9+Math.sin(t*1.6+s.phase)*.5:Math.sin(t*21+s.phase)*1.05+.2;s.left.rotation.z=-f,s.right.rotation.z=f})}}class IC{constructor(e,t){this.flowers=t,this.seed=[];const i=e.quality==="low"?60:150,r=nn(5);this.pos=new Ct(new Float32Array(i*3),3),this.col=new Ct(new Float32Array(i*3),3);for(let o=0;o<i;o+=1)this.seed.push((r()*2-1)*25,.5+r()*7.5,r()<.7?1.2+r()*6:-4-r()*12,r()*6.28);const s=new Rt;s.setAttribute("position",this.pos),s.setAttribute("color",this.col),this.points=new e0(s,new _h({map:c0(e),size:.22,vertexColors:!0,transparent:!0,depthWrite:!1,blending:Sl})),this.points.frustumCulled=!1}update(e,t){if(this.points.visible=t>.02,!!this.points.visible){for(let i=0;i<this.pos.count;i+=1){const r=this.seed[i*4],s=this.seed[i*4+1],o=this.seed[i*4+2],a=this.seed[i*4+3];let l=r+Math.sin(e*.31+a)*1.2,u=s+Math.sin(e*.47+a*2)*.6,c=o+Math.cos(e*.27+a)*.8;const h=i%3>0&&i*4<this.flowers.total?this.flowers.place(i*4):null;if(h){const p=pt(.1+i%7*.05,.55+i%7*.05,t);l=Ie(l,h.x+Math.sin(e*.7+a)*.16,p),u=Ie(u,h.y+.14+Math.sin(e*.9+a*2)*.09,p),c=Ie(c,h.z+.14+Math.cos(e*.6+a)*.1,p)}this.pos.setXYZ(i,l,u,c);const f=Math.pow(Math.max(0,Math.sin(e*.9+a*3)),2)*t*1.7;this.col.setXYZ(i,f,f*.92,f*.36)}this.pos.needsUpdate=!0,this.col.needsUpdate=!0}}}const Or=new C,NC=[[0,0],[0,46],[46,0],[-46,0],[0,-46],[92,0],[-92,0]];function Kv(n){var e;(e=n.getContext("2d"))==null||e.clearRect(0,0,n.width,n.height)}const Ay="'Rubik', ui-sans-serif, system-ui, sans-serif",na="#d8f08a",DC="rgba(236, 240, 220, 0.9)",Zc="rgba(14, 24, 12, 0.72)",kp=12;function Zv(n,e,t,i,r,s){n.beginPath(),n.moveTo(e+s,t),n.arcTo(e+i,t,e+i,t+r,s),n.arcTo(e+i,t+r,e,t+r,s),n.arcTo(e,t+r,e,t,s),n.arcTo(e,t,e+i,t,s),n.closePath(),n.fill()}const Jv=n=>n.unit==="%"?`${n.have}%`:`${n.have} of ${n.goal}`;function Qv(n,e,t,i,r,s){const o=ke(1-e.since/1.4,0,1),a=r*(1+(s?0:Math.sin(o*Math.PI)*.22));if(n.fillStyle=e.done?na:Zc,n.beginPath(),n.arc(t,i,a,0,7),n.fill(),n.lineWidth=2,n.strokeStyle="rgba(236, 240, 220, 0.35)",n.beginPath(),n.arc(t,i,a,0,7),n.stroke(),e.done){n.strokeStyle="#1d2a12",n.lineWidth=2.4,n.lineCap="round",n.lineJoin="round",n.beginPath(),n.moveTo(t-r*.42,i+r*.04),n.lineTo(t-r*.08,i+r*.38),n.lineTo(t+r*.46,i-r*.32),n.stroke(),o>0&&!s&&(n.strokeStyle=`rgba(216, 240, 138, ${o.toFixed(2)})`,n.lineWidth=2,n.beginPath(),n.arc(t,i,r+(1-o)*22,0,7),n.stroke());return}e.have>0&&(n.strokeStyle=na,n.lineCap="butt",n.beginPath(),n.arc(t,i,a,-Math.PI/2,-Math.PI/2+e.have/e.goal*Math.PI*2),n.stroke()),n.save(),n.translate(t,i),n.scale(a/17,a/17),Cy(n,e.kind),n.restore()}function by(n,e){n.font=`500 14px ${Ay}`;let t=0,i=0;for(const r of e)t=Math.max(t,n.measureText(r.label).width),i=Math.max(i,n.measureText(r.unit==="%"?"100%":`${r.goal} of ${r.goal}`).width);return Math.ceil(kp+30+t+16+i+kp)}function UC(n,e,t,i){const{free:r,shape:s}=e;if(n.textBaseline="middle",s==="wide"){const f=kp,p=by(n,t.aims),m=28*t.aims.length+f*2-6,M=e.width-e.inset.right-20-p,g=Math.max(e.inset.top+16,e.pause?e.pause.bottom+12:0);return n.fillStyle=Zc,Zv(n,M,g,p,m,14),t.aims.forEach((d,v)=>{const y=g+f-3+28*(v+.5);Qv(n,d,M+f+10,y,10,t.calm),n.fillStyle=d.done?na:"#f4f1e2",n.textAlign="left",n.fillText(d.label,M+f+30,y+1),n.textAlign="right",n.fillText(Jv(d),M+p-f,y+1)}),{bottom:g+m,left:M}}const o=32,a=i+18,l=(r.left+r.right)/2;t.aims.forEach((h,f)=>Qv(n,h,l+(f-2)*o,a,12,t.calm));let u=null;for(const h of t.aims)h.since<4&&(!u||h.since<u.since)&&(u=h);let c=a+16;if(u){n.font=`500 13px ${Ay}`;const h=u.done?`${u.label}: done`:`${u.short}: ${Jv(u)}`,f=n.measureText(h).width+20;n.fillStyle=Zc,Zv(n,l-f/2,c+4,f,24,12),n.fillStyle=u.done?na:"#f4f1e2",n.textAlign="center",n.fillText(h,l,c+17),c+=28}return{bottom:c,left:r.right}}function FC(n,e,t){const{free:i,shape:r}=e,s=r==="wide",o=s?Math.min(260,e.width*.24):Math.min(200,(i.right-i.left)*.5),a=s?Math.min(e.width/2,e.width-e.inset.right-20-by(n,t.aims)-24-o/2):(i.left+i.right)/2,l=s?20:11;let u=(s?e.inset.top+18:i.top+10)+l+6;const c=e.objective;s&&c&&c.right>a-o/2-16&&(u=Math.max(u,c.bottom+14+l));const h=M=>[a-o/2+M*o,u-Math.sin(Math.PI*M)*l],f=(M,g,d,v)=>{n.strokeStyle=d,n.lineWidth=v,n.beginPath();for(let y=0;y<=24;y+=1){const[x,E]=h(M+(g-M)*y/24);y===0?n.moveTo(x,E):n.lineTo(x,E)}n.stroke()};n.lineCap="round",f(0,1,"rgba(12, 20, 10, 0.45)",6),f(0,1,"rgba(244, 240, 220, 0.55)",2);for(const M of t.showers)f(M.from,M.to,"rgba(150, 205, 240, 0.95)",4);t.t>.004&&f(0,t.t,"rgba(255, 224, 150, 0.95)",2);const[p,m]=h(ke(t.t,0,1));return n.fillStyle="rgba(12, 20, 10, 0.55)",n.beginPath(),n.arc(p,m,8.5,0,7),n.fill(),n.fillStyle=t.t>.9?"#ffb27a":"#ffe39a",n.beginPath(),n.arc(p,m,6,0,7),n.fill(),u+10}function Cy(n,e){if(n.lineWidth=2,n.lineCap="round",n.lineJoin="round",e==="drip")n.fillStyle="#a9dcf5",n.beginPath(),n.moveTo(0,-9),n.bezierCurveTo(2,-4,6,-1,6,3),n.arc(0,3,6,0,Math.PI),n.bezierCurveTo(-6,-1,-2,-4,0,-9),n.fill();else if(e==="snail"){n.strokeStyle="#f0c98c",n.beginPath();for(let t=0;t<=30;t+=1){const i=t*.36,r=6.5*(1-t/34),s=-1+Math.cos(i)*r,o=-1+Math.sin(i)*r;t===0?n.moveTo(s,o):n.lineTo(s,o)}n.moveTo(-8,7),n.lineTo(7,7),n.lineTo(9,2),n.stroke()}else if(e==="hollow")n.strokeStyle="#e8d6a6",n.beginPath(),n.moveTo(-8,7),n.lineTo(-8,0),n.arc(0,0,8,Math.PI,0),n.lineTo(8,7),n.stroke(),n.fillStyle="#c3dc6e",n.beginPath(),n.arc(0,2,5.4,0,Math.PI),n.fill();else if(e==="stalk")n.strokeStyle="#d98a52",n.beginPath(),n.moveTo(-1,8),n.quadraticCurveTo(-2,0,-5,-4),n.moveTo(1,8),n.quadraticCurveTo(2,0,4,-6),n.stroke(),n.fillStyle="#ffd27a",n.beginPath(),n.arc(-5.4,-5,2.8,0,7),n.arc(4.4,-7,2.8,0,7),n.fill();else if(e==="flower"){n.fillStyle="#f6c6dc";for(let t=0;t<5;t+=1){const i=t/5*Math.PI*2-Math.PI/2;n.beginPath(),n.arc(Math.cos(i)*5,Math.sin(i)*5,3.7,0,7),n.fill()}n.fillStyle="#f2b632",n.beginPath(),n.arc(0,0,3,0,7),n.fill()}else n.fillStyle="#a9b0a0",n.fillRect(-9,4,18,4),n.fillStyle="#a7cf55",n.beginPath(),n.arc(-4,2,4.4,Math.PI,0),n.arc(3.6,2,5.2,Math.PI,0),n.closePath(),n.fill(),n.fillRect(-8,1.6,16.8,2.4)}function OC(n,e,t,i,r,s){n.save(),n.translate(t,i),n.fillStyle=Zc,n.strokeStyle=r?na:"rgba(236, 240, 220, 0.75)",n.lineWidth=2,n.beginPath(),n.arc(0,0,15,0,7),n.fill(),n.stroke(),s!==null&&(n.save(),n.rotate(s),n.fillStyle=r?na:DC,n.beginPath(),n.moveTo(25,0),n.lineTo(18,-6),n.lineTo(18,6),n.closePath(),n.fill(),n.restore()),Cy(n,e),n.restore()}function kC(n,e,t){const i=n.getContext("2d");if(!i)return;const r=n.width,s=n.height;i.clearRect(0,0,r,s);const o=e.free;if(o.bottom-o.top<60||o.right-o.left<80)return;const a=FC(i,e,t),l=UC(i,e,t,a),u=e.shape==="wide",c=u?a:l.bottom,h=32,f=o.left+h,p=o.right-h,m=Math.max(o.top,c)+h,M=o.bottom-h;if(p<=f||M<=m)return;const g=[];for(const d of t.signs){Or.copy(d.at).project(t.camera);const v=Or.z>1;let y=r/2+Or.x*(r/2)*(v?-1:1),x=s/2-Or.y*(s/2)*(v?-1:1);const E=!v&&y>f&&y<p&&x>m&&x<M;let T=null;if(E)!t.calm&&d.strong&&(x+=Math.sin(t.time*2.4)*3);else{const S=y,R=x;y=v?y>r/2?p:f:ke(y,f,p),x=ke(x,m,M),T=Math.atan2(R-x,S-y)}u&&y>l.left-26&&x<l.bottom+26&&(x=l.bottom+26,T===null&&(T=Math.atan2(s/2-Or.y*(s/2)-x,.001)));let _=!1;for(const[S,R]of NC){const b=y+S,I=x+R;if((S!==0||R!==0)&&(b<f||b>p||I<m||I>M)||u&&b>l.left-26&&I<l.bottom+25)continue;let k=!0;for(let X=0;X<g.length;X+=2)Math.hypot(g[X]-b,g[X+1]-I)<44&&(k=!1);if(k){y=b,x=I,_=!0;break}}_&&(g.push(y,x),OC(i,d.kind,y,x,d.strong,T))}if(t.ring){Or.copy(t.ring.at).project(t.camera);const d=ke(r/2+Or.x*(r/2),f,p),v=ke(s/2-Or.y*(s/2),m,M);i.lineCap="round",i.strokeStyle="rgba(14, 24, 12, 0.6)",i.lineWidth=8,i.beginPath(),i.arc(d,v,34,0,7),i.stroke(),i.strokeStyle="#d8f08a",i.lineWidth=4,i.beginPath(),i.arc(d,v,34,-Math.PI/2,-Math.PI/2+ke(t.ring.fill,.01,1)*Math.PI*2),i.stroke()}}const Ms=(n,e,t,i,r,s,o,a)=>({t:n,power:r,fill:a,zenith:new De(e),horizon:new De(t),sun:new De(i),above:new De(s),below:new De(o)}),Gu=[Ms(0,3957676,16756868,16754792,3,10795236,7362890,1.35),Ms(.12,4161488,16767400,16763790,3.9,11587056,7889992,1.35),Ms(.34,3111636,12181236,16773330,4.3,12376308,8288336,1.4),Ms(.6,3834064,13362414,16771782,4.2,12375278,8418892,1.4),Ms(.8,4882124,16765074,16758366,4.2,12106972,8676932,1.25),Ms(.92,4477600,16750176,16746052,2.9,10523852,6703676,1.15),Ms(1,2042982,12610194,16740432,.8,8687824,4735574,1.6)],zC="varying vec3 vDir; void main() { vDir = normalize( position ); vec4 p = projectionMatrix * mat4( mat3( viewMatrix ) ) * vec4( position, 1.0 ); gl_Position = p.xyww; }",BC=`
varying vec3 vDir;
uniform vec3 uZenith; uniform vec3 uHorizon; uniform vec3 uSun; uniform vec3 uSunDir; uniform float uCloud; uniform float uTime; uniform float uStars; uniform float uBow; uniform float uMoon;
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
  if ( uMoon > 0.001 ) {
    // A half moon, up over the meadow as the sun goes.
    vec3 m = normalize( vec3( 0.36, 0.215, -0.9 ) );
    float near = max( dot( d, m ), 0.0 );
    float disc = smoothstep( 0.99945, 0.99958, near );
    float shade = smoothstep( -0.01, 0.013, dot( d - m, normalize( vec3( -0.7, -0.35, 0.0 ) ) ) );
    c += vec3( 1.0, 0.95, 0.84 ) * ( disc * shade * 1.5 + pow( near, 260.0 ) * 0.16 ) * uMoon * ( 1.0 - k * 0.7 );
  }
  gl_FragColor = vec4( c, 1.0 );
}`;class HC{constructor(e,t){this.kit=e,this.scene=t,this.sun=new Np(16777215,3),this.fill=new ly(16777215,0,1),this.fog=new Km(16777215,.011),this.direction=new C(0,1,0),this.dusk=0,this.light=1,this.u={uZenith:{value:new De},uHorizon:{value:new De},uSun:{value:new De},uSunDir:{value:new C(0,1,0)},uCloud:{value:0},uTime:{value:0},uStars:{value:0},uBow:{value:0},uMoon:{value:0}},this.grey=new De(9279907),this.slate=new De(6187896);const i=new Ve(new yn(300,32,20),new Xn({uniforms:this.u,vertexShader:zC,fragmentShader:BC,side:Nn,depthWrite:!1,fog:!1}));i.frustumCulled=!1,i.renderOrder=-10,this.sun.castShadow=e.quality!=="low";const r=e.quality==="high"?2048:1024;this.sun.shadow.mapSize.set(r,r);const s=this.sun.shadow.camera;s.left=-13,s.right=13,s.top=13,s.bottom=-13,s.near=1,s.far=70,this.sun.shadow.bias=-4e-4,this.sun.shadow.normalBias=.05,this.sun.shadow.radius=3,t.fog=this.fog,t.add(i,this.sun,this.sun.target,this.fill)}update(e,t,i,r,s){let o=0;for(;o<Gu.length-2&&Gu[o+1].t<t;)o+=1;const a=Gu[o],l=Gu[o+1],u=pt(a.t,l.t,t),c=this.u;c.uTime.value+=e,c.uZenith.value.lerpColors(a.zenith,l.zenith,u).lerp(this.slate,i*.72),c.uHorizon.value.lerpColors(a.horizon,l.horizon,u).lerp(this.grey,i*.66),c.uSun.value.lerpColors(a.sun,l.sun,u),c.uCloud.value=i,c.uBow.value=r,this.dusk=pt(.84,1,t),c.uStars.value=pt(.92,1,t)*(1-i),c.uMoon.value=pt(.87,.98,t)*(1-i*.8);const h=Math.PI*(.05+t*.9);this.direction.set(Math.cos(h)*1.05,.06+Math.sin(h)*.85,.58+Math.sin(h)*.2).normalize(),c.uSunDir.value.copy(this.direction),this.sun.color.copy(c.uSun.value),this.sun.intensity=Ie(a.power,l.power,u)*(1-i*.8);const f=26/this.sun.shadow.mapSize.x;this.sun.target.position.set(Math.round(s.x/f)*f,Math.round(s.y/f)*f,Math.round(s.z/f)*f),this.sun.position.copy(this.sun.target.position).addScaledVector(this.direction,34),this.fill.color.lerpColors(a.above,l.above,u).lerp(this.grey,i*.4),this.fill.groundColor.lerpColors(a.below,l.below,u),this.fill.intensity=Ie(a.fill,l.fill,u)*(1+i*.12),this.light=(1-this.dusk*.75)*(1-i*.3),this.scene.environmentIntensity=.42*this.light,this.fog.color.copy(c.uHorizon.value).lerp(c.uZenith.value,.18),this.fog.density=Ie(.0085,.021,i)+pt(.16,0,t)*.009}}function GC(n){const e=new Zm,t=new yn(20,24,16),i=t.attributes.position,r=new Float32Array(i.count*3);for(let u=0;u<i.count;u+=1){const c=i.getY(u)/20,h=pt(-.04,.12,c),f=pt(.1,.9,c);r[u*3]=Ie(.12,Ie(.95,.32,f),h),r[u*3+1]=Ie(.14,Ie(.95,.55,f),h),r[u*3+2]=Ie(.06,Ie(.88,.95,f),h)}t.setAttribute("color",new Ct(r,3)),e.add(new Ve(t,new Cl({vertexColors:!0,side:Nn})));const s=new Cl;s.color.setRGB(14,12,9);const o=new Ve(new yn(1.6,12,8),s);o.position.set(6,11,10),e.add(o);const a=new Ul(n.renderer),l=a.fromScene(e,.03).texture;return a.dispose(),l}const Jc={x:-10.6,v:2.1};function VC(){const i=[],r=[],s=[],o=[],a=new De(14856818),l=new De(8013094),u=new De(15784360),c=new De;for(let f=0;f<=90;f+=1){const p=f/90,m=-.5+p*2.75*Math.PI*2,M=Math.exp(-p*2.35),g=.235*M,d=.165*M,v=.13*(1-M);for(let y=0;y<=14;y+=1){const x=y/14*Math.PI*2,E=g+Math.cos(x)*d;i.push(v*.55+Math.sin(x)*d*1.05,Math.sin(m+Math.PI)*E*-1,Math.cos(m+Math.PI)*E*-1);const T=Math.max(0,Math.cos(x*3+.6))*.85;if(c.copy(a).lerp(l,T).lerp(u,.25*(1-p)+.12*Math.sin(p*160)),r.push(c.r,c.g,c.b),s.push(p*9,y/14),f<90&&y<14){const _=f*15+y;o.push(_,_+14+1,_+1,_+1,_+14+1,_+14+2)}}}const h=new Rt;return h.setAttribute("position",new rt(i,3)),h.setAttribute("color",new rt(r,3)),h.setAttribute("uv",new rt(s,2)),h.setIndex(o),h.computeVertexNormals(),h}function WC(){const t=[],i=[],r=[];for(let o=0;o<=26;o+=1){const a=o/26,l=-.52+a*1.05,u=Math.max(0,(a-.7)/.3),c=.15*Math.pow(Math.sin(Math.PI*Math.min(1,.06+a*.92)),.55)*(1-u*.22),h=(.05+.13*Math.sin(Math.PI*ke(a*.95,0,1)))*(1-u*.15),f=u*u*.17;for(let p=0;p<=14;p+=1){const m=p/14*Math.PI*2,M=Math.sin(m);if(t.push(Math.cos(m)*c*(M<0?1.25:1),f+(M>0?M*h:M*.02)+.02,l),i.push(p/14*2,a*4),o<26&&p<14){const g=o*15+p;r.push(g,g+1,g+14+1,g+1,g+14+2,g+14+1)}}}const s=new Rt;return s.setAttribute("position",new rt(t,3)),s.setAttribute("uv",new rt(i,2)),s.setIndex(r),s.computeVertexNormals(),s}class XC{constructor(e,t,i){this.wall=t,this.field=i,this.group=new ht,this.at=new C,this.x=Jc.x,this.v=Jc.v,this.met=!1,this.wanting=!1,this.cover=0,this.body=new ht,this.horns=[],this.hood=new ht,this.fronds=[],this.out=1,this.heading=0,this.shown=0,this.clock=0,this.normal=new C(0,0,1),this.spot=new C,this.aim=new C,this.ahead=new C,this.side=new C,this.basis=new ft,this.turn=new dn,this.spare=new C;const r=new Qe({color:11901560,map:yt(e,31),bumpMap:yt(e,32),bumpScale:1.2,roughness:.35}),s=new Ve(WC(),r);s.castShadow=!0,s.receiveShadow=!0,this.body.add(s);const o=new Qe({color:1840402,map:yt(e,33),roughness:.15});for(const[c,h,f]of[[-.06,.24,-.28],[.06,.24,.28],[-.05,.09,-.4],[.05,.09,.4]]){const p=new ht,m=new Ve(new ri(.011,.019,h,7).translate(0,h/2,0),r),M=new Ve(new yn(h>.1?.024:.013,10,8),h>.1?o:r);M.position.y=h,m.castShadow=!0,p.add(m,M),p.position.set(c,h>.1?.25:.18,h>.1?.43:.52),p.rotation.set(h>.1?.45:1.15,0,-f),this.horns.push(p),this.body.add(p)}this.shell=new Ve(VC(),new Qe({map:yt(e,34),bumpMap:yt(e,35),bumpScale:.8,vertexColors:!0,roughness:.38,side:Kt})),this.shell.castShadow=!0,this.shell.receiveShadow=!0,this.shell.position.z=-.08,this.shell.scale.setScalar(1.12),this.group.add(this.body,this.shell),this.group.scale.setScalar(1.25);const a=new nr(.4,1.15,2,8);a.translate(0,.575,0);const l=a.attributes.position;for(let c=0;c<l.count;c+=1){const h=l.getY(c)/1.15;l.setXYZ(c,l.getX(c),Math.sin(h*1.7)*.78,(1-Math.cos(h*1.7))*.36-Math.abs(l.getX(c))*.15)}for(let c=0;c<l.count;c+=1)a.attributes.normal.setXYZ(c,l.getX(c)*.6,1,-.5);const u=new Qe({map:Sy(e),alphaTest:.45,side:Kt,roughness:.75,emissive:1318662,emissiveIntensity:.5});u.onBeforeCompile=c=>{c.fragmentShader=c.fragmentShader.replace("#include <normal_fragment_begin>",Zs)};for(let c=0;c<11;c+=1){const h=new Ve(a,u),f=c/11*Math.PI*2;h.position.set(Math.cos(f)*.86,-.05,Math.sin(f)*.86),h.rotation.y=-f-Math.PI/2+c*37%7*.05,h.castShadow=!0,this.fronds.push(h),this.hood.add(h)}this.group.add(this.hood)}reset(e,t){this.x=e,this.v=t,this.met=!1,this.wanting=!1,this.cover=0,this.shown=0,this.out=.35,this.heading=.4,this.wall.restAt(e,t,this.at,this.normal)}update(e,t,i,r){this.clock+=e;const s=t-this.x,o=i-this.v,a=Math.hypot(s,o),l=this.cover>=1,c=this.wanting&&!l?.12:this.met?1:.35;this.out=Ie(this.out,c,Je(2.2,e));let h=0;if(this.met&&!this.wanting&&this.cover<=0&&a>1.7){h=Ie(.22,1.15,ke(this.field.coverAt(this.x,this.v)*1.3,0,1))*ke((a-1.6)*1.4,0,1)*ke(a/3,.75,1.6);let g=Math.atan2(o,s)-this.heading;for(;g>Math.PI;)g-=Math.PI*2;for(;g<-Math.PI;)g+=Math.PI*2;this.heading+=g*Je(1.8,e),this.x=ke(this.x+Math.cos(this.heading)*h*e,-In,In),this.v=ke(this.v+Math.sin(this.heading)*h*e,.6,bi(this.x)-.2)}this.wall.restAt(this.x,this.v,this.spot,this.aim),this.at.lerp(this.spot,Je(10,e)),this.normal.lerp(this.aim,Je(4,e)).normalize();const f=h0(this.x,this.v);this.ahead.set(Math.cos(this.heading),Math.sin(this.heading)*(1-f),-Math.sin(this.heading)*f),this.ahead.addScaledVector(this.normal,-this.ahead.dot(this.normal)).normalize(),this.side.crossVectors(this.normal,this.ahead),this.basis.makeBasis(this.side,this.normal,this.ahead),this.turn.setFromRotationMatrix(this.basis),this.group.quaternion.slerp(this.turn,Je(6,e));const p=this.field.coverAt(this.x,this.v)*(.03+.12*this.field.lushAt(this.x,this.v));this.group.position.copy(this.at).addScaledVector(this.normal,p+.03);const m=r?0:Math.sin(this.clock*5)*.03*ke(h*2,0,1);this.body.scale.set(.55+.45*this.out,.5+.5*this.out,(.3+.7*this.out)*(1+m)),this.shell.position.y=.3-.07*(1-this.out),this.shell.rotation.z=.98+(r?0:Math.sin(this.clock*1.7)*.03),this.horns.forEach((M,g)=>{M.scale.setScalar(ke(this.out*1.6-.5,.05,1)),r||(M.rotation.y=Math.sin(this.clock*(.9+g*.23)+g)*.22)}),this.shown=Ie(this.shown,this.cover,Je(5,e)),this.hood.visible=this.shown>.01,this.fronds.forEach((M,g)=>{const d=ke(this.shown*1.7-g%4*.2,.001,1);M.scale.set(.4+.6*d,d,d),M.rotation.x=r?0:Math.sin(this.clock*1.1+g)*.03})}above(e){return e.copy(this.group.position).add(this.spare.set(0,.9,.2))}}const YC=174.61,Qi=n=>YC*Math.pow(2,n/12),La=[0,2,4,7,9,12,14,16,19,21,24],Gf=[[-12,-5,4,9],[-10,-3,2,7],[-15,-3,0,7],[-7,0,5,9]];function qC(n){const{ctx:e,out:t}=n.audio,i=e.createGain();i.connect(t);const r=Math.floor(e.sampleRate*3),s=e.createBuffer(2,r,e.sampleRate);for(let O=0;O<2;O+=1){const N=s.getChannelData(O);for(let D=0;D<r;D+=1)N[D]=(Math.random()*2-1)*Math.pow(1-D/r,3.4)}const o=e.createConvolver();o.buffer=s;const a=e.createGain();a.gain.value=.3,o.connect(a).connect(t);const l=e.createBuffer(1,e.sampleRate*3,e.sampleRate),u=l.getChannelData(0);for(let O=0;O<u.length;O+=1)u[O]=Math.random()*2-1;const c=(O,N,D)=>{const G=e.createBufferSource();G.buffer=l,G.loop=!0;const Z=e.createBiquadFilter();Z.type=O,Z.frequency.value=N,Z.Q.value=D;const te=e.createGain();return te.gain.value=0,G.connect(Z).connect(te).connect(i),G.start(0,Math.random()*2),{gain:te,filter:Z}},h=c("bandpass",380,.5),f=c("bandpass",2600,.6),p=c("highpass",3200,.4),m=c("bandpass",700,.5),M=c("bandpass",1500,1.1),g=e.createGain();g.gain.value=0;const d=e.createStereoPanner(),v=e.createBiquadFilter();v.type="bandpass",v.frequency.value=420,v.Q.value=.8,v.connect(g).connect(d).connect(i);const y=[148,151.5].map(O=>{const N=e.createOscillator();return N.type="sawtooth",N.frequency.value=O,N.connect(v),N.start(),N}),x=e.createBiquadFilter();x.type="lowpass",x.frequency.value=500;const E=e.createGain();E.gain.value=0,x.connect(E).connect(i),E.connect(o);const T=Gf[0].map((O,N)=>[-4,5].map(D=>{const G=e.createOscillator();return G.type=N===0?"sine":"triangle",G.frequency.value=Qi(O),G.detune.value=D,G.connect(x),G.start(),G})),_=(O,N,D,G,Z,te,V,fe=0,Te=.006)=>{const ue=e.createOscillator();ue.type=O,ue.frequency.setValueAtTime(N,G),D!==N&&ue.frequency.exponentialRampToValueAtTime(Math.max(20,D),G+Z*.7);const pe=e.createGain();pe.gain.setValueAtTime(1e-4,G),pe.gain.exponentialRampToValueAtTime(Math.max(2e-4,te),G+Te),pe.gain.exponentialRampToValueAtTime(1e-4,G+Z);const Pe=e.createStereoPanner();if(Pe.pan.value=ke(fe,-1,1),ue.connect(pe).connect(Pe).connect(i),V>0){const Ke=e.createGain();Ke.gain.value=V,Pe.connect(Ke).connect(o)}ue.start(G),ue.stop(G+Z+.05)},S=(O,N,D,G=0)=>{_("sine",Qi(O),Qi(O),N,2.2,D,.8,G),_("triangle",Qi(O+12),Qi(O+12),N,.7,D*.22,.5,G)};let R=0,b=0,I=0,k=0,X=0,U=0,q=0,ee=4;const Y=O=>{const N=Math.random()*1.6-.8,D=2300+Math.random()*1900,G=Math.floor(Math.random()*3),Z=2+Math.floor(Math.random()*5),te=.012+Math.random()*.02;for(let V=0;V<Z;V+=1){const fe=O+V*(G===0?.13:.21);G===0?_("sine",D*(1+V%2*.22),D*(.86+V%2*.3),fe,.11,te,.7,N,.012):G===1?_("sine",D*.8,D*1.25,fe,.16,te,.8,N,.03):_("sine",D*(1.2-V*.07),D*(1.1-V*.07),fe,.18,te,.8,N,.02)}};return{update(O,N){R+=O;const D=e.currentTime,G=1-N.dusk;for(h.gain.gain.setTargetAtTime(.05+Math.sin(R*.21)*.018+N.rain*.03,D,.5),h.filter.frequency.setTargetAtTime(360+Math.sin(R*.13)*130,D,.6),f.gain.gain.setTargetAtTime(.012+Math.max(0,Math.sin(R*.33)*Math.sin(R*.11))*.026,D,.5),p.gain.gain.setTargetAtTime(N.rain*.075,D,.6),m.gain.gain.setTargetAtTime(N.rain*.11,D,.6),M.gain.gain.setTargetAtTime(N.speed*.014+N.growing*.04,D,.12),M.filter.frequency.setTargetAtTime(1100+N.growing*900+Math.sin(R*9)*200,D,.1),g.gain.setTargetAtTime(N.hum*.03,D,.25),d.pan.setTargetAtTime(ke(N.humPan,-1,1),D,.2),y.forEach((Z,te)=>Z.frequency.setTargetAtTime(148+te*3.5+Math.sin(R*2.7)*9,D,.1)),x.frequency.setTargetAtTime(420+N.share*1500+G*160,D,1.5),E.gain.setTargetAtTime(.03+N.share*.02,D,2),D>=I&&(I=D+11,b=(b+1)%Gf.length,T.forEach((Z,te)=>Z.forEach(V=>V.frequency.setTargetAtTime(Qi(Gf[b][te]),D,1.8)))),k<D-1&&(k=D+.4);k<D+.12;)Math.random()<.42&&(ee=ke(ee+Math.floor(Math.random()*5)-2,0,La.length-1),S(La[ee]+(N.dusk>.5?0:12),k,Ie(.028,.045,N.share*3),Math.random()*.8-.4)),k+=[.75,.75,1.5,2.25][Math.floor(Math.random()*4)];if(X<D-6&&(X=D+.5),D>X){const Z=(1-N.rain)*G*Ie(1.3,.55,ke(N.t*3,0,1));Math.random()<Z&&Y(D+.02),X=D+.7+Math.random()*Ie(6,2,ke(Z,0,1))}for(U<D-1&&(U=D);N.dusk>.15&&U<D+.1;){for(let Z=0;Z<3;Z+=1)_("sine",4350,4300,U+Z*.045,.035,.009*N.dusk,.3,Math.sin(R)*.7);U+=.42+Math.random()*.25}for(q<D-1&&(q=D);N.rain>.1&&q<D+.1;){const Z=900+Math.random()*1600;_("sine",Z,Z*1.5,q,.05,.018*N.rain*Math.random(),.4,Math.random()*2-1,.002),q+=.03+Math.random()*.1}},play(O,N=1,D=0){const G=e.currentTime+.004;if(O==="drip"){const Z=620+Math.random()*380;_("sine",Z,Z*2.1,G,.11,.09*N,.9,D,.002),_("sine",Z*1.6,Z*2.9,G+.05,.07,.035*N,.9,D,.002)}else if(O==="dew"){const Z=La[3+Math.floor(Math.random()*7)]+12;_("sine",Qi(Z)*.92,Qi(Z),G,.5,.09,.8,D)}else if(O==="bud")_("triangle",240,330,G,.14,.09,.4,D),_("triangle",330,440,G+.07,.16,.07,.4,D);else if(O==="open")S(La[Math.floor(Math.random()*La.length)]+12,G+Math.random()*.1,.045*N,D);else if(O==="reach")[0,4,7,12,16,19].forEach((Z,te)=>S(Z,G+te*.11,.1,D*.5)),_("sine",300,900,G,.3,.1,.9,D,.01);else if(O==="shelter")[-5,0,4,9,12].forEach((Z,te)=>S(Z,G+te*.17,.1));else if(O==="meet")[7,4,9].forEach((Z,te)=>S(Z,G+te*.16,.09));else if(O==="find")[12,19,16,24].forEach((Z,te)=>S(Z,G+te*.12,.07));else if(O==="raise")[0,4,7].forEach((Z,te)=>_("triangle",Qi(Z)*.97,Qi(Z),G+te*.09,.5,.06,.6,D,.03));else if(O==="gather")[16,21].forEach((Z,te)=>S(Z,G+te*.07,.07*N,D));else if(O==="spore")_("sine",420,1250,G,.42,.075,.9,D,.03),S(14,G+.05,.06,D);else if(O==="land")_("sine",190,120,G,.22,.12*N,.4,D,.004),[4,9,16].forEach((Z,te)=>S(Z,G+.05+te*.09,.055*N,D));else if(O==="line")[-12,-5,0,4,11].forEach((Z,te)=>S(Z,G+te*.13,.09,D));else if(O==="guest")[0,4,9,7,12,16].forEach((Z,te)=>S(Z,G+te*.15,.09,D));else if(O==="aim")[7,12,16,19,24].forEach((Z,te)=>S(Z,G+.15+te*.1,.085));else if(O==="wren")for(let Z=0;Z<20;Z+=1){const te=Z>7&&Z<15,V=te?4300+Z%2*520:3e3+Z*7%5*430;_("sine",V,V*(te?.96:1.16),G+Z*.068,.06,.03*N,.8,D,.008)}else if(O==="toad")for(let Z=0;Z<9;Z+=1)_("triangle",330+Z%2*14,300,G+Z*.055,.06,.05*N,.5,D,.008);else O==="none"?_("triangle",200,170,G,.16,.06,.2):O==="start"?[0,7,12].forEach((Z,te)=>S(Z,G+.1+te*.22,.09)):[12,9,7,4,0,-5].forEach((Z,te)=>S(Z,G+te*.32,.1))}}}const rl=6,jv=2,e_=16,yo=1.8,t_=5,Vf=7;function $C(){const n=nn(818),e=[],t=(i,r,s,o)=>{const a=new Float32Array(i.attributes.position.count*3);for(let l=0;l<a.length;l+=3)a.set([r,s,o],l);return i.setAttribute("color",new Ct(a,3)),i};for(let i=0;i<7;i+=1){const r=i*2.4,s=i===0?0:.05+n()*.11,o=.42+n()*.26,a=new C(Math.cos(r)*s,0,Math.sin(r)*s),l=new C(Math.cos(r)*(s*2.1+.03),o,Math.sin(r)*(s*2.1+.03)),u=new Mh(a,new C(a.x,o*.7,a.z),l);e.push(t(new oa(u,6,.0085,5),.62,.22,.1));const c=new as(.034,.06,4,9);c.rotateZ(-Math.cos(r)*.7).rotateX(Math.sin(r)*.7),c.translate(l.x,l.y+.03,l.z),e.push(t(c,1,.72,.2))}return ar(e)}class KC{constructor(e,t,i,r){this.wall=t,this.field=i,this.sparks=r,this.group=new ht,this.held=0,this.raised=0,this.gathered=0,this.sown=0,this.aim={x:0,v:0},this.aimBare=!1,this.stalks=[],this.flights=[],this.normal=new C,this.spot=new C,this.spin=new dn,this.up=new C(0,1,0),this.out=new C(0,0,1),this.size=new C,this.m=new ft,this.tint=new De,this.green=new De(.42,.62,.3),this.gold=new De(1.35,1.1,.9),this.clock=0,this.look=0,this.wild=0,this.shown=0;const s=new Qe({map:yt(e,111),vertexColors:!0,roughness:.55,emissive:3808262,emissiveIntensity:.5});this.clumps=new sr($C(),s,e_),this.clumps.castShadow=!0,this.clumps.receiveShadow=!0;const o=new Qe({color:16767370,map:yt(e,112),roughness:.6,emissive:16758344,emissiveIntensity:1.5});this.seeds=new sr(new Sh(.038,1),o,t_*Vf);const a=new Qe({color:16769952,map:yt(e,113),roughness:.6,emissive:16762462,emissiveIntensity:.9,transparent:!0,opacity:.85,depthWrite:!1});this.marker=new Ve(new Ns(.5,.022,8,44),a),this.marker.visible=!1;for(const l of[this.clumps,this.seeds])l.frustumCulled=!1;for(let l=0;l<e_;l+=1)this.stalks.push({x:0,v:0,at:new C,turn:new dn,age:0,here:!1,size:0,taken:!1});for(let l=0;l<t_;l+=1)this.flights.push({x:0,v:0,from:new C,to:new C,normal:new C,age:0,long:1,live:!1});this.clumps.setColorAt(0,this.green),this.group.add(this.clumps,this.seeds,this.marker),this.draw()}clear(){for(const e of this.stalks)e.here=!1,e.size=0,e.taken=!1;for(const e of this.flights)e.live=!1;this.held=0,this.raised=0,this.gathered=0,this.sown=0,this.wild=0,this.shown=0,this.marker.visible=!1,this.draw()}get standing(){let e=0;for(const t of this.stalks)t.here&&(e+=1);return e}raise(e,t,i,r,s=0){const o=this.stalks.find(a=>!a.here&&a.size<.02);if(!o)return null;for(let a=0;a<26;a+=1){const l=Math.random()*Math.PI*2,u=Ie(i,r,Math.random()),c=e+Math.cos(l)*u,h=t+Math.sin(l)*u;if(!(Math.abs(c)>In||h<.7||h>bi(c)-.35)&&!(this.field.coverAt(c,h)<.6||this.field.lushAt(c,h)<s)&&!this.stalks.some(f=>f.here&&Math.hypot(f.x-c,f.v-h)<.6))return o.x=c,o.v=h,o.age=0,o.here=!0,o.taken=!1,o.size=0,this.wall.stoneAt(c,h,o.at,this.normal),this.normal.y+=.6,this.normal.normalize(),o.turn.setFromUnitVectors(this.up,this.normal).multiply(this.spin.setFromAxisAngle(this.up,Math.random()*6.28)),o}return null}gather(e,t,i){if(this.held>=rl)return null;for(const r of this.stalks)if(!(!r.here||r.age<yo||Math.hypot(r.x-e,r.v-t)>i))return r.here=!1,r.taken=!0,this.held=Math.min(rl,this.held+jv),this.gathered+=jv,this.spot.copy(r.at).addScaledVector(this.out,.25);return null}nearest(e,t){let i=null,r=8;for(const s of this.stalks){const o=Math.hypot(s.x-e,s.v-t);s.here&&s.age>=yo&&o<r&&(r=o,i=s)}return i}seek(e,t,i,r,s,o){let a=-9,l=!1;for(let u=0;u<4;u+=1){const c=Math.min(2.9,1.5+o*.35)+u*.85;for(let h=0;h<16;h+=1){const f=h/16*Math.PI*2,p=e+Math.cos(f)*c,m=t+Math.sin(f)*c;if(Math.abs(p)>In-.4||m<.8||m>bi(p)-.7)continue;let M=0;for(const[d,v]of[[0,0],[.7,0],[-.7,0],[0,.7],[0,-.7]])M+=this.field.coverAt(p+d,m+v)/5;const g=(1-M)*2+(Math.cos(f)*i+Math.sin(f)*r)*.9-Math.abs(c-4)*.12-(Math.abs(p-e)>o?.9:0)-(Math.hypot(p-this.aim.x,m-this.aim.v)>.9?.18:0);g>a&&(a=g,this.spot.set(p,m,0),l=M<.4)}}for(const u of s){const c=Math.hypot(u.x-e,u.v-t);if(c>1.4&&c<6&&(u.x-e)*i+(u.v-t)*r>-.4*c){this.spot.set(u.x,u.v,0),l=!0;break}}this.aim.x=this.spot.x,this.aim.v=this.spot.y,this.aimBare=l}release(e){const t=this.flights.find(i=>!i.live)??this.flights[0];this.held-=1,this.sown+=1,this.send(t,e,this.aim)}send(e,t,i){e.x=i.x,e.v=i.v,e.age=0,e.live=!0,e.from.copy(t),this.wall.stoneAt(i.x,i.v,e.to,e.normal),e.long=.8+e.from.distanceTo(e.to)*.14}update(e,t,i,r,s,o){this.clock+=e,this.wild+=e,this.wild>11&&(this.wild=0,r&&this.standing<5&&this.raise(t,i,1.6,5.5,.72));for(const a of this.stalks){if(a.here){const l=a.age;a.age+=e,l<yo&&a.age>=yo&&this.sparks.burst(this.spot.copy(a.at).addScaledVector(this.out,.3),this.out,5,.5,.05,.1,this.tint.setRGB(.8,.55,.2))}a.size=Ie(a.size,a.here?1:0,Je(a.here?3.2:11,e))}for(const a of this.flights)a.live&&(a.age+=e/a.long,this.arc(a,Math.min(1,a.age),this.spot),Math.random()<e*40&&this.sparks.add(this.spot.x,this.spot.y,this.spot.z,(Math.random()-.5)*.3,.1,(Math.random()-.5)*.3,.7,.05,.25,.7,.5,.2),a.age>=1&&(a.live=!1,o(a.x,a.v,a.to,a.normal)));this.shown=Ie(this.shown,this.held>0&&this.aimBare?1:0,Je(6,e)),this.marker.visible=this.shown>.03,this.marker.visible&&(this.wall.restAt(this.aim.x,this.aim.v,this.spot,this.normal),this.spot.addScaledVector(this.normal,.26),this.marker.position.distanceTo(this.spot)>6&&this.marker.position.copy(this.spot),this.marker.position.lerp(this.spot,Je(9,e)),this.marker.quaternion.slerp(this.spin.setFromUnitVectors(this.out,this.normal),Je(9,e)),this.marker.scale.setScalar(this.shown*(1+(s?0:Math.sin(this.clock*3)*.06)))),this.draw()}arc(e,t,i){const r=Math.sin(Math.PI*t);return i.lerpVectors(e.from,e.to,t*t*(3-2*t)),i.y+=r*.75,i.z+=r*1.25,i}draw(){this.stalks.forEach((e,t)=>{const i=Math.max(1e-4,e.size*(e.here?.72+.28*pt(0,yo,e.age):1));this.m.compose(e.at,e.turn,this.size.set(i,i*(e.here?pt(-.3,1.1,e.age):.4),i)),this.clumps.setMatrixAt(t,this.m),this.clumps.setColorAt(t,this.tint.copy(this.green).lerp(this.gold,pt(.5,yo,e.age)))}),this.clumps.instanceMatrix.needsUpdate=!0,this.clumps.instanceColor&&(this.clumps.instanceColor.needsUpdate=!0),this.spin.identity(),this.flights.forEach((e,t)=>{for(let i=0;i<Vf;i+=1){const r=ke(e.age*1.22-i*.035,0,1),s=e.live&&r>0;s&&(this.arc(e,r,this.spot),this.spot.x+=Math.sin(this.clock*7+i*1.9)*.09*Math.sin(Math.PI*r),this.spot.y+=Math.cos(this.clock*6+i*2.7)*.08*Math.sin(Math.PI*r)),this.seeds.setMatrixAt(t*Vf+i,this.m.compose(this.spot,this.spin,this.size.setScalar(s?1.25-i*.1:1e-4)))}}),this.seeds.instanceMatrix.needsUpdate=!0}}const Ry=[{x:-14.4,v:2.7},{x:-8.4,v:4.9},{x:-1.8,v:1.7},{x:2.7,v:4.7},{x:9.3,v:2.1},{x:13.6,v:1.6},{x:19.6,v:4.6}],ZC=1.15;class JC{constructor(e,t){this.most=t,this.next=0;const i=new Rt;this.pos=new Ct(new Float32Array(t*3),3),this.col=new Ct(new Float32Array(t*3),3),this.size=new Ct(new Float32Array(t),1),this.vel=new Float32Array(t*3),this.life=new Float32Array(t),this.span=new Float32Array(t).fill(1),this.fall=new Float32Array(t),this.big=new Float32Array(t),i.setAttribute("position",this.pos),i.setAttribute("color",this.col),i.setAttribute("aSize",this.size);const r=new _h({map:c0(e),vertexColors:!0,transparent:!0,depthWrite:!1,size:1,sizeAttenuation:!0,blending:Sl});r.onBeforeCompile=s=>{s.vertexShader=`attribute float aSize;
${s.vertexShader}`.replace("gl_PointSize = size;","gl_PointSize = size * aSize;")},this.points=new e0(i,r),this.points.frustumCulled=!1}add(e,t,i,r,s,o,a,l,u,c,h,f){const p=this.next;this.next=(this.next+1)%this.most,this.pos.setXYZ(p,e,t,i),this.col.setXYZ(p,c,h,f),this.vel[p*3]=r,this.vel[p*3+1]=s,this.vel[p*3+2]=o,this.life[p]=a,this.span[p]=a,this.fall[p]=u,this.big[p]=l}burst(e,t,i,r,s,o,a){for(let l=0;l<i;l+=1){const u=r*(.4+Math.random()*.8);this.add(e.x+(Math.random()-.5)*.25,e.y+(Math.random()-.5)*.25,e.z+(Math.random()-.5)*.25,(t.x+(Math.random()-.5)*1.8)*u,(t.y+(Math.random()-.3)*1.6)*u,(t.z+(Math.random()-.5)*1.8)*u,.5+Math.random()*.7,s*(.6+Math.random()*.8),o,a.r,a.g,a.b)}}update(e){for(let t=0;t<this.most;t+=1){if(this.life[t]<=0){this.size.getX(t)!==0&&this.size.setX(t,0);continue}this.life[t]-=e;const i=t*3;this.vel[i+1]-=this.fall[t]*e,this.pos.setXYZ(t,this.pos.getX(t)+this.vel[i]*e,this.pos.getY(t)+this.vel[i+1]*e,this.pos.getZ(t)+this.vel[i+2]*e);const r=Math.max(0,this.life[t]/this.span[t]);this.size.setX(t,this.big[t]*Math.sin(Math.PI*Math.min(1,r*1.15+.02)))}this.pos.needsUpdate=!0,this.col.needsUpdate=!0,this.size.needsUpdate=!0}}const QC=new De(.55,.7,.85);class jC{constructor(e,t,i){this.sparks=i,this.group=new ht,this.list=[],this.reached=0;const r=Fl(e,71),s=u0(e,72),o=new Qe({color:9276030,map:r.map,normalMap:r.normal,roughness:.55}),a=new Qe({color:9071180,map:s.map,normalMap:s.normal,roughness:.7}),l=bh(e,73),u=new yn(1,16,10),c=new C;Ry.forEach((h,f)=>{const p=new C,m=new C,M=new C;if(t.stoneAt(h.x,h.v,p,m),t.restAt(h.x,h.v+ZC,M,c),M.addScaledVector(c,.22),M.x=p.x,M.z=Math.max(M.z,p.z+.1),f%3===1)for(let y=0;y<4;y+=1){const x=y-1.5,E=is(p.x+x*.5),T=new C,_=new C;t.restAt(p.x+x*.5,E+.75,T,c),T.addScaledVector(c,-.03),t.restAt(p.x+x*.42,E-.15,_,c),_.addScaledVector(c,.08);const S=new Kc([T,_,new C(p.x+x*.24,Ie(M.y,_.y,.55),Math.max(M.z,Ie(M.z,_.z,.5))+.04),new C(p.x+x*.13,M.y+.35,M.z-.04),new C(p.x+x*.04,M.y+(y===1?.03:.16+y*.05),M.z)]),R=new Ve(new oa(S,24,.035-y*.004,6),a);R.castShadow=!0,this.group.add(R)}else{const y=new yh(.42,2),x=y.attributes.position;for(let T=0;T<x.count;T+=1)x.setXYZ(T,x.getX(T)*.95,x.getY(T)*.5+Math.sin(x.getX(T)*7+f)*.03,x.getZ(T)*1.15);y.computeVertexNormals();const E=new Ve(y,o);E.position.set(M.x+.04,M.y+.17,M.z-.38),E.rotation.set(.24,f,.05*(f%2?1:-1)),E.castShadow=!0,E.receiveShadow=!0,this.group.add(E)}const g=new Ve(u,l);this.group.add(g);const d=new ht,v=nn(90+f);for(let y=0;y<9;y+=1){const x=new Ve(u,l),E=y===0?0:.16+v()*.3,T=v()*6.28;t.stoneAt(h.x+Math.cos(T)*E,h.v+Math.sin(T)*E-.05,x.position,c);const _=y===0?.13:.035+v()*.05;x.scale.set(_,_,_*.62),d.add(x)}this.group.add(d),this.list.push({place:h,at:p,normal:m,from:M,drop:g,pool:d,phase:v(),pace:.42+v()*.22,reached:!1,grown:0})})}reset(){this.reached=0;for(const e of this.list)e.reached=!1,e.grown=0}update(e,t,i){this.list.forEach((r,s)=>{r.phase+=e*r.pace*(1+t*1.4+(r.reached?.5:0));const o=.24;r.phase>=1&&(r.phase-=1,this.sparks.burst(r.at,r.normal,7,.9,.05,5,QC),i(s));const a=1-o;if(r.phase<a){const u=r.phase/a,c=.012+u*.045;r.drop.position.copy(r.from),r.drop.position.y-=c*1.1,r.drop.scale.set(c,c*(1+u*.5),c)}else{const u=(r.phase-a)/o;r.drop.position.lerpVectors(r.from,r.at,u*u),r.drop.scale.set(.045,.085,.045)}r.grown=Ie(r.grown,r.reached?1:0,Je(1.4,e)),r.pool.visible=!0;const l=.6+r.grown*.55;r.pool.children.forEach((u,c)=>{c===0&&u.scale.set(.13*l,.13*l,.08*l)})})}}const Wf=46;class eR{constructor(e){this.spots=[],this.m=new ft,this.s=new C,this.q=new dn;const t=bh(e,81);this.mesh=new sr(new yn(.105,16,12),t,Wf),this.mesh.frustumCulled=!1;for(let i=0;i<Wf;i+=1)this.spots.push({at:new C,x:0,v:0,size:0,here:!1,taken:!0});this.draw()}settle(e,t){const i=new C;this.spots.forEach((r,s)=>{if(r.here&&!r.taken)return;const o=Math.floor(s/3)*3;r.x=Math.max(-In,Math.min(In,-In+(o+1.5)/Wf*In*2+(t()-.5)*2.6)),r.v=.8+t()*(bi(r.x)-1.3),e.stoneAt(r.x,r.v,r.at,i),r.at.addScaledVector(i,.06),r.here=!0,r.taken=!1})}dry(){for(const e of this.spots)e.here=!1}clear(){for(const e of this.spots)e.here=!1,e.taken=!0,e.size=0;this.draw()}take(e,t,i){for(const r of this.spots)if(r.here&&!r.taken&&Math.hypot(r.x-e,r.v-t)<i)return r.taken=!0,r.at;return null}update(e){for(const t of this.spots)t.size=Ie(t.size,t.here&&!t.taken?1:0,Je(t.taken?14:1.2,e));this.draw()}draw(){this.spots.forEach((e,t)=>{const i=Math.max(1e-4,e.size*(.7+t*7%5*.12));this.mesh.setMatrixAt(t,this.m.compose(e.at,this.q,this.s.set(i,i*.92,i*.8)))}),this.mesh.instanceMatrix.needsUpdate=!0}}class tR{constructor(e){this.u={uTime:{value:0},uFade:{value:0},uAt:{value:new C},uLight:{value:new De(.6,.7,.8)}},this.splashIn=0,this.p=new C,this.n=new C;const t=e.quality==="low"?420:e.quality==="medium"?900:1500,i=new Float32Array(t*6),r=new Float32Array(t*2),s=nn(12);for(let l=0;l<t;l+=1){const u=s(),c=s(),h=s();i.set([u,c,h,u,c,h],l*6),r[l*2+1]=1}const o=new Rt;o.setAttribute("position",new Ct(i,3)),o.setAttribute("aEnd",new Ct(r,1));const a=new Xn({uniforms:this.u,transparent:!0,depthWrite:!1,vertexShader:`attribute float aEnd; uniform float uTime; uniform vec3 uAt; varying float vA;
        void main() {
          vec3 box = vec3( 22.0, 14.0, 18.0 );
          vec3 p = position;
          p.y = fract( p.y - uTime * ( 0.85 + position.x * 0.3 ) );
          p.x = fract( p.x - uAt.x / box.x ); p.z = fract( p.z - uAt.z / box.z );
          vec3 w = uAt + ( p - 0.5 ) * box;
          w.y += aEnd * 0.42; w.x += aEnd * 0.05;
          vA = 1.0 - aEnd * 0.85;
          gl_Position = projectionMatrix * viewMatrix * vec4( w, 1.0 );
        }`,fragmentShader:"uniform float uFade; uniform vec3 uLight; varying float vA; void main() { gl_FragColor = vec4( uLight, uFade * 0.36 * vA ); }"});this.lines=new pE(o,a),this.lines.frustumCulled=!1}update(e,t,i,r,s,o,a,l){if(this.u.uTime.value+=e,this.u.uFade.value=t,this.u.uAt.value.copy(i),this.u.uLight.value.setRGB(.55+r*.3,.62+r*.3,.7+r*.3),this.lines.visible=t>.01,!(t<.15))for(this.splashIn-=e*t;this.splashIn<0;){this.splashIn+=.02;const u=o+(Math.random()-.5)*11,c=a+(Math.random()-.35)*7;if(!(c<.2||c>bi(u)||h0(u,c)<.3&&Math.random()<.55)){s.stoneAt(u,c,this.p,this.n);for(let h=0;h<2;h+=1)l.add(this.p.x,this.p.y,this.p.z,this.n.x+(Math.random()-.5)*1.4,.8+Math.random()*.8,this.n.z*.9+(Math.random()-.5),.22,.045,7,.4,.47,.55)}}}}const Ss=360,nR=.6,n_=1.4,iR=1.05,i_=.1,rR=.13,r_=1.6,Mo=[{from:.39,to:.55,ask:"The noon sun is too warm for the snail. Tend beside it to grow some shade.",thanks:"Cool and green. The snail stretches out."},{from:.6,to:.74,ask:"Here comes the heavy rain. Tend beside the snail to shelter it.",thanks:"Rain drums on the fronds. The snail is dry."},{from:.86,to:1.01,ask:"The snail is sleepy. Tend beside it to make it a bed for the night.",thanks:"The snail draws in its horns and sleeps."}];function sR(n){const e=new Zm,t=new ci(48,16/9,.1,700);n.renderer.toneMappingExposure=1.08,e.environment=GC(n);const i=new cC(19),r=new fC;for(const Q of Ry)r.wetStreak(Q.x,Q.v+1.1);const s=mC(n,r),o=new hC(s),a=pC(n,i,s);e.add(i.build(n,dC(n,s)),a.group);const l=_C(n,s);e.add(l.group);const u=new HC(n,e),c=new JC(n,n.quality==="low"?160:420),h=new jC(n,i,c),f=new eR(n),p=new tR(n),m=new SC(n,i),M=new vC(n,i,r,s),g=new XC(n,i,r),d=PC(n,i),v=new LC(n,M),y=new IC(n,M),x=new KC(n,i,r,c),E=new bC(n,i,r,M),T=new RC(n,i);e.add(c.points,h.group,f.mesh,p.lines,m.group,M.group,g.group,d.group,v.group,y.points,x.group,E.group,T.group);const _=qC(n),S=new xC,R=new MC,b=new yC(n),I=new De(.5,.65,.2),k=new De(.8,.6,.25),X=new De(.7,.45,.55),U=new De(.4,.6,.8);let q=0,ee=0,Y=!1,O=!1,N=!1,D=0,G=nn(1),Z=[],te=Hu.x,V=Hu.v,fe=0,Te=0,ue=.5,pe=0,Pe=0,Ke=0,He=0,ot=0,tt=0,Ze=0,wt=0,Et=0,Ye=-1,dt=!1,Xt=0,ie=0,Ae=9,Be=!1,$e=0,B=qv("keyboard"),ut=1,qe=0,Xe=0,ce=0,it=0,Ce=null,We=0,P=0,A=0,J=!1,he=0;const ae=[],Me=new C,Se=new C,se=new C,oe=new C;let me=0,F=0,re=0,ne=0,be=7.4,_e=0;const z=Q=>{let w=0;for(const L of Z)w=Math.max(w,L.hard*pt(L.from,L.from+.018,Q)*pt(L.to,L.to-.022,Q));return w},j=Q=>{let w=0;for(const L of Z)w=Math.max(w,L.hard*pt(L.from-.045,L.from+.005,Q)*pt(L.to+.03,L.to-.012,Q));return w},le=Q=>ke((Q-te)/9,-.9,.9),K=Q=>{G=nn(Q);const w=()=>(G()-.5)*.03,L=.22+w(),$=.6+w()*.6,H=.8+w()*.4;Z=[{from:L,to:L+.14,hard:.7},{from:$,to:$+.13,hard:1},{from:H,to:H+.05,hard:.42}],r.clear(),M.clear(Q+3),x.clear(),E.reset(),T.reset(),o.clear(),S.reset(),R.reset(),b.clear(),h.reset(),f.clear();for(const W of d.list)W.found=!1,W.shine=0;fe=0,Te=0,ue=.5,pe=0,Pe=0,Ke=0,He=0,ot=0,tt=0,Ze=0,wt=0,Et=0,Ye=-1,dt=!1,Xt=0,ie=0,Ae=9,Be=!1,$e=0,q=0,ut=1,qe=0,Xe=0,ce=0,it=0,Ce=null,We=0,P=0,A=0,J=!1,he=0,me=0,F=0,re=0,ne=0},ge=()=>{m.place(te,V),se.copy(m.at),Js(1,!0)},Ue=()=>{K(5),q=Ss*.5,Z=[],te=-5.6,V=5.3,ue=1;for(const[Q,w,L]of[[-5.6,5.2,2.1],[-8.3,4.6,1.8],[-3.2,6.1,1.7],[-6.9,2.6,1.5],[-10.8,5.4,1.6],[-1.8,2,1.7],[.4,5.8,1.5],[-13.2,3.2,1.9],[2.6,4.4,1.7],[-4.4,7.4,1.6],[-9.6,7,1.4]])r.grow(Q,w,L,1.7,.9),M.bud(Q,w,L*.85,11);r.send();for(let Q=0;Q<120;Q+=1)M.update(.05,!0,()=>{});E.showcase(),g.reset(-7.5,4.9),g.met=!0,f.settle(i,G),N=!0,ge()},ye=()=>{a.thin(Wv[n.quality]),l.thin(Wv[n.quality]),u.sun.castShadow=n.quality!=="low"},at=()=>{D+=1,ye(),K(D*97+13),te=Hu.x,V=Hu.v,g.reset(Jc.x,Jc.v),r.grow(te,V,1.35,1.6,.75),r.send(),f.settle(i,G),re=-.42,_e=0,Y=!0,O=!1,N=!1,ge(),_.play("start"),b.say("Dawn. Creep over the stone and moss will follow you.",6)},bt=(Q,w)=>{const L=Math.hypot(w.move.x,w.move.y),$=L>.05?(.62+ue*.42)/L:0,H=r.coverAt(ke(te+w.move.x*$,-In,In),ke(V+w.move.y*$,.55,bi(te)-.3)),W=Ie(nR,n_,H)*Ie(.72,1,ke(ue*4,0,1))*(1-pe*.65);fe=Ie(fe,w.move.x*W,Je(6.5,Q)),Te=Ie(Te,w.move.y*W,Je(6.5,Q));const ve=te,Re=V;te=ke(te+fe*Q,-In,In),V=ke(V+Te*Q,.55,bi(te)-.3),te===ve&&(fe=0),V===Re&&(Te=0);const de=Math.hypot(te-ve,V-Re);Et+=de,de>.006&&(ut=Ie(ut,(te-ve)/de,Je(5,Q)),qe=Ie(qe,(V-Re)/de,Je(5,Q))),H<.6&&(ue=Math.max(0,ue-de*.03));const xe=.5+ue*.42;r.grow(te,V,xe,Q*(de>0?3.4:1.2),Q*(.12+ue*.55)),de>.004&&Math.random()<Q*9&&c.add(m.at.x+(Math.random()-.5)*.7,m.at.y+(Math.random()-.5)*.4,m.at.z+.2,(Math.random()-.5)*.4,.25+Math.random()*.3,.25,1.1,.05,.05,I.r*.6,I.g*.6,I.b*.6)},Lt=Q=>{h.list.forEach(L=>{if(!(Math.hypot(L.place.x-te,L.place.v-V)>iR)){if(!L.reached){L.reached=!0,h.reached+=1,ue=1,r.wave(L.place.x,L.place.v,2.5,1.5),c.burst(L.at,L.normal,34,1.9,.075,2.4,U),_.play("reach",1,le(L.place.x));const H=h.list.length-h.reached;o.start(L.place.x,L.place.v,4.2,1.2),m.kick(1,10476799),b.say(H===0?"Every drip on the wall feeds you now.":"You drink. Moss runs out from the drip.",4)}ue=Math.min(1,ue+Q*.4)}});const w=f.take(te,V,.62);if(w&&(tt+=1,ue=Math.min(1,ue+.075),o.start(te,V,1.5,.55),m.kick(.35,10476799),c.burst(w,m.normal,9,1,.055,1.6,U),_.play("dew",1,le(w.x))),ue=Math.min(1,ue+Q*Ke*.07),E.toad.settled){const L=E.list[2].place;A+=Q,r.grow(L.x,L.v,Math.min(3.4,1.4+A*.05),Q*.09,Q*.05),Math.hypot(L.x-te,L.v-V)<1.8&&(ue=Math.min(1,ue+Q*.4))}},Yt=(Q,w)=>{if(Ae+=Q,w.pressed("primary")){const H=Ke>.2;if(!H&&ue<i_)Ae>5&&(b.say("Buds need water. Drink at a drip or gather dew.",4,!0),Ae=0),_.play("none"),m.kick(-.45,14286746);else{const W=M.bud(te,V,1.35,H?8:6);W===0?(Ae>5&&(b.say(M.full?"The wall holds every flower it can.":"This patch is full. Try some moss with no flowers yet.",4,!0),Ae=0),_.play("none"),m.kick(-.45,14286746)):(H||(ue=Math.max(0,ue-i_)),c.burst(m.at,m.normal,12,1.1,.05,.4,I),it+=W,o.start(te,V,2.3,1),m.kick(1,15138714),_.play("bud"),!H&&!Be&&(Be=!0,b.say("Buds are set. They will open when it rains.",5)))}}Ke>.3&&(ie+=Q,ie>3&&(ie=0,M.bud(te,V,1.7,1)));let L=0;const $=M.update(Q,Ke>.2||q/Ss>.905,H=>{L<4&&(L+=1,c.burst(H,m.normal,4,.6,.05,.2,X))});for(let H=0;H<Math.min($,3);H+=1)_.play("open",1,Math.random()-.5)},pn=(Q,w,L)=>{let $=-1;Mo.forEach((de,xe)=>{L>=de.from&&L<de.to&&($=xe)}),$!==Ye&&(Ye=$,dt=!1,Pe=0,Ye>=0&&b.say(g.met?Mo[Ye].ask:"Somewhere on the wall a snail is looking for shelter.",7)),g.wanting=Ye>=0&&!dt,Ye<0&&(g.cover=Math.max(0,g.cover-Q*.6));const H=Math.hypot(g.x-te,g.v-V);!g.met&&H<1.7&&(g.met=!0,_.play("meet"),Ye<0?b.say("A snail. It follows the green, and its damp trail feeds the moss.",5):b.say(Mo[Ye].ask,6));const W=w.held("use"),ve=g.wanting&&H<2;pe=Ie(pe,W?1:0,Je(8,Q)),W&&ve?(Pe=Math.min(1,Pe+Q/2),g.cover=Math.max(g.cover,Pe*.98),r.grow(g.x,g.v,1.2,Q*1.6,Q*.7),Pe>=1&&(dt=!0,g.cover=1,Ze+=1,r.wave(g.x,g.v,1.9,1.3),c.burst(g.at,m.normal,26,1.3,.06,.5,k),_.play("shelter"),o.start(g.x,g.v,3.4,1.2),m.kick(.8,16769696),b.say(Mo[Ye].thanks,5,!0))):!dt&&Pe>0&&(Pe=Math.max(0,Pe-Q*.4),g.cover=Pe*.98),Ce=null;let Re=!1;if(W&&!ve){const de=ue>.02||Ke>.1?1:.35,xe=E.near(te,V,r_);if(xe&&xe.lined<1)Ce=xe,r.grow(xe.place.x,xe.place.v,1.25,Q*1.5*de,Q*.8*de),ue=Math.max(0,ue-Q*.05),Math.random()<Q*16&&c.add(xe.seat.x+(Math.random()-.5)*1.3,xe.seat.y-.1,xe.seat.z+.3,0,.5+Math.random()*.4,.2,.8,.055,.1,I.r,I.g,I.b),E.line(xe,Q/2.6*de)&&Mn(xe);else if(Re=!0,r.grow(te,V,.8+pe*.75,Q*1.5*de,Q*.95*de),Xe+=Q/1.8*de,Xe>=1){Xe=0;const Fe=x.raise(te,V,.8,1.55);Fe?(ce+=1,x.raised=ce,ue=Math.max(0,ue-rR),o.start(Fe.x,Fe.v,1.6,1),m.kick(.6,16767370),_.play("raise")):Ae>5&&(Ae=0,b.say("No room for more stalks here. Creep over the ripe ones.",4,!0))}}Re||(Xe=Math.max(0,Xe-Q*1.5)),g.update(Q,te,V,n.reducedMotion),g.met&&!g.wanting&&r.grow(g.x,g.v,.55,Q*.7,Q*.35)},Mn=Q=>{r.wave(Q.place.x,Q.place.v,2.7,1.5),o.start(Q.place.x,Q.place.v,3.8,1.3),c.burst(Q.seat,m.normal,30,1.5,.065,.5,k),m.kick(.8,16769696),_.play("line",1,le(Q.place.x));const w=Q.kind==="bee"?`The hollow is lined. A bee will come when ${Op} flowers are open round it.`:Q.kind==="wren"?"The hollow is lined. Something small and brown has noticed.":"The hollow is lined. A toad will come with the afternoon rain, or at dusk.";b.say(w,5.5,!0)},Ci=(Q,w)=>{We-=Q,We<0&&(We=.22,x.seek(te,V,ut,qe,E.bare,Math.tan(t.fov*Math.PI/360)*be*t.aspect-.6)),w.pressed("secondary")&&(x.held>0?(x.release(Me.copy(m.at).addScaledVector(m.normal,.4)),o.start(te,V,1.9,.9),c.burst(Me,m.normal,14,1.3,.05,.3,k),m.kick(1.1,16767370),_.play("spore",1,le(x.aim.x)),We=0,J||(J=!0,b.say("Away it goes. New moss comes up where it lands.",4.5))):(Ae>4&&(Ae=0,b.say(`No spores in hand. Hold ${B.tend} on moss to raise some.`,4,!0)),_.play("none"),m.kick(-.45,16767370)));const L=x.gather(te,V,.85);L&&(c.burst(L,m.normal,20,1.2,.055,.5,k),o.start(te,V,1.7,.8),m.kick(.6,16767370),_.play("gather",1,le(L.x)),x.held>=rl&&b.say(`You hold all the spores you can. Press ${B.spores} to send them out.`,4)),x.update(Q,te,V,Ke<.1,n.reducedMotion,si)},si=(Q,w,L,$)=>{r.grow(Q,w,.8,.7,.5),r.wave(Q,w,1.55,1.5),o.start(Q,w,2.8,1.2),c.burst(L,$,22,1.4,.06,.8,k),_.play("land",1,le(Q));const H=E.near(Q,w,1);H&&E.line(H,.5)&&Mn(H)},qt={arrived(Q){Y&&(c.burst(Q.seat,m.normal,26,1.5,.06,.4,k),o.start(Q.place.x,Q.place.v,4.5,1.3),_.play("guest",1,le(Q.place.x)*.6),b.say(Q.kind==="bee"?"A bumblebee moves in. It will open buds for you, even in the dry.":Q.kind==="wren"?"A wren moves in. It will carry spores to bare stone for you.":"A toad moves in and keeps a pool here. Drink from it when you like.",6,!0))},beeVisit(Q,w,L,$){if(Y)if($){const H=M.wake(Q,w,1.3,4);c.burst(L,m.normal,10,.9,.055,.2,k),o.start(Q,w,1.8,.8);for(let W=0;W<Math.min(H,3);W+=1)_.play("open",1,le(Q))}else M.bud(Q,w,.95,2),c.burst(L,m.normal,5,.6,.045,.2,k)},wrenSow(Q,w,L,$){r.grow(Q,w,.7,.7,.4),r.wave(Q,w,1.4,1.4),o.start(Q,w,2.4,1),c.burst(L,$,14,1.1,.055,.6,k),_.play("land",ke(1-Math.abs(Q-te)/14,.15,.6),le(Q))},wrenSing(Q){_.play("wren",ke(1.1-Math.abs(Q-te)/16,.12,1),le(Q))},toadCroak(Q){_.play("toad",ke(1.1-Math.abs(Q-te)/14,.08,1),le(Q))}},Fn=Q=>{d.list.forEach(w=>{!w.found&&Math.hypot(w.place.x-te,w.place.v-V)<1&&(w.found=!0,w.shine=1,wt+=1,c.burst(w.at,m.normal,18,1.1,.055,.6,k),_.play("find",1,le(w.place.x)),o.start(w.place.x,w.place.v,2.2,.9),m.kick(.6,16769696),b.say(w.line,6)),w.shine=Math.max(0,w.shine-Q*.6),w.piece.scale.setScalar(1.1+(n.reducedMotion?0:Math.sin(w.shine*Math.PI)*.35))})},Jn=()=>{$e=Math.max($e,Math.floor(r.share*1e3)+h.reached*60+M.opened*3+Ze*120+wt*50+tt*2+x.sown*12+E.lined*80+E.guests*120+S.met*200)},Qn=Q=>{const w=S.update(Q,{drips:h.reached,flowers:M.opened,guests:E.guests,shelters:Ze,green:r.share*100});w&&(b.say(S.met===S.list.length?"That was the last of the aims. The rest of the day is yours.":`${w.label}: done.`,4),_.play("aim"),m.kick(1.2,16769696),o.start(te,V,6,1.3),c.burst(m.at,m.normal,40,2,.065,.6,k))},oi=(Q,w)=>{const L=E.list[2],$=E.near(te,V,r_);n.hud.objective(R.line(Q,{t:w,raining:Ke>.2,travelled:Et,drips:h.reached,raised:ce,gathered:x.gathered,held:x.held,sown:x.sown,budded:it,snail:g.met?g.wanting?"wants":"fine":Math.hypot(g.x-te,g.v-V)<11?"close":"unmet",atHollow:$!==null&&$.lined<1,beeWants:E.beeBuds,toadWaits:L.lined>=1&&!L.taken&&E.lined===E.list.length,hidden:d.list.length-wt,aims:S.list},B)),n.hud.meter("water","Water",ue),n.hud.meter("spores","Spores",x.held/rl),n.hud.counter("hour","Time",CC(w)),n.hud.counter("aims","Aims",`${S.met}/${S.list.length}`),n.hud.counter("green","Green",`${Math.floor(r.share*100)}%`),n.hud.counter("flowers","Flowers",`${M.opened}`),ae.length=0;const H=R.hint;let W=-1,ve=1e9;h.list.forEach((nt,Oe)=>{if(nt.reached)return;const lt=Math.hypot(nt.place.x-te,nt.place.v-V);lt<ve&&(ve=lt,W=Oe)});const Re=x.held<rl?x.nearest(te,V):null;H==="stalk"&&Re&&ae.push({kind:"stalk",at:Se.copy(Re.at).setY(Re.at.y+.85).clone(),strong:!0}),W>=0&&ae.push({kind:"drip",at:h.list[W].from,strong:H==="drip"});const de=Math.hypot(g.x-te,g.v-V);(g.wanting&&Pe<=0||!g.met&&de<9||g.met&&de>6)&&ae.push({kind:"snail",at:g.above(Me),strong:H==="snail"||g.wanting});let xe=null,Fe=H==="hollow"?99:8;for(const nt of E.list){const Oe=nt.lined<1||nt.kind==="bee"&&!nt.taken,lt=Math.hypot(nt.place.x-te,nt.place.v-V);Oe&&lt<Fe&&(Fe=lt,xe=nt)}xe&&Ce===null&&ae.push({kind:"hollow",at:xe.sign,strong:H==="hollow"}),ae.length>3&&(ae.length=3);let je=null;Pe>0&&!dt?je={at:g.at,fill:Pe}:Ce?je={at:Ce.seat,fill:Ce.lined}:Xe>.06&&(je={at:m.at,fill:Xe}),kC(n.hud.canvas,n.hud.layout(),{camera:t,signs:ae,aims:S.list,t:w,showers:Z,time:ee,calm:n.reducedMotion,ring:je})};function Js(Q,w){const L=h0(te,V);Se.copy(m.at).addScaledVector(m.normal,.35),Se.x+=ke(fe*.45,-.8,.8)-_e,Se.y+=Ie(.25,.1,L),se.lerp(Se,w?1:Je(3.6,Q));const $=.088*Math.cos(te*.11);let H=ke(me+re-$,-1.25,1.25),W=ke(Ie(.1,.52,L)+F,-.22,1.15);const ve=be*Ie(1,.94,L)*(1+he*.75);W=Ie(W,.16,he);for(let Re=0;Re<9;Re+=1){oe.set(Math.sin(H)*Math.cos(W),Math.sin(W),Math.cos(H)*Math.cos(W));let de=!1;for(let xe=1.1;xe<ve&&!de;xe+=.55)de=uC(Se.copy(se).addScaledVector(oe,xe),.42);if(!de)break;H*=.84,W=Math.min(1.15,W+.07)}oe.multiplyScalar(ve).add(se),oe.y=Math.max(.55,oe.y),t.position.lerp(oe,w?1:Je(9,Q)),t.lookAt(se)}const ua=(Q,w)=>{ee+=Q,s.uTime.value=ee,s.uWet.value=Ie(s.uWet.value,Math.min(1,Ke*1.3),Je(Ke>.1?.7:.16,Q)),r.update(Q,Ke);let L=0;for(const $ of Z)L=Math.max(L,pt($.to-.02,$.to,w)*pt($.to+.085,$.to+.03,w)*$.hard);ot=Ie(ot,Math.min(1,L*1.5),Je(.8,Q)),u.update(Q,w,He,ot,se),l.update(u.dusk,s.uWet.value),o.update(Q,n.reducedMotion),M.light(u.dusk),E.update(Q,{clock:ee,t:w,rain:Ke,calm:n.reducedMotion,x:te,v:V},qt),T.update(Q,ee,w,Ke,s.uWet.value,m.at,n.reducedMotion),m.update(Q,{x:te,v:V,vx:fe,vv:Te,water:ue,tending:pe,rain:Ke,calm:n.reducedMotion},u.dusk),h.update(Q,Ke,$=>{const H=h.list[$],W=ke(1-Math.hypot(H.place.x-te,H.place.v-V)/11,0,1);W>.02&&_.play("drip",W*W,le(H.place.x))}),f.update(Q),p.update(Q,Ke,t.position,u.light,i,te,V,c),c.update(Q),v.update(Q,ee,(1-He)*(1-u.dusk)*pt(.04,.12,w),m.at),y.update(ee,u.dusk),_.update(Q,{t:w,rain:Ke,dusk:u.dusk,growing:pe,speed:ke(Math.hypot(fe,Te)/n_,0,1),share:r.share,hum:E.bee.hum*ke(1.2-E.bee.group.position.distanceTo(m.at)/9,0,1),humPan:le(E.bee.group.position.x)})},ds=()=>{Y=!1,O=!0,Jn(),Kv(n.hud.canvas),_.play("evening"),b.clear();const Q=Math.max(1,Math.round(r.share*100)),w=E.list.filter(W=>W.taken).map(W=>W.kind),L=w.length===0?"The hollows are quiet tonight.":w.length===1?`The ${w[0]} is home.`:w.length===2?`The ${w[0]} and the ${w[1]} are home.`:"The bee, the wren and the toad are home.",$=Ye===Mo.length-1&&dt?" The snail is asleep in the moss.":"",H=x.sown===0?"":` You sent out ${x.sown} ${x.sown===1?"spore":"spores"}.`;n.end({won:!0,title:"Dusk settles on the wall",reason:`${L}${$}${H}`,results:[{label:"Aims met",value:`${S.met} of ${S.list.length}`},{label:"Wall green",value:`${Q}%`},{label:"Flowers opened",value:`${M.opened}`},{label:"Drips",value:`${h.reached} of ${h.list.length}`},{label:"Snail sheltered",value:`${Ze} of ${Mo.length}`},{label:"Old things found",value:`${wt} of ${d.list.length}`}]})},Ri=new Ee;let Pi=null,ca="";const Ch=Q=>{if(n.quality==="low"){Q.render(e,t);return}if(Q.getDrawingBufferSize(Ri),!Pi){const L=new $n(Ri.x,Ri.y,{type:qn,samples:4});Pi=new iC(Q,L),Pi.addPass(new sC(e,t)),Pi.addPass(new ta(new Ee(Ri.x/2,Ri.y/2),.22,.6,1)),Pi.addPass(new rC)}const w=`${Ri.x}x${Ri.y}`;w!==ca&&(ca=w,Pi.setPixelRatio(1),Pi.setSize(Ri.x,Ri.y)),Pi.render()},Rh=(Q,w)=>{const L=w/Math.max(1,Q);t.fov=L>1.2?62:L>.8?55:48,be=L>1.2?8.4:7.4,t.updateProjectionMatrix()},Ph=()=>({score:$e,progress:ke(q/Ss,0,1),health:1,stats:{water:Math.round(ue*100),greenPercent:Math.floor(r.share*1e3)/10,dripsReached:h.reached,dripsTotal:h.list.length,budsWaiting:M.buds,flowersOpen:M.opened,snailMet:g.met?1:0,snailSheltered:Ze,thingsFound:wt,dewGathered:tt,sporesHeld:x.held,sporesGathered:x.gathered,sporesSown:x.sown,stalksRaised:ce,hollowsLined:E.lined,guests:E.guests,aimsMet:S.met,aimsTotal:S.list.length,dayHour:Math.round((6+q/Ss*15)*100)/100,raining:Ke>.2?1:0,distance:Math.round(Et*10)/10,wallX:Math.round(te*100)/100,wallUp:Math.round(V*100)/100}});return ye(),Ue(),{scene:e,camera:t,start:at,update(Q,w){if(!Y)return;q=Math.min(Ss,q+Q);const L=q/Ss;for(B=qv(w.device),he=pt(.972,1,L),Ke=z(L),He=j(L),bt(Q,w),Lt(Q),Yt(Q,w),pn(Q,w,L),Ci(Q,w),Fn(Q),Z.forEach((W,ve)=>{Xt===ve*2&&L>W.from&&(f.dry(),Xt+=1),Xt===ve*2+1&&L>W.to-.01&&(f.settle(i,G),Xt+=1)});P<Hf.length&&L>Hf[P].t;)b.say(Hf[P].line,5),P+=1;Qn(Q),Jn();const $=Math.abs(w.look.x)+Math.abs(w.look.y)>4e-4;me=ke(me-w.look.x,-1.25,1.25),F=ke(F-w.look.y,-.6,.75),ne=$?0:ne+Q;const H=Math.hypot(fe,Te);ne>3.5&&H>.25&&(me=Ie(me,0,Je(.7,Q)),F=Ie(F,0,Je(.7,Q))),re=Ie(re,H>.25?ke(-fe*.55,-.46,.46):re,Je(.9,Q)),Js(Q,!1),ua(Q,L),oi(Q,L),b.update(Q),q>=Ss&&ds()},idle(Q){!O&&!N&&(Y=!1,Kv(n.hud.canvas),Ue()),Ke=0,He=Ie(He,.03,Je(.5,Q)),fe=0,Te=0,pe=0;const w=n.reducedMotion?0:ee;me=Ie(me,O?Math.sin(w*.07)*.5:-.62+Math.sin(w*.08)*.26,Je(.8,Q)),F=Ie(F,O?.12:.02+Math.sin(w*.06)*.06,Je(.8,Q)),re=Ie(re,0,Je(.6,Q)),_e=Ie(_e,t.aspect>1.1?2.4:0,Je(1.2,Q)),M.update(Q,!1,()=>{}),x.update(Q,te,V,!1,n.reducedMotion,si),g.update(Q,te,V,n.reducedMotion),Js(Q,!1),ua(Q,O?1:.68)},snapshot:Ph,render:Ch,resize:Rh}}const oR={title:"Moss",tagline:"A patch of moss, an old stone wall, one day",briefing:"Creep over the stone to drink at the drips. Raise spores and send them to bare stone, set buds for the rain, and line the hollows for guests. The day ends at dusk, and nothing here can go wrong.",theme:{accent:"#c3dc6e",ink:"#f4f1e2",surface:"#141c12"},actions:{primary:"Bloom",secondary:"Spores",use:"Tend"},setup:sR},aR=["primary","secondary","jump","dash","use"],s_=[["Move","W A S D or arrow keys"],["Look","Mouse, or I J K L"]],o_={primary:{keyboard:"Left mouse button or F",controller:"Right trigger"},secondary:{keyboard:"Right mouse button or G",controller:"Left trigger"},jump:{keyboard:"Space",controller:"A"},dash:{keyboard:"Shift",controller:"B"},use:{keyboard:"E",controller:"X"}},Vu={KeyF:"primary",KeyG:"secondary",Space:"jump",ShiftLeft:"dash",ShiftRight:"dash",KeyE:"use"},lR={7:"primary",6:"secondary",0:"jump",1:"dash",2:"use"},Xf=56,uR=.16;class cR{constructor(e){this.options=e,this.move={x:0,y:0},this.look={x:0,y:0},this.device="keyboard",this.keys=new Set,this.mouseButtons=new Set,this.touchHeld=new Set,this.tapped=new Set,this.lookPending={x:0,y:0},this.heldNow=new Set,this.heldBefore=new Set,this.stickId=null,this.stickOrigin={x:0,y:0},this.stickVector={x:0,y:0},this.lookTouches=new Map,this.padPauseHeld=!1,this.sawTouch=!1;const{surface:t}=e;window.addEventListener("keydown",r=>{if(r.code==="Escape"||r.code==="KeyP"){e.onPause();return}this.keys.add(r.code),this.tapped.add(r.code),this.device="keyboard",(r.code.startsWith("Arrow")||r.code==="Space")&&r.preventDefault()}),window.addEventListener("keyup",r=>this.keys.delete(r.code)),window.addEventListener("blur",()=>this.releaseAll()),t.addEventListener("contextmenu",r=>r.preventDefault()),window.addEventListener("pointerdown",r=>{r.pointerType==="touch"&&!this.sawTouch&&(this.sawTouch=!0,this.device="touch",e.onTouch())},!0),t.addEventListener("pointerdown",r=>{if(r.pointerType==="touch"){this.sawTouch||(this.sawTouch=!0,e.onTouch()),this.device="touch";const s=t.getBoundingClientRect();this.stickId===null&&r.clientX-s.left<s.width*.45?(this.stickId=r.pointerId,this.stickOrigin={x:r.clientX,y:r.clientY},this.stickVector={x:0,y:0},e.onStick({x:r.clientX-s.left,y:r.clientY-s.top,dx:0,dy:0})):this.lookTouches.set(r.pointerId,{x:r.clientX,y:r.clientY})}else this.device="keyboard",this.mouseButtons.add(r.button);try{t.setPointerCapture(r.pointerId)}catch{}}),t.addEventListener("pointermove",r=>{if(r.pointerType==="touch")if(r.pointerId===this.stickId){const s=r.clientX-this.stickOrigin.x,o=r.clientY-this.stickOrigin.y,a=Math.hypot(s,o)||1,l=Math.min(a,Xf);this.stickVector={x:s/a*(l/Xf),y:-o/a*(l/Xf)};const u=t.getBoundingClientRect();e.onStick({x:this.stickOrigin.x-u.left,y:this.stickOrigin.y-u.top,dx:s/a*l,dy:o/a*l})}else{const s=this.lookTouches.get(r.pointerId);s&&(this.lookPending.x+=(r.clientX-s.x)*.006,this.lookPending.y-=(r.clientY-s.y)*.006,this.lookTouches.set(r.pointerId,{x:r.clientX,y:r.clientY}))}else(document.pointerLockElement===t||this.mouseButtons.size>0)&&(this.lookPending.x+=r.movementX*.0024,this.lookPending.y-=r.movementY*.0024)});const i=r=>{r.pointerType==="touch"?(r.pointerId===this.stickId&&(this.stickId=null,this.stickVector={x:0,y:0},e.onStick(null)),this.lookTouches.delete(r.pointerId)):this.mouseButtons.delete(r.button)};t.addEventListener("pointerup",i),t.addEventListener("pointercancel",i)}setTouchAction(e,t){this.device="touch",t?this.touchHeld.add(e):this.touchHeld.delete(e)}releaseAll(){this.keys.clear(),this.tapped.clear(),this.mouseButtons.clear(),this.touchHeld.clear(),this.stickId=null,this.stickVector={x:0,y:0},this.lookTouches.clear(),this.lookPending={x:0,y:0},this.options.onStick(null)}beginFrame(e){var f,p;const t=this.keys;let i=(t.has("KeyD")||t.has("ArrowRight")?1:0)-(t.has("KeyA")||t.has("ArrowLeft")?1:0),r=(t.has("KeyW")||t.has("ArrowUp")?1:0)-(t.has("KeyS")||t.has("ArrowDown")?1:0),s=this.lookPending.x+((t.has("KeyL")?1:0)-(t.has("KeyJ")?1:0))*2.2*e,o=this.lookPending.y+((t.has("KeyI")?1:0)-(t.has("KeyK")?1:0))*1.6*e;this.lookPending={x:0,y:0};const a=new Set(this.touchHeld);for(const m of t)Vu[m]&&a.add(Vu[m]);for(const m of this.tapped)Vu[m]&&a.add(Vu[m]);this.tapped.clear(),this.mouseButtons.has(0)&&a.add("primary"),this.mouseButtons.has(2)&&a.add("secondary"),i+=this.stickVector.x,r+=this.stickVector.y;let l=[];try{typeof navigator.getGamepads=="function"&&(l=navigator.getGamepads())}catch{}let u=!1;for(const m of l){if(!m||!m.connected)continue;const M=E=>Math.abs(m.axes[E]??0)>uR?m.axes[E]:0,g=M(0),d=M(1),v=M(2),y=M(3);let x=g!==0||d!==0||v!==0||y!==0;i+=g,r-=d,s+=v*2.6*e,o-=y*1.8*e;for(const[E,T]of Object.entries(lR))(f=m.buttons[Number(E)])!=null&&f.pressed&&(a.add(T),x=!0);(p=m.buttons[9])!=null&&p.pressed&&(u=!0),x&&(this.device="gamepad")}u&&!this.padPauseHeld&&this.options.onPause(),this.padPauseHeld=u;const c=Math.hypot(i,r);c>1&&(i/=c,r/=c);const h=this.options.sensitivity();this.move={x:i,y:r},this.look={x:s*h,y:o*h*(this.options.invertY()?-1:1)},this.heldBefore=this.heldNow,this.heldNow=a}held(e){return this.heldNow.has(e)}pressed(e){return this.heldNow.has(e)&&!this.heldBefore.has(e)}}const hR=[],Yf={items:hR},a_=Yf==null?void 0:Yf.items,p0=(Array.isArray(a_)?a_:[]).filter(n=>!!n&&typeof n.id=="string"&&typeof n.kind=="string"),fR=new Set(p0.map(n=>n.id)),l_=p0.some(n=>n.kind==="coin"),Wu={volume:.8,sensitivity:1,invertY:!1,quality:"high",reducedMotion:!1},dR={low:1,medium:1.5,high:2},pR={low:1e6,medium:16e5,high:16e5},zp=new Set,zn=n=>(n&&zp.size<4e3&&zp.add(n.slice(0,300)),n);Object.defineProperty(window,"__shownText",{value:()=>[...zp],writable:!1,configurable:!1});function Le(n,e={},t=[]){const i=document.createElement(n);for(const[r,s]of Object.entries(e))r==="text"?i.textContent=String(s):r==="onclick"?i.addEventListener("click",s):r==="oninput"?i.addEventListener("input",s):s!==!1&&s!==null&&s!==void 0&&i.setAttribute(r,s===!0?"":String(s));for(const r of t)r&&i.append(r);return i}async function mR(n,e){var _e;await jy();let t={...Wu},i={},r=0;try{const z=JSON.parse(En.loadSaved()||"{}");if(z&&typeof z=="object"){const j=z.settings||{};t={volume:typeof j.volume=="number"?Math.min(1,Math.max(0,j.volume)):Wu.volume,sensitivity:typeof j.sensitivity=="number"?Math.min(3,Math.max(.2,j.sensitivity)):Wu.sensitivity,invertY:j.invertY===!0,quality:["low","medium","high"].includes(j.quality)?j.quality:Wu.quality,reducedMotion:typeof j.reducedMotion=="boolean"?j.reducedMotion:window.matchMedia("(prefers-reduced-motion: reduce)").matches},z.store&&typeof z.store=="object"&&(i=z.store),typeof z.best=="number"&&Number.isFinite(z.best)&&(r=Math.max(0,Math.floor(z.best)))}}catch{}const s=()=>En.save(JSON.stringify({settings:t,store:i,best:r})),o=new URLSearchParams(window.location.search),a=o.has("preview"),l=o.has("still"),u=Le("canvas",{id:"toki-view",tabindex:0}),c=Le("canvas",{id:"toki-hud-canvas"}),h=Le("div",{class:"toki-objective"}),f=Le("div",{class:"toki-meters"}),p=Le("div",{class:"toki-counters"}),m=Le("div",{class:"toki-say",role:"status"}),M=Le("div",{class:"toki-crosshair",hidden:!0}),g=Le("div",{class:"toki-say-room"},[m]),d=Le("div",{id:"toki-hud"},[h,f,p,g,M]),v=Le("div",{class:"toki-safe"}),y=Le("div",{class:"toki-stick",hidden:!0},[Le("div",{class:"toki-knob"})]),x=Le("div",{class:"toki-touch-buttons",hidden:!0}),E=Le("button",{id:"toki-pause-button",type:"button","aria-label":"Pause",text:"II",hidden:!0,onclick:()=>Be()}),T=Le("div",{id:"toki-screen",hidden:!0}),_=Le("div",{id:"toki-shell"},[u,c,d,y,x,E,T,v]);_.style.setProperty("--accent",n.theme.accent),_.style.setProperty("--ink",n.theme.ink),_.style.setProperty("--surface",n.theme.surface),e.replaceChildren(_),document.title=n.title;const S=new J3({canvas:u,antialias:t.quality!=="low",powerPreference:"high-performance"});S.shadowMap.enabled=t.quality!=="low",S.shadowMap.type=T1,S.toneMapping=gh,S.info.autoReset=!1;let R=1,b=0,I=!1;const k=()=>{const z=Math.max(1,(e.clientWidth||1)*(e.clientHeight||1)),j=Math.sqrt(pR[t.quality]/z),le=Math.min(window.devicePixelRatio||1,dR[t.quality],j)*R;Math.abs(le-S.getPixelRatio())>.01&&S.setPixelRatio(le)};k();const X=new AudioContext,U=X.createGain(),q=X.createAnalyser();q.fftSize=512,U.gain.value=t.volume,U.connect(q),q.connect(X.destination);const ee=new Float32Array(q.fftSize);let Y=0;const O=new Map,N=new Map;let D=0,G=null,Z=!1;const te=[],V=()=>{const z=_.getBoundingClientRect(),j=e.clientWidth||1,le=e.clientHeight||1,K=Qn=>{const oi=Qn.getBoundingClientRect();return oi.width<1||oi.height<1?null:Object.freeze({left:Math.floor(oi.left-z.left),top:Math.floor(oi.top-z.top),right:Math.ceil(oi.right-z.left),bottom:Math.ceil(oi.bottom-z.top)})},ge=window.getComputedStyle(v),Ue=Qn=>Math.max(0,Math.round(parseFloat(Qn)||0)),ye=Object.freeze({top:Ue(ge.paddingTop),right:Ue(ge.paddingRight),bottom:Ue(ge.paddingBottom),left:Ue(ge.paddingLeft)}),at=window.getComputedStyle(_).getPropertyValue("--toki-shape").trim(),bt=K(h),Lt=K(f),Yt=K(p),pn=K(g),Mn=K(x),Ci=K(E);let si=ye.left,qt=ye.top,Fn=j-ye.right,Jn=le-ye.bottom;for(const Qn of[bt,Ci,Yt,Lt,pn])Qn&&(Qn.top+Qn.bottom<le?qt=Math.max(qt,Qn.bottom):Jn=Math.min(Jn,Qn.top));return Mn&&Mn.top<Jn&&Mn.bottom>qt&&((Mn.left-si)*(Jn-qt)>=(Fn-si)*(Mn.top-qt)?Fn=Math.min(Fn,Mn.left):Jn=Mn.top),Fn=Math.max(si,Fn),Jn=Math.max(qt,Jn),Object.freeze({width:j,height:le,shape:at==="upright"||at==="short"?at:"wide",touch:!E.hidden,inset:ye,objective:bt,meters:Lt,counters:Yt,say:pn,actions:Mn,pause:Ci,free:Object.freeze({left:si,top:qt,right:Fn,bottom:Jn})})},fe={layout(){return G??(G=V())},onLayout(z){typeof z=="function"&&te.length<8&&te.push(z)},objective(z){h.textContent!==z&&(G=null),h.textContent=zn(z),h.hidden=!z},meter(z,j,le){let K=O.get(z);if(le===null){K==null||K.row.remove(),O.delete(z),G=null;return}if(!K){G=null;const ge=Le("div",{class:"toki-meter-fill"}),Ue=Le("div",{class:"toki-meter"},[Le("span",{text:zn(j)}),Le("div",{class:"toki-meter-track"},[ge])]);f.append(Ue),K={row:Ue,fill:ge},O.set(z,K)}K.fill.style.width=`${Math.round(Math.min(1,Math.max(0,le))*100)}%`},counter(z,j,le){let K=N.get(z);if(le===null){K==null||K.row.remove(),N.delete(z),G=null;return}if(!K){G=null;const ge=Le("strong"),Ue=Le("div",{class:"toki-counter"},[Le("span",{text:zn(j)}),ge]);p.append(Ue),K={row:Ue,value:ge},N.set(z,K)}K.value.textContent!==le&&((K.value.textContent||"").length!==le.length&&(G=null),K.value.textContent=zn(le))},say(z,j=4){m.textContent=zn(z),m.hidden=!z,G=null,window.clearTimeout(D),z&&(D=window.setTimeout(()=>{m.hidden=!0,G=null},j*1e3))},crosshair(z){M.hidden=!z},canvas:c},Te=()=>{var z;fe.objective("");for(const j of[...O.keys()])fe.meter(j,"",null);for(const j of[...N.keys()])fe.counter(j,"",null);fe.say(""),fe.crosshair(!1),(z=c.getContext("2d"))==null||z.clearRect(0,0,c.width,c.height)};let ue=a?"preview":"title",pe=!1,Pe={title:"",reason:"",results:[],newBest:!1};const Ke=(z,j)=>typeof z=="string"||typeof z=="number"?String(z).replace(/\s+/g," ").trim().slice(0,j):"",He={renderer:S,audio:{ctx:X,out:U},hud:fe,owns:z=>fR.has(z)&&En.owns(z),get quality(){return t.quality},get reducedMotion(){return t.reducedMotion},canvas2d(z,j){const le=document.createElement("canvas");return le.width=Math.max(1,Math.min(4096,Math.floor(z))),le.height=Math.max(1,Math.min(4096,Math.floor(j))),le},end(z){if(ue!=="playing")return;ue="ended",pe=!!(z!=null&&z.won),tt.releaseAll(),Et();const j=Math.max(0,Math.floor(Ye.snapshot().score||0)),le=(Array.isArray(z==null?void 0:z.results)?z.results:[]).slice(0,6).map(ge=>({label:Ke(ge==null?void 0:ge.label,24),value:Ke(ge==null?void 0:ge.value,24)})).filter(ge=>ge.label&&ge.value),K=j>r;K&&(r=j,s()),Pe={title:Ke(z==null?void 0:z.title,40),reason:Ke(z==null?void 0:z.reason,160),results:le,newBest:K},En.gameOver(j,pe),he("ended")},store:{get:z=>i[z],set(z,j){z.length>32||Object.keys(i).length>=16&&!(z in i)||(i[z]=typeof j=="string"?j.slice(0,120):j,s())}}};if(a){const z=(o.get("preview")||"").split(",").filter(Boolean);En.setOwnedForPreview(z),d.hidden=!0;const j=new Zm;j.background=new De(1645345),j.add(new ly(14673663,2105898,1.1));const le=new Np(16777215,2.4);le.position.set(3,5,4),le.castShadow=!0,j.add(le);const K=new Np(10467327,1.2);K.position.set(-4,2,-3),j.add(K);const ge=new Ve(new Gs(1.6,48),new Qe({color:2369070,roughness:.9}));ge.rotation.x=-Math.PI/2,ge.receiveShadow=!0,j.add(ge);const Ue=n.preview?n.preview(He,z):new ht,ye=new fs().setFromObject(Ue),at=ye.getSize(new C),bt=ye.getCenter(new C),Lt=1.5/Math.max(at.x,at.y,at.z,.001),Yt=new ht;Ue.position.sub(bt),Yt.add(Ue),Yt.scale.setScalar(Lt),Yt.position.y=at.y*Lt/2+.02,j.add(Yt);const pn=new ci(38,1,.1,50);pn.position.set(2.1,1.5,2.6),pn.lookAt(0,.7,0);const Mn=()=>{const qt=e.clientWidth||1,Fn=e.clientHeight||1;S.setSize(qt,Fn,!1),pn.aspect=qt/Fn,pn.updateProjectionMatrix()};new ResizeObserver(Mn).observe(e),Mn();let Ci=0;const si=qt=>{l||(Yt.rotation.y=qt*6e-4),S.info.reset(),S.render(j,pn),Ci+=1,En.report({phase:"preview",score:0,progress:0,health:1,stats:{},tick:Ci,runSeconds:0,fps:0,triangles:S.info.render.triangles,drawCalls:S.info.render.calls,shadows:!0,look:qu,audioPeak:0,camera:[pn.position.x,pn.position.y,pn.position.z],yaw:0,pitch:0,device:"keyboard"}),Ci===3&&En.ready(),window.requestAnimationFrame(si)};window.requestAnimationFrame(si);return}const ot=aR.filter(z=>typeof n.actions[z]=="string"),tt=new cR({surface:u,sensitivity:()=>t.sensitivity,invertY:()=>t.invertY,onPause:()=>{ue==="playing"?Be():ue==="paused"&&qe==="pause"&&$e()},onTouch:()=>{Xe=!0,ce()},onStick:z=>{y.hidden=!z,z&&(y.style.left=`${z.x}px`,y.style.top=`${z.y}px`,y.firstElementChild.style.transform=`translate(${z.dx}px, ${z.dy}px)`)}});for(const z of ot){const j=Le("button",{type:"button",class:`toki-touch toki-touch-${z}`,text:zn(n.actions[z])}),le=K=>ge=>{ge.preventDefault(),tt.setTouchAction(z,K)};j.addEventListener("pointerdown",le(!0));for(const K of["pointerup","pointercancel","pointerleave"])j.addEventListener(K,le(!1));x.append(j)}let Ze=!1;const wt=()=>{var z;if(tt.device==="keyboard")try{const j=u.requestPointerLock();(z=j==null?void 0:j.catch)==null||z.call(j,()=>{})}catch{}},Et=()=>{document.pointerLockElement&&document.exitPointerLock(),Ze=!1};document.addEventListener("pointerlockchange",()=>{document.pointerLockElement===u?Ze=!0:Ze&&ue==="playing"&&(Ze=!1,Be())}),document.addEventListener("visibilitychange",()=>{document.hidden&&ue==="playing"&&Be()}),u.addEventListener("pointerdown",z=>{window.focus(),ue==="playing"&&z.pointerType==="mouse"&&wt()});const Ye=n.setup(He),dt={};for(const z of n.options||[])dt[z.id]=((_e=z.choices[0])==null?void 0:_e.id)??"";let Xt=0,ie=0;const Ae=()=>{Te(),tt.releaseAll(),Ye.start({...dt}),Xt=0,ie=0,Y=0,ue="playing",he(null),X.resume(),En.gameplayStart(),wt(),I=!1,b=0},Be=()=>{ue==="playing"&&(ue="paused",tt.releaseAll(),Et(),X.suspend(),he("pause"))},$e=()=>{ue==="paused"&&(ue="playing",he(null),X.resume(),wt())},B=()=>{Te(),ue="title",X.resume(),he("title")};En.onPause(()=>Be()),En.onContinue(()=>{ue!=="ended"||pe||!l_||!Ye.resume||(tt.releaseAll(),Ye.resume(),ue="playing",he(null),X.resume())}),window.addEventListener("keydown",z=>{z.code!=="Enter"||z.repeat||qe!=="title"&&qe!=="ended"&&qe!=="pause"||(z.preventDefault(),qe==="pause"?$e():Ae())});const ut=z=>{var j;z&&(window.parent===window||(j=navigator.userActivation)!=null&&j.hasBeenActive)&&z.focus({preventScroll:!0})};let qe=null,Xe=!1;function ce(){const z=Xe&&qe===null;x.hidden===z&&(G=null,Z=!0),x.hidden=!z,E.hidden=!z}let it="title";const Ce=(z,j,le,K=!1)=>Le("button",{id:z,type:"button",class:K?"toki-button toki-primary":"toki-button",text:j,onclick:le}),We=(z,j,le,K)=>Le("div",{class:"toki-field"},[Le("span",{class:"toki-label",text:z}),Le("div",{class:"toki-segmented",role:"group","aria-label":z},j.map(ge=>Le("button",{type:"button",class:"toki-segment","aria-pressed":String(le()===ge.id),text:ge.label,onclick:()=>{K(ge.id),he(qe)}})))]),P=(z,j,le,K,ge,Ue)=>{const ye=Le("input",{type:"range",min:j,max:le,step:K,value:ge,"aria-label":z,oninput:()=>{Ue(Number(ye.value)),s()}});return Le("label",{class:"toki-field"},[Le("span",{class:"toki-label",text:z}),ye])},A=(z,j,le)=>{const K=Le("input",{type:"checkbox","aria-label":z,oninput:()=>{le(K.checked),s()}});return K.checked=j,Le("label",{class:"toki-field toki-toggle"},[Le("span",{class:"toki-label",text:z}),K])},J=()=>p0.length>0&&En.hasStore()?Ce("toki-store","Store",()=>En.openStore()):null;function he(z){if(qe=z,ce(),T.hidden=z===null,T.dataset.screen=z??"",d.hidden=ue!=="playing"&&ue!=="paused",G=null,z===null){T.replaceChildren(),ut(u);return}let j;if(z==="title")j=Le("div",{class:"toki-panel toki-title"},[Le("h1",{text:zn(n.title)}),Le("p",{class:"toki-tagline",text:zn(n.tagline)}),Le("p",{class:"toki-briefing",text:zn(n.briefing)}),...(n.options||[]).map(le=>We(zn(le.label),le.choices.map(K=>({id:K.id,label:zn(K.label)})),()=>dt[le.id],K=>{dt[le.id]=K})),Le("div",{class:"toki-row"},[Ce("toki-play","Play",Ae,!0),J(),Ce("toki-settings","Settings",()=>{it="title",he("settings")}),Ce("toki-controls","Controls",()=>{it="title",he("controls")})])]);else if(z==="pause")j=Le("div",{class:"toki-panel"},[Le("h2",{text:"Paused"}),Le("div",{class:"toki-column"},[Ce("toki-resume","Resume",$e,!0),J(),Ce("toki-settings","Settings",()=>{it="pause",he("settings")}),Ce("toki-controls","Controls",()=>{it="pause",he("controls")}),Ce("toki-restart","Restart",Ae),Ce("toki-title","Quit to title",B)])]);else if(z==="ended"){const le=Math.max(0,Math.floor(Ye.snapshot().score||0)),K=ge=>ge.toLocaleString("en-US");j=Le("div",{class:`toki-panel toki-ended ${pe?"toki-won":"toki-lost"}`},[Le("p",{class:"toki-tagline",text:pe?"Run complete":"Run over"}),Le("h2",{text:zn(Pe.title)||(pe?"You made it":"Not this time")}),Pe.reason?Le("p",{class:"toki-briefing",text:zn(Pe.reason)}):null,Le("div",{class:"toki-scoreline"},[Le("div",{class:"toki-score"},[Le("span",{class:"toki-label",text:"Score"}),Le("strong",{text:K(le)})]),Le("div",{class:"toki-score toki-best"},[Le("span",{class:"toki-label",text:Pe.newBest?"New best":"Best"}),Le("strong",{text:K(Math.max(r,le))})])]),Pe.results.length?Le("dl",{class:"toki-results"},Pe.results.flatMap(ge=>[Le("dt",{text:zn(ge.label)}),Le("dd",{text:zn(ge.value)})])):null,Le("div",{class:"toki-row"},[Ce("toki-again","Play again",Ae,!0),!pe&&l_&&Ye.resume&&En.hasContinue()?Ce("toki-continue","Continue",()=>En.offerContinue()):null,J(),Ce("toki-title","Title",B)])])}else if(z==="settings")j=Le("div",{class:"toki-panel"},[Le("h2",{text:"Settings"}),P("Volume",0,1,.05,t.volume,le=>{t.volume=le,U.gain.value=le}),P("Look sensitivity",.2,3,.1,t.sensitivity,le=>{t.sensitivity=le}),A("Invert look up and down",t.invertY,le=>{t.invertY=le}),We("Quality",[{id:"low",label:"Low"},{id:"medium",label:"Medium"},{id:"high",label:"High"}],()=>t.quality,le=>{t.quality=le,S.shadowMap.enabled=le!=="low",R=1,I=!1,b=0,k(),s()}),A("Reduce motion",t.reducedMotion,le=>{t.reducedMotion=le}),Le("div",{class:"toki-row"},[Ce("toki-back","Back",()=>he(it),!0)])]);else{const le=[["Move",s_[0][1],"Left stick"],["Look",s_[1][1],"Right stick"],...ot.map(K=>[n.actions[K],o_[K].keyboard,o_[K].controller]),["Pause","Esc or P","Start"]];j=Le("div",{class:"toki-panel"},[Le("h2",{text:"Controls"}),Le("table",{class:"toki-table"},[Le("thead",{},[Le("tr",{},[Le("th",{text:""}),Le("th",{text:"Keyboard and mouse"}),Le("th",{text:"Controller"})])]),Le("tbody",{},le.map(([K,ge,Ue])=>Le("tr",{},[Le("th",{text:K}),Le("td",{text:ge}),Le("td",{text:Ue})])))]),Le("p",{class:"toki-hint",text:"Touch: drag the left side of the screen to move and the right side to look. Buttons for the actions appear on the right."}),Le("p",{class:"toki-hint",text:"If the mouse is not captured, hold a mouse button and drag to look."}),Le("div",{class:"toki-row"},[Ce("toki-back","Back",()=>he(it),!0)])])}T.replaceChildren(j),T.scrollTop=0,ut(j.querySelector(".toki-primary"))}const ae=()=>{var le;const z=e.clientWidth||1,j=e.clientHeight||1;k(),S.setSize(z,j,!1),Ye.camera.aspect=z/j,Ye.camera.updateProjectionMatrix(),c.width=z,c.height=j,G=null,Z=!0,(le=Ye.resize)==null||le.call(Ye,z,j)};new ResizeObserver(ae).observe(e),ae();const Me=new C,Se=new C;let se=qu;const oe=()=>{const z=Ye.scene,j={...qu,environment:z.environment!==null,fog:z.fog!==null,post:typeof Ye.render=="function"};return z.traverseVisible(le=>{if(le instanceof Eh){j.lights+=1,le.castShadow&&(j.shadowLights+=1);return}if(!(le instanceof Ve))return;j.meshes+=1,le.castShadow&&(j.casters+=1);const K=Array.isArray(le.material)?le.material[0]:le.material;K&&(K instanceof Qe?(j.lit+=1,(K.map||K.bumpMap||K.normalMap||K.roughnessMap)&&(j.textured+=1),(K.bumpMap||K.normalMap)&&(j.relief+=1),(j.environment||K.envMap)&&(j.reflecting+=1)):K instanceof KE||K instanceof $E||K instanceof mv?(j.lit+=1,(K.map||K.bumpMap||K.normalMap)&&(j.textured+=1),(K.bumpMap||K.normalMap)&&(j.relief+=1),!(K instanceof mv)&&K.envMap&&(j.reflecting+=1)):K instanceof Cl?j.unlit+=1:j.custom+=1)}),j},me=[];let F=performance.now(),re=0,ne=0;const be=z=>{var bt;const j=(z-F)/1e3;F=z;const le=Math.min(Math.max(j,0),1/20);if(ne+=1,Z){Z=!1;const Lt=fe.layout();for(const Yt of te)Yt(Lt)}ue==="playing"?(tt.beginFrame(le),Ye.update(le,tt),Xt+=1,ie+=le):(ue==="title"||ue==="ended")&&((bt=Ye.idle)==null||bt.call(Ye,le)),S.info.reset(),Ye.render?Ye.render(S):S.render(Ye.scene,Ye.camera);const K=j>.25;ue!=="paused"&&!K&&(me.push(j),me.length>90&&me.shift());const ge=me.reduce((Lt,Yt)=>Lt+Yt,0)/Math.max(1,me.length),Ue=ge>0?1/ge:0;if(ne%6===0&&X.state==="running"){q.getFloatTimeDomainData(ee);let Lt=0;for(let Yt=0;Yt<ee.length;Yt+=1)Lt+=ee[Yt]*ee[Yt];Y=Math.max(Y,Math.sqrt(Lt/ee.length))}if(K)re=0;else if(ue!=="paused"&&me.length>=45&&!I){if(b>0)Ue<b*1.1&&(I=!0,R=1,k(),me.length=0),b=0,re=0;else if(re=Ue<50?re+j:0,re>1.5&&R>.5){const Lt=R===1;Lt&&(b=Ue),R=Math.max(.5,R*(Lt?.7:.85)),k(),re=0,me.length=0}}(ne===2||ne%60===0)&&(se=oe());const ye=Ye.snapshot();Ye.camera.getWorldPosition(Se),Ye.camera.getWorldDirection(Me);const at={phase:ue,score:Math.max(0,Math.floor(ye.score||0)),progress:Math.min(1,Math.max(0,ye.progress||0)),health:Math.min(1,Math.max(0,ye.health??1)),stats:ye.stats||{},tick:Xt,runSeconds:ie,fps:Ue,triangles:S.info.render.triangles,drawCalls:S.info.render.calls,shadows:S.shadowMap.enabled,look:se,audioPeak:Y,camera:[Se.x,Se.y,Se.z],yaw:Math.atan2(Me.x,Me.z),pitch:Math.asin(Math.max(-1,Math.min(1,Me.y))),device:tt.device};En.report(at),ne===2&&En.ready(),window.requestAnimationFrame(be)};he("title"),window.requestAnimationFrame(be)}function gR(){const n=Ha.useRef(null),e=Ha.useRef(!1);return Ha.useEffect(()=>{e.current||!n.current||(e.current=!0,mR(oR,n.current))},[]),y_.jsx("div",{id:"game-root",ref:n,style:{width:"100%",height:"100%"}})}E1(document.getElementById("root")).render(y_.jsx(gR,{}));
