var Nm=Object.defineProperty;var km=(t,e,n)=>e in t?Nm(t,e,{enumerable:!0,configurable:!0,writable:!0,value:n}):t[e]=n;var Y=(t,e,n)=>km(t,typeof e!="symbol"?e+"":e,n);(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const r of document.querySelectorAll('link[rel="modulepreload"]'))i(r);new MutationObserver(r=>{for(const s of r)if(s.type==="childList")for(const o of s.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&i(o)}).observe(document,{childList:!0,subtree:!0});function n(r){const s={};return r.integrity&&(s.integrity=r.integrity),r.referrerPolicy&&(s.referrerPolicy=r.referrerPolicy),r.crossOrigin==="use-credentials"?s.credentials="include":r.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function i(r){if(r.ep)return;r.ep=!0;const s=n(r);fetch(r.href,s)}})();/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const uf="170",Om=0,au=1,Fm=2,Mh=1,Bm=2,oi=3,Vi=0,sn=1,Nn=2,Bi=0,Xr=1,cu=2,lu=3,fu=4,zm=5,rr=100,Hm=101,Gm=102,Vm=103,Wm=104,Xm=200,$m=201,qm=202,Ym=203,Qc=204,el=205,jm=206,Km=207,Zm=208,Jm=209,Qm=210,e0=211,t0=212,n0=213,i0=214,tl=0,nl=1,il=2,ts=3,rl=4,sl=5,ol=6,al=7,Sh=0,r0=1,s0=2,zi=0,o0=1,a0=2,c0=3,l0=4,f0=5,u0=6,d0=7,wh=300,ns=301,is=302,cl=303,ll=304,Na=306,pa=1e3,or=1001,fl=1002,_n=1003,h0=1004,vo=1005,Xn=1006,Za=1007,ar=1008,pi=1009,Eh=1010,Th=1011,Ks=1012,df=1013,dr=1014,$n=1015,oo=1016,hf=1017,pf=1018,rs=1020,Ah=35902,Rh=1021,Ch=1022,On=1023,Ph=1024,Ih=1025,$r=1026,ss=1027,mf=1028,_f=1029,Lh=1030,gf=1031,vf=1033,Qo=33776,ea=33777,ta=33778,na=33779,ul=35840,dl=35841,hl=35842,pl=35843,ml=36196,_l=37492,gl=37496,vl=37808,xl=37809,bl=37810,yl=37811,Ml=37812,Sl=37813,wl=37814,El=37815,Tl=37816,Al=37817,Rl=37818,Cl=37819,Pl=37820,Il=37821,ia=36492,Ll=36494,Dl=36495,Dh=36283,Ul=36284,Nl=36285,kl=36286,p0=3200,m0=3201,_0=0,g0=1,Ui="",Yt="srgb",fs="srgb-linear",ka="linear",ut="srgb",xr=7680,uu=519,v0=512,x0=513,b0=514,Uh=515,y0=516,M0=517,S0=518,w0=519,du=35044,hu="300 es",fi=2e3,ma=2001;class us{addEventListener(e,n){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(n)===-1&&i[e].push(n)}hasEventListener(e,n){if(this._listeners===void 0)return!1;const i=this._listeners;return i[e]!==void 0&&i[e].indexOf(n)!==-1}removeEventListener(e,n){if(this._listeners===void 0)return;const r=this._listeners[e];if(r!==void 0){const s=r.indexOf(n);s!==-1&&r.splice(s,1)}}dispatchEvent(e){if(this._listeners===void 0)return;const i=this._listeners[e.type];if(i!==void 0){e.target=this;const r=i.slice(0);for(let s=0,o=r.length;s<o;s++)r[s].call(this,e);e.target=null}}}const Vt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let pu=1234567;const Vs=Math.PI/180,Zs=180/Math.PI;function ds(){const t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Vt[t&255]+Vt[t>>8&255]+Vt[t>>16&255]+Vt[t>>24&255]+"-"+Vt[e&255]+Vt[e>>8&255]+"-"+Vt[e>>16&15|64]+Vt[e>>24&255]+"-"+Vt[n&63|128]+Vt[n>>8&255]+"-"+Vt[n>>16&255]+Vt[n>>24&255]+Vt[i&255]+Vt[i>>8&255]+Vt[i>>16&255]+Vt[i>>24&255]).toLowerCase()}function tn(t,e,n){return Math.max(e,Math.min(n,t))}function xf(t,e){return(t%e+e)%e}function E0(t,e,n,i,r){return i+(t-e)*(r-i)/(n-e)}function T0(t,e,n){return t!==e?(n-t)/(e-t):0}function Ws(t,e,n){return(1-n)*t+n*e}function A0(t,e,n,i){return Ws(t,e,1-Math.exp(-n*i))}function R0(t,e=1){return e-Math.abs(xf(t,e*2)-e)}function C0(t,e,n){return t<=e?0:t>=n?1:(t=(t-e)/(n-e),t*t*(3-2*t))}function P0(t,e,n){return t<=e?0:t>=n?1:(t=(t-e)/(n-e),t*t*t*(t*(t*6-15)+10))}function I0(t,e){return t+Math.floor(Math.random()*(e-t+1))}function L0(t,e){return t+Math.random()*(e-t)}function D0(t){return t*(.5-Math.random())}function U0(t){t!==void 0&&(pu=t);let e=pu+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function N0(t){return t*Vs}function k0(t){return t*Zs}function O0(t){return(t&t-1)===0&&t!==0}function F0(t){return Math.pow(2,Math.ceil(Math.log(t)/Math.LN2))}function B0(t){return Math.pow(2,Math.floor(Math.log(t)/Math.LN2))}function z0(t,e,n,i,r){const s=Math.cos,o=Math.sin,a=s(n/2),c=o(n/2),l=s((e+i)/2),f=o((e+i)/2),u=s((e-i)/2),_=o((e-i)/2),d=s((i-e)/2),v=o((i-e)/2);switch(r){case"XYX":t.set(a*f,c*u,c*_,a*l);break;case"YZY":t.set(c*_,a*f,c*u,a*l);break;case"ZXZ":t.set(c*u,c*_,a*f,a*l);break;case"XZX":t.set(a*f,c*v,c*d,a*l);break;case"YXY":t.set(c*d,a*f,c*v,a*l);break;case"ZYZ":t.set(c*v,c*d,a*f,a*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+r)}}function kr(t,e){switch(e.constructor){case Float32Array:return t;case Uint32Array:return t/4294967295;case Uint16Array:return t/65535;case Uint8Array:return t/255;case Int32Array:return Math.max(t/2147483647,-1);case Int16Array:return Math.max(t/32767,-1);case Int8Array:return Math.max(t/127,-1);default:throw new Error("Invalid component type.")}}function Jt(t,e){switch(e.constructor){case Float32Array:return t;case Uint32Array:return Math.round(t*4294967295);case Uint16Array:return Math.round(t*65535);case Uint8Array:return Math.round(t*255);case Int32Array:return Math.round(t*2147483647);case Int16Array:return Math.round(t*32767);case Int8Array:return Math.round(t*127);default:throw new Error("Invalid component type.")}}const mu={DEG2RAD:Vs,RAD2DEG:Zs,generateUUID:ds,clamp:tn,euclideanModulo:xf,mapLinear:E0,inverseLerp:T0,lerp:Ws,damp:A0,pingpong:R0,smoothstep:C0,smootherstep:P0,randInt:I0,randFloat:L0,randFloatSpread:D0,seededRandom:U0,degToRad:N0,radToDeg:k0,isPowerOfTwo:O0,ceilPowerOfTwo:F0,floorPowerOfTwo:B0,setQuaternionFromProperEuler:z0,normalize:Jt,denormalize:kr};class pt{constructor(e=0,n=0){pt.prototype.isVector2=!0,this.x=e,this.y=n}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,n){return this.x=e,this.y=n,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,n){switch(e){case 0:this.x=n;break;case 1:this.y=n;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,n){return this.x=e.x+n.x,this.y=e.y+n.y,this}addScaledVector(e,n){return this.x+=e.x*n,this.y+=e.y*n,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,n){return this.x=e.x-n.x,this.y=e.y-n.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const n=this.x,i=this.y,r=e.elements;return this.x=r[0]*n+r[3]*i+r[6],this.y=r[1]*n+r[4]*i+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,n){return this.x=Math.max(e.x,Math.min(n.x,this.x)),this.y=Math.max(e.y,Math.min(n.y,this.y)),this}clampScalar(e,n){return this.x=Math.max(e,Math.min(n,this.x)),this.y=Math.max(e,Math.min(n,this.y)),this}clampLength(e,n){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(n,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const n=Math.sqrt(this.lengthSq()*e.lengthSq());if(n===0)return Math.PI/2;const i=this.dot(e)/n;return Math.acos(tn(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const n=this.x-e.x,i=this.y-e.y;return n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,n){return this.x+=(e.x-this.x)*n,this.y+=(e.y-this.y)*n,this}lerpVectors(e,n,i){return this.x=e.x+(n.x-e.x)*i,this.y=e.y+(n.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,n=0){return this.x=e[n],this.y=e[n+1],this}toArray(e=[],n=0){return e[n]=this.x,e[n+1]=this.y,e}fromBufferAttribute(e,n){return this.x=e.getX(n),this.y=e.getY(n),this}rotateAround(e,n){const i=Math.cos(n),r=Math.sin(n),s=this.x-e.x,o=this.y-e.y;return this.x=s*i-o*r+e.x,this.y=s*r+o*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class je{constructor(e,n,i,r,s,o,a,c,l){je.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,n,i,r,s,o,a,c,l)}set(e,n,i,r,s,o,a,c,l){const f=this.elements;return f[0]=e,f[1]=r,f[2]=a,f[3]=n,f[4]=s,f[5]=c,f[6]=i,f[7]=o,f[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const n=this.elements,i=e.elements;return n[0]=i[0],n[1]=i[1],n[2]=i[2],n[3]=i[3],n[4]=i[4],n[5]=i[5],n[6]=i[6],n[7]=i[7],n[8]=i[8],this}extractBasis(e,n,i){return e.setFromMatrix3Column(this,0),n.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const n=e.elements;return this.set(n[0],n[4],n[8],n[1],n[5],n[9],n[2],n[6],n[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,n){const i=e.elements,r=n.elements,s=this.elements,o=i[0],a=i[3],c=i[6],l=i[1],f=i[4],u=i[7],_=i[2],d=i[5],v=i[8],b=r[0],h=r[3],p=r[6],A=r[1],R=r[4],m=r[7],w=r[2],y=r[5],E=r[8];return s[0]=o*b+a*A+c*w,s[3]=o*h+a*R+c*y,s[6]=o*p+a*m+c*E,s[1]=l*b+f*A+u*w,s[4]=l*h+f*R+u*y,s[7]=l*p+f*m+u*E,s[2]=_*b+d*A+v*w,s[5]=_*h+d*R+v*y,s[8]=_*p+d*m+v*E,this}multiplyScalar(e){const n=this.elements;return n[0]*=e,n[3]*=e,n[6]*=e,n[1]*=e,n[4]*=e,n[7]*=e,n[2]*=e,n[5]*=e,n[8]*=e,this}determinant(){const e=this.elements,n=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],c=e[6],l=e[7],f=e[8];return n*o*f-n*a*l-i*s*f+i*a*c+r*s*l-r*o*c}invert(){const e=this.elements,n=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],c=e[6],l=e[7],f=e[8],u=f*o-a*l,_=a*c-f*s,d=l*s-o*c,v=n*u+i*_+r*d;if(v===0)return this.set(0,0,0,0,0,0,0,0,0);const b=1/v;return e[0]=u*b,e[1]=(r*l-f*i)*b,e[2]=(a*i-r*o)*b,e[3]=_*b,e[4]=(f*n-r*c)*b,e[5]=(r*s-a*n)*b,e[6]=d*b,e[7]=(i*c-l*n)*b,e[8]=(o*n-i*s)*b,this}transpose(){let e;const n=this.elements;return e=n[1],n[1]=n[3],n[3]=e,e=n[2],n[2]=n[6],n[6]=e,e=n[5],n[5]=n[7],n[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const n=this.elements;return e[0]=n[0],e[1]=n[3],e[2]=n[6],e[3]=n[1],e[4]=n[4],e[5]=n[7],e[6]=n[2],e[7]=n[5],e[8]=n[8],this}setUvTransform(e,n,i,r,s,o,a){const c=Math.cos(s),l=Math.sin(s);return this.set(i*c,i*l,-i*(c*o+l*a)+o+e,-r*l,r*c,-r*(-l*o+c*a)+a+n,0,0,1),this}scale(e,n){return this.premultiply(Ja.makeScale(e,n)),this}rotate(e){return this.premultiply(Ja.makeRotation(-e)),this}translate(e,n){return this.premultiply(Ja.makeTranslation(e,n)),this}makeTranslation(e,n){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,n,0,0,1),this}makeRotation(e){const n=Math.cos(e),i=Math.sin(e);return this.set(n,-i,0,i,n,0,0,0,1),this}makeScale(e,n){return this.set(e,0,0,0,n,0,0,0,1),this}equals(e){const n=this.elements,i=e.elements;for(let r=0;r<9;r++)if(n[r]!==i[r])return!1;return!0}fromArray(e,n=0){for(let i=0;i<9;i++)this.elements[i]=e[i+n];return this}toArray(e=[],n=0){const i=this.elements;return e[n]=i[0],e[n+1]=i[1],e[n+2]=i[2],e[n+3]=i[3],e[n+4]=i[4],e[n+5]=i[5],e[n+6]=i[6],e[n+7]=i[7],e[n+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const Ja=new je;function Nh(t){for(let e=t.length-1;e>=0;--e)if(t[e]>=65535)return!0;return!1}function _a(t){return document.createElementNS("http://www.w3.org/1999/xhtml",t)}function H0(){const t=_a("canvas");return t.style.display="block",t}const _u={};function ks(t){t in _u||(_u[t]=!0,console.warn(t))}function G0(t,e,n){return new Promise(function(i,r){function s(){switch(t.clientWaitSync(e,t.SYNC_FLUSH_COMMANDS_BIT,0)){case t.WAIT_FAILED:r();break;case t.TIMEOUT_EXPIRED:setTimeout(s,n);break;default:i()}}setTimeout(s,n)})}function V0(t){const e=t.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function W0(t){const e=t.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}const nt={enabled:!0,workingColorSpace:fs,spaces:{},convert:function(t,e,n){return this.enabled===!1||e===n||!e||!n||(this.spaces[e].transfer===ut&&(t.r=hi(t.r),t.g=hi(t.g),t.b=hi(t.b)),this.spaces[e].primaries!==this.spaces[n].primaries&&(t.applyMatrix3(this.spaces[e].toXYZ),t.applyMatrix3(this.spaces[n].fromXYZ)),this.spaces[n].transfer===ut&&(t.r=qr(t.r),t.g=qr(t.g),t.b=qr(t.b))),t},fromWorkingColorSpace:function(t,e){return this.convert(t,this.workingColorSpace,e)},toWorkingColorSpace:function(t,e){return this.convert(t,e,this.workingColorSpace)},getPrimaries:function(t){return this.spaces[t].primaries},getTransfer:function(t){return t===Ui?ka:this.spaces[t].transfer},getLuminanceCoefficients:function(t,e=this.workingColorSpace){return t.fromArray(this.spaces[e].luminanceCoefficients)},define:function(t){Object.assign(this.spaces,t)},_getMatrix:function(t,e,n){return t.copy(this.spaces[e].toXYZ).multiply(this.spaces[n].fromXYZ)},_getDrawingBufferColorSpace:function(t){return this.spaces[t].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(t=this.workingColorSpace){return this.spaces[t].workingColorSpaceConfig.unpackColorSpace}};function hi(t){return t<.04045?t*.0773993808:Math.pow(t*.9478672986+.0521327014,2.4)}function qr(t){return t<.0031308?t*12.92:1.055*Math.pow(t,.41666)-.055}const gu=[.64,.33,.3,.6,.15,.06],vu=[.2126,.7152,.0722],xu=[.3127,.329],bu=new je().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),yu=new je().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);nt.define({[fs]:{primaries:gu,whitePoint:xu,transfer:ka,toXYZ:bu,fromXYZ:yu,luminanceCoefficients:vu,workingColorSpaceConfig:{unpackColorSpace:Yt},outputColorSpaceConfig:{drawingBufferColorSpace:Yt}},[Yt]:{primaries:gu,whitePoint:xu,transfer:ut,toXYZ:bu,fromXYZ:yu,luminanceCoefficients:vu,outputColorSpaceConfig:{drawingBufferColorSpace:Yt}}});let br;class X0{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{br===void 0&&(br=_a("canvas")),br.width=e.width,br.height=e.height;const i=br.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),n=br}return n.width>2048||n.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),n.toDataURL("image/jpeg",.6)):n.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const n=_a("canvas");n.width=e.width,n.height=e.height;const i=n.getContext("2d");i.drawImage(e,0,0,e.width,e.height);const r=i.getImageData(0,0,e.width,e.height),s=r.data;for(let o=0;o<s.length;o++)s[o]=hi(s[o]/255)*255;return i.putImageData(r,0,0),n}else if(e.data){const n=e.data.slice(0);for(let i=0;i<n.length;i++)n instanceof Uint8Array||n instanceof Uint8ClampedArray?n[i]=Math.floor(hi(n[i]/255)*255):n[i]=hi(n[i]);return{data:n,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let $0=0;class kh{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:$0++}),this.uuid=ds(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const n=e===void 0||typeof e=="string";if(!n&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let o=0,a=r.length;o<a;o++)r[o].isDataTexture?s.push(Qa(r[o].image)):s.push(Qa(r[o]))}else s=Qa(r);i.url=s}return n||(e.images[this.uuid]=i),i}}function Qa(t){return typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap?X0.getDataURL(t):t.data?{data:Array.from(t.data),width:t.width,height:t.height,type:t.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let q0=0;class Zt extends us{constructor(e=Zt.DEFAULT_IMAGE,n=Zt.DEFAULT_MAPPING,i=or,r=or,s=Xn,o=ar,a=On,c=pi,l=Zt.DEFAULT_ANISOTROPY,f=Ui){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:q0++}),this.uuid=ds(),this.name="",this.source=new kh(e),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=i,this.wrapT=r,this.magFilter=s,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new pt(0,0),this.repeat=new pt(1,1),this.center=new pt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new je,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=f,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){const n=e===void 0||typeof e=="string";if(!n&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),n||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==wh)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case pa:e.x=e.x-Math.floor(e.x);break;case or:e.x=e.x<0?0:1;break;case fl:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case pa:e.y=e.y-Math.floor(e.y);break;case or:e.y=e.y<0?0:1;break;case fl:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Zt.DEFAULT_IMAGE=null;Zt.DEFAULT_MAPPING=wh;Zt.DEFAULT_ANISOTROPY=1;class wt{constructor(e=0,n=0,i=0,r=1){wt.prototype.isVector4=!0,this.x=e,this.y=n,this.z=i,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,n,i,r){return this.x=e,this.y=n,this.z=i,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,n){switch(e){case 0:this.x=n;break;case 1:this.y=n;break;case 2:this.z=n;break;case 3:this.w=n;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,n){return this.x=e.x+n.x,this.y=e.y+n.y,this.z=e.z+n.z,this.w=e.w+n.w,this}addScaledVector(e,n){return this.x+=e.x*n,this.y+=e.y*n,this.z+=e.z*n,this.w+=e.w*n,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,n){return this.x=e.x-n.x,this.y=e.y-n.y,this.z=e.z-n.z,this.w=e.w-n.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const n=this.x,i=this.y,r=this.z,s=this.w,o=e.elements;return this.x=o[0]*n+o[4]*i+o[8]*r+o[12]*s,this.y=o[1]*n+o[5]*i+o[9]*r+o[13]*s,this.z=o[2]*n+o[6]*i+o[10]*r+o[14]*s,this.w=o[3]*n+o[7]*i+o[11]*r+o[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const n=Math.sqrt(1-e.w*e.w);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let n,i,r,s;const c=e.elements,l=c[0],f=c[4],u=c[8],_=c[1],d=c[5],v=c[9],b=c[2],h=c[6],p=c[10];if(Math.abs(f-_)<.01&&Math.abs(u-b)<.01&&Math.abs(v-h)<.01){if(Math.abs(f+_)<.1&&Math.abs(u+b)<.1&&Math.abs(v+h)<.1&&Math.abs(l+d+p-3)<.1)return this.set(1,0,0,0),this;n=Math.PI;const R=(l+1)/2,m=(d+1)/2,w=(p+1)/2,y=(f+_)/4,E=(u+b)/4,M=(v+h)/4;return R>m&&R>w?R<.01?(i=0,r=.707106781,s=.707106781):(i=Math.sqrt(R),r=y/i,s=E/i):m>w?m<.01?(i=.707106781,r=0,s=.707106781):(r=Math.sqrt(m),i=y/r,s=M/r):w<.01?(i=.707106781,r=.707106781,s=0):(s=Math.sqrt(w),i=E/s,r=M/s),this.set(i,r,s,n),this}let A=Math.sqrt((h-v)*(h-v)+(u-b)*(u-b)+(_-f)*(_-f));return Math.abs(A)<.001&&(A=1),this.x=(h-v)/A,this.y=(u-b)/A,this.z=(_-f)/A,this.w=Math.acos((l+d+p-1)/2),this}setFromMatrixPosition(e){const n=e.elements;return this.x=n[12],this.y=n[13],this.z=n[14],this.w=n[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,n){return this.x=Math.max(e.x,Math.min(n.x,this.x)),this.y=Math.max(e.y,Math.min(n.y,this.y)),this.z=Math.max(e.z,Math.min(n.z,this.z)),this.w=Math.max(e.w,Math.min(n.w,this.w)),this}clampScalar(e,n){return this.x=Math.max(e,Math.min(n,this.x)),this.y=Math.max(e,Math.min(n,this.y)),this.z=Math.max(e,Math.min(n,this.z)),this.w=Math.max(e,Math.min(n,this.w)),this}clampLength(e,n){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(n,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,n){return this.x+=(e.x-this.x)*n,this.y+=(e.y-this.y)*n,this.z+=(e.z-this.z)*n,this.w+=(e.w-this.w)*n,this}lerpVectors(e,n,i){return this.x=e.x+(n.x-e.x)*i,this.y=e.y+(n.y-e.y)*i,this.z=e.z+(n.z-e.z)*i,this.w=e.w+(n.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,n=0){return this.x=e[n],this.y=e[n+1],this.z=e[n+2],this.w=e[n+3],this}toArray(e=[],n=0){return e[n]=this.x,e[n+1]=this.y,e[n+2]=this.z,e[n+3]=this.w,e}fromBufferAttribute(e,n){return this.x=e.getX(n),this.y=e.getY(n),this.z=e.getZ(n),this.w=e.getW(n),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Y0 extends us{constructor(e=1,n=1,i={}){super(),this.isRenderTarget=!0,this.width=e,this.height=n,this.depth=1,this.scissor=new wt(0,0,e,n),this.scissorTest=!1,this.viewport=new wt(0,0,e,n);const r={width:e,height:n,depth:1};i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Xn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},i);const s=new Zt(r,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace);s.flipY=!1,s.generateMipmaps=i.generateMipmaps,s.internalFormat=i.internalFormat,this.textures=[];const o=i.count;for(let a=0;a<o;a++)this.textures[a]=s.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.depthTexture=i.depthTexture,this.samples=i.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,n,i=1){if(this.width!==e||this.height!==n||this.depth!==i){this.width=e,this.height=n,this.depth=i;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=e,this.textures[r].image.height=n,this.textures[r].image.depth=i;this.dispose()}this.viewport.set(0,0,e,n),this.scissor.set(0,0,e,n)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let i=0,r=e.textures.length;i<r;i++)this.textures[i]=e.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0;const n=Object.assign({},e.texture.image);return this.texture.source=new kh(n),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class hr extends Y0{constructor(e=1,n=1,i={}){super(e,n,i),this.isWebGLRenderTarget=!0}}class Oh extends Zt{constructor(e=null,n=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:n,height:i,depth:r},this.magFilter=_n,this.minFilter=_n,this.wrapR=or,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class j0 extends Zt{constructor(e=null,n=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:n,height:i,depth:r},this.magFilter=_n,this.minFilter=_n,this.wrapR=or,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class ao{constructor(e=0,n=0,i=0,r=1){this.isQuaternion=!0,this._x=e,this._y=n,this._z=i,this._w=r}static slerpFlat(e,n,i,r,s,o,a){let c=i[r+0],l=i[r+1],f=i[r+2],u=i[r+3];const _=s[o+0],d=s[o+1],v=s[o+2],b=s[o+3];if(a===0){e[n+0]=c,e[n+1]=l,e[n+2]=f,e[n+3]=u;return}if(a===1){e[n+0]=_,e[n+1]=d,e[n+2]=v,e[n+3]=b;return}if(u!==b||c!==_||l!==d||f!==v){let h=1-a;const p=c*_+l*d+f*v+u*b,A=p>=0?1:-1,R=1-p*p;if(R>Number.EPSILON){const w=Math.sqrt(R),y=Math.atan2(w,p*A);h=Math.sin(h*y)/w,a=Math.sin(a*y)/w}const m=a*A;if(c=c*h+_*m,l=l*h+d*m,f=f*h+v*m,u=u*h+b*m,h===1-a){const w=1/Math.sqrt(c*c+l*l+f*f+u*u);c*=w,l*=w,f*=w,u*=w}}e[n]=c,e[n+1]=l,e[n+2]=f,e[n+3]=u}static multiplyQuaternionsFlat(e,n,i,r,s,o){const a=i[r],c=i[r+1],l=i[r+2],f=i[r+3],u=s[o],_=s[o+1],d=s[o+2],v=s[o+3];return e[n]=a*v+f*u+c*d-l*_,e[n+1]=c*v+f*_+l*u-a*d,e[n+2]=l*v+f*d+a*_-c*u,e[n+3]=f*v-a*u-c*_-l*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,n,i,r){return this._x=e,this._y=n,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,n=!0){const i=e._x,r=e._y,s=e._z,o=e._order,a=Math.cos,c=Math.sin,l=a(i/2),f=a(r/2),u=a(s/2),_=c(i/2),d=c(r/2),v=c(s/2);switch(o){case"XYZ":this._x=_*f*u+l*d*v,this._y=l*d*u-_*f*v,this._z=l*f*v+_*d*u,this._w=l*f*u-_*d*v;break;case"YXZ":this._x=_*f*u+l*d*v,this._y=l*d*u-_*f*v,this._z=l*f*v-_*d*u,this._w=l*f*u+_*d*v;break;case"ZXY":this._x=_*f*u-l*d*v,this._y=l*d*u+_*f*v,this._z=l*f*v+_*d*u,this._w=l*f*u-_*d*v;break;case"ZYX":this._x=_*f*u-l*d*v,this._y=l*d*u+_*f*v,this._z=l*f*v-_*d*u,this._w=l*f*u+_*d*v;break;case"YZX":this._x=_*f*u+l*d*v,this._y=l*d*u+_*f*v,this._z=l*f*v-_*d*u,this._w=l*f*u-_*d*v;break;case"XZY":this._x=_*f*u-l*d*v,this._y=l*d*u-_*f*v,this._z=l*f*v+_*d*u,this._w=l*f*u+_*d*v;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return n===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,n){const i=n/2,r=Math.sin(i);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){const n=e.elements,i=n[0],r=n[4],s=n[8],o=n[1],a=n[5],c=n[9],l=n[2],f=n[6],u=n[10],_=i+a+u;if(_>0){const d=.5/Math.sqrt(_+1);this._w=.25/d,this._x=(f-c)*d,this._y=(s-l)*d,this._z=(o-r)*d}else if(i>a&&i>u){const d=2*Math.sqrt(1+i-a-u);this._w=(f-c)/d,this._x=.25*d,this._y=(r+o)/d,this._z=(s+l)/d}else if(a>u){const d=2*Math.sqrt(1+a-i-u);this._w=(s-l)/d,this._x=(r+o)/d,this._y=.25*d,this._z=(c+f)/d}else{const d=2*Math.sqrt(1+u-i-a);this._w=(o-r)/d,this._x=(s+l)/d,this._y=(c+f)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,n){let i=e.dot(n)+1;return i<Number.EPSILON?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*n.z-e.z*n.y,this._y=e.z*n.x-e.x*n.z,this._z=e.x*n.y-e.y*n.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(tn(this.dot(e),-1,1)))}rotateTowards(e,n){const i=this.angleTo(e);if(i===0)return this;const r=Math.min(1,n/i);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,n){const i=e._x,r=e._y,s=e._z,o=e._w,a=n._x,c=n._y,l=n._z,f=n._w;return this._x=i*f+o*a+r*l-s*c,this._y=r*f+o*c+s*a-i*l,this._z=s*f+o*l+i*c-r*a,this._w=o*f-i*a-r*c-s*l,this._onChangeCallback(),this}slerp(e,n){if(n===0)return this;if(n===1)return this.copy(e);const i=this._x,r=this._y,s=this._z,o=this._w;let a=o*e._w+i*e._x+r*e._y+s*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=i,this._y=r,this._z=s,this;const c=1-a*a;if(c<=Number.EPSILON){const d=1-n;return this._w=d*o+n*this._w,this._x=d*i+n*this._x,this._y=d*r+n*this._y,this._z=d*s+n*this._z,this.normalize(),this}const l=Math.sqrt(c),f=Math.atan2(l,a),u=Math.sin((1-n)*f)/l,_=Math.sin(n*f)/l;return this._w=o*u+this._w*_,this._x=i*u+this._x*_,this._y=r*u+this._y*_,this._z=s*u+this._z*_,this._onChangeCallback(),this}slerpQuaternions(e,n,i){return this.copy(e).slerp(n,i)}random(){const e=2*Math.PI*Math.random(),n=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(n),s*Math.cos(n))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,n=0){return this._x=e[n],this._y=e[n+1],this._z=e[n+2],this._w=e[n+3],this._onChangeCallback(),this}toArray(e=[],n=0){return e[n]=this._x,e[n+1]=this._y,e[n+2]=this._z,e[n+3]=this._w,e}fromBufferAttribute(e,n){return this._x=e.getX(n),this._y=e.getY(n),this._z=e.getZ(n),this._w=e.getW(n),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class Z{constructor(e=0,n=0,i=0){Z.prototype.isVector3=!0,this.x=e,this.y=n,this.z=i}set(e,n,i){return i===void 0&&(i=this.z),this.x=e,this.y=n,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,n){switch(e){case 0:this.x=n;break;case 1:this.y=n;break;case 2:this.z=n;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,n){return this.x=e.x+n.x,this.y=e.y+n.y,this.z=e.z+n.z,this}addScaledVector(e,n){return this.x+=e.x*n,this.y+=e.y*n,this.z+=e.z*n,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,n){return this.x=e.x-n.x,this.y=e.y-n.y,this.z=e.z-n.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,n){return this.x=e.x*n.x,this.y=e.y*n.y,this.z=e.z*n.z,this}applyEuler(e){return this.applyQuaternion(Mu.setFromEuler(e))}applyAxisAngle(e,n){return this.applyQuaternion(Mu.setFromAxisAngle(e,n))}applyMatrix3(e){const n=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*n+s[3]*i+s[6]*r,this.y=s[1]*n+s[4]*i+s[7]*r,this.z=s[2]*n+s[5]*i+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const n=this.x,i=this.y,r=this.z,s=e.elements,o=1/(s[3]*n+s[7]*i+s[11]*r+s[15]);return this.x=(s[0]*n+s[4]*i+s[8]*r+s[12])*o,this.y=(s[1]*n+s[5]*i+s[9]*r+s[13])*o,this.z=(s[2]*n+s[6]*i+s[10]*r+s[14])*o,this}applyQuaternion(e){const n=this.x,i=this.y,r=this.z,s=e.x,o=e.y,a=e.z,c=e.w,l=2*(o*r-a*i),f=2*(a*n-s*r),u=2*(s*i-o*n);return this.x=n+c*l+o*u-a*f,this.y=i+c*f+a*l-s*u,this.z=r+c*u+s*f-o*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const n=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*n+s[4]*i+s[8]*r,this.y=s[1]*n+s[5]*i+s[9]*r,this.z=s[2]*n+s[6]*i+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,n){return this.x=Math.max(e.x,Math.min(n.x,this.x)),this.y=Math.max(e.y,Math.min(n.y,this.y)),this.z=Math.max(e.z,Math.min(n.z,this.z)),this}clampScalar(e,n){return this.x=Math.max(e,Math.min(n,this.x)),this.y=Math.max(e,Math.min(n,this.y)),this.z=Math.max(e,Math.min(n,this.z)),this}clampLength(e,n){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(n,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,n){return this.x+=(e.x-this.x)*n,this.y+=(e.y-this.y)*n,this.z+=(e.z-this.z)*n,this}lerpVectors(e,n,i){return this.x=e.x+(n.x-e.x)*i,this.y=e.y+(n.y-e.y)*i,this.z=e.z+(n.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,n){const i=e.x,r=e.y,s=e.z,o=n.x,a=n.y,c=n.z;return this.x=r*c-s*a,this.y=s*o-i*c,this.z=i*a-r*o,this}projectOnVector(e){const n=e.lengthSq();if(n===0)return this.set(0,0,0);const i=e.dot(this)/n;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return ec.copy(this).projectOnVector(e),this.sub(ec)}reflect(e){return this.sub(ec.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const n=Math.sqrt(this.lengthSq()*e.lengthSq());if(n===0)return Math.PI/2;const i=this.dot(e)/n;return Math.acos(tn(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const n=this.x-e.x,i=this.y-e.y,r=this.z-e.z;return n*n+i*i+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,n,i){const r=Math.sin(n)*e;return this.x=r*Math.sin(i),this.y=Math.cos(n)*e,this.z=r*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,n,i){return this.x=e*Math.sin(n),this.y=i,this.z=e*Math.cos(n),this}setFromMatrixPosition(e){const n=e.elements;return this.x=n[12],this.y=n[13],this.z=n[14],this}setFromMatrixScale(e){const n=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=n,this.y=i,this.z=r,this}setFromMatrixColumn(e,n){return this.fromArray(e.elements,n*4)}setFromMatrix3Column(e,n){return this.fromArray(e.elements,n*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,n=0){return this.x=e[n],this.y=e[n+1],this.z=e[n+2],this}toArray(e=[],n=0){return e[n]=this.x,e[n+1]=this.y,e[n+2]=this.z,e}fromBufferAttribute(e,n){return this.x=e.getX(n),this.y=e.getY(n),this.z=e.getZ(n),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,n=Math.random()*2-1,i=Math.sqrt(1-n*n);return this.x=i*Math.cos(e),this.y=n,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const ec=new Z,Mu=new ao;class mr{constructor(e=new Z(1/0,1/0,1/0),n=new Z(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=n}set(e,n){return this.min.copy(e),this.max.copy(n),this}setFromArray(e){this.makeEmpty();for(let n=0,i=e.length;n<i;n+=3)this.expandByPoint(In.fromArray(e,n));return this}setFromBufferAttribute(e){this.makeEmpty();for(let n=0,i=e.count;n<i;n++)this.expandByPoint(In.fromBufferAttribute(e,n));return this}setFromPoints(e){this.makeEmpty();for(let n=0,i=e.length;n<i;n++)this.expandByPoint(e[n]);return this}setFromCenterAndSize(e,n){const i=In.copy(n).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,n=!1){return this.makeEmpty(),this.expandByObject(e,n)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,n=!1){e.updateWorldMatrix(!1,!1);const i=e.geometry;if(i!==void 0){const s=i.getAttribute("position");if(n===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=s.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,In):In.fromBufferAttribute(s,o),In.applyMatrix4(e.matrixWorld),this.expandByPoint(In);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),xo.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),xo.copy(i.boundingBox)),xo.applyMatrix4(e.matrixWorld),this.union(xo)}const r=e.children;for(let s=0,o=r.length;s<o;s++)this.expandByObject(r[s],n);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,n){return n.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,In),In.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let n,i;return e.normal.x>0?(n=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(n=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(n+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(n+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(n+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(n+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),n<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(xs),bo.subVectors(this.max,xs),yr.subVectors(e.a,xs),Mr.subVectors(e.b,xs),Sr.subVectors(e.c,xs),yi.subVectors(Mr,yr),Mi.subVectors(Sr,Mr),ji.subVectors(yr,Sr);let n=[0,-yi.z,yi.y,0,-Mi.z,Mi.y,0,-ji.z,ji.y,yi.z,0,-yi.x,Mi.z,0,-Mi.x,ji.z,0,-ji.x,-yi.y,yi.x,0,-Mi.y,Mi.x,0,-ji.y,ji.x,0];return!tc(n,yr,Mr,Sr,bo)||(n=[1,0,0,0,1,0,0,0,1],!tc(n,yr,Mr,Sr,bo))?!1:(yo.crossVectors(yi,Mi),n=[yo.x,yo.y,yo.z],tc(n,yr,Mr,Sr,bo))}clampPoint(e,n){return n.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,In).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(In).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Zn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Zn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Zn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Zn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Zn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Zn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Zn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Zn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Zn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}}const Zn=[new Z,new Z,new Z,new Z,new Z,new Z,new Z,new Z],In=new Z,xo=new mr,yr=new Z,Mr=new Z,Sr=new Z,yi=new Z,Mi=new Z,ji=new Z,xs=new Z,bo=new Z,yo=new Z,Ki=new Z;function tc(t,e,n,i,r){for(let s=0,o=t.length-3;s<=o;s+=3){Ki.fromArray(t,s);const a=r.x*Math.abs(Ki.x)+r.y*Math.abs(Ki.y)+r.z*Math.abs(Ki.z),c=e.dot(Ki),l=n.dot(Ki),f=i.dot(Ki);if(Math.max(-Math.max(c,l,f),Math.min(c,l,f))>a)return!1}return!0}const K0=new mr,bs=new Z,nc=new Z;class hs{constructor(e=new Z,n=-1){this.isSphere=!0,this.center=e,this.radius=n}set(e,n){return this.center.copy(e),this.radius=n,this}setFromPoints(e,n){const i=this.center;n!==void 0?i.copy(n):K0.setFromPoints(e).getCenter(i);let r=0;for(let s=0,o=e.length;s<o;s++)r=Math.max(r,i.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const n=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=n*n}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,n){const i=this.center.distanceToSquared(e);return n.copy(e),i>this.radius*this.radius&&(n.sub(this.center).normalize(),n.multiplyScalar(this.radius).add(this.center)),n}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;bs.subVectors(e,this.center);const n=bs.lengthSq();if(n>this.radius*this.radius){const i=Math.sqrt(n),r=(i-this.radius)*.5;this.center.addScaledVector(bs,r/i),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(nc.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(bs.copy(e.center).add(nc)),this.expandByPoint(bs.copy(e.center).sub(nc))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}}const Jn=new Z,ic=new Z,Mo=new Z,Si=new Z,rc=new Z,So=new Z,sc=new Z;class Z0{constructor(e=new Z,n=new Z(0,0,-1)){this.origin=e,this.direction=n}set(e,n){return this.origin.copy(e),this.direction.copy(n),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,n){return n.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Jn)),this}closestPointToPoint(e,n){n.subVectors(e,this.origin);const i=n.dot(this.direction);return i<0?n.copy(this.origin):n.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const n=Jn.subVectors(e,this.origin).dot(this.direction);return n<0?this.origin.distanceToSquared(e):(Jn.copy(this.origin).addScaledVector(this.direction,n),Jn.distanceToSquared(e))}distanceSqToSegment(e,n,i,r){ic.copy(e).add(n).multiplyScalar(.5),Mo.copy(n).sub(e).normalize(),Si.copy(this.origin).sub(ic);const s=e.distanceTo(n)*.5,o=-this.direction.dot(Mo),a=Si.dot(this.direction),c=-Si.dot(Mo),l=Si.lengthSq(),f=Math.abs(1-o*o);let u,_,d,v;if(f>0)if(u=o*c-a,_=o*a-c,v=s*f,u>=0)if(_>=-v)if(_<=v){const b=1/f;u*=b,_*=b,d=u*(u+o*_+2*a)+_*(o*u+_+2*c)+l}else _=s,u=Math.max(0,-(o*_+a)),d=-u*u+_*(_+2*c)+l;else _=-s,u=Math.max(0,-(o*_+a)),d=-u*u+_*(_+2*c)+l;else _<=-v?(u=Math.max(0,-(-o*s+a)),_=u>0?-s:Math.min(Math.max(-s,-c),s),d=-u*u+_*(_+2*c)+l):_<=v?(u=0,_=Math.min(Math.max(-s,-c),s),d=_*(_+2*c)+l):(u=Math.max(0,-(o*s+a)),_=u>0?s:Math.min(Math.max(-s,-c),s),d=-u*u+_*(_+2*c)+l);else _=o>0?-s:s,u=Math.max(0,-(o*_+a)),d=-u*u+_*(_+2*c)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(ic).addScaledVector(Mo,_),d}intersectSphere(e,n){Jn.subVectors(e.center,this.origin);const i=Jn.dot(this.direction),r=Jn.dot(Jn)-i*i,s=e.radius*e.radius;if(r>s)return null;const o=Math.sqrt(s-r),a=i-o,c=i+o;return c<0?null:a<0?this.at(c,n):this.at(a,n)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const n=e.normal.dot(this.direction);if(n===0)return e.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(e.normal)+e.constant)/n;return i>=0?i:null}intersectPlane(e,n){const i=this.distanceToPlane(e);return i===null?null:this.at(i,n)}intersectsPlane(e){const n=e.distanceToPoint(this.origin);return n===0||e.normal.dot(this.direction)*n<0}intersectBox(e,n){let i,r,s,o,a,c;const l=1/this.direction.x,f=1/this.direction.y,u=1/this.direction.z,_=this.origin;return l>=0?(i=(e.min.x-_.x)*l,r=(e.max.x-_.x)*l):(i=(e.max.x-_.x)*l,r=(e.min.x-_.x)*l),f>=0?(s=(e.min.y-_.y)*f,o=(e.max.y-_.y)*f):(s=(e.max.y-_.y)*f,o=(e.min.y-_.y)*f),i>o||s>r||((s>i||isNaN(i))&&(i=s),(o<r||isNaN(r))&&(r=o),u>=0?(a=(e.min.z-_.z)*u,c=(e.max.z-_.z)*u):(a=(e.max.z-_.z)*u,c=(e.min.z-_.z)*u),i>c||a>r)||((a>i||i!==i)&&(i=a),(c<r||r!==r)&&(r=c),r<0)?null:this.at(i>=0?i:r,n)}intersectsBox(e){return this.intersectBox(e,Jn)!==null}intersectTriangle(e,n,i,r,s){rc.subVectors(n,e),So.subVectors(i,e),sc.crossVectors(rc,So);let o=this.direction.dot(sc),a;if(o>0){if(r)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Si.subVectors(this.origin,e);const c=a*this.direction.dot(So.crossVectors(Si,So));if(c<0)return null;const l=a*this.direction.dot(rc.cross(Si));if(l<0||c+l>o)return null;const f=-a*Si.dot(sc);return f<0?null:this.at(f/o,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class vt{constructor(e,n,i,r,s,o,a,c,l,f,u,_,d,v,b,h){vt.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,n,i,r,s,o,a,c,l,f,u,_,d,v,b,h)}set(e,n,i,r,s,o,a,c,l,f,u,_,d,v,b,h){const p=this.elements;return p[0]=e,p[4]=n,p[8]=i,p[12]=r,p[1]=s,p[5]=o,p[9]=a,p[13]=c,p[2]=l,p[6]=f,p[10]=u,p[14]=_,p[3]=d,p[7]=v,p[11]=b,p[15]=h,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new vt().fromArray(this.elements)}copy(e){const n=this.elements,i=e.elements;return n[0]=i[0],n[1]=i[1],n[2]=i[2],n[3]=i[3],n[4]=i[4],n[5]=i[5],n[6]=i[6],n[7]=i[7],n[8]=i[8],n[9]=i[9],n[10]=i[10],n[11]=i[11],n[12]=i[12],n[13]=i[13],n[14]=i[14],n[15]=i[15],this}copyPosition(e){const n=this.elements,i=e.elements;return n[12]=i[12],n[13]=i[13],n[14]=i[14],this}setFromMatrix3(e){const n=e.elements;return this.set(n[0],n[3],n[6],0,n[1],n[4],n[7],0,n[2],n[5],n[8],0,0,0,0,1),this}extractBasis(e,n,i){return e.setFromMatrixColumn(this,0),n.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,n,i){return this.set(e.x,n.x,i.x,0,e.y,n.y,i.y,0,e.z,n.z,i.z,0,0,0,0,1),this}extractRotation(e){const n=this.elements,i=e.elements,r=1/wr.setFromMatrixColumn(e,0).length(),s=1/wr.setFromMatrixColumn(e,1).length(),o=1/wr.setFromMatrixColumn(e,2).length();return n[0]=i[0]*r,n[1]=i[1]*r,n[2]=i[2]*r,n[3]=0,n[4]=i[4]*s,n[5]=i[5]*s,n[6]=i[6]*s,n[7]=0,n[8]=i[8]*o,n[9]=i[9]*o,n[10]=i[10]*o,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,this}makeRotationFromEuler(e){const n=this.elements,i=e.x,r=e.y,s=e.z,o=Math.cos(i),a=Math.sin(i),c=Math.cos(r),l=Math.sin(r),f=Math.cos(s),u=Math.sin(s);if(e.order==="XYZ"){const _=o*f,d=o*u,v=a*f,b=a*u;n[0]=c*f,n[4]=-c*u,n[8]=l,n[1]=d+v*l,n[5]=_-b*l,n[9]=-a*c,n[2]=b-_*l,n[6]=v+d*l,n[10]=o*c}else if(e.order==="YXZ"){const _=c*f,d=c*u,v=l*f,b=l*u;n[0]=_+b*a,n[4]=v*a-d,n[8]=o*l,n[1]=o*u,n[5]=o*f,n[9]=-a,n[2]=d*a-v,n[6]=b+_*a,n[10]=o*c}else if(e.order==="ZXY"){const _=c*f,d=c*u,v=l*f,b=l*u;n[0]=_-b*a,n[4]=-o*u,n[8]=v+d*a,n[1]=d+v*a,n[5]=o*f,n[9]=b-_*a,n[2]=-o*l,n[6]=a,n[10]=o*c}else if(e.order==="ZYX"){const _=o*f,d=o*u,v=a*f,b=a*u;n[0]=c*f,n[4]=v*l-d,n[8]=_*l+b,n[1]=c*u,n[5]=b*l+_,n[9]=d*l-v,n[2]=-l,n[6]=a*c,n[10]=o*c}else if(e.order==="YZX"){const _=o*c,d=o*l,v=a*c,b=a*l;n[0]=c*f,n[4]=b-_*u,n[8]=v*u+d,n[1]=u,n[5]=o*f,n[9]=-a*f,n[2]=-l*f,n[6]=d*u+v,n[10]=_-b*u}else if(e.order==="XZY"){const _=o*c,d=o*l,v=a*c,b=a*l;n[0]=c*f,n[4]=-u,n[8]=l*f,n[1]=_*u+b,n[5]=o*f,n[9]=d*u-v,n[2]=v*u-d,n[6]=a*f,n[10]=b*u+_}return n[3]=0,n[7]=0,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,this}makeRotationFromQuaternion(e){return this.compose(J0,e,Q0)}lookAt(e,n,i){const r=this.elements;return dn.subVectors(e,n),dn.lengthSq()===0&&(dn.z=1),dn.normalize(),wi.crossVectors(i,dn),wi.lengthSq()===0&&(Math.abs(i.z)===1?dn.x+=1e-4:dn.z+=1e-4,dn.normalize(),wi.crossVectors(i,dn)),wi.normalize(),wo.crossVectors(dn,wi),r[0]=wi.x,r[4]=wo.x,r[8]=dn.x,r[1]=wi.y,r[5]=wo.y,r[9]=dn.y,r[2]=wi.z,r[6]=wo.z,r[10]=dn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,n){const i=e.elements,r=n.elements,s=this.elements,o=i[0],a=i[4],c=i[8],l=i[12],f=i[1],u=i[5],_=i[9],d=i[13],v=i[2],b=i[6],h=i[10],p=i[14],A=i[3],R=i[7],m=i[11],w=i[15],y=r[0],E=r[4],M=r[8],x=r[12],g=r[1],S=r[5],P=r[9],F=r[13],B=r[2],D=r[6],U=r[10],ae=r[14],H=r[3],J=r[7],O=r[11],he=r[15];return s[0]=o*y+a*g+c*B+l*H,s[4]=o*E+a*S+c*D+l*J,s[8]=o*M+a*P+c*U+l*O,s[12]=o*x+a*F+c*ae+l*he,s[1]=f*y+u*g+_*B+d*H,s[5]=f*E+u*S+_*D+d*J,s[9]=f*M+u*P+_*U+d*O,s[13]=f*x+u*F+_*ae+d*he,s[2]=v*y+b*g+h*B+p*H,s[6]=v*E+b*S+h*D+p*J,s[10]=v*M+b*P+h*U+p*O,s[14]=v*x+b*F+h*ae+p*he,s[3]=A*y+R*g+m*B+w*H,s[7]=A*E+R*S+m*D+w*J,s[11]=A*M+R*P+m*U+w*O,s[15]=A*x+R*F+m*ae+w*he,this}multiplyScalar(e){const n=this.elements;return n[0]*=e,n[4]*=e,n[8]*=e,n[12]*=e,n[1]*=e,n[5]*=e,n[9]*=e,n[13]*=e,n[2]*=e,n[6]*=e,n[10]*=e,n[14]*=e,n[3]*=e,n[7]*=e,n[11]*=e,n[15]*=e,this}determinant(){const e=this.elements,n=e[0],i=e[4],r=e[8],s=e[12],o=e[1],a=e[5],c=e[9],l=e[13],f=e[2],u=e[6],_=e[10],d=e[14],v=e[3],b=e[7],h=e[11],p=e[15];return v*(+s*c*u-r*l*u-s*a*_+i*l*_+r*a*d-i*c*d)+b*(+n*c*d-n*l*_+s*o*_-r*o*d+r*l*f-s*c*f)+h*(+n*l*u-n*a*d-s*o*u+i*o*d+s*a*f-i*l*f)+p*(-r*a*f-n*c*u+n*a*_+r*o*u-i*o*_+i*c*f)}transpose(){const e=this.elements;let n;return n=e[1],e[1]=e[4],e[4]=n,n=e[2],e[2]=e[8],e[8]=n,n=e[6],e[6]=e[9],e[9]=n,n=e[3],e[3]=e[12],e[12]=n,n=e[7],e[7]=e[13],e[13]=n,n=e[11],e[11]=e[14],e[14]=n,this}setPosition(e,n,i){const r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=n,r[14]=i),this}invert(){const e=this.elements,n=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],c=e[6],l=e[7],f=e[8],u=e[9],_=e[10],d=e[11],v=e[12],b=e[13],h=e[14],p=e[15],A=u*h*l-b*_*l+b*c*d-a*h*d-u*c*p+a*_*p,R=v*_*l-f*h*l-v*c*d+o*h*d+f*c*p-o*_*p,m=f*b*l-v*u*l+v*a*d-o*b*d-f*a*p+o*u*p,w=v*u*c-f*b*c-v*a*_+o*b*_+f*a*h-o*u*h,y=n*A+i*R+r*m+s*w;if(y===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const E=1/y;return e[0]=A*E,e[1]=(b*_*s-u*h*s-b*r*d+i*h*d+u*r*p-i*_*p)*E,e[2]=(a*h*s-b*c*s+b*r*l-i*h*l-a*r*p+i*c*p)*E,e[3]=(u*c*s-a*_*s-u*r*l+i*_*l+a*r*d-i*c*d)*E,e[4]=R*E,e[5]=(f*h*s-v*_*s+v*r*d-n*h*d-f*r*p+n*_*p)*E,e[6]=(v*c*s-o*h*s-v*r*l+n*h*l+o*r*p-n*c*p)*E,e[7]=(o*_*s-f*c*s+f*r*l-n*_*l-o*r*d+n*c*d)*E,e[8]=m*E,e[9]=(v*u*s-f*b*s-v*i*d+n*b*d+f*i*p-n*u*p)*E,e[10]=(o*b*s-v*a*s+v*i*l-n*b*l-o*i*p+n*a*p)*E,e[11]=(f*a*s-o*u*s-f*i*l+n*u*l+o*i*d-n*a*d)*E,e[12]=w*E,e[13]=(f*b*r-v*u*r+v*i*_-n*b*_-f*i*h+n*u*h)*E,e[14]=(v*a*r-o*b*r-v*i*c+n*b*c+o*i*h-n*a*h)*E,e[15]=(o*u*r-f*a*r+f*i*c-n*u*c-o*i*_+n*a*_)*E,this}scale(e){const n=this.elements,i=e.x,r=e.y,s=e.z;return n[0]*=i,n[4]*=r,n[8]*=s,n[1]*=i,n[5]*=r,n[9]*=s,n[2]*=i,n[6]*=r,n[10]*=s,n[3]*=i,n[7]*=r,n[11]*=s,this}getMaxScaleOnAxis(){const e=this.elements,n=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(n,i,r))}makeTranslation(e,n,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,n,0,0,1,i,0,0,0,1),this}makeRotationX(e){const n=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,n,-i,0,0,i,n,0,0,0,0,1),this}makeRotationY(e){const n=Math.cos(e),i=Math.sin(e);return this.set(n,0,i,0,0,1,0,0,-i,0,n,0,0,0,0,1),this}makeRotationZ(e){const n=Math.cos(e),i=Math.sin(e);return this.set(n,-i,0,0,i,n,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,n){const i=Math.cos(n),r=Math.sin(n),s=1-i,o=e.x,a=e.y,c=e.z,l=s*o,f=s*a;return this.set(l*o+i,l*a-r*c,l*c+r*a,0,l*a+r*c,f*a+i,f*c-r*o,0,l*c-r*a,f*c+r*o,s*c*c+i,0,0,0,0,1),this}makeScale(e,n,i){return this.set(e,0,0,0,0,n,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,n,i,r,s,o){return this.set(1,i,s,0,e,1,o,0,n,r,1,0,0,0,0,1),this}compose(e,n,i){const r=this.elements,s=n._x,o=n._y,a=n._z,c=n._w,l=s+s,f=o+o,u=a+a,_=s*l,d=s*f,v=s*u,b=o*f,h=o*u,p=a*u,A=c*l,R=c*f,m=c*u,w=i.x,y=i.y,E=i.z;return r[0]=(1-(b+p))*w,r[1]=(d+m)*w,r[2]=(v-R)*w,r[3]=0,r[4]=(d-m)*y,r[5]=(1-(_+p))*y,r[6]=(h+A)*y,r[7]=0,r[8]=(v+R)*E,r[9]=(h-A)*E,r[10]=(1-(_+b))*E,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,n,i){const r=this.elements;let s=wr.set(r[0],r[1],r[2]).length();const o=wr.set(r[4],r[5],r[6]).length(),a=wr.set(r[8],r[9],r[10]).length();this.determinant()<0&&(s=-s),e.x=r[12],e.y=r[13],e.z=r[14],Ln.copy(this);const l=1/s,f=1/o,u=1/a;return Ln.elements[0]*=l,Ln.elements[1]*=l,Ln.elements[2]*=l,Ln.elements[4]*=f,Ln.elements[5]*=f,Ln.elements[6]*=f,Ln.elements[8]*=u,Ln.elements[9]*=u,Ln.elements[10]*=u,n.setFromRotationMatrix(Ln),i.x=s,i.y=o,i.z=a,this}makePerspective(e,n,i,r,s,o,a=fi){const c=this.elements,l=2*s/(n-e),f=2*s/(i-r),u=(n+e)/(n-e),_=(i+r)/(i-r);let d,v;if(a===fi)d=-(o+s)/(o-s),v=-2*o*s/(o-s);else if(a===ma)d=-o/(o-s),v=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=l,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=f,c[9]=_,c[13]=0,c[2]=0,c[6]=0,c[10]=d,c[14]=v,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,n,i,r,s,o,a=fi){const c=this.elements,l=1/(n-e),f=1/(i-r),u=1/(o-s),_=(n+e)*l,d=(i+r)*f;let v,b;if(a===fi)v=(o+s)*u,b=-2*u;else if(a===ma)v=s*u,b=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-_,c[1]=0,c[5]=2*f,c[9]=0,c[13]=-d,c[2]=0,c[6]=0,c[10]=b,c[14]=-v,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){const n=this.elements,i=e.elements;for(let r=0;r<16;r++)if(n[r]!==i[r])return!1;return!0}fromArray(e,n=0){for(let i=0;i<16;i++)this.elements[i]=e[i+n];return this}toArray(e=[],n=0){const i=this.elements;return e[n]=i[0],e[n+1]=i[1],e[n+2]=i[2],e[n+3]=i[3],e[n+4]=i[4],e[n+5]=i[5],e[n+6]=i[6],e[n+7]=i[7],e[n+8]=i[8],e[n+9]=i[9],e[n+10]=i[10],e[n+11]=i[11],e[n+12]=i[12],e[n+13]=i[13],e[n+14]=i[14],e[n+15]=i[15],e}}const wr=new Z,Ln=new vt,J0=new Z(0,0,0),Q0=new Z(1,1,1),wi=new Z,wo=new Z,dn=new Z,Su=new vt,wu=new ao;class mi{constructor(e=0,n=0,i=0,r=mi.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=n,this._z=i,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,n,i,r=this._order){return this._x=e,this._y=n,this._z=i,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,n=this._order,i=!0){const r=e.elements,s=r[0],o=r[4],a=r[8],c=r[1],l=r[5],f=r[9],u=r[2],_=r[6],d=r[10];switch(n){case"XYZ":this._y=Math.asin(tn(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-f,d),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(_,l),this._z=0);break;case"YXZ":this._x=Math.asin(-tn(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,s),this._z=0);break;case"ZXY":this._x=Math.asin(tn(_,-1,1)),Math.abs(_)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,s));break;case"ZYX":this._y=Math.asin(-tn(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(_,d),this._z=Math.atan2(c,s)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(tn(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-f,l),this._y=Math.atan2(-u,s)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-tn(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(_,l),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-f,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+n)}return this._order=n,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,n,i){return Su.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Su,n,i)}setFromVector3(e,n=this._order){return this.set(e.x,e.y,e.z,n)}reorder(e){return wu.setFromEuler(this),this.setFromQuaternion(wu,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],n=0){return e[n]=this._x,e[n+1]=this._y,e[n+2]=this._z,e[n+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}mi.DEFAULT_ORDER="XYZ";class Fh{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let e_=0;const Eu=new Z,Er=new ao,Qn=new vt,Eo=new Z,ys=new Z,t_=new Z,n_=new ao,Tu=new Z(1,0,0),Au=new Z(0,1,0),Ru=new Z(0,0,1),Cu={type:"added"},i_={type:"removed"},Tr={type:"childadded",child:null},oc={type:"childremoved",child:null};class gn extends us{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:e_++}),this.uuid=ds(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=gn.DEFAULT_UP.clone();const e=new Z,n=new mi,i=new ao,r=new Z(1,1,1);function s(){i.setFromEuler(n,!1)}function o(){n.setFromQuaternion(i,void 0,!1)}n._onChange(s),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new vt},normalMatrix:{value:new je}}),this.matrix=new vt,this.matrixWorld=new vt,this.matrixAutoUpdate=gn.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=gn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Fh,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,n){this.quaternion.setFromAxisAngle(e,n)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,n){return Er.setFromAxisAngle(e,n),this.quaternion.multiply(Er),this}rotateOnWorldAxis(e,n){return Er.setFromAxisAngle(e,n),this.quaternion.premultiply(Er),this}rotateX(e){return this.rotateOnAxis(Tu,e)}rotateY(e){return this.rotateOnAxis(Au,e)}rotateZ(e){return this.rotateOnAxis(Ru,e)}translateOnAxis(e,n){return Eu.copy(e).applyQuaternion(this.quaternion),this.position.add(Eu.multiplyScalar(n)),this}translateX(e){return this.translateOnAxis(Tu,e)}translateY(e){return this.translateOnAxis(Au,e)}translateZ(e){return this.translateOnAxis(Ru,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Qn.copy(this.matrixWorld).invert())}lookAt(e,n,i){e.isVector3?Eo.copy(e):Eo.set(e,n,i);const r=this.parent;this.updateWorldMatrix(!0,!1),ys.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Qn.lookAt(ys,Eo,this.up):Qn.lookAt(Eo,ys,this.up),this.quaternion.setFromRotationMatrix(Qn),r&&(Qn.extractRotation(r.matrixWorld),Er.setFromRotationMatrix(Qn),this.quaternion.premultiply(Er.invert()))}add(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.add(arguments[n]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Cu),Tr.child=e,this.dispatchEvent(Tr),Tr.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const n=this.children.indexOf(e);return n!==-1&&(e.parent=null,this.children.splice(n,1),e.dispatchEvent(i_),oc.child=e,this.dispatchEvent(oc),oc.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Qn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Qn.multiply(e.parent.matrixWorld)),e.applyMatrix4(Qn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Cu),Tr.child=e,this.dispatchEvent(Tr),Tr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,n){if(this[e]===n)return this;for(let i=0,r=this.children.length;i<r;i++){const o=this.children[i].getObjectByProperty(e,n);if(o!==void 0)return o}}getObjectsByProperty(e,n,i=[]){this[e]===n&&i.push(this);const r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].getObjectsByProperty(e,n,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ys,e,t_),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ys,n_,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const n=this.matrixWorld.elements;return e.set(n[8],n[9],n[10]).normalize()}raycast(){}traverse(e){e(this);const n=this.children;for(let i=0,r=n.length;i<r;i++)n[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const n=this.children;for(let i=0,r=n.length;i<r;i++)n[i].traverseVisible(e)}traverseAncestors(e){const n=this.parent;n!==null&&(e(n),n.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const n=this.children;for(let i=0,r=n.length;i<r;i++)n[i].updateMatrixWorld(e)}updateWorldMatrix(e,n){const i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),n===!0){const r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].updateWorldMatrix(!1,!0)}}toJSON(e){const n=e===void 0||typeof e=="string",i={};n&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const r={};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.visibility=this._visibility,r.active=this._active,r.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.geometryCount=this._geometryCount,r.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere={center:r.boundingSphere.center.toArray(),radius:r.boundingSphere.radius}),this.boundingBox!==null&&(r.boundingBox={min:r.boundingBox.min.toArray(),max:r.boundingBox.max.toArray()}));function s(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const c=a.shapes;if(Array.isArray(c))for(let l=0,f=c.length;l<f;l++){const u=c[l];s(e.shapes,u)}else s(e.shapes,c)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(s(e.materials,this.material[c]));r.material=a}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let a=0;a<this.children.length;a++)r.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let a=0;a<this.animations.length;a++){const c=this.animations[a];r.animations.push(s(e.animations,c))}}if(n){const a=o(e.geometries),c=o(e.materials),l=o(e.textures),f=o(e.images),u=o(e.shapes),_=o(e.skeletons),d=o(e.animations),v=o(e.nodes);a.length>0&&(i.geometries=a),c.length>0&&(i.materials=c),l.length>0&&(i.textures=l),f.length>0&&(i.images=f),u.length>0&&(i.shapes=u),_.length>0&&(i.skeletons=_),d.length>0&&(i.animations=d),v.length>0&&(i.nodes=v)}return i.object=r,i;function o(a){const c=[];for(const l in a){const f=a[l];delete f.metadata,c.push(f)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,n=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),n===!0)for(let i=0;i<e.children.length;i++){const r=e.children[i];this.add(r.clone())}return this}}gn.DEFAULT_UP=new Z(0,1,0);gn.DEFAULT_MATRIX_AUTO_UPDATE=!0;gn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Dn=new Z,ei=new Z,ac=new Z,ti=new Z,Ar=new Z,Rr=new Z,Pu=new Z,cc=new Z,lc=new Z,fc=new Z,uc=new wt,dc=new wt,hc=new wt;class kn{constructor(e=new Z,n=new Z,i=new Z){this.a=e,this.b=n,this.c=i}static getNormal(e,n,i,r){r.subVectors(i,n),Dn.subVectors(e,n),r.cross(Dn);const s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,n,i,r,s){Dn.subVectors(r,n),ei.subVectors(i,n),ac.subVectors(e,n);const o=Dn.dot(Dn),a=Dn.dot(ei),c=Dn.dot(ac),l=ei.dot(ei),f=ei.dot(ac),u=o*l-a*a;if(u===0)return s.set(0,0,0),null;const _=1/u,d=(l*c-a*f)*_,v=(o*f-a*c)*_;return s.set(1-d-v,v,d)}static containsPoint(e,n,i,r){return this.getBarycoord(e,n,i,r,ti)===null?!1:ti.x>=0&&ti.y>=0&&ti.x+ti.y<=1}static getInterpolation(e,n,i,r,s,o,a,c){return this.getBarycoord(e,n,i,r,ti)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(s,ti.x),c.addScaledVector(o,ti.y),c.addScaledVector(a,ti.z),c)}static getInterpolatedAttribute(e,n,i,r,s,o){return uc.setScalar(0),dc.setScalar(0),hc.setScalar(0),uc.fromBufferAttribute(e,n),dc.fromBufferAttribute(e,i),hc.fromBufferAttribute(e,r),o.setScalar(0),o.addScaledVector(uc,s.x),o.addScaledVector(dc,s.y),o.addScaledVector(hc,s.z),o}static isFrontFacing(e,n,i,r){return Dn.subVectors(i,n),ei.subVectors(e,n),Dn.cross(ei).dot(r)<0}set(e,n,i){return this.a.copy(e),this.b.copy(n),this.c.copy(i),this}setFromPointsAndIndices(e,n,i,r){return this.a.copy(e[n]),this.b.copy(e[i]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,n,i,r){return this.a.fromBufferAttribute(e,n),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Dn.subVectors(this.c,this.b),ei.subVectors(this.a,this.b),Dn.cross(ei).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return kn.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,n){return kn.getBarycoord(e,this.a,this.b,this.c,n)}getInterpolation(e,n,i,r,s){return kn.getInterpolation(e,this.a,this.b,this.c,n,i,r,s)}containsPoint(e){return kn.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return kn.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,n){const i=this.a,r=this.b,s=this.c;let o,a;Ar.subVectors(r,i),Rr.subVectors(s,i),cc.subVectors(e,i);const c=Ar.dot(cc),l=Rr.dot(cc);if(c<=0&&l<=0)return n.copy(i);lc.subVectors(e,r);const f=Ar.dot(lc),u=Rr.dot(lc);if(f>=0&&u<=f)return n.copy(r);const _=c*u-f*l;if(_<=0&&c>=0&&f<=0)return o=c/(c-f),n.copy(i).addScaledVector(Ar,o);fc.subVectors(e,s);const d=Ar.dot(fc),v=Rr.dot(fc);if(v>=0&&d<=v)return n.copy(s);const b=d*l-c*v;if(b<=0&&l>=0&&v<=0)return a=l/(l-v),n.copy(i).addScaledVector(Rr,a);const h=f*v-d*u;if(h<=0&&u-f>=0&&d-v>=0)return Pu.subVectors(s,r),a=(u-f)/(u-f+(d-v)),n.copy(r).addScaledVector(Pu,a);const p=1/(h+b+_);return o=b*p,a=_*p,n.copy(i).addScaledVector(Ar,o).addScaledVector(Rr,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const Bh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ei={h:0,s:0,l:0},To={h:0,s:0,l:0};function pc(t,e,n){return n<0&&(n+=1),n>1&&(n-=1),n<1/6?t+(e-t)*6*n:n<1/2?e:n<2/3?t+(e-t)*6*(2/3-n):t}class st{constructor(e,n,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,n,i)}set(e,n,i){if(n===void 0&&i===void 0){const r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,n,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,n=Yt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,nt.toWorkingColorSpace(this,n),this}setRGB(e,n,i,r=nt.workingColorSpace){return this.r=e,this.g=n,this.b=i,nt.toWorkingColorSpace(this,r),this}setHSL(e,n,i,r=nt.workingColorSpace){if(e=xf(e,1),n=tn(n,0,1),i=tn(i,0,1),n===0)this.r=this.g=this.b=i;else{const s=i<=.5?i*(1+n):i+n-i*n,o=2*i-s;this.r=pc(o,s,e+1/3),this.g=pc(o,s,e),this.b=pc(o,s,e-1/3)}return nt.toWorkingColorSpace(this,r),this}setStyle(e,n=Yt){function i(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s;const o=r[1],a=r[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,n);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,n);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,n);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){const s=r[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,n);if(o===6)return this.setHex(parseInt(s,16),n);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,n);return this}setColorName(e,n=Yt){const i=Bh[e.toLowerCase()];return i!==void 0?this.setHex(i,n):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=hi(e.r),this.g=hi(e.g),this.b=hi(e.b),this}copyLinearToSRGB(e){return this.r=qr(e.r),this.g=qr(e.g),this.b=qr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Yt){return nt.fromWorkingColorSpace(Wt.copy(this),e),Math.round(tn(Wt.r*255,0,255))*65536+Math.round(tn(Wt.g*255,0,255))*256+Math.round(tn(Wt.b*255,0,255))}getHexString(e=Yt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,n=nt.workingColorSpace){nt.fromWorkingColorSpace(Wt.copy(this),n);const i=Wt.r,r=Wt.g,s=Wt.b,o=Math.max(i,r,s),a=Math.min(i,r,s);let c,l;const f=(a+o)/2;if(a===o)c=0,l=0;else{const u=o-a;switch(l=f<=.5?u/(o+a):u/(2-o-a),o){case i:c=(r-s)/u+(r<s?6:0);break;case r:c=(s-i)/u+2;break;case s:c=(i-r)/u+4;break}c/=6}return e.h=c,e.s=l,e.l=f,e}getRGB(e,n=nt.workingColorSpace){return nt.fromWorkingColorSpace(Wt.copy(this),n),e.r=Wt.r,e.g=Wt.g,e.b=Wt.b,e}getStyle(e=Yt){nt.fromWorkingColorSpace(Wt.copy(this),e);const n=Wt.r,i=Wt.g,r=Wt.b;return e!==Yt?`color(${e} ${n.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(n*255)},${Math.round(i*255)},${Math.round(r*255)})`}offsetHSL(e,n,i){return this.getHSL(Ei),this.setHSL(Ei.h+e,Ei.s+n,Ei.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,n){return this.r=e.r+n.r,this.g=e.g+n.g,this.b=e.b+n.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,n){return this.r+=(e.r-this.r)*n,this.g+=(e.g-this.g)*n,this.b+=(e.b-this.b)*n,this}lerpColors(e,n,i){return this.r=e.r+(n.r-e.r)*i,this.g=e.g+(n.g-e.g)*i,this.b=e.b+(n.b-e.b)*i,this}lerpHSL(e,n){this.getHSL(Ei),e.getHSL(To);const i=Ws(Ei.h,To.h,n),r=Ws(Ei.s,To.s,n),s=Ws(Ei.l,To.l,n);return this.setHSL(i,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const n=this.r,i=this.g,r=this.b,s=e.elements;return this.r=s[0]*n+s[3]*i+s[6]*r,this.g=s[1]*n+s[4]*i+s[7]*r,this.b=s[2]*n+s[5]*i+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,n=0){return this.r=e[n],this.g=e[n+1],this.b=e[n+2],this}toArray(e=[],n=0){return e[n]=this.r,e[n+1]=this.g,e[n+2]=this.b,e}fromBufferAttribute(e,n){return this.r=e.getX(n),this.g=e.getY(n),this.b=e.getZ(n),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Wt=new st;st.NAMES=Bh;let r_=0;class Oa extends us{static get type(){return"Material"}get type(){return this.constructor.type}set type(e){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:r_++}),this.uuid=ds(),this.name="",this.blending=Xr,this.side=Vi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Qc,this.blendDst=el,this.blendEquation=rr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new st(0,0,0),this.blendAlpha=0,this.depthFunc=ts,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=uu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=xr,this.stencilZFail=xr,this.stencilZPass=xr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const n in e){const i=e[n];if(i===void 0){console.warn(`THREE.Material: parameter '${n}' has value of undefined.`);continue}const r=this[n];if(r===void 0){console.warn(`THREE.Material: '${n}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(i):r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[n]=i}}toJSON(e){const n=e===void 0||typeof e=="string";n&&(e={textures:{},images:{}});const i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==Xr&&(i.blending=this.blending),this.side!==Vi&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==Qc&&(i.blendSrc=this.blendSrc),this.blendDst!==el&&(i.blendDst=this.blendDst),this.blendEquation!==rr&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==ts&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==uu&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==xr&&(i.stencilFail=this.stencilFail),this.stencilZFail!==xr&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==xr&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function r(s){const o=[];for(const a in s){const c=s[a];delete c.metadata,o.push(c)}return o}if(n){const s=r(e.textures),o=r(e.images);s.length>0&&(i.textures=s),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const n=e.clippingPlanes;let i=null;if(n!==null){const r=n.length;i=new Array(r);for(let s=0;s!==r;++s)i[s]=n[s].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class nn extends Oa{static get type(){return"MeshBasicMaterial"}constructor(e){super(),this.isMeshBasicMaterial=!0,this.color=new st(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new mi,this.combine=Sh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const At=new Z,Ao=new pt;class vn{constructor(e,n,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=n,this.count=e!==void 0?e.length/n:0,this.normalized=i,this.usage=du,this.updateRanges=[],this.gpuType=$n,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,n){this.updateRanges.push({start:e,count:n})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,n,i){e*=this.itemSize,i*=n.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=n.array[i+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let n=0,i=this.count;n<i;n++)Ao.fromBufferAttribute(this,n),Ao.applyMatrix3(e),this.setXY(n,Ao.x,Ao.y);else if(this.itemSize===3)for(let n=0,i=this.count;n<i;n++)At.fromBufferAttribute(this,n),At.applyMatrix3(e),this.setXYZ(n,At.x,At.y,At.z);return this}applyMatrix4(e){for(let n=0,i=this.count;n<i;n++)At.fromBufferAttribute(this,n),At.applyMatrix4(e),this.setXYZ(n,At.x,At.y,At.z);return this}applyNormalMatrix(e){for(let n=0,i=this.count;n<i;n++)At.fromBufferAttribute(this,n),At.applyNormalMatrix(e),this.setXYZ(n,At.x,At.y,At.z);return this}transformDirection(e){for(let n=0,i=this.count;n<i;n++)At.fromBufferAttribute(this,n),At.transformDirection(e),this.setXYZ(n,At.x,At.y,At.z);return this}set(e,n=0){return this.array.set(e,n),this}getComponent(e,n){let i=this.array[e*this.itemSize+n];return this.normalized&&(i=kr(i,this.array)),i}setComponent(e,n,i){return this.normalized&&(i=Jt(i,this.array)),this.array[e*this.itemSize+n]=i,this}getX(e){let n=this.array[e*this.itemSize];return this.normalized&&(n=kr(n,this.array)),n}setX(e,n){return this.normalized&&(n=Jt(n,this.array)),this.array[e*this.itemSize]=n,this}getY(e){let n=this.array[e*this.itemSize+1];return this.normalized&&(n=kr(n,this.array)),n}setY(e,n){return this.normalized&&(n=Jt(n,this.array)),this.array[e*this.itemSize+1]=n,this}getZ(e){let n=this.array[e*this.itemSize+2];return this.normalized&&(n=kr(n,this.array)),n}setZ(e,n){return this.normalized&&(n=Jt(n,this.array)),this.array[e*this.itemSize+2]=n,this}getW(e){let n=this.array[e*this.itemSize+3];return this.normalized&&(n=kr(n,this.array)),n}setW(e,n){return this.normalized&&(n=Jt(n,this.array)),this.array[e*this.itemSize+3]=n,this}setXY(e,n,i){return e*=this.itemSize,this.normalized&&(n=Jt(n,this.array),i=Jt(i,this.array)),this.array[e+0]=n,this.array[e+1]=i,this}setXYZ(e,n,i,r){return e*=this.itemSize,this.normalized&&(n=Jt(n,this.array),i=Jt(i,this.array),r=Jt(r,this.array)),this.array[e+0]=n,this.array[e+1]=i,this.array[e+2]=r,this}setXYZW(e,n,i,r,s){return e*=this.itemSize,this.normalized&&(n=Jt(n,this.array),i=Jt(i,this.array),r=Jt(r,this.array),s=Jt(s,this.array)),this.array[e+0]=n,this.array[e+1]=i,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==du&&(e.usage=this.usage),e}}class zh extends vn{constructor(e,n,i){super(new Uint16Array(e),n,i)}}class Hh extends vn{constructor(e,n,i){super(new Uint32Array(e),n,i)}}class Yn extends vn{constructor(e,n,i){super(new Float32Array(e),n,i)}}let s_=0;const bn=new vt,mc=new gn,Cr=new Z,hn=new mr,Ms=new mr,Nt=new Z;class vi extends us{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:s_++}),this.uuid=ds(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Nh(e)?Hh:zh)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,n){return this.attributes[e]=n,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,n,i=0){this.groups.push({start:e,count:n,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,n){this.drawRange.start=e,this.drawRange.count=n}applyMatrix4(e){const n=this.attributes.position;n!==void 0&&(n.applyMatrix4(e),n.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const s=new je().getNormalMatrix(e);i.applyNormalMatrix(s),i.needsUpdate=!0}const r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return bn.makeRotationFromQuaternion(e),this.applyMatrix4(bn),this}rotateX(e){return bn.makeRotationX(e),this.applyMatrix4(bn),this}rotateY(e){return bn.makeRotationY(e),this.applyMatrix4(bn),this}rotateZ(e){return bn.makeRotationZ(e),this.applyMatrix4(bn),this}translate(e,n,i){return bn.makeTranslation(e,n,i),this.applyMatrix4(bn),this}scale(e,n,i){return bn.makeScale(e,n,i),this.applyMatrix4(bn),this}lookAt(e){return mc.lookAt(e),mc.updateMatrix(),this.applyMatrix4(mc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Cr).negate(),this.translate(Cr.x,Cr.y,Cr.z),this}setFromPoints(e){const n=this.getAttribute("position");if(n===void 0){const i=[];for(let r=0,s=e.length;r<s;r++){const o=e[r];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Yn(i,3))}else{for(let i=0,r=n.count;i<r;i++){const s=e[i];n.setXYZ(i,s.x,s.y,s.z||0)}e.length>n.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),n.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new mr);const e=this.attributes.position,n=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new Z(-1/0,-1/0,-1/0),new Z(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),n)for(let i=0,r=n.length;i<r;i++){const s=n[i];hn.setFromBufferAttribute(s),this.morphTargetsRelative?(Nt.addVectors(this.boundingBox.min,hn.min),this.boundingBox.expandByPoint(Nt),Nt.addVectors(this.boundingBox.max,hn.max),this.boundingBox.expandByPoint(Nt)):(this.boundingBox.expandByPoint(hn.min),this.boundingBox.expandByPoint(hn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new hs);const e=this.attributes.position,n=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new Z,1/0);return}if(e){const i=this.boundingSphere.center;if(hn.setFromBufferAttribute(e),n)for(let s=0,o=n.length;s<o;s++){const a=n[s];Ms.setFromBufferAttribute(a),this.morphTargetsRelative?(Nt.addVectors(hn.min,Ms.min),hn.expandByPoint(Nt),Nt.addVectors(hn.max,Ms.max),hn.expandByPoint(Nt)):(hn.expandByPoint(Ms.min),hn.expandByPoint(Ms.max))}hn.getCenter(i);let r=0;for(let s=0,o=e.count;s<o;s++)Nt.fromBufferAttribute(e,s),r=Math.max(r,i.distanceToSquared(Nt));if(n)for(let s=0,o=n.length;s<o;s++){const a=n[s],c=this.morphTargetsRelative;for(let l=0,f=a.count;l<f;l++)Nt.fromBufferAttribute(a,l),c&&(Cr.fromBufferAttribute(e,l),Nt.add(Cr)),r=Math.max(r,i.distanceToSquared(Nt))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,n=this.attributes;if(e===null||n.position===void 0||n.normal===void 0||n.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=n.position,r=n.normal,s=n.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new vn(new Float32Array(4*i.count),4));const o=this.getAttribute("tangent"),a=[],c=[];for(let M=0;M<i.count;M++)a[M]=new Z,c[M]=new Z;const l=new Z,f=new Z,u=new Z,_=new pt,d=new pt,v=new pt,b=new Z,h=new Z;function p(M,x,g){l.fromBufferAttribute(i,M),f.fromBufferAttribute(i,x),u.fromBufferAttribute(i,g),_.fromBufferAttribute(s,M),d.fromBufferAttribute(s,x),v.fromBufferAttribute(s,g),f.sub(l),u.sub(l),d.sub(_),v.sub(_);const S=1/(d.x*v.y-v.x*d.y);isFinite(S)&&(b.copy(f).multiplyScalar(v.y).addScaledVector(u,-d.y).multiplyScalar(S),h.copy(u).multiplyScalar(d.x).addScaledVector(f,-v.x).multiplyScalar(S),a[M].add(b),a[x].add(b),a[g].add(b),c[M].add(h),c[x].add(h),c[g].add(h))}let A=this.groups;A.length===0&&(A=[{start:0,count:e.count}]);for(let M=0,x=A.length;M<x;++M){const g=A[M],S=g.start,P=g.count;for(let F=S,B=S+P;F<B;F+=3)p(e.getX(F+0),e.getX(F+1),e.getX(F+2))}const R=new Z,m=new Z,w=new Z,y=new Z;function E(M){w.fromBufferAttribute(r,M),y.copy(w);const x=a[M];R.copy(x),R.sub(w.multiplyScalar(w.dot(x))).normalize(),m.crossVectors(y,x);const S=m.dot(c[M])<0?-1:1;o.setXYZW(M,R.x,R.y,R.z,S)}for(let M=0,x=A.length;M<x;++M){const g=A[M],S=g.start,P=g.count;for(let F=S,B=S+P;F<B;F+=3)E(e.getX(F+0)),E(e.getX(F+1)),E(e.getX(F+2))}}computeVertexNormals(){const e=this.index,n=this.getAttribute("position");if(n!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new vn(new Float32Array(n.count*3),3),this.setAttribute("normal",i);else for(let _=0,d=i.count;_<d;_++)i.setXYZ(_,0,0,0);const r=new Z,s=new Z,o=new Z,a=new Z,c=new Z,l=new Z,f=new Z,u=new Z;if(e)for(let _=0,d=e.count;_<d;_+=3){const v=e.getX(_+0),b=e.getX(_+1),h=e.getX(_+2);r.fromBufferAttribute(n,v),s.fromBufferAttribute(n,b),o.fromBufferAttribute(n,h),f.subVectors(o,s),u.subVectors(r,s),f.cross(u),a.fromBufferAttribute(i,v),c.fromBufferAttribute(i,b),l.fromBufferAttribute(i,h),a.add(f),c.add(f),l.add(f),i.setXYZ(v,a.x,a.y,a.z),i.setXYZ(b,c.x,c.y,c.z),i.setXYZ(h,l.x,l.y,l.z)}else for(let _=0,d=n.count;_<d;_+=3)r.fromBufferAttribute(n,_+0),s.fromBufferAttribute(n,_+1),o.fromBufferAttribute(n,_+2),f.subVectors(o,s),u.subVectors(r,s),f.cross(u),i.setXYZ(_+0,f.x,f.y,f.z),i.setXYZ(_+1,f.x,f.y,f.z),i.setXYZ(_+2,f.x,f.y,f.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let n=0,i=e.count;n<i;n++)Nt.fromBufferAttribute(e,n),Nt.normalize(),e.setXYZ(n,Nt.x,Nt.y,Nt.z)}toNonIndexed(){function e(a,c){const l=a.array,f=a.itemSize,u=a.normalized,_=new l.constructor(c.length*f);let d=0,v=0;for(let b=0,h=c.length;b<h;b++){a.isInterleavedBufferAttribute?d=c[b]*a.data.stride+a.offset:d=c[b]*f;for(let p=0;p<f;p++)_[v++]=l[d++]}return new vn(_,f,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const n=new vi,i=this.index.array,r=this.attributes;for(const a in r){const c=r[a],l=e(c,i);n.setAttribute(a,l)}const s=this.morphAttributes;for(const a in s){const c=[],l=s[a];for(let f=0,u=l.length;f<u;f++){const _=l[f],d=e(_,i);c.push(d)}n.morphAttributes[a]=c}n.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,c=o.length;a<c;a++){const l=o[a];n.addGroup(l.start,l.count,l.materialIndex)}return n}toJSON(){const e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const c=this.parameters;for(const l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};const n=this.index;n!==null&&(e.data.index={type:n.array.constructor.name,array:Array.prototype.slice.call(n.array)});const i=this.attributes;for(const c in i){const l=i[c];e.data.attributes[c]=l.toJSON(e.data)}const r={};let s=!1;for(const c in this.morphAttributes){const l=this.morphAttributes[c],f=[];for(let u=0,_=l.length;u<_;u++){const d=l[u];f.push(d.toJSON(e.data))}f.length>0&&(r[c]=f,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(e.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const n={};this.name=e.name;const i=e.index;i!==null&&this.setIndex(i.clone(n));const r=e.attributes;for(const l in r){const f=r[l];this.setAttribute(l,f.clone(n))}const s=e.morphAttributes;for(const l in s){const f=[],u=s[l];for(let _=0,d=u.length;_<d;_++)f.push(u[_].clone(n));this.morphAttributes[l]=f}this.morphTargetsRelative=e.morphTargetsRelative;const o=e.groups;for(let l=0,f=o.length;l<f;l++){const u=o[l];this.addGroup(u.start,u.count,u.materialIndex)}const a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());const c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Iu=new vt,Zi=new Z0,Ro=new hs,Lu=new Z,Co=new Z,Po=new Z,Io=new Z,_c=new Z,Lo=new Z,Du=new Z,Do=new Z;class rn extends gn{constructor(e=new vi,n=new nn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=n,this.updateMorphTargets()}copy(e,n){return super.copy(e,n),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const n=this.geometry.morphAttributes,i=Object.keys(n);if(i.length>0){const r=n[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){const a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(e,n){const i=this.geometry,r=i.attributes.position,s=i.morphAttributes.position,o=i.morphTargetsRelative;n.fromBufferAttribute(r,e);const a=this.morphTargetInfluences;if(s&&a){Lo.set(0,0,0);for(let c=0,l=s.length;c<l;c++){const f=a[c],u=s[c];f!==0&&(_c.fromBufferAttribute(u,e),o?Lo.addScaledVector(_c,f):Lo.addScaledVector(_c.sub(n),f))}n.add(Lo)}return n}raycast(e,n){const i=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Ro.copy(i.boundingSphere),Ro.applyMatrix4(s),Zi.copy(e.ray).recast(e.near),!(Ro.containsPoint(Zi.origin)===!1&&(Zi.intersectSphere(Ro,Lu)===null||Zi.origin.distanceToSquared(Lu)>(e.far-e.near)**2))&&(Iu.copy(s).invert(),Zi.copy(e.ray).applyMatrix4(Iu),!(i.boundingBox!==null&&Zi.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,n,Zi)))}_computeIntersections(e,n,i){let r;const s=this.geometry,o=this.material,a=s.index,c=s.attributes.position,l=s.attributes.uv,f=s.attributes.uv1,u=s.attributes.normal,_=s.groups,d=s.drawRange;if(a!==null)if(Array.isArray(o))for(let v=0,b=_.length;v<b;v++){const h=_[v],p=o[h.materialIndex],A=Math.max(h.start,d.start),R=Math.min(a.count,Math.min(h.start+h.count,d.start+d.count));for(let m=A,w=R;m<w;m+=3){const y=a.getX(m),E=a.getX(m+1),M=a.getX(m+2);r=Uo(this,p,e,i,l,f,u,y,E,M),r&&(r.faceIndex=Math.floor(m/3),r.face.materialIndex=h.materialIndex,n.push(r))}}else{const v=Math.max(0,d.start),b=Math.min(a.count,d.start+d.count);for(let h=v,p=b;h<p;h+=3){const A=a.getX(h),R=a.getX(h+1),m=a.getX(h+2);r=Uo(this,o,e,i,l,f,u,A,R,m),r&&(r.faceIndex=Math.floor(h/3),n.push(r))}}else if(c!==void 0)if(Array.isArray(o))for(let v=0,b=_.length;v<b;v++){const h=_[v],p=o[h.materialIndex],A=Math.max(h.start,d.start),R=Math.min(c.count,Math.min(h.start+h.count,d.start+d.count));for(let m=A,w=R;m<w;m+=3){const y=m,E=m+1,M=m+2;r=Uo(this,p,e,i,l,f,u,y,E,M),r&&(r.faceIndex=Math.floor(m/3),r.face.materialIndex=h.materialIndex,n.push(r))}}else{const v=Math.max(0,d.start),b=Math.min(c.count,d.start+d.count);for(let h=v,p=b;h<p;h+=3){const A=h,R=h+1,m=h+2;r=Uo(this,o,e,i,l,f,u,A,R,m),r&&(r.faceIndex=Math.floor(h/3),n.push(r))}}}}function o_(t,e,n,i,r,s,o,a){let c;if(e.side===sn?c=i.intersectTriangle(o,s,r,!0,a):c=i.intersectTriangle(r,s,o,e.side===Vi,a),c===null)return null;Do.copy(a),Do.applyMatrix4(t.matrixWorld);const l=n.ray.origin.distanceTo(Do);return l<n.near||l>n.far?null:{distance:l,point:Do.clone(),object:t}}function Uo(t,e,n,i,r,s,o,a,c,l){t.getVertexPosition(a,Co),t.getVertexPosition(c,Po),t.getVertexPosition(l,Io);const f=o_(t,e,n,i,Co,Po,Io,Du);if(f){const u=new Z;kn.getBarycoord(Du,Co,Po,Io,u),r&&(f.uv=kn.getInterpolatedAttribute(r,a,c,l,u,new pt)),s&&(f.uv1=kn.getInterpolatedAttribute(s,a,c,l,u,new pt)),o&&(f.normal=kn.getInterpolatedAttribute(o,a,c,l,u,new Z),f.normal.dot(i.direction)>0&&f.normal.multiplyScalar(-1));const _={a,b:c,c:l,normal:new Z,materialIndex:0};kn.getNormal(Co,Po,Io,_.normal),f.face=_,f.barycoord=u}return f}class co extends vi{constructor(e=1,n=1,i=1,r=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:n,depth:i,widthSegments:r,heightSegments:s,depthSegments:o};const a=this;r=Math.floor(r),s=Math.floor(s),o=Math.floor(o);const c=[],l=[],f=[],u=[];let _=0,d=0;v("z","y","x",-1,-1,i,n,e,o,s,0),v("z","y","x",1,-1,i,n,-e,o,s,1),v("x","z","y",1,1,e,i,n,r,o,2),v("x","z","y",1,-1,e,i,-n,r,o,3),v("x","y","z",1,-1,e,n,i,r,s,4),v("x","y","z",-1,-1,e,n,-i,r,s,5),this.setIndex(c),this.setAttribute("position",new Yn(l,3)),this.setAttribute("normal",new Yn(f,3)),this.setAttribute("uv",new Yn(u,2));function v(b,h,p,A,R,m,w,y,E,M,x){const g=m/E,S=w/M,P=m/2,F=w/2,B=y/2,D=E+1,U=M+1;let ae=0,H=0;const J=new Z;for(let O=0;O<U;O++){const he=O*S-F;for(let ee=0;ee<D;ee++){const X=ee*g-P;J[b]=X*A,J[h]=he*R,J[p]=B,l.push(J.x,J.y,J.z),J[b]=0,J[h]=0,J[p]=y>0?1:-1,f.push(J.x,J.y,J.z),u.push(ee/E),u.push(1-O/M),ae+=1}}for(let O=0;O<M;O++)for(let he=0;he<E;he++){const ee=_+he+D*O,X=_+he+D*(O+1),L=_+(he+1)+D*(O+1),N=_+(he+1)+D*O;c.push(ee,X,N),c.push(X,L,N),H+=6}a.addGroup(d,H,x),d+=H,_+=ae}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new co(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function os(t){const e={};for(const n in t){e[n]={};for(const i in t[n]){const r=t[n][i];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[n][i]=null):e[n][i]=r.clone():Array.isArray(r)?e[n][i]=r.slice():e[n][i]=r}}return e}function Qt(t){const e={};for(let n=0;n<t.length;n++){const i=os(t[n]);for(const r in i)e[r]=i[r]}return e}function a_(t){const e=[];for(let n=0;n<t.length;n++)e.push(t[n].clone());return e}function Gh(t){const e=t.getRenderTarget();return e===null?t.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:nt.workingColorSpace}const c_={clone:os,merge:Qt};var l_=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,f_=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Wi extends Oa{static get type(){return"ShaderMaterial"}constructor(e){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=l_,this.fragmentShader=f_,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=os(e.uniforms),this.uniformsGroups=a_(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const n=super.toJSON(e);n.glslVersion=this.glslVersion,n.uniforms={};for(const r in this.uniforms){const o=this.uniforms[r].value;o&&o.isTexture?n.uniforms[r]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?n.uniforms[r]={type:"c",value:o.getHex()}:o&&o.isVector2?n.uniforms[r]={type:"v2",value:o.toArray()}:o&&o.isVector3?n.uniforms[r]={type:"v3",value:o.toArray()}:o&&o.isVector4?n.uniforms[r]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?n.uniforms[r]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?n.uniforms[r]={type:"m4",value:o.toArray()}:n.uniforms[r]={value:o}}Object.keys(this.defines).length>0&&(n.defines=this.defines),n.vertexShader=this.vertexShader,n.fragmentShader=this.fragmentShader,n.lights=this.lights,n.clipping=this.clipping;const i={};for(const r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(n.extensions=i),n}}class Vh extends gn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new vt,this.projectionMatrix=new vt,this.projectionMatrixInverse=new vt,this.coordinateSystem=fi}copy(e,n){return super.copy(e,n),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,n){super.updateWorldMatrix(e,n),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Ti=new Z,Uu=new pt,Nu=new pt;class wn extends Vh{constructor(e=50,n=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=n,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,n){return super.copy(e,n),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const n=.5*this.getFilmHeight()/e;this.fov=Zs*2*Math.atan(n),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(Vs*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Zs*2*Math.atan(Math.tan(Vs*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,n,i){Ti.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ti.x,Ti.y).multiplyScalar(-e/Ti.z),Ti.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Ti.x,Ti.y).multiplyScalar(-e/Ti.z)}getViewSize(e,n){return this.getViewBounds(e,Uu,Nu),n.subVectors(Nu,Uu)}setViewOffset(e,n,i,r,s,o){this.aspect=e/n,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=n,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let n=e*Math.tan(Vs*.5*this.fov)/this.zoom,i=2*n,r=this.aspect*i,s=-.5*r;const o=this.view;if(this.view!==null&&this.view.enabled){const c=o.fullWidth,l=o.fullHeight;s+=o.offsetX*r/c,n-=o.offsetY*i/l,r*=o.width/c,i*=o.height/l}const a=this.filmOffset;a!==0&&(s+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,n,n-i,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const n=super.toJSON(e);return n.object.fov=this.fov,n.object.zoom=this.zoom,n.object.near=this.near,n.object.far=this.far,n.object.focus=this.focus,n.object.aspect=this.aspect,this.view!==null&&(n.object.view=Object.assign({},this.view)),n.object.filmGauge=this.filmGauge,n.object.filmOffset=this.filmOffset,n}}const Pr=-90,Ir=1;class u_ extends gn{constructor(e,n,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const r=new wn(Pr,Ir,e,n);r.layers=this.layers,this.add(r);const s=new wn(Pr,Ir,e,n);s.layers=this.layers,this.add(s);const o=new wn(Pr,Ir,e,n);o.layers=this.layers,this.add(o);const a=new wn(Pr,Ir,e,n);a.layers=this.layers,this.add(a);const c=new wn(Pr,Ir,e,n);c.layers=this.layers,this.add(c);const l=new wn(Pr,Ir,e,n);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){const e=this.coordinateSystem,n=this.children.concat(),[i,r,s,o,a,c]=n;for(const l of n)this.remove(l);if(e===fi)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===ma)i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const l of n)this.add(l),l.updateMatrixWorld()}update(e,n){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[s,o,a,c,l,f]=this.children,u=e.getRenderTarget(),_=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),v=e.xr.enabled;e.xr.enabled=!1;const b=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,r),e.render(n,s),e.setRenderTarget(i,1,r),e.render(n,o),e.setRenderTarget(i,2,r),e.render(n,a),e.setRenderTarget(i,3,r),e.render(n,c),e.setRenderTarget(i,4,r),e.render(n,l),i.texture.generateMipmaps=b,e.setRenderTarget(i,5,r),e.render(n,f),e.setRenderTarget(u,_,d),e.xr.enabled=v,i.texture.needsPMREMUpdate=!0}}class Wh extends Zt{constructor(e,n,i,r,s,o,a,c,l,f){e=e!==void 0?e:[],n=n!==void 0?n:ns,super(e,n,i,r,s,o,a,c,l,f),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class d_ extends hr{constructor(e=1,n={}){super(e,e,n),this.isWebGLCubeRenderTarget=!0;const i={width:e,height:e,depth:1},r=[i,i,i,i,i,i];this.texture=new Wh(r,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=n.generateMipmaps!==void 0?n.generateMipmaps:!1,this.texture.minFilter=n.minFilter!==void 0?n.minFilter:Xn}fromEquirectangularTexture(e,n){this.texture.type=n.type,this.texture.colorSpace=n.colorSpace,this.texture.generateMipmaps=n.generateMipmaps,this.texture.minFilter=n.minFilter,this.texture.magFilter=n.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new co(5,5,5),s=new Wi({name:"CubemapFromEquirect",uniforms:os(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:sn,blending:Bi});s.uniforms.tEquirect.value=n;const o=new rn(r,s),a=n.minFilter;return n.minFilter===ar&&(n.minFilter=Xn),new u_(1,10,this).update(e,o),n.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,n,i,r){const s=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(n,i,r);e.setRenderTarget(s)}}const gc=new Z,h_=new Z,p_=new je;class nr{constructor(e=new Z(1,0,0),n=0){this.isPlane=!0,this.normal=e,this.constant=n}set(e,n){return this.normal.copy(e),this.constant=n,this}setComponents(e,n,i,r){return this.normal.set(e,n,i),this.constant=r,this}setFromNormalAndCoplanarPoint(e,n){return this.normal.copy(e),this.constant=-n.dot(this.normal),this}setFromCoplanarPoints(e,n,i){const r=gc.subVectors(i,n).cross(h_.subVectors(e,n)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,n){return n.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,n){const i=e.delta(gc),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(e.start)===0?n.copy(e.start):null;const s=-(e.start.dot(this.normal)+this.constant)/r;return s<0||s>1?null:n.copy(e.start).addScaledVector(i,s)}intersectsLine(e){const n=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return n<0&&i>0||i<0&&n>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,n){const i=n||p_.getNormalMatrix(e),r=this.coplanarPoint(gc).applyMatrix4(e),s=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Ji=new hs,No=new Z;class Xh{constructor(e=new nr,n=new nr,i=new nr,r=new nr,s=new nr,o=new nr){this.planes=[e,n,i,r,s,o]}set(e,n,i,r,s,o){const a=this.planes;return a[0].copy(e),a[1].copy(n),a[2].copy(i),a[3].copy(r),a[4].copy(s),a[5].copy(o),this}copy(e){const n=this.planes;for(let i=0;i<6;i++)n[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,n=fi){const i=this.planes,r=e.elements,s=r[0],o=r[1],a=r[2],c=r[3],l=r[4],f=r[5],u=r[6],_=r[7],d=r[8],v=r[9],b=r[10],h=r[11],p=r[12],A=r[13],R=r[14],m=r[15];if(i[0].setComponents(c-s,_-l,h-d,m-p).normalize(),i[1].setComponents(c+s,_+l,h+d,m+p).normalize(),i[2].setComponents(c+o,_+f,h+v,m+A).normalize(),i[3].setComponents(c-o,_-f,h-v,m-A).normalize(),i[4].setComponents(c-a,_-u,h-b,m-R).normalize(),n===fi)i[5].setComponents(c+a,_+u,h+b,m+R).normalize();else if(n===ma)i[5].setComponents(a,u,b,R).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+n);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Ji.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const n=e.geometry;n.boundingSphere===null&&n.computeBoundingSphere(),Ji.copy(n.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Ji)}intersectsSprite(e){return Ji.center.set(0,0,0),Ji.radius=.7071067811865476,Ji.applyMatrix4(e.matrixWorld),this.intersectsSphere(Ji)}intersectsSphere(e){const n=this.planes,i=e.center,r=-e.radius;for(let s=0;s<6;s++)if(n[s].distanceToPoint(i)<r)return!1;return!0}intersectsBox(e){const n=this.planes;for(let i=0;i<6;i++){const r=n[i];if(No.x=r.normal.x>0?e.max.x:e.min.x,No.y=r.normal.y>0?e.max.y:e.min.y,No.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(No)<0)return!1}return!0}containsPoint(e){const n=this.planes;for(let i=0;i<6;i++)if(n[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function $h(){let t=null,e=!1,n=null,i=null;function r(s,o){n(s,o),i=t.requestAnimationFrame(r)}return{start:function(){e!==!0&&n!==null&&(i=t.requestAnimationFrame(r),e=!0)},stop:function(){t.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(s){n=s},setContext:function(s){t=s}}}function m_(t){const e=new WeakMap;function n(a,c){const l=a.array,f=a.usage,u=l.byteLength,_=t.createBuffer();t.bindBuffer(c,_),t.bufferData(c,l,f),a.onUploadCallback();let d;if(l instanceof Float32Array)d=t.FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?d=t.HALF_FLOAT:d=t.UNSIGNED_SHORT;else if(l instanceof Int16Array)d=t.SHORT;else if(l instanceof Uint32Array)d=t.UNSIGNED_INT;else if(l instanceof Int32Array)d=t.INT;else if(l instanceof Int8Array)d=t.BYTE;else if(l instanceof Uint8Array)d=t.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)d=t.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:_,type:d,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:u}}function i(a,c,l){const f=c.array,u=c.updateRanges;if(t.bindBuffer(l,a),u.length===0)t.bufferSubData(l,0,f);else{u.sort((d,v)=>d.start-v.start);let _=0;for(let d=1;d<u.length;d++){const v=u[_],b=u[d];b.start<=v.start+v.count+1?v.count=Math.max(v.count,b.start+b.count-v.start):(++_,u[_]=b)}u.length=_+1;for(let d=0,v=u.length;d<v;d++){const b=u[d];t.bufferSubData(l,b.start*f.BYTES_PER_ELEMENT,f,b.start,b.count)}c.clearUpdateRanges()}c.onUploadCallback()}function r(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function s(a){a.isInterleavedBufferAttribute&&(a=a.data);const c=e.get(a);c&&(t.deleteBuffer(c.buffer),e.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const f=e.get(a);(!f||f.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const l=e.get(a);if(l===void 0)e.set(a,n(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(l.buffer,a,c),l.version=a.version}}return{get:r,remove:s,update:o}}class $i extends vi{constructor(e=1,n=1,i=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:n,widthSegments:i,heightSegments:r};const s=e/2,o=n/2,a=Math.floor(i),c=Math.floor(r),l=a+1,f=c+1,u=e/a,_=n/c,d=[],v=[],b=[],h=[];for(let p=0;p<f;p++){const A=p*_-o;for(let R=0;R<l;R++){const m=R*u-s;v.push(m,-A,0),b.push(0,0,1),h.push(R/a),h.push(1-p/c)}}for(let p=0;p<c;p++)for(let A=0;A<a;A++){const R=A+l*p,m=A+l*(p+1),w=A+1+l*(p+1),y=A+1+l*p;d.push(R,m,y),d.push(m,w,y)}this.setIndex(d),this.setAttribute("position",new Yn(v,3)),this.setAttribute("normal",new Yn(b,3)),this.setAttribute("uv",new Yn(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new $i(e.width,e.height,e.widthSegments,e.heightSegments)}}var __=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,g_=`#ifdef USE_ALPHAHASH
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
#endif`,v_=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,x_=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,b_=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,y_=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,M_=`#ifdef USE_AOMAP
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
#endif`,S_=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,w_=`#ifdef USE_BATCHING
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
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,E_=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,T_=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,A_=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,R_=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,C_=`#ifdef USE_IRIDESCENCE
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
#endif`,P_=`#ifdef USE_BUMPMAP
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
#endif`,I_=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,L_=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,D_=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,U_=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,N_=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,k_=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,O_=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,F_=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,B_=`#define PI 3.141592653589793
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
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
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
} // validated`,z_=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,H_=`vec3 transformedNormal = objectNormal;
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
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,G_=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,V_=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,W_=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,X_=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,$_="gl_FragColor = linearToOutputTexel( gl_FragColor );",q_=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Y_=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,j_=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,K_=`#ifdef USE_ENVMAP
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
#endif`,Z_=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,J_=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,Q_=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,eg=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,tg=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,ng=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,ig=`#ifdef USE_GRADIENTMAP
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
}`,rg=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,sg=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,og=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,ag=`uniform bool receiveShadow;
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
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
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
#endif`,cg=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,lg=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,fg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,ug=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,dg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,hg=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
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
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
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
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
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
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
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
#endif`,pg=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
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
		vec3 iridescenceF0;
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
		float v = 0.5 / ( gv + gl );
		return saturate(v);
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
		float roughness = material.clearcoatRoughness;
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
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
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
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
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
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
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
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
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
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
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
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,mg=`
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
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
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
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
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
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,_g=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,gg=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,vg=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,xg=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,bg=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,yg=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Mg=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Sg=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,wg=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Eg=`#if defined( USE_POINTS_UV )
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
#endif`,Tg=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Ag=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Rg=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Cg=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Pg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Ig=`#ifdef USE_MORPHTARGETS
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
#endif`,Lg=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Dg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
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
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,Ug=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,Ng=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,kg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Og=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Fg=`#ifdef USE_NORMALMAP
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
#endif`,Bg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,zg=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Hg=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Gg=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Vg=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Wg=`vec3 packNormalToRGB( const in vec3 normal ) {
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
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,Xg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,$g=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,qg=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Yg=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,jg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Kg=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Zg=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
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
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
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
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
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
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,Jg=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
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
#endif`,Qg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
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
#endif`,e1=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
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
	#if NUM_POINT_LIGHT_SHADOWS > 0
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
}`,t1=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,n1=`#ifdef USE_SKINNING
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
#endif`,i1=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,r1=`#ifdef USE_SKINNING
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
#endif`,s1=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,o1=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,a1=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,c1=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,l1=`#ifdef USE_TRANSMISSION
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
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,f1=`#ifdef USE_TRANSMISSION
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
#endif`,u1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,d1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,h1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,p1=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const m1=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,_1=`uniform sampler2D t2D;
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
}`,g1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,v1=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,x1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,b1=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,y1=`#include <common>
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
}`,M1=`#if DEPTH_PACKING == 3200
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
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,S1=`#define DISTANCE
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
}`,w1=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,E1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,T1=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,A1=`uniform float scale;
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
}`,R1=`uniform vec3 diffuse;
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
}`,C1=`#include <common>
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
}`,P1=`uniform vec3 diffuse;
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
}`,I1=`#define LAMBERT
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
}`,L1=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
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
}`,D1=`#define MATCAP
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
}`,U1=`#define MATCAP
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
}`,N1=`#define NORMAL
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
}`,k1=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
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
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,O1=`#define PHONG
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
}`,F1=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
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
}`,B1=`#define STANDARD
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
}`,z1=`#define STANDARD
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
#ifdef USE_DISPERSION
	uniform float dispersion;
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
#include <packing>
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
#include <cube_uv_reflection_fragment>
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
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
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
}`,H1=`#define TOON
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
}`,G1=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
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
}`,V1=`uniform float size;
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
}`,W1=`uniform vec3 diffuse;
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
}`,X1=`#include <common>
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
}`,$1=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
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
}`,q1=`uniform float rotation;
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
}`,Y1=`uniform vec3 diffuse;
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
}`,Ze={alphahash_fragment:__,alphahash_pars_fragment:g_,alphamap_fragment:v_,alphamap_pars_fragment:x_,alphatest_fragment:b_,alphatest_pars_fragment:y_,aomap_fragment:M_,aomap_pars_fragment:S_,batching_pars_vertex:w_,batching_vertex:E_,begin_vertex:T_,beginnormal_vertex:A_,bsdfs:R_,iridescence_fragment:C_,bumpmap_pars_fragment:P_,clipping_planes_fragment:I_,clipping_planes_pars_fragment:L_,clipping_planes_pars_vertex:D_,clipping_planes_vertex:U_,color_fragment:N_,color_pars_fragment:k_,color_pars_vertex:O_,color_vertex:F_,common:B_,cube_uv_reflection_fragment:z_,defaultnormal_vertex:H_,displacementmap_pars_vertex:G_,displacementmap_vertex:V_,emissivemap_fragment:W_,emissivemap_pars_fragment:X_,colorspace_fragment:$_,colorspace_pars_fragment:q_,envmap_fragment:Y_,envmap_common_pars_fragment:j_,envmap_pars_fragment:K_,envmap_pars_vertex:Z_,envmap_physical_pars_fragment:cg,envmap_vertex:J_,fog_vertex:Q_,fog_pars_vertex:eg,fog_fragment:tg,fog_pars_fragment:ng,gradientmap_pars_fragment:ig,lightmap_pars_fragment:rg,lights_lambert_fragment:sg,lights_lambert_pars_fragment:og,lights_pars_begin:ag,lights_toon_fragment:lg,lights_toon_pars_fragment:fg,lights_phong_fragment:ug,lights_phong_pars_fragment:dg,lights_physical_fragment:hg,lights_physical_pars_fragment:pg,lights_fragment_begin:mg,lights_fragment_maps:_g,lights_fragment_end:gg,logdepthbuf_fragment:vg,logdepthbuf_pars_fragment:xg,logdepthbuf_pars_vertex:bg,logdepthbuf_vertex:yg,map_fragment:Mg,map_pars_fragment:Sg,map_particle_fragment:wg,map_particle_pars_fragment:Eg,metalnessmap_fragment:Tg,metalnessmap_pars_fragment:Ag,morphinstance_vertex:Rg,morphcolor_vertex:Cg,morphnormal_vertex:Pg,morphtarget_pars_vertex:Ig,morphtarget_vertex:Lg,normal_fragment_begin:Dg,normal_fragment_maps:Ug,normal_pars_fragment:Ng,normal_pars_vertex:kg,normal_vertex:Og,normalmap_pars_fragment:Fg,clearcoat_normal_fragment_begin:Bg,clearcoat_normal_fragment_maps:zg,clearcoat_pars_fragment:Hg,iridescence_pars_fragment:Gg,opaque_fragment:Vg,packing:Wg,premultiplied_alpha_fragment:Xg,project_vertex:$g,dithering_fragment:qg,dithering_pars_fragment:Yg,roughnessmap_fragment:jg,roughnessmap_pars_fragment:Kg,shadowmap_pars_fragment:Zg,shadowmap_pars_vertex:Jg,shadowmap_vertex:Qg,shadowmask_pars_fragment:e1,skinbase_vertex:t1,skinning_pars_vertex:n1,skinning_vertex:i1,skinnormal_vertex:r1,specularmap_fragment:s1,specularmap_pars_fragment:o1,tonemapping_fragment:a1,tonemapping_pars_fragment:c1,transmission_fragment:l1,transmission_pars_fragment:f1,uv_pars_fragment:u1,uv_pars_vertex:d1,uv_vertex:h1,worldpos_vertex:p1,background_vert:m1,background_frag:_1,backgroundCube_vert:g1,backgroundCube_frag:v1,cube_vert:x1,cube_frag:b1,depth_vert:y1,depth_frag:M1,distanceRGBA_vert:S1,distanceRGBA_frag:w1,equirect_vert:E1,equirect_frag:T1,linedashed_vert:A1,linedashed_frag:R1,meshbasic_vert:C1,meshbasic_frag:P1,meshlambert_vert:I1,meshlambert_frag:L1,meshmatcap_vert:D1,meshmatcap_frag:U1,meshnormal_vert:N1,meshnormal_frag:k1,meshphong_vert:O1,meshphong_frag:F1,meshphysical_vert:B1,meshphysical_frag:z1,meshtoon_vert:H1,meshtoon_frag:G1,points_vert:V1,points_frag:W1,shadow_vert:X1,shadow_frag:$1,sprite_vert:q1,sprite_frag:Y1},be={common:{diffuse:{value:new st(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new je},alphaMap:{value:null},alphaMapTransform:{value:new je},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new je}},envmap:{envMap:{value:null},envMapRotation:{value:new je},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new je}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new je}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new je},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new je},normalScale:{value:new pt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new je},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new je}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new je}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new je}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new st(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new st(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new je},alphaTest:{value:0},uvTransform:{value:new je}},sprite:{diffuse:{value:new st(16777215)},opacity:{value:1},center:{value:new pt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new je},alphaMap:{value:null},alphaMapTransform:{value:new je},alphaTest:{value:0}}},Vn={basic:{uniforms:Qt([be.common,be.specularmap,be.envmap,be.aomap,be.lightmap,be.fog]),vertexShader:Ze.meshbasic_vert,fragmentShader:Ze.meshbasic_frag},lambert:{uniforms:Qt([be.common,be.specularmap,be.envmap,be.aomap,be.lightmap,be.emissivemap,be.bumpmap,be.normalmap,be.displacementmap,be.fog,be.lights,{emissive:{value:new st(0)}}]),vertexShader:Ze.meshlambert_vert,fragmentShader:Ze.meshlambert_frag},phong:{uniforms:Qt([be.common,be.specularmap,be.envmap,be.aomap,be.lightmap,be.emissivemap,be.bumpmap,be.normalmap,be.displacementmap,be.fog,be.lights,{emissive:{value:new st(0)},specular:{value:new st(1118481)},shininess:{value:30}}]),vertexShader:Ze.meshphong_vert,fragmentShader:Ze.meshphong_frag},standard:{uniforms:Qt([be.common,be.envmap,be.aomap,be.lightmap,be.emissivemap,be.bumpmap,be.normalmap,be.displacementmap,be.roughnessmap,be.metalnessmap,be.fog,be.lights,{emissive:{value:new st(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ze.meshphysical_vert,fragmentShader:Ze.meshphysical_frag},toon:{uniforms:Qt([be.common,be.aomap,be.lightmap,be.emissivemap,be.bumpmap,be.normalmap,be.displacementmap,be.gradientmap,be.fog,be.lights,{emissive:{value:new st(0)}}]),vertexShader:Ze.meshtoon_vert,fragmentShader:Ze.meshtoon_frag},matcap:{uniforms:Qt([be.common,be.bumpmap,be.normalmap,be.displacementmap,be.fog,{matcap:{value:null}}]),vertexShader:Ze.meshmatcap_vert,fragmentShader:Ze.meshmatcap_frag},points:{uniforms:Qt([be.points,be.fog]),vertexShader:Ze.points_vert,fragmentShader:Ze.points_frag},dashed:{uniforms:Qt([be.common,be.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ze.linedashed_vert,fragmentShader:Ze.linedashed_frag},depth:{uniforms:Qt([be.common,be.displacementmap]),vertexShader:Ze.depth_vert,fragmentShader:Ze.depth_frag},normal:{uniforms:Qt([be.common,be.bumpmap,be.normalmap,be.displacementmap,{opacity:{value:1}}]),vertexShader:Ze.meshnormal_vert,fragmentShader:Ze.meshnormal_frag},sprite:{uniforms:Qt([be.sprite,be.fog]),vertexShader:Ze.sprite_vert,fragmentShader:Ze.sprite_frag},background:{uniforms:{uvTransform:{value:new je},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ze.background_vert,fragmentShader:Ze.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new je}},vertexShader:Ze.backgroundCube_vert,fragmentShader:Ze.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ze.cube_vert,fragmentShader:Ze.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ze.equirect_vert,fragmentShader:Ze.equirect_frag},distanceRGBA:{uniforms:Qt([be.common,be.displacementmap,{referencePosition:{value:new Z},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ze.distanceRGBA_vert,fragmentShader:Ze.distanceRGBA_frag},shadow:{uniforms:Qt([be.lights,be.fog,{color:{value:new st(0)},opacity:{value:1}}]),vertexShader:Ze.shadow_vert,fragmentShader:Ze.shadow_frag}};Vn.physical={uniforms:Qt([Vn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new je},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new je},clearcoatNormalScale:{value:new pt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new je},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new je},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new je},sheen:{value:0},sheenColor:{value:new st(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new je},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new je},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new je},transmissionSamplerSize:{value:new pt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new je},attenuationDistance:{value:0},attenuationColor:{value:new st(0)},specularColor:{value:new st(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new je},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new je},anisotropyVector:{value:new pt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new je}}]),vertexShader:Ze.meshphysical_vert,fragmentShader:Ze.meshphysical_frag};const ko={r:0,b:0,g:0},Qi=new mi,j1=new vt;function K1(t,e,n,i,r,s,o){const a=new st(0);let c=s===!0?0:1,l,f,u=null,_=0,d=null;function v(A){let R=A.isScene===!0?A.background:null;return R&&R.isTexture&&(R=(A.backgroundBlurriness>0?n:e).get(R)),R}function b(A){let R=!1;const m=v(A);m===null?p(a,c):m&&m.isColor&&(p(m,1),R=!0);const w=t.xr.getEnvironmentBlendMode();w==="additive"?i.buffers.color.setClear(0,0,0,1,o):w==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(t.autoClear||R)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil))}function h(A,R){const m=v(R);m&&(m.isCubeTexture||m.mapping===Na)?(f===void 0&&(f=new rn(new co(1,1,1),new Wi({name:"BackgroundCubeMaterial",uniforms:os(Vn.backgroundCube.uniforms),vertexShader:Vn.backgroundCube.vertexShader,fragmentShader:Vn.backgroundCube.fragmentShader,side:sn,depthTest:!1,depthWrite:!1,fog:!1})),f.geometry.deleteAttribute("normal"),f.geometry.deleteAttribute("uv"),f.onBeforeRender=function(w,y,E){this.matrixWorld.copyPosition(E.matrixWorld)},Object.defineProperty(f.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(f)),Qi.copy(R.backgroundRotation),Qi.x*=-1,Qi.y*=-1,Qi.z*=-1,m.isCubeTexture&&m.isRenderTargetTexture===!1&&(Qi.y*=-1,Qi.z*=-1),f.material.uniforms.envMap.value=m,f.material.uniforms.flipEnvMap.value=m.isCubeTexture&&m.isRenderTargetTexture===!1?-1:1,f.material.uniforms.backgroundBlurriness.value=R.backgroundBlurriness,f.material.uniforms.backgroundIntensity.value=R.backgroundIntensity,f.material.uniforms.backgroundRotation.value.setFromMatrix4(j1.makeRotationFromEuler(Qi)),f.material.toneMapped=nt.getTransfer(m.colorSpace)!==ut,(u!==m||_!==m.version||d!==t.toneMapping)&&(f.material.needsUpdate=!0,u=m,_=m.version,d=t.toneMapping),f.layers.enableAll(),A.unshift(f,f.geometry,f.material,0,0,null)):m&&m.isTexture&&(l===void 0&&(l=new rn(new $i(2,2),new Wi({name:"BackgroundMaterial",uniforms:os(Vn.background.uniforms),vertexShader:Vn.background.vertexShader,fragmentShader:Vn.background.fragmentShader,side:Vi,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(l)),l.material.uniforms.t2D.value=m,l.material.uniforms.backgroundIntensity.value=R.backgroundIntensity,l.material.toneMapped=nt.getTransfer(m.colorSpace)!==ut,m.matrixAutoUpdate===!0&&m.updateMatrix(),l.material.uniforms.uvTransform.value.copy(m.matrix),(u!==m||_!==m.version||d!==t.toneMapping)&&(l.material.needsUpdate=!0,u=m,_=m.version,d=t.toneMapping),l.layers.enableAll(),A.unshift(l,l.geometry,l.material,0,0,null))}function p(A,R){A.getRGB(ko,Gh(t)),i.buffers.color.setClear(ko.r,ko.g,ko.b,R,o)}return{getClearColor:function(){return a},setClearColor:function(A,R=1){a.set(A),c=R,p(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(A){c=A,p(a,c)},render:b,addToRenderList:h}}function Z1(t,e){const n=t.getParameter(t.MAX_VERTEX_ATTRIBS),i={},r=_(null);let s=r,o=!1;function a(g,S,P,F,B){let D=!1;const U=u(F,P,S);s!==U&&(s=U,l(s.object)),D=d(g,F,P,B),D&&v(g,F,P,B),B!==null&&e.update(B,t.ELEMENT_ARRAY_BUFFER),(D||o)&&(o=!1,m(g,S,P,F),B!==null&&t.bindBuffer(t.ELEMENT_ARRAY_BUFFER,e.get(B).buffer))}function c(){return t.createVertexArray()}function l(g){return t.bindVertexArray(g)}function f(g){return t.deleteVertexArray(g)}function u(g,S,P){const F=P.wireframe===!0;let B=i[g.id];B===void 0&&(B={},i[g.id]=B);let D=B[S.id];D===void 0&&(D={},B[S.id]=D);let U=D[F];return U===void 0&&(U=_(c()),D[F]=U),U}function _(g){const S=[],P=[],F=[];for(let B=0;B<n;B++)S[B]=0,P[B]=0,F[B]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:S,enabledAttributes:P,attributeDivisors:F,object:g,attributes:{},index:null}}function d(g,S,P,F){const B=s.attributes,D=S.attributes;let U=0;const ae=P.getAttributes();for(const H in ae)if(ae[H].location>=0){const O=B[H];let he=D[H];if(he===void 0&&(H==="instanceMatrix"&&g.instanceMatrix&&(he=g.instanceMatrix),H==="instanceColor"&&g.instanceColor&&(he=g.instanceColor)),O===void 0||O.attribute!==he||he&&O.data!==he.data)return!0;U++}return s.attributesNum!==U||s.index!==F}function v(g,S,P,F){const B={},D=S.attributes;let U=0;const ae=P.getAttributes();for(const H in ae)if(ae[H].location>=0){let O=D[H];O===void 0&&(H==="instanceMatrix"&&g.instanceMatrix&&(O=g.instanceMatrix),H==="instanceColor"&&g.instanceColor&&(O=g.instanceColor));const he={};he.attribute=O,O&&O.data&&(he.data=O.data),B[H]=he,U++}s.attributes=B,s.attributesNum=U,s.index=F}function b(){const g=s.newAttributes;for(let S=0,P=g.length;S<P;S++)g[S]=0}function h(g){p(g,0)}function p(g,S){const P=s.newAttributes,F=s.enabledAttributes,B=s.attributeDivisors;P[g]=1,F[g]===0&&(t.enableVertexAttribArray(g),F[g]=1),B[g]!==S&&(t.vertexAttribDivisor(g,S),B[g]=S)}function A(){const g=s.newAttributes,S=s.enabledAttributes;for(let P=0,F=S.length;P<F;P++)S[P]!==g[P]&&(t.disableVertexAttribArray(P),S[P]=0)}function R(g,S,P,F,B,D,U){U===!0?t.vertexAttribIPointer(g,S,P,B,D):t.vertexAttribPointer(g,S,P,F,B,D)}function m(g,S,P,F){b();const B=F.attributes,D=P.getAttributes(),U=S.defaultAttributeValues;for(const ae in D){const H=D[ae];if(H.location>=0){let J=B[ae];if(J===void 0&&(ae==="instanceMatrix"&&g.instanceMatrix&&(J=g.instanceMatrix),ae==="instanceColor"&&g.instanceColor&&(J=g.instanceColor)),J!==void 0){const O=J.normalized,he=J.itemSize,ee=e.get(J);if(ee===void 0)continue;const X=ee.buffer,L=ee.type,N=ee.bytesPerElement,q=L===t.INT||L===t.UNSIGNED_INT||J.gpuType===df;if(J.isInterleavedBufferAttribute){const W=J.data,ie=W.stride,ne=J.offset;if(W.isInstancedInterleavedBuffer){for(let le=0;le<H.locationSize;le++)p(H.location+le,W.meshPerAttribute);g.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=W.meshPerAttribute*W.count)}else for(let le=0;le<H.locationSize;le++)h(H.location+le);t.bindBuffer(t.ARRAY_BUFFER,X);for(let le=0;le<H.locationSize;le++)R(H.location+le,he/H.locationSize,L,O,ie*N,(ne+he/H.locationSize*le)*N,q)}else{if(J.isInstancedBufferAttribute){for(let W=0;W<H.locationSize;W++)p(H.location+W,J.meshPerAttribute);g.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=J.meshPerAttribute*J.count)}else for(let W=0;W<H.locationSize;W++)h(H.location+W);t.bindBuffer(t.ARRAY_BUFFER,X);for(let W=0;W<H.locationSize;W++)R(H.location+W,he/H.locationSize,L,O,he*N,he/H.locationSize*W*N,q)}}else if(U!==void 0){const O=U[ae];if(O!==void 0)switch(O.length){case 2:t.vertexAttrib2fv(H.location,O);break;case 3:t.vertexAttrib3fv(H.location,O);break;case 4:t.vertexAttrib4fv(H.location,O);break;default:t.vertexAttrib1fv(H.location,O)}}}}A()}function w(){M();for(const g in i){const S=i[g];for(const P in S){const F=S[P];for(const B in F)f(F[B].object),delete F[B];delete S[P]}delete i[g]}}function y(g){if(i[g.id]===void 0)return;const S=i[g.id];for(const P in S){const F=S[P];for(const B in F)f(F[B].object),delete F[B];delete S[P]}delete i[g.id]}function E(g){for(const S in i){const P=i[S];if(P[g.id]===void 0)continue;const F=P[g.id];for(const B in F)f(F[B].object),delete F[B];delete P[g.id]}}function M(){x(),o=!0,s!==r&&(s=r,l(s.object))}function x(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:a,reset:M,resetDefaultState:x,dispose:w,releaseStatesOfGeometry:y,releaseStatesOfProgram:E,initAttributes:b,enableAttribute:h,disableUnusedAttributes:A}}function J1(t,e,n){let i;function r(l){i=l}function s(l,f){t.drawArrays(i,l,f),n.update(f,i,1)}function o(l,f,u){u!==0&&(t.drawArraysInstanced(i,l,f,u),n.update(f,i,u))}function a(l,f,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,f,0,u);let d=0;for(let v=0;v<u;v++)d+=f[v];n.update(d,i,1)}function c(l,f,u,_){if(u===0)return;const d=e.get("WEBGL_multi_draw");if(d===null)for(let v=0;v<l.length;v++)o(l[v],f[v],_[v]);else{d.multiDrawArraysInstancedWEBGL(i,l,0,f,0,_,0,u);let v=0;for(let b=0;b<u;b++)v+=f[b]*_[b];n.update(v,i,1)}}this.setMode=r,this.render=s,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function Q1(t,e,n,i){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){const E=e.get("EXT_texture_filter_anisotropic");r=t.getParameter(E.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function o(E){return!(E!==On&&i.convert(E)!==t.getParameter(t.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(E){const M=E===oo&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(E!==pi&&i.convert(E)!==t.getParameter(t.IMPLEMENTATION_COLOR_READ_TYPE)&&E!==$n&&!M)}function c(E){if(E==="highp"){if(t.getShaderPrecisionFormat(t.VERTEX_SHADER,t.HIGH_FLOAT).precision>0&&t.getShaderPrecisionFormat(t.FRAGMENT_SHADER,t.HIGH_FLOAT).precision>0)return"highp";E="mediump"}return E==="mediump"&&t.getShaderPrecisionFormat(t.VERTEX_SHADER,t.MEDIUM_FLOAT).precision>0&&t.getShaderPrecisionFormat(t.FRAGMENT_SHADER,t.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=n.precision!==void 0?n.precision:"highp";const f=c(l);f!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",f,"instead."),l=f);const u=n.logarithmicDepthBuffer===!0,_=n.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),d=t.getParameter(t.MAX_TEXTURE_IMAGE_UNITS),v=t.getParameter(t.MAX_VERTEX_TEXTURE_IMAGE_UNITS),b=t.getParameter(t.MAX_TEXTURE_SIZE),h=t.getParameter(t.MAX_CUBE_MAP_TEXTURE_SIZE),p=t.getParameter(t.MAX_VERTEX_ATTRIBS),A=t.getParameter(t.MAX_VERTEX_UNIFORM_VECTORS),R=t.getParameter(t.MAX_VARYING_VECTORS),m=t.getParameter(t.MAX_FRAGMENT_UNIFORM_VECTORS),w=v>0,y=t.getParameter(t.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:u,reverseDepthBuffer:_,maxTextures:d,maxVertexTextures:v,maxTextureSize:b,maxCubemapSize:h,maxAttributes:p,maxVertexUniforms:A,maxVaryings:R,maxFragmentUniforms:m,vertexTextures:w,maxSamples:y}}function e2(t){const e=this;let n=null,i=0,r=!1,s=!1;const o=new nr,a=new je,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,_){const d=u.length!==0||_||i!==0||r;return r=_,i=u.length,d},this.beginShadows=function(){s=!0,f(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(u,_){n=f(u,_,0)},this.setState=function(u,_,d){const v=u.clippingPlanes,b=u.clipIntersection,h=u.clipShadows,p=t.get(u);if(!r||v===null||v.length===0||s&&!h)s?f(null):l();else{const A=s?0:i,R=A*4;let m=p.clippingState||null;c.value=m,m=f(v,_,R,d);for(let w=0;w!==R;++w)m[w]=n[w];p.clippingState=m,this.numIntersection=b?this.numPlanes:0,this.numPlanes+=A}};function l(){c.value!==n&&(c.value=n,c.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function f(u,_,d,v){const b=u!==null?u.length:0;let h=null;if(b!==0){if(h=c.value,v!==!0||h===null){const p=d+b*4,A=_.matrixWorldInverse;a.getNormalMatrix(A),(h===null||h.length<p)&&(h=new Float32Array(p));for(let R=0,m=d;R!==b;++R,m+=4)o.copy(u[R]).applyMatrix4(A,a),o.normal.toArray(h,m),h[m+3]=o.constant}c.value=h,c.needsUpdate=!0}return e.numPlanes=b,e.numIntersection=0,h}}function t2(t){let e=new WeakMap;function n(o,a){return a===cl?o.mapping=ns:a===ll&&(o.mapping=is),o}function i(o){if(o&&o.isTexture){const a=o.mapping;if(a===cl||a===ll)if(e.has(o)){const c=e.get(o).texture;return n(c,o.mapping)}else{const c=o.image;if(c&&c.height>0){const l=new d_(c.height);return l.fromEquirectangularTexture(t,o),e.set(o,l),o.addEventListener("dispose",r),n(l.texture,o.mapping)}else return null}}return o}function r(o){const a=o.target;a.removeEventListener("dispose",r);const c=e.get(a);c!==void 0&&(e.delete(a),c.dispose())}function s(){e=new WeakMap}return{get:i,dispose:s}}class n2 extends Vh{constructor(e=-1,n=1,i=1,r=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=n,this.top=i,this.bottom=r,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(e,n){return super.copy(e,n),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,n,i,r,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=n,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),n=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2;let s=i-e,o=i+e,a=r+n,c=r-n;if(this.view!==null&&this.view.enabled){const l=(this.right-this.left)/this.view.fullWidth/this.zoom,f=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=l*this.view.offsetX,o=s+l*this.view.width,a-=f*this.view.offsetY,c=a-f*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const n=super.toJSON(e);return n.object.zoom=this.zoom,n.object.left=this.left,n.object.right=this.right,n.object.top=this.top,n.object.bottom=this.bottom,n.object.near=this.near,n.object.far=this.far,this.view!==null&&(n.object.view=Object.assign({},this.view)),n}}const zr=4,ku=[.125,.215,.35,.446,.526,.582],sr=20,vc=new n2,Ou=new st;let xc=null,bc=0,yc=0,Mc=!1;const ir=(1+Math.sqrt(5))/2,Lr=1/ir,Fu=[new Z(-ir,Lr,0),new Z(ir,Lr,0),new Z(-Lr,0,ir),new Z(Lr,0,ir),new Z(0,ir,-Lr),new Z(0,ir,Lr),new Z(-1,1,-1),new Z(1,1,-1),new Z(-1,1,1),new Z(1,1,1)];class Bu{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,n=0,i=.1,r=100){xc=this._renderer.getRenderTarget(),bc=this._renderer.getActiveCubeFace(),yc=this._renderer.getActiveMipmapLevel(),Mc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const s=this._allocateTargets();return s.depthBuffer=!0,this._sceneToCubeUV(e,i,r,s),n>0&&this._blur(s,0,0,n),this._applyPMREM(s),this._cleanup(s),s}fromEquirectangular(e,n=null){return this._fromTexture(e,n)}fromCubemap(e,n=null){return this._fromTexture(e,n)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Gu(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Hu(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(xc,bc,yc),this._renderer.xr.enabled=Mc,e.scissorTest=!1,Oo(e,0,0,e.width,e.height)}_fromTexture(e,n){e.mapping===ns||e.mapping===is?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),xc=this._renderer.getRenderTarget(),bc=this._renderer.getActiveCubeFace(),yc=this._renderer.getActiveMipmapLevel(),Mc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const i=n||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),n=4*this._cubeSize,i={magFilter:Xn,minFilter:Xn,generateMipmaps:!1,type:oo,format:On,colorSpace:fs,depthBuffer:!1},r=zu(e,n,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==n){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=zu(e,n,i);const{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=i2(s)),this._blurMaterial=r2(s,e,n)}return r}_compileMaterial(e){const n=new rn(this._lodPlanes[0],e);this._renderer.compile(n,vc)}_sceneToCubeUV(e,n,i,r){const a=new wn(90,1,n,i),c=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],f=this._renderer,u=f.autoClear,_=f.toneMapping;f.getClearColor(Ou),f.toneMapping=zi,f.autoClear=!1;const d=new nn({name:"PMREM.Background",side:sn,depthWrite:!1,depthTest:!1}),v=new rn(new co,d);let b=!1;const h=e.background;h?h.isColor&&(d.color.copy(h),e.background=null,b=!0):(d.color.copy(Ou),b=!0);for(let p=0;p<6;p++){const A=p%3;A===0?(a.up.set(0,c[p],0),a.lookAt(l[p],0,0)):A===1?(a.up.set(0,0,c[p]),a.lookAt(0,l[p],0)):(a.up.set(0,c[p],0),a.lookAt(0,0,l[p]));const R=this._cubeSize;Oo(r,A*R,p>2?R:0,R,R),f.setRenderTarget(r),b&&f.render(v,a),f.render(e,a)}v.geometry.dispose(),v.material.dispose(),f.toneMapping=_,f.autoClear=u,e.background=h}_textureToCubeUV(e,n){const i=this._renderer,r=e.mapping===ns||e.mapping===is;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=Gu()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Hu());const s=r?this._cubemapMaterial:this._equirectMaterial,o=new rn(this._lodPlanes[0],s),a=s.uniforms;a.envMap.value=e;const c=this._cubeSize;Oo(n,0,0,3*c,2*c),i.setRenderTarget(n),i.render(o,vc)}_applyPMREM(e){const n=this._renderer,i=n.autoClear;n.autoClear=!1;const r=this._lodPlanes.length;for(let s=1;s<r;s++){const o=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),a=Fu[(r-s-1)%Fu.length];this._blur(e,s-1,s,o,a)}n.autoClear=i}_blur(e,n,i,r,s){const o=this._pingPongRenderTarget;this._halfBlur(e,o,n,i,r,"latitudinal",s),this._halfBlur(o,e,i,i,r,"longitudinal",s)}_halfBlur(e,n,i,r,s,o,a){const c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const f=3,u=new rn(this._lodPlanes[r],l),_=l.uniforms,d=this._sizeLods[i]-1,v=isFinite(s)?Math.PI/(2*d):2*Math.PI/(2*sr-1),b=s/v,h=isFinite(s)?1+Math.floor(f*b):sr;h>sr&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${h} samples when the maximum is set to ${sr}`);const p=[];let A=0;for(let E=0;E<sr;++E){const M=E/b,x=Math.exp(-M*M/2);p.push(x),E===0?A+=x:E<h&&(A+=2*x)}for(let E=0;E<p.length;E++)p[E]=p[E]/A;_.envMap.value=e.texture,_.samples.value=h,_.weights.value=p,_.latitudinal.value=o==="latitudinal",a&&(_.poleAxis.value=a);const{_lodMax:R}=this;_.dTheta.value=v,_.mipInt.value=R-i;const m=this._sizeLods[r],w=3*m*(r>R-zr?r-R+zr:0),y=4*(this._cubeSize-m);Oo(n,w,y,3*m,2*m),c.setRenderTarget(n),c.render(u,vc)}}function i2(t){const e=[],n=[],i=[];let r=t;const s=t-zr+1+ku.length;for(let o=0;o<s;o++){const a=Math.pow(2,r);n.push(a);let c=1/a;o>t-zr?c=ku[o-t+zr-1]:o===0&&(c=0),i.push(c);const l=1/(a-2),f=-l,u=1+l,_=[f,f,u,f,u,u,f,f,u,u,f,u],d=6,v=6,b=3,h=2,p=1,A=new Float32Array(b*v*d),R=new Float32Array(h*v*d),m=new Float32Array(p*v*d);for(let y=0;y<d;y++){const E=y%3*2/3-1,M=y>2?0:-1,x=[E,M,0,E+2/3,M,0,E+2/3,M+1,0,E,M,0,E+2/3,M+1,0,E,M+1,0];A.set(x,b*v*y),R.set(_,h*v*y);const g=[y,y,y,y,y,y];m.set(g,p*v*y)}const w=new vi;w.setAttribute("position",new vn(A,b)),w.setAttribute("uv",new vn(R,h)),w.setAttribute("faceIndex",new vn(m,p)),e.push(w),r>zr&&r--}return{lodPlanes:e,sizeLods:n,sigmas:i}}function zu(t,e,n){const i=new hr(t,e,n);return i.texture.mapping=Na,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Oo(t,e,n,i,r){t.viewport.set(e,n,i,r),t.scissor.set(e,n,i,r)}function r2(t,e,n){const i=new Float32Array(sr),r=new Z(0,1,0);return new Wi({name:"SphericalGaussianBlur",defines:{n:sr,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/n,CUBEUV_MAX_MIP:`${t}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:r}},vertexShader:bf(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:Bi,depthTest:!1,depthWrite:!1})}function Hu(){return new Wi({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:bf(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:Bi,depthTest:!1,depthWrite:!1})}function Gu(){return new Wi({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:bf(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Bi,depthTest:!1,depthWrite:!1})}function bf(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function s2(t){let e=new WeakMap,n=null;function i(a){if(a&&a.isTexture){const c=a.mapping,l=c===cl||c===ll,f=c===ns||c===is;if(l||f){let u=e.get(a);const _=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==_)return n===null&&(n=new Bu(t)),u=l?n.fromEquirectangular(a,u):n.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),u.texture;if(u!==void 0)return u.texture;{const d=a.image;return l&&d&&d.height>0||f&&d&&r(d)?(n===null&&(n=new Bu(t)),u=l?n.fromEquirectangular(a):n.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),a.addEventListener("dispose",s),u.texture):null}}}return a}function r(a){let c=0;const l=6;for(let f=0;f<l;f++)a[f]!==void 0&&c++;return c===l}function s(a){const c=a.target;c.removeEventListener("dispose",s);const l=e.get(c);l!==void 0&&(e.delete(c),l.dispose())}function o(){e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:i,dispose:o}}function o2(t){const e={};function n(i){if(e[i]!==void 0)return e[i];let r;switch(i){case"WEBGL_depth_texture":r=t.getExtension("WEBGL_depth_texture")||t.getExtension("MOZ_WEBGL_depth_texture")||t.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=t.getExtension("EXT_texture_filter_anisotropic")||t.getExtension("MOZ_EXT_texture_filter_anisotropic")||t.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":r=t.getExtension("WEBGL_compressed_texture_s3tc")||t.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||t.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=t.getExtension("WEBGL_compressed_texture_pvrtc")||t.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:r=t.getExtension(i)}return e[i]=r,r}return{has:function(i){return n(i)!==null},init:function(){n("EXT_color_buffer_float"),n("WEBGL_clip_cull_distance"),n("OES_texture_float_linear"),n("EXT_color_buffer_half_float"),n("WEBGL_multisampled_render_to_texture"),n("WEBGL_render_shared_exponent")},get:function(i){const r=n(i);return r===null&&ks("THREE.WebGLRenderer: "+i+" extension not supported."),r}}}function a2(t,e,n,i){const r={},s=new WeakMap;function o(u){const _=u.target;_.index!==null&&e.remove(_.index);for(const v in _.attributes)e.remove(_.attributes[v]);for(const v in _.morphAttributes){const b=_.morphAttributes[v];for(let h=0,p=b.length;h<p;h++)e.remove(b[h])}_.removeEventListener("dispose",o),delete r[_.id];const d=s.get(_);d&&(e.remove(d),s.delete(_)),i.releaseStatesOfGeometry(_),_.isInstancedBufferGeometry===!0&&delete _._maxInstanceCount,n.memory.geometries--}function a(u,_){return r[_.id]===!0||(_.addEventListener("dispose",o),r[_.id]=!0,n.memory.geometries++),_}function c(u){const _=u.attributes;for(const v in _)e.update(_[v],t.ARRAY_BUFFER);const d=u.morphAttributes;for(const v in d){const b=d[v];for(let h=0,p=b.length;h<p;h++)e.update(b[h],t.ARRAY_BUFFER)}}function l(u){const _=[],d=u.index,v=u.attributes.position;let b=0;if(d!==null){const A=d.array;b=d.version;for(let R=0,m=A.length;R<m;R+=3){const w=A[R+0],y=A[R+1],E=A[R+2];_.push(w,y,y,E,E,w)}}else if(v!==void 0){const A=v.array;b=v.version;for(let R=0,m=A.length/3-1;R<m;R+=3){const w=R+0,y=R+1,E=R+2;_.push(w,y,y,E,E,w)}}else return;const h=new(Nh(_)?Hh:zh)(_,1);h.version=b;const p=s.get(u);p&&e.remove(p),s.set(u,h)}function f(u){const _=s.get(u);if(_){const d=u.index;d!==null&&_.version<d.version&&l(u)}else l(u);return s.get(u)}return{get:a,update:c,getWireframeAttribute:f}}function c2(t,e,n){let i;function r(_){i=_}let s,o;function a(_){s=_.type,o=_.bytesPerElement}function c(_,d){t.drawElements(i,d,s,_*o),n.update(d,i,1)}function l(_,d,v){v!==0&&(t.drawElementsInstanced(i,d,s,_*o,v),n.update(d,i,v))}function f(_,d,v){if(v===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,d,0,s,_,0,v);let h=0;for(let p=0;p<v;p++)h+=d[p];n.update(h,i,1)}function u(_,d,v,b){if(v===0)return;const h=e.get("WEBGL_multi_draw");if(h===null)for(let p=0;p<_.length;p++)l(_[p]/o,d[p],b[p]);else{h.multiDrawElementsInstancedWEBGL(i,d,0,s,_,0,b,0,v);let p=0;for(let A=0;A<v;A++)p+=d[A]*b[A];n.update(p,i,1)}}this.setMode=r,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=f,this.renderMultiDrawInstances=u}function l2(t){const e={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,o,a){switch(n.calls++,o){case t.TRIANGLES:n.triangles+=a*(s/3);break;case t.LINES:n.lines+=a*(s/2);break;case t.LINE_STRIP:n.lines+=a*(s-1);break;case t.LINE_LOOP:n.lines+=a*s;break;case t.POINTS:n.points+=a*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function r(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:e,render:n,programs:null,autoReset:!0,reset:r,update:i}}function f2(t,e,n){const i=new WeakMap,r=new wt;function s(o,a,c){const l=o.morphTargetInfluences,f=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=f!==void 0?f.length:0;let _=i.get(a);if(_===void 0||_.count!==u){let g=function(){M.dispose(),i.delete(a),a.removeEventListener("dispose",g)};var d=g;_!==void 0&&_.texture.dispose();const v=a.morphAttributes.position!==void 0,b=a.morphAttributes.normal!==void 0,h=a.morphAttributes.color!==void 0,p=a.morphAttributes.position||[],A=a.morphAttributes.normal||[],R=a.morphAttributes.color||[];let m=0;v===!0&&(m=1),b===!0&&(m=2),h===!0&&(m=3);let w=a.attributes.position.count*m,y=1;w>e.maxTextureSize&&(y=Math.ceil(w/e.maxTextureSize),w=e.maxTextureSize);const E=new Float32Array(w*y*4*u),M=new Oh(E,w,y,u);M.type=$n,M.needsUpdate=!0;const x=m*4;for(let S=0;S<u;S++){const P=p[S],F=A[S],B=R[S],D=w*y*4*S;for(let U=0;U<P.count;U++){const ae=U*x;v===!0&&(r.fromBufferAttribute(P,U),E[D+ae+0]=r.x,E[D+ae+1]=r.y,E[D+ae+2]=r.z,E[D+ae+3]=0),b===!0&&(r.fromBufferAttribute(F,U),E[D+ae+4]=r.x,E[D+ae+5]=r.y,E[D+ae+6]=r.z,E[D+ae+7]=0),h===!0&&(r.fromBufferAttribute(B,U),E[D+ae+8]=r.x,E[D+ae+9]=r.y,E[D+ae+10]=r.z,E[D+ae+11]=B.itemSize===4?r.w:1)}}_={count:u,texture:M,size:new pt(w,y)},i.set(a,_),a.addEventListener("dispose",g)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(t,"morphTexture",o.morphTexture,n);else{let v=0;for(let h=0;h<l.length;h++)v+=l[h];const b=a.morphTargetsRelative?1:1-v;c.getUniforms().setValue(t,"morphTargetBaseInfluence",b),c.getUniforms().setValue(t,"morphTargetInfluences",l)}c.getUniforms().setValue(t,"morphTargetsTexture",_.texture,n),c.getUniforms().setValue(t,"morphTargetsTextureSize",_.size)}return{update:s}}function u2(t,e,n,i){let r=new WeakMap;function s(c){const l=i.render.frame,f=c.geometry,u=e.get(c,f);if(r.get(u)!==l&&(e.update(u),r.set(u,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),r.get(c)!==l&&(n.update(c.instanceMatrix,t.ARRAY_BUFFER),c.instanceColor!==null&&n.update(c.instanceColor,t.ARRAY_BUFFER),r.set(c,l))),c.isSkinnedMesh){const _=c.skeleton;r.get(_)!==l&&(_.update(),r.set(_,l))}return u}function o(){r=new WeakMap}function a(c){const l=c.target;l.removeEventListener("dispose",a),n.remove(l.instanceMatrix),l.instanceColor!==null&&n.remove(l.instanceColor)}return{update:s,dispose:o}}class qh extends Zt{constructor(e,n,i,r,s,o,a,c,l,f=$r){if(f!==$r&&f!==ss)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&f===$r&&(i=dr),i===void 0&&f===ss&&(i=rs),super(null,r,s,o,a,c,f,i,l),this.isDepthTexture=!0,this.image={width:e,height:n},this.magFilter=a!==void 0?a:_n,this.minFilter=c!==void 0?c:_n,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){const n=super.toJSON(e);return this.compareFunction!==null&&(n.compareFunction=this.compareFunction),n}}const Yh=new Zt,Vu=new qh(1,1),jh=new Oh,Kh=new j0,Zh=new Wh,Wu=[],Xu=[],$u=new Float32Array(16),qu=new Float32Array(9),Yu=new Float32Array(4);function ps(t,e,n){const i=t[0];if(i<=0||i>0)return t;const r=e*n;let s=Wu[r];if(s===void 0&&(s=new Float32Array(r),Wu[r]=s),e!==0){i.toArray(s,0);for(let o=1,a=0;o!==e;++o)a+=n,t[o].toArray(s,a)}return s}function Dt(t,e){if(t.length!==e.length)return!1;for(let n=0,i=t.length;n<i;n++)if(t[n]!==e[n])return!1;return!0}function Ut(t,e){for(let n=0,i=e.length;n<i;n++)t[n]=e[n]}function Fa(t,e){let n=Xu[e];n===void 0&&(n=new Int32Array(e),Xu[e]=n);for(let i=0;i!==e;++i)n[i]=t.allocateTextureUnit();return n}function d2(t,e){const n=this.cache;n[0]!==e&&(t.uniform1f(this.addr,e),n[0]=e)}function h2(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y)&&(t.uniform2f(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y);else{if(Dt(n,e))return;t.uniform2fv(this.addr,e),Ut(n,e)}}function p2(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)&&(t.uniform3f(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z);else if(e.r!==void 0)(n[0]!==e.r||n[1]!==e.g||n[2]!==e.b)&&(t.uniform3f(this.addr,e.r,e.g,e.b),n[0]=e.r,n[1]=e.g,n[2]=e.b);else{if(Dt(n,e))return;t.uniform3fv(this.addr,e),Ut(n,e)}}function m2(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)&&(t.uniform4f(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w);else{if(Dt(n,e))return;t.uniform4fv(this.addr,e),Ut(n,e)}}function _2(t,e){const n=this.cache,i=e.elements;if(i===void 0){if(Dt(n,e))return;t.uniformMatrix2fv(this.addr,!1,e),Ut(n,e)}else{if(Dt(n,i))return;Yu.set(i),t.uniformMatrix2fv(this.addr,!1,Yu),Ut(n,i)}}function g2(t,e){const n=this.cache,i=e.elements;if(i===void 0){if(Dt(n,e))return;t.uniformMatrix3fv(this.addr,!1,e),Ut(n,e)}else{if(Dt(n,i))return;qu.set(i),t.uniformMatrix3fv(this.addr,!1,qu),Ut(n,i)}}function v2(t,e){const n=this.cache,i=e.elements;if(i===void 0){if(Dt(n,e))return;t.uniformMatrix4fv(this.addr,!1,e),Ut(n,e)}else{if(Dt(n,i))return;$u.set(i),t.uniformMatrix4fv(this.addr,!1,$u),Ut(n,i)}}function x2(t,e){const n=this.cache;n[0]!==e&&(t.uniform1i(this.addr,e),n[0]=e)}function b2(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y)&&(t.uniform2i(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y);else{if(Dt(n,e))return;t.uniform2iv(this.addr,e),Ut(n,e)}}function y2(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)&&(t.uniform3i(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z);else{if(Dt(n,e))return;t.uniform3iv(this.addr,e),Ut(n,e)}}function M2(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)&&(t.uniform4i(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w);else{if(Dt(n,e))return;t.uniform4iv(this.addr,e),Ut(n,e)}}function S2(t,e){const n=this.cache;n[0]!==e&&(t.uniform1ui(this.addr,e),n[0]=e)}function w2(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y)&&(t.uniform2ui(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y);else{if(Dt(n,e))return;t.uniform2uiv(this.addr,e),Ut(n,e)}}function E2(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)&&(t.uniform3ui(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z);else{if(Dt(n,e))return;t.uniform3uiv(this.addr,e),Ut(n,e)}}function T2(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)&&(t.uniform4ui(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w);else{if(Dt(n,e))return;t.uniform4uiv(this.addr,e),Ut(n,e)}}function A2(t,e,n){const i=this.cache,r=n.allocateTextureUnit();i[0]!==r&&(t.uniform1i(this.addr,r),i[0]=r);let s;this.type===t.SAMPLER_2D_SHADOW?(Vu.compareFunction=Uh,s=Vu):s=Yh,n.setTexture2D(e||s,r)}function R2(t,e,n){const i=this.cache,r=n.allocateTextureUnit();i[0]!==r&&(t.uniform1i(this.addr,r),i[0]=r),n.setTexture3D(e||Kh,r)}function C2(t,e,n){const i=this.cache,r=n.allocateTextureUnit();i[0]!==r&&(t.uniform1i(this.addr,r),i[0]=r),n.setTextureCube(e||Zh,r)}function P2(t,e,n){const i=this.cache,r=n.allocateTextureUnit();i[0]!==r&&(t.uniform1i(this.addr,r),i[0]=r),n.setTexture2DArray(e||jh,r)}function I2(t){switch(t){case 5126:return d2;case 35664:return h2;case 35665:return p2;case 35666:return m2;case 35674:return _2;case 35675:return g2;case 35676:return v2;case 5124:case 35670:return x2;case 35667:case 35671:return b2;case 35668:case 35672:return y2;case 35669:case 35673:return M2;case 5125:return S2;case 36294:return w2;case 36295:return E2;case 36296:return T2;case 35678:case 36198:case 36298:case 36306:case 35682:return A2;case 35679:case 36299:case 36307:return R2;case 35680:case 36300:case 36308:case 36293:return C2;case 36289:case 36303:case 36311:case 36292:return P2}}function L2(t,e){t.uniform1fv(this.addr,e)}function D2(t,e){const n=ps(e,this.size,2);t.uniform2fv(this.addr,n)}function U2(t,e){const n=ps(e,this.size,3);t.uniform3fv(this.addr,n)}function N2(t,e){const n=ps(e,this.size,4);t.uniform4fv(this.addr,n)}function k2(t,e){const n=ps(e,this.size,4);t.uniformMatrix2fv(this.addr,!1,n)}function O2(t,e){const n=ps(e,this.size,9);t.uniformMatrix3fv(this.addr,!1,n)}function F2(t,e){const n=ps(e,this.size,16);t.uniformMatrix4fv(this.addr,!1,n)}function B2(t,e){t.uniform1iv(this.addr,e)}function z2(t,e){t.uniform2iv(this.addr,e)}function H2(t,e){t.uniform3iv(this.addr,e)}function G2(t,e){t.uniform4iv(this.addr,e)}function V2(t,e){t.uniform1uiv(this.addr,e)}function W2(t,e){t.uniform2uiv(this.addr,e)}function X2(t,e){t.uniform3uiv(this.addr,e)}function $2(t,e){t.uniform4uiv(this.addr,e)}function q2(t,e,n){const i=this.cache,r=e.length,s=Fa(n,r);Dt(i,s)||(t.uniform1iv(this.addr,s),Ut(i,s));for(let o=0;o!==r;++o)n.setTexture2D(e[o]||Yh,s[o])}function Y2(t,e,n){const i=this.cache,r=e.length,s=Fa(n,r);Dt(i,s)||(t.uniform1iv(this.addr,s),Ut(i,s));for(let o=0;o!==r;++o)n.setTexture3D(e[o]||Kh,s[o])}function j2(t,e,n){const i=this.cache,r=e.length,s=Fa(n,r);Dt(i,s)||(t.uniform1iv(this.addr,s),Ut(i,s));for(let o=0;o!==r;++o)n.setTextureCube(e[o]||Zh,s[o])}function K2(t,e,n){const i=this.cache,r=e.length,s=Fa(n,r);Dt(i,s)||(t.uniform1iv(this.addr,s),Ut(i,s));for(let o=0;o!==r;++o)n.setTexture2DArray(e[o]||jh,s[o])}function Z2(t){switch(t){case 5126:return L2;case 35664:return D2;case 35665:return U2;case 35666:return N2;case 35674:return k2;case 35675:return O2;case 35676:return F2;case 5124:case 35670:return B2;case 35667:case 35671:return z2;case 35668:case 35672:return H2;case 35669:case 35673:return G2;case 5125:return V2;case 36294:return W2;case 36295:return X2;case 36296:return $2;case 35678:case 36198:case 36298:case 36306:case 35682:return q2;case 35679:case 36299:case 36307:return Y2;case 35680:case 36300:case 36308:case 36293:return j2;case 36289:case 36303:case 36311:case 36292:return K2}}class J2{constructor(e,n,i){this.id=e,this.addr=i,this.cache=[],this.type=n.type,this.setValue=I2(n.type)}}class Q2{constructor(e,n,i){this.id=e,this.addr=i,this.cache=[],this.type=n.type,this.size=n.size,this.setValue=Z2(n.type)}}class ev{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,n,i){const r=this.seq;for(let s=0,o=r.length;s!==o;++s){const a=r[s];a.setValue(e,n[a.id],i)}}}const Sc=/(\w+)(\])?(\[|\.)?/g;function ju(t,e){t.seq.push(e),t.map[e.id]=e}function tv(t,e,n){const i=t.name,r=i.length;for(Sc.lastIndex=0;;){const s=Sc.exec(i),o=Sc.lastIndex;let a=s[1];const c=s[2]==="]",l=s[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===r){ju(n,l===void 0?new J2(a,t,e):new Q2(a,t,e));break}else{let u=n.map[a];u===void 0&&(u=new ev(a),ju(n,u)),n=u}}}class ra{constructor(e,n){this.seq=[],this.map={};const i=e.getProgramParameter(n,e.ACTIVE_UNIFORMS);for(let r=0;r<i;++r){const s=e.getActiveUniform(n,r),o=e.getUniformLocation(n,s.name);tv(s,o,this)}}setValue(e,n,i,r){const s=this.map[n];s!==void 0&&s.setValue(e,i,r)}setOptional(e,n,i){const r=n[i];r!==void 0&&this.setValue(e,i,r)}static upload(e,n,i,r){for(let s=0,o=n.length;s!==o;++s){const a=n[s],c=i[a.id];c.needsUpdate!==!1&&a.setValue(e,c.value,r)}}static seqWithValue(e,n){const i=[];for(let r=0,s=e.length;r!==s;++r){const o=e[r];o.id in n&&i.push(o)}return i}}function Ku(t,e,n){const i=t.createShader(e);return t.shaderSource(i,n),t.compileShader(i),i}const nv=37297;let iv=0;function rv(t,e){const n=t.split(`
`),i=[],r=Math.max(e-6,0),s=Math.min(e+6,n.length);for(let o=r;o<s;o++){const a=o+1;i.push(`${a===e?">":" "} ${a}: ${n[o]}`)}return i.join(`
`)}const Zu=new je;function sv(t){nt._getMatrix(Zu,nt.workingColorSpace,t);const e=`mat3( ${Zu.elements.map(n=>n.toFixed(4))} )`;switch(nt.getTransfer(t)){case ka:return[e,"LinearTransferOETF"];case ut:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",t),[e,"LinearTransferOETF"]}}function Ju(t,e,n){const i=t.getShaderParameter(e,t.COMPILE_STATUS),r=t.getShaderInfoLog(e).trim();if(i&&r==="")return"";const s=/ERROR: 0:(\d+)/.exec(r);if(s){const o=parseInt(s[1]);return n.toUpperCase()+`

`+r+`

`+rv(t.getShaderSource(e),o)}else return r}function ov(t,e){const n=sv(e);return[`vec4 ${t}( vec4 value ) {`,`	return ${n[1]}( vec4( value.rgb * ${n[0]}, value.a ) );`,"}"].join(`
`)}function av(t,e){let n;switch(e){case o0:n="Linear";break;case a0:n="Reinhard";break;case c0:n="Cineon";break;case l0:n="ACESFilmic";break;case u0:n="AgX";break;case d0:n="Neutral";break;case f0:n="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),n="Linear"}return"vec3 "+t+"( vec3 color ) { return "+n+"ToneMapping( color ); }"}const Fo=new Z;function cv(){nt.getLuminanceCoefficients(Fo);const t=Fo.x.toFixed(4),e=Fo.y.toFixed(4),n=Fo.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${t}, ${e}, ${n} );`,"	return dot( weights, rgb );","}"].join(`
`)}function lv(t){return[t.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",t.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Os).join(`
`)}function fv(t){const e=[];for(const n in t){const i=t[n];i!==!1&&e.push("#define "+n+" "+i)}return e.join(`
`)}function uv(t,e){const n={},i=t.getProgramParameter(e,t.ACTIVE_ATTRIBUTES);for(let r=0;r<i;r++){const s=t.getActiveAttrib(e,r),o=s.name;let a=1;s.type===t.FLOAT_MAT2&&(a=2),s.type===t.FLOAT_MAT3&&(a=3),s.type===t.FLOAT_MAT4&&(a=4),n[o]={type:s.type,location:t.getAttribLocation(e,o),locationSize:a}}return n}function Os(t){return t!==""}function Qu(t,e){const n=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return t.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function ed(t,e){return t.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const dv=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ol(t){return t.replace(dv,pv)}const hv=new Map;function pv(t,e){let n=Ze[e];if(n===void 0){const i=hv.get(e);if(i!==void 0)n=Ze[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("Can not resolve #include <"+e+">")}return Ol(n)}const mv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function td(t){return t.replace(mv,_v)}function _v(t,e,n,i){let r="";for(let s=parseInt(e);s<parseInt(n);s++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function nd(t){let e=`precision ${t.precision} float;
	precision ${t.precision} int;
	precision ${t.precision} sampler2D;
	precision ${t.precision} samplerCube;
	precision ${t.precision} sampler3D;
	precision ${t.precision} sampler2DArray;
	precision ${t.precision} sampler2DShadow;
	precision ${t.precision} samplerCubeShadow;
	precision ${t.precision} sampler2DArrayShadow;
	precision ${t.precision} isampler2D;
	precision ${t.precision} isampler3D;
	precision ${t.precision} isamplerCube;
	precision ${t.precision} isampler2DArray;
	precision ${t.precision} usampler2D;
	precision ${t.precision} usampler3D;
	precision ${t.precision} usamplerCube;
	precision ${t.precision} usampler2DArray;
	`;return t.precision==="highp"?e+=`
#define HIGH_PRECISION`:t.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:t.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function gv(t){let e="SHADOWMAP_TYPE_BASIC";return t.shadowMapType===Mh?e="SHADOWMAP_TYPE_PCF":t.shadowMapType===Bm?e="SHADOWMAP_TYPE_PCF_SOFT":t.shadowMapType===oi&&(e="SHADOWMAP_TYPE_VSM"),e}function vv(t){let e="ENVMAP_TYPE_CUBE";if(t.envMap)switch(t.envMapMode){case ns:case is:e="ENVMAP_TYPE_CUBE";break;case Na:e="ENVMAP_TYPE_CUBE_UV";break}return e}function xv(t){let e="ENVMAP_MODE_REFLECTION";if(t.envMap)switch(t.envMapMode){case is:e="ENVMAP_MODE_REFRACTION";break}return e}function bv(t){let e="ENVMAP_BLENDING_NONE";if(t.envMap)switch(t.combine){case Sh:e="ENVMAP_BLENDING_MULTIPLY";break;case r0:e="ENVMAP_BLENDING_MIX";break;case s0:e="ENVMAP_BLENDING_ADD";break}return e}function yv(t){const e=t.envMapCubeUVHeight;if(e===null)return null;const n=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,n),7*16)),texelHeight:i,maxMip:n}}function Mv(t,e,n,i){const r=t.getContext(),s=n.defines;let o=n.vertexShader,a=n.fragmentShader;const c=gv(n),l=vv(n),f=xv(n),u=bv(n),_=yv(n),d=lv(n),v=fv(s),b=r.createProgram();let h,p,A=n.glslVersion?"#version "+n.glslVersion+`
`:"";n.isRawShaderMaterial?(h=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,v].filter(Os).join(`
`),h.length>0&&(h+=`
`),p=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,v].filter(Os).join(`
`),p.length>0&&(p+=`
`)):(h=[nd(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,v,n.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",n.batching?"#define USE_BATCHING":"",n.batchingColor?"#define USE_BATCHING_COLOR":"",n.instancing?"#define USE_INSTANCING":"",n.instancingColor?"#define USE_INSTANCING_COLOR":"",n.instancingMorph?"#define USE_INSTANCING_MORPH":"",n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.map?"#define USE_MAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+f:"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.displacementMap?"#define USE_DISPLACEMENTMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.mapUv?"#define MAP_UV "+n.mapUv:"",n.alphaMapUv?"#define ALPHAMAP_UV "+n.alphaMapUv:"",n.lightMapUv?"#define LIGHTMAP_UV "+n.lightMapUv:"",n.aoMapUv?"#define AOMAP_UV "+n.aoMapUv:"",n.emissiveMapUv?"#define EMISSIVEMAP_UV "+n.emissiveMapUv:"",n.bumpMapUv?"#define BUMPMAP_UV "+n.bumpMapUv:"",n.normalMapUv?"#define NORMALMAP_UV "+n.normalMapUv:"",n.displacementMapUv?"#define DISPLACEMENTMAP_UV "+n.displacementMapUv:"",n.metalnessMapUv?"#define METALNESSMAP_UV "+n.metalnessMapUv:"",n.roughnessMapUv?"#define ROUGHNESSMAP_UV "+n.roughnessMapUv:"",n.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+n.anisotropyMapUv:"",n.clearcoatMapUv?"#define CLEARCOATMAP_UV "+n.clearcoatMapUv:"",n.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+n.clearcoatNormalMapUv:"",n.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+n.clearcoatRoughnessMapUv:"",n.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+n.iridescenceMapUv:"",n.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+n.iridescenceThicknessMapUv:"",n.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+n.sheenColorMapUv:"",n.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+n.sheenRoughnessMapUv:"",n.specularMapUv?"#define SPECULARMAP_UV "+n.specularMapUv:"",n.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+n.specularColorMapUv:"",n.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+n.specularIntensityMapUv:"",n.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+n.transmissionMapUv:"",n.thicknessMapUv?"#define THICKNESSMAP_UV "+n.thicknessMapUv:"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexColors?"#define USE_COLOR":"",n.vertexAlphas?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.flatShading?"#define FLAT_SHADED":"",n.skinning?"#define USE_SKINNING":"",n.morphTargets?"#define USE_MORPHTARGETS":"",n.morphNormals&&n.flatShading===!1?"#define USE_MORPHNORMALS":"",n.morphColors?"#define USE_MORPHCOLORS":"",n.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+n.morphTextureStride:"",n.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+n.morphTargetsCount:"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+c:"",n.sizeAttenuation?"#define USE_SIZEATTENUATION":"",n.numLightProbes>0?"#define USE_LIGHT_PROBES":"",n.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",n.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Os).join(`
`),p=[nd(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,v,n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",n.map?"#define USE_MAP":"",n.matcap?"#define USE_MATCAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+l:"",n.envMap?"#define "+f:"",n.envMap?"#define "+u:"",_?"#define CUBEUV_TEXEL_WIDTH "+_.texelWidth:"",_?"#define CUBEUV_TEXEL_HEIGHT "+_.texelHeight:"",_?"#define CUBEUV_MAX_MIP "+_.maxMip+".0":"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoat?"#define USE_CLEARCOAT":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.dispersion?"#define USE_DISPERSION":"",n.iridescence?"#define USE_IRIDESCENCE":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaTest?"#define USE_ALPHATEST":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.sheen?"#define USE_SHEEN":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexColors||n.instancingColor||n.batchingColor?"#define USE_COLOR":"",n.vertexAlphas?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.gradientMap?"#define USE_GRADIENTMAP":"",n.flatShading?"#define FLAT_SHADED":"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+c:"",n.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",n.numLightProbes>0?"#define USE_LIGHT_PROBES":"",n.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",n.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",n.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",n.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",n.toneMapping!==zi?"#define TONE_MAPPING":"",n.toneMapping!==zi?Ze.tonemapping_pars_fragment:"",n.toneMapping!==zi?av("toneMapping",n.toneMapping):"",n.dithering?"#define DITHERING":"",n.opaque?"#define OPAQUE":"",Ze.colorspace_pars_fragment,ov("linearToOutputTexel",n.outputColorSpace),cv(),n.useDepthPacking?"#define DEPTH_PACKING "+n.depthPacking:"",`
`].filter(Os).join(`
`)),o=Ol(o),o=Qu(o,n),o=ed(o,n),a=Ol(a),a=Qu(a,n),a=ed(a,n),o=td(o),a=td(a),n.isRawShaderMaterial!==!0&&(A=`#version 300 es
`,h=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+h,p=["#define varying in",n.glslVersion===hu?"":"layout(location = 0) out highp vec4 pc_fragColor;",n.glslVersion===hu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const R=A+h+o,m=A+p+a,w=Ku(r,r.VERTEX_SHADER,R),y=Ku(r,r.FRAGMENT_SHADER,m);r.attachShader(b,w),r.attachShader(b,y),n.index0AttributeName!==void 0?r.bindAttribLocation(b,0,n.index0AttributeName):n.morphTargets===!0&&r.bindAttribLocation(b,0,"position"),r.linkProgram(b);function E(S){if(t.debug.checkShaderErrors){const P=r.getProgramInfoLog(b).trim(),F=r.getShaderInfoLog(w).trim(),B=r.getShaderInfoLog(y).trim();let D=!0,U=!0;if(r.getProgramParameter(b,r.LINK_STATUS)===!1)if(D=!1,typeof t.debug.onShaderError=="function")t.debug.onShaderError(r,b,w,y);else{const ae=Ju(r,w,"vertex"),H=Ju(r,y,"fragment");console.error("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(b,r.VALIDATE_STATUS)+`

Material Name: `+S.name+`
Material Type: `+S.type+`

Program Info Log: `+P+`
`+ae+`
`+H)}else P!==""?console.warn("THREE.WebGLProgram: Program Info Log:",P):(F===""||B==="")&&(U=!1);U&&(S.diagnostics={runnable:D,programLog:P,vertexShader:{log:F,prefix:h},fragmentShader:{log:B,prefix:p}})}r.deleteShader(w),r.deleteShader(y),M=new ra(r,b),x=uv(r,b)}let M;this.getUniforms=function(){return M===void 0&&E(this),M};let x;this.getAttributes=function(){return x===void 0&&E(this),x};let g=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return g===!1&&(g=r.getProgramParameter(b,nv)),g},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(b),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=iv++,this.cacheKey=e,this.usedTimes=1,this.program=b,this.vertexShader=w,this.fragmentShader=y,this}let Sv=0;class wv{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const n=e.vertexShader,i=e.fragmentShader,r=this._getShaderStage(n),s=this._getShaderStage(i),o=this._getShaderCacheForMaterial(e);return o.has(r)===!1&&(o.add(r),r.usedTimes++),o.has(s)===!1&&(o.add(s),s.usedTimes++),this}remove(e){const n=this.materialCache.get(e);for(const i of n)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const n=this.materialCache;let i=n.get(e);return i===void 0&&(i=new Set,n.set(e,i)),i}_getShaderStage(e){const n=this.shaderCache;let i=n.get(e);return i===void 0&&(i=new Ev(e),n.set(e,i)),i}}class Ev{constructor(e){this.id=Sv++,this.code=e,this.usedTimes=0}}function Tv(t,e,n,i,r,s,o){const a=new Fh,c=new wv,l=new Set,f=[],u=r.logarithmicDepthBuffer,_=r.vertexTextures;let d=r.precision;const v={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function b(x){return l.add(x),x===0?"uv":`uv${x}`}function h(x,g,S,P,F){const B=P.fog,D=F.geometry,U=x.isMeshStandardMaterial?P.environment:null,ae=(x.isMeshStandardMaterial?n:e).get(x.envMap||U),H=ae&&ae.mapping===Na?ae.image.height:null,J=v[x.type];x.precision!==null&&(d=r.getMaxPrecision(x.precision),d!==x.precision&&console.warn("THREE.WebGLProgram.getParameters:",x.precision,"not supported, using",d,"instead."));const O=D.morphAttributes.position||D.morphAttributes.normal||D.morphAttributes.color,he=O!==void 0?O.length:0;let ee=0;D.morphAttributes.position!==void 0&&(ee=1),D.morphAttributes.normal!==void 0&&(ee=2),D.morphAttributes.color!==void 0&&(ee=3);let X,L,N,q;if(J){const lt=Vn[J];X=lt.vertexShader,L=lt.fragmentShader}else X=x.vertexShader,L=x.fragmentShader,c.update(x),N=c.getVertexShaderID(x),q=c.getFragmentShaderID(x);const W=t.getRenderTarget(),ie=t.state.buffers.depth.getReversed(),ne=F.isInstancedMesh===!0,le=F.isBatchedMesh===!0,xe=!!x.map,Se=!!x.matcap,Ne=!!ae,k=!!x.aoMap,Je=!!x.lightMap,Ce=!!x.bumpMap,Ue=!!x.normalMap,fe=!!x.displacementMap,Re=!!x.emissiveMap,_e=!!x.metalnessMap,I=!!x.roughnessMap,T=x.anisotropy>0,$=x.clearcoat>0,se=x.dispersion>0,re=x.iridescence>0,Q=x.sheen>0,Ae=x.transmission>0,Me=T&&!!x.anisotropyMap,Pe=$&&!!x.clearcoatMap,et=$&&!!x.clearcoatNormalMap,me=$&&!!x.clearcoatRoughnessMap,Ie=re&&!!x.iridescenceMap,Ve=re&&!!x.iridescenceThicknessMap,Xe=Q&&!!x.sheenColorMap,Le=Q&&!!x.sheenRoughnessMap,Qe=!!x.specularMap,Ke=!!x.specularColorMap,_t=!!x.specularIntensityMap,z=Ae&&!!x.transmissionMap,ye=Ae&&!!x.thicknessMap,te=!!x.gradientMap,ue=!!x.alphaMap,Te=x.alphaTest>0,we=!!x.alphaHash,qe=!!x.extensions;let Mt=zi;x.toneMapped&&(W===null||W.isXRRenderTarget===!0)&&(Mt=t.toneMapping);const Gt={shaderID:J,shaderType:x.type,shaderName:x.name,vertexShader:X,fragmentShader:L,defines:x.defines,customVertexShaderID:N,customFragmentShaderID:q,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:d,batching:le,batchingColor:le&&F._colorsTexture!==null,instancing:ne,instancingColor:ne&&F.instanceColor!==null,instancingMorph:ne&&F.morphTexture!==null,supportsVertexTextures:_,outputColorSpace:W===null?t.outputColorSpace:W.isXRRenderTarget===!0?W.texture.colorSpace:fs,alphaToCoverage:!!x.alphaToCoverage,map:xe,matcap:Se,envMap:Ne,envMapMode:Ne&&ae.mapping,envMapCubeUVHeight:H,aoMap:k,lightMap:Je,bumpMap:Ce,normalMap:Ue,displacementMap:_&&fe,emissiveMap:Re,normalMapObjectSpace:Ue&&x.normalMapType===g0,normalMapTangentSpace:Ue&&x.normalMapType===_0,metalnessMap:_e,roughnessMap:I,anisotropy:T,anisotropyMap:Me,clearcoat:$,clearcoatMap:Pe,clearcoatNormalMap:et,clearcoatRoughnessMap:me,dispersion:se,iridescence:re,iridescenceMap:Ie,iridescenceThicknessMap:Ve,sheen:Q,sheenColorMap:Xe,sheenRoughnessMap:Le,specularMap:Qe,specularColorMap:Ke,specularIntensityMap:_t,transmission:Ae,transmissionMap:z,thicknessMap:ye,gradientMap:te,opaque:x.transparent===!1&&x.blending===Xr&&x.alphaToCoverage===!1,alphaMap:ue,alphaTest:Te,alphaHash:we,combine:x.combine,mapUv:xe&&b(x.map.channel),aoMapUv:k&&b(x.aoMap.channel),lightMapUv:Je&&b(x.lightMap.channel),bumpMapUv:Ce&&b(x.bumpMap.channel),normalMapUv:Ue&&b(x.normalMap.channel),displacementMapUv:fe&&b(x.displacementMap.channel),emissiveMapUv:Re&&b(x.emissiveMap.channel),metalnessMapUv:_e&&b(x.metalnessMap.channel),roughnessMapUv:I&&b(x.roughnessMap.channel),anisotropyMapUv:Me&&b(x.anisotropyMap.channel),clearcoatMapUv:Pe&&b(x.clearcoatMap.channel),clearcoatNormalMapUv:et&&b(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:me&&b(x.clearcoatRoughnessMap.channel),iridescenceMapUv:Ie&&b(x.iridescenceMap.channel),iridescenceThicknessMapUv:Ve&&b(x.iridescenceThicknessMap.channel),sheenColorMapUv:Xe&&b(x.sheenColorMap.channel),sheenRoughnessMapUv:Le&&b(x.sheenRoughnessMap.channel),specularMapUv:Qe&&b(x.specularMap.channel),specularColorMapUv:Ke&&b(x.specularColorMap.channel),specularIntensityMapUv:_t&&b(x.specularIntensityMap.channel),transmissionMapUv:z&&b(x.transmissionMap.channel),thicknessMapUv:ye&&b(x.thicknessMap.channel),alphaMapUv:ue&&b(x.alphaMap.channel),vertexTangents:!!D.attributes.tangent&&(Ue||T),vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!D.attributes.color&&D.attributes.color.itemSize===4,pointsUvs:F.isPoints===!0&&!!D.attributes.uv&&(xe||ue),fog:!!B,useFog:x.fog===!0,fogExp2:!!B&&B.isFogExp2,flatShading:x.flatShading===!0,sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:ie,skinning:F.isSkinnedMesh===!0,morphTargets:D.morphAttributes.position!==void 0,morphNormals:D.morphAttributes.normal!==void 0,morphColors:D.morphAttributes.color!==void 0,morphTargetsCount:he,morphTextureStride:ee,numDirLights:g.directional.length,numPointLights:g.point.length,numSpotLights:g.spot.length,numSpotLightMaps:g.spotLightMap.length,numRectAreaLights:g.rectArea.length,numHemiLights:g.hemi.length,numDirLightShadows:g.directionalShadowMap.length,numPointLightShadows:g.pointShadowMap.length,numSpotLightShadows:g.spotShadowMap.length,numSpotLightShadowsWithMaps:g.numSpotLightShadowsWithMaps,numLightProbes:g.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:x.dithering,shadowMapEnabled:t.shadowMap.enabled&&S.length>0,shadowMapType:t.shadowMap.type,toneMapping:Mt,decodeVideoTexture:xe&&x.map.isVideoTexture===!0&&nt.getTransfer(x.map.colorSpace)===ut,decodeVideoTextureEmissive:Re&&x.emissiveMap.isVideoTexture===!0&&nt.getTransfer(x.emissiveMap.colorSpace)===ut,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===Nn,flipSided:x.side===sn,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:qe&&x.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(qe&&x.extensions.multiDraw===!0||le)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return Gt.vertexUv1s=l.has(1),Gt.vertexUv2s=l.has(2),Gt.vertexUv3s=l.has(3),l.clear(),Gt}function p(x){const g=[];if(x.shaderID?g.push(x.shaderID):(g.push(x.customVertexShaderID),g.push(x.customFragmentShaderID)),x.defines!==void 0)for(const S in x.defines)g.push(S),g.push(x.defines[S]);return x.isRawShaderMaterial===!1&&(A(g,x),R(g,x),g.push(t.outputColorSpace)),g.push(x.customProgramCacheKey),g.join()}function A(x,g){x.push(g.precision),x.push(g.outputColorSpace),x.push(g.envMapMode),x.push(g.envMapCubeUVHeight),x.push(g.mapUv),x.push(g.alphaMapUv),x.push(g.lightMapUv),x.push(g.aoMapUv),x.push(g.bumpMapUv),x.push(g.normalMapUv),x.push(g.displacementMapUv),x.push(g.emissiveMapUv),x.push(g.metalnessMapUv),x.push(g.roughnessMapUv),x.push(g.anisotropyMapUv),x.push(g.clearcoatMapUv),x.push(g.clearcoatNormalMapUv),x.push(g.clearcoatRoughnessMapUv),x.push(g.iridescenceMapUv),x.push(g.iridescenceThicknessMapUv),x.push(g.sheenColorMapUv),x.push(g.sheenRoughnessMapUv),x.push(g.specularMapUv),x.push(g.specularColorMapUv),x.push(g.specularIntensityMapUv),x.push(g.transmissionMapUv),x.push(g.thicknessMapUv),x.push(g.combine),x.push(g.fogExp2),x.push(g.sizeAttenuation),x.push(g.morphTargetsCount),x.push(g.morphAttributeCount),x.push(g.numDirLights),x.push(g.numPointLights),x.push(g.numSpotLights),x.push(g.numSpotLightMaps),x.push(g.numHemiLights),x.push(g.numRectAreaLights),x.push(g.numDirLightShadows),x.push(g.numPointLightShadows),x.push(g.numSpotLightShadows),x.push(g.numSpotLightShadowsWithMaps),x.push(g.numLightProbes),x.push(g.shadowMapType),x.push(g.toneMapping),x.push(g.numClippingPlanes),x.push(g.numClipIntersection),x.push(g.depthPacking)}function R(x,g){a.disableAll(),g.supportsVertexTextures&&a.enable(0),g.instancing&&a.enable(1),g.instancingColor&&a.enable(2),g.instancingMorph&&a.enable(3),g.matcap&&a.enable(4),g.envMap&&a.enable(5),g.normalMapObjectSpace&&a.enable(6),g.normalMapTangentSpace&&a.enable(7),g.clearcoat&&a.enable(8),g.iridescence&&a.enable(9),g.alphaTest&&a.enable(10),g.vertexColors&&a.enable(11),g.vertexAlphas&&a.enable(12),g.vertexUv1s&&a.enable(13),g.vertexUv2s&&a.enable(14),g.vertexUv3s&&a.enable(15),g.vertexTangents&&a.enable(16),g.anisotropy&&a.enable(17),g.alphaHash&&a.enable(18),g.batching&&a.enable(19),g.dispersion&&a.enable(20),g.batchingColor&&a.enable(21),x.push(a.mask),a.disableAll(),g.fog&&a.enable(0),g.useFog&&a.enable(1),g.flatShading&&a.enable(2),g.logarithmicDepthBuffer&&a.enable(3),g.reverseDepthBuffer&&a.enable(4),g.skinning&&a.enable(5),g.morphTargets&&a.enable(6),g.morphNormals&&a.enable(7),g.morphColors&&a.enable(8),g.premultipliedAlpha&&a.enable(9),g.shadowMapEnabled&&a.enable(10),g.doubleSided&&a.enable(11),g.flipSided&&a.enable(12),g.useDepthPacking&&a.enable(13),g.dithering&&a.enable(14),g.transmission&&a.enable(15),g.sheen&&a.enable(16),g.opaque&&a.enable(17),g.pointsUvs&&a.enable(18),g.decodeVideoTexture&&a.enable(19),g.decodeVideoTextureEmissive&&a.enable(20),g.alphaToCoverage&&a.enable(21),x.push(a.mask)}function m(x){const g=v[x.type];let S;if(g){const P=Vn[g];S=c_.clone(P.uniforms)}else S=x.uniforms;return S}function w(x,g){let S;for(let P=0,F=f.length;P<F;P++){const B=f[P];if(B.cacheKey===g){S=B,++S.usedTimes;break}}return S===void 0&&(S=new Mv(t,g,x,s),f.push(S)),S}function y(x){if(--x.usedTimes===0){const g=f.indexOf(x);f[g]=f[f.length-1],f.pop(),x.destroy()}}function E(x){c.remove(x)}function M(){c.dispose()}return{getParameters:h,getProgramCacheKey:p,getUniforms:m,acquireProgram:w,releaseProgram:y,releaseShaderCache:E,programs:f,dispose:M}}function Av(){let t=new WeakMap;function e(o){return t.has(o)}function n(o){let a=t.get(o);return a===void 0&&(a={},t.set(o,a)),a}function i(o){t.delete(o)}function r(o,a,c){t.get(o)[a]=c}function s(){t=new WeakMap}return{has:e,get:n,remove:i,update:r,dispose:s}}function Rv(t,e){return t.groupOrder!==e.groupOrder?t.groupOrder-e.groupOrder:t.renderOrder!==e.renderOrder?t.renderOrder-e.renderOrder:t.material.id!==e.material.id?t.material.id-e.material.id:t.z!==e.z?t.z-e.z:t.id-e.id}function id(t,e){return t.groupOrder!==e.groupOrder?t.groupOrder-e.groupOrder:t.renderOrder!==e.renderOrder?t.renderOrder-e.renderOrder:t.z!==e.z?e.z-t.z:t.id-e.id}function rd(){const t=[];let e=0;const n=[],i=[],r=[];function s(){e=0,n.length=0,i.length=0,r.length=0}function o(u,_,d,v,b,h){let p=t[e];return p===void 0?(p={id:u.id,object:u,geometry:_,material:d,groupOrder:v,renderOrder:u.renderOrder,z:b,group:h},t[e]=p):(p.id=u.id,p.object=u,p.geometry=_,p.material=d,p.groupOrder=v,p.renderOrder=u.renderOrder,p.z=b,p.group=h),e++,p}function a(u,_,d,v,b,h){const p=o(u,_,d,v,b,h);d.transmission>0?i.push(p):d.transparent===!0?r.push(p):n.push(p)}function c(u,_,d,v,b,h){const p=o(u,_,d,v,b,h);d.transmission>0?i.unshift(p):d.transparent===!0?r.unshift(p):n.unshift(p)}function l(u,_){n.length>1&&n.sort(u||Rv),i.length>1&&i.sort(_||id),r.length>1&&r.sort(_||id)}function f(){for(let u=e,_=t.length;u<_;u++){const d=t[u];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:n,transmissive:i,transparent:r,init:s,push:a,unshift:c,finish:f,sort:l}}function Cv(){let t=new WeakMap;function e(i,r){const s=t.get(i);let o;return s===void 0?(o=new rd,t.set(i,[o])):r>=s.length?(o=new rd,s.push(o)):o=s[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}function Pv(){const t={};return{get:function(e){if(t[e.id]!==void 0)return t[e.id];let n;switch(e.type){case"DirectionalLight":n={direction:new Z,color:new st};break;case"SpotLight":n={position:new Z,direction:new Z,color:new st,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":n={position:new Z,color:new st,distance:0,decay:0};break;case"HemisphereLight":n={direction:new Z,skyColor:new st,groundColor:new st};break;case"RectAreaLight":n={color:new st,position:new Z,halfWidth:new Z,halfHeight:new Z};break}return t[e.id]=n,n}}}function Iv(){const t={};return{get:function(e){if(t[e.id]!==void 0)return t[e.id];let n;switch(e.type){case"DirectionalLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new pt};break;case"SpotLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new pt};break;case"PointLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new pt,shadowCameraNear:1,shadowCameraFar:1e3};break}return t[e.id]=n,n}}}let Lv=0;function Dv(t,e){return(e.castShadow?2:0)-(t.castShadow?2:0)+(e.map?1:0)-(t.map?1:0)}function Uv(t){const e=new Pv,n=Iv(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)i.probe.push(new Z);const r=new Z,s=new vt,o=new vt;function a(l){let f=0,u=0,_=0;for(let x=0;x<9;x++)i.probe[x].set(0,0,0);let d=0,v=0,b=0,h=0,p=0,A=0,R=0,m=0,w=0,y=0,E=0;l.sort(Dv);for(let x=0,g=l.length;x<g;x++){const S=l[x],P=S.color,F=S.intensity,B=S.distance,D=S.shadow&&S.shadow.map?S.shadow.map.texture:null;if(S.isAmbientLight)f+=P.r*F,u+=P.g*F,_+=P.b*F;else if(S.isLightProbe){for(let U=0;U<9;U++)i.probe[U].addScaledVector(S.sh.coefficients[U],F);E++}else if(S.isDirectionalLight){const U=e.get(S);if(U.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){const ae=S.shadow,H=n.get(S);H.shadowIntensity=ae.intensity,H.shadowBias=ae.bias,H.shadowNormalBias=ae.normalBias,H.shadowRadius=ae.radius,H.shadowMapSize=ae.mapSize,i.directionalShadow[d]=H,i.directionalShadowMap[d]=D,i.directionalShadowMatrix[d]=S.shadow.matrix,A++}i.directional[d]=U,d++}else if(S.isSpotLight){const U=e.get(S);U.position.setFromMatrixPosition(S.matrixWorld),U.color.copy(P).multiplyScalar(F),U.distance=B,U.coneCos=Math.cos(S.angle),U.penumbraCos=Math.cos(S.angle*(1-S.penumbra)),U.decay=S.decay,i.spot[b]=U;const ae=S.shadow;if(S.map&&(i.spotLightMap[w]=S.map,w++,ae.updateMatrices(S),S.castShadow&&y++),i.spotLightMatrix[b]=ae.matrix,S.castShadow){const H=n.get(S);H.shadowIntensity=ae.intensity,H.shadowBias=ae.bias,H.shadowNormalBias=ae.normalBias,H.shadowRadius=ae.radius,H.shadowMapSize=ae.mapSize,i.spotShadow[b]=H,i.spotShadowMap[b]=D,m++}b++}else if(S.isRectAreaLight){const U=e.get(S);U.color.copy(P).multiplyScalar(F),U.halfWidth.set(S.width*.5,0,0),U.halfHeight.set(0,S.height*.5,0),i.rectArea[h]=U,h++}else if(S.isPointLight){const U=e.get(S);if(U.color.copy(S.color).multiplyScalar(S.intensity),U.distance=S.distance,U.decay=S.decay,S.castShadow){const ae=S.shadow,H=n.get(S);H.shadowIntensity=ae.intensity,H.shadowBias=ae.bias,H.shadowNormalBias=ae.normalBias,H.shadowRadius=ae.radius,H.shadowMapSize=ae.mapSize,H.shadowCameraNear=ae.camera.near,H.shadowCameraFar=ae.camera.far,i.pointShadow[v]=H,i.pointShadowMap[v]=D,i.pointShadowMatrix[v]=S.shadow.matrix,R++}i.point[v]=U,v++}else if(S.isHemisphereLight){const U=e.get(S);U.skyColor.copy(S.color).multiplyScalar(F),U.groundColor.copy(S.groundColor).multiplyScalar(F),i.hemi[p]=U,p++}}h>0&&(t.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=be.LTC_FLOAT_1,i.rectAreaLTC2=be.LTC_FLOAT_2):(i.rectAreaLTC1=be.LTC_HALF_1,i.rectAreaLTC2=be.LTC_HALF_2)),i.ambient[0]=f,i.ambient[1]=u,i.ambient[2]=_;const M=i.hash;(M.directionalLength!==d||M.pointLength!==v||M.spotLength!==b||M.rectAreaLength!==h||M.hemiLength!==p||M.numDirectionalShadows!==A||M.numPointShadows!==R||M.numSpotShadows!==m||M.numSpotMaps!==w||M.numLightProbes!==E)&&(i.directional.length=d,i.spot.length=b,i.rectArea.length=h,i.point.length=v,i.hemi.length=p,i.directionalShadow.length=A,i.directionalShadowMap.length=A,i.pointShadow.length=R,i.pointShadowMap.length=R,i.spotShadow.length=m,i.spotShadowMap.length=m,i.directionalShadowMatrix.length=A,i.pointShadowMatrix.length=R,i.spotLightMatrix.length=m+w-y,i.spotLightMap.length=w,i.numSpotLightShadowsWithMaps=y,i.numLightProbes=E,M.directionalLength=d,M.pointLength=v,M.spotLength=b,M.rectAreaLength=h,M.hemiLength=p,M.numDirectionalShadows=A,M.numPointShadows=R,M.numSpotShadows=m,M.numSpotMaps=w,M.numLightProbes=E,i.version=Lv++)}function c(l,f){let u=0,_=0,d=0,v=0,b=0;const h=f.matrixWorldInverse;for(let p=0,A=l.length;p<A;p++){const R=l[p];if(R.isDirectionalLight){const m=i.directional[u];m.direction.setFromMatrixPosition(R.matrixWorld),r.setFromMatrixPosition(R.target.matrixWorld),m.direction.sub(r),m.direction.transformDirection(h),u++}else if(R.isSpotLight){const m=i.spot[d];m.position.setFromMatrixPosition(R.matrixWorld),m.position.applyMatrix4(h),m.direction.setFromMatrixPosition(R.matrixWorld),r.setFromMatrixPosition(R.target.matrixWorld),m.direction.sub(r),m.direction.transformDirection(h),d++}else if(R.isRectAreaLight){const m=i.rectArea[v];m.position.setFromMatrixPosition(R.matrixWorld),m.position.applyMatrix4(h),o.identity(),s.copy(R.matrixWorld),s.premultiply(h),o.extractRotation(s),m.halfWidth.set(R.width*.5,0,0),m.halfHeight.set(0,R.height*.5,0),m.halfWidth.applyMatrix4(o),m.halfHeight.applyMatrix4(o),v++}else if(R.isPointLight){const m=i.point[_];m.position.setFromMatrixPosition(R.matrixWorld),m.position.applyMatrix4(h),_++}else if(R.isHemisphereLight){const m=i.hemi[b];m.direction.setFromMatrixPosition(R.matrixWorld),m.direction.transformDirection(h),b++}}}return{setup:a,setupView:c,state:i}}function sd(t){const e=new Uv(t),n=[],i=[];function r(f){l.camera=f,n.length=0,i.length=0}function s(f){n.push(f)}function o(f){i.push(f)}function a(){e.setup(n)}function c(f){e.setupView(n,f)}const l={lightsArray:n,shadowsArray:i,camera:null,lights:e,transmissionRenderTarget:{}};return{init:r,state:l,setupLights:a,setupLightsView:c,pushLight:s,pushShadow:o}}function Nv(t){let e=new WeakMap;function n(r,s=0){const o=e.get(r);let a;return o===void 0?(a=new sd(t),e.set(r,[a])):s>=o.length?(a=new sd(t),o.push(a)):a=o[s],a}function i(){e=new WeakMap}return{get:n,dispose:i}}class kv extends Oa{static get type(){return"MeshDepthMaterial"}constructor(e){super(),this.isMeshDepthMaterial=!0,this.depthPacking=p0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class Ov extends Oa{static get type(){return"MeshDistanceMaterial"}constructor(e){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}const Fv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Bv=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function zv(t,e,n){let i=new Xh;const r=new pt,s=new pt,o=new wt,a=new kv({depthPacking:m0}),c=new Ov,l={},f=n.maxTextureSize,u={[Vi]:sn,[sn]:Vi,[Nn]:Nn},_=new Wi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new pt},radius:{value:4}},vertexShader:Fv,fragmentShader:Bv}),d=_.clone();d.defines.HORIZONTAL_PASS=1;const v=new vi;v.setAttribute("position",new vn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const b=new rn(v,_),h=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Mh;let p=this.type;this.render=function(y,E,M){if(h.enabled===!1||h.autoUpdate===!1&&h.needsUpdate===!1||y.length===0)return;const x=t.getRenderTarget(),g=t.getActiveCubeFace(),S=t.getActiveMipmapLevel(),P=t.state;P.setBlending(Bi),P.buffers.color.setClear(1,1,1,1),P.buffers.depth.setTest(!0),P.setScissorTest(!1);const F=p!==oi&&this.type===oi,B=p===oi&&this.type!==oi;for(let D=0,U=y.length;D<U;D++){const ae=y[D],H=ae.shadow;if(H===void 0){console.warn("THREE.WebGLShadowMap:",ae,"has no shadow.");continue}if(H.autoUpdate===!1&&H.needsUpdate===!1)continue;r.copy(H.mapSize);const J=H.getFrameExtents();if(r.multiply(J),s.copy(H.mapSize),(r.x>f||r.y>f)&&(r.x>f&&(s.x=Math.floor(f/J.x),r.x=s.x*J.x,H.mapSize.x=s.x),r.y>f&&(s.y=Math.floor(f/J.y),r.y=s.y*J.y,H.mapSize.y=s.y)),H.map===null||F===!0||B===!0){const he=this.type!==oi?{minFilter:_n,magFilter:_n}:{};H.map!==null&&H.map.dispose(),H.map=new hr(r.x,r.y,he),H.map.texture.name=ae.name+".shadowMap",H.camera.updateProjectionMatrix()}t.setRenderTarget(H.map),t.clear();const O=H.getViewportCount();for(let he=0;he<O;he++){const ee=H.getViewport(he);o.set(s.x*ee.x,s.y*ee.y,s.x*ee.z,s.y*ee.w),P.viewport(o),H.updateMatrices(ae,he),i=H.getFrustum(),m(E,M,H.camera,ae,this.type)}H.isPointLightShadow!==!0&&this.type===oi&&A(H,M),H.needsUpdate=!1}p=this.type,h.needsUpdate=!1,t.setRenderTarget(x,g,S)};function A(y,E){const M=e.update(b);_.defines.VSM_SAMPLES!==y.blurSamples&&(_.defines.VSM_SAMPLES=y.blurSamples,d.defines.VSM_SAMPLES=y.blurSamples,_.needsUpdate=!0,d.needsUpdate=!0),y.mapPass===null&&(y.mapPass=new hr(r.x,r.y)),_.uniforms.shadow_pass.value=y.map.texture,_.uniforms.resolution.value=y.mapSize,_.uniforms.radius.value=y.radius,t.setRenderTarget(y.mapPass),t.clear(),t.renderBufferDirect(E,null,M,_,b,null),d.uniforms.shadow_pass.value=y.mapPass.texture,d.uniforms.resolution.value=y.mapSize,d.uniforms.radius.value=y.radius,t.setRenderTarget(y.map),t.clear(),t.renderBufferDirect(E,null,M,d,b,null)}function R(y,E,M,x){let g=null;const S=M.isPointLight===!0?y.customDistanceMaterial:y.customDepthMaterial;if(S!==void 0)g=S;else if(g=M.isPointLight===!0?c:a,t.localClippingEnabled&&E.clipShadows===!0&&Array.isArray(E.clippingPlanes)&&E.clippingPlanes.length!==0||E.displacementMap&&E.displacementScale!==0||E.alphaMap&&E.alphaTest>0||E.map&&E.alphaTest>0){const P=g.uuid,F=E.uuid;let B=l[P];B===void 0&&(B={},l[P]=B);let D=B[F];D===void 0&&(D=g.clone(),B[F]=D,E.addEventListener("dispose",w)),g=D}if(g.visible=E.visible,g.wireframe=E.wireframe,x===oi?g.side=E.shadowSide!==null?E.shadowSide:E.side:g.side=E.shadowSide!==null?E.shadowSide:u[E.side],g.alphaMap=E.alphaMap,g.alphaTest=E.alphaTest,g.map=E.map,g.clipShadows=E.clipShadows,g.clippingPlanes=E.clippingPlanes,g.clipIntersection=E.clipIntersection,g.displacementMap=E.displacementMap,g.displacementScale=E.displacementScale,g.displacementBias=E.displacementBias,g.wireframeLinewidth=E.wireframeLinewidth,g.linewidth=E.linewidth,M.isPointLight===!0&&g.isMeshDistanceMaterial===!0){const P=t.properties.get(g);P.light=M}return g}function m(y,E,M,x,g){if(y.visible===!1)return;if(y.layers.test(E.layers)&&(y.isMesh||y.isLine||y.isPoints)&&(y.castShadow||y.receiveShadow&&g===oi)&&(!y.frustumCulled||i.intersectsObject(y))){y.modelViewMatrix.multiplyMatrices(M.matrixWorldInverse,y.matrixWorld);const F=e.update(y),B=y.material;if(Array.isArray(B)){const D=F.groups;for(let U=0,ae=D.length;U<ae;U++){const H=D[U],J=B[H.materialIndex];if(J&&J.visible){const O=R(y,J,x,g);y.onBeforeShadow(t,y,E,M,F,O,H),t.renderBufferDirect(M,null,F,O,y,H),y.onAfterShadow(t,y,E,M,F,O,H)}}}else if(B.visible){const D=R(y,B,x,g);y.onBeforeShadow(t,y,E,M,F,D,null),t.renderBufferDirect(M,null,F,D,y,null),y.onAfterShadow(t,y,E,M,F,D,null)}}const P=y.children;for(let F=0,B=P.length;F<B;F++)m(P[F],E,M,x,g)}function w(y){y.target.removeEventListener("dispose",w);for(const M in l){const x=l[M],g=y.target.uuid;g in x&&(x[g].dispose(),delete x[g])}}}const Hv={[tl]:nl,[il]:ol,[rl]:al,[ts]:sl,[nl]:tl,[ol]:il,[al]:rl,[sl]:ts};function Gv(t,e){function n(){let z=!1;const ye=new wt;let te=null;const ue=new wt(0,0,0,0);return{setMask:function(Te){te!==Te&&!z&&(t.colorMask(Te,Te,Te,Te),te=Te)},setLocked:function(Te){z=Te},setClear:function(Te,we,qe,Mt,Gt){Gt===!0&&(Te*=Mt,we*=Mt,qe*=Mt),ye.set(Te,we,qe,Mt),ue.equals(ye)===!1&&(t.clearColor(Te,we,qe,Mt),ue.copy(ye))},reset:function(){z=!1,te=null,ue.set(-1,0,0,0)}}}function i(){let z=!1,ye=!1,te=null,ue=null,Te=null;return{setReversed:function(we){if(ye!==we){const qe=e.get("EXT_clip_control");ye?qe.clipControlEXT(qe.LOWER_LEFT_EXT,qe.ZERO_TO_ONE_EXT):qe.clipControlEXT(qe.LOWER_LEFT_EXT,qe.NEGATIVE_ONE_TO_ONE_EXT);const Mt=Te;Te=null,this.setClear(Mt)}ye=we},getReversed:function(){return ye},setTest:function(we){we?W(t.DEPTH_TEST):ie(t.DEPTH_TEST)},setMask:function(we){te!==we&&!z&&(t.depthMask(we),te=we)},setFunc:function(we){if(ye&&(we=Hv[we]),ue!==we){switch(we){case tl:t.depthFunc(t.NEVER);break;case nl:t.depthFunc(t.ALWAYS);break;case il:t.depthFunc(t.LESS);break;case ts:t.depthFunc(t.LEQUAL);break;case rl:t.depthFunc(t.EQUAL);break;case sl:t.depthFunc(t.GEQUAL);break;case ol:t.depthFunc(t.GREATER);break;case al:t.depthFunc(t.NOTEQUAL);break;default:t.depthFunc(t.LEQUAL)}ue=we}},setLocked:function(we){z=we},setClear:function(we){Te!==we&&(ye&&(we=1-we),t.clearDepth(we),Te=we)},reset:function(){z=!1,te=null,ue=null,Te=null,ye=!1}}}function r(){let z=!1,ye=null,te=null,ue=null,Te=null,we=null,qe=null,Mt=null,Gt=null;return{setTest:function(lt){z||(lt?W(t.STENCIL_TEST):ie(t.STENCIL_TEST))},setMask:function(lt){ye!==lt&&!z&&(t.stencilMask(lt),ye=lt)},setFunc:function(lt,Cn,jn){(te!==lt||ue!==Cn||Te!==jn)&&(t.stencilFunc(lt,Cn,jn),te=lt,ue=Cn,Te=jn)},setOp:function(lt,Cn,jn){(we!==lt||qe!==Cn||Mt!==jn)&&(t.stencilOp(lt,Cn,jn),we=lt,qe=Cn,Mt=jn)},setLocked:function(lt){z=lt},setClear:function(lt){Gt!==lt&&(t.clearStencil(lt),Gt=lt)},reset:function(){z=!1,ye=null,te=null,ue=null,Te=null,we=null,qe=null,Mt=null,Gt=null}}}const s=new n,o=new i,a=new r,c=new WeakMap,l=new WeakMap;let f={},u={},_=new WeakMap,d=[],v=null,b=!1,h=null,p=null,A=null,R=null,m=null,w=null,y=null,E=new st(0,0,0),M=0,x=!1,g=null,S=null,P=null,F=null,B=null;const D=t.getParameter(t.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let U=!1,ae=0;const H=t.getParameter(t.VERSION);H.indexOf("WebGL")!==-1?(ae=parseFloat(/^WebGL (\d)/.exec(H)[1]),U=ae>=1):H.indexOf("OpenGL ES")!==-1&&(ae=parseFloat(/^OpenGL ES (\d)/.exec(H)[1]),U=ae>=2);let J=null,O={};const he=t.getParameter(t.SCISSOR_BOX),ee=t.getParameter(t.VIEWPORT),X=new wt().fromArray(he),L=new wt().fromArray(ee);function N(z,ye,te,ue){const Te=new Uint8Array(4),we=t.createTexture();t.bindTexture(z,we),t.texParameteri(z,t.TEXTURE_MIN_FILTER,t.NEAREST),t.texParameteri(z,t.TEXTURE_MAG_FILTER,t.NEAREST);for(let qe=0;qe<te;qe++)z===t.TEXTURE_3D||z===t.TEXTURE_2D_ARRAY?t.texImage3D(ye,0,t.RGBA,1,1,ue,0,t.RGBA,t.UNSIGNED_BYTE,Te):t.texImage2D(ye+qe,0,t.RGBA,1,1,0,t.RGBA,t.UNSIGNED_BYTE,Te);return we}const q={};q[t.TEXTURE_2D]=N(t.TEXTURE_2D,t.TEXTURE_2D,1),q[t.TEXTURE_CUBE_MAP]=N(t.TEXTURE_CUBE_MAP,t.TEXTURE_CUBE_MAP_POSITIVE_X,6),q[t.TEXTURE_2D_ARRAY]=N(t.TEXTURE_2D_ARRAY,t.TEXTURE_2D_ARRAY,1,1),q[t.TEXTURE_3D]=N(t.TEXTURE_3D,t.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),a.setClear(0),W(t.DEPTH_TEST),o.setFunc(ts),Ce(!1),Ue(au),W(t.CULL_FACE),k(Bi);function W(z){f[z]!==!0&&(t.enable(z),f[z]=!0)}function ie(z){f[z]!==!1&&(t.disable(z),f[z]=!1)}function ne(z,ye){return u[z]!==ye?(t.bindFramebuffer(z,ye),u[z]=ye,z===t.DRAW_FRAMEBUFFER&&(u[t.FRAMEBUFFER]=ye),z===t.FRAMEBUFFER&&(u[t.DRAW_FRAMEBUFFER]=ye),!0):!1}function le(z,ye){let te=d,ue=!1;if(z){te=_.get(ye),te===void 0&&(te=[],_.set(ye,te));const Te=z.textures;if(te.length!==Te.length||te[0]!==t.COLOR_ATTACHMENT0){for(let we=0,qe=Te.length;we<qe;we++)te[we]=t.COLOR_ATTACHMENT0+we;te.length=Te.length,ue=!0}}else te[0]!==t.BACK&&(te[0]=t.BACK,ue=!0);ue&&t.drawBuffers(te)}function xe(z){return v!==z?(t.useProgram(z),v=z,!0):!1}const Se={[rr]:t.FUNC_ADD,[Hm]:t.FUNC_SUBTRACT,[Gm]:t.FUNC_REVERSE_SUBTRACT};Se[Vm]=t.MIN,Se[Wm]=t.MAX;const Ne={[Xm]:t.ZERO,[$m]:t.ONE,[qm]:t.SRC_COLOR,[Qc]:t.SRC_ALPHA,[Qm]:t.SRC_ALPHA_SATURATE,[Zm]:t.DST_COLOR,[jm]:t.DST_ALPHA,[Ym]:t.ONE_MINUS_SRC_COLOR,[el]:t.ONE_MINUS_SRC_ALPHA,[Jm]:t.ONE_MINUS_DST_COLOR,[Km]:t.ONE_MINUS_DST_ALPHA,[e0]:t.CONSTANT_COLOR,[t0]:t.ONE_MINUS_CONSTANT_COLOR,[n0]:t.CONSTANT_ALPHA,[i0]:t.ONE_MINUS_CONSTANT_ALPHA};function k(z,ye,te,ue,Te,we,qe,Mt,Gt,lt){if(z===Bi){b===!0&&(ie(t.BLEND),b=!1);return}if(b===!1&&(W(t.BLEND),b=!0),z!==zm){if(z!==h||lt!==x){if((p!==rr||m!==rr)&&(t.blendEquation(t.FUNC_ADD),p=rr,m=rr),lt)switch(z){case Xr:t.blendFuncSeparate(t.ONE,t.ONE_MINUS_SRC_ALPHA,t.ONE,t.ONE_MINUS_SRC_ALPHA);break;case cu:t.blendFunc(t.ONE,t.ONE);break;case lu:t.blendFuncSeparate(t.ZERO,t.ONE_MINUS_SRC_COLOR,t.ZERO,t.ONE);break;case fu:t.blendFuncSeparate(t.ZERO,t.SRC_COLOR,t.ZERO,t.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",z);break}else switch(z){case Xr:t.blendFuncSeparate(t.SRC_ALPHA,t.ONE_MINUS_SRC_ALPHA,t.ONE,t.ONE_MINUS_SRC_ALPHA);break;case cu:t.blendFunc(t.SRC_ALPHA,t.ONE);break;case lu:t.blendFuncSeparate(t.ZERO,t.ONE_MINUS_SRC_COLOR,t.ZERO,t.ONE);break;case fu:t.blendFunc(t.ZERO,t.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",z);break}A=null,R=null,w=null,y=null,E.set(0,0,0),M=0,h=z,x=lt}return}Te=Te||ye,we=we||te,qe=qe||ue,(ye!==p||Te!==m)&&(t.blendEquationSeparate(Se[ye],Se[Te]),p=ye,m=Te),(te!==A||ue!==R||we!==w||qe!==y)&&(t.blendFuncSeparate(Ne[te],Ne[ue],Ne[we],Ne[qe]),A=te,R=ue,w=we,y=qe),(Mt.equals(E)===!1||Gt!==M)&&(t.blendColor(Mt.r,Mt.g,Mt.b,Gt),E.copy(Mt),M=Gt),h=z,x=!1}function Je(z,ye){z.side===Nn?ie(t.CULL_FACE):W(t.CULL_FACE);let te=z.side===sn;ye&&(te=!te),Ce(te),z.blending===Xr&&z.transparent===!1?k(Bi):k(z.blending,z.blendEquation,z.blendSrc,z.blendDst,z.blendEquationAlpha,z.blendSrcAlpha,z.blendDstAlpha,z.blendColor,z.blendAlpha,z.premultipliedAlpha),o.setFunc(z.depthFunc),o.setTest(z.depthTest),o.setMask(z.depthWrite),s.setMask(z.colorWrite);const ue=z.stencilWrite;a.setTest(ue),ue&&(a.setMask(z.stencilWriteMask),a.setFunc(z.stencilFunc,z.stencilRef,z.stencilFuncMask),a.setOp(z.stencilFail,z.stencilZFail,z.stencilZPass)),Re(z.polygonOffset,z.polygonOffsetFactor,z.polygonOffsetUnits),z.alphaToCoverage===!0?W(t.SAMPLE_ALPHA_TO_COVERAGE):ie(t.SAMPLE_ALPHA_TO_COVERAGE)}function Ce(z){g!==z&&(z?t.frontFace(t.CW):t.frontFace(t.CCW),g=z)}function Ue(z){z!==Om?(W(t.CULL_FACE),z!==S&&(z===au?t.cullFace(t.BACK):z===Fm?t.cullFace(t.FRONT):t.cullFace(t.FRONT_AND_BACK))):ie(t.CULL_FACE),S=z}function fe(z){z!==P&&(U&&t.lineWidth(z),P=z)}function Re(z,ye,te){z?(W(t.POLYGON_OFFSET_FILL),(F!==ye||B!==te)&&(t.polygonOffset(ye,te),F=ye,B=te)):ie(t.POLYGON_OFFSET_FILL)}function _e(z){z?W(t.SCISSOR_TEST):ie(t.SCISSOR_TEST)}function I(z){z===void 0&&(z=t.TEXTURE0+D-1),J!==z&&(t.activeTexture(z),J=z)}function T(z,ye,te){te===void 0&&(J===null?te=t.TEXTURE0+D-1:te=J);let ue=O[te];ue===void 0&&(ue={type:void 0,texture:void 0},O[te]=ue),(ue.type!==z||ue.texture!==ye)&&(J!==te&&(t.activeTexture(te),J=te),t.bindTexture(z,ye||q[z]),ue.type=z,ue.texture=ye)}function $(){const z=O[J];z!==void 0&&z.type!==void 0&&(t.bindTexture(z.type,null),z.type=void 0,z.texture=void 0)}function se(){try{t.compressedTexImage2D.apply(t,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function re(){try{t.compressedTexImage3D.apply(t,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Q(){try{t.texSubImage2D.apply(t,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Ae(){try{t.texSubImage3D.apply(t,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Me(){try{t.compressedTexSubImage2D.apply(t,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Pe(){try{t.compressedTexSubImage3D.apply(t,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function et(){try{t.texStorage2D.apply(t,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function me(){try{t.texStorage3D.apply(t,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Ie(){try{t.texImage2D.apply(t,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Ve(){try{t.texImage3D.apply(t,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Xe(z){X.equals(z)===!1&&(t.scissor(z.x,z.y,z.z,z.w),X.copy(z))}function Le(z){L.equals(z)===!1&&(t.viewport(z.x,z.y,z.z,z.w),L.copy(z))}function Qe(z,ye){let te=l.get(ye);te===void 0&&(te=new WeakMap,l.set(ye,te));let ue=te.get(z);ue===void 0&&(ue=t.getUniformBlockIndex(ye,z.name),te.set(z,ue))}function Ke(z,ye){const ue=l.get(ye).get(z);c.get(ye)!==ue&&(t.uniformBlockBinding(ye,ue,z.__bindingPointIndex),c.set(ye,ue))}function _t(){t.disable(t.BLEND),t.disable(t.CULL_FACE),t.disable(t.DEPTH_TEST),t.disable(t.POLYGON_OFFSET_FILL),t.disable(t.SCISSOR_TEST),t.disable(t.STENCIL_TEST),t.disable(t.SAMPLE_ALPHA_TO_COVERAGE),t.blendEquation(t.FUNC_ADD),t.blendFunc(t.ONE,t.ZERO),t.blendFuncSeparate(t.ONE,t.ZERO,t.ONE,t.ZERO),t.blendColor(0,0,0,0),t.colorMask(!0,!0,!0,!0),t.clearColor(0,0,0,0),t.depthMask(!0),t.depthFunc(t.LESS),o.setReversed(!1),t.clearDepth(1),t.stencilMask(4294967295),t.stencilFunc(t.ALWAYS,0,4294967295),t.stencilOp(t.KEEP,t.KEEP,t.KEEP),t.clearStencil(0),t.cullFace(t.BACK),t.frontFace(t.CCW),t.polygonOffset(0,0),t.activeTexture(t.TEXTURE0),t.bindFramebuffer(t.FRAMEBUFFER,null),t.bindFramebuffer(t.DRAW_FRAMEBUFFER,null),t.bindFramebuffer(t.READ_FRAMEBUFFER,null),t.useProgram(null),t.lineWidth(1),t.scissor(0,0,t.canvas.width,t.canvas.height),t.viewport(0,0,t.canvas.width,t.canvas.height),f={},J=null,O={},u={},_=new WeakMap,d=[],v=null,b=!1,h=null,p=null,A=null,R=null,m=null,w=null,y=null,E=new st(0,0,0),M=0,x=!1,g=null,S=null,P=null,F=null,B=null,X.set(0,0,t.canvas.width,t.canvas.height),L.set(0,0,t.canvas.width,t.canvas.height),s.reset(),o.reset(),a.reset()}return{buffers:{color:s,depth:o,stencil:a},enable:W,disable:ie,bindFramebuffer:ne,drawBuffers:le,useProgram:xe,setBlending:k,setMaterial:Je,setFlipSided:Ce,setCullFace:Ue,setLineWidth:fe,setPolygonOffset:Re,setScissorTest:_e,activeTexture:I,bindTexture:T,unbindTexture:$,compressedTexImage2D:se,compressedTexImage3D:re,texImage2D:Ie,texImage3D:Ve,updateUBOMapping:Qe,uniformBlockBinding:Ke,texStorage2D:et,texStorage3D:me,texSubImage2D:Q,texSubImage3D:Ae,compressedTexSubImage2D:Me,compressedTexSubImage3D:Pe,scissor:Xe,viewport:Le,reset:_t}}function od(t,e,n,i){const r=Vv(i);switch(n){case Rh:return t*e;case Ph:return t*e;case Ih:return t*e*2;case mf:return t*e/r.components*r.byteLength;case _f:return t*e/r.components*r.byteLength;case Lh:return t*e*2/r.components*r.byteLength;case gf:return t*e*2/r.components*r.byteLength;case Ch:return t*e*3/r.components*r.byteLength;case On:return t*e*4/r.components*r.byteLength;case vf:return t*e*4/r.components*r.byteLength;case Qo:case ea:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*8;case ta:case na:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*16;case dl:case pl:return Math.max(t,16)*Math.max(e,8)/4;case ul:case hl:return Math.max(t,8)*Math.max(e,8)/2;case ml:case _l:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*8;case gl:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*16;case vl:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*16;case xl:return Math.floor((t+4)/5)*Math.floor((e+3)/4)*16;case bl:return Math.floor((t+4)/5)*Math.floor((e+4)/5)*16;case yl:return Math.floor((t+5)/6)*Math.floor((e+4)/5)*16;case Ml:return Math.floor((t+5)/6)*Math.floor((e+5)/6)*16;case Sl:return Math.floor((t+7)/8)*Math.floor((e+4)/5)*16;case wl:return Math.floor((t+7)/8)*Math.floor((e+5)/6)*16;case El:return Math.floor((t+7)/8)*Math.floor((e+7)/8)*16;case Tl:return Math.floor((t+9)/10)*Math.floor((e+4)/5)*16;case Al:return Math.floor((t+9)/10)*Math.floor((e+5)/6)*16;case Rl:return Math.floor((t+9)/10)*Math.floor((e+7)/8)*16;case Cl:return Math.floor((t+9)/10)*Math.floor((e+9)/10)*16;case Pl:return Math.floor((t+11)/12)*Math.floor((e+9)/10)*16;case Il:return Math.floor((t+11)/12)*Math.floor((e+11)/12)*16;case ia:case Ll:case Dl:return Math.ceil(t/4)*Math.ceil(e/4)*16;case Dh:case Ul:return Math.ceil(t/4)*Math.ceil(e/4)*8;case Nl:case kl:return Math.ceil(t/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${n} format.`)}function Vv(t){switch(t){case pi:case Eh:return{byteLength:1,components:1};case Ks:case Th:case oo:return{byteLength:2,components:1};case hf:case pf:return{byteLength:2,components:4};case dr:case df:case $n:return{byteLength:4,components:1};case Ah:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${t}.`)}function Wv(t,e,n,i,r,s,o){const a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new pt,f=new WeakMap;let u;const _=new WeakMap;let d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function v(I,T){return d?new OffscreenCanvas(I,T):_a("canvas")}function b(I,T,$){let se=1;const re=_e(I);if((re.width>$||re.height>$)&&(se=$/Math.max(re.width,re.height)),se<1)if(typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&I instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&I instanceof ImageBitmap||typeof VideoFrame<"u"&&I instanceof VideoFrame){const Q=Math.floor(se*re.width),Ae=Math.floor(se*re.height);u===void 0&&(u=v(Q,Ae));const Me=T?v(Q,Ae):u;return Me.width=Q,Me.height=Ae,Me.getContext("2d").drawImage(I,0,0,Q,Ae),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+re.width+"x"+re.height+") to ("+Q+"x"+Ae+")."),Me}else return"data"in I&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+re.width+"x"+re.height+")."),I;return I}function h(I){return I.generateMipmaps}function p(I){t.generateMipmap(I)}function A(I){return I.isWebGLCubeRenderTarget?t.TEXTURE_CUBE_MAP:I.isWebGL3DRenderTarget?t.TEXTURE_3D:I.isWebGLArrayRenderTarget||I.isCompressedArrayTexture?t.TEXTURE_2D_ARRAY:t.TEXTURE_2D}function R(I,T,$,se,re=!1){if(I!==null){if(t[I]!==void 0)return t[I];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+I+"'")}let Q=T;if(T===t.RED&&($===t.FLOAT&&(Q=t.R32F),$===t.HALF_FLOAT&&(Q=t.R16F),$===t.UNSIGNED_BYTE&&(Q=t.R8)),T===t.RED_INTEGER&&($===t.UNSIGNED_BYTE&&(Q=t.R8UI),$===t.UNSIGNED_SHORT&&(Q=t.R16UI),$===t.UNSIGNED_INT&&(Q=t.R32UI),$===t.BYTE&&(Q=t.R8I),$===t.SHORT&&(Q=t.R16I),$===t.INT&&(Q=t.R32I)),T===t.RG&&($===t.FLOAT&&(Q=t.RG32F),$===t.HALF_FLOAT&&(Q=t.RG16F),$===t.UNSIGNED_BYTE&&(Q=t.RG8)),T===t.RG_INTEGER&&($===t.UNSIGNED_BYTE&&(Q=t.RG8UI),$===t.UNSIGNED_SHORT&&(Q=t.RG16UI),$===t.UNSIGNED_INT&&(Q=t.RG32UI),$===t.BYTE&&(Q=t.RG8I),$===t.SHORT&&(Q=t.RG16I),$===t.INT&&(Q=t.RG32I)),T===t.RGB_INTEGER&&($===t.UNSIGNED_BYTE&&(Q=t.RGB8UI),$===t.UNSIGNED_SHORT&&(Q=t.RGB16UI),$===t.UNSIGNED_INT&&(Q=t.RGB32UI),$===t.BYTE&&(Q=t.RGB8I),$===t.SHORT&&(Q=t.RGB16I),$===t.INT&&(Q=t.RGB32I)),T===t.RGBA_INTEGER&&($===t.UNSIGNED_BYTE&&(Q=t.RGBA8UI),$===t.UNSIGNED_SHORT&&(Q=t.RGBA16UI),$===t.UNSIGNED_INT&&(Q=t.RGBA32UI),$===t.BYTE&&(Q=t.RGBA8I),$===t.SHORT&&(Q=t.RGBA16I),$===t.INT&&(Q=t.RGBA32I)),T===t.RGB&&$===t.UNSIGNED_INT_5_9_9_9_REV&&(Q=t.RGB9_E5),T===t.RGBA){const Ae=re?ka:nt.getTransfer(se);$===t.FLOAT&&(Q=t.RGBA32F),$===t.HALF_FLOAT&&(Q=t.RGBA16F),$===t.UNSIGNED_BYTE&&(Q=Ae===ut?t.SRGB8_ALPHA8:t.RGBA8),$===t.UNSIGNED_SHORT_4_4_4_4&&(Q=t.RGBA4),$===t.UNSIGNED_SHORT_5_5_5_1&&(Q=t.RGB5_A1)}return(Q===t.R16F||Q===t.R32F||Q===t.RG16F||Q===t.RG32F||Q===t.RGBA16F||Q===t.RGBA32F)&&e.get("EXT_color_buffer_float"),Q}function m(I,T){let $;return I?T===null||T===dr||T===rs?$=t.DEPTH24_STENCIL8:T===$n?$=t.DEPTH32F_STENCIL8:T===Ks&&($=t.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===dr||T===rs?$=t.DEPTH_COMPONENT24:T===$n?$=t.DEPTH_COMPONENT32F:T===Ks&&($=t.DEPTH_COMPONENT16),$}function w(I,T){return h(I)===!0||I.isFramebufferTexture&&I.minFilter!==_n&&I.minFilter!==Xn?Math.log2(Math.max(T.width,T.height))+1:I.mipmaps!==void 0&&I.mipmaps.length>0?I.mipmaps.length:I.isCompressedTexture&&Array.isArray(I.image)?T.mipmaps.length:1}function y(I){const T=I.target;T.removeEventListener("dispose",y),M(T),T.isVideoTexture&&f.delete(T)}function E(I){const T=I.target;T.removeEventListener("dispose",E),g(T)}function M(I){const T=i.get(I);if(T.__webglInit===void 0)return;const $=I.source,se=_.get($);if(se){const re=se[T.__cacheKey];re.usedTimes--,re.usedTimes===0&&x(I),Object.keys(se).length===0&&_.delete($)}i.remove(I)}function x(I){const T=i.get(I);t.deleteTexture(T.__webglTexture);const $=I.source,se=_.get($);delete se[T.__cacheKey],o.memory.textures--}function g(I){const T=i.get(I);if(I.depthTexture&&(I.depthTexture.dispose(),i.remove(I.depthTexture)),I.isWebGLCubeRenderTarget)for(let se=0;se<6;se++){if(Array.isArray(T.__webglFramebuffer[se]))for(let re=0;re<T.__webglFramebuffer[se].length;re++)t.deleteFramebuffer(T.__webglFramebuffer[se][re]);else t.deleteFramebuffer(T.__webglFramebuffer[se]);T.__webglDepthbuffer&&t.deleteRenderbuffer(T.__webglDepthbuffer[se])}else{if(Array.isArray(T.__webglFramebuffer))for(let se=0;se<T.__webglFramebuffer.length;se++)t.deleteFramebuffer(T.__webglFramebuffer[se]);else t.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&t.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&t.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let se=0;se<T.__webglColorRenderbuffer.length;se++)T.__webglColorRenderbuffer[se]&&t.deleteRenderbuffer(T.__webglColorRenderbuffer[se]);T.__webglDepthRenderbuffer&&t.deleteRenderbuffer(T.__webglDepthRenderbuffer)}const $=I.textures;for(let se=0,re=$.length;se<re;se++){const Q=i.get($[se]);Q.__webglTexture&&(t.deleteTexture(Q.__webglTexture),o.memory.textures--),i.remove($[se])}i.remove(I)}let S=0;function P(){S=0}function F(){const I=S;return I>=r.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+I+" texture units while this GPU supports only "+r.maxTextures),S+=1,I}function B(I){const T=[];return T.push(I.wrapS),T.push(I.wrapT),T.push(I.wrapR||0),T.push(I.magFilter),T.push(I.minFilter),T.push(I.anisotropy),T.push(I.internalFormat),T.push(I.format),T.push(I.type),T.push(I.generateMipmaps),T.push(I.premultiplyAlpha),T.push(I.flipY),T.push(I.unpackAlignment),T.push(I.colorSpace),T.join()}function D(I,T){const $=i.get(I);if(I.isVideoTexture&&fe(I),I.isRenderTargetTexture===!1&&I.version>0&&$.__version!==I.version){const se=I.image;if(se===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(se.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{L($,I,T);return}}n.bindTexture(t.TEXTURE_2D,$.__webglTexture,t.TEXTURE0+T)}function U(I,T){const $=i.get(I);if(I.version>0&&$.__version!==I.version){L($,I,T);return}n.bindTexture(t.TEXTURE_2D_ARRAY,$.__webglTexture,t.TEXTURE0+T)}function ae(I,T){const $=i.get(I);if(I.version>0&&$.__version!==I.version){L($,I,T);return}n.bindTexture(t.TEXTURE_3D,$.__webglTexture,t.TEXTURE0+T)}function H(I,T){const $=i.get(I);if(I.version>0&&$.__version!==I.version){N($,I,T);return}n.bindTexture(t.TEXTURE_CUBE_MAP,$.__webglTexture,t.TEXTURE0+T)}const J={[pa]:t.REPEAT,[or]:t.CLAMP_TO_EDGE,[fl]:t.MIRRORED_REPEAT},O={[_n]:t.NEAREST,[h0]:t.NEAREST_MIPMAP_NEAREST,[vo]:t.NEAREST_MIPMAP_LINEAR,[Xn]:t.LINEAR,[Za]:t.LINEAR_MIPMAP_NEAREST,[ar]:t.LINEAR_MIPMAP_LINEAR},he={[v0]:t.NEVER,[w0]:t.ALWAYS,[x0]:t.LESS,[Uh]:t.LEQUAL,[b0]:t.EQUAL,[S0]:t.GEQUAL,[y0]:t.GREATER,[M0]:t.NOTEQUAL};function ee(I,T){if(T.type===$n&&e.has("OES_texture_float_linear")===!1&&(T.magFilter===Xn||T.magFilter===Za||T.magFilter===vo||T.magFilter===ar||T.minFilter===Xn||T.minFilter===Za||T.minFilter===vo||T.minFilter===ar)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),t.texParameteri(I,t.TEXTURE_WRAP_S,J[T.wrapS]),t.texParameteri(I,t.TEXTURE_WRAP_T,J[T.wrapT]),(I===t.TEXTURE_3D||I===t.TEXTURE_2D_ARRAY)&&t.texParameteri(I,t.TEXTURE_WRAP_R,J[T.wrapR]),t.texParameteri(I,t.TEXTURE_MAG_FILTER,O[T.magFilter]),t.texParameteri(I,t.TEXTURE_MIN_FILTER,O[T.minFilter]),T.compareFunction&&(t.texParameteri(I,t.TEXTURE_COMPARE_MODE,t.COMPARE_REF_TO_TEXTURE),t.texParameteri(I,t.TEXTURE_COMPARE_FUNC,he[T.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===_n||T.minFilter!==vo&&T.minFilter!==ar||T.type===$n&&e.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||i.get(T).__currentAnisotropy){const $=e.get("EXT_texture_filter_anisotropic");t.texParameterf(I,$.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,r.getMaxAnisotropy())),i.get(T).__currentAnisotropy=T.anisotropy}}}function X(I,T){let $=!1;I.__webglInit===void 0&&(I.__webglInit=!0,T.addEventListener("dispose",y));const se=T.source;let re=_.get(se);re===void 0&&(re={},_.set(se,re));const Q=B(T);if(Q!==I.__cacheKey){re[Q]===void 0&&(re[Q]={texture:t.createTexture(),usedTimes:0},o.memory.textures++,$=!0),re[Q].usedTimes++;const Ae=re[I.__cacheKey];Ae!==void 0&&(re[I.__cacheKey].usedTimes--,Ae.usedTimes===0&&x(T)),I.__cacheKey=Q,I.__webglTexture=re[Q].texture}return $}function L(I,T,$){let se=t.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(se=t.TEXTURE_2D_ARRAY),T.isData3DTexture&&(se=t.TEXTURE_3D);const re=X(I,T),Q=T.source;n.bindTexture(se,I.__webglTexture,t.TEXTURE0+$);const Ae=i.get(Q);if(Q.version!==Ae.__version||re===!0){n.activeTexture(t.TEXTURE0+$);const Me=nt.getPrimaries(nt.workingColorSpace),Pe=T.colorSpace===Ui?null:nt.getPrimaries(T.colorSpace),et=T.colorSpace===Ui||Me===Pe?t.NONE:t.BROWSER_DEFAULT_WEBGL;t.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,T.flipY),t.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),t.pixelStorei(t.UNPACK_ALIGNMENT,T.unpackAlignment),t.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,et);let me=b(T.image,!1,r.maxTextureSize);me=Re(T,me);const Ie=s.convert(T.format,T.colorSpace),Ve=s.convert(T.type);let Xe=R(T.internalFormat,Ie,Ve,T.colorSpace,T.isVideoTexture);ee(se,T);let Le;const Qe=T.mipmaps,Ke=T.isVideoTexture!==!0,_t=Ae.__version===void 0||re===!0,z=Q.dataReady,ye=w(T,me);if(T.isDepthTexture)Xe=m(T.format===ss,T.type),_t&&(Ke?n.texStorage2D(t.TEXTURE_2D,1,Xe,me.width,me.height):n.texImage2D(t.TEXTURE_2D,0,Xe,me.width,me.height,0,Ie,Ve,null));else if(T.isDataTexture)if(Qe.length>0){Ke&&_t&&n.texStorage2D(t.TEXTURE_2D,ye,Xe,Qe[0].width,Qe[0].height);for(let te=0,ue=Qe.length;te<ue;te++)Le=Qe[te],Ke?z&&n.texSubImage2D(t.TEXTURE_2D,te,0,0,Le.width,Le.height,Ie,Ve,Le.data):n.texImage2D(t.TEXTURE_2D,te,Xe,Le.width,Le.height,0,Ie,Ve,Le.data);T.generateMipmaps=!1}else Ke?(_t&&n.texStorage2D(t.TEXTURE_2D,ye,Xe,me.width,me.height),z&&n.texSubImage2D(t.TEXTURE_2D,0,0,0,me.width,me.height,Ie,Ve,me.data)):n.texImage2D(t.TEXTURE_2D,0,Xe,me.width,me.height,0,Ie,Ve,me.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){Ke&&_t&&n.texStorage3D(t.TEXTURE_2D_ARRAY,ye,Xe,Qe[0].width,Qe[0].height,me.depth);for(let te=0,ue=Qe.length;te<ue;te++)if(Le=Qe[te],T.format!==On)if(Ie!==null)if(Ke){if(z)if(T.layerUpdates.size>0){const Te=od(Le.width,Le.height,T.format,T.type);for(const we of T.layerUpdates){const qe=Le.data.subarray(we*Te/Le.data.BYTES_PER_ELEMENT,(we+1)*Te/Le.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(t.TEXTURE_2D_ARRAY,te,0,0,we,Le.width,Le.height,1,Ie,qe)}T.clearLayerUpdates()}else n.compressedTexSubImage3D(t.TEXTURE_2D_ARRAY,te,0,0,0,Le.width,Le.height,me.depth,Ie,Le.data)}else n.compressedTexImage3D(t.TEXTURE_2D_ARRAY,te,Xe,Le.width,Le.height,me.depth,0,Le.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Ke?z&&n.texSubImage3D(t.TEXTURE_2D_ARRAY,te,0,0,0,Le.width,Le.height,me.depth,Ie,Ve,Le.data):n.texImage3D(t.TEXTURE_2D_ARRAY,te,Xe,Le.width,Le.height,me.depth,0,Ie,Ve,Le.data)}else{Ke&&_t&&n.texStorage2D(t.TEXTURE_2D,ye,Xe,Qe[0].width,Qe[0].height);for(let te=0,ue=Qe.length;te<ue;te++)Le=Qe[te],T.format!==On?Ie!==null?Ke?z&&n.compressedTexSubImage2D(t.TEXTURE_2D,te,0,0,Le.width,Le.height,Ie,Le.data):n.compressedTexImage2D(t.TEXTURE_2D,te,Xe,Le.width,Le.height,0,Le.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ke?z&&n.texSubImage2D(t.TEXTURE_2D,te,0,0,Le.width,Le.height,Ie,Ve,Le.data):n.texImage2D(t.TEXTURE_2D,te,Xe,Le.width,Le.height,0,Ie,Ve,Le.data)}else if(T.isDataArrayTexture)if(Ke){if(_t&&n.texStorage3D(t.TEXTURE_2D_ARRAY,ye,Xe,me.width,me.height,me.depth),z)if(T.layerUpdates.size>0){const te=od(me.width,me.height,T.format,T.type);for(const ue of T.layerUpdates){const Te=me.data.subarray(ue*te/me.data.BYTES_PER_ELEMENT,(ue+1)*te/me.data.BYTES_PER_ELEMENT);n.texSubImage3D(t.TEXTURE_2D_ARRAY,0,0,0,ue,me.width,me.height,1,Ie,Ve,Te)}T.clearLayerUpdates()}else n.texSubImage3D(t.TEXTURE_2D_ARRAY,0,0,0,0,me.width,me.height,me.depth,Ie,Ve,me.data)}else n.texImage3D(t.TEXTURE_2D_ARRAY,0,Xe,me.width,me.height,me.depth,0,Ie,Ve,me.data);else if(T.isData3DTexture)Ke?(_t&&n.texStorage3D(t.TEXTURE_3D,ye,Xe,me.width,me.height,me.depth),z&&n.texSubImage3D(t.TEXTURE_3D,0,0,0,0,me.width,me.height,me.depth,Ie,Ve,me.data)):n.texImage3D(t.TEXTURE_3D,0,Xe,me.width,me.height,me.depth,0,Ie,Ve,me.data);else if(T.isFramebufferTexture){if(_t)if(Ke)n.texStorage2D(t.TEXTURE_2D,ye,Xe,me.width,me.height);else{let te=me.width,ue=me.height;for(let Te=0;Te<ye;Te++)n.texImage2D(t.TEXTURE_2D,Te,Xe,te,ue,0,Ie,Ve,null),te>>=1,ue>>=1}}else if(Qe.length>0){if(Ke&&_t){const te=_e(Qe[0]);n.texStorage2D(t.TEXTURE_2D,ye,Xe,te.width,te.height)}for(let te=0,ue=Qe.length;te<ue;te++)Le=Qe[te],Ke?z&&n.texSubImage2D(t.TEXTURE_2D,te,0,0,Ie,Ve,Le):n.texImage2D(t.TEXTURE_2D,te,Xe,Ie,Ve,Le);T.generateMipmaps=!1}else if(Ke){if(_t){const te=_e(me);n.texStorage2D(t.TEXTURE_2D,ye,Xe,te.width,te.height)}z&&n.texSubImage2D(t.TEXTURE_2D,0,0,0,Ie,Ve,me)}else n.texImage2D(t.TEXTURE_2D,0,Xe,Ie,Ve,me);h(T)&&p(se),Ae.__version=Q.version,T.onUpdate&&T.onUpdate(T)}I.__version=T.version}function N(I,T,$){if(T.image.length!==6)return;const se=X(I,T),re=T.source;n.bindTexture(t.TEXTURE_CUBE_MAP,I.__webglTexture,t.TEXTURE0+$);const Q=i.get(re);if(re.version!==Q.__version||se===!0){n.activeTexture(t.TEXTURE0+$);const Ae=nt.getPrimaries(nt.workingColorSpace),Me=T.colorSpace===Ui?null:nt.getPrimaries(T.colorSpace),Pe=T.colorSpace===Ui||Ae===Me?t.NONE:t.BROWSER_DEFAULT_WEBGL;t.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,T.flipY),t.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),t.pixelStorei(t.UNPACK_ALIGNMENT,T.unpackAlignment),t.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,Pe);const et=T.isCompressedTexture||T.image[0].isCompressedTexture,me=T.image[0]&&T.image[0].isDataTexture,Ie=[];for(let ue=0;ue<6;ue++)!et&&!me?Ie[ue]=b(T.image[ue],!0,r.maxCubemapSize):Ie[ue]=me?T.image[ue].image:T.image[ue],Ie[ue]=Re(T,Ie[ue]);const Ve=Ie[0],Xe=s.convert(T.format,T.colorSpace),Le=s.convert(T.type),Qe=R(T.internalFormat,Xe,Le,T.colorSpace),Ke=T.isVideoTexture!==!0,_t=Q.__version===void 0||se===!0,z=re.dataReady;let ye=w(T,Ve);ee(t.TEXTURE_CUBE_MAP,T);let te;if(et){Ke&&_t&&n.texStorage2D(t.TEXTURE_CUBE_MAP,ye,Qe,Ve.width,Ve.height);for(let ue=0;ue<6;ue++){te=Ie[ue].mipmaps;for(let Te=0;Te<te.length;Te++){const we=te[Te];T.format!==On?Xe!==null?Ke?z&&n.compressedTexSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+ue,Te,0,0,we.width,we.height,Xe,we.data):n.compressedTexImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+ue,Te,Qe,we.width,we.height,0,we.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ke?z&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+ue,Te,0,0,we.width,we.height,Xe,Le,we.data):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+ue,Te,Qe,we.width,we.height,0,Xe,Le,we.data)}}}else{if(te=T.mipmaps,Ke&&_t){te.length>0&&ye++;const ue=_e(Ie[0]);n.texStorage2D(t.TEXTURE_CUBE_MAP,ye,Qe,ue.width,ue.height)}for(let ue=0;ue<6;ue++)if(me){Ke?z&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+ue,0,0,0,Ie[ue].width,Ie[ue].height,Xe,Le,Ie[ue].data):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+ue,0,Qe,Ie[ue].width,Ie[ue].height,0,Xe,Le,Ie[ue].data);for(let Te=0;Te<te.length;Te++){const qe=te[Te].image[ue].image;Ke?z&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+ue,Te+1,0,0,qe.width,qe.height,Xe,Le,qe.data):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+ue,Te+1,Qe,qe.width,qe.height,0,Xe,Le,qe.data)}}else{Ke?z&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+ue,0,0,0,Xe,Le,Ie[ue]):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+ue,0,Qe,Xe,Le,Ie[ue]);for(let Te=0;Te<te.length;Te++){const we=te[Te];Ke?z&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+ue,Te+1,0,0,Xe,Le,we.image[ue]):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+ue,Te+1,Qe,Xe,Le,we.image[ue])}}}h(T)&&p(t.TEXTURE_CUBE_MAP),Q.__version=re.version,T.onUpdate&&T.onUpdate(T)}I.__version=T.version}function q(I,T,$,se,re,Q){const Ae=s.convert($.format,$.colorSpace),Me=s.convert($.type),Pe=R($.internalFormat,Ae,Me,$.colorSpace),et=i.get(T),me=i.get($);if(me.__renderTarget=T,!et.__hasExternalTextures){const Ie=Math.max(1,T.width>>Q),Ve=Math.max(1,T.height>>Q);re===t.TEXTURE_3D||re===t.TEXTURE_2D_ARRAY?n.texImage3D(re,Q,Pe,Ie,Ve,T.depth,0,Ae,Me,null):n.texImage2D(re,Q,Pe,Ie,Ve,0,Ae,Me,null)}n.bindFramebuffer(t.FRAMEBUFFER,I),Ue(T)?a.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,se,re,me.__webglTexture,0,Ce(T)):(re===t.TEXTURE_2D||re>=t.TEXTURE_CUBE_MAP_POSITIVE_X&&re<=t.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&t.framebufferTexture2D(t.FRAMEBUFFER,se,re,me.__webglTexture,Q),n.bindFramebuffer(t.FRAMEBUFFER,null)}function W(I,T,$){if(t.bindRenderbuffer(t.RENDERBUFFER,I),T.depthBuffer){const se=T.depthTexture,re=se&&se.isDepthTexture?se.type:null,Q=m(T.stencilBuffer,re),Ae=T.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,Me=Ce(T);Ue(T)?a.renderbufferStorageMultisampleEXT(t.RENDERBUFFER,Me,Q,T.width,T.height):$?t.renderbufferStorageMultisample(t.RENDERBUFFER,Me,Q,T.width,T.height):t.renderbufferStorage(t.RENDERBUFFER,Q,T.width,T.height),t.framebufferRenderbuffer(t.FRAMEBUFFER,Ae,t.RENDERBUFFER,I)}else{const se=T.textures;for(let re=0;re<se.length;re++){const Q=se[re],Ae=s.convert(Q.format,Q.colorSpace),Me=s.convert(Q.type),Pe=R(Q.internalFormat,Ae,Me,Q.colorSpace),et=Ce(T);$&&Ue(T)===!1?t.renderbufferStorageMultisample(t.RENDERBUFFER,et,Pe,T.width,T.height):Ue(T)?a.renderbufferStorageMultisampleEXT(t.RENDERBUFFER,et,Pe,T.width,T.height):t.renderbufferStorage(t.RENDERBUFFER,Pe,T.width,T.height)}}t.bindRenderbuffer(t.RENDERBUFFER,null)}function ie(I,T){if(T&&T.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(n.bindFramebuffer(t.FRAMEBUFFER,I),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const se=i.get(T.depthTexture);se.__renderTarget=T,(!se.__webglTexture||T.depthTexture.image.width!==T.width||T.depthTexture.image.height!==T.height)&&(T.depthTexture.image.width=T.width,T.depthTexture.image.height=T.height,T.depthTexture.needsUpdate=!0),D(T.depthTexture,0);const re=se.__webglTexture,Q=Ce(T);if(T.depthTexture.format===$r)Ue(T)?a.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,t.DEPTH_ATTACHMENT,t.TEXTURE_2D,re,0,Q):t.framebufferTexture2D(t.FRAMEBUFFER,t.DEPTH_ATTACHMENT,t.TEXTURE_2D,re,0);else if(T.depthTexture.format===ss)Ue(T)?a.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,t.DEPTH_STENCIL_ATTACHMENT,t.TEXTURE_2D,re,0,Q):t.framebufferTexture2D(t.FRAMEBUFFER,t.DEPTH_STENCIL_ATTACHMENT,t.TEXTURE_2D,re,0);else throw new Error("Unknown depthTexture format")}function ne(I){const T=i.get(I),$=I.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==I.depthTexture){const se=I.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),se){const re=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,se.removeEventListener("dispose",re)};se.addEventListener("dispose",re),T.__depthDisposeCallback=re}T.__boundDepthTexture=se}if(I.depthTexture&&!T.__autoAllocateDepthBuffer){if($)throw new Error("target.depthTexture not supported in Cube render targets");ie(T.__webglFramebuffer,I)}else if($){T.__webglDepthbuffer=[];for(let se=0;se<6;se++)if(n.bindFramebuffer(t.FRAMEBUFFER,T.__webglFramebuffer[se]),T.__webglDepthbuffer[se]===void 0)T.__webglDepthbuffer[se]=t.createRenderbuffer(),W(T.__webglDepthbuffer[se],I,!1);else{const re=I.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,Q=T.__webglDepthbuffer[se];t.bindRenderbuffer(t.RENDERBUFFER,Q),t.framebufferRenderbuffer(t.FRAMEBUFFER,re,t.RENDERBUFFER,Q)}}else if(n.bindFramebuffer(t.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=t.createRenderbuffer(),W(T.__webglDepthbuffer,I,!1);else{const se=I.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,re=T.__webglDepthbuffer;t.bindRenderbuffer(t.RENDERBUFFER,re),t.framebufferRenderbuffer(t.FRAMEBUFFER,se,t.RENDERBUFFER,re)}n.bindFramebuffer(t.FRAMEBUFFER,null)}function le(I,T,$){const se=i.get(I);T!==void 0&&q(se.__webglFramebuffer,I,I.texture,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,0),$!==void 0&&ne(I)}function xe(I){const T=I.texture,$=i.get(I),se=i.get(T);I.addEventListener("dispose",E);const re=I.textures,Q=I.isWebGLCubeRenderTarget===!0,Ae=re.length>1;if(Ae||(se.__webglTexture===void 0&&(se.__webglTexture=t.createTexture()),se.__version=T.version,o.memory.textures++),Q){$.__webglFramebuffer=[];for(let Me=0;Me<6;Me++)if(T.mipmaps&&T.mipmaps.length>0){$.__webglFramebuffer[Me]=[];for(let Pe=0;Pe<T.mipmaps.length;Pe++)$.__webglFramebuffer[Me][Pe]=t.createFramebuffer()}else $.__webglFramebuffer[Me]=t.createFramebuffer()}else{if(T.mipmaps&&T.mipmaps.length>0){$.__webglFramebuffer=[];for(let Me=0;Me<T.mipmaps.length;Me++)$.__webglFramebuffer[Me]=t.createFramebuffer()}else $.__webglFramebuffer=t.createFramebuffer();if(Ae)for(let Me=0,Pe=re.length;Me<Pe;Me++){const et=i.get(re[Me]);et.__webglTexture===void 0&&(et.__webglTexture=t.createTexture(),o.memory.textures++)}if(I.samples>0&&Ue(I)===!1){$.__webglMultisampledFramebuffer=t.createFramebuffer(),$.__webglColorRenderbuffer=[],n.bindFramebuffer(t.FRAMEBUFFER,$.__webglMultisampledFramebuffer);for(let Me=0;Me<re.length;Me++){const Pe=re[Me];$.__webglColorRenderbuffer[Me]=t.createRenderbuffer(),t.bindRenderbuffer(t.RENDERBUFFER,$.__webglColorRenderbuffer[Me]);const et=s.convert(Pe.format,Pe.colorSpace),me=s.convert(Pe.type),Ie=R(Pe.internalFormat,et,me,Pe.colorSpace,I.isXRRenderTarget===!0),Ve=Ce(I);t.renderbufferStorageMultisample(t.RENDERBUFFER,Ve,Ie,I.width,I.height),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+Me,t.RENDERBUFFER,$.__webglColorRenderbuffer[Me])}t.bindRenderbuffer(t.RENDERBUFFER,null),I.depthBuffer&&($.__webglDepthRenderbuffer=t.createRenderbuffer(),W($.__webglDepthRenderbuffer,I,!0)),n.bindFramebuffer(t.FRAMEBUFFER,null)}}if(Q){n.bindTexture(t.TEXTURE_CUBE_MAP,se.__webglTexture),ee(t.TEXTURE_CUBE_MAP,T);for(let Me=0;Me<6;Me++)if(T.mipmaps&&T.mipmaps.length>0)for(let Pe=0;Pe<T.mipmaps.length;Pe++)q($.__webglFramebuffer[Me][Pe],I,T,t.COLOR_ATTACHMENT0,t.TEXTURE_CUBE_MAP_POSITIVE_X+Me,Pe);else q($.__webglFramebuffer[Me],I,T,t.COLOR_ATTACHMENT0,t.TEXTURE_CUBE_MAP_POSITIVE_X+Me,0);h(T)&&p(t.TEXTURE_CUBE_MAP),n.unbindTexture()}else if(Ae){for(let Me=0,Pe=re.length;Me<Pe;Me++){const et=re[Me],me=i.get(et);n.bindTexture(t.TEXTURE_2D,me.__webglTexture),ee(t.TEXTURE_2D,et),q($.__webglFramebuffer,I,et,t.COLOR_ATTACHMENT0+Me,t.TEXTURE_2D,0),h(et)&&p(t.TEXTURE_2D)}n.unbindTexture()}else{let Me=t.TEXTURE_2D;if((I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(Me=I.isWebGL3DRenderTarget?t.TEXTURE_3D:t.TEXTURE_2D_ARRAY),n.bindTexture(Me,se.__webglTexture),ee(Me,T),T.mipmaps&&T.mipmaps.length>0)for(let Pe=0;Pe<T.mipmaps.length;Pe++)q($.__webglFramebuffer[Pe],I,T,t.COLOR_ATTACHMENT0,Me,Pe);else q($.__webglFramebuffer,I,T,t.COLOR_ATTACHMENT0,Me,0);h(T)&&p(Me),n.unbindTexture()}I.depthBuffer&&ne(I)}function Se(I){const T=I.textures;for(let $=0,se=T.length;$<se;$++){const re=T[$];if(h(re)){const Q=A(I),Ae=i.get(re).__webglTexture;n.bindTexture(Q,Ae),p(Q),n.unbindTexture()}}}const Ne=[],k=[];function Je(I){if(I.samples>0){if(Ue(I)===!1){const T=I.textures,$=I.width,se=I.height;let re=t.COLOR_BUFFER_BIT;const Q=I.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,Ae=i.get(I),Me=T.length>1;if(Me)for(let Pe=0;Pe<T.length;Pe++)n.bindFramebuffer(t.FRAMEBUFFER,Ae.__webglMultisampledFramebuffer),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+Pe,t.RENDERBUFFER,null),n.bindFramebuffer(t.FRAMEBUFFER,Ae.__webglFramebuffer),t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0+Pe,t.TEXTURE_2D,null,0);n.bindFramebuffer(t.READ_FRAMEBUFFER,Ae.__webglMultisampledFramebuffer),n.bindFramebuffer(t.DRAW_FRAMEBUFFER,Ae.__webglFramebuffer);for(let Pe=0;Pe<T.length;Pe++){if(I.resolveDepthBuffer&&(I.depthBuffer&&(re|=t.DEPTH_BUFFER_BIT),I.stencilBuffer&&I.resolveStencilBuffer&&(re|=t.STENCIL_BUFFER_BIT)),Me){t.framebufferRenderbuffer(t.READ_FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.RENDERBUFFER,Ae.__webglColorRenderbuffer[Pe]);const et=i.get(T[Pe]).__webglTexture;t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,et,0)}t.blitFramebuffer(0,0,$,se,0,0,$,se,re,t.NEAREST),c===!0&&(Ne.length=0,k.length=0,Ne.push(t.COLOR_ATTACHMENT0+Pe),I.depthBuffer&&I.resolveDepthBuffer===!1&&(Ne.push(Q),k.push(Q),t.invalidateFramebuffer(t.DRAW_FRAMEBUFFER,k)),t.invalidateFramebuffer(t.READ_FRAMEBUFFER,Ne))}if(n.bindFramebuffer(t.READ_FRAMEBUFFER,null),n.bindFramebuffer(t.DRAW_FRAMEBUFFER,null),Me)for(let Pe=0;Pe<T.length;Pe++){n.bindFramebuffer(t.FRAMEBUFFER,Ae.__webglMultisampledFramebuffer),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+Pe,t.RENDERBUFFER,Ae.__webglColorRenderbuffer[Pe]);const et=i.get(T[Pe]).__webglTexture;n.bindFramebuffer(t.FRAMEBUFFER,Ae.__webglFramebuffer),t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0+Pe,t.TEXTURE_2D,et,0)}n.bindFramebuffer(t.DRAW_FRAMEBUFFER,Ae.__webglMultisampledFramebuffer)}else if(I.depthBuffer&&I.resolveDepthBuffer===!1&&c){const T=I.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT;t.invalidateFramebuffer(t.DRAW_FRAMEBUFFER,[T])}}}function Ce(I){return Math.min(r.maxSamples,I.samples)}function Ue(I){const T=i.get(I);return I.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function fe(I){const T=o.render.frame;f.get(I)!==T&&(f.set(I,T),I.update())}function Re(I,T){const $=I.colorSpace,se=I.format,re=I.type;return I.isCompressedTexture===!0||I.isVideoTexture===!0||$!==fs&&$!==Ui&&(nt.getTransfer($)===ut?(se!==On||re!==pi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",$)),T}function _e(I){return typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement?(l.width=I.naturalWidth||I.width,l.height=I.naturalHeight||I.height):typeof VideoFrame<"u"&&I instanceof VideoFrame?(l.width=I.displayWidth,l.height=I.displayHeight):(l.width=I.width,l.height=I.height),l}this.allocateTextureUnit=F,this.resetTextureUnits=P,this.setTexture2D=D,this.setTexture2DArray=U,this.setTexture3D=ae,this.setTextureCube=H,this.rebindTextures=le,this.setupRenderTarget=xe,this.updateRenderTargetMipmap=Se,this.updateMultisampleRenderTarget=Je,this.setupDepthRenderbuffer=ne,this.setupFrameBufferTexture=q,this.useMultisampledRTT=Ue}function Xv(t,e){function n(i,r=Ui){let s;const o=nt.getTransfer(r);if(i===pi)return t.UNSIGNED_BYTE;if(i===hf)return t.UNSIGNED_SHORT_4_4_4_4;if(i===pf)return t.UNSIGNED_SHORT_5_5_5_1;if(i===Ah)return t.UNSIGNED_INT_5_9_9_9_REV;if(i===Eh)return t.BYTE;if(i===Th)return t.SHORT;if(i===Ks)return t.UNSIGNED_SHORT;if(i===df)return t.INT;if(i===dr)return t.UNSIGNED_INT;if(i===$n)return t.FLOAT;if(i===oo)return t.HALF_FLOAT;if(i===Rh)return t.ALPHA;if(i===Ch)return t.RGB;if(i===On)return t.RGBA;if(i===Ph)return t.LUMINANCE;if(i===Ih)return t.LUMINANCE_ALPHA;if(i===$r)return t.DEPTH_COMPONENT;if(i===ss)return t.DEPTH_STENCIL;if(i===mf)return t.RED;if(i===_f)return t.RED_INTEGER;if(i===Lh)return t.RG;if(i===gf)return t.RG_INTEGER;if(i===vf)return t.RGBA_INTEGER;if(i===Qo||i===ea||i===ta||i===na)if(o===ut)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(i===Qo)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===ea)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===ta)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===na)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(i===Qo)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===ea)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===ta)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===na)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===ul||i===dl||i===hl||i===pl)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(i===ul)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===dl)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===hl)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===pl)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===ml||i===_l||i===gl)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(i===ml||i===_l)return o===ut?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(i===gl)return o===ut?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===vl||i===xl||i===bl||i===yl||i===Ml||i===Sl||i===wl||i===El||i===Tl||i===Al||i===Rl||i===Cl||i===Pl||i===Il)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(i===vl)return o===ut?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===xl)return o===ut?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===bl)return o===ut?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===yl)return o===ut?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Ml)return o===ut?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Sl)return o===ut?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===wl)return o===ut?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===El)return o===ut?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Tl)return o===ut?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Al)return o===ut?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Rl)return o===ut?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Cl)return o===ut?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Pl)return o===ut?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Il)return o===ut?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===ia||i===Ll||i===Dl)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(i===ia)return o===ut?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Ll)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Dl)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Dh||i===Ul||i===Nl||i===kl)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(i===ia)return s.COMPRESSED_RED_RGTC1_EXT;if(i===Ul)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Nl)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===kl)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===rs?t.UNSIGNED_INT_24_8:t[i]!==void 0?t[i]:null}return{convert:n}}class $v extends wn{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}}class Hr extends gn{constructor(){super(),this.isGroup=!0,this.type="Group"}}const qv={type:"move"};class wc{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Hr,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Hr,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new Z,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new Z),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Hr,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new Z,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new Z),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const n=this._hand;if(n)for(const i of e.hand.values())this._getHandJoint(n,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,n,i){let r=null,s=null,o=null;const a=this._targetRay,c=this._grip,l=this._hand;if(e&&n.session.visibilityState!=="visible-blurred"){if(l&&e.hand){o=!0;for(const b of e.hand.values()){const h=n.getJointPose(b,i),p=this._getHandJoint(l,b);h!==null&&(p.matrix.fromArray(h.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=h.radius),p.visible=h!==null}const f=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],_=f.position.distanceTo(u.position),d=.02,v=.005;l.inputState.pinching&&_>d+v?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&_<=d-v&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(s=n.getPose(e.gripSpace,i),s!==null&&(c.matrix.fromArray(s.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,s.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(s.linearVelocity)):c.hasLinearVelocity=!1,s.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(s.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(r=n.getPose(e.targetRaySpace,i),r===null&&s!==null&&(r=s),r!==null&&(a.matrix.fromArray(r.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,r.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(r.linearVelocity)):a.hasLinearVelocity=!1,r.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(r.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(qv)))}return a!==null&&(a.visible=r!==null),c!==null&&(c.visible=s!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(e,n){if(e.joints[n.jointName]===void 0){const i=new Hr;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[n.jointName]=i,e.add(i)}return e.joints[n.jointName]}}const Yv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,jv=`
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

}`;class Kv{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,n,i){if(this.texture===null){const r=new Zt,s=e.properties.get(r);s.__webglTexture=n.texture,(n.depthNear!=i.depthNear||n.depthFar!=i.depthFar)&&(this.depthNear=n.depthNear,this.depthFar=n.depthFar),this.texture=r}}getMesh(e){if(this.texture!==null&&this.mesh===null){const n=e.cameras[0].viewport,i=new Wi({vertexShader:Yv,fragmentShader:jv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:n.z},depthHeight:{value:n.w}}});this.mesh=new rn(new $i(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Zv extends us{constructor(e,n){super();const i=this;let r=null,s=1,o=null,a="local-floor",c=1,l=null,f=null,u=null,_=null,d=null,v=null;const b=new Kv,h=n.getContextAttributes();let p=null,A=null;const R=[],m=[],w=new pt;let y=null;const E=new wn;E.viewport=new wt;const M=new wn;M.viewport=new wt;const x=[E,M],g=new $v;let S=null,P=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(L){let N=R[L];return N===void 0&&(N=new wc,R[L]=N),N.getTargetRaySpace()},this.getControllerGrip=function(L){let N=R[L];return N===void 0&&(N=new wc,R[L]=N),N.getGripSpace()},this.getHand=function(L){let N=R[L];return N===void 0&&(N=new wc,R[L]=N),N.getHandSpace()};function F(L){const N=m.indexOf(L.inputSource);if(N===-1)return;const q=R[N];q!==void 0&&(q.update(L.inputSource,L.frame,l||o),q.dispatchEvent({type:L.type,data:L.inputSource}))}function B(){r.removeEventListener("select",F),r.removeEventListener("selectstart",F),r.removeEventListener("selectend",F),r.removeEventListener("squeeze",F),r.removeEventListener("squeezestart",F),r.removeEventListener("squeezeend",F),r.removeEventListener("end",B),r.removeEventListener("inputsourceschange",D);for(let L=0;L<R.length;L++){const N=m[L];N!==null&&(m[L]=null,R[L].disconnect(N))}S=null,P=null,b.reset(),e.setRenderTarget(p),d=null,_=null,u=null,r=null,A=null,X.stop(),i.isPresenting=!1,e.setPixelRatio(y),e.setSize(w.width,w.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(L){s=L,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(L){a=L,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(L){l=L},this.getBaseLayer=function(){return _!==null?_:d},this.getBinding=function(){return u},this.getFrame=function(){return v},this.getSession=function(){return r},this.setSession=async function(L){if(r=L,r!==null){if(p=e.getRenderTarget(),r.addEventListener("select",F),r.addEventListener("selectstart",F),r.addEventListener("selectend",F),r.addEventListener("squeeze",F),r.addEventListener("squeezestart",F),r.addEventListener("squeezeend",F),r.addEventListener("end",B),r.addEventListener("inputsourceschange",D),h.xrCompatible!==!0&&await n.makeXRCompatible(),y=e.getPixelRatio(),e.getSize(w),r.renderState.layers===void 0){const N={antialias:h.antialias,alpha:!0,depth:h.depth,stencil:h.stencil,framebufferScaleFactor:s};d=new XRWebGLLayer(r,n,N),r.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),A=new hr(d.framebufferWidth,d.framebufferHeight,{format:On,type:pi,colorSpace:e.outputColorSpace,stencilBuffer:h.stencil})}else{let N=null,q=null,W=null;h.depth&&(W=h.stencil?n.DEPTH24_STENCIL8:n.DEPTH_COMPONENT24,N=h.stencil?ss:$r,q=h.stencil?rs:dr);const ie={colorFormat:n.RGBA8,depthFormat:W,scaleFactor:s};u=new XRWebGLBinding(r,n),_=u.createProjectionLayer(ie),r.updateRenderState({layers:[_]}),e.setPixelRatio(1),e.setSize(_.textureWidth,_.textureHeight,!1),A=new hr(_.textureWidth,_.textureHeight,{format:On,type:pi,depthTexture:new qh(_.textureWidth,_.textureHeight,q,void 0,void 0,void 0,void 0,void 0,void 0,N),stencilBuffer:h.stencil,colorSpace:e.outputColorSpace,samples:h.antialias?4:0,resolveDepthBuffer:_.ignoreDepthValues===!1})}A.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await r.requestReferenceSpace(a),X.setContext(r),X.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return b.getDepthTexture()};function D(L){for(let N=0;N<L.removed.length;N++){const q=L.removed[N],W=m.indexOf(q);W>=0&&(m[W]=null,R[W].disconnect(q))}for(let N=0;N<L.added.length;N++){const q=L.added[N];let W=m.indexOf(q);if(W===-1){for(let ne=0;ne<R.length;ne++)if(ne>=m.length){m.push(q),W=ne;break}else if(m[ne]===null){m[ne]=q,W=ne;break}if(W===-1)break}const ie=R[W];ie&&ie.connect(q)}}const U=new Z,ae=new Z;function H(L,N,q){U.setFromMatrixPosition(N.matrixWorld),ae.setFromMatrixPosition(q.matrixWorld);const W=U.distanceTo(ae),ie=N.projectionMatrix.elements,ne=q.projectionMatrix.elements,le=ie[14]/(ie[10]-1),xe=ie[14]/(ie[10]+1),Se=(ie[9]+1)/ie[5],Ne=(ie[9]-1)/ie[5],k=(ie[8]-1)/ie[0],Je=(ne[8]+1)/ne[0],Ce=le*k,Ue=le*Je,fe=W/(-k+Je),Re=fe*-k;if(N.matrixWorld.decompose(L.position,L.quaternion,L.scale),L.translateX(Re),L.translateZ(fe),L.matrixWorld.compose(L.position,L.quaternion,L.scale),L.matrixWorldInverse.copy(L.matrixWorld).invert(),ie[10]===-1)L.projectionMatrix.copy(N.projectionMatrix),L.projectionMatrixInverse.copy(N.projectionMatrixInverse);else{const _e=le+fe,I=xe+fe,T=Ce-Re,$=Ue+(W-Re),se=Se*xe/I*_e,re=Ne*xe/I*_e;L.projectionMatrix.makePerspective(T,$,se,re,_e,I),L.projectionMatrixInverse.copy(L.projectionMatrix).invert()}}function J(L,N){N===null?L.matrixWorld.copy(L.matrix):L.matrixWorld.multiplyMatrices(N.matrixWorld,L.matrix),L.matrixWorldInverse.copy(L.matrixWorld).invert()}this.updateCamera=function(L){if(r===null)return;let N=L.near,q=L.far;b.texture!==null&&(b.depthNear>0&&(N=b.depthNear),b.depthFar>0&&(q=b.depthFar)),g.near=M.near=E.near=N,g.far=M.far=E.far=q,(S!==g.near||P!==g.far)&&(r.updateRenderState({depthNear:g.near,depthFar:g.far}),S=g.near,P=g.far),E.layers.mask=L.layers.mask|2,M.layers.mask=L.layers.mask|4,g.layers.mask=E.layers.mask|M.layers.mask;const W=L.parent,ie=g.cameras;J(g,W);for(let ne=0;ne<ie.length;ne++)J(ie[ne],W);ie.length===2?H(g,E,M):g.projectionMatrix.copy(E.projectionMatrix),O(L,g,W)};function O(L,N,q){q===null?L.matrix.copy(N.matrixWorld):(L.matrix.copy(q.matrixWorld),L.matrix.invert(),L.matrix.multiply(N.matrixWorld)),L.matrix.decompose(L.position,L.quaternion,L.scale),L.updateMatrixWorld(!0),L.projectionMatrix.copy(N.projectionMatrix),L.projectionMatrixInverse.copy(N.projectionMatrixInverse),L.isPerspectiveCamera&&(L.fov=Zs*2*Math.atan(1/L.projectionMatrix.elements[5]),L.zoom=1)}this.getCamera=function(){return g},this.getFoveation=function(){if(!(_===null&&d===null))return c},this.setFoveation=function(L){c=L,_!==null&&(_.fixedFoveation=L),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=L)},this.hasDepthSensing=function(){return b.texture!==null},this.getDepthSensingMesh=function(){return b.getMesh(g)};let he=null;function ee(L,N){if(f=N.getViewerPose(l||o),v=N,f!==null){const q=f.views;d!==null&&(e.setRenderTargetFramebuffer(A,d.framebuffer),e.setRenderTarget(A));let W=!1;q.length!==g.cameras.length&&(g.cameras.length=0,W=!0);for(let ne=0;ne<q.length;ne++){const le=q[ne];let xe=null;if(d!==null)xe=d.getViewport(le);else{const Ne=u.getViewSubImage(_,le);xe=Ne.viewport,ne===0&&(e.setRenderTargetTextures(A,Ne.colorTexture,_.ignoreDepthValues?void 0:Ne.depthStencilTexture),e.setRenderTarget(A))}let Se=x[ne];Se===void 0&&(Se=new wn,Se.layers.enable(ne),Se.viewport=new wt,x[ne]=Se),Se.matrix.fromArray(le.transform.matrix),Se.matrix.decompose(Se.position,Se.quaternion,Se.scale),Se.projectionMatrix.fromArray(le.projectionMatrix),Se.projectionMatrixInverse.copy(Se.projectionMatrix).invert(),Se.viewport.set(xe.x,xe.y,xe.width,xe.height),ne===0&&(g.matrix.copy(Se.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale)),W===!0&&g.cameras.push(Se)}const ie=r.enabledFeatures;if(ie&&ie.includes("depth-sensing")){const ne=u.getDepthInformation(q[0]);ne&&ne.isValid&&ne.texture&&b.init(e,ne,r.renderState)}}for(let q=0;q<R.length;q++){const W=m[q],ie=R[q];W!==null&&ie!==void 0&&ie.update(W,N,l||o)}he&&he(L,N),N.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:N}),v=null}const X=new $h;X.setAnimationLoop(ee),this.setAnimationLoop=function(L){he=L},this.dispose=function(){}}}const er=new mi,Jv=new vt;function Qv(t,e){function n(h,p){h.matrixAutoUpdate===!0&&h.updateMatrix(),p.value.copy(h.matrix)}function i(h,p){p.color.getRGB(h.fogColor.value,Gh(t)),p.isFog?(h.fogNear.value=p.near,h.fogFar.value=p.far):p.isFogExp2&&(h.fogDensity.value=p.density)}function r(h,p,A,R,m){p.isMeshBasicMaterial||p.isMeshLambertMaterial?s(h,p):p.isMeshToonMaterial?(s(h,p),u(h,p)):p.isMeshPhongMaterial?(s(h,p),f(h,p)):p.isMeshStandardMaterial?(s(h,p),_(h,p),p.isMeshPhysicalMaterial&&d(h,p,m)):p.isMeshMatcapMaterial?(s(h,p),v(h,p)):p.isMeshDepthMaterial?s(h,p):p.isMeshDistanceMaterial?(s(h,p),b(h,p)):p.isMeshNormalMaterial?s(h,p):p.isLineBasicMaterial?(o(h,p),p.isLineDashedMaterial&&a(h,p)):p.isPointsMaterial?c(h,p,A,R):p.isSpriteMaterial?l(h,p):p.isShadowMaterial?(h.color.value.copy(p.color),h.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function s(h,p){h.opacity.value=p.opacity,p.color&&h.diffuse.value.copy(p.color),p.emissive&&h.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(h.map.value=p.map,n(p.map,h.mapTransform)),p.alphaMap&&(h.alphaMap.value=p.alphaMap,n(p.alphaMap,h.alphaMapTransform)),p.bumpMap&&(h.bumpMap.value=p.bumpMap,n(p.bumpMap,h.bumpMapTransform),h.bumpScale.value=p.bumpScale,p.side===sn&&(h.bumpScale.value*=-1)),p.normalMap&&(h.normalMap.value=p.normalMap,n(p.normalMap,h.normalMapTransform),h.normalScale.value.copy(p.normalScale),p.side===sn&&h.normalScale.value.negate()),p.displacementMap&&(h.displacementMap.value=p.displacementMap,n(p.displacementMap,h.displacementMapTransform),h.displacementScale.value=p.displacementScale,h.displacementBias.value=p.displacementBias),p.emissiveMap&&(h.emissiveMap.value=p.emissiveMap,n(p.emissiveMap,h.emissiveMapTransform)),p.specularMap&&(h.specularMap.value=p.specularMap,n(p.specularMap,h.specularMapTransform)),p.alphaTest>0&&(h.alphaTest.value=p.alphaTest);const A=e.get(p),R=A.envMap,m=A.envMapRotation;R&&(h.envMap.value=R,er.copy(m),er.x*=-1,er.y*=-1,er.z*=-1,R.isCubeTexture&&R.isRenderTargetTexture===!1&&(er.y*=-1,er.z*=-1),h.envMapRotation.value.setFromMatrix4(Jv.makeRotationFromEuler(er)),h.flipEnvMap.value=R.isCubeTexture&&R.isRenderTargetTexture===!1?-1:1,h.reflectivity.value=p.reflectivity,h.ior.value=p.ior,h.refractionRatio.value=p.refractionRatio),p.lightMap&&(h.lightMap.value=p.lightMap,h.lightMapIntensity.value=p.lightMapIntensity,n(p.lightMap,h.lightMapTransform)),p.aoMap&&(h.aoMap.value=p.aoMap,h.aoMapIntensity.value=p.aoMapIntensity,n(p.aoMap,h.aoMapTransform))}function o(h,p){h.diffuse.value.copy(p.color),h.opacity.value=p.opacity,p.map&&(h.map.value=p.map,n(p.map,h.mapTransform))}function a(h,p){h.dashSize.value=p.dashSize,h.totalSize.value=p.dashSize+p.gapSize,h.scale.value=p.scale}function c(h,p,A,R){h.diffuse.value.copy(p.color),h.opacity.value=p.opacity,h.size.value=p.size*A,h.scale.value=R*.5,p.map&&(h.map.value=p.map,n(p.map,h.uvTransform)),p.alphaMap&&(h.alphaMap.value=p.alphaMap,n(p.alphaMap,h.alphaMapTransform)),p.alphaTest>0&&(h.alphaTest.value=p.alphaTest)}function l(h,p){h.diffuse.value.copy(p.color),h.opacity.value=p.opacity,h.rotation.value=p.rotation,p.map&&(h.map.value=p.map,n(p.map,h.mapTransform)),p.alphaMap&&(h.alphaMap.value=p.alphaMap,n(p.alphaMap,h.alphaMapTransform)),p.alphaTest>0&&(h.alphaTest.value=p.alphaTest)}function f(h,p){h.specular.value.copy(p.specular),h.shininess.value=Math.max(p.shininess,1e-4)}function u(h,p){p.gradientMap&&(h.gradientMap.value=p.gradientMap)}function _(h,p){h.metalness.value=p.metalness,p.metalnessMap&&(h.metalnessMap.value=p.metalnessMap,n(p.metalnessMap,h.metalnessMapTransform)),h.roughness.value=p.roughness,p.roughnessMap&&(h.roughnessMap.value=p.roughnessMap,n(p.roughnessMap,h.roughnessMapTransform)),p.envMap&&(h.envMapIntensity.value=p.envMapIntensity)}function d(h,p,A){h.ior.value=p.ior,p.sheen>0&&(h.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),h.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(h.sheenColorMap.value=p.sheenColorMap,n(p.sheenColorMap,h.sheenColorMapTransform)),p.sheenRoughnessMap&&(h.sheenRoughnessMap.value=p.sheenRoughnessMap,n(p.sheenRoughnessMap,h.sheenRoughnessMapTransform))),p.clearcoat>0&&(h.clearcoat.value=p.clearcoat,h.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(h.clearcoatMap.value=p.clearcoatMap,n(p.clearcoatMap,h.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(h.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,n(p.clearcoatRoughnessMap,h.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(h.clearcoatNormalMap.value=p.clearcoatNormalMap,n(p.clearcoatNormalMap,h.clearcoatNormalMapTransform),h.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===sn&&h.clearcoatNormalScale.value.negate())),p.dispersion>0&&(h.dispersion.value=p.dispersion),p.iridescence>0&&(h.iridescence.value=p.iridescence,h.iridescenceIOR.value=p.iridescenceIOR,h.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],h.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(h.iridescenceMap.value=p.iridescenceMap,n(p.iridescenceMap,h.iridescenceMapTransform)),p.iridescenceThicknessMap&&(h.iridescenceThicknessMap.value=p.iridescenceThicknessMap,n(p.iridescenceThicknessMap,h.iridescenceThicknessMapTransform))),p.transmission>0&&(h.transmission.value=p.transmission,h.transmissionSamplerMap.value=A.texture,h.transmissionSamplerSize.value.set(A.width,A.height),p.transmissionMap&&(h.transmissionMap.value=p.transmissionMap,n(p.transmissionMap,h.transmissionMapTransform)),h.thickness.value=p.thickness,p.thicknessMap&&(h.thicknessMap.value=p.thicknessMap,n(p.thicknessMap,h.thicknessMapTransform)),h.attenuationDistance.value=p.attenuationDistance,h.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(h.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(h.anisotropyMap.value=p.anisotropyMap,n(p.anisotropyMap,h.anisotropyMapTransform))),h.specularIntensity.value=p.specularIntensity,h.specularColor.value.copy(p.specularColor),p.specularColorMap&&(h.specularColorMap.value=p.specularColorMap,n(p.specularColorMap,h.specularColorMapTransform)),p.specularIntensityMap&&(h.specularIntensityMap.value=p.specularIntensityMap,n(p.specularIntensityMap,h.specularIntensityMapTransform))}function v(h,p){p.matcap&&(h.matcap.value=p.matcap)}function b(h,p){const A=e.get(p).light;h.referencePosition.value.setFromMatrixPosition(A.matrixWorld),h.nearDistance.value=A.shadow.camera.near,h.farDistance.value=A.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:r}}function ex(t,e,n,i){let r={},s={},o=[];const a=t.getParameter(t.MAX_UNIFORM_BUFFER_BINDINGS);function c(A,R){const m=R.program;i.uniformBlockBinding(A,m)}function l(A,R){let m=r[A.id];m===void 0&&(v(A),m=f(A),r[A.id]=m,A.addEventListener("dispose",h));const w=R.program;i.updateUBOMapping(A,w);const y=e.render.frame;s[A.id]!==y&&(_(A),s[A.id]=y)}function f(A){const R=u();A.__bindingPointIndex=R;const m=t.createBuffer(),w=A.__size,y=A.usage;return t.bindBuffer(t.UNIFORM_BUFFER,m),t.bufferData(t.UNIFORM_BUFFER,w,y),t.bindBuffer(t.UNIFORM_BUFFER,null),t.bindBufferBase(t.UNIFORM_BUFFER,R,m),m}function u(){for(let A=0;A<a;A++)if(o.indexOf(A)===-1)return o.push(A),A;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function _(A){const R=r[A.id],m=A.uniforms,w=A.__cache;t.bindBuffer(t.UNIFORM_BUFFER,R);for(let y=0,E=m.length;y<E;y++){const M=Array.isArray(m[y])?m[y]:[m[y]];for(let x=0,g=M.length;x<g;x++){const S=M[x];if(d(S,y,x,w)===!0){const P=S.__offset,F=Array.isArray(S.value)?S.value:[S.value];let B=0;for(let D=0;D<F.length;D++){const U=F[D],ae=b(U);typeof U=="number"||typeof U=="boolean"?(S.__data[0]=U,t.bufferSubData(t.UNIFORM_BUFFER,P+B,S.__data)):U.isMatrix3?(S.__data[0]=U.elements[0],S.__data[1]=U.elements[1],S.__data[2]=U.elements[2],S.__data[3]=0,S.__data[4]=U.elements[3],S.__data[5]=U.elements[4],S.__data[6]=U.elements[5],S.__data[7]=0,S.__data[8]=U.elements[6],S.__data[9]=U.elements[7],S.__data[10]=U.elements[8],S.__data[11]=0):(U.toArray(S.__data,B),B+=ae.storage/Float32Array.BYTES_PER_ELEMENT)}t.bufferSubData(t.UNIFORM_BUFFER,P,S.__data)}}}t.bindBuffer(t.UNIFORM_BUFFER,null)}function d(A,R,m,w){const y=A.value,E=R+"_"+m;if(w[E]===void 0)return typeof y=="number"||typeof y=="boolean"?w[E]=y:w[E]=y.clone(),!0;{const M=w[E];if(typeof y=="number"||typeof y=="boolean"){if(M!==y)return w[E]=y,!0}else if(M.equals(y)===!1)return M.copy(y),!0}return!1}function v(A){const R=A.uniforms;let m=0;const w=16;for(let E=0,M=R.length;E<M;E++){const x=Array.isArray(R[E])?R[E]:[R[E]];for(let g=0,S=x.length;g<S;g++){const P=x[g],F=Array.isArray(P.value)?P.value:[P.value];for(let B=0,D=F.length;B<D;B++){const U=F[B],ae=b(U),H=m%w,J=H%ae.boundary,O=H+J;m+=J,O!==0&&w-O<ae.storage&&(m+=w-O),P.__data=new Float32Array(ae.storage/Float32Array.BYTES_PER_ELEMENT),P.__offset=m,m+=ae.storage}}}const y=m%w;return y>0&&(m+=w-y),A.__size=m,A.__cache={},this}function b(A){const R={boundary:0,storage:0};return typeof A=="number"||typeof A=="boolean"?(R.boundary=4,R.storage=4):A.isVector2?(R.boundary=8,R.storage=8):A.isVector3||A.isColor?(R.boundary=16,R.storage=12):A.isVector4?(R.boundary=16,R.storage=16):A.isMatrix3?(R.boundary=48,R.storage=48):A.isMatrix4?(R.boundary=64,R.storage=64):A.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",A),R}function h(A){const R=A.target;R.removeEventListener("dispose",h);const m=o.indexOf(R.__bindingPointIndex);o.splice(m,1),t.deleteBuffer(r[R.id]),delete r[R.id],delete s[R.id]}function p(){for(const A in r)t.deleteBuffer(r[A]);o=[],r={},s={}}return{bind:c,update:l,dispose:p}}class tx{constructor(e={}){const{canvas:n=H0(),context:i=null,depth:r=!0,stencil:s=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:f="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:_=!1}=e;this.isWebGLRenderer=!0;let d;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=i.getContextAttributes().alpha}else d=o;const v=new Uint32Array(4),b=new Int32Array(4);let h=null,p=null;const A=[],R=[];this.domElement=n,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Yt,this.toneMapping=zi,this.toneMappingExposure=1;const m=this;let w=!1,y=0,E=0,M=null,x=-1,g=null;const S=new wt,P=new wt;let F=null;const B=new st(0);let D=0,U=n.width,ae=n.height,H=1,J=null,O=null;const he=new wt(0,0,U,ae),ee=new wt(0,0,U,ae);let X=!1;const L=new Xh;let N=!1,q=!1;const W=new vt,ie=new vt,ne=new Z,le=new wt,xe={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Se=!1;function Ne(){return M===null?H:1}let k=i;function Je(C,G){return n.getContext(C,G)}try{const C={alpha:!0,depth:r,stencil:s,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:f,failIfMajorPerformanceCaveat:u};if("setAttribute"in n&&n.setAttribute("data-engine",`three.js r${uf}`),n.addEventListener("webglcontextlost",ue,!1),n.addEventListener("webglcontextrestored",Te,!1),n.addEventListener("webglcontextcreationerror",we,!1),k===null){const G="webgl2";if(k=Je(G,C),k===null)throw Je(G)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(C){throw console.error("THREE.WebGLRenderer: "+C.message),C}let Ce,Ue,fe,Re,_e,I,T,$,se,re,Q,Ae,Me,Pe,et,me,Ie,Ve,Xe,Le,Qe,Ke,_t,z;function ye(){Ce=new o2(k),Ce.init(),Ke=new Xv(k,Ce),Ue=new Q1(k,Ce,e,Ke),fe=new Gv(k,Ce),Ue.reverseDepthBuffer&&_&&fe.buffers.depth.setReversed(!0),Re=new l2(k),_e=new Av,I=new Wv(k,Ce,fe,_e,Ue,Ke,Re),T=new t2(m),$=new s2(m),se=new m_(k),_t=new Z1(k,se),re=new a2(k,se,Re,_t),Q=new u2(k,re,se,Re),Xe=new f2(k,Ue,I),me=new e2(_e),Ae=new Tv(m,T,$,Ce,Ue,_t,me),Me=new Qv(m,_e),Pe=new Cv,et=new Nv(Ce),Ve=new K1(m,T,$,fe,Q,d,c),Ie=new zv(m,Q,Ue),z=new ex(k,Re,Ue,fe),Le=new J1(k,Ce,Re),Qe=new c2(k,Ce,Re),Re.programs=Ae.programs,m.capabilities=Ue,m.extensions=Ce,m.properties=_e,m.renderLists=Pe,m.shadowMap=Ie,m.state=fe,m.info=Re}ye();const te=new Zv(m,k);this.xr=te,this.getContext=function(){return k},this.getContextAttributes=function(){return k.getContextAttributes()},this.forceContextLoss=function(){const C=Ce.get("WEBGL_lose_context");C&&C.loseContext()},this.forceContextRestore=function(){const C=Ce.get("WEBGL_lose_context");C&&C.restoreContext()},this.getPixelRatio=function(){return H},this.setPixelRatio=function(C){C!==void 0&&(H=C,this.setSize(U,ae,!1))},this.getSize=function(C){return C.set(U,ae)},this.setSize=function(C,G,j=!0){if(te.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}U=C,ae=G,n.width=Math.floor(C*H),n.height=Math.floor(G*H),j===!0&&(n.style.width=C+"px",n.style.height=G+"px"),this.setViewport(0,0,C,G)},this.getDrawingBufferSize=function(C){return C.set(U*H,ae*H).floor()},this.setDrawingBufferSize=function(C,G,j){U=C,ae=G,H=j,n.width=Math.floor(C*j),n.height=Math.floor(G*j),this.setViewport(0,0,C,G)},this.getCurrentViewport=function(C){return C.copy(S)},this.getViewport=function(C){return C.copy(he)},this.setViewport=function(C,G,j,K){C.isVector4?he.set(C.x,C.y,C.z,C.w):he.set(C,G,j,K),fe.viewport(S.copy(he).multiplyScalar(H).round())},this.getScissor=function(C){return C.copy(ee)},this.setScissor=function(C,G,j,K){C.isVector4?ee.set(C.x,C.y,C.z,C.w):ee.set(C,G,j,K),fe.scissor(P.copy(ee).multiplyScalar(H).round())},this.getScissorTest=function(){return X},this.setScissorTest=function(C){fe.setScissorTest(X=C)},this.setOpaqueSort=function(C){J=C},this.setTransparentSort=function(C){O=C},this.getClearColor=function(C){return C.copy(Ve.getClearColor())},this.setClearColor=function(){Ve.setClearColor.apply(Ve,arguments)},this.getClearAlpha=function(){return Ve.getClearAlpha()},this.setClearAlpha=function(){Ve.setClearAlpha.apply(Ve,arguments)},this.clear=function(C=!0,G=!0,j=!0){let K=0;if(C){let V=!1;if(M!==null){const ge=M.texture.format;V=ge===vf||ge===gf||ge===_f}if(V){const ge=M.texture.type,Ee=ge===pi||ge===dr||ge===Ks||ge===rs||ge===hf||ge===pf,ke=Ve.getClearColor(),Oe=Ve.getClearAlpha(),$e=ke.r,Ye=ke.g,Fe=ke.b;Ee?(v[0]=$e,v[1]=Ye,v[2]=Fe,v[3]=Oe,k.clearBufferuiv(k.COLOR,0,v)):(b[0]=$e,b[1]=Ye,b[2]=Fe,b[3]=Oe,k.clearBufferiv(k.COLOR,0,b))}else K|=k.COLOR_BUFFER_BIT}G&&(K|=k.DEPTH_BUFFER_BIT),j&&(K|=k.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),k.clear(K)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){n.removeEventListener("webglcontextlost",ue,!1),n.removeEventListener("webglcontextrestored",Te,!1),n.removeEventListener("webglcontextcreationerror",we,!1),Pe.dispose(),et.dispose(),_e.dispose(),T.dispose(),$.dispose(),Q.dispose(),_t.dispose(),z.dispose(),Ae.dispose(),te.dispose(),te.removeEventListener("sessionstart",Qf),te.removeEventListener("sessionend",eu),Yi.stop()};function ue(C){C.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),w=!0}function Te(){console.log("THREE.WebGLRenderer: Context Restored."),w=!1;const C=Re.autoReset,G=Ie.enabled,j=Ie.autoUpdate,K=Ie.needsUpdate,V=Ie.type;ye(),Re.autoReset=C,Ie.enabled=G,Ie.autoUpdate=j,Ie.needsUpdate=K,Ie.type=V}function we(C){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",C.statusMessage)}function qe(C){const G=C.target;G.removeEventListener("dispose",qe),Mt(G)}function Mt(C){Gt(C),_e.remove(C)}function Gt(C){const G=_e.get(C).programs;G!==void 0&&(G.forEach(function(j){Ae.releaseProgram(j)}),C.isShaderMaterial&&Ae.releaseShaderCache(C))}this.renderBufferDirect=function(C,G,j,K,V,ge){G===null&&(G=xe);const Ee=V.isMesh&&V.matrixWorld.determinant()<0,ke=Lm(C,G,j,K,V);fe.setMaterial(K,Ee);let Oe=j.index,$e=1;if(K.wireframe===!0){if(Oe=re.getWireframeAttribute(j),Oe===void 0)return;$e=2}const Ye=j.drawRange,Fe=j.attributes.position;let rt=Ye.start*$e,gt=(Ye.start+Ye.count)*$e;ge!==null&&(rt=Math.max(rt,ge.start*$e),gt=Math.min(gt,(ge.start+ge.count)*$e)),Oe!==null?(rt=Math.max(rt,0),gt=Math.min(gt,Oe.count)):Fe!=null&&(rt=Math.max(rt,0),gt=Math.min(gt,Fe.count));const xt=gt-rt;if(xt<0||xt===1/0)return;_t.setup(V,K,ke,j,Oe);let on,ot=Le;if(Oe!==null&&(on=se.get(Oe),ot=Qe,ot.setIndex(on)),V.isMesh)K.wireframe===!0?(fe.setLineWidth(K.wireframeLinewidth*Ne()),ot.setMode(k.LINES)):ot.setMode(k.TRIANGLES);else if(V.isLine){let Be=K.linewidth;Be===void 0&&(Be=1),fe.setLineWidth(Be*Ne()),V.isLineSegments?ot.setMode(k.LINES):V.isLineLoop?ot.setMode(k.LINE_LOOP):ot.setMode(k.LINE_STRIP)}else V.isPoints?ot.setMode(k.POINTS):V.isSprite&&ot.setMode(k.TRIANGLES);if(V.isBatchedMesh)if(V._multiDrawInstances!==null)ot.renderMultiDrawInstances(V._multiDrawStarts,V._multiDrawCounts,V._multiDrawCount,V._multiDrawInstances);else if(Ce.get("WEBGL_multi_draw"))ot.renderMultiDraw(V._multiDrawStarts,V._multiDrawCounts,V._multiDrawCount);else{const Be=V._multiDrawStarts,Kn=V._multiDrawCounts,at=V._multiDrawCount,Pn=Oe?se.get(Oe).bytesPerElement:1,vr=_e.get(K).currentProgram.getUniforms();for(let un=0;un<at;un++)vr.setValue(k,"_gl_DrawID",un),ot.render(Be[un]/Pn,Kn[un])}else if(V.isInstancedMesh)ot.renderInstances(rt,xt,V.count);else if(j.isInstancedBufferGeometry){const Be=j._maxInstanceCount!==void 0?j._maxInstanceCount:1/0,Kn=Math.min(j.instanceCount,Be);ot.renderInstances(rt,xt,Kn)}else ot.render(rt,xt)};function lt(C,G,j){C.transparent===!0&&C.side===Nn&&C.forceSinglePass===!1?(C.side=sn,C.needsUpdate=!0,go(C,G,j),C.side=Vi,C.needsUpdate=!0,go(C,G,j),C.side=Nn):go(C,G,j)}this.compile=function(C,G,j=null){j===null&&(j=C),p=et.get(j),p.init(G),R.push(p),j.traverseVisible(function(V){V.isLight&&V.layers.test(G.layers)&&(p.pushLight(V),V.castShadow&&p.pushShadow(V))}),C!==j&&C.traverseVisible(function(V){V.isLight&&V.layers.test(G.layers)&&(p.pushLight(V),V.castShadow&&p.pushShadow(V))}),p.setupLights();const K=new Set;return C.traverse(function(V){if(!(V.isMesh||V.isPoints||V.isLine||V.isSprite))return;const ge=V.material;if(ge)if(Array.isArray(ge))for(let Ee=0;Ee<ge.length;Ee++){const ke=ge[Ee];lt(ke,j,V),K.add(ke)}else lt(ge,j,V),K.add(ge)}),R.pop(),p=null,K},this.compileAsync=function(C,G,j=null){const K=this.compile(C,G,j);return new Promise(V=>{function ge(){if(K.forEach(function(Ee){_e.get(Ee).currentProgram.isReady()&&K.delete(Ee)}),K.size===0){V(C);return}setTimeout(ge,10)}Ce.get("KHR_parallel_shader_compile")!==null?ge():setTimeout(ge,10)})};let Cn=null;function jn(C){Cn&&Cn(C)}function Qf(){Yi.stop()}function eu(){Yi.start()}const Yi=new $h;Yi.setAnimationLoop(jn),typeof self<"u"&&Yi.setContext(self),this.setAnimationLoop=function(C){Cn=C,te.setAnimationLoop(C),C===null?Yi.stop():Yi.start()},te.addEventListener("sessionstart",Qf),te.addEventListener("sessionend",eu),this.render=function(C,G){if(G!==void 0&&G.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(w===!0)return;if(C.matrixWorldAutoUpdate===!0&&C.updateMatrixWorld(),G.parent===null&&G.matrixWorldAutoUpdate===!0&&G.updateMatrixWorld(),te.enabled===!0&&te.isPresenting===!0&&(te.cameraAutoUpdate===!0&&te.updateCamera(G),G=te.getCamera()),C.isScene===!0&&C.onBeforeRender(m,C,G,M),p=et.get(C,R.length),p.init(G),R.push(p),ie.multiplyMatrices(G.projectionMatrix,G.matrixWorldInverse),L.setFromProjectionMatrix(ie),q=this.localClippingEnabled,N=me.init(this.clippingPlanes,q),h=Pe.get(C,A.length),h.init(),A.push(h),te.enabled===!0&&te.isPresenting===!0){const ge=m.xr.getDepthSensingMesh();ge!==null&&Ka(ge,G,-1/0,m.sortObjects)}Ka(C,G,0,m.sortObjects),h.finish(),m.sortObjects===!0&&h.sort(J,O),Se=te.enabled===!1||te.isPresenting===!1||te.hasDepthSensing()===!1,Se&&Ve.addToRenderList(h,C),this.info.render.frame++,N===!0&&me.beginShadows();const j=p.state.shadowsArray;Ie.render(j,C,G),N===!0&&me.endShadows(),this.info.autoReset===!0&&this.info.reset();const K=h.opaque,V=h.transmissive;if(p.setupLights(),G.isArrayCamera){const ge=G.cameras;if(V.length>0)for(let Ee=0,ke=ge.length;Ee<ke;Ee++){const Oe=ge[Ee];nu(K,V,C,Oe)}Se&&Ve.render(C);for(let Ee=0,ke=ge.length;Ee<ke;Ee++){const Oe=ge[Ee];tu(h,C,Oe,Oe.viewport)}}else V.length>0&&nu(K,V,C,G),Se&&Ve.render(C),tu(h,C,G);M!==null&&(I.updateMultisampleRenderTarget(M),I.updateRenderTargetMipmap(M)),C.isScene===!0&&C.onAfterRender(m,C,G),_t.resetDefaultState(),x=-1,g=null,R.pop(),R.length>0?(p=R[R.length-1],N===!0&&me.setGlobalState(m.clippingPlanes,p.state.camera)):p=null,A.pop(),A.length>0?h=A[A.length-1]:h=null};function Ka(C,G,j,K){if(C.visible===!1)return;if(C.layers.test(G.layers)){if(C.isGroup)j=C.renderOrder;else if(C.isLOD)C.autoUpdate===!0&&C.update(G);else if(C.isLight)p.pushLight(C),C.castShadow&&p.pushShadow(C);else if(C.isSprite){if(!C.frustumCulled||L.intersectsSprite(C)){K&&le.setFromMatrixPosition(C.matrixWorld).applyMatrix4(ie);const Ee=Q.update(C),ke=C.material;ke.visible&&h.push(C,Ee,ke,j,le.z,null)}}else if((C.isMesh||C.isLine||C.isPoints)&&(!C.frustumCulled||L.intersectsObject(C))){const Ee=Q.update(C),ke=C.material;if(K&&(C.boundingSphere!==void 0?(C.boundingSphere===null&&C.computeBoundingSphere(),le.copy(C.boundingSphere.center)):(Ee.boundingSphere===null&&Ee.computeBoundingSphere(),le.copy(Ee.boundingSphere.center)),le.applyMatrix4(C.matrixWorld).applyMatrix4(ie)),Array.isArray(ke)){const Oe=Ee.groups;for(let $e=0,Ye=Oe.length;$e<Ye;$e++){const Fe=Oe[$e],rt=ke[Fe.materialIndex];rt&&rt.visible&&h.push(C,Ee,rt,j,le.z,Fe)}}else ke.visible&&h.push(C,Ee,ke,j,le.z,null)}}const ge=C.children;for(let Ee=0,ke=ge.length;Ee<ke;Ee++)Ka(ge[Ee],G,j,K)}function tu(C,G,j,K){const V=C.opaque,ge=C.transmissive,Ee=C.transparent;p.setupLightsView(j),N===!0&&me.setGlobalState(m.clippingPlanes,j),K&&fe.viewport(S.copy(K)),V.length>0&&_o(V,G,j),ge.length>0&&_o(ge,G,j),Ee.length>0&&_o(Ee,G,j),fe.buffers.depth.setTest(!0),fe.buffers.depth.setMask(!0),fe.buffers.color.setMask(!0),fe.setPolygonOffset(!1)}function nu(C,G,j,K){if((j.isScene===!0?j.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[K.id]===void 0&&(p.state.transmissionRenderTarget[K.id]=new hr(1,1,{generateMipmaps:!0,type:Ce.has("EXT_color_buffer_half_float")||Ce.has("EXT_color_buffer_float")?oo:pi,minFilter:ar,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:nt.workingColorSpace}));const ge=p.state.transmissionRenderTarget[K.id],Ee=K.viewport||S;ge.setSize(Ee.z,Ee.w);const ke=m.getRenderTarget();m.setRenderTarget(ge),m.getClearColor(B),D=m.getClearAlpha(),D<1&&m.setClearColor(16777215,.5),m.clear(),Se&&Ve.render(j);const Oe=m.toneMapping;m.toneMapping=zi;const $e=K.viewport;if(K.viewport!==void 0&&(K.viewport=void 0),p.setupLightsView(K),N===!0&&me.setGlobalState(m.clippingPlanes,K),_o(C,j,K),I.updateMultisampleRenderTarget(ge),I.updateRenderTargetMipmap(ge),Ce.has("WEBGL_multisampled_render_to_texture")===!1){let Ye=!1;for(let Fe=0,rt=G.length;Fe<rt;Fe++){const gt=G[Fe],xt=gt.object,on=gt.geometry,ot=gt.material,Be=gt.group;if(ot.side===Nn&&xt.layers.test(K.layers)){const Kn=ot.side;ot.side=sn,ot.needsUpdate=!0,iu(xt,j,K,on,ot,Be),ot.side=Kn,ot.needsUpdate=!0,Ye=!0}}Ye===!0&&(I.updateMultisampleRenderTarget(ge),I.updateRenderTargetMipmap(ge))}m.setRenderTarget(ke),m.setClearColor(B,D),$e!==void 0&&(K.viewport=$e),m.toneMapping=Oe}function _o(C,G,j){const K=G.isScene===!0?G.overrideMaterial:null;for(let V=0,ge=C.length;V<ge;V++){const Ee=C[V],ke=Ee.object,Oe=Ee.geometry,$e=K===null?Ee.material:K,Ye=Ee.group;ke.layers.test(j.layers)&&iu(ke,G,j,Oe,$e,Ye)}}function iu(C,G,j,K,V,ge){C.onBeforeRender(m,G,j,K,V,ge),C.modelViewMatrix.multiplyMatrices(j.matrixWorldInverse,C.matrixWorld),C.normalMatrix.getNormalMatrix(C.modelViewMatrix),V.onBeforeRender(m,G,j,K,C,ge),V.transparent===!0&&V.side===Nn&&V.forceSinglePass===!1?(V.side=sn,V.needsUpdate=!0,m.renderBufferDirect(j,G,K,V,C,ge),V.side=Vi,V.needsUpdate=!0,m.renderBufferDirect(j,G,K,V,C,ge),V.side=Nn):m.renderBufferDirect(j,G,K,V,C,ge),C.onAfterRender(m,G,j,K,V,ge)}function go(C,G,j){G.isScene!==!0&&(G=xe);const K=_e.get(C),V=p.state.lights,ge=p.state.shadowsArray,Ee=V.state.version,ke=Ae.getParameters(C,V.state,ge,G,j),Oe=Ae.getProgramCacheKey(ke);let $e=K.programs;K.environment=C.isMeshStandardMaterial?G.environment:null,K.fog=G.fog,K.envMap=(C.isMeshStandardMaterial?$:T).get(C.envMap||K.environment),K.envMapRotation=K.environment!==null&&C.envMap===null?G.environmentRotation:C.envMapRotation,$e===void 0&&(C.addEventListener("dispose",qe),$e=new Map,K.programs=$e);let Ye=$e.get(Oe);if(Ye!==void 0){if(K.currentProgram===Ye&&K.lightsStateVersion===Ee)return su(C,ke),Ye}else ke.uniforms=Ae.getUniforms(C),C.onBeforeCompile(ke,m),Ye=Ae.acquireProgram(ke,Oe),$e.set(Oe,Ye),K.uniforms=ke.uniforms;const Fe=K.uniforms;return(!C.isShaderMaterial&&!C.isRawShaderMaterial||C.clipping===!0)&&(Fe.clippingPlanes=me.uniform),su(C,ke),K.needsLights=Um(C),K.lightsStateVersion=Ee,K.needsLights&&(Fe.ambientLightColor.value=V.state.ambient,Fe.lightProbe.value=V.state.probe,Fe.directionalLights.value=V.state.directional,Fe.directionalLightShadows.value=V.state.directionalShadow,Fe.spotLights.value=V.state.spot,Fe.spotLightShadows.value=V.state.spotShadow,Fe.rectAreaLights.value=V.state.rectArea,Fe.ltc_1.value=V.state.rectAreaLTC1,Fe.ltc_2.value=V.state.rectAreaLTC2,Fe.pointLights.value=V.state.point,Fe.pointLightShadows.value=V.state.pointShadow,Fe.hemisphereLights.value=V.state.hemi,Fe.directionalShadowMap.value=V.state.directionalShadowMap,Fe.directionalShadowMatrix.value=V.state.directionalShadowMatrix,Fe.spotShadowMap.value=V.state.spotShadowMap,Fe.spotLightMatrix.value=V.state.spotLightMatrix,Fe.spotLightMap.value=V.state.spotLightMap,Fe.pointShadowMap.value=V.state.pointShadowMap,Fe.pointShadowMatrix.value=V.state.pointShadowMatrix),K.currentProgram=Ye,K.uniformsList=null,Ye}function ru(C){if(C.uniformsList===null){const G=C.currentProgram.getUniforms();C.uniformsList=ra.seqWithValue(G.seq,C.uniforms)}return C.uniformsList}function su(C,G){const j=_e.get(C);j.outputColorSpace=G.outputColorSpace,j.batching=G.batching,j.batchingColor=G.batchingColor,j.instancing=G.instancing,j.instancingColor=G.instancingColor,j.instancingMorph=G.instancingMorph,j.skinning=G.skinning,j.morphTargets=G.morphTargets,j.morphNormals=G.morphNormals,j.morphColors=G.morphColors,j.morphTargetsCount=G.morphTargetsCount,j.numClippingPlanes=G.numClippingPlanes,j.numIntersection=G.numClipIntersection,j.vertexAlphas=G.vertexAlphas,j.vertexTangents=G.vertexTangents,j.toneMapping=G.toneMapping}function Lm(C,G,j,K,V){G.isScene!==!0&&(G=xe),I.resetTextureUnits();const ge=G.fog,Ee=K.isMeshStandardMaterial?G.environment:null,ke=M===null?m.outputColorSpace:M.isXRRenderTarget===!0?M.texture.colorSpace:fs,Oe=(K.isMeshStandardMaterial?$:T).get(K.envMap||Ee),$e=K.vertexColors===!0&&!!j.attributes.color&&j.attributes.color.itemSize===4,Ye=!!j.attributes.tangent&&(!!K.normalMap||K.anisotropy>0),Fe=!!j.morphAttributes.position,rt=!!j.morphAttributes.normal,gt=!!j.morphAttributes.color;let xt=zi;K.toneMapped&&(M===null||M.isXRRenderTarget===!0)&&(xt=m.toneMapping);const on=j.morphAttributes.position||j.morphAttributes.normal||j.morphAttributes.color,ot=on!==void 0?on.length:0,Be=_e.get(K),Kn=p.state.lights;if(N===!0&&(q===!0||C!==g)){const xn=C===g&&K.id===x;me.setState(K,C,xn)}let at=!1;K.version===Be.__version?(Be.needsLights&&Be.lightsStateVersion!==Kn.state.version||Be.outputColorSpace!==ke||V.isBatchedMesh&&Be.batching===!1||!V.isBatchedMesh&&Be.batching===!0||V.isBatchedMesh&&Be.batchingColor===!0&&V.colorTexture===null||V.isBatchedMesh&&Be.batchingColor===!1&&V.colorTexture!==null||V.isInstancedMesh&&Be.instancing===!1||!V.isInstancedMesh&&Be.instancing===!0||V.isSkinnedMesh&&Be.skinning===!1||!V.isSkinnedMesh&&Be.skinning===!0||V.isInstancedMesh&&Be.instancingColor===!0&&V.instanceColor===null||V.isInstancedMesh&&Be.instancingColor===!1&&V.instanceColor!==null||V.isInstancedMesh&&Be.instancingMorph===!0&&V.morphTexture===null||V.isInstancedMesh&&Be.instancingMorph===!1&&V.morphTexture!==null||Be.envMap!==Oe||K.fog===!0&&Be.fog!==ge||Be.numClippingPlanes!==void 0&&(Be.numClippingPlanes!==me.numPlanes||Be.numIntersection!==me.numIntersection)||Be.vertexAlphas!==$e||Be.vertexTangents!==Ye||Be.morphTargets!==Fe||Be.morphNormals!==rt||Be.morphColors!==gt||Be.toneMapping!==xt||Be.morphTargetsCount!==ot)&&(at=!0):(at=!0,Be.__version=K.version);let Pn=Be.currentProgram;at===!0&&(Pn=go(K,G,V));let vr=!1,un=!1,gs=!1;const bt=Pn.getUniforms(),zn=Be.uniforms;if(fe.useProgram(Pn.program)&&(vr=!0,un=!0,gs=!0),K.id!==x&&(x=K.id,un=!0),vr||g!==C){fe.buffers.depth.getReversed()?(W.copy(C.projectionMatrix),V0(W),W0(W),bt.setValue(k,"projectionMatrix",W)):bt.setValue(k,"projectionMatrix",C.projectionMatrix),bt.setValue(k,"viewMatrix",C.matrixWorldInverse);const xi=bt.map.cameraPosition;xi!==void 0&&xi.setValue(k,ne.setFromMatrixPosition(C.matrixWorld)),Ue.logarithmicDepthBuffer&&bt.setValue(k,"logDepthBufFC",2/(Math.log(C.far+1)/Math.LN2)),(K.isMeshPhongMaterial||K.isMeshToonMaterial||K.isMeshLambertMaterial||K.isMeshBasicMaterial||K.isMeshStandardMaterial||K.isShaderMaterial)&&bt.setValue(k,"isOrthographic",C.isOrthographicCamera===!0),g!==C&&(g=C,un=!0,gs=!0)}if(V.isSkinnedMesh){bt.setOptional(k,V,"bindMatrix"),bt.setOptional(k,V,"bindMatrixInverse");const xn=V.skeleton;xn&&(xn.boneTexture===null&&xn.computeBoneTexture(),bt.setValue(k,"boneTexture",xn.boneTexture,I))}V.isBatchedMesh&&(bt.setOptional(k,V,"batchingTexture"),bt.setValue(k,"batchingTexture",V._matricesTexture,I),bt.setOptional(k,V,"batchingIdTexture"),bt.setValue(k,"batchingIdTexture",V._indirectTexture,I),bt.setOptional(k,V,"batchingColorTexture"),V._colorsTexture!==null&&bt.setValue(k,"batchingColorTexture",V._colorsTexture,I));const vs=j.morphAttributes;if((vs.position!==void 0||vs.normal!==void 0||vs.color!==void 0)&&Xe.update(V,j,Pn),(un||Be.receiveShadow!==V.receiveShadow)&&(Be.receiveShadow=V.receiveShadow,bt.setValue(k,"receiveShadow",V.receiveShadow)),K.isMeshGouraudMaterial&&K.envMap!==null&&(zn.envMap.value=Oe,zn.flipEnvMap.value=Oe.isCubeTexture&&Oe.isRenderTargetTexture===!1?-1:1),K.isMeshStandardMaterial&&K.envMap===null&&G.environment!==null&&(zn.envMapIntensity.value=G.environmentIntensity),un&&(bt.setValue(k,"toneMappingExposure",m.toneMappingExposure),Be.needsLights&&Dm(zn,gs),ge&&K.fog===!0&&Me.refreshFogUniforms(zn,ge),Me.refreshMaterialUniforms(zn,K,H,ae,p.state.transmissionRenderTarget[C.id]),ra.upload(k,ru(Be),zn,I)),K.isShaderMaterial&&K.uniformsNeedUpdate===!0&&(ra.upload(k,ru(Be),zn,I),K.uniformsNeedUpdate=!1),K.isSpriteMaterial&&bt.setValue(k,"center",V.center),bt.setValue(k,"modelViewMatrix",V.modelViewMatrix),bt.setValue(k,"normalMatrix",V.normalMatrix),bt.setValue(k,"modelMatrix",V.matrixWorld),K.isShaderMaterial||K.isRawShaderMaterial){const xn=K.uniformsGroups;for(let xi=0,bi=xn.length;xi<bi;xi++){const ou=xn[xi];z.update(ou,Pn),z.bind(ou,Pn)}}return Pn}function Dm(C,G){C.ambientLightColor.needsUpdate=G,C.lightProbe.needsUpdate=G,C.directionalLights.needsUpdate=G,C.directionalLightShadows.needsUpdate=G,C.pointLights.needsUpdate=G,C.pointLightShadows.needsUpdate=G,C.spotLights.needsUpdate=G,C.spotLightShadows.needsUpdate=G,C.rectAreaLights.needsUpdate=G,C.hemisphereLights.needsUpdate=G}function Um(C){return C.isMeshLambertMaterial||C.isMeshToonMaterial||C.isMeshPhongMaterial||C.isMeshStandardMaterial||C.isShadowMaterial||C.isShaderMaterial&&C.lights===!0}this.getActiveCubeFace=function(){return y},this.getActiveMipmapLevel=function(){return E},this.getRenderTarget=function(){return M},this.setRenderTargetTextures=function(C,G,j){_e.get(C.texture).__webglTexture=G,_e.get(C.depthTexture).__webglTexture=j;const K=_e.get(C);K.__hasExternalTextures=!0,K.__autoAllocateDepthBuffer=j===void 0,K.__autoAllocateDepthBuffer||Ce.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),K.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(C,G){const j=_e.get(C);j.__webglFramebuffer=G,j.__useDefaultFramebuffer=G===void 0},this.setRenderTarget=function(C,G=0,j=0){M=C,y=G,E=j;let K=!0,V=null,ge=!1,Ee=!1;if(C){const Oe=_e.get(C);if(Oe.__useDefaultFramebuffer!==void 0)fe.bindFramebuffer(k.FRAMEBUFFER,null),K=!1;else if(Oe.__webglFramebuffer===void 0)I.setupRenderTarget(C);else if(Oe.__hasExternalTextures)I.rebindTextures(C,_e.get(C.texture).__webglTexture,_e.get(C.depthTexture).__webglTexture);else if(C.depthBuffer){const Fe=C.depthTexture;if(Oe.__boundDepthTexture!==Fe){if(Fe!==null&&_e.has(Fe)&&(C.width!==Fe.image.width||C.height!==Fe.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");I.setupDepthRenderbuffer(C)}}const $e=C.texture;($e.isData3DTexture||$e.isDataArrayTexture||$e.isCompressedArrayTexture)&&(Ee=!0);const Ye=_e.get(C).__webglFramebuffer;C.isWebGLCubeRenderTarget?(Array.isArray(Ye[G])?V=Ye[G][j]:V=Ye[G],ge=!0):C.samples>0&&I.useMultisampledRTT(C)===!1?V=_e.get(C).__webglMultisampledFramebuffer:Array.isArray(Ye)?V=Ye[j]:V=Ye,S.copy(C.viewport),P.copy(C.scissor),F=C.scissorTest}else S.copy(he).multiplyScalar(H).floor(),P.copy(ee).multiplyScalar(H).floor(),F=X;if(fe.bindFramebuffer(k.FRAMEBUFFER,V)&&K&&fe.drawBuffers(C,V),fe.viewport(S),fe.scissor(P),fe.setScissorTest(F),ge){const Oe=_e.get(C.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_CUBE_MAP_POSITIVE_X+G,Oe.__webglTexture,j)}else if(Ee){const Oe=_e.get(C.texture),$e=G||0;k.framebufferTextureLayer(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,Oe.__webglTexture,j||0,$e)}x=-1},this.readRenderTargetPixels=function(C,G,j,K,V,ge,Ee){if(!(C&&C.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let ke=_e.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&Ee!==void 0&&(ke=ke[Ee]),ke){fe.bindFramebuffer(k.FRAMEBUFFER,ke);try{const Oe=C.texture,$e=Oe.format,Ye=Oe.type;if(!Ue.textureFormatReadable($e)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Ue.textureTypeReadable(Ye)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}G>=0&&G<=C.width-K&&j>=0&&j<=C.height-V&&k.readPixels(G,j,K,V,Ke.convert($e),Ke.convert(Ye),ge)}finally{const Oe=M!==null?_e.get(M).__webglFramebuffer:null;fe.bindFramebuffer(k.FRAMEBUFFER,Oe)}}},this.readRenderTargetPixelsAsync=async function(C,G,j,K,V,ge,Ee){if(!(C&&C.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ke=_e.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&Ee!==void 0&&(ke=ke[Ee]),ke){const Oe=C.texture,$e=Oe.format,Ye=Oe.type;if(!Ue.textureFormatReadable($e))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Ue.textureTypeReadable(Ye))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(G>=0&&G<=C.width-K&&j>=0&&j<=C.height-V){fe.bindFramebuffer(k.FRAMEBUFFER,ke);const Fe=k.createBuffer();k.bindBuffer(k.PIXEL_PACK_BUFFER,Fe),k.bufferData(k.PIXEL_PACK_BUFFER,ge.byteLength,k.STREAM_READ),k.readPixels(G,j,K,V,Ke.convert($e),Ke.convert(Ye),0);const rt=M!==null?_e.get(M).__webglFramebuffer:null;fe.bindFramebuffer(k.FRAMEBUFFER,rt);const gt=k.fenceSync(k.SYNC_GPU_COMMANDS_COMPLETE,0);return k.flush(),await G0(k,gt,4),k.bindBuffer(k.PIXEL_PACK_BUFFER,Fe),k.getBufferSubData(k.PIXEL_PACK_BUFFER,0,ge),k.deleteBuffer(Fe),k.deleteSync(gt),ge}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(C,G=null,j=0){C.isTexture!==!0&&(ks("WebGLRenderer: copyFramebufferToTexture function signature has changed."),G=arguments[0]||null,C=arguments[1]);const K=Math.pow(2,-j),V=Math.floor(C.image.width*K),ge=Math.floor(C.image.height*K),Ee=G!==null?G.x:0,ke=G!==null?G.y:0;I.setTexture2D(C,0),k.copyTexSubImage2D(k.TEXTURE_2D,j,0,0,Ee,ke,V,ge),fe.unbindTexture()},this.copyTextureToTexture=function(C,G,j=null,K=null,V=0){C.isTexture!==!0&&(ks("WebGLRenderer: copyTextureToTexture function signature has changed."),K=arguments[0]||null,C=arguments[1],G=arguments[2],V=arguments[3]||0,j=null);let ge,Ee,ke,Oe,$e,Ye,Fe,rt,gt;const xt=C.isCompressedTexture?C.mipmaps[V]:C.image;j!==null?(ge=j.max.x-j.min.x,Ee=j.max.y-j.min.y,ke=j.isBox3?j.max.z-j.min.z:1,Oe=j.min.x,$e=j.min.y,Ye=j.isBox3?j.min.z:0):(ge=xt.width,Ee=xt.height,ke=xt.depth||1,Oe=0,$e=0,Ye=0),K!==null?(Fe=K.x,rt=K.y,gt=K.z):(Fe=0,rt=0,gt=0);const on=Ke.convert(G.format),ot=Ke.convert(G.type);let Be;G.isData3DTexture?(I.setTexture3D(G,0),Be=k.TEXTURE_3D):G.isDataArrayTexture||G.isCompressedArrayTexture?(I.setTexture2DArray(G,0),Be=k.TEXTURE_2D_ARRAY):(I.setTexture2D(G,0),Be=k.TEXTURE_2D),k.pixelStorei(k.UNPACK_FLIP_Y_WEBGL,G.flipY),k.pixelStorei(k.UNPACK_PREMULTIPLY_ALPHA_WEBGL,G.premultiplyAlpha),k.pixelStorei(k.UNPACK_ALIGNMENT,G.unpackAlignment);const Kn=k.getParameter(k.UNPACK_ROW_LENGTH),at=k.getParameter(k.UNPACK_IMAGE_HEIGHT),Pn=k.getParameter(k.UNPACK_SKIP_PIXELS),vr=k.getParameter(k.UNPACK_SKIP_ROWS),un=k.getParameter(k.UNPACK_SKIP_IMAGES);k.pixelStorei(k.UNPACK_ROW_LENGTH,xt.width),k.pixelStorei(k.UNPACK_IMAGE_HEIGHT,xt.height),k.pixelStorei(k.UNPACK_SKIP_PIXELS,Oe),k.pixelStorei(k.UNPACK_SKIP_ROWS,$e),k.pixelStorei(k.UNPACK_SKIP_IMAGES,Ye);const gs=C.isDataArrayTexture||C.isData3DTexture,bt=G.isDataArrayTexture||G.isData3DTexture;if(C.isRenderTargetTexture||C.isDepthTexture){const zn=_e.get(C),vs=_e.get(G),xn=_e.get(zn.__renderTarget),xi=_e.get(vs.__renderTarget);fe.bindFramebuffer(k.READ_FRAMEBUFFER,xn.__webglFramebuffer),fe.bindFramebuffer(k.DRAW_FRAMEBUFFER,xi.__webglFramebuffer);for(let bi=0;bi<ke;bi++)gs&&k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,_e.get(C).__webglTexture,V,Ye+bi),C.isDepthTexture?(bt&&k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,_e.get(G).__webglTexture,V,gt+bi),k.blitFramebuffer(Oe,$e,ge,Ee,Fe,rt,ge,Ee,k.DEPTH_BUFFER_BIT,k.NEAREST)):bt?k.copyTexSubImage3D(Be,V,Fe,rt,gt+bi,Oe,$e,ge,Ee):k.copyTexSubImage2D(Be,V,Fe,rt,gt+bi,Oe,$e,ge,Ee);fe.bindFramebuffer(k.READ_FRAMEBUFFER,null),fe.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else bt?C.isDataTexture||C.isData3DTexture?k.texSubImage3D(Be,V,Fe,rt,gt,ge,Ee,ke,on,ot,xt.data):G.isCompressedArrayTexture?k.compressedTexSubImage3D(Be,V,Fe,rt,gt,ge,Ee,ke,on,xt.data):k.texSubImage3D(Be,V,Fe,rt,gt,ge,Ee,ke,on,ot,xt):C.isDataTexture?k.texSubImage2D(k.TEXTURE_2D,V,Fe,rt,ge,Ee,on,ot,xt.data):C.isCompressedTexture?k.compressedTexSubImage2D(k.TEXTURE_2D,V,Fe,rt,xt.width,xt.height,on,xt.data):k.texSubImage2D(k.TEXTURE_2D,V,Fe,rt,ge,Ee,on,ot,xt);k.pixelStorei(k.UNPACK_ROW_LENGTH,Kn),k.pixelStorei(k.UNPACK_IMAGE_HEIGHT,at),k.pixelStorei(k.UNPACK_SKIP_PIXELS,Pn),k.pixelStorei(k.UNPACK_SKIP_ROWS,vr),k.pixelStorei(k.UNPACK_SKIP_IMAGES,un),V===0&&G.generateMipmaps&&k.generateMipmap(Be),fe.unbindTexture()},this.copyTextureToTexture3D=function(C,G,j=null,K=null,V=0){return C.isTexture!==!0&&(ks("WebGLRenderer: copyTextureToTexture3D function signature has changed."),j=arguments[0]||null,K=arguments[1]||null,C=arguments[2],G=arguments[3],V=arguments[4]||0),ks('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(C,G,j,K,V)},this.initRenderTarget=function(C){_e.get(C).__webglFramebuffer===void 0&&I.setupRenderTarget(C)},this.initTexture=function(C){C.isCubeTexture?I.setTextureCube(C,0):C.isData3DTexture?I.setTexture3D(C,0):C.isDataArrayTexture||C.isCompressedArrayTexture?I.setTexture2DArray(C,0):I.setTexture2D(C,0),fe.unbindTexture()},this.resetState=function(){y=0,E=0,M=null,fe.reset(),_t.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return fi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const n=this.getContext();n.drawingBufferColorspace=nt._getDrawingBufferColorSpace(e),n.unpackColorSpace=nt._getUnpackColorSpace()}}class nx extends gn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new mi,this.environmentIntensity=1,this.environmentRotation=new mi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,n){return super.copy(e,n),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const n=super.toJSON(e);return this.fog!==null&&(n.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(n.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(n.object.backgroundIntensity=this.backgroundIntensity),n.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(n.object.environmentIntensity=this.environmentIntensity),n.object.environmentRotation=this.environmentRotation.toArray(),n}}class ix extends Zt{constructor(e=null,n=1,i=1,r,s,o,a,c,l=_n,f=_n,u,_){super(null,o,a,c,l,f,r,s,u,_),this.isDataTexture=!0,this.image={data:e,width:n,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class ga extends vn{constructor(e,n,i,r=1){super(e,n,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const Dr=new vt,ad=new vt,Bo=[],cd=new mr,rx=new vt,Ss=new rn,ws=new hs;class Jh extends rn{constructor(e,n,i){super(e,n),this.isInstancedMesh=!0,this.instanceMatrix=new ga(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<i;r++)this.setMatrixAt(r,rx)}computeBoundingBox(){const e=this.geometry,n=this.count;this.boundingBox===null&&(this.boundingBox=new mr),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<n;i++)this.getMatrixAt(i,Dr),cd.copy(e.boundingBox).applyMatrix4(Dr),this.boundingBox.union(cd)}computeBoundingSphere(){const e=this.geometry,n=this.count;this.boundingSphere===null&&(this.boundingSphere=new hs),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<n;i++)this.getMatrixAt(i,Dr),ws.copy(e.boundingSphere).applyMatrix4(Dr),this.boundingSphere.union(ws)}copy(e,n){return super.copy(e,n),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,n){n.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,n){n.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,n){const i=n.morphTargetInfluences,r=this.morphTexture.source.data.data,s=i.length+1,o=e*s+1;for(let a=0;a<i.length;a++)i[a]=r[o+a]}raycast(e,n){const i=this.matrixWorld,r=this.count;if(Ss.geometry=this.geometry,Ss.material=this.material,Ss.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ws.copy(this.boundingSphere),ws.applyMatrix4(i),e.ray.intersectsSphere(ws)!==!1))for(let s=0;s<r;s++){this.getMatrixAt(s,Dr),ad.multiplyMatrices(i,Dr),Ss.matrixWorld=ad,Ss.raycast(e,Bo);for(let o=0,a=Bo.length;o<a;o++){const c=Bo[o];c.instanceId=s,c.object=this,n.push(c)}Bo.length=0}}setColorAt(e,n){this.instanceColor===null&&(this.instanceColor=new ga(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),n.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,n){n.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,n){const i=n.morphTargetInfluences,r=i.length+1;this.morphTexture===null&&(this.morphTexture=new ix(new Float32Array(r*this.count),r,this.count,mf,$n));const s=this.morphTexture.source.data.data;let o=0;for(let l=0;l<i.length;l++)o+=i[l];const a=this.geometry.morphTargetsRelative?1:1-o,c=r*e;s[c]=a,s.set(i,c+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}}class lo extends Zt{constructor(e,n,i,r,s,o,a,c,l){super(e,n,i,r,s,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:uf}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=uf);const sx=t=>t/2**32|0,ox=t=>t>>>0;function ax(t,e,n,i){const r=sx(n),s=ox(n);t.setUint32(e,i?s:r,i),t.setUint32(e+4,i?r:s,i)}function Fl(t){return t instanceof Uint8Array||ArrayBuffer.isView(t)&&t.constructor.name==="Uint8Array"&&"BYTES_PER_ELEMENT"in t&&t.BYTES_PER_ELEMENT===1}const Js=t=>t?`"${t}" `:"";function Tn(t,e=""){if(typeof t!="number")throw new TypeError(Js(e)+"expected number, got "+typeof t);if(!Number.isSafeInteger(t)||t<0)throw new RangeError(Js(e)+"expected integer >= 0, got "+t);return t}function yf(t,e="outputLen"){if(Tn(t,e),t>=2**29)throw new RangeError(Js(e)+"expected fewer than 2^29 bytes");return t}function cx(t,e=""){if(typeof t!="boolean")throw new TypeError(Js(e)+"expected boolean, got type="+typeof t);return t}function qi(t,e,n=""){if(Fl(t)&&(e===void 0||t.length===e))return t;e!==void 0&&Tn(e,"length");const i=Fl(t),r=e!==void 0?` of length ${e}`:"",s=i?`length=${t.length}`:`type=${typeof t}`,o=Js(n)+"expected Uint8Array"+r+", got "+s;throw i?new RangeError(o):new TypeError(o)}function Qh(t){if(typeof t!="function"||typeof t.create!="function")throw new TypeError("expected hash wrapped by utils.createHasher");if(Object.prototype.hasOwnProperty.call(t,"tupleMode")&&t.tupleMode)throw new TypeError("expected a byte-stream hash");if(Tn(t.outputLen),Tn(t.blockLen),t.outputLen<1||t.blockLen<1)throw new Error("hash blockLen / outputLen must be >= 1")}function Hi(t,e=!0){if(e!==!0&&e!==!1)throw new TypeError('"checkFinished" expected boolean, got type='+typeof e);if(t.destroyed)throw new Error("hash was destroyed");if(e&&t.finished)throw new Error("digest() was already called")}function Mf(t,e){qi(t,void 0,"output");const n=e.outputLen;if(!(t.length>=n))throw new RangeError('"output" expected length >= '+n)}function lx(t){return new Int32Array(t.buffer,t.byteOffset,Math.floor(t.byteLength/4))}function Bl(...t){for(let e=0;e<t.length;e++)t[e].fill(0)}function ld(t){return new DataView(t.buffer,t.byteOffset,t.byteLength)}const ep=new Uint8Array(new Uint32Array([287454020]).buffer)[0]===68;function fx(t){return t<<24&4278190080|t<<8&16711680|t>>>8&65280|t>>>24&255}function ux(t){for(let e=0;e<t.length;e++)t[e]=fx(t[e]);return t}const va=ep?t=>t:ux,tp=typeof Uint8Array.from([]).toHex=="function"&&typeof Uint8Array.fromHex=="function",dx=Array.from({length:256},(t,e)=>e.toString(16).padStart(2,"0"));function Xi(t){if(qi(t),tp)return t.toHex();const e=[];let n="";for(const i of t)e.push(dx[i]),e.length===4096&&(n+=e.join(""),e.length=0);return n+e.join("")}function fd(t){return t>=48&&t<=57?t-48:t>=65&&t<=70?t-55:t>=97&&t<=102?t-87:void 0}function ms(t){if(typeof t!="string")throw new TypeError("hex string expected, got "+typeof t);if(tp)try{return Uint8Array.fromHex(t)}catch(r){throw r instanceof SyntaxError?new RangeError(r.message):r}const e=t.length,n=e/2;if(e%2)throw new RangeError("hex string expected, got unpadded hex of length "+e);const i=new Uint8Array(n);for(let r=0,s=0;r<n;r++,s+=2){const o=fd(t.charCodeAt(s)),a=fd(t.charCodeAt(s+1));if(o===void 0||a===void 0){const c=t[s]+t[s+1];throw new RangeError('hex string expected, got non-hex character "'+c+'" at index '+s)}i[r]=o*16+a}return i}function hx(...t){let e=0;for(let i=0;i<t.length;i++){const r=t[i];qi(r),e+=r.length}const n=new Uint8Array(e);for(let i=0,r=0;i<t.length;i++){const s=t[i];n.set(s,r),r+=s.length}return n}function px(t,e){try{return yf(t.outputLen),t.update(e).digest()}catch(n){throw t.destroy(),n}}function mx(t){let e;try{return e=new Uint8Array(yf(t.outputLen)),t.digestInto(e),e}catch(n){throw e&&Bl(e),t.destroy(),n}}function np(t,e,n,i=!1){const r=Uint8Array.prototype,s=Object.getPrototypeOf,o=ArrayBuffer.isView,a=Object.prototype.hasOwnProperty,c=Object.getOwnPropertyDescriptor(s(r),Symbol.toStringTag).get;return Object.freeze(Object.assign((f,u)=>i&&u!==void 0||!o(f)||s(f)!==r||c.call(f)!=="Uint8Array"||a.call(f,"length")||a.call(f,"buffer")||a.call(f,"byteOffset")||a.call(f,"byteLength")||f.length>e?t(f,u):n(f,f.length),t))}function _x(t,e,n){const i=e(void 0);return t.outputLen=i.outputLen,t.blockLen=i.blockLen,t.canXOF=i.canXOF,t.create=r=>e(r),n&&Object.assign(t,n),Object.freeze(t)}function ip(t,e){return _x((i,r)=>{const s=t(r);try{return s.update(i).digest()}catch(o){throw s.destroy(),o}},t,e)}function gx(t=32){Tn(t,"bytesLength");const e=typeof globalThis=="object"?globalThis.crypto:null;if(typeof(e==null?void 0:e.getRandomValues)!="function")throw new Error("crypto.getRandomValues must be defined");if(t>65536)throw new RangeError(`"bytesLength" expected <= 65536, got ${t}`);return e.getRandomValues(new Uint8Array(t))}const vx=t=>({oid:Uint8Array.from([6,9,96,134,72,1,101,3,4,2,t])});class xx{constructor(e,n,i,r){Y(this,"blockLen");Y(this,"outputLen");Y(this,"canXOF",!1);Y(this,"padOffset");Y(this,"isLE");Y(this,"buffer");Y(this,"view");Y(this,"finished",!1);Y(this,"length",0);Y(this,"pos",0);Y(this,"destroyed",!1);Tn(e,"blockLen"),Tn(n,"outputLen"),Tn(i,"padOffset"),cx(r,"isLE"),this.blockLen=e,this.outputLen=n,this.padOffset=i,this.isLE=r,this.buffer=new Uint8Array(e),this.view=ld(this.buffer)}update(e){Hi(this),qi(e);const{view:n,buffer:i,blockLen:r}=this,s=e.length;let o=!1;for(let a=0;a<s;){const c=Math.min(r-this.pos,s-a);if(c===r){if(s-a<2*r&&e.byteLength-a>=r){i.set(s===r?e:e.subarray(a,a+r)),this.process(n,0),i.fill(0),a+=r,o=!0;continue}const l=ld(e);for(;r<=s-a;a+=r)this.process(l,a);o=!0;continue}i.set(a===0&&c===s?e:e.subarray(a,a+c),this.pos),this.pos+=c,a+=c,this.pos===r&&(this.process(n,0),this.pos=0,o=!0)}return this.length+=e.length,o&&this.roundClean(),this}digestInto(e){Hi(this),Mf(e,this),this.finished=!0;const{buffer:n,view:i,blockLen:r,isLE:s}=this;let{pos:o}=this;n[o++]=128,n.fill(0,o),this.padOffset>r-o&&(this.process(i,0),n.fill(0)),ax(i,r-8,this.length*8,s),this.process(i,0),this.roundClean();const a=this.outputLen,c=a/4,l=this.get();if(a%4||c>l.length)throw new Error("invalid outputLen");for(let f=0,u=0;f<c;f++,u+=4){const _=l[f];s?(e[u]=_,e[u+1]=_>>>8,e[u+2]=_>>>16,e[u+3]=_>>>24):(e[u]=_>>>24,e[u+1]=_>>>16,e[u+2]=_>>>8,e[u+3]=_)}}digest(){const{buffer:e,outputLen:n}=this;this.digestInto(e);const i=e.slice(0,n);return this.destroy(),i}_cloneIntoMeta(e){const{buffer:n,length:i,finished:r,destroyed:s,pos:o}=this;return e.destroyed=s,e.finished=r,e.length=i,e.pos=o,o&&e.buffer.set(n),e}clone(){return this._cloneInto()}}function rp(t,e,n){let i=0;for(let r=2,s=0;s<t.length;r++){let o=2;for(;r%o;)o++;if(o===r){const a=e(r)%1*4294967296|0;t[s++]=a,i=(i<<5)-i+a|0}}if(i!==n)throw new Error("invalid SHA2 constants");return t}const sp=rp(new Uint32Array(8),Math.sqrt,-1516613119),ud=rp(new Int32Array(64),Math.cbrt,-366505483),sa=new Int32Array(new ArrayBuffer(64));let Ec=!1;function bx(t,e,n){t[e]=n>>>24,t[e+1]=n>>>16,t[e+2]=n>>>8,t[e+3]=n}const yx=new Int32Array(8);function op(t,e){let n=t[0],i=t[1],r=t[2],s=t[3],o=t[4],a=t[5],c=t[6],l=t[7],f=0,u=0;for(let _=0;_<64;_+=2){const d=_&15;let v=e[d];if(_>=16){const p=e[d+1&15],A=e[d+14&15];v=(v+((p>>>7|p<<25)^(p>>>18|p<<14)^p>>>3)|0)+(e[d+9&15]+((A>>>17|A<<15)^(A>>>19|A<<13)^A>>>10)|0)|0,e[d]=v}f=((l+ud[_]|0)+v|0)+(c^o&(a^c))|0,f=f+((o>>>6|o<<26)^(o>>>11|o<<21)^(o>>>25|o<<7))|0,u=((n>>>2|n<<30)^(n>>>13|n<<19)^(n>>>22|n<<10))+(n&i^r&(n^i))|0,l=c,c=a,a=o,o=s+f|0,s=r,r=i,i=n,n=f+u|0;const b=_+1&15;let h=e[b];if(_>=16){const p=e[b+1&15],A=e[b+14&15];h=(h+((p>>>7|p<<25)^(p>>>18|p<<14)^p>>>3)|0)+(e[b+9&15]+((A>>>17|A<<15)^(A>>>19|A<<13)^A>>>10)|0)|0,e[b]=h}f=((l+ud[_+1]|0)+h|0)+(c^o&(a^c))|0,f=f+((o>>>6|o<<26)^(o>>>11|o<<21)^(o>>>25|o<<7))|0,u=((n>>>2|n<<30)^(n>>>13|n<<19)^(n>>>22|n<<10))+(n&i^r&(n^i))|0,l=c,c=a,a=o,o=s+f|0,s=r,r=i,i=n,n=f+u|0}t[0]=n+t[0]|0,t[1]=i+t[1]|0,t[2]=r+t[2]|0,t[3]=s+t[3]|0,t[4]=o+t[4]|0,t[5]=a+t[5]|0,t[6]=c+t[6]|0,t[7]=l+t[7]|0}function Mx(t,e,n,i,r,s){s.set(n);for(let a=0;;a+=64){const c=Math.min(64,Math.max(0,e-a));let l=0;for(;l+4<=c;l+=4){const d=a+l;r[l>>>2]=t[d]<<24|t[d+1]<<16|t[d+2]<<8|t[d+3]}for(let d=l>>>2;d<16;d++)r[d]=0;let f=0,u=24;for(;l<c;l++,u-=8)f|=t[a+l]<<u;e>=a&&c<64&&(r[l>>>2]=f|128<<u);const _=e-a<56;if(_&&(r[15]=e*8),op(s,r),_)break}const o=new Uint8Array(i);for(let a=0;a<i;a+=4)bx(o,a,s[a>>>2]);return o}function Sx(t,e,n,i){const r=!Ec,s=r?sa:new Int32Array(16),o=r?yx:new Int32Array(8);r&&(Ec=!0);try{return Mx(t,e,n,i,s,o)}finally{for(let a=0;a<16;a++)s[a]=0;for(let a=0;a<8;a++)o[a]=0;r&&(Ec=!1)}}function wx(t,e){const n=t.outputLen;return np(t,119,(i,r)=>Sx(i,r,e,n))}class Ex extends xx{constructor(n,i){super(64,n,8,!1);Y(this,"S");const r=new Int32Array(8);r.set(i),this.S=r}get(){return this.S}_cloneInto(n){return(n||(n=new this.constructor)).S.set(this.S),this._cloneIntoMeta(n)}process(n,i){for(let r=0;r<16;r++,i+=4)sa[r]=n.getInt32(i,!1);op(this.S,sa)}roundClean(){for(let n=0;n<16;n++)sa[n]=0}destroy(){this.destroyed=!0,this.buffer.fill(0);for(let n=0;n<8;n++)this.S[n]=0}}class Tx extends Ex{constructor(){super(32,sp)}}const ap=wx(ip(()=>new Tx,vx(1)),sp);/*! noble-curves - MIT License (c) 2022 Paul Miller (paulmillr.com) */function cp(t,e,n=()=>{}){if(!Array.isArray(t))throw new TypeError(`"${e}" expected array, got type=${typeof t}`);for(let i=0;i<t.length;i++)n(t[i],`${e}[${i}]`);return t}const jt=(t,e,n)=>qi(t,e,n),fo=Tn;function Ax(t,e=""){if(typeof t!="string"){const n=e&&`"${e}" `;throw new TypeError(n+"expected string, got type="+typeof t)}return t}function Yr(t,e="object"){if(t===null||typeof t!="object"||Array.isArray(t)||ArrayBuffer.isView(t)||Object.prototype.toString.call(t)!=="[object Object]")throw new TypeError(e==="object"?"expected valid options object":`"${e}" expected object, got type=${typeof t}`);return t}const dd=(t,e)=>Object.prototype.hasOwnProperty.call(t,e);function Tt(t,e){const n=t;if(dd(n,e))return t[e];if(e in n){for(let i=Object.getPrototypeOf(n);i!==null;i=Object.getPrototypeOf(i))if(dd(i,e)){if(i===Object.prototype)return;throw new TypeError(`param "${String(e)}" is invalid: expected own property`)}}}function Xs(t,e){if(typeof t!="function")throw new TypeError(`"${e}" is invalid: expected function, got ${typeof t}`);return t}const lp=Xi,ki=(...t)=>hx(...t),zl=t=>ms(t),Ba=Fl,Sf=t=>gx(t),xa=BigInt(0),hd=BigInt(1),Rx=t=>t?`"${t}" `:"";function Fn(t,e=""){if(typeof t!="boolean")throw new TypeError(Rx(e)+"expected boolean, got type="+typeof t);return t}function wf(t){if(typeof t=="bigint"){if(!lr(t))throw new RangeError("positive bigint expected, got "+t)}else fo(t);return t}function Hl(t,e=""){if(typeof t!="number"){const n=e&&`"${e}" `;throw new TypeError(n+"expected number, got type="+typeof t)}if(!Number.isSafeInteger(t)){const n=e&&`"${e}" `;throw new RangeError(n+"expected safe integer, got "+t)}}function zo(t){const e=wf(t).toString(16);return e.length&1?"0"+e:e}function fp(t){if(typeof t!="string")throw new TypeError("hex string expected, got "+typeof t);return t===""?xa:BigInt("0x"+t)}function as(t){return fp(Xi(t))}function up(t){return fp(Xi(Cx(qi(t)).reverse()))}function Ef(t,e){if(Tn(e),e===0)throw new Error("zero output length is invalid");t=wf(t);const n=e*2,i=t.toString(16);if(i.length>n)throw new RangeError("number is too large");return ms(i.padStart(n,"0"))}function dp(t,e){return Ef(t,e).reverse()}function Cx(t){return Uint8Array.from(jt(t))}function lr(t){return typeof t=="bigint"&&xa<=t}function hp(t,e,n){return lr(t)&&lr(e)&&lr(n)&&e<=t&&t<n}function pp(t,e,n,i){if(!hp(e,n,i))throw new RangeError("expected valid "+t+": "+n+" <= n < "+i+", got "+e)}function Tf(t){if(t<xa)throw new Error("expected non-negative bigint, got "+t);return t===xa?0:t.toString(2).length}const Af=t=>(fo(t,"n"),(hd<<BigInt(t))-hd);function Px(t,e,n){if(Tn(t,"hashLen"),Tn(e,"qByteLen"),typeof n!="function")throw new TypeError("hmacFn must be a function");const i=h=>new Uint8Array(h),r=Uint8Array.of(),s=Uint8Array.of(0),o=Uint8Array.of(1),a=1e3;let c=i(t),l=i(t),f=0;const u=()=>{c.fill(1),l.fill(0),f=0},_=(...h)=>n(l,ki(c,...h)),d=(h=r)=>{l=_(s,h),c=_(),h.length!==0&&(l=_(o,h),c=_())},v=()=>{if(f++>=a)throw new Error("drbg: tried max amount of iterations");let h=0;const p=[];for(;h<e;){c=_();const A=c.slice();p.push(A),h+=c.length}return ki(...p)};return(h,p)=>{u(),d(h);let A;for(;(A=p(v()))===void 0;)d();return u(),A}}function _r(t,e={},n={},i="object"){Yr(t,i),Yr(e,"fields"),Yr(n,"optFields");function r(o,a,c){const l=i==="object"?`param "${String(o)}"`:`"${i}.${String(o)}"`;let f;if(!c&&a==="function")f=t[o];else try{f=Tt(t,o)}catch{throw new TypeError(`${l} is invalid: expected own property`)}if(c&&f===void 0)return;const u=typeof f;if(u!==a||f===null)throw new TypeError(`${l} is invalid: expected ${a}, got ${u}`)}const s=(o,a)=>Object.entries(o).forEach(([c,l])=>r(c,l,a));s(e,!1),s(n,!0)}/*! noble-curves - MIT License (c) 2022 Paul Miller (paulmillr.com) */const Lt=BigInt(0),ht=BigInt(1),Oi=BigInt(2),mp=BigInt(3),Rf=BigInt(4),_p=BigInt(5),Ix=BigInt(7),gp=BigInt(8),Lx=BigInt(9),Dx=BigInt(15),vp=BigInt(16),Ux=BigInt("0x10000000000000000");function pn(t,e){if(e<=Lt)throw new Error("mod: expected positive modulus, got "+e);const n=t%e;return n>=Lt?n:e+n}function xp(t,e,n){if(n<=ht)throw new Error("pow: expected modulus > 1, got "+n);if(typeof e!="bigint")throw new TypeError("invalid exponent: expected bigint, got "+typeof e);if(e<Lt)throw new Error("invalid exponent, negatives unsupported");if(e===Lt)return ht;if(e===ht)return t;let i=t%n;if(i<Lt&&(i+=n),e<Ux){let a=ht;for(;e>Lt;)e&ht&&(a=a*i%n),i=i*i%n,e>>=ht;return a}const r=[];for(;e>Lt;)r.push(Number(e&Dx)),e>>=Rf;const s=new Array(16);s[0]=ht,s[1]=i;for(let a=2;a<16;a++)s[a]=s[a-1]*i%n;let o=s[r[r.length-1]];for(let a=r.length-2;a>=0;a--){o=o*o%n,o=o*o%n,o=o*o%n,o=o*o%n;const c=r[a];c!==0&&(o=o*s[c]%n)}return o}function yn(t,e,n){if(n<=ht)throw new Error("pow2: expected modulus > 1, got "+n);if(e<Lt)throw new Error("pow2: expected non-negative exponent, got "+e);let i=t;for(;e-- >Lt;)i*=i,i%=n;return i}function pd(t,e){if(t===Lt)throw new Error("invert: expected non-zero number");if(e<=ht)throw new Error("invert: expected modulus > 1, got "+e);let n=pn(t,e),i=e,r=Lt,s=ht;for(;n!==Lt;){const a=i/n,c=i-n*a,l=r-s*a;i=n,n=c,r=s,s=l}if(i!==ht)throw new Error("invert: does not exist");return pn(r,e)}function Nx(t,e){if(e<=ht)throw new Error("invertCt: expected prime modulus > 1, got "+e);const n=pn(t,e);if(n===Lt)throw new Error("invertCt: expected non-zero number");const i=xp(n,e-Oi,e);if(pn(n*i,e)!==ht)throw new Error("invertCt: does not exist");return i}function Cf(t,e,n){const i=t;if(!i.eql(i.sqr(e),n))throw new Error("Cannot find square root")}function Pf(t,e){if((t&ht)===Lt)throw new Error(e+": expected odd modulus, got "+t)}function bp(t,e){const n=t,i=(n.ORDER+ht)/Rf,r=n.pow(e,i);return Cf(n,r,e),r}function kx(t,e){const n=t,i=(n.ORDER-_p)/gp,r=n.mul(e,Oi),s=n.pow(r,i),o=n.mul(e,s),a=n.mul(n.mul(o,Oi),s),c=n.mul(o,n.sub(a,n.ONE));return Cf(n,c,e),c}function Ox(t){const e=za(t),n=yp(t),i=n(e,e.neg(e.ONE)),r=n(e,i),s=n(e,e.neg(i)),o=(t+Ix)/vp;return(a,c)=>{const l=a;let f=l.pow(c,o),u=l.mul(f,i);const _=l.mul(f,r),d=l.mul(f,s),v=l.eql(l.sqr(u),c),b=l.eql(l.sqr(_),c);f=l.cmov(f,u,v),u=l.cmov(d,_,b);const h=l.eql(l.sqr(u),c),p=l.cmov(f,u,h);return Cf(l,p,c),p}}function yp(t){if(t<mp)throw new Error("sqrt is not defined for small field");Pf(t,"tonelliShanks");let e=t-ht,n=0;for(;e%Oi===Lt;)e/=Oi,n++;let i=Oi;const r=za(t);for(;md(r,i)===1;)if(i++>1e3)throw new Error("Cannot find square root: probably non-prime P");if(n===1)return bp;let s=r.pow(i,e);const o=(e+ht)/Oi;return function(c,l){const f=c;if(f.is0(l))return l;if(md(f,l)!==1)throw new Error("Cannot find square root");let u=n,_=f.mul(f.ONE,s),d=f.pow(l,e),v=f.pow(l,o);for(;!f.eql(d,f.ONE);){if(f.is0(d))throw new Error("Cannot find square root: probably non-prime P");let b=1,h=f.sqr(d);for(;!f.eql(h,f.ONE);)if(b++,h=f.sqr(h),b===u)throw new Error("Cannot find square root");const p=ht<<BigInt(u-b-1),A=f.pow(_,p);u=b,_=f.sqr(A),d=f.mul(d,_),v=f.mul(v,A)}return v}}function Fx(t){return Pf(t,"Fp.sqrt"),t%Rf===mp?bp:t%gp===_p?kx:t%vp===Lx?Ox(t):yp(t)}const Bx=["create","isValid","is0","neg","inv","sqrt","sqr","eql","add","sub","mul","pow","div","addN","subN","mulN","sqrN"];function Qs(t){if(Yr(t,"field"),typeof t.ORDER!="bigint")throw new TypeError('param "ORDER" is invalid: expected bigint, got '+typeof t.ORDER);Hl(t.BYTES,"BYTES"),Hl(t.BITS,"BITS");for(const e of Bx)Xs(t[e],"field."+e);if(t.BYTES<1||t.BITS<1)throw new Error("invalid field: expected BYTES/BITS > 0");if(t.ORDER<=ht)throw new Error("invalid field: expected ORDER > 1, got "+t.ORDER);return t}function Mp(t,e,n=!1){Qs(t),cp(e,"nums"),Fn(n,"passZero");const i=t,r=new Array(e.length).fill(n?i.ZERO:void 0),s=e.reduce((a,c,l)=>i.is0(c)?a:(r[l]=a,i.mul(a,c)),i.ONE),o=i.inv(s);return e.reduceRight((a,c,l)=>i.is0(c)?a:(r[l]=i.mul(a,r[l]),i.mul(a,c)),o),r}function md(t,e){Qs(t);const n=t;Pf(n.ORDER,"FpLegendre");const i=(n.ORDER-ht)/Oi,r=n.pow(e,i),s=n.eql(r,n.ONE),o=n.eql(r,n.ZERO),a=n.eql(r,n.neg(n.ONE));if(!s&&!o&&!a)throw new Error("invalid Legendre symbol result");return s?1:o?0:-1}function zx(t,e){if(e!==void 0&&fo(e),t<=Lt)throw new Error("invalid n length: expected positive n, got "+t);if(e!==void 0&&e<1)throw new Error("invalid n length: expected positive bit length, got "+e);const n=Tf(t);if(e!==void 0&&e<n)throw new Error(`invalid n length: expected nBitLength (${e}) >= bitLen(n) (${n})`);const i=e!==void 0?e:n,r=Math.ceil(i/8);return{nBitLength:i,nByteLength:r}}const _d=new WeakMap;class gd{constructor(e,n={}){Y(this,"ORDER");Y(this,"BITS");Y(this,"BYTES");Y(this,"isLE");Y(this,"ZERO",Lt);Y(this,"ONE",ht);Y(this,"_lengths");Y(this,"_mod");if(e<=ht)throw new Error("invalid field: expected ORDER > 1, got "+e);let i;this.isLE=!1,_r(n,{},{BITS:"number",sqrt:"function",isLE:"boolean",allowedLengths:"object",modFromBytes:"boolean"});const r=Tt(n,"BITS"),s=Tt(n,"sqrt"),o=Tt(n,"isLE"),a=Tt(n,"allowedLengths"),c=Tt(n,"modFromBytes");typeof r=="number"&&(i=r),typeof s=="function"&&Object.defineProperty(this,"sqrt",{value:s,enumerable:!0}),typeof o=="boolean"&&(this.isLE=o),a&&(this._lengths=Object.freeze(a.slice())),typeof c=="boolean"&&(this._mod=c);const{nBitLength:l,nByteLength:f}=zx(e,i);if(f>2048)throw new Error("invalid field: expected ORDER of <= 2048 bytes");this.ORDER=e,this.BITS=l,this.BYTES=f,Object.freeze(this)}create(e){return pn(e,this.ORDER)}isValid(e){if(typeof e!="bigint")throw new TypeError("invalid field element: expected bigint, got "+typeof e);return Lt<=e&&e<this.ORDER}is0(e){return e===Lt}isValidNot0(e){return!this.is0(e)&&this.isValid(e)}isOdd(e){return(e&ht)===ht}neg(e){return pn(-e,this.ORDER)}eql(e,n){return e===n}sqr(e){return pn(e*e,this.ORDER)}add(e,n){return pn(e+n,this.ORDER)}sub(e,n){return pn(e-n,this.ORDER)}mul(e,n){return pn(e*n,this.ORDER)}pow(e,n){return xp(e,n,this.ORDER)}div(e,n){return pn(e*pd(n,this.ORDER),this.ORDER)}sqrN(e){return e*e}addN(e,n){return e+n}subN(e,n){return e-n}mulN(e,n){return e*n}inv(e){return pd(e,this.ORDER)}sqrt(e){let n=_d.get(this);return n||_d.set(this,n=Fx(this.ORDER)),n(this,e)}toBytes(e){return this.isLE?dp(e,this.BYTES):Ef(e,this.BYTES)}fromBytes(e,n=!1){jt(e),Fn(n,"skipValidation");const{_lengths:i,BYTES:r,isLE:s,ORDER:o,_mod:a}=this;if(i){if(e.length<1||!i.includes(e.length)||e.length>r)throw new Error("Field.fromBytes: expected "+i+" bytes, got "+e.length);const l=new Uint8Array(r);l.set(e,s?0:l.length-e.length),e=l}if(e.length!==r)throw new Error("Field.fromBytes: expected "+r+" bytes, got "+e.length);let c=s?up(e):as(e);if(a&&(c=pn(c,o)),!n&&!this.isValid(c))throw new Error("invalid field element: outside of range 0..ORDER");return c}invertBatch(e){return Mp(this,e,!0)}cmov(e,n,i){return Fn(i,"condition"),i?n:e}}function za(t,e={}){return Object.freeze(gd.prototype),new gd(t,e)}function Sp(t){if(typeof t!="bigint")throw new Error("field order must be bigint");if(t<=ht)throw new Error("field order must be greater than 1");const e=Tf(t-ht);return Math.ceil(e/8)}function If(t){const e=Sp(t);return e+Math.ceil(e/2)}function wp(t,e,n=!1){jt(t),Fn(n,"isLE");const i=t.length,r=Sp(e),s=Math.max(If(e),16);if(i<s||i>1024)throw new Error("expected "+s+"-1024 bytes of input, got "+i);const o=n?up(t):as(t),a=pn(o,e-ht)+ht;return n?dp(a,r):Ef(a,r)}/*! noble-curves - MIT License (c) 2022 Paul Miller (paulmillr.com) */const Lf=BigInt(0),eo=BigInt(1),Hx=BigInt(4),Tc=16,vd=128,Gx=5,xd=2**31;function uo(t){const e=t;if(typeof e!="function")throw new TypeError('"Point" expected constructor, got type='+typeof t);Xs(e.fromAffine,"Point.fromAffine"),Xs(e.fromBytes,"Point.fromBytes"),Xs(e.fromHex,"Point.fromHex"),Yr(e.BASE,"Point.BASE"),Yr(e.ZERO,"Point.ZERO"),Qs(e.Fp),Qs(e.Fn)}function Vx(t,e){uo(t),Tp(e,t);const n=Mp(t.Fp,e.map(i=>i.Z));return e.map((i,r)=>t.fromAffine(i.toAffine(n[r])))}function Wx(t,e,n=1){if(fo(t,"windowSize"),t<n||t>e)throw new RangeError("invalid window size, expected ["+n+".."+e+"], got W="+t)}function Xx(t,e){const n=t*(4*e+128);if(n>xd)throw new RangeError("invalid window size: table would need ~"+Math.ceil(n/2**20)+" MiB, max "+xd/2**20+" MiB")}function Ep(t,e){if(t!==void 0){Xs(t,"randomBytes");try{const n=t(e);if(!Ba(n)||n.length!==e)return}catch{return}return t}}function Tp(t,e){cp(t,"points"),t.forEach((n,i)=>{if(!(n instanceof e))throw new Error("invalid point at index "+i)})}function $x(t,e,n){if(!Array.isArray(t))throw new Error("array of scalars expected");t.forEach((i,r)=>{if(!(n===void 0?e.isValid(i):lr(i)&&i<n))throw new Error("invalid scalar at index "+r)})}const Ap=new WeakMap;function Ac(t){return Ap.get(t)||1}function qx(t,e){const n=t.double(),i=[t];for(let r=1;r<e;r++)i.push(i[r-1].add(n));return i}function Yx(t,e){const n=2**e,i=n/2,r=BigInt(n-1),s=[];for(;t>Lf;){let o=0;t&eo&&(o=Number(t&r),o>=i&&(o-=n),t-=BigInt(o)),s.push(o),t>>=eo}return s}function jx(t,e,n){const i=2**e,r=i/2,s=BigInt(i-1),o=BigInt(e),a=[];for(let c=0;c<n;c++){let l=Number(t&s);t>>=o,l>r&&(l-=i,t+=eo),a.push(l)}if(t!==Lf)throw new Error("invalid wnaf");return a}function Kx(t,e,n){let i=0;for(const s of n)i=Math.max(i,s.length);let r=t;for(let s=i-1;s>=0;s--){s!==i-1&&(r=r.double());for(let o=0;o<n.length;o++){const a=n[o][s];if(a){const c=e[o][Math.abs(a)-1>>1];r=r.add(a<0?c.negate():c)}}}return r}class Zx{constructor(e,n){Y(this,"Point");Y(this,"BASE");Y(this,"ZERO");Y(this,"randomBytes");Y(this,"wnafPrecomputes",new WeakMap);Y(this,"baseCanBeBlinded");Y(this,"bits");uo(e),this.randomBytes=Ep(n,Tc),this.Point=e,this.BASE=e.BASE,this.ZERO=e.ZERO,this.bits=e.Fn.BITS}buildWnafTable(e,n,i){const r=Math.ceil(i/n)+1,s=2**(n-1),o=[];let a=e;for(let c=0;c<r;c++){let l=a;for(let f=0;f<s;f++)o.push(l),l=l.add(a);a=o[o.length-1].double()}return{W:n,bits:i,windows:r,comp:o}}wnafCachedCT(e,n){const{W:i,windows:r,comp:s}=e,o=2**(i-1),a=jx(n,i,r);let c=this.ZERO,l=this.BASE;for(let f=0;f<r;f++){const u=a[f],_=f*o,d=Math.abs(u)-1;let v=s[_];for(let h=1;h<o;h++)v=h===d?s[_+h]:v;const b=v.negate();u===0?l=l.add(s[_]):c=c.add(u<0?b:v)}return{p:c,f:l}}getWnafPrecomputes(e,n,i,r){let s=this.wnafPrecomputes.get(n),o=s==null?void 0:s.find(a=>a.W===e&&a.bits===i);return o||(o=this.buildWnafTable(n,e,i),typeof r=="function"&&(o={...o,comp:r(o.comp)}),s||(s=[],this.wnafPrecomputes.set(n,s)),s.push(o)),o}assertPoint(e){if(!(e instanceof this.Point))throw new TypeError('"point" expected Point instance, got type='+typeof e)}validateMulInput(e,n){if(this.assertPoint(e),!hp(n,eo,this.Point.Fn.ORDER))throw new Error("invalid scalar")}runCT(e,n,i,r){const s=Ac(e);return s===1?this.fixedWindowCT(e,n,i):this.wnafCachedCT(this.getWnafPrecomputes(s,e,i,r),n)}mulCT(e,n,i){return this.validateMulInput(e,n),this.runCT(e,n,this.bits,i)}mulCTBlinded(e,n,i){if(this.validateMulInput(e,n),this.randomBytes===void 0)throw new Error("randomBytes is required for scalar blinding");const r=this.Point.Fn.BITS+vd,s=this.randomBytes(Tc);if(!Ba(s)||s.length!==Tc)throw new Error("randomBytes returned invalid byte array");s[0]=s[0]&63|128;const o=n+as(s)*this.Point.Fn.ORDER;return this.runCT(e,o,r,i)}fixedWindowCT(e,n,i){const r=Gx,s=1<<r,o=Af(r),a=new Array(s);a[0]=this.ZERO;for(let f=1;f<s;f++)a[f]=a[f-1].add(e);const c=Math.ceil(i/r);let l=this.ZERO;for(let f=c-1;f>=0;f--){if(f!==c-1)for(let d=0;d<r;d++)l=l.double();const u=Number(n>>BigInt(f*r)&o);let _=a[0];for(let d=1;d<s;d++)_=d===u?a[d]:_;l=l.add(_)}return{p:l,f:l}}shouldBlind(e,n){return this.randomBytes===void 0?!1:n===eo?!0:e!==this.BASE?!1:(this.baseCanBeBlinded===void 0&&(this.baseCanBeBlinded=this.mulUnsafe(this.BASE,this.Point.Fn.ORDER).is0()),this.baseCanBeBlinded)}mulSecret(e,n,i,r){return this.shouldBlind(e,i)?this.mulCTBlinded(e,n,r):this.mulCT(e,n,r)}mulUnsafe(e,n,i){if(this.assertPoint(e),!lr(n))throw new Error("invalid scalar");const r=Ac(e);if(r===1||n>=this.Point.Fn.ORDER)return Gl(this.Point,[e],[n],!0);const s=this.getWnafPrecomputes(r,e,this.bits,i);return this.wnafCachedCT(s,n).p}setWindowSize(e,n){this.assertPoint(e),Wx(n,this.bits);const i=Math.ceil((this.bits+vd)/n)+1;Xx(i*2**(n-1),this.Point.Fp.BYTES),Ap.set(e,n),this.wnafPrecomputes.delete(e)}hasWindowSize(e){return Ac(e)!==1}}function Gl(t,e,n,i=!1){if(uo(t),Tp(e,t),Fn(i,"allowOversized"),$x(n,t.Fn,i?t.Fn.ORDER**Hx:void 0),e.length!==n.length)throw new Error("arrays of points and scalars must have equal length");const r=e.map(o=>qx(o,4)),s=n.map(o=>Yx(o,4));return Kx(t.ZERO,r,s)}function bd(t,e,n){if(e){if(e.ORDER!==t)throw new Error("Field.ORDER must match order: Fp == p, Fn == n");return Qs(e),e}else return za(t,{isLE:n})}function Jx(t,e,n={},i){if(i===void 0&&(i=t==="edwards"),!e||typeof e!="object")throw new Error(`expected valid ${t} CURVE object`);_r(n);const r="b",s={};for(const c of["p","n","h","Gx","Gy","a",r]){const l=Tt(e,c);l!==void 0&&(s[c]=l)}for(const c of["p","n","h"]){const l=s[c];if(!(lr(l)&&l!==Lf))throw new Error(`CURVE.${c} must be positive bigint`)}const o=bd(s.p,Tt(n,"Fp"),i),a=bd(s.n,Tt(n,"Fn"),i);for(const c of["Gx","Gy","a",r])if(!o.isValid(s[c]))throw new Error(`CURVE.${c} must be valid field element of CURVE.Fp`);return e=Object.freeze({...e,...s}),{CURVE:e,Fp:o,Fn:a}}function Qx(t,e){return function(i){const r=t(i);return{secretKey:r,publicKey:e(r)}}}class yd{constructor(e,n){Y(this,"oHash");Y(this,"iHash");Y(this,"blockLen");Y(this,"outputLen");Y(this,"canXOF",!1);Y(this,"finished",!1);Y(this,"destroyed",!1);if(Qh(e),qi(n,void 0,"key"),this.iHash=e.create(),typeof this.iHash.update!="function")throw new Error("expected Hash instance");this.blockLen=this.iHash.blockLen,this.outputLen=this.iHash.outputLen;const i=this.blockLen,r=new Uint8Array(i);let s,o;try{if(n.length>i){const a=e.create();try{s=new Uint8Array(yf(a.outputLen)),a.update(n).digestInto(s)}finally{a.destroy()}}r.set(s??n);for(let a=0;a<r.length;a++)r[a]^=54;this.iHash.update(r),this.oHash=o=e.create();for(let a=0;a<r.length;a++)r[a]^=106;o.update(r)}catch(a){throw this.iHash.destroy(),o==null||o.destroy(),a}finally{Bl(r),s&&Bl(s)}}update(e){return Hi(this),this.iHash.update(e),this}digestInto(e){Hi(this),Mf(e,this),this.finished=!0;const n=e.subarray(0,this.outputLen);this.iHash.digestInto(n),this.oHash.update(n),this.oHash.digestInto(n),this.destroy()}digest(){return Hi(this),mx(this)}_cloneInto(e){const n=e;e||(e=Object.create(Object.getPrototypeOf(this),{}));const{oHash:i,iHash:r,finished:s,destroyed:o,blockLen:a,outputLen:c,canXOF:l}=this;return e=e,e.finished=s,e.destroyed=o,e.blockLen=a,e.outputLen=c,e.canXOF=l,e.oHash=i._cloneInto(n==null?void 0:n.oHash),e.iHash=r._cloneInto(n==null?void 0:n.iHash),e}clone(){return this._cloneInto()}destroy(){this.destroyed=!0,this.oHash.destroy(),this.iHash.destroy()}}const eb=(()=>{const t=(e,n,i)=>px(new yd(e,n),i);return t.create=(e,n)=>new yd(e,n),t})();/*! noble-curves - MIT License (c) 2022 Paul Miller (paulmillr.com) */const tb=BigInt(0);class nb extends Error{constructor(e=""){super(e)}}const ci={Err:nb,_tlv:{encode:(t,e)=>{const{Err:n}=ci;if(Hl(t,"tag"),t<0||t>255)throw new n("tlv.encode: wrong tag");if(Ax(e,"data"),e.length&1)throw new n("tlv.encode: unpadded data");const i=e.length/2,r=zo(i);if(r.length/2&128)throw new n("tlv.encode: long form length too big");const s=i>127?zo(r.length/2|128):"";return zo(t)+s+r+e},decode(t,e){const{Err:n}=ci;e=jt(e,void 0,"DER data");let i=0;if(t<0||t>255)throw new n("tlv.decode: wrong tag");if(e.length<2||e[i++]!==t)throw new n("tlv.decode: wrong tlv");const r=e[i++],s=!!(r&128);let o=0;if(!s)o=r;else{const c=r&127;if(!c)throw new n("tlv.decode(long): indefinite length not supported");if(c>4)throw new n("tlv.decode(long): byte length is too big");const l=e.subarray(i,i+c);if(l.length!==c)throw new n("tlv.decode: length bytes not complete");if(l[0]===0)throw new n("tlv.decode(long): zero leftmost byte");for(const f of l)o=o<<8|f;if(i+=c,o<128)throw new n("tlv.decode(long): not minimal encoding")}const a=e.subarray(i,i+o);if(a.length!==o)throw new n("tlv.decode: wrong value length");return{v:a,l:e.subarray(i+o)}}},_int:{encode(t){const{Err:e}=ci;if(wf(t),t<tb)throw new e("integer: negative integers are not allowed");let n=zo(t);if(Number.parseInt(n[0],16)&8&&(n="00"+n),n.length&1)throw new e("unexpected DER parsing assertion: unpadded hex");return n},decode(t){const{Err:e}=ci;if(t.length<1)throw new e("invalid signature integer: empty");if(t[0]&128)throw new e("invalid signature integer: negative");if(t.length>1&&t[0]===0&&!(t[1]&128))throw new e("invalid signature integer: unnecessary leading zero");return as(t)}},toSig(t,e){const{Err:n,_int:i,_tlv:r}=ci;if(e!==void 0&&(fo(e,"maxScalarBytes"),e<1))throw new n("invalid signature: maxScalarBytes must be positive");const s=jt(t,void 0,"signature"),{v:o,l:a}=r.decode(48,s);if(a.length)throw new n("invalid signature: left bytes after parsing");const{v:c,l}=r.decode(2,o),{v:f,l:u}=r.decode(2,l);if(u.length)throw new n("invalid signature: left bytes after parsing");if(e!==void 0&&(c.length>e||f.length>e))throw new n("invalid signature: integer too large");return{r:i.decode(c),s:i.decode(f)}},hexFromSig(t){const{_tlv:e,_int:n}=ci;_r(t,{r:"bigint",s:"bigint"},{},"sig");const i=e.encode(2,n.encode(t.r)),r=e.encode(2,n.encode(t.s)),s=i+r;return e.encode(48,s)}},Rc=(Object.freeze(ci._tlv),Object.freeze(ci._int),Object.freeze(ci));/*! noble-curves - MIT License (c) 2022 Paul Miller (paulmillr.com) */const Md=(t,e)=>(t+(t>=0?e:-e)/Rp)/e;function ib(t,e,n){pp("scalar",t,li,n);const[[i,r],[s,o]]=e,a=Md(o*t,n),c=Md(-r*t,n);let l=t-a*i-c*s,f=-a*r-c*o;const u=l<li,_=f<li;u&&(l=-l),_&&(f=-f);const d=Af(Math.ceil(Tf(n)/2))+cr;if(l<li||l>=d||f<li||f>=d)throw new Error("splitScalar (endomorphism): failed for k");return{k1neg:u,k1:l,k2neg:_,k2:f}}function Vl(t){if(typeof t!="string")throw new TypeError("Signature format must be a string, got type="+typeof t);if(!["compact","recovered","der"].includes(t))throw new RangeError('Signature format must be "compact", "recovered", or "der"');return t}function Cc(t,e){_r(t);const n={};for(let i of Object.keys(e)){const r=Tt(t,i);n[i]=r===void 0?e[i]:r}return Fn(n.lowS,"lowS"),Fn(n.prehash,"prehash"),n.format!==void 0&&Vl(n.format),n}const li=BigInt(0),cr=BigInt(1),Rp=BigInt(2),Ho=BigInt(3),rb=BigInt(4);function sb(t,e={}){const n=Jx("weierstrass",t,e),i=n.Fp,r=n.Fn;let s=n.CURVE;const{h:o,n:a}=s;_r(e,{},{allowInfinityPoint:"boolean",clearCofactor:"function",isTorsionFree:"function",fromBytes:"function",toBytes:"function",endo:"object",randomBytes:"function"});const c=Tt(e,"endo"),l=Tt(e,"allowInfinityPoint"),f=Tt(e,"clearCofactor"),u=Tt(e,"isTorsionFree"),_=Tt(e,"fromBytes"),d=Tt(e,"toBytes"),v=Tt(e,"randomBytes")??Sf;let b;if(c){const X=Tt(c,"beta"),L=Tt(c,"basises");if(!i.is0(s.a)||typeof X!="bigint"||!Array.isArray(L))throw new Error('invalid endo: expected "beta": bigint and "basises": array');b={beta:X,basises:L.map(N=>[...N])}}const h=Pp(i,r);function p(){if(!i.isOdd)throw new Error("compression is not supported: Field does not have .isOdd()")}function A(X,L,N){if(L.is0()){if(!l)throw new RangeError("bad point: ZERO");return Uint8Array.of(0)}const{x:q,y:W}=L.toAffine(),ie=i.toBytes(q);if(Fn(N,"isCompressed"),N){p();const ne=!i.isOdd(W);return ki(Cp(ne),ie)}else return ki(Uint8Array.of(4),ie,i.toBytes(W))}function R(X){jt(X,void 0,"Point");const{publicKey:L,publicKeyUncompressed:N}=h,q=X.length,W=X[0],ie=X.subarray(1);if(l&&q===1&&W===0)return{x:i.ZERO,y:i.ZERO};if(q===L&&(W===2||W===3)){const ne=i.fromBytes(ie);if(!i.isValid(ne))throw new RangeError("bad point: is not on curve, wrong x");const le=g(ne);let xe;try{xe=i.sqrt(le)}catch(k){const Je=k instanceof Error?": "+k.message:"";throw new RangeError("bad point: is not on curve, sqrt error"+Je)}if(i.is0(xe))throw new RangeError("bad point: y=0");p();const Se=i.isOdd(xe);return(W&1)===1!==Se&&(xe=i.neg(xe)),{x:ne,y:xe}}else if(q===N&&W===4){const ne=i.BYTES,le=i.fromBytes(ie.subarray(0,ne)),xe=i.fromBytes(ie.subarray(ne,ne*2));if(!S(le,xe))throw new RangeError("bad point: is not on curve");if(i.is0(xe))throw new RangeError("bad point: y=0");return{x:le,y:xe}}else throw new RangeError(`bad point: got length ${q}, expected compressed=${L} or uncompressed=${N}`)}const m=d===void 0?A:d,w=_===void 0?R:_,y=i.mul(s.b,Ho),E=i.is0(s.a)?X=>i.ZERO:X=>i.mul(s.a,X),M=i.eql(s.a,i.neg(i.mul(i.ONE,Ho))),x=s.b;function g(X){const L=i.sqr(X),N=i.mul(L,X);return i.add(i.add(N,i.mul(X,s.a)),s.b)}function S(X,L){const N=i.sqr(L),q=g(X);return i.eql(N,q)}if(!S(s.Gx,s.Gy))throw new Error("bad curve params: generator point");const P=i.mul(i.pow(s.a,Ho),rb),F=i.mul(i.sqr(s.b),BigInt(27));if(i.is0(i.add(P,F)))throw new Error("bad curve params: a or b");function B(X,L,N=!1){if(!i.isValid(L)||N&&i.is0(L))throw new RangeError(`bad point coordinate ${X}`);return typeof L=="object"&&L!==null?i.create(L):L}function D(X){if(!(X instanceof J))throw new Error("Weierstrass Point expected")}function U(X){if(!b||!b.basises)throw new Error("no endo");return ib(X,b.basises,r.ORDER)}function ae(X,L,N,q){if(!r.isValid(q))throw new RangeError("invalid scalar: out of range");if(b){const{k1neg:W,k1:ie,k2neg:ne,k2:le}=U(q),xe=new J(i.mul(N.X,b.beta),N.Y,N.Z);X.push(W?N.negate():N,ne?xe.negate():xe),L.push(ie,le)}else X.push(N),L.push(q)}const H=new WeakSet,ee=class ee{constructor(L,N,q){Y(this,"X");Y(this,"Y");Y(this,"Z");this.X=B("x",L),this.Y=B("y",N,!0),this.Z=B("z",q),Object.freeze(this)}static CURVE(){return s}static fromAffine(L){const{x:N,y:q}=L||{};if(!L||!i.isValid(N)||!i.isValid(q))throw new Error("invalid affine point");if(L instanceof ee)throw new Error("projective point not allowed");return i.is0(N)&&i.is0(q)?ee.ZERO:new ee(N,q,i.ONE)}static fromBytes(L){const N=ee.fromAffine(w(jt(L,void 0,"point")));return N.assertValidity(),N}static fromHex(L){return ee.fromBytes(zl(L))}get x(){return this.toAffine().x}get y(){return this.toAffine().y}precompute(L=6,N=!0){return Fn(N,"isLazy"),he.setWindowSize(this,L),N||this.multiply(Ho),this}assertValidity(){const L=this;if(L.is0()){if(l&&i.is0(L.X)&&i.is0(L.Z))return;throw new RangeError("bad point: ZERO")}if(H.has(L))return;const{X:N,Y:q,Z:W}=L,ie=i.sqr(W),ne=i.mul(i.sqr(q),W),le=i.mul(i.sqr(N),N),xe=i.add(i.add(le,E(i.mul(N,ie))),i.mul(s.b,i.mul(ie,W)));if(!i.eql(ne,xe))throw new RangeError("bad point: equation left != right");if(!L.isTorsionFree())throw new RangeError("bad point: not in prime-order subgroup");H.add(L)}hasEvenY(){const{y:L}=this.toAffine();if(!i.isOdd)throw new Error("Field doesn't support isOdd");return!i.isOdd(L)}equals(L){D(L);const{X:N,Y:q,Z:W}=this,{X:ie,Y:ne,Z:le}=L,xe=i.eql(i.mul(N,le),i.mul(ie,W)),Se=i.eql(i.mul(q,le),i.mul(ne,W));return xe&&Se}negate(){return new ee(this.X,i.neg(this.Y),this.Z)}double(){const{X:L,Y:N,Z:q}=this;if(M){let k=i.sqr(L),Je=i.sqr(N),Ce=i.sqr(q),Ue=i.mul(L,N);Ue=i.addN(Ue,Ue);let fe=i.mul(L,q);fe=i.addN(fe,fe);let Re=i.mul(x,Ce);Re=i.subN(Re,fe);let _e=i.addN(Re,Re);return Re=i.addN(_e,Re),_e=i.subN(Je,Re),Re=i.addN(Je,Re),Re=i.mul(_e,Re),_e=i.mul(_e,Ue),Ue=i.addN(Ce,Ce),Ce=i.addN(Ce,Ue),fe=i.mul(x,fe),fe=i.subN(fe,Ce),fe=i.subN(fe,k),Ue=i.addN(fe,fe),fe=i.addN(fe,Ue),Ue=i.addN(k,k),k=i.addN(Ue,k),k=i.subN(k,Ce),k=i.mul(k,fe),Re=i.add(Re,k),k=i.mul(N,q),k=i.addN(k,k),fe=i.mul(k,fe),_e=i.sub(_e,fe),fe=i.mul(k,Je),fe=i.add(fe,fe),fe=i.add(fe,fe),new ee(_e,Re,fe)}let W=i.ZERO,ie=i.ZERO,ne=i.ZERO,le=i.mul(L,L),xe=i.mul(N,N),Se=i.mul(q,q),Ne=i.mul(L,N);return Ne=i.add(Ne,Ne),ne=i.mul(L,q),ne=i.add(ne,ne),W=E(ne),ie=i.mul(y,Se),ie=i.add(W,ie),W=i.sub(xe,ie),ie=i.add(xe,ie),ie=i.mul(W,ie),W=i.mul(Ne,W),ne=i.mul(y,ne),Se=E(Se),Ne=i.sub(le,Se),Ne=E(Ne),Ne=i.add(Ne,ne),ne=i.add(le,le),le=i.add(ne,le),le=i.add(le,Se),le=i.mul(le,Ne),ie=i.add(ie,le),Se=i.mul(N,q),Se=i.add(Se,Se),le=i.mul(Se,Ne),W=i.sub(W,le),ne=i.mul(Se,xe),ne=i.add(ne,ne),ne=i.add(ne,ne),new ee(W,ie,ne)}add(L){D(L);const{X:N,Y:q,Z:W}=this,{X:ie,Y:ne,Z:le}=L;if(M){let _e=i.mul(N,ie),I=i.mul(q,ne),T=i.mul(W,le),$=i.addN(N,q),se=i.addN(ie,ne);$=i.mul($,se),se=i.addN(_e,I),$=i.subN($,se),se=i.addN(q,W);let re=i.addN(ne,le);se=i.mul(se,re),re=i.addN(I,T),se=i.subN(se,re),re=i.addN(N,W);let Q=i.addN(ie,le);re=i.mul(re,Q),Q=i.addN(_e,T),Q=i.subN(re,Q);let Ae=i.mul(x,T);return re=i.subN(Q,Ae),Ae=i.addN(re,re),re=i.addN(re,Ae),Ae=i.subN(I,re),re=i.addN(I,re),Q=i.mul(x,Q),I=i.addN(T,T),T=i.addN(I,T),Q=i.subN(Q,T),Q=i.subN(Q,_e),I=i.addN(Q,Q),Q=i.addN(I,Q),I=i.addN(_e,_e),_e=i.addN(I,_e),_e=i.subN(_e,T),I=i.mul(se,Q),T=i.mul(_e,Q),Q=i.mul(re,Ae),Q=i.add(Q,T),re=i.mul($,re),re=i.sub(re,I),Ae=i.mul(se,Ae),I=i.mul($,_e),Ae=i.add(Ae,I),new ee(re,Q,Ae)}let xe=i.ZERO,Se=i.ZERO,Ne=i.ZERO,k=i.mul(N,ie),Je=i.mul(q,ne),Ce=i.mul(W,le),Ue=i.add(N,q),fe=i.add(ie,ne);Ue=i.mul(Ue,fe),fe=i.add(k,Je),Ue=i.sub(Ue,fe),fe=i.add(N,W);let Re=i.add(ie,le);return fe=i.mul(fe,Re),Re=i.add(k,Ce),fe=i.sub(fe,Re),Re=i.add(q,W),xe=i.add(ne,le),Re=i.mul(Re,xe),xe=i.add(Je,Ce),Re=i.sub(Re,xe),Ne=E(fe),xe=i.mul(y,Ce),Ne=i.add(xe,Ne),xe=i.sub(Je,Ne),Ne=i.add(Je,Ne),Se=i.mul(xe,Ne),Je=i.add(k,k),Je=i.add(Je,k),Ce=E(Ce),fe=i.mul(y,fe),Je=i.add(Je,Ce),Ce=i.sub(k,Ce),Ce=E(Ce),fe=i.add(fe,Ce),k=i.mul(Je,fe),Se=i.add(Se,k),k=i.mul(Re,fe),xe=i.mul(Ue,xe),xe=i.sub(xe,k),k=i.mul(Ue,Je),Ne=i.mul(Re,Ne),Ne=i.add(Ne,k),new ee(xe,Se,Ne)}subtract(L){return D(L),this.add(L.negate())}is0(){return this.equals(ee.ZERO)}multiply(L){if(!r.isValidNot0(L))throw new RangeError("invalid scalar: out of range");const{p:N,f:q}=he.mulSecret(this,L,o,O);return O([N,q])[0]}multiplyUnsafe(L){const N=this,q=L;if(!r.isValid(q))throw new RangeError("invalid scalar: out of range");if(q===li||N.is0())return ee.ZERO;if(q===cr)return N;if(he.hasWindowSize(this))return he.mulUnsafe(N,q,O);const W=[],ie=[];return ae(W,ie,N,q),Gl(ee,W,ie)}mulAddUnsafe(L,N,q){D(N);const W=[],ie=[];return ae(W,ie,this,L),ae(W,ie,N,q),Gl(ee,W,ie)}toAffine(L){const N=this;let q=L;if(q!=null&&!i.isValid(q))throw new RangeError('"invertedZ" expected valid field element');const{X:W,Y:ie,Z:ne}=N;if(i.eql(ne,i.ONE))return{x:W,y:ie};const le=N.is0();q==null&&(q=le?i.ONE:i.inv(ne));const xe=i.mul(W,q),Se=i.mul(ie,q),Ne=i.mul(ne,q);if(le)return{x:i.ZERO,y:i.ZERO};if(!i.eql(Ne,i.ONE))throw new Error("invZ was invalid");return{x:xe,y:Se}}isTorsionFree(){return o===cr?!0:u?u(ee,this):he.mulUnsafe(this,a).is0()}clearCofactor(){return o===cr?this:f?f(ee,this):o<r.ORDER?this.multiplyUnsafe(o):he.mulUnsafe(this,o,O)}isSmallOrder(){return o===cr?this.is0():this.clearCofactor().is0()}toBytes(L=!0){return Fn(L,"isCompressed"),this.assertValidity(),m(ee,this,L)}toHex(L=!0){return lp(this.toBytes(L))}toString(){return`<Point ${this.is0()?"ZERO":this.toHex()}>`}};Y(ee,"BASE",new ee(s.Gx,s.Gy,i.ONE)),Y(ee,"ZERO",new ee(i.ZERO,i.ONE,i.ZERO)),Y(ee,"Fp",i),Y(ee,"Fn",r);let J=ee;const O=X=>Vx(J,X),he=new Zx(J,v);return he.bits>=6&&J.BASE.precompute(6),Object.freeze(J.prototype),Object.freeze(J),J}function Cp(t){return Uint8Array.of(t?2:3)}function Pp(t,e){return{secretKey:e.BYTES,publicKey:1+t.BYTES,publicKeyUncompressed:1+2*t.BYTES,publicKeyHasPrefix:!0,signature:2*e.BYTES}}function ob(t,e={}){uo(t),_r(e,{},{randomBytes:"function"});const{Fn:n}=t,i=Tt(e,"randomBytes")??Sf,r=Object.assign(Pp(t.Fp,n),{seed:Math.max(If(n.ORDER),16)});function s(d){try{const v=n.fromBytes(d);return n.isValidNot0(v)}catch{return!1}}function o(d,v){const{publicKey:b,publicKeyUncompressed:h}=r;v!==void 0&&Fn(v,"isCompressed");try{const p=d.length;return v===!0&&p!==b||v===!1&&p!==h?!1:!t.fromBytes(d).is0()}catch{return!1}}function a(d){return d=d===void 0?i(r.seed):d,wp(jt(d,r.seed,"seed"),n.ORDER)}function c(d,v=!0){return t.BASE.multiply(n.fromBytes(d)).toBytes(v)}function l(d){const{secretKey:v,publicKey:b,publicKeyUncompressed:h}=r,p=n._lengths;if(!Ba(d))return;const A=jt(d,void 0,"key").length,R=A===b||A===h,m=A===v||!!(p!=null&&p.includes(A));if(!(R&&m))return R}function f(d,v,b=!0){if(l(d)===!0)throw new Error("first arg must be private key");if(l(v)===!1)throw new Error("second arg must be public key");const h=n.fromBytes(d),p=t.fromBytes(v);if(p.is0())throw new Error("invalid public key: point at infinity");return p.multiply(h).toBytes(b)}const u={isValidSecretKey:s,isValidPublicKey:o,randomSecretKey:a},_=Qx(a,c);return Object.freeze(u),Object.freeze(r),Object.freeze({getPublicKey:c,getSharedSecret:f,keygen:_,Point:t,utils:u,lengths:r})}function ab(t,e,n={}){uo(t);const i=e;Qh(i),_r(n,{},{hmac:"function",lowS:"boolean",randomBytes:"function",bits2int:"function",bits2int_modN:"function"});const r=Object.create(null);for(const ee of["hmac","lowS","randomBytes","bits2int","bits2int_modN"]){const X=Tt(n,ee);X!==void 0&&(r[ee]=X)}const s=r.randomBytes===void 0?Sf:r.randomBytes,o=r.hmac===void 0?(ee,X)=>eb(i,ee,X):r.hmac,{Fp:a,Fn:c}=t,{ORDER:l,BITS:f}=c,u=If(l),_=Ep(s,u),{keygen:d,getPublicKey:v,getSharedSecret:b,utils:h,lengths:p}=ob(t,r),A={prehash:!0,lowS:typeof r.lowS=="boolean"?r.lowS:!0,format:"compact",extraEntropy:!1},R=l*Rp+cr<a.ORDER;function m(ee){const X=l>>cr;return ee>X}function w(ee,X){if(!c.isValidNot0(X))throw new Error(`invalid signature ${ee}: out of range 1..Point.Fn.ORDER`);return X}function y(){if(!a.isOdd)throw new Error("Field doesn't support isOdd")}function E(ee,X,L){return y(),(ee===L?0:2)|Number(a.isOdd(X))}function M(){if(R)throw new Error('"recovered" sig type is not supported for cofactor >2 curves')}function x(ee,X){Vl(X);const L=p.signature,N=X==="compact"?L:X==="recovered"?L+1:void 0;return jt(ee,N)}class g{constructor(X,L,N){Y(this,"r");Y(this,"s");Y(this,"recovery");if(this.r=w("r",X),this.s=w("s",L),N!=null){if(M(),![0,1,2,3].includes(N))throw new Error("invalid recovery id");this.recovery=N}Object.freeze(this)}static fromBytes(X,L=A.format){x(X,L);let N;if(L==="der"){if(X.length>2*c.BYTES+16)throw new Rc.Err("invalid signature: DER signature too long");const{r:ne,s:le}=Rc.toSig(jt(X),c.BYTES+1);return new g(ne,le)}L==="recovered"&&(N=X[0],L="compact",X=X.subarray(1));const q=p.signature/2,W=X.subarray(0,q),ie=X.subarray(q,q*2);return new g(c.fromBytes(W),c.fromBytes(ie),N)}static fromHex(X,L){return this.fromBytes(zl(X),L)}assertRecovery(){const{recovery:X}=this;if(X==null)throw new Error("invalid recovery id: must be present");return X}addRecoveryBit(X){return new g(this.r,this.s,X)}recoverPublicKey(X){const{r:L,s:N}=this,q=this.assertRecovery(),W=q===2||q===3?L+l:L;if(!a.isValid(W))throw new Error("invalid recovery id: sig.r+curve.n != R.x");const ie=a.toBytes(W),ne=t.fromBytes(ki(Cp((q&1)===0),ie)),le=c.inv(W),xe=P(jt(X,void 0,"msgHash")),Se=c.create(-xe*le),Ne=c.create(N*le),k=t.BASE.mulAddUnsafe(Se,ne,Ne);if(k.is0())throw new Error("invalid recovery: point at infinify");return k.assertValidity(),k}hasHighS(){return m(this.s)}toBytes(X=A.format){if(Vl(X),X==="der")return zl(Rc.hexFromSig(this));const{r:L,s:N}=this,q=c.toBytes(L),W=c.toBytes(N);return X==="recovered"?(M(),ki(Uint8Array.of(this.assertRecovery()),q,W)):ki(q,W)}toHex(X){return lp(this.toBytes(X))}}Object.freeze(g.prototype),Object.freeze(g);const S=r.bits2int===void 0?function(X){if(X.length>8192)throw new Error("input is too large");const L=as(X),N=X.length*8-f;return N>0?L>>BigInt(N):L}:r.bits2int,P=r.bits2int_modN===void 0?function(X){return c.create(S(X))}:r.bits2int_modN,F=Af(f);function B(ee){return pp("num < 2^"+f,ee,li,F),c.toBytes(ee)}function D(ee,X){return jt(ee,void 0,"message"),X?jt(i(ee),void 0,"prehashed message"):ee}function U(ee,X,L){const{lowS:N,prehash:q,extraEntropy:W,format:ie}=Cc(L,A);ee=D(ee,q);const ne=P(ee),le=c.fromBytes(X);if(!c.isValidNot0(le))throw new Error("invalid private key");const xe=[B(le),B(ne)];if(W!==!1){const Je=W===!0?s(p.secretKey):W;xe.push(jt(Je,void 0,"extraEntropy"))}const Se=ki(...xe),Ne=ne;function k(Je){const Ce=S(Je);if(!c.isValidNot0(Ce))return;const Ue=t.BASE.multiply(Ce).toAffine(),fe=c.create(Ue.x);if(fe===li)return;let Re;if(_!==void 0){const T=as(wp(_(u),l)),$=c.inv(c.mul(T,Ce)),se=c.mul(T,Ne),re=c.mul(T,le);Re=c.create($*c.create(se+re*fe))}else{const T=Nx(Ce,l);Re=c.create(T*c.create(Ne+fe*le))}if(Re===li)return;let _e=E(Ue.x,Ue.y,fe),I=Re;return N&&m(Re)&&(I=c.neg(Re),_e^=1),new g(fe,I,R?void 0:_e)}return{seed:Se,k2sig:k,format:ie}}function ae(ee,X,L={}){const{seed:N,k2sig:q,format:W}=U(ee,X,L);return Px(i.outputLen,c.BYTES,o)(N,q).toBytes(W)}let H;function J(){if(H!==void 0)return H;const ee=[],X=[[t.BASE,!0],[t.BASE,!1],[t.ZERO,!0]];for(const[L,N]of X)try{const q=L.toBytes(N).length;ee.includes(q)||ee.push(q)}catch{}return H=ee}function O(ee,X,L,N={}){const{lowS:q,prehash:W,format:ie}=Cc(N,A);L=jt(L,void 0,"publicKey");const ne=J();if(!ne.includes(L.length))throw new RangeError(`"publicKey" expected Uint8Array of length ${ne.join(" or ")}, got length=${L.length}`);if(X=D(X,W),!Ba(ee)){const le=ee instanceof g?", use sig.toBytes()":"";throw new TypeError("verify expects Uint8Array signature"+le)}x(ee,ie);try{const le=g.fromBytes(ee,ie),xe=t.fromBytes(L);if(xe.is0()||q&&le.hasHighS())return!1;const{r:Se,s:Ne}=le,k=P(X),Je=c.inv(Ne),Ce=c.create(k*Je),Ue=c.create(Se*Je),fe=t.BASE.mulAddUnsafe(Ce,xe,Ue);if(fe.is0())return!1;const Re=fe.toAffine();return!(c.create(Re.x)!==Se||ie==="recovered"&&le.recovery!==E(Re.x,Re.y,Se))}catch{return!1}}function he(ee,X,L={}){const{prehash:N}=Cc(L,A);return X=D(X,N),g.fromBytes(ee,"recovered").recoverPublicKey(X).toBytes()}return Object.freeze({keygen:d,getPublicKey:v,getSharedSecret:b,utils:h,lengths:p,Point:t,sign:ae,verify:O,recoverPublicKey:he,Signature:g,hash:i})}/*! noble-curves - MIT License (c) 2022 Paul Miller (paulmillr.com) */const Df={p:BigInt("0xfffffffffffffffffffffffffffffffffffffffffffffffffffffffefffffc2f"),n:BigInt("0xfffffffffffffffffffffffffffffffebaaedce6af48a03bbfd25e8cd0364141"),h:BigInt(1),a:BigInt(0),b:BigInt(7),Gx:BigInt("0x79be667ef9dcbbac55a06295ce870b07029bfcdb2dce28d959f2815b16f81798"),Gy:BigInt("0x483ada7726a3c4655da4fbfc0e1108a8fd17b448a68554199c47d08ffb10d4b8")},cb={beta:BigInt("0x7ae96a2b657c07106e64479eac3434e99cf0497512f58995c1396c28719501ee"),basises:[[BigInt("0x3086d221a7d46bcde86c90e49284eb15"),-BigInt("0xe4437ed6010e88286f547fa90abfe4c3")],[BigInt("0x114ca50f7a8e2f3f657c1108d9d44cfd8"),BigInt("0x3086d221a7d46bcde86c90e49284eb15")]]},Sd=BigInt(2);function lb(t){const e=Df.p,n=BigInt(3),i=BigInt(6),r=BigInt(11),s=BigInt(22),o=BigInt(23),a=BigInt(44),c=BigInt(88),l=t*t*t%e,f=l*l*t%e,u=yn(f,n,e)*f%e,_=yn(u,n,e)*f%e,d=yn(_,Sd,e)*l%e,v=yn(d,r,e)*d%e,b=yn(v,s,e)*v%e,h=yn(b,a,e)*b%e,p=yn(h,c,e)*h%e,A=yn(p,a,e)*b%e,R=yn(A,n,e)*f%e,m=yn(R,o,e)*v%e,w=yn(m,i,e)*l%e,y=yn(w,Sd,e);if(!Wl.eql(Wl.sqr(y),t))throw new Error("Cannot find square root");return y}const Wl=za(Df.p,{sqrt:lb}),fb=sb(Df,{Fp:Wl,endo:cb}),Uf=ab(fb,ap),Go=(()=>{const t=new Int32Array(48);for(let e=0,n=1;e<24;e++)for(let i=0;i<7;i++)n=(n<<1^(n>>7)*113)&255,n&2&&(i===0?t[e]^=1:t[e+24]^=1<<(1<<i-1)-1);return t})(),de=(t,e)=>t<<e|t>>>32-e;function Nf(t,e,n=24){let i,r,s,o,a,c,l,f,u,_,d,v,b,h,p,A,R,m,w,y,E,M,x,g,S,P;r=t[0]^t[10]^t[20]^t[30]^t[40],s=t[1]^t[11]^t[21]^t[31]^t[41],o=t[2]^t[12]^t[22]^t[32]^t[42],a=t[3]^t[13]^t[23]^t[33]^t[43],c=t[4]^t[14]^t[24]^t[34]^t[44],l=t[5]^t[15]^t[25]^t[35]^t[45],f=t[6]^t[16]^t[26]^t[36]^t[46],u=t[7]^t[17]^t[27]^t[37]^t[47],_=t[8]^t[18]^t[28]^t[38]^t[48],d=t[9]^t[19]^t[29]^t[39]^t[49];const F=24-n;for(let B=F&-2;B<24;B++){if(B<F)e.set(t);else{const D=t,U=e;v=de(a,1)^_,b=o^d,h=de(l,1)^r,p=c^s,A=de(u,1)^o,R=f^a,m=de(d,1)^c,w=_^l,y=de(s,1)^f,E=r^u,M=D[0]^v,x=de(D[12]^h,22),g=de(D[25]^R,22),S=de(D[37]^w,11),P=de(D[48]^y,7),i=M^x&g^Go[B],U[0]=i,r=i,i=x^~g&S,U[2]=i,o=i,i=~g^(S|P),U[4]=i,c=i,i=S^P&M,U[6]=i,f=i,i=P^(M|x),U[8]=i,_=i,M=de(D[6]^m,14),x=de(D[18]^y,10),g=de(D[21]^b,2),S=de(D[33]^p,23),P=de(D[45]^R,31),i=M^x&g,U[10]=i,r^=i,i=x^(g|S),U[12]=i,o^=i,i=g^(~S|P),U[14]=i,c^=i,i=S^P&M,U[16]=i,f^=i,i=P^(M|x),U[18]=i,_^=i,M=de(D[3]^p,1),x=de(D[14]^A,3),g=de(D[27]^w,13),S=de(D[38]^y,4),P=de(D[40]^v,9),i=M^x&g,U[20]=i,r^=i,i=x^(g|S),U[22]=i,o^=i,i=g^S&P,U[24]=i,c^=i,i=S^(P|~M),U[26]=i,f^=i,i=P^(M|x),U[28]=i,_^=i,M=de(D[9]^E,14),x=de(D[10]^v,18),g=de(D[22]^h,5),S=de(D[35]^R,8),P=de(D[46]^m,28),i=M^(x|g),U[30]=i,r^=i,i=x^g&~S,U[32]=i,o^=i,i=g^S&P,U[34]=i,c^=i,i=S^(P|M),U[36]=i,f^=i,i=P^M&x,U[38]=i,_^=i,M=de(D[4]^A,31),x=de(D[17]^w,28),g=de(D[29]^E,20),S=de(D[31]^b,21),P=de(D[42]^h,1),i=M^x&g,U[40]=i,r^=i,i=x^(g|~S),U[42]=i,o^=i,i=g^(S|P),U[44]=i,c^=i,i=S^P&M,U[46]=i,f^=i,i=P^(M|x),U[48]=i,_^=i,M=D[1]^b,x=de(D[13]^p,22),g=de(D[24]^A,21),S=de(D[36]^m,10),P=de(D[49]^E,7),i=M^x&g^Go[B+24],U[1]=i,s=i,i=x^~g&S,U[3]=i,a=i,i=~g^(S|P),U[5]=i,l=i,i=S^P&M,U[7]=i,u=i,i=P^(M|x),U[9]=i,d=i,M=de(D[7]^w,14),x=de(D[19]^E,10),g=de(D[20]^v,1),S=de(D[32]^h,22),P=de(D[44]^A,30),i=M^x&g,U[11]=i,s^=i,i=x^(g|S),U[13]=i,a^=i,i=g^(~S|P),U[15]=i,l^=i,i=S^P&M,U[17]=i,u^=i,i=P^(M|x),U[19]=i,d^=i,M=D[2]^h,x=de(D[15]^R,3),g=de(D[26]^m,12),S=de(D[39]^E,4),P=de(D[41]^b,9),i=M^x&g,U[21]=i,s^=i,i=x^(g|S),U[23]=i,a^=i,i=g^S&P,U[25]=i,l^=i,i=S^(P|~M),U[27]=i,u^=i,i=P^(M|x),U[29]=i,d^=i,M=de(D[8]^y,13),x=de(D[11]^b,18),g=de(D[23]^p,5),S=de(D[34]^A,7),P=de(D[47]^w,28),i=M^(x|g),U[31]=i,s^=i,i=x^g&~S,U[33]=i,a^=i,i=g^S&P,U[35]=i,l^=i,i=S^(P|M),U[37]=i,u^=i,i=P^M&x,U[39]=i,d^=i,M=de(D[5]^R,31),x=de(D[16]^m,27),g=de(D[28]^y,19),S=de(D[30]^v,20),P=de(D[43]^p,1),i=M^x&g,U[41]=i,s^=i,i=x^(g|~S),U[43]=i,a^=i,i=g^(S|P),U[45]=i,l^=i,i=S^P&M,U[47]=i,u^=i,i=P^(M|x),U[49]=i,d^=i}B++;{const D=e,U=t;v=de(a,1)^_,b=o^d,h=de(l,1)^r,p=c^s,A=de(u,1)^o,R=f^a,m=de(d,1)^c,w=_^l,y=de(s,1)^f,E=r^u,M=D[0]^v,x=de(D[12]^h,22),g=de(D[25]^R,22),S=de(D[37]^w,11),P=de(D[48]^y,7),i=M^x&g^Go[B],U[0]=i,r=i,i=x^~g&S,U[2]=i,o=i,i=~g^(S|P),U[4]=i,c=i,i=S^P&M,U[6]=i,f=i,i=P^(M|x),U[8]=i,_=i,M=de(D[6]^m,14),x=de(D[18]^y,10),g=de(D[21]^b,2),S=de(D[33]^p,23),P=de(D[45]^R,31),i=M^x&g,U[10]=i,r^=i,i=x^(g|S),U[12]=i,o^=i,i=g^(~S|P),U[14]=i,c^=i,i=S^P&M,U[16]=i,f^=i,i=P^(M|x),U[18]=i,_^=i,M=de(D[3]^p,1),x=de(D[14]^A,3),g=de(D[27]^w,13),S=de(D[38]^y,4),P=de(D[40]^v,9),i=M^x&g,U[20]=i,r^=i,i=x^(g|S),U[22]=i,o^=i,i=g^S&P,U[24]=i,c^=i,i=S^(P|~M),U[26]=i,f^=i,i=P^(M|x),U[28]=i,_^=i,M=de(D[9]^E,14),x=de(D[10]^v,18),g=de(D[22]^h,5),S=de(D[35]^R,8),P=de(D[46]^m,28),i=M^(x|g),U[30]=i,r^=i,i=x^g&~S,U[32]=i,o^=i,i=g^S&P,U[34]=i,c^=i,i=S^(P|M),U[36]=i,f^=i,i=P^M&x,U[38]=i,_^=i,M=de(D[4]^A,31),x=de(D[17]^w,28),g=de(D[29]^E,20),S=de(D[31]^b,21),P=de(D[42]^h,1),i=M^x&g,U[40]=i,r^=i,i=x^(g|~S),U[42]=i,o^=i,i=g^(S|P),U[44]=i,c^=i,i=S^P&M,U[46]=i,f^=i,i=P^(M|x),U[48]=i,_^=i,M=D[1]^b,x=de(D[13]^p,22),g=de(D[24]^A,21),S=de(D[36]^m,10),P=de(D[49]^E,7),i=M^x&g^Go[B+24],U[1]=i,s=i,i=x^~g&S,U[3]=i,a=i,i=~g^(S|P),U[5]=i,l=i,i=S^P&M,U[7]=i,u=i,i=P^(M|x),U[9]=i,d=i,M=de(D[7]^w,14),x=de(D[19]^E,10),g=de(D[20]^v,1),S=de(D[32]^h,22),P=de(D[44]^A,30),i=M^x&g,U[11]=i,s^=i,i=x^(g|S),U[13]=i,a^=i,i=g^(~S|P),U[15]=i,l^=i,i=S^P&M,U[17]=i,u^=i,i=P^(M|x),U[19]=i,d^=i,M=D[2]^h,x=de(D[15]^R,3),g=de(D[26]^m,12),S=de(D[39]^E,4),P=de(D[41]^b,9),i=M^x&g,U[21]=i,s^=i,i=x^(g|S),U[23]=i,a^=i,i=g^S&P,U[25]=i,l^=i,i=S^(P|~M),U[27]=i,u^=i,i=P^(M|x),U[29]=i,d^=i,M=de(D[8]^y,13),x=de(D[11]^b,18),g=de(D[23]^p,5),S=de(D[34]^A,7),P=de(D[47]^w,28),i=M^(x|g),U[31]=i,s^=i,i=x^g&~S,U[33]=i,a^=i,i=g^S&P,U[35]=i,l^=i,i=S^(P|M),U[37]=i,u^=i,i=P^M&x,U[39]=i,d^=i,M=de(D[5]^R,31),x=de(D[16]^m,27),g=de(D[28]^y,19),S=de(D[30]^v,20),P=de(D[43]^p,1),i=M^x&g,U[41]=i,s^=i,i=x^(g|~S),U[43]=i,a^=i,i=g^(S|P),U[45]=i,l^=i,i=S^P&M,U[47]=i,u^=i,i=P^(M|x),U[49]=i,d^=i}}}function ba(t){let e=(t^t>>>1)&572662306;return t^=e^e<<1,e=(t^t>>>2)&202116108,t^=e^e<<2,e=(t^t>>>4)&15728880,t^=e^e<<4,e=(t^t>>>8)&65280,t^e^e<<8}function wd(t){let e=(t^t>>>8)&65280;return t^=e^e<<8,e=(t^t>>>4)&15728880,t^=e^e<<4,e=(t^t>>>2)&202116108,t^=e^e<<2,e=(t^t>>>1)&572662306,t^e^e<<1}function kf(t,e){for(let n=0;n<e;n+=2){const i=ba(t[n]),r=ba(t[n+1]);t[n]=i&65535|r<<16,t[n+1]=i>>>16|r&4294901760}}function Of(t,e){for(let n=0;n<e;n+=2){const i=t[n],r=t[n+1];t[n]=wd(i&65535|r<<16),t[n+1]=wd(i>>>16|r&4294901760)}}function cs(t){t[2]=~t[2],t[3]=~t[3],t[14]=~t[14],t[15]=~t[15],t[16]=~t[16],t[17]=~t[17],t[28]=~t[28],t[29]=~t[29],t[34]=~t[34],t[35]=~t[35],t[44]=~t[44],t[45]=~t[45]}const Ha=new Int32Array(50);function Ff(){for(let t=0;t<50;t++)Ha[t]=0}function ub(t,e){kf(t,50),cs(t),Nf(t,Ha,e),cs(t),Of(t,50),Ff()}function db(t,e,n,i,r,s){kf(t,50),cs(t);for(let o=0;o<i;o++,n+=r){for(let a=0;a<r;a+=2){const c=ba(e[n+a]),l=ba(e[n+a+1]);t[a]^=c&65535|l<<16,t[a+1]^=c>>>16|l&4294901760}Nf(t,Ha,s)}cs(t),Of(t,50),Ff()}function hb(t,e,n,i,r,s,o,a){for(let u=0;u<e;u++)s[u]=t[u];s[e]^=n;const c=(e>>>3)+1<<1,l=e>=i-8;l&&(s[i-1]^=128),va(o),kf(a,c),l||(a[(i>>>2)-1]=-2147483648),cs(a),Nf(a,Ha,24),cs(a),Of(a,r+7>>>3<<1),va(o),Ff();const f=new Uint8Array(r);for(let u=0;u<r;u++)f[u]=s[u];return f}class Bf{constructor(e,n,i){Y(this,"state");Y(this,"pos",0);Y(this,"posOut",0);Y(this,"finished",!1);Y(this,"state32");Y(this,"stateI32");Y(this,"destroyed",!1);Y(this,"blockLen");Y(this,"suffix");Y(this,"outputLen");Y(this,"canXOF",!1);this.blockLen=e,this.suffix=n,this.outputLen=i;const r=new ArrayBuffer(200);this.state=new Uint8Array(r),this.state32=new Uint32Array(r),this.stateI32=new Int32Array(r)}clone(){return this._cloneInto()}keccak(){const{state32:e}=this;va(e),ub(this.stateI32,24),va(e),this.posOut=0,this.pos=0}update(e){Hi(this),qi(e);const{blockLen:n,state:i,stateI32:r}=this,s=e.length,o=n>>>2,a=e.byteOffset%4===0&&s>=n?lx(e):void 0;for(let c=0;c<s;){if(a!==void 0&&this.pos===0&&c%4===0&&s-c>=n){const f=Math.floor((s-c)/n);if(ep&&f>=2){db(r,a,c/4,f,o,24),c+=f*n,this.posOut=0;continue}for(let u=0,_=c/4;u<o;u++)r[u]^=a[_+u];c+=n,this.keccak();continue}const l=Math.min(n-this.pos,s-c);for(let f=0;f<l;f++)i[this.pos++]^=e[c++];this.pos===n&&this.keccak()}return this}digestInto(e){Hi(this),Mf(e,this),this.finished=!0;const{state:n,suffix:i,pos:r,blockLen:s,outputLen:o}=this;n[r]^=i,n[s-1]^=128,this.keccak();for(let a=0;a<o;a++)e[a]=n[a];this.destroy()}digest(){Hi(this);const e=new Uint8Array(this.outputLen);return this.digestInto(e),e}destroy(){this.destroyed=!0,this.state.fill(0)}_cloneInto(e){const{blockLen:n,suffix:i,outputLen:r}=this;return e||(e=new Bf(n,i,r)),e.blockLen=n,e.state32.set(this.state32),e.pos=this.pos,e.posOut=this.posOut,e.finished=this.finished,e.suffix=i,e.outputLen=r,e.destroyed=this.destroyed,e}}const pb=(t,e,n,i)=>{const r=ip(()=>new Bf(e,t,n),i),s=new ArrayBuffer(200),o=new Uint8Array(s),a=new Uint32Array(s),c=new Int32Array(s);let l=!1;const f=(u,_)=>{const d=!l,v=d?s:new ArrayBuffer(200),b=d?o:new Uint8Array(v),h=d?a:new Uint32Array(v),p=d?c:new Int32Array(v);d&&(l=!0);try{return hb(u,_,t,e,n,b,h,p)}finally{for(let A=0;A<50;A++)p[A]=0;d&&(l=!1)}};return np(r,e-1,f)},Ip=pb(1,136,32),Xl=53;function mb(t){return{buf:new Uint8Array(t+7>>>3),pos:0}}function Et(t,e){e&&(t.buf[t.pos>>>3]|=1<<(t.pos&7)),t.pos++}function $t(t,e,n){if(n!==0){if(typeof e=="number"){if(n<=32){if((t.pos&7)===0&&(n&7)===0){let s=e>>>0,o=t.pos>>>3;for(let a=0;a<n;a+=8)t.buf[o++]=s&255,s>>>=8;t.pos+=n;return}let r=e>>>0;for(let s=0;s<n;s++)Et(t,r&1),r>>>=1;return}Ed(t,BigInt(e),n);return}Ed(t,e,n)}}function Ed(t,e,n){if(n===0)return;if((t.pos&7)===0&&(n&7)===0){let s=e,o=t.pos>>>3;for(let a=0;a<n;a+=8)t.buf[o++]=Number(s&0xffn),s>>=8n;t.pos+=n;return}let r=e;for(let s=0;s<n;s++)Et(t,(r&1n)===0n?0:1),r>>=1n}function _b(t,e){if(typeof e!="string")throw new TypeError("String value must be a string");for(let n=0;n<e.length;n++){let i=e.charCodeAt(n);if(i<128){Et(t,1),$t(t,i,8);continue}if(i<2048){Et(t,1),$t(t,192|i>>>6,8),Et(t,1),$t(t,128|i&63,8);continue}if(i>=55296&&i<=56319){const r=n+1<e.length?e.charCodeAt(n+1):0;if(r>=56320&&r<=57343){n++;const s=(i-55296<<10)+(r-56320)+65536;Et(t,1),$t(t,240|s>>>18,8),Et(t,1),$t(t,128|s>>>12&63,8),Et(t,1),$t(t,128|s>>>6&63,8),Et(t,1),$t(t,128|s&63,8);continue}i=65533}else i>=56320&&i<=57343&&(i=65533);Et(t,1),$t(t,224|i>>>12,8),Et(t,1),$t(t,128|i>>>6&63,8),Et(t,1),$t(t,128|i&63,8)}Et(t,0)}const gb=new TextDecoder;function vb(t){return{buf:t,pos:0,len:t.length*8}}function Lp(t,e){if(t.pos+e>t.len)throw new RangeError("decode read past end of buffer")}function fr(t){Lp(t,1);const e=t.buf[t.pos>>>3]>>>(t.pos&7)&1;return t.pos++,e}function Fs(t,e){if(e===0)return 0;if(Lp(t,e),e<=32){if((t.pos&7)===0&&(e&7)===0){let r=0,s=0,o=t.pos>>>3;for(let a=0;a<e;a+=8)r|=t.buf[o++]<<s,s+=8;return t.pos+=e,r>>>0}let i=0;for(let r=0;r<e;r++)fr(t)&&(i|=1<<r);return i>>>0}if(e<=Xl){let n=0,i=1;for(let r=0;r<e;r++)fr(t)&&(n+=i),i*=2;return n}return xb(t,e)}function xb(t,e){if(e===0)return 0n;if((t.pos&7)===0&&(e&7)===0){let s=0n,o=0n,a=t.pos>>>3;for(let c=0;c<e;c+=8)s|=BigInt(t.buf[a++])<<o,o+=8n;return t.pos+=e,s}let i=0n,r=1n;for(let s=0;s<e;s++)fr(t)&&(i+=r),r<<=1n;return i}function bb(t){let e=new Uint8Array(16),n=0;for(;fr(t);){const i=Fs(t,8);if(n===e.length){const r=new Uint8Array(e.length*2);r.set(e),e=r}e[n++]=i}return gb.decode(e.subarray(0,n))}function yb(t){if(typeof t!="string")throw new TypeError("String value must be a string");let e=0;for(let n=0;n<t.length;n++){const i=t.charCodeAt(n);if(i<128)e+=1;else if(i<2048)e+=2;else if(i>=55296&&i<=56319){const r=n+1<t.length?t.charCodeAt(n+1):0;r>=56320&&r<=57343?(n++,e+=4):e+=3}else i>=56320&&i<=57343,e+=3}return e}function $s(t,e){if(!Number.isInteger(t))throw new TypeError(`${e} must be an integer`)}function ya(t,e){if(!Array.isArray(t))throw new TypeError(`${e} value must be an Array`);return t}function Dp(t,e){if(t&&typeof t=="object")return t[e];throw new TypeError("Struct value must be an object")}function Up(t,e){if(!Array.isArray(t))throw new TypeError("List value must be an Array");for(let n=0;n<t.length;n++)e(t[n])}function Np(t,e){if(t!=null){if(t instanceof Map){for(const[n,i]of t)e(n,i);return}if(typeof t=="object"){for(const n of Object.keys(t))e(n,t[n]);return}throw new TypeError("Map value must be a Map or object")}}const Td=new WeakMap,Ad=new WeakMap;function zf(t){const e=Td.get(t);if(e)return e;const n=Object.keys(t.variants).sort();if(n.length===0)throw new RangeError("Union must have at least one variant");const i=new Map;for(let o=0;o<n.length;o++)i.set(n[o],o);const r=n.length<=1?0:Math.ceil(Math.log2(n.length)),s={keys:n,index_by_tag:i,tag_bits:r};return Td.set(t,s),s}function kp(t){if(!t||typeof t!="object")throw new TypeError("Union value must be an object with a $ tag");const e=t.$;if(typeof e!="string")throw new TypeError("Union value must have a string $ tag");return e}function Op(t,e){return e.$!=="Struct"&&t&&typeof t=="object"&&Object.prototype.hasOwnProperty.call(t,"value")?t.value:t}function Hf(t){const e=Ad.get(t);if(e)return e;const n=Object.keys(t);return Ad.set(t,n),n}function qn(t){if($s(t,"size"),t<0)throw new RangeError("size must be >= 0")}function Pi(t,e){switch(t.$){case"UInt":case"Int":return qn(t.size),t.size;case"Nat":{if(typeof e=="bigint"){if(e<0n)throw new RangeError("Nat must be >= 0");if(e>BigInt(Number.MAX_SAFE_INTEGER))throw new RangeError("Nat too large to size");return Number(e)+1}if($s(e,"Nat"),e<0)throw new RangeError("Nat must be >= 0");return e+1}case"Tuple":{const n=t.fields,i=ya(e,"Tuple");let r=0;for(let s=0;s<n.length;s++)r+=Pi(n[s],i[s]);return r}case"Vector":{qn(t.size);const n=ya(e,"Vector");if(n.length!==t.size)throw new RangeError(`vector size mismatch: expected ${t.size}, got ${n.length}`);let i=0;for(let r=0;r<t.size;r++)i+=Pi(t.type,n[r]);return i}case"Struct":{let n=0;const i=Hf(t.fields);for(let r=0;r<i.length;r++){const s=i[r];n+=Pi(t.fields[s],Dp(e,s))}return n}case"List":{let n=1;return Up(e,i=>{n+=1,n+=Pi(t.type,i)}),n}case"Map":{let n=1;return Np(e,(i,r)=>{n+=1,n+=Pi(t.key,i),n+=Pi(t.value,r)}),n}case"Union":{const n=zf(t),i=kp(e),r=t.variants[i];if(!r)throw new RangeError(`Unknown union variant: ${i}`);const s=Op(e,r);return n.tag_bits+Pi(r,s)}case"String":return 1+yb(e)*9;case"Hex":return qn(t.size),t.size*8}}function Ii(t,e,n){switch(e.$){case"UInt":{if(qn(e.size),e.size===0){if(n===0||n===0n)return;throw new RangeError("UInt out of range")}if(typeof n=="bigint"){if(n<0n)throw new RangeError("UInt must be >= 0");const i=1n<<BigInt(e.size);if(n>=i)throw new RangeError("UInt out of range");$t(t,n,e.size);return}if($s(n,"UInt"),n<0)throw new RangeError("UInt must be >= 0");if(e.size>Xl)throw new RangeError("UInt too large for number; use bigint");if(n>=2**e.size)throw new RangeError("UInt out of range");$t(t,n,e.size);return}case"Int":{if(qn(e.size),e.size===0){if(n===0||n===0n)return;throw new RangeError("Int out of range")}if(typeof n=="bigint"){const o=BigInt(e.size),a=-(1n<<o-1n),c=(1n<<o-1n)-1n;if(n<a||n>c)throw new RangeError("Int out of range");let l=n;n<0n&&(l=(1n<<o)+n),$t(t,l,e.size);return}if($s(n,"Int"),e.size>Xl)throw new RangeError("Int too large for number; use bigint");const i=-(2**(e.size-1)),r=2**(e.size-1)-1;if(n<i||n>r)throw new RangeError("Int out of range");let s=n;n<0&&(s=2**e.size+n),$t(t,s,e.size);return}case"Nat":{if(typeof n=="bigint"){if(n<0n)throw new RangeError("Nat must be >= 0");let i=n;for(;i>0n;)Et(t,1),i-=1n;Et(t,0);return}if($s(n,"Nat"),n<0)throw new RangeError("Nat must be >= 0");for(let i=0;i<n;i++)Et(t,1);Et(t,0);return}case"Tuple":{const i=e.fields,r=ya(n,"Tuple");for(let s=0;s<i.length;s++)Ii(t,i[s],r[s]);return}case"Vector":{qn(e.size);const i=ya(n,"Vector");if(i.length!==e.size)throw new RangeError(`vector size mismatch: expected ${e.size}, got ${i.length}`);for(let r=0;r<e.size;r++)Ii(t,e.type,i[r]);return}case"Struct":{const i=Hf(e.fields);for(let r=0;r<i.length;r++){const s=i[r];Ii(t,e.fields[s],Dp(n,s))}return}case"List":{Up(n,i=>{Et(t,1),Ii(t,e.type,i)}),Et(t,0);return}case"Map":{Np(n,(i,r)=>{Et(t,1),Ii(t,e.key,i),Ii(t,e.value,r)}),Et(t,0);return}case"Union":{const i=zf(e),r=kp(n),s=i.index_by_tag.get(r);if(s===void 0)throw new RangeError(`Unknown union variant: ${r}`);i.tag_bits>0&&$t(t,s,i.tag_bits);const o=e.variants[r];Ii(t,o,Op(n,o));return}case"String":{_b(t,n);return}case"Hex":{if(qn(e.size),typeof n!="string"||n.length!==e.size*2||!Sb.test(n))throw new TypeError(`Hex value must be ${e.size*2} hex chars`);for(let i=0;i<e.size;i++)$t(t,parseInt(n.slice(i*2,i*2+2),16),8);return}}}function Li(t,e){switch(e.$){case"UInt":return qn(e.size),Fs(t,e.size);case"Int":{if(qn(e.size),e.size===0)return 0;const n=Fs(t,e.size);if(typeof n=="bigint"){const r=1n<<BigInt(e.size-1);return n&r?n-(1n<<BigInt(e.size)):n}const i=2**(e.size-1);return n>=i?n-2**e.size:n}case"Nat":{let n=0,i=null;for(;fr(t);)i!==null?i+=1n:n===Number.MAX_SAFE_INTEGER?i=BigInt(n)+1n:n++;return i??n}case"Tuple":{const n=new Array(e.fields.length);for(let i=0;i<e.fields.length;i++)n[i]=Li(t,e.fields[i]);return n}case"Vector":{const n=new Array(e.size);for(let i=0;i<e.size;i++)n[i]=Li(t,e.type);return n}case"Struct":{const n={},i=Hf(e.fields);for(let r=0;r<i.length;r++){const s=i[r];n[s]=Li(t,e.fields[s])}return n}case"List":{const n=[];for(;fr(t);)n.push(Li(t,e.type));return n}case"Map":{const n=new Map;for(;fr(t);){const i=Li(t,e.key),r=Li(t,e.value);n.set(i,r)}return n}case"Union":{const n=zf(e);let i=0;n.tag_bits>0&&(i=Fs(t,n.tag_bits));const r=typeof i=="bigint"?Number(i):i;if(r<0||r>=n.keys.length)throw new RangeError("Union tag index out of range");const s=n.keys[r],o=e.variants[s],a=Li(t,o);return o.$==="Struct"&&a&&typeof a=="object"?(a.$=s,a):{$:s,value:a}}case"String":return bb(t);case"Hex":{qn(e.size);let n="";for(let i=0;i<e.size;i++)n+=Fs(t,8).toString(16).padStart(2,"0");return n}}}function Fp(t,e){const n=mb(Pi(t,e));return Ii(n,t,e),n.buf}function Bp(t,e){return Li(vb(e),t)}const zp="_abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789$",Mb=/^([_a-zA-Z0-9$]{0,8})[#.]([0-9a-fA-F]{4})$/,Sb=/^[0-9a-fA-F]*$/;function Hp(t){const e=Mb.exec(t);if(!e)return null;const n=e[1].padStart(8,"_");let i=0n;for(let r=0;r<8;r++)i=i<<6n|BigInt(zp.indexOf(n[r]));return i<<16n|BigInt(parseInt(e[2],16))}function to(t){if(t<0n||t>0xffffffffffffffffn)throw new RangeError("nick code out of u64 range");let e="",n=t>>16n;for(let r=0;r<8;r++)e=zp[Number(n&63n)]+e,n>>=6n;const i=(t&0xffffn).toString(16).toUpperCase().padStart(4,"0");return e.replace(/^_+/,"")+"#"+i}function wb(t){const e=Hp(t);return e===null?null:to(e)}function Eb(t){return t===null?{$:"none"}:{$:"some",tick:t.tick,hash:t.hash}}function Tb(t){return t.$==="none"?null:{tick:t.tick,hash:t.hash}}const Es=53,Ts=64,Rd={$:"List",type:{$:"UInt",size:8}},Cd={$:"Union",variants:{none:{$:"Struct",fields:{}},some:{$:"Struct",fields:{tick:{$:"UInt",size:48},hash:{$:"UInt",size:32}}}}},Gp={$:"Union",variants:{get_time:{$:"Struct",fields:{nonce:{$:"UInt",size:32}}},info_time:{$:"Struct",fields:{nonce:{$:"UInt",size:32},time:{$:"UInt",size:Es}}},post:{$:"Struct",fields:{room:{$:"UInt",size:Ts},time:{$:"UInt",size:Es},name:{$:"String"},check:Cd,payload:Rd}},info_post:{$:"Struct",fields:{room:{$:"UInt",size:Ts},index:{$:"UInt",size:32},server_time:{$:"UInt",size:Es},client_time:{$:"UInt",size:Es},name:{$:"String"},check:Cd,payload:Rd}},watch:{$:"Struct",fields:{room:{$:"UInt",size:Ts},from:{$:"UInt",size:32}}},unwatch:{$:"Struct",fields:{room:{$:"UInt",size:Ts}}},checkpoint:{$:"Struct",fields:{room:{$:"UInt",size:Ts},latest_index:{$:"Int",size:32},server_time:{$:"UInt",size:Es}}}}};function Ab(t){const e=new Array(t.length);for(let n=0;n<t.length;n++)e[n]=t[n];return e}function Rb(t){const e=new Uint8Array(t.length);for(let n=0;n<t.length;n++)e[n]=t[n]&255;return e}function Pd(t){const e=Hp(t);if(e===null)throw new RangeError(`Invalid room nick: ${JSON.stringify(t)}`);return e}function Cb(t){switch(t.$){case"get_time":case"info_time":return t;case"post":case"info_post":return{...t,room:Pd(t.room),payload:Ab(t.payload)};default:return{...t,room:Pd(t.room)}}}function Pb(t){switch(t.$){case"get_time":case"info_time":return t;case"post":case"info_post":return{...t,room:to(t.room),payload:Rb(t.payload)};default:return{...t,room:to(t.room)}}}function Vo(t){return Fp(Gp,Cb(t))}function Ib(t){return Pb(Bp(Gp,t))}function Ga(t,e){return Math.floor(t*e/1e3)}function Lb(t,e){const n=t.server_time-e.tolerance;return t.client_time<=n?n:t.client_time}function Va(t,e){return Ga(Lb(t,e),e.tick_rate)}function Db(t){const e=JSON.stringify(t);let n=2166136261;for(let i=0;i<e.length;i++)n^=e.charCodeAt(i),n=Math.imul(n,16777619);return n>>>0}function Vp(t,e,n){let i=n.on_tick(t);if(e){for(const r of e.remote)r.data!==void 0&&(i=n.on_post(r.data,i));for(const r of e.local)i=n.on_post(r.data,i)}return i}const Ub=64,Pc=4,Nb=5e3;function kb(t){return{base_state:t.initial,base_tick:null,initial_tick:null,frontier_ms:0,next_index:0,max_index:-1,posts:new Map,locals:new Map,checks:[],desync:null}}function Ic(t,e,n){switch(e.$){case"post":return Bb(t,e.post,n);case"local_post":return zb(t,e.post);case"checkpoint":return Hb(t,e,n)}}function Ob(t,e,n,i){if(t.base_tick===null||t.initial_tick===null||e<t.initial_tick)return n.initial;let r=t.base_tick,s=t.base_state;if(i&&i.tick>r&&i.tick<=e&&(r=i.tick,s=i.state),e<=r)return s;const o=Xp(t,r+1,e,!0,n);for(let a=r+1;a<=e;a++)s=Vp(s,o.get(a),n);return s}function Fb(t){return t.checks.length===0?null:t.checks[t.checks.length-1]}function Bb(t,e,n){if(e.index<t.next_index||t.posts.has(e.index))return t;const i=new Map(t.posts);i.set(e.index,e);let r=t.locals;e.name!==void 0&&r.has(e.name)&&(r=new Map(r),r.delete(e.name));let s=t.next_index,o=t.frontier_ms;for(;i.has(s);){const f=i.get(s);o=Math.max(o,f.server_time-n.tolerance),s+=1}let a=t.desync;if(a===null&&e.check!==null){const f=t.checks.find(u=>u.tick===e.check.tick);f&&f.hash!==e.check.hash&&(a={tick:f.tick,ours:f.hash,theirs:e.check.hash})}let c=t.initial_tick,l=t.base_tick;return e.index===0&&c===null&&(c=Va(e,n),l=c-1),Wp({...t,posts:i,locals:r,next_index:s,max_index:Math.max(t.max_index,e.index),frontier_ms:o,initial_tick:c,base_tick:l,desync:a},n)}function zb(t,e){const n=new Map(t.locals);return n.set(e.name,e),{...t,locals:n}}function Hb(t,e,n){if(e.latest_index>=t.next_index)return t;const i=Math.max(t.frontier_ms,e.server_time-n.tolerance);return i===t.frontier_ms?t:Wp({...t,frontier_ms:i},n)}function Wp(t,e){if(t.base_tick===null||t.initial_tick===null)return Lc(t);const n=Ga(t.frontier_ms,e.tick_rate)-1;if(n<=t.base_tick)return Lc(t);const i=Xp(t,t.base_tick+1,n,!1,e),r=e.check_stride??Ub,s=n-r*Pc;let o=t.base_state,a=t.checks;for(let l=t.base_tick+1;l<=n;l++)o=Vp(o,i.get(l),e),l%r===0&&l>s&&(a=[...a,{tick:l,hash:Db(o)}],a.length>Pc&&(a=a.slice(a.length-Pc)));const c=new Map;for(const[l,f]of t.posts)Math.max(Va(f,e),t.initial_tick)>n&&c.set(l,f);return Lc({...t,base_state:o,base_tick:n,posts:c,checks:a})}function Lc(t){let e=null;for(const[i,r]of t.locals)r.client_time<t.frontier_ms-Nb&&(e??(e=[])).push(i);if(e===null)return t;const n=new Map(t.locals);for(const i of e)n.delete(i);return{...t,locals:n}}function Xp(t,e,n,i,r){const s=t.initial_tick,o=new Map,a=c=>{let l=o.get(c);return l||(l={remote:[],local:[]},o.set(c,l)),l};for(const c of t.posts.values()){const l=Math.max(Va(c,r),s);l>=e&&l<=n&&a(l).remote.push(c)}for(const c of o.values())c.remote.sort((l,f)=>l.index-f.index);if(i){const c=(t.base_tick??s-1)+1;for(const l of t.locals.values()){const f=Math.max(Ga(l.client_time,r.tick_rate),c);f>=e&&f<=n&&a(f).local.push(l)}}return o}function Ma(t){const e=new Uint8Array(t);if(typeof crypto<"u"&&typeof crypto.getRandomValues=="function")crypto.getRandomValues(e);else for(let i=0;i<t;i++)e[i]=Math.floor(Math.random()*256);return e}function $p(){const t="abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789_-",e=Ma(8);let n="";for(let i=0;i<8;i++)n+=t[e[i]%64];return n}function Gb(){const t=Ma(8);let e=0n;for(let n=0;n<8;n++)e=e<<8n|BigInt(t[n]);return to(e)}function Vb(t){return qp(Uf.getPublicKey(ms(t.key),!1))}function qp(t){return"0x"+Xi(Ip(t.subarray(1)).subarray(12))}function Wb(t){return to(BigInt("0x"+t.slice(-16)))}function Yp(t){const e=new TextEncoder().encode(t),n=new TextEncoder().encode(`Ethereum Signed Message:
${e.length}`),i=new Uint8Array(n.length+e.length);return i.set(n,0),i.set(e,n.length),Ip(i)}function Xb(t,e){const n=ms(t.key),i=Uf.sign(Yp(e),n,{format:"recovered",prehash:!1}),r=new Uint8Array(65);return r.set(i.subarray(1),0),r[64]=27+i[0],Xi(r)}function $b(t,e){try{const n=ms(t);if(n.length!==65)return null;const i=n[64]>=27?n[64]-27:n[64];if(i!==0&&i!==1)return null;const r=new Uint8Array(65);r[0]=i,r.set(n.subarray(0,64),1);const s=Uf.Signature.fromBytes(r,"recovered");return qp(s.recoverPublicKey(Yp(e)).toBytes(!1))}catch{return null}}const Id=16384;function jp(t){return Xi(ap(ms(t)).subarray(0,16))}function Ld(t,e){const n=new Array(e+1);n[0]=t.toLowerCase();for(let i=1;i<=e;i++)n[i]=jp(n[i-1]);return{list:n,next:e-1}}function qb(t){return t.list[t.list.length-1]}function Yb(t){return t.next<0?null:[t.list[t.next],{list:t.list,next:t.next-1}]}function jb(t,e){return jp(e)===t}const Kb={$:"Union",variants:{Anon:{$:"Struct",fields:{}},Join:{$:"Struct",fields:{sign:{$:"Hex",size:65},head:{$:"Hex",size:16},time:{$:"UInt",size:53}}},Pass:{$:"Struct",fields:{link:{$:"Hex",size:16}}}}};function Zb(t){return{$:"Struct",fields:{auth:Kb,body:t}}}function Kp(t,e,n){return`vibinet/join v1
room: ${t}
head: ${e}
time: ${n}`}function Jb(){return{users:{}}}function Qb(t,e,n){switch(n.$){case"Anon":return[e,null];case"Join":{const i=$b(n.sign,Kp(t,n.head,n.time));if(i===null)return[e,null];const r=e.users[i];return r!==void 0&&n.time<=r.time?[e,null]:[{users:{...e.users,[i]:{head:n.head,time:n.time}}},i]}case"Pass":{for(const i of Object.keys(e.users))if(jb(e.users[i].head,n.link)){const r={head:n.link,time:e.users[i].time};return[{users:{...e.users,[i]:r}},i]}return[e,null]}}}function ey(t,e){return{initial:{auth:Jb(),game:e.initial},on_tick:n=>({auth:n.auth,game:e.on_tick(n.game)}),on_post:(n,i)=>{const[r,s]=Qb(t,i.auth,n.auth),o={$user:s,$nick:s===null?null:Wb(s)},a={...n.body,...o};return{auth:r,game:e.on_post(a,i.game)}},tick_rate:e.tick_rate,tolerance:e.tolerance,check_stride:e.check_stride}}const ty="wss://net.studiovibi.com";function ny(t){let e=t;try{const i=new URL(t);i.protocol==="http:"?i.protocol="ws:":i.protocol==="https:"&&(i.protocol="wss:"),e=i.toString()}catch{e=t}if(typeof window<"u"&&window.location.protocol==="https:"&&e.startsWith("ws://")){const i=`wss://${e.slice(5)}`;return console.warn(`[VibiNet] Upgrading insecure WebSocket URL "${e}" to "${i}" because the page is HTTPS.`),i}return e}function Dc(){return Math.floor(performance.now())}function iy(t){const e={clock_offset:1/0,lowest_ping:1/0,request_sent_at:0,request_nonce:0,last_ping:1/0,avg_ping:1/0},n=new Map,i=new Set,r=new Map;let s=!1;const o=[];let a=null,c=null,l=0,f=!1,u=null;const _=[],d=ny(t??ty);function v(){if(!isFinite(e.clock_offset))throw new Error("server_time() called before initial sync");return Math.floor(Dc()+e.clock_offset)}function b(){a!==null&&(clearInterval(a),a=null)}function h(){c!==null&&(clearTimeout(c),c=null)}function p(){const F=Math.min(8e3,500*Math.pow(2,l)),B=Math.floor(Math.random()*250);return F+B}function A(){if(!(!u||u.readyState!==WebSocket.OPEN))for(;_.length>0;){if(!u||u.readyState!==WebSocket.OPEN)return;const S=_[0];try{u.send(S),_.shift()}catch{g();return}}}function R(){!u||u.readyState!==WebSocket.OPEN||(e.request_nonce=e.request_nonce+1>>>0,e.request_sent_at=Dc(),u.send(Vo({$:"get_time",nonce:e.request_nonce})))}function m(S){return Vo({$:"watch",room:S,from:r.get(S)??0})}function w(S){if(!u||u.readyState!==WebSocket.OPEN)return!1;try{return u.send(S),!0}catch{return!1}}function y(S){w(S)||g()}function E(S){_.push(S),g()}function M(S,P,F){const B=n.get(S);if(B){if(B.packer!==P)throw new Error(`Packed schema already registered for room: ${S}`);F&&(B.handler=F);return}n.set(S,{handler:F,packer:P})}function x(){if(f||c!==null)return;const S=p();c=setTimeout(()=>{c=null,l+=1,g()},S)}function g(){if(f||u&&(u.readyState===WebSocket.OPEN||u.readyState===WebSocket.CONNECTING))return;h();const S=new WebSocket(d);u=S,S.binaryType="arraybuffer",S.addEventListener("open",()=>{if(u===S){l=0,console.log("[WS] Connected"),e.lowest_ping=1/0,R(),b();for(const P of i.values())S.send(m(P));A(),a=setInterval(R,2e3)}}),S.addEventListener("message",P=>{const F=P.data instanceof ArrayBuffer?new Uint8Array(P.data):new Uint8Array(P.data),B=Ib(F);switch(B.$){case"info_time":{if(B.nonce!==e.request_nonce)break;const D=Dc(),U=D-e.request_sent_at;if(e.last_ping=U,e.avg_ping=isFinite(e.avg_ping)?.8*e.avg_ping+.2*U:U,U<e.lowest_ping){const ae=Math.floor((e.request_sent_at+D)/2);e.clock_offset=B.time-ae,e.lowest_ping=U}if(!s){s=!0;for(const ae of o)ae();o.length=0}break}case"info_post":{const D=r.get(B.room)??0;B.index>=D&&r.set(B.room,B.index+1);const U=n.get(B.room);if(U&&U.handler){let ae;try{ae=Bp(U.packer,B.payload)}catch{console.warn(`[VIBI] Undecodable payload in ${B.room} at index ${B.index}; skipped.`)}U.handler({$:"post",post:{index:B.index,server_time:B.server_time,client_time:B.client_time,name:B.name,check:Tb(B.check),data:ae}})}break}case"checkpoint":{const D=n.get(B.room);D&&D.handler&&D.handler({$:"checkpoint",latest_index:B.latest_index,server_time:B.server_time});break}}}),S.addEventListener("close",P=>{u===S&&(b(),u=null,!f&&(console.warn(`[WS] Disconnected (code=${P.code}); reconnecting...`),x()))}),S.addEventListener("error",()=>{})}return g(),{on_sync:S=>{if(s){S();return}o.push(S)},watch:(S,P,F)=>{M(S,P,F),i.add(S),y(m(S))},post:(S,P,F,B)=>{const D=$p(),U=Vo({$:"post",room:S,time:v(),name:D,check:Eb(B??null),payload:Fp(F,P)});return _.length>0&&A(),w(U)||E(U),D},server_time:v,ping:()=>e.avg_ping,close:()=>{if(f=!0,h(),b(),u&&u.readyState===WebSocket.OPEN)for(const S of i.values())try{u.send(Vo({$:"unwatch",room:S}))}catch{break}u&&u.close(),u=null},debug_dump:()=>({ws_url:d,ws_ready_state:u?u.readyState:WebSocket.CLOSED,is_synced:s,reconnect_attempt:l,reconnect_scheduled:c!==null,pending_post_count:_.length,watched_rooms:Array.from(i.values()),room_cursors:Object.fromEntries(r.entries()),room_watchers:Array.from(n.keys()),sync_listener_count:o.length,time_sync:{...e}})}}const ry=4,Ua=class Ua{constructor(e){Y(this,"room");Y(this,"packer");Y(this,"tick_rate");Y(this,"tolerance");Y(this,"smooth");Y(this,"cfg");Y(this,"engine");Y(this,"client_api");Y(this,"user");Y(this,"memos");Y(this,"unwrap");Y(this,"auth_on");Y(this,"chain");Y(this,"join_ms");Y(this,"on_desync_cb");Y(this,"desync_fired");const n=wb(e.room);if(n===null)throw new Error(`Invalid room nick: ${JSON.stringify(e.room)}`);this.room=n,this.tick_rate=e.tick_rate,this.tolerance=e.tolerance,this.smooth=e.smooth??((r,s)=>r);const i={initial:e.initial,on_tick:e.on_tick,on_post:e.on_post,tick_rate:e.tick_rate,tolerance:e.tolerance,check_stride:e.check_stride};if(this.auth_on=e.auth??!1,this.user=e.user??null,this.chain=null,this.join_ms=0,this.user!==null&&!this.auth_on)throw new Error("`user` requires `auth: true`");this.auth_on?(this.cfg=ey(n,i),this.packer=Zb(e.packer),this.unwrap=r=>r.game,this.user!==null&&(this.chain=Ld(Xi(Ma(16)),Id))):(this.cfg=i,this.packer=e.packer,this.unwrap=r=>r),this.engine=kb(this.cfg),this.client_api=e.client??iy(e.server),this.memos=[],this.on_desync_cb=e.on_desync??null,this.desync_fired=!1,this.client_api.on_sync(()=>{this.client_api.watch(this.room,this.packer,r=>{this.on_event(r)})})}post(e){const n=this.auth_on?{auth:this.auth_next(),body:e}:e,i=Fb(this.engine),r=this.client_api.post(this.room,n,this.packer,i),s=this.server_time();this.engine=Ic(this.engine,{$:"local_post",post:{name:r,client_time:s,data:n}},this.cfg),this.invalidate(this.time_to_tick(s))}compute_render_state(){const e=this.server_tick(),n=1e3/this.tick_rate,i=Math.ceil(this.tolerance/n),r=this.client_api.ping(),s=isFinite(r)?Math.ceil(r/2/n):0,o=Math.max(i,s+1),a=this.finalized_tick()??0,c=Math.max(a,e-o,0),l=this.compute_state_at(c),f=this.compute_state_at(e);return this.smooth(l,f)}compute_current_state(){return this.compute_state_at(this.server_tick())}compute_state_at(e){let n;for(const r of this.memos)r.tick<=e&&(!n||r.tick>n.tick)&&(n=r);const i=Ob(this.engine,e,this.cfg,n);return this.remember(e,i),this.unwrap(i)}time_to_tick(e){return Ga(e,this.tick_rate)}server_time(){return this.client_api.server_time()}server_tick(){return this.time_to_tick(this.server_time())}finalized_tick(){return this.engine.base_tick}initial_tick(){return this.engine.initial_tick}post_count(){return this.engine.max_index+1}ping(){return this.client_api.ping()}desync(){return this.engine.desync}on_sync(e){this.client_api.on_sync(e)}close(){this.client_api.close()}debug_dump(){var n,i;let e=null;try{e=this.server_time()}catch{e=null}return{room:this.room,tick_rate:this.tick_rate,tolerance:this.tolerance,auth:this.auth_on?{user:this.user===null?null:Vb(this.user),joined:this.join_ms>0,links_left:this.chain===null?0:this.chain.next+1}:null,server_time:e,server_tick:e===null?null:this.time_to_tick(e),ping:this.ping(),engine:{base_tick:this.engine.base_tick,initial_tick:this.engine.initial_tick,frontier_ms:this.engine.frontier_ms,next_index:this.engine.next_index,max_index:this.engine.max_index,pending_posts:this.engine.posts.size,pending_locals:this.engine.locals.size,checks:this.engine.checks,desync:this.engine.desync},memo_ticks:this.memos.map(r=>r.tick),client_debug:((i=(n=this.client_api).debug_dump)==null?void 0:i.call(n))??null}}static name_gen(){return $p()}static nick_gen(){return Gb()}on_event(e){if(e.$==="post"){let n=Va(e.post,this.cfg);const i=e.post.name;if(i!==void 0){const r=this.engine.locals.get(i);r&&(n=Math.min(n,this.time_to_tick(r.client_time)))}this.engine=Ic(this.engine,e,this.cfg),this.invalidate(n),this.report_desync()}else this.engine=Ic(this.engine,e,this.cfg)}invalidate(e){this.memos=this.memos.filter(n=>n.tick<e)}auth_next(){if(this.user===null)return{$:"Anon"};if(this.chain!==null&&this.join_ms>0){const i=Yb(this.chain);if(i!==null)return this.chain=i[1],{$:"Pass",link:i[0]};this.chain=null}this.chain===null&&(this.chain=Ld(Xi(Ma(16)),Id));const e=Math.max(this.server_time(),this.join_ms+1);this.join_ms=e;const n=qb(this.chain);return{$:"Join",sign:Xb(this.user,Kp(this.room,n,e)),head:n,time:e}}remember(e,n){this.memos=this.memos.filter(i=>i.tick!==e),this.memos.push({tick:e,state:n}),this.memos.length>ry&&this.memos.shift()}report_desync(){if(this.desync_fired||this.engine.desync===null)return;this.desync_fired=!0;const e=this.engine.desync;console.error(`[VIBI] DESYNC at tick ${e.tick}: local hash ${e.ours} != remote hash ${e.theirs}`),this.on_desync_cb&&this.on_desync_cb(e)}};Y(Ua,"game",Ua);let $l=Ua;const oa=8,sy=Math.PI*2/oa,oy=["N","NW","W","SW","S","SE","E","NE"];class ay{constructor(e){Y(this,"camera");Y(this,"step",0);Y(this,"yaw",0);Y(this,"distance",27);Y(this,"targetDistance",27);Y(this,"pitch",mu.degToRad(48));Y(this,"focus",new Z);this.camera=new wn(26,e,.5,500)}rotate(e){this.step+=e}zoom(e){this.targetDistance=mu.clamp(this.targetDistance*e,12,60)}get facingName(){return oy[(this.step%oa+oa)%oa]}basis(){const e=Math.sin(this.yaw),n=Math.cos(this.yaw);return{fx:-e,fz:-n,rx:n,rz:-e}}update(e,n){const i=1-Math.exp(-e*10);this.yaw+=(this.step*sy-this.yaw)*i,this.distance+=(this.targetDistance-this.distance)*i,this.focus.lerp(n,1-Math.exp(-e*8));const r=this.distance*Math.cos(this.pitch);this.camera.position.set(this.focus.x+Math.sin(this.yaw)*r,this.focus.y+this.distance*Math.sin(this.pitch),this.focus.z+Math.cos(this.yaw)*r),this.camera.lookAt(this.focus.x,this.focus.y+.8,this.focus.z)}}const Pt={ink:"#1e150e",woodDark:"#3a271a",wood:"#6b4a2e",woodLight:"#8a6340",parchment:"#b89a68",parchmentDark:"#9c7f52",red:"#a3283b",bone:"#d9c39a"};let Dd=!1;function cy(){if(Dd)return;Dd=!0;const t=document.createElementNS("http://www.w3.org/2000/svg","svg");t.setAttribute("width","0"),t.setAttribute("height","0"),t.style.position="absolute",t.innerHTML=`
<defs>
  <filter id="ui-paint" x="-10%" y="-10%" width="120%" height="120%">
    <feTurbulence type="fractalNoise" baseFrequency="0.035" numOctaves="2" seed="3" result="warp"/>
    <feDisplacementMap in="SourceGraphic" in2="warp" scale="4" xChannelSelector="R" yChannelSelector="G" result="wobbly"/>
    <feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves="2" seed="8" result="grain"/>
    <feColorMatrix in="grain" type="matrix"
      values="0 0 0 0 0.08  0 0 0 0 0.05  0 0 0 0 0.02  0 0 0 0.8 -0.35" result="grainInk"/>
    <feComposite in="grainInk" in2="wobbly" operator="in" result="grainOnArt"/>
    <feMerge><feMergeNode in="wobbly"/><feMergeNode in="grainOnArt"/></feMerge>
  </filter>
  <radialGradient id="ui-wood" cx="45%" cy="38%" r="70%">
    <stop offset="0" stop-color="${Pt.woodLight}"/>
    <stop offset=".6" stop-color="${Pt.wood}"/>
    <stop offset="1" stop-color="${Pt.woodDark}"/>
  </radialGradient>
  <radialGradient id="ui-parchment" cx="45%" cy="40%" r="65%">
    <stop offset="0" stop-color="${Pt.parchment}"/>
    <stop offset="1" stop-color="${Pt.parchmentDark}"/>
  </radialGradient>
</defs>`,document.body.prepend(t)}const Ud=[["N",0],["E",90],["S",180],["W",270]],Nd=42;class ly{constructor(e){Y(this,"rose");Y(this,"letters",[]);Y(this,"lastDeg",NaN);cy();const n=[45,135,225,315].map(i=>`<polygon transform="rotate(${i})" points="0,-24 4,0 0,3 -4,0" fill="${Pt.parchmentDark}" stroke="${Pt.ink}" stroke-width="1.5" stroke-linejoin="round"/>`).join("");e.classList.add("ui-dial"),e.setAttribute("role","img"),e.setAttribute("aria-label","Compass"),e.innerHTML=`
<svg class="layer base" viewBox="-50 -50 100 100"><g filter="url(#ui-paint)">
  <circle r="47" fill="url(#ui-wood)" stroke="${Pt.ink}" stroke-width="3.5"/>
  <circle r="37" fill="url(#ui-parchment)" stroke="${Pt.ink}" stroke-width="2.5"/>
  <circle r="31" fill="none" stroke="${Pt.ink}" stroke-width="1" stroke-dasharray="2 3" opacity=".5"/>
</g></svg>
<div class="layer rot rose"><svg viewBox="-50 -50 100 100"><g filter="url(#ui-paint)">
  ${n}
  <polygon points="0,-33 7,0 0,5 -7,0" fill="${Pt.red}" stroke="${Pt.ink}" stroke-width="2" stroke-linejoin="round"/>
  <polygon points="0,33 7,0 0,-5 -7,0" fill="${Pt.bone}" stroke="${Pt.ink}" stroke-width="2" stroke-linejoin="round"/>
</g></svg></div>
<svg class="layer" viewBox="-50 -50 100 100"><g filter="url(#ui-paint)">
  <circle r="4" fill="${Pt.woodLight}" stroke="${Pt.ink}" stroke-width="2"/>
</g></svg>
${Ud.map(([i])=>`<span class="compass-letter${i==="N"?" north":""}">${i}</span>`).join("")}`,this.rose=e.querySelector(".rose"),this.letters=[...e.querySelectorAll(".compass-letter")]}update(e){const n=e*180/Math.PI;Math.abs(n-this.lastDeg)<.05||(this.lastDeg=n,this.rose.style.transform=`rotate(${n.toFixed(2)}deg)`,Ud.forEach(([,i],r)=>{const s=(i+n)*Math.PI/180,o=Math.sin(s)*Nd,a=-Math.cos(s)*Nd;this.letters[r].style.transform=`translate(-50%, -50%) translate(${o.toFixed(2)}cqw, ${a.toFixed(2)}cqw)`}))}}const Wo=480,kd=[{name:"Day",from:0,to:.5,color:"#d9a940"},{name:"Dusk",from:.5,to:.7,color:"#b0532f"},{name:"Night",from:.7,to:1,color:"#33456b"}],Bs=8,ql=[.28,.37,.76],fy=[.07,.085,.16],Uc=[[0,[.86,.74,.78]],[.06,[1,1,1]],[.46,[1,1,1]],[.53,[1,.8,.6]],[.64,[.86,.6,.55]],[.72,ql],[.94,ql],[1,[.86,.74,.78]]],uy=[[0,.25],[.06,0],[.6,0],[.72,.6],[.94,.6],[1,.25]],dy=[[0,.2],[.06,0],[.48,0],[.62,.25],[.72,.6],[.94,.6],[1,.2]];function Nc(t,e){for(let n=1;n<t.length;n++){const[i,r]=t[n];if(e<=i){const[s,o]=t[n-1],a=(e-s)/(i-s||1),c=a*a*(3-2*a);return typeof o=="number"?o+(r-o)*c:o.map((l,f)=>l+(r[f]-l)*c)}}return t[t.length-1][1]}class hy{constructor(e=.08){Y(this,"time");Y(this,"moonOverride",null);this.time=e*Wo}get moon(){return this.moonOverride!==null?this.moonOverride:(Math.floor(this.time/Wo-(this.fraction<.1?1:0))%Bs+Bs)%Bs}get moonLight(){return(1+Math.cos(this.moon/Bs*Math.PI*2))/2}get day(){return Math.floor(this.time/Wo)+1}get fraction(){return this.time/Wo%1}get phase(){const e=this.fraction;return kd.find(n=>e>=n.from&&e<n.to)??kd[0]}update(e){this.time+=e}apply(e,n,i,r){const s=this.fraction,o=this.moonLight,a=fy.map((d,v)=>d+(ql[v]-d)*o);Uc[5][1]=Uc[6][1]=a;const[c,l,f]=Nc(Uc,s);e.setRGB(c,l,f),n.value=Nc(uy,s),i.setRGB(.1*c,.08*l,.06*f+.02);const u=Nc(dy,s),_=Math.min(1,Math.max(0,(u-.25)/.35));r.value=Math.min(1,u+.3*(1-o)*_)}}`${Array.from({length:8},(t,e)=>`<path transform="rotate(${e*45})" d="M-3 -10 L0 -16 L3 -10 Z" fill="#e8b23a" stroke="${Pt.ink}" stroke-width="1.5" stroke-linejoin="round"/>`).join("")}${Pt.ink}`;function py(t,e){const n=(t/Bs+.5)%1,i=Math.cos(n*Math.PI*2),r=-1,s=[];for(let o=0;o<=24;o++){const a=-Math.PI/2+o/24*Math.PI;s.push(`${(r*e*Math.cos(a)).toFixed(2)} ${(e*Math.sin(a)).toFixed(2)}`)}for(let o=24;o>=0;o--){const a=-Math.PI/2+o/24*Math.PI;s.push(`${(r*i*e*Math.cos(a)).toFixed(2)} ${(e*Math.sin(a)).toFixed(2)}`)}return`M${s.join(" L")} Z`}`${py(0,11)}${Pt.ink}`;class my{constructor(e){Y(this,"down",new Set);Y(this,"pressed",new Set);Y(this,"wheel",0);Y(this,"mouseX",-1);Y(this,"mouseY",-1);Y(this,"pageX",-1);Y(this,"pageY",-1);Y(this,"clicked",!1);Y(this,"rightClicked",!1);addEventListener("keydown",n=>{this.down.has(n.code)||this.pressed.add(n.code),this.down.add(n.code)}),addEventListener("keyup",n=>this.down.delete(n.code)),addEventListener("blur",()=>this.down.clear()),e.addEventListener("wheel",n=>{this.wheel+=Math.sign(n.deltaY),n.preventDefault()},{passive:!1}),addEventListener("mousemove",n=>{this.pageX=n.clientX,this.pageY=n.clientY}),e.addEventListener("mousemove",n=>{this.mouseX=n.clientX,this.mouseY=n.clientY}),e.addEventListener("mouseleave",()=>this.mouseX=this.mouseY=-1),e.addEventListener("mousedown",n=>{n.button===0&&(this.clicked=!0),n.button===2&&(this.rightClicked=!0)}),e.addEventListener("contextmenu",n=>n.preventDefault())}isDown(e){return this.down.has(e)}wasPressed(e){return this.pressed.has(e)}endFrame(){this.pressed.clear(),this.wheel=0,this.clicked=!1,this.rightClicked=!1}}function Gf(t){let e=t>>>0;return()=>{e=e+1831565813>>>0;let n=e;return n=Math.imul(n^n>>>15,n|1),n^=n+Math.imul(n^n>>>7,n|61),((n^n>>>14)>>>0)/4294967296}}function ui(t,e,n){let i=t*374761393+e*668265263+n*2246822519|0;return i=Math.imul(i^i>>>13,1274126177),i^=i>>>16,(i>>>0)/4294967296}const Od=t=>t*t*(3-2*t);function _y(t,e,n){const i=Math.floor(t),r=Math.floor(e),s=Od(t-i),o=Od(e-r),a=ui(i,r,n),c=ui(i+1,r,n),l=ui(i,r+1,n),f=ui(i+1,r+1,n);return a+(c-a)*s+(l-a)*o+(a-c-l+f)*s*o}function kc(t,e,n,i=4){let r=0,s=1,o=0,a=1;for(let c=0;c<i;c++)r+=_y(t*a,e*a,n+c*101)*s,o+=s,s*=.5,a*=2;return r/o}function Ur(t,e,n,i,r,s,o=0){t.fillStyle=s,t.beginPath(),t.ellipse(e,n,i,r,o,0,Math.PI*2),t.fill()}function jr(t,e,n,i,r,s,o,a){t.save(),t.translate(e,n),t.rotate(s),t.fillStyle=o,t.beginPath(),t.moveTo(0,0),t.quadraticCurveTo(r,-i*.5,0,-i),t.quadraticCurveTo(-r,-i*.5,0,0),t.fill(),a&&(t.strokeStyle=a,t.lineWidth=1,t.beginPath(),t.moveTo(0,-i*.1),t.lineTo(0,-i*.8),t.stroke()),t.restore()}function Oc(t,e,n,i,r,s,o,a){const c=(e+i)/2+s,l=(n+r)/2;t.strokeStyle=a,t.lineWidth=o,t.lineCap="round",t.beginPath(),t.moveTo(e,n),t.quadraticCurveTo(c,l,i,r),t.stroke()}function Fd(t,e,n,i,r,s){const o=(t+n)/2+r,a=(e+i)/2,c=1-s;return[c*c*t+2*c*s*o+s*s*n,c*c*e+2*c*s*a+s*s*i]}function Bd(t,e,n,i=!1){const r=Gf(11),s=e/2,o=n-4;for(let c=0;c<14;c++){const l=-1.2+c/13*2.4;jr(t,s+l*12,o,28+r()*12,6,l*.6,c%2?"#7a7a3a":"#8c8a45")}const a=7;for(let c=0;c<2;c++)for(let l=0;l<a;l++){if(l%2!==c)continue;const f=l/(a-1),u=-.75+f*1.5+(r()-.5)*.15,_=(82+r()*22-Math.abs(u)*12)*(i?.32:1),d=s+(f-.5)*14,v=o-6,b=s+Math.sin(u)*_,h=o-Math.cos(u)*_,p=(r()-.5)*18,A=c===0?"#6b4a2e":"#8a6238";if(Oc(t,d,v,b,h,p,c===0?7:6.5,A),i){t.fillStyle="#c9a26a",t.beginPath(),t.ellipse(b,h,3.2,2.2,u,0,Math.PI*2),t.fill(),r(),r(),r(),r();continue}const[R,m]=Fd(d,v,b,h,p,.55+r()*.15),w=u+(r()<.5?-.6:.6),y=16+r()*12;Oc(t,R,m,R+Math.sin(w)*y,m-Math.cos(w)*y,0,4.5,A),Oc(t,...Fd(d,v,b,h,p,.82),b,h,0,4,"#b48a58"),r()<.6&&jr(t,b,h+5,15,6,u+.6,"#7d8a3e","#5d6a2c")}for(let c=0;c<9;c++){const l=-1+c/8*2;jr(t,s+l*10,o+2,20+r()*8,5.5,l*.7,c%2?"#9a9850":"#86843f")}}function zd(t,e,n,i=!1){const r=Gf(5),s=e/2,o=n-4,a=n*.95,c=e*.4,l=[["#284a22","#1f3b1b",1],["#3a6a2c","#2e5824",.82],["#4f8a38","#40762f",.6]];for(const[u,_,d]of l)for(let v=0;v<16;v++){const b=r()*Math.PI,h=.55+r()*.45,p=s-Math.cos(b)*c*h*d-(d<.7?8:0),A=o-16-Math.sin(b)*a*.6*h*d-(d<.7?14:0);Ur(t,p,A,20*d+7,17*d+6,u);for(let R=0;R<3;R++)jr(t,p+(r()-.5)*18,A+(r()-.5)*10,14,6,(r()-.5)*2.4,u,_)}for(let u=0;u<13;u++){const _=.15+u/12*(Math.PI-.3),d=s-Math.cos(_)*c*.95,v=o-16-Math.sin(_)*a*.58;jr(t,d,v,20,8,-Math.cos(_)*1.2+(r()-.5)*.5,u%3?"#3a6a2c":"#4f8a38","#24461f")}for(let u=0;u<7;u++)jr(t,s-26+r()*30,o-a*.42-r()*22,15,6,(r()-.5)*1.5,"#7fb056");if(i){for(const[u,_]of[[-30,-40],[18,-66],[4,-30]])Ur(t,s+u,o+_,3.6,3.6,"#6d8a3a"),Ur(t,s+u-.8,o+_-.8,2.4,2.4,"#94b052");return}const f=[[-34,-36],[-10,-58],[22,-40],[34,-70],[-28,-82],[2,-26],[8,-92]];for(const[u,_]of f)for(const[d,v]of[[0,0],[7,3],[2,8]]){const b=s+u+d,h=o+_+v;Ur(t,b,h,5.5,5.5,"#8e1f35"),Ur(t,b-.8,h-.8,4.2,4.2,"#c23552"),Ur(t,b-2,h-2.2,1.5,1.3,"#f3a0ae")}}const Wa=[{item:"garland",name:"Garland",verb:"Hang"},{item:"ornament",name:"Ornaments",verb:"Hang"},{item:"string_lights",name:"String lights",verb:"Hang"},{item:"star",name:"Star",verb:"Top with"}],Hd="christmas_tree",Fc=t=>t?`${Hd}_${t}`:Hd,Bc=t=>t?`pine_xmas_${t}`:"pine",Zp=Array.from({length:1<<Wa.length},(t,e)=>e),Sa=4,wa=8,gy=["plain","dots","stripes"],Jp={red:["#c3333b","#f2d04a"],green:["#2e8a46","#e8433d"],blue:["#2f6fd0","#f4f0e6"],gold:["#e0b020","#c3333b"],purple:["#8a3ad0","#f2d04a"],pink:["#e86fa8","#f4f0e6"],white:["#f2efe6","#c3333b"],black:["#2e2c34","#e0b020"]},Xa=Object.keys(Jp),Gd=(t,e)=>`wrap_${t}_${e}`,Vd=(t,e)=>`gift_${t}_${e}`,Vf=["plain","cross","slime","star"],vy=Xa,xy=t=>Jp[t],Kr=(t,e)=>`banner_${t}_${e}`,tt=40,ln=[{id:"twig",name:"Twig",icon:"item_twig",stack:tt},{id:"berries",name:"Berries",icon:"item_berries",stack:tt},{id:"stone",name:"Stone",icon:"item_stone",stack:tt},{id:"cut_grass",name:"Cut grass",icon:"item_cut_grass",stack:tt},{id:"reed",name:"Reed",icon:"item_reed",stack:tt},{id:"sharp_stone",name:"Knapped stone",icon:"item_sharp_stone",stack:tt},{id:"hammer",name:"Hammer",icon:"item_hammer",stack:1},{id:"stone_axe",name:"Stone axe",icon:"item_stone_axe",stack:1,tier:1},{id:"log",name:"Log",icon:"item_log",stack:tt},{id:"sapling",name:"Sapling",icon:"item_sapling",stack:tt},{id:"shovel",name:"Shovel",icon:"item_shovel",stack:1},{id:"hoe",name:"Hoe",icon:"item_hoe",stack:1},{id:"wheat_seeds",name:"Wheat seeds",icon:"item_wheat_seeds",stack:tt},{id:"wheat",name:"Wheat",icon:"item_wheat",stack:tt},{id:"bucket",name:"Bucket",icon:"item_bucket",stack:1},{id:"water_bucket",name:"Bucket of water",icon:"item_water_bucket",stack:1},{id:"grass_tuft",name:"Grass tuft",icon:"item_grass_tuft",stack:tt},{id:"flower_tuft",name:"Flower tuft",icon:"item_flower_tuft",stack:tt},{id:"pinecone",name:"Pinecone",icon:"item_pinecone",stack:tt},{id:"stone_pickaxe",name:"Stone pickaxe",icon:"item_stone_pickaxe",stack:1,tier:1},{id:"torch",name:"Torch",icon:"item_torch",stack:1,light:4.5},{id:"sturdy_axe",name:"Sturdy axe",icon:"item_sturdy_axe",stack:1,acts:"stone_axe",speed:.8},{id:"sturdy_axe_1",name:"Keen sturdy axe",icon:"item_sturdy_axe",stack:1,acts:"stone_axe",speed:.75},{id:"sturdy_axe_2",name:"Superb sturdy axe",icon:"item_sturdy_axe",stack:1,acts:"stone_axe",speed:.7},{id:"sturdy_axe_m",name:"Masterwork axe",icon:"item_sturdy_axe_m",stack:1,acts:"stone_axe",speed:.65,master:!0},{id:"sturdy_pickaxe",name:"Sturdy pickaxe",icon:"item_sturdy_pickaxe",stack:1,acts:"stone_pickaxe",speed:.8},{id:"sturdy_pickaxe_1",name:"Keen sturdy pickaxe",icon:"item_sturdy_pickaxe",stack:1,acts:"stone_pickaxe",speed:.75},{id:"sturdy_pickaxe_2",name:"Superb sturdy pickaxe",icon:"item_sturdy_pickaxe",stack:1,acts:"stone_pickaxe",speed:.7},{id:"sturdy_pickaxe_m",name:"Masterwork pickaxe",icon:"item_sturdy_pickaxe_m",stack:1,acts:"stone_pickaxe",speed:.65,master:!0},{id:"rope",name:"Rope",icon:"item_rope",stack:tt},{id:"plank",name:"Plank",icon:"item_plank",stack:tt},{id:"copper_ore",name:"Copper ore",icon:"item_copper_ore",stack:tt},{id:"copper_bar",name:"Copper bar",icon:"item_copper_bar",stack:tt},{id:"iron_ore",name:"Iron ore",icon:"item_iron_ore",stack:tt},{id:"iron_bar",name:"Iron bar",icon:"item_iron_bar",stack:tt},{id:"cloth",name:"Cloth",icon:"item_cloth",stack:tt},{id:"leather",name:"Leather",icon:"item_leather",stack:tt},{id:"stone_brick",name:"Stone brick",icon:"item_stone_brick",stack:tt},{id:"gold_ore",name:"Gold ore",icon:"item_gold_ore",stack:tt},{id:"leather_bag",name:"Leather bag",icon:"item_leather_bag",iconFull:"item_leather_bag_full",stack:1,bag:8},{id:"fiber_bag",name:"Fiber bag",icon:"item_fiber_bag",iconFull:"item_fiber_bag_full",stack:1,bag:2}];for(const[t,e,n,i]of[["copper","copper",2,.6],["iron","iron",3,.45]])for(const[r,s,o]of[["axe","axe","stone_axe"],["pickaxe","pickaxe","stone_pickaxe"]]){const c=[`${e[0].toUpperCase()+e.slice(1)} ${s}`,`Keen ${e} ${s}`,`Superb ${e} ${s}`,`Masterwork ${e} ${s}`];["","_1","_2","_m"].forEach((l,f)=>ln.push({id:`${t}_${r}${l}`,name:c[f],icon:f===3?`item_${t}_${r}_m`:`item_${t}_${r}`,stack:1,acts:o,tier:n,speed:i-.05*f,master:f===3||void 0}))}for(const[t,e]of[["workbench","Workbench"],["workbench_2","Workbench II"],["tool_maker","Tool maker"],["furnace","Furnace"],["chest","Chest"],["campfire","Campfire"],["fence","Wooden fence"],["fence_gate","Gate"],["stone_wall","Stone wall"],["lantern","Lantern"],["flower_bed","Flower bed"],["bench","Bench"],["pressure_plate","Pressure plate"],["palisade","Palisade"],["battlement_wall","Battlement wall"],["timber_wall","Timber wall"],["window","Window"],["tower","Tower"],["table","Table"],["stool","Stool"],["bookshelf","Bookshelf"],["crate","Crate"],["barrel","Barrel"],["straw_bed","Straw bed"],["canopy_bed","Canopy bed"],["fireplace","Fireplace"],["candelabra","Candelabra"],["wall_torch","Wall torch"],["anvil","Anvil"],["loom","Loom"],["tannery","Tannery"],["mason_table","Mason's table"],["armor_stand","Slime armour"],["well","Well"],["scarecrow","Scarecrow"],["market_stall","Market stall"],["statue","Statue"],["fountain","Fountain"]])ln.push({id:t,name:e,icon:t,stack:tt,places:t});ln.push({id:"wheelbarrow",name:"Wheelbarrow",icon:"wheelbarrow",stack:1,places:"wheelbarrow"});for(const t of Vf)for(const e of Xa)ln.push({id:Kr(t,e),name:"Banner",icon:Kr(t,e),stack:tt,places:Kr(t,e)});ln.push({id:"wood_floor",name:"Wooden floor",icon:"item_wood_floor",stack:tt,floor:1});ln.push({id:"cobble_path",name:"Cobblestone path",icon:"item_cobble_path",stack:tt,floor:2});ln.push({id:"thatch_roof",name:"Thatch roof",icon:"item_thatch_roof",stack:tt,roof:1});ln.push({id:"tile_roof",name:"Tiled roof",icon:"item_tile_roof",stack:tt,roof:2});for(const[t,e]of[["festive_table","Festive table"],["christmas_tree","Christmas tree"],["present","Present"],["candy_cane","Candy cane"]])ln.push({id:t,name:e,icon:t==="christmas_tree"?"christmas_tree":t,stack:tt,places:t});for(const t of Wa)ln.push({id:t.item,name:t.name,icon:"item_"+t.item,stack:tt});ln.push({id:"gift_box",name:"Gift box",icon:"gift_box",stack:tt,places:"gift_box"});for(const t of gy)for(const e of Xa)ln.push({id:Gd(t,e),name:"Wrapping paper",icon:"item_"+Gd(t,e),stack:tt}),ln.push({id:Vd(t,e),name:"Present",icon:Vd(t,e),stack:1});const Qp=Object.fromEntries(ln.map(t=>[t.id,t])),Bn=[{id:"campfire_big",name:"Campfire",sprite:"campfire",width:2.1,radius:.55,shadow:.7,spacing:1.6,light:8,lightCore:3.5,flame:1.45,burns:!0,fire:"campfire"},{id:"campfire",name:"Campfire",sprite:"campfire",width:2.1,radius:.55,shadow:.7,spacing:1.6,light:8,flame:1,burns:!0,fire:"campfire"},{id:"campfire_low",name:"Campfire",sprite:"campfire_low",width:2.1,radius:.55,shadow:.7,spacing:1.6,light:5,flame:.55,burns:!0,fire:"campfire"},{id:"campfire_out",name:"Burnt-out campfire",sprite:"campfire_out",width:2.1,radius:.55,shadow:.7,spacing:1.6,fire:"campfire"},{id:"tree",name:"Tree",sprite:"tree",width:2.6,radius:.35,shadow:1,spacing:1.8},{id:"pine",name:"Pine",sprite:"pine",width:2.2,radius:.3,shadow:.9,spacing:1.7},{id:"boulder",name:"Boulder",sprite:"boulder",width:1.6,radius:.6,shadow:.8,spacing:1.8},{id:"stones",name:"Stones",sprite:"stones",width:.8,radius:0,shadow:.35},{id:"twig_bush",name:"Twig bush",sprite:"twig_bush",width:1.5,radius:.25,shadow:.5,spacing:1.3},{id:"berry_bush",name:"Berry bush",sprite:"berry_bush",width:1.5,radius:.3,shadow:.55,spacing:1.3},{id:"twig_bush_empty",name:"Picked twig bush",sprite:"twig_bush_empty",width:1.5,radius:.25,shadow:.45,spacing:1.3},{id:"berry_bush_empty",name:"Picked berry bush",sprite:"berry_bush_empty",width:1.5,radius:.3,shadow:.55,spacing:1.3},{id:"stones_bare",name:"Pebbles",sprite:"stones_bare",width:.6,radius:0,shadow:.15},{id:"grass",name:"Grass",sprite:"grass",width:.9,radius:0,shadow:.3,cover:!0},{id:"grass_cut",name:"Cut grass",sprite:"grass_cut",width:.9,radius:0,shadow:.15,cover:!0},{id:"flowers",name:"Flowers",sprite:"flowers",width:.7,radius:0,shadow:0,cover:!0},{id:"reeds",name:"Reeds",sprite:"reeds",width:.9,radius:0,shadow:.25},{id:"reeds_cut",name:"Cut reeds",sprite:"reeds_cut",width:.9,radius:0,shadow:.15},{id:"tree_young",name:"Young tree",sprite:"tree",width:1.5,radius:.2,shadow:.55,spacing:1.8},{id:"pine_young",name:"Young pine",sprite:"pine",width:1.3,radius:.18,shadow:.5,spacing:1.7},{id:"sapling_planted",name:"Sapling",sprite:"sapling_planted",width:.7,radius:0,shadow:.2,spacing:1.8},{id:"pinecone_planted",name:"Pine sprout",sprite:"pinecone_planted",width:.6,radius:0,shadow:.2,spacing:1.7},{id:"log_fallen",name:"Fallen tree",sprite:"log_fallen",width:2.4,radius:.4,shadow:.9,spacing:1.8},{id:"stump",name:"Stump",sprite:"stump",width:.9,radius:.3,shadow:.45,spacing:1.3},{id:"workbench",name:"Workbench",sprite:"workbench",width:1.7,radius:.5,shadow:.8,spacing:1.5,station:!0},{id:"workbench_2",name:"Workbench II",sprite:"workbench_2",width:1.9,radius:.55,shadow:.9,spacing:1.6,station:!0},{id:"tool_maker",name:"Tool maker",sprite:"tool_maker",width:1.8,radius:.55,shadow:.85,spacing:1.6,station:!0},{id:"chest",name:"Chest",sprite:"chest",width:1.3,radius:.45,shadow:.6,spacing:1.2,chest:15},{id:"crag",name:"Crag",sprite:"crag",width:2.6,radius:.85,shadow:1.2,spacing:2.6},{id:"crag_empty",name:"Crag",sprite:"crag_empty",width:2.6,radius:.85,shadow:1.2,spacing:2.6},{id:"crag_falling",name:"Crag",sprite:"crag_empty",width:2.6,radius:.85,shadow:1.2,spacing:2.6},{id:"boulder_chipped",name:"Chipped boulder",sprite:"boulder",width:1.05,radius:.4,shadow:.55,spacing:1.8},{id:"vein_copper_mined",name:"Mined copper vein",sprite:"vein_copper_mined",width:1.6,radius:.6,shadow:.8,spacing:1.8},{id:"vein_iron_mined",name:"Mined iron vein",sprite:"vein_iron_mined",width:1.7,radius:.6,shadow:.85,spacing:1.8},{id:"furnace",name:"Furnace",sprite:"furnace",width:1.7,radius:.55,shadow:.8,spacing:1.6,station:!0,light:4},{id:"vein_copper",name:"Copper vein",sprite:"vein_copper",width:1.6,radius:.6,shadow:.8,spacing:1.8},{id:"vein_iron",name:"Iron vein",sprite:"vein_iron",width:1.7,radius:.6,shadow:.85,spacing:1.8},{id:"mine_entrance",name:"Cave",sprite:"mine_entrance",width:3.8,radius:1.25,shadow:1.6,spacing:3.2,portal:"enter"},{id:"mine_exit",name:"Way out",sprite:"mine_exit",width:1.1,radius:.3,shadow:.3,portal:"out"},{id:"mine_up",name:"Ladder",sprite:"mine_up",width:.8,radius:.25,shadow:.3,portal:"up"},{id:"mine_hole",name:"Hole",sprite:"mine_hole",width:1.5,radius:.35,shadow:0,portal:"down"},{id:"boulder_hole",name:"Boulder",sprite:"boulder",width:1.6,radius:.6,shadow:.8,spacing:1.8},{id:"mine_wall",name:"Rock wall",sprite:"mine_wall",width:1.45,radius:.5,shadow:0,inert:!0},{id:"wall_mined",name:"Rock wall",sprite:"mine_wall",width:1.45,radius:.5,shadow:0,inert:!0},{id:"wall_copper",name:"Copper vein",sprite:"wall_copper",width:1.45,radius:.5,shadow:0},{id:"wall_iron",name:"Iron vein",sprite:"wall_iron",width:1.45,radius:.5,shadow:0},{id:"wall_gold",name:"Gold vein",sprite:"wall_gold",width:1.45,radius:.5,shadow:0},{id:"fence",name:"Wooden fence",sprite:"fence",width:1.15,radius:.35,shadow:.2,structure:"fence"},{id:"fence_gate",name:"Gate",sprite:"fence_gate",width:1.2,radius:.4,shadow:.2,structure:"gate"},{id:"fence_gate_open",name:"Gate",sprite:"fence_gate_open",width:1.2,radius:0,shadow:.2,structure:"gate"},{id:"stone_wall",name:"Stone wall",sprite:"stone_wall",width:1.25,radius:.48,shadow:.45,structure:"wall"},{id:"lantern",name:"Lantern",sprite:"lantern",width:.75,radius:.2,shadow:.25,light:5},{id:"flower_bed",name:"Flower bed",sprite:"flower_bed",width:1.3,radius:.4,shadow:.3,structure:"planter"},{id:"pressure_plate",name:"Pressure plate",sprite:"pressure_plate",width:.8,radius:0,shadow:.1,structure:"plate"},{id:"bench",name:"Bench",sprite:"bench",width:1.4,radius:.4,shadow:.3,structure:"bench"},{id:"palisade",name:"Palisade",sprite:"palisade",width:1.2,radius:.42,shadow:.4,structure:"palisade"},{id:"battlement_wall",name:"Battlement wall",sprite:"battlement_wall",width:1.25,radius:.48,shadow:.5,structure:"battlement"},{id:"timber_wall",name:"Timber wall",sprite:"timber_wall",width:1.25,radius:.48,shadow:.5,structure:"timber"},{id:"tower",name:"Tower",sprite:"tower",width:1.3,radius:.55,shadow:.7,structure:"tower"},{id:"window",name:"Window",sprite:"window",width:1.25,radius:.48,shadow:.5,structure:"window"},{id:"anvil",name:"Anvil",sprite:"anvil",width:1.3,radius:.45,shadow:.6,spacing:1.4,station:!0},{id:"loom",name:"Loom",sprite:"loom",width:1.6,radius:.5,shadow:.7,spacing:1.4,station:!0},{id:"tannery",name:"Tannery",sprite:"tannery",width:1.7,radius:.5,shadow:.7,spacing:1.4,station:!0},{id:"mason_table",name:"Mason's table",sprite:"mason_table",width:1.6,radius:.5,shadow:.7,spacing:1.4,station:!0},{id:"armor_stand",name:"Slime armour",sprite:"armor_stand",width:1.25,radius:.32,shadow:.4},{id:"farmland",name:"Tilled soil",sprite:"farmland",width:1.05,radius:0,shadow:0},{id:"farmland_wet",name:"Watered soil",sprite:"farmland_wet",width:1.05,radius:0,shadow:0},{id:"wheat_1",name:"Wheat sprouts",sprite:"wheat_1",width:1.05,radius:0,shadow:.05},{id:"wheat_1_wet",name:"Wheat sprouts",sprite:"wheat_1_wet",width:1.05,radius:0,shadow:.05},{id:"wheat_2",name:"Young wheat",sprite:"wheat_2",width:1.05,radius:0,shadow:.1},{id:"wheat_2_wet",name:"Young wheat",sprite:"wheat_2_wet",width:1.05,radius:0,shadow:.1},{id:"wheat_ripe",name:"Ripe wheat",sprite:"wheat_ripe",width:1.1,radius:0,shadow:.15},{id:"wheat_stubble",name:"Stubble",sprite:"wheat_stubble",width:1.05,radius:0,shadow:0},{id:"well",name:"Well",sprite:"well",width:1.7,radius:.55,shadow:.7,spacing:1.4},{id:"scarecrow",name:"Scarecrow",sprite:"scarecrow",width:1.2,radius:.2,shadow:.3},{id:"wheelbarrow",name:"Wheelbarrow",sprite:"wheelbarrow",width:1.2,radius:.35,shadow:.3,chest:8},{id:"market_stall",name:"Market stall",sprite:"market_stall",width:1.6,radius:.45,shadow:.5,structure:"stall",chest:8},{id:"statue",name:"Statue",sprite:"statue",width:1.3,radius:.45,shadow:.6},{id:"fountain",name:"Fountain",sprite:"fountain",width:2,radius:.7,shadow:.6,spacing:1.4},{id:"table",name:"Table",sprite:"table",width:1.2,radius:.42,shadow:.3,structure:"table"},{id:"stool",name:"Stool",sprite:"stool",width:.6,radius:.2,shadow:.2,structure:"stool"},{id:"bookshelf",name:"Bookshelf",sprite:"bookshelf",width:1.1,radius:.4,shadow:.4,structure:"bookshelf"},{id:"crate",name:"Crate",sprite:"crate",width:.9,radius:.36,shadow:.3,structure:"crate",chest:8},{id:"straw_bed",name:"Straw bed",sprite:"straw_bed",width:1.1,radius:.36,shadow:.2,structure:"bed",bed:!0},{id:"canopy_bed",name:"Canopy bed",sprite:"canopy_bed",width:1.3,radius:.42,shadow:.4,structure:"canopy_bed",bed:!0},{id:"barrel",name:"Barrel",sprite:"barrel",width:.8,radius:.32,shadow:.35,chest:8},{id:"candelabra",name:"Candelabra",sprite:"candelabra",width:.6,radius:.18,shadow:.15,light:4.5,glow:"candelabra_glow"},{id:"wall_torch",name:"Wall torch",sprite:"wall_torch",width:.5,radius:0,shadow:0,light:5.5,wallMount:!0,glow:"wall_torch_glow"},{id:"fireplace_big",name:"Fireplace",sprite:"fireplace",width:1.7,radius:.5,shadow:.6,light:8,lightCore:3,flame:.75,burns:!0,fire:"fireplace"},{id:"fireplace",name:"Fireplace",sprite:"fireplace",width:1.7,radius:.5,shadow:.6,light:7,flame:.6,burns:!0,fire:"fireplace"},{id:"fireplace_low",name:"Fireplace",sprite:"fireplace",width:1.7,radius:.5,shadow:.6,light:4.5,flame:.35,burns:!0,fire:"fireplace"},{id:"fireplace_out",name:"Cold fireplace",sprite:"fireplace_out",width:1.7,radius:.5,shadow:.6,fire:"fireplace"},{id:"window_open",name:"Window",sprite:"window",width:1.25,radius:.48,shadow:.5,structure:"window"},{id:"vein_gold",name:"Gold vein",sprite:"vein_gold",width:1.7,radius:.6,shadow:.85,spacing:1.8},{id:"vein_crystal",name:"Crystal vein",sprite:"vein_crystal",width:1.6,radius:.6,shadow:.8,spacing:1.8}];for(const t of Vf)for(const e of Xa)Bn.push({id:Kr(t,e),name:"Banner",sprite:Kr(t,e),width:1.1,radius:.15,shadow:.2});Bn.push({id:"festive_table",name:"Festive table",sprite:"festive_table",width:2.1,radius:.55,shadow:.8,spacing:1.6,station:!0});for(const t of Zp)Bn.push({id:Fc(t),name:"Christmas tree",sprite:Fc(t),width:1.9,radius:.4,shadow:.8,spacing:1.4,light:t&wa?4.5:t&Sa?3.5:void 0,holds:Wa.filter((e,n)=>t&1<<n).map(e=>e.item),glow:t&(wa|Sa)?`${Fc(t)}_glow`:void 0,decor:{kind:"tree",mask:t}});const by=Bn.find(t=>t.id==="pine");for(const t of Zp.slice(1))Bn.push({...by,id:Bc(t),sprite:Bc(t),light:t&wa?4.5:t&Sa?3.5:void 0,holds:Wa.filter((e,n)=>t&1<<n).map(e=>e.item),glow:t&(wa|Sa)?`${Bc(t)}_glow`:void 0,decor:{kind:"pine",mask:t}});Bn.push({id:"gift_box",name:"Gift box",sprite:"gift_box",width:.85,radius:.28,shadow:.3,chest:5});Bn.push({id:"present",name:"Present",sprite:"present",width:.75,radius:.25,shadow:.3});Bn.push({id:"candy_cane",name:"Candy cane",sprite:"candy_cane",width:.5,radius:.12,shadow:.2});for(const t of Object.values(Qp))Bn.push({id:My(t.id),name:t.name,sprite:t.icon,width:.55,radius:0,shadow:.22,drop:t.id});for(const t of Object.values(Qp))t.bag&&t.iconFull&&Bn.push({id:yy(t.id),name:t.name,sprite:t.iconFull,width:.75,radius:0,shadow:.3,bagFull:t.id});function yy(t){return`full_${t}`}function My(t){return`drop_${t}`}const Yl=Object.fromEntries(Bn.map(t=>[t.id,t]));var It=(t=>(t[t.Water=0]="Water",t[t.Sand=1]="Sand",t[t.Grass=2]="Grass",t[t.Forest=3]="Forest",t[t.Rocky=4]="Rocky",t[t.MineFloor=5]="MineFloor",t[t.MineRock=6]="MineRock",t))(It||{}),mn=(t=>(t[t.None=0]="None",t[t.Wood=1]="Wood",t[t.Cobble=2]="Cobble",t))(mn||{});function Sy(t,e,n,i){const r=n-(t+.5),s=i-(e+.5);return Math.abs(r)>Math.abs(s)?r>0?1:3:s>=0?0:2}class wy{constructor(e,n){Y(this,"ground");Y(this,"objects");Y(this,"floor");Y(this,"roof");Y(this,"mineFloor");this.size=e,this.seed=n,this.ground=new Uint8Array(e*e),this.objects=new Array(e*e).fill(null),this.floor=new Uint8Array(e*e),this.roof=new Uint8Array(e*e)}inBounds(e,n){return e>=0&&n>=0&&e<this.size&&n<this.size}groundAt(e,n){return this.inBounds(e,n)?this.ground[n*this.size+e]:0}walkable(e,n){if(!this.inBounds(e,n))return!1;const i=this.ground[n*this.size+e];return i!==0&&i!==6}objectAt(e,n){return this.inBounds(e,n)?this.objects[n*this.size+e]:null}place(e,n,i,r=Math.random){const s=Yl[e];if(!s)throw new Error(`unknown object: ${e}`);const o=s.radius>0?.2:.35,a={def:s,tx:n,tz:i,x:n+.5+(r()-.5)*o,z:i+.5+(r()-.5)*o,scale:.88+r()*.24,flip:r()<.5};return this.objects[i*this.size+n]=a,a}replace(e,n){const i=e.tz*this.size+e.tx;if(this.objects[i]!==e)return null;if(n===null)return this.objects[i]=null,null;const r=Yl[n];if(!r)throw new Error(`unknown object: ${n}`);const s={...e,def:r};return this.objects[i]=s,s}crowded(e,n,i,r){if(i<=0)return null;const s=2,o=Math.floor(e),a=Math.floor(n);for(let c=-s;c<=s;c++)for(let l=-s;l<=s;l++){const f=this.objectAt(o+l,a+c);if(!f||f===r||!f.def.spacing)continue;const u=Math.max(i,f.def.spacing);if((f.x-e)**2+(f.z-n)**2<u*u)return f}return null}nearestTile(e,n,i,r){const s=Math.floor(e),o=Math.floor(n);let a=null,c=1/0;for(let l=-i;l<=i;l++)for(let f=-i;f<=i;f++){const u=s+f,_=o+l,d=(u+.5-e)**2+(_+.5-n)**2;d<c&&r(u,_)&&(c=d,a=[u,_])}return a}get spawn(){return{x:this.size/2+.5,z:this.size/2+.5}}}function Ey(t,e){const n=new wy(t,e),i=Gf(e),r=t/2;for(let s=0;s<t;s++)for(let o=0;o<t;o++){const a=o-r,c=s-r,l=Math.hypot(a,c)/r,f=kc(o/28,s/28,e)-Math.max(0,l-.72)*2.2,u=kc(o/22,s/22,e+77),_=kc(o/18,s/18,e+155)+l*.35;let d;f<.3?d=0:f<.34?d=1:_>.78&&l>.18?d=4:u>.55&&l>.1?d=3:d=2,l<.05&&(d=2),n.ground[s*t+o]=d}for(let s=0;s<t;s++)for(let o=0;o<t;o++){const a=n.ground[s*t+o],c=Math.hypot(o-r,s-r)/r;if(c<.03)continue;const l=ui(o,s,e+999);let f=null;switch(a){case 2:l<.02?f="tree":l<.04?f="twig_bush":l<.05?f="berry_bush":l<.06?f="stones":l<.11?f="grass":l<.14&&(f="flowers");break;case 3:l<.16?f="tree":l<.26?f="pine":l<.3?f="twig_bush":l<.32?f="berry_bush":l<.36&&(f="grass");break;case 4:l<.008?f="crag":l<.07?f="boulder":l<.1?f="stones":l<.125&&(f=Ty(c));break;case 1:l<.05?f="reeds":l<.07&&(f="stones");break}if(!f)continue;const u=Yl[f].spacing??0;u>0&&n.crowded(o+.5,s+.5,u)||n.place(f,o,s,i)}return Ay(n),n}function Ty(t){return t<.4?"vein_copper":t<.6?"vein_iron":t<.75?"vein_gold":"vein_crystal"}function Ay(t,e){const n=t.size/2;let i=null,r=1/0;for(let s=2;s<t.size-2;s++)for(let o=2;o<t.size-2;o++){let a;if(t.groundAt(o,s)!==4||(a=Math.hypot(o-n,s-n),a<18)||a>=r)continue;let c=!0;for(let l=-2;l<=3&&c;l++)for(let f=-2;f<=2;f++){const u=t.objectAt(o+f,s+l);(!t.walkable(o+f,s+l)||u&&(u.def.drop||u.def.station||u.def.chest||u.def.burns||u.kit||u.contents))&&(c=!1)}c&&([i,r]=[[o,s],a])}return i?Ry(t,"mine_entrance",i[0],i[1]):null}function Ry(t,e,n,i){for(let r=-2;r<=3;r++)for(let s=-2;s<=2;s++)t.inBounds(n+s,i+r)&&(t.objects[(i+r)*t.size+n+s]=null);return t.place(e,n,i,()=>.5)}const Hn=128;function jl(t,e,n=Hn){const i=n/Hn;if(t.save(),t.scale(i,i),t.beginPath(),t.rect(0,0,Hn,Hn),t.clip(),e===mn.Wood){const r=["#a4784a","#9a6f43","#ab7f50"];for(let s=0;s<3;s++){const o=s*43;t.fillStyle=r[s],t.fillRect(0,o,Hn,43),t.fillStyle="rgba(255,230,180,0.12)",t.fillRect(0,o+3,Hn,6),t.strokeStyle="rgba(70,45,25,0.35)",t.lineWidth=1.5;for(const c of[14,26,34])t.beginPath(),t.moveTo(0,o+c),t.bezierCurveTo(40,o+c-3,80,o+c+3,Hn,o+c),t.stroke();t.fillStyle="#4a3220",t.fillRect(0,o,Hn,3);const a=[40,96,12][s];t.fillRect(a,o,3,43),t.fillStyle="#3a281a";for(const c of[a-7,a+9])t.beginPath(),t.arc(c,o+12,2.2,0,Math.PI*2),t.arc(c,o+32,2.2,0,Math.PI*2),t.fill()}}else{t.fillStyle="#6b6459",t.fillRect(0,0,Hn,Hn);const r=[[20,18,22,16,"#9a9385"],[62,16,20,15,"#a39c8e"],[104,20,22,17,"#938c7f"],[0,54,18,16,"#9d9688"],[41,52,21,16,"#958e81"],[84,56,20,15,"#a19a8c"],[128,54,18,16,"#9d9688"],[22,92,21,17,"#a09a8c"],[64,94,20,16,"#968f82"],[106,90,21,17,"#9c9587"],[20,128,22,16,"#9a9385"],[62,128,20,15,"#a39c8e"],[104,128,22,17,"#938c7f"],[20,0,22,16,"#9a9385"],[62,0,20,15,"#a39c8e"],[104,0,22,17,"#938c7f"]];for(const[s,o,a,c,l]of r)t.fillStyle="#4f4941",t.beginPath(),t.ellipse(s,o+2,a,c,0,0,Math.PI*2),t.fill(),t.fillStyle=l,t.beginPath(),t.ellipse(s,o,a-2,c-2,0,0,Math.PI*2),t.fill(),t.fillStyle="rgba(255,250,235,0.18)",t.beginPath(),t.ellipse(s-a*.25,o-c*.3,a*.45,c*.35,0,0,Math.PI*2),t.fill()}t.restore()}const Or="#2b2118",aa=5,zs={axe:"#c4473a",pickaxe:"#3f7fc4"};function ve(t,e,n,i,r,s){t.fillStyle=s,t.beginPath(),t.ellipse(e,n,i,r,0,0,Math.PI*2),t.fill()}function ce(t,e,n){t.fillStyle=n,t.beginPath(),t.moveTo(e[0],e[1]);for(let i=2;i<e.length;i+=2)t.lineTo(e[i],e[i+1]);t.closePath(),t.fill()}function oe(t,e,n,i){t.strokeStyle=n,t.lineWidth=i,t.lineCap="round",t.lineJoin="round",t.beginPath(),t.moveTo(e[0],e[1]);for(let r=2;r<e.length;r+=2)t.lineTo(e[r],e[r+1]);t.stroke()}function dt(t,e,n,i,r,s,o,a){const c=e-i/2,l=e+i/2,f=n-r;ce(t,[c,n,c+i*.06,n-r*.55,c+i*.3,f,l-i*.25,f+r*.05,l,n-r*.45,l-i*.04,n],s),ce(t,[c+i*.3,f,l-i*.25,f+r*.05,e+i*.05,n-r*.5,c+i*.18,n-r*.55],o),ce(t,[l-i*.25,f+r*.05,l,n-r*.45,l-i*.04,n,e+i*.1,n,e+i*.05,n-r*.5],a)}function qs(t,e,n,i){for(const[r,s]of e)ce(t,[r,s-9,r+7,s,r,s+8,r-7,s],n),ce(t,[r,s-9,r+7,s,r,s-1],i)}const As={peak:[92,52],foot:[112,228]};function Wd(t,e,n,i){const r=e/2,s=n-2,o=[r-80,s,r-70,s-50,r-52,s-92,r-40,s-120,r-22,s-158,r-8,s-172,r+12,s-170,r+26,s-148,r+40,s-118,r+56,s-84,r+70,s-44,r+82,s];ce(t,o,"#7d766b"),ce(t,[r-80,s,r-70,s-50,r-52,s-92,r-40,s-120,r-22,s-158,r-8,s-172,r-2,s-120,r-18,s-70,r-30,s],"#9b9488"),ce(t,[r+12,s-170,r+26,s-148,r+40,s-118,r+56,s-84,r+70,s-44,r+82,s,r+30,s,r+22,s-60,r+10,s-120],"#5f594f"),oe(t,[r-30,s-100,r-18,s-86,r-22,s-64],"#5b554d",3),oe(t,[r+18,s-140,r+30,s-112],"#4b463f",3),oe(t,[r-50,s-40,r-36,s-30],"#5b554d",3);for(const a of[-72,-58,64,76])ce(t,[r+a-5,s,r+a,s-14,r+a+5,s],"#7d8f3e");if(dt(t,As.peak[0],As.peak[1],54,36,"#9a9386","#b8b1a4","#787166"),i){const[a,c]=As.foot,l=68,f=46;t.save(),t.translate(a,c),t.scale(1.1,1.12),t.translate(-a,-c),dt(t,a,c,l,f,"#2a2420","#2a2420","#2a2420"),t.restore(),dt(t,a,c,l,f,"#9a9386","#b8b1a4","#787166")}else dt(t,As.foot[0]-14,s,14,9,"#857e72","#a19a8d","#68625a"),dt(t,As.foot[0]+12,s,10,7,"#857e72","#a19a8d","#68625a")}function Xd(t,e){t.save(),t.filter="sepia(1) saturate(1.6) hue-rotate(-12deg) brightness(0.72)",e(),t.restore()}function Rs(t,e,n,i,r){const s=(o,a)=>{t.fillStyle=a,t.beginPath(),t.moveTo(e-i*o,n),t.bezierCurveTo(e-i*o*1.1,n-r*o*.5,e-i*o*.2,n-r*o*.6,e,n-r*o),t.bezierCurveTo(e+i*o*.3,n-r*o*.55,e+i*o*1.1,n-r*o*.45,e+i*o,n),t.quadraticCurveTo(e,n+r*.12*o,e-i*o,n),t.fill()};s(1,"#e8662a"),s(.68,"#f6b73c"),s(.36,"#fff1b8")}function zc(t,e,n,i){const r=e/2,s=n-18;ve(t,r,s,52,16,i?"#4a3a30":"#6b6560");for(const[l,f]of[[-40,-6],[-20,-13],[4,-15],[28,-12],[46,-4]])dt(t,r+l,s+f,24,16,"#8d867a","#aea79a","#6e685f");const o=i?"#7f5a38":"#3b302a",a=i?"#c79a62":"#5a4a40";oe(t,[r-34,s+2,r+22,s-18],o,12),oe(t,[r+34,s+2,r-22,s-18],o,12),ve(t,r-34,s+2,6,6,a),ve(t,r+34,s+2,6,6,a);const c=i?"#f08a2e":"#d9772f";for(const[l,f]of[[-10,-4],[6,-8],[14,0],[-2,2]])ve(t,r+l,s+f,i?5:3.5,i?3.5:2.5,c);if(i)for(const[l,f]of[[-6,-2],[8,-4]])ve(t,r+l,s+f,2.5,1.5,"#ffe08a");for(const[l,f]of[[-50,6],[-26,12],[0,14],[26,12],[50,6]])dt(t,r+l,s+f,26,17,"#8d867a","#aea79a","#6e685f")}function Cy(t,e,n){const i=e/2,r=n-2;ce(t,[i-125,r,i-116,r-50,i-96,r-104,i-70,r-150,i-44,r-172,i-18,r-160,i+4,r-182,i+30,r-206,i+58,r-196,i+84,r-150,i+104,r-100,i+120,r-46,i+128,r],"#7a7368"),ce(t,[i-125,r,i-116,r-50,i-96,r-104,i-70,r-150,i-44,r-172,i-40,r-120,i-62,r-60,i-74,r],"#9b9488"),ce(t,[i+4,r-182,i+30,r-206,i+22,r-150,i+4,r-120],"#948d81"),ce(t,[i+58,r-196,i+84,r-150,i+104,r-100,i+120,r-46,i+128,r,i+70,r,i+64,r-80,i+50,r-150],"#5c564c"),oe(t,[i-84,r-120,i-66,r-96,i-72,r-70],"#5b554d",3),oe(t,[i+70,r-160,i+84,r-126],"#4b463f",3),oe(t,[i+12,r-160,i+26,r-140],"#5b554d",3),t.fillStyle="#16110e",t.beginPath(),t.moveTo(i-46,r),t.lineTo(i-46,r-58),t.quadraticCurveTo(i-44,r-104,i,r-106),t.quadraticCurveTo(i+44,r-104,i+46,r-58),t.lineTo(i+46,r),t.closePath(),t.fill(),ve(t,i,r-4,34,8,"#2a211b");const s="#8a6440",o="#b48756";ce(t,[i-50,r,i-50,r-80,i-40,r-82,i-40,r],s),ce(t,[i+40,r,i+40,r-82,i+50,r-80,i+50,r],s),oe(t,[i-47,r-4,i-47,r-76],o,2),oe(t,[i+43,r-4,i+43,r-76],o,2),ce(t,[i-58,r-78,i+58,r-82,i+58,r-92,i-58,r-88],s),oe(t,[i-54,r-86,i+54,r-89],o,2),dt(t,i-70,r,30,18,"#8d867a","#a8a194","#6e685f"),dt(t,i+72,r,24,15,"#857e72","#a19a8d","#68625a");for(const a of[-112,-96,96,114])ce(t,[i+a-5,r,i+a,r-14,i+a+5,r],"#7d8f3e")}function em(t,e,n){const i=n-2;ce(t,[4,i,8,i-n*.5,22,i-n*.82,46,n*.04,78,2,100,n*.14,114,i-n*.55,e-2,i],"#4b453e"),ce(t,[8,i-n*.5,22,i-n*.82,46,n*.04,54,i-n*.45,40,i-20,14,i-10],"#625b52"),ce(t,[78,2,100,n*.14,114,i-n*.55,e-2,i,86,i,80,i-n*.5],"#383430"),oe(t,[44,n*.3,54,n*.46,48,n*.6],"#3a352f",3),oe(t,[88,n*.22,96,n*.4],"#2e2a26",3),dt(t,e*.26,i,e*.44,n*.3,"#5a534a","#726a5f","#423d36"),dt(t,e*.74,i,e*.42,n*.26,"#544d45","#6c645a","#3e3933")}function Hc(t,e){return(n,i,r)=>{em(n,i,r),qs(n,[[i*.36,r*.36],[i*.58,r*.22],[i*.64,r*.5],[i*.3,r*.6],[i*.5,r*.72]],t,e)}}const Gi="#9a6f43",Zr="#c49562",Fi="#6e4b2c";function $d(t,e,n){const i=n-4;for(const r of[i-46,i-22])ce(t,[4,r,e-4,r-2,e-4,r+9,4,r+11],Gi),oe(t,[8,r+3,e-8,r+1],Zr,2);for(const r of[14,e-14])ce(t,[r-7,i,r-7,18,r,8,r+7,18,r+7,i],Fi),oe(t,[r-3,i-2,r-3,18],Gi,3)}function qd(t,e,n,i){const r=n-4;for(const s of[8,e-8])ce(t,[s-7,r,s-7,10,s,2,s+7,10,s+7,r],Fi),oe(t,[s-3,r-2,s-3,12],Gi,3);if(i)ce(t,[16,r-6,30,r-2,30,24,16,20],Gi),oe(t,[20,r-8,20,24],Zr,2);else{ce(t,[16,r-6,e-16,r-6,e-16,22,16,22],Gi);for(let s=30;s<e-18;s+=16)oe(t,[s,r-8,s,24],Fi,2);oe(t,[18,26,e-18,r-10],Fi,5),oe(t,[18,30,e-18,30],Zr,2),ve(t,e-24,n*.55,3,3,"#3a2a1c")}}function Py(t,e,n){const i=n-2,r=[[i,[0,34,70,104]],[i-26,[-14,20,54,90]],[i-52,[0,34,70,104]]];for(const[s,o]of r)for(const a of o){const c=Math.max(2,a+2),l=Math.min(e-2,a+34);l-c<8||dt(t,(c+l)/2,s,l-c,28,"#8d867a","#a8a194","#6e685f")}ce(t,[0,i-78,e,i-80,e-2,i-68,2,i-66],"#9c9588"),oe(t,[4,i-76,e-4,i-78],"#bdb6a8",3)}function De(t,e){ls[t]||(ls[t]=e)}const ls={tree:{w:160,h:220,draw(t,e,n){ce(t,[e/2-14,n,e/2-9,n-90,e/2+9,n-90,e/2+15,n],"#6b4a2e"),oe(t,[e/2+3,n-8,e/2+4,n-80],"#7f5a38",4),ve(t,e/2,n-125,62,52,"#3f6b2f"),ve(t,e/2-34,n-105,38,32,"#3a632b"),ve(t,e/2+36,n-108,38,32,"#365c28"),ve(t,e/2-8,n-158,44,38,"#4d7d36"),ve(t,e/2-22,n-150,20,14,"#6a9a47"),ve(t,e/2+18,n-128,14,10,"#5f8f40")}},pine:{w:130,h:230,draw(t,e,n){ce(t,[e/2-10,n,e/2-7,n-50,e/2+7,n-50,e/2+10,n],"#5e3f26");const i=[[n-40,58,60,"#2c5232"],[n-85,48,55,"#33603a"],[n-125,38,50,"#3a6c41"],[n-160,26,45,"#447a4a"]];for(const[r,s,o,a]of i)ce(t,[e/2-s,r,e/2,r-o,e/2+s,r],a)}},boulder:{w:150,h:110,draw(t,e,n){dt(t,e/2,n-2,e-14,n-14,"#8a8378","#a49d91","#6c665d"),oe(t,[e*.45,n*.35,e*.52,n*.55,e*.48,n*.7],"#5b554d",3)}},crag:{w:170,h:230,draw:(t,e,n)=>Wd(t,e,n,!0)},crag_empty:{w:170,h:230,draw:(t,e,n)=>Wd(t,e,n,!1)},crag_stone:{w:60,h:42,draw(t,e,n){dt(t,e/2,n-2,e-6,n-6,"#9a9386","#b8b1a4","#787166")}},stones:{w:80,h:44,draw(t,e,n){dt(t,e*.32,n-2,34,22,"#8d867a","#a8a194","#6e685f"),dt(t,e*.68,n-2,28,17,"#857e72","#a19a8d","#68625a"),dt(t,e*.52,n-10,18,12,"#958e82","#aea79a","#746e64")}},twig_bush:{w:160,h:125,draw:Bd},twig_bush_empty:{w:160,h:125,draw:(t,e,n)=>Bd(t,e,n,!0)},berry_bush:{w:150,h:140,draw:zd},berry_bush_empty:{w:150,h:140,draw:(t,e,n)=>zd(t,e,n,!0)},stones_bare:{w:60,h:24,draw(t,e,n){dt(t,e*.35,n-2,14,9,"#8d867a","#a8a194","#6e685f"),dt(t,e*.66,n-2,10,7,"#857e72","#a19a8d","#68625a")}},grass_cut:{w:90,h:70,draw(t,e,n){for(const[i,r]of[[-16,"#7f8f3c"],[-7,"#8c9c45"],[1,"#97a64c"],[9,"#8a9a43"],[16,"#7c8c3a"]])ce(t,[e/2+i-4,n-2,e/2+i*1.2,n-16,e/2+i+4,n-2],r)}},reeds_cut:{w:90,h:100,draw(t,e,n){for(const i of[-12,-4,4,12])oe(t,[e/2+i,n-2,e/2+i*1.15,n-20],"#8a8a4a",4)}},sapling_planted:{w:70,h:70,draw(t,e,n){ve(t,e/2,n-4,16,5,"#6b4a2e"),oe(t,[e/2,n-4,e/2+2,n-44],"#7f5a38",4),ve(t,e/2-12,n-34,11,7,"#4d7d36"),ve(t,e/2+13,n-42,11,7,"#3f6b2f"),ve(t,e/2+2,n-52,10,9,"#5f8f40")}},pinecone_planted:{w:60,h:60,draw(t,e,n){ve(t,e/2,n-4,14,5,"#6b4a2e"),oe(t,[e/2,n-4,e/2,n-20],"#5e3f26",3),ce(t,[e/2-14,n-14,e/2,n-40,e/2+14,n-14],"#33603a"),ce(t,[e/2-10,n-26,e/2,n-50,e/2+10,n-26],"#447a4a")}},log_fallen:{w:220,h:80,draw(t,e,n){ve(t,e-50,n-30,42,26,"#3a632b"),ve(t,e-30,n-40,26,20,"#4d7d36"),ve(t,e-64,n-44,22,16,"#365c28"),ce(t,[22,n-34,e-70,n-40,e-70,n-12,22,n-8],"#6b4a2e"),oe(t,[30,n-26,e-80,n-30],"#7f5a38",4),oe(t,[40,n-16,e-90,n-20],"#5a3d25",3),ve(t,22,n-21,10,14,"#c9a26a"),ve(t,22,n-21,5,7,"#a07a48")}},stump:{w:90,h:64,draw(t,e,n){ce(t,[e/2-28,n-2,e/2-22,n-38,e/2+22,n-38,e/2+28,n-2],"#6b4a2e"),oe(t,[e/2-34,n-2,e/2-24,n-10],"#5e3f26",6),oe(t,[e/2+34,n-2,e/2+24,n-10],"#5e3f26",6),ve(t,e/2,n-38,22,8,"#c9a26a"),t.strokeStyle="#a07a48",t.lineWidth=2,t.beginPath(),t.ellipse(e/2,n-38,12,4,0,0,Math.PI*2),t.stroke()}},workbench:{w:170,h:120,draw(t,e,n){for(const i of[22,e-34])ce(t,[i,n-2,i+4,n-62,i+16,n-62,i+12,n-2],"#5e3f26");oe(t,[30,n-26,e-26,n-26],"#6b4a2e",6),ce(t,[8,n-60,e-8,n-60,e-12,n-78,12,n-78],"#8a6340"),ce(t,[8,n-60,e-8,n-60,e-8,n-52,8,n-52],"#6b4a2e"),oe(t,[20,n-70,e-60,n-70],"#a07a50",3),dt(t,e-46,n-78,40,26,"#8d867a","#a8a194","#6e685f"),oe(t,[36,n-82,70,n-96],"#6b4a2e",5),ce(t,[64,n-104,82,n-96,76,n-86,58,n-94],"#7f5a38"),ce(t,[88,n-80,122,n-84,120,n-90,92,n-88],"#b7b2a8"),oe(t,[92,n-80,120,n-83],"#7a756c",2)}},workbench_2:{w:190,h:140,draw(t,e,n){for(const i of[20,e-36])ce(t,[i,n-2,i+4,n-70,i+18,n-70,i+14,n-2],"#6b4a2e"),oe(t,[i+1,n-40,i+17,n-46],"#c9a865",4),oe(t,[i+1,n-34,i+17,n-40],"#c9a865",4);ce(t,[24,n-18,e-24,n-18,e-24,n-12,24,n-12],"#7f5a38"),ce(t,[6,n-68,e-6,n-68,e-10,n-88,10,n-88],"#b08455"),ce(t,[6,n-68,e-6,n-68,e-6,n-58,6,n-58],"#7f5a38");for(const i of[e/3,2*e/3])oe(t,[i,n-88,i-2,n-68],"#7f5a38",2);ce(t,[30,n-88,36,n-132,44,n-132,40,n-88],"#6b4a2e"),ce(t,[e-40,n-88,e-44,n-132,e-36,n-132,e-30,n-88],"#6b4a2e"),oe(t,[34,n-124,e-38,n-124],"#6b4a2e",6),oe(t,[70,n-124,66,n-98],"#8a6238",4),ce(t,[56,n-104,76,n-102,72,n-94,58,n-96],"#8d867a"),oe(t,[110,n-124,112,n-100],"#8a6238",4),ce(t,[100,n-100,112,n-108,124,n-100,112,n-104],"#8d867a"),dt(t,52,n-88,34,22,"#8d867a","#a8a194","#6e685f"),t.strokeStyle="#a9874c",t.lineWidth=6,t.beginPath(),t.ellipse(e-64,n-94,16,8,0,0,Math.PI*2),t.stroke()}},tool_maker:{w:180,h:140,draw(t,e,n){ce(t,[24,n-4,30,n-48,82,n-48,88,n-4],"#6b4a2e"),ve(t,56,n-48,28,8,"#c9a26a"),ce(t,[28,n-54,86,n-54,92,n-72,74,n-80,34,n-78,22,n-68],"#8d867a"),ce(t,[74,n-80,92,n-72,86,n-66],"#aea79a"),ce(t,[40,n-82,52,n-92,66,n-92,74,n-86,60,n-88,48,n-86],"#6e685f"),ce(t,[112,n-4,118,n-60,124,n-60,120,n-4],"#6b4a2e"),ce(t,[e-18,n-4,e-24,n-60,e-30,n-60,e-26,n-4],"#6b4a2e"),ve(t,(e+94)/2+2,n-70,26,26,"#a8a194"),ve(t,(e+94)/2+2,n-70,9,9,"#6e685f"),oe(t,[(e+94)/2+2,n-70,(e+94)/2+30,n-92],"#6b4a2e",4),ce(t,[86,n-4,90,n-30,112,n-30,108,n-4],"#7f5a38"),ve(t,101,n-30,11,4,"#5f9ad0")}},ui_science:{w:64,h:64,draw(t){t.fillStyle="#8a6340",t.beginPath();for(let e=0;e<16;e++){const n=e/16*Math.PI*2,i=e%2?15:20;t.lineTo(44+Math.cos(n)*i,22+Math.sin(n)*i)}t.closePath(),t.fill(),ve(t,44,22,6,6,"#5e3f26"),ce(t,[22,8,32,8,32,26,46,54,8,54,22,26],"#d9e8ef"),ce(t,[16,40,38,40,46,54,8,54],"#5ec27a"),ve(t,22,46,3,3,"#9be3ae"),ve(t,30,34,2.5,2.5,"#9be3ae"),oe(t,[20,8,34,8],"#6b4a2e",4)}},item_sharp_stone:{w:64,h:64,draw(t){ce(t,[10,50,28,10,54,40,40,56],"#8d867a"),ce(t,[28,10,54,40,34,36],"#aea79a"),ce(t,[10,50,28,10,34,36,40,56],"#7a7368"),oe(t,[28,12,52,40],"#d8d2c4",2)}},item_stone_pickaxe:{w:64,h:64,draw(t){oe(t,[18,60,40,14],"#6b4a2e",7),oe(t,[20,56,38,18],"#8a6238",3),ce(t,[8,22,22,10,40,6,58,12,60,18,42,14,26,18,12,28],"#8d867a"),ce(t,[40,6,58,12,60,18,46,12],"#aea79a"),oe(t,[32,16,42,20],zs.pickaxe,5),oe(t,[30,22,40,26],zs.pickaxe,4)}},item_rope:{w:64,h:64,draw(t){for(const[e,n,i]of[[22,17,"#8a6a3a"],[15,11,"#a9874c"],[8,6,"#8a6a3a"]])t.strokeStyle=i,t.lineWidth=7,t.beginPath(),t.ellipse(32,34,e,n,0,0,Math.PI*2),t.stroke();for(let e=0;e<10;e++){const n=e/10*Math.PI*2;oe(t,[32+Math.cos(n)*19,34+Math.sin(n)*14,32+Math.cos(n+.25)*25,34+Math.sin(n+.25)*19],"#c9a865",2)}oe(t,[50,44,60,58],"#8a6a3a",6)}},item_plank:{w:64,h:64,draw(t){ce(t,[6,40,46,16,58,24,18,48],"#b08455"),ce(t,[6,40,18,48,18,54,6,46],"#7f5a38"),ce(t,[18,48,58,24,58,30,18,54],"#8f6740"),oe(t,[14,40,46,21],"#c99b66",2),oe(t,[20,42,50,25],"#9a7047",2)}},item_sturdy_axe:{w:64,h:64,draw:t=>Mn(t,"axe",!1)},item_sturdy_axe_m:{w:64,h:64,draw:t=>Mn(t,"axe",!0)},item_sturdy_pickaxe:{w:64,h:64,draw:t=>Mn(t,"pickaxe",!1)},item_sturdy_pickaxe_m:{w:64,h:64,draw:t=>Mn(t,"pickaxe",!0)},item_torch:{w:64,h:64,draw(t){oe(t,[18,60,38,22],"#6b4a2e",7),oe(t,[20,56,36,25],"#8a6238",3),ce(t,[32,30,44,22,42,14,30,20],"#b8a05a"),Rs(t,40,18,13,22)}},fire_flame:{w:120,h:78,draw(t,e,n){const i=n-6;Rs(t,e/2-28,i,18,36),Rs(t,e/2+28,i,18,40),Rs(t,e/2-10,i,22,52),Rs(t,e/2+12,i,22,60)}},ember:{w:14,h:14,draw(t,e,n){ve(t,e/2,n/2,5,5,"#ffb347"),ve(t,e/2,n/2,2.5,2.5,"#fff1b8")}},campfire:{w:150,h:80,draw:(t,e,n)=>zc(t,e,n,1)},campfire_low:{w:150,h:80,draw:(t,e,n)=>zc(t,e,n,.5)},campfire_out:{w:150,h:80,draw:(t,e,n)=>zc(t,e,n,0)},item_hammer:{w:64,h:64,draw(t){oe(t,[14,58,40,20],"#6b4a2e",7),oe(t,[16,54,38,22],"#8a6238",3),ce(t,[24,14,46,2,60,22,38,36],"#8d867a"),ce(t,[46,2,60,22,54,24,42,8],"#6e685f"),ce(t,[24,14,46,2,42,8,28,18],"#aea79a"),oe(t,[34,18,46,28],"#b48a58",5),oe(t,[30,24,42,33],"#b48a58",4)}},item_shovel:{w:64,h:64,draw(t){oe(t,[44,8,26,40],"#6b4a2e",7),oe(t,[42,11,28,36],"#8a6238",3),oe(t,[37,4,52,12],"#6b4a2e",6),ce(t,[20,34,34,42,26,60,8,54],"#8d867a"),ce(t,[20,34,34,42,30,46,18,39],"#aea79a"),oe(t,[22,36,32,42],"#b48a58",5)}},item_grass_tuft:{w:64,h:64,draw(t){oe(t,[24,52,20,60],"#8a6238",2),oe(t,[34,54,36,62],"#8a6238",2),oe(t,[42,52,48,59],"#8a6238",2),ve(t,32,48,20,9,"#6b4a2e"),ve(t,30,46,14,5,"#7f5a38");for(const[e,n,i,r]of[[-10,-20,12,"#7f8f3c"],[-4,-8,4,"#8c9c45"],[1,3,2,"#97a64c"],[5,13,8,"#8a9a43"],[10,22,16,"#7c8c3a"]])ce(t,[32+e-4,46,32+n,i,32+e+4,46],r)}},item_flower_tuft:{w:64,h:64,draw(t){oe(t,[24,52,20,60],"#8a6238",2),oe(t,[40,53,44,61],"#8a6238",2),ve(t,32,48,20,9,"#6b4a2e"),ve(t,30,46,14,5,"#7f5a38");for(const[e,n,i]of[[-12,22,"#e9d36b"],[2,12,"#d9735c"],[14,24,"#e8e3d6"]])oe(t,[32+e,46,32+e,n],"#5b7a33",3),ve(t,32+e,n,7,7,i),ve(t,32+e,n,2.5,2.5,"#6b4a2e")}},item_stone_axe:{w:64,h:64,draw(t){oe(t,[16,58,42,12],"#6b4a2e",7),oe(t,[18,54,40,16],"#8a6238",3),ce(t,[30,8,52,4,58,26,40,30],"#8d867a"),ce(t,[52,4,58,26,50,22],"#aea79a"),oe(t,[34,22,46,16],zs.axe,5),oe(t,[36,28,48,22],zs.axe,4)}},item_log:{w:64,h:64,draw(t){ce(t,[8,26,46,14,54,40,16,52],"#6b4a2e"),oe(t,[14,34,48,24],"#7f5a38",3),ve(t,50,27,9,13,"#c9a26a"),ve(t,50,27,4,6,"#a07a48")}},item_sapling:{w:64,h:64,draw(t){oe(t,[32,60,32,24],"#7f5a38",4),oe(t,[32,60,24,56],"#6b4a2e",3),oe(t,[32,60,40,57],"#6b4a2e",3),ve(t,21,28,11,7,"#4d7d36"),ve(t,43,22,11,7,"#3f6b2f"),ve(t,32,13,10,9,"#5f8f40")}},item_twine:{w:64,h:64,draw(t){t.strokeStyle="#a99a4e",t.lineWidth=6,t.beginPath(),t.ellipse(32,34,20,16,0,0,Math.PI*2),t.stroke(),t.strokeStyle="#c4b366",t.lineWidth=3,t.beginPath(),t.ellipse(32,34,13,10,0,0,Math.PI*2),t.stroke(),oe(t,[44,46,56,58],"#a99a4e",5)}},item_leather_bag:{w:64,h:64,draw:(t,e,n)=>Xd(t,()=>ls.item_fiber_bag.draw(t,e,n))},item_leather_bag_full:{w:64,h:64,draw:(t,e,n)=>Xd(t,()=>ls.item_fiber_bag_full.draw(t,e,n))},chest:{w:130,h:110,draw(t,e,n){const r=e-10,s=n-4,o=44;ce(t,[10,o,r,o,r-2,s,12,s],"#9b6b3f");for(const a of[o+18,o+38])oe(t,[12,a,r-2,a],"#7f5532",3);t.fillStyle="#b07a48",t.beginPath(),t.moveTo(8,o+4),t.bezierCurveTo(10,6,r,6,r+2,o+4),t.closePath(),t.fill(),oe(t,[14,o-10,r-4,o-10],"#c9935e",3),ce(t,[8,o,r+2,o,r+2,o+7,8,o+7],"#7f5532");for(const a of[28,r-24])ce(t,[a,o-26,a+7,o-27,a+7,s,a,s],"#5d6878"),ve(t,a+3.5,o+20,2,2,"#a9b6c6"),ve(t,a+3.5,o+44,2,2,"#a9b6c6");ce(t,[e/2-9,o-4,e/2+9,o-4,e/2+9,o+16,e/2-9,o+16],"#d8b237"),ve(t,e/2,o+6,3,3.5,"#3b302a")}},item_fiber_bag:{w:64,h:64,draw(t){t.strokeStyle="#7d7034",t.lineWidth=5,t.beginPath(),t.moveTo(14,40),t.bezierCurveTo(10,22,30,18,34,34),t.stroke(),ce(t,[8,40,56,38,58,54,50,58,14,58,6,52],"#a99a4e");for(let e=44;e<57;e+=6)oe(t,[10,e,54,e-1],"#8a7d3c",2);for(let e=16;e<52;e+=9)oe(t,[e,40,e-1,57],"#c4b366",2);ce(t,[8,40,56,38,50,46,14,47],"#8a7d3c")}},item_fiber_bag_full:{w:64,h:64,draw(t){t.strokeStyle="#7d7034",t.lineWidth=5,t.beginPath(),t.arc(32,22,15,Math.PI,Math.PI*2),t.stroke(),oe(t,[24,26,18,8],"#6b4a2e",5),ve(t,40,20,7,7,"#c23552"),ve(t,31,19,6,5,"#8a8f96"),ve(t,32,44,25,18,"#a99a4e");for(const e of[38,45,52])oe(t,[10,e,54,e],"#8a7d3c",2);for(let e=16;e<50;e+=8)oe(t,[e,28,e+(e-32)*.15,60],"#c4b366",2);ce(t,[12,24,52,24,48,32,16,32],"#8a7d3c")}},item_pinecone:{w:64,h:64,draw(t){ve(t,32,36,16,22,"#6b4a2e");for(const[e,n]of[[22,10],[30,14],[38,15],[46,12]])for(let i=-n;i<=n;i+=8)ve(t,32+i,e,4.5,3.5,"#8a6238");oe(t,[32,14,32,6],"#5e3f26",3)}},item_twig:{w:64,h:64,draw(t){oe(t,[10,54,34,30,54,10],"#6b4a2e",7),oe(t,[30,34,22,14],"#6b4a2e",5),oe(t,[44,20,54,10],"#b48a58",5),oe(t,[12,52,32,32],"#8a6238",3)}},item_berries:{w:64,h:64,draw(t){oe(t,[32,8,30,20],"#5b7a33",3);for(const[e,n]of[[22,34],[40,32],[30,48],[44,48],[18,50]])ve(t,e,n,10,10,"#8e1f35"),ve(t,e-1.5,n-1.5,7.5,7.5,"#c23552"),ve(t,e-4,n-4,2.6,2.2,"#f3a0ae")}},item_stone:{w:64,h:64,draw(t){dt(t,32,54,50,36,"#8d867a","#a8a194","#6e685f")}},item_cut_grass:{w:64,h:64,draw(t){for(const[e,n,i]of[[26,12,"#7f8f3c"],[30,26,"#97a64c"],[34,40,"#8c9c45"],[38,54,"#7c8c3a"]])ce(t,[e-4,58,n,6,e+4,58],i);oe(t,[22,40,42,40],"#b48a58",5)}},item_reed:{w:64,h:64,draw(t){for(const[e,n]of[[26,16],[32,32],[38,48]])oe(t,[e,60,n,14],"#8a8a4a",5),ve(t,n,14,5,11,"#6b4a2e");oe(t,[22,44,42,44],"#b48a58",5)}},grass:{w:90,h:70,draw(t,e,n){for(const[i,r,s,o]of[[-14,-30,10,"#7f8f3c"],[-6,-12,2,"#8c9c45"],[0,4,0,"#97a64c"],[6,20,8,"#8a9a43"],[12,34,18,"#7c8c3a"]])ce(t,[e/2+i-5,n-2,e/2+r,s+6,e/2+i+5,n-2],o)}},flowers:{w:70,h:50,draw(t,e,n){for(const[i,r,s]of[[-18,26,"#e9d36b"],[2,16,"#d9735c"],[20,28,"#e8e3d6"]])oe(t,[e/2+i,n-2,e/2+i,r],"#5b7a33",3),ve(t,e/2+i,r,7,7,s),ve(t,e/2+i,r,2.5,2.5,"#6b4a2e")}},reeds:{w:90,h:100,draw(t,e,n){for(const[i,r,s]of[[-12,-22,14],[-4,-6,4],[4,10,10],[12,26,22]])oe(t,[e/2+i,n-2,e/2+r,s+10],"#8a8a4a",4),ve(t,e/2+r,s+18,4,10,"#6b4a2e")}},vein_copper_mined:{w:150,h:110,draw:Nr("#6e685f","#8d867a")},vein_iron_mined:{w:160,h:115,draw:Nr("#6e685f","#8d867a")},item_copper_ore:{w:64,h:64,draw(t){dt(t,32,54,46,34,"#7d776d","#968f84","#615c54"),qs(t,[[24,36],[38,30],[40,44]],"#c47a3f","#e7a066")}},item_iron_ore:{w:64,h:64,draw(t){dt(t,32,54,46,34,"#7d776d","#968f84","#615c54"),qs(t,[[24,36],[38,30],[40,44]],"#8f5a4a","#c08a74")}},item_gold_ore:{w:64,h:64,draw(t){dt(t,32,54,46,34,"#7d776d","#968f84","#615c54"),qs(t,[[24,36],[38,30],[40,44]],"#d8b237","#fbe27a")}},item_iron_bar:{w:64,h:64,draw(t){ce(t,[10,40,22,26,56,26,54,40],"#c3cad2"),ce(t,[10,40,54,40,52,52,12,52],"#8a929c"),ce(t,[54,40,56,26,58,38,52,52],"#5b626b"),oe(t,[24,31,46,31],"#e4e9ee",3)}},item_iron_axe:{w:64,h:64,draw:t=>Mn(t,"axe",!1,"#5d6672","#aab3bd","#d3dae2")},item_iron_axe_m:{w:64,h:64,draw:t=>Mn(t,"axe",!0,"#5d6672","#aab3bd","#d3dae2")},item_iron_pickaxe:{w:64,h:64,draw:t=>Mn(t,"pickaxe",!1,"#5d6672","#aab3bd","#d3dae2")},item_iron_pickaxe_m:{w:64,h:64,draw:t=>Mn(t,"pickaxe",!0,"#5d6672","#aab3bd","#d3dae2")},item_copper_bar:{w:64,h:64,draw(t){ce(t,[10,40,22,26,56,26,54,40],"#e7a066"),ce(t,[10,40,54,40,52,52,12,52],"#c47a3f"),ce(t,[54,40,56,26,58,38,52,52],"#9b5a2c"),oe(t,[24,31,46,31],"#f6c896",3)}},item_copper_axe:{w:64,h:64,draw:t=>Mn(t,"axe",!1,"#c47a3f","#f0b47a","#f6c896")},item_copper_axe_m:{w:64,h:64,draw:t=>Mn(t,"axe",!0,"#c47a3f","#f0b47a","#f6c896")},item_copper_pickaxe:{w:64,h:64,draw:t=>Mn(t,"pickaxe",!1,"#c47a3f","#f0b47a","#f6c896")},item_copper_pickaxe_m:{w:64,h:64,draw:t=>Mn(t,"pickaxe",!0,"#c47a3f","#f0b47a","#f6c896")},furnace:{w:150,h:150,draw(t,e,n){const i=e/2,r=n-4;for(const[s,o]of[[-46,0],[-16,2],[16,2],[46,0]])dt(t,i+s,r+o,34,22,"#8d867a","#aea79a","#6e685f");ce(t,[i+14,30,i+34,30,i+36,70,i+12,70],"#9e6a48"),ce(t,[i+10,24,i+38,24,i+38,32,i+10,32],"#7f5236"),t.fillStyle="#b97c55",t.beginPath(),t.moveTo(i-58,r-16),t.bezierCurveTo(i-60,r-90,i+60,r-90,i+58,r-16),t.closePath(),t.fill(),ve(t,i-22,r-64,16,9,"#d39a70"),t.fillStyle="#3b241a",t.beginPath(),t.moveTo(i-22,r-18),t.quadraticCurveTo(i,r-62,i+22,r-18),t.closePath(),t.fill(),t.fillStyle="#f08a2e",t.beginPath(),t.moveTo(i-16,r-18),t.quadraticCurveTo(i,r-48,i+16,r-18),t.closePath(),t.fill(),ve(t,i,r-22,9,5,"#ffe08a")}},mine_entrance:{w:270,h:215,draw:Cy},mine_wall:{w:120,h:170,draw:em},wall_copper:{w:120,h:170,draw:Hc("#c47a3f","#e7a066")},wall_iron:{w:120,h:170,draw:Hc("#8f5a4a","#c08a74")},wall_gold:{w:120,h:170,draw:Hc("#d8b237","#fbe27a")},mine_hole:{w:130,h:70,draw(t,e,n){ve(t,e/2,n-22,58,20,"#5a534a"),ve(t,e/2,n-22,46,14,"#0f0b09");for(const[i,r,s]of[[-52,-14,18],[-30,-2,16],[0,2,18],[32,-2,15],[54,-14,17]])dt(t,e/2+i,n-22+r+10,s*1.3,s*.8,"#6e675d","#8a8378","#514b43");oe(t,[e/2-12,n-26,e/2-8,6],"#8a6440",5),oe(t,[e/2+12,n-26,e/2+16,6],"#8a6440",5);for(const i of[12,24,36])oe(t,[e/2-10,i,e/2+14,i],"#b48756",4)}},mine_up:{w:70,h:170,draw(t,e,n){ve(t,e/2,n-6,30,8,"#3a342e"),oe(t,[e/2-16,n-6,e/2-12,4],"#8a6440",6),oe(t,[e/2+16,n-6,e/2+20,4],"#8a6440",6);for(let i=n-22;i>10;i-=22)oe(t,[e/2-14,i,e/2+18,i],"#b48756",5)}},mine_exit:{w:110,h:180,draw(t,e,n){ve(t,e/2,n-10,50,13,"#d9c98f"),ve(t,e/2,n-10,34,8,"#efe3b0"),oe(t,[e/2-16,n-8,e/2-12,4],"#8a6440",6),oe(t,[e/2+16,n-8,e/2+20,4],"#8a6440",6);for(let i=n-24;i>10;i-=22)oe(t,[e/2-14,i,e/2+18,i],"#b48756",5)}},fence:{w:110,h:84,draw:$d},fence_gate:{w:116,h:96,draw:(t,e,n)=>qd(t,e,n,!1)},fence_gate_open:{w:116,h:96,draw:(t,e,n)=>qd(t,e,n,!0)},stone_wall:{w:120,h:112,draw:Py},lantern:{w:60,h:160,draw(t,e,n){const i=e/2;ce(t,[i-5,n-4,i-5,50,i+5,50,i+5,n-4],Fi),ve(t,i,n-6,14,5,"#6e685f"),oe(t,[i,50,i,40],"#3a3530",3),ce(t,[i-16,18,i+16,18,i+14,50,i-14,50],"#3a3530"),ce(t,[i-12,22,i+12,22,i+10,46,i-10,46],"#ffd77a"),ve(t,i,38,5,8,"#fff2c0"),ce(t,[i-20,18,i,4,i+20,18],"#4a443d"),oe(t,[i,22,i,46],"#3a3530",2)}},flower_bed:{w:130,h:90,draw(t,e,n){const i=n-4,r=[[22,30,"#e05a6a"],[40,18,"#f2c14b"],[58,28,"#d07ad8"],[76,16,"#e05a6a"],[94,26,"#f2f2f2"],[110,22,"#f2c14b"],[32,40,"#f2f2f2"],[86,38,"#d07ad8"]];for(const[s,o]of r)oe(t,[s,i-24,s+2,o+6],"#5d8a3a",3);for(const[s,o]of[[30,44],[66,40],[100,46]])ce(t,[s-10,i-22,s,o,s+10,i-22],"#6f9a44");for(const[s,o,a]of r){for(let c=0;c<5;c++)ve(t,s+Math.cos(c*1.26)*5,o+Math.sin(c*1.26)*5,4,4,a);ve(t,s,o,3,3,"#f7e08a")}ce(t,[4,i-26,e-4,i-26,e-8,i,8,i],Gi),ce(t,[4,i-26,e-4,i-26,e-4,i-20,4,i-20],Zr),oe(t,[10,i-10,e-10,i-10],Fi,2)}},pressure_plate:{w:80,h:40,draw(t,e,n){ce(t,[6,n-4,e-6,n-4,e-14,n-22,14,n-22],"#a39c8f"),ce(t,[6,n-4,e-6,n-4,e-6,n-1,6,n-1],"#6e685f"),oe(t,[22,n-13,e-22,n-13],"#8a8378",2)}},flower_bed_flowers:{w:130,h:90,draw(t,e,n){const i=n-4,r=[[22,34,"#e05a6a"],[40,22,"#f2c14b"],[58,32,"#d07ad8"],[76,20,"#e05a6a"],[94,30,"#f2f2f2"],[110,26,"#f2c14b"],[32,46,"#f2f2f2"],[86,44,"#d07ad8"]];for(const[s,o]of r)oe(t,[s,i-6,s+2,o+6],"#5d8a3a",3);for(const[s,o]of[[30,50],[66,46],[100,52]])ce(t,[s-10,i-6,s,o,s+10,i-6],"#6f9a44");for(const[s,o,a]of r){for(let c=0;c<5;c++)ve(t,s+Math.cos(c*1.26)*5,o+Math.sin(c*1.26)*5,4,4,a);ve(t,s,o,3,3,"#f7e08a")}}},bench:{w:140,h:80,draw(t,e,n){const i=n-4;for(const r of[22,e-22])ce(t,[r-6,i,r-6,i-34,r+6,i-34,r+6,i],Fi);for(const r of[16,e-16])ce(t,[r-4,i-34,r-4,6,r+4,6,r+4,i-34],Fi);ce(t,[6,10,e-6,10,e-6,26,6,26],Gi),oe(t,[10,14,e-10,14],Zr,2),ce(t,[2,i-40,e-2,i-40,e-6,i-28,6,i-28],Gi),oe(t,[8,i-37,e-8,i-37],Zr,3)}},item_wood_floor:{w:64,h:64,draw:t=>{t.translate(6,6),jl(t,mn.Wood,52)}},item_cobble_path:{w:64,h:64,draw:t=>{t.translate(6,6),jl(t,mn.Cobble,52)}},ui_build:{w:64,h:64,draw(t){$d(t,54,44),t.save(),t.translate(18,14),oe(t,[10,44,32,10],"#8a6340",6),ce(t,[22,2,42,12,38,20,18,10],"#7d776d"),t.restore()}},vein_copper:{w:150,h:110,draw:Nr("#c47a3f","#e7a066")},vein_iron:{w:160,h:115,draw:Nr("#8f5a4a","#c08a74")},vein_gold:{w:160,h:115,draw:Nr("#d8b237","#fbe27a")},vein_crystal:{w:150,h:120,draw:Nr("#4fb8c9","#b6f1f7")},player:{w:120,h:112,draw:(t,e,n)=>ca(t,e,n,!1)},player_eat:{w:120,h:112,draw:(t,e,n)=>ca(t,e,n,!0)},player_strain:{w:120,h:112,draw:(t,e,n)=>ca(t,e,n,!1,!0)}};function Mn(t,e,n,i="#9a948a",r="#b9b3a8",s="#c9c4ba"){ce(t,[14,58,19,61,45,14,40,11],"#c79a62"),oe(t,[18,57,42,14],"#e2bb83",2);const o=n?"#e8c44a":r;e==="axe"?(ce(t,[30,10,50,2,60,20,56,32,40,30],i),ce(t,[50,2,60,20,56,32,54,18],o),oe(t,[44,8,50,24],s,2)):(ce(t,[6,20,20,9,40,5,60,10,62,17,42,13,24,17,10,27],i),oe(t,[42,7,60,11],o,3),oe(t,[8,22,20,12],o,3));for(const a of[0,1,2])oe(t,[31+a*2,24-a*4,41+a*2,28-a*4],zs[e],4);if(n){const l=[];for(let f=0;f<10;f++){const u=f%2?4.5:10,_=-Math.PI/2+f*Math.PI/5;l.push(13+Math.cos(_)*u,12+Math.sin(_)*u)}ce(t,l,"#f2cf4a")}}function ca(t,e,n,i,r=!1){const s=e/2,o=n-6,a=()=>{const l=u=>s+u,f=u=>o-u;t.beginPath(),t.moveTo(l(-34),f(0)),t.bezierCurveTo(l(-58),f(2),l(-60),f(40),l(-46),f(64)),t.bezierCurveTo(l(-34),f(88),l(-16),f(98),l(0),f(98)),t.bezierCurveTo(l(16),f(98),l(34),f(88),l(46),f(64)),t.bezierCurveTo(l(60),f(40),l(58),f(2),l(34),f(0)),t.bezierCurveTo(l(20),f(-6),l(-20),f(-6),l(-34),f(0)),t.closePath()};t.fillStyle="#4b95ec",a(),t.fill(),t.save(),a(),t.clip(),t.fillStyle="#2f6fcc",t.beginPath(),t.rect(0,0,e,n),t.ellipse(s-12,o-58,58,56,0,0,Math.PI*2,!0),t.fill("evenodd"),t.restore(),t.fillStyle="#bfe0ff",t.beginPath(),t.ellipse(s-26,o-72,12,7,-.7,0,Math.PI*2),t.fill(),ve(t,s-10,o-86,4,4,"#bfe0ff");const c=l=>{ve(t,s-33,l,8,4.5,"#f39ab8"),ve(t,s+33,l,8,4.5,"#f39ab8")};if(r){t.strokeStyle=Or,t.lineWidth=5,t.lineCap="round",t.lineJoin="round";for(const l of[-1,1]){const f=s+l*18;t.beginPath(),t.moveTo(f-l*9,o-56),t.lineTo(f+l*6,o-49),t.lineTo(f-l*9,o-42),t.stroke()}ve(t,s-33,o-33,10,5.5,"#ee7f9f"),ve(t,s+33,o-33,10,5.5,"#ee7f9f"),t.lineWidth=3.5,t.beginPath(),t.moveTo(s-10,o-27);for(let l=1;l<=4;l++)t.lineTo(s-10+l*5,o-27+(l%2?-3:0));t.stroke();return}if(i){t.strokeStyle=Or,t.lineWidth=5,t.lineCap="round",t.lineJoin="round";for(const l of[-18,18])t.beginPath(),t.moveTo(s+l-9,o-46),t.lineTo(s+l,o-55),t.lineTo(s+l+9,o-46),t.stroke();c(o-36),ve(t,s,o-24,15,13,Or),ve(t,s,o-17,9,5,"#ef6f8e");return}for(const l of[-18,18])ve(t,s+l,o-48,11,15,Or),ve(t,s+l-4,o-54,4.6,5,"#ffffff"),ve(t,s+l+4,o-42,2.2,2.2,"#ffffff");c(o-30),t.strokeStyle=Or,t.lineWidth=3.5,t.lineCap="round",t.beginPath(),t.arc(s,o-32,6,.2*Math.PI,.8*Math.PI),t.stroke()}function Nr(t,e){return(n,i,r)=>{dt(n,i/2,r-2,i-14,r-14,"#7d776d","#968f84","#615c54"),qs(n,[[i*.33,r*.5],[i*.55,r*.35],[i*.62,r*.68],[i*.42,r*.78]],t,e)}}function tm(t){const e=aa+2,n=document.createElement("canvas");n.width=t.w+e*2,n.height=t.h+e*2;const i=n.getContext("2d");i.translate(e,e),t.draw(i,t.w,t.h);const r=document.createElement("canvas");r.width=n.width,r.height=n.height;const s=r.getContext("2d");s.drawImage(n,0,0),s.globalCompositeOperation="source-in",s.fillStyle=Or,s.fillRect(0,0,r.width,r.height);const o=document.createElement("canvas");o.width=n.width,o.height=n.height;const a=o.getContext("2d");for(let c=0;c<16;c++){const l=c/16*Math.PI*2;a.drawImage(r,Math.cos(l)*aa,Math.sin(l)*aa)}return a.drawImage(n,0,0),o}const Yd=new Map;function nm(t){let e=Yd.get(t);if(e)return e;const n=ls[t];if(!n)throw new Error(`unknown sprite: ${t}`);const i=tm(n),r=new lo(i);return r.colorSpace=Yt,r.anisotropy=4,e={texture:r,aspect:i.height/i.width,baseOffset:(aa+2)/i.height},Yd.set(t,e),e}function im(t){const e=ls[t];if(!e)throw new Error(`unknown sprite: ${t}`);return tm(e)}const Ys=12,Kt={uYaw:{value:0},uStretch:{value:1},uTint:{value:new st(1,1,1)},uDesat:{value:0},uLights:{value:Array.from({length:Ys},()=>new wt)},uLightN:{value:0},uVig:{value:0},uRes:{value:new pt(1,1)},uLightCore:{value:new Array(Ys).fill(0)}};function En(t,e){t.onBeforeCompile=n=>{n.uniforms.uTint=Kt.uTint,n.uniforms.uDesat=Kt.uDesat,n.uniforms.uLights=Kt.uLights,n.uniforms.uLightN=Kt.uLightN,n.uniforms.uLightCore=Kt.uLightCore,n.uniforms.uVig=Kt.uVig,n.uniforms.uRes=Kt.uRes,n.vertexShader=n.vertexShader.replace("#include <common>",`#include <common>
varying vec2 vLW;
varying float vLH;`).replace("#include <project_vertex>",`#include <project_vertex>
         vec4 lwp = vec4(transformed, 1.0);
         #ifdef USE_INSTANCING
           lwp = instanceMatrix * lwp;
         #endif
         vec4 lww = modelMatrix * lwp;
         vLW = lww.xz;
         vLH = lww.y;`),n.fragmentShader=n.fragmentShader.replace("#include <common>",`#include <common>
         uniform vec3 uTint;
         uniform float uDesat;
         uniform vec4 uLights[${Ys}];
         uniform int uLightN;
         uniform float uLightCore[${Ys}];
         uniform float uVig;
         uniform vec2 uRes;
         varying vec2 vLW;
         varying float vLH;`).replace("#include <map_fragment>",`#include <map_fragment>
         #ifndef EMISSIVE
         // warm light pools: full near the source, soft edge; they only show as it gets dark
         float L = 0.0;
         for (int i = 0; i < ${Ys}; i++) {
           if (i >= uLightN) break;
           float r = uLights[i].z;
           // the falloff starts past the core: a bigger fire pushes the same soft gradient further out
           float k = clamp(1.0 - max(0.0, length(vLW - uLights[i].xy) - uLightCore[i]) / r, 0.0, 1.0);
           L += k * k * uLights[i].w; // a long, soft tail: no hard edge where the light ends
         }
         float dark = clamp((1.0 - (uTint.r + uTint.g + uTint.b) / 3.0) * 1.7, 0.0, 1.0);
         L = clamp(L, 0.0, 0.9) * dark;
         // a fire lights from the ground: the foot of things gets it all, their tops much less
         L *= mix(1.0, 0.3, smoothstep(0.0, 3.2, vLH));
         // the light reveals the true colours (a little warm), it doesn't paint over them: no haze
         float lum = dot(diffuseColor.rgb, vec3(0.299, 0.587, 0.114));
         vec3 unlit = mix(diffuseColor.rgb, vec3(lum), uDesat) * uTint;
         vec3 lit = diffuseColor.rgb * vec3(1.0, 0.84, 0.66);
         diffuseColor.rgb = mix(unlit, lit, L);
         // the night vignette (dark screen edges) only over what the light doesn't reach, so a lit
         // place looks the same wherever it is on screen (the old CSS one darkened fires at the edges)
         vec2 sv = gl_FragCoord.xy / uRes;
         float vd = length(vec2((sv.x - 0.5) / 0.5, (1.0 - sv.y - 0.55) / 0.55)) / 1.4142;
         float va = uVig * 0.85 * clamp((vd - 0.35) / 0.65, 0.0, 1.0) * (1.0 - min(1.0, L * 3.0));
         // the shader works in linear colour (the screen gets sRGB): use the old CSS colour rgb(8, 12, 28)
         // in linear and a perceptual amount, so it looks like the old overlay (not a light blue haze)
         diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.0024, 0.0037, 0.011), 1.0 - pow(1.0 - va, 2.2));
         #endif`),e==null||e(n)}}const jd=new Map,rm=new Set(["fire_flame","ember"]);function sm(t){rm.add(t)}function Iy(t,e=!1){const n=e?`${t}|ghost`:t,i=jd.get(n);if(i)return i;const r=nm(t).texture,s=e?new nn({map:r,alphaTest:.1,transparent:!0,opacity:.6,depthWrite:!1,side:Nn}):new nn({map:r,alphaTest:.5,side:Nn});return rm.has(t)&&(s.defines={EMISSIVE:""}),En(s,o=>{o.uniforms.uYaw=Kt.uYaw,o.uniforms.uStretch=Kt.uStretch,o.vertexShader=o.vertexShader.replace("#include <common>",`#include <common>
attribute float aScale;
attribute float aSquash;
uniform float uYaw;
uniform float uStretch;`).replace("#include <begin_vertex>",`vec3 transformed = vec3(position);
         transformed.x *= aScale;
         transformed.y *= abs(aScale) * uStretch * aSquash;
         float cy = cos(uYaw), sy = sin(uYaw);
         transformed = vec3(transformed.x * cy, transformed.y, -transformed.x * sy);`)}),s.customProgramCacheKey=()=>"billboard",jd.set(n,s),s}const Xo=new vt;class ho{constructor(e,n,i=64,r,s=!1){Y(this,"mesh");Y(this,"scales");Y(this,"squashes");Y(this,"free",[]);Y(this,"used",0);this.scene=e,this.key=n,this.capacity=i,this.bounds=r,this.ghost=s,this.mesh=this.build(i),this.scales=this.mesh.geometry.getAttribute("aScale"),this.squashes=this.mesh.geometry.getAttribute("aSquash")}build(e,n){const i=nm(this.key),r=new $i(1,i.aspect);r.translate(0,i.aspect/2-i.aspect*i.baseOffset,0);const s=new Float32Array(e),o=new Float32Array(e).fill(1),a=new Jh(r,Iy(this.key,this.ghost),e);if(n){const c=n.geometry.getAttribute("aScale");s.set(c.array),o.set(n.geometry.getAttribute("aSquash").array);for(let l=0;l<n.count;l++)n.getMatrixAt(l,Xo),a.setMatrixAt(l,Xo);this.scene.remove(n),n.geometry.dispose()}return r.setAttribute("aScale",new ga(s,1)),r.setAttribute("aSquash",new ga(o,1)),a.count=n?n.count:0,a.frustumCulled=!!this.bounds,this.bounds&&(a.boundingSphere=this.bounds.clone()),this.scene.add(a),a}add(e,n,i,r){let s=this.free.pop();return s===void 0&&(this.used>=this.capacity&&(this.capacity*=2,this.mesh=this.build(this.capacity,this.mesh),this.scales=this.mesh.geometry.getAttribute("aScale"),this.squashes=this.mesh.geometry.getAttribute("aSquash")),s=this.used++,this.mesh.count=this.used),this.set(s,e,n,i,r),s}set(e,n,i,r,s){Xo.makeTranslation(n,i,r),this.mesh.setMatrixAt(e,Xo),this.mesh.instanceMatrix.needsUpdate=!0,this.scales.setX(e,s),this.scales.needsUpdate=!0}get material(){return this.mesh.material}setSquash(e,n){this.squashes.setX(e,n),this.squashes.needsUpdate=!0}remove(e){this.scales.setX(e,0),this.scales.needsUpdate=!0,this.free.push(e)}}const cn=8,om={[It.Water]:[52,86,96],[It.Sand]:[196,172,122],[It.Grass]:[122,128,68],[It.Forest]:[78,92,52],[It.Rocky]:[128,116,98],[It.MineFloor]:[92,84,74],[It.MineRock]:[26,22,20]},Ly={[It.Water]:["rgba(120,170,180,0.25)"],[It.Sand]:["rgba(150,125,85,0.5)","rgba(225,205,160,0.5)"],[It.Grass]:["rgba(90,100,45,0.6)","rgba(150,155,85,0.5)"],[It.Forest]:["rgba(55,66,36,0.7)","rgba(100,90,50,0.45)"],[It.Rocky]:["rgba(95,86,72,0.6)","rgba(160,150,130,0.5)"],[It.MineFloor]:["rgba(64,58,50,0.6)","rgba(125,115,100,0.45)"],[It.MineRock]:["rgba(10,8,8,0.5)"]};class Dy{constructor(e){Y(this,"mesh");Y(this,"base");Y(this,"canvas");Y(this,"g");Y(this,"texture");Y(this,"onChange");this.world=e;const n=e.size;this.base=Uy(e),this.canvas=document.createElement("canvas"),this.canvas.width=this.canvas.height=n*cn,this.g=this.canvas.getContext("2d"),this.g.drawImage(this.base,0,0);for(const s of e.objects)s&&this.paintShadow(s);this.texture=new lo(this.canvas),this.texture.colorSpace=Yt,this.texture.anisotropy=8;const i=new $i(n,n);i.rotateX(-Math.PI/2),i.translate(n/2,0,n/2);const r=new nn({map:this.texture});En(r),this.mesh=new rn(i,r)}paintShadow(e){if(e.def.shadow<=0)return;const n=e.def.shadow*e.scale*.85*cn,i=e.x*cn,r=e.z*cn,s=this.g.createRadialGradient(i,r,n*.1,i,r,n);s.addColorStop(0,"rgba(20,14,8,0.5)"),s.addColorStop(.6,"rgba(20,14,8,0.32)"),s.addColorStop(1,"rgba(20,14,8,0)"),this.g.fillStyle=s,this.g.fillRect(i-n,r-n,n*2,n*2)}refreshAround(e,n){var c;(c=this.onChange)==null||c.call(this);const i=2,r=(e-i)*cn,s=(n-i)*cn,o=(i*2+1)*cn,a=this.g;a.save(),a.beginPath(),a.rect(r,s,o,o),a.clip(),a.drawImage(this.base,r,s,o,o,r,s,o,o);for(let l=-i-2;l<=i+2;l++)for(let f=-i-2;f<=i+2;f++){const u=this.world.objectAt(e+f,n+l);u&&this.paintShadow(u)}a.restore(),this.texture.needsUpdate=!0}}function Uy(t){const e=t.size,n=document.createElement("canvas");n.width=n.height=e;const i=n.getContext("2d"),r=i.createImageData(e,e);for(let a=0;a<e;a++)for(let c=0;c<e;c++){const l=t.groundAt(c,a),[f,u,_]=om[l],d=(ui(c,a,7)-.5)*14,v=(a*e+c)*4;r.data[v]=f+d,r.data[v+1]=u+d,r.data[v+2]=_+d,r.data[v+3]=255}i.putImageData(r,0,0);const s=document.createElement("canvas");s.width=s.height=e*cn;const o=s.getContext("2d");o.imageSmoothingEnabled=!0,o.imageSmoothingQuality="high",o.drawImage(n,0,0,e*cn,e*cn);for(let a=0;a<e;a++)for(let c=0;c<e;c++){const l=Ly[t.groundAt(c,a)];for(let f=0;f<3;f++){const u=ui(c*3+f,a,31);if(u>.55)continue;o.fillStyle=l[f%l.length];const _=c*cn+ui(c,a*3+f,5)*cn,d=a*cn+ui(c+f,a,9)*cn;o.fillRect(_,d,1+(u*4|0)%2,1)}}return s}function Ny(t){const e=new $i(t.size*6,t.size*6);e.rotateX(-Math.PI/2),e.translate(t.size/2,-.02,t.size/2);const n=om[It.Water],i=new nn({color:new st(`rgb(${n[0]},${n[1]},${n[2]})`)});return En(i),new rn(e,i)}function ky(){const t=document.createElement("canvas");t.width=t.height=64;const e=t.getContext("2d"),n=e.createRadialGradient(32,32,4,32,32,32);return n.addColorStop(0,"rgba(20,14,8,0.55)"),n.addColorStop(.6,"rgba(20,14,8,0.35)"),n.addColorStop(1,"rgba(20,14,8,0)"),e.fillStyle=n,e.fillRect(0,0,64,64),new lo(t)}const $o=new vt,Oy=new vt().makeScale(0,0,0);class Fy{constructor(e,n){Y(this,"mesh");Y(this,"free",[]);Y(this,"used",0);Y(this,"material");Y(this,"geometry");this.scene=e,this.capacity=n,this.geometry=new $i(1,1),this.geometry.rotateX(-Math.PI/2),this.material=new nn({map:ky(),transparent:!0,depthWrite:!1}),En(this.material),this.mesh=this.build(n)}build(e,n){const i=new Jh(this.geometry,this.material,e);if(i.frustumCulled=!1,i.renderOrder=1,i.count=0,n){for(let r=0;r<n.count;r++)n.getMatrixAt(r,$o),i.setMatrixAt(r,$o);i.count=n.count,this.scene.remove(n)}return this.scene.add(i),i}add(e,n,i){let r=this.free.pop();return r===void 0&&(this.used>=this.capacity&&(this.capacity*=2,this.mesh=this.build(this.capacity,this.mesh)),r=this.used++,this.mesh.count=this.used),this.move(r,e,n,i),r}move(e,n,i,r){$o.makeScale(r*2,1,r*1.4).setPosition(n,.02,i),this.mesh.setMatrixAt(e,$o),this.mesh.instanceMatrix.needsUpdate=!0}remove(e){this.mesh.setMatrixAt(e,Oy),this.mesh.instanceMatrix.needsUpdate=!0,this.free.push(e)}}const ni=16,Kd=5,By=1.6;class zy{constructor(e,n,i){Y(this,"chunks",new Map);Y(this,"handles",new WeakMap);Y(this,"lights",new Set);this.scene=e,this.world=n,this.ground=i;const r=new Map;for(const s of n.objects){if(!s)continue;const o=`${this.chunkId(s.tx,s.tz)}|${s.sprite??s.def.sprite}`;r.set(o,(r.get(o)??0)+1)}for(const[s,o]of r){const[a,c]=s.split("|");this.batch(Number(a),c,o+8)}for(const s of n.objects)s&&this.addSprite(s)}chunkId(e,n){const i=Math.ceil(this.world.size/ni);return Math.floor(n/ni)*i+Math.floor(e/ni)}batch(e,n,i=16){let r=this.chunks.get(e);r||this.chunks.set(e,r=new Map);let s=r.get(n);if(!s){const o=Math.ceil(this.world.size/ni),a=e%o*ni+ni/2,c=Math.floor(e/o)*ni+ni/2,l=ni/2+By,f=new hs(new Z(a,Kd/2,c),Math.hypot(l,l,Kd/2));r.set(n,s=new ho(this.scene,n,i,f))}return s}addSprite(e){if(e.def.structure&&!e.def.overlay)return;const n=this.batch(this.chunkId(e.tx,e.tz),e.def.overlay??e.sprite??e.def.sprite),i=e.def.width*e.scale,r=n.add(e.x,0,e.z,e.flip?-i:i);let s;if(e.def.glow){const o=this.batch(this.chunkId(e.tx,e.tz),e.def.glow);o.mesh.renderOrder=1,s={batch:o,slot:o.add(e.x,0,e.z,e.flip?-i:i)}}this.handles.set(e,{batch:n,slot:r,glow:s}),e.def.light&&this.lights.add(e)}setTransform(e,n,i,r,s){var c;const o=this.handles.get(e);if(!o)return;const a=e.def.width*e.scale*s;o.batch.set(o.slot,n,i,r,e.flip?-a:a),(c=o.glow)==null||c.batch.set(o.glow.slot,n,i,r,e.flip?-a:a)}resetTransform(e){this.setTransform(e,e.x,0,e.z,1)}add(e){this.addSprite(e),this.ground.refreshAround(e.tx,e.tz)}remove(e){var i;const n=this.handles.get(e);n&&(n.batch.remove(n.slot),(i=n.glow)==null||i.batch.remove(n.glow.slot),this.handles.delete(e),this.lights.delete(e),this.ground.refreshAround(e.tx,e.tz))}}const ze=128;function gr(t){const e=document.createElement("canvas");e.width=e.height=ze,t(e.getContext("2d"));const n=new lo(e);return n.colorSpace=Yt,n.wrapS=n.wrapT=pa,n.anisotropy=8,n}function Hy(){return gr(t=>{t.fillStyle="#5f594f",t.fillRect(0,0,ze,ze);const e=4,n=ze/e;for(let i=0;i<e;i++){const r=i%2?0:ze/4;for(let s=-ze/2+r;s<ze;s+=ze/2){const o=["#938c7f","#8a8376","#9b9487","#857e72"][i*3+Math.round(s)&3];t.fillStyle=o,t.beginPath(),t.roundRect(s+3,i*n+3,ze/2-6,n-6,7),t.fill(),t.fillStyle="rgba(255,250,235,0.16)",t.fillRect(s+7,i*n+5,ze/2-18,4)}}})}function Gy(){return gr(t=>{t.fillStyle="#9a6f43",t.fillRect(0,0,ze,ze),t.strokeStyle="rgba(70,45,25,0.4)",t.lineWidth=2;for(let e=10;e<ze;e+=18)t.beginPath(),t.moveTo(0,e),t.bezierCurveTo(ze/3,e-4,2*ze/3,e+4,ze,e),t.stroke();t.fillStyle="rgba(255,230,180,0.12)",t.fillRect(0,0,ze,10)})}function Vy(){return gr(t=>{t.fillStyle="#a4784a",t.fillRect(0,0,ze,ze),t.fillStyle="#5e4026";for(let e=0;e<ze;e+=ze/4)t.fillRect(e,0,4,ze);t.fillStyle="rgba(255,230,180,0.12)";for(let e=8;e<ze;e+=ze/4)t.fillRect(e,0,5,ze)})}function Wy(){return gr(t=>{t.fillStyle="#ebe1cb",t.fillRect(0,0,ze,ze),t.fillStyle="rgba(160,140,110,0.18)";for(let i=0;i<40;i++)t.fillRect(i*53%ze,i*31%ze,3,2);const e="#5b3b22",n=9;t.fillStyle=e,t.fillRect(0,0,ze,n),t.fillRect(0,ze-n,ze,n),t.fillRect(0,ze/2-n/2,ze,n),t.fillRect(0,0,n/2,ze),t.fillRect(ze-n/2,0,n/2,ze),t.strokeStyle=e,t.lineWidth=n,t.beginPath(),t.moveTo(n,n),t.lineTo(ze/2,ze/2),t.moveTo(ze-n,n),t.lineTo(ze/2,ze/2),t.stroke()})}function Xy(){return gr(t=>{t.fillStyle="#7a5434",t.fillRect(0,0,ze,ze),t.strokeStyle="rgba(50,30,15,0.45)",t.lineWidth=3;for(let e=6;e<ze;e+=14)t.beginPath(),t.moveTo(e,0),t.bezierCurveTo(e+4,ze/3,e-4,2*ze/3,e+2,ze),t.stroke();t.fillStyle="rgba(255,220,170,0.12)",t.fillRect(0,0,18,ze)})}function am(t,e,n=ze){if(e===1){t.fillStyle="#c9a457",t.fillRect(0,0,n,n);for(let i=0;i<4;i++){const r=i*n/4;t.fillStyle=i%2?"#bf9a4d":"#d3ae60",t.fillRect(0,r,n,n/4-3),t.strokeStyle="rgba(120,85,35,0.5)",t.lineWidth=2;for(let s=2;s<n;s+=6)t.beginPath(),t.moveTo(s,r+2),t.lineTo(s+2,r+n/4-4),t.stroke();t.fillStyle="rgba(90,60,25,0.55)",t.fillRect(0,r+n/4-3,n,3)}}else{t.fillStyle="#7d3b26",t.fillRect(0,0,n,n);const i=5,r=n/i,s=6,o=n/s;for(let a=0;a<i;a++)for(let c=-1;c<s+1;c++){const l=c*o+(a%2?o/2:0),f=a*r;t.fillStyle=["#b65a3a","#a9512f","#bd6644"][(a+c+3)%3],t.beginPath(),t.moveTo(l+1,f),t.lineTo(l+o-1,f),t.lineTo(l+o-1,f+r*.6),t.quadraticCurveTo(l+o/2,f+r*1.05,l+1,f+r*.6),t.closePath(),t.fill(),t.fillStyle="rgba(255,220,190,0.18)",t.fillRect(l+3,f+2,o*.3,r*.35)}}}function $y(){return gr(t=>{t.fillStyle="#ffffff",t.fillRect(0,0,ze,ze),t.fillStyle="rgba(0,0,0,0.07)";for(let e=0;e<ze;e+=6)t.fillRect(e,0,2,ze),t.fillRect(0,e+3,ze,2)})}const Un=t=>[1,3,5].map(e=>parseInt(t.slice(e,e+2),16)/255),Cs={top:1,px:.78,nx:.9,pz:.86,nz:.7};function Zd(t,e,n,i,r,s,o,a=1,c=1,l=[1,1,1]){const f=(u,_,d)=>{for(const v of[0,1,2,0,2,3])t.pos.push(...u[v]),t.uv.push(_[v][0]/a,_[v][1]/c),t.col.push(d*l[0],d*l[1],d*l[2])};f([[e,r,s],[e,r,o],[n,r,o],[n,r,s]],[[e,s],[e,o],[n,o],[n,s]],Cs.top),f([[e,i,o],[n,i,o],[n,r,o],[e,r,o]],[[e,i],[n,i],[n,r],[e,r]],Cs.pz),f([[n,i,s],[e,i,s],[e,r,s],[n,r,s]],[[n,i],[e,i],[e,r],[n,r]],Cs.nz),f([[n,i,o],[n,i,s],[n,r,s],[n,r,o]],[[o,i],[s,i],[s,r],[o,r]],Cs.px),f([[e,i,s],[e,i,o],[e,r,o],[e,r,s]],[[s,i],[o,i],[o,r],[s,r]],Cs.nx)}const Jd=new Set(["wall","battlement","timber"]),cm={wall:1.35,battlement:1.55,timber:1.8,window:1.8},Kl=.32;function Ni(t,e,n,i,r,s,o){const a=cm[e];if(e==="timber"){t("timber",n,i,0,a,r,s,1,a),t("wood",n-.04,i+.04,a,a+.09,r-.04,s+.04,1,.5);return}const c=.08;if(t("stone",n,i,0,a,r,s,1,1),t("cap",n-c,i+c,a,a+.12,r-c,s+c),e==="battlement"){const l=o?n:r,f=o?i:s,u=f-l,_=Math.max(1,Math.round(u/.5)),d=u/_,v=Math.min(d*.56,.36);for(let b=0;b<_;b++){const h=l+d*(b+.5);o?t("stone",h-v/2,h+v/2,a+.12,a+.46,r-.02,s+.02,1,1):t("stone",n-.02,i+.02,a+.12,a+.46,h-v/2,h+v/2,1,1)}}}function Fr(t,e,n,i,r){const s=Math.max(1,Math.round((n-e)/.2)+1),o=s>1?(n-e)/(s-1):0;for(let a=0;a<s;a++){const c=e+o*a,l=.095,f=1.42+Math.round(c*5)*37%11*.012,u=(_,d,v)=>r?t("bark",c-v,c+v,_,d,i-v,i+v,.3,1):t("bark",i-v,i+v,_,d,c-v,c+v,.3,1);u(0,f,l),u(f,f+.1,l*.62),u(f+.1,f+.18,l*.28)}}function Gc(t,e,n,i,r,s,o=0){const a=n+.5,c=i+.5,[l,f,u,_]=r;if(t==="table"||t==="stool"||t==="bookshelf"||t==="crate"||t==="bed"||t==="canopy_bed"||t==="stall"){const d=[0,1,0,-1][o],v=[1,0,-1,0][o],b=d===0,h=(A,R,m,w,y,E,M,x=1,g=1,S)=>{const P=b?v:d,F=P*w,B=P*y,D=Math.min(F,B),U=Math.max(F,B);b?s(A,a+R,a+m,E,M,c+D,c+U,x,g,S):s(A,a+D,a+U,E,M,c+R,c+m,x,g,S)},p=(A,R,m,w=.035)=>{for(const y of[-A+w,A-w])for(const E of[-R+w,R-w])h("wood",y-w,y+w,E-w,E+w,0,m,.2,.5)};if(t==="stall"){h("door",-.56,.56,.02,.32,0,.82,1.1,.82),h("wood",-.56-.04,.56+.04,-.02,.38,.82,.88,1,.5);for(const M of[-.56,.56-.07])for(const x of[-.4,.3])h("wood",M,M+.07,x,x+.07,0,x<0?2.05:1.75,.2,1);const R=Un("#b8343c"),m=Un("#f1ead8"),w=7,y=(2*.56+.16)/w,E=[[-.48,-.16,2.02],[-.16,.14,1.9],[.14,.44,1.78]];for(const[M,x,g]of E)for(let S=0;S<w;S++)h("fabric",-.56-.08+S*y,-.56-.08+(S+1)*y,M,x,g,g+.07,1,1,S%2?m:R);for(let M=0;M<w;M++)h("fabric",-.56-.08+M*y,-.56-.08+(M+1)*y,.42,.45,1.66,1.78,1,1,M%2?m:R)}else if(t==="table")p(.46,.28,.7,.04),h("wood",-.5,.5,-.31,.31,.7,.78,1,.5);else if(t==="stool")p(.16,.16,.42,.03),h("wood",-.19,.19,-.19,.19,.42,.48,.5,.5);else if(t==="bookshelf"){h("wood",-.44,.44,-.18,-.18+.04,0,1.7,1,1),h("wood",-.44,-.44+.05,-.18,.16,0,1.7,.5,1),h("wood",.44-.05,.44,-.18,.16,0,1.7,.5,1);const y=[0,.42,.84,1.26,1.7-.05];for(const M of y)h("wood",-.44,.44,-.18,.16,M,M+.05,1,.5);const E=["#8a2f2f","#2f4f8a","#2f7a46","#a8862f","#5c3d7a","#7a4a2a"];for(let M=0;M<4;M++){let x=-.38,g=M*5;for(;x<.44-.1;){const S=.045+g*13%5*.008,P=.24+g*7%4*.035;g*11%9!==0&&h("paint",x,x+S,-.18+.06,.16-.02,y[M]+.05,y[M]+.05+P,1,1,Un(E[g%E.length])),x+=S+.01,g++}}}else if(t==="crate"){h("door",-.34,.34,-.34,.34,0,.68,.7,.7);for(const m of[0,.68-.06])h("wood",-.34-.01,.34+.01,-.34-.01,.34+.01,m,m+.06,.7,.3);h("wood",-.34-.01,.34+.01,-.03,.03,.68-.001,.68+.02,.7,.3)}else{const w=Un("#a8323a"),y=Un("#efe8da");if(t==="bed")h("straw",-.32,.32,-.48,.46,0,.18,.8,.8),h("fabric",-.32+.02,.32-.02,-.48+.3,.46-.02,.18,.21,1,1,Un("#6f8a5a")),h("fabric",-.32+.07,.32-.07,-.48+.04,-.48+.24,.18,.25,1,1,y);else{h("wood",-.32-.02,.32+.02,-.48,.46,.12,.3,1,.5),h("fabric",-.32+.02,.32-.02,-.48+.06,.46-.02,.3,.42,1,1,y),h("fabric",-.32,.32,-.48+.36,.46,.42,.46,1,1,w),h("fabric",-.32+.06,.32-.06,-.48+.08,-.48+.3,.42,.5,1,1,y),h("wood",-.32-.02,.32+.02,-.48-.04,-.48,.12,.8,1,.6);for(const E of[-.32-.02,.32-.04])for(const M of[-.48-.04,.46-.06])h("wood",E,E+.06,M,M+.06,0,1.95,.2,1);h("fabric",-.32-.06,.32+.06,-.48-.08,.46+.04,1.95,2.02,1,1,w);for(const E of[-.32-.06,.32+.02])h("fabric",E,E+.04,-.48-.08,-.48+.3,1.3,1.95,1,1,w)}}return}if(t==="bench"){const d=[0,1,0,-1][o],v=[1,0,-1,0][o],b=d===0,h=.55,p=.2,A=(w,y,E,M,x,g,S=1,P=.5)=>b?s("wood",a+w,a+y,x,g,c+E,c+M,S,P):s("wood",a+E,a+M,x,g,c+w,c+y,S,P),R=b?v:d;A(-h,h,-p,p,.36,.44);for(const w of[-h+.08,h-.14])for(const y of[-p+.04,p-.1])A(w,w+.06,y,y+.06,0,.36,.3,.4);const m=-R*(p-.03);for(const w of[-h+.06,h-.12])A(w,w+.06,Math.min(m,m-R*.06),Math.max(m,m-R*.06),.44,.86,.3,.4);A(-h,h,Math.min(m,m-R*.05),Math.max(m,m-R*.05),.64,.84);return}if(t==="planter"){const d=o%2===0,v=(E,M,x,g,S,P,F,B=1,D=1,U)=>d?s(E,a+M,a+x,P,F,c+g,c+S,B,D,U):s(E,a+g,a+S,P,F,c+M,c+x,B,D,U),b=.5,h=.32,p=.3,A=.06,R=p-.05;v("wood",-b,b,-h,-h+A,0,p,1,.5),v("wood",-b,b,h-A,h,0,p,1,.5),v("wood",-b,-b+A,-h+A,h-A,0,p,1,.5),v("wood",b-A,b,-h+A,h-A,0,p,1,.5),v("soil",-b+A,b-A,-h+A,h-A,0,R);const m=Un("#4f7f32"),w=Un("#6f9a44"),y=Un("#f7e08a");for(const[E,M,x,g]of qy){const S=Un(g),P=R+x;v("paint",E-.012,E+.012,M-.012,M+.012,R,P,1,1,m),v("paint",E-.07,E,M-.015,M+.015,R+x*.3,R+x*.3+.025,1,1,w),v("paint",E,E+.06,M-.015,M+.015,R+x*.5,R+x*.5+.025,1,1,w),v("paint",E-.055,E+.055,M-.055,M+.055,P,P+.035,1,1,S),v("paint",E-.02,E+.02,M-.02,M+.02,P+.035,P+.05,1,1,y)}return}if(t==="plate"){const v=e?.022:.07;s("cap",a-.36,a+.36,0,v,c-.36,c+.36);return}if(t==="battlement"||t==="timber"){const d=Kl;l&&Ni(s,t,a,a+.5,c-d,c+d,!0),f&&Ni(s,t,a-.5,a,c-d,c+d,!0),u&&Ni(s,t,a-d,a+d,c,c+.5,!1),_&&Ni(s,t,a-d,a+d,c-.5,c,!1),Ni(s,t,a-d,a+d,c-d,c+d,!0);return}if(t==="tower"){s("stone",a-.6,a+.6,0,2.5,c-.6,c+.6,1,1),s("cap",a-.6-.08,a+.6+.08,2.5,2.5+.12,c-.6-.08,c+.6+.08);const b=.11,h=.09;for(const A of[-.6+.05+b,0,.6-.05-b])s("stone",a+A-b,a+A+b,2.5+.12,2.5+.5,c-.6-.06,c-.6-.06+2*h,1,1),s("stone",a+A-b,a+A+b,2.5+.12,2.5+.5,c+.6+.06-2*h,c+.6+.06,1,1),!(Math.abs(A)>.01)&&(s("stone",a-.6-.06,a-.6-.06+2*h,2.5+.12,2.5+.5,c+A-b,c+A+b,1,1),s("stone",a+.6+.06-2*h,a+.6+.06,2.5+.12,2.5+.5,c+A-b,c+A+b,1,1));const p=Un("#2a2420");s("paint",a-.035,a+.035,1.4,1.85,c+.6,c+.6+.012,1,1,p),s("paint",a-.035,a+.035,1.4,1.85,c-.6-.012,c-.6,1,1,p),s("paint",a+.6,a+.6+.012,1.4,1.85,c-.035,c+.035,1,1,p),s("paint",a-.6-.012,a-.6,1.4,1.85,c-.035,c+.035,1,1,p);return}if(t==="palisade"){const d=l||f||u||_;l&&Fr(s,a,a+.5,c,!0),f&&Fr(s,a-.5,a,c,!0),u&&Fr(s,c,c+.5,a,!1),_&&Fr(s,c-.5,c,a,!1),d||Fr(s,a-.3,a+.3,c,!0);return}if(t==="window"){const d=!l&&!f&&(u||_),v=Kl,b=cm.window,h=.7,p=1.36,A=.3,R=(w,y,E,M)=>d?s("timber",a-v,a+v,E,M,c+w,c+y,1,b):s("timber",a+w,a+y,E,M,c-v,c+v,1,b);R(-.5,.5,0,h),R(-.5,.5,p,b),R(-.5,-A,h,p),R(A,.5,h,p);const m=(w,y,E,M,x,g,S="wood")=>d?s(S,a+x,a+g,E,M,c+w,c+y,.5,.5):s(S,a+w,a+y,E,M,c+x,c+g,.5,.5);if(m(-.54,.54,b,b+.09,-v-.04,v+.04),m(-A-.04,A+.04,h-.05,h,-v-.07,v+.07),!e)m(-A,0,h,p,-.03,.03,"door"),m(0,A,h,p,-.03,.03,"door");else for(const w of[-1,1])m(-A-.3,-A,h,p,w*(v+.01),w*(v+.05),"door"),m(A,A+.3,h,p,w*(v+.01),w*(v+.05),"door");return}if(t==="wall"){const h=[];l&&h.push([a,a+.5,c-.32,c+.32]),f&&h.push([a-.5,a,c-.32,c+.32]),u&&h.push([a-.32,a+.32,c,c+.5]),_&&h.push([a-.32,a+.32,c-.5,c]),h.push([a-.32,a+.32,c-.32,c+.32]);for(const[p,A,R,m]of h)s("stone",p,A,0,1.35,R,m,1,1),s("cap",p-(p===a-.32?.08:0),A+(A===a+.32?.08:0),1.35,1.35+.12,R-(R===c-.32?.08:0),m+(m===c+.32?.08:0))}else if(t==="fence"){s("wood",a-.07,a+.07,0,1.1,c-.07,c+.07,.3,1.1);const v=[];l&&v.push([1,0]),f&&v.push([-1,0]),u&&v.push([0,1]),_&&v.push([0,-1]),v.length||v.push([1,0],[-1,0]);for(const[b,h]of v)for(const p of[.42,.82]){const m=v.length===2&&!l&&!f&&!u&&!_?.45:.5,w=a+Math.min(0,b)*m,y=a+Math.max(0,b)*m,E=c+Math.min(0,h)*m,M=c+Math.max(0,h)*m;s("wood",b?w:a-.035,b?y:a+.035,p-.07,p+.07,h?E:c-.035,h?M:c+.035,1,.5)}}else{const d=!l&&!f&&(u||_),v=.08,b=.04;for(const h of[-.46,.46]){const p=d?a:a+h,A=d?c+h:c;s("wood",p-v,p+v,0,1.2,A-v,A+v,.3,1.2)}e?d?s("door",a,a+.76,.12,1,c-.38-b,c-.38+b,.76,.88):s("door",a-.38-b,a-.38+b,.12,1,c,c+.76,.76,.88):d?s("door",a-b,a+b,.12,1,c-.38,c+.38,.76,.88):s("door",a-.38,a+.38,.12,1,c-b,c+b,.76,.88)}}const qy=[[-.33,-.1,.2,"#e05a6a"],[-.18,.12,.26,"#f2c14b"],[-.04,-.08,.3,"#d07ad8"],[.1,.1,.22,"#f2f2f2"],[.24,-.12,.27,"#e05a6a"],[.36,.08,.2,"#f2c14b"],[-.3,.14,.16,"#f2f2f2"],[.2,.15,.17,"#d07ad8"]],Yy=new Set,Zl=new Set(["fence","gate","wall","palisade","battlement","timber","window","tower"]);function jy(t,e){let n=null,i=26;for(let r=-5;r<=5;r++)for(let s=-5;s<=5;s++){const o=t.objectAt(e.tx+s,e.tz+r);o!=null&&o.def.burns&&s*s+r*r<i&&(n=o,i=s*s+r*r)}return n?Sy(e.tx,e.tz,n.x,n.z):0}const qo=.035;class Ky{constructor(e){Y(this,"group",new Hr);Y(this,"dirty",!0);Y(this,"meshes",[]);Y(this,"mats");Y(this,"ink");this.world=e;const n=o=>{const a=new nn({map:o,vertexColors:!0});return En(a),a},i=new nn({color:"#a39c8f",vertexColors:!0});En(i);const r=new nn({color:"#5a3d26",vertexColors:!0});En(r);const s=new nn({vertexColors:!0});En(s),this.mats={stone:n(Hy()),cap:i,wood:n(Gy()),door:n(Vy()),soil:r,paint:s,timber:n(Wy()),bark:n(Xy()),fabric:n($y()),straw:n(gr(o=>am(o,1)))},this.ink=new nn({color:"#2a2420",side:sn}),En(this.ink)}update(){if(!this.dirty)return;this.dirty=!1;for(const u of this.meshes)this.group.remove(u),u.geometry.dispose();this.meshes=[];const e={stone:{pos:[],uv:[],col:[]},cap:{pos:[],uv:[],col:[]},wood:{pos:[],uv:[],col:[]},door:{pos:[],uv:[],col:[]},soil:{pos:[],uv:[],col:[]},paint:{pos:[],uv:[],col:[]},timber:{pos:[],uv:[],col:[]},bark:{pos:[],uv:[],col:[]},fabric:{pos:[],uv:[],col:[]},straw:{pos:[],uv:[],col:[]}},n={pos:[],uv:[],col:[]},i=(u,_,d,v,b,h,p,A=1,R=1,m)=>{Zd(e[u],_,d,v,b,h,p,A,R,m),u!=="paint"&&Zd(n,_-qo,d+qo,v,b-.002,h-qo,p+qo)},r=this.world,s=u=>u&&Zl.has(u.def.structure)?u.def.structure:void 0,o=(u,_)=>s(r.objectAt(u,_)),a=new Set,c=Kl,l=(u,_,d,v)=>{for(const b of[.42,.82])i("wood",u,_,b-.07,b+.07,d,v,1,.5)},f=r.objects.filter(u=>!!s(u));for(const u of[!0,!1]){const _=(d,v)=>u?[d.tx+v,d.tz]:[d.tx,d.tz+v];for(const d of f){const v=s(d);if(v==="gate"||v==="window"||v==="tower")continue;const b=(y,E)=>o(y,E)===v;if(b(..._(d,-1)))continue;let h=1;for(;b(..._(d,h));)h++;const p=!!o(..._(d,-1)),A=!!o(..._(d,h));if(h<2&&!p&&!A)continue;const R=(u?d.tx:d.tz)+.5,m=R+h-1,w=(u?d.tz:d.tx)+.5;if(Jd.has(v)){const y=p?R-.5:R-c,E=A?m+.5:m+c;u?Ni(i,v,y,E,w-c,w+c,!0):Ni(i,v,w-c,w+c,y,E,!1)}else if(v==="palisade")Fr(i,p?R-.5+.1:R,A?m+.5-.1:m,w,u);else{const y=p?R-.5:R,E=A?m+.5:m,M=.035;u?l(y,E,w-M,w+M):l(w-M,w+M,y,E)}for(let y=0;y<h;y++)a.add(_(d,y).join())}}for(const u of f){const _=s(u),d=u.tx+.5,v=u.tz+.5;if(Jd.has(_))a.has(`${u.tx},${u.tz}`)||Ni(i,_,d-c,d+c,v-c,v+c,!0);else if(_==="palisade"){if(!a.has(`${u.tx},${u.tz}`)){const b=[[1,0],[-1,0],[0,1],[0,-1]].map(([h,p])=>!!o(u.tx+h,u.tz+p));Gc(_,!1,u.tx,u.tz,b,i)}}else if(_==="fence")i("wood",d-.07,d+.07,0,1.1,v-.07,v+.07,.3,1.1),a.has(`${u.tx},${u.tz}`)||l(d-.45,d+.45,v-.035,v+.035);else{const b=[[1,0],[-1,0],[0,1],[0,-1]].map(([h,p])=>!!o(u.tx+h,u.tz+p));Gc(_,u.def.id.endsWith("_open"),u.tx,u.tz,b,i)}}for(const u of r.objects){const _=u==null?void 0:u.def.structure;!u||!_||Zl.has(_)||Gc(_,Yy.has(u),u.tx,u.tz,[!1,!1,!1,!1],i,u.rot??jy(r,u))}for(const u of Object.keys(e))e[u].pos.length&&this.mesh(e[u],this.mats[u]);n.pos.length&&this.mesh(n,this.ink)}mesh(e,n){const i=new vi;i.setAttribute("position",new Yn(e.pos,3)),i.setAttribute("uv",new Yn(e.uv,2)),i.setAttribute("color",new Yn(e.col,3));const r=new rn(i,n);r.frustumCulled=!1,this.group.add(r),this.meshes.push(r)}}const Zy="#2a2420",Di=128;function lm(t){const e=document.createElement("canvas");e.width=e.height=Di,t(e.getContext("2d"));const n=new lo(e);return n.colorSpace=Yt,n.anisotropy=8,n}function Jy(){return lm(t=>{const e=t.createRadialGradient(Di/2,Di/2,6,Di/2,Di/2,Di/2);e.addColorStop(0,"rgba(20,14,8,0.5)"),e.addColorStop(.6,"rgba(20,14,8,0.3)"),e.addColorStop(1,"rgba(20,14,8,0)"),t.fillStyle=e,t.fillRect(0,0,Di,Di)})}const Ai=.012,Ri=.07;class Qy{constructor(e){Y(this,"group",new Hr);Y(this,"meshes",[]);Y(this,"materials",{});Y(this,"edgeMat");Y(this,"shadowMat");Y(this,"dirty",!0);this.world=e;for(const n of[mn.Wood,mn.Cobble]){const i=new nn({map:lm(r=>jl(r,n))});En(i),this.materials[n]=i}this.edgeMat=new nn({color:new st(Zy)}),En(this.edgeMat),this.shadowMat=new nn({map:Jy(),transparent:!0,depthWrite:!1}),En(this.shadowMat)}update(){if(!this.dirty)return;this.dirty=!1;for(const c of this.meshes)this.group.remove(c),c.geometry.dispose();this.meshes=[];const e=this.world,n=e.size,i={[mn.Wood]:[],[mn.Cobble]:[]},r=[],s=[],o=(c,l)=>e.inBounds(c,l)?e.floor[l*n+c]:mn.None,a=(c,l)=>{var u;if(!e.inBounds(c,l)||e.floor[l*n+c])return!1;const f=(u=e.objectAt(c,l))==null?void 0:u.def.structure;return!!f&&Zl.has(f)};for(let c=0;c<n;c++)for(let l=0;l<n;l++){const f=e.floor[c*n+l];if(!f)continue;i[f].push(l,c,l+1,c+1,Ai);const u=.5,_=Ai+.002,d=a(l,c-1),v=a(l,c+1),b=a(l-1,c),h=a(l+1,c);d?(i[f].push(l,c-u,l+1,c,Ai),r.push(l,c-u,l+1,c-u+Ri,_)):o(l,c-1)!==f&&r.push(l,c,l+1,c+Ri,_),v?(i[f].push(l,c+1,l+1,c+1+u,Ai),r.push(l,c+1+u-Ri,l+1,c+1+u,_)):o(l,c+1)!==f&&r.push(l,c+1-Ri,l+1,c+1,_),b?(i[f].push(l-u,c,l,c+1,Ai),r.push(l-u,c,l-u+Ri,c+1,_)):o(l-1,c)!==f&&r.push(l,c,l+Ri,c+1,_),h?(i[f].push(l+1,c,l+1+u,c+1,Ai),r.push(l+1+u-Ri,c,l+1+u,c+1,_)):o(l+1,c)!==f&&r.push(l+1-Ri,c,l+1,c+1,_);for(const[A,R,m,w]of[[d,b,-1,-1],[d,h,1,-1],[v,b,-1,1],[v,h,1,1]])if(A&&R&&a(l+m,c+w)){const y=m<0?l-u:l+1,E=w<0?c-u:c+1;i[f].push(y,E,y+u,E+u,Ai)}const p=e.objectAt(l,c);if(p&&p.def.shadow>0){const A=p.def.shadow*p.scale*.85;s.push(p.x-A,p.z-A,p.x+A,p.z+A,Ai+.004)}}for(const c of[mn.Wood,mn.Cobble])i[c].length&&this.add(i[c],this.materials[c],0,!0);r.length&&this.add(r,this.edgeMat,1),s.length&&this.add(s,this.shadowMat,2)}add(e,n,i,r=!1){const s=e.length/5,o=new Float32Array(s*12),a=new Float32Array(s*8),c=[];for(let u=0;u<s;u++){const[_,d,v,b,h]=e.slice(u*5,u*5+5);if(o.set([_,h,d,v,h,d,v,h,b,_,h,b],u*12),r){const A=Math.floor(_+1e-6),R=Math.floor(d+1e-6),m=_-A,w=v-A,y=1-(d-R),E=1-(b-R);a.set([m,y,w,y,w,E,m,E],u*8)}else a.set([0,1,1,1,1,0,0,0],u*8);const p=u*4;c.push(p,p+2,p+1,p,p+3,p+2)}const l=new vi;l.setAttribute("position",new vn(o,3)),l.setAttribute("uv",new vn(a,2)),l.setIndex(c);const f=new rn(l,n);f.renderOrder=i,f.frustumCulled=!1,this.group.add(f),this.meshes.push(f)}}function pe(t,e,n){t.fillStyle=n,t.beginPath(),t.moveTo(e[0],e[1]);for(let i=2;i<e.length;i+=2)t.lineTo(e[i],e[i+1]);t.closePath(),t.fill()}function Ct(t,e,n,i,r,s){t.fillStyle=s,t.fillRect(e,n,i,r)}De("palisade",{w:120,h:130,draw(t,e,n){for(let i=0;i<5;i++){const r=8+i*21,s=18+i*7%3*6;pe(t,[r,n-2,r,s+14,r+9,s,r+18,s+14,r+18,n-2],i%2?"#7a5434":"#8a6040"),Ct(t,r+3,s+16,3,n-s-20,"rgba(255,220,170,0.18)")}Ct(t,4,n-52,e-8,9,"#5e4026")}});De("battlement_wall",{w:120,h:124,draw(t,e,n){Ct(t,6,40,e-12,n-42,"#8d867a");for(let i=0;i<4;i++)for(let r=0;r<4;r++){const s=8+r*27+(i%2?13:0),o=44+i*20;s+24>e-6||Ct(t,s,o,24,17,["#a39c8f","#968f83","#aaa395"][(i+r)%3])}Ct(t,2,32,e-4,10,"#a39c8f");for(const i of[4,46,88])Ct(t,i,6,28,28,"#8d867a");for(const i of[8,50,92])Ct(t,i,10,20,6,"#b3ac9e")}});De("timber_wall",{w:120,h:124,draw(t,e,n){Ct(t,6,12,e-12,n-14,"#ebe1cb");const i="#5b3b22";Ct(t,2,6,e-4,10,"#7a5232"),Ct(t,6,n-12,e-12,10,i),Ct(t,6,62,e-12,8,i);for(const r of[6,56,e-16])Ct(t,r,12,10,n-14,i);t.strokeStyle=i,t.lineWidth=8,t.beginPath(),t.moveTo(16,18),t.lineTo(56,62),t.moveTo(e-16,18),t.lineTo(66,62),t.stroke()}});De("window",{w:120,h:124,draw(t,e,n){Ct(t,6,12,e-12,n-14,"#ebe1cb");const i="#5b3b22";Ct(t,2,6,e-4,10,"#7a5232"),Ct(t,6,n-12,e-12,10,i);for(const r of[6,e-16])Ct(t,r,12,10,n-14,i);Ct(t,38,34,44,46,"#3a3f4a"),Ct(t,58,34,4,46,i),Ct(t,38,55,44,4,i),Ct(t,34,80,52,7,"#8a6238"),pe(t,[18,32,36,34,36,80,18,84],"#a4784a"),pe(t,[102,32,84,34,84,80,102,84],"#a4784a")}});function fm(t){return e=>{const n=document.createElement("canvas");n.width=n.height=128,am(n.getContext("2d"),t),e.save(),e.beginPath(),e.moveTo(4,50),e.lineTo(32,10),e.lineTo(60,50),e.lineTo(60,58),e.lineTo(4,58),e.closePath(),e.clip(),e.drawImage(n,0,0,64,64),e.restore(),pe(e,[10,50,54,50,54,60,10,60],t===1?"#ebe1cb":"#8d867a")}}De("item_thatch_roof",{w:64,h:64,draw:fm(1)});De("item_tile_roof",{w:64,h:64,draw:fm(2)});function We(t,e,n,i,r,s){t.fillStyle=s,t.beginPath(),t.ellipse(e,n,i,r,0,0,Math.PI*2),t.fill()}function Ge(t,e,n,i){t.strokeStyle=n,t.lineWidth=i,t.lineCap="round",t.beginPath(),t.moveTo(e[0],e[1]);for(let r=2;r<e.length;r+=2)t.lineTo(e[r],e[r+1]);t.stroke()}const fn="#9a6f43",mt="#6b4a2e",Wf="#b8895a";function um(t,e,n,i){We(t,e,n-i*.9,i*.7,i*1.2,"#ffb347"),We(t,e,n-i*.7,i*.38,i*.7,"#fff1b8")}De("table",{w:110,h:90,draw(t,e,n){for(const i of[14,e-24])pe(t,[i,34,i+10,34,i+10,n-4,i,n-4],mt);pe(t,[6,22,e-6,22,e-2,38,2,38],fn),pe(t,[6,22,e-6,22,e-8,27,8,27],Wf)}});De("stool",{w:64,h:64,draw(t,e,n){Ge(t,[18,30,12,n-4],mt,6),Ge(t,[46,30,52,n-4],mt,6),Ge(t,[32,30,32,n-6],mt,6),We(t,32,26,22,9,fn),We(t,32,24,17,5,Wf)}});De("bookshelf",{w:96,h:140,draw(t,e,n){pe(t,[8,4,e-8,4,e-8,n-2,8,n-2],mt),pe(t,[14,10,e-14,10,e-14,n-8,14,n-8],"#4a3220");const i=["#8a2f2f","#2f4f8a","#2f7a46","#a8862f","#5c3d7a","#7a4a2a"];for(let r=0;r<4;r++){const s=12+r*32;pe(t,[10,s+28,e-10,s+28,e-10,s+33,10,s+33],fn);let o=16,a=r*3;for(;o<e-22;){const c=7+a*13%4*2,l=18+a*7%3*4;pe(t,[o,s+28,o+c,s+28,o+c,s+28-l,o,s+28-l],i[a%i.length]),o+=c+1,a++}}}});De("crate",{w:80,h:80,draw(t,e,n){pe(t,[8,10,e-8,10,e-8,n-4,8,n-4],"#a4784a");for(const i of[26,44])pe(t,[i,10,i+3,10,i+3,n-4,i,n-4],"#7a5232");for(const[i,r]of[[8,10],[8,n-14]])pe(t,[i,r,e-8,r,e-8,r+10,i,r+10],mt);pe(t,[8,10,18,10,18,n-4,8,n-4],mt),pe(t,[e-18,10,e-8,10,e-8,n-4,e-18,n-4],mt),Ge(t,[18,n-14,e-18,20],mt,7)}});De("barrel",{w:80,h:100,draw(t,e,n){pe(t,[14,12,e-14,12,e-6,n/2,e-14,n-6,14,n-6,6,n/2],"#9a6a3c");for(const i of[26,40,54])Ge(t,[i,14,i+(i-40)*.25,n/2,i,n-8],"#7a5232",2);for(const i of[24,n-20])Ge(t,[10,i,e-10,i],"#6e685f",6);We(t,e/2,12,e/2-14,6,"#b8895a")}});De("straw_bed",{w:110,h:64,draw(t,e,n){pe(t,[4,30,e-4,30,e-6,n-4,6,n-4],"#c9a457");for(let i=10;i<e-8;i+=7)Ge(t,[i,32,i+3,n-8],"#a8843f",2);pe(t,[36,26,e-8,26,e-8,40,36,40],"#6f8a5a"),We(t,22,30,14,8,"#efe8da")}});De("canopy_bed",{w:120,h:140,draw(t,e,n){for(const i of[8,e-16])pe(t,[i,14,i+8,14,i+8,n-4,i,n-4],mt);pe(t,[2,6,e-2,6,e-6,24,6,24],"#a8323a"),pe(t,[16,24,28,24,24,80,16,90],"#8e2a31"),pe(t,[e-28,24,e-16,24,e-16,90,e-24,80],"#8e2a31"),pe(t,[14,96,e-14,96,e-14,118,14,118],fn),pe(t,[16,86,e-16,86,e-16,100,16,100],"#efe8da"),pe(t,[44,84,e-16,84,e-16,102,44,102],"#a8323a"),We(t,30,88,12,7,"#ffffff")}});function dm(t){return(e,n,i)=>{pe(e,[n/2-22,4,n/2+22,4,n/2+26,60,n/2-26,60],"#8d867a"),pe(e,[6,60,n-6,60,n-6,i-2,6,i-2],"#8d867a");for(let r=0;r<5;r++)for(let s=0;s<5;s++){const o=10+s*24+(r%2?12:0),a=64+r*15;o+20>n-8||a+12>i-2||pe(e,[o,a,o+20,a,o+20,a+12,o,a+12],["#a39c8f","#968f83","#aaa395"][(r+s)%3])}pe(e,[2,54,n-2,54,n-2,64,2,64],"#a39c8f"),pe(e,[n/2-30,i-2,n/2-30,i-46,n/2,i-58,n/2+30,i-46,n/2+30,i-2],"#2a2420"),We(e,n/2,i-8,24,6,t?"#ff9a3a":"#4a443d"),Ge(e,[n/2-16,i-10,n/2+14,i-14],"#6b4a2e",6),Ge(e,[n/2-12,i-15,n/2+16,i-8],"#5e3f26",6)}}De("fireplace",{w:140,h:150,draw:dm(!0)});De("fireplace_out",{w:140,h:150,draw:dm(!1)});function hm(t){return(e,n,i)=>{const r=n/2,s=[[r-20,34],[r,26],[r+20,34]];if(!t){We(e,r,i-6,16,5,"#b8733f"),Ge(e,[r,i-6,r,46],"#c47a3f",5),Ge(e,[r-20,46,r-20,50,r+20,50,r+20,46],"#c47a3f",4);for(const[o,a]of s)pe(e,[o-4,a,o+4,a,o+4,a+14,o-4,a+14],"#f2ead6")}for(const[o,a]of s)um(e,o,a,5)}}De("candelabra",{w:60,h:110,draw:hm(!1)});De("candelabra_glow",{w:60,h:110,draw:hm(!0)});sm("candelabra_glow");function pm(t){return(e,n)=>{const i=n/2;t||(Ge(e,[i-10,70,i,62,i+10,70],"#3a3530",4),Ge(e,[i,40,i,78],"#6b4a2e",7),We(e,i,40,7,6,"#4a3220")),um(e,i,38,9)}}De("wall_torch",{w:40,h:120,draw:pm(!1)});De("wall_torch_glow",{w:40,h:120,draw:pm(!0)});sm("wall_torch_glow");const _i="#8d867a",pr="#a8a194",$a="#6e685f",Ea="#4b5058",Ta="#7b828c",no="#33373d";De("anvil",{w:150,h:120,draw(t,e,n){pe(t,[44,n-2,48,66,102,66,106,n-2],mt),We(t,75,66,28,8,"#b48a58");for(const i of[56,74,92])Ge(t,[i,72,i+2,n-6],"#5e3f26",2);pe(t,[58,62,62,48,90,48,94,62],no),pe(t,[20,30,116,30,112,50,50,50,32,42],Ea),pe(t,[116,30,132,32,128,44,112,50],Ea),pe(t,[20,30,116,30,114,35,26,35],Ta),Ge(t,[118,84,136,n-6],fn,6),pe(t,[108,74,128,72,130,84,110,86],no)}});De("loom",{w:160,h:150,draw(t,e,n){for(const i of[18,e-28])pe(t,[i,10,i+10,10,i+10,n-2,i,n-2],mt);pe(t,[10,10,e-10,10,e-10,22,10,22],fn),pe(t,[24,96,e-24,96,e-24,112,24,112],fn),pe(t,[30,70,e-30,70,e-30,96,30,96],"#d9c7a0");for(let i=74;i<96;i+=5)Ge(t,[30,i,e-30,i],"#c2ad84",1.5);for(let i=34;i<e-30;i+=6)Ge(t,[i,22,i,70],"#efe3c6",1.5);pe(t,[28,54,e-28,54,e-28,60,28,60],Wf),pe(t,[24,118,e-24,118,e-24,128,24,128],mt)}});De("tannery",{w:170,h:140,draw(t,e,n){for(const i of[14,92])Ge(t,[i,n-2,i+6,16],mt,7);Ge(t,[10,22,100,22],fn,7),pe(t,[24,28,88,28,92,50,84,82,56,92,28,82,20,50],"#b07a4a"),pe(t,[34,36,78,36,80,50,74,74,54,80,36,74,30,50],"#c48c58");for(const[i,r]of[[24,28],[88,28],[20,50],[92,50]])Ge(t,[i,r,i+(i<50?-6:6),r-6],"#d9c7a0",2);pe(t,[104,84,164,84,158,n-4,110,n-4],"#8a6238");for(const i of[96,120])Ge(t,[106,i,162,i],no,4);We(t,134,84,30,8,"#5e3f26"),We(t,134,84,24,5,"#7a5a34")}});De("mason_table",{w:160,h:130,draw(t,e,n){for(const i of[18,e-30])pe(t,[i,70,i+12,70,i+12,n-2,i,n-2],mt);pe(t,[8,60,e-8,60,e-4,76,4,76],fn),pe(t,[24,30,78,26,82,60,22,60],_i),pe(t,[24,30,78,26,76,34,26,36],pr),Ge(t,[54,30,50,58],$a,2);for(let i=0;i<3;i++)for(let r=0;r<2-(i===2?1:0);r++){const s=96+r*26+(i%2?13:0),o=46-i*14;pe(t,[s,o,s+24,o,s+24,o+13,s,o+13],["#a39c8f","#968f83","#aaa395"][(i+r)%3])}Ge(t,[36,18,50,2],Ta,4),Ge(t,[64,12,86,4],fn,5),pe(t,[56,4,66,2,70,18,60,20],mt)}});De("armor_stand",{w:110,h:140,draw(t,e,n){const i=e/2;We(t,i,n-8,30,8,mt),Ge(t,[i,n-8,i,70],fn,8),We(t,i,92,42,30,Ea),We(t,i-10,84,22,14,Ta),pe(t,[i-42,96,i+42,96,i+40,104,i-40,104],"#7a5232");for(const r of[-28,0,28])We(t,i+r,100,3,3,"#d8b237");We(t,i,52,30,26,Ea),pe(t,[i-30,52,i+30,52,i+30,62,i-30,62],no),We(t,i-10,42,12,8,Ta),pe(t,[i-3,52,i+3,52,i+2,70,i-2,70],no),pe(t,[i-4,28,i+4,28,i+8,4,i-8,6],"#a8323a")}});De("item_cloth",{w:64,h:64,draw(t){pe(t,[8,22,50,14,58,42,14,52],"#e2d2ab");for(let e=0;e<6;e++)Ge(t,[12+e*7,20-e*1.2,18+e*7,50-e*1.5],"#cbb88e",1.5);pe(t,[14,52,58,42,58,48,16,58],"#c9b58a")}});De("item_leather",{w:64,h:64,draw(t){pe(t,[10,18,26,10,40,14,56,10,54,30,58,48,40,54,26,58,8,50,12,32],"#a86f3f"),pe(t,[18,22,30,16,42,20,48,30,46,44,30,48,18,42],"#bd8350")}});De("item_stone_brick",{w:64,h:64,draw(t){pe(t,[6,30,40,24,58,32,24,40],pr),pe(t,[6,30,24,40,24,56,6,46],$a),pe(t,[24,40,58,32,58,48,24,56],_i),Ge(t,[30,46,52,41],"#7d776d",2)}});function qa(t,e,n,i){const r=i?"#4a3220":"#6b4a2e",s=i?"#5e4129":"#86603c";pe(t,[4,n-4,12,n-22,e-12,n-22,e-4,n-4],r);for(let o=0;o<4;o++){const a=n-20+o*4.5;Ge(t,[14+o*2,a,e-14-o*2,a],s,3)}if(i)for(const o of[24,52,80])We(t,o,n-12,5,2,"rgba(160,200,230,0.5)")}function po(t,e){return(n,i,r)=>{n.save(),n.translate(0,r-30),qa(n,i,30,e),n.restore();const s=r-14,o=t===3?["#d9b24a","#c9a03c","#e3c25e"]:["#6f9a44","#5f8a3a","#7fae4f"],a=t===1?14:t===2?40:58;for(let c=0;c<9;c++){const l=16+c*((i-32)/8),f=c*5%3-1,u=s-a+c*7%3*4;Ge(n,[l,s,l+f*4,u],o[c%3],t===1?3:2.5),t>=2&&Ge(n,[l,s-a*.4,l-6,s-a*.55],o[(c+1)%3],2),t===3&&We(n,l+f*4,u-6,3.5,9,"#e8c766")}}}De("farmland",{w:110,h:30,draw:(t,e,n)=>qa(t,e,n,!1)});De("farmland_wet",{w:110,h:30,draw:(t,e,n)=>qa(t,e,n,!0)});De("wheat_1",{w:110,h:46,draw:po(1,!1)});De("wheat_1_wet",{w:110,h:46,draw:po(1,!0)});De("wheat_2",{w:110,h:70,draw:po(2,!1)});De("wheat_2_wet",{w:110,h:70,draw:po(2,!0)});De("wheat_ripe",{w:110,h:96,draw:po(3,!1)});De("wheat_stubble",{w:110,h:34,draw(t,e,n){qa(t,e,n,!1);for(let i=0;i<9;i++)Ge(t,[16+i*((e-32)/8),n-12,16+i*((e-32)/8),n-22],"#c9a03c",2.5)}});De("item_hoe",{w:64,h:64,draw(t){Ge(t,[16,58,44,10],mt,7),Ge(t,[18,54,42,14],"#8a6238",3),pe(t,[36,8,58,14,56,22,40,18],_i),pe(t,[36,8,58,14,57,17,38,12],pr),Ge(t,[40,12,46,18],"#b48a58",4)}});De("item_wheat_seeds",{w:64,h:64,draw(t){for(const[e,n]of[[22,30],[34,24],[44,34],[28,42],[40,46],[18,44],[50,24]])We(t,e,n,4.5,7,"#d9b24a")}});De("item_wheat",{w:64,h:64,draw(t){for(const e of[14,32,50]){Ge(t,[32,60,e,16],"#c9a03c",3);for(let n=0;n<4;n++)We(t,e+(32-e)*.08*n,14+n*6,4,6,"#e3c25e")}Ge(t,[24,44,40,44],"#a8323a",4)}});function mm(t){return e=>{e.strokeStyle="#3a3530",e.lineWidth=3,e.beginPath(),e.arc(32,26,18,Math.PI,0),e.stroke(),pe(e,[12,24,52,24,46,58,18,58],"#9a6a3c");for(const n of[32,50])Ge(e,[13,n,51,n],"#6e685f",4);We(e,32,24,20,6,t?"#5b9bd5":"#5e3f26"),t&&We(e,26,23,7,2,"#a8d4f5")}}De("item_bucket",{w:64,h:64,draw:mm(!1)});De("item_water_bucket",{w:64,h:64,draw:mm(!0)});De("well",{w:160,h:170,draw(t,e,n){const i=e/2;for(const r of[i-52,i+44])pe(t,[r,40,r+8,40,r+8,n-40,r,n-40],mt);pe(t,[i-66,44,i,6,i+66,44,i+58,50,i,18,i-58,50],"#a9512f"),Ge(t,[i-52,64,i+52,64],fn,6),Ge(t,[i,64,i,96],"#c9b58a",2),pe(t,[i-8,96,i+8,96,i+6,110,i-6,110],"#9a6a3c"),pe(t,[i-62,n-50,i+62,n-50,i+62,n-4,i-62,n-4],_i);for(let r=0;r<3;r++)for(let s=0;s<5;s++){const o=i-60+s*25+(r%2?12:0),a=n-48+r*14;o+22>i+62||pe(t,[o,a,o+22,a,o+22,a+11,o,a+11],["#a39c8f","#968f83","#aaa395"][(r+s)%3])}We(t,i,n-50,62,10,pr),We(t,i,n-50,50,6,"#2b3a48")}});De("scarecrow",{w:100,h:160,draw(t,e,n){const i=e/2;Ge(t,[i,n-2,i,30],mt,7),Ge(t,[8,62,e-8,62],mt,6),pe(t,[i-26,52,i+26,52,i+22,112,i-22,112],"#7a6aa0"),pe(t,[i+4,70,i+18,70,i+18,84,i+4,84],"#c98b4a");for(const r of[-1,1])Ge(t,[i+r*26,60,i+r*44,70],"#d9b24a",4);We(t,i,38,17,17,"#e2c98f"),We(t,i-6,36,2.5,2.5,"#2a2420"),We(t,i+6,36,2.5,2.5,"#2a2420"),Ge(t,[i-6,45,i+6,45],"#2a2420",2),pe(t,[i-30,26,i+30,26,i+14,20,i+8,4,i-8,4,i-14,20],"#a8843f")}});De("wheelbarrow",{w:130,h:90,draw(t,e,n){Ge(t,[70,50,122,30],mt,5),Ge(t,[70,58,124,40],mt,5),pe(t,[14,30,92,30,84,60,26,60],"#a4784a"),pe(t,[14,30,92,30,90,36,16,36],"#c09060"),Ge(t,[86,60,92,n-4],mt,5),We(t,30,n-18,15,15,mt),We(t,30,n-18,6,6,"#6e685f")}});De("market_stall",{w:150,h:160,draw(t,e,n){for(const i of[10,e-18])pe(t,[i,30,i+8,30,i+8,n-2,i,n-2],mt);for(let i=0;i<7;i++)pe(t,[4+i*20.3,18,24.3+i*20.3,18,24.3+i*20.3,46,4+i*20.3,46],i%2?"#f1ead8":"#b8343c");for(let i=0;i<7;i++)We(t,14+i*20.3,46,10,6,i%2?"#f1ead8":"#b8343c");pe(t,[12,96,e-12,96,e-12,n-4,12,n-4],"#a4784a"),pe(t,[6,90,e-6,90,e-6,100,6,100],fn);for(const[i,r]of[[40,"#c94a3a"],[60,"#e3c25e"],[86,"#6f9a44"],[108,"#c94a3a"]])We(t,i,84,9,8,r)}});De("statue",{w:120,h:170,draw(t,e,n){const i=e/2;pe(t,[i-40,n-4,i-40,n-44,i+40,n-44,i+40,n-4],$a),pe(t,[i-46,n-44,i+46,n-44,i+42,n-54,i-42,n-54],_i),We(t,i,n-92,40,38,"#a8a194"),We(t,i-14,n-106,14,10,"#bdb6a8"),We(t,i-12,n-92,5,7,"#6e685f"),We(t,i+12,n-92,5,7,"#6e685f"),pe(t,[i-20,n-128,i-14,n-146,i-4,n-132,i+4,n-150,i+12,n-132,i+20,n-146,i+22,n-126],"#bdb6a8")}});De("fountain",{w:200,h:150,draw(t,e,n){const i=e/2;We(t,i,n-26,92,24,$a),pe(t,[i-92,n-26,i-88,n-48,i+88,n-48,i+92,n-26],_i),We(t,i,n-48,88,20,pr),We(t,i,n-48,76,14,"#4f8fc0"),We(t,i-20,n-52,30,5,"#8cc4ea"),pe(t,[i-8,n-50,i+8,n-50,i+6,n-100,i-6,n-100],_i),We(t,i,n-100,26,8,pr),We(t,i,n-100,20,5,"#4f8fc0"),Ge(t,[i,n-104,i,n-134],"#bfe2f7",5),t.strokeStyle="#9fd0f0",t.lineWidth=3;for(const r of[-1,1])t.beginPath(),t.moveTo(i,n-132),t.quadraticCurveTo(i+r*30,n-140,i+r*40,n-58),t.stroke()}});for(const t of Vf)for(const e of vy)De(Kr(t,e),{w:90,h:180,draw(n,i,r){const[s,o]=xy(e),a=i/2;if(Ge(n,[a,r-2,a,8],mt,6),We(n,a,8,5,5,"#d8b237"),Ge(n,[a-32,22,a+32,22],fn,5),pe(n,[a-28,24,a+28,24,a+28,104,a,120,a-28,104],s),pe(n,[a-28,24,a+28,24,a+28,30,a-28,30],o),Ge(n,[a-28,104,a,120,a+28,104],o,4),t==="cross")pe(n,[a-5,34,a+5,34,a+5,106,a-5,106],o),pe(n,[a-24,58,a+24,58,a+24,68,a-24,68],o);else if(t==="slime")pe(n,[a-16,84,a-16,68,a-12,56,a,50,a+12,56,a+16,68,a+16,84],o),We(n,a-6,68,3,4,s),We(n,a+6,68,3,4,s);else if(t==="star"){const c=[];for(let l=0;l<10;l++){const f=-Math.PI/2+l*Math.PI/5,u=l%2?8:19;c.push(a+Math.cos(f)*u,68+Math.sin(f)*u)}pe(n,c,o)}}});De("tower",{w:110,h:150,draw(t,e,n){pe(t,[14,36,e-14,36,e-14,n-2,14,n-2],_i);for(let i=0;i<6;i++)for(let r=0;r<4;r++){const s=16+r*22+(i%2?11:0),o=42+i*18;s+19>e-14||pe(t,[s,o,s+19,o,s+19,o+15,s,o+15],["#a39c8f","#968f83","#aaa395"][(i+r)%3])}pe(t,[8,28,e-8,28,e-8,38,8,38],pr);for(const i of[8,46,e-32])pe(t,[i,6,i+24,6,i+24,30,i,30],_i);pe(t,[e/2-3,66,e/2+3,66,e/2+3,92,e/2-3,92],"#2a2420")}});const ur="#1e150e";function He(t,e,n,i,r,s){t.fillStyle=s,t.beginPath(),t.ellipse(e,n,i,r,0,0,Math.PI*2),t.fill()}function it(t,e,n,i){t.strokeStyle=n,t.lineWidth=i,t.lineCap="round",t.lineJoin="round",t.beginPath(),t.moveTo(e[0],e[1]);for(let r=2;r<e.length;r+=2)t.lineTo(e[r],e[r+1]);t.stroke()}function Jl(t,e,n,i,r,s=!1){s&&He(t,e,n,32*i,28*i,"#d9a640"),He(t,e,n,30*i,26*i,s?"#f6dcc0":"#f0d2b0"),s||He(t,e+8*i,n+6*i,18*i,16*i,"#e6c09c");for(const o of[-1,1])He(t,e+o*12*i,n-5*i,6*i,4.5*i,r),it(t,[e+o*19*i,n-13*i,e+o*6*i,n-14*i],"#5a3a22",3*i),He(t,e+o*20*i,n+6*i,5*i,3*i,"#e88a8a");it(t,[e,n-2*i,e+3*i,n+6*i,e-1*i,n+7*i],"#b48a68",2.5*i),t.fillStyle="#5a3a22";for(const o of[-1,1])t.beginPath(),t.ellipse(e+o*8*i,n+12*i,9*i,3.5*i,o*.25,0,Math.PI*2),t.fill(),He(t,e+o*17*i,n+9*i,3*i,3*i,"#5a3a22");it(t,[e-30*i,n-4*i,e-38*i,n-2*i],"#c9b38a",2*i),it(t,[e+30*i,n-4*i,e+38*i,n-2*i],"#c9b38a",2*i)}for(const t of[!1,!0])De(t?"vs_masked_painted":"vs_masked",{w:120,h:112,draw(e,n,i){ca(e,n,i,!1),Jl(e,n/2,i-52,1,ur,t);for(const r of[-1,1])He(e,n/2+r*12-1.5,i-59,1.8,1.8,"#fff")}}),De(t?"item_painted_mask":"item_crude_mask",{w:90,h:70,draw(e,n,i){Jl(e,n/2,i-34,1.1,"#3b2a1e",t)}});const Qd="#f0c9a0",eh="#4b95ec",eM="#2f6fcc",Aa={servant:{body:"#8a6a48",trim:"#6b4f33",legs:"#4a3a2a",hat:(t,e,n)=>{He(t,e,n+4,17,8,"#6b4f33")}},cook:{body:"#f2efe6",trim:"#c9c3b2",legs:"#5a4a3a",apron:!0,hat:(t,e,n)=>{He(t,e,n-10,15,14,"#ffffff"),He(t,e-9,n-4,8,8,"#ffffff"),He(t,e+9,n-4,8,8,"#ffffff"),t.fillStyle="#ece7da",t.fillRect(e-14,n-2,28,9)}},noble:{body:"#6e3c8c",trim:"#e0b84a",legs:"#3a2440",cloak:"#a8344a",hat:(t,e,n)=>{He(t,e,n+2,22,7,"#2e1f38"),He(t,e,n-4,14,9,"#2e1f38"),it(t,[e+6,n-8,e+24,n-24],"#f3e6c0",4)}},guard:{body:"#8d939a",trim:"#5f666e",legs:"#3d4248",hat:(t,e,n)=>{t.fillStyle="#7d848b",t.beginPath(),t.ellipse(e,n+8,17,15,0,Math.PI,2*Math.PI),t.fill(),t.fillRect(e-18,n+6,36,5),it(t,[e,n-8,e,n+6],"#5f666e",3)}},hunter:{body:"#3f5a36",trim:"#2c3f26",legs:"#2a2a2a",cloak:"#26341f",hat:(t,e,n)=>{t.fillStyle="#26341f",t.beginPath(),t.moveTo(e-20,n+22),t.quadraticCurveTo(e-20,n-10,e+4,n-12),t.quadraticCurveTo(e+22,n-6,e+20,n+22),t.closePath(),t.fill()}}};function Ql(t,e,n,i,r,s){var f;const o=e/2,a=n-4,c=r==="skin"?Qd:eh;i.cloak&&(t.fillStyle=i.cloak,t.beginPath(),t.moveTo(o-24,70),t.lineTo(o+24,70),t.lineTo(o+30,a-18),t.lineTo(o-30,a-18),t.closePath(),t.fill());for(const u of[-1,1])it(t,[o+u*9,a-40,o+u*10,a-8],i.legs,11),He(t,o+u*12,a-5,9,5,"#2b2118");t.fillStyle=i.body,t.beginPath(),t.moveTo(o-20,66),t.lineTo(o+20,66),t.lineTo(o+27,a-34),t.lineTo(o-27,a-34),t.closePath(),t.fill(),t.fillStyle=i.trim,t.fillRect(o-27,a-40,54,7),t.fillRect(o-3,68,6,a-108),i.apron&&(t.fillStyle="#ffffff",t.fillRect(o-15,86,30,a-122),it(t,[o-15,86,o-10,70],"#e0dccf",3),it(t,[o+15,86,o+10,70],"#e0dccf",3));for(const u of[-1,1])it(t,[o+u*19,72,o+u*27,108],i.body,10),He(t,o+u*28,113,6.5,6.5,c);const l=46;if(r==="skin"){He(t,o,l,17,19,Qd);for(const u of[-1,1])He(t,o+u*6,l-2,2.6,3,ur);He(t,o+9,l+6,4,2.5,"#e8a090"),He(t,o-9,l+6,4,2.5,"#e8a090"),it(t,[o-4,l+9,o+4,l+9],"#8a5a40",2)}else if(He(t,o,l+2,21,21,eh),He(t,o+6,l+8,13,11,eM),He(t,o-9,l-8,5,3,"#bfe0ff"),r==="jelly"){for(const u of[-1,1])He(t,o+u*7,l,4,5.5,ur);He(t,o-8,l-2,1.6,1.8,"#fff"),He(t,o+6,l-2,1.6,1.8,"#fff")}else Jl(t,o,l+2,.62,ur,r==="painted");(f=i.hat)==null||f.call(i,t,o,l-20),s==null||s(t,o)}for(const t of["servant","cook","noble","guard"]){De(`vs_${t}`,{w:100,h:170,draw:(e,n,i)=>Ql(e,n,i,Aa[t],"skin")});for(const e of["jelly","crude","painted"])De(`vs_${t}_${e}`,{w:100,h:170,draw:(n,i,r)=>Ql(n,i,r,Aa[t],e)})}De("vs_hunter",{w:110,h:180,draw(t,e,n){Ql(t,e,n-6,Aa.hunter,"skin",(i,r)=>{it(i,[r+30,116,r+40,56],"#6b4a2e",6),He(i,r+41,50,9,12,"#f0a030"),He(i,r+41,54,5,7,"#fff0a0")})}});const Vc=64;function _s(t,e){De(t,{w:Vc,h:Vc,draw:n=>e(n,Vc/2)})}const Yo=["#b8783a","#c8ccd2","#e8c040"];["bronze","silver","gold"].forEach((t,e)=>_s(`item_key_${t}`,(n,i)=>{n.strokeStyle=Yo[e],n.lineWidth=6,n.beginPath(),n.arc(i-12,i,10,0,Math.PI*2),n.stroke(),it(n,[i-2,i,i+22,i],Yo[e],6),it(n,[i+14,i,i+14,i+9],Yo[e],5),it(n,[i+21,i,i+21,i+8],Yo[e],5)}));_s("item_crown",(t,e)=>{t.fillStyle="#e8c040",t.beginPath(),t.moveTo(e-22,e+14),t.lineTo(e-24,e-12),t.lineTo(e-11,e+2),t.lineTo(e,e-18),t.lineTo(e+11,e+2),t.lineTo(e+24,e-12),t.lineTo(e+22,e+14),t.closePath(),t.fill(),He(t,e,e+6,4,4,"#c8344a"),He(t,e-13,e+8,3,3,"#3a7fd0"),He(t,e+13,e+8,3,3,"#3a9a50")});_s("item_sceptre",(t,e)=>{it(t,[e-18,e+22,e+12,e-10],"#c9a040",6),He(t,e+15,e-14,9,9,"#c8344a"),He(t,e+12,e-17,3,3,"#ffd0d8")});_s("item_seal",(t,e)=>{He(t,e,e+6,18,12,"#b8343c"),He(t,e,e+4,11,7,"#d4484e"),it(t,[e,e-4,e,e-22],"#6b4a2e",7),He(t,e,e-22,6,5,"#6b4a2e")});_s("item_lockpick",(t,e)=>{it(t,[e-20,e+16,e+10,e-10],"#7a5434",6),it(t,[e+10,e-10,e+20,e-14,e+22,e-6],"#8d867a",5)});_s("item_bait",(t,e)=>{He(t,e,e+12,22,8,"#e0e0e8"),t.fillStyle="#f0c060",t.beginPath(),t.moveTo(e-16,e+10),t.lineTo(e-12,e-10),t.quadraticCurveTo(e,e-18,e+12,e-10),t.lineTo(e+16,e+10),t.closePath(),t.fill(),t.fillStyle="#7a3a1a",t.beginPath(),t.ellipse(e,e-11,13,5,0,0,Math.PI*2),t.fill(),He(t,e,e-18,4,4,"#d4343c")});De("vs_throne",{w:120,h:170,draw(t,e,n){const i=e/2;t.fillStyle="#c9a040",t.fillRect(i-34,20,68,n-50),t.fillStyle="#a8344a",t.fillRect(i-24,32,48,n-80),He(t,i,18,16,14,"#e8c040"),He(t,i,14,6,6,"#c8344a"),t.fillStyle="#c9a040",t.fillRect(i-46,n-70,92,22),t.fillStyle="#a8344a",t.fillRect(i-40,n-76,80,10);for(const r of[-1,1])t.fillRect(i+r*38-5,n-50,10,46);t.fillStyle="#c9a040";for(const r of[-1,1])t.fillRect(i+r*38-5,n-50,10,46)}});De("vs_bell",{w:100,h:150,draw(t,e,n){const i=e/2;for(const r of[-1,1])it(t,[i+r*32,n-4,i+r*26,18],"#6b4a2e",8);it(t,[i-34,20,i+34,20],"#5b3b22",9),t.fillStyle="#c9a040",t.beginPath(),t.moveTo(i-8,26),t.quadraticCurveTo(i-22,30,i-26,76),t.lineTo(i+26,76),t.quadraticCurveTo(i+22,30,i+8,26),t.closePath(),t.fill(),He(t,i,78,6,5,"#8a6a20"),it(t,[i+14,30,i+20,70],"#e8d080",3)}});["guard","cook","noble"].forEach(t=>De(`vs_rack_${t}`,{w:100,h:150,draw(e,n,i){var o;const r=n/2,s=Aa[t];it(e,[r,i-6,r,14],"#6b4a2e",6),it(e,[r-22,i-4,r+22,i-4],"#5b3b22",7),it(e,[r-24,22,r+24,22],"#6b4a2e",5),e.fillStyle=s.body,e.beginPath(),e.moveTo(r-18,28),e.lineTo(r+18,28),e.lineTo(r+26,96),e.lineTo(r-26,96),e.closePath(),e.fill(),e.fillStyle=s.trim,e.fillRect(r-26,90,52,6),s.apron&&(e.fillStyle="#ffffff",e.fillRect(r-13,44,26,46)),(o=s.hat)==null||o.call(s,e,r,-4)}}));De("vs_torch",{w:40,h:110,draw(t,e,n){it(t,[e/2,n-4,e/2,26],"#6b4a2e",7),t.fillStyle="#3a3330",t.fillRect(e/2-9,18,18,12)}});De("vs_goo",{w:60,h:24,draw(t,e,n){He(t,e/2,n/2,26,8,"#7fc0ff"),He(t,e/2+8,n/2+2,10,4,"#4b95ec")}});function _m(t,e,n,i,r,s){const o=e/2,a=n-12;He(t,o,a,54,13,i),He(t,o+22,a+3,22,8,r),He(t,o-30,a+4,12,6,i),He(t,o-18,a-4,10,3,"#bfe0ff");for(const c of[-11,11])s?(it(t,[o+c-5,a-12,o+c+5,a-4],ur,3.5),it(t,[o+c+5,a-12,o+c-5,a-4],ur,3.5)):(He(t,o+c,a-9,6,8,ur),He(t,o+c-2,a-12,2.4,2.6,"#fff"))}De("vs_puddle",{w:120,h:50,draw:(t,e,n)=>_m(t,e,n,"#4b95ec","#2f6fcc",!1)});De("vs_ghost",{w:120,h:50,draw:(t,e,n)=>_m(t,e,n,"#b9c8d8","#9aaabb",!0)});const Wc={x:.43,y:1.55};De("vs_cage",{w:150,h:190,draw(t,e,n){const i=e/2-10,r=40,s=n-18;it(t,[e-18,n-4,e-18,34],"#5b3b22",7),t.fillStyle="#3a3330",t.beginPath(),t.moveTo(e-32,34),t.lineTo(e-4,34),t.lineTo(e-12,46),t.lineTo(e-24,46),t.closePath(),t.fill(),He(t,i,s,54,12,"#8d867a"),He(t,i,s-4,50,9,"#a39c8f"),t.strokeStyle="#3a3330",t.lineWidth=6,t.beginPath(),t.ellipse(i,r+22,46,22,0,Math.PI,2*Math.PI),t.stroke();for(let o=-3;o<=3;o++){const a=i+o*14,c=r+22-Math.sqrt(Math.max(0,1-(o*14/46)**2))*22;it(t,[a,c,a,s-6],o%2?"#4a4440":"#3a3330",5)}it(t,[i-46,r+22,i+46,r+22],"#3a3330",6),it(t,[i-48,s-10,i+48,s-10],"#3a3330",7),it(t,[i,r-2,i,r-16],"#3a3330",5),He(t,i,r-18,6,6,"#3a3330")}});const gi=20,tM=300,yt=t=>Math.round(t*gi),Xt=8,nM=[1e3,707,0,-707,-1e3,-707,0,707,0],iM=[0,707,1e3,707,0,-707,-1e3,-707,0],Ya=t=>Math.round(t*1e3/gi),rM=Ya(4.5),sM=Ya(4),oM=Ya(6),aM=Ya(1.6),Ps=280,Ot=0,St=1,Ft=2,ef=3,Wn=0,Jr=1,la=2,cM=1,tf=2,lM=yt(15),nf=14,gm=[10,20,30,60],th=1,fM=2,Xc=3,uM=4,an=5,Qr=6,fa=7,nh=8,vm=9,$c=10,dM=13,hM=14,pM=15,Ra=[dM,hM,pM],Xf=3,js=[{out:an,need:[[th,1],[fM,1],[Xc,1]]},{out:Qr,need:[[an,1],[Xc,2]]},{out:fa,need:[[uM,1],[th,1]]},{out:vm,need:[[Xc,2]]}],$f=["slippery","deep_pocket","cool","discreet","quick","cheeky","dry_goo","locksmith"],qf=["nose","torchbearer","strong_arm","lungs","bell_ringer","watchman"],mM=yt(1.5),_M=yt(3),gM=yt(2),vM=yt(1),qc=1800,jo=1300,Ko=1600,es=yt(10),xM=yt(30),rf=4*es,bM=yt(3),Yf=3,ih=yt(20),yM=3e3,Hs=1e3,rh=7,MM=3,ua=1e3,xm=yt(5),SM=yt(3),Yc=yt(30),wM=10,sf=yt(5),EM=yt(3),TM=yt(20),sh=yt(60),AM=yt(60),RM=yt(10),jc=1e3,Kc=2e3,ai=0,Sn=1,Gn={$:"UInt",size:32},tr={$:"Struct",fields:{pid:Gn}},CM={$:"Union",variants:{join:{$:"Struct",fields:{pid:Gn,name:{$:"String"}}},team:{$:"Struct",fields:{pid:Gn,r:{$:"UInt",size:2}}},start:{$:"Struct",fields:{pid:Gn,mins:{$:"UInt",size:8}}},lobby:tr,leave:tr,here:tr,door:tr,act:tr,melt:tr,torch:tr,dir:{$:"Struct",fields:{pid:Gn,d:{$:"UInt",size:4}}},run:{$:"Struct",fields:{pid:Gn,on:{$:"UInt",size:1}}},item:{$:"Struct",fields:{pid:Gn,slot:{$:"UInt",size:2}}},drop:{$:"Struct",fields:{pid:Gn,slot:{$:"UInt",size:2}}},craft:{$:"Struct",fields:{pid:Gn,r:{$:"UInt",size:3}}},role:{$:"Struct",fields:{pid:Gn,r:{$:"UInt",size:2}}}}};function ii(...t){let e=2654435769;for(const n of t)e=Math.imul(e^(n|0),2246822507),e^=e>>>13,e=Math.imul(e,3266489909),e^=e>>>16;return e>>>0}function bm(t){return{tick:0,players:{},doors:t.doors.map(()=>0),locks:t.doors.map(e=>e.lock),items:[],spots:[],torches:[],trail:[],alerts:[],npcs:[],delivered:0,bellUntil:0,phase:Wn,started:0,length:0,winner:0,ended:0,order:[]}}const Ci=(t,e)=>t.role!==Ft&&!t.by&&t.cage<0&&t.hp>0&&e>=t.reformEnd&&e>=t.stunUntil,di=t=>t.order[0]??0,Zc=(t,e)=>Object.values(t.players).filter(n=>n.role===e).length,Br=(t,e,n,i)=>(t-n)*(t-n)+(e-i)*(e-i),ri=(t,e,n,i,r)=>Br(t,e,n,i)<=r*r,zt=(t,e)=>t.perks.some(n=>(t.role===St?qf:$f)[n]===e),Gr=t=>Yf+(zt(t,"torchbearer")?1:0),of=t=>zt(t,"lungs")?sf*3>>1:sf,ym=t=>t.phase===Jr&&t.tick>=t.started+Math.floor(t.length*5/6),PM=t=>t.phase===Jr?Math.max(0,t.started+t.length-t.tick):0;function IM(t){return t.replace(/[\u0000-\u001f]/g,"").trim().slice(0,nf)||"Slime"}function oh(t,e){return{name:t,seen:e,x:0,z:0,d:Xt,role:Ot,act:-1,actStart:0,actEnd:0,form:ai,reformEnd:0,mask:0,outfit:0,bag:[0,0,0],melt:0,sus:0,trailUntil:0,run:0,stam:sf,held:0,charges:Yf,nextCharge:0,bellReady:0,stunUntil:0,by:0,cage:-1,hp:rf,burnTo:rf,nextBurn:0,perks:[],used:0}}const LM=t=>t.bag.filter(e=>e).length,Zo=(t,e)=>t.bag.includes(e);function Jo(t,e){const n=t.indexOf(0);return n<0?null:t.map((i,r)=>r===n?e:i)}function Jc(t,e){const n=t.indexOf(e);return n<0?t:t.map((i,r)=>r===n?0:i)}function DM(t){const e=t.size;function n(m,w,y,E=!1){const M=Ps;for(const[x,g]of[[-M,-M],[M,-M],[-M,M],[M,M]]){const S=Math.floor((w+x)/1e3),P=Math.floor((y+g)/1e3);if(S<0||P<0||S>=e||P>=e)return!0;const F=P*e+S;if(t.solid[F])return!0;const B=t.doorAt[F];if(B&&!m.doors[B-1]&&!E)return!0}return!1}function i(m,w,y){for(const E in m.players){const M=m.players[E];if(M.role!==Ft&&M.x+Ps>w*1e3&&M.x-Ps<w*1e3+1e3&&M.z+Ps>y*1e3&&M.z-Ps<y*1e3+1e3)return!0}return!1}function r(m){let w=-1,y=qc*qc+1;return t.doors.forEach((E,M)=>{const x=Br(E.tx*1e3+500,E.tz*1e3+500,m.x,m.z);x<y&&(y=x,w=M)}),w}const s=new globalThis.Map;function o(m){let w=s.get(m);if(w)return w;w=new Int16Array(e*e).fill(-1);const y=[m];w[m]=0;for(let E=0;E<y.length;E++){const M=y[E],x=M%e,g=M/e|0;for(const[S,P]of[[1,0],[-1,0],[0,1],[0,-1]]){const F=x+S,B=g+P;if(F<0||B<0||F>=e||B>=e)continue;const D=B*e+F;w[D]>=0||t.solid[D]||(w[D]=w[M]+1,y.push(D))}}return s.set(m,w),w}function a(m,w,y){for(let E=0;E<m.torches.length;E+=3)if(ri(w,y,m.torches[E],m.torches[E+1],yM))return!0;for(const E in m.players){const M=m.players[E];if(M.cage>=0&&ri(w,y,t.cages[M.cage].x,t.cages[M.cage].z,2e3))return!0}return!1}const c=m=>{for(const w in m.players)if(m.players[w].role===St)return m.players[w]};function l(m){const w=m.tick+1;if(m.phase===Wn)for(const J in m.players)w-m.players[J].seen>lM&&(m=ah(m,Number(J)));let y=m.players,E=m.doors,M=m.locks,x=m.items,g=m.trail,S=m.alerts,P=m.npcs,F=m.spots;const B=(J,O)=>{y===m.players&&(y={...y}),y[J]=O},D=m.phase===Jr,U=c(m),ae=U&&zt(U,"nose")?Yc*2:Yc;for(const J in m.players){let O=y[J];if(O.role===Ft)continue;if(O.act>=Kc)w>=O.actEnd&&B(J,O=u(O,O.act-Kc));else if(O.act>=jc){const ie=O.act-jc,ne=Object.keys(y).find(le=>y[le].cage===ie);if(!ne)B(J,O={...O,act:-1});else if(w>=O.actEnd){const le=y[ne];B(ne,{...le,cage:-1,burnTo:le.hp,x:O.x,z:O.z}),B(J,O={...O,act:-1})}}else if(O.act>=0){if(E[O.act]||w<m.bellUntil)B(J,O={...O,act:-1});else if(w>=O.actEnd){const ie=O.act;if(E=E.map((ne,le)=>le===ie?1:ne),M[ie]){const ne=$c+M[ie]-1;!Zo(O,ne)&&Zo(O,fa)&&(zt(O,"locksmith")&&!(O.used&2)?O={...O,used:O.used|2}:O={...O,bag:Jc(O.bag,fa)}),M=M.map((le,xe)=>xe===ie?0:le)}B(J,O={...O,act:-1})}}if(O.cage>=0){if(O.hp>O.burnTo){const ie=O.hp-1;B(J,O=ie>0?{...O,hp:ie,nextBurn:ie===O.burnTo?w+xM:O.nextBurn}:{...O,hp:0,cage:-1,form:Sn})}else w>=O.nextBurn&&B(J,O={...O,burnTo:Math.max(0,O.hp-es)});continue}if(O.role===St){const ne=O.run&&(!O.held||zt(O,"strong_arm"))&&O.d!==Xt&&O.stam>0?O.stam-1:w%2?Math.min(of(O),O.stam+1):O.stam;ne!==O.stam&&B(J,O={...O,stam:ne}),O.charges<Gr(O)&&w>=O.nextCharge&&B(J,O={...O,charges:O.charges+1,nextCharge:w+ih})}else if(O.hp>0&&!O.by&&D){const ie=a(m,O.x,O.z),ne=zt(O,"cool")?rh-2:rh,le=ie?Math.min(Hs,O.melt+ne):Math.max(0,O.melt-(w%2?MM:0)),xe=ie?w+(zt(O,"dry_goo")?yt(10):ae):O.trailUntil;if((le!==O.melt||xe!==O.trailUntil)&&B(J,O={...O,melt:le,trailUntil:xe}),O.melt>=Hs&&O.form===ai){const Se=f(O,x);x=Se.items,B(J,O=Se.p)}O.trailUntil>w&&O.d!==Xt&&w%wM===0&&(g=[...g,O.x,O.z,w])}if(O.d===Xt||!Ci(O,w))continue;let he;O.role===St?he=O.run&&(!O.held||zt(O,"strong_arm"))&&O.stam>0?oM:sM:(he=rM,zt(O,"quick")&&(he=he*110/100),O.form===Sn&&(he=he*60/100),O.melt>=Hs/2&&(he=he*80/100),D&&a(m,O.x,O.z)&&(he=he*60/100),he=Math.trunc(he));const ee=Math.trunc(nM[O.d]*he/1e3),X=Math.trunc(iM[O.d]*he/1e3),L=E===m.doors?m:{...m,doors:E},N=O.form===Sn;let q=O.x,W=O.z;n(L,q+ee,W+X,N)?(n(L,q+ee,W,N)||(q+=ee),n(L,q,W+X,N)||(W+=X)):(q+=ee,W+=X),(q!==O.x||W!==O.z)&&B(J,O={...O,x:q,z:W})}for(const J in y){const O=y[J];if(!O.by)continue;const he=y[O.by];!he||he.held!==Number(J)?B(J,{...O,by:0}):(he.x!==O.x||he.z!==O.z)&&B(J,{...O,x:he.x,z:he.z})}if(D){const J=[];for(let X=0;X<x.length;X+=3)x[X]===vm&&J.push(X);const O=U&&zt(U,"watchman")?6e3:4e3;let he=-1;P=P.map((X,L)=>{let N=X,q=-1,W=-1;for(const _e of J)if(ri(N.x,N.z,x[_e+1],x[_e+2],7e3)){W=_e,q=Math.floor(x[_e+2]/1e3)*e+Math.floor(x[_e+1]/1e3);break}if(W>=0&&ri(N.x,N.z,x[W+1],x[W+2],700))return N.set!==3||N.wait<w-1?{...N,wait:w+RM,say:w,set:3,line:ii(w,L)%5}:w>=N.wait?(he=W,{...N,set:0,wait:w}):N;if(q<0){if(w<N.wait)return N;if(Math.floor(N.z/1e3)*e+Math.floor(N.x/1e3)===N.goal){const I=ym(m)?t.hall:t.npcs[L].goals,T=I[ii(w,L,7)%I.length];return{...N,goal:T,wait:w+yt(3)+ii(w,L)%yt(6)}}q=N.goal}const ie=o(q),ne=Math.floor(N.x/1e3),le=Math.floor(N.z/1e3);let xe=ne,Se=le,Ne=ie[le*e+ne]<0?16384:ie[le*e+ne];for(const[_e,I]of[[1,0],[-1,0],[0,1],[0,-1]]){const T=ie[(le+I)*e+ne+_e];T>=0&&T<Ne&&(Ne=T,xe=ne+_e,Se=le+I)}const k=xe*1e3+500,Je=Se*1e3+500,Ce=k-N.x,Ue=Je-N.z,fe=Math.abs(Ce)+Math.abs(Ue);if(fe===0)return N;const Re=Math.min(aM,fe);return{...N,x:N.x+Math.trunc(Ce*Re/fe),z:N.z+Math.trunc(Ue*Re/fe)}}),he>=0&&(x=x.filter((X,L)=>L<he||L>=he+3));const ee={};P=P.map((X,L)=>{let N=X;for(const q in y){const W=y[q];if(W.role!==Ot||W.hp<=0||W.by||W.cage>=0||W.d===Xt)continue;const ie=zt(W,"discreet")?O>>1:O;let ne=0;W.form===Sn||!W.mask?ne=ri(N.x,N.z,W.x,W.z,ie)?40:0:W.outfit?ne=0:W.mask===an?ne=ri(N.x,N.z,W.x,W.z,2e3)?8:0:ne=ri(N.x,N.z,W.x,W.z,1500)?4:0,ne&&(ee[q]=(ee[q]??0)+ne,W.sus+ee[q]>=ua&&w>=N.cool&&(S=[...S,W.x,W.z,w],N={...N,say:w,set:W.form===Sn?2:0,line:ii(w,L,Number(q))%(W.form===Sn?5:25),cool:w+yt(10)},ee[q]=-ua))}return N});for(const X in y){const L=y[X];if(L.role!==Ot)continue;const N=ee[X]===void 0?Math.max(0,L.sus-(w%2?5:0)):Math.max(0,Math.min(ua,L.sus+ee[X]));N!==L.sus&&B(X,{...L,sus:N})}F.some(X=>X&&X<=w)&&(F=F.map(X=>X&&X<=w?0:X)),g.length&&g[2]<w-Yc*2&&(g=g.slice(3)),S.length&&S[2]<w-xm&&(S=S.slice(3))}let H={...m,tick:w,players:y,doors:E,locks:M,items:x,trail:g,alerts:S,npcs:P,spots:F};if(D){const J=Object.values(y).filter(O=>O.role===Ot);(w>=m.started+m.length||J.length&&J.every(O=>O.hp<=0))&&(H={...H,phase:la,winner:tf,ended:w})}return H}function f(m,w){const y=zt(m,"deep_pocket")?2:1,E=[...w];m.mask&&E.push(m.mask,m.x,m.z);let M=0;const x=m.bag.map((g,S)=>g?M<y?(M++,g):(E.push(g,m.x+(S-1)*400,m.z+400),0):0);return{p:{...m,form:Sn,act:-1,mask:0,bag:x},items:E}}function u(m,w){if(!_(m,w))return{...m,act:-1};const y=js[w];let E=m.bag,M=m.mask;for(const[x,g]of y.need)for(let S=0;S<g;S++)x===an&&!E.includes(an)&&M===an?M=0:E=Jc(E,x);return(y.out===an||y.out===Qr)&&!M?M=y.out:E=Jo(E,y.out)??E,{...m,act:-1,bag:E,mask:M}}function _(m,w){const y=js[w];if(!y)return!1;for(const[E,M]of y.need)if(m.bag.filter(g=>g===E).length+(E===an&&m.mask===an?1:0)<M)return!1;return!0}function d(m,w){if(m.$==="join"){const M=IM(m.name),x=w.players[m.pid];if(x)return x.name===M?w:{...w,players:{...w.players,[m.pid]:{...x,name:M,seen:w.tick}}};const g=w.phase===Wn&&Zc(w,Ot)<ef?Ot:Ft,S={...oh(M,w.tick),role:g},P={...w,players:{...w.players,[m.pid]:S},order:[...w.order,m.pid]};return{...P,players:{...P.players,[m.pid]:b(P,m.pid,S)}}}if(!w.players[m.pid])return w;w.players[m.pid].seen!==w.tick&&(w={...w,players:{...w.players,[m.pid]:{...w.players[m.pid],seen:w.tick}}});const y=w.players[m.pid],E=(M,x={})=>({...w,...x,players:{...w.players,[m.pid]:M}});switch(m.$){case"here":return w;case"leave":return ah(w,m.pid);case"team":{if(w.phase!==Wn||y.role===m.r||m.r>Ft||m.r===Ot&&Zc(w,Ot)>=ef||m.r===St&&Zc(w,St)>=1)return w;const M=E({...y,role:m.r});return{...M,players:{...M.players,[m.pid]:b(M,m.pid,M.players[m.pid])}}}case"start":return w.phase!==Wn||di(w)!==m.pid?w:h({...w,phase:Jr,started:w.tick,length:(gm.includes(m.mins)?m.mins:60)*60*gi,winner:0},!0);case"lobby":return w.phase!==Wn&&di(w)===m.pid?h({...w,phase:Wn,winner:0},!1):w;case"role":return m.r>St||y.role===Ft||y.held||y.by||y.cage>=0||y.hp<=0?w:E({...y,role:m.r,act:-1,form:ai,mask:0,charges:Yf});case"dir":return y.d===m.d||m.d>Xt?w:E({...y,d:m.d,act:m.d===Xt?y.act:-1});case"run":return y.run===m.on?w:E({...y,run:m.on})}if(y.role===Ft||w.phase===la)return w;switch(m.$){case"melt":return p(w,m.pid,y);case"act":return R(w,m.pid,y);case"door":return v(w,m.pid,y);case"torch":{if(y.role!==St||!Ci(y,w.tick)||!y.charges||w.phase!==Jr)return w;let M=[...w.torches,y.x,y.z,w.tick];M.length/3>Gr(y)&&(M=M.slice(3));const x=y.charges===Gr(y)?w.tick+ih:y.nextCharge;return E({...y,charges:y.charges-1,nextCharge:x},{torches:M})}case"craft":return y.role!==Ot||!Ci(y,w.tick)||y.form!==ai||!_(y,m.r)?w:E({...y,d:Xt,act:Kc+m.r,actStart:w.tick,actEnd:w.tick+gM});case"drop":{const M=y.bag[m.slot];return!M||y.role!==Ot||!Ci(y,w.tick)?w:E({...y,bag:y.bag.map((x,g)=>g===m.slot?0:x)},{items:[...w.items,M,y.x,y.z]})}case"item":return A(w,m.pid,y,m.slot)}return w}function v(m,w,y){if(!Ci(y,m.tick)||y.form===Sn)return m;const E=r(y);if(E<0)return m;if(m.doors[E]){const g=t.doors[E];return i(m,g.tx,g.tz)?m:{...m,doors:m.doors.map((S,P)=>P===E?0:S)}}if(y.role===St)return{...m,doors:m.doors.map((g,S)=>S===E?1:g)};if(m.tick<m.bellUntil||y.act===E)return m;let M=zt(y,"slippery")?yt(1):mM;const x=m.locks[E];if(x&&!Zo(y,$c+x-1)){if(!Zo(y,fa))return m;M=_M}return{...m,players:{...m.players,[w]:{...y,d:Xt,act:E,actStart:m.tick,actEnd:m.tick+M}}}}function b(m,w,y){let E=t.spawnX+500,M=t.spawnZ+500;if(y.role===St)E=t.hunterX,M=t.hunterZ;else{const x=m.order.filter(g=>m.players[g]&&m.players[g].role===y.role).indexOf(w);for(let g=Math.max(0,x)+(y.role===Ft?10:0);g<x+60;g++){const S=g%5,P=S%2?1:-1,F=t.spawnX+500+P*(S+1>>1)*1200,B=t.spawnZ+500+Math.floor(g/5)%6*1200;if(!n(m,F,B)){E=F,M=B;break}}}return{...y,x:E,z:M}}function h(m,w){const y={...m,doors:t.doors.map(()=>0),locks:t.doors.map(M=>M.lock),torches:[],trail:[],alerts:[],delivered:0,bellUntil:0,spots:[],items:[],npcs:[]};if(w){const M=[];for(let g=0;g<t.keys.length;g+=2)M.push($c+g/2,t.keys[g],t.keys[g+1]);const x=Array.from({length:t.pieces.length/2},(g,S)=>S);for(const g of Ra){const S=x.splice(ii(m.tick,g)%x.length,1)[0];M.push(g,t.pieces[S*2],t.pieces[S*2+1])}y.items=M,y.spots=t.spots.filter((g,S)=>S%3===0).map(()=>0),y.npcs=t.npcs.map((g,S)=>{const P=g.goals[ii(m.tick,S)%g.goals.length];return{kind:g.kind,x:P%t.size*1e3+500,z:Math.floor(P/t.size)*1e3+500,goal:P,wait:0,say:-999,set:0,line:0,cool:0}})}const E={};for(const M in m.players){const x=m.players[M],g=x.role===St?qf.length:$f.length,S=ii(m.tick,Number(M))%g,P=(S+1+ii(m.tick,Number(M),3)%(g-1))%g;let F={...oh(x.name,x.seen),role:x.role,perks:w&&x.role!==Ft?[S,P]:[]};F=b(y,Number(M),F),x.role===St&&(F={...F,stam:of(F),charges:Gr(F)}),E[M]=F}return{...y,players:E}}function p(m,w,y){if(y.role!==Ot||!Ci(y,m.tick))return m;if(y.form===ai){const E=f(y,m.items);return{...m,items:E.items,players:{...m.players,[w]:E.p}}}return n(m,y.x,y.z)||y.melt>=Hs*6/10?m:{...m,players:{...m.players,[w]:{...y,form:ai,reformEnd:m.tick+vM}}}}function A(m,w,y,E){const M=y.bag[E];if(!M||y.role!==Ot||!Ci(y,m.tick))return m;const x=y.bag.map((S,P)=>P===E?0:S),g=(S,P={})=>({...m,...P,players:{...m.players,[w]:S}});if(M===an||M===Qr)return y.form===Sn?m:g({...y,mask:M,bag:y.mask?x.map((S,P)=>P===E?y.mask:S):x});if(M===nh){for(let S=0;S<m.torches.length;S+=3)if(ri(y.x,y.z,m.torches[S],m.torches[S+1],2e3))return g({...y,bag:x},{torches:m.torches.filter((P,F)=>F<S||F>=S+3)});return g({...y,bag:x,melt:0})}return g({...y,bag:x},{items:[...m.items,M,y.x,y.z]})}function R(m,w,y){if(!Ci(y,m.tick))return m;const E={...m.players},M=(H,J,O)=>ri(y.x,y.z,H,J,O),x=()=>t.cages.findIndex(H=>M(H.x,H.z,qc)),g=H=>Object.keys(m.players).find(J=>m.players[J].cage===H);if(y.role===St){if(y.held){const ee=m.players[y.held];if(E[w]={...y,held:0},!ee)return{...m,players:E};const X=x();if(X>=0&&!g(X)){const L=(Math.ceil(ee.hp/es)-1)*es;E[y.held]={...ee,by:0,cage:X,x:t.cages[X].x,z:t.cages[X].z,d:Xt,burnTo:L,nextBurn:m.tick,act:-1}}else E[y.held]={...ee,by:0};return{...m,players:E}}if(M(t.bell.x,t.bell.z,Ko)&&m.tick>=y.bellReady){const ee=m.doors.map((X,L)=>X&&!i(m,t.doors[L].tx,t.doors[L].tz)?0:X);return E[w]={...y,bellReady:m.tick+(zt(y,"bell_ringer")?sh/2:sh)},{...m,players:E,doors:ee,bellUntil:m.tick+TM}}let H="",J=jo*jo+1,O=-1;for(const ee in m.players){const X=m.players[ee];if(X.role!==Ot||X.by||X.cage>=0||X.hp<=0)continue;const L=Br(y.x,y.z,X.x,X.z);L<J&&(J=L,H=ee)}if(m.npcs.forEach((ee,X)=>{const L=Br(y.x,y.z,ee.x,ee.z);L<J&&(J=L,O=X,H="")}),O>=0){E[w]={...y,stunUntil:m.tick+EM,d:Xt};const ee=m.npcs.map((X,L)=>L===O?{...X,say:m.tick,set:1,line:ii(m.tick,L)%15}:X);return{...m,players:E,npcs:ee}}if(!H)return m;const he=m.players[H];return zt(he,"cheeky")&&!(he.used&1)?(E[H]={...he,used:he.used|1},E[w]={...y,stunUntil:m.tick+yt(1)},{...m,players:E}):(E[w]={...y,held:Number(H),act:-1},E[H]={...he,by:w,act:-1,x:y.x,z:y.z},{...m,players:E})}const S=x();if(S>=0&&g(S)&&g(S)!==String(w))return E[w]={...y,d:Xt,act:jc+S,actStart:m.tick,actEnd:m.tick+bM},{...m,players:E};if(M(t.throne.x,t.throne.z,Ko)){let H=m.delivered,J=y.bag;if(Ra.forEach((O,he)=>{J.includes(O)&&(H|=1<<he,J=Jc(J,O))}),H===7&&y.mask&&y.form===ai)return E[w]={...y,bag:J,x:t.throne.x,z:t.throne.z,d:Xt},{...m,players:E,delivered:H,phase:la,winner:cM,ended:m.tick};if(H!==m.delivered)return E[w]={...y,bag:J},{...m,players:E,delivered:H}}const P=t.racks.find(H=>M(H.x,H.z,Ko));if(P&&y.form===Sn)return E[w]={...y,outfit:y.outfit===P.kind?0:P.kind},{...m,players:E};const F=y.form===Sn?zt(y,"deep_pocket")?2:1:Xf,B=LM(y)<F;if(M(t.well.x,t.well.z,Ko)&&B&&y.form===ai)return E[w]={...y,bag:Jo(y.bag,nh)},{...m,players:E};let D=-1,U=-1,ae=jo*jo+1;for(let H=0;H<m.items.length;H+=3){const J=Br(y.x,y.z,m.items[H+1],m.items[H+2]);J<ae&&(ae=J,D=H)}for(let H=0;H<t.spots.length;H+=3){if(m.spots[H/3])continue;const J=Br(y.x,y.z,t.spots[H+1],t.spots[H+2]);J<ae&&(ae=J,U=H,D=-1)}if(D>=0){const H=m.items[D],J=m.items.filter((O,he)=>he<D||he>=D+3);return(H===an||H===Qr)&&!y.mask&&y.form===ai?(E[w]={...y,mask:H},{...m,players:E,items:J}):B?(E[w]={...y,bag:Jo(y.bag,H)},{...m,players:E,items:J}):m}if(U>=0&&B){E[w]={...y,bag:Jo(y.bag,t.spots[U])};const H=m.spots.map((J,O)=>O===U/3?m.tick+AM:J);return{...m,players:E,spots:H}}return m}return{on_tick:l,on_post:d,blocked:n}}function ah(t,e){if(!t.players[e])return t;const n={};for(const i in t.players){if(Number(i)===e)continue;const r=t.players[i];n[i]=r.held===e?{...r,held:0}:r.by===e?{...r,by:0}:r}return{...t,players:n,order:t.order.filter(i=>i!==e)}}const Vr=["T###############T###############T","#,,,,,,,,|,,,,,,R,,,,,,|,,,,,,,,#","#,p,,,,,,|,,,,,,,,,,,,,|,,,,,,p,#","#,,,,,,,,|,,n,,,,,,,n,,|,,g,,,,,#","#,,,n,,,,|,,,,,,,,,,,,,|,,,,n,z,#","#,,,,,,,,|,,,,,,,,,,,,,|,,,,,,,,#","#|||S|||||||||||G|||||||||||S|||#","#...m...........m...........m...#","#...............................#","#|||D|||||||||||D|||||||||||B|||#","#,,,,,,,,|,,,,,,,,,,,,,|,,,,,,,,#","#,y,,n,,,|,,n,,,,,,,n,,|,,,n,,x,#","#,,,,,,,,D,,,,,,p,,,,,,|,,,,,,,,#","#,,b,,,p,|,,n,,,,,,,n,,|,,,p,,s,#","#,,,,,,,,|,,,,,,,,,,,,,|,,,,,,,,#","#|||D|||||||||||D|||||||||||B|||#","#...............................#","#..W.........m.......m.....A....#","#...............................#","#...............................#","T###############D###############T"],UM={T:"tower","#":"battlement_wall","|":"stone_wall",D:"fence_gate",B:"fence_gate",S:"fence_gate",G:"fence_gate"},ch={D:0,B:1,S:2,G:3},NM=new Set(["R","p","b","s","g","x","y","z","n"]),kM={treasury:[1,1,8,5],throne:[10,1,22,5],library:[24,1,31,5],corridor:[1,7,31,8],kitchen:[1,10,8,14],hall:[10,10,22,14],barracks:[24,10,31,14],yard:[1,16,31,19]},OM=["servant","cook","noble","guard"],FM=[[0,["kitchen","hall","corridor","yard","barracks"]],[0,["hall","corridor","yard","treasury","library"]],[1,["kitchen","hall"]],[2,["hall","throne","library"]],[2,["throne","hall","treasury"]],[3,["corridor","yard","barracks"]],[3,["yard","corridor","hall"]]];function BM(t,e,n){const i=Vr.length,r=Vr[0].length,s=t.size;for(const M of Vr)if(M.length!==r)throw new Error("castle rows differ in length");for(let M=-3;M<i+4;M++)for(let x=-3;x<r+3;x++){const g=e+x,S=n+M;if(!t.inBounds(g,S))continue;const P=S*s+g;t.objects[P]=null,(t.ground[P]===It.Water||t.ground[P]===It.Sand)&&(t.ground[P]=It.Grass)}const o=[],a={};let c={tx:0,tz:0},l={tx:0,tz:0};const f=[];for(let M=0;M<i;M++)for(let x=0;x<r;x++){const g=Vr[M][x],S=e+x,P=n+M,F=P*s+S;g===","||NM.has(g)?t.floor[F]=mn.Wood:(g==="."||/[mWA]/.test(g))&&(t.floor[F]=mn.Cobble),/[RWApbsgxyznm]/.test(g)&&(a[g]??(a[g]=[])).push(S*1e3+500,P*1e3+500),g==="R"&&(c={tx:S,tz:P}),g==="A"&&(l={tx:S,tz:P}),"xyz".includes(g)&&f.push({tx:S,tz:P,kind:"xyz".indexOf(g)+1}),g==="W"&&t.place("well",S,P,()=>.5);const B=UM[g];B&&(t.place(B,S,P,()=>.5),g in ch&&o.push({tx:S,tz:P,lock:ch[g]}))}const u=M=>({x:a[M][0],z:a[M][1]}),_=new Uint8Array(s*s),d=new Uint16Array(s*s);o.forEach((M,x)=>d[M.tz*s+M.tx]=x+1);for(let M=0;M<s;M++)for(let x=0;x<s;x++){const g=M*s+x,S=t.objectAt(x,M);_[g]=!d[g]&&(!t.walkable(x,M)||S&&S.def.radius>=.2)?1:0}const v={twig_bush:1,grass:2,berry_bush:3,stones:4},b=[],h=e+r/2,p=n+i/2;for(let M=0;M<s;M++)for(let x=0;x<s;x++){const g=t.objectAt(x,M),S=g&&v[g.def.id];!S||Math.hypot(x-h,M-p)>34||S===2&&(x*7+M*13)%4||b.push(S,x*1e3+500,M*1e3+500)}const A=(M,x,g)=>{const[S,P,F,B]=kM[M];return x-e>=S&&x-e<=F&&g-n>=P&&g-n<=B},R=[...a.n??[],...a.m??[]],m=M=>{const x=[];for(let g=0;g<R.length;g+=2){const S=Math.floor(R[g]/1e3),P=Math.floor(R[g+1]/1e3);M.some(F=>A(F,S,P))&&x.push(P*s+S)}return x},w=FM.map(([M,x])=>({kind:M,goals:m(x)})),y=m(["hall"]);return{map:{size:s,solid:_,doorAt:d,doors:o,spawnX:(e+(r>>1))*1e3,spawnZ:(n+i+7)*1e3,hunterX:u("A").x-3e3,hunterZ:u("A").z,cages:[[-2,4],[r+1,4],[-2,i-5],[r+1,i-5]].map(([M,x])=>({x:(e+M)*1e3+500,z:(n+x)*1e3+500})),spots:b,pieces:a.p??[],keys:[...a.b,...a.s,...a.g],throne:u("R"),well:u("W"),bell:u("A"),racks:f.map(M=>({x:M.tx*1e3+500,z:M.tz*1e3+500,kind:M.kind})),npcs:w,hall:y},x0:e,z0:n,throne:c,bell:l,racks:f}}const af="ABCDEFGHJKLMNPQRSTUVWXYZ23456789",jf=5;function zM(){let t="";for(let e=0;e<jf;e++)t+=af[Math.floor(Math.random()*af.length)];return t}function Mm(t){const e=t.toUpperCase().replace(/[^A-Z0-9]/g,"");return e.length===jf&&[...e].every(n=>af.includes(n))?e:null}const HM=t=>`svh${t}#5648`,Sm="vs-name",lh=["Wobble","Jelly","Puddin","Gloop","Squish","Blub","Mochi","Drip","Goo","Bloop"];function cf(){return localStorage.getItem(Sm)||lh[Math.floor(Math.random()*lh.length)]}const fh=t=>im(t).toDataURL();let Ca="",Kf="";function wm(){Ca||(Ca=fh("player"),Kf=fh("scarecrow"))}function ct(t,e="",n=""){const i=document.createElement(t);return e&&(i.className=e),n&&(i.textContent=n),i}function GM(t){wm();const e=ct("div","vs-panel vs-start"),n=ct("div","vs-logo");n.innerHTML=`<img src="${Ca}"><span>vs</span><img src="${Kf}">`;const i=ct("input","vs-input");i.maxLength=nf,i.placeholder="Your name",i.value=cf();const r=ct("button","vs-btn big","Create room"),s=ct("div","vs-row"),o=ct("input","vs-input code");o.maxLength=jf+2,o.placeholder="Code";const a=ct("button","vs-btn","Join");s.append(o,a),e.append(n,i,r,s),document.body.append(e);const c=()=>{const f=i.value.trim().slice(0,nf)||cf();return localStorage.setItem(Sm,f),f};r.onclick=()=>t(c(),null);const l=()=>{const f=Mm(o.value);if(!f){o.classList.remove("bad"),o.offsetWidth,o.classList.add("bad");return}t(c(),f)};a.onclick=l,o.onkeydown=f=>{f.key==="Enter"&&l()},i.onkeydown=f=>{f.key==="Enter"&&t(c(),null)},i.focus()}class VM{constructor(e,n,i,r){Y(this,"panel",ct("div","vs-panel vs-lobby"));Y(this,"menu",ct("div","vs-panel vs-menu"));Y(this,"sig","");Y(this,"menuOpen",!1);Y(this,"mins",60);this.code=e,this.pid=n,this.act=i,this.dev=r,wm(),document.body.append(this.panel,this.menu),this.menu.style.display="none"}link(){return`${location.origin}${location.pathname}?code=${this.code}`}toggleMenu(e){if(this.menuOpen=!this.menuOpen,this.menu.style.display=this.menuOpen?"flex":"none",!this.menuOpen)return;if(this.menu.replaceChildren(),di(e)===this.pid&&e.phase!==Wn){const r=ct("button","vs-btn","Back to lobby");r.onclick=()=>{this.act.toLobby(),this.toggleMenu(e)},this.menu.append(r)}const n=ct("button","vs-btn","Leave room");n.onclick=()=>this.act.leave();const i=ct("button","vs-btn ghost","Back");i.onclick=()=>this.toggleMenu(e),this.menu.append(n,i)}update(e){if(e.phase!==Wn){this.panel.style.display="none",this.sig="";return}this.panel.style.display="flex";const n=JSON.stringify([e.order,e.order.map(R=>{var m,w;return[(m=e.players[R])==null?void 0:m.role,(w=e.players[R])==null?void 0:w.name]})]);if(n===this.sig)return;this.sig=n;const i=e.players[this.pid],r=di(e)===this.pid,s=this.panel;s.replaceChildren();const o=ct("div","vs-code");o.append(ct("span","",this.code));const a=ct("button","vs-btn small","🔗");a.title="Copy link",a.onclick=()=>{var R;(R=navigator.clipboard)==null||R.writeText(this.link()),a.textContent="✓",setTimeout(()=>a.textContent="🔗",1200)},o.append(a),s.append(o);const c=(R,m,w)=>{const y=ct("div","vs-team"+((i==null?void 0:i.role)===R?" mine":"")),E=e.order.filter(g=>{var S;return((S=e.players[g])==null?void 0:S.role)===R}),M=ct("div","vs-team-head");M.innerHTML=`<img src="${m}"><b>${E.length}/${w}</b>`,y.append(M);for(let g=0;g<w;g++){const S=E[g],P=ct("div","vs-slot"+(S?"":" empty"));S&&(P.textContent=e.players[S].name,S===di(e)&&P.prepend(ct("i","crown","👑")),S===this.pid&&P.classList.add("me")),y.append(P)}const x=E.length>=w;return i&&i.role!==R&&!x&&(y.classList.add("pick"),y.title=R===St?"Be the hunter":"Be a slime",y.onclick=()=>this.act.team(R)),y},l=ct("div","vs-teams");l.append(c(Ot,Ca,ef),c(St,Kf,1)),s.append(l);const f=e.order.filter(R=>{var m;return((m=e.players[R])==null?void 0:m.role)===Ft}),u=ct("div","vs-watch"+((i==null?void 0:i.role)===Ft?" mine":""));u.append(ct("span","eye","👁"));for(const R of f){const m=ct("span","vs-chip"+(R===this.pid?" me":""),e.players[R].name);R===di(e)&&m.prepend(ct("i","crown","👑")),u.append(m)}i&&i.role!==Ft&&(u.classList.add("pick"),u.title="Watch",u.onclick=()=>this.act.team(Ft)),s.append(u);const _=e.order.filter(R=>{var m;return((m=e.players[R])==null?void 0:m.role)===Ot}).length,d=e.order.filter(R=>{var m;return((m=e.players[R])==null?void 0:m.role)===St}).length,v=this.dev||_>=1&&d===1,b=ct("div","vs-len");b.append(ct("span","clock","⏳"));for(const R of gm){const m=ct("button","vs-btn small"+(R===this.mins?" on":""),String(R));m.title=`${R} min`,m.disabled=!r,m.onclick=()=>{this.mins=R,this.sig=""},b.append(m)}s.append(b);const h=ct("button","vs-btn big","Start");h.disabled=!r||!v,r||(h.title="The host starts"),h.onclick=()=>this.act.start(this.mins);const p=ct("button","vs-btn ghost","Leave");p.onclick=()=>this.act.leave();const A=ct("div","vs-row");A.append(p,h),s.append(A)}}const WM=["Did that man just... jiggle?","Sir, you're dripping on the carpet.","Strange. My pudding has legs.","Is it raining indoors again?","That guard is wobbling. Must be the wine.","Excuse me, your face is sliding.","Who let the jelly out of the kitchen?","I could swear that barrel blinked.","Hmm. Smells like wet bread.","Your shoes are... where are your shoes?","Mother always said never trust a shiny nobleman.","Did someone spill the soup? It's moving.","Odd fellow. Very... round.","He ate the doormat. The whole doormat.","Was that a squelch? I heard a squelch.","Sir, your mask is upside down.","I'm telling the cook her jelly escaped again.","Funny, I don't remember hiring anyone blue.","That's no way to walk up stairs. Or to walk at all.","Bless you. Wait, was that a sneeze or a bubble?","I've seen slimes before, you know. Not that you are one. Are you?","Lovely complexion. Very... translucent.","Hey! Stop melting on the tapestry!","Somebody fetch a bucket. And maybe a guard.","The floor is sticky. Why is the floor sticky?"],XM=["Sir, my face is my own, thank you.","Poke me again and I'm calling my mother.","Yes, I'm solid. Want to check my teeth too?","I am a cook. That's gravy, not slime.","Personal space, hunter. Personal space.","Twenty years in this castle and nobody ever poked me before.","If I were a slime, would I be this sweaty?","Careful, that nose is real and it bruises.","I'm ticklish! Stop it!","You missed a spot. The slime went that way. Probably.","Do I look wobbly to you? Don't answer that.","I'll have you know I'm mostly bones.","Another inspection? I'll start charging.","The only thing green here is your judgement.","Not a slime. Just had a long day."],$M=["Step back from the fire, friend, you're getting runny.","Is he sweating or is he... leaking?","Close the window, the duke is evaporating.","Too much soup, not enough man.","He's going all gooey by the hearth again."],qM=["Did he just eat the candle?","That was my hat!","Manners! We use plates here!","He swallowed the key. Whole. Without chewing.","Is that... chewing? With his whole body?"],Wr={1:"item_twig",2:"item_cut_grass",3:"item_berries",4:"item_stone",5:"item_crude_mask",6:"item_painted_mask",7:"item_lockpick",8:"item_water_bucket",9:"item_bait",10:"item_key_bronze",11:"item_key_silver",12:"item_key_gold",13:"item_crown",14:"item_sceptre",15:"item_seal"},Is={1:"Twig",2:"Grass",3:"Berries",4:"Stone",5:"Crude mask",6:"Painted mask",7:"Lockpick",8:"Bucket of water",9:"Pudding bait",10:"Bronze key",11:"Silver key",12:"Gold key",13:"Crown",14:"Sceptre",15:"Royal seal"},uh={slippery:["💧","Slippery: opens doors in 1 s"],deep_pocket:["👝","Deep pocket: a puddle keeps 2 things"],cool:["❄️","Cool: melts slower"],discreet:["🤫","Discreet: people notice from half as far"],quick:["💨","Quick: a bit faster"],cheeky:["😜","Cheeky: slips out of the hunter’s hand once"],dry_goo:["🏜️","Dry goo: the trail lasts 10 s"],locksmith:["🗝️","Locksmith: the first lockpick doesn’t break"],nose:["👃","Nose: the trail lasts twice as long"],torchbearer:["🔥","Torchbearer: one more torch"],strong_arm:["💪","Strong arm: runs while carrying"],lungs:["🫁","Lungs: runs longer"],bell_ringer:["🔔","Bell ringer: the bell comes back twice as fast"],watchman:["👁️","Watchman: people notice from farther"]},YM=["","vs_rack_guard","vs_rack_cook","vs_rack_noble"],jM=["","Guard’s clothes","Cook’s clothes","Noble’s clothes"],dh=new Map;function Ls(t){let e=dh.get(t);return e||dh.set(t,e=im(t).toDataURL()),e}function Rt(t,e="",n){const i=document.createElement(t);return e&&(i.className=e),n==null||n.append(i),i}const KM=t=>{const e=Math.ceil(t/gi);return`${Math.floor(e/60)}:${String(e%60).padStart(2,"0")}`};class ZM{constructor(e){Y(this,"top",Rt("div","vs-top",document.body));Y(this,"clock",Rt("span","vs-clock",this.top));Y(this,"pieces",Ra.map(e=>{const n=Rt("img","vs-piece",this.top);return n.src=Ls(Wr[e]),n.title=Is[e],n}));Y(this,"feast",Rt("span","vs-flag",this.top));Y(this,"bottom",Rt("div","vs-bottom",document.body));Y(this,"end",Rt("div","vs-panel vs-end",document.body));Y(this,"sig","");Y(this,"endSig","");this.act=e,this.feast.textContent="🍰",this.feast.title="The banquet: everyone in the hall",this.end.style.display="none"}update(e,n,i){const r=e.players[n],s=e.phase!==0&&!!r;if(this.top.style.display=e.phase===0?"none":"flex",this.bottom.style.display=s&&r.role!==2?"flex":"none",e.phase===0){this.end.style.display="none",this.endSig="";return}if(this.clock.textContent=KM(e.phase===Jr?PM(e):0),this.pieces.forEach((c,l)=>c.classList.toggle("got",!!(e.delivered&1<<l))),this.feast.style.display=ym(e)?"inline":"none",this.endBanner(e,n),!r||r.role===2)return;const o=JSON.stringify([r.role,r.bag,r.mask,r.outfit,r.perks,r.form,r.charges,r.role===St?0:js.map((c,l)=>this.can(r,l))]);o!==this.sig&&(this.sig=o,this.build(e,n));const a=(c,l)=>{const f=this.bottom.querySelector(c);f&&f.style.setProperty("--f",String(Math.max(0,Math.min(1,l))))};if(r.role===Ot)a(".melt",r.melt/Hs),a(".sus",r.sus/ua);else{a(".breath",r.stam/of(r));const c=Math.max(0,r.nextCharge-e.tick);a(".torch-next",r.charges>=Gr(r)?1:1-c/(20*gi)),a(".bell",r.bellReady<=e.tick?1:1-(r.bellReady-e.tick)/(60*gi))}}can(e,n){return js[n].need.every(([i,r])=>e.bag.filter(s=>s===i).length+(i===an&&e.mask===an?1:0)>=r)}build(e,n){const i=e.players[n],r=this.bottom;r.replaceChildren();const s=(a,c,l="")=>{const f=Rt("div","vs-slot2 "+l,r);if(a){const u=Rt("img","",f);u.src=Ls(a)}return f.title=c,f},o=(a,c,l)=>{const f=Rt("div","vs-meter "+a,r);return f.title=l,Rt("span","",f).textContent=c,Rt("i","",f),f};if(i.role===Ot){s(i.mask?Wr[i.mask]:"",i.mask?Is[i.mask]:"Mask","mask"+(i.mask?"":" empty-mask")),s(YM[i.outfit],i.outfit?jM[i.outfit]:"Clothes","outfit"),Rt("div","vs-gap",r);for(let a=0;a<Xf;a++){const c=i.bag[a],l=s(c?Wr[c]:"",c?Is[c]:"","bag");Rt("b","num",l).textContent=String(a+1),l.onclick=()=>this.act.use(a),l.oncontextmenu=f=>{f.preventDefault(),this.act.drop(a)}}Rt("div","vs-gap",r),js.forEach((a,c)=>{const l=s(Wr[a.out],Is[a.out]+" ← "+a.need.map(([f,u])=>(u>1?u+" ":"")+Is[f]).join(" + "),"craft");this.can(i,c)?l.onclick=()=>this.act.craft(c):l.classList.add("off")}),Rt("div","vs-gap",r),o("melt","🫠","Melting"),o("sus","👀","Suspicion")}else{for(let a=0;a<Gr(i);a++)s("item_torch","Torch (R)","torch"+(a<i.charges?"":" off"));o("torch-next","🔥","Next torch"),o("breath","💨","Breath (Shift)"),o("bell","🔔","Alarm bell")}Rt("div","vs-gap",r);for(const a of i.perks){const c=(i.role===St?qf:$f)[a],l=Rt("div","vs-perk",r);l.textContent=uh[c][0],l.title=uh[c][1]}}endBanner(e,n){if(e.phase!==la){this.end.style.display="none",this.endSig="";return}const i=`${e.winner}:${di(e)===n}`;if(this.end.style.display="flex",i===this.endSig)return;this.endSig=i;const r=this.end;r.replaceChildren();const s=Rt("div","vs-logo",r);if(s.innerHTML=e.winner===tf?`<img src="${Ls("vs_hunter")}">`:`<img src="${Ls("vs_masked_painted")}"><img src="${Ls("item_crown")}">`,Rt("div","vs-end-title",r).textContent=e.winner===tf?"The hunter wins":"A slime is king!",di(e)===n){const o=Rt("button","vs-btn big",r);o.textContent="Back to lobby",o.onclick=()=>this.act.toLobby()}}}const ja=new URLSearchParams(location.search),Pa=ja.get("dev")==="1",Ia=Mm(ja.get("code")??""),io=Ia?HM(Ia):ja.get("room");io||GM((t,e)=>{const n=new URLSearchParams(location.search);n.delete("room"),n.set("code",e??zM()),localStorage.setItem("vs-name",t),location.search="?"+n.toString()});let ro=0;for(const t of io??"svhSTART#0000")ro=Math.imul(ro,31)+t.charCodeAt(0)|0;ro=Math.abs(ro)%1e5;const An=Ey(96,ro),JM=Math.floor(An.size/2)-(Vr[0].length>>1),QM=Math.floor(An.size/2)-Vr.length+2,eS=BM(An,JM,QM),Ht=eS.map,hh=DM(Ht);let ft=Number(sessionStorage.getItem("vs-pid"));ft||(ft=1+Math.floor(Math.random()*4294967294),sessionStorage.setItem("vs-pid",String(ft)));const tS="wss://d3vuwrhag9ia0q.cloudfront.net",nS=/^(localhost|127\.|192\.168\.|10\.)/.test(location.hostname),Gs=ja.get("server")??(nS?"local":"cloud"),iS=Gs==="official"?void 0:Gs==="local"?`ws://${location.hostname}:8080`:Gs==="cloud"?tS:Gs,Bt=io?new $l.game({server:iS,room:io,initial:bm(Ht),on_tick:hh.on_tick,on_post:hh.on_post,packer:CM,tick_rate:gi,tolerance:tM,on_desync:t=>console.error("desync",t),smooth:(t,e)=>{const n=e.players[ft];return n?{...t,players:{...t.players,[ft]:n}}:t}}):null;let so=!1;Bt==null||Bt.on_sync(()=>{so=!0,Bt.post({$:"join",pid:ft,name:cf()})});Bt&&setInterval(()=>so&&Bt.post({$:"here",pid:ft}),5e3);const qt=t=>so&&(Bt==null?void 0:Bt.post(t)),rS=()=>{qt({$:"leave",pid:ft}),setTimeout(()=>location.search="",150)},Ds=Ia&&Bt?new VM(Ia,ft,{team:t=>qt({$:"team",pid:ft,r:t}),start:t=>qt({$:"start",pid:ft,mins:t}),leave:rS,toLobby:()=>qt({$:"lobby",pid:ft})},Pa):null,sS=new ZM({use:t=>qt({$:"item",pid:ft,slot:t}),drop:t=>qt({$:"drop",pid:ft,slot:t}),craft:t=>qt({$:"craft",pid:ft,r:t}),toLobby:()=>qt({$:"lobby",pid:ft})}),Em=document.getElementById("game"),La=new tx({canvas:Em,antialias:!0});La.setPixelRatio(Math.min(devicePixelRatio,1.5));const Rn=new nx;Rn.background=new st("#1a1410");Rn.add(Ny(An));const Tm=new Dy(An);Rn.add(Tm.mesh);const ph=new zy(Rn,An,Tm),Am=new Qy(An),Zf=new Ky(An);Rn.add(Am.group,Zf.group);const mh=Ht.doors.map(()=>0);function oS(t){t.doors.forEach((e,n)=>{if(e===mh[n])return;mh[n]=e;const i=Ht.doors[n],r=An.objectAt(i.tx,i.tz);r&&An.replace(r,e?"fence_gate_open":"fence_gate"),Zf.dirty=!0})}const Rm={twig_bush:"twig_bush_empty",berry_bush:"berry_bush_empty",grass:"grass_cut",stones:"stones_bare"},aS=Object.fromEntries(Object.entries(Rm).map(([t,e])=>[e,t])),_h=[];function cS(t){for(let e=0;e*3<Ht.spots.length;e++){const n=t.spots[e]?1:0;if((_h[e]??0)===n)continue;_h[e]=n;const i=An.objectAt(Math.floor(Ht.spots[e*3+1]/1e3),Math.floor(Ht.spots[e*3+2]/1e3)),r=i&&(n?Rm[i.def.id]:aS[i.def.id]);if(!i||!r)continue;ph.remove(i);const s=An.replace(i,r);s&&ph.add(s)}}const en=new ay(innerWidth/innerHeight);Kt.uStretch.value=.55+.45/Math.cos(en.pitch);en.focus.set(Ht.spawnX/1e3,0,Ht.spawnZ/1e3);const kt=new my(Em),lS=new ly(document.getElementById("compass")),lf=document.getElementById("debug");Pa||(lf.style.display="none");const fS=new hy(.3),Jf=(t,e,n,i)=>new ho(Rn,t,1).add(e,0,n,i);Jf("vs_throne",Ht.throne.x/1e3,Ht.throne.z/1e3-.2,.95);Jf("vs_bell",Ht.bell.x/1e3,Ht.bell.z/1e3,.85);for(const t of Ht.racks)Jf(`vs_rack_${["","guard","cook","noble"][t.kind]}`,t.x/1e3,t.z/1e3,.8);const da=1.7,uS=new ho(Rn,"vs_cage",4),Cm=new ho(Rn,"fire_flame",12);for(const t of Ht.cages)uS.add(t.x/1e3,0,t.z/1e3,da),Cm.add(t.x/1e3,0,t.z/1e3,0);class dS{constructor(){Y(this,"batches",new Map)}begin(){for(const e of this.batches.values())e.used=0}put(e,n,i,r,s,o=1){let a=this.batches.get(e);a||this.batches.set(e,a={b:new ho(Rn,e,16),slots:[],used:0}),a.used>=a.slots.length&&a.slots.push(a.b.add(0,0,0,0));const c=a.slots[a.used++];a.b.set(c,n,i,r,s),a.b.setSquash(c,o)}end(){for(const e of this.batches.values())for(let n=e.used;n<e.slots.length;n++)e.b.set(e.slots[n],0,-50,0,0)}}const si=new dS;function mo(t,e=""){const n=new Map;return i=>{let r=n.get(i);return r||(r=document.createElement("div"),r.className=t,r.innerHTML=e,document.body.append(r),n.set(i,r)),r}}const hS=mo("work-ring",`<svg viewBox="0 0 40 40">
  <circle cx="20" cy="20" r="15" fill="rgba(30,21,14,.55)" stroke="#1e150e" stroke-width="7"/>
  <circle class="arc" cx="20" cy="20" r="15" fill="none" stroke="#e8c46a" stroke-width="4"
    stroke-linecap="round" pathLength="1" stroke-dasharray="1" stroke-dashoffset="1" transform="rotate(-90 20 20)"/>
</svg>`),pS=mo("life-pips","<i></i><i></i><i></i><i></i>"),mS=mo("name-tag"),_S=mo("vs-bubble"),gS=mo("vs-alert","!"),ff=new Set,Us=(t,e,n)=>{t.style.display="block",t.style.transform=`translate(${e}px, ${n}px)`,ff.add(t)},Ns=(t,e,n)=>{const i=new Z(t,e,n).project(en.camera);return{x:(i.x+1)/2*innerWidth,y:(1-i.y)/2*innerHeight}},ha=new Fy(Rn,32),Da=new Map;function gh(t,e,n,i,r){let s=Da.get(t);s||Da.set(t,s={shadow:ha.add(e,n,.36),x:e,z:n,y:0,facing:1,phase:0});const o=e-s.x,a=n-s.z;s.x+=o*i,s.z+=a*i;const c=o*r.rx+a*r.rz;return Math.abs(c)>.004&&(s.facing=c>0?1:-1),s}const vS=["","guard","cook","noble"],vh=[WM,XM,$M,qM];function Pm(){La.setSize(innerWidth,innerHeight,!1),en.camera.aspect=innerWidth/innerHeight,en.camera.updateProjectionMatrix()}addEventListener("resize",Pm);Pm();function xS(){const t=(kt.isDown("KeyW")?1:0)-(kt.isDown("KeyS")?1:0),e=(kt.isDown("KeyD")?1:0)-(kt.isDown("KeyA")?1:0);if(!t&&!e)return Xt;const n=en.basis(),i=n.fx*t+n.rx*e,r=n.fz*t+n.rz*e,s=Math.atan2(r,i);return(Math.round(s/(Math.PI/4))%8+8)%8}let xh=Xt,bh=0,yh=performance.now();function Im(t){const e=Math.min(.05,(t-yh)/1e3);yh=t,kt.wasPressed("KeyQ")&&en.rotate(-1),kt.wasPressed("KeyE")&&en.rotate(1),kt.wheel&&en.zoom(kt.wheel>0?1.12:1/1.12);const n=document.activeElement instanceof HTMLInputElement;if(so&&Bt&&!n){kt.wasPressed("Escape")&&Ds&&Ds.toggleMenu(Bt.compute_render_state()),kt.wasPressed("Space")&&qt({$:"door",pid:ft}),kt.wasPressed("KeyF")&&qt({$:"act",pid:ft}),kt.wasPressed("KeyC")&&qt({$:"melt",pid:ft}),kt.wasPressed("KeyR")&&qt({$:"torch",pid:ft});for(let b=0;b<Xf;b++)kt.wasPressed(`Digit${b+1}`)&&qt({$:"item",pid:ft,slot:b});const d=kt.isDown("ShiftLeft")||kt.isDown("ShiftRight")?1:0;if(d!==bh&&(qt({$:"run",pid:ft,on:d}),bh=d),Pa&&kt.wasPressed("KeyH")){const b=Bt.compute_render_state().players[ft];b&&qt({$:"role",pid:ft,r:b.role===St?Ot:St})}const v=xS();v!==xh&&(qt({$:"dir",pid:ft,d:v}),xh=v)}const i=so&&Bt?Bt.compute_render_state():bm(Ht);Ds==null||Ds.update(i),oS(i),cS(i),Am.update(),Zf.update();const r=en.basis(),s=1-Math.exp(-e*18),o=i.players[ft],a=(o==null?void 0:o.role)??Ft,c=a===St;for(const d of ff)d.style.display="none";ff.clear(),si.begin();const l=new Set,f=Kt.uStretch.value;for(const d in i.players){const v=Number(d),b=i.players[v];if(b.role===Ft)continue;l.add(d);const h=gh(d,b.x/1e3,b.z/1e3,s,r);h.y+=((b.by?1.15:0)-h.y)*s;const p=b.d!==Xt&&!b.by&&b.cage<0&&b.hp>0,A=b.role===St;let R,m,w=!1;A?(R="vs_hunter",m=.78,w=!0):b.hp<=0?(R="vs_ghost",m=.95):b.form===Sn?(R="vs_puddle",m=.95):b.outfit?(R=`vs_${vS[b.outfit]}_${b.mask===Qr?"painted":b.mask===an?"crude":"jelly"}`,m=.72,w=!0):b.mask?(R=b.mask===Qr?"vs_masked_painted":"vs_masked",m=.82):(R="player",m=.82);const y=R==="vs_puddle"||R==="vs_ghost";let E=0,M=1+.035*Math.sin(t/420+v);if(p){h.phase=(h.phase+e/(y?.5:w?.3:.34))%1;const S=Math.sin(Math.PI*h.phase);y?M=1+.1*S:w?(E=S*.06,M=1):(E=S*.2,M=.84+.26*S)}i.tick<b.reformEnd&&(M*=.35+.65*(1-(b.reformEnd-i.tick)/gi)),b.by&&(M=1+.12*Math.sin(t/60)),b.act>=0&&(M=1+.08*Math.sin(t/70));const x=!y&&!w;si.put(R,h.x,h.y+E,h.z,(x?m/Math.sqrt(M):m)*h.facing,x?M*Math.sqrt(M):M);const g=Ra.filter(S=>b.bag.includes(S));if(g.forEach((S,P)=>si.put(Wr[S],h.x+(P-(g.length-1)/2)*.3,h.y+(w?1.25:.72)*f,h.z,.32)),ha.move(h.shadow,h.x,h.z,y?0:.36-E*.4),b.act>=0){const S=Ns(h.x,(w?1.3:.9)*f,h.z),P=hS(v);P.querySelector(".arc").setAttribute("stroke-dashoffset",String(1-Math.min(1,(i.tick-b.actStart)/(b.actEnd-b.actStart)))),Us(P,S.x-26,S.y-52)}if(!A&&b.hp>0&&(b.hp<rf||b.cage>=0)){const S=Ns(h.x,h.y+(y?.45:.95)*f,h.z),P=pS(v);P.querySelectorAll("i").forEach((F,B)=>F.style.setProperty("--f",String(Math.max(0,Math.min(1,(b.hp-B*es)/es))))),Us(P,S.x-34,S.y-18),P.style.display="flex"}if(i.phase===Wn||a===b.role&&v!==ft||a===Ft){const S=Ns(h.x,h.y,h.z),P=mS(v);P.textContent=b.name,Us(P,S.x,S.y+4),P.style.transform+=" translateX(-50%)"}}i.npcs.forEach((d,v)=>{const b="n"+v;l.add(b);const h=gh(b,d.x/1e3,d.z/1e3,s,r);if(Math.abs(d.x/1e3-h.x)+Math.abs(d.z/1e3-h.z)>.01&&(h.phase=(h.phase+e/.36)%1),si.put(`vs_${OM[d.kind]}`,h.x,Math.sin(Math.PI*h.phase)*.05,h.z,.72*h.facing),ha.move(h.shadow,h.x,h.z,.36),i.tick-d.say<SM){const A=Ns(h.x,1.45*f,h.z),R=_S(v),m=vh[d.set][d.line%vh[d.set].length];R.textContent!==m&&(R.textContent=m),Us(R,A.x,A.y),R.style.transform+=" translate(-50%, -100%)"}});for(const[d,v]of Da)l.has(d)||ha.move(v.shadow,v.x,v.z,0);for(let d=0;d<i.items.length;d+=3){const v=i.items[d];si.put(Wr[v],i.items[d+1]/1e3,.05,i.items[d+2]/1e3,v>=10?.5:.42)}for(let d=0;d<i.torches.length;d+=3){const v=i.torches[d]/1e3,b=i.torches[d+1]/1e3;si.put("vs_torch",v,0,b,.32),si.put("fire_flame",v,.66*f,b,.42+.04*Math.sin(t/80+d))}if(c||Pa){for(let d=0;d<i.trail.length;d+=3){const v=i.tick-i.trail[d+2],b=(o&&zt(o,"nose")?60:30)*gi-v;b>0&&si.put("vs_goo",i.trail[d]/1e3,.02,i.trail[d+1]/1e3,.45*Math.min(1,b/100))}for(let d=0;d<i.alerts.length;d+=3)if(i.tick-i.alerts[d+2]<xm){const v=Ns(i.alerts[d]/1e3,1.2*f,i.alerts[d+1]/1e3);Us(gS(d),v.x-14,v.y-40)}}si.end(),Ht.cages.forEach((d,v)=>{const h=Object.values(i.players).some(p=>p.cage===v&&p.hp>p.burnTo)?.7+.06*Math.sin(t/90+v):.28;Cm.set(v,d.x/1e3+r.rx*Wc.x*da,Wc.y*(da/1.9)*f,d.z/1e3+r.rz*Wc.x*da,h)}),sS.update(i,ft,t);const u=o&&o.role!==Ft?ft:[di(i),...i.order].find(d=>i.players[d]&&i.players[d].role!==Ft),_=u?Da.get(String(u)):void 0;en.update(e,_?new Z(_.x,0,_.z):en.focus),fS.apply(Kt.uTint.value,Kt.uDesat,Rn.background,Kt.uVig),La.getDrawingBufferSize(Kt.uRes.value),Kt.uYaw.value=en.yaw,lS.update(en.yaw),La.render(Rn,en.camera),lf.style.display!=="none"&&(lf.textContent=`room ${io} · ${Gs} · ${Object.keys(i.players).length} players · tick ${i.tick} · ping ${Math.round((Bt==null?void 0:Bt.ping())??0)} ms`),kt.endFrame(),requestAnimationFrame(Im)}requestAnimationFrame(Im);
