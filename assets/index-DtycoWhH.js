(function(){const n=document.createElement("link").relList;if(n&&n.supports&&n.supports("modulepreload"))return;for(const a of document.querySelectorAll('link[rel="modulepreload"]'))o(a);new MutationObserver(a=>{for(const s of a)if(s.type==="childList")for(const r of s.addedNodes)r.tagName==="LINK"&&r.rel==="modulepreload"&&o(r)}).observe(document,{childList:!0,subtree:!0});function t(a){const s={};return a.integrity&&(s.integrity=a.integrity),a.referrerPolicy&&(s.referrerPolicy=a.referrerPolicy),a.crossOrigin==="use-credentials"?s.credentials="include":a.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function o(a){if(a.ep)return;a.ep=!0;const s=t(a);fetch(a.href,s)}})();/**
* @vue/shared v3.5.46
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/function T0(e){const n=Object.create(null);for(const t of e.split(","))n[t]=1;return t=>t in n}const oe={},Sn=[],Ve=()=>{},Do=()=>!1,Nt=e=>e.charCodeAt(0)===111&&e.charCodeAt(1)===110&&(e.charCodeAt(2)>122||e.charCodeAt(2)<97),Ft=e=>e.startsWith("onUpdate:"),pe=Object.assign,E0=(e,n)=>{const t=e.indexOf(n);t>-1&&e.splice(t,1)},ja=Object.prototype.hasOwnProperty,W=(e,n)=>ja.call(e,n),B=Array.isArray,vn=e=>Fn(e)==="[object Map]",Et=e=>Fn(e)==="[object Set]",G0=e=>Fn(e)==="[object Date]",Y=e=>typeof e=="function",ie=e=>typeof e=="string",je=e=>typeof e=="symbol",$=e=>e!==null&&typeof e=="object",Lo=e=>($(e)||Y(e))&&Y(e.then)&&Y(e.catch),Bo=Object.prototype.toString,Fn=e=>Bo.call(e),Xa=e=>Fn(e).slice(8,-1),No=e=>Fn(e)==="[object Object]",S0=e=>ie(e)&&e!=="NaN"&&e[0]!=="-"&&""+parseInt(e,10)===e,jn=T0(",key,ref,ref_for,ref_key,onVnodeBeforeMount,onVnodeMounted,onVnodeBeforeUpdate,onVnodeUpdated,onVnodeBeforeUnmount,onVnodeUnmounted"),Ka=1e4,It=e=>{let n=Object.create(null),t=0;return(o=>{const a=n[o];return a!==void 0?a:(++t>Ka&&(n=Object.create(null),t=1),n[o]=e(o))})},$a=/-\w/g,Ne=It(e=>e.replace($a,n=>n.slice(1).toUpperCase())),Qa=/\B([A-Z])/g,On=It(e=>e.replace(Qa,"-$1").toLowerCase()),Fo=It(e=>e.charAt(0).toUpperCase()+e.slice(1)),$t=It(e=>e?`on${Fo(e)}`:""),We=(e,n)=>!Object.is(e,n),Qt=(e,...n)=>{for(let t=0;t<e.length;t++)e[t](...n)},Io=(e,n,t,o=!1)=>{Object.defineProperty(e,n,{configurable:!0,enumerable:!1,writable:o,value:t})},Ja=e=>{const n=parseFloat(e);return isNaN(n)?e:n},es=e=>{const n=ie(e)?Number(e):NaN;return isNaN(n)?e:n};let W0;const Yt=()=>W0||(W0=typeof globalThis<"u"?globalThis:typeof self<"u"?self:typeof window<"u"?window:typeof global<"u"?global:{});function Ht(e){if(B(e)){const n={};for(let t=0;t<e.length;t++){const o=e[t],a=ie(o)?as(o):Ht(o);if(a)for(const s in a)n[s]=a[s]}return n}else if(ie(e)||$(e))return e}const ns=/;(?![^(]*\))/g,ts=/:([^]+)/,os=/"(?:[^"\\]|\\[^])*"|'(?:[^'\\]|\\[^])*'|\\[^]|\/\*[^]*?\*\//g;function as(e){const n={};return e.replace(os,t=>t.startsWith("/*")?"":t).split(ns).forEach(t=>{if(t){const o=t.split(ts);o.length>1&&(n[o[0].trim()]=o[1].trim())}}),n}function ke(e){let n="";if(ie(e))n=e;else if(B(e))for(let t=0;t<e.length;t++){const o=ke(e[t]);o&&(n+=o+" ")}else if($(e))for(const t in e)e[t]&&(n+=t+" ");return n.trim()}const ss="itemscope,allowfullscreen,disablepictureinpicture,disableremoteplayback,formnovalidate,ismap,nomodule,novalidate,playsinline,readonly",rs=T0(ss);function Yo(e){return!!e||e===""}function is(e,n,t){if(e.length!==n.length)return!1;let o=!0;for(let a=0;o&&a<e.length;a++)o=Ut(e[a],n[a],t);return o}function Z0(e,n,t){if(e.size!==n.size)return!1;const o=Array.from(n),a=new Uint8Array(o.length);for(const s of e){let r=-1;for(let i=0;i<o.length;i++)if(!a[i]&&Ut(s,o[i],t)){r=i;break}if(r<0)return!1;a[r]=1}return!0}function ls(e,n,t){let o=vn(e),a=vn(n);if(o||a||(o=Et(e),a=Et(n),o||a))return o&&a?Z0(e,n,t):!1;const s=Object.keys(e).length,r=Object.keys(n).length;if(s!==r)return!1;for(const i in e){const l=W(e,i),p=W(n,i);if(l&&!p||!l&&p||!Ut(e[i],n[i],t))return!1}return j0(e)===j0(n)}function V0(e,n,t,o){t||(t=[new Map,new Map]);const[a,s]=t;if(a.has(e)||s.has(n))return a.get(e)===n&&s.get(n)===e;a.set(e,n),s.set(n,e);const r=o(e,n,t);return a.delete(e),s.delete(n),r}function Ut(e,n,t){if(e===n)return!0;let o=G0(e),a=G0(n);return o||a?o&&a?e.getTime()===n.getTime():!1:(o=je(e),a=je(n),o||a?e===n:(o=B(e),a=B(n),o||a?o&&a?V0(e,n,t,is):!1:(o=$(e),a=$(n),o||a?!o||!a?!1:V0(e,n,t,ls):String(e)===String(n))))}function j0(e){return Object.getPrototypeOf(e)===null&&e[Symbol.toPrimitive]==null&&typeof e.toString!="function"&&typeof e.valueOf!="function"?Fn(e):String(e)}const Ho=e=>!!(e&&e.__v_isRef===!0),U=e=>ie(e)?e:e==null?"":B(e)||$(e)&&(e.toString===Bo||!Y(e.toString))?Ho(e)?U(e.value):JSON.stringify(e,Uo,2):String(e),Uo=(e,n)=>Ho(n)?Uo(e,n.value):vn(n)?{[`Map(${n.size})`]:[...n.entries()].reduce((t,[o,a],s)=>(t[Jt(o,s)+" =>"]=a,t),{})}:Et(n)?{[`Set(${n.size})`]:[...n.values()].map(t=>Jt(t))}:je(n)?Jt(n):$(n)&&!B(n)&&!No(n)?String(n):n,Jt=(e,n="")=>{var t;return je(e)?`Symbol(${(t=e.description)!=null?t:n})`:e};/**
* @vue/reactivity v3.5.46
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/let he;class cs{constructor(n=!1){this.detached=n,this._active=!0,this._on=0,this.effects=[],this.cleanups=[],this._isPaused=!1,this._warnOnRun=!0,this.__v_skip=!0,!n&&he&&(he.active?(this.parent=he,this.index=(he.scopes||(he.scopes=[])).push(this)-1):(this._active=!1,this._warnOnRun=!1))}get active(){return this._active}pause(){if(this._active){this._isPaused=!0;let n,t;if(this.scopes){const o=this.scopes.slice();for(n=0,t=o.length;n<t;n++)o[n].pause()}for(n=0,t=this.effects.length;n<t;n++)this.effects[n].pause()}}resume(){if(this._active&&this._isPaused){this._isPaused=!1;let n,t;if(this.scopes){const a=this.scopes.slice();for(n=0,t=a.length;n<t;n++)a[n].resume()}const o=this.effects.slice();for(n=0,t=o.length;n<t;n++)o[n].resume()}}run(n){if(this._active){const t=he;try{return he=this,n()}finally{he=t}}}on(){++this._on===1&&(this.prevScope=he,he=this)}off(){if(this._on>0&&--this._on===0){if(he===this)he=this.prevScope;else{let n=he;for(;n;){if(n.prevScope===this){n.prevScope=this.prevScope;break}n=n.prevScope}}this.prevScope=void 0}}stop(n){if(this._active){this._active=!1;let t,o;for(t=0,o=this.effects.length;t<o;t++)this.effects[t].stop();for(this.effects.length=0,t=0,o=this.cleanups.length;t<o;t++)this.cleanups[t]();if(this.cleanups.length=0,this.scopes){const a=this.scopes.slice();for(t=0,o=a.length;t<o;t++)a[t].stop(!0);this.scopes.length=0}if(!this.detached&&this.parent&&!n){const a=this.parent.scopes.pop();a&&a!==this&&(this.parent.scopes[this.index]=a,a.index=this.index)}this.parent=void 0}}}function fs(){return he}let te;const e0=new WeakSet;class Mo{constructor(n){this.fn=n,this.deps=void 0,this.depsTail=void 0,this.flags=5,this.next=void 0,this.cleanup=void 0,this.scheduler=void 0,he&&(he.active?he.effects.push(this):this.flags&=-2)}pause(){this.flags|=64}resume(){this.flags&64&&(this.flags&=-65,e0.has(this)&&(e0.delete(this),this.trigger()))}notify(){this.flags&2&&!(this.flags&32)||this.flags&8||Wo(this)}run(){if(!(this.flags&1))return this.fn();this.flags|=2,X0(this),Zo(this);const n=te,t=Fe;te=this,Fe=!0;try{return this.fn()}finally{Vo(this),te=n,Fe=t,this.flags&=-3}}stop(){if(this.flags&1){for(let n=this.deps;n;n=n.nextDep)q0(n);this.deps=this.depsTail=void 0,X0(this),this.onStop&&this.onStop(),this.flags&=-2}}trigger(){this.flags&64?e0.add(this):this.scheduler?this.scheduler():this.runIfDirty()}runIfDirty(){u0(this)&&this.run()}get dirty(){return u0(this)}}let Go=0,Xn,Kn;function Wo(e,n=!1){if(e.flags|=8,n){e.next=Kn,Kn=e;return}e.next=Xn,Xn=e}function R0(){Go++}function A0(){if(--Go>0)return;if(Kn){let n=Kn;for(Kn=void 0;n;){const t=n.next;n.next=void 0,n.flags&=-9,n=t}}let e;for(;Xn;){let n=Xn;for(Xn=void 0;n;){const t=n.next;if(n.next=void 0,n.flags&=-9,n.flags&1)try{n.trigger()}catch(o){e||(e=o)}n=t}}if(e)throw e}function Zo(e){for(let n=e.deps;n;n=n.nextDep)n.version=-1,n.prevActiveLink=n.dep.activeLink,n.dep.activeLink=n}function Vo(e){let n,t=e.depsTail,o=t;for(;o;){const a=o.prevDep;o.version===-1?(o===t&&(t=a),q0(o),ds(o)):n=o,o.dep.activeLink=o.prevActiveLink,o.prevActiveLink=void 0,o=a}e.deps=n,e.depsTail=t}function u0(e){for(let n=e.deps;n;n=n.nextDep)if(n.dep.version!==n.version||n.dep.computed&&(jo(n.dep.computed)||n.dep.version!==n.version))return!0;return!!e._dirty}function jo(e){if(e.flags&4&&!(e.flags&16)||(e.flags&=-17,e.globalVersion===nt)||(e.globalVersion=nt,!e.isSSR&&e.flags&128&&(!e.deps&&!e._dirty||!u0(e))))return;e.flags|=2;const n=e.dep,t=te,o=Fe;te=e,Fe=!0;try{Zo(e);const a=e.fn(e._value);(n.version===0||We(a,e._value))&&(e.flags|=128,e._value=a,n.version++)}catch(a){throw n.version++,a}finally{te=t,Fe=o,Vo(e),e.flags&=-3}}function q0(e,n=!1){const{dep:t,prevSub:o,nextSub:a}=e;if(o&&(o.nextSub=a,e.prevSub=void 0),a&&(a.prevSub=o,e.nextSub=void 0),t.subs===e&&(t.subs=o,!o&&t.computed)){t.computed.flags&=-5;for(let s=t.computed.deps;s;s=s.nextDep)q0(s,!0)}!n&&!--t.sc&&t.map&&t.map.delete(t.key)}function ds(e){const{prevDep:n,nextDep:t}=e;n&&(n.nextDep=t,e.prevDep=void 0),t&&(t.prevDep=n,e.nextDep=void 0)}let Fe=!0;const Xo=[];function Xe(){Xo.push(Fe),Fe=!1}function Ke(){const e=Xo.pop();Fe=e===void 0?!0:e}function X0(e){const{cleanup:n}=e;if(e.cleanup=void 0,n){const t=te;te=void 0;try{n()}finally{te=t}}}let nt=0;class ps{constructor(n,t){this.sub=n,this.dep=t,this.version=t.version,this.nextDep=this.prevDep=this.nextSub=this.prevSub=this.prevActiveLink=void 0}}class k0{constructor(n){this.computed=n,this.version=0,this.activeLink=void 0,this.subs=void 0,this.map=void 0,this.key=void 0,this.sc=0,this.__v_skip=!0}track(n){if(!te||!Fe||te===this.computed)return;let t=this.activeLink;if(t===void 0||t.sub!==te)t=this.activeLink=new ps(te,this),te.deps?(t.prevDep=te.depsTail,te.depsTail.nextDep=t,te.depsTail=t):te.deps=te.depsTail=t,Ko(t);else if(t.version===-1&&(t.version=this.version,t.nextDep)){const o=t.nextDep;o.prevDep=t.prevDep,t.prevDep&&(t.prevDep.nextDep=o),t.prevDep=te.depsTail,t.nextDep=void 0,te.depsTail.nextDep=t,te.depsTail=t,te.deps===t&&(te.deps=o)}return t}trigger(n){this.version++,nt++,this.notify(n)}notify(n){R0();try{for(let t=this.subs;t;t=t.prevSub)t.sub.notify()&&t.sub.dep.notify()}finally{A0()}}}function Ko(e){if(e.dep.sc++,e.sub.flags&4){const n=e.dep.computed;if(n&&!e.dep.subs){n.flags|=20;for(let o=n.deps;o;o=o.nextDep)Ko(o)}const t=e.dep.subs;t!==e&&(e.prevSub=t,t&&(t.nextSub=e)),e.dep.subs=e}}const h0=new WeakMap,An=Symbol(""),v0=Symbol(""),tt=Symbol("");function be(e,n,t){if(Fe&&te){let o=h0.get(e);o||h0.set(e,o=new Map);let a=o.get(t);a||(o.set(t,a=new k0),a.map=o,a.key=t),a.track()}}function sn(e,n,t,o,a,s){const r=h0.get(e);if(!r){nt++;return}const i=l=>{l&&l.trigger()};if(R0(),n==="clear")r.forEach(i);else{const l=B(e),p=l&&S0(t);if(l&&t==="length"){const f=Number(o);r.forEach((u,_)=>{(_==="length"||_===tt||!je(_)&&_>=f)&&i(u)})}else switch((t!==void 0||r.has(void 0))&&i(r.get(t)),p&&i(r.get(tt)),n){case"add":l?p&&i(r.get("length")):(i(r.get(An)),vn(e)&&i(r.get(v0)));break;case"delete":l||(i(r.get(An)),vn(e)&&i(r.get(v0)));break;case"set":vn(e)&&i(r.get(An));break}}A0()}function Ln(e){const n=K(e);return n===e||(be(n,"iterate",tt),Oe(e))?n:$e(e)?mn(e)?n.map(t=>bn(Pe(t))):n.map(bn):n.map(Pe)}function Mt(e){return be(e=K(e),"iterate",tt),e}function Ue(e,n){return $e(e)?bn(mn(e)?Pe(n):n):Pe(n)}const us={__proto__:null,[Symbol.iterator](){return n0(this,Symbol.iterator,e=>Ue(this,e))},concat(...e){return Ln(this).concat(...e.map(n=>B(n)?Ln(n):n))},entries(){return n0(this,"entries",e=>(e[1]=Ue(this,e[1]),e))},every(e,n){return nn(this,"every",e,n,void 0,arguments)},filter(e,n){return nn(this,"filter",e,n,t=>t.map(o=>Ue(this,o)),arguments)},find(e,n){return nn(this,"find",e,n,t=>Ue(this,t),arguments)},findIndex(e,n){return nn(this,"findIndex",e,n,void 0,arguments)},findLast(e,n){return nn(this,"findLast",e,n,t=>Ue(this,t),arguments)},findLastIndex(e,n){return nn(this,"findLastIndex",e,n,void 0,arguments)},forEach(e,n){return nn(this,"forEach",e,n,void 0,arguments)},includes(...e){return t0(this,"includes",e)},indexOf(...e){return t0(this,"indexOf",e)},join(e){return Ln(this).join(e)},lastIndexOf(...e){return t0(this,"lastIndexOf",e)},map(e,n){return nn(this,"map",e,n,void 0,arguments)},pop(){return In(this,"pop")},push(...e){return In(this,"push",e)},reduce(e,...n){return $0(this,"reduce",e,n)},reduceRight(e,...n){return $0(this,"reduceRight",e,n)},shift(){return In(this,"shift")},some(e,n){return nn(this,"some",e,n,void 0,arguments)},splice(...e){return In(this,"splice",e)},toReversed(){return Ln(this).toReversed()},toSorted(e){return Ln(this).toSorted(e)},toSpliced(...e){return Ln(this).toSpliced(...e)},unshift(...e){return In(this,"unshift",e)},values(){return n0(this,"values",e=>Ue(this,e))}};function n0(e,n,t){const o=Mt(e),a=o[n],s=a.call(o);if(o!==e&&!Oe(e)){if(s[Symbol.toStringTag]==="Array Iterator"){const r=Object.create(Object.getPrototypeOf(s));return r.next=()=>K0(s.next(),t),a!==$o[n]&&Object.defineProperties(r,{return:{get(){const i=s.return;return typeof i=="function"?i.bind(s):i}},throw:{get(){const i=s.throw;return typeof i=="function"?i.bind(s):i}}}),r}s._next=s.next,s.next=()=>K0(s._next(),t)}return s}function K0(e,n){return e.done||(e.value=n(e.value)),e}const $o=Array.prototype;function nn(e,n,t,o,a,s){const r=Mt(e),i=r!==e&&!Oe(e),l=r[n];if(l!==$o[n]){const u=l.apply(e,s);return i?Pe(u):u}let p=t;r!==e&&(i?p=function(u,_){return t.call(this,Ue(e,u),_,e)}:t.length>2&&(p=function(u,_){return t.call(this,u,_,e)}));const f=l.call(r,p,o);return i&&a?a(f):f}function $0(e,n,t,o){const a=Mt(e),s=a!==e&&!Oe(e);let r=t,i=!1;a!==e&&(s?(i=o.length===0,r=function(p,f,u){return i&&(i=!1,p=Ue(e,p)),t.call(this,p,Ue(e,f),u,e)}):t.length>3&&(r=function(p,f,u){return t.call(this,p,f,u,e)}));const l=a[n](r,...o);return i?Ue(e,l):l}function t0(e,n,t){const o=K(e);be(o,"iterate",tt);const a=o[n](...t);return(a===-1||a===!1)&&L0(t[0])?(t[0]=K(t[0]),o[n](...t)):a}function In(e,n,t=[]){Xe(),R0();const o=K(e)[n].apply(e,t);return A0(),Ke(),o}const hs=T0("__proto__,__v_isRef,__isVue"),Qo=new Set(Object.getOwnPropertyNames(Symbol).filter(e=>e!=="arguments"&&e!=="caller").map(e=>Symbol[e]).filter(je));function vs(e){je(e)||(e=String(e));const n=K(this);return be(n,"has",e),n.hasOwnProperty(e)}class Jo{constructor(n=!1,t=!1){this._isReadonly=n,this._isShallow=t}get(n,t,o){if(t==="__v_skip")return n.__v_skip;const a=this._isReadonly,s=this._isShallow;if(t==="__v_isReactive")return!a;if(t==="__v_isReadonly")return a;if(t==="__v_isShallow")return s;if(t==="__v_raw")return o===(a?s?Ts:oa:s?ta:na).get(n)||Object.getPrototypeOf(n)===Object.getPrototypeOf(o)?n:void 0;const r=B(n);if(!a){let l;if(r&&(l=us[t]))return l;if(t==="hasOwnProperty")return vs}const i=Reflect.get(n,t,ye(n)?n:o);if((je(t)?Qo.has(t):hs(t))||(a||be(n,"get",t),s))return i;if(ye(i)){const l=r&&S0(t)?i:i.value;return a&&$(l)?b0(l):l}return $(i)?a?b0(i):P0(i):i}}class ea extends Jo{constructor(n=!1){super(!1,n)}set(n,t,o,a){let s=n[t];const r=B(n)&&S0(t);if(!this._isShallow){const p=$e(s);if(!Oe(o)&&!$e(o)&&(s=K(s),o=K(o)),!r&&ye(s)&&!ye(o))return p||(s.value=o),!0}const i=r?Number(t)<n.length:W(n,t),l=Reflect.set(n,t,o,ye(n)?n:a);return n===K(a)&&l&&(i?We(o,s)&&sn(n,"set",t,o):sn(n,"add",t,o)),l}deleteProperty(n,t){const o=W(n,t);n[t];const a=Reflect.deleteProperty(n,t);return a&&o&&sn(n,"delete",t,void 0),a}has(n,t){const o=Reflect.has(n,t);return(!je(t)||!Qo.has(t))&&be(n,"has",t),o}ownKeys(n){return be(n,"iterate",B(n)?"length":An),Reflect.ownKeys(n)}}class ms extends Jo{constructor(n=!1){super(!0,n)}set(n,t){return!0}deleteProperty(n,t){return!0}}const bs=new ea,xs=new ms,ys=new ea(!0);const m0=e=>e,vt=e=>Reflect.getPrototypeOf(e);function gs(e,n,t){return function(...o){const a=this.__v_raw,s=K(a),r=vn(s),i=e==="entries"||e===Symbol.iterator&&r,l=e==="keys"&&r,p=a[e](...o),f=t?m0:n?bn:Pe;return!n&&be(s,"iterate",l?v0:An),pe(Object.create(p),{next(){const{value:u,done:_}=p.next();return _?{value:u,done:_}:{value:i?[f(u[0]),f(u[1])]:f(u),done:_}}})}}function mt(e){return function(...n){return e==="delete"?!1:e==="clear"?void 0:this}}function ws(e,n){const t={get(a){const s=this.__v_raw,r=K(s),i=K(a);e||(We(a,i)&&be(r,"get",a),be(r,"get",i));const{has:l}=vt(r),p=n?m0:e?bn:Pe;if(l.call(r,a))return p(s.get(a));if(l.call(r,i))return p(s.get(i));s!==r&&s.get(a)},get size(){const a=this.__v_raw;return!e&&be(K(a),"iterate",An),a.size},has(a){const s=this.__v_raw,r=K(s),i=K(a);return e||(We(a,i)&&be(r,"has",a),be(r,"has",i)),a===i?s.has(a):s.has(a)||s.has(i)},forEach(a,s){const r=this,i=r.__v_raw,l=K(i),p=n?m0:e?bn:Pe;return!e&&be(l,"iterate",An),i.forEach((f,u)=>a.call(s,p(f),p(u),r))}};return pe(t,e?{add:mt("add"),set:mt("set"),delete:mt("delete"),clear:mt("clear")}:{add(a){const s=K(this),r=vt(s),i=K(a),l=!n&&!Oe(a)&&!$e(a)?i:a;return r.has.call(s,l)||We(a,l)&&r.has.call(s,a)||We(i,l)&&r.has.call(s,i)||(s.add(l),sn(s,"add",l,l)),this},set(a,s){!n&&!Oe(s)&&!$e(s)&&(s=K(s));const r=K(this),{has:i,get:l}=vt(r);let p=i.call(r,a);p||(a=K(a),p=i.call(r,a));const f=l.call(r,a);return r.set(a,s),p?We(s,f)&&sn(r,"set",a,s):sn(r,"add",a,s),this},delete(a){const s=K(this),{has:r,get:i}=vt(s);let l=r.call(s,a);l||(a=K(a),l=r.call(s,a)),i&&i.call(s,a);const p=s.delete(a);return l&&sn(s,"delete",a,void 0),p},clear(){const a=K(this),s=a.size!==0,r=a.clear();return s&&sn(a,"clear",void 0,void 0),r}}),["keys","values","entries",Symbol.iterator].forEach(a=>{t[a]=gs(a,e,n)}),t}function O0(e,n){const t=ws(e,n);return(o,a,s)=>a==="__v_isReactive"?!e:a==="__v_isReadonly"?e:a==="__v_isShallow"?n:a==="__v_raw"?o:Reflect.get(W(t,a)&&a in o?t:o,a,s)}const _s={get:O0(!1,!1)},zs={get:O0(!1,!0)},Cs={get:O0(!0,!1)};const na=new WeakMap,ta=new WeakMap,oa=new WeakMap,Ts=new WeakMap;function Es(e){switch(e){case"Object":case"Array":return 1;case"Map":case"Set":case"WeakMap":case"WeakSet":return 2;default:return 0}}function P0(e){return $e(e)?e:D0(e,!1,bs,_s,na)}function Ss(e){return D0(e,!1,ys,zs,ta)}function b0(e){return D0(e,!0,xs,Cs,oa)}function D0(e,n,t,o,a){if(!$(e)||e.__v_raw&&!(n&&e.__v_isReactive)||e.__v_skip||!Object.isExtensible(e))return e;const s=a.get(e);if(s)return s;const r=Es(Xa(e));if(r===0)return e;const i=new Proxy(e,r===2?o:t);return a.set(e,i),i}function mn(e){return $e(e)?mn(e.__v_raw):!!(e&&e.__v_isReactive)}function $e(e){return!!(e&&e.__v_isReadonly)}function Oe(e){return!!(e&&e.__v_isShallow)}function L0(e){return e?!!e.__v_raw:!1}function K(e){const n=e&&e.__v_raw;return n?K(n):e}function Rs(e){return!W(e,"__v_skip")&&Object.isExtensible(e)&&Io(e,"__v_skip",!0),e}const Pe=e=>$(e)?P0(e):e,bn=e=>$(e)?b0(e):e;function ye(e){return e?e.__v_isRef===!0:!1}function ge(e){return aa(e,!1)}function As(e){return aa(e,!0)}function aa(e,n){return ye(e)?e:new qs(e,n)}class qs{constructor(n,t){this.dep=new k0,this.__v_isRef=!0,this.__v_isShallow=!1,this._rawValue=t?n:K(n),this._value=t?n:Pe(n),this.__v_isShallow=t}get value(){return this.dep.track(),this._value}set value(n){const t=this._rawValue,o=this.__v_isShallow||Oe(n)||$e(n);n=o?n:K(n),We(n,t)&&(this._rawValue=n,this._value=o?n:Pe(n),this.dep.trigger())}}function wt(e){return ye(e)?e.value:e}const ks={get:(e,n,t)=>n==="__v_raw"?e:wt(Reflect.get(e,n,t)),set:(e,n,t,o)=>{const a=e[n];return ye(a)&&!ye(t)?(a.value=t,!0):Reflect.set(e,n,t,o)}};function sa(e){return mn(e)?e:new Proxy(e,ks)}class Os{constructor(n,t,o){this.fn=n,this.setter=t,this._value=void 0,this.dep=new k0(this),this.__v_isRef=!0,this.deps=void 0,this.depsTail=void 0,this.flags=16,this.globalVersion=nt-1,this.next=void 0,this.effect=this,this.__v_isReadonly=!t,this.isSSR=o}notify(){if(this.flags|=16,!(this.flags&8)&&te!==this)return Wo(this,!0),!0}get value(){const n=this.dep.track();return jo(this),n&&(n.version=this.dep.version),this._value}set value(n){this.setter&&this.setter(n)}}function Ps(e,n,t=!1){let o,a;return Y(e)?o=e:(o=e.get,a=e.set),new Os(o,a,t)}const bt={},St=new WeakMap;let Tn;function Ds(e,n=!1,t=Tn){if(t){let o=St.get(t);o||St.set(t,o=[]),o.push(e)}}function Ls(e,n,t=oe){const{immediate:o,deep:a,once:s,scheduler:r,augmentJob:i,call:l}=t,p=A=>a?A:Oe(A)||a===!1||a===0?hn(A,1):hn(A);let f,u,_,C,L=!1,q=!1;if(ye(e)?(u=()=>e.value,L=Oe(e)):mn(e)?(u=()=>p(e),L=!0):B(e)?(q=!0,L=e.some(A=>mn(A)||Oe(A)),u=()=>e.map(A=>{if(ye(A))return A.value;if(mn(A))return p(A);if(Y(A))return l?l(A,2):A()})):Y(e)?n?u=l?()=>l(e,2):e:u=()=>{if(_){Xe();try{_()}finally{Ke()}}const A=Tn;Tn=f;try{return l?l(e,3,[C]):e(C)}finally{Tn=A}}:u=Ve,n&&a){const A=u,H=a===!0?1/0:a;u=()=>hn(A(),H)}const I=fs(),F=()=>{f.stop(),I&&I.active&&E0(I.effects,f)};if(s&&n){const A=n;n=(...H)=>{try{return A(...H)}finally{F()}}}let N=q?new Array(e.length).fill(bt):bt;const k=A=>{if(!(!(f.flags&1)||!f.dirty&&!A))if(n){const H=f.run();if(A||a||L||(q?H.some((le,M)=>We(le,N[M])):We(H,N))){const le=Tn;Xe();try{_&&_(),Tn=f;const M=[H,N===bt?void 0:q&&N[0]===bt?[]:N,C];N=H,l?l(n,3,M):n(...M)}finally{Tn=le,Ke()}}}else f.run()};return i&&i(k),f=new Mo(u),f.scheduler=r?()=>r(k,!1):k,C=A=>Ds(A,!1,f),_=f.onStop=()=>{const A=St.get(f);if(A){if(l)l(A,4);else for(const H of A)H();St.delete(f)}},n?o?k(!0):N=f.run():r?r(k.bind(null,!0),!0):f.run(),F.pause=f.pause.bind(f),F.resume=f.resume.bind(f),F.stop=F,F}function hn(e,n=1/0,t){if(n<=0||!$(e)||e.__v_skip||(t=t||new Map,(t.get(e)||0)>=n))return e;if(t.set(e,n),n--,ye(e))hn(e.value,n,t);else if(B(e))for(let o=0;o<e.length;o++)hn(e[o],n,t);else if(Et(e)||vn(e))e.forEach(o=>{hn(o,n,t)});else if(No(e)){for(const o in e)hn(e[o],n,t);for(const o of Object.getOwnPropertySymbols(e))Object.prototype.propertyIsEnumerable.call(e,o)&&hn(e[o],n,t)}return e}/**
* @vue/runtime-core v3.5.46
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/function dt(e,n,t,o){try{return o?e(...o):e()}catch(a){Gt(a,n,t)}}function De(e,n,t,o){if(Y(e)){const a=dt(e,n,t,o);return a&&Lo(a)&&a.catch(s=>{Gt(s,n,t,void 0,!0)}),a}if(B(e)){const a=[];for(let s=0;s<e.length;s++)a.push(De(e[s],n,t,o));return a}}function Gt(e,n,t,o=!0,a=!1){const s=n?n.vnode:null,{errorHandler:r,throwUnhandledErrorInProduction:i}=n&&n.appContext.config||oe;if(n){let l=n.parent;const p=n.proxy,f=`https://vuejs.org/error-reference/#runtime-${t}`;for(;l;){const u=l.ec;if(u&&!l.isUnmounted&&(!a||l.scope.active)){for(let _=0;_<u.length;_++)if(u[_](e,p,f)===!1)return}l=l.parent}if(r){Xe(),dt(r,null,10,[e,p,f]),Ke();return}}Bs(e,t,s,o,i)}function Bs(e,n,t,o=!0,a=!1){if(a)throw e;console.error(e)}const ze=[];let Be=-1;const Me=[];let un=null,Bn=0;const ra=Promise.resolve();let Rt=null;function x0(e){const n=Rt||ra;return e?n.then(this?e.bind(this):e):n}function Ns(e){let n=Be+1,t=ze.length;for(;n<t;){const o=n+t>>>1,a=ze[o],s=ot(a);s<e||s===e&&a.flags&2?n=o+1:t=o}return n}function Wt(e){if(!(e.flags&1)){const n=ot(e),t=ze[ze.length-1];!t||!(e.flags&2)&&n>=ot(t)?ze.push(e):ze.splice(Ns(n),0,e),e.flags|=1,ia()}}function ia(){Rt||(Rt=ra.then(fa))}function Fs(e){if(!B(e))un&&e.id===-1?un.splice(Bn+1,0,e):e.flags&1||(Me.push(e),e.flags|=1);else for(let n=0;n<e.length;n++)Me.push(e[n]);ia()}function la(e,n,t,o=Be+1){for(;o<ze.length;o++){const a=ze[o];if(a&&a.flags&2){if(e&&a.id!==e.uid||n!==void 0&&!(a.id>=n))continue;ze.splice(o,1),o=e?o-1:Be,a.flags&4&&(a.flags&=-2),a(),a.flags&4||(a.flags&=-2)}}}function ca(e,n,t=0){if(Me.length){let o=Me,a=0;if(n){o=[];for(let r=0;r<Me.length;r++){const i=Me[r];(i.i!==void 0?!i.i||i.i.uid<t:n.has(i))?Me[a++]=i:o.push(i)}}const s=[...new Set(o)].sort((r,i)=>ot(r)-ot(i));if(Me.length=a,un){for(let r=0;r<s.length;r++)un.push(s[r]);return}for(un=s,Bn=0;Bn<un.length;Bn++){const r=un[Bn];r.flags&4&&(r.flags&=-2),r.flags&8||r(),r.flags&=-2}un=null,Bn=0}}let o0=!1;function Is(e,n){if(o0){e();return}const t=n===void 0?void 0:new Set(Me);e(),o0=!0;try{la(void 0,n),ca(void 0,t,n)}finally{o0=!1}}const ot=e=>e.id==null?e.flags&2?-1:1/0:e.id;function fa(e){try{for(Be=0;Be<ze.length;Be++){const n=ze[Be];n&&!(n.flags&8)&&(n.flags&4&&(n.flags&=-2),dt(n,n.i,n.i?15:14),n.flags&4||(n.flags&=-2))}}finally{for(;Be<ze.length;Be++){const n=ze[Be];n&&(n.flags&=-2)}Be=-1,ze.length=0,ca(),Rt=null,(ze.length||Me.length)&&fa()}}let Ze=null,da=null;function At(e){const n=Ze;return Ze=e,da=e&&e.type.__scopeId||null,n}function _t(e,n=Ze,t){if(!n||e._n)return e;const o=(...a)=>{o._d&&Dt(-1);const s=At(n),r=kn.length;let i;try{i=e(...a)}finally{for(let l=kn.length;l>r;l--)Na();At(s),o._d&&Dt(1)}return i};return o._n=!0,o._c=!0,o._d=!0,o}function gn(e,n,t,o){let a=e;if(o==="beforeMount")e._mount=e;else if(o==="beforeUpdate"){const i=n&&n._mount;i&&(i._latest=e,e._mount=i)}else if(o==="mounted"){const i=e._latest;e._mount=e._latest=void 0,i&&(a=i,i._mount=void 0)}const s=a.dirs,r=n&&n.dirs;for(let i=0;i<s.length;i++){let l=s[i];r?l.oldValue=r[i].value:o==="mounted"&&l.oldValue!==void 0&&(l=pe({},l,{oldValue:void 0}));let p=l.dir[o];p&&(Xe(),De(p,t,8,[e.el,l,a,n]),Ke())}}function Ys(e,n){if(Ce){let t=Ce.provides;const o=Ce.parent&&Ce.parent.provides;o===t&&(t=Ce.provides=Object.create(o)),t[e]=n}}function zt(e,n,t=!1){const o=Ha();if(o||Nn){let a=Nn?Nn._context.provides:o?o.parent==null||o.ce?o.vnode.appContext&&o.vnode.appContext.provides:o.parent.provides:void 0;if(a&&e in a)return a[e];if(arguments.length>1)return t&&Y(n)?n.call(o&&o.proxy):n}}const Hs=Symbol.for("v-scx"),Us=()=>zt(Hs);function a0(e,n,t){return pa(e,n,t)}function pa(e,n,t=oe){const{immediate:o,deep:a,flush:s,once:r}=t,i=pe({},t),l=n&&o||!n&&s!=="post";let p;if(ct){if(s==="sync"){const C=Us();p=C.__watcherHandles||(C.__watcherHandles=[])}else if(!l){const C=()=>{};return C.stop=Ve,C.resume=Ve,C.pause=Ve,C}}const f=Ce;i.call=(C,L,q)=>De(C,f,L,q);let u=!1;s==="post"?i.scheduler=C=>{C.i=f,_e(C,f&&f.suspense)}:s!=="sync"&&(u=!0,i.scheduler=(C,L)=>{L?C():Wt(C)}),i.augmentJob=C=>{n&&(C.flags|=4),u&&(C.flags|=2,f&&(C.id=f.uid,C.i=f))};const _=Ls(e,n,i);return ct&&(p?p.push(_):l&&_()),_}function Ms(e,n,t){const o=this.proxy,a=ie(e)?e.includes(".")?ua(o,e):()=>o[e]:e.bind(o,o);let s;Y(n)?s=n:(s=n.handler,t=n);const r=pt(this),i=pa(a,s.bind(o),t);return r(),i}function ua(e,n){const t=n.split(".");return()=>{let o=e;for(let a=0;a<t.length&&o;a++)o=o[t[a]];return o}}const Gs=Symbol("_vte"),Zt=e=>e.__isTeleport,Re=Symbol("_leaveCb"),Yn=Symbol("_enterCb");function Ws(){const e={isMounted:!1,isLeaving:!1,isUnmounting:!1,leavingVNodes:new Map};return B0(()=>{e.isMounted=!0}),Ot(()=>{e.isUnmounting=!0}),e}const qe=[Function,Array],ha={mode:String,appear:Boolean,persisted:Boolean,onBeforeEnter:qe,onEnter:qe,onAfterEnter:qe,onEnterCancelled:qe,onBeforeLeave:qe,onLeave:qe,onAfterLeave:qe,onLeaveCancelled:qe,onBeforeAppear:qe,onAppear:qe,onAfterAppear:qe,onAppearCancelled:qe},Zs={name:"BaseTransition",props:ha,setup(e,{slots:n}){const t=Ha(),o=Ws();return()=>{const a=n.default&&ba(n.default(),!0),s=a&&a.length?va(a):t.subTree?dn():void 0;if(!s)return;const r=K(e),{mode:i}=r;if(o.isLeaving)return s0(s);const l=qt(s);if(!l)return s0(s);const p=y0(l,r,o,t);l.type!==xe&&qn(l,p);let f=t.subTree&&qt(t.subTree);if(f&&f.type!==xe&&!En(f,l)&&at(t.subTree)){let u=y0(f,r,o,t);if(qn(f,u),i==="out-in"&&l.type!==xe)return o.isLeaving=!0,u.afterLeave=()=>{if(o.isLeaving=!1,!(t.job.flags&8))if(t.effect.flags&2){const _=()=>{t.job.flags&8||t.update()};_.i=t,Wt(_)}else t.update();delete u.afterLeave,f=void 0},s0(s);i==="in-out"&&l.type!==xe?u.delayLeave=(_,C,L)=>{const q=ma(o,f);q[String(f.key)]=f,_[Re]=()=>{C(),_[Re]=void 0,delete p.delayedLeave,f=void 0},p.delayedLeave=()=>{L(),delete p.delayedLeave,f=void 0}}:f=void 0}else f&&(f=void 0);return s}}};function va(e){let n=e[0];if(e.length>1){for(const t of e)if(t.type!==xe){n=t;break}}return n}const Vs=Zs;function ma(e,n){const{leavingVNodes:t}=e;let o=t.get(n.type);return o||(o=Object.create(null),t.set(n.type,o)),o}function y0(e,n,t,o){const{appear:a,mode:s,persisted:r=!1,onBeforeEnter:i,onEnter:l,onAfterEnter:p,onEnterCancelled:f,onBeforeLeave:u,onLeave:_,onAfterLeave:C,onLeaveCancelled:L,onBeforeAppear:q,onAppear:I,onAfterAppear:F,onAppearCancelled:N}=n,k=String(e.key),A=ma(t,e),H=(D,G)=>{D&&De(D,o,9,G)},le=(D,G)=>{const Z=G[1];H(D,G),B(D)?D.every(Q=>Q.length<=1)&&Z():D.length<=1&&Z()},M={mode:s,persisted:r,beforeEnter(D){let G=i;if(!t.isMounted)if(a)G=q||i;else return;D[Re]&&D[Re](!0);const Z=A[k];if(Z&&En(e,Z)){let Q=Z.el[Re];if(!Q){const R=at(Z);Q=R&&R.el[Re]}Q&&Q()}H(G,[D])},enter(D){if(D[Re]){M.delayedLeave&&M.delayedLeave();return}let G=l,Z=p,Q=f;if(!t.isMounted)if(a)G=I||l,Z=F||p,Q=N||f;else return;let R=!1;D[Yn]=ce=>{R||(R=!0,ce?H(Q,[D]):H(Z,[D]),M.delayedLeave&&M.delayedLeave(),D[Yn]=void 0)};const V=D[Yn].bind(null,!1);G?le(G,[D,V]):V()},leave(D,G){const Z=String(e.key);if(D[Yn]&&D[Yn](!0),t.isUnmounting)return G();H(u,[D]);let Q=!1;D[Re]=V=>{Q||(Q=!0,G(),V?H(L,[D]):H(C,[D]),D[Re]=void 0,A[Z]===e&&delete A[Z])};const R=D[Re].bind(null,!1);A[Z]=e,_?le(_,[D,R]):R()},clone(D){const G=y0(D,n,t,o);return G.afterLeave=()=>{M.afterLeave&&M.afterLeave()},G.delayLeave=(Z,Q,R)=>{M.delayLeave?M.delayLeave(Z,Q,R):R()},G.delayedLeave=()=>{M.delayedLeave&&M.delayedLeave()},G}};return M}function s0(e){if(Vt(e))return e=xn(e),e.children=null,e}function qt(e){if(!Vt(e))return Zt(e.type)&&e.children?va(e.children):e;if(e.component)return e.component.subTree;const{shapeFlag:n,children:t}=e;if(t){if(n&16)return t[0];if(n&32&&Y(t.default))return t.default()}}function qn(e,n){if(e.shapeFlag&6&&e.component){e.transition=n;const t=e.component.subTree;qn(Zt(t.type)&&qt(t)||t,n)}else if(e.shapeFlag&128){const t=e.suspense;if(t){const o=t.isHydrating?t.pendingBranch:t.activeBranch;o&&qn(o,n.clone(o))}else e.ssContent.transition=n.clone(e.ssContent),e.ssFallback.transition=n.clone(e.ssFallback)}else if(e.transition=n,e.type===de&&B(e.children)){const t=Ca(e.children,!1);t&&qn(t,n)}}function ba(e,n=!1,t){let o=[],a=0;for(let s=0;s<e.length;s++){let r=e[s];const i=t==null?r.key:String(t)+String(r.key!=null?r.key:s);r.type===de?(r.patchFlag&128&&a++,o=o.concat(ba(r.children,n,i))):(n||r.type!==xe)&&o.push(i!=null?xn(r,{key:i}):r)}if(a>1)for(let s=0;s<o.length;s++)o[s].patchFlag=-2;return o}function at(e){if(e.component)return at(e.component.subTree);if(e.type===de){const n=B(e.children)&&Ca(e.children,!1);return n?at(n):void 0}if(e.type!==xe)return e}function xa(e){e.ids=[e.ids[0]+e.ids[2]+++"-",0,0]}function Q0(e,n){let t;return!!((t=Object.getOwnPropertyDescriptor(e,n))&&!t.configurable)}const kt=new WeakMap;function $n(e,n,t,o,a=!1){if(B(e)){e.forEach((q,I)=>$n(q,n&&(B(n)?n[I]:n),t,o,a));return}if(Qn(o)&&!a){o.shapeFlag&512&&o.type.__asyncResolved&&o.component.subTree.component&&$n(e,n,t,o.component.subTree);return}const s=o.shapeFlag&4?I0(o.component):o.el,r=a?null:s,{i,r:l}=e,p=n&&n.r,f=i.refs===oe?i.refs={}:i.refs,u=i.setupState,_=K(u),C=u===oe?Do:q=>Q0(f,q)?!1:W(_,q),L=(q,I)=>!(I&&Q0(f,I));if(p!=null&&p!==l){if(J0(n),ie(p))f[p]=null,C(p)&&(u[p]=null);else if(ye(p)){const q=n;L(p,q.k)&&(p.value=null),q.k&&(f[q.k]=null)}}if(Y(l))dt(l,i,12,[r,f]);else{const q=ie(l),I=ye(l);if(q||I){const F=()=>{if(e.f){const N=q?C(l)?u[l]:f[l]:L()||!e.k?l.value:f[e.k];if(a)B(N)&&E0(N,s);else if(B(N))N.includes(s)||N.push(s);else if(q)f[l]=[s],C(l)&&(u[l]=f[l]);else{const k=[s];L(l,e.k)&&(l.value=k),e.k&&(f[e.k]=k)}}else q?(f[l]=r,C(l)&&(u[l]=r)):I&&(L(l,e.k)&&(l.value=r),e.k&&(f[e.k]=r))};if(r){const N=()=>{F(),kt.delete(e)};N.id=-1,kt.set(e,N),_e(N,t)}else J0(e),F()}}}function J0(e){const n=kt.get(e);n&&(n.flags|=8,kt.delete(e))}Yt().requestIdleCallback;Yt().cancelIdleCallback;const Qn=e=>!!e.type.__asyncLoader,Vt=e=>e.type.__isKeepAlive;function js(e,n){ya(e,"a",n)}function Xs(e,n){ya(e,"da",n)}function ya(e,n,t=Ce){const o=e.__wdc||(e.__wdc=()=>{let a=t;for(;a;){if(a.isDeactivated)return;a=a.parent}return e()});if(st(n,o,t),t){let a=t.parent;for(;a&&a.parent;)Vt(a.parent.vnode)&&Ks(o,n,t,a),a=a.parent}}function Ks(e,n,t,o){const a=st(n,e,o,!0),s=st("um",()=>E0(o[n],a),t);s.flags=16}function st(e,n,t=Ce,o=!1){if(t){const a=t[e]||(t[e]=[]),s=n.__weh||(n.__weh=(...r)=>{Xe();const i=pt(t),l=De(n,t,e,r);return i(),Ke(),l});return o?a.unshift(s):a.push(s),s}}const rn=e=>(n,t=Ce)=>{(!ct||e==="sp")&&st(e,(...o)=>n(...o),t)},$s=rn("bm"),B0=rn("m"),Qs=rn("bu"),Js=rn("u"),Ot=rn("bum"),er=rn("um"),nr=rn("sp"),tr=rn("rtg"),or=rn("rtc");function ar(e,n=Ce){st("ec",e,n)}const sr=Symbol.for("v-ndc");function wn(e,n,t,o){let a;const s=t,r=B(e);if(r||ie(e)){const i=r&&mn(e);let l=!1,p=!1;i&&(l=!Oe(e),p=$e(e),e=Mt(e)),a=new Array(e.length);for(let f=0,u=e.length;f<u;f++)a[f]=n(l?p?bn(Pe(e[f])):Pe(e[f]):e[f],f,void 0,s)}else if(typeof e=="number")if(!Number.isInteger(e)||e<0)a=[];else{a=new Array(e);for(let i=0;i<e;i++)a[i]=n(i+1,i,void 0,s)}else if($(e))if(e[Symbol.iterator])a=Array.from(e,(i,l)=>n(i,l,void 0,s));else{const i=Object.keys(e);a=new Array(i.length);for(let l=0,p=i.length;l<p;l++){const f=i[l];a[l]=n(e[f],f,l,s)}}else a=[];return a}const g0=e=>e?Ua(e)?I0(e):g0(e.parent):null,Jn=pe(Object.create(null),{$:e=>e,$el:e=>e.vnode.el,$data:e=>e.data,$props:e=>e.props,$attrs:e=>e.attrs,$slots:e=>e.slots,$refs:e=>e.refs,$parent:e=>g0(e.parent),$root:e=>g0(e.root),$host:e=>e.ce,$emit:e=>e.emit,$options:e=>wa(e),$forceUpdate:e=>e.f||(e.f=()=>{Wt(e.update)}),$nextTick:e=>e.n||(e.n=x0.bind(e.proxy)),$watch:e=>Ms.bind(e)}),r0=(e,n)=>e!==oe&&!e.__isScriptSetup&&W(e,n),rr={get({_:e},n){if(n==="__v_skip")return!0;const{ctx:t,setupState:o,data:a,props:s,accessCache:r,type:i,appContext:l}=e;if(n[0]!=="$"){const _=r[n];if(_!==void 0)switch(_){case 1:return o[n];case 2:return a[n];case 4:return t[n];case 3:return s[n]}else{if(r0(o,n))return r[n]=1,o[n];if(a!==oe&&W(a,n))return r[n]=2,a[n];if(W(s,n))return r[n]=3,s[n];if(t!==oe&&W(t,n))return r[n]=4,t[n];w0&&(r[n]=0)}}const p=Jn[n];let f,u;if(p)return n==="$attrs"&&be(e.attrs,"get",""),p(e);if((f=i.__cssModules)&&(f=f[n]))return f;if(t!==oe&&W(t,n))return r[n]=4,t[n];if(u=l.config.globalProperties,W(u,n))return u[n]},set({_:e},n,t){const{data:o,setupState:a,ctx:s}=e;return r0(a,n)?(a[n]=t,!0):o!==oe&&W(o,n)?(o[n]=t,!0):W(e.props,n)||n[0]==="$"&&n.slice(1)in e?!1:(s[n]=t,!0)},has({_:{data:e,setupState:n,accessCache:t,ctx:o,appContext:a,props:s,type:r}},i){let l;return!!(t[i]||e!==oe&&i[0]!=="$"&&W(e,i)||r0(n,i)||W(s,i)||W(o,i)||W(Jn,i)||W(a.config.globalProperties,i)||(l=r.__cssModules)&&l[i])},defineProperty(e,n,t){return t.get!=null?e._.accessCache[n]=0:W(t,"value")&&this.set(e,n,t.value,null),Reflect.defineProperty(e,n,t)}};function eo(e){return B(e)?e.reduce((n,t)=>(n[t]=null,n),{}):e}let w0=!0;function ir(e){const n=wa(e),t=e.proxy,o=e.ctx;w0=!1,n.beforeCreate&&no(n.beforeCreate,e,"bc");const{data:a,computed:s,methods:r,watch:i,provide:l,inject:p,created:f,beforeMount:u,mounted:_,beforeUpdate:C,updated:L,activated:q,deactivated:I,beforeDestroy:F,beforeUnmount:N,destroyed:k,unmounted:A,render:H,renderTracked:le,renderTriggered:M,errorCaptured:D,serverPrefetch:G,expose:Z,inheritAttrs:Q,components:R,directives:V,filters:ce}=n;if(p&&lr(p,o,null),r)for(const ee in r){const j=r[ee];Y(j)&&(o[ee]=j.bind(t))}if(a){const ee=a.call(t,t);$(ee)&&(e.data=P0(ee))}if(w0=!0,s)for(const ee in s){const j=s[ee],me=Y(j)?j.bind(t,t):Y(j.get)?j.get.bind(t,t):Ve,Pn=!Y(j)&&Y(j.set)?j.set.bind(t):Ve,Qe=Se({get:me,set:Pn});Object.defineProperty(o,ee,{enumerable:!0,configurable:!0,get:()=>Qe.value,set:Te=>Qe.value=Te})}if(i)for(const ee in i)ga(i[ee],o,t,ee);if(l){const ee=Y(l)?l.call(t):l;Reflect.ownKeys(ee).forEach(j=>{Ys(j,ee[j])})}f&&no(f,e,"c");function ne(ee,j){B(j)?j.forEach(me=>ee(me.bind(t))):j&&ee(j.bind(t))}if(ne($s,u),ne(B0,_),ne(Qs,C),ne(Js,L),ne(js,q),ne(Xs,I),ne(ar,D),ne(or,le),ne(tr,M),ne(Ot,N),ne(er,A),ne(nr,G),B(Z))if(Z.length){const ee=e.exposed||(e.exposed={});Z.forEach(j=>{Object.defineProperty(ee,j,{get:()=>t[j],set:me=>t[j]=me,enumerable:!0})})}else e.exposed||(e.exposed={});H&&e.render===Ve&&(e.render=H),Q!=null&&(e.inheritAttrs=Q),R&&(e.components=R),V&&(e.directives=V),G&&xa(e)}function lr(e,n,t=Ve){B(e)&&(e=_0(e));for(const o in e){const a=e[o];let s;$(a)?"default"in a?s=zt(a.from||o,a.default,!0):s=zt(a.from||o):s=zt(a),ye(s)?Object.defineProperty(n,o,{enumerable:!0,configurable:!0,get:()=>s.value,set:r=>s.value=r}):n[o]=s}}function no(e,n,t){De(B(e)?e.map(o=>o.bind(n.proxy)):e.bind(n.proxy),n,t)}function ga(e,n,t,o){let a=o.includes(".")?ua(t,o):()=>t[o];if(ie(e)){const s=n[e];Y(s)&&a0(a,s)}else if(Y(e))a0(a,e.bind(t));else if($(e))if(B(e))e.forEach(s=>ga(s,n,t,o));else{const s=Y(e.handler)?e.handler.bind(t):n[e.handler];Y(s)&&a0(a,s,e)}}function wa(e){const n=e.type,{mixins:t,extends:o}=n,{mixins:a,optionsCache:s,config:{optionMergeStrategies:r}}=e.appContext,i=s.get(n);let l;return i?l=i:!a.length&&!t&&!o?l=n:(l={},a.length&&a.forEach(p=>Pt(l,p,r,!0)),Pt(l,n,r)),$(n)&&s.set(n,l),l}function Pt(e,n,t,o=!1){const{mixins:a,extends:s}=n;s&&Pt(e,s,t,!0),a&&a.forEach(r=>Pt(e,r,t,!0));for(const r in n)if(!(o&&r==="expose")){const i=cr[r]||t&&t[r];e[r]=i?i(e[r],n[r]):n[r]}return e}const cr={data:to,props:oo,emits:oo,methods:Wn,computed:Wn,beforeCreate:we,created:we,beforeMount:we,mounted:we,beforeUpdate:we,updated:we,beforeDestroy:we,beforeUnmount:we,destroyed:we,unmounted:we,activated:we,deactivated:we,errorCaptured:we,serverPrefetch:we,components:Wn,directives:Wn,watch:dr,provide:to,inject:fr};function to(e,n){return n?e?function(){return pe(Y(e)?e.call(this,this):e,Y(n)?n.call(this,this):n)}:n:e}function fr(e,n){return Wn(_0(e),_0(n))}function _0(e){if(B(e)){const n={};for(let t=0;t<e.length;t++)n[e[t]]=e[t];return n}return e}function we(e,n){return e?[...new Set([].concat(e,n))]:n}function Wn(e,n){return e?pe(Object.create(null),e,n):n}function oo(e,n){return e?B(e)&&B(n)?[...new Set([...e,...n])]:pe(Object.create(null),eo(e),eo(n??{})):n}function dr(e,n){if(!e)return n;if(!n)return e;const t=pe(Object.create(null),e);for(const o in n)t[o]=we(e[o],n[o]);return t}function _a(){return{app:null,config:{isNativeTag:Do,performance:!1,globalProperties:{},optionMergeStrategies:{},errorHandler:void 0,warnHandler:void 0,compilerOptions:{}},mixins:[],components:{},directives:{},provides:Object.create(null),optionsCache:new WeakMap,propsCache:new WeakMap,emitsCache:new WeakMap}}let pr=0;function ur(e,n){return function(o,a=null){Y(o)||(o=pe({},o)),a!=null&&!$(a)&&(a=null);const s=_a(),r=new WeakSet,i=[];let l=!1;const p=s.app={_uid:pr++,_component:o,_props:a,_container:null,_context:s,_instance:null,version:Zr,get config(){return s.config},set config(f){},use(f,...u){return r.has(f)||(f&&Y(f.install)?(r.add(f),f.install(p,...u)):Y(f)&&(r.add(f),f(p,...u))),p},mixin(f){return s.mixins.includes(f)||s.mixins.push(f),p},component(f,u){return u?(s.components[f]=u,p):s.components[f]},directive(f,u){return u?(s.directives[f]=u,p):s.directives[f]},mount(f,u,_){if(!l){const C=p._ceVNode||ve(o,a);return C.appContext=s,_===!0?_="svg":_===!1&&(_=void 0),e(C,f,_),l=!0,p._container=f,f.__vue_app__=p,I0(C.component)}},onUnmount(f){i.push(f)},unmount(){l&&(De(i,p._instance,16),e(null,p._container),delete p._container.__vue_app__)},provide(f,u){return s.provides[f]=u,p},runWithContext(f){const u=Nn;Nn=p;try{return f()}finally{Nn=u}}};return p}}let Nn=null;const hr=(e,n)=>n==="modelValue"||n==="model-value"?e.modelModifiers:e[`${n}Modifiers`]||e[`${Ne(n)}Modifiers`]||e[`${On(n)}Modifiers`];function vr(e,n,...t){if(e.isUnmounted)return;const o=e.vnode.props||oe;let a=t;const s=n.startsWith("update:"),r=s&&hr(o,n.slice(7));r&&(r.trim&&(a=t.map(f=>ie(f)?f.trim():f)),r.number&&(a=a.map(Ja)));let i,l=o[i=$t(n)]||o[i=$t(Ne(n))];!l&&s&&(l=o[i=$t(On(n))]),l&&De(l,e,6,a);const p=o[i+"Once"];if(p){if(!e.emitted)e.emitted={};else if(e.emitted[i])return;e.emitted[i]=!0,De(p,e,6,a)}}const mr=new WeakMap;function za(e,n,t=!1){const o=t?mr:n.emitsCache,a=o.get(e);if(a!==void 0)return a;const s=e.emits;let r={},i=!1;if(!Y(e)){const l=p=>{const f=za(p,n,!0);f&&(i=!0,pe(r,f))};!t&&n.mixins.length&&n.mixins.forEach(l),e.extends&&l(e.extends),e.mixins&&e.mixins.forEach(l)}return!s&&!i?($(e)&&o.set(e,null),null):(B(s)?s.forEach(l=>r[l]=null):pe(r,s),$(e)&&o.set(e,r),r)}function jt(e,n){return!e||!Nt(n)?!1:(n=n.slice(2),n=n==="Once"?n:n.replace(/Once$/,""),W(e,n[0].toLowerCase()+n.slice(1))||W(e,On(n))||W(e,n))}function ao(e){const{type:n,vnode:t,proxy:o,withProxy:a,propsOptions:[s],slots:r,attrs:i,emit:l,render:p,renderCache:f,props:u,data:_,setupState:C,ctx:L,inheritAttrs:q}=e,I=At(e);let F,N;try{if(t.shapeFlag&4){const A=a||o,H=A;F=Ge(p.call(H,A,f,u,C,_,L)),N=i}else{const A=n;F=Ge(A.length>1?A(u,{attrs:i,slots:r,emit:l}):A(u,null)),N=n.props?i:br(i)}}catch(A){kn.length=0,Gt(A,e,1),F=ve(xe)}let k=F;if(N&&q!==!1){const A=Object.keys(N),{shapeFlag:H}=k;A.length&&H&7&&(s&&A.some(Ft)&&(N=xr(N,s)),k=xn(k,N,!1,!0))}if(t.dirs&&(k=xn(k,null,!1,!0),k.dirs=k.dirs?k.dirs.concat(t.dirs):t.dirs),t.transition){const A=Zt(k.type)&&qt(k)||k;qn(A,t.transition)}return F=k,At(I),F}function Ca(e,n=!0){let t;for(let o=0;o<e.length;o++){const a=e[o];if(it(a)){if(a.type!==xe||a.children==="v-if"){if(t)return;t=a}}else return}return t}const br=e=>{let n;for(const t in e)(t==="class"||t==="style"||Nt(t))&&((n||(n={}))[t]=e[t]);return n},xr=(e,n)=>{const t={};for(const o in e)(!Ft(o)||!(o.slice(9)in n))&&(t[o]=e[o]);return t};function yr(e,n,t){const{props:o,children:a,component:s}=e,{props:r,children:i,patchFlag:l}=n,p=s.emitsOptions;if(n.dirs||n.transition)return!0;if(t&&l>=0){if(l&1024)return!0;if(l&16)return o?so(o,r,p):!!r;if(l&8){const f=n.dynamicProps;for(let u=0;u<f.length;u++){const _=f[u];if(Ta(r,o,_)&&!jt(p,_))return!0}}}else return(a||i)&&(!i||!i.$stable)?!0:o===r?!1:o?r?so(o,r,p):!0:!!r;return!1}function so(e,n,t){const o=Object.keys(n);if(o.length!==Object.keys(e).length)return!0;for(let a=0;a<o.length;a++){const s=o[a];if(!W(e,s)||Ta(n,e,s)&&!jt(t,s))return!0}return!1}function Ta(e,n,t){const o=e[t],a=n[t];return t==="style"&&$(o)&&$(a)?!Ut(o,a):o!==a}function gr({vnode:e,parent:n,suspense:t},o){for(;n;){const a=n.subTree;if(a.suspense&&a.suspense.activeBranch===e&&(a.suspense.vnode.el=a.el=o,e=a),a===e)(e=n.vnode).el=o,n=n.parent;else break}t&&t.activeBranch===e&&(t.vnode.el=o)}const Ea={},Sa=()=>Object.create(Ea),Ra=e=>Object.getPrototypeOf(e)===Ea;function wr(e,n,t,o=!1){const a={},s=Sa();e.propsDefaults=Object.create(null),Aa(e,n,a,s);for(const r in e.propsOptions[0])r in a||(a[r]=void 0);t?e.props=o?a:Ss(a):e.type.props?e.props=a:e.props=s,e.attrs=s}function _r(e,n,t,o){const{props:a,attrs:s,vnode:{patchFlag:r}}=e,i=K(a),[l]=e.propsOptions;let p=!1;if((o||r>0)&&!(r&16)){if(r&8){const f=e.vnode.dynamicProps;for(let u=0;u<f.length;u++){let _=f[u];if(jt(e.emitsOptions,_))continue;const C=n[_];if(l)if(W(s,_))C!==s[_]&&(s[_]=C,p=!0);else{const L=Ne(_);a[L]=z0(l,i,L,C,e,!1)}else C!==s[_]&&(s[_]=C,p=!0)}}}else{Aa(e,n,a,s)&&(p=!0);let f;for(const u in i)(!n||!W(n,u)&&((f=On(u))===u||!W(n,f)))&&(l?t&&(t[u]!==void 0||t[f]!==void 0)&&(a[u]=z0(l,i,u,void 0,e,!0)):delete a[u]);if(s!==i)for(const u in s)(!n||!W(n,u))&&(delete s[u],p=!0)}p&&sn(e.attrs,"set","")}function Aa(e,n,t,o){const[a,s]=e.propsOptions;let r=!1,i;if(n)for(let l in n){if(jn(l))continue;const p=n[l];let f;a&&W(a,f=Ne(l))?!s||!s.includes(f)?t[f]=p:(i||(i={}))[f]=p:jt(e.emitsOptions,l)||(!(l in o)||p!==o[l])&&(o[l]=p,r=!0)}if(s){const l=K(t),p=i||oe;for(let f=0;f<s.length;f++){const u=s[f];t[u]=z0(a,l,u,p[u],e,!W(p,u))}}return r}function z0(e,n,t,o,a,s){const r=e[t];if(r!=null){const i=W(r,"default");if(i&&o===void 0){const l=r.default;if(r.type!==Function&&!r.skipFactory&&Y(l)){const{propsDefaults:p}=a;if(t in p)o=p[t];else{const f=pt(a);o=p[t]=l.call(null,n),f()}}else o=l;a.ce&&a.ce._setProp(t,o)}r[0]&&(s&&!i?o=!1:r[1]&&(o===""||o===On(t))&&(o=!0))}return o}const zr=new WeakMap;function qa(e,n,t=!1){const o=t?zr:n.propsCache,a=o.get(e);if(a)return a;const s=e.props,r={},i=[];let l=!1;if(!Y(e)){const f=u=>{l=!0;const[_,C]=qa(u,n,!0);pe(r,_),C&&i.push(...C)};!t&&n.mixins.length&&n.mixins.forEach(f),e.extends&&f(e.extends),e.mixins&&e.mixins.forEach(f)}if(!s&&!l)return $(e)&&o.set(e,Sn),Sn;if(B(s))for(let f=0;f<s.length;f++){const u=Ne(s[f]);ro(u)&&(r[u]=oe)}else if(s)for(const f in s){const u=Ne(f);if(ro(u)){const _=s[f],C=r[u]=B(_)||Y(_)?{type:_}:pe({},_),L=C.type;let q=!1,I=!0;if(B(L))for(let F=0;F<L.length;++F){const N=L[F],k=Y(N)&&N.name;if(k==="Boolean"){q=!0;break}else k==="String"&&(I=!1)}else q=Y(L)&&L.name==="Boolean";C[0]=q,C[1]=I,(q||W(C,"default"))&&i.push(u)}}const p=[r,i];return $(e)&&o.set(e,p),p}function ro(e){return e[0]!=="$"&&!jn(e)}const N0=e=>e==="_"||e==="_ctx"||e==="$stable",F0=e=>B(e)?e.map(Ge):[Ge(e)],Cr=(e,n,t)=>{if(n._n)return n;const o=_t((...a)=>F0(n(...a)),t);return o._c=!1,o},ka=(e,n,t)=>{const o=e._ctx;for(const a in e){if(N0(a))continue;const s=e[a];if(Y(s))n[a]=Cr(a,s,o);else if(s!=null){const r=F0(s);n[a]=()=>r}}},Oa=(e,n)=>{const t=F0(n);e.slots.default=()=>t},Pa=(e,n,t)=>{for(const o in n)(t||!N0(o))&&(e[o]=n[o])},Tr=(e,n,t)=>{const o=e.slots=Sa();if(e.vnode.shapeFlag&32){const a=n._;a?(Pa(o,n,t),t&&Io(o,"_",a,!0)):ka(n,o)}else n&&Oa(e,n)},Er=(e,n,t)=>{const{vnode:o,slots:a}=e;let s=!0,r=oe;if(o.shapeFlag&32){const i=n._;i?t&&i===1?s=!1:Pa(a,n,t):(s=!n.$stable,ka(n,a)),r=n}else n&&(Oa(e,n),r={default:1});if(s)for(const i in a)!N0(i)&&r[i]==null&&delete a[i]},_e=Or;function Sr(e){return Rr(e)}function Rr(e,n){const t=Yt();t.__VUE__=!0;const{insert:o,remove:a,patchProp:s,createElement:r,createText:i,createComment:l,setText:p,setElementText:f,parentNode:u,nextSibling:_,setScopeId:C=Ve,insertStaticContent:L}=e,q=(c,d,m,z=null,y=null,w=null,S=void 0,E=null,T=!!d.dynamicChildren)=>{if(c===d)return;c&&!En(c,d)&&(z=Dn(c),Te(c,y,w,!0),c=null),d.patchFlag===-2&&(T=!1,d.dynamicChildren=null),d.dynamicChildren&&c&&c.dynamicChildren&&c.dynamicChildren.hasOnce&&(d.dynamicChildren===Sn&&(d.dynamicChildren=[]),d.dynamicChildren.hasOnce=!0);const{type:g,ref:O,shapeFlag:v}=d;switch(g){case Xt:I(c,d,m,z);break;case xe:F(c,d,m,z);break;case Ct:c==null&&N(d,m,z,S);break;case de:R(c,d,m,z,y,w,S,E,T);break;default:v&1?H(c,d,m,z,y,w,S,E,T):v&6?V(c,d,m,z,y,w,S,E,T):(v&64||v&128)&&g.process(c,d,m,z,y,w,S,E,T,Je)}O!=null&&y?$n(O,c&&c.ref,w,d||c,!d):O==null&&c&&c.ref!=null&&$n(c.ref,null,w,c,!0)},I=(c,d,m,z)=>{if(c==null)o(d.el=i(d.children),m,z);else{const y=d.el=c.el;d.children!==c.children&&p(y,d.children)}},F=(c,d,m,z)=>{c==null?o(d.el=l(d.children||""),m,z):d.el=c.el},N=(c,d,m,z)=>{[c.el,c.anchor]=L(c.children,d,m,z,c.el,c.anchor)},k=({el:c,anchor:d},m,z)=>{let y;for(;c&&c!==d;)y=_(c),o(c,m,z),c=y;o(d,m,z)},A=({el:c,anchor:d})=>{let m;for(;c&&c!==d;)m=_(c),a(c),c=m;a(d)},H=(c,d,m,z,y,w,S,E,T)=>{if(d.type==="svg"?S="svg":d.type==="math"&&(S="mathml"),c==null)le(d,m,z,y,w,S,E,T);else{const g=c.el&&c.el._isVueCE?c.el:null;try{g&&g._beginPatch(),G(c,d,y,w,S,E,T)}finally{g&&g._endPatch()}}},le=(c,d,m,z,y,w,S,E)=>{let T,g;const{props:O,shapeFlag:v,transition:h,dirs:x}=c;if(T=c.el=r(c.type,w,O&&O.is,O),v&8?f(T,c.children):v&16&&D(c.children,T,null,z,y,i0(c,w),S,E),x&&gn(c,null,z,"created"),M(T,c,c.scopeId,S,z),O){for(const X in O)X!=="value"&&!jn(X)&&s(T,X,null,O[X],w,z);"value"in O&&s(T,"value",null,O.value,w),(g=O.onVnodeBeforeMount)&&He(g,z,c)}x&&gn(c,null,z,"beforeMount");const P=Ar(y,h);P?h.beforeEnter(T):h&&!h.persisted&&(T[kr]=!0),o(T,d,m),((g=O&&O.onVnodeMounted)||P||x)&&_e(()=>{try{g&&He(g,z,c),P&&h.enter(T),x&&gn(c,null,z,"mounted")}finally{}},y)},M=(c,d,m,z,y)=>{if(m&&C(c,m),z)for(let w=0;w<z.length;w++)C(c,z[w]);if(y){let w=y.subTree;if(d===w||Ba(w.type)&&(w.ssContent===d||w.ssFallback===d)){const S=y.vnode;M(c,S,S.scopeId,S.slotScopeIds,y.parent)}}},D=(c,d,m,z,y,w,S,E,T=0)=>{for(let g=T;g<c.length;g++){const O=c[g]=E?an(c[g]):Ge(c[g]);q(null,O,d,m,z,y,w,S,E)}},G=(c,d,m,z,y,w,S)=>{const E=d.el=c.el;let{patchFlag:T,dynamicChildren:g,dirs:O}=d;T|=c.patchFlag&16;const v=c.props||oe,h=d.props||oe;let x;if(m&&_n(m,!1),(x=h.onVnodeBeforeUpdate)&&He(x,m,d,c),O&&gn(d,c,m,"beforeUpdate"),m&&_n(m,!0),g&&(!c.dynamicChildren||c.dynamicChildren.length!==g.length)&&(T=0,S=!1,g=null),(v.innerHTML&&h.innerHTML==null||v.textContent&&h.textContent==null)&&f(E,""),g?Z(c.dynamicChildren,g,E,m,z,i0(d,y),w):S||j(c,d,E,null,m,z,i0(d,y),w,!1),T>0){if(T&16)Q(E,v,h,m,y);else if(T&2&&v.class!==h.class&&s(E,"class",null,h.class,y),T&4&&s(E,"style",v.style,h.style,y),T&8){const P=d.dynamicProps;for(let X=0;X<P.length;X++){const J=P[X],fe=v[J],ue=h[J];(ue!==fe||J==="value")&&s(E,J,fe,ue,y,m)}}T&1&&c.children!==d.children&&f(E,d.children)}else!S&&g==null&&Q(E,v,h,m,y);((x=h.onVnodeUpdated)||O)&&_e(()=>{x&&He(x,m,d,c),O&&gn(d,c,m,"updated")},z)},Z=(c,d,m,z,y,w,S)=>{for(let E=0;E<d.length;E++){const T=c[E],g=d[E],O=T.el||et(T),v=O&&(T.type===de||!En(T,g)||T.shapeFlag&198)?u(O):m;q(T,g,v,null,z,y,w,S,!0)}},Q=(c,d,m,z,y)=>{if(d!==m){if(d!==oe)for(const w in d)!jn(w)&&!(w in m)&&s(c,w,d[w],null,y,z);for(const w in m){if(jn(w))continue;const S=m[w],E=d[w];S!==E&&w!=="value"&&s(c,w,E,S,y,z)}"value"in m&&s(c,"value",d.value,m.value,y)}},R=(c,d,m,z,y,w,S,E,T)=>{const g=d.el=c?c.el:i(""),O=d.anchor=c?c.anchor:i("");let{patchFlag:v,dynamicChildren:h,slotScopeIds:x}=d;x&&(E=E?E.concat(x):x),c==null?(o(g,m,z),o(O,m,z),D(d.children||[],m,O,y,w,S,E,T)):v>0&&v&64&&h&&c.dynamicChildren&&c.dynamicChildren.length===h.length?(Z(c.dynamicChildren,h,m,y,w,S,E),(d.key!=null||y&&d===y.subTree)&&Da(c,d,!0)):j(c,d,m,O,y,w,S,E,T)},V=(c,d,m,z,y,w,S,E,T)=>{d.slotScopeIds=E,c==null?d.shapeFlag&512?y.ctx.activate(d,m,z,S,T):ce(d,m,z,y,w,S,T):se(c,d,T)},ce=(c,d,m,z,y,w,S)=>{const E=c.component=Ir(c,z,y);if(Vt(c)&&(E.ctx.renderer=Je),Yr(E,!1,S),E.asyncDep){if(y&&y.registerDep(E,ne,S,w),!c.el){const T=E.subTree=ve(xe);F(null,T,d,m),c.placeholder=T.el}}else ne(E,c,d,m,y,w,S)},se=(c,d,m)=>{const z=d.component=c.component;if(yr(c,d,m))if(z.asyncDep&&!z.asyncResolved){d.el=c.el,d.placeholder=c.placeholder,ee(z,d,m);return}else z.next=d,z.update();else d.el=c.el,d.placeholder=c.placeholder,z.vnode=d},ne=(c,d,m,z,y,w,S)=>{const E=()=>{if(c.isMounted){let{next:v,bu:h,u:x,parent:P,vnode:X}=c;{const Ie=La(c);if(Ie){v&&(v.el=X.el,ee(c,v,S)),Ie.asyncDep.then(()=>{const en=()=>{c.job.flags&8||(y&&y.pendingBranch?_e(en,y):g())};en.flags=48,_e(en,y)});return}}let J=v,fe;_n(c,!1),v?(v.el=X.el,ee(c,v,S)):v=X,h&&Qt(h),(fe=v.props&&v.props.onVnodeBeforeUpdate)&&He(fe,P,v,X),_n(c,!0);const ue=ao(c),Le=c.subTree;c.subTree=ue,q(Le,ue,u(Le.el||et(Le)),Dn(Le),c,y,w),v.el=ue.el,J===null&&gr(c,ue.el),x&&_e(x,y),(fe=v.props&&v.props.onVnodeUpdated)&&_e(()=>He(fe,P,v,X),y)}else{let v;const{el:h,props:x}=d,{bm:P,m:X,parent:J,root:fe,type:ue}=c,Le=Qn(d);_n(c,!1),P&&Qt(P),!Le&&(v=x&&x.onVnodeBeforeMount)&&He(v,J,d),_n(c,!0);{fe.ce&&fe.ce._hasShadowRoot()&&fe.ce._injectChildStyle(ue,c.parent?c.parent.type:void 0);const Ie=c.subTree=ao(c);q(null,Ie,m,z,c,y,w),d.el=Ie.el}if(X&&_e(X,y),!Le&&(v=x&&x.onVnodeMounted)){const Ie=d;_e(()=>He(v,J,Ie),y)}(d.shapeFlag&256||J&&Qn(J.vnode)&&J.vnode.shapeFlag&256)&&c.a&&_e(c.a,y),c.isMounted=!0,d=m=z=null}};c.scope.on();const T=c.effect=new Mo(E);c.scope.off();const g=c.update=T.run.bind(T),O=c.job=T.runIfDirty.bind(T);O.i=c,O.id=c.uid,T.scheduler=()=>Wt(O),_n(c,!0),g()},ee=(c,d,m)=>{d.component=c;const z=c.vnode.props;c.vnode=d,c.next=null,_r(c,d.props,z,m),Er(c,d.children,m),Xe(),la(c),Ke()},j=(c,d,m,z,y,w,S,E,T=!1)=>{const g=c&&c.children,O=c?c.shapeFlag:0,v=d.children,{patchFlag:h,shapeFlag:x}=d;if(h>0){if(h&128){Pn(g,v,m,z,y,w,S,E,T);return}else if(h&256){me(g,v,m,z,y,w,S,E,T);return}}x&8?(O&16&&yn(g,y,w),v!==g&&f(m,v)):O&16?x&16?Pn(g,v,m,z,y,w,S,E,T):yn(g,y,w,!0):(O&8&&f(m,""),x&16&&D(v,m,z,y,w,S,E,T))},me=(c,d,m,z,y,w,S,E,T)=>{c=c||Sn,d=d||Sn;const g=c.length,O=d.length,v=Math.min(g,O);let h;for(h=0;h<v;h++){const x=d[h]=T?an(d[h]):Ge(d[h]);q(c[h],x,m,null,y,w,S,E,T)}g>O?yn(c,y,w,!0,!1,v):D(d,m,z,y,w,S,E,T,v)},Pn=(c,d,m,z,y,w,S,E,T)=>{let g=0;const O=d.length;let v=c.length-1,h=O-1;for(;g<=v&&g<=h;){const x=c[g],P=d[g]=T?an(d[g]):Ge(d[g]);if(En(x,P))q(x,P,m,null,y,w,S,E,T);else break;g++}for(;g<=v&&g<=h;){const x=c[v],P=d[h]=T?an(d[h]):Ge(d[h]);if(En(x,P))q(x,P,m,null,y,w,S,E,T);else break;v--,h--}if(g>v){if(g<=h){const x=h+1,P=x<O?d[x].el:z;for(;g<=h;)q(null,d[g]=T?an(d[g]):Ge(d[g]),m,P,y,w,S,E,T),g++}}else if(g>h)for(;g<=v;)Te(c[g],y,w,!0),g++;else{const x=g,P=g,X=new Map;for(g=P;g<=h;g++){const Ee=d[g]=T?an(d[g]):Ge(d[g]);Ee.key!=null&&X.set(Ee.key,g)}let J,fe=0;const ue=h-P+1;let Le=!1,Ie=0;const en=new Array(ue);for(g=0;g<ue;g++)en[g]=0;for(g=x;g<=v;g++){const Ee=c[g];if(fe>=ue){Te(Ee,y,w,!0);continue}let Ye;if(Ee.key!=null)Ye=X.get(Ee.key);else for(J=P;J<=h;J++)if(en[J-P]===0&&En(Ee,d[J])){Ye=J;break}Ye===void 0?Te(Ee,y,w,!0):(en[Ye-P]=g+1,Ye>=Ie?Ie=Ye:Le=!0,q(Ee,d[Ye],m,null,y,w,S,E,T),fe++)}const H0=Le?qr(en):Sn;for(J=H0.length-1,g=ue-1;g>=0;g--){const Ee=P+g,Ye=d[Ee],U0=d[Ee+1],M0=Ee+1<O?U0.el||et(U0):z;en[g]===0?q(null,Ye,m,M0,y,w,S,E,T):Le&&(J<0||g!==H0[J]?Qe(Ye,m,M0,2):J--)}}},Qe=(c,d,m,z,y=null)=>{const{el:w,type:S,transition:E,children:T,shapeFlag:g}=c;if(g&6){Qe(c.component.subTree,d,m,z);return}if(g&128){c.suspense.move(d,m,z);return}if(g&64){S.move(c,d,m,Je);return}if(S===de){o(w,d,m);for(let v=0;v<T.length;v++)Qe(T[v],d,m,z);o(c.anchor,d,m);return}if(S===Ct){k(c,d,m);return}if(z!==2&&g&1&&E)if(z===0)E.persisted&&!w[Re]?o(w,d,m):(E.beforeEnter(w),o(w,d,m),_e(()=>E.enter(w),y));else{const{leave:v,delayLeave:h,afterLeave:x}=E,P=()=>{c.ctx.isUnmounted?a(w):o(w,d,m)},X=()=>{const J=w._isLeaving||!!w[Re];w._isLeaving&&w[Re](!0),E.persisted&&!J?P():v(w,()=>{P(),x&&x()})};h?h(w,P,X):X()}else o(w,d,m)},Te=(c,d,m,z=!1,y=!1)=>{const{type:w,props:S,ref:E,children:T,dynamicChildren:g,shapeFlag:O,patchFlag:v,dirs:h,cacheIndex:x,memo:P}=c;if((v===-2||g&&g.hasOnce)&&(y=!1),E!=null&&(Xe(),$n(E,null,m,c,!0),Ke()),x!=null&&(!c.ctx||c.ctx===d)&&(d.renderCache[x]=void 0),O&256&&d.ctx.deactivate(c))return;const X=O&1&&h,J=!Qn(c);let fe;if(J&&(fe=S&&S.onVnodeBeforeUnmount)&&He(fe,d,c),O&6)Kt(c.component,m,z);else{if(O&128){c.suspense.unmount(m,z);return}X&&gn(c,null,d,"beforeUnmount"),O&64?c.type.remove(c,d,m,Je,z):g&&!g.hasOnce&&(w!==de||v>0&&v&64)?yn(g,d,m,!1,!0):(w===de&&v&384||!y&&O&16)&&yn(T,d,m),z&&ut(c)}const ue=P!=null&&x==null;(J&&(fe=S&&S.onVnodeUnmounted)||X||ue)&&_e(()=>{fe&&He(fe,d,c),X&&gn(c,null,d,"unmounted"),ue&&(c.el=null)},m)},ut=c=>{const{type:d,el:m,anchor:z,transition:y}=c,w=d===de;if(w&&!y){ht(m,z);return}if(d===Ct){A(c),y&&!y.persisted&&y.afterLeave&&y.afterLeave();return}const S=w?at(c):c,E=()=>{w?u(m)&&ht(m,z):a(m),y&&!y.persisted&&y.afterLeave&&y.afterLeave()};if(S&&S.shapeFlag&1&&y&&!y.persisted){const{leave:T,delayLeave:g}=y,O=S.el,v=()=>T(O,E);g?g(O,E,v):v()}else E()},ht=(c,d)=>{let m;for(;c!==d;)m=_(c),a(c),c=m;a(d)},Kt=(c,d,m)=>{const{bum:z,scope:y,job:w,subTree:S,um:E,m:T,a:g}=c;io(T),io(g),z&&Qt(z),y.stop(),w?(w.flags|=8,Te(S,c,d,m)):S&&(S.transition=c.vnode.transition,Te(S,c,d,m)),E&&_e(E,d);const O=()=>{c.isUnmounted=!0};O.flags=16,_e(O,d)},yn=(c,d,m,z=!1,y=!1,w=0)=>{for(let S=w;S<c.length;S++)Te(c[S],d,m,z,y)},Dn=c=>{if(c.shapeFlag&6)return Dn(c.component.subTree);if(c.shapeFlag&128)return c.suspense.next();const d=_(c.anchor||c.el),m=d&&d[Gs];return m?_(m):d},ln=(c,d,m)=>{const z=c&&d._vnode?void 0:c&&c.component?c.component.uid:Fr();Is(()=>{c==null?d._vnode&&Te(d._vnode,null,null,!0):q(d._vnode||null,c,d,null,null,null,m),d._vnode=c},z)},Je={p:q,um:Te,m:Qe,r:ut,mt:ce,mc:D,pc:j,pbc:Z,n:Dn,o:e};return{render:ln,hydrate:void 0,createApp:ur(ln)}}function i0({type:e,props:n},t){return t==="svg"&&e==="foreignObject"||t==="mathml"&&e==="annotation-xml"&&n&&n.encoding&&n.encoding.includes("html")?void 0:t}function _n({effect:e,job:n},t){t?(e.flags|=32,n.flags|=4):(e.flags&=-33,n.flags&=-5)}function Ar(e,n){return(!e||e&&!e.pendingBranch)&&n&&!n.persisted}function Da(e,n,t=!1){const o=e.children,a=n.children;if(B(o)&&B(a))for(let s=0;s<o.length;s++){const r=o[s];let i=a[s];i.shapeFlag&1&&!i.dynamicChildren&&((i.patchFlag<=0||i.patchFlag===32)&&(i=a[s]=an(a[s]),i.el=r.el),!t&&i.patchFlag!==-2&&Da(r,i)),i.type===Xt&&(i.patchFlag===-1&&(i=a[s]=an(i)),i.el=r.el),i.type===xe&&!i.el&&(i.el=r.el)}}function qr(e){const n=e.slice(),t=[0];let o,a,s,r,i;const l=e.length;for(o=0;o<l;o++){const p=e[o];if(p!==0){if(a=t[t.length-1],e[a]<p){n[o]=a,t.push(o);continue}for(s=0,r=t.length-1;s<r;)i=s+r>>1,e[t[i]]<p?s=i+1:r=i;p<e[t[s]]&&(s>0&&(n[o]=t[s-1]),t[s]=o)}}for(s=t.length,r=t[s-1];s-- >0;)t[s]=r,r=n[r];return t}function La(e){const n=e.subTree.component;if(n)return n.asyncDep&&!n.asyncResolved?n:La(n)}function io(e){if(e)for(let n=0;n<e.length;n++)e[n].flags|=8}function et(e){if(e.placeholder)return e.placeholder;const n=e.component;if(n)return et(n.subTree);const t=e.suspense;return t&&t.activeBranch?et(t.activeBranch):null}const Ba=e=>e.__isSuspense,kr=Symbol("_deferredEnter");function Or(e,n){n&&n.pendingBranch?B(e)?n.effects.push(...e):n.effects.push(e):Fs(e)}const de=Symbol.for("v-fgt"),Xt=Symbol.for("v-txt"),xe=Symbol.for("v-cmt"),Ct=Symbol.for("v-stc"),kn=[];let Ae=null;function ae(e=!1){kn.push(Ae=e?null:[])}function Na(){kn.pop(),Ae=kn[kn.length-1]||null}let rt=1;function Dt(e,n=!1){rt+=e,e<0&&Ae&&n&&(Ae.hasOnce=!0)}function Fa(e){return e.dynamicChildren=rt>0?Ae||Sn:null,Na(),rt>0&&Ae&&Ae.push(e),e}function re(e,n,t,o,a,s){return Fa(b(e,n,t,o,a,s,!0))}function Pr(e,n,t,o,a){return Fa(ve(e,n,t,o,a,!0))}function it(e){return e?e.__v_isVNode===!0:!1}function En(e,n){return e.type===n.type&&e.key===n.key}const Ia=({key:e})=>e??null,Tt=({ref:e,ref_key:n,ref_for:t})=>(typeof e=="number"&&(e=""+e),e!=null?ie(e)||ye(e)||Y(e)?{i:Ze,r:e,k:n,f:!!t}:e:null);function b(e,n=null,t=null,o=0,a=null,s=e===de?0:1,r=!1,i=!1){const l={__v_isVNode:!0,__v_skip:!0,type:e,props:n,key:n&&Ia(n),ref:n&&Tt(n),scopeId:da,slotScopeIds:null,children:t,component:null,suspense:null,ssContent:null,ssFallback:null,dirs:null,transition:null,el:null,anchor:null,target:null,targetStart:null,targetAnchor:null,staticCount:0,shapeFlag:s,patchFlag:o,dynamicProps:a,dynamicChildren:null,appContext:null,ctx:Ze};return i?(Lt(l,t),s&128&&e.normalize(l)):t&&(l.shapeFlag|=ie(t)?8:16),rt>0&&!r&&Ae&&(l.patchFlag>0||s&6)&&l.patchFlag!==32&&Ae.push(l),l}const ve=Dr;function Dr(e,n=null,t=null,o=0,a=null,s=!1){if((!e||e===sr)&&(e=xe),it(e)){const i=xn(e,n,!0);return t&&Lt(i,t),rt>0&&!s&&Ae&&(i.shapeFlag&6?Ae[Ae.indexOf(e)]=i:Ae.push(i)),i.patchFlag=-2,i}if(Gr(e)&&(e=e.__vccOpts),n){n=Lr(n);let{class:i,style:l}=n;i&&!ie(i)&&(n.class=ke(i)),$(l)&&(L0(l)&&!B(l)&&(l=pe({},l)),n.style=Ht(l))}const r=ie(e)?1:Ba(e)?128:Zt(e)?64:$(e)?4:Y(e)?2:0;return b(e,n,t,o,a,r,s,!0)}function Lr(e){return e?L0(e)?pe({},e):Ra(e)?pe({},e[Ga]||e):e:null}function xn(e,n,t=!1,o=!1){const{props:a,ref:s,patchFlag:r,children:i,transition:l}=e,p=n?Br(a||{},n):a,f={__v_isVNode:!0,__v_skip:!0,type:e.type,props:p,key:p&&Ia(p),ref:n&&n.ref?t&&s?B(s)?s.concat(Tt(n)):[s,Tt(n)]:Tt(n):s,scopeId:e.scopeId,slotScopeIds:e.slotScopeIds,children:i,target:e.target,targetStart:e.targetStart,targetAnchor:e.targetAnchor,staticCount:e.staticCount,shapeFlag:e.shapeFlag,patchFlag:n&&e.type!==de?r===-1?16:r|16:r,dynamicProps:e.dynamicProps,dynamicChildren:e.dynamicChildren,appContext:e.appContext,dirs:e.dirs,transition:l,component:e.component,suspense:e.suspense,ssContent:e.ssContent&&xn(e.ssContent),ssFallback:e.ssFallback&&xn(e.ssFallback),placeholder:e.placeholder,el:e.el,anchor:e.anchor,ctx:e.ctx,ce:e.ce,cacheIndex:e.cacheIndex};return l&&o&&qn(f,l.clone(f)),f}function fn(e=" ",n=0){return ve(Xt,null,e,n)}function lo(e,n){const t=ve(Ct,null,e);return t.staticCount=n,t}function dn(e="",n=!1){return n?(ae(),Pr(xe,null,e)):ve(xe,null,e)}function Ge(e){return e==null||typeof e=="boolean"?ve(xe):B(e)?ve(de,null,e.slice()):it(e)?an(e):ve(Xt,null,String(e))}function an(e){return e.el===null&&e.patchFlag!==-1||e.memo?e:xn(e)}function Lt(e,n){let t=0;const{shapeFlag:o}=e;if(n==null)n=null;else if(B(n))t=16;else if(typeof n=="object")if(o&65){const a=n.default;a&&(a._c&&(a._d=!1),Lt(e,a()),a._c&&(a._d=!0));return}else{t=32;const a=n._;!a&&!Ra(n)?n._ctx=Ze:a===3&&Ze&&(Ze.slots._===1?n._=1:(n._=2,e.patchFlag|=1024))}else if(Y(n)){if(o&65){Lt(e,{default:n});return}n={default:n,_ctx:Ze},t=32}else n=String(n),o&64?(t=16,n=[fn(n)]):t=8;e.children=n,e.shapeFlag|=t}function Br(...e){const n={};for(let t=0;t<e.length;t++){const o=e[t];for(const a in o)if(a==="class")n.class!==o.class&&(n.class=ke([n.class,o.class]));else if(a==="style")n.style=Ht([n.style,o.style]);else if(Nt(a)){const s=n[a],r=o[a];r&&s!==r&&!(B(s)&&s.includes(r))?n[a]=s?[].concat(s,r):r:r==null&&s==null&&!Ft(a)&&(n[a]=r)}else a!==""&&(n[a]=o[a])}return n}function He(e,n,t,o=null){De(e,n,7,[t,o])}const Nr=_a();let Ya=0;function Fr(){return Ya}function Ir(e,n,t){const o=e.type,a=(n?n.appContext:e.appContext)||Nr,s={uid:Ya++,vnode:e,type:o,parent:n,appContext:a,root:null,next:null,subTree:null,effect:null,update:null,job:null,scope:new cs(!0),render:null,proxy:null,exposed:null,exposeProxy:null,withProxy:null,provides:n?n.provides:Object.create(a.provides),ids:n?n.ids:["",0,0],accessCache:null,renderCache:[],components:null,directives:null,propsOptions:qa(o,a),emitsOptions:za(o,a),emit:null,emitted:null,propsDefaults:oe,inheritAttrs:o.inheritAttrs,ctx:oe,data:oe,props:oe,attrs:oe,slots:oe,refs:oe,setupState:oe,setupContext:null,suspense:t,suspenseId:t?t.pendingId:0,asyncDep:null,asyncResolved:!1,isMounted:!1,isUnmounted:!1,isDeactivated:!1,bc:null,c:null,bm:null,m:null,bu:null,u:null,um:null,bum:null,da:null,a:null,rtg:null,rtc:null,ec:null,sp:null};return s.ctx={_:s},s.root=n?n.root:s,s.emit=vr.bind(null,s),e.ce&&e.ce(s),s}let Ce=null;const Ha=()=>Ce||Ze;let Bt,lt;{const e=Yt(),n=(t,o)=>{let a;return(a=e[t])||(a=e[t]=[]),a.push(o),s=>{a.length>1?a.forEach(r=>r(s)):a[0](s)}};Bt=n("__VUE_INSTANCE_SETTERS__",t=>Ce=t),lt=n("__VUE_SSR_SETTERS__",t=>ct=t)}const pt=e=>{const n=Ce;return Bt(e),e.scope.on(),()=>{e.scope.off(),Bt(n)}},co=()=>{Ce&&Ce.scope.off(),Bt(null)};function Ua(e){return e.vnode.shapeFlag&4}let ct=!1;function Yr(e,n=!1,t=!1){n&&lt(n);const{props:o,children:a}=e.vnode,s=Ua(e);wr(e,o,s,n),Tr(e,a,t||n);const r=s?Hr(e,n):void 0;return n&&lt(!1),r}function Hr(e,n){const t=e.type;e.accessCache=Object.create(null),e.proxy=new Proxy(e.ctx,rr);const{setup:o}=t;if(o){Xe();const a=e.setupContext=o.length>1?Mr(e):null,s=pt(e),r=dt(o,e,0,[e.props,a]),i=Lo(r);if(Ke(),s(),(i||e.sp)&&!Qn(e)&&xa(e),i){if(r.then(co,co),n)return r.then(l=>{lt(!0);try{fo(e,l,n)}finally{lt(!1)}}).catch(l=>{Gt(l,e,0,void 0,!0),e.ssrRender=(p,f)=>f("<!---->")});e.asyncDep=r}else fo(e,r)}else Ma(e)}function fo(e,n,t){Y(n)?e.type.__ssrInlineRender?e.ssrRender=n:e.render=n:$(n)&&(e.setupState=sa(n)),Ma(e)}function Ma(e,n,t){const o=e.type;e.render||(e.render=o.render||Ve);{const a=pt(e);Xe();try{ir(e)}finally{Ke(),a()}}}const Ga=Symbol(),Ur={get(e,n){return be(e,"get",""),n===Ga?e:e[n]}};function Mr(e){const n=t=>{e.exposed=t||{}};return{attrs:new Proxy(e.attrs,Ur),slots:e.slots,emit:e.emit,expose:n}}function I0(e){return e.exposed?e.exposeProxy||(e.exposeProxy=new Proxy(sa(Rs(e.exposed)),{get(n,t){if(t in n)return n[t];if(t in Jn)return Jn[t](e)},has(n,t){return t in n||t in Jn}})):e.proxy}function Gr(e){return Y(e)&&"__vccOpts"in e}const Se=(e,n)=>Ps(e,n,ct);function Wr(e,n,t){try{Dt(-1);const o=arguments.length;return o===2?$(n)&&!B(n)?it(n)?ve(e,null,[n]):ve(e,n):ve(e,null,n):(o>3?t=Array.prototype.slice.call(arguments,2):o===3&&it(t)&&(t=[t]),ve(e,n,t))}finally{Dt(1)}}const Zr="3.5.46";/**
* @vue/runtime-dom v3.5.46
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/let C0;const po=typeof window<"u"&&window.trustedTypes;if(po)try{C0=po.createPolicy("vue",{createHTML:e=>e})}catch{}const Wa=C0?e=>C0.createHTML(e):e=>e,Vr="http://www.w3.org/2000/svg",jr="http://www.w3.org/1998/Math/MathML",on=typeof document<"u"?document:null,uo=on&&on.createElement("template"),Xr={insert:(e,n,t)=>{n.insertBefore(e,t||null)},remove:e=>{const n=e.parentNode;n&&n.removeChild(e)},createElement:(e,n,t,o)=>{const a=n==="svg"?on.createElementNS(Vr,e):n==="mathml"?on.createElementNS(jr,e):t?on.createElement(e,{is:t}):on.createElement(e);return e==="select"&&o&&o.multiple!=null&&a.setAttribute("multiple",o.multiple),a},createText:e=>on.createTextNode(e),createComment:e=>on.createComment(e),setText:(e,n)=>{e.nodeValue=n},setElementText:(e,n)=>{e.textContent=n},parentNode:e=>e.parentNode,nextSibling:e=>e.nextSibling,querySelector:e=>on.querySelector(e),setScopeId(e,n){e.setAttribute(n,"")},insertStaticContent(e,n,t,o,a,s){const r=t?t.previousSibling:n.lastChild;if(a&&(a===s||a.nextSibling))for(;n.insertBefore(a.cloneNode(!0),t),!(a===s||!(a=a.nextSibling)););else{uo.innerHTML=Wa(o==="svg"?`<svg>${e}</svg>`:o==="mathml"?`<math>${e}</math>`:e);const i=uo.content;if(o==="svg"||o==="mathml"){const l=i.firstChild;for(;l.firstChild;)i.appendChild(l.firstChild);i.removeChild(l)}n.insertBefore(i,t)}return[r?r.nextSibling:n.firstChild,t?t.previousSibling:n.lastChild]}},cn="transition",Hn="animation",ft=Symbol("_vtc"),Za={name:String,type:String,css:{type:Boolean,default:!0},duration:[String,Number,Object],enterFromClass:String,enterActiveClass:String,enterToClass:String,appearFromClass:String,appearActiveClass:String,appearToClass:String,leaveFromClass:String,leaveActiveClass:String,leaveToClass:String},Kr=pe({},ha,Za),$r=e=>(e.displayName="Transition",e.props=Kr,e),l0=$r((e,{slots:n})=>Wr(Vs,Qr(e),n)),zn=(e,n=[])=>{B(e)?e.forEach(t=>t(...n)):e&&e(...n)},ho=e=>e?B(e)?e.some(n=>n.length>1):e.length>1:!1;function Qr(e){const n={};for(const R in e)R in Za||(n[R]=e[R]);if(e.css===!1)return n;const{name:t="v",type:o,duration:a,enterFromClass:s=`${t}-enter-from`,enterActiveClass:r=`${t}-enter-active`,enterToClass:i=`${t}-enter-to`,appearFromClass:l=s,appearActiveClass:p=r,appearToClass:f=i,leaveFromClass:u=`${t}-leave-from`,leaveActiveClass:_=`${t}-leave-active`,leaveToClass:C=`${t}-leave-to`}=e,L=Jr(a),q=L&&L[0],I=L&&L[1],{onBeforeEnter:F,onEnter:N,onEnterCancelled:k,onLeave:A,onLeaveCancelled:H,onBeforeAppear:le=F,onAppear:M=N,onAppearCancelled:D=k}=n,G=(R,V,ce,se)=>{R._enterResolve=void 0,R._enterCancelled=se,Cn(R,V?f:i),Cn(R,V?p:r),ce&&ce()},Z=(R,V)=>{R._leaveResolve=void 0,R._isLeaving=!1,Cn(R,u),Cn(R,C),Cn(R,_),V&&V()},Q=R=>(V,ce)=>{const se=R?M:N,ne=()=>{V._enterResolve===ne&&G(V,R,ce)};V._enterResolve=ne,zn(se,[V,ne]),vo(()=>{Cn(V,R?l:s),V._enterResolve===ne&&(tn(V,R?f:i),ho(se)||mo(V,o,q,ne))})};return pe(n,{onBeforeEnter(R){zn(F,[R]),tn(R,s),tn(R,r)},onBeforeAppear(R){zn(le,[R]),tn(R,l),tn(R,p)},onEnter:Q(!1),onAppear:Q(!0),onLeave(R,V){R._isLeaving=!0;const ce=()=>{R._leaveResolve===ce&&Z(R,V)};R._leaveResolve=ce,tn(R,u),R._enterCancelled?(tn(R,_),yo(R)):(yo(R),tn(R,_)),vo(()=>{R._leaveResolve===ce&&(Cn(R,u),tn(R,C),ho(A)||mo(R,o,I,ce))}),zn(A,[R,ce])},onEnterCancelled(R){G(R,!1,void 0,!0),zn(k,[R])},onAppearCancelled(R){G(R,!0,void 0,!0),zn(D,[R])},onLeaveCancelled(R){Z(R),zn(H,[R])}})}function Jr(e){if(e==null)return null;if($(e))return[c0(e.enter),c0(e.leave)];{const n=c0(e);return[n,n]}}function c0(e){return es(e)}function tn(e,n){n.split(/\s+/).forEach(t=>t&&e.classList.add(t)),(e[ft]||(e[ft]=new Set)).add(n)}function Cn(e,n){n.split(/\s+/).forEach(o=>o&&e.classList.remove(o));const t=e[ft];t&&(t.delete(n),t.size||(e[ft]=void 0))}function vo(e){requestAnimationFrame(()=>{requestAnimationFrame(e)})}let ei=0;function mo(e,n,t,o){const a=e._endId=++ei,s=()=>{a===e._endId&&o()};if(t!=null)return setTimeout(s,t);const{type:r,timeout:i,propCount:l}=ni(e,n);if(!r)return o();const p=r+"end";let f=0;const u=()=>{e.removeEventListener(p,_),s()},_=C=>{C.target===e&&++f>=l&&u()};setTimeout(()=>{f<l&&u()},i+1),e.addEventListener(p,_)}function ni(e,n){const t=window.getComputedStyle(e),o=L=>(t[L]||"").split(", "),a=o(`${cn}Delay`),s=o(`${cn}Duration`),r=bo(a,s),i=o(`${Hn}Delay`),l=o(`${Hn}Duration`),p=bo(i,l);let f=null,u=0,_=0;n===cn?r>0&&(f=cn,u=r,_=s.length):n===Hn?p>0&&(f=Hn,u=p,_=l.length):(u=Math.max(r,p),f=u>0?r>p?cn:Hn:null,_=f?f===cn?s.length:l.length:0);const C=f===cn&&/\b(?:transform|all)(?:,|$)/.test(o(`${cn}Property`).toString());return{type:f,timeout:u,propCount:_,hasTransform:C}}function bo(e,n){for(;e.length<n.length;)e=e.concat(e);return Math.max(...n.map((t,o)=>xo(t)+xo(e[o])))}function xo(e){return e==="auto"?0:Number(e.slice(0,-1).replace(",","."))*1e3}function yo(e){return(e?e.ownerDocument:document).body.offsetHeight}function ti(e,n,t){const o=e[ft];o&&(n=(n?[n,...o]:[...o]).join(" ")),n==null?e.removeAttribute("class"):t?e.setAttribute("class",n):e.className=n}const go=Symbol("_vod"),oi=Symbol("_vsh"),ai=Symbol(""),si=/(?:^|;)\s*display\s*:/;function ri(e,n,t){const o=e.style,a=ie(t);let s=!1;if(t&&!a){if(n)if(ie(n))for(const r of n.split(";")){const i=r.slice(0,r.indexOf(":")).trim();t[i]==null&&Zn(o,i,"")}else for(const r in n)t[r]==null&&Zn(o,r,"");for(const r in t){r==="display"&&(s=!0);const i=t[r];i!=null?li(e,r,!ie(n)&&n?n[r]:void 0,i)||Zn(o,r,i):Zn(o,r,"")}}else if(a){if(n!==t){const r=o[ai];r&&(t+=";"+r),o.cssText=t,s=si.test(t)}}else n&&e.removeAttribute("style");go in e&&((!a||n!==t)&&(e[go]=s?o.display:""),e[oi]&&(o.display="none"))}const xt=/\s*!important$/;function Zn(e,n,t){if(B(t))t.forEach(o=>Zn(e,n,o));else if(t==null&&(t=""),n.startsWith("--"))xt.test(t)?e.setProperty(n,t.replace(xt,""),"important"):e.setProperty(n,t);else{const o=ii(e,n);xt.test(t)?e.setProperty(On(o),t.replace(xt,""),"important"):e[o]=t}}const wo=["Webkit","Moz","ms"],f0={};function ii(e,n){const t=f0[n];if(t)return t;let o=Ne(n);if(o!=="filter"&&o in e)return f0[n]=o;o=Fo(o);for(let a=0;a<wo.length;a++){const s=wo[a]+o;if(s in e)return f0[n]=s}return n}function li(e,n,t,o){return e.tagName==="TEXTAREA"&&(n==="width"||n==="height")&&ie(o)&&t===o}const _o="http://www.w3.org/1999/xlink";function zo(e,n,t,o,a,s=rs(n)){o&&n.startsWith("xlink:")?t==null?e.removeAttributeNS(_o,n.slice(6,n.length)):e.setAttributeNS(_o,n,t):t==null||s&&!Yo(t)?e.removeAttribute(n):e.setAttribute(n,s?"":je(t)?String(t):t)}function Co(e,n,t,o,a){if(n==="innerHTML"||n==="textContent"){t!=null&&(e[n]=n==="innerHTML"?Wa(t):t);return}const s=e.tagName;if(n==="value"&&s!=="PROGRESS"&&!s.includes("-")){const i=s==="OPTION"?e.getAttribute("value")||"":e.value,l=t==null?e.type==="checkbox"?"on":"":String(t);(i!==l||!("_value"in e))&&(e.value=l),t==null&&e.removeAttribute(n),e._value=t;return}let r=!1;if(t===""||t==null){const i=typeof e[n];i==="boolean"?t=Yo(t):t==null&&i==="string"?(t="",r=!0):i==="number"&&(t=0,r=!0)}try{e[n]=t}catch{}r&&e.removeAttribute(a||n)}function ci(e,n,t,o){e.addEventListener(n,t,o)}function fi(e,n,t,o){e.removeEventListener(n,t,o)}const To=Symbol("_vei");function di(e,n,t,o,a=null){const s=e[To]||(e[To]={}),r=s[n];if(o&&r)r.value=o;else{const[i,l]=hi(n);if(o){const p=s[n]=bi(o,a);ci(e,i,p,l)}else r&&(fi(e,i,r,l),s[n]=void 0)}}const pi=/(Once|Passive|Capture)$/,ui=/^on:?(?:Once|Passive|Capture)$/;function hi(e){let n,t;for(;(t=e.match(pi))&&!ui.test(e);)n||(n={}),e=e.slice(0,e.length-t[1].length),n[t[1].toLowerCase()]=!0;return[e[2]===":"?e.slice(3):On(e.slice(2)),n]}let d0=0;const vi=Promise.resolve(),mi=()=>d0||(vi.then(()=>d0=0),d0=Date.now());function bi(e,n){const t=o=>{if(!o._vts)o._vts=Date.now();else if(o._vts<=t.attached)return;const a=t.value;if(B(a)){const s=o.stopImmediatePropagation;o.stopImmediatePropagation=()=>{s.call(o),o._stopped=!0};const r=a.slice(),i=[o];for(let l=0;l<r.length&&!o._stopped;l++){const p=r[l];p&&De(p,n,5,i)}}else De(a,n,5,[o])};return t.value=e,t.attached=mi(),t}const Eo=e=>e.charCodeAt(0)===111&&e.charCodeAt(1)===110&&e.charCodeAt(2)>96&&e.charCodeAt(2)<123,xi=(e,n,t,o,a,s)=>{const r=a==="svg";n==="class"?ti(e,o,r):n==="style"?ri(e,t,o):Nt(n)?Ft(n)||di(e,n,t,o,s):(n[0]==="."?(n=n.slice(1),!0):n[0]==="^"?(n=n.slice(1),!1):yi(e,n,o,r))?(Co(e,n,o),!e.tagName.includes("-")&&(n==="value"||n==="checked"||n==="selected")&&zo(e,n,o,r,s,n!=="value")):e._isVueCE&&(gi(e,n)||e._def.__asyncLoader&&(/[A-Z]/.test(n)||!ie(o)))?Co(e,Ne(n),o,s,n):(n==="true-value"?e._trueValue=o:n==="false-value"&&(e._falseValue=o),zo(e,n,o,r))};function yi(e,n,t,o){if(o)return!!(n==="innerHTML"||n==="textContent"||n in e&&Eo(n)&&Y(t));if(n==="spellcheck"||n==="draggable"||n==="translate"||n==="autocorrect"||n==="sandbox"&&e.tagName==="IFRAME"||n==="form"||n==="list"&&e.tagName==="INPUT"||n==="type"&&e.tagName==="TEXTAREA")return!1;if(n==="width"||n==="height"){const a=e.tagName;if(a==="IMG"||a==="VIDEO"||a==="CANVAS"||a==="SOURCE")return!1}return Eo(n)&&ie(t)?!1:n in e}function gi(e,n){const t=e._def.props;if(!t)return!1;const o=Ne(n);return Array.isArray(t)?t.some(a=>Ne(a)===o):Object.keys(t).some(a=>Ne(a)===o)}const wi=pe({patchProp:xi},Xr);let So;function _i(){return So||(So=Sr(wi))}const zi=((...e)=>{const n=_i().createApp(...e),{mount:t}=n;return n.mount=o=>{const a=Ti(o);if(!a)return;const s=n._component;!Y(s)&&!s.render&&!s.template&&(s.template=a.innerHTML),a.nodeType===1&&(a.textContent="");const r=t(a,!1,Ci(a));return a instanceof Element&&(a.removeAttribute("v-cloak"),a.setAttribute("data-v-app","")),r},n});function Ci(e){if(e instanceof SVGElement)return"svg";if(typeof MathMLElement=="function"&&e instanceof MathMLElement)return"mathml"}function Ti(e){return ie(e)?document.querySelector(e):e}const Va=[{id:"facade",number:"01",name:"Facade",detail:"The north portico",interior:!1,eye:[0,3.6,-91],target:[0,12.4,-25],fov:49},{id:"piazza",number:"02",name:"Piazza",detail:"The rotunda & portico",interior:!1,eye:[-34,6.2,-88],target:[8,12,-44],fov:54},{id:"aerial",number:"03",name:"Aerial",detail:"The whole composition",interior:!1,eye:[38,46,-92],target:[0,8,-8],fov:44},{id:"portico",number:"04",name:"Portico",detail:"The granite colonnade",interior:!1,eye:[26,4.6,-58],target:[0,8.8,-30.5],fov:42},{id:"columns",number:"05",name:"Columns",detail:"Acanthus & granite",interior:!1,eye:[20,8.6,-55],target:[7,10.9,-39],fov:39},{id:"rotunda",number:"06",name:"Rotunda",detail:"A sphere of light",interior:!0,eye:[0,1.7,-17.8],target:[0,13,5.2],fov:82},{id:"apse",number:"07",name:"Apse",detail:"The high altar",interior:!0,eye:[0,1.72,-9],target:[0,5.2,20.5],fov:60},{id:"oculus",number:"08",name:"Oculus",detail:"The eye of the dome",interior:!0,eye:[-1.8,1.72,-2.5],target:[1,27,3.4],fov:76}];Object.fromEntries(Va.map(e=>[e.id,e]));const Ei=[{id:"east",number:"01",name:"East Front",detail:"The birthplace of Athena",interior:!1,eye:[-30,7.5,-78],target:[0,9.9,-32],fov:40},{id:"west",number:"02",name:"West Front",detail:"The contest for Attica",interior:!1,eye:[-10,10,64],target:[0,10.8,33],fov:54},{id:"corner",number:"03",name:"Corner",detail:"The Doric order in three dimensions",interior:!1,eye:[-74,19,-86],target:[-2,9,-10],fov:44},{id:"colonnade",number:"04",name:"Colonnade",detail:"Twenty flutes, entasis and painted triglyphs",interior:!1,eye:[-35,2.8,-46],target:[-6,8.4,-24],fov:48},{id:"pediment",number:"05",name:"Pediment",detail:"The birth of Athena in marble",interior:!1,eye:[0,4,-68],target:[0,14.2,-35],fov:32},{id:"metopes",number:"06",name:"Metopes",detail:"Centaurs, Amazons and the Trojan War",interior:!1,eye:[9,9.2,-49],target:[4,12.3,-35],fov:30},{id:"cella",number:"07",name:"Cella",detail:"The house of the Parthenos",interior:!0,eye:[0,1.75,-33],target:[0,6.4,-23],fov:48},{id:"athena",number:"08",name:"Athena",detail:"Gold, ivory and the aegis",interior:!0,eye:[0,1.9,-27.2],target:[0,7.2,-23.2],fov:52}],Si=[{id:"approach",number:"01",name:"Approach",detail:"The tower across the plain",interior:!1,eye:[29,6,-140],target:[-3,43,0],fov:50},{id:"river",number:"02",name:"River",detail:"Reflection in the canal",interior:!1,eye:[30,8.5,-94],target:[-2,30,0],fov:72},{id:"gate",number:"03",name:"Gate",detail:"The lapis-blue portal",interior:!1,eye:[3.5,5.6,-80],target:[0,12.8,-42],fov:45},{id:"arcade",number:"04",name:"Arcade",detail:"The spiral ramp and its arches",interior:!1,eye:[-44,5.6,-61],target:[-20,18,-10],fov:55},{id:"ramp",number:"05",name:"Ramp",detail:"The spiral ascent above the city",interior:!1,eye:[24,24,-41],target:[31,19.5,-14],fov:55},{id:"summit",number:"06",name:"Summit",detail:"The glazed shrine and its timber hoist",interior:!1,eye:[7,99.3,-29],target:[0,99,-9.5],fov:53},{id:"city",number:"07",name:"City",detail:"Mudbrick houses below the walls",interior:!1,eye:[-72,17,-50],target:[-16,12,-10],fov:58},{id:"aerial",number:"08",name:"Aerial",detail:"The whole composition",interior:!1,eye:[-92,108,-142],target:[0,40,-5],fov:50}],Ri=[{id:"approach",number:"01",name:"Approach",detail:"The tower from the open sea",interior:!1,eye:[-78,9,-156],target:[0,47,0],fov:50},{id:"harbour",number:"02",name:"Harbour",detail:"Boats below the lighthouse",interior:!1,eye:[90,11,70],target:[0,45,2],fov:56},{id:"base",number:"03",name:"Base",detail:"The square tier and its masonry",interior:!1,eye:[26,8.5,-43],target:[0,22,0],fov:56},{id:"gallery",number:"04",name:"Gallery",detail:"The octagon and its balustrade",interior:!1,eye:[30,44,-34],target:[0,46,0],fov:52},{id:"lantern",number:"05",name:"Lantern",detail:"The fire beneath the roof",interior:!1,eye:[12.5,82,-18],target:[0,86,0],fov:46},{id:"statue",number:"06",name:"Helios",detail:"The gilded statue and its rays",interior:!1,eye:[11,96,-16],target:[0,98.5,0],fov:40},{id:"city",number:"07",name:"Alexandria",detail:"The city along the shore",interior:!1,eye:[0,68,13],target:[0,16,112],fov:58},{id:"aerial",number:"08",name:"Aerial",detail:"The island, mole and harbour",interior:!1,eye:[-118,86,-104],target:[4,32,34],fov:52}],Ai=[{id:"approach",number:"01",name:"Approach",detail:"The tower from the Champ de Mars",interior:!1,eye:[0,7,316],target:[0,148,0],fov:50},{id:"seine",number:"02",name:"Seine",detail:"Across the river and the Trocadéro",interior:!1,eye:[-174,11,-190],target:[0,146,0],fov:52},{id:"base",number:"03",name:"Base",detail:"Beneath the four arches",interior:!1,eye:[30,4,86],target:[0,42,0],fov:62},{id:"first",number:"04",name:"First level",detail:"The ironwork above the arches",interior:!1,eye:[0,50,-100],target:[0,112,0],fov:56},{id:"second",number:"05",name:"Second level",detail:"The shaft and the city below",interior:!1,eye:[0,112,-92],target:[0,132,0],fov:64},{id:"summit",number:"06",name:"Summit",detail:"The lantern and the antenna",interior:!1,eye:[0,282,-29],target:[0,302,0],fov:58},{id:"city",number:"07",name:"Paris",detail:"The Seine and the zinc roofs",interior:!1,eye:[0,280,-12],target:[0,72,-230],fov:62},{id:"aerial",number:"08",name:"Aerial",detail:"The tower above the Champ de Mars",interior:!1,eye:[-300,196,-322],target:[0,160,0],fov:50}],pn={pantheon:{id:"pantheon",name:"Pantheon",tab:"Pantheon",homeNumber:"01",year:"AD 126",scaleLabel:"43.3 M",eyebrow:["PIAZZA DELLA ROTONDA","ROMA"],subtitle:"An architectural study in signed distance fields.",summary:"Hadrian’s rotunda, its coffered dome and the oculus that holds a perfect sphere of Roman light — set in a cobbled Piazza della Rotonda with an obelisk fountain, cafés and surrounding palazzi.",accent:"#c6a36a",defaultView:"piazza",views:Va,info:{heading:["One sphere,","carved in light."],intro:"Built under Hadrian c. AD 113–126, the Pantheon remains the world’s largest unreinforced concrete dome. Its interior height and diameter are famously equal: 43.3 metres.",dimensions:[{label:"Interior diameter",value:"43.3",unit:"m"},{label:"Height to oculus",value:"43.3",unit:"m"},{label:"Oculus diameter",value:"8.9",unit:"m"},{label:"Drum thickness",value:"6.4",unit:"m"},{label:"Portico width",value:"33.1",unit:"m"},{label:"Dome coffers",value:"5 × 28"}],facts:[["Dome shell","6.4 m at the haunch → 1.2 m at the oculus"],["Portico","16 Egyptian granite columns with fluted shafts and acanthus capitals"],["Paving","Basalt sampietrini setts with irregular, worn relief"],["Materials","Procedural granite, travertine, marble, porphyry and weathered brick"],["Doors","Original Roman bronze, 4.45 × 7.53 m"],["Interior","Seven exedrae, four rectangular and three half-domed"],["Piazza","Sampietrini paving, travertine kerbs, obelisk fountain, café umbrellas and Roman palazzi"]],footnote:"An interpretive real-time reconstruction drawn entirely with signed distance functions. Architectural dimensions are metric. Stone grain, warm travertine bedding, acanthus relief and the pitted cobbles are procedural approximations of the real materials. The surrounding Piazza della Rotonda palazzi, fountain and cafés are stylised procedural surroundings rather than a measured record of the square.",actionLabel:"Enter the rotunda",actionView:"rotunda"}},parthenon:{id:"parthenon",name:"Parthenon",tab:"Parthenon",homeNumber:"02",year:"447–432 BC",scaleLabel:"69.5 M",eyebrow:["ACROPOLIS","ATHENS"],subtitle:"A Doric temple in Pentelic marble.",summary:"The octastyle temple of Athena Parthenos, complete with its painted metopes, Panathenaic frieze and the chryselephantine cult statue — crowning the Acropolis above Athens.",accent:"#cfc3a8",defaultView:"corner",views:Ei,info:{heading:["A temple,","measured in light."],intro:"Raised on the Acropolis between 447 and 432 BC, the Parthenon was the sanctuary of Athena Parthenos: an octastyle Doric temple of Pentelic marble, 69.5 × 30.9 metres, and the centrepiece of the Athenian Acropolis.",dimensions:[{label:"Stylobate",value:"69.5 × 30.9",unit:"m"},{label:"Column height",value:"10.43",unit:"m"},{label:"Colonnade",value:"8 × 17"},{label:"Outer columns",value:"46"},{label:"Metopes",value:"92"},{label:"Ionic frieze",value:"160",unit:"m"}],facts:[["Order","Doric, peripteral, octastyle: eight columns across the fronts"],["Marble","Pentelic marble with iron-oxide weathering and faint blue-grey veining"],["Sculpture","Pediment groups, 92 metopes and the Panathenaic frieze"],["Cult statue","Athena Parthenos, chryselephantine, c. 11.5 m"],["Colour","Blue triglyphs, red taenia and gilded rosettes and acroteria"],["Architects","Iktinos and Kallikrates; sculpture directed by Pheidias"],["Acropolis","Rocky plateau with Propylaea, Erechtheion, Temple of Athena Nike, olives and Athens below"]],footnote:"An interpretive reconstruction of the temple as it stood when newly completed, before the loss of its roof, sculpture and painted decoration. The carving is suggested procedurally from the surviving evidence and the Parthenon’s recorded proportions. The surrounding Acropolis monuments, cliffs, olive trees, city plain and mountain ridges are stylised procedural surroundings rather than measured reconstructions.",actionLabel:"Enter the cella",actionView:"cella"}},babel:{id:"babel",name:"Tower of Babel",tab:"Babel",homeNumber:"03",year:"c. 600 BC",scaleLabel:"108 M",eyebrow:["SHINAR","MESOPOTAMIA"],subtitle:"A ziggurat of baked brick raised to the heavens.",summary:"A ten-stage ziggurat wrapped by a spiral arcaded ramp, crowned by a lapis-glazed shrine above the irrigated plain of Shinar, its canals, palms and mudbrick city.",accent:"#5578d6",defaultView:"approach",loadingEyebrow:"SHINAR · c. 600 BC",loadingLine:"Raising the baked-brick tiers",ariaLabel:"Real-time ray-marched model of a tower of Babel on the Mesopotamian plain",views:Si,info:{heading:["A tower,","raised to heaven."],intro:"An interpretive reconstruction of the Tower of Babel, drawing on the great ziggurats of Mesopotamia — above all Etemenanki at Babylon — and on the spiral towers of later legend. Ten battered stages of baked brick climb 108 metres above the alluvial plain, wrapped by an arcaded processional ramp.",dimensions:[{label:"Summit",value:"108",unit:"m"},{label:"Base diameter",value:"76.4",unit:"m"},{label:"Tower stages",value:"10"},{label:"Ramp gradient",value:"≈ 1 : 19"},{label:"Gatehouse",value:"25 × 17",unit:"m"},{label:"Podium",value:"92",unit:"m"}],facts:[["Masonry","Sun-dried and kiln-fired brick with bitumen damp courses and lime mortar"],["Ramp","A continuous helical ascent of ten turns, carried on arched brick spandrels"],["Glazing","Lapis-blue, turquoise and cream glazed brick with gilt rosettes and lions"],["Summit","A blue-glazed shrine with four gilded spires and a timber hoist"],["Setting","Irrigated fields, date palms, a mudbrick city and a canal crossed by a three-arch bridge"],["Scale","108 m to the finials — roughly the height of a thirty-storey tower"]],footnote:"An interpretive reconstruction rather than a record of a lost building: no trace of the biblical tower survives. Its massing follows the measurable form of Mesopotamian ziggurats such as Etemenanki and Ur, while the helical ramp and summit shrine take their cue from later reconstructions. All brickwork, glazing, landscape and weather are drawn procedurally with signed distance fields.",actionLabel:"Enter the gate",actionView:"gate"}},pharos:{id:"pharos",name:"Lighthouse of Alexandria",tab:"Pharos",homeNumber:"04",year:"c. 280 BC",scaleLabel:"103 M",eyebrow:["PHAROS","ALEXANDRIA"],subtitle:"A tower of fire above the Mediterranean.",summary:"The Pharos: a square limestone tower, an octagonal gallery and a lantern of columns, crowned by a gilded Helios above the harbour of Alexandria.",accent:"#3f9ab0",defaultView:"approach",loadingEyebrow:"ALEXANDRIA · c. 280 BC",loadingLine:"Kindling the lantern of Pharos",ariaLabel:"Real-time ray-marched model of the Lighthouse of Alexandria above the Mediterranean",views:Ri,info:{heading:["A beacon,","over the sea."],intro:"Begun under Ptolemy I and completed c. 280 BC, the Pharos of Alexandria was one of the Seven Wonders of the ancient world. A square limestone tower, an octagonal middle stage and a cylindrical lantern rose perhaps a hundred metres above the island of Pharos, guiding ships into the Great Harbour.",dimensions:[{label:"Height",value:"103",unit:"m"},{label:"Square base",value:"30",unit:"m"},{label:"Square tier",value:"32",unit:"m"},{label:"Octagon tier",value:"28",unit:"m"},{label:"Lantern",value:"10",unit:"m"},{label:"Statue",value:"8",unit:"m"}],facts:[["Masonry","Limestone ashlar with granite quoins, laid in visible courses"],["Tiers","A battered square base, an octagonal gallery and a cylindrical lantern"],["Lantern","Eight columns around a bronze brazier, beneath a pyramidal roof"],["Statue","Gilded bronze Helios with a rayed crown and a raised torch"],["Setting","A rocky island, a stone mole to the shore, warships and merchant boats"],["Material","Sun-bleached limestone, pink granite, cedar, linen, bronze and seawater"]],footnote:"An interpretive reconstruction: the lighthouse was toppled by earthquakes and no complete drawing survives. Its three-tier massing and approximate height follow ancient descriptions and the later Arab accounts; the harbour, city, shipping and statue are a plausible setting drawn entirely with signed distance fields.",actionLabel:"Climb to the lantern",actionView:"lantern"}},eiffel:{id:"eiffel",name:"Eiffel Tower",tab:"Eiffel",homeNumber:"05",year:"1889",scaleLabel:"330 M",eyebrow:["CHAMP DE MARS","PARIS"],subtitle:"Puddled iron above the Seine.",summary:"The 330-metre lattice tower of the 1889 Exposition: four curved iron legs, braced arches and three platforms rising over the Seine and the zinc roofs of Paris.",accent:"#b07a4e",defaultView:"approach",loadingEyebrow:"PARIS · 1889",loadingLine:"Raising the iron lattice",ariaLabel:"Real-time ray-marched model of the Eiffel Tower above the Champ de Mars in Paris",views:Ai,info:{heading:["An iron,","lattice of light."],intro:"Built for the 1889 Exposition Universelle, the Eiffel Tower is 330 metres of puddled iron above the Champ de Mars. Its four curved legs, braced by decorative arches, gather into a single tapering shaft with platforms at 57, 115 and 276 metres.",dimensions:[{label:"Height",value:"330",unit:"m"},{label:"First platform",value:"57",unit:"m"},{label:"Second platform",value:"115",unit:"m"},{label:"Summit",value:"276",unit:"m"},{label:"Base",value:"125",unit:"m"},{label:"Iron",value:"7,300",unit:"t"}],facts:[["Structure","Four curved lattice legs and a single tapering iron shaft"],["Arches","Four decorative arches spanning the legs beneath the first platform"],["Ironwork","18,038 iron parts and some 2.5 million rivets"],["Platforms","Three levels, with pavilions, galleries and an open summit deck"],["Paint","A graded brown-bronze, darkest at the base and lighter at the top"],["Setting","The Champ de Mars, the Seine, the Trocadéro and the rooftops of Paris"]],footnote:"An interpretive daytime reconstruction. The lattice is modelled as procedural ironwork rather than a rivet-for-rivet survey; the pavilions, lifts, gardens and surrounding Haussmann blocks are simplified to keep the tower and its setting readable in real time.",actionLabel:"Rise to the summit",actionView:"summit"}}},Ro=Object.values(pn),Un=`#version 300 es
precision highp float;

layout(location = 0) in vec2 aPosition;
out vec2 vUv;

void main() {
  vUv = aPosition * 0.5 + 0.5;
  gl_Position = vec4(aPosition, 0.0, 1.0);
}
`,qi=`#version 300 es
precision highp float;

in vec2 vUv;
out vec4 fragColor;

uniform vec2 uResolution;
uniform vec2 uJitter;
uniform vec3 uCameraPos;
uniform vec3 uCameraRight;
uniform vec3 uCameraUp;
uniform vec3 uCameraForward;
uniform float uTanHalfFov;
uniform vec3 uSunDir;
uniform vec3 uSunColor;
uniform vec3 uSkyZenith;
uniform vec3 uSkyHorizon;
uniform vec3 uGroundColor;
uniform float uSunStrength;
uniform float uAmbientStrength;
uniform sampler2D uInscription;

const float PI = 3.141592653589793;
const float TAU = 6.283185307179586;

const float R_IN = 21.65;
const float WALL_OUT = 28.05;
const float SPRING = 21.65;
const float DOME_APEX = 43.30;
const float DOME_OUTER_APEX = 44.80;
const float OCULUS_R = 4.45;
const float GROUND_Y = -1.30;
const float FLOOR_Y = 0.0;
const float DOOR_H = 7.53;
const float DOOR_HW = 2.225;
const float RING_R = 4.55;

const vec3 DOME_C = vec3(0.0, SPRING, 0.0);
const vec3 OCULUS_C = vec3(0.0, DOME_APEX, 0.0);

const float PORCH_HALF_W = 16.9;
const float PORCH_FRONT = -41.55;
const float PORCH_BACK = -27.75;
const float COL_H = 13.05;
const float ENT_Y0 = 13.05;
const float ENT_Y1 = 15.45;
const float PED_TOP = 19.85;
const float REAR_Z = -33.35;

const vec2 PORCH_COLUMNS[16] = vec2[16](
  vec2(-15.10, -40.55), vec2(-10.95, -40.55), vec2(-6.75, -40.55), vec2(-2.65, -40.55),
  vec2(  2.65, -40.55), vec2(  6.75, -40.55), vec2( 10.95, -40.55), vec2( 15.10, -40.55),
  vec2(-15.10, REAR_Z), vec2(-10.95, REAR_Z), vec2(-6.75, REAR_Z), vec2(-2.25, REAR_Z),
  vec2(  2.25, REAR_Z), vec2(  6.75, REAR_Z), vec2( 10.95, REAR_Z), vec2( 15.10, REAR_Z)
);

const float NICHE_ANGLE[7] = float[7](
  0.0, PI * 0.25, PI * 0.5, PI * 0.75, -PI * 0.75, -PI * 0.5, -PI * 0.25
);
const float NICHE_HALF[7] = float[7](4.05, 2.00, 2.48, 2.00, 2.00, 2.48, 2.00);
const float NICHE_SPRING[7] = float[7](7.45, 5.10, 5.95, 5.10, 5.10, 5.95, 5.10);
const float NICHE_SEMI[7] = float[7](1.0, 0.0, 1.0, 0.0, 0.0, 1.0, 0.0);

const vec3 PORPHYRY = vec3(0.245, 0.090, 0.075);
const vec3 SERPENTINE = vec3(0.095, 0.145, 0.105);
const vec3 GIALLO = vec3(0.475, 0.315, 0.125);
const vec3 PAVONAZZETTO = vec3(0.285, 0.230, 0.245);

// -----------------------------------------------------------------------------
// Distance helpers
// -----------------------------------------------------------------------------

float hash12(vec2 p) {
  vec3 p3 = fract(vec3(p.xyx) * 0.1031);
  p3 += dot(p3, p3.yzx + 33.33);
  return fract((p3.x + p3.y) * p3.z);
}

float hash13(vec3 p) {
  p = fract(p * 0.1031);
  p += dot(p, p.zyx + 31.32);
  return fract((p.x + p.y) * p.z);
}

float vnoise(vec3 x) {
  vec3 i = floor(x);
  vec3 f = fract(x);
  f = f * f * (3.0 - 2.0 * f);
  float n000 = hash13(i + vec3(0.0, 0.0, 0.0));
  float n100 = hash13(i + vec3(1.0, 0.0, 0.0));
  float n010 = hash13(i + vec3(0.0, 1.0, 0.0));
  float n110 = hash13(i + vec3(1.0, 1.0, 0.0));
  float n001 = hash13(i + vec3(0.0, 0.0, 1.0));
  float n101 = hash13(i + vec3(1.0, 0.0, 1.0));
  float n011 = hash13(i + vec3(0.0, 1.0, 1.0));
  float n111 = hash13(i + vec3(1.0, 1.0, 1.0));
  return mix(
    mix(mix(n000, n100, f.x), mix(n010, n110, f.x), f.y),
    mix(mix(n001, n101, f.x), mix(n011, n111, f.x), f.y),
    f.z
  );
}

float fbm(vec3 p, int octaves) {
  float value = 0.0;
  float amplitude = 0.5;
  for (int i = 0; i < 5; i++) {
    if (i >= octaves) break;
    value += amplitude * vnoise(p);
    p = p * 2.03 + vec3(11.4, 3.1, 7.7);
    amplitude *= 0.5;
  }
  return value;
}

// Procedural height field used to add weathering and stone grain to otherwise
// perfectly smooth SDF surfaces. The gradient is projected into the tangent
// plane so the result remains a valid surface normal.
float detailHeight(vec3 p, float frequency) {
  return vnoise(p * frequency);
}

vec3 detailNormal(vec3 n, vec3 p, float frequency, float strength) {
  const float e = 0.018;
  float h0 = detailHeight(p, frequency);
  vec3 gradient = vec3(
    detailHeight(p + vec3(e, 0.0, 0.0), frequency) - h0,
    detailHeight(p + vec3(0.0, e, 0.0), frequency) - h0,
    detailHeight(p + vec3(0.0, 0.0, e), frequency) - h0
  ) / e;
  gradient -= n * dot(gradient, n);
  return normalize(n - gradient * strength);
}

float pavingHeight(vec3 p) {
  const float tile = 0.38;
  const float c = 0.966;
  const float s = 0.259;
  vec2 paved = vec2(c * p.x - s * p.z, s * p.x + c * p.z);
  vec2 cell = floor(paved / tile);
  vec2 local = fract(paved / tile) - 0.5;
  float worn = hash12(cell);
  // Hand-set sampietrini: each sett rocks slightly out of true.
  local -= (vec2(hash12(cell + 3.3), hash12(cell + 9.1)) - 0.5) * 0.15;
  local = mat2(0.992, -0.126, 0.126, 0.992) * local;
  float radius = 0.43 + 0.065 * worn;
  float dome = sqrt(max(0.0, radius * radius - dot(local, local)));
  float chips = vnoise(p * 44.0) * 0.16;
  float wear = smoothstep(0.20, 0.50, vnoise(p * 15.0 + 3.0)) * 0.08;
  return dome * 0.021 + chips * 0.004 - wear;
}

vec3 pavingNormal(vec3 p) {
  const float e = 0.009;
  float h0 = pavingHeight(p);
  float hx = pavingHeight(p + vec3(e, 0.0, 0.0));
  float hz = pavingHeight(p + vec3(0.0, 0.0, e));
  return normalize(vec3(-(hx - h0) / e * 1.6, 1.0, -(hz - h0) / e * 1.6));
}

float acanthusField(float angle, float t) {
  float lower = pow(max(0.0, cos(angle * 8.0 + 0.35)), 0.55);
  float upper = pow(max(0.0, cos(angle * 8.0 + 1.1427)), 0.50);
  float lowerWindow = smoothstep(0.02, 0.14, t) * (1.0 - smoothstep(0.48, 0.64, t));
  float upperWindow = smoothstep(0.38, 0.54, t) * (1.0 - smoothstep(0.88, 1.0, t));
  float veins = 0.56 + 0.44 * sin(angle * 32.0 + t * 10.0);
  return (lower * lowerWindow + upper * upperWindow) * veins;
}

float sdBox(vec3 p, vec3 b) {
  vec3 q = abs(p) - b;
  return length(max(q, 0.0)) + min(max(q.x, max(q.y, q.z)), 0.0);
}

float sdBox2(vec2 p, vec2 b) {
  vec2 q = abs(p) - b;
  return length(max(q, 0.0)) + min(max(q.x, q.y), 0.0);
}

float sdCappedCylinderY(vec3 p, float radius, float y0, float y1) {
  float d = length(p.xz) - radius;
  float dy = max(y0 - p.y, p.y - y1);
  return min(max(d, dy), 0.0) + length(max(vec2(d, dy), 0.0));
}

float sdEllipsoid(vec3 p, vec3 r) {
  float k0 = length(p / r);
  float k1 = length(p / (r * r));
  return k0 * (k0 - 1.0) / max(k1, 0.00001);
}

float sdTorusY(vec3 p, vec2 t) {
  vec2 q = vec2(length(p.xz) - t.x, p.y);
  return length(q) - t.y;
}

float sdTriangle2D(vec2 p, vec2 p0, vec2 p1, vec2 p2) {
  vec2 e0 = p1 - p0;
  vec2 e1 = p2 - p1;
  vec2 e2 = p0 - p2;
  vec2 v0 = p - p0;
  vec2 v1 = p - p1;
  vec2 v2 = p - p2;
  vec2 pq0 = v0 - e0 * clamp(dot(v0, e0) / dot(e0, e0), 0.0, 1.0);
  vec2 pq1 = v1 - e1 * clamp(dot(v1, e1) / dot(e1, e1), 0.0, 1.0);
  vec2 pq2 = v2 - e2 * clamp(dot(v2, e2) / dot(e2, e2), 0.0, 1.0);
  float s = sign(e0.x * e2.y - e0.y * e2.x);
  vec2 d = min(
    min(vec2(dot(pq0, pq0), s * (v0.x * e0.y - v0.y * e0.x)),
        vec2(dot(pq1, pq1), s * (v1.x * e1.y - v1.y * e1.x))),
    vec2(dot(pq2, pq2), s * (v2.x * e2.y - v2.y * e2.x))
  );
  return -sqrt(d.x) * sign(d.y);
}

float sdCappedConeY(vec3 p, float y0, float y1, float r0, float r1) {
  float h = max((y1 - y0) * 0.5, 0.0001);
  float c = (y0 + y1) * 0.5;
  vec2 q = vec2(length(p.xz), p.y - c);
  vec2 k1 = vec2(r1, h);
  vec2 k2 = vec2(r1 - r0, 2.0 * h);
  vec2 ca = vec2(q.x - min(q.x, (q.y < 0.0) ? r0 : r1), abs(q.y) - h);
  vec2 cb = q - k1 + k2 * clamp(dot(k1 - q, k2) / max(dot(k2, k2), 0.0001), 0.0, 1.0);
  float s = (cb.x < 0.0 && ca.y < 0.0) ? -1.0 : 1.0;
  return s * sqrt(min(dot(ca, ca), dot(cb, cb)));
}

float sdFrustumY(vec3 p, float rBottom, float rTop, float y0, float y1) {
  return sdCappedConeY(p, y0, y1, rBottom, rTop);
}

float sdBoxRotZ(vec3 p, vec3 center, vec3 halfSize, float angle) {
  vec3 q = p - center;
  float cs = cos(angle);
  float sn = sin(angle);
  q.xy = vec2(cs * q.x + sn * q.y, -sn * q.x + cs * q.y);
  return sdBox(q, halfSize);
}

float sdBoxRotY(vec3 p, vec3 center, vec3 halfSize, float angle) {
  vec3 q = p - center;
  float cs = cos(angle);
  float sn = sin(angle);
  q.xz = vec2(cs * q.x + sn * q.z, -sn * q.x + cs * q.z);
  return sdBox(q, halfSize);
}

float outerDomeRadius(float y) {
  float dy = clamp(y - SPRING, 0.0, DOME_OUTER_APEX - SPRING);
  float b = DOME_OUTER_APEX - SPRING;
  return WALL_OUT * sqrt(max(0.0, 1.0 - (dy * dy) / (b * b)));
}

float sdColumn(vec3 p, vec2 xz, float height, float radius) {
  vec3 q = p;
  q.x -= xz.x;
  q.z -= xz.y;

  float angle = atan(q.z, q.x);
  float shaftTop = height - 1.55;
  float shaftT = clamp((q.y - 0.7) / shaftTop, 0.0, 1.0);
  float entasis = radius * (0.94 + 0.12 * pow(1.0 - shaftT, 2.0));
  float shaftBody = length(q.xz) - entasis;
  float shaftCaps = max(0.82 - q.y, q.y - shaftTop);
  float d = max(shaftBody, shaftCaps);

  // Base mouldings are only relevant for low samples; skip them higher up.
  if (q.y < 1.15) {
    d = min(d, sdBox(q - vec3(0.0, 0.26, 0.0), vec3(radius * 1.23, 0.26, radius * 1.23)));
    d = min(d, sdCappedCylinderY(q, radius * 1.12, 0.48, 0.68));
    d = min(d, sdCappedCylinderY(q, radius * 1.02, 0.68, 0.88));
    d = min(d, sdTorusY(q - vec3(0.0, 0.57, 0.0), vec2(radius * 1.07, radius * 0.045)));
    d = min(d, sdTorusY(q - vec3(0.0, 0.80, 0.0), vec2(radius * 0.98, radius * 0.035)));
  }

  // The capital and its volutes are expensive; only evaluate them near the top.
  if (q.y > shaftTop - 0.8) {
    float capY0 = shaftTop + 0.035;
    float capY1 = height - 0.37;
    float capT = clamp((q.y - capY0) / (capY1 - capY0), 0.0, 1.0);
    float lowerLeaves = pow(max(0.0, cos(angle * 8.0 + 0.35)), 0.55);
    float upperLeaves = pow(max(0.0, cos(angle * 8.0 + 0.75 + 0.3927)), 0.50);
    float capR = radius * (0.98 + 0.44 * pow(capT, 1.45));
    capR += radius * 0.105 * lowerLeaves * smoothstep(0.02, 0.35, capT) * (1.0 - smoothstep(0.58, 0.82, capT));
    capR += radius * 0.115 * upperLeaves * smoothstep(0.45, 0.82, capT);
    float lowerTip = smoothstep(0.36, 0.49, capT) * (1.0 - smoothstep(0.57, 0.67, capT));
    float upperTip = smoothstep(0.77, 0.89, capT) * (1.0 - smoothstep(0.96, 1.0, capT));
    capR += radius * 0.040 * (lowerTip * lowerLeaves + upperTip * upperLeaves);
    capR -= radius * 0.021 * (0.5 + 0.5 * cos(angle * 16.0 + 0.9)) * smoothstep(0.18, 0.9, capT);
    float capital = max(length(q.xz) - capR, max(capY0 - q.y, q.y - capY1));
    d = min(d, capital);

    d = min(d, sdTorusY(q - vec3(0.0, capY0 - 0.015, 0.0), vec2(radius * 1.01, radius * 0.030)));
    d = min(d, sdTorusY(q - vec3(0.0, capY1 - 0.06, 0.0), vec2(radius * 1.31, radius * 0.054)));
    d = min(d, sdBox(q - vec3(0.0, height - 0.19, 0.0), vec3(radius * 1.50, 0.20, radius * 1.50)));

    // Four corner scrolls: a torus seen obliquely plus a small central boss.
    for (int i = 0; i < 4; i++) {
      float va = 0.785398 + float(i) * 1.570796;
      float co = cos(va);
      float si = sin(va);
      vec3 center = vec3(co * radius * 1.42, height - 0.43, si * radius * 1.42);
      vec3 qv = q - center;
      float radialPart = qv.x * co + qv.z * si;
      float tangentPart = -qv.x * si + qv.z * co;
      float volute = length(vec2(length(vec2(radialPart, qv.y)) - radius * 0.14, tangentPart)) - radius * 0.048;
      d = min(d, volute);
      d = min(d, length(qv) - radius * 0.085);
    }
  }

  return d;
}

// -----------------------------------------------------------------------------
// Architectural field
// -----------------------------------------------------------------------------

float cofferMask(vec3 p) {
  vec3 q = p - DOME_C;
  float r = length(q);
  if (r < 1.0 || p.y < SPRING + 0.15) return 0.0;

  float theta = acos(clamp(q.y / r, -1.0, 1.0));
  const float t0 = 0.34;
  const float t1 = 1.445;
  if (theta < t0 || theta > t1) return 0.0;

  float radialCell = (theta - t0) / (t1 - t0) * 5.0;
  float ring = floor(radialCell);
  float ringF = fract(radialCell);
  if (ring < 0.0 || ring > 4.0) return 0.0;

  float phi = atan(q.z, q.x);
  float angularCell = (phi / TAU + 0.5) * 28.0;
  float angularF = fract(angularCell);

  float edgeRing = min(ringF, 1.0 - ringF);
  float edgeAng = min(angularF, 1.0 - angularF);

  // The outer frame of each coffer is broad and stepped. This second, inner
  // chamfer gives the carved panels their characteristic deep shadow line.
  float frame = smoothstep(0.105, 0.135, min(edgeRing, edgeAng));
  float inner = smoothstep(0.155, 0.185, min(edgeRing, edgeAng));
  return frame * (0.80 + 0.20 * inner);
}

float nicheCavity(vec3 p, int index) {
  float ang = NICHE_ANGLE[index];
  float ca = cos(ang);
  float sa = sin(ang);
  float radial = p.x * sa + p.z * ca;
  float tangent = p.x * ca - p.z * sa;

  if (NICHE_SEMI[index] > 0.5) {
    float radius = NICHE_HALF[index];
    float springY = NICHE_SPRING[index];
    vec3 q = vec3(tangent, p.y, radial - (R_IN - 0.10));
    float body = sdCappedCylinderY(q, radius, -0.05, springY);
    float vault = length(vec3(tangent, p.y - springY, radial - (R_IN - 0.10))) - radius;
    vault = max(vault, springY - p.y);
    return min(body, vault);
  }

  float halfW = NICHE_HALF[index];
  float springY = NICHE_SPRING[index];
  float depth = index == 0 ? 2.05 : 1.55;
  float centerR = R_IN + depth * 0.5 - 0.30;

  float lower = sdBox2(vec2(tangent, p.y - springY * 0.5), vec2(halfW, springY * 0.5));
  float arch = length(vec2(tangent, p.y - springY)) - halfW;
  float opening = min(lower, arch);
  return max(opening, abs(radial - centerR) - depth * 0.5);
}

float aedicula(vec3 p, int index) {
  float ang = NICHE_ANGLE[index];
  float ca = cos(ang);
  float sa = sin(ang);
  float radial = p.x * sa + p.z * ca;
  float tangent = p.x * ca - p.z * sa;
  float halfW = NICHE_HALF[index];
  float r = R_IN - 0.52;

  if (p.y > 10.6 || radial < R_IN - 2.1) return 10.0;

  float d = 10.0;
  float columnHeight = 7.20 + (index == 0 ? 0.55 : 0.0);
  float offset = halfW + 0.46;

  for (int s = -1; s <= 1; s += 2) {
    float u = float(s) * offset;
    vec3 q = vec3(tangent - u, p.y, radial - r);
    float plinth = sdBox(q - vec3(0.0, 0.34, 0.0), vec3(0.36, 0.34, 0.28));
    float pedestal = sdBox(q - vec3(0.0, 0.82, 0.0), vec3(0.28, 0.48, 0.24));
    float shaft = sdCappedCylinderY(q, 0.185, 1.28, columnHeight * 0.79);
    float bell = sdFrustumY(q, 0.195, 0.30, columnHeight * 0.79, columnHeight * 0.90);
    float abacus = sdBox(q - vec3(0.0, columnHeight * 0.935, 0.0), vec3(0.31, 0.065, 0.28));
    d = min(d, min(plinth, min(pedestal, min(shaft, min(bell, abacus)))));
  }

  float entY0 = columnHeight * 1.0;
  float entY1 = entY0 + 0.46;
  vec3 eq = vec3(tangent, p.y, radial - r);
  d = min(d, sdBox(eq - vec3(0.0, entY0 + 0.14, 0.0), vec3(halfW + 1.04, 0.14, 0.32)));
  d = min(d, sdBox(eq - vec3(0.0, entY1 - 0.08, 0.0), vec3(halfW + 1.16, 0.10, 0.38)));

  float pedBase = entY1;
  float tri = sdTriangle2D(
    vec2(tangent, p.y - pedBase),
    vec2(-(halfW + 1.08), 0.0),
    vec2( (halfW + 1.08), 0.0),
    vec2(0.0, 1.12)
  );
  tri = max(tri, abs(radial - (r - 0.03)) - 0.18);
  d = min(d, tri);

  // a shallow tympanum behind the pediment face
  float triInner = sdTriangle2D(
    vec2(tangent, p.y - (pedBase + 0.10)),
    vec2(-(halfW + 0.82), 0.0),
    vec2( (halfW + 0.82), 0.0),
    vec2(0.0, 0.84)
  );
  triInner = max(triInner, abs(radial - (r + 0.10)) - 0.12);
  d = min(d, triInner);

  return d;
}

float sideAltars(vec3 p) {
  if (p.y < 0.05 || p.y > 2.15) return 10.0;
  float radial = length(p.xz);
  if (radial < R_IN + 0.2) return 10.0;

  float a = atan(p.x, p.z);
  float d = 10.0;
  for (int i = 1; i < 7; i++) {
    float ang = NICHE_ANGLE[i];
    float delta = atan(sin(a - ang), cos(a - ang));
    if (abs(delta) > 0.115) continue;

    float ca = cos(ang);
    float sa = sin(ang);
    float tangent = p.x * ca - p.z * sa;
    float r = p.x * sa + p.z * ca;
    float centerR = R_IN + (NICHE_SEMI[i] > 0.5 ? 1.25 : 0.82);
    vec3 q = vec3(tangent, p.y, r - centerR);

    float step0 = sdBox(q - vec3(0.0, 0.08, 0.0), vec3(0.88, 0.08, 0.55));
    float body = sdBox(q - vec3(0.0, 0.48, 0.0), vec3(0.62, 0.38, 0.36));
    float top = sdBox(q - vec3(0.0, 0.93, 0.0), vec3(0.72, 0.07, 0.43));
    float altar = min(step0, min(body, top));
    d = min(d, altar);

    // Two slim candlesticks and a small cross.
    vec3 cq = vec3(tangent, p.y, r - centerR);
    d = min(d, sdCappedCylinderY(cq - vec3(-0.46, 0.0, -0.18), 0.035, 1.00, 1.35));
    d = min(d, sdCappedCylinderY(cq - vec3( 0.46, 0.0, -0.18), 0.035, 1.00, 1.35));
    d = min(d, sdBox(cq - vec3(0.0, 1.42, -0.18), vec3(0.045, 0.34, 0.045)));
    d = min(d, sdBox(cq - vec3(0.0, 1.56, -0.18), vec3(0.20, 0.045, 0.045)));
  }
  return d;
}

float atticRecess(vec3 p) {
  if (p.y < 13.4 || p.y > 18.7) return 10.0;
  float radial = length(p.xz);
  if (radial < R_IN - 0.1) return 10.0;

  float a = atan(p.x, p.z);
  float d = 10.0;
  for (int i = 0; i < 7; i++) {
    float ang = NICHE_ANGLE[i];
    float delta = atan(sin(a - ang), cos(a - ang));
    if (abs(delta) > 0.12) continue;

    float ca = cos(ang);
    float sa = sin(ang);
    float tangent = p.x * ca - p.z * sa;
    float r = p.x * sa + p.z * ca;

    float localY = p.y - 13.85;
    float shape = sdBox2(vec2(tangent, localY - 1.85), vec2(1.08, 1.85));
    float arch = length(vec2(tangent, localY - 3.70)) - 1.08;
    shape = min(shape, arch);
    float radialCut = max(R_IN - r, r - (R_IN + 0.33));
    d = min(d, max(shape, radialCut));
  }
  return d;
}

float interiorPilasters(vec3 p) {
  if (p.y < 0.25 || p.y > 20.75) return 10.0;
  float radial = length(p.xz);
  if (radial < R_IN - 0.82) return 10.0;

  float a = atan(p.x, p.z);
  float d = 10.0;

  for (int i = 0; i < 8; i++) {
    float ang = PI * 0.125 + float(i) * PI * 0.25;
    float delta = atan(sin(a - ang), cos(a - ang));
    if (abs(delta) > 0.105) continue;

    float ca = cos(ang);
    float sa = sin(ang);
    float tangent = p.x * ca - p.z * sa;
    float r = p.x * sa + p.z * ca;

    // lower order pilaster, from the marble dado to the main cornice
    vec3 q = vec3(tangent, p.y, r - (R_IN - 0.07));
    float lower = sdBox(q - vec3(0.0, 6.15, 0.0), vec3(0.53, 5.35, 0.22));
    float base = sdBox(q - vec3(0.0, 0.58, 0.0), vec3(0.66, 0.32, 0.30));
    float cap = sdBox(q - vec3(0.0, 11.42, 0.0), vec3(0.67, 0.28, 0.28));
    d = min(d, min(lower, min(base, cap)));

    // slimmer attic pilaster above the string course
    vec3 qu = vec3(tangent, p.y, r - (R_IN - 0.035));
    if (p.y > 12.5) {
      float attic = sdBox(qu - vec3(0.0, 16.58, 0.0), vec3(0.43, 4.06, 0.17));
      float atticCap = sdBox(qu - vec3(0.0, 20.48, 0.0), vec3(0.54, 0.20, 0.23));
      d = min(d, min(attic, atticCap));
    }
  }

  return d;
}

float altar(vec3 p) {
  if (p.z < 15.5 || p.z > 20.0 || abs(p.x) > 4.0 || p.y > 3.8) return 10.0;
  float d = sdBox(p - vec3(0.0, 0.19, 18.15), vec3(3.15, 0.19, 1.55));
  d = min(d, sdBox(p - vec3(0.0, 0.77, 18.15), vec3(1.55, 0.43, 0.78)));
  d = min(d, sdBox(p - vec3(0.0, 1.42, 18.15), vec3(1.70, 0.10, 0.92)));
  d = min(d, sdBox(p - vec3(0.0, 2.05, 18.0), vec3(0.09, 0.62, 0.09)));
  d = min(d, sdBox(p - vec3(0.0, 2.28, 18.0), vec3(0.42, 0.09, 0.09)));
  d = min(d, sdCappedCylinderY(p - vec3(-2.30, 0.0, 17.9), 0.055, 1.04, 1.72));
  d = min(d, sdCappedCylinderY(p - vec3( 2.30, 0.0, 17.9), 0.055, 1.04, 1.72));
  return d;
}

float porticoStructure(vec3 p) {
  // Conservative envelope: returning a large constant just outside a tight box
  // breaks the field's lower-bound property and can let a step jump over thin
  // portico detail. Outside the box, the box distance is a safe bound.
  float env = sdBox(p - vec3(0.0, 9.5, -36.9), vec3(19.0, 11.8, 10.3));
  if (env > 0.4) return env;

  float d = 100.0;

  // podium
  if (p.y < 0.3) {
    d = min(d, sdBox(p - vec3(0.0, -0.65, -34.68), vec3(17.45, 0.65, 7.18)));
    for (int i = 0; i < 7; i++) {
      float top = GROUND_Y + float(i + 1) * 0.185714;
      float front = -42.15 - float(7 - i) * 0.48;
      d = min(d, sdBox(p - vec3(0.0, (top + GROUND_Y) * 0.5, (front - 42.05) * 0.5),
                       vec3(17.55, (top - GROUND_Y) * 0.5, abs(front + 42.05) * 0.5)));
    }
  }

  // colonnade
  if (p.y > 0.0 && p.y < COL_H + 0.2) {
    for (int i = 0; i < 16; i++) {
      d = min(d, sdColumn(p, PORCH_COLUMNS[i], COL_H, 0.74));
    }
  }

  // entablature
  if (p.y > ENT_Y0 - 0.2) {
    d = min(d, sdBox(p - vec3(0.0, (ENT_Y0 + ENT_Y1) * 0.5, (PORCH_FRONT + PORCH_BACK) * 0.5),
                     vec3(PORCH_HALF_W, (ENT_Y1 - ENT_Y0) * 0.5, 6.92)));
    d = min(d, sdBox(p - vec3(0.0, 15.40, -34.66), vec3(17.62, 0.22, 7.04)));

    // Projecting architrave fascias and a heavy corona with a deep drip edge.
    d = min(d, sdBox(p - vec3(0.0, 13.20, -41.62), vec3(17.14, 0.09, 0.16)));
    d = min(d, sdBox(p - vec3(0.0, 13.66, -41.64), vec3(17.24, 0.11, 0.18)));
    d = min(d, sdBox(p - vec3(0.0, 15.12, -41.66), vec3(17.35, 0.10, 0.22)));
    d = min(d, sdBox(p - vec3(0.0, 15.35, -41.70), vec3(17.52, 0.11, 0.28)));

    // A single, watertight triangular prism forms the pediment and roof.
    float tri = sdTriangle2D(
      vec2(p.x, p.y - ENT_Y1),
      vec2(-17.15, 0.0),
      vec2( 17.15, 0.0),
      vec2(0.0, PED_TOP - ENT_Y1)
    );
    float prism = max(tri, abs(p.z + 34.65) - 6.90);
    d = min(d, prism);

    d = min(d, sdBox(p - vec3(0.0, PED_TOP + 0.02, -34.65), vec3(0.20, 0.15, 7.0)));

    // Raised raking cornices give the tympanum a true shadow line.
    const float rake = 0.25113;
    d = min(d, sdBoxRotZ(p, vec3( 8.575, 17.63, -41.62), vec3(8.88, 0.14, 0.16), -rake));
    d = min(d, sdBoxRotZ(p, vec3(-8.575, 17.63, -41.62), vec3(8.88, 0.14, 0.16),  rake));

    // Gilded wreath mounted in front of the tympanum face.
    if (p.z < -40.9 && p.z > -41.9 && abs(p.x) < 2.2 && p.y > 16.2 && p.y < 19.3) {
      float ring = length(vec2(length(vec2(p.x, p.y - 17.78)) - 1.30, p.z + 41.63)) - 0.13;
      d = min(d, ring);
    }
  }
  return d;
}

// -----------------------------------------------------------------------------
// Piazza della Rotonda: Roman palazzi, cafés and the obelisk fountain
// -----------------------------------------------------------------------------
const vec2 FOUNTAIN_C = vec2(8.0, -64.0);
const float FOUNTAIN_WATER_Y = -0.60;
const float FOUNTAIN_INNER_R = 4.84;
const int N_CAFES = 8;
const vec4 CAFES[8] = vec4[8](
  vec4( 44.0, -50.5, 0.4, 0.0),
  vec4( 44.2, -57.5, 2.1, 1.0),
  vec4( 43.8, -64.8, 4.4, 2.0),
  vec4( 44.3, -72.0, 1.2, 0.0),
  vec4(-44.0, -54.0, 3.4, 1.0),
  vec4(-44.2, -61.5, 0.8, 2.0),
  vec4(-43.8, -69.0, 5.1, 0.0),
  vec4(-44.1, -77.0, 2.6, 1.0)
);

float sdTaperBoxY(vec3 p, vec2 half0, vec2 half1, float y0, float y1) {
  float t = clamp((p.y - y0) / max(y1 - y0, 0.0001), 0.0, 1.0);
  vec2 hz = mix(half0, half1, t);
  vec2 q = abs(p.xz) - hz;
  float d2 = length(max(q, 0.0)) + min(max(q.x, q.y), 0.0);
  float dy = max(y0 - p.y, p.y - y1);
  return max(d2, dy) * 0.78;
}

float sdCapsule(vec3 p, vec3 a, vec3 b, float r) {
  vec3 pa = p - a;
  vec3 ba = b - a;
  float h = clamp(dot(pa, ba) / max(dot(ba, ba), 0.0001), 0.0, 1.0);
  return length(pa - ba * h) - r;
}

float rowUnitHeight(float seed, float idx) {
  return mix(14.0, 18.2, hash12(vec2(seed * 7.13 + 1.3, idx * 3.71 + 2.1)));
}

float rowUnitChimney(float seed, float idx) {
  return hash12(vec2(seed * 3.7 + 2.1, idx * 5.3 + 0.7));
}

// lp = (along-facade u, y, depth-inward w); the facade plane is w = 0.
float rowUnitSDF(vec3 lp, float uc, float halfW, float depth, float seed, float idx) {
  float topY = GROUND_Y + rowUnitHeight(seed, idx);
  vec3 q = vec3(lp.x - uc, lp.y, lp.z);
  float body = sdBox(q - vec3(0.0, (GROUND_Y + topY) * 0.5, depth * 0.5),
                     vec3(halfW, (topY - GROUND_Y) * 0.5, depth * 0.5));
  float eave = sdBox(q - vec3(0.0, topY + 0.14, depth * 0.5 - 0.12),
                     vec3(halfW + 0.18, 0.20, depth * 0.5 + 0.36));
  float y0 = topY + 0.34;
  float y1 = topY + 2.75;
  float t = clamp((lp.y - y0) / (y1 - y0), 0.0, 1.0);
  vec2 rh = vec2(halfW + 0.20 - t * (halfW * 0.55), depth * 0.5 + 0.34 - t * (depth * 0.5 - 0.30));
  vec2 dq = vec2(abs(q.x) - rh.x, abs(q.z - depth * 0.5) - rh.y);
  float rd2 = length(max(dq, 0.0)) + min(max(dq.x, dq.y), 0.0);
  float roof = max(rd2, max(y0 - lp.y, lp.y - y1)) * 0.72;

  float chA = rowUnitChimney(seed, idx);
  vec3 cq = q - vec3((chA - 0.5) * halfW * 1.15, topY + 3.55, depth * mix(0.34, 0.68, chA));
  float chim = sdBox(cq, vec3(0.42, 1.30, 0.36));
  float chimCap = sdBox(cq - vec3(0.0, 1.32, 0.0), vec3(0.50, 0.12, 0.44));
  return min(min(body, eave), min(roof, min(chim, chimCap)));
}

float buildingRowSDF(vec3 lp, float u0, float u1, float depth, float seed, float unitW) {
  vec3 bc = vec3((u0 + u1) * 0.5, GROUND_Y + 11.5, depth * 0.5 - 1.0);
  vec3 bh = vec3((u1 - u0) * 0.5 + 2.5, 12.8, depth * 0.5 + 3.2);
  float bb = sdBox(lp - bc, bh);
  if (bb > 1.5) return bb * 0.78;
  float total = u1 - u0;
  float n = max(floor(total / unitW + 0.5), 1.0);
  float wide = total / n;
  float fi = clamp(floor((lp.x - u0) / wide), 0.0, n - 1.0);
  float uc = u0 + (fi + 0.5) * wide;
  float d = rowUnitSDF(lp, uc, wide * 0.5, depth, seed, fi);
  if (abs(lp.x - uc) > wide * 0.5 - 1.6) {
    if (fi > 0.5) d = min(d, rowUnitSDF(lp, uc - wide, wide * 0.5, depth, seed, fi - 1.0));
    if (fi < n - 0.5) d = min(d, rowUnitSDF(lp, uc + wide, wide * 0.5, depth, seed, fi + 1.0));
  }
  return d * 0.80;
}

float palazziSDF(vec3 p) {
  float d = 1e5;
  d = min(d, buildingRowSDF(vec3(p.z, p.y, p.x - 51.0), -105.0, -31.0, 14.0, 11.0, 10.6));
  d = min(d, buildingRowSDF(vec3(p.z, p.y, -51.0 - p.x), -105.0, -31.0, 14.0, 23.0, 10.4));
  d = min(d, buildingRowSDF(vec3(p.x, p.y, -105.0 - p.z), 4.0, 66.0, 14.0, 37.0, 10.3));
  d = min(d, buildingRowSDF(vec3(p.x, p.y, -105.0 - p.z), -66.0, -4.0, 14.0, 41.0, 10.5));
  d = min(d, buildingRowSDF(vec3(p.z, p.y, p.x - 36.0), -27.0, 58.0, 14.0, 53.0, 10.8));
  d = min(d, buildingRowSDF(vec3(p.z, p.y, -36.0 - p.x), -27.0, 58.0, 14.0, 59.0, 10.7));
  d = min(d, buildingRowSDF(vec3(p.x, p.y, p.z - 58.0), -65.0, 65.0, 14.0, 67.0, 10.9));
  d = min(d, buildingRowSDF(vec3(p.x, p.y, -145.0 - p.z), -14.0, 14.0, 12.0, 73.0, 11.0));
  return d;
}

// Simplified massing for shadows: body up to the eaves plus a small ridge
// cap, leaving the sloped roof surfaces outside the shadow volume.
float rowUnitShadowSDF(vec3 lp, float uc, float halfW, float depth, float seed, float idx) {
  float topY = GROUND_Y + rowUnitHeight(seed, idx);
  vec3 q = vec3(lp.x - uc, lp.y, lp.z);
  // Keep the shadow mass inside the walls so roofs and cornices never
  // shadow themselves; eaves, roofs and chimneys are omitted.
  return sdBox(q - vec3(0.0, (GROUND_Y + topY - 0.30) * 0.5, depth * 0.5),
               vec3(halfW - 0.15, (topY - 0.30 - GROUND_Y) * 0.5, depth * 0.5 - 0.15)) * 0.82;
}

float buildingRowShadowSDF(vec3 lp, float u0, float u1, float depth, float seed, float unitW) {
  vec3 bc = vec3((u0 + u1) * 0.5, GROUND_Y + 11.0, depth * 0.5 - 1.0);
  vec3 bh = vec3((u1 - u0) * 0.5 + 2.0, 12.0, depth * 0.5 + 3.0);
  float bb = sdBox(lp - bc, bh);
  if (bb > 1.5) return bb * 0.8;
  float total = u1 - u0;
  float n = max(floor(total / unitW + 0.5), 1.0);
  float wide = total / n;
  float fi = clamp(floor((lp.x - u0) / wide), 0.0, n - 1.0);
  float uc = u0 + (fi + 0.5) * wide;
  float d = rowUnitShadowSDF(lp, uc, wide * 0.5, depth, seed, fi);
  if (abs(lp.x - uc) > wide * 0.5 - 1.0) {
    if (fi > 0.5) d = min(d, rowUnitShadowSDF(lp, uc - wide, wide * 0.5, depth, seed, fi - 1.0));
    if (fi < n - 0.5) d = min(d, rowUnitShadowSDF(lp, uc + wide, wide * 0.5, depth, seed, fi + 1.0));
  }
  return d * 0.82;
}

float palazziShadowSDF(vec3 p) {
  float d = 1e5;
  d = min(d, buildingRowShadowSDF(vec3(p.z, p.y, p.x - 51.0), -105.0, -31.0, 14.0, 11.0, 10.6));
  d = min(d, buildingRowShadowSDF(vec3(p.z, p.y, -51.0 - p.x), -105.0, -31.0, 14.0, 23.0, 10.4));
  d = min(d, buildingRowShadowSDF(vec3(p.x, p.y, -105.0 - p.z), 4.0, 66.0, 14.0, 37.0, 10.3));
  d = min(d, buildingRowShadowSDF(vec3(p.x, p.y, -105.0 - p.z), -66.0, -4.0, 14.0, 41.0, 10.5));
  d = min(d, buildingRowShadowSDF(vec3(p.z, p.y, p.x - 36.0), -27.0, 58.0, 14.0, 53.0, 10.8));
  d = min(d, buildingRowShadowSDF(vec3(p.z, p.y, -36.0 - p.x), -27.0, 58.0, 14.0, 59.0, 10.7));
  d = min(d, buildingRowShadowSDF(vec3(p.x, p.y, p.z - 58.0), -65.0, 65.0, 14.0, 67.0, 10.9));
  d = min(d, buildingRowShadowSDF(vec3(p.x, p.y, -145.0 - p.z), -14.0, 14.0, 12.0, 73.0, 11.0));
  return d;
}

float fountainSDF(vec3 p) {
  vec2 fq = p.xz - FOUNTAIN_C;
  float fr = length(fq);
  float bb = max(max(fr - 6.7, p.y - 11.4), (GROUND_Y - 0.3) - p.y);
  if (bb > 1.2) return bb * 0.82;
  vec3 lp = vec3(fq.x, p.y, fq.y);
  float d = 1e5;

  // Stepped travertine basin and rim.
  d = min(d, sdCappedCylinderY(lp, 6.15, GROUND_Y - 0.45, GROUND_Y + 0.30));
  float basin = max(sdCappedCylinderY(lp, 5.38, GROUND_Y, GROUND_Y + 1.10),
                    -sdCappedCylinderY(lp, 4.82, GROUND_Y - 0.40, GROUND_Y + 1.50));
  d = min(d, basin);
  d = min(d, sdTorusY(lp - vec3(0.0, GROUND_Y + 1.10, 0.0), vec2(5.10, 0.16)));
  // Still water surface.
  d = min(d, sdCappedCylinderY(lp, FOUNTAIN_INNER_R, GROUND_Y + 0.30, FOUNTAIN_WATER_Y));

  // Central sculpted base (four dolphins supporting the pedestal).
  d = min(d, sdCappedCylinderY(lp, 2.05, GROUND_Y + 0.20, -0.26));
  d = min(d, sdCappedConeY(lp, -0.26, 0.55, 1.55, 1.15));
  d = min(d, sdTorusY(lp - vec3(0.0, 0.52, 0.0), vec2(1.28, 0.16)));
  for (int i = 0; i < 4; i++) {
    float a = float(i) * PI * 0.5 + 0.42;
    float ca = cos(a);
    float sa = sin(a);
    vec3 pA = vec3(ca * 0.86, 0.26, sa * 0.86);
    vec3 pB = vec3(ca * 1.38, 0.44, sa * 1.38);
    vec3 pC = vec3(ca * 1.63, 0.86, sa * 1.63);
    vec3 pD = vec3(ca * 1.40, 1.22, sa * 1.40);
    vec3 pE = vec3(ca * 1.74, 1.28, sa * 1.74);
    float dol = sdCapsule(lp, pA, pB, 0.29);
    dol = min(dol, sdCapsule(lp, pB, pC, 0.32));
    dol = min(dol, sdCapsule(lp, pC, pD, 0.29));
    dol = min(dol, sdCapsule(lp, pD, pE, 0.21));
    // tail fluke near the pedestal and a small dorsal fin.
    vec3 fl = lp - vec3(ca * 0.72, 0.19, sa * 0.72);
    dol = min(dol, sdEllipsoid(fl, vec3(0.30, 0.16, 0.34)));
    vec3 fin = lp - vec3(ca * 1.64, 1.07, sa * 1.64);
    dol = min(dol, sdEllipsoid(fin, vec3(0.13, 0.24, 0.22)));
    d = min(d, dol);
  }
  // Pedestal and cornice.
  d = min(d, sdBox(lp - vec3(0.0, 1.05, 0.0), vec3(1.04, 0.10, 1.04)));
  d = min(d, sdTaperBoxY(lp, vec2(0.94), vec2(0.80), 1.14, 2.86));
  d = min(d, sdBox(lp - vec3(0.0, 3.02, 0.0), vec3(1.04, 0.16, 1.04)));

  // Red-granite obelisk shaft and pyramidion with a small bronze finial.
  d = min(d, sdTaperBoxY(lp, vec2(0.64), vec2(0.46), 3.18, 9.55));
  d = min(d, sdTaperBoxY(lp, vec2(0.50), vec2(0.035), 9.55, 10.42));
  d = min(d, length(lp - vec3(0.0, 10.55, 0.0)) - 0.15);
  return d * 0.87;
}

float cafeSDF(vec3 p) {
  float d = 1e5;
  for (int i = 0; i < N_CAFES; i++) {
    vec4 c = CAFES[i];
    vec2 dxz = p.xz - c.xy;
    float horiz = length(dxz);
    float bb = max(horiz - 2.5, max((GROUND_Y - 0.2) - p.y, p.y - (GROUND_Y + 4.0)));
    if (bb > 1.0) {
      d = min(d, bb);
      continue;
    }
    vec3 lp = vec3(dxz.x, p.y - GROUND_Y, dxz.y);
    float canopy = sdCappedConeY(lp, 2.52, 3.46, 1.95, 0.10);
    float pole = sdCappedCylinderY(lp, 0.065, 0.0, 3.46);
    float table = sdCappedCylinderY(lp, 0.72, 0.74, 0.84);
    float ped = sdCappedCylinderY(lp, 0.36, 0.0, 0.74);
    float chair = 1e5;
    for (int j = 0; j < 3; j++) {
      float a = c.z + float(j) * 2.094 + 0.55;
      vec2 o = vec2(cos(a), sin(a)) * 1.24;
      vec3 cq = lp - vec3(o.x, 0.0, o.y);
      float seat = sdBoxRotY(cq, vec3(0.0, 0.46, 0.0), vec3(0.23, 0.045, 0.23), -a);
      float back = sdBoxRotY(cq, vec3(cos(a) * 0.20, 0.74, sin(a) * 0.20), vec3(0.04, 0.28, 0.22), -a);
      float legs = sdCappedCylinderY(cq, 0.19, 0.0, 0.46);
      chair = min(chair, min(seat, min(back, legs)));
    }
    float set = min(canopy, min(pole, min(table, min(ped, chair))));
    d = min(d, set * 0.86);
  }
  return d;
}

float piazzaEnvSDF(vec3 p) {
  return min(palazziSDF(p), min(fountainSDF(p), cafeSDF(p)));
}

float piazzaEnvShadowSDF(vec3 p) {
  float d = palazziShadowSDF(p);
  d = min(d, fountainSDF(p));
  d = min(d, cafeSDF(p));
  return d;
}

float mapScene(vec3 p) {
  float ground = (p.y - GROUND_Y) * 0.86;
  float bounds = sdBox(p - vec3(0.0, 20.0, -10.0), vec3(43.0, 32.0, 42.0));
  float arch = bounds;
  if (bounds <= 1.0) {
    float d = 1e5;
    float radial = length(p.xz);

  // Interior floor: a solid disc just above the ancient foundation.
  if (p.y < 0.15 && radial < R_IN + 4.2) {
    d = min(d, sdCappedCylinderY(p, R_IN + 4.0, -0.55, 0.0));
  }

  // Rotunda: massive drum + shallow outer dome, hollowed by the room itself.
  float outerDrum = sdCappedCylinderY(p, WALL_OUT, GROUND_Y, SPRING);
  float outerDome = sdEllipsoid(p - DOME_C, vec3(WALL_OUT, DOME_OUTER_APEX - SPRING, WALL_OUT));
  outerDome = max(outerDome, SPRING - p.y);
  float outer = min(outerDrum, outerDome);

  // Cornice bands survive subtraction because they belong to the outer mass.
  outer = min(outer, sdCappedCylinderY(p, WALL_OUT + 0.34, 20.86, 21.48));
  outer = min(outer, sdCappedCylinderY(p, WALL_OUT + 0.27, 12.02, 12.55));
  outer = min(outer, sdCappedCylinderY(p, WALL_OUT + 0.22, -1.30, 0.42));

  // The lead dome is banded by shallow masonry steps. Each collar follows the
  // real ellipsoidal profile, producing the stepped silhouette seen from the
  // piazza rather than a single smooth hemisphere.
  if (p.y > 23.0 && p.y < 41.4) {
    float y0 = 23.55;
    float step = 3.05;
    if (p.y > y0) {
      float ledgeY = y0 + floor((p.y - y0) / step) * step;
      if (ledgeY < 41.0) {
        float ledgeR = outerDomeRadius(ledgeY) + 0.10;
        outer = min(outer, sdCappedCylinderY(p, ledgeR, ledgeY - 0.06, ledgeY + 0.08));
      }
    }
  }

  // Intermediate block: the rectangular vestibule that joins porch and rotunda.
  if (p.z < -18.0 && p.z > -29.5) {
    outer = min(outer, sdBox(p - vec3(0.0, 10.17, -24.05), vec3(15.25, 11.47, 4.17)));
    outer = min(outer, sdBox(p - vec3(0.0, 21.15, -24.15), vec3(15.55, 0.45, 4.15)));
  }

  // Interior void: cylinder, coffered hemisphere and the open oculus.
  float innerCyl = sdCappedCylinderY(p, R_IN, -0.15, SPRING + 0.08);
  float innerDomeRadius = R_IN + cofferMask(p) * 0.46;
  float innerDome = length(p - DOME_C) - innerDomeRadius;
  float interior = min(innerCyl, innerDome);

  float rotor = max(outer, -interior);

  // Oculus aperture.
  float oculus = sdCappedCylinderY(p, OCULUS_R, DOME_APEX - 0.45, DOME_OUTER_APEX + 4.0);
  rotor = max(rotor, -oculus);

  // The great bronze doorway, cut all the way through the thick front wall.
  if (p.z < -19.5 && p.z > -30.0 && p.y < DOOR_H + 0.3 && abs(p.x) < DOOR_HW + 0.5) {
    float doorway = sdBox(p - vec3(0.0, DOOR_H * 0.5, -24.20), vec3(DOOR_HW, DOOR_H * 0.5, 4.25));
    rotor = max(rotor, -doorway);
  }

  // The two porch statue niches are painted in the material pass; this keeps
  // their thin arched relief from tearing the raymarched wall into speckles.

  // Seven great exedrae, four rectangular and three half-domed.
  if (p.y < 12.0 && radial > R_IN - 2.2) {
    for (int i = 0; i < 7; i++) {
      float ang = NICHE_ANGLE[i];
      float dirDot = dot(normalize(p.xz + vec2(0.0001)), vec2(sin(ang), cos(ang)));
      if (dirDot > 0.80) {
        rotor = max(rotor, -nicheCavity(p, i));
      }
    }
  }

  // Blind aedicular recesses articulate the attic storey.
  if (p.y > 13.2 && p.y < 18.9 && radial > R_IN - 0.2) {
    rotor = max(rotor, -atticRecess(p));
  }

  d = min(d, rotor);

  d = min(d, porticoStructure(p));

  // Interior order: cornice rings, aediculae, altar.
  if (p.y < 22.2 && p.y > 0.0 && radial < R_IN + 1.0) {
    d = min(d, sdTorusY(p - vec3(0.0, 11.86, 0.0), vec2(21.49, 0.28)));
    d = min(d, sdTorusY(p - vec3(0.0, 20.88, 0.0), vec2(21.53, 0.33)));
  }

  if (p.y > 0.0 && p.y < 10.5 && radial > 17.0 && radial < R_IN - 0.05) {
    for (int i = 0; i < 7; i++) {
      float ang = NICHE_ANGLE[i];
      float dirDot = dot(normalize(p.xz + vec2(0.0001)), vec2(sin(ang), cos(ang)));
      if (dirDot > 0.77) {
        d = min(d, aedicula(p, i));
      }
    }
  }

  if (p.y > 0.2 && p.y < 20.8 && radial > R_IN - 0.9 && radial < R_IN + 0.4) {
    d = min(d, interiorPilasters(p));
  }

  d = min(d, altar(p));
  if (p.y < 2.2 && radial > R_IN + 0.2) {
    d = min(d, sideAltars(p));
  }

  // The aedicular frames around the porch niches are handled in the material
  // pass together with the painted recess.

  // Door surround and the two monumental bronze leaves, opened inward.
  if (p.z > -28.5 && p.z < -25.4 && p.y < 8.1 && abs(p.x) < 3.4) {
    d = min(d, sdBox(p - vec3(-DOOR_HW - 0.11, 3.75, -27.72), vec3(0.14, 3.92, 0.17)));
    d = min(d, sdBox(p - vec3( DOOR_HW + 0.11, 3.75, -27.72), vec3(0.14, 3.92, 0.17)));
    d = min(d, sdBox(p - vec3(0.0, 7.58, -27.72), vec3(DOOR_HW + 0.26, 0.16, 0.17)));
    d = min(d, sdBox(p - vec3(0.0, 0.09, -26.4), vec3(DOOR_HW, 0.09, 1.3)));

    const float openLeft = 1.22173;
    const float openRight = 1.91986;
    float leftLeaf = sdBoxRotY(
      p,
      vec3(-1.852, 3.76, -26.53),
      vec3(1.07, 3.66, 0.07),
      openLeft
    );
    float rightLeaf = sdBoxRotY(
      p,
      vec3(1.852, 3.76, -26.53),
      vec3(1.07, 3.66, 0.07),
      openRight
    );
    d = min(d, min(leftLeaf, rightLeaf));
  }

    arch = d * 0.88;
  }
  float d = min(ground, arch);
  d = min(d, piazzaEnvSDF(p));
  return d;
}

// -----------------------------------------------------------------------------
// Shadow field
// -----------------------------------------------------------------------------

// Shadow rays use a simplified, watertight massing of the monument. Evaluating
// the highly detailed ornamental field here was both expensive and fragile:
// thin flutes, cornices and capitals could cause divergent penumbrae. The
// primary rays still use the full field.
float mapShadow(vec3 p) {
  float ground = p.y - GROUND_Y;
  float bounds = sdBox(p - vec3(0.0, 20.0, -10.0), vec3(43.0, 32.0, 42.0));
  float arch = min(ground, bounds);
  if (bounds <= 0.8) {
  float outerDrum = sdCappedCylinderY(p, WALL_OUT, GROUND_Y, SPRING);
  float outerDome = sdEllipsoid(p - DOME_C, vec3(WALL_OUT, DOME_OUTER_APEX - SPRING, WALL_OUT));
  outerDome = max(outerDome, SPRING - p.y);
  float outer = min(outerDrum, outerDome);

  if (p.z < -18.0 && p.z > -29.5) {
    outer = min(outer, sdBox(p - vec3(0.0, 10.17, -24.05), vec3(15.25, 11.47, 4.17)));
    outer = min(outer, sdBox(p - vec3(0.0, 21.15, -24.15), vec3(15.55, 0.45, 4.15)));
  }

  float innerCyl = sdCappedCylinderY(p, R_IN, -0.15, SPRING + 0.08);
  float innerDome = length(p - DOME_C) - R_IN;
  float interior = min(innerCyl, innerDome);
  float building = max(outer, -interior);

  building = max(building, -sdCappedCylinderY(p, OCULUS_R, DOME_APEX - 0.45, DOME_OUTER_APEX + 4.0));
  if (p.z < -19.5 && p.z > -30.0 && p.y < DOOR_H + 0.3 && abs(p.x) < DOOR_HW + 0.5) {
    building = max(building, -sdBox(p - vec3(0.0, DOOR_H * 0.5, -24.20), vec3(DOOR_HW, DOOR_H * 0.5, 4.25)));
  }

  float d = min(ground, building);

  if (p.z < -26.4 && p.z > -47.0 && abs(p.x) < 19.0 && p.y < 21.5) {
    // Portico podium and the massive entablature/gable.
    d = min(d, sdBox(p - vec3(0.0, GROUND_Y + 0.65, -34.7), vec3(17.45, 0.65, 7.2)));
    d = min(d, sdBox(p - vec3(0.0, (ENT_Y0 + ENT_Y1) * 0.5, -34.65),
                     vec3(16.9, (ENT_Y1 - ENT_Y0) * 0.5, 6.9)));
    float tri = sdTriangle2D(
      vec2(p.x, p.y - ENT_Y1),
      vec2(-17.15, 0.0),
      vec2( 17.15, 0.0),
      vec2(0.0, PED_TOP - ENT_Y1)
    );
    d = min(d, max(tri, abs(p.z + 34.65) - 6.9));

    // Unfluted columns for clean, stable column shadows. The capitals and bases
    // are represented by slightly wider coaxial cylinders.
    if (p.y < COL_H + 1.0) {
      for (int i = 0; i < 16; i++) {
        vec3 q = p;
        q.x -= PORCH_COLUMNS[i].x;
        q.z -= PORCH_COLUMNS[i].y;
        float shaft = sdCappedCylinderY(q, 0.78, 0.0, COL_H);
        float capital = sdCappedCylinderY(q, 1.10, COL_H - 1.15, COL_H);
        float base = sdCappedCylinderY(q, 1.02, 0.0, 1.0);
        d = min(d, min(shaft, min(capital, base)));
      }
    }
  }

  arch = d * 0.88;
  }
  return min(arch, piazzaEnvShadowSDF(p));
}

// -----------------------------------------------------------------------------
// Space, atmosphere, materials
// -----------------------------------------------------------------------------

vec3 skyColor(vec3 rd) {
  float up = clamp(rd.y, 0.0, 1.0);
  vec3 col = mix(uSkyHorizon, uSkyZenith, pow(up, 0.50));

  // Warm afternoon haze pooling along the horizon.
  float horizon = 1.0 - smoothstep(0.0, 0.22, up);
  vec3 warm = mix(uSkyHorizon, vec3(0.98, 0.76, 0.52), 0.42);
  col = mix(col, warm, horizon * 0.50);

  float sunAmount = max(dot(rd, uSunDir), 0.0);
  col += uSunColor * pow(sunAmount, 6.0) * 0.10;
  col += uSunColor * pow(sunAmount, 42.0) * 0.26;
  col += uSunColor * pow(sunAmount, 600.0) * 2.2;
  col += uSunColor * pow(sunAmount, 2600.0) * 10.0;

  // Layered fair-weather clouds: soft bases and warm sunlit edges.
  if (rd.y > 0.015) {
    vec2 skyUv = rd.xz / (rd.y + 0.20);
    float base = fbm(vec3(skyUv * 1.45, 2.7), 4);
    float detail = fbm(vec3(skyUv * 3.9 + 2.4, 7.3), 3);
    float dens = base + detail * 0.26 - 0.02;
    float cloud = smoothstep(0.54, 0.68, dens) * smoothstep(0.02, 0.15, rd.y);
    if (cloud > 0.002) {
      vec2 sunUv = normalize(uSunDir.xz + vec2(1e-4)) * 0.11;
      float litSample = fbm(vec3((skyUv + sunUv) * 1.45, 2.7), 3);
      float lit = clamp(0.55 + (base - litSample) * 4.2, 0.10, 1.0);
      vec3 cShadow = mix(uSkyZenith * 1.12, vec3(0.52, 0.49, 0.50), 0.68);
      vec3 cLit = uSunColor * 0.90 + vec3(0.30, 0.20, 0.12);
      vec3 ccol = mix(cShadow, cLit, lit);
      ccol = mix(ccol, warm, 0.22 * (1.0 - up));
      col = mix(col, ccol, cloud * 0.78);
    }
  }

  // Far rooftops and the Alban hills dissolved in afternoon haze.
  if (rd.y > -0.01 && rd.y < 0.16) {
    float az = atan(rd.z, rd.x);
    float roofLine = 0.022 + 0.011 * sin(az * 3.1 + 0.4) + 0.007 * sin(az * 8.3 + 1.7)
                   + 0.005 * sin(az * 17.0 + 0.2) + 0.006 * vnoise(vec3(az * 2.2, 3.7, 0.0));
    roofLine *= 0.60 + 0.40 * smoothstep(-0.8, 0.8, cos(az - 2.4));
    float mask = smoothstep(roofLine, roofLine + 0.007, rd.y);
    vec3 farCity = mix(warm * 0.84, vec3(0.43, 0.44, 0.47), 0.40);
    col = mix(farCity, col, mask);
  }
  return col;
}

float cofferPanel(vec3 p) {
  return cofferMask(p);
}

vec3 floorMarble(vec3 p) {
  vec2 q = p.xz;
  float r = length(q);
  float angle = atan(q.y, q.x);
  float a01 = angle / TAU + 0.5;

  vec3 cream = vec3(0.435, 0.365, 0.275);
  vec3 creamLight = vec3(0.575, 0.490, 0.375);
  vec3 color = cream;

  float ringA = abs(r - 3.25);
  float ringB = abs(r - 7.65);
  float ringC = abs(r - 12.75);
  float ringD = abs(r - 18.15);
  float rings = min(min(ringA, ringB), min(ringC, ringD));

  color = mix(color, creamLight, 0.22);

  float sector = floor(a01 * 16.0);
  float band = floor(r / 4.1);
  float h = hash12(vec2(floor(sector * 0.5), band));

  vec3 panelColor = cream;
  if (h > 0.92) panelColor = vec3(0.195, 0.055, 0.043);
  else if (h > 0.83) panelColor = vec3(0.058, 0.088, 0.064);
  else if (h > 0.77) panelColor = vec3(0.320, 0.205, 0.070);
  else if (h > 0.72) panelColor = mix(cream, vec3(0.25, 0.20, 0.195), 0.60);

  float sectorEdge = abs(fract(a01 * 16.0) - 0.5) * 2.0;
  float panel = 1.0 - smoothstep(0.78, 0.93, sectorEdge);
  color = mix(color, panelColor, panel * 0.80);

  // concentric bands of red and green porphyry
  color = mix(color, vec3(0.20, 0.095, 0.080), smoothstep(0.15, 0.0, abs(r - 4.95)) * 0.86);
  color = mix(color, vec3(0.46, 0.39, 0.28), smoothstep(0.075, 0.0, abs(r - 5.27)) * 0.8);
  color = mix(color, vec3(0.075, 0.115, 0.085), smoothstep(0.11, 0.0, abs(r - 11.2)) * 0.8);
  color = mix(color, vec3(0.50, 0.42, 0.31), smoothstep(0.085, 0.0, abs(r - 11.56)) * 0.74);
  color = mix(color, vec3(0.18, 0.125, 0.095), smoothstep(0.11, 0.0, abs(r - 17.35)) * 0.72);
  color = mix(color, vec3(0.46, 0.38, 0.28), smoothstep(0.09, 0.0, abs(r - 17.68)) * 0.6);

  // central porphyry rosette and giallo eye
  color = mix(color, vec3(0.180, 0.056, 0.045), smoothstep(3.05, 2.90, r) * 0.9);
  float rosette = smoothstep(0.10, 0.0, abs(r - 1.55));
  color = mix(color, vec3(0.34, 0.225, 0.080), rosette * 0.8);
  float innerEye = smoothstep(0.42, 0.25, r);
  color = mix(color, vec3(0.16, 0.048, 0.040), innerEye * 0.55);

  // grout and radial seams
  float grout = 1.0 - smoothstep(0.015, 0.050, rings);
  color *= 1.0 - grout * 0.42;
  color *= 1.0 - smoothstep(0.90, 0.985, sectorEdge) * 0.34;
  float goldThread = smoothstep(0.035, 0.0, abs(r - 5.48)) + smoothstep(0.035, 0.0, abs(r - 11.80));
  color = mix(color, vec3(0.40, 0.28, 0.12), min(goldThread, 1.0) * 0.5);

  float veins = fbm(vec3(q * 2.0, 1.0), 3);
  color = mix(color, color * 0.78 + vec3(0.055), smoothstep(0.54, 0.74, veins) * 0.36);
  color *= 0.92;
  return color;
}

vec3 wallMarble(vec3 p) {
  float y = p.y;
  float r = length(p.xz);
  float a = atan(p.z, p.x) / TAU + 0.5;
  float sectors = 28.0;
  float cell = floor(a * sectors);
  float edgeA = abs(fract(a * sectors) - 0.5) * 2.0;

  vec3 cream = vec3(0.520, 0.445, 0.335);
  vec3 warm = vec3(0.610, 0.505, 0.365);
  vec3 color = cream;

  if (y < 0.32) {
    color = vec3(0.155, 0.125, 0.105);
  } else if (y < 1.45) {
    color = mix(vec3(0.245, 0.205, 0.170), vec3(0.39, 0.32, 0.25), fbm(p * 1.7, 3));
    float grain = smoothstep(0.64, 0.80, fbm(p * 4.0 + 2.0, 2));
    color = mix(color, vec3(0.50, 0.41, 0.30), grain * 0.28);
  } else if (y < 11.9) {
    float row = floor((y - 1.45) / 2.70);
    float pair = floor(cell * 0.5);
    float h = hash12(vec2(pair, row));
    vec3 panel = cream;
    if (h > 0.84) panel = vec3(0.195, 0.058, 0.045);
    else if (h > 0.72) panel = vec3(0.060, 0.094, 0.070);
    else if (h > 0.63) panel = vec3(0.345, 0.222, 0.076);
    else panel = mix(cream, vec3(0.27, 0.23, 0.22), 0.35);

    // Exedra interiors have a quieter, slightly warmer marble.
    if (r > R_IN + 0.22) {
      float nicheH = hash12(vec2(floor(a * 14.0), 11.0));
      panel = mix(vec3(0.33, 0.275, 0.215), panel, 0.38);
      if (nicheH > 0.72) panel = mix(panel, vec3(0.18, 0.06, 0.05), 0.4);
    }

    float rowEdge = abs(fract((y - 1.45) / 2.70) - 0.5) * 2.0;
    float panelMask = (1.0 - smoothstep(0.70, 0.88, edgeA)) * (1.0 - smoothstep(0.77, 0.92, rowEdge));
    color = mix(warm, panel, panelMask * 0.94);

    // pale stone frame, then a fine dark reveal
    float frame = max(smoothstep(0.72, 0.90, edgeA), smoothstep(0.80, 0.92, rowEdge));
    color = mix(color, vec3(0.56, 0.49, 0.39), frame * 0.58);
    float seam = max(smoothstep(0.975, 1.0, edgeA), smoothstep(0.965, 1.0, rowEdge));
    color *= 1.0 - seam * 0.34;

    // book-matched veins
    float vein = smoothstep(0.55, 0.74, fbm(p * vec3(2.7, 1.1, 2.7) + vec3(pair * 1.3, 0.0, 0.0), 3));
    color = mix(color, color * 1.22 + vec3(0.045, 0.035, 0.025), vein * 0.26);

    // gilded string courses
    float goldLine = smoothstep(0.052, 0.0, abs(y - 3.05)) +
                     smoothstep(0.052, 0.0, abs(y - 8.30)) +
                     smoothstep(0.065, 0.0, abs(y - 11.28));
    color = mix(color, vec3(0.39, 0.255, 0.095), min(goldLine, 1.0) * 0.72);
    color = mix(color, vec3(0.22, 0.17, 0.13), smoothstep(0.05, 0.0, abs(y - 1.48)) * 0.55);
  } else {
    // attic: cream stucco with framed blind panels
    color = mix(vec3(0.50, 0.445, 0.355), vec3(0.61, 0.54, 0.435), fbm(p * 1.2, 3));
    float edge = smoothstep(0.84, 0.94, edgeA);
    float band = smoothstep(0.085, 0.0, abs(y - 13.15)) + smoothstep(0.10, 0.0, abs(y - 19.95));
    color = mix(color, vec3(0.43, 0.37, 0.285), edge * 0.4 + min(band, 1.0) * 0.38);

    // deep blind windows at the seven principal axes
    if (y > 13.35 && y < 18.42 && r > R_IN + 0.035) {
      float recessNoise = fbm(p * 2.1, 3);
      color = mix(vec3(0.20, 0.175, 0.145), vec3(0.30, 0.25, 0.20), recessNoise);
      float windowEdge = smoothstep(0.07, 0.0, abs(r - (R_IN + 0.36)));
      color = mix(color, vec3(0.48, 0.40, 0.30), windowEdge * 0.26);
    }
  }

  color = mix(color, color * 0.70 + vec3(0.045), smoothstep(0.55, 0.78, fbm(p * 2.4, 3)) * 0.35);
  return color;
}

vec3 brickColor(vec3 p) {
  float angle = atan(p.z, p.x);
  float u = angle * WALL_OUT;
  float v = p.y;
  float rowH = 0.38;
  float colW = 0.76;
  float row = floor(v / rowH);
  float uu = u / colW + mod(row, 2.0) * 0.5;
  vec2 brickCoord = vec2(uu, v / rowH);
  vec2 f = fract(brickCoord);
  // At grazing angles the courses collapse to a few pixels; fade the joint and
  // per-brick contrast instead of letting them sparkle.
  vec2 brickFw = fwidth(brickCoord);
  float brickAA = 1.0 - smoothstep(0.25, 0.60, max(brickFw.x, brickFw.y));
  float mortar = 1.0 - smoothstep(0.025, 0.075, min(f.x, f.y) * 1.8);
  mortar *= brickAA;
  float h = mix(0.5, hash12(vec2(floor(uu), row)), brickAA);
  vec3 brick = mix(vec3(0.30, 0.205, 0.135), vec3(0.46, 0.325, 0.215), h);

  // Much of the antique facing has weathered to a continuous, warm patina.
  vec3 plaster = mix(vec3(0.34, 0.26, 0.19), vec3(0.50, 0.40, 0.29), fbm(p * 0.8, 4));
  brick = mix(plaster, brick, 0.35 + 0.25 * smoothstep(0.45, 0.7, fbm(p * 0.34 + 8.0, 3)));
  brick = mix(brick, vec3(0.56, 0.47, 0.35), mortar * 0.32);

  // Faint broad courses and shallow blind arcading.
  float course = 1.0 - smoothstep(0.02, 0.07, abs(fract(v / 2.9) - 0.5));
  brick *= 1.0 - course * 0.05 * brickAA;

  float archAngle = abs(fract((angle / TAU + 0.5) * 8.0) - 0.5) * 2.0;
  float arch = smoothstep(0.08, 0.0, abs(v - (10.2 - archAngle * 7.2)));
  brick *= 1.0 - smoothstep(0.0, 0.12, arch) * 0.04 * brickAA;

  // Vertical rain streaks.
  float streak = smoothstep(0.54, 0.76, fbm(vec3(angle * 9.0, v * 0.12, 0.0), 4));
  brick *= 1.0 - streak * 0.14;
  return brick;
}

float sideAltarMaterial(vec3 p) {
  if (p.y < 0.08 || p.y > 1.95) return 0.0;
  float radial = length(p.xz);
  if (radial < R_IN + 0.1) return 0.0;
  float a = atan(p.x, p.z);
  for (int i = 1; i < 7; i++) {
    float ang = NICHE_ANGLE[i];
    float delta = atan(sin(a - ang), cos(a - ang));
    if (abs(delta) > 0.12) continue;
    float ca = cos(ang);
    float sa = sin(ang);
    float tangent = p.x * ca - p.z * sa;
    float r = p.x * sa + p.z * ca;
    float centerR = R_IN + (NICHE_SEMI[i] > 0.5 ? 1.25 : 0.82);
    if (abs(tangent) < 0.80 && abs(r - centerR) < 0.50) {
      bool gold = (abs(tangent) < 0.045 && p.y > 1.05 && p.y < 1.80) ||
                  (abs(tangent) < 0.25 && abs(p.y - 1.56) < 0.06) ||
                  (abs(abs(tangent) - 0.46) < 0.055 && p.y > 0.98 && p.y < 1.42);
      return gold ? 2.0 : 1.0;
    }
  }
  return 0.0;
}

vec3 leadColor(vec3 p) {
  float angle = atan(p.z, p.x) / TAU + 0.5;
  float seams = smoothstep(0.475, 0.5, abs(fract(angle * 28.0) - 0.5));
  float patina = fbm(vec3(p.xz * 0.23, p.y * 0.14), 4);
  vec3 lead = mix(vec3(0.145, 0.155, 0.145), vec3(0.29, 0.30, 0.27), patina);
  lead = mix(lead, vec3(0.12, 0.14, 0.13), seams * 0.42);
  lead = mix(lead, vec3(0.25, 0.25, 0.22), smoothstep(0.6, 0.8, fbm(p * 0.55 + 5.0, 3)) * 0.25);
  return lead;
}

vec3 stoneColor(vec3 p) {
  float n = fbm(vec3(p.xz * 1.4, p.y * 0.8), 4);
  vec3 c = mix(vec3(0.455, 0.425, 0.365), vec3(0.65, 0.595, 0.505), n);
  c *= 0.92 + 0.12 * fbm(p * 6.0, 2);

  // Travertine bedding and the small solution pits characteristic of the stone.
  float bedding = 0.5 + 0.5 * sin(p.y * 11.0 + fbm(p * 1.2, 2) * 3.6);
  c *= 0.95 + bedding * 0.06;
  float pore = smoothstep(0.77, 0.89, vnoise(p * 42.0 + 7.0));
  c = mix(c, c * 0.42 + vec3(0.015), pore * 0.32);

  float blocks = 1.0 - smoothstep(0.02, 0.07, abs(fract(p.y / 0.92) - 0.5));
  c *= 1.0 - blocks * 0.08;
  return c;
}

vec3 graniteColor(vec3 p) {
  float broad = fbm(p * 4.0, 3);
  float grain = fbm(p * 25.0, 3);
  float crystals = fbm(p * 58.0, 2);
  float sparkle = hash12(floor(p.xz * 90.0 + p.y * 37.0));
  vec3 c = mix(vec3(0.155, 0.155, 0.150), vec3(0.285, 0.280, 0.267), broad * 0.65 + 0.2);
  c = mix(c, vec3(0.105, 0.108, 0.106), smoothstep(0.54, 0.78, grain) * 0.46);
  c += vec3(0.10, 0.094, 0.078) * smoothstep(0.68, 0.93, crystals) * 0.58;
  c += vec3(0.12, 0.115, 0.10) * smoothstep(0.92, 0.985, sparkle) * 0.5;
  float weathered = smoothstep(0.56, 0.82, fbm(vec3(p.x * 1.7, p.y * 0.18, p.z * 1.7), 4));
  c = mix(c, c * 0.68, weathered * 0.24);
  return c;
}

vec3 plasterColor(vec3 p) {
  float n = fbm(p * 1.1, 4);
  vec3 c = mix(vec3(0.55, 0.51, 0.43), vec3(0.71, 0.66, 0.55), n);
  c *= 1.0 - smoothstep(0.56, 0.82, fbm(p * 0.42 + 3.0, 3)) * 0.15;
  return c;
}

bool porchColumnAt(vec3 p, out vec2 center) {
  center = vec2(0.0);
  if (p.z > -26.8 || p.z < -42.2 || p.y > 14.4 || p.y < 0.0) return false;
  float best = 1e5;
  for (int i = 0; i < 16; i++) {
    float d = length(p.xz - PORCH_COLUMNS[i]);
    if (d < best) {
      best = d;
      center = PORCH_COLUMNS[i];
    }
  }
  return best < 1.18;
}

bool nearPorchColumn(vec3 p) {
  vec2 center;
  return porchColumnAt(p, center);
}

bool nearAedicula(vec3 p) {
  float r = length(p.xz);
  if (p.y < 0.25 || p.y > 10.7 || r < R_IN - 1.35 || r > R_IN - 0.02) return false;
  float a = atan(p.x, p.z);
  for (int i = 0; i < 7; i++) {
    float d = abs(atan(sin(a - NICHE_ANGLE[i]), cos(a - NICHE_ANGLE[i])));
    if (d < (NICHE_HALF[i] + 1.5) / R_IN) return true;
  }
  return false;
}

bool nearInteriorPilaster(vec3 p) {
  float r = length(p.xz);
  if (p.y < 0.2 || p.y > 20.8 || r < R_IN - 0.72 || r > R_IN - 0.025) return false;
  float a = atan(p.x, p.z);
  for (int i = 0; i < 8; i++) {
    float ang = PI * 0.125 + float(i) * PI * 0.25;
    float d = abs(atan(sin(a - ang), cos(a - ang)));
    if (d < 0.062) return true;
  }
  return false;
}

bool insideInterior(vec3 p, vec3 n) {
  float r = length(p.xz);
  if (p.y < 0.30 && n.y > 0.55 && r < R_IN + 4.2) return true;
  if (p.y < 12.2 && r < R_IN + 4.45) {
    float nRadial = dot(n.xz, p.xz / max(r, 0.001));
    if (nRadial < 0.28) return true;
  }
  if (p.y >= 12.2 && p.y < DOME_APEX + 0.7 && r < R_IN + 0.8) {
    float nRadial = dot(n.xz, p.xz / max(r, 0.001));
    // The dome cap turns almost vertical in normal; do not mistake the outer
    // lead roof for the inward-facing plaster of the interior.
    if (nRadial < -0.04 || n.y < -0.14) return true;
  }
  return false;
}

// -----------------------------------------------------------------------------
// Piazza environment materials
// -----------------------------------------------------------------------------
vec3 envStuccoColor(float h) {
  if (h < 0.17) return vec3(0.300, 0.166, 0.060); // Roman ochre
  if (h < 0.33) return vec3(0.205, 0.090, 0.040); // burnt sienna
  if (h < 0.51) return vec3(0.385, 0.315, 0.205); // warm cream
  if (h < 0.67) return vec3(0.295, 0.145, 0.098); // dusty rose
  if (h < 0.84) return vec3(0.360, 0.225, 0.075); // pale amber
  return vec3(0.235, 0.205, 0.130);               // muted grey-olive
}

vec3 envShutterColor(float h) {
  if (h < 0.38) return vec3(0.105, 0.155, 0.098);
  if (h < 0.70) return vec3(0.180, 0.118, 0.068);
  return vec3(0.170, 0.198, 0.160);
}

bool fountainMaterial(vec3 p, vec3 n, out vec3 albedo, out float roughness, out float metalness) {
  albedo = vec3(0.4);
  roughness = 0.8;
  metalness = 0.0;
  vec2 fq = p.xz - FOUNTAIN_C;
  float fr = length(fq);
  if (fr > 7.1 || p.y < GROUND_Y + 0.02 || p.y > 11.4) return false;
  float y = p.y;

  // Still water of the basin.
  if (abs(y - FOUNTAIN_WATER_Y) < 0.085 && fr < FOUNTAIN_INNER_R - 0.01) {
    albedo = vec3(0.018, 0.042, 0.040);
    roughness = 0.055;
    metalness = 0.0;
    return true;
  }
  // Small gilded bronze finial on the pyramidion.
  if (y > 10.38) {
    albedo = mix(vec3(0.32, 0.24, 0.09), vec3(0.46, 0.35, 0.13), fbm(p * 4.0, 2));
    roughness = 0.34;
    metalness = 0.70;
    return true;
  }
  // Red-granite obelisk shaft with weathered carving bands.
  if (y > 3.12 && fr < 1.08) {
    vec3 c = mix(vec3(0.150, 0.068, 0.052), vec3(0.285, 0.145, 0.105), fbm(p * 1.3, 3));
    c = mix(c, vec3(0.105, 0.058, 0.046), smoothstep(0.58, 0.84, fbm(vec3(p.x * 2.2, p.y * 0.32, p.z * 2.2), 3)) * 0.45);
    float gu = abs(n.x) > abs(n.z) ? fq.y : fq.x;
    float rowId = floor(y / 0.52);
    float cellU = fract(gu * 4.4 + rowId * 0.37);
    float mark = smoothstep(0.36, 0.50, vnoise(vec3(cellU * 7.0, fract(y / 0.52) * 4.0 + rowId, 2.0)));
    float glyphZone = smoothstep(3.55, 3.75, y) * smoothstep(9.35, 9.15, y) * smoothstep(0.86, 0.72, abs(gu));
    c = mix(c, c * 0.55, mark * glyphZone * 0.65);
    albedo = c;
    roughness = 0.48;
    return true;
  }
  // Pedestal block, cornice and mouldings.
  if (y > 1.02 && fr < 1.38) {
    vec3 stone = mix(vec3(0.335, 0.305, 0.245), vec3(0.490, 0.445, 0.350), fbm(p * 1.8, 3));
    if (abs(y - 1.04) < 0.09 || abs(y - 3.03) < 0.07) stone *= 0.80;
    float panel = smoothstep(0.55, 0.42, abs(y - 2.05));
    stone = mix(stone, stone * 0.90, panel * 0.35);
    albedo = stone;
    roughness = 0.72;
    return true;
  }
  // Travertine basin, rim, steps, dolphins and plinth: algae and wet stone.
  vec3 st = mix(vec3(0.300, 0.272, 0.215), vec3(0.470, 0.425, 0.335), fbm(p * 1.45 + 2.0, 3));
  float damp = smoothstep(GROUND_Y + 1.65, FOUNTAIN_WATER_Y, y);
  st = mix(st, vec3(0.110, 0.125, 0.080), damp * 0.62);
  st *= 0.84 + 0.24 * fbm(vec3(p.x * 3.0, p.y * 0.7, p.z * 3.0), 3);
  float joint = smoothstep(0.94, 0.995, abs(fract(atan(fq.y, fq.x) * 4.5) - 0.5) * 2.0);
  float rimTop = smoothstep(0.08, 0.0, abs(y - (GROUND_Y + 1.10)));
  st *= 1.0 - rimTop * joint * 0.24;
  albedo = st;
  roughness = mix(0.86, 0.44, damp);
  return true;
}

bool cafeMaterial(vec3 p, vec3 n, out vec3 albedo, out float roughness, out float metalness) {
  albedo = vec3(0.4);
  roughness = 0.7;
  metalness = 0.0;
  if (p.y < GROUND_Y + 0.04) return false;
  for (int i = 0; i < N_CAFES; i++) {
    vec4 c = CAFES[i];
    vec2 dxz = p.xz - c.xy;
    float r = length(dxz);
    if (r > 2.3) continue;
    float ly = p.y - GROUND_Y;
    if (ly > 3.75) continue;
    if (r < 0.22 && ly > 0.84) {
      albedo = vec3(0.060, 0.058, 0.060);
      roughness = 0.42;
      metalness = 0.55;
      return true;
    }
    if (ly > 2.44) {
      vec2 dir = vec2(cos(c.z), sin(c.z));
      float s = dot(dxz, dir) / 0.31;
      float stripe = step(0.5, fract(s));
      vec3 cA;
      vec3 cB;
      if (c.w < 0.5) { cA = vec3(0.575, 0.525, 0.405); cB = vec3(0.345, 0.215, 0.100); }
      else if (c.w < 1.5) { cA = vec3(0.520, 0.500, 0.400); cB = vec3(0.205, 0.280, 0.170); }
      else { cA = vec3(0.555, 0.495, 0.400); cB = vec3(0.345, 0.125, 0.100); }
      albedo = mix(cA, cB, stripe) * (0.86 + 0.20 * fbm(p * 2.6, 2));
      roughness = 0.82;
      return true;
    }
    if (r < 0.88 && ly > 0.70) {
      albedo = mix(vec3(0.52, 0.49, 0.42), vec3(0.71, 0.66, 0.56), fbm(p * 4.0, 2));
      roughness = 0.32;
      return true;
    }
    if (r < 0.5 && ly < 0.74) {
      albedo = vec3(0.060, 0.058, 0.060);
      roughness = 0.46;
      metalness = 0.55;
      return true;
    }
    albedo = mix(vec3(0.075, 0.062, 0.052), vec3(0.165, 0.112, 0.070), fbm(p * 3.0, 2));
    roughness = 0.62;
    metalness = 0.22;
    return true;
  }
  return false;
}

bool buildingRowMaterial(vec3 lp, float u0, float u1, float depth, float seed, float unitW, vec3 n, out vec3 albedo, out float roughness, out float metalness) {
  albedo = vec3(0.4);
  roughness = 0.8;
  metalness = 0.0;
  if (lp.z < -0.64 || lp.z > depth + 0.76 || lp.y < GROUND_Y + 0.04 || lp.y > GROUND_Y + 24.6) return false;
  if (lp.x < u0 - 0.6 || lp.x > u1 + 0.6) return false;
  float total = u1 - u0;
  float nU = max(floor(total / unitW + 0.5), 1.0);
  float wide = total / nU;
  float fi = clamp(floor((lp.x - u0) / wide), 0.0, nU - 1.0);
  float uc = u0 + (fi + 0.5) * wide;
  float halfW = wide * 0.5;
  float lx = lp.x - uc;
  float w = lp.z;
  float topY = GROUND_Y + rowUnitHeight(seed, fi);
  if (lp.y > topY + 6.2) return false;
  float yRel = lp.y - GROUND_Y;
  float unitRnd = hash12(vec2(seed * 1.91 + 0.7, fi * 4.73 + 2.2));
  float colW = wide / 3.0;

  // Chimney stacks and caps above the roof.
  float chA = rowUnitChimney(seed, fi);
  float chU = (chA - 0.5) * halfW * 1.15;
  float chW = depth * mix(0.34, 0.68, chA);
  if (abs(lx - chU) < 0.62 && abs(w - chW) < 0.56 && lp.y > topY + 2.10) {
    vec3 cc = mix(vec3(0.27, 0.150, 0.085), vec3(0.43, 0.255, 0.160), fbm(lp * 1.9, 2));
    if (lp.y > topY + 4.48) cc *= 0.76;
    albedo = cc * (0.86 + 0.18 * fbm(lp * 3.2, 2));
    roughness = 0.86;
    return true;
  }

  // Roof zone: terracotta pantiles, eaves and cornice.
  if (lp.y > topY + 0.30) {
    if (lp.y < topY + 0.58 && w < 0.25) {
      vec3 cor = mix(vec3(0.31, 0.275, 0.215), vec3(0.47, 0.42, 0.325), fbm(lp * 1.6, 2));
      cor *= 0.86 + 0.12 * smoothstep(topY + 0.32, topY + 0.54, lp.y);
      albedo = cor;
      roughness = 0.78;
      return true;
    }
    float tone = hash12(vec2(floor((lx + 40.0) / 0.64), floor(w / 1.25) + seed * 3.0 + fi * 17.0));
    vec3 tc = mix(vec3(0.225, 0.086, 0.040), vec3(0.430, 0.188, 0.078), tone);
    float ribs = 0.5 + 0.5 * cos((lx + 40.0) * 10.2);
    tc *= 0.85 + 0.17 * ribs;
    float courses = smoothstep(0.84, 1.0, fract(w / 1.35 + 0.25));
    tc *= 1.0 - courses * 0.16;
    float moss = smoothstep(0.60, 0.82, fbm(vec3(lx * 0.5, 1.5, w * 0.5) + seed, 3));
    tc = mix(tc, vec3(0.215, 0.215, 0.145), moss * 0.22);
    tc *= 0.82 + 0.26 * fbm(lp * 1.3, 2);
    albedo = tc;
    roughness = 0.86;
    return true;
  }

  // Eave cornice band just under the roof.
  if (lp.y > topY - 0.62) {
    float dent = 0.5 + 0.5 * cos(lx * 15.0);
    vec3 corn = mix(vec3(0.30, 0.265, 0.205), vec3(0.46, 0.405, 0.310), dent * 0.45 + 0.30 * fbm(lp * 2.0, 2));
    if (lp.y < topY - 0.42) corn *= 0.80;
    albedo = corn;
    roughness = 0.78;
    return true;
  }

  // Stucco palette with weathering.
  vec3 base = envStuccoColor(unitRnd);
  float broad = fbm(vec3(lp.x * 0.50, lp.y * 0.36, seed + 1.7), 3);
  base *= 0.82 + 0.28 * broad;
  float streak = fbm(vec3(lp.x * 1.9, lp.y * 0.17, seed + 7.3), 4);
  base = mix(base, base * vec3(0.77, 0.75, 0.71), smoothstep(0.54, 0.80, streak) * 0.34);
  float wearPatch = smoothstep(0.67, 0.84, fbm(vec3(lp.x * 0.65, lp.y * 0.65, seed + 11.0), 3));
  base = mix(base, vec3(0.29, 0.235, 0.175) * (0.8 + 0.3 * broad), wearPatch * 0.28);
  base *= mix(0.60, 1.0, smoothstep(0.0, 3.4, yRel));

  // Exposed party walls at the row ends: plain weathered stucco.
  if (abs(lp.x - u0) < 0.14 || abs(lp.x - u1) < 0.14) {
    vec3 sw = base * (0.88 + 0.14 * broad);
    sw *= 0.82 + 0.28 * fbm(vec3(lp.z * 0.8, lp.y * 0.5, seed + 3.0), 3);
    float damp2 = smoothstep(2.6, 0.0, yRel);
    sw = mix(sw, sw * vec3(0.70, 0.68, 0.62), damp2 * 0.35);
    albedo = sw;
    roughness = 0.84;
    return true;
  }

  // ---------------- Ground floor ----------------
  if (yRel < 3.98) {
    float cu = (lx + halfW) / colW;
    float ccl = clamp(cu, 0.0, 2.999);
    float colIdx = floor(ccl);
    float colC = (colIdx + 0.5) * colW - halfW;
    float du = lx - colC;
    bool centerCol = abs(colIdx - 1.0) < 0.5;
    vec3 gcol = base;

    // Some palazzi have a rusticated travertine ground storey.
    if (unitRnd < 0.44) {
      vec2 bs = vec2(lx + 40.0, yRel);
      float row = floor(bs.y / 0.50);
      bs.x += 0.55 * mod(row, 2.0);
      vec2 cell = floor(bs / vec2(1.12, 0.50));
      vec2 f2 = fract(bs / vec2(1.12, 0.50));
      float aa = 1.0 - smoothstep(0.25, 0.6, max(fwidth(cell.x), fwidth(cell.y)));
      vec3 stn = mix(vec3(0.285, 0.255, 0.200), vec3(0.455, 0.410, 0.328), mix(0.5, hash12(cell + 3.1), aa));
      stn *= 0.86 + 0.20 * fbm(vec3(lx * 1.3, yRel * 1.1, seed + 2.0), 3);
      float jx = smoothstep(0.01, 0.055, min(f2.x, 1.0 - f2.x));
      float jy = smoothstep(0.015, 0.075, min(f2.y, 1.0 - f2.y));
      stn *= mix(1.0, 0.66 + 0.34 * (jx * jy), mix(0.55, 1.0, aa));
      gcol = mix(gcol, stn, 0.92);
    }
    // Travertine plinth at pavement level.
    if (yRel < 0.72) {
      vec3 pl = mix(vec3(0.27, 0.24, 0.19), vec3(0.42, 0.375, 0.295), fbm(lp * 2.0, 2));
      pl *= 0.82 + 0.18 * smoothstep(0.0, 0.25, yRel);
      gcol = pl;
    }

    if (centerCol) {
      // Arched portone with a marble surround and panelled timber doors.
      float dw = 1.06;
      float springY = 2.42;
      float doorD = (yRel < springY) ? abs(du) - dw : length(vec2(du, yRel - springY)) - dw;
      float frame = smoothstep(0.0, 0.05, doorD) * (1.0 - smoothstep(0.20, 0.27, doorD));
      if (doorD < 0.0) {
        if (yRel < 0.16) {
          albedo = mix(vec3(0.34, 0.305, 0.245), vec3(0.48, 0.43, 0.34), fbm(lp * 3.0, 2));
          roughness = 0.66;
          return true;
        }
        vec3 wood = mix(vec3(0.105, 0.058, 0.032), vec3(0.205, 0.118, 0.060), fbm(lp * 3.2, 3));
        float planks = 0.5 + 0.5 * cos(lx * 26.0);
        wood *= 0.86 + 0.16 * planks;
        float split = smoothstep(0.035, 0.0, abs(du));
        float panelRows = smoothstep(0.045, 0.0, abs(fract(yRel / 0.82 + 0.15) - 0.5));
        wood *= 1.0 - max(split, panelRows * 0.8) * 0.55;
        albedo = wood;
        roughness = 0.60;
        return true;
      }
      if (frame > 0.35) {
        vec3 fr = mix(vec3(0.34, 0.305, 0.245), vec3(0.49, 0.435, 0.345), fbm(lp * 2.4, 2));
        albedo = fr;
        roughness = 0.70;
        return true;
      }
    } else {
      // Shop front: framed window, dark interior and a striped awning band.
      float sD = sdBox2(vec2(du, yRel - 2.02), vec2(0.98, 0.96));
      float sFrame = smoothstep(0.0, 0.05, sD) * (1.0 - smoothstep(0.15, 0.22, sD));
      if (sD < 0.0) {
        vec3 shop = mix(vec3(0.024, 0.030, 0.038), vec3(0.135, 0.085, 0.042), smoothstep(2.75, 1.25, yRel) * 0.70);
        shop += vec3(0.085, 0.052, 0.022) * smoothstep(0.58, 0.88, vnoise(vec3(lx * 3.1, yRel * 5.2, seed)));
        albedo = shop;
        roughness = 0.17;
        metalness = 0.0;
        return true;
      }
      if (sFrame > 0.35) {
        albedo = mix(vec3(0.14, 0.095, 0.060), vec3(0.28, 0.21, 0.135), fbm(lp * 2.2, 2));
        roughness = 0.62;
        return true;
      }
    }

    // Striped awning band painted over some shopfronts.
    float awnHash = hash12(vec2(seed * 2.7 + 1.1, fi * 6.1 + 3.3));
    float awnMask = step(0.24, awnHash);
    float awnY = smoothstep(3.06, 3.14, yRel) * smoothstep(3.66, 3.56, yRel);
    float awnU = smoothstep(1.34, 1.20, abs(du));
    if (awnMask > 0.5 && awnY * awnU > 0.5) {
      float stripe = step(0.5, fract((lx + 40.0) / 0.30));
      vec3 aCol;
      vec3 bCol;
      if (awnHash < 0.50) { aCol = vec3(0.560, 0.515, 0.405); bCol = vec3(0.330, 0.205, 0.095); }
      else if (awnHash < 0.75) { aCol = vec3(0.515, 0.495, 0.400); bCol = vec3(0.195, 0.265, 0.165); }
      else { aCol = vec3(0.545, 0.490, 0.400); bCol = vec3(0.335, 0.120, 0.095); }
      vec3 ac = mix(aCol, bCol, stripe) * (0.85 + 0.22 * fbm(lp * 2.6, 2));
      float edgeShade = mix(0.66, 1.0, smoothstep(3.10, 3.66, yRel));
      albedo = ac * edgeShade;
      roughness = 0.82;
      return true;
    }
    albedo = gcol;
    roughness = 0.82;
    return true;
  }

  // ---------------- Upper floors: windows, shutters, sills ----------------
  float fy = (yRel - 4.02) / 3.12;
  float floorIdx = floor(fy);
  float f = fract(fy);
  float cu = (lx + halfW) / colW;
  float ccl = clamp(cu, 0.0, 2.999);
  float colIdx = floor(ccl);
  float colC = (colIdx + 0.5) * colW - halfW;
  float du = lx - colC;
  float fyPhys = (f - 0.5) * 3.12;

  // String course at each storey.
  if (abs(fyPhys) > 1.40) {
    vec3 sc = mix(vec3(0.45, 0.41, 0.33), vec3(0.63, 0.57, 0.46), fbm(lp * 2.2, 2));
    albedo = mix(base, sc, 0.55);
    roughness = 0.80;
    return true;
  }

  // Window opening (recessed look painted through the frame and reveal).
  float win = (1.0 - smoothstep(0.53, 0.58, abs(du))) * (1.0 - smoothstep(0.85, 0.90, abs(fyPhys)));
  float frameOuter = (1.0 - smoothstep(0.71, 0.77, abs(du))) * (1.0 - smoothstep(1.02, 1.08, abs(fyPhys)));

  float cellSeed = seed * 2.3 + fi * 11.7 + colIdx * 3.9;
  float winRnd = hash12(vec2(cellSeed, floorIdx * 5.1 + 3.3));
  float shutRnd = hash12(vec2(cellSeed + 4.2, floorIdx * 7.7 + 1.9));
  vec3 trimCol = mix(base * 1.16 + vec3(0.025, 0.022, 0.016), vec3(0.43, 0.38, 0.295), 0.35);
  trimCol *= 0.86 + 0.20 * fbm(lp * 2.4, 2);

  // Sill slab below the window.
  if (abs(du) < 0.74 && fyPhys < -0.88 && fyPhys > -1.04) {
    albedo = trimCol * (0.94 + 0.08 * smoothstep(-1.04, -0.88, fyPhys));
    roughness = 0.72;
    return true;
  }
  if (frameOuter > 0.5 && win < 0.5) {
    albedo = trimCol;
    roughness = 0.76;
    return true;
  }
  if (win > 0.5) {
    // Closed outer shutters or dark glazing with folded open shutters.
    vec3 shCol = envShutterColor(shutRnd) * (0.82 + 0.24 * fbm(lp * 2.6, 2));
    float slats = 0.5 + 0.5 * sin(fyPhys * 76.295);
    if (winRnd < 0.30) {
      vec3 sc = shCol * (0.88 + 0.14 * slats);
      sc *= 1.0 - smoothstep(0.035, 0.0, abs(du)) * 0.45;
      albedo = sc;
      roughness = 0.76;
      return true;
    }
    // Glass: deep interior with hint of curtains and sky-reflection tone.
    vec3 glass = mix(vec3(0.028, 0.038, 0.048), vec3(0.075, 0.082, 0.086), smoothstep(0.35, 0.85, vnoise(vec3(lx * 1.8, fyPhys * 1.2, cellSeed))));
    float curtain = smoothstep(0.25, 0.0, abs(du + 0.34)) + smoothstep(0.25, 0.0, abs(du - 0.34));
    glass = mix(glass, vec3(0.34, 0.31, 0.25), clamp(curtain, 0.0, 1.0) * 0.35 * step(0.5, winRnd));
    float mull = smoothstep(0.035, 0.008, abs(du)) + smoothstep(0.03, 0.008, abs(fyPhys));
    glass = mix(glass, vec3(0.42, 0.39, 0.33), min(mull, 1.0) * 0.75);
    albedo = glass;
    roughness = 0.16;
    return true;
  }
  // Open shutters folded against the wall beside the opening.
  if (winRnd >= 0.30 && shutRnd < 0.72) {
    float sideD = abs(du);
    float openShut = smoothstep(0.58, 0.62, sideD) * (1.0 - smoothstep(0.86, 0.90, sideD))
                   * (1.0 - smoothstep(0.84, 0.88, abs(fyPhys)));
    if (openShut > 0.5 && (shutRnd < 0.42 || du < 0.0)) {
      vec3 shCol2 = envShutterColor(shutRnd) * (0.80 + 0.22 * fbm(lp * 2.6, 2));
      float slats2 = 0.5 + 0.5 * sin(fyPhys * 76.295);
      albedo = shCol2 * (0.88 + 0.14 * slats2);
      roughness = 0.76;
      return true;
    }
  }
  albedo = base;
  roughness = 0.82;
  return true;
}

bool piazzaEnvMaterial(vec3 p, vec3 n, out vec3 albedo, out float roughness, out float metalness) {
  if (cafeMaterial(p, n, albedo, roughness, metalness)) return true;
  if (fountainMaterial(p, n, albedo, roughness, metalness)) return true;
  if (buildingRowMaterial(vec3(p.z, p.y, p.x - 51.0), -105.0, -31.0, 14.0, 11.0, 10.6, n, albedo, roughness, metalness)) return true;
  if (buildingRowMaterial(vec3(p.z, p.y, -51.0 - p.x), -105.0, -31.0, 14.0, 23.0, 10.4, n, albedo, roughness, metalness)) return true;
  if (buildingRowMaterial(vec3(p.x, p.y, -105.0 - p.z), 4.0, 66.0, 14.0, 37.0, 10.3, n, albedo, roughness, metalness)) return true;
  if (buildingRowMaterial(vec3(p.x, p.y, -105.0 - p.z), -66.0, -4.0, 14.0, 41.0, 10.5, n, albedo, roughness, metalness)) return true;
  if (buildingRowMaterial(vec3(p.z, p.y, p.x - 36.0), -27.0, 58.0, 14.0, 53.0, 10.8, n, albedo, roughness, metalness)) return true;
  if (buildingRowMaterial(vec3(p.z, p.y, -36.0 - p.x), -27.0, 58.0, 14.0, 59.0, 10.7, n, albedo, roughness, metalness)) return true;
  if (buildingRowMaterial(vec3(p.x, p.y, p.z - 58.0), -65.0, 65.0, 14.0, 67.0, 10.9, n, albedo, roughness, metalness)) return true;
  if (buildingRowMaterial(vec3(p.x, p.y, -145.0 - p.z), -14.0, 14.0, 12.0, 73.0, 11.0, n, albedo, roughness, metalness)) return true;
  return false;
}

void materialAt(vec3 p, vec3 n, out vec3 albedo, out float roughness, out float metalness, out bool interior) {
  float r = length(p.xz);
  interior = false;
  roughness = 0.74;
  metalness = 0.0;

  // Palazzi, cafés and the obelisk fountain of Piazza della Rotonda.
  {
    vec3 envc;
    float envr;
    float envm;
    if (piazzaEnvMaterial(p, n, envc, envr, envm)) {
      albedo = envc;
      roughness = envr;
      metalness = envm;
      return;
    }
  }

  // The cobbled piazza.
  if (p.y < GROUND_Y + 0.10) {
    const float tile = 0.38;
    const float c = 0.966;
    const float s = 0.259;
    vec2 paved = vec2(c * p.x - s * p.z, s * p.x + c * p.z);
    vec2 cell = floor(paved / tile);
    float h = hash12(cell);
    float wear = hash12(cell + 17.4);
    vec3 stone = mix(vec3(0.125, 0.129, 0.130), vec3(0.245, 0.238, 0.224), h);
    stone = mix(stone, stone * 1.10 + vec3(0.024, 0.020, 0.012), wear * 0.30);
    float jx = smoothstep(0.052, 0.14, fract(paved.x / tile));
    float jz = smoothstep(0.052, 0.14, fract(paved.y / tile));
    float joint = jx * jz;
    stone = mix(stone * 0.46, stone, joint);
    stone *= 0.84 + 0.16 * fbm(p * 1.8, 3);
    stone = mix(stone, vec3(0.25, 0.242, 0.224), smoothstep(0.62, 0.86, fbm(p * 0.42, 4)) * 0.18);
    stone *= 0.91 + 0.13 * fbm(p * 0.22 + 5.0, 3);
    float damp = smoothstep(0.67, 0.83, fbm(p * 0.35 + 8.0, 3));
    stone = mix(stone, stone * 0.70 + vec3(0.012, 0.014, 0.012), damp * 0.24);

    // Pale travertine apron encircling the fountain.
    vec2 fq0 = p.xz - FOUNTAIN_C;
    float fr0 = length(fq0);
    float ringMask = smoothstep(6.05, 6.24, fr0) * (1.0 - smoothstep(7.16, 7.36, fr0));
    if (ringMask > 0.01) {
      float ang = atan(fq0.y, fq0.x);
      float radialJoint = smoothstep(0.43, 0.49, abs(fract(ang / TAU * 28.0) - 0.5));
      float ringJoint = smoothstep(0.42, 0.48, abs(fract((fr0 - 6.05) / 0.44) - 0.5));
      float jointR = max(radialJoint, ringJoint);
      vec3 trav = mix(vec3(0.365, 0.345, 0.290), vec3(0.560, 0.520, 0.430), fbm(p * 1.5, 3));
      trav *= 0.86 + 0.20 * fbm(p * 3.0, 2);
      trav = mix(trav * 0.70, trav, 1.0 - jointR * 0.55);
      stone = mix(stone, trav, ringMask);
    }

    // Slab pavements along the palazzi frontages, with a pale kerb.
    if (p.z > -106.0 && p.z < -30.0 && abs(p.x) < 52.0) {
      float swD = min(51.0 - abs(p.x), p.z + 105.16);
      if (swD < 2.0) {
        float walk = 1.0 - smoothstep(1.36, 1.56, swD);
        if (walk > 0.01) {
          vec2 slab = abs(fract(vec2(p.x, p.z) / vec2(1.24, 0.92)) - 0.5);
          float sj = smoothstep(0.42, 0.49, max(slab.x, slab.y));
          vec3 wp = mix(vec3(0.345, 0.330, 0.292), vec3(0.530, 0.498, 0.425), fbm(p * 1.9, 2));
          wp *= 0.86 + 0.2 * vnoise(p * 3.0);
          wp = mix(wp * 0.74, wp, 1.0 - sj * 0.5);
          stone = mix(stone, wp, walk);
        }
        float curb = smoothstep(1.42, 1.53, swD) * (1.0 - smoothstep(1.58, 1.74, swD));
        stone = mix(stone, vec3(0.475, 0.448, 0.386), curb * 0.55);
      }
    }
    // Fine spray keeps the setts damp around the basin.
    float spray = smoothstep(6.0, 7.6, fr0) * (1.0 - smoothstep(8.0, 11.5, fr0));
    damp = max(damp, spray * 0.55);

    albedo = stone;
    // Foot-polished and slightly damp setts throw a weak, broken highlight.
    float polish = smoothstep(0.40, 0.78, fbm(p * 0.55 + 11.0, 3));
    roughness = mix(0.95, 0.46, max(damp * 0.55, polish * 0.22));
    roughness = mix(roughness, 0.80, ringMask * 0.35);
    return;
  }

  // Marble pavement of the rotunda and porch.
  if (p.y < 0.12 && n.y > 0.45) {
    if (r < R_IN + 0.4) {
      albedo = floorMarble(p);
      interior = true;
      roughness = 0.27;
      return;
    }
    if (p.z < PORCH_BACK && p.z > PORCH_FRONT - 4.7) {
      vec2 cell = floor(vec2(p.x / 1.55, p.z / 1.18));
      float h = hash12(cell);
      albedo = mix(vec3(0.34, 0.30, 0.24), vec3(0.52, 0.45, 0.35), h);
      albedo *= 0.83 + 0.17 * fbm(p * 2.2, 2);
      roughness = 0.55;
      return;
    }
  }

  // Bronze door surround. Only the frame and leaf faces are metal; the
  // plastered wall around the opening stays stone.
  bool inDoorVolume = p.z > -28.5 && p.z < -25.2 && p.y < 8.1 && abs(p.x) < 2.68;
  bool isDoorFrontWall = p.z < -27.95 && n.z < -0.35;
  if (inDoorVolume && !isDoorFrontWall) {
    float leafDepth = smoothstep(-26.9, -26.2, p.z);
    albedo = mix(vec3(0.095, 0.080, 0.055), vec3(0.155, 0.130, 0.086), leafDepth);
    float panelLine = smoothstep(0.025, 0.0, abs(fract((p.y - 0.6) / 1.8) - 0.5));
    albedo *= 1.0 - panelLine * 0.24;
    float patina = fbm(p * 4.0, 3);
    albedo = mix(albedo, vec3(0.10, 0.135, 0.105), smoothstep(0.60, 0.82, patina) * 0.30);
    roughness = 0.48;
    metalness = 0.48;
    return;
  }

  // The porch-pavement, steps, columns and attic.
  if (p.z < -27.0 && p.z > -46.2 && abs(p.x) < 18.8 && p.y < 20.15) {
    vec2 porchCenter;
    if (porchColumnAt(p, porchCenter)) {
      float colAngle = atan(p.z - porchCenter.y, p.x - porchCenter.x);
      if (p.y > 11.35) {
        // The Corinthian capital: pale marble with leaves cut by deep shadows.
        albedo = mix(vec3(0.47, 0.455, 0.42), vec3(0.66, 0.63, 0.565), fbm(p * 3.2, 3));
        float capT = clamp((p.y - (COL_H - 1.515)) / ((COL_H - 0.37) - (COL_H - 1.515)), 0.0, 1.0);
        float relief = acanthusField(colAngle, capT);
        float groove = clamp(1.0 - relief, 0.0, 1.0);
        albedo *= 1.0 - groove * 0.46;
        albedo = mix(albedo, vec3(0.335, 0.285, 0.195), groove * smoothstep(0.10, 0.82, capT) * 0.38);
        float veins = pow(max(0.0, sin(colAngle * 64.0 + capT * 18.0)), 5.0);
        albedo = mix(albedo, albedo * 1.12 + vec3(0.035), veins * 0.18);
        float veining = fbm(vec3(colAngle * 3.2, p.y * 7.5, 4.0), 3);
        albedo = mix(albedo, albedo * 0.82 + vec3(0.035), smoothstep(0.55, 0.78, veining) * 0.25);
        if (p.y > 12.72) {
          // abacus, slightly darker under the entablature
          albedo = mix(vec3(0.48, 0.455, 0.405), vec3(0.66, 0.62, 0.54), fbm(p * 2.5, 3));
          albedo *= 0.94;
        }
        roughness = 0.54;
      } else if (p.y < 0.98) {
        albedo = mix(vec3(0.44, 0.425, 0.39), vec3(0.61, 0.58, 0.51), fbm(p * 3.0, 3));
        albedo *= 0.90 + 0.12 * fbm(p * 5.0, 2);
        roughness = 0.58;
      } else {
        albedo = graniteColor(p);
        float flutePhase = colAngle * 24.0;
        float flute = 0.5 + 0.5 * cos(flutePhase);
        // Each flute is only a few pixels wide near the silhouette; fade the
        // carved profile there instead of letting it break into moire.
        float fluteAA = 1.0 - smoothstep(0.9, 1.8, fwidth(flutePhase));
        albedo *= mix(0.90 + 0.10 * flute, 0.66 + 0.34 * flute, fluteAA);
        albedo = mix(albedo, albedo * 1.16 + vec3(0.045),
                     smoothstep(0.68, 1.0, flute) * 0.28 * fluteAA);
        // Long rain-washed grime following the vertical shafts.
        float streak = smoothstep(0.48, 0.78, fbm(vec3(p.x * 3.5, p.y * 0.22, p.z * 3.5), 4));
        albedo = mix(albedo, albedo * 0.62, streak * 0.22);
        roughness = 0.46;
      }
      return;
    }

    // Entablature: architrave, inscribed frieze and dentiled cornice.
    bool facadeFace = p.z > -42.05 && p.z < -41.30 && p.y > ENT_Y0 - 0.2 && p.y < ENT_Y1 + 0.32 && abs(p.x) < 17.6;
    if (facadeFace) {
      vec3 stone = stoneColor(p);
      if (p.y < 13.68) {
        albedo = stone * 0.92;
        float fascia = smoothstep(0.035, 0.0, abs(p.y - 13.25)) + smoothstep(0.035, 0.0, abs(p.y - 13.52));
        albedo = mix(albedo, stone * 0.68, min(fascia, 1.0) * 0.7);
      } else if (p.y < 14.98) {
        vec2 uv = vec2(1.0 - (p.x + 16.7) / 33.4, (p.y - 13.62) / 1.38);
        vec4 ink = texture(uInscription, uv);
        albedo = mix(stone * 1.08, vec3(0.035, 0.027, 0.018), ink.a * 0.98);
        float friezeEdge = smoothstep(0.05, 0.0, abs(p.y - 14.95));
        albedo *= 1.0 - friezeEdge * 0.15;
      } else {
        float dentil = smoothstep(0.12, 0.24, abs(fract(p.x / 0.46) - 0.5) * 2.0);
        albedo = mix(stone * 0.56, stone * 1.02, dentil * 0.62);
        albedo = mix(albedo, stone * 0.9, smoothstep(0.12, 0.0, abs(p.y - 15.32)) * 0.5);
      }
      roughness = 0.72;
      return;
    }

    // The shadowed coffers under the porch roof, done in material only.
    if (n.y < -0.4 && p.y < ENT_Y0 + 0.4 && p.y > ENT_Y0 - 0.4) {
      vec2 grid = fract(vec2(p.x / 3.15, p.z / 2.95));
      float coffer = smoothstep(0.035, 0.17, min(grid.x, min(1.0 - grid.x, min(grid.y, 1.0 - grid.y))));
      albedo = mix(vec3(0.235, 0.195, 0.145), vec3(0.40, 0.34, 0.255), coffer);
      roughness = 0.8;
      return;
    }

    // Gilded wreath in the pediment.
    if (p.z < -41.35 && p.y > 16.15 && p.y < 19.35) {
      float ringD = abs(length(vec2(p.x, p.y - 17.78)) - 1.30);
      float tubeD = length(vec2(ringD, p.z + 41.66));
      if (tubeD < 0.26) {
        albedo = vec3(0.30, 0.255, 0.13);
        metalness = 0.72;
        roughness = 0.38;
        return;
      }
    }

    // Porch roof is warm terracotta with shallow pantile ribs.
    if (n.y > 0.35 && p.y > ENT_Y1 + 0.22 && p.z > -41.3) {
      float ribs = 0.5 + 0.5 * cos(p.x * 6.4 + p.z * 0.15);
      float courses = smoothstep(0.82, 1.0, fract((p.y + p.z * 0.251) / 1.1));
      albedo = mix(vec3(0.255, 0.135, 0.080), vec3(0.43, 0.255, 0.140), fbm(p * 1.9, 3));
      albedo *= 0.90 + 0.10 * ribs;
      albedo *= 1.0 - courses * 0.10;
      roughness = 0.86;
      return;
    }

    // The tympanum is painted as a shallow, shadowed recess in the solid gable.
    if (p.z < -41.1 && p.y > ENT_Y1 + 0.35) {
      float innerTri = sdTriangle2D(
        vec2(p.x, p.y - (ENT_Y1 + 0.58)),
        vec2(-14.95, 0.0),
        vec2( 14.95, 0.0),
        vec2(0.0, 3.15)
      );
      // The painted tympanum is a frontal plane. The underside of the
      // projecting raking cornice passes through the same screen region but is
      // real stone, so keep downward-facing surfaces out of the dark recess.
      if (innerTri < 0.0 && abs(n.y) < 0.35) {
        albedo = mix(vec3(0.225, 0.195, 0.155), vec3(0.33, 0.28, 0.215), fbm(p * 1.7, 3));
        roughness = 0.84;
      } else {
        albedo = stoneColor(p) * 1.03;
        roughness = 0.6;
      }
      return;
    }

    if (p.y < 0.2) {
      // Treads catch the light; risers and the stylobate face sit in shade.
      albedo = stoneColor(p) * (n.y < 0.4 ? 0.68 : 0.94);
      albedo *= 0.92 + 0.14 * fbm(vec3(p.x * 2.2, p.y * 1.5, p.z * 2.2) + 2.0, 3);
      float riserGrain = smoothstep(0.55, 0.8, fbm(p * 6.0, 3));
      albedo *= 1.0 - riserGrain * 0.10;
      roughness = 0.78;
      return;
    }

    // The two porch statue niches are painted into the flat wall. Their real
    // recess is only a few centimetres deep and previously tore into speckles;
    // a shallow painted arch keeps the detail without the raymarch noise.
    float nicheU = abs(p.x) - 9.25;
    if (abs(nicheU) < 1.55 && p.y > 0.95 && p.y < 6.15) {
      float nicheOpen = min(
        sdBox2(vec2(nicheU, p.y - 3.15), vec2(1.08, 1.80)),
        length(vec2(nicheU, p.y - 4.95)) - 1.08
      );
      float nicheFrame = min(
        sdBox2(vec2(nicheU, p.y - 3.05), vec2(1.32, 1.92)),
        length(vec2(nicheU, p.y - 4.75)) - 1.32
      );
      if (nicheOpen < 0.0) {
        albedo = stoneColor(p) * 0.50;
        roughness = 0.82;
        return;
      }
      if (nicheFrame < 0.0) {
        albedo = stoneColor(p) * 1.06 + vec3(0.015);
        roughness = 0.70;
        return;
      }
    }

    // The vestibule wall is built from large, irregular travertine ashlar.
    if (p.z < -27.55 && p.z > -29.0 && p.y < 12.8 && abs(p.x) < 16.6) {
      float row = floor(p.y / 0.86);
      float u = (p.x + p.z * 0.24) / 1.7 + 0.5 * mod(row, 2.0);
      vec2 blockCoord = vec2(u, p.y / 0.86);
      vec2 block = fract(blockCoord);
      // Fade the joints and per-block tint as the courses compress towards the
      // grazing edge; otherwise the periodic grid turns into dark speckles.
      vec2 blockFootprint = fwidth(blockCoord);
      float blockAA = 1.0 - smoothstep(0.22, 0.55, max(blockFootprint.x, blockFootprint.y));
      float seam = max(smoothstep(0.90, 0.985, block.x), smoothstep(0.92, 0.99, block.y));
      seam *= blockAA;
      float h = mix(0.5, hash12(vec2(floor(u), row)), blockAA);
      vec3 blockStone = stoneColor(p) * (0.91 + 0.11 * h);
      blockStone = mix(blockStone, blockStone * 0.74, seam * 0.45);
      albedo = blockStone;
      roughness = 0.76;
      return;
    }

    albedo = stoneColor(p);
    roughness = 0.68;
    return;
  }

  // Small chapel altars tucked into the six side exedrae.
  float sideAltar = sideAltarMaterial(p);
  if (sideAltar > 0.5) {
    interior = true;
    if (sideAltar > 1.5) {
      albedo = vec3(0.54, 0.37, 0.12);
      metalness = 0.80;
      roughness = 0.24;
    } else {
      albedo = mix(vec3(0.55, 0.51, 0.43), vec3(0.72, 0.66, 0.55), fbm(p * 2.4, 3));
      roughness = 0.36;
    }
    return;
  }

  // The altar is a later, pale marble insertion.
  if (p.z > 15.5 && p.z < 20.2 && abs(p.x) < 4.1 && p.y < 3.9) {
    interior = true;
    bool gold = (abs(p.x) < 0.5 && p.y > 1.35 && p.y < 2.8) ||
                (abs(p.x - 2.3) < 0.12 && p.y > 1.0 && p.y < 1.8) ||
                (abs(p.x + 2.3) < 0.12 && p.y > 1.0 && p.y < 1.8);
    if (gold) {
      albedo = vec3(0.53, 0.35, 0.12);
      metalness = 0.85;
      roughness = 0.24;
    } else {
      albedo = mix(vec3(0.60, 0.56, 0.49), vec3(0.78, 0.72, 0.61), fbm(p * 2.2, 3));
      roughness = 0.34;
    }
    return;
  }

  // The giant pilasters that divide the wall into seven bays.
  if (nearInteriorPilaster(p)) {
    interior = true;
    float warmth = smoothstep(0.4, 11.8, p.y) * (1.0 - smoothstep(12.2, 13.0, p.y));
    albedo = mix(
      mix(vec3(0.51, 0.46, 0.38), vec3(0.63, 0.56, 0.46), fbm(p * 2.1, 3)),
      GIALLO * 0.95,
      warmth * 0.30
    );
    float edge = smoothstep(0.70, 0.86, fbm(vec3(p.xz * 2.8, p.y * 0.4), 3));
    albedo = mix(albedo, albedo * 0.76, edge * 0.3);
    if (p.y < 1.0 || (p.y > 11.0 && p.y < 11.8) || p.y > 20.2) {
      albedo = mix(GIALLO * 0.90, vec3(0.52, 0.41, 0.24), fbm(p * 3.0, 2));
    }
    roughness = 0.38;
    return;
  }

  // Aedicular colonnettes and their pediments: giallo shafts under pale stone.
  if (nearAedicula(p)) {
    interior = true;
    float r = length(p.xz);
    if (p.y < 6.55) {
      albedo = GIALLO * 1.10 + vec3(0.06, 0.035, 0.012);
      float flute = 0.5 + 0.5 * cos(atan(p.z, p.x) * 44.0);
      albedo *= 0.80 + 0.20 * flute;
      albedo = mix(albedo, albedo * 0.68, smoothstep(0.55, 0.78, fbm(p * 3.4, 3)) * 0.4);
      if (p.y > 5.75) albedo = mix(albedo, vec3(0.48, 0.40, 0.27), smoothstep(5.75, 6.4, p.y));
      roughness = 0.35;
    } else {
      albedo = mix(vec3(0.52, 0.46, 0.36), vec3(0.66, 0.58, 0.45), fbm(p * 2.0, 3));
      float gilded = smoothstep(0.14, 0.0, abs(p.y - 6.9)) + smoothstep(0.12, 0.0, abs(p.y - 7.85));
      albedo = mix(albedo, GIALLO * 0.95, min(gilded, 1.0) * 0.55);
      roughness = 0.4;
    }
    return;
  }

  if (insideInterior(p, n)) {
    interior = true;
    if (p.y < 0.16) {
      albedo = floorMarble(p);
      roughness = 0.3;
      return;
    }

    // strong cornice rings
    if ((abs(p.y - 11.86) < 0.38 || abs(p.y - 20.88) < 0.42) && r > R_IN - 0.8) {
      albedo = stoneColor(p) * 1.05;
      roughness = 0.55;
      return;
    }

    // The golden conch of the principal apse.
    float apseAngle = atan(p.x, p.z);
    if (p.y > 5.9 && p.y < 12.2 && r > R_IN + 0.38 && abs(apseAngle) < 0.28) {
      float ribs = 0.5 + 0.5 * cos(apseAngle * 72.0 + sin(p.y * 0.8) * 0.7);
      float motes = hash12(floor(vec2(apseAngle * 110.0, p.y * 22.0)));
      vec3 gold = mix(vec3(0.25, 0.16, 0.055), vec3(0.53, 0.375, 0.145), ribs * 0.48);
      gold = mix(gold, vec3(0.64, 0.48, 0.21), smoothstep(0.86, 0.98, motes) * 0.28);
      gold *= 0.86 + 0.14 * smoothstep(6.0, 11.0, p.y);
      albedo = gold;
      roughness = 0.44;
      metalness = 0.20;
      return;
    }

    if (p.y < 21.5) {
      albedo = wallMarble(p);
      roughness = 0.34;
      return;
    }

    // the coffered shell
    vec3 q = p - DOME_C;
    float theta = acos(clamp(q.y / max(length(q), 0.001), -1.0, 1.0));
    float deep = cofferPanel(p);
    albedo = plasterColor(p);
    albedo *= 0.84 + 0.16 * deep;
    if (deep < 0.35) {
      albedo = mix(albedo, vec3(0.43, 0.39, 0.32), 0.28);
    }
    roughness = 0.67;
    return;
  }

  // Exterior rotunda.
  if (p.y > SPRING + 0.35) {
    albedo = leadColor(p);
    roughness = 0.9;
    metalness = 0.0;
    return;
  }

  // Stone cornices and socle interrupt the brick drum.
  if (p.y < 0.72 || abs(p.y - 12.28) < 0.40 || abs(p.y - 21.16) < 0.50) {
    albedo = stoneColor(p) * 0.96;
    roughness = 0.74;
    return;
  }

  albedo = brickColor(p);
  roughness = 0.9;
}

// -----------------------------------------------------------------------------
// Lighting and marching
// -----------------------------------------------------------------------------

float oculusSunGate(vec3 p) {
  if (uSunDir.y < 0.03) return 0.0;
  float t = (DOME_APEX - p.y) / uSunDir.y;
  if (t < 0.0) return 0.0;
  vec3 aperture = p + uSunDir * t;
  return 1.0 - smoothstep(OCULUS_R * 0.86, OCULUS_R * 1.02, length(aperture.xz));
}

float softShadow(vec3 ro, vec3 rd, float tmin, float tmax, float k) {
  float result = 1.0;
  float t = tmin;
  for (int i = 0; i < 40; i++) {
    vec3 p = ro + rd * t;
    float h = mapShadow(p);
    if (h < 0.0018) return 0.0;
    result = min(result, k * h / max(t, 0.1));
    t += clamp(h * 0.76, 0.020, 1.20);
    if (result < 0.002 || t > tmax) break;
  }
  return clamp(result, 0.0, 1.0);
}

float ambientOcclusion(vec3 p, vec3 n) {
  float occ = 0.0;
  float weight = 1.0;
  for (int i = 1; i <= 4; i++) {
    float h = 0.02 + 0.16 * float(i * i) / 16.0;
    float dist = mapScene(p + n * h);
    occ += (h - dist) * weight;
    weight *= 0.70;
  }
  return clamp(1.0 - 1.65 * occ, 0.0, 1.0);
}

vec3 calcNormal(vec3 p, float t) {
  // Keep the normal sample footprint larger than the ray hit tolerance. At
  // grazing distances this is essential: undersized normal stencils produce
  // the speckled "chewed" edges previously visible on the columns and wall.
  float e = max(0.0028, t * 0.00055);
  vec2 k = vec2(1.0, -1.0);
  vec3 grad =
    k.xyy * mapScene(p + k.xyy * e) +
    k.yyx * mapScene(p + k.yyx * e) +
    k.yxy * mapScene(p + k.yxy * e) +
    k.xxx * mapScene(p + k.xxx * e);
  float len = length(grad);
  return len > 1e-6 ? grad / len : vec3(0.0, 1.0, 0.0);
}

vec3 beamEmission(vec3 ro, vec3 rd, float tmax, float insideCamera) {
  if (insideCamera < 0.5) return vec3(0.0);

  const int samples = 14;
  float travel = min(tmax, 58.0);
  float dt = travel / float(samples);
  vec3 acc = vec3(0.0);
  vec3 beamDir = -normalize(uSunDir);
  vec3 origin = OCULUS_C - vec3(0.0, 0.35, 0.0);

  for (int i = 0; i < samples; i++) {
    float t = (float(i) + 0.45) * dt;
    vec3 p = ro + rd * t;
    if (p.y < -0.1 || p.y > DOME_APEX || length(p.xz) > R_IN - 0.25) continue;

    vec3 w = p - origin;
    float along = dot(w, beamDir);
    if (along < 0.0) continue;
    float dist = length(w - beamDir * along);
    float wid = 1.8 + along * 0.011;
    float core = exp(-(dist * dist) / (2.0 * wid * wid));
    float halo = exp(-(dist * dist) / (2.0 * (wid * 2.9) * (wid * 2.9))) * 0.075;
    float depthFade = exp(-along * 0.038);
    float dust = 0.70 + 0.30 * fbm(p * 3.2, 3);
    acc += (core + halo) * depthFade * dust * dt * 0.018;
  }

  return acc * uSunColor * uSunStrength * smoothstep(0.06, 0.42, uSunDir.y);
}

void traceScene(vec3 ro, vec3 rd, out float tHit, out bool hit) {
  tHit = 0.0;
  hit = false;
  float t = 0.02;
  const float maxDist = 220.0;

  for (int i = 0; i < 220; i++) {
    vec3 p = ro + rd * t;
    float d = mapScene(p);
    float eps = 0.0008 + t * 0.00024;
    if (d < eps) {
      tHit = t;
      hit = true;
      return;
    }
    // Slow down close to a surface so grazing silhouettes and thin cornices
    // are not skipped, while keeping the far field fast.
    float nearSurface = 1.0 - smoothstep(0.03, 0.55, d);
    float advance = mix(0.82, 0.50, nearSurface);
    t += max(d * advance, 0.003);
    if (t > maxDist) break;
  }
  tHit = min(t, maxDist);
}

vec3 shadeSurface(vec3 p, vec3 n, vec3 ro, vec3 rd, float t, float insideCamera) {
  vec3 albedo;
  float roughness;
  float metalness;
  bool interior;
  materialAt(p, n, albedo, roughness, metalness, interior);

  bool waterPlane = !interior && abs(p.y - FOUNTAIN_WATER_Y) < 0.09 &&
                    length(p.xz - FOUNTAIN_C) < FOUNTAIN_INNER_R + 0.05;

  bool exposedRoofPlane = !interior && p.z < -27.6 && p.z > -41.3 &&
                          p.y > ENT_Y1 + 0.22 && n.y > 0.22;
  if (exposedRoofPlane) {
    // Both pitched faces are true planes. Use their analytic normal instead of
    // the SDF gradient (which becomes unstable along the ridge and eaves).
    n = normalize(vec3((p.x >= 0.0 ? 1.0 : -1.0) * 0.251, 0.968, 0.0));
  }

  // Fade the finest paving detail out in the distance, where it would only
  // alias. The near piazza still shows individual worn setts.
  if (!interior && p.y < GROUND_Y + 0.11) {
    float distanceToCamera = length(p - uCameraPos);
    float far = smoothstep(30.0, 90.0, distanceToCamera);
    float broad = fbm(p * 0.075 + 2.0, 3);
    vec3 averagedStone = vec3(0.155, 0.153, 0.147) * (0.78 + 0.34 * broad);
    albedo = mix(albedo, averagedStone, far * 0.58);
  }

  // Shadows must start from the clean geometric normal. Using the bump-mapped
  // normal here makes the bias jitter and produces speckled dappled light.
  vec3 geometricNormal = n;

  // The SDF gradient is noisy where large simple volumes are composed by hard
  // CSG. Snap the shading normals of the big architectural planes and colonnade
  // shafts to their exact analytic normals; ornament still uses the SDF normal.
  if (!interior) {
    vec2 shaftCenter;
    if (p.y > 0.9 && p.y < COL_H - 1.55 && porchColumnAt(p, shaftCenter)) {
      n = normalize(vec3(p.x - shaftCenter.x, 0.0, p.z - shaftCenter.y));
    }

    if (p.y > 0.6 && p.y < SPRING && p.z > -26.0 && abs(length(p.xz) - WALL_OUT) < 0.9) {
      n = normalize(vec3(p.x, 0.0, p.z));
    }

    if (p.z > -28.65 && p.z < -27.75 && abs(p.x) < 15.9 && p.y > 0.6 && p.y < 12.9) {
      n = vec3(0.0, 0.0, -1.0);
    }

    // The frieze, pediment and projecting cornice faces are large frontal
    // planes. Snapping them removes the dark, chewed-looking bands that the
    // SDF gradient produces along the many shallow steps of the entablature.
    if (p.z > -42.15 && p.z < -41.30 && abs(p.x) < 17.75 &&
        p.y > ENT_Y0 - 0.40 && p.y < PED_TOP + 1.0 && n.z < -0.35) {
      n = vec3(0.0, 0.0, -1.0);
    }

    // The flat coffer ceiling under the porch roof.
    if (abs(p.y - ENT_Y0) < 0.08 && p.z > -42.0 && p.z < -27.6 &&
        abs(p.x) < 17.4 && n.y < -0.35) {
      n = vec3(0.0, -1.0, 0.0);
    }
  }

  if (waterPlane) {
    vec2 rq = p.xz - FOUNTAIN_C;
    float rr = length(rq) + 0.0001;
    vec2 wdir = vec2(0.035 * sin(p.x * 9.0 + p.z * 4.0), 0.035 * cos(p.z * 10.0 - p.x * 3.0));
    wdir += (rq / rr) * 0.022 * cos(rr * 14.0);
    n = normalize(vec3(wdir.x, 1.0, wdir.y));
  }

  // Add procedural stone relief. Positions are in metres, so frequencies are
  // chosen from the real grain size of granite, travertine, brick and plaster.
  // Fade the high-frequency normals out with distance to avoid shimmering.
  if (metalness < 0.5 && !waterPlane) {
    float viewDistance = length(p - uCameraPos);
    float bumpFade = interior
      ? 1.0 - smoothstep(26.0, 75.0, viewDistance)
      : 1.0 - smoothstep(14.0, 42.0, viewDistance);

    if (!interior && p.y < GROUND_Y + 0.11) {
      float detailWeight = mix(0.26, 1.0, 1.0 - smoothstep(9.0, 42.0, viewDistance));
      n = normalize(mix(n, pavingNormal(p), detailWeight));
      n = detailNormal(n, p, 46.0, 0.00045 * detailWeight);
    } else if (bumpFade > 0.01) {
      vec2 porchColumnCenter;
      bool graniteShaft = !interior && porchColumnAt(p, porchColumnCenter);
      float bumpFrequency = 18.0;
      float bumpStrength = 0.0015;

      if (graniteShaft) {
        bumpFrequency = 58.0;
        bumpStrength = 0.0016;
      } else if (interior) {
        if (p.y < 0.18) {
          bumpFrequency = 11.0;
          bumpStrength = 0.00065;
        } else if (roughness > 0.52) {
          bumpFrequency = 17.0;
          bumpStrength = 0.00125;
        } else {
          bumpFrequency = 9.0;
          bumpStrength = 0.00085;
        }
      } else if (p.y > SPRING + 0.4) {
        bumpFrequency = 27.0;
        bumpStrength = 0.00105;
      } else if (p.y < 21.2) {
        bumpFrequency = 19.0;
        bumpStrength = 0.0024;
      }

      n = normalize(mix(n, detailNormal(n, p, bumpFrequency, bumpStrength), bumpFade));
    }

    vec2 capitalCenter;
    if (!interior && bumpFade > 0.01 && p.y > 11.4 && p.y < 12.78 && porchColumnAt(p, capitalCenter)) {
      float cAngle = atan(p.z - capitalCenter.y, p.x - capitalCenter.x);
      vec3 tangent = vec3(-sin(cAngle), 0.0, cos(cAngle));
      float capT = clamp((p.y - (COL_H - 1.515)) / ((COL_H - 0.37) - (COL_H - 1.515)), 0.0, 1.0);
      float deltaAngle = 0.035;
      float deltaT = 0.018;
      float h0 = acanthusField(cAngle, capT);
      float hAngle = acanthusField(cAngle + deltaAngle, capT);
      float hHeight = acanthusField(cAngle, capT + deltaT);
      vec3 reliefNormal = normalize(
        n
        - tangent * ((hAngle - h0) / deltaAngle) * 0.060
        - vec3(0.0, 1.0, 0.0) * ((hHeight - h0) / deltaT) * 0.090
      );
      n = normalize(mix(n, reliefNormal,
        smoothstep(11.5, 11.8, p.y) * (1.0 - smoothstep(12.55, 12.72, p.y)) * bumpFade));
    }

    // The shaft is kept as a clean cylinder for a stable distance field; the
    // 24 flutes are represented as a small tangential normal perturbation.
    vec2 fluteCenter;
    if (!interior && bumpFade > 0.01 && p.y > 1.0 && p.y < COL_H - 1.55 &&
        porchColumnAt(p, fluteCenter)) {
      float cAngle = atan(p.z - fluteCenter.y, p.x - fluteCenter.x);
      vec3 tangent = vec3(-sin(cAngle), 0.0, cos(cAngle));
      float fluteRelief = cos(cAngle * 24.0);
      float fluteAA = 1.0 - smoothstep(0.9, 1.8, fwidth(cAngle * 24.0));
      n = normalize(n + tangent * fluteRelief * 0.20 * bumpFade * fluteAA);
    }

    float grain = vnoise(p * 9.0 + vec3(3.0, 0.0, 1.0));
    roughness = clamp(roughness + (grain - 0.5) * 0.16, 0.08, 0.97);

    // Rain-washed grime, lichen and handling patina at the public base.
    if (!interior) {
      float grime = smoothstep(2.8, 0.0, p.y) * fbm(p * 1.9 + 4.0, 3);
      albedo *= 1.0 - grime * 0.13;
      float lichen = smoothstep(0.80, 0.92, fbm(p * 0.75 + 1.5, 4)) * smoothstep(6.0, 0.4, p.y);
      albedo = mix(albedo, vec3(0.21, 0.225, 0.17), lichen * 0.13);
    }
  }

  vec3 V = -rd;
  vec3 L = uSunDir;
  float NdotL = max(dot(n, L), 0.0);
  float NdotV = max(dot(n, V), 0.0);

  // The porch is shaded by its own deep entablature. Tracing that narrow,
  // highly layered shadow volume produced noisy dapple and distracting hard
  // slivers across the frieze. Use a smooth, depth-based shade for the covered
  // order instead, while the floor and the open exterior keep true cast shadows.
  // Roof-facing surfaces are excluded so the tiled roof still catches full sun.
  bool roofFacing = p.y > ENT_Y1 - 0.20 && n.y > 0.30;
  // Do not paint the open side returns of the porch, nor the attic block and
  // rotunda shell that happen to sit inside the same bounding box.
  bool porchSideFace = abs(n.x) > 0.55 && abs(p.x) > 16.3;
  // Keep the smooth shade on the colonnade and the porch back wall only. Above
  // the roof line (attic, dome and drum) the monument keeps real sun.
  bool underPorch = p.y < ENT_Y0 + 0.05;
  bool porchFacade = p.z < -40.9;
  bool coveredFacade = !interior &&
                       p.z < -26.7 && p.z > -42.1 &&
                       abs(p.x) < 17.8 &&
                       p.y > 0.02 && p.y < 26.0 &&
                       (underPorch || porchFacade) &&
                       !porchSideFace &&
                       !roofFacing;

  float shadow = 0.0;
  if (NdotL > 0.001) {
    if (coveredFacade) {
      float depthShade = smoothstep(-41.4, -27.8, p.z);
      shadow = mix(1.0, 0.34, depthShade);
    } else {
      shadow = softShadow(p + geometricNormal * 0.085 + L * 0.020, L, 0.020, 52.0, 5.5);
      if (interior) shadow *= oculusSunGate(p);
      if (exposedRoofPlane) shadow = 1.0;
    }
  }

  // The exterior is lit almost entirely by direct sun and open sky; the SDF
  // occlusion probe is noisy on large flat surfaces, so keep it for interiors
  // only and apply it gently.
  float ao = 1.0;
  if (interior) {
    ao = ambientOcclusion(p, geometricNormal);
    ao = mix(0.62, 1.0, ao);
  }

  // Direct sunlight.
  vec3 sunRadiance = uSunColor * uSunStrength;
  vec3 diffuse = albedo * (1.0 - metalness) * NdotL * shadow * sunRadiance;

  vec3 H = normalize(L + V);
  float NdotH = max(dot(n, H), 0.0);
  float shininess = mix(180.0, 6.0, roughness);
  float specularTerm = pow(NdotH, shininess) * (0.055 + 0.46 * pow(1.0 - NdotV, 5.0));
  vec3 F0 = mix(vec3(0.04), albedo, metalness);
  float specularWeight = max(smoothstep(0.82, 0.26, roughness), step(0.5, metalness));
  vec3 specular = F0 * specularTerm * NdotL * shadow * sunRadiance * 2.5 * specularWeight;

  // Sky and bounced light. The interior receives a much smaller, warmer
  // ambient dose, with the oculus acting as an enormous softbox.
  vec3 skyAmbient = mix(uGroundColor * 0.38, mix(uSkyHorizon, uSkyZenith, 0.52), clamp(n.y * 0.5 + 0.5, 0.0, 1.0));
  float ambStrength = uAmbientStrength * (interior ? 1.04 : 1.0);
  vec3 ambient = albedo * skyAmbient * ao * ambStrength;

  if (!interior) {
    float upF = clamp(n.y * 0.5 + 0.5, 0.0, 1.0);
    ambient += albedo * mix(vec3(0.195, 0.150, 0.105), vec3(0.115, 0.125, 0.150), upF)
             * (0.42 + 0.58 * (1.0 - shadow)) * ao * 0.62;
  }

  if (interior) {
    float upward = clamp(n.y * 0.5 + 0.5, 0.0, 1.0);
    vec3 bounce = mix(vec3(0.26, 0.18, 0.115), vec3(0.12, 0.15, 0.18), upward);
    ambient += albedo * bounce * ao * (0.70 + 0.22 * NdotL);

    // Diffuse sky through the oculus falls mainly on upward-facing surfaces.
    float overhead = clamp(n.y, 0.0, 1.0);
    ambient += albedo * vec3(0.085, 0.105, 0.13) * overhead * ao * 0.42;

    // A broad, unshadowed fill from the open entrance.
    vec3 doorDir = normalize(vec3(0.0, 0.10, -1.0));
    float fromDoor = max(dot(n, doorDir), 0.0);
    ambient += albedo * vec3(0.095, 0.078, 0.060) * fromDoor * ao * 0.30;

    // Chapels and the apse received additional indirect light from the nave.
    float niche = smoothstep(R_IN + 0.08, R_IN + 0.72, length(p.xz)) *
                  smoothstep(12.2, 9.8, p.y);
    ambient += albedo * vec3(0.22, 0.16, 0.10) * niche * ao;
  }

  vec3 color = diffuse + specular + ambient;

  if (waterPlane) {
    vec3 R = reflect(-V, n);
    R.y = abs(R.y) + 0.03;
    R = normalize(R);
    vec3 env = skyColor(R) * vec3(0.88, 0.90, 0.92);
    float fres = 0.04 + 0.96 * pow(1.0 - NdotV, 5.0);
    color = mix(color, env, clamp(fres * 0.85 + 0.10, 0.0, 0.92));
  }

  // A breath of copper-red bounce from the brick drum, exterior only.
  if (!interior) {
    color += albedo * vec3(0.11, 0.055, 0.025) * ao * 0.16;
  }
  // Warm ground bounce keeps shaded palazzi and the piazza legible.
  if (!interior && !waterPlane) {
    color += albedo * vec3(0.105, 0.080, 0.052) * ao * 0.36 * (1.0 - clamp(n.y, 0.0, 1.0) * 0.65);
  }

  // The porch is a deep, open-air shade; bounced light from the piazza keeps
  // its coffers, frieze and back wall legible. Roof-facing planes are excluded
  // because they already receive the full sun.
  if (!interior && p.z < -27.2 && p.z > -46.0 && abs(p.x) < 18.8 && p.y < 20.4) {
    float openSky = max(dot(n, normalize(vec3(0.0, 0.24, -1.0))), 0.0);
    float facingDownOrIn = 1.0 - smoothstep(0.35, 0.75, n.y);
    color += albedo * vec3(0.26, 0.215, 0.17) * ao * facingDownOrIn * (0.62 + 0.74 * openSky);
    // Bounce from the piazza lights the soffits and undersides of the porch.
    if (n.y < -0.1) {
      color += albedo * vec3(0.20, 0.16, 0.115) * ao;
    }
  }

  // Slight environment reflection for bronze and gold. Broad sky reflections
  // on stone and the exterior dome read as accidental highlights.
  if (metalness > 0.55) {
    vec3 R = reflect(-V, n);
    vec3 env = skyColor(R);
    float fresnel = pow(1.0 - NdotV, 4.0);
    color += env * (metalness * 0.32 + fresnel * 0.08) * ao;
  }

  // Atmospheric depth outside only.
  if (!interior) {
    float fog = 1.0 - exp(-pow(t * 0.0052, 2.1));
    vec3 haze = mix(uSkyHorizon, uSkyZenith, 0.15) * 0.85;
    color = mix(color, haze, clamp(fog, 0.0, 0.52));
  }

  // In-scattered sunlight in the rotunda, visible as a dusty shaft.
  vec3 beam = beamEmission(ro, rd, t, insideCamera);
  color += beam * (interior ? 1.0 : 0.35);

  return color;
}

void main() {
  vec2 jitter = uJitter / uResolution;
  vec2 screen = (gl_FragCoord.xy + jitter * 2.0) / uResolution * 2.0 - 1.0;
  screen.x *= uResolution.x / uResolution.y;

  vec3 rd = normalize(uCameraForward + uCameraRight * screen.x * uTanHalfFov + uCameraUp * screen.y * uTanHalfFov);
  vec3 ro = uCameraPos;

  float insideCamera = step(length(ro.xz), R_IN - 0.6) * step(0.5, ro.y) * step(ro.y, DOME_APEX - 0.5);

  float t;
  bool hit;
  traceScene(ro, rd, t, hit);

  vec3 color;
  if (hit) {
    vec3 p = ro + rd * t;
    vec3 n = calcNormal(p, t);
    color = shadeSurface(p, n, ro, rd, t, insideCamera);
  } else {
    color = skyColor(rd);
    color += beamEmission(ro, rd, t, insideCamera);
  }

  // very gentle exposure lift for the interior to preserve the shadow detail
  if (any(isnan(color)) || any(isinf(color))) {
    color = vec3(0.22, 0.20, 0.17);
  }
  fragColor = vec4(clamp(color, 0.0, 120.0), 1.0);
}
`,ki=`#version 300 es
precision highp float;

in vec2 vUv;
out vec4 fragColor;

uniform vec2 uResolution;
uniform vec2 uJitter;
uniform vec3 uCameraPos;
uniform vec3 uCameraRight;
uniform vec3 uCameraUp;
uniform vec3 uCameraForward;
uniform float uTanHalfFov;
uniform vec3 uSunDir;
uniform vec3 uSunColor;
uniform vec3 uSkyZenith;
uniform vec3 uSkyHorizon;
uniform vec3 uGroundColor;
uniform float uSunStrength;
uniform float uAmbientStrength;
uniform sampler2D uInscription;

const float PI = 3.141592653589793;
const float TAU = 6.283185307179586;

// -----------------------------------------------------------------------------
// Parthenon dimensions (metres, after the recorded Attic foot)
// -----------------------------------------------------------------------------
const float GROUND_Y = -1.35;
const float STYLO_Y = 0.0;
const float COL_H = 10.43;
const float COL_R = 0.92;
const float COL_RTOP = 0.72;
const float COL_SPACING = 4.16;
const float COL_XSIDE = 14.56;
const float COL_Z0 = 33.28;

const float ENT_Y = COL_H;
const float ARCH_Y1 = 11.71;
const float FRIEZE_Y1 = 13.03;
const float ENT_TOP = 13.67;
const float PED_TOP = 17.09;
const float PED_H = PED_TOP - ENT_TOP;
const float PED_Z = 35.30;          // tympanum plane / gable end
const float PED_CORNICE_Z = 35.62;  // raking cornice centre

const float STYLO_HX = 15.55;
const float STYLO_HZ = 35.15;
const float ENT_HX = 15.95;
const float ENT_HZ = 34.62;
const float CELLA_HX = 9.75;
const float CELLA_HZ = 29.60;
const float CELLA_TOP = 12.85;

const float TYMPANUM_HALF = 15.90;

const vec3 GOLD = vec3(0.66, 0.47, 0.16);
const vec3 IVORY = vec3(0.78, 0.69, 0.54);
const vec3 BRONZE = vec3(0.085, 0.065, 0.040);
const vec3 PAINT_BLUE = vec3(0.045, 0.105, 0.235);
const vec3 PAINT_RED = vec3(0.235, 0.058, 0.038);

// -----------------------------------------------------------------------------
// Distance helpers
// -----------------------------------------------------------------------------
float hash12(vec2 p) {
  vec3 p3 = fract(vec3(p.xyx) * 0.1031);
  p3 += dot(p3, p3.yzx + 33.33);
  return fract((p3.x + p3.y) * p3.z);
}

float hash13(vec3 p) {
  p = fract(p * 0.1031);
  p += dot(p, p.zyx + 31.32);
  return fract((p.x + p.y) * p.z);
}

float vnoise(vec3 x) {
  vec3 i = floor(x);
  vec3 f = fract(x);
  f = f * f * (3.0 - 2.0 * f);
  float n000 = hash13(i + vec3(0.0, 0.0, 0.0));
  float n100 = hash13(i + vec3(1.0, 0.0, 0.0));
  float n010 = hash13(i + vec3(0.0, 1.0, 0.0));
  float n110 = hash13(i + vec3(1.0, 1.0, 0.0));
  float n001 = hash13(i + vec3(0.0, 0.0, 1.0));
  float n101 = hash13(i + vec3(1.0, 0.0, 1.0));
  float n011 = hash13(i + vec3(0.0, 1.0, 1.0));
  float n111 = hash13(i + vec3(1.0, 1.0, 1.0));
  return mix(
    mix(mix(n000, n100, f.x), mix(n010, n110, f.x), f.y),
    mix(mix(n001, n101, f.x), mix(n011, n111, f.x), f.y),
    f.z
  );
}

float fbm(vec3 p, int octaves) {
  float value = 0.0;
  float amplitude = 0.5;
  for (int i = 0; i < 5; i++) {
    if (i >= octaves) break;
    value += amplitude * vnoise(p);
    p = p * 2.03 + vec3(11.4, 3.1, 7.7);
    amplitude *= 0.5;
  }
  return value;
}

float detailHeight(vec3 p, float frequency) {
  return vnoise(p * frequency);
}

vec3 detailNormal(vec3 n, vec3 p, float frequency, float strength) {
  const float e = 0.018;
  float h0 = detailHeight(p, frequency);
  vec3 gradient = vec3(
    detailHeight(p + vec3(e, 0.0, 0.0), frequency) - h0,
    detailHeight(p + vec3(0.0, e, 0.0), frequency) - h0,
    detailHeight(p + vec3(0.0, 0.0, e), frequency) - h0
  ) / e;
  gradient -= n * dot(gradient, n);
  return normalize(n - gradient * strength);
}

float sdBox(vec3 p, vec3 b) {
  vec3 q = abs(p) - b;
  return length(max(q, 0.0)) + min(max(q.x, max(q.y, q.z)), 0.0);
}

float sdBox2(vec2 p, vec2 b) {
  vec2 q = abs(p) - b;
  return length(max(q, 0.0)) + min(max(q.x, q.y), 0.0);
}

float sdCappedCylinderY(vec3 p, float radius, float y0, float y1) {
  float d = length(p.xz) - radius;
  float dy = max(y0 - p.y, p.y - y1);
  return min(max(d, dy), 0.0) + length(max(vec2(d, dy), 0.0));
}

float sdEllipsoid(vec3 p, vec3 r) {
  float k0 = length(p / r);
  float k1 = length(p / (r * r));
  return k0 * (k0 - 1.0) / max(k1, 0.00001);
}

float sdTorusY(vec3 p, vec2 t) {
  vec2 q = vec2(length(p.xz) - t.x, p.y);
  return length(q) - t.y;
}


float sdGable2D(vec2 p, float halfWidth, float height) {
  // Solid isosceles gable: y = 0 at the base, y = height at the apex.
  float base = -p.y;
  float top = p.y - height;
  float side = abs(p.x) - halfWidth * (1.0 - p.y / max(height, 0.0001));
  return max(max(base, top), side);
}

float sdCappedConeY(vec3 p, float y0, float y1, float r0, float r1) {
  float h = max((y1 - y0) * 0.5, 0.0001);
  float c = (y0 + y1) * 0.5;
  vec2 q = vec2(length(p.xz), p.y - c);
  vec2 k1 = vec2(r1, h);
  vec2 k2 = vec2(r1 - r0, 2.0 * h);
  vec2 ca = vec2(q.x - min(q.x, (q.y < 0.0) ? r0 : r1), abs(q.y) - h);
  vec2 cb = q - k1 + k2 * clamp(dot(k1 - q, k2) / max(dot(k2, k2), 0.0001), 0.0, 1.0);
  float s = (cb.x < 0.0 && ca.y < 0.0) ? -1.0 : 1.0;
  return s * sqrt(min(dot(ca, ca), dot(cb, cb)));
}

float sdFrustumY(vec3 p, float rBottom, float rTop, float y0, float y1) {
  // Exact capped-cone distance. The old horizontal-radius formulation
  // overestimated the distance near the sloped side and caused the marcher to
  // skip thin silhouettes (the same class of bug that cut up the Doric shafts).
  return sdCappedConeY(p, y0, y1, rBottom, rTop);
}

float sdBoxRotZ(vec3 p, vec3 center, vec3 halfSize, float angle) {
  vec3 q = p - center;
  float cs = cos(angle);
  float sn = sin(angle);
  q.xy = vec2(cs * q.x + sn * q.y, -sn * q.x + cs * q.y);
  return sdBox(q, halfSize);
}

float sdCapsule(vec3 p, vec3 a, vec3 b, float radius) {
  vec3 pa = p - a;
  vec3 ba = b - a;
  float h = clamp(dot(pa, ba) / max(dot(ba, ba), 1e-5), 0.0, 1.0);
  return length(pa - ba * h) - radius;
}

float smin(float a, float b, float k) {
  float h = clamp(0.5 + 0.5 * (b - a) / k, 0.0, 1.0);
  return mix(b, a, h) - k * h * (1.0 - h);
}

float sdEllipse2D(vec2 p, vec2 r) {
  float k0 = length(p / r);
  float k1 = length(p / (r * r));
  return k0 * (k0 - 1.0) / max(k1, 0.00001);
}

vec3 rotY(vec3 p, float a) {
  float cs = cos(a);
  float sn = sin(a);
  return vec3(cs * p.x + sn * p.z, p.y, -sn * p.x + cs * p.z);
}

vec3 rotZ(vec3 p, float a) {
  float cs = cos(a);
  float sn = sin(a);
  return vec3(cs * p.x + sn * p.y, -sn * p.x + cs * p.y, p.z);
}

float ringBox(vec3 p, float hx, float hz, float y0, float y1, float thickness) {
  vec3 c = vec3(0.0, (y0 + y1) * 0.5, 0.0);
  vec3 b = vec3(hx, (y1 - y0) * 0.5, hz);
  float outer = sdBox(p - c, b);
  float inner = sdBox(p - c, vec3(max(hx - thickness, 0.1), b.y, max(hz - thickness, 0.1)));
  return max(outer, -inner);
}

// -----------------------------------------------------------------------------
// Doric order
// -----------------------------------------------------------------------------
float sdDoricColumn(vec3 p, vec2 xz, float baseY, float height, float rBase, float rTop) {
  vec3 q = p;
  q.x -= xz.x;
  q.z -= xz.y;
  q.y -= baseY;

  // A conservative bounding cylinder keeps far evaluations cheap. The column
  // and its widest moulding are entirely enclosed by it.
  float bound = sdCappedCylinderY(q, rBase * 1.45, -0.12, height + 0.18);
  if (bound > 0.35) return bound;

  float capBase = height - 0.58;
  float capTop = height - 0.17;

  // Exact truncated-cone distances keep the SDF conservative along the taper.
  float d = sdCappedConeY(q, 0.0, capBase, rBase, rTop);

  // Shallow apophyge at the foot, and the echinus cushion under the abacus.
  d = min(d, sdTorusY(q - vec3(0.0, 0.055, 0.0), vec2(rBase * 0.988, 0.032)));
  d = min(d, sdCappedConeY(q, capBase, capTop, rTop * 0.99, rTop * 1.20));
  d = min(d, sdTorusY(q - vec3(0.0, capBase - 0.055, 0.0), vec2(rTop * 1.02, 0.026)));
  d = min(d, sdBox(q - vec3(0.0, height - 0.075, 0.0),
                   vec3(rTop * 1.08, 0.115, rTop * 1.08)));
  return d;
}

float sdIonicColumn(vec3 p, vec2 xz, float baseY, float height, float radius) {
  vec3 q = p;
  q.x -= xz.x;
  q.z -= xz.y;
  q.y -= baseY;
  float envelope = max(max(-q.y - 0.2, q.y - height - 0.4), length(q.xz) - radius * 2.0);
  if (envelope > 0.25) return envelope;

  float d = sdCappedCylinderY(q, radius, 0.0, height - 0.42);
  d = min(d, sdTorusY(q - vec3(0.0, 0.10, 0.0), vec2(radius * 1.10, 0.04)));
  d = min(d, sdCappedCylinderY(q, radius * 1.10, 0.02, 0.14));
  // Pillow capital and two volutes.
  d = min(d, sdBox(q - vec3(0.0, height - 0.22, 0.0), vec3(radius * 1.42, 0.14, radius * 1.20)));
  for (int s = -1; s <= 1; s += 2) {
    vec3 v = q - vec3(float(s) * radius * 1.16, height - 0.25, 0.0);
    float spiral = length(vec2(length(v.xy) - radius * 0.20, length(v.z) - radius * 0.12)) - 0.035;
    d = min(d, spiral);
  }
  d = min(d, sdBox(q - vec3(0.0, height - 0.07, 0.0), vec3(radius * 1.30, 0.07, radius * 1.10)));
  return d;
}

// 46 exterior columns: 8 east, 8 west, 15 on each flank between the corners.
float exteriorColumns(vec3 p) {
  // Conservative envelope. Never return a large constant just outside a tight
  // box: that breaks the lower-bound property of the field, so a step sized by
  // a distant wall can jump clean over a shaft (the columns then break into
  // drum-like wedges). Outside the envelope, the box distance is a safe bound.
  float env = sdBox(p - vec3(0.0, (COL_H + 0.30) * 0.5, 0.0),
                    vec3(16.0, (COL_H + 0.85) * 0.5, 34.45));
  if (env > 0.4) return env;

  float d = 100.0;
  for (int i = 0; i < 8; i++) {
    float x = (float(i) - 3.5) * COL_SPACING;
    d = min(d, sdDoricColumn(p, vec2(x, -COL_Z0), 0.0, COL_H, COL_R, COL_RTOP));
    d = min(d, sdDoricColumn(p, vec2(x,  COL_Z0), 0.0, COL_H, COL_R, COL_RTOP));
  }
  for (int j = 1; j < 16; j++) {
    float z = -COL_Z0 + float(j) * COL_SPACING;
    d = min(d, sdDoricColumn(p, vec2(-COL_XSIDE, z), 0.0, COL_H, COL_R, COL_RTOP));
    d = min(d, sdDoricColumn(p, vec2( COL_XSIDE, z), 0.0, COL_H, COL_R, COL_RTOP));
  }
  return d;
}

float pronaosColumns(vec3 p) {
  // Two conservative envelopes, one per porch. The old version returned 100
  // outside a tight slab, which could swallow one of these inner columns as
  // well and produce the same cut-shaft artifacts as the peristyle.
  float eastEnv = sdBox(p - vec3(0.0, COL_H * 0.5, -31.4),
                        vec3(8.5, COL_H * 0.5 + 0.45, 1.35));
  float westEnv = sdBox(p - vec3(0.0, COL_H * 0.5,  31.4),
                        vec3(8.5, COL_H * 0.5 + 0.45, 1.35));
  float env = min(eastEnv, westEnv);
  if (env > 0.4) return env;

  float d = 100.0;
  if (eastEnv < 0.4) {
    for (int i = 0; i < 6; i++) {
      float x = (float(i) - 2.5) * 2.94;
      d = min(d, sdDoricColumn(p, vec2(x, -31.4), 0.0, COL_H, 0.73, 0.58));
    }
  }
  if (westEnv < 0.4) {
    for (int i = 0; i < 6; i++) {
      float x = (float(i) - 2.5) * 2.94;
      d = min(d, sdDoricColumn(p, vec2(x, 31.4), 0.0, COL_H, 0.73, 0.58));
    }
  }
  return d;
}

// -----------------------------------------------------------------------------
// Temple platform, steps and ground
// -----------------------------------------------------------------------------
float platform(vec3 p) {
  float d = p.y - GROUND_Y;

  // Wide Acropolis terrace, with a shallow weathered lip.
  float terrace = sdBox(p - vec3(0.0, GROUND_Y - 1.5, 0.0), vec3(48.0, 1.5, 62.0));
  terrace = max(terrace, p.y - GROUND_Y);
  d = min(d, terrace);

  // Three steps to the stylobate.
  d = min(d, sdBox(p - vec3(0.0, -1.125, 0.0), vec3(17.10, 0.225, 36.65)));
  d = min(d, sdBox(p - vec3(0.0, -0.675, 0.0), vec3(16.35, 0.225, 35.90)));
  d = min(d, sdBox(p - vec3(0.0, -0.225, 0.0), vec3(15.55, 0.225, 36.78)));
  d = min(d, sdBox(p - vec3(0.0, -0.045, 0.0), vec3(15.55, 0.045, 36.78)));
  return d;
}

// -----------------------------------------------------------------------------
// Entablature, frieze and cornice
// -----------------------------------------------------------------------------
float entablature(vec3 p) {
  float env = sdBox(p - vec3(0.0, (ENT_Y + ENT_TOP) * 0.5 + 0.1, 0.0),
                    vec3(17.0, (ENT_TOP - ENT_Y) * 0.5 + 0.35, 35.8));
  if (env > 0.4) return env;
  float d = ringBox(p, ENT_HX, ENT_HZ, ENT_Y, ARCH_Y1, 0.82);
  d = min(d, ringBox(p, ENT_HX + 0.03, ENT_HZ + 0.02, ARCH_Y1, FRIEZE_Y1, 0.62));
  d = min(d, ringBox(p, 16.62, 35.22, FRIEZE_Y1, ENT_TOP, 0.95));

  // The horizontal geison under the pediment, and the projecting roof edge.
  d = min(d, sdBox(p - vec3(0.0, ENT_TOP - 0.10, -35.02), vec3(16.62, 0.14, 0.30)));
  d = min(d, sdBox(p - vec3(0.0, ENT_TOP - 0.10,  35.02), vec3(16.62, 0.14, 0.30)));
  return d;
}

// -----------------------------------------------------------------------------
// Cella, doors and interior order
// -----------------------------------------------------------------------------
float cellaShell(vec3 p) {
  float env = sdBox(p - vec3(0.0, (CELLA_TOP + 0.1) * 0.5, 0.0),
                    vec3(CELLA_HX + 0.6, (CELLA_TOP + 0.3) * 0.5, CELLA_HZ + 0.6));
  if (env > 0.4) return env;
  vec3 c = vec3(0.0, CELLA_TOP * 0.5, 0.0);
  vec3 b = vec3(CELLA_HX, CELLA_TOP * 0.5, CELLA_HZ);
  float outer = sdBox(p - c, b);
  float inner = sdBox(p - c, vec3(CELLA_HX - 1.05, CELLA_TOP * 0.5 + 0.1, CELLA_HZ - 1.05));
  float d = max(outer, -inner);

  // The great east door and the smaller west door.
  d = max(d, -sdBox(p - vec3(0.0, 3.65, -CELLA_HZ + 0.10), vec3(2.10, 3.65, 1.55)));
  d = max(d, -sdBox(p - vec3(0.0, 3.35,  CELLA_HZ - 0.10), vec3(1.65, 3.35, 1.55)));

  // Interior cross-wall with its door. Keep this as a continuous box field:
  // gating it to a thin z slab made the distance discontinuous and let rays
  // tunnel through it at different depths, terracing the naos walls.
  float cross = sdBox(p - vec3(0.0, 6.35, 2.2), vec3(8.70, 6.35, 0.32));
  cross = max(cross, -sdBox(p - vec3(0.0, 2.90, 2.2), vec3(1.35, 2.90, 0.8)));
  d = min(d, cross);

  // Marble floor and the coffered ceiling.
  d = min(d, sdBox(p - vec3(0.0, 0.02, 0.0), vec3(8.70, 0.10, 28.55)));
  d = min(d, sdBox(p - vec3(0.0, 12.72, 0.0), vec3(9.55, 0.55, 29.35)));
  return d;
}

float interiorOrder(vec3 p) {
  float env = sdBox(p - vec3(0.0, 5.975, -12.95),
                    vec3(8.4, 5.825, 15.55));
  if (env > 0.4) return env;
  float d = 100.0;
  for (int j = 0; j < 6; j++) {
    float z = -26.0 + float(j) * 4.55;
    d = min(d, sdDoricColumn(p, vec2(-7.05, z), 0.0, 5.05, 0.46, 0.39));
    d = min(d, sdDoricColumn(p, vec2( 7.05, z), 0.0, 5.05, 0.46, 0.39));
  }
  for (int j = 0; j < 6; j++) {
    float z = -26.0 + float(j) * 4.55;
    d = min(d, sdDoricColumn(p, vec2(-7.05, z), 5.56, 5.15, 0.42, 0.36));
    d = min(d, sdDoricColumn(p, vec2( 7.05, z), 5.56, 5.15, 0.42, 0.36));
  }
  d = min(d, sdBox(p - vec3(-7.05, 5.32, -9.5), vec3(0.55, 0.18, 17.8)));
  d = min(d, sdBox(p - vec3( 7.05, 5.32, -9.5), vec3(0.55, 0.18, 17.8)));

  // Four Ionic columns in the western chamber.
  if (p.z > 5.5 && p.z < 24.0) {
    d = min(d, sdIonicColumn(p, vec2(-2.60, 10.8), 0.0, 10.25, 0.34));
    d = min(d, sdIonicColumn(p, vec2( 2.60, 10.8), 0.0, 10.25, 0.34));
    d = min(d, sdIonicColumn(p, vec2(-2.60, 18.2), 0.0, 10.25, 0.34));
    d = min(d, sdIonicColumn(p, vec2( 2.60, 18.2), 0.0, 10.25, 0.34));
  }
  return d;
}

// -----------------------------------------------------------------------------
// Roof and pediments
// -----------------------------------------------------------------------------
float roofAndPediment(vec3 p) {
  float env = sdBox(p - vec3(0.0, (ENT_TOP - 0.45 + PED_TOP + 1.2) * 0.5, 0.0),
                    vec3(18.2, (PED_TOP + 1.2 - ENT_TOP + 0.45) * 0.5, 40.0));
  if (env > 0.5) return env;
  float d = 100.0;

  // One solid gable prism. Its triangular end faces are the tympana, sitting
  // directly above the entablature instead of hanging in front of the roof.
  float tri = sdGable2D(vec2(p.x, p.y - ENT_TOP), 16.60, PED_H);
  d = min(d, max(tri, abs(p.z) - PED_Z));

  // Ridge tile along the apex.
  d = min(d, sdBox(p - vec3(0.0, PED_TOP + 0.035, 0.0),
                   vec3(0.20, 0.14, PED_Z - 0.15)));

  // Horizontal geison at the foot of the tympanum, continuous with the
  // entablature cornice below.
  d = min(d, sdBox(p - vec3(0.0, ENT_TOP + 0.01, -35.45), vec3(16.62, 0.16, 0.30)));
  d = min(d, sdBox(p - vec3(0.0, ENT_TOP + 0.01,  35.45), vec3(16.62, 0.16, 0.30)));

  // Raking cornices follow the gable edge and project only far enough to frame
  // the sculpture. They previously sat 2.8 m proud of the roof.
  float slope = atan(PED_H / 16.60);
  d = min(d, sdBoxRotZ(p, vec3(-8.30, ENT_TOP + PED_H * 0.5 + 0.10, -PED_CORNICE_Z),
                       vec3(9.10, 0.30, 0.45), slope));
  d = min(d, sdBoxRotZ(p, vec3( 8.30, ENT_TOP + PED_H * 0.5 + 0.10, -PED_CORNICE_Z),
                       vec3(9.10, 0.30, 0.45), -slope));
  d = min(d, sdBoxRotZ(p, vec3(-8.30, ENT_TOP + PED_H * 0.5 + 0.10,  PED_CORNICE_Z),
                       vec3(9.10, 0.30, 0.45), slope));
  d = min(d, sdBoxRotZ(p, vec3( 8.30, ENT_TOP + PED_H * 0.5 + 0.10,  PED_CORNICE_Z),
                       vec3(9.10, 0.30, 0.45), -slope));
  return d;
}

// -----------------------------------------------------------------------------
// Sculpture: a reusable draped figure and horses for the pediments
// -----------------------------------------------------------------------------

float sdFigure(vec3 p, vec3 c, float scale, float yaw, float pose, float female) {
  vec3 q = rotY(p - c, yaw) / scale;
  bool reclining = pose > 2.5;
  bool reclineRight = pose > 3.5;
  if (reclining) q = rotZ(q, reclineRight ? -1.18 : 1.18);

  bool seated = pose > 0.5 && pose < 1.5;
  bool striding = pose > 1.5 && pose < 2.5;

  // Bare feet, with a suggestion of sandal straps.
  float d = sdEllipsoid(q - vec3(-0.10, 0.035, -0.035), vec3(0.075, 0.038, 0.115));
  d = smin(d, sdEllipsoid(q - vec3(0.10, 0.035, -0.035), vec3(0.075, 0.038, 0.115)), 0.028);
  d = smin(d, sdBox(q - vec3(-0.10, 0.065, -0.03), vec3(0.080, 0.010, 0.050)), 0.028);
  d = smin(d, sdBox(q - vec3( 0.10, 0.065, -0.03), vec3(0.080, 0.010, 0.050)), 0.028);

  // Heroic male legs. A peplos covers the female legs.
  if (female < 0.5) {
    vec3 hipL = vec3(-0.10, 0.55, 0.00);
    vec3 hipR = vec3( 0.10, 0.55, 0.00);
    vec3 kneeL, kneeR, ankleL, ankleR;
    if (seated) {
      kneeL = vec3(-0.11, 0.50, -0.28); kneeR = vec3(0.11, 0.50, -0.28);
      ankleL = vec3(-0.11, 0.08, -0.30); ankleR = vec3(0.11, 0.08, -0.30);
    } else if (striding) {
      kneeL = vec3(-0.12, 0.29, -0.13); kneeR = vec3(0.12, 0.30, 0.11);
      ankleL = vec3(-0.12, 0.05, -0.22); ankleR = vec3(0.12, 0.05, 0.16);
    } else {
      kneeL = vec3(-0.11, 0.29, -0.015); kneeR = vec3(0.11, 0.29, 0.015);
      ankleL = vec3(-0.10, 0.05, -0.02); ankleR = vec3(0.10, 0.05, 0.02);
    }
    d = smin(d, sdCapsule(q, hipL, kneeL, 0.055), 0.028);
    d = smin(d, sdCapsule(q, hipR, kneeR, 0.055), 0.028);
    d = smin(d, sdCapsule(q, kneeL, ankleL, 0.038), 0.028);
    d = smin(d, sdCapsule(q, kneeR, ankleR, 0.038), 0.028);
    d = smin(d, sdEllipsoid(q - kneeL, vec3(0.052, 0.052, 0.052)), 0.028);
    d = smin(d, sdEllipsoid(q - kneeR, vec3(0.052, 0.052, 0.052)), 0.028);
  } else {
    // Chiton: a flared skirt with soft vertical folds and an overfold.
    d = smin(d, sdFrustumY(q, 0.19, 0.125, 0.07, 0.58), 0.028);
    for (int i = 0; i < 8; i++) {
      float a = float(i) * TAU / 8.0;
      vec3 a0 = vec3(cos(a) * 0.180, 0.075, sin(a) * 0.180);
      vec3 a1 = vec3(cos(a) * 0.122, 0.565, sin(a) * 0.122);
      d = smin(d, sdCapsule(q, a0, a1, 0.010), 0.028);
    }
    d = smin(d, sdFrustumY(q, 0.166, 0.142, 0.46, 0.64), 0.028);
    d = smin(d, sdTorusY(q - vec3(0.0, 0.475, 0.0), vec2(0.162, 0.012)), 0.028);
    d = smin(d, sdTorusY(q - vec3(0.0, 0.575, 0.0), vec2(0.130, 0.013)), 0.028);
  }

  // Pelvis and torso. Male chests are broader and flatter; the female torso is
  // belted high under the overfold.
  d = smin(d, sdEllipsoid(q - vec3(0.0, 0.58, 0.0), vec3(0.130, 0.115, 0.100)), 0.028);
  if (female > 0.5) {
    d = smin(d, sdEllipsoid(q - vec3(0.0, 0.70, 0.0), vec3(0.128, 0.145, 0.095)), 0.028);
    d = smin(d, sdEllipsoid(q - vec3(0.0, 0.825, 0.0), vec3(0.168, 0.140, 0.098)), 0.028);
    d = smin(d, sdEllipsoid(q - vec3(-0.070, 0.835, -0.065), vec3(0.076, 0.066, 0.058)), 0.028);
    d = smin(d, sdEllipsoid(q - vec3( 0.070, 0.835, -0.065), vec3(0.076, 0.066, 0.058)), 0.028);
    // The overfold hangs over the belt.
    d = smin(d, sdEllipsoid(q - vec3(0.0, 0.700, 0.015), vec3(0.160, 0.115, 0.112)), 0.028);
  } else {
    d = smin(d, sdEllipsoid(q - vec3(0.0, 0.71, 0.0), vec3(0.142, 0.170, 0.100)), 0.028);
    d = smin(d, sdEllipsoid(q - vec3(0.0, 0.835, 0.0), vec3(0.185, 0.120, 0.102)), 0.028);
    // A himation over the left shoulder and around the hips.
    d = smin(d, sdEllipsoid(q - vec3(-0.075, 0.655, 0.015), vec3(0.170, 0.180, 0.095)), 0.028);
  }
  d = smin(d, sdEllipsoid(q - vec3(-0.170, 0.905, 0.0), vec3(0.072, 0.060, 0.070)), 0.028);
  d = smin(d, sdEllipsoid(q - vec3( 0.170, 0.905, 0.0), vec3(0.072, 0.060, 0.070)), 0.028);
  d = smin(d, sdCapsule(q, vec3(0.0, 0.925, 0.0), vec3(0.0, 1.015, 0.0), 0.045), 0.028);

  // Head, face and hair.
  d = smin(d, sdEllipsoid(q - vec3(0.0, 1.075, -0.012), vec3(0.076, 0.096, 0.078)), 0.028);
  d = smin(d, sdEllipsoid(q - vec3(0.0, 1.140, 0.022), vec3(0.086, 0.055, 0.078)), 0.028);
  d = smin(d, sdCapsule(q, vec3(0.0, 1.070, -0.078), vec3(0.0, 1.042, -0.105), 0.012), 0.028);
  d = smin(d, sdEllipsoid(q - vec3(0.0, 1.020, -0.075), vec3(0.052, 0.032, 0.040)), 0.028);
  if (seated && female < 0.5) {
    // Zeus's beard and long hair.
    d = smin(d, sdEllipsoid(q - vec3(0.0, 0.995, -0.070), vec3(0.060, 0.065, 0.048)), 0.028);
    d = smin(d, sdEllipsoid(q - vec3(0.0, 1.090, 0.075), vec3(0.085, 0.070, 0.065)), 0.028);
  }
  if (striding && female > 0.5) {
    // Athena's low helmet and crest.
    d = smin(d, sdEllipsoid(q - vec3(0.0, 1.100, 0.015), vec3(0.095, 0.080, 0.090)), 0.028);
    d = smin(d, sdCapsule(q, vec3(0.0, 1.145, 0.035), vec3(0.0, 1.235, 0.115), 0.025), 0.028);
    d = smin(d, sdBox(q - vec3(0.0, 1.125, -0.070), vec3(0.060, 0.050, 0.020)), 0.028);
  }

  // Arms, with readable elbows and hands.
  vec3 shoulderL = vec3(-0.180, 0.885, 0.0);
  vec3 shoulderR = vec3( 0.180, 0.885, 0.0);
  vec3 elbowL, elbowR, handL, handR;
  if (seated) {
    elbowL = vec3(-0.245, 0.740, -0.10); elbowR = vec3(0.245, 0.740, -0.10);
    handL  = vec3(-0.205, 0.610, -0.255); handR  = vec3(0.205, 0.610, -0.255);
  } else if (striding) {
    elbowL = vec3(-0.285, 0.735, 0.055); elbowR = vec3(0.270, 0.780, -0.16);
    handL  = vec3(-0.270, 0.620, 0.120); handR  = vec3(0.235, 0.900, -0.300);
  } else if (reclining) {
    elbowL = vec3(-0.255, 0.760, 0.040); elbowR = vec3(0.250, 0.800, -0.060);
    handL  = vec3(-0.245, 0.660, 0.105); handR  = vec3(0.280, 0.700, -0.150);
  } else {
    elbowL = vec3(-0.245, 0.720, 0.0); elbowR = vec3(0.250, 0.720, -0.08);
    handL  = vec3(-0.235, 0.585, 0.02); handR  = vec3(0.230, 0.600, -0.18);
  }
  d = smin(d, sdCapsule(q, shoulderL, elbowL, 0.048), 0.028);
  d = smin(d, sdCapsule(q, shoulderR, elbowR, 0.048), 0.028);
  d = smin(d, sdCapsule(q, elbowL, handL, 0.037), 0.028);
  d = smin(d, sdCapsule(q, elbowR, handR, 0.037), 0.028);
  d = smin(d, sdEllipsoid(q - handL, vec3(0.045, 0.055, 0.040)), 0.028);
  d = smin(d, sdEllipsoid(q - handR, vec3(0.045, 0.055, 0.040)), 0.028);

  // Seated figures sit on a stone bench; a seated Zeus carries a scepter.
  if (seated) d = min(d, sdBox(q - vec3(0.0, 0.30, 0.075), vec3(0.235, 0.055, 0.195)));
  if (seated && female < 0.5) {
    d = smin(d, sdCapsule(q, vec3(0.285, 0.02, 0.045), vec3(0.175, 1.180, 0.025), 0.012), 0.028);
  }
  return d * scale;
}

float sdHorse(vec3 p, vec3 c, float scale, float yaw, float rearing) {
  vec3 q = rotY(p - c, yaw) / scale;

  float d = sdEllipsoid(q - vec3(0.0, 0.66, 0.0), vec3(0.25, 0.24, 0.46));
  d = smin(d, sdEllipsoid(q - vec3(0.0, 0.68, -0.33), vec3(0.24, 0.22, 0.24)), 0.045);
  d = smin(d, sdEllipsoid(q - vec3(0.0, 0.70, 0.31), vec3(0.23, 0.23, 0.24)), 0.045);
  d = smin(d, sdCapsule(q, vec3(0.0, 0.78, -0.34), vec3(0.0, 1.04, -0.64), 0.135), 0.045);
  d = smin(d, sdEllipsoid(q - vec3(0.0, 1.08, -0.71), vec3(0.105, 0.135, 0.190)), 0.045);
  d = smin(d, sdEllipsoid(q - vec3(0.0, 1.045, -0.865), vec3(0.085, 0.090, 0.120)), 0.045);
  d = smin(d, sdCapsule(q, vec3(-0.055, 1.17, -0.67), vec3(-0.075, 1.255, -0.655), 0.022), 0.045);
  d = smin(d, sdCapsule(q, vec3( 0.055, 1.17, -0.67), vec3( 0.075, 1.255, -0.655), 0.022), 0.045);
  // Mane along the neck.
  d = smin(d, sdCapsule(q, vec3(0.0, 1.11, -0.56), vec3(0.0, 0.84, -0.42), 0.040), 0.045);
  d = smin(d, sdCapsule(q, vec3(0.0, 0.78, 0.55), vec3(0.0, 0.48, 0.78), 0.032), 0.045);

  float lift = rearing > 0.5 ? 1.0 : 0.0;
  // Front legs.
  vec3 fKneeL = vec3(-0.13, 0.36 + lift * 0.22, -0.36 - lift * 0.18);
  vec3 fKneeR = vec3( 0.13, 0.36 + lift * 0.22, -0.36 - lift * 0.18);
  vec3 fHoofL = vec3(-0.13, 0.03 + lift * 0.50, -0.39 - lift * 0.34);
  vec3 fHoofR = vec3( 0.13, 0.03 + lift * 0.50, -0.39 - lift * 0.34);
  d = smin(d, sdCapsule(q, vec3(-0.13, 0.58, -0.32), fKneeL, 0.052), 0.045);
  d = smin(d, sdCapsule(q, vec3( 0.13, 0.58, -0.32), fKneeR, 0.052), 0.045);
  d = smin(d, sdCapsule(q, fKneeL, fHoofL, 0.036), 0.045);
  d = smin(d, sdCapsule(q, fKneeR, fHoofR, 0.036), 0.045);
  // Hind legs, always planted.
  d = smin(d, sdCapsule(q, vec3(-0.14, 0.60, 0.30), vec3(-0.14, 0.34, 0.36), 0.060), 0.045);
  d = smin(d, sdCapsule(q, vec3( 0.14, 0.60, 0.30), vec3( 0.14, 0.34, 0.36), 0.060), 0.045);
  d = smin(d, sdCapsule(q, vec3(-0.14, 0.34, 0.36), vec3(-0.14, 0.03, 0.40), 0.038), 0.045);
  d = smin(d, sdCapsule(q, vec3( 0.14, 0.34, 0.36), vec3( 0.14, 0.03, 0.40), 0.038), 0.045);
  // Hooves.
  d = smin(d, sdBox(q - fHoofL, vec3(0.045, 0.030, 0.060)), 0.045);
  d = smin(d, sdBox(q - fHoofR, vec3(0.045, 0.030, 0.060)), 0.045);
  d = smin(d, sdBox(q - vec3(-0.14, 0.035, 0.40), vec3(0.045, 0.030, 0.060)), 0.045);
  d = smin(d, sdBox(q - vec3( 0.14, 0.035, 0.40), vec3(0.045, 0.030, 0.060)), 0.045);
  return d * scale;
}

float pedimentSculpture(vec3 p) {
  // Conservative envelopes for the two tympana. The sculpture group protrudes
  // from the painted face, so a hard "return 100" at the slab boundary used to
  // punch faceted holes along the pediment edge.
  float eastEnv = sdBox(p - vec3(0.0, (ENT_TOP + PED_TOP) * 0.5 + 0.15, -35.60),
                        vec3(15.9, (PED_TOP - ENT_TOP) * 0.5 + 0.75, 1.35));
  float westEnv = sdBox(p - vec3(0.0, (ENT_TOP + PED_TOP) * 0.5 + 0.15,  35.60),
                        vec3(15.9, (PED_TOP - ENT_TOP) * 0.5 + 0.75, 1.35));
  float env = min(eastEnv, westEnv);
  if (env > 0.4) return env;

  bool east = p.z < 0.0;

  float d = 100.0;
  if (east) {
    // Birth of Athena. Zeus enthroned at the centre, Athena springing forward,
    // flanked by seated and standing deities, with reclining figures and the
    // horses of Helios and Selene compressed into the corners.
    d = min(d, sdFigure(p, vec3(-2.25, 13.78, -35.58), 2.70, 0.16, 1.0, 0.0));
    d = min(d, sdFigure(p, vec3( 1.80, 13.78, -35.58), 2.82, -0.20, 2.0, 1.0));
    d = min(d, sdFigure(p, vec3(-6.15, 13.78, -35.54), 2.02, 0.38, 1.0, 1.0));
    d = min(d, sdFigure(p, vec3( 5.75, 13.78, -35.54), 2.00, -0.42, 2.0, 0.0));
    d = min(d, sdFigure(p, vec3(-9.35, 13.77, -35.50), 1.55, 0.50, 3.0, 1.0));
    d = min(d, sdFigure(p, vec3( 9.10, 13.77, -35.50), 1.50, -0.55, 4.0, 0.0));
    d = min(d, sdFigure(p, vec3(-12.20, 13.76, -35.48), 1.12, 0.62, 3.0, 0.0));
    d = min(d, sdFigure(p, vec3( 12.00, 13.76, -35.48), 1.08, -0.65, 4.0, 1.0));
    d = min(d, sdHorse(p, vec3(-14.10, 13.76, -35.46), 0.72, 0.95, 0.0));
    d = min(d, sdHorse(p, vec3( 14.00, 13.76, -35.46), 0.70, -0.95, 0.0));
  } else {
    // The contest of Athena and Poseidon, with rearing horses and the river
    // gods reclining in the corners.
    d = min(d, sdFigure(p, vec3(-1.85, 13.78, 35.58), 2.68, PI - 0.20, 2.0, 1.0));
    d = min(d, sdFigure(p, vec3( 1.85, 13.78, 35.58), 2.68, PI + 0.20, 2.0, 0.0));
    d = min(d, sdHorse(p, vec3(-6.80, 13.78, 35.52), 1.55, 0.35, 1.0));
    d = min(d, sdHorse(p, vec3( 6.90, 13.78, 35.52), 1.55, -0.35, 1.0));
    d = min(d, sdFigure(p, vec3(-9.70, 13.77, 35.49), 1.55, PI + 0.45, 4.0, 1.0));
    d = min(d, sdFigure(p, vec3( 9.60, 13.77, 35.49), 1.50, PI - 0.45, 3.0, 0.0));
    d = min(d, sdFigure(p, vec3(-12.60, 13.76, 35.47), 1.05, PI + 0.60, 3.0, 0.0));
    d = min(d, sdFigure(p, vec3(12.40, 13.76, 35.47), 1.02, PI - 0.60, 4.0, 1.0));
  }

  // Carve the group to the raking line of the tympanum. Otherwise tall heads
  // and helmets pierce the cornice and read as detached white specks above the
  // roof. The factor is cos(rake angle), so the cut remains a conservative
  // distance field rather than a bare vertical clip.
  float rakeY = ENT_TOP + PED_H * (1.0 - abs(p.x) / 16.6);
  d = max(d, (p.y - rakeY) * 0.979);
  return d;
}

float metopeSculpture(vec3 p) {
  float eastEnv = sdBox(p - vec3(0.0, 12.37, -34.98), vec3(15.2, 0.80, 0.62));
  float westEnv = sdBox(p - vec3(0.0, 12.37,  34.98), vec3(15.2, 0.80, 0.62));
  float env = min(eastEnv, westEnv);
  if (env > 0.35) return env;

  bool east = p.z < 0.0;
  bool west = !east;

  float side = east ? 1.0 : 2.0;
  float cell = (p.x + COL_XSIDE) / (COL_SPACING * 0.5);
  float k = floor(cell);
  float center = -COL_XSIDE + (k + 0.5) * (COL_SPACING * 0.5);

  // Conservative per-panel envelope: a hard cut at the metope edge let the
  // marcher step over the protruding warrior and hit the flat frieze behind.
  float panelEnv = sdBox(p - vec3(center, 12.37, east ? -34.95 : 34.95),
                         vec3(0.70, 0.75, 0.62));
  if (panelEnv > 0.28) return panelEnv;

  float h = hash12(vec2(k, side));
  float female = west ? 1.0 : step(0.45, h);
  float yaw = east ? -0.10 + 0.20 * h : PI + 0.10 - 0.20 * h;
  float z = east ? -34.92 : 34.92;
  float d = sdFigure(p, vec3(center, 11.77, z), 0.92, yaw, 2.0, female);
  // A round shield and spear give the battle metopes their martial silhouette.
  vec3 shieldCenter = vec3(center - 0.24, 12.12, z - 0.10);
  d = min(d, sdEllipsoid(p - shieldCenter, vec3(0.22, 0.24, 0.035)));
  d = min(d, sdCapsule(p, vec3(center + 0.30, 11.78, z - 0.04), vec3(center + 0.24, 12.94, z - 0.04), 0.012));
  return d;
}

float acroteria(vec3 p) {
  float env = min(
    sdBox(p - vec3(0.0, PED_TOP + 0.62, -PED_CORNICE_Z), vec3(0.62, 1.25, 0.55)),
    sdBox(p - vec3(0.0, PED_TOP + 0.62,  PED_CORNICE_Z), vec3(0.62, 1.25, 0.55)));
  if (env > 0.3) return env;
  float d = 100.0;
  // Gilded anthemion at the apex and the lower corners.
  for (int end = -1; end <= 1; end += 2) {
    float ze = float(end) * PED_CORNICE_Z;
    if (abs(p.z - ze) < 1.0) {
      d = min(d, sdEllipsoid(p - vec3(0.0, PED_TOP + 0.55, ze), vec3(0.20, 0.52, 0.16)));
      d = min(d, sdEllipsoid(p - vec3(0.0, PED_TOP + 0.95, ze), vec3(0.12, 0.28, 0.10)));
      d = min(d, sdEllipsoid(p - vec3(-0.35, PED_TOP + 0.48, ze), vec3(0.24, 0.16, 0.10)));
      d = min(d, sdEllipsoid(p - vec3( 0.35, PED_TOP + 0.48, ze), vec3(0.24, 0.16, 0.10)));
    }
  }
  return d;
}

// -----------------------------------------------------------------------------
// Athena Parthenos
// -----------------------------------------------------------------------------
float sdTorusXY(vec3 p, vec2 t) {
  vec2 q = vec2(length(p.xy) - t.x, p.z);
  return length(q) - t.y;
}

float athenaParthenos(vec3 p) {
  float env = sdBox(p - vec3(0.0, 5.85, -23.1), vec3(2.9, 5.95, 2.8));
  if (env > 0.4) return env;
  vec3 q = p - vec3(0.0, 0.0, -23.15);
  float d = 100.0;

  // Gilded base with a marble step and the dark reflecting basin in front.
  d = smin(d, sdCappedCylinderY(q, 2.16, 0.00, 0.42), 0.055);
  d = smin(d, sdCappedCylinderY(q, 2.28, 0.38, 0.54), 0.055);
  d = smin(d, sdTorusY(q - vec3(0.0, 0.52, 0.0), vec2(2.22, 0.055)), 0.055);
  d = smin(d, sdCappedCylinderY(q - vec3(0.0, 0.0, -1.55), 1.75, 0.0, 0.035), 0.055);

  // Bare feet on the plinth.
  d = smin(d, sdEllipsoid(q - vec3(-0.38, 0.62, -0.30), vec3(0.29, 0.14, 0.50)), 0.055);
  d = smin(d, sdEllipsoid(q - vec3( 0.38, 0.62, -0.24), vec3(0.29, 0.14, 0.50)), 0.055);
  d = smin(d, sdBox(q - vec3(-0.38, 0.70, -0.42), vec3(0.30, 0.025, 0.10)), 0.055);
  d = smin(d, sdBox(q - vec3( 0.38, 0.70, -0.36), vec3(0.30, 0.025, 0.10)), 0.055);

  // Long peplos with vertical folds and a high overfold at the waist.
  d = smin(d, sdFrustumY(q, 1.02, 0.73, 0.66, 5.75), 0.055);
  for (int i = 0; i < 14; i++) {
    float a = float(i) * TAU / 14.0;
    vec3 a0 = vec3(cos(a) * 1.01, 0.72, sin(a) * 1.01);
    vec3 a1 = vec3(cos(a) * 0.735, 5.65, sin(a) * 0.735);
    d = smin(d, sdCapsule(q, a0, a1, 0.035), 0.055);
  }
  d = smin(d, sdFrustumY(q, 0.84, 0.72, 5.05, 6.16), 0.055);
  d = smin(d, sdTorusY(q - vec3(0.0, 5.06, 0.0), vec2(0.825, 0.040)), 0.055);
  d = smin(d, sdTorusY(q - vec3(0.0, 6.13, 0.0), vec2(0.725, 0.045)), 0.055);

  // Torso and shoulders. The overfold and belt keep the figure close to the
  // Pheidian, column-like silhouette.
  d = smin(d, sdEllipsoid(q - vec3(0.0, 6.55, 0.0), vec3(0.70, 0.76, 0.42)), 0.055);
  d = smin(d, sdEllipsoid(q - vec3(0.0, 7.45, 0.0), vec3(0.80, 0.72, 0.44)), 0.055);
  d = smin(d, sdEllipsoid(q - vec3(-0.32, 7.45, -0.30), vec3(0.32, 0.28, 0.20)), 0.055);
  d = smin(d, sdEllipsoid(q - vec3( 0.32, 7.45, -0.30), vec3(0.32, 0.28, 0.20)), 0.055);
  d = smin(d, sdEllipsoid(q - vec3(-0.76, 7.92, 0.0), vec3(0.22, 0.17, 0.20)), 0.055);
  d = smin(d, sdEllipsoid(q - vec3( 0.76, 7.92, 0.0), vec3(0.22, 0.17, 0.20)), 0.055);
  d = smin(d, sdCappedCylinderY(q - vec3(0.0, 8.15, 0.0), 0.23, 8.0, 8.60), 0.055);

  // The aegis, a rounded gilded mantle over the chest with the gorgoneion.
  d = smin(d, sdEllipsoid(q - vec3(0.0, 7.62, -0.38), vec3(0.88, 0.82, 0.16)), 0.055);
  d = smin(d, sdEllipsoid(q - vec3(0.0, 7.56, -0.53), vec3(0.23, 0.23, 0.06)), 0.055);
  d = smin(d, sdTorusXY(q - vec3(0.0, 7.56, -0.54), vec2(0.23, 0.025)), 0.055);
  for (int i = 0; i < 6; i++) {
    float a = float(i) * TAU / 6.0;
    d = min(d, sdCapsule(q, vec3(cos(a) * 0.82, 7.0 + sin(a) * 0.55, -0.42),
                         vec3(cos(a) * 0.92, 6.82 + sin(a) * 0.62, -0.40), 0.018));
  }

  // Head, face and hair.
  d = smin(d, sdEllipsoid(q - vec3(0.0, 8.95, -0.02), vec3(0.42, 0.50, 0.40)), 0.055);
  d = smin(d, sdEllipsoid(q - vec3(0.0, 9.02, 0.10), vec3(0.47, 0.48, 0.38)), 0.055);
  d = smin(d, sdCapsule(q, vec3(0.0, 8.92, -0.36), vec3(0.0, 8.83, -0.48), 0.045), 0.055);
  d = smin(d, sdEllipsoid(q - vec3(0.0, 8.72, -0.35), vec3(0.22, 0.14, 0.16)), 0.055);
  d = smin(d, sdCapsule(q, vec3(-0.20, 8.98, -0.32), vec3(-0.20, 8.95, -0.38), 0.035), 0.055);
  d = smin(d, sdCapsule(q, vec3( 0.20, 8.98, -0.32), vec3( 0.20, 8.95, -0.38), 0.035), 0.055);

  // Attic helmet: dome, cheek guards, tall crest, sphinx and side griffins.
  d = smin(d, sdEllipsoid(q - vec3(0.0, 9.31, 0.02), vec3(0.55, 0.36, 0.49)), 0.055);
  // Brow band and cheek guards, leaving the ivory face exposed.
  d = smin(d, sdBox(q - vec3(0.0, 9.22, -0.35), vec3(0.42, 0.075, 0.075)), 0.055);
  d = smin(d, sdBox(q - vec3(-0.46, 8.92, -0.12), vec3(0.09, 0.26, 0.30)), 0.055);
  d = smin(d, sdBox(q - vec3( 0.46, 8.92, -0.12), vec3(0.09, 0.26, 0.30)), 0.055);
  d = smin(d, sdEllipsoid(q - vec3(0.0, 9.58, 0.10), vec3(0.10, 0.60, 0.34)), 0.055);
  d = smin(d, sdCapsule(q, vec3(0.0, 9.55, -0.10), vec3(0.0, 9.32, 0.40), 0.075), 0.055);
  // Tall front-to-back crest and a fan at the crown.
  d = smin(d, sdCapsule(q, vec3(0.0, 9.40, -0.38), vec3(0.0, 10.14, 0.20), 0.090), 0.055);
  d = smin(d, sdEllipsoid(q - vec3(0.0, 10.08, 0.04), vec3(0.11, 0.48, 0.34)), 0.055);
  // Simple facial planes: nose, lips and brow.
  d = smin(d, sdCapsule(q, vec3(0.0, 9.00, -0.36), vec3(0.0, 8.88, -0.43), 0.032), 0.055);
  d = smin(d, sdEllipsoid(q - vec3(0.0, 8.83, -0.37), vec3(0.11, 0.035, 0.045)), 0.055);
  d = smin(d, sdCapsule(q, vec3(-0.18, 9.03, -0.33), vec3(-0.05, 9.03, -0.37), 0.022), 0.055);
  d = smin(d, sdCapsule(q, vec3( 0.18, 9.03, -0.33), vec3( 0.05, 9.03, -0.37), 0.022), 0.055);
  // Sphinx at the crest.
  vec3 sph = q - vec3(0.0, 10.05, 0.02);
  d = smin(d, sdEllipsoid(sph, vec3(0.18, 0.22, 0.30)), 0.055);
  d = smin(d, sdEllipsoid(sph - vec3(0.0, 0.18, -0.20), vec3(0.10, 0.11, 0.10)), 0.055);
  d = smin(d, sdEllipsoid(sph - vec3(-0.13, 0.10, 0.04), vec3(0.20, 0.07, 0.05)), 0.055);
  d = smin(d, sdEllipsoid(sph - vec3( 0.13, 0.10, 0.04), vec3(0.20, 0.07, 0.05)), 0.055);
  // Griffin heads on the bowl of the helmet.
  d = smin(d, sdEllipsoid(q - vec3(-0.48, 9.22, -0.12), vec3(0.13, 0.17, 0.20)), 0.055);
  d = smin(d, sdEllipsoid(q - vec3( 0.48, 9.22, -0.12), vec3(0.13, 0.17, 0.20)), 0.055);

  // Right arm extended, holding Nike. Left arm lowered with the spear.
  d = smin(d, sdCapsule(q, vec3(0.73, 7.92, 0.0), vec3(1.18, 7.62, -0.34), 0.18), 0.055);
  d = smin(d, sdCapsule(q, vec3(1.18, 7.62, -0.34), vec3(1.36, 8.02, -0.78), 0.135), 0.055);
  d = smin(d, sdCapsule(q, vec3(-0.73, 7.92, 0.0), vec3(-1.14, 6.72, -0.10), 0.18), 0.055);
  d = smin(d, sdCapsule(q, vec3(-1.14, 6.72, -0.10), vec3(-1.30, 5.82, -0.22), 0.13), 0.055);
  d = smin(d, sdEllipsoid(q - vec3(1.40, 8.10, -0.86), vec3(0.13, 0.16, 0.12)), 0.055);
  d = smin(d, sdEllipsoid(q - vec3(-1.34, 5.72, -0.24), vec3(0.12, 0.16, 0.12)), 0.055);

  // Nike in the right hand: a small winged victory in a chiton.
  d = smin(d, sdFrustumY(q - vec3(1.42, 8.0, -1.02), 0.18, 0.10, 0.0, 0.55), 0.055);
  d = smin(d, sdEllipsoid(q - vec3(1.42, 8.50, -1.07), vec3(0.17, 0.19, 0.14)), 0.055);
  d = smin(d, sdEllipsoid(q - vec3(1.42, 8.78, -1.10), vec3(0.09, 0.10, 0.09)), 0.055);
  d = smin(d, sdEllipsoid(q - vec3(1.24, 8.66, -1.02), vec3(0.16, 0.34, 0.05)), 0.055);
  d = smin(d, sdEllipsoid(q - vec3(1.60, 8.66, -1.02), vec3(0.16, 0.34, 0.05)), 0.055);

  // The great shield at her left, with a raised rim and central boss.
  vec3 sc = q - vec3(-1.38, 2.72, -0.12);
  d = smin(d, sdEllipsoid(sc, vec3(1.34, 1.44, 0.13)), 0.055);
  d = smin(d, sdTorusXY(sc, vec2(1.34, 0.075)), 0.055);
  d = smin(d, sdEllipsoid(sc - vec3(0.0, 0.0, -0.10), vec3(0.25, 0.27, 0.08)), 0.055);
  // Painted/relief rings of the Amazonomachy.
  d = smin(d, sdTorusXY(sc, vec2(0.82, 0.025)), 0.055);
  d = smin(d, sdTorusXY(sc, vec2(0.46, 0.020)), 0.055);

  // Spear and serpents.
  d = smin(d, sdCapsule(q, vec3(-1.62, 0.66, -0.18), vec3(-1.58, 10.25, -0.18), 0.026), 0.055);
  d = smin(d, sdEllipsoid(q - vec3(-1.58, 10.40, -0.18), vec3(0.055, 0.25, 0.055)), 0.055);
  d = smin(d, sdTorusY(q - vec3(-1.55, 1.25, 0.10), vec2(0.62, 0.065)), 0.055);
  d = smin(d, sdTorusY(q - vec3(-1.55, 1.25, 0.10), vec2(0.42, 0.055)), 0.055);
  d = smin(d, sdEllipsoid(q - vec3(-0.92, 1.30, 0.10), vec3(0.12, 0.16, 0.12)), 0.055);
  return d;
}

// -----------------------------------------------------------------------------
// Scene composition
// -----------------------------------------------------------------------------
// -----------------------------------------------------------------------------
// Acropolis plateau, cliffs, monuments and Athens below
// -----------------------------------------------------------------------------
const float CITY_Y = -72.0;
const float CITY_CELL = 14.0;

vec2 cityRot(vec2 p) {
  return vec2(0.9778 * p.x - 0.2096 * p.y, 0.2096 * p.x + 0.9778 * p.y);
}
vec2 cityUnrot(vec2 p) {
  return vec2(0.9778 * p.x + 0.2096 * p.y, -0.2096 * p.x + 0.9778 * p.y);
}
float acropolisOutline(vec2 xz) {
  return sdBox2(xz - vec2(0.0, 8.0), vec2(52.0, 72.0)) - 28.0;
}
float acropolisWiden(float drop) {
  return drop * 0.58;
}
float acropolisSDF(vec3 p) {
  float drop = max(GROUND_Y - p.y, 0.0);
  return max(acropolisOutline(p.xz) - acropolisWiden(drop), p.y - GROUND_Y) * 0.72;
}
float cityCell(vec2 cell, out vec2 ctr, out vec2 hsz, out float h) {
  ctr = (cell + 0.5) * CITY_CELL + (vec2(hash12(cell + 2.3), hash12(cell + 8.7)) - 0.5) * 3.2;
  hsz = vec2(mix(3.8, 5.5, hash12(cell + 5.3)), mix(3.4, 5.0, hash12(cell + 9.1)));
  h = mix(5.5, 12.0, hash12(cell + 12.7));
  if (acropolisOutline(cityUnrot(ctr)) < 14.0 + max(hsz.x, hsz.y)) return 0.0;
  return step(hash12(cell + 17.3), 0.93);
}
float citySDF(vec3 p) {
  if (p.y > CITY_Y + 11.0) return p.y - CITY_Y - 11.0 + 0.8;
  vec2 c = cityRot(p.xz) / CITY_CELL;
  vec2 cell = floor(c);
  vec2 f = fract(c);
  float d = min(min(f.x, 1.0 - f.x), min(f.y, 1.0 - f.y)) * CITY_CELL;
  vec2 ctr; vec2 hsz; float h;
  if (cityCell(cell, ctr, hsz, h) > 0.5) {
    vec3 q = vec3((c.x - cell.x) * CITY_CELL - (ctr.x - (cell.x + 0.5) * CITY_CELL), p.y - CITY_Y,
                  (c.y - cell.y) * CITY_CELL - (ctr.y - (cell.y + 0.5) * CITY_CELL));
    d = min(d, sdBox(q - vec3(0.0, h * 0.5, 0.0), vec3(hsz.x, h * 0.5, hsz.y)));
  }
  return min(d * 0.82, 9.0);
}
float landscapeSDF(vec3 p) {
  return min(acropolisSDF(p), min((p.y - CITY_Y) * 0.86, citySDF(p)));
}

float sdPlainColumn(vec3 p, vec2 xz, float bY, float h, float r0, float r1) {
  vec3 q = p - vec3(xz.x, bY, xz.y);
  float env = max(max(-q.y - 0.2, q.y - h - 0.2), length(q.xz) - r0 * 1.7);
  if (env > 0.4) return env;
  float d = sdCappedConeY(q, 0.0, h - 0.30, r0, r1 * 0.92);
  d = min(d, sdBox(q - vec3(0.0, h - 0.14, 0.0), vec3(r1 * 1.25, 0.15, r1 * 1.25)));
  return min(d, sdCappedCylinderY(q, r0 * 1.14, 0.0, 0.13));
}
const int N_OLIVES = 6;
const vec4 OLIVES[6] = vec4[6](
  vec4(-58.0, 6.0, 1.05, 0.3), vec4(-60.0, 34.0, 0.95, 2.4),
  vec4(-22.0, 52.0, 0.92, 2.9), vec4(52.0, 42.0, 1.00, 1.2),
  vec4(62.0, 16.0, 1.12, 3.3), vec4(56.0, -36.0, 0.94, 5.0)
);
float oliveSDF(vec3 p) {
  float ob = max(max(abs(p.x - 3.0) - 68.0, abs(p.z - 8.0) - 48.0),
                 max((GROUND_Y - 0.3) - p.y, p.y - (GROUND_Y + 8.0)));
  if (ob > 1.0) return ob * 0.82;
  float best = 1e5; vec4 o = OLIVES[0];
  for (int i = 0; i < N_OLIVES; i++) {
    vec2 dd = p.xz - OLIVES[i].xy;
    float d2 = dot(dd, dd) / (OLIVES[i].z * OLIVES[i].z);
    if (d2 < best) { best = d2; o = OLIVES[i]; }
  }
  vec2 dxz = p.xz - o.xy; float sc = o.z;
  float bound = max(length(dxz) - 5.2 * sc, max((GROUND_Y - 0.2) - p.y, p.y - (GROUND_Y + 7.4 * sc)));
  if (bound > 1.2) return bound * 0.82;
  vec3 q = vec3(dxz.x, p.y - GROUND_Y, dxz.y) / sc;
  float tr = sdCapsule(q, vec3(0.0, -0.05, 0.0), vec3(0.28, 1.05, 0.1), 0.36);
  tr = min(tr, sdCapsule(q, vec3(0.28, 1.05, 0.1), vec3(-0.14, 2.15, 0.26), 0.26));
  tr = min(tr, sdCapsule(q, vec3(-0.14, 2.15, 0.26), vec3(0.16, 2.8, -0.06), 0.20));
  tr = min(tr, min(sdCapsule(q, vec3(0.08, 1.8, 0.12), vec3(-0.95, 2.5, 0.42), 0.12),
                  sdCapsule(q, vec3(0.08, 1.85, 0.12), vec3(0.95, 2.45, -0.48), 0.12)));
  float can = sdEllipsoid(q - vec3(0.10, 3.85, 0.0), vec3(2.05, 1.25, 1.85));
  can = min(can, sdEllipsoid(q - vec3(-1.30, 3.55, 0.45), vec3(1.35, 1.00, 1.25)));
  can = min(can, sdEllipsoid(q - vec3(1.40, 3.65, -0.35), vec3(1.30, 1.00, 1.20)));
  can = min(can, sdEllipsoid(q - vec3(0.15, 4.65, -0.15), vec3(1.25, 0.95, 1.15)));
  can = min(can, sdEllipsoid(q - vec3(0.20, 3.60, 1.15), vec3(1.20, 0.85, 1.05)));
  return min(tr * 0.9, can * 0.86) * sc * 0.88;
}
float propylaeaSDF(vec3 p) {
  float bb = sdBox(p - vec3(0.0, 5.6, 80.0), vec3(23.8, 7.4, 15.4));
  if (bb > 2.0) return bb * 0.85;
  float d = min(sdBox(p - vec3(0.0, -1.02, 80.0), vec3(23.0, 0.33, 14.2)),
                sdBox(p - vec3(0.0, -0.36, 80.0), vec3(21.8, 0.36, 13.2)));
  d = min(d, min(sdBox(p - vec3(-8.35, 4.7, 80.0), vec3(0.62, 4.7, 11.2)),
                sdBox(p - vec3( 8.35, 4.7, 80.0), vec3(0.62, 4.7, 11.2))));
  if (p.z > 89.2 && p.z < 91.2 && abs(p.x) < 8.2 && p.y < 5.3) {
    float ci = clamp(floor((p.x + 7.2) / 3.6 + 0.5), 0.0, 4.0);
    d = min(d, sdBox(p - vec3(-7.2 + ci * 3.6, 2.55, 90.2), vec3(0.85, 2.55, 0.55)));
  }
  d = min(d, sdBox(p - vec3(0.0, 7.20, 90.2), vec3(8.9, 2.20, 0.55)));
  d = min(d, sdBox(p - vec3(0.0, 9.05, 80.0), vec3(9.25, 0.50, 12.65)));
  d = min(d, max(sdGable2D(vec2(p.x, p.y - 9.45), 9.55, 2.35), abs(p.z - 80.0) - 12.35) * 0.9);
  for (int s = -1; s <= 1; s += 2) {
    float cx = float(s) * 16.1;
    d = min(d, sdBox(p - vec3(cx, 2.75, 82.2), vec3(6.2, 2.75, 8.1)));
    d = min(d, sdBox(p - vec3(cx, 5.82, 82.0), vec3(6.55, 0.34, 8.55)));
  }
  if (p.z < 70.5 || p.z > 89.5) {
    float ci = clamp(floor(p.x / 2.96 + 3.0), 0.0, 5.0);
    float colx = (ci - 2.5) * 2.96;
    d = min(d, sdPlainColumn(p, vec2(colx, 67.6), 0.0, 8.55, 0.78, 0.62));
    d = min(d, sdPlainColumn(p, vec2(colx, 92.4), 0.0, 8.55, 0.78, 0.62));
  }
  return d * 0.86;
}
float erechtheionSDF(vec3 p) {
  float bb = sdBox(p - vec3(40.0, 5.0, -6.0), vec3(11.5, 7.5, 15.5));
  if (bb > 2.0) return bb * 0.85;
  float d = min(sdBox(p - vec3(40.0, -1.02, -6.0), vec3(10.2, 0.33, 13.2)),
                sdBox(p - vec3(40.0, -0.345, -6.0), vec3(9.4, 0.345, 12.5)));
  d = min(d, sdBox(p - vec3(40.0, 4.0, -6.0), vec3(5.2, 4.0, 9.2)));
  d = min(d, sdBox(p - vec3(40.0, 8.18, -6.0), vec3(5.5, 0.36, 9.5)));
  d = min(d, max(sdGable2D(vec2(p.x - 40.0, p.y - 8.5), 5.65, 1.95), abs(p.z + 6.0) - 9.7) * 0.9);
  d = min(d, min(sdBox(p - vec3(40.0, 8.15, -15.4), vec3(4.9, 0.35, 1.7)),
                min(sdBox(p - vec3(46.7, 7.12, -6.0), vec3(2.3, 0.31, 5.25)),
                    sdBox(p - vec3(45.5, 7.50, -6.0), vec3(3.5, 0.16, 5.6)))));
  if (p.z < -14.4) {
    float ci = clamp(floor((p.x - 40.0) / 2.75 + 2.0), 0.0, 3.0);
    d = min(d, sdPlainColumn(p, vec2(40.0 + (ci - 1.5) * 2.75, -16.1), 0.0, 7.9, 0.40, 0.34));
  }
  if (p.x > 45.4) {
    float ci = clamp(floor((p.z + 6.0) / 2.55 + 2.0), 0.0, 3.0);
    d = min(d, sdPlainColumn(p, vec2(47.6, -6.0 + (ci - 1.5) * 2.55), 0.0, 6.85, 0.38, 0.32));
  }
  if (p.x < 36.0 && p.x > 30.4 && p.z > -13.6 && p.z < -4.4 && p.y < 3.3) {
    d = min(d, min(sdBox(p - vec3(33.25, 0.15, -9.0), vec3(1.85, 0.15, 4.3)),
                  sdBox(p - vec3(32.6, 2.82, -9.0), vec3(1.95, 0.36, 4.35))));
    float cj = clamp(floor((p.z + 12.90) / 1.30), 0.0, 5.0);
    vec3 q = p - vec3(32.45, 0.30, -12.25 + cj * 1.30);
    float fig = min(sdCapsule(q, vec3(0.0, 0.0, 0.0), vec3(0.0, 1.85, 0.0), 0.28),
                    sdEllipsoid(q - vec3(0.0, 2.12, 0.0), vec3(0.13, 0.16, 0.12)));
    d = min(d, min(fig, sdCapsule(q, vec3(0.0, 1.75, 0.0), vec3(0.0, 2.42, 0.0), 0.14)));
  }
  return d * 0.85;
}
float nikeSDF(vec3 p) {
  float bb = sdBox(p - vec3(-33.0, 3.0, 67.5), vec3(9.4, 5.6, 9.6));
  if (bb > 2.0) return bb * 0.85;
  float d = min(sdBox(p - vec3(-33.0, -0.45, 67.5), vec3(8.4, 0.90, 8.4)),
                sdBox(p - vec3(-33.0, 0.44, 67.5), vec3(8.65, 0.14, 8.65)));
  d = min(d, min(sdBox(p - vec3(-33.0, 0.55, 67.5), vec3(6.4, 0.12, 7.2)),
                sdBox(p - vec3(-33.0, 2.75, 67.5), vec3(2.55, 2.10, 4.1))));
  d = min(d, sdBox(p - vec3(-33.0, 5.02, 67.5), vec3(3.62, 0.33, 5.55)));
  d = min(d, max(sdGable2D(vec2(p.x + 33.0, p.y - 5.35), 3.58, 1.25), abs(p.z - 67.5) - 5.5) * 0.9);
  if (p.z < 63.8 || p.z > 71.2) {
    float ci = clamp(floor((p.x + 33.0) / 1.90 + 2.0), 0.0, 3.0);
    float colx = -33.0 + (ci - 1.5) * 1.90;
    d = min(d, sdPlainColumn(p, vec2(colx, 62.55), 0.62, 4.15, 0.34, 0.29));
    d = min(d, sdPlainColumn(p, vec2(colx, 72.45), 0.62, 4.15, 0.34, 0.29));
  }
  return d * 0.85;
}
float acropolisStructuresSDF(vec3 p) {
  float ob = sdBox(p - vec3(3.0, 6.0, 28.0), vec3(69.0, 8.2, 70.0));
  if (ob > 2.0) return ob * 0.80;
  return min(min(propylaeaSDF(p), erechtheionSDF(p)), min(nikeSDF(p), oliveSDF(p)));
}

float mapScene(vec3 p) {
  float d = landscapeSDF(p);

  // The architecture only needs evaluation inside a generous envelope.
  // Must contain all architecture, including the raking cornices (z ~ +/-39.1)
  // and the apex acroteria (y ~ 18.3). A too-tight envelope let rays skip the
  // cornice and roof edges, which showed up as dotted, jagged outlines.
  float envelope = sdBox(p - vec3(0.0, 8.4, 0.0), vec3(18.0, 10.2, 39.4));
  if (envelope > 2.0) {
    d = min(d, acropolisStructuresSDF(p));
    return min(d, envelope);
  }

  d = min(d, platform(p));
  d = min(d, cellaShell(p));
  d = min(d, entablature(p));
  d = min(d, roofAndPediment(p));
  d = min(d, exteriorColumns(p));
  d = min(d, pronaosColumns(p));

  if (p.y < 12.9 && abs(p.x) < 8.9 && p.z > -28.8 && p.z < 2.8) {
    d = min(d, interiorOrder(p));
    d = min(d, athenaParthenos(p));
    // The east chamber's rear wall gives the cult image an architectural
    // backdrop and closes the long view through the naos. Keep it continuous
    // for the same reason as the cross-wall.
    d = min(d, sdBox(p - vec3(0.0, 6.25, -20.6), vec3(8.65, 6.25, 0.35)));
    // A solid, plain ceiling closes the visible top of the east chamber and
    // stops stray views into the roof/cella voids.
    d = min(d, sdBox(p - vec3(0.0, 11.88, -13.0), vec3(9.35, 0.42, 15.80)));
    // A dark ceremonial aedicula frames the cult image and gives the close
    // statue views a clean architectural backdrop.
    d = min(d, sdBox(p - vec3(0.0, 5.55, -21.25), vec3(3.55, 5.55, 0.18)));
    d = min(d, sdBox(p - vec3(0.0, 10.92, -23.60), vec3(3.65, 0.22, 2.55)));
    d = min(d, sdBox(p - vec3(-3.58, 5.55, -23.60), vec3(0.18, 5.55, 2.55)));
    d = min(d, sdBox(p - vec3( 3.58, 5.55, -23.60), vec3(0.18, 5.55, 2.55)));
  }
  d = min(d, metopeSculpture(p));
  d = min(d, pedimentSculpture(p));
  d = min(d, acroteria(p));
  return d * 0.65;
}

float mapShadow(vec3 p) {
  // The plateau shadow plane is finite: points on the cliff or the city
  // below must not start "inside" the ground and lose the sun.
  float d = acropolisOutline(p.xz) < 0.0 ? p.y - GROUND_Y : 60.0;
  d = min(d, sdBox(p - vec3(0.0, -1.125, 0.0), vec3(17.1, 0.225, 36.65)));
  d = min(d, sdBox(p - vec3(0.0, -0.675, 0.0), vec3(16.35, 0.225, 35.9)));
  d = min(d, sdBox(p - vec3(0.0, -0.225, 0.0), vec3(15.55, 0.225, 36.78)));

  // Cella massing.
  d = min(d, sdBox(p - vec3(0.0, CELLA_TOP * 0.5, 0.0), vec3(CELLA_HX, CELLA_TOP * 0.5, CELLA_HZ)));

  // Entablature and roof as solid architectural masses.
  d = min(d, sdBox(p - vec3(0.0, (ENT_Y + ARCH_Y1) * 0.5, 0.0),
                   vec3(ENT_HX, (ARCH_Y1 - ENT_Y) * 0.5, ENT_HZ)));
  d = min(d, sdBox(p - vec3(0.0, (ARCH_Y1 + FRIEZE_Y1) * 0.5, 0.0),
                   vec3(ENT_HX, (FRIEZE_Y1 - ARCH_Y1) * 0.5, ENT_HZ)));
  d = min(d, sdBox(p - vec3(0.0, (FRIEZE_Y1 + ENT_TOP) * 0.5, 0.0),
                   vec3(16.6, (ENT_TOP - FRIEZE_Y1) * 0.5, 35.2)));

  // Solid gable roof.
  float tri = sdGable2D(vec2(p.x, p.y - ENT_TOP), 16.55, PED_H);
  d = min(d, max(tri, abs(p.z) - PED_Z));

  // Outer columns: unfluted massing with a slight capital.
  if (p.y < COL_H + 0.5 && abs(p.x) < 16.0 && abs(p.z) < 34.4) {
    for (int i = 0; i < 8; i++) {
      float x = (float(i) - 3.5) * COL_SPACING;
      d = min(d, sdCappedCylinderY(p - vec3(x, 0.0, -COL_Z0), 0.95, 0.0, COL_H - 0.25));
      d = min(d, sdCappedCylinderY(p - vec3(x, 0.0,  COL_Z0), 0.95, 0.0, COL_H - 0.25));
    }
    for (int j = 1; j < 16; j++) {
      float z = -COL_Z0 + float(j) * COL_SPACING;
      d = min(d, sdCappedCylinderY(p - vec3(-COL_XSIDE, 0.0, z), 0.95, 0.0, COL_H - 0.25));
      d = min(d, sdCappedCylinderY(p - vec3( COL_XSIDE, 0.0, z), 0.95, 0.0, COL_H - 0.25));
    }
  }

  // The front and rear porches have their own inner order.
  if (p.y < COL_H && abs(p.x) < 9.2) {
    for (int i = 0; i < 6; i++) {
      float x = (float(i) - 2.5) * 2.94;
      d = min(d, sdCappedCylinderY(p - vec3(x, 0.0, -31.4), 0.76, 0.0, COL_H - 0.25));
      d = min(d, sdCappedCylinderY(p - vec3(x, 0.0,  31.4), 0.76, 0.0, COL_H - 0.25));
    }
  }
  return d * 0.88;
}

// -----------------------------------------------------------------------------
// Sky, atmosphere and materials
// -----------------------------------------------------------------------------
vec3 skyColor(vec3 rd) {
  float up = clamp(rd.y, 0.0, 1.0);
  vec3 col = mix(uSkyHorizon, uSkyZenith, pow(up, 0.48));
  float hz = 1.0 - smoothstep(0.0, 0.24, up);
  vec3 warm = mix(uSkyHorizon, vec3(0.99, 0.80, 0.58), 0.38);
  col = mix(col, warm, hz * 0.36);
  float sunAmount = max(dot(rd, uSunDir), 0.0);
  col += uSunColor * (pow(sunAmount, 8.0) * 0.10 + pow(sunAmount, 48.0) * 0.24
                    + pow(sunAmount, 650.0) * 2.2 + pow(sunAmount, 2800.0) * 10.0);
  if (rd.y > 0.015) {
    vec2 skyUv = rd.xz / (rd.y + 0.22);
    float base = fbm(vec3(skyUv * 1.35, 2.4), 3);
    float detail = fbm(vec3(skyUv * 3.6 + 2.0, 6.8), 2);
    float cloud = smoothstep(0.54, 0.68, base + detail * 0.24 - 0.02) * smoothstep(0.02, 0.16, rd.y);
    if (cloud > 0.002) {
      vec2 sunUv = normalize(uSunDir.xz + vec2(1e-4)) * 0.11;
      float lit = clamp(0.56 + (base - fbm(vec3((skyUv + sunUv) * 1.35, 2.4), 2)) * 4.0, 0.10, 1.0);
      vec3 ccol = mix(mix(uSkyZenith * 1.15, vec3(0.55, 0.55, 0.57), 0.65),
                      uSunColor * 0.94 + vec3(0.32, 0.22, 0.13), lit);
      col = mix(col, mix(ccol, warm, 0.20 * (1.0 - up)), cloud * 0.80);
    }
  }
  if (rd.y > -0.02 && rd.y < 0.25) {
    float az = atan(rd.z, rd.x);
    float r1 = 0.078 + 0.032 * sin(az * 1.4 + 0.6) + 0.020 * sin(az * 3.7 + 1.2) + 0.010 * sin(az * 9.0 + 0.3);
    float r2 = 0.044 + 0.022 * sin(az * 2.1 + 2.4) + 0.014 * sin(az * 5.3 + 0.7) + 0.008 * sin(az * 12.0 + 1.1);
    float r3 = 0.021 + 0.011 * sin(az * 3.3 + 0.9) + 0.008 * sin(az * 7.7 + 2.2);
    col = mix(mix(uSkyHorizon, vec3(0.38, 0.46, 0.55), 0.48), col, smoothstep(r1, r1 + 0.006, rd.y));
    col = mix(mix(uSkyHorizon, vec3(0.27, 0.34, 0.32), 0.58), col, smoothstep(r2, r2 + 0.006, rd.y));
    col = mix(mix(uSkyHorizon, vec3(0.21, 0.26, 0.18), 0.62), col, smoothstep(r3, r3 + 0.005, rd.y));
  }
  if (rd.y < 0.0) {
    float az = atan(rd.z, rd.x);
    vec3 land = mix(vec3(0.145, 0.150, 0.098), uSkyHorizon, 0.16);
    land *= 0.80 + 0.38 * vnoise(vec3(az * 6.0, rd.y * 80.0, 3.0));
    col = mix(land, col, smoothstep(-0.055, 0.0, rd.y));
  }
  return col;
}
vec3 pentelic(vec3 p) {
  float broad = fbm(vec3(p.x * 0.9, p.y * 1.1, p.z * 0.9), 4);
  float grain = fbm(p * 18.0, 3);
  float vein = smoothstep(0.55, 0.78, fbm(vec3(p.x * 2.2, p.y * 0.55, p.z * 2.2) + 4.0, 4));
  vec3 c = mix(vec3(0.67, 0.645, 0.585), vec3(0.55, 0.545, 0.515), broad * 0.52);
  c = mix(c, vec3(0.49, 0.505, 0.50), vein * 0.20);
  c *= 0.95 + 0.075 * grain;
  // Warm iron-oxide weathering, weak at first but visible in the sun.
  float stain = smoothstep(0.60, 0.82, fbm(vec3(p.x * 1.1, p.y * 0.22, p.z * 1.1) + 8.0, 4));
  c = mix(c, c * vec3(1.08, 0.92, 0.78), stain * 0.12);
  return c;
}

vec3 limestoneGround(vec3 p) {
  float n = fbm(p * 0.22, 4);
  vec3 c = mix(vec3(0.315, 0.285, 0.235), vec3(0.48, 0.44, 0.36), n);
  c = mix(c, vec3(0.28, 0.31, 0.22), smoothstep(0.55, 0.78, fbm(p * 0.55 + 5.0, 3)) * 0.35);
  c *= 0.88 + 0.20 * vnoise(p * 3.5);
  return c;
}

vec3 goldColor(vec3 p) {
  return GOLD * (0.84 + 0.16 * fbm(p * 3.0, 2));
}


// Frieze panel coordinates: triglyphs centred over columns and intercolumniations.
float friezeDistanceToTriglyph(vec3 p, vec3 n, out float panelIndex) {
  bool frontFace = abs(n.z) >= abs(n.x);
  float u = frontFace ? p.x : p.z;
  float origin = frontFace ? COL_XSIDE : COL_Z0;
  float cell = (u + origin) / (COL_SPACING * 0.5);
  float nearest = floor(cell + 0.5);
  panelIndex = floor(cell);
  return abs(cell - nearest) * (COL_SPACING * 0.5);
}

vec3 metopeFigure(vec2 uv, float motif) {
  // UV is the panel interior in [-1,1]. A small repertory of carved bodies:
  // centaurs, Amazon warriors, and fallen Greeks.
  float d = 100.0;
  float head = length(uv - vec2(-0.10, 0.28)) - 0.13;
  float torso = sdEllipse2D(uv - vec2(-0.10, -0.02), vec2(0.18, 0.30));
  float shield = length(uv - vec2(0.38, 0.02)) - 0.28;
  float spear = abs(uv.x - 0.62) - 0.025;
  d = min(head, min(torso, min(shield, spear)));

  if (motif > 1.5) {
    // Horse-bodied centaur: a heavier barrel and four legs.
    float barrel = sdEllipse2D(uv - vec2(0.12, -0.20), vec2(0.42, 0.18));
    float neck = sdCapsule(vec3(uv, 0.0), vec3(0.28, 0.05, 0.0), vec3(0.38, 0.42, 0.0), 0.08);
    float legA = sdCapsule(vec3(uv, 0.0), vec3(-0.12, -0.18, 0.0), vec3(-0.22, -0.58, 0.0), 0.055);
    float legB = sdCapsule(vec3(uv, 0.0), vec3(0.24, -0.18, 0.0), vec3(0.34, -0.58, 0.0), 0.055);
    d = min(d, min(barrel, min(neck, min(legA, legB))));
  } else if (motif > 0.5) {
    // Amazon with a bow and a crescent shield.
    float bow = abs(length(uv - vec2(-0.26, 0.02)) - 0.30) - 0.023;
    float limb = sdCapsule(vec3(uv, 0.0), vec3(-0.22, -0.06, 0.0), vec3(-0.52, 0.24, 0.0), 0.045);
    d = min(d, min(bow, limb));
  } else {
    // Fallen warrior: one arm thrown back, a round shield on the ground.
    float arm = sdCapsule(vec3(uv, 0.0), vec3(-0.18, -0.10, 0.0), vec3(-0.50, -0.34, 0.0), 0.05);
    float leg = sdCapsule(vec3(uv, 0.0), vec3(0.04, -0.32, 0.0), vec3(-0.16, -0.64, 0.0), 0.06);
    d = min(d, min(arm, leg));
  }
  return vec3(d, d, d);
}

vec3 friezeColor(vec3 p, vec3 n, out bool isMetope, out float relief) {
  float panelIndex;
  float dist = friezeDistanceToTriglyph(p, n, panelIndex);
  float v = clamp((p.y - ARCH_Y1) / (FRIEZE_Y1 - ARCH_Y1), 0.0, 1.0);
  isMetope = false;
  relief = 0.0;
  if (dist < 0.32) {
    // The blue triglyph, with three dark channels cut into it.
    float groove = smoothstep(0.045, 0.0, abs(fract((dist + 0.32) / 0.213) - 0.5) * 0.213 - 0.025);
    return mix(PAINT_BLUE * 0.70, PAINT_BLUE * 1.25, groove);
  }

  bool frontFace = abs(n.z) >= abs(n.x);
  float panelWidth = COL_SPACING * 0.5 - 0.66;
  float u = (frontFace ? p.x : p.z);
  float cell = (u + (frontFace ? COL_XSIDE : COL_Z0)) / (COL_SPACING * 0.5);
  float panelU = (fract(cell + 0.5) - 0.5) * (COL_SPACING * 0.5) / max(panelWidth * 0.5, 0.1);
  vec2 uv = vec2(panelU * 1.45, (v - 0.5) * 2.55);
  float motif = hash12(vec2(panelIndex, frontFace ? 3.0 : 7.0)) * 3.0;
  vec3 figure = metopeFigure(uv, motif);
  float body = figure.x;
  // A shallow recessed background with a white marble body.
  float fig = smoothstep(0.025, -0.035, body);
  isMetope = true;
  relief = fig;
  vec3 bg = mix(PAINT_RED * 0.72, PAINT_RED * 0.95, v) * (0.78 + 0.12 * fbm(p * 5.0, 2));
  return mix(bg, pentelic(p) * 1.02, fig);
}


// -----------------------------------------------------------------------------
// Lighting and shading
// -----------------------------------------------------------------------------
float softShadow(vec3 ro, vec3 rd, float tmin, float tmax, float k) {
  float result = 1.0;
  float t = tmin;
  for (int i = 0; i < 32; i++) {
    vec3 p = ro + rd * t;
    float h = mapShadow(p);
    if (h < 0.0018) return 0.0;
    result = min(result, k * h / max(t, 0.1));
    t += clamp(h * 0.78, 0.018, 0.95);
    if (result < 0.002 || t > tmax) break;
  }
  return clamp(result, 0.0, 1.0);
}

float ambientOcclusion(vec3 p, vec3 n) {
  float occ = 0.0;
  float weight = 1.0;
  for (int i = 1; i <= 4; i++) {
    float h = 0.03 + 0.18 * float(i * i) / 16.0;
    float dist = mapScene(p + n * h);
    occ += (h - dist) * weight;
    weight *= 0.72;
  }
  return clamp(1.0 - 1.55 * occ, 0.0, 1.0);
}

vec3 calcNormal(vec3 p, float t) {
  float e = max(0.0030, t * 0.00055);
  vec2 k = vec2(1.0, -1.0);
  vec3 grad =
    k.xyy * mapScene(p + k.xyy * e) +
    k.yyx * mapScene(p + k.yyx * e) +
    k.yxy * mapScene(p + k.yxy * e) +
    k.xxx * mapScene(p + k.xxx * e);
  float len = length(grad);
  return len > 1e-6 ? grad / len : vec3(0.0, 1.0, 0.0);
}

bool nearExteriorColumn(vec3 p, out vec2 center) {
  center = vec2(0.0);
  if (p.y < -0.1 || p.y > COL_H + 0.45 || abs(p.x) > 16.2 || abs(p.z) > 34.3) return false;
  float best = 1e5;
  for (int i = 0; i < 8; i++) {
    float x = (float(i) - 3.5) * COL_SPACING;
    float d = length(p.xz - vec2(x, -COL_Z0));
    if (d < best) { best = d; center = vec2(x, -COL_Z0); }
    d = length(p.xz - vec2(x, COL_Z0));
    if (d < best) { best = d; center = vec2(x, COL_Z0); }
  }
  for (int j = 1; j < 16; j++) {
    float z = -COL_Z0 + float(j) * COL_SPACING;
    float d = length(p.xz - vec2(-COL_XSIDE, z));
    if (d < best) { best = d; center = vec2(-COL_XSIDE, z); }
    d = length(p.xz - vec2(COL_XSIDE, z));
    if (d < best) { best = d; center = vec2(COL_XSIDE, z); }
  }
  return best < COL_R * 1.32;
}

// -----------------------------------------------------------------------------
// Acropolis monuments, landscape and Athens materials
// -----------------------------------------------------------------------------
bool acropolisStructuresMaterial(vec3 p, vec3 n, out vec3 albedo, out float roughness, out float metalness) {
  albedo = vec3(0.45); roughness = 0.60; metalness = 0.0;
  bool propy = p.z > 65.0 && p.z < 95.5 && abs(p.x) < 23.9 && p.y > GROUND_Y - 0.05 && p.y < 12.7;
  bool erech = p.x > 30.0 && p.x < 51.2 && p.z > -20.2 && p.z < 8.2 && p.y > GROUND_Y - 0.05 && p.y < 11.6;
  bool nike = p.x > -41.9 && p.x < -24.1 && p.z > 58.4 && p.z < 76.6 && p.y > GROUND_Y - 0.05 && p.y < 7.6;
  if (!(propy || erech || nike)) return false;
  vec3 c = pentelic(p) * 0.86;
  c *= 0.80 + 0.30 * fbm(p * 0.55 + 3.0, 2) - 0.28 * (1.0 - smoothstep(GROUND_Y, 1.6, p.y));
  float coord = abs(n.x) > abs(n.z) ? p.z : p.x;
  bool frieze = (propy && ((abs(p.x) < 9.9 && abs(p.z - 80.0) < 12.9 && p.y > 8.56 && p.y < 9.36) ||
                           (abs(p.x) > 9.8 && abs(p.x) < 22.8 && p.z > 73.0 && p.z < 91.0 && p.y > 5.52 && p.y < 6.04))) ||
                (erech && p.y > 7.76 && p.y < 8.24 && abs(p.x - 40.0) < 5.65 && abs(p.z + 6.0) < 9.65) ||
                (nike && p.y > 4.68 && p.y < 5.16 && abs(p.x + 33.0) < 3.7 && abs(p.z - 67.5) < 5.65);
  frieze = frieze && abs(n.y) < 0.65;
  if (frieze) {
    float cell = fract(coord / 1.45 + 0.5);
    float trig = smoothstep(0.28, 0.36, cell) * smoothstep(0.72, 0.64, cell);
    c = mix(mix(vec3(0.032, 0.075, 0.170), vec3(0.185, 0.048, 0.033), trig), vec3(0.06, 0.09, 0.14), erech ? 0.35 : 0.0);
    roughness = 0.66;
  } else if ((propy && (abs(p.z - 67.85) < 0.55 || abs(p.z - 92.15) < 0.55) && abs(p.x) < 9.4 && p.y > 9.5 && p.y < 11.7 && abs(n.z) > 0.35) ||
             (nike && (abs(p.z - 62.0) < 0.45 || abs(p.z - 73.0) < 0.45) && abs(p.x + 33.0) < 3.45 && p.y > 5.38 && p.y < 6.7 && abs(n.z) > 0.3)) {
    c = mix(vec3(0.030, 0.058, 0.130), vec3(0.46, 0.43, 0.37), 0.28);
  } else if (nike && p.y < 0.74) {
    vec2 bs = vec2(p.x + p.z * 0.34 + 40.0, p.y + 2.0);
    float row = floor(bs.y / 0.46); bs.x += 0.55 * mod(row, 2.0);
    vec2 f2 = fract(bs / vec2(1.25, 0.46));
    c = mix(c * vec3(0.79, 0.77, 0.71), c, 0.42 + 0.58 * (1.0 - max(smoothstep(0.90, 0.99, f2.x), smoothstep(0.88, 0.97, f2.y))));
  }
  albedo = c;
  return true;
}

bool oliveMaterial(vec3 p, vec3 n, out vec3 albedo, out float roughness, out float metalness) {
  albedo = vec3(0.1); roughness = 0.88; metalness = 0.0;
  if (p.y < GROUND_Y - 0.2) return false;
  float best = 18.49; vec4 o = OLIVES[0];
  for (int i = 0; i < N_OLIVES; i++) {
    vec2 dd = p.xz - OLIVES[i].xy;
    float d2 = dot(dd, dd) / (OLIVES[i].z * OLIVES[i].z);
    if (d2 < best) { best = d2; o = OLIVES[i]; }
  }
  if (best >= 18.49) return false;
  vec2 dxz = p.xz - o.xy; float sc = o.z;
  vec3 q = vec3(dxz.x, p.y - GROUND_Y, dxz.y) / sc;
  if (length((q - vec3(0.15, 3.95, 0.0)) / vec3(2.85, 2.05, 2.55)) < 1.08) {
    vec3 leaf = mix(vec3(0.034, 0.052, 0.028), vec3(0.165, 0.192, 0.112), fbm(q * 2.4 + 3.0, 2) * 0.70 + vnoise(q * 6.5) * 0.30);
    albedo = mix(leaf, vec3(0.235, 0.262, 0.185), smoothstep(0.64, 0.88, vnoise(q * 9.0)) * 0.30);
    roughness = 0.90; return true;
  }
  if (length(q.xz) < 1.25 && q.y < 3.85) {
    float twist = 0.5 + 0.5 * sin(atan(q.z, q.x) * 3.0 + q.y * 2.4);
    albedo = mix(vec3(0.095, 0.082, 0.066), vec3(0.225, 0.195, 0.150), twist * 0.6 + 0.25 * vnoise(q * 3.0));
    roughness = 0.90; return true;
  }
  return false;
}

bool landscapeMaterial(vec3 p, vec3 n, out vec3 albedo, out float roughness, out float metalness) {
  albedo = vec3(0.3); roughness = 0.9; metalness = 0.0;
  if (p.y < GROUND_Y + 0.12) {
    float drop = max(GROUND_Y - p.y, 0.0);
    if (acropolisOutline(p.xz) - acropolisWiden(drop) < 1.5) {
      if (p.y > -0.13) return false;
      if (abs(p.x) < 17.2 && abs(p.z) < 36.8 && p.y > GROUND_Y - 0.08) {
        albedo = limestoneGround(p); roughness = 0.92; return true;
      }
      if (p.y > GROUND_Y - 0.30) {
        vec3 rock = mix(vec3(0.195, 0.172, 0.138), vec3(0.40, 0.358, 0.285), fbm(p * 0.34, 2));
        rock *= 0.78 + 0.38 * vnoise(p * 1.15);
        rock = mix(rock, rock * vec3(0.78, 0.78, 0.74), smoothstep(0.55, 0.82, fbm(p * 0.8 + 2.0, 2)) * 0.4);
        vec3 dirt = mix(vec3(0.125, 0.094, 0.060), vec3(0.255, 0.198, 0.125), vnoise(p * 0.35));
        vec3 col = mix(rock, dirt, smoothstep(0.38, 0.68, fbm(vec3(p.xz * 0.075, 5.0), 2)) * 0.78);
        float grass = smoothstep(0.43, 0.66, fbm(vec3(p.xz * 0.10, 9.0), 2)) * smoothstep(0.15, 0.55, n.y);
        col = mix(col, mix(vec3(0.078, 0.110, 0.040), vec3(0.185, 0.205, 0.072), vnoise(p * 0.7)), grass * 0.72);
        float nearT = 1.0 - smoothstep(12.0, 25.0, max(abs(p.x) - 15.0, abs(p.z) - 36.0));
        vec3 pave = mix(vec3(0.36, 0.335, 0.285), vec3(0.57, 0.53, 0.445), fbm(p * 0.6, 2));
        vec2 pj = abs(fract(p.xz / vec2(2.6, 2.1)) - 0.5);
        pave = mix(pave * 0.72, pave, 1.0 - smoothstep(0.43, 0.485, max(pj.x, pj.y)) * 0.55);
        col = mix(col, pave, nearT * 0.82);
        float way = (1.0 - smoothstep(4.2, 6.8, abs(p.x))) * smoothstep(38.0, 44.0, p.z) * (1.0 - smoothstep(64.0, 72.0, p.z));
        albedo = mix(col, vec3(0.40, 0.37, 0.31) * (0.84 + 0.30 * vnoise(p * 0.9)), way * 0.68);
      } else {
        float strata = 0.5 + 0.5 * sin(p.y * 0.52 + fbm(p * 0.10, 2) * 4.2);
        vec3 rock = mix(vec3(0.105, 0.088, 0.068), vec3(0.455, 0.388, 0.278), strata * 0.74 + 0.14);
        rock *= 0.56 + 0.76 * fbm(vec3(p.x * 0.5, p.y * 0.66, p.z * 0.5), 2);
        float veg = smoothstep(0.28, 0.72, n.y) * smoothstep(0.30, 0.62, fbm(p * 0.13 + 7.0, 2));
        albedo = mix(rock, mix(vec3(0.052, 0.082, 0.038), vec3(0.160, 0.180, 0.078), vnoise(p * 0.45)), veg * 0.85);
      }
      roughness = 0.90; return true;
    }
  }
  if (p.y > CITY_Y - 2.2 && p.y < CITY_Y + 13.0) {
    if (p.y < CITY_Y + 0.36) {
      vec3 earth = mix(vec3(0.225, 0.205, 0.165), vec3(0.370, 0.330, 0.260), fbm(p * 0.07, 2));
      earth *= 0.84 + 0.30 * vnoise(p * 0.55);
      float green = smoothstep(0.54, 0.80, fbm(vec3(p.xz * 0.032, 3.0), 2));
      albedo = mix(earth, vec3(0.14, 0.17, 0.08), green * 0.55);
      roughness = 0.92; return true;
    }
    vec2 xzr = cityRot(p.xz);
    vec2 cell = floor(xzr / CITY_CELL);
    vec2 ctr; vec2 hsz; float h;
    if (cityCell(cell, ctr, hsz, h) > 0.5) {
      vec2 loc = xzr - ctr;
      if (abs(loc.x) <= hsz.x + 0.45 && abs(loc.y) <= hsz.y + 0.45 && p.y < CITY_Y + h + 0.6) {
        if (n.y > 0.5) {
          vec3 tile = mix(vec3(0.30, 0.115, 0.055), vec3(0.52, 0.235, 0.105), hash12(cell + 31.1));
          tile *= 0.84 + 0.26 * vnoise(p * 0.8);
          if (hash12(cell + 23.9) > 0.72) tile = mix(vec3(0.45, 0.43, 0.38), vec3(0.63, 0.59, 0.51), vnoise(p * 0.6));
          albedo = tile; roughness = 0.86; return true;
        }
        vec2 nr = cityRot(n.xz);
        float u = abs(nr.x) > abs(nr.y) ? loc.y : loc.x;
        vec3 wall = mix(vec3(0.43, 0.405, 0.35), vec3(0.66, 0.61, 0.51), hash12(cell + 41.0) * 0.4 + 0.2 * vnoise(p * 0.4));
        float fx = abs(fract(u / 2.6) - 0.5), fy = fract((p.y - CITY_Y - 0.8) / 3.0);
        float win = step(fx, 0.19) * step(0.24, fy) * step(fy, 0.66) * step(0.55, p.y - CITY_Y);
        wall = mix(wall, vec3(0.055, 0.065, 0.075), win * 0.82);
        wall *= 0.76 + 0.30 * smoothstep(0.0, 3.0, p.y - CITY_Y);
        albedo = wall; roughness = 0.88; return true;
      }
    }
    albedo = mix(vec3(0.24, 0.22, 0.18), vec3(0.36, 0.32, 0.26), vnoise(p * 0.2));
    roughness = 0.92; return true;
  }
  return false;
}

void materialAt(vec3 p, vec3 n, out vec3 albedo, out float roughness, out float metalness, out bool interior) {
  float r = length(p.xz);
  interior = false;
  roughness = 0.66;
  metalness = 0.0;

  {
    vec3 envc;
    float envr;
    float envm;
    if (acropolisStructuresMaterial(p, n, envc, envr, envm)) {
      albedo = envc;
      roughness = envr;
      metalness = envm;
      return;
    }
    if (oliveMaterial(p, n, envc, envr, envm)) {
      albedo = envc;
      roughness = envr;
      metalness = envm;
      return;
    }
    if (landscapeMaterial(p, n, envc, envr, envm)) {
      albedo = envc;
      roughness = envr;
      metalness = envm;
      return;
    }
  }

  bool insideCella = p.y > 0.0 && p.y < 12.9 &&
                     abs(p.x) < CELLA_HX - 0.9 && abs(p.z) < CELLA_HZ - 0.9;

  if (p.y > ENT_TOP && p.y < PED_TOP + 0.3 && abs(abs(p.z) - PED_Z) < 0.07) {
    albedo = mix(vec3(0.012, 0.030, 0.095), vec3(0.035, 0.065, 0.145), fbm(p * 2.2, 3));
    roughness = 0.8;
    return;
  }

  // Gilded apex acroterion, sitting on the raking cornice.
  if (p.y > PED_TOP + 0.28 && abs(p.x) < 1.1 &&
      abs(abs(p.z) - PED_CORNICE_Z) < 0.55) {
    albedo = goldColor(p);
    metalness = 0.72;
    roughness = 0.32;
    return;
  }

  // The peristyle soffits are painted ceilings, not black voids. Keep the
  // paint low-frequency so the grazing view does not alias into moiré.
  if ((abs(p.y - ENT_TOP) < 0.30 && abs(p.x) < 16.6 && abs(p.z) < 35.4 && n.y < -0.15) ||
      (abs(p.y - ENT_Y) < 0.26 && abs(p.x) < 16.2 && abs(p.z) < 35.0 && n.y < -0.15)) {
    albedo = mix(vec3(0.075, 0.105, 0.170), vec3(0.135, 0.125, 0.100),
                 0.35 + 0.30 * fbm(p * 0.16, 2));
    roughness = 0.88;
    return;
  }

  if (p.z > -21.2 && p.z < -20.0 && abs(p.x) < 8.8 && p.y > 0.4 && p.y < 12.6) {
    albedo = mix(vec3(0.34, 0.31, 0.255), vec3(0.47, 0.43, 0.36),
                 0.30 + 0.25 * fbm(p * 0.32, 2));
    roughness = 0.64;
    return;
  }

  // The Panathenaic frieze runs around the top of the cella wall.
  bool cellaBand = p.y > 10.10 && p.y < 11.42 &&
    ((abs(p.x) > 9.20 && abs(p.x) < 10.20 && abs(p.z) < 29.9) ||
     (abs(p.z) > 29.05 && abs(p.z) < 30.20 && abs(p.x) < 10.2));
  if (cellaBand) {
    float along = abs(p.x) > 9.20 ? p.z : p.x;
    float meander = smoothstep(0.86, 0.97, 0.5 + 0.5 * sin(along * 12.0));
    albedo = mix(pentelic(p) * 0.96, vec3(0.045, 0.10, 0.22), 0.36);
    albedo = mix(albedo, vec3(0.34, 0.24, 0.10), meander * 0.25);
    roughness = 0.64;
    return;
  }

  if (p.y > 11.40 && p.y < 12.35 && abs(p.x) < 9.6 && p.z > -29.0 && p.z < 3.0) {
    albedo = mix(vec3(0.105, 0.120, 0.145), vec3(0.18, 0.16, 0.13),
                 0.30 + 0.20 * fbm(p * 0.20, 2));
    roughness = 0.88;
    return;
  }

  bool shrineBack = p.z > -21.55 && p.z < -20.95 && abs(p.x) < 3.8 && p.y > 0.3 && p.y < 11.2;
  bool shrineCeil = p.y > 10.55 && p.y < 11.30 && abs(p.x) < 3.9 && p.z > -25.9 && p.z < -20.9;
  bool shrineSide = abs(p.x) > 3.15 && abs(p.x) < 3.95 && p.y > 0.3 && p.y < 11.2 && p.z > -25.9 && p.z < -20.9;
  if (shrineBack || shrineCeil || shrineSide) {
    albedo = mix(vec3(0.075, 0.115, 0.185), vec3(0.20, 0.155, 0.085),
                 0.28 + 0.25 * fbm(p * 0.35, 2));
    float trim = smoothstep(0.075, 0.0, abs(p.y - 0.55)) +
                 smoothstep(0.075, 0.0, abs(p.y - 10.35)) +
                 smoothstep(0.075, 0.0, abs(abs(p.x) - 3.28));
    albedo = mix(albedo, goldColor(p) * 0.52, min(trim, 1.0) * 0.45);
    roughness = 0.78;
    metalness = min(trim, 1.0) * 0.30;
    return;
  }

  // Ground and steps.
  if (p.y < 0.08) {
    albedo = p.y > -0.12 ? pentelic(p) : limestoneGround(p);
    roughness = p.y > -0.12 ? 0.55 : 0.92;
    return;
  }

  // Athena and the bronze doors.
  if (p.z > -25.9 && p.z < -20.3 && abs(p.x) < 2.9 && p.y < 11.6) {
    interior = true;
    vec3 q = p - vec3(0.0, 0.0, -23.15);

    // Gilded plinth and marble step.
    if (q.y < 0.62) {
      albedo = mix(vec3(0.30, 0.255, 0.18), goldColor(p) * 0.55,
                   smoothstep(0.10, 0.55, q.y));
      roughness = 0.40;
      metalness = 0.28;
      return;
    }

    // Ivory flesh: face, neck, forearms, hands, feet and the tiny Nike.
    float skin = 0.0;
    if (q.y > 8.35 && q.y < 9.62 && abs(q.x) < 0.58 && q.z < 0.16) skin = 1.0;
    if (q.y > 8.05 && q.y < 8.55 && abs(q.x) < 0.30) skin = 1.0;
    if (q.y > 6.05 && q.y < 8.25 && abs(q.x) > 0.66 && abs(q.x) < 1.52 && q.z < 0.22) skin = 0.8;
    if (q.y < 0.97 && q.z < 0.18) skin = 1.0;
    if (q.x > 1.15 && q.y > 8.15 && q.y < 8.95 && q.z < -0.82) skin = 0.8;

    if (skin > 0.5) {
      albedo = vec3(0.57, 0.46, 0.33) * (0.92 + 0.08 * fbm(p * 4.0, 2));
      roughness = 0.40;
      metalness = 0.0;
      return;
    }

    // The shield is bronze with gilded and ivory relief.
    if (q.x < -0.15 && q.y > 1.2 && q.y < 4.35) {
      vec2 sh = q.xy - vec2(-1.38, 2.72);
      float radius = length(sh);
      float ring = smoothstep(0.10, 0.0, abs(radius - 1.05)) +
                   smoothstep(0.08, 0.0, abs(radius - 0.62));
      float angle = atan(sh.y, sh.x);
      float figures = smoothstep(0.42, 0.62, 0.5 + 0.5 * sin(angle * 9.0 + 1.3)) *
                      smoothstep(0.20, 0.08, abs(radius - 0.78));
      albedo = mix(vec3(0.18, 0.115, 0.055), vec3(0.50, 0.40, 0.28), min(ring, 1.0) * 0.55);
      albedo = mix(albedo, vec3(0.42, 0.34, 0.24), figures * 0.35);
      albedo = mix(albedo, goldColor(p) * 0.38, 0.25);
      if (radius < 0.22) albedo = vec3(0.47, 0.39, 0.28);
      roughness = 0.34;
      metalness = 0.48;
      return;
    }

    // Gorgoneion on the aegis, and the dark painted eyes of the ivory face.
    if (length(q - vec3(0.0, 7.56, -0.58)) < 0.23) {
      albedo = vec3(0.53, 0.44, 0.32);
      roughness = 0.38;
      metalness = 0.0;
      return;
    }
    if (q.y > 8.93 && q.y < 9.035 && abs(q.x) > 0.115 && abs(q.x) < 0.245 && q.z < -0.33) {
      albedo = vec3(0.16, 0.12, 0.085);
      roughness = 0.48;
      return;
    }

    // Gold drapery, helmet, aegis and attributes, broken up by soft patina.
    float goldPatina = 0.78 + 0.22 * fbm(p * 1.7 + 2.0, 3);
    albedo = goldColor(p) * (q.y > 9.15 ? 0.78 : 0.68) * goldPatina;
    roughness = q.y > 9.15 ? 0.30 : (0.34 + 0.08 * fbm(p * 2.4, 2));
    metalness = 0.30;
    return;
  }

  bool inDoorVolume = p.z > -CELLA_HZ && p.z < -CELLA_HZ + 1.8 &&
                      p.y < 7.35 && abs(p.x) < 2.2;
  if (inDoorVolume) {
    albedo = BRONZE;
    roughness = 0.48;
    metalness = 0.42;
    return;
  }

  // Interior floor, ceiling, walls and painted frieze.
  if (insideCella) {
    interior = true;
    if (p.y < 0.22) {
      albedo = pentelic(p) * 0.82;
      albedo = mix(albedo, vec3(0.38, 0.35, 0.30), smoothstep(0.0, 0.16, p.y) * 0.35);
      roughness = 0.34;
      return;
    }
    if (p.y > 12.25) {
      albedo = mix(vec3(0.040, 0.060, 0.095), vec3(0.075, 0.070, 0.055),
                   0.35 + 0.30 * fbm(p * 0.22, 2));
      roughness = 0.88;
      metalness = 0.0;
      return;
    }
    if (p.y > 5.3 && p.y < 6.0 && abs(p.x) > 5.8 && abs(p.x) < 8.3) {
      albedo = pentelic(p) * 0.86;
      roughness = 0.6;
      return;
    }
    albedo = mix(vec3(0.43, 0.40, 0.34), vec3(0.54, 0.50, 0.42),
                 0.35 + 0.25 * fbm(p * 0.45, 2));
    roughness = 0.52;
    return;
  }

  // Entablature, frieze and tympanum.
  bool outerEntablature = abs(p.z) > 34.20 || abs(p.x) > 15.25;
  if (p.y > ARCH_Y1 - 0.2 && p.y < ENT_TOP + 0.3 && abs(p.x) < 17.0 && abs(p.z) < 35.7) {
    if (outerEntablature && p.y > ARCH_Y1 - 0.02 && p.y < FRIEZE_Y1) {
      if (abs(p.z) > 34.74 && abs(p.x) < 15.0) {
        albedo = pentelic(p) * 1.04;
        roughness = 0.62;
        return;
      }
      bool isMetope;
      float relief;
      albedo = friezeColor(p, n, isMetope, relief);
      roughness = isMetope ? 0.68 : 0.56;
      return;
    }
    albedo = pentelic(p) * 0.93;
    roughness = 0.54;
    return;
  }

  // Pediment sculpture, gable and roof.
  if (p.y > ENT_TOP - 0.1) {
    if (abs(p.z) > 34.6 && p.y < PED_TOP + 0.2) {
      // Pale marble sculpture and raking cornice in front of the dark tympanum.
      if (p.y > PED_TOP - 0.35 && n.y > 0.4) {
        albedo = goldColor(p);
        metalness = 0.72;
        roughness = 0.32;
        return;
      }
      albedo = pentelic(p) * 1.02;
      roughness = 0.62;
      return;
    }
    // Marble roof tiles, with shallow joints and a quiet warm patina.
    // Keep the roof to broad marble mottling only. A 1.18 m tile grid
    // aliased into a spray of bright/dark specks when the low roof was seen
    // at a grazing angle, which read as ray-marching noise above the pediment.
    albedo = mix(pentelic(p) * 0.86, vec3(0.46, 0.44, 0.40), 0.25);
    roughness = 0.64;
    return;
  }

  // Columns, porches, cella and walls.
  albedo = pentelic(p);
  vec2 fluteCenterMat;
  if (p.y > 0.4 && p.y < COL_H - 0.55 && nearExteriorColumn(p, fluteCenterMat)) {
    float fa = atan(p.z - fluteCenterMat.y, p.x - fluteCenterMat.x);
    float phase = fa * 20.0;
    float aa = 1.0 - smoothstep(0.8, 1.9, fwidth(phase));
    float flute = 0.5 + 0.5 * cos(phase);
    albedo *= mix(1.0, 0.94 + 0.06 * flute, aa);
  }
  roughness = 0.54;
}

vec3 shadeSurface(vec3 p, vec3 n, vec3 ro, vec3 rd, float t, float insideCamera) {
  vec3 albedo;
  float roughness;
  float metalness;
  bool interior;
  materialAt(p, n, albedo, roughness, metalness, interior);

  vec3 geometricNormal = n;

  // Snap the large planar orders to exact normals.
  if (!interior) {
    if (abs(p.z) > 34.40 && abs(p.z) < 34.78 && p.y > ENT_Y - 0.2 && p.y < ENT_TOP + 0.2) {
      n = vec3(0.0, 0.0, p.z < 0.0 ? -1.0 : 1.0);
    }
    if (abs(p.x) > 15.7 && abs(p.x) < 16.1 && p.y > ENT_Y - 0.2 && p.y < ENT_TOP + 0.2) {
      n = vec3(p.x < 0.0 ? -1.0 : 1.0, 0.0, 0.0);
    }
    // Entablature faces, cornice soffits and the cella walls are planar.
    if (p.y > ENT_Y - 0.2 && p.y < ENT_TOP + 0.2 && abs(p.z) > 34.20 && abs(p.z) < 35.60 && abs(n.z) > 0.30) {
      n = vec3(0.0, 0.0, p.z < 0.0 ? -1.0 : 1.0);
    }
    if (p.y > ENT_Y - 0.2 && p.y < ENT_TOP + 0.2 && abs(p.x) > 15.25 && abs(p.x) < 16.65 && abs(n.x) > 0.30) {
      n = vec3(p.x < 0.0 ? -1.0 : 1.0, 0.0, 0.0);
    }
    if (abs(p.y - ENT_TOP) < 0.30 && abs(p.x) < 16.6 && abs(p.z) < 35.5 && n.y < -0.20) {
      n = vec3(0.0, -1.0, 0.0);
    }
    if (abs(p.y - ENT_Y) < 0.24 && abs(p.x) < 16.2 && abs(p.z) < 35.0 && n.y < -0.20) {
      n = vec3(0.0, -1.0, 0.0);
    }
    if (p.y > 0.2 && p.y < CELLA_TOP - 0.1) {
      if (abs(abs(p.z) - CELLA_HZ) < 0.35 && abs(p.x) < CELLA_HX) {
        n = vec3(0.0, 0.0, p.z < 0.0 ? -1.0 : 1.0);
      }
      if (abs(abs(p.x) - CELLA_HX) < 0.35 && abs(p.z) < CELLA_HZ) {
        n = vec3(p.x < 0.0 ? -1.0 : 1.0, 0.0, 0.0);
      }
    }

    // The tympanum is the flat painted gable end between the raking cornices.
    if (p.y > ENT_TOP && p.y < PED_TOP && abs(abs(p.z) - PED_Z) < 0.08 &&
        abs(p.x) < 15.9) {
      n = vec3(0.0, 0.0, p.z < 0.0 ? -1.0 : 1.0);
    }

    // Exterior colonnade shafts: snap the radial normal, then add the shallow
    // twenty-flute relief tangentially. fwidth fades the pattern before it can
    // alias into fan-shaped moiré at the silhouettes.
    vec2 shaftCenter;
    if (p.y > 0.4 && p.y < COL_H - 0.55 && nearExteriorColumn(p, shaftCenter)) {
      vec3 radial = vec3(p.x - shaftCenter.x, 0.0, p.z - shaftCenter.y);
      n = normalize(radial);
      float fa = atan(radial.z, radial.x);
      float phase = fa * 20.0;
      float aa = 1.0 - smoothstep(0.9, 2.0, fwidth(phase));
      vec3 tangent = normalize(vec3(-radial.z, 0.0, radial.x));
      n = normalize(n + tangent * cos(phase) * 0.095 * aa);
    }
  }

  float viewDistance = length(p - uCameraPos);
  float bumpFade = 1.0 - smoothstep(30.0, 90.0, viewDistance);
  // Keep the order's planar marble calm; only the distant ground and the
  // statue receive high-frequency surface detail.
  if (metalness < 0.5 && p.y < 0.25) {
    n = detailNormal(n, p, 22.0, 0.0018 * bumpFade);
  }

  vec3 V = -rd;
  vec3 L = uSunDir;
  float NdotL = max(dot(n, L), 0.0);
  float NdotV = max(dot(n, V), 0.0);

  float shadow;
  if (NdotL > 0.001) {
    // The open peristyle is kept as a smooth, sunlit order. Tracing its dense
    // roof and colonnade produced a black facade at low sun; the ground still
    // receives true raymarched shadows.
    bool peristyle = !interior && p.y > 0.2 && p.y < ENT_TOP &&
                     abs(p.x) < 16.4 && abs(p.z) < 35.2;
    bool highOrder = !interior && p.y >= ENT_TOP;
    if (peristyle) {
      float depthShade = smoothstep(-34.7, -25.0, p.z);
      shadow = mix(1.0, 0.20, depthShade);
      if (abs(p.x) < 10.3 && abs(p.z) < 30.2) shadow *= 0.46;
      if (abs(p.z) < 32.2 && abs(p.x) < 9.8) shadow *= 0.55;
    } else if (highOrder) {
      shadow = 1.0;
    } else {
      shadow = softShadow(p + geometricNormal * 0.055 + L * 0.018, L, 0.02, 58.0, 5.5);
      if (interior) shadow *= smoothstep(0.0, 0.6, max(dot(n, normalize(vec3(0.0, 0.1, -1.0))), 0.0));
    }
  } else {
    shadow = 0.0;
  }

  vec2 fillColumn;
  bool columnFill = !interior && nearExteriorColumn(p, fillColumn);
  float columnDepth = smoothstep(-34.2, -10.0, p.z);
  if (columnFill) shadow = mix(1.0, 0.24, columnDepth);

  float ao = 1.0;
  if (interior) {
    ao = ambientOcclusion(p, geometricNormal);
    ao = mix(0.58, 1.0, ao);
  }

  vec3 sunRadiance = uSunColor * uSunStrength;
  vec3 diffuse = albedo * (1.0 - metalness) * NdotL * shadow * sunRadiance;

  vec3 H = normalize(L + V);
  float NdotH = max(dot(n, H), 0.0);
  float shininess = mix(220.0, 8.0, roughness);
  float specularTerm = pow(NdotH, shininess) * (0.05 + 0.40 * pow(1.0 - NdotV, 5.0));
  vec3 F0 = mix(vec3(0.04), albedo, metalness);
  float specularWeight = max(smoothstep(0.80, 0.24, roughness), step(0.5, metalness));
  vec3 specular = F0 * specularTerm * NdotL * shadow * sunRadiance * 2.6 * specularWeight;

  vec3 skyAmbient = mix(uGroundColor * 0.38,
                        mix(uSkyHorizon, uSkyZenith, 0.52),
                        clamp(n.y * 0.5 + 0.5, 0.0, 1.0));
  vec3 ambient = albedo * skyAmbient * ao * uAmbientStrength;

  if (interior) {
    // Cool daylight from the doors, a warm bounce from the marble floor.
    vec3 doorDir = normalize(vec3(0.0, 0.10, -1.0));
    float fromDoor = max(dot(n, doorDir), 0.0);
    ambient += albedo * vec3(0.30, 0.26, 0.20) * ao * 0.80;
    ambient += albedo * vec3(0.20, 0.17, 0.12) * fromDoor * ao * 0.70;
    ambient += albedo * vec3(0.055, 0.075, 0.10) * clamp(n.y, 0.0, 1.0) * ao;
  } else {
    // Sky fill and warm bounce from the Acropolis rock keep shaded marble,
    // metopes and column shafts legible on the north and west sides.
    float upF = clamp(n.y * 0.5 + 0.5, 0.0, 1.0);
    ambient += albedo * mix(vec3(0.235, 0.19, 0.135), vec3(0.125, 0.14, 0.17), upF)
             * (0.45 + 0.55 * (1.0 - shadow)) * ao * 0.84;
    // The deep cornice and pediment soffits catch strong bounce from the
    // stylobate; without it they read as black gaps between the orders.
    if (n.y < -0.08 && p.y > ENT_Y - 0.4 && p.y < PED_TOP + 1.2 && abs(p.z) > 33.8) {
      ambient += albedo * vec3(0.36, 0.33, 0.27) * ao * 0.45;
    }
  }

  vec3 color = diffuse + specular + ambient;

  if (metalness > 0.55) {
    vec3 R = reflect(-V, n);
    vec3 env = skyColor(R);
    float fresnel = pow(1.0 - NdotV, 4.0);
    color += env * (metalness * 0.28 + fresnel * 0.06) * ao;
  }

  if (columnFill) color += albedo * vec3(0.26, 0.225, 0.185) * ao * (1.0 - 0.55 * columnDepth);

  // Atmospheric haze outside.
  if (!interior) {
    float fog = 1.0 - exp(-pow(t * 0.0042, 2.1));
    vec3 haze = mix(uSkyHorizon, vec3(0.46, 0.45, 0.38), 0.58) * 0.80;
    color = mix(color, haze, clamp(fog, 0.0, 0.34));
  }

  return color;
}

// -----------------------------------------------------------------------------
// Ray marching
// -----------------------------------------------------------------------------
void traceScene(vec3 ro, vec3 rd, out float tHit, out bool hit) {
  tHit = 0.0;
  hit = false;
  float t = 0.02;
  const float maxDist = 520.0;

  for (int i = 0; i < 360; i++) {
    vec3 p = ro + rd * t;
    float d = mapScene(p);
    float eps = 0.0009 + t * 0.00026;
    if (d < eps) {
      tHit = t;
      hit = true;
      return;
    }
    float nearSurface = 1.0 - smoothstep(0.03, 0.55, d);
    float advance = mix(0.74, 0.46, nearSurface);
    t += max(d * advance, 0.003);
    if (t > maxDist) break;
  }
  tHit = min(t, maxDist);
}

void main() {
  vec2 jitter = uJitter / uResolution;
  vec2 screen = (gl_FragCoord.xy + jitter * 2.0) / uResolution * 2.0 - 1.0;
  screen.x *= uResolution.x / uResolution.y;
  vec3 rd = normalize(uCameraForward + uCameraRight * screen.x * uTanHalfFov + uCameraUp * screen.y * uTanHalfFov);
  vec3 ro = uCameraPos;

  float insideCamera = step(abs(ro.x), CELLA_HX - 0.6) *
                       step(abs(ro.z), CELLA_HZ - 0.6) *
                       step(0.4, ro.y) * step(ro.y, CELLA_TOP - 0.4);

  float t;
  bool hit;
  traceScene(ro, rd, t, hit);

  vec3 color;
  if (hit) {
    vec3 p = ro + rd * t;
    vec3 n = calcNormal(p, t);
    color = shadeSurface(p, n, ro, rd, t, insideCamera);
  } else {
    color = skyColor(rd);
  }

  if (any(isnan(color)) || any(isinf(color))) color = vec3(0.20, 0.19, 0.16);
  fragColor = vec4(clamp(color, 0.0, 120.0), 1.0);
}
`,Oi=`#version 300 es
precision highp float;

in vec2 vUv;
out vec4 fragColor;

uniform vec2 uResolution;
uniform vec2 uJitter;
uniform vec3 uCameraPos;
uniform vec3 uCameraRight;
uniform vec3 uCameraUp;
uniform vec3 uCameraForward;
uniform float uTanHalfFov;
uniform vec3 uSunDir;
uniform vec3 uSunColor;
uniform vec3 uSkyZenith;
uniform vec3 uSkyHorizon;
uniform vec3 uGroundColor;
uniform float uSunStrength;
uniform float uAmbientStrength;
uniform sampler2D uInscription;

const float PI = 3.141592653589793;
const float TAU = 6.283185307179586;

// -----------------------------------------------------------------------------
// Tower of Babel — dimensions in metres
// An interpretive baked-brick ziggurat: a battered ten-stage tower wrapped by
// a helical arcaded ramp, an Ishtar-gate style portal and a glazed summit shrine
// on the alluvial plain of Shinar.
// -----------------------------------------------------------------------------
const float BASE_Y = 1.2;
const float TIER_H = 9.0;
const float N_TIERS = 10.0;
const float R0 = 34.0;
const float SETBACK = 1.9;
const float TAPER = 0.35;
const float RAMP_W = 4.2;
const float DECK_T = 0.55;
const float TOP_Y = 91.2;
const float WATER_Y = -0.95;
const float SHRINE_HW = 8.4;

// -----------------------------------------------------------------------------
// Noise and distance helpers
// -----------------------------------------------------------------------------
float hash12(vec2 p) {
  vec3 p3 = fract(vec3(p.xyx) * 0.1031);
  p3 += dot(p3, p3.yzx + 33.33);
  return fract((p3.x + p3.y) * p3.z);
}

float hash13(vec3 p) {
  p = fract(p * 0.1031);
  p += dot(p, p.zyx + 31.32);
  return fract((p.x + p.y) * p.z);
}

float vnoise(vec3 x) {
  vec3 i = floor(x);
  vec3 f = fract(x);
  f = f * f * (3.0 - 2.0 * f);
  float n000 = hash13(i + vec3(0.0, 0.0, 0.0));
  float n100 = hash13(i + vec3(1.0, 0.0, 0.0));
  float n010 = hash13(i + vec3(0.0, 1.0, 0.0));
  float n110 = hash13(i + vec3(1.0, 1.0, 0.0));
  float n001 = hash13(i + vec3(0.0, 0.0, 1.0));
  float n101 = hash13(i + vec3(1.0, 0.0, 1.0));
  float n011 = hash13(i + vec3(0.0, 1.0, 1.0));
  float n111 = hash13(i + vec3(1.0, 1.0, 1.0));
  return mix(
    mix(mix(n000, n100, f.x), mix(n010, n110, f.x), f.y),
    mix(mix(n001, n101, f.x), mix(n011, n111, f.x), f.y),
    f.z
  );
}

float fbm(vec3 p, int octaves) {
  float value = 0.0;
  float amplitude = 0.5;
  for (int i = 0; i < 5; i++) {
    if (i >= octaves) break;
    value += amplitude * vnoise(p);
    p = p * 2.03 + vec3(11.4, 3.1, 7.7);
    amplitude *= 0.5;
  }
  return value;
}

float sdBox(vec3 p, vec3 b) {
  vec3 q = abs(p) - b;
  return length(max(q, 0.0)) + min(max(q.x, max(q.y, q.z)), 0.0);
}

float sdBox2(vec2 p, vec2 b) {
  vec2 q = abs(p) - b;
  return length(max(q, 0.0)) + min(max(q.x, q.y), 0.0);
}

float sdCappedCylinderY(vec3 p, float radius, float y0, float y1) {
  float d = length(p.xz) - radius;
  float dy = max(y0 - p.y, p.y - y1);
  return min(max(d, dy), 0.0) + length(max(vec2(d, dy), 0.0));
}

float sdEllipsoid(vec3 p, vec3 r) {
  float k0 = length(p / r);
  float k1 = length(p / (r * r));
  return k0 * (k0 - 1.0) / max(k1, 0.00001);
}

float sdTorusY(vec3 p, vec2 t) {
  vec2 q = vec2(length(p.xz) - t.x, p.y);
  return length(q) - t.y;
}

float sdCappedConeY(vec3 p, float y0, float y1, float r0, float r1) {
  float h = max((y1 - y0) * 0.5, 0.0001);
  float c = (y0 + y1) * 0.5;
  vec2 q = vec2(length(p.xz), p.y - c);
  vec2 k1 = vec2(r1, h);
  vec2 k2 = vec2(r1 - r0, 2.0 * h);
  vec2 ca = vec2(q.x - min(q.x, (q.y < 0.0) ? r0 : r1), abs(q.y) - h);
  vec2 cb = q - k1 + k2 * clamp(dot(k1 - q, k2) / max(dot(k2, k2), 0.0001), 0.0, 1.0);
  float s = (cb.x < 0.0 && ca.y < 0.0) ? -1.0 : 1.0;
  return s * sqrt(min(dot(ca, ca), dot(cb, cb)));
}

float sdCapsule(vec3 p, vec3 a, vec3 b, float radius) {
  vec3 pa = p - a;
  vec3 ba = b - a;
  float h = clamp(dot(pa, ba) / max(dot(ba, ba), 1e-5), 0.0, 1.0);
  return length(pa - ba * h) - radius;
}

float smin(float a, float b, float k) {
  float h = clamp(0.5 + 0.5 * (b - a) / k, 0.0, 1.0);
  return mix(b, a, h) - k * h * (1.0 - h);
}

vec3 rotY(vec3 p, float a) {
  float cs = cos(a);
  float sn = sin(a);
  return vec3(cs * p.x + sn * p.z, p.y, -sn * p.x + cs * p.z);
}

float sdArch2D(vec2 q, float halfWidth, float spring, float radius) {
  float top = spring + sqrt(max(0.0, radius * radius - q.x * q.x));
  return max(abs(q.x) - halfWidth, q.y - top);
}

// -----------------------------------------------------------------------------
// Tower massing
// -----------------------------------------------------------------------------
float tierRadius(float k, float f) {
  return R0 - k * SETBACK - TAPER * clamp(f, 0.0, 1.0);
}

float coreRadiusAt(float y) {
  float t = clamp((y - BASE_Y) / TIER_H, 0.0, N_TIERS);
  float k = min(floor(t), N_TIERS - 1.0);
  return tierRadius(k, t - k);
}

// One tier's helical ramp, outer parapet, supporting arcade and pylon.
float towerTierSDF(vec3 p, float k) {
  float r = length(p.xz);
  float theta = atan(p.z, p.x);
  float phase = theta < 0.0 ? theta / TAU + 1.0 : theta / TAU;
  float rk = R0 - k * SETBACK;
  float tb = BASE_Y + k * TIER_H;
  float rOut = rk + RAMP_W;
  float rIn = rk - 0.85;
  float yr = tb + phase * TIER_H;

  float d = 1e5;

  // Helical ramp deck.
  float rMid = 0.5 * (rIn + rOut);
  float rHalf = 0.5 * (rOut - rIn);
  float dyDeck = p.y - yr + DECK_T * 0.5;
  vec2 qd = abs(vec2(r - rMid, dyDeck)) - vec2(rHalf, DECK_T * 0.5);
  float deck = (length(max(qd, 0.0)) + min(max(qd.x, qd.y), 0.0)) * 0.88;
  d = min(d, deck);

  // Crenellated parapet along the outer edge.
  float mcell = theta * rOut / 2.05;
  float mf = fract(mcell);
  float merlon = step(0.21, mf) * step(mf, 0.79);
  float ptop = yr + 1.10 + 0.46 * merlon;
  float pRad = abs(r - (rOut - 0.04)) - 0.26;
  float pVert = max(yr - 0.15 - p.y, p.y - ptop);
  float parapet = max(pRad, pVert) * 0.86;
  d = min(d, parapet);

  // Recessed arcaded support wall with projecting brick piers.
  float wallTop = yr - DECK_T - tb;
  float y0 = p.y - tb;
  float wallR = rOut - 0.88;
  float nBays = floor(TAU * wallR / 3.9 + 0.5);
  float bayArc = TAU * wallR / nBays;
  float cellT = fract(theta / TAU * nBays);
  float edgeDist = min(cellT, 1.0 - cellT) * bayArc;
  float pier = wallTop > 0.55 ? 1.0 - smoothstep(0.20, 0.32, edgeDist) : 0.0;
  float outerR = wallR + 0.30 + 0.32 * pier;
  float innerR = wallR - 0.30;
  float wall = max(max(r - outerR, innerR - r), max(-y0, y0 - wallTop));
  if (wallTop > 1.9) {
    float u = (fract(theta / TAU * nBays) - 0.5) * bayArc;
    float archR = bayArc * 0.305;
    float openTop = wallTop - 0.92;
    float spring = openTop - archR;
    float topY = spring + sqrt(max(0.0, archR * archR - u * u));
    float archCut = max(abs(u) - archR, y0 - topY);
    wall = max(wall, -archCut);
  }
  d = min(d, wall * 0.88);

  // Projecting sill / terrace slab at the base of every tier.
  float slabR = rOut + 0.26;
  float slab = sdCappedCylinderY(p - vec3(0.0, tb - 0.23, 0.0), slabR, -0.23, 0.23) * 0.92;
  d = min(d, slab);

  // Vertical pylon over the helix break at +X.
  float pylonBase = tb - 0.25;
  float pylonTop = tb + TIER_H + 0.95 + 0.38 * step(0.25, fract(p.z / 1.3 + 0.5));
  vec3 pp = p - vec3(rOut + 0.25, (pylonBase + pylonTop) * 0.5, 0.0);
  float pylon = sdBox(pp, vec3(0.95, (pylonTop - pylonBase) * 0.5, 1.22));
  d = min(d, pylon * 0.95);
  return d;
}

float coreSDF(vec3 p) {
  float r = length(p.xz);
  float t = clamp((p.y - BASE_Y) / TIER_H, 0.0, N_TIERS);
  float k = min(floor(t), N_TIERS - 1.0);
  float f = clamp(t - k, 0.0, 1.0);
  float R = tierRadius(k, f);
  float d = r - R;
  d = max(d, max(BASE_Y - p.y, p.y - TOP_Y));

  // Two tiers of blind arched windows per stage.
  if (p.y > BASE_Y + 0.5 && p.y < TOP_Y - 0.5 && d < 0.9) {
    float nWin = floor(TAU * R / 4.6 + 0.5);
    float cellArc = TAU * R / nWin;
    float u = (fract(atan(p.z, p.x) / TAU * nWin) - 0.5) * cellArc;
    float yl = p.y - (BASE_Y + k * TIER_H);
    float wR = 0.55;
    float winA = sdArch2D(vec2(u, yl - 2.1), wR, 1.35, wR);
    float winB = sdArch2D(vec2(u, yl - 5.9), wR, 1.35, wR);
    float win2d = min(winA, winB);
    float cutVol = max(win2d, (R - 0.55) - r);
    d = max(d, -cutVol);
  }
  return d * 0.94;
}

float shrineSDF(vec3 p) {
  vec3 q = p - vec3(0.0, TOP_Y, 0.0);
  float env = sdBox(q - vec3(0.0, 8.2, -0.8), vec3(11.0, 8.8, 11.4));
  if (env > 0.6) return env;

  // Glazed plinth and the battered main sanctuary.
  float d = sdBox(q - vec3(0.0, 0.42, 0.0), vec3(9.0, 0.42, 9.0));
  d = min(d, sdBox(q - vec3(0.0, 5.65, 0.0), vec3(8.2, 4.85, 8.2)));
  // Roof cornice and the upper chamber.
  d = min(d, sdBox(q - vec3(0.0, 10.82, 0.0), vec3(8.72, 0.34, 8.72)));
  d = min(d, sdBox(q - vec3(0.0, 12.52, 0.0), vec3(4.45, 1.70, 4.45)));
  d = min(d, sdBox(q - vec3(0.0, 14.10, 0.0), vec3(4.92, 0.26, 4.92)));

  // Four corner towers of the main block.
  for (int i = 0; i < 4; i++) {
    vec2 sxz = vec2((i == 0 || i == 3) ? -1.0 : 1.0, (i < 2) ? -1.0 : 1.0);
    vec3 c = q - vec3(sxz.x * 7.35, 0.0, sxz.y * 7.35);
    float tower = sdBox(c - vec3(0.0, 6.62, 0.0), vec3(1.85, 5.80, 1.85));
    tower = min(tower, sdBox(c - vec3(0.0, 12.62, 0.0), vec3(2.06, 0.20, 2.06)));
    // Corner merlons on each tower.
    for (int m = 0; m < 4; m++) {
      vec2 mo = vec2((m == 0 || m == 3) ? -1.0 : 1.0, (m < 2) ? -1.0 : 1.0) * 1.52;
      tower = min(tower, sdBox(c - vec3(mo.x, 13.14, mo.y), vec3(0.50, 0.42, 0.50)));
    }
    d = min(d, tower);
  }

  // Crenellated parapet along the upper chamber roof.
  for (int side = 0; side < 4; side++) {
    float sx = (side == 0 || side == 3) ? -1.0 : 1.0;
    bool alongX = side < 2;
    for (int m = 0; m < 5; m++) {
      float u = -3.15 + float(m) * 1.575;
      vec3 c = alongX ? vec3(u, 14.74, sx * 4.35) : vec3(sx * 4.35, 14.74, u);
      d = min(d, sdBox(q - c, alongX ? vec3(0.52, 0.40, 0.27) : vec3(0.27, 0.40, 0.52)));
    }
  }

  // Projecting glazed front portal with an arched doorway.
  float portal = sdBox(q - vec3(0.0, 3.64, -9.10), vec3(3.85, 3.64, 1.22));
  float arch = sdArch2D(vec2(q.x, q.y), 1.55, 3.55, 1.55);
  float tunnel = max(arch, q.z - (-8.55));
  portal = max(portal, -tunnel);
  d = min(d, portal);
  // Portal merlons.
  for (int m = 0; m < 5; m++) {
    float u = -3.28 + float(m) * 1.64;
    d = min(d, sdBox(q - vec3(u, 7.62, -9.10), vec3(0.48, 0.42, 1.10)));
  }

  // Gilded spires on the corners of the upper sanctuary.
  for (int i = 0; i < 4; i++) {
    vec2 sxz = vec2((i == 0 || i == 3) ? -1.0 : 1.0, (i < 2) ? -1.0 : 1.0);
    vec3 c = q - vec3(sxz.x * 4.18, 0.0, sxz.y * 4.18);
    d = min(d, sdBox(c - vec3(0.0, 14.63, 0.0), vec3(0.40, 0.27, 0.40)));
    d = min(d, sdCappedConeY(c, 14.82, 16.85, 0.25, 0.025));
    d = min(d, sdEllipsoid(c - vec3(0.0, 15.02, 0.0), vec3(0.27, 0.13, 0.27)));
  }
  return d * 0.92;
}

float gateArchSDF(vec2 q) {
  return sdArch2D(q, 3.5, 7.8, 3.5);
}

float gateSDF(vec3 p) {
  float env = sdBox(p - vec3(0.0, 10.0, -41.0), vec3(13.5, 10.0, 6.5));
  if (env > 0.6) return env;

  float d = 1e5;
  float yl = p.y - BASE_Y;

  // Main gate block, with crenellated roofline.
  float mainTop = 14.22 + 0.58 * step(0.24, fract(p.x / 1.55 + 0.5));
  float mainBox = sdBox(vec3(p.x, p.y - (BASE_Y + mainTop) * 0.5, p.z + 40.3),
                        vec3(9.0, (mainTop - BASE_Y) * 0.5, 3.0));
  float arch = gateArchSDF(vec2(p.x, yl));
  float tunnel = max(arch, p.z - (-39.3));
  mainBox = max(mainBox, -tunnel);
  d = min(d, mainBox);

  // Twin glazed gate towers.
  for (int s = -1; s <= 1; s += 2) {
    vec3 c = p - vec3(float(s) * 10.15, 0.0, -41.2);
    float top = 17.88 + 0.58 * step(0.26, fract(c.z / 1.4 + 0.5));
    float tower = sdBox(vec3(c.x, p.y - top * 0.5, c.z),
                        vec3(2.35, top * 0.5, 3.15));
    d = min(d, tower + 0.05);
  }
  // Projecting cornice bands on the gate.
  d = min(d, sdBox(p - vec3(0.0, 14.15, -43.35), vec3(9.35, 0.22, 0.35)));
  return d * 0.9;
}

float bannersSDF(vec3 p) {
  float env = min(
    sdBox(p - vec3(-10.15, 21.6, -44.2), vec3(1.6, 2.6, 1.0)),
    sdBox(p - vec3( 10.15, 21.6, -44.2), vec3(1.6, 2.6, 1.0)));
  if (env > 0.5) return env;
  float d = 1e5;
  for (int i = 0; i < 2; i++) {
    float s = i == 0 ? -1.0 : 1.0;
    float cx = s * 10.15;
    float baseZ = -44.72;
    d = min(d, sdCapsule(p, vec3(cx, 18.2, baseZ), vec3(cx, 23.55, baseZ), 0.075));
    d = min(d, sdEllipsoid(p - vec3(cx, 23.72, baseZ), vec3(0.12, 0.16, 0.12)));
    d = min(d, sdCapsule(p, vec3(cx - 0.92, 23.36, baseZ), vec3(cx + 0.92, 23.36, baseZ), 0.055));
    float xo = p.x - cx;
    if (abs(xo) < 0.95 && p.y > 19.75 && p.y < 23.45) {
      float wave = 0.11 * sin(p.y * 2.4 + float(i) * 1.7) + 0.055 * sin(xo * 4.6 + p.y * 1.1 + float(i));
      float zc = baseZ - 0.15 + wave;
      float cloth = sdBox(vec3(xo, p.y - 21.55, p.z - zc), vec3(0.72, 1.62, 0.045));
      float notch = max(p.y - 20.35 - abs(xo) * 1.1, 19.6 - p.y);
      cloth = max(cloth, -notch);
      d = min(d, cloth);
    }
  }
  return d * 0.82;
}

float timberSDF(vec3 p) {
  vec3 q = p - vec3(-12.0, TOP_Y, -13.5);
  float env = sdBox(q - vec3(1.6, 4.6, 0.6), vec3(7.7, 5.4, 2.4));
  if (env > 0.6) return env;
  float d = sdBox(q - vec3(0.0, 0.22, 0.0), vec3(1.38, 0.22, 1.38));
  d = min(d, sdCapsule(q, vec3(0.0, 0.3, 0.0), vec3(0.0, 8.15, 0.0), 0.23));
  d = min(d, sdCapsule(q, vec3(-1.22, 0.3, 0.0), vec3(-0.05, 3.05, 0.0), 0.125));
  d = min(d, sdCapsule(q, vec3(0.0, 0.3, -1.18), vec3(0.0, 2.95, -0.05), 0.115));
  vec3 tip = vec3(8.60, 8.50, 2.30);
  d = min(d, sdCapsule(q, vec3(-0.15, 7.5, -0.1), vec3(-2.95, 7.78, -1.0), 0.165));
  d = min(d, sdCapsule(q, vec3(0.0, 7.95, 0.0), tip, 0.19));
  d = min(d, sdCapsule(q, vec3(0.0, 5.05, 0.0), vec3(4.3, 8.24, 1.15), 0.105));
  d = min(d, sdCapsule(q, vec3(8.05, 8.42, 2.17), vec3(8.05, 3.86, 2.17), 0.045));
  d = min(d, sdBox(q - vec3(8.05, 3.26, 2.17), vec3(0.67, 0.56, 0.52)));
  return d * 0.86;
}

float podiumSDF(vec3 p) {
  float r = length(p.xz);
  float d = p.y - 0.12;
  // Three broad stepped rings.
  d = min(d, sdCappedCylinderY(p, 46.2, -0.4, 0.4) * 0.95);
  d = min(d, sdCappedCylinderY(p, 45.4, -0.4, 0.8) * 0.95);
  d = min(d, sdCappedCylinderY(p, 44.6, -0.4, 1.2) * 0.95);
  // Gate stairs descending to the processional road.
  d = min(d, sdBox(p - vec3(0.0, 0.45, -45.05), vec3(7.6, 0.45, 0.48)));
  d = min(d, sdBox(p - vec3(0.0, 0.30, -45.95), vec3(7.6, 0.30, 0.48)));
  d = min(d, sdBox(p - vec3(0.0, 0.15, -46.85), vec3(7.6, 0.15, 0.48)));

  // Crenellated parapet around the podium terrace, open at the gate.
  float theta = atan(p.z, p.x);
  float mf = fract(theta * 44.45 / 2.2);
  float merlon = step(0.22, mf) * step(mf, 0.78);
  float top = 2.10 + 0.38 * merlon;
  float par = max(abs(r - 44.45) - 0.27, max(BASE_Y - 0.05 - p.y, p.y - top));
  par = max(par, -sdBox(p - vec3(0.0, 2.2, -44.5), vec3(8.6, 1.8, 1.4)));
  d = min(d, par * 0.9);
  return d;
}

float towerSDF(vec3 p, float detail) {
  float env = sdBox(p - vec3(0.0, 54.0, 0.0), vec3(50.0, 57.0, 50.0));
  if (env > 2.5) return env;

  float d = 1e5;
  d = min(d, podiumSDF(p));
  d = min(d, gateSDF(p));

  float t = (p.y - BASE_Y) / TIER_H;
  if (t > -0.35 && t < N_TIERS + 0.35) {
    float kc = clamp(floor(t), 0.0, N_TIERS - 1.0);
    d = min(d, towerTierSDF(p, kc));
    if (detail > 0.5) {
      if (kc > 0.5) d = min(d, towerTierSDF(p, kc - 1.0));
      if (kc < N_TIERS - 0.5) d = min(d, towerTierSDF(p, kc + 1.0));
    }
  }
  d = min(d, coreSDF(p));

  // Terrace cap and summit shrine.
  d = min(d, sdCappedCylinderY(p - vec3(0.0, TOP_Y - 0.25, 0.0), 21.45, -0.25, 0.25) * 0.93);
  d = min(d, shrineSDF(p));
  d = min(d, timberSDF(p));
  if (detail > 0.5) d = min(d, bannersSDF(p));
  return d;
}

// -----------------------------------------------------------------------------
// Plain, canal and bridge
// -----------------------------------------------------------------------------
float canalCenter(float x) {
  return -63.5 + 4.0 * sin(x * 0.035) + 1.6 * sin(x * 0.013 + 0.6);
}

float canalHalfWidth(float x) {
  return 6.2 + 0.5 * sin(x * 0.07 + 1.0);
}

float terrainHeight(vec2 xz) {
  float r = length(xz);
  float n = fbm(vec3(xz.x * 0.012, 3.7, xz.y * 0.012), 3);
  float h = 0.14 + (n - 0.5) * (0.32 + 0.55 * smoothstep(75.0, 190.0, r));
  // Flatten the city terrace and the processional road.
  h = mix(h, 0.14, (1.0 - smoothstep(46.0, 68.0, r)) * 0.85);
  float road = (1.0 - smoothstep(5.0, 12.0, abs(xz.x))) * smoothstep(-48.0, -54.0, xz.y);
  h = mix(h, 0.20, road * 0.92);
  // Low rolling steppe and distant hills beyond the irrigated plain.
  float farBlend = smoothstep(135.0, 420.0, r);
  if (farBlend > 0.001) {
    float hills = (fbm(vec3(xz.x * 0.0062, 17.0, xz.y * 0.0062), 4) - 0.44) * 30.0
                + (fbm(vec3(xz.x * 0.021, 3.0, xz.y * 0.021), 3) - 0.45) * 5.0;
    h += farBlend * max(hills, -3.0);
  }
  // Carve the canal.
  float c = canalCenter(xz.x);
  float w = canalHalfWidth(xz.x);
  float inCanal = 1.0 - smoothstep(w - 2.0, w + 2.8, abs(xz.y - c));
  h -= 2.35 * inCanal;
  return h;
}

float terrainSDF(vec3 p) {
  return (p.y - terrainHeight(p.xz)) * 0.55;
}

float waterSDF(vec3 p) {
  float w = canalHalfWidth(p.x) - 0.15;
  float c = abs(p.z - canalCenter(p.x)) - w;
  return max(p.y - WATER_Y, c);
}

float bridgeDeckY(float z) {
  float u = clamp((z + 62.6) / 15.0, -1.0, 1.0);
  float k = 1.0 - u * u;
  return 0.24 + 1.85 * k * k;
}

float bridgeSDF(vec3 p) {
  vec3 q = p - vec3(0.0, 0.0, -62.6);
  float env = sdBox(q - vec3(0.0, 0.6, 0.0), vec3(6.0, 3.6, 15.5));
  if (env > 0.6) return env;

  float top = bridgeDeckY(p.z);
  float d = 1e5;
  // Deck with gentle camber.
  float deck = sdBox(vec3(p.x, p.y - (top - 0.225), p.z + 62.6), vec3(4.95, 0.225, 15.0)) * 0.9;
  d = min(d, deck);

  // Side parapets with merlons.
  float mf = fract(p.z / 1.5);
  float merlon = step(0.20, mf) * step(mf, 0.80);
  float ptop = top + 0.92 + 0.26 * merlon;
  float par = max(abs(abs(p.x) - 4.72) - 0.22, max(top - 0.12 - p.y, p.y - ptop));
  d = min(d, par * 0.88);

  // Spandrel wall with three arches over the water.
  if (abs(p.z + 62.6) < 13.4 && p.y < top) {
    float solid = sdBox(vec3(p.x, p.y - (top - 1.35), p.z + 62.6), vec3(4.65, 1.35, 12.5)) * 0.9;
    vec3 a = vec3(abs(p.x), p.y, p.z + 62.6);
    float cent = mod(a.z + 3.6, 7.2) - 3.6;
    float r = 2.42;
    float spring = -0.80;
    float topA = spring + sqrt(max(0.0, r * r - cent * cent));
    float cutArch = max(abs(cent) - r, a.y - topA);
    solid = max(solid, -cutArch);
    d = min(d, solid);
  }
  return d;
}

// -----------------------------------------------------------------------------
// Date palms
// -----------------------------------------------------------------------------
const int N_PALMS = 16;
const vec4 PALMS[16] = vec4[16](
  vec4(-28.0, -75.0,  9.8, 0.3), vec4( 56.0, -72.0, 10.8, 1.7),
  vec4(-44.0, -73.0,  9.4, 2.4), vec4( 70.0, -75.0, 10.6, 4.1),
  vec4(-66.0, -49.5,  9.2, 0.8), vec4( 48.0, -52.0, 10.2, 3.3),
  vec4( 28.0, -48.5,  8.6, 5.0), vec4(-14.0, -51.0,  9.4, 2.9),
  vec4( 82.0, -61.0, 10.2, 1.1), vec4(-62.0, -58.0, 10.8, 4.7),
  vec4( 74.0, -88.0, 11.6, 5.8), vec4(-38.0, -90.0, 10.6, 3.8),
  vec4(-58.0, -98.0, 11.0, 2.2), vec4( 64.0,-110.0, 11.4, 3.5),
  vec4(-86.0, -80.0, 10.2, 0.4), vec4( 56.0, -47.5,  9.8, 2.0)
);vec2 palmLean(float ph) {
  float a = ph * 2.31;
  return vec2(cos(a), sin(a)) * (0.5 + 0.35 * sin(ph * 2.7));
}

float frondSDF(vec3 f, float len, float s0, float s1, float toothPhase) {
  float u = clamp(f.x / len, 0.0, 1.0);
  // Cubic arch: slope s0 at the crown, s1 at the drooping tip.
  float C = (s1 + s0) / 1.5;
  float B = -s0 - 0.75 * C;
  float yc = 0.22 + len * (s0 * u + B * u * u + C * u * u * u);
  float slope = s0 + 2.0 * B * u + 3.0 * C * u * u;
  float invs = inversesqrt(1.0 + slope * slope);
  float vdist = abs(f.y - yc) * invs;
  float env = sin(u * PI);
  // Serrated silhouette: broad pinnate blade with rounded teeth.
  float saw = abs(fract(f.x * 3.05 + toothPhase) - 0.5) * 2.0;
  float teeth = 0.55 + 0.45 * smoothstep(0.10, 0.50, saw);
  float w = (0.12 + 0.35 * pow(max(env, 0.0), 0.40)) * mix(1.0, 0.58, smoothstep(0.55, 1.0, u)) * teeth;
  float th = 0.105 * (0.35 + 0.65 * env);
  float d = max(vdist - th, abs(f.z) - w);
  d = max(d, max(-f.x, f.x - len));
  // Flatten the lateral edges slightly like a folded leaf.
  d = max(d, (abs(f.z) - w) * 1.15);
  return d * 0.72;
}

float palmOne(vec3 p, int idx) {
  vec4 pd = PALMS[idx];
  vec3 q = p - vec3(pd.x, 0.06, pd.y);
  float h = pd.z;
  float ph = pd.w;
  vec2 lean = palmLean(ph);
  float t = clamp(q.y / h, 0.0, 1.0);
  vec2 off = lean * t * t * 2.3;
  vec2 tq = q.xz - off;
  float bound = max(length(tq) - 7.6, max(-q.y - 0.4, q.y - (h + 5.2)));
  if (bound > 1.0) return bound;

  float d = sdCappedConeY(vec3(tq.x, q.y, tq.y), -0.1, h, 0.48, 0.26);
  d = smin(d, sdCappedConeY(vec3(tq.x, q.y, tq.y), -0.25, 0.9, 0.80, 0.48), 0.16);

  vec2 crown = lean * 2.3;
  vec3 c = vec3(q.x - crown.x, q.y - h, q.z - crown.y);
  float crownD = 1e5;
  for (int i = 0; i < 14; i++) {
    float fi = float(i);
    float rnd = fract(sin(fi * 12.9898 + ph * 31.7) * 43758.5453);
    float rnd2 = fract(sin(fi * 78.233 + ph * 9.1) * 12543.853);
    float ring = clamp(fi / 13.0, 0.0, 1.0);
    float a = fi * 2.39996 + ph * 3.0 + rnd2 * 0.28;
    float s0 = mix(2.40, 0.52, smoothstep(0.0, 1.0, ring)) + (rnd - 0.5) * 0.30;
    float s1 = mix(-0.15, -2.45, pow(ring, 1.2)) + (rnd2 - 0.5) * 0.25;
    float len = mix(3.3, 4.7, rnd);
    vec3 f = rotY(c, -a);
    float leaf = frondSDF(f, len, s0, s1, ph * 3.0 + fi * 1.7);
    crownD = min(crownD, leaf);
  }
  crownD = min(crownD, sdEllipsoid(c - vec3(0.0, 0.10, 0.0), vec3(0.40, 0.42, 0.40)));
  return min(d * 0.95, crownD * 0.90);
}

float palmField(vec3 p) {
  int best = 0;
  float bd = 1e5;
  for (int i = 0; i < N_PALMS; i++) {
    vec2 d = p.xz - PALMS[i].xy;
    float dd = dot(d, d);
    if (dd < bd) { bd = dd; best = i; }
  }
  return palmOne(p, best);
}

float palmShadowField(vec3 p) {
  float d = 1e5;
  for (int i = 0; i < N_PALMS; i++) {
    vec4 pd = PALMS[i];
    vec2 lean = palmLean(pd.w) * 2.3;
    vec2 cc = pd.xy + lean;
    vec3 c = vec3(p.x - cc.x, p.y - (pd.z + 0.2), p.z - cc.y);
    float canopy = sdEllipsoid(c - vec3(0.0, 0.6, 0.0), vec3(3.4, 1.55, 3.4));
    float trunk = sdCapsule(p, vec3(pd.x, 0.1, pd.y), vec3(cc.x, pd.z, cc.y), 0.38);
    d = min(d, min(canopy, trunk));
  }
  return d;
}

// -----------------------------------------------------------------------------
// Mudbrick city at the foot of the tower
// -----------------------------------------------------------------------------
const float CITY_CELL = 10.5;
const float CITY_ZMIN = -40.0;
const float CITY_C = 0.99156;
const float CITY_S = 0.12963;

vec2 cityToLocal(vec2 w) { return vec2(CITY_C * w.x + CITY_S * w.y, -CITY_S * w.x + CITY_C * w.y); }
vec2 cityToWorld(vec2 l) { return vec2(CITY_C * l.x - CITY_S * l.y, CITY_S * l.x + CITY_C * l.y); }

// Returns 1.0 if the cell holds a house, 0.0 if empty.
float cityCell(vec2 cell, out vec2 ctr, out vec2 hsz, out float hTop, out float kind, out float seed) {
  ctr = vec2(0.0); hsz = vec2(1.0); hTop = 1.0; kind = 0.0; seed = 0.0;
  vec2 cc = (cell + 0.5) * CITY_CELL;
  vec2 cw = cityToWorld(cc);
  float rw = length(cw);
  if (rw < 51.5 || rw > 124.0 || cw.y < CITY_ZMIN + 4.0) return 0.0;
  float hx = hash12(cell + 1.3);
  float hy = hash12(cell + 7.9);
  if (hx > 0.62) return 0.0;
  // Keep a few open lanes and small squares.
  if (abs(cw.x) < 5.6 || abs(cw.y) < 5.6) return 0.0;
  vec2 jit = (vec2(hash12(cell + 11.1), hash12(cell + 17.7)) - 0.5) * 3.0;
  ctr = cc + jit;
  kind = step(0.86, hy); // 1.0 = tower house
  vec2 szr = vec2(hash12(cell + 21.3), hash12(cell + 27.1));
  hsz = mix(vec2(2.75, 2.85), vec2(4.05, 3.75), szr) * (1.0 - 0.34 * kind);
  float bh = mix(2.6, 5.6, hash12(cell + 33.7)) * (1.0 + 0.52 * kind);
  hTop = 0.17 + bh;
  seed = hy;
  return 1.0;
}

float citySDF(vec3 p) {
  float r = length(p.xz);
  float bound = max(max(48.0 - r, r - 136.0), max(CITY_ZMIN - p.z, p.y - 17.5));
  if (bound > 2.0) return bound;

  vec2 lp = cityToLocal(p.xz);
  vec2 cell0 = floor(lp / CITY_CELL);
  float d = 1e5;
  for (int j = -1; j <= 1; j++) {
    for (int i = -1; i <= 1; i++) {
      vec2 cell = cell0 + vec2(float(i), float(j));
      vec2 ctr, hsz;
      float top, kind, seed;
      if (cityCell(cell, ctr, hsz, top, kind, seed) < 0.5) continue;
      vec3 q = vec3(p.x - ctr.x, p.y, p.z - ctr.y);
      float bodyH = (top + 0.45) * 0.5;
      float body = sdBox(q - vec3(0.0, (top - 0.45) * 0.5, 0.0), vec3(hsz.x, bodyH, hsz.y));
      d = min(d, body);
      float roof = sdBox(q - vec3(0.0, top + 0.08, 0.0), vec3(hsz.x + 0.16, 0.14, hsz.y + 0.16));
      d = min(d, roof);
      if (kind > 0.5) {
        vec2 uc = (vec2(seed * 1.7 - 0.85, fract(seed * 5.3) - 0.5)) * vec2(hsz.x, hsz.y) * 0.55;
        d = min(d, sdBox(q - vec3(uc.x, top + 0.9, uc.y), vec3(1.30, 0.82, 1.22)));
        d = min(d, sdBox(q - vec3(uc.x, top + 1.78, uc.y), vec3(1.52, 0.12, 1.42)));
      } else if (seed > 0.52) {
        float domeH = 0.34 * (top - 0.17) + 0.5;
        d = min(d, sdEllipsoid(q - vec3(0.0, top - 0.12, 0.0), vec3(hsz.x * 0.62, domeH, hsz.y * 0.62)));
      }
      // Low courtyard wall in front of some houses.
      if (seed < 0.30) {
        float wallH = 1.15;
        d = min(d, sdBox(q - vec3(0.0, wallH * 0.5, hsz.y + 1.55), vec3(hsz.x + 0.85, wallH * 0.5, 0.16)));
        d = min(d, sdBox(q - vec3(-hsz.x - 0.85, wallH * 0.5, hsz.y + 0.8), vec3(0.16, wallH * 0.5, 0.85)));
      }
    }
  }
  return d * 0.82;
}

// -----------------------------------------------------------------------------
// Townsfolk on the road, bridge and terrace
// -----------------------------------------------------------------------------
const int N_PEOPLE = 16;
const vec4 PEOPLE[16] = vec4[16](
  vec4(  1.8,  0.22, -51.8,  0.40), vec4(  2.9,  0.22, -52.6,  0.20),
  vec4( -2.6,  0.22, -50.4, -0.50), vec4(  0.6,  0.22, -49.0,  0.10),
  vec4( -1.5,  2.02, -60.5,  0.05), vec4(  0.9,  2.04, -60.8,  0.30),
  vec4(  2.2,  0.82, -72.6,  0.00), vec4( -2.0,  1.07, -71.2, -0.30),
  vec4(  9.8,  0.22, -46.4, -0.50), vec4(  8.0,  1.20, -42.5,  0.70),
  vec4( -8.2,  1.20, -41.2, -0.60), vec4( 22.0,  1.20, -36.5,  0.80),
  vec4(  1.4, 91.20, -13.4,  0.30), vec4( -2.2, 91.20, -14.2, -0.40),
  vec4(  6.2, 91.20, -12.4,  0.80), vec4(-10.2, 91.20, -12.6, -0.30)
);
float personScale(int idx) {
  return 0.92 + 0.16 * fract(sin(float(idx) * 12.3 + 1.7) * 43.7);
}

float personOne(vec3 p, int idx) {
  vec4 pp = PEOPLE[idx];
  float s = personScale(idx);
  vec3 q = rotY(p - vec3(pp.x, pp.y, pp.z), pp.w) / s;
  float bound = sdBox(q - vec3(0.0, 0.95, 0.0), vec3(0.60, 1.15, 0.60));
  if (bound > 0.5) return bound * s;

  float d = sdCappedConeY(q, 0.04, 1.18, 0.285, 0.175);
  // Slightly fuller robe hem at the back.
  d = smin(d, sdEllipsoid(q - vec3(0.0, 0.75, -0.03), vec3(0.24, 0.52, 0.22)), 0.08);
  d = smin(d, sdEllipsoid(q - vec3(0.0, 1.30, 0.0), vec3(0.245, 0.20, 0.155)), 0.06);
  d = min(d, sdEllipsoid(q - vec3(0.0, 1.62, 0.015), vec3(0.108, 0.135, 0.115)));
  // Head cloth or cap.
  float cap = hash12(vec2(float(idx), 4.4));
  if (cap > 0.25) {
    d = smin(d, sdEllipsoid(q - vec3(0.0, 1.695, -0.02), vec3(0.132, 0.095, 0.136)), 0.035);
  }
  // Arms, slightly swung.
  float swing = sin(float(idx) * 2.1) * 0.22;
  d = smin(d, sdCapsule(q, vec3(-0.23, 1.40, 0.0), vec3(-0.285, 0.92, swing), 0.060), 0.04);
  d = smin(d, sdCapsule(q, vec3( 0.23, 1.40, 0.0), vec3( 0.285, 0.92, -swing), 0.060), 0.04);
  // A carried bundle or water jar on some figures.
  if (cap < 0.32) {
    d = min(d, sdEllipsoid(q - vec3(0.25, 1.47, -0.05), vec3(0.17, 0.21, 0.17)));
  }
  return d * s * 0.85;
}

float peopleField(vec3 p) {
  int best = 0;
  float bd = 1e5;
  for (int i = 0; i < N_PEOPLE; i++) {
    vec3 c = vec3(PEOPLE[i].x, PEOPLE[i].y + 1.0, PEOPLE[i].z);
    float dd = length(p - c);
    if (dd < bd) { bd = dd; best = i; }
  }
  if (bd > 3.2) return bd - 1.25;
  return personOne(p, best);
}

// -----------------------------------------------------------------------------
// Scene composition
// -----------------------------------------------------------------------------
float environmentSDF(vec3 p) {
  float d = terrainSDF(p);
  d = min(d, waterSDF(p));
  d = min(d, bridgeSDF(p));
  d = min(d, palmField(p));
  d = min(d, citySDF(p));
  d = min(d, peopleField(p));
  return d;
}

float mapScene(vec3 p) {
  float env = environmentSDF(p);
  float tower = towerSDF(p, 1.0);
  return min(env, tower);
}

float mapShadow(vec3 p) {
  // Objects only: the terrain itself never occludes a shadow ray cast toward
  // the sun, and omitting a flat ground plane keeps distant valleys from
  // self-shadowing below sea level.
  float d = 1e5;
  d = min(d, bridgeSDF(p));
  if (length(p.xz) > 38.0) d = min(d, palmShadowField(p));
  float r = length(p.xz);
  if (p.y < 13.0 && p.z > -44.0 && r > 48.0 && r < 132.0) d = min(d, citySDF(p));
  d = min(d, towerSDF(p, 0.0));
  return d;
}

// -----------------------------------------------------------------------------
// Sky and atmosphere
// -----------------------------------------------------------------------------
vec3 skyColor(vec3 rd) {
  float up = clamp(rd.y, 0.0, 1.0);
  float h = pow(up, 0.42);
  vec3 col = mix(uSkyHorizon, uSkyZenith, h);

  float sunAmount = max(dot(rd, uSunDir), 0.0);
  col += uSunColor * pow(sunAmount, 8.0) * 0.14;
  col += uSunColor * pow(sunAmount, 70.0) * 0.38;
  col += uSunColor * pow(sunAmount, 1400.0) * 14.0;

  // Broad desert dust haze hugging the horizon.
  float horizon = 1.0 - smoothstep(0.0, 0.17, up);
  col = mix(col, mix(uSkyHorizon, vec3(0.62, 0.46, 0.31), 0.34) * 0.96, horizon * 0.34);

  // Layered fair-weather cloud deck.
  if (rd.y > 0.012) {
    vec2 cuv = rd.xz / (rd.y + 0.16) * 0.48 + vec2(1.3, 0.4);
    float base = fbm(vec3(cuv, 4.2), 4);
    float detail = fbm(vec3(cuv * 2.8 + 3.1, 8.7), 3);
    float dens = base + detail * 0.24 - 0.020;
    float cloud = smoothstep(0.495, 0.605, dens);
    cloud *= smoothstep(0.015, 0.12, rd.y);
    if (cloud > 0.002) {
      vec2 sunUv = normalize(uSunDir.xz + vec2(1e-4)) * 0.14;
      float litSample = fbm(vec3(cuv + sunUv, 4.2), 3);
      float lit = clamp(0.54 + (base - litSample) * 4.6, 0.08, 1.0);
      vec3 cloudDark = mix(uSkyZenith * 1.10, uSkyHorizon * 0.48, 0.32) * 0.82 + vec3(0.025, 0.028, 0.032);
      vec3 cloudLit = uSunColor * 1.12 + uSkyHorizon * 0.46 + vec3(0.10);
      vec3 ccol = mix(cloudDark, cloudLit, lit);
      ccol = mix(ccol, uSkyHorizon, 0.22 * (1.0 - up));
      col = mix(col, ccol, cloud * 0.93);
    }
  }

  // Distant Zagros ridgeline, lost in dust.
  if (rd.y > -0.02 && rd.y < 0.15) {
    float az = atan(rd.z, rd.x);
    float ridge = 0.024 + 0.017 * sin(az * 1.7 + 0.4) + 0.010 * sin(az * 4.1 + 1.3)
                + 0.008 * sin(az * 9.0 + 0.2) + 0.007 * vnoise(vec3(az * 1.8, 2.7, 0.0));
    ridge *= 0.55 + 0.55 * smoothstep(-0.6, 0.9, cos(az - 0.8));
    float mask = smoothstep(ridge, ridge + 0.006, rd.y);
    vec3 mont = mix(uSkyHorizon * 0.82, vec3(0.26, 0.27, 0.30), 0.34);
    col = mix(mont, col, mask);
  }
  return col;
}

vec3 hazeColor(vec3 rd) {
  vec3 h = mix(uSkyHorizon, uSkyZenith, 0.10);
  float s = max(dot(rd, uSunDir), 0.0);
  vec3 dust = vec3(0.50, 0.365, 0.245);
  return mix(h, dust, 0.34) * 0.92 + uSunColor * (0.04 + 0.08 * pow(s, 5.0));
}

// -----------------------------------------------------------------------------
// Procedural masonry helpers
// -----------------------------------------------------------------------------
vec3 brickInfo(vec2 uv, vec2 size) {
  vec2 bp = uv / size;
  float row = floor(bp.y);
  bp.x += 0.5 * mod(row, 2.0);
  vec2 id = floor(bp);
  vec2 f = fract(bp);
  vec2 fw = fwidth(bp);
  vec2 w = vec2(0.04, 0.06) + fw * 1.25;
  float faceX = smoothstep(0.0, w.x, f.x) * smoothstep(0.0, w.x, 1.0 - f.x);
  float faceY = smoothstep(0.0, w.y, f.y) * smoothstep(0.0, w.y, 1.0 - f.y);
  float face = faceX * faceY;
  float fade = clamp(1.0 - 2.2 * max(fw.x, fw.y), 0.0, 1.0);
  float tone = mix(0.5, hash12(id + 3.1), fade);
  float tone2 = mix(0.5, hash12(id + 17.3), fade);
  return vec3(tone, 1.0 - face, tone2);
}

float brickFaceAt(vec2 uv, vec2 size, vec2 w) {
  vec2 bp = uv / size;
  float row = floor(bp.y);
  bp.x += 0.5 * mod(row, 2.0);
  vec2 f = fract(bp);
  float fx = smoothstep(0.0, w.x, f.x) * smoothstep(0.0, w.x, 1.0 - f.x);
  float fy = smoothstep(0.0, w.y, f.y) * smoothstep(0.0, w.y, 1.0 - f.y);
  return fx * fy;
}

vec3 brickBump(vec3 n, vec2 uv, vec2 size, vec3 T, vec3 B, float strength) {
  vec2 bp = uv / size;
  vec2 fw = fwidth(bp);
  vec2 w = vec2(0.04, 0.06) + fw * 1.25;
  float e = 0.008;
  float h0 = brickFaceAt(uv, size, w);
  float hu = brickFaceAt(uv + vec2(e, 0.0), size, w);
  float hv = brickFaceAt(uv + vec2(0.0, e), size, w);
  float gx = (hu - h0) / e;
  float gy = (hv - h0) / e;
  float fade = clamp(1.0 - 2.0 * max(fw.x, fw.y), 0.0, 1.0);
  vec3 g = T * gx + B * gy;
  g -= n * dot(g, n);
  return normalize(n - g * strength * fade);
}

vec3 detailNormal(vec3 n, vec3 p, float frequency, float strength) {
  const float e = 0.04;
  float h0 = vnoise(p * frequency);
  vec3 grad = vec3(
    vnoise((p + vec3(e, 0.0, 0.0)) * frequency) - h0,
    vnoise((p + vec3(0.0, e, 0.0)) * frequency) - h0,
    vnoise((p + vec3(0.0, 0.0, e)) * frequency) - h0
  ) / e;
  grad -= n * dot(grad, n);
  return normalize(n - grad * strength);
}

// -----------------------------------------------------------------------------
// Materials
// -----------------------------------------------------------------------------
const vec3 BRICK_A = vec3(0.085, 0.036, 0.016);
const vec3 BRICK_B = vec3(0.195, 0.090, 0.043);
const vec3 MORTAR = vec3(0.215, 0.155, 0.100);
const vec3 DUST = vec3(0.225, 0.158, 0.096);
const vec3 GLAZE_BLUE_A = vec3(0.006, 0.016, 0.075);
const vec3 GLAZE_BLUE_B = vec3(0.014, 0.044, 0.185);
const vec3 GLAZE_TURQ = vec3(0.012, 0.092, 0.112);
const vec3 GLAZE_GOLD = vec3(0.300, 0.178, 0.034);
const vec3 GLAZE_CREAM = vec3(0.250, 0.190, 0.118);

vec3 bakedBrickColor(vec3 p, vec3 n, vec2 uv, vec3 T, vec3 B, inout vec3 nOut, float bump) {
  vec2 size = vec2(0.68, 0.19);
  vec3 bi = brickInfo(uv, size);
  float tone = bi.x;
  float mortar = bi.y;
  float tone2 = bi.z;
  vec3 c = mix(BRICK_A, BRICK_B, tone);
  float clinker = smoothstep(0.84, 0.95, tone2) * (1.0 - mortar);
  c = mix(c, BRICK_A * 0.55, clinker * 0.72);
  float pale = smoothstep(0.90, 0.995, tone) * (1.0 - mortar);
  c = mix(c, BRICK_B * 1.16, pale * 0.42);
  float grain = fbm(p * 5.5 + 3.0, 3);
  c *= 0.82 + 0.34 * grain;

  // Wide, vertical weathering streaks and salt bloom.
  float streak = smoothstep(0.52, 0.84, fbm(vec3(uv.x * 0.45, uv.y * 0.055, p.y * 0.02), 3));
  c *= mix(1.0, 0.70, streak * 0.55);
  float salt = smoothstep(0.68, 0.90, fbm(p * 0.33 + 11.0, 3));
  c = mix(c, c * 1.16 + vec3(0.035, 0.030, 0.022), salt * 0.28);

  c = mix(c, MORTAR, mortar * 0.86);
  // Wind-blown dust settles on upward-facing ledges.
  float dust = smoothstep(0.35, 0.85, n.y + 0.2 * fbm(p * 0.8, 2));
  c = mix(c, DUST, dust * 0.42);
  // Sand splash on the lowest courses.
  c = mix(c, DUST * 0.92, smoothstep(4.0, 0.4, p.y) * 0.22);

  if (bump > 0.0) {
    nOut = brickBump(nOut, uv, size, T, B, bump);
    nOut = detailNormal(nOut, p, 9.0, 0.004 * bump);
  }
  return c;
}

vec3 glazedBrickColor(vec2 uv, vec3 T, vec3 B, inout vec3 nOut, float bump, float weathering) {
  vec2 size = vec2(0.33, 0.15);
  vec3 bi = brickInfo(uv, size);
  vec3 c = mix(GLAZE_BLUE_A, GLAZE_BLUE_B, bi.x);
  c *= 0.84 + 0.28 * fbm(vec3(uv * 1.7, 4.1), 2);
  c = mix(c, vec3(0.010, 0.013, 0.022), bi.y * 0.62);
  c = mix(c, DUST * 0.85, weathering * 0.14);
  if (bump > 0.0) {
    nOut = brickBump(nOut, uv, size, T, B, bump * 0.6);
  }
  return c;
}

vec3 glazeWeather(vec3 c, vec3 p, float amount) {
  float dust = smoothstep(0.40, 0.84, fbm(p * 0.42 + 2.0, 3));
  float streak = smoothstep(0.52, 0.90, fbm(vec3(p.x * 0.75, p.y * 0.11, p.z * 0.75), 3));
  c = mix(c, c * 0.62 + DUST * 0.26, dust * amount);
  c *= mix(1.0, 0.74, streak * amount * 0.75);
  return c;
}

// A stylised striding lion in glazed relief for the gate towers.
float lionRelief(vec2 q) {
  // q: x forward, y up, roughly 3.2 m long and 2.2 m tall.
  float d = sdEllipsoid(vec3(q - vec2(0.05, 0.10), 0.0), vec3(0.62, 0.27, 0.30));
  d = smin(d, sdEllipsoid(vec3(q - vec2(0.62, 0.32), 0.0), vec3(0.28, 0.32, 0.28)), 0.12);
  d = smin(d, sdEllipsoid(vec3(q - vec2(0.92, 0.56), 0.0), vec3(0.24, 0.22, 0.22)), 0.08);
  d = smin(d, sdCapsule(vec3(q, 0.0), vec3(0.98, 0.68, 0.0), vec3(1.22, 0.48, 0.0), 0.13), 0.08);
  // Front legs, one advanced.
  d = smin(d, sdCapsule(vec3(q, 0.0), vec3(0.62, -0.08, 0.0), vec3(0.80, -0.65, 0.0), 0.115), 0.08);
  d = smin(d, sdCapsule(vec3(q, 0.0), vec3(0.52, -0.10, 0.0), vec3(0.34, -0.66, 0.0), 0.105), 0.08);
  d = smin(d, sdCapsule(vec3(q, 0.0), vec3(0.82, -0.63, 0.0), vec3(0.96, -0.70, 0.0), 0.10), 0.08);
  d = smin(d, sdCapsule(vec3(q, 0.0), vec3(0.34, -0.64, 0.0), vec3(0.45, -0.70, 0.0), 0.095), 0.08);
  // Hind legs.
  d = smin(d, sdCapsule(vec3(q, 0.0), vec3(-0.38, -0.05, 0.0), vec3(-0.54, -0.64, 0.0), 0.13), 0.08);
  d = smin(d, sdCapsule(vec3(q, 0.0), vec3(-0.52, -0.05, 0.0), vec3(-0.86, -0.62, 0.0), 0.12), 0.08);
  d = smin(d, sdCapsule(vec3(q, 0.0), vec3(-0.54, -0.62, 0.0), vec3(-0.42, -0.69, 0.0), 0.105), 0.08);
  d = smin(d, sdCapsule(vec3(q, 0.0), vec3(-0.86, -0.60, 0.0), vec3(-0.74, -0.69, 0.0), 0.10), 0.08);
  // Tail curling over the back.
  d = smin(d, sdCapsule(vec3(q, 0.0), vec3(-0.55, 0.18, 0.0), vec3(-0.92, 0.44, 0.0), 0.055), 0.06);
  d = smin(d, sdCapsule(vec3(q, 0.0), vec3(-0.92, 0.44, 0.0), vec3(-1.04, 0.10, 0.0), 0.05), 0.06);
  return d;
}

void gatePanelColor(vec3 p, vec3 n, vec3 T, vec3 B, vec2 uv, out vec3 c, out float glaze) {
  float yl = p.y - BASE_Y;
  float depth = p.z + 43.3;
  // Tunnel and cedar doors.
  if (depth > 0.28 && abs(p.x) < 4.1 && yl < 12.7 && p.z < -38.6) {
    if (depth > 3.72) {
      float band = step(0.86, fract(yl / 1.42 + 0.1));
      float seam = smoothstep(0.055, 0.0, abs(p.x));
      float stud = smoothstep(0.16, 0.07, length(vec2(fract(p.x / 0.82 + 0.5) - 0.5, fract(yl / 0.70 + 0.5) - 0.5) * vec2(0.82, 0.70)));
      vec3 wood = mix(vec3(0.060, 0.026, 0.011), vec3(0.135, 0.062, 0.026), fbm(vec3(p.x * 3.2, yl * 0.45, 2.0), 3));
      c = mix(wood, vec3(0.30, 0.19, 0.062), band * 0.84);
      c = mix(c, vec3(0.42, 0.285, 0.10), stud * 0.68 * (1.0 - band));
      c = mix(c, vec3(0.010, 0.007, 0.005), seam * 0.85);
      glaze = 0.0;
      return;
    }
    // Inside of the gate passage: deep blue glazed brick with a turquoise band.
    c = glazedBrickColor(uv, T, B, n, 0.25, 0.0) * 0.55;
    float band = smoothstep(0.16, 0.0, abs(yl - 6.4));
    c = mix(c, GLAZE_TURQ * 0.50, band * 0.62);
    glaze = 1.0;
    return;
  }

  // Lapis-blue glazed brick ground.
  vec3 blue = glazedBrickColor(uv, T, B, n, 0.35, 0.14);
  c = blue;
  glaze = 1.0;

  // Clean turquoise framing rails.
  float rails = smoothstep(0.10, 0.03, abs(yl - 12.95)) + smoothstep(0.085, 0.025, abs(yl - 13.38))
              + smoothstep(0.085, 0.025, abs(yl - 0.42)) + smoothstep(0.07, 0.02, abs(yl - 0.74));
  c = mix(c, GLAZE_TURQ, clamp(rails, 0.0, 1.0) * 0.88);
  // Cream rails bounding the main blue field.
  float railsC = smoothstep(0.075, 0.02, abs(yl - 12.72)) + smoothstep(0.065, 0.02, abs(yl - 0.94));
  c = mix(c, GLAZE_CREAM, clamp(railsC, 0.0, 1.0) * 0.75);

  // Crenellated frieze along the roofline: cream merlons with gold cores.
  if (yl > 13.45 && yl < 14.12 && abs(n.z) > 0.5) {
    float px = fract(p.x / 1.18 + 0.5);
    float halfW = 0.36 - 0.15 * smoothstep(0.0, 1.0, abs(yl - 13.79) / 0.33);
    float crenel = step(abs(px - 0.5), halfW) * step(abs(yl - 13.79), 0.32);
    c = mix(c, GLAZE_CREAM, crenel);
    float core = step(abs(px - 0.5), halfW * 0.42) * step(abs(yl - 13.79), 0.18);
    c = mix(c, GLAZE_GOLD, core);
  }
  // Coping of the crenellations.
  if ((yl > 14.16 || n.y > 0.6) && abs(n.z) > 0.3) {
    c = mix(glazedBrickColor(uv, T, B, n, 0.25, 0.15), GLAZE_CREAM * 0.8, 0.45);
  }

  if (abs(n.z) > 0.55 && p.z < -42.8) {
    float ax = abs(p.x);
    bool inArch = false;
    // Arch surround: segmented cream and gold voussoirs, framed in turquoise.
    if (yl > 7.8) {
      float rr = length(vec2(p.x, yl - 7.8));
      if (rr > 3.5 && rr < 4.36) {
        float ang = atan(yl - 7.8, p.x);
        float seg = floor((ang + PI * 0.5) / (PI * 0.5) * 13.0 + 0.5);
        vec3 vc = mix(GLAZE_CREAM, GLAZE_GOLD, mod(seg, 2.0)) * (0.88 + 0.14 * fbm(vec3(uv * 2.1, 7.0), 2));
        vc *= 0.80 + 0.20 * smoothstep(4.38, 4.22, rr);
        float joint = smoothstep(0.055, 0.0, abs(fract((ang + PI * 0.5) / (PI * 0.5) * 13.0 + 0.5) - 0.5));
        vc = mix(vc, GLAZE_BLUE_A * 1.8, joint * 0.55);
        if (rr > 4.28) vc = GLAZE_TURQ;
        c = vc;
        inArch = true;
      } else if (rr >= 4.36 && rr < 4.54) {
        c = GLAZE_TURQ;
        inArch = true;
      }
    } else if (ax > 3.5) {
      float jw = ax - 3.5;
      if (jw < 0.86) {
        float seg = floor(yl / 0.62 + 0.5);
        vec3 vc = mix(GLAZE_CREAM, GLAZE_GOLD, mod(seg, 2.0) * 0.85) * (0.88 + 0.14 * fbm(vec3(uv * 2.0, 3.0), 2));
        float joint = smoothstep(0.055, 0.0, abs(fract(yl / 0.62 + 0.5) - 0.5));
        vc = mix(vc, GLAZE_BLUE_A * 1.8, joint * 0.55);
        if (jw > 0.78) vc = GLAZE_TURQ;
        c = vc;
        inArch = true;
      } else if (jw < 1.04) {
        c = GLAZE_TURQ;
        inArch = true;
      }
    }

    if (!inArch) {
      // Spandrel rosettes, two per side.
      for (int s = -1; s <= 1; s += 2) {
        for (int r = 0; r < 2; r++) {
          vec2 dq = vec2(p.x - float(s) * 5.95, yl - (8.85 + float(r) * 2.35));
          float rad = length(dq);
          if (rad < 0.95) {
            float a = atan(dq.y, dq.x);
            float petals = 0.5 + 0.5 * cos(a * 8.0);
            float rosette = smoothstep(0.67, 0.59, rad) * smoothstep(0.20, 0.28, rad + petals * 0.20);
            float centre = smoothstep(0.25, 0.18, rad);
            c = mix(c, GLAZE_CREAM, rosette);
            c = mix(c, GLAZE_GOLD, centre);
            c = mix(c, GLAZE_TURQ, smoothstep(0.085, 0.035, abs(rad - 0.78)) * 0.88);
          }
        }
      }
      // Vertical jamb panels: turquoise border rails with cream lozenges.
      float panel = step(4.78, ax) * step(ax, 7.62) * step(yl, 12.3);
      if (panel > 0.5) {
        float edge = smoothstep(0.10, 0.03, abs(ax - 4.86)) + smoothstep(0.10, 0.03, abs(ax - 7.54));
        c = mix(c, GLAZE_TURQ, clamp(edge, 0.0, 1.0) * 0.82);
        float cx = ax - 6.20;
        float cy = mod(yl + 1.2, 2.55) - 1.275;
        float loz = abs(cx) / 0.42 + abs(cy) / 0.82;
        c = mix(c, GLAZE_CREAM, smoothstep(1.0, 0.91, loz));
        c = mix(c, GLAZE_GOLD, smoothstep(0.32, 0.19, loz));
      }
    }
    c = glazeWeather(c, p, 0.34);
    return;
  }

  // Side returns and tower faces: glazed brick with turquoise bands and lions.
  if (abs(n.x) > 0.55 && abs(p.z + 41.2) < 3.2) {
    float sgn = sign(n.x);
    float bands = smoothstep(0.11, 0.03, abs(mod(yl + 0.2, 5.6) - 0.35));
    c = mix(c, GLAZE_TURQ, bands * 0.72);
    float panel = mod(yl + 0.2, 5.6);
    vec2 lq2 = vec2((p.z + 41.2) * sgn * 0.70, (panel - 3.0) * 0.86);
    float lion = lionRelief(lq2);
    float lionMask = smoothstep(0.07, -0.03, lion);
    if (yl > 0.9 && yl < 12.4) {
      c = mix(c, mix(GLAZE_CREAM, GLAZE_GOLD, 0.30), lionMask * 0.93);
      float inner = smoothstep(0.04, -0.08, lionRelief(lq2 + vec2(-0.07, 0.02)));
      c = mix(c, GLAZE_GOLD * 0.9, lionMask * (1.0 - inner) * 0.32);
    }
    if (yl > 13.45 && yl < 14.12) {
      float px = fract((p.z + 41.2) / 1.18 + 0.5);
      float halfW = 0.36 - 0.15 * smoothstep(0.0, 1.0, abs(yl - 13.79) / 0.33);
      float crenel = step(abs(px - 0.5), halfW) * step(abs(yl - 13.79), 0.32);
      c = mix(c, GLAZE_CREAM, crenel * 0.9);
      c = mix(c, GLAZE_GOLD, step(abs(px - 0.5), halfW * 0.42) * step(abs(yl - 13.79), 0.18) * 0.9);
    }
    if (yl > 14.16 || n.y > 0.6) {
      c = mix(glazedBrickColor(uv, T, B, n, 0.25, 0.15), GLAZE_CREAM * 0.8, 0.45);
    }
    c = glazeWeather(c, p, 0.34);
  }
}

void materialAt(vec3 p, vec3 n, out vec3 albedo, out float roughness, out float metalness, out float glaze, out bool water, out bool foliage, out bool wood) {
  albedo = DUST * 0.8;
  roughness = 0.85;
  metalness = 0.0;
  glaze = 0.0;
  water = false;
  foliage = false;
  wood = false;

  float r = length(p.xz);
  float theta = atan(p.z, p.x);
  float phase = theta < 0.0 ? theta / TAU + 1.0 : theta / TAU;

  // Townsfolk: linen and dyed wool robes, headcloths, skin.
  if (p.y > 0.2 && p.y < 94.0) {
    int pb = 0;
    float pbd = 1e5;
    for (int i = 0; i < N_PEOPLE; i++) {
      vec3 pc = vec3(PEOPLE[i].x, PEOPLE[i].y + 1.0, PEOPLE[i].z);
      float dd = length(p - pc);
      if (dd < pbd) { pbd = dd; pb = i; }
    }
    if (pbd < 1.60) {
      vec4 pp = PEOPLE[pb];
      float ps = personScale(pb);
      vec3 q = rotY(p - vec3(pp.x, pp.y, pp.z), pp.w) / ps;
      float rad = length(q.xz);
      if (q.y > 0.03 && q.y < 1.95 && rad < 0.52) {
        float capH = hash12(vec2(float(pb), 4.4));
        if (q.y > 1.50) {
          if (capH > 0.25 && (q.y > 1.655 || q.z < -0.015)) {
            float ch = hash12(vec2(float(pb), 6.1));
            vec3 hc = ch < 0.4 ? vec3(0.30, 0.245, 0.16) : (ch < 0.72 ? vec3(0.09, 0.115, 0.20) : vec3(0.28, 0.16, 0.08));
            hc *= 0.82 + 0.24 * fbm(p * 8.0, 2);
            albedo = hc;
            roughness = 0.86;
          } else {
            albedo = vec3(0.22, 0.118, 0.060) * (0.88 + 0.20 * fbm(p * 7.0, 2));
            roughness = 0.62;
          }
          return;
        }
        float hue = hash12(vec2(float(pb), 8.8));
        vec3 cl;
        if (hue < 0.32) cl = vec3(0.305, 0.255, 0.175);
        else if (hue < 0.54) cl = vec3(0.245, 0.060, 0.040);
        else if (hue < 0.74) cl = vec3(0.060, 0.085, 0.180);
        else if (hue < 0.88) cl = vec3(0.300, 0.190, 0.060);
        else cl = vec3(0.355, 0.295, 0.195);
        float ang = atan(q.z, q.x);
        float folds = 0.5 + 0.5 * sin(ang * 11.0 + q.y * 2.0);
        cl *= 0.80 + 0.28 * folds;
        float stripe = smoothstep(0.055, 0.02, abs(q.y - 1.23)) + smoothstep(0.06, 0.02, abs(q.y - 0.30)) * 0.65;
        cl = mix(cl, cl * vec3(0.48, 0.40, 0.34), clamp(stripe, 0.0, 1.0) * 0.62);
        float belt = smoothstep(0.045, 0.015, abs(q.y - 1.01));
        cl = mix(cl, vec3(0.095, 0.060, 0.032), belt * 0.70);
        if (capH < 0.32 && q.x > 0.21 && q.y > 1.28) cl = vec3(0.195, 0.125, 0.058);
        albedo = cl;
        roughness = 0.86;
        return;
      }
    }
  }

  // Water surface.
  if (abs(p.y - WATER_Y) < 0.08 && abs(p.z - canalCenter(p.x)) < canalHalfWidth(p.x)) {
    water = true;
    return;
  }

  // Bridge masonry.
  if (abs(p.x) < 5.4 && p.z > -78.0 && p.z < -47.0 && p.y > -2.8 && p.y < 5.5) {
    float top = bridgeDeckY(p.z);
    if (p.y > top - 0.06) {
      vec2 uv = vec2(abs(p.x) < 4.5 ? p.x + 0.4 : p.x, p.z);
      vec3 bi = brickInfo(uv, vec2(1.1, 0.62));
      albedo = mix(vec3(0.14, 0.10, 0.06), vec3(0.24, 0.19, 0.125), bi.x);
      albedo *= 0.82 + 0.28 * fbm(p * 2.6, 3);
      albedo = mix(albedo, vec3(0.05, 0.036, 0.023), bi.y * 0.65);
      roughness = 0.8;
    } else {
      vec2 uv = (abs(n.x) > 0.5) ? vec2(p.z, p.y) : vec2(p.x, p.y);
      vec3 bi = brickInfo(uv, vec2(1.25, 0.55));
      albedo = mix(vec3(0.165, 0.125, 0.075), vec3(0.27, 0.215, 0.145), bi.x);
      albedo *= 0.82 + 0.30 * fbm(p * 1.8 + 7.0, 3);
      albedo = mix(albedo, vec3(0.075, 0.06, 0.042), bi.y * 0.72);
      albedo *= mix(1.0, 0.62, smoothstep(WATER_Y + 1.2, WATER_Y - 0.2, p.y));
      roughness = 0.86;
    }
    return;
  }

  // Date palms: ringed trunks and crowns of arching fronds.
  if (p.y > 0.15 && r > 12.0 && p.y < 20.0) {
    int best = 0;
    float bestD = 1e5;
    for (int i = 0; i < N_PALMS; i++) {
      float hb = length(p.xz - PALMS[i].xy);
      if (hb < bestD) { bestD = hb; best = i; }
    }
    if (bestD < 8.2 && palmOne(p, best) < 0.24) {
      vec4 pd = PALMS[best];
      vec3 q = p - vec3(pd.x, 0.06, pd.y);
      float h = pd.z;
      float ph = pd.w;
      vec2 lean = palmLean(ph);
      float t = clamp(q.y / h, 0.0, 1.0);
      vec2 tq = q.xz - lean * t * t * 2.3;
      float trunkR = length(tq);
      vec2 crown = lean * 2.3;
      vec3 c = vec3(q.x - crown.x, q.y - h, q.z - crown.y);
      if (trunkR < 0.82 && q.y < h + 0.35) {
        float band = floor(q.y * 2.15);
        float ring = fract(q.y * 2.15);
        float ra = hash12(vec2(band, ph * 11.0));
        vec3 tc = mix(vec3(0.045, 0.034, 0.025), vec3(0.115, 0.086, 0.056), ra);
        tc *= 0.74 + 0.34 * smoothstep(0.0, 0.55, ring) * smoothstep(1.0, 0.70, ring);
        tc = mix(tc, vec3(0.105, 0.080, 0.052), smoothstep(h - 1.5, h, q.y) * 0.35);
        tc *= 0.86 + 0.24 * fbm(vec3(q.x * 8.0, q.y * 3.0, q.z * 8.0), 2);
        albedo = tc;
        roughness = 0.9;
        return;
      }
      if (length(c) < 8.2 && c.y > -3.6) {
        float ang = atan(c.z, c.x);
        float fid = floor((ang + PI) / TAU * 14.0 + 0.5);
        float fr = hash12(vec2(fid, ph * 17.0));
        float rr = length(c.xz);
        vec3 lc = mix(vec3(0.036, 0.062, 0.020), vec3(0.108, 0.122, 0.040), fr);
        lc = mix(lc, vec3(0.135, 0.112, 0.048), smoothstep(2.8, 4.5, rr) * 0.50);
        lc = mix(lc, lc * 0.46, smoothstep(0.3, -2.1, c.y) * 0.64);
        lc *= 0.88 + 0.24 * fbm(p * 5.5, 2);
        albedo = lc;
        roughness = 0.66;
        foliage = true;
        return;
      }
    }
  }

  // Banners on the gate towers.
  if (p.y > 19.7 && p.y < 23.95 && p.z < -43.5 && p.z > -45.4 && abs(abs(p.x) - 10.15) < 1.35) {
    float cx = p.x > 0.0 ? 10.15 : -10.15;
    float xo = p.x - cx;
    float baseZ = -44.72;
    if (p.y > 23.50) {
      albedo = vec3(0.55, 0.35, 0.085) * (0.84 + 0.25 * fbm(p * 4.0, 2));
      roughness = 0.25;
      metalness = 0.82;
      return;
    }
    if (abs(p.z - baseZ) < 0.16) {
      vec3 wc = mix(vec3(0.050, 0.030, 0.016), vec3(0.115, 0.070, 0.034), fbm(vec3(p.x * 12.0, p.y * 2.0, p.z * 12.0), 2));
      albedo = wc;
      roughness = 0.78;
      return;
    }
    float wave = 0.11 * sin(p.y * 2.4 + (p.x > 0.0 ? 1.7 : 0.0)) + 0.055 * sin(xo * 4.6 + p.y * 1.1 + (p.x > 0.0 ? 1.0 : 0.0));
    float zc = baseZ - 0.15 + wave;
    if (abs(p.z - zc) < 0.18 && abs(xo) < 0.82 && p.y > 19.7 && p.y < 23.35) {
      vec3 cloth = mix(vec3(0.150, 0.022, 0.040), vec3(0.230, 0.040, 0.055), fbm(vec3(p.x * 5.0, p.y * 2.2, 2.0), 3));
      float weave = 0.5 + 0.5 * sin(p.x * 34.0 + p.y * 5.0) * sin(p.y * 34.0);
      cloth *= 0.86 + 0.18 * weave;
      float border = smoothstep(0.13, 0.04, abs(abs(xo) - 0.62)) + smoothstep(0.12, 0.04, abs(p.y - 20.42));
      cloth = mix(cloth, vec3(0.46, 0.30, 0.075), clamp(border, 0.0, 1.0) * 0.86);
      float rad = length(vec2(xo, p.y - 21.85));
      if (rad < 0.42) {
        vec2 sc = vec2(xo / 0.30, (p.y - 20.55) / 0.72);
        float wp = abs(sc.x) + abs(sc.y);
        vec3 emblem = mix(vec3(0.46, 0.30, 0.075), vec3(0.25, 0.20, 0.11), smoothstep(0.55, 0.85, wp));
        cloth = mix(cloth, emblem, smoothstep(0.40, 0.31, rad));
      }
      albedo = cloth;
      roughness = 0.82;
      return;
    }
    albedo = vec3(0.07, 0.045, 0.026);
    roughness = 0.8;
    return;
  }

  // Summit timber hoist.
  if (p.y > TOP_Y + 0.32 && p.y < TOP_Y + 9.4 && p.x > -15.8 && p.x < -2.0 && p.z > -16.2 && p.z < -10.55) {
    vec3 q = p - vec3(-12.0, TOP_Y, -13.5);
    if (q.x > 7.2 && q.x < 8.9 && q.y > 2.55 && q.y < 3.98 && q.z > 1.5 && q.z < 2.85) {
      vec3 bc = mix(vec3(0.17, 0.135, 0.088), vec3(0.28, 0.225, 0.155), fbm(p * 2.2 + 3.0, 3));
      float joint = smoothstep(0.05, 0.015, abs(fract((q.y - 2.6) / 0.32 + 0.5) - 0.5));
      bc = mix(bc, bc * 0.66, joint * 0.6);
      bc = mix(bc, DUST * 0.9, smoothstep(0.2, 0.85, n.y) * 0.25);
      albedo = bc;
      roughness = 0.86;
      return;
    }
    if (abs(q.x - 8.05) < 0.16 && abs(q.z - 2.17) < 0.16 && q.y > 3.7 && q.y < 8.6) {
      float twist = 0.5 + 0.5 * sin((q.y + atan(q.z - 2.17, q.x - 8.05) * 0.12) * 42.0);
      albedo = mix(vec3(0.14, 0.105, 0.060), vec3(0.24, 0.19, 0.115), twist);
      roughness = 0.9;
      return;
    }
    vec3 wc = mix(vec3(0.052, 0.031, 0.016), vec3(0.125, 0.078, 0.039), fbm(vec3(p.x * 2.0, p.y * 9.0, p.z * 2.0), 3));
    float grain = 0.5 + 0.5 * sin(p.x * 17.0 + p.z * 13.0 + p.y * 3.0);
    wc *= 0.82 + 0.26 * grain;
    wc = mix(wc, DUST * 0.8, smoothstep(0.1, 0.8, n.y) * 0.22);
    albedo = wc;
    roughness = 0.8;
    wood = true;
    return;
  }

  // Summit shrine.
  if (p.y > TOP_Y - 0.1 && abs(p.x) < 10.6 && abs(p.z) < 11.0) {
    vec3 q = p - vec3(0.0, TOP_Y, 0.0);
    vec3 T = normalize(vec3(-n.z, 0.0, n.x));
    vec3 B = vec3(0.0, 1.0, 0.0);

    // Gilded spires on the upper corners.
    if (q.y > 14.32 && abs(abs(q.x) - 4.18) < 0.62 && abs(abs(q.z) - 4.18) < 0.62) {
      albedo = vec3(0.62, 0.40, 0.105) * (0.82 + 0.28 * fbm(p * 2.4, 2));
      roughness = 0.22;
      metalness = 0.88;
      return;
    }

    // Glazed front portal.
    if (q.z < -8.72 && abs(q.x) < 4.15 && q.y < 8.25) {
      float arch = sdArch2D(vec2(q.x, q.y), 1.55, 3.55, 1.55);
      if (q.z > -8.95 && arch < 0.12) {
        float band = step(0.86, fract(q.y / 1.36 + 0.08));
        float stud = smoothstep(0.15, 0.07, length(vec2(fract(q.x / 0.64 + 0.5) - 0.5, fract(q.y / 0.58 + 0.5) - 0.5) * vec2(0.64, 0.58)));
        float seam = smoothstep(0.045, 0.0, abs(q.x));
        vec3 wood = mix(vec3(0.055, 0.024, 0.011), vec3(0.135, 0.062, 0.026), fbm(vec3(q.x * 3.2, q.y * 0.45, 5.0), 3));
        albedo = mix(wood, vec3(0.32, 0.20, 0.065), band * 0.82);
        albedo = mix(albedo, vec3(0.42, 0.285, 0.095), stud * 0.72 * (1.0 - band));
        albedo = mix(albedo, vec3(0.010, 0.007, 0.005), seam * 0.85);
        roughness = 0.42;
        metalness = 0.28;
        return;
      }

      vec2 puv = vec2(q.x, q.y);
      vec3 c = glazedBrickColor(puv, T, B, n, 0.36, 0.12);
      float ax = abs(q.x);

      float railA = smoothstep(0.085, 0.025, abs(q.y - 5.40));
      float railB = smoothstep(0.075, 0.02, abs(q.y - 6.58));
      float railC = smoothstep(0.075, 0.02, abs(q.y - 0.76));
      c = mix(c, GLAZE_CREAM, railA * 0.82);
      c = mix(c, GLAZE_TURQ, railB * 0.85);
      c = mix(c, GLAZE_TURQ, railC * 0.82);

      // Arch surround: segmented cream and gold voussoirs, framed in turquoise.
      bool onArch = false;
      if (q.y > 3.55) {
        float rr = length(vec2(q.x, q.y - 3.55));
        if (rr > 1.55 && rr < 2.22) {
          float ang = atan(q.y - 3.55, q.x);
          float seg = floor((ang + PI * 0.5) / (PI * 0.5) * 11.0 + 0.5);
          vec3 vc = mix(GLAZE_CREAM, GLAZE_GOLD, mod(seg, 2.0));
          c = vc * (0.88 + 0.14 * fbm(vec3(puv * 2.2, 7.0), 2));
          c *= 0.78 + 0.22 * smoothstep(2.25, 2.10, rr);
          float joint = smoothstep(0.06, 0.0, abs(fract((ang + PI * 0.5) / (PI * 0.5) * 11.0 + 0.5) - 0.5));
          c = mix(c, GLAZE_BLUE_A * 1.8, joint * 0.55);
          onArch = true;
        }
        if (rr > 2.16 && rr < 2.34) c = mix(c, GLAZE_TURQ, 0.85);
      } else {
        float jw = abs(ax - 1.885);
        if (jw < 0.34) {
          float seg = floor(q.y / 0.58 + 0.5);
          c = mix(GLAZE_CREAM, GLAZE_GOLD, mod(seg, 2.0) * 0.75) * (0.90 + 0.12 * fbm(vec3(puv * 2.0, 3.0), 2));
          float joint = smoothstep(0.05, 0.0, abs(fract(q.y / 0.58 + 0.5) - 0.5));
          c = mix(c, GLAZE_BLUE_A * 1.8, joint * 0.55);
          onArch = true;
        } else if (jw > 0.27 && jw < 0.43) {
          c = mix(c, GLAZE_TURQ, 0.82);
        }
      }

      // Flanking lozenge chains set into the glazed jambs.
      if (!onArch && ax > 2.2 && q.y > 0.98 && q.y < 5.25) {
        float lx = ax - 3.12;
        float ly = mod(q.y - 0.62, 1.62) - 0.81;
        float loz = abs(lx) / 0.34 + abs(ly) / 0.68;
        float inner = abs(lx) / 0.17 + abs(ly) / 0.36;
        c = mix(c, GLAZE_TURQ, smoothstep(0.09, 0.02, abs(loz - 1.20)) * 0.78);
        c = mix(c, GLAZE_CREAM, smoothstep(1.0, 0.86, loz) * 0.93);
        c = mix(c, GLAZE_GOLD, smoothstep(1.0, 0.80, inner) * 0.88);
      }

      // Frieze above the arch: crisp square crenels in antique gold on lapis.
      if (q.y > 5.74 && q.y < 6.34 && !onArch) {
        float cx = fract(q.x / 1.14 + 0.5);
        float merlon = step(0.27, cx) * step(cx, 0.73);
        c = mix(c, GLAZE_GOLD, merlon * 0.86);
        float notch = step(abs(cx - 0.5), 0.14) * step(q.y, 6.12);
        c = mix(c, GLAZE_CREAM, notch * 0.82);
      }
      if (q.y > 7.2 || n.y > 0.55) {
        c = glazedBrickColor(puv, T, B, n, 0.3, 0.14);
        c = mix(c, GLAZE_CREAM, smoothstep(0.06, 0.0, abs(q.y - 7.24)) * 0.7);
      }
      albedo = glazeWeather(c, p, 0.48);
      roughness = 0.28;
      metalness = 0.20;
      glaze = 1.0;
      return;
    }

    // Glazed plinth around the sanctuary.
    if (q.y < 0.90 && n.y < 0.6) {
      vec2 uv = (abs(n.z) > abs(n.x)) ? vec2(q.x, q.y) : vec2(q.z, q.y);
      vec3 c = glazedBrickColor(uv, T, B, n, 0.34, 0.16);
      float line = smoothstep(0.09, 0.02, abs(q.y - 0.73)) + smoothstep(0.07, 0.02, abs(q.y - 0.16));
      c = mix(c, GLAZE_TURQ, clamp(line, 0.0, 1.0) * 0.85);
      float cells = 0.72;
      float cx = (fract(uv.x / cells + 0.5) - 0.5) * cells;
      float loz = abs(cx) / 0.27 + abs(q.y - 0.45) / 0.22;
      c = mix(c, GLAZE_CREAM, smoothstep(1.0, 0.82, loz) * 0.86);
      c = mix(c, GLAZE_GOLD, smoothstep(0.34, 0.16, loz) * 0.85);
      albedo = glazeWeather(c, p, 0.55);
      roughness = 0.32;
      metalness = 0.18;
      glaze = 1.0;
      return;
    }

    // Corner towers: baked brick with a glazed crown and glazed string courses.
    if (abs(q.x) > 5.25 && abs(q.z) > 5.25 && q.y < 13.9) {
      vec2 uv = (abs(n.z) > abs(n.x)) ? vec2(q.x, q.y) : vec2(q.z, q.y);
      if (q.y > 10.95) {
        vec3 c = glazedBrickColor(uv + 3.0, T, B, n, 0.34, 0.18);
        float r1 = smoothstep(0.085, 0.02, abs(q.y - 11.16));
        float r2 = smoothstep(0.085, 0.02, abs(q.y - 12.42));
        c = mix(c, GLAZE_TURQ, r1 * 0.82);
        c = mix(c, GLAZE_CREAM, r2 * 0.76);
        if (q.y > 11.50 && q.y < 11.88) {
          float cx = fract(uv.x / 0.92 + 0.5);
          float merlon = step(0.28, cx) * step(cx, 0.72);
          c = mix(c, GLAZE_GOLD, merlon * 0.82);
        }
        if (q.y > 13.15 || n.y > 0.55) c = mix(c, GLAZE_CREAM * 0.82, 0.55);
        albedo = glazeWeather(c, p, 0.62);
        roughness = 0.30;
        metalness = 0.18;
        glaze = 1.0;
      } else {
        vec3 c = bakedBrickColor(p, n, uv, T, B, n, 0.85);
        float d1 = abs(q.y - 4.30);
        float d2 = abs(q.y - 8.75);
        float band = smoothstep(0.21, 0.13, min(d1, d2));
        if (band > 0.01) {
          float cy = d1 < d2 ? q.y - 4.30 : q.y - 8.75;
          vec3 gc = glazedBrickColor(uv + 8.0, T, B, n, 0.3, 0.16);
          float rails = smoothstep(0.055, 0.015, abs(abs(cy) - 0.115));
          gc = mix(gc, GLAZE_CREAM, rails * 0.82);
          gc = mix(gc, GLAZE_TURQ, smoothstep(0.045, 0.012, abs(cy)) * 0.84);
          c = mix(c, glazeWeather(gc, p, 0.5), band * 0.95);
          glaze = 1.0;
          metalness = 0.10;
          roughness = 0.36;
        } else {
          roughness = 0.82;
        }
        albedo = c;
      }
      return;
    }

    // Upper sanctuary and its roof line.
    if (q.y > 10.55) {
      vec2 uv = (abs(n.z) > abs(n.x)) ? vec2(q.x, q.y) : vec2(q.z, q.y);
      if (n.y > 0.55 && q.y > 13.7) {
        albedo = q.y > 14.85 ? mix(vec3(0.215, 0.165, 0.10), DUST, 0.25)
                             : glazeWeather(glazedBrickColor(uv + 4.0, T, B, n, 0.3, 0.16), p, 0.5);
        roughness = q.y > 14.85 ? 0.8 : 0.32;
        metalness = q.y > 14.85 ? 0.0 : 0.16;
        glaze = q.y > 14.85 ? 0.0 : 1.0;
        return;
      }
      bool upperBody = abs(q.x) < 4.80 && abs(q.z) < 4.80 && q.y > 11.15 && q.y < 14.85;
      if (upperBody) {
        vec3 c = glazedBrickColor(uv + 1.5, T, B, n, 0.34, 0.14);
        // Turquoise and gold rails.
        float r0 = smoothstep(0.075, 0.02, abs(q.y - 11.34));
        float r1 = smoothstep(0.070, 0.02, abs(q.y - 13.62));
        c = mix(c, GLAZE_TURQ, r0 * 0.85);
        c = mix(c, GLAZE_GOLD, r1 * 0.68);
        // A crisp cream crenel frieze near the base of the blue field.
        if (q.y > 11.52 && q.y < 11.98) {
          float cx = fract(uv.x / 1.05 + 0.5);
          float merlon = step(0.29, cx) * step(cx, 0.71);
          c = mix(c, GLAZE_CREAM, merlon * 0.88);
        }
        // Two large cream rosettes with gold bosses on each face.
        float cx2 = (fract(uv.x / 4.40) - 0.5) * 4.40;
        vec2 dq = vec2(cx2, q.y - 12.86);
        float rad = length(dq);
        if (rad < 0.85) {
          float a = atan(dq.y, dq.x);
          float petals = smoothstep(0.10, 0.20, rad + 0.075 * cos(a * 8.0));
          float ros = smoothstep(0.58, 0.50, rad) * petals;
          c = mix(c, GLAZE_TURQ, smoothstep(0.055, 0.02, abs(rad - 0.68)) * 0.80);
          c = mix(c, GLAZE_CREAM, ros * 0.94);
          c = mix(c, GLAZE_GOLD, smoothstep(0.23, 0.16, rad) * 0.94);
        }
        if (q.y > 14.55) c = mix(c, GLAZE_CREAM * 0.85, 0.5);
        albedo = glazeWeather(c, p, 0.55);
        roughness = 0.27;
        metalness = 0.20;
        glaze = 1.0;
        return;
      }
      // Roof cornice slab.
      if (q.y > 10.45 && q.y < 11.2) {
        if (n.y > 0.55) {
          albedo = mix(vec3(0.10, 0.075, 0.045), vec3(0.17, 0.13, 0.08), fbm(p * 1.6, 3));
          roughness = 0.86;
          return;
        }
        vec3 c = glazedBrickColor(uv + 6.0, T, B, n, 0.32, 0.16);
        float rails = smoothstep(0.065, 0.02, abs(q.y - 10.58)) + smoothstep(0.065, 0.02, abs(q.y - 11.06));
        c = mix(c, GLAZE_CREAM, clamp(rails, 0.0, 1.0) * 0.82);
        if (q.y > 10.68 && q.y < 10.98) {
          float cx = fract(uv.x / 1.02 + 0.5);
          float merlon = step(0.29, cx) * step(cx, 0.71);
          c = mix(c, GLAZE_GOLD, merlon * 0.82);
        }
        albedo = glazeWeather(c, p, 0.52);
        roughness = 0.32;
        metalness = 0.18;
        glaze = 1.0;
        return;
      }
    }

    // Main walls: baked brick with tall lapis-glazed panels and a frieze.
    vec2 uv = (abs(n.z) > abs(n.x)) ? vec2(q.x, q.y) : vec2(q.z, q.y);
    float along = uv.x;
    vec3 c = bakedBrickColor(p, n, uv, T, B, n, 0.9);
    float period = 4.6;
    float pcs = along - floor(along / period + 0.5) * period;
    float ap = abs(pcs);
    if (q.y > 1.62 && q.y < 8.58 && ap < 0.82) {
      vec3 pc = glazedBrickColor(uv + 5.0, T, B, n, 0.34, 0.16);
      float border = smoothstep(0.10, 0.035, abs(ap - 0.82)) + smoothstep(0.085, 0.03, abs(q.y - 1.62)) + smoothstep(0.085, 0.03, abs(q.y - 8.58));
      pc = mix(pc, GLAZE_CREAM * 0.92, clamp(border, 0.0, 1.0) * 0.78);
      float lines = smoothstep(0.06, 0.02, abs(q.y - 8.24)) + smoothstep(0.06, 0.02, abs(q.y - 1.96));
      pc = mix(pc, GLAZE_TURQ, clamp(lines, 0.0, 1.0) * 0.82);
      // A vertical chain of three stepped lozenges.
      float cy = mod(q.y - 3.05 + 1.10, 2.10) - 1.10;
      float loz = abs(pcs) / 0.34 + abs(cy) / 0.62;
      float inner = abs(pcs) / 0.165 + abs(cy) / 0.31;
      pc = mix(pc, GLAZE_TURQ, smoothstep(0.075, 0.02, abs(loz - 1.14)) * 0.72);
      pc = mix(pc, GLAZE_CREAM, smoothstep(1.0, 0.84, loz) * 0.93);
      pc = mix(pc, GLAZE_GOLD, smoothstep(1.0, 0.80, inner) * 0.88);
      c = glazeWeather(pc, p, 0.48);
      glaze = 1.0;
      metalness = 0.14;
      roughness = 0.32;
    } else if (q.y > 9.04 && q.y < 9.56) {
      vec3 fc = glazedBrickColor(uv + 2.2, T, B, n, 0.3, 0.16);
      float edge = smoothstep(0.06, 0.02, abs(q.y - 9.08)) + smoothstep(0.06, 0.02, abs(q.y - 9.52));
      fc = mix(fc, GLAZE_TURQ, clamp(edge, 0.0, 1.0) * 0.85);
      if (q.y > 9.15 && q.y < 9.45) {
        float cx = fract(along / 1.08 + 0.5);
        float shape = step(0.30, cx) * step(cx, 0.70);
        fc = mix(fc, GLAZE_CREAM, shape * 0.86);
        fc = mix(fc, GLAZE_GOLD, step(0.41, cx) * step(cx, 0.59) * 0.82);
      }
      c = glazeWeather(fc, p, 0.48);
      glaze = 1.0;
      metalness = 0.14;
      roughness = 0.32;
    } else {
      roughness = 0.82;
    }
    albedo = c;
    return;
  }

  // Gatehouse complex.
  if (p.z < -36.0 && p.z > -45.0 && abs(p.x) < 13.4 && p.y > BASE_Y - 0.1 && p.y < 19.5) {
    vec3 T = normalize(vec3(-n.z, 0.0, n.x));
    vec3 B = vec3(0.0, 1.0, 0.0);
    vec2 uv = (abs(n.z) > abs(n.x)) ? vec2(p.x, p.y) : vec2(p.z, p.y);
    vec3 c;
    gatePanelColor(p, n, T, B, uv, c, glaze);
    albedo = c;
    roughness = glaze > 0.5 ? 0.28 : 0.55;
    metalness = glaze > 0.5 ? 0.20 : 0.05;
    return;
  }

  // Podium steps, terrace and parapet.
  if (p.y < BASE_Y + 0.08 && r < 47.2) {
    if (r > 43.9) {
      // Cream limestone / mudbrick steps and parapet.
      vec2 uv = vec2(theta * 44.5, p.y);
      vec3 T = vec3(-sin(theta), 0.0, cos(theta));
      vec3 B = vec3(0.0, 1.0, 0.0);
      vec3 bi = brickInfo(uv, vec2(1.1, 0.42));
      albedo = mix(vec3(0.135, 0.095, 0.055), vec3(0.25, 0.19, 0.12), bi.x);
      albedo *= 0.80 + 0.32 * fbm(p * 1.4, 3);
      albedo = mix(albedo, vec3(0.085, 0.066, 0.043), bi.y * 0.6);
      albedo = mix(albedo, DUST, 0.18);
      roughness = 0.86;
      return;
    }
    // Paved processional terrace around the tower.
    vec2 uv = vec2(theta * 39.0, r);
    vec3 bi = brickInfo(uv, vec2(0.95, 0.55));
    albedo = mix(vec3(0.145, 0.095, 0.052), vec3(0.26, 0.175, 0.098), bi.x);
    albedo *= 0.82 + 0.26 * fbm(p * 1.6, 3);
    albedo = mix(albedo, DUST * 0.9, 0.25);
    albedo = mix(albedo, vec3(0.075, 0.056, 0.036), bi.y * 0.55);
    roughness = 0.84;
    return;
  }
  if (p.y >= BASE_Y - 0.05 && p.y < 2.9 && r > 44.0 && r < 45.0) {
    // Podium parapet, glazed blue band under a brick coping.
    if (p.y > 1.92) {
      albedo = mix(vec3(0.20, 0.15, 0.095), DUST, 0.4);
      roughness = 0.82;
    } else {
      vec3 T = vec3(-sin(theta), 0.0, cos(theta));
      vec3 B = vec3(0.0, 1.0, 0.0);
      vec2 uv = vec2(theta * 44.45, p.y);
      albedo = glazedBrickColor(uv, T, B, n, 0.35, 0.25);
      float yb = smoothstep(0.12, 0.03, abs(p.y - 1.72));
      albedo = mix(albedo, GLAZE_CREAM, yb * 0.75);
      roughness = 0.32;
      metalness = 0.18;
      glaze = 1.0;
      return;
    }
  }

  // Tower stages: core, ramp, parapet, arcade and pylon.
  if (p.y > BASE_Y - 0.6 && p.y < TOP_Y + 0.4 && r < 41.5) {
    float t = clamp((p.y - BASE_Y) / TIER_H, 0.0, N_TIERS - 0.001);
    float k = floor(t);
    float rk = R0 - k * SETBACK;
    float tb = BASE_Y + k * TIER_H;
    float rOut = rk + RAMP_W;
    float yr = tb + phase * TIER_H;
    float Rcore = coreRadiusAt(p.y);
    float yl = p.y - tb;

    // Pylon at +X.
    if (p.x > rOut - 0.75 && abs(p.z) < 1.46 && p.y > tb - 0.3 && p.y < tb + TIER_H + 1.5) {
      vec3 T = vec3(0.0, 0.0, 1.0);
      vec3 B = vec3(0.0, 1.0, 0.0);
      vec2 uv = vec2(p.z, p.y);
      if (p.y > tb + TIER_H + 0.92 || n.y > 0.55) {
        albedo = mix(vec3(0.20, 0.15, 0.095), DUST, 0.3) * (0.85 + 0.2 * fbm(p * 2.2, 2));
        roughness = 0.82;
      } else if (abs(p.z) < 0.44) {
        albedo = glazedBrickColor(uv, T, B, n, 0.35, 0.12);
        float loz = abs(fract(p.y / 3.0) - 0.5) * 3.0;
        float mk = smoothstep(0.25, 0.12, abs(loz));
        albedo = mix(albedo, GLAZE_GOLD, mk * 0.75);
        float edge = smoothstep(0.10, 0.02, abs(abs(p.z) - 0.44));
        albedo = mix(albedo, GLAZE_CREAM, edge * 0.65);
        roughness = 0.30;
        metalness = 0.18;
        glaze = 1.0;
      } else {
        albedo = bakedBrickColor(p, n, vec2(p.z, p.y), T, B, n, 0.8);
        roughness = 0.82;
      }
      return;
    }

    // Tier base slab / cornice ring.
    if (abs(p.y - tb) < 0.26 && r > Rcore - 0.2 && r < rOut + 0.34) {
      if (n.y > 0.55) {
        // Paved walkway on the terrace edge.
        vec2 uv = vec2(theta * rOut, r);
        vec3 bi = brickInfo(uv, vec2(0.9, 0.5));
        albedo = mix(vec3(0.145, 0.095, 0.052), vec3(0.26, 0.18, 0.10), bi.x);
        albedo *= 0.82 + 0.26 * fbm(p * 1.7, 3);
        albedo = mix(albedo, DUST * 0.9, 0.25);
        albedo = mix(albedo, vec3(0.075, 0.055, 0.035), bi.y * 0.6);
        roughness = 0.84;
      } else if (r > rOut - 0.05 && n.y > -0.55) {
        // Glazed frieze around the projecting cornice.
        float slabR = rOut + 0.26;
        vec3 T = vec3(-sin(theta), 0.0, cos(theta));
        vec3 B = vec3(0.0, 1.0, 0.0);
        vec2 uv = vec2(theta * slabR, p.y);
        vec3 c = glazedBrickColor(uv, T, B, n, 0.32, 0.14);
        float cells = floor(TAU * slabR / 1.62 + 0.5);
        float cx = (fract(theta / TAU * cells + 0.5) - 0.5) * (TAU * slabR / cells);
        float cy = clamp((p.y - (tb - 0.23)) / 0.46, 0.0, 1.0);
        float loz = abs(cx) / 0.40 + abs(cy - 0.5) / 0.36;
        float lmask = smoothstep(1.0, 0.82, loz);
        c = mix(c, GLAZE_CREAM, lmask * 0.92);
        c = mix(c, GLAZE_GOLD, smoothstep(0.34, 0.18, loz) * 0.88);
        float rails = smoothstep(0.075, 0.02, abs(cy - 0.09)) + smoothstep(0.075, 0.02, abs(cy - 0.91));
        c = mix(c, GLAZE_TURQ, clamp(rails, 0.0, 1.0) * 0.85);
        albedo = c;
        roughness = 0.32;
        metalness = 0.16;
        glaze = 1.0;
      } else {
        // Soffit of the cornice: weather-darkened brick.
        albedo = mix(vec3(0.075, 0.045, 0.028), vec3(0.14, 0.092, 0.055), fbm(p * 2.3, 3));
        roughness = 0.86;
      }
      return;
    }

    // Ramp parapet.
    if (r > rOut - 0.36 && r < rOut + 0.28 && p.y > yr - 0.25 && p.y < yr + 1.75) {
      if (n.y > 0.55) {
        albedo = mix(vec3(0.185, 0.138, 0.085), DUST, 0.30);
        albedo *= 0.82 + 0.24 * fbm(p * 2.4, 3);
        roughness = 0.82;
      } else {
        vec3 T = vec3(-sin(theta), 0.0, cos(theta));
        vec3 B = vec3(0.0, 1.0, 0.0);
        vec2 uv = vec2(theta * rOut, p.y);
        // A band of lapis and turquoise glaze just below the coping.
        if (p.y > yr + 0.66 && p.y < yr + 0.92) {
          albedo = glazedBrickColor(uv, T, B, n, 0.3, 0.14);
          float r1 = smoothstep(0.055, 0.015, abs(p.y - (yr + 0.70)));
          float r2 = smoothstep(0.055, 0.015, abs(p.y - (yr + 0.88)));
          albedo = mix(albedo, GLAZE_CREAM, r1 * 0.85);
          albedo = mix(albedo, GLAZE_TURQ, r2 * 0.75);
          roughness = 0.32;
          metalness = 0.16;
          glaze = 1.0;
        } else {
          albedo = bakedBrickColor(p, n, uv, T, B, n, 0.8);
          roughness = 0.82;
        }
      }
      return;
    }

    // Ramp deck (top surface).
    float deckTopDist = p.y - yr;
    if (deckTopDist > -0.16 && deckTopDist < 0.35 && r > Rcore - 0.3 && r < rOut - 0.30) {
      if (n.y > 0.35) {
        vec2 uv = vec2(theta * (rk + 1.8), r);
        vec3 bi = brickInfo(uv, vec2(0.52, 0.34));
        albedo = mix(vec3(0.14, 0.088, 0.047), vec3(0.255, 0.165, 0.088), bi.x);
        albedo *= 0.80 + 0.30 * fbm(p * 2.3, 3);
        float track = smoothstep(0.95, 0.25, abs(r - (rk + 1.95)));
        albedo *= mix(1.0, 0.76, track * 0.55);
        albedo = mix(albedo, vec3(0.07, 0.05, 0.033), bi.y * 0.58);
        albedo = mix(albedo, DUST * 0.9, 0.18);
        vec3 T = vec3(-sin(theta), 0.0, cos(theta));
        vec3 Rdir = vec3(cos(theta), 0.0, sin(theta));
        n = brickBump(n, uv, vec2(0.52, 0.34), T, Rdir, 0.007);
        n = detailNormal(n, p, 8.0, 0.0035);
      } else {
        albedo = mix(vec3(0.085, 0.052, 0.030), vec3(0.15, 0.095, 0.055), fbm(p * 2.0, 3));
      }
      roughness = 0.84;
      return;
    }

    // Recessed arcade support wall beneath the ramp.
    float wallR = rOut - 0.88;
    if (p.y < yr - 0.1 && yl > -0.1 && r > wallR - 0.38 && r < wallR + 0.74) {
      vec3 T = vec3(-sin(theta), 0.0, cos(theta));
      vec3 B = vec3(0.0, 1.0, 0.0);
      vec2 uv = vec2(theta * wallR, p.y);
      vec3 c = bakedBrickColor(p, n, uv, T, B, n, 0.85);

      float wallTop = yr - DECK_T - tb;
      float nBays = floor(TAU * wallR / 3.9 + 0.5);
      float bayArc = TAU * wallR / nBays;
      float cellT = theta / TAU * nBays;
      float u = (fract(cellT) - 0.5) * bayArc;
      if (wallTop > 1.9) {
        float archR = bayArc * 0.305;
        float openTop = wallTop - 0.92;
        float spring = openTop - archR;
        float dyA = yl - spring;
        float alt = mod(floor((atan(dyA, u) + PI * 0.5) / (PI * 0.5) * 9.0 + 0.5), 2.0);
        float ring = (dyA > 0.0) ? smoothstep(0.40, 0.33, abs(length(vec2(u, dyA)) - archR)) : 0.0;
        ring *= step(0.0, abs(u) - 0.04) + step(dyA, archR);
        float jamb = smoothstep(0.40, 0.33, abs(abs(u) - archR)) * step(yl, spring) * step(0.0, yl);
        float frame = max(ring, jamb) * step(abs(u), archR + 0.42);
        vec3 vcol = mix(vec3(0.205, 0.155, 0.095), vec3(0.155, 0.105, 0.065), alt);
        c = mix(c, vcol * (0.86 + 0.22 * fbm(p * 3.0, 2)), frame * 0.88);
        float seam = smoothstep(0.055, 0.0, abs(fract((u / archR) * 0.5 + 0.5 + (dyA > 0.0 ? atan(dyA, u) * 0.16 : 0.0)) - 0.5));
        c = mix(c, vec3(0.075, 0.055, 0.036), frame * seam * 0.55);
        // Dirt and damp under the shelter of the ramp.
        c *= mix(1.0, 0.72, smoothstep(0.35, 1.0, yl / max(wallTop, 0.001)) * 0.6);
      }
      // Piers catch light and grime along their edges.
      float edgeDist = min(fract(cellT), 1.0 - fract(cellT)) * bayArc;
      float pier = 1.0 - smoothstep(0.20, 0.32, edgeDist);
      c *= mix(1.0, 0.90 + 0.16 * fbm(p * 4.0, 2), pier);
      albedo = c;
      roughness = 0.83;
      return;
    }

    // Core wall above and between the ramps.
    if (r > Rcore - 0.35 && r <= Rcore + 0.7) {
      vec3 T = vec3(-sin(theta), 0.0, cos(theta));
      vec3 B = vec3(0.0, 1.0, 0.0);
      vec2 uv = vec2(theta * Rcore, p.y);
      vec3 c = bakedBrickColor(p, n, uv, T, B, n, 0.9);
      // Blind arched windows with pale sills.
      float nWin = floor(TAU * Rcore / 4.6 + 0.5);
      float cellArc = TAU * Rcore / nWin;
      float u = (fract(theta / TAU * nWin) - 0.5) * cellArc;
      float yl2 = p.y - tb;
      float wa = sdArch2D(vec2(u, yl2 - 2.1), 0.58, 1.35, 0.58);
      float wb = sdArch2D(vec2(u, yl2 - 5.9), 0.58, 1.35, 0.58);
      float win = min(wa, wb);
      c *= mix(1.0, 0.10, smoothstep(0.03, -0.08, win));
      c = mix(c, vec3(0.20, 0.15, 0.09), smoothstep(0.17, 0.05, abs(win - 0.12)) * 0.72);
      float bit = smoothstep(0.09, 0.02, abs(yl2 - 0.5)) + smoothstep(0.09, 0.02, abs(yl2 - 8.55));
      c = mix(c, vec3(0.020, 0.017, 0.014), clamp(bit, 0.0, 1.0) * 0.80);
      albedo = c;
      roughness = 0.84;
      return;
    }
  }

  // Mudbrick city at the foot of the tower.
  if (p.z > -43.0 && p.y > 0.15 && p.y < 18.0) {
    float rr0 = length(p.xz);
    if (rr0 > 48.5 && rr0 < 138.0) {
      vec2 lp = cityToLocal(p.xz);
      vec2 cell0 = floor(lp / CITY_CELL);
      float best = 1e5;
      vec2 bctr = vec2(0.0), bhsz = vec2(1.0);
      float btop = 1.0, bkind = 0.0, bseed = 0.0;
      for (int j = -1; j <= 1; j++) {
        for (int i = -1; i <= 1; i++) {
          vec2 cell = cell0 + vec2(float(i), float(j));
          vec2 ctr, hsz;
          float top, kind, seed;
          if (cityCell(cell, ctr, hsz, top, kind, seed) < 0.5) continue;
          vec3 q = vec3(p.x - ctr.x, p.y, p.z - ctr.y);
          float s = sdBox(q - vec3(0.0, (top - 0.45) * 0.5, 0.0), vec3(hsz.x, (top + 0.45) * 0.5, hsz.y));
          if (s < best) { best = s; bctr = ctr; bhsz = hsz; btop = top; bkind = kind; bseed = seed; }
        }
      }
      if (best < 1.0) {
        vec3 q = vec3(p.x - bctr.x, p.y, p.z - bctr.y);
        float h = btop - 0.17;
        vec2 uc = (vec2(bseed * 1.7 - 0.85, fract(bseed * 5.3) - 0.5)) * vec2(bhsz.x, bhsz.y) * 0.55;

        // Domed roof.
        float domeH = 0.34 * h + 0.5;
        vec3 dc = q - vec3(0.0, btop - 0.12, 0.0);
        float domeVal = sdEllipsoid(dc, vec3(bhsz.x * 0.62, domeH, bhsz.y * 0.62));
        if (bkind < 0.5 && bseed > 0.52 && domeVal < 0.7) {
          vec3 c = mix(vec3(0.105, 0.078, 0.048), vec3(0.195, 0.150, 0.096), fbm(p * 1.2 + 5.0, 3));
          float streak = smoothstep(0.45, 0.82, fbm(vec3(p.x * 1.2, p.y * 0.2, p.z * 1.2), 3));
          c *= mix(1.0, 0.70, streak * 0.5);
          c = mix(c, DUST * 0.9, smoothstep(0.2, 0.9, n.y) * 0.22);
          c *= 0.88 + 0.20 * fbm(p * 5.5, 2);
          albedo = c;
          roughness = 0.90;
          return;
        }

        // Flat roofs with mud plaster, reed mats and damp stains.
        bool onUpper = bkind > 0.5 && abs(q.x - uc.x) < 1.58 && abs(q.z - uc.y) < 1.48 && p.y > btop + 0.4;
        bool roofTop = n.y > 0.35 && (p.y > btop - 0.02 || (onUpper && p.y > btop + 1.55));
        if (roofTop) {
          vec3 c = mix(vec3(0.145, 0.112, 0.072), vec3(0.235, 0.185, 0.125), fbm(p * 0.9 + 3.0, 3));
          c *= 0.86 + 0.22 * vnoise(p * 6.0);
          float matPatch = smoothstep(0.58, 0.74, fbm(vec3(p.x * 0.75, 2.0, p.z * 0.75), 2));
          float weave = 0.5 + 0.5 * sin(p.x * 7.0) * sin(p.z * 7.0);
          c = mix(c, vec3(0.155, 0.112, 0.055) * (0.86 + 0.2 * weave), matPatch * 0.42);
          float stain = smoothstep(0.52, 0.8, fbm(p * 1.3 + 9.0, 3));
          c *= mix(1.0, 0.74, stain * 0.45);
          c *= 0.82 + 0.30 * hash12(vec2(bseed * 19.0, 3.3));
          albedo = c;
          roughness = 0.92;
          return;
        }

        // Mudbrick and mud-plaster walls.
        bool sideX = abs(n.x) > abs(n.z);
        float along = sideX ? q.z : q.x;
        float faceHalf = sideX ? bhsz.y : bhsz.x;
        float fi = sideX ? (q.x > 0.0 ? 0.0 : 1.0) : (q.z > 0.0 ? 2.0 : 3.0);
        vec2 uv = vec2(along, p.y);
        vec3 T = sideX ? vec3(0.0, 0.0, 1.0) : vec3(1.0, 0.0, 0.0);
        vec3 B = vec3(0.0, 1.0, 0.0);
        vec2 size = vec2(0.72, 0.22);
        vec3 bi = brickInfo(uv, size);
        vec3 c = mix(vec3(0.078, 0.052, 0.030), vec3(0.158, 0.112, 0.067), bi.x);
        c *= 0.82 + 0.32 * fbm(vec3(uv * 1.4, p.y * 0.3), 3);
        c = mix(c, vec3(0.125, 0.100, 0.066), bi.y * 0.60);
        // Weathered mud plaster surviving in broad patches.
        float plaster = smoothstep(0.46, 0.72, fbm(p * 0.55 + 4.0, 3));
        vec3 pc = mix(vec3(0.120, 0.092, 0.060), vec3(0.198, 0.156, 0.106), fbm(p * 1.6, 3));
        pc *= 0.88 + 0.18 * vnoise(p * 7.0);
        c = mix(c, pc, plaster * 0.64);
        // Rain streaks from the parapet.
        float streak = smoothstep(0.52, 0.86, fbm(vec3(uv.x * 0.5, p.y * 0.07, 3.0), 3));
        c *= mix(1.0, 0.70, streak * 0.52);

        // Kiln-fired brick footing against damp.
        float yrel = p.y - 0.17;
        if (yrel < 1.15) {
          vec3 bc = bakedBrickColor(p, n, uv + 2.0, T, B, n, 0.55);
          c = mix(c, bc * 0.95, smoothstep(1.18, 1.00, yrel));
        }

        // Deep-set doors and small high windows.
        if (yrel > 0.02 && !onUpper) {
          float hdoor = hash12(vec2(bseed * 53.0 + fi * 3.7, 9.0));
          float dpos = (hash12(vec2(bseed * 71.0 + fi * 1.9, 2.0)) - 0.5) * faceHalf * 1.0;
          float door = 0.0;
          if (hdoor > 0.42) {
            door = smoothstep(0.31, 0.27, abs(along - dpos)) * smoothstep(1.86, 1.80, yrel) * smoothstep(0.0, 0.05, yrel);
          }
          float wpos = (hash12(vec2(bseed * 37.0 + fi * 5.1, 6.0)) - 0.5) * faceHalf * 1.15;
          float wy = h * (0.62 + 0.12 * hash12(vec2(bseed * 13.0 + fi, 4.0)));
          float win = smoothstep(0.27, 0.23, abs(along - wpos)) * smoothstep(wy - 0.42, wy - 0.37, yrel) * smoothstep(wy + 0.38, wy + 0.33, yrel);
          float lintel = smoothstep(0.055, 0.02, abs(yrel - (wy + 0.46))) * smoothstep(0.44, 0.34, abs(along - wpos));
          float lintelD = smoothstep(0.075, 0.03, abs(yrel - 1.92)) * smoothstep(0.44, 0.34, abs(along - dpos)) * step(0.42, hdoor);
          float sill = smoothstep(0.055, 0.02, abs(yrel - (wy - 0.47))) * smoothstep(0.40, 0.30, abs(along - wpos));
          c = mix(c, vec3(0.165, 0.128, 0.085), clamp(lintel + lintelD + sill * 0.7, 0.0, 1.0) * 0.72);
          c = mix(c, vec3(0.010, 0.008, 0.006), clamp(door + win, 0.0, 1.0) * 0.92);
        }
        c *= 0.86 + 0.26 * hash12(vec2(bseed * 23.0, 5.1));
        n = brickBump(n, uv, size, T, B, 0.0065);
        n = detailNormal(n, p, 8.5, 0.0035);
        albedo = c;
        roughness = 0.90;
        return;
      }
    }
  }

  // Terrain: irrigated fields, wheat, fallow ground and the processional road.
  vec2 xz = p.xz;
  float c = canalCenter(xz.x);
  float bankDist = abs(xz.y - c) - canalHalfWidth(xz.x);
  if (p.y > 0.02) {
    // Road paving from the gate steps toward the foreground.
    float road = (1.0 - smoothstep(4.4, 5.8, abs(xz.x))) * smoothstep(-46.9, -48.4, xz.y);
    if (road > 0.5) {
      vec3 bi = brickInfo(xz + 4.0, vec2(0.72, 0.42));
      albedo = mix(vec3(0.15, 0.10, 0.06), vec3(0.265, 0.18, 0.105), bi.x);
      albedo *= 0.82 + 0.28 * fbm(vec3(xz.x * 1.6, 2.0, xz.y * 1.6), 3);
      albedo = mix(albedo, vec3(0.085, 0.062, 0.04), bi.y * 0.55);
      // Dust and wear down the centre line.
      albedo = mix(albedo, DUST, (1.0 - smoothstep(0.0, 2.4, abs(xz.x))) * 0.28);
      roughness = 0.86;
      return;
    }

    // Farmland: a warped mosaic of irrigated plots fading into the steppe.
    vec2 warp = vec2(fbm(vec3(xz * 0.022, 5.0), 3), fbm(vec3(xz * 0.022, 9.0), 3)) - 0.5;
    vec2 fp = mat2(0.966, -0.259, 0.259, 0.966) * (xz + warp * 34.0);
    vec2 fsize = vec2(22.0, 15.5);
    vec2 fcell = floor(fp / fsize);
    vec2 fl = fract(fp / fsize);
    float fh = hash12(fcell + 7.7);
    float fh2 = hash12(fcell + 13.1);
    float fn = fbm(vec3(fp.x * 0.05, 1.2, fp.y * 0.05), 3);
    float fine = fbm(vec3(fp * 0.42, 5.0), 3);
    float edge = min(min(fl.x, 1.0 - fl.x) * fsize.x, min(fl.y, 1.0 - fl.y) * fsize.y);
    float farmland = smoothstep(0.28, 0.64, fbm(vec3(xz * 0.014, 21.0), 3));

    // Crop palette: fallow, ripening wheat, barley, stubble, green and orchards.
    vec3 soil = mix(vec3(0.068, 0.046, 0.026), vec3(0.128, 0.088, 0.050), fn);
    vec3 wheat = mix(vec3(0.135, 0.092, 0.028), vec3(0.250, 0.170, 0.050), fine);
    vec3 barley = mix(vec3(0.092, 0.090, 0.030), vec3(0.165, 0.150, 0.055), fine);
    vec3 green = mix(vec3(0.038, 0.068, 0.022), vec3(0.086, 0.122, 0.042), fine);
    vec3 stubble = mix(vec3(0.155, 0.112, 0.058), vec3(0.215, 0.160, 0.090), fine);
    vec3 desert = mix(vec3(0.100, 0.074, 0.047), vec3(0.165, 0.125, 0.078), fbm(vec3(xz * 0.035, 8.0), 3));
    vec3 crop;
    bool tilled = false;
    if (fh < 0.22) {
      crop = soil * (0.86 + 0.24 * fine);
      tilled = true;
    } else if (fh < 0.52) {
      crop = wheat;
      tilled = true;
    } else if (fh < 0.72) {
      crop = barley;
      tilled = true;
    } else if (fh < 0.87) {
      crop = stubble;
    } else if (fh < 0.95) {
      crop = green;
      tilled = true;
    } else {
      float clump = 0.5 + 0.5 * sin(fp.x * 0.95 + sin(fp.y * 0.31) * 2.0) * sin(fp.y * 0.9 + 0.7);
      float trees = smoothstep(0.55, 0.82, clump) * (0.5 + 0.5 * fine);
      crop = mix(vec3(0.048, 0.074, 0.028), vec3(0.016, 0.036, 0.012), trees);
    }
    // Furrows following each plot's own orientation.
    if (tilled) {
      float fa = (fh2 > 0.5 ? 1.0 : -0.55) + (fract(fh2 * 7.3) - 0.5) * 0.5;
      vec2 fd = vec2(cos(fa), sin(fa));
      float ph = dot(xz, fd) * 3.6 + fh * 19.0;
      float amp = 1.0 - smoothstep(0.55, 1.6, fwidth(ph));
      float furrow = 0.5 + 0.5 * sin(ph);
      crop *= 1.0 + (furrow - 0.5) * 0.30 * amp;
    }
    // Earth bunds and narrow irrigation channels divide the plots.
    float bund = smoothstep(1.15, 0.45, edge);
    float ditch = smoothstep(0.55, 0.15, edge);
    crop = mix(crop, mix(vec3(0.070, 0.054, 0.034), vec3(0.115, 0.088, 0.056), fine), bund * 0.40);
    crop = mix(crop, vec3(0.022, 0.034, 0.018), ditch * 0.55 * smoothstep(0.38, 0.72, fn));
    // Let dry steppe break up the cultivated mosaic far from the canal.
    float nearCanal = 1.0 - smoothstep(12.0, 58.0, abs(xz.y - canalCenter(xz.x)));
    float cultivation = clamp(farmland * 0.62 + nearCanal * 0.42, 0.0, 1.0);
    desert *= 0.85 + 0.28 * vnoise(vec3(xz.x * 1.6, 2.0, xz.y * 1.6));
    crop = mix(desert, crop, cultivation);

    // Packed earth within the city and around the podium.
    float inCity = smoothstep(128.0, 102.0, length(xz)) * smoothstep(-55.0, -43.0, xz.y);
    float nearPlaza = 1.0 - smoothstep(47.0, 64.0, length(xz));
    vec3 packedEarth = mix(vec3(0.125, 0.098, 0.066), vec3(0.205, 0.160, 0.105), fine * 0.6 + fn * 0.4);
    packedEarth *= 0.86 + 0.24 * vnoise(vec3(xz.x * 2.1, 4.0, xz.y * 2.1));
    crop = mix(crop, packedEarth, clamp(inCity * 0.88 + nearPlaza * 0.92, 0.0, 1.0));

    // Lush, reedy banks along the canal.
    float lush = 1.0 - smoothstep(0.0, 8.0, bankDist);
    crop = mix(crop, mix(vec3(0.045, 0.070, 0.026), vec3(0.115, 0.138, 0.048), fine), lush * 0.86);
    // Damp earth at the water's edge.
    float shore = smoothstep(0.7, -0.25, bankDist);
    crop = mix(crop, vec3(0.065, 0.052, 0.033), shore * 0.7);

    // Fine detail noise.
    crop *= 0.86 + 0.25 * vnoise(vec3(xz.x * 2.3, 1.0, xz.y * 2.3));
    albedo = crop;
    float far = smoothstep(55.0, 170.0, length(xz));
    roughness = mix(0.90, 0.82, far);
    return;
  }
}

// -----------------------------------------------------------------------------
// Lighting and surface shading
// -----------------------------------------------------------------------------
float softShadow(vec3 ro, vec3 rd, float tmin, float tmax, float k) {
  float result = 1.0;
  float t = tmin;
  for (int i = 0; i < 34; i++) {
    vec3 p = ro + rd * t;
    float h = mapShadow(p);
    if (h < 0.0016) return 0.0;
    result = min(result, k * h / max(t, 0.1));
    t += clamp(h * 0.82, 0.018, 1.6);
    if (result < 0.002 || t > tmax) break;
  }
  return clamp(result, 0.0, 1.0);
}

float ambientOcclusion(vec3 p, vec3 n) {
  float occ = 0.0;
  float weight = 1.0;
  for (int i = 1; i <= 5; i++) {
    float fi = float(i);
    float h = 0.06 + 0.42 * fi * fi / 25.0;
    float dist = mapScene(p + n * h);
    occ += max(h - dist, 0.0) * weight;
    weight *= 0.72;
  }
  return clamp(1.0 - 1.45 * occ, 0.0, 1.0);
}

vec3 waterNormal(vec2 xz, float dist) {
  float e = 0.42;
  // Slow wind-driven undulation of the silty current.
  float h0 = fbm(vec3(xz * 0.20, 0.0), 3) + 0.10 * sin(xz.x * 0.75 + xz.y * 1.05);
  float hx = fbm(vec3((xz + vec2(e, 0.0)) * 0.20, 0.0), 3) + 0.10 * sin((xz.x + e) * 0.75 + xz.y * 1.05);
  float hz = fbm(vec3((xz + vec2(0.0, e)) * 0.20, 0.0), 3) + 0.10 * sin(xz.x * 0.75 + (xz.y + e) * 1.05);
  float fade = 1.0 - smoothstep(60.0, 200.0, dist);
  vec2 slope = vec2((hx - h0) / e, (hz - h0) / e) * 0.42 * fade;
  // Fine capillary ripples close to the viewer.
  float rf = 1.0 - smoothstep(6.0, 38.0, dist);
  float rp = xz.x * 1.35 + xz.y * 1.95 + 0.65 * sin(xz.y * 0.45 + xz.x * 0.2);
  slope += vec2(cos(rp) * 1.35, cos(rp) * 1.95) * 0.022 * rf;
  return normalize(vec3(-slope.x, 1.0, -slope.y));
}

vec3 calcNormalQuick(vec3 p, float t);

bool isWaterPoint(vec3 p) {
  if (abs(p.y - WATER_Y) > 0.09) return false;
  float halfW = canalHalfWidth(p.x) - 0.05;
  if (abs(p.z - canalCenter(p.x)) > halfW) return false;
  // Bridge piers occupy part of the canal at the waterline.
  if (abs(p.x) < 4.72 && abs(p.z + 62.6) < 12.6) {
    float top = bridgeDeckY(p.z);
    if (p.y > top - 0.12) return false;
    float zr = p.z + 62.6;
    float cent = mod(zr + 3.6, 7.2) - 3.6;
    float r = 2.42;
    float topA = -0.80 + sqrt(max(0.0, r * r - cent * cent));
    if (!(abs(cent) < r - 0.03 && p.y < topA - 0.03)) return false;
  }
  return true;
}

void traceReflection(vec3 ro, vec3 rd, out float tHit, out bool hit) {
  tHit = 0.0;
  hit = false;
  float t = 0.08;
  for (int i = 0; i < 120; i++) {
    vec3 p = ro + rd * t;
    float d = mapScene(p);
    if (d < 0.0015 + t * 0.0007) {
      tHit = t;
      hit = true;
      return;
    }
    t += max(d * 0.7, 0.012);
    if (t > 240.0) break;
  }
}

vec3 shadeOpaque(vec3 p, vec3 n, vec3 ro, vec3 rd, float t, bool reflected) {
  vec3 albedo;
  float roughness;
  float metalness;
  float glaze;
  bool water;
  bool foliage;
  bool wood;
  materialAt(p, n, albedo, roughness, metalness, glaze, water, foliage, wood);

  vec3 geometricNormal = n;
  if (water) return skyColor(reflect(rd, vec3(0.0, 1.0, 0.0)));

  float shadow = 0.0;
  float NdotL = max(dot(n, uSunDir), 0.0);
  if (foliage) NdotL = max((dot(n, uSunDir) + 0.22) / 1.22, 0.0);
  if (NdotL > 0.001) {
    if (reflected) {
      shadow = 0.65 + 0.35 * smoothstep(-0.25, 0.35, n.y);
    } else {
      shadow = softShadow(p + geometricNormal * 0.09 + uSunDir * 0.03, uSunDir, 0.03, 210.0, 5.2);
    }
  }

  float ao = reflected ? 0.78 : ambientOcclusion(p, geometricNormal);
  ao = mix(0.45, 1.0, ao);

  vec3 V = -rd;
  vec3 L = uSunDir;
  float NdotV = max(dot(n, V), 0.0);
  vec3 sunRadiance = uSunColor * uSunStrength * 0.94;

  // Diffuse with a little warm bounce from the plain and the brick terraces.
  vec3 diffuse = albedo * (1.0 - metalness) * NdotL * shadow * sunRadiance;
  float bounce = max(0.35 - n.y * 0.45, 0.0);
  vec3 sunBounce = albedo * vec3(0.42, 0.26, 0.135) * bounce * ao * (0.55 + 0.45 * shadow);

  // Specular lobe.
  vec3 H = normalize(L + V);
  float NdotH = max(dot(n, H), 0.0);
  float shininess = mix(420.0, 7.0, sqrt(roughness));
  float specTerm = pow(NdotH, shininess) * (0.045 + 0.46 * pow(1.0 - NdotV, 5.0));
  vec3 F0 = mix(vec3(0.04), albedo, metalness);
  float specWeight = max(smoothstep(0.70, 0.12, roughness), step(0.5, metalness));
  vec3 specular = F0 * specTerm * NdotL * shadow * sunRadiance * 2.8 * specWeight;

  // Sky dome ambient.
  vec3 skyAmbient = mix(uGroundColor * 0.42,
                        mix(uSkyHorizon, uSkyZenith, 0.50),
                        clamp(n.y * 0.5 + 0.5, 0.0, 1.0));
  vec3 ambient = albedo * skyAmbient * ao * uAmbientStrength;

  // Warm bounce from the sunlit plain.
  ambient += albedo * vec3(0.34, 0.225, 0.12) * max(0.45 - n.y * 0.55, 0.0) * ao * 0.26;

  // Damp brick at the foot of the tower and inside the gate passage.
  float baseDamp = smoothstep(6.0, 0.9, p.y) * smoothstep(18.0, 36.0, length(p.xz));
  ambient *= mix(1.0, 0.70, baseDamp * 0.45);

  if (foliage) {
    // Sunlight glowing through the thin fronds.
    float back = max(dot(-rd, uSunDir), 0.0);
    diffuse += albedo * uSunColor * uSunStrength * vec3(0.9, 1.0, 0.45) * back * 0.35;
    ambient *= 1.18;
  }
  vec3 color = diffuse + specular + ambient + sunBounce;

  // Glazed surfaces pick up a soft reflection of the sky, and gold gets its env.
  if (glaze > 0.5 || metalness > 0.25) {
    vec3 R = reflect(-V, n);
    R.y = abs(R.y);
    vec3 env = skyColor(normalize(R));
    float fres = 0.04 + 0.96 * pow(1.0 - NdotV, 5.0);
    float gloss = 1.0 - roughness;
    color += env * F0 * (0.30 + 0.70 * fres) * gloss * ao * 1.5;
  }

  // Atmospheric perspective: thicker near the dusty plain, thinner on high terraces.
  float heightFalloff = exp(-clamp(p.y, 0.0, 80.0) * 0.012);
  float fog = 1.0 - exp(-t * 0.00062 * (0.44 + 0.56 * heightFalloff));
  color = mix(color, hazeColor(rd), clamp(fog, 0.0, 0.46));
  return color;
}

vec3 shadeSurface(vec3 p, vec3 n, vec3 ro, vec3 rd, float t, bool allowRefl, bool reflected) {
  if (!isWaterPoint(p)) return shadeOpaque(p, n, ro, rd, t, reflected);

  vec3 wn = waterNormal(p.xz, t);
  vec3 V = -rd;
  float NdotV = max(dot(V, wn), 0.0);
  float fresnel = 0.02 + 0.98 * pow(1.0 - NdotV, 5.0);
  vec3 R = reflect(rd, wn);
  R.y = abs(R.y) + 0.02;
  R = normalize(R);
  vec3 origin = p + vec3(0.0, 0.06, 0.0) + wn * 0.05;
  vec3 reflCol;
  if (allowRefl) {
    float rt;
    bool rhit;
    traceReflection(origin, R, rt, rhit);
    if (rhit) {
      vec3 rp = origin + R * rt;
      vec3 rn = calcNormalQuick(rp, rt);
      reflCol = shadeOpaque(rp, rn, origin, R, t + rt, true);
    } else {
      reflCol = skyColor(R);
    }
  } else {
    reflCol = skyColor(R);
  }
  vec3 deep = vec3(0.045, 0.075, 0.060);
  vec3 silt = vec3(0.16, 0.125, 0.075);
  vec3 body = mix(deep, silt, 0.34 + 0.18 * fbm(vec3(p.xz * 0.6, 3.0), 2));
  vec3 color = mix(body, reflCol, clamp(fresnel * 1.05, 0.0, 1.0));
  float spec = pow(max(dot(R, uSunDir), 0.0), 180.0);
  color += uSunColor * uSunStrength * spec * 1.25;
  float fog = 1.0 - exp(-t * 0.0030);
  color = mix(color, hazeColor(rd), clamp(fog, 0.0, 0.55));
  return color;
}

vec3 calcNormalQuick(vec3 p, float t) {
  float e = max(0.004, t * 0.0007);
  vec2 k = vec2(1.0, -1.0);
  vec3 grad =
    k.xyy * mapScene(p + k.xyy * e) +
    k.yyx * mapScene(p + k.yyx * e) +
    k.yxy * mapScene(p + k.yxy * e) +
    k.xxx * mapScene(p + k.xxx * e);
  float len = length(grad);
  return len > 1e-7 ? grad / len : vec3(0.0, 1.0, 0.0);
}

// -----------------------------------------------------------------------------
// Ray marching
// -----------------------------------------------------------------------------
void traceScene(vec3 ro, vec3 rd, out float tHit, out bool hit) {
  tHit = 0.0;
  hit = false;
  float t = 0.04;
  const float maxDist = 520.0;

  // Skip empty air quickly to the tower's bounding box.
  for (int i = 0; i < 360; i++) {
    vec3 p = ro + rd * t;
    float d = mapScene(p);
    float eps = 0.0010 + t * 0.00026;
    if (d < eps) {
      tHit = t;
      hit = true;
      return;
    }
    float nearSurface = 1.0 - smoothstep(0.04, 0.80, d);
    float advance = mix(0.78, 0.48, nearSurface);
    t += max(d * advance, 0.003);
    if (t > maxDist) break;
  }
  tHit = min(t, maxDist);
}

void main() {
  vec2 jitter = uJitter / uResolution;
  vec2 screen = (gl_FragCoord.xy + jitter * 2.0) / uResolution * 2.0 - 1.0;
  screen.x *= uResolution.x / uResolution.y;
  vec3 rd = normalize(uCameraForward + uCameraRight * screen.x * uTanHalfFov + uCameraUp * screen.y * uTanHalfFov);
  vec3 ro = uCameraPos;

  float t;
  bool hit;
  traceScene(ro, rd, t, hit);

  vec3 color;
  if (hit) {
    vec3 p = ro + rd * t;
    vec3 n = calcNormalQuick(p, t);
    color = shadeSurface(p, n, ro, rd, t, true, false);
  } else {
    color = skyColor(rd);
  }

  if (any(isnan(color)) || any(isinf(color))) color = vec3(0.20, 0.16, 0.12);
  fragColor = vec4(clamp(color, 0.0, 120.0), 1.0);
}
`,Pi=`#version 300 es
precision highp float;

in vec2 vUv;
out vec4 fragColor;

uniform vec2 uResolution;
uniform vec2 uJitter;
uniform vec3 uCameraPos;
uniform vec3 uCameraRight;
uniform vec3 uCameraUp;
uniform vec3 uCameraForward;
uniform float uTanHalfFov;
uniform vec3 uSunDir;
uniform vec3 uSunColor;
uniform vec3 uSkyZenith;
uniform vec3 uSkyHorizon;
uniform vec3 uGroundColor;
uniform float uSunStrength;
uniform float uAmbientStrength;
uniform sampler2D uInscription;

const float PI = 3.141592653589793;
const float TAU = 6.283185307179586;

// -----------------------------------------------------------------------------
// Pharos of Alexandria — dimensions in metres
// A three-tier Hellenistic lighthouse on a rocky island: a battered square
// limestone tower, an octagonal gallery and a colonnaded lantern with a fire.
// -----------------------------------------------------------------------------
const float WATER_Y = 0.0;
const float BASE_Y = 3.2;
const float SQ_TOP = 35.2;
const float OCT_TOP = 63.2;
const float CYL_TOP = 79.2;
const float LANTERN_TOP = 88.4;
const float ROOF_TOP = 92.8;
const float STATUE_TOP = 102.8;
const float SQ_HW0 = 14.2;
const float SQ_HW1 = 12.5;
const float OCT_R0 = 10.6;
const float OCT_R1 = 9.3;
const float CYL_R0 = 6.5;
const float CYL_R1 = 5.8;
const float CAUSEWAY_TOP = 3.2;

// -----------------------------------------------------------------------------
// Noise and distance helpers
// -----------------------------------------------------------------------------
float hash12(vec2 p) {
  vec3 p3 = fract(vec3(p.xyx) * 0.1031);
  p3 += dot(p3, p3.yzx + 33.33);
  return fract((p3.x + p3.y) * p3.z);
}

float hash13(vec3 p) {
  p = fract(p * 0.1031);
  p += dot(p, p.zyx + 31.32);
  return fract((p.x + p.y) * p.z);
}

float vnoise(vec3 x) {
  vec3 i = floor(x);
  vec3 f = fract(x);
  f = f * f * (3.0 - 2.0 * f);
  float n000 = hash13(i + vec3(0.0, 0.0, 0.0));
  float n100 = hash13(i + vec3(1.0, 0.0, 0.0));
  float n010 = hash13(i + vec3(0.0, 1.0, 0.0));
  float n110 = hash13(i + vec3(1.0, 1.0, 0.0));
  float n001 = hash13(i + vec3(0.0, 0.0, 1.0));
  float n101 = hash13(i + vec3(1.0, 0.0, 1.0));
  float n011 = hash13(i + vec3(0.0, 1.0, 1.0));
  float n111 = hash13(i + vec3(1.0, 1.0, 1.0));
  return mix(
    mix(mix(n000, n100, f.x), mix(n010, n110, f.x), f.y),
    mix(mix(n001, n101, f.x), mix(n011, n111, f.x), f.y),
    f.z
  );
}

float fbm(vec3 p, int octaves) {
  float value = 0.0;
  float amplitude = 0.5;
  for (int i = 0; i < 5; i++) {
    if (i >= octaves) break;
    value += amplitude * vnoise(p);
    p = p * 2.03 + vec3(11.4, 3.1, 7.7);
    amplitude *= 0.5;
  }
  return value;
}

float sdBox(vec3 p, vec3 b) {
  vec3 q = abs(p) - b;
  return length(max(q, 0.0)) + min(max(q.x, max(q.y, q.z)), 0.0);
}

float sdBox2(vec2 p, vec2 b) {
  vec2 q = abs(p) - b;
  return length(max(q, 0.0)) + min(max(q.x, q.y), 0.0);
}

float sdCappedCylinderY(vec3 p, float radius, float y0, float y1) {
  float d = length(p.xz) - radius;
  float dy = max(y0 - p.y, p.y - y1);
  return min(max(d, dy), 0.0) + length(max(vec2(d, dy), 0.0));
}

float sdEllipsoid(vec3 p, vec3 r) {
  float k0 = length(p / r);
  float k1 = length(p / (r * r));
  return k0 * (k0 - 1.0) / max(k1, 0.00001);
}

float sdCappedConeY(vec3 p, float y0, float y1, float r0, float r1) {
  float h = max((y1 - y0) * 0.5, 0.0001);
  float c = (y0 + y1) * 0.5;
  vec2 q = vec2(length(p.xz), p.y - c);
  vec2 k1 = vec2(r1, h);
  vec2 k2 = vec2(r1 - r0, 2.0 * h);
  vec2 ca = vec2(q.x - min(q.x, (q.y < 0.0) ? r0 : r1), abs(q.y) - h);
  vec2 cb = q - k1 + k2 * clamp(dot(k1 - q, k2) / max(dot(k2, k2), 0.0001), 0.0, 1.0);
  float s = (cb.x < 0.0 && ca.y < 0.0) ? -1.0 : 1.0;
  return s * sqrt(min(dot(ca, ca), dot(cb, cb)));
}

float sdCapsule(vec3 p, vec3 a, vec3 b, float radius) {
  vec3 pa = p - a;
  vec3 ba = b - a;
  float h = clamp(dot(pa, ba) / max(dot(ba, ba), 1e-5), 0.0, 1.0);
  return length(pa - ba * h) - radius;
}

float smin(float a, float b, float k) {
  float h = clamp(0.5 + 0.5 * (b - a) / k, 0.0, 1.0);
  return mix(b, a, h) - k * h * (1.0 - h);
}

vec3 rotY(vec3 p, float a) {
  float cs = cos(a);
  float sn = sin(a);
  return vec3(cs * p.x + sn * p.z, p.y, -sn * p.x + cs * p.z);
}

float sdArch2D(vec2 q, float halfWidth, float spring, float radius) {
  float top = spring + sqrt(max(0.0, radius * radius - q.x * q.x));
  return max(abs(q.x) - halfWidth, q.y - top);
}

// An octagonal prism: the intersection of two squares, one rotated 45 degrees.
float sdOctPrism(vec3 p, float hw, float y0, float y1) {
  vec2 q = abs(p.xz);
  float d1 = max(q.x, q.y) - hw;
  vec2 qr = abs(vec2(p.x + p.z, p.z - p.x)) * 0.70710678;
  float d2 = max(qr.x, qr.y) - hw;
  return max(max(d1, d2), max(y0 - p.y, p.y - y1));
}

float sdSquareRing(vec3 p, float halfSize, float thick, float y0, float y1) {
  vec2 q = abs(p.xz);
  float d = abs(max(q.x, q.y) - halfSize) - thick;
  return max(max(d, y0 - p.y), p.y - y1);
}

float sdCylRing(vec3 p, float radius, float thick, float y0, float y1) {
  float d = abs(length(p.xz) - radius) - thick;
  return max(max(d, y0 - p.y), p.y - y1);
}

float hwAt(float y) {
  float t = clamp((y - BASE_Y) / (SQ_TOP - BASE_Y), 0.0, 1.0);
  return mix(SQ_HW0, SQ_HW1, t);
}

float octRAt(float y) {
  float t = clamp((y - SQ_TOP) / (OCT_TOP - SQ_TOP), 0.0, 1.0);
  return mix(OCT_R0, OCT_R1, t);
}

float cylRAt(float y) {
  float t = clamp((y - OCT_TOP) / (CYL_TOP - OCT_TOP), 0.0, 1.0);
  return mix(CYL_R0, CYL_R1, t);
}

float palmBaseY(vec2 xz) {
  return length(xz) < 36.0 ? 3.2 : 2.35;
}

// -----------------------------------------------------------------------------
// Island, sea and shore
// -----------------------------------------------------------------------------
float islandHeight(vec2 xz) {
  float r = length(xz);
  float n = fbm(vec3(xz * 0.085, 1.0), 3);
  float h = -3.4 + 0.45 * n;
  // Low rocky apron around a raised limestone precinct at 3.2 m.
  float apron = smoothstep(48.0, 31.0, r);
  float shelf = mix(-3.2, 1.9 + 0.9 * n, apron);
  h = max(h, shelf);
  float plateau = smoothstep(31.5, 28.6, r + (n - 0.5) * 1.4);
  h = max(h, mix(-0.6, 3.2, plateau));
  // The low Alexandrian shore, with the city terrace behind it.
  float shore = smoothstep(86.0, 102.0, xz.y);
  float sh = mix(-3.0, 2.35, shore);
  sh += (n - 0.5) * 0.30 * shore;
  h = max(h, sh);
  return h;
}

float terrainSDF(vec3 p) {
  return (p.y - islandHeight(p.xz)) * 0.55;
}

float waterSDF(vec3 p) {
  float h = islandHeight(p.xz);
  return max(p.y - WATER_Y, h + 0.06);
}

// -----------------------------------------------------------------------------
// The lighthouse
// -----------------------------------------------------------------------------
float squareTierSDF(vec3 p) {
  float y = p.y;
  float bb = sdBox(p - vec3(0.0, (BASE_Y + SQ_TOP) * 0.5, 0.0), vec3(15.6, (SQ_TOP - BASE_Y) * 0.5 + 1.4, 15.6));
  if (bb > 1.0) return bb * 0.94;
  float d = 1e5;
  // Eight courses with a slight batter.
  for (int i = 0; i < 8; i++) {
    float f0 = float(i) / 8.0;
    float f1 = float(i + 1) / 8.0;
    float y0 = BASE_Y + f0 * (SQ_TOP - BASE_Y);
    float y1 = BASE_Y + f1 * (SQ_TOP - BASE_Y);
    float hw = mix(SQ_HW0, SQ_HW1, f0);
    d = min(d, sdBox(p - vec3(0.0, (y0 + y1) * 0.5, 0.0), vec3(hw, (y1 - y0) * 0.5 + 0.01, hw)));
    if (i < 7) d = min(d, sdBox(p - vec3(0.0, y1, 0.0), vec3(hw + 0.16, 0.09, hw + 0.16)));
  }
  // Plinth and top cornice.
  d = min(d, sdBox(p - vec3(0.0, BASE_Y + 0.32, 0.0), vec3(SQ_HW0 + 0.55, 0.32, SQ_HW0 + 0.55)));
  d = min(d, sdBox(p - vec3(0.0, SQ_TOP + 0.22, 0.0), vec3(SQ_HW1 + 0.62, 0.22, SQ_HW1 + 0.62)));

  // Corner pilasters, following the batter in three stacked blocks.
  for (int s = 0; s < 4; s++) {
    float sx = (s == 0 || s == 3) ? -1.0 : 1.0;
    float sz = (s < 2) ? -1.0 : 1.0;
    for (int j = 0; j < 3; j++) {
      float y0 = BASE_Y + float(j) * 10.0;
      float y1 = min(y0 + 10.0, SQ_TOP);
      float hw = mix(SQ_HW0, SQ_HW1, (y0 - BASE_Y) / (SQ_TOP - BASE_Y));
      vec3 c = vec3(sx * (hw - 0.55), (y0 + y1) * 0.5, sz * (hw - 0.55));
      d = min(d, sdBox(p - c, vec3(1.15, (y1 - y0) * 0.5, 1.15)));
      d = min(d, sdBox(p - vec3(c.x, y1, c.z), vec3(1.35, 0.14, 1.35)));
    }
  }

  // Entrance door on the +Z face, facing the mole.
  float door = sdArch2D(vec2(p.x, p.y - BASE_Y), 2.1, 4.6, 2.1);
  float doorCut = max(door, (SQ_HW1 - 1.35) - p.z);
  doorCut = max(doorCut, abs(p.x) - 3.4);
  d = max(d, -doorCut);

  // Two rows of blind arched windows on each face.
  if (d < 1.2) {
    vec2 aq = abs(p.xz);
    float face = max(aq.x, aq.y);
    float u = (aq.x > aq.y) ? p.z : p.x;
    float hw = hwAt(p.y);
    if (abs(u) < hw - 2.2) {
      float w1 = sdArch2D(vec2(u, p.y - 11.8), 1.05, 2.4, 1.05);
      float w2 = sdArch2D(vec2(u, p.y - 24.2), 1.05, 2.4, 1.05);
      float cut = min(w1, w2);
      cut = max(cut, (hw - 0.55) - face);
      d = max(d, -cut);
    }
  }
  return d * 0.94;
}

float octagonTierSDF(vec3 p) {
  float bb = sdBox(p - vec3(0.0, (SQ_TOP + OCT_TOP) * 0.5, 0.0), vec3(12.0, (OCT_TOP - SQ_TOP) * 0.5 + 1.2, 12.0));
  if (bb > 1.0) return bb * 0.94;
  float d = 1e5;
  for (int i = 0; i < 6; i++) {
    float f0 = float(i) / 6.0;
    float f1 = float(i + 1) / 6.0;
    float y0 = SQ_TOP + f0 * (OCT_TOP - SQ_TOP);
    float y1 = SQ_TOP + f1 * (OCT_TOP - SQ_TOP);
    float hw = mix(OCT_R0, OCT_R1, f0);
    d = min(d, sdOctPrism(p, hw, y0, y1));
    if (i < 5) d = min(d, sdOctPrism(p, hw + 0.14, y1 - 0.08, y1 + 0.08));
  }
  d = min(d, sdOctPrism(p, OCT_R0 + 0.5, SQ_TOP - 0.28, SQ_TOP + 0.28));
  d = min(d, sdOctPrism(p, OCT_R1 + 0.55, OCT_TOP - 0.22, OCT_TOP + 0.28));

  // Windows on each of the eight faces.
  if (d < 1.0) {
    float ang = atan(p.z, p.x);
    float sec = TAU / 8.0;
    float u = (fract(ang / sec + 0.5) - 0.5) * sec * length(p.xz);
    float ap = octRAt(p.y);
    float w1 = sdArch2D(vec2(u, p.y - 40.5), 0.85, 2.0, 0.85);
    float w2 = sdArch2D(vec2(u, p.y - 51.5), 0.85, 2.0, 0.85);
    float cut = min(w1, w2);
    cut = max(cut, (ap - 0.5) - length(p.xz));
    d = max(d, -cut);
  }
  return d * 0.94;
}

float cylinderTierSDF(vec3 p) {
  float bb = sdBox(p - vec3(0.0, (OCT_TOP + CYL_TOP) * 0.5, 0.0), vec3(7.6, (CYL_TOP - OCT_TOP) * 0.5 + 1.4, 7.6));
  if (bb > 1.0) return bb * 0.94;
  float d = sdCappedConeY(p, OCT_TOP, CYL_TOP, CYL_R0, CYL_R1);
  d = min(d, sdCappedCylinderY(p, CYL_R0 + 0.55, OCT_TOP - 0.28, OCT_TOP + 0.28));
  d = min(d, sdCappedCylinderY(p, CYL_R1 + 0.6, CYL_TOP - 0.22, CYL_TOP + 0.3));

  // Eight tall windows.
  if (d < 0.9) {
    float ang = atan(p.z, p.x);
    float sec = TAU / 8.0;
    float u = (fract(ang / sec + 0.5) - 0.5) * sec * length(p.xz);
    float w1 = sdArch2D(vec2(u, p.y - 66.8), 0.8, 2.4, 0.8);
    float w2 = sdArch2D(vec2(u, p.y - 74.2), 0.8, 2.0, 0.8);
    float cut = min(w1, w2);
    cut = max(cut, (cylRAt(p.y) - 0.45) - length(p.xz));
    d = max(d, -cut);
  }

  // Sixteen shallow fluting ribs.
  for (int i = 0; i < 16; i++) {
    float a = float(i) * TAU / 16.0;
    vec2 dir = vec2(cos(a), sin(a));
    float tt = dot(p.xz, vec2(-dir.y, dir.x));
    if (abs(tt) < 0.24 && p.y > OCT_TOP + 0.5 && p.y < CYL_TOP - 0.5) {
      vec3 a0 = vec3(dir.x * (cylRAt(OCT_TOP) + 0.04), OCT_TOP + 0.2, dir.y * (cylRAt(OCT_TOP) + 0.04));
      vec3 a1 = vec3(dir.x * (cylRAt(CYL_TOP) + 0.04), CYL_TOP - 0.2, dir.y * (cylRAt(CYL_TOP) + 0.04));
      d = min(d, sdCapsule(p, a0, a1, 0.15));
    }
  }
  return d * 0.94;
}

float lanternSDF(vec3 p) {
  float bb = sdBox(p - vec3(0.0, (CYL_TOP + ROOF_TOP) * 0.5, 0.0), vec3(7.6, (ROOF_TOP - CYL_TOP) * 0.5 + 1.6, 7.6));
  if (bb > 1.0) return bb * 0.92;
  float d = 1e5;
  // Gallery floor.
  d = min(d, sdCappedCylinderY(p, 7.0, CYL_TOP - 0.2, CYL_TOP + 0.3));

  // Eight columns.
  for (int i = 0; i < 8; i++) {
    float a = float(i) * TAU / 8.0 + 0.3927;
    vec2 c = vec2(cos(a), sin(a)) * 4.9;
    d = min(d, sdCappedCylinderY(p - vec3(c.x, 0.0, c.y), 0.3, CYL_TOP + 0.3, LANTERN_TOP));
    d = min(d, sdBox(p - vec3(c.x, CYL_TOP + 0.5, c.y), vec3(0.55, 0.2, 0.55)));
    d = min(d, sdBox(p - vec3(c.x, LANTERN_TOP - 0.3, c.y), vec3(0.6, 0.25, 0.6)));
  }

  // Entablature and pyramidal roof.
  d = min(d, sdCappedCylinderY(p, 5.7, LANTERN_TOP - 0.2, LANTERN_TOP + 0.9));
  d = min(d, sdCappedConeY(p, LANTERN_TOP + 0.9, ROOF_TOP, 5.5, 0.45));
  d = min(d, sdCappedConeY(p, ROOF_TOP, ROOF_TOP + 1.2, 0.35, 0.04));

  // Bronze brazier and fire.
  d = min(d, sdCappedConeY(p, 84.6, 85.8, 1.5, 0.95));
  d = min(d, sdEllipsoid(p - vec3(0.0, 86.7, 0.0), vec3(0.9, 1.5, 0.9)));
  return d * 0.92;
}

float statueSDF(vec3 p) {
  vec3 q = p - vec3(0.0, ROOF_TOP, 0.0);
  float bb = sdBox(q - vec3(0.0, 5.1, 0.0), vec3(2.0, 5.4, 2.0));
  if (bb > 1.0) return bb * 0.9;
  float d = sdBox(q - vec3(0.0, 0.45, 0.0), vec3(1.15, 0.45, 1.15));
  // Robed body.
  d = min(d, sdCappedConeY(q, 0.9, 5.1, 1.05, 0.62));
  d = smin(d, sdEllipsoid(q - vec3(0.0, 5.9, 0.0), vec3(0.62, 0.95, 0.45)), 0.25);
  d = min(d, sdEllipsoid(q - vec3(0.0, 6.9, 0.0), vec3(0.30, 0.38, 0.30)));
  // Right arm raised with a torch, left arm lowered.
  d = min(d, sdCapsule(q, vec3(0.52, 6.25, 0.0), vec3(1.05, 8.2, 0.0), 0.18));
  d = min(d, sdCapsule(q, vec3(1.05, 8.2, 0.0), vec3(0.92, 9.2, 0.0), 0.13));
  d = min(d, sdCapsule(q, vec3(-0.52, 6.25, 0.0), vec3(-0.95, 4.9, 0.1), 0.17));
  // Torch and flame.
  d = min(d, sdCappedConeY(q - vec3(0.92, 9.35, 0.0), 0.0, 0.9, 0.16, 0.05));
  d = min(d, sdEllipsoid(q - vec3(0.92, 9.7, 0.0), vec3(0.16, 0.32, 0.16)));
  // Rayed crown, springing from the brow of the head.
  for (int i = 0; i < 7; i++) {
    float a = float(i) * TAU / 7.0;
    vec3 c = vec3(cos(a) * 0.20, 7.24, sin(a) * 0.20);
    vec3 tip = vec3(cos(a) * 0.92, 7.92, sin(a) * 0.92);
    d = min(d, sdCapsule(q, c, tip, 0.055));
  }
  return d * 0.9;
}

float towerSDF(vec3 p) {
  float env = sdBox(p - vec3(0.0, 52.0, 0.0), vec3(20.0, 52.5, 20.0));
  if (env > 1.5) return env;
  float d = 1e5;
  d = min(d, squareTierSDF(p));
  d = min(d, octagonTierSDF(p));
  d = min(d, cylinderTierSDF(p));
  d = min(d, lanternSDF(p));
  d = min(d, statueSDF(p));
  return d;
}

// -----------------------------------------------------------------------------
// Fortifications, mole and harbour
// -----------------------------------------------------------------------------
float fortSDF(vec3 p) {
  float r = length(p.xz);
  float bound = max(max(r - 32.6, 26.0 - r), max(2.3 - p.y, p.y - 8.2));
  // Keep the early-out above the raymarch epsilon so the bounding shell is
  // never mistaken for a surface.
  if (bound > 0.06) return bound + 0.2;
  // Low limestone precinct wall, so the base tier stays visible from the mole.
  float d = sdCylRing(p, 29.6, 0.9, 2.3, 4.65);
  float ang = atan(p.z, p.x);
  float mf = fract(ang * 26.0 / TAU);
  float merlon = step(0.24, mf) * step(mf, 0.76);
  d = min(d, sdCylRing(p, 29.6, 0.96, 4.65, 4.65 + 0.55 * merlon));
  // Gate toward the mole on the +Z side.
  float gate = sdBox(p - vec3(0.0, 4.0, 29.6), vec3(3.2, 2.5, 2.2));
  d = max(d, -gate);
  // Three low round bastions around the landward arc.
  for (int i = 0; i < 3; i++) {
    float a = PI + float(i) * PI * 0.5;
    vec2 c = vec2(cos(a), sin(a)) * 29.6;
    d = min(d, sdCappedCylinderY(p - vec3(c.x, 0.0, c.y), 2.0, 2.3, 5.5));
    d = min(d, sdCappedConeY(p - vec3(c.x, 0.0, c.y), 5.5, 6.45, 2.25, 0.35));
  }
  return d * 0.9;
}

float causewaySDF(vec3 p) {
  float bb = sdBox(p - vec3(0.0, 1.55, 63.0), vec3(4.8, 2.7, 36.2));
  if (bb > 0.5) return bb * 0.9;
  float d = sdBox(p - vec3(0.0, CAUSEWAY_TOP - 0.15, 63.0), vec3(4.4, 0.15, 36.0));
  d = min(d, sdBox(p - vec3(-4.25, CAUSEWAY_TOP + 0.4, 63.0), vec3(0.22, 0.4, 36.0)));
  d = min(d, sdBox(p - vec3( 4.25, CAUSEWAY_TOP + 0.4, 63.0), vec3(0.22, 0.4, 36.0)));
  // Arched spandrel wall below the deck.
  float wall = sdBox(p - vec3(0.0, 1.1, 63.0), vec3(3.9, 2.0, 35.5));
  float az = abs(mod(p.z - 31.0, 16.0) - 8.0);
  float archR = 5.4;
  float topA = -1.0 + sqrt(max(0.0, archR * archR - az * az));
  float cut = max(az - archR, p.y - topA);
  wall = max(wall, -cut);
  d = min(d, wall);
  return d * 0.9;
}

float quaySDF(vec3 p) {
  float bb = sdBox(p - vec3(0.0, 1.55, 95.0), vec3(201.0, 1.8, 7.0));
  if (bb > 0.5) return bb * 0.9;
  float d = sdBox(p - vec3(0.0, 1.55, 96.0), vec3(200.0, 1.65, 5.5));
  d = min(d, sdBox(p - vec3(0.0, 0.45, 90.6), vec3(200.0, 0.45, 1.2)));
  d = min(d, sdBox(p - vec3(0.0, 0.15, 89.5), vec3(200.0, 0.15, 1.0)));
  return d * 0.9;
}

float rocksSDF(vec3 p) {
  float r = length(p.xz);
  float bb = max(max(r - 50.0, 32.0 - r), max(-2.5 - p.y, p.y - 5.5));
  if (bb > 0.2) return bb * 0.72;
  float d = 1e5;
  for (int i = 0; i < 10; i++) {
    float fi = float(i);
    float a = fi * 2.39996;
    float rr = 34.0 + 5.0 * fract(sin(fi * 7.7) * 437.5);
    vec2 c = vec2(cos(a), sin(a)) * rr;
    float s = 1.1 + 1.4 * fract(sin(fi * 3.3) * 125.5);
    d = min(d, sdEllipsoid(p - vec3(c.x, -0.5 + 0.7 * fract(sin(fi * 9.1) * 43.0), c.y), vec3(s * 1.7, s, s * 1.3)));
  }
  return d * 0.72;
}

// -----------------------------------------------------------------------------
// Alexandria along the shore
// -----------------------------------------------------------------------------
const float CITY_CELL = 15.0;

float citySDF(vec3 p) {
  float bbc = sdBox(p - vec3(0.0, 7.0, 175.0), vec3(203.0, 6.5, 76.0));
  if (bbc > 1.0) return bbc * 0.8;
  vec2 cell0 = floor(p.xz / CITY_CELL);
  float d = 1e5;
  for (int j = -1; j <= 1; j++) {
    for (int i = -1; i <= 1; i++) {
      vec2 cell = cell0 + vec2(float(i), float(j));
      if (hash12(cell + 2.7) > 0.76) continue;
      vec2 ctr = (cell + 0.5) * CITY_CELL + (vec2(hash12(cell + 7.1), hash12(cell + 11.3)) - 0.5) * 3.0;
      if (ctr.y < 104.0 || abs(ctr.x) < 9.0) continue;
      vec2 hsz = mix(vec2(4.2), vec2(6.8), hash12(cell + 13.7));
      float ground = 2.35;
      float top = ground + mix(3.0, 8.5, hash12(cell + 17.9));
      vec3 q = vec3(p.x - ctr.x, p.y, p.z - ctr.y);
      d = min(d, sdBox(q - vec3(0.0, (ground + top) * 0.5, 0.0), vec3(hsz.x, (top - ground) * 0.5, hsz.y)));
      d = min(d, sdBox(q - vec3(0.0, top + 0.12, 0.0), vec3(hsz.x + 0.25, 0.12, hsz.y + 0.25)));
      if (hash12(cell + 23.1) > 0.80) {
        d = min(d, sdEllipsoid(q - vec3(0.0, top, 0.0), vec3(hsz.x * 0.62, 1.6, hsz.y * 0.62)));
      }
    }
  }
  return d * 0.8;
}

// -----------------------------------------------------------------------------
// Boats in the harbour
// -----------------------------------------------------------------------------
const int N_BOATS = 5;
const vec4 BOATS[5] = vec4[5](
  vec4( 34.0, 48.0,  0.55, 1.00),
  vec4( 64.0, 58.0,  2.10, 0.90),
  vec4(-38.0, 58.0, -1.20, 1.10),
  vec4( 28.0, 84.0,  3.20, 0.85),
  vec4(-56.0, 80.0,  0.20, 0.95)
);

float boatOne(vec3 p, int idx) {
  vec4 bd = BOATS[idx];
  vec3 q = rotY(p - vec3(bd.x, WATER_Y, bd.y), bd.z) / bd.w;
  float bound = sdBox(q - vec3(0.0, 3.6, 0.0), vec3(6.4, 4.6, 2.4));
  if (bound > 1.0) return bound * bd.w;
  float d = 1e5;
  // Hull, cut open at the gunwale.
  float hull = sdEllipsoid(q - vec3(0.0, 0.55, 0.0), vec3(5.2, 1.05, 1.65));
  hull = max(hull, q.y - 1.28);
  float well = sdBox(q - vec3(0.0, 1.16, 0.0), vec3(3.9, 0.16, 1.05));
  hull = max(hull, -well);
  d = min(d, hull);
  d = min(d, sdBox(q - vec3(0.0, 1.18, 0.0), vec3(4.0, 0.07, 1.12)));
  d = min(d, sdBox(q - vec3(-3.4, 1.7, 0.0), vec3(1.1, 0.55, 1.0)));
  // Mast and yard.
  d = min(d, sdCapsule(q, vec3(0.0, 1.1, 0.0), vec3(0.0, 7.8, 0.0), 0.11));
  d = min(d, sdCapsule(q, vec3(-2.8, 6.9, 0.0), vec3(2.8, 6.9, 0.0), 0.07));
  // Bellied square sail.
  if (abs(q.x) < 2.9 && q.y > 2.2 && q.y < 6.9) {
    float billow = 0.45 * sin((q.x + 2.9) / 5.8 * PI) * sin((q.y - 2.2) / 4.7 * PI);
    d = min(d, sdBox(vec3(q.x, q.y - 4.55, q.z - billow), vec3(2.75, 2.3, 0.045)));
  }
  // Steering oar.
  d = min(d, sdCapsule(q, vec3(-4.4, 1.3, 0.7), vec3(-6.2, -0.3, 1.4), 0.07));
  return d * bd.w;
}

float boatField(vec3 p) {
  int best = 0;
  float bd = 1e5;
  for (int i = 0; i < N_BOATS; i++) {
    float dd = length(p.xz - BOATS[i].xy);
    if (dd < bd) { bd = dd; best = i; }
  }
  if (bd > 8.0) return bd - 6.0;
  return boatOne(p, best);
}

float boatShadowField(vec3 p) {
  float d = 1e5;
  for (int i = 0; i < N_BOATS; i++) {
    vec4 bd = BOATS[i];
    vec3 q = rotY(p - vec3(bd.x, WATER_Y, bd.y), bd.z) / bd.w;
    float hull = sdEllipsoid(q - vec3(0.0, 0.55, 0.0), vec3(5.2, 1.05, 1.65));
    hull = max(hull, q.y - 1.28);
    float sail = sdBox(q - vec3(0.0, 4.55, 0.0), vec3(2.75, 2.3, 0.05));
    d = min(d, min(hull, min(sail, sdCapsule(q, vec3(0.0, 1.1, 0.0), vec3(0.0, 7.8, 0.0), 0.11))));
  }
  return d;
}

// -----------------------------------------------------------------------------
// Date palms
// -----------------------------------------------------------------------------
const int N_PALMS = 10;
const vec4 PALMS[10] = vec4[10](
  vec4( 19.0,  17.0,  9.8, 0.3), vec4(-17.0,  21.0, 10.6, 1.7),
  vec4( 22.0, -17.0,  9.4, 2.4), vec4(-20.0, -19.0, 10.2, 4.1),
  vec4( 28.0, 118.0, 10.8, 0.8), vec4(-34.0, 132.0,  9.6, 3.3),
  vec4( 56.0, 112.0, 11.0, 5.0), vec4(-72.0, 148.0, 10.2, 2.9),
  vec4( 84.0, 166.0, 11.4, 1.1), vec4(-112.0, 126.0, 10.8, 4.7)
);

vec2 palmLean(float ph) {
  float a = ph * 2.31;
  return vec2(cos(a), sin(a)) * (0.5 + 0.35 * sin(ph * 2.7));
}

float frondSDF(vec3 f, float len, float s0, float s1, float toothPhase) {
  float u = clamp(f.x / len, 0.0, 1.0);
  float C = (s1 + s0) / 1.5;
  float B = -s0 - 0.75 * C;
  float yc = 0.22 + len * (s0 * u + B * u * u + C * u * u * u);
  float slope = s0 + 2.0 * B * u + 3.0 * C * u * u;
  float invs = inversesqrt(1.0 + slope * slope);
  float vdist = abs(f.y - yc) * invs;
  float env = sin(u * PI);
  float saw = abs(fract(f.x * 3.05 + toothPhase) - 0.5) * 2.0;
  float teeth = 0.55 + 0.45 * smoothstep(0.10, 0.50, saw);
  float w = (0.12 + 0.35 * pow(max(env, 0.0), 0.40)) * mix(1.0, 0.58, smoothstep(0.55, 1.0, u)) * teeth;
  float th = 0.105 * (0.35 + 0.65 * env);
  float d = max(vdist - th, abs(f.z) - w);
  d = max(d, max(-f.x, f.x - len));
  d = max(d, (abs(f.z) - w) * 1.15);
  return d * 0.72;
}

float palmOne(vec3 p, int idx) {
  vec4 pd = PALMS[idx];
  float base = palmBaseY(pd.xy);
  vec3 q = p - vec3(pd.x, base, pd.y);
  float h = pd.z;
  float ph = pd.w;
  vec2 lean = palmLean(ph);
  float t = clamp(q.y / h, 0.0, 1.0);
  vec2 off = lean * t * t * 2.3;
  vec2 tq = q.xz - off;
  float bound = max(length(tq) - 7.6, max(-q.y - 0.4, q.y - (h + 5.2)));
  if (bound > 1.0) return bound;

  float d = sdCappedConeY(vec3(tq.x, q.y, tq.y), -0.1, h, 0.48, 0.26);
  d = smin(d, sdCappedConeY(vec3(tq.x, q.y, tq.y), -0.25, 0.9, 0.80, 0.48), 0.16);

  vec2 crown = lean * 2.3;
  vec3 c = vec3(q.x - crown.x, q.y - h, q.z - crown.y);
  float crownD = 1e5;
  for (int i = 0; i < 14; i++) {
    float fi = float(i);
    float rnd = fract(sin(fi * 12.9898 + ph * 31.7) * 43758.5453);
    float rnd2 = fract(sin(fi * 78.233 + ph * 9.1) * 12543.853);
    float ring = clamp(fi / 13.0, 0.0, 1.0);
    float a = fi * 2.39996 + ph * 3.0 + rnd2 * 0.28;
    float s0 = mix(2.40, 0.52, smoothstep(0.0, 1.0, ring)) + (rnd - 0.5) * 0.30;
    float s1 = mix(-0.15, -2.45, pow(ring, 1.2)) + (rnd2 - 0.5) * 0.25;
    float len = mix(3.3, 4.7, rnd);
    vec3 f = rotY(c, -a);
    crownD = min(crownD, frondSDF(f, len, s0, s1, ph * 3.0 + fi * 1.7));
  }
  crownD = min(crownD, sdEllipsoid(c - vec3(0.0, 0.10, 0.0), vec3(0.40, 0.42, 0.40)));
  return min(d * 0.95, crownD * 0.90);
}

float palmField(vec3 p) {
  int best = 0;
  float bd = 1e5;
  for (int i = 0; i < N_PALMS; i++) {
    float dd = length(p.xz - PALMS[i].xy);
    if (dd < bd) { bd = dd; best = i; }
  }
  if (bd > 8.0) return bd - 7.0;
  return palmOne(p, best);
}

float palmShadowField(vec3 p) {
  float d = 1e5;
  for (int i = 0; i < N_PALMS; i++) {
    vec4 pd = PALMS[i];
    float base = palmBaseY(pd.xy);
    vec2 lean = palmLean(pd.w) * 2.3;
    vec2 cc = pd.xy + lean;
    vec3 c = vec3(p.x - cc.x, p.y - (base + pd.z + 0.2), p.z - cc.y);
    float canopy = sdEllipsoid(c - vec3(0.0, 0.6, 0.0), vec3(3.4, 1.55, 3.4));
    float trunk = sdCapsule(p, vec3(pd.x, base, pd.y), vec3(cc.x, base + pd.z, cc.y), 0.38);
    d = min(d, min(canopy, trunk));
  }
  return d;
}

// -----------------------------------------------------------------------------
// Figures on the mole and the quay
// -----------------------------------------------------------------------------
const int N_PEOPLE = 6;
const vec4 PEOPLE[6] = vec4[6](
  vec4( 1.2, 3.20, 44.0,  0.40),
  vec4(-1.4, 3.20, 52.0, -0.50),
  vec4( 2.2, 3.20, 66.0,  0.20),
  vec4(-2.0, 3.20, 74.0,  0.70),
  vec4( 6.0, 3.20, 18.0, -0.30),
  vec4(-7.0, 3.20, 21.0,  0.60)
);

float personScale(int idx) {
  return 0.92 + 0.16 * fract(sin(float(idx) * 12.3 + 1.7) * 43.7);
}

float personOne(vec3 p, int idx) {
  vec4 pp = PEOPLE[idx];
  float s = personScale(idx);
  vec3 q = rotY(p - vec3(pp.x, pp.y, pp.z), pp.w) / s;
  float bound = sdBox(q - vec3(0.0, 0.95, 0.0), vec3(0.60, 1.15, 0.60));
  if (bound > 0.5) return bound * s;
  float d = sdCappedConeY(q, 0.04, 1.18, 0.285, 0.175);
  d = smin(d, sdEllipsoid(q - vec3(0.0, 0.75, -0.03), vec3(0.24, 0.52, 0.22)), 0.08);
  d = smin(d, sdEllipsoid(q - vec3(0.0, 1.30, 0.0), vec3(0.245, 0.20, 0.155)), 0.06);
  d = min(d, sdEllipsoid(q - vec3(0.0, 1.62, 0.015), vec3(0.108, 0.135, 0.115)));
  float cap = hash12(vec2(float(idx), 4.4));
  if (cap > 0.25) {
    d = smin(d, sdEllipsoid(q - vec3(0.0, 1.695, -0.02), vec3(0.132, 0.095, 0.136)), 0.035);
  }
  float swing = sin(float(idx) * 2.1) * 0.22;
  d = smin(d, sdCapsule(q, vec3(-0.23, 1.40, 0.0), vec3(-0.285, 0.92, swing), 0.060), 0.04);
  d = smin(d, sdCapsule(q, vec3( 0.23, 1.40, 0.0), vec3( 0.285, 0.92, -swing), 0.060), 0.04);
  return d * s * 0.85;
}

float peopleField(vec3 p) {
  int best = 0;
  float bd = 1e5;
  for (int i = 0; i < N_PEOPLE; i++) {
    vec3 c = vec3(PEOPLE[i].x, PEOPLE[i].y + 1.0, PEOPLE[i].z);
    float dd = length(p - c);
    if (dd < bd) { bd = dd; best = i; }
  }
  if (bd > 3.2) return bd - 1.25;
  return personOne(p, best);
}

// -----------------------------------------------------------------------------
// Scene composition
// -----------------------------------------------------------------------------
float environmentSDF(vec3 p) {
  float d = terrainSDF(p);
  d = min(d, waterSDF(p));
  d = min(d, fortSDF(p));
  d = min(d, causewaySDF(p));
  d = min(d, quaySDF(p));
  d = min(d, rocksSDF(p));
  d = min(d, citySDF(p));
  d = min(d, palmField(p));
  d = min(d, boatField(p));
  d = min(d, peopleField(p));
  return d;
}

float mapScene(vec3 p) {
  return min(environmentSDF(p), towerSDF(p));
}

float mapShadow(vec3 p) {
  float d = 1e5;
  d = min(d, fortSDF(p));
  d = min(d, causewaySDF(p));
  d = min(d, quaySDF(p));
  d = min(d, rocksSDF(p));
  d = min(d, citySDF(p));
  d = min(d, palmShadowField(p));
  d = min(d, towerSDF(p));
  return d;
}

// -----------------------------------------------------------------------------
// Mediterranean sky and sea haze
// -----------------------------------------------------------------------------
vec3 skyColor(vec3 rd) {
  float up = clamp(rd.y, 0.0, 1.0);
  vec3 col = mix(uSkyHorizon, uSkyZenith, pow(up, 0.46));

  float sunAmount = max(dot(rd, uSunDir), 0.0);
  col += uSunColor * pow(sunAmount, 8.0) * 0.15;
  col += uSunColor * pow(sunAmount, 90.0) * 0.48;
  col += uSunColor * pow(sunAmount, 1600.0) * 18.0;

  // A bright, salty haze along the sea horizon.
  float horizon = 1.0 - smoothstep(0.0, 0.14, up);
  col = mix(col, mix(uSkyHorizon, vec3(0.66, 0.72, 0.74), 0.36), horizon * 0.30);

  // Fair-weather cumulus, carried in from the sea.
  if (rd.y > 0.01) {
    vec2 cuv = rd.xz / (rd.y + 0.18) * 0.50 + vec2(2.1, 1.3);
    float base = fbm(vec3(cuv, 3.7), 4);
    float detail = fbm(vec3(cuv * 2.6 + 5.0, 7.1), 3);
    float dens = base + detail * 0.26 - 0.045;
    float cloud = smoothstep(0.505, 0.615, dens);
    cloud *= smoothstep(0.01, 0.10, rd.y);
    if (cloud > 0.002) {
      vec2 sunUv = normalize(uSunDir.xz + vec2(1e-4)) * 0.12;
      float litSample = fbm(vec3(cuv + sunUv, 3.7), 3);
      float lit = clamp(0.55 + (base - litSample) * 5.0, 0.08, 1.0);
      vec3 cloudDark = mix(uSkyZenith * 1.10, uSkyHorizon * 0.55, 0.35) * 0.85 + vec3(0.03);
      vec3 cloudLit = uSunColor * 1.18 + uSkyHorizon * 0.50 + vec3(0.12);
      vec3 ccol = mix(cloudDark, cloudLit, lit);
      ccol = mix(ccol, uSkyHorizon, 0.20 * (1.0 - up));
      col = mix(col, ccol, cloud * 0.92);
    }
  }
  return col;
}

vec3 hazeColor(vec3 rd) {
  vec3 h = mix(uSkyHorizon, uSkyZenith, 0.12);
  float s = max(dot(rd, uSunDir), 0.0);
  vec3 sea = vec3(0.44, 0.53, 0.56);
  return mix(h, sea, 0.30) * 0.94 + uSunColor * (0.04 + 0.09 * pow(s, 6.0));
}

// -----------------------------------------------------------------------------
// Procedural masonry helpers
// -----------------------------------------------------------------------------
vec3 brickInfo(vec2 uv, vec2 size) {
  vec2 bp = uv / size;
  float row = floor(bp.y);
  bp.x += 0.5 * mod(row, 2.0);
  vec2 id = floor(bp);
  vec2 f = fract(bp);
  vec2 fw = fwidth(bp);
  vec2 w = vec2(0.04, 0.06) + fw * 1.25;
  float faceX = smoothstep(0.0, w.x, f.x) * smoothstep(0.0, w.x, 1.0 - f.x);
  float faceY = smoothstep(0.0, w.y, f.y) * smoothstep(0.0, w.y, 1.0 - f.y);
  float face = faceX * faceY;
  float fade = clamp(1.0 - 2.2 * max(fw.x, fw.y), 0.0, 1.0);
  float tone = mix(0.5, hash12(id + 3.1), fade);
  float tone2 = mix(0.5, hash12(id + 17.3), fade);
  return vec3(tone, 1.0 - face, tone2);
}

float brickFaceAt(vec2 uv, vec2 size, vec2 w) {
  vec2 bp = uv / size;
  float row = floor(bp.y);
  bp.x += 0.5 * mod(row, 2.0);
  vec2 f = fract(bp);
  float fx = smoothstep(0.0, w.x, f.x) * smoothstep(0.0, w.x, 1.0 - f.x);
  float fy = smoothstep(0.0, w.y, f.y) * smoothstep(0.0, w.y, 1.0 - f.y);
  return fx * fy;
}

vec3 brickBump(vec3 n, vec2 uv, vec2 size, vec3 T, vec3 B, float strength) {
  vec2 bp = uv / size;
  vec2 fw = fwidth(bp);
  vec2 w = vec2(0.04, 0.06) + fw * 1.25;
  float e = 0.008;
  float h0 = brickFaceAt(uv, size, w);
  float hu = brickFaceAt(uv + vec2(e, 0.0), size, w);
  float hv = brickFaceAt(uv + vec2(0.0, e), size, w);
  float gx = (hu - h0) / e;
  float gy = (hv - h0) / e;
  float fade = clamp(1.0 - 2.0 * max(fw.x, fw.y), 0.0, 1.0);
  vec3 g = T * gx + B * gy;
  g -= n * dot(g, n);
  return normalize(n - g * strength * fade);
}

vec3 detailNormal(vec3 n, vec3 p, float frequency, float strength) {
  const float e = 0.04;
  float h0 = vnoise(p * frequency);
  vec3 grad = vec3(
    vnoise((p + vec3(e, 0.0, 0.0)) * frequency) - h0,
    vnoise((p + vec3(0.0, e, 0.0)) * frequency) - h0,
    vnoise((p + vec3(0.0, 0.0, e)) * frequency) - h0
  ) / e;
  grad -= n * dot(grad, n);
  return normalize(n - grad * strength);
}

// -----------------------------------------------------------------------------
// Materials
// -----------------------------------------------------------------------------
const vec3 STONE_A = vec3(0.330, 0.292, 0.215);
const vec3 STONE_B = vec3(0.545, 0.486, 0.365);
const vec3 GRANITE_A = vec3(0.270, 0.235, 0.215);
const vec3 GRANITE_B = vec3(0.470, 0.405, 0.360);
const vec3 BRONZE_A = vec3(0.360, 0.225, 0.070);
const vec3 BRONZE_B = vec3(0.140, 0.180, 0.115);
const vec3 CEDAR = vec3(0.085, 0.045, 0.020);

void tangentFrame(vec3 n, out vec3 T, out vec3 B) {
  vec3 up = abs(n.y) > 0.9 ? vec3(1.0, 0.0, 0.0) : vec3(0.0, 1.0, 0.0);
  T = normalize(cross(up, n));
  B = cross(n, T);
}

vec3 stoneColor(vec3 p, vec3 n, vec2 uv, vec2 size, vec3 ca, vec3 cb, inout vec3 nOut, float bump) {
  vec3 bi = brickInfo(uv, size);
  vec3 c = mix(ca, cb, bi.x);
  c *= 0.84 + 0.24 * fbm(p * 1.6 + 3.0, 3);
  c = mix(c, ca * 0.64, bi.y * 0.64);
  float streak = fbm(vec3(uv.x * 0.45, p.y * 0.08, 2.0), 3);
  c = mix(c, c * vec3(0.80, 0.84, 0.82), smoothstep(0.55, 0.9, streak) * 0.28);
  vec3 T, B;
  tangentFrame(n, T, B);
  nOut = brickBump(n, uv, size, T, B, bump);
  return c;
}

void materialAt(vec3 p, vec3 n, out vec3 albedo, out float roughness, out float metalness, out float glaze, out bool water, out bool foliage, out bool wood, out float emission) {
  albedo = STONE_A;
  roughness = 0.85;
  metalness = 0.0;
  glaze = 0.0;
  water = false;
  foliage = false;
  wood = false;
  emission = 0.0;

  float r = length(p.xz);
  float theta = atan(p.z, p.x);

  // Boats, checked before the waterline so their hulls read as timber.
  if (p.y > -1.0 && p.y < 10.0) {
    int bb = 0;
    float bbd = 1e5;
    for (int i = 0; i < N_BOATS; i++) {
      float dd = length(p.xz - BOATS[i].xy);
      if (dd < bbd) { bbd = dd; bb = i; }
    }
    if (bbd < 9.0) {
      vec4 bd = BOATS[bb];
      vec3 q = rotY(p - vec3(bd.x, WATER_Y, bd.y), bd.z) / bd.w;
      // Bellied square sail.
      if (q.y > 2.1 && q.y < 6.95 && abs(q.x) < 2.85) {
        float billow = 0.45 * sin((q.x + 2.9) / 5.8 * PI) * sin((q.y - 2.2) / 4.7 * PI);
        if (abs(q.z - billow) < 0.14) {
          float weave = 0.5 + 0.5 * sin(q.x * 18.0 + q.y * 12.0);
          albedo = mix(vec3(0.46, 0.40, 0.28), vec3(0.64, 0.57, 0.42), weave);
          albedo *= 0.85 + 0.20 * fbm(p * 2.0, 2);
          roughness = 0.9;
          return;
        }
      }
      // Mast, yard and steering oar.
      if (q.y > 1.0 && abs(q.x) < 0.22 && abs(q.z) < 0.22) {
        albedo = CEDAR * (0.9 + 0.2 * fbm(p * 4.0, 2));
        roughness = 0.8;
        wood = true;
        return;
      }
      // Hull, deck and stern cabin.
      if (q.y < 1.6) {
        float stripe = smoothstep(1.08, 0.98, q.y) * smoothstep(0.58, 0.68, q.y);
        vec3 wc = mix(vec3(0.075, 0.040, 0.018), vec3(0.180, 0.098, 0.042), fbm(p * 3.0, 2));
        wc = mix(wc, vec3(0.13, 0.032, 0.020), stripe * 0.7);
        // Painted eye near the bow.
        vec2 eye = vec2(q.x - 4.0, q.y - 0.82);
        if (length(eye) < 0.30 && abs(q.z) > 1.30) {
          wc = vec3(0.035, 0.050, 0.085);
        }
        albedo = wc;
        roughness = 0.72;
        wood = true;
        return;
      }
      albedo = vec3(0.10, 0.06, 0.03);
      roughness = 0.8;
      wood = true;
      return;
    }
  }

  // The sea.
  if (abs(p.y - WATER_Y) < 0.09 && islandHeight(p.xz) < -0.02) {
    water = true;
    return;
  }

  // The lighthouse (the square tier's corners reach r = 20.9).
  float boxR = max(abs(p.x), abs(p.z));
  bool inTower = r < 20.0 || (p.y < SQ_TOP + 1.2 && boxR < 15.4);
  if (p.y > BASE_Y - 0.6 && p.y < STATUE_TOP + 1.2 && inTower) {
    // Fire and bronze brazier.
    if (p.y > 84.2 && p.y < 88.9 && r < 2.1) {
      if (p.y > 85.9) {
        float fire = fbm(vec3(p.x * 2.4, p.y * 1.7, p.z * 2.4) + 1.0, 3);
        float core = clamp((p.y - 85.9) / 2.3, 0.0, 1.0);
        float tongue = smoothstep(0.25, 0.80, fire + 0.30 * core - 0.15 * length(p.xz));
        albedo = mix(vec3(2.6, 0.42, 0.04), vec3(4.6, 2.05, 0.42), tongue);
        emission = 1.0;
        roughness = 0.55;
        return;
      }
      float pat = fbm(p * 3.0, 2);
      albedo = mix(vec3(0.16, 0.09, 0.035), vec3(0.42, 0.26, 0.10), pat);
      metalness = 0.8;
      roughness = 0.32;
      return;
    }

    // Gilded Helios.
    if (p.y > ROOF_TOP - 0.3) {
      if (p.y > ROOF_TOP + 9.25 && r < 1.5) {
        albedo = vec3(3.2, 0.9, 0.15);
        emission = 1.0;
        return;
      }
      float pat = fbm(p * 2.0 + 3.0, 3);
      albedo = mix(BRONZE_A, BRONZE_B, smoothstep(0.42, 0.78, pat) * 0.62);
      metalness = 0.86;
      roughness = 0.30;
      return;
    }

    // Terracotta roof.
    if (p.y > LANTERN_TOP + 0.55) {
      vec3 tc = mix(vec3(0.225, 0.075, 0.038), vec3(0.360, 0.140, 0.065), fbm(p * 2.5, 3));
      float ridge = 0.5 + 0.5 * sin(theta * 8.0);
      tc *= 0.85 + 0.20 * ridge;
      albedo = tc;
      roughness = 0.72;
      return;
    }

    // Lantern columns and entablature.
    if (p.y > CYL_TOP - 0.4) {
      vec2 uv = vec2(theta * 5.0, p.y);
      albedo = stoneColor(p, n, uv, vec2(0.9, 0.5), STONE_A, STONE_B, n, 0.004);
      roughness = 0.80;
      return;
    }

    // Cylindrical top tier.
    if (p.y > OCT_TOP - 0.3) {
      vec2 uv = vec2(theta * 6.0, p.y);
      albedo = stoneColor(p, n, uv, vec2(1.0, 0.55), STONE_A, STONE_B, n, 0.004);
      albedo *= 0.93 + 0.07 * sin(theta * 16.0);
      roughness = 0.82;
      return;
    }

    // Octagonal middle tier.
    if (p.y > SQ_TOP - 0.3) {
      vec2 uv = vec2(theta * 9.5, p.y);
      albedo = stoneColor(p, n, uv, vec2(1.15, 0.58), STONE_A, STONE_B, n, 0.004);
      roughness = 0.82;
      return;
    }

    // Square base tier, with pink granite quoins and a damp base.
    {
      float hw = hwAt(p.y);
      vec2 uv = abs(n.x) > abs(n.z) ? vec2(p.z, p.y) : vec2(p.x, p.y);
      float corner = smoothstep(hw - 1.65, hw - 1.15, min(abs(p.x), abs(p.z)));
      albedo = stoneColor(p, n, uv, vec2(1.25, 0.62), STONE_A, STONE_B, n, 0.005);
      if (corner > 0.02) {
        vec3 qc = stoneColor(p, n, uv, vec2(0.62, 0.44), GRANITE_A, GRANITE_B, n, 0.004);
        albedo = mix(albedo, qc, corner * 0.75);
      }
      float damp = smoothstep(10.0, 3.2, p.y);
      albedo = mix(albedo, vec3(0.14, 0.135, 0.10), damp * 0.42);
      roughness = 0.85;
      return;
    }
  }

  // Palms.
  if (p.y > 2.0 && p.y < 16.0) {
    int best = 0;
    float bd = 1e5;
    for (int i = 0; i < N_PALMS; i++) {
      float dd = length(p.xz - PALMS[i].xy);
      if (dd < bd) { bd = dd; best = i; }
    }
    if (bd < 8.0 && palmOne(p, best) < 0.24) {
      vec4 pd = PALMS[best];
      float base = palmBaseY(pd.xy);
      vec3 q = p - vec3(pd.x, base, pd.y);
      vec2 lean = palmLean(pd.w);
      float t = clamp(q.y / pd.z, 0.0, 1.0);
      vec2 tq = q.xz - lean * t * t * 2.3;
      if (length(tq) < 0.85 && q.y < pd.z + 0.35) {
        float ring = fract(q.y * 2.1);
        albedo = mix(vec3(0.13, 0.09, 0.05), vec3(0.22, 0.16, 0.09), ring * 0.7);
        roughness = 0.9;
        wood = true;
        return;
      }
      albedo = mix(vec3(0.045, 0.085, 0.025), vec3(0.10, 0.15, 0.045), fbm(p * 4.0, 2));
      albedo *= 0.85 + 0.25 * vnoise(p * 6.0);
      roughness = 0.82;
      foliage = true;
      return;
    }
  }

  // Figures on the mole and the terrace.
  if (p.y > 2.6 && p.y < 5.6) {
    int pb = 0;
    float pbd = 1e5;
    for (int i = 0; i < N_PEOPLE; i++) {
      vec3 pc = vec3(PEOPLE[i].x, PEOPLE[i].y + 1.0, PEOPLE[i].z);
      float dd = length(p - pc);
      if (dd < pbd) { pbd = dd; pb = i; }
    }
    if (pbd < 1.6) {
      vec4 pp = PEOPLE[pb];
      float ps = personScale(pb);
      vec3 q = rotY(p - vec3(pp.x, pp.y, pp.z), pp.w) / ps;
      float rad = length(q.xz);
      if (q.y > 0.03 && q.y < 1.95 && rad < 0.52) {
        float capH = hash12(vec2(float(pb), 4.4));
        if (q.y > 1.50) {
          if (capH > 0.25 && (q.y > 1.655 || q.z < -0.015)) {
            float ch = hash12(vec2(float(pb), 6.1));
            vec3 hc = ch < 0.4 ? vec3(0.30, 0.245, 0.16) : (ch < 0.72 ? vec3(0.09, 0.115, 0.20) : vec3(0.28, 0.16, 0.08));
            albedo = hc * (0.82 + 0.24 * fbm(p * 8.0, 2));
            roughness = 0.86;
          } else {
            albedo = vec3(0.22, 0.118, 0.060) * (0.88 + 0.20 * fbm(p * 7.0, 2));
            roughness = 0.62;
          }
          return;
        }
        float hue = hash12(vec2(float(pb), 8.8));
        vec3 cl;
        if (hue < 0.38) cl = vec3(0.330, 0.300, 0.235);
        else if (hue < 0.62) cl = vec3(0.270, 0.070, 0.045);
        else if (hue < 0.82) cl = vec3(0.070, 0.095, 0.185);
        else cl = vec3(0.300, 0.220, 0.090);
        float folds = 0.5 + 0.5 * sin(atan(q.z, q.x) * 11.0 + q.y * 2.0);
        cl *= 0.80 + 0.28 * folds;
        float belt = smoothstep(0.045, 0.015, abs(q.y - 1.01));
        cl = mix(cl, vec3(0.095, 0.060, 0.032), belt * 0.70);
        albedo = cl;
        roughness = 0.86;
        return;
      }
    }
  }

  // Causeway masonry.
  if (p.z > 26.0 && p.z < 100.0 && abs(p.x) < 6.5 && p.y < 4.8) {
    vec2 uv = vec2(p.z, p.y);
    albedo = stoneColor(p, n, uv, vec2(1.4, 0.55), vec3(0.385, 0.335, 0.245), vec3(0.545, 0.475, 0.350), n, 0.005);
    albedo = mix(albedo, vec3(0.14, 0.145, 0.115), smoothstep(1.6, 0.0, p.y) * 0.45);
    roughness = 0.86;
    return;
  }

  // The city quay.
  if (p.z > 89.0 && p.z < 102.0 && abs(p.x) < 200.0 && p.y < 4.2) {
    vec2 uv = abs(n.y) > 0.5 ? p.xz : (abs(n.x) > abs(n.z) ? vec2(p.z, p.y) : vec2(p.x, p.y));
    albedo = stoneColor(p, n, uv, vec2(1.6, 0.8), vec3(0.405, 0.360, 0.275), vec3(0.565, 0.500, 0.380), n, 0.004);
    albedo = mix(albedo, vec3(0.15, 0.155, 0.12), smoothstep(1.8, 0.0, p.y) * 0.42);
    roughness = 0.84;
    return;
  }

  // Alexandria: whitewashed houses, dark windows and terracotta roofs.
  if (p.z > 100.0 && p.z < 250.0 && abs(p.x) < 195.0 && p.y > 2.6) {
    if (n.y > 0.55) {
      albedo = mix(vec3(0.20, 0.07, 0.035), vec3(0.34, 0.13, 0.06), fbm(p * 1.5, 3));
      roughness = 0.82;
      return;
    }
    vec2 uv = abs(n.x) > abs(n.z) ? vec2(p.z, p.y) : vec2(p.x, p.y);
    vec3 st = mix(vec3(0.42, 0.37, 0.28), vec3(0.62, 0.56, 0.43), fbm(p * 1.2, 3));
    float wx = abs(fract(uv.x / 3.2) - 0.5);
    float wy = abs(fract(uv.y / 3.0) - 0.5);
    float win = smoothstep(0.20, 0.16, wx) * smoothstep(0.28, 0.22, wy);
    st = mix(st, vec3(0.035, 0.045, 0.055), win * 0.75);
    float door = smoothstep(0.22, 0.17, wx) * smoothstep(1.9, 1.6, uv.y);
    st = mix(st, vec3(0.10, 0.055, 0.03), door * 0.6);
    albedo = st;
    roughness = 0.86;
    return;
  }

  // Fort wall, rocks and the island precinct.
  if (p.y < 9.0) {
    if (r > 27.0 && r < 31.8 && p.y > 2.8) {
      vec2 uv = vec2(theta * 30.0, p.y * 1.1);
      albedo = stoneColor(p, n, uv, vec2(1.2, 0.58), vec3(0.400, 0.352, 0.260), vec3(0.585, 0.515, 0.385), n, 0.0045);
      albedo = mix(albedo, vec3(0.16, 0.16, 0.125), smoothstep(3.9, 2.9, p.y) * 0.32);
      roughness = 0.85;
      return;
    }
    if (r >= 31.0 && r < 50.0 && p.y < 3.9) {
      float wet = smoothstep(1.45, 0.05, p.y);
      float rn = fbm(p * 0.55, 3);
      vec3 rc = mix(vec3(0.275, 0.245, 0.190), vec3(0.495, 0.440, 0.345), rn);
      rc *= 0.86 + 0.26 * fbm(p * 2.3 + 4.0, 2);
      float lichen = smoothstep(0.62, 0.84, fbm(p * 1.7 + 9.0, 2));
      rc = mix(rc, vec3(0.330, 0.335, 0.235), lichen * 0.20);
      rc = mix(rc, vec3(0.135, 0.135, 0.110), wet * 0.42);
      albedo = rc;
      roughness = 0.76;
      return;
    }
    if (r < 31.6 && p.y < 4.0) {
      float n2 = fbm(vec3(p.xz * 0.4, 2.0), 3);
      vec3 ground = mix(vec3(0.330, 0.295, 0.215), vec3(0.520, 0.460, 0.350), n2);
      float scrub = smoothstep(0.60, 0.80, fbm(vec3(p.xz * 0.9, 4.0), 2));
      ground = mix(ground, vec3(0.155, 0.170, 0.085), scrub * 0.32);
      albedo = ground;
      roughness = 0.9;
      return;
    }
  }

  // Shore sand and city streets.
  if (p.z > 84.0 && p.y < 3.0) {
    vec3 sand = mix(vec3(0.22, 0.19, 0.13), vec3(0.34, 0.29, 0.20), fbm(p * 1.5, 3));
    if (p.z > 100.0) sand = mix(sand, vec3(0.20, 0.18, 0.14), 0.5);
    albedo = sand;
    roughness = 0.9;
    return;
  }

  // Island rock, sea floor and general ground.
  vec3 rc = mix(vec3(0.235, 0.215, 0.170), vec3(0.415, 0.375, 0.300), fbm(p * 1.6, 3));
  float wet = smoothstep(1.5, 0.0, p.y);
  rc = mix(rc, vec3(0.115, 0.115, 0.092), wet * 0.45);
  albedo = rc;
  roughness = 0.8;
}

// -----------------------------------------------------------------------------
// Lighting and surface shading
// -----------------------------------------------------------------------------
float softShadow(vec3 ro, vec3 rd, float tmin, float tmax, float k) {
  float result = 1.0;
  float t = tmin;
  for (int i = 0; i < 34; i++) {
    vec3 p = ro + rd * t;
    float h = mapShadow(p);
    if (h < 0.0016) return 0.0;
    result = min(result, k * h / max(t, 0.1));
    t += clamp(h * 0.82, 0.018, 1.6);
    if (result < 0.002 || t > tmax) break;
  }
  return clamp(result, 0.0, 1.0);
}

float ambientOcclusion(vec3 p, vec3 n) {
  float occ = 0.0;
  float weight = 1.0;
  for (int i = 1; i <= 5; i++) {
    float fi = float(i);
    float h = 0.06 + 0.42 * fi * fi / 25.0;
    float dist = mapScene(p + n * h);
    occ += max(h - dist, 0.0) * weight;
    weight *= 0.72;
  }
  return clamp(1.0 - 1.45 * occ, 0.0, 1.0);
}

vec3 seaNormal(vec2 xz, float dist) {
  float e = 0.42;
  float h0 = fbm(vec3(xz * 0.20, 0.0), 3) + 0.10 * sin(xz.x * 0.75 + xz.y * 1.05);
  float hx = fbm(vec3((xz + vec2(e, 0.0)) * 0.20, 0.0), 3) + 0.10 * sin((xz.x + e) * 0.75 + xz.y * 1.05);
  float hz = fbm(vec3((xz + vec2(0.0, e)) * 0.20, 0.0), 3) + 0.10 * sin(xz.x * 0.75 + (xz.y + e) * 1.05);
  float fade = 1.0 - smoothstep(60.0, 220.0, dist);
  vec2 slope = vec2((hx - h0) / e, (hz - h0) / e) * 0.34 * fade;
  // Fine capillary ripples close to the viewer.
  float rf = 1.0 - smoothstep(6.0, 44.0, dist);
  float rp = xz.x * 1.35 + xz.y * 1.95 + 0.65 * sin(xz.y * 0.45 + xz.x * 0.2);
  slope += vec2(cos(rp) * 1.35, cos(rp) * 1.95) * 0.020 * rf;
  return normalize(vec3(-slope.x, 1.0, -slope.y));
}

vec3 calcNormalQuick(vec3 p, float t);

bool isWaterPoint(vec3 p) {
  return abs(p.y - WATER_Y) < 0.09 && islandHeight(p.xz) < -0.02;
}

void traceReflection(vec3 ro, vec3 rd, out float tHit, out bool hit) {
  tHit = 0.0;
  hit = false;
  float t = 0.08;
  for (int i = 0; i < 100; i++) {
    vec3 p = ro + rd * t;
    float d = mapScene(p);
    if (d < 0.0015 + t * 0.0007) {
      tHit = t;
      hit = true;
      return;
    }
    t += max(d * 0.7, 0.012);
    if (t > 260.0) break;
  }
}

vec3 shadeOpaque(vec3 p, vec3 n, vec3 ro, vec3 rd, float t, bool reflected) {
  vec3 albedo;
  float roughness;
  float metalness;
  float glaze;
  bool water;
  bool foliage;
  bool wood;
  float emission;
  materialAt(p, n, albedo, roughness, metalness, glaze, water, foliage, wood, emission);

  vec3 geometricNormal = n;
  if (water) return skyColor(reflect(rd, vec3(0.0, 1.0, 0.0)));
  if (emission > 0.5) return albedo * 1.35;

  float shadow = 0.0;
  float NdotL = max(dot(n, uSunDir), 0.0);
  if (foliage) NdotL = max((dot(n, uSunDir) + 0.22) / 1.22, 0.0);
  if (NdotL > 0.001) {
    if (reflected) {
      shadow = 0.65 + 0.35 * smoothstep(-0.25, 0.35, n.y);
    } else {
      shadow = softShadow(p + geometricNormal * 0.09 + uSunDir * 0.03, uSunDir, 0.03, 260.0, 5.2);
    }
  }

  float ao = reflected ? 0.78 : ambientOcclusion(p, geometricNormal);
  ao = mix(0.45, 1.0, ao);

  vec3 V = -rd;
  vec3 L = uSunDir;
  float NdotV = max(dot(n, V), 0.0);
  vec3 sunRadiance = uSunColor * uSunStrength * 0.94;

  // Diffuse with a little warm bounce from the sea and the limestone.
  vec3 diffuse = albedo * (1.0 - metalness) * NdotL * shadow * sunRadiance;
  float bounce = max(0.35 - n.y * 0.45, 0.0);
  float warmFill = (1.0 - shadow) * max(1.0 - n.y, 0.0);
  vec3 sunBounce = albedo * vec3(0.34, 0.30, 0.235) * bounce * ao * (0.55 + 0.45 * shadow);
  sunBounce += albedo * vec3(0.32, 0.265, 0.180) * warmFill * ao * 0.78;

  // Specular lobe.
  vec3 H = normalize(L + V);
  float NdotH = max(dot(n, H), 0.0);
  float shininess = mix(420.0, 7.0, sqrt(roughness));
  float specTerm = pow(NdotH, shininess) * (0.045 + 0.46 * pow(1.0 - NdotV, 5.0));
  vec3 F0 = mix(vec3(0.04), albedo, metalness);
  float specWeight = max(smoothstep(0.70, 0.12, roughness), step(0.5, metalness));
  vec3 specular = F0 * specTerm * NdotL * shadow * sunRadiance * 2.8 * specWeight;

  // Sky dome ambient.
  vec3 skyAmbient = mix(uGroundColor * 0.42,
                        mix(uSkyHorizon, uSkyZenith, 0.50),
                        clamp(n.y * 0.5 + 0.5, 0.0, 1.0));
  vec3 ambient = albedo * skyAmbient * ao * uAmbientStrength * 1.85;
  // Cool sky fill so surfaces turned away from the sun keep their carving.
  ambient += albedo * vec3(0.30, 0.40, 0.52) * max(0.15 + 0.55 * (1.0 - NdotL), 0.0) * ao * (0.55 + 0.45 * shadow);

  // Warm bounce from the sunlit stone and the sea.
  ambient += albedo * vec3(0.30, 0.255, 0.185) * max(0.45 - n.y * 0.55, 0.0) * ao * 0.26;

  // Damp stone at the foot of the tower.
  float baseDamp = smoothstep(6.0, 0.9, p.y) * smoothstep(10.0, 20.0, length(p.xz));
  ambient *= mix(1.0, 0.70, baseDamp * 0.45);

  if (foliage) {
    // Sunlight glowing through the thin fronds.
    float back = max(dot(-rd, uSunDir), 0.0);
    diffuse += albedo * uSunColor * uSunStrength * vec3(0.9, 1.0, 0.45) * back * 0.35;
    ambient *= 1.18;
  }
  vec3 color = diffuse + specular + ambient + sunBounce;

  // Gilded and glazed surfaces pick up the sky.
  if (glaze > 0.5 || metalness > 0.25) {
    vec3 R = reflect(-V, n);
    R.y = abs(R.y);
    vec3 env = skyColor(normalize(R));
    float fres = 0.04 + 0.96 * pow(1.0 - NdotV, 5.0);
    float gloss = 1.0 - roughness;
    color += env * F0 * (0.30 + 0.70 * fres) * gloss * ao * 1.5;
  }

  // Marine haze: thicker at sea level, thinner at the top of the tower.
  float heightFalloff = exp(-clamp(p.y, 0.0, 90.0) * 0.010);
  float fog = 1.0 - exp(-t * 0.00070 * (0.40 + 0.60 * heightFalloff));
  color = mix(color, hazeColor(rd), clamp(fog, 0.0, 0.50));
  return color;
}

vec3 shadeSurface(vec3 p, vec3 n, vec3 ro, vec3 rd, float t, bool allowRefl, bool reflected) {
  if (!isWaterPoint(p)) return shadeOpaque(p, n, ro, rd, t, reflected);

  vec3 wn = seaNormal(p.xz, t);
  vec3 V = -rd;
  float NdotV = max(dot(V, wn), 0.0);
  float fresnel = 0.02 + 0.98 * pow(1.0 - NdotV, 5.0);
  vec3 R = reflect(rd, wn);
  R.y = abs(R.y) + 0.02;
  R = normalize(R);
  vec3 origin = p + vec3(0.0, 0.06, 0.0) + wn * 0.05;
  vec3 reflCol;
  if (allowRefl) {
    float rt;
    bool rhit;
    traceReflection(origin, R, rt, rhit);
    if (rhit) {
      vec3 rp = origin + R * rt;
      vec3 rn = calcNormalQuick(rp, rt);
      reflCol = shadeOpaque(rp, rn, origin, R, t + rt, true);
    } else {
      reflCol = skyColor(R);
    }
  } else {
    reflCol = skyColor(R);
  }
  float depth = max(-islandHeight(p.xz), 0.0);
  vec3 deep = vec3(0.010, 0.052, 0.070);
  vec3 shallow = vec3(0.030, 0.135, 0.145);
  vec3 body = mix(shallow, deep, smoothstep(0.0, 3.5, depth));
  body *= 0.88 + 0.24 * fbm(vec3(p.xz * 0.55, 3.0), 2);
  vec3 color = mix(body, reflCol, clamp(fresnel * 1.05, 0.0, 1.0));
  float spec = pow(max(dot(R, uSunDir), 0.0), 220.0);
  color += uSunColor * uSunStrength * spec * 1.35;

  // A line of surf where the swell meets the rocks and the shore.
  float foamMask = 1.0 - smoothstep(0.0, 0.55, depth);
  float foamWave = 0.5 + 0.5 * sin(p.x * 1.9 + p.z * 1.4 + fbm(vec3(p.xz * 1.6, 5.0), 2) * 5.0);
  color = mix(color, vec3(0.52, 0.58, 0.58), clamp(foamMask * (0.35 + 0.65 * foamWave), 0.0, 1.0) * 0.6);

  float fog = 1.0 - exp(-t * 0.0026);
  color = mix(color, hazeColor(rd), clamp(fog, 0.0, 0.55));
  return color;
}

vec3 calcNormalQuick(vec3 p, float t) {
  float e = max(0.004, t * 0.0007);
  vec2 k = vec2(1.0, -1.0);
  vec3 grad =
    k.xyy * mapScene(p + k.xyy * e) +
    k.yyx * mapScene(p + k.yyx * e) +
    k.yxy * mapScene(p + k.yxy * e) +
    k.xxx * mapScene(p + k.xxx * e);
  float len = length(grad);
  return len > 1e-7 ? grad / len : vec3(0.0, 1.0, 0.0);
}

// -----------------------------------------------------------------------------
// Ray marching
// -----------------------------------------------------------------------------
void traceScene(vec3 ro, vec3 rd, out float tHit, out bool hit) {
  tHit = 0.0;
  hit = false;
  float t = 0.04;
  const float maxDist = 520.0;

  for (int i = 0; i < 380; i++) {
    vec3 p = ro + rd * t;
    float d = mapScene(p);
    float eps = 0.0010 + t * 0.00026;
    if (d < eps) {
      tHit = t;
      hit = true;
      return;
    }
    float nearSurface = 1.0 - smoothstep(0.04, 0.80, d);
    float advance = mix(0.78, 0.48, nearSurface);
    t += max(d * advance, 0.003);
    if (t > maxDist) break;
  }
  tHit = min(t, maxDist);
}

void main() {
  vec2 jitter = uJitter / uResolution;
  vec2 screen = (gl_FragCoord.xy + jitter * 2.0) / uResolution * 2.0 - 1.0;
  screen.x *= uResolution.x / uResolution.y;
  vec3 rd = normalize(uCameraForward + uCameraRight * screen.x * uTanHalfFov + uCameraUp * screen.y * uTanHalfFov);
  vec3 ro = uCameraPos;

  float t;
  bool hit;
  traceScene(ro, rd, t, hit);

  vec3 color;
  if (hit) {
    vec3 p = ro + rd * t;
    vec3 n = calcNormalQuick(p, t);
    color = shadeSurface(p, n, ro, rd, t, true, false);
  } else {
    color = skyColor(rd);
  }

  if (any(isnan(color)) || any(isinf(color))) color = vec3(0.20, 0.16, 0.12);
  fragColor = vec4(clamp(color, 0.0, 120.0), 1.0);
}
`,Di=`#version 300 es
precision highp float;

in vec2 vUv;
out vec4 fragColor;

uniform vec2 uResolution;
uniform vec2 uJitter;
uniform vec3 uCameraPos;
uniform vec3 uCameraRight;
uniform vec3 uCameraUp;
uniform vec3 uCameraForward;
uniform float uTanHalfFov;
uniform vec3 uSunDir;
uniform vec3 uSunColor;
uniform vec3 uSkyZenith;
uniform vec3 uSkyHorizon;
uniform vec3 uGroundColor;
uniform float uSunStrength;
uniform float uAmbientStrength;
uniform sampler2D uInscription;

const float PI = 3.141592653589793;
const float TAU = 6.283185307179586;

// -----------------------------------------------------------------------------
// Eiffel Tower, Paris — dimensions in metres
// Puddled-iron lattice tower, 330 m with antenna, on the Champ de Mars.
// -----------------------------------------------------------------------------
const float P1_Y = 57.0;
const float P2_Y = 115.0;
const float P3_Y = 276.0;
const float RIVER_Y = -3.0;
const float BASIN_Y = -0.15;
const float RIVER_HALF = 37.0;
const float CITY_CELL = 48.0;

// -----------------------------------------------------------------------------
// Noise and SDF helpers
// -----------------------------------------------------------------------------
float hash12(vec2 p) {
  vec3 p3 = fract(vec3(p.xyx) * 0.1031);
  p3 += dot(p3, p3.yzx + 33.33);
  return fract((p3.x + p3.y) * p3.z);
}

float hash13(vec3 p3) {
  p3 = fract(p3 * 0.1031);
  p3 += dot(p3, p3.zyx + 31.32);
  return fract((p3.x + p3.y) * p3.z);
}

float vnoise(vec3 x) {
  vec3 i = floor(x);
  vec3 f = fract(x);
  f = f * f * (3.0 - 2.0 * f);
  float n000 = hash13(i + vec3(0.0, 0.0, 0.0));
  float n100 = hash13(i + vec3(1.0, 0.0, 0.0));
  float n010 = hash13(i + vec3(0.0, 1.0, 0.0));
  float n110 = hash13(i + vec3(1.0, 1.0, 0.0));
  float n001 = hash13(i + vec3(0.0, 0.0, 1.0));
  float n101 = hash13(i + vec3(1.0, 0.0, 1.0));
  float n011 = hash13(i + vec3(0.0, 1.0, 1.0));
  float n111 = hash13(i + vec3(1.0, 1.0, 1.0));
  return mix(
    mix(mix(n000, n100, f.x), mix(n010, n110, f.x), f.y),
    mix(mix(n001, n101, f.x), mix(n011, n111, f.x), f.y),
    f.z
  );
}

float fbm(vec3 p, int octaves) {
  float value = 0.0;
  float amplitude = 0.5;
  for (int i = 0; i < 5; i++) {
    if (i >= octaves) break;
    value += amplitude * vnoise(p);
    p = p * 2.03 + vec3(11.4, 3.1, 7.7);
    amplitude *= 0.5;
  }
  return value;
}

float sdBox(vec3 p, vec3 b) {
  vec3 q = abs(p) - b;
  return length(max(q, 0.0)) + min(max(q.x, max(q.y, q.z)), 0.0);
}

float sdBox2(vec2 p, vec2 b) {
  vec2 q = abs(p) - b;
  return length(max(q, 0.0)) + min(max(q.x, q.y), 0.0);
}

float sdCappedCylinderY(vec3 p, float radius, float y0, float y1) {
  float d = length(p.xz) - radius;
  float dy = max(y0 - p.y, p.y - y1);
  return min(max(d, dy), 0.0) + length(max(vec2(d, dy), 0.0));
}

float sdEllipsoid(vec3 p, vec3 r) {
  float k0 = length(p / r);
  float k1 = length(p / (r * r));
  return k0 * (k0 - 1.0) / max(k1, 0.00001);
}

float sdCappedConeY(vec3 p, float y0, float y1, float r0, float r1) {
  float h = max((y1 - y0) * 0.5, 0.0001);
  float c = (y0 + y1) * 0.5;
  vec2 q = vec2(length(p.xz), p.y - c);
  vec2 k1 = vec2(r1, h);
  vec2 k2 = vec2(r1 - r0, 2.0 * h);
  vec2 ca = vec2(q.x - min(q.x, (q.y < 0.0) ? r0 : r1), abs(q.y) - h);
  vec2 cb = q - k1 + k2 * clamp(dot(k1 - q, k2) / max(dot(k2, k2), 0.0001), 0.0, 1.0);
  float s = (cb.x < 0.0 && ca.y < 0.0) ? -1.0 : 1.0;
  return s * sqrt(min(dot(ca, ca), dot(cb, cb)));
}

float sdCapsule(vec3 p, vec3 a, vec3 b, float radius) {
  vec3 pa = p - a;
  vec3 ba = b - a;
  float h = clamp(dot(pa, ba) / max(dot(ba, ba), 1e-5), 0.0, 1.0);
  return length(pa - ba * h) - radius;
}

float smin(float a, float b, float k) {
  float h = clamp(0.5 + 0.5 * (b - a) / k, 0.0, 1.0);
  return mix(b, a, h) - k * h * (1.0 - h);
}

vec3 rotY(vec3 p, float a) {
  float cs = cos(a);
  float sn = sin(a);
  return vec3(p.x * cs + p.z * sn, p.y, -p.x * sn + p.z * cs);
}

float clipY(float d, float y, float y0, float y1) {
  return max(d, max(y0 - y, y - y1));
}

// -----------------------------------------------------------------------------
// The tower — curved lattice legs, arches, tapering shaft, platforms, summit
// -----------------------------------------------------------------------------
float towerH(float y) {
  float t = clamp(y, 0.0, P3_Y);
  float h = 60.0 * exp(-t / 100.0) + 1.8 + 0.012 * t;
  float top = 60.0 * exp(-P3_Y / 100.0) + 1.8 + 0.012 * P3_Y;
  if (y > P3_Y) h = mix(top, 3.0, clamp((y - P3_Y) / 18.0, 0.0, 1.0));
  return h;
}

float legLw(float y) {
  return mix(12.5, 6.8, clamp(y / P1_Y, 0.0, 1.0));
}

float legC(float y) {
  return towerH(y) - legLw(y);
}

float shaftWall(float y) {
  float s = clamp((y - P1_Y) / (P3_Y - P1_Y), 0.0, 1.0);
  return mix(3.8, 1.35, pow(s, 0.55));
}

// Distance to a diagonal X-bracing lattice with horizontal belts on a face.
float latticeBars(float u, float y, float cell, float barHalf, float beltH, float beltHalf) {
  float f1 = fract((u + y) / cell) - 0.5;
  float f2 = fract((u - y) / cell) - 0.5;
  float d1 = abs(f1) * cell * 0.70710678;
  float d2 = abs(f2) * cell * 0.70710678;
  float dBar = min(d1, d2) - barHalf;
  float belt = abs(fract(y / beltH + 0.5) - 0.5) * beltH - beltHalf;
  return min(dBar, belt);
}

float legsSDF(vec3 p) {
  float bb = sdBox(p - vec3(0.0, 30.0, 0.0), vec3(66.0, 31.0, 66.0));
  if (bb > 1.5) return bb * 0.7;
  float y = p.y;
  float yc = clamp(y, 0.0, P1_Y + 0.6);
  float s = clamp(yc / P1_Y, 0.0, 1.0);
  vec2 q = abs(p.xz);
  float lw = legLw(yc);
  float c = legC(yc);
  vec2 a = q - vec2(c);
  float wall = mix(2.6, 1.35, s);
  float cheb = max(abs(a.x), abs(a.y));
  float ring = abs(cheb - (lw - wall * 0.5)) - wall * 0.5;
  float onX = step(abs(a.y), abs(a.x));
  float ux = sign(p.z) * a.y;
  float uz = sign(p.x) * a.x;
  float u = mix(uz, ux, onX);
  float pat = latticeBars(u, yc, 7.8, mix(0.46, 0.30, s), 7.8, mix(0.72, 0.48, s));
  float solid = max(ring, pat) * 0.64;
  float railR = mix(1.5, 0.85, s);
  float rail = length(vec2(abs(abs(a.x) - lw), abs(abs(a.y) - lw))) - railR;
  float d = min(solid, rail * 0.82);
  float off = max(y - (P1_Y + 0.6), 0.0) + max(-y, 0.0);
  d = max(d, off);
  return d;
}

float archesSDF(vec3 p) {
  float bb = sdBox(p - vec3(0.0, 34.0, 0.0), vec3(47.0, 24.0, 47.0));
  if (bb > 1.5) return bb * 0.7;
  float y = p.y;
  float yc = clamp(y, 8.0, 55.0);
  vec2 q = abs(p.xz);
  float zs = towerH(yc) - 1.05;
  // Arch on the +Z faces (and by symmetry all four sides).
  float bandZ = abs(length(vec2(p.x, yc - 16.0)) - 36.0) - 1.45;
  float patZ = latticeBars(p.x, yc, 3.2, 0.28, 3.2, 0.42);
  float archZ = max(max(bandZ, patZ), abs(q.y - zs) - 0.95) * 0.64;
  float bandX = abs(length(vec2(p.z, yc - 16.0)) - 36.0) - 1.45;
  float patX = latticeBars(p.z, yc, 3.2, 0.28, 3.2, 0.42);
  float archX = max(max(bandX, patX), abs(q.x - zs) - 0.95) * 0.64;
  float d = min(archX, archZ);
  float off = max(y - 55.0, 0.0) + max(8.0 - y, 0.0);
  d = max(d, off);
  return d;
}

float shaftSDF(vec3 p) {
  float bb = sdBox(p - vec3(0.0, (P1_Y + P3_Y) * 0.5, 0.0), vec3(41.0, (P3_Y - P1_Y) * 0.5 + 2.5, 41.0));
  if (bb > 1.5) return bb * 0.65;
  float y = p.y;
  float yc = clamp(y, P1_Y - 0.2, P3_Y + 0.5);
  float h = towerH(yc);
  float t = shaftWall(yc);
  vec2 q = abs(p.xz);
  float r = max(q.x, q.y);
  float ring = abs(r - (h - t * 0.5)) - t * 0.5;
  float onX = step(q.y, q.x);
  float u = onX > 0.5 ? p.z : p.x;
  float s = clamp((yc - P1_Y) / (P3_Y - P1_Y), 0.0, 1.0);
  float cell = mix(7.2, 4.8, s);
  float barHalf = mix(0.40, 0.20, s);
  float pat = latticeBars(u, yc, cell, barHalf, cell, barHalf * 1.45);
  float solid = max(ring, pat) * 0.62;
  float railR = mix(1.45, 0.5, s);
  float rail = length(q - vec2(h, h)) - railR;
  float d = min(solid, rail * 0.82);
  float off = max(y - (P3_Y + 0.5), 0.0) + max((P1_Y - 0.2) - y, 0.0);
  d = max(d, off);
  return d;
}

float friezeBand(vec3 p, float W, float y0, float y1, float thick, float cell, float barHalf) {
  vec2 q = abs(p.xz);
  float r = max(q.x, q.y);
  float ring = abs(r - W) - thick;
  float onX = step(q.y, q.x);
  float u = onX > 0.5 ? p.z : p.x;
  float pat = latticeBars(u, p.y, cell, barHalf, cell, barHalf * 1.35);
  float d = max(ring, pat);
  d = clipY(d, p.y, y0, y1);
  return d * 0.66;
}

float railingSDF(vec3 p, float W, float y0, float H, float spacing) {
  vec2 q = abs(p.xz);
  float r = max(q.x, q.y);
  float ring = abs(r - W) - 0.24;
  float onX = step(q.y, q.x);
  float u = onX > 0.5 ? p.z : p.x;
  float top = max(ring, abs(p.y - (y0 + H)) - 0.16);
  float mid = max(ring, abs(p.y - (y0 + H * 0.52)) - 0.10);
  float postU = abs(fract(u / spacing) - 0.5) * spacing - 0.12;
  float posts = max(ring, max(postU, max(y0 - p.y, p.y - (y0 + H))));
  return min(top, min(mid, posts)) * 0.76;
}

float platformsSDF(vec3 p) {
  float bb = sdBox(p - vec3(0.0, 168.0, 0.0), vec3(44.0, 116.0, 44.0));
  if (bb > 1.5) return bb * 0.7;
  float y = p.y;
  float d = 1e5;

  // First platform (57 m).
  float p1 = sdBox(p - vec3(0.0, 57.6, 0.0), vec3(37.9, 1.45, 37.9));
  float p1c = sdBox(p - vec3(0.0, 55.6, 0.0), vec3(36.4, 0.55, 36.4));
  float p1f = friezeBand(p, 37.2, 53.2, 56.2, 0.55, 2.9, 0.28);
  float p1r = railingSDF(p, 37.55, 59.05, 2.3, 2.5);
  float q1 = min(min(p1, p1c), min(p1f, p1r));
  d = min(d, q1 * 0.78);

  // Second platform (115 m).
  float p2 = sdBox(p - vec3(0.0, 115.1, 0.0), vec3(24.4, 1.25, 24.4));
  float p2c = sdBox(p - vec3(0.0, 113.6, 0.0), vec3(23.2, 0.5, 23.2));
  float p2f = friezeBand(p, 23.7, 111.4, 113.6, 0.5, 2.5, 0.25);
  float p2r = railingSDF(p, 24.05, 116.35, 2.1, 2.2);
  float q2 = min(min(p2, p2c), min(p2f, p2r));
  d = min(d, q2 * 0.78);

  // Third platform (276 m).
  float p3 = sdBox(p - vec3(0.0, 275.8, 0.0), vec3(11.6, 1.35, 11.6));
  float p3c = sdBox(p - vec3(0.0, 274.2, 0.0), vec3(10.7, 0.55, 10.7));
  float p3f = friezeBand(p, 10.9, 271.3, 274.3, 0.5, 2.2, 0.22);
  float p3r = railingSDF(p, 11.25, 277.15, 2.0, 1.7);
  float q3 = min(min(p3, p3c), min(p3f, p3r));
  d = min(d, q3 * 0.78);

  return d;
}

float topSDF(vec3 p) {
  float bb = sdBox(p - vec3(0.0, 303.0, 0.0), vec3(6.5, 31.0, 6.5));
  if (bb > 1.5) return bb * 0.7;
  float y = p.y;
  vec2 q = abs(p.xz);
  float d = 1e5;

  // Campanile: small tapering lattice turret above the third platform.
  float yc = clamp(y, 277.4, 290.0);
  float s = clamp((yc - 277.4) / 12.6, 0.0, 1.0);
  float hw = mix(4.3, 2.5, s);
  float r = max(q.x, q.y);
  float ring = abs(r - (hw - 0.45)) - 0.45;
  float onX = step(q.y, q.x);
  float u = onX > 0.5 ? p.z : p.x;
  float pat = latticeBars(u, yc, 2.3, 0.16, 2.6, 0.24);
  float camp = max(ring, pat) * 0.6;
  float rail = length(q - vec2(hw, hw)) - 0.40;
  float turret = min(camp, rail * 0.8);
  turret = clipY(turret, y, 277.4, 290.0);
  d = min(d, turret);

  // Dome, lantern room, spire and antenna mast.
  d = min(d, sdCappedConeY(p, 289.0, 292.6, 2.9, 0.95));
  d = min(d, sdCappedCylinderY(p, 0.98, 292.2, 294.7));
  d = min(d, sdCappedConeY(p, 294.5, 300.2, 0.78, 0.22));
  d = min(d, sdCappedCylinderY(p, 0.22, 299.8, 329.8));

  // Cross arms on the antenna.
  for (int i = 0; i < 4; i++) {
    float fi = float(i);
    float yy = 303.0 + fi * 6.4 + fi * fi * 0.35;
    float len = mix(1.7, 0.55, fi / 3.0);
    d = min(d, sdBox(p - vec3(0.0, yy, 0.0), vec3(len, 0.10, 0.10)));
    d = min(d, sdBox(p - vec3(0.0, yy, 0.0), vec3(0.10, 0.10, len)));
  }
  d = min(d, sdEllipsoid(p - vec3(0.0, 329.7, 0.0), vec3(0.32, 0.50, 0.32)));
  return d * 0.82;
}

float towerSDF(vec3 p) {
  float bb = sdBox(p - vec3(0.0, 166.0, 0.0), vec3(67.0, 168.5, 67.0));
  if (bb > 2.0) return bb * 0.7;
  float d = 1e5;
  d = min(d, legsSDF(p));
  d = min(d, archesSDF(p));
  d = min(d, shaftSDF(p));
  d = min(d, platformsSDF(p));
  d = min(d, topSDF(p));
  return d;
}

// -----------------------------------------------------------------------------
// The Seine, the Champ de Mars, the Trocadéro and Haussmann's Paris
// -----------------------------------------------------------------------------
float riverZ(float x) {
  return -150.0 + 9.0 * sin(x * 0.0075) + 4.5 * sin(x * 0.019 + 0.6);
}

float riverSDF2D(vec2 xz) {
  return abs(xz.y - riverZ(xz.x)) - RIVER_HALF;
}

float basinSDF2D(vec2 xz) {
  return sdBox2(xz - vec2(0.0, -223.5), vec2(16.5, 19.0));
}

float groundSDF(vec3 p) {
  vec2 xz = p.xz;
  float s = riverSDF2D(xz);
  float land = max(p.y, -s);
  float bed = max(p.y + 5.0, s);
  float d = min(land, bed);
  // The Trocadéro basin is carved into the terrace (open to the sky).
  float pit = sdBox(p - vec3(0.0, 0.45, -223.5), vec3(16.5, 1.55, 19.0));
  d = max(d, -pit);
  return d * 0.8;
}

float waterSDF(vec3 p) {
  float s = riverSDF2D(p.xz);
  float dy = p.y - RIVER_Y;
  float riverW = (s <= 0.0) ? dy : length(vec2(s, max(dy, 0.0)));
  float b = basinSDF2D(p.xz);
  float bdy = p.y - BASIN_Y;
  float basinW = (b <= 0.0) ? bdy : length(vec2(b, max(bdy, 0.0)));
  return min(riverW, basinW) * 0.9;
}

float bridgeSDF(vec3 p) {
  float bb = sdBox(p - vec3(0.0, -1.0, -147.0), vec3(11.5, 6.5, 51.0));
  if (bb > 1.0) return bb * 0.75;
  float d = sdBox(p - vec3(0.0, 0.35, -147.0), vec3(9.6, 0.35, 46.0));
  d = min(d, sdBox(p - vec3(-9.8, 1.0, -147.0), vec3(0.38, 0.65, 46.5)));
  d = min(d, sdBox(p - vec3( 9.8, 1.0, -147.0), vec3(0.38, 0.65, 46.5)));
  float wall = sdBox(p - vec3(0.0, -1.9, -147.0), vec3(8.9, 2.1, 45.5));
  float az = mod(p.z + 147.0 + 7.7, 15.4) - 7.7;
  float archR = 5.6;
  float topA = -4.2 + sqrt(max(0.0, archR * archR - az * az));
  float cut = max(abs(az) - archR, p.y - topA);
  wall = max(wall, -cut);
  d = min(d, wall);
  return d * 0.72;
}

// Palais de Chaillot: two curved wings embracing the Trocadéro parvis.
float palaceWing(vec3 p, float ang) {
  vec3 q = rotY(p - vec3(68.0, 0.0, -268.0), ang);
  float body = sdBox(q - vec3(0.0, 9.6, 0.0), vec3(48.0, 9.6, 8.6));
  float corn = sdBox(q - vec3(0.0, 19.4, 0.0), vec3(49.0, 0.9, 9.4));
  float roof = sdBox(q - vec3(0.0, 21.0, 0.0), vec3(46.5, 1.0, 7.6));
  float pav = sdBox(q - vec3(38.0, 11.4, 0.0), vec3(9.3, 11.4, 10.2));
  float pavc = sdBox(q - vec3(38.0, 22.4, 0.0), vec3(9.9, 0.8, 10.8));
  float pav2 = sdBox(q - vec3(-39.0, 11.0, 0.0), vec3(8.6, 11.0, 9.8));
  float pav2c = sdBox(q - vec3(-39.0, 21.7, 0.0), vec3(9.2, 0.8, 10.4));
  float d = min(min(body, corn), min(roof, min(pav, pavc)));
  d = min(d, min(pav2, pav2c));
  return d * 0.72;
}

float palaceSDF(vec3 p) {
  float bb = sdBox(p - vec3(0.0, 12.0, -266.0), vec3(142.0, 16.0, 34.0));
  if (bb > 1.5) return bb * 0.7;
  float d = palaceWing(p, 0.34);
  float d2 = palaceWing(vec3(-p.x, p.y, p.z), 0.34);
  return min(d, d2);
}

// Rows of plane trees.
float treeRow(vec3 p, float rowX, float z0, float z1, float spacing, float seed) {
  float zc = z0 + floor((p.z - z0) / spacing + 0.5) * spacing;
  zc = clamp(zc, z0, z1);
  float hvar = 0.85 + 0.35 * hash12(vec2(zc * 0.137 + seed, rowX * 0.11));
  float horiz = length(vec2(p.x - rowX, p.z - zc));
  float top = (5.4 + 4.0) * hvar;
  float bound = max(horiz - 4.6 * hvar, max(-p.y - 0.2, p.y - top));
  if (bound > 1.3) return bound * 0.8;
  vec3 q = p - vec3(rowX, 0.0, zc);
  float canopy = sdEllipsoid(q - vec3(0.0, 5.4 * hvar, 0.0), vec3(3.4, 4.0, 3.4) * hvar);
  float trunk = sdCappedCylinderY(q, 0.42, -0.2, 3.4 * hvar);
  return min(canopy * 0.82, trunk * 0.85);
}

float treeSDF(vec3 p) {
  float tb1 = sdBox(p - vec3(0.0, 5.0, 212.0), vec3(50.0, 12.0, 128.0));
  float tb2 = sdBox(p - vec3(0.0, 5.0, -227.0), vec3(100.0, 12.0, 40.0));
  float tb3 = sdBox(p - vec3(0.0, 5.0, -38.0), vec3(86.0, 12.0, 54.0));
  float tbb = min(min(tb1, tb2), tb3);
  if (tbb > 2.0) return tbb * 0.7;
  float d = 1e5;
  d = min(d, treeRow(p, 40.0, 98.0, 328.0, 13.5, 1.0));
  d = min(d, treeRow(p, -40.0, 98.0, 328.0, 13.5, 2.0));
  d = min(d, treeRow(p, 56.0, -258.0, -196.0, 13.0, 3.0));
  d = min(d, treeRow(p, -56.0, -258.0, -196.0, 13.0, 4.0));
  d = min(d, treeRow(p, 88.0, -256.0, -198.0, 14.0, 5.0));
  d = min(d, treeRow(p, -88.0, -256.0, -198.0, 14.0, 6.0));
  d = min(d, treeRow(p, 71.0, -68.0, 0.0, 14.5, 7.0));
  d = min(d, treeRow(p, -71.0, -68.0, 0.0, 14.5, 8.0));
  return d;
}

bool cityAllowed(vec2 ctr, vec2 hsz) {
  float rd = abs(ctr.y - riverZ(ctr.x));
  if (rd < RIVER_HALF + 15.0 + hsz.y) return false;
  if (abs(ctr.x) < 22.0 + hsz.x && ctr.y > -232.0 && ctr.y < -68.0) return false;
  if (ctr.y > 2.0 && ctr.y < 352.0 && abs(ctr.x) < 58.0 + hsz.x) return false;
  if (ctr.y > -112.0 && ctr.y < 32.0 && abs(ctr.x) < 92.0 + hsz.x) return false;
  if (ctr.y < -182.0 && ctr.y > -325.0 && abs(ctr.x) < 132.0 + hsz.x) return false;
  return true;
}

float citySDF(vec3 p) {
  float bb = sdBox(p - vec3(0.0, 14.0, 0.0), vec3(580.0, 24.0, 600.0));
  if (bb > 1.5) return bb * 0.75;
  vec2 cell0 = floor(p.xz / CITY_CELL);
  float d = 1e5;
  for (int j = -1; j <= 1; j++) {
    for (int i = -1; i <= 1; i++) {
      vec2 cell = cell0 + vec2(float(i), float(j));
      vec2 ctr = (cell + 0.5) * CITY_CELL + (vec2(hash12(cell + 3.1), hash12(cell + 9.7)) - 0.5) * 5.0;
      float s0 = hash12(cell + 15.3);
      vec2 hsz = vec2(mix(12.8, 16.2, s0), mix(11.0, 14.5, hash12(cell + 23.9)));
      if (!cityAllowed(ctr, hsz)) continue;
      float h = mix(18.0, 24.5, hash12(cell + 31.7));
      vec3 q = vec3(p.x - ctr.x, p.y, p.z - ctr.y);
      float body = sdBox(q - vec3(0.0, h * 0.5, 0.0), vec3(hsz.x, h * 0.5, hsz.y));
      float corn = sdBox(q - vec3(0.0, h + 0.28, 0.0), vec3(hsz.x + 0.35, 0.28, hsz.y + 0.35));
      float roof = sdBox(q - vec3(0.0, h + 2.2, 0.0), vec3(hsz.x * 0.87, 1.9, hsz.y * 0.87));
      float chim = sdBox(q - vec3(hsz.x * 0.48, h + 5.1, hsz.y * 0.3), vec3(0.65, 1.5, 0.45));
      d = min(d, min(min(body, corn), min(roof, chim)));
    }
  }
  return min(d * 0.8, 15.0);
}

float environmentSDF(vec3 p) {
  float d = groundSDF(p);
  d = min(d, waterSDF(p));
  d = min(d, bridgeSDF(p));
  d = min(d, palaceSDF(p));
  d = min(d, treeSDF(p));
  d = min(d, citySDF(p));
  return d;
}

float mapScene(vec3 p) {
  return min(environmentSDF(p), towerSDF(p));
}

float mapShadow(vec3 p) {
  float d = towerSDF(p);
  d = min(d, bridgeSDF(p));
  d = min(d, palaceSDF(p));
  d = min(d, treeSDF(p));
  d = min(d, citySDF(p));
  return d;
}

// -----------------------------------------------------------------------------
// Golden-hour Paris sky and haze
// -----------------------------------------------------------------------------
vec3 skyColor(vec3 rd) {
  float up = clamp(rd.y, 0.0, 1.0);
  vec3 col = mix(uSkyHorizon, uSkyZenith, pow(up, 0.44));

  // Warm late light pooled along the horizon.
  float horizon = 1.0 - smoothstep(0.0, 0.20, up);
  vec3 warmHorizon = mix(uSkyHorizon, vec3(1.00, 0.45, 0.18), 0.60);
  col = mix(col, warmHorizon, horizon * 0.60);

  float sunAmount = max(dot(rd, uSunDir), 0.0);
  col += uSunColor * pow(sunAmount, 6.0) * 0.13;
  col += uSunColor * pow(sunAmount, 55.0) * 0.32;
  col += uSunColor * pow(sunAmount, 1400.0) * 14.0;

  // Layered fair-weather clouds with warm sunlit edges.
  if (rd.y > 0.012) {
    vec2 cuv = rd.xz / (rd.y + 0.15) * vec2(0.40, 0.62) + vec2(1.7, 0.4);
    float base = fbm(vec3(cuv, 4.2), 4);
    float detail = fbm(vec3(cuv * 2.6 + 3.1, 8.7), 3);
    float dens = base + detail * 0.24 - 0.03;
    float cloud = smoothstep(0.535, 0.65, dens);
    cloud *= smoothstep(0.02, 0.13, rd.y);
    if (cloud > 0.002) {
      vec2 sunUv = normalize(uSunDir.xz + vec2(1e-4)) * 0.13;
      float litSample = fbm(vec3(cuv + sunUv, 4.2), 3);
      float lit = clamp(0.52 + (base - litSample) * 4.4, 0.05, 1.0);
      vec3 cloudDark = mix(uSkyZenith * 1.10, vec3(0.38, 0.27, 0.29), 0.55);
      vec3 cloudLit = uSunColor * vec3(0.72, 0.56, 0.42) + vec3(0.34, 0.17, 0.07);
      vec3 ccol = mix(cloudDark, cloudLit, lit);
      ccol = mix(ccol, warmHorizon, 0.26 * (1.0 - up));
      col = mix(col, ccol, cloud * 0.88);
    }
  }

  // A soft band of distant Paris rooftops lost in golden haze.
  if (rd.y > -0.02 && rd.y < 0.11) {
    float az = atan(rd.z, rd.x);
    float roofline = 0.020 + 0.011 * sin(az * 2.3 + 0.4) + 0.008 * sin(az * 5.7 + 1.3)
                   + 0.006 * sin(az * 13.0 + 0.2) + 0.006 * vnoise(vec3(az * 2.4, 2.7, 0.0));
    roofline *= 0.62 + 0.42 * smoothstep(-0.7, 0.9, cos(az - 2.4));
    float mask = smoothstep(roofline, roofline + 0.008, rd.y);
    vec3 farCity = mix(warmHorizon * 0.86, vec3(0.42, 0.38, 0.40), 0.36);
    col = mix(farCity, col, mask);
  }
  return col;
}

vec3 hazeColor(vec3 rd) {
  vec3 h = mix(uSkyHorizon, uSkyZenith, 0.08);
  float s = max(dot(rd, uSunDir), 0.0);
  vec3 gold = vec3(0.95, 0.50, 0.24);
  return mix(h, gold, 0.58) * 0.88 + uSunColor * (0.05 + 0.12 * pow(s, 5.0));
}

// -----------------------------------------------------------------------------
// Procedural masonry for stone and facades
// -----------------------------------------------------------------------------
vec3 brickInfo(vec2 uv, vec2 size) {
  vec2 bp = uv / size;
  float row = floor(bp.y);
  bp.x += 0.5 * mod(row, 2.0);
  vec2 id = floor(bp);
  vec2 f = fract(bp);
  vec2 fw = fwidth(bp);
  vec2 w = vec2(0.04, 0.06) + fw * 1.25;
  float faceX = smoothstep(0.0, w.x, f.x) * smoothstep(0.0, w.x, 1.0 - f.x);
  float faceY = smoothstep(0.0, w.y, f.y) * smoothstep(0.0, w.y, 1.0 - f.y);
  float face = faceX * faceY;
  float fade = clamp(1.0 - 2.2 * max(fw.x, fw.y), 0.0, 1.0);
  float tone = mix(0.5, hash12(id + 3.1), fade);
  return vec3(tone, 1.0 - face, mix(0.5, hash12(id + 17.3), fade));
}

vec3 stoneColor(vec3 p, vec2 uv, vec2 size, vec3 ca, vec3 cb) {
  vec3 bi = brickInfo(uv, size);
  vec3 c = mix(ca, cb, bi.x);
  c *= 0.86 + 0.22 * fbm(p * 1.4 + 3.0, 3);
  c = mix(c, ca * 0.68, bi.y * 0.55);
  return c;
}

// -----------------------------------------------------------------------------
// Materials
// -----------------------------------------------------------------------------
const vec3 IRON_A = vec3(0.115, 0.070, 0.044);
const vec3 IRON_B = vec3(0.320, 0.215, 0.125);
const vec3 STONE_A = vec3(0.330, 0.285, 0.215);
const vec3 STONE_B = vec3(0.500, 0.435, 0.330);
const vec3 ZINC_A = vec3(0.030, 0.044, 0.060);
const vec3 ZINC_B = vec3(0.072, 0.094, 0.116);
const vec3 FACADE_A = vec3(0.320, 0.272, 0.205);
const vec3 FACADE_B = vec3(0.490, 0.425, 0.320);

bool findBuilding(vec2 xz, out vec2 ctr, out vec2 hsz, out float h, out float seed) {
  vec2 cell0 = floor(xz / CITY_CELL);
  for (int j = -1; j <= 1; j++) {
    for (int i = -1; i <= 1; i++) {
      vec2 cell = cell0 + vec2(float(i), float(j));
      vec2 c = (cell + 0.5) * CITY_CELL + (vec2(hash12(cell + 3.1), hash12(cell + 9.7)) - 0.5) * 5.0;
      float s0 = hash12(cell + 15.3);
      vec2 sz = vec2(mix(12.8, 16.2, s0), mix(11.0, 14.5, hash12(cell + 23.9)));
      if (!cityAllowed(c, sz)) continue;
      if (abs(xz.x - c.x) <= sz.x + 0.6 && abs(xz.y - c.y) <= sz.y + 0.6) {
        ctr = c;
        hsz = sz;
        h = mix(18.0, 24.5, hash12(cell + 31.7));
        seed = hash12(cell + 41.1);
        return true;
      }
    }
  }
  ctr = vec2(0.0);
  hsz = vec2(0.0);
  h = 0.0;
  seed = 0.0;
  return false;
}

void materialAt(vec3 p, vec3 n, out vec3 albedo, out float roughness, out float metalness, out float glaze, out bool water, out bool foliage, out bool wood, out float emission) {
  albedo = vec3(0.2, 0.18, 0.15);
  roughness = 0.85;
  metalness = 0.0;
  glaze = 0.0;
  water = false;
  foliage = false;
  wood = false;
  emission = 0.0;

  float y = p.y;
  vec2 xz = p.xz;

  // Water: the Seine and the Trocadéro basin.
  if (abs(y - RIVER_Y) < 0.14 && riverSDF2D(xz) < -0.4) {
    water = true;
    return;
  }
  if (abs(y - BASIN_Y) < 0.14 && basinSDF2D(xz) < -0.4) {
    water = true;
    return;
  }

  // --- The iron tower ---
  if (y > 0.05 && y < 334.0 && towerSDF(p) < 0.85) {
    float t = clamp(y / 300.0, 0.0, 1.0);
    vec3 base = mix(IRON_A, IRON_B, smoothstep(0.0, 0.72, t));
    float pat = fbm(p * 1.1 + 5.0, 3);
    float fine = vnoise(p * 7.0);
    base *= 0.82 + 0.30 * pat + 0.10 * fine;
    // Slightly lighter bronze catches on the upper sections.
    base = mix(base, vec3(0.360, 0.250, 0.145), smoothstep(0.72, 1.0, t) * 0.35);
    albedo = base;
    roughness = 0.44 + 0.10 * pat;
    metalness = 0.42;
    // Aviation beacon at the summit.
    if (y > 329.2) {
      albedo = vec3(1.6, 0.22, 0.10);
      emission = 1.0;
      roughness = 0.4;
      metalness = 0.0;
    }
    return;
  }

  // --- Pont d'Iéna ---
  if (abs(xz.x) < 11.2 && xz.y > -196.0 && xz.y < -98.0 && y < 2.4 && y > -5.5) {
    vec2 uv = abs(n.y) > 0.5 ? vec2(xz.x + xz.y, xz.y) : ((abs(n.x) > abs(n.z)) ? vec2(xz.y, y) : vec2(xz.x, y));
    albedo = stoneColor(p, uv, vec2(1.8, 0.85), STONE_A, STONE_B);
    float wet = smoothstep(-1.6, RIVER_Y, y);
    albedo = mix(albedo, vec3(0.20, 0.20, 0.17), wet * 0.45);
    roughness = 0.84;
    return;
  }

  // --- Palais de Chaillot ---
  if (y > 0.4 && xz.y < -232.0 && palaceSDF(p) < 1.1) {
    vec3 q = rotY(p - vec3(68.0, 0.0, -268.0), 0.34);
    if (abs(q.x) > 51.0 || abs(q.z) > 12.0) q = rotY(vec3(-p.x, p.y, p.z) - vec3(68.0, 0.0, -268.0), 0.34);
    if (y > 19.8) {
      albedo = mix(vec3(0.40, 0.41, 0.38), vec3(0.56, 0.56, 0.50), fbm(p * 0.7, 2));
      roughness = 0.62;
      metalness = 0.15;
      return;
    }
    float u = q.x;
    float bay = abs(fract(u / 5.0) - 0.5);
    float win = smoothstep(0.28, 0.20, bay) * smoothstep(3.4, 4.2, y) * smoothstep(17.8, 17.0, y);
    vec3 stc = stoneColor(p, vec2(u, y), vec2(5.0, 1.4), FACADE_A, FACADE_B);
    stc = mix(stc, stc * 0.78, smoothstep(0.45, 0.50, bay) * 0.35);
    stc = mix(stc, vec3(0.030, 0.045, 0.070), win * 0.86);
    if (win > 0.4 && hash12(vec2(floor(u / 5.0), floor(y / 4.4) + 3.0)) > 0.72) {
      albedo = vec3(1.1, 0.62, 0.26);
      emission = 0.8;
    } else {
      albedo = stc;
      glaze = win > 0.5 ? 1.0 : 0.0;
    }
    roughness = 0.8;
    return;
  }

  // --- Plane trees ---
  if (y > 0.5 && y < 14.0 && treeSDF(p) < 0.95) {
    float barkLine = 2.6 + 0.25 * fbm(p * 1.5, 2);
    if (y < barkLine) {
      albedo = mix(vec3(0.115, 0.090, 0.065), vec3(0.195, 0.160, 0.115), fbm(p * 3.0, 2));
      roughness = 0.9;
      wood = true;
      return;
    }
    vec3 leafA = vec3(0.060, 0.090, 0.032);
    vec3 leafB = vec3(0.155, 0.195, 0.060);
    float lv = fbm(p * 1.9 + 2.0, 3);
    albedo = mix(leafA, leafB, lv);
    albedo *= 0.80 + 0.36 * fbm(p * 4.1, 2);
    roughness = 0.86;
    foliage = true;
    return;
  }

  // --- Haussmann blocks ---
  {
    vec2 bctr;
    vec2 bhsz;
    float bh;
    float bseed;
    if (findBuilding(xz, bctr, bhsz, bh, bseed)) {
      vec2 lq = xz - bctr;
      if (y > bh + 0.18) {
        // Chimney stacks catch the low sun.
        vec2 chimD = abs(lq - vec2(bhsz.x * 0.48, bhsz.y * 0.3));
        if (y > bh + 3.5 && chimD.x < 1.0 && chimD.y < 0.85) {
          albedo = mix(vec3(0.34, 0.20, 0.13), vec3(0.50, 0.32, 0.21), fbm(p * 2.2, 2));
          roughness = 0.86;
          return;
        }
        // Zinc mansard roof with standing seams.
        vec3 zc = mix(ZINC_A, ZINC_B, hash12(vec2(floor(xz.x * 0.35), floor(xz.y * 0.35)) + bseed));
        zc *= 0.85 + 0.28 * fbm(vec3(xz.x * 1.1, y * 0.9, xz.y * 1.1), 2);
        vec2 ruv = abs(n.x) > abs(n.z) ? vec2(xz.y, y) : vec2(xz.x, y);
        float seam = smoothstep(0.42, 0.48, abs(fract(ruv.x / 1.35) - 0.5));
        albedo = mix(zc, zc * 0.72, seam * 0.5);
        roughness = 0.50;
        metalness = 0.30;
        return;
      }
      // Facade.
      vec2 uv = abs(n.x) > abs(n.z) ? vec2(xz.y, y) : vec2(xz.x, y);
      vec3 wallc = mix(FACADE_A, FACADE_B, hash12(vec2(bseed, 2.7)));
      wallc = stoneColor(p, uv, vec2(1.6, 0.6), wallc * 0.86, wallc * 1.12);
      float floorH = 3.45;
      float fy = fract((y - 0.6) / floorH);
      float floorId = floor((y - 0.6) / floorH);
      float colW = 2.55;
      float cx = fract(uv.x / colW);
      float bayId = floor(uv.x / colW);
      float winX = smoothstep(0.27, 0.19, abs(cx - 0.5));
      float winY = smoothstep(0.28, 0.20, abs(fy - 0.52));
      float win = winX * winY * step(0.55, y);
      // Wrought-iron balconies on the second and fifth floors.
      float balc = (abs(floorId - 1.0) < 0.1 || abs(floorId - 4.0) < 0.1)
                 ? smoothstep(0.10, 0.04, fy) * smoothstep(0.34, 0.28, fy)
                 : 0.0;
      balc *= smoothstep(0.08, 0.02, abs(fract(uv.x / colW) - 0.5));
      wallc = mix(wallc, vec3(0.070, 0.060, 0.052), balc * 0.82);
      // Ground-floor shopfront band.
      wallc = mix(wallc, wallc * 0.62, smoothstep(4.0, 3.2, y) * 0.55);
      if (win > 0.35) {
        float litRnd = hash12(vec2(bayId + bseed * 13.0, floorId + 1.7));
        if (litRnd > 0.80) {
          albedo = mix(vec3(0.95, 0.56, 0.22), vec3(1.25, 0.78, 0.36), litRnd);
          emission = 0.85;
          roughness = 0.6;
          return;
        }
        albedo = mix(vec3(0.024, 0.034, 0.050), vec3(0.045, 0.060, 0.080), hash12(vec2(bayId, floorId)));
        roughness = 0.18;
        glaze = 1.0;
        return;
      }
      albedo = wallc;
      roughness = 0.82;
      return;
    }
  }

  // --- Grounds: quays, plaza, Champ de Mars, Trocadéro gardens, streets ---
  float rd = abs(xz.y - riverZ(xz.x));

  // Quay walls and embankments.
  if (rd < RIVER_HALF + 8.0 && y < 1.2) {
    vec2 uv = abs(n.y) > 0.5 ? xz : ((abs(n.x) > abs(n.z)) ? vec2(xz.y, y) : vec2(xz.x, y));
    albedo = stoneColor(p, uv, vec2(1.9, 0.85), STONE_A * 0.95, STONE_B * 0.95);
    float wet = smoothstep(RIVER_Y + 1.2, RIVER_Y, y);
    albedo = mix(albedo, vec3(0.18, 0.18, 0.155), wet * 0.5);
    roughness = 0.84;
    return;
  }

  // Trocadéro basin rim.
  if (y < 1.2 && basinSDF2D(xz) < 3.6) {
    vec2 uv = abs(n.y) > 0.5 ? xz : ((abs(n.x) > abs(n.z)) ? vec2(xz.y, y) : vec2(xz.x, y));
    albedo = stoneColor(p, uv, vec2(1.6, 0.8), STONE_A, STONE_B * 1.05);
    roughness = 0.8;
    return;
  }

  // Tower plaza and surrounding esplanade with clipped garden lawns.
  if (y < 1.0 && xz.y > -102.0 && xz.y < 26.0 && abs(xz.x) < 88.0) {
    float pave = fbm(vec3(xz * 0.35, 1.0), 3);
    vec3 c = mix(vec3(0.310, 0.285, 0.245), vec3(0.450, 0.415, 0.350), pave);
    vec2 g = abs(fract(xz / 3.2) - 0.5);
    float joint = smoothstep(0.44, 0.485, max(g.x, g.y));
    c = mix(c, c * 0.82, joint * 0.35);
    float ld = sdBox2(vec2(abs(xz.x) - 71.0, xz.y + 38.0), vec2(9.5, 38.0));
    float lawnMask = 1.0 - smoothstep(-0.6, 1.2, ld);
    vec3 grass = mix(vec3(0.055, 0.110, 0.038), vec3(0.125, 0.185, 0.065), fbm(vec3(xz * 0.25, 3.0), 3));
    grass *= 0.90 + 0.14 * (0.5 + 0.5 * sin(xz.x * 0.8));
    c = mix(c, grass, lawnMask);
    albedo = c;
    roughness = 0.88;
    return;
  }

  // Champ de Mars: central lawn, gravel alleys and cross paths.
  if (y < 1.0 && xz.y > 24.0 && xz.y < 340.0 && abs(xz.x) < 56.0) {
    float crossPath = step(fract(xz.y / 78.0), 0.06);
    float lawn = (1.0 - smoothstep(22.0, 23.0, abs(xz.x))) * (1.0 - crossPath);
    vec3 grass = mix(vec3(0.052, 0.102, 0.035), vec3(0.105, 0.165, 0.058), fbm(vec3(xz * 0.22, 4.0), 3));
    float stripe = 0.5 + 0.5 * sin(xz.x * 0.65);
    grass *= 0.90 + 0.16 * stripe;
    vec3 gravel = mix(vec3(0.345, 0.305, 0.235), vec3(0.470, 0.420, 0.330), fbm(vec3(xz * 0.55, 7.0), 2));
    gravel *= 0.90 + 0.18 * vnoise(vec3(xz * 2.4, 2.0));
    albedo = mix(gravel, grass, lawn);
    roughness = 0.90;
    return;
  }

  // Trocadéro gardens: lawn parterres and pale gravel.
  if (y < 1.0 && xz.y < -188.0 && xz.y > -262.0 && abs(xz.x) < 134.0) {
    float inBasinRim = smoothstep(19.5, 17.5, abs(xz.x)) * smoothstep(-204.0, -206.0, xz.y) * smoothstep(-243.0, -241.0, xz.y);
    float parterre = smoothstep(0.0, 2.5, abs(xz.x) - 22.0) * smoothstep(52.0, 48.0, abs(xz.x)) * smoothstep(-192.0, -196.0, xz.y) * smoothstep(-252.0, -248.0, xz.y);
    vec3 gravel = mix(vec3(0.360, 0.320, 0.250), vec3(0.500, 0.450, 0.355), fbm(vec3(xz * 0.5, 3.0), 2));
    vec3 grass = mix(vec3(0.058, 0.105, 0.038), vec3(0.115, 0.170, 0.062), fbm(vec3(xz * 0.24, 6.0), 3));
    albedo = mix(gravel, grass, clamp(parterre * 0.85, 0.0, 1.0));
    albedo = mix(albedo, gravel * 0.95, inBasinRim);
    roughness = 0.9;
    return;
  }

  // Street asphalt between the blocks of the city.
  if (y < 2.0 && abs(xz.x) < 600.0 && abs(xz.y) < 620.0) {
    vec3 asphalt = mix(vec3(0.105, 0.105, 0.110), vec3(0.160, 0.155, 0.150), fbm(vec3(xz * 0.6, 2.0), 2));
    albedo = asphalt;
    roughness = 0.86;
    return;
  }

  // Generic distant ground: muted outer suburbs and fields.
  albedo = mix(vec3(0.090, 0.100, 0.070), vec3(0.165, 0.150, 0.115), fbm(p * 0.15, 3));
  roughness = 0.92;
}

// -----------------------------------------------------------------------------
// Lighting and surface shading
// -----------------------------------------------------------------------------
float softShadow(vec3 ro, vec3 rd, float tmin, float tmax, float k) {
  float result = 1.0;
  float t = tmin;
  for (int i = 0; i < 34; i++) {
    vec3 p = ro + rd * t;
    float h = mapShadow(p);
    if (h < 0.0016) return 0.0;
    result = min(result, k * h / max(t, 0.1));
    t += clamp(h * 0.82, 0.018, 1.6);
    if (result < 0.002 || t > tmax) break;
  }
  return clamp(result, 0.0, 1.0);
}

float ambientOcclusion(vec3 p, vec3 n) {
  float occ = 0.0;
  float weight = 1.0;
  for (int i = 1; i <= 5; i++) {
    float fi = float(i);
    float h = 0.06 + 0.42 * fi * fi / 25.0;
    float dist = mapScene(p + n * h);
    occ += max(h - dist, 0.0) * weight;
    weight *= 0.72;
  }
  return clamp(1.0 - 1.45 * occ, 0.0, 1.0);
}

vec3 waterNormal(vec2 xz, float dist) {
  float e = 0.40;
  float h0 = fbm(vec3(xz * 0.24, 0.0), 3) + 0.10 * sin(xz.x * 0.8 + xz.y * 1.1);
  float hx = fbm(vec3((xz + vec2(e, 0.0)) * 0.24, 0.0), 3) + 0.10 * sin((xz.x + e) * 0.8 + xz.y * 1.1);
  float hz = fbm(vec3((xz + vec2(0.0, e)) * 0.24, 0.0), 3) + 0.10 * sin(xz.x * 0.8 + (xz.y + e) * 1.1);
  float fade = 1.0 - smoothstep(60.0, 240.0, dist);
  vec2 slope = vec2((hx - h0) / e, (hz - h0) / e) * 0.34 * fade;
  float rf = 1.0 - smoothstep(6.0, 46.0, dist);
  float rp = xz.x * 1.45 + xz.y * 2.05 + 0.65 * sin(xz.y * 0.45 + xz.x * 0.2);
  slope += vec2(cos(rp) * 1.45, cos(rp) * 2.05) * 0.020 * rf;
  return normalize(vec3(-slope.x, 1.0, -slope.y));
}

vec3 calcNormalQuick(vec3 p, float t);

void traceReflection(vec3 ro, vec3 rd, out float tHit, out bool hit) {
  tHit = 0.0;
  hit = false;
  float t = 0.10;
  for (int i = 0; i < 110; i++) {
    vec3 p = ro + rd * t;
    float d = mapScene(p);
    if (d < 0.0015 + t * 0.0007) {
      tHit = t;
      hit = true;
      return;
    }
    t += max(d * 0.7, 0.012);
    if (t > 300.0) break;
  }
}

vec3 shadeOpaque(vec3 p, vec3 n, vec3 ro, vec3 rd, float t, bool reflected) {
  vec3 albedo;
  float roughness;
  float metalness;
  float glaze;
  bool water;
  bool foliage;
  bool wood;
  float emission;
  materialAt(p, n, albedo, roughness, metalness, glaze, water, foliage, wood, emission);

  vec3 geometricNormal = n;
  if (water) return skyColor(reflect(rd, vec3(0.0, 1.0, 0.0)));
  if (emission > 0.5 && metalness < 0.25) return albedo * 1.25;

  float shadow = 0.0;
  float NdotL = max(dot(n, uSunDir), 0.0);
  if (foliage) NdotL = max((dot(n, uSunDir) + 0.22) / 1.22, 0.0);
  if (NdotL > 0.001) {
    if (reflected) {
      shadow = 0.65 + 0.35 * smoothstep(-0.25, 0.35, n.y);
    } else {
      shadow = softShadow(p + geometricNormal * 0.09 + uSunDir * 0.03, uSunDir, 0.03, 300.0, 5.2);
    }
  }

  float ao = reflected ? 0.78 : ambientOcclusion(p, geometricNormal);
  ao = mix(0.45, 1.0, ao);

  vec3 V = -rd;
  vec3 L = uSunDir;
  float NdotV = max(dot(n, V), 0.0);
  vec3 sunRadiance = uSunColor * vec3(1.05, 0.98, 0.88) * uSunStrength * 0.96;

  vec3 diffuse = albedo * (1.0 - metalness) * NdotL * shadow * sunRadiance;
  float bounce = max(0.35 - n.y * 0.45, 0.0);
  vec3 sunBounce = albedo * vec3(0.46, 0.33, 0.21) * bounce * ao * (0.55 + 0.45 * shadow);

  vec3 H = normalize(L + V);
  float NdotH = max(dot(n, H), 0.0);
  float shininess = mix(420.0, 7.0, sqrt(roughness));
  float specTerm = pow(NdotH, shininess) * (0.045 + 0.46 * pow(1.0 - NdotV, 5.0));
  vec3 F0 = mix(vec3(0.04), albedo * 1.55, metalness);
  float specWeight = max(smoothstep(0.70, 0.12, roughness), step(0.5, metalness));
  vec3 specular = F0 * specTerm * NdotL * shadow * sunRadiance * 2.8 * specWeight;

  vec3 skyAmbient = mix(uGroundColor * 0.42,
                        mix(uSkyHorizon, uSkyZenith, 0.45),
                        clamp(n.y * 0.5 + 0.5, 0.0, 1.0));
  vec3 ambient = albedo * skyAmbient * ao * uAmbientStrength * 1.28;
  // Warm reflected light from the sunlit stone and lawns.
  vec3 warmFill = vec3(0.44, 0.34, 0.24);
  ambient += albedo * warmFill * max(0.25 + 0.35 * (1.0 - NdotL), 0.0) * ao * (0.45 + 0.35 * shadow);
  ambient += albedo * vec3(0.30, 0.26, 0.20) * max(0.45 - n.y * 0.55, 0.0) * ao * 0.28;

  if (foliage) {
    float back = max(dot(-rd, uSunDir), 0.0);
    diffuse += albedo * uSunColor * uSunStrength * vec3(0.95, 1.0, 0.45) * back * 0.30;
    ambient *= 1.12;
  }
  vec3 color = diffuse + specular + ambient + sunBounce;

  if (glaze > 0.5 || metalness > 0.25) {
    vec3 R = reflect(-V, n);
    R.y = abs(R.y);
    vec3 env = skyColor(normalize(R));
    float fres = 0.04 + 0.96 * pow(1.0 - NdotV, 5.0);
    float gloss = 1.0 - roughness;
    color += env * F0 * (0.30 + 0.70 * fres) * gloss * ao * 1.45;
  }

  // Backlit silhouettes catch a warm rim from the low sun.
  float backSun = max(dot(rd, uSunDir), 0.0);
  float rim = pow(1.0 - NdotV, 3.2) * backSun;
  color += albedo * uSunColor * uSunStrength * vec3(1.0, 0.82, 0.58) * rim * 0.42 * ao;

  // Warm golden haze, thinner high on the tower.
  float heightFalloff = exp(-clamp(p.y, 0.0, 260.0) * 0.0080);
  float fog = 1.0 - exp(-t * 0.00036 * (0.32 + 0.68 * heightFalloff));
  color = mix(color, hazeColor(rd), clamp(fog, 0.0, 0.38));
  return color;
}

vec3 shadeSurface(vec3 p, vec3 n, vec3 ro, vec3 rd, float t, bool allowRefl, bool reflected) {
  float wl = -999.0;
  if (abs(p.y - RIVER_Y) < 0.15 && riverSDF2D(p.xz) < -0.4) wl = RIVER_Y;
  else if (abs(p.y - BASIN_Y) < 0.15 && basinSDF2D(p.xz) < -0.4) wl = BASIN_Y;
  if (wl < -900.0) return shadeOpaque(p, n, ro, rd, t, reflected);

  vec3 wn = waterNormal(p.xz, t);
  vec3 V = -rd;
  float NdotV = max(dot(V, wn), 0.0);
  float fresnel = 0.02 + 0.86 * pow(1.0 - NdotV, 5.0);
  vec3 R = reflect(rd, wn);
  R.y = abs(R.y) + 0.02;
  R = normalize(R);
  vec3 origin = p + vec3(0.0, 0.06, 0.0) + wn * 0.05;
  vec3 reflCol;
  if (allowRefl) {
    float rt;
    bool rhit;
    traceReflection(origin, R, rt, rhit);
    if (rhit) {
      vec3 rp = origin + R * rt;
      vec3 rn = calcNormalQuick(rp, rt);
      reflCol = shadeOpaque(rp, rn, origin, R, t + rt, true);
    } else {
      reflCol = skyColor(R);
    }
  } else {
    reflCol = skyColor(R);
  }

  vec3 deep = vec3(0.022, 0.060, 0.052);
  vec3 shal = vec3(0.055, 0.105, 0.085);
  vec3 body = mix(deep, shal, 0.35 + 0.25 * fbm(vec3(p.xz * 0.55, 3.0), 2));
  float reflMix = fresnel * 1.05;
  if (wl > -1.0) {
    deep = vec3(0.095, 0.225, 0.255);
    shal = vec3(0.190, 0.355, 0.365);
    body = mix(deep, shal, 0.5 + 0.25 * fbm(vec3(p.xz * 0.7, 3.0), 2));
    reflMix = clamp(0.30 + fresnel, 0.0, 1.0);
  }
  vec3 color = mix(body, reflCol, clamp(reflMix, 0.0, 1.0));
  float spec = pow(max(dot(R, uSunDir), 0.0), 180.0);
  color += uSunColor * uSunStrength * spec * 1.3;

  float fog = 1.0 - exp(-t * 0.00070);
  color = mix(color, hazeColor(rd), clamp(fog, 0.0, 0.55));
  return color;
}

vec3 calcNormalQuick(vec3 p, float t) {
  float e = max(0.004, t * 0.0007);
  vec2 k = vec2(1.0, -1.0);
  vec3 grad =
    k.xyy * mapScene(p + k.xyy * e) +
    k.yyx * mapScene(p + k.yyx * e) +
    k.yxy * mapScene(p + k.yxy * e) +
    k.xxx * mapScene(p + k.xxx * e);
  float len = length(grad);
  return len > 1e-7 ? grad / len : vec3(0.0, 1.0, 0.0);
}

// -----------------------------------------------------------------------------
// Ray marching
// -----------------------------------------------------------------------------
void traceScene(vec3 ro, vec3 rd, out float tHit, out bool hit) {
  tHit = 0.0;
  hit = false;
  float t = 0.04;
  const float maxDist = 740.0;

  for (int i = 0; i < 420; i++) {
    vec3 p = ro + rd * t;
    float d = mapScene(p);
    float eps = 0.0010 + t * 0.00026;
    if (d < eps) {
      tHit = t;
      hit = true;
      return;
    }
    float nearSurface = 1.0 - smoothstep(0.04, 0.80, d);
    float advance = mix(0.78, 0.48, nearSurface);
    t += max(d * advance, 0.003);
    if (t > maxDist) break;
  }
  tHit = min(t, maxDist);
}

void main() {
  vec2 jitter = uJitter / uResolution;
  vec2 screen = (gl_FragCoord.xy + jitter * 2.0) / uResolution * 2.0 - 1.0;
  screen.x *= uResolution.x / uResolution.y;
  vec3 rd = normalize(uCameraForward + uCameraRight * screen.x * uTanHalfFov + uCameraUp * screen.y * uTanHalfFov);
  vec3 ro = uCameraPos;

  float t;
  bool hit;
  traceScene(ro, rd, t, hit);

  vec3 color;
  if (hit) {
    vec3 p = ro + rd * t;
    vec3 n = calcNormalQuick(p, t);
    color = shadeSurface(p, n, ro, rd, t, true, false);
  } else {
    color = skyColor(rd);
    if (rd.y < 0.03) {
      color = mix(color, hazeColor(rd), smoothstep(0.03, -0.05, rd.y));
    }
  }

  if (any(isnan(color)) || any(isinf(color))) color = vec3(0.22, 0.18, 0.14);
  fragColor = vec4(clamp(color, 0.0, 120.0), 1.0);
}
`,Li=`#version 300 es
precision highp float;

uniform sampler2D uScene;
uniform sampler2D uPrevious;
uniform float uWeight;

in vec2 vUv;
out vec4 fragColor;

void main() {
  vec3 scene = texture(uScene, vUv).rgb;
  vec3 previous = texture(uPrevious, vUv).rgb;
  fragColor = vec4(mix(previous, scene, uWeight), 1.0);
}
`,Bi=`#version 300 es
precision highp float;

uniform sampler2D uSource;
uniform vec2 uTexel;
uniform float uThreshold;

in vec2 vUv;
out vec4 fragColor;

void main() {
  vec3 a = texture(uSource, vUv + uTexel * vec2(-1.0, -1.0)).rgb;
  vec3 b = texture(uSource, vUv + uTexel * vec2( 1.0, -1.0)).rgb;
  vec3 c = texture(uSource, vUv + uTexel * vec2(-1.0,  1.0)).rgb;
  vec3 d = texture(uSource, vUv + uTexel * vec2( 1.0,  1.0)).rgb;
  vec3 color = (a + b + c + d) * 0.25;
  float luma = dot(color, vec3(0.2126, 0.7152, 0.0722));
  float contribution = smoothstep(uThreshold, uThreshold + 0.7, luma);
  fragColor = vec4(color * contribution, 1.0);
}
`,Ni=`#version 300 es
precision highp float;

uniform sampler2D uSource;
uniform vec2 uTexel;
uniform vec2 uDirection;
uniform float uThreshold;

in vec2 vUv;
out vec4 fragColor;

void main() {
  vec3 sum = texture(uSource, vUv).rgb * 0.2270270270;
  sum += texture(uSource, vUv + uDirection * uTexel * 1.3846153846).rgb * 0.3162162162;
  sum += texture(uSource, vUv - uDirection * uTexel * 1.3846153846).rgb * 0.3162162162;
  sum += texture(uSource, vUv + uDirection * uTexel * 3.2307692308).rgb * 0.0702702703;
  sum += texture(uSource, vUv - uDirection * uTexel * 3.2307692308).rgb * 0.0702702703;
  fragColor = vec4(sum, 1.0);
}
`,Fi=`#version 300 es
precision highp float;

uniform sampler2D uScene;
uniform sampler2D uBloom;
uniform vec2 uResolution;
uniform vec2 uSceneTexel;
uniform float uExposure;
uniform float uBloomStrength;
uniform float uTime;
uniform float uInside;
uniform float uLetterbox;

in vec2 vUv;
out vec4 fragColor;

vec3 aces(vec3 x) {
  const float a = 2.51;
  const float b = 0.03;
  const float c = 2.43;
  const float d = 0.59;
  const float e = 0.14;
  return clamp((x * (a * x + b)) / (x * (c * x + d) + e), 0.0, 1.0);
}

float hash(vec2 p) {
  return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
}

void main() {
  vec2 uv = vUv;
  vec2 centered = uv - 0.5;
  float aberration = dot(centered, centered) * 0.0012;
  vec3 color;
  color.r = texture(uScene, uv + centered * aberration).r;
  color.g = texture(uScene, uv).g;
  color.b = texture(uScene, uv - centered * aberration).b;

  // Light unsharp mask to recover the snap lost by rendering at a lower
  // internal resolution and upscaling.
  vec3 blur = (
    texture(uScene, uv + vec2(uSceneTexel.x, 0.0)).rgb +
    texture(uScene, uv - vec2(uSceneTexel.x, 0.0)).rgb +
    texture(uScene, uv + vec2(0.0, uSceneTexel.y)).rgb +
    texture(uScene, uv - vec2(0.0, uSceneTexel.y)).rgb
  ) * 0.25;
  // Keep this light: a stronger mask makes one-pixel silhouette steps read as
  // dotted edges along cornices and pediments.
  color += (color - blur) * 0.07;

  vec3 bloom = texture(uBloom, uv).rgb;
  color += bloom * uBloomStrength;

  color *= uExposure;
  color = aces(color);

  float shadows = smoothstep(0.0, 0.32, dot(color, vec3(0.333)));
  color = mix(color * vec3(0.94, 0.96, 1.02), color, shadows);

  // Interiors get a touch more warmth and shadow lift to hold the marble detail.
  color = mix(color, color * vec3(1.045, 1.005, 0.945) + vec3(0.005, 0.003, 0.001), uInside);

  vec3 curved = smoothstep(0.02, 0.97, color);
  color = mix(color, curved, 0.16);
  float luma = dot(color, vec3(0.299, 0.587, 0.114));
  color = mix(vec3(luma), color, 1.055);

  float vignette = smoothstep(0.9, 0.16, length(centered * vec2(1.0, 0.94)));
  color *= mix(0.55, 1.0, vignette);

  float grain = hash(uv * uResolution + uTime) - 0.5;
  float grainScale = mix(1.0, 0.30, uInside);
  color += grain * (0.012 + 0.012 * (1.0 - shadows)) * grainScale;

  color = pow(max(color, 0.0), vec3(1.0 / 2.2));

  // thin cinematic top and bottom framing
  float bar = uLetterbox * 0.035;
  float inFrame = step(bar, uv.y) * step(uv.y, 1.0 - bar);
  color *= mix(0.93, 1.0, inFrame);

  fragColor = vec4(color, 1.0);
}
`,Ii=24,Ao=21e5,Yi=[0,1,0],Hi={pantheon:qi,parthenon:ki,babel:Oi,pharos:Pi,eiffel:Di},Ui={babel:6.5,pharos:12,eiffel:42},Rn={speed:{label:"Quick",scale:.54},balanced:{label:"Balanced",scale:.72},fine:{label:"Fine",scale:.9}};function qo(e,n,t){const o=e.createShader(n);if(e.shaderSource(o,t),e.compileShader(o),!e.getShaderParameter(o,e.COMPILE_STATUS)){const a=e.getShaderInfoLog(o);throw e.deleteShader(o),new Error(`Shader compilation failed:
${a}`)}return o}function Mn(e,n,t){const o=qo(e,e.VERTEX_SHADER,n),a=qo(e,e.FRAGMENT_SHADER,t),s=e.createProgram();if(e.attachShader(s,o),e.attachShader(s,a),e.linkProgram(s),e.deleteShader(o),e.deleteShader(a),!e.getProgramParameter(s,e.LINK_STATUS)){const r=e.getProgramInfoLog(s);throw e.deleteProgram(s),new Error(`Program link failed:
${r}`)}return s}function Gn(e,n){const t=new Map;return o=>(t.has(o)||t.set(o,e.getUniformLocation(n,o)),t.get(o))}function yt(e){const n=Math.hypot(e[0],e[1],e[2])||1;return[e[0]/n,e[1]/n,e[2]/n]}function ko(e,n){return[e[1]*n[2]-e[2]*n[1],e[2]*n[0]-e[0]*n[2],e[0]*n[1]-e[1]*n[0]]}function Mi(e){return Math.hypot(e[0],e[2])<20.7&&e[1]>.5&&e[1]<43}function Oo(e,n){let t=1,o=0,a=e;for(;a>0;)t/=n,o+=t*(a%n),a=Math.floor(a/n);return o}function Vn(e,n,t){return Math.min(t,Math.max(n,e))}function Po(e,n,t){const o=Vn((t-e)/(n-e),0,1);return o*o*(3-2*o)}function gt([e,n,t]){const o=a=>a<=.04045?a/12.92:Math.pow((a+.055)/1.055,2.4);return[o(e),o(n),o(t)]}function p0(e,n,t){return[e[0]+(n[0]-e[0])*t,e[1]+(n[1]-e[1])*t,e[2]+(n[2]-e[2])*t]}class Gi{constructor(n,t={}){if(this.canvas=n,this.options=t,this.gl=n.getContext("webgl2",{alpha:!1,antialias:!1,depth:!1,stencil:!1,desynchronized:!0,powerPreference:"high-performance",preserveDrawingBuffer:!1}),!this.gl)throw new Error("WebGL2 is not available in this browser. The Pantheon needs WebGL2 to render its signed distance field.");this.gl.getExtension("OES_texture_float_linear"),this.anisotropy=null;const o=this.gl.getExtension("EXT_texture_filter_anisotropic");o&&(this.anisotropy={extension:o,max:this.gl.getParameter(o.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}),this.hasHdr=!!(this.gl.getExtension("EXT_color_buffer_float")||this.gl.getExtension("EXT_color_buffer_half_float")),this.sceneKey=null,this.qualityKey="balanced",this.qualityScale=Rn[this.qualityKey].scale,this.exposure=1,this.readyNotified=!1,this.disposed=!1,this.running=!0,this.needsRender=!0,this.resetAccum=!0,this.sample=0,this.accumLatest=0,this.inscriptionTexture=null,this.renderTargets=null,this.resizeObserver=null,this.raf=0,this.lastFrameTime=0,this.lastTickTime=0,this.dragging=!1,this.activePointer=null,this.pointers=new Map,this.pointerMoved=!1,this.pinchDistance=0,this.lastPointer={x:0,y:0},this.keys=new Set,this.sunValue=.34,this.sun=null,this.eye=[0,3,-58],this.yaw=0,this.pitch=0,this.fov=45,this.width=1,this.height=1,this.isInteriorView=!1,this.internalPixelRatio=1,this._createResources(),this._bindEvents(),this._updateSun(this.sunValue),this.resize(),this._startLoop()}_createResources(){const n=this.gl;n.disable(n.DEPTH_TEST),n.disable(n.CULL_FACE),n.disable(n.BLEND),this.sceneProgram=null,this.sceneUniform=null,this.accumulateProgram=Mn(n,Un,Li),this.brightProgram=Mn(n,Un,Bi),this.bloomProgram=Mn(n,Un,Ni),this.postProgram=Mn(n,Un,Fi),this.accumulateUniform=Gn(n,this.accumulateProgram),this.brightUniform=Gn(n,this.brightProgram),this.bloomUniform=Gn(n,this.bloomProgram),this.postUniform=Gn(n,this.postProgram),this.vao=n.createVertexArray(),n.bindVertexArray(this.vao);const t=n.createBuffer();n.bindBuffer(n.ARRAY_BUFFER,t),n.bufferData(n.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),n.STATIC_DRAW),n.enableVertexAttribArray(0),n.vertexAttribPointer(0,2,n.FLOAT,!1,0,0),n.bindVertexArray(null),this.inscriptionTexture=this._createInscriptionTexture()}_createInscriptionTexture(){const n=this.gl,t=document.createElement("canvas");t.width=4096,t.height=1024;const o=t.getContext("2d");o.clearRect(0,0,t.width,t.height);const a=(r,i,l,p,f)=>{const u=[...r];let _=l,C=p;const L=()=>{o.font=`600 ${_}px Georgia, "Times New Roman", serif`;const k=u.map(H=>o.measureText(H).width),A=k.reduce((H,le)=>H+le,0)+C*(u.length-1);return{widths:k,total:A}};let{widths:q,total:I}=L();const F=t.width-160;if(I>F){const k=F/I;_*=k,C*=k,{widths:q,total:I}=L()}o.textBaseline="middle",o.fillStyle=`rgba(35, 23, 12, ${f})`;let N=t.width/2-I/2;u.forEach((k,A)=>{o.fillText(k,N,i),N+=q[A]+C})};a("M·AGRIPPA·L·F·COS·TERTIVM·FECIT",436,344,20,.99),a("PANTHEVM·VETVSTATE·CORRVPTVM·RESTITVERVNT",746,96,10,.7);const s=n.createTexture();return n.bindTexture(n.TEXTURE_2D,s),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!0),n.texImage2D(n.TEXTURE_2D,0,n.RGBA,n.RGBA,n.UNSIGNED_BYTE,t),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR_MIPMAP_LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MAG_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE),this.anisotropy&&n.texParameterf(n.TEXTURE_2D,this.anisotropy.extension.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(8,this.anisotropy.max)),n.generateMipmap(n.TEXTURE_2D),n.bindTexture(n.TEXTURE_2D,null),s}_createTexture(n,t){const o=this.gl,a=o.createTexture();return o.bindTexture(o.TEXTURE_2D,a),this.hasHdr?o.texImage2D(o.TEXTURE_2D,0,o.RGBA16F,n,t,0,o.RGBA,o.HALF_FLOAT,null):o.texImage2D(o.TEXTURE_2D,0,o.RGBA8,n,t,0,o.RGBA,o.UNSIGNED_BYTE,null),o.texParameteri(o.TEXTURE_2D,o.TEXTURE_MIN_FILTER,o.LINEAR),o.texParameteri(o.TEXTURE_2D,o.TEXTURE_MAG_FILTER,o.LINEAR),o.texParameteri(o.TEXTURE_2D,o.TEXTURE_WRAP_S,o.CLAMP_TO_EDGE),o.texParameteri(o.TEXTURE_2D,o.TEXTURE_WRAP_T,o.CLAMP_TO_EDGE),o.bindTexture(o.TEXTURE_2D,null),a}_createTarget(n,t){const o=this.gl,a=this._createTexture(n,t),s=o.createFramebuffer();if(o.bindFramebuffer(o.FRAMEBUFFER,s),o.framebufferTexture2D(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0,o.TEXTURE_2D,a,0),o.checkFramebufferStatus(o.FRAMEBUFFER)!==o.FRAMEBUFFER_COMPLETE){if(o.deleteFramebuffer(s),o.deleteTexture(a),this.hasHdr)return this.hasHdr=!1,this._createTarget(n,t);throw new Error("Could not create a complete WebGL render target.")}return o.bindFramebuffer(o.FRAMEBUFFER,null),{texture:a,framebuffer:s,width:n,height:t}}_disposeTargets(){if(!this.renderTargets)return;const n=this.gl;for(const t of this.renderTargets.all)n.deleteFramebuffer(t.framebuffer),n.deleteTexture(t.texture);this.renderTargets=null}_createTargets(n,t){const o=this.gl,a=this._createTarget(n,t),s=this._createTarget(n,t),r=this._createTarget(n,t),i=Math.max(1,Math.ceil(n/3)),l=Math.max(1,Math.ceil(t/3)),p=this._createTarget(i,l),f=this._createTarget(i,l);o.bindFramebuffer(o.FRAMEBUFFER,null),this.renderTargets={scene:a,accum:[s,r],bloom:[p,f],bloomWidth:i,bloomHeight:l,all:[a,s,r,p,f]},this.accumLatest=0}resize(){if(this.disposed)return;const n=this.canvas.getBoundingClientRect(),t=Math.max(320,Math.floor(n.width||window.innerWidth)),o=Math.max(240,Math.floor(n.height||window.innerHeight)),a=Math.min(window.devicePixelRatio||1,1.25);let s=Math.max(320,Math.floor(t*a*this.qualityScale)),r=Math.max(240,Math.floor(o*a*this.qualityScale));const i=s*r;if(i>Ao){const l=Math.sqrt(Ao/i);s=Math.floor(s*l),r=Math.floor(r*l)}s===this.width&&r===this.height&&this.renderTargets||(this.width=s,this.height=r,this.canvas.width=s,this.canvas.height=r,this.internalPixelRatio=s/t,this._disposeTargets(),this._createTargets(s,r),this._markDirty(!0))}setScene(n){const t=Hi[n];if(!t||n===this.sceneKey&&this.sceneProgram)return;const o=this.gl;this.sceneProgram&&(o.deleteProgram(this.sceneProgram),this.sceneProgram=null,this.sceneUniform=null);const a=Mn(o,Un,t);this.sceneKey=n,this.sceneProgram=a,this.sceneUniform=Gn(o,a),o.useProgram(a),o.uniform1i(this.sceneUniform("uInscription"),0),this._markDirty(!0)}setQuality(n){!Rn[n]||n===this.qualityKey||(this.qualityKey=n,this.qualityScale=Rn[n].scale,this.width=0,this.height=0,this.resize())}setView(n,t=!0){this.eye=[...n.eye];const o=n.target[0]-n.eye[0],a=n.target[1]-n.eye[1],s=n.target[2]-n.eye[2],r=Math.hypot(o,s);this.yaw=Math.atan2(o,s),this.pitch=Math.atan2(a,Math.max(r,1e-5)),this.fov=n.fov||50,this.isInteriorView=!!n.interior,this.keys.clear(),this.lastTickTime=0,this._markDirty(!0)}setSun(n){this._updateSun(n),this._markDirty(!0)}setExposure(n){this.exposure=Vn(n,.4,2.5),this._markDirty(!1)}_updateSun(n){const t=Vn(n,0,1);this.sunValue=t;const o=.2+Math.sin(Math.PI*t)*.55,a=(t-.5)*1.55,s=Math.cos(o),r=yt([Math.sin(a)*s,Math.sin(o),-Math.cos(a)*s]),i=1-Po(.28,.95,o),l=Po(.15,.78,o),p=p0([1,.67,.38],[1,.95,.86],l),f=2+l*.72,u=gt(p0([.15,.26,.43],[.16,.38,.63],l)),_=gt(p0([.96,.68,.39],[.72,.82,.9],l)),C=gt([.16,.145,.13]);this.sun={direction:r,color:gt(p),strength:f,skyZenith:u,skyHorizon:_,ground:C,ambient:.31+l*.12,lowSun:i},this.isInteriorView=this._isInteriorView(),this._markDirty(!0)}_markDirty(n=!0){this.disposed||(n&&(this.resetAccum=!0,this.sample=0),this.needsRender=!0)}_startLoop(){const n=t=>{this.disposed||(this.raf=requestAnimationFrame(n),!(!this.running||document.hidden)&&(this._advanceMovement(t),(this.needsRender||this.resetAccum||this.sample<Ii)&&(this.needsRender=!1,this._draw(t))))};this.raf=requestAnimationFrame(n)}_advanceMovement(n){const t=Math.min(.05,Math.max(0,(n-(this.lastTickTime||n))*.001));if(this.lastTickTime=n,!this.keys.has("w")&&!this.keys.has("a")&&!this.keys.has("s")&&!this.keys.has("d"))return;let o=0,a=0;this.keys.has("w")&&(o+=1),this.keys.has("s")&&(o-=1),this.keys.has("d")&&(a+=1),this.keys.has("a")&&(a-=1);const s=Math.hypot(o,a);if(s<1e-4)return;o/=s,a/=s;const r=this._isInteriorView(),i=this.keys.has("shift")?2.15:1,l=Ui[this.sceneKey]??9,p=(r?4.8:l)*i*t,f=[Math.sin(this.yaw),0,Math.cos(this.yaw)],u=[-Math.cos(this.yaw),0,Math.sin(this.yaw)];this.eye=[this.eye[0]+(f[0]*o+u[0]*a)*p,this.eye[1]+(f[1]*o+u[1]*a)*p,this.eye[2]+(f[2]*o+u[2]*a)*p],this.eye[1]=Math.max(this.eye[1],.18),this._markDirty(!0)}_cameraBasis(){const n=Math.cos(this.pitch),t=yt([Math.sin(this.yaw)*n,Math.sin(this.pitch),Math.cos(this.yaw)*n]);let o=ko(t,Yi);Math.hypot(o[0],o[1],o[2])<1e-4&&(o=[1,0,0]),o=yt(o);const a=yt(ko(o,t));return{forward:t,right:o,up:a}}_moveAlongView(n){if(Math.abs(n)<1e-4)return;const{forward:t}=this._cameraBasis();this.eye=[this.eye[0]+t[0]*n,this.eye[1]+t[1]*n,this.eye[2]+t[2]*n],this.eye[1]=Math.max(this.eye[1],.18),this._markDirty(!0),this._notifyCameraBreak()}_isInteriorView(){if(this.sceneKey==="parthenon"){const[n,t,o]=this.eye;return Math.abs(n)<6&&o<-18&&o>-40&&t<8}return this.sceneKey==="babel"||this.sceneKey==="pharos"||this.sceneKey==="eiffel"?!1:Mi(this.eye)}_draw(n){var N,k;if(!this.renderTargets||!this.sceneProgram)return;const t=this.gl,o=this.resetAccum;o&&(this.sample=0);const a=this.sample,s=a===0?0:Oo(a+1,2)-.5,r=a===0?0:Oo(a+1,3)-.5,{forward:i,right:l,up:p}=this._cameraBasis(),f=this.width/Math.max(this.height,1),u=Math.min(2.2,Math.max(1,1.35/Math.max(f,.3))),_=Math.tan(this.fov*Math.PI/360)*u,C=this.sun||this._updateSun(this.sunValue)||this.sun;t.disable(t.BLEND),t.disable(t.DEPTH_TEST),t.bindFramebuffer(t.FRAMEBUFFER,this.renderTargets.scene.framebuffer),t.viewport(0,0,this.width,this.height),t.useProgram(this.sceneProgram),t.bindVertexArray(this.vao),t.activeTexture(t.TEXTURE0),t.bindTexture(t.TEXTURE_2D,this.inscriptionTexture),t.uniform1i(this.sceneUniform("uInscription"),0),t.uniform2f(this.sceneUniform("uResolution"),this.width,this.height),t.uniform2f(this.sceneUniform("uJitter"),s,r),t.uniform3fv(this.sceneUniform("uCameraPos"),this.eye),t.uniform3fv(this.sceneUniform("uCameraRight"),l),t.uniform3fv(this.sceneUniform("uCameraUp"),p),t.uniform3fv(this.sceneUniform("uCameraForward"),i),t.uniform1f(this.sceneUniform("uTanHalfFov"),_),t.uniform3fv(this.sceneUniform("uSunDir"),C.direction),t.uniform3fv(this.sceneUniform("uSunColor"),C.color),t.uniform3fv(this.sceneUniform("uSkyZenith"),C.skyZenith),t.uniform3fv(this.sceneUniform("uSkyHorizon"),C.skyHorizon),t.uniform3fv(this.sceneUniform("uGroundColor"),C.ground),t.uniform1f(this.sceneUniform("uSunStrength"),C.strength),t.uniform1f(this.sceneUniform("uAmbientStrength"),C.ambient),t.drawArrays(t.TRIANGLES,0,3);const L=this.renderTargets.accum[this.accumLatest],q=1-this.accumLatest,I=this.renderTargets.accum[q];t.bindFramebuffer(t.FRAMEBUFFER,I.framebuffer),t.viewport(0,0,this.width,this.height),t.useProgram(this.accumulateProgram),t.activeTexture(t.TEXTURE0),t.bindTexture(t.TEXTURE_2D,this.renderTargets.scene.texture),t.activeTexture(t.TEXTURE1),t.bindTexture(t.TEXTURE_2D,L.texture),t.uniform1i(this.accumulateUniform("uScene"),0),t.uniform1i(this.accumulateUniform("uPrevious"),1),t.uniform1f(this.accumulateUniform("uWeight"),o?1:1/(this.sample+1)),t.drawArrays(t.TRIANGLES,0,3),this.accumLatest=q;const F=this.renderTargets.accum[this.accumLatest];t.bindFramebuffer(t.FRAMEBUFFER,this.renderTargets.bloom[0].framebuffer),t.viewport(0,0,this.renderTargets.bloomWidth,this.renderTargets.bloomHeight),t.useProgram(this.brightProgram),t.activeTexture(t.TEXTURE0),t.bindTexture(t.TEXTURE_2D,F.texture),t.uniform1i(this.brightUniform("uSource"),0),t.uniform2f(this.brightUniform("uTexel"),1/this.width,1/this.height),t.uniform1f(this.brightUniform("uThreshold"),2.15),t.drawArrays(t.TRIANGLES,0,3),t.bindFramebuffer(t.FRAMEBUFFER,this.renderTargets.bloom[1].framebuffer),t.viewport(0,0,this.renderTargets.bloomWidth,this.renderTargets.bloomHeight),t.useProgram(this.bloomProgram),t.activeTexture(t.TEXTURE0),t.bindTexture(t.TEXTURE_2D,this.renderTargets.bloom[0].texture),t.uniform1i(this.bloomUniform("uSource"),0),t.uniform2f(this.bloomUniform("uTexel"),1/this.renderTargets.bloomWidth,1/this.renderTargets.bloomHeight),t.uniform2f(this.bloomUniform("uDirection"),1,0),t.drawArrays(t.TRIANGLES,0,3),t.bindFramebuffer(t.FRAMEBUFFER,this.renderTargets.bloom[0].framebuffer),t.viewport(0,0,this.renderTargets.bloomWidth,this.renderTargets.bloomHeight),t.activeTexture(t.TEXTURE0),t.bindTexture(t.TEXTURE_2D,this.renderTargets.bloom[1].texture),t.uniform2f(this.bloomUniform("uDirection"),0,1),t.drawArrays(t.TRIANGLES,0,3),t.bindFramebuffer(t.FRAMEBUFFER,null),t.viewport(0,0,this.width,this.height),t.useProgram(this.postProgram),t.activeTexture(t.TEXTURE0),t.bindTexture(t.TEXTURE_2D,F.texture),t.activeTexture(t.TEXTURE1),t.bindTexture(t.TEXTURE_2D,this.renderTargets.bloom[0].texture),t.uniform1i(this.postUniform("uScene"),0),t.uniform1i(this.postUniform("uBloom"),1),t.uniform2f(this.postUniform("uResolution"),this.width,this.height),t.uniform2f(this.postUniform("uSceneTexel"),1/this.width,1/this.height),t.uniform1f(this.postUniform("uExposure"),this.exposure*(this._isInteriorView()?1.16:.86)),t.uniform1f(this.postUniform("uBloomStrength"),.22),t.uniform1f(this.postUniform("uTime"),n*.001),t.uniform1f(this.postUniform("uInside"),this._isInteriorView()?1:0),t.uniform1f(this.postUniform("uLetterbox"),0),t.drawArrays(t.TRIANGLES,0,3),t.bindVertexArray(null),this.resetAccum=!1,this.sample=o?1:this.sample+1,this.lastFrameTime=n,this.readyNotified||(this.readyNotified=!0,(k=(N=this.options).onReady)==null||k.call(N))}_bindEvents(){this.onPointerDown=this._onPointerDown.bind(this),this.onPointerMove=this._onPointerMove.bind(this),this.onPointerUp=this._onPointerUp.bind(this),this.onWheel=this._onWheel.bind(this),this.onKeyDown=this._onKeyDown.bind(this),this.onKeyUp=this._onKeyUp.bind(this),this.onWindowBlur=()=>this.keys.clear(),this.onContextMenu=n=>n.preventDefault(),this.onVisibility=()=>{document.hidden?this.keys.clear():this._markDirty(!1)},this.onResize=()=>this.resize(),this.canvas.addEventListener("pointerdown",this.onPointerDown),this.canvas.addEventListener("pointermove",this.onPointerMove),this.canvas.addEventListener("pointerup",this.onPointerUp),this.canvas.addEventListener("pointercancel",this.onPointerUp),this.canvas.addEventListener("wheel",this.onWheel,{passive:!1}),this.canvas.addEventListener("contextmenu",this.onContextMenu),document.addEventListener("visibilitychange",this.onVisibility),window.addEventListener("keydown",this.onKeyDown),window.addEventListener("keyup",this.onKeyUp),window.addEventListener("blur",this.onWindowBlur),"ResizeObserver"in window?(this.resizeObserver=new ResizeObserver(()=>this.resize()),this.resizeObserver.observe(this.canvas)):window.addEventListener("resize",this.onResize),this.canvas.style.touchAction="none",this.canvas.style.cursor="grab"}_notifyCameraBreak(){var n,t;(t=(n=this.options).onCameraBreak)==null||t.call(n)}_pointerPair(){return[...this.pointers.values()]}_isTypingTarget(n){if(!(n instanceof HTMLElement))return!1;if(n.isContentEditable)return!0;const t=n.tagName;if(t==="TEXTAREA"||t==="SELECT")return!0;if(t!=="INPUT")return!1;const o=n.type;return!["range","checkbox","radio","button","submit","reset","color","file"].includes(o)}_onKeyDown(n){if(n.metaKey||n.ctrlKey||n.altKey||this._isTypingTarget(n.target))return;const t=n.key.toLowerCase();["w","a","s","d","shift"].includes(t)&&(t!=="shift"&&n.preventDefault(),this.keys.has(t)||(this.keys.add(t),t!=="shift"&&this._notifyCameraBreak()))}_onKeyUp(n){this.keys.delete(n.key.toLowerCase())}_onPointerDown(n){var t,o;if(!(n.button!==0&&n.button!==2)){n.preventDefault();try{this.canvas.setPointerCapture(n.pointerId)}catch{}if(this.pointers.set(n.pointerId,{x:n.clientX,y:n.clientY}),this.pointerMoved=!1,this.pointers.size===2){const[a,s]=this._pointerPair();this.pinchDistance=Math.hypot(a.x-s.x,a.y-s.y),this.dragging=!1,this.activePointer=null,(o=(t=this.options).onCameraBreak)==null||o.call(t);return}this.pointers.size===1&&(this.activePointer=n.pointerId,this.dragging=!0,this.pinchDistance=0,this.lastPointer={x:n.clientX,y:n.clientY},this.canvas.style.cursor="grabbing")}}_onPointerMove(n){if(this.pointers.has(n.pointerId)&&this.pointers.set(n.pointerId,{x:n.clientX,y:n.clientY}),this.pointers.size>=2){const[s,r]=this._pointerPair(),i=Math.hypot(s.x-r.x,s.y-r.y);if(this.pinchDistance>0&&i>1){const l=(i-this.pinchDistance)*.075;this._moveAlongView(l)}this.pinchDistance=i;return}if(!this.dragging||n.pointerId!==this.activePointer)return;const t=n.clientX-this.lastPointer.x,o=n.clientY-this.lastPointer.y;if(this.lastPointer={x:n.clientX,y:n.clientY},t===0&&o===0)return;this.pointerMoved||(this.pointerMoved=!0,this._notifyCameraBreak());const a=.0042;this.yaw-=t*a,this.pitch=Vn(this.pitch-o*a,-1.45,1.45),this._markDirty(!0)}_onPointerUp(n){if(this.pointers.has(n.pointerId)){this.pointers.delete(n.pointerId);try{this.canvas.releasePointerCapture(n.pointerId)}catch{}if(this.pointers.size===1){const[t]=[...this.pointers.keys()],o=this.pointers.get(t);this.activePointer=t,this.dragging=!0,this.lastPointer={x:o.x,y:o.y},this.pinchDistance=0,this.pointerMoved=!1}else this.pointers.size===0&&(this.dragging=!1,this.activePointer=null,this.pinchDistance=0,this.canvas.style.cursor="grab",this._markDirty(!1))}}_onWheel(n){n.preventDefault();const t=n.deltaMode===1?n.deltaY*33:n.deltaMode===2?n.deltaY*400:n.deltaY,o=-Vn(t,-180,180)*.02;this._moveAlongView(o)}dispose(){if(this.disposed)return;this.disposed=!0,cancelAnimationFrame(this.raf),this.resizeObserver?this.resizeObserver.disconnect():window.removeEventListener("resize",this.onResize),this.canvas.removeEventListener("pointerdown",this.onPointerDown),this.canvas.removeEventListener("pointermove",this.onPointerMove),this.canvas.removeEventListener("pointerup",this.onPointerUp),this.canvas.removeEventListener("pointercancel",this.onPointerUp),this.canvas.removeEventListener("wheel",this.onWheel),this.canvas.removeEventListener("contextmenu",this.onContextMenu),document.removeEventListener("visibilitychange",this.onVisibility),window.removeEventListener("keydown",this.onKeyDown),window.removeEventListener("keyup",this.onKeyUp),window.removeEventListener("blur",this.onWindowBlur),this._disposeTargets();const n=this.gl;n.deleteTexture(this.inscriptionTexture),this.sceneProgram&&n.deleteProgram(this.sceneProgram),n.deleteProgram(this.accumulateProgram),n.deleteProgram(this.brightProgram),n.deleteProgram(this.bloomProgram),n.deleteProgram(this.postProgram),n.deleteVertexArray(this.vao)}}const Wi={key:0,class:"landing"},Zi={class:"scene-index","aria-label":"Monuments"},Vi={class:"scene-section-number"},ji={class:"scene-section-main"},Xi={class:"scene-section-meta"},Ki=["onClick"],$i={class:"scene-section-mark","aria-hidden":"true"},Qi={class:"scene-mark-value"},Ji=["aria-label"],el=["aria-hidden","inert"],nl={class:"masthead"},tl={class:"eyebrow"},ol={class:"title-row"},al={class:"title-year"},sl={class:"masthead-meta"},rl={class:"scene-tabs",role:"tablist","aria-label":"Choose a monument"},il={key:0,class:"scene-tab-separator","aria-hidden":"true"},ll=["aria-selected","onClick"],cl={class:"top-tools"},fl={class:"tool-wrap"},dl=["aria-expanded"],pl={key:0,class:"quality-menu"},ul=["onClick"],hl={class:"quality-dots","aria-hidden":"true"},vl={class:"info-topline"},ml={class:"info-intro"},bl={class:"dimension-grid"},xl={key:0},yl={class:"detail-list"},gl={class:"info-footnote"},wl={class:"info-actions"},_l={class:"place-label","aria-live":"polite"},zl={class:"place-kicker"},Cl={class:"place-detail"},Tl={class:"sun-panel"},El={class:"sun-heading"},Sl={class:"sun-value"},Rl=["value"],Al={class:"view-dock","aria-label":"Camera views"},ql=["onClick"],kl={class:"view-number"},Ol={class:"view-name"},Pl={class:"footer"},Dl={key:0,class:"free-view-note"},Ll={key:0,class:"loading-screen"},Bl={class:"loading-mark"},Nl={class:"loading-eyebrow"},Fl={class:"loading-corner loading-corner-left"},Il={key:0,class:"error-screen"},Yl={class:"error-inner"},Hl={__name:"App",setup(e){const n=new URLSearchParams(window.location.search),t=n.get("scene"),o=!!(t&&pn[t]),a=o?t:"pantheon",s=pn[a],r=n.get("view"),i=r&&s.views.some(v=>v.id===r)?r:s.defaultView,l=Number.parseFloat(n.get("sun")??""),p=Number.isFinite(l)?Math.min(1,Math.max(0,l)):.34,f=ge(null),u=As(null),_=ge(!o),C=ge(!1),L=ge(!_.value),q=ge(""),I=ge(a),F=ge(i),N=ge(!1),k=ge(!1),A=ge(!1),H=ge("balanced"),le=ge(p),M=ge(!1),D=ge(!1),G=ge(!0);let Z=null,Q=null,R=null,V=null,ce=0;const se=Se(()=>pn[I.value]),ne=Se(()=>se.value.views),ee=Se(()=>Object.fromEntries(ne.value.map(v=>[v.id,v]))),j=Se(()=>F.value?ee.value[F.value]:null),me=Se(()=>se.value.info),Pn=Se(()=>se.value.loadingEyebrow?se.value.loadingEyebrow:I.value==="parthenon"?"ATHENS · 447 BC":"ROMA · AD CXXVI"),Qe=Se(()=>se.value.loadingLine?se.value.loadingLine:I.value==="parthenon"?"Composing the Doric order":"Composing the coffered vault"),Te=Se(()=>se.value.ariaLabel||`Real-time ray-marched model of the ${se.value.name}`),ut=Se(()=>j.value?j.value.interior?"INTERIOR":"EXTERIOR":"FREE VIEW"),ht=Se(()=>j.value?j.value.detail:"A free camera"),Kt=Se(()=>le.value<.3?"Morning":le.value>.7?"Evening":"Noon"),yn=Se(()=>{var v;return((v=Rn[H.value])==null?void 0:v.label)||"Balanced"}),Dn=typeof window<"u"&&window.matchMedia?window.matchMedia("(prefers-reduced-motion: reduce)").matches:!1;function ln(v,h){const x=new URL(window.location.href);v&&pn[v]?(x.searchParams.set("scene",v),h?x.searchParams.set("view",h):x.searchParams.delete("view")):(x.searchParams.delete("scene"),x.searchParams.delete("view")),window.history.replaceState(null,"",x)}function Je(){window.clearTimeout(Q),G.value=!0,Q=window.setTimeout(()=>{G.value=!1},9e3)}function Y0(){const h=Math.max(0,(Dn?80:650)-(performance.now()-ce));Z=window.setTimeout(()=>{C.value=!0,L.value=!1},h)}function c(){F.value&&(F.value=null,N.value=!0,G.value=!1,ln(I.value,null))}async function d(v,h){if(f.value)try{u.value=new Gi(f.value,{onReady:Y0,onCameraBreak:c}),u.value.setScene(v),u.value.setView(ee.value[h]||ne.value[0],!0),u.value.setSun(le.value),u.value.setQuality(H.value)}catch(x){q.value=x instanceof Error?x.message:String(x),L.value=!1}}async function m(v){const h=pn[v];if(!h)return;const x=h.views.find(P=>P.id===h.defaultView)||h.views[0];if(window.clearTimeout(Z),window.clearTimeout(R),window.clearTimeout(V),D.value=!1,I.value=v,F.value=x.id,N.value=!1,k.value=!1,A.value=!1,M.value=!1,q.value="",C.value=!1,L.value=!0,ce=performance.now(),document.title=`${h.name} — An SDF Study`,ln(v,x.id),Je(),!_.value&&u.value){try{u.value.setScene(v),u.value.setView(x,!0)}catch(P){q.value=P instanceof Error?P.message:String(P),L.value=!1}return}_.value=!1,await x0(),await new Promise(P=>requestAnimationFrame(()=>requestAnimationFrame(P))),await d(v,x.id)}function z(){var v;window.clearTimeout(Z),window.clearTimeout(Q),window.clearTimeout(R),window.clearTimeout(V),(v=u.value)==null||v.dispose(),u.value=null,C.value=!1,L.value=!1,q.value="",D.value=!1,k.value=!1,A.value=!1,M.value=!1,_.value=!0,document.title="SDF Studies — Monuments in Light",ln(null,null)}B0(async()=>{if(ce=performance.now(),_.value){document.title="SDF Studies — Monuments in Light";return}document.title=`${se.value.name} — An SDF Study`,Je(),await x0(),await new Promise(v=>requestAnimationFrame(()=>requestAnimationFrame(v))),await d(I.value,F.value)}),Ot(()=>{var v;window.clearTimeout(Z),window.clearTimeout(Q),window.clearTimeout(R),window.clearTimeout(V),(v=u.value)==null||v.dispose()});function y(v){if(D.value||!u.value||v===I.value||!pn[v])return;const h=pn[v];D.value=!0,k.value=!1,A.value=!1,R=window.setTimeout(()=>{I.value=v,document.title=`${h.name} — An SDF Study`;const x=h.views.find(P=>P.id===h.defaultView)||h.views[0];F.value=x.id;try{u.value.setScene(v),u.value.setView(x,!0)}catch(P){q.value=P instanceof Error?P.message:String(P),D.value=!1;return}ln(v,x.id),Je(),N.value=!1,V=window.setTimeout(()=>{D.value=!1},120)},210)}function w(v){if(D.value||!u.value)return;const h=ee.value[v];if(h){if(F.value===v){D.value=!0,R=window.setTimeout(()=>{u.value.setView(h,!0),D.value=!1},180);return}D.value=!0,k.value=!1,A.value=!1,R=window.setTimeout(()=>{u.value.setView(h,!0),F.value=v,N.value=!1,ln(I.value,v),V=window.setTimeout(()=>{D.value=!1},120)},210)}}function S(v){var x;const h=Number(v.target.value);le.value=h,(x=u.value)==null||x.setSun(h)}function E(v){var h;Rn[v]&&(H.value=v,A.value=!1,(h=u.value)==null||h.setQuality(v))}function T(){k.value=!k.value,A.value=!1}function g(){M.value=!M.value,k.value=!1,A.value=!1}function O(v){const h=v.target;if(h instanceof HTMLElement&&["INPUT","TEXTAREA","SELECT"].includes(h.tagName)){v.key==="Escape"&&(k.value=!1,A.value=!1);return}if(v.key>="1"&&v.key<="8"){const x=ne.value[Number(v.key)-1];x&&w(x.id);return}if(v.key.toLowerCase()==="h"){g();return}if(v.key.toLowerCase()==="i"){T();return}if(v.key==="Escape"&&(k.value=!1,A.value=!1),v.key.toLowerCase()==="q"){const x=Object.keys(Rn),P=x.indexOf(H.value);E(x[(P+1)%x.length])}}return window.addEventListener("keydown",O),Ot(()=>window.removeEventListener("keydown",O)),(v,h)=>_.value?(ae(),re("div",Wi,[h[6]||(h[6]=lo('<div class="landing-grain" aria-hidden="true"></div><header class="landing-hero"><div class="landing-topline"><span class="eyebrow-dot"></span><span>SDF Studies</span><span class="landing-topline-sep">/</span><span>Real-time WebGL2</span></div><h1>Monuments,<br><em>drawn in light.</em></h1><p class="landing-intro"> Five reconstructions built from signed distance fields — no meshes, no textures, only mathematics, light and atmosphere. Choose a monument to step inside. </p><div class="landing-scroll-hint" aria-hidden="true"><span class="landing-scroll-rule"></span><span>Scroll to explore</span></div></header>',2)),b("main",Zi,[(ae(!0),re(de,null,wn(wt(Ro),x=>(ae(),re("article",{key:x.id,class:"scene-section",style:Ht({"--accent":x.accent})},[b("div",Vi,U(x.homeNumber),1),b("div",ji,[b("div",Xi,[b("span",null,U(x.eyebrow[1]),1),h[3]||(h[3]=b("span",{class:"scene-meta-dot","aria-hidden":"true"},null,-1)),b("span",null,U(x.year),1)]),b("h2",null,U(x.name),1),b("p",null,U(x.summary),1),b("button",{class:"scene-enter",type:"button",onClick:P=>m(x.id)},[...h[4]||(h[4]=[b("span",null,"Enter the scene",-1),b("svg",{viewBox:"0 0 18 18","aria-hidden":"true"},[b("path",{d:"M4 14 14 4M6 4h8v8",fill:"none",stroke:"currentColor","stroke-width":"1.3","stroke-linecap":"round","stroke-linejoin":"round"})],-1)])],8,Ki)]),b("div",$i,[h[5]||(h[5]=b("span",{class:"scene-mark-label"},"Height",-1)),b("span",Qi,U(x.scaleLabel),1)])],4))),128))]),h[7]||(h[7]=b("footer",{class:"landing-footer"},[b("span",null,"Pantheon · Parthenon · Babel · Pharos · Eiffel"),b("span",null,"Ray-marched in WebGL2")],-1))])):(ae(),re("div",{key:1,class:ke(["experience",{"is-ready":C.value,"ui-hidden":M.value,"is-wiping":D.value,"is-loading":L.value}])},[b("canvas",{ref_key:"canvas",ref:f,class:"canvas","aria-label":Te.value},null,8,Ji),h[33]||(h[33]=b("div",{class:"cinematic-falloff","aria-hidden":"true"},null,-1)),h[34]||(h[34]=b("div",{class:"grain","aria-hidden":"true"},null,-1)),b("div",{class:"ui","aria-hidden":M.value,inert:M.value?"":null},[b("header",nl,[b("button",{class:"home-link",type:"button",onClick:z},[...h[8]||(h[8]=[b("span",{"aria-hidden":"true"},"←",-1),b("span",null,"All scenes",-1)])]),b("div",tl,[h[9]||(h[9]=b("span",{class:"eyebrow-dot"},null,-1)),b("span",null,U(se.value.eyebrow[0]),1),h[10]||(h[10]=b("span",{class:"eyebrow-slash"},"/",-1)),b("span",null,U(se.value.eyebrow[1]),1)]),b("div",ol,[b("h1",null,U(se.value.name),1),b("span",al,U(se.value.year),1)]),b("div",sl,[h[11]||(h[11]=b("span",{class:"rule"},null,-1)),b("p",null,U(se.value.subtitle),1)]),b("div",rl,[(ae(!0),re(de,null,wn(wt(Ro),(x,P)=>(ae(),re(de,{key:x.id},[P>0?(ae(),re("span",il,"/")):dn("",!0),b("button",{class:ke(["scene-tab",{active:I.value===x.id}]),type:"button",role:"tab","aria-selected":I.value===x.id,onClick:X=>y(x.id)},U(x.tab||x.name),11,ll)],64))),128))])]),b("div",cl,[h[16]||(h[16]=b("div",{class:"render-badge"},[b("span",{class:"pulse-dot"}),b("span",null,"WebGL2"),b("span",{class:"badge-divider"}),b("span",null,"SDF")],-1)),b("div",fl,[b("button",{class:"tool-button quality-button",type:"button","aria-expanded":A.value,"aria-label":"Choose render quality",onClick:h[0]||(h[0]=x=>{A.value=!A.value,k.value=!1})},[h[13]||(h[13]=b("span",{class:"tool-caption"},"Render",-1)),b("span",null,U(yn.value),1),(ae(),re("svg",{class:ke(["chevron",{open:A.value}]),viewBox:"0 0 12 8","aria-hidden":"true"},[...h[12]||(h[12]=[b("path",{d:"M1 1.5 6 6l5-4.5",fill:"none",stroke:"currentColor","stroke-width":"1.4","stroke-linecap":"round","stroke-linejoin":"round"},null,-1)])],2))],8,dl),ve(l0,{name:"small-fade"},{default:_t(()=>[A.value?(ae(),re("div",pl,[(ae(!0),re(de,null,wn(wt(Rn),(x,P)=>(ae(),re("button",{key:P,type:"button",class:ke(["quality-option",{active:H.value===P}]),onClick:X=>E(P)},[b("span",null,U(x.label),1),b("span",hl,[(ae(!0),re(de,null,wn(P==="speed"?1:P==="balanced"?2:3,X=>(ae(),re("i",{key:X}))),128))])],10,ul))),128)),h[14]||(h[14]=b("p",{class:"quality-note"},"Progressive samples refine when still.",-1))])):dn("",!0)]),_:1})]),b("button",{class:ke(["tool-button icon-button",{active:k.value}]),type:"button","aria-label":"About the model and its dimensions",onClick:T},[...h[15]||(h[15]=[b("svg",{viewBox:"0 0 20 20","aria-hidden":"true"},[b("circle",{cx:"10",cy:"10",r:"7.2",fill:"none",stroke:"currentColor","stroke-width":"1.3"}),b("circle",{cx:"10",cy:"6.4",r:"0.9",fill:"currentColor"}),b("path",{d:"M10 9.1v5",fill:"none",stroke:"currentColor","stroke-width":"1.4","stroke-linecap":"round"})],-1)])],2)]),b("aside",{class:ke(["info-drawer",{open:k.value}]),"aria-label":"Model information"},[b("div",vl,[h[18]||(h[18]=b("span",null,"Measured model",-1)),b("button",{class:"close-button",type:"button","aria-label":"Close information",onClick:h[1]||(h[1]=x=>k.value=!1)},[...h[17]||(h[17]=[b("svg",{viewBox:"0 0 16 16","aria-hidden":"true"},[b("path",{d:"M2.5 2.5l11 11M13.5 2.5l-11 11",fill:"none",stroke:"currentColor","stroke-width":"1.2"})],-1)])])]),b("h2",null,[fn(U(me.value.heading[0]),1),h[19]||(h[19]=b("br",null,null,-1)),fn(U(me.value.heading[1]),1)]),b("p",ml,U(me.value.intro),1),b("div",bl,[(ae(!0),re(de,null,wn(me.value.dimensions,x=>(ae(),re("div",{class:"dimension",key:x.label},[b("span",null,U(x.label),1),b("strong",null,[fn(U(x.value)+" ",1),x.unit?(ae(),re("em",xl,U(x.unit),1)):dn("",!0)])]))),128))]),b("ul",yl,[(ae(!0),re(de,null,wn(me.value.facts,x=>(ae(),re("li",{key:x[0]},[b("span",null,U(x[0]),1),b("span",null,U(x[1]),1)]))),128))]),b("p",gl,U(me.value.footnote),1),b("div",wl,[b("button",{type:"button",class:"text-link",onClick:h[2]||(h[2]=x=>{k.value=!1,w(me.value.actionView)})},[fn(U(me.value.actionLabel)+" ",1),h[20]||(h[20]=b("span",{"aria-hidden":"true"},"↗",-1))])])],2),b("div",_l,[b("span",zl,U(ut.value),1),b("span",Cl,U(ht.value),1)]),b("div",Tl,[b("div",El,[h[21]||(h[21]=lo('<span class="sun-icon" aria-hidden="true"><svg viewBox="0 0 20 20"><circle cx="10" cy="10" r="3.1" fill="none" stroke="currentColor" stroke-width="1.2"></circle><path d="M10 1v2.2M10 16.8V19M1 10h2.2M16.8 10H19M3.6 3.6l1.6 1.6M14.8 14.8l1.6 1.6M16.4 3.6l-1.6 1.6M5.2 14.8l-1.6 1.6" fill="none" stroke="currentColor" stroke-width="1.1" stroke-linecap="round"></path></svg></span><span class="sun-label">Sunlight</span>',2)),b("span",Sl,U(Kt.value),1)]),b("input",{class:"sun-range",type:"range",min:"0",max:"1",step:"0.001",value:le.value,"aria-label":"Sunlight angle",onInput:S},null,40,Rl),h[22]||(h[22]=b("div",{class:"sun-scale","aria-hidden":"true"},[b("span",null,"MORNING"),b("span",null,"NOON"),b("span",null,"EVENING")],-1))]),b("nav",Al,[(ae(!0),re(de,null,wn(ne.value,x=>(ae(),re("button",{key:x.id,type:"button",class:ke(["view-button",{active:F.value===x.id}]),onClick:P=>w(x.id)},[b("span",kl,U(x.number),1),b("span",Ol,U(x.name),1),h[23]||(h[23]=b("span",{class:"view-active-line"},null,-1))],10,ql))),128))]),b("footer",Pl,[b("div",{class:ke(["interaction-hint",{"soft-hide":!G.value||k.value}])},[...h[24]||(h[24]=[b("span",{class:"mouse-glyph","aria-hidden":"true"},[b("span")],-1),b("span",null,"WASD to walk  ·  Drag to look  ·  Scroll or pinch to move",-1)])],2),b("button",{class:"hide-ui-button",type:"button",onClick:g},[...h[25]||(h[25]=[fn(" Hide interface ",-1),b("kbd",null,"H",-1)])])]),N.value?(ae(),re("div",Dl,[...h[26]||(h[26]=[b("span",null,null,-1),fn(" Free camera ",-1)])])):dn("",!0)],8,el),M.value?(ae(),re("button",{key:0,class:"ui-restore",type:"button",onClick:g},[...h[27]||(h[27]=[fn(" Show interface ",-1),b("kbd",null,"H",-1)])])):dn("",!0),ve(l0,{name:"veil-fade"},{default:_t(()=>[L.value&&!q.value?(ae(),re("div",Ll,[b("div",Bl,[b("span",Nl,U(Pn.value),1),b("h1",null,U(se.value.name),1),h[28]||(h[28]=b("div",{class:"loading-rule"},[b("span")],-1)),b("p",null,U(Qe.value),1)]),b("div",Fl,"SDF / "+U(se.value.scaleLabel),1),h[29]||(h[29]=b("div",{class:"loading-corner loading-corner-right"},"WEBGL2",-1))])):dn("",!0)]),_:1}),b("div",{class:ke(["wipe",{active:D.value}]),"aria-hidden":"true"},null,2),ve(l0,{name:"error-fade"},{default:_t(()=>[q.value?(ae(),re("div",Il,[b("div",Yl,[h[30]||(h[30]=b("span",{class:"loading-eyebrow"},"UNABLE TO RENDER",-1)),h[31]||(h[31]=b("h1",null,"The light did not enter.",-1)),h[32]||(h[32]=b("p",null,"This model needs WebGL2 and hardware acceleration. Try a current Chrome, Edge, Firefox or Safari build with acceleration enabled.",-1)),b("pre",null,U(q.value),1)])])):dn("",!0)]),_:1})],2))}};zi(Hl).mount("#app");
