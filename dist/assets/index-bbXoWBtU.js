(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const r of document.querySelectorAll('link[rel="modulepreload"]'))i(r);new MutationObserver(r=>{for(const s of r)if(s.type==="childList")for(const o of s.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&i(o)}).observe(document,{childList:!0,subtree:!0});function t(r){const s={};return r.integrity&&(s.integrity=r.integrity),r.referrerPolicy&&(s.referrerPolicy=r.referrerPolicy),r.crossOrigin==="use-credentials"?s.credentials="include":r.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function i(r){if(r.ep)return;r.ep=!0;const s=t(r);fetch(r.href,s)}})();var f_={exports:{}},nh={},d_={exports:{}},pt={};/**
 * @license React
 * react.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Ol=Symbol.for("react.element"),Uy=Symbol.for("react.portal"),Fy=Symbol.for("react.fragment"),Oy=Symbol.for("react.strict_mode"),ky=Symbol.for("react.profiler"),zy=Symbol.for("react.provider"),By=Symbol.for("react.context"),Hy=Symbol.for("react.forward_ref"),Gy=Symbol.for("react.suspense"),Vy=Symbol.for("react.memo"),Wy=Symbol.for("react.lazy"),w0=Symbol.iterator;function Xy(n){return n===null||typeof n!="object"?null:(n=w0&&n[w0]||n["@@iterator"],typeof n=="function"?n:null)}var p_={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},m_=Object.assign,g_={};function oa(n,e,t){this.props=n,this.context=e,this.refs=g_,this.updater=t||p_}oa.prototype.isReactComponent={};oa.prototype.setState=function(n,e){if(typeof n!="object"&&typeof n!="function"&&n!=null)throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,n,e,"setState")};oa.prototype.forceUpdate=function(n){this.updater.enqueueForceUpdate(this,n,"forceUpdate")};function v_(){}v_.prototype=oa.prototype;function Wp(n,e,t){this.props=n,this.context=e,this.refs=g_,this.updater=t||p_}var Xp=Wp.prototype=new v_;Xp.constructor=Wp;m_(Xp,oa.prototype);Xp.isPureReactComponent=!0;var E0=Array.isArray,__=Object.prototype.hasOwnProperty,Yp={current:null},x_={key:!0,ref:!0,__self:!0,__source:!0};function y_(n,e,t){var i,r={},s=null,o=null;if(e!=null)for(i in e.ref!==void 0&&(o=e.ref),e.key!==void 0&&(s=""+e.key),e)__.call(e,i)&&!x_.hasOwnProperty(i)&&(r[i]=e[i]);var a=arguments.length-2;if(a===1)r.children=t;else if(1<a){for(var l=Array(a),c=0;c<a;c++)l[c]=arguments[c+2];r.children=l}if(n&&n.defaultProps)for(i in a=n.defaultProps,a)r[i]===void 0&&(r[i]=a[i]);return{$$typeof:Ol,type:n,key:s,ref:o,props:r,_owner:Yp.current}}function Yy(n,e){return{$$typeof:Ol,type:n.type,key:e,ref:n.ref,props:n.props,_owner:n._owner}}function qp(n){return typeof n=="object"&&n!==null&&n.$$typeof===Ol}function qy(n){var e={"=":"=0",":":"=2"};return"$"+n.replace(/[=:]/g,function(t){return e[t]})}var T0=/\/+/g;function Nh(n,e){return typeof n=="object"&&n!==null&&n.key!=null?qy(""+n.key):e.toString(36)}function $c(n,e,t,i,r){var s=typeof n;(s==="undefined"||s==="boolean")&&(n=null);var o=!1;if(n===null)o=!0;else switch(s){case"string":case"number":o=!0;break;case"object":switch(n.$$typeof){case Ol:case Uy:o=!0}}if(o)return o=n,r=r(o),n=i===""?"."+Nh(o,0):i,E0(r)?(t="",n!=null&&(t=n.replace(T0,"$&/")+"/"),$c(r,e,t,"",function(c){return c})):r!=null&&(qp(r)&&(r=Yy(r,t+(!r.key||o&&o.key===r.key?"":(""+r.key).replace(T0,"$&/")+"/")+n)),e.push(r)),1;if(o=0,i=i===""?".":i+":",E0(n))for(var a=0;a<n.length;a++){s=n[a];var l=i+Nh(s,a);o+=$c(s,e,t,l,r)}else if(l=Xy(n),typeof l=="function")for(n=l.call(n),a=0;!(s=n.next()).done;)s=s.value,l=i+Nh(s,a++),o+=$c(s,e,t,l,r);else if(s==="object")throw e=String(n),Error("Objects are not valid as a React child (found: "+(e==="[object Object]"?"object with keys {"+Object.keys(n).join(", ")+"}":e)+"). If you meant to render a collection of children, use an array instead.");return o}function $l(n,e,t){if(n==null)return n;var i=[],r=0;return $c(n,i,"","",function(s){return e.call(t,s,r++)}),i}function $y(n){if(n._status===-1){var e=n._result;e=e(),e.then(function(t){(n._status===0||n._status===-1)&&(n._status=1,n._result=t)},function(t){(n._status===0||n._status===-1)&&(n._status=2,n._result=t)}),n._status===-1&&(n._status=0,n._result=e)}if(n._status===1)return n._result.default;throw n._result}var Kn={current:null},Kc={transition:null},Ky={ReactCurrentDispatcher:Kn,ReactCurrentBatchConfig:Kc,ReactCurrentOwner:Yp};function M_(){throw Error("act(...) is not supported in production builds of React.")}pt.Children={map:$l,forEach:function(n,e,t){$l(n,function(){e.apply(this,arguments)},t)},count:function(n){var e=0;return $l(n,function(){e++}),e},toArray:function(n){return $l(n,function(e){return e})||[]},only:function(n){if(!qp(n))throw Error("React.Children.only expected to receive a single React element child.");return n}};pt.Component=oa;pt.Fragment=Fy;pt.Profiler=ky;pt.PureComponent=Wp;pt.StrictMode=Oy;pt.Suspense=Gy;pt.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=Ky;pt.act=M_;pt.cloneElement=function(n,e,t){if(n==null)throw Error("React.cloneElement(...): The argument must be a React element, but you passed "+n+".");var i=m_({},n.props),r=n.key,s=n.ref,o=n._owner;if(e!=null){if(e.ref!==void 0&&(s=e.ref,o=Yp.current),e.key!==void 0&&(r=""+e.key),n.type&&n.type.defaultProps)var a=n.type.defaultProps;for(l in e)__.call(e,l)&&!x_.hasOwnProperty(l)&&(i[l]=e[l]===void 0&&a!==void 0?a[l]:e[l])}var l=arguments.length-2;if(l===1)i.children=t;else if(1<l){a=Array(l);for(var c=0;c<l;c++)a[c]=arguments[c+2];i.children=a}return{$$typeof:Ol,type:n.type,key:r,ref:s,props:i,_owner:o}};pt.createContext=function(n){return n={$$typeof:By,_currentValue:n,_currentValue2:n,_threadCount:0,Provider:null,Consumer:null,_defaultValue:null,_globalName:null},n.Provider={$$typeof:zy,_context:n},n.Consumer=n};pt.createElement=y_;pt.createFactory=function(n){var e=y_.bind(null,n);return e.type=n,e};pt.createRef=function(){return{current:null}};pt.forwardRef=function(n){return{$$typeof:Hy,render:n}};pt.isValidElement=qp;pt.lazy=function(n){return{$$typeof:Wy,_payload:{_status:-1,_result:n},_init:$y}};pt.memo=function(n,e){return{$$typeof:Vy,type:n,compare:e===void 0?null:e}};pt.startTransition=function(n){var e=Kc.transition;Kc.transition={};try{n()}finally{Kc.transition=e}};pt.unstable_act=M_;pt.useCallback=function(n,e){return Kn.current.useCallback(n,e)};pt.useContext=function(n){return Kn.current.useContext(n)};pt.useDebugValue=function(){};pt.useDeferredValue=function(n){return Kn.current.useDeferredValue(n)};pt.useEffect=function(n,e){return Kn.current.useEffect(n,e)};pt.useId=function(){return Kn.current.useId()};pt.useImperativeHandle=function(n,e,t){return Kn.current.useImperativeHandle(n,e,t)};pt.useInsertionEffect=function(n,e){return Kn.current.useInsertionEffect(n,e)};pt.useLayoutEffect=function(n,e){return Kn.current.useLayoutEffect(n,e)};pt.useMemo=function(n,e){return Kn.current.useMemo(n,e)};pt.useReducer=function(n,e,t){return Kn.current.useReducer(n,e,t)};pt.useRef=function(n){return Kn.current.useRef(n)};pt.useState=function(n){return Kn.current.useState(n)};pt.useSyncExternalStore=function(n,e,t){return Kn.current.useSyncExternalStore(n,e,t)};pt.useTransition=function(){return Kn.current.useTransition()};pt.version="18.3.1";d_.exports=pt;var Ga=d_.exports;/**
 * @license React
 * react-jsx-runtime.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Zy=Ga,Jy=Symbol.for("react.element"),Qy=Symbol.for("react.fragment"),jy=Object.prototype.hasOwnProperty,eM=Zy.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,tM={key:!0,ref:!0,__self:!0,__source:!0};function S_(n,e,t){var i,r={},s=null,o=null;t!==void 0&&(s=""+t),e.key!==void 0&&(s=""+e.key),e.ref!==void 0&&(o=e.ref);for(i in e)jy.call(e,i)&&!tM.hasOwnProperty(i)&&(r[i]=e[i]);if(n&&n.defaultProps)for(i in e=n.defaultProps,e)r[i]===void 0&&(r[i]=e[i]);return{$$typeof:Jy,type:n,key:s,ref:o,props:r,_owner:eM.current}}nh.Fragment=Qy;nh.jsx=S_;nh.jsxs=S_;f_.exports=nh;var w_=f_.exports;const Zc={meshes:0,lit:0,unlit:0,custom:0,textured:0,relief:0,reflecting:0,lights:0,shadowLights:0,casters:0,environment:!1,fog:!1,post:!1},nM="arcade-sdk",iM="arcade-host",E_=2,Jf=/^[a-z][a-z0-9-]{1,23}$/,T_=4096;let Jc={phase:"title",score:0,progress:0,health:1,stats:{},tick:0,runSeconds:0,fps:0,triangles:0,drawCalls:0,shadows:!1,look:Zc,audioPeak:0,camera:[0,0,0],yaw:0,pitch:0,device:"keyboard"},A0=!1,Qf=new Set,jf="",ed=null,Va=!1,td=null,Na=!1,Qc="",Da=null;function bs(n){window.parent!==window&&window.parent.postMessage({ns:nM,v:E_,...n},"*")}window.addEventListener("message",n=>{if(window.parent===window||n.source!==window.parent)return;const e=n.data;!e||typeof e!="object"||e.ns!==iM||e.v!==E_||(e.type==="inventory"&&Array.isArray(e.owned)&&e.owned.length<=16?(Qf=new Set(e.owned.filter(t=>typeof t=="string"&&Jf.test(t))),typeof e.saved=="string"&&e.saved.length<=T_&&(jf=e.saved),Na=e.store===!0,Qc=typeof e.coin=="string"&&Jf.test(e.coin)?e.coin:"",Da==null||Da(),Da=null):e.type==="continue"&&Va&&ed?(Va=!1,ed()):e.type==="pause"&&td&&td())});function rM(n=600){return window.parent===window?Promise.resolve():new Promise(e=>{const t=window.setTimeout(e,n);Da=()=>{window.clearTimeout(t),e()},bs({type:"hello"})})}const Mn={ready(){A0||(A0=!0,bs({type:"ready"}))},gameplayStart(){Va=!1,bs({type:"gameplayStart"})},gameOver(n,e){Va=!e,bs({type:"gameOver",score:Number.isFinite(n)?Math.max(0,Math.floor(n)):0,won:!!e})},report(n){Jc=n},owns(n){return Qf.has(n)},setOwnedForPreview(n){Qf=new Set(n.filter(e=>Jf.test(e)))},onContinue(n){ed=n},onPause(n){td=n},hasStore(){return Na},hasContinue(){return Na&&Qc!==""},openStore(){Na&&bs({type:"store"})},offerContinue(){Na&&Qc&&Va&&bs({type:"store",item:Qc})},loadSaved(){return jf},save(n){n.length>T_||(jf=n,bs({type:"save",data:n}))}};Object.defineProperty(window,"__gameState",{value:()=>({...Jc,stats:{...Jc.stats},camera:[...Jc.camera]}),writable:!1,configurable:!1});var A_={exports:{}},gi={},b_={exports:{}},C_={};/**
 * @license React
 * scheduler.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */(function(n){function e(W,B){var $=W.length;W.push(B);e:for(;0<$;){var j=$-1>>>1,ge=W[j];if(0<r(ge,B))W[j]=B,W[$]=ge,$=j;else break e}}function t(W){return W.length===0?null:W[0]}function i(W){if(W.length===0)return null;var B=W[0],$=W.pop();if($!==B){W[0]=$;e:for(var j=0,ge=W.length,Ve=ge>>>1;j<Ve;){var X=2*(j+1)-1,te=W[X],Re=X+1,Ee=W[Re];if(0>r(te,$))Re<ge&&0>r(Ee,te)?(W[j]=Ee,W[Re]=$,j=Re):(W[j]=te,W[X]=$,j=X);else if(Re<ge&&0>r(Ee,$))W[j]=Ee,W[Re]=$,j=Re;else break e}}return B}function r(W,B){var $=W.sortIndex-B.sortIndex;return $!==0?$:W.id-B.id}if(typeof performance=="object"&&typeof performance.now=="function"){var s=performance;n.unstable_now=function(){return s.now()}}else{var o=Date,a=o.now();n.unstable_now=function(){return o.now()-a}}var l=[],c=[],u=1,h=null,f=3,p=!1,g=!1,M=!1,v=typeof setTimeout=="function"?setTimeout:null,d=typeof clearTimeout=="function"?clearTimeout:null,m=typeof setImmediate<"u"?setImmediate:null;typeof navigator<"u"&&navigator.scheduling!==void 0&&navigator.scheduling.isInputPending!==void 0&&navigator.scheduling.isInputPending.bind(navigator.scheduling);function _(W){for(var B=t(c);B!==null;){if(B.callback===null)i(c);else if(B.startTime<=W)i(c),B.sortIndex=B.expirationTime,e(l,B);else break;B=t(c)}}function x(W){if(M=!1,_(W),!g)if(t(l)!==null)g=!0,J(w);else{var B=t(c);B!==null&&G(x,B.startTime-W)}}function w(W,B){g=!1,M&&(M=!1,d(S),S=-1),p=!0;var $=f;try{for(_(B),h=t(l);h!==null&&(!(h.expirationTime>B)||W&&!I());){var j=h.callback;if(typeof j=="function"){h.callback=null,f=h.priorityLevel;var ge=j(h.expirationTime<=B);B=n.unstable_now(),typeof ge=="function"?h.callback=ge:h===t(l)&&i(l),_(B)}else i(l);h=t(l)}if(h!==null)var Ve=!0;else{var X=t(c);X!==null&&G(x,X.startTime-B),Ve=!1}return Ve}finally{h=null,f=$,p=!1}}var E=!1,y=null,S=-1,C=5,A=-1;function I(){return!(n.unstable_now()-A<C)}function O(){if(y!==null){var W=n.unstable_now();A=W;var B=!0;try{B=y(!0,W)}finally{B?H():(E=!1,y=null)}}else E=!1}var H;if(typeof m=="function")H=function(){m(O)};else if(typeof MessageChannel<"u"){var F=new MessageChannel,q=F.port2;F.port1.onmessage=O,H=function(){q.postMessage(null)}}else H=function(){v(O,0)};function J(W){y=W,E||(E=!0,H())}function G(W,B){S=v(function(){W(n.unstable_now())},B)}n.unstable_IdlePriority=5,n.unstable_ImmediatePriority=1,n.unstable_LowPriority=4,n.unstable_NormalPriority=3,n.unstable_Profiling=null,n.unstable_UserBlockingPriority=2,n.unstable_cancelCallback=function(W){W.callback=null},n.unstable_continueExecution=function(){g||p||(g=!0,J(w))},n.unstable_forceFrameRate=function(W){0>W||125<W?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):C=0<W?Math.floor(1e3/W):5},n.unstable_getCurrentPriorityLevel=function(){return f},n.unstable_getFirstCallbackNode=function(){return t(l)},n.unstable_next=function(W){switch(f){case 1:case 2:case 3:var B=3;break;default:B=f}var $=f;f=B;try{return W()}finally{f=$}},n.unstable_pauseExecution=function(){},n.unstable_requestPaint=function(){},n.unstable_runWithPriority=function(W,B){switch(W){case 1:case 2:case 3:case 4:case 5:break;default:W=3}var $=f;f=W;try{return B()}finally{f=$}},n.unstable_scheduleCallback=function(W,B,$){var j=n.unstable_now();switch(typeof $=="object"&&$!==null?($=$.delay,$=typeof $=="number"&&0<$?j+$:j):$=j,W){case 1:var ge=-1;break;case 2:ge=250;break;case 5:ge=1073741823;break;case 4:ge=1e4;break;default:ge=5e3}return ge=$+ge,W={id:u++,callback:B,priorityLevel:W,startTime:$,expirationTime:ge,sortIndex:-1},$>j?(W.sortIndex=$,e(c,W),t(l)===null&&W===t(c)&&(M?(d(S),S=-1):M=!0,G(x,$-j))):(W.sortIndex=ge,e(l,W),g||p||(g=!0,J(w))),W},n.unstable_shouldYield=I,n.unstable_wrapCallback=function(W){var B=f;return function(){var $=f;f=B;try{return W.apply(this,arguments)}finally{f=$}}}})(C_);b_.exports=C_;var sM=b_.exports;/**
 * @license React
 * react-dom.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var oM=Ga,pi=sM;function be(n){for(var e="https://reactjs.org/docs/error-decoder.html?invariant="+n,t=1;t<arguments.length;t++)e+="&args[]="+encodeURIComponent(arguments[t]);return"Minified React error #"+n+"; visit "+e+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}var R_=new Set,sl={};function qs(n,e){Wo(n,e),Wo(n+"Capture",e)}function Wo(n,e){for(sl[n]=e,n=0;n<e.length;n++)R_.add(e[n])}var wr=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),nd=Object.prototype.hasOwnProperty,aM=/^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/,b0={},C0={};function lM(n){return nd.call(C0,n)?!0:nd.call(b0,n)?!1:aM.test(n)?C0[n]=!0:(b0[n]=!0,!1)}function cM(n,e,t,i){if(t!==null&&t.type===0)return!1;switch(typeof e){case"function":case"symbol":return!0;case"boolean":return i?!1:t!==null?!t.acceptsBooleans:(n=n.toLowerCase().slice(0,5),n!=="data-"&&n!=="aria-");default:return!1}}function uM(n,e,t,i){if(e===null||typeof e>"u"||cM(n,e,t,i))return!0;if(i)return!1;if(t!==null)switch(t.type){case 3:return!e;case 4:return e===!1;case 5:return isNaN(e);case 6:return isNaN(e)||1>e}return!1}function Zn(n,e,t,i,r,s,o){this.acceptsBooleans=e===2||e===3||e===4,this.attributeName=i,this.attributeNamespace=r,this.mustUseProperty=t,this.propertyName=n,this.type=e,this.sanitizeURL=s,this.removeEmptyString=o}var _n={};"children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(n){_n[n]=new Zn(n,0,!1,n,null,!1,!1)});[["acceptCharset","accept-charset"],["className","class"],["htmlFor","for"],["httpEquiv","http-equiv"]].forEach(function(n){var e=n[0];_n[e]=new Zn(e,1,!1,n[1],null,!1,!1)});["contentEditable","draggable","spellCheck","value"].forEach(function(n){_n[n]=new Zn(n,2,!1,n.toLowerCase(),null,!1,!1)});["autoReverse","externalResourcesRequired","focusable","preserveAlpha"].forEach(function(n){_n[n]=new Zn(n,2,!1,n,null,!1,!1)});"allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(n){_n[n]=new Zn(n,3,!1,n.toLowerCase(),null,!1,!1)});["checked","multiple","muted","selected"].forEach(function(n){_n[n]=new Zn(n,3,!0,n,null,!1,!1)});["capture","download"].forEach(function(n){_n[n]=new Zn(n,4,!1,n,null,!1,!1)});["cols","rows","size","span"].forEach(function(n){_n[n]=new Zn(n,6,!1,n,null,!1,!1)});["rowSpan","start"].forEach(function(n){_n[n]=new Zn(n,5,!1,n.toLowerCase(),null,!1,!1)});var $p=/[\-:]([a-z])/g;function Kp(n){return n[1].toUpperCase()}"accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(n){var e=n.replace($p,Kp);_n[e]=new Zn(e,1,!1,n,null,!1,!1)});"xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(n){var e=n.replace($p,Kp);_n[e]=new Zn(e,1,!1,n,"http://www.w3.org/1999/xlink",!1,!1)});["xml:base","xml:lang","xml:space"].forEach(function(n){var e=n.replace($p,Kp);_n[e]=new Zn(e,1,!1,n,"http://www.w3.org/XML/1998/namespace",!1,!1)});["tabIndex","crossOrigin"].forEach(function(n){_n[n]=new Zn(n,1,!1,n.toLowerCase(),null,!1,!1)});_n.xlinkHref=new Zn("xlinkHref",1,!1,"xlink:href","http://www.w3.org/1999/xlink",!0,!1);["src","href","action","formAction"].forEach(function(n){_n[n]=new Zn(n,1,!1,n.toLowerCase(),null,!0,!0)});function Zp(n,e,t,i){var r=_n.hasOwnProperty(e)?_n[e]:null;(r!==null?r.type!==0:i||!(2<e.length)||e[0]!=="o"&&e[0]!=="O"||e[1]!=="n"&&e[1]!=="N")&&(uM(e,t,r,i)&&(t=null),i||r===null?lM(e)&&(t===null?n.removeAttribute(e):n.setAttribute(e,""+t)):r.mustUseProperty?n[r.propertyName]=t===null?r.type===3?!1:"":t:(e=r.attributeName,i=r.attributeNamespace,t===null?n.removeAttribute(e):(r=r.type,t=r===3||r===4&&t===!0?"":""+t,i?n.setAttributeNS(i,e,t):n.setAttribute(e,t))))}var br=oM.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED,Kl=Symbol.for("react.element"),Eo=Symbol.for("react.portal"),To=Symbol.for("react.fragment"),Jp=Symbol.for("react.strict_mode"),id=Symbol.for("react.profiler"),P_=Symbol.for("react.provider"),L_=Symbol.for("react.context"),Qp=Symbol.for("react.forward_ref"),rd=Symbol.for("react.suspense"),sd=Symbol.for("react.suspense_list"),jp=Symbol.for("react.memo"),zr=Symbol.for("react.lazy"),I_=Symbol.for("react.offscreen"),R0=Symbol.iterator;function da(n){return n===null||typeof n!="object"?null:(n=R0&&n[R0]||n["@@iterator"],typeof n=="function"?n:null)}var qt=Object.assign,Dh;function Ua(n){if(Dh===void 0)try{throw Error()}catch(t){var e=t.stack.trim().match(/\n( *(at )?)/);Dh=e&&e[1]||""}return`
`+Dh+n}var Uh=!1;function Fh(n,e){if(!n||Uh)return"";Uh=!0;var t=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{if(e)if(e=function(){throw Error()},Object.defineProperty(e.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(e,[])}catch(c){var i=c}Reflect.construct(n,[],e)}else{try{e.call()}catch(c){i=c}n.call(e.prototype)}else{try{throw Error()}catch(c){i=c}n()}}catch(c){if(c&&i&&typeof c.stack=="string"){for(var r=c.stack.split(`
`),s=i.stack.split(`
`),o=r.length-1,a=s.length-1;1<=o&&0<=a&&r[o]!==s[a];)a--;for(;1<=o&&0<=a;o--,a--)if(r[o]!==s[a]){if(o!==1||a!==1)do if(o--,a--,0>a||r[o]!==s[a]){var l=`
`+r[o].replace(" at new "," at ");return n.displayName&&l.includes("<anonymous>")&&(l=l.replace("<anonymous>",n.displayName)),l}while(1<=o&&0<=a);break}}}finally{Uh=!1,Error.prepareStackTrace=t}return(n=n?n.displayName||n.name:"")?Ua(n):""}function hM(n){switch(n.tag){case 5:return Ua(n.type);case 16:return Ua("Lazy");case 13:return Ua("Suspense");case 19:return Ua("SuspenseList");case 0:case 2:case 15:return n=Fh(n.type,!1),n;case 11:return n=Fh(n.type.render,!1),n;case 1:return n=Fh(n.type,!0),n;default:return""}}function od(n){if(n==null)return null;if(typeof n=="function")return n.displayName||n.name||null;if(typeof n=="string")return n;switch(n){case To:return"Fragment";case Eo:return"Portal";case id:return"Profiler";case Jp:return"StrictMode";case rd:return"Suspense";case sd:return"SuspenseList"}if(typeof n=="object")switch(n.$$typeof){case L_:return(n.displayName||"Context")+".Consumer";case P_:return(n._context.displayName||"Context")+".Provider";case Qp:var e=n.render;return n=n.displayName,n||(n=e.displayName||e.name||"",n=n!==""?"ForwardRef("+n+")":"ForwardRef"),n;case jp:return e=n.displayName||null,e!==null?e:od(n.type)||"Memo";case zr:e=n._payload,n=n._init;try{return od(n(e))}catch{}}return null}function fM(n){var e=n.type;switch(n.tag){case 24:return"Cache";case 9:return(e.displayName||"Context")+".Consumer";case 10:return(e._context.displayName||"Context")+".Provider";case 18:return"DehydratedFragment";case 11:return n=e.render,n=n.displayName||n.name||"",e.displayName||(n!==""?"ForwardRef("+n+")":"ForwardRef");case 7:return"Fragment";case 5:return e;case 4:return"Portal";case 3:return"Root";case 6:return"Text";case 16:return od(e);case 8:return e===Jp?"StrictMode":"Mode";case 22:return"Offscreen";case 12:return"Profiler";case 21:return"Scope";case 13:return"Suspense";case 19:return"SuspenseList";case 25:return"TracingMarker";case 1:case 0:case 17:case 2:case 14:case 15:if(typeof e=="function")return e.displayName||e.name||null;if(typeof e=="string")return e}return null}function ss(n){switch(typeof n){case"boolean":case"number":case"string":case"undefined":return n;case"object":return n;default:return""}}function N_(n){var e=n.type;return(n=n.nodeName)&&n.toLowerCase()==="input"&&(e==="checkbox"||e==="radio")}function dM(n){var e=N_(n)?"checked":"value",t=Object.getOwnPropertyDescriptor(n.constructor.prototype,e),i=""+n[e];if(!n.hasOwnProperty(e)&&typeof t<"u"&&typeof t.get=="function"&&typeof t.set=="function"){var r=t.get,s=t.set;return Object.defineProperty(n,e,{configurable:!0,get:function(){return r.call(this)},set:function(o){i=""+o,s.call(this,o)}}),Object.defineProperty(n,e,{enumerable:t.enumerable}),{getValue:function(){return i},setValue:function(o){i=""+o},stopTracking:function(){n._valueTracker=null,delete n[e]}}}}function Zl(n){n._valueTracker||(n._valueTracker=dM(n))}function D_(n){if(!n)return!1;var e=n._valueTracker;if(!e)return!0;var t=e.getValue(),i="";return n&&(i=N_(n)?n.checked?"true":"false":n.value),n=i,n!==t?(e.setValue(n),!0):!1}function _u(n){if(n=n||(typeof document<"u"?document:void 0),typeof n>"u")return null;try{return n.activeElement||n.body}catch{return n.body}}function ad(n,e){var t=e.checked;return qt({},e,{defaultChecked:void 0,defaultValue:void 0,value:void 0,checked:t??n._wrapperState.initialChecked})}function P0(n,e){var t=e.defaultValue==null?"":e.defaultValue,i=e.checked!=null?e.checked:e.defaultChecked;t=ss(e.value!=null?e.value:t),n._wrapperState={initialChecked:i,initialValue:t,controlled:e.type==="checkbox"||e.type==="radio"?e.checked!=null:e.value!=null}}function U_(n,e){e=e.checked,e!=null&&Zp(n,"checked",e,!1)}function ld(n,e){U_(n,e);var t=ss(e.value),i=e.type;if(t!=null)i==="number"?(t===0&&n.value===""||n.value!=t)&&(n.value=""+t):n.value!==""+t&&(n.value=""+t);else if(i==="submit"||i==="reset"){n.removeAttribute("value");return}e.hasOwnProperty("value")?cd(n,e.type,t):e.hasOwnProperty("defaultValue")&&cd(n,e.type,ss(e.defaultValue)),e.checked==null&&e.defaultChecked!=null&&(n.defaultChecked=!!e.defaultChecked)}function L0(n,e,t){if(e.hasOwnProperty("value")||e.hasOwnProperty("defaultValue")){var i=e.type;if(!(i!=="submit"&&i!=="reset"||e.value!==void 0&&e.value!==null))return;e=""+n._wrapperState.initialValue,t||e===n.value||(n.value=e),n.defaultValue=e}t=n.name,t!==""&&(n.name=""),n.defaultChecked=!!n._wrapperState.initialChecked,t!==""&&(n.name=t)}function cd(n,e,t){(e!=="number"||_u(n.ownerDocument)!==n)&&(t==null?n.defaultValue=""+n._wrapperState.initialValue:n.defaultValue!==""+t&&(n.defaultValue=""+t))}var Fa=Array.isArray;function Oo(n,e,t,i){if(n=n.options,e){e={};for(var r=0;r<t.length;r++)e["$"+t[r]]=!0;for(t=0;t<n.length;t++)r=e.hasOwnProperty("$"+n[t].value),n[t].selected!==r&&(n[t].selected=r),r&&i&&(n[t].defaultSelected=!0)}else{for(t=""+ss(t),e=null,r=0;r<n.length;r++){if(n[r].value===t){n[r].selected=!0,i&&(n[r].defaultSelected=!0);return}e!==null||n[r].disabled||(e=n[r])}e!==null&&(e.selected=!0)}}function ud(n,e){if(e.dangerouslySetInnerHTML!=null)throw Error(be(91));return qt({},e,{value:void 0,defaultValue:void 0,children:""+n._wrapperState.initialValue})}function I0(n,e){var t=e.value;if(t==null){if(t=e.children,e=e.defaultValue,t!=null){if(e!=null)throw Error(be(92));if(Fa(t)){if(1<t.length)throw Error(be(93));t=t[0]}e=t}e==null&&(e=""),t=e}n._wrapperState={initialValue:ss(t)}}function F_(n,e){var t=ss(e.value),i=ss(e.defaultValue);t!=null&&(t=""+t,t!==n.value&&(n.value=t),e.defaultValue==null&&n.defaultValue!==t&&(n.defaultValue=t)),i!=null&&(n.defaultValue=""+i)}function N0(n){var e=n.textContent;e===n._wrapperState.initialValue&&e!==""&&e!==null&&(n.value=e)}function O_(n){switch(n){case"svg":return"http://www.w3.org/2000/svg";case"math":return"http://www.w3.org/1998/Math/MathML";default:return"http://www.w3.org/1999/xhtml"}}function hd(n,e){return n==null||n==="http://www.w3.org/1999/xhtml"?O_(e):n==="http://www.w3.org/2000/svg"&&e==="foreignObject"?"http://www.w3.org/1999/xhtml":n}var Jl,k_=function(n){return typeof MSApp<"u"&&MSApp.execUnsafeLocalFunction?function(e,t,i,r){MSApp.execUnsafeLocalFunction(function(){return n(e,t,i,r)})}:n}(function(n,e){if(n.namespaceURI!=="http://www.w3.org/2000/svg"||"innerHTML"in n)n.innerHTML=e;else{for(Jl=Jl||document.createElement("div"),Jl.innerHTML="<svg>"+e.valueOf().toString()+"</svg>",e=Jl.firstChild;n.firstChild;)n.removeChild(n.firstChild);for(;e.firstChild;)n.appendChild(e.firstChild)}});function ol(n,e){if(e){var t=n.firstChild;if(t&&t===n.lastChild&&t.nodeType===3){t.nodeValue=e;return}}n.textContent=e}var Wa={animationIterationCount:!0,aspectRatio:!0,borderImageOutset:!0,borderImageSlice:!0,borderImageWidth:!0,boxFlex:!0,boxFlexGroup:!0,boxOrdinalGroup:!0,columnCount:!0,columns:!0,flex:!0,flexGrow:!0,flexPositive:!0,flexShrink:!0,flexNegative:!0,flexOrder:!0,gridArea:!0,gridRow:!0,gridRowEnd:!0,gridRowSpan:!0,gridRowStart:!0,gridColumn:!0,gridColumnEnd:!0,gridColumnSpan:!0,gridColumnStart:!0,fontWeight:!0,lineClamp:!0,lineHeight:!0,opacity:!0,order:!0,orphans:!0,tabSize:!0,widows:!0,zIndex:!0,zoom:!0,fillOpacity:!0,floodOpacity:!0,stopOpacity:!0,strokeDasharray:!0,strokeDashoffset:!0,strokeMiterlimit:!0,strokeOpacity:!0,strokeWidth:!0},pM=["Webkit","ms","Moz","O"];Object.keys(Wa).forEach(function(n){pM.forEach(function(e){e=e+n.charAt(0).toUpperCase()+n.substring(1),Wa[e]=Wa[n]})});function z_(n,e,t){return e==null||typeof e=="boolean"||e===""?"":t||typeof e!="number"||e===0||Wa.hasOwnProperty(n)&&Wa[n]?(""+e).trim():e+"px"}function B_(n,e){n=n.style;for(var t in e)if(e.hasOwnProperty(t)){var i=t.indexOf("--")===0,r=z_(t,e[t],i);t==="float"&&(t="cssFloat"),i?n.setProperty(t,r):n[t]=r}}var mM=qt({menuitem:!0},{area:!0,base:!0,br:!0,col:!0,embed:!0,hr:!0,img:!0,input:!0,keygen:!0,link:!0,meta:!0,param:!0,source:!0,track:!0,wbr:!0});function fd(n,e){if(e){if(mM[n]&&(e.children!=null||e.dangerouslySetInnerHTML!=null))throw Error(be(137,n));if(e.dangerouslySetInnerHTML!=null){if(e.children!=null)throw Error(be(60));if(typeof e.dangerouslySetInnerHTML!="object"||!("__html"in e.dangerouslySetInnerHTML))throw Error(be(61))}if(e.style!=null&&typeof e.style!="object")throw Error(be(62))}}function dd(n,e){if(n.indexOf("-")===-1)return typeof e.is=="string";switch(n){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var pd=null;function em(n){return n=n.target||n.srcElement||window,n.correspondingUseElement&&(n=n.correspondingUseElement),n.nodeType===3?n.parentNode:n}var md=null,ko=null,zo=null;function D0(n){if(n=Bl(n)){if(typeof md!="function")throw Error(be(280));var e=n.stateNode;e&&(e=ah(e),md(n.stateNode,n.type,e))}}function H_(n){ko?zo?zo.push(n):zo=[n]:ko=n}function G_(){if(ko){var n=ko,e=zo;if(zo=ko=null,D0(n),e)for(n=0;n<e.length;n++)D0(e[n])}}function V_(n,e){return n(e)}function W_(){}var Oh=!1;function X_(n,e,t){if(Oh)return n(e,t);Oh=!0;try{return V_(n,e,t)}finally{Oh=!1,(ko!==null||zo!==null)&&(W_(),G_())}}function al(n,e){var t=n.stateNode;if(t===null)return null;var i=ah(t);if(i===null)return null;t=i[e];e:switch(e){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(i=!i.disabled)||(n=n.type,i=!(n==="button"||n==="input"||n==="select"||n==="textarea")),n=!i;break e;default:n=!1}if(n)return null;if(t&&typeof t!="function")throw Error(be(231,e,typeof t));return t}var gd=!1;if(wr)try{var pa={};Object.defineProperty(pa,"passive",{get:function(){gd=!0}}),window.addEventListener("test",pa,pa),window.removeEventListener("test",pa,pa)}catch{gd=!1}function gM(n,e,t,i,r,s,o,a,l){var c=Array.prototype.slice.call(arguments,3);try{e.apply(t,c)}catch(u){this.onError(u)}}var Xa=!1,xu=null,yu=!1,vd=null,vM={onError:function(n){Xa=!0,xu=n}};function _M(n,e,t,i,r,s,o,a,l){Xa=!1,xu=null,gM.apply(vM,arguments)}function xM(n,e,t,i,r,s,o,a,l){if(_M.apply(this,arguments),Xa){if(Xa){var c=xu;Xa=!1,xu=null}else throw Error(be(198));yu||(yu=!0,vd=c)}}function $s(n){var e=n,t=n;if(n.alternate)for(;e.return;)e=e.return;else{n=e;do e=n,e.flags&4098&&(t=e.return),n=e.return;while(n)}return e.tag===3?t:null}function Y_(n){if(n.tag===13){var e=n.memoizedState;if(e===null&&(n=n.alternate,n!==null&&(e=n.memoizedState)),e!==null)return e.dehydrated}return null}function U0(n){if($s(n)!==n)throw Error(be(188))}function yM(n){var e=n.alternate;if(!e){if(e=$s(n),e===null)throw Error(be(188));return e!==n?null:n}for(var t=n,i=e;;){var r=t.return;if(r===null)break;var s=r.alternate;if(s===null){if(i=r.return,i!==null){t=i;continue}break}if(r.child===s.child){for(s=r.child;s;){if(s===t)return U0(r),n;if(s===i)return U0(r),e;s=s.sibling}throw Error(be(188))}if(t.return!==i.return)t=r,i=s;else{for(var o=!1,a=r.child;a;){if(a===t){o=!0,t=r,i=s;break}if(a===i){o=!0,i=r,t=s;break}a=a.sibling}if(!o){for(a=s.child;a;){if(a===t){o=!0,t=s,i=r;break}if(a===i){o=!0,i=s,t=r;break}a=a.sibling}if(!o)throw Error(be(189))}}if(t.alternate!==i)throw Error(be(190))}if(t.tag!==3)throw Error(be(188));return t.stateNode.current===t?n:e}function q_(n){return n=yM(n),n!==null?$_(n):null}function $_(n){if(n.tag===5||n.tag===6)return n;for(n=n.child;n!==null;){var e=$_(n);if(e!==null)return e;n=n.sibling}return null}var K_=pi.unstable_scheduleCallback,F0=pi.unstable_cancelCallback,MM=pi.unstable_shouldYield,SM=pi.unstable_requestPaint,Qt=pi.unstable_now,wM=pi.unstable_getCurrentPriorityLevel,tm=pi.unstable_ImmediatePriority,Z_=pi.unstable_UserBlockingPriority,Mu=pi.unstable_NormalPriority,EM=pi.unstable_LowPriority,J_=pi.unstable_IdlePriority,ih=null,ir=null;function TM(n){if(ir&&typeof ir.onCommitFiberRoot=="function")try{ir.onCommitFiberRoot(ih,n,void 0,(n.current.flags&128)===128)}catch{}}var Xi=Math.clz32?Math.clz32:CM,AM=Math.log,bM=Math.LN2;function CM(n){return n>>>=0,n===0?32:31-(AM(n)/bM|0)|0}var Ql=64,jl=4194304;function Oa(n){switch(n&-n){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return n&4194240;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return n&130023424;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 1073741824;default:return n}}function Su(n,e){var t=n.pendingLanes;if(t===0)return 0;var i=0,r=n.suspendedLanes,s=n.pingedLanes,o=t&268435455;if(o!==0){var a=o&~r;a!==0?i=Oa(a):(s&=o,s!==0&&(i=Oa(s)))}else o=t&~r,o!==0?i=Oa(o):s!==0&&(i=Oa(s));if(i===0)return 0;if(e!==0&&e!==i&&!(e&r)&&(r=i&-i,s=e&-e,r>=s||r===16&&(s&4194240)!==0))return e;if(i&4&&(i|=t&16),e=n.entangledLanes,e!==0)for(n=n.entanglements,e&=i;0<e;)t=31-Xi(e),r=1<<t,i|=n[t],e&=~r;return i}function RM(n,e){switch(n){case 1:case 2:case 4:return e+250;case 8:case 16:case 32:case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return e+5e3;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return-1;case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function PM(n,e){for(var t=n.suspendedLanes,i=n.pingedLanes,r=n.expirationTimes,s=n.pendingLanes;0<s;){var o=31-Xi(s),a=1<<o,l=r[o];l===-1?(!(a&t)||a&i)&&(r[o]=RM(a,e)):l<=e&&(n.expiredLanes|=a),s&=~a}}function _d(n){return n=n.pendingLanes&-1073741825,n!==0?n:n&1073741824?1073741824:0}function Q_(){var n=Ql;return Ql<<=1,!(Ql&4194240)&&(Ql=64),n}function kh(n){for(var e=[],t=0;31>t;t++)e.push(n);return e}function kl(n,e,t){n.pendingLanes|=e,e!==536870912&&(n.suspendedLanes=0,n.pingedLanes=0),n=n.eventTimes,e=31-Xi(e),n[e]=t}function LM(n,e){var t=n.pendingLanes&~e;n.pendingLanes=e,n.suspendedLanes=0,n.pingedLanes=0,n.expiredLanes&=e,n.mutableReadLanes&=e,n.entangledLanes&=e,e=n.entanglements;var i=n.eventTimes;for(n=n.expirationTimes;0<t;){var r=31-Xi(t),s=1<<r;e[r]=0,i[r]=-1,n[r]=-1,t&=~s}}function nm(n,e){var t=n.entangledLanes|=e;for(n=n.entanglements;t;){var i=31-Xi(t),r=1<<i;r&e|n[i]&e&&(n[i]|=e),t&=~r}}var Ct=0;function j_(n){return n&=-n,1<n?4<n?n&268435455?16:536870912:4:1}var ex,im,tx,nx,ix,xd=!1,ec=[],Zr=null,Jr=null,Qr=null,ll=new Map,cl=new Map,Wr=[],IM="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");function O0(n,e){switch(n){case"focusin":case"focusout":Zr=null;break;case"dragenter":case"dragleave":Jr=null;break;case"mouseover":case"mouseout":Qr=null;break;case"pointerover":case"pointerout":ll.delete(e.pointerId);break;case"gotpointercapture":case"lostpointercapture":cl.delete(e.pointerId)}}function ma(n,e,t,i,r,s){return n===null||n.nativeEvent!==s?(n={blockedOn:e,domEventName:t,eventSystemFlags:i,nativeEvent:s,targetContainers:[r]},e!==null&&(e=Bl(e),e!==null&&im(e)),n):(n.eventSystemFlags|=i,e=n.targetContainers,r!==null&&e.indexOf(r)===-1&&e.push(r),n)}function NM(n,e,t,i,r){switch(e){case"focusin":return Zr=ma(Zr,n,e,t,i,r),!0;case"dragenter":return Jr=ma(Jr,n,e,t,i,r),!0;case"mouseover":return Qr=ma(Qr,n,e,t,i,r),!0;case"pointerover":var s=r.pointerId;return ll.set(s,ma(ll.get(s)||null,n,e,t,i,r)),!0;case"gotpointercapture":return s=r.pointerId,cl.set(s,ma(cl.get(s)||null,n,e,t,i,r)),!0}return!1}function rx(n){var e=Ps(n.target);if(e!==null){var t=$s(e);if(t!==null){if(e=t.tag,e===13){if(e=Y_(t),e!==null){n.blockedOn=e,ix(n.priority,function(){tx(t)});return}}else if(e===3&&t.stateNode.current.memoizedState.isDehydrated){n.blockedOn=t.tag===3?t.stateNode.containerInfo:null;return}}}n.blockedOn=null}function jc(n){if(n.blockedOn!==null)return!1;for(var e=n.targetContainers;0<e.length;){var t=yd(n.domEventName,n.eventSystemFlags,e[0],n.nativeEvent);if(t===null){t=n.nativeEvent;var i=new t.constructor(t.type,t);pd=i,t.target.dispatchEvent(i),pd=null}else return e=Bl(t),e!==null&&im(e),n.blockedOn=t,!1;e.shift()}return!0}function k0(n,e,t){jc(n)&&t.delete(e)}function DM(){xd=!1,Zr!==null&&jc(Zr)&&(Zr=null),Jr!==null&&jc(Jr)&&(Jr=null),Qr!==null&&jc(Qr)&&(Qr=null),ll.forEach(k0),cl.forEach(k0)}function ga(n,e){n.blockedOn===e&&(n.blockedOn=null,xd||(xd=!0,pi.unstable_scheduleCallback(pi.unstable_NormalPriority,DM)))}function ul(n){function e(r){return ga(r,n)}if(0<ec.length){ga(ec[0],n);for(var t=1;t<ec.length;t++){var i=ec[t];i.blockedOn===n&&(i.blockedOn=null)}}for(Zr!==null&&ga(Zr,n),Jr!==null&&ga(Jr,n),Qr!==null&&ga(Qr,n),ll.forEach(e),cl.forEach(e),t=0;t<Wr.length;t++)i=Wr[t],i.blockedOn===n&&(i.blockedOn=null);for(;0<Wr.length&&(t=Wr[0],t.blockedOn===null);)rx(t),t.blockedOn===null&&Wr.shift()}var Bo=br.ReactCurrentBatchConfig,wu=!0;function UM(n,e,t,i){var r=Ct,s=Bo.transition;Bo.transition=null;try{Ct=1,rm(n,e,t,i)}finally{Ct=r,Bo.transition=s}}function FM(n,e,t,i){var r=Ct,s=Bo.transition;Bo.transition=null;try{Ct=4,rm(n,e,t,i)}finally{Ct=r,Bo.transition=s}}function rm(n,e,t,i){if(wu){var r=yd(n,e,t,i);if(r===null)$h(n,e,i,Eu,t),O0(n,i);else if(NM(r,n,e,t,i))i.stopPropagation();else if(O0(n,i),e&4&&-1<IM.indexOf(n)){for(;r!==null;){var s=Bl(r);if(s!==null&&ex(s),s=yd(n,e,t,i),s===null&&$h(n,e,i,Eu,t),s===r)break;r=s}r!==null&&i.stopPropagation()}else $h(n,e,i,null,t)}}var Eu=null;function yd(n,e,t,i){if(Eu=null,n=em(i),n=Ps(n),n!==null)if(e=$s(n),e===null)n=null;else if(t=e.tag,t===13){if(n=Y_(e),n!==null)return n;n=null}else if(t===3){if(e.stateNode.current.memoizedState.isDehydrated)return e.tag===3?e.stateNode.containerInfo:null;n=null}else e!==n&&(n=null);return Eu=n,null}function sx(n){switch(n){case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 1;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"toggle":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 4;case"message":switch(wM()){case tm:return 1;case Z_:return 4;case Mu:case EM:return 16;case J_:return 536870912;default:return 16}default:return 16}}var Yr=null,sm=null,eu=null;function ox(){if(eu)return eu;var n,e=sm,t=e.length,i,r="value"in Yr?Yr.value:Yr.textContent,s=r.length;for(n=0;n<t&&e[n]===r[n];n++);var o=t-n;for(i=1;i<=o&&e[t-i]===r[s-i];i++);return eu=r.slice(n,1<i?1-i:void 0)}function tu(n){var e=n.keyCode;return"charCode"in n?(n=n.charCode,n===0&&e===13&&(n=13)):n=e,n===10&&(n=13),32<=n||n===13?n:0}function tc(){return!0}function z0(){return!1}function vi(n){function e(t,i,r,s,o){this._reactName=t,this._targetInst=r,this.type=i,this.nativeEvent=s,this.target=o,this.currentTarget=null;for(var a in n)n.hasOwnProperty(a)&&(t=n[a],this[a]=t?t(s):s[a]);return this.isDefaultPrevented=(s.defaultPrevented!=null?s.defaultPrevented:s.returnValue===!1)?tc:z0,this.isPropagationStopped=z0,this}return qt(e.prototype,{preventDefault:function(){this.defaultPrevented=!0;var t=this.nativeEvent;t&&(t.preventDefault?t.preventDefault():typeof t.returnValue!="unknown"&&(t.returnValue=!1),this.isDefaultPrevented=tc)},stopPropagation:function(){var t=this.nativeEvent;t&&(t.stopPropagation?t.stopPropagation():typeof t.cancelBubble!="unknown"&&(t.cancelBubble=!0),this.isPropagationStopped=tc)},persist:function(){},isPersistent:tc}),e}var aa={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(n){return n.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},om=vi(aa),zl=qt({},aa,{view:0,detail:0}),OM=vi(zl),zh,Bh,va,rh=qt({},zl,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:am,button:0,buttons:0,relatedTarget:function(n){return n.relatedTarget===void 0?n.fromElement===n.srcElement?n.toElement:n.fromElement:n.relatedTarget},movementX:function(n){return"movementX"in n?n.movementX:(n!==va&&(va&&n.type==="mousemove"?(zh=n.screenX-va.screenX,Bh=n.screenY-va.screenY):Bh=zh=0,va=n),zh)},movementY:function(n){return"movementY"in n?n.movementY:Bh}}),B0=vi(rh),kM=qt({},rh,{dataTransfer:0}),zM=vi(kM),BM=qt({},zl,{relatedTarget:0}),Hh=vi(BM),HM=qt({},aa,{animationName:0,elapsedTime:0,pseudoElement:0}),GM=vi(HM),VM=qt({},aa,{clipboardData:function(n){return"clipboardData"in n?n.clipboardData:window.clipboardData}}),WM=vi(VM),XM=qt({},aa,{data:0}),H0=vi(XM),YM={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},qM={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},$M={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function KM(n){var e=this.nativeEvent;return e.getModifierState?e.getModifierState(n):(n=$M[n])?!!e[n]:!1}function am(){return KM}var ZM=qt({},zl,{key:function(n){if(n.key){var e=YM[n.key]||n.key;if(e!=="Unidentified")return e}return n.type==="keypress"?(n=tu(n),n===13?"Enter":String.fromCharCode(n)):n.type==="keydown"||n.type==="keyup"?qM[n.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:am,charCode:function(n){return n.type==="keypress"?tu(n):0},keyCode:function(n){return n.type==="keydown"||n.type==="keyup"?n.keyCode:0},which:function(n){return n.type==="keypress"?tu(n):n.type==="keydown"||n.type==="keyup"?n.keyCode:0}}),JM=vi(ZM),QM=qt({},rh,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),G0=vi(QM),jM=qt({},zl,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:am}),eS=vi(jM),tS=qt({},aa,{propertyName:0,elapsedTime:0,pseudoElement:0}),nS=vi(tS),iS=qt({},rh,{deltaX:function(n){return"deltaX"in n?n.deltaX:"wheelDeltaX"in n?-n.wheelDeltaX:0},deltaY:function(n){return"deltaY"in n?n.deltaY:"wheelDeltaY"in n?-n.wheelDeltaY:"wheelDelta"in n?-n.wheelDelta:0},deltaZ:0,deltaMode:0}),rS=vi(iS),sS=[9,13,27,32],lm=wr&&"CompositionEvent"in window,Ya=null;wr&&"documentMode"in document&&(Ya=document.documentMode);var oS=wr&&"TextEvent"in window&&!Ya,ax=wr&&(!lm||Ya&&8<Ya&&11>=Ya),V0=" ",W0=!1;function lx(n,e){switch(n){case"keyup":return sS.indexOf(e.keyCode)!==-1;case"keydown":return e.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function cx(n){return n=n.detail,typeof n=="object"&&"data"in n?n.data:null}var Ao=!1;function aS(n,e){switch(n){case"compositionend":return cx(e);case"keypress":return e.which!==32?null:(W0=!0,V0);case"textInput":return n=e.data,n===V0&&W0?null:n;default:return null}}function lS(n,e){if(Ao)return n==="compositionend"||!lm&&lx(n,e)?(n=ox(),eu=sm=Yr=null,Ao=!1,n):null;switch(n){case"paste":return null;case"keypress":if(!(e.ctrlKey||e.altKey||e.metaKey)||e.ctrlKey&&e.altKey){if(e.char&&1<e.char.length)return e.char;if(e.which)return String.fromCharCode(e.which)}return null;case"compositionend":return ax&&e.locale!=="ko"?null:e.data;default:return null}}var cS={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function X0(n){var e=n&&n.nodeName&&n.nodeName.toLowerCase();return e==="input"?!!cS[n.type]:e==="textarea"}function ux(n,e,t,i){H_(i),e=Tu(e,"onChange"),0<e.length&&(t=new om("onChange","change",null,t,i),n.push({event:t,listeners:e}))}var qa=null,hl=null;function uS(n){Mx(n,0)}function sh(n){var e=Ro(n);if(D_(e))return n}function hS(n,e){if(n==="change")return e}var hx=!1;if(wr){var Gh;if(wr){var Vh="oninput"in document;if(!Vh){var Y0=document.createElement("div");Y0.setAttribute("oninput","return;"),Vh=typeof Y0.oninput=="function"}Gh=Vh}else Gh=!1;hx=Gh&&(!document.documentMode||9<document.documentMode)}function q0(){qa&&(qa.detachEvent("onpropertychange",fx),hl=qa=null)}function fx(n){if(n.propertyName==="value"&&sh(hl)){var e=[];ux(e,hl,n,em(n)),X_(uS,e)}}function fS(n,e,t){n==="focusin"?(q0(),qa=e,hl=t,qa.attachEvent("onpropertychange",fx)):n==="focusout"&&q0()}function dS(n){if(n==="selectionchange"||n==="keyup"||n==="keydown")return sh(hl)}function pS(n,e){if(n==="click")return sh(e)}function mS(n,e){if(n==="input"||n==="change")return sh(e)}function gS(n,e){return n===e&&(n!==0||1/n===1/e)||n!==n&&e!==e}var qi=typeof Object.is=="function"?Object.is:gS;function fl(n,e){if(qi(n,e))return!0;if(typeof n!="object"||n===null||typeof e!="object"||e===null)return!1;var t=Object.keys(n),i=Object.keys(e);if(t.length!==i.length)return!1;for(i=0;i<t.length;i++){var r=t[i];if(!nd.call(e,r)||!qi(n[r],e[r]))return!1}return!0}function $0(n){for(;n&&n.firstChild;)n=n.firstChild;return n}function K0(n,e){var t=$0(n);n=0;for(var i;t;){if(t.nodeType===3){if(i=n+t.textContent.length,n<=e&&i>=e)return{node:t,offset:e-n};n=i}e:{for(;t;){if(t.nextSibling){t=t.nextSibling;break e}t=t.parentNode}t=void 0}t=$0(t)}}function dx(n,e){return n&&e?n===e?!0:n&&n.nodeType===3?!1:e&&e.nodeType===3?dx(n,e.parentNode):"contains"in n?n.contains(e):n.compareDocumentPosition?!!(n.compareDocumentPosition(e)&16):!1:!1}function px(){for(var n=window,e=_u();e instanceof n.HTMLIFrameElement;){try{var t=typeof e.contentWindow.location.href=="string"}catch{t=!1}if(t)n=e.contentWindow;else break;e=_u(n.document)}return e}function cm(n){var e=n&&n.nodeName&&n.nodeName.toLowerCase();return e&&(e==="input"&&(n.type==="text"||n.type==="search"||n.type==="tel"||n.type==="url"||n.type==="password")||e==="textarea"||n.contentEditable==="true")}function vS(n){var e=px(),t=n.focusedElem,i=n.selectionRange;if(e!==t&&t&&t.ownerDocument&&dx(t.ownerDocument.documentElement,t)){if(i!==null&&cm(t)){if(e=i.start,n=i.end,n===void 0&&(n=e),"selectionStart"in t)t.selectionStart=e,t.selectionEnd=Math.min(n,t.value.length);else if(n=(e=t.ownerDocument||document)&&e.defaultView||window,n.getSelection){n=n.getSelection();var r=t.textContent.length,s=Math.min(i.start,r);i=i.end===void 0?s:Math.min(i.end,r),!n.extend&&s>i&&(r=i,i=s,s=r),r=K0(t,s);var o=K0(t,i);r&&o&&(n.rangeCount!==1||n.anchorNode!==r.node||n.anchorOffset!==r.offset||n.focusNode!==o.node||n.focusOffset!==o.offset)&&(e=e.createRange(),e.setStart(r.node,r.offset),n.removeAllRanges(),s>i?(n.addRange(e),n.extend(o.node,o.offset)):(e.setEnd(o.node,o.offset),n.addRange(e)))}}for(e=[],n=t;n=n.parentNode;)n.nodeType===1&&e.push({element:n,left:n.scrollLeft,top:n.scrollTop});for(typeof t.focus=="function"&&t.focus(),t=0;t<e.length;t++)n=e[t],n.element.scrollLeft=n.left,n.element.scrollTop=n.top}}var _S=wr&&"documentMode"in document&&11>=document.documentMode,bo=null,Md=null,$a=null,Sd=!1;function Z0(n,e,t){var i=t.window===t?t.document:t.nodeType===9?t:t.ownerDocument;Sd||bo==null||bo!==_u(i)||(i=bo,"selectionStart"in i&&cm(i)?i={start:i.selectionStart,end:i.selectionEnd}:(i=(i.ownerDocument&&i.ownerDocument.defaultView||window).getSelection(),i={anchorNode:i.anchorNode,anchorOffset:i.anchorOffset,focusNode:i.focusNode,focusOffset:i.focusOffset}),$a&&fl($a,i)||($a=i,i=Tu(Md,"onSelect"),0<i.length&&(e=new om("onSelect","select",null,e,t),n.push({event:e,listeners:i}),e.target=bo)))}function nc(n,e){var t={};return t[n.toLowerCase()]=e.toLowerCase(),t["Webkit"+n]="webkit"+e,t["Moz"+n]="moz"+e,t}var Co={animationend:nc("Animation","AnimationEnd"),animationiteration:nc("Animation","AnimationIteration"),animationstart:nc("Animation","AnimationStart"),transitionend:nc("Transition","TransitionEnd")},Wh={},mx={};wr&&(mx=document.createElement("div").style,"AnimationEvent"in window||(delete Co.animationend.animation,delete Co.animationiteration.animation,delete Co.animationstart.animation),"TransitionEvent"in window||delete Co.transitionend.transition);function oh(n){if(Wh[n])return Wh[n];if(!Co[n])return n;var e=Co[n],t;for(t in e)if(e.hasOwnProperty(t)&&t in mx)return Wh[n]=e[t];return n}var gx=oh("animationend"),vx=oh("animationiteration"),_x=oh("animationstart"),xx=oh("transitionend"),yx=new Map,J0="abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");function us(n,e){yx.set(n,e),qs(e,[n])}for(var Xh=0;Xh<J0.length;Xh++){var Yh=J0[Xh],xS=Yh.toLowerCase(),yS=Yh[0].toUpperCase()+Yh.slice(1);us(xS,"on"+yS)}us(gx,"onAnimationEnd");us(vx,"onAnimationIteration");us(_x,"onAnimationStart");us("dblclick","onDoubleClick");us("focusin","onFocus");us("focusout","onBlur");us(xx,"onTransitionEnd");Wo("onMouseEnter",["mouseout","mouseover"]);Wo("onMouseLeave",["mouseout","mouseover"]);Wo("onPointerEnter",["pointerout","pointerover"]);Wo("onPointerLeave",["pointerout","pointerover"]);qs("onChange","change click focusin focusout input keydown keyup selectionchange".split(" "));qs("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" "));qs("onBeforeInput",["compositionend","keypress","textInput","paste"]);qs("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" "));qs("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" "));qs("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var ka="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),MS=new Set("cancel close invalid load scroll toggle".split(" ").concat(ka));function Q0(n,e,t){var i=n.type||"unknown-event";n.currentTarget=t,xM(i,e,void 0,n),n.currentTarget=null}function Mx(n,e){e=(e&4)!==0;for(var t=0;t<n.length;t++){var i=n[t],r=i.event;i=i.listeners;e:{var s=void 0;if(e)for(var o=i.length-1;0<=o;o--){var a=i[o],l=a.instance,c=a.currentTarget;if(a=a.listener,l!==s&&r.isPropagationStopped())break e;Q0(r,a,c),s=l}else for(o=0;o<i.length;o++){if(a=i[o],l=a.instance,c=a.currentTarget,a=a.listener,l!==s&&r.isPropagationStopped())break e;Q0(r,a,c),s=l}}}if(yu)throw n=vd,yu=!1,vd=null,n}function Ut(n,e){var t=e[bd];t===void 0&&(t=e[bd]=new Set);var i=n+"__bubble";t.has(i)||(Sx(e,n,2,!1),t.add(i))}function qh(n,e,t){var i=0;e&&(i|=4),Sx(t,n,i,e)}var ic="_reactListening"+Math.random().toString(36).slice(2);function dl(n){if(!n[ic]){n[ic]=!0,R_.forEach(function(t){t!=="selectionchange"&&(MS.has(t)||qh(t,!1,n),qh(t,!0,n))});var e=n.nodeType===9?n:n.ownerDocument;e===null||e[ic]||(e[ic]=!0,qh("selectionchange",!1,e))}}function Sx(n,e,t,i){switch(sx(e)){case 1:var r=UM;break;case 4:r=FM;break;default:r=rm}t=r.bind(null,e,t,n),r=void 0,!gd||e!=="touchstart"&&e!=="touchmove"&&e!=="wheel"||(r=!0),i?r!==void 0?n.addEventListener(e,t,{capture:!0,passive:r}):n.addEventListener(e,t,!0):r!==void 0?n.addEventListener(e,t,{passive:r}):n.addEventListener(e,t,!1)}function $h(n,e,t,i,r){var s=i;if(!(e&1)&&!(e&2)&&i!==null)e:for(;;){if(i===null)return;var o=i.tag;if(o===3||o===4){var a=i.stateNode.containerInfo;if(a===r||a.nodeType===8&&a.parentNode===r)break;if(o===4)for(o=i.return;o!==null;){var l=o.tag;if((l===3||l===4)&&(l=o.stateNode.containerInfo,l===r||l.nodeType===8&&l.parentNode===r))return;o=o.return}for(;a!==null;){if(o=Ps(a),o===null)return;if(l=o.tag,l===5||l===6){i=s=o;continue e}a=a.parentNode}}i=i.return}X_(function(){var c=s,u=em(t),h=[];e:{var f=yx.get(n);if(f!==void 0){var p=om,g=n;switch(n){case"keypress":if(tu(t)===0)break e;case"keydown":case"keyup":p=JM;break;case"focusin":g="focus",p=Hh;break;case"focusout":g="blur",p=Hh;break;case"beforeblur":case"afterblur":p=Hh;break;case"click":if(t.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":p=B0;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":p=zM;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":p=eS;break;case gx:case vx:case _x:p=GM;break;case xx:p=nS;break;case"scroll":p=OM;break;case"wheel":p=rS;break;case"copy":case"cut":case"paste":p=WM;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":p=G0}var M=(e&4)!==0,v=!M&&n==="scroll",d=M?f!==null?f+"Capture":null:f;M=[];for(var m=c,_;m!==null;){_=m;var x=_.stateNode;if(_.tag===5&&x!==null&&(_=x,d!==null&&(x=al(m,d),x!=null&&M.push(pl(m,x,_)))),v)break;m=m.return}0<M.length&&(f=new p(f,g,null,t,u),h.push({event:f,listeners:M}))}}if(!(e&7)){e:{if(f=n==="mouseover"||n==="pointerover",p=n==="mouseout"||n==="pointerout",f&&t!==pd&&(g=t.relatedTarget||t.fromElement)&&(Ps(g)||g[Er]))break e;if((p||f)&&(f=u.window===u?u:(f=u.ownerDocument)?f.defaultView||f.parentWindow:window,p?(g=t.relatedTarget||t.toElement,p=c,g=g?Ps(g):null,g!==null&&(v=$s(g),g!==v||g.tag!==5&&g.tag!==6)&&(g=null)):(p=null,g=c),p!==g)){if(M=B0,x="onMouseLeave",d="onMouseEnter",m="mouse",(n==="pointerout"||n==="pointerover")&&(M=G0,x="onPointerLeave",d="onPointerEnter",m="pointer"),v=p==null?f:Ro(p),_=g==null?f:Ro(g),f=new M(x,m+"leave",p,t,u),f.target=v,f.relatedTarget=_,x=null,Ps(u)===c&&(M=new M(d,m+"enter",g,t,u),M.target=_,M.relatedTarget=v,x=M),v=x,p&&g)t:{for(M=p,d=g,m=0,_=M;_;_=js(_))m++;for(_=0,x=d;x;x=js(x))_++;for(;0<m-_;)M=js(M),m--;for(;0<_-m;)d=js(d),_--;for(;m--;){if(M===d||d!==null&&M===d.alternate)break t;M=js(M),d=js(d)}M=null}else M=null;p!==null&&j0(h,f,p,M,!1),g!==null&&v!==null&&j0(h,v,g,M,!0)}}e:{if(f=c?Ro(c):window,p=f.nodeName&&f.nodeName.toLowerCase(),p==="select"||p==="input"&&f.type==="file")var w=hS;else if(X0(f))if(hx)w=mS;else{w=dS;var E=fS}else(p=f.nodeName)&&p.toLowerCase()==="input"&&(f.type==="checkbox"||f.type==="radio")&&(w=pS);if(w&&(w=w(n,c))){ux(h,w,t,u);break e}E&&E(n,f,c),n==="focusout"&&(E=f._wrapperState)&&E.controlled&&f.type==="number"&&cd(f,"number",f.value)}switch(E=c?Ro(c):window,n){case"focusin":(X0(E)||E.contentEditable==="true")&&(bo=E,Md=c,$a=null);break;case"focusout":$a=Md=bo=null;break;case"mousedown":Sd=!0;break;case"contextmenu":case"mouseup":case"dragend":Sd=!1,Z0(h,t,u);break;case"selectionchange":if(_S)break;case"keydown":case"keyup":Z0(h,t,u)}var y;if(lm)e:{switch(n){case"compositionstart":var S="onCompositionStart";break e;case"compositionend":S="onCompositionEnd";break e;case"compositionupdate":S="onCompositionUpdate";break e}S=void 0}else Ao?lx(n,t)&&(S="onCompositionEnd"):n==="keydown"&&t.keyCode===229&&(S="onCompositionStart");S&&(ax&&t.locale!=="ko"&&(Ao||S!=="onCompositionStart"?S==="onCompositionEnd"&&Ao&&(y=ox()):(Yr=u,sm="value"in Yr?Yr.value:Yr.textContent,Ao=!0)),E=Tu(c,S),0<E.length&&(S=new H0(S,n,null,t,u),h.push({event:S,listeners:E}),y?S.data=y:(y=cx(t),y!==null&&(S.data=y)))),(y=oS?aS(n,t):lS(n,t))&&(c=Tu(c,"onBeforeInput"),0<c.length&&(u=new H0("onBeforeInput","beforeinput",null,t,u),h.push({event:u,listeners:c}),u.data=y))}Mx(h,e)})}function pl(n,e,t){return{instance:n,listener:e,currentTarget:t}}function Tu(n,e){for(var t=e+"Capture",i=[];n!==null;){var r=n,s=r.stateNode;r.tag===5&&s!==null&&(r=s,s=al(n,t),s!=null&&i.unshift(pl(n,s,r)),s=al(n,e),s!=null&&i.push(pl(n,s,r))),n=n.return}return i}function js(n){if(n===null)return null;do n=n.return;while(n&&n.tag!==5);return n||null}function j0(n,e,t,i,r){for(var s=e._reactName,o=[];t!==null&&t!==i;){var a=t,l=a.alternate,c=a.stateNode;if(l!==null&&l===i)break;a.tag===5&&c!==null&&(a=c,r?(l=al(t,s),l!=null&&o.unshift(pl(t,l,a))):r||(l=al(t,s),l!=null&&o.push(pl(t,l,a)))),t=t.return}o.length!==0&&n.push({event:e,listeners:o})}var SS=/\r\n?/g,wS=/\u0000|\uFFFD/g;function eg(n){return(typeof n=="string"?n:""+n).replace(SS,`
`).replace(wS,"")}function rc(n,e,t){if(e=eg(e),eg(n)!==e&&t)throw Error(be(425))}function Au(){}var wd=null,Ed=null;function Td(n,e){return n==="textarea"||n==="noscript"||typeof e.children=="string"||typeof e.children=="number"||typeof e.dangerouslySetInnerHTML=="object"&&e.dangerouslySetInnerHTML!==null&&e.dangerouslySetInnerHTML.__html!=null}var Ad=typeof setTimeout=="function"?setTimeout:void 0,ES=typeof clearTimeout=="function"?clearTimeout:void 0,tg=typeof Promise=="function"?Promise:void 0,TS=typeof queueMicrotask=="function"?queueMicrotask:typeof tg<"u"?function(n){return tg.resolve(null).then(n).catch(AS)}:Ad;function AS(n){setTimeout(function(){throw n})}function Kh(n,e){var t=e,i=0;do{var r=t.nextSibling;if(n.removeChild(t),r&&r.nodeType===8)if(t=r.data,t==="/$"){if(i===0){n.removeChild(r),ul(e);return}i--}else t!=="$"&&t!=="$?"&&t!=="$!"||i++;t=r}while(t);ul(e)}function jr(n){for(;n!=null;n=n.nextSibling){var e=n.nodeType;if(e===1||e===3)break;if(e===8){if(e=n.data,e==="$"||e==="$!"||e==="$?")break;if(e==="/$")return null}}return n}function ng(n){n=n.previousSibling;for(var e=0;n;){if(n.nodeType===8){var t=n.data;if(t==="$"||t==="$!"||t==="$?"){if(e===0)return n;e--}else t==="/$"&&e++}n=n.previousSibling}return null}var la=Math.random().toString(36).slice(2),nr="__reactFiber$"+la,ml="__reactProps$"+la,Er="__reactContainer$"+la,bd="__reactEvents$"+la,bS="__reactListeners$"+la,CS="__reactHandles$"+la;function Ps(n){var e=n[nr];if(e)return e;for(var t=n.parentNode;t;){if(e=t[Er]||t[nr]){if(t=e.alternate,e.child!==null||t!==null&&t.child!==null)for(n=ng(n);n!==null;){if(t=n[nr])return t;n=ng(n)}return e}n=t,t=n.parentNode}return null}function Bl(n){return n=n[nr]||n[Er],!n||n.tag!==5&&n.tag!==6&&n.tag!==13&&n.tag!==3?null:n}function Ro(n){if(n.tag===5||n.tag===6)return n.stateNode;throw Error(be(33))}function ah(n){return n[ml]||null}var Cd=[],Po=-1;function hs(n){return{current:n}}function Ot(n){0>Po||(n.current=Cd[Po],Cd[Po]=null,Po--)}function Dt(n,e){Po++,Cd[Po]=n.current,n.current=e}var os={},In=hs(os),jn=hs(!1),ks=os;function Xo(n,e){var t=n.type.contextTypes;if(!t)return os;var i=n.stateNode;if(i&&i.__reactInternalMemoizedUnmaskedChildContext===e)return i.__reactInternalMemoizedMaskedChildContext;var r={},s;for(s in t)r[s]=e[s];return i&&(n=n.stateNode,n.__reactInternalMemoizedUnmaskedChildContext=e,n.__reactInternalMemoizedMaskedChildContext=r),r}function ei(n){return n=n.childContextTypes,n!=null}function bu(){Ot(jn),Ot(In)}function ig(n,e,t){if(In.current!==os)throw Error(be(168));Dt(In,e),Dt(jn,t)}function wx(n,e,t){var i=n.stateNode;if(e=e.childContextTypes,typeof i.getChildContext!="function")return t;i=i.getChildContext();for(var r in i)if(!(r in e))throw Error(be(108,fM(n)||"Unknown",r));return qt({},t,i)}function Cu(n){return n=(n=n.stateNode)&&n.__reactInternalMemoizedMergedChildContext||os,ks=In.current,Dt(In,n),Dt(jn,jn.current),!0}function rg(n,e,t){var i=n.stateNode;if(!i)throw Error(be(169));t?(n=wx(n,e,ks),i.__reactInternalMemoizedMergedChildContext=n,Ot(jn),Ot(In),Dt(In,n)):Ot(jn),Dt(jn,t)}var gr=null,lh=!1,Zh=!1;function Ex(n){gr===null?gr=[n]:gr.push(n)}function RS(n){lh=!0,Ex(n)}function fs(){if(!Zh&&gr!==null){Zh=!0;var n=0,e=Ct;try{var t=gr;for(Ct=1;n<t.length;n++){var i=t[n];do i=i(!0);while(i!==null)}gr=null,lh=!1}catch(r){throw gr!==null&&(gr=gr.slice(n+1)),K_(tm,fs),r}finally{Ct=e,Zh=!1}}return null}var Lo=[],Io=0,Ru=null,Pu=0,Si=[],wi=0,zs=null,_r=1,xr="";function Cs(n,e){Lo[Io++]=Pu,Lo[Io++]=Ru,Ru=n,Pu=e}function Tx(n,e,t){Si[wi++]=_r,Si[wi++]=xr,Si[wi++]=zs,zs=n;var i=_r;n=xr;var r=32-Xi(i)-1;i&=~(1<<r),t+=1;var s=32-Xi(e)+r;if(30<s){var o=r-r%5;s=(i&(1<<o)-1).toString(32),i>>=o,r-=o,_r=1<<32-Xi(e)+r|t<<r|i,xr=s+n}else _r=1<<s|t<<r|i,xr=n}function um(n){n.return!==null&&(Cs(n,1),Tx(n,1,0))}function hm(n){for(;n===Ru;)Ru=Lo[--Io],Lo[Io]=null,Pu=Lo[--Io],Lo[Io]=null;for(;n===zs;)zs=Si[--wi],Si[wi]=null,xr=Si[--wi],Si[wi]=null,_r=Si[--wi],Si[wi]=null}var fi=null,ui=null,zt=!1,Bi=null;function Ax(n,e){var t=Ai(5,null,null,0);t.elementType="DELETED",t.stateNode=e,t.return=n,e=n.deletions,e===null?(n.deletions=[t],n.flags|=16):e.push(t)}function sg(n,e){switch(n.tag){case 5:var t=n.type;return e=e.nodeType!==1||t.toLowerCase()!==e.nodeName.toLowerCase()?null:e,e!==null?(n.stateNode=e,fi=n,ui=jr(e.firstChild),!0):!1;case 6:return e=n.pendingProps===""||e.nodeType!==3?null:e,e!==null?(n.stateNode=e,fi=n,ui=null,!0):!1;case 13:return e=e.nodeType!==8?null:e,e!==null?(t=zs!==null?{id:_r,overflow:xr}:null,n.memoizedState={dehydrated:e,treeContext:t,retryLane:1073741824},t=Ai(18,null,null,0),t.stateNode=e,t.return=n,n.child=t,fi=n,ui=null,!0):!1;default:return!1}}function Rd(n){return(n.mode&1)!==0&&(n.flags&128)===0}function Pd(n){if(zt){var e=ui;if(e){var t=e;if(!sg(n,e)){if(Rd(n))throw Error(be(418));e=jr(t.nextSibling);var i=fi;e&&sg(n,e)?Ax(i,t):(n.flags=n.flags&-4097|2,zt=!1,fi=n)}}else{if(Rd(n))throw Error(be(418));n.flags=n.flags&-4097|2,zt=!1,fi=n}}}function og(n){for(n=n.return;n!==null&&n.tag!==5&&n.tag!==3&&n.tag!==13;)n=n.return;fi=n}function sc(n){if(n!==fi)return!1;if(!zt)return og(n),zt=!0,!1;var e;if((e=n.tag!==3)&&!(e=n.tag!==5)&&(e=n.type,e=e!=="head"&&e!=="body"&&!Td(n.type,n.memoizedProps)),e&&(e=ui)){if(Rd(n))throw bx(),Error(be(418));for(;e;)Ax(n,e),e=jr(e.nextSibling)}if(og(n),n.tag===13){if(n=n.memoizedState,n=n!==null?n.dehydrated:null,!n)throw Error(be(317));e:{for(n=n.nextSibling,e=0;n;){if(n.nodeType===8){var t=n.data;if(t==="/$"){if(e===0){ui=jr(n.nextSibling);break e}e--}else t!=="$"&&t!=="$!"&&t!=="$?"||e++}n=n.nextSibling}ui=null}}else ui=fi?jr(n.stateNode.nextSibling):null;return!0}function bx(){for(var n=ui;n;)n=jr(n.nextSibling)}function Yo(){ui=fi=null,zt=!1}function fm(n){Bi===null?Bi=[n]:Bi.push(n)}var PS=br.ReactCurrentBatchConfig;function _a(n,e,t){if(n=t.ref,n!==null&&typeof n!="function"&&typeof n!="object"){if(t._owner){if(t=t._owner,t){if(t.tag!==1)throw Error(be(309));var i=t.stateNode}if(!i)throw Error(be(147,n));var r=i,s=""+n;return e!==null&&e.ref!==null&&typeof e.ref=="function"&&e.ref._stringRef===s?e.ref:(e=function(o){var a=r.refs;o===null?delete a[s]:a[s]=o},e._stringRef=s,e)}if(typeof n!="string")throw Error(be(284));if(!t._owner)throw Error(be(290,n))}return n}function oc(n,e){throw n=Object.prototype.toString.call(e),Error(be(31,n==="[object Object]"?"object with keys {"+Object.keys(e).join(", ")+"}":n))}function ag(n){var e=n._init;return e(n._payload)}function Cx(n){function e(d,m){if(n){var _=d.deletions;_===null?(d.deletions=[m],d.flags|=16):_.push(m)}}function t(d,m){if(!n)return null;for(;m!==null;)e(d,m),m=m.sibling;return null}function i(d,m){for(d=new Map;m!==null;)m.key!==null?d.set(m.key,m):d.set(m.index,m),m=m.sibling;return d}function r(d,m){return d=is(d,m),d.index=0,d.sibling=null,d}function s(d,m,_){return d.index=_,n?(_=d.alternate,_!==null?(_=_.index,_<m?(d.flags|=2,m):_):(d.flags|=2,m)):(d.flags|=1048576,m)}function o(d){return n&&d.alternate===null&&(d.flags|=2),d}function a(d,m,_,x){return m===null||m.tag!==6?(m=rf(_,d.mode,x),m.return=d,m):(m=r(m,_),m.return=d,m)}function l(d,m,_,x){var w=_.type;return w===To?u(d,m,_.props.children,x,_.key):m!==null&&(m.elementType===w||typeof w=="object"&&w!==null&&w.$$typeof===zr&&ag(w)===m.type)?(x=r(m,_.props),x.ref=_a(d,m,_),x.return=d,x):(x=lu(_.type,_.key,_.props,null,d.mode,x),x.ref=_a(d,m,_),x.return=d,x)}function c(d,m,_,x){return m===null||m.tag!==4||m.stateNode.containerInfo!==_.containerInfo||m.stateNode.implementation!==_.implementation?(m=sf(_,d.mode,x),m.return=d,m):(m=r(m,_.children||[]),m.return=d,m)}function u(d,m,_,x,w){return m===null||m.tag!==7?(m=Ds(_,d.mode,x,w),m.return=d,m):(m=r(m,_),m.return=d,m)}function h(d,m,_){if(typeof m=="string"&&m!==""||typeof m=="number")return m=rf(""+m,d.mode,_),m.return=d,m;if(typeof m=="object"&&m!==null){switch(m.$$typeof){case Kl:return _=lu(m.type,m.key,m.props,null,d.mode,_),_.ref=_a(d,null,m),_.return=d,_;case Eo:return m=sf(m,d.mode,_),m.return=d,m;case zr:var x=m._init;return h(d,x(m._payload),_)}if(Fa(m)||da(m))return m=Ds(m,d.mode,_,null),m.return=d,m;oc(d,m)}return null}function f(d,m,_,x){var w=m!==null?m.key:null;if(typeof _=="string"&&_!==""||typeof _=="number")return w!==null?null:a(d,m,""+_,x);if(typeof _=="object"&&_!==null){switch(_.$$typeof){case Kl:return _.key===w?l(d,m,_,x):null;case Eo:return _.key===w?c(d,m,_,x):null;case zr:return w=_._init,f(d,m,w(_._payload),x)}if(Fa(_)||da(_))return w!==null?null:u(d,m,_,x,null);oc(d,_)}return null}function p(d,m,_,x,w){if(typeof x=="string"&&x!==""||typeof x=="number")return d=d.get(_)||null,a(m,d,""+x,w);if(typeof x=="object"&&x!==null){switch(x.$$typeof){case Kl:return d=d.get(x.key===null?_:x.key)||null,l(m,d,x,w);case Eo:return d=d.get(x.key===null?_:x.key)||null,c(m,d,x,w);case zr:var E=x._init;return p(d,m,_,E(x._payload),w)}if(Fa(x)||da(x))return d=d.get(_)||null,u(m,d,x,w,null);oc(m,x)}return null}function g(d,m,_,x){for(var w=null,E=null,y=m,S=m=0,C=null;y!==null&&S<_.length;S++){y.index>S?(C=y,y=null):C=y.sibling;var A=f(d,y,_[S],x);if(A===null){y===null&&(y=C);break}n&&y&&A.alternate===null&&e(d,y),m=s(A,m,S),E===null?w=A:E.sibling=A,E=A,y=C}if(S===_.length)return t(d,y),zt&&Cs(d,S),w;if(y===null){for(;S<_.length;S++)y=h(d,_[S],x),y!==null&&(m=s(y,m,S),E===null?w=y:E.sibling=y,E=y);return zt&&Cs(d,S),w}for(y=i(d,y);S<_.length;S++)C=p(y,d,S,_[S],x),C!==null&&(n&&C.alternate!==null&&y.delete(C.key===null?S:C.key),m=s(C,m,S),E===null?w=C:E.sibling=C,E=C);return n&&y.forEach(function(I){return e(d,I)}),zt&&Cs(d,S),w}function M(d,m,_,x){var w=da(_);if(typeof w!="function")throw Error(be(150));if(_=w.call(_),_==null)throw Error(be(151));for(var E=w=null,y=m,S=m=0,C=null,A=_.next();y!==null&&!A.done;S++,A=_.next()){y.index>S?(C=y,y=null):C=y.sibling;var I=f(d,y,A.value,x);if(I===null){y===null&&(y=C);break}n&&y&&I.alternate===null&&e(d,y),m=s(I,m,S),E===null?w=I:E.sibling=I,E=I,y=C}if(A.done)return t(d,y),zt&&Cs(d,S),w;if(y===null){for(;!A.done;S++,A=_.next())A=h(d,A.value,x),A!==null&&(m=s(A,m,S),E===null?w=A:E.sibling=A,E=A);return zt&&Cs(d,S),w}for(y=i(d,y);!A.done;S++,A=_.next())A=p(y,d,S,A.value,x),A!==null&&(n&&A.alternate!==null&&y.delete(A.key===null?S:A.key),m=s(A,m,S),E===null?w=A:E.sibling=A,E=A);return n&&y.forEach(function(O){return e(d,O)}),zt&&Cs(d,S),w}function v(d,m,_,x){if(typeof _=="object"&&_!==null&&_.type===To&&_.key===null&&(_=_.props.children),typeof _=="object"&&_!==null){switch(_.$$typeof){case Kl:e:{for(var w=_.key,E=m;E!==null;){if(E.key===w){if(w=_.type,w===To){if(E.tag===7){t(d,E.sibling),m=r(E,_.props.children),m.return=d,d=m;break e}}else if(E.elementType===w||typeof w=="object"&&w!==null&&w.$$typeof===zr&&ag(w)===E.type){t(d,E.sibling),m=r(E,_.props),m.ref=_a(d,E,_),m.return=d,d=m;break e}t(d,E);break}else e(d,E);E=E.sibling}_.type===To?(m=Ds(_.props.children,d.mode,x,_.key),m.return=d,d=m):(x=lu(_.type,_.key,_.props,null,d.mode,x),x.ref=_a(d,m,_),x.return=d,d=x)}return o(d);case Eo:e:{for(E=_.key;m!==null;){if(m.key===E)if(m.tag===4&&m.stateNode.containerInfo===_.containerInfo&&m.stateNode.implementation===_.implementation){t(d,m.sibling),m=r(m,_.children||[]),m.return=d,d=m;break e}else{t(d,m);break}else e(d,m);m=m.sibling}m=sf(_,d.mode,x),m.return=d,d=m}return o(d);case zr:return E=_._init,v(d,m,E(_._payload),x)}if(Fa(_))return g(d,m,_,x);if(da(_))return M(d,m,_,x);oc(d,_)}return typeof _=="string"&&_!==""||typeof _=="number"?(_=""+_,m!==null&&m.tag===6?(t(d,m.sibling),m=r(m,_),m.return=d,d=m):(t(d,m),m=rf(_,d.mode,x),m.return=d,d=m),o(d)):t(d,m)}return v}var qo=Cx(!0),Rx=Cx(!1),Lu=hs(null),Iu=null,No=null,dm=null;function pm(){dm=No=Iu=null}function mm(n){var e=Lu.current;Ot(Lu),n._currentValue=e}function Ld(n,e,t){for(;n!==null;){var i=n.alternate;if((n.childLanes&e)!==e?(n.childLanes|=e,i!==null&&(i.childLanes|=e)):i!==null&&(i.childLanes&e)!==e&&(i.childLanes|=e),n===t)break;n=n.return}}function Ho(n,e){Iu=n,dm=No=null,n=n.dependencies,n!==null&&n.firstContext!==null&&(n.lanes&e&&(Qn=!0),n.firstContext=null)}function Ci(n){var e=n._currentValue;if(dm!==n)if(n={context:n,memoizedValue:e,next:null},No===null){if(Iu===null)throw Error(be(308));No=n,Iu.dependencies={lanes:0,firstContext:n}}else No=No.next=n;return e}var Ls=null;function gm(n){Ls===null?Ls=[n]:Ls.push(n)}function Px(n,e,t,i){var r=e.interleaved;return r===null?(t.next=t,gm(e)):(t.next=r.next,r.next=t),e.interleaved=t,Tr(n,i)}function Tr(n,e){n.lanes|=e;var t=n.alternate;for(t!==null&&(t.lanes|=e),t=n,n=n.return;n!==null;)n.childLanes|=e,t=n.alternate,t!==null&&(t.childLanes|=e),t=n,n=n.return;return t.tag===3?t.stateNode:null}var Br=!1;function vm(n){n.updateQueue={baseState:n.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,interleaved:null,lanes:0},effects:null}}function Lx(n,e){n=n.updateQueue,e.updateQueue===n&&(e.updateQueue={baseState:n.baseState,firstBaseUpdate:n.firstBaseUpdate,lastBaseUpdate:n.lastBaseUpdate,shared:n.shared,effects:n.effects})}function yr(n,e){return{eventTime:n,lane:e,tag:0,payload:null,callback:null,next:null}}function es(n,e,t){var i=n.updateQueue;if(i===null)return null;if(i=i.shared,xt&2){var r=i.pending;return r===null?e.next=e:(e.next=r.next,r.next=e),i.pending=e,Tr(n,t)}return r=i.interleaved,r===null?(e.next=e,gm(i)):(e.next=r.next,r.next=e),i.interleaved=e,Tr(n,t)}function nu(n,e,t){if(e=e.updateQueue,e!==null&&(e=e.shared,(t&4194240)!==0)){var i=e.lanes;i&=n.pendingLanes,t|=i,e.lanes=t,nm(n,t)}}function lg(n,e){var t=n.updateQueue,i=n.alternate;if(i!==null&&(i=i.updateQueue,t===i)){var r=null,s=null;if(t=t.firstBaseUpdate,t!==null){do{var o={eventTime:t.eventTime,lane:t.lane,tag:t.tag,payload:t.payload,callback:t.callback,next:null};s===null?r=s=o:s=s.next=o,t=t.next}while(t!==null);s===null?r=s=e:s=s.next=e}else r=s=e;t={baseState:i.baseState,firstBaseUpdate:r,lastBaseUpdate:s,shared:i.shared,effects:i.effects},n.updateQueue=t;return}n=t.lastBaseUpdate,n===null?t.firstBaseUpdate=e:n.next=e,t.lastBaseUpdate=e}function Nu(n,e,t,i){var r=n.updateQueue;Br=!1;var s=r.firstBaseUpdate,o=r.lastBaseUpdate,a=r.shared.pending;if(a!==null){r.shared.pending=null;var l=a,c=l.next;l.next=null,o===null?s=c:o.next=c,o=l;var u=n.alternate;u!==null&&(u=u.updateQueue,a=u.lastBaseUpdate,a!==o&&(a===null?u.firstBaseUpdate=c:a.next=c,u.lastBaseUpdate=l))}if(s!==null){var h=r.baseState;o=0,u=c=l=null,a=s;do{var f=a.lane,p=a.eventTime;if((i&f)===f){u!==null&&(u=u.next={eventTime:p,lane:0,tag:a.tag,payload:a.payload,callback:a.callback,next:null});e:{var g=n,M=a;switch(f=e,p=t,M.tag){case 1:if(g=M.payload,typeof g=="function"){h=g.call(p,h,f);break e}h=g;break e;case 3:g.flags=g.flags&-65537|128;case 0:if(g=M.payload,f=typeof g=="function"?g.call(p,h,f):g,f==null)break e;h=qt({},h,f);break e;case 2:Br=!0}}a.callback!==null&&a.lane!==0&&(n.flags|=64,f=r.effects,f===null?r.effects=[a]:f.push(a))}else p={eventTime:p,lane:f,tag:a.tag,payload:a.payload,callback:a.callback,next:null},u===null?(c=u=p,l=h):u=u.next=p,o|=f;if(a=a.next,a===null){if(a=r.shared.pending,a===null)break;f=a,a=f.next,f.next=null,r.lastBaseUpdate=f,r.shared.pending=null}}while(!0);if(u===null&&(l=h),r.baseState=l,r.firstBaseUpdate=c,r.lastBaseUpdate=u,e=r.shared.interleaved,e!==null){r=e;do o|=r.lane,r=r.next;while(r!==e)}else s===null&&(r.shared.lanes=0);Hs|=o,n.lanes=o,n.memoizedState=h}}function cg(n,e,t){if(n=e.effects,e.effects=null,n!==null)for(e=0;e<n.length;e++){var i=n[e],r=i.callback;if(r!==null){if(i.callback=null,i=t,typeof r!="function")throw Error(be(191,r));r.call(i)}}}var Hl={},rr=hs(Hl),gl=hs(Hl),vl=hs(Hl);function Is(n){if(n===Hl)throw Error(be(174));return n}function _m(n,e){switch(Dt(vl,e),Dt(gl,n),Dt(rr,Hl),n=e.nodeType,n){case 9:case 11:e=(e=e.documentElement)?e.namespaceURI:hd(null,"");break;default:n=n===8?e.parentNode:e,e=n.namespaceURI||null,n=n.tagName,e=hd(e,n)}Ot(rr),Dt(rr,e)}function $o(){Ot(rr),Ot(gl),Ot(vl)}function Ix(n){Is(vl.current);var e=Is(rr.current),t=hd(e,n.type);e!==t&&(Dt(gl,n),Dt(rr,t))}function xm(n){gl.current===n&&(Ot(rr),Ot(gl))}var Wt=hs(0);function Du(n){for(var e=n;e!==null;){if(e.tag===13){var t=e.memoizedState;if(t!==null&&(t=t.dehydrated,t===null||t.data==="$?"||t.data==="$!"))return e}else if(e.tag===19&&e.memoizedProps.revealOrder!==void 0){if(e.flags&128)return e}else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===n)break;for(;e.sibling===null;){if(e.return===null||e.return===n)return null;e=e.return}e.sibling.return=e.return,e=e.sibling}return null}var Jh=[];function ym(){for(var n=0;n<Jh.length;n++)Jh[n]._workInProgressVersionPrimary=null;Jh.length=0}var iu=br.ReactCurrentDispatcher,Qh=br.ReactCurrentBatchConfig,Bs=0,Yt=null,rn=null,un=null,Uu=!1,Ka=!1,_l=0,LS=0;function Sn(){throw Error(be(321))}function Mm(n,e){if(e===null)return!1;for(var t=0;t<e.length&&t<n.length;t++)if(!qi(n[t],e[t]))return!1;return!0}function Sm(n,e,t,i,r,s){if(Bs=s,Yt=e,e.memoizedState=null,e.updateQueue=null,e.lanes=0,iu.current=n===null||n.memoizedState===null?US:FS,n=t(i,r),Ka){s=0;do{if(Ka=!1,_l=0,25<=s)throw Error(be(301));s+=1,un=rn=null,e.updateQueue=null,iu.current=OS,n=t(i,r)}while(Ka)}if(iu.current=Fu,e=rn!==null&&rn.next!==null,Bs=0,un=rn=Yt=null,Uu=!1,e)throw Error(be(300));return n}function wm(){var n=_l!==0;return _l=0,n}function er(){var n={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return un===null?Yt.memoizedState=un=n:un=un.next=n,un}function Ri(){if(rn===null){var n=Yt.alternate;n=n!==null?n.memoizedState:null}else n=rn.next;var e=un===null?Yt.memoizedState:un.next;if(e!==null)un=e,rn=n;else{if(n===null)throw Error(be(310));rn=n,n={memoizedState:rn.memoizedState,baseState:rn.baseState,baseQueue:rn.baseQueue,queue:rn.queue,next:null},un===null?Yt.memoizedState=un=n:un=un.next=n}return un}function xl(n,e){return typeof e=="function"?e(n):e}function jh(n){var e=Ri(),t=e.queue;if(t===null)throw Error(be(311));t.lastRenderedReducer=n;var i=rn,r=i.baseQueue,s=t.pending;if(s!==null){if(r!==null){var o=r.next;r.next=s.next,s.next=o}i.baseQueue=r=s,t.pending=null}if(r!==null){s=r.next,i=i.baseState;var a=o=null,l=null,c=s;do{var u=c.lane;if((Bs&u)===u)l!==null&&(l=l.next={lane:0,action:c.action,hasEagerState:c.hasEagerState,eagerState:c.eagerState,next:null}),i=c.hasEagerState?c.eagerState:n(i,c.action);else{var h={lane:u,action:c.action,hasEagerState:c.hasEagerState,eagerState:c.eagerState,next:null};l===null?(a=l=h,o=i):l=l.next=h,Yt.lanes|=u,Hs|=u}c=c.next}while(c!==null&&c!==s);l===null?o=i:l.next=a,qi(i,e.memoizedState)||(Qn=!0),e.memoizedState=i,e.baseState=o,e.baseQueue=l,t.lastRenderedState=i}if(n=t.interleaved,n!==null){r=n;do s=r.lane,Yt.lanes|=s,Hs|=s,r=r.next;while(r!==n)}else r===null&&(t.lanes=0);return[e.memoizedState,t.dispatch]}function ef(n){var e=Ri(),t=e.queue;if(t===null)throw Error(be(311));t.lastRenderedReducer=n;var i=t.dispatch,r=t.pending,s=e.memoizedState;if(r!==null){t.pending=null;var o=r=r.next;do s=n(s,o.action),o=o.next;while(o!==r);qi(s,e.memoizedState)||(Qn=!0),e.memoizedState=s,e.baseQueue===null&&(e.baseState=s),t.lastRenderedState=s}return[s,i]}function Nx(){}function Dx(n,e){var t=Yt,i=Ri(),r=e(),s=!qi(i.memoizedState,r);if(s&&(i.memoizedState=r,Qn=!0),i=i.queue,Em(Ox.bind(null,t,i,n),[n]),i.getSnapshot!==e||s||un!==null&&un.memoizedState.tag&1){if(t.flags|=2048,yl(9,Fx.bind(null,t,i,r,e),void 0,null),hn===null)throw Error(be(349));Bs&30||Ux(t,e,r)}return r}function Ux(n,e,t){n.flags|=16384,n={getSnapshot:e,value:t},e=Yt.updateQueue,e===null?(e={lastEffect:null,stores:null},Yt.updateQueue=e,e.stores=[n]):(t=e.stores,t===null?e.stores=[n]:t.push(n))}function Fx(n,e,t,i){e.value=t,e.getSnapshot=i,kx(e)&&zx(n)}function Ox(n,e,t){return t(function(){kx(e)&&zx(n)})}function kx(n){var e=n.getSnapshot;n=n.value;try{var t=e();return!qi(n,t)}catch{return!0}}function zx(n){var e=Tr(n,1);e!==null&&Yi(e,n,1,-1)}function ug(n){var e=er();return typeof n=="function"&&(n=n()),e.memoizedState=e.baseState=n,n={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:xl,lastRenderedState:n},e.queue=n,n=n.dispatch=DS.bind(null,Yt,n),[e.memoizedState,n]}function yl(n,e,t,i){return n={tag:n,create:e,destroy:t,deps:i,next:null},e=Yt.updateQueue,e===null?(e={lastEffect:null,stores:null},Yt.updateQueue=e,e.lastEffect=n.next=n):(t=e.lastEffect,t===null?e.lastEffect=n.next=n:(i=t.next,t.next=n,n.next=i,e.lastEffect=n)),n}function Bx(){return Ri().memoizedState}function ru(n,e,t,i){var r=er();Yt.flags|=n,r.memoizedState=yl(1|e,t,void 0,i===void 0?null:i)}function ch(n,e,t,i){var r=Ri();i=i===void 0?null:i;var s=void 0;if(rn!==null){var o=rn.memoizedState;if(s=o.destroy,i!==null&&Mm(i,o.deps)){r.memoizedState=yl(e,t,s,i);return}}Yt.flags|=n,r.memoizedState=yl(1|e,t,s,i)}function hg(n,e){return ru(8390656,8,n,e)}function Em(n,e){return ch(2048,8,n,e)}function Hx(n,e){return ch(4,2,n,e)}function Gx(n,e){return ch(4,4,n,e)}function Vx(n,e){if(typeof e=="function")return n=n(),e(n),function(){e(null)};if(e!=null)return n=n(),e.current=n,function(){e.current=null}}function Wx(n,e,t){return t=t!=null?t.concat([n]):null,ch(4,4,Vx.bind(null,e,n),t)}function Tm(){}function Xx(n,e){var t=Ri();e=e===void 0?null:e;var i=t.memoizedState;return i!==null&&e!==null&&Mm(e,i[1])?i[0]:(t.memoizedState=[n,e],n)}function Yx(n,e){var t=Ri();e=e===void 0?null:e;var i=t.memoizedState;return i!==null&&e!==null&&Mm(e,i[1])?i[0]:(n=n(),t.memoizedState=[n,e],n)}function qx(n,e,t){return Bs&21?(qi(t,e)||(t=Q_(),Yt.lanes|=t,Hs|=t,n.baseState=!0),e):(n.baseState&&(n.baseState=!1,Qn=!0),n.memoizedState=t)}function IS(n,e){var t=Ct;Ct=t!==0&&4>t?t:4,n(!0);var i=Qh.transition;Qh.transition={};try{n(!1),e()}finally{Ct=t,Qh.transition=i}}function $x(){return Ri().memoizedState}function NS(n,e,t){var i=ns(n);if(t={lane:i,action:t,hasEagerState:!1,eagerState:null,next:null},Kx(n))Zx(e,t);else if(t=Px(n,e,t,i),t!==null){var r=Xn();Yi(t,n,i,r),Jx(t,e,i)}}function DS(n,e,t){var i=ns(n),r={lane:i,action:t,hasEagerState:!1,eagerState:null,next:null};if(Kx(n))Zx(e,r);else{var s=n.alternate;if(n.lanes===0&&(s===null||s.lanes===0)&&(s=e.lastRenderedReducer,s!==null))try{var o=e.lastRenderedState,a=s(o,t);if(r.hasEagerState=!0,r.eagerState=a,qi(a,o)){var l=e.interleaved;l===null?(r.next=r,gm(e)):(r.next=l.next,l.next=r),e.interleaved=r;return}}catch{}finally{}t=Px(n,e,r,i),t!==null&&(r=Xn(),Yi(t,n,i,r),Jx(t,e,i))}}function Kx(n){var e=n.alternate;return n===Yt||e!==null&&e===Yt}function Zx(n,e){Ka=Uu=!0;var t=n.pending;t===null?e.next=e:(e.next=t.next,t.next=e),n.pending=e}function Jx(n,e,t){if(t&4194240){var i=e.lanes;i&=n.pendingLanes,t|=i,e.lanes=t,nm(n,t)}}var Fu={readContext:Ci,useCallback:Sn,useContext:Sn,useEffect:Sn,useImperativeHandle:Sn,useInsertionEffect:Sn,useLayoutEffect:Sn,useMemo:Sn,useReducer:Sn,useRef:Sn,useState:Sn,useDebugValue:Sn,useDeferredValue:Sn,useTransition:Sn,useMutableSource:Sn,useSyncExternalStore:Sn,useId:Sn,unstable_isNewReconciler:!1},US={readContext:Ci,useCallback:function(n,e){return er().memoizedState=[n,e===void 0?null:e],n},useContext:Ci,useEffect:hg,useImperativeHandle:function(n,e,t){return t=t!=null?t.concat([n]):null,ru(4194308,4,Vx.bind(null,e,n),t)},useLayoutEffect:function(n,e){return ru(4194308,4,n,e)},useInsertionEffect:function(n,e){return ru(4,2,n,e)},useMemo:function(n,e){var t=er();return e=e===void 0?null:e,n=n(),t.memoizedState=[n,e],n},useReducer:function(n,e,t){var i=er();return e=t!==void 0?t(e):e,i.memoizedState=i.baseState=e,n={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:n,lastRenderedState:e},i.queue=n,n=n.dispatch=NS.bind(null,Yt,n),[i.memoizedState,n]},useRef:function(n){var e=er();return n={current:n},e.memoizedState=n},useState:ug,useDebugValue:Tm,useDeferredValue:function(n){return er().memoizedState=n},useTransition:function(){var n=ug(!1),e=n[0];return n=IS.bind(null,n[1]),er().memoizedState=n,[e,n]},useMutableSource:function(){},useSyncExternalStore:function(n,e,t){var i=Yt,r=er();if(zt){if(t===void 0)throw Error(be(407));t=t()}else{if(t=e(),hn===null)throw Error(be(349));Bs&30||Ux(i,e,t)}r.memoizedState=t;var s={value:t,getSnapshot:e};return r.queue=s,hg(Ox.bind(null,i,s,n),[n]),i.flags|=2048,yl(9,Fx.bind(null,i,s,t,e),void 0,null),t},useId:function(){var n=er(),e=hn.identifierPrefix;if(zt){var t=xr,i=_r;t=(i&~(1<<32-Xi(i)-1)).toString(32)+t,e=":"+e+"R"+t,t=_l++,0<t&&(e+="H"+t.toString(32)),e+=":"}else t=LS++,e=":"+e+"r"+t.toString(32)+":";return n.memoizedState=e},unstable_isNewReconciler:!1},FS={readContext:Ci,useCallback:Xx,useContext:Ci,useEffect:Em,useImperativeHandle:Wx,useInsertionEffect:Hx,useLayoutEffect:Gx,useMemo:Yx,useReducer:jh,useRef:Bx,useState:function(){return jh(xl)},useDebugValue:Tm,useDeferredValue:function(n){var e=Ri();return qx(e,rn.memoizedState,n)},useTransition:function(){var n=jh(xl)[0],e=Ri().memoizedState;return[n,e]},useMutableSource:Nx,useSyncExternalStore:Dx,useId:$x,unstable_isNewReconciler:!1},OS={readContext:Ci,useCallback:Xx,useContext:Ci,useEffect:Em,useImperativeHandle:Wx,useInsertionEffect:Hx,useLayoutEffect:Gx,useMemo:Yx,useReducer:ef,useRef:Bx,useState:function(){return ef(xl)},useDebugValue:Tm,useDeferredValue:function(n){var e=Ri();return rn===null?e.memoizedState=n:qx(e,rn.memoizedState,n)},useTransition:function(){var n=ef(xl)[0],e=Ri().memoizedState;return[n,e]},useMutableSource:Nx,useSyncExternalStore:Dx,useId:$x,unstable_isNewReconciler:!1};function ki(n,e){if(n&&n.defaultProps){e=qt({},e),n=n.defaultProps;for(var t in n)e[t]===void 0&&(e[t]=n[t]);return e}return e}function Id(n,e,t,i){e=n.memoizedState,t=t(i,e),t=t==null?e:qt({},e,t),n.memoizedState=t,n.lanes===0&&(n.updateQueue.baseState=t)}var uh={isMounted:function(n){return(n=n._reactInternals)?$s(n)===n:!1},enqueueSetState:function(n,e,t){n=n._reactInternals;var i=Xn(),r=ns(n),s=yr(i,r);s.payload=e,t!=null&&(s.callback=t),e=es(n,s,r),e!==null&&(Yi(e,n,r,i),nu(e,n,r))},enqueueReplaceState:function(n,e,t){n=n._reactInternals;var i=Xn(),r=ns(n),s=yr(i,r);s.tag=1,s.payload=e,t!=null&&(s.callback=t),e=es(n,s,r),e!==null&&(Yi(e,n,r,i),nu(e,n,r))},enqueueForceUpdate:function(n,e){n=n._reactInternals;var t=Xn(),i=ns(n),r=yr(t,i);r.tag=2,e!=null&&(r.callback=e),e=es(n,r,i),e!==null&&(Yi(e,n,i,t),nu(e,n,i))}};function fg(n,e,t,i,r,s,o){return n=n.stateNode,typeof n.shouldComponentUpdate=="function"?n.shouldComponentUpdate(i,s,o):e.prototype&&e.prototype.isPureReactComponent?!fl(t,i)||!fl(r,s):!0}function Qx(n,e,t){var i=!1,r=os,s=e.contextType;return typeof s=="object"&&s!==null?s=Ci(s):(r=ei(e)?ks:In.current,i=e.contextTypes,s=(i=i!=null)?Xo(n,r):os),e=new e(t,s),n.memoizedState=e.state!==null&&e.state!==void 0?e.state:null,e.updater=uh,n.stateNode=e,e._reactInternals=n,i&&(n=n.stateNode,n.__reactInternalMemoizedUnmaskedChildContext=r,n.__reactInternalMemoizedMaskedChildContext=s),e}function dg(n,e,t,i){n=e.state,typeof e.componentWillReceiveProps=="function"&&e.componentWillReceiveProps(t,i),typeof e.UNSAFE_componentWillReceiveProps=="function"&&e.UNSAFE_componentWillReceiveProps(t,i),e.state!==n&&uh.enqueueReplaceState(e,e.state,null)}function Nd(n,e,t,i){var r=n.stateNode;r.props=t,r.state=n.memoizedState,r.refs={},vm(n);var s=e.contextType;typeof s=="object"&&s!==null?r.context=Ci(s):(s=ei(e)?ks:In.current,r.context=Xo(n,s)),r.state=n.memoizedState,s=e.getDerivedStateFromProps,typeof s=="function"&&(Id(n,e,s,t),r.state=n.memoizedState),typeof e.getDerivedStateFromProps=="function"||typeof r.getSnapshotBeforeUpdate=="function"||typeof r.UNSAFE_componentWillMount!="function"&&typeof r.componentWillMount!="function"||(e=r.state,typeof r.componentWillMount=="function"&&r.componentWillMount(),typeof r.UNSAFE_componentWillMount=="function"&&r.UNSAFE_componentWillMount(),e!==r.state&&uh.enqueueReplaceState(r,r.state,null),Nu(n,t,r,i),r.state=n.memoizedState),typeof r.componentDidMount=="function"&&(n.flags|=4194308)}function Ko(n,e){try{var t="",i=e;do t+=hM(i),i=i.return;while(i);var r=t}catch(s){r=`
Error generating stack: `+s.message+`
`+s.stack}return{value:n,source:e,stack:r,digest:null}}function tf(n,e,t){return{value:n,source:null,stack:t??null,digest:e??null}}function Dd(n,e){try{console.error(e.value)}catch(t){setTimeout(function(){throw t})}}var kS=typeof WeakMap=="function"?WeakMap:Map;function jx(n,e,t){t=yr(-1,t),t.tag=3,t.payload={element:null};var i=e.value;return t.callback=function(){ku||(ku=!0,Wd=i),Dd(n,e)},t}function e1(n,e,t){t=yr(-1,t),t.tag=3;var i=n.type.getDerivedStateFromError;if(typeof i=="function"){var r=e.value;t.payload=function(){return i(r)},t.callback=function(){Dd(n,e)}}var s=n.stateNode;return s!==null&&typeof s.componentDidCatch=="function"&&(t.callback=function(){Dd(n,e),typeof i!="function"&&(ts===null?ts=new Set([this]):ts.add(this));var o=e.stack;this.componentDidCatch(e.value,{componentStack:o!==null?o:""})}),t}function pg(n,e,t){var i=n.pingCache;if(i===null){i=n.pingCache=new kS;var r=new Set;i.set(e,r)}else r=i.get(e),r===void 0&&(r=new Set,i.set(e,r));r.has(t)||(r.add(t),n=QS.bind(null,n,e,t),e.then(n,n))}function mg(n){do{var e;if((e=n.tag===13)&&(e=n.memoizedState,e=e!==null?e.dehydrated!==null:!0),e)return n;n=n.return}while(n!==null);return null}function gg(n,e,t,i,r){return n.mode&1?(n.flags|=65536,n.lanes=r,n):(n===e?n.flags|=65536:(n.flags|=128,t.flags|=131072,t.flags&=-52805,t.tag===1&&(t.alternate===null?t.tag=17:(e=yr(-1,1),e.tag=2,es(t,e,1))),t.lanes|=1),n)}var zS=br.ReactCurrentOwner,Qn=!1;function Vn(n,e,t,i){e.child=n===null?Rx(e,null,t,i):qo(e,n.child,t,i)}function vg(n,e,t,i,r){t=t.render;var s=e.ref;return Ho(e,r),i=Sm(n,e,t,i,s,r),t=wm(),n!==null&&!Qn?(e.updateQueue=n.updateQueue,e.flags&=-2053,n.lanes&=~r,Ar(n,e,r)):(zt&&t&&um(e),e.flags|=1,Vn(n,e,i,r),e.child)}function _g(n,e,t,i,r){if(n===null){var s=t.type;return typeof s=="function"&&!Nm(s)&&s.defaultProps===void 0&&t.compare===null&&t.defaultProps===void 0?(e.tag=15,e.type=s,t1(n,e,s,i,r)):(n=lu(t.type,null,i,e,e.mode,r),n.ref=e.ref,n.return=e,e.child=n)}if(s=n.child,!(n.lanes&r)){var o=s.memoizedProps;if(t=t.compare,t=t!==null?t:fl,t(o,i)&&n.ref===e.ref)return Ar(n,e,r)}return e.flags|=1,n=is(s,i),n.ref=e.ref,n.return=e,e.child=n}function t1(n,e,t,i,r){if(n!==null){var s=n.memoizedProps;if(fl(s,i)&&n.ref===e.ref)if(Qn=!1,e.pendingProps=i=s,(n.lanes&r)!==0)n.flags&131072&&(Qn=!0);else return e.lanes=n.lanes,Ar(n,e,r)}return Ud(n,e,t,i,r)}function n1(n,e,t){var i=e.pendingProps,r=i.children,s=n!==null?n.memoizedState:null;if(i.mode==="hidden")if(!(e.mode&1))e.memoizedState={baseLanes:0,cachePool:null,transitions:null},Dt(Uo,ai),ai|=t;else{if(!(t&1073741824))return n=s!==null?s.baseLanes|t:t,e.lanes=e.childLanes=1073741824,e.memoizedState={baseLanes:n,cachePool:null,transitions:null},e.updateQueue=null,Dt(Uo,ai),ai|=n,null;e.memoizedState={baseLanes:0,cachePool:null,transitions:null},i=s!==null?s.baseLanes:t,Dt(Uo,ai),ai|=i}else s!==null?(i=s.baseLanes|t,e.memoizedState=null):i=t,Dt(Uo,ai),ai|=i;return Vn(n,e,r,t),e.child}function i1(n,e){var t=e.ref;(n===null&&t!==null||n!==null&&n.ref!==t)&&(e.flags|=512,e.flags|=2097152)}function Ud(n,e,t,i,r){var s=ei(t)?ks:In.current;return s=Xo(e,s),Ho(e,r),t=Sm(n,e,t,i,s,r),i=wm(),n!==null&&!Qn?(e.updateQueue=n.updateQueue,e.flags&=-2053,n.lanes&=~r,Ar(n,e,r)):(zt&&i&&um(e),e.flags|=1,Vn(n,e,t,r),e.child)}function xg(n,e,t,i,r){if(ei(t)){var s=!0;Cu(e)}else s=!1;if(Ho(e,r),e.stateNode===null)su(n,e),Qx(e,t,i),Nd(e,t,i,r),i=!0;else if(n===null){var o=e.stateNode,a=e.memoizedProps;o.props=a;var l=o.context,c=t.contextType;typeof c=="object"&&c!==null?c=Ci(c):(c=ei(t)?ks:In.current,c=Xo(e,c));var u=t.getDerivedStateFromProps,h=typeof u=="function"||typeof o.getSnapshotBeforeUpdate=="function";h||typeof o.UNSAFE_componentWillReceiveProps!="function"&&typeof o.componentWillReceiveProps!="function"||(a!==i||l!==c)&&dg(e,o,i,c),Br=!1;var f=e.memoizedState;o.state=f,Nu(e,i,o,r),l=e.memoizedState,a!==i||f!==l||jn.current||Br?(typeof u=="function"&&(Id(e,t,u,i),l=e.memoizedState),(a=Br||fg(e,t,a,i,f,l,c))?(h||typeof o.UNSAFE_componentWillMount!="function"&&typeof o.componentWillMount!="function"||(typeof o.componentWillMount=="function"&&o.componentWillMount(),typeof o.UNSAFE_componentWillMount=="function"&&o.UNSAFE_componentWillMount()),typeof o.componentDidMount=="function"&&(e.flags|=4194308)):(typeof o.componentDidMount=="function"&&(e.flags|=4194308),e.memoizedProps=i,e.memoizedState=l),o.props=i,o.state=l,o.context=c,i=a):(typeof o.componentDidMount=="function"&&(e.flags|=4194308),i=!1)}else{o=e.stateNode,Lx(n,e),a=e.memoizedProps,c=e.type===e.elementType?a:ki(e.type,a),o.props=c,h=e.pendingProps,f=o.context,l=t.contextType,typeof l=="object"&&l!==null?l=Ci(l):(l=ei(t)?ks:In.current,l=Xo(e,l));var p=t.getDerivedStateFromProps;(u=typeof p=="function"||typeof o.getSnapshotBeforeUpdate=="function")||typeof o.UNSAFE_componentWillReceiveProps!="function"&&typeof o.componentWillReceiveProps!="function"||(a!==h||f!==l)&&dg(e,o,i,l),Br=!1,f=e.memoizedState,o.state=f,Nu(e,i,o,r);var g=e.memoizedState;a!==h||f!==g||jn.current||Br?(typeof p=="function"&&(Id(e,t,p,i),g=e.memoizedState),(c=Br||fg(e,t,c,i,f,g,l)||!1)?(u||typeof o.UNSAFE_componentWillUpdate!="function"&&typeof o.componentWillUpdate!="function"||(typeof o.componentWillUpdate=="function"&&o.componentWillUpdate(i,g,l),typeof o.UNSAFE_componentWillUpdate=="function"&&o.UNSAFE_componentWillUpdate(i,g,l)),typeof o.componentDidUpdate=="function"&&(e.flags|=4),typeof o.getSnapshotBeforeUpdate=="function"&&(e.flags|=1024)):(typeof o.componentDidUpdate!="function"||a===n.memoizedProps&&f===n.memoizedState||(e.flags|=4),typeof o.getSnapshotBeforeUpdate!="function"||a===n.memoizedProps&&f===n.memoizedState||(e.flags|=1024),e.memoizedProps=i,e.memoizedState=g),o.props=i,o.state=g,o.context=l,i=c):(typeof o.componentDidUpdate!="function"||a===n.memoizedProps&&f===n.memoizedState||(e.flags|=4),typeof o.getSnapshotBeforeUpdate!="function"||a===n.memoizedProps&&f===n.memoizedState||(e.flags|=1024),i=!1)}return Fd(n,e,t,i,s,r)}function Fd(n,e,t,i,r,s){i1(n,e);var o=(e.flags&128)!==0;if(!i&&!o)return r&&rg(e,t,!1),Ar(n,e,s);i=e.stateNode,zS.current=e;var a=o&&typeof t.getDerivedStateFromError!="function"?null:i.render();return e.flags|=1,n!==null&&o?(e.child=qo(e,n.child,null,s),e.child=qo(e,null,a,s)):Vn(n,e,a,s),e.memoizedState=i.state,r&&rg(e,t,!0),e.child}function r1(n){var e=n.stateNode;e.pendingContext?ig(n,e.pendingContext,e.pendingContext!==e.context):e.context&&ig(n,e.context,!1),_m(n,e.containerInfo)}function yg(n,e,t,i,r){return Yo(),fm(r),e.flags|=256,Vn(n,e,t,i),e.child}var Od={dehydrated:null,treeContext:null,retryLane:0};function kd(n){return{baseLanes:n,cachePool:null,transitions:null}}function s1(n,e,t){var i=e.pendingProps,r=Wt.current,s=!1,o=(e.flags&128)!==0,a;if((a=o)||(a=n!==null&&n.memoizedState===null?!1:(r&2)!==0),a?(s=!0,e.flags&=-129):(n===null||n.memoizedState!==null)&&(r|=1),Dt(Wt,r&1),n===null)return Pd(e),n=e.memoizedState,n!==null&&(n=n.dehydrated,n!==null)?(e.mode&1?n.data==="$!"?e.lanes=8:e.lanes=1073741824:e.lanes=1,null):(o=i.children,n=i.fallback,s?(i=e.mode,s=e.child,o={mode:"hidden",children:o},!(i&1)&&s!==null?(s.childLanes=0,s.pendingProps=o):s=dh(o,i,0,null),n=Ds(n,i,t,null),s.return=e,n.return=e,s.sibling=n,e.child=s,e.child.memoizedState=kd(t),e.memoizedState=Od,n):Am(e,o));if(r=n.memoizedState,r!==null&&(a=r.dehydrated,a!==null))return BS(n,e,o,i,a,r,t);if(s){s=i.fallback,o=e.mode,r=n.child,a=r.sibling;var l={mode:"hidden",children:i.children};return!(o&1)&&e.child!==r?(i=e.child,i.childLanes=0,i.pendingProps=l,e.deletions=null):(i=is(r,l),i.subtreeFlags=r.subtreeFlags&14680064),a!==null?s=is(a,s):(s=Ds(s,o,t,null),s.flags|=2),s.return=e,i.return=e,i.sibling=s,e.child=i,i=s,s=e.child,o=n.child.memoizedState,o=o===null?kd(t):{baseLanes:o.baseLanes|t,cachePool:null,transitions:o.transitions},s.memoizedState=o,s.childLanes=n.childLanes&~t,e.memoizedState=Od,i}return s=n.child,n=s.sibling,i=is(s,{mode:"visible",children:i.children}),!(e.mode&1)&&(i.lanes=t),i.return=e,i.sibling=null,n!==null&&(t=e.deletions,t===null?(e.deletions=[n],e.flags|=16):t.push(n)),e.child=i,e.memoizedState=null,i}function Am(n,e){return e=dh({mode:"visible",children:e},n.mode,0,null),e.return=n,n.child=e}function ac(n,e,t,i){return i!==null&&fm(i),qo(e,n.child,null,t),n=Am(e,e.pendingProps.children),n.flags|=2,e.memoizedState=null,n}function BS(n,e,t,i,r,s,o){if(t)return e.flags&256?(e.flags&=-257,i=tf(Error(be(422))),ac(n,e,o,i)):e.memoizedState!==null?(e.child=n.child,e.flags|=128,null):(s=i.fallback,r=e.mode,i=dh({mode:"visible",children:i.children},r,0,null),s=Ds(s,r,o,null),s.flags|=2,i.return=e,s.return=e,i.sibling=s,e.child=i,e.mode&1&&qo(e,n.child,null,o),e.child.memoizedState=kd(o),e.memoizedState=Od,s);if(!(e.mode&1))return ac(n,e,o,null);if(r.data==="$!"){if(i=r.nextSibling&&r.nextSibling.dataset,i)var a=i.dgst;return i=a,s=Error(be(419)),i=tf(s,i,void 0),ac(n,e,o,i)}if(a=(o&n.childLanes)!==0,Qn||a){if(i=hn,i!==null){switch(o&-o){case 4:r=2;break;case 16:r=8;break;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:r=32;break;case 536870912:r=268435456;break;default:r=0}r=r&(i.suspendedLanes|o)?0:r,r!==0&&r!==s.retryLane&&(s.retryLane=r,Tr(n,r),Yi(i,n,r,-1))}return Im(),i=tf(Error(be(421))),ac(n,e,o,i)}return r.data==="$?"?(e.flags|=128,e.child=n.child,e=jS.bind(null,n),r._reactRetry=e,null):(n=s.treeContext,ui=jr(r.nextSibling),fi=e,zt=!0,Bi=null,n!==null&&(Si[wi++]=_r,Si[wi++]=xr,Si[wi++]=zs,_r=n.id,xr=n.overflow,zs=e),e=Am(e,i.children),e.flags|=4096,e)}function Mg(n,e,t){n.lanes|=e;var i=n.alternate;i!==null&&(i.lanes|=e),Ld(n.return,e,t)}function nf(n,e,t,i,r){var s=n.memoizedState;s===null?n.memoizedState={isBackwards:e,rendering:null,renderingStartTime:0,last:i,tail:t,tailMode:r}:(s.isBackwards=e,s.rendering=null,s.renderingStartTime=0,s.last=i,s.tail=t,s.tailMode=r)}function o1(n,e,t){var i=e.pendingProps,r=i.revealOrder,s=i.tail;if(Vn(n,e,i.children,t),i=Wt.current,i&2)i=i&1|2,e.flags|=128;else{if(n!==null&&n.flags&128)e:for(n=e.child;n!==null;){if(n.tag===13)n.memoizedState!==null&&Mg(n,t,e);else if(n.tag===19)Mg(n,t,e);else if(n.child!==null){n.child.return=n,n=n.child;continue}if(n===e)break e;for(;n.sibling===null;){if(n.return===null||n.return===e)break e;n=n.return}n.sibling.return=n.return,n=n.sibling}i&=1}if(Dt(Wt,i),!(e.mode&1))e.memoizedState=null;else switch(r){case"forwards":for(t=e.child,r=null;t!==null;)n=t.alternate,n!==null&&Du(n)===null&&(r=t),t=t.sibling;t=r,t===null?(r=e.child,e.child=null):(r=t.sibling,t.sibling=null),nf(e,!1,r,t,s);break;case"backwards":for(t=null,r=e.child,e.child=null;r!==null;){if(n=r.alternate,n!==null&&Du(n)===null){e.child=r;break}n=r.sibling,r.sibling=t,t=r,r=n}nf(e,!0,t,null,s);break;case"together":nf(e,!1,null,null,void 0);break;default:e.memoizedState=null}return e.child}function su(n,e){!(e.mode&1)&&n!==null&&(n.alternate=null,e.alternate=null,e.flags|=2)}function Ar(n,e,t){if(n!==null&&(e.dependencies=n.dependencies),Hs|=e.lanes,!(t&e.childLanes))return null;if(n!==null&&e.child!==n.child)throw Error(be(153));if(e.child!==null){for(n=e.child,t=is(n,n.pendingProps),e.child=t,t.return=e;n.sibling!==null;)n=n.sibling,t=t.sibling=is(n,n.pendingProps),t.return=e;t.sibling=null}return e.child}function HS(n,e,t){switch(e.tag){case 3:r1(e),Yo();break;case 5:Ix(e);break;case 1:ei(e.type)&&Cu(e);break;case 4:_m(e,e.stateNode.containerInfo);break;case 10:var i=e.type._context,r=e.memoizedProps.value;Dt(Lu,i._currentValue),i._currentValue=r;break;case 13:if(i=e.memoizedState,i!==null)return i.dehydrated!==null?(Dt(Wt,Wt.current&1),e.flags|=128,null):t&e.child.childLanes?s1(n,e,t):(Dt(Wt,Wt.current&1),n=Ar(n,e,t),n!==null?n.sibling:null);Dt(Wt,Wt.current&1);break;case 19:if(i=(t&e.childLanes)!==0,n.flags&128){if(i)return o1(n,e,t);e.flags|=128}if(r=e.memoizedState,r!==null&&(r.rendering=null,r.tail=null,r.lastEffect=null),Dt(Wt,Wt.current),i)break;return null;case 22:case 23:return e.lanes=0,n1(n,e,t)}return Ar(n,e,t)}var a1,zd,l1,c1;a1=function(n,e){for(var t=e.child;t!==null;){if(t.tag===5||t.tag===6)n.appendChild(t.stateNode);else if(t.tag!==4&&t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return;t=t.return}t.sibling.return=t.return,t=t.sibling}};zd=function(){};l1=function(n,e,t,i){var r=n.memoizedProps;if(r!==i){n=e.stateNode,Is(rr.current);var s=null;switch(t){case"input":r=ad(n,r),i=ad(n,i),s=[];break;case"select":r=qt({},r,{value:void 0}),i=qt({},i,{value:void 0}),s=[];break;case"textarea":r=ud(n,r),i=ud(n,i),s=[];break;default:typeof r.onClick!="function"&&typeof i.onClick=="function"&&(n.onclick=Au)}fd(t,i);var o;t=null;for(c in r)if(!i.hasOwnProperty(c)&&r.hasOwnProperty(c)&&r[c]!=null)if(c==="style"){var a=r[c];for(o in a)a.hasOwnProperty(o)&&(t||(t={}),t[o]="")}else c!=="dangerouslySetInnerHTML"&&c!=="children"&&c!=="suppressContentEditableWarning"&&c!=="suppressHydrationWarning"&&c!=="autoFocus"&&(sl.hasOwnProperty(c)?s||(s=[]):(s=s||[]).push(c,null));for(c in i){var l=i[c];if(a=r!=null?r[c]:void 0,i.hasOwnProperty(c)&&l!==a&&(l!=null||a!=null))if(c==="style")if(a){for(o in a)!a.hasOwnProperty(o)||l&&l.hasOwnProperty(o)||(t||(t={}),t[o]="");for(o in l)l.hasOwnProperty(o)&&a[o]!==l[o]&&(t||(t={}),t[o]=l[o])}else t||(s||(s=[]),s.push(c,t)),t=l;else c==="dangerouslySetInnerHTML"?(l=l?l.__html:void 0,a=a?a.__html:void 0,l!=null&&a!==l&&(s=s||[]).push(c,l)):c==="children"?typeof l!="string"&&typeof l!="number"||(s=s||[]).push(c,""+l):c!=="suppressContentEditableWarning"&&c!=="suppressHydrationWarning"&&(sl.hasOwnProperty(c)?(l!=null&&c==="onScroll"&&Ut("scroll",n),s||a===l||(s=[])):(s=s||[]).push(c,l))}t&&(s=s||[]).push("style",t);var c=s;(e.updateQueue=c)&&(e.flags|=4)}};c1=function(n,e,t,i){t!==i&&(e.flags|=4)};function xa(n,e){if(!zt)switch(n.tailMode){case"hidden":e=n.tail;for(var t=null;e!==null;)e.alternate!==null&&(t=e),e=e.sibling;t===null?n.tail=null:t.sibling=null;break;case"collapsed":t=n.tail;for(var i=null;t!==null;)t.alternate!==null&&(i=t),t=t.sibling;i===null?e||n.tail===null?n.tail=null:n.tail.sibling=null:i.sibling=null}}function wn(n){var e=n.alternate!==null&&n.alternate.child===n.child,t=0,i=0;if(e)for(var r=n.child;r!==null;)t|=r.lanes|r.childLanes,i|=r.subtreeFlags&14680064,i|=r.flags&14680064,r.return=n,r=r.sibling;else for(r=n.child;r!==null;)t|=r.lanes|r.childLanes,i|=r.subtreeFlags,i|=r.flags,r.return=n,r=r.sibling;return n.subtreeFlags|=i,n.childLanes=t,e}function GS(n,e,t){var i=e.pendingProps;switch(hm(e),e.tag){case 2:case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return wn(e),null;case 1:return ei(e.type)&&bu(),wn(e),null;case 3:return i=e.stateNode,$o(),Ot(jn),Ot(In),ym(),i.pendingContext&&(i.context=i.pendingContext,i.pendingContext=null),(n===null||n.child===null)&&(sc(e)?e.flags|=4:n===null||n.memoizedState.isDehydrated&&!(e.flags&256)||(e.flags|=1024,Bi!==null&&(qd(Bi),Bi=null))),zd(n,e),wn(e),null;case 5:xm(e);var r=Is(vl.current);if(t=e.type,n!==null&&e.stateNode!=null)l1(n,e,t,i,r),n.ref!==e.ref&&(e.flags|=512,e.flags|=2097152);else{if(!i){if(e.stateNode===null)throw Error(be(166));return wn(e),null}if(n=Is(rr.current),sc(e)){i=e.stateNode,t=e.type;var s=e.memoizedProps;switch(i[nr]=e,i[ml]=s,n=(e.mode&1)!==0,t){case"dialog":Ut("cancel",i),Ut("close",i);break;case"iframe":case"object":case"embed":Ut("load",i);break;case"video":case"audio":for(r=0;r<ka.length;r++)Ut(ka[r],i);break;case"source":Ut("error",i);break;case"img":case"image":case"link":Ut("error",i),Ut("load",i);break;case"details":Ut("toggle",i);break;case"input":P0(i,s),Ut("invalid",i);break;case"select":i._wrapperState={wasMultiple:!!s.multiple},Ut("invalid",i);break;case"textarea":I0(i,s),Ut("invalid",i)}fd(t,s),r=null;for(var o in s)if(s.hasOwnProperty(o)){var a=s[o];o==="children"?typeof a=="string"?i.textContent!==a&&(s.suppressHydrationWarning!==!0&&rc(i.textContent,a,n),r=["children",a]):typeof a=="number"&&i.textContent!==""+a&&(s.suppressHydrationWarning!==!0&&rc(i.textContent,a,n),r=["children",""+a]):sl.hasOwnProperty(o)&&a!=null&&o==="onScroll"&&Ut("scroll",i)}switch(t){case"input":Zl(i),L0(i,s,!0);break;case"textarea":Zl(i),N0(i);break;case"select":case"option":break;default:typeof s.onClick=="function"&&(i.onclick=Au)}i=r,e.updateQueue=i,i!==null&&(e.flags|=4)}else{o=r.nodeType===9?r:r.ownerDocument,n==="http://www.w3.org/1999/xhtml"&&(n=O_(t)),n==="http://www.w3.org/1999/xhtml"?t==="script"?(n=o.createElement("div"),n.innerHTML="<script><\/script>",n=n.removeChild(n.firstChild)):typeof i.is=="string"?n=o.createElement(t,{is:i.is}):(n=o.createElement(t),t==="select"&&(o=n,i.multiple?o.multiple=!0:i.size&&(o.size=i.size))):n=o.createElementNS(n,t),n[nr]=e,n[ml]=i,a1(n,e,!1,!1),e.stateNode=n;e:{switch(o=dd(t,i),t){case"dialog":Ut("cancel",n),Ut("close",n),r=i;break;case"iframe":case"object":case"embed":Ut("load",n),r=i;break;case"video":case"audio":for(r=0;r<ka.length;r++)Ut(ka[r],n);r=i;break;case"source":Ut("error",n),r=i;break;case"img":case"image":case"link":Ut("error",n),Ut("load",n),r=i;break;case"details":Ut("toggle",n),r=i;break;case"input":P0(n,i),r=ad(n,i),Ut("invalid",n);break;case"option":r=i;break;case"select":n._wrapperState={wasMultiple:!!i.multiple},r=qt({},i,{value:void 0}),Ut("invalid",n);break;case"textarea":I0(n,i),r=ud(n,i),Ut("invalid",n);break;default:r=i}fd(t,r),a=r;for(s in a)if(a.hasOwnProperty(s)){var l=a[s];s==="style"?B_(n,l):s==="dangerouslySetInnerHTML"?(l=l?l.__html:void 0,l!=null&&k_(n,l)):s==="children"?typeof l=="string"?(t!=="textarea"||l!=="")&&ol(n,l):typeof l=="number"&&ol(n,""+l):s!=="suppressContentEditableWarning"&&s!=="suppressHydrationWarning"&&s!=="autoFocus"&&(sl.hasOwnProperty(s)?l!=null&&s==="onScroll"&&Ut("scroll",n):l!=null&&Zp(n,s,l,o))}switch(t){case"input":Zl(n),L0(n,i,!1);break;case"textarea":Zl(n),N0(n);break;case"option":i.value!=null&&n.setAttribute("value",""+ss(i.value));break;case"select":n.multiple=!!i.multiple,s=i.value,s!=null?Oo(n,!!i.multiple,s,!1):i.defaultValue!=null&&Oo(n,!!i.multiple,i.defaultValue,!0);break;default:typeof r.onClick=="function"&&(n.onclick=Au)}switch(t){case"button":case"input":case"select":case"textarea":i=!!i.autoFocus;break e;case"img":i=!0;break e;default:i=!1}}i&&(e.flags|=4)}e.ref!==null&&(e.flags|=512,e.flags|=2097152)}return wn(e),null;case 6:if(n&&e.stateNode!=null)c1(n,e,n.memoizedProps,i);else{if(typeof i!="string"&&e.stateNode===null)throw Error(be(166));if(t=Is(vl.current),Is(rr.current),sc(e)){if(i=e.stateNode,t=e.memoizedProps,i[nr]=e,(s=i.nodeValue!==t)&&(n=fi,n!==null))switch(n.tag){case 3:rc(i.nodeValue,t,(n.mode&1)!==0);break;case 5:n.memoizedProps.suppressHydrationWarning!==!0&&rc(i.nodeValue,t,(n.mode&1)!==0)}s&&(e.flags|=4)}else i=(t.nodeType===9?t:t.ownerDocument).createTextNode(i),i[nr]=e,e.stateNode=i}return wn(e),null;case 13:if(Ot(Wt),i=e.memoizedState,n===null||n.memoizedState!==null&&n.memoizedState.dehydrated!==null){if(zt&&ui!==null&&e.mode&1&&!(e.flags&128))bx(),Yo(),e.flags|=98560,s=!1;else if(s=sc(e),i!==null&&i.dehydrated!==null){if(n===null){if(!s)throw Error(be(318));if(s=e.memoizedState,s=s!==null?s.dehydrated:null,!s)throw Error(be(317));s[nr]=e}else Yo(),!(e.flags&128)&&(e.memoizedState=null),e.flags|=4;wn(e),s=!1}else Bi!==null&&(qd(Bi),Bi=null),s=!0;if(!s)return e.flags&65536?e:null}return e.flags&128?(e.lanes=t,e):(i=i!==null,i!==(n!==null&&n.memoizedState!==null)&&i&&(e.child.flags|=8192,e.mode&1&&(n===null||Wt.current&1?sn===0&&(sn=3):Im())),e.updateQueue!==null&&(e.flags|=4),wn(e),null);case 4:return $o(),zd(n,e),n===null&&dl(e.stateNode.containerInfo),wn(e),null;case 10:return mm(e.type._context),wn(e),null;case 17:return ei(e.type)&&bu(),wn(e),null;case 19:if(Ot(Wt),s=e.memoizedState,s===null)return wn(e),null;if(i=(e.flags&128)!==0,o=s.rendering,o===null)if(i)xa(s,!1);else{if(sn!==0||n!==null&&n.flags&128)for(n=e.child;n!==null;){if(o=Du(n),o!==null){for(e.flags|=128,xa(s,!1),i=o.updateQueue,i!==null&&(e.updateQueue=i,e.flags|=4),e.subtreeFlags=0,i=t,t=e.child;t!==null;)s=t,n=i,s.flags&=14680066,o=s.alternate,o===null?(s.childLanes=0,s.lanes=n,s.child=null,s.subtreeFlags=0,s.memoizedProps=null,s.memoizedState=null,s.updateQueue=null,s.dependencies=null,s.stateNode=null):(s.childLanes=o.childLanes,s.lanes=o.lanes,s.child=o.child,s.subtreeFlags=0,s.deletions=null,s.memoizedProps=o.memoizedProps,s.memoizedState=o.memoizedState,s.updateQueue=o.updateQueue,s.type=o.type,n=o.dependencies,s.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext}),t=t.sibling;return Dt(Wt,Wt.current&1|2),e.child}n=n.sibling}s.tail!==null&&Qt()>Zo&&(e.flags|=128,i=!0,xa(s,!1),e.lanes=4194304)}else{if(!i)if(n=Du(o),n!==null){if(e.flags|=128,i=!0,t=n.updateQueue,t!==null&&(e.updateQueue=t,e.flags|=4),xa(s,!0),s.tail===null&&s.tailMode==="hidden"&&!o.alternate&&!zt)return wn(e),null}else 2*Qt()-s.renderingStartTime>Zo&&t!==1073741824&&(e.flags|=128,i=!0,xa(s,!1),e.lanes=4194304);s.isBackwards?(o.sibling=e.child,e.child=o):(t=s.last,t!==null?t.sibling=o:e.child=o,s.last=o)}return s.tail!==null?(e=s.tail,s.rendering=e,s.tail=e.sibling,s.renderingStartTime=Qt(),e.sibling=null,t=Wt.current,Dt(Wt,i?t&1|2:t&1),e):(wn(e),null);case 22:case 23:return Lm(),i=e.memoizedState!==null,n!==null&&n.memoizedState!==null!==i&&(e.flags|=8192),i&&e.mode&1?ai&1073741824&&(wn(e),e.subtreeFlags&6&&(e.flags|=8192)):wn(e),null;case 24:return null;case 25:return null}throw Error(be(156,e.tag))}function VS(n,e){switch(hm(e),e.tag){case 1:return ei(e.type)&&bu(),n=e.flags,n&65536?(e.flags=n&-65537|128,e):null;case 3:return $o(),Ot(jn),Ot(In),ym(),n=e.flags,n&65536&&!(n&128)?(e.flags=n&-65537|128,e):null;case 5:return xm(e),null;case 13:if(Ot(Wt),n=e.memoizedState,n!==null&&n.dehydrated!==null){if(e.alternate===null)throw Error(be(340));Yo()}return n=e.flags,n&65536?(e.flags=n&-65537|128,e):null;case 19:return Ot(Wt),null;case 4:return $o(),null;case 10:return mm(e.type._context),null;case 22:case 23:return Lm(),null;case 24:return null;default:return null}}var lc=!1,bn=!1,WS=typeof WeakSet=="function"?WeakSet:Set,qe=null;function Do(n,e){var t=n.ref;if(t!==null)if(typeof t=="function")try{t(null)}catch(i){Kt(n,e,i)}else t.current=null}function Bd(n,e,t){try{t()}catch(i){Kt(n,e,i)}}var Sg=!1;function XS(n,e){if(wd=wu,n=px(),cm(n)){if("selectionStart"in n)var t={start:n.selectionStart,end:n.selectionEnd};else e:{t=(t=n.ownerDocument)&&t.defaultView||window;var i=t.getSelection&&t.getSelection();if(i&&i.rangeCount!==0){t=i.anchorNode;var r=i.anchorOffset,s=i.focusNode;i=i.focusOffset;try{t.nodeType,s.nodeType}catch{t=null;break e}var o=0,a=-1,l=-1,c=0,u=0,h=n,f=null;t:for(;;){for(var p;h!==t||r!==0&&h.nodeType!==3||(a=o+r),h!==s||i!==0&&h.nodeType!==3||(l=o+i),h.nodeType===3&&(o+=h.nodeValue.length),(p=h.firstChild)!==null;)f=h,h=p;for(;;){if(h===n)break t;if(f===t&&++c===r&&(a=o),f===s&&++u===i&&(l=o),(p=h.nextSibling)!==null)break;h=f,f=h.parentNode}h=p}t=a===-1||l===-1?null:{start:a,end:l}}else t=null}t=t||{start:0,end:0}}else t=null;for(Ed={focusedElem:n,selectionRange:t},wu=!1,qe=e;qe!==null;)if(e=qe,n=e.child,(e.subtreeFlags&1028)!==0&&n!==null)n.return=e,qe=n;else for(;qe!==null;){e=qe;try{var g=e.alternate;if(e.flags&1024)switch(e.tag){case 0:case 11:case 15:break;case 1:if(g!==null){var M=g.memoizedProps,v=g.memoizedState,d=e.stateNode,m=d.getSnapshotBeforeUpdate(e.elementType===e.type?M:ki(e.type,M),v);d.__reactInternalSnapshotBeforeUpdate=m}break;case 3:var _=e.stateNode.containerInfo;_.nodeType===1?_.textContent="":_.nodeType===9&&_.documentElement&&_.removeChild(_.documentElement);break;case 5:case 6:case 4:case 17:break;default:throw Error(be(163))}}catch(x){Kt(e,e.return,x)}if(n=e.sibling,n!==null){n.return=e.return,qe=n;break}qe=e.return}return g=Sg,Sg=!1,g}function Za(n,e,t){var i=e.updateQueue;if(i=i!==null?i.lastEffect:null,i!==null){var r=i=i.next;do{if((r.tag&n)===n){var s=r.destroy;r.destroy=void 0,s!==void 0&&Bd(e,t,s)}r=r.next}while(r!==i)}}function hh(n,e){if(e=e.updateQueue,e=e!==null?e.lastEffect:null,e!==null){var t=e=e.next;do{if((t.tag&n)===n){var i=t.create;t.destroy=i()}t=t.next}while(t!==e)}}function Hd(n){var e=n.ref;if(e!==null){var t=n.stateNode;switch(n.tag){case 5:n=t;break;default:n=t}typeof e=="function"?e(n):e.current=n}}function u1(n){var e=n.alternate;e!==null&&(n.alternate=null,u1(e)),n.child=null,n.deletions=null,n.sibling=null,n.tag===5&&(e=n.stateNode,e!==null&&(delete e[nr],delete e[ml],delete e[bd],delete e[bS],delete e[CS])),n.stateNode=null,n.return=null,n.dependencies=null,n.memoizedProps=null,n.memoizedState=null,n.pendingProps=null,n.stateNode=null,n.updateQueue=null}function h1(n){return n.tag===5||n.tag===3||n.tag===4}function wg(n){e:for(;;){for(;n.sibling===null;){if(n.return===null||h1(n.return))return null;n=n.return}for(n.sibling.return=n.return,n=n.sibling;n.tag!==5&&n.tag!==6&&n.tag!==18;){if(n.flags&2||n.child===null||n.tag===4)continue e;n.child.return=n,n=n.child}if(!(n.flags&2))return n.stateNode}}function Gd(n,e,t){var i=n.tag;if(i===5||i===6)n=n.stateNode,e?t.nodeType===8?t.parentNode.insertBefore(n,e):t.insertBefore(n,e):(t.nodeType===8?(e=t.parentNode,e.insertBefore(n,t)):(e=t,e.appendChild(n)),t=t._reactRootContainer,t!=null||e.onclick!==null||(e.onclick=Au));else if(i!==4&&(n=n.child,n!==null))for(Gd(n,e,t),n=n.sibling;n!==null;)Gd(n,e,t),n=n.sibling}function Vd(n,e,t){var i=n.tag;if(i===5||i===6)n=n.stateNode,e?t.insertBefore(n,e):t.appendChild(n);else if(i!==4&&(n=n.child,n!==null))for(Vd(n,e,t),n=n.sibling;n!==null;)Vd(n,e,t),n=n.sibling}var mn=null,zi=!1;function Pr(n,e,t){for(t=t.child;t!==null;)f1(n,e,t),t=t.sibling}function f1(n,e,t){if(ir&&typeof ir.onCommitFiberUnmount=="function")try{ir.onCommitFiberUnmount(ih,t)}catch{}switch(t.tag){case 5:bn||Do(t,e);case 6:var i=mn,r=zi;mn=null,Pr(n,e,t),mn=i,zi=r,mn!==null&&(zi?(n=mn,t=t.stateNode,n.nodeType===8?n.parentNode.removeChild(t):n.removeChild(t)):mn.removeChild(t.stateNode));break;case 18:mn!==null&&(zi?(n=mn,t=t.stateNode,n.nodeType===8?Kh(n.parentNode,t):n.nodeType===1&&Kh(n,t),ul(n)):Kh(mn,t.stateNode));break;case 4:i=mn,r=zi,mn=t.stateNode.containerInfo,zi=!0,Pr(n,e,t),mn=i,zi=r;break;case 0:case 11:case 14:case 15:if(!bn&&(i=t.updateQueue,i!==null&&(i=i.lastEffect,i!==null))){r=i=i.next;do{var s=r,o=s.destroy;s=s.tag,o!==void 0&&(s&2||s&4)&&Bd(t,e,o),r=r.next}while(r!==i)}Pr(n,e,t);break;case 1:if(!bn&&(Do(t,e),i=t.stateNode,typeof i.componentWillUnmount=="function"))try{i.props=t.memoizedProps,i.state=t.memoizedState,i.componentWillUnmount()}catch(a){Kt(t,e,a)}Pr(n,e,t);break;case 21:Pr(n,e,t);break;case 22:t.mode&1?(bn=(i=bn)||t.memoizedState!==null,Pr(n,e,t),bn=i):Pr(n,e,t);break;default:Pr(n,e,t)}}function Eg(n){var e=n.updateQueue;if(e!==null){n.updateQueue=null;var t=n.stateNode;t===null&&(t=n.stateNode=new WS),e.forEach(function(i){var r=ew.bind(null,n,i);t.has(i)||(t.add(i),i.then(r,r))})}}function Di(n,e){var t=e.deletions;if(t!==null)for(var i=0;i<t.length;i++){var r=t[i];try{var s=n,o=e,a=o;e:for(;a!==null;){switch(a.tag){case 5:mn=a.stateNode,zi=!1;break e;case 3:mn=a.stateNode.containerInfo,zi=!0;break e;case 4:mn=a.stateNode.containerInfo,zi=!0;break e}a=a.return}if(mn===null)throw Error(be(160));f1(s,o,r),mn=null,zi=!1;var l=r.alternate;l!==null&&(l.return=null),r.return=null}catch(c){Kt(r,e,c)}}if(e.subtreeFlags&12854)for(e=e.child;e!==null;)d1(e,n),e=e.sibling}function d1(n,e){var t=n.alternate,i=n.flags;switch(n.tag){case 0:case 11:case 14:case 15:if(Di(e,n),Ki(n),i&4){try{Za(3,n,n.return),hh(3,n)}catch(M){Kt(n,n.return,M)}try{Za(5,n,n.return)}catch(M){Kt(n,n.return,M)}}break;case 1:Di(e,n),Ki(n),i&512&&t!==null&&Do(t,t.return);break;case 5:if(Di(e,n),Ki(n),i&512&&t!==null&&Do(t,t.return),n.flags&32){var r=n.stateNode;try{ol(r,"")}catch(M){Kt(n,n.return,M)}}if(i&4&&(r=n.stateNode,r!=null)){var s=n.memoizedProps,o=t!==null?t.memoizedProps:s,a=n.type,l=n.updateQueue;if(n.updateQueue=null,l!==null)try{a==="input"&&s.type==="radio"&&s.name!=null&&U_(r,s),dd(a,o);var c=dd(a,s);for(o=0;o<l.length;o+=2){var u=l[o],h=l[o+1];u==="style"?B_(r,h):u==="dangerouslySetInnerHTML"?k_(r,h):u==="children"?ol(r,h):Zp(r,u,h,c)}switch(a){case"input":ld(r,s);break;case"textarea":F_(r,s);break;case"select":var f=r._wrapperState.wasMultiple;r._wrapperState.wasMultiple=!!s.multiple;var p=s.value;p!=null?Oo(r,!!s.multiple,p,!1):f!==!!s.multiple&&(s.defaultValue!=null?Oo(r,!!s.multiple,s.defaultValue,!0):Oo(r,!!s.multiple,s.multiple?[]:"",!1))}r[ml]=s}catch(M){Kt(n,n.return,M)}}break;case 6:if(Di(e,n),Ki(n),i&4){if(n.stateNode===null)throw Error(be(162));r=n.stateNode,s=n.memoizedProps;try{r.nodeValue=s}catch(M){Kt(n,n.return,M)}}break;case 3:if(Di(e,n),Ki(n),i&4&&t!==null&&t.memoizedState.isDehydrated)try{ul(e.containerInfo)}catch(M){Kt(n,n.return,M)}break;case 4:Di(e,n),Ki(n);break;case 13:Di(e,n),Ki(n),r=n.child,r.flags&8192&&(s=r.memoizedState!==null,r.stateNode.isHidden=s,!s||r.alternate!==null&&r.alternate.memoizedState!==null||(Rm=Qt())),i&4&&Eg(n);break;case 22:if(u=t!==null&&t.memoizedState!==null,n.mode&1?(bn=(c=bn)||u,Di(e,n),bn=c):Di(e,n),Ki(n),i&8192){if(c=n.memoizedState!==null,(n.stateNode.isHidden=c)&&!u&&n.mode&1)for(qe=n,u=n.child;u!==null;){for(h=qe=u;qe!==null;){switch(f=qe,p=f.child,f.tag){case 0:case 11:case 14:case 15:Za(4,f,f.return);break;case 1:Do(f,f.return);var g=f.stateNode;if(typeof g.componentWillUnmount=="function"){i=f,t=f.return;try{e=i,g.props=e.memoizedProps,g.state=e.memoizedState,g.componentWillUnmount()}catch(M){Kt(i,t,M)}}break;case 5:Do(f,f.return);break;case 22:if(f.memoizedState!==null){Ag(h);continue}}p!==null?(p.return=f,qe=p):Ag(h)}u=u.sibling}e:for(u=null,h=n;;){if(h.tag===5){if(u===null){u=h;try{r=h.stateNode,c?(s=r.style,typeof s.setProperty=="function"?s.setProperty("display","none","important"):s.display="none"):(a=h.stateNode,l=h.memoizedProps.style,o=l!=null&&l.hasOwnProperty("display")?l.display:null,a.style.display=z_("display",o))}catch(M){Kt(n,n.return,M)}}}else if(h.tag===6){if(u===null)try{h.stateNode.nodeValue=c?"":h.memoizedProps}catch(M){Kt(n,n.return,M)}}else if((h.tag!==22&&h.tag!==23||h.memoizedState===null||h===n)&&h.child!==null){h.child.return=h,h=h.child;continue}if(h===n)break e;for(;h.sibling===null;){if(h.return===null||h.return===n)break e;u===h&&(u=null),h=h.return}u===h&&(u=null),h.sibling.return=h.return,h=h.sibling}}break;case 19:Di(e,n),Ki(n),i&4&&Eg(n);break;case 21:break;default:Di(e,n),Ki(n)}}function Ki(n){var e=n.flags;if(e&2){try{e:{for(var t=n.return;t!==null;){if(h1(t)){var i=t;break e}t=t.return}throw Error(be(160))}switch(i.tag){case 5:var r=i.stateNode;i.flags&32&&(ol(r,""),i.flags&=-33);var s=wg(n);Vd(n,s,r);break;case 3:case 4:var o=i.stateNode.containerInfo,a=wg(n);Gd(n,a,o);break;default:throw Error(be(161))}}catch(l){Kt(n,n.return,l)}n.flags&=-3}e&4096&&(n.flags&=-4097)}function YS(n,e,t){qe=n,p1(n)}function p1(n,e,t){for(var i=(n.mode&1)!==0;qe!==null;){var r=qe,s=r.child;if(r.tag===22&&i){var o=r.memoizedState!==null||lc;if(!o){var a=r.alternate,l=a!==null&&a.memoizedState!==null||bn;a=lc;var c=bn;if(lc=o,(bn=l)&&!c)for(qe=r;qe!==null;)o=qe,l=o.child,o.tag===22&&o.memoizedState!==null?bg(r):l!==null?(l.return=o,qe=l):bg(r);for(;s!==null;)qe=s,p1(s),s=s.sibling;qe=r,lc=a,bn=c}Tg(n)}else r.subtreeFlags&8772&&s!==null?(s.return=r,qe=s):Tg(n)}}function Tg(n){for(;qe!==null;){var e=qe;if(e.flags&8772){var t=e.alternate;try{if(e.flags&8772)switch(e.tag){case 0:case 11:case 15:bn||hh(5,e);break;case 1:var i=e.stateNode;if(e.flags&4&&!bn)if(t===null)i.componentDidMount();else{var r=e.elementType===e.type?t.memoizedProps:ki(e.type,t.memoizedProps);i.componentDidUpdate(r,t.memoizedState,i.__reactInternalSnapshotBeforeUpdate)}var s=e.updateQueue;s!==null&&cg(e,s,i);break;case 3:var o=e.updateQueue;if(o!==null){if(t=null,e.child!==null)switch(e.child.tag){case 5:t=e.child.stateNode;break;case 1:t=e.child.stateNode}cg(e,o,t)}break;case 5:var a=e.stateNode;if(t===null&&e.flags&4){t=a;var l=e.memoizedProps;switch(e.type){case"button":case"input":case"select":case"textarea":l.autoFocus&&t.focus();break;case"img":l.src&&(t.src=l.src)}}break;case 6:break;case 4:break;case 12:break;case 13:if(e.memoizedState===null){var c=e.alternate;if(c!==null){var u=c.memoizedState;if(u!==null){var h=u.dehydrated;h!==null&&ul(h)}}}break;case 19:case 17:case 21:case 22:case 23:case 25:break;default:throw Error(be(163))}bn||e.flags&512&&Hd(e)}catch(f){Kt(e,e.return,f)}}if(e===n){qe=null;break}if(t=e.sibling,t!==null){t.return=e.return,qe=t;break}qe=e.return}}function Ag(n){for(;qe!==null;){var e=qe;if(e===n){qe=null;break}var t=e.sibling;if(t!==null){t.return=e.return,qe=t;break}qe=e.return}}function bg(n){for(;qe!==null;){var e=qe;try{switch(e.tag){case 0:case 11:case 15:var t=e.return;try{hh(4,e)}catch(l){Kt(e,t,l)}break;case 1:var i=e.stateNode;if(typeof i.componentDidMount=="function"){var r=e.return;try{i.componentDidMount()}catch(l){Kt(e,r,l)}}var s=e.return;try{Hd(e)}catch(l){Kt(e,s,l)}break;case 5:var o=e.return;try{Hd(e)}catch(l){Kt(e,o,l)}}}catch(l){Kt(e,e.return,l)}if(e===n){qe=null;break}var a=e.sibling;if(a!==null){a.return=e.return,qe=a;break}qe=e.return}}var qS=Math.ceil,Ou=br.ReactCurrentDispatcher,bm=br.ReactCurrentOwner,bi=br.ReactCurrentBatchConfig,xt=0,hn=null,en=null,vn=0,ai=0,Uo=hs(0),sn=0,Ml=null,Hs=0,fh=0,Cm=0,Ja=null,Jn=null,Rm=0,Zo=1/0,mr=null,ku=!1,Wd=null,ts=null,cc=!1,qr=null,zu=0,Qa=0,Xd=null,ou=-1,au=0;function Xn(){return xt&6?Qt():ou!==-1?ou:ou=Qt()}function ns(n){return n.mode&1?xt&2&&vn!==0?vn&-vn:PS.transition!==null?(au===0&&(au=Q_()),au):(n=Ct,n!==0||(n=window.event,n=n===void 0?16:sx(n.type)),n):1}function Yi(n,e,t,i){if(50<Qa)throw Qa=0,Xd=null,Error(be(185));kl(n,t,i),(!(xt&2)||n!==hn)&&(n===hn&&(!(xt&2)&&(fh|=t),sn===4&&Xr(n,vn)),ti(n,i),t===1&&xt===0&&!(e.mode&1)&&(Zo=Qt()+500,lh&&fs()))}function ti(n,e){var t=n.callbackNode;PM(n,e);var i=Su(n,n===hn?vn:0);if(i===0)t!==null&&F0(t),n.callbackNode=null,n.callbackPriority=0;else if(e=i&-i,n.callbackPriority!==e){if(t!=null&&F0(t),e===1)n.tag===0?RS(Cg.bind(null,n)):Ex(Cg.bind(null,n)),TS(function(){!(xt&6)&&fs()}),t=null;else{switch(j_(i)){case 1:t=tm;break;case 4:t=Z_;break;case 16:t=Mu;break;case 536870912:t=J_;break;default:t=Mu}t=S1(t,m1.bind(null,n))}n.callbackPriority=e,n.callbackNode=t}}function m1(n,e){if(ou=-1,au=0,xt&6)throw Error(be(327));var t=n.callbackNode;if(Go()&&n.callbackNode!==t)return null;var i=Su(n,n===hn?vn:0);if(i===0)return null;if(i&30||i&n.expiredLanes||e)e=Bu(n,i);else{e=i;var r=xt;xt|=2;var s=v1();(hn!==n||vn!==e)&&(mr=null,Zo=Qt()+500,Ns(n,e));do try{ZS();break}catch(a){g1(n,a)}while(!0);pm(),Ou.current=s,xt=r,en!==null?e=0:(hn=null,vn=0,e=sn)}if(e!==0){if(e===2&&(r=_d(n),r!==0&&(i=r,e=Yd(n,r))),e===1)throw t=Ml,Ns(n,0),Xr(n,i),ti(n,Qt()),t;if(e===6)Xr(n,i);else{if(r=n.current.alternate,!(i&30)&&!$S(r)&&(e=Bu(n,i),e===2&&(s=_d(n),s!==0&&(i=s,e=Yd(n,s))),e===1))throw t=Ml,Ns(n,0),Xr(n,i),ti(n,Qt()),t;switch(n.finishedWork=r,n.finishedLanes=i,e){case 0:case 1:throw Error(be(345));case 2:Rs(n,Jn,mr);break;case 3:if(Xr(n,i),(i&130023424)===i&&(e=Rm+500-Qt(),10<e)){if(Su(n,0)!==0)break;if(r=n.suspendedLanes,(r&i)!==i){Xn(),n.pingedLanes|=n.suspendedLanes&r;break}n.timeoutHandle=Ad(Rs.bind(null,n,Jn,mr),e);break}Rs(n,Jn,mr);break;case 4:if(Xr(n,i),(i&4194240)===i)break;for(e=n.eventTimes,r=-1;0<i;){var o=31-Xi(i);s=1<<o,o=e[o],o>r&&(r=o),i&=~s}if(i=r,i=Qt()-i,i=(120>i?120:480>i?480:1080>i?1080:1920>i?1920:3e3>i?3e3:4320>i?4320:1960*qS(i/1960))-i,10<i){n.timeoutHandle=Ad(Rs.bind(null,n,Jn,mr),i);break}Rs(n,Jn,mr);break;case 5:Rs(n,Jn,mr);break;default:throw Error(be(329))}}}return ti(n,Qt()),n.callbackNode===t?m1.bind(null,n):null}function Yd(n,e){var t=Ja;return n.current.memoizedState.isDehydrated&&(Ns(n,e).flags|=256),n=Bu(n,e),n!==2&&(e=Jn,Jn=t,e!==null&&qd(e)),n}function qd(n){Jn===null?Jn=n:Jn.push.apply(Jn,n)}function $S(n){for(var e=n;;){if(e.flags&16384){var t=e.updateQueue;if(t!==null&&(t=t.stores,t!==null))for(var i=0;i<t.length;i++){var r=t[i],s=r.getSnapshot;r=r.value;try{if(!qi(s(),r))return!1}catch{return!1}}}if(t=e.child,e.subtreeFlags&16384&&t!==null)t.return=e,e=t;else{if(e===n)break;for(;e.sibling===null;){if(e.return===null||e.return===n)return!0;e=e.return}e.sibling.return=e.return,e=e.sibling}}return!0}function Xr(n,e){for(e&=~Cm,e&=~fh,n.suspendedLanes|=e,n.pingedLanes&=~e,n=n.expirationTimes;0<e;){var t=31-Xi(e),i=1<<t;n[t]=-1,e&=~i}}function Cg(n){if(xt&6)throw Error(be(327));Go();var e=Su(n,0);if(!(e&1))return ti(n,Qt()),null;var t=Bu(n,e);if(n.tag!==0&&t===2){var i=_d(n);i!==0&&(e=i,t=Yd(n,i))}if(t===1)throw t=Ml,Ns(n,0),Xr(n,e),ti(n,Qt()),t;if(t===6)throw Error(be(345));return n.finishedWork=n.current.alternate,n.finishedLanes=e,Rs(n,Jn,mr),ti(n,Qt()),null}function Pm(n,e){var t=xt;xt|=1;try{return n(e)}finally{xt=t,xt===0&&(Zo=Qt()+500,lh&&fs())}}function Gs(n){qr!==null&&qr.tag===0&&!(xt&6)&&Go();var e=xt;xt|=1;var t=bi.transition,i=Ct;try{if(bi.transition=null,Ct=1,n)return n()}finally{Ct=i,bi.transition=t,xt=e,!(xt&6)&&fs()}}function Lm(){ai=Uo.current,Ot(Uo)}function Ns(n,e){n.finishedWork=null,n.finishedLanes=0;var t=n.timeoutHandle;if(t!==-1&&(n.timeoutHandle=-1,ES(t)),en!==null)for(t=en.return;t!==null;){var i=t;switch(hm(i),i.tag){case 1:i=i.type.childContextTypes,i!=null&&bu();break;case 3:$o(),Ot(jn),Ot(In),ym();break;case 5:xm(i);break;case 4:$o();break;case 13:Ot(Wt);break;case 19:Ot(Wt);break;case 10:mm(i.type._context);break;case 22:case 23:Lm()}t=t.return}if(hn=n,en=n=is(n.current,null),vn=ai=e,sn=0,Ml=null,Cm=fh=Hs=0,Jn=Ja=null,Ls!==null){for(e=0;e<Ls.length;e++)if(t=Ls[e],i=t.interleaved,i!==null){t.interleaved=null;var r=i.next,s=t.pending;if(s!==null){var o=s.next;s.next=r,i.next=o}t.pending=i}Ls=null}return n}function g1(n,e){do{var t=en;try{if(pm(),iu.current=Fu,Uu){for(var i=Yt.memoizedState;i!==null;){var r=i.queue;r!==null&&(r.pending=null),i=i.next}Uu=!1}if(Bs=0,un=rn=Yt=null,Ka=!1,_l=0,bm.current=null,t===null||t.return===null){sn=1,Ml=e,en=null;break}e:{var s=n,o=t.return,a=t,l=e;if(e=vn,a.flags|=32768,l!==null&&typeof l=="object"&&typeof l.then=="function"){var c=l,u=a,h=u.tag;if(!(u.mode&1)&&(h===0||h===11||h===15)){var f=u.alternate;f?(u.updateQueue=f.updateQueue,u.memoizedState=f.memoizedState,u.lanes=f.lanes):(u.updateQueue=null,u.memoizedState=null)}var p=mg(o);if(p!==null){p.flags&=-257,gg(p,o,a,s,e),p.mode&1&&pg(s,c,e),e=p,l=c;var g=e.updateQueue;if(g===null){var M=new Set;M.add(l),e.updateQueue=M}else g.add(l);break e}else{if(!(e&1)){pg(s,c,e),Im();break e}l=Error(be(426))}}else if(zt&&a.mode&1){var v=mg(o);if(v!==null){!(v.flags&65536)&&(v.flags|=256),gg(v,o,a,s,e),fm(Ko(l,a));break e}}s=l=Ko(l,a),sn!==4&&(sn=2),Ja===null?Ja=[s]:Ja.push(s),s=o;do{switch(s.tag){case 3:s.flags|=65536,e&=-e,s.lanes|=e;var d=jx(s,l,e);lg(s,d);break e;case 1:a=l;var m=s.type,_=s.stateNode;if(!(s.flags&128)&&(typeof m.getDerivedStateFromError=="function"||_!==null&&typeof _.componentDidCatch=="function"&&(ts===null||!ts.has(_)))){s.flags|=65536,e&=-e,s.lanes|=e;var x=e1(s,a,e);lg(s,x);break e}}s=s.return}while(s!==null)}x1(t)}catch(w){e=w,en===t&&t!==null&&(en=t=t.return);continue}break}while(!0)}function v1(){var n=Ou.current;return Ou.current=Fu,n===null?Fu:n}function Im(){(sn===0||sn===3||sn===2)&&(sn=4),hn===null||!(Hs&268435455)&&!(fh&268435455)||Xr(hn,vn)}function Bu(n,e){var t=xt;xt|=2;var i=v1();(hn!==n||vn!==e)&&(mr=null,Ns(n,e));do try{KS();break}catch(r){g1(n,r)}while(!0);if(pm(),xt=t,Ou.current=i,en!==null)throw Error(be(261));return hn=null,vn=0,sn}function KS(){for(;en!==null;)_1(en)}function ZS(){for(;en!==null&&!MM();)_1(en)}function _1(n){var e=M1(n.alternate,n,ai);n.memoizedProps=n.pendingProps,e===null?x1(n):en=e,bm.current=null}function x1(n){var e=n;do{var t=e.alternate;if(n=e.return,e.flags&32768){if(t=VS(t,e),t!==null){t.flags&=32767,en=t;return}if(n!==null)n.flags|=32768,n.subtreeFlags=0,n.deletions=null;else{sn=6,en=null;return}}else if(t=GS(t,e,ai),t!==null){en=t;return}if(e=e.sibling,e!==null){en=e;return}en=e=n}while(e!==null);sn===0&&(sn=5)}function Rs(n,e,t){var i=Ct,r=bi.transition;try{bi.transition=null,Ct=1,JS(n,e,t,i)}finally{bi.transition=r,Ct=i}return null}function JS(n,e,t,i){do Go();while(qr!==null);if(xt&6)throw Error(be(327));t=n.finishedWork;var r=n.finishedLanes;if(t===null)return null;if(n.finishedWork=null,n.finishedLanes=0,t===n.current)throw Error(be(177));n.callbackNode=null,n.callbackPriority=0;var s=t.lanes|t.childLanes;if(LM(n,s),n===hn&&(en=hn=null,vn=0),!(t.subtreeFlags&2064)&&!(t.flags&2064)||cc||(cc=!0,S1(Mu,function(){return Go(),null})),s=(t.flags&15990)!==0,t.subtreeFlags&15990||s){s=bi.transition,bi.transition=null;var o=Ct;Ct=1;var a=xt;xt|=4,bm.current=null,XS(n,t),d1(t,n),vS(Ed),wu=!!wd,Ed=wd=null,n.current=t,YS(t),SM(),xt=a,Ct=o,bi.transition=s}else n.current=t;if(cc&&(cc=!1,qr=n,zu=r),s=n.pendingLanes,s===0&&(ts=null),TM(t.stateNode),ti(n,Qt()),e!==null)for(i=n.onRecoverableError,t=0;t<e.length;t++)r=e[t],i(r.value,{componentStack:r.stack,digest:r.digest});if(ku)throw ku=!1,n=Wd,Wd=null,n;return zu&1&&n.tag!==0&&Go(),s=n.pendingLanes,s&1?n===Xd?Qa++:(Qa=0,Xd=n):Qa=0,fs(),null}function Go(){if(qr!==null){var n=j_(zu),e=bi.transition,t=Ct;try{if(bi.transition=null,Ct=16>n?16:n,qr===null)var i=!1;else{if(n=qr,qr=null,zu=0,xt&6)throw Error(be(331));var r=xt;for(xt|=4,qe=n.current;qe!==null;){var s=qe,o=s.child;if(qe.flags&16){var a=s.deletions;if(a!==null){for(var l=0;l<a.length;l++){var c=a[l];for(qe=c;qe!==null;){var u=qe;switch(u.tag){case 0:case 11:case 15:Za(8,u,s)}var h=u.child;if(h!==null)h.return=u,qe=h;else for(;qe!==null;){u=qe;var f=u.sibling,p=u.return;if(u1(u),u===c){qe=null;break}if(f!==null){f.return=p,qe=f;break}qe=p}}}var g=s.alternate;if(g!==null){var M=g.child;if(M!==null){g.child=null;do{var v=M.sibling;M.sibling=null,M=v}while(M!==null)}}qe=s}}if(s.subtreeFlags&2064&&o!==null)o.return=s,qe=o;else e:for(;qe!==null;){if(s=qe,s.flags&2048)switch(s.tag){case 0:case 11:case 15:Za(9,s,s.return)}var d=s.sibling;if(d!==null){d.return=s.return,qe=d;break e}qe=s.return}}var m=n.current;for(qe=m;qe!==null;){o=qe;var _=o.child;if(o.subtreeFlags&2064&&_!==null)_.return=o,qe=_;else e:for(o=m;qe!==null;){if(a=qe,a.flags&2048)try{switch(a.tag){case 0:case 11:case 15:hh(9,a)}}catch(w){Kt(a,a.return,w)}if(a===o){qe=null;break e}var x=a.sibling;if(x!==null){x.return=a.return,qe=x;break e}qe=a.return}}if(xt=r,fs(),ir&&typeof ir.onPostCommitFiberRoot=="function")try{ir.onPostCommitFiberRoot(ih,n)}catch{}i=!0}return i}finally{Ct=t,bi.transition=e}}return!1}function Rg(n,e,t){e=Ko(t,e),e=jx(n,e,1),n=es(n,e,1),e=Xn(),n!==null&&(kl(n,1,e),ti(n,e))}function Kt(n,e,t){if(n.tag===3)Rg(n,n,t);else for(;e!==null;){if(e.tag===3){Rg(e,n,t);break}else if(e.tag===1){var i=e.stateNode;if(typeof e.type.getDerivedStateFromError=="function"||typeof i.componentDidCatch=="function"&&(ts===null||!ts.has(i))){n=Ko(t,n),n=e1(e,n,1),e=es(e,n,1),n=Xn(),e!==null&&(kl(e,1,n),ti(e,n));break}}e=e.return}}function QS(n,e,t){var i=n.pingCache;i!==null&&i.delete(e),e=Xn(),n.pingedLanes|=n.suspendedLanes&t,hn===n&&(vn&t)===t&&(sn===4||sn===3&&(vn&130023424)===vn&&500>Qt()-Rm?Ns(n,0):Cm|=t),ti(n,e)}function y1(n,e){e===0&&(n.mode&1?(e=jl,jl<<=1,!(jl&130023424)&&(jl=4194304)):e=1);var t=Xn();n=Tr(n,e),n!==null&&(kl(n,e,t),ti(n,t))}function jS(n){var e=n.memoizedState,t=0;e!==null&&(t=e.retryLane),y1(n,t)}function ew(n,e){var t=0;switch(n.tag){case 13:var i=n.stateNode,r=n.memoizedState;r!==null&&(t=r.retryLane);break;case 19:i=n.stateNode;break;default:throw Error(be(314))}i!==null&&i.delete(e),y1(n,t)}var M1;M1=function(n,e,t){if(n!==null)if(n.memoizedProps!==e.pendingProps||jn.current)Qn=!0;else{if(!(n.lanes&t)&&!(e.flags&128))return Qn=!1,HS(n,e,t);Qn=!!(n.flags&131072)}else Qn=!1,zt&&e.flags&1048576&&Tx(e,Pu,e.index);switch(e.lanes=0,e.tag){case 2:var i=e.type;su(n,e),n=e.pendingProps;var r=Xo(e,In.current);Ho(e,t),r=Sm(null,e,i,n,r,t);var s=wm();return e.flags|=1,typeof r=="object"&&r!==null&&typeof r.render=="function"&&r.$$typeof===void 0?(e.tag=1,e.memoizedState=null,e.updateQueue=null,ei(i)?(s=!0,Cu(e)):s=!1,e.memoizedState=r.state!==null&&r.state!==void 0?r.state:null,vm(e),r.updater=uh,e.stateNode=r,r._reactInternals=e,Nd(e,i,n,t),e=Fd(null,e,i,!0,s,t)):(e.tag=0,zt&&s&&um(e),Vn(null,e,r,t),e=e.child),e;case 16:i=e.elementType;e:{switch(su(n,e),n=e.pendingProps,r=i._init,i=r(i._payload),e.type=i,r=e.tag=nw(i),n=ki(i,n),r){case 0:e=Ud(null,e,i,n,t);break e;case 1:e=xg(null,e,i,n,t);break e;case 11:e=vg(null,e,i,n,t);break e;case 14:e=_g(null,e,i,ki(i.type,n),t);break e}throw Error(be(306,i,""))}return e;case 0:return i=e.type,r=e.pendingProps,r=e.elementType===i?r:ki(i,r),Ud(n,e,i,r,t);case 1:return i=e.type,r=e.pendingProps,r=e.elementType===i?r:ki(i,r),xg(n,e,i,r,t);case 3:e:{if(r1(e),n===null)throw Error(be(387));i=e.pendingProps,s=e.memoizedState,r=s.element,Lx(n,e),Nu(e,i,null,t);var o=e.memoizedState;if(i=o.element,s.isDehydrated)if(s={element:i,isDehydrated:!1,cache:o.cache,pendingSuspenseBoundaries:o.pendingSuspenseBoundaries,transitions:o.transitions},e.updateQueue.baseState=s,e.memoizedState=s,e.flags&256){r=Ko(Error(be(423)),e),e=yg(n,e,i,t,r);break e}else if(i!==r){r=Ko(Error(be(424)),e),e=yg(n,e,i,t,r);break e}else for(ui=jr(e.stateNode.containerInfo.firstChild),fi=e,zt=!0,Bi=null,t=Rx(e,null,i,t),e.child=t;t;)t.flags=t.flags&-3|4096,t=t.sibling;else{if(Yo(),i===r){e=Ar(n,e,t);break e}Vn(n,e,i,t)}e=e.child}return e;case 5:return Ix(e),n===null&&Pd(e),i=e.type,r=e.pendingProps,s=n!==null?n.memoizedProps:null,o=r.children,Td(i,r)?o=null:s!==null&&Td(i,s)&&(e.flags|=32),i1(n,e),Vn(n,e,o,t),e.child;case 6:return n===null&&Pd(e),null;case 13:return s1(n,e,t);case 4:return _m(e,e.stateNode.containerInfo),i=e.pendingProps,n===null?e.child=qo(e,null,i,t):Vn(n,e,i,t),e.child;case 11:return i=e.type,r=e.pendingProps,r=e.elementType===i?r:ki(i,r),vg(n,e,i,r,t);case 7:return Vn(n,e,e.pendingProps,t),e.child;case 8:return Vn(n,e,e.pendingProps.children,t),e.child;case 12:return Vn(n,e,e.pendingProps.children,t),e.child;case 10:e:{if(i=e.type._context,r=e.pendingProps,s=e.memoizedProps,o=r.value,Dt(Lu,i._currentValue),i._currentValue=o,s!==null)if(qi(s.value,o)){if(s.children===r.children&&!jn.current){e=Ar(n,e,t);break e}}else for(s=e.child,s!==null&&(s.return=e);s!==null;){var a=s.dependencies;if(a!==null){o=s.child;for(var l=a.firstContext;l!==null;){if(l.context===i){if(s.tag===1){l=yr(-1,t&-t),l.tag=2;var c=s.updateQueue;if(c!==null){c=c.shared;var u=c.pending;u===null?l.next=l:(l.next=u.next,u.next=l),c.pending=l}}s.lanes|=t,l=s.alternate,l!==null&&(l.lanes|=t),Ld(s.return,t,e),a.lanes|=t;break}l=l.next}}else if(s.tag===10)o=s.type===e.type?null:s.child;else if(s.tag===18){if(o=s.return,o===null)throw Error(be(341));o.lanes|=t,a=o.alternate,a!==null&&(a.lanes|=t),Ld(o,t,e),o=s.sibling}else o=s.child;if(o!==null)o.return=s;else for(o=s;o!==null;){if(o===e){o=null;break}if(s=o.sibling,s!==null){s.return=o.return,o=s;break}o=o.return}s=o}Vn(n,e,r.children,t),e=e.child}return e;case 9:return r=e.type,i=e.pendingProps.children,Ho(e,t),r=Ci(r),i=i(r),e.flags|=1,Vn(n,e,i,t),e.child;case 14:return i=e.type,r=ki(i,e.pendingProps),r=ki(i.type,r),_g(n,e,i,r,t);case 15:return t1(n,e,e.type,e.pendingProps,t);case 17:return i=e.type,r=e.pendingProps,r=e.elementType===i?r:ki(i,r),su(n,e),e.tag=1,ei(i)?(n=!0,Cu(e)):n=!1,Ho(e,t),Qx(e,i,r),Nd(e,i,r,t),Fd(null,e,i,!0,n,t);case 19:return o1(n,e,t);case 22:return n1(n,e,t)}throw Error(be(156,e.tag))};function S1(n,e){return K_(n,e)}function tw(n,e,t,i){this.tag=n,this.key=t,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.ref=null,this.pendingProps=e,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=i,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function Ai(n,e,t,i){return new tw(n,e,t,i)}function Nm(n){return n=n.prototype,!(!n||!n.isReactComponent)}function nw(n){if(typeof n=="function")return Nm(n)?1:0;if(n!=null){if(n=n.$$typeof,n===Qp)return 11;if(n===jp)return 14}return 2}function is(n,e){var t=n.alternate;return t===null?(t=Ai(n.tag,e,n.key,n.mode),t.elementType=n.elementType,t.type=n.type,t.stateNode=n.stateNode,t.alternate=n,n.alternate=t):(t.pendingProps=e,t.type=n.type,t.flags=0,t.subtreeFlags=0,t.deletions=null),t.flags=n.flags&14680064,t.childLanes=n.childLanes,t.lanes=n.lanes,t.child=n.child,t.memoizedProps=n.memoizedProps,t.memoizedState=n.memoizedState,t.updateQueue=n.updateQueue,e=n.dependencies,t.dependencies=e===null?null:{lanes:e.lanes,firstContext:e.firstContext},t.sibling=n.sibling,t.index=n.index,t.ref=n.ref,t}function lu(n,e,t,i,r,s){var o=2;if(i=n,typeof n=="function")Nm(n)&&(o=1);else if(typeof n=="string")o=5;else e:switch(n){case To:return Ds(t.children,r,s,e);case Jp:o=8,r|=8;break;case id:return n=Ai(12,t,e,r|2),n.elementType=id,n.lanes=s,n;case rd:return n=Ai(13,t,e,r),n.elementType=rd,n.lanes=s,n;case sd:return n=Ai(19,t,e,r),n.elementType=sd,n.lanes=s,n;case I_:return dh(t,r,s,e);default:if(typeof n=="object"&&n!==null)switch(n.$$typeof){case P_:o=10;break e;case L_:o=9;break e;case Qp:o=11;break e;case jp:o=14;break e;case zr:o=16,i=null;break e}throw Error(be(130,n==null?n:typeof n,""))}return e=Ai(o,t,e,r),e.elementType=n,e.type=i,e.lanes=s,e}function Ds(n,e,t,i){return n=Ai(7,n,i,e),n.lanes=t,n}function dh(n,e,t,i){return n=Ai(22,n,i,e),n.elementType=I_,n.lanes=t,n.stateNode={isHidden:!1},n}function rf(n,e,t){return n=Ai(6,n,null,e),n.lanes=t,n}function sf(n,e,t){return e=Ai(4,n.children!==null?n.children:[],n.key,e),e.lanes=t,e.stateNode={containerInfo:n.containerInfo,pendingChildren:null,implementation:n.implementation},e}function iw(n,e,t,i,r){this.tag=e,this.containerInfo=n,this.finishedWork=this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.pendingContext=this.context=null,this.callbackPriority=0,this.eventTimes=kh(0),this.expirationTimes=kh(-1),this.entangledLanes=this.finishedLanes=this.mutableReadLanes=this.expiredLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=kh(0),this.identifierPrefix=i,this.onRecoverableError=r,this.mutableSourceEagerHydrationData=null}function Dm(n,e,t,i,r,s,o,a,l){return n=new iw(n,e,t,a,l),e===1?(e=1,s===!0&&(e|=8)):e=0,s=Ai(3,null,null,e),n.current=s,s.stateNode=n,s.memoizedState={element:i,isDehydrated:t,cache:null,transitions:null,pendingSuspenseBoundaries:null},vm(s),n}function rw(n,e,t){var i=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:Eo,key:i==null?null:""+i,children:n,containerInfo:e,implementation:t}}function w1(n){if(!n)return os;n=n._reactInternals;e:{if($s(n)!==n||n.tag!==1)throw Error(be(170));var e=n;do{switch(e.tag){case 3:e=e.stateNode.context;break e;case 1:if(ei(e.type)){e=e.stateNode.__reactInternalMemoizedMergedChildContext;break e}}e=e.return}while(e!==null);throw Error(be(171))}if(n.tag===1){var t=n.type;if(ei(t))return wx(n,t,e)}return e}function E1(n,e,t,i,r,s,o,a,l){return n=Dm(t,i,!0,n,r,s,o,a,l),n.context=w1(null),t=n.current,i=Xn(),r=ns(t),s=yr(i,r),s.callback=e??null,es(t,s,r),n.current.lanes=r,kl(n,r,i),ti(n,i),n}function ph(n,e,t,i){var r=e.current,s=Xn(),o=ns(r);return t=w1(t),e.context===null?e.context=t:e.pendingContext=t,e=yr(s,o),e.payload={element:n},i=i===void 0?null:i,i!==null&&(e.callback=i),n=es(r,e,o),n!==null&&(Yi(n,r,o,s),nu(n,r,o)),o}function Hu(n){if(n=n.current,!n.child)return null;switch(n.child.tag){case 5:return n.child.stateNode;default:return n.child.stateNode}}function Pg(n,e){if(n=n.memoizedState,n!==null&&n.dehydrated!==null){var t=n.retryLane;n.retryLane=t!==0&&t<e?t:e}}function Um(n,e){Pg(n,e),(n=n.alternate)&&Pg(n,e)}function sw(){return null}var T1=typeof reportError=="function"?reportError:function(n){console.error(n)};function Fm(n){this._internalRoot=n}mh.prototype.render=Fm.prototype.render=function(n){var e=this._internalRoot;if(e===null)throw Error(be(409));ph(n,e,null,null)};mh.prototype.unmount=Fm.prototype.unmount=function(){var n=this._internalRoot;if(n!==null){this._internalRoot=null;var e=n.containerInfo;Gs(function(){ph(null,n,null,null)}),e[Er]=null}};function mh(n){this._internalRoot=n}mh.prototype.unstable_scheduleHydration=function(n){if(n){var e=nx();n={blockedOn:null,target:n,priority:e};for(var t=0;t<Wr.length&&e!==0&&e<Wr[t].priority;t++);Wr.splice(t,0,n),t===0&&rx(n)}};function Om(n){return!(!n||n.nodeType!==1&&n.nodeType!==9&&n.nodeType!==11)}function gh(n){return!(!n||n.nodeType!==1&&n.nodeType!==9&&n.nodeType!==11&&(n.nodeType!==8||n.nodeValue!==" react-mount-point-unstable "))}function Lg(){}function ow(n,e,t,i,r){if(r){if(typeof i=="function"){var s=i;i=function(){var c=Hu(o);s.call(c)}}var o=E1(e,i,n,0,null,!1,!1,"",Lg);return n._reactRootContainer=o,n[Er]=o.current,dl(n.nodeType===8?n.parentNode:n),Gs(),o}for(;r=n.lastChild;)n.removeChild(r);if(typeof i=="function"){var a=i;i=function(){var c=Hu(l);a.call(c)}}var l=Dm(n,0,!1,null,null,!1,!1,"",Lg);return n._reactRootContainer=l,n[Er]=l.current,dl(n.nodeType===8?n.parentNode:n),Gs(function(){ph(e,l,t,i)}),l}function vh(n,e,t,i,r){var s=t._reactRootContainer;if(s){var o=s;if(typeof r=="function"){var a=r;r=function(){var l=Hu(o);a.call(l)}}ph(e,o,n,r)}else o=ow(t,e,n,r,i);return Hu(o)}ex=function(n){switch(n.tag){case 3:var e=n.stateNode;if(e.current.memoizedState.isDehydrated){var t=Oa(e.pendingLanes);t!==0&&(nm(e,t|1),ti(e,Qt()),!(xt&6)&&(Zo=Qt()+500,fs()))}break;case 13:Gs(function(){var i=Tr(n,1);if(i!==null){var r=Xn();Yi(i,n,1,r)}}),Um(n,1)}};im=function(n){if(n.tag===13){var e=Tr(n,134217728);if(e!==null){var t=Xn();Yi(e,n,134217728,t)}Um(n,134217728)}};tx=function(n){if(n.tag===13){var e=ns(n),t=Tr(n,e);if(t!==null){var i=Xn();Yi(t,n,e,i)}Um(n,e)}};nx=function(){return Ct};ix=function(n,e){var t=Ct;try{return Ct=n,e()}finally{Ct=t}};md=function(n,e,t){switch(e){case"input":if(ld(n,t),e=t.name,t.type==="radio"&&e!=null){for(t=n;t.parentNode;)t=t.parentNode;for(t=t.querySelectorAll("input[name="+JSON.stringify(""+e)+'][type="radio"]'),e=0;e<t.length;e++){var i=t[e];if(i!==n&&i.form===n.form){var r=ah(i);if(!r)throw Error(be(90));D_(i),ld(i,r)}}}break;case"textarea":F_(n,t);break;case"select":e=t.value,e!=null&&Oo(n,!!t.multiple,e,!1)}};V_=Pm;W_=Gs;var aw={usingClientEntryPoint:!1,Events:[Bl,Ro,ah,H_,G_,Pm]},ya={findFiberByHostInstance:Ps,bundleType:0,version:"18.3.1",rendererPackageName:"react-dom"},lw={bundleType:ya.bundleType,version:ya.version,rendererPackageName:ya.rendererPackageName,rendererConfig:ya.rendererConfig,overrideHookState:null,overrideHookStateDeletePath:null,overrideHookStateRenamePath:null,overrideProps:null,overridePropsDeletePath:null,overridePropsRenamePath:null,setErrorHandler:null,setSuspenseHandler:null,scheduleUpdate:null,currentDispatcherRef:br.ReactCurrentDispatcher,findHostInstanceByFiber:function(n){return n=q_(n),n===null?null:n.stateNode},findFiberByHostInstance:ya.findFiberByHostInstance||sw,findHostInstancesForRefresh:null,scheduleRefresh:null,scheduleRoot:null,setRefreshHandler:null,getCurrentFiber:null,reconcilerVersion:"18.3.1-next-f1338f8080-20240426"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var uc=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!uc.isDisabled&&uc.supportsFiber)try{ih=uc.inject(lw),ir=uc}catch{}}gi.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=aw;gi.createPortal=function(n,e){var t=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!Om(e))throw Error(be(200));return rw(n,e,null,t)};gi.createRoot=function(n,e){if(!Om(n))throw Error(be(299));var t=!1,i="",r=T1;return e!=null&&(e.unstable_strictMode===!0&&(t=!0),e.identifierPrefix!==void 0&&(i=e.identifierPrefix),e.onRecoverableError!==void 0&&(r=e.onRecoverableError)),e=Dm(n,1,!1,null,null,t,!1,i,r),n[Er]=e.current,dl(n.nodeType===8?n.parentNode:n),new Fm(e)};gi.findDOMNode=function(n){if(n==null)return null;if(n.nodeType===1)return n;var e=n._reactInternals;if(e===void 0)throw typeof n.render=="function"?Error(be(188)):(n=Object.keys(n).join(","),Error(be(268,n)));return n=q_(e),n=n===null?null:n.stateNode,n};gi.flushSync=function(n){return Gs(n)};gi.hydrate=function(n,e,t){if(!gh(e))throw Error(be(200));return vh(null,n,e,!0,t)};gi.hydrateRoot=function(n,e,t){if(!Om(n))throw Error(be(405));var i=t!=null&&t.hydratedSources||null,r=!1,s="",o=T1;if(t!=null&&(t.unstable_strictMode===!0&&(r=!0),t.identifierPrefix!==void 0&&(s=t.identifierPrefix),t.onRecoverableError!==void 0&&(o=t.onRecoverableError)),e=E1(e,null,n,1,t??null,r,!1,s,o),n[Er]=e.current,dl(n),i)for(n=0;n<i.length;n++)t=i[n],r=t._getVersion,r=r(t._source),e.mutableSourceEagerHydrationData==null?e.mutableSourceEagerHydrationData=[t,r]:e.mutableSourceEagerHydrationData.push(t,r);return new mh(e)};gi.render=function(n,e,t){if(!gh(e))throw Error(be(200));return vh(null,n,e,!1,t)};gi.unmountComponentAtNode=function(n){if(!gh(n))throw Error(be(40));return n._reactRootContainer?(Gs(function(){vh(null,null,n,!1,function(){n._reactRootContainer=null,n[Er]=null})}),!0):!1};gi.unstable_batchedUpdates=Pm;gi.unstable_renderSubtreeIntoContainer=function(n,e,t,i){if(!gh(t))throw Error(be(200));if(n==null||n._reactInternals===void 0)throw Error(be(38));return vh(n,e,t,!1,i)};gi.version="18.3.1-next-f1338f8080-20240426";function A1(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(A1)}catch(n){console.error(n)}}A1(),A_.exports=gi;var cw=A_.exports,b1,Ig=cw;b1=Ig.createRoot,Ig.hydrateRoot;/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const km="187",uw=0,Ng=1,hw=2,cu=1,C1=2,za=3,Vs=0,Yn=1,Bt=2,Us=0,ja=1,Jo=2,Dg=3,Ug=4,fw=5,wo=100,dw=101,pw=102,mw=103,gw=104,vw=200,_w=201,xw=202,yw=203,R1=204,P1=205,Mw=206,Sw=207,ww=208,Ew=209,Tw=210,Aw=211,bw=212,Cw=213,Rw=214,$d=0,Kd=1,Zd=2,Sl=3,Jd=4,Qd=5,jd=6,ep=7,_h=0,Pw=1,Lw=2,Mr=0,zm=1,Bm=2,Hm=3,xh=4,Gm=5,Vm=6,Wm=7,L1=300,Qo=301,wl=302,of=303,af=304,El=1e3,hi=1001,tp=1002,gn=1003,Iw=1004,hc=1005,Cn=1006,lf=1007,$r=1008,ci=1009,I1=1010,N1=1011,Tl=1012,Xm=1013,or=1014,Hi=1015,qn=1016,Ym=1017,qm=1018,jo=1020,D1=35902,U1=35899,F1=1021,O1=1022,Gi=1023,as=1026,Kr=1027,$m=1028,Km=1029,Ws=1030,Zm=1031,Jm=1033,uu=33776,hu=33777,fu=33778,du=33779,np=35840,ip=35841,rp=35842,sp=35843,op=36196,ap=37492,lp=37496,cp=37488,up=37489,Gu=37490,hp=37491,fp=37808,dp=37809,pp=37810,mp=37811,gp=37812,vp=37813,_p=37814,xp=37815,yp=37816,Mp=37817,Sp=37818,wp=37819,Ep=37820,Tp=37821,Ap=36492,bp=36494,Cp=36495,Rp=36283,Pp=36284,Vu=36285,Lp=36286,Nw=3200,ea=0,Dw=1,vr="",Wn="srgb",Wu="srgb-linear",Xu="linear",bt="srgb",cf=7680,Uw=519,Fw=512,Ow=513,kw=514,k1=515,zw=516,Bw=517,z1=518,B1=519,H1=35044,Fg="300 es",Vi=2e3,Al=2001;function Hw(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function Yu(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Gw(){const n=Yu("canvas");return n.style.display="block",n}const Og={};function qu(...n){const e="THREE."+n.shift();console.log(e,...n)}function G1(n){const e=n[0];if(typeof e=="string"&&e.startsWith("TSL:")){const t=n[1];t&&t.isStackTrace?n[0]+=" "+t.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function rt(...n){n=G1(n);const e="THREE."+n.shift();{const t=n[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...n)}}function Mt(...n){n=G1(n);const e="THREE."+n.shift();{const t=n[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...n)}}function pu(...n){const e=n.join(" ");e in Og||(Og[e]=!0,rt(...n))}function Vw(n,e,t){return new Promise(function(i,r){function s(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:r();break;case n.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:i()}}setTimeout(s,t)})}const Ww={[$d]:$d,[Zd]:jd,[Jd]:Jd,[Sl]:Qd,[Kd]:Kd,[jd]:Zd,[ep]:ep,[Qd]:Sl};class Ks{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){const i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){const i=this._listeners;if(i===void 0)return;const r=i[e];if(r!==void 0){const s=r.indexOf(t);s!==-1&&r.splice(s,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const i=t[e.type];if(i!==void 0){e.target=this;const r=i.slice(0);for(let s=0,o=r.length;s<o;s++)r[s].call(this,e);e.target=null}}}const En=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],uf=Math.PI/180,Ip=180/Math.PI;function ds(){const n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(En[n&255]+En[n>>8&255]+En[n>>16&255]+En[n>>24&255]+"-"+En[e&255]+En[e>>8&255]+"-"+En[e>>16&15|64]+En[e>>24&255]+"-"+En[t&63|128]+En[t>>8&255]+"-"+En[t>>16&255]+En[t>>24&255]+En[i&255]+En[i>>8&255]+En[i>>16&255]+En[i>>24&255]).toLowerCase()}function dt(n,e,t){return Math.max(e,Math.min(t,n))}function Xw(n,e){return(n%e+e)%e}function hf(n,e,t){return(1-t)*n+t*e}function Yw(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function yh(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function V1(n,e){if(e.constructor===Float32Array)return n;const t=yh(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/t,-1)}function W1(n,e){if(e.constructor===Float32Array)return n;const t=yh(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*t)}const _0=class _0{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,i=this.y,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6],this.y=r[1]*t+r[4]*i+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=dt(this.x,e.x,t.x),this.y=dt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=dt(this.x,e,t),this.y=dt(this.y,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(dt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(dt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const i=Math.cos(t),r=Math.sin(t),s=this.x-e.x,o=this.y-e.y;return this.x=s*i-o*r+e.x,this.y=s*r+o*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};_0.prototype.isVector2=!0;let Ce=_0;class fn{constructor(e=0,t=0,i=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=r}static slerpFlat(e,t,i,r,s,o,a){let l=i[r+0],c=i[r+1],u=i[r+2],h=i[r+3],f=s[o+0],p=s[o+1],g=s[o+2],M=s[o+3];if(h!==M||l!==f||c!==p||u!==g){let v=l*f+c*p+u*g+h*M;v<0&&(f=-f,p=-p,g=-g,M=-M,v=-v);let d=1-a;if(v<.9995){const m=Math.acos(v),_=Math.sin(m);d=Math.sin(d*m)/_,a=Math.sin(a*m)/_,l=l*d+f*a,c=c*d+p*a,u=u*d+g*a,h=h*d+M*a}else{l=l*d+f*a,c=c*d+p*a,u=u*d+g*a,h=h*d+M*a;const m=1/Math.sqrt(l*l+c*c+u*u+h*h);l*=m,c*=m,u*=m,h*=m}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=h}static multiplyQuaternionsFlat(e,t,i,r,s,o){const a=i[r],l=i[r+1],c=i[r+2],u=i[r+3],h=s[o],f=s[o+1],p=s[o+2],g=s[o+3];return e[t]=a*g+u*h+l*p-c*f,e[t+1]=l*g+u*f+c*h-a*p,e[t+2]=c*g+u*p+a*f-l*h,e[t+3]=u*g-a*h-l*f-c*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,r){return this._x=e,this._y=t,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const i=e._x,r=e._y,s=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(i/2),u=a(r/2),h=a(s/2),f=l(i/2),p=l(r/2),g=l(s/2);switch(o){case"XYZ":this._x=f*u*h+c*p*g,this._y=c*p*h-f*u*g,this._z=c*u*g+f*p*h,this._w=c*u*h-f*p*g;break;case"YXZ":this._x=f*u*h+c*p*g,this._y=c*p*h-f*u*g,this._z=c*u*g-f*p*h,this._w=c*u*h+f*p*g;break;case"ZXY":this._x=f*u*h-c*p*g,this._y=c*p*h+f*u*g,this._z=c*u*g+f*p*h,this._w=c*u*h-f*p*g;break;case"ZYX":this._x=f*u*h-c*p*g,this._y=c*p*h+f*u*g,this._z=c*u*g-f*p*h,this._w=c*u*h+f*p*g;break;case"YZX":this._x=f*u*h+c*p*g,this._y=c*p*h+f*u*g,this._z=c*u*g-f*p*h,this._w=c*u*h-f*p*g;break;case"XZY":this._x=f*u*h-c*p*g,this._y=c*p*h-f*u*g,this._z=c*u*g+f*p*h,this._w=c*u*h+f*p*g;break;default:rt("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const i=t/2,r=Math.sin(i);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,i=t[0],r=t[4],s=t[8],o=t[1],a=t[5],l=t[9],c=t[2],u=t[6],h=t[10],f=i+a+h;if(f>0){const p=.5/Math.sqrt(f+1);this._w=.25/p,this._x=(u-l)*p,this._y=(s-c)*p,this._z=(o-r)*p}else if(i>a&&i>h){const p=2*Math.sqrt(1+i-a-h);this._w=(u-l)/p,this._x=.25*p,this._y=(r+o)/p,this._z=(s+c)/p}else if(a>h){const p=2*Math.sqrt(1+a-i-h);this._w=(s-c)/p,this._x=(r+o)/p,this._y=.25*p,this._z=(l+u)/p}else{const p=2*Math.sqrt(1+h-i-a);this._w=(o-r)/p,this._x=(s+c)/p,this._y=(l+u)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(dt(this.dot(e),-1,1)))}rotateTowards(e,t){const i=this.angleTo(e);if(i===0)return this;const r=Math.min(1,t/i);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const i=e._x,r=e._y,s=e._z,o=e._w,a=t._x,l=t._y,c=t._z,u=t._w;return this._x=i*u+o*a+r*c-s*l,this._y=r*u+o*l+s*a-i*c,this._z=s*u+o*c+i*l-r*a,this._w=o*u-i*a-r*l-s*c,this._onChangeCallback(),this}slerp(e,t){let i=e._x,r=e._y,s=e._z,o=e._w,a=this.dot(e);a<0&&(i=-i,r=-r,s=-s,o=-o,a=-a);let l=1-t;if(a<.9995){const c=Math.acos(a),u=Math.sin(c);l=Math.sin(l*c)/u,t=Math.sin(t*c)/u,this._x=this._x*l+i*t,this._y=this._y*l+r*t,this._z=this._z*l+s*t,this._w=this._w*l+o*t,this._onChangeCallback()}else this._x=this._x*l+i*t,this._y=this._y*l+r*t,this._z=this._z*l+s*t,this._w=this._w*l+o*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}const x0=class x0{constructor(e=0,t=0,i=0){this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(kg.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(kg.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6]*r,this.y=s[1]*t+s[4]*i+s[7]*r,this.z=s[2]*t+s[5]*i+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,i=this.y,r=this.z,s=e.elements,o=1/(s[3]*t+s[7]*i+s[11]*r+s[15]);return this.x=(s[0]*t+s[4]*i+s[8]*r+s[12])*o,this.y=(s[1]*t+s[5]*i+s[9]*r+s[13])*o,this.z=(s[2]*t+s[6]*i+s[10]*r+s[14])*o,this}applyQuaternion(e){const t=this.x,i=this.y,r=this.z,s=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*r-a*i),u=2*(a*t-s*r),h=2*(s*i-o*t);return this.x=t+l*c+o*h-a*u,this.y=i+l*u+a*c-s*h,this.z=r+l*h+s*u-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[4]*i+s[8]*r,this.y=s[1]*t+s[5]*i+s[9]*r,this.z=s[2]*t+s[6]*i+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=dt(this.x,e.x,t.x),this.y=dt(this.y,e.y,t.y),this.z=dt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=dt(this.x,e,t),this.y=dt(this.y,e,t),this.z=dt(this.z,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(dt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const i=e.x,r=e.y,s=e.z,o=t.x,a=t.y,l=t.z;return this.x=r*l-s*a,this.y=s*o-i*l,this.z=i*a-r*o,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return ff.copy(this).projectOnVector(e),this.sub(ff)}reflect(e){return this.sub(ff.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(dt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y,r=this.z-e.z;return t*t+i*i+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){const r=Math.sin(t)*e;return this.x=r*Math.sin(i),this.y=Math.cos(t)*e,this.z=r*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};x0.prototype.isVector3=!0;let R=x0;const ff=new R,kg=new fn,y0=class y0{constructor(e,t,i,r,s,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,o,a,l,c)}set(e,t,i,r,s,o,a,l,c){const u=this.elements;return u[0]=e,u[1]=r,u[2]=a,u[3]=t,u[4]=s,u[5]=l,u[6]=i,u[7]=o,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,r=t.elements,s=this.elements,o=i[0],a=i[3],l=i[6],c=i[1],u=i[4],h=i[7],f=i[2],p=i[5],g=i[8],M=r[0],v=r[3],d=r[6],m=r[1],_=r[4],x=r[7],w=r[2],E=r[5],y=r[8];return s[0]=o*M+a*m+l*w,s[3]=o*v+a*_+l*E,s[6]=o*d+a*x+l*y,s[1]=c*M+u*m+h*w,s[4]=c*v+u*_+h*E,s[7]=c*d+u*x+h*y,s[2]=f*M+p*m+g*w,s[5]=f*v+p*_+g*E,s[8]=f*d+p*x+g*y,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8];return t*o*u-t*a*c-i*s*u+i*a*l+r*s*c-r*o*l}invert(){const e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],h=u*o-a*c,f=a*l-u*s,p=c*s-o*l,g=t*h+i*f+r*p;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const M=1/g;return e[0]=h*M,e[1]=(r*c-u*i)*M,e[2]=(a*i-r*o)*M,e[3]=f*M,e[4]=(u*t-r*l)*M,e[5]=(r*s-a*t)*M,e[6]=p*M,e[7]=(i*l-c*t)*M,e[8]=(o*t-i*s)*M,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,r,s,o,a){const l=Math.cos(s),c=Math.sin(s);return this.set(i*l,i*c,-i*(l*o+c*a)+o+e,-r*c,r*l,-r*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return pu("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(df.makeScale(e,t)),this}rotate(e){return pu("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(df.makeRotation(-e)),this}translate(e,t){return pu("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(df.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,i=e.elements;for(let r=0;r<9;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}};y0.prototype.isMatrix3=!0;let st=y0;const df=new st,zg=new st().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Bg=new st().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function qw(){const n={enabled:!0,workingColorSpace:Wu,spaces:{},convert:function(r,s,o){return this.enabled===!1||s===o||!s||!o||(this.spaces[s].transfer===bt&&(r.r=Sr(r.r),r.g=Sr(r.g),r.b=Sr(r.b)),this.spaces[s].primaries!==this.spaces[o].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===bt&&(r.r=Vo(r.r),r.g=Vo(r.g),r.b=Vo(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===vr?Xu:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,o){return r.copy(this.spaces[o].fromXYZ).multiply(this.spaces[s].toXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Wu]:{primaries:e,whitePoint:i,transfer:Xu,toXYZ:zg,fromXYZ:Bg,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Wn},outputColorSpaceConfig:{drawingBufferColorSpace:Wn}},[Wn]:{primaries:e,whitePoint:i,transfer:bt,toXYZ:zg,fromXYZ:Bg,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Wn}}}),n}const mt=qw();function Sr(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Vo(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}let eo;class $w{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{eo===void 0&&(eo=Yu("canvas")),eo.width=e.width,eo.height=e.height;const r=eo.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),i=eo}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=Yu("canvas");t.width=e.width,t.height=e.height;const i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);const r=i.getImageData(0,0,e.width,e.height),s=r.data;for(let o=0;o<s.length;o++)s[o]=Sr(s[o]/255)*255;return i.putImageData(r,0,0),t}else if(e.data){const t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(Sr(t[i]/255)*255):t[i]=Sr(t[i]);return{data:t,width:e.width,height:e.height}}else return rt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let Kw=0;class Qm{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Kw++}),this.uuid=ds(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let o=0,a=r.length;o<a;o++)r[o].isDataTexture?s.push(pf(r[o].image)):s.push(pf(r[o]))}else s=pf(r);i.url=s}return t||(e.images[this.uuid]=i),i}}function pf(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?$w.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(rt("Texture: Unable to serialize Texture."),{})}let Zw=0;const mf=new R;class Ln extends Ks{constructor(e=Ln.DEFAULT_IMAGE,t=Ln.DEFAULT_MAPPING,i=hi,r=hi,s=Cn,o=$r,a=Gi,l=ci,c=Ln.DEFAULT_ANISOTROPY,u=vr){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Zw++}),this.uuid=ds(),this.name="",this.source=new Qm(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=r,this.magFilter=s,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Ce(0,0),this.repeat=new Ce(1,1),this.center=new Ce(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new st,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(mf).x}get height(){return this.source.getSize(mf).y}get depth(){return this.source.getSize(mf).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const t in e){const i=e[t];if(i===void 0){rt(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}const r=this[t];if(r===void 0){rt(`Texture.setValues(): property '${t}' does not exist.`);continue}r&&i&&r.isVector2&&i.isVector2||r&&i&&r.isVector3&&i.isVector3||r&&i&&r.isMatrix3&&i.isMatrix3?r.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==L1)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case El:e.x=e.x-Math.floor(e.x);break;case hi:e.x=e.x<0?0:1;break;case tp:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case El:e.y=e.y-Math.floor(e.y);break;case hi:e.y=e.y<0?0:1;break;case tp:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Ln.DEFAULT_IMAGE=null;Ln.DEFAULT_MAPPING=L1;Ln.DEFAULT_ANISOTROPY=1;const M0=class M0{constructor(e=0,t=0,i=0,r=1){this.x=e,this.y=t,this.z=i,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,r){return this.x=e,this.y=t,this.z=i,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,i=this.y,r=this.z,s=this.w,o=e.elements;return this.x=o[0]*t+o[4]*i+o[8]*r+o[12]*s,this.y=o[1]*t+o[5]*i+o[9]*r+o[13]*s,this.z=o[2]*t+o[6]*i+o[10]*r+o[14]*s,this.w=o[3]*t+o[7]*i+o[11]*r+o[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,r,s;const l=e.elements,c=l[0],u=l[4],h=l[8],f=l[1],p=l[5],g=l[9],M=l[2],v=l[6],d=l[10];if(Math.abs(u-f)<.01&&Math.abs(h-M)<.01&&Math.abs(g-v)<.01){if(Math.abs(u+f)<.1&&Math.abs(h+M)<.1&&Math.abs(g+v)<.1&&Math.abs(c+p+d-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const _=(c+1)/2,x=(p+1)/2,w=(d+1)/2,E=(u+f)/4,y=(h+M)/4,S=(g+v)/4;return _>x&&_>w?_<.01?(i=0,r=.707106781,s=.707106781):(i=Math.sqrt(_),r=E/i,s=y/i):x>w?x<.01?(i=.707106781,r=0,s=.707106781):(r=Math.sqrt(x),i=E/r,s=S/r):w<.01?(i=.707106781,r=.707106781,s=0):(s=Math.sqrt(w),i=y/s,r=S/s),this.set(i,r,s,t),this}let m=Math.sqrt((v-g)*(v-g)+(h-M)*(h-M)+(f-u)*(f-u));return Math.abs(m)<.001&&(m=1),this.x=(v-g)/m,this.y=(h-M)/m,this.z=(f-u)/m,this.w=Math.acos((c+p+d-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=dt(this.x,e.x,t.x),this.y=dt(this.y,e.y,t.y),this.z=dt(this.z,e.z,t.z),this.w=dt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=dt(this.x,e,t),this.y=dt(this.y,e,t),this.z=dt(this.z,e,t),this.w=dt(this.w,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(dt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};M0.prototype.isVector4=!0;let Ht=M0;class Jw extends Ks{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Cn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new Ht(0,0,e,t),this.scissorTest=!1,this.viewport=new Ht(0,0,e,t),this.textures=[];const r=i.count;for(let s=0;s<r;s++)this.textures[s]=new Ln({width:e,height:t,depth:i.depth}),this.textures[s].isRenderTargetTexture=!0,this.textures[s].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){const t={minFilter:Cn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=i,this.textures[r].isData3DTexture!==!0&&(this.textures[r].isArrayTexture=this.textures[r].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const r=Object.assign({},e.textures[t].image);this.textures[t].source=new Qm(r)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){const t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class $n extends Jw{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}}class X1 extends Ln{constructor(e=null,t=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=gn,this.minFilter=gn,this.wrapR=hi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class Qw extends Ln{constructor(e=null,t=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=gn,this.minFilter=gn,this.wrapR=hi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}}const th=class th{constructor(e,t,i,r,s,o,a,l,c,u,h,f,p,g,M,v){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,o,a,l,c,u,h,f,p,g,M,v)}set(e,t,i,r,s,o,a,l,c,u,h,f,p,g,M,v){const d=this.elements;return d[0]=e,d[4]=t,d[8]=i,d[12]=r,d[1]=s,d[5]=o,d[9]=a,d[13]=l,d[2]=c,d[6]=u,d[10]=h,d[14]=f,d[3]=p,d[7]=g,d[11]=M,d[15]=v,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new th().fromArray(this.elements)}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){const t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();const t=this.elements,i=e.elements,r=1/to.setFromMatrixColumn(e,0).length(),s=1/to.setFromMatrixColumn(e,1).length(),o=1/to.setFromMatrixColumn(e,2).length();return t[0]=i[0]*r,t[1]=i[1]*r,t[2]=i[2]*r,t[3]=0,t[4]=i[4]*s,t[5]=i[5]*s,t[6]=i[6]*s,t[7]=0,t[8]=i[8]*o,t[9]=i[9]*o,t[10]=i[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,i=e.x,r=e.y,s=e.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(r),c=Math.sin(r),u=Math.cos(s),h=Math.sin(s);if(e.order==="XYZ"){const f=o*u,p=o*h,g=a*u,M=a*h;t[0]=l*u,t[4]=-l*h,t[8]=c,t[1]=p+g*c,t[5]=f-M*c,t[9]=-a*l,t[2]=M-f*c,t[6]=g+p*c,t[10]=o*l}else if(e.order==="YXZ"){const f=l*u,p=l*h,g=c*u,M=c*h;t[0]=f+M*a,t[4]=g*a-p,t[8]=o*c,t[1]=o*h,t[5]=o*u,t[9]=-a,t[2]=p*a-g,t[6]=M+f*a,t[10]=o*l}else if(e.order==="ZXY"){const f=l*u,p=l*h,g=c*u,M=c*h;t[0]=f-M*a,t[4]=-o*h,t[8]=g+p*a,t[1]=p+g*a,t[5]=o*u,t[9]=M-f*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){const f=o*u,p=o*h,g=a*u,M=a*h;t[0]=l*u,t[4]=g*c-p,t[8]=f*c+M,t[1]=l*h,t[5]=M*c+f,t[9]=p*c-g,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){const f=o*l,p=o*c,g=a*l,M=a*c;t[0]=l*u,t[4]=M-f*h,t[8]=g*h+p,t[1]=h,t[5]=o*u,t[9]=-a*u,t[2]=-c*u,t[6]=p*h+g,t[10]=f-M*h}else if(e.order==="XZY"){const f=o*l,p=o*c,g=a*l,M=a*c;t[0]=l*u,t[4]=-h,t[8]=c*u,t[1]=f*h+M,t[5]=o*u,t[9]=p*h-g,t[2]=g*h-p,t[6]=a*u,t[10]=M*h+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(jw,e,eE)}lookAt(e,t,i){const r=this.elements;return si.subVectors(e,t),si.lengthSq()===0&&(si.z=1),si.normalize(),Lr.crossVectors(i,si),Lr.lengthSq()===0&&(Math.abs(i.z)===1?si.x+=1e-4:si.z+=1e-4,si.normalize(),Lr.crossVectors(i,si)),Lr.normalize(),fc.crossVectors(si,Lr),r[0]=Lr.x,r[4]=fc.x,r[8]=si.x,r[1]=Lr.y,r[5]=fc.y,r[9]=si.y,r[2]=Lr.z,r[6]=fc.z,r[10]=si.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,r=t.elements,s=this.elements,o=i[0],a=i[4],l=i[8],c=i[12],u=i[1],h=i[5],f=i[9],p=i[13],g=i[2],M=i[6],v=i[10],d=i[14],m=i[3],_=i[7],x=i[11],w=i[15],E=r[0],y=r[4],S=r[8],C=r[12],A=r[1],I=r[5],O=r[9],H=r[13],F=r[2],q=r[6],J=r[10],G=r[14],W=r[3],B=r[7],$=r[11],j=r[15];return s[0]=o*E+a*A+l*F+c*W,s[4]=o*y+a*I+l*q+c*B,s[8]=o*S+a*O+l*J+c*$,s[12]=o*C+a*H+l*G+c*j,s[1]=u*E+h*A+f*F+p*W,s[5]=u*y+h*I+f*q+p*B,s[9]=u*S+h*O+f*J+p*$,s[13]=u*C+h*H+f*G+p*j,s[2]=g*E+M*A+v*F+d*W,s[6]=g*y+M*I+v*q+d*B,s[10]=g*S+M*O+v*J+d*$,s[14]=g*C+M*H+v*G+d*j,s[3]=m*E+_*A+x*F+w*W,s[7]=m*y+_*I+x*q+w*B,s[11]=m*S+_*O+x*J+w*$,s[15]=m*C+_*H+x*G+w*j,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[4],r=e[8],s=e[12],o=e[1],a=e[5],l=e[9],c=e[13],u=e[2],h=e[6],f=e[10],p=e[14],g=e[3],M=e[7],v=e[11],d=e[15],m=l*p-c*f,_=a*p-c*h,x=a*f-l*h,w=o*p-c*u,E=o*f-l*u,y=o*h-a*u;return t*(M*m-v*_+d*x)-i*(g*m-v*w+d*E)+r*(g*_-M*w+d*y)-s*(g*x-M*E+v*y)}determinantAffine(){const e=this.elements,t=e[0],i=e[4],r=e[8],s=e[1],o=e[5],a=e[9],l=e[2],c=e[6],u=e[10];return t*(o*u-a*c)-i*(s*u-a*l)+r*(s*c-o*l)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){const r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=i),this}invert(){const e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],h=e[9],f=e[10],p=e[11],g=e[12],M=e[13],v=e[14],d=e[15],m=t*a-i*o,_=t*l-r*o,x=t*c-s*o,w=i*l-r*a,E=i*c-s*a,y=r*c-s*l,S=u*M-h*g,C=u*v-f*g,A=u*d-p*g,I=h*v-f*M,O=h*d-p*M,H=f*d-p*v,F=m*H-_*O+x*I+w*A-E*C+y*S;if(F===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const q=1/F;return e[0]=(a*H-l*O+c*I)*q,e[1]=(r*O-i*H-s*I)*q,e[2]=(M*y-v*E+d*w)*q,e[3]=(f*E-h*y-p*w)*q,e[4]=(l*A-o*H-c*C)*q,e[5]=(t*H-r*A+s*C)*q,e[6]=(v*x-g*y-d*_)*q,e[7]=(u*y-f*x+p*_)*q,e[8]=(o*O-a*A+c*S)*q,e[9]=(i*A-t*O-s*S)*q,e[10]=(g*E-M*x+d*m)*q,e[11]=(h*x-u*E-p*m)*q,e[12]=(a*C-o*I-l*S)*q,e[13]=(t*I-i*C+r*S)*q,e[14]=(M*_-g*w-v*m)*q,e[15]=(u*w-h*_+f*m)*q,this}scale(e){const t=this.elements,i=e.x,r=e.y,s=e.z;return t[0]*=i,t[4]*=r,t[8]*=s,t[1]*=i,t[5]*=r,t[9]*=s,t[2]*=i,t[6]*=r,t[10]*=s,t[3]*=i,t[7]*=r,t[11]*=s,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,r))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const i=Math.cos(t),r=Math.sin(t),s=1-i,o=e.x,a=e.y,l=e.z,c=s*o,u=s*a;return this.set(c*o+i,c*a-r*l,c*l+r*a,0,c*a+r*l,u*a+i,u*l-r*o,0,c*l-r*a,u*l+r*o,s*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,r,s,o){return this.set(1,i,s,0,e,1,o,0,t,r,1,0,0,0,0,1),this}compose(e,t,i){const r=this.elements,s=t._x,o=t._y,a=t._z,l=t._w,c=s+s,u=o+o,h=a+a,f=s*c,p=s*u,g=s*h,M=o*u,v=o*h,d=a*h,m=l*c,_=l*u,x=l*h,w=i.x,E=i.y,y=i.z;return r[0]=(1-(M+d))*w,r[1]=(p+x)*w,r[2]=(g-_)*w,r[3]=0,r[4]=(p-x)*E,r[5]=(1-(f+d))*E,r[6]=(v+m)*E,r[7]=0,r[8]=(g+_)*y,r[9]=(v-m)*y,r[10]=(1-(f+M))*y,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,i){const r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];const s=this.determinantAffine();if(s===0)return i.set(1,1,1),t.identity(),this;let o=to.set(r[0],r[1],r[2]).length();const a=to.set(r[4],r[5],r[6]).length(),l=to.set(r[8],r[9],r[10]).length();s<0&&(o=-o),Ui.copy(this);const c=1/o,u=1/a,h=1/l;return Ui.elements[0]*=c,Ui.elements[1]*=c,Ui.elements[2]*=c,Ui.elements[4]*=u,Ui.elements[5]*=u,Ui.elements[6]*=u,Ui.elements[8]*=h,Ui.elements[9]*=h,Ui.elements[10]*=h,t.setFromRotationMatrix(Ui),i.x=o,i.y=a,i.z=l,this}makePerspective(e,t,i,r,s,o,a=Vi,l=!1){const c=this.elements,u=2*s/(t-e),h=2*s/(i-r),f=(t+e)/(t-e),p=(i+r)/(i-r);let g,M;if(l)g=s/(o-s),M=o*s/(o-s);else if(a===Vi)g=-(o+s)/(o-s),M=-2*o*s/(o-s);else if(a===Al)g=-o/(o-s),M=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=h,c[9]=p,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=M,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,i,r,s,o,a=Vi,l=!1){const c=this.elements,u=2/(t-e),h=2/(i-r),f=-(t+e)/(t-e),p=-(i+r)/(i-r);let g,M;if(l)g=1/(o-s),M=o/(o-s);else if(a===Vi)g=-2/(o-s),M=-(o+s)/(o-s);else if(a===Al)g=-1/(o-s),M=-s/(o-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=h,c[9]=0,c[13]=p,c[2]=0,c[6]=0,c[10]=g,c[14]=M,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){const t=this.elements,i=e.elements;for(let r=0;r<16;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}};th.prototype.isMatrix4=!0;let ut=th;const to=new R,Ui=new ut,jw=new R(0,0,0),eE=new R(1,1,1),Lr=new R,fc=new R,si=new R,Hg=new ut,Gg=new fn;class mi{constructor(e=0,t=0,i=0,r=mi.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,r=this._order){return this._x=e,this._y=t,this._z=i,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){const r=e.elements,s=r[0],o=r[4],a=r[8],l=r[1],c=r[5],u=r[9],h=r[2],f=r[6],p=r[10];switch(t){case"XYZ":this._y=Math.asin(dt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,p),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-dt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-h,s),this._z=0);break;case"ZXY":this._x=Math.asin(dt(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-h,p),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-dt(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(f,p),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(dt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-h,s)):(this._x=0,this._y=Math.atan2(a,p));break;case"XZY":this._z=Math.asin(-dt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-u,p),this._y=0);break;default:rt("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return Hg.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Hg,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Gg.setFromEuler(this),this.setFromQuaternion(Gg,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}mi.DEFAULT_ORDER="XYZ";class Y1{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let tE=0;const Vg=new R,no=new fn,ur=new ut,dc=new R,Ma=new R,nE=new R,iE=new fn,Wg=new R(1,0,0),Xg=new R(0,1,0),Yg=new R(0,0,1),qg={type:"added"},rE={type:"removed"},io={type:"childadded",child:null},gf={type:"childremoved",child:null};class tn extends Ks{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:tE++}),this.uuid=ds(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=tn.DEFAULT_UP.clone();const e=new R,t=new mi,i=new fn,r=new R(1,1,1);function s(){i.setFromEuler(t,!1)}function o(){t.setFromQuaternion(i,void 0,!1)}t._onChange(s),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new ut},normalMatrix:{value:new st}}),this.matrix=new ut,this.matrixWorld=new ut,this.matrixAutoUpdate=tn.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=tn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Y1,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return no.setFromAxisAngle(e,t),this.quaternion.multiply(no),this}rotateOnWorldAxis(e,t){return no.setFromAxisAngle(e,t),this.quaternion.premultiply(no),this}rotateX(e){return this.rotateOnAxis(Wg,e)}rotateY(e){return this.rotateOnAxis(Xg,e)}rotateZ(e){return this.rotateOnAxis(Yg,e)}translateOnAxis(e,t){return Vg.copy(e).applyQuaternion(this.quaternion),this.position.add(Vg.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Wg,e)}translateY(e){return this.translateOnAxis(Xg,e)}translateZ(e){return this.translateOnAxis(Yg,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(ur.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?dc.copy(e):dc.set(e,t,i);const r=this.parent;this.updateWorldMatrix(!0,!1),Ma.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ur.lookAt(Ma,dc,this.up):ur.lookAt(dc,Ma,this.up),this.quaternion.setFromRotationMatrix(ur),r&&(ur.extractRotation(r.matrixWorld),no.setFromRotationMatrix(ur),this.quaternion.premultiply(no.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Mt("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(qg),io.child=e,this.dispatchEvent(io),io.child=null):Mt("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(rE),gf.child=e,this.dispatchEvent(gf),gf.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),ur.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),ur.multiply(e.parent.matrixWorld)),e.applyMatrix4(ur),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(qg),io.child=e,this.dispatchEvent(io),io.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,r=this.children.length;i<r;i++){const o=this.children[i].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);const r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ma,e,nE),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ma,iE,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);const t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const e=this.pivot;if(e!==null){const t=e.x,i=e.y,r=e.z,s=this.matrix.elements;s[12]+=t-s[0]*t-s[4]*i-s[8]*r,s[13]+=i-s[1]*t-s[5]*i-s[9]*r,s[14]+=r-s[2]*t-s[6]*i-s[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t,i=!1){const r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),t===!0){const s=this.children;for(let o=0,a=s.length;o<a;o++)s[o].updateWorldMatrix(!1,!0,i)}}toJSON(e){const t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(a=>({...a})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function s(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const l=a.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){const h=l[c];s(e.shapes,h)}else s(e.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(s(e.materials,this.material[l]));r.material=a}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let a=0;a<this.children.length;a++)r.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let a=0;a<this.animations.length;a++){const l=this.animations[a];r.animations.push(s(e.animations,l))}}if(t){const a=o(e.geometries),l=o(e.materials),c=o(e.textures),u=o(e.images),h=o(e.shapes),f=o(e.skeletons),p=o(e.animations),g=o(e.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),u.length>0&&(i.images=u),h.length>0&&(i.shapes=h),f.length>0&&(i.skeletons=f),p.length>0&&(i.animations=p),g.length>0&&(i.nodes=g)}return i.object=r,i;function o(a){const l=[];for(const c in a){const u=a[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){const r=e.children[i];this.add(r.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}}tn.DEFAULT_UP=new R(0,1,0);tn.DEFAULT_MATRIX_AUTO_UPDATE=!0;tn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;class ft extends tn{constructor(){super(),this.isGroup=!0,this.type="Group"}}const sE={type:"move"};class vf{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ft,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ft,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new R,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new R),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ft,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new R,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new R,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let r=null,s=null,o=null;const a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(const M of e.hand.values()){const v=t.getJointPose(M,i),d=this._getHandJoint(c,M);v!==null&&(d.matrix.fromArray(v.transform.matrix),d.matrix.decompose(d.position,d.quaternion,d.scale),d.matrixWorldNeedsUpdate=!0,d.jointRadius=v.radius),d.visible=v!==null}const u=c.joints["index-finger-tip"],h=c.joints["thumb-tip"],f=u.position.distanceTo(h.position),p=.02,g=.005;c.inputState.pinching&&f>p+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&f<=p-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,i),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));a!==null&&(r=t.getPose(e.targetRaySpace,i),r===null&&s!==null&&(r=s),r!==null&&(a.matrix.fromArray(r.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,r.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(r.linearVelocity)):a.hasLinearVelocity=!1,r.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(r.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(sE)))}return a!==null&&(a.visible=r!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const i=new ft;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}}const q1={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ir={h:0,s:0,l:0},pc={h:0,s:0,l:0};function _f(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}class He{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){const r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Wn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,mt.colorSpaceToWorking(this,t),this}setRGB(e,t,i,r=mt.workingColorSpace){return this.r=e,this.g=t,this.b=i,mt.colorSpaceToWorking(this,r),this}setHSL(e,t,i,r=mt.workingColorSpace){if(e=Xw(e,1),t=dt(t,0,1),i=dt(i,0,1),t===0)this.r=this.g=this.b=i;else{const s=i<=.5?i*(1+t):i+t-i*t,o=2*i-s;this.r=_f(o,s,e+1/3),this.g=_f(o,s,e),this.b=_f(o,s,e-1/3)}return mt.colorSpaceToWorking(this,r),this}setStyle(e,t=Wn){function i(s){s!==void 0&&parseFloat(s)<1&&rt("Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s;const o=r[1],a=r[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(100,parseFloat(s[1]))/100,Math.min(100,parseFloat(s[2]))/100,Math.min(100,parseFloat(s[3]))/100,t);break;case"hsl":case"hsla":if(s=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:rt("Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){const s=r[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(s,16),t);rt("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Wn){const i=q1[e.toLowerCase()];return i!==void 0?this.setHex(i,t):rt("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Sr(e.r),this.g=Sr(e.g),this.b=Sr(e.b),this}copyLinearToSRGB(e){return this.r=Vo(e.r),this.g=Vo(e.g),this.b=Vo(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Wn){return mt.workingToColorSpace(Tn.copy(this),e),Math.round(dt(Tn.r*255,0,255))*65536+Math.round(dt(Tn.g*255,0,255))*256+Math.round(dt(Tn.b*255,0,255))}getHexString(e=Wn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=mt.workingColorSpace){mt.workingToColorSpace(Tn.copy(this),t);const i=Tn.r,r=Tn.g,s=Tn.b,o=Math.max(i,r,s),a=Math.min(i,r,s);let l,c;const u=(a+o)/2;if(a===o)l=0,c=0;else{const h=o-a;switch(c=u<=.5?h/(o+a):h/(2-o-a),o){case i:l=(r-s)/h+(r<s?6:0);break;case r:l=(s-i)/h+2;break;case s:l=(i-r)/h+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=mt.workingColorSpace){return mt.workingToColorSpace(Tn.copy(this),t),e.r=Tn.r,e.g=Tn.g,e.b=Tn.b,e}getStyle(e=Wn){mt.workingToColorSpace(Tn.copy(this),e);const t=Tn.r,i=Tn.g,r=Tn.b;return e!==Wn?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(r*255)})`}offsetHSL(e,t,i){return this.getHSL(Ir),this.setHSL(Ir.h+e,Ir.s+t,Ir.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(Ir),e.getHSL(pc);const i=hf(Ir.h,pc.h,t),r=hf(Ir.s,pc.s,t),s=hf(Ir.l,pc.l,t);return this.setHSL(i,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,i=this.g,r=this.b,s=e.elements;return this.r=s[0]*t+s[3]*i+s[6]*r,this.g=s[1]*t+s[4]*i+s[7]*r,this.b=s[2]*t+s[5]*i+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Tn=new He;He.NAMES=q1;class jm{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new He(e),this.density=t}clone(){return new jm(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class e0 extends tn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new mi,this.environmentIntensity=1,this.environmentRotation=new mi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}}const Fi=new R,hr=new R,xf=new R,fr=new R,ro=new R,so=new R,$g=new R,yf=new R,Mf=new R,Sf=new R,wf=new Ht,Ef=new Ht,Tf=new Ht;class Ei{constructor(e=new R,t=new R,i=new R){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,r){r.subVectors(i,t),Fi.subVectors(e,t),r.cross(Fi);const s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,t,i,r,s){Fi.subVectors(r,t),hr.subVectors(i,t),xf.subVectors(e,t);const o=Fi.dot(Fi),a=Fi.dot(hr),l=Fi.dot(xf),c=hr.dot(hr),u=hr.dot(xf),h=o*c-a*a;if(h===0)return s.set(0,0,0),null;const f=1/h,p=(c*l-a*u)*f,g=(o*u-a*l)*f;return s.set(1-p-g,g,p)}static containsPoint(e,t,i,r){return this.getBarycoord(e,t,i,r,fr)===null?!1:fr.x>=0&&fr.y>=0&&fr.x+fr.y<=1}static getInterpolation(e,t,i,r,s,o,a,l){return this.getBarycoord(e,t,i,r,fr)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,fr.x),l.addScaledVector(o,fr.y),l.addScaledVector(a,fr.z),l)}static getInterpolatedAttribute(e,t,i,r,s,o){return wf.setScalar(0),Ef.setScalar(0),Tf.setScalar(0),wf.fromBufferAttribute(e,t),Ef.fromBufferAttribute(e,i),Tf.fromBufferAttribute(e,r),o.setScalar(0),o.addScaledVector(wf,s.x),o.addScaledVector(Ef,s.y),o.addScaledVector(Tf,s.z),o}static isFrontFacing(e,t,i,r){return Fi.subVectors(i,t),hr.subVectors(e,t),Fi.cross(hr).dot(r)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,r){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,i,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Fi.subVectors(this.c,this.b),hr.subVectors(this.a,this.b),Fi.cross(hr).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return Ei.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return Ei.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,r,s){return Ei.getInterpolation(e,this.a,this.b,this.c,t,i,r,s)}containsPoint(e){return Ei.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return Ei.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const i=this.a,r=this.b,s=this.c;let o,a;ro.subVectors(r,i),so.subVectors(s,i),yf.subVectors(e,i);const l=ro.dot(yf),c=so.dot(yf);if(l<=0&&c<=0)return t.copy(i);Mf.subVectors(e,r);const u=ro.dot(Mf),h=so.dot(Mf);if(u>=0&&h<=u)return t.copy(r);const f=l*h-u*c;if(f<=0&&l>=0&&u<=0&&l-u>0)return o=l/(l-u),t.copy(i).addScaledVector(ro,o);Sf.subVectors(e,s);const p=ro.dot(Sf),g=so.dot(Sf);if(g>=0&&p<=g)return t.copy(s);const M=p*c-l*g;if(M<=0&&c>=0&&g<=0)return a=c/(c-g),t.copy(i).addScaledVector(so,a);const v=u*g-p*h;if(v<=0&&h-u>=0&&p-g>=0)return $g.subVectors(s,r),a=(h-u)/(h-u+(p-g)),t.copy(r).addScaledVector($g,a);const d=1/(v+M+f);return o=M*d,a=f*d,t.copy(i).addScaledVector(ro,o).addScaledVector(so,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}class ps{constructor(e=new R(1/0,1/0,1/0),t=new R(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(Oi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(Oi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const i=Oi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const i=e.geometry;if(i!==void 0){const s=i.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let o=0,a=s.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,Oi):Oi.fromBufferAttribute(s,o),Oi.applyMatrix4(e.matrixWorld),this.expandByPoint(Oi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),mc.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),mc.copy(i.boundingBox)),mc.applyMatrix4(e.matrixWorld),this.union(mc)}const r=e.children;for(let s=0,o=r.length;s<o;s++)this.expandByObject(r[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Oi),Oi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Sa),gc.subVectors(this.max,Sa),oo.subVectors(e.a,Sa),ao.subVectors(e.b,Sa),lo.subVectors(e.c,Sa),Nr.subVectors(ao,oo),Dr.subVectors(lo,ao),xs.subVectors(oo,lo);let t=[0,-Nr.z,Nr.y,0,-Dr.z,Dr.y,0,-xs.z,xs.y,Nr.z,0,-Nr.x,Dr.z,0,-Dr.x,xs.z,0,-xs.x,-Nr.y,Nr.x,0,-Dr.y,Dr.x,0,-xs.y,xs.x,0];return!Af(t,oo,ao,lo,gc)||(t=[1,0,0,0,1,0,0,0,1],!Af(t,oo,ao,lo,gc))?!1:(vc.crossVectors(Nr,Dr),t=[vc.x,vc.y,vc.z],Af(t,oo,ao,lo,gc))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Oi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Oi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(dr[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),dr[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),dr[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),dr[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),dr[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),dr[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),dr[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),dr[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(dr),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const dr=[new R,new R,new R,new R,new R,new R,new R,new R],Oi=new R,mc=new ps,oo=new R,ao=new R,lo=new R,Nr=new R,Dr=new R,xs=new R,Sa=new R,gc=new R,vc=new R,ys=new R;function Af(n,e,t,i,r){for(let s=0,o=n.length-3;s<=o;s+=3){ys.fromArray(n,s);const a=r.x*Math.abs(ys.x)+r.y*Math.abs(ys.y)+r.z*Math.abs(ys.z),l=e.dot(ys),c=t.dot(ys),u=i.dot(ys);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>a)return!1}return!0}const jt=new R,_c=new Ce;let oE=0;class Lt extends Ks{constructor(e,t,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:oE++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=H1,this.updateRanges=[],this.gpuType=Hi,this.version=0,this._normalizationScale=e!==void 0?yh(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=t.array[i+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)_c.fromBufferAttribute(this,t),_c.applyMatrix3(e),this.setXY(t,_c.x,_c.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)jt.fromBufferAttribute(this,t),jt.applyMatrix3(e),this.setXYZ(t,jt.x,jt.y,jt.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)jt.fromBufferAttribute(this,t),jt.applyMatrix4(e),this.setXYZ(t,jt.x,jt.y,jt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)jt.fromBufferAttribute(this,t),jt.applyNormalMatrix(e),this.setXYZ(t,jt.x,jt.y,jt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)jt.fromBufferAttribute(this,t),jt.transformDirection(e),this.setXYZ(t,jt.x,jt.y,jt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this}setXYZW(e,t,i,r,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),r=this._normalize(r),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){const t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):V1(e,this.array)}_normalize(e){const t=this._normalizationScale;return t!==void 0?Math.round(e*t):W1(e,this.array)}}class $1 extends Lt{constructor(e,t,i){super(new Uint16Array(e),t,i)}}class K1 extends Lt{constructor(e,t,i){super(new Uint32Array(e),t,i)}}class tt extends Lt{constructor(e,t,i){super(new Float32Array(e),t,i)}}const aE=new ps,wa=new R,bf=new R;class Zs{constructor(e=new R,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const i=this.center;t!==void 0?i.copy(t):aE.setFromPoints(e).getCenter(i);let r=0;for(let s=0,o=e.length;s<o;s++)r=Math.max(r,i.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;wa.subVectors(e,this.center);const t=wa.lengthSq();if(t>this.radius*this.radius){const i=Math.sqrt(t),r=(i-this.radius)*.5;this.center.addScaledVector(wa,r/i),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(bf.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(wa.copy(e.center).add(bf)),this.expandByPoint(wa.copy(e.center).sub(bf))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}let lE=0;const yi=new ut,Cf=new tn,co=new R,oi=new ps,Ea=new ps,cn=new R;class Rt extends Ks{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:lE++}),this.uuid=ds(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Hw(e)?K1:$1)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const s=new st().getNormalMatrix(e);i.applyNormalMatrix(s),i.needsUpdate=!0}const r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return yi.makeRotationFromQuaternion(e),this.applyMatrix4(yi),this}rotateX(e){return yi.makeRotationX(e),this.applyMatrix4(yi),this}rotateY(e){return yi.makeRotationY(e),this.applyMatrix4(yi),this}rotateZ(e){return yi.makeRotationZ(e),this.applyMatrix4(yi),this}translate(e,t,i){return yi.makeTranslation(e,t,i),this.applyMatrix4(yi),this}scale(e,t,i){return yi.makeScale(e,t,i),this.applyMatrix4(yi),this}lookAt(e){return Cf.lookAt(e),Cf.updateMatrix(),this.applyMatrix4(Cf.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(co).negate(),this.translate(co.x,co.y,co.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const i=[];for(let r=0,s=e.length;r<s;r++){const o=e[r];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new tt(i,3))}else{const i=Math.min(e.length,t.count);for(let r=0;r<i;r++){const s=e[r];t.setXYZ(r,s.x,s.y,s.z||0)}e.length>t.count&&rt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ps);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Mt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new R(-1/0,-1/0,-1/0),new R(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,r=t.length;i<r;i++){const s=t[i];oi.setFromBufferAttribute(s),this.morphTargetsRelative?(cn.addVectors(this.boundingBox.min,oi.min),this.boundingBox.expandByPoint(cn),cn.addVectors(this.boundingBox.max,oi.max),this.boundingBox.expandByPoint(cn)):(this.boundingBox.expandByPoint(oi.min),this.boundingBox.expandByPoint(oi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Mt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Zs);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Mt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new R,1/0);return}if(e){const i=this.boundingSphere.center;if(oi.setFromBufferAttribute(e),t)for(let s=0,o=t.length;s<o;s++){const a=t[s];Ea.setFromBufferAttribute(a),this.morphTargetsRelative?(cn.addVectors(oi.min,Ea.min),oi.expandByPoint(cn),cn.addVectors(oi.max,Ea.max),oi.expandByPoint(cn)):(oi.expandByPoint(Ea.min),oi.expandByPoint(Ea.max))}oi.getCenter(i);let r=0;for(let s=0,o=e.count;s<o;s++)cn.fromBufferAttribute(e,s),r=Math.max(r,i.distanceToSquared(cn));if(t)for(let s=0,o=t.length;s<o;s++){const a=t[s],l=this.morphTargetsRelative;for(let c=0,u=a.count;c<u;c++)cn.fromBufferAttribute(a,c),l&&(co.fromBufferAttribute(e,c),cn.add(co)),r=Math.max(r,i.distanceToSquared(cn))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&Mt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Mt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=t.position,r=t.normal,s=t.uv;let o=this.getAttribute("tangent");(o===void 0||o.count!==i.count)&&(o=new Lt(new Float32Array(4*i.count),4),this.setAttribute("tangent",o));const a=[],l=[],c=new Uint8Array(i.count);for(let C=0;C<i.count;C++)a[C]=new R,l[C]=new R;const u=new R,h=new R,f=new R,p=new Ce,g=new Ce,M=new Ce,v=new R,d=new R;function m(C,A,I){c[C]=c[A]=c[I]=1,u.fromBufferAttribute(i,C),h.fromBufferAttribute(i,A),f.fromBufferAttribute(i,I),p.fromBufferAttribute(s,C),g.fromBufferAttribute(s,A),M.fromBufferAttribute(s,I),h.sub(u),f.sub(u),g.sub(p),M.sub(p);const O=1/(g.x*M.y-M.x*g.y);isFinite(O)&&(v.copy(h).multiplyScalar(M.y).addScaledVector(f,-g.y).multiplyScalar(O),d.copy(f).multiplyScalar(g.x).addScaledVector(h,-M.x).multiplyScalar(O),a[C].add(v),a[A].add(v),a[I].add(v),l[C].add(d),l[A].add(d),l[I].add(d))}let _=this.groups;_.length===0&&(_=[{start:0,count:e.count}]);for(let C=0,A=_.length;C<A;++C){const I=_[C],O=I.start,H=I.count;for(let F=O,q=O+H;F<q;F+=3)m(e.getX(F+0),e.getX(F+1),e.getX(F+2))}const x=new R,w=new R,E=new R,y=new R;function S(C){E.fromBufferAttribute(r,C),y.copy(E);const A=a[C];x.copy(A),x.sub(E.multiplyScalar(E.dot(A))).normalize(),w.crossVectors(y,A);const O=w.dot(l[C])<0?-1:1;o.setXYZW(C,x.x,x.y,x.z,O)}for(let C=0,A=i.count;C<A;++C)c[C]&&S(C);this._transformed=!0}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==t.count)i=new Lt(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let f=0,p=i.count;f<p;f++)i.setXYZ(f,0,0,0);const r=new R,s=new R,o=new R,a=new R,l=new R,c=new R,u=new R,h=new R;if(e)for(let f=0,p=e.count;f<p;f+=3){const g=e.getX(f+0),M=e.getX(f+1),v=e.getX(f+2);r.fromBufferAttribute(t,g),s.fromBufferAttribute(t,M),o.fromBufferAttribute(t,v),u.subVectors(o,s),h.subVectors(r,s),u.cross(h),a.fromBufferAttribute(i,g),l.fromBufferAttribute(i,M),c.fromBufferAttribute(i,v),a.add(u),l.add(u),c.add(u),i.setXYZ(g,a.x,a.y,a.z),i.setXYZ(M,l.x,l.y,l.z),i.setXYZ(v,c.x,c.y,c.z)}else for(let f=0,p=t.count;f<p;f+=3)r.fromBufferAttribute(t,f+0),s.fromBufferAttribute(t,f+1),o.fromBufferAttribute(t,f+2),u.subVectors(o,s),h.subVectors(r,s),u.cross(h),i.setXYZ(f+0,u.x,u.y,u.z),i.setXYZ(f+1,u.x,u.y,u.z),i.setXYZ(f+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)cn.fromBufferAttribute(e,t),cn.normalize(),e.setXYZ(t,cn.x,cn.y,cn.z)}toNonIndexed(){function e(a,l){const c=a.array,u=a.itemSize,h=a.normalized,f=new c.constructor(l.length*u);let p=0,g=0;for(let M=0,v=l.length;M<v;M++){a.isInterleavedBufferAttribute?p=l[M]*a.data.stride+a.offset:p=l[M]*u;for(let d=0;d<u;d++)f[g++]=c[p++]}return new Lt(f,u,h)}if(this.index===null)return rt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new Rt,i=this.index.array,r=this.attributes;for(const a in r){const l=r[a],c=e(l,i);t.setAttribute(a,c)}const s=this.morphAttributes;for(const a in s){const l=[],c=s[a];for(let u=0,h=c.length;u<h;u++){const f=c[u],p=e(f,i);l.push(p)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,l=o.length;a<l;a++){const c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const i=this.attributes;for(const l in i){const c=i[l];e.data.attributes[l]=c.toJSON(e.data)}const r={};let s=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],u=[];for(let h=0,f=c.length;h<f;h++){const p=c[h];u.push(p.toJSON(e.data))}u.length>0&&(r[l]=u,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const i=e.index;i!==null&&this.setIndex(i.clone());const r=e.attributes;for(const c in r){const u=r[c];this.setAttribute(c,u.clone(t))}const s=e.morphAttributes;for(const c in s){const u=[],h=s[c];for(let f=0,p=h.length;f<p;f++)u.push(h[f].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;const o=e.groups;for(let c=0,u=o.length;c<u;c++){const h=o[c];this.addGroup(h.start,h.count,h.materialIndex)}const a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());const l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}class cE{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=H1,this.updateRanges=[],this.version=0,this.uuid=ds()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,i){e*=this.stride,i*=t.stride;for(let r=0,s=this.stride;r<s;r++)this.array[e+r]=t.array[i+r];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});const t=Kg(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);const i=new this.array.constructor(e.arrayBuffers[t]),r=new this.constructor(i,this.stride);return r.setUsage(this.usage),r}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});const t=Kg(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));const i={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return i.usage=this.usage,i}}function Kg(n){return n.buffer._uuid===void 0&&(n.buffer._uuid=ds()),n.byteOffset===0&&n.byteLength===n.buffer.byteLength?n.buffer._uuid:n.buffer._uuid+":"+n.byteOffset+":"+n.byteLength}const kn=new R;class $u{constructor(e,t,i,r=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=i,this.normalized=r,this._normalizationScale=e!==void 0?yh(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,i=this.data.count;t<i;t++)kn.fromBufferAttribute(this,t),kn.applyMatrix4(e),this.setXYZ(t,kn.x,kn.y,kn.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)kn.fromBufferAttribute(this,t),kn.applyNormalMatrix(e),this.setXYZ(t,kn.x,kn.y,kn.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)kn.fromBufferAttribute(this,t),kn.transformDirection(e),this.setXYZ(t,kn.x,kn.y,kn.z);return this}getComponent(e,t){let i=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.data.array[e*this.data.stride+this.offset+t]=i,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.data.array[e+0]=t,this.data.array[e+1]=i,this}setXYZ(e,t,i,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=r,this}setXYZW(e,t,i,r,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i),r=this._normalize(r),s=this._normalize(s)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=r,this.data.array[e+3]=s,this}clone(e){if(e===void 0){qu("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let i=0;i<this.count;i++){const r=i*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[r+s])}return new Lt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new $u(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){qu("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let i=0;i<this.count;i++){const r=i*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[r+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){const t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):V1(e,this.data.array)}_normalize(e){const t=this._normalizationScale;return t!==void 0?Math.round(e*t):W1(e,this.data.array)}}const Rf=new R,uE=new R,hE=new st;class Hr{constructor(e=new R(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,r){return this.normal.set(e,t,i),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){const r=Rf.subVectors(i,t).cross(uE.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,i=!0){const r=e.delta(Rf),s=this.normal.dot(r);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const o=-(e.start.dot(this.normal)+this.constant)/s;return i===!0&&(o<0||o>1)?null:t.copy(e.start).addScaledVector(r,o)}intersectsLine(e){const t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const i=t||hE.getNormalMatrix(e),r=this.coplanarPoint(Rf).applyMatrix4(e),s=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}}let fE=0;class $i extends Ks{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:fE++}),this.uuid=ds(),this.name="",this.type="Material",this.blending=ja,this.side=Vs,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=R1,this.blendDst=P1,this.blendEquation=wo,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new He(0,0,0),this.blendAlpha=0,this.depthFunc=Sl,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Uw,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=cf,this.stencilZFail=cf,this.stencilZPass=cf,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const i=e[t];if(i===void 0){rt(`Material: parameter '${t}' has value of undefined.`);continue}const r=this[t];if(r===void 0){rt(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(i):r&&r.isVector2&&i&&i.isVector2||r&&r.isEuler&&i&&i.isEuler||r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(s=>s.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function r(s){const o=[];for(const a in s){const l=s[a];delete l.metadata,o.push(l)}return o}if(t){const s=r(e.textures),o=r(e.images);s.length>0&&(i.textures=s),o.length>0&&(i.images=o)}return i}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new He().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new Hr().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new Ce().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Ce().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let i=null;if(t!==null){const r=t.length;i=new Array(r);for(let s=0;s!==r;++s)i[s]=t[s].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}class Z1 extends $i{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new He(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}let uo;const Ta=new R,ho=new R,fo=new R,po=new Ce,Aa=new Ce,J1=new ut,xc=new R,ba=new R,yc=new R,Zg=new Ce,Pf=new Ce,Jg=new Ce;class dE extends tn{constructor(e=new Z1){if(super(),this.isSprite=!0,this.type="Sprite",uo===void 0){uo=new Rt;const t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new cE(t,5);uo.setIndex([0,1,2,0,2,3]),uo.setAttribute("position",new $u(i,3,0,!1)),uo.setAttribute("uv",new $u(i,2,3,!1))}this.geometry=uo,this.material=e,this.center=new Ce(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&Mt('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),ho.setFromMatrixScale(this.matrixWorld),J1.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),fo.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&ho.multiplyScalar(-fo.z);const i=this.material.rotation;let r,s;i!==0&&(s=Math.cos(i),r=Math.sin(i));const o=this.center;Mc(xc.set(-.5,-.5,0),fo,o,ho,r,s),Mc(ba.set(.5,-.5,0),fo,o,ho,r,s),Mc(yc.set(.5,.5,0),fo,o,ho,r,s),Zg.set(0,0),Pf.set(1,0),Jg.set(1,1);let a=e.ray.intersectTriangle(xc,ba,yc,!1,Ta);if(a===null&&(Mc(ba.set(-.5,.5,0),fo,o,ho,r,s),Pf.set(0,1),a=e.ray.intersectTriangle(xc,yc,ba,!1,Ta),a===null))return;const l=e.ray.origin.distanceTo(Ta);l<e.near||l>e.far||t.push({distance:l,point:Ta.clone(),uv:Ei.getInterpolation(Ta,xc,ba,yc,Zg,Pf,Jg,new Ce),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}toJSON(e){const t=super.toJSON(e);return t.object.center=this.center.toArray(),t}}function Mc(n,e,t,i,r,s){po.subVectors(n,t).addScalar(.5).multiply(i),r!==void 0?(Aa.x=s*po.x-r*po.y,Aa.y=r*po.x+s*po.y):Aa.copy(po),n.copy(e),n.x+=Aa.x,n.y+=Aa.y,n.applyMatrix4(J1)}const pr=new R,Lf=new R,Sc=new R,wc=new R;class t0{constructor(e=new R,t=new R(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,pr)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=pr.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(pr.copy(this.origin).addScaledVector(this.direction,t),pr.distanceToSquared(e))}distanceSqToSegment(e,t,i,r){Lf.copy(e).add(t).multiplyScalar(.5),Sc.copy(t).sub(e).normalize(),wc.copy(this.origin).sub(Lf);const s=e.distanceTo(t)*.5,o=-this.direction.dot(Sc),a=wc.dot(this.direction),l=-wc.dot(Sc),c=wc.lengthSq(),u=Math.abs(1-o*o);let h,f,p,g;if(u>0)if(h=o*l-a,f=o*a-l,g=s*u,h>=0)if(f>=-g)if(f<=g){const M=1/u;h*=M,f*=M,p=h*(h+o*f+2*a)+f*(o*h+f+2*l)+c}else f=s,h=Math.max(0,-(o*f+a)),p=-h*h+f*(f+2*l)+c;else f=-s,h=Math.max(0,-(o*f+a)),p=-h*h+f*(f+2*l)+c;else f<=-g?(h=Math.max(0,-(-o*s+a)),f=h>0?-s:Math.min(Math.max(-s,-l),s),p=-h*h+f*(f+2*l)+c):f<=g?(h=0,f=Math.min(Math.max(-s,-l),s),p=f*(f+2*l)+c):(h=Math.max(0,-(o*s+a)),f=h>0?s:Math.min(Math.max(-s,-l),s),p=-h*h+f*(f+2*l)+c);else f=o>0?-s:s,h=Math.max(0,-(o*f+a)),p=-h*h+f*(f+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,h),r&&r.copy(Lf).addScaledVector(Sc,f),p}intersectSphere(e,t){if(e.radius<0)return null;pr.subVectors(e.center,this.origin);const i=pr.dot(this.direction),r=pr.dot(pr)-i*i,s=e.radius*e.radius;if(r>s)return null;const o=Math.sqrt(s-r),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){const i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,r,s,o,a,l;const c=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,f=this.origin;return c>=0?(i=(e.min.x-f.x)*c,r=(e.max.x-f.x)*c):(i=(e.max.x-f.x)*c,r=(e.min.x-f.x)*c),u>=0?(s=(e.min.y-f.y)*u,o=(e.max.y-f.y)*u):(s=(e.max.y-f.y)*u,o=(e.min.y-f.y)*u),i>o||s>r||((s>i||isNaN(i))&&(i=s),(o<r||isNaN(r))&&(r=o),h>=0?(a=(e.min.z-f.z)*h,l=(e.max.z-f.z)*h):(a=(e.max.z-f.z)*h,l=(e.min.z-f.z)*h),i>l||a>r)||((a>i||i!==i)&&(i=a),(l<r||r!==r)&&(r=l),r<0)?null:this.at(i>=0?i:r,t)}intersectsBox(e){return this.intersectBox(e,pr)!==null}intersectTriangle(e,t,i,r,s){const o=this.origin,a=this.direction,l=a.x,c=a.y,u=a.z,h=e.x-o.x,f=e.y-o.y,p=e.z-o.z,g=t.x-o.x,M=t.y-o.y,v=t.z-o.z,d=i.x-o.x,m=i.y-o.y,_=i.z-o.z,x=Math.abs(l),w=Math.abs(c),E=Math.abs(u);let y,S,C,A,I,O,H,F,q,J,G,W;if(x>=w&&x>=E?(C=l,O=h,q=g,W=d,l>=0?(y=c,S=u,A=f,I=p,H=M,F=v,J=m,G=_):(y=u,S=c,A=p,I=f,H=v,F=M,J=_,G=m)):w>=E?(C=c,O=f,q=M,W=m,c>=0?(y=u,S=l,A=p,I=h,H=v,F=g,J=_,G=d):(y=l,S=u,A=h,I=p,H=g,F=v,J=d,G=_)):(C=u,O=p,q=v,W=_,u>=0?(y=l,S=c,A=h,I=f,H=g,F=M,J=d,G=m):(y=c,S=l,A=f,I=h,H=M,F=g,J=m,G=d)),C===0)return null;const B=y/C,$=S/C,j=1/C,ge=A-B*O,Ve=I-$*O,X=H-B*q,te=F-$*q,Re=J-B*W,Ee=G-$*W,pe=Re*te-Ee*X,ue=ge*Ee-Ve*Re,fe=X*Ve-te*ge;if(r){if(pe<0||ue<0||fe<0)return null}else if((pe<0||ue<0||fe<0)&&(pe>0||ue>0||fe>0))return null;const Z=pe+ue+fe;if(Z===0)return null;const ve=j*(pe*O+ue*q+fe*W);return(Z>0?ve<0:ve>0)?null:this.at(ve/Z,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class ca extends $i{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new He(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new mi,this.combine=_h,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const Qg=new ut,Ms=new t0,Ec=new Zs,jg=new R,Tc=new R,Ac=new R,bc=new R,If=new R,Cc=new R,ev=new R,Rc=new R;class Ke extends tn{constructor(e=new Rt,t=new ca){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){const a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(e,t){const i=this.geometry,r=i.attributes.position,s=i.morphAttributes.position,o=i.morphTargetsRelative;t.fromBufferAttribute(r,e);const a=this.morphTargetInfluences;if(s&&a){Cc.set(0,0,0);for(let l=0,c=s.length;l<c;l++){const u=a[l],h=s[l];u!==0&&(If.fromBufferAttribute(h,e),o?Cc.addScaledVector(If,u):Cc.addScaledVector(If.sub(t),u))}t.add(Cc)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const i=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Ec.copy(i.boundingSphere),Ec.applyMatrix4(s),Ms.copy(e.ray).recast(e.near),!(Ec.containsPoint(Ms.origin)===!1&&(Ms.intersectSphere(Ec,jg)===null||Ms.origin.distanceToSquared(jg)>(e.far-e.near)**2))&&(Qg.copy(s).invert(),Ms.copy(e.ray).applyMatrix4(Qg),!(i.boundingBox!==null&&Ms.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,Ms)))}_computeIntersections(e,t,i){let r;const s=this.geometry,o=this.material,a=s.index,l=s.attributes.position,c=s.attributes.uv,u=s.attributes.uv1,h=s.attributes.normal,f=s.groups,p=s.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,M=f.length;g<M;g++){const v=f[g],d=o[v.materialIndex],m=Math.max(v.start,p.start),_=Math.min(a.count,Math.min(v.start+v.count,p.start+p.count));for(let x=m,w=_;x<w;x+=3){const E=a.getX(x),y=a.getX(x+1),S=a.getX(x+2);r=Pc(this,d,e,i,c,u,h,E,y,S),r&&(r.faceIndex=Math.floor(x/3),r.face.materialIndex=v.materialIndex,t.push(r))}}else{const g=Math.max(0,p.start),M=Math.min(a.count,p.start+p.count);for(let v=g,d=M;v<d;v+=3){const m=a.getX(v),_=a.getX(v+1),x=a.getX(v+2);r=Pc(this,o,e,i,c,u,h,m,_,x),r&&(r.faceIndex=Math.floor(v/3),t.push(r))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,M=f.length;g<M;g++){const v=f[g],d=o[v.materialIndex],m=Math.max(v.start,p.start),_=Math.min(l.count,Math.min(v.start+v.count,p.start+p.count));for(let x=m,w=_;x<w;x+=3){const E=x,y=x+1,S=x+2;r=Pc(this,d,e,i,c,u,h,E,y,S),r&&(r.faceIndex=Math.floor(x/3),r.face.materialIndex=v.materialIndex,t.push(r))}}else{const g=Math.max(0,p.start),M=Math.min(l.count,p.start+p.count);for(let v=g,d=M;v<d;v+=3){const m=v,_=v+1,x=v+2;r=Pc(this,o,e,i,c,u,h,m,_,x),r&&(r.faceIndex=Math.floor(v/3),t.push(r))}}}}function pE(n,e,t,i,r,s,o,a){let l;if(e.side===Yn?l=i.intersectTriangle(o,s,r,!0,a):l=i.intersectTriangle(r,s,o,e.side===Vs,a),l===null)return null;Rc.copy(a),Rc.applyMatrix4(n.matrixWorld);const c=t.ray.origin.distanceTo(Rc);return c<t.near||c>t.far?null:{distance:c,point:Rc.clone(),object:n}}function Pc(n,e,t,i,r,s,o,a,l,c){n.getVertexPosition(a,Tc),n.getVertexPosition(l,Ac),n.getVertexPosition(c,bc);const u=pE(n,e,t,i,Tc,Ac,bc,ev);if(u){const h=new R;Ei.getBarycoord(ev,Tc,Ac,bc,h),r&&(u.uv=Ei.getInterpolatedAttribute(r,a,l,c,h,new Ce)),s&&(u.uv1=Ei.getInterpolatedAttribute(s,a,l,c,h,new Ce)),o&&(u.normal=Ei.getInterpolatedAttribute(o,a,l,c,h,new R),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));const f={a,b:l,c,normal:new R,materialIndex:0};Ei.getNormal(Tc,Ac,bc,f.normal),u.face=f,u.barycoord=h}return u}class n0 extends Ln{constructor(e=null,t=1,i=1,r,s,o,a,l,c=gn,u=gn,h,f){super(null,o,a,l,c,u,r,s,h,f),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Ku extends Lt{constructor(e,t,i,r=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const mo=new ut,tv=new ut,Lc=[],nv=new ps,mE=new ut,Ca=new Ke,Ra=new Zs;class sr extends Ke{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Ku(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<i;r++)this.setMatrixAt(r,mE)}computeBoundingBox(){const e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new ps),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,mo),nv.copy(e.boundingBox).applyMatrix4(mo),this.boundingBox.union(nv)}computeBoundingSphere(){const e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Zs),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,mo),Ra.copy(e.boundingSphere).applyMatrix4(mo),this.boundingSphere.union(Ra)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){const i=t.morphTargetInfluences,r=this.morphTexture.source.data.data,s=i.length+1,o=e*s+1;for(let a=0;a<i.length;a++)i[a]=r[o+a]}raycast(e,t){const i=this.matrixWorld,r=this.count;if(Ca.geometry=this.geometry,Ca.material=this.material,Ca.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ra.copy(this.boundingSphere),Ra.applyMatrix4(i),e.ray.intersectsSphere(Ra)!==!1))for(let s=0;s<r;s++){this.getMatrixAt(s,mo),tv.multiplyMatrices(i,mo),Ca.matrixWorld=tv,Ca.raycast(e,Lc);for(let o=0,a=Lc.length;o<a;o++){const l=Lc[o];l.instanceId=s,l.object=this,t.push(l)}Lc.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new Ku(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){const i=t.morphTargetInfluences,r=i.length+1;this.morphTexture===null&&(this.morphTexture=new n0(new Float32Array(r*this.count),r,this.count,$m,Hi));const s=this.morphTexture.source.data.data;let o=0;for(let c=0;c<i.length;c++)o+=i[c];const a=this.geometry.morphTargetsRelative?1:1-o,l=r*e;return s[l]=a,s.set(i,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const Ss=new Zs,gE=new Ce(.5,.5),Ic=new R;class bl{constructor(e=new Hr,t=new Hr,i=new Hr,r=new Hr,s=new Hr,o=new Hr){this.planes=[e,t,i,r,s,o]}set(e,t,i,r,s,o){const a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(i),a[3].copy(r),a[4].copy(s),a[5].copy(o),this}copy(e){const t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=Vi,i=!1){const r=this.planes,s=e.elements,o=s[0],a=s[1],l=s[2],c=s[3],u=s[4],h=s[5],f=s[6],p=s[7],g=s[8],M=s[9],v=s[10],d=s[11],m=s[12],_=s[13],x=s[14],w=s[15];if(r[0].setComponents(c-o,p-u,d-g,w-m).normalize(),r[1].setComponents(c+o,p+u,d+g,w+m).normalize(),r[2].setComponents(c+a,p+h,d+M,w+_).normalize(),r[3].setComponents(c-a,p-h,d-M,w-_).normalize(),i)r[4].setComponents(l,f,v,x).normalize(),r[5].setComponents(c-l,p-f,d-v,w-x).normalize();else if(r[4].setComponents(c-l,p-f,d-v,w-x).normalize(),t===Vi)r[5].setComponents(c+l,p+f,d+v,w+x).normalize();else if(t===Al)r[5].setComponents(l,f,v,x).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Ss.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Ss.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Ss)}intersectsSprite(e){Ss.center.set(0,0,0);const t=gE.distanceTo(e.center);return Ss.radius=.7071067811865476+t,Ss.applyMatrix4(e.matrixWorld),this.intersectsSphere(Ss)}intersectsSphere(e){const t=this.planes,i=e.center,r=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(i)<r)return!1;return!0}intersectsBox(e){const t=this.planes;for(let i=0;i<6;i++){const r=t[i];if(Ic.x=r.normal.x>0?e.max.x:e.min.x,Ic.y=r.normal.y>0?e.max.y:e.min.y,Ic.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(Ic)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}const iv=new ut;class i0{constructor(){this.coordinateSystem=Vi,this._frustums=[],this._count=0}setFromArrayCamera(e){const t=e.cameras,i=this._frustums;for(let r=0;r<t.length;r++){const s=t[r];iv.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),i[r]===void 0&&(i[r]=new bl),i[r].setFromProjectionMatrix(iv,s.coordinateSystem,s.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsObject(e))return!0;return!1}intersectsSprite(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSprite(e))return!0;return!1}intersectsSphere(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSphere(e))return!0;return!1}intersectsBox(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsBox(e))return!0;return!1}containsPoint(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;const t=this._frustums,i=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new bl),t[r].copy(i[r]);return this._count=e._count,this}clone(){return new i0().copy(this)}}class vE extends $i{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new He(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const Zu=new R,Ju=new R,rv=new ut,Pa=new t0,Nc=new Zs,Nf=new R,sv=new R;class _E extends tn{constructor(e=new Rt,t=new vE){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,i=[0];for(let r=1,s=t.count;r<s;r++)Zu.fromBufferAttribute(t,r-1),Ju.fromBufferAttribute(t,r),i[r]=i[r-1],i[r]+=Zu.distanceTo(Ju);e.setAttribute("lineDistance",new tt(i,1))}else rt("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const i=this.geometry,r=this.matrixWorld,s=e.params.Line.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Nc.copy(i.boundingSphere),Nc.applyMatrix4(r),Nc.radius+=s,e.ray.intersectsSphere(Nc)===!1)return;rv.copy(r).invert(),Pa.copy(e.ray).applyMatrix4(rv);const a=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,u=i.index,f=i.attributes.position;if(u!==null){const p=Math.max(0,o.start),g=Math.min(u.count,o.start+o.count);for(let M=p,v=g-1;M<v;M+=c){const d=u.getX(M),m=u.getX(M+1),_=Dc(this,e,Pa,l,d,m,M);_&&t.push(_)}if(this.isLineLoop){const M=u.getX(g-1),v=u.getX(p),d=Dc(this,e,Pa,l,M,v,g-1);d&&t.push(d)}}else{const p=Math.max(0,o.start),g=Math.min(f.count,o.start+o.count);for(let M=p,v=g-1;M<v;M+=c){const d=Dc(this,e,Pa,l,M,M+1,M);d&&t.push(d)}if(this.isLineLoop){const M=Dc(this,e,Pa,l,g-1,p,g-1);M&&t.push(M)}}}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){const a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}}function Dc(n,e,t,i,r,s,o){const a=n.geometry.attributes.position;if(Zu.fromBufferAttribute(a,r),Ju.fromBufferAttribute(a,s),t.distanceSqToSegment(Zu,Ju,Nf,sv)>i)return;Nf.applyMatrix4(n.matrixWorld);const c=e.ray.origin.distanceTo(Nf);if(!(c<e.near||c>e.far))return{distance:c,point:sv.clone().applyMatrix4(n.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:n}}const ov=new R,av=new R;class xE extends _E{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,i=[];for(let r=0,s=t.count;r<s;r+=2)ov.fromBufferAttribute(t,r),av.fromBufferAttribute(t,r+1),i[r]=r===0?0:i[r-1],i[r+1]=i[r]+ov.distanceTo(av);e.setAttribute("lineDistance",new tt(i,1))}else rt("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class Mh extends $i{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new He(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const lv=new ut,Np=new t0,Uc=new Zs,Fc=new R;class r0 extends tn{constructor(e=new Rt,t=new Mh){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const i=this.geometry,r=this.matrixWorld,s=e.params.Points.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Uc.copy(i.boundingSphere),Uc.applyMatrix4(r),Uc.radius+=s,e.ray.intersectsSphere(Uc)===!1)return;lv.copy(r).invert(),Np.copy(e.ray).applyMatrix4(lv);const a=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=i.index,h=i.attributes.position;if(c!==null){const f=Math.max(0,o.start),p=Math.min(c.count,o.start+o.count);for(let g=f,M=p;g<M;g++){const v=c.getX(g);Fc.fromBufferAttribute(h,v),cv(Fc,v,l,r,e,t,this)}}else{const f=Math.max(0,o.start),p=Math.min(h.count,o.start+o.count);for(let g=f,M=p;g<M;g++)Fc.fromBufferAttribute(h,g),cv(Fc,g,l,r,e,t,this)}}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){const a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}}function cv(n,e,t,i,r,s,o){const a=Np.distanceSqToPoint(n);if(a<t){const l=new R;Np.closestPointToPoint(n,l),l.applyMatrix4(i);const c=r.ray.origin.distanceTo(l);if(c<r.near||c>r.far)return;s.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}class Q1 extends Ln{constructor(e=[],t=Qo,i,r,s,o,a,l,c,u){super(e,t,i,r,s,o,a,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class s0 extends Ln{constructor(e,t,i,r,s,o,a,l,c){super(e,t,i,r,s,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class ta extends Ln{constructor(e,t,i=or,r,s,o,a=gn,l=gn,c,u=as,h=1){if(u!==as&&u!==Kr)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const f={width:e,height:t,depth:h};super(f,r,s,o,a,l,u,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Qm(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}}class j1 extends ta{constructor(e,t=or,i=Qo,r,s,o=gn,a=gn,l,c=as){const u={width:e,height:e,depth:1},h=[u,u,u,u,u,u];super(e,e,t,i,r,s,o,a,l,c),this.image=h,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}}class ey extends Ln{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class Wi extends Rt{constructor(e=1,t=1,i=1,r=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:r,heightSegments:s,depthSegments:o};const a=this;r=Math.floor(r),s=Math.floor(s),o=Math.floor(o);const l=[],c=[],u=[],h=[];let f=0,p=0;g("z","y","x",-1,-1,i,t,e,o,s,0),g("z","y","x",1,-1,i,t,-e,o,s,1),g("x","z","y",1,1,e,i,t,r,o,2),g("x","z","y",1,-1,e,i,-t,r,o,3),g("x","y","z",1,-1,e,t,i,r,s,4),g("x","y","z",-1,-1,e,t,-i,r,s,5),this.setIndex(l),this.setAttribute("position",new tt(c,3)),this.setAttribute("normal",new tt(u,3)),this.setAttribute("uv",new tt(h,2));function g(M,v,d,m,_,x,w,E,y,S,C){const A=x/y,I=w/S,O=x/2,H=w/2,F=E/2,q=y+1,J=S+1;let G=0,W=0;const B=new R;for(let $=0;$<J;$++){const j=$*I-H;for(let ge=0;ge<q;ge++){const Ve=ge*A-O;B[M]=Ve*m,B[v]=j*_,B[d]=F,c.push(B.x,B.y,B.z),B[M]=0,B[v]=0,B[d]=E>0?1:-1,u.push(B.x,B.y,B.z),h.push(ge/y),h.push(1-$/S),G+=1}}for(let $=0;$<S;$++)for(let j=0;j<y;j++){const ge=f+j+q*$,Ve=f+j+q*($+1),X=f+(j+1)+q*($+1),te=f+(j+1)+q*$;l.push(ge,Ve,te),l.push(Ve,X,te),W+=6}a.addGroup(p,W,C),p+=W,f+=G}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Wi(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}class ls extends Rt{constructor(e=1,t=1,i=4,r=8,s=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:i,radialSegments:r,heightSegments:s},t=Math.max(0,t),i=Math.max(1,Math.floor(i)),r=Math.max(3,Math.floor(r)),s=Math.max(1,Math.floor(s));const o=[],a=[],l=[],c=[],u=t/2,h=Math.PI/2*e,f=t,p=2*h+f,g=i*2+s,M=r+1,v=new R,d=new R;for(let m=0;m<=g;m++){let _=0,x=0,w=0,E=0;if(m<=i){const C=m/i,A=C*Math.PI/2;x=-u-e*Math.cos(A),w=e*Math.sin(A),E=-e*Math.cos(A),_=C*h}else if(m<=i+s){const C=(m-i)/s;x=-u+C*t,w=e,E=0,_=h+C*f}else{const C=(m-i-s)/i,A=C*Math.PI/2;x=u+e*Math.sin(A),w=e*Math.cos(A),E=e*Math.sin(A),_=h+f+C*h}const y=Math.max(0,Math.min(1,_/p));let S=0;m===0?S=.5/r:m===g&&(S=-.5/r);for(let C=0;C<=r;C++){const A=C/r,I=A*Math.PI*2,O=Math.sin(I),H=Math.cos(I);d.x=-w*H,d.y=x,d.z=w*O,a.push(d.x,d.y,d.z),v.set(-w*H,E,w*O),v.normalize(),l.push(v.x,v.y,v.z),c.push(A+S,y)}if(m>0){const C=(m-1)*M;for(let A=0;A<r;A++){const I=C+A,O=C+A+1,H=m*M+A,F=m*M+A+1;o.push(I,O,H),o.push(O,F,H)}}}this.setIndex(o),this.setAttribute("position",new tt(a,3)),this.setAttribute("normal",new tt(l,3)),this.setAttribute("uv",new tt(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ls(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}}class cs extends Rt{constructor(e=1,t=32,i=0,r=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:i,thetaLength:r},t=Math.max(3,t);const s=[],o=[],a=[],l=[],c=new R,u=new Ce;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let h=0,f=3;h<=t;h++,f+=3){const p=i+h/t*r;c.x=e*Math.cos(p),c.y=e*Math.sin(p),o.push(c.x,c.y,c.z),a.push(0,0,1),u.x=(o[f]/e+1)/2,u.y=(o[f+1]/e+1)/2,l.push(u.x,u.y)}for(let h=1;h<=t;h++)s.push(h,h+1,0);this.setIndex(s),this.setAttribute("position",new tt(o,3)),this.setAttribute("normal",new tt(a,3)),this.setAttribute("uv",new tt(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new cs(e.radius,e.segments,e.thetaStart,e.thetaLength)}}class ni extends Rt{constructor(e=1,t=1,i=1,r=32,s=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:r,heightSegments:s,openEnded:o,thetaStart:a,thetaLength:l};const c=this;r=Math.floor(r),s=Math.floor(s);const u=[],h=[],f=[],p=[];let g=0;const M=[],v=i/2;let d=0;m(),o===!1&&(e>0&&_(!0),t>0&&_(!1)),this.setIndex(u),this.setAttribute("position",new tt(h,3)),this.setAttribute("normal",new tt(f,3)),this.setAttribute("uv",new tt(p,2));function m(){const x=new R,w=new R;let E=0;const y=(t-e)/i;for(let S=0;S<=s;S++){const C=[],A=S/s,I=A*(t-e)+e;for(let O=0;O<=r;O++){const H=O/r,F=H*l+a,q=Math.sin(F),J=Math.cos(F);w.x=I*q,w.y=-A*i+v,w.z=I*J,h.push(w.x,w.y,w.z),x.set(q,y,J).normalize(),f.push(x.x,x.y,x.z),p.push(H,1-A),C.push(g++)}M.push(C)}for(let S=0;S<r;S++)for(let C=0;C<s;C++){const A=M[C][S],I=M[C+1][S],O=M[C+1][S+1],H=M[C][S+1];(e>0||C!==0)&&(u.push(A,I,H),E+=3),(t>0||C!==s-1)&&(u.push(I,O,H),E+=3)}c.addGroup(d,E,0),d+=E}function _(x){const w=g,E=new Ce,y=new R;let S=0;const C=x===!0?e:t,A=x===!0?1:-1;for(let O=1;O<=r;O++)h.push(0,v*A,0),f.push(0,A,0),p.push(.5,.5),g++;const I=g;for(let O=0;O<=r;O++){const F=O/r*l+a,q=Math.cos(F),J=Math.sin(F);y.x=C*J,y.y=v*A,y.z=C*q,h.push(y.x,y.y,y.z),f.push(0,A,0),E.x=q*.5+.5,E.y=J*.5*A+.5,p.push(E.x,E.y),g++}for(let O=0;O<r;O++){const H=w+O,F=I+O;x===!0?u.push(F,F+1,H):u.push(F+1,F,H),S+=3}c.addGroup(d,S,x===!0?1:2),d+=S}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ni(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Cl extends ni{constructor(e=1,t=1,i=32,r=1,s=!1,o=0,a=Math.PI*2){super(0,e,t,i,r,s,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:i,heightSegments:r,openEnded:s,thetaStart:o,thetaLength:a}}static fromJSON(e){return new Cl(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Sh extends Rt{constructor(e=[],t=[],i=1,r=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:r};const s=[],o=[];a(r),c(i),u(),this.setAttribute("position",new tt(s,3)),this.setAttribute("normal",new tt(s.slice(),3)),this.setAttribute("uv",new tt(o,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function a(m){const _=new R,x=new R,w=new R;for(let E=0;E<t.length;E+=3)p(t[E+0],_),p(t[E+1],x),p(t[E+2],w),l(_,x,w,m)}function l(m,_,x,w){const E=w+1,y=[];for(let S=0;S<=E;S++){y[S]=[];const C=m.clone().lerp(x,S/E),A=_.clone().lerp(x,S/E),I=E-S;for(let O=0;O<=I;O++)O===0&&S===E?y[S][O]=C:y[S][O]=C.clone().lerp(A,O/I)}for(let S=0;S<E;S++)for(let C=0;C<2*(E-S)-1;C++){const A=Math.floor(C/2);C%2===0?(f(y[S][A+1]),f(y[S+1][A]),f(y[S][A])):(f(y[S][A+1]),f(y[S+1][A+1]),f(y[S+1][A]))}}function c(m){const _=new R;for(let x=0;x<s.length;x+=3)_.x=s[x+0],_.y=s[x+1],_.z=s[x+2],_.normalize().multiplyScalar(m),s[x+0]=_.x,s[x+1]=_.y,s[x+2]=_.z}function u(){const m=new R;for(let _=0;_<s.length;_+=3){m.x=s[_+0],m.y=s[_+1],m.z=s[_+2];const x=v(m)/2/Math.PI+.5,w=d(m)/Math.PI+.5;o.push(x,1-w)}g(),h()}function h(){for(let m=0;m<o.length;m+=6){const _=o[m+0],x=o[m+2],w=o[m+4],E=Math.max(_,x,w),y=Math.min(_,x,w);E>.9&&y<.1&&(_<.2&&(o[m+0]+=1),x<.2&&(o[m+2]+=1),w<.2&&(o[m+4]+=1))}}function f(m){s.push(m.x,m.y,m.z)}function p(m,_){const x=m*3;_.x=e[x+0],_.y=e[x+1],_.z=e[x+2]}function g(){const m=new R,_=new R,x=new R,w=new R,E=new Ce,y=new Ce,S=new Ce;for(let C=0,A=0;C<s.length;C+=9,A+=6){m.set(s[C+0],s[C+1],s[C+2]),_.set(s[C+3],s[C+4],s[C+5]),x.set(s[C+6],s[C+7],s[C+8]),E.set(o[A+0],o[A+1]),y.set(o[A+2],o[A+3]),S.set(o[A+4],o[A+5]),w.copy(m).add(_).add(x).divideScalar(3);const I=v(w);M(E,A+0,m,I),M(y,A+2,_,I),M(S,A+4,x,I)}}function M(m,_,x,w){w<0&&m.x===1&&(o[_]=m.x-1),x.x===0&&x.z===0&&(o[_]=w/2/Math.PI+.5)}function v(m){return Math.atan2(m.z,-m.x)}function d(m){return Math.atan2(-m.y,Math.sqrt(m.x*m.x+m.z*m.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Sh(e.vertices,e.indices,e.radius,e.detail)}}class wh extends Sh{constructor(e=1,t=0){const i=(1+Math.sqrt(5))/2,r=1/i,s=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-r,-i,0,-r,i,0,r,-i,0,r,i,-r,-i,0,-r,i,0,r,-i,0,r,i,0,-i,0,-r,i,0,-r,-i,0,r,i,0,r],o=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(s,o,e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new wh(e.radius,e.detail)}}class lr{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){rt("Curve: .getPoint() not implemented.")}getPointAt(e,t){const i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){const t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){const t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){const e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const t=[];let i,r=this.getPoint(0),s=0;t.push(0);for(let o=1;o<=e;o++)i=this.getPoint(o/e),s+=i.distanceTo(r),t.push(s),r=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){const i=this.getLengths();let r=0;const s=i.length;let o;t?o=t:o=e*i[s-1];let a=0,l=s-1,c;for(;a<=l;)if(r=Math.floor(a+(l-a)/2),c=i[r]-o,c<0)a=r+1;else if(c>0)l=r-1;else{l=r;break}if(r=l,i[r]===o)return r/(s-1);const u=i[r],f=i[r+1]-u,p=(o-u)/f;return(r+p)/(s-1)}getTangent(e,t){let r=e-1e-4,s=e+1e-4;r<0&&(r=0),s>1&&(s=1);const o=this.getPoint(r),a=this.getPoint(s),l=t||(o.isVector2?new Ce:new R);return l.copy(a).sub(o).normalize(),l}getTangentAt(e,t){const i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t=!1){const i=new R,r=[],s=[],o=[],a=new R,l=new ut;for(let p=0;p<=e;p++){const g=p/e;r[p]=this.getTangentAt(g,new R)}s[0]=new R,o[0]=new R;let c=Number.MAX_VALUE;const u=Math.abs(r[0].x),h=Math.abs(r[0].y),f=Math.abs(r[0].z);u<=c&&(c=u,i.set(1,0,0)),h<=c&&(c=h,i.set(0,1,0)),f<=c&&i.set(0,0,1),a.crossVectors(r[0],i).normalize(),s[0].crossVectors(r[0],a),o[0].crossVectors(r[0],s[0]);for(let p=1;p<=e;p++){if(s[p]=s[p-1].clone(),o[p]=o[p-1].clone(),a.crossVectors(r[p-1],r[p]),a.length()>Number.EPSILON){a.normalize();const g=Math.acos(dt(r[p-1].dot(r[p]),-1,1));s[p].applyMatrix4(l.makeRotationAxis(a,g))}o[p].crossVectors(r[p],s[p])}if(t===!0){let p=Math.acos(dt(s[0].dot(s[e]),-1,1));p/=e,r[0].dot(a.crossVectors(s[0],s[e]))>0&&(p=-p);for(let g=1;g<=e;g++)s[g].applyMatrix4(l.makeRotationAxis(r[g],p*g)),o[g].crossVectors(r[g],s[g])}return{tangents:r,normals:s,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){const e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}}class o0 extends lr{constructor(e=0,t=0,i=1,r=1,s=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=r,this.aStartAngle=s,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(e,t=new Ce){const i=t,r=Math.PI*2;let s=this.aEndAngle-this.aStartAngle;const o=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=r;for(;s>r;)s-=r;s<Number.EPSILON&&(o?s=0:s=r),this.aClockwise===!0&&!o&&(s===r?s=-r:s=s-r);const a=this.aStartAngle+e*s;let l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const u=Math.cos(this.aRotation),h=Math.sin(this.aRotation),f=l-this.aX,p=c-this.aY;l=f*u-p*h+this.aX,c=f*h+p*u+this.aY}return i.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){const e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}}class yE extends o0{constructor(e,t,i,r,s,o){super(e,t,i,i,r,s,o),this.isArcCurve=!0,this.type="ArcCurve"}}function a0(){let n=0,e=0,t=0,i=0;function r(s,o,a,l){n=s,e=a,t=-3*s+3*o-2*a-l,i=2*s-2*o+a+l}return{initCatmullRom:function(s,o,a,l,c){r(o,a,c*(a-s),c*(l-o))},initNonuniformCatmullRom:function(s,o,a,l,c,u,h){let f=(o-s)/c-(a-s)/(c+u)+(a-o)/u,p=(a-o)/u-(l-o)/(u+h)+(l-a)/h;f*=u,p*=u,r(o,a,f,p)},calc:function(s){const o=s*s,a=o*s;return n+e*s+t*o+i*a}}}const uv=new R,hv=new R,Df=new a0,Uf=new a0,Ff=new a0;class Rl extends lr{constructor(e=[],t=!1,i="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=r}getPoint(e,t=new R){const i=t,r=this.points,s=r.length,o=(s-(this.closed?0:1))*e;let a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/s)+1)*s:l===0&&a===s-1&&(a=s-2,l=1);let c,u;this.closed||a>0?c=r[(a-1)%s]:(hv.subVectors(r[0],r[1]).add(r[0]),c=hv);const h=r[a%s],f=r[(a+1)%s];if(this.closed||a+2<s?u=r[(a+2)%s]:(uv.subVectors(r[s-1],r[s-2]).add(r[s-1]),u=uv),this.curveType==="centripetal"||this.curveType==="chordal"){const p=this.curveType==="chordal"?.5:.25;let g=Math.pow(c.distanceToSquared(h),p),M=Math.pow(h.distanceToSquared(f),p),v=Math.pow(f.distanceToSquared(u),p);M<1e-4&&(M=1),g<1e-4&&(g=M),v<1e-4&&(v=M),Df.initNonuniformCatmullRom(c.x,h.x,f.x,u.x,g,M,v),Uf.initNonuniformCatmullRom(c.y,h.y,f.y,u.y,g,M,v),Ff.initNonuniformCatmullRom(c.z,h.z,f.z,u.z,g,M,v)}else this.curveType==="catmullrom"&&(Df.initCatmullRom(c.x,h.x,f.x,u.x,this.tension),Uf.initCatmullRom(c.y,h.y,f.y,u.y,this.tension),Ff.initCatmullRom(c.z,h.z,f.z,u.z,this.tension));return i.set(Df.calc(l),Uf.calc(l),Ff.calc(l)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){const r=e.points[t];this.points.push(r.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){const r=this.points[t];e.points.push(r.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){const r=e.points[t];this.points.push(new R().fromArray(r))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}}function fv(n,e,t,i,r){const s=(i-e)*.5,o=(r-t)*.5,a=n*n,l=n*a;return(2*t-2*i+s+o)*l+(-3*t+3*i-2*s-o)*a+s*n+t}function ME(n,e){const t=1-n;return t*t*e}function SE(n,e){return 2*(1-n)*n*e}function wE(n,e){return n*n*e}function el(n,e,t,i){return ME(n,e)+SE(n,t)+wE(n,i)}function EE(n,e){const t=1-n;return t*t*t*e}function TE(n,e){const t=1-n;return 3*t*t*n*e}function AE(n,e){return 3*(1-n)*n*n*e}function bE(n,e){return n*n*n*e}function tl(n,e,t,i,r){return EE(n,e)+TE(n,t)+AE(n,i)+bE(n,r)}class ty extends lr{constructor(e=new Ce,t=new Ce,i=new Ce,r=new Ce){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=r}getPoint(e,t=new Ce){const i=t,r=this.v0,s=this.v1,o=this.v2,a=this.v3;return i.set(tl(e,r.x,s.x,o.x,a.x),tl(e,r.y,s.y,o.y,a.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class CE extends lr{constructor(e=new R,t=new R,i=new R,r=new R){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=r}getPoint(e,t=new R){const i=t,r=this.v0,s=this.v1,o=this.v2,a=this.v3;return i.set(tl(e,r.x,s.x,o.x,a.x),tl(e,r.y,s.y,o.y,a.y),tl(e,r.z,s.z,o.z,a.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class ny extends lr{constructor(e=new Ce,t=new Ce){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Ce){const i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Ce){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class RE extends lr{constructor(e=new R,t=new R){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new R){const i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new R){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class iy extends lr{constructor(e=new Ce,t=new Ce,i=new Ce){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new Ce){const i=t,r=this.v0,s=this.v1,o=this.v2;return i.set(el(e,r.x,s.x,o.x),el(e,r.y,s.y,o.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Eh extends lr{constructor(e=new R,t=new R,i=new R){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new R){const i=t,r=this.v0,s=this.v1,o=this.v2;return i.set(el(e,r.x,s.x,o.x),el(e,r.y,s.y,o.y),el(e,r.z,s.z,o.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class ry extends lr{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Ce){const i=t,r=this.points,s=(r.length-1)*e,o=Math.floor(s),a=s-o,l=r[o===0?o:o-1],c=r[o],u=r[o>r.length-2?r.length-1:o+1],h=r[o>r.length-3?r.length-1:o+2];return i.set(fv(a,l.x,c.x,u.x,h.x),fv(a,l.y,c.y,u.y,h.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){const r=e.points[t];this.points.push(r.clone())}return this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){const r=this.points[t];e.points.push(r.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){const r=e.points[t];this.points.push(new Ce().fromArray(r))}return this}}var Dp=Object.freeze({__proto__:null,ArcCurve:yE,CatmullRomCurve3:Rl,CubicBezierCurve:ty,CubicBezierCurve3:CE,EllipseCurve:o0,LineCurve:ny,LineCurve3:RE,QuadraticBezierCurve:iy,QuadraticBezierCurve3:Eh,SplineCurve:ry});class PE extends lr{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){const e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){const i=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Dp[i](t,e))}return this}getPoint(e,t){const i=e*this.getLength(),r=this.getCurveLengths();let s=0;for(;s<r.length;){if(r[s]>=i){const o=r[s]-i,a=this.curves[s],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,t)}s++}return null}getLength(){const e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const e=[];let t=0;for(let i=0,r=this.curves.length;i<r;i++)t+=this.curves[i].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){const t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){const t=[];let i;for(let r=0,s=this.curves;r<s.length;r++){const o=s[r],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,l=o.getPoints(a);for(let c=0;c<l.length;c++){const u=l[c];i&&i.equals(u)||(t.push(u),i=u)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){const r=e.curves[t];this.curves.push(r.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){const e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,i=this.curves.length;t<i;t++){const r=this.curves[t];e.curves.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){const r=e.curves[t];this.curves.push(new Dp[r.type]().fromJSON(r))}return this.cacheLengths=null,this}}class dv extends PE{constructor(e){super(),this.type="Path",this.currentPoint=new Ce,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,i=e.length;t<i;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){const i=new ny(this.currentPoint.clone(),new Ce(e,t));return this.curves.push(i),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,i,r){const s=new iy(this.currentPoint.clone(),new Ce(e,t),new Ce(i,r));return this.curves.push(s),this.currentPoint.set(i,r),this}bezierCurveTo(e,t,i,r,s,o){const a=new ty(this.currentPoint.clone(),new Ce(e,t),new Ce(i,r),new Ce(s,o));return this.curves.push(a),this.currentPoint.set(s,o),this}splineThru(e){const t=[this.currentPoint.clone()].concat(e),i=new ry(t);return this.curves.push(i),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,i,r,s,o){const a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+a,t+l,i,r,s,o),this}absarc(e,t,i,r,s,o){return this.absellipse(e,t,i,i,r,s,o),this}ellipse(e,t,i,r,s,o,a,l){const c=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(e+c,t+u,i,r,s,o,a,l),this}absellipse(e,t,i,r,s,o,a,l){const c=new o0(e,t,i,r,s,o,a,l);if(this.curves.length>0){const h=c.getPoint(0);h.equals(this.currentPoint)||this.lineTo(h.x,h.y)}this.curves.push(c);const u=c.getPoint(1);return this.currentPoint.copy(u),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){const e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}}class l0 extends dv{constructor(e){super(e),this.uuid=ds(),this.type="Shape",this.holes=[]}getPointsHoles(e){const t=[];for(let i=0,r=this.holes.length;i<r;i++)t[i]=this.holes[i].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){const r=e.holes[t];this.holes.push(r.clone())}return this}toJSON(){const e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,i=this.holes.length;t<i;t++){const r=this.holes[t];e.holes.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){const r=e.holes[t];this.holes.push(new dv().fromJSON(r))}return this}}function LE(n,e,t=2){const i=e&&e.length,r=i?e[0]*t:n.length;let s=sy(n,0,r,t,!0);const o=[];if(!s||s.next===s.prev)return o;let a,l,c;if(i&&(s=FE(n,e,s,t)),n.length>80*t){a=n[0],l=n[1];let u=a,h=l;for(let f=t;f<r;f+=t){const p=n[f],g=n[f+1];p<a&&(a=p),g<l&&(l=g),p>u&&(u=p),g>h&&(h=g)}c=Math.max(u-a,h-l),c=c!==0?32767/c:0}return Pl(s,o,t,a,l,c,0),o}function sy(n,e,t,i,r){let s;if(r===qE(n,e,t,i)>0)for(let o=e;o<t;o+=i)s=pv(o/i|0,n[o],n[o+1],s);else for(let o=t-i;o>=e;o-=i)s=pv(o/i|0,n[o],n[o+1],s);return s&&na(s,s.next)&&(Il(s),s=s.next),s}function Xs(n,e){if(!n)return n;e||(e=n);let t=n,i;do if(i=!1,!t.steiner&&(na(t,t.next)||Xt(t.prev,t,t.next)===0)){if(Il(t),t=e=t.prev,t===t.next)break;i=!0}else t=t.next;while(i||t!==e);return e}function Pl(n,e,t,i,r,s,o){if(!n)return;!o&&s&&HE(n,i,r,s);let a=n;for(;n.prev!==n.next;){const l=n.prev,c=n.next;if(s?NE(n,i,r,s):IE(n)){e.push(l.i,n.i,c.i),Il(n),n=c.next,a=c.next;continue}if(n=c,n===a){o?o===1?(n=DE(Xs(n),e),Pl(n,e,t,i,r,s,2)):o===2&&UE(n,e,t,i,r,s):Pl(Xs(n),e,t,i,r,s,1);break}}}function IE(n){const e=n.prev,t=n,i=n.next;if(Xt(e,t,i)>=0)return!1;const r=e.x,s=t.x,o=i.x,a=e.y,l=t.y,c=i.y,u=Math.min(r,s,o),h=Math.min(a,l,c),f=Math.max(r,s,o),p=Math.max(a,l,c);let g=i.next;for(;g!==e;){if(g.x>=u&&g.x<=f&&g.y>=h&&g.y<=p&&Ba(r,a,s,l,o,c,g.x,g.y)&&Xt(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function NE(n,e,t,i){const r=n.prev,s=n,o=n.next;if(Xt(r,s,o)>=0)return!1;const a=r.x,l=s.x,c=o.x,u=r.y,h=s.y,f=o.y,p=Math.min(a,l,c),g=Math.min(u,h,f),M=Math.max(a,l,c),v=Math.max(u,h,f),d=Up(p,g,e,t,i),m=Up(M,v,e,t,i);let _=n.prevZ,x=n.nextZ;for(;_&&_.z>=d&&x&&x.z<=m;){if(_.x>=p&&_.x<=M&&_.y>=g&&_.y<=v&&_!==r&&_!==o&&Ba(a,u,l,h,c,f,_.x,_.y)&&Xt(_.prev,_,_.next)>=0||(_=_.prevZ,x.x>=p&&x.x<=M&&x.y>=g&&x.y<=v&&x!==r&&x!==o&&Ba(a,u,l,h,c,f,x.x,x.y)&&Xt(x.prev,x,x.next)>=0))return!1;x=x.nextZ}for(;_&&_.z>=d;){if(_.x>=p&&_.x<=M&&_.y>=g&&_.y<=v&&_!==r&&_!==o&&Ba(a,u,l,h,c,f,_.x,_.y)&&Xt(_.prev,_,_.next)>=0)return!1;_=_.prevZ}for(;x&&x.z<=m;){if(x.x>=p&&x.x<=M&&x.y>=g&&x.y<=v&&x!==r&&x!==o&&Ba(a,u,l,h,c,f,x.x,x.y)&&Xt(x.prev,x,x.next)>=0)return!1;x=x.nextZ}return!0}function DE(n,e){let t=n;do{const i=t.prev,r=t.next.next;!na(i,r)&&ay(i,t,t.next,r)&&Ll(i,r)&&Ll(r,i)&&(e.push(i.i,t.i,r.i),Il(t),Il(t.next),t=n=r),t=t.next}while(t!==n);return Xs(t)}function UE(n,e,t,i,r,s){let o=n;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&WE(o,a)){let l=ly(o,a);o=Xs(o,o.next),l=Xs(l,l.next),Pl(o,e,t,i,r,s,0),Pl(l,e,t,i,r,s,0);return}a=a.next}o=o.next}while(o!==n)}function FE(n,e,t,i){const r=[];for(let s=0,o=e.length;s<o;s++){const a=e[s]*i,l=s<o-1?e[s+1]*i:n.length,c=sy(n,a,l,i,!1);c===c.next&&(c.steiner=!0),r.push(VE(c))}r.sort(OE);for(let s=0;s<r.length;s++)t=kE(r[s],t);return t}function OE(n,e){let t=n.x-e.x;if(t===0&&(t=n.y-e.y,t===0)){const i=(n.next.y-n.y)/(n.next.x-n.x),r=(e.next.y-e.y)/(e.next.x-e.x);t=i-r}return t}function kE(n,e){const t=zE(n,e);if(!t)return e;const i=ly(t,n);return Xs(i,i.next),Xs(t,t.next)}function zE(n,e){let t=e;const i=n.x,r=n.y;let s=-1/0,o;if(na(n,t))return t;do{if(na(n,t.next))return t.next;if(r<=t.y&&r>=t.next.y&&t.next.y!==t.y){const h=t.x+(r-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(h<=i&&h>s&&(s=h,o=t.x<t.next.x?t:t.next,h===i))return o}t=t.next}while(t!==e);if(!o)return null;const a=o,l=o.x,c=o.y;let u=1/0;t=o;do{if(i>=t.x&&t.x>=l&&i!==t.x&&oy(r<c?i:s,r,l,c,r<c?s:i,r,t.x,t.y)){const h=Math.abs(r-t.y)/(i-t.x);Ll(t,n)&&(h<u||h===u&&(t.x>o.x||t.x===o.x&&BE(o,t)))&&(o=t,u=h)}t=t.next}while(t!==a);return o}function BE(n,e){return Xt(n.prev,n,e.prev)<0&&Xt(e.next,n,n.next)<0}function HE(n,e,t,i){let r=n;do r.z===0&&(r.z=Up(r.x,r.y,e,t,i)),r.prevZ=r.prev,r.nextZ=r.next,r=r.next;while(r!==n);r.prevZ.nextZ=null,r.prevZ=null,GE(r)}function GE(n){let e,t=1;do{let i=n,r;n=null;let s=null;for(e=0;i;){e++;let o=i,a=0;for(let c=0;c<t&&(a++,o=o.nextZ,!!o);c++);let l=t;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||i.z<=o.z)?(r=i,i=i.nextZ,a--):(r=o,o=o.nextZ,l--),s?s.nextZ=r:n=r,r.prevZ=s,s=r;i=o}s.nextZ=null,t*=2}while(e>1);return n}function Up(n,e,t,i,r){return n=(n-t)*r|0,e=(e-i)*r|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,n|e<<1}function VE(n){let e=n,t=n;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==n);return t}function oy(n,e,t,i,r,s,o,a){return(r-o)*(e-a)>=(n-o)*(s-a)&&(n-o)*(i-a)>=(t-o)*(e-a)&&(t-o)*(s-a)>=(r-o)*(i-a)}function Ba(n,e,t,i,r,s,o,a){return!(n===o&&e===a)&&oy(n,e,t,i,r,s,o,a)}function WE(n,e){return n.next.i!==e.i&&n.prev.i!==e.i&&!XE(n,e)&&(Ll(n,e)&&Ll(e,n)&&YE(n,e)&&(Xt(n.prev,n,e.prev)||Xt(n,e.prev,e))||na(n,e)&&Xt(n.prev,n,n.next)>0&&Xt(e.prev,e,e.next)>0)}function Xt(n,e,t){return(e.y-n.y)*(t.x-e.x)-(e.x-n.x)*(t.y-e.y)}function na(n,e){return n.x===e.x&&n.y===e.y}function ay(n,e,t,i){const r=kc(Xt(n,e,t)),s=kc(Xt(n,e,i)),o=kc(Xt(t,i,n)),a=kc(Xt(t,i,e));return!!(r!==s&&o!==a||r===0&&Oc(n,t,e)||s===0&&Oc(n,i,e)||o===0&&Oc(t,n,i)||a===0&&Oc(t,e,i))}function Oc(n,e,t){return e.x<=Math.max(n.x,t.x)&&e.x>=Math.min(n.x,t.x)&&e.y<=Math.max(n.y,t.y)&&e.y>=Math.min(n.y,t.y)}function kc(n){return n>0?1:n<0?-1:0}function XE(n,e){let t=n;do{if(t.i!==n.i&&t.next.i!==n.i&&t.i!==e.i&&t.next.i!==e.i&&ay(t,t.next,n,e))return!0;t=t.next}while(t!==n);return!1}function Ll(n,e){return Xt(n.prev,n,n.next)<0?Xt(n,e,n.next)>=0&&Xt(n,n.prev,e)>=0:Xt(n,e,n.prev)<0||Xt(n,n.next,e)<0}function YE(n,e){let t=n,i=!1;const r=(n.x+e.x)/2,s=(n.y+e.y)/2;do t.y>s!=t.next.y>s&&t.next.y!==t.y&&r<(t.next.x-t.x)*(s-t.y)/(t.next.y-t.y)+t.x&&(i=!i),t=t.next;while(t!==n);return i}function ly(n,e){const t=Fp(n.i,n.x,n.y),i=Fp(e.i,e.x,e.y),r=n.next,s=e.prev;return n.next=e,e.prev=n,t.next=r,r.prev=t,i.next=t,t.prev=i,s.next=i,i.prev=s,i}function pv(n,e,t,i){const r=Fp(n,e,t);return i?(r.next=i.next,r.prev=i,i.next.prev=r,i.next=r):(r.prev=r,r.next=r),r}function Il(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function Fp(n,e,t){return{i:n,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function qE(n,e,t,i){let r=0;for(let s=e,o=t-i;s<t;s+=i)r+=(n[o]-n[s])*(n[s+1]+n[o+1]),o=s;return r}class $E{static triangulate(e,t,i=2){return LE(e,t,i)}}class nl{static area(e){const t=e.length;let i=0;for(let r=t-1,s=0;s<t;r=s++)i+=e[r].x*e[s].y-e[s].x*e[r].y;return i*.5}static isClockWise(e){return nl.area(e)<0}static triangulateShape(e,t){const i=[],r=[],s=[];mv(e),gv(i,e);let o=e.length;t.forEach(mv);for(let l=0;l<t.length;l++)r.push(o),o+=t[l].length,gv(i,t[l]);const a=$E.triangulate(i,r);for(let l=0;l<a.length;l+=3)s.push(a.slice(l,l+3));return s}}function mv(n){const e=n.length;e>2&&n[e-1].equals(n[0])&&n.pop()}function gv(n,e){for(let t=0;t<e.length;t++)n.push(e[t].x),n.push(e[t].y)}class Th extends Sh{constructor(e=1,t=0){const i=(1+Math.sqrt(5))/2,r=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],s=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(r,s,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new Th(e.radius,e.detail)}}class Ti extends Rt{constructor(e=1,t=1,i=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:r};const s=e/2,o=t/2,a=Math.floor(i),l=Math.floor(r),c=a+1,u=l+1,h=e/a,f=t/l,p=[],g=[],M=[],v=[];for(let d=0;d<u;d++){const m=d*f-o;for(let _=0;_<c;_++){const x=_*h-s;g.push(x,-m,0),M.push(0,0,1),v.push(_/a),v.push(1-d/l)}}for(let d=0;d<l;d++)for(let m=0;m<a;m++){const _=m+c*d,x=m+c*(d+1),w=m+1+c*(d+1),E=m+1+c*d;p.push(_,x,E),p.push(x,w,E)}this.setIndex(p),this.setAttribute("position",new tt(g,3)),this.setAttribute("normal",new tt(M,3)),this.setAttribute("uv",new tt(v,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ti(e.width,e.height,e.widthSegments,e.heightSegments)}}class Ah extends Rt{constructor(e=new l0([new Ce(0,.5),new Ce(-.5,-.5),new Ce(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};const i=[],r=[],s=[],o=[];let a=0,l=0;if(Array.isArray(e)===!1)c(e);else for(let u=0;u<e.length;u++)c(e[u]),this.addGroup(a,l,u),a+=l,l=0;this.setIndex(i),this.setAttribute("position",new tt(r,3)),this.setAttribute("normal",new tt(s,3)),this.setAttribute("uv",new tt(o,2));function c(u){const h=r.length/3,f=u.extractPoints(t);let p=f.shape;const g=f.holes;nl.isClockWise(p)===!1&&(p=p.reverse());for(let v=0,d=g.length;v<d;v++){const m=g[v];nl.isClockWise(m)===!0&&(g[v]=m.reverse())}const M=nl.triangulateShape(p,g);for(let v=0,d=g.length;v<d;v++){const m=g[v];p=p.concat(m)}for(let v=0,d=p.length;v<d;v++){const m=p[v];r.push(m.x,m.y,0),s.push(0,0,1),o.push(m.x,m.y)}for(let v=0,d=M.length;v<d;v++){const m=M[v],_=m[0]+h,x=m[1]+h,w=m[2]+h;i.push(_,x,w),l+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON(),t=this.parameters.shapes;return KE(t,e)}static fromJSON(e,t){const i=[];for(let r=0,s=e.shapes.length;r<s;r++){const o=t[e.shapes[r]];i.push(o)}return new Ah(i,e.curveSegments)}}function KE(n,e){if(e.shapes=[],Array.isArray(n))for(let t=0,i=n.length;t<i;t++){const r=n[t];e.shapes.push(r.uuid)}else e.shapes.push(n.uuid);return e}class Nn extends Rt{constructor(e=1,t=32,i=16,r=0,s=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:r,phiLength:s,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));const l=Math.min(o+a,Math.PI);let c=0;const u=[],h=new R,f=new R,p=[],g=[],M=[],v=[];for(let d=0;d<=i;d++){const m=[],_=d/i,x=o+_*a,w=e*Math.cos(x),E=Math.sqrt(e*e-w*w);let y=0;d===0&&o===0?y=.5/t:d===i&&l===Math.PI&&(y=-.5/t);for(let S=0;S<=t;S++){const C=S/t,A=r+C*s;h.x=-E*Math.cos(A),h.y=w,h.z=E*Math.sin(A),g.push(h.x,h.y,h.z),f.copy(h).normalize(),M.push(f.x,f.y,f.z),v.push(C+y,1-_),m.push(c++)}u.push(m)}for(let d=0;d<i;d++)for(let m=0;m<t;m++){const _=u[d][m+1],x=u[d][m],w=u[d+1][m],E=u[d+1][m+1];(d!==0||o>0)&&p.push(_,x,E),(d!==i-1||l<Math.PI)&&p.push(x,w,E)}this.setIndex(p),this.setAttribute("position",new tt(g,3)),this.setAttribute("normal",new tt(M,3)),this.setAttribute("uv",new tt(v,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Nn(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class Fs extends Rt{constructor(e=1,t=.4,i=12,r=48,s=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:r,arc:s,thetaStart:o,thetaLength:a},i=Math.floor(i),r=Math.floor(r);const l=[],c=[],u=[],h=[],f=new R,p=new R,g=new R;for(let M=0;M<=i;M++){const v=o+M/i*a;for(let d=0;d<=r;d++){const m=d/r*s;p.x=(e+t*Math.cos(v))*Math.cos(m),p.y=(e+t*Math.cos(v))*Math.sin(m),p.z=t*Math.sin(v),c.push(p.x,p.y,p.z),f.x=e*Math.cos(m),f.y=e*Math.sin(m),g.subVectors(p,f).normalize(),u.push(g.x,g.y,g.z),h.push(d/r),h.push(M/i)}}for(let M=1;M<=i;M++)for(let v=1;v<=r;v++){const d=(r+1)*M+v-1,m=(r+1)*(M-1)+v-1,_=(r+1)*(M-1)+v,x=(r+1)*M+v;l.push(d,m,x),l.push(m,_,x)}this.setIndex(l),this.setAttribute("position",new tt(c,3)),this.setAttribute("normal",new tt(u,3)),this.setAttribute("uv",new tt(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Fs(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}}class ua extends Rt{constructor(e=new Eh(new R(-1,-1,0),new R(-1,1,0),new R(1,1,0)),t=64,i=1,r=8,s=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:i,radialSegments:r,closed:s};const o=e.computeFrenetFrames(t,s);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;const a=new R,l=new R,c=new Ce;let u=new R;const h=[],f=[],p=[],g=[];M(),this.setIndex(g),this.setAttribute("position",new tt(h,3)),this.setAttribute("normal",new tt(f,3)),this.setAttribute("uv",new tt(p,2));function M(){for(let _=0;_<t;_++)v(_);v(s===!1?t:0),m(),d()}function v(_){u=e.getPointAt(_/t,u);const x=o.normals[_],w=o.binormals[_];for(let E=0;E<=r;E++){const y=E/r*Math.PI*2,S=Math.sin(y),C=-Math.cos(y);l.x=C*x.x+S*w.x,l.y=C*x.y+S*w.y,l.z=C*x.z+S*w.z,l.normalize(),f.push(l.x,l.y,l.z),a.x=u.x+i*l.x,a.y=u.y+i*l.y,a.z=u.z+i*l.z,h.push(a.x,a.y,a.z)}}function d(){for(let _=1;_<=t;_++)for(let x=1;x<=r;x++){const w=(r+1)*(_-1)+(x-1),E=(r+1)*_+(x-1),y=(r+1)*_+x,S=(r+1)*(_-1)+x;g.push(w,E,S),g.push(E,y,S)}}function m(){for(let _=0;_<=t;_++)for(let x=0;x<=r;x++)c.x=_/t,c.y=x/r,p.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new ua(new Dp[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}}function ia(n){const e={};for(const t in n){e[t]={};for(const i in n[t]){const r=n[t][i];if(vv(r))r.isRenderTargetTexture?(rt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=r.clone();else if(Array.isArray(r))if(vv(r[0])){const s=[];for(let o=0,a=r.length;o<a;o++)s[o]=r[o].clone();e[t][i]=s}else e[t][i]=r.slice();else e[t][i]=r}}return e}function Hn(n){const e={};for(let t=0;t<n.length;t++){const i=ia(n[t]);for(const r in i)e[r]=i[r]}return e}function vv(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function ZE(n){const e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function cy(n){const e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:mt.workingColorSpace}const Nl={clone:ia,merge:Hn};var JE=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,QE=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Rn extends $i{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=JE,this.fragmentShader=QE,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=ia(e.uniforms),this.uniformsGroups=ZE(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const r in this.uniforms){const o=this.uniforms[r].value;o&&o.isTexture?t.uniforms[r]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[r]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[r]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[r]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[r]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[r]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[r]={type:"m4",value:o.toArray()}:t.uniforms[r]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const i={};for(const r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(const i in e.uniforms){const r=e.uniforms[i];switch(this.uniforms[i]={},r.type){case"t":this.uniforms[i].value=t[r.value]||null;break;case"c":this.uniforms[i].value=new He().setHex(r.value);break;case"v2":this.uniforms[i].value=new Ce().fromArray(r.value);break;case"v3":this.uniforms[i].value=new R().fromArray(r.value);break;case"v4":this.uniforms[i].value=new Ht().fromArray(r.value);break;case"m3":this.uniforms[i].value=new st().fromArray(r.value);break;case"m4":this.uniforms[i].value=new ut().fromArray(r.value);break;default:this.uniforms[i].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(const i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}}class uy extends Rn{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class et extends $i{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new He(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new He(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ea,this.normalScale=new Ce(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new mi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class jE extends $i{constructor(e){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new He(16777215),this.specular=new He(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new He(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ea,this.normalScale=new Ce(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new mi,this.combine=_h,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.specular.copy(e.specular),this.shininess=e.shininess,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class _v extends $i{constructor(e){super(),this.isMeshToonMaterial=!0,this.defines={TOON:""},this.type="MeshToonMaterial",this.color=new He(16777215),this.map=null,this.gradientMap=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new He(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ea,this.normalScale=new Ce(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.gradientMap=e.gradientMap,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.alphaMap=e.alphaMap,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}class e2 extends $i{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new He(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new He(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ea,this.normalScale=new Ce(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new mi,this.combine=_h,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class t2 extends $i{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Nw,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class n2 extends $i{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}class bh extends tn{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new He(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}}class hy extends bh{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(tn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new He(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){const t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}}const Of=new ut,xv=new R,yv=new R;class fy{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ce(512,512),this.mapType=ci,this.map=null,this.mapPass=null,this.matrix=new ut,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new bl,this._frameExtents=new Ce(1,1),this._viewportCount=1,this._viewports=[new Ht(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera;xv.setFromMatrixPosition(e.matrixWorld),t.position.copy(xv),yv.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(yv),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,i,r){Of.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),i.setFromProjectionMatrix(Of,e.coordinateSystem,e.reversedDepth);const s=this._frameExtents,o=r?r.z/s.x:1,a=r?r.w/s.y:1,l=r?r.x/s.x:0,c=r?r.y/s.y:0;e.coordinateSystem===Al||e.reversedDepth?t.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,1,0,0,0,0,1):t.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,.5,.5,0,0,0,1),t.multiply(Of)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}const zc=new R,Bc=new fn,Zi=new R;class dy extends tn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ut,this.projectionMatrix=new ut,this.projectionMatrixInverse=new ut,this.coordinateSystem=Vi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(zc,Bc,Zi),Zi.x===1&&Zi.y===1&&Zi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(zc,Bc,Zi.set(1,1,1)).invert()}updateWorldMatrix(e,t,i=!1){super.updateWorldMatrix(e,t,i),this.matrixWorld.decompose(zc,Bc,Zi),Zi.x===1&&Zi.y===1&&Zi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(zc,Bc,Zi.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}}const Ur=new R,Mv=new Ce,Sv=new Ce;class li extends dy{constructor(e=50,t=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=Ip*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(uf*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Ip*2*Math.atan(Math.tan(uf*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){Ur.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Ur.x,Ur.y).multiplyScalar(-e/Ur.z),Ur.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Ur.x,Ur.y).multiplyScalar(-e/Ur.z)}getViewSize(e,t){return this.getViewBounds(e,Mv,Sv),t.subVectors(Sv,Mv)}setViewOffset(e,t,i,r,s,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(uf*.5*this.fov)/this.zoom,i=2*t,r=this.aspect*i,s=-.5*r;const o=this.view;if(this.view!==null&&this.view.enabled){const l=o.fullWidth,c=o.fullHeight;s+=o.offsetX*r/l,t-=o.offsetY*i/c,r*=o.width/l,i*=o.height/c}const a=this.filmOffset;a!==0&&(s+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}class i2 extends fy{constructor(){super(new li(90,1,.5,500)),this.isPointLightShadow=!0}}class r2 extends bh{constructor(e,t,i=0,r=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=r,this.shadow=new i2}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}}class c0 extends dy{constructor(e=-1,t=1,i=1,r=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=r,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,r,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2;let s=i-e,o=i+e,a=r+t,l=r-t;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,o=s+c*this.view.width,a-=u*this.view.offsetY,l=a-u*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class s2 extends fy{constructor(){super(new c0(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Op extends bh{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(tn.DEFAULT_UP),this.updateMatrix(),this.target=new tn,this.shadow=new s2}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}}const go=-90,vo=1;class kp extends tn{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const r=new li(go,vo,e,t);r.layers=this.layers,this.add(r);const s=new li(go,vo,e,t);s.layers=this.layers,this.add(s);const o=new li(go,vo,e,t);o.layers=this.layers,this.add(o);const a=new li(go,vo,e,t);a.layers=this.layers,this.add(a);const l=new li(go,vo,e,t);l.layers=this.layers,this.add(l);const c=new li(go,vo,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[i,r,s,o,a,l]=t;for(const c of t)this.remove(c);if(e===Vi)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Al)i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[s,o,a,l,c,u]=this.children,h=e.getRenderTarget(),f=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;const M=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let v=!1;e.isWebGLRenderer===!0?v=e.state.buffers.depth.getReversed():v=e.reversedDepthBuffer,e.setRenderTarget(i,0,r),v&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(i,1,r),v&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(i,2,r),v&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(i,3,r),v&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(i,4,r),v&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),i.texture.mipmapsAutoUpdate=M,e.setRenderTarget(i,5,r),v&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),e.setRenderTarget(h,f,p),e.xr.enabled=g,i.texture.needsPMREMUpdate=!0}}class o2 extends li{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}}class a2{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(e){this._document=e,e.hidden!==void 0&&(this._pageVisibilityHandler=l2.bind(this),e.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(e){return this._timescale=e,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(e){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(e!==void 0?e:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}}function l2(){this._document.hidden===!1&&this.reset()}function wv(n,e,t,i){const r=c2(i);switch(t){case F1:return n*e;case $m:return n*e/r.components*r.byteLength;case Km:return n*e/r.components*r.byteLength;case Ws:return n*e*2/r.components*r.byteLength;case Zm:return n*e*2/r.components*r.byteLength;case O1:return n*e*3/r.components*r.byteLength;case Gi:return n*e*4/r.components*r.byteLength;case Jm:return n*e*4/r.components*r.byteLength;case uu:case hu:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case fu:case du:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case ip:case sp:return Math.max(n,16)*Math.max(e,8)/4;case np:case rp:return Math.max(n,8)*Math.max(e,8)/2;case op:case ap:case cp:case up:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case lp:case Gu:case hp:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case fp:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case dp:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case pp:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case mp:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case gp:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case vp:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case _p:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case xp:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case yp:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case Mp:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case Sp:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case wp:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case Ep:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case Tp:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case Ap:case bp:case Cp:return Math.ceil(n/4)*Math.ceil(e/4)*16;case Rp:case Pp:return Math.ceil(n/4)*Math.ceil(e/4)*8;case Vu:case Lp:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function c2(n){switch(n){case ci:case I1:return{byteLength:1,components:1};case Tl:case N1:case qn:return{byteLength:2,components:1};case Ym:case qm:return{byteLength:2,components:4};case or:case Xm:case Hi:return{byteLength:4,components:1};case D1:case U1:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:km}}));typeof window<"u"&&(window.__THREE__?rt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=km);/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function py(){let n=null,e=!1,t=null,i=null;function r(s,o){i=n.requestAnimationFrame(r),t(s,o)}return{start:function(){e!==!0&&t!==null&&n!==null&&(i=n.requestAnimationFrame(r),e=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){n=s}}}function u2(n){const e=new WeakMap;function t(a,l){const c=a.array,u=a.usage,h=c.byteLength,f=n.createBuffer();n.bindBuffer(l,f),n.bufferData(l,c,u),a.onUploadCallback();let p;if(c instanceof Float32Array)p=n.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)p=n.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?p=n.HALF_FLOAT:p=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)p=n.SHORT;else if(c instanceof Uint32Array)p=n.UNSIGNED_INT;else if(c instanceof Int32Array)p=n.INT;else if(c instanceof Int8Array)p=n.BYTE;else if(c instanceof Uint8Array)p=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)p=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:p,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:h}}function i(a,l,c){const u=l.array,h=l.updateRanges;if(n.bindBuffer(c,a),h.length===0)n.bufferSubData(c,0,u);else{h.sort((p,g)=>p.start-g.start);let f=0;for(let p=1;p<h.length;p++){const g=h[f],M=h[p];M.start<=g.start+g.count+1?g.count=Math.max(g.count,M.start+M.count-g.start):(++f,h[f]=M)}h.length=f+1;for(let p=0,g=h.length;p<g;p++){const M=h[p];n.bufferSubData(c,M.start*u.BYTES_PER_ELEMENT,u,M.start,M.count)}l.clearUpdateRanges()}l.onUploadCallback()}function r(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function s(a){a.isInterleavedBufferAttribute&&(a=a.data);const l=e.get(a);l&&(n.deleteBuffer(l.buffer),e.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const u=e.get(a);(!u||u.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const c=e.get(a);if(c===void 0)e.set(a,t(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,a,l),c.version=a.version}}return{get:r,remove:s,update:o}}var h2=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,f2=`#ifdef USE_ALPHAHASH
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
#endif`,d2=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,p2=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,m2=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,g2=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,v2=`#ifdef USE_AOMAP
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
#endif`,_2=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,x2=`#ifdef USE_BATCHING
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
#endif`,y2=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,M2=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,S2=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,w2=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,E2=`#ifdef USE_IRIDESCENCE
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
#endif`,T2=`#ifdef USE_BUMPMAP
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
#endif`,A2=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,b2=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,C2=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,R2=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,P2=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,L2=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,I2=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,N2=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,D2=`#define PI 3.141592653589793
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
} // validated`,U2=`vec3 transformedNormal = objectNormal;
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
#endif`,F2=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,O2=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,k2=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,z2=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,B2="gl_FragColor = linearToOutputTexel( gl_FragColor );",H2=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,G2=`#ifdef USE_ENVMAP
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
#endif`,V2=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,W2=`#ifdef USE_ENVMAP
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
#endif`,X2=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Y2=`#ifdef USE_ENVMAP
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
#endif`,q2=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,$2=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,K2=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Z2=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,J2=`#ifdef USE_GRADIENTMAP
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
}`,Q2=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,j2=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,eT=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,tT=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,nT=`#ifdef USE_ENVMAP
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
#endif`,iT=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,rT=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,sT=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,oT=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,aT=`PhysicalMaterial material;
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
#endif`,lT=`uniform sampler2D dfgLUT;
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
}`,cT=`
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
#endif`,uT=`#if defined( RE_IndirectDiffuse )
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
#endif`,hT=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,fT=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,dT=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,pT=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,mT=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,gT=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,vT=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,_T=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,xT=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,yT=`#if defined( USE_POINTS_UV )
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
#endif`,MT=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,ST=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,wT=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,ET=`#if defined( USE_MORPHCOLORS )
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
#endif`,TT=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,AT=`#ifdef USE_MORPHTARGETS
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
#endif`,bT=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,CT=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,RT=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,PT=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,LT=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,IT=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,NT=`#ifdef USE_NORMALMAP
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
#endif`,DT=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,UT=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,FT=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,OT=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,kT=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,zT=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,BT=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,HT=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,GT=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,VT=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,WT=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,XT=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,YT=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,qT=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,$T=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,KT=`float getShadowMask() {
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
}`,ZT=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,JT=`#ifdef USE_SKINNING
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
#endif`,QT=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,jT=`#ifdef USE_SKINNING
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
#endif`,eA=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,tA=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,nA=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,iA=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,rA=`#ifdef USE_TRANSMISSION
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
#endif`,sA=`#ifdef USE_TRANSMISSION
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
#endif`,oA=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,aA=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,lA=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,cA=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const uA=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,hA=`uniform sampler2D t2D;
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
}`,fA=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,dA=`uniform float backgroundBlurriness;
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
}`,pA=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,mA=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,gA=`#include <common>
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
}`,vA=`#if DEPTH_PACKING == 3200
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
}`,_A=`#define DISTANCE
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
}`,xA=`#define DISTANCE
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
}`,yA=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,MA=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,SA=`uniform float scale;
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
}`,wA=`uniform vec3 diffuse;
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
}`,EA=`#include <common>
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
}`,TA=`uniform vec3 diffuse;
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
}`,AA=`#define LAMBERT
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
}`,bA=`#define LAMBERT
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
}`,CA=`#define MATCAP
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
}`,RA=`#define MATCAP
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
}`,PA=`#define NORMAL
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
}`,LA=`#define NORMAL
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
}`,IA=`#define PHONG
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
}`,NA=`#define PHONG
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
}`,DA=`#define STANDARD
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
}`,UA=`#define STANDARD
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
}`,FA=`#define TOON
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
}`,OA=`#define TOON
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
}`,kA=`uniform float size;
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
}`,zA=`uniform vec3 diffuse;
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
}`,BA=`#include <common>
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
}`,HA=`uniform vec3 color;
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
}`,GA=`uniform float rotation;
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
}`,VA=`uniform vec3 diffuse;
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
}`,ht={alphahash_fragment:h2,alphahash_pars_fragment:f2,alphamap_fragment:d2,alphamap_pars_fragment:p2,alphatest_fragment:m2,alphatest_pars_fragment:g2,aomap_fragment:v2,aomap_pars_fragment:_2,batching_pars_vertex:x2,batching_vertex:y2,begin_vertex:M2,beginnormal_vertex:S2,bsdfs:w2,iridescence_fragment:E2,bumpmap_pars_fragment:T2,clipping_planes_fragment:A2,clipping_planes_pars_fragment:b2,clipping_planes_pars_vertex:C2,clipping_planes_vertex:R2,color_fragment:P2,color_pars_fragment:L2,color_pars_vertex:I2,color_vertex:N2,common:D2,defaultnormal_vertex:U2,displacementmap_pars_vertex:F2,displacementmap_vertex:O2,emissivemap_fragment:k2,emissivemap_pars_fragment:z2,colorspace_fragment:B2,colorspace_pars_fragment:H2,envmap_fragment:G2,envmap_common_pars_fragment:V2,envmap_pars_fragment:W2,envmap_pars_vertex:X2,envmap_physical_pars_fragment:nT,envmap_vertex:Y2,fog_vertex:q2,fog_pars_vertex:$2,fog_fragment:K2,fog_pars_fragment:Z2,gradientmap_pars_fragment:J2,lightmap_pars_fragment:Q2,lights_lambert_fragment:j2,lights_lambert_pars_fragment:eT,lights_pars_begin:tT,lights_toon_fragment:iT,lights_toon_pars_fragment:rT,lights_phong_fragment:sT,lights_phong_pars_fragment:oT,lights_physical_fragment:aT,lights_physical_pars_fragment:lT,lights_fragment_begin:cT,lights_fragment_maps:uT,lights_fragment_end:hT,lightprobes_pars_fragment:fT,logdepthbuf_fragment:dT,logdepthbuf_pars_fragment:pT,logdepthbuf_pars_vertex:mT,logdepthbuf_vertex:gT,map_fragment:vT,map_pars_fragment:_T,map_particle_fragment:xT,map_particle_pars_fragment:yT,metalnessmap_fragment:MT,metalnessmap_pars_fragment:ST,morphinstance_vertex:wT,morphcolor_vertex:ET,morphnormal_vertex:TT,morphtarget_pars_vertex:AT,morphtarget_vertex:bT,normal_fragment_begin:CT,normal_fragment_maps:RT,normal_pars_fragment:PT,normal_pars_vertex:LT,normal_vertex:IT,normalmap_pars_fragment:NT,clearcoat_normal_fragment_begin:DT,clearcoat_normal_fragment_maps:UT,clearcoat_pars_fragment:FT,iridescence_pars_fragment:OT,opaque_fragment:kT,packing:zT,premultiplied_alpha_fragment:BT,project_vertex:HT,dithering_fragment:GT,dithering_pars_fragment:VT,roughnessmap_fragment:WT,roughnessmap_pars_fragment:XT,shadowmap_pars_fragment:YT,shadowmap_pars_vertex:qT,shadowmap_vertex:$T,shadowmask_pars_fragment:KT,skinbase_vertex:ZT,skinning_pars_vertex:JT,skinning_vertex:QT,skinnormal_vertex:jT,specularmap_fragment:eA,specularmap_pars_fragment:tA,tonemapping_fragment:nA,tonemapping_pars_fragment:iA,transmission_fragment:rA,transmission_pars_fragment:sA,uv_pars_fragment:oA,uv_pars_vertex:aA,uv_vertex:lA,worldpos_vertex:cA,background_vert:uA,background_frag:hA,backgroundCube_vert:fA,backgroundCube_frag:dA,cube_vert:pA,cube_frag:mA,depth_vert:gA,depth_frag:vA,distance_vert:_A,distance_frag:xA,equirect_vert:yA,equirect_frag:MA,linedashed_vert:SA,linedashed_frag:wA,meshbasic_vert:EA,meshbasic_frag:TA,meshlambert_vert:AA,meshlambert_frag:bA,meshmatcap_vert:CA,meshmatcap_frag:RA,meshnormal_vert:PA,meshnormal_frag:LA,meshphong_vert:IA,meshphong_frag:NA,meshphysical_vert:DA,meshphysical_frag:UA,meshtoon_vert:FA,meshtoon_frag:OA,points_vert:kA,points_frag:zA,shadow_vert:BA,shadow_frag:HA,sprite_vert:GA,sprite_frag:VA},Be={common:{diffuse:{value:new He(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new st},alphaMap:{value:null},alphaMapTransform:{value:new st},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new st}},envmap:{envMap:{value:null},envMapRotation:{value:new st},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new st}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new st}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new st},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new st},normalScale:{value:new Ce(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new st},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new st}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new st}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new st}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new He(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new He(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new st},alphaTest:{value:0},uvTransform:{value:new st}},sprite:{diffuse:{value:new He(16777215)},opacity:{value:1},center:{value:new Ce(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new st},alphaMap:{value:null},alphaMapTransform:{value:new st},alphaTest:{value:0}}},tr={basic:{uniforms:Hn([Be.common,Be.specularmap,Be.envmap,Be.aomap,Be.lightmap,Be.fog]),vertexShader:ht.meshbasic_vert,fragmentShader:ht.meshbasic_frag},lambert:{uniforms:Hn([Be.common,Be.specularmap,Be.envmap,Be.aomap,Be.lightmap,Be.emissivemap,Be.bumpmap,Be.normalmap,Be.displacementmap,Be.fog,Be.lights,{emissive:{value:new He(0)},envMapIntensity:{value:1}}]),vertexShader:ht.meshlambert_vert,fragmentShader:ht.meshlambert_frag},phong:{uniforms:Hn([Be.common,Be.specularmap,Be.envmap,Be.aomap,Be.lightmap,Be.emissivemap,Be.bumpmap,Be.normalmap,Be.displacementmap,Be.fog,Be.lights,{emissive:{value:new He(0)},specular:{value:new He(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ht.meshphong_vert,fragmentShader:ht.meshphong_frag},standard:{uniforms:Hn([Be.common,Be.envmap,Be.aomap,Be.lightmap,Be.emissivemap,Be.bumpmap,Be.normalmap,Be.displacementmap,Be.roughnessmap,Be.metalnessmap,Be.fog,Be.lights,{emissive:{value:new He(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ht.meshphysical_vert,fragmentShader:ht.meshphysical_frag},toon:{uniforms:Hn([Be.common,Be.aomap,Be.lightmap,Be.emissivemap,Be.bumpmap,Be.normalmap,Be.displacementmap,Be.gradientmap,Be.fog,Be.lights,{emissive:{value:new He(0)}}]),vertexShader:ht.meshtoon_vert,fragmentShader:ht.meshtoon_frag},matcap:{uniforms:Hn([Be.common,Be.bumpmap,Be.normalmap,Be.displacementmap,Be.fog,{matcap:{value:null}}]),vertexShader:ht.meshmatcap_vert,fragmentShader:ht.meshmatcap_frag},points:{uniforms:Hn([Be.points,Be.fog]),vertexShader:ht.points_vert,fragmentShader:ht.points_frag},dashed:{uniforms:Hn([Be.common,Be.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ht.linedashed_vert,fragmentShader:ht.linedashed_frag},depth:{uniforms:Hn([Be.common,Be.displacementmap]),vertexShader:ht.depth_vert,fragmentShader:ht.depth_frag},normal:{uniforms:Hn([Be.common,Be.bumpmap,Be.normalmap,Be.displacementmap,{opacity:{value:1}}]),vertexShader:ht.meshnormal_vert,fragmentShader:ht.meshnormal_frag},sprite:{uniforms:Hn([Be.sprite,Be.fog]),vertexShader:ht.sprite_vert,fragmentShader:ht.sprite_frag},background:{uniforms:{uvTransform:{value:new st},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ht.background_vert,fragmentShader:ht.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new st}},vertexShader:ht.backgroundCube_vert,fragmentShader:ht.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ht.cube_vert,fragmentShader:ht.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ht.equirect_vert,fragmentShader:ht.equirect_frag},distance:{uniforms:Hn([Be.common,Be.displacementmap,{referencePosition:{value:new R},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ht.distance_vert,fragmentShader:ht.distance_frag},shadow:{uniforms:Hn([Be.lights,Be.fog,{color:{value:new He(0)},opacity:{value:1}}]),vertexShader:ht.shadow_vert,fragmentShader:ht.shadow_frag}};tr.physical={uniforms:Hn([tr.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new st},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new st},clearcoatNormalScale:{value:new Ce(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new st},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new st},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new st},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new st},sheen:{value:0},sheenColor:{value:new He(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new st},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new st},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new st},transmissionSamplerSize:{value:new Ce},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new st},attenuationDistance:{value:0},attenuationColor:{value:new He(0)},specularColor:{value:new He(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new st},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new st},anisotropyVector:{value:new Ce},anisotropyMap:{value:null},anisotropyMapTransform:{value:new st}}]),vertexShader:ht.meshphysical_vert,fragmentShader:ht.meshphysical_frag};const Hc={r:0,b:0,g:0},WA=new ut,my=new st;my.set(-1,0,0,0,1,0,0,0,1);function XA(n,e,t,i,r,s){const o=new He(0);let a=r===!0?0:1,l,c,u=null,h=0,f=null;function p(m){let _=m.isScene===!0?m.background:null;if(_&&_.isTexture){const x=m.backgroundBlurriness>0;_=e.get(_,x)}return _}function g(m){let _=!1;const x=p(m);x===null?v(o,a):x&&x.isColor&&(v(x,1),_=!0);const w=n.xr.getEnvironmentBlendMode();w==="additive"?t.buffers.color.setClear(0,0,0,1,s):w==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,s),(n.autoClear||_)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function M(m,_){const x=p(_);x&&x.isCubeTexture?(c===void 0&&(c=new Ke(new Wi(1,1,1),new Rn({name:"BackgroundCubeMaterial",uniforms:ia(tr.backgroundCube.uniforms),vertexShader:tr.backgroundCube.vertexShader,fragmentShader:tr.backgroundCube.fragmentShader,side:Yn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(w,E,y){this.matrixWorld.copyPosition(y.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=x,c.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(WA.makeRotationFromEuler(_.backgroundRotation)).transpose(),x.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(my),c.material.toneMapped=mt.getTransfer(x.colorSpace)!==bt,(u!==x||h!==x.version||f!==n.toneMapping)&&(c.material.needsUpdate=!0,u=x,h=x.version,f=n.toneMapping),c.layers.enableAll(),m.unshift(c,c.geometry,c.material,0,0,null)):x&&x.isTexture&&(l===void 0&&(l=new Ke(new Ti(2,2),new Rn({name:"BackgroundMaterial",uniforms:ia(tr.background.uniforms),vertexShader:tr.background.vertexShader,fragmentShader:tr.background.fragmentShader,side:Vs,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=x,l.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,l.material.toneMapped=mt.getTransfer(x.colorSpace)!==bt,x.matrixAutoUpdate===!0&&x.updateMatrix(),l.material.uniforms.uvTransform.value.copy(x.matrix),(u!==x||h!==x.version||f!==n.toneMapping)&&(l.material.needsUpdate=!0,u=x,h=x.version,f=n.toneMapping),l.layers.enableAll(),m.unshift(l,l.geometry,l.material,0,0,null))}function v(m,_){m.getRGB(Hc,cy(n)),t.buffers.color.setClear(Hc.r,Hc.g,Hc.b,_,s)}function d(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(m,_=1){o.set(m),a=_,v(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(m){a=m,v(o,a)},render:g,addToRenderList:M,dispose:d}}function YA(n,e){const t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},r=f(null);let s=r,o=!1;function a(I,O,H,F,q){let J=!1;const G=h(I,F,H,O);s!==G&&(s=G,c(s.object)),J=p(I,F,H,q),J&&g(I,F,H,q),q!==null&&e.update(q,n.ELEMENT_ARRAY_BUFFER),(J||o)&&(o=!1,x(I,O,H,F),q!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(q).buffer))}function l(){return n.createVertexArray()}function c(I){return n.bindVertexArray(I)}function u(I){return n.deleteVertexArray(I)}function h(I,O,H,F){const q=F.wireframe===!0;let J=i[O.id];J===void 0&&(J={},i[O.id]=J);const G=I.isInstancedMesh===!0?I.id:0;let W=J[G];W===void 0&&(W={},J[G]=W);let B=W[H.id];B===void 0&&(B={},W[H.id]=B);let $=B[q];return $===void 0&&($=f(l()),B[q]=$),$}function f(I){const O=[],H=[],F=[];for(let q=0;q<t;q++)O[q]=0,H[q]=0,F[q]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:O,enabledAttributes:H,attributeDivisors:F,object:I,attributes:{},index:null}}function p(I,O,H,F){const q=s.attributes,J=O.attributes;let G=0;const W=H.getAttributes();for(const B in W)if(W[B].location>=0){const j=q[B];let ge=J[B];if(ge===void 0&&(B==="instanceMatrix"&&I.instanceMatrix&&(ge=I.instanceMatrix),B==="instanceColor"&&I.instanceColor&&(ge=I.instanceColor)),j===void 0||j.attribute!==ge||ge&&j.data!==ge.data)return!0;G++}return s.attributesNum!==G||s.index!==F}function g(I,O,H,F){const q={},J=O.attributes;let G=0;const W=H.getAttributes();for(const B in W)if(W[B].location>=0){let j=J[B];j===void 0&&(B==="instanceMatrix"&&I.instanceMatrix&&(j=I.instanceMatrix),B==="instanceColor"&&I.instanceColor&&(j=I.instanceColor));const ge={};ge.attribute=j,j&&j.data&&(ge.data=j.data),q[B]=ge,G++}s.attributes=q,s.attributesNum=G,s.index=F}function M(){const I=s.newAttributes;for(let O=0,H=I.length;O<H;O++)I[O]=0}function v(I){d(I,0)}function d(I,O){const H=s.newAttributes,F=s.enabledAttributes,q=s.attributeDivisors;H[I]=1,F[I]===0&&(n.enableVertexAttribArray(I),F[I]=1),q[I]!==O&&(n.vertexAttribDivisor(I,O),q[I]=O)}function m(){const I=s.newAttributes,O=s.enabledAttributes;for(let H=0,F=O.length;H<F;H++)O[H]!==I[H]&&(n.disableVertexAttribArray(H),O[H]=0)}function _(I,O,H,F,q,J,G){G===!0?n.vertexAttribIPointer(I,O,H,q,J):n.vertexAttribPointer(I,O,H,F,q,J)}function x(I,O,H,F){M();const q=F.attributes,J=H.getAttributes(),G=O.defaultAttributeValues;for(const W in J){const B=J[W];if(B.location>=0){let $=q[W];if($===void 0&&(W==="instanceMatrix"&&I.instanceMatrix&&($=I.instanceMatrix),W==="instanceColor"&&I.instanceColor&&($=I.instanceColor)),$!==void 0){const j=$.normalized,ge=$.itemSize,Ve=e.get($);if(Ve===void 0)continue;const X=Ve.buffer,te=Ve.type,Re=Ve.bytesPerElement,Ee=te===n.INT||te===n.UNSIGNED_INT||$.gpuType===Xm;if($.isInterleavedBufferAttribute){const pe=$.data,ue=pe.isInterleavedBuffer===!0?pe.stride:pe.itemSize,fe=$.offset;if(pe.isInstancedInterleavedBuffer||pe.isInstancedBufferAttribute){for(let Z=0;Z<B.locationSize;Z++)d(B.location+Z,pe.meshPerAttribute);I.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=pe.meshPerAttribute*pe.count)}else for(let Z=0;Z<B.locationSize;Z++)v(B.location+Z);n.bindBuffer(n.ARRAY_BUFFER,X);for(let Z=0;Z<B.locationSize;Z++)_(B.location+Z,ge/B.locationSize,te,j,ue*Re,(fe+ge/B.locationSize*Z)*Re,Ee)}else{if($.isInstancedBufferAttribute){for(let pe=0;pe<B.locationSize;pe++)d(B.location+pe,$.meshPerAttribute);I.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=$.meshPerAttribute*$.count)}else for(let pe=0;pe<B.locationSize;pe++)v(B.location+pe);n.bindBuffer(n.ARRAY_BUFFER,X);for(let pe=0;pe<B.locationSize;pe++)_(B.location+pe,ge/B.locationSize,te,j,ge*Re,ge/B.locationSize*pe*Re,Ee)}}else if(G!==void 0){const j=G[W];if(j!==void 0)switch(j.length){case 2:n.vertexAttrib2fv(B.location,j);break;case 3:n.vertexAttrib3fv(B.location,j);break;case 4:n.vertexAttrib4fv(B.location,j);break;default:n.vertexAttrib1fv(B.location,j)}}}}m()}function w(){C();for(const I in i){const O=i[I];for(const H in O){const F=O[H];for(const q in F){const J=F[q];for(const G in J)u(J[G].object),delete J[G];delete F[q]}}delete i[I]}}function E(I){if(i[I.id]===void 0)return;const O=i[I.id];for(const H in O){const F=O[H];for(const q in F){const J=F[q];for(const G in J)u(J[G].object),delete J[G];delete F[q]}}delete i[I.id]}function y(I){for(const O in i){const H=i[O];for(const F in H){const q=H[F];if(q[I.id]===void 0)continue;const J=q[I.id];for(const G in J)u(J[G].object),delete J[G];delete q[I.id]}}}function S(I){for(const O in i){const H=i[O],F=I.isInstancedMesh===!0?I.id:0,q=H[F];if(q!==void 0){for(const J in q){const G=q[J];for(const W in G)u(G[W].object),delete G[W];delete q[J]}delete H[F],Object.keys(H).length===0&&delete i[O]}}}function C(){A(),o=!0,s!==r&&(s=r,c(s.object))}function A(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:a,reset:C,resetDefaultState:A,dispose:w,releaseStatesOfGeometry:E,releaseStatesOfObject:S,releaseStatesOfProgram:y,initAttributes:M,enableAttribute:v,disableUnusedAttributes:m}}function qA(n,e,t){let i;function r(l){i=l}function s(l,c){n.drawArrays(i,l,c),t.update(c,i,1)}function o(l,c,u){u!==0&&(n.drawArraysInstanced(i,l,c,u),t.update(c,i,u))}function a(l,c,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,u);let f=0;for(let p=0;p<u;p++)f+=c[p];t.update(f,i,1)}this.setMode=r,this.render=s,this.renderInstances=o,this.renderMultiDraw=a}function $A(n,e,t,i){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){const y=e.get("EXT_texture_filter_anisotropic");r=n.getParameter(y.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function o(y){return!(y!==Gi&&i.convert(y)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(y){const S=y===qn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(y!==ci&&y!==Hi&&!S&&i.convert(y)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function l(y){if(y==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";y="mediump"}return y==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp";const u=l(c);u!==c&&(rt("WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);const h=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),f=t.logarithmicDepthBuffer===!0&&h===!1;t.reversedDepthBuffer===!0&&h===!1&&rt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&h===!0&&rt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");const p=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),M=n.getParameter(n.MAX_TEXTURE_SIZE),v=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),d=n.getParameter(n.MAX_VERTEX_ATTRIBS),m=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),_=n.getParameter(n.MAX_VARYING_VECTORS),x=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),w=n.getParameter(n.MAX_SAMPLES),E=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:f,reversedDepthBuffer:h,maxTextures:p,maxVertexTextures:g,maxTextureSize:M,maxCubemapSize:v,maxAttributes:d,maxVertexUniforms:m,maxVaryings:_,maxFragmentUniforms:x,maxSamples:w,samples:E}}function KA(n){const e=this;let t=null,i=0,r=!1,s=!1;const o=new Hr,a=new st,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,f){const p=h.length!==0||f||i!==0||r;return r=f,i=h.length,p},this.beginShadows=function(){s=!0,u(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(h,f){t=u(h,f,0)},this.setState=function(h,f,p){const g=h.clippingPlanes,M=h.clipIntersection,v=h.clipShadows,d=n.get(h);if(!r||g===null||g.length===0||s&&!v)s?u(null):c();else{const m=s?0:i,_=m*4;let x=d.clippingState||null;l.value=x,x=u(g,f,_,p);for(let w=0;w!==_;++w)x[w]=t[w];d.clippingState=x,this.numIntersection=M?this.numPlanes:0,this.numPlanes+=m}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function u(h,f,p,g){const M=h!==null?h.length:0;let v=null;if(M!==0){if(v=l.value,g!==!0||v===null){const d=p+M*4,m=f.matrixWorldInverse;a.getNormalMatrix(m),(v===null||v.length<d)&&(v=new Float32Array(d));for(let _=0,x=p;_!==M;++_,x+=4)o.copy(h[_]).applyMatrix4(m,a),o.normal.toArray(v,x),v[x+3]=o.constant}l.value=v,l.needsUpdate=!0}return e.numPlanes=M,e.numIntersection=0,v}}class u0 extends $n{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const i={width:e,height:e,depth:1},r=[i,i,i,i,i,i];this.texture=new Q1(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new Wi(5,5,5),s=new Rn({name:"CubemapFromEquirect",uniforms:ia(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Yn,blending:Us});s.uniforms.tEquirect.value=t;const o=new Ke(r,s),a=t.minFilter;return t.minFilter===$r&&(t.minFilter=Cn),new kp(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,i=!0,r=!0){const s=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,i,r);e.setRenderTarget(s)}}const Ev=256,ZA=3,JA=20,gy=256,vy=16,QA=3,jA=new R,e3=new He;class Dl{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new kp(1,10,null),this._boxMesh=new Ke(new Wi(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,i=.1,r=100,s={}){const{size:o=256,position:a=jA}=s,l=this._renderer;this._setSize(o);const c=this._allocateTarget(),u=this._getSourceTarget(!0);t>0&&(u.texture.mipmapsAutoUpdate=!1);const h=l.autoClear,f=l.autoClearColor,p=l.autoClearDepth,g=l.autoClearStencil,M=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,M===null&&(e.background=l.getClearColor(e3));const v=new kp(i,r,u);return v.position.copy(a),v.update(l,e),l.autoClear=h,l.autoClearColor=f,l.autoClearDepth=p,l.autoClearStencil=g,e.background=M,t>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=bv(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Av(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Ev,Yw(e))}_fromTexture(e,t){e.mapping===Qo||e.mapping===wl?this._setSize(e.image.length===0?Ev:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);const i=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(i),i}_allocateTarget(){const e=this._cubeSize,t=Tv(e,!1,!1),i=Math.log2(e)-ZA;for(let r=0;r<=i;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){const t=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==t||e&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=Tv(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,i){const r=this._boxMesh,s=this._cubeCamera;r.material=i,s.renderTarget=e,s.activeMipmapLevel=t;const o=e.width>>t;e.viewport.set(0,0,o,o),s.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===Qo||e.mapping===wl?(this._cubemapMaterial===null&&(this._cubemapMaterial=bv()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Av()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=t3(),this._integrationMaterial=n3());const t=this._cubeSize,i=e.texture.mipmaps.length-1,r=this._ggxMaterial.uniforms;r.envMap.value=this._sourceTarget.texture;const s=this._integrationMaterial.uniforms;s.envMap.value=this._sourceTarget.texture,s.sourceLod.value=Math.log2(t/vy);for(let o=0;o<=i;o++){const a=Dl.lodToRoughness(o,i);if(o>i-QA)s.roughness.value=a,this._renderCube(e,o,this._integrationMaterial);else{const l=a>0?Math.log2(t)+.5*Math.log2(6/(gy*Math.pow(a,4)))+.5:0;r.roughness.value=a,r.lodBias.value=l,this._renderCube(e,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=i3());const i=this._blurMaterial,r=i.uniforms,s=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=s.texture,this._renderCube(e,0,i),r.envMap.value=e.texture,this._renderCube(s,0,i)}}function Tv(n,e,t){return new u0(n,{minFilter:$r,generateMipmaps:e,type:qn,colorSpace:Wu,depthBuffer:t})}function Gl(n,e,t){return new Rn({name:n,uniforms:e,vertexShader:ht.cube_vert,fragmentShader:t,side:Yn,blending:Us,depthTest:!1,depthWrite:!1})}function t3(){return Gl("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${gy}u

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
	`)}function n3(){return Gl("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:vy}},`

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
	`)}function i3(){return Gl("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${JA}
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
	`)}function Av(){return Gl("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function bv(){return Gl("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function r3(n){let e=new WeakMap,t=new WeakMap,i=null;function r(f,p=!1){return f==null?null:p?o(f):s(f)}function s(f){if(f&&f.isTexture){const p=f.mapping;if(p===of||p===af)if(e.has(f)){const g=e.get(f).texture;return a(g,f.mapping)}else{const g=f.image;if(g&&g.height>0){const M=new u0(g.height);return M.fromEquirectangularTexture(n,f),e.set(f,M),f.addEventListener("dispose",c),a(M.texture,f.mapping)}else return null}}return f}function o(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){const p=f.mapping,g=p===of||p===af,M=p===Qo||p===wl;if(g||M){let v=t.get(f);const d=v!==void 0?v.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==d)return i===null&&(i=new Dl(n)),v=g?i.fromEquirectangular(f,v):i.fromCubemap(f,v),v.texture.pmremVersion=f.pmremVersion,t.set(f,v),v.texture;if(v!==void 0)return v.texture;{const m=f.image;return g&&m&&m.height>0||M&&m&&l(m)?(i===null&&(i=new Dl(n)),v=g?i.fromEquirectangular(f):i.fromCubemap(f),v.texture.pmremVersion=f.pmremVersion,t.set(f,v),f.addEventListener("dispose",u),v.texture):null}}}return f}function a(f,p){return p===of?f.mapping=Qo:p===af&&(f.mapping=wl),f}function l(f){let p=0;const g=6;for(let M=0;M<g;M++)f[M]!==void 0&&p++;return p===g}function c(f){const p=f.target;p.removeEventListener("dispose",c);const g=e.get(p);g!==void 0&&(e.delete(p),g.dispose())}function u(f){const p=f.target;p.removeEventListener("dispose",u);const g=t.get(p);g!==void 0&&(t.delete(p),g.dispose())}function h(){e=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:r,dispose:h}}function s3(n){const e={};function t(i){if(e[i]!==void 0)return e[i];const r=n.getExtension(i);return e[i]=r,r}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){const r=t(i);return r===null&&pu("WebGLRenderer: "+i+" extension not supported."),r}}}function o3(n,e,t,i){const r={},s=new WeakMap,o=new FinalizationRegistry(g=>delete r[g]);function a(g){l(g.target)}function l(g){g.index!==null&&e.remove(g.index);for(const v in g.attributes)e.remove(g.attributes[v]);g.removeEventListener("dispose",a),delete r[g.id],o.unregister(g);const M=s.get(g);M&&(e.remove(M),s.delete(g)),i.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,t.memory.geometries--}function c(g,M){return r[M.id]!==void 0||(M.addEventListener("dispose",a),r[M.id]=new WeakRef(M),o.register(M,M.id,M),t.memory.geometries++),M}function u(g){const M=g.attributes;for(const v in M)e.update(M[v],n.ARRAY_BUFFER)}function h(g){const M=g.index,v=g.attributes.position;let d=0;if(v===void 0)return;const m=M!==null?M.array.length:v.array.length/3-1,_=v.count>=65535?K1:$1,x=new _(Math.ceil(m/3)*6,1),w=x.array;if(M!==null){const y=M.array;d=M.version;for(let S=0,C=0;S<m;S+=3){const A=y[S+0],I=y[S+1],O=y[S+2];w[C++]=A,w[C++]=I,w[C++]=I,w[C++]=O,w[C++]=O,w[C++]=A}}else{d=v.version;for(let y=0,S=0;y<m;y+=3){const C=y+0,A=y+1,I=y+2;w[S++]=C,w[S++]=A,w[S++]=A,w[S++]=I,w[S++]=I,w[S++]=C}}x.version=d;const E=s.get(g);E&&e.remove(E),s.set(g,x)}function f(g){const M=s.get(g);if(M){const v=g.index;v!==null&&M.version<v.version&&h(g)}else h(g);return s.get(g)}function p(){for(const g in r){const M=r[g].deref();M!==void 0&&l(M)}}return{get:c,update:u,getWireframeAttribute:f,dispose:p}}function a3(n,e,t){let i;function r(h){i=h}let s,o;function a(h){s=h.type,o=h.bytesPerElement}function l(h,f){n.drawElements(i,f,s,h*o),t.update(f,i,1)}function c(h,f,p){p!==0&&(n.drawElementsInstanced(i,f,s,h*o,p),t.update(f,i,p))}function u(h,f,p){if(p===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,f,0,s,h,0,p);let M=0;for(let v=0;v<p;v++)M+=f[v];t.update(M,i,1)}this.setMode=r,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=u}function l3(n){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,o,a){switch(t.calls++,o){case n.TRIANGLES:t.triangles+=a*(s/3);break;case n.LINES:t.lines+=a*(s/2);break;case n.LINE_STRIP:t.lines+=a*(s-1);break;case n.LINE_LOOP:t.lines+=a*s;break;case n.POINTS:t.points+=a*s;break;default:Mt("WebGLInfo: Unknown draw mode:",o);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:i}}function c3(n,e,t){const i=new WeakMap,r=new Ht;function s(o,a,l){const c=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=u!==void 0?u.length:0;let f=i.get(a);if(f===void 0||f.count!==h){let A=function(){S.dispose(),i.delete(a),a.removeEventListener("dispose",A)};var p=A;f!==void 0&&f.texture.dispose();const g=a.morphAttributes.position!==void 0,M=a.morphAttributes.normal!==void 0,v=a.morphAttributes.color!==void 0,d=a.morphAttributes.position||[],m=a.morphAttributes.normal||[],_=a.morphAttributes.color||[];let x=0;g===!0&&(x=1),M===!0&&(x=2),v===!0&&(x=3);let w=a.attributes.position.count*x,E=1;w>e.maxTextureSize&&(E=Math.ceil(w/e.maxTextureSize),w=e.maxTextureSize);const y=new Float32Array(w*E*4*h),S=new X1(y,w,E,h);S.type=Hi,S.needsUpdate=!0;const C=x*4;for(let I=0;I<h;I++){const O=d[I],H=m[I],F=_[I],q=w*E*4*I;for(let J=0;J<O.count;J++){const G=J*C;g===!0&&(r.fromBufferAttribute(O,J),y[q+G+0]=r.x,y[q+G+1]=r.y,y[q+G+2]=r.z,y[q+G+3]=0),M===!0&&(r.fromBufferAttribute(H,J),y[q+G+4]=r.x,y[q+G+5]=r.y,y[q+G+6]=r.z,y[q+G+7]=0),v===!0&&(r.fromBufferAttribute(F,J),y[q+G+8]=r.x,y[q+G+9]=r.y,y[q+G+10]=r.z,y[q+G+11]=F.itemSize===4?r.w:1)}}f={count:h,texture:S,size:new Ce(w,E)},i.set(a,f),a.addEventListener("dispose",A)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",o.morphTexture,t);else{let g=0;for(let v=0;v<c.length;v++)g+=c[v];const M=a.morphTargetsRelative?1:1-g;l.getUniforms().setValue(n,"morphTargetBaseInfluence",M),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",f.texture,t),l.getUniforms().setValue(n,"morphTargetsTextureSize",f.size)}return{update:s}}function u3(n,e,t,i,r){let s=new WeakMap;function o(c){const u=r.render.frame,h=c.geometry,f=e.get(c,h);if(s.get(f)!==u&&(e.update(f),s.set(f,u)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),s.get(c)!==u&&(t.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,n.ARRAY_BUFFER),s.set(c,u))),c.isSkinnedMesh){const p=c.skeleton;s.get(p)!==u&&(p.update(),s.set(p,u))}return f}function a(){s=new WeakMap}function l(c){const u=c.target;u.removeEventListener("dispose",l),i.releaseStatesOfObject(u),t.remove(u.instanceMatrix),u.instanceColor!==null&&t.remove(u.instanceColor)}return{update:o,dispose:a}}const h3={[zm]:"LINEAR_TONE_MAPPING",[Bm]:"REINHARD_TONE_MAPPING",[Hm]:"CINEON_TONE_MAPPING",[xh]:"ACES_FILMIC_TONE_MAPPING",[Vm]:"AGX_TONE_MAPPING",[Wm]:"NEUTRAL_TONE_MAPPING",[Gm]:"CUSTOM_TONE_MAPPING"};function f3(n,e,t,i,r,s){const o=new $n(e,t,{type:n,depthBuffer:r,stencilBuffer:s,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let a=null,l=null,c=null;const u=new Rt;u.setAttribute("position",new tt([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new tt([0,2,0,0,2,0],2));const h=new uy({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new Ke(u,h),p=new c0(-1,1,1,-1,0,1);let g=null,M=null,v=!1,d,m=null,_=[],x=!1;this.setSize=function(w,E){o.setSize(w,E),a!==null&&a.setSize(w,E),l!==null&&l.setSize(w,E);for(let y=0;y<_.length;y++){const S=_[y];S.setSize&&S.setSize(w,E)}},this.setEffects=function(w){_=w,x=_.length>0&&_[0].isRenderPass===!0;const E=o.width,y=o.height;_.length>0&&a===null&&(a=new $n(E,y,{type:qn,depthBuffer:!1,stencilBuffer:!1}),l=new $n(E,y,{type:qn,depthBuffer:!1,stencilBuffer:!1}));const S=r===!0&&_.some(C=>C.needsDepthTexture===!0);S!==(o.depthTexture!==null)&&(S===!0&&c===null&&(c=new ta(E,y),s===!0&&(c.format=Kr,c.type=jo)),o.dispose(),o.depthTexture=S?c:null,o.resolveDepthBuffer=S,o.storeMultisampledDepthBuffer=S);for(let C=0;C<_.length;C++){const A=_[C];A.setSize&&A.setSize(E,y),S&&A.needsDepthTexture===!0&&A.setDepthTexture&&A.setDepthTexture(c)}},this.begin=function(w,E){if(v||w.toneMapping===Mr&&_.length===0)return!1;if(m=E,E!==null){const y=E.width,S=E.height;(o.width!==y||o.height!==S)&&this.setSize(y,S)}return x===!1&&w.setRenderTarget(o),d=w.toneMapping,w.toneMapping=Mr,!0},this.hasRenderPass=function(){return x},this.end=function(w,E){w.toneMapping=d,v=!0;let y=o,S=a;for(let C=0;C<_.length;C++){const A=_[C];A.enabled!==!1&&(A.render(w,S,y,E),A.needsSwap!==!1&&(y=S,S=S===a?l:a))}if(g!==w.outputColorSpace||M!==w.toneMapping){g=w.outputColorSpace,M=w.toneMapping,h.defines={},mt.getTransfer(g)===bt&&(h.defines.SRGB_TRANSFER="");const C=h3[M];C&&(h.defines[C]=""),h.needsUpdate=!0}h.uniforms.tDiffuse.value=y.texture,w.setRenderTarget(m),w.render(f,p),m=null,v=!1},this.isCompositing=function(){return v},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),u.dispose(),h.dispose()}}const _y=new Ln,xy=new ta(1,1),yy=new j1(1),My=new X1,Sy=new Qw,wy=new Q1,Cv=[],Rv=[],Pv=new Float32Array(16),Lv=new Float32Array(9),Iv=new Float32Array(4);function ha(n,e,t){const i=n[0];if(i<=0||i>0)return n;const r=e*t;let s=Cv[r];if(s===void 0&&(s=new Float32Array(r),Cv[r]=s),e!==0){i.toArray(s,0);for(let o=1,a=0;o!==e;++o)a+=t,n[o].toArray(s,a)}return s}function on(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function an(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function Ch(n,e){let t=Rv[e];t===void 0&&(t=new Int32Array(e),Rv[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function d3(n,e){const t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function p3(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(on(t,e))return;n.uniform2fv(this.addr,e),an(t,e)}}function m3(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(on(t,e))return;n.uniform3fv(this.addr,e),an(t,e)}}function g3(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(on(t,e))return;n.uniform4fv(this.addr,e),an(t,e)}}function v3(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(on(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),an(t,e)}else{if(on(t,i))return;Iv.set(i),n.uniformMatrix2fv(this.addr,!1,Iv),an(t,i)}}function _3(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(on(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),an(t,e)}else{if(on(t,i))return;Lv.set(i),n.uniformMatrix3fv(this.addr,!1,Lv),an(t,i)}}function x3(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(on(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),an(t,e)}else{if(on(t,i))return;Pv.set(i),n.uniformMatrix4fv(this.addr,!1,Pv),an(t,i)}}function y3(n,e){const t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function M3(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(on(t,e))return;n.uniform2iv(this.addr,e),an(t,e)}}function S3(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(on(t,e))return;n.uniform3iv(this.addr,e),an(t,e)}}function w3(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(on(t,e))return;n.uniform4iv(this.addr,e),an(t,e)}}function E3(n,e){const t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function T3(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(on(t,e))return;n.uniform2uiv(this.addr,e),an(t,e)}}function A3(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(on(t,e))return;n.uniform3uiv(this.addr,e),an(t,e)}}function b3(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(on(t,e))return;n.uniform4uiv(this.addr,e),an(t,e)}}function Rh(n){return n.version===0&&(n.compareFunction=B1,n.needsUpdate=!0),n}function C3(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r);let s;this.type===n.SAMPLER_2D_SHADOW?s=Rh(xy):s=_y,t.setTexture2D(e||s,r)}function R3(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture3D(e||Sy,r)}function P3(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r);let s;this.type===n.SAMPLER_CUBE_SHADOW?s=Rh(yy):s=wy,t.setTextureCube(e||s,r)}function L3(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture2DArray(e||My,r)}function I3(n){switch(n){case 5126:return d3;case 35664:return p3;case 35665:return m3;case 35666:return g3;case 35674:return v3;case 35675:return _3;case 35676:return x3;case 5124:case 35670:return y3;case 35667:case 35671:return M3;case 35668:case 35672:return S3;case 35669:case 35673:return w3;case 5125:return E3;case 36294:return T3;case 36295:return A3;case 36296:return b3;case 35678:case 36198:case 36298:case 36306:case 35682:return C3;case 35679:case 36299:case 36307:return R3;case 35680:case 36300:case 36308:case 36293:return P3;case 36289:case 36303:case 36311:case 36292:return L3}}function N3(n,e){n.uniform1fv(this.addr,e)}function D3(n,e){const t=ha(e,this.size,2);n.uniform2fv(this.addr,t)}function U3(n,e){const t=ha(e,this.size,3);n.uniform3fv(this.addr,t)}function F3(n,e){const t=ha(e,this.size,4);n.uniform4fv(this.addr,t)}function O3(n,e){const t=ha(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function k3(n,e){const t=ha(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function z3(n,e){const t=ha(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function B3(n,e){n.uniform1iv(this.addr,e)}function H3(n,e){n.uniform2iv(this.addr,e)}function G3(n,e){n.uniform3iv(this.addr,e)}function V3(n,e){n.uniform4iv(this.addr,e)}function W3(n,e){n.uniform1uiv(this.addr,e)}function X3(n,e){n.uniform2uiv(this.addr,e)}function Y3(n,e){n.uniform3uiv(this.addr,e)}function q3(n,e){n.uniform4uiv(this.addr,e)}function $3(n,e,t){const i=this.cache,r=e.length,s=Ch(t,r);on(i,s)||(n.uniform1iv(this.addr,s),an(i,s));let o;this.type===n.SAMPLER_2D_SHADOW?o=Rh(xy):o=_y;for(let a=0;a!==r;++a)t.setTexture2D(e[a]||o,s[a])}function K3(n,e,t){const i=this.cache,r=e.length,s=Ch(t,r);on(i,s)||(n.uniform1iv(this.addr,s),an(i,s));for(let o=0;o!==r;++o)t.setTexture3D(e[o]||Sy,s[o])}function Z3(n,e,t){const i=this.cache,r=e.length,s=Ch(t,r);on(i,s)||(n.uniform1iv(this.addr,s),an(i,s));let o;this.type===n.SAMPLER_CUBE_SHADOW?o=Rh(yy):o=wy;for(let a=0;a!==r;++a)t.setTextureCube(e[a]||o,s[a])}function J3(n,e,t){const i=this.cache,r=e.length,s=Ch(t,r);on(i,s)||(n.uniform1iv(this.addr,s),an(i,s));for(let o=0;o!==r;++o)t.setTexture2DArray(e[o]||My,s[o])}function Q3(n){switch(n){case 5126:return N3;case 35664:return D3;case 35665:return U3;case 35666:return F3;case 35674:return O3;case 35675:return k3;case 35676:return z3;case 5124:case 35670:return B3;case 35667:case 35671:return H3;case 35668:case 35672:return G3;case 35669:case 35673:return V3;case 5125:return W3;case 36294:return X3;case 36295:return Y3;case 36296:return q3;case 35678:case 36198:case 36298:case 36306:case 35682:return $3;case 35679:case 36299:case 36307:return K3;case 35680:case 36300:case 36308:case 36293:return Z3;case 36289:case 36303:case 36311:case 36292:return J3}}class j3{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=I3(t.type)}}class eb{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Q3(t.type)}}class tb{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){const r=this.seq;for(let s=0,o=r.length;s!==o;++s){const a=r[s];a.setValue(e,t[a.id],i)}}}const kf=/(\w+)(\])?(\[|\.)?/g;function Nv(n,e){n.seq.push(e),n.map[e.id]=e}function nb(n,e,t){const i=n.name,r=i.length;for(kf.lastIndex=0;;){const s=kf.exec(i),o=kf.lastIndex;let a=s[1];const l=s[2]==="]",c=s[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===r){Nv(t,c===void 0?new j3(a,n,e):new eb(a,n,e));break}else{let h=t.map[a];h===void 0&&(h=new tb(a),Nv(t,h)),t=h}}}class mu{constructor(e,t){this.seq=[],this.map={};const i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let o=0;o<i;++o){const a=e.getActiveUniform(t,o),l=e.getUniformLocation(t,a.name);nb(a,l,this)}const r=[],s=[];for(const o of this.seq)o.type===e.SAMPLER_2D_SHADOW||o.type===e.SAMPLER_CUBE_SHADOW||o.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(o):s.push(o);r.length>0&&(this.seq=r.concat(s))}setValue(e,t,i,r){const s=this.map[t];s!==void 0&&s.setValue(e,i,r)}setOptional(e,t,i){const r=t[i];r!==void 0&&this.setValue(e,i,r)}static upload(e,t,i,r){for(let s=0,o=t.length;s!==o;++s){const a=t[s],l=i[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,r)}}static seqWithValue(e,t){const i=[];for(let r=0,s=e.length;r!==s;++r){const o=e[r];o.id in t&&i.push(o)}return i}}function Dv(n,e,t){const i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}const ib=37297;let rb=0;function sb(n,e){const t=n.split(`
`),i=[],r=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let o=r;o<s;o++){const a=o+1;i.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return i.join(`
`)}const Uv=new st;function ob(n){mt._getMatrix(Uv,mt.workingColorSpace,n);const e=`mat3( ${Uv.elements.map(t=>t.toFixed(4))} )`;switch(mt.getTransfer(n)){case Xu:return[e,"LinearTransferOETF"];case bt:return[e,"sRGBTransferOETF"];default:return rt("WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function Fv(n,e,t){const i=n.getShaderParameter(e,n.COMPILE_STATUS),s=(n.getShaderInfoLog(e)||"").trim();if(i&&s==="")return"";const o=/ERROR: 0:(\d+)/.exec(s);if(o){const a=parseInt(o[1]);return t.toUpperCase()+`

`+s+`

`+sb(n.getShaderSource(e),a)}else return s}function ab(n,e){const t=ob(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}const lb={[zm]:"Linear",[Bm]:"Reinhard",[Hm]:"Cineon",[xh]:"ACESFilmic",[Vm]:"AgX",[Wm]:"Neutral",[Gm]:"Custom"};function cb(n,e){const t=lb[e];return t===void 0?(rt("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const Gc=new R;function ub(){mt.getLuminanceCoefficients(Gc);const n=Gc.x.toFixed(4),e=Gc.y.toFixed(4),t=Gc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function hb(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ha).join(`
`)}function fb(n){const e=[];for(const t in n){const i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function db(n,e){const t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let r=0;r<i;r++){const s=n.getActiveAttrib(e,r),o=s.name;let a=1;s.type===n.FLOAT_MAT2&&(a=2),s.type===n.FLOAT_MAT3&&(a=3),s.type===n.FLOAT_MAT4&&(a=4),t[o]={type:s.type,location:n.getAttribLocation(e,o),locationSize:a}}return t}function Ha(n){return n!==""}function Ov(n,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function kv(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const pb=/^[ \t]*#include +<([\w\d./]+)>/gm;function zp(n){return n.replace(pb,mb)}function mb(n,e){const t=ht[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return zp(t)}const gb=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function zv(n){return n.replace(gb,vb)}function vb(n,e,t,i){let r="";for(let s=parseInt(e);s<parseInt(t);s++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function Bv(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}const _b={[cu]:"SHADOWMAP_TYPE_PCF",[za]:"SHADOWMAP_TYPE_VSM"};function xb(n){return _b[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const yb={[wl]:"ENVMAP_MODE_REFRACTION"};function Mb(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":yb[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}const Sb={[_h]:"ENVMAP_BLENDING_MULTIPLY",[Pw]:"ENVMAP_BLENDING_MIX",[Lw]:"ENVMAP_BLENDING_ADD"};function wb(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":Sb[n.combine]||"ENVMAP_BLENDING_NONE"}function Eb(n,e,t,i){const r=n.getContext(),s=t.defines;let o=t.vertexShader,a=t.fragmentShader;const l=xb(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=Mb(t),h=wb(t),f=hb(t),p=fb(s),g=r.createProgram();let M,v,d=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(M=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(Ha).join(`
`),M.length>0&&(M+=`
`),v=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(Ha).join(`
`),v.length>0&&(v+=`
`)):(M=[Bv(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ha).join(`
`),v=[Bv(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+h:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Mr?"#define TONE_MAPPING":"",t.toneMapping!==Mr?ht.tonemapping_pars_fragment:"",t.toneMapping!==Mr?cb("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",ht.colorspace_pars_fragment,ab("linearToOutputTexel",t.outputColorSpace),ub(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Ha).join(`
`)),o=zp(o),o=Ov(o,t),o=kv(o,t),a=zp(a),a=Ov(a,t),a=kv(a,t),o=zv(o),a=zv(a),t.isRawShaderMaterial!==!0&&(d=`#version 300 es
`,M=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+M,v=["#define varying in",t.glslVersion===Fg?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Fg?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+v);const m=d+M+o,_=d+v+a,x=Dv(r,r.VERTEX_SHADER,m),w=Dv(r,r.FRAGMENT_SHADER,_);r.attachShader(g,x),r.attachShader(g,w),t.index0AttributeName!==void 0?r.bindAttribLocation(g,0,t.index0AttributeName):t.hasPositionAttribute===!0&&r.bindAttribLocation(g,0,"position"),r.linkProgram(g);function E(A){if(n.debug.checkShaderErrors){const I=r.getProgramInfoLog(g)||"",O=r.getShaderInfoLog(x)||"",H=r.getShaderInfoLog(w)||"",F=I.trim(),q=O.trim(),J=H.trim();let G=!0,W=!0;if(r.getProgramParameter(g,r.LINK_STATUS)===!1)if(G=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(r,g,x,w);else{const B=Fv(r,x,"vertex"),$=Fv(r,w,"fragment");Mt("WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(g,r.VALIDATE_STATUS)+`

Material Name: `+A.name+`
Material Type: `+A.type+`

Program Info Log: `+F+`
`+B+`
`+$)}else F!==""?rt("WebGLProgram: Program Info Log:",F):(q===""||J==="")&&(W=!1);W&&(A.diagnostics={runnable:G,programLog:F,vertexShader:{log:q,prefix:M},fragmentShader:{log:J,prefix:v}})}r.deleteShader(x),r.deleteShader(w),y=new mu(r,g),S=db(r,g)}let y;this.getUniforms=function(){return y===void 0&&E(this),y};let S;this.getAttributes=function(){return S===void 0&&E(this),S};let C=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return C===!1&&(C=r.getProgramParameter(g,ib)),C},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(g),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=rb++,this.cacheKey=e,this.usedTimes=1,this.program=g,this.vertexShader=x,this.fragmentShader=w,this}let Tb=0;class Ab{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,i){const r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(i)===!1&&(r.add(i),i.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){const t=this.shaderCache;let i=t.get(e);return i===void 0&&(i=new bb(e),t.set(e,i)),i}}class bb{constructor(e){this.id=Tb++,this.code=e,this.usedTimes=0}}function Cb(n){return n===Ws||n===Gu||n===Vu}function Rb(n,e,t,i,r,s){const o=new Y1,a=new Ab,l=new Set,c=[],u=new Map,h=i.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(y){return l.add(y),y===0?"uv":`uv${y}`}function g(y,S,C,A,I,O){const H=A.fog,F=I.geometry,q=y.isMeshStandardMaterial||y.isMeshLambertMaterial||y.isMeshPhongMaterial?A.environment:null,J=y.isMeshStandardMaterial||y.isMeshLambertMaterial&&!y.envMap||y.isMeshPhongMaterial&&!y.envMap,G=e.get(y.envMap||q,J),W=f[y.type];let B=i.precision;y.precision!==null&&(B=i.getMaxPrecision(y.precision),B!==y.precision&&rt("WebGLProgram.getParameters:",y.precision,"not supported, using",B,"instead."));const $=F.morphAttributes.position||F.morphAttributes.normal||F.morphAttributes.color,j=$!==void 0?$.length:0;let ge=0;F.morphAttributes.position!==void 0&&(ge=1),F.morphAttributes.normal!==void 0&&(ge=2),F.morphAttributes.color!==void 0&&(ge=3);let Ve,X,te,Re;if(W){const Ae=tr[W];Ve=Ae.vertexShader,X=Ae.fragmentShader}else{Ve=y.vertexShader,X=y.fragmentShader;const Ae=a.getVertexShaderStage(y),at=a.getFragmentShaderStage(y);a.update(y,Ae,at),te=Ae.id,Re=at.id}const Ee=n.getRenderTarget(),pe=n.state.buffers.depth.getReversed(),ue=I.isInstancedMesh===!0,fe=I.isBatchedMesh===!0,Z=!!y.map,ve=!!y.matcap,ae=!!G,xe=ae&&G.isPMREMTexture===!0,Je=!!y.aoMap,ot=!!y.lightMap,nt=!!y.bumpMap&&y.wireframe===!1,it=!!y.normalMap,Tt=!!y.displacementMap,gt=!!y.emissiveMap,It=!!y.metalnessMap,St=!!y.roughnessMap,re=y.anisotropy>0,N=y.clearcoat>0,Ie=y.diffuseRoughness>0,Ne=y.dispersion>0,Fe=y.retroreflectivity>0,le=y.iridescence>0,Qe=y.sheen>0,De=y.transmission>0,Ue=re&&!!y.anisotropyMap,L=N&&!!y.clearcoatMap,T=N&&!!y.clearcoatNormalMap,K=N&&!!y.clearcoatRoughnessMap,he=Ie&&!!y.diffuseRoughnessMap,ce=le&&!!y.iridescenceMap,we=le&&!!y.iridescenceThicknessMap,Le=Qe&&!!y.sheenColorMap,ie=Qe&&!!y.sheenRoughnessMap,oe=!!y.specularMap,Me=!!y.specularColorMap,k=!!y.specularIntensityMap,ne=De&&!!y.transmissionMap,ee=De&&!!y.thicknessMap,Pe=!!y.gradientMap,Te=!!y.alphaMap,z=y.alphaTest>0,Q=!!y.alphaHash,de=!!y.extensions;let Y=Mr;y.toneMapped&&(Ee===null||Ee.isXRRenderTarget===!0)&&(Y=n.toneMapping);const ye=xe?G.isCompressedCubeTexture?G.image[0].mipmaps:G.mipmaps:null,Ye={shaderID:W,shaderType:y.type,shaderName:y.name,vertexShader:Ve,fragmentShader:X,defines:y.defines,customVertexShaderID:te,customFragmentShaderID:Re,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:B,batching:fe,batchingColor:fe&&I._colorsTexture!==null,instancing:ue,instancingColor:ue&&I.instanceColor!==null,instancingMorph:ue&&I.morphTexture!==null,outputColorSpace:Ee===null?n.outputColorSpace:Ee.isXRRenderTarget===!0?Ee.texture.colorSpace:mt.workingColorSpace,alphaToCoverage:!!y.alphaToCoverage,map:Z,matcap:ve,envMap:ae,envMapMode:ae&&G.mapping,envMapPMREM:xe,envMapMaxLod:xe?ye.length-1:null,envMapSize:xe?ye[0].width:null,aoMap:Je,lightMap:ot,bumpMap:nt,normalMap:it,displacementMap:Tt,emissiveMap:gt,normalMapObjectSpace:it&&y.normalMapType===Dw,normalMapTangentSpace:it&&y.normalMapType===ea,packedNormalMap:it&&y.normalMapType===ea&&Cb(y.normalMap.format),metalnessMap:It,roughnessMap:St,anisotropy:re,anisotropyMap:Ue,clearcoat:N,clearcoatMap:L,clearcoatNormalMap:T,clearcoatRoughnessMap:K,diffuseRoughness:Ie,diffuseRoughnessMap:he,dispersion:Ne,retroreflection:Fe,iridescence:le,iridescenceMap:ce,iridescenceThicknessMap:we,sheen:Qe,sheenColorMap:Le,sheenRoughnessMap:ie,specularMap:oe,specularColorMap:Me,specularIntensityMap:k,transmission:De,transmissionMap:ne,thicknessMap:ee,gradientMap:Pe,opaque:y.transparent===!1&&y.blending===ja&&y.alphaToCoverage===!1,alphaMap:Te,alphaTest:z,alphaHash:Q,combine:y.combine,mapUv:Z&&p(y.map.channel),aoMapUv:Je&&p(y.aoMap.channel),lightMapUv:ot&&p(y.lightMap.channel),bumpMapUv:nt&&p(y.bumpMap.channel),normalMapUv:it&&p(y.normalMap.channel),displacementMapUv:Tt&&p(y.displacementMap.channel),emissiveMapUv:gt&&p(y.emissiveMap.channel),metalnessMapUv:It&&p(y.metalnessMap.channel),roughnessMapUv:St&&p(y.roughnessMap.channel),anisotropyMapUv:Ue&&p(y.anisotropyMap.channel),clearcoatMapUv:L&&p(y.clearcoatMap.channel),clearcoatNormalMapUv:T&&p(y.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:K&&p(y.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:he&&p(y.diffuseRoughnessMap.channel),iridescenceMapUv:ce&&p(y.iridescenceMap.channel),iridescenceThicknessMapUv:we&&p(y.iridescenceThicknessMap.channel),sheenColorMapUv:Le&&p(y.sheenColorMap.channel),sheenRoughnessMapUv:ie&&p(y.sheenRoughnessMap.channel),specularMapUv:oe&&p(y.specularMap.channel),specularColorMapUv:Me&&p(y.specularColorMap.channel),specularIntensityMapUv:k&&p(y.specularIntensityMap.channel),transmissionMapUv:ne&&p(y.transmissionMap.channel),thicknessMapUv:ee&&p(y.thicknessMap.channel),alphaMapUv:Te&&p(y.alphaMap.channel),vertexTangents:!!F.attributes.tangent&&(it||re),vertexNormals:!!F.attributes.normal,vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&!!F.attributes.color&&F.attributes.color.itemSize===4,pointsUvs:I.isPoints===!0&&!!F.attributes.uv&&(Z||Te),fog:!!H,useFog:y.fog===!0,fogExp2:!!H&&H.isFogExp2,flatShading:y.wireframe===!1&&(y.flatShading===!0||F.attributes.normal===void 0&&it===!1&&(y.isMeshLambertMaterial||y.isMeshPhongMaterial||y.isMeshStandardMaterial||y.isMeshPhysicalMaterial)),sizeAttenuation:y.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:pe,skinning:I.isSkinnedMesh===!0,hasPositionAttribute:F.attributes.position!==void 0,morphTargets:F.morphAttributes.position!==void 0,morphNormals:F.morphAttributes.normal!==void 0,morphColors:F.morphAttributes.color!==void 0,morphTargetsCount:j,morphTextureStride:ge,numSunLights:S.sun.length,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numSunLightShadows:S.sunShadowMap.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numLightProbeGrids:O.filter(Ae=>Ae.texture!==null).length,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:y.dithering,shadowMapEnabled:n.shadowMap.enabled&&C.length>0,shadowMapType:n.shadowMap.type,toneMapping:Y,decodeVideoTexture:Z&&y.map.isVideoTexture===!0&&mt.getTransfer(y.map.colorSpace)===bt,decodeVideoTextureEmissive:gt&&y.emissiveMap.isVideoTexture===!0&&mt.getTransfer(y.emissiveMap.colorSpace)===bt,premultipliedAlpha:y.premultipliedAlpha,doubleSided:y.side===Bt,flipSided:y.side===Yn,useDepthPacking:y.depthPacking>=0,depthPacking:y.depthPacking||0,index0AttributeName:y.index0AttributeName,extensionClipCullDistance:de&&y.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(de&&y.extensions.multiDraw===!0||fe)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:y.customProgramCacheKey()};return Ye.vertexUv1s=l.has(1),Ye.vertexUv2s=l.has(2),Ye.vertexUv3s=l.has(3),l.clear(),Ye}function M(y){const S=[];if(y.shaderID?S.push(y.shaderID):(S.push(y.customVertexShaderID),S.push(y.customFragmentShaderID)),y.defines!==void 0)for(const C in y.defines)S.push(C),S.push(y.defines[C]);return y.isRawShaderMaterial===!1&&(v(S,y),d(S,y),S.push(n.outputColorSpace)),S.push(y.customProgramCacheKey),S.join()}function v(y,S){y.push(S.precision),y.push(S.outputColorSpace),y.push(S.envMapMode),y.push(S.envMapPMREM),y.push(S.envMapMaxLod),y.push(S.envMapSize),y.push(S.mapUv),y.push(S.alphaMapUv),y.push(S.lightMapUv),y.push(S.aoMapUv),y.push(S.bumpMapUv),y.push(S.normalMapUv),y.push(S.displacementMapUv),y.push(S.emissiveMapUv),y.push(S.metalnessMapUv),y.push(S.roughnessMapUv),y.push(S.anisotropyMapUv),y.push(S.clearcoatMapUv),y.push(S.clearcoatNormalMapUv),y.push(S.clearcoatRoughnessMapUv),y.push(S.diffuseRoughnessMapUv),y.push(S.iridescenceMapUv),y.push(S.iridescenceThicknessMapUv),y.push(S.sheenColorMapUv),y.push(S.sheenRoughnessMapUv),y.push(S.specularMapUv),y.push(S.specularColorMapUv),y.push(S.specularIntensityMapUv),y.push(S.transmissionMapUv),y.push(S.thicknessMapUv),y.push(S.combine),y.push(S.fogExp2),y.push(S.sizeAttenuation),y.push(S.morphTargetsCount),y.push(S.numSunLights),y.push(S.numDirLights),y.push(S.numPointLights),y.push(S.numSpotLights),y.push(S.numSpotLightMaps),y.push(S.numHemiLights),y.push(S.numRectAreaLights),y.push(S.numSunLightShadows),y.push(S.numDirLightShadows),y.push(S.numPointLightShadows),y.push(S.numSpotLightShadows),y.push(S.numSpotLightShadowsWithMaps),y.push(S.numLightProbes),y.push(S.numLightProbeGrids),y.push(S.shadowMapType),y.push(S.toneMapping),y.push(S.numClippingPlanes),y.push(S.numClipIntersection),y.push(S.depthPacking)}function d(y,S){o.disableAll(),S.instancing&&o.enable(0),S.instancingColor&&o.enable(1),S.instancingMorph&&o.enable(2),S.matcap&&o.enable(3),S.envMap&&o.enable(4),S.normalMapObjectSpace&&o.enable(5),S.normalMapTangentSpace&&o.enable(6),S.clearcoat&&o.enable(7),S.iridescence&&o.enable(8),S.alphaTest&&o.enable(9),S.vertexColors&&o.enable(10),S.vertexAlphas&&o.enable(11),S.vertexUv1s&&o.enable(12),S.vertexUv2s&&o.enable(13),S.vertexUv3s&&o.enable(14),S.vertexTangents&&o.enable(15),S.anisotropy&&o.enable(16),S.alphaHash&&o.enable(17),S.batching&&o.enable(18),S.dispersion&&o.enable(19),S.retroreflection&&o.enable(24),S.diffuseRoughness&&o.enable(25),S.batchingColor&&o.enable(20),S.gradientMap&&o.enable(21),S.packedNormalMap&&o.enable(22),S.vertexNormals&&o.enable(23),y.push(o.mask),o.disableAll(),S.fog&&o.enable(0),S.useFog&&o.enable(1),S.flatShading&&o.enable(2),S.logarithmicDepthBuffer&&o.enable(3),S.reversedDepthBuffer&&o.enable(4),S.skinning&&o.enable(5),S.morphTargets&&o.enable(6),S.morphNormals&&o.enable(7),S.morphColors&&o.enable(8),S.premultipliedAlpha&&o.enable(9),S.shadowMapEnabled&&o.enable(10),S.doubleSided&&o.enable(11),S.flipSided&&o.enable(12),S.useDepthPacking&&o.enable(13),S.dithering&&o.enable(14),S.transmission&&o.enable(15),S.sheen&&o.enable(16),S.opaque&&o.enable(17),S.pointsUvs&&o.enable(18),S.decodeVideoTexture&&o.enable(19),S.decodeVideoTextureEmissive&&o.enable(20),S.alphaToCoverage&&o.enable(21),S.numLightProbeGrids>0&&o.enable(22),S.hasPositionAttribute&&o.enable(23),y.push(o.mask)}function m(y){const S=f[y.type];let C;if(S){const A=tr[S];C=Nl.clone(A.uniforms)}else C=y.uniforms;return C}function _(y,S){let C=u.get(S);return C!==void 0?++C.usedTimes:(C=new Eb(n,S,y,r),c.push(C),u.set(S,C)),C}function x(y){if(--y.usedTimes===0){const S=c.indexOf(y);c[S]=c[c.length-1],c.pop(),u.delete(y.cacheKey),y.destroy()}}function w(y){a.remove(y)}function E(){a.dispose()}return{getParameters:g,getProgramCacheKey:M,getUniforms:m,acquireProgram:_,releaseProgram:x,releaseShaderCache:w,programs:c,dispose:E}}function Pb(){let n=new WeakMap;function e(o){return n.has(o)}function t(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function r(o,a,l){n.get(o)[a]=l}function s(){n=new WeakMap}return{has:e,get:t,remove:i,update:r,dispose:s}}function Lb(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.materialVariant!==e.materialVariant?n.materialVariant-e.materialVariant:n.z!==e.z?n.z-e.z:n.id-e.id}function Hv(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function Gv(){const n=[];let e=0;const t=[],i=[],r=[];function s(){e=0,t.length=0,i.length=0,r.length=0}function o(f){let p=0;return f.isInstancedMesh&&(p+=2),f.isSkinnedMesh&&(p+=1),p}function a(f,p,g,M,v,d){let m=n[e];return m===void 0?(m={id:f.id,object:f,geometry:p,material:g,materialVariant:o(f),groupOrder:M,renderOrder:f.renderOrder,z:v,group:d},n[e]=m):(m.id=f.id,m.object=f,m.geometry=p,m.material=g,m.materialVariant=o(f),m.groupOrder=M,m.renderOrder=f.renderOrder,m.z=v,m.group=d),e++,m}function l(f,p,g,M,v,d,m){m.reversedDepth===!0&&(v=-v);const _=a(f,p,g,M,v,d);g.transmission>0?i.push(_):g.transparent===!0?r.push(_):t.push(_)}function c(f,p,g,M,v,d){const m=a(f,p,g,M,v,d);g.transmission>0?i.unshift(m):g.transparent===!0?r.unshift(m):t.unshift(m)}function u(f,p){t.length>1&&t.sort(f||Lb),i.length>1&&i.sort(p||Hv),r.length>1&&r.sort(p||Hv)}function h(){for(let f=e,p=n.length;f<p;f++){const g=n[f];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:t,transmissive:i,transparent:r,init:s,push:l,unshift:c,finish:h,sort:u}}function Ib(){let n=new WeakMap;function e(i,r){const s=n.get(i);let o;return s===void 0?(o=new Gv,n.set(i,[o])):r>=s.length?(o=new Gv,s.push(o)):o=s[r],o}function t(){n=new WeakMap}return{get:e,dispose:t}}function Nb(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new R,color:new He};break;case"SpotLight":t={position:new R,direction:new R,color:new He,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new R,color:new He,distance:0,decay:0};break;case"HemisphereLight":t={direction:new R,skyColor:new He,groundColor:new He};break;case"RectAreaLight":t={color:new He,position:new R,halfWidth:new R,halfHeight:new R};break}return n[e.id]=t,t}}}function Db(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ce};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ce};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ce,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}let Ub=0;function Fb(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function Ob(n){const e=new Nb,t=Db(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new R);const r=new R,s=new ut,o=new ut;function a(c){let u=0,h=0,f=0;for(let O=0;O<9;O++)i.probe[O].set(0,0,0);let p=0,g=0,M=0,v=0,d=0,m=0,_=0,x=0,w=0,E=0,y=0,S=0,C=0,A=0;c.sort(Fb);for(let O=0,H=c.length;O<H;O++){const F=c[O],q=F.color,J=F.intensity,G=F.distance;let W=null;if(F.shadow&&F.shadow.map&&(F.shadow.map.texture.format===Ws?W=F.shadow.map.texture:W=F.shadow.map.depthTexture||F.shadow.map.texture),F.isAmbientLight)u+=q.r*J,h+=q.g*J,f+=q.b*J;else if(F.isLightProbe){for(let B=0;B<9;B++)i.probe[B].addScaledVector(F.sh.coefficients[B],J);A++}else if(F.isSunLight){const B=e.get(F);if(B.color.copy(F.color).multiplyScalar(F.intensity),F.castShadow){const $=F.shadow,j=t.get(F);j.shadowIntensity=$.intensity,j.shadowBias=$.bias,j.shadowNormalBias=$.normalBias,j.shadowRadius=$.radius,j.shadowMapSize.copy($.mapSize).multiply($.getFrameExtents()),i.sunShadow[g]=j,i.sunShadowMap[g]=W;const ge=$.getViewportCount();for(let Ve=0;Ve<ge;Ve++)i.sunShadowMatrix[M+Ve]=$.getMatrix(Ve),i.sunShadowCascade[M+Ve]=$._cascadeData[Ve];M+=ge,g++}i.sun[p]=B,p++}else if(F.isDirectionalLight){const B=e.get(F);if(B.color.copy(F.color).multiplyScalar(F.intensity),F.castShadow){const $=F.shadow,j=t.get(F);j.shadowIntensity=$.intensity,j.shadowBias=$.bias,j.shadowNormalBias=$.normalBias,j.shadowRadius=$.radius,j.shadowMapSize=$.mapSize,i.directionalShadow[v]=j,i.directionalShadowMap[v]=W,i.directionalShadowMatrix[v]=F.shadow.matrix,w++}i.directional[v]=B,v++}else if(F.isSpotLight){const B=e.get(F);B.position.setFromMatrixPosition(F.matrixWorld),B.color.copy(q).multiplyScalar(J),B.distance=G,B.coneCos=Math.cos(F.angle),B.penumbraCos=Math.cos(F.angle*(1-F.penumbra)),B.decay=F.decay,i.spot[m]=B;const $=F.shadow;if(F.map&&(i.spotLightMap[S]=F.map,S++,$.updateMatrices(F),F.castShadow&&C++),i.spotLightMatrix[m]=$.matrix,F.castShadow){const j=t.get(F);j.shadowIntensity=$.intensity,j.shadowBias=$.bias,j.shadowNormalBias=$.normalBias,j.shadowRadius=$.radius,j.shadowMapSize=$.mapSize,i.spotShadow[m]=j,i.spotShadowMap[m]=W,y++}m++}else if(F.isRectAreaLight){const B=e.get(F);B.color.copy(q).multiplyScalar(J),B.halfWidth.set(F.width*.5,0,0),B.halfHeight.set(0,F.height*.5,0),i.rectArea[_]=B,_++}else if(F.isPointLight){const B=e.get(F);if(B.color.copy(F.color).multiplyScalar(F.intensity),B.distance=F.distance,B.decay=F.decay,F.castShadow){const $=F.shadow,j=t.get(F);j.shadowIntensity=$.intensity,j.shadowBias=$.bias,j.shadowNormalBias=$.normalBias,j.shadowRadius=$.radius,j.shadowMapSize=$.mapSize,j.shadowCameraNear=$.camera.near,j.shadowCameraFar=$.camera.far,i.pointShadow[d]=j,i.pointShadowMap[d]=W,i.pointShadowMatrix[d]=F.shadow.matrix,E++}i.point[d]=B,d++}else if(F.isHemisphereLight){const B=e.get(F);B.skyColor.copy(F.color).multiplyScalar(J),B.groundColor.copy(F.groundColor).multiplyScalar(J),i.hemi[x]=B,x++}}_>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Be.LTC_FLOAT_1,i.rectAreaLTC2=Be.LTC_FLOAT_2):(i.rectAreaLTC1=Be.LTC_HALF_1,i.rectAreaLTC2=Be.LTC_HALF_2)),i.ambient[0]=u,i.ambient[1]=h,i.ambient[2]=f;const I=i.hash;(I.sunLength!==p||I.directionalLength!==v||I.pointLength!==d||I.spotLength!==m||I.rectAreaLength!==_||I.hemiLength!==x||I.numSunShadows!==g||I.numDirectionalShadows!==w||I.numPointShadows!==E||I.numSpotShadows!==y||I.numSpotMaps!==S||I.numLightProbes!==A)&&(i.sun.length=p,i.directional.length=v,i.spot.length=m,i.rectArea.length=_,i.point.length=d,i.hemi.length=x,i.sunShadow.length=g,i.sunShadowMap.length=g,i.sunShadowMatrix.length=M,i.sunShadowCascade.length=M,i.directionalShadow.length=w,i.directionalShadowMap.length=w,i.directionalShadowMatrix.length=w,i.pointShadow.length=E,i.pointShadowMap.length=E,i.pointShadowMatrix.length=E,i.spotShadow.length=y,i.spotShadowMap.length=y,i.spotLightMatrix.length=y+S-C,i.spotLightMap.length=S,i.numSpotLightShadowsWithMaps=C,i.numLightProbes=A,I.sunLength=p,I.directionalLength=v,I.pointLength=d,I.spotLength=m,I.rectAreaLength=_,I.hemiLength=x,I.numSunShadows=g,I.numDirectionalShadows=w,I.numPointShadows=E,I.numSpotShadows=y,I.numSpotMaps=S,I.numLightProbes=A,i.version=Ub++)}function l(c,u){let h=0,f=0,p=0,g=0,M=0,v=0;const d=u.matrixWorldInverse;for(let m=0,_=c.length;m<_;m++){const x=c[m];if(x.isSunLight){const w=i.sun[h];w.direction.setFromMatrixPosition(x.matrixWorld),w.direction.transformDirection(d),h++}else if(x.isDirectionalLight){const w=i.directional[f];w.direction.setFromMatrixPosition(x.matrixWorld),r.setFromMatrixPosition(x.target.matrixWorld),w.direction.sub(r),w.direction.transformDirection(d),f++}else if(x.isSpotLight){const w=i.spot[g];w.position.setFromMatrixPosition(x.matrixWorld),w.position.applyMatrix4(d),w.direction.setFromMatrixPosition(x.matrixWorld),r.setFromMatrixPosition(x.target.matrixWorld),w.direction.sub(r),w.direction.transformDirection(d),g++}else if(x.isRectAreaLight){const w=i.rectArea[M];w.position.setFromMatrixPosition(x.matrixWorld),w.position.applyMatrix4(d),o.identity(),s.copy(x.matrixWorld),s.premultiply(d),o.extractRotation(s),w.halfWidth.set(x.width*.5,0,0),w.halfHeight.set(0,x.height*.5,0),w.halfWidth.applyMatrix4(o),w.halfHeight.applyMatrix4(o),M++}else if(x.isPointLight){const w=i.point[p];w.position.setFromMatrixPosition(x.matrixWorld),w.position.applyMatrix4(d),p++}else if(x.isHemisphereLight){const w=i.hemi[v];w.direction.setFromMatrixPosition(x.matrixWorld),w.direction.transformDirection(d),v++}}}return{setup:a,setupView:l,state:i}}function Vv(n){const e=new Ob(n),t=[],i=[],r=[];function s(h){u.camera=h,t.length=0,i.length=0,r.length=0}function o(h){h.isLightProbeGrid?r.push(h):t.push(h)}function a(h){i.push(h)}function l(){e.setup(t),r.sort((h,f)=>h.priority-f.priority||h.id-f.id)}function c(h){e.setupView(t,h)}const u={lightsArray:t,shadowsArray:i,lightProbeGridArray:r,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:s,state:u,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function kb(n){let e=new WeakMap;function t(r,s=0){const o=e.get(r);let a;return o===void 0?(a=new Vv(n),e.set(r,[a])):s>=o.length?(a=new Vv(n),o.push(a)):a=o[s],a}function i(){e=new WeakMap}return{get:t,dispose:i}}const zb=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Bb=`uniform sampler2D shadow_pass;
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
}`,Hb=[new R(1,0,0),new R(-1,0,0),new R(0,1,0),new R(0,-1,0),new R(0,0,1),new R(0,0,-1)],Gb=[new R(0,-1,0),new R(0,-1,0),new R(0,0,1),new R(0,0,-1),new R(0,-1,0),new R(0,-1,0)],Wv=new ut,La=new R,zf=new R;function Vb(n,e,t){let i=new bl;const r=new Ce,s=new Ce,o=new Ht,a=new t2,l=new n2,c={},u=t.maxTextureSize,h={[Vs]:Yn,[Yn]:Vs,[Bt]:Bt},f=new Rn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ce},radius:{value:4}},vertexShader:zb,fragmentShader:Bb}),p=f.clone();p.defines.HORIZONTAL_PASS=1;const g=new Rt;g.setAttribute("position",new Lt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const M=new Ke(g,f),v=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=cu;let d=this.type;this.render=function(E,y,S){if(v.enabled===!1||v.autoUpdate===!1&&v.needsUpdate===!1||E.length===0)return;this.type===C1&&(rt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=cu);const C=n.getRenderTarget(),A=n.getActiveCubeFace(),I=n.getActiveMipmapLevel(),O=n.state;O.setBlending(Us),O.buffers.depth.getReversed()===!0?O.buffers.color.setClear(0,0,0,0):O.buffers.color.setClear(1,1,1,1),O.buffers.depth.setTest(!0),O.setScissorTest(!1);const H=d!==this.type;H&&y.traverse(function(F){F.material&&(Array.isArray(F.material)?F.material.forEach(q=>q.needsUpdate=!0):F.material.needsUpdate=!0)});for(let F=0,q=E.length;F<q;F++){const J=E[F],G=J.shadow;if(G===void 0){rt("WebGLShadowMap:",J,"has no shadow.");continue}if(G.autoUpdate===!1&&G.needsUpdate===!1)continue;r.copy(G.mapSize);const W=G.getFrameExtents();r.multiply(W),s.copy(G.mapSize),(r.x>u||r.y>u)&&(r.x>u&&(s.x=Math.floor(u/W.x),r.x=s.x*W.x,G.mapSize.x=s.x),r.y>u&&(s.y=Math.floor(u/W.y),r.y=s.y*W.y,G.mapSize.y=s.y));const B=n.state.buffers.depth.getReversed();if(G.camera._reversedDepth=B,G.map===null||H===!0){if(G.map!==null&&(G.map.depthTexture!==null&&(G.map.depthTexture.dispose(),G.map.depthTexture=null),G.map.dispose()),this.type===za){if(J.isPointLight){rt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}G.map=new $n(r.x,r.y,{format:Ws,type:qn,minFilter:Cn,magFilter:Cn,generateMipmaps:!1}),G.map.texture.name=J.name+".shadowMap",G.map.depthTexture=new ta(r.x,r.y,Hi),G.map.depthTexture.name=J.name+".shadowMapDepth",G.map.depthTexture.format=as,G.map.depthTexture.compareFunction=null,G.map.depthTexture.minFilter=gn,G.map.depthTexture.magFilter=gn}else J.isPointLight?(G.map=new u0(r.x),G.map.depthTexture=new j1(r.x,or)):(G.map=new $n(r.x,r.y),G.map.depthTexture=new ta(r.x,r.y,or)),G.map.depthTexture.name=J.name+".shadowMap",G.map.depthTexture.format=as,this.type===cu?(G.map.depthTexture.compareFunction=B?z1:k1,G.map.depthTexture.minFilter=Cn,G.map.depthTexture.magFilter=Cn):(G.map.depthTexture.compareFunction=null,G.map.depthTexture.minFilter=gn,G.map.depthTexture.magFilter=gn);G.camera.updateProjectionMatrix()}G.map.isWebGLCubeRenderTarget!==!0&&(G.map.width!==r.x||G.map.height!==r.y)&&G.map.setSize(r.x,r.y);const $=G.map.isWebGLCubeRenderTarget?6:G.getViewportCount();J.isPointLight!==!0&&G.updateMatrices(J,S);const j=G.camera.layers.mask&4294967294?G.camera.layers:S.layers;for(let ge=0;ge<$;ge++){const Ve=G.getCamera(ge);if(J.isPointLight){const X=G.camera,te=G.matrix,Re=J.distance||X.far;Re!==X.far&&(X.far=Re,X.updateProjectionMatrix()),La.setFromMatrixPosition(J.matrixWorld),X.position.copy(La),zf.copy(X.position),zf.add(Hb[ge]),X.up.copy(Gb[ge]),X.lookAt(zf),X.updateMatrixWorld(),te.makeTranslation(-La.x,-La.y,-La.z),Wv.multiplyMatrices(X.projectionMatrix,X.matrixWorldInverse),G._frustum.setFromProjectionMatrix(Wv,X.coordinateSystem,X.reversedDepth)}if(G.map.isWebGLCubeRenderTarget)n.setRenderTarget(G.map,ge),n.clear();else{ge===0&&(n.setRenderTarget(G.map),n.clear());const X=G.getViewport(ge);o.set(s.x*X.x,s.y*X.y,s.x*X.z,s.y*X.w),O.viewport(o)}i=G.getFrustum(ge),x(y,S,Ve,J,j,this.type)}G.isPointLightShadow!==!0&&this.type===za&&m(G,S),G.needsUpdate=!1}d=this.type,v.needsUpdate=!1,n.setRenderTarget(C,A,I)};function m(E,y){const S=e.update(M);f.defines.VSM_SAMPLES!==E.blurSamples&&(f.defines.VSM_SAMPLES=E.blurSamples,p.defines.VSM_SAMPLES=E.blurSamples,f.needsUpdate=!0,p.needsUpdate=!0),E.mapPass===null?E.mapPass=new $n(r.x,r.y,{format:Ws,type:qn}):(E.mapPass.width!==E.map.width||E.mapPass.height!==E.map.height)&&E.mapPass.setSize(E.map.width,E.map.height),f.uniforms.shadow_pass.value=E.map.depthTexture,f.uniforms.resolution.value.set(E.map.width,E.map.height),f.uniforms.radius.value=E.radius,n.setRenderTarget(E.mapPass),n.clear(),n.renderBufferDirect(y,null,S,f,M,null),p.uniforms.shadow_pass.value=E.mapPass.texture,p.uniforms.resolution.value.set(E.map.width,E.map.height),p.uniforms.radius.value=E.radius,n.setRenderTarget(E.map),n.clear(),n.renderBufferDirect(y,null,S,p,M,null)}function _(E,y,S,C){let A=null;const I=S.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(I!==void 0)A=I;else if(A=S.isPointLight===!0?l:a,n.localClippingEnabled&&y.clipShadows===!0&&Array.isArray(y.clippingPlanes)&&y.clippingPlanes.length!==0||y.displacementMap&&y.displacementScale!==0||y.alphaMap&&y.alphaTest>0||y.map&&y.alphaTest>0||y.alphaToCoverage===!0){const O=A.uuid,H=y.uuid;let F=c[O];F===void 0&&(F={},c[O]=F);let q=F[H];q===void 0&&(q=A.clone(),F[H]=q,y.addEventListener("dispose",w)),A=q}if(A.visible=y.visible,A.wireframe=y.wireframe,C===za?A.side=y.shadowSide!==null?y.shadowSide:y.side:A.side=y.shadowSide!==null?y.shadowSide:h[y.side],A.alphaMap=y.alphaMap,A.alphaTest=y.alphaToCoverage===!0?.5:y.alphaTest,A.map=y.map,A.clipShadows=y.clipShadows,A.clippingPlanes=y.clippingPlanes,A.clipIntersection=y.clipIntersection,A.displacementMap=y.displacementMap,A.displacementScale=y.displacementScale,A.displacementBias=y.displacementBias,A.wireframeLinewidth=y.wireframeLinewidth,A.linewidth=y.linewidth,S.isPointLight===!0&&A.isMeshDistanceMaterial===!0){const O=n.properties.get(A);O.light=S}return A}function x(E,y,S,C,A,I){if(E.visible===!1)return;if(E.layers.test(A)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&I===za)&&(!E.frustumCulled||E.intersectsFrustum(i))){E.modelViewMatrix.multiplyMatrices(S.matrixWorldInverse,E.matrixWorld);const F=e.update(E),q=E.material;if(Array.isArray(q)){const J=F.groups;for(let G=0,W=J.length;G<W;G++){const B=J[G],$=q[B.materialIndex];if($&&$.visible){const j=_(E,$,C,I);E.onBeforeShadow(n,E,y,S,F,j,B),n.renderBufferDirect(S,null,F,j,E,B),E.onAfterShadow(n,E,y,S,F,j,B)}}}else if(q.visible){const J=_(E,q,C,I);E.onBeforeShadow(n,E,y,S,F,J,null),n.renderBufferDirect(S,null,F,J,E,null),E.onAfterShadow(n,E,y,S,F,J,null)}}const H=E.children;for(let F=0,q=H.length;F<q;F++)x(H[F],y,S,C,A,I)}function w(E){E.target.removeEventListener("dispose",w);for(const S in c){const C=c[S],A=E.target.uuid;A in C&&(C[A].dispose(),delete C[A])}}}function Wb(n,e){function t(){let k=!1;const ne=new Ht;let ee=null;const Pe=new Ht(0,0,0,0);return{setMask:function(Te){ee!==Te&&!k&&(n.colorMask(Te,Te,Te,Te),ee=Te)},setLocked:function(Te){k=Te},setClear:function(Te,z,Q,de,Y){Y===!0&&(Te*=de,z*=de,Q*=de),ne.set(Te,z,Q,de),Pe.equals(ne)===!1&&(n.clearColor(Te,z,Q,de),Pe.copy(ne))},reset:function(){k=!1,ee=null,Pe.set(-1,0,0,0)}}}function i(){let k=!1,ne=!1,ee=null,Pe=null,Te=null;return{setReversed:function(z){if(ne!==z){const Q=e.get("EXT_clip_control");z?Q.clipControlEXT(Q.LOWER_LEFT_EXT,Q.ZERO_TO_ONE_EXT):Q.clipControlEXT(Q.LOWER_LEFT_EXT,Q.NEGATIVE_ONE_TO_ONE_EXT),ne=z;const de=Te;Te=null,this.setClear(de)}},getReversed:function(){return ne},setTest:function(z){z?pe(n.DEPTH_TEST):ue(n.DEPTH_TEST)},setMask:function(z){ee!==z&&!k&&(n.depthMask(z),ee=z)},setFunc:function(z){if(ne&&(z=Ww[z]),Pe!==z){switch(z){case $d:n.depthFunc(n.NEVER);break;case Kd:n.depthFunc(n.ALWAYS);break;case Zd:n.depthFunc(n.LESS);break;case Sl:n.depthFunc(n.LEQUAL);break;case Jd:n.depthFunc(n.EQUAL);break;case Qd:n.depthFunc(n.GEQUAL);break;case jd:n.depthFunc(n.GREATER);break;case ep:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}Pe=z}},setLocked:function(z){k=z},setClear:function(z){Te!==z&&(Te=z,ne&&(z=1-z),n.clearDepth(z))},reset:function(){k=!1,ee=null,Pe=null,Te=null,ne=!1}}}function r(){let k=!1,ne=null,ee=null,Pe=null,Te=null,z=null,Q=null,de=null,Y=null;return{setTest:function(ye){k||(ye?pe(n.STENCIL_TEST):ue(n.STENCIL_TEST))},setMask:function(ye){ne!==ye&&!k&&(n.stencilMask(ye),ne=ye)},setFunc:function(ye,Ye,Ae){(ee!==ye||Pe!==Ye||Te!==Ae)&&(n.stencilFunc(ye,Ye,Ae),ee=ye,Pe=Ye,Te=Ae)},setOp:function(ye,Ye,Ae){(z!==ye||Q!==Ye||de!==Ae)&&(n.stencilOp(ye,Ye,Ae),z=ye,Q=Ye,de=Ae)},setLocked:function(ye){k=ye},setClear:function(ye){Y!==ye&&(n.clearStencil(ye),Y=ye)},reset:function(){k=!1,ne=null,ee=null,Pe=null,Te=null,z=null,Q=null,de=null,Y=null}}}const s=new t,o=new i,a=new r;let l={};const c=new WeakMap;let u={},h={},f={},p=new WeakMap,g=[],M=null,v=!1,d=null,m=null,_=null,x=null,w=null,E=null,y=null,S=new He(0,0,0),C=0,A=!1,I=null,O=null,H=null,F=null,q=null;const J=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let G=!1,W=0;const B=n.getParameter(n.VERSION);B.indexOf("WebGL")!==-1?(W=parseFloat(/^WebGL (\d)/.exec(B)[1]),G=W>=1):B.indexOf("OpenGL ES")!==-1&&(W=parseFloat(/^OpenGL ES (\d)/.exec(B)[1]),G=W>=2);let $=null,j={};const ge=n.getParameter(n.SCISSOR_BOX),Ve=n.getParameter(n.VIEWPORT),X=new Ht().fromArray(ge),te=new Ht().fromArray(Ve);function Re(k,ne,ee,Pe){const Te=new Uint8Array(4),z=n.createTexture();n.bindTexture(k,z),n.texParameteri(k,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(k,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Q=0;Q<ee;Q++)k===n.TEXTURE_3D||k===n.TEXTURE_2D_ARRAY?n.texImage3D(ne,0,n.RGBA,1,1,Pe,0,n.RGBA,n.UNSIGNED_BYTE,Te):n.texImage2D(ne+Q,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,Te);return z}const Ee={};Ee[n.TEXTURE_2D]=Re(n.TEXTURE_2D,n.TEXTURE_2D,1),Ee[n.TEXTURE_CUBE_MAP]=Re(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ee[n.TEXTURE_2D_ARRAY]=Re(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Ee[n.TEXTURE_3D]=Re(n.TEXTURE_3D,n.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),a.setClear(0),pe(n.DEPTH_TEST),o.setFunc(Sl),nt(!1),it(Ng),pe(n.CULL_FACE),Je(Us);function pe(k){u[k]!==!0&&(n.enable(k),u[k]=!0)}function ue(k){u[k]!==!1&&(n.disable(k),u[k]=!1)}function fe(k,ne){return f[k]!==ne?(n.bindFramebuffer(k,ne),f[k]=ne,k===n.DRAW_FRAMEBUFFER&&(f[n.FRAMEBUFFER]=ne),k===n.FRAMEBUFFER&&(f[n.DRAW_FRAMEBUFFER]=ne),!0):!1}function Z(k,ne){let ee=g,Pe=!1;if(k){ee=p.get(ne),ee===void 0&&(ee=[],p.set(ne,ee));const Te=k.textures;if(ee.length!==Te.length||ee[0]!==n.COLOR_ATTACHMENT0){for(let z=0,Q=Te.length;z<Q;z++)ee[z]=n.COLOR_ATTACHMENT0+z;ee.length=Te.length,Pe=!0}}else ee[0]!==n.BACK&&(ee[0]=n.BACK,Pe=!0);Pe&&n.drawBuffers(ee)}function ve(k){return M!==k?(n.useProgram(k),M=k,!0):!1}const ae={[wo]:n.FUNC_ADD,[dw]:n.FUNC_SUBTRACT,[pw]:n.FUNC_REVERSE_SUBTRACT};ae[mw]=n.MIN,ae[gw]=n.MAX;const xe={[vw]:n.ZERO,[_w]:n.ONE,[xw]:n.SRC_COLOR,[R1]:n.SRC_ALPHA,[Tw]:n.SRC_ALPHA_SATURATE,[ww]:n.DST_COLOR,[Mw]:n.DST_ALPHA,[yw]:n.ONE_MINUS_SRC_COLOR,[P1]:n.ONE_MINUS_SRC_ALPHA,[Ew]:n.ONE_MINUS_DST_COLOR,[Sw]:n.ONE_MINUS_DST_ALPHA,[Aw]:n.CONSTANT_COLOR,[bw]:n.ONE_MINUS_CONSTANT_COLOR,[Cw]:n.CONSTANT_ALPHA,[Rw]:n.ONE_MINUS_CONSTANT_ALPHA};function Je(k,ne,ee,Pe,Te,z,Q,de,Y,ye){if(k===Us){v===!0&&(ue(n.BLEND),v=!1);return}if(v===!1&&(pe(n.BLEND),v=!0),k!==fw){if(k!==d||ye!==A){if((m!==wo||w!==wo)&&(n.blendEquation(n.FUNC_ADD),m=wo,w=wo),ye)switch(k){case ja:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Jo:n.blendFunc(n.ONE,n.ONE);break;case Dg:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Ug:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:Mt("WebGLState: Invalid blending: ",k);break}else switch(k){case ja:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Jo:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case Dg:Mt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Ug:Mt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Mt("WebGLState: Invalid blending: ",k);break}_=null,x=null,E=null,y=null,S.set(0,0,0),C=0,d=k,A=ye}return}Te=Te||ne,z=z||ee,Q=Q||Pe,(ne!==m||Te!==w)&&(n.blendEquationSeparate(ae[ne],ae[Te]),m=ne,w=Te),(ee!==_||Pe!==x||z!==E||Q!==y)&&(n.blendFuncSeparate(xe[ee],xe[Pe],xe[z],xe[Q]),_=ee,x=Pe,E=z,y=Q),(de.equals(S)===!1||Y!==C)&&(n.blendColor(de.r,de.g,de.b,Y),S.copy(de),C=Y),d=k,A=!1}function ot(k,ne){k.side===Bt?ue(n.CULL_FACE):pe(n.CULL_FACE);let ee=k.side===Yn;ne&&(ee=!ee),nt(ee),k.blending===ja&&k.transparent===!1?Je(Us):Je(k.blending,k.blendEquation,k.blendSrc,k.blendDst,k.blendEquationAlpha,k.blendSrcAlpha,k.blendDstAlpha,k.blendColor,k.blendAlpha,k.premultipliedAlpha),o.setFunc(k.depthFunc),o.setTest(k.depthTest),o.setMask(k.depthWrite),s.setMask(k.colorWrite);const Pe=k.stencilWrite;a.setTest(Pe),Pe&&(a.setMask(k.stencilWriteMask),a.setFunc(k.stencilFunc,k.stencilRef,k.stencilFuncMask),a.setOp(k.stencilFail,k.stencilZFail,k.stencilZPass)),gt(k.polygonOffset,k.polygonOffsetFactor,k.polygonOffsetUnits),k.alphaToCoverage===!0?pe(n.SAMPLE_ALPHA_TO_COVERAGE):ue(n.SAMPLE_ALPHA_TO_COVERAGE)}function nt(k){I!==k&&(k?n.frontFace(n.CW):n.frontFace(n.CCW),I=k)}function it(k){k!==uw?(pe(n.CULL_FACE),k!==O&&(k===Ng?n.cullFace(n.BACK):k===hw?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):ue(n.CULL_FACE),O=k}function Tt(k){k!==H&&(G&&n.lineWidth(k),H=k)}function gt(k,ne,ee){k?(pe(n.POLYGON_OFFSET_FILL),(F!==ne||q!==ee)&&(F=ne,q=ee,o.getReversed()&&(ne=-ne,ee=-ee),n.polygonOffset(ne,ee))):ue(n.POLYGON_OFFSET_FILL)}function It(k){k?pe(n.SCISSOR_TEST):ue(n.SCISSOR_TEST)}function St(k){k===void 0&&(k=n.TEXTURE0+J-1),$!==k&&(n.activeTexture(k),$=k)}function re(k,ne,ee){ee===void 0&&($===null?ee=n.TEXTURE0+J-1:ee=$);let Pe=j[ee];Pe===void 0&&(Pe={type:void 0,texture:void 0},j[ee]=Pe),(Pe.type!==k||Pe.texture!==ne)&&($!==ee&&(n.activeTexture(ee),$=ee),n.bindTexture(k,ne||Ee[k]),Pe.type=k,Pe.texture=ne)}function N(){const k=j[$];k!==void 0&&k.type!==void 0&&(n.bindTexture(k.type,null),k.type=void 0,k.texture=void 0)}function Ie(){try{n.compressedTexImage2D(...arguments)}catch(k){Mt("WebGLState:",k)}}function Ne(){try{n.compressedTexImage3D(...arguments)}catch(k){Mt("WebGLState:",k)}}function Fe(){try{n.texSubImage2D(...arguments)}catch(k){Mt("WebGLState:",k)}}function le(){try{n.texSubImage3D(...arguments)}catch(k){Mt("WebGLState:",k)}}function Qe(){try{n.compressedTexSubImage2D(...arguments)}catch(k){Mt("WebGLState:",k)}}function De(){try{n.compressedTexSubImage3D(...arguments)}catch(k){Mt("WebGLState:",k)}}function Ue(){try{n.texStorage2D(...arguments)}catch(k){Mt("WebGLState:",k)}}function L(){try{n.texStorage3D(...arguments)}catch(k){Mt("WebGLState:",k)}}function T(){try{n.texImage2D(...arguments)}catch(k){Mt("WebGLState:",k)}}function K(){try{n.texImage3D(...arguments)}catch(k){Mt("WebGLState:",k)}}function he(k){return h[k]!==void 0?h[k]:n.getParameter(k)}function ce(k,ne){h[k]!==ne&&(n.pixelStorei(k,ne),h[k]=ne)}function we(k){X.equals(k)===!1&&(n.scissor(k.x,k.y,k.z,k.w),X.copy(k))}function Le(k){te.equals(k)===!1&&(n.viewport(k.x,k.y,k.z,k.w),te.copy(k))}function ie(k,ne){let ee=c.get(ne);ee===void 0&&(ee=new WeakMap,c.set(ne,ee));let Pe=ee.get(k);Pe===void 0&&(Pe=n.getUniformBlockIndex(ne,k.name),n.uniformBlockBinding(ne,Pe,Pe),ee.set(k,Pe))}function oe(k,ne,ee){const Te=c.get(ne).get(k);l[Te]!==ee&&(n.bindBufferBase(n.UNIFORM_BUFFER,Te,ee),l[Te]=ee)}function Me(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),u={},h={},$=null,j={},f={},l={},p=new WeakMap,g=[],M=null,v=!1,d=null,m=null,_=null,x=null,w=null,E=null,y=null,S=new He(0,0,0),C=0,A=!1,I=null,O=null,H=null,F=null,q=null,X.set(0,0,n.canvas.width,n.canvas.height),te.set(0,0,n.canvas.width,n.canvas.height),s.reset(),o.reset(),a.reset()}return{buffers:{color:s,depth:o,stencil:a},enable:pe,disable:ue,bindFramebuffer:fe,drawBuffers:Z,useProgram:ve,setBlending:Je,setMaterial:ot,setFlipSided:nt,setCullFace:it,setLineWidth:Tt,setPolygonOffset:gt,setScissorTest:It,activeTexture:St,bindTexture:re,unbindTexture:N,compressedTexImage2D:Ie,compressedTexImage3D:Ne,texImage2D:T,texImage3D:K,pixelStorei:ce,getParameter:he,updateUBOMapping:ie,uniformBlockBinding:oe,texStorage2D:Ue,texStorage3D:L,texSubImage2D:Fe,texSubImage3D:le,compressedTexSubImage2D:Qe,compressedTexSubImage3D:De,scissor:we,viewport:Le,reset:Me}}function Xb(n,e,t,i,r,s,o){const a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Ce,u=new WeakMap,h=new Set;let f;const p=new WeakMap,g=new Set,M=new FinalizationRegistry(L=>g.delete(L));let v=!1;try{v=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function d(L,T){return v?new OffscreenCanvas(L,T):Yu("canvas")}function m(L,T,K){let he=1;const ce=Ue(L);if((ce.width>K||ce.height>K)&&(he=K/Math.max(ce.width,ce.height)),he<1)if(typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&L instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&L instanceof ImageBitmap||typeof VideoFrame<"u"&&L instanceof VideoFrame){const we=Math.floor(he*ce.width),Le=Math.floor(he*ce.height);f===void 0&&(f=d(we,Le));const ie=T?d(we,Le):f;return ie.width=we,ie.height=Le,ie.getContext("2d").drawImage(L,0,0,we,Le),rt("WebGLRenderer: Texture has been resized from ("+ce.width+"x"+ce.height+") to ("+we+"x"+Le+")."),ie}else return"data"in L&&rt("WebGLRenderer: Image in DataTexture is too big ("+ce.width+"x"+ce.height+")."),L;return L}function _(L){return L.generateMipmaps}function x(L){n.generateMipmap(L)}function w(L){return L.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:L.isWebGL3DRenderTarget?n.TEXTURE_3D:L.isWebGLArrayRenderTarget||L.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function E(L,T,K,he,ce,we=!1){if(L!==null){if(n[L]!==void 0)return n[L];rt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+L+"'")}let Le;he&&(Le=e.get("EXT_texture_norm16"),Le||rt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let ie=T;if(T===n.RED&&(K===n.FLOAT&&(ie=n.R32F),K===n.HALF_FLOAT&&(ie=n.R16F),K===n.UNSIGNED_BYTE&&(ie=n.R8),K===n.UNSIGNED_SHORT&&Le&&(ie=Le.R16_EXT),K===n.SHORT&&Le&&(ie=Le.R16_SNORM_EXT)),T===n.RED_INTEGER&&(K===n.UNSIGNED_BYTE&&(ie=n.R8UI),K===n.UNSIGNED_SHORT&&(ie=n.R16UI),K===n.UNSIGNED_INT&&(ie=n.R32UI),K===n.BYTE&&(ie=n.R8I),K===n.SHORT&&(ie=n.R16I),K===n.INT&&(ie=n.R32I)),T===n.RG&&(K===n.FLOAT&&(ie=n.RG32F),K===n.HALF_FLOAT&&(ie=n.RG16F),K===n.UNSIGNED_BYTE&&(ie=n.RG8),K===n.UNSIGNED_SHORT&&Le&&(ie=Le.RG16_EXT),K===n.SHORT&&Le&&(ie=Le.RG16_SNORM_EXT)),T===n.RG_INTEGER&&(K===n.UNSIGNED_BYTE&&(ie=n.RG8UI),K===n.UNSIGNED_SHORT&&(ie=n.RG16UI),K===n.UNSIGNED_INT&&(ie=n.RG32UI),K===n.BYTE&&(ie=n.RG8I),K===n.SHORT&&(ie=n.RG16I),K===n.INT&&(ie=n.RG32I)),T===n.RGB_INTEGER&&(K===n.UNSIGNED_BYTE&&(ie=n.RGB8UI),K===n.UNSIGNED_SHORT&&(ie=n.RGB16UI),K===n.UNSIGNED_INT&&(ie=n.RGB32UI),K===n.BYTE&&(ie=n.RGB8I),K===n.SHORT&&(ie=n.RGB16I),K===n.INT&&(ie=n.RGB32I)),T===n.RGBA_INTEGER&&(K===n.UNSIGNED_BYTE&&(ie=n.RGBA8UI),K===n.UNSIGNED_SHORT&&(ie=n.RGBA16UI),K===n.UNSIGNED_INT&&(ie=n.RGBA32UI),K===n.BYTE&&(ie=n.RGBA8I),K===n.SHORT&&(ie=n.RGBA16I),K===n.INT&&(ie=n.RGBA32I)),T===n.RGB&&(K===n.UNSIGNED_SHORT&&Le&&(ie=Le.RGB16_EXT),K===n.SHORT&&Le&&(ie=Le.RGB16_SNORM_EXT),K===n.UNSIGNED_INT_5_9_9_9_REV&&(ie=n.RGB9_E5),K===n.UNSIGNED_INT_10F_11F_11F_REV&&(ie=n.R11F_G11F_B10F)),T===n.RGBA){const oe=we?Xu:mt.getTransfer(ce);K===n.FLOAT&&(ie=n.RGBA32F),K===n.HALF_FLOAT&&(ie=n.RGBA16F),K===n.UNSIGNED_BYTE&&(ie=oe===bt?n.SRGB8_ALPHA8:n.RGBA8),K===n.UNSIGNED_SHORT&&Le&&(ie=Le.RGBA16_EXT),K===n.SHORT&&Le&&(ie=Le.RGBA16_SNORM_EXT),K===n.UNSIGNED_SHORT_4_4_4_4&&(ie=n.RGBA4),K===n.UNSIGNED_SHORT_5_5_5_1&&(ie=n.RGB5_A1)}return(ie===n.R16F||ie===n.R32F||ie===n.RG16F||ie===n.RG32F||ie===n.RGBA16F||ie===n.RGBA32F)&&e.get("EXT_color_buffer_float"),ie}function y(L,T){let K;return L?T===null||T===or||T===jo?K=n.DEPTH24_STENCIL8:T===Hi?K=n.DEPTH32F_STENCIL8:T===Tl&&(K=n.DEPTH24_STENCIL8,rt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===or||T===jo?K=n.DEPTH_COMPONENT24:T===Hi?K=n.DEPTH_COMPONENT32F:T===Tl&&(K=n.DEPTH_COMPONENT16),K}function S(L,T){return _(L)===!0||L.isFramebufferTexture&&L.minFilter!==gn&&L.minFilter!==Cn?Math.log2(Math.max(T.width,T.height))+1:L.mipmaps.length>0?L.mipmaps.length:L.isCompressedTexture&&Array.isArray(L.image)?T.mipmaps.length:1}function C(L){const T=new WeakRef(L);i.get(L).__ref=T,g.add(T),M.register(L,T,T)}function A(L){const T=i.get(L).__ref;T!==void 0&&(g.delete(T),M.unregister(T))}function I(L){H(L.target)}function O(L){F(L.target)}function H(L){L.removeEventListener("dispose",I),A(L),J(L),L.isVideoTexture&&u.delete(L),L.isHTMLTexture&&h.delete(L)}function F(L){L.removeEventListener("dispose",O),A(L),W(L)}function q(){for(const L of g){const T=L.deref();T!==void 0&&(T.isRenderTarget===!0?F(T):H(T))}g.clear(),h.clear()}function J(L){const T=i.get(L);if(T.__webglInit===void 0)return;const K=L.source,he=p.get(K);if(he){const ce=he[T.__cacheKey];ce.usedTimes--,ce.usedTimes===0&&G(L),Object.keys(he).length===0&&p.delete(K)}i.remove(L)}function G(L){const T=i.get(L);n.deleteTexture(T.__webglTexture);const K=L.source,he=p.get(K);delete he[T.__cacheKey],o.memory.textures--}function W(L){const T=i.get(L);T.__depthDisposeCallback&&T.__depthDisposeCallback();const K=L.depthTexture;if(K&&K.renderTarget===L&&H(K),L.isWebGLCubeRenderTarget)for(let ce=0;ce<6;ce++){if(Array.isArray(T.__webglFramebuffer[ce]))for(let we=0;we<T.__webglFramebuffer[ce].length;we++)n.deleteFramebuffer(T.__webglFramebuffer[ce][we]);else n.deleteFramebuffer(T.__webglFramebuffer[ce]);T.__webglDepthbuffer&&n.deleteRenderbuffer(T.__webglDepthbuffer[ce])}else{if(Array.isArray(T.__webglFramebuffer))for(let ce=0;ce<T.__webglFramebuffer.length;ce++)n.deleteFramebuffer(T.__webglFramebuffer[ce]);else n.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&n.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&n.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let ce=0;ce<T.__webglColorRenderbuffer.length;ce++)T.__webglColorRenderbuffer[ce]&&n.deleteRenderbuffer(T.__webglColorRenderbuffer[ce]);T.__webglDepthRenderbuffer&&n.deleteRenderbuffer(T.__webglDepthRenderbuffer)}const he=L.textures;for(let ce=0,we=he.length;ce<we;ce++){const Le=i.get(he[ce]);Le.__webglTexture&&(n.deleteTexture(Le.__webglTexture),o.memory.textures--),i.remove(he[ce])}i.remove(L)}let B=0;function $(){B=0}function j(){return B}function ge(L){B=L}function Ve(){const L=B;return L>=r.maxTextures&&rt("WebGLTextures: Trying to use "+(L+1)+" texture units while this GPU supports only "+r.maxTextures),B+=1,L}function X(L){const T=[];return T.push(L.wrapS),T.push(L.wrapT),T.push(L.wrapR||0),T.push(L.magFilter),T.push(L.minFilter),T.push(L.anisotropy),T.push(L.internalFormat),T.push(L.format),T.push(L.type),T.push(L.generateMipmaps),T.push(L.mipmapsAutoUpdate),T.push(L.premultiplyAlpha),T.push(L.flipY),T.push(L.unpackAlignment),T.push(L.colorSpace),T.join()}function te(L,T){const K=i.get(L);if(L.isVideoTexture&&Qe(L),L.isRenderTargetTexture===!1&&L.isExternalTexture!==!0&&L.version>0&&K.__version!==L.version){const he=L.image;if(he===null)rt("WebGLRenderer: Texture marked for update but no image data found.");else if(he.complete===!1)rt("WebGLRenderer: Texture marked for update but image is incomplete");else{ot(K,L,T);return}}else L.isExternalTexture&&(K.__webglTexture=L.sourceTexture?L.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,K.__webglTexture,n.TEXTURE0+T)}function Re(L,T){const K=i.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&K.__version!==L.version){ot(K,L,T);return}else L.isExternalTexture&&(K.__webglTexture=L.sourceTexture?L.sourceTexture:null);t.bindTexture(n.TEXTURE_2D_ARRAY,K.__webglTexture,n.TEXTURE0+T)}function Ee(L,T){const K=i.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&K.__version!==L.version){ot(K,L,T);return}t.bindTexture(n.TEXTURE_3D,K.__webglTexture,n.TEXTURE0+T)}function pe(L,T){const K=i.get(L);if(L.version>0&&K.__version!==L.version){nt(K,L,T);return}t.bindTexture(n.TEXTURE_CUBE_MAP,K.__webglTexture,n.TEXTURE0+T)}const ue={[El]:n.REPEAT,[hi]:n.CLAMP_TO_EDGE,[tp]:n.MIRRORED_REPEAT},fe={[gn]:n.NEAREST,[Iw]:n.NEAREST_MIPMAP_NEAREST,[hc]:n.NEAREST_MIPMAP_LINEAR,[Cn]:n.LINEAR,[lf]:n.LINEAR_MIPMAP_NEAREST,[$r]:n.LINEAR_MIPMAP_LINEAR},Z={[Fw]:n.NEVER,[B1]:n.ALWAYS,[Ow]:n.LESS,[k1]:n.LEQUAL,[kw]:n.EQUAL,[z1]:n.GEQUAL,[zw]:n.GREATER,[Bw]:n.NOTEQUAL};function ve(L,T){if(T.type===Hi&&e.has("OES_texture_float_linear")===!1&&(T.magFilter===Cn||T.magFilter===lf||T.magFilter===hc||T.magFilter===$r||T.minFilter===Cn||T.minFilter===lf||T.minFilter===hc||T.minFilter===$r)&&rt("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(L,n.TEXTURE_WRAP_S,ue[T.wrapS]),n.texParameteri(L,n.TEXTURE_WRAP_T,ue[T.wrapT]),(L===n.TEXTURE_3D||L===n.TEXTURE_2D_ARRAY)&&n.texParameteri(L,n.TEXTURE_WRAP_R,ue[T.wrapR]),n.texParameteri(L,n.TEXTURE_MAG_FILTER,fe[T.magFilter]),n.texParameteri(L,n.TEXTURE_MIN_FILTER,fe[T.minFilter]),T.compareFunction&&(n.texParameteri(L,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(L,n.TEXTURE_COMPARE_FUNC,Z[T.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===gn||T.minFilter!==hc&&T.minFilter!==$r||T.type===Hi&&e.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||i.get(T).__currentAnisotropy){const K=e.get("EXT_texture_filter_anisotropic");n.texParameterf(L,K.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,r.getMaxAnisotropy())),i.get(T).__currentAnisotropy=T.anisotropy}}}function ae(L,T){let K=!1;L.__webglInit===void 0&&(L.__webglInit=!0,T.addEventListener("dispose",I),C(T));const he=T.source;let ce=p.get(he);ce===void 0&&(ce={},p.set(he,ce));const we=X(T);if(we!==L.__cacheKey){ce[we]===void 0&&(ce[we]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,K=!0),ce[we].usedTimes++;const Le=ce[L.__cacheKey];Le!==void 0&&(ce[L.__cacheKey].usedTimes--,Le.usedTimes===0&&G(T)),L.__cacheKey=we,L.__webglTexture=ce[we].texture}return K}function xe(L,T,K){return Math.floor(Math.floor(L/K)/T)}function Je(L,T,K,he){const we=L.updateRanges;if(we.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,T.width,T.height,K,he,T.data);else{we.sort((k,ne)=>k.start-ne.start);let Le=0;for(let k=1;k<we.length;k++){const ne=we[Le],ee=we[k],Pe=ne.start+ne.count,Te=xe(ee.start,T.width,4),z=xe(ne.start,T.width,4);ee.start<=Pe+1&&Te===z&&xe(ee.start+ee.count-1,T.width,4)===Te?ne.count=Math.max(ne.count,ee.start+ee.count-ne.start):(++Le,we[Le]=ee)}we.length=Le+1;const ie=t.getParameter(n.UNPACK_ROW_LENGTH),oe=t.getParameter(n.UNPACK_SKIP_PIXELS),Me=t.getParameter(n.UNPACK_SKIP_ROWS);t.pixelStorei(n.UNPACK_ROW_LENGTH,T.width);for(let k=0,ne=we.length;k<ne;k++){const ee=we[k],Pe=Math.floor(ee.start/4),Te=Math.ceil(ee.count/4),z=Pe%T.width,Q=Math.floor(Pe/T.width),de=Te,Y=1;t.pixelStorei(n.UNPACK_SKIP_PIXELS,z),t.pixelStorei(n.UNPACK_SKIP_ROWS,Q),t.texSubImage2D(n.TEXTURE_2D,0,z,Q,de,Y,K,he,T.data)}L.clearUpdateRanges(),t.pixelStorei(n.UNPACK_ROW_LENGTH,ie),t.pixelStorei(n.UNPACK_SKIP_PIXELS,oe),t.pixelStorei(n.UNPACK_SKIP_ROWS,Me)}}function ot(L,T,K){let he=n.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(he=n.TEXTURE_2D_ARRAY),T.isData3DTexture&&(he=n.TEXTURE_3D);const ce=ae(L,T),we=T.source;t.bindTexture(he,L.__webglTexture,n.TEXTURE0+K);const Le=i.get(we);if(we.version!==Le.__version||ce===!0){if(t.activeTexture(n.TEXTURE0+K),(typeof ImageBitmap<"u"&&T.image instanceof ImageBitmap)===!1){const Y=mt.getPrimaries(mt.workingColorSpace),ye=T.colorSpace===vr?null:mt.getPrimaries(T.colorSpace),Ye=T.colorSpace===vr||Y===ye?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,T.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ye)}t.pixelStorei(n.UNPACK_ALIGNMENT,T.unpackAlignment);let oe=m(T.image,!1,r.maxTextureSize);oe=De(T,oe);const Me=s.convert(T.format,T.colorSpace),k=s.convert(T.type);let ne=E(T.internalFormat,Me,k,T.normalized,T.colorSpace,T.isVideoTexture);ve(he,T);let ee;const Pe=T.mipmaps,Te=T.isVideoTexture!==!0,z=Le.__version===void 0||ce===!0,Q=we.dataReady,de=S(T,oe);if(T.isDepthTexture)ne=y(T.format===Kr,T.type),z&&(Te?t.texStorage2D(n.TEXTURE_2D,1,ne,oe.width,oe.height):t.texImage2D(n.TEXTURE_2D,0,ne,oe.width,oe.height,0,Me,k,null));else if(T.isDataTexture)if(Pe.length>0){Te&&z&&t.texStorage2D(n.TEXTURE_2D,de,ne,Pe[0].width,Pe[0].height);for(let Y=0,ye=Pe.length;Y<ye;Y++)ee=Pe[Y],Te?Q&&t.texSubImage2D(n.TEXTURE_2D,Y,0,0,ee.width,ee.height,Me,k,ee.data):t.texImage2D(n.TEXTURE_2D,Y,ne,ee.width,ee.height,0,Me,k,ee.data);T.generateMipmaps=!1}else Te?(z&&t.texStorage2D(n.TEXTURE_2D,de,ne,oe.width,oe.height),Q&&Je(T,oe,Me,k)):t.texImage2D(n.TEXTURE_2D,0,ne,oe.width,oe.height,0,Me,k,oe.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){Te&&z&&t.texStorage3D(n.TEXTURE_2D_ARRAY,de,ne,Pe[0].width,Pe[0].height,oe.depth);for(let Y=0,ye=Pe.length;Y<ye;Y++)if(ee=Pe[Y],T.format!==Gi)if(Me!==null)if(Te){if(Q)if(T.layerUpdates.size>0){const Ye=wv(ee.width,ee.height,T.format,T.type);for(const Ae of T.layerUpdates){const at=ee.data.subarray(Ae*Ye/ee.data.BYTES_PER_ELEMENT,(Ae+1)*Ye/ee.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,Y,0,0,Ae,ee.width,ee.height,1,Me,at)}}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,Y,0,0,0,ee.width,ee.height,oe.depth,Me,ee.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,Y,ne,ee.width,ee.height,oe.depth,0,ee.data,0,0);else rt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Te?Q&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,Y,0,0,0,ee.width,ee.height,oe.depth,Me,k,ee.data):t.texImage3D(n.TEXTURE_2D_ARRAY,Y,ne,ee.width,ee.height,oe.depth,0,Me,k,ee.data);T.layerUpdates.size>0&&T.clearLayerUpdates()}else{Te&&z&&t.texStorage2D(n.TEXTURE_2D,de,ne,Pe[0].width,Pe[0].height);for(let Y=0,ye=Pe.length;Y<ye;Y++)ee=Pe[Y],T.format!==Gi?Me!==null?Te?Q&&t.compressedTexSubImage2D(n.TEXTURE_2D,Y,0,0,ee.width,ee.height,Me,ee.data):t.compressedTexImage2D(n.TEXTURE_2D,Y,ne,ee.width,ee.height,0,ee.data):rt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Te?Q&&t.texSubImage2D(n.TEXTURE_2D,Y,0,0,ee.width,ee.height,Me,k,ee.data):t.texImage2D(n.TEXTURE_2D,Y,ne,ee.width,ee.height,0,Me,k,ee.data)}else if(T.isDataArrayTexture)if(Te){if(z&&t.texStorage3D(n.TEXTURE_2D_ARRAY,de,ne,oe.width,oe.height,oe.depth),Q)if(T.layerUpdates.size>0){const Y=wv(oe.width,oe.height,T.format,T.type);for(const ye of T.layerUpdates){const Ye=oe.data.subarray(ye*Y/oe.data.BYTES_PER_ELEMENT,(ye+1)*Y/oe.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,ye,oe.width,oe.height,1,Me,k,Ye)}T.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,oe.width,oe.height,oe.depth,Me,k,oe.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,ne,oe.width,oe.height,oe.depth,0,Me,k,oe.data);else if(T.isData3DTexture)Te?(z&&t.texStorage3D(n.TEXTURE_3D,de,ne,oe.width,oe.height,oe.depth),Q&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,oe.width,oe.height,oe.depth,Me,k,oe.data)):t.texImage3D(n.TEXTURE_3D,0,ne,oe.width,oe.height,oe.depth,0,Me,k,oe.data);else if(T.isFramebufferTexture){if(z)if(Te)t.texStorage2D(n.TEXTURE_2D,de,ne,oe.width,oe.height);else{let Y=oe.width,ye=oe.height;for(let Ye=0;Ye<de;Ye++)t.texImage2D(n.TEXTURE_2D,Ye,ne,Y,ye,0,Me,k,null),Y>>=1,ye>>=1}}else if(T.isHTMLTexture){if("texElementImage2D"in n){const Y=n.canvas;if(Y.hasAttribute("layoutsubtree")||Y.setAttribute("layoutsubtree","true"),oe.parentNode!==Y){Y.appendChild(oe),h.add(T),Y.onpaint=ye=>{const Ye=ye.changedElements;for(const Ae of h)Ye.includes(Ae.image)&&(Ae.needsUpdate=!0)},Y.requestPaint();return}if(n.texElementImage2D.length===3)n.texElementImage2D(n.TEXTURE_2D,n.RGBA8,oe);else{const Ye=n.RGBA,Ae=n.RGBA,at=n.UNSIGNED_BYTE;n.texElementImage2D(n.TEXTURE_2D,0,Ye,Ae,at,oe)}n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(Pe.length>0){if(Te&&z){const Y=Ue(Pe[0]);t.texStorage2D(n.TEXTURE_2D,de,ne,Y.width,Y.height)}for(let Y=0,ye=Pe.length;Y<ye;Y++)ee=Pe[Y],Te?Q&&t.texSubImage2D(n.TEXTURE_2D,Y,0,0,Me,k,ee):t.texImage2D(n.TEXTURE_2D,Y,ne,Me,k,ee);T.generateMipmaps=!1}else if(Te){if(z){const Y=Ue(oe);t.texStorage2D(n.TEXTURE_2D,de,ne,Y.width,Y.height)}Q&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,Me,k,oe)}else t.texImage2D(n.TEXTURE_2D,0,ne,Me,k,oe);_(T)&&T.mipmapsAutoUpdate===!0&&x(he),Le.__version=we.version,T.onUpdate&&T.onUpdate(T)}L.__version=T.version}function nt(L,T,K){if(T.image.length!==6)return;const he=ae(L,T),ce=T.source;t.bindTexture(n.TEXTURE_CUBE_MAP,L.__webglTexture,n.TEXTURE0+K);const we=i.get(ce);if(ce.version!==we.__version||he===!0){t.activeTexture(n.TEXTURE0+K);const Le=mt.getPrimaries(mt.workingColorSpace),ie=T.colorSpace===vr?null:mt.getPrimaries(T.colorSpace),oe=T.colorSpace===vr||Le===ie?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,T.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),t.pixelStorei(n.UNPACK_ALIGNMENT,T.unpackAlignment),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,oe);const Me=T.isCompressedTexture||T.image[0].isCompressedTexture,k=T.image[0]&&T.image[0].isDataTexture,ne=[];for(let Ae=0;Ae<6;Ae++)!Me&&!k?ne[Ae]=m(T.image[Ae],!0,r.maxCubemapSize):ne[Ae]=k?T.image[Ae].image:T.image[Ae],ne[Ae]=De(T,ne[Ae]);const ee=ne[0],Pe=s.convert(T.format,T.colorSpace),Te=s.convert(T.type);let z=E(T.internalFormat,Pe,Te,T.normalized,T.colorSpace);const Q=T.isVideoTexture!==!0,de=we.__version===void 0||he===!0,Y=ce.dataReady;let ye=S(T,ee);ve(n.TEXTURE_CUBE_MAP,T);let Ye;if(T.isDepthTexture){if(z=y(T.format===Kr,T.type),de)if(Q)t.texStorage2D(n.TEXTURE_CUBE_MAP,1,z,ee.width,ee.height);else for(let Ae=0;Ae<6;Ae++)t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,0,z,ee.width,ee.height,0,Pe,Te,null)}else if(Me){Q&&de&&t.texStorage2D(n.TEXTURE_CUBE_MAP,ye,z,ee.width,ee.height);for(let Ae=0;Ae<6;Ae++){Ye=ne[Ae].mipmaps;for(let at=0;at<Ye.length;at++){const Pt=Ye[at];T.format!==Gi?Pe!==null?Q?Y&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,at,0,0,Pt.width,Pt.height,Pe,Pt.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,at,z,Pt.width,Pt.height,0,Pt.data):rt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Q?Y&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,at,0,0,Pt.width,Pt.height,Pe,Te,Pt.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,at,z,Pt.width,Pt.height,0,Pe,Te,Pt.data)}}}else{if(Ye=T.mipmaps,Q&&de){Ye.length>0&&ye++;const Ae=Ue(ne[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,ye,z,Ae.width,Ae.height)}for(let Ae=0;Ae<6;Ae++)if(k){Q?Y&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,0,0,0,ne[Ae].width,ne[Ae].height,Pe,Te,ne[Ae].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,0,z,ne[Ae].width,ne[Ae].height,0,Pe,Te,ne[Ae].data);for(let at=0;at<Ye.length;at++){const Nt=Ye[at].image[Ae].image;Q?Y&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,at+1,0,0,Nt.width,Nt.height,Pe,Te,Nt.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,at+1,z,Nt.width,Nt.height,0,Pe,Te,Nt.data)}}else{Q?Y&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,0,0,0,Pe,Te,ne[Ae]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,0,z,Pe,Te,ne[Ae]);for(let at=0;at<Ye.length;at++){const Pt=Ye[at];Q?Y&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,at+1,0,0,Pe,Te,Pt.image[Ae]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,at+1,z,Pe,Te,Pt.image[Ae])}}}_(T)&&T.mipmapsAutoUpdate===!0&&x(n.TEXTURE_CUBE_MAP),we.__version=ce.version,T.onUpdate&&T.onUpdate(T)}L.__version=T.version}function it(L,T,K,he,ce,we){const Le=s.convert(K.format,K.colorSpace),ie=s.convert(K.type),oe=E(K.internalFormat,Le,ie,K.normalized,K.colorSpace),Me=i.get(T),k=i.get(K);if(k.__renderTarget=T,!Me.__hasExternalTextures){const ne=Math.max(1,T.width>>we),ee=Math.max(1,T.height>>we);ce===n.TEXTURE_3D||ce===n.TEXTURE_2D_ARRAY?t.texImage3D(ce,we,oe,ne,ee,T.depth,0,Le,ie,null):t.texImage2D(ce,we,oe,ne,ee,0,Le,ie,null)}t.bindFramebuffer(n.FRAMEBUFFER,L),le(T)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,he,ce,k.__webglTexture,0,Fe(T)):(ce===n.TEXTURE_2D||ce>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&ce<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,he,ce,k.__webglTexture,we),t.bindFramebuffer(n.FRAMEBUFFER,null)}function Tt(L,T,K){if(n.bindRenderbuffer(n.RENDERBUFFER,L),T.depthBuffer){const he=T.depthTexture,ce=he&&he.isDepthTexture?he.type:null,we=y(T.stencilBuffer,ce),Le=T.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;le(T)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Fe(T),we,T.width,T.height):K?n.renderbufferStorageMultisample(n.RENDERBUFFER,Fe(T),we,T.width,T.height):n.renderbufferStorage(n.RENDERBUFFER,we,T.width,T.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Le,n.RENDERBUFFER,L)}else{const he=T.textures;for(let ce=0;ce<he.length;ce++){const we=he[ce],Le=s.convert(we.format,we.colorSpace),ie=s.convert(we.type),oe=E(we.internalFormat,Le,ie,we.normalized,we.colorSpace);le(T)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Fe(T),oe,T.width,T.height):K?n.renderbufferStorageMultisample(n.RENDERBUFFER,Fe(T),oe,T.width,T.height):n.renderbufferStorage(n.RENDERBUFFER,oe,T.width,T.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function gt(L,T,K){const he=T.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(n.FRAMEBUFFER,L),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const ce=i.get(T.depthTexture);ce.__renderTarget=T;const we=he?T.depthTexture.image[0]:T.depthTexture.image;(!ce.__webglTexture||we.width!==T.width||we.height!==T.height)&&(we.width=T.width,we.height=T.height,T.depthTexture.needsUpdate=!0),he?pe(T.depthTexture,0):te(T.depthTexture,0);const Le=ce.__webglTexture,ie=Fe(T),oe=he?n.TEXTURE_CUBE_MAP_POSITIVE_X+K:n.TEXTURE_2D,Me=T.depthTexture.format===Kr?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(T.depthTexture.format===as)le(T)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Me,oe,Le,0,ie):n.framebufferTexture2D(n.FRAMEBUFFER,Me,oe,Le,0);else if(T.depthTexture.format===Kr)le(T)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Me,oe,Le,0,ie):n.framebufferTexture2D(n.FRAMEBUFFER,Me,oe,Le,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function It(L){const T=i.get(L),K=L.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==L.depthTexture){const he=L.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),he){const ce=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,he.removeEventListener("dispose",ce)};he.addEventListener("dispose",ce),T.__depthDisposeCallback=ce}T.__boundDepthTexture=he}if(L.depthTexture&&!T.__autoAllocateDepthBuffer)if(K)for(let he=0;he<6;he++)gt(T.__webglFramebuffer[he],L,he);else L.texture.mipmaps.length>0?gt(T.__webglFramebuffer[0],L,0):gt(T.__webglFramebuffer,L,0);else if(K){T.__webglDepthbuffer=[];for(let he=0;he<6;he++)if(t.bindFramebuffer(n.FRAMEBUFFER,T.__webglFramebuffer[he]),T.__webglDepthbuffer[he]===void 0)T.__webglDepthbuffer[he]=n.createRenderbuffer(),Tt(T.__webglDepthbuffer[he],L,!1);else{const ce=L.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,we=T.__webglDepthbuffer[he];n.bindRenderbuffer(n.RENDERBUFFER,we),n.framebufferRenderbuffer(n.FRAMEBUFFER,ce,n.RENDERBUFFER,we)}}else if(L.texture.mipmaps.length>0?t.bindFramebuffer(n.FRAMEBUFFER,T.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=n.createRenderbuffer(),Tt(T.__webglDepthbuffer,L,!1);else{const ce=L.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,we=T.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,we),n.framebufferRenderbuffer(n.FRAMEBUFFER,ce,n.RENDERBUFFER,we)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function St(L,T,K){const he=i.get(L);T!==void 0&&it(he.__webglFramebuffer,L,L.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),K!==void 0&&It(L)}function re(L){const T=L.texture,K=i.get(L),he=i.get(T);L.addEventListener("dispose",O),C(L);const ce=L.textures,we=L.isWebGLCubeRenderTarget===!0,Le=ce.length>1;if(Le||(he.__webglTexture===void 0&&(he.__webglTexture=n.createTexture()),he.__version=T.version,o.memory.textures++),we){K.__webglFramebuffer=[];for(let ie=0;ie<6;ie++)if(T.mipmaps.length>0){K.__webglFramebuffer[ie]=[];for(let oe=0;oe<T.mipmaps.length;oe++)K.__webglFramebuffer[ie][oe]=n.createFramebuffer()}else K.__webglFramebuffer[ie]=n.createFramebuffer()}else{if(T.mipmaps.length>0){K.__webglFramebuffer=[];for(let ie=0;ie<T.mipmaps.length;ie++)K.__webglFramebuffer[ie]=n.createFramebuffer()}else K.__webglFramebuffer=n.createFramebuffer();if(Le)for(let ie=0,oe=ce.length;ie<oe;ie++){const Me=i.get(ce[ie]);Me.__webglTexture===void 0&&(Me.__webglTexture=n.createTexture(),o.memory.textures++)}if(L.samples>0&&le(L)===!1){K.__webglMultisampledFramebuffer=n.createFramebuffer(),K.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,K.__webglMultisampledFramebuffer);for(let ie=0;ie<ce.length;ie++){const oe=ce[ie];K.__webglColorRenderbuffer[ie]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,K.__webglColorRenderbuffer[ie]);const Me=s.convert(oe.format,oe.colorSpace),k=s.convert(oe.type),ne=E(oe.internalFormat,Me,k,oe.normalized,oe.colorSpace,L.isXRRenderTarget===!0),ee=Fe(L);n.renderbufferStorageMultisample(n.RENDERBUFFER,ee,ne,L.width,L.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ie,n.RENDERBUFFER,K.__webglColorRenderbuffer[ie])}n.bindRenderbuffer(n.RENDERBUFFER,null),L.depthBuffer&&(K.__webglDepthRenderbuffer=n.createRenderbuffer(),Tt(K.__webglDepthRenderbuffer,L,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(we){t.bindTexture(n.TEXTURE_CUBE_MAP,he.__webglTexture),ve(n.TEXTURE_CUBE_MAP,T);for(let ie=0;ie<6;ie++)if(T.mipmaps.length>0)for(let oe=0;oe<T.mipmaps.length;oe++)it(K.__webglFramebuffer[ie][oe],L,T,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ie,oe);else it(K.__webglFramebuffer[ie],L,T,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ie,0);_(T)?x(n.TEXTURE_CUBE_MAP):T.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),t.unbindTexture()}else if(Le){for(let ie=0,oe=ce.length;ie<oe;ie++){const Me=ce[ie],k=i.get(Me);let ne=n.TEXTURE_2D;(L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(ne=L.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(ne,k.__webglTexture),ve(ne,Me),it(K.__webglFramebuffer,L,Me,n.COLOR_ATTACHMENT0+ie,ne,0),_(Me)&&x(ne)}t.unbindTexture()}else{let ie=n.TEXTURE_2D;if((L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(ie=L.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(ie,he.__webglTexture),ve(ie,T),T.mipmaps.length>0)for(let oe=0;oe<T.mipmaps.length;oe++)it(K.__webglFramebuffer[oe],L,T,n.COLOR_ATTACHMENT0,ie,oe);else it(K.__webglFramebuffer,L,T,n.COLOR_ATTACHMENT0,ie,0);_(T)?x(ie):T.mipmaps.length>0&&n.texParameteri(ie,n.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),t.unbindTexture()}L.depthBuffer&&It(L)}function N(L){const T=L.textures;for(let K=0,he=T.length;K<he;K++){const ce=T[K];if(_(ce)&&ce.mipmapsAutoUpdate===!0){const we=w(L),Le=i.get(ce).__webglTexture;t.bindTexture(we,Le),x(we),t.unbindTexture()}}}const Ie=[];function Ne(L){if(L.samples>0){if(le(L)===!1){const T=L.textures,K=L.width,he=L.height;let ce=n.COLOR_BUFFER_BIT;const we=L.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Le=i.get(L),ie=T.length>1;if(ie)for(let Me=0;Me<T.length;Me++)t.bindFramebuffer(n.FRAMEBUFFER,Le.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Me,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,Le.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Me,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,Le.__webglMultisampledFramebuffer),L.texture.mipmaps.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Le.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Le.__webglFramebuffer);for(let Me=0;Me<T.length;Me++){if(L.resolveDepthBuffer&&(L.depthBuffer&&(ce|=n.DEPTH_BUFFER_BIT),L.stencilBuffer&&L.resolveStencilBuffer&&(ce|=n.STENCIL_BUFFER_BIT)),ie){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Le.__webglColorRenderbuffer[Me]);const k=i.get(T[Me]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,k,0)}n.blitFramebuffer(0,0,K,he,0,0,K,he,ce,n.NEAREST),l===!0&&(Ie.length=0,Ie.push(n.COLOR_ATTACHMENT0+Me),L.depthBuffer&&L.storeMultisampledDepthBuffer===!1&&Ie.push(we),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Ie))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),ie)for(let Me=0;Me<T.length;Me++){t.bindFramebuffer(n.FRAMEBUFFER,Le.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Me,n.RENDERBUFFER,Le.__webglColorRenderbuffer[Me]);const k=i.get(T[Me]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,Le.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Me,n.TEXTURE_2D,k,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Le.__webglMultisampledFramebuffer)}else if(L.depthBuffer&&L.storeMultisampledDepthBuffer===!1&&l){const T=L.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[T])}}}function Fe(L){return Math.min(r.maxSamples,L.samples)}function le(L){const T=i.get(L);return L.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function Qe(L){const T=o.render.frame;u.get(L)!==T&&(u.set(L,T),L.update())}function De(L,T){const K=L.colorSpace,he=L.format,ce=L.type;return L.isCompressedTexture===!0||L.isVideoTexture===!0||K!==Wu&&K!==vr&&(mt.getTransfer(K)===bt?(he!==Gi||ce!==ci)&&rt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Mt("WebGLTextures: Unsupported texture color space:",K)),T}function Ue(L){return typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement?(c.width=L.naturalWidth||L.width,c.height=L.naturalHeight||L.height):typeof VideoFrame<"u"&&L instanceof VideoFrame?(c.width=L.displayWidth,c.height=L.displayHeight):(c.width=L.width,c.height=L.height),c}this.allocateTextureUnit=Ve,this.resetTextureUnits=$,this.getTextureUnits=j,this.setTextureUnits=ge,this.setTexture2D=te,this.setTexture2DArray=Re,this.setTexture3D=Ee,this.setTextureCube=pe,this.rebindTextures=St,this.setupRenderTarget=re,this.updateRenderTargetMipmap=N,this.updateMultisampleRenderTarget=Ne,this.setupDepthRenderbuffer=It,this.setupFrameBufferTexture=it,this.useMultisampledRTT=le,this.dispose=q}function Yb(n,e){function t(i,r=vr){let s;const o=mt.getTransfer(r);if(i===ci)return n.UNSIGNED_BYTE;if(i===Ym)return n.UNSIGNED_SHORT_4_4_4_4;if(i===qm)return n.UNSIGNED_SHORT_5_5_5_1;if(i===D1)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===U1)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===I1)return n.BYTE;if(i===N1)return n.SHORT;if(i===Tl)return n.UNSIGNED_SHORT;if(i===Xm)return n.INT;if(i===or)return n.UNSIGNED_INT;if(i===Hi)return n.FLOAT;if(i===qn)return n.HALF_FLOAT;if(i===F1)return n.ALPHA;if(i===O1)return n.RGB;if(i===Gi)return n.RGBA;if(i===as)return n.DEPTH_COMPONENT;if(i===Kr)return n.DEPTH_STENCIL;if(i===$m)return n.RED;if(i===Km)return n.RED_INTEGER;if(i===Ws)return n.RG;if(i===Zm)return n.RG_INTEGER;if(i===Jm)return n.RGBA_INTEGER;if(i===uu||i===hu||i===fu||i===du)if(o===bt)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(i===uu)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===hu)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===fu)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===du)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(i===uu)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===hu)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===fu)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===du)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===np||i===ip||i===rp||i===sp)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(i===np)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===ip)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===rp)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===sp)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===op||i===ap||i===lp||i===cp||i===up||i===Gu||i===hp)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(i===op||i===ap)return o===bt?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(i===lp)return o===bt?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC;if(i===cp)return s.COMPRESSED_R11_EAC;if(i===up)return s.COMPRESSED_SIGNED_R11_EAC;if(i===Gu)return s.COMPRESSED_RG11_EAC;if(i===hp)return s.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===fp||i===dp||i===pp||i===mp||i===gp||i===vp||i===_p||i===xp||i===yp||i===Mp||i===Sp||i===wp||i===Ep||i===Tp)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(i===fp)return o===bt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===dp)return o===bt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===pp)return o===bt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===mp)return o===bt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===gp)return o===bt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===vp)return o===bt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===_p)return o===bt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===xp)return o===bt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===yp)return o===bt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Mp)return o===bt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Sp)return o===bt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===wp)return o===bt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Ep)return o===bt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Tp)return o===bt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Ap||i===bp||i===Cp)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(i===Ap)return o===bt?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===bp)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Cp)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Rp||i===Pp||i===Vu||i===Lp)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(i===Rp)return s.COMPRESSED_RED_RGTC1_EXT;if(i===Pp)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Vu)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Lp)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===jo?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}const qb=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,$b=`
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

}`;class Kb{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){const i=new ey(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,i=new Rn({vertexShader:qb,fragmentShader:$b,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Ke(new Ti(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Zb extends Ks{constructor(e,t){super();const i=this;let r=null,s=1,o=null,a="local-floor",l=1,c=null,u=null,h=null,f=null,p=null,g=null;const M=typeof XRWebGLBinding<"u",v=new Kb,d={},m=t.getContextAttributes();let _=null,x=null;const w=[],E=[],y=new Ce;let S=null,C=null;const A=new li;A.viewport=new Ht;const I=new li;I.viewport=new Ht;const O=[A,I],H=new o2;let F=null,q=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(X){let te=w[X];return te===void 0&&(te=new vf,w[X]=te),te.getTargetRaySpace()},this.getControllerGrip=function(X){let te=w[X];return te===void 0&&(te=new vf,w[X]=te),te.getGripSpace()},this.getHand=function(X){let te=w[X];return te===void 0&&(te=new vf,w[X]=te),te.getHandSpace()};function J(X){const te=E.indexOf(X.inputSource);if(te===-1)return;const Re=w[te];Re!==void 0&&(Re.update(X.inputSource,X.frame,c||o),Re.dispatchEvent({type:X.type,data:X.inputSource}))}function G(){r.removeEventListener("select",J),r.removeEventListener("selectstart",J),r.removeEventListener("selectend",J),r.removeEventListener("squeeze",J),r.removeEventListener("squeezestart",J),r.removeEventListener("squeezeend",J),r.removeEventListener("end",G),r.removeEventListener("inputsourceschange",W);for(let X=0;X<w.length;X++){const te=E[X];te!==null&&(E[X]=null,w[X].disconnect(te))}F=null,q=null,v.reset();for(const X in d)delete d[X];if(e.setRenderTarget(_),p=null,f=null,h=null,r=null,x=null,Ve.stop(),i.isPresenting=!1,e.setPixelRatio(S),e.setSize(y.width,y.height,!1),C!==null){const X=C.camera;X.fov=C.fov,X.zoom=C.zoom,X.updateProjectionMatrix(),C=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(X){s=X,i.isPresenting===!0&&rt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(X){a=X,i.isPresenting===!0&&rt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(X){c=X},this.getBaseLayer=function(){return f!==null?f:p},this.getBinding=function(){return h===null&&M&&(h=new XRWebGLBinding(r,t)),h},this.getFrame=function(){return g},this.getSession=function(){return r},this.setSession=async function(X){if(r=X,r!==null){if(_=e.getRenderTarget(),r.addEventListener("select",J),r.addEventListener("selectstart",J),r.addEventListener("selectend",J),r.addEventListener("squeeze",J),r.addEventListener("squeezestart",J),r.addEventListener("squeezeend",J),r.addEventListener("end",G),r.addEventListener("inputsourceschange",W),m.xrCompatible!==!0&&await t.makeXRCompatible(),S=e.getPixelRatio(),e.getSize(y),M&&"createProjectionLayer"in XRWebGLBinding.prototype){let Re=null,Ee=null,pe=null;m.depth&&(pe=m.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Re=m.stencil?Kr:as,Ee=m.stencil?jo:or);const ue={colorFormat:t.RGBA8,depthFormat:pe,scaleFactor:s};h=this.getBinding(),f=h.createProjectionLayer(ue),r.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),x=new $n(f.textureWidth,f.textureHeight,{format:Gi,type:ci,depthTexture:new ta(f.textureWidth,f.textureHeight,Ee,void 0,void 0,void 0,void 0,void 0,void 0,Re),stencilBuffer:m.stencil,colorSpace:e.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{const Re={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:s};p=new XRWebGLLayer(r,t,Re),r.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),x=new $n(p.framebufferWidth,p.framebufferHeight,{format:Gi,type:ci,colorSpace:e.outputColorSpace,stencilBuffer:m.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}x.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await r.requestReferenceSpace(a),Ve.setContext(r),Ve.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};function W(X){for(let te=0;te<X.removed.length;te++){const Re=X.removed[te],Ee=E.indexOf(Re);Ee>=0&&(E[Ee]=null,w[Ee].disconnect(Re))}for(let te=0;te<X.added.length;te++){const Re=X.added[te];let Ee=E.indexOf(Re);if(Ee===-1){for(let ue=0;ue<w.length;ue++)if(ue>=E.length){E.push(Re),Ee=ue;break}else if(E[ue]===null){E[ue]=Re,Ee=ue;break}if(Ee===-1)break}const pe=w[Ee];pe&&pe.connect(Re)}}function B(X,te){te===null?X.matrixWorld.copy(X.matrix):X.matrixWorld.multiplyMatrices(te.matrixWorld,X.matrix),X.matrixWorldInverse.copy(X.matrixWorld).invert()}this.updateCamera=function(X){if(r===null)return;let te=X.near,Re=X.far;v.texture!==null&&(v.depthNear>0&&(te=v.depthNear),v.depthFar>0&&(Re=v.depthFar)),H.near=I.near=A.near=te,H.far=I.far=A.far=Re,(F!==H.near||q!==H.far)&&(r.updateRenderState({depthNear:H.near,depthFar:H.far}),F=H.near,q=H.far),H.layers.mask=X.layers.mask|6,A.layers.mask=H.layers.mask&-5,I.layers.mask=H.layers.mask&-3;const Ee=X.parent,pe=H.cameras;B(H,Ee);for(let ue=0;ue<pe.length;ue++)B(pe[ue],Ee);H.projectionMatrix.copy(A.projectionMatrix),H.projectionMatrixInverse.copy(A.projectionMatrixInverse),C===null&&X.isPerspectiveCamera&&(C={camera:X,fov:X.fov,zoom:X.zoom}),$(X,H,Ee)};function $(X,te,Re){Re===null?X.matrix.copy(te.matrixWorld):(X.matrix.copy(Re.matrixWorld),X.matrix.invert(),X.matrix.multiply(te.matrixWorld)),X.matrix.decompose(X.position,X.quaternion,X.scale),X.updateMatrixWorld(!0),X.projectionMatrix.copy(te.projectionMatrix),X.projectionMatrixInverse.copy(te.projectionMatrixInverse),X.isPerspectiveCamera&&(X.fov=Ip*2*Math.atan(1/X.projectionMatrix.elements[5]),X.zoom=1)}this.getCamera=function(){return H},this.getFoveation=function(){if(!(f===null&&p===null))return l},this.setFoveation=function(X){l=X,f!==null&&(f.fixedFoveation=X),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=X)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(H)},this.getCameraTexture=function(X){return d[X]};let j=null;function ge(X,te){if(u=te.getViewerPose(c||o),g=te,u!==null){const Re=u.views;p!==null&&(e.setRenderTargetFramebuffer(x,p.framebuffer),e.setRenderTarget(x));let Ee=!1;Re.length!==H.cameras.length&&(H.cameras.length=0,Ee=!0);for(let Z=0;Z<Re.length;Z++){const ve=Re[Z];let ae=null;if(p!==null)ae=p.getViewport(ve);else{const Je=h.getViewSubImage(f,ve);ae=Je.viewport,Z===0&&(e.setRenderTargetTextures(x,Je.colorTexture,Je.depthStencilTexture),e.setRenderTarget(x))}let xe=O[Z];xe===void 0&&(xe=new li,xe.layers.enable(Z),xe.viewport=new Ht,O[Z]=xe),xe.matrix.fromArray(ve.transform.matrix),xe.matrix.decompose(xe.position,xe.quaternion,xe.scale),xe.projectionMatrix.fromArray(ve.projectionMatrix),xe.projectionMatrixInverse.copy(xe.projectionMatrix).invert(),xe.viewport.set(ae.x,ae.y,ae.width,ae.height),Z===0&&(H.matrix.copy(xe.matrix),H.matrix.decompose(H.position,H.quaternion,H.scale)),Ee===!0&&H.cameras.push(xe)}const pe=r.enabledFeatures;if(pe&&pe.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&M){h=i.getBinding();const Z=h.getDepthInformation(Re[0]);Z&&Z.isValid&&Z.texture&&v.init(Z,r.renderState)}if(pe&&pe.includes("camera-access")&&M){e.state.unbindTexture(),h=i.getBinding();for(let Z=0;Z<Re.length;Z++){const ve=Re[Z].camera;if(ve){let ae=d[ve];ae||(ae=new ey,d[ve]=ae);const xe=h.getCameraImage(ve);ae.sourceTexture=xe}}}}for(let Re=0;Re<w.length;Re++){const Ee=E[Re],pe=w[Re];Ee!==null&&pe!==void 0&&pe.update(Ee,te,c||o)}j&&j(X,te),te.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:te}),g=null}const Ve=new py;Ve.setAnimationLoop(ge),this.setAnimationLoop=function(X){j=X},this.dispose=function(){}}}const Jb=new ut,Ey=new st;Ey.set(-1,0,0,0,1,0,0,0,1);function Qb(n,e){function t(v,d){v.matrixAutoUpdate===!0&&v.updateMatrix(),d.value.copy(v.matrix)}function i(v,d){d.color.getRGB(v.fogColor.value,cy(n)),d.isFog?(v.fogNear.value=d.near,v.fogFar.value=d.far):d.isFogExp2&&(v.fogDensity.value=d.density)}function r(v,d,m,_,x){d.isNodeMaterial?d.uniformsNeedUpdate=!1:d.isMeshBasicMaterial?s(v,d):d.isMeshLambertMaterial?(s(v,d),d.envMap&&(v.envMapIntensity.value=d.envMapIntensity)):d.isMeshToonMaterial?(s(v,d),h(v,d)):d.isMeshPhongMaterial?(s(v,d),u(v,d),d.envMap&&(v.envMapIntensity.value=d.envMapIntensity)):d.isMeshStandardMaterial?(s(v,d),f(v,d),d.isMeshPhysicalMaterial&&p(v,d,x)):d.isMeshMatcapMaterial?(s(v,d),g(v,d)):d.isMeshDepthMaterial?s(v,d):d.isMeshDistanceMaterial?(s(v,d),M(v,d)):d.isMeshNormalMaterial?s(v,d):d.isLineBasicMaterial?(o(v,d),d.isLineDashedMaterial&&a(v,d)):d.isPointsMaterial?l(v,d,m,_):d.isSpriteMaterial?c(v,d):d.isShadowMaterial?(v.color.value.copy(d.color),v.opacity.value=d.opacity):d.isShaderMaterial&&(d.uniformsNeedUpdate=!1)}function s(v,d){v.opacity.value=d.opacity,d.color&&v.diffuse.value.copy(d.color),d.emissive&&v.emissive.value.copy(d.emissive).multiplyScalar(d.emissiveIntensity),d.map&&(v.map.value=d.map,t(d.map,v.mapTransform)),d.alphaMap&&(v.alphaMap.value=d.alphaMap,t(d.alphaMap,v.alphaMapTransform)),d.bumpMap&&(v.bumpMap.value=d.bumpMap,t(d.bumpMap,v.bumpMapTransform),v.bumpScale.value=d.bumpScale,d.side===Yn&&(v.bumpScale.value*=-1)),d.normalMap&&(v.normalMap.value=d.normalMap,t(d.normalMap,v.normalMapTransform),v.normalScale.value.copy(d.normalScale),d.side===Yn&&v.normalScale.value.negate()),d.displacementMap&&(v.displacementMap.value=d.displacementMap,t(d.displacementMap,v.displacementMapTransform),v.displacementScale.value=d.displacementScale,v.displacementBias.value=d.displacementBias),d.emissiveMap&&(v.emissiveMap.value=d.emissiveMap,t(d.emissiveMap,v.emissiveMapTransform)),d.specularMap&&(v.specularMap.value=d.specularMap,t(d.specularMap,v.specularMapTransform)),d.alphaTest>0&&(v.alphaTest.value=d.alphaTest);const m=e.get(d),_=m.envMap,x=m.envMapRotation;_&&(v.envMap.value=_,v.envMapRotation.value.setFromMatrix4(Jb.makeRotationFromEuler(x)).transpose(),_.isCubeTexture&&_.isRenderTargetTexture===!1&&v.envMapRotation.value.premultiply(Ey),v.reflectivity.value=d.reflectivity,v.ior.value=d.ior,v.refractionRatio.value=d.refractionRatio),d.lightMap&&(v.lightMap.value=d.lightMap,v.lightMapIntensity.value=d.lightMapIntensity,t(d.lightMap,v.lightMapTransform)),d.aoMap&&(v.aoMap.value=d.aoMap,v.aoMapIntensity.value=d.aoMapIntensity,t(d.aoMap,v.aoMapTransform))}function o(v,d){v.diffuse.value.copy(d.color),v.opacity.value=d.opacity,d.map&&(v.map.value=d.map,t(d.map,v.mapTransform))}function a(v,d){v.dashSize.value=d.dashSize,v.totalSize.value=d.dashSize+d.gapSize,v.scale.value=d.scale}function l(v,d,m,_){v.diffuse.value.copy(d.color),v.opacity.value=d.opacity,v.size.value=d.size*m,v.scale.value=_*.5,d.map&&(v.map.value=d.map,t(d.map,v.uvTransform)),d.alphaMap&&(v.alphaMap.value=d.alphaMap,t(d.alphaMap,v.alphaMapTransform)),d.alphaTest>0&&(v.alphaTest.value=d.alphaTest)}function c(v,d){v.diffuse.value.copy(d.color),v.opacity.value=d.opacity,v.rotation.value=d.rotation,d.map&&(v.map.value=d.map,t(d.map,v.mapTransform)),d.alphaMap&&(v.alphaMap.value=d.alphaMap,t(d.alphaMap,v.alphaMapTransform)),d.alphaTest>0&&(v.alphaTest.value=d.alphaTest)}function u(v,d){v.specular.value.copy(d.specular),v.shininess.value=Math.max(d.shininess,1e-4)}function h(v,d){d.gradientMap&&(v.gradientMap.value=d.gradientMap)}function f(v,d){v.metalness.value=d.metalness,d.metalnessMap&&(v.metalnessMap.value=d.metalnessMap,t(d.metalnessMap,v.metalnessMapTransform)),v.roughness.value=d.roughness,d.roughnessMap&&(v.roughnessMap.value=d.roughnessMap,t(d.roughnessMap,v.roughnessMapTransform)),d.envMap&&(v.envMapIntensity.value=d.envMapIntensity)}function p(v,d,m){v.ior.value=d.ior,d.diffuseRoughness>0&&(v.diffuseRoughness.value=d.diffuseRoughness,d.diffuseRoughnessMap&&(v.diffuseRoughnessMap.value=d.diffuseRoughnessMap,t(d.diffuseRoughnessMap,v.diffuseRoughnessMapTransform))),d.sheen>0&&(v.sheenColor.value.copy(d.sheenColor).multiplyScalar(d.sheen),v.sheenRoughness.value=d.sheenRoughness,d.sheenColorMap&&(v.sheenColorMap.value=d.sheenColorMap,t(d.sheenColorMap,v.sheenColorMapTransform)),d.sheenRoughnessMap&&(v.sheenRoughnessMap.value=d.sheenRoughnessMap,t(d.sheenRoughnessMap,v.sheenRoughnessMapTransform))),d.clearcoat>0&&(v.clearcoat.value=d.clearcoat,v.clearcoatRoughness.value=d.clearcoatRoughness,d.clearcoatMap&&(v.clearcoatMap.value=d.clearcoatMap,t(d.clearcoatMap,v.clearcoatMapTransform)),d.clearcoatRoughnessMap&&(v.clearcoatRoughnessMap.value=d.clearcoatRoughnessMap,t(d.clearcoatRoughnessMap,v.clearcoatRoughnessMapTransform)),d.clearcoatNormalMap&&(v.clearcoatNormalMap.value=d.clearcoatNormalMap,t(d.clearcoatNormalMap,v.clearcoatNormalMapTransform),v.clearcoatNormalScale.value.copy(d.clearcoatNormalScale),d.side===Yn&&v.clearcoatNormalScale.value.negate())),d.dispersion>0&&(v.dispersion.value=d.dispersion),d.retroreflectivity>0&&(v.retroreflectivity.value=d.retroreflectivity),d.iridescence>0&&(v.iridescence.value=d.iridescence,v.iridescenceIOR.value=d.iridescenceIOR,v.iridescenceThicknessMinimum.value=d.iridescenceThicknessMinimum,v.iridescenceThicknessMaximum.value=d.iridescenceThicknessMaximum,d.iridescenceMap&&(v.iridescenceMap.value=d.iridescenceMap,t(d.iridescenceMap,v.iridescenceMapTransform)),d.iridescenceThicknessMap&&(v.iridescenceThicknessMap.value=d.iridescenceThicknessMap,t(d.iridescenceThicknessMap,v.iridescenceThicknessMapTransform))),d.transmission>0&&(v.transmission.value=d.transmission,v.transmissionSamplerMap.value=m.texture,v.transmissionSamplerSize.value.set(m.width,m.height),d.transmissionMap&&(v.transmissionMap.value=d.transmissionMap,t(d.transmissionMap,v.transmissionMapTransform)),v.thickness.value=d.thickness,d.thicknessMap&&(v.thicknessMap.value=d.thicknessMap,t(d.thicknessMap,v.thicknessMapTransform)),v.attenuationDistance.value=d.attenuationDistance,v.attenuationColor.value.copy(d.attenuationColor)),d.anisotropy>0&&(v.anisotropyVector.value.set(d.anisotropy*Math.cos(d.anisotropyRotation),d.anisotropy*Math.sin(d.anisotropyRotation)),d.anisotropyMap&&(v.anisotropyMap.value=d.anisotropyMap,t(d.anisotropyMap,v.anisotropyMapTransform))),v.specularIntensity.value=d.specularIntensity,v.specularColor.value.copy(d.specularColor),d.specularColorMap&&(v.specularColorMap.value=d.specularColorMap,t(d.specularColorMap,v.specularColorMapTransform)),d.specularIntensityMap&&(v.specularIntensityMap.value=d.specularIntensityMap,t(d.specularIntensityMap,v.specularIntensityMapTransform))}function g(v,d){d.matcap&&(v.matcap.value=d.matcap)}function M(v,d){const m=e.get(d).light;v.referencePosition.value.setFromMatrixPosition(m.matrixWorld),v.nearDistance.value=m.shadow.camera.near,v.farDistance.value=m.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:r}}function jb(n,e,t,i){let r={},s={};function o(m,_){const x=_.program;i.uniformBlockBinding(m,x,r[m.id])}function a(m,_){let x=r[m.id];x===void 0&&(g(m),x=l(m),r[m.id]=x,m.addEventListener("dispose",v));const w=_.program;i.updateUBOMapping(m,w);const E=e.render.frame;s[m.id]!==E&&(c(m),s[m.id]=E)}function l(m){const _=n.createBuffer(),x=m.__size,w=m.usage;return n.bindBuffer(n.UNIFORM_BUFFER,_),n.bufferData(n.UNIFORM_BUFFER,x,w),n.bindBuffer(n.UNIFORM_BUFFER,null),_}function c(m){const _=r[m.id],x=m.uniforms,w=m.__cache;n.bindBuffer(n.UNIFORM_BUFFER,_);for(let E=0,y=x.length;E<y;E++){const S=x[E];if(Array.isArray(S))for(let C=0,A=S.length;C<A;C++)u(S[C],E,C,w);else u(S,E,0,w)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function u(m,_,x,w){if(f(m,_,x,w)===!0){const E=m.__offset,y=m.value;if(Array.isArray(y)){let S=0;for(let C=0;C<y.length;C++){const A=y[C],I=M(A,!0);h(A,m.__data,S),S+=I.storage/Float32Array.BYTES_PER_ELEMENT}}else h(y,m.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,E,m.__data)}}function h(m,_,x){typeof m=="number"||typeof m=="boolean"?_[x]=m:m.isMatrix3?(_[x]=m.elements[0],_[x+1]=m.elements[1],_[x+2]=m.elements[2],_[x+3]=0,_[x+4]=m.elements[3],_[x+5]=m.elements[4],_[x+6]=m.elements[5],_[x+7]=0,_[x+8]=m.elements[6],_[x+9]=m.elements[7],_[x+10]=m.elements[8],_[x+11]=0):ArrayBuffer.isView(m)?_.set(m.subarray(0,_.length-x),x):m.toArray(_,x)}function f(m,_,x,w){const E=m.value,y=_+"_"+x;if(Array.isArray(E)){w[y]===void 0&&(w[y]=[]);const S=w[y];let C=!1;for(let A=0;A<E.length;A++)p(E[A],S,A)===!0&&(C=!0);return C}return p(E,w,y)}function p(m,_,x){if(_[x]===void 0)return typeof m=="number"||typeof m=="boolean"?_[x]=m:ArrayBuffer.isView(m)?_[x]=m.slice():_[x]=m.clone(),!0;{const w=_[x];if(typeof m=="number"||typeof m=="boolean"){if(w!==m)return _[x]=m,!0}else{if(ArrayBuffer.isView(m))return!0;if(w.equals(m)===!1)return w.copy(m),!0}}return!1}function g(m){const _=m.uniforms;let x=0;const w=16;for(let y=0,S=_.length;y<S;y++){const C=Array.isArray(_[y])?_[y]:[_[y]];for(let A=0,I=C.length;A<I;A++){const O=C[A],H=Array.isArray(O.value)?O.value:[O.value],F=Array.isArray(_[y])||Array.isArray(O.value);let q=x;for(let G=0,W=H.length;G<W;G++){const B=H[G],$=M(B,F),j=x%w,ge=j%$.boundary,Ve=j+ge;x+=ge,Ve!==0&&w-Ve<$.storage&&(x+=w-Ve),G===0&&(q=x),x+=$.storage}const J=O.type==="int"?Int32Array:O.type==="uint"?Uint32Array:Float32Array;O.__data=new J((x-q)/Float32Array.BYTES_PER_ELEMENT),O.__offset=q}}const E=x%w;return E>0&&(x+=w-E),m.__size=x,m.__cache={},this}function M(m,_){const x={boundary:0,storage:0};return typeof m=="number"||typeof m=="boolean"?(x.boundary=4,x.storage=4):m.isVector2?(x.boundary=8,x.storage=8):m.isVector3||m.isColor?(x.boundary=16,x.storage=12):m.isVector4?(x.boundary=16,x.storage=16):m.isMatrix3?(x.boundary=16,x.storage=48):m.isMatrix4?(x.boundary=16,x.storage=64):m.isTexture?rt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(m)?(x.boundary=16,x.storage=m.byteLength):rt("WebGLRenderer: Unsupported uniform value type.",m),_===!0&&(x.boundary=16,x.storage=Math.ceil(x.storage/16)*16),x}function v(m){const _=m.target;_.removeEventListener("dispose",v),n.deleteBuffer(r[_.id]),delete r[_.id],delete s[_.id]}function d(){for(const m in r)n.deleteBuffer(r[m]);r={},s={}}return{bind:o,update:a,dispose:d}}const eC=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let Ji=null;function tC(){return Ji===null&&(Ji=new n0(eC,16,16,Ws,qn),Ji.name="DFG_LUT",Ji.minFilter=Cn,Ji.magFilter=Cn,Ji.wrapS=hi,Ji.wrapT=hi,Ji.generateMipmaps=!1,Ji.needsUpdate=!0),Ji}class nC{constructor(e={}){const{canvas:t=Gw(),context:i=null,depth:r=!0,stencil:s=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:f=!1,outputBufferType:p=ci}=e;this.isWebGLRenderer=!0;let g;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=i.getContextAttributes().alpha}else g=o;const M=p,v=new Set([Jm,Zm,Km]),d=new Set([ci,or,Tl,jo,Ym,qm]),m=new Uint32Array(4),_=new Int32Array(4),x={textures:[],min:[],max:[],resolution:[]};let w=null,E=null;const y=[],S=[];let C=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Mr,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const A=this;let I=!1,O=null,H=null,F=null,q=null;this._outputColorSpace=Wn;let J=0,G=0,W=null,B=-1,$=null;const j=new Ht,ge=new Ht;let Ve=null;const X=new He(0);let te=0,Re=t.width,Ee=t.height,pe=1,ue=null,fe=null;const Z=new Ht(0,0,Re,Ee),ve=new Ht(0,0,Re,Ee);let ae=!1;const xe=new bl,Je=new i0;let ot=!1,nt=!1;const it=new ut,Tt=new R,gt=new Ht,It={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let St=!1;function re(){return W===null?pe:1}let N=i;function Ie(b,V){return t.getContext(b,V)}let Ne,Fe,le,Qe,De,Ue,L,T,K,he,ce,we,Le,ie,oe,Me,k,ne,ee,Pe,Te,z,Q;try{const b={alpha:!0,depth:r,stencil:s,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${km}`),t.addEventListener("webglcontextlost",ye,!1),t.addEventListener("webglcontextrestored",Ye,!1),t.addEventListener("webglcontextcreationerror",Ae,!1),N===null){const V="webgl2";if(N=Ie(V,b),N===null)throw Ie(V)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}de()}catch(b){throw t.removeEventListener("webglcontextlost",ye,!1),t.removeEventListener("webglcontextrestored",Ye,!1),t.removeEventListener("webglcontextcreationerror",Ae,!1),Mt("WebGLRenderer: "+b.message),b}function de(){Ne=new s3(N),Ne.init(),Te=new Yb(N,Ne),Fe=new $A(N,Ne,e,Te),le=new Wb(N,Ne),Fe.reversedDepthBuffer&&f&&le.buffers.depth.setReversed(!0),H=N.createFramebuffer(),F=N.createFramebuffer(),q=N.createFramebuffer(),Qe=new l3(N),De=new Pb,Ue=new Xb(N,Ne,le,De,Fe,Te,Qe),L=new r3(A),T=new u2(N),z=new YA(N,T),K=new o3(N,T,Qe,z),he=new u3(N,K,T,z,Qe),ne=new c3(N,Fe,Ue),oe=new KA(De),ce=new Rb(A,L,Ne,Fe,z,oe),we=new Qb(A,De),Le=new Ib,ie=new kb(Ne),k=new XA(A,L,le,he,g,l),Me=new Vb(A,he,Fe),Q=new jb(N,Qe,Fe,le),ee=new qA(N,Ne,Qe),Pe=new a3(N,Ne,Qe),Qe.programs=ce.programs,A.capabilities=Fe,A.extensions=Ne,A.properties=De,A.renderLists=Le,A.shadowMap=Me,A.state=le,A.info=Qe}M!==ci&&(C=new f3(M,t.width,t.height,a,r,s));const Y=new Zb(A,N);this.xr=Y,this.getContext=function(){return N},this.getContextAttributes=function(){return N.getContextAttributes()},this.forceContextLoss=function(){const b=Ne.get("WEBGL_lose_context");b&&b.loseContext()},this.forceContextRestore=function(){const b=Ne.get("WEBGL_lose_context");b&&b.restoreContext()},this.getPixelRatio=function(){return pe},this.setPixelRatio=function(b){b!==void 0&&(pe=b,this.setSize(Re,Ee,!1))},this.getSize=function(b){return b.set(Re,Ee)},this.setSize=function(b,V,P=!0){if(Y.isPresenting){rt("WebGLRenderer: Can't change size while VR device is presenting.");return}Re=b,Ee=V,t.width=Math.floor(b*pe),t.height=Math.floor(V*pe),P===!0&&(t.style.width=b+"px",t.style.height=V+"px"),C!==null&&C.setSize(t.width,t.height),this.setViewport(0,0,b,V)},this.getDrawingBufferSize=function(b){return b.set(Re*pe,Ee*pe).floor()},this.setDrawingBufferSize=function(b,V,P){Re=b,Ee=V,pe=P,t.width=Math.floor(b*P),t.height=Math.floor(V*P),this.setViewport(0,0,b,V)},this.setEffects=function(b){if(M===ci){Mt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(b){for(let V=0;V<b.length;V++)if(b[V].isOutputPass===!0){rt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}C.setEffects(b||[])},this.getCurrentViewport=function(b){return b.copy(j)},this.getViewport=function(b){return b.copy(Z)},this.setViewport=function(b,V,P,D){b.isVector4?Z.set(b.x,b.y,b.z,b.w):Z.set(b,V,P,D),le.viewport(j.copy(Z).multiplyScalar(re()).round())},this.getScissor=function(b){return b.copy(ve)},this.setScissor=function(b,V,P,D){b.isVector4?ve.set(b.x,b.y,b.z,b.w):ve.set(b,V,P,D),le.scissor(ge.copy(ve).multiplyScalar(re()).round())},this.getScissorTest=function(){return ae},this.setScissorTest=function(b){le.setScissorTest(ae=b)},this.setOpaqueSort=function(b){ue=b},this.setTransparentSort=function(b){fe=b},this.getClearColor=function(b){return b.copy(k.getClearColor())},this.setClearColor=function(){k.setClearColor(...arguments)},this.getClearAlpha=function(){return k.getClearAlpha()},this.setClearAlpha=function(){k.setClearAlpha(...arguments)},this.clear=function(b=!0,V=!0,P=!0){let D=0;if(b){let U=!1;if(W!==null){const me=W.texture.format;U=v.has(me)}if(U){const me=W.texture.type,_e=d.has(me),se=k.getClearColor(),Se=k.getClearAlpha(),Oe=se.r,Xe=se.g,Ze=se.b;_e?(m[0]=Oe,m[1]=Xe,m[2]=Ze,m[3]=Se,N.clearBufferuiv(N.COLOR,0,m)):(_[0]=Oe,_[1]=Xe,_[2]=Ze,_[3]=Se,N.clearBufferiv(N.COLOR,0,_))}else D|=N.COLOR_BUFFER_BIT}V&&(D|=N.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),P&&(D|=N.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),D!==0&&N.clear(D)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(b){b.setRenderer(this),O=b},this.dispose=function(){t.removeEventListener("webglcontextlost",ye,!1),t.removeEventListener("webglcontextrestored",Ye,!1),t.removeEventListener("webglcontextcreationerror",Ae,!1),k.dispose(),Le.dispose(),ie.dispose(),Ue.dispose(),De.dispose(),L.dispose(),he.dispose(),K.dispose(),z.dispose(),Q.dispose(),ce.dispose(),Y.dispose(),Y.removeEventListener("sessionstart",_i),Y.removeEventListener("sessionend",xi),Gt.stop()};function ye(b){b.preventDefault(),qu("WebGLRenderer: Context Lost."),I=!0}function Ye(){qu("WebGLRenderer: Context Restored."),I=!1;const b=Qe.autoReset,V=Me.enabled,P=Me.autoUpdate,D=Me.needsUpdate,U=Me.type;de(),Qe.autoReset=b,Me.enabled=V,Me.autoUpdate=P,Me.needsUpdate=D,Me.type=U}function Ae(b){Mt("WebGLRenderer: A WebGL context could not be created. Reason: ",b.statusMessage)}function at(b){const V=b.target;V.removeEventListener("dispose",at),Pt(V)}function Pt(b){Nt(b),De.remove(b)}function Nt(b){const V=De.get(b).programs;V!==void 0&&(V.forEach(function(P){ce.releaseProgram(P)}),b.isShaderMaterial&&ce.releaseShaderCache(b))}this.renderBufferDirect=function(b,V,P,D,U,me){V===null&&(V=It);const _e=U.isMesh&&U.matrixWorld.determinantAffine()<0,se=Li(b,V,P,D,U);le.setMaterial(D,_e);let Se=P.index,Oe=1;if(D.wireframe===!0){if(Se=K.getWireframeAttribute(P),Se===void 0)return;Oe=2}const Xe=P.drawRange,Ze=P.attributes.position;let We=Xe.start*Oe,lt=(Xe.start+Xe.count)*Oe;me!==null&&(We=Math.max(We,me.start*Oe),lt=Math.min(lt,(me.start+me.count)*Oe)),Se!==null?(We=Math.max(We,0),lt=Math.min(lt,Se.count)):Ze!=null&&(We=Math.max(We,0),lt=Math.min(lt,Ze.count));const wt=lt-We;if(wt<0||wt===1/0)return;z.setup(U,D,se,P,Se);let At,vt=ee;if(Se!==null&&(At=T.get(Se),vt=Pe,vt.setIndex(At)),U.isMesh)D.wireframe===!0?(le.setLineWidth(D.wireframeLinewidth*re()),vt.setMode(N.LINES)):vt.setMode(N.TRIANGLES);else if(U.isLine){let xn=D.linewidth;xn===void 0&&(xn=1),le.setLineWidth(xn*re()),U.isLineSegments?vt.setMode(N.LINES):U.isLineLoop?vt.setMode(N.LINE_LOOP):vt.setMode(N.LINE_STRIP)}else U.isPoints?vt.setMode(N.POINTS):U.isSprite&&vt.setMode(N.TRIANGLES);if(U.isBatchedMesh)if(Ne.get("WEBGL_multi_draw"))vt.renderMultiDraw(U._multiDrawStarts,U._multiDrawCounts,U._multiDrawCount);else{const xn=U._multiDrawStarts,$e=U._multiDrawCounts,On=U._multiDrawCount,Et=Se?T.get(Se).bytesPerElement:1,vs=De.get(D).currentProgram.getUniforms();for(let yn=0;yn<On;yn++)vs.setValue(N,"_gl_DrawID",yn),vt.render(xn[yn]/Et,$e[yn])}else if(U.isInstancedMesh)vt.renderInstances(We,wt,U.count);else if(P.isInstancedBufferGeometry){const xn=P._maxInstanceCount!==void 0?P._maxInstanceCount:1/0,$e=Math.min(P.instanceCount,xn);vt.renderInstances(We,wt,$e)}else vt.render(We,wt)};function $t(b,V,P,D){O!==null&&b.isNodeMaterial&&O.setObject(D,b),ot===!0&&oe.setState(b,P,!1),b.transparent===!0&&b.side===Bt&&b.forceSinglePass===!1?(b.side=Yn,b.needsUpdate=!0,Cr(b,V,D),b.side=Vs,b.needsUpdate=!0,Cr(b,V,D),b.side=Bt):Cr(b,V,D)}this.compile=function(b,V,P=null){P===null&&(P=b),O!==null&&O.renderStart(b,V,P),E=ie.get(P),E.init(V),S.push(E),P.traverseVisible(function(U){U.isLight&&U.layers.test(V.layers)&&(E.pushLight(U),U.castShadow&&E.pushShadow(U))}),b!==P&&b.traverseVisible(function(U){U.isLight&&U.layers.test(V.layers)&&(E.pushLight(U),U.castShadow&&E.pushShadow(U))}),E.setupLights(),O!==null&&O.updateLights(E.state.lightsArray),nt=this.localClippingEnabled,ot=oe.init(this.clippingPlanes,nt),ot===!0&&oe.setGlobalState(this.clippingPlanes,V),O!==null&&Me.render(E.state.shadowsArray,P,V);const D=new Set;return b.traverse(function(U){if(!(U.isMesh||U.isPoints||U.isLine||U.isSprite))return;const me=U.material;if(me)if(Array.isArray(me))for(let _e=0;_e<me.length;_e++){const se=me[_e];$t(se,P,V,U),D.add(se)}else $t(me,P,V,U),D.add(me)}),E=S.pop(),O!==null&&O.renderEnd(),D},this.compileAsync=function(b,V,P=null){const D=this.compile(b,V,P);return new Promise(U=>{function me(){if(D.forEach(function(_e){const Se=De.get(_e).currentProgram;(Se===void 0||Se.isReady())&&D.delete(_e)}),D.size===0){U(b);return}setTimeout(me,10)}Ne.get("KHR_parallel_shader_compile")!==null?me():setTimeout(me,10)})};let dn=null;function Dn(b){dn&&dn(b)}function _i(){Gt.stop()}function xi(){Gt.start()}const Gt=new py;Gt.setAnimationLoop(Dn),typeof self<"u"&&Gt.setContext(self),this.setAnimationLoop=function(b){dn=b,Y.setAnimationLoop(b),b===null?Gt.stop():Gt.start()},Y.addEventListener("sessionstart",_i),Y.addEventListener("sessionend",xi),this.render=function(b,V){if(V!==void 0&&V.isCamera!==!0){Mt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(I===!0)return;O!==null&&O.renderStart(b,V);const P=Y.enabled===!0&&Y.isPresenting===!0,D=C!==null&&(W===null||P)&&C.begin(A,W);if(b.matrixWorldAutoUpdate===!0&&b.updateMatrixWorld(),V.parent===null&&V.matrixWorldAutoUpdate===!0&&V.updateMatrixWorld(),Y.enabled===!0&&Y.isPresenting===!0&&(C===null||C.isCompositing()===!1)&&(Y.cameraAutoUpdate===!0&&Y.updateCamera(V),V=Y.getCamera()),b.isScene===!0&&b.onBeforeRender(A,b,V,W),E=ie.get(b,S.length),E.init(V),E.state.textureUnits=Ue.getTextureUnits(),S.push(E),it.multiplyMatrices(V.projectionMatrix,V.matrixWorldInverse),V.isArrayCamera?Je.setFromArrayCamera(V):xe.setFromProjectionMatrix(it,Vi,V.reversedDepth),nt=this.localClippingEnabled,ot=oe.init(this.clippingPlanes,nt),w=Le.get(b,y.length),w.init(),y.push(w),this.info.render.frame++,Y.enabled===!0&&Y.isPresenting===!0){const _e=A.xr.getDepthSensingMesh();_e!==null&&Un(_e,V,-1/0,A.sortObjects)}Un(b,V,0,A.sortObjects),w.finish(),O!==null&&O.updateLights(E.state.lightsArray),A.sortObjects===!0&&w.sort(ue,fe),St=Y.enabled===!1||Y.isPresenting===!1||Y.hasDepthSensing()===!1,St&&k.addToRenderList(w,b),this.info.autoReset===!0&&this.info.reset(),ot===!0&&oe.beginShadows();const U=E.state.shadowsArray;if(Me.render(U,b,V),ot===!0&&oe.endShadows(),(D&&C.hasRenderPass())===!1){const _e=w.opaque,se=w.transmissive;if(E.setupLights(),V.isArrayCamera){const Se=V.cameras;if(se.length>0)for(let Oe=0,Xe=Se.length;Oe<Xe;Oe++){const Ze=Se[Oe];Fn(_e,se,b,Ze)}St&&k.render(b);for(let Oe=0,Xe=Se.length;Oe<Xe;Oe++){const Ze=Se[Oe];ii(w,b,Ze,Ze.viewport)}}else se.length>0&&Fn(_e,se,b,V),St&&k.render(b),ii(w,b,V)}W!==null&&G===0&&(Ue.updateMultisampleRenderTarget(W),Ue.updateRenderTargetMipmap(W)),D&&C.end(A),b.isScene===!0&&b.onAfterRender(A,b,V),z.resetDefaultState(),B=-1,$=null,S.pop(),S.length>0?(E=S[S.length-1],Ue.setTextureUnits(E.state.textureUnits),ot===!0&&oe.setGlobalState(A.clippingPlanes,E.state.camera)):E=null,y.pop(),y.length>0?w=y[y.length-1]:w=null,O!==null&&O.renderEnd()};function Un(b,V,P,D){if(b.visible===!1)return;if(b.layers.test(V.layers)){if(b.isGroup)P=b.renderOrder;else if(b.isLOD)b.autoUpdate===!0&&b.update(V);else if(b.isLight)E.pushLight(b),b.castShadow&&E.pushShadow(b);else if(b.isSprite){const _e=V.isArrayCamera?Je:xe;if(!b.frustumCulled||b.intersectsFrustum(_e)){D&&gt.setFromMatrixPosition(b.matrixWorld).applyMatrix4(it);const se=he.update(b),Se=b.material;Se.visible&&w.push(b,se,Se,P,gt.z,null,V)}}else if(b.isMesh||b.isLine||b.isPoints){const _e=V.isArrayCamera?Je:xe;if(!b.frustumCulled||b.intersectsFrustum(_e)){const se=he.update(b),Se=b.material;if(D&&(b.boundingSphere!==void 0?(b.boundingSphere===null&&b.computeBoundingSphere(),gt.copy(b.boundingSphere.center)):(se.boundingSphere===null&&se.computeBoundingSphere(),gt.copy(se.boundingSphere.center)),gt.applyMatrix4(b.matrixWorld).applyMatrix4(it)),Array.isArray(Se)){const Oe=se.groups;for(let Xe=0,Ze=Oe.length;Xe<Ze;Xe++){const We=Oe[Xe],lt=Se[We.materialIndex];lt&&lt.visible&&w.push(b,se,lt,P,gt.z,We,V)}}else Se.visible&&w.push(b,se,Se,P,gt.z,null,V)}}}const me=b.children;for(let _e=0,se=me.length;_e<se;_e++)Un(me[_e],V,P,D)}function ii(b,V,P,D){const{opaque:U,transmissive:me,transparent:_e}=b;E.setupLightsView(P),ot===!0&&oe.setGlobalState(A.clippingPlanes,P),D&&le.viewport(j.copy(D)),U.length>0&&ri(U,V,P),me.length>0&&ri(me,V,P),_e.length>0&&ri(_e,V,P),le.buffers.depth.setTest(!0),le.buffers.depth.setMask(!0),le.buffers.color.setMask(!0),le.setPolygonOffset(!1)}function Fn(b,V,P,D){if((P.isScene===!0?P.overrideMaterial:null)!==null)return;if(E.state.transmissionRenderTarget[D.id]===void 0){const We=Ne.has("EXT_color_buffer_half_float")||Ne.has("EXT_color_buffer_float");E.state.transmissionRenderTarget[D.id]=new $n(1,1,{generateMipmaps:!0,type:We?qn:ci,minFilter:$r,samples:Math.max(4,Fe.samples),stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:mt.workingColorSpace})}const me=E.state.transmissionRenderTarget[D.id],_e=D.viewport||j;me.setSize(_e.z*A.transmissionResolutionScale,_e.w*A.transmissionResolutionScale);const se=A.getRenderTarget(),Se=A.getActiveCubeFace(),Oe=A.getActiveMipmapLevel();A.setRenderTarget(me),A.getClearColor(X),te=A.getClearAlpha(),te<1&&A.setClearColor(16777215,.5),A.clear(),St&&k.render(P);const Xe=A.toneMapping;A.toneMapping=Mr;const Ze=D.viewport;if(D.viewport!==void 0&&(D.viewport=void 0),E.setupLightsView(D),ot===!0&&oe.setGlobalState(A.clippingPlanes,D),ri(b,P,D),Ue.updateMultisampleRenderTarget(me),Ue.updateRenderTargetMipmap(me),Ne.has("WEBGL_multisampled_render_to_texture")===!1){let We=!1;for(let lt=0,wt=V.length;lt<wt;lt++){const At=V[lt],{object:vt,geometry:xn,material:$e,group:On}=At;if($e.side===Bt&&vt.layers.test(D.layers)){const Et=$e.side;$e.side=Yn,$e.needsUpdate=!0,Vl(vt,P,D,xn,$e,On),$e.side=Et,$e.needsUpdate=!0,We=!0}}We===!0&&(Ue.updateMultisampleRenderTarget(me),Ue.updateRenderTargetMipmap(me))}A.setRenderTarget(se,Se,Oe),A.setClearColor(X,te),Ze!==void 0&&(D.viewport=Ze),A.toneMapping=Xe}function ri(b,V,P){const D=V.isScene===!0?V.overrideMaterial:null;for(let U=0,me=b.length;U<me;U++){const _e=b[U],{object:se,geometry:Se,group:Oe}=_e;let Xe=_e.material;Xe.allowOverride===!0&&D!==null&&(Xe=D),se.layers.test(P.layers)&&Vl(se,V,P,Se,Xe,Oe)}}function Vl(b,V,P,D,U,me){O!==null&&U.isNodeMaterial&&O.setObject(b,U),b.onBeforeRender(A,V,P,D,U,me),b.modelViewMatrix.multiplyMatrices(P.matrixWorldInverse,b.matrixWorld),b.normalMatrix.getNormalMatrix(b.modelViewMatrix),U.onBeforeRender(A,V,P,D,b,me),U.transparent===!0&&U.side===Bt&&U.forceSinglePass===!1?(U.side=Yn,U.needsUpdate=!0,A.renderBufferDirect(P,V,D,U,b,me),U.side=Vs,U.needsUpdate=!0,A.renderBufferDirect(P,V,D,U,b,me),U.side=Bt):A.renderBufferDirect(P,V,D,U,b,me),b.onAfterRender(A,V,P,D,U,me)}function Qs(b){let V=0;for(const P of b)P.texture!==null&&V++;return V}function Cr(b,V,P){V.isScene!==!0&&(V=It);const D=De.get(b),U=E.state.lights,me=E.state.shadowsArray,_e=U.state.version,se=ce.getParameters(b,U.state,me,V,P,E.state.lightProbeGridArray),Se=ce.getProgramCacheKey(se);let Oe=D.programs;D.environment=b.isMeshStandardMaterial||b.isMeshLambertMaterial||b.isMeshPhongMaterial?V.environment:null,D.fog=V.fog;const Xe=b.isMeshStandardMaterial||b.isMeshLambertMaterial&&!b.envMap||b.isMeshPhongMaterial&&!b.envMap;D.envMap=L.get(b.envMap||D.environment,Xe),D.envMapRotation=D.environment!==null&&b.envMap===null?V.environmentRotation:b.envMapRotation,Oe===void 0&&(b.addEventListener("dispose",at),Oe=new Map,D.programs=Oe,D.programVariants=new Map);let Ze=Oe.get(Se);if(Ze!==void 0){if(D.currentProgram===Ze&&D.lightsStateVersion===_e)return Wl(b,se),Ze}else se.uniforms=ce.getUniforms(b),O!==null&&b.isNodeMaterial&&O.build(b,P,se),b.onBeforeCompile(se,A),Ze=ce.acquireProgram(se,Se),Oe.set(Se,Ze),D.uniforms=se.uniforms;const We=D.uniforms;return(!b.isShaderMaterial&&!b.isRawShaderMaterial||b.clipping===!0)&&(We.clippingPlanes=oe.uniform),Wl(b,se),D.needsLights=Xl(b),D.lightsStateVersion=_e,D.needsLights&&(We.ambientLightColor.value=U.state.ambient,We.lightProbe.value=U.state.probe,We.sunLights.value=U.state.sun,We.sunLightShadows.value=U.state.sunShadow,We.directionalLights.value=U.state.directional,We.directionalLightShadows.value=U.state.directionalShadow,We.spotLights.value=U.state.spot,We.spotLightShadows.value=U.state.spotShadow,We.rectAreaLights.value=U.state.rectArea,We.ltc_1.value=U.state.rectAreaLTC1,We.ltc_2.value=U.state.rectAreaLTC2,We.pointLights.value=U.state.point,We.pointLightShadows.value=U.state.pointShadow,We.hemisphereLights.value=U.state.hemi,We.sunShadowMatrix.value=U.state.sunShadowMatrix,We.sunShadowCascade.value=U.state.sunShadowCascade,We.directionalShadowMatrix.value=U.state.directionalShadowMatrix,We.spotLightMatrix.value=U.state.spotLightMatrix,We.spotLightMap.value=U.state.spotLightMap,We.pointShadowMatrix.value=U.state.pointShadowMatrix),D.numLightProbeGrids=Qs(E.state.lightProbeGridArray),D.currentProgram=Ze,D.uniformsList=null,Ze}function Ih(b,V,P,D,U){const me=De.get(b),_e=me.currentProgram.id+","+D+","+U;let se=me.programVariants.get(_e);return se===void 0?(se=Cr(b,V,P),me.programVariants.set(_e,se)):(me.currentProgram=se,me.uniformsList=null,me.outputColorSpace=D,me.toneMapping=U),se}function gs(b){if(b.uniformsList===null){const V=b.currentProgram.getUniforms();b.uniformsList=mu.seqWithValue(V.seq,b.uniforms)}return b.uniformsList}function Wl(b,V){const P=De.get(b);P.outputColorSpace=V.outputColorSpace,P.batching=V.batching,P.batchingColor=V.batchingColor,P.instancing=V.instancing,P.instancingColor=V.instancingColor,P.instancingMorph=V.instancingMorph,P.skinning=V.skinning,P.morphTargets=V.morphTargets,P.morphNormals=V.morphNormals,P.morphColors=V.morphColors,P.morphTargetsCount=V.morphTargetsCount,P.numClippingPlanes=V.numClippingPlanes,P.numIntersection=V.numClipIntersection,P.vertexAlphas=V.vertexAlphas,P.vertexTangents=V.vertexTangents,P.toneMapping=V.toneMapping}function Li(b,V,P,D,U){V.isScene!==!0&&(V=It),Ue.resetTextureUnits();const me=V.fog,_e=D.isMeshStandardMaterial||D.isMeshLambertMaterial||D.isMeshPhongMaterial?V.environment:null,se=W===null?A.outputColorSpace:W.isXRRenderTarget===!0?W.texture.colorSpace:mt.workingColorSpace,Se=D.isMeshStandardMaterial||D.isMeshLambertMaterial&&!D.envMap||D.isMeshPhongMaterial&&!D.envMap,Oe=L.get(D.envMap||_e,Se),Xe=D.vertexColors===!0&&!!P.attributes.color&&P.attributes.color.itemSize===4,Ze=!!P.attributes.tangent&&(!!D.normalMap||D.anisotropy>0),We=!!P.morphAttributes.position,lt=!!P.morphAttributes.normal,wt=!!P.morphAttributes.color;let At=Mr;D.toneMapped&&(W===null||W.isXRRenderTarget===!0)&&(At=A.toneMapping);const vt=P.morphAttributes.position||P.morphAttributes.normal||P.morphAttributes.color,xn=vt!==void 0?vt.length:0,$e=De.get(D),On=E.state.lights;if(ot===!0&&(nt===!0||b!==$)){const Vt=b===$&&D.id===B;oe.setState(D,b,Vt)}let Et=!1,vs=!1;D.version===$e.__version?$e.needsLights&&$e.lightsStateVersion!==On.state.version||U.isBatchedMesh&&$e.batching===!1||!U.isBatchedMesh&&$e.batching===!0||U.isBatchedMesh&&$e.batchingColor===!0&&U._colorsTexture===null||U.isBatchedMesh&&$e.batchingColor===!1&&U._colorsTexture!==null||U.isInstancedMesh&&$e.instancing===!1||!U.isInstancedMesh&&$e.instancing===!0||U.isSkinnedMesh&&$e.skinning===!1||!U.isSkinnedMesh&&$e.skinning===!0||U.isInstancedMesh&&$e.instancingColor===!0&&U.instanceColor===null||U.isInstancedMesh&&$e.instancingColor===!1&&U.instanceColor!==null||U.isInstancedMesh&&$e.instancingMorph===!0&&U.morphTexture===null||U.isInstancedMesh&&$e.instancingMorph===!1&&U.morphTexture!==null||$e.envMap!==Oe||D.fog===!0&&$e.fog!==me||$e.numClippingPlanes!==void 0&&($e.numClippingPlanes!==oe.numPlanes||$e.numIntersection!==oe.numIntersection)||$e.vertexAlphas!==Xe||$e.vertexTangents!==Ze||$e.morphTargets!==We||$e.morphNormals!==lt||$e.morphColors!==wt||$e.morphTargetsCount!==xn||$e.numLightProbeGrids!==Qs(E.state.lightProbeGridArray)?Et=!0:($e.outputColorSpace!==se||$e.toneMapping!==At)&&(vs=!0):(Et=!0,$e.__version=D.version);let yn=$e.currentProgram;(Et===!0||vs===!0)&&(yn=vs===!0?Ih(D,V,U,se,At):Cr(D,V,U),O&&D.isNodeMaterial&&O.onUpdateProgram(D,yn,$e));let ql=!1,Rr=!1,_s=!1;const _t=yn.getUniforms(),pn=$e.uniforms;if(le.useProgram(yn.program)&&(ql=!0,Rr=!0,_s=!0),D.id!==B&&(B=D.id,Rr=!0),ql||$!==b){le.buffers.depth.getReversed()&&b.reversedDepth!==!0&&(b._reversedDepth=!0,b.updateProjectionMatrix()),_t.setValue(N,"projectionMatrix",b.projectionMatrix),_t.setValue(N,"viewMatrix",b.matrixWorldInverse);const ln=_t.map.cameraPosition;ln!==void 0&&ln.setValue(N,Tt.setFromMatrixPosition(b.matrixWorld)),Fe.logarithmicDepthBuffer&&_t.setValue(N,"logDepthBufFC",2/(Math.log(b.far+1)/Math.LN2)),(D.isMeshPhongMaterial||D.isMeshToonMaterial||D.isMeshLambertMaterial||D.isMeshBasicMaterial||D.isMeshStandardMaterial||D.isShaderMaterial)&&_t.setValue(N,"isOrthographic",b.isOrthographicCamera===!0),$!==b&&($=b,Rr=!0,_s=!0)}if($e.needsLights&&(On.state.sunShadowMap.length>0&&_t.setValue(N,"sunShadowMap",On.state.sunShadowMap,Ue),On.state.directionalShadowMap.length>0&&_t.setValue(N,"directionalShadowMap",On.state.directionalShadowMap,Ue),On.state.spotShadowMap.length>0&&_t.setValue(N,"spotShadowMap",On.state.spotShadowMap,Ue),On.state.pointShadowMap.length>0&&_t.setValue(N,"pointShadowMap",On.state.pointShadowMap,Ue)),U.isSkinnedMesh){_t.setOptional(N,U,"bindMatrix"),_t.setOptional(N,U,"bindMatrixInverse");const Vt=U.skeleton;Vt&&(Vt.boneTexture===null&&Vt.computeBoneTexture(),_t.setValue(N,"boneTexture",Vt.boneTexture,Ue))}U.isBatchedMesh&&(_t.setOptional(N,U,"batchingTexture"),_t.setValue(N,"batchingTexture",U._matricesTexture,Ue),_t.setOptional(N,U,"batchingIdTexture"),_t.setValue(N,"batchingIdTexture",U._indirectTexture,Ue),_t.setOptional(N,U,"batchingColorTexture"),U._colorsTexture!==null&&_t.setValue(N,"batchingColorTexture",U._colorsTexture,Ue));const Ni=P.morphAttributes;if((Ni.position!==void 0||Ni.normal!==void 0||Ni.color!==void 0)&&ne.update(U,P,yn),(Rr||$e.receiveShadow!==U.receiveShadow)&&($e.receiveShadow=U.receiveShadow,_t.setValue(N,"receiveShadow",U.receiveShadow)),(D.isMeshStandardMaterial||D.isMeshLambertMaterial||D.isMeshPhongMaterial)&&D.envMap===null&&V.environment!==null&&(pn.envMapIntensity.value=V.environmentIntensity),pn.dfgLUT!==void 0&&(pn.dfgLUT.value=tC()),Rr){if(_t.setValue(N,"toneMappingExposure",A.toneMappingExposure),$e.needsLights&&Ii(pn,_s),me&&D.fog===!0&&we.refreshFogUniforms(pn,me),we.refreshMaterialUniforms(pn,D,pe,Ee,E.state.transmissionRenderTarget[b.id]),$e.needsLights&&$e.numLightProbeGrids>0){const Vt=x;let ln=0;for(const cr of E.state.lightProbeGridArray)cr.texture!==null&&(Vt.textures[ln]=cr.texture,Vt.min[ln]=cr.boundingBox.min,Vt.max[ln]=cr.boundingBox.max,Vt.resolution[ln]=cr.resolution,ln++);for(const cr in Vt)Vt[cr].length=ln;pn.probesSH.value=Vt.textures,pn.probesMin.value=Vt.min,pn.probesMax.value=Vt.max,pn.probesResolution.value=Vt.resolution}mu.upload(N,gs($e),pn,Ue)}if(D.isShaderMaterial&&D.uniformsNeedUpdate===!0&&(mu.upload(N,gs($e),pn,Ue),D.uniformsNeedUpdate=!1),D.isSpriteMaterial&&_t.setValue(N,"center",U.center),_t.setValue(N,"modelViewMatrix",U.modelViewMatrix),_t.setValue(N,"normalMatrix",U.normalMatrix),_t.setValue(N,"modelMatrix",U.matrixWorld),D.uniformsGroups!==void 0){const Vt=D.uniformsGroups;for(let ln=0,cr=Vt.length;ln<cr;ln++){const S0=Vt[ln];Q.update(S0,yn),Q.bind(S0,yn)}}return yn}function Ii(b,V){b.ambientLightColor.needsUpdate=V,b.lightProbe.needsUpdate=V,b.sunLights.needsUpdate=V,b.sunLightShadows.needsUpdate=V,b.directionalLights.needsUpdate=V,b.directionalLightShadows.needsUpdate=V,b.pointLights.needsUpdate=V,b.pointLightShadows.needsUpdate=V,b.spotLights.needsUpdate=V,b.spotLightShadows.needsUpdate=V,b.rectAreaLights.needsUpdate=V,b.hemisphereLights.needsUpdate=V}function Xl(b){return b.isMeshLambertMaterial||b.isMeshToonMaterial||b.isMeshPhongMaterial||b.isMeshStandardMaterial||b.isShadowMaterial||b.isShaderMaterial&&b.lights===!0}this.getActiveCubeFace=function(){return J},this.getActiveMipmapLevel=function(){return G},this.getRenderTarget=function(){return W},this.setRenderTargetTextures=function(b,V,P){const D=De.get(b);D.__autoAllocateDepthBuffer=b.resolveDepthBuffer===!1,D.__autoAllocateDepthBuffer===!1&&(D.__useRenderToTexture=!1),De.get(b.texture).__webglTexture=V,De.get(b.depthTexture).__webglTexture=D.__autoAllocateDepthBuffer?void 0:P,D.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(b,V){const P=De.get(b);P.__webglFramebuffer=V,P.__useDefaultFramebuffer=V===void 0},this.setRenderTarget=function(b,V=0,P=0){W=b,J=V,G=P;let D=null,U=!1,me=!1;if(b){const se=De.get(b);if(se.__useDefaultFramebuffer!==void 0){le.bindFramebuffer(N.FRAMEBUFFER,se.__webglFramebuffer),j.copy(b.viewport),ge.copy(b.scissor),Ve=b.scissorTest,le.viewport(j),le.scissor(ge),le.setScissorTest(Ve),B=-1;return}else if(se.__webglFramebuffer===void 0)Ue.setupRenderTarget(b);else if(se.__hasExternalTextures)Ue.rebindTextures(b,De.get(b.texture).__webglTexture,De.get(b.depthTexture).__webglTexture);else if(b.depthBuffer){const Xe=b.depthTexture;if(se.__boundDepthTexture!==Xe){if(Xe!==null&&De.has(Xe)&&(b.width!==Xe.image.width||b.height!==Xe.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Ue.setupDepthRenderbuffer(b)}}const Se=b.texture;(Se.isData3DTexture||Se.isDataArrayTexture||Se.isCompressedArrayTexture)&&(me=!0);const Oe=De.get(b).__webglFramebuffer;b.isWebGLCubeRenderTarget?(Array.isArray(Oe[V])?D=Oe[V][P]:D=Oe[V],U=!0):b.samples>0&&Ue.useMultisampledRTT(b)===!1?D=De.get(b).__webglMultisampledFramebuffer:Array.isArray(Oe)?D=Oe[P]:D=Oe,j.copy(b.viewport),ge.copy(b.scissor),Ve=b.scissorTest}else j.copy(Z).multiplyScalar(pe).floor(),ge.copy(ve).multiplyScalar(pe).floor(),Ve=ae;if(P!==0&&(D=H),le.bindFramebuffer(N.FRAMEBUFFER,D)&&le.drawBuffers(b,D),le.viewport(j),le.scissor(ge),le.setScissorTest(Ve),U){const se=De.get(b.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_CUBE_MAP_POSITIVE_X+V,se.__webglTexture,P)}else if(me){const se=V;for(let Se=0;Se<b.textures.length;Se++){const Oe=De.get(b.textures[Se]);N.framebufferTextureLayer(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0+Se,Oe.__webglTexture,P,se)}}else if(b!==null&&P!==0){const se=De.get(b.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,se.__webglTexture,P)}B=-1};function Yl(b){const V=De.get(b);return(V.__readFormat!==b.format||V.__readType!==b.type)&&(V.__readFormat=b.format,V.__readType=b.type,V.__formatReadable=Fe.textureFormatReadable(b.format),V.__typeReadable=Fe.textureTypeReadable(b.type)),V}this.readRenderTargetPixels=function(b,V,P,D,U,me,_e,se=0){if(!(b&&b.isWebGLRenderTarget)){Mt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Se=De.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&_e!==void 0&&(Se=Se[_e],Array.isArray(Se)&&(Se=Se[0])),Se){le.bindFramebuffer(N.FRAMEBUFFER,Se);try{const Oe=b.textures[se],Xe=Oe.format,Ze=Oe.type;b.textures.length>1&&N.readBuffer(N.COLOR_ATTACHMENT0+se);const We=Yl(Oe);if(We.__formatReadable===!1){Mt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(We.__typeReadable===!1){Mt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}V>=0&&V<=b.width-D&&P>=0&&P<=b.height-U&&N.readPixels(V,P,D,U,Te.convert(Xe),Te.convert(Ze),me)}finally{const Oe=W!==null?De.get(W).__webglFramebuffer:null;le.bindFramebuffer(N.FRAMEBUFFER,Oe)}}},this.readRenderTargetPixelsAsync=async function(b,V,P,D,U,me,_e,se=0){if(!(b&&b.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Se=De.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&_e!==void 0&&(Se=Se[_e],Array.isArray(Se)&&(Se=Se[0])),Se)if(V>=0&&V<=b.width-D&&P>=0&&P<=b.height-U){le.bindFramebuffer(N.FRAMEBUFFER,Se);const Oe=b.textures[se],Xe=Oe.format,Ze=Oe.type;b.textures.length>1&&N.readBuffer(N.COLOR_ATTACHMENT0+se);const We=Yl(Oe);if(We.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(We.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const lt=N.createBuffer();N.bindBuffer(N.PIXEL_PACK_BUFFER,lt),N.bufferData(N.PIXEL_PACK_BUFFER,me.byteLength,N.STREAM_READ),N.readPixels(V,P,D,U,Te.convert(Xe),Te.convert(Ze),0),N.bindBuffer(N.PIXEL_PACK_BUFFER,null);const wt=W!==null?De.get(W).__webglFramebuffer:null;le.bindFramebuffer(N.FRAMEBUFFER,wt);const At=N.fenceSync(N.SYNC_GPU_COMMANDS_COMPLETE,0);return N.flush(),await Vw(N,At,4),N.bindBuffer(N.PIXEL_PACK_BUFFER,lt),N.getBufferSubData(N.PIXEL_PACK_BUFFER,0,me),N.bindBuffer(N.PIXEL_PACK_BUFFER,null),N.deleteBuffer(lt),N.deleteSync(At),me}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(b,V=null,P=0){const D=Math.pow(2,-P),U=Math.floor(b.image.width*D),me=Math.floor(b.image.height*D),_e=V!==null?V.x:0,se=V!==null?V.y:0;Ue.setTexture2D(b,0),N.copyTexSubImage2D(N.TEXTURE_2D,P,0,0,_e,se,U,me),le.unbindTexture()},this.copyTextureToTexture=function(b,V,P=null,D=null,U=0,me=0){let _e,se,Se,Oe,Xe,Ze,We,lt,wt;const At=b.isCompressedTexture?b.mipmaps[me]:b.image;if(P!==null)_e=P.max.x-P.min.x,se=P.max.y-P.min.y,Se=P.isBox3?P.max.z-P.min.z:1,Oe=P.min.x,Xe=P.min.y,Ze=P.isBox3?P.min.z:0;else{const _t=Math.pow(2,-U);_e=Math.floor(At.width*_t),se=Math.floor(At.height*_t),b.isDataArrayTexture?Se=At.depth:b.isData3DTexture?Se=Math.floor(At.depth*_t):Se=1,Oe=0,Xe=0,Ze=0}D!==null?(We=D.x,lt=D.y,wt=D.z):(We=0,lt=0,wt=0);const vt=Te.convert(V.format),xn=Te.convert(V.type);let $e;V.isData3DTexture?(Ue.setTexture3D(V,0),$e=N.TEXTURE_3D):V.isDataArrayTexture||V.isCompressedArrayTexture?(Ue.setTexture2DArray(V,0),$e=N.TEXTURE_2D_ARRAY):(Ue.setTexture2D(V,0),$e=N.TEXTURE_2D),le.activeTexture(N.TEXTURE0),le.pixelStorei(N.UNPACK_FLIP_Y_WEBGL,V.flipY),le.pixelStorei(N.UNPACK_PREMULTIPLY_ALPHA_WEBGL,V.premultiplyAlpha),le.pixelStorei(N.UNPACK_ALIGNMENT,V.unpackAlignment);const On=le.getParameter(N.UNPACK_ROW_LENGTH),Et=le.getParameter(N.UNPACK_IMAGE_HEIGHT),vs=le.getParameter(N.UNPACK_SKIP_PIXELS),yn=le.getParameter(N.UNPACK_SKIP_ROWS),ql=le.getParameter(N.UNPACK_SKIP_IMAGES);le.pixelStorei(N.UNPACK_ROW_LENGTH,At.width),le.pixelStorei(N.UNPACK_IMAGE_HEIGHT,At.height),le.pixelStorei(N.UNPACK_SKIP_PIXELS,Oe),le.pixelStorei(N.UNPACK_SKIP_ROWS,Xe),le.pixelStorei(N.UNPACK_SKIP_IMAGES,Ze);const Rr=b.isDataArrayTexture||b.isData3DTexture,_s=V.isDataArrayTexture||V.isData3DTexture;if(b.isDepthTexture){const _t=De.get(b),pn=De.get(V),Ni=De.get(_t.__renderTarget),Vt=De.get(pn.__renderTarget);le.bindFramebuffer(N.READ_FRAMEBUFFER,Ni.__webglFramebuffer),le.bindFramebuffer(N.DRAW_FRAMEBUFFER,Vt.__webglFramebuffer);for(let ln=0;ln<Se;ln++)Rr&&(N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,De.get(b).__webglTexture,U,Ze+ln),N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,De.get(V).__webglTexture,me,wt+ln)),N.blitFramebuffer(Oe,Xe,Oe+_e,Xe+se,We,lt,We+_e,lt+se,N.DEPTH_BUFFER_BIT,N.NEAREST);le.bindFramebuffer(N.READ_FRAMEBUFFER,null),le.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else if(U!==0||b.isRenderTargetTexture||De.has(b)){const _t=De.get(b),pn=De.get(V);le.bindFramebuffer(N.READ_FRAMEBUFFER,F),le.bindFramebuffer(N.DRAW_FRAMEBUFFER,q);for(let Ni=0;Ni<Se;Ni++)Rr?N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,_t.__webglTexture,U,Ze+Ni):N.framebufferTexture2D(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,_t.__webglTexture,U),_s?N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,pn.__webglTexture,me,wt+Ni):N.framebufferTexture2D(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,pn.__webglTexture,me),U!==0?N.blitFramebuffer(Oe,Xe,Oe+_e,Xe+se,We,lt,We+_e,lt+se,N.COLOR_BUFFER_BIT,N.NEAREST):_s?N.copyTexSubImage3D($e,me,We,lt,wt+Ni,Oe,Xe,_e,se):N.copyTexSubImage2D($e,me,We,lt,Oe,Xe,_e,se);le.bindFramebuffer(N.READ_FRAMEBUFFER,null),le.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else _s?b.isDataTexture||b.isData3DTexture?N.texSubImage3D($e,me,We,lt,wt,_e,se,Se,vt,xn,At.data):V.isCompressedArrayTexture?N.compressedTexSubImage3D($e,me,We,lt,wt,_e,se,Se,vt,At.data):N.texSubImage3D($e,me,We,lt,wt,_e,se,Se,vt,xn,At):b.isDataTexture?N.texSubImage2D(N.TEXTURE_2D,me,We,lt,_e,se,vt,xn,At.data):b.isCompressedTexture?N.compressedTexSubImage2D(N.TEXTURE_2D,me,We,lt,At.width,At.height,vt,At.data):N.texSubImage2D(N.TEXTURE_2D,me,We,lt,_e,se,vt,xn,At);le.pixelStorei(N.UNPACK_ROW_LENGTH,On),le.pixelStorei(N.UNPACK_IMAGE_HEIGHT,Et),le.pixelStorei(N.UNPACK_SKIP_PIXELS,vs),le.pixelStorei(N.UNPACK_SKIP_ROWS,yn),le.pixelStorei(N.UNPACK_SKIP_IMAGES,ql),me===0&&V.generateMipmaps===!0&&V.mipmapsAutoUpdate===!0&&N.generateMipmap($e),le.unbindTexture()},this.initRenderTarget=function(b){De.get(b).__webglFramebuffer===void 0&&Ue.setupRenderTarget(b)},this.initTexture=function(b){b.isCubeTexture?Ue.setTextureCube(b,0):b.isData3DTexture?Ue.setTexture3D(b,0):b.isDataArrayTexture||b.isCompressedArrayTexture?Ue.setTexture2DArray(b,0):Ue.setTexture2D(b,0),le.unbindTexture()},this.resetState=function(){J=0,G=0,W=null,le.reset(),z.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Vi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=mt._getDrawingBufferColorSpace(e),t.unpackColorSpace=mt._getUnpackColorSpace()}}const gu={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};class fa{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const iC=new c0(-1,1,1,-1,0,1);class rC extends Rt{constructor(){super(),this.setAttribute("position",new tt([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new tt([0,2,0,0,2,0],2))}}const sC=new rC;class h0{constructor(e){this._mesh=new Ke(sC,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,iC)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}}class Ty extends fa{constructor(e,t="tDiffuse"){super(),this.textureID=t,this.uniforms=null,this.material=null,e instanceof Rn?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=Nl.clone(e.uniforms),this.material=new Rn({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new h0(this.material)}render(e,t,i){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=i.texture),this._fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}class Xv extends fa{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,i){const r=e.getContext(),s=e.state;s.buffers.color.setMask(!1),s.buffers.depth.setMask(!1),s.buffers.color.setLocked(!0),s.buffers.depth.setLocked(!0);let o,a;this.inverse?(o=0,a=1):(o=1,a=0),s.buffers.stencil.setTest(!0),s.buffers.stencil.setOp(r.REPLACE,r.REPLACE,r.REPLACE),s.buffers.stencil.setFunc(r.ALWAYS,o,4294967295),s.buffers.stencil.setClear(a),s.buffers.stencil.setLocked(!0),e.setRenderTarget(i),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),s.buffers.color.setLocked(!1),s.buffers.depth.setLocked(!1),s.buffers.color.setMask(!0),s.buffers.depth.setMask(!0),s.buffers.stencil.setLocked(!1),s.buffers.stencil.setFunc(r.EQUAL,1,4294967295),s.buffers.stencil.setOp(r.KEEP,r.KEEP,r.KEEP),s.buffers.stencil.setLocked(!0)}}class oC extends fa{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}}class aC{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){const i=e.getSize(new Ce);this._width=i.width,this._height=i.height,t=new $n(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:qn}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new Ty(gu),this.copyPass.material.blending=Us,this.timer=new a2}swapBuffers(){const e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){const t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){this.timer.update(),e===void 0&&(e=this.timer.getDelta());const t=this.renderer.getRenderTarget();let i=!1;for(let r=0,s=this.passes.length;r<s;r++){const o=this.passes[r];if(o.enabled!==!1){if(o.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(r),o.render(this.renderer,this.writeBuffer,this.readBuffer,e,i),o.needsSwap){if(i){const a=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(a.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),l.setFunc(a.EQUAL,1,4294967295)}this.swapBuffers()}Xv!==void 0&&(o instanceof Xv?i=!0:o instanceof oC&&(i=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){const t=this.renderer.getSize(new Ce);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;const i=this._width*this._pixelRatio,r=this._height*this._pixelRatio;this.renderTarget1.setSize(i,r),this.renderTarget2.setSize(i,r);for(let s=0;s<this.passes.length;s++)this.passes[s].setSize(i,r)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}const Vc={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};class lC extends fa{constructor(){super(),this.isOutputPass=!0,this.uniforms=Nl.clone(Vc.uniforms),this.material=new uy({name:Vc.name,uniforms:this.uniforms,vertexShader:Vc.vertexShader,fragmentShader:Vc.fragmentShader}),this._fsQuad=new h0(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,i){this.uniforms.tDiffuse.value=i.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},mt.getTransfer(this._outputColorSpace)===bt&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===zm?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===Bm?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===Hm?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===xh?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===Vm?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===Wm?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===Gm&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}class cC extends fa{constructor(e,t,i=null,r=null,s=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=i,this.clearColor=r,this.clearAlpha=s,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new He}render(e,t,i){const r=e.autoClear;e.autoClear=!1;let s,o;this.overrideMaterial!==null&&(o=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(s=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:i),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(s),this.overrideMaterial!==null&&(this.scene.overrideMaterial=o),e.autoClear=r}}const uC={uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new He(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};class ra extends fa{constructor(e,t=1,i,r){super(),this.strength=t,this.radius=i,this.threshold=r,this.resolution=e!==void 0?new Ce(e.x,e.y):new Ce(256,256),this.clearColor=new He(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let s=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);this.renderTargetBright=new $n(s,o,{type:qn,depthBuffer:!1}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let u=0;u<this.nMips;u++){const h=new $n(s,o,{type:qn,depthBuffer:!1});h.texture.name="UnrealBloomPass.h"+u,h.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(h);const f=new $n(s,o,{type:qn,depthBuffer:!1});f.texture.name="UnrealBloomPass.v"+u,f.texture.generateMipmaps=!1,this.renderTargetsVertical.push(f),s=Math.round(s/2),o=Math.round(o/2)}const a=uC;this.highPassUniforms=Nl.clone(a.uniforms),this.highPassUniforms.luminosityThreshold.value=r,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new Rn({uniforms:this.highPassUniforms,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader}),this.separableBlurMaterials=[];const l=[6,10,14,18,22];s=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);for(let u=0;u<this.nMips;u++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(l[u])),this.separableBlurMaterials[u].uniforms.invSize.value=new Ce(1/s,1/o),s=Math.round(s/2),o=Math.round(o/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;const c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new R(1,1,1),new R(1,1,1),new R(1,1,1),new R(1,1,1),new R(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=Nl.clone(gu.uniforms),this.blendMaterial=new Rn({uniforms:this.copyUniforms,vertexShader:gu.vertexShader,fragmentShader:gu.fragmentShader,premultipliedAlpha:!0,blending:Jo,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new He,this._oldClearAlpha=1,this._basic=new ca,this._fsQuad=new h0(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,t){let i=Math.round(e/2),r=Math.round(t/2);this.renderTargetBright.setSize(i,r);for(let s=0;s<this.nMips;s++)this.renderTargetsHorizontal[s].setSize(i,r),this.renderTargetsVertical[s].setSize(i,r),this.separableBlurMaterials[s].uniforms.invSize.value=new Ce(1/i,1/r),i=Math.round(i/2),r=Math.round(r/2)}render(e,t,i,r,s){e.getClearColor(this._oldClearColor),this._oldClearAlpha=e.getClearAlpha();const o=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),s&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=i.texture,e.setRenderTarget(null),e.clear(),this._fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=i.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this._fsQuad.render(e);let a=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this._fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=a.texture,this.separableBlurMaterials[l].uniforms.direction.value=ra.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[l]),e.clear(),this._fsQuad.render(e),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=ra.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[l]),e.clear(),this._fsQuad.render(e),a=this.renderTargetsVertical[l];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this._fsQuad.render(e),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,s&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(i),this._fsQuad.render(e)),e.setClearColor(this._oldClearColor,this._oldClearAlpha),e.autoClear=o}_getSeparableBlurMaterial(e){const t=[],i=e/3;for(let o=0;o<e;o++)t.push(.39894*Math.exp(-.5*o*o/(i*i))/i);const r=[],s=[];for(let o=1;o<e;o+=2){const a=t[o],l=o+1<e?t[o+1]:0,c=a+l;r.push((o*a+(o+1)*l)/c),s.push(c)}return new Rn({defines:{KERNEL_PAIRS:r.length},uniforms:{colorTexture:{value:null},invSize:{value:new Ce(.5,.5)},direction:{value:new Ce(.5,.5)},centerWeight:{value:t[0]},gaussianOffsets:{value:r},gaussianWeights:{value:s}},vertexShader:`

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

				}`})}_getCompositeMaterial(e){return new Rn({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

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

				}`})}}ra.BlurDirectionX=new Ce(1,0);ra.BlurDirectionY=new Ce(0,1);function ar(n,e=!1){const t=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),r=new Set(Object.keys(n[0].morphAttributes)),s={},o={},a=n[0].morphTargetsRelative,l=new Rt;l.morphTargetsRelative=a;let c=0;for(let u=0;u<n.length;++u){const h=n[u];let f=0,p=0;if(t!==(h.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const g in h.attributes){if(!i.has(g))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+g+'" attribute exists among all geometries, or in none of them.'),null;s[g]===void 0&&(s[g]=[]),s[g].push(h.attributes[g]),f++}if(f!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(a!==h.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const g in h.morphAttributes){if(!r.has(g))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;if(h.morphAttributes[g].length!==n[0].morphAttributes[g].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have the same number of morph targets for the "'+g+'" morph attribute.'),null;o[g]===void 0&&(o[g]=[]),o[g].push(h.morphAttributes[g]),p++}if(p!==r.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of morph attributes."),null;if(e){let g;if(t)g=h.index.count;else if(h.attributes.position!==void 0)g=h.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,g,u),c+=g}}if(t){let u=0;const h=[];for(let f=0;f<n.length;++f){const p=n[f].index;for(let g=0;g<p.count;++g)h.push(p.getX(g)+u);u+=n[f].attributes.position.count}l.setIndex(h)}for(const u in s){const h=Yv(s[u]);if(!h)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;l.setAttribute(u,h)}for(const u in o){const h=o[u][0].length;if(h!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[u]=[];for(let f=0;f<h;++f){const p=[];for(let M=0;M<o[u].length;++M)p.push(o[u][M][f]);const g=Yv(p);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;l.morphAttributes[u].push(g)}}}return l}function Yv(n){let e,t,i,r=-1,s=0;for(let c=0;c<n.length;++c){const u=n[c];if(e===void 0&&(e=u.array.constructor),e!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=u.itemSize),t!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=u.normalized),i!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(r===-1&&(r=u.gpuType),r!==u.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;s+=u.count*t}const o=new e(s),a=new Lt(o,t,i);let l=0;for(let c=0;c<n.length;++c){const u=n[c];if(u.isInterleavedBufferAttribute){const h=l/t;for(let f=0,p=u.count;f<p;f++)for(let g=0;g<t;g++){const M=u.getComponent(f,g);a.setComponent(f+h,g,M)}}else o.set(u.array,l);l+=u.count*t}return r!==void 0&&(a.gpuType=r),a}function Zt(n){let e=n>>>0;return()=>{e=e+1831565813>>>0;let t=e;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}}const Ge=(n,e,t)=>Math.min(t,Math.max(e,n)),ze=(n,e,t)=>n+(e-n)*t,ct=(n,e,t)=>{const i=Ge((t-n)/(e-n),0,1);return i*i*(3-2*i)},je=(n,e)=>1-Math.exp(-n*e),qv={low:.42,medium:.72,high:1};class di{constructor(e,t,i,r){this.size=e;const s=new Float32Array(e*e),o=Zt(r);let a=.5,l=0,c=t;for(let f=0;f<i;f+=1){const p=new Float32Array(c*c);for(let M=0;M<p.length;M+=1)p[M]=o();const g=e/c;for(let M=0;M<e;M+=1){const v=Math.floor(M/g)%c,d=(v+1)%c;let m=M/g-Math.floor(M/g);m=m*m*(3-2*m);for(let _=0;_<e;_+=1){const x=Math.floor(_/g)%c,w=(x+1)%c;let E=_/g-Math.floor(_/g);E=E*E*(3-2*E);const y=p[v*c+x],S=p[v*c+w],C=p[d*c+x],A=p[d*c+w];s[M*e+_]+=a*(y+(S-y)*E+(C-y)*m+(y-S-C+A)*E*m)}}l+=a,a*=.5,c*=2}let u=1e9,h=-1e9;for(let f=0;f<s.length;f+=1)s[f]/=l,u=Math.min(u,s[f]),h=Math.max(h,s[f]);for(let f=0;f<s.length;f+=1)s[f]=(s[f]-u)/(h-u);this.data=s}at(e,t){const i=this.size,r=(e-Math.floor(e))*i,s=(t-Math.floor(t))*i,o=Math.floor(r)%i,a=Math.floor(s)%i,l=(o+1)%i,c=(a+1)%i,u=r-Math.floor(r),h=s-Math.floor(s),f=this.data,p=f[a*i+o],g=f[a*i+l],M=f[c*i+o],v=f[c*i+l];return p+(g-p)*u+(M-p)*h+(p-g-M+v)*u*h}}function ms(n,e,t,i){const r=n.canvas2d(e,e),s=r.getContext("2d");if(s){const a=s.createImageData(e,e),l=[0,0,0,255];for(let c=0;c<e;c+=1)for(let u=0;u<e;u+=1){l[3]=255,t(u,c,l);const h=(c*e+u)*4;for(let f=0;f<4;f+=1)a.data[h+f]=Ge(l[f],0,255)}s.putImageData(a,0,0)}const o=new s0(r);return o.wrapS=El,o.wrapT=El,o.colorSpace=i?Wn:vr,o.anisotropy=8,o}function f0(n,e,t,i){return ms(n,e,(r,s,o)=>{const a=t[s*e+(r+e-1)%e],l=t[s*e+(r+1)%e],c=t[(s+e-1)%e*e+r],u=t[(s+1)%e*e+r],h=(a-l)*i,f=(u-c)*i,p=Math.hypot(h,f,1);o[0]=h/p*127+128,o[1]=f/p*127+128,o[2]=1/p*127+128},!1)}function Ul(n,e){const i=new di(512,4,6,e),r=new di(512,48,3,e+1),s=new di(512,9,5,e+2),o=new Float32Array(512*512),a=new Float32Array(512*512);for(let c=0;c<o.length;c+=1){const u=Math.max(0,.2-r.data[c])*1.5;a[c]=Ge((s.data[c]-.66)*14,0,1)*(.55+r.data[c]*.6),o[c]=i.data[c]*1.6+r.data[c]*.22-u+a[c]*.16}return{map:ms(n,512,(c,u,h)=>{const f=u*512+c,p=142+i.data[f]*76+(r.data[f]-.5)*40-Math.max(0,.2-r.data[f])*170,g=a[f];h[0]=p*(1-g)+222*g,h[1]=p*.985*(1-g)+224*g,h[2]=p*.95*(1-g)+190*g},!0),normal:f0(n,512,o,5.5)}}function $v(n,e){const i=new di(512,6,6,e),r=new di(512,64,2,e+1),s=ms(n,512,(a,l,c)=>{const u=l*512+a,h=Ge((i.data[u]-.04)*3,0,1),f=.6+r.data[u]*.7;c[0]=(116*(1-h)+104*h)*f,c[1]=(96*(1-h)+136*h)*f,c[2]=(66*(1-h)+52*h)*f},!0),o=new Float32Array(512*512);for(let a=0;a<o.length;a+=1)o[a]=i.data[a]+r.data[a]*.6;return{map:s,normal:f0(n,512,o,4)}}function d0(n,e){const i=new di(256,8,5,e),r=new Float32Array(256*256);for(let o=0;o<256;o+=1)for(let a=0;a<256;a+=1)r[o*256+a]=Math.abs(Math.sin(a/256*Math.PI*12+i.at(a/256,o/256/3)*6))*.8+i.data[o*256+a]*.6;return{map:ms(n,256,(o,a,l)=>{const c=.35+r[a*256+o]*.62;l[0]=146*c,l[1]=122*c,l[2]=98*c},!0),normal:f0(n,256,r,3)}}function yt(n,e){const t=new di(128,16,3,e);return ms(n,128,(i,r,s)=>{const o=205+t.data[r*128+i]*50;s[0]=o,s[1]=o,s[2]=o},!0)}function hC(n,e){const t=new di(256,8,5,e),i=new di(256,40,2,e+5);return ms(n,256,(r,s,o)=>{const a=s*256+r;o[0]=t.data[a]*255,o[1]=i.data[a]*255,o[2]=0},!1)}function Ph(n,e){const t=new et({color:12574958,map:yt(n,e),roughness:.02,transparent:!0,envMapIntensity:1.7,depthWrite:!1});return t.onBeforeCompile=i=>{i.fragmentShader=i.fragmentShader.replace("#include <opaque_fragment>",`
      float rim = pow( 1.0 - abs( dot( normalize( vViewPosition ), normal ) ), 2.2 );
      float shine = max( max( reflectedLight.directSpecular.r, reflectedLight.indirectSpecular.r * 0.6 ), 0.0 );
      shine += pow( max( dot( normal, normalize( vec3( -0.35, 0.62, 0.7 ) ) ), 0.0 ), 46.0 ) * 1.1;
      outgoingLight = mix( diffuseColor.rgb * 0.55, vec3( 0.85, 0.95, 1.0 ), rim * 0.8 ) * ( 0.25 + 0.75 * clamp( reflectedLight.indirectDiffuse.g * 3.0 + reflectedLight.directDiffuse.g, 0.0, 1.0 ) ) + shine;
      diffuseColor.a = clamp( 0.3 + rim * 0.65 + shine, 0.0, 1.0 );
      #include <opaque_fragment>`)},t}function Lh(n){const e=ms(n,64,(t,i,r)=>{const s=Math.hypot(t-31.5,i-31.5)/31.5;r[0]=255,r[1]=255,r[2]=255,r[3]=Math.pow(Ge(1-s,0,1),1.8)*255},!0);return e.wrapS=hi,e.wrapT=hi,e}function fC(n){const e=ms(n,64,(t,i,r)=>{const s=Math.sin(Math.PI*(t+.5)/64),o=Math.pow(Math.sin(Math.PI*(i+.5)/64),1.3);r[0]=255,r[1]=255,r[2]=255,r[3]=s*s*o*(.94+.06*Math.sin(t*.35))*255},!0);return e.wrapS=hi,e.wrapT=hi,e}function dC(n,e){const i=n.canvas2d(256,256),r=i.getContext("2d"),s=Zt(e);if(r)for(let a=0;a<46;a+=1){const l=s()*Math.PI*2,c=Math.sqrt(s())*256*.38,u=.62+s()*.5;r.save(),r.translate(256/2+Math.cos(l)*c,256/2+Math.sin(l)*c),r.rotate(s()*Math.PI*2),r.fillStyle=`rgb(${Math.floor(104*u)}, ${Math.floor(138*u)}, ${Math.floor(52*u)})`,r.beginPath(),r.moveTo(0,-20),r.quadraticCurveTo(13,-4,0,20),r.quadraticCurveTo(-13,-4,0,-20),r.fill(),r.strokeStyle="rgba(210, 220, 140, 0.35)",r.beginPath(),r.moveTo(0,-18),r.lineTo(0,18),r.stroke(),r.restore()}const o=new s0(i);return o.colorSpace=Wn,o}function Ay(n){const e=n.canvas2d(128,512),t=e.getContext("2d");if(t){t.strokeStyle="rgb(112, 120, 52)",t.lineWidth=5,t.beginPath(),t.moveTo(64,512),t.lineTo(64,14),t.stroke();for(let r=0;r<27;r+=1){const s=r/27,o=480-s*462,a=58*Math.sin(Math.PI*Math.min(1,.16+(1-s)*.86))+4;for(const l of[-1,1]){const c=.8+r*7%5*.07;t.fillStyle=`rgb(${Math.floor(92*c)}, ${Math.floor(134*c)}, ${Math.floor(50*c)})`,t.beginPath(),t.moveTo(64,o+5),t.quadraticCurveTo(64+l*a*.55,o+4,64+l*a,o-15),t.quadraticCurveTo(64+l*a*.45,o-11,64,o-5),t.fill()}}}const i=new s0(e);return i.colorSpace=Wn,i}const Ft=26,Pn=22.4,Ys=12,Gn=.45,Gr=2.1,il=.05,Wc={x:-18.4,v:1.7},by=[{x:-5.4,v:3.5},{x:5,v:2.5},{x:16.6,v:3.4}];function rs(n){const e=Math.exp(-Math.pow((n-9.5)/2.7,2));return 6.5+.28*Math.sin(n*.4)+.18*Math.sin(n*1.1+1)-2.7*e}function Pi(n){return rs(n)-Gn+Gn*Math.PI/2+Gr-.25}function p0(n,e){return ct(-.3,Gn*1.9,e-(rs(n)-Gn))}const Bp=n=>.8*Math.sin(n*.11);function Ia(n,e,t,i){const r=rs(n),s=r-Gn,o=Gn*Math.PI/2,a=Bp(n),l=a-il*s-Gn;if(e<=s)t.set(n,e,a-il*e),i.set(0,il,1);else if(e<=s+o){const h=(e-s)/Gn;t.set(n,s+Gn*Math.sin(h),l+Gn*Math.cos(h)),i.set(0,Math.sin(h),Math.cos(h))}else if(e<=s+o+Gr)t.set(n,r,l-(e-s-o)),i.set(0,1,0);else if(e<=s+o*2+Gr){const h=(e-s-o-Gr)/Gn;t.set(n,s+Gn*Math.cos(h),l-Gr-Gn*Math.sin(h)),i.set(0,Math.cos(h),-Math.sin(h))}else t.set(n,Math.max(-.5,s-(e-s-o*2-Gr)),l-Gr-Gn),i.set(0,0,-1);const c=.088*Math.cos(n*.11),u=(rs(n+.05)-rs(n-.05))*10;i.x=-c*i.z-u*i.y,i.normalize()}function pC(n,e){const t=rs(n.x);if(Math.abs(n.x)>Ft||n.y>t+e)return!1;const i=Bp(n.x)-il*Math.max(0,n.y);return n.z<i+e&&n.z>Bp(n.x)-il*t-Gn*2-Gr-e}const Vr=.0625,nn=Math.round(Ft*2/Vr)+1,Qi=Math.round(Ys/Vr)+1,Kv=[[.6,.58,.54],[.52,.52,.52],[.66,.6,.5],[.56,.5,.44],[.47,.5,.52],[.7,.67,.6],[.58,.49,.41]];class mC{constructor(e){this.relief=new Float32Array(nn*Qi),this.soft=new Float32Array(nn*Qi),this.tint=new Float32Array(nn*Qi*3),this.p=new R,this.q=new R,this.m=new R,this.layStones(e)}layStones(e){const t=Zt(e),i=new di(256,6,4,e+1),r=new di(256,14,4,e+2),s=new di(256,5,5,e+3),o=[-.3];for(;o[o.length-1]<Ys+1;)o.push(o[o.length-1]+.62+t()*.62);const a=o.map(()=>{const u=[];let h=-Ft-1-t();for(;h<Ft+1;){const f=.75+t()*t()*2.3+t()*.35,p=Kv[Math.floor(t()*Kv.length)],g=.78+t()*.42;u.push({x0:h,x1:h+f,depth:t()*.24,tiltX:(t()-.5)*.24,tiltV:(t()-.5)*.3,split:f<1.25&&t()<.42?.35+t()*.3:0,r:p[0]*g,g:p[1]*g,b:p[2]*g}),h+=f}return u});for(let u=0;u<Qi;u+=1){const h=u*Vr;for(let f=0;f<nn;f+=1){const p=f*Vr-Ft,g=p+(i.at(p*.09,h*.09)-.5)*.7,M=h+(i.at(p*.07+.4,h*.07+.3)-.5)*.75;let v=0;for(;v<o.length-2&&o[v+1]<M;)v+=1;const d=a[v];let m=0,_=d.length-1;for(;m<_;){const ge=m+_+1>>1;d[ge].x0<=g?m=ge:_=ge-1}const x=d[m];let w=o[v],E=o[v+1],y=1,S=x.tiltV;if(x.split>0){const ge=ze(w,E,x.split);M<ge?E=ge:(w=ge,y=.86,S=-S)}const C=Math.min(g-x.x0,x.x1-g),A=Math.min(M-w,E-M),I=.2,O=C<I&&A<I?I-Math.hypot(I-C,I-A):Math.min(C,A),H=Ge((O-.015)/.19,0,1),F=Math.sqrt(1-(1-H)*(1-H)),q=r.at(p*.16,h*.16),J=x.depth+x.tiltX*((g-x.x0)/(x.x1-x.x0)-.5)+S*((M-w)/(E-w)-.5)+(q-.5)*.17;let G=ze(-.24,J,F),W=ze(.2,1,Math.pow(H,.7))*y*(.82+q*.36);for(const ge of by){const Ve=Math.pow(Math.abs((p-ge.x)/.95),3)+Math.pow(Math.abs((h-ge.v)/.72),3),X=1-ct(.55,1.15,Ve);G=ze(G,-.95+(q-.5)*.12,X),W=ze(W,.42,X)}const B=u*nn+f;this.relief[B]=G;const $=ct(.72,.8,s.at(p*.11,h*.11))*F*.8,j=ct(1.6,0,h)*.35;this.tint[B*3]=ze(x.r*W,.62,$)*(1-j),this.tint[B*3+1]=ze(x.g*W,.5,$)*(1-j*.85),this.tint[B*3+2]=ze(x.b*W,.16,$)*(1-j)}}const l=new Float32Array(nn*Qi),c=4;for(let u=0;u<Qi;u+=1)for(let h=0;h<nn;h+=1){let f=0;for(let p=-c;p<=c;p+=1)f+=this.relief[u*nn+Ge(h+p,0,nn-1)];l[u*nn+h]=f/(c*2+1)}for(let u=0;u<Qi;u+=1)for(let h=0;h<nn;h+=1){let f=0;for(let p=-c;p<=c;p+=1)f+=l[Ge(u+p,0,Qi-1)*nn+h];this.soft[u*nn+h]=f/(c*2+1)}}read(e,t,i){const r=Ge((t+Ft)/Vr,0,nn-1.001),s=Ge(i/Vr,0,Qi-1.001),o=Math.floor(r),a=Math.floor(s),l=r-o,c=s-a,u=a*nn+o;return ze(ze(e[u],e[u+1],l),ze(e[u+nn],e[u+nn+1],l),c)}stoneAt(e,t,i,r){this.sample(this.relief,.07,e,t,i,r)}restAt(e,t,i,r){this.sample(this.soft,.16,e,t,i,r)}sample(e,t,i,r,s,o){const{p:a,q:l,m:c}=this;Ia(i+t,r,a,c),a.addScaledVector(c,this.read(e,i+t,r)),Ia(i-t,r,l,c),l.addScaledVector(c,this.read(e,i-t,r));const u=a.x-l.x,h=a.y-l.y,f=a.z-l.z;Ia(i,r+t,a,c),a.addScaledVector(c,this.read(e,i,r+t)),Ia(i,r-t,l,c),l.addScaledVector(c,this.read(e,i,r-t));const p=a.x-l.x,g=a.y-l.y,M=a.z-l.z;o.set(h*M-f*g,f*p-u*M,u*g-h*p).normalize(),Ia(i,r,s,c),s.addScaledVector(c,this.read(e,i,r))}build(e,t){const i=new ft,r=e.quality==="low"?.13:.0867,s=[];for(let u=0;u<10.4;u+=r)s.push(u);for(let u=10.4;u<17;u+=.55)s.push(u);const o=8,a=Math.round(Ft*2/o/r),l=new R,c=new R;for(let u=0;u<o;u+=1){const h=(a+1)*s.length,f=new Float32Array(h*3),p=new Float32Array(h*3),g=new Float32Array(h*3),M=new Float32Array(h*2),v=new Float32Array(h*2),d=[];let m=0;for(let w=0;w<s.length;w+=1){const E=s[w];for(let y=0;y<=a;y+=1){const S=-Ft+(u+y/a)*Ft*2/o;this.stoneAt(S,E,l,c),f.set([l.x,l.y,l.z],m*3),p.set([c.x,c.y,c.z],m*3);const C=Ge(Math.round((S+Ft)/Vr),0,nn-1),I=(Ge(Math.round(E/Vr),0,Qi-1)*nn+C)*3;if(g.set([this.tint[I],this.tint[I+1],this.tint[I+2]],m*3),M.set([S/2.6,E/2.6],m*2),v.set([(S+Ft)/(Ft*2),E/Ys],m*2),w<s.length-1&&y<a){const O=m,H=m+1,F=m+a+1,q=F+1;d.push(O,H,q,O,q,F)}m+=1}}const _=new Rt;_.setAttribute("position",new Lt(f,3)),_.setAttribute("normal",new Lt(p,3)),_.setAttribute("color",new Lt(g,3)),_.setAttribute("uv",new Lt(M,2)),_.setAttribute("aField",new Lt(v,2)),_.setIndex(d);const x=new Ke(_,t);x.castShadow=!0,x.receiveShadow=!0,i.add(x)}return i}}const kt=416,Bn=96,_o=Ft*2/kt,xo=Ys/Bn,Fl=4,Cy=`
uniform vec4 uRings[ ${Fl} ];
float ringAt( vec2 at ) {
  vec2 here = at * vec2( ${(Ft*2).toFixed(1)}, ${Ys.toFixed(1)} ) - vec2( ${Ft.toFixed(1)}, 0.0 );
  float sum = 0.0;
  for ( int i = 0; i < ${Fl}; i ++ ) { float d = distance( here, uRings[ i ].xy ) - uRings[ i ].z; sum += exp( -d * d * 11.0 ) * uRings[ i ].w; }
  return min( sum, 1.4 );
}
`;class gC{constructor(e){this.u=e,this.each=[],this.next=0;for(let t=0;t<Fl;t+=1)this.each.push({reach:1,pace:1,power:0,far:0})}start(e,t,i,r){const s=this.next;this.next=(s+1)%Fl;const o=this.each[s];o.reach=i,o.pace=1.6+i*.9,o.power=r,o.far=.15,this.u.uRings.value[s].set(e,t,o.far,r)}clear(){this.each.forEach((e,t)=>{e.power=0,this.u.uRings.value[t].w=0})}update(e,t){this.each.forEach((i,r)=>{if(i.power<=0)return;i.far+=i.pace*e;const s=1-i.far/i.reach;s<=0&&(i.power=0);const o=this.u.uRings.value[r];o.z=i.far,o.w=Math.max(0,s)*i.power*(t?.35:1)})}}class vC{constructor(){this.cover=new Float32Array(kt*Bn),this.lush=new Float32Array(kt*Bn),this.fresh=new Float32Array(kt*Bn),this.stain=new Float32Array(kt*Bn),this.rough=new Float32Array(kt*Bn),this.room=new Uint8Array(kt*Bn),this.pixels=new Uint8Array(kt*Bn*4),this.waves=[],this.cells=1,this.covered=0,this.slow=0,this.upload=0,this.dirty=!0;const e=Zt(77);let t=0;for(let i=0;i<Bn;i+=1)for(let r=0;r<kt;r+=1){const s=(r+.5)*_o-Ft,o=(i+.5)*xo,a=Math.abs(s)<Pn+.6&&o<Pi(s)+.15;this.room[i*kt+r]=a?1:0,this.rough[i*kt+r]=.55+e()*.9,a&&(t+=1)}this.cells=t,this.texture=new n0(this.pixels,kt,Bn,Gi),this.texture.magFilter=Cn,this.texture.minFilter=Cn,this.texture.needsUpdate=!0}clear(){this.cover.fill(0),this.lush.fill(0),this.fresh.fill(0),this.waves.length=0,this.covered=0,this.dirty=!0}wetStreak(e,t){for(let i=0;i<Bn;i+=1){const r=(i+.5)*xo;if(r>t)break;const s=Math.sin(r*2.3+e)*.12+Math.sin(r*5.1+e*3)*.05,o=.2+(t-r)*.07;for(let a=0;a<kt;a+=1){const l=Math.abs((a+.5)*_o-Ft-e-s)/o;l<1.4&&(this.stain[i*kt+a]=Math.max(this.stain[i*kt+a],ct(1.4,.5,l)*ct(t+.05,t-.4,r)))}}this.dirty=!0}at(e,t,i){const r=Math.floor((t+Ft)/_o),s=Math.floor(i/xo);return r<0||s<0||r>=kt||s>=Bn?0:e[s*kt+r]}coverAt(e,t){return this.at(this.cover,e,t)}lushAt(e,t){return this.at(this.lush,e,t)}get share(){return this.covered/this.cells}grow(e,t,i,r,s){const o=Ge(Math.floor((e-i+Ft)/_o),0,kt-1),a=Ge(Math.ceil((e+i+Ft)/_o),0,kt-1),l=Ge(Math.floor((t-i)/xo),0,Bn-1),c=Ge(Math.ceil((t+i)/xo),0,Bn-1);for(let u=l;u<=c;u+=1)for(let h=o;h<=a;h+=1){const f=u*kt+h;if(this.room[f]===0)continue;const p=Math.hypot((h+.5)*_o-Ft-e,(u+.5)*xo-t)/i;if(p>=1)continue;const g=(1-p*p)*this.rough[f],M=this.cover[f],v=Math.min(1,M+r*g);M<.4&&v>=.4&&(this.covered+=1,this.fresh[f]=1),this.cover[f]=v,this.lush[f]=Math.min(1,this.lush[f]+s*g)}this.dirty=!0}wave(e,t,i,r){this.waves.push({x:e,v:t,reach:i,at:.3,pace:r})}update(e,t){for(let i=this.waves.length-1;i>=0;i-=1){const r=this.waves[i];r.at+=r.pace*e,this.grow(r.x,r.v,Math.min(r.at,r.reach),e*2.6,e*1.1),r.at>r.reach+r.pace*.7&&this.waves.splice(i,1)}if(this.slow+=e,this.slow>.25){const i=this.slow;this.slow=0;const{cover:r,fresh:s,lush:o,room:a,rough:l}=this;for(let c=1;c<Bn-1;c+=1)for(let u=1;u<kt-1;u+=1){const h=c*kt+u;if(a[h]===0)continue;if(s[h]>0&&(s[h]=Math.max(0,s[h]-i*.16),this.dirty=!0),r[h]>=1){t>0&&(o[h]=Math.min(1,o[h]+i*.012*t));continue}const f=Math.max(r[h-1],r[h+1],r[h-kt],r[h+kt],r[h]);if(f<.55)continue;const p=r[h];r[h]=Math.min(1,p+i*(.004+.075*t)*l[h]*f),p<.4&&r[h]>=.4&&(this.covered+=1,s[h]=1),this.dirty=!0}}this.upload+=e,this.dirty&&this.upload>.045&&this.send()}send(){this.upload=0,this.dirty=!1;const{pixels:e,cover:t,lush:i,stain:r,fresh:s}=this;for(let o=0;o<t.length;o+=1)e[o*4]=t[o]*255,e[o*4+1]=i[o]*255,e[o*4+2]=r[o]*255,e[o*4+3]=s[o]*255;this.texture.needsUpdate=!0}}const Ry=`
vec3 patchTone( vec2 at ) {
  float a = sin( at.x * 61.0 + 2.0 * sin( at.y * 9.0 ) ) * sin( at.y * 15.0 + at.x * 23.0 );
  return mix( vec3( 1.0 ), a > 0.0 ? vec3( 1.32, 1.08, 0.72 ) : vec3( 0.68, 0.94, 1.18 ), min( 1.0, abs( a ) * 1.25 ) );
}
`,Js=`float faceDirection = 1.0;
vec3 normal = normalize( vNormal );
vec3 nonPerturbedNormal = normal;`;function _C(n,e){const t=Ul(n,11),i=new et({map:t.map,normalMap:t.normal,normalScale:new Ce(.75,.75),vertexColors:!0,roughness:.93,metalness:0});return t.map.anisotropy=4,t.normal.anisotropy=4,i.onBeforeCompile=r=>{r.uniforms.uMoss=e.uMoss,r.uniforms.uGrain=e.uGrain,r.uniforms.uWet=e.uWet,r.uniforms.uRings=e.uRings,r.vertexShader=`attribute vec2 aField;
varying vec2 vField;
varying float vUp;
varying vec3 vAt;
varying vec3 vFace;
uniform sampler2D uMoss;
${r.vertexShader}`.replace("#include <begin_vertex>",`#include <begin_vertex>
      vField = aField;
      vUp = objectNormal.y;
      vAt = position;
      vFace = objectNormal;
      vec4 seat = texture2D( uMoss, aField );
      transformed += objectNormal * smoothstep( 0.25, 0.9, seat.r ) * ( 0.03 + 0.14 * seat.g );`),r.fragmentShader=`uniform mat3 normalMatrix;
varying vec2 vField;
varying float vUp;
varying vec3 vAt;
varying vec3 vFace;
uniform sampler2D uMoss;
uniform sampler2D uGrain;
uniform float uWet;
float mossK;
float wetK;
${Cy}${Ry}${r.fragmentShader}`.replace("#include <map_fragment>",`
      vec3 face = normalize( vFace );
      vec3 side = pow( abs( face ), vec3( 4.0 ) );
      side /= side.x + side.y + side.z;
      vec3 tp = vAt / 2.3;
      diffuseColor *= texture2D( map, tp.zy ) * side.x + texture2D( map, tp.xz ) * side.y + texture2D( map, tp.xy ) * side.z;`).replace("#include <normal_fragment_maps>",`
      vec3 sx = texture2D( normalMap, tp.zy ).xyz * 2.0 - 1.0;
      vec3 sy = texture2D( normalMap, tp.xz ).xyz * 2.0 - 1.0;
      vec3 sz = texture2D( normalMap, tp.xy ).xyz * 2.0 - 1.0;
      vec3 bend = vec3( 0.0, sx.y, sx.x ) * side.x + vec3( sy.x, 0.0, sy.y ) * side.y + vec3( sz.xy, 0.0 ) * side.z;
      vec3 fuzz = vec3( fine.r - 0.5, fine.g - 0.5, 0.0 ) * 1.5;
      normal = normalize( normalMatrix * ( face + mix( bend * normalScale.x * ( 1.0 - wetK * 0.4 ), fuzz, mossK ) ) );`).replace("#include <color_fragment>",`#include <color_fragment>
      vec4 field = texture2D( uMoss, vField );
      vec2 gr = texture2D( uGrain, vField * vec2( 18.0, 4.15 ) ).rg;
      vec2 fine = texture2D( uGrain, vField * vec2( 104.0, 24.0 ) ).rg;
      mossK = smoothstep( 0.34, 0.58, field.r * ( 0.5 + gr.r * 0.55 + gr.g * 0.45 ) );
      wetK = max( field.b, uWet * ( 0.35 + 0.65 * smoothstep( -0.1, 0.5, vUp + ( gr.r - 0.5 ) * 0.5 ) ) );
      diffuseColor.rgb *= mix( vec3( 1.0 ), vec3( 0.42, 0.44, 0.43 ), wetK );
      vec3 thin = mix( vec3( 0.075, 0.105, 0.022 ), vec3( 0.19, 0.25, 0.05 ), gr.g );
      vec3 deep = mix( vec3( 0.022, 0.05, 0.012 ), vec3( 0.10, 0.18, 0.035 ), gr.g );
      vec3 green = mix( thin, deep, smoothstep( 0.1, 0.6, field.g ) ) * ( 0.45 + fine.g * 1.1 ) * patchTone( vField ) + vec3( 0.09, 0.17, 0.02 ) * field.a * ( 0.4 + fine.r );
      float ring = ringAt( vField );
      diffuseColor.rgb = mix( diffuseColor.rgb * ( 1.0 + ring * 0.7 ), green + vec3( 0.14, 0.2, 0.03 ) * ring, mossK );`).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
roughnessFactor = mix( mix( roughnessFactor, 0.3, wetK * 0.85 ), 0.95, mossK );`)},i}function m0(n,e){const t=Zt(e),i=[];for(let r=0;r<n;r+=1){const s=r/n*Math.PI*2+t()*.7,o=r<n*.36?.08+t()*.3:.45+t()*.6,a=.115+t()*.085,l=.0085+t()*.004,c=[0,.42,1],u=[],h=[],f=[],p=[];for(const M of c){const v=Math.sin(o*(.5+M*.6))*a*M,d=Math.cos(o*(.5+M*.6))*a*M,m=M>0&&M<1?l:0;for(const _ of m>0?[-1,1]:[0])u.push(Math.cos(s)*v-Math.sin(s)*m*_,d,Math.sin(s)*v+Math.cos(s)*m*_),h.push(Math.cos(s)*.45,1,Math.sin(s)*.45),f.push(M,M,M),p.push(_*.5+.5,M)}const g=new Rt;g.setAttribute("position",new tt(u,3)),g.setAttribute("normal",new tt(h,3)),g.setAttribute("color",new tt(f,3)),g.setAttribute("uv",new tt(p,2)),g.setIndex([0,2,1,1,2,3]),i.push(g)}return ar(i)}function xC(n,e,t){const i=new ft,r=[],s=.158,o=m0(14,5),a=new et({map:yt(n,21),vertexColors:!0,roughness:.85,side:Bt});a.onBeforeCompile=m=>{m.uniforms.uMoss=t.uMoss,m.uniforms.uTime=t.uTime,m.uniforms.uWet=t.uWet,m.uniforms.uRings=t.uRings,m.vertexShader=`attribute vec3 aSeat;
varying vec3 vKind;
varying vec3 vTone;
varying float vTip;
uniform sampler2D uMoss;
uniform float uTime;
uniform float uWet;
${Cy}${Ry}${m.vertexShader}`.replace("#include <begin_vertex>",`#include <begin_vertex>
      vec4 seat = texture2D( uMoss, aSeat.xy );
      float ring = ringAt( aSeat.xy );
      float up = smoothstep( 0.36, 0.95, seat.r );
      vKind = vec3( seat.g, seat.a + ring * 0.9, aSeat.z );
      vTip = color.r;
      vTone = patchTone( aSeat.xy );
      transformed *= up * ( 0.62 + 0.6 * seat.g + 0.45 * aSeat.z ) * ( 1.0 + ring * 0.35 );
      float sway = sin( uTime * 1.4 + aSeat.x * 190.0 + aSeat.y * 40.0 ) * 0.09 + uWet * sin( uTime * 13.0 + aSeat.z * 60.0 ) * 0.06;
      transformed.x += transformed.y * sway;
      transformed.y += smoothstep( 0.25, 0.9, seat.r ) * ( 0.02 + 0.14 * seat.g ) - 0.012;
      if ( up < 0.01 ) transformed = vec3( 0.0, -0.2, 0.0 );`),m.fragmentShader=`varying vec3 vKind;
varying vec3 vTone;
varying float vTip;
uniform float uWet;
${m.fragmentShader}`.replace("#include <color_fragment>",`
      vec3 dry = mix( vec3( 0.045, 0.06, 0.014 ), vec3( 0.34, 0.40, 0.085 ), vTip );
      vec3 rich = mix( vec3( 0.01, 0.026, 0.006 ), mix( vec3( 0.125, 0.25, 0.04 ), vec3( 0.29, 0.40, 0.065 ), vKind.z ), vTip * vTip * 0.55 + vTip * 0.45 );
      diffuseColor.rgb *= mix( dry, rich, smoothstep( 0.05, 0.55, vKind.x ) ) * vTone + vec3( 0.20, 0.30, 0.03 ) * vKind.y * vTip;
      diffuseColor.rgb *= 1.0 - 0.2 * uWet;`).replace("#include <normal_fragment_begin>",Js).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
roughnessFactor = mix( roughnessFactor, 0.42, uWet );`)};const l=Zt(303),c=10,u=new R,h=new R,f=new R(0,1,0),p=new fn,g=new fn,M=new R(1,1,1),v=new ut,d=(Pn+.6)*2;for(let m=0;m<c;m+=1){const _=-d/2+m*d/c,x=[];for(let S=0;S<d/c;S+=s)for(let C=.1;C<Ys;C+=s){const A=_+S+l()*s,I=C+l()*s,O=l(),H=l()*6.28;I>Pi(A)+.15||(e.stoneAt(A,I,u,h),h.y+=.35,h.normalize(),g.setFromUnitVectors(f,h).multiply(p.setFromAxisAngle(f,H)),x.push({matrix:v.compose(u,g,M).clone(),seat:[(A+Ft)/(Ft*2),I/Ys,O]}))}for(let S=x.length-1;S>0;S-=1){const C=Math.floor(l()*(S+1)),A=x[S];x[S]=x[C],x[C]=A}const w=o.clone(),E=new Ku(new Float32Array(x.length*3),3);w.setAttribute("aSeat",E);const y=new sr(w,a,x.length);x.forEach((S,C)=>{y.setMatrixAt(C,S.matrix),E.setXYZ(C,S.seat[0],S.seat[1],S.seat[2])}),r.push({mesh:y,full:x.length}),y.computeBoundingSphere(),y.receiveShadow=!0,i.add(y)}return{group:i,thin(m){for(const _ of r)_.mesh.count=Math.floor(_.full*m)}}}function yC(n,e){return{uMoss:{value:e.texture},uGrain:{value:hC(n,51)},uTime:{value:0},uWet:{value:0},uRings:{value:Array.from({length:Fl},()=>new Ht)}}}const yo=900,Bf=[16777215,16773622,16169426,16769658,13219583,10471679];function MC(){const n=[];for(let i=0;i<5;i+=1){const r=new cs(.05,9);r.scale(.72,1,1),r.translate(0,.055,0);const s=r.attributes.position;for(let o=0;o<s.count;o+=1)s.setZ(o,s.getY(o)*s.getY(o)*2.6-Math.abs(s.getX(o))*.16);r.rotateX(-Math.PI/2),r.rotateY(i*Math.PI*2/5),n.push(r)}const e=ar(n),t=e.attributes.normal;for(let i=0;i<t.count;i+=1)t.setXYZ(i,e.attributes.position.getX(i)*4,1,e.attributes.position.getZ(i)*4);return e}class SC{constructor(e,t,i,r){this.wall=t,this.field=i,this.group=new ft,this.list=[],this.opens=new Ku(new Float32Array(yo),1),this.rand=Zt(1),this.normal=new R,this.point=new R,this.turn=new fn,this.spin=new fn,this.size=new R,this.up=new R(0,1,0),this.tint=new He,this.glow={value:0},this.opened=0;const s=`
      float bend = sin( uTime * 1.6 + instanceMatrix[3][0] * 2.1 + instanceMatrix[3][1] * 1.3 ) * 0.16;
      transformed.x += bend * transformed.y;`,o=new et({color:14473432,map:yt(e,61),roughness:.6,side:Bt});o.onBeforeCompile=h=>{h.uniforms.uTime=r.uTime,h.uniforms.uGlow=this.glow,h.vertexShader=`attribute float aOpen;
varying float vOpen;
uniform float uTime;
${h.vertexShader}`.replace("#include <begin_vertex>",`#include <begin_vertex>
      vOpen = aOpen;
      float far = length( transformed.xz );
      transformed.xz *= mix( 0.22, 1.0, aOpen );
      transformed.y += ( 1.0 - aOpen ) * far * 0.85 + 0.27;
      ${s}`),h.fragmentShader=`uniform float uGlow;
varying float vOpen;
${h.fragmentShader}`.replace("#include <normal_fragment_begin>",Js).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
totalEmissiveRadiance += diffuseColor.rgb * uGlow * vOpen;`)};const a=h=>{h.uniforms.uTime=r.uTime,h.vertexShader=`uniform float uTime;
${h.vertexShader}`.replace("#include <begin_vertex>",`#include <begin_vertex>
${s}`)},l=new et({color:15906354,map:yt(e,62),roughness:.7});l.onBeforeCompile=a;const c=new et({color:8231484,map:yt(e,63),roughness:.8});c.onBeforeCompile=a;const u=MC();u.setAttribute("aOpen",this.opens),this.heads=new sr(u,o,yo),this.middles=new sr(new Nn(.021,7,4).scale(1,.7,1).translate(0,.277,0),l,yo),this.stems=new sr(new ni(.005,.008,.27,4,3,!0).translate(0,.135,0),c,yo);for(const h of[this.heads,this.middles,this.stems])h.frustumCulled=!1,h.receiveShadow=!0,h.count=0,this.group.add(h);this.heads.castShadow=!0,this.heads.setColorAt(0,this.tint.set(16777215))}clear(e){this.list.length=0,this.opened=0,this.rand=Zt(e);for(const t of[this.heads,this.middles,this.stems])t.count=0}get buds(){return this.list.length-this.opened}get full(){return this.list.length>=yo}get total(){return this.list.length}place(e){return this.list.length>0?this.list[e%this.list.length].at:null}openNear(e,t,i){let r=0;for(const s of this.list)s.opening&&Math.hypot(s.x-e,s.v-t)<i&&(r+=1);return r}allNear(e,t,i){let r=0;for(const s of this.list)Math.hypot(s.x-e,s.v-t)<i&&(r+=1);return r}pick(e,t,i,r){const s=Math.floor(Math.random()*Math.max(1,this.list.length));for(let o=0;o<this.list.length;o+=1){const a=this.list[(s+o)%this.list.length];if(a.opening===e&&Math.hypot(a.x-t,a.v-i)<r)return a}return null}wake(e,t,i,r){let s=0;for(const o of this.list){if(s>=r)break;o.opening||Math.hypot(o.x-e,o.v-t)>i||(o.opening=!0,this.opened+=1,s+=1)}return s}bud(e,t,i,r){let s=0;for(let o=0;o<r*9&&s<r&&this.list.length<yo;o+=1){const a=this.rand()*Math.PI*2,l=Math.sqrt(this.rand())*i,c=e+Math.cos(a)*l,u=t+Math.sin(a)*l;if(this.field.coverAt(c,u)<.5||this.list.some(v=>Math.hypot(v.x-c,v.v-u)<.2))continue;this.wall.stoneAt(c,u,this.point,this.normal),this.normal.y+=.75,this.normal.normalize(),this.turn.setFromUnitVectors(this.up,this.normal).multiply(this.spin.setFromAxisAngle(this.up,this.rand()*6.28));const h=.85+this.rand()*.75,f=this.list.length,p={x:c,v:u,open:0,opening:!1,wait:this.rand()*1.4+s*.07,size:.001,matrix:new ut,at:this.point.clone().addScaledVector(this.normal,.32*h)};p.matrix.compose(this.point,this.turn,this.size.setScalar(h));const g=Math.sin(c*1.3)+Math.sin(u*2.1+c*.4),M=Math.floor(((g+2)/4*Bf.length+this.rand()*1.2)%Bf.length);this.heads.setColorAt(f,this.tint.set(Bf[M])),this.heads.instanceColor&&(this.heads.instanceColor.needsUpdate=!0),this.list.push(p),s+=1}return s}light(e){this.glow.value=e*.62}update(e,t,i){let r=0;const s=new ut,o=new R;this.list.forEach((a,l)=>{if(t&&!a.opening&&(a.wait-=e,a.wait<=0&&(a.opening=!0,this.opened+=1,r+=1,i(a.at))),a.size>.999&&(a.open>.999||!a.opening)&&l<this.heads.count)return;a.size+=(1-a.size)*je(3.2,e),1-a.size<.001&&(a.size=1),a.opening&&(a.open+=(1-a.open)*je(2.2,e),1-a.open<.001&&(a.open=1)),this.opens.setX(l,a.open);const u=a.size*(.62+.38*a.open);s.copy(a.matrix).scale(o.set(u,u,u)),this.heads.setMatrixAt(l,s),this.middles.setMatrixAt(l,s),this.stems.setMatrixAt(l,s),this.opens.needsUpdate=!0;for(const h of[this.heads,this.middles,this.stems])h.instanceMatrix.needsUpdate=!0});for(const a of[this.heads,this.middles,this.stems])a.count=this.list.length;return r}}const Fo=new di(128,5,4,900);function Mi(n,e){const t=e<0?-e-4:e-9,i=ct(0,60,t);return(Fo.at(n*.012,e*.012)-.42)*17*i+(Fo.at(n*.09,e*.09)-.5)*.3*ct(-4,6,t)-(e>0?0:.02)}function kr(n,e,t,i){const r=new sr(n,e,Math.max(1,t.length));return t.forEach((s,o)=>r.setMatrixAt(o,s)),r.count=t.length,r.computeBoundingSphere(),r.castShadow=i,r.receiveShadow=!0,r}function Hf(n,e,t,i=!0){n.onBeforeCompile=r=>{r.uniforms.uTime=e.uTime,r.vertexShader=`uniform float uTime;
${r.vertexShader}`.replace("#include <begin_vertex>",`#include <begin_vertex>
      float gust = sin( uTime * 1.3 + instanceMatrix[3][0] * 0.45 + instanceMatrix[3][2] * 0.3 ) + 0.4 * sin( uTime * 3.1 + instanceMatrix[3][0] );
      transformed.x += gust * ${t.toFixed(3)} * position.y;
      transformed.z += gust * ${(t*.5).toFixed(3)} * position.y;`),i&&(r.fragmentShader=r.fragmentShader.replace("#include <normal_fragment_begin>",Js))}}function Gf(n,e,t,i){const r=Zt(t),s=new ft,o=d0(n,t);o.map.repeat.set(2,5),o.normal.repeat.set(2,5);const a=new et({map:o.map,normalMap:o.normal,roughness:.95}),l=[],c=[],u=(x,w,E,y,S)=>{const C=x.clone().addScaledVector(w,E*.5).add(new R((r()-.5)*E*.2,0,(r()-.5)*E*.2)),A=x.clone().addScaledVector(w,E),I=new ua(new Rl([x,C,A]),7,1,8),O=I.attributes.position,H=new Rl([x,C,A]),F=new R,q=new R;for(let G=0;G<=7;G+=1){H.getPointAt(G/7,F);const W=y*ze(1,.6,G/7)*(S===0?1+.6*Math.pow(1-G/7,4):1);for(let B=0;B<=8;B+=1)q.fromBufferAttribute(O,G*9+B).sub(F).multiplyScalar(W).add(F),O.setXYZ(G*9+B,q.x,q.y,q.z)}if(l.push(I),S>=3){c.push(A);return}S===2&&c.push(A);const J=S===0?5:3;for(let G=0;G<J;G+=1){const W=G/J*Math.PI*2+r()*1.2,B=S===0?.75:.7,$=w.clone().multiplyScalar(.75).add(new R(Math.cos(W)*B,.18+r()*.25,Math.sin(W)*B)).normalize();u(A,$,E*(.52+r()*.2),y*.52,S+1)}};u(new R(0,-.3,0),new R(.05,1,.02).normalize(),i*.42,i*.042,0);const h=new Ke(ar(l),a);h.castShadow=!0,h.receiveShadow=!0,s.add(h);const f=new Ti(1,1),p=new R(0,i*.72,0),g=new et({map:dC(n,t+1),alphaTest:.4,side:Bt,roughness:.8});g.onBeforeCompile=x=>{x.uniforms.uTime=e.uTime,x.vertexShader=`uniform float uTime;
${x.vertexShader}`.replace("#include <beginnormal_vertex>",`vec3 objectNormal = normalize( inverse( mat3( instanceMatrix ) ) * normalize( instanceMatrix[3].xyz - vec3( ${p.x.toFixed(1)}, ${(p.y-i*.15).toFixed(1)}, ${p.z.toFixed(1)} ) ) );`).replace("#include <begin_vertex>",`#include <begin_vertex>
  transformed.x += sin( uTime * 1.6 + instanceMatrix[3][0] * 1.7 + instanceMatrix[3][1] ) * 0.05;`),x.fragmentShader=x.fragmentShader.replace("#include <normal_fragment_begin>",Js)};const M=[],v=new fn,d=new mi,m=new R,_=n.quality==="low"?5:9;for(const x of c)for(let w=0;w<_;w+=1){const E=new R(r()-.5,(r()-.5)*.7,r()-.5).multiplyScalar(i*.21).add(x);M.push(new ut().compose(E,v.setFromEuler(d.set(r()*6,r()*6,r()*6)),m.setScalar(i*(.085+r()*.06))))}return s.add(kr(f,g,M,!0)),s}function wC(n,e){const t=new ft,i=Zt(404),r=[],s=re=>(r.push({mesh:re,full:re.count}),re),o=new ut,a=new fn,l=new mi,c=new R,u=new R,h=(re,N,Ie,Ne,Fe,le,Qe,De=0)=>o.compose(c.set(re,N,Ie),a.setFromEuler(l.set(De,Ne,De*.4)),u.set(Fe,le,Qe)).clone(),f=$v(n,41);f.map.repeat.set(180,180),f.normal.repeat.set(180,180);const p=new Ti(2,2,110,110).rotateX(-Math.PI/2),g=p.attributes.position,M=new Float32Array(g.count*3);for(let re=0;re<g.count;re+=1){const N=Math.sign(g.getX(re))*Math.pow(Math.abs(g.getX(re)),2)*210,Ie=Math.sign(g.getZ(re))*Math.pow(Math.abs(g.getZ(re)),2)*210;g.setXYZ(re,N,Mi(N,Ie),Ie),p.attributes.uv.setXY(re,N/420,Ie/420);const Ne=Fo.at(N*.031+.3,Ie*.031),Fe=Ie>0?Ie-.8*Math.sin(N*.11)-.2:-Ie-3,le=Math.abs(N)>Ft+2?1:ze(.34,1,ct(-.2,1.9,Fe)),Qe=ct(1.8,.6,Math.abs(Ie-7.2-Math.sin(N*.2)*.5));M[re*3]=ze(ze(1,1.4,Ne),1.5,Qe)*le,M[re*3+1]=ze(ze(1.05,1.32,Ne),1.12,Qe)*le,M[re*3+2]=ze(ze(1,.98,Ne),1.05,Qe)*le}p.setAttribute("color",new Lt(M,3)),p.computeVertexNormals();const v=new Ke(p,new et({map:f.map,normalMap:f.normal,vertexColors:!0,roughness:.96}));v.receiveShadow=!0,t.add(v);const d=(re,N,Ie,Ne)=>{const Fe=new Ti(re,N,1,2).translate(0,N/2,0),le=Fe.attributes.position;for(let Ue=0;Ue<le.count;Ue+=1){const L=le.getY(Ue)/N;le.setXYZ(Ue,le.getX(Ue)*(1-L*.92),le.getY(Ue),L*L*Ne)}const Qe=Fe.attributes.normal;for(let Ue=0;Ue<Qe.count;Ue+=1)Qe.setXYZ(Ue,0,1,.25);const De=new Float32Array(le.count*3);for(let Ue=0;Ue<le.count;Ue+=1){const L=le.getY(Ue)/N;De.set([.28+L*.72,.34+L*.66,.2+L*.5],Ue*3)}return Fe.setAttribute("color",new Lt(De,3)),Fe.rotateY(Ie).translate(Math.cos(Ie*3)*.05,0,Math.sin(Ie*3)*.05)},m=ar([0,1,2,3,4,5].map(re=>d(.055,.32+re%3*.1,re*.9,.08+re%4*.05))),_=new et({color:10931288,map:yt(n,42),vertexColors:!0,roughness:.9,side:Bt});Hf(_,e,.09);const x=[],w=[];for(let re=0;re<5400;re+=1){const N=(i()*2-1)*34,Ie=.7+Math.pow(i(),.8)*15,Ne=ct(1.9,1.2,Math.abs(Ie-7.2-Math.sin(N*.2)*.5));if(i()<Ne*.96)continue;const Fe=Ie<1.5?.62:.8+i()*.5;x.push(h(N,Mi(N,Ie)-.02,Ie,i()*6.3,Fe,Fe*(.7+i()*.6),Fe))}for(let re=0;re<5600;re+=1){const N=(i()*2-1)*46,Ie=-4-Math.pow(i(),1.4)*42,Ne=1.3+i()*1.4;w.push(h(N,Mi(N,Ie)-.04,Ie,i()*6.3,Ne,Ne*(.9+i()*.9),Ne))}const E=(re,N,Ie)=>{for(let Ne=0;Ne<N;Ne+=1){const Fe=-Ie+Ne*Ie*2/N,le=re.filter(Qe=>Qe.elements[12]>=Fe&&Qe.elements[12]<Fe+Ie*2/N);le.length>0&&t.add(s(kr(m,_,le,!1)))}};E(x,7,34),E(w,5,46);const y=ar([0,1,2,3,4].map(re=>new cs(.07,6).scale(.6,1,1).translate(0,.07,0).rotateX(-1.2).rotateY(re*1.2566).translate(0,.95,0)));for(const[re,N]of[[16643818,520],[15245628,260],[12741262,260]]){const Ie=[];for(let Fe=0;Fe<N;Fe+=1){const le=(i()*2-1)*40,Qe=-4.5-Math.pow(i(),1.3)*34,De=le+Math.sin(Qe+le)*2,Ue=.9+i()*.7;Ie.push(h(De,Mi(De,Qe),Qe,i()*6,Ue,Ue,Ue,(i()-.5)*.3))}const Ne=new et({color:re,map:yt(n,43),roughness:.7,side:Bt});Hf(Ne,e,.06),t.add(s(kr(y,Ne,Ie,!1)))}const S=new Ti(.42,1.5,2,9).translate(0,.75,0),C=S.attributes.position;for(let re=0;re<C.count;re+=1){const N=C.getY(re)/1.5;C.setXYZ(re,C.getX(re),Math.sin(N*2.1)*.82,(1-Math.cos(N*2.1))*.68-Math.abs(C.getX(re))*.25)}for(let re=0;re<C.count;re+=1)S.attributes.normal.setXYZ(re,C.getX(re)*.6,1,.35);const A=new et({map:Ay(n),alphaTest:.42,side:Bt,roughness:.85});Hf(A,e,.05);const I=[],O=[[-22.8,1.5,1.15],[-20.7,1.35,.7],[-12.6,1.2,.62],[-4,1.35,.7],[.9,1.3,.55],[7,1.6,.78],[11.6,1.7,.6],[16.4,1.8,.7],[22.6,1.8,1.1],[24.4,2.2,1.2]];for(let re=0;re<16;re+=1)O.push([(i()*2-1)*30,10.5+i()*7,1+i()*.6]);for(let re=0;re<22;re+=1)O.push([(i()*2-1)*26,-4.6-i()*9,1+i()*.6]);for(const[re,N,Ie]of O)for(let Ne=0;Ne<11;Ne+=1)I.push(h(re,Mi(re,N)-.03,N,Ne/11*6.283+i()*.4,Ie,Ie*(.8+i()*.45),Ie));t.add(kr(S,A,I,!0));const H=Ul(n,44),F=new wh(.5,2),q=new et({color:10722960,map:H.map,normalMap:H.normal,roughness:.9}),J=[];for(let re=0;re<74;re+=1){const N=-34+re*.92+i()*.3;J.push(h(N,-.04,7.2+Math.sin(N*.2)*.5+(i()-.5)*1.3,i()*6,1+i()*.6,.18,.8+i()*.5))}for(let re=0;re<30;re+=1){const N=re%3===0?-1:1,Ie=.45+i()*.95;J.push(h(9.5+(i()-.5)*6.4,Ie*.12,N>0?1.2+i()*2.2:-4-i()*2.4,i()*6,Ie,Ie*.62,Ie*.8,i()*.5))}t.add(kr(F,q,J,!0));const G=new cs(1,48).rotateX(-Math.PI/2),W=G.attributes.position;for(let re=1;re<W.count;re+=1){const N=Math.atan2(W.getZ(re),W.getX(re)),Ie=1+Math.sin(N*3+1)*.16+Math.sin(N*5)*.08;W.setXYZ(re,W.getX(re)*Ie*2.6,0,W.getZ(re)*Ie*1.1)}const B=new et({color:2765110,map:yt(n,45),normalMap:f.normal,normalScale:new Ce(.05,.05),roughness:.05,metalness:.85});B.color.set(11122363);for(const[re,N,Ie]of[[-7,7.3,1],[6.5,6.6,.7],[17,7.8,1.2]]){const Ne=new Ke(G,B);Ne.position.set(re,.065,N),Ne.scale.setScalar(Ie),Ne.receiveShadow=!0,t.add(Ne)}const $=new Wi(2.3,7.6,3.5,6,14,6),j=$.attributes.position;for(let re=0;re<j.count;re+=1){const N=Fo.at(j.getX(re)*.31+j.getY(re)*.07,j.getZ(re)*.27+j.getY(re)*.13)-.5;j.setXYZ(re,j.getX(re)+N*.42,j.getY(re)+3.6,j.getZ(re)+N*.42)}$.computeVertexNormals();const ge=Ul(n,46);ge.map.repeat.set(1.4,3),ge.normal.repeat.set(1.4,3);const Ve=new et({color:9406586,map:ge.map,normalMap:ge.normal,roughness:.92}),X=new et({color:11051668,map:ge.map,normalMap:ge.normal,roughness:.9});for(const re of[-1,1]){const N=new Ke($,Ve);N.position.set(re*(Ft+.6),0,re*.35-1.5);const Ie=new Ke(new ni(1.1,2.1,.7,4,2).rotateY(Math.PI/4),X);Ie.position.set(N.position.x,7.75,N.position.z);for(const Ne of[N,Ie])Ne.castShadow=!0,Ne.receiveShadow=!0,t.add(Ne)}const te=Gf(n,e,7,15);te.position.set(-23,0,7.5);const Re=Gf(n,e,17,11);Re.position.set(25,0,-8);const Ee=Gf(n,e,23,13);Ee.position.set(-9,Mi(-9,-21),-21),t.add(te,Re,Ee);const pe=re=>{const N=new Th(1,re),Ie=N.attributes.position;for(let Fe=0;Fe<Ie.count;Fe+=1){const le=.78+Fo.at(Ie.getX(Fe)*.7+.3*Ie.getZ(Fe),Ie.getY(Fe)*.7+.2)*.42;Ie.setXYZ(Fe,Ie.getX(Fe)*le,Ie.getY(Fe)*le,Ie.getZ(Fe)*le)}N.computeVertexNormals();const Ne=N.attributes.normal;for(let Fe=0;Fe<Ne.count;Fe+=1){const le=Math.hypot(Ne.getX(Fe),Ne.getY(Fe)+.7,Ne.getZ(Fe))||1;Ne.setXYZ(Fe,Ne.getX(Fe)/le,(Ne.getY(Fe)+.7)/le,Ne.getZ(Fe)/le)}return N},ue=$v(n,47);ue.map.repeat.set(5,4),ue.normal.repeat.set(5,4);const fe=new et({color:11064424,map:ue.map,normalMap:ue.normal,normalScale:new Ce(2,2),roughness:.95}),Z=[],ve=(re,N,Ie,Ne,Fe,le)=>{for(let Qe=0;Qe<Fe;Qe+=1){const De=(Qe+i()*.6)/Fe,Ue=ze(re,Ie,De),L=ze(N,Ne,De),T=le*(.8+i()*.7);Z.push(h(Ue,Mi(Ue,L)+T*.35,L,i()*6,T,T*(.75+i()*.6),T));for(let K=0;K<3;K+=1){const he=T*(.35+i()*.3);Z.push(h(Ue+(i()-.5)*T*2,Mi(Ue,L)+T*(.7+i()*.5),L+(i()-.5)*T,i()*6,he,he,he))}}};ve(-62,-46,-6,-52,30,2.4),ve(4,-54,70,-44,34,2.4),ve(-90,-96,100,-104,44,4.6),ve(-60,30,60,34,34,3.4),ve(-52,26,-50,-40,18,3),ve(54,26,52,-40,18,3),t.add(kr(pe(n.quality==="low"?1:2),fe,Z.filter((re,N)=>N%4===0),!1),kr(pe(1),fe,Z.filter((re,N)=>N%4>0),!1));const ae=new ca({map:Lh(n),color:725510,transparent:!0,opacity:.62,depthWrite:!1}),xe=[];Z.forEach((re,N)=>{if(N%4===0){const Ie=re.elements[12],Ne=re.elements[14],Fe=3.2*Math.hypot(re.elements[0],re.elements[1],re.elements[2]);xe.push(h(Ie,Mi(Ie,Ne)+.12,Ne+.6,0,Fe,1,Fe))}});for(const[re,N,Ie]of[[21,-61,15],[-23,7.5,6],[25,-8,5],[-9,-21,6]])xe.push(h(re,Mi(re,N)+.05,N,0,Ie,1,Ie));for(const[re,N,Ie]of O)xe.push(h(re,Mi(re,N)+.035,N,0,Ie*2.6,1,Ie*2.2));const Je=kr(new Ti(1,1).rotateX(-Math.PI/2),ae,xe,!1);Je.renderOrder=1,t.add(Je);for(const[re,N,Ie,Ne]of[[150,26,8229992,1],[205,44,8558240,2]]){const Fe=new Ti(720,1,90,4),le=Fe.attributes.position;for(let De=0;De<le.count;De+=1){const Ue=le.getY(De)+.5,L=le.getX(De),T=N*(.35+.9*Fo.at(L*.0021+Ne*.37,Ne*.21));le.setXYZ(De,L,Ue*T-6,-re-Ue*34)}Fe.computeVertexNormals();const Qe=new Ke(Fe,new et({color:Ie,map:ue.map,roughness:1}));t.add(Qe)}const ot=new ft,nt=new et({color:15919314,map:H.map,normalMap:H.normal,roughness:.95}),it=new et({color:10255436,map:ue.map,normalMap:ue.normal,roughness:1}),Tt=new et({color:2762272,map:yt(n,48),emissive:16757850,emissiveIntensity:0,roughness:.3}),gt=new Ke(new Wi(9,4,5.4).translate(0,2,0),nt),It=new Ke(new ni(.1,4.1,3.4,4,1).rotateY(Math.PI/4).scale(1.75,1,1.08).translate(0,5.6,0),it),St=new Ke(new Wi(1,3,1).translate(3,6.4,0),nt);ot.add(gt,It,St);for(const re of[-2.6,.4,2.8])ot.add(new Ke(new Wi(1,1.2,.2).translate(re,2.2,2.75),Tt));return ot.position.set(21,Mi(21,-62)-.2,-62),ot.rotation.y=-.25,t.add(ot),{group:t,thin(re){for(const N of r)N.mesh.count=Math.floor(N.full*re)},update(re,N){Tt.emissiveIntensity=re*5,B.roughness=.05+N*.14,A.roughness=.85-N*.45}}}const Fr={drips:5,flowers:200,guests:3,shelters:2,green:60};class EC{constructor(){this.list=[{kind:"drip",label:`Drink at ${Fr.drips} drips`,short:"Drips",goal:Fr.drips,have:0,done:!1,unit:"",since:99},{kind:"flower",label:`Open ${Fr.flowers} flowers`,short:"Flowers",goal:Fr.flowers,have:0,done:!1,unit:"",since:99},{kind:"hollow",label:"Give a home to three guests",short:"Guests",goal:Fr.guests,have:0,done:!1,unit:"",since:99},{kind:"snail",label:"Shelter the snail twice",short:"Shelters",goal:Fr.shelters,have:0,done:!1,unit:"",since:99},{kind:"green",label:`Turn ${Fr.green}% of the wall green`,short:"Green",goal:Fr.green,have:0,done:!1,unit:"%",since:99}]}reset(){for(const e of this.list)e.have=0,e.done=!1,e.since=99}get met(){return this.list.filter(e=>e.done).length}update(e,t){let i=null;const r=[t.drips,t.flowers,t.guests,t.shelters,t.green];return this.list.forEach((s,o)=>{s.since+=e;const a=Math.min(s.goal,Math.floor(r[o])),l=s.goal>20?s.goal/5:1;Math.floor(a/l)>Math.floor(s.have/l)&&(s.since=0),s.have=Math.max(s.have,a),!s.done&&s.have>=s.goal&&(s.done=!0,s.since=0,i=s)}),i}}class TC{constructor(e){this.kit=e,this.queue=[],this.left=0}clear(){this.queue.length=0,this.left=0}say(e,t=5,i=!1){this.queue.some(r=>r.text===e)||(i?this.queue.unshift({text:e,long:t}):this.queue.push({text:e,long:t}),this.queue.length>3&&(this.queue.length=3),i&&(this.left=Math.min(this.left,1.2)))}update(e){if(this.left-=this.queue.length>0?e*1.35:e,this.left>0)return;const t=this.queue.shift();t&&(this.left=t.long,this.kit.hud.say(t.text,t.long))}}const Zv=n=>n==="touch"?{bloom:"Bloom",tend:"Tend",spores:"Spores"}:n==="gamepad"?{bloom:"right trigger",tend:"X",spores:"left trigger"}:{bloom:"F",tend:"E",spores:"G"},ws=[{done:n=>n.travelled>2.4,text:()=>"Creep over the stone",hint:"none",long:40},{done:n=>n.drips>0,text:()=>"Creep to the drip and drink",hint:"drip",long:60},{done:n=>n.raised>0,text:n=>`Hold ${n.tend} on moss to raise spores`,hint:"none",long:45},{done:n=>n.gathered>0,text:()=>"Creep over the stalks to gather",hint:"stalk",long:35},{done:n=>n.sown>0,text:n=>`Press ${n.spores} to send out a spore`,hint:"none",long:40},{done:n=>n.budded>0,text:n=>`Press ${n.bloom} to set buds for the rain`,hint:"none",long:40}];class AC{constructor(){this.lesson=0,this.spent=0,this.hint="none"}reset(){this.lesson=0,this.spent=0,this.hint="none"}get learning(){return this.lesson<ws.length}line(e,t,i){for(;this.lesson<ws.length&&(ws[this.lesson].done(t)||this.spent>ws[this.lesson].long);)this.lesson+=1,this.spent=0;if(t.snail==="wants")return this.hint="snail",`Shelter the snail: hold ${i.tend}`;if(this.lesson<ws.length)return this.spent+=e,this.hint=ws[this.lesson].hint,ws[this.lesson].text(i);if(this.hint="none",t.atHollow)return`Hold ${i.tend} here to line the hollow`;if(t.raining)return`Rain. Press ${i.bloom} and buds open at once`;if(t.snail==="close")return this.hint="snail","Creep to the snail and say hello";const r=s=>t.aims.some(o=>o.kind===s&&!o.done);return t.beeWants>0?(this.hint="hollow","Set buds by the hollow for the bee"):r("hollow")&&!t.toadWaits?(this.hint="hollow","Find a hollow and line it for a guest"):r("drip")?(this.hint="drip","Creep to a drip and drink"):t.snail==="unmet"?(this.hint="snail","Find the snail"):r("green")?t.held>0?`Press ${i.spores} to green more stone`:(this.hint="stalk",`Raise spores with ${i.tend} and spread the green`):r("flower")?`Set buds with ${i.bloom} where moss is bare`:r("snail")?"Keep the snail near until it needs you":r("hollow")?"The toad comes with the afternoon rain":t.hidden>0?`Every aim is met. ${t.hidden} old ${t.hidden===1?"thing":"things"} to find`:"Every aim is met. Wander until dusk"}}class bC{constructor(e,t){this.wall=t,this.group=new ft,this.at=new R,this.normal=new R(0,0,1),this.body=new ft,this.stalks=[],this.beads=[],this.light=new r2(14286746,0,5,1.6),this.aim=new R,this.spot=new R,this.turn=new fn,this.up=new R(0,1,0),this.leanX=0,this.leanV=0,this.swell=0,this.clock=0,this.spring=0,this.springing=0,this.flash=0;const i=Zt(8),r=new et({color:3363610,map:yt(e,4),roughness:.95}),s=new Ke(new Nn(.33,24,12,0,Math.PI*2,0,Math.PI/2),r);s.scale.y=.62,s.castShadow=!0,this.body.add(s);const o=new et({map:yt(e,5),vertexColors:!0,roughness:.7,side:Bt,emissive:5008400,emissiveIntensity:.3});this.leaf=o,o.onBeforeCompile=v=>{v.fragmentShader=v.fragmentShader.replace("#include <color_fragment>","diffuseColor.rgb *= mix( vec3( 0.05, 0.11, 0.015 ), vec3( 0.50, 0.74, 0.10 ), vColor.r );").replace("#include <normal_fragment_begin>",Js)};const a=170,l=new sr(m0(11,6),o,a),c=new ut,u=new R,h=new R;for(let v=0;v<a;v+=1){const d=1-v/a*.98,m=v*2.39996,_=Math.sqrt(1-d*d);u.set(Math.cos(m)*_,d,Math.sin(m)*_),this.spot.set(u.x*.33,u.y*.33*.62,u.z*.33),h.setScalar(.75+i()*.45),this.turn.setFromUnitVectors(this.up,u),l.setMatrixAt(v,c.compose(this.spot,this.turn,h))}l.castShadow=!0,l.receiveShadow=!0,this.body.add(l);const f=new et({color:11030572,map:yt(e,6),roughness:.6}),p=new et({color:13666874,map:yt(e,7),roughness:.45}),g=new ls(.026,.055,4,8);for(let v=0;v<9;v+=1){const d=new ft,m=v*2.4,_=.05+v/9*.17,x=.38+i()*.24,w=new Eh(new R,new R(0,x*.7,0),new R(Math.cos(m)*.1,x,Math.sin(m)*.1)),E=new Ke(new ua(w,6,.008,5),f);E.castShadow=!0;const y=new Ke(g,p);y.position.set(Math.cos(m)*.115,x+.02,Math.sin(m)*.115),y.rotation.set(Math.sin(m)*.7,0,-Math.cos(m)*.7),y.castShadow=!0,d.add(E,y),d.position.set(Math.cos(m)*_,.17,Math.sin(m)*_),this.stalks.push(d),this.body.add(d)}const M=Ph(e,9);for(let v=0;v<8;v+=1){const d=new Ke(new Nn(.06,14,10),M),m=v*2.4+.8,_=.12+v/8*.24;d.position.set(Math.cos(m)*_,.31-_*.42,Math.sin(m)*_),this.beads.push(d),this.body.add(d)}this.light.position.y=.9,this.group.add(this.body,this.light)}kick(e,t){this.springing+=e*6,this.flash=Math.max(this.flash,Math.abs(e)),this.light.color.set(t)}place(e,t){this.wall.restAt(e,t,this.at,this.normal),this.leanX=0,this.leanV=0,this.swell=0,this.spring=0,this.springing=0,this.flash=0}update(e,t,i){this.clock+=e,this.wall.restAt(t.x,t.v,this.spot,this.aim),this.at.lerp(this.spot,je(14,e)),this.normal.lerp(this.aim,je(6,e)).normalize(),this.group.position.copy(this.at).addScaledVector(this.normal,.05),this.turn.setFromUnitVectors(this.up,this.normal),this.group.quaternion.copy(this.turn),this.leanX=ze(this.leanX,Ge(t.vx*.2,-.5,.5),je(5,e)),this.leanV=ze(this.leanV,Ge(t.vv*.2,-.5,.5),je(5,e)),this.swell=ze(this.swell,t.tending,je(6,e)),this.springing+=(-this.spring*210-this.springing*13)*e,this.spring=Ge(this.spring+this.springing*e,-.3,.3),this.flash=Math.max(0,this.flash-e*1.9);const r=Math.hypot(t.vx,t.vv),o=(t.calm?0:Math.sin(this.clock*(1.6+r*2.2))*(.02+r*.018)+this.swell*Math.sin(this.clock*7)*.035)+this.spring*(t.calm?.3:1),a=(.92+t.water*.16+this.swell*.16)*(1+o);this.body.scale.set(a*1.12+Math.abs(this.leanX)*.22,(.95+t.water*.12+this.swell*.1)*(1-o)*1.12,a*1.12+Math.abs(this.leanV)*.22),this.stalks.forEach((l,c)=>{const u=t.calm?0:Math.sin(this.clock*1.9+c*1.7)*.06+t.rain*Math.sin(this.clock*11+c*2.3)*.05;l.rotation.z=this.leanX*1.1+u,l.rotation.x=this.leanV*1.1+u*.6}),this.beads.forEach((l,c)=>{const u=Ge(t.water*8-c,0,1),h=ze(l.scale.x,Math.max(.001,u*(.75+c%3*.2)),je(8,e));l.scale.setScalar(h),l.visible=h>.03}),this.leaf.emissiveIntensity=.3+i*.7,this.light.intensity=i*1.1+this.flash*this.flash*(t.calm?1.5:6)}}function Jt(n,e){const t=n.index?n.toNonIndexed():n,i=t.attributes.position,r=new Float32Array(i.count*3);for(let s=0;s<i.count;s+=1)r.set(e(i.getX(s),i.getY(s),i.getZ(s)),s*3);return t.setAttribute("color",new Lt(r,3)),t}function Qu(n,e,t,i,r,s,o,a,l,c,u){const h=Zt(n+Math.floor(u*1e3)),f=[],p=[],g=[],M=[];for(let d=0;d<n;d+=1){const m=1-(d+.5)/n*2,_=d*2.39996,x=Math.sqrt(1-m*m),w=[Math.cos(_)*x/l,m/c,Math.sin(_)*x/u],E=Math.hypot(w[0],w[1],w[2]),[y,S,C]=[w[0]/E,w[1]/E,w[2]/E],A=s+Math.cos(_)*x*l,I=o+m*c,O=a+Math.sin(_)*x*u,H=e*(.6+h()*.8),F=Math.cos(_*3)*t,q=Math.sin(_*3)*t,J=.72+h()*.6,G=r(A,I,O);f.push(A+S*F+C*q,I-y*F,O-y*q,A-S*F-C*q,I+y*F,O+y*q),f.push(A+y*H+(h()-.5)*H*.35,I+S*H+(h()-.5)*H*.35,O+(C-i)*H);for(let W=0;W<3;W+=1){p.push(y,S,C),g.push(W*.4,W===2?1:0);const B=J*(W===2?1.25:.7);M.push(G[0]*B,G[1]*B,G[2]*B)}}const v=new Rt;return v.setAttribute("position",new tt(f,3)),v.setAttribute("normal",new tt(p,3)),v.setAttribute("uv",new tt(g,2)),v.setAttribute("color",new tt(M,3)),v}const An=(n,e,t,i,r,s)=>new Nn(1,20,14).scale(i,r,s).translate(n,e,t);function g0(n,e,t,i){return new et({map:yt(n,e),bumpMap:yt(n,e+1),bumpScale:i,vertexColors:!0,roughness:t,side:Bt})}function Os(n,e){const t=new Ke(ar(n),e);return t.castShadow=!0,t.receiveShadow=!0,t}const vu=()=>[.035,.03,.028];class CC{constructor(e,t,i,r){this.home=t,this.seat=i,this.flowers=r,this.group=new ft,this.here=!1,this.wings=[],this.goal=new R,this.spot={x:0,v:0},this.wait=0,this.errand="home",this.shown=0;const s=(c,u,h)=>{const f=h+Math.sin(c*70+u*50)*.007;return f>-.1&&f<-.035?[.72,.36,.04]:f<-.17?[.8,.76,.66]:[.05,.04,.035]},o=(c,u,h)=>h+Math.sin(c*80)*.007>.06?[.72,.36,.04]:[.05,.04,.035],a=Os([Jt(An(0,0,-.07,.115,.11,.155),s),Jt(An(0,.015,.09,.095,.095,.085),o),Qu(1300,.017,.0042,.7,s,0,0,-.07,.115,.11,.155),Qu(900,.017,.0042,.4,o,0,.015,.09,.095,.095,.085),Jt(An(0,0,.185,.055,.055,.05),vu),...[-1,1].map(c=>Jt(new ni(.004,.006,.1,5).translate(0,.05,0).rotateX(.9).rotateZ(-c*.5).translate(c*.02,.03,.21),vu)),...[-1,1].flatMap(c=>[-.02,.04,.1].map(u=>Jt(new ni(.007,.004,.11,5).translate(0,-.055,0).rotateZ(c*.5).translate(c*.05,-.06,u),vu)))],g0(e,121,.95,2.4)),l=new et({color:15134450,map:yt(e,123),transparent:!0,opacity:.5,roughness:.2,side:Bt,depthWrite:!1});for(const c of[-1,1])for(const[u,h,f]of[[.2,.075,.06],[.14,.055,-.01]]){const p=new Ke(new cs(1,14).scale(u/2,h,1).translate(c*u/2,0,0).rotateX(-Math.PI/2).rotateY(c*.35),l);p.position.set(c*.03,.09,f),this.wings.push(p),this.group.add(p)}this.group.add(a),this.reset()}reset(){this.here=!1,this.shown=0,this.group.visible=!1,this.errand="home",this.wait=0}arrive(){this.here=!0,this.group.position.copy(this.seat).add(new R(6,3,5)),this.goal.copy(this.seat),this.errand="home",this.wait=1.2}settle(){this.here=!0,this.shown=1,this.group.position.copy(this.seat),this.wait=.3}get hum(){return this.here&&!this.resting?1:0}get resting(){return this.group.position.distanceTo(this.goal)<.06}update(e,t,i){if(this.shown=ze(this.shown,this.here?1:0,je(3,e)),this.group.visible=this.shown>.02,!this.group.visible)return;this.group.scale.setScalar(this.shown*1.65);const r=this.group.position,s=t.rain>.25||t.t>.93;if(this.resting&&(this.wait-=e,this.wait<=0&&!(s&&this.errand==="home"))){this.errand!=="home"&&i(this.spot.x,this.spot.v,r,this.errand==="bud");const l=this.flowers.pick(!1,t.x,t.v,6)??this.flowers.pick(!1,this.home.x,this.home.v,8),c=l?null:this.flowers.pick(!0,Math.random()<.6?t.x:this.home.x,Math.random()<.6?t.v:this.home.v,7),u=s?null:l??c;this.errand=u?l?"bud":"flower":"home",u?(this.goal.copy(u.at),this.goal.y+=.12,this.goal.z+=.06,this.spot.x=u.x,this.spot.v=u.v):this.goal.copy(this.seat),this.wait=u?.9:3}const o=r.distanceTo(this.goal);if(o>.05){const l=Math.min(2.6,o*2.2+.25),c=Math.min(1,l*e/o),u=this.goal.x-r.x,h=this.goal.z-r.z,f=Math.min(1,o)*(t.calm?.25:.8);r.x+=u*c+Math.sin(t.clock*4.3)*f*e,r.y+=(this.goal.y-r.y)*c+Math.sin(t.clock*6.1)*f*e,r.z+=h*c+ct(.4,2,o)*e*.9,o>.25&&(this.group.rotation.y=Py(this.group.rotation.y,Math.atan2(u,h+.001),je(6,e)))}const a=this.resting&&this.errand!=="bud";this.wings.forEach((l,c)=>{const u=c<2?-1:1;l.rotation.z=u*(a?-.15:.3+Math.sin(t.clock*(t.calm?24:58)+c)*.6)})}}function Py(n,e,t){let i=e-n;for(;i>Math.PI;)i-=Math.PI*2;for(;i<-Math.PI;)i+=Math.PI*2;return n+i*t}class RC{constructor(e,t,i,r,s){this.home=t,this.perch=i,this.wall=r,this.field=s,this.group=new ft,this.here=!1,this.wings=[],this.from=new R,this.to=new R,this.normal=new R,this.spot={x:0,v:0},this.state="home",this.age=0,this.long=1,this.songIn=3,this.singing=0,this.shown=0;const o=g0(e,131,.85,1.6),a=(c,u,h)=>{const f=Math.sin(h*70)*.06;return u>.02?[.2+f,.088+f*.5,.034+f*.2]:[.52,.36,.21]};this.body=Os([Jt(An(0,0,0,.17,.16,.2).rotateX(-.35),a),Qu(720,.03,.012,1.7,a,0,0,0,.168,.158,.198).rotateX(-.35),Jt(new Wi(.085,.24,.02,1,6,1).translate(0,.14,0).rotateX(-.45).translate(0,.07,-.17),(c,u)=>{const h=Math.sin(u*90)*.08;return[.19+h,.085+h*.5,.032+h*.2]}),...[-1,1].map(c=>Jt(new ni(.008,.008,.14,5).translate(c*.05,-.2,.02),()=>[.4,.2,.1]))],o);const l=(c,u,h)=>Math.abs(u-.04)<.018&&h>-.02?[.8,.66,.44]:u>0?[.19,.085,.032]:[.56,.4,.25];this.head=Os([Jt(An(0,0,0,.115,.11,.12),l),Qu(460,.017,.007,1.5,l,0,0,-.008,.113,.108,.114),Jt(new Cl(.02,.12,6).rotateX(Math.PI/2-.1).translate(0,0,.16),()=>[.07,.05,.03]),...[-1,1].map(c=>Jt(An(c*.092,.015,.055,.019,.019,.019),vu))],o);for(const c of[-1,1]){const u=Os([Jt(An(c*.02,-.02,-.07,.026,.085,.16),a)],o);u.position.set(c*.155,.04,.03),this.wings.push(u),this.body.add(u)}this.group.add(this.body,this.head),this.reset()}reset(){this.here=!1,this.shown=0,this.group.visible=!1,this.state="home",this.age=0}arrive(){this.here=!0,this.state="back",this.from.copy(this.perch).add(new R(7,4,7)),this.to.copy(this.perch),this.age=0,this.long=2.2,this.group.position.copy(this.from)}update(e,t,i,r){if(this.shown=ze(this.shown,this.here?1:0,je(4,e)),this.group.visible=this.shown>.02,!this.group.visible)return;this.group.scale.setScalar(this.shown*1.5),this.age+=e;const s=this.state==="out"||this.state==="back";if(s){const l=Ge(this.age/this.long,0,1),c=l*l*(3-2*l);this.group.position.lerpVectors(this.from,this.to,c);const u=Math.sin(Math.PI*l);this.group.position.y+=u*.7,this.group.position.z+=u*1.5;const h=this.to.x-this.from.x;this.group.rotation.y=Py(this.group.rotation.y,l>.85?Math.sign(h)*.5:Math.atan2(h,this.to.z-this.from.z+.4),je(8,e)),l>=1&&(this.age=0,this.state=this.state==="out"?"peck":"home")}else this.state==="peck"?this.age>1.1&&(i(this.spot.x,this.spot.v,this.group.position,this.normal),this.fly("back",this.perch)):(this.group.position.copy(this.perch),t.rain<.3&&t.t<.9&&this.age>9&&this.leave(t),this.songIn-=e,this.songIn<0&&t.rain<.3&&(this.songIn=7+Math.random()*6,this.singing=1.4,r()));this.singing=Math.max(0,this.singing-e);const o=s?0:this.state==="peck"?Math.max(0,Math.sin(this.age*11))*.06:Math.abs(Math.sin(t.clock*2.2))*.012;this.body.position.y=.24+o;const a=this.state==="peck"?Math.max(0,Math.sin(this.age*11))*.9:this.singing>0?-.55+Math.sin(this.singing*40)*.05:Math.sin(t.clock*.7)*.12;this.head.position.set(0,.42+o-Math.max(0,a)*.08,.13+Math.max(0,a)*.05),this.head.rotation.set(a,s?0:Math.sin(Math.floor(t.clock*1.3)*2.4)*.55,0),this.wings.forEach((l,c)=>{const u=c===0?-1:1;l.rotation.z=s?u*(.9+Math.sin(t.clock*(t.calm?18:42))*.9):0})}fly(e,t){this.state=e,this.age=0,this.from.copy(this.group.position),this.to.copy(t),this.long=.7+this.from.distanceTo(this.to)*.16}leave(e){let t=2;for(let i=0;i<24;i+=1){const r=Ge((i%3===0?e.x:this.home.x)+(Math.random()-.5)*15,-Pn+.6,Pn-.6),s=1+Math.random()*(Pi(r)-1.8);if(Math.hypot(r-this.home.x,s-this.home.v)<2)continue;const o=(this.field.coverAt(r,s)+this.field.coverAt(r+.8,s)+this.field.coverAt(r-.8,s)+this.field.coverAt(r,s+.8))/4;o<t&&(t=o,this.spot.x=r,this.spot.v=s)}this.wall.restAt(this.spot.x,this.spot.v,this.to,this.normal),this.fly("out",this.to.clone().addScaledVector(this.normal,.16))}}class PC{constructor(e,t,i,r){this.home=t,this.seat=i,this.wall=r,this.group=new ft,this.pool=new ft,this.here=!1,this.lids=[],this.spot=new R,this.normal=new R,this.coming=0,this.shown=0,this.croakIn=2,this.croaking=0;const s=g0(e,141,.62,3.2),o=(c,u,h)=>{const f=Math.sin(c*47)*Math.sin(h*41+u*23)>.42?.07:0;return u<-.05?[.44,.36,.17]:[.15+f,.115+f*.7,.035+f*.3]};this.body=Os([Jt(An(0,0,0,.26,.17,.27).rotateX(-.28),o),Jt(An(0,.085,.2,.19,.115,.15),o),...[-1,1].flatMap(c=>[Jt(An(c*.11,.19,.22,.06,.06,.06),o),Jt(An(c*.135,.195,.245,.042,.042,.042),(u,h)=>Math.abs(h-.195)<.012?[.02,.02,.02]:[.9,.42,.04]),Jt(An(c*.25,-.08,-.1,.09,.08,.17).rotateY(c*.25),o),Jt(An(c*.2,-.12,.17,.05,.09,.05),o),Jt(An(c*.23,-.17,.23,.07,.02,.07),o)])],s),this.throat=Os([Jt(An(0,0,0,.12,.075,.08),()=>[.6,.5,.26])],s),this.throat.position.set(0,.02,.27),this.body.add(this.throat);for(const c of[-1,1]){const u=Os([Jt(An(0,0,0,.047,.047,.047),o)],s);u.position.set(c*.133,.197,.246),this.lids.push(u),this.body.add(u)}this.group.add(this.body);const a=Ph(e,143),l=new Nn(1,16,10);for(let c=0;c<9;c+=1){const u=new Ke(l,a),h=.05+c*5%4*.022;u.position.set(i.x+(c-4)*.155,i.y-.06-c%3*.05,i.z+.26+c%2*.07),u.scale.set(h*1.3,h*.8,h),this.pool.add(u)}this.reset()}reset(){this.here=!1,this.shown=0,this.coming=0,this.group.visible=!1,this.pool.visible=!1}arrive(){this.here=!0,this.coming=0}get settled(){return this.here&&this.coming>=1}update(e,t,i){if(this.shown=ze(this.shown,this.here?1:0,je(3,e)),this.group.visible=this.shown>.02,!this.group.visible)return;this.group.scale.setScalar(this.shown*1.4),this.coming=Math.min(1,this.coming+e/4.5);const r=this.coming*6,s=Ge(r%1*1.8-.4,0,1),o=this.coming>=1?1:(Math.floor(r)+s)/6;if(this.coming<1){const h=ze(.25,this.home.v-.85,o);this.wall.restAt(this.home.x+(1-o)*2.4,h,this.spot,this.normal),this.spot.addScaledVector(this.normal,.24),this.spot.lerp(this.seat,ct(.8,1,o));const f=Math.sin(Math.PI*s);this.spot.y+=f*.35,this.spot.z+=f*.4,this.group.position.lerp(this.spot,this.coming<.02?1:je(22,e)),this.group.rotation.set(-.5*(1-o),-.35*(1-o),0)}else this.group.position.lerp(this.seat,je(8,e)),this.group.rotation.set(0,Math.sin(t.clock*.23)*.3,0);this.pool.visible=this.coming>=1,this.croakIn-=e;const a=t.rain>.2||t.t>.8;this.coming>=1&&this.croakIn<0&&(this.croakIn=(a?4:11)+Math.random()*5,this.croaking=.9,i()),this.croaking=Math.max(0,this.croaking-e);const l=this.croaking>0?1+Math.sin(this.croaking*14)*.25+.5:1+Math.sin(t.clock*6)*.05;this.throat.scale.setScalar(l);const c=Math.sin(t.clock*2.1)*.02;this.body.scale.set(1+c,1-c+s*(this.coming<1?.12:0),1);const u=Math.sin(t.clock*.9)>.985||Math.sin(t.clock*.61+2)>.99;for(const h of this.lids)h.scale.setScalar(u?1.08:.86)}}const LC=["bee","wren","toad"],Hp=5,Jv=3.4;class IC{constructor(e,t,i,r){this.flowers=r,this.group=new ft,this.list=[];const s=new R,o=new et({map:yt(e,151),vertexColors:!0,roughness:.8,side:Bt,emissive:2900488,emissiveIntensity:.4});o.onBeforeCompile=d=>{d.fragmentShader=d.fragmentShader.replace("#include <color_fragment>","diffuseColor.rgb *= mix( vec3( 0.05, 0.09, 0.015 ), vec3( 0.5, 0.66, 0.14 ), vColor.r );").replace("#include <normal_fragment_begin>",Js)};const a=d0(e,152),l=new et({color:16047264,map:a.map,normalMap:a.normal,roughness:.9}),c=m0(7,15),u=Zt(515),h=new ut,f=new fn,p=new R,g=new R,M=new R,v=new R(0,1,0);by.forEach((d,m)=>{const _=new R;t.stoneAt(d.x,d.v,_,s),_.y-=.34,_.z+=.6;const x=new ft;x.position.set(_.x,_.y-.14,_.z-.05);const w=[];for(let A=0;A<12;A+=1)f.setFromEuler(new mi(Math.PI/2+(u()-.5)*.34,(u()-.5)*.3,u()*6)),h.compose(g.set(0,-.09+A*.016,0),f,M.set(1.25,.85,1)),w.push(new Fs(.42+u()*.13,.009+u()*.008,5,34).applyMatrix4(h));const E=new Ke(ar(w),l);E.castShadow=!0,E.receiveShadow=!0,x.add(E);const y=74,S=new sr(c,o,y);for(let A=0;A<y;A+=1){const I=A/y*Math.PI*2+u()*.2,O=u();g.set(Math.cos(I)*(.5+O*.17)*1.22,-.12+(1-O)*.12,Math.sin(I)*(.5+O*.17)*.85),p.set(Math.cos(I)*(.35+O),1,Math.sin(I)*(.35+O)).normalize(),M.setScalar(.75+u()*.5),S.setMatrixAt(A,h.compose(g,f.setFromUnitVectors(v,p),M))}S.castShadow=!0,S.receiveShadow=!0,x.add(S),x.visible=!1,this.group.add(x);const C=new R(_.x,_.y+.95,_.z+.2);this.list.push({place:d,kind:LC[m],seat:_,sign:C,lined:0,taken:!1,waiting:0,nest:x,shown:0})}),this.bee=new CC(e,this.list[0].place,this.list[0].seat,r),this.wren=new RC(e,this.list[1].place,this.list[1].seat,t,i),this.toad=new PC(e,this.list[2].place,this.list[2].seat,t),this.group.add(this.bee.group,this.wren.group,this.toad.group,this.toad.pool)}reset(){for(const e of this.list)e.lined=0,e.taken=!1,e.waiting=0,e.shown=0,e.nest.visible=!1;this.bee.reset(),this.wren.reset(),this.toad.reset()}showcase(){this.reset();const e=this.list[0];e.lined=1,e.taken=!0,e.shown=1,this.bee.settle()}get lined(){return this.list.filter(e=>e.lined>=1).length}get guests(){return this.list.filter(e=>e.taken).length}get bare(){return this.list.filter(e=>e.lined<1).map(e=>e.place)}near(e,t,i){let r=null,s=i;for(const o of this.list){const a=Math.hypot(o.place.x-e,o.place.v-t);a<s&&(s=a,r=o)}return r}line(e,t){return e.lined>=1?!1:(e.lined=Math.min(1,e.lined+t),e.lined>=1)}get beeFlowers(){const e=this.list[0].place;return this.flowers.openNear(e.x,e.v,Jv)}get beeBuds(){const e=this.list[0];return e.lined<1||e.taken?0:Math.max(0,Hp-this.flowers.allNear(e.place.x,e.place.v,Jv))}ready(e,t){return e.lined<1||e.waiting<1.6?!1:e.kind==="bee"?this.beeFlowers>=Hp&&t.rain<.25:e.kind==="toad"?t.rain>.2&&t.t>.5||t.t>.8:!0}update(e,t,i){for(const r of this.list)r.lined>=1&&(r.waiting+=e),!r.taken&&this.ready(r,t)&&(r.taken=!0,r.kind==="bee"?this.bee.arrive():r.kind==="wren"?this.wren.arrive():this.toad.arrive(),i.arrived(r)),r.shown=ze(r.shown,r.lined,je(4,e)),r.nest.visible=r.shown>.02,r.nest.scale.set(.6+.4*r.shown,Math.max(.01,r.shown),.6+.4*r.shown);this.bee.update(e,t,(r,s,o,a)=>i.beeVisit(r,s,o,a)),this.wren.update(e,t,(r,s,o,a)=>i.wrenSow(r,s,o,a),()=>i.wrenSing(this.list[1].place.x)),this.toad.update(e,t,()=>i.toadCroak(this.list[2].place.x))}}const Vf=[{t:.375,line:"The sun climbs and the stone grows warm."},{t:.565,line:"Afternoon. Seed fluff drifts by, and the sky is filling with rain."},{t:.765,line:"The light turns gold. Swallows are hunting over the lane."},{t:.905,line:"Evening dew. The last buds open, and fireflies come to them."}];function NC(n){const e=Math.floor((6+n*15)*60/10)*10,t=e%60;return`${Math.floor(e/60)}:${t<10?"0":""}${t}`}class DC{constructor(e,t){this.group=new ft,this.mist=[],this.beams=[],this.across=new R,this.toward=new R,this.basis=new ut,this.seeds=[],this.birds=[],this.lizard=new ft,this.spots=[],this.spot=0,this.there=0,this.hideFor=0,this.run=0,this.fluffK=0,this.birdK=0;const i=Zt(616),r=Lh(e);this.mistMat=new Z1({map:r,color:16777215,transparent:!0,opacity:0,depthWrite:!1,fog:!1}),this.nearMat=this.mistMat.clone();for(let x=0;x<18;x+=1){const w=x%3<2,E=new dE(w?this.mistMat:this.nearMat);E.position.set(x/18*60-30+i()*4,w?.7+i()*.8:.35,w?-7-i()*14:1.8+i()*1.4),E.scale.set(15+i()*9,w?2.6+i()*1.8:1.5+i()*.6,1),this.mist.push(E),this.group.add(E)}this.beamMat=new ca({map:fC(e),color:16777215,transparent:!0,opacity:0,depthWrite:!1,fog:!1,side:Bt,blending:Jo});const s=new Ti(1,1);for(let x=0;x<12;x+=1){const w=new Ke(s,this.beamMat);w.position.set((x-5.5)*4.6+i()*2.4,4.4+i()*2,.9+i()*2.2),w.scale.set(1.1+i()*2,19,1),w.visible=!1,this.beams.push(w),this.group.add(w)}const o=e.quality==="low"?60:150,a=new Rt;this.fluffAt=new Lt(new Float32Array(o*3),3),a.setAttribute("position",this.fluffAt);for(let x=0;x<o;x+=1)this.seeds.push(i()*40,i()*8.5+.4,i()*11-3,i()*6.28);this.fluffMat=new Mh({map:r,color:16774879,size:.13,transparent:!0,opacity:0,depthWrite:!1}),this.fluff=new r0(a,this.fluffMat),this.fluff.frustumCulled=!1,this.group.add(this.fluff);const l=new l0;l.moveTo(0,.09),l.quadraticCurveTo(.4,.17,.85,-.2),l.quadraticCurveTo(.36,-.01,0,-.07);const c=new Ah(l,6).rotateX(-Math.PI/2),u=c.clone().scale(-1,1,1),h=ar([new ls(.06,.24,4,8).rotateX(Math.PI/2).toNonIndexed(),new Cl(.035,.42,4).rotateX(Math.PI/2+.05).rotateY(.2).translate(.05,0,.32).toNonIndexed(),new Cl(.035,.42,4).rotateX(Math.PI/2+.05).rotateY(-.2).translate(-.05,0,.32).toNonIndexed()]),f=new et({color:2568783,map:yt(e,161),roughness:.45,side:Bt});for(let x=0;x<7;x+=1){const w=new ft,E=new Ke(u,f),y=new Ke(c,f);w.add(new Ke(h,f),E,y),w.visible=!1,this.group.add(w),this.birds.push({body:w,left:E,right:y,phase:i()*6.28+x,wide:9+i()*9})}const p=new et({map:yt(e,162),bumpMap:yt(e,163),bumpScale:2,vertexColors:!0,roughness:.55}),g=x=>{const w=x.toNonIndexed(),E=w.attributes.position,y=new Float32Array(E.count*3);for(let S=0;S<E.count;S+=1){const C=Math.abs(Math.abs(E.getX(S))-.045)<.014&&E.getY(S)>.05,A=Math.sin(E.getZ(S)*60)*Math.sin(E.getX(S)*90+1)>.5?.6:1;C?y.set([.6,.52,.18],S*3):y.set([.2*A,.16*A,.05*A],S*3)}return w.setAttribute("color",new Lt(y,3)),w},M=[];for(const[x,w,E]of[[-1,.15,.6],[1,.15,-.6],[-1,-.12,-.5],[1,-.12,.5]])M.push(g(new ls(.017,.13,3,6).rotateZ(Math.PI/2-x*.35).translate(x*.1,.03,0).rotateY(E).translate(0,0,w)));const v=new Ke(ar([g(new Nn(1,14,10).scale(.075,.055,.24).translate(0,.06,0)),g(new Nn(1,12,10).scale(.056,.045,.1).translate(0,.09,.27)),...M]),p),d=new ni(.045,.004,.56,7,8).rotateX(Math.PI/2).translate(0,.05,-.28),m=d.attributes.position;for(let x=0;x<m.count;x+=1){const w=Ge(-m.getZ(x)/.56,0,1);m.setX(x,m.getX(x)+Math.sin(w*3.4)*.1*w),m.setY(x,m.getY(x)-w*.03)}this.tail=new Ke(g(d),p),this.tail.position.z=-.19,this.lizard.add(v,this.tail);for(const x of[v,this.tail])x.castShadow=!0,x.receiveShadow=!0;this.lizard.visible=!1,this.group.add(this.lizard);const _=new R;for(const x of[-12.5,-1.5,6.2,14.5]){const w=new R;t.restAt(x,rs(x)+.35,w,_),w.addScaledVector(_,.02),this.spots.push({at:w,turn:1.2+i()*.7})}}reset(){this.there=0,this.hideFor=0,this.run=0,this.spot=1,this.fluffK=0,this.birdK=0}update(e,t,i,r,s,o,a,l){const c=ct(.17,.02,i),u=ct(.9,1,i)*.55;this.mistMat.opacity=ze(this.mistMat.opacity,Math.max(c*.34,u*.4,s*(1-r)*.2),je(.6,e)),this.mistMat.color.copy(l.haze).multiplyScalar(1.15),this.nearMat.color.copy(this.mistMat.color),this.nearMat.opacity=this.mistMat.opacity*.42;const h=Math.max(ct(.26,.05,i),ct(.72,.82,i)*ct(.985,.92,i)),f=ct(.12,.42,l.direction.y);this.beamMat.opacity=ze(this.beamMat.opacity,h*f*l.clear*.13,je(.8,e)),this.beamMat.color.copy(l.sun);const p=this.beamMat.opacity>.004;if(this.across.crossVectors(l.direction,this.toward.set(0,.12,1)).normalize(),this.toward.crossVectors(this.across,l.direction).normalize(),this.basis.makeBasis(this.across,l.direction,this.toward),this.beams.forEach((m,_)=>{m.visible=p,p&&(m.quaternion.setFromRotationMatrix(this.basis),m.scale.x=(1.1+_*7%5*.42)*(1+(a?0:Math.sin(t*.23+_*2.1)*.22)))}),this.mist.forEach((m,_)=>{m.position.x+=e*(.12+_%3*.06),m.position.x>32&&(m.position.x=-32),m.visible=this.mistMat.opacity>.01}),this.fluffK=ze(this.fluffK,Math.max(ct(.45,.55,i)*ct(.8,.72,i),.32*ct(1,.92,i))*(1-r),je(.7,e)),this.fluff.visible=this.fluffK>.02,this.fluffMat.opacity=this.fluffK*.9,this.fluff.visible){for(let m=0;m<this.fluffAt.count;m+=1){const _=m*4;this.seeds[_]+=e*(.7+Math.sin(t*.4+this.seeds[_+3])*.35);const x=((this.seeds[_]-o.x)%40+60)%40-20+o.x;this.fluffAt.setXYZ(m,x,this.seeds[_+1]+Math.sin(t*.8+this.seeds[_+3])*.4,this.seeds[_+2]+Math.cos(t*.5+this.seeds[_+3])*.5)}this.fluffAt.needsUpdate=!0}this.birdK=ze(this.birdK,ct(.74,.79,i)*ct(.97,.92,i)*(r>.5?.3:1),je(.5,e)),this.birds.forEach((m,_)=>{if(m.body.visible=this.birdK>(_+.5)/this.birds.length,!m.body.visible)return;const x=t*(.34+_%3*.05)+m.phase,w=o.x+Math.sin(x)*m.wide,E=8.6+Math.sin(x*1.7+m.phase)*2.2+_%3,y=-11+Math.cos(x*1.31)*7,S=m.body.position,C=w-S.x,A=E-S.y,I=y-S.z,O=Math.hypot(C,I)||1;S.set(w,E,y),m.body.rotation.set(Ge(A/O,-.7,.7),Math.atan2(-C,-I),Math.cos(x)*.6,"YXZ");const H=Math.sin(t*9+m.phase)>-.2?Math.sin(t*19+m.phase)*.55:.12;m.left.rotation.z=-H,m.right.rotation.z=H});const g=i>.36&&i<.6&&r<.05;this.hideFor-=e;const v=this.spots[this.spot].at.distanceTo(o)<2.3;g&&v&&this.there>.5&&this.run<=0&&(this.run=.7,this.hideFor=6),this.run>0&&(this.run=Math.max(0,this.run-e));const d=g&&this.hideFor<0&&!v;if(this.there<.02&&this.run<=0){let m=99;this.spots.forEach((_,x)=>{const w=_.at.distanceTo(o);w>3&&w<m&&(m=w,this.spot=x)})}if(this.there=ze(this.there,d||this.run>0?1:0,je(this.run>0?9:3,e)),this.lizard.visible=this.there>.02,this.lizard.visible){const m=this.spots[this.spot],_=this.hideFor>0?.7-this.run:0;this.lizard.position.set(m.at.x+Math.sin(m.turn)*_*2.6,m.at.y+.02,m.at.z+Math.cos(m.turn)*_*2.6-_*1.5),this.lizard.rotation.y=m.turn+(_>0&&!a?Math.sin(t*34)*.16:0),this.lizard.scale.setScalar(1.5*this.there),this.tail.rotation.y=Math.sin(t*(_>0?30:.8))*(_>0?.3:.14)}}}function UC(n,e){const t=new ft,i=new et({color:13211711,map:yt(n,91),metalness:.85,roughness:.32}),r=Ul(n,92),s=new et({color:13088150,map:r.map,normalMap:r.normal,roughness:.7}),o=new et({color:3112878,map:yt(n,93),roughness:.08,envMapIntensity:2.4}),a=new et({color:10119732,map:yt(n,94),roughness:.45}),l=new et({color:7164980,map:r.map,normalMap:r.normal,roughness:.95}),c=new et({color:9329468,map:r.map,normalMap:r.normal,metalness:.5,roughness:.65}),u=new ft;for(let w=0;w<46;w+=1){const E=w/46,y=E*Math.PI*2*2.6,S=.36*Math.exp(-E*1.9),C=new Ke(new Nn(.115*Math.exp(-E*1.7),8,6),s);C.position.set(Math.cos(y)*S,.03,Math.sin(y)*S),C.scale.set(1.15,.8,.5),C.rotation.y=-y+Math.PI/2,u.add(C)}const h=new ft;h.add(new Ke(new ni(.2,.2,.04,28),i),new Ke(new Fs(.19,.03,8,28).rotateX(Math.PI/2),i));for(const[w,E]of[[.05,.05],[-.05,.05],[.05,-.05],[-.05,-.05]])h.add(new Ke(new ni(.02,.02,.05,8).translate(w,.003,E),l));h.rotation.x=.2;const f=new ft;f.add(new Ke(new Fs(.1,.075,14,26).rotateX(.9),o));const p=new ft,g=new Ke(new ls(.1,.09,6,14),a),M=new Ke(new Nn(.13,16,8,0,Math.PI*2,0,Math.PI/2),l);M.position.y=.05,p.add(g,M),p.rotation.set(1.2,0,.4);const v=new ft;v.add(new Ke(new Fs(.13,.03,8,22).rotateX(Math.PI/2),c),new Ke(new ni(.028,.028,.5,8).rotateZ(Math.PI/2).translate(.37,0,0),c));for(const w of[.5,.58])v.add(new Ke(new Wi(.045,.03,.13).translate(w,0,.07),c));const d=[],m=new R(0,1,0),_=new R,x=(w,E,y,S,C,A,I)=>{const O=new R;e.restAt(E,y,O,_);const H=new ft;H.add(w),H.position.copy(O).addScaledVector(_,S),H.quaternion.setFromUnitVectors(m,_),H.scale.setScalar(C),H.traverse(F=>{F.castShadow=!0,F.receiveShadow=!0}),t.add(H),d.push({place:{x:E,v:y},name:A,line:I,at:H.position,piece:H,found:!1,shine:0})};return x(u,-11.9,5,.02,1.15,"Ammonite","An ammonite, older than the hill the wall was cut from."),x(h,-4.4,Pi(-4.4)-.9,.1,1,"Brass button","A brass button, off the coat of whoever built this."),x(f,4.6,Pi(4.6)-1.2,.13,1.1,"Blue bead","A blue glass bead. A magpie must have left it here."),x(p,11.6,.95,.16,1.2,"Acorn","An acorn, tucked away and forgotten."),x(v,21.3,2.2,.08,1.15,"Old key","A rusted key. Its door is long gone."),{group:t,list:d}}class FC{constructor(e,t){this.flowers=t,this.group=new ft,this.each=[];const i=new l0;i.moveTo(0,-.02),i.bezierCurveTo(.05,.16,.2,.2,.19,.07),i.bezierCurveTo(.19,0,.1,0,.1,-.02),i.bezierCurveTo(.17,-.06,.12,-.18,.05,-.13),i.bezierCurveTo(.02,-.1,0,-.06,0,-.02);const r=new Ah(i,6).rotateX(-Math.PI/2),s=r.clone().scale(-1,1,1),o=Zt(66),a=new et({color:2826523,map:yt(e,95),roughness:.8});for(let l=0;l<6;l+=1){const c=new et({color:[16049824,15921384,8366556][l%3],map:yt(e,96),roughness:.7,side:Bt}),u=new ft,h=new Ke(s,c),f=new Ke(r,c);h.castShadow=!0,f.castShadow=!0,u.add(new Ke(new ls(.01,.12,3,6).rotateX(Math.PI/2),a),h,f);const p=new R((o()*2-1)*16,4+o()*4,2+o()*3);u.position.copy(p),this.group.add(u),this.each.push({body:u,left:h,right:f,goal:p.clone(),wait:o()*4,phase:o()*6,home:p,here:0})}}update(e,t,i,r){this.each.forEach((s,o)=>{const a=i>.5&&(o<2||this.flowers.opened>o*6)?1:0;if(s.here=ze(s.here,a,je(.8,e)),s.body.visible=s.here>.03,!s.body.visible)return;s.body.scale.setScalar(s.here),s.wait-=e;const l=s.body.position,c=l.distanceTo(s.goal);if(s.wait<0){s.wait=4+Math.random()*5;const p=this.flowers.opened>0&&Math.random()<.8?this.flowers.place(Math.floor(Math.random()*this.flowers.total)):null;p?s.goal.copy(p):s.goal.set(r.x+(Math.random()-.5)*9,Ge(r.y+(Math.random()-.3)*3,1,9),r.z+.8+Math.random()*2)}const u=c<.12,h=Math.min(1.7,c*1.4+.1);if(!u){const p=(s.goal.x-l.x)/c,g=(s.goal.y-l.y)/c,M=(s.goal.z-l.z)/c,v=Math.min(1,c)*.9;l.x+=(p*h+Math.sin(t*3.1+s.phase)*v)*e,l.y+=(g*h+Math.sin(t*5.3+s.phase*2)*v)*e,l.z+=(M*h+Math.cos(t*2.7+s.phase)*v*.6)*e,l.z=Math.max(l.z,l.y<6.8?.6-l.y*.04:-3),s.body.rotation.y=Math.atan2(-p,-M)}const f=u?.9+Math.sin(t*1.6+s.phase)*.5:Math.sin(t*21+s.phase)*1.05+.2;s.left.rotation.z=-f,s.right.rotation.z=f})}}class OC{constructor(e,t){this.flowers=t,this.seed=[];const i=e.quality==="low"?60:150,r=Zt(5);this.pos=new Lt(new Float32Array(i*3),3),this.col=new Lt(new Float32Array(i*3),3);for(let o=0;o<i;o+=1)this.seed.push((r()*2-1)*25,.5+r()*7.5,r()<.7?1.2+r()*6:-4-r()*12,r()*6.28);const s=new Rt;s.setAttribute("position",this.pos),s.setAttribute("color",this.col),this.points=new r0(s,new Mh({map:Lh(e),size:.22,vertexColors:!0,transparent:!0,depthWrite:!1,blending:Jo})),this.points.frustumCulled=!1}update(e,t){if(this.points.visible=t>.02,!!this.points.visible){for(let i=0;i<this.pos.count;i+=1){const r=this.seed[i*4],s=this.seed[i*4+1],o=this.seed[i*4+2],a=this.seed[i*4+3];let l=r+Math.sin(e*.31+a)*1.2,c=s+Math.sin(e*.47+a*2)*.6,u=o+Math.cos(e*.27+a)*.8;const h=i%3>0&&i*4<this.flowers.total?this.flowers.place(i*4):null;if(h){const p=ct(.1+i%7*.05,.55+i%7*.05,t);l=ze(l,h.x+Math.sin(e*.7+a)*.16,p),c=ze(c,h.y+.14+Math.sin(e*.9+a*2)*.09,p),u=ze(u,h.z+.14+Math.cos(e*.6+a)*.1,p)}this.pos.setXYZ(i,l,c,u);const f=Math.pow(Math.max(0,Math.sin(e*.9+a*3)),2)*t*1.7;this.col.setXYZ(i,f,f*.92,f*.36)}this.pos.needsUpdate=!0,this.col.needsUpdate=!0}}}const Or=new R,kC=[[0,0],[0,46],[46,0],[-46,0],[0,-46],[92,0],[-92,0]];function Wf(n){var e;(e=n.getContext("2d"))==null||e.clearRect(0,0,n.width,n.height)}const Ly="'Rubik', ui-sans-serif, system-ui, sans-serif",sa="#d8f08a",zC="rgba(236, 240, 220, 0.9)",ju="rgba(14, 24, 12, 0.72)",Gp=12;function Qv(n,e,t,i,r,s){n.beginPath(),n.moveTo(e+s,t),n.arcTo(e+i,t,e+i,t+r,s),n.arcTo(e+i,t+r,e,t+r,s),n.arcTo(e,t+r,e,t,s),n.arcTo(e,t,e+i,t,s),n.closePath(),n.fill()}const jv=n=>n.unit==="%"?`${n.have}%`:`${n.have} of ${n.goal}`;function e_(n,e,t,i,r,s){const o=Ge(1-e.since/1.4,0,1),a=r*(1+(s?0:Math.sin(o*Math.PI)*.22));if(n.fillStyle=e.done?sa:ju,n.beginPath(),n.arc(t,i,a,0,7),n.fill(),n.lineWidth=2,n.strokeStyle="rgba(236, 240, 220, 0.35)",n.beginPath(),n.arc(t,i,a,0,7),n.stroke(),e.done){n.strokeStyle="#1d2a12",n.lineWidth=2.4,n.lineCap="round",n.lineJoin="round",n.beginPath(),n.moveTo(t-r*.42,i+r*.04),n.lineTo(t-r*.08,i+r*.38),n.lineTo(t+r*.46,i-r*.32),n.stroke(),o>0&&!s&&(n.strokeStyle=`rgba(216, 240, 138, ${o.toFixed(2)})`,n.lineWidth=2,n.beginPath(),n.arc(t,i,r+(1-o)*22,0,7),n.stroke());return}e.have>0&&(n.strokeStyle=sa,n.lineCap="butt",n.beginPath(),n.arc(t,i,a,-Math.PI/2,-Math.PI/2+e.have/e.goal*Math.PI*2),n.stroke()),n.save(),n.translate(t,i),n.scale(a/17,a/17),Ny(n,e.kind),n.restore()}function Iy(n,e){n.font=`500 14px ${Ly}`;let t=0,i=0;for(const r of e)t=Math.max(t,n.measureText(r.label).width),i=Math.max(i,n.measureText(r.unit==="%"?"100%":`${r.goal} of ${r.goal}`).width);return Math.ceil(Gp+30+t+16+i+Gp)}function BC(n,e,t,i){const{free:r,shape:s}=e;if(n.textBaseline="middle",s==="wide"){const f=Gp,p=Iy(n,t.aims),g=28*t.aims.length+f*2-6,M=e.width-e.inset.right-20-p,v=Math.max(e.inset.top+16,e.pause?e.pause.bottom+12:0);return n.fillStyle=ju,Qv(n,M,v,p,g,14),t.aims.forEach((d,m)=>{const _=v+f-3+28*(m+.5);e_(n,d,M+f+10,_,10,t.calm),n.fillStyle=d.done?sa:"#f4f1e2",n.textAlign="left",n.fillText(d.label,M+f+30,_+1),n.textAlign="right",n.fillText(jv(d),M+p-f,_+1)}),{bottom:v+g,left:M}}const o=32,a=i+18,l=(r.left+r.right)/2;t.aims.forEach((h,f)=>e_(n,h,l+(f-2)*o,a,12,t.calm));let c=null;for(const h of t.aims)h.since<4&&(!c||h.since<c.since)&&(c=h);let u=a+16;if(c){n.font=`500 13px ${Ly}`;const h=c.done?`${c.label}: done`:`${c.short}: ${jv(c)}`,f=n.measureText(h).width+20;n.fillStyle=ju,Qv(n,l-f/2,u+4,f,24,12),n.fillStyle=c.done?sa:"#f4f1e2",n.textAlign="center",n.fillText(h,l,u+17),u+=28}return{bottom:u,left:r.right}}function HC(n,e,t){const{free:i,shape:r}=e,s=r==="wide",o=s?Math.min(260,e.width*.24):Math.min(200,(i.right-i.left)*.5),a=s?Math.min(e.width/2,e.width-e.inset.right-20-Iy(n,t.aims)-24-o/2):(i.left+i.right)/2,l=s?20:11;let c=(s?e.inset.top+18:i.top+10)+l+6;const u=e.objective;s&&u&&u.right>a-o/2-16&&(c=Math.max(c,u.bottom+14+l));const h=M=>[a-o/2+M*o,c-Math.sin(Math.PI*M)*l],f=(M,v,d,m)=>{n.strokeStyle=d,n.lineWidth=m,n.beginPath();for(let _=0;_<=24;_+=1){const[x,w]=h(M+(v-M)*_/24);_===0?n.moveTo(x,w):n.lineTo(x,w)}n.stroke()};n.lineCap="round",f(0,1,"rgba(12, 20, 10, 0.45)",6),f(0,1,"rgba(244, 240, 220, 0.55)",2);for(const M of t.showers)f(M.from,M.to,"rgba(150, 205, 240, 0.95)",4);t.t>.004&&f(0,t.t,"rgba(255, 224, 150, 0.95)",2);const[p,g]=h(Ge(t.t,0,1));return n.fillStyle="rgba(12, 20, 10, 0.55)",n.beginPath(),n.arc(p,g,8.5,0,7),n.fill(),n.fillStyle=t.t>.9?"#ffb27a":"#ffe39a",n.beginPath(),n.arc(p,g,6,0,7),n.fill(),c+10}function Ny(n,e){if(n.lineWidth=2,n.lineCap="round",n.lineJoin="round",e==="drip")n.fillStyle="#a9dcf5",n.beginPath(),n.moveTo(0,-9),n.bezierCurveTo(2,-4,6,-1,6,3),n.arc(0,3,6,0,Math.PI),n.bezierCurveTo(-6,-1,-2,-4,0,-9),n.fill();else if(e==="snail"){n.strokeStyle="#f0c98c",n.beginPath();for(let t=0;t<=30;t+=1){const i=t*.36,r=6.5*(1-t/34),s=-1+Math.cos(i)*r,o=-1+Math.sin(i)*r;t===0?n.moveTo(s,o):n.lineTo(s,o)}n.moveTo(-8,7),n.lineTo(7,7),n.lineTo(9,2),n.stroke()}else if(e==="hollow")n.strokeStyle="#e8d6a6",n.beginPath(),n.moveTo(-8,7),n.lineTo(-8,0),n.arc(0,0,8,Math.PI,0),n.lineTo(8,7),n.stroke(),n.fillStyle="#c3dc6e",n.beginPath(),n.arc(0,2,5.4,0,Math.PI),n.fill();else if(e==="stalk")n.strokeStyle="#d98a52",n.beginPath(),n.moveTo(-1,8),n.quadraticCurveTo(-2,0,-5,-4),n.moveTo(1,8),n.quadraticCurveTo(2,0,4,-6),n.stroke(),n.fillStyle="#ffd27a",n.beginPath(),n.arc(-5.4,-5,2.8,0,7),n.arc(4.4,-7,2.8,0,7),n.fill();else if(e==="flower"){n.fillStyle="#f6c6dc";for(let t=0;t<5;t+=1){const i=t/5*Math.PI*2-Math.PI/2;n.beginPath(),n.arc(Math.cos(i)*5,Math.sin(i)*5,3.7,0,7),n.fill()}n.fillStyle="#f2b632",n.beginPath(),n.arc(0,0,3,0,7),n.fill()}else n.fillStyle="#a9b0a0",n.fillRect(-9,4,18,4),n.fillStyle="#a7cf55",n.beginPath(),n.arc(-4,2,4.4,Math.PI,0),n.arc(3.6,2,5.2,Math.PI,0),n.closePath(),n.fill(),n.fillRect(-8,1.6,16.8,2.4)}function GC(n,e,t,i,r,s){n.save(),n.translate(t,i),n.fillStyle=ju,n.strokeStyle=r?sa:"rgba(236, 240, 220, 0.75)",n.lineWidth=2,n.beginPath(),n.arc(0,0,15,0,7),n.fill(),n.stroke(),s!==null&&(n.save(),n.rotate(s),n.fillStyle=r?sa:zC,n.beginPath(),n.moveTo(25,0),n.lineTo(18,-6),n.lineTo(18,6),n.closePath(),n.fill(),n.restore()),Ny(n,e),n.restore()}function VC(n,e,t){const i=n.getContext("2d");if(!i)return;const r=n.width,s=n.height;i.clearRect(0,0,r,s);const o=e.free;if(o.bottom-o.top<60||o.right-o.left<80)return;const a=HC(i,e,t),l=BC(i,e,t,a),c=e.shape==="wide",u=c?a:l.bottom,h=32,f=o.left+h,p=o.right-h,g=Math.max(o.top,u)+h,M=o.bottom-h;if(p<=f||M<=g)return;const v=[];for(const d of t.signs){Or.copy(d.at).project(t.camera);const m=Or.z>1;let _=r/2+Or.x*(r/2)*(m?-1:1),x=s/2-Or.y*(s/2)*(m?-1:1);const w=!m&&_>f&&_<p&&x>g&&x<M;let E=null;if(w)!t.calm&&d.strong&&(x+=Math.sin(t.time*2.4)*3);else{const S=_,C=x;_=m?_>r/2?p:f:Ge(_,f,p),x=Ge(x,g,M),E=Math.atan2(C-x,S-_)}c&&_>l.left-26&&x<l.bottom+26&&(x=l.bottom+26,E===null&&(E=Math.atan2(s/2-Or.y*(s/2)-x,.001)));let y=!1;for(const[S,C]of kC){const A=_+S,I=x+C;if((S!==0||C!==0)&&(A<f||A>p||I<g||I>M)||c&&A>l.left-26&&I<l.bottom+25)continue;let O=!0;for(let H=0;H<v.length;H+=2)Math.hypot(v[H]-A,v[H+1]-I)<44&&(O=!1);if(O){_=A,x=I,y=!0;break}}y&&(v.push(_,x),GC(i,d.kind,_,x,d.strong,E))}if(t.ring){Or.copy(t.ring.at).project(t.camera);const d=Ge(r/2+Or.x*(r/2),f,p),m=Ge(s/2-Or.y*(s/2),g,M);i.lineCap="round",i.strokeStyle="rgba(14, 24, 12, 0.6)",i.lineWidth=8,i.beginPath(),i.arc(d,m,34,0,7),i.stroke(),i.strokeStyle="#d8f08a",i.lineWidth=4,i.beginPath(),i.arc(d,m,34,-Math.PI/2,-Math.PI/2+Ge(t.ring.fill,.01,1)*Math.PI*2),i.stroke()}}const Es=(n,e,t,i,r,s,o,a)=>({t:n,power:r,fill:a,zenith:new He(e),horizon:new He(t),sun:new He(i),above:new He(s),below:new He(o)}),Xc=[Es(0,4879036,16760728,16760460,3.1,11124204,8021592,2.1),Es(.12,4161488,16767400,16765596,3.9,11587056,7889992,1.6),Es(.34,3111636,12181236,16773330,4.3,12376308,8288336,1.4),Es(.6,3834064,13362414,16771782,4.2,12375278,8418892,1.4),Es(.8,4882124,16765074,16761466,4.1,11845860,8679514,1.95),Es(.92,5927608,16757900,16757890,2.7,10924260,7103592,2.7),Es(1,2770056,12094620,13153496,.8,10138864,5660796,3.7)],WC="varying vec3 vDir; void main() { vDir = normalize( position ); vec4 p = projectionMatrix * mat4( mat3( viewMatrix ) ) * vec4( position, 1.0 ); gl_Position = p.xyww; }",XC=`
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
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`,t_=(n,e)=>{n.setRGB(Math.pow(n.r,e),Math.pow(n.g,e),Math.pow(n.b,e))};class YC{constructor(e,t){this.kit=e,this.scene=t,this.sun=new Op(16777215,3),this.fill=new hy(16777215,0,1),this.fog=new jm(16777215,.011),this.direction=new R(0,1,0),this.dusk=0,this.light=1,this.odd=!1,this.u={uZenith:{value:new He},uHorizon:{value:new He},uSun:{value:new He},uSunDir:{value:new R(0,1,0)},uCloud:{value:0},uTime:{value:0},uStars:{value:0},uBow:{value:0},uMoon:{value:0}},this.grey=new He(9279907),this.slate=new He(6187896),this.material=new Rn({uniforms:this.u,vertexShader:WC,fragmentShader:XC,side:Yn,depthWrite:!1,fog:!1});const i=new Ke(new Nn(300,32,20),this.material);i.frustumCulled=!1,i.renderOrder=-10,this.sun.castShadow=e.quality!=="low";const r=e.quality==="high"?2048:1024;this.sun.shadow.mapSize.set(r,r);const s=this.sun.shadow.camera;s.left=-13,s.right=13,s.top=13,s.bottom=-13,s.near=1,s.far=70,this.sun.shadow.bias=-4e-4,this.sun.shadow.normalBias=.05,this.sun.shadow.radius=3,this.sun.shadow.autoUpdate=!1,this.sun.shadow.needsUpdate=!0,t.fog=this.fog,t.add(i,this.sun,this.sun.target,this.fill)}update(e,t,i,r,s){let o=0;for(;o<Xc.length-2&&Xc[o+1].t<t;)o+=1;const a=Xc[o],l=Xc[o+1],c=ct(a.t,l.t,t);this.odd=!this.odd,this.odd&&(this.sun.shadow.needsUpdate=!0);const u=this.u;u.uTime.value+=e,u.uZenith.value.lerpColors(a.zenith,l.zenith,c).lerp(this.slate,i*.72),u.uHorizon.value.lerpColors(a.horizon,l.horizon,c).lerp(this.grey,i*.66),t_(u.uZenith.value,1.42),t_(u.uHorizon.value,1.16),u.uSun.value.lerpColors(a.sun,l.sun,c),u.uCloud.value=i,u.uBow.value=r,this.dusk=ct(.84,1,t),u.uStars.value=ct(.92,1,t)*(1-i),u.uMoon.value=ct(.87,.98,t)*(1-i*.8);const h=Math.PI*(.05+t*.9);this.direction.set(Math.cos(h)*1.05,.06+Math.sin(h)*.85,.58+Math.sin(h)*.2).normalize(),u.uSunDir.value.copy(this.direction),this.sun.color.copy(u.uSun.value),this.sun.intensity=ze(a.power,l.power,c)*(1-i*.8);const f=26/this.sun.shadow.mapSize.x;this.sun.target.position.set(Math.round(s.x/f)*f,Math.round(s.y/f)*f,Math.round(s.z/f)*f),this.sun.position.copy(this.sun.target.position).addScaledVector(this.direction,34),this.fill.color.lerpColors(a.above,l.above,c).lerp(this.grey,i*.4),this.fill.groundColor.lerpColors(a.below,l.below,c),this.fill.intensity=ze(a.fill,l.fill,c)*(1+i*.75),this.light=(1-this.dusk*.75)*(1-i*.3),this.scene.environmentIntensity=.95+this.dusk*.35,this.fog.color.copy(u.uHorizon.value).lerp(u.uZenith.value,.18),this.fog.density=ze(.0085,.021,i)+ct(.16,0,t)*.009}}class qC{constructor(e,t,i){this.kit=e,this.world=t,this.sky=i,this.scene=new e0,this.land=new ca,this.held=null,this.due=0,this.cloud=0,this.maker=new Dl(e.renderer);const r=new Ke(new Nn(20,32,20),i.material);r.frustumCulled=!1;const s=new Ke(new cs(19,32).rotateX(-Math.PI/2),this.land);s.position.y=-.6,this.scene.add(r,s)}update(e,t){var r;if(this.due-=e,this.held&&this.due>0&&Math.abs(t-this.cloud)<.2)return;this.due=this.kit.quality==="low"?16:6,this.cloud=t,this.land.color.copy(this.sky.fog.color).multiplyScalar(.22).lerp($C,.5);const i=this.maker.fromScene(this.scene,.02,.1,60,{size:128});this.world.environment=i.texture,(r=this.held)==null||r.dispose(),this.held=i}}const $C=new He(.05,.075,.025),eh={x:-10.6,v:2.1};function KC(){const i=[],r=[],s=[],o=[],a=new He(14856818),l=new He(8013094),c=new He(15784360),u=new He;for(let f=0;f<=90;f+=1){const p=f/90,g=-.5+p*2.75*Math.PI*2,M=Math.exp(-p*2.35),v=.235*M,d=.165*M,m=.13*(1-M);for(let _=0;_<=14;_+=1){const x=_/14*Math.PI*2,w=v+Math.cos(x)*d;i.push(m*.55+Math.sin(x)*d*1.05,Math.sin(g+Math.PI)*w*-1,Math.cos(g+Math.PI)*w*-1);const E=Math.max(0,Math.cos(x*3+.6))*.85;if(u.copy(a).lerp(l,E).lerp(c,.25*(1-p)+.12*Math.sin(p*160)),r.push(u.r,u.g,u.b),s.push(p*9,_/14),f<90&&_<14){const y=f*15+_;o.push(y,y+14+1,y+1,y+1,y+14+1,y+14+2)}}}const h=new Rt;return h.setAttribute("position",new tt(i,3)),h.setAttribute("color",new tt(r,3)),h.setAttribute("uv",new tt(s,2)),h.setIndex(o),h.computeVertexNormals(),h}function ZC(){const t=[],i=[],r=[];for(let o=0;o<=26;o+=1){const a=o/26,l=-.52+a*1.05,c=Math.max(0,(a-.7)/.3),u=.15*Math.pow(Math.sin(Math.PI*Math.min(1,.06+a*.92)),.55)*(1-c*.22),h=(.05+.13*Math.sin(Math.PI*Ge(a*.95,0,1)))*(1-c*.15),f=c*c*.17;for(let p=0;p<=14;p+=1){const g=p/14*Math.PI*2,M=Math.sin(g);if(t.push(Math.cos(g)*u*(M<0?1.25:1),f+(M>0?M*h:M*.02)+.02,l),i.push(p/14*2,a*4),o<26&&p<14){const v=o*15+p;r.push(v,v+1,v+14+1,v+1,v+14+2,v+14+1)}}}const s=new Rt;return s.setAttribute("position",new tt(t,3)),s.setAttribute("uv",new tt(i,2)),s.setIndex(r),s.computeVertexNormals(),s}class JC{constructor(e,t,i){this.wall=t,this.field=i,this.group=new ft,this.at=new R,this.x=eh.x,this.v=eh.v,this.met=!1,this.wanting=!1,this.cover=0,this.body=new ft,this.horns=[],this.hood=new ft,this.fronds=[],this.out=1,this.heading=0,this.shown=0,this.clock=0,this.normal=new R(0,0,1),this.spot=new R,this.aim=new R,this.ahead=new R,this.side=new R,this.basis=new ut,this.turn=new fn,this.spare=new R;const r=new et({color:11901560,map:yt(e,31),bumpMap:yt(e,32),bumpScale:1.2,roughness:.35}),s=new Ke(ZC(),r);s.castShadow=!0,s.receiveShadow=!0,this.body.add(s);const o=new et({color:1840402,map:yt(e,33),roughness:.15});for(const[u,h,f]of[[-.06,.24,-.28],[.06,.24,.28],[-.05,.09,-.4],[.05,.09,.4]]){const p=new ft,g=new Ke(new ni(.011,.019,h,7).translate(0,h/2,0),r),M=new Ke(new Nn(h>.1?.024:.013,10,8),h>.1?o:r);M.position.y=h,g.castShadow=!0,p.add(g,M),p.position.set(u,h>.1?.25:.18,h>.1?.43:.52),p.rotation.set(h>.1?.45:1.15,0,-f),this.horns.push(p),this.body.add(p)}this.shell=new Ke(KC(),new et({map:yt(e,34),bumpMap:yt(e,35),bumpScale:.8,vertexColors:!0,roughness:.38,side:Bt})),this.shell.castShadow=!0,this.shell.receiveShadow=!0,this.shell.position.z=-.08,this.shell.scale.setScalar(1.12),this.group.add(this.body,this.shell),this.group.scale.setScalar(1.25);const a=new Ti(.4,1.15,2,8);a.translate(0,.575,0);const l=a.attributes.position;for(let u=0;u<l.count;u+=1){const h=l.getY(u)/1.15;l.setXYZ(u,l.getX(u),Math.sin(h*1.7)*.78,(1-Math.cos(h*1.7))*.36-Math.abs(l.getX(u))*.15)}for(let u=0;u<l.count;u+=1)a.attributes.normal.setXYZ(u,l.getX(u)*.6,1,-.5);const c=new et({map:Ay(e),alphaTest:.45,side:Bt,roughness:.75,emissive:1318662,emissiveIntensity:.5});c.onBeforeCompile=u=>{u.fragmentShader=u.fragmentShader.replace("#include <normal_fragment_begin>",Js)};for(let u=0;u<11;u+=1){const h=new Ke(a,c),f=u/11*Math.PI*2;h.position.set(Math.cos(f)*.86,-.05,Math.sin(f)*.86),h.rotation.y=-f-Math.PI/2+u*37%7*.05,h.castShadow=!0,this.fronds.push(h),this.hood.add(h)}this.group.add(this.hood)}reset(e,t){this.x=e,this.v=t,this.met=!1,this.wanting=!1,this.cover=0,this.shown=0,this.out=.35,this.heading=.4,this.wall.restAt(e,t,this.at,this.normal)}update(e,t,i,r){this.clock+=e;const s=t-this.x,o=i-this.v,a=Math.hypot(s,o),l=this.cover>=1,u=this.wanting&&!l?.12:this.met?1:.35;this.out=ze(this.out,u,je(2.2,e));let h=0;if(this.met&&!this.wanting&&this.cover<=0&&a>1.7){h=ze(.22,1.15,Ge(this.field.coverAt(this.x,this.v)*1.3,0,1))*Ge((a-1.6)*1.4,0,1)*Ge(a/3,.75,1.6);let v=Math.atan2(o,s)-this.heading;for(;v>Math.PI;)v-=Math.PI*2;for(;v<-Math.PI;)v+=Math.PI*2;this.heading+=v*je(1.8,e),this.x=Ge(this.x+Math.cos(this.heading)*h*e,-Pn,Pn),this.v=Ge(this.v+Math.sin(this.heading)*h*e,.6,Pi(this.x)-.2)}this.wall.restAt(this.x,this.v,this.spot,this.aim),this.at.lerp(this.spot,je(10,e)),this.normal.lerp(this.aim,je(4,e)).normalize();const f=p0(this.x,this.v);this.ahead.set(Math.cos(this.heading),Math.sin(this.heading)*(1-f),-Math.sin(this.heading)*f),this.ahead.addScaledVector(this.normal,-this.ahead.dot(this.normal)).normalize(),this.side.crossVectors(this.normal,this.ahead),this.basis.makeBasis(this.side,this.normal,this.ahead),this.turn.setFromRotationMatrix(this.basis),this.group.quaternion.slerp(this.turn,je(6,e));const p=this.field.coverAt(this.x,this.v)*(.03+.12*this.field.lushAt(this.x,this.v));this.group.position.copy(this.at).addScaledVector(this.normal,p+.03);const g=r?0:Math.sin(this.clock*5)*.03*Ge(h*2,0,1);this.body.scale.set(.55+.45*this.out,.5+.5*this.out,(.3+.7*this.out)*(1+g)),this.shell.position.y=.3-.07*(1-this.out),this.shell.rotation.z=.98+(r?0:Math.sin(this.clock*1.7)*.03),this.horns.forEach((M,v)=>{M.scale.setScalar(Ge(this.out*1.6-.5,.05,1)),r||(M.rotation.y=Math.sin(this.clock*(.9+v*.23)+v)*.22)}),this.shown=ze(this.shown,this.cover,je(5,e)),this.hood.visible=this.shown>.01,this.fronds.forEach((M,v)=>{const d=Ge(this.shown*1.7-v%4*.2,.001,1);M.scale.set(.4+.6*d,d,d),M.rotation.x=r?0:Math.sin(this.clock*1.1+v)*.03})}above(e){return e.copy(this.group.position).add(this.spare.set(0,.9,.2))}}const QC=174.61,ji=n=>QC*Math.pow(2,n/12),Ts=[0,2,4,7,9,12,14,16,19,21,24],Xf=[[-12,-5,4,9],[-10,-3,2,7],[-15,-3,0,7],[-7,0,5,9]],jC=[[-15,-3,4,7],[-19,-7,0,9],[-17,-5,2,5],[-20,-3,0,4]],eR=[[-12,-5,2,7],[-19,-7,0,4],[-15,-8,0,4],[-17,-5,0,5]];function tR(n){const{ctx:e,out:t}=n.audio,i=e.createDynamicsCompressor();i.threshold.value=-16,i.knee.value=14,i.ratio.value=4,i.attack.value=.008,i.release.value=.3,i.connect(t);const r=e.createGain();r.connect(i);const s=Math.floor(e.sampleRate*3),o=e.createBuffer(2,s,e.sampleRate);for(let ue=0;ue<2;ue+=1){const fe=o.getChannelData(ue);for(let Z=0;Z<s;Z+=1)fe[Z]=(Math.random()*2-1)*Math.pow(1-Z/s,3.4)}const a=e.createConvolver();a.buffer=o;const l=e.createGain();l.gain.value=.3,a.connect(l).connect(i);const c=e.createBuffer(1,e.sampleRate*3,e.sampleRate),u=c.getChannelData(0);for(let ue=0;ue<u.length;ue+=1)u[ue]=Math.random()*2-1;const h=(ue,fe,Z)=>{const ve=e.createBufferSource();ve.buffer=c,ve.loop=!0;const ae=e.createBiquadFilter();ae.type=ue,ae.frequency.value=fe,ae.Q.value=Z;const xe=e.createGain();return xe.gain.value=0,ve.connect(ae).connect(xe).connect(r),ve.start(0,Math.random()*2),{gain:xe,filter:ae}},f=h("bandpass",380,.5),p=h("bandpass",2600,.6),g=h("highpass",3200,.4),M=h("bandpass",700,.5),v=h("bandpass",1500,1.1),d=h("bandpass",1300,5),m=e.createStereoPanner();d.gain.disconnect(),d.gain.connect(m).connect(r);const _=e.createGain();_.gain.value=0;const x=e.createStereoPanner(),w=e.createBiquadFilter();w.type="bandpass",w.frequency.value=420,w.Q.value=.8,w.connect(_).connect(x).connect(r);const E=[148,151.5].map(ue=>{const fe=e.createOscillator();return fe.type="sawtooth",fe.frequency.value=ue,fe.connect(w),fe.start(),fe}),y=e.createBiquadFilter();y.type="lowpass",y.frequency.value=500;const S=e.createGain();S.gain.value=0,y.connect(S).connect(r),S.connect(a);const C=Xf[0].map((ue,fe)=>[-4,5].map(Z=>{const ve=e.createOscillator();return ve.type=fe===0?"sine":"triangle",ve.frequency.value=ji(ue),ve.detune.value=Z,ve.connect(y),ve.start(),ve})),A=(ue,fe,Z,ve,ae,xe,Je,ot=0,nt=.006)=>{const it=e.createOscillator();it.type=ue,it.frequency.setValueAtTime(fe,ve),Z!==fe&&it.frequency.exponentialRampToValueAtTime(Math.max(20,Z),ve+ae*.7);const Tt=e.createGain();Tt.gain.setValueAtTime(1e-4,ve),Tt.gain.exponentialRampToValueAtTime(Math.max(2e-4,xe),ve+nt),Tt.gain.exponentialRampToValueAtTime(1e-4,ve+ae);const gt=e.createStereoPanner();if(gt.pan.value=Ge(ot,-1,1),it.connect(Tt).connect(gt).connect(r),Je>0){const It=e.createGain();It.gain.value=Je,gt.connect(It).connect(a)}it.start(ve),it.stop(ve+ae+.05)},I=(ue,fe,Z,ve=0)=>{A("sine",ji(ue),ji(ue),fe,2.2,Z,.8,ve),A("triangle",ji(ue+12),ji(ue+12),fe,.7,Z*.22,.5,ve)};let O=0,H=0,F=0,q=0,J=0,G=0,W=0,B=4,$=0,j=0,ge=[],Ve=0,X=0;const te=()=>{ge=[];const ue=4+Math.floor(Math.random()*3);for(let fe=0;fe<ue;fe+=1)B=Ge(B+Math.floor(Math.random()*5)-2,1,Ts.length-2),ge.push({step:B,long:[.75,.75,1.5,1.5,2.25][Math.floor(Math.random()*5)]});Ve=2+Math.floor(Math.random()*2)},Re=ue=>{const fe=e.createBufferSource();fe.buffer=c,fe.loop=!0,fe.playbackRate.value=.5;const Z=e.createBiquadFilter();Z.type="lowpass",Z.frequency.setValueAtTime(190,ue),Z.frequency.exponentialRampToValueAtTime(55,ue+4);const ve=e.createGain();ve.gain.setValueAtTime(1e-4,ue);let ae=ue;for(let Je=0;Je<4;Je+=1)ae+=.25+Math.random()*.55,ve.gain.linearRampToValueAtTime(.34*(1-Je*.2)*(.6+Math.random()*.4),ae),ae+=.25+Math.random()*.3,ve.gain.linearRampToValueAtTime(.09,ae);ve.gain.exponentialRampToValueAtTime(1e-4,ae+2.4);const xe=e.createStereoPanner();xe.pan.value=Math.random()*1.4-.7,fe.connect(Z).connect(ve).connect(xe).connect(r),xe.connect(a),fe.start(ue,Math.random()),fe.stop(ae+2.6)},Ee=ue=>{const fe=Math.random()*1.4-.7;[[0,.42],[.95,.16],[1.2,.16],[1.45,.7]].forEach(([Z,ve])=>A("sine",392,372,ue+Z,ve,.034,1,fe,.05))},pe=ue=>{const fe=Math.random()*1.6-.8,Z=2300+Math.random()*1900,ve=Math.floor(Math.random()*3),ae=2+Math.floor(Math.random()*5),xe=.012+Math.random()*.02;for(let Je=0;Je<ae;Je+=1){const ot=ue+Je*(ve===0?.13:.21);ve===0?A("sine",Z*(1+Je%2*.22),Z*(.86+Je%2*.3),ot,.11,xe,.7,fe,.012):ve===1?A("sine",Z*.8,Z*1.25,ot,.16,xe,.8,fe,.03):A("sine",Z*(1.2-Je*.07),Z*(1.1-Je*.07),ot,.18,xe,.8,fe,.02)}};return{update(ue,fe){O+=ue;const Z=e.currentTime,ve=1-fe.dusk;if(f.gain.gain.setTargetAtTime(.05+Math.sin(O*.21)*.018+fe.rain*.03,Z,.5),f.filter.frequency.setTargetAtTime(360+Math.sin(O*.13)*130,Z,.6),p.gain.gain.setTargetAtTime(.012+Math.max(0,Math.sin(O*.33)*Math.sin(O*.11))*.026,Z,.5),g.gain.gain.setTargetAtTime(fe.rain*.075,Z,.6),M.gain.gain.setTargetAtTime(fe.rain*.11,Z,.6),v.gain.gain.setTargetAtTime(fe.speed*.014+fe.growing*.04,Z,.12),v.filter.frequency.setTargetAtTime(1100+fe.growing*900+Math.sin(O*9)*200,Z,.1),d.gain.gain.setTargetAtTime(fe.water*.17,Z,.4),d.filter.frequency.setTargetAtTime(900+Math.random()*1500,Z,.05),m.pan.setTargetAtTime(Ge(fe.waterPan,-1,1),Z,.3),_.gain.setTargetAtTime(fe.hum*.03,Z,.25),x.pan.setTargetAtTime(Ge(fe.humPan,-1,1),Z,.2),E.forEach((ae,xe)=>ae.frequency.setTargetAtTime(148+xe*3.5+Math.sin(O*2.7)*9,Z,.1)),y.frequency.setTargetAtTime(420+fe.share*1500+ve*160,Z,1.5),S.gain.setTargetAtTime(.03+fe.share*.02,Z,2),Z>=F){F=Z+11,H=(H+1)%Xf.length;const ae=fe.dusk>.35?eR:fe.rain>.35?jC:Xf;C.forEach((xe,Je)=>xe.forEach(ot=>ot.frequency.setTargetAtTime(ji(ae[H][Je]),Z,1.8)))}for(q<Z-1&&(q=Z+1.2,X=0,Ve=0);q<Z+.12;){Ve<=0&&te();const ae=ge[X],xe=Math.random()<.16?Ge(ae.step+(Math.random()<.5?1:-1),0,Ts.length-1):ae.step,Je=ze(.03,.048,Ge(fe.share*2,0,1))*(X===0?1.15:1);Math.random()<.88&&I(Ts[xe]+(fe.dusk>.5?0:12),q,Je,Math.sin(O*.7)*.35),X===0&&fe.share>.3&&I(Ts[xe]-12,q+.02,Je*.7,-.2),q+=ae.long,X+=1,X>=ge.length&&(X=0,Ve-=1,q+=Ve>0?1.5+Math.random()*1.5:5+Math.random()*5)}if(fe.rain>.75&&Z>$&&($>0&&Re(Z+.05),$=Z+11+Math.random()*9),fe.rain<.1&&($=0),fe.dusk>.55&&Z>j&&(Ee(Z+.6),j=Z+10+Math.random()*9),fe.t>.76&&fe.t<.92&&fe.rain<.3&&Math.random()<ue*.5){const ae=Math.random()*1.6-.8;for(let xe=0;xe<5;xe+=1)A("sine",5200-xe*260,4300+xe%2*900,Z+.02+xe*.07,.055,.012,.6,ae,.008)}if(J<Z-6&&(J=Z+.5),Z>J){const ae=(1-fe.rain)*ve*ze(1.3,.55,Ge(fe.t*3,0,1));Math.random()<ae&&pe(Z+.02),J=Z+.7+Math.random()*ze(6,2,Ge(ae,0,1))}for(G<Z-1&&(G=Z);fe.dusk>.15&&G<Z+.1;){for(let ae=0;ae<3;ae+=1)A("sine",4350,4300,G+ae*.045,.035,.009*fe.dusk,.3,Math.sin(O)*.7);G+=.42+Math.random()*.25}for(W<Z-1&&(W=Z);fe.rain>.1&&W<Z+.1;){const ae=900+Math.random()*1600;A("sine",ae,ae*1.5,W,.05,.018*fe.rain*Math.random(),.4,Math.random()*2-1,.002),W+=.03+Math.random()*.1}},play(ue,fe=1,Z=0){const ve=e.currentTime+.004;if(ue==="drip"){const ae=620+Math.random()*380;A("sine",ae,ae*2.1,ve,.11,.09*fe,.9,Z,.002),A("sine",ae*1.6,ae*2.9,ve+.05,.07,.035*fe,.9,Z,.002)}else if(ue==="dew"){const ae=Ts[3+Math.floor(Math.random()*7)]+12;A("sine",ji(ae)*.92,ji(ae),ve,.5,.09,.8,Z)}else if(ue==="bud")A("triangle",240,330,ve,.14,.09,.4,Z),A("triangle",330,440,ve+.07,.16,.07,.4,Z);else if(ue==="open")I(Ts[Math.floor(Math.random()*Ts.length)]+12,ve+Math.random()*.1,.045*fe,Z);else if(ue==="reach")[0,4,7,12,16,19].forEach((ae,xe)=>I(ae,ve+xe*.11,.1,Z*.5)),A("sine",300,900,ve,.3,.1,.9,Z,.01);else if(ue==="shelter")[-5,0,4,9,12].forEach((ae,xe)=>I(ae,ve+xe*.17,.1));else if(ue==="meet")[7,4,9].forEach((ae,xe)=>I(ae,ve+xe*.16,.09));else if(ue==="find")[12,19,16,24].forEach((ae,xe)=>I(ae,ve+xe*.12,.07));else if(ue==="raise")[0,4,7].forEach((ae,xe)=>A("triangle",ji(ae)*.97,ji(ae),ve+xe*.09,.5,.06,.6,Z,.03));else if(ue==="gather")[16,21].forEach((ae,xe)=>I(ae,ve+xe*.07,.07*fe,Z));else if(ue==="spore")A("sine",420,1250,ve,.42,.075,.9,Z,.03),I(14,ve+.05,.06,Z);else if(ue==="land")A("sine",190,120,ve,.22,.12*fe,.4,Z,.004),[4,9,16].forEach((ae,xe)=>I(ae,ve+.05+xe*.09,.055*fe,Z));else if(ue==="line")[-12,-5,0,4,11].forEach((ae,xe)=>I(ae,ve+xe*.13,.09,Z));else if(ue==="guest")[0,4,9,7,12,16].forEach((ae,xe)=>I(ae,ve+xe*.15,.09,Z));else if(ue==="aim")[7,12,16,19,24].forEach((ae,xe)=>I(ae,ve+.15+xe*.1,.085));else if(ue==="wren")for(let ae=0;ae<20;ae+=1){const xe=ae>7&&ae<15,Je=xe?4300+ae%2*520:3e3+ae*7%5*430;A("sine",Je,Je*(xe?.96:1.16),ve+ae*.068,.06,.03*fe,.8,Z,.008)}else if(ue==="toad")for(let ae=0;ae<9;ae+=1)A("triangle",330+ae%2*14,300,ve+ae*.055,.06,.05*fe,.5,Z,.008);else ue==="none"?A("triangle",200,170,ve,.16,.06,.2):ue==="start"?[0,7,12].forEach((ae,xe)=>I(ae,ve+.1+xe*.22,.09)):[12,9,7,4,0,-5].forEach((ae,xe)=>I(ae,ve+xe*.32,.1))}}}const rl=6,n_=2,i_=16,Mo=1.8,r_=5,Yf=7;function nR(){const n=Zt(818),e=[],t=(i,r,s,o)=>{const a=new Float32Array(i.attributes.position.count*3);for(let l=0;l<a.length;l+=3)a.set([r,s,o],l);return i.setAttribute("color",new Lt(a,3)),i};for(let i=0;i<7;i+=1){const r=i*2.4,s=i===0?0:.05+n()*.11,o=.42+n()*.26,a=new R(Math.cos(r)*s,0,Math.sin(r)*s),l=new R(Math.cos(r)*(s*2.1+.03),o,Math.sin(r)*(s*2.1+.03)),c=new Eh(a,new R(a.x,o*.7,a.z),l);e.push(t(new ua(c,6,.0085,5),.62,.22,.1));const u=new ls(.034,.06,4,9);u.rotateZ(-Math.cos(r)*.7).rotateX(Math.sin(r)*.7),u.translate(l.x,l.y+.03,l.z),e.push(t(u,1,.72,.2))}return ar(e)}class iR{constructor(e,t,i,r){this.wall=t,this.field=i,this.sparks=r,this.group=new ft,this.held=0,this.raised=0,this.gathered=0,this.sown=0,this.aim={x:0,v:0},this.aimBare=!1,this.stalks=[],this.flights=[],this.normal=new R,this.spot=new R,this.spin=new fn,this.up=new R(0,1,0),this.out=new R(0,0,1),this.size=new R,this.m=new ut,this.tint=new He,this.green=new He(.42,.62,.3),this.gold=new He(1.35,1.1,.9),this.clock=0,this.look=0,this.wild=0,this.shown=0;const s=new et({map:yt(e,111),vertexColors:!0,roughness:.55,emissive:3808262,emissiveIntensity:.5});this.clumps=new sr(nR(),s,i_),this.clumps.castShadow=!0,this.clumps.receiveShadow=!0;const o=new et({color:16767370,map:yt(e,112),roughness:.6,emissive:16758344,emissiveIntensity:1.5});this.seeds=new sr(new Th(.038,1),o,r_*Yf);const a=new et({color:16769952,map:yt(e,113),roughness:.6,emissive:16762462,emissiveIntensity:.9,transparent:!0,opacity:.85,depthWrite:!1});this.marker=new Ke(new Fs(.5,.022,8,44),a),this.marker.visible=!1;for(const l of[this.clumps,this.seeds])l.frustumCulled=!1;for(let l=0;l<i_;l+=1)this.stalks.push({x:0,v:0,at:new R,turn:new fn,age:0,here:!1,size:0,taken:!1});for(let l=0;l<r_;l+=1)this.flights.push({x:0,v:0,from:new R,to:new R,normal:new R,age:0,long:1,live:!1});this.clumps.setColorAt(0,this.green),this.group.add(this.clumps,this.seeds,this.marker),this.draw()}clear(){for(const e of this.stalks)e.here=!1,e.size=0,e.taken=!1;for(const e of this.flights)e.live=!1;this.held=0,this.raised=0,this.gathered=0,this.sown=0,this.wild=0,this.shown=0,this.marker.visible=!1,this.draw()}get standing(){let e=0;for(const t of this.stalks)t.here&&(e+=1);return e}raise(e,t,i,r,s=0){const o=this.stalks.find(a=>!a.here&&a.size<.02);if(!o)return null;for(let a=0;a<26;a+=1){const l=Math.random()*Math.PI*2,c=ze(i,r,Math.random()),u=e+Math.cos(l)*c,h=t+Math.sin(l)*c;if(!(Math.abs(u)>Pn||h<.7||h>Pi(u)-.35)&&!(this.field.coverAt(u,h)<.6||this.field.lushAt(u,h)<s)&&!this.stalks.some(f=>f.here&&Math.hypot(f.x-u,f.v-h)<.6))return o.x=u,o.v=h,o.age=0,o.here=!0,o.taken=!1,o.size=0,this.wall.stoneAt(u,h,o.at,this.normal),this.normal.y+=.6,this.normal.normalize(),o.turn.setFromUnitVectors(this.up,this.normal).multiply(this.spin.setFromAxisAngle(this.up,Math.random()*6.28)),o}return null}gather(e,t,i){if(this.held>=rl)return null;for(const r of this.stalks)if(!(!r.here||r.age<Mo||Math.hypot(r.x-e,r.v-t)>i))return r.here=!1,r.taken=!0,this.held=Math.min(rl,this.held+n_),this.gathered+=n_,this.spot.copy(r.at).addScaledVector(this.out,.25);return null}nearest(e,t){let i=null,r=8;for(const s of this.stalks){const o=Math.hypot(s.x-e,s.v-t);s.here&&s.age>=Mo&&o<r&&(r=o,i=s)}return i}seek(e,t,i,r,s,o){let a=-9,l=!1;for(let c=0;c<4;c+=1){const u=Math.min(2.9,1.5+o*.35)+c*.85;for(let h=0;h<16;h+=1){const f=h/16*Math.PI*2,p=e+Math.cos(f)*u,g=t+Math.sin(f)*u;if(Math.abs(p)>Pn-.4||g<.8||g>Pi(p)-.7)continue;let M=0;for(const[d,m]of[[0,0],[.7,0],[-.7,0],[0,.7],[0,-.7]])M+=this.field.coverAt(p+d,g+m)/5;const v=(1-M)*2+(Math.cos(f)*i+Math.sin(f)*r)*.9-Math.abs(u-4)*.12-(Math.abs(p-e)>o?.9:0)-(Math.hypot(p-this.aim.x,g-this.aim.v)>.9?.18:0);v>a&&(a=v,this.spot.set(p,g,0),l=M<.4)}}for(const c of s){const u=Math.hypot(c.x-e,c.v-t);if(u>1.4&&u<6&&(c.x-e)*i+(c.v-t)*r>-.4*u){this.spot.set(c.x,c.v,0),l=!0;break}}this.aim.x=this.spot.x,this.aim.v=this.spot.y,this.aimBare=l}release(e){const t=this.flights.find(i=>!i.live)??this.flights[0];this.held-=1,this.sown+=1,this.send(t,e,this.aim)}send(e,t,i){e.x=i.x,e.v=i.v,e.age=0,e.live=!0,e.from.copy(t),this.wall.stoneAt(i.x,i.v,e.to,e.normal),e.long=.8+e.from.distanceTo(e.to)*.14}update(e,t,i,r,s,o){this.clock+=e,this.wild+=e,this.wild>11&&(this.wild=0,r&&this.standing<5&&this.raise(t,i,1.6,5.5,.72));for(const a of this.stalks){if(a.here){const l=a.age;a.age+=e,l<Mo&&a.age>=Mo&&this.sparks.burst(this.spot.copy(a.at).addScaledVector(this.out,.3),this.out,5,.5,.05,.1,this.tint.setRGB(.8,.55,.2))}a.size=ze(a.size,a.here?1:0,je(a.here?3.2:11,e))}for(const a of this.flights)a.live&&(a.age+=e/a.long,this.arc(a,Math.min(1,a.age),this.spot),Math.random()<e*40&&this.sparks.add(this.spot.x,this.spot.y,this.spot.z,(Math.random()-.5)*.3,.1,(Math.random()-.5)*.3,.7,.05,.25,.7,.5,.2),a.age>=1&&(a.live=!1,o(a.x,a.v,a.to,a.normal)));this.shown=ze(this.shown,this.held>0&&this.aimBare?1:0,je(6,e)),this.marker.visible=this.shown>.03,this.marker.visible&&(this.wall.restAt(this.aim.x,this.aim.v,this.spot,this.normal),this.spot.addScaledVector(this.normal,.26),this.marker.position.distanceTo(this.spot)>6&&this.marker.position.copy(this.spot),this.marker.position.lerp(this.spot,je(9,e)),this.marker.quaternion.slerp(this.spin.setFromUnitVectors(this.out,this.normal),je(9,e)),this.marker.scale.setScalar(this.shown*(1+(s?0:Math.sin(this.clock*3)*.06)))),this.draw()}arc(e,t,i){const r=Math.sin(Math.PI*t);return i.lerpVectors(e.from,e.to,t*t*(3-2*t)),i.y+=r*.75,i.z+=r*1.25,i}draw(){this.stalks.forEach((e,t)=>{const i=Math.max(1e-4,e.size*(e.here?.72+.28*ct(0,Mo,e.age):1));this.m.compose(e.at,e.turn,this.size.set(i,i*(e.here?ct(-.3,1.1,e.age):.4),i)),this.clumps.setMatrixAt(t,this.m),this.clumps.setColorAt(t,this.tint.copy(this.green).lerp(this.gold,ct(.5,Mo,e.age)))}),this.clumps.instanceMatrix.needsUpdate=!0,this.clumps.instanceColor&&(this.clumps.instanceColor.needsUpdate=!0),this.spin.identity(),this.flights.forEach((e,t)=>{for(let i=0;i<Yf;i+=1){const r=Ge(e.age*1.22-i*.035,0,1),s=e.live&&r>0;s&&(this.arc(e,r,this.spot),this.spot.x+=Math.sin(this.clock*7+i*1.9)*.09*Math.sin(Math.PI*r),this.spot.y+=Math.cos(this.clock*6+i*2.7)*.08*Math.sin(Math.PI*r)),this.seeds.setMatrixAt(t*Yf+i,this.m.compose(this.spot,this.spin,this.size.setScalar(s?1.25-i*.1:1e-4)))}}),this.seeds.instanceMatrix.needsUpdate=!0}}const Dy=[{x:-14.4,v:2.7},{x:-8.4,v:4.9},{x:-1.8,v:1.7},{x:2.7,v:4.7},{x:9.3,v:2.1},{x:13.6,v:1.6},{x:19.6,v:4.6}],qf=1.15;class rR{constructor(e,t){this.most=t,this.next=0;const i=new Rt;this.pos=new Lt(new Float32Array(t*3),3),this.col=new Lt(new Float32Array(t*3),3),this.size=new Lt(new Float32Array(t),1),this.vel=new Float32Array(t*3),this.life=new Float32Array(t),this.span=new Float32Array(t).fill(1),this.fall=new Float32Array(t),this.big=new Float32Array(t),i.setAttribute("position",this.pos),i.setAttribute("color",this.col),i.setAttribute("aSize",this.size);const r=new Mh({map:Lh(e),vertexColors:!0,transparent:!0,depthWrite:!1,size:1,sizeAttenuation:!0,blending:Jo});r.onBeforeCompile=s=>{s.vertexShader=`attribute float aSize;
${s.vertexShader}`.replace("gl_PointSize = size;","gl_PointSize = size * aSize;")},this.points=new r0(i,r),this.points.frustumCulled=!1}add(e,t,i,r,s,o,a,l,c,u,h,f){const p=this.next;this.next=(this.next+1)%this.most,this.pos.setXYZ(p,e,t,i),this.col.setXYZ(p,u,h,f),this.vel[p*3]=r,this.vel[p*3+1]=s,this.vel[p*3+2]=o,this.life[p]=a,this.span[p]=a,this.fall[p]=c,this.big[p]=l}burst(e,t,i,r,s,o,a){for(let l=0;l<i;l+=1){const c=r*(.4+Math.random()*.8);this.add(e.x+(Math.random()-.5)*.25,e.y+(Math.random()-.5)*.25,e.z+(Math.random()-.5)*.25,(t.x+(Math.random()-.5)*1.8)*c,(t.y+(Math.random()-.3)*1.6)*c,(t.z+(Math.random()-.5)*1.8)*c,.5+Math.random()*.7,s*(.6+Math.random()*.8),o,a.r,a.g,a.b)}}update(e){for(let t=0;t<this.most;t+=1){if(this.life[t]<=0){this.size.getX(t)!==0&&this.size.setX(t,0);continue}this.life[t]-=e;const i=t*3;this.vel[i+1]-=this.fall[t]*e,this.pos.setXYZ(t,this.pos.getX(t)+this.vel[i]*e,this.pos.getY(t)+this.vel[i+1]*e,this.pos.getZ(t)+this.vel[i+2]*e);const r=Math.max(0,this.life[t]/this.span[t]);this.size.setX(t,this.big[t]*Math.sin(Math.PI*Math.min(1,r*1.15+.02)))}this.pos.needsUpdate=!0,this.col.needsUpdate=!0,this.size.needsUpdate=!0}}const sR=new He(.55,.7,.85);class oR{constructor(e,t,i){this.sparks=i,this.group=new ft,this.list=[],this.reached=0;const r=Ul(e,71),s=d0(e,72),o=new et({color:9276030,map:r.map,normalMap:r.normal,roughness:.55}),a=new et({color:12163704,map:s.map,normalMap:s.normal,roughness:.7}),l=Ph(e,73),c=new Nn(1,16,10),u=new R;Dy.forEach((h,f)=>{const p=new R,g=new R,M=new R;if(t.stoneAt(h.x,h.v,p,g),t.restAt(h.x,h.v+qf,M,u),M.addScaledVector(u,.22),M.x=p.x,M.z=Math.max(M.z,p.z+.1),f%3===1){const _=Zt(300+f);for(let x=0;x<7;x+=1){const w=x-3,E=rs(p.x+w*.3)+.55,y=x===3?h.v+qf+.1:h.v+qf-.5+_()*1.5,S=9,C=[];for(let G=0;G<=S;G+=1){const W=G/S,B=w*ze(.34,x===3?0:.13,W)+Math.sin(W*7+x*1.9)*.09,$=new R;t.restAt(p.x+B,ze(E,y,W),$,u),C.push($.addScaledVector(u,G===0?-.05:.035))}x===3&&C.push(M.clone().setY(M.y+.03));const A=40,I=x===3?.05:.018+_()*.02,O=new ua(new Rl(C),A,1,6),H=new Rl(C),F=O.attributes.position,q=new R;for(let G=0;G<=A;G+=1){H.getPointAt(G/A,q);const W=I*ze(1.15,.3,G/A)*(1+.16*Math.sin(G*1.7+x));for(let B=0;B<=6;B+=1){const $=G*7+B;F.setXYZ($,q.x+(F.getX($)-q.x)*W,q.y+(F.getY($)-q.y)*W,q.z+(F.getZ($)-q.z)*W)}}const J=new Ke(O,a);J.castShadow=!0,J.receiveShadow=!0,this.group.add(J)}}else{const _=new wh(.42,2),x=_.attributes.position;for(let E=0;E<x.count;E+=1)x.setXYZ(E,x.getX(E)*.95,x.getY(E)*.5+Math.sin(x.getX(E)*7+f)*.03,x.getZ(E)*1.15);_.computeVertexNormals();const w=new Ke(_,o);w.position.set(M.x+.04,M.y+.17,M.z-.38),w.rotation.set(.24,f,.05*(f%2?1:-1)),w.castShadow=!0,w.receiveShadow=!0,this.group.add(w)}const v=new Ke(c,l);this.group.add(v);const d=new ft,m=Zt(90+f);for(let _=0;_<9;_+=1){const x=new Ke(c,l),w=_===0?0:.16+m()*.3,E=m()*6.28;t.stoneAt(h.x+Math.cos(E)*w,h.v+Math.sin(E)*w-.05,x.position,u);const y=_===0?.13:.035+m()*.05;x.scale.set(y,y,y*.62),d.add(x)}this.group.add(d),this.list.push({place:h,at:p,normal:g,from:M,drop:v,pool:d,phase:m(),pace:.42+m()*.22,reached:!1,grown:0})})}reset(){this.reached=0;for(const e of this.list)e.reached=!1,e.grown=0}update(e,t,i){this.list.forEach((r,s)=>{r.phase+=e*r.pace*(1+t*1.4+(r.reached?.5:0));const o=.24;r.phase>=1&&(r.phase-=1,this.sparks.burst(r.at,r.normal,7,.9,.05,5,sR),i(s));const a=1-o;if(r.phase<a){const c=r.phase/a,u=.012+c*.045;r.drop.position.copy(r.from),r.drop.position.y-=u*1.1,r.drop.scale.set(u,u*(1+c*.5),u)}else{const c=(r.phase-a)/o;r.drop.position.lerpVectors(r.from,r.at,c*c),r.drop.scale.set(.045,.085,.045)}r.grown=ze(r.grown,r.reached?1:0,je(1.4,e)),r.pool.visible=!0;const l=.6+r.grown*.55;r.pool.children.forEach((c,u)=>{u===0&&c.scale.set(.13*l,.13*l,.08*l)})})}}const $f=46;class aR{constructor(e){this.spots=[],this.m=new ut,this.s=new R,this.q=new fn;const t=Ph(e,81);this.mesh=new sr(new Nn(.105,16,12),t,$f),this.mesh.frustumCulled=!1;for(let i=0;i<$f;i+=1)this.spots.push({at:new R,x:0,v:0,size:0,here:!1,taken:!0});this.draw()}settle(e,t){const i=new R;this.spots.forEach((r,s)=>{if(r.here&&!r.taken)return;const o=Math.floor(s/3)*3;r.x=Math.max(-Pn,Math.min(Pn,-Pn+(o+1.5)/$f*Pn*2+(t()-.5)*2.6)),r.v=.8+t()*(Pi(r.x)-1.3),e.stoneAt(r.x,r.v,r.at,i),r.at.addScaledVector(i,.06),r.here=!0,r.taken=!1})}dry(){for(const e of this.spots)e.here=!1}clear(){for(const e of this.spots)e.here=!1,e.taken=!0,e.size=0;this.draw()}take(e,t,i){for(const r of this.spots)if(r.here&&!r.taken&&Math.hypot(r.x-e,r.v-t)<i)return r.taken=!0,r.at;return null}update(e){for(const t of this.spots)t.size=ze(t.size,t.here&&!t.taken?1:0,je(t.taken?14:1.2,e));this.draw()}draw(){this.spots.forEach((e,t)=>{const i=Math.max(1e-4,e.size*(.7+t*7%5*.12));this.mesh.setMatrixAt(t,this.m.compose(e.at,this.q,this.s.set(i,i*.92,i*.8)))}),this.mesh.instanceMatrix.needsUpdate=!0}}class lR{constructor(e){this.u={uTime:{value:0},uFade:{value:0},uAt:{value:new R},uLight:{value:new He(.6,.7,.8)}},this.splashIn=0,this.p=new R,this.n=new R;const t=e.quality==="low"?420:e.quality==="medium"?900:1500,i=new Float32Array(t*6),r=new Float32Array(t*2),s=Zt(12);for(let l=0;l<t;l+=1){const c=s(),u=s(),h=s();i.set([c,u,h,c,u,h],l*6),r[l*2+1]=1}const o=new Rt;o.setAttribute("position",new Lt(i,3)),o.setAttribute("aEnd",new Lt(r,1));const a=new Rn({uniforms:this.u,transparent:!0,depthWrite:!1,vertexShader:`attribute float aEnd; uniform float uTime; uniform vec3 uAt; varying float vA;
        void main() {
          vec3 box = vec3( 22.0, 14.0, 18.0 );
          vec3 p = position;
          p.y = fract( p.y - uTime * ( 0.85 + position.x * 0.3 ) );
          p.x = fract( p.x - uAt.x / box.x ); p.z = fract( p.z - uAt.z / box.z );
          vec3 w = uAt + ( p - 0.5 ) * box;
          w.y += aEnd * 0.42; w.x += aEnd * 0.05;
          vA = 1.0 - aEnd * 0.85;
          gl_Position = projectionMatrix * viewMatrix * vec4( w, 1.0 );
        }`,fragmentShader:"uniform float uFade; uniform vec3 uLight; varying float vA; void main() { gl_FragColor = vec4( uLight, uFade * 0.36 * vA ); }"});this.lines=new xE(o,a),this.lines.frustumCulled=!1}update(e,t,i,r,s,o,a,l){if(this.u.uTime.value+=e,this.u.uFade.value=t,this.u.uAt.value.copy(i),this.u.uLight.value.setRGB(.55+r*.3,.62+r*.3,.7+r*.3),this.lines.visible=t>.01,!(t<.15))for(this.splashIn-=e*t;this.splashIn<0;){this.splashIn+=.02;const c=o+(Math.random()-.5)*11,u=a+(Math.random()-.35)*7;if(!(u<.2||u>Pi(c)||p0(c,u)<.3&&Math.random()<.55)){s.stoneAt(c,u,this.p,this.n);for(let h=0;h<2;h+=1)l.add(this.p.x,this.p.y,this.p.z,this.n.x+(Math.random()-.5)*1.4,.8+Math.random()*.8,this.n.z*.9+(Math.random()-.5),.22,.045,7,.4,.47,.55)}}}}const As=360,cR=.6,s_=1.4,uR=1.05,o_=.1,hR=.13,a_=1.6,So=[{from:.39,to:.55,ask:"The noon sun is too warm for the snail. Tend beside it to grow some shade.",thanks:"Cool and green. The snail stretches out."},{from:.6,to:.74,ask:"Here comes the heavy rain. Tend beside the snail to shelter it.",thanks:"Rain drums on the fronds. The snail is dry."},{from:.86,to:1.01,ask:"The snail is sleepy. Tend beside it to make it a bed for the night.",thanks:"The snail draws in its horns and sleeps."}];function fR(n){const e=new e0,t=new li(48,16/9,.1,700);n.renderer.toneMappingExposure=1.08;const i=new mC(19),r=new vC;for(const P of Dy)r.wetStreak(P.x,P.v+1.1);const s=yC(n,r),o=new gC(s),a=xC(n,i,s);e.add(i.build(n,_C(n,s)),a.group);const l=wC(n,s);e.add(l.group);const c=new YC(n,e),u=new qC(n,e,c),h=new rR(n,n.quality==="low"?160:420),f=new oR(n,i,h),p=new aR(n),g=new lR(n),M=new bC(n,i),v=new SC(n,i,r,s),d=new JC(n,i,r),m=UC(n,i),_=new FC(n,v),x=new OC(n,v),w=new iR(n,i,r,h),E=new IC(n,i,r,v),y=new DC(n,i);e.add(h.points,f.group,p.mesh,g.lines,M.group,v.group,d.group,m.group,_.group,x.points,w.group,E.group,y.group);const S=tR(n),C=new EC,A=new AC,I=new TC(n),O=new He(.5,.65,.2),H=new He(.8,.6,.25),F=new He(.7,.45,.55),q=new He(.4,.6,.8);let J=0,G=0,W=!1,B=!1,$=!1,j=0,ge=Zt(1),Ve=[],X=Wc.x,te=Wc.v,Re=0,Ee=0,pe=.5,ue=0,fe=0,Z=0,ve=0,ae=0,xe=0,Je=0,ot=0,nt=0,it=-1,Tt=!1,gt=0,It=0,St=9,re=!1,N=0,Ie=Zv("keyboard"),Ne=1,Fe=0,le=0,Qe=0,De=0,Ue=null,L=0,T=0,K=0,he=!1,ce=0;const we=[],Le=new R,ie=new R,oe=new R,Me=new R;let k=0,ne=0,ee=0,Pe=0,Te=7.4,z=0;const Q=P=>{let D=0;for(const U of Ve)D=Math.max(D,U.hard*ct(U.from,U.from+.018,P)*ct(U.to,U.to-.022,P));return D},de=P=>{let D=0;for(const U of Ve)D=Math.max(D,U.hard*ct(U.from-.045,U.from+.005,P)*ct(U.to+.03,U.to-.012,P));return D},Y=P=>Ge((P-X)/9,-.9,.9),ye=P=>{ge=Zt(P);const D=()=>(ge()-.5)*.03,U=.22+D(),me=.6+D()*.6,_e=.8+D()*.4;Ve=[{from:U,to:U+.14,hard:.7},{from:me,to:me+.13,hard:1},{from:_e,to:_e+.05,hard:.42}],r.clear(),v.clear(P+3),w.clear(),E.reset(),y.reset(),o.clear(),C.reset(),A.reset(),I.clear(),f.reset(),p.clear();for(const se of m.list)se.found=!1,se.shine=0;Re=0,Ee=0,pe=.5,ue=0,fe=0,Z=0,ve=0,ae=0,xe=0,Je=0,ot=0,nt=0,it=-1,Tt=!1,gt=0,It=0,St=9,re=!1,N=0,J=0,Ne=1,Fe=0,le=0,Qe=0,De=0,Ue=null,L=0,T=0,K=0,he=!1,ce=0,k=0,ne=0,ee=0,Pe=0},Ye=()=>{M.place(X,te),oe.copy(M.at),Qs(1,!0)},Ae=()=>{ye(5),J=As*.5,Ve=[],X=-5.6,te=5.3,pe=1;for(const[P,D,U]of[[-5.6,5.2,2.1],[-8.3,4.6,1.8],[-3.2,6.1,1.7],[-6.9,2.6,1.5],[-10.8,5.4,1.6],[-1.8,2,1.7],[.4,5.8,1.5],[-13.2,3.2,1.9],[2.6,4.4,1.7],[-4.4,7.4,1.6],[-9.6,7,1.4]])r.grow(P,D,U,1.7,.9),v.bud(P,D,U*.85,11);r.send();for(let P=0;P<120;P+=1)v.update(.05,!0,()=>{});E.showcase(),d.reset(-7.5,4.9),d.met=!0,p.settle(i,ge),$=!0,Ye()},at=()=>{a.thin(qv[n.quality]),l.thin(qv[n.quality]),c.sun.castShadow=n.quality!=="low"},Pt=()=>{j+=1,at(),ye(j*97+13),X=Wc.x,te=Wc.v,d.reset(eh.x,eh.v),r.grow(X,te,1.35,1.6,.75),r.send(),p.settle(i,ge),ee=-.42,z=0,W=!0,B=!1,$=!1,Ye(),S.play("start"),I.say("Dawn. Creep over the stone and moss will follow you.",6)},Nt=(P,D)=>{const U=Math.hypot(D.move.x,D.move.y),me=U>.05?(.62+pe*.42)/U:0,_e=r.coverAt(Ge(X+D.move.x*me,-Pn,Pn),Ge(te+D.move.y*me,.55,Pi(X)-.3)),se=ze(cR,s_,_e)*ze(.72,1,Ge(pe*4,0,1))*(1-ue*.65);Re=ze(Re,D.move.x*se,je(6.5,P)),Ee=ze(Ee,D.move.y*se,je(6.5,P));const Se=X,Oe=te;X=Ge(X+Re*P,-Pn,Pn),te=Ge(te+Ee*P,.55,Pi(X)-.3),X===Se&&(Re=0),te===Oe&&(Ee=0);const Xe=Math.hypot(X-Se,te-Oe);nt+=Xe,Xe>.006&&(Ne=ze(Ne,(X-Se)/Xe,je(5,P)),Fe=ze(Fe,(te-Oe)/Xe,je(5,P))),_e<.6&&(pe=Math.max(0,pe-Xe*.03));const Ze=.5+pe*.42;r.grow(X,te,Ze,P*(Xe>0?3.4:1.2),P*(.12+pe*.55)),Xe>.004&&Math.random()<P*9&&h.add(M.at.x+(Math.random()-.5)*.7,M.at.y+(Math.random()-.5)*.4,M.at.z+.2,(Math.random()-.5)*.4,.25+Math.random()*.3,.25,1.1,.05,.05,O.r*.6,O.g*.6,O.b*.6)},$t=P=>{f.list.forEach(U=>{if(!(Math.hypot(U.place.x-X,U.place.v-te)>uR)){if(!U.reached){U.reached=!0,f.reached+=1,pe=1,r.wave(U.place.x,U.place.v,2.5,1.5),h.burst(U.at,U.normal,34,1.9,.075,2.4,q),S.play("reach",1,Y(U.place.x));const _e=f.list.length-f.reached;o.start(U.place.x,U.place.v,4.2,1.2),M.kick(1,10476799),I.say(_e===0?"Every drip on the wall feeds you now.":"You drink. Moss runs out from the drip.",4)}pe=Math.min(1,pe+P*.4)}});const D=p.take(X,te,.62);if(D&&(xe+=1,pe=Math.min(1,pe+.075),o.start(X,te,1.5,.55),M.kick(.35,10476799),h.burst(D,M.normal,9,1,.055,1.6,q),S.play("dew",1,Y(D.x))),pe=Math.min(1,pe+P*Z*.07),E.toad.settled){const U=E.list[2].place;K+=P,r.grow(U.x,U.v,Math.min(3.4,1.4+K*.05),P*.09,P*.05),Math.hypot(U.x-X,U.v-te)<1.8&&(pe=Math.min(1,pe+P*.4))}},dn=(P,D)=>{if(St+=P,D.pressed("primary")){const _e=Z>.2;if(!_e&&pe<o_)St>5&&(I.say("Buds need water. Drink at a drip or gather dew.",4,!0),St=0),S.play("none"),M.kick(-.45,14286746);else{const se=v.bud(X,te,1.35,_e?8:6);se===0?(St>5&&(I.say(v.full?"The wall holds every flower it can.":"This patch is full. Try some moss with no flowers yet.",4,!0),St=0),S.play("none"),M.kick(-.45,14286746)):(_e||(pe=Math.max(0,pe-o_)),h.burst(M.at,M.normal,12,1.1,.05,.4,O),De+=se,o.start(X,te,2.3,1),M.kick(1,15138714),S.play("bud"),!_e&&!re&&(re=!0,I.say("Buds are set. They will open when it rains.",5)))}}Z>.3&&(It+=P,It>3&&(It=0,v.bud(X,te,1.7,1)));let U=0;const me=v.update(P,Z>.2||J/As>.905,_e=>{U<4&&(U+=1,h.burst(_e,M.normal,4,.6,.05,.2,F))});for(let _e=0;_e<Math.min(me,3);_e+=1)S.play("open",1,Math.random()-.5)},Dn=(P,D,U)=>{let me=-1;So.forEach((Xe,Ze)=>{U>=Xe.from&&U<Xe.to&&(me=Ze)}),me!==it&&(it=me,Tt=!1,fe=0,it>=0&&I.say(d.met?So[it].ask:"Somewhere on the wall a snail is looking for shelter.",7)),d.wanting=it>=0&&!Tt,it<0&&(d.cover=Math.max(0,d.cover-P*.6));const _e=Math.hypot(d.x-X,d.v-te);!d.met&&_e<1.7&&(d.met=!0,S.play("meet"),it<0?I.say("A snail. It follows the green, and its damp trail feeds the moss.",5):I.say(So[it].ask,6));const se=D.held("use"),Se=d.wanting&&_e<2;ue=ze(ue,se?1:0,je(8,P)),se&&Se?(fe=Math.min(1,fe+P/2),d.cover=Math.max(d.cover,fe*.98),r.grow(d.x,d.v,1.2,P*1.6,P*.7),fe>=1&&(Tt=!0,d.cover=1,Je+=1,r.wave(d.x,d.v,1.9,1.3),h.burst(d.at,M.normal,26,1.3,.06,.5,H),S.play("shelter"),o.start(d.x,d.v,3.4,1.2),M.kick(.8,16769696),I.say(So[it].thanks,5,!0))):!Tt&&fe>0&&(fe=Math.max(0,fe-P*.4),d.cover=fe*.98),Ue=null;let Oe=!1;if(se&&!Se){const Xe=pe>.02||Z>.1?1:.35,Ze=E.near(X,te,a_);if(Ze&&Ze.lined<1)Ue=Ze,r.grow(Ze.place.x,Ze.place.v,1.25,P*1.5*Xe,P*.8*Xe),pe=Math.max(0,pe-P*.05),Math.random()<P*16&&h.add(Ze.seat.x+(Math.random()-.5)*1.3,Ze.seat.y-.1,Ze.seat.z+.3,0,.5+Math.random()*.4,.2,.8,.055,.1,O.r,O.g,O.b),E.line(Ze,P/2.6*Xe)&&_i(Ze);else if(Oe=!0,r.grow(X,te,.8+ue*.75,P*1.5*Xe,P*.95*Xe),le+=P/1.8*Xe,le>=1){le=0;const We=w.raise(X,te,.8,1.55);We?(Qe+=1,w.raised=Qe,pe=Math.max(0,pe-hR),o.start(We.x,We.v,1.6,1),M.kick(.6,16767370),S.play("raise")):St>5&&(St=0,I.say("No room for more stalks here. Creep over the ripe ones.",4,!0))}}Oe||(le=Math.max(0,le-P*1.5)),d.update(P,X,te,n.reducedMotion),d.met&&!d.wanting&&r.grow(d.x,d.v,.55,P*.7,P*.35)},_i=P=>{r.wave(P.place.x,P.place.v,2.7,1.5),o.start(P.place.x,P.place.v,3.8,1.3),h.burst(P.seat,M.normal,30,1.5,.065,.5,H),M.kick(.8,16769696),S.play("line",1,Y(P.place.x));const D=P.kind==="bee"?`The hollow is lined. A bee will come when ${Hp} flowers are open round it.`:P.kind==="wren"?"The hollow is lined. Something small and brown has noticed.":"The hollow is lined. A toad will come with the afternoon rain, or at dusk.";I.say(D,5.5,!0)},xi=(P,D)=>{L-=P,L<0&&(L=.22,w.seek(X,te,Ne,Fe,E.bare,Math.tan(t.fov*Math.PI/360)*Te*t.aspect-.6)),D.pressed("secondary")&&(w.held>0?(w.release(Le.copy(M.at).addScaledVector(M.normal,.4)),o.start(X,te,1.9,.9),h.burst(Le,M.normal,14,1.3,.05,.3,H),M.kick(1.1,16767370),S.play("spore",1,Y(w.aim.x)),L=0,he||(he=!0,I.say("Away it goes. New moss comes up where it lands.",4.5))):(St>4&&(St=0,I.say(`No spores in hand. Hold ${Ie.tend} on moss to raise some.`,4,!0)),S.play("none"),M.kick(-.45,16767370)));const U=w.gather(X,te,.85);U&&(h.burst(U,M.normal,20,1.2,.055,.5,H),o.start(X,te,1.7,.8),M.kick(.6,16767370),S.play("gather",1,Y(U.x)),w.held>=rl&&I.say(`You hold all the spores you can. Press ${Ie.spores} to send them out.`,4)),w.update(P,X,te,Z<.1,n.reducedMotion,Gt)},Gt=(P,D,U,me)=>{r.grow(P,D,.8,.7,.5),r.wave(P,D,1.55,1.5),o.start(P,D,2.8,1.2),h.burst(U,me,22,1.4,.06,.8,H),S.play("land",1,Y(P));const _e=E.near(P,D,1);_e&&E.line(_e,.5)&&_i(_e)},Un={arrived(P){W&&(h.burst(P.seat,M.normal,26,1.5,.06,.4,H),o.start(P.place.x,P.place.v,4.5,1.3),S.play("guest",1,Y(P.place.x)*.6),I.say(P.kind==="bee"?"A bumblebee moves in. It will open buds for you, even in the dry.":P.kind==="wren"?"A wren moves in. It will carry spores to bare stone for you.":"A toad moves in and keeps a pool here. Drink from it when you like.",6,!0))},beeVisit(P,D,U,me){if(W)if(me){const _e=v.wake(P,D,1.3,4);h.burst(U,M.normal,10,.9,.055,.2,H),o.start(P,D,1.8,.8);for(let se=0;se<Math.min(_e,3);se+=1)S.play("open",1,Y(P))}else v.bud(P,D,.95,2),h.burst(U,M.normal,5,.6,.045,.2,H)},wrenSow(P,D,U,me){r.grow(P,D,.7,.7,.4),r.wave(P,D,1.4,1.4),o.start(P,D,2.4,1),h.burst(U,me,14,1.1,.055,.6,H),S.play("land",Ge(1-Math.abs(P-X)/14,.15,.6),Y(P))},wrenSing(P){S.play("wren",Ge(1.1-Math.abs(P-X)/16,.12,1),Y(P))},toadCroak(P){S.play("toad",Ge(1.1-Math.abs(P-X)/14,.08,1),Y(P))}},ii=P=>{m.list.forEach(D=>{!D.found&&Math.hypot(D.place.x-X,D.place.v-te)<1&&(D.found=!0,D.shine=1,ot+=1,h.burst(D.at,M.normal,18,1.1,.055,.6,H),S.play("find",1,Y(D.place.x)),o.start(D.place.x,D.place.v,2.2,.9),M.kick(.6,16769696),I.say(D.line,6)),D.shine=Math.max(0,D.shine-P*.6),D.piece.scale.setScalar(1.1+(n.reducedMotion?0:Math.sin(D.shine*Math.PI)*.35))})},Fn=()=>{N=Math.max(N,Math.floor(r.share*1e3)+f.reached*60+v.opened*3+Je*120+ot*50+xe*2+w.sown*12+E.lined*80+E.guests*120+C.met*200)},ri=P=>{const D=C.update(P,{drips:f.reached,flowers:v.opened,guests:E.guests,shelters:Je,green:r.share*100});D&&(I.say(C.met===C.list.length?"That was the last of the aims. The rest of the day is yours.":`${D.label}: done.`,4),S.play("aim"),M.kick(1.2,16769696),o.start(X,te,6,1.3),h.burst(M.at,M.normal,40,2,.065,.6,H))},Vl=(P,D)=>{const U=E.list[2],me=E.near(X,te,a_);n.hud.objective(A.line(P,{t:D,raining:Z>.2,travelled:nt,drips:f.reached,raised:Qe,gathered:w.gathered,held:w.held,sown:w.sown,budded:De,snail:d.met?d.wanting?"wants":"fine":Math.hypot(d.x-X,d.v-te)<11?"close":"unmet",atHollow:me!==null&&me.lined<1,beeWants:E.beeBuds,toadWaits:U.lined>=1&&!U.taken&&E.lined===E.list.length,hidden:m.list.length-ot,aims:C.list},Ie)),n.hud.meter("water","Water",pe),n.hud.meter("spores","Spores",w.held/rl),n.hud.counter("hour","Time",NC(D)),n.hud.counter("aims","Aims",`${C.met}/${C.list.length}`),n.hud.counter("green","Green",`${Math.floor(r.share*100)}%`),n.hud.counter("flowers","Flowers",`${v.opened}`),we.length=0;const _e=A.hint;let se=-1,Se=1e9;f.list.forEach((wt,At)=>{if(wt.reached)return;const vt=Math.hypot(wt.place.x-X,wt.place.v-te);vt<Se&&(Se=vt,se=At)});const Oe=w.held<rl?w.nearest(X,te):null;_e==="stalk"&&Oe&&we.push({kind:"stalk",at:ie.copy(Oe.at).setY(Oe.at.y+.85).clone(),strong:!0}),se>=0&&we.push({kind:"drip",at:f.list[se].from,strong:_e==="drip"});const Xe=Math.hypot(d.x-X,d.v-te);(d.wanting&&fe<=0||!d.met&&Xe<9||d.met&&Xe>6)&&we.push({kind:"snail",at:d.above(Le),strong:_e==="snail"||d.wanting});let Ze=null,We=_e==="hollow"?99:8;for(const wt of E.list){const At=wt.lined<1||wt.kind==="bee"&&!wt.taken,vt=Math.hypot(wt.place.x-X,wt.place.v-te);At&&vt<We&&(We=vt,Ze=wt)}Ze&&Ue===null&&we.push({kind:"hollow",at:Ze.sign,strong:_e==="hollow"}),we.length>3&&(we.length=3);let lt=null;fe>0&&!Tt?lt={at:d.at,fill:fe}:Ue?lt={at:Ue.seat,fill:Ue.lined}:le>.06&&(lt={at:M.at,fill:le}),VC(n.hud.canvas,n.hud.layout(),{camera:t,signs:we,aims:C.list,t:D,showers:Ve,time:G,calm:n.reducedMotion,ring:lt})};function Qs(P,D){const U=p0(X,te);ie.copy(M.at).addScaledVector(M.normal,.35),ie.x+=Ge(Re*.45,-.8,.8)-z,ie.y+=ze(.25,.1,U),oe.lerp(ie,D?1:je(3.6,P));const me=.088*Math.cos(X*.11);let _e=Ge(k+ee-me,-1.25,1.25),se=Ge(ze(.1,.52,U)+ne,-.22,1.15);const Se=Te*ze(1,.94,U)*(1+ce*.75);se=ze(se,.16,ce);for(let Oe=0;Oe<9;Oe+=1){Me.set(Math.sin(_e)*Math.cos(se),Math.sin(se),Math.cos(_e)*Math.cos(se));let Xe=!1;for(let Ze=1.1;Ze<Se&&!Xe;Ze+=.55)Xe=pC(ie.copy(oe).addScaledVector(Me,Ze),.42);if(!Xe)break;_e*=.84,se=Math.min(1.15,se+.07)}Me.multiplyScalar(Se).add(oe),Me.y=Math.max(.55,Me.y),t.position.lerp(Me,D?1:je(9,P)),t.lookAt(oe)}const Cr=(P,D)=>{G+=P,s.uTime.value=G,s.uWet.value=ze(s.uWet.value,Math.min(1,Z*1.3),je(Z>.1?.7:.16,P)),r.update(P,Z);let U=0;for(const se of Ve)U=Math.max(U,ct(se.to-.02,se.to,D)*ct(se.to+.085,se.to+.03,D)*se.hard);ae=ze(ae,Math.min(1,U*1.5),je(.8,P)),c.update(P,D,ve,ae,oe),u.update(P,ve),gs.uRain.value=ve,gs.uDusk.value=c.dusk,gs.uTime.value=G%61,l.update(c.dusk,s.uWet.value),o.update(P,n.reducedMotion),v.light(c.dusk),E.update(P,{clock:G,t:D,rain:Z,calm:n.reducedMotion,x:X,v:te},Un),y.update(P,G,D,Z,s.uWet.value,M.at,n.reducedMotion,{direction:c.direction,sun:c.sun.color,haze:c.fog.color,clear:1-ve}),M.update(P,{x:X,v:te,vx:Re,vv:Ee,water:pe,tending:ue,rain:Z,calm:n.reducedMotion},c.dusk),f.update(P,Z,se=>{const Se=f.list[se],Oe=Ge(1-Math.hypot(Se.place.x-X,Se.place.v-te)/11,0,1);Oe>.02&&S.play("drip",Oe*Oe,Y(Se.place.x))}),p.update(P),g.update(P,Z,t.position,c.light,i,X,te,h),h.update(P),_.update(P,G,(1-ve)*(1-c.dusk)*ct(.04,.12,D),M.at),x.update(G,c.dusk);let me=0,_e=X;for(const se of f.list){const Se=Ge(1.15-Math.hypot(se.place.x-X,se.place.v-te)/5,0,1)*(se.reached?1:.45);Se>me&&(me=Se,_e=se.place.x)}if(E.toad.settled){const se=E.list[2].place,Se=Ge(1.1-Math.hypot(se.x-X,se.v-te)/5,0,1);Se>me&&(me=Se,_e=se.x)}S.update(P,{t:D,rain:Z,water:me,waterPan:Y(_e),dusk:c.dusk,growing:ue,speed:Ge(Math.hypot(Re,Ee)/s_,0,1),share:r.share,hum:E.bee.hum*Ge(1.2-E.bee.group.position.distanceTo(M.at)/9,0,1),humPan:Y(E.bee.group.position.x)})},Ih=()=>{W=!1,B=!0,Fn(),Wf(n.hud.canvas),S.play("evening"),I.clear();const P=Math.max(1,Math.round(r.share*100)),D=E.list.filter(se=>se.taken).map(se=>se.kind),U=D.length===0?"The hollows are quiet tonight.":D.length===1?`The ${D[0]} is home.`:D.length===2?`The ${D[0]} and the ${D[1]} are home.`:"The bee, the wren and the toad are home.",me=it===So.length-1&&Tt?" The snail is asleep in the moss.":"",_e=w.sown===0?"":` You sent out ${w.sown} ${w.sown===1?"spore":"spores"}.`;n.end({won:!0,title:"Dusk settles on the wall",reason:`${U}${me}${_e}`,results:[{label:"Aims met",value:`${C.met} of ${C.list.length}`},{label:"Wall green",value:`${P}%`},{label:"Flowers opened",value:`${v.opened}`},{label:"Drips",value:`${f.reached} of ${f.list.length}`},{label:"Snail sheltered",value:`${Je} of ${So.length}`},{label:"Old things found",value:`${ot} of ${m.list.length}`}]})},gs={tDiffuse:{value:null},uRain:{value:0},uDusk:{value:0},uTime:{value:0}},Wl=new Rn({uniforms:gs,vertexShader:"varying vec2 vUv; void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 ); }",fragmentShader:`uniform sampler2D tDiffuse; uniform float uRain; uniform float uDusk; uniform float uTime; varying vec2 vUv;
      void main() {
        vec3 c = texture2D( tDiffuse, vUv ).rgb;
        float grey = dot( c, vec3( 0.299, 0.587, 0.114 ) );
        c = mix( vec3( grey ), c, 1.05 - uRain * 0.16 );
        c *= mix( vec3( 1.015, 1.0, 0.975 ), vec3( 0.965, 0.995, 1.04 ), max( uRain, uDusk * 0.7 ) );
        c = mix( c, c * c * ( 3.0 - 2.0 * c ), 0.12 );
        vec2 off = vUv - 0.5;
        c *= 1.0 - smoothstep( 0.28, 0.95, dot( off, off ) * 2.2 ) * 0.26;
        c += ( fract( sin( dot( gl_FragCoord.xy + uTime, vec2( 12.9898, 78.233 ) ) ) * 43758.5453 ) - 0.5 ) / 160.0;
        gl_FragColor = vec4( c, 1.0 );
      }`}),Li=new Ce;let Ii=null,Xl="";const Yl=P=>{if(n.quality==="low"){P.render(e,t);return}if(P.getDrawingBufferSize(Li),!Ii){const U=new $n(Li.x,Li.y,{type:qn,samples:4});Ii=new aC(P,U),Ii.addPass(new cC(e,t)),Ii.addPass(new ra(new Ce(Li.x/2,Li.y/2),.26,.65,1.05)),Ii.addPass(new lC),Ii.addPass(new Ty(Wl))}const D=`${Li.x}x${Li.y}`;D!==Xl&&(Xl=D,Ii.setPixelRatio(1),Ii.setSize(Li.x,Li.y)),Ii.render()},b=(P,D)=>{const U=D/Math.max(1,P);t.fov=U>1.2?62:U>.8?55:48,Te=U>1.2?8.4:7.4,t.updateProjectionMatrix()},V=()=>({score:N,progress:Ge(J/As,0,1),health:1,stats:{water:Math.round(pe*100),greenPercent:Math.floor(r.share*1e3)/10,dripsReached:f.reached,dripsTotal:f.list.length,budsWaiting:v.buds,flowersOpen:v.opened,snailMet:d.met?1:0,snailSheltered:Je,thingsFound:ot,dewGathered:xe,sporesHeld:w.held,sporesGathered:w.gathered,sporesSown:w.sown,stalksRaised:Qe,hollowsLined:E.lined,guests:E.guests,aimsMet:C.met,aimsTotal:C.list.length,dayHour:Math.round((6+J/As*15)*100)/100,raining:Z>.2?1:0,distance:Math.round(nt*10)/10,wallX:Math.round(X*100)/100,wallUp:Math.round(te*100)/100}});return at(),Ae(),{scene:e,camera:t,start:Pt,update(P,D){if(!W)return;J=Math.min(As,J+P);const U=J/As;for(Ie=Zv(D.device),ce=ct(.972,1,U),Z=Q(U),ve=de(U),Nt(P,D),$t(P),dn(P,D),Dn(P,D,U),xi(P,D),ii(P),Ve.forEach((se,Se)=>{gt===Se*2&&U>se.from&&(p.dry(),gt+=1),gt===Se*2+1&&U>se.to-.01&&(p.settle(i,ge),gt+=1)});T<Vf.length&&U>Vf[T].t;)I.say(Vf[T].line,5),T+=1;ri(P),Fn();const me=Math.abs(D.look.x)+Math.abs(D.look.y)>4e-4;k=Ge(k-D.look.x,-1.25,1.25),ne=Ge(ne-D.look.y,-.6,.75),Pe=me?0:Pe+P;const _e=Math.hypot(Re,Ee);Pe>3.5&&_e>.25&&(k=ze(k,0,je(.7,P)),ne=ze(ne,0,je(.7,P))),ee=ze(ee,_e>.25?Ge(-Re*.55,-.46,.46):ee,je(.9,P)),Qs(P,!1),Cr(P,U),Vl(P,U),I.update(P),J>=As&&Ih()},idle(P){!B&&!$&&(W=!1,Wf(n.hud.canvas),Ae()),B&&Wf(n.hud.canvas),Z=0,ve=ze(ve,.03,je(.5,P)),Re=0,Ee=0,ue=0;const D=n.reducedMotion?0:G;k=ze(k,B?Math.sin(D*.07)*.5:-.62+Math.sin(D*.08)*.26,je(.8,P)),ne=ze(ne,B?.12:.02+Math.sin(D*.06)*.06,je(.8,P)),ee=ze(ee,0,je(.6,P)),z=ze(z,t.aspect>1.1?2.4:0,je(1.2,P)),v.update(P,!1,()=>{}),w.update(P,X,te,!1,n.reducedMotion,Gt),d.update(P,X,te,n.reducedMotion),Qs(P,!1),Cr(P,B?1:.775)},snapshot:V,render:Yl,resize:b}}const dR={title:"Moss",tagline:"One slow day on an old stone wall",briefing:"You are a patch of moss, and you have one day. Creep to the drips and drink, set buds that bloom in the rain, send spores to bare stone, and shelter a snail from the weather. The day ends at dusk, and nothing here can go wrong.",theme:{accent:"#c3dc6e",ink:"#f4f1e2",surface:"#141c12"},actions:{primary:"Bloom",secondary:"Spores",use:"Tend"},setup:fR},pR=["primary","secondary","jump","dash","use"],l_=[["Move","W A S D or arrow keys"],["Look","Mouse, or I J K L"]],c_={primary:{keyboard:"Left mouse button or F",controller:"Right trigger"},secondary:{keyboard:"Right mouse button or G",controller:"Left trigger"},jump:{keyboard:"Space",controller:"A"},dash:{keyboard:"Shift",controller:"B"},use:{keyboard:"E",controller:"X"}},Yc={KeyF:"primary",KeyG:"secondary",Space:"jump",ShiftLeft:"dash",ShiftRight:"dash",KeyE:"use"},mR={7:"primary",6:"secondary",0:"jump",1:"dash",2:"use"},Kf=56,gR=.16;class vR{constructor(e){this.options=e,this.move={x:0,y:0},this.look={x:0,y:0},this.device="keyboard",this.keys=new Set,this.mouseButtons=new Set,this.touchHeld=new Set,this.tapped=new Set,this.lookPending={x:0,y:0},this.heldNow=new Set,this.heldBefore=new Set,this.stickId=null,this.stickOrigin={x:0,y:0},this.stickVector={x:0,y:0},this.lookTouches=new Map,this.padPauseHeld=!1,this.sawTouch=!1;const{surface:t}=e;window.addEventListener("keydown",r=>{if(r.code==="Escape"||r.code==="KeyP"){e.onPause();return}this.keys.add(r.code),this.tapped.add(r.code),this.device="keyboard",(r.code.startsWith("Arrow")||r.code==="Space")&&r.preventDefault()}),window.addEventListener("keyup",r=>this.keys.delete(r.code)),window.addEventListener("blur",()=>this.releaseAll()),t.addEventListener("contextmenu",r=>r.preventDefault()),window.addEventListener("pointerdown",r=>{r.pointerType==="touch"&&!this.sawTouch&&(this.sawTouch=!0,this.device="touch",e.onTouch())},!0),t.addEventListener("pointerdown",r=>{if(r.pointerType==="touch"){this.sawTouch||(this.sawTouch=!0,e.onTouch()),this.device="touch";const s=t.getBoundingClientRect();this.stickId===null&&r.clientX-s.left<s.width*.45?(this.stickId=r.pointerId,this.stickOrigin={x:r.clientX,y:r.clientY},this.stickVector={x:0,y:0},e.onStick({x:r.clientX-s.left,y:r.clientY-s.top,dx:0,dy:0})):this.lookTouches.set(r.pointerId,{x:r.clientX,y:r.clientY})}else this.device="keyboard",this.mouseButtons.add(r.button);try{t.setPointerCapture(r.pointerId)}catch{}}),t.addEventListener("pointermove",r=>{if(r.pointerType==="touch")if(r.pointerId===this.stickId){const s=r.clientX-this.stickOrigin.x,o=r.clientY-this.stickOrigin.y,a=Math.hypot(s,o)||1,l=Math.min(a,Kf);this.stickVector={x:s/a*(l/Kf),y:-o/a*(l/Kf)};const c=t.getBoundingClientRect();e.onStick({x:this.stickOrigin.x-c.left,y:this.stickOrigin.y-c.top,dx:s/a*l,dy:o/a*l})}else{const s=this.lookTouches.get(r.pointerId);s&&(this.lookPending.x+=(r.clientX-s.x)*.006,this.lookPending.y-=(r.clientY-s.y)*.006,this.lookTouches.set(r.pointerId,{x:r.clientX,y:r.clientY}))}else(document.pointerLockElement===t||this.mouseButtons.size>0)&&(this.lookPending.x+=r.movementX*.0024,this.lookPending.y-=r.movementY*.0024)});const i=r=>{r.pointerType==="touch"?(r.pointerId===this.stickId&&(this.stickId=null,this.stickVector={x:0,y:0},e.onStick(null)),this.lookTouches.delete(r.pointerId)):this.mouseButtons.delete(r.button)};t.addEventListener("pointerup",i),t.addEventListener("pointercancel",i)}setTouchAction(e,t){this.device="touch",t?this.touchHeld.add(e):this.touchHeld.delete(e)}releaseAll(){this.keys.clear(),this.tapped.clear(),this.mouseButtons.clear(),this.touchHeld.clear(),this.stickId=null,this.stickVector={x:0,y:0},this.lookTouches.clear(),this.lookPending={x:0,y:0},this.options.onStick(null)}beginFrame(e){var f,p;const t=this.keys;let i=(t.has("KeyD")||t.has("ArrowRight")?1:0)-(t.has("KeyA")||t.has("ArrowLeft")?1:0),r=(t.has("KeyW")||t.has("ArrowUp")?1:0)-(t.has("KeyS")||t.has("ArrowDown")?1:0),s=this.lookPending.x+((t.has("KeyL")?1:0)-(t.has("KeyJ")?1:0))*2.2*e,o=this.lookPending.y+((t.has("KeyI")?1:0)-(t.has("KeyK")?1:0))*1.6*e;this.lookPending={x:0,y:0};const a=new Set(this.touchHeld);for(const g of t)Yc[g]&&a.add(Yc[g]);for(const g of this.tapped)Yc[g]&&a.add(Yc[g]);this.tapped.clear(),this.mouseButtons.has(0)&&a.add("primary"),this.mouseButtons.has(2)&&a.add("secondary"),i+=this.stickVector.x,r+=this.stickVector.y;let l=[];try{typeof navigator.getGamepads=="function"&&(l=navigator.getGamepads())}catch{}let c=!1;for(const g of l){if(!g||!g.connected)continue;const M=w=>Math.abs(g.axes[w]??0)>gR?g.axes[w]:0,v=M(0),d=M(1),m=M(2),_=M(3);let x=v!==0||d!==0||m!==0||_!==0;i+=v,r-=d,s+=m*2.6*e,o-=_*1.8*e;for(const[w,E]of Object.entries(mR))(f=g.buttons[Number(w)])!=null&&f.pressed&&(a.add(E),x=!0);(p=g.buttons[9])!=null&&p.pressed&&(c=!0),x&&(this.device="gamepad")}c&&!this.padPauseHeld&&this.options.onPause(),this.padPauseHeld=c;const u=Math.hypot(i,r);u>1&&(i/=u,r/=u);const h=this.options.sensitivity();this.move={x:i,y:r},this.look={x:s*h,y:o*h*(this.options.invertY()?-1:1)},this.heldBefore=this.heldNow,this.heldNow=a}held(e){return this.heldNow.has(e)}pressed(e){return this.heldNow.has(e)&&!this.heldBefore.has(e)}}const _R=[],Zf={items:_R},u_=Zf==null?void 0:Zf.items,v0=(Array.isArray(u_)?u_:[]).filter(n=>!!n&&typeof n.id=="string"&&typeof n.kind=="string"),xR=new Set(v0.map(n=>n.id)),h_=v0.some(n=>n.kind==="coin"),qc={volume:.8,sensitivity:1,invertY:!1,quality:"high",reducedMotion:!1},yR={low:1,medium:1.5,high:2},MR={low:1e6,medium:16e5,high:16e5},Vp=new Set,zn=n=>(n&&Vp.size<4e3&&Vp.add(n.slice(0,300)),n);Object.defineProperty(window,"__shownText",{value:()=>[...Vp],writable:!1,configurable:!1});function ke(n,e={},t=[]){const i=document.createElement(n);for(const[r,s]of Object.entries(e))r==="text"?i.textContent=String(s):r==="onclick"?i.addEventListener("click",s):r==="oninput"?i.addEventListener("input",s):s!==!1&&s!==null&&s!==void 0&&i.setAttribute(r,s===!0?"":String(s));for(const r of t)r&&i.append(r);return i}async function SR(n,e){var Te;await rM();let t={...qc},i={},r=0;try{const z=JSON.parse(Mn.loadSaved()||"{}");if(z&&typeof z=="object"){const Q=z.settings||{};t={volume:typeof Q.volume=="number"?Math.min(1,Math.max(0,Q.volume)):qc.volume,sensitivity:typeof Q.sensitivity=="number"?Math.min(3,Math.max(.2,Q.sensitivity)):qc.sensitivity,invertY:Q.invertY===!0,quality:["low","medium","high"].includes(Q.quality)?Q.quality:qc.quality,reducedMotion:typeof Q.reducedMotion=="boolean"?Q.reducedMotion:window.matchMedia("(prefers-reduced-motion: reduce)").matches},z.store&&typeof z.store=="object"&&(i=z.store),typeof z.best=="number"&&Number.isFinite(z.best)&&(r=Math.max(0,Math.floor(z.best)))}}catch{}const s=()=>Mn.save(JSON.stringify({settings:t,store:i,best:r})),o=new URLSearchParams(window.location.search),a=o.has("preview"),l=o.has("still"),c=ke("canvas",{id:"toki-view",tabindex:0}),u=ke("canvas",{id:"toki-hud-canvas"}),h=ke("div",{class:"toki-objective"}),f=ke("div",{class:"toki-meters"}),p=ke("div",{class:"toki-counters"}),g=ke("div",{class:"toki-say",role:"status"}),M=ke("div",{class:"toki-crosshair",hidden:!0}),v=ke("div",{class:"toki-say-room"},[g]),d=ke("div",{id:"toki-hud"},[h,f,p,v,M]),m=ke("div",{class:"toki-safe"}),_=ke("div",{class:"toki-stick",hidden:!0},[ke("div",{class:"toki-knob"})]),x=ke("div",{class:"toki-touch-buttons",hidden:!0}),w=ke("button",{id:"toki-pause-button",type:"button","aria-label":"Pause",text:"II",hidden:!0,onclick:()=>St()}),E=ke("div",{id:"toki-screen",hidden:!0}),y=ke("div",{id:"toki-shell"},[c,u,d,_,x,w,E,m]);y.style.setProperty("--accent",n.theme.accent),y.style.setProperty("--ink",n.theme.ink),y.style.setProperty("--surface",n.theme.surface),e.replaceChildren(y),document.title=n.title;const S=new nC({canvas:c,antialias:t.quality!=="low",powerPreference:"high-performance"});S.shadowMap.enabled=t.quality!=="low",S.shadowMap.type=C1,S.toneMapping=xh,S.info.autoReset=!1;let C=1,A=0,I=!1;const O=()=>{const z=Math.max(1,(e.clientWidth||1)*(e.clientHeight||1)),Q=Math.sqrt(MR[t.quality]/z),de=Math.min(window.devicePixelRatio||1,yR[t.quality],Q)*C;Math.abs(de-S.getPixelRatio())>.01&&S.setPixelRatio(de)};O();const H=new AudioContext,F=H.createGain(),q=H.createAnalyser();q.fftSize=512,F.gain.value=t.volume,F.connect(q),q.connect(H.destination);const J=new Float32Array(q.fftSize);let G=0;const W=new Map,B=new Map;let $=0,j=null,ge=!1;const Ve=[],X=()=>{const z=y.getBoundingClientRect(),Q=e.clientWidth||1,de=e.clientHeight||1,Y=Fn=>{const ri=Fn.getBoundingClientRect();return ri.width<1||ri.height<1?null:Object.freeze({left:Math.floor(ri.left-z.left),top:Math.floor(ri.top-z.top),right:Math.ceil(ri.right-z.left),bottom:Math.ceil(ri.bottom-z.top)})},ye=window.getComputedStyle(m),Ye=Fn=>Math.max(0,Math.round(parseFloat(Fn)||0)),Ae=Object.freeze({top:Ye(ye.paddingTop),right:Ye(ye.paddingRight),bottom:Ye(ye.paddingBottom),left:Ye(ye.paddingLeft)}),at=window.getComputedStyle(y).getPropertyValue("--toki-shape").trim(),Pt=Y(h),Nt=Y(f),$t=Y(p),dn=Y(v),Dn=Y(x),_i=Y(w);let xi=Ae.left,Gt=Ae.top,Un=Q-Ae.right,ii=de-Ae.bottom;for(const Fn of[Pt,_i,$t,Nt,dn])Fn&&(Fn.top+Fn.bottom<de?Gt=Math.max(Gt,Fn.bottom):ii=Math.min(ii,Fn.top));return Dn&&Dn.top<ii&&Dn.bottom>Gt&&((Dn.left-xi)*(ii-Gt)>=(Un-xi)*(Dn.top-Gt)?Un=Math.min(Un,Dn.left):ii=Dn.top),Un=Math.max(xi,Un),ii=Math.max(Gt,ii),Object.freeze({width:Q,height:de,shape:at==="upright"||at==="short"?at:"wide",touch:!w.hidden,inset:Ae,objective:Pt,meters:Nt,counters:$t,say:dn,actions:Dn,pause:_i,free:Object.freeze({left:xi,top:Gt,right:Un,bottom:ii})})},te={layout(){return j??(j=X())},onLayout(z){typeof z=="function"&&Ve.length<8&&Ve.push(z)},objective(z){h.textContent!==z&&(j=null),h.textContent=zn(z),h.hidden=!z},meter(z,Q,de){let Y=W.get(z);if(de===null){Y==null||Y.row.remove(),W.delete(z),j=null;return}if(!Y){j=null;const ye=ke("div",{class:"toki-meter-fill"}),Ye=ke("div",{class:"toki-meter"},[ke("span",{text:zn(Q)}),ke("div",{class:"toki-meter-track"},[ye])]);f.append(Ye),Y={row:Ye,fill:ye},W.set(z,Y)}Y.fill.style.width=`${Math.round(Math.min(1,Math.max(0,de))*100)}%`},counter(z,Q,de){let Y=B.get(z);if(de===null){Y==null||Y.row.remove(),B.delete(z),j=null;return}if(!Y){j=null;const ye=ke("strong"),Ye=ke("div",{class:"toki-counter"},[ke("span",{text:zn(Q)}),ye]);p.append(Ye),Y={row:Ye,value:ye},B.set(z,Y)}Y.value.textContent!==de&&((Y.value.textContent||"").length!==de.length&&(j=null),Y.value.textContent=zn(de))},say(z,Q=4){g.textContent=zn(z),g.hidden=!z,j=null,window.clearTimeout($),z&&($=window.setTimeout(()=>{g.hidden=!0,j=null},Q*1e3))},crosshair(z){M.hidden=!z},canvas:u},Re=()=>{var z;te.objective("");for(const Q of[...W.keys()])te.meter(Q,"",null);for(const Q of[...B.keys()])te.counter(Q,"",null);te.say(""),te.crosshair(!1),(z=u.getContext("2d"))==null||z.clearRect(0,0,u.width,u.height)};let Ee=a?"preview":"title",pe=!1,ue={title:"",reason:"",results:[],newBest:!1};const fe=(z,Q)=>typeof z=="string"||typeof z=="number"?String(z).replace(/\s+/g," ").trim().slice(0,Q):"",Z={renderer:S,audio:{ctx:H,out:F},hud:te,owns:z=>xR.has(z)&&Mn.owns(z),get quality(){return t.quality},get reducedMotion(){return t.reducedMotion},canvas2d(z,Q){const de=document.createElement("canvas");return de.width=Math.max(1,Math.min(4096,Math.floor(z))),de.height=Math.max(1,Math.min(4096,Math.floor(Q))),de},end(z){if(Ee!=="playing")return;Ee="ended",pe=!!(z!=null&&z.won),ae.releaseAll(),ot();const Q=Math.max(0,Math.floor(nt.snapshot().score||0)),de=(Array.isArray(z==null?void 0:z.results)?z.results:[]).slice(0,6).map(ye=>({label:fe(ye==null?void 0:ye.label,24),value:fe(ye==null?void 0:ye.value,24)})).filter(ye=>ye.label&&ye.value),Y=Q>r;Y&&(r=Q,s()),ue={title:fe(z==null?void 0:z.title,40),reason:fe(z==null?void 0:z.reason,160),results:de,newBest:Y},Mn.gameOver(Q,pe),he("ended")},store:{get:z=>i[z],set(z,Q){z.length>32||Object.keys(i).length>=16&&!(z in i)||(i[z]=typeof Q=="string"?Q.slice(0,120):Q,s())}}};if(a){const z=(o.get("preview")||"").split(",").filter(Boolean);Mn.setOwnedForPreview(z),d.hidden=!0;const Q=new e0;Q.background=new He(1645345),Q.add(new hy(14673663,2105898,1.1));const de=new Op(16777215,2.4);de.position.set(3,5,4),de.castShadow=!0,Q.add(de);const Y=new Op(10467327,1.2);Y.position.set(-4,2,-3),Q.add(Y);const ye=new Ke(new cs(1.6,48),new et({color:2369070,roughness:.9}));ye.rotation.x=-Math.PI/2,ye.receiveShadow=!0,Q.add(ye);const Ye=n.preview?n.preview(Z,z):new ft,Ae=new ps().setFromObject(Ye),at=Ae.getSize(new R),Pt=Ae.getCenter(new R),Nt=1.5/Math.max(at.x,at.y,at.z,.001),$t=new ft;Ye.position.sub(Pt),$t.add(Ye),$t.scale.setScalar(Nt),$t.position.y=at.y*Nt/2+.02,Q.add($t);const dn=new li(38,1,.1,50);dn.position.set(2.1,1.5,2.6),dn.lookAt(0,.7,0);const Dn=()=>{const Gt=e.clientWidth||1,Un=e.clientHeight||1;S.setSize(Gt,Un,!1),dn.aspect=Gt/Un,dn.updateProjectionMatrix()};new ResizeObserver(Dn).observe(e),Dn();let _i=0;const xi=Gt=>{l||($t.rotation.y=Gt*6e-4),S.info.reset(),S.render(Q,dn),_i+=1,Mn.report({phase:"preview",score:0,progress:0,health:1,stats:{},tick:_i,runSeconds:0,fps:0,triangles:S.info.render.triangles,drawCalls:S.info.render.calls,shadows:!0,look:Zc,audioPeak:0,camera:[dn.position.x,dn.position.y,dn.position.z],yaw:0,pitch:0,device:"keyboard"}),_i===3&&Mn.ready(),window.requestAnimationFrame(xi)};window.requestAnimationFrame(xi);return}const ve=pR.filter(z=>typeof n.actions[z]=="string"),ae=new vR({surface:c,sensitivity:()=>t.sensitivity,invertY:()=>t.invertY,onPause:()=>{Ee==="playing"?St():Ee==="paused"&&Ne==="pause"&&re()},onTouch:()=>{Fe=!0,le()},onStick:z=>{_.hidden=!z,z&&(_.style.left=`${z.x}px`,_.style.top=`${z.y}px`,_.firstElementChild.style.transform=`translate(${z.dx}px, ${z.dy}px)`)}});for(const z of ve){const Q=ke("button",{type:"button",class:`toki-touch toki-touch-${z}`,text:zn(n.actions[z])}),de=Y=>ye=>{ye.preventDefault(),ae.setTouchAction(z,Y)};Q.addEventListener("pointerdown",de(!0));for(const Y of["pointerup","pointercancel","pointerleave"])Q.addEventListener(Y,de(!1));x.append(Q)}let xe=!1;const Je=()=>{var z;if(ae.device==="keyboard")try{const Q=c.requestPointerLock();(z=Q==null?void 0:Q.catch)==null||z.call(Q,()=>{})}catch{}},ot=()=>{document.pointerLockElement&&document.exitPointerLock(),xe=!1};document.addEventListener("pointerlockchange",()=>{document.pointerLockElement===c?xe=!0:xe&&Ee==="playing"&&(xe=!1,St())}),document.addEventListener("visibilitychange",()=>{document.hidden&&Ee==="playing"&&St()}),c.addEventListener("pointerdown",z=>{window.focus(),Ee==="playing"&&z.pointerType==="mouse"&&Je()});const nt=n.setup(Z),it={};for(const z of n.options||[])it[z.id]=((Te=z.choices[0])==null?void 0:Te.id)??"";let Tt=0,gt=0;const It=()=>{Re(),ae.releaseAll(),nt.start({...it}),Tt=0,gt=0,G=0,Ee="playing",he(null),H.resume(),Mn.gameplayStart(),Je(),I=!1,A=0},St=()=>{Ee==="playing"&&(Ee="paused",ae.releaseAll(),ot(),H.suspend(),he("pause"))},re=()=>{Ee==="paused"&&(Ee="playing",he(null),H.resume(),Je())},N=()=>{Re(),Ee="title",H.resume(),he("title")};Mn.onPause(()=>St()),Mn.onContinue(()=>{Ee!=="ended"||pe||!h_||!nt.resume||(ae.releaseAll(),nt.resume(),Ee="playing",he(null),H.resume())}),window.addEventListener("keydown",z=>{z.code!=="Enter"||z.repeat||Ne!=="title"&&Ne!=="ended"&&Ne!=="pause"||(z.preventDefault(),Ne==="pause"?re():It())});const Ie=z=>{var Q;z&&(window.parent===window||(Q=navigator.userActivation)!=null&&Q.hasBeenActive)&&z.focus({preventScroll:!0})};let Ne=null,Fe=!1;function le(){const z=Fe&&Ne===null;x.hidden===z&&(j=null,ge=!0),x.hidden=!z,w.hidden=!z}let Qe="title";const De=(z,Q,de,Y=!1)=>ke("button",{id:z,type:"button",class:Y?"toki-button toki-primary":"toki-button",text:Q,onclick:de}),Ue=(z,Q,de,Y)=>ke("div",{class:"toki-field"},[ke("span",{class:"toki-label",text:z}),ke("div",{class:"toki-segmented",role:"group","aria-label":z},Q.map(ye=>ke("button",{type:"button",class:"toki-segment","aria-pressed":String(de()===ye.id),text:ye.label,onclick:()=>{Y(ye.id),he(Ne)}})))]),L=(z,Q,de,Y,ye,Ye)=>{const Ae=ke("input",{type:"range",min:Q,max:de,step:Y,value:ye,"aria-label":z,oninput:()=>{Ye(Number(Ae.value)),s()}});return ke("label",{class:"toki-field"},[ke("span",{class:"toki-label",text:z}),Ae])},T=(z,Q,de)=>{const Y=ke("input",{type:"checkbox","aria-label":z,oninput:()=>{de(Y.checked),s()}});return Y.checked=Q,ke("label",{class:"toki-field toki-toggle"},[ke("span",{class:"toki-label",text:z}),Y])},K=()=>v0.length>0&&Mn.hasStore()?De("toki-store","Store",()=>Mn.openStore()):null;function he(z){if(Ne=z,le(),E.hidden=z===null,E.dataset.screen=z??"",d.hidden=Ee!=="playing"&&Ee!=="paused",j=null,z===null){E.replaceChildren(),Ie(c);return}let Q;if(z==="title")Q=ke("div",{class:"toki-panel toki-title"},[ke("h1",{text:zn(n.title)}),ke("p",{class:"toki-tagline",text:zn(n.tagline)}),ke("p",{class:"toki-briefing",text:zn(n.briefing)}),...(n.options||[]).map(de=>Ue(zn(de.label),de.choices.map(Y=>({id:Y.id,label:zn(Y.label)})),()=>it[de.id],Y=>{it[de.id]=Y})),ke("div",{class:"toki-row"},[De("toki-play","Play",It,!0),K(),De("toki-settings","Settings",()=>{Qe="title",he("settings")}),De("toki-controls","Controls",()=>{Qe="title",he("controls")})])]);else if(z==="pause")Q=ke("div",{class:"toki-panel"},[ke("h2",{text:"Paused"}),ke("div",{class:"toki-column"},[De("toki-resume","Resume",re,!0),K(),De("toki-settings","Settings",()=>{Qe="pause",he("settings")}),De("toki-controls","Controls",()=>{Qe="pause",he("controls")}),De("toki-restart","Restart",It),De("toki-title","Quit to title",N)])]);else if(z==="ended"){const de=Math.max(0,Math.floor(nt.snapshot().score||0)),Y=ye=>ye.toLocaleString("en-US");Q=ke("div",{class:`toki-panel toki-ended ${pe?"toki-won":"toki-lost"}`},[ke("p",{class:"toki-tagline",text:pe?"Run complete":"Run over"}),ke("h2",{text:zn(ue.title)||(pe?"You made it":"Not this time")}),ue.reason?ke("p",{class:"toki-briefing",text:zn(ue.reason)}):null,ke("div",{class:"toki-scoreline"},[ke("div",{class:"toki-score"},[ke("span",{class:"toki-label",text:"Score"}),ke("strong",{text:Y(de)})]),ke("div",{class:"toki-score toki-best"},[ke("span",{class:"toki-label",text:ue.newBest?"New best":"Best"}),ke("strong",{text:Y(Math.max(r,de))})])]),ue.results.length?ke("dl",{class:"toki-results"},ue.results.flatMap(ye=>[ke("dt",{text:zn(ye.label)}),ke("dd",{text:zn(ye.value)})])):null,ke("div",{class:"toki-row"},[De("toki-again","Play again",It,!0),!pe&&h_&&nt.resume&&Mn.hasContinue()?De("toki-continue","Continue",()=>Mn.offerContinue()):null,K(),De("toki-title","Title",N)])])}else if(z==="settings")Q=ke("div",{class:"toki-panel"},[ke("h2",{text:"Settings"}),L("Volume",0,1,.05,t.volume,de=>{t.volume=de,F.gain.value=de}),L("Look sensitivity",.2,3,.1,t.sensitivity,de=>{t.sensitivity=de}),T("Invert look up and down",t.invertY,de=>{t.invertY=de}),Ue("Quality",[{id:"low",label:"Low"},{id:"medium",label:"Medium"},{id:"high",label:"High"}],()=>t.quality,de=>{t.quality=de,S.shadowMap.enabled=de!=="low",C=1,I=!1,A=0,O(),s()}),T("Reduce motion",t.reducedMotion,de=>{t.reducedMotion=de}),ke("div",{class:"toki-row"},[De("toki-back","Back",()=>he(Qe),!0)])]);else{const de=[["Move",l_[0][1],"Left stick"],["Look",l_[1][1],"Right stick"],...ve.map(Y=>[n.actions[Y],c_[Y].keyboard,c_[Y].controller]),["Pause","Esc or P","Start"]];Q=ke("div",{class:"toki-panel"},[ke("h2",{text:"Controls"}),ke("table",{class:"toki-table"},[ke("thead",{},[ke("tr",{},[ke("th",{text:""}),ke("th",{text:"Keyboard and mouse"}),ke("th",{text:"Controller"})])]),ke("tbody",{},de.map(([Y,ye,Ye])=>ke("tr",{},[ke("th",{text:Y}),ke("td",{text:ye}),ke("td",{text:Ye})])))]),ke("p",{class:"toki-hint",text:"Touch: drag the left side of the screen to move and the right side to look. Buttons for the actions appear on the right."}),ke("p",{class:"toki-hint",text:"If the mouse is not captured, hold a mouse button and drag to look."}),ke("div",{class:"toki-row"},[De("toki-back","Back",()=>he(Qe),!0)])])}E.replaceChildren(Q),E.scrollTop=0,Ie(Q.querySelector(".toki-primary"))}const ce=()=>{var de;const z=e.clientWidth||1,Q=e.clientHeight||1;O(),S.setSize(z,Q,!1),nt.camera.aspect=z/Q,nt.camera.updateProjectionMatrix(),u.width=z,u.height=Q,j=null,ge=!0,(de=nt.resize)==null||de.call(nt,z,Q)};new ResizeObserver(ce).observe(e),ce();const we=new R,Le=new R;let ie=Zc;const oe=()=>{const z=nt.scene,Q={...Zc,environment:z.environment!==null,fog:z.fog!==null,post:typeof nt.render=="function"};return z.traverseVisible(de=>{if(de instanceof bh){Q.lights+=1,de.castShadow&&(Q.shadowLights+=1);return}if(!(de instanceof Ke))return;Q.meshes+=1,de.castShadow&&(Q.casters+=1);const Y=Array.isArray(de.material)?de.material[0]:de.material;Y&&(Y instanceof et?(Q.lit+=1,(Y.map||Y.bumpMap||Y.normalMap||Y.roughnessMap)&&(Q.textured+=1),(Y.bumpMap||Y.normalMap)&&(Q.relief+=1),(Q.environment||Y.envMap)&&(Q.reflecting+=1)):Y instanceof e2||Y instanceof jE||Y instanceof _v?(Q.lit+=1,(Y.map||Y.bumpMap||Y.normalMap)&&(Q.textured+=1),(Y.bumpMap||Y.normalMap)&&(Q.relief+=1),!(Y instanceof _v)&&Y.envMap&&(Q.reflecting+=1)):Y instanceof ca?Q.unlit+=1:Q.custom+=1)}),Q},Me=[];let k=performance.now(),ne=0,ee=0;const Pe=z=>{var Pt;const Q=(z-k)/1e3;k=z;const de=Math.min(Math.max(Q,0),1/20);if(ee+=1,ge){ge=!1;const Nt=te.layout();for(const $t of Ve)$t(Nt)}Ee==="playing"?(ae.beginFrame(de),nt.update(de,ae),Tt+=1,gt+=de):(Ee==="title"||Ee==="ended")&&((Pt=nt.idle)==null||Pt.call(nt,de)),S.info.reset(),nt.render?nt.render(S):S.render(nt.scene,nt.camera);const Y=Q>.25;Ee!=="paused"&&!Y&&(Me.push(Q),Me.length>90&&Me.shift());const ye=Me.reduce((Nt,$t)=>Nt+$t,0)/Math.max(1,Me.length),Ye=ye>0?1/ye:0;if(ee%6===0&&H.state==="running"){q.getFloatTimeDomainData(J);let Nt=0;for(let $t=0;$t<J.length;$t+=1)Nt+=J[$t]*J[$t];G=Math.max(G,Math.sqrt(Nt/J.length))}if(Y)ne=0;else if(Ee!=="paused"&&Me.length>=45&&!I){if(A>0)Ye<A*1.1&&(I=!0,C=1,O(),Me.length=0),A=0,ne=0;else if(ne=Ye<50?ne+Q:0,ne>1.5&&C>.5){const Nt=C===1;Nt&&(A=Ye),C=Math.max(.5,C*(Nt?.7:.85)),O(),ne=0,Me.length=0}}(ee===2||ee%60===0)&&(ie=oe());const Ae=nt.snapshot();nt.camera.getWorldPosition(Le),nt.camera.getWorldDirection(we);const at={phase:Ee,score:Math.max(0,Math.floor(Ae.score||0)),progress:Math.min(1,Math.max(0,Ae.progress||0)),health:Math.min(1,Math.max(0,Ae.health??1)),stats:Ae.stats||{},tick:Tt,runSeconds:gt,fps:Ye,triangles:S.info.render.triangles,drawCalls:S.info.render.calls,shadows:S.shadowMap.enabled,look:ie,audioPeak:G,camera:[Le.x,Le.y,Le.z],yaw:Math.atan2(we.x,we.z),pitch:Math.asin(Math.max(-1,Math.min(1,we.y))),device:ae.device};Mn.report(at),ee===2&&Mn.ready(),window.requestAnimationFrame(Pe)};he("title"),window.requestAnimationFrame(Pe)}function wR(){const n=Ga.useRef(null),e=Ga.useRef(!1);return Ga.useEffect(()=>{e.current||!n.current||(e.current=!0,SR(dR,n.current))},[]),w_.jsx("div",{id:"game-root",ref:n,style:{width:"100%",height:"100%"}})}b1(document.getElementById("root")).render(w_.jsx(wR,{}));
