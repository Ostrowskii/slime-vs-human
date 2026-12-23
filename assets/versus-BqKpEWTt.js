var gp=Object.defineProperty;var vp=(n,e,t)=>e in n?gp(n,e,{enumerable:!0,configurable:!0,writable:!0,value:t}):n[e]=t;var Z=(n,e,t)=>vp(n,typeof e!="symbol"?e+"":e,t);(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const r of document.querySelectorAll('link[rel="modulepreload"]'))i(r);new MutationObserver(r=>{for(const s of r)if(s.type==="childList")for(const a of s.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&i(a)}).observe(document,{childList:!0,subtree:!0});function t(r){const s={};return r.integrity&&(s.integrity=r.integrity),r.referrerPolicy&&(s.referrerPolicy=r.referrerPolicy),r.crossOrigin==="use-credentials"?s.credentials="include":r.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function i(r){if(r.ep)return;r.ep=!0;const s=t(r);fetch(r.href,s)}})();/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const hl="170",xp=0,af=1,bp=2,ld=1,Mp=2,Wn=3,wi=0,qt=1,yn=2,Mi=0,wr=1,cf=2,lf=3,ff=4,Sp=5,zi=100,yp=101,Ep=102,wp=103,Tp=104,Ap=200,Rp=201,Cp=202,Pp=203,lc=204,fc=205,Ip=206,Lp=207,Dp=208,Up=209,Np=210,Fp=211,Op=212,Bp=213,kp=214,uc=0,dc=1,hc=2,Ur=3,pc=4,mc=5,_c=6,gc=7,fd=0,zp=1,Hp=2,Si=0,Vp=1,Gp=2,Wp=3,Xp=4,$p=5,qp=6,Yp=7,ud=300,Nr=301,Fr=302,vc=303,xc=304,Zo=306,Do=1e3,Vi=1001,bc=1002,rn=1003,jp=1004,Hs=1005,Ln=1006,da=1007,Gi=1008,Kn=1009,dd=1010,hd=1011,Ms=1012,pl=1013,Yi=1014,Dn=1015,Is=1016,ml=1017,_l=1018,Or=1020,pd=35902,md=1021,_d=1022,Tn=1023,gd=1024,vd=1025,Tr=1026,Br=1027,gl=1028,vl=1029,xd=1030,xl=1031,bl=1033,Mo=33776,So=33777,yo=33778,Eo=33779,Mc=35840,Sc=35841,yc=35842,Ec=35843,wc=36196,Tc=37492,Ac=37496,Rc=37808,Cc=37809,Pc=37810,Ic=37811,Lc=37812,Dc=37813,Uc=37814,Nc=37815,Fc=37816,Oc=37817,Bc=37818,kc=37819,zc=37820,Hc=37821,wo=36492,Vc=36494,Gc=36495,bd=36283,Wc=36284,Xc=36285,$c=36286,Zp=3200,Kp=3201,Jp=0,Qp=1,_i="",Ft="srgb",Vr="srgb-linear",Ko="linear",at="srgb",tr=7680,uf=519,em=512,tm=513,nm=514,Md=515,im=516,rm=517,sm=518,om=519,df=35044,hf="300 es",Yn=2e3,Uo=2001;class Gr{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;const i=this._listeners;return i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;const r=this._listeners[e];if(r!==void 0){const s=r.indexOf(t);s!==-1&&r.splice(s,1)}}dispatchEvent(e){if(this._listeners===void 0)return;const i=this._listeners[e.type];if(i!==void 0){e.target=this;const r=i.slice(0);for(let s=0,a=r.length;s<a;s++)r[s].call(this,e);e.target=null}}}const Dt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let pf=1234567;const ms=Math.PI/180,Ss=180/Math.PI;function Wr(){const n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Dt[n&255]+Dt[n>>8&255]+Dt[n>>16&255]+Dt[n>>24&255]+"-"+Dt[e&255]+Dt[e>>8&255]+"-"+Dt[e>>16&15|64]+Dt[e>>24&255]+"-"+Dt[t&63|128]+Dt[t>>8&255]+"-"+Dt[t>>16&255]+Dt[t>>24&255]+Dt[i&255]+Dt[i>>8&255]+Dt[i>>16&255]+Dt[i>>24&255]).toLowerCase()}function Gt(n,e,t){return Math.max(e,Math.min(t,n))}function Ml(n,e){return(n%e+e)%e}function am(n,e,t,i,r){return i+(n-e)*(r-i)/(t-e)}function cm(n,e,t){return n!==e?(t-n)/(e-n):0}function _s(n,e,t){return(1-t)*n+t*e}function lm(n,e,t,i){return _s(n,e,1-Math.exp(-t*i))}function fm(n,e=1){return e-Math.abs(Ml(n,e*2)-e)}function um(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*(3-2*n))}function dm(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*n*(n*(n*6-15)+10))}function hm(n,e){return n+Math.floor(Math.random()*(e-n+1))}function pm(n,e){return n+Math.random()*(e-n)}function mm(n){return n*(.5-Math.random())}function _m(n){n!==void 0&&(pf=n);let e=pf+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function gm(n){return n*ms}function vm(n){return n*Ss}function xm(n){return(n&n-1)===0&&n!==0}function bm(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function Mm(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function Sm(n,e,t,i,r){const s=Math.cos,a=Math.sin,o=s(t/2),c=a(t/2),l=s((e+i)/2),f=a((e+i)/2),u=s((e-i)/2),h=a((e-i)/2),d=s((i-e)/2),_=a((i-e)/2);switch(r){case"XYX":n.set(o*f,c*u,c*h,o*l);break;case"YZY":n.set(c*h,o*f,c*u,o*l);break;case"ZXZ":n.set(c*u,c*h,o*f,o*l);break;case"XZX":n.set(o*f,c*_,c*d,o*l);break;case"YXY":n.set(c*d,o*f,c*_,o*l);break;case"ZYZ":n.set(c*_,c*d,o*f,o*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+r)}}function xr(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function kt(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}const mf={DEG2RAD:ms,RAD2DEG:Ss,generateUUID:Wr,clamp:Gt,euclideanModulo:Ml,mapLinear:am,inverseLerp:cm,lerp:_s,damp:lm,pingpong:fm,smoothstep:um,smootherstep:dm,randInt:hm,randFloat:pm,randFloatSpread:mm,seededRandom:_m,degToRad:gm,radToDeg:vm,isPowerOfTwo:xm,ceilPowerOfTwo:bm,floorPowerOfTwo:Mm,setQuaternionFromProperEuler:Sm,normalize:kt,denormalize:xr};class ft{constructor(e=0,t=0){ft.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,i=this.y,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6],this.y=r[1]*t+r[4]*i+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(Gt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const i=Math.cos(t),r=Math.sin(t),s=this.x-e.x,a=this.y-e.y;return this.x=s*i-a*r+e.x,this.y=s*r+a*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Ye{constructor(e,t,i,r,s,a,o,c,l){Ye.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,a,o,c,l)}set(e,t,i,r,s,a,o,c,l){const f=this.elements;return f[0]=e,f[1]=r,f[2]=o,f[3]=t,f[4]=s,f[5]=c,f[6]=i,f[7]=a,f[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,r=t.elements,s=this.elements,a=i[0],o=i[3],c=i[6],l=i[1],f=i[4],u=i[7],h=i[2],d=i[5],_=i[8],g=r[0],m=r[3],p=r[6],S=r[1],E=r[4],b=r[7],P=r[2],R=r[5],A=r[8];return s[0]=a*g+o*S+c*P,s[3]=a*m+o*E+c*R,s[6]=a*p+o*b+c*A,s[1]=l*g+f*S+u*P,s[4]=l*m+f*E+u*R,s[7]=l*p+f*b+u*A,s[2]=h*g+d*S+_*P,s[5]=h*m+d*E+_*R,s[8]=h*p+d*b+_*A,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],a=e[4],o=e[5],c=e[6],l=e[7],f=e[8];return t*a*f-t*o*l-i*s*f+i*o*c+r*s*l-r*a*c}invert(){const e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],a=e[4],o=e[5],c=e[6],l=e[7],f=e[8],u=f*a-o*l,h=o*c-f*s,d=l*s-a*c,_=t*u+i*h+r*d;if(_===0)return this.set(0,0,0,0,0,0,0,0,0);const g=1/_;return e[0]=u*g,e[1]=(r*l-f*i)*g,e[2]=(o*i-r*a)*g,e[3]=h*g,e[4]=(f*t-r*c)*g,e[5]=(r*s-o*t)*g,e[6]=d*g,e[7]=(i*c-l*t)*g,e[8]=(a*t-i*s)*g,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,r,s,a,o){const c=Math.cos(s),l=Math.sin(s);return this.set(i*c,i*l,-i*(c*a+l*o)+a+e,-r*l,r*c,-r*(-l*a+c*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(ha.makeScale(e,t)),this}rotate(e){return this.premultiply(ha.makeRotation(-e)),this}translate(e,t){return this.premultiply(ha.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,i=e.elements;for(let r=0;r<9;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const ha=new Ye;function Sd(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function No(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function ym(){const n=No("canvas");return n.style.display="block",n}const _f={};function ls(n){n in _f||(_f[n]=!0,console.warn(n))}function Em(n,e,t){return new Promise(function(i,r){function s(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:r();break;case n.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:i()}}setTimeout(s,t)})}function wm(n){const e=n.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function Tm(n){const e=n.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}const tt={enabled:!0,workingColorSpace:Vr,spaces:{},convert:function(n,e,t){return this.enabled===!1||e===t||!e||!t||(this.spaces[e].transfer===at&&(n.r=Zn(n.r),n.g=Zn(n.g),n.b=Zn(n.b)),this.spaces[e].primaries!==this.spaces[t].primaries&&(n.applyMatrix3(this.spaces[e].toXYZ),n.applyMatrix3(this.spaces[t].fromXYZ)),this.spaces[t].transfer===at&&(n.r=Ar(n.r),n.g=Ar(n.g),n.b=Ar(n.b))),n},fromWorkingColorSpace:function(n,e){return this.convert(n,this.workingColorSpace,e)},toWorkingColorSpace:function(n,e){return this.convert(n,e,this.workingColorSpace)},getPrimaries:function(n){return this.spaces[n].primaries},getTransfer:function(n){return n===_i?Ko:this.spaces[n].transfer},getLuminanceCoefficients:function(n,e=this.workingColorSpace){return n.fromArray(this.spaces[e].luminanceCoefficients)},define:function(n){Object.assign(this.spaces,n)},_getMatrix:function(n,e,t){return n.copy(this.spaces[e].toXYZ).multiply(this.spaces[t].fromXYZ)},_getDrawingBufferColorSpace:function(n){return this.spaces[n].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(n=this.workingColorSpace){return this.spaces[n].workingColorSpaceConfig.unpackColorSpace}};function Zn(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Ar(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}const gf=[.64,.33,.3,.6,.15,.06],vf=[.2126,.7152,.0722],xf=[.3127,.329],bf=new Ye().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Mf=new Ye().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);tt.define({[Vr]:{primaries:gf,whitePoint:xf,transfer:Ko,toXYZ:bf,fromXYZ:Mf,luminanceCoefficients:vf,workingColorSpaceConfig:{unpackColorSpace:Ft},outputColorSpaceConfig:{drawingBufferColorSpace:Ft}},[Ft]:{primaries:gf,whitePoint:xf,transfer:at,toXYZ:bf,fromXYZ:Mf,luminanceCoefficients:vf,outputColorSpaceConfig:{drawingBufferColorSpace:Ft}}});let nr;class Am{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{nr===void 0&&(nr=No("canvas")),nr.width=e.width,nr.height=e.height;const i=nr.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),t=nr}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=No("canvas");t.width=e.width,t.height=e.height;const i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);const r=i.getImageData(0,0,e.width,e.height),s=r.data;for(let a=0;a<s.length;a++)s[a]=Zn(s[a]/255)*255;return i.putImageData(r,0,0),t}else if(e.data){const t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(Zn(t[i]/255)*255):t[i]=Zn(t[i]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let Rm=0;class yd{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Rm++}),this.uuid=Wr(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let a=0,o=r.length;a<o;a++)r[a].isDataTexture?s.push(pa(r[a].image)):s.push(pa(r[a]))}else s=pa(r);i.url=s}return t||(e.images[this.uuid]=i),i}}function pa(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Am.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let Cm=0;class Bt extends Gr{constructor(e=Bt.DEFAULT_IMAGE,t=Bt.DEFAULT_MAPPING,i=Vi,r=Vi,s=Ln,a=Gi,o=Tn,c=Kn,l=Bt.DEFAULT_ANISOTROPY,f=_i){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Cm++}),this.uuid=Wr(),this.name="",this.source=new yd(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=r,this.magFilter=s,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new ft(0,0),this.repeat=new ft(1,1),this.center=new ft(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ye,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=f,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==ud)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Do:e.x=e.x-Math.floor(e.x);break;case Vi:e.x=e.x<0?0:1;break;case bc:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Do:e.y=e.y-Math.floor(e.y);break;case Vi:e.y=e.y<0?0:1;break;case bc:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Bt.DEFAULT_IMAGE=null;Bt.DEFAULT_MAPPING=ud;Bt.DEFAULT_ANISOTROPY=1;class vt{constructor(e=0,t=0,i=0,r=1){vt.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,r){return this.x=e,this.y=t,this.z=i,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,i=this.y,r=this.z,s=this.w,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*r+a[12]*s,this.y=a[1]*t+a[5]*i+a[9]*r+a[13]*s,this.z=a[2]*t+a[6]*i+a[10]*r+a[14]*s,this.w=a[3]*t+a[7]*i+a[11]*r+a[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,r,s;const c=e.elements,l=c[0],f=c[4],u=c[8],h=c[1],d=c[5],_=c[9],g=c[2],m=c[6],p=c[10];if(Math.abs(f-h)<.01&&Math.abs(u-g)<.01&&Math.abs(_-m)<.01){if(Math.abs(f+h)<.1&&Math.abs(u+g)<.1&&Math.abs(_+m)<.1&&Math.abs(l+d+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const E=(l+1)/2,b=(d+1)/2,P=(p+1)/2,R=(f+h)/4,A=(u+g)/4,T=(_+m)/4;return E>b&&E>P?E<.01?(i=0,r=.707106781,s=.707106781):(i=Math.sqrt(E),r=R/i,s=A/i):b>P?b<.01?(i=.707106781,r=0,s=.707106781):(r=Math.sqrt(b),i=R/r,s=T/r):P<.01?(i=.707106781,r=.707106781,s=0):(s=Math.sqrt(P),i=A/s,r=T/s),this.set(i,r,s,t),this}let S=Math.sqrt((m-_)*(m-_)+(u-g)*(u-g)+(h-f)*(h-f));return Math.abs(S)<.001&&(S=1),this.x=(m-_)/S,this.y=(u-g)/S,this.z=(h-f)/S,this.w=Math.acos((l+d+p-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Pm extends Gr{constructor(e=1,t=1,i={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new vt(0,0,e,t),this.scissorTest=!1,this.viewport=new vt(0,0,e,t);const r={width:e,height:t,depth:1};i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ln,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},i);const s=new Bt(r,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace);s.flipY=!1,s.generateMipmaps=i.generateMipmaps,s.internalFormat=i.internalFormat,this.textures=[];const a=i.count;for(let o=0;o<a;o++)this.textures[o]=s.clone(),this.textures[o].isRenderTargetTexture=!0;this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.depthTexture=i.depthTexture,this.samples=i.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=i;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let i=0,r=e.textures.length;i<r;i++)this.textures[i]=e.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0;const t=Object.assign({},e.texture.image);return this.texture.source=new yd(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class ji extends Pm{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}}class Ed extends Bt{constructor(e=null,t=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=rn,this.minFilter=rn,this.wrapR=Vi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class Im extends Bt{constructor(e=null,t=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=rn,this.minFilter=rn,this.wrapR=Vi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Ls{constructor(e=0,t=0,i=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=r}static slerpFlat(e,t,i,r,s,a,o){let c=i[r+0],l=i[r+1],f=i[r+2],u=i[r+3];const h=s[a+0],d=s[a+1],_=s[a+2],g=s[a+3];if(o===0){e[t+0]=c,e[t+1]=l,e[t+2]=f,e[t+3]=u;return}if(o===1){e[t+0]=h,e[t+1]=d,e[t+2]=_,e[t+3]=g;return}if(u!==g||c!==h||l!==d||f!==_){let m=1-o;const p=c*h+l*d+f*_+u*g,S=p>=0?1:-1,E=1-p*p;if(E>Number.EPSILON){const P=Math.sqrt(E),R=Math.atan2(P,p*S);m=Math.sin(m*R)/P,o=Math.sin(o*R)/P}const b=o*S;if(c=c*m+h*b,l=l*m+d*b,f=f*m+_*b,u=u*m+g*b,m===1-o){const P=1/Math.sqrt(c*c+l*l+f*f+u*u);c*=P,l*=P,f*=P,u*=P}}e[t]=c,e[t+1]=l,e[t+2]=f,e[t+3]=u}static multiplyQuaternionsFlat(e,t,i,r,s,a){const o=i[r],c=i[r+1],l=i[r+2],f=i[r+3],u=s[a],h=s[a+1],d=s[a+2],_=s[a+3];return e[t]=o*_+f*u+c*d-l*h,e[t+1]=c*_+f*h+l*u-o*d,e[t+2]=l*_+f*d+o*h-c*u,e[t+3]=f*_-o*u-c*h-l*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,r){return this._x=e,this._y=t,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const i=e._x,r=e._y,s=e._z,a=e._order,o=Math.cos,c=Math.sin,l=o(i/2),f=o(r/2),u=o(s/2),h=c(i/2),d=c(r/2),_=c(s/2);switch(a){case"XYZ":this._x=h*f*u+l*d*_,this._y=l*d*u-h*f*_,this._z=l*f*_+h*d*u,this._w=l*f*u-h*d*_;break;case"YXZ":this._x=h*f*u+l*d*_,this._y=l*d*u-h*f*_,this._z=l*f*_-h*d*u,this._w=l*f*u+h*d*_;break;case"ZXY":this._x=h*f*u-l*d*_,this._y=l*d*u+h*f*_,this._z=l*f*_+h*d*u,this._w=l*f*u-h*d*_;break;case"ZYX":this._x=h*f*u-l*d*_,this._y=l*d*u+h*f*_,this._z=l*f*_-h*d*u,this._w=l*f*u+h*d*_;break;case"YZX":this._x=h*f*u+l*d*_,this._y=l*d*u+h*f*_,this._z=l*f*_-h*d*u,this._w=l*f*u-h*d*_;break;case"XZY":this._x=h*f*u-l*d*_,this._y=l*d*u-h*f*_,this._z=l*f*_+h*d*u,this._w=l*f*u+h*d*_;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const i=t/2,r=Math.sin(i);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,i=t[0],r=t[4],s=t[8],a=t[1],o=t[5],c=t[9],l=t[2],f=t[6],u=t[10],h=i+o+u;if(h>0){const d=.5/Math.sqrt(h+1);this._w=.25/d,this._x=(f-c)*d,this._y=(s-l)*d,this._z=(a-r)*d}else if(i>o&&i>u){const d=2*Math.sqrt(1+i-o-u);this._w=(f-c)/d,this._x=.25*d,this._y=(r+a)/d,this._z=(s+l)/d}else if(o>u){const d=2*Math.sqrt(1+o-i-u);this._w=(s-l)/d,this._x=(r+a)/d,this._y=.25*d,this._z=(c+f)/d}else{const d=2*Math.sqrt(1+u-i-o);this._w=(a-r)/d,this._x=(s+l)/d,this._y=(c+f)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<Number.EPSILON?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Gt(this.dot(e),-1,1)))}rotateTowards(e,t){const i=this.angleTo(e);if(i===0)return this;const r=Math.min(1,t/i);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const i=e._x,r=e._y,s=e._z,a=e._w,o=t._x,c=t._y,l=t._z,f=t._w;return this._x=i*f+a*o+r*l-s*c,this._y=r*f+a*c+s*o-i*l,this._z=s*f+a*l+i*c-r*o,this._w=a*f-i*o-r*c-s*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);const i=this._x,r=this._y,s=this._z,a=this._w;let o=a*e._w+i*e._x+r*e._y+s*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=i,this._y=r,this._z=s,this;const c=1-o*o;if(c<=Number.EPSILON){const d=1-t;return this._w=d*a+t*this._w,this._x=d*i+t*this._x,this._y=d*r+t*this._y,this._z=d*s+t*this._z,this.normalize(),this}const l=Math.sqrt(c),f=Math.atan2(l,o),u=Math.sin((1-t)*f)/l,h=Math.sin(t*f)/l;return this._w=a*u+this._w*h,this._x=i*u+this._x*h,this._y=r*u+this._y*h,this._z=s*u+this._z*h,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class X{constructor(e=0,t=0,i=0){X.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Sf.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Sf.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6]*r,this.y=s[1]*t+s[4]*i+s[7]*r,this.z=s[2]*t+s[5]*i+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,i=this.y,r=this.z,s=e.elements,a=1/(s[3]*t+s[7]*i+s[11]*r+s[15]);return this.x=(s[0]*t+s[4]*i+s[8]*r+s[12])*a,this.y=(s[1]*t+s[5]*i+s[9]*r+s[13])*a,this.z=(s[2]*t+s[6]*i+s[10]*r+s[14])*a,this}applyQuaternion(e){const t=this.x,i=this.y,r=this.z,s=e.x,a=e.y,o=e.z,c=e.w,l=2*(a*r-o*i),f=2*(o*t-s*r),u=2*(s*i-a*t);return this.x=t+c*l+a*u-o*f,this.y=i+c*f+o*l-s*u,this.z=r+c*u+s*f-a*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[4]*i+s[8]*r,this.y=s[1]*t+s[5]*i+s[9]*r,this.z=s[2]*t+s[6]*i+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const i=e.x,r=e.y,s=e.z,a=t.x,o=t.y,c=t.z;return this.x=r*c-s*o,this.y=s*a-i*c,this.z=i*o-r*a,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return ma.copy(this).projectOnVector(e),this.sub(ma)}reflect(e){return this.sub(ma.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(Gt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y,r=this.z-e.z;return t*t+i*i+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){const r=Math.sin(t)*e;return this.x=r*Math.sin(i),this.y=Math.cos(t)*e,this.z=r*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const ma=new X,Sf=new Ls;class Ki{constructor(e=new X(1/0,1/0,1/0),t=new X(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(gn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(gn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const i=gn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const i=e.geometry;if(i!==void 0){const s=i.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=s.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,gn):gn.fromBufferAttribute(s,a),gn.applyMatrix4(e.matrixWorld),this.expandByPoint(gn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Vs.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Vs.copy(i.boundingBox)),Vs.applyMatrix4(e.matrixWorld),this.union(Vs)}const r=e.children;for(let s=0,a=r.length;s<a;s++)this.expandByObject(r[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,gn),gn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Zr),Gs.subVectors(this.max,Zr),ir.subVectors(e.a,Zr),rr.subVectors(e.b,Zr),sr.subVectors(e.c,Zr),ri.subVectors(rr,ir),si.subVectors(sr,rr),Ii.subVectors(ir,sr);let t=[0,-ri.z,ri.y,0,-si.z,si.y,0,-Ii.z,Ii.y,ri.z,0,-ri.x,si.z,0,-si.x,Ii.z,0,-Ii.x,-ri.y,ri.x,0,-si.y,si.x,0,-Ii.y,Ii.x,0];return!_a(t,ir,rr,sr,Gs)||(t=[1,0,0,0,1,0,0,0,1],!_a(t,ir,rr,sr,Gs))?!1:(Ws.crossVectors(ri,si),t=[Ws.x,Ws.y,Ws.z],_a(t,ir,rr,sr,Gs))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,gn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(gn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Bn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Bn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Bn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Bn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Bn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Bn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Bn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Bn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Bn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}}const Bn=[new X,new X,new X,new X,new X,new X,new X,new X],gn=new X,Vs=new Ki,ir=new X,rr=new X,sr=new X,ri=new X,si=new X,Ii=new X,Zr=new X,Gs=new X,Ws=new X,Li=new X;function _a(n,e,t,i,r){for(let s=0,a=n.length-3;s<=a;s+=3){Li.fromArray(n,s);const o=r.x*Math.abs(Li.x)+r.y*Math.abs(Li.y)+r.z*Math.abs(Li.z),c=e.dot(Li),l=t.dot(Li),f=i.dot(Li);if(Math.max(-Math.max(c,l,f),Math.min(c,l,f))>o)return!1}return!0}const Lm=new Ki,Kr=new X,ga=new X;class Xr{constructor(e=new X,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const i=this.center;t!==void 0?i.copy(t):Lm.setFromPoints(e).getCenter(i);let r=0;for(let s=0,a=e.length;s<a;s++)r=Math.max(r,i.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Kr.subVectors(e,this.center);const t=Kr.lengthSq();if(t>this.radius*this.radius){const i=Math.sqrt(t),r=(i-this.radius)*.5;this.center.addScaledVector(Kr,r/i),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(ga.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Kr.copy(e.center).add(ga)),this.expandByPoint(Kr.copy(e.center).sub(ga))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}}const kn=new X,va=new X,Xs=new X,oi=new X,xa=new X,$s=new X,ba=new X;class Dm{constructor(e=new X,t=new X(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,kn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=kn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(kn.copy(this.origin).addScaledVector(this.direction,t),kn.distanceToSquared(e))}distanceSqToSegment(e,t,i,r){va.copy(e).add(t).multiplyScalar(.5),Xs.copy(t).sub(e).normalize(),oi.copy(this.origin).sub(va);const s=e.distanceTo(t)*.5,a=-this.direction.dot(Xs),o=oi.dot(this.direction),c=-oi.dot(Xs),l=oi.lengthSq(),f=Math.abs(1-a*a);let u,h,d,_;if(f>0)if(u=a*c-o,h=a*o-c,_=s*f,u>=0)if(h>=-_)if(h<=_){const g=1/f;u*=g,h*=g,d=u*(u+a*h+2*o)+h*(a*u+h+2*c)+l}else h=s,u=Math.max(0,-(a*h+o)),d=-u*u+h*(h+2*c)+l;else h=-s,u=Math.max(0,-(a*h+o)),d=-u*u+h*(h+2*c)+l;else h<=-_?(u=Math.max(0,-(-a*s+o)),h=u>0?-s:Math.min(Math.max(-s,-c),s),d=-u*u+h*(h+2*c)+l):h<=_?(u=0,h=Math.min(Math.max(-s,-c),s),d=h*(h+2*c)+l):(u=Math.max(0,-(a*s+o)),h=u>0?s:Math.min(Math.max(-s,-c),s),d=-u*u+h*(h+2*c)+l);else h=a>0?-s:s,u=Math.max(0,-(a*h+o)),d=-u*u+h*(h+2*c)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(va).addScaledVector(Xs,h),d}intersectSphere(e,t){kn.subVectors(e.center,this.origin);const i=kn.dot(this.direction),r=kn.dot(kn)-i*i,s=e.radius*e.radius;if(r>s)return null;const a=Math.sqrt(s-r),o=i-a,c=i+a;return c<0?null:o<0?this.at(c,t):this.at(o,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){const i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,r,s,a,o,c;const l=1/this.direction.x,f=1/this.direction.y,u=1/this.direction.z,h=this.origin;return l>=0?(i=(e.min.x-h.x)*l,r=(e.max.x-h.x)*l):(i=(e.max.x-h.x)*l,r=(e.min.x-h.x)*l),f>=0?(s=(e.min.y-h.y)*f,a=(e.max.y-h.y)*f):(s=(e.max.y-h.y)*f,a=(e.min.y-h.y)*f),i>a||s>r||((s>i||isNaN(i))&&(i=s),(a<r||isNaN(r))&&(r=a),u>=0?(o=(e.min.z-h.z)*u,c=(e.max.z-h.z)*u):(o=(e.max.z-h.z)*u,c=(e.min.z-h.z)*u),i>c||o>r)||((o>i||i!==i)&&(i=o),(c<r||r!==r)&&(r=c),r<0)?null:this.at(i>=0?i:r,t)}intersectsBox(e){return this.intersectBox(e,kn)!==null}intersectTriangle(e,t,i,r,s){xa.subVectors(t,e),$s.subVectors(i,e),ba.crossVectors(xa,$s);let a=this.direction.dot(ba),o;if(a>0){if(r)return null;o=1}else if(a<0)o=-1,a=-a;else return null;oi.subVectors(this.origin,e);const c=o*this.direction.dot($s.crossVectors(oi,$s));if(c<0)return null;const l=o*this.direction.dot(xa.cross(oi));if(l<0||c+l>a)return null;const f=-o*oi.dot(ba);return f<0?null:this.at(f/a,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class pt{constructor(e,t,i,r,s,a,o,c,l,f,u,h,d,_,g,m){pt.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,a,o,c,l,f,u,h,d,_,g,m)}set(e,t,i,r,s,a,o,c,l,f,u,h,d,_,g,m){const p=this.elements;return p[0]=e,p[4]=t,p[8]=i,p[12]=r,p[1]=s,p[5]=a,p[9]=o,p[13]=c,p[2]=l,p[6]=f,p[10]=u,p[14]=h,p[3]=d,p[7]=_,p[11]=g,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new pt().fromArray(this.elements)}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){const t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){const t=this.elements,i=e.elements,r=1/or.setFromMatrixColumn(e,0).length(),s=1/or.setFromMatrixColumn(e,1).length(),a=1/or.setFromMatrixColumn(e,2).length();return t[0]=i[0]*r,t[1]=i[1]*r,t[2]=i[2]*r,t[3]=0,t[4]=i[4]*s,t[5]=i[5]*s,t[6]=i[6]*s,t[7]=0,t[8]=i[8]*a,t[9]=i[9]*a,t[10]=i[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,i=e.x,r=e.y,s=e.z,a=Math.cos(i),o=Math.sin(i),c=Math.cos(r),l=Math.sin(r),f=Math.cos(s),u=Math.sin(s);if(e.order==="XYZ"){const h=a*f,d=a*u,_=o*f,g=o*u;t[0]=c*f,t[4]=-c*u,t[8]=l,t[1]=d+_*l,t[5]=h-g*l,t[9]=-o*c,t[2]=g-h*l,t[6]=_+d*l,t[10]=a*c}else if(e.order==="YXZ"){const h=c*f,d=c*u,_=l*f,g=l*u;t[0]=h+g*o,t[4]=_*o-d,t[8]=a*l,t[1]=a*u,t[5]=a*f,t[9]=-o,t[2]=d*o-_,t[6]=g+h*o,t[10]=a*c}else if(e.order==="ZXY"){const h=c*f,d=c*u,_=l*f,g=l*u;t[0]=h-g*o,t[4]=-a*u,t[8]=_+d*o,t[1]=d+_*o,t[5]=a*f,t[9]=g-h*o,t[2]=-a*l,t[6]=o,t[10]=a*c}else if(e.order==="ZYX"){const h=a*f,d=a*u,_=o*f,g=o*u;t[0]=c*f,t[4]=_*l-d,t[8]=h*l+g,t[1]=c*u,t[5]=g*l+h,t[9]=d*l-_,t[2]=-l,t[6]=o*c,t[10]=a*c}else if(e.order==="YZX"){const h=a*c,d=a*l,_=o*c,g=o*l;t[0]=c*f,t[4]=g-h*u,t[8]=_*u+d,t[1]=u,t[5]=a*f,t[9]=-o*f,t[2]=-l*f,t[6]=d*u+_,t[10]=h-g*u}else if(e.order==="XZY"){const h=a*c,d=a*l,_=o*c,g=o*l;t[0]=c*f,t[4]=-u,t[8]=l*f,t[1]=h*u+g,t[5]=a*f,t[9]=d*u-_,t[2]=_*u-d,t[6]=o*f,t[10]=g*u+h}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Um,e,Nm)}lookAt(e,t,i){const r=this.elements;return Qt.subVectors(e,t),Qt.lengthSq()===0&&(Qt.z=1),Qt.normalize(),ai.crossVectors(i,Qt),ai.lengthSq()===0&&(Math.abs(i.z)===1?Qt.x+=1e-4:Qt.z+=1e-4,Qt.normalize(),ai.crossVectors(i,Qt)),ai.normalize(),qs.crossVectors(Qt,ai),r[0]=ai.x,r[4]=qs.x,r[8]=Qt.x,r[1]=ai.y,r[5]=qs.y,r[9]=Qt.y,r[2]=ai.z,r[6]=qs.z,r[10]=Qt.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,r=t.elements,s=this.elements,a=i[0],o=i[4],c=i[8],l=i[12],f=i[1],u=i[5],h=i[9],d=i[13],_=i[2],g=i[6],m=i[10],p=i[14],S=i[3],E=i[7],b=i[11],P=i[15],R=r[0],A=r[4],T=r[8],x=r[12],v=r[1],y=r[5],I=r[9],H=r[13],V=r[2],D=r[6],L=r[10],ie=r[14],j=r[3],pe=r[7],xe=r[11],Re=r[15];return s[0]=a*R+o*v+c*V+l*j,s[4]=a*A+o*y+c*D+l*pe,s[8]=a*T+o*I+c*L+l*xe,s[12]=a*x+o*H+c*ie+l*Re,s[1]=f*R+u*v+h*V+d*j,s[5]=f*A+u*y+h*D+d*pe,s[9]=f*T+u*I+h*L+d*xe,s[13]=f*x+u*H+h*ie+d*Re,s[2]=_*R+g*v+m*V+p*j,s[6]=_*A+g*y+m*D+p*pe,s[10]=_*T+g*I+m*L+p*xe,s[14]=_*x+g*H+m*ie+p*Re,s[3]=S*R+E*v+b*V+P*j,s[7]=S*A+E*y+b*D+P*pe,s[11]=S*T+E*I+b*L+P*xe,s[15]=S*x+E*H+b*ie+P*Re,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[4],r=e[8],s=e[12],a=e[1],o=e[5],c=e[9],l=e[13],f=e[2],u=e[6],h=e[10],d=e[14],_=e[3],g=e[7],m=e[11],p=e[15];return _*(+s*c*u-r*l*u-s*o*h+i*l*h+r*o*d-i*c*d)+g*(+t*c*d-t*l*h+s*a*h-r*a*d+r*l*f-s*c*f)+m*(+t*l*u-t*o*d-s*a*u+i*a*d+s*o*f-i*l*f)+p*(-r*o*f-t*c*u+t*o*h+r*a*u-i*a*h+i*c*f)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){const r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=i),this}invert(){const e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],a=e[4],o=e[5],c=e[6],l=e[7],f=e[8],u=e[9],h=e[10],d=e[11],_=e[12],g=e[13],m=e[14],p=e[15],S=u*m*l-g*h*l+g*c*d-o*m*d-u*c*p+o*h*p,E=_*h*l-f*m*l-_*c*d+a*m*d+f*c*p-a*h*p,b=f*g*l-_*u*l+_*o*d-a*g*d-f*o*p+a*u*p,P=_*u*c-f*g*c-_*o*h+a*g*h+f*o*m-a*u*m,R=t*S+i*E+r*b+s*P;if(R===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const A=1/R;return e[0]=S*A,e[1]=(g*h*s-u*m*s-g*r*d+i*m*d+u*r*p-i*h*p)*A,e[2]=(o*m*s-g*c*s+g*r*l-i*m*l-o*r*p+i*c*p)*A,e[3]=(u*c*s-o*h*s-u*r*l+i*h*l+o*r*d-i*c*d)*A,e[4]=E*A,e[5]=(f*m*s-_*h*s+_*r*d-t*m*d-f*r*p+t*h*p)*A,e[6]=(_*c*s-a*m*s-_*r*l+t*m*l+a*r*p-t*c*p)*A,e[7]=(a*h*s-f*c*s+f*r*l-t*h*l-a*r*d+t*c*d)*A,e[8]=b*A,e[9]=(_*u*s-f*g*s-_*i*d+t*g*d+f*i*p-t*u*p)*A,e[10]=(a*g*s-_*o*s+_*i*l-t*g*l-a*i*p+t*o*p)*A,e[11]=(f*o*s-a*u*s-f*i*l+t*u*l+a*i*d-t*o*d)*A,e[12]=P*A,e[13]=(f*g*r-_*u*r+_*i*h-t*g*h-f*i*m+t*u*m)*A,e[14]=(_*o*r-a*g*r-_*i*c+t*g*c+a*i*m-t*o*m)*A,e[15]=(a*u*r-f*o*r+f*i*c-t*u*c-a*i*h+t*o*h)*A,this}scale(e){const t=this.elements,i=e.x,r=e.y,s=e.z;return t[0]*=i,t[4]*=r,t[8]*=s,t[1]*=i,t[5]*=r,t[9]*=s,t[2]*=i,t[6]*=r,t[10]*=s,t[3]*=i,t[7]*=r,t[11]*=s,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,r))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const i=Math.cos(t),r=Math.sin(t),s=1-i,a=e.x,o=e.y,c=e.z,l=s*a,f=s*o;return this.set(l*a+i,l*o-r*c,l*c+r*o,0,l*o+r*c,f*o+i,f*c-r*a,0,l*c-r*o,f*c+r*a,s*c*c+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,r,s,a){return this.set(1,i,s,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,i){const r=this.elements,s=t._x,a=t._y,o=t._z,c=t._w,l=s+s,f=a+a,u=o+o,h=s*l,d=s*f,_=s*u,g=a*f,m=a*u,p=o*u,S=c*l,E=c*f,b=c*u,P=i.x,R=i.y,A=i.z;return r[0]=(1-(g+p))*P,r[1]=(d+b)*P,r[2]=(_-E)*P,r[3]=0,r[4]=(d-b)*R,r[5]=(1-(h+p))*R,r[6]=(m+S)*R,r[7]=0,r[8]=(_+E)*A,r[9]=(m-S)*A,r[10]=(1-(h+g))*A,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,i){const r=this.elements;let s=or.set(r[0],r[1],r[2]).length();const a=or.set(r[4],r[5],r[6]).length(),o=or.set(r[8],r[9],r[10]).length();this.determinant()<0&&(s=-s),e.x=r[12],e.y=r[13],e.z=r[14],vn.copy(this);const l=1/s,f=1/a,u=1/o;return vn.elements[0]*=l,vn.elements[1]*=l,vn.elements[2]*=l,vn.elements[4]*=f,vn.elements[5]*=f,vn.elements[6]*=f,vn.elements[8]*=u,vn.elements[9]*=u,vn.elements[10]*=u,t.setFromRotationMatrix(vn),i.x=s,i.y=a,i.z=o,this}makePerspective(e,t,i,r,s,a,o=Yn){const c=this.elements,l=2*s/(t-e),f=2*s/(i-r),u=(t+e)/(t-e),h=(i+r)/(i-r);let d,_;if(o===Yn)d=-(a+s)/(a-s),_=-2*a*s/(a-s);else if(o===Uo)d=-a/(a-s),_=-a*s/(a-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=l,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=f,c[9]=h,c[13]=0,c[2]=0,c[6]=0,c[10]=d,c[14]=_,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,i,r,s,a,o=Yn){const c=this.elements,l=1/(t-e),f=1/(i-r),u=1/(a-s),h=(t+e)*l,d=(i+r)*f;let _,g;if(o===Yn)_=(a+s)*u,g=-2*u;else if(o===Uo)_=s*u,g=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-h,c[1]=0,c[5]=2*f,c[9]=0,c[13]=-d,c[2]=0,c[6]=0,c[10]=g,c[14]=-_,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){const t=this.elements,i=e.elements;for(let r=0;r<16;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}}const or=new X,vn=new pt,Um=new X(0,0,0),Nm=new X(1,1,1),ai=new X,qs=new X,Qt=new X,yf=new pt,Ef=new Ls;class Jn{constructor(e=0,t=0,i=0,r=Jn.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,r=this._order){return this._x=e,this._y=t,this._z=i,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){const r=e.elements,s=r[0],a=r[4],o=r[8],c=r[1],l=r[5],f=r[9],u=r[2],h=r[6],d=r[10];switch(t){case"XYZ":this._y=Math.asin(Gt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-f,d),this._z=Math.atan2(-a,s)):(this._x=Math.atan2(h,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Gt(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,s),this._z=0);break;case"ZXY":this._x=Math.asin(Gt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,s));break;case"ZYX":this._y=Math.asin(-Gt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(h,d),this._z=Math.atan2(c,s)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(Gt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-f,l),this._y=Math.atan2(-u,s)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-Gt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(h,l),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-f,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return yf.makeRotationFromQuaternion(e),this.setFromRotationMatrix(yf,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Ef.setFromEuler(this),this.setFromQuaternion(Ef,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Jn.DEFAULT_ORDER="XYZ";class wd{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let Fm=0;const wf=new X,ar=new Ls,zn=new pt,Ys=new X,Jr=new X,Om=new X,Bm=new Ls,Tf=new X(1,0,0),Af=new X(0,1,0),Rf=new X(0,0,1),Cf={type:"added"},km={type:"removed"},cr={type:"childadded",child:null},Ma={type:"childremoved",child:null};class sn extends Gr{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Fm++}),this.uuid=Wr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=sn.DEFAULT_UP.clone();const e=new X,t=new Jn,i=new Ls,r=new X(1,1,1);function s(){i.setFromEuler(t,!1)}function a(){t.setFromQuaternion(i,void 0,!1)}t._onChange(s),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new pt},normalMatrix:{value:new Ye}}),this.matrix=new pt,this.matrixWorld=new pt,this.matrixAutoUpdate=sn.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=sn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new wd,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return ar.setFromAxisAngle(e,t),this.quaternion.multiply(ar),this}rotateOnWorldAxis(e,t){return ar.setFromAxisAngle(e,t),this.quaternion.premultiply(ar),this}rotateX(e){return this.rotateOnAxis(Tf,e)}rotateY(e){return this.rotateOnAxis(Af,e)}rotateZ(e){return this.rotateOnAxis(Rf,e)}translateOnAxis(e,t){return wf.copy(e).applyQuaternion(this.quaternion),this.position.add(wf.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Tf,e)}translateY(e){return this.translateOnAxis(Af,e)}translateZ(e){return this.translateOnAxis(Rf,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(zn.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?Ys.copy(e):Ys.set(e,t,i);const r=this.parent;this.updateWorldMatrix(!0,!1),Jr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?zn.lookAt(Jr,Ys,this.up):zn.lookAt(Ys,Jr,this.up),this.quaternion.setFromRotationMatrix(zn),r&&(zn.extractRotation(r.matrixWorld),ar.setFromRotationMatrix(zn),this.quaternion.premultiply(ar.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Cf),cr.child=e,this.dispatchEvent(cr),cr.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(km),Ma.child=e,this.dispatchEvent(Ma),Ma.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),zn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),zn.multiply(e.parent.matrixWorld)),e.applyMatrix4(zn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Cf),cr.child=e,this.dispatchEvent(cr),cr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,r=this.children.length;i<r;i++){const a=this.children[i].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);const r=this.children;for(let s=0,a=r.length;s<a;s++)r[s].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Jr,e,Om),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Jr,Bm,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t){const i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){const r=this.children;for(let s=0,a=r.length;s<a;s++)r[s].updateWorldMatrix(!1,!0)}}toJSON(e){const t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const r={};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.visibility=this._visibility,r.active=this._active,r.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.geometryCount=this._geometryCount,r.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere={center:r.boundingSphere.center.toArray(),radius:r.boundingSphere.radius}),this.boundingBox!==null&&(r.boundingBox={min:r.boundingBox.min.toArray(),max:r.boundingBox.max.toArray()}));function s(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const c=o.shapes;if(Array.isArray(c))for(let l=0,f=c.length;l<f;l++){const u=c[l];s(e.shapes,u)}else s(e.shapes,c)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(s(e.materials,this.material[c]));r.material=o}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let o=0;o<this.children.length;o++)r.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let o=0;o<this.animations.length;o++){const c=this.animations[o];r.animations.push(s(e.animations,c))}}if(t){const o=a(e.geometries),c=a(e.materials),l=a(e.textures),f=a(e.images),u=a(e.shapes),h=a(e.skeletons),d=a(e.animations),_=a(e.nodes);o.length>0&&(i.geometries=o),c.length>0&&(i.materials=c),l.length>0&&(i.textures=l),f.length>0&&(i.images=f),u.length>0&&(i.shapes=u),h.length>0&&(i.skeletons=h),d.length>0&&(i.animations=d),_.length>0&&(i.nodes=_)}return i.object=r,i;function a(o){const c=[];for(const l in o){const f=o[l];delete f.metadata,c.push(f)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){const r=e.children[i];this.add(r.clone())}return this}}sn.DEFAULT_UP=new X(0,1,0);sn.DEFAULT_MATRIX_AUTO_UPDATE=!0;sn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const xn=new X,Hn=new X,Sa=new X,Vn=new X,lr=new X,fr=new X,Pf=new X,ya=new X,Ea=new X,wa=new X,Ta=new vt,Aa=new vt,Ra=new vt;class En{constructor(e=new X,t=new X,i=new X){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,r){r.subVectors(i,t),xn.subVectors(e,t),r.cross(xn);const s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,t,i,r,s){xn.subVectors(r,t),Hn.subVectors(i,t),Sa.subVectors(e,t);const a=xn.dot(xn),o=xn.dot(Hn),c=xn.dot(Sa),l=Hn.dot(Hn),f=Hn.dot(Sa),u=a*l-o*o;if(u===0)return s.set(0,0,0),null;const h=1/u,d=(l*c-o*f)*h,_=(a*f-o*c)*h;return s.set(1-d-_,_,d)}static containsPoint(e,t,i,r){return this.getBarycoord(e,t,i,r,Vn)===null?!1:Vn.x>=0&&Vn.y>=0&&Vn.x+Vn.y<=1}static getInterpolation(e,t,i,r,s,a,o,c){return this.getBarycoord(e,t,i,r,Vn)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(s,Vn.x),c.addScaledVector(a,Vn.y),c.addScaledVector(o,Vn.z),c)}static getInterpolatedAttribute(e,t,i,r,s,a){return Ta.setScalar(0),Aa.setScalar(0),Ra.setScalar(0),Ta.fromBufferAttribute(e,t),Aa.fromBufferAttribute(e,i),Ra.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(Ta,s.x),a.addScaledVector(Aa,s.y),a.addScaledVector(Ra,s.z),a}static isFrontFacing(e,t,i,r){return xn.subVectors(i,t),Hn.subVectors(e,t),xn.cross(Hn).dot(r)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,r){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,i,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return xn.subVectors(this.c,this.b),Hn.subVectors(this.a,this.b),xn.cross(Hn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return En.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return En.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,r,s){return En.getInterpolation(e,this.a,this.b,this.c,t,i,r,s)}containsPoint(e){return En.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return En.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const i=this.a,r=this.b,s=this.c;let a,o;lr.subVectors(r,i),fr.subVectors(s,i),ya.subVectors(e,i);const c=lr.dot(ya),l=fr.dot(ya);if(c<=0&&l<=0)return t.copy(i);Ea.subVectors(e,r);const f=lr.dot(Ea),u=fr.dot(Ea);if(f>=0&&u<=f)return t.copy(r);const h=c*u-f*l;if(h<=0&&c>=0&&f<=0)return a=c/(c-f),t.copy(i).addScaledVector(lr,a);wa.subVectors(e,s);const d=lr.dot(wa),_=fr.dot(wa);if(_>=0&&d<=_)return t.copy(s);const g=d*l-c*_;if(g<=0&&l>=0&&_<=0)return o=l/(l-_),t.copy(i).addScaledVector(fr,o);const m=f*_-d*u;if(m<=0&&u-f>=0&&d-_>=0)return Pf.subVectors(s,r),o=(u-f)/(u-f+(d-_)),t.copy(r).addScaledVector(Pf,o);const p=1/(m+g+h);return a=g*p,o=h*p,t.copy(i).addScaledVector(lr,a).addScaledVector(fr,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const Td={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ci={h:0,s:0,l:0},js={h:0,s:0,l:0};function Ca(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}class it{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){const r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Ft){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,tt.toWorkingColorSpace(this,t),this}setRGB(e,t,i,r=tt.workingColorSpace){return this.r=e,this.g=t,this.b=i,tt.toWorkingColorSpace(this,r),this}setHSL(e,t,i,r=tt.workingColorSpace){if(e=Ml(e,1),t=Gt(t,0,1),i=Gt(i,0,1),t===0)this.r=this.g=this.b=i;else{const s=i<=.5?i*(1+t):i+t-i*t,a=2*i-s;this.r=Ca(a,s,e+1/3),this.g=Ca(a,s,e),this.b=Ca(a,s,e-1/3)}return tt.toWorkingColorSpace(this,r),this}setStyle(e,t=Ft){function i(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s;const a=r[1],o=r[2];switch(a){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,t);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){const s=r[1],a=s.length;if(a===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(s,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Ft){const i=Td[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Zn(e.r),this.g=Zn(e.g),this.b=Zn(e.b),this}copyLinearToSRGB(e){return this.r=Ar(e.r),this.g=Ar(e.g),this.b=Ar(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Ft){return tt.fromWorkingColorSpace(Ut.copy(this),e),Math.round(Gt(Ut.r*255,0,255))*65536+Math.round(Gt(Ut.g*255,0,255))*256+Math.round(Gt(Ut.b*255,0,255))}getHexString(e=Ft){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=tt.workingColorSpace){tt.fromWorkingColorSpace(Ut.copy(this),t);const i=Ut.r,r=Ut.g,s=Ut.b,a=Math.max(i,r,s),o=Math.min(i,r,s);let c,l;const f=(o+a)/2;if(o===a)c=0,l=0;else{const u=a-o;switch(l=f<=.5?u/(a+o):u/(2-a-o),a){case i:c=(r-s)/u+(r<s?6:0);break;case r:c=(s-i)/u+2;break;case s:c=(i-r)/u+4;break}c/=6}return e.h=c,e.s=l,e.l=f,e}getRGB(e,t=tt.workingColorSpace){return tt.fromWorkingColorSpace(Ut.copy(this),t),e.r=Ut.r,e.g=Ut.g,e.b=Ut.b,e}getStyle(e=Ft){tt.fromWorkingColorSpace(Ut.copy(this),e);const t=Ut.r,i=Ut.g,r=Ut.b;return e!==Ft?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(r*255)})`}offsetHSL(e,t,i){return this.getHSL(ci),this.setHSL(ci.h+e,ci.s+t,ci.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(ci),e.getHSL(js);const i=_s(ci.h,js.h,t),r=_s(ci.s,js.s,t),s=_s(ci.l,js.l,t);return this.setHSL(i,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,i=this.g,r=this.b,s=e.elements;return this.r=s[0]*t+s[3]*i+s[6]*r,this.g=s[1]*t+s[4]*i+s[7]*r,this.b=s[2]*t+s[5]*i+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Ut=new it;it.NAMES=Td;let zm=0;class Jo extends Gr{static get type(){return"Material"}get type(){return this.constructor.type}set type(e){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:zm++}),this.uuid=Wr(),this.name="",this.blending=wr,this.side=wi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=lc,this.blendDst=fc,this.blendEquation=zi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new it(0,0,0),this.blendAlpha=0,this.depthFunc=Ur,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=uf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=tr,this.stencilZFail=tr,this.stencilZPass=tr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const i=e[t];if(i===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}const r=this[t];if(r===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(i):r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==wr&&(i.blending=this.blending),this.side!==wi&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==lc&&(i.blendSrc=this.blendSrc),this.blendDst!==fc&&(i.blendDst=this.blendDst),this.blendEquation!==zi&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==Ur&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==uf&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==tr&&(i.stencilFail=this.stencilFail),this.stencilZFail!==tr&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==tr&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function r(s){const a=[];for(const o in s){const c=s[o];delete c.metadata,a.push(c)}return a}if(t){const s=r(e.textures),a=r(e.images);s.length>0&&(i.textures=s),a.length>0&&(i.images=a)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let i=null;if(t!==null){const r=t.length;i=new Array(r);for(let s=0;s!==r;++s)i[s]=t[s].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class Xt extends Jo{static get type(){return"MeshBasicMaterial"}constructor(e){super(),this.isMeshBasicMaterial=!0,this.color=new it(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Jn,this.combine=fd,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const St=new X,Zs=new ft;class on{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=df,this.updateRanges=[],this.gpuType=Dn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=t.array[i+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)Zs.fromBufferAttribute(this,t),Zs.applyMatrix3(e),this.setXY(t,Zs.x,Zs.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)St.fromBufferAttribute(this,t),St.applyMatrix3(e),this.setXYZ(t,St.x,St.y,St.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)St.fromBufferAttribute(this,t),St.applyMatrix4(e),this.setXYZ(t,St.x,St.y,St.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)St.fromBufferAttribute(this,t),St.applyNormalMatrix(e),this.setXYZ(t,St.x,St.y,St.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)St.fromBufferAttribute(this,t),St.transformDirection(e),this.setXYZ(t,St.x,St.y,St.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=xr(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=kt(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=xr(t,this.array)),t}setX(e,t){return this.normalized&&(t=kt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=xr(t,this.array)),t}setY(e,t){return this.normalized&&(t=kt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=xr(t,this.array)),t}setZ(e,t){return this.normalized&&(t=kt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=xr(t,this.array)),t}setW(e,t){return this.normalized&&(t=kt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=kt(t,this.array),i=kt(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,r){return e*=this.itemSize,this.normalized&&(t=kt(t,this.array),i=kt(i,this.array),r=kt(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this}setXYZW(e,t,i,r,s){return e*=this.itemSize,this.normalized&&(t=kt(t,this.array),i=kt(i,this.array),r=kt(r,this.array),s=kt(s,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==df&&(e.usage=this.usage),e}}class Ad extends on{constructor(e,t,i){super(new Uint16Array(e),t,i)}}class Rd extends on{constructor(e,t,i){super(new Uint32Array(e),t,i)}}class Nn extends on{constructor(e,t,i){super(new Float32Array(e),t,i)}}let Hm=0;const cn=new pt,Pa=new sn,ur=new X,en=new Ki,Qr=new Ki,Ct=new X;class ei extends Gr{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Hm++}),this.uuid=Wr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Sd(e)?Rd:Ad)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const s=new Ye().getNormalMatrix(e);i.applyNormalMatrix(s),i.needsUpdate=!0}const r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return cn.makeRotationFromQuaternion(e),this.applyMatrix4(cn),this}rotateX(e){return cn.makeRotationX(e),this.applyMatrix4(cn),this}rotateY(e){return cn.makeRotationY(e),this.applyMatrix4(cn),this}rotateZ(e){return cn.makeRotationZ(e),this.applyMatrix4(cn),this}translate(e,t,i){return cn.makeTranslation(e,t,i),this.applyMatrix4(cn),this}scale(e,t,i){return cn.makeScale(e,t,i),this.applyMatrix4(cn),this}lookAt(e){return Pa.lookAt(e),Pa.updateMatrix(),this.applyMatrix4(Pa.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ur).negate(),this.translate(ur.x,ur.y,ur.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const i=[];for(let r=0,s=e.length;r<s;r++){const a=e[r];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Nn(i,3))}else{for(let i=0,r=t.count;i<r;i++){const s=e[i];t.setXYZ(i,s.x,s.y,s.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ki);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new X(-1/0,-1/0,-1/0),new X(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,r=t.length;i<r;i++){const s=t[i];en.setFromBufferAttribute(s),this.morphTargetsRelative?(Ct.addVectors(this.boundingBox.min,en.min),this.boundingBox.expandByPoint(Ct),Ct.addVectors(this.boundingBox.max,en.max),this.boundingBox.expandByPoint(Ct)):(this.boundingBox.expandByPoint(en.min),this.boundingBox.expandByPoint(en.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Xr);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new X,1/0);return}if(e){const i=this.boundingSphere.center;if(en.setFromBufferAttribute(e),t)for(let s=0,a=t.length;s<a;s++){const o=t[s];Qr.setFromBufferAttribute(o),this.morphTargetsRelative?(Ct.addVectors(en.min,Qr.min),en.expandByPoint(Ct),Ct.addVectors(en.max,Qr.max),en.expandByPoint(Ct)):(en.expandByPoint(Qr.min),en.expandByPoint(Qr.max))}en.getCenter(i);let r=0;for(let s=0,a=e.count;s<a;s++)Ct.fromBufferAttribute(e,s),r=Math.max(r,i.distanceToSquared(Ct));if(t)for(let s=0,a=t.length;s<a;s++){const o=t[s],c=this.morphTargetsRelative;for(let l=0,f=o.count;l<f;l++)Ct.fromBufferAttribute(o,l),c&&(ur.fromBufferAttribute(e,l),Ct.add(ur)),r=Math.max(r,i.distanceToSquared(Ct))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=t.position,r=t.normal,s=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new on(new Float32Array(4*i.count),4));const a=this.getAttribute("tangent"),o=[],c=[];for(let T=0;T<i.count;T++)o[T]=new X,c[T]=new X;const l=new X,f=new X,u=new X,h=new ft,d=new ft,_=new ft,g=new X,m=new X;function p(T,x,v){l.fromBufferAttribute(i,T),f.fromBufferAttribute(i,x),u.fromBufferAttribute(i,v),h.fromBufferAttribute(s,T),d.fromBufferAttribute(s,x),_.fromBufferAttribute(s,v),f.sub(l),u.sub(l),d.sub(h),_.sub(h);const y=1/(d.x*_.y-_.x*d.y);isFinite(y)&&(g.copy(f).multiplyScalar(_.y).addScaledVector(u,-d.y).multiplyScalar(y),m.copy(u).multiplyScalar(d.x).addScaledVector(f,-_.x).multiplyScalar(y),o[T].add(g),o[x].add(g),o[v].add(g),c[T].add(m),c[x].add(m),c[v].add(m))}let S=this.groups;S.length===0&&(S=[{start:0,count:e.count}]);for(let T=0,x=S.length;T<x;++T){const v=S[T],y=v.start,I=v.count;for(let H=y,V=y+I;H<V;H+=3)p(e.getX(H+0),e.getX(H+1),e.getX(H+2))}const E=new X,b=new X,P=new X,R=new X;function A(T){P.fromBufferAttribute(r,T),R.copy(P);const x=o[T];E.copy(x),E.sub(P.multiplyScalar(P.dot(x))).normalize(),b.crossVectors(R,x);const y=b.dot(c[T])<0?-1:1;a.setXYZW(T,E.x,E.y,E.z,y)}for(let T=0,x=S.length;T<x;++T){const v=S[T],y=v.start,I=v.count;for(let H=y,V=y+I;H<V;H+=3)A(e.getX(H+0)),A(e.getX(H+1)),A(e.getX(H+2))}}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new on(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let h=0,d=i.count;h<d;h++)i.setXYZ(h,0,0,0);const r=new X,s=new X,a=new X,o=new X,c=new X,l=new X,f=new X,u=new X;if(e)for(let h=0,d=e.count;h<d;h+=3){const _=e.getX(h+0),g=e.getX(h+1),m=e.getX(h+2);r.fromBufferAttribute(t,_),s.fromBufferAttribute(t,g),a.fromBufferAttribute(t,m),f.subVectors(a,s),u.subVectors(r,s),f.cross(u),o.fromBufferAttribute(i,_),c.fromBufferAttribute(i,g),l.fromBufferAttribute(i,m),o.add(f),c.add(f),l.add(f),i.setXYZ(_,o.x,o.y,o.z),i.setXYZ(g,c.x,c.y,c.z),i.setXYZ(m,l.x,l.y,l.z)}else for(let h=0,d=t.count;h<d;h+=3)r.fromBufferAttribute(t,h+0),s.fromBufferAttribute(t,h+1),a.fromBufferAttribute(t,h+2),f.subVectors(a,s),u.subVectors(r,s),f.cross(u),i.setXYZ(h+0,f.x,f.y,f.z),i.setXYZ(h+1,f.x,f.y,f.z),i.setXYZ(h+2,f.x,f.y,f.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)Ct.fromBufferAttribute(e,t),Ct.normalize(),e.setXYZ(t,Ct.x,Ct.y,Ct.z)}toNonIndexed(){function e(o,c){const l=o.array,f=o.itemSize,u=o.normalized,h=new l.constructor(c.length*f);let d=0,_=0;for(let g=0,m=c.length;g<m;g++){o.isInterleavedBufferAttribute?d=c[g]*o.data.stride+o.offset:d=c[g]*f;for(let p=0;p<f;p++)h[_++]=l[d++]}return new on(h,f,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new ei,i=this.index.array,r=this.attributes;for(const o in r){const c=r[o],l=e(c,i);t.setAttribute(o,l)}const s=this.morphAttributes;for(const o in s){const c=[],l=s[o];for(let f=0,u=l.length;f<u;f++){const h=l[f],d=e(h,i);c.push(d)}t.morphAttributes[o]=c}t.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,c=a.length;o<c;o++){const l=a[o];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){const e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const c=this.parameters;for(const l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const i=this.attributes;for(const c in i){const l=i[c];e.data.attributes[c]=l.toJSON(e.data)}const r={};let s=!1;for(const c in this.morphAttributes){const l=this.morphAttributes[c],f=[];for(let u=0,h=l.length;u<h;u++){const d=l[u];f.push(d.toJSON(e.data))}f.length>0&&(r[c]=f,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(e.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const i=e.index;i!==null&&this.setIndex(i.clone(t));const r=e.attributes;for(const l in r){const f=r[l];this.setAttribute(l,f.clone(t))}const s=e.morphAttributes;for(const l in s){const f=[],u=s[l];for(let h=0,d=u.length;h<d;h++)f.push(u[h].clone(t));this.morphAttributes[l]=f}this.morphTargetsRelative=e.morphTargetsRelative;const a=e.groups;for(let l=0,f=a.length;l<f;l++){const u=a[l];this.addGroup(u.start,u.count,u.materialIndex)}const o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());const c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const If=new pt,Di=new Dm,Ks=new Xr,Lf=new X,Js=new X,Qs=new X,eo=new X,Ia=new X,to=new X,Df=new X,no=new X;class $t extends sn{constructor(e=new ei,t=new Xt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){const o=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}getVertexPosition(e,t){const i=this.geometry,r=i.attributes.position,s=i.morphAttributes.position,a=i.morphTargetsRelative;t.fromBufferAttribute(r,e);const o=this.morphTargetInfluences;if(s&&o){to.set(0,0,0);for(let c=0,l=s.length;c<l;c++){const f=o[c],u=s[c];f!==0&&(Ia.fromBufferAttribute(u,e),a?to.addScaledVector(Ia,f):to.addScaledVector(Ia.sub(t),f))}t.add(to)}return t}raycast(e,t){const i=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Ks.copy(i.boundingSphere),Ks.applyMatrix4(s),Di.copy(e.ray).recast(e.near),!(Ks.containsPoint(Di.origin)===!1&&(Di.intersectSphere(Ks,Lf)===null||Di.origin.distanceToSquared(Lf)>(e.far-e.near)**2))&&(If.copy(s).invert(),Di.copy(e.ray).applyMatrix4(If),!(i.boundingBox!==null&&Di.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,Di)))}_computeIntersections(e,t,i){let r;const s=this.geometry,a=this.material,o=s.index,c=s.attributes.position,l=s.attributes.uv,f=s.attributes.uv1,u=s.attributes.normal,h=s.groups,d=s.drawRange;if(o!==null)if(Array.isArray(a))for(let _=0,g=h.length;_<g;_++){const m=h[_],p=a[m.materialIndex],S=Math.max(m.start,d.start),E=Math.min(o.count,Math.min(m.start+m.count,d.start+d.count));for(let b=S,P=E;b<P;b+=3){const R=o.getX(b),A=o.getX(b+1),T=o.getX(b+2);r=io(this,p,e,i,l,f,u,R,A,T),r&&(r.faceIndex=Math.floor(b/3),r.face.materialIndex=m.materialIndex,t.push(r))}}else{const _=Math.max(0,d.start),g=Math.min(o.count,d.start+d.count);for(let m=_,p=g;m<p;m+=3){const S=o.getX(m),E=o.getX(m+1),b=o.getX(m+2);r=io(this,a,e,i,l,f,u,S,E,b),r&&(r.faceIndex=Math.floor(m/3),t.push(r))}}else if(c!==void 0)if(Array.isArray(a))for(let _=0,g=h.length;_<g;_++){const m=h[_],p=a[m.materialIndex],S=Math.max(m.start,d.start),E=Math.min(c.count,Math.min(m.start+m.count,d.start+d.count));for(let b=S,P=E;b<P;b+=3){const R=b,A=b+1,T=b+2;r=io(this,p,e,i,l,f,u,R,A,T),r&&(r.faceIndex=Math.floor(b/3),r.face.materialIndex=m.materialIndex,t.push(r))}}else{const _=Math.max(0,d.start),g=Math.min(c.count,d.start+d.count);for(let m=_,p=g;m<p;m+=3){const S=m,E=m+1,b=m+2;r=io(this,a,e,i,l,f,u,S,E,b),r&&(r.faceIndex=Math.floor(m/3),t.push(r))}}}}function Vm(n,e,t,i,r,s,a,o){let c;if(e.side===qt?c=i.intersectTriangle(a,s,r,!0,o):c=i.intersectTriangle(r,s,a,e.side===wi,o),c===null)return null;no.copy(o),no.applyMatrix4(n.matrixWorld);const l=t.ray.origin.distanceTo(no);return l<t.near||l>t.far?null:{distance:l,point:no.clone(),object:n}}function io(n,e,t,i,r,s,a,o,c,l){n.getVertexPosition(o,Js),n.getVertexPosition(c,Qs),n.getVertexPosition(l,eo);const f=Vm(n,e,t,i,Js,Qs,eo,Df);if(f){const u=new X;En.getBarycoord(Df,Js,Qs,eo,u),r&&(f.uv=En.getInterpolatedAttribute(r,o,c,l,u,new ft)),s&&(f.uv1=En.getInterpolatedAttribute(s,o,c,l,u,new ft)),a&&(f.normal=En.getInterpolatedAttribute(a,o,c,l,u,new X),f.normal.dot(i.direction)>0&&f.normal.multiplyScalar(-1));const h={a:o,b:c,c:l,normal:new X,materialIndex:0};En.getNormal(Js,Qs,eo,h.normal),f.face=h,f.barycoord=u}return f}class Ds extends ei{constructor(e=1,t=1,i=1,r=1,s=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:r,heightSegments:s,depthSegments:a};const o=this;r=Math.floor(r),s=Math.floor(s),a=Math.floor(a);const c=[],l=[],f=[],u=[];let h=0,d=0;_("z","y","x",-1,-1,i,t,e,a,s,0),_("z","y","x",1,-1,i,t,-e,a,s,1),_("x","z","y",1,1,e,i,t,r,a,2),_("x","z","y",1,-1,e,i,-t,r,a,3),_("x","y","z",1,-1,e,t,i,r,s,4),_("x","y","z",-1,-1,e,t,-i,r,s,5),this.setIndex(c),this.setAttribute("position",new Nn(l,3)),this.setAttribute("normal",new Nn(f,3)),this.setAttribute("uv",new Nn(u,2));function _(g,m,p,S,E,b,P,R,A,T,x){const v=b/A,y=P/T,I=b/2,H=P/2,V=R/2,D=A+1,L=T+1;let ie=0,j=0;const pe=new X;for(let xe=0;xe<L;xe++){const Re=xe*y-H;for(let oe=0;oe<D;oe++){const Q=oe*v-I;pe[g]=Q*S,pe[m]=Re*E,pe[p]=V,l.push(pe.x,pe.y,pe.z),pe[g]=0,pe[m]=0,pe[p]=R>0?1:-1,f.push(pe.x,pe.y,pe.z),u.push(oe/A),u.push(1-xe/T),ie+=1}}for(let xe=0;xe<T;xe++)for(let Re=0;Re<A;Re++){const oe=h+Re+D*xe,Q=h+Re+D*(xe+1),U=h+(Re+1)+D*(xe+1),O=h+(Re+1)+D*xe;c.push(oe,Q,O),c.push(Q,U,O),j+=6}o.addGroup(d,j,x),d+=j,h+=ie}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ds(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function kr(n){const e={};for(const t in n){e[t]={};for(const i in n[t]){const r=n[t][i];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=r.clone():Array.isArray(r)?e[t][i]=r.slice():e[t][i]=r}}return e}function zt(n){const e={};for(let t=0;t<n.length;t++){const i=kr(n[t]);for(const r in i)e[r]=i[r]}return e}function Gm(n){const e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function Cd(n){const e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:tt.workingColorSpace}const Wm={clone:kr,merge:zt};var Xm=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,$m=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Ti extends Jo{static get type(){return"ShaderMaterial"}constructor(e){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Xm,this.fragmentShader=$m,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=kr(e.uniforms),this.uniformsGroups=Gm(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const r in this.uniforms){const a=this.uniforms[r].value;a&&a.isTexture?t.uniforms[r]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[r]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[r]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[r]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[r]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[r]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[r]={type:"m4",value:a.toArray()}:t.uniforms[r]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const i={};for(const r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}}class Pd extends sn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new pt,this.projectionMatrix=new pt,this.projectionMatrixInverse=new pt,this.coordinateSystem=Yn}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const li=new X,Uf=new ft,Nf=new ft;class un extends Pd{constructor(e=50,t=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=Ss*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(ms*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Ss*2*Math.atan(Math.tan(ms*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){li.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(li.x,li.y).multiplyScalar(-e/li.z),li.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(li.x,li.y).multiplyScalar(-e/li.z)}getViewSize(e,t){return this.getViewBounds(e,Uf,Nf),t.subVectors(Nf,Uf)}setViewOffset(e,t,i,r,s,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(ms*.5*this.fov)/this.zoom,i=2*t,r=this.aspect*i,s=-.5*r;const a=this.view;if(this.view!==null&&this.view.enabled){const c=a.fullWidth,l=a.fullHeight;s+=a.offsetX*r/c,t-=a.offsetY*i/l,r*=a.width/c,i*=a.height/l}const o=this.filmOffset;o!==0&&(s+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,t,t-i,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}const dr=-90,hr=1;class qm extends sn{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const r=new un(dr,hr,e,t);r.layers=this.layers,this.add(r);const s=new un(dr,hr,e,t);s.layers=this.layers,this.add(s);const a=new un(dr,hr,e,t);a.layers=this.layers,this.add(a);const o=new un(dr,hr,e,t);o.layers=this.layers,this.add(o);const c=new un(dr,hr,e,t);c.layers=this.layers,this.add(c);const l=new un(dr,hr,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[i,r,s,a,o,c]=t;for(const l of t)this.remove(l);if(e===Yn)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===Uo)i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[s,a,o,c,l,f]=this.children,u=e.getRenderTarget(),h=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),_=e.xr.enabled;e.xr.enabled=!1;const g=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,r),e.render(t,s),e.setRenderTarget(i,1,r),e.render(t,a),e.setRenderTarget(i,2,r),e.render(t,o),e.setRenderTarget(i,3,r),e.render(t,c),e.setRenderTarget(i,4,r),e.render(t,l),i.texture.generateMipmaps=g,e.setRenderTarget(i,5,r),e.render(t,f),e.setRenderTarget(u,h,d),e.xr.enabled=_,i.texture.needsPMREMUpdate=!0}}class Id extends Bt{constructor(e,t,i,r,s,a,o,c,l,f){e=e!==void 0?e:[],t=t!==void 0?t:Nr,super(e,t,i,r,s,a,o,c,l,f),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class Ym extends ji{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const i={width:e,height:e,depth:1},r=[i,i,i,i,i,i];this.texture=new Id(r,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:Ln}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new Ds(5,5,5),s=new Ti({name:"CubemapFromEquirect",uniforms:kr(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:qt,blending:Mi});s.uniforms.tEquirect.value=t;const a=new $t(r,s),o=t.minFilter;return t.minFilter===Gi&&(t.minFilter=Ln),new qm(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t,i,r){const s=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,i,r);e.setRenderTarget(s)}}const La=new X,jm=new X,Zm=new Ye;class Bi{constructor(e=new X(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,r){return this.normal.set(e,t,i),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){const r=La.subVectors(i,t).cross(jm.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){const i=e.delta(La),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const s=-(e.start.dot(this.normal)+this.constant)/r;return s<0||s>1?null:t.copy(e.start).addScaledVector(i,s)}intersectsLine(e){const t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const i=t||Zm.getNormalMatrix(e),r=this.coplanarPoint(La).applyMatrix4(e),s=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Ui=new Xr,ro=new X;class Ld{constructor(e=new Bi,t=new Bi,i=new Bi,r=new Bi,s=new Bi,a=new Bi){this.planes=[e,t,i,r,s,a]}set(e,t,i,r,s,a){const o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(i),o[3].copy(r),o[4].copy(s),o[5].copy(a),this}copy(e){const t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=Yn){const i=this.planes,r=e.elements,s=r[0],a=r[1],o=r[2],c=r[3],l=r[4],f=r[5],u=r[6],h=r[7],d=r[8],_=r[9],g=r[10],m=r[11],p=r[12],S=r[13],E=r[14],b=r[15];if(i[0].setComponents(c-s,h-l,m-d,b-p).normalize(),i[1].setComponents(c+s,h+l,m+d,b+p).normalize(),i[2].setComponents(c+a,h+f,m+_,b+S).normalize(),i[3].setComponents(c-a,h-f,m-_,b-S).normalize(),i[4].setComponents(c-o,h-u,m-g,b-E).normalize(),t===Yn)i[5].setComponents(c+o,h+u,m+g,b+E).normalize();else if(t===Uo)i[5].setComponents(o,u,g,E).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Ui.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Ui.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Ui)}intersectsSprite(e){return Ui.center.set(0,0,0),Ui.radius=.7071067811865476,Ui.applyMatrix4(e.matrixWorld),this.intersectsSphere(Ui)}intersectsSphere(e){const t=this.planes,i=e.center,r=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(i)<r)return!1;return!0}intersectsBox(e){const t=this.planes;for(let i=0;i<6;i++){const r=t[i];if(ro.x=r.normal.x>0?e.max.x:e.min.x,ro.y=r.normal.y>0?e.max.y:e.min.y,ro.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(ro)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function Dd(){let n=null,e=!1,t=null,i=null;function r(s,a){t(s,a),i=n.requestAnimationFrame(r)}return{start:function(){e!==!0&&t!==null&&(i=n.requestAnimationFrame(r),e=!0)},stop:function(){n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){n=s}}}function Km(n){const e=new WeakMap;function t(o,c){const l=o.array,f=o.usage,u=l.byteLength,h=n.createBuffer();n.bindBuffer(c,h),n.bufferData(c,l,f),o.onUploadCallback();let d;if(l instanceof Float32Array)d=n.FLOAT;else if(l instanceof Uint16Array)o.isFloat16BufferAttribute?d=n.HALF_FLOAT:d=n.UNSIGNED_SHORT;else if(l instanceof Int16Array)d=n.SHORT;else if(l instanceof Uint32Array)d=n.UNSIGNED_INT;else if(l instanceof Int32Array)d=n.INT;else if(l instanceof Int8Array)d=n.BYTE;else if(l instanceof Uint8Array)d=n.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)d=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:h,type:d,bytesPerElement:l.BYTES_PER_ELEMENT,version:o.version,size:u}}function i(o,c,l){const f=c.array,u=c.updateRanges;if(n.bindBuffer(l,o),u.length===0)n.bufferSubData(l,0,f);else{u.sort((d,_)=>d.start-_.start);let h=0;for(let d=1;d<u.length;d++){const _=u[h],g=u[d];g.start<=_.start+_.count+1?_.count=Math.max(_.count,g.start+g.count-_.start):(++h,u[h]=g)}u.length=h+1;for(let d=0,_=u.length;d<_;d++){const g=u[d];n.bufferSubData(l,g.start*f.BYTES_PER_ELEMENT,f,g.start,g.count)}c.clearUpdateRanges()}c.onUploadCallback()}function r(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function s(o){o.isInterleavedBufferAttribute&&(o=o.data);const c=e.get(o);c&&(n.deleteBuffer(c.buffer),e.delete(o))}function a(o,c){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const f=e.get(o);(!f||f.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const l=e.get(o);if(l===void 0)e.set(o,t(o,c));else if(l.version<o.version){if(l.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(l.buffer,o,c),l.version=o.version}}return{get:r,remove:s,update:a}}class Ri extends ei{constructor(e=1,t=1,i=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:r};const s=e/2,a=t/2,o=Math.floor(i),c=Math.floor(r),l=o+1,f=c+1,u=e/o,h=t/c,d=[],_=[],g=[],m=[];for(let p=0;p<f;p++){const S=p*h-a;for(let E=0;E<l;E++){const b=E*u-s;_.push(b,-S,0),g.push(0,0,1),m.push(E/o),m.push(1-p/c)}}for(let p=0;p<c;p++)for(let S=0;S<o;S++){const E=S+l*p,b=S+l*(p+1),P=S+1+l*(p+1),R=S+1+l*p;d.push(E,b,R),d.push(b,P,R)}this.setIndex(d),this.setAttribute("position",new Nn(_,3)),this.setAttribute("normal",new Nn(g,3)),this.setAttribute("uv",new Nn(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ri(e.width,e.height,e.widthSegments,e.heightSegments)}}var Jm=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Qm=`#ifdef USE_ALPHAHASH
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
#endif`,e0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,t0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,n0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,i0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,r0=`#ifdef USE_AOMAP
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
#endif`,s0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,o0=`#ifdef USE_BATCHING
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
#endif`,a0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,c0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,l0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,f0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,u0=`#ifdef USE_IRIDESCENCE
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
#endif`,d0=`#ifdef USE_BUMPMAP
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
#endif`,h0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,p0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,m0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,_0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,g0=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,v0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,x0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,b0=`#if defined( USE_COLOR_ALPHA )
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
#endif`,M0=`#define PI 3.141592653589793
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
} // validated`,S0=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,y0=`vec3 transformedNormal = objectNormal;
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
#endif`,E0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,w0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,T0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,A0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,R0="gl_FragColor = linearToOutputTexel( gl_FragColor );",C0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,P0=`#ifdef USE_ENVMAP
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
#endif`,I0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,L0=`#ifdef USE_ENVMAP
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
#endif`,D0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,U0=`#ifdef USE_ENVMAP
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
#endif`,N0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,F0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,O0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,B0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,k0=`#ifdef USE_GRADIENTMAP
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
}`,z0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,H0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,V0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,G0=`uniform bool receiveShadow;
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
#endif`,W0=`#ifdef USE_ENVMAP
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
#endif`,X0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,$0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,q0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Y0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,j0=`PhysicalMaterial material;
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
#endif`,Z0=`struct PhysicalMaterial {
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
}`,K0=`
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
#endif`,J0=`#if defined( RE_IndirectDiffuse )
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
#endif`,Q0=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,e_=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,t_=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,n_=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,i_=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,r_=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,s_=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,o_=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,a_=`#if defined( USE_POINTS_UV )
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
#endif`,c_=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,l_=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,f_=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,u_=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,d_=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,h_=`#ifdef USE_MORPHTARGETS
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
#endif`,p_=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,m_=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,__=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,g_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,v_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,x_=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,b_=`#ifdef USE_NORMALMAP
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
#endif`,M_=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,S_=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,y_=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,E_=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,w_=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,T_=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,A_=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,R_=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,C_=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,P_=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,I_=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,L_=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,D_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,U_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,N_=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,F_=`float getShadowMask() {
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
}`,O_=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,B_=`#ifdef USE_SKINNING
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
#endif`,k_=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,z_=`#ifdef USE_SKINNING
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
#endif`,H_=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,V_=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,G_=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,W_=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,X_=`#ifdef USE_TRANSMISSION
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
#endif`,$_=`#ifdef USE_TRANSMISSION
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
#endif`,q_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Y_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,j_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Z_=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const K_=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,J_=`uniform sampler2D t2D;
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
}`,Q_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,eg=`#ifdef ENVMAP_TYPE_CUBE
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
}`,tg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,ng=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ig=`#include <common>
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
}`,rg=`#if DEPTH_PACKING == 3200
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
}`,sg=`#define DISTANCE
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
}`,og=`#define DISTANCE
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
}`,ag=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,cg=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,lg=`uniform float scale;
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
}`,fg=`uniform vec3 diffuse;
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
}`,ug=`#include <common>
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
}`,dg=`uniform vec3 diffuse;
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
}`,hg=`#define LAMBERT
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
}`,pg=`#define LAMBERT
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
}`,mg=`#define MATCAP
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
}`,_g=`#define MATCAP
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
}`,gg=`#define NORMAL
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
}`,vg=`#define NORMAL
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
}`,xg=`#define PHONG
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
}`,bg=`#define PHONG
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
}`,Mg=`#define STANDARD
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
}`,Sg=`#define STANDARD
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
}`,yg=`#define TOON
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
}`,Eg=`#define TOON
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
}`,wg=`uniform float size;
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
}`,Tg=`uniform vec3 diffuse;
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
}`,Ag=`#include <common>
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
}`,Rg=`uniform vec3 color;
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
}`,Cg=`uniform float rotation;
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
}`,Pg=`uniform vec3 diffuse;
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
}`,Ze={alphahash_fragment:Jm,alphahash_pars_fragment:Qm,alphamap_fragment:e0,alphamap_pars_fragment:t0,alphatest_fragment:n0,alphatest_pars_fragment:i0,aomap_fragment:r0,aomap_pars_fragment:s0,batching_pars_vertex:o0,batching_vertex:a0,begin_vertex:c0,beginnormal_vertex:l0,bsdfs:f0,iridescence_fragment:u0,bumpmap_pars_fragment:d0,clipping_planes_fragment:h0,clipping_planes_pars_fragment:p0,clipping_planes_pars_vertex:m0,clipping_planes_vertex:_0,color_fragment:g0,color_pars_fragment:v0,color_pars_vertex:x0,color_vertex:b0,common:M0,cube_uv_reflection_fragment:S0,defaultnormal_vertex:y0,displacementmap_pars_vertex:E0,displacementmap_vertex:w0,emissivemap_fragment:T0,emissivemap_pars_fragment:A0,colorspace_fragment:R0,colorspace_pars_fragment:C0,envmap_fragment:P0,envmap_common_pars_fragment:I0,envmap_pars_fragment:L0,envmap_pars_vertex:D0,envmap_physical_pars_fragment:W0,envmap_vertex:U0,fog_vertex:N0,fog_pars_vertex:F0,fog_fragment:O0,fog_pars_fragment:B0,gradientmap_pars_fragment:k0,lightmap_pars_fragment:z0,lights_lambert_fragment:H0,lights_lambert_pars_fragment:V0,lights_pars_begin:G0,lights_toon_fragment:X0,lights_toon_pars_fragment:$0,lights_phong_fragment:q0,lights_phong_pars_fragment:Y0,lights_physical_fragment:j0,lights_physical_pars_fragment:Z0,lights_fragment_begin:K0,lights_fragment_maps:J0,lights_fragment_end:Q0,logdepthbuf_fragment:e_,logdepthbuf_pars_fragment:t_,logdepthbuf_pars_vertex:n_,logdepthbuf_vertex:i_,map_fragment:r_,map_pars_fragment:s_,map_particle_fragment:o_,map_particle_pars_fragment:a_,metalnessmap_fragment:c_,metalnessmap_pars_fragment:l_,morphinstance_vertex:f_,morphcolor_vertex:u_,morphnormal_vertex:d_,morphtarget_pars_vertex:h_,morphtarget_vertex:p_,normal_fragment_begin:m_,normal_fragment_maps:__,normal_pars_fragment:g_,normal_pars_vertex:v_,normal_vertex:x_,normalmap_pars_fragment:b_,clearcoat_normal_fragment_begin:M_,clearcoat_normal_fragment_maps:S_,clearcoat_pars_fragment:y_,iridescence_pars_fragment:E_,opaque_fragment:w_,packing:T_,premultiplied_alpha_fragment:A_,project_vertex:R_,dithering_fragment:C_,dithering_pars_fragment:P_,roughnessmap_fragment:I_,roughnessmap_pars_fragment:L_,shadowmap_pars_fragment:D_,shadowmap_pars_vertex:U_,shadowmap_vertex:N_,shadowmask_pars_fragment:F_,skinbase_vertex:O_,skinning_pars_vertex:B_,skinning_vertex:k_,skinnormal_vertex:z_,specularmap_fragment:H_,specularmap_pars_fragment:V_,tonemapping_fragment:G_,tonemapping_pars_fragment:W_,transmission_fragment:X_,transmission_pars_fragment:$_,uv_pars_fragment:q_,uv_pars_vertex:Y_,uv_vertex:j_,worldpos_vertex:Z_,background_vert:K_,background_frag:J_,backgroundCube_vert:Q_,backgroundCube_frag:eg,cube_vert:tg,cube_frag:ng,depth_vert:ig,depth_frag:rg,distanceRGBA_vert:sg,distanceRGBA_frag:og,equirect_vert:ag,equirect_frag:cg,linedashed_vert:lg,linedashed_frag:fg,meshbasic_vert:ug,meshbasic_frag:dg,meshlambert_vert:hg,meshlambert_frag:pg,meshmatcap_vert:mg,meshmatcap_frag:_g,meshnormal_vert:gg,meshnormal_frag:vg,meshphong_vert:xg,meshphong_frag:bg,meshphysical_vert:Mg,meshphysical_frag:Sg,meshtoon_vert:yg,meshtoon_frag:Eg,points_vert:wg,points_frag:Tg,shadow_vert:Ag,shadow_frag:Rg,sprite_vert:Cg,sprite_frag:Pg},ge={common:{diffuse:{value:new it(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ye},alphaMap:{value:null},alphaMapTransform:{value:new Ye},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ye}},envmap:{envMap:{value:null},envMapRotation:{value:new Ye},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ye}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ye}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ye},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ye},normalScale:{value:new ft(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ye},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ye}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ye}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ye}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new it(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new it(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ye},alphaTest:{value:0},uvTransform:{value:new Ye}},sprite:{diffuse:{value:new it(16777215)},opacity:{value:1},center:{value:new ft(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ye},alphaMap:{value:null},alphaMapTransform:{value:new Ye},alphaTest:{value:0}}},In={basic:{uniforms:zt([ge.common,ge.specularmap,ge.envmap,ge.aomap,ge.lightmap,ge.fog]),vertexShader:Ze.meshbasic_vert,fragmentShader:Ze.meshbasic_frag},lambert:{uniforms:zt([ge.common,ge.specularmap,ge.envmap,ge.aomap,ge.lightmap,ge.emissivemap,ge.bumpmap,ge.normalmap,ge.displacementmap,ge.fog,ge.lights,{emissive:{value:new it(0)}}]),vertexShader:Ze.meshlambert_vert,fragmentShader:Ze.meshlambert_frag},phong:{uniforms:zt([ge.common,ge.specularmap,ge.envmap,ge.aomap,ge.lightmap,ge.emissivemap,ge.bumpmap,ge.normalmap,ge.displacementmap,ge.fog,ge.lights,{emissive:{value:new it(0)},specular:{value:new it(1118481)},shininess:{value:30}}]),vertexShader:Ze.meshphong_vert,fragmentShader:Ze.meshphong_frag},standard:{uniforms:zt([ge.common,ge.envmap,ge.aomap,ge.lightmap,ge.emissivemap,ge.bumpmap,ge.normalmap,ge.displacementmap,ge.roughnessmap,ge.metalnessmap,ge.fog,ge.lights,{emissive:{value:new it(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ze.meshphysical_vert,fragmentShader:Ze.meshphysical_frag},toon:{uniforms:zt([ge.common,ge.aomap,ge.lightmap,ge.emissivemap,ge.bumpmap,ge.normalmap,ge.displacementmap,ge.gradientmap,ge.fog,ge.lights,{emissive:{value:new it(0)}}]),vertexShader:Ze.meshtoon_vert,fragmentShader:Ze.meshtoon_frag},matcap:{uniforms:zt([ge.common,ge.bumpmap,ge.normalmap,ge.displacementmap,ge.fog,{matcap:{value:null}}]),vertexShader:Ze.meshmatcap_vert,fragmentShader:Ze.meshmatcap_frag},points:{uniforms:zt([ge.points,ge.fog]),vertexShader:Ze.points_vert,fragmentShader:Ze.points_frag},dashed:{uniforms:zt([ge.common,ge.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ze.linedashed_vert,fragmentShader:Ze.linedashed_frag},depth:{uniforms:zt([ge.common,ge.displacementmap]),vertexShader:Ze.depth_vert,fragmentShader:Ze.depth_frag},normal:{uniforms:zt([ge.common,ge.bumpmap,ge.normalmap,ge.displacementmap,{opacity:{value:1}}]),vertexShader:Ze.meshnormal_vert,fragmentShader:Ze.meshnormal_frag},sprite:{uniforms:zt([ge.sprite,ge.fog]),vertexShader:Ze.sprite_vert,fragmentShader:Ze.sprite_frag},background:{uniforms:{uvTransform:{value:new Ye},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ze.background_vert,fragmentShader:Ze.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ye}},vertexShader:Ze.backgroundCube_vert,fragmentShader:Ze.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ze.cube_vert,fragmentShader:Ze.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ze.equirect_vert,fragmentShader:Ze.equirect_frag},distanceRGBA:{uniforms:zt([ge.common,ge.displacementmap,{referencePosition:{value:new X},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ze.distanceRGBA_vert,fragmentShader:Ze.distanceRGBA_frag},shadow:{uniforms:zt([ge.lights,ge.fog,{color:{value:new it(0)},opacity:{value:1}}]),vertexShader:Ze.shadow_vert,fragmentShader:Ze.shadow_frag}};In.physical={uniforms:zt([In.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ye},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ye},clearcoatNormalScale:{value:new ft(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ye},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ye},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ye},sheen:{value:0},sheenColor:{value:new it(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ye},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ye},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ye},transmissionSamplerSize:{value:new ft},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ye},attenuationDistance:{value:0},attenuationColor:{value:new it(0)},specularColor:{value:new it(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ye},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ye},anisotropyVector:{value:new ft},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ye}}]),vertexShader:Ze.meshphysical_vert,fragmentShader:Ze.meshphysical_frag};const so={r:0,b:0,g:0},Ni=new Jn,Ig=new pt;function Lg(n,e,t,i,r,s,a){const o=new it(0);let c=s===!0?0:1,l,f,u=null,h=0,d=null;function _(S){let E=S.isScene===!0?S.background:null;return E&&E.isTexture&&(E=(S.backgroundBlurriness>0?t:e).get(E)),E}function g(S){let E=!1;const b=_(S);b===null?p(o,c):b&&b.isColor&&(p(b,1),E=!0);const P=n.xr.getEnvironmentBlendMode();P==="additive"?i.buffers.color.setClear(0,0,0,1,a):P==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,a),(n.autoClear||E)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function m(S,E){const b=_(E);b&&(b.isCubeTexture||b.mapping===Zo)?(f===void 0&&(f=new $t(new Ds(1,1,1),new Ti({name:"BackgroundCubeMaterial",uniforms:kr(In.backgroundCube.uniforms),vertexShader:In.backgroundCube.vertexShader,fragmentShader:In.backgroundCube.fragmentShader,side:qt,depthTest:!1,depthWrite:!1,fog:!1})),f.geometry.deleteAttribute("normal"),f.geometry.deleteAttribute("uv"),f.onBeforeRender=function(P,R,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(f.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(f)),Ni.copy(E.backgroundRotation),Ni.x*=-1,Ni.y*=-1,Ni.z*=-1,b.isCubeTexture&&b.isRenderTargetTexture===!1&&(Ni.y*=-1,Ni.z*=-1),f.material.uniforms.envMap.value=b,f.material.uniforms.flipEnvMap.value=b.isCubeTexture&&b.isRenderTargetTexture===!1?-1:1,f.material.uniforms.backgroundBlurriness.value=E.backgroundBlurriness,f.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,f.material.uniforms.backgroundRotation.value.setFromMatrix4(Ig.makeRotationFromEuler(Ni)),f.material.toneMapped=tt.getTransfer(b.colorSpace)!==at,(u!==b||h!==b.version||d!==n.toneMapping)&&(f.material.needsUpdate=!0,u=b,h=b.version,d=n.toneMapping),f.layers.enableAll(),S.unshift(f,f.geometry,f.material,0,0,null)):b&&b.isTexture&&(l===void 0&&(l=new $t(new Ri(2,2),new Ti({name:"BackgroundMaterial",uniforms:kr(In.background.uniforms),vertexShader:In.background.vertexShader,fragmentShader:In.background.fragmentShader,side:wi,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(l)),l.material.uniforms.t2D.value=b,l.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,l.material.toneMapped=tt.getTransfer(b.colorSpace)!==at,b.matrixAutoUpdate===!0&&b.updateMatrix(),l.material.uniforms.uvTransform.value.copy(b.matrix),(u!==b||h!==b.version||d!==n.toneMapping)&&(l.material.needsUpdate=!0,u=b,h=b.version,d=n.toneMapping),l.layers.enableAll(),S.unshift(l,l.geometry,l.material,0,0,null))}function p(S,E){S.getRGB(so,Cd(n)),i.buffers.color.setClear(so.r,so.g,so.b,E,a)}return{getClearColor:function(){return o},setClearColor:function(S,E=1){o.set(S),c=E,p(o,c)},getClearAlpha:function(){return c},setClearAlpha:function(S){c=S,p(o,c)},render:g,addToRenderList:m}}function Dg(n,e){const t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},r=h(null);let s=r,a=!1;function o(v,y,I,H,V){let D=!1;const L=u(H,I,y);s!==L&&(s=L,l(s.object)),D=d(v,H,I,V),D&&_(v,H,I,V),V!==null&&e.update(V,n.ELEMENT_ARRAY_BUFFER),(D||a)&&(a=!1,b(v,y,I,H),V!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(V).buffer))}function c(){return n.createVertexArray()}function l(v){return n.bindVertexArray(v)}function f(v){return n.deleteVertexArray(v)}function u(v,y,I){const H=I.wireframe===!0;let V=i[v.id];V===void 0&&(V={},i[v.id]=V);let D=V[y.id];D===void 0&&(D={},V[y.id]=D);let L=D[H];return L===void 0&&(L=h(c()),D[H]=L),L}function h(v){const y=[],I=[],H=[];for(let V=0;V<t;V++)y[V]=0,I[V]=0,H[V]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:y,enabledAttributes:I,attributeDivisors:H,object:v,attributes:{},index:null}}function d(v,y,I,H){const V=s.attributes,D=y.attributes;let L=0;const ie=I.getAttributes();for(const j in ie)if(ie[j].location>=0){const xe=V[j];let Re=D[j];if(Re===void 0&&(j==="instanceMatrix"&&v.instanceMatrix&&(Re=v.instanceMatrix),j==="instanceColor"&&v.instanceColor&&(Re=v.instanceColor)),xe===void 0||xe.attribute!==Re||Re&&xe.data!==Re.data)return!0;L++}return s.attributesNum!==L||s.index!==H}function _(v,y,I,H){const V={},D=y.attributes;let L=0;const ie=I.getAttributes();for(const j in ie)if(ie[j].location>=0){let xe=D[j];xe===void 0&&(j==="instanceMatrix"&&v.instanceMatrix&&(xe=v.instanceMatrix),j==="instanceColor"&&v.instanceColor&&(xe=v.instanceColor));const Re={};Re.attribute=xe,xe&&xe.data&&(Re.data=xe.data),V[j]=Re,L++}s.attributes=V,s.attributesNum=L,s.index=H}function g(){const v=s.newAttributes;for(let y=0,I=v.length;y<I;y++)v[y]=0}function m(v){p(v,0)}function p(v,y){const I=s.newAttributes,H=s.enabledAttributes,V=s.attributeDivisors;I[v]=1,H[v]===0&&(n.enableVertexAttribArray(v),H[v]=1),V[v]!==y&&(n.vertexAttribDivisor(v,y),V[v]=y)}function S(){const v=s.newAttributes,y=s.enabledAttributes;for(let I=0,H=y.length;I<H;I++)y[I]!==v[I]&&(n.disableVertexAttribArray(I),y[I]=0)}function E(v,y,I,H,V,D,L){L===!0?n.vertexAttribIPointer(v,y,I,V,D):n.vertexAttribPointer(v,y,I,H,V,D)}function b(v,y,I,H){g();const V=H.attributes,D=I.getAttributes(),L=y.defaultAttributeValues;for(const ie in D){const j=D[ie];if(j.location>=0){let pe=V[ie];if(pe===void 0&&(ie==="instanceMatrix"&&v.instanceMatrix&&(pe=v.instanceMatrix),ie==="instanceColor"&&v.instanceColor&&(pe=v.instanceColor)),pe!==void 0){const xe=pe.normalized,Re=pe.itemSize,oe=e.get(pe);if(oe===void 0)continue;const Q=oe.buffer,U=oe.type,O=oe.bytesPerElement,q=U===n.INT||U===n.UNSIGNED_INT||pe.gpuType===pl;if(pe.isInterleavedBufferAttribute){const Y=pe.data,ae=Y.stride,le=pe.offset;if(Y.isInstancedInterleavedBuffer){for(let ue=0;ue<j.locationSize;ue++)p(j.location+ue,Y.meshPerAttribute);v.isInstancedMesh!==!0&&H._maxInstanceCount===void 0&&(H._maxInstanceCount=Y.meshPerAttribute*Y.count)}else for(let ue=0;ue<j.locationSize;ue++)m(j.location+ue);n.bindBuffer(n.ARRAY_BUFFER,Q);for(let ue=0;ue<j.locationSize;ue++)E(j.location+ue,Re/j.locationSize,U,xe,ae*O,(le+Re/j.locationSize*ue)*O,q)}else{if(pe.isInstancedBufferAttribute){for(let Y=0;Y<j.locationSize;Y++)p(j.location+Y,pe.meshPerAttribute);v.isInstancedMesh!==!0&&H._maxInstanceCount===void 0&&(H._maxInstanceCount=pe.meshPerAttribute*pe.count)}else for(let Y=0;Y<j.locationSize;Y++)m(j.location+Y);n.bindBuffer(n.ARRAY_BUFFER,Q);for(let Y=0;Y<j.locationSize;Y++)E(j.location+Y,Re/j.locationSize,U,xe,Re*O,Re/j.locationSize*Y*O,q)}}else if(L!==void 0){const xe=L[ie];if(xe!==void 0)switch(xe.length){case 2:n.vertexAttrib2fv(j.location,xe);break;case 3:n.vertexAttrib3fv(j.location,xe);break;case 4:n.vertexAttrib4fv(j.location,xe);break;default:n.vertexAttrib1fv(j.location,xe)}}}}S()}function P(){T();for(const v in i){const y=i[v];for(const I in y){const H=y[I];for(const V in H)f(H[V].object),delete H[V];delete y[I]}delete i[v]}}function R(v){if(i[v.id]===void 0)return;const y=i[v.id];for(const I in y){const H=y[I];for(const V in H)f(H[V].object),delete H[V];delete y[I]}delete i[v.id]}function A(v){for(const y in i){const I=i[y];if(I[v.id]===void 0)continue;const H=I[v.id];for(const V in H)f(H[V].object),delete H[V];delete I[v.id]}}function T(){x(),a=!0,s!==r&&(s=r,l(s.object))}function x(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:o,reset:T,resetDefaultState:x,dispose:P,releaseStatesOfGeometry:R,releaseStatesOfProgram:A,initAttributes:g,enableAttribute:m,disableUnusedAttributes:S}}function Ug(n,e,t){let i;function r(l){i=l}function s(l,f){n.drawArrays(i,l,f),t.update(f,i,1)}function a(l,f,u){u!==0&&(n.drawArraysInstanced(i,l,f,u),t.update(f,i,u))}function o(l,f,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,f,0,u);let d=0;for(let _=0;_<u;_++)d+=f[_];t.update(d,i,1)}function c(l,f,u,h){if(u===0)return;const d=e.get("WEBGL_multi_draw");if(d===null)for(let _=0;_<l.length;_++)a(l[_],f[_],h[_]);else{d.multiDrawArraysInstancedWEBGL(i,l,0,f,0,h,0,u);let _=0;for(let g=0;g<u;g++)_+=f[g]*h[g];t.update(_,i,1)}}this.setMode=r,this.render=s,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=c}function Ng(n,e,t,i){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){const A=e.get("EXT_texture_filter_anisotropic");r=n.getParameter(A.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function a(A){return!(A!==Tn&&i.convert(A)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(A){const T=A===Is&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(A!==Kn&&i.convert(A)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&A!==Dn&&!T)}function c(A){if(A==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";A="mediump"}return A==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp";const f=c(l);f!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",f,"instead."),l=f);const u=t.logarithmicDepthBuffer===!0,h=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),d=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),_=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),p=n.getParameter(n.MAX_VERTEX_ATTRIBS),S=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),E=n.getParameter(n.MAX_VARYING_VECTORS),b=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),P=_>0,R=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:u,reverseDepthBuffer:h,maxTextures:d,maxVertexTextures:_,maxTextureSize:g,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:S,maxVaryings:E,maxFragmentUniforms:b,vertexTextures:P,maxSamples:R}}function Fg(n){const e=this;let t=null,i=0,r=!1,s=!1;const a=new Bi,o=new Ye,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,h){const d=u.length!==0||h||i!==0||r;return r=h,i=u.length,d},this.beginShadows=function(){s=!0,f(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(u,h){t=f(u,h,0)},this.setState=function(u,h,d){const _=u.clippingPlanes,g=u.clipIntersection,m=u.clipShadows,p=n.get(u);if(!r||_===null||_.length===0||s&&!m)s?f(null):l();else{const S=s?0:i,E=S*4;let b=p.clippingState||null;c.value=b,b=f(_,h,E,d);for(let P=0;P!==E;++P)b[P]=t[P];p.clippingState=b,this.numIntersection=g?this.numPlanes:0,this.numPlanes+=S}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function f(u,h,d,_){const g=u!==null?u.length:0;let m=null;if(g!==0){if(m=c.value,_!==!0||m===null){const p=d+g*4,S=h.matrixWorldInverse;o.getNormalMatrix(S),(m===null||m.length<p)&&(m=new Float32Array(p));for(let E=0,b=d;E!==g;++E,b+=4)a.copy(u[E]).applyMatrix4(S,o),a.normal.toArray(m,b),m[b+3]=a.constant}c.value=m,c.needsUpdate=!0}return e.numPlanes=g,e.numIntersection=0,m}}function Og(n){let e=new WeakMap;function t(a,o){return o===vc?a.mapping=Nr:o===xc&&(a.mapping=Fr),a}function i(a){if(a&&a.isTexture){const o=a.mapping;if(o===vc||o===xc)if(e.has(a)){const c=e.get(a).texture;return t(c,a.mapping)}else{const c=a.image;if(c&&c.height>0){const l=new Ym(c.height);return l.fromEquirectangularTexture(n,a),e.set(a,l),a.addEventListener("dispose",r),t(l.texture,a.mapping)}else return null}}return a}function r(a){const o=a.target;o.removeEventListener("dispose",r);const c=e.get(o);c!==void 0&&(e.delete(o),c.dispose())}function s(){e=new WeakMap}return{get:i,dispose:s}}class Bg extends Pd{constructor(e=-1,t=1,i=1,r=-1,s=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=r,this.near=s,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,r,s,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2;let s=i-e,a=i+e,o=r+t,c=r-t;if(this.view!==null&&this.view.enabled){const l=(this.right-this.left)/this.view.fullWidth/this.zoom,f=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=l*this.view.offsetX,a=s+l*this.view.width,o-=f*this.view.offsetY,c=o-f*this.view.height}this.projectionMatrix.makeOrthographic(s,a,o,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}const yr=4,Ff=[.125,.215,.35,.446,.526,.582],Hi=20,Da=new Bg,Of=new it;let Ua=null,Na=0,Fa=0,Oa=!1;const ki=(1+Math.sqrt(5))/2,pr=1/ki,Bf=[new X(-ki,pr,0),new X(ki,pr,0),new X(-pr,0,ki),new X(pr,0,ki),new X(0,ki,-pr),new X(0,ki,pr),new X(-1,1,-1),new X(1,1,-1),new X(-1,1,1),new X(1,1,1)];class kf{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,i=.1,r=100){Ua=this._renderer.getRenderTarget(),Na=this._renderer.getActiveCubeFace(),Fa=this._renderer.getActiveMipmapLevel(),Oa=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const s=this._allocateTargets();return s.depthBuffer=!0,this._sceneToCubeUV(e,i,r,s),t>0&&this._blur(s,0,0,t),this._applyPMREM(s),this._cleanup(s),s}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Vf(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Hf(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Ua,Na,Fa),this._renderer.xr.enabled=Oa,e.scissorTest=!1,oo(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Nr||e.mapping===Fr?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Ua=this._renderer.getRenderTarget(),Na=this._renderer.getActiveCubeFace(),Fa=this._renderer.getActiveMipmapLevel(),Oa=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:Ln,minFilter:Ln,generateMipmaps:!1,type:Is,format:Tn,colorSpace:Vr,depthBuffer:!1},r=zf(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=zf(e,t,i);const{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=kg(s)),this._blurMaterial=zg(s,e,t)}return r}_compileMaterial(e){const t=new $t(this._lodPlanes[0],e);this._renderer.compile(t,Da)}_sceneToCubeUV(e,t,i,r){const o=new un(90,1,t,i),c=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],f=this._renderer,u=f.autoClear,h=f.toneMapping;f.getClearColor(Of),f.toneMapping=Si,f.autoClear=!1;const d=new Xt({name:"PMREM.Background",side:qt,depthWrite:!1,depthTest:!1}),_=new $t(new Ds,d);let g=!1;const m=e.background;m?m.isColor&&(d.color.copy(m),e.background=null,g=!0):(d.color.copy(Of),g=!0);for(let p=0;p<6;p++){const S=p%3;S===0?(o.up.set(0,c[p],0),o.lookAt(l[p],0,0)):S===1?(o.up.set(0,0,c[p]),o.lookAt(0,l[p],0)):(o.up.set(0,c[p],0),o.lookAt(0,0,l[p]));const E=this._cubeSize;oo(r,S*E,p>2?E:0,E,E),f.setRenderTarget(r),g&&f.render(_,o),f.render(e,o)}_.geometry.dispose(),_.material.dispose(),f.toneMapping=h,f.autoClear=u,e.background=m}_textureToCubeUV(e,t){const i=this._renderer,r=e.mapping===Nr||e.mapping===Fr;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=Vf()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Hf());const s=r?this._cubemapMaterial:this._equirectMaterial,a=new $t(this._lodPlanes[0],s),o=s.uniforms;o.envMap.value=e;const c=this._cubeSize;oo(t,0,0,3*c,2*c),i.setRenderTarget(t),i.render(a,Da)}_applyPMREM(e){const t=this._renderer,i=t.autoClear;t.autoClear=!1;const r=this._lodPlanes.length;for(let s=1;s<r;s++){const a=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),o=Bf[(r-s-1)%Bf.length];this._blur(e,s-1,s,a,o)}t.autoClear=i}_blur(e,t,i,r,s){const a=this._pingPongRenderTarget;this._halfBlur(e,a,t,i,r,"latitudinal",s),this._halfBlur(a,e,i,i,r,"longitudinal",s)}_halfBlur(e,t,i,r,s,a,o){const c=this._renderer,l=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const f=3,u=new $t(this._lodPlanes[r],l),h=l.uniforms,d=this._sizeLods[i]-1,_=isFinite(s)?Math.PI/(2*d):2*Math.PI/(2*Hi-1),g=s/_,m=isFinite(s)?1+Math.floor(f*g):Hi;m>Hi&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Hi}`);const p=[];let S=0;for(let A=0;A<Hi;++A){const T=A/g,x=Math.exp(-T*T/2);p.push(x),A===0?S+=x:A<m&&(S+=2*x)}for(let A=0;A<p.length;A++)p[A]=p[A]/S;h.envMap.value=e.texture,h.samples.value=m,h.weights.value=p,h.latitudinal.value=a==="latitudinal",o&&(h.poleAxis.value=o);const{_lodMax:E}=this;h.dTheta.value=_,h.mipInt.value=E-i;const b=this._sizeLods[r],P=3*b*(r>E-yr?r-E+yr:0),R=4*(this._cubeSize-b);oo(t,P,R,3*b,2*b),c.setRenderTarget(t),c.render(u,Da)}}function kg(n){const e=[],t=[],i=[];let r=n;const s=n-yr+1+Ff.length;for(let a=0;a<s;a++){const o=Math.pow(2,r);t.push(o);let c=1/o;a>n-yr?c=Ff[a-n+yr-1]:a===0&&(c=0),i.push(c);const l=1/(o-2),f=-l,u=1+l,h=[f,f,u,f,u,u,f,f,u,u,f,u],d=6,_=6,g=3,m=2,p=1,S=new Float32Array(g*_*d),E=new Float32Array(m*_*d),b=new Float32Array(p*_*d);for(let R=0;R<d;R++){const A=R%3*2/3-1,T=R>2?0:-1,x=[A,T,0,A+2/3,T,0,A+2/3,T+1,0,A,T,0,A+2/3,T+1,0,A,T+1,0];S.set(x,g*_*R),E.set(h,m*_*R);const v=[R,R,R,R,R,R];b.set(v,p*_*R)}const P=new ei;P.setAttribute("position",new on(S,g)),P.setAttribute("uv",new on(E,m)),P.setAttribute("faceIndex",new on(b,p)),e.push(P),r>yr&&r--}return{lodPlanes:e,sizeLods:t,sigmas:i}}function zf(n,e,t){const i=new ji(n,e,t);return i.texture.mapping=Zo,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function oo(n,e,t,i,r){n.viewport.set(e,t,i,r),n.scissor.set(e,t,i,r)}function zg(n,e,t){const i=new Float32Array(Hi),r=new X(0,1,0);return new Ti({name:"SphericalGaussianBlur",defines:{n:Hi,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:r}},vertexShader:Sl(),fragmentShader:`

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
		`,blending:Mi,depthTest:!1,depthWrite:!1})}function Hf(){return new Ti({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Sl(),fragmentShader:`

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
		`,blending:Mi,depthTest:!1,depthWrite:!1})}function Vf(){return new Ti({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Sl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Mi,depthTest:!1,depthWrite:!1})}function Sl(){return`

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
	`}function Hg(n){let e=new WeakMap,t=null;function i(o){if(o&&o.isTexture){const c=o.mapping,l=c===vc||c===xc,f=c===Nr||c===Fr;if(l||f){let u=e.get(o);const h=u!==void 0?u.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==h)return t===null&&(t=new kf(n)),u=l?t.fromEquirectangular(o,u):t.fromCubemap(o,u),u.texture.pmremVersion=o.pmremVersion,e.set(o,u),u.texture;if(u!==void 0)return u.texture;{const d=o.image;return l&&d&&d.height>0||f&&d&&r(d)?(t===null&&(t=new kf(n)),u=l?t.fromEquirectangular(o):t.fromCubemap(o),u.texture.pmremVersion=o.pmremVersion,e.set(o,u),o.addEventListener("dispose",s),u.texture):null}}}return o}function r(o){let c=0;const l=6;for(let f=0;f<l;f++)o[f]!==void 0&&c++;return c===l}function s(o){const c=o.target;c.removeEventListener("dispose",s);const l=e.get(c);l!==void 0&&(e.delete(c),l.dispose())}function a(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:i,dispose:a}}function Vg(n){const e={};function t(i){if(e[i]!==void 0)return e[i];let r;switch(i){case"WEBGL_depth_texture":r=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":r=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:r=n.getExtension(i)}return e[i]=r,r}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){const r=t(i);return r===null&&ls("THREE.WebGLRenderer: "+i+" extension not supported."),r}}}function Gg(n,e,t,i){const r={},s=new WeakMap;function a(u){const h=u.target;h.index!==null&&e.remove(h.index);for(const _ in h.attributes)e.remove(h.attributes[_]);for(const _ in h.morphAttributes){const g=h.morphAttributes[_];for(let m=0,p=g.length;m<p;m++)e.remove(g[m])}h.removeEventListener("dispose",a),delete r[h.id];const d=s.get(h);d&&(e.remove(d),s.delete(h)),i.releaseStatesOfGeometry(h),h.isInstancedBufferGeometry===!0&&delete h._maxInstanceCount,t.memory.geometries--}function o(u,h){return r[h.id]===!0||(h.addEventListener("dispose",a),r[h.id]=!0,t.memory.geometries++),h}function c(u){const h=u.attributes;for(const _ in h)e.update(h[_],n.ARRAY_BUFFER);const d=u.morphAttributes;for(const _ in d){const g=d[_];for(let m=0,p=g.length;m<p;m++)e.update(g[m],n.ARRAY_BUFFER)}}function l(u){const h=[],d=u.index,_=u.attributes.position;let g=0;if(d!==null){const S=d.array;g=d.version;for(let E=0,b=S.length;E<b;E+=3){const P=S[E+0],R=S[E+1],A=S[E+2];h.push(P,R,R,A,A,P)}}else if(_!==void 0){const S=_.array;g=_.version;for(let E=0,b=S.length/3-1;E<b;E+=3){const P=E+0,R=E+1,A=E+2;h.push(P,R,R,A,A,P)}}else return;const m=new(Sd(h)?Rd:Ad)(h,1);m.version=g;const p=s.get(u);p&&e.remove(p),s.set(u,m)}function f(u){const h=s.get(u);if(h){const d=u.index;d!==null&&h.version<d.version&&l(u)}else l(u);return s.get(u)}return{get:o,update:c,getWireframeAttribute:f}}function Wg(n,e,t){let i;function r(h){i=h}let s,a;function o(h){s=h.type,a=h.bytesPerElement}function c(h,d){n.drawElements(i,d,s,h*a),t.update(d,i,1)}function l(h,d,_){_!==0&&(n.drawElementsInstanced(i,d,s,h*a,_),t.update(d,i,_))}function f(h,d,_){if(_===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,d,0,s,h,0,_);let m=0;for(let p=0;p<_;p++)m+=d[p];t.update(m,i,1)}function u(h,d,_,g){if(_===0)return;const m=e.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<h.length;p++)l(h[p]/a,d[p],g[p]);else{m.multiDrawElementsInstancedWEBGL(i,d,0,s,h,0,g,0,_);let p=0;for(let S=0;S<_;S++)p+=d[S]*g[S];t.update(p,i,1)}}this.setMode=r,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=f,this.renderMultiDrawInstances=u}function Xg(n){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,a,o){switch(t.calls++,a){case n.TRIANGLES:t.triangles+=o*(s/3);break;case n.LINES:t.lines+=o*(s/2);break;case n.LINE_STRIP:t.lines+=o*(s-1);break;case n.LINE_LOOP:t.lines+=o*s;break;case n.POINTS:t.points+=o*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:i}}function $g(n,e,t){const i=new WeakMap,r=new vt;function s(a,o,c){const l=a.morphTargetInfluences,f=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=f!==void 0?f.length:0;let h=i.get(o);if(h===void 0||h.count!==u){let v=function(){T.dispose(),i.delete(o),o.removeEventListener("dispose",v)};var d=v;h!==void 0&&h.texture.dispose();const _=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,m=o.morphAttributes.color!==void 0,p=o.morphAttributes.position||[],S=o.morphAttributes.normal||[],E=o.morphAttributes.color||[];let b=0;_===!0&&(b=1),g===!0&&(b=2),m===!0&&(b=3);let P=o.attributes.position.count*b,R=1;P>e.maxTextureSize&&(R=Math.ceil(P/e.maxTextureSize),P=e.maxTextureSize);const A=new Float32Array(P*R*4*u),T=new Ed(A,P,R,u);T.type=Dn,T.needsUpdate=!0;const x=b*4;for(let y=0;y<u;y++){const I=p[y],H=S[y],V=E[y],D=P*R*4*y;for(let L=0;L<I.count;L++){const ie=L*x;_===!0&&(r.fromBufferAttribute(I,L),A[D+ie+0]=r.x,A[D+ie+1]=r.y,A[D+ie+2]=r.z,A[D+ie+3]=0),g===!0&&(r.fromBufferAttribute(H,L),A[D+ie+4]=r.x,A[D+ie+5]=r.y,A[D+ie+6]=r.z,A[D+ie+7]=0),m===!0&&(r.fromBufferAttribute(V,L),A[D+ie+8]=r.x,A[D+ie+9]=r.y,A[D+ie+10]=r.z,A[D+ie+11]=V.itemSize===4?r.w:1)}}h={count:u,texture:T,size:new ft(P,R)},i.set(o,h),o.addEventListener("dispose",v)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(n,"morphTexture",a.morphTexture,t);else{let _=0;for(let m=0;m<l.length;m++)_+=l[m];const g=o.morphTargetsRelative?1:1-_;c.getUniforms().setValue(n,"morphTargetBaseInfluence",g),c.getUniforms().setValue(n,"morphTargetInfluences",l)}c.getUniforms().setValue(n,"morphTargetsTexture",h.texture,t),c.getUniforms().setValue(n,"morphTargetsTextureSize",h.size)}return{update:s}}function qg(n,e,t,i){let r=new WeakMap;function s(c){const l=i.render.frame,f=c.geometry,u=e.get(c,f);if(r.get(u)!==l&&(e.update(u),r.set(u,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",o)===!1&&c.addEventListener("dispose",o),r.get(c)!==l&&(t.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,n.ARRAY_BUFFER),r.set(c,l))),c.isSkinnedMesh){const h=c.skeleton;r.get(h)!==l&&(h.update(),r.set(h,l))}return u}function a(){r=new WeakMap}function o(c){const l=c.target;l.removeEventListener("dispose",o),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:s,dispose:a}}class Ud extends Bt{constructor(e,t,i,r,s,a,o,c,l,f=Tr){if(f!==Tr&&f!==Br)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&f===Tr&&(i=Yi),i===void 0&&f===Br&&(i=Or),super(null,r,s,a,o,c,f,i,l),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=o!==void 0?o:rn,this.minFilter=c!==void 0?c:rn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}}const Nd=new Bt,Gf=new Ud(1,1),Fd=new Ed,Od=new Im,Bd=new Id,Wf=[],Xf=[],$f=new Float32Array(16),qf=new Float32Array(9),Yf=new Float32Array(4);function $r(n,e,t){const i=n[0];if(i<=0||i>0)return n;const r=e*t;let s=Wf[r];if(s===void 0&&(s=new Float32Array(r),Wf[r]=s),e!==0){i.toArray(s,0);for(let a=1,o=0;a!==e;++a)o+=t,n[a].toArray(s,o)}return s}function At(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function Rt(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function Qo(n,e){let t=Xf[e];t===void 0&&(t=new Int32Array(e),Xf[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function Yg(n,e){const t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function jg(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(At(t,e))return;n.uniform2fv(this.addr,e),Rt(t,e)}}function Zg(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(At(t,e))return;n.uniform3fv(this.addr,e),Rt(t,e)}}function Kg(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(At(t,e))return;n.uniform4fv(this.addr,e),Rt(t,e)}}function Jg(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(At(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),Rt(t,e)}else{if(At(t,i))return;Yf.set(i),n.uniformMatrix2fv(this.addr,!1,Yf),Rt(t,i)}}function Qg(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(At(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),Rt(t,e)}else{if(At(t,i))return;qf.set(i),n.uniformMatrix3fv(this.addr,!1,qf),Rt(t,i)}}function e1(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(At(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),Rt(t,e)}else{if(At(t,i))return;$f.set(i),n.uniformMatrix4fv(this.addr,!1,$f),Rt(t,i)}}function t1(n,e){const t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function n1(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(At(t,e))return;n.uniform2iv(this.addr,e),Rt(t,e)}}function i1(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(At(t,e))return;n.uniform3iv(this.addr,e),Rt(t,e)}}function r1(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(At(t,e))return;n.uniform4iv(this.addr,e),Rt(t,e)}}function s1(n,e){const t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function o1(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(At(t,e))return;n.uniform2uiv(this.addr,e),Rt(t,e)}}function a1(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(At(t,e))return;n.uniform3uiv(this.addr,e),Rt(t,e)}}function c1(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(At(t,e))return;n.uniform4uiv(this.addr,e),Rt(t,e)}}function l1(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r);let s;this.type===n.SAMPLER_2D_SHADOW?(Gf.compareFunction=Md,s=Gf):s=Nd,t.setTexture2D(e||s,r)}function f1(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture3D(e||Od,r)}function u1(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTextureCube(e||Bd,r)}function d1(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture2DArray(e||Fd,r)}function h1(n){switch(n){case 5126:return Yg;case 35664:return jg;case 35665:return Zg;case 35666:return Kg;case 35674:return Jg;case 35675:return Qg;case 35676:return e1;case 5124:case 35670:return t1;case 35667:case 35671:return n1;case 35668:case 35672:return i1;case 35669:case 35673:return r1;case 5125:return s1;case 36294:return o1;case 36295:return a1;case 36296:return c1;case 35678:case 36198:case 36298:case 36306:case 35682:return l1;case 35679:case 36299:case 36307:return f1;case 35680:case 36300:case 36308:case 36293:return u1;case 36289:case 36303:case 36311:case 36292:return d1}}function p1(n,e){n.uniform1fv(this.addr,e)}function m1(n,e){const t=$r(e,this.size,2);n.uniform2fv(this.addr,t)}function _1(n,e){const t=$r(e,this.size,3);n.uniform3fv(this.addr,t)}function g1(n,e){const t=$r(e,this.size,4);n.uniform4fv(this.addr,t)}function v1(n,e){const t=$r(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function x1(n,e){const t=$r(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function b1(n,e){const t=$r(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function M1(n,e){n.uniform1iv(this.addr,e)}function S1(n,e){n.uniform2iv(this.addr,e)}function y1(n,e){n.uniform3iv(this.addr,e)}function E1(n,e){n.uniform4iv(this.addr,e)}function w1(n,e){n.uniform1uiv(this.addr,e)}function T1(n,e){n.uniform2uiv(this.addr,e)}function A1(n,e){n.uniform3uiv(this.addr,e)}function R1(n,e){n.uniform4uiv(this.addr,e)}function C1(n,e,t){const i=this.cache,r=e.length,s=Qo(t,r);At(i,s)||(n.uniform1iv(this.addr,s),Rt(i,s));for(let a=0;a!==r;++a)t.setTexture2D(e[a]||Nd,s[a])}function P1(n,e,t){const i=this.cache,r=e.length,s=Qo(t,r);At(i,s)||(n.uniform1iv(this.addr,s),Rt(i,s));for(let a=0;a!==r;++a)t.setTexture3D(e[a]||Od,s[a])}function I1(n,e,t){const i=this.cache,r=e.length,s=Qo(t,r);At(i,s)||(n.uniform1iv(this.addr,s),Rt(i,s));for(let a=0;a!==r;++a)t.setTextureCube(e[a]||Bd,s[a])}function L1(n,e,t){const i=this.cache,r=e.length,s=Qo(t,r);At(i,s)||(n.uniform1iv(this.addr,s),Rt(i,s));for(let a=0;a!==r;++a)t.setTexture2DArray(e[a]||Fd,s[a])}function D1(n){switch(n){case 5126:return p1;case 35664:return m1;case 35665:return _1;case 35666:return g1;case 35674:return v1;case 35675:return x1;case 35676:return b1;case 5124:case 35670:return M1;case 35667:case 35671:return S1;case 35668:case 35672:return y1;case 35669:case 35673:return E1;case 5125:return w1;case 36294:return T1;case 36295:return A1;case 36296:return R1;case 35678:case 36198:case 36298:case 36306:case 35682:return C1;case 35679:case 36299:case 36307:return P1;case 35680:case 36300:case 36308:case 36293:return I1;case 36289:case 36303:case 36311:case 36292:return L1}}class U1{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=h1(t.type)}}class N1{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=D1(t.type)}}class F1{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){const r=this.seq;for(let s=0,a=r.length;s!==a;++s){const o=r[s];o.setValue(e,t[o.id],i)}}}const Ba=/(\w+)(\])?(\[|\.)?/g;function jf(n,e){n.seq.push(e),n.map[e.id]=e}function O1(n,e,t){const i=n.name,r=i.length;for(Ba.lastIndex=0;;){const s=Ba.exec(i),a=Ba.lastIndex;let o=s[1];const c=s[2]==="]",l=s[3];if(c&&(o=o|0),l===void 0||l==="["&&a+2===r){jf(t,l===void 0?new U1(o,n,e):new N1(o,n,e));break}else{let u=t.map[o];u===void 0&&(u=new F1(o),jf(t,u)),t=u}}}class To{constructor(e,t){this.seq=[],this.map={};const i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<i;++r){const s=e.getActiveUniform(t,r),a=e.getUniformLocation(t,s.name);O1(s,a,this)}}setValue(e,t,i,r){const s=this.map[t];s!==void 0&&s.setValue(e,i,r)}setOptional(e,t,i){const r=t[i];r!==void 0&&this.setValue(e,i,r)}static upload(e,t,i,r){for(let s=0,a=t.length;s!==a;++s){const o=t[s],c=i[o.id];c.needsUpdate!==!1&&o.setValue(e,c.value,r)}}static seqWithValue(e,t){const i=[];for(let r=0,s=e.length;r!==s;++r){const a=e[r];a.id in t&&i.push(a)}return i}}function Zf(n,e,t){const i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}const B1=37297;let k1=0;function z1(n,e){const t=n.split(`
`),i=[],r=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let a=r;a<s;a++){const o=a+1;i.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return i.join(`
`)}const Kf=new Ye;function H1(n){tt._getMatrix(Kf,tt.workingColorSpace,n);const e=`mat3( ${Kf.elements.map(t=>t.toFixed(4))} )`;switch(tt.getTransfer(n)){case Ko:return[e,"LinearTransferOETF"];case at:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function Jf(n,e,t){const i=n.getShaderParameter(e,n.COMPILE_STATUS),r=n.getShaderInfoLog(e).trim();if(i&&r==="")return"";const s=/ERROR: 0:(\d+)/.exec(r);if(s){const a=parseInt(s[1]);return t.toUpperCase()+`

`+r+`

`+z1(n.getShaderSource(e),a)}else return r}function V1(n,e){const t=H1(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function G1(n,e){let t;switch(e){case Vp:t="Linear";break;case Gp:t="Reinhard";break;case Wp:t="Cineon";break;case Xp:t="ACESFilmic";break;case qp:t="AgX";break;case Yp:t="Neutral";break;case $p:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const ao=new X;function W1(){tt.getLuminanceCoefficients(ao);const n=ao.x.toFixed(4),e=ao.y.toFixed(4),t=ao.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function X1(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(fs).join(`
`)}function $1(n){const e=[];for(const t in n){const i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function q1(n,e){const t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let r=0;r<i;r++){const s=n.getActiveAttrib(e,r),a=s.name;let o=1;s.type===n.FLOAT_MAT2&&(o=2),s.type===n.FLOAT_MAT3&&(o=3),s.type===n.FLOAT_MAT4&&(o=4),t[a]={type:s.type,location:n.getAttribLocation(e,a),locationSize:o}}return t}function fs(n){return n!==""}function Qf(n,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function eu(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const Y1=/^[ \t]*#include +<([\w\d./]+)>/gm;function qc(n){return n.replace(Y1,Z1)}const j1=new Map;function Z1(n,e){let t=Ze[e];if(t===void 0){const i=j1.get(e);if(i!==void 0)t=Ze[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("Can not resolve #include <"+e+">")}return qc(t)}const K1=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function tu(n){return n.replace(K1,J1)}function J1(n,e,t,i){let r="";for(let s=parseInt(e);s<parseInt(t);s++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function nu(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}function Q1(n){let e="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===ld?e="SHADOWMAP_TYPE_PCF":n.shadowMapType===Mp?e="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===Wn&&(e="SHADOWMAP_TYPE_VSM"),e}function e2(n){let e="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case Nr:case Fr:e="ENVMAP_TYPE_CUBE";break;case Zo:e="ENVMAP_TYPE_CUBE_UV";break}return e}function t2(n){let e="ENVMAP_MODE_REFLECTION";if(n.envMap)switch(n.envMapMode){case Fr:e="ENVMAP_MODE_REFRACTION";break}return e}function n2(n){let e="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case fd:e="ENVMAP_BLENDING_MULTIPLY";break;case zp:e="ENVMAP_BLENDING_MIX";break;case Hp:e="ENVMAP_BLENDING_ADD";break}return e}function i2(n){const e=n.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),7*16)),texelHeight:i,maxMip:t}}function r2(n,e,t,i){const r=n.getContext(),s=t.defines;let a=t.vertexShader,o=t.fragmentShader;const c=Q1(t),l=e2(t),f=t2(t),u=n2(t),h=i2(t),d=X1(t),_=$1(s),g=r.createProgram();let m,p,S=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_].filter(fs).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_].filter(fs).join(`
`),p.length>0&&(p+=`
`)):(m=[nu(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+f:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(fs).join(`
`),p=[nu(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+f:"",t.envMap?"#define "+u:"",h?"#define CUBEUV_TEXEL_WIDTH "+h.texelWidth:"",h?"#define CUBEUV_TEXEL_HEIGHT "+h.texelHeight:"",h?"#define CUBEUV_MAX_MIP "+h.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Si?"#define TONE_MAPPING":"",t.toneMapping!==Si?Ze.tonemapping_pars_fragment:"",t.toneMapping!==Si?G1("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Ze.colorspace_pars_fragment,V1("linearToOutputTexel",t.outputColorSpace),W1(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(fs).join(`
`)),a=qc(a),a=Qf(a,t),a=eu(a,t),o=qc(o),o=Qf(o,t),o=eu(o,t),a=tu(a),o=tu(o),t.isRawShaderMaterial!==!0&&(S=`#version 300 es
`,m=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",t.glslVersion===hf?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===hf?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const E=S+m+a,b=S+p+o,P=Zf(r,r.VERTEX_SHADER,E),R=Zf(r,r.FRAGMENT_SHADER,b);r.attachShader(g,P),r.attachShader(g,R),t.index0AttributeName!==void 0?r.bindAttribLocation(g,0,t.index0AttributeName):t.morphTargets===!0&&r.bindAttribLocation(g,0,"position"),r.linkProgram(g);function A(y){if(n.debug.checkShaderErrors){const I=r.getProgramInfoLog(g).trim(),H=r.getShaderInfoLog(P).trim(),V=r.getShaderInfoLog(R).trim();let D=!0,L=!0;if(r.getProgramParameter(g,r.LINK_STATUS)===!1)if(D=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(r,g,P,R);else{const ie=Jf(r,P,"vertex"),j=Jf(r,R,"fragment");console.error("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(g,r.VALIDATE_STATUS)+`

Material Name: `+y.name+`
Material Type: `+y.type+`

Program Info Log: `+I+`
`+ie+`
`+j)}else I!==""?console.warn("THREE.WebGLProgram: Program Info Log:",I):(H===""||V==="")&&(L=!1);L&&(y.diagnostics={runnable:D,programLog:I,vertexShader:{log:H,prefix:m},fragmentShader:{log:V,prefix:p}})}r.deleteShader(P),r.deleteShader(R),T=new To(r,g),x=q1(r,g)}let T;this.getUniforms=function(){return T===void 0&&A(this),T};let x;this.getAttributes=function(){return x===void 0&&A(this),x};let v=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return v===!1&&(v=r.getProgramParameter(g,B1)),v},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(g),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=k1++,this.cacheKey=e,this.usedTimes=1,this.program=g,this.vertexShader=P,this.fragmentShader=R,this}let s2=0;class o2{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const t=e.vertexShader,i=e.fragmentShader,r=this._getShaderStage(t),s=this._getShaderStage(i),a=this._getShaderCacheForMaterial(e);return a.has(r)===!1&&(a.add(r),r.usedTimes++),a.has(s)===!1&&(a.add(s),s.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){const t=this.shaderCache;let i=t.get(e);return i===void 0&&(i=new a2(e),t.set(e,i)),i}}class a2{constructor(e){this.id=s2++,this.code=e,this.usedTimes=0}}function c2(n,e,t,i,r,s,a){const o=new wd,c=new o2,l=new Set,f=[],u=r.logarithmicDepthBuffer,h=r.vertexTextures;let d=r.precision;const _={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(x){return l.add(x),x===0?"uv":`uv${x}`}function m(x,v,y,I,H){const V=I.fog,D=H.geometry,L=x.isMeshStandardMaterial?I.environment:null,ie=(x.isMeshStandardMaterial?t:e).get(x.envMap||L),j=ie&&ie.mapping===Zo?ie.image.height:null,pe=_[x.type];x.precision!==null&&(d=r.getMaxPrecision(x.precision),d!==x.precision&&console.warn("THREE.WebGLProgram.getParameters:",x.precision,"not supported, using",d,"instead."));const xe=D.morphAttributes.position||D.morphAttributes.normal||D.morphAttributes.color,Re=xe!==void 0?xe.length:0;let oe=0;D.morphAttributes.position!==void 0&&(oe=1),D.morphAttributes.normal!==void 0&&(oe=2),D.morphAttributes.color!==void 0&&(oe=3);let Q,U,O,q;if(pe){const ot=In[pe];Q=ot.vertexShader,U=ot.fragmentShader}else Q=x.vertexShader,U=x.fragmentShader,c.update(x),O=c.getVertexShaderID(x),q=c.getFragmentShaderID(x);const Y=n.getRenderTarget(),ae=n.state.buffers.depth.getReversed(),le=H.isInstancedMesh===!0,ue=H.isBatchedMesh===!0,ye=!!x.map,Te=!!x.matcap,Oe=!!ie,N=!!x.aoMap,Ke=!!x.lightMap,Le=!!x.bumpMap,De=!!x.normalMap,ce=!!x.displacementMap,Ie=!!x.emissiveMap,_e=!!x.metalnessMap,C=!!x.roughnessMap,M=x.anisotropy>0,z=x.clearcoat>0,ee=x.dispersion>0,J=x.iridescence>0,$=x.sheen>0,we=x.transmission>0,be=M&&!!x.anisotropyMap,Ae=z&&!!x.clearcoatMap,Qe=z&&!!x.clearcoatNormalMap,de=z&&!!x.clearcoatRoughnessMap,Ce=J&&!!x.iridescenceMap,Ve=J&&!!x.iridescenceThicknessMap,We=$&&!!x.sheenColorMap,Pe=$&&!!x.sheenRoughnessMap,Je=!!x.specularMap,je=!!x.specularColorMap,dt=!!x.specularIntensityMap,F=we&&!!x.transmissionMap,ve=we&&!!x.thicknessMap,K=!!x.gradientMap,re=!!x.alphaMap,Ee=x.alphaTest>0,Me=!!x.alphaHash,$e=!!x.extensions;let gt=Si;x.toneMapped&&(Y===null||Y.isXRRenderTarget===!0)&&(gt=n.toneMapping);const Lt={shaderID:pe,shaderType:x.type,shaderName:x.name,vertexShader:Q,fragmentShader:U,defines:x.defines,customVertexShaderID:O,customFragmentShaderID:q,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:d,batching:ue,batchingColor:ue&&H._colorsTexture!==null,instancing:le,instancingColor:le&&H.instanceColor!==null,instancingMorph:le&&H.morphTexture!==null,supportsVertexTextures:h,outputColorSpace:Y===null?n.outputColorSpace:Y.isXRRenderTarget===!0?Y.texture.colorSpace:Vr,alphaToCoverage:!!x.alphaToCoverage,map:ye,matcap:Te,envMap:Oe,envMapMode:Oe&&ie.mapping,envMapCubeUVHeight:j,aoMap:N,lightMap:Ke,bumpMap:Le,normalMap:De,displacementMap:h&&ce,emissiveMap:Ie,normalMapObjectSpace:De&&x.normalMapType===Qp,normalMapTangentSpace:De&&x.normalMapType===Jp,metalnessMap:_e,roughnessMap:C,anisotropy:M,anisotropyMap:be,clearcoat:z,clearcoatMap:Ae,clearcoatNormalMap:Qe,clearcoatRoughnessMap:de,dispersion:ee,iridescence:J,iridescenceMap:Ce,iridescenceThicknessMap:Ve,sheen:$,sheenColorMap:We,sheenRoughnessMap:Pe,specularMap:Je,specularColorMap:je,specularIntensityMap:dt,transmission:we,transmissionMap:F,thicknessMap:ve,gradientMap:K,opaque:x.transparent===!1&&x.blending===wr&&x.alphaToCoverage===!1,alphaMap:re,alphaTest:Ee,alphaHash:Me,combine:x.combine,mapUv:ye&&g(x.map.channel),aoMapUv:N&&g(x.aoMap.channel),lightMapUv:Ke&&g(x.lightMap.channel),bumpMapUv:Le&&g(x.bumpMap.channel),normalMapUv:De&&g(x.normalMap.channel),displacementMapUv:ce&&g(x.displacementMap.channel),emissiveMapUv:Ie&&g(x.emissiveMap.channel),metalnessMapUv:_e&&g(x.metalnessMap.channel),roughnessMapUv:C&&g(x.roughnessMap.channel),anisotropyMapUv:be&&g(x.anisotropyMap.channel),clearcoatMapUv:Ae&&g(x.clearcoatMap.channel),clearcoatNormalMapUv:Qe&&g(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:de&&g(x.clearcoatRoughnessMap.channel),iridescenceMapUv:Ce&&g(x.iridescenceMap.channel),iridescenceThicknessMapUv:Ve&&g(x.iridescenceThicknessMap.channel),sheenColorMapUv:We&&g(x.sheenColorMap.channel),sheenRoughnessMapUv:Pe&&g(x.sheenRoughnessMap.channel),specularMapUv:Je&&g(x.specularMap.channel),specularColorMapUv:je&&g(x.specularColorMap.channel),specularIntensityMapUv:dt&&g(x.specularIntensityMap.channel),transmissionMapUv:F&&g(x.transmissionMap.channel),thicknessMapUv:ve&&g(x.thicknessMap.channel),alphaMapUv:re&&g(x.alphaMap.channel),vertexTangents:!!D.attributes.tangent&&(De||M),vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!D.attributes.color&&D.attributes.color.itemSize===4,pointsUvs:H.isPoints===!0&&!!D.attributes.uv&&(ye||re),fog:!!V,useFog:x.fog===!0,fogExp2:!!V&&V.isFogExp2,flatShading:x.flatShading===!0,sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:ae,skinning:H.isSkinnedMesh===!0,morphTargets:D.morphAttributes.position!==void 0,morphNormals:D.morphAttributes.normal!==void 0,morphColors:D.morphAttributes.color!==void 0,morphTargetsCount:Re,morphTextureStride:oe,numDirLights:v.directional.length,numPointLights:v.point.length,numSpotLights:v.spot.length,numSpotLightMaps:v.spotLightMap.length,numRectAreaLights:v.rectArea.length,numHemiLights:v.hemi.length,numDirLightShadows:v.directionalShadowMap.length,numPointLightShadows:v.pointShadowMap.length,numSpotLightShadows:v.spotShadowMap.length,numSpotLightShadowsWithMaps:v.numSpotLightShadowsWithMaps,numLightProbes:v.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:x.dithering,shadowMapEnabled:n.shadowMap.enabled&&y.length>0,shadowMapType:n.shadowMap.type,toneMapping:gt,decodeVideoTexture:ye&&x.map.isVideoTexture===!0&&tt.getTransfer(x.map.colorSpace)===at,decodeVideoTextureEmissive:Ie&&x.emissiveMap.isVideoTexture===!0&&tt.getTransfer(x.emissiveMap.colorSpace)===at,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===yn,flipSided:x.side===qt,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:$e&&x.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:($e&&x.extensions.multiDraw===!0||ue)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return Lt.vertexUv1s=l.has(1),Lt.vertexUv2s=l.has(2),Lt.vertexUv3s=l.has(3),l.clear(),Lt}function p(x){const v=[];if(x.shaderID?v.push(x.shaderID):(v.push(x.customVertexShaderID),v.push(x.customFragmentShaderID)),x.defines!==void 0)for(const y in x.defines)v.push(y),v.push(x.defines[y]);return x.isRawShaderMaterial===!1&&(S(v,x),E(v,x),v.push(n.outputColorSpace)),v.push(x.customProgramCacheKey),v.join()}function S(x,v){x.push(v.precision),x.push(v.outputColorSpace),x.push(v.envMapMode),x.push(v.envMapCubeUVHeight),x.push(v.mapUv),x.push(v.alphaMapUv),x.push(v.lightMapUv),x.push(v.aoMapUv),x.push(v.bumpMapUv),x.push(v.normalMapUv),x.push(v.displacementMapUv),x.push(v.emissiveMapUv),x.push(v.metalnessMapUv),x.push(v.roughnessMapUv),x.push(v.anisotropyMapUv),x.push(v.clearcoatMapUv),x.push(v.clearcoatNormalMapUv),x.push(v.clearcoatRoughnessMapUv),x.push(v.iridescenceMapUv),x.push(v.iridescenceThicknessMapUv),x.push(v.sheenColorMapUv),x.push(v.sheenRoughnessMapUv),x.push(v.specularMapUv),x.push(v.specularColorMapUv),x.push(v.specularIntensityMapUv),x.push(v.transmissionMapUv),x.push(v.thicknessMapUv),x.push(v.combine),x.push(v.fogExp2),x.push(v.sizeAttenuation),x.push(v.morphTargetsCount),x.push(v.morphAttributeCount),x.push(v.numDirLights),x.push(v.numPointLights),x.push(v.numSpotLights),x.push(v.numSpotLightMaps),x.push(v.numHemiLights),x.push(v.numRectAreaLights),x.push(v.numDirLightShadows),x.push(v.numPointLightShadows),x.push(v.numSpotLightShadows),x.push(v.numSpotLightShadowsWithMaps),x.push(v.numLightProbes),x.push(v.shadowMapType),x.push(v.toneMapping),x.push(v.numClippingPlanes),x.push(v.numClipIntersection),x.push(v.depthPacking)}function E(x,v){o.disableAll(),v.supportsVertexTextures&&o.enable(0),v.instancing&&o.enable(1),v.instancingColor&&o.enable(2),v.instancingMorph&&o.enable(3),v.matcap&&o.enable(4),v.envMap&&o.enable(5),v.normalMapObjectSpace&&o.enable(6),v.normalMapTangentSpace&&o.enable(7),v.clearcoat&&o.enable(8),v.iridescence&&o.enable(9),v.alphaTest&&o.enable(10),v.vertexColors&&o.enable(11),v.vertexAlphas&&o.enable(12),v.vertexUv1s&&o.enable(13),v.vertexUv2s&&o.enable(14),v.vertexUv3s&&o.enable(15),v.vertexTangents&&o.enable(16),v.anisotropy&&o.enable(17),v.alphaHash&&o.enable(18),v.batching&&o.enable(19),v.dispersion&&o.enable(20),v.batchingColor&&o.enable(21),x.push(o.mask),o.disableAll(),v.fog&&o.enable(0),v.useFog&&o.enable(1),v.flatShading&&o.enable(2),v.logarithmicDepthBuffer&&o.enable(3),v.reverseDepthBuffer&&o.enable(4),v.skinning&&o.enable(5),v.morphTargets&&o.enable(6),v.morphNormals&&o.enable(7),v.morphColors&&o.enable(8),v.premultipliedAlpha&&o.enable(9),v.shadowMapEnabled&&o.enable(10),v.doubleSided&&o.enable(11),v.flipSided&&o.enable(12),v.useDepthPacking&&o.enable(13),v.dithering&&o.enable(14),v.transmission&&o.enable(15),v.sheen&&o.enable(16),v.opaque&&o.enable(17),v.pointsUvs&&o.enable(18),v.decodeVideoTexture&&o.enable(19),v.decodeVideoTextureEmissive&&o.enable(20),v.alphaToCoverage&&o.enable(21),x.push(o.mask)}function b(x){const v=_[x.type];let y;if(v){const I=In[v];y=Wm.clone(I.uniforms)}else y=x.uniforms;return y}function P(x,v){let y;for(let I=0,H=f.length;I<H;I++){const V=f[I];if(V.cacheKey===v){y=V,++y.usedTimes;break}}return y===void 0&&(y=new r2(n,v,x,s),f.push(y)),y}function R(x){if(--x.usedTimes===0){const v=f.indexOf(x);f[v]=f[f.length-1],f.pop(),x.destroy()}}function A(x){c.remove(x)}function T(){c.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:b,acquireProgram:P,releaseProgram:R,releaseShaderCache:A,programs:f,dispose:T}}function l2(){let n=new WeakMap;function e(a){return n.has(a)}function t(a){let o=n.get(a);return o===void 0&&(o={},n.set(a,o)),o}function i(a){n.delete(a)}function r(a,o,c){n.get(a)[o]=c}function s(){n=new WeakMap}return{has:e,get:t,remove:i,update:r,dispose:s}}function f2(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.z!==e.z?n.z-e.z:n.id-e.id}function iu(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function ru(){const n=[];let e=0;const t=[],i=[],r=[];function s(){e=0,t.length=0,i.length=0,r.length=0}function a(u,h,d,_,g,m){let p=n[e];return p===void 0?(p={id:u.id,object:u,geometry:h,material:d,groupOrder:_,renderOrder:u.renderOrder,z:g,group:m},n[e]=p):(p.id=u.id,p.object=u,p.geometry=h,p.material=d,p.groupOrder=_,p.renderOrder=u.renderOrder,p.z=g,p.group=m),e++,p}function o(u,h,d,_,g,m){const p=a(u,h,d,_,g,m);d.transmission>0?i.push(p):d.transparent===!0?r.push(p):t.push(p)}function c(u,h,d,_,g,m){const p=a(u,h,d,_,g,m);d.transmission>0?i.unshift(p):d.transparent===!0?r.unshift(p):t.unshift(p)}function l(u,h){t.length>1&&t.sort(u||f2),i.length>1&&i.sort(h||iu),r.length>1&&r.sort(h||iu)}function f(){for(let u=e,h=n.length;u<h;u++){const d=n[u];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:t,transmissive:i,transparent:r,init:s,push:o,unshift:c,finish:f,sort:l}}function u2(){let n=new WeakMap;function e(i,r){const s=n.get(i);let a;return s===void 0?(a=new ru,n.set(i,[a])):r>=s.length?(a=new ru,s.push(a)):a=s[r],a}function t(){n=new WeakMap}return{get:e,dispose:t}}function d2(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new X,color:new it};break;case"SpotLight":t={position:new X,direction:new X,color:new it,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new X,color:new it,distance:0,decay:0};break;case"HemisphereLight":t={direction:new X,skyColor:new it,groundColor:new it};break;case"RectAreaLight":t={color:new it,position:new X,halfWidth:new X,halfHeight:new X};break}return n[e.id]=t,t}}}function h2(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ft};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ft};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ft,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}let p2=0;function m2(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function _2(n){const e=new d2,t=h2(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)i.probe.push(new X);const r=new X,s=new pt,a=new pt;function o(l){let f=0,u=0,h=0;for(let x=0;x<9;x++)i.probe[x].set(0,0,0);let d=0,_=0,g=0,m=0,p=0,S=0,E=0,b=0,P=0,R=0,A=0;l.sort(m2);for(let x=0,v=l.length;x<v;x++){const y=l[x],I=y.color,H=y.intensity,V=y.distance,D=y.shadow&&y.shadow.map?y.shadow.map.texture:null;if(y.isAmbientLight)f+=I.r*H,u+=I.g*H,h+=I.b*H;else if(y.isLightProbe){for(let L=0;L<9;L++)i.probe[L].addScaledVector(y.sh.coefficients[L],H);A++}else if(y.isDirectionalLight){const L=e.get(y);if(L.color.copy(y.color).multiplyScalar(y.intensity),y.castShadow){const ie=y.shadow,j=t.get(y);j.shadowIntensity=ie.intensity,j.shadowBias=ie.bias,j.shadowNormalBias=ie.normalBias,j.shadowRadius=ie.radius,j.shadowMapSize=ie.mapSize,i.directionalShadow[d]=j,i.directionalShadowMap[d]=D,i.directionalShadowMatrix[d]=y.shadow.matrix,S++}i.directional[d]=L,d++}else if(y.isSpotLight){const L=e.get(y);L.position.setFromMatrixPosition(y.matrixWorld),L.color.copy(I).multiplyScalar(H),L.distance=V,L.coneCos=Math.cos(y.angle),L.penumbraCos=Math.cos(y.angle*(1-y.penumbra)),L.decay=y.decay,i.spot[g]=L;const ie=y.shadow;if(y.map&&(i.spotLightMap[P]=y.map,P++,ie.updateMatrices(y),y.castShadow&&R++),i.spotLightMatrix[g]=ie.matrix,y.castShadow){const j=t.get(y);j.shadowIntensity=ie.intensity,j.shadowBias=ie.bias,j.shadowNormalBias=ie.normalBias,j.shadowRadius=ie.radius,j.shadowMapSize=ie.mapSize,i.spotShadow[g]=j,i.spotShadowMap[g]=D,b++}g++}else if(y.isRectAreaLight){const L=e.get(y);L.color.copy(I).multiplyScalar(H),L.halfWidth.set(y.width*.5,0,0),L.halfHeight.set(0,y.height*.5,0),i.rectArea[m]=L,m++}else if(y.isPointLight){const L=e.get(y);if(L.color.copy(y.color).multiplyScalar(y.intensity),L.distance=y.distance,L.decay=y.decay,y.castShadow){const ie=y.shadow,j=t.get(y);j.shadowIntensity=ie.intensity,j.shadowBias=ie.bias,j.shadowNormalBias=ie.normalBias,j.shadowRadius=ie.radius,j.shadowMapSize=ie.mapSize,j.shadowCameraNear=ie.camera.near,j.shadowCameraFar=ie.camera.far,i.pointShadow[_]=j,i.pointShadowMap[_]=D,i.pointShadowMatrix[_]=y.shadow.matrix,E++}i.point[_]=L,_++}else if(y.isHemisphereLight){const L=e.get(y);L.skyColor.copy(y.color).multiplyScalar(H),L.groundColor.copy(y.groundColor).multiplyScalar(H),i.hemi[p]=L,p++}}m>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=ge.LTC_FLOAT_1,i.rectAreaLTC2=ge.LTC_FLOAT_2):(i.rectAreaLTC1=ge.LTC_HALF_1,i.rectAreaLTC2=ge.LTC_HALF_2)),i.ambient[0]=f,i.ambient[1]=u,i.ambient[2]=h;const T=i.hash;(T.directionalLength!==d||T.pointLength!==_||T.spotLength!==g||T.rectAreaLength!==m||T.hemiLength!==p||T.numDirectionalShadows!==S||T.numPointShadows!==E||T.numSpotShadows!==b||T.numSpotMaps!==P||T.numLightProbes!==A)&&(i.directional.length=d,i.spot.length=g,i.rectArea.length=m,i.point.length=_,i.hemi.length=p,i.directionalShadow.length=S,i.directionalShadowMap.length=S,i.pointShadow.length=E,i.pointShadowMap.length=E,i.spotShadow.length=b,i.spotShadowMap.length=b,i.directionalShadowMatrix.length=S,i.pointShadowMatrix.length=E,i.spotLightMatrix.length=b+P-R,i.spotLightMap.length=P,i.numSpotLightShadowsWithMaps=R,i.numLightProbes=A,T.directionalLength=d,T.pointLength=_,T.spotLength=g,T.rectAreaLength=m,T.hemiLength=p,T.numDirectionalShadows=S,T.numPointShadows=E,T.numSpotShadows=b,T.numSpotMaps=P,T.numLightProbes=A,i.version=p2++)}function c(l,f){let u=0,h=0,d=0,_=0,g=0;const m=f.matrixWorldInverse;for(let p=0,S=l.length;p<S;p++){const E=l[p];if(E.isDirectionalLight){const b=i.directional[u];b.direction.setFromMatrixPosition(E.matrixWorld),r.setFromMatrixPosition(E.target.matrixWorld),b.direction.sub(r),b.direction.transformDirection(m),u++}else if(E.isSpotLight){const b=i.spot[d];b.position.setFromMatrixPosition(E.matrixWorld),b.position.applyMatrix4(m),b.direction.setFromMatrixPosition(E.matrixWorld),r.setFromMatrixPosition(E.target.matrixWorld),b.direction.sub(r),b.direction.transformDirection(m),d++}else if(E.isRectAreaLight){const b=i.rectArea[_];b.position.setFromMatrixPosition(E.matrixWorld),b.position.applyMatrix4(m),a.identity(),s.copy(E.matrixWorld),s.premultiply(m),a.extractRotation(s),b.halfWidth.set(E.width*.5,0,0),b.halfHeight.set(0,E.height*.5,0),b.halfWidth.applyMatrix4(a),b.halfHeight.applyMatrix4(a),_++}else if(E.isPointLight){const b=i.point[h];b.position.setFromMatrixPosition(E.matrixWorld),b.position.applyMatrix4(m),h++}else if(E.isHemisphereLight){const b=i.hemi[g];b.direction.setFromMatrixPosition(E.matrixWorld),b.direction.transformDirection(m),g++}}}return{setup:o,setupView:c,state:i}}function su(n){const e=new _2(n),t=[],i=[];function r(f){l.camera=f,t.length=0,i.length=0}function s(f){t.push(f)}function a(f){i.push(f)}function o(){e.setup(t)}function c(f){e.setupView(t,f)}const l={lightsArray:t,shadowsArray:i,camera:null,lights:e,transmissionRenderTarget:{}};return{init:r,state:l,setupLights:o,setupLightsView:c,pushLight:s,pushShadow:a}}function g2(n){let e=new WeakMap;function t(r,s=0){const a=e.get(r);let o;return a===void 0?(o=new su(n),e.set(r,[o])):s>=a.length?(o=new su(n),a.push(o)):o=a[s],o}function i(){e=new WeakMap}return{get:t,dispose:i}}class v2 extends Jo{static get type(){return"MeshDepthMaterial"}constructor(e){super(),this.isMeshDepthMaterial=!0,this.depthPacking=Zp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class x2 extends Jo{static get type(){return"MeshDistanceMaterial"}constructor(e){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}const b2=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,M2=`uniform sampler2D shadow_pass;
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
}`;function S2(n,e,t){let i=new Ld;const r=new ft,s=new ft,a=new vt,o=new v2({depthPacking:Kp}),c=new x2,l={},f=t.maxTextureSize,u={[wi]:qt,[qt]:wi,[yn]:yn},h=new Ti({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ft},radius:{value:4}},vertexShader:b2,fragmentShader:M2}),d=h.clone();d.defines.HORIZONTAL_PASS=1;const _=new ei;_.setAttribute("position",new on(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const g=new $t(_,h),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ld;let p=this.type;this.render=function(R,A,T){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||R.length===0)return;const x=n.getRenderTarget(),v=n.getActiveCubeFace(),y=n.getActiveMipmapLevel(),I=n.state;I.setBlending(Mi),I.buffers.color.setClear(1,1,1,1),I.buffers.depth.setTest(!0),I.setScissorTest(!1);const H=p!==Wn&&this.type===Wn,V=p===Wn&&this.type!==Wn;for(let D=0,L=R.length;D<L;D++){const ie=R[D],j=ie.shadow;if(j===void 0){console.warn("THREE.WebGLShadowMap:",ie,"has no shadow.");continue}if(j.autoUpdate===!1&&j.needsUpdate===!1)continue;r.copy(j.mapSize);const pe=j.getFrameExtents();if(r.multiply(pe),s.copy(j.mapSize),(r.x>f||r.y>f)&&(r.x>f&&(s.x=Math.floor(f/pe.x),r.x=s.x*pe.x,j.mapSize.x=s.x),r.y>f&&(s.y=Math.floor(f/pe.y),r.y=s.y*pe.y,j.mapSize.y=s.y)),j.map===null||H===!0||V===!0){const Re=this.type!==Wn?{minFilter:rn,magFilter:rn}:{};j.map!==null&&j.map.dispose(),j.map=new ji(r.x,r.y,Re),j.map.texture.name=ie.name+".shadowMap",j.camera.updateProjectionMatrix()}n.setRenderTarget(j.map),n.clear();const xe=j.getViewportCount();for(let Re=0;Re<xe;Re++){const oe=j.getViewport(Re);a.set(s.x*oe.x,s.y*oe.y,s.x*oe.z,s.y*oe.w),I.viewport(a),j.updateMatrices(ie,Re),i=j.getFrustum(),b(A,T,j.camera,ie,this.type)}j.isPointLightShadow!==!0&&this.type===Wn&&S(j,T),j.needsUpdate=!1}p=this.type,m.needsUpdate=!1,n.setRenderTarget(x,v,y)};function S(R,A){const T=e.update(g);h.defines.VSM_SAMPLES!==R.blurSamples&&(h.defines.VSM_SAMPLES=R.blurSamples,d.defines.VSM_SAMPLES=R.blurSamples,h.needsUpdate=!0,d.needsUpdate=!0),R.mapPass===null&&(R.mapPass=new ji(r.x,r.y)),h.uniforms.shadow_pass.value=R.map.texture,h.uniforms.resolution.value=R.mapSize,h.uniforms.radius.value=R.radius,n.setRenderTarget(R.mapPass),n.clear(),n.renderBufferDirect(A,null,T,h,g,null),d.uniforms.shadow_pass.value=R.mapPass.texture,d.uniforms.resolution.value=R.mapSize,d.uniforms.radius.value=R.radius,n.setRenderTarget(R.map),n.clear(),n.renderBufferDirect(A,null,T,d,g,null)}function E(R,A,T,x){let v=null;const y=T.isPointLight===!0?R.customDistanceMaterial:R.customDepthMaterial;if(y!==void 0)v=y;else if(v=T.isPointLight===!0?c:o,n.localClippingEnabled&&A.clipShadows===!0&&Array.isArray(A.clippingPlanes)&&A.clippingPlanes.length!==0||A.displacementMap&&A.displacementScale!==0||A.alphaMap&&A.alphaTest>0||A.map&&A.alphaTest>0){const I=v.uuid,H=A.uuid;let V=l[I];V===void 0&&(V={},l[I]=V);let D=V[H];D===void 0&&(D=v.clone(),V[H]=D,A.addEventListener("dispose",P)),v=D}if(v.visible=A.visible,v.wireframe=A.wireframe,x===Wn?v.side=A.shadowSide!==null?A.shadowSide:A.side:v.side=A.shadowSide!==null?A.shadowSide:u[A.side],v.alphaMap=A.alphaMap,v.alphaTest=A.alphaTest,v.map=A.map,v.clipShadows=A.clipShadows,v.clippingPlanes=A.clippingPlanes,v.clipIntersection=A.clipIntersection,v.displacementMap=A.displacementMap,v.displacementScale=A.displacementScale,v.displacementBias=A.displacementBias,v.wireframeLinewidth=A.wireframeLinewidth,v.linewidth=A.linewidth,T.isPointLight===!0&&v.isMeshDistanceMaterial===!0){const I=n.properties.get(v);I.light=T}return v}function b(R,A,T,x,v){if(R.visible===!1)return;if(R.layers.test(A.layers)&&(R.isMesh||R.isLine||R.isPoints)&&(R.castShadow||R.receiveShadow&&v===Wn)&&(!R.frustumCulled||i.intersectsObject(R))){R.modelViewMatrix.multiplyMatrices(T.matrixWorldInverse,R.matrixWorld);const H=e.update(R),V=R.material;if(Array.isArray(V)){const D=H.groups;for(let L=0,ie=D.length;L<ie;L++){const j=D[L],pe=V[j.materialIndex];if(pe&&pe.visible){const xe=E(R,pe,x,v);R.onBeforeShadow(n,R,A,T,H,xe,j),n.renderBufferDirect(T,null,H,xe,R,j),R.onAfterShadow(n,R,A,T,H,xe,j)}}}else if(V.visible){const D=E(R,V,x,v);R.onBeforeShadow(n,R,A,T,H,D,null),n.renderBufferDirect(T,null,H,D,R,null),R.onAfterShadow(n,R,A,T,H,D,null)}}const I=R.children;for(let H=0,V=I.length;H<V;H++)b(I[H],A,T,x,v)}function P(R){R.target.removeEventListener("dispose",P);for(const T in l){const x=l[T],v=R.target.uuid;v in x&&(x[v].dispose(),delete x[v])}}}const y2={[uc]:dc,[hc]:_c,[pc]:gc,[Ur]:mc,[dc]:uc,[_c]:hc,[gc]:pc,[mc]:Ur};function E2(n,e){function t(){let F=!1;const ve=new vt;let K=null;const re=new vt(0,0,0,0);return{setMask:function(Ee){K!==Ee&&!F&&(n.colorMask(Ee,Ee,Ee,Ee),K=Ee)},setLocked:function(Ee){F=Ee},setClear:function(Ee,Me,$e,gt,Lt){Lt===!0&&(Ee*=gt,Me*=gt,$e*=gt),ve.set(Ee,Me,$e,gt),re.equals(ve)===!1&&(n.clearColor(Ee,Me,$e,gt),re.copy(ve))},reset:function(){F=!1,K=null,re.set(-1,0,0,0)}}}function i(){let F=!1,ve=!1,K=null,re=null,Ee=null;return{setReversed:function(Me){if(ve!==Me){const $e=e.get("EXT_clip_control");ve?$e.clipControlEXT($e.LOWER_LEFT_EXT,$e.ZERO_TO_ONE_EXT):$e.clipControlEXT($e.LOWER_LEFT_EXT,$e.NEGATIVE_ONE_TO_ONE_EXT);const gt=Ee;Ee=null,this.setClear(gt)}ve=Me},getReversed:function(){return ve},setTest:function(Me){Me?Y(n.DEPTH_TEST):ae(n.DEPTH_TEST)},setMask:function(Me){K!==Me&&!F&&(n.depthMask(Me),K=Me)},setFunc:function(Me){if(ve&&(Me=y2[Me]),re!==Me){switch(Me){case uc:n.depthFunc(n.NEVER);break;case dc:n.depthFunc(n.ALWAYS);break;case hc:n.depthFunc(n.LESS);break;case Ur:n.depthFunc(n.LEQUAL);break;case pc:n.depthFunc(n.EQUAL);break;case mc:n.depthFunc(n.GEQUAL);break;case _c:n.depthFunc(n.GREATER);break;case gc:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}re=Me}},setLocked:function(Me){F=Me},setClear:function(Me){Ee!==Me&&(ve&&(Me=1-Me),n.clearDepth(Me),Ee=Me)},reset:function(){F=!1,K=null,re=null,Ee=null,ve=!1}}}function r(){let F=!1,ve=null,K=null,re=null,Ee=null,Me=null,$e=null,gt=null,Lt=null;return{setTest:function(ot){F||(ot?Y(n.STENCIL_TEST):ae(n.STENCIL_TEST))},setMask:function(ot){ve!==ot&&!F&&(n.stencilMask(ot),ve=ot)},setFunc:function(ot,mn,Fn){(K!==ot||re!==mn||Ee!==Fn)&&(n.stencilFunc(ot,mn,Fn),K=ot,re=mn,Ee=Fn)},setOp:function(ot,mn,Fn){(Me!==ot||$e!==mn||gt!==Fn)&&(n.stencilOp(ot,mn,Fn),Me=ot,$e=mn,gt=Fn)},setLocked:function(ot){F=ot},setClear:function(ot){Lt!==ot&&(n.clearStencil(ot),Lt=ot)},reset:function(){F=!1,ve=null,K=null,re=null,Ee=null,Me=null,$e=null,gt=null,Lt=null}}}const s=new t,a=new i,o=new r,c=new WeakMap,l=new WeakMap;let f={},u={},h=new WeakMap,d=[],_=null,g=!1,m=null,p=null,S=null,E=null,b=null,P=null,R=null,A=new it(0,0,0),T=0,x=!1,v=null,y=null,I=null,H=null,V=null;const D=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let L=!1,ie=0;const j=n.getParameter(n.VERSION);j.indexOf("WebGL")!==-1?(ie=parseFloat(/^WebGL (\d)/.exec(j)[1]),L=ie>=1):j.indexOf("OpenGL ES")!==-1&&(ie=parseFloat(/^OpenGL ES (\d)/.exec(j)[1]),L=ie>=2);let pe=null,xe={};const Re=n.getParameter(n.SCISSOR_BOX),oe=n.getParameter(n.VIEWPORT),Q=new vt().fromArray(Re),U=new vt().fromArray(oe);function O(F,ve,K,re){const Ee=new Uint8Array(4),Me=n.createTexture();n.bindTexture(F,Me),n.texParameteri(F,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(F,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let $e=0;$e<K;$e++)F===n.TEXTURE_3D||F===n.TEXTURE_2D_ARRAY?n.texImage3D(ve,0,n.RGBA,1,1,re,0,n.RGBA,n.UNSIGNED_BYTE,Ee):n.texImage2D(ve+$e,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,Ee);return Me}const q={};q[n.TEXTURE_2D]=O(n.TEXTURE_2D,n.TEXTURE_2D,1),q[n.TEXTURE_CUBE_MAP]=O(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),q[n.TEXTURE_2D_ARRAY]=O(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),q[n.TEXTURE_3D]=O(n.TEXTURE_3D,n.TEXTURE_3D,1,1),s.setClear(0,0,0,1),a.setClear(1),o.setClear(0),Y(n.DEPTH_TEST),a.setFunc(Ur),Le(!1),De(af),Y(n.CULL_FACE),N(Mi);function Y(F){f[F]!==!0&&(n.enable(F),f[F]=!0)}function ae(F){f[F]!==!1&&(n.disable(F),f[F]=!1)}function le(F,ve){return u[F]!==ve?(n.bindFramebuffer(F,ve),u[F]=ve,F===n.DRAW_FRAMEBUFFER&&(u[n.FRAMEBUFFER]=ve),F===n.FRAMEBUFFER&&(u[n.DRAW_FRAMEBUFFER]=ve),!0):!1}function ue(F,ve){let K=d,re=!1;if(F){K=h.get(ve),K===void 0&&(K=[],h.set(ve,K));const Ee=F.textures;if(K.length!==Ee.length||K[0]!==n.COLOR_ATTACHMENT0){for(let Me=0,$e=Ee.length;Me<$e;Me++)K[Me]=n.COLOR_ATTACHMENT0+Me;K.length=Ee.length,re=!0}}else K[0]!==n.BACK&&(K[0]=n.BACK,re=!0);re&&n.drawBuffers(K)}function ye(F){return _!==F?(n.useProgram(F),_=F,!0):!1}const Te={[zi]:n.FUNC_ADD,[yp]:n.FUNC_SUBTRACT,[Ep]:n.FUNC_REVERSE_SUBTRACT};Te[wp]=n.MIN,Te[Tp]=n.MAX;const Oe={[Ap]:n.ZERO,[Rp]:n.ONE,[Cp]:n.SRC_COLOR,[lc]:n.SRC_ALPHA,[Np]:n.SRC_ALPHA_SATURATE,[Dp]:n.DST_COLOR,[Ip]:n.DST_ALPHA,[Pp]:n.ONE_MINUS_SRC_COLOR,[fc]:n.ONE_MINUS_SRC_ALPHA,[Up]:n.ONE_MINUS_DST_COLOR,[Lp]:n.ONE_MINUS_DST_ALPHA,[Fp]:n.CONSTANT_COLOR,[Op]:n.ONE_MINUS_CONSTANT_COLOR,[Bp]:n.CONSTANT_ALPHA,[kp]:n.ONE_MINUS_CONSTANT_ALPHA};function N(F,ve,K,re,Ee,Me,$e,gt,Lt,ot){if(F===Mi){g===!0&&(ae(n.BLEND),g=!1);return}if(g===!1&&(Y(n.BLEND),g=!0),F!==Sp){if(F!==m||ot!==x){if((p!==zi||b!==zi)&&(n.blendEquation(n.FUNC_ADD),p=zi,b=zi),ot)switch(F){case wr:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case cf:n.blendFunc(n.ONE,n.ONE);break;case lf:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case ff:n.blendFuncSeparate(n.ZERO,n.SRC_COLOR,n.ZERO,n.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",F);break}else switch(F){case wr:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case cf:n.blendFunc(n.SRC_ALPHA,n.ONE);break;case lf:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case ff:n.blendFunc(n.ZERO,n.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",F);break}S=null,E=null,P=null,R=null,A.set(0,0,0),T=0,m=F,x=ot}return}Ee=Ee||ve,Me=Me||K,$e=$e||re,(ve!==p||Ee!==b)&&(n.blendEquationSeparate(Te[ve],Te[Ee]),p=ve,b=Ee),(K!==S||re!==E||Me!==P||$e!==R)&&(n.blendFuncSeparate(Oe[K],Oe[re],Oe[Me],Oe[$e]),S=K,E=re,P=Me,R=$e),(gt.equals(A)===!1||Lt!==T)&&(n.blendColor(gt.r,gt.g,gt.b,Lt),A.copy(gt),T=Lt),m=F,x=!1}function Ke(F,ve){F.side===yn?ae(n.CULL_FACE):Y(n.CULL_FACE);let K=F.side===qt;ve&&(K=!K),Le(K),F.blending===wr&&F.transparent===!1?N(Mi):N(F.blending,F.blendEquation,F.blendSrc,F.blendDst,F.blendEquationAlpha,F.blendSrcAlpha,F.blendDstAlpha,F.blendColor,F.blendAlpha,F.premultipliedAlpha),a.setFunc(F.depthFunc),a.setTest(F.depthTest),a.setMask(F.depthWrite),s.setMask(F.colorWrite);const re=F.stencilWrite;o.setTest(re),re&&(o.setMask(F.stencilWriteMask),o.setFunc(F.stencilFunc,F.stencilRef,F.stencilFuncMask),o.setOp(F.stencilFail,F.stencilZFail,F.stencilZPass)),Ie(F.polygonOffset,F.polygonOffsetFactor,F.polygonOffsetUnits),F.alphaToCoverage===!0?Y(n.SAMPLE_ALPHA_TO_COVERAGE):ae(n.SAMPLE_ALPHA_TO_COVERAGE)}function Le(F){v!==F&&(F?n.frontFace(n.CW):n.frontFace(n.CCW),v=F)}function De(F){F!==xp?(Y(n.CULL_FACE),F!==y&&(F===af?n.cullFace(n.BACK):F===bp?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):ae(n.CULL_FACE),y=F}function ce(F){F!==I&&(L&&n.lineWidth(F),I=F)}function Ie(F,ve,K){F?(Y(n.POLYGON_OFFSET_FILL),(H!==ve||V!==K)&&(n.polygonOffset(ve,K),H=ve,V=K)):ae(n.POLYGON_OFFSET_FILL)}function _e(F){F?Y(n.SCISSOR_TEST):ae(n.SCISSOR_TEST)}function C(F){F===void 0&&(F=n.TEXTURE0+D-1),pe!==F&&(n.activeTexture(F),pe=F)}function M(F,ve,K){K===void 0&&(pe===null?K=n.TEXTURE0+D-1:K=pe);let re=xe[K];re===void 0&&(re={type:void 0,texture:void 0},xe[K]=re),(re.type!==F||re.texture!==ve)&&(pe!==K&&(n.activeTexture(K),pe=K),n.bindTexture(F,ve||q[F]),re.type=F,re.texture=ve)}function z(){const F=xe[pe];F!==void 0&&F.type!==void 0&&(n.bindTexture(F.type,null),F.type=void 0,F.texture=void 0)}function ee(){try{n.compressedTexImage2D.apply(n,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function J(){try{n.compressedTexImage3D.apply(n,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function $(){try{n.texSubImage2D.apply(n,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function we(){try{n.texSubImage3D.apply(n,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function be(){try{n.compressedTexSubImage2D.apply(n,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Ae(){try{n.compressedTexSubImage3D.apply(n,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Qe(){try{n.texStorage2D.apply(n,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function de(){try{n.texStorage3D.apply(n,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Ce(){try{n.texImage2D.apply(n,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Ve(){try{n.texImage3D.apply(n,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function We(F){Q.equals(F)===!1&&(n.scissor(F.x,F.y,F.z,F.w),Q.copy(F))}function Pe(F){U.equals(F)===!1&&(n.viewport(F.x,F.y,F.z,F.w),U.copy(F))}function Je(F,ve){let K=l.get(ve);K===void 0&&(K=new WeakMap,l.set(ve,K));let re=K.get(F);re===void 0&&(re=n.getUniformBlockIndex(ve,F.name),K.set(F,re))}function je(F,ve){const re=l.get(ve).get(F);c.get(ve)!==re&&(n.uniformBlockBinding(ve,re,F.__bindingPointIndex),c.set(ve,re))}function dt(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),f={},pe=null,xe={},u={},h=new WeakMap,d=[],_=null,g=!1,m=null,p=null,S=null,E=null,b=null,P=null,R=null,A=new it(0,0,0),T=0,x=!1,v=null,y=null,I=null,H=null,V=null,Q.set(0,0,n.canvas.width,n.canvas.height),U.set(0,0,n.canvas.width,n.canvas.height),s.reset(),a.reset(),o.reset()}return{buffers:{color:s,depth:a,stencil:o},enable:Y,disable:ae,bindFramebuffer:le,drawBuffers:ue,useProgram:ye,setBlending:N,setMaterial:Ke,setFlipSided:Le,setCullFace:De,setLineWidth:ce,setPolygonOffset:Ie,setScissorTest:_e,activeTexture:C,bindTexture:M,unbindTexture:z,compressedTexImage2D:ee,compressedTexImage3D:J,texImage2D:Ce,texImage3D:Ve,updateUBOMapping:Je,uniformBlockBinding:je,texStorage2D:Qe,texStorage3D:de,texSubImage2D:$,texSubImage3D:we,compressedTexSubImage2D:be,compressedTexSubImage3D:Ae,scissor:We,viewport:Pe,reset:dt}}function ou(n,e,t,i){const r=w2(i);switch(t){case md:return n*e;case gd:return n*e;case vd:return n*e*2;case gl:return n*e/r.components*r.byteLength;case vl:return n*e/r.components*r.byteLength;case xd:return n*e*2/r.components*r.byteLength;case xl:return n*e*2/r.components*r.byteLength;case _d:return n*e*3/r.components*r.byteLength;case Tn:return n*e*4/r.components*r.byteLength;case bl:return n*e*4/r.components*r.byteLength;case Mo:case So:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case yo:case Eo:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Sc:case Ec:return Math.max(n,16)*Math.max(e,8)/4;case Mc:case yc:return Math.max(n,8)*Math.max(e,8)/2;case wc:case Tc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Ac:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Rc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Cc:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case Pc:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case Ic:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case Lc:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case Dc:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case Uc:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case Nc:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case Fc:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case Oc:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case Bc:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case kc:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case zc:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case Hc:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case wo:case Vc:case Gc:return Math.ceil(n/4)*Math.ceil(e/4)*16;case bd:case Wc:return Math.ceil(n/4)*Math.ceil(e/4)*8;case Xc:case $c:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function w2(n){switch(n){case Kn:case dd:return{byteLength:1,components:1};case Ms:case hd:case Is:return{byteLength:2,components:1};case ml:case _l:return{byteLength:2,components:4};case Yi:case pl:case Dn:return{byteLength:4,components:1};case pd:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}function T2(n,e,t,i,r,s,a){const o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new ft,f=new WeakMap;let u;const h=new WeakMap;let d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function _(C,M){return d?new OffscreenCanvas(C,M):No("canvas")}function g(C,M,z){let ee=1;const J=_e(C);if((J.width>z||J.height>z)&&(ee=z/Math.max(J.width,J.height)),ee<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){const $=Math.floor(ee*J.width),we=Math.floor(ee*J.height);u===void 0&&(u=_($,we));const be=M?_($,we):u;return be.width=$,be.height=we,be.getContext("2d").drawImage(C,0,0,$,we),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+J.width+"x"+J.height+") to ("+$+"x"+we+")."),be}else return"data"in C&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+J.width+"x"+J.height+")."),C;return C}function m(C){return C.generateMipmaps}function p(C){n.generateMipmap(C)}function S(C){return C.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?n.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function E(C,M,z,ee,J=!1){if(C!==null){if(n[C]!==void 0)return n[C];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let $=M;if(M===n.RED&&(z===n.FLOAT&&($=n.R32F),z===n.HALF_FLOAT&&($=n.R16F),z===n.UNSIGNED_BYTE&&($=n.R8)),M===n.RED_INTEGER&&(z===n.UNSIGNED_BYTE&&($=n.R8UI),z===n.UNSIGNED_SHORT&&($=n.R16UI),z===n.UNSIGNED_INT&&($=n.R32UI),z===n.BYTE&&($=n.R8I),z===n.SHORT&&($=n.R16I),z===n.INT&&($=n.R32I)),M===n.RG&&(z===n.FLOAT&&($=n.RG32F),z===n.HALF_FLOAT&&($=n.RG16F),z===n.UNSIGNED_BYTE&&($=n.RG8)),M===n.RG_INTEGER&&(z===n.UNSIGNED_BYTE&&($=n.RG8UI),z===n.UNSIGNED_SHORT&&($=n.RG16UI),z===n.UNSIGNED_INT&&($=n.RG32UI),z===n.BYTE&&($=n.RG8I),z===n.SHORT&&($=n.RG16I),z===n.INT&&($=n.RG32I)),M===n.RGB_INTEGER&&(z===n.UNSIGNED_BYTE&&($=n.RGB8UI),z===n.UNSIGNED_SHORT&&($=n.RGB16UI),z===n.UNSIGNED_INT&&($=n.RGB32UI),z===n.BYTE&&($=n.RGB8I),z===n.SHORT&&($=n.RGB16I),z===n.INT&&($=n.RGB32I)),M===n.RGBA_INTEGER&&(z===n.UNSIGNED_BYTE&&($=n.RGBA8UI),z===n.UNSIGNED_SHORT&&($=n.RGBA16UI),z===n.UNSIGNED_INT&&($=n.RGBA32UI),z===n.BYTE&&($=n.RGBA8I),z===n.SHORT&&($=n.RGBA16I),z===n.INT&&($=n.RGBA32I)),M===n.RGB&&z===n.UNSIGNED_INT_5_9_9_9_REV&&($=n.RGB9_E5),M===n.RGBA){const we=J?Ko:tt.getTransfer(ee);z===n.FLOAT&&($=n.RGBA32F),z===n.HALF_FLOAT&&($=n.RGBA16F),z===n.UNSIGNED_BYTE&&($=we===at?n.SRGB8_ALPHA8:n.RGBA8),z===n.UNSIGNED_SHORT_4_4_4_4&&($=n.RGBA4),z===n.UNSIGNED_SHORT_5_5_5_1&&($=n.RGB5_A1)}return($===n.R16F||$===n.R32F||$===n.RG16F||$===n.RG32F||$===n.RGBA16F||$===n.RGBA32F)&&e.get("EXT_color_buffer_float"),$}function b(C,M){let z;return C?M===null||M===Yi||M===Or?z=n.DEPTH24_STENCIL8:M===Dn?z=n.DEPTH32F_STENCIL8:M===Ms&&(z=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):M===null||M===Yi||M===Or?z=n.DEPTH_COMPONENT24:M===Dn?z=n.DEPTH_COMPONENT32F:M===Ms&&(z=n.DEPTH_COMPONENT16),z}function P(C,M){return m(C)===!0||C.isFramebufferTexture&&C.minFilter!==rn&&C.minFilter!==Ln?Math.log2(Math.max(M.width,M.height))+1:C.mipmaps!==void 0&&C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?M.mipmaps.length:1}function R(C){const M=C.target;M.removeEventListener("dispose",R),T(M),M.isVideoTexture&&f.delete(M)}function A(C){const M=C.target;M.removeEventListener("dispose",A),v(M)}function T(C){const M=i.get(C);if(M.__webglInit===void 0)return;const z=C.source,ee=h.get(z);if(ee){const J=ee[M.__cacheKey];J.usedTimes--,J.usedTimes===0&&x(C),Object.keys(ee).length===0&&h.delete(z)}i.remove(C)}function x(C){const M=i.get(C);n.deleteTexture(M.__webglTexture);const z=C.source,ee=h.get(z);delete ee[M.__cacheKey],a.memory.textures--}function v(C){const M=i.get(C);if(C.depthTexture&&(C.depthTexture.dispose(),i.remove(C.depthTexture)),C.isWebGLCubeRenderTarget)for(let ee=0;ee<6;ee++){if(Array.isArray(M.__webglFramebuffer[ee]))for(let J=0;J<M.__webglFramebuffer[ee].length;J++)n.deleteFramebuffer(M.__webglFramebuffer[ee][J]);else n.deleteFramebuffer(M.__webglFramebuffer[ee]);M.__webglDepthbuffer&&n.deleteRenderbuffer(M.__webglDepthbuffer[ee])}else{if(Array.isArray(M.__webglFramebuffer))for(let ee=0;ee<M.__webglFramebuffer.length;ee++)n.deleteFramebuffer(M.__webglFramebuffer[ee]);else n.deleteFramebuffer(M.__webglFramebuffer);if(M.__webglDepthbuffer&&n.deleteRenderbuffer(M.__webglDepthbuffer),M.__webglMultisampledFramebuffer&&n.deleteFramebuffer(M.__webglMultisampledFramebuffer),M.__webglColorRenderbuffer)for(let ee=0;ee<M.__webglColorRenderbuffer.length;ee++)M.__webglColorRenderbuffer[ee]&&n.deleteRenderbuffer(M.__webglColorRenderbuffer[ee]);M.__webglDepthRenderbuffer&&n.deleteRenderbuffer(M.__webglDepthRenderbuffer)}const z=C.textures;for(let ee=0,J=z.length;ee<J;ee++){const $=i.get(z[ee]);$.__webglTexture&&(n.deleteTexture($.__webglTexture),a.memory.textures--),i.remove(z[ee])}i.remove(C)}let y=0;function I(){y=0}function H(){const C=y;return C>=r.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+C+" texture units while this GPU supports only "+r.maxTextures),y+=1,C}function V(C){const M=[];return M.push(C.wrapS),M.push(C.wrapT),M.push(C.wrapR||0),M.push(C.magFilter),M.push(C.minFilter),M.push(C.anisotropy),M.push(C.internalFormat),M.push(C.format),M.push(C.type),M.push(C.generateMipmaps),M.push(C.premultiplyAlpha),M.push(C.flipY),M.push(C.unpackAlignment),M.push(C.colorSpace),M.join()}function D(C,M){const z=i.get(C);if(C.isVideoTexture&&ce(C),C.isRenderTargetTexture===!1&&C.version>0&&z.__version!==C.version){const ee=C.image;if(ee===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(ee.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{U(z,C,M);return}}t.bindTexture(n.TEXTURE_2D,z.__webglTexture,n.TEXTURE0+M)}function L(C,M){const z=i.get(C);if(C.version>0&&z.__version!==C.version){U(z,C,M);return}t.bindTexture(n.TEXTURE_2D_ARRAY,z.__webglTexture,n.TEXTURE0+M)}function ie(C,M){const z=i.get(C);if(C.version>0&&z.__version!==C.version){U(z,C,M);return}t.bindTexture(n.TEXTURE_3D,z.__webglTexture,n.TEXTURE0+M)}function j(C,M){const z=i.get(C);if(C.version>0&&z.__version!==C.version){O(z,C,M);return}t.bindTexture(n.TEXTURE_CUBE_MAP,z.__webglTexture,n.TEXTURE0+M)}const pe={[Do]:n.REPEAT,[Vi]:n.CLAMP_TO_EDGE,[bc]:n.MIRRORED_REPEAT},xe={[rn]:n.NEAREST,[jp]:n.NEAREST_MIPMAP_NEAREST,[Hs]:n.NEAREST_MIPMAP_LINEAR,[Ln]:n.LINEAR,[da]:n.LINEAR_MIPMAP_NEAREST,[Gi]:n.LINEAR_MIPMAP_LINEAR},Re={[em]:n.NEVER,[om]:n.ALWAYS,[tm]:n.LESS,[Md]:n.LEQUAL,[nm]:n.EQUAL,[sm]:n.GEQUAL,[im]:n.GREATER,[rm]:n.NOTEQUAL};function oe(C,M){if(M.type===Dn&&e.has("OES_texture_float_linear")===!1&&(M.magFilter===Ln||M.magFilter===da||M.magFilter===Hs||M.magFilter===Gi||M.minFilter===Ln||M.minFilter===da||M.minFilter===Hs||M.minFilter===Gi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(C,n.TEXTURE_WRAP_S,pe[M.wrapS]),n.texParameteri(C,n.TEXTURE_WRAP_T,pe[M.wrapT]),(C===n.TEXTURE_3D||C===n.TEXTURE_2D_ARRAY)&&n.texParameteri(C,n.TEXTURE_WRAP_R,pe[M.wrapR]),n.texParameteri(C,n.TEXTURE_MAG_FILTER,xe[M.magFilter]),n.texParameteri(C,n.TEXTURE_MIN_FILTER,xe[M.minFilter]),M.compareFunction&&(n.texParameteri(C,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(C,n.TEXTURE_COMPARE_FUNC,Re[M.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(M.magFilter===rn||M.minFilter!==Hs&&M.minFilter!==Gi||M.type===Dn&&e.has("OES_texture_float_linear")===!1)return;if(M.anisotropy>1||i.get(M).__currentAnisotropy){const z=e.get("EXT_texture_filter_anisotropic");n.texParameterf(C,z.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(M.anisotropy,r.getMaxAnisotropy())),i.get(M).__currentAnisotropy=M.anisotropy}}}function Q(C,M){let z=!1;C.__webglInit===void 0&&(C.__webglInit=!0,M.addEventListener("dispose",R));const ee=M.source;let J=h.get(ee);J===void 0&&(J={},h.set(ee,J));const $=V(M);if($!==C.__cacheKey){J[$]===void 0&&(J[$]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,z=!0),J[$].usedTimes++;const we=J[C.__cacheKey];we!==void 0&&(J[C.__cacheKey].usedTimes--,we.usedTimes===0&&x(M)),C.__cacheKey=$,C.__webglTexture=J[$].texture}return z}function U(C,M,z){let ee=n.TEXTURE_2D;(M.isDataArrayTexture||M.isCompressedArrayTexture)&&(ee=n.TEXTURE_2D_ARRAY),M.isData3DTexture&&(ee=n.TEXTURE_3D);const J=Q(C,M),$=M.source;t.bindTexture(ee,C.__webglTexture,n.TEXTURE0+z);const we=i.get($);if($.version!==we.__version||J===!0){t.activeTexture(n.TEXTURE0+z);const be=tt.getPrimaries(tt.workingColorSpace),Ae=M.colorSpace===_i?null:tt.getPrimaries(M.colorSpace),Qe=M.colorSpace===_i||be===Ae?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,M.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,M.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Qe);let de=g(M.image,!1,r.maxTextureSize);de=Ie(M,de);const Ce=s.convert(M.format,M.colorSpace),Ve=s.convert(M.type);let We=E(M.internalFormat,Ce,Ve,M.colorSpace,M.isVideoTexture);oe(ee,M);let Pe;const Je=M.mipmaps,je=M.isVideoTexture!==!0,dt=we.__version===void 0||J===!0,F=$.dataReady,ve=P(M,de);if(M.isDepthTexture)We=b(M.format===Br,M.type),dt&&(je?t.texStorage2D(n.TEXTURE_2D,1,We,de.width,de.height):t.texImage2D(n.TEXTURE_2D,0,We,de.width,de.height,0,Ce,Ve,null));else if(M.isDataTexture)if(Je.length>0){je&&dt&&t.texStorage2D(n.TEXTURE_2D,ve,We,Je[0].width,Je[0].height);for(let K=0,re=Je.length;K<re;K++)Pe=Je[K],je?F&&t.texSubImage2D(n.TEXTURE_2D,K,0,0,Pe.width,Pe.height,Ce,Ve,Pe.data):t.texImage2D(n.TEXTURE_2D,K,We,Pe.width,Pe.height,0,Ce,Ve,Pe.data);M.generateMipmaps=!1}else je?(dt&&t.texStorage2D(n.TEXTURE_2D,ve,We,de.width,de.height),F&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,de.width,de.height,Ce,Ve,de.data)):t.texImage2D(n.TEXTURE_2D,0,We,de.width,de.height,0,Ce,Ve,de.data);else if(M.isCompressedTexture)if(M.isCompressedArrayTexture){je&&dt&&t.texStorage3D(n.TEXTURE_2D_ARRAY,ve,We,Je[0].width,Je[0].height,de.depth);for(let K=0,re=Je.length;K<re;K++)if(Pe=Je[K],M.format!==Tn)if(Ce!==null)if(je){if(F)if(M.layerUpdates.size>0){const Ee=ou(Pe.width,Pe.height,M.format,M.type);for(const Me of M.layerUpdates){const $e=Pe.data.subarray(Me*Ee/Pe.data.BYTES_PER_ELEMENT,(Me+1)*Ee/Pe.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,K,0,0,Me,Pe.width,Pe.height,1,Ce,$e)}M.clearLayerUpdates()}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,K,0,0,0,Pe.width,Pe.height,de.depth,Ce,Pe.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,K,We,Pe.width,Pe.height,de.depth,0,Pe.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else je?F&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,K,0,0,0,Pe.width,Pe.height,de.depth,Ce,Ve,Pe.data):t.texImage3D(n.TEXTURE_2D_ARRAY,K,We,Pe.width,Pe.height,de.depth,0,Ce,Ve,Pe.data)}else{je&&dt&&t.texStorage2D(n.TEXTURE_2D,ve,We,Je[0].width,Je[0].height);for(let K=0,re=Je.length;K<re;K++)Pe=Je[K],M.format!==Tn?Ce!==null?je?F&&t.compressedTexSubImage2D(n.TEXTURE_2D,K,0,0,Pe.width,Pe.height,Ce,Pe.data):t.compressedTexImage2D(n.TEXTURE_2D,K,We,Pe.width,Pe.height,0,Pe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):je?F&&t.texSubImage2D(n.TEXTURE_2D,K,0,0,Pe.width,Pe.height,Ce,Ve,Pe.data):t.texImage2D(n.TEXTURE_2D,K,We,Pe.width,Pe.height,0,Ce,Ve,Pe.data)}else if(M.isDataArrayTexture)if(je){if(dt&&t.texStorage3D(n.TEXTURE_2D_ARRAY,ve,We,de.width,de.height,de.depth),F)if(M.layerUpdates.size>0){const K=ou(de.width,de.height,M.format,M.type);for(const re of M.layerUpdates){const Ee=de.data.subarray(re*K/de.data.BYTES_PER_ELEMENT,(re+1)*K/de.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,re,de.width,de.height,1,Ce,Ve,Ee)}M.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,de.width,de.height,de.depth,Ce,Ve,de.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,We,de.width,de.height,de.depth,0,Ce,Ve,de.data);else if(M.isData3DTexture)je?(dt&&t.texStorage3D(n.TEXTURE_3D,ve,We,de.width,de.height,de.depth),F&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,de.width,de.height,de.depth,Ce,Ve,de.data)):t.texImage3D(n.TEXTURE_3D,0,We,de.width,de.height,de.depth,0,Ce,Ve,de.data);else if(M.isFramebufferTexture){if(dt)if(je)t.texStorage2D(n.TEXTURE_2D,ve,We,de.width,de.height);else{let K=de.width,re=de.height;for(let Ee=0;Ee<ve;Ee++)t.texImage2D(n.TEXTURE_2D,Ee,We,K,re,0,Ce,Ve,null),K>>=1,re>>=1}}else if(Je.length>0){if(je&&dt){const K=_e(Je[0]);t.texStorage2D(n.TEXTURE_2D,ve,We,K.width,K.height)}for(let K=0,re=Je.length;K<re;K++)Pe=Je[K],je?F&&t.texSubImage2D(n.TEXTURE_2D,K,0,0,Ce,Ve,Pe):t.texImage2D(n.TEXTURE_2D,K,We,Ce,Ve,Pe);M.generateMipmaps=!1}else if(je){if(dt){const K=_e(de);t.texStorage2D(n.TEXTURE_2D,ve,We,K.width,K.height)}F&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,Ce,Ve,de)}else t.texImage2D(n.TEXTURE_2D,0,We,Ce,Ve,de);m(M)&&p(ee),we.__version=$.version,M.onUpdate&&M.onUpdate(M)}C.__version=M.version}function O(C,M,z){if(M.image.length!==6)return;const ee=Q(C,M),J=M.source;t.bindTexture(n.TEXTURE_CUBE_MAP,C.__webglTexture,n.TEXTURE0+z);const $=i.get(J);if(J.version!==$.__version||ee===!0){t.activeTexture(n.TEXTURE0+z);const we=tt.getPrimaries(tt.workingColorSpace),be=M.colorSpace===_i?null:tt.getPrimaries(M.colorSpace),Ae=M.colorSpace===_i||we===be?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,M.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,M.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ae);const Qe=M.isCompressedTexture||M.image[0].isCompressedTexture,de=M.image[0]&&M.image[0].isDataTexture,Ce=[];for(let re=0;re<6;re++)!Qe&&!de?Ce[re]=g(M.image[re],!0,r.maxCubemapSize):Ce[re]=de?M.image[re].image:M.image[re],Ce[re]=Ie(M,Ce[re]);const Ve=Ce[0],We=s.convert(M.format,M.colorSpace),Pe=s.convert(M.type),Je=E(M.internalFormat,We,Pe,M.colorSpace),je=M.isVideoTexture!==!0,dt=$.__version===void 0||ee===!0,F=J.dataReady;let ve=P(M,Ve);oe(n.TEXTURE_CUBE_MAP,M);let K;if(Qe){je&&dt&&t.texStorage2D(n.TEXTURE_CUBE_MAP,ve,Je,Ve.width,Ve.height);for(let re=0;re<6;re++){K=Ce[re].mipmaps;for(let Ee=0;Ee<K.length;Ee++){const Me=K[Ee];M.format!==Tn?We!==null?je?F&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+re,Ee,0,0,Me.width,Me.height,We,Me.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+re,Ee,Je,Me.width,Me.height,0,Me.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):je?F&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+re,Ee,0,0,Me.width,Me.height,We,Pe,Me.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+re,Ee,Je,Me.width,Me.height,0,We,Pe,Me.data)}}}else{if(K=M.mipmaps,je&&dt){K.length>0&&ve++;const re=_e(Ce[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,ve,Je,re.width,re.height)}for(let re=0;re<6;re++)if(de){je?F&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+re,0,0,0,Ce[re].width,Ce[re].height,We,Pe,Ce[re].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+re,0,Je,Ce[re].width,Ce[re].height,0,We,Pe,Ce[re].data);for(let Ee=0;Ee<K.length;Ee++){const $e=K[Ee].image[re].image;je?F&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+re,Ee+1,0,0,$e.width,$e.height,We,Pe,$e.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+re,Ee+1,Je,$e.width,$e.height,0,We,Pe,$e.data)}}else{je?F&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+re,0,0,0,We,Pe,Ce[re]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+re,0,Je,We,Pe,Ce[re]);for(let Ee=0;Ee<K.length;Ee++){const Me=K[Ee];je?F&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+re,Ee+1,0,0,We,Pe,Me.image[re]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+re,Ee+1,Je,We,Pe,Me.image[re])}}}m(M)&&p(n.TEXTURE_CUBE_MAP),$.__version=J.version,M.onUpdate&&M.onUpdate(M)}C.__version=M.version}function q(C,M,z,ee,J,$){const we=s.convert(z.format,z.colorSpace),be=s.convert(z.type),Ae=E(z.internalFormat,we,be,z.colorSpace),Qe=i.get(M),de=i.get(z);if(de.__renderTarget=M,!Qe.__hasExternalTextures){const Ce=Math.max(1,M.width>>$),Ve=Math.max(1,M.height>>$);J===n.TEXTURE_3D||J===n.TEXTURE_2D_ARRAY?t.texImage3D(J,$,Ae,Ce,Ve,M.depth,0,we,be,null):t.texImage2D(J,$,Ae,Ce,Ve,0,we,be,null)}t.bindFramebuffer(n.FRAMEBUFFER,C),De(M)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ee,J,de.__webglTexture,0,Le(M)):(J===n.TEXTURE_2D||J>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&J<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,ee,J,de.__webglTexture,$),t.bindFramebuffer(n.FRAMEBUFFER,null)}function Y(C,M,z){if(n.bindRenderbuffer(n.RENDERBUFFER,C),M.depthBuffer){const ee=M.depthTexture,J=ee&&ee.isDepthTexture?ee.type:null,$=b(M.stencilBuffer,J),we=M.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,be=Le(M);De(M)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,be,$,M.width,M.height):z?n.renderbufferStorageMultisample(n.RENDERBUFFER,be,$,M.width,M.height):n.renderbufferStorage(n.RENDERBUFFER,$,M.width,M.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,we,n.RENDERBUFFER,C)}else{const ee=M.textures;for(let J=0;J<ee.length;J++){const $=ee[J],we=s.convert($.format,$.colorSpace),be=s.convert($.type),Ae=E($.internalFormat,we,be,$.colorSpace),Qe=Le(M);z&&De(M)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,Qe,Ae,M.width,M.height):De(M)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Qe,Ae,M.width,M.height):n.renderbufferStorage(n.RENDERBUFFER,Ae,M.width,M.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function ae(C,M){if(M&&M.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(n.FRAMEBUFFER,C),!(M.depthTexture&&M.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const ee=i.get(M.depthTexture);ee.__renderTarget=M,(!ee.__webglTexture||M.depthTexture.image.width!==M.width||M.depthTexture.image.height!==M.height)&&(M.depthTexture.image.width=M.width,M.depthTexture.image.height=M.height,M.depthTexture.needsUpdate=!0),D(M.depthTexture,0);const J=ee.__webglTexture,$=Le(M);if(M.depthTexture.format===Tr)De(M)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,J,0,$):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,J,0);else if(M.depthTexture.format===Br)De(M)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,J,0,$):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,J,0);else throw new Error("Unknown depthTexture format")}function le(C){const M=i.get(C),z=C.isWebGLCubeRenderTarget===!0;if(M.__boundDepthTexture!==C.depthTexture){const ee=C.depthTexture;if(M.__depthDisposeCallback&&M.__depthDisposeCallback(),ee){const J=()=>{delete M.__boundDepthTexture,delete M.__depthDisposeCallback,ee.removeEventListener("dispose",J)};ee.addEventListener("dispose",J),M.__depthDisposeCallback=J}M.__boundDepthTexture=ee}if(C.depthTexture&&!M.__autoAllocateDepthBuffer){if(z)throw new Error("target.depthTexture not supported in Cube render targets");ae(M.__webglFramebuffer,C)}else if(z){M.__webglDepthbuffer=[];for(let ee=0;ee<6;ee++)if(t.bindFramebuffer(n.FRAMEBUFFER,M.__webglFramebuffer[ee]),M.__webglDepthbuffer[ee]===void 0)M.__webglDepthbuffer[ee]=n.createRenderbuffer(),Y(M.__webglDepthbuffer[ee],C,!1);else{const J=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,$=M.__webglDepthbuffer[ee];n.bindRenderbuffer(n.RENDERBUFFER,$),n.framebufferRenderbuffer(n.FRAMEBUFFER,J,n.RENDERBUFFER,$)}}else if(t.bindFramebuffer(n.FRAMEBUFFER,M.__webglFramebuffer),M.__webglDepthbuffer===void 0)M.__webglDepthbuffer=n.createRenderbuffer(),Y(M.__webglDepthbuffer,C,!1);else{const ee=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,J=M.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,J),n.framebufferRenderbuffer(n.FRAMEBUFFER,ee,n.RENDERBUFFER,J)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function ue(C,M,z){const ee=i.get(C);M!==void 0&&q(ee.__webglFramebuffer,C,C.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),z!==void 0&&le(C)}function ye(C){const M=C.texture,z=i.get(C),ee=i.get(M);C.addEventListener("dispose",A);const J=C.textures,$=C.isWebGLCubeRenderTarget===!0,we=J.length>1;if(we||(ee.__webglTexture===void 0&&(ee.__webglTexture=n.createTexture()),ee.__version=M.version,a.memory.textures++),$){z.__webglFramebuffer=[];for(let be=0;be<6;be++)if(M.mipmaps&&M.mipmaps.length>0){z.__webglFramebuffer[be]=[];for(let Ae=0;Ae<M.mipmaps.length;Ae++)z.__webglFramebuffer[be][Ae]=n.createFramebuffer()}else z.__webglFramebuffer[be]=n.createFramebuffer()}else{if(M.mipmaps&&M.mipmaps.length>0){z.__webglFramebuffer=[];for(let be=0;be<M.mipmaps.length;be++)z.__webglFramebuffer[be]=n.createFramebuffer()}else z.__webglFramebuffer=n.createFramebuffer();if(we)for(let be=0,Ae=J.length;be<Ae;be++){const Qe=i.get(J[be]);Qe.__webglTexture===void 0&&(Qe.__webglTexture=n.createTexture(),a.memory.textures++)}if(C.samples>0&&De(C)===!1){z.__webglMultisampledFramebuffer=n.createFramebuffer(),z.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,z.__webglMultisampledFramebuffer);for(let be=0;be<J.length;be++){const Ae=J[be];z.__webglColorRenderbuffer[be]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,z.__webglColorRenderbuffer[be]);const Qe=s.convert(Ae.format,Ae.colorSpace),de=s.convert(Ae.type),Ce=E(Ae.internalFormat,Qe,de,Ae.colorSpace,C.isXRRenderTarget===!0),Ve=Le(C);n.renderbufferStorageMultisample(n.RENDERBUFFER,Ve,Ce,C.width,C.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+be,n.RENDERBUFFER,z.__webglColorRenderbuffer[be])}n.bindRenderbuffer(n.RENDERBUFFER,null),C.depthBuffer&&(z.__webglDepthRenderbuffer=n.createRenderbuffer(),Y(z.__webglDepthRenderbuffer,C,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if($){t.bindTexture(n.TEXTURE_CUBE_MAP,ee.__webglTexture),oe(n.TEXTURE_CUBE_MAP,M);for(let be=0;be<6;be++)if(M.mipmaps&&M.mipmaps.length>0)for(let Ae=0;Ae<M.mipmaps.length;Ae++)q(z.__webglFramebuffer[be][Ae],C,M,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+be,Ae);else q(z.__webglFramebuffer[be],C,M,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+be,0);m(M)&&p(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(we){for(let be=0,Ae=J.length;be<Ae;be++){const Qe=J[be],de=i.get(Qe);t.bindTexture(n.TEXTURE_2D,de.__webglTexture),oe(n.TEXTURE_2D,Qe),q(z.__webglFramebuffer,C,Qe,n.COLOR_ATTACHMENT0+be,n.TEXTURE_2D,0),m(Qe)&&p(n.TEXTURE_2D)}t.unbindTexture()}else{let be=n.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(be=C.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(be,ee.__webglTexture),oe(be,M),M.mipmaps&&M.mipmaps.length>0)for(let Ae=0;Ae<M.mipmaps.length;Ae++)q(z.__webglFramebuffer[Ae],C,M,n.COLOR_ATTACHMENT0,be,Ae);else q(z.__webglFramebuffer,C,M,n.COLOR_ATTACHMENT0,be,0);m(M)&&p(be),t.unbindTexture()}C.depthBuffer&&le(C)}function Te(C){const M=C.textures;for(let z=0,ee=M.length;z<ee;z++){const J=M[z];if(m(J)){const $=S(C),we=i.get(J).__webglTexture;t.bindTexture($,we),p($),t.unbindTexture()}}}const Oe=[],N=[];function Ke(C){if(C.samples>0){if(De(C)===!1){const M=C.textures,z=C.width,ee=C.height;let J=n.COLOR_BUFFER_BIT;const $=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,we=i.get(C),be=M.length>1;if(be)for(let Ae=0;Ae<M.length;Ae++)t.bindFramebuffer(n.FRAMEBUFFER,we.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ae,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,we.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ae,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,we.__webglMultisampledFramebuffer),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,we.__webglFramebuffer);for(let Ae=0;Ae<M.length;Ae++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(J|=n.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(J|=n.STENCIL_BUFFER_BIT)),be){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,we.__webglColorRenderbuffer[Ae]);const Qe=i.get(M[Ae]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,Qe,0)}n.blitFramebuffer(0,0,z,ee,0,0,z,ee,J,n.NEAREST),c===!0&&(Oe.length=0,N.length=0,Oe.push(n.COLOR_ATTACHMENT0+Ae),C.depthBuffer&&C.resolveDepthBuffer===!1&&(Oe.push($),N.push($),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,N)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Oe))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),be)for(let Ae=0;Ae<M.length;Ae++){t.bindFramebuffer(n.FRAMEBUFFER,we.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ae,n.RENDERBUFFER,we.__webglColorRenderbuffer[Ae]);const Qe=i.get(M[Ae]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,we.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ae,n.TEXTURE_2D,Qe,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,we.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.resolveDepthBuffer===!1&&c){const M=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[M])}}}function Le(C){return Math.min(r.maxSamples,C.samples)}function De(C){const M=i.get(C);return C.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&M.__useRenderToTexture!==!1}function ce(C){const M=a.render.frame;f.get(C)!==M&&(f.set(C,M),C.update())}function Ie(C,M){const z=C.colorSpace,ee=C.format,J=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||z!==Vr&&z!==_i&&(tt.getTransfer(z)===at?(ee!==Tn||J!==Kn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",z)),M}function _e(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(l.width=C.naturalWidth||C.width,l.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(l.width=C.displayWidth,l.height=C.displayHeight):(l.width=C.width,l.height=C.height),l}this.allocateTextureUnit=H,this.resetTextureUnits=I,this.setTexture2D=D,this.setTexture2DArray=L,this.setTexture3D=ie,this.setTextureCube=j,this.rebindTextures=ue,this.setupRenderTarget=ye,this.updateRenderTargetMipmap=Te,this.updateMultisampleRenderTarget=Ke,this.setupDepthRenderbuffer=le,this.setupFrameBufferTexture=q,this.useMultisampledRTT=De}function A2(n,e){function t(i,r=_i){let s;const a=tt.getTransfer(r);if(i===Kn)return n.UNSIGNED_BYTE;if(i===ml)return n.UNSIGNED_SHORT_4_4_4_4;if(i===_l)return n.UNSIGNED_SHORT_5_5_5_1;if(i===pd)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===dd)return n.BYTE;if(i===hd)return n.SHORT;if(i===Ms)return n.UNSIGNED_SHORT;if(i===pl)return n.INT;if(i===Yi)return n.UNSIGNED_INT;if(i===Dn)return n.FLOAT;if(i===Is)return n.HALF_FLOAT;if(i===md)return n.ALPHA;if(i===_d)return n.RGB;if(i===Tn)return n.RGBA;if(i===gd)return n.LUMINANCE;if(i===vd)return n.LUMINANCE_ALPHA;if(i===Tr)return n.DEPTH_COMPONENT;if(i===Br)return n.DEPTH_STENCIL;if(i===gl)return n.RED;if(i===vl)return n.RED_INTEGER;if(i===xd)return n.RG;if(i===xl)return n.RG_INTEGER;if(i===bl)return n.RGBA_INTEGER;if(i===Mo||i===So||i===yo||i===Eo)if(a===at)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(i===Mo)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===So)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===yo)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Eo)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(i===Mo)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===So)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===yo)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Eo)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Mc||i===Sc||i===yc||i===Ec)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(i===Mc)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Sc)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===yc)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Ec)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===wc||i===Tc||i===Ac)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(i===wc||i===Tc)return a===at?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(i===Ac)return a===at?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===Rc||i===Cc||i===Pc||i===Ic||i===Lc||i===Dc||i===Uc||i===Nc||i===Fc||i===Oc||i===Bc||i===kc||i===zc||i===Hc)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(i===Rc)return a===at?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Cc)return a===at?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Pc)return a===at?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Ic)return a===at?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Lc)return a===at?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Dc)return a===at?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Uc)return a===at?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Nc)return a===at?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Fc)return a===at?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Oc)return a===at?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Bc)return a===at?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===kc)return a===at?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===zc)return a===at?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Hc)return a===at?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===wo||i===Vc||i===Gc)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(i===wo)return a===at?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Vc)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Gc)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===bd||i===Wc||i===Xc||i===$c)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(i===wo)return s.COMPRESSED_RED_RGTC1_EXT;if(i===Wc)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Xc)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===$c)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Or?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}class R2 extends un{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}}class Er extends sn{constructor(){super(),this.isGroup=!0,this.type="Group"}}const C2={type:"move"};class ka{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Er,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Er,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new X,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new X),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Er,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new X,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new X),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let r=null,s=null,a=null;const o=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){a=!0;for(const g of e.hand.values()){const m=t.getJointPose(g,i),p=this._getHandJoint(l,g);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}const f=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],h=f.position.distanceTo(u.position),d=.02,_=.005;l.inputState.pinching&&h>d+_?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&h<=d-_&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,i),s!==null&&(c.matrix.fromArray(s.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,s.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(s.linearVelocity)):c.hasLinearVelocity=!1,s.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(s.angularVelocity)):c.hasAngularVelocity=!1));o!==null&&(r=t.getPose(e.targetRaySpace,i),r===null&&s!==null&&(r=s),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(C2)))}return o!==null&&(o.visible=r!==null),c!==null&&(c.visible=s!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const i=new Er;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}}const P2=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,I2=`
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

}`;class L2{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,i){if(this.texture===null){const r=new Bt,s=e.properties.get(r);s.__webglTexture=t.texture,(t.depthNear!=i.depthNear||t.depthFar!=i.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=r}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,i=new Ti({vertexShader:P2,fragmentShader:I2,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new $t(new Ri(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class D2 extends Gr{constructor(e,t){super();const i=this;let r=null,s=1,a=null,o="local-floor",c=1,l=null,f=null,u=null,h=null,d=null,_=null;const g=new L2,m=t.getContextAttributes();let p=null,S=null;const E=[],b=[],P=new ft;let R=null;const A=new un;A.viewport=new vt;const T=new un;T.viewport=new vt;const x=[A,T],v=new R2;let y=null,I=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(U){let O=E[U];return O===void 0&&(O=new ka,E[U]=O),O.getTargetRaySpace()},this.getControllerGrip=function(U){let O=E[U];return O===void 0&&(O=new ka,E[U]=O),O.getGripSpace()},this.getHand=function(U){let O=E[U];return O===void 0&&(O=new ka,E[U]=O),O.getHandSpace()};function H(U){const O=b.indexOf(U.inputSource);if(O===-1)return;const q=E[O];q!==void 0&&(q.update(U.inputSource,U.frame,l||a),q.dispatchEvent({type:U.type,data:U.inputSource}))}function V(){r.removeEventListener("select",H),r.removeEventListener("selectstart",H),r.removeEventListener("selectend",H),r.removeEventListener("squeeze",H),r.removeEventListener("squeezestart",H),r.removeEventListener("squeezeend",H),r.removeEventListener("end",V),r.removeEventListener("inputsourceschange",D);for(let U=0;U<E.length;U++){const O=b[U];O!==null&&(b[U]=null,E[U].disconnect(O))}y=null,I=null,g.reset(),e.setRenderTarget(p),d=null,h=null,u=null,r=null,S=null,Q.stop(),i.isPresenting=!1,e.setPixelRatio(R),e.setSize(P.width,P.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(U){s=U,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(U){o=U,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(U){l=U},this.getBaseLayer=function(){return h!==null?h:d},this.getBinding=function(){return u},this.getFrame=function(){return _},this.getSession=function(){return r},this.setSession=async function(U){if(r=U,r!==null){if(p=e.getRenderTarget(),r.addEventListener("select",H),r.addEventListener("selectstart",H),r.addEventListener("selectend",H),r.addEventListener("squeeze",H),r.addEventListener("squeezestart",H),r.addEventListener("squeezeend",H),r.addEventListener("end",V),r.addEventListener("inputsourceschange",D),m.xrCompatible!==!0&&await t.makeXRCompatible(),R=e.getPixelRatio(),e.getSize(P),r.renderState.layers===void 0){const O={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:s};d=new XRWebGLLayer(r,t,O),r.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),S=new ji(d.framebufferWidth,d.framebufferHeight,{format:Tn,type:Kn,colorSpace:e.outputColorSpace,stencilBuffer:m.stencil})}else{let O=null,q=null,Y=null;m.depth&&(Y=m.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,O=m.stencil?Br:Tr,q=m.stencil?Or:Yi);const ae={colorFormat:t.RGBA8,depthFormat:Y,scaleFactor:s};u=new XRWebGLBinding(r,t),h=u.createProjectionLayer(ae),r.updateRenderState({layers:[h]}),e.setPixelRatio(1),e.setSize(h.textureWidth,h.textureHeight,!1),S=new ji(h.textureWidth,h.textureHeight,{format:Tn,type:Kn,depthTexture:new Ud(h.textureWidth,h.textureHeight,q,void 0,void 0,void 0,void 0,void 0,void 0,O),stencilBuffer:m.stencil,colorSpace:e.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await r.requestReferenceSpace(o),Q.setContext(r),Q.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function D(U){for(let O=0;O<U.removed.length;O++){const q=U.removed[O],Y=b.indexOf(q);Y>=0&&(b[Y]=null,E[Y].disconnect(q))}for(let O=0;O<U.added.length;O++){const q=U.added[O];let Y=b.indexOf(q);if(Y===-1){for(let le=0;le<E.length;le++)if(le>=b.length){b.push(q),Y=le;break}else if(b[le]===null){b[le]=q,Y=le;break}if(Y===-1)break}const ae=E[Y];ae&&ae.connect(q)}}const L=new X,ie=new X;function j(U,O,q){L.setFromMatrixPosition(O.matrixWorld),ie.setFromMatrixPosition(q.matrixWorld);const Y=L.distanceTo(ie),ae=O.projectionMatrix.elements,le=q.projectionMatrix.elements,ue=ae[14]/(ae[10]-1),ye=ae[14]/(ae[10]+1),Te=(ae[9]+1)/ae[5],Oe=(ae[9]-1)/ae[5],N=(ae[8]-1)/ae[0],Ke=(le[8]+1)/le[0],Le=ue*N,De=ue*Ke,ce=Y/(-N+Ke),Ie=ce*-N;if(O.matrixWorld.decompose(U.position,U.quaternion,U.scale),U.translateX(Ie),U.translateZ(ce),U.matrixWorld.compose(U.position,U.quaternion,U.scale),U.matrixWorldInverse.copy(U.matrixWorld).invert(),ae[10]===-1)U.projectionMatrix.copy(O.projectionMatrix),U.projectionMatrixInverse.copy(O.projectionMatrixInverse);else{const _e=ue+ce,C=ye+ce,M=Le-Ie,z=De+(Y-Ie),ee=Te*ye/C*_e,J=Oe*ye/C*_e;U.projectionMatrix.makePerspective(M,z,ee,J,_e,C),U.projectionMatrixInverse.copy(U.projectionMatrix).invert()}}function pe(U,O){O===null?U.matrixWorld.copy(U.matrix):U.matrixWorld.multiplyMatrices(O.matrixWorld,U.matrix),U.matrixWorldInverse.copy(U.matrixWorld).invert()}this.updateCamera=function(U){if(r===null)return;let O=U.near,q=U.far;g.texture!==null&&(g.depthNear>0&&(O=g.depthNear),g.depthFar>0&&(q=g.depthFar)),v.near=T.near=A.near=O,v.far=T.far=A.far=q,(y!==v.near||I!==v.far)&&(r.updateRenderState({depthNear:v.near,depthFar:v.far}),y=v.near,I=v.far),A.layers.mask=U.layers.mask|2,T.layers.mask=U.layers.mask|4,v.layers.mask=A.layers.mask|T.layers.mask;const Y=U.parent,ae=v.cameras;pe(v,Y);for(let le=0;le<ae.length;le++)pe(ae[le],Y);ae.length===2?j(v,A,T):v.projectionMatrix.copy(A.projectionMatrix),xe(U,v,Y)};function xe(U,O,q){q===null?U.matrix.copy(O.matrixWorld):(U.matrix.copy(q.matrixWorld),U.matrix.invert(),U.matrix.multiply(O.matrixWorld)),U.matrix.decompose(U.position,U.quaternion,U.scale),U.updateMatrixWorld(!0),U.projectionMatrix.copy(O.projectionMatrix),U.projectionMatrixInverse.copy(O.projectionMatrixInverse),U.isPerspectiveCamera&&(U.fov=Ss*2*Math.atan(1/U.projectionMatrix.elements[5]),U.zoom=1)}this.getCamera=function(){return v},this.getFoveation=function(){if(!(h===null&&d===null))return c},this.setFoveation=function(U){c=U,h!==null&&(h.fixedFoveation=U),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=U)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(v)};let Re=null;function oe(U,O){if(f=O.getViewerPose(l||a),_=O,f!==null){const q=f.views;d!==null&&(e.setRenderTargetFramebuffer(S,d.framebuffer),e.setRenderTarget(S));let Y=!1;q.length!==v.cameras.length&&(v.cameras.length=0,Y=!0);for(let le=0;le<q.length;le++){const ue=q[le];let ye=null;if(d!==null)ye=d.getViewport(ue);else{const Oe=u.getViewSubImage(h,ue);ye=Oe.viewport,le===0&&(e.setRenderTargetTextures(S,Oe.colorTexture,h.ignoreDepthValues?void 0:Oe.depthStencilTexture),e.setRenderTarget(S))}let Te=x[le];Te===void 0&&(Te=new un,Te.layers.enable(le),Te.viewport=new vt,x[le]=Te),Te.matrix.fromArray(ue.transform.matrix),Te.matrix.decompose(Te.position,Te.quaternion,Te.scale),Te.projectionMatrix.fromArray(ue.projectionMatrix),Te.projectionMatrixInverse.copy(Te.projectionMatrix).invert(),Te.viewport.set(ye.x,ye.y,ye.width,ye.height),le===0&&(v.matrix.copy(Te.matrix),v.matrix.decompose(v.position,v.quaternion,v.scale)),Y===!0&&v.cameras.push(Te)}const ae=r.enabledFeatures;if(ae&&ae.includes("depth-sensing")){const le=u.getDepthInformation(q[0]);le&&le.isValid&&le.texture&&g.init(e,le,r.renderState)}}for(let q=0;q<E.length;q++){const Y=b[q],ae=E[q];Y!==null&&ae!==void 0&&ae.update(Y,O,l||a)}Re&&Re(U,O),O.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:O}),_=null}const Q=new Dd;Q.setAnimationLoop(oe),this.setAnimationLoop=function(U){Re=U},this.dispose=function(){}}}const Fi=new Jn,U2=new pt;function N2(n,e){function t(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function i(m,p){p.color.getRGB(m.fogColor.value,Cd(n)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function r(m,p,S,E,b){p.isMeshBasicMaterial||p.isMeshLambertMaterial?s(m,p):p.isMeshToonMaterial?(s(m,p),u(m,p)):p.isMeshPhongMaterial?(s(m,p),f(m,p)):p.isMeshStandardMaterial?(s(m,p),h(m,p),p.isMeshPhysicalMaterial&&d(m,p,b)):p.isMeshMatcapMaterial?(s(m,p),_(m,p)):p.isMeshDepthMaterial?s(m,p):p.isMeshDistanceMaterial?(s(m,p),g(m,p)):p.isMeshNormalMaterial?s(m,p):p.isLineBasicMaterial?(a(m,p),p.isLineDashedMaterial&&o(m,p)):p.isPointsMaterial?c(m,p,S,E):p.isSpriteMaterial?l(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function s(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,t(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===qt&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,t(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===qt&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,t(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,t(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);const S=e.get(p),E=S.envMap,b=S.envMapRotation;E&&(m.envMap.value=E,Fi.copy(b),Fi.x*=-1,Fi.y*=-1,Fi.z*=-1,E.isCubeTexture&&E.isRenderTargetTexture===!1&&(Fi.y*=-1,Fi.z*=-1),m.envMapRotation.value.setFromMatrix4(U2.makeRotationFromEuler(Fi)),m.flipEnvMap.value=E.isCubeTexture&&E.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,m.aoMapTransform))}function a(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform))}function o(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function c(m,p,S,E){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*S,m.scale.value=E*.5,p.map&&(m.map.value=p.map,t(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function l(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function f(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function u(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function h(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function d(m,p,S){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===qt&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=S.texture,m.transmissionSamplerSize.value.set(S.width,S.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,m.specularIntensityMapTransform))}function _(m,p){p.matcap&&(m.matcap.value=p.matcap)}function g(m,p){const S=e.get(p).light;m.referencePosition.value.setFromMatrixPosition(S.matrixWorld),m.nearDistance.value=S.shadow.camera.near,m.farDistance.value=S.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:r}}function F2(n,e,t,i){let r={},s={},a=[];const o=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function c(S,E){const b=E.program;i.uniformBlockBinding(S,b)}function l(S,E){let b=r[S.id];b===void 0&&(_(S),b=f(S),r[S.id]=b,S.addEventListener("dispose",m));const P=E.program;i.updateUBOMapping(S,P);const R=e.render.frame;s[S.id]!==R&&(h(S),s[S.id]=R)}function f(S){const E=u();S.__bindingPointIndex=E;const b=n.createBuffer(),P=S.__size,R=S.usage;return n.bindBuffer(n.UNIFORM_BUFFER,b),n.bufferData(n.UNIFORM_BUFFER,P,R),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,E,b),b}function u(){for(let S=0;S<o;S++)if(a.indexOf(S)===-1)return a.push(S),S;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function h(S){const E=r[S.id],b=S.uniforms,P=S.__cache;n.bindBuffer(n.UNIFORM_BUFFER,E);for(let R=0,A=b.length;R<A;R++){const T=Array.isArray(b[R])?b[R]:[b[R]];for(let x=0,v=T.length;x<v;x++){const y=T[x];if(d(y,R,x,P)===!0){const I=y.__offset,H=Array.isArray(y.value)?y.value:[y.value];let V=0;for(let D=0;D<H.length;D++){const L=H[D],ie=g(L);typeof L=="number"||typeof L=="boolean"?(y.__data[0]=L,n.bufferSubData(n.UNIFORM_BUFFER,I+V,y.__data)):L.isMatrix3?(y.__data[0]=L.elements[0],y.__data[1]=L.elements[1],y.__data[2]=L.elements[2],y.__data[3]=0,y.__data[4]=L.elements[3],y.__data[5]=L.elements[4],y.__data[6]=L.elements[5],y.__data[7]=0,y.__data[8]=L.elements[6],y.__data[9]=L.elements[7],y.__data[10]=L.elements[8],y.__data[11]=0):(L.toArray(y.__data,V),V+=ie.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,I,y.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function d(S,E,b,P){const R=S.value,A=E+"_"+b;if(P[A]===void 0)return typeof R=="number"||typeof R=="boolean"?P[A]=R:P[A]=R.clone(),!0;{const T=P[A];if(typeof R=="number"||typeof R=="boolean"){if(T!==R)return P[A]=R,!0}else if(T.equals(R)===!1)return T.copy(R),!0}return!1}function _(S){const E=S.uniforms;let b=0;const P=16;for(let A=0,T=E.length;A<T;A++){const x=Array.isArray(E[A])?E[A]:[E[A]];for(let v=0,y=x.length;v<y;v++){const I=x[v],H=Array.isArray(I.value)?I.value:[I.value];for(let V=0,D=H.length;V<D;V++){const L=H[V],ie=g(L),j=b%P,pe=j%ie.boundary,xe=j+pe;b+=pe,xe!==0&&P-xe<ie.storage&&(b+=P-xe),I.__data=new Float32Array(ie.storage/Float32Array.BYTES_PER_ELEMENT),I.__offset=b,b+=ie.storage}}}const R=b%P;return R>0&&(b+=P-R),S.__size=b,S.__cache={},this}function g(S){const E={boundary:0,storage:0};return typeof S=="number"||typeof S=="boolean"?(E.boundary=4,E.storage=4):S.isVector2?(E.boundary=8,E.storage=8):S.isVector3||S.isColor?(E.boundary=16,E.storage=12):S.isVector4?(E.boundary=16,E.storage=16):S.isMatrix3?(E.boundary=48,E.storage=48):S.isMatrix4?(E.boundary=64,E.storage=64):S.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",S),E}function m(S){const E=S.target;E.removeEventListener("dispose",m);const b=a.indexOf(E.__bindingPointIndex);a.splice(b,1),n.deleteBuffer(r[E.id]),delete r[E.id],delete s[E.id]}function p(){for(const S in r)n.deleteBuffer(r[S]);a=[],r={},s={}}return{bind:c,update:l,dispose:p}}class O2{constructor(e={}){const{canvas:t=ym(),context:i=null,depth:r=!0,stencil:s=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:f="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:h=!1}=e;this.isWebGLRenderer=!0;let d;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=i.getContextAttributes().alpha}else d=a;const _=new Uint32Array(4),g=new Int32Array(4);let m=null,p=null;const S=[],E=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Ft,this.toneMapping=Si,this.toneMappingExposure=1;const b=this;let P=!1,R=0,A=0,T=null,x=-1,v=null;const y=new vt,I=new vt;let H=null;const V=new it(0);let D=0,L=t.width,ie=t.height,j=1,pe=null,xe=null;const Re=new vt(0,0,L,ie),oe=new vt(0,0,L,ie);let Q=!1;const U=new Ld;let O=!1,q=!1;const Y=new pt,ae=new pt,le=new X,ue=new vt,ye={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Te=!1;function Oe(){return T===null?j:1}let N=i;function Ke(w,B){return t.getContext(w,B)}try{const w={alpha:!0,depth:r,stencil:s,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:f,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${hl}`),t.addEventListener("webglcontextlost",re,!1),t.addEventListener("webglcontextrestored",Ee,!1),t.addEventListener("webglcontextcreationerror",Me,!1),N===null){const B="webgl2";if(N=Ke(B,w),N===null)throw Ke(B)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(w){throw console.error("THREE.WebGLRenderer: "+w.message),w}let Le,De,ce,Ie,_e,C,M,z,ee,J,$,we,be,Ae,Qe,de,Ce,Ve,We,Pe,Je,je,dt,F;function ve(){Le=new Vg(N),Le.init(),je=new A2(N,Le),De=new Ng(N,Le,e,je),ce=new E2(N,Le),De.reverseDepthBuffer&&h&&ce.buffers.depth.setReversed(!0),Ie=new Xg(N),_e=new l2,C=new T2(N,Le,ce,_e,De,je,Ie),M=new Og(b),z=new Hg(b),ee=new Km(N),dt=new Dg(N,ee),J=new Gg(N,ee,Ie,dt),$=new qg(N,J,ee,Ie),We=new $g(N,De,C),de=new Fg(_e),we=new c2(b,M,z,Le,De,dt,de),be=new N2(b,_e),Ae=new u2,Qe=new g2(Le),Ve=new Lg(b,M,z,ce,$,d,c),Ce=new S2(b,$,De),F=new F2(N,Ie,De,ce),Pe=new Ug(N,Le,Ie),Je=new Wg(N,Le,Ie),Ie.programs=we.programs,b.capabilities=De,b.extensions=Le,b.properties=_e,b.renderLists=Ae,b.shadowMap=Ce,b.state=ce,b.info=Ie}ve();const K=new D2(b,N);this.xr=K,this.getContext=function(){return N},this.getContextAttributes=function(){return N.getContextAttributes()},this.forceContextLoss=function(){const w=Le.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){const w=Le.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return j},this.setPixelRatio=function(w){w!==void 0&&(j=w,this.setSize(L,ie,!1))},this.getSize=function(w){return w.set(L,ie)},this.setSize=function(w,B,G=!0){if(K.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}L=w,ie=B,t.width=Math.floor(w*j),t.height=Math.floor(B*j),G===!0&&(t.style.width=w+"px",t.style.height=B+"px"),this.setViewport(0,0,w,B)},this.getDrawingBufferSize=function(w){return w.set(L*j,ie*j).floor()},this.setDrawingBufferSize=function(w,B,G){L=w,ie=B,j=G,t.width=Math.floor(w*G),t.height=Math.floor(B*G),this.setViewport(0,0,w,B)},this.getCurrentViewport=function(w){return w.copy(y)},this.getViewport=function(w){return w.copy(Re)},this.setViewport=function(w,B,G,W){w.isVector4?Re.set(w.x,w.y,w.z,w.w):Re.set(w,B,G,W),ce.viewport(y.copy(Re).multiplyScalar(j).round())},this.getScissor=function(w){return w.copy(oe)},this.setScissor=function(w,B,G,W){w.isVector4?oe.set(w.x,w.y,w.z,w.w):oe.set(w,B,G,W),ce.scissor(I.copy(oe).multiplyScalar(j).round())},this.getScissorTest=function(){return Q},this.setScissorTest=function(w){ce.setScissorTest(Q=w)},this.setOpaqueSort=function(w){pe=w},this.setTransparentSort=function(w){xe=w},this.getClearColor=function(w){return w.copy(Ve.getClearColor())},this.setClearColor=function(){Ve.setClearColor.apply(Ve,arguments)},this.getClearAlpha=function(){return Ve.getClearAlpha()},this.setClearAlpha=function(){Ve.setClearAlpha.apply(Ve,arguments)},this.clear=function(w=!0,B=!0,G=!0){let W=0;if(w){let k=!1;if(T!==null){const he=T.texture.format;k=he===bl||he===xl||he===vl}if(k){const he=T.texture.type,Se=he===Kn||he===Yi||he===Ms||he===Or||he===ml||he===_l,Ue=Ve.getClearColor(),Ne=Ve.getClearAlpha(),Xe=Ue.r,qe=Ue.g,Fe=Ue.b;Se?(_[0]=Xe,_[1]=qe,_[2]=Fe,_[3]=Ne,N.clearBufferuiv(N.COLOR,0,_)):(g[0]=Xe,g[1]=qe,g[2]=Fe,g[3]=Ne,N.clearBufferiv(N.COLOR,0,g))}else W|=N.COLOR_BUFFER_BIT}B&&(W|=N.DEPTH_BUFFER_BIT),G&&(W|=N.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),N.clear(W)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",re,!1),t.removeEventListener("webglcontextrestored",Ee,!1),t.removeEventListener("webglcontextcreationerror",Me,!1),Ae.dispose(),Qe.dispose(),_e.dispose(),M.dispose(),z.dispose(),$.dispose(),dt.dispose(),F.dispose(),we.dispose(),K.dispose(),K.removeEventListener("sessionstart",Jl),K.removeEventListener("sessionend",Ql),Pi.stop()};function re(w){w.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),P=!0}function Ee(){console.log("THREE.WebGLRenderer: Context Restored."),P=!1;const w=Ie.autoReset,B=Ce.enabled,G=Ce.autoUpdate,W=Ce.needsUpdate,k=Ce.type;ve(),Ie.autoReset=w,Ce.enabled=B,Ce.autoUpdate=G,Ce.needsUpdate=W,Ce.type=k}function Me(w){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function $e(w){const B=w.target;B.removeEventListener("dispose",$e),gt(B)}function gt(w){Lt(w),_e.remove(w)}function Lt(w){const B=_e.get(w).programs;B!==void 0&&(B.forEach(function(G){we.releaseProgram(G)}),w.isShaderMaterial&&we.releaseShaderCache(w))}this.renderBufferDirect=function(w,B,G,W,k,he){B===null&&(B=ye);const Se=k.isMesh&&k.matrixWorld.determinant()<0,Ue=pp(w,B,G,W,k);ce.setMaterial(W,Se);let Ne=G.index,Xe=1;if(W.wireframe===!0){if(Ne=J.getWireframeAttribute(G),Ne===void 0)return;Xe=2}const qe=G.drawRange,Fe=G.attributes.position;let nt=qe.start*Xe,ht=(qe.start+qe.count)*Xe;he!==null&&(nt=Math.max(nt,he.start*Xe),ht=Math.min(ht,(he.start+he.count)*Xe)),Ne!==null?(nt=Math.max(nt,0),ht=Math.min(ht,Ne.count)):Fe!=null&&(nt=Math.max(nt,0),ht=Math.min(ht,Fe.count));const mt=ht-nt;if(mt<0||mt===1/0)return;dt.setup(k,W,Ue,G,Ne);let Yt,rt=Pe;if(Ne!==null&&(Yt=ee.get(Ne),rt=Je,rt.setIndex(Yt)),k.isMesh)W.wireframe===!0?(ce.setLineWidth(W.wireframeLinewidth*Oe()),rt.setMode(N.LINES)):rt.setMode(N.TRIANGLES);else if(k.isLine){let Be=W.linewidth;Be===void 0&&(Be=1),ce.setLineWidth(Be*Oe()),k.isLineSegments?rt.setMode(N.LINES):k.isLineLoop?rt.setMode(N.LINE_LOOP):rt.setMode(N.LINE_STRIP)}else k.isPoints?rt.setMode(N.POINTS):k.isSprite&&rt.setMode(N.TRIANGLES);if(k.isBatchedMesh)if(k._multiDrawInstances!==null)rt.renderMultiDrawInstances(k._multiDrawStarts,k._multiDrawCounts,k._multiDrawCount,k._multiDrawInstances);else if(Le.get("WEBGL_multi_draw"))rt.renderMultiDraw(k._multiDrawStarts,k._multiDrawCounts,k._multiDrawCount);else{const Be=k._multiDrawStarts,On=k._multiDrawCounts,st=k._multiDrawCount,_n=Ne?ee.get(Ne).bytesPerElement:1,er=_e.get(W).currentProgram.getUniforms();for(let Jt=0;Jt<st;Jt++)er.setValue(N,"_gl_DrawID",Jt),rt.render(Be[Jt]/_n,On[Jt])}else if(k.isInstancedMesh)rt.renderInstances(nt,mt,k.count);else if(G.isInstancedBufferGeometry){const Be=G._maxInstanceCount!==void 0?G._maxInstanceCount:1/0,On=Math.min(G.instanceCount,Be);rt.renderInstances(nt,mt,On)}else rt.render(nt,mt)};function ot(w,B,G){w.transparent===!0&&w.side===yn&&w.forceSinglePass===!1?(w.side=qt,w.needsUpdate=!0,zs(w,B,G),w.side=wi,w.needsUpdate=!0,zs(w,B,G),w.side=yn):zs(w,B,G)}this.compile=function(w,B,G=null){G===null&&(G=w),p=Qe.get(G),p.init(B),E.push(p),G.traverseVisible(function(k){k.isLight&&k.layers.test(B.layers)&&(p.pushLight(k),k.castShadow&&p.pushShadow(k))}),w!==G&&w.traverseVisible(function(k){k.isLight&&k.layers.test(B.layers)&&(p.pushLight(k),k.castShadow&&p.pushShadow(k))}),p.setupLights();const W=new Set;return w.traverse(function(k){if(!(k.isMesh||k.isPoints||k.isLine||k.isSprite))return;const he=k.material;if(he)if(Array.isArray(he))for(let Se=0;Se<he.length;Se++){const Ue=he[Se];ot(Ue,G,k),W.add(Ue)}else ot(he,G,k),W.add(he)}),E.pop(),p=null,W},this.compileAsync=function(w,B,G=null){const W=this.compile(w,B,G);return new Promise(k=>{function he(){if(W.forEach(function(Se){_e.get(Se).currentProgram.isReady()&&W.delete(Se)}),W.size===0){k(w);return}setTimeout(he,10)}Le.get("KHR_parallel_shader_compile")!==null?he():setTimeout(he,10)})};let mn=null;function Fn(w){mn&&mn(w)}function Jl(){Pi.stop()}function Ql(){Pi.start()}const Pi=new Dd;Pi.setAnimationLoop(Fn),typeof self<"u"&&Pi.setContext(self),this.setAnimationLoop=function(w){mn=w,K.setAnimationLoop(w),w===null?Pi.stop():Pi.start()},K.addEventListener("sessionstart",Jl),K.addEventListener("sessionend",Ql),this.render=function(w,B){if(B!==void 0&&B.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(P===!0)return;if(w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),B.parent===null&&B.matrixWorldAutoUpdate===!0&&B.updateMatrixWorld(),K.enabled===!0&&K.isPresenting===!0&&(K.cameraAutoUpdate===!0&&K.updateCamera(B),B=K.getCamera()),w.isScene===!0&&w.onBeforeRender(b,w,B,T),p=Qe.get(w,E.length),p.init(B),E.push(p),ae.multiplyMatrices(B.projectionMatrix,B.matrixWorldInverse),U.setFromProjectionMatrix(ae),q=this.localClippingEnabled,O=de.init(this.clippingPlanes,q),m=Ae.get(w,S.length),m.init(),S.push(m),K.enabled===!0&&K.isPresenting===!0){const he=b.xr.getDepthSensingMesh();he!==null&&ua(he,B,-1/0,b.sortObjects)}ua(w,B,0,b.sortObjects),m.finish(),b.sortObjects===!0&&m.sort(pe,xe),Te=K.enabled===!1||K.isPresenting===!1||K.hasDepthSensing()===!1,Te&&Ve.addToRenderList(m,w),this.info.render.frame++,O===!0&&de.beginShadows();const G=p.state.shadowsArray;Ce.render(G,w,B),O===!0&&de.endShadows(),this.info.autoReset===!0&&this.info.reset();const W=m.opaque,k=m.transmissive;if(p.setupLights(),B.isArrayCamera){const he=B.cameras;if(k.length>0)for(let Se=0,Ue=he.length;Se<Ue;Se++){const Ne=he[Se];tf(W,k,w,Ne)}Te&&Ve.render(w);for(let Se=0,Ue=he.length;Se<Ue;Se++){const Ne=he[Se];ef(m,w,Ne,Ne.viewport)}}else k.length>0&&tf(W,k,w,B),Te&&Ve.render(w),ef(m,w,B);T!==null&&(C.updateMultisampleRenderTarget(T),C.updateRenderTargetMipmap(T)),w.isScene===!0&&w.onAfterRender(b,w,B),dt.resetDefaultState(),x=-1,v=null,E.pop(),E.length>0?(p=E[E.length-1],O===!0&&de.setGlobalState(b.clippingPlanes,p.state.camera)):p=null,S.pop(),S.length>0?m=S[S.length-1]:m=null};function ua(w,B,G,W){if(w.visible===!1)return;if(w.layers.test(B.layers)){if(w.isGroup)G=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(B);else if(w.isLight)p.pushLight(w),w.castShadow&&p.pushShadow(w);else if(w.isSprite){if(!w.frustumCulled||U.intersectsSprite(w)){W&&ue.setFromMatrixPosition(w.matrixWorld).applyMatrix4(ae);const Se=$.update(w),Ue=w.material;Ue.visible&&m.push(w,Se,Ue,G,ue.z,null)}}else if((w.isMesh||w.isLine||w.isPoints)&&(!w.frustumCulled||U.intersectsObject(w))){const Se=$.update(w),Ue=w.material;if(W&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),ue.copy(w.boundingSphere.center)):(Se.boundingSphere===null&&Se.computeBoundingSphere(),ue.copy(Se.boundingSphere.center)),ue.applyMatrix4(w.matrixWorld).applyMatrix4(ae)),Array.isArray(Ue)){const Ne=Se.groups;for(let Xe=0,qe=Ne.length;Xe<qe;Xe++){const Fe=Ne[Xe],nt=Ue[Fe.materialIndex];nt&&nt.visible&&m.push(w,Se,nt,G,ue.z,Fe)}}else Ue.visible&&m.push(w,Se,Ue,G,ue.z,null)}}const he=w.children;for(let Se=0,Ue=he.length;Se<Ue;Se++)ua(he[Se],B,G,W)}function ef(w,B,G,W){const k=w.opaque,he=w.transmissive,Se=w.transparent;p.setupLightsView(G),O===!0&&de.setGlobalState(b.clippingPlanes,G),W&&ce.viewport(y.copy(W)),k.length>0&&ks(k,B,G),he.length>0&&ks(he,B,G),Se.length>0&&ks(Se,B,G),ce.buffers.depth.setTest(!0),ce.buffers.depth.setMask(!0),ce.buffers.color.setMask(!0),ce.setPolygonOffset(!1)}function tf(w,B,G,W){if((G.isScene===!0?G.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[W.id]===void 0&&(p.state.transmissionRenderTarget[W.id]=new ji(1,1,{generateMipmaps:!0,type:Le.has("EXT_color_buffer_half_float")||Le.has("EXT_color_buffer_float")?Is:Kn,minFilter:Gi,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:tt.workingColorSpace}));const he=p.state.transmissionRenderTarget[W.id],Se=W.viewport||y;he.setSize(Se.z,Se.w);const Ue=b.getRenderTarget();b.setRenderTarget(he),b.getClearColor(V),D=b.getClearAlpha(),D<1&&b.setClearColor(16777215,.5),b.clear(),Te&&Ve.render(G);const Ne=b.toneMapping;b.toneMapping=Si;const Xe=W.viewport;if(W.viewport!==void 0&&(W.viewport=void 0),p.setupLightsView(W),O===!0&&de.setGlobalState(b.clippingPlanes,W),ks(w,G,W),C.updateMultisampleRenderTarget(he),C.updateRenderTargetMipmap(he),Le.has("WEBGL_multisampled_render_to_texture")===!1){let qe=!1;for(let Fe=0,nt=B.length;Fe<nt;Fe++){const ht=B[Fe],mt=ht.object,Yt=ht.geometry,rt=ht.material,Be=ht.group;if(rt.side===yn&&mt.layers.test(W.layers)){const On=rt.side;rt.side=qt,rt.needsUpdate=!0,nf(mt,G,W,Yt,rt,Be),rt.side=On,rt.needsUpdate=!0,qe=!0}}qe===!0&&(C.updateMultisampleRenderTarget(he),C.updateRenderTargetMipmap(he))}b.setRenderTarget(Ue),b.setClearColor(V,D),Xe!==void 0&&(W.viewport=Xe),b.toneMapping=Ne}function ks(w,B,G){const W=B.isScene===!0?B.overrideMaterial:null;for(let k=0,he=w.length;k<he;k++){const Se=w[k],Ue=Se.object,Ne=Se.geometry,Xe=W===null?Se.material:W,qe=Se.group;Ue.layers.test(G.layers)&&nf(Ue,B,G,Ne,Xe,qe)}}function nf(w,B,G,W,k,he){w.onBeforeRender(b,B,G,W,k,he),w.modelViewMatrix.multiplyMatrices(G.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),k.onBeforeRender(b,B,G,W,w,he),k.transparent===!0&&k.side===yn&&k.forceSinglePass===!1?(k.side=qt,k.needsUpdate=!0,b.renderBufferDirect(G,B,W,k,w,he),k.side=wi,k.needsUpdate=!0,b.renderBufferDirect(G,B,W,k,w,he),k.side=yn):b.renderBufferDirect(G,B,W,k,w,he),w.onAfterRender(b,B,G,W,k,he)}function zs(w,B,G){B.isScene!==!0&&(B=ye);const W=_e.get(w),k=p.state.lights,he=p.state.shadowsArray,Se=k.state.version,Ue=we.getParameters(w,k.state,he,B,G),Ne=we.getProgramCacheKey(Ue);let Xe=W.programs;W.environment=w.isMeshStandardMaterial?B.environment:null,W.fog=B.fog,W.envMap=(w.isMeshStandardMaterial?z:M).get(w.envMap||W.environment),W.envMapRotation=W.environment!==null&&w.envMap===null?B.environmentRotation:w.envMapRotation,Xe===void 0&&(w.addEventListener("dispose",$e),Xe=new Map,W.programs=Xe);let qe=Xe.get(Ne);if(qe!==void 0){if(W.currentProgram===qe&&W.lightsStateVersion===Se)return sf(w,Ue),qe}else Ue.uniforms=we.getUniforms(w),w.onBeforeCompile(Ue,b),qe=we.acquireProgram(Ue,Ne),Xe.set(Ne,qe),W.uniforms=Ue.uniforms;const Fe=W.uniforms;return(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)&&(Fe.clippingPlanes=de.uniform),sf(w,Ue),W.needsLights=_p(w),W.lightsStateVersion=Se,W.needsLights&&(Fe.ambientLightColor.value=k.state.ambient,Fe.lightProbe.value=k.state.probe,Fe.directionalLights.value=k.state.directional,Fe.directionalLightShadows.value=k.state.directionalShadow,Fe.spotLights.value=k.state.spot,Fe.spotLightShadows.value=k.state.spotShadow,Fe.rectAreaLights.value=k.state.rectArea,Fe.ltc_1.value=k.state.rectAreaLTC1,Fe.ltc_2.value=k.state.rectAreaLTC2,Fe.pointLights.value=k.state.point,Fe.pointLightShadows.value=k.state.pointShadow,Fe.hemisphereLights.value=k.state.hemi,Fe.directionalShadowMap.value=k.state.directionalShadowMap,Fe.directionalShadowMatrix.value=k.state.directionalShadowMatrix,Fe.spotShadowMap.value=k.state.spotShadowMap,Fe.spotLightMatrix.value=k.state.spotLightMatrix,Fe.spotLightMap.value=k.state.spotLightMap,Fe.pointShadowMap.value=k.state.pointShadowMap,Fe.pointShadowMatrix.value=k.state.pointShadowMatrix),W.currentProgram=qe,W.uniformsList=null,qe}function rf(w){if(w.uniformsList===null){const B=w.currentProgram.getUniforms();w.uniformsList=To.seqWithValue(B.seq,w.uniforms)}return w.uniformsList}function sf(w,B){const G=_e.get(w);G.outputColorSpace=B.outputColorSpace,G.batching=B.batching,G.batchingColor=B.batchingColor,G.instancing=B.instancing,G.instancingColor=B.instancingColor,G.instancingMorph=B.instancingMorph,G.skinning=B.skinning,G.morphTargets=B.morphTargets,G.morphNormals=B.morphNormals,G.morphColors=B.morphColors,G.morphTargetsCount=B.morphTargetsCount,G.numClippingPlanes=B.numClippingPlanes,G.numIntersection=B.numClipIntersection,G.vertexAlphas=B.vertexAlphas,G.vertexTangents=B.vertexTangents,G.toneMapping=B.toneMapping}function pp(w,B,G,W,k){B.isScene!==!0&&(B=ye),C.resetTextureUnits();const he=B.fog,Se=W.isMeshStandardMaterial?B.environment:null,Ue=T===null?b.outputColorSpace:T.isXRRenderTarget===!0?T.texture.colorSpace:Vr,Ne=(W.isMeshStandardMaterial?z:M).get(W.envMap||Se),Xe=W.vertexColors===!0&&!!G.attributes.color&&G.attributes.color.itemSize===4,qe=!!G.attributes.tangent&&(!!W.normalMap||W.anisotropy>0),Fe=!!G.morphAttributes.position,nt=!!G.morphAttributes.normal,ht=!!G.morphAttributes.color;let mt=Si;W.toneMapped&&(T===null||T.isXRRenderTarget===!0)&&(mt=b.toneMapping);const Yt=G.morphAttributes.position||G.morphAttributes.normal||G.morphAttributes.color,rt=Yt!==void 0?Yt.length:0,Be=_e.get(W),On=p.state.lights;if(O===!0&&(q===!0||w!==v)){const an=w===v&&W.id===x;de.setState(W,w,an)}let st=!1;W.version===Be.__version?(Be.needsLights&&Be.lightsStateVersion!==On.state.version||Be.outputColorSpace!==Ue||k.isBatchedMesh&&Be.batching===!1||!k.isBatchedMesh&&Be.batching===!0||k.isBatchedMesh&&Be.batchingColor===!0&&k.colorTexture===null||k.isBatchedMesh&&Be.batchingColor===!1&&k.colorTexture!==null||k.isInstancedMesh&&Be.instancing===!1||!k.isInstancedMesh&&Be.instancing===!0||k.isSkinnedMesh&&Be.skinning===!1||!k.isSkinnedMesh&&Be.skinning===!0||k.isInstancedMesh&&Be.instancingColor===!0&&k.instanceColor===null||k.isInstancedMesh&&Be.instancingColor===!1&&k.instanceColor!==null||k.isInstancedMesh&&Be.instancingMorph===!0&&k.morphTexture===null||k.isInstancedMesh&&Be.instancingMorph===!1&&k.morphTexture!==null||Be.envMap!==Ne||W.fog===!0&&Be.fog!==he||Be.numClippingPlanes!==void 0&&(Be.numClippingPlanes!==de.numPlanes||Be.numIntersection!==de.numIntersection)||Be.vertexAlphas!==Xe||Be.vertexTangents!==qe||Be.morphTargets!==Fe||Be.morphNormals!==nt||Be.morphColors!==ht||Be.toneMapping!==mt||Be.morphTargetsCount!==rt)&&(st=!0):(st=!0,Be.__version=W.version);let _n=Be.currentProgram;st===!0&&(_n=zs(W,B,k));let er=!1,Jt=!1,Yr=!1;const _t=_n.getUniforms(),Cn=Be.uniforms;if(ce.useProgram(_n.program)&&(er=!0,Jt=!0,Yr=!0),W.id!==x&&(x=W.id,Jt=!0),er||v!==w){ce.buffers.depth.getReversed()?(Y.copy(w.projectionMatrix),wm(Y),Tm(Y),_t.setValue(N,"projectionMatrix",Y)):_t.setValue(N,"projectionMatrix",w.projectionMatrix),_t.setValue(N,"viewMatrix",w.matrixWorldInverse);const ni=_t.map.cameraPosition;ni!==void 0&&ni.setValue(N,le.setFromMatrixPosition(w.matrixWorld)),De.logarithmicDepthBuffer&&_t.setValue(N,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2)),(W.isMeshPhongMaterial||W.isMeshToonMaterial||W.isMeshLambertMaterial||W.isMeshBasicMaterial||W.isMeshStandardMaterial||W.isShaderMaterial)&&_t.setValue(N,"isOrthographic",w.isOrthographicCamera===!0),v!==w&&(v=w,Jt=!0,Yr=!0)}if(k.isSkinnedMesh){_t.setOptional(N,k,"bindMatrix"),_t.setOptional(N,k,"bindMatrixInverse");const an=k.skeleton;an&&(an.boneTexture===null&&an.computeBoneTexture(),_t.setValue(N,"boneTexture",an.boneTexture,C))}k.isBatchedMesh&&(_t.setOptional(N,k,"batchingTexture"),_t.setValue(N,"batchingTexture",k._matricesTexture,C),_t.setOptional(N,k,"batchingIdTexture"),_t.setValue(N,"batchingIdTexture",k._indirectTexture,C),_t.setOptional(N,k,"batchingColorTexture"),k._colorsTexture!==null&&_t.setValue(N,"batchingColorTexture",k._colorsTexture,C));const jr=G.morphAttributes;if((jr.position!==void 0||jr.normal!==void 0||jr.color!==void 0)&&We.update(k,G,_n),(Jt||Be.receiveShadow!==k.receiveShadow)&&(Be.receiveShadow=k.receiveShadow,_t.setValue(N,"receiveShadow",k.receiveShadow)),W.isMeshGouraudMaterial&&W.envMap!==null&&(Cn.envMap.value=Ne,Cn.flipEnvMap.value=Ne.isCubeTexture&&Ne.isRenderTargetTexture===!1?-1:1),W.isMeshStandardMaterial&&W.envMap===null&&B.environment!==null&&(Cn.envMapIntensity.value=B.environmentIntensity),Jt&&(_t.setValue(N,"toneMappingExposure",b.toneMappingExposure),Be.needsLights&&mp(Cn,Yr),he&&W.fog===!0&&be.refreshFogUniforms(Cn,he),be.refreshMaterialUniforms(Cn,W,j,ie,p.state.transmissionRenderTarget[w.id]),To.upload(N,rf(Be),Cn,C)),W.isShaderMaterial&&W.uniformsNeedUpdate===!0&&(To.upload(N,rf(Be),Cn,C),W.uniformsNeedUpdate=!1),W.isSpriteMaterial&&_t.setValue(N,"center",k.center),_t.setValue(N,"modelViewMatrix",k.modelViewMatrix),_t.setValue(N,"normalMatrix",k.normalMatrix),_t.setValue(N,"modelMatrix",k.matrixWorld),W.isShaderMaterial||W.isRawShaderMaterial){const an=W.uniformsGroups;for(let ni=0,ii=an.length;ni<ii;ni++){const of=an[ni];F.update(of,_n),F.bind(of,_n)}}return _n}function mp(w,B){w.ambientLightColor.needsUpdate=B,w.lightProbe.needsUpdate=B,w.directionalLights.needsUpdate=B,w.directionalLightShadows.needsUpdate=B,w.pointLights.needsUpdate=B,w.pointLightShadows.needsUpdate=B,w.spotLights.needsUpdate=B,w.spotLightShadows.needsUpdate=B,w.rectAreaLights.needsUpdate=B,w.hemisphereLights.needsUpdate=B}function _p(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return R},this.getActiveMipmapLevel=function(){return A},this.getRenderTarget=function(){return T},this.setRenderTargetTextures=function(w,B,G){_e.get(w.texture).__webglTexture=B,_e.get(w.depthTexture).__webglTexture=G;const W=_e.get(w);W.__hasExternalTextures=!0,W.__autoAllocateDepthBuffer=G===void 0,W.__autoAllocateDepthBuffer||Le.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),W.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(w,B){const G=_e.get(w);G.__webglFramebuffer=B,G.__useDefaultFramebuffer=B===void 0},this.setRenderTarget=function(w,B=0,G=0){T=w,R=B,A=G;let W=!0,k=null,he=!1,Se=!1;if(w){const Ne=_e.get(w);if(Ne.__useDefaultFramebuffer!==void 0)ce.bindFramebuffer(N.FRAMEBUFFER,null),W=!1;else if(Ne.__webglFramebuffer===void 0)C.setupRenderTarget(w);else if(Ne.__hasExternalTextures)C.rebindTextures(w,_e.get(w.texture).__webglTexture,_e.get(w.depthTexture).__webglTexture);else if(w.depthBuffer){const Fe=w.depthTexture;if(Ne.__boundDepthTexture!==Fe){if(Fe!==null&&_e.has(Fe)&&(w.width!==Fe.image.width||w.height!==Fe.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");C.setupDepthRenderbuffer(w)}}const Xe=w.texture;(Xe.isData3DTexture||Xe.isDataArrayTexture||Xe.isCompressedArrayTexture)&&(Se=!0);const qe=_e.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(Array.isArray(qe[B])?k=qe[B][G]:k=qe[B],he=!0):w.samples>0&&C.useMultisampledRTT(w)===!1?k=_e.get(w).__webglMultisampledFramebuffer:Array.isArray(qe)?k=qe[G]:k=qe,y.copy(w.viewport),I.copy(w.scissor),H=w.scissorTest}else y.copy(Re).multiplyScalar(j).floor(),I.copy(oe).multiplyScalar(j).floor(),H=Q;if(ce.bindFramebuffer(N.FRAMEBUFFER,k)&&W&&ce.drawBuffers(w,k),ce.viewport(y),ce.scissor(I),ce.setScissorTest(H),he){const Ne=_e.get(w.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_CUBE_MAP_POSITIVE_X+B,Ne.__webglTexture,G)}else if(Se){const Ne=_e.get(w.texture),Xe=B||0;N.framebufferTextureLayer(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,Ne.__webglTexture,G||0,Xe)}x=-1},this.readRenderTargetPixels=function(w,B,G,W,k,he,Se){if(!(w&&w.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ue=_e.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&Se!==void 0&&(Ue=Ue[Se]),Ue){ce.bindFramebuffer(N.FRAMEBUFFER,Ue);try{const Ne=w.texture,Xe=Ne.format,qe=Ne.type;if(!De.textureFormatReadable(Xe)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!De.textureTypeReadable(qe)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}B>=0&&B<=w.width-W&&G>=0&&G<=w.height-k&&N.readPixels(B,G,W,k,je.convert(Xe),je.convert(qe),he)}finally{const Ne=T!==null?_e.get(T).__webglFramebuffer:null;ce.bindFramebuffer(N.FRAMEBUFFER,Ne)}}},this.readRenderTargetPixelsAsync=async function(w,B,G,W,k,he,Se){if(!(w&&w.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ue=_e.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&Se!==void 0&&(Ue=Ue[Se]),Ue){const Ne=w.texture,Xe=Ne.format,qe=Ne.type;if(!De.textureFormatReadable(Xe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!De.textureTypeReadable(qe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(B>=0&&B<=w.width-W&&G>=0&&G<=w.height-k){ce.bindFramebuffer(N.FRAMEBUFFER,Ue);const Fe=N.createBuffer();N.bindBuffer(N.PIXEL_PACK_BUFFER,Fe),N.bufferData(N.PIXEL_PACK_BUFFER,he.byteLength,N.STREAM_READ),N.readPixels(B,G,W,k,je.convert(Xe),je.convert(qe),0);const nt=T!==null?_e.get(T).__webglFramebuffer:null;ce.bindFramebuffer(N.FRAMEBUFFER,nt);const ht=N.fenceSync(N.SYNC_GPU_COMMANDS_COMPLETE,0);return N.flush(),await Em(N,ht,4),N.bindBuffer(N.PIXEL_PACK_BUFFER,Fe),N.getBufferSubData(N.PIXEL_PACK_BUFFER,0,he),N.deleteBuffer(Fe),N.deleteSync(ht),he}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(w,B=null,G=0){w.isTexture!==!0&&(ls("WebGLRenderer: copyFramebufferToTexture function signature has changed."),B=arguments[0]||null,w=arguments[1]);const W=Math.pow(2,-G),k=Math.floor(w.image.width*W),he=Math.floor(w.image.height*W),Se=B!==null?B.x:0,Ue=B!==null?B.y:0;C.setTexture2D(w,0),N.copyTexSubImage2D(N.TEXTURE_2D,G,0,0,Se,Ue,k,he),ce.unbindTexture()},this.copyTextureToTexture=function(w,B,G=null,W=null,k=0){w.isTexture!==!0&&(ls("WebGLRenderer: copyTextureToTexture function signature has changed."),W=arguments[0]||null,w=arguments[1],B=arguments[2],k=arguments[3]||0,G=null);let he,Se,Ue,Ne,Xe,qe,Fe,nt,ht;const mt=w.isCompressedTexture?w.mipmaps[k]:w.image;G!==null?(he=G.max.x-G.min.x,Se=G.max.y-G.min.y,Ue=G.isBox3?G.max.z-G.min.z:1,Ne=G.min.x,Xe=G.min.y,qe=G.isBox3?G.min.z:0):(he=mt.width,Se=mt.height,Ue=mt.depth||1,Ne=0,Xe=0,qe=0),W!==null?(Fe=W.x,nt=W.y,ht=W.z):(Fe=0,nt=0,ht=0);const Yt=je.convert(B.format),rt=je.convert(B.type);let Be;B.isData3DTexture?(C.setTexture3D(B,0),Be=N.TEXTURE_3D):B.isDataArrayTexture||B.isCompressedArrayTexture?(C.setTexture2DArray(B,0),Be=N.TEXTURE_2D_ARRAY):(C.setTexture2D(B,0),Be=N.TEXTURE_2D),N.pixelStorei(N.UNPACK_FLIP_Y_WEBGL,B.flipY),N.pixelStorei(N.UNPACK_PREMULTIPLY_ALPHA_WEBGL,B.premultiplyAlpha),N.pixelStorei(N.UNPACK_ALIGNMENT,B.unpackAlignment);const On=N.getParameter(N.UNPACK_ROW_LENGTH),st=N.getParameter(N.UNPACK_IMAGE_HEIGHT),_n=N.getParameter(N.UNPACK_SKIP_PIXELS),er=N.getParameter(N.UNPACK_SKIP_ROWS),Jt=N.getParameter(N.UNPACK_SKIP_IMAGES);N.pixelStorei(N.UNPACK_ROW_LENGTH,mt.width),N.pixelStorei(N.UNPACK_IMAGE_HEIGHT,mt.height),N.pixelStorei(N.UNPACK_SKIP_PIXELS,Ne),N.pixelStorei(N.UNPACK_SKIP_ROWS,Xe),N.pixelStorei(N.UNPACK_SKIP_IMAGES,qe);const Yr=w.isDataArrayTexture||w.isData3DTexture,_t=B.isDataArrayTexture||B.isData3DTexture;if(w.isRenderTargetTexture||w.isDepthTexture){const Cn=_e.get(w),jr=_e.get(B),an=_e.get(Cn.__renderTarget),ni=_e.get(jr.__renderTarget);ce.bindFramebuffer(N.READ_FRAMEBUFFER,an.__webglFramebuffer),ce.bindFramebuffer(N.DRAW_FRAMEBUFFER,ni.__webglFramebuffer);for(let ii=0;ii<Ue;ii++)Yr&&N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,_e.get(w).__webglTexture,k,qe+ii),w.isDepthTexture?(_t&&N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,_e.get(B).__webglTexture,k,ht+ii),N.blitFramebuffer(Ne,Xe,he,Se,Fe,nt,he,Se,N.DEPTH_BUFFER_BIT,N.NEAREST)):_t?N.copyTexSubImage3D(Be,k,Fe,nt,ht+ii,Ne,Xe,he,Se):N.copyTexSubImage2D(Be,k,Fe,nt,ht+ii,Ne,Xe,he,Se);ce.bindFramebuffer(N.READ_FRAMEBUFFER,null),ce.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else _t?w.isDataTexture||w.isData3DTexture?N.texSubImage3D(Be,k,Fe,nt,ht,he,Se,Ue,Yt,rt,mt.data):B.isCompressedArrayTexture?N.compressedTexSubImage3D(Be,k,Fe,nt,ht,he,Se,Ue,Yt,mt.data):N.texSubImage3D(Be,k,Fe,nt,ht,he,Se,Ue,Yt,rt,mt):w.isDataTexture?N.texSubImage2D(N.TEXTURE_2D,k,Fe,nt,he,Se,Yt,rt,mt.data):w.isCompressedTexture?N.compressedTexSubImage2D(N.TEXTURE_2D,k,Fe,nt,mt.width,mt.height,Yt,mt.data):N.texSubImage2D(N.TEXTURE_2D,k,Fe,nt,he,Se,Yt,rt,mt);N.pixelStorei(N.UNPACK_ROW_LENGTH,On),N.pixelStorei(N.UNPACK_IMAGE_HEIGHT,st),N.pixelStorei(N.UNPACK_SKIP_PIXELS,_n),N.pixelStorei(N.UNPACK_SKIP_ROWS,er),N.pixelStorei(N.UNPACK_SKIP_IMAGES,Jt),k===0&&B.generateMipmaps&&N.generateMipmap(Be),ce.unbindTexture()},this.copyTextureToTexture3D=function(w,B,G=null,W=null,k=0){return w.isTexture!==!0&&(ls("WebGLRenderer: copyTextureToTexture3D function signature has changed."),G=arguments[0]||null,W=arguments[1]||null,w=arguments[2],B=arguments[3],k=arguments[4]||0),ls('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(w,B,G,W,k)},this.initRenderTarget=function(w){_e.get(w).__webglFramebuffer===void 0&&C.setupRenderTarget(w)},this.initTexture=function(w){w.isCubeTexture?C.setTextureCube(w,0):w.isData3DTexture?C.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?C.setTexture2DArray(w,0):C.setTexture2D(w,0),ce.unbindTexture()},this.resetState=function(){R=0,A=0,T=null,ce.reset(),dt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Yn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorspace=tt._getDrawingBufferColorSpace(e),t.unpackColorSpace=tt._getUnpackColorSpace()}}class B2 extends sn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Jn,this.environmentIntensity=1,this.environmentRotation=new Jn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}}class k2 extends Bt{constructor(e=null,t=1,i=1,r,s,a,o,c,l=rn,f=rn,u,h){super(null,a,o,c,l,f,r,s,u,h),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Fo extends on{constructor(e,t,i,r=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const mr=new pt,au=new pt,co=[],cu=new Ki,z2=new pt,es=new $t,ts=new Xr;class kd extends $t{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Fo(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<i;r++)this.setMatrixAt(r,z2)}computeBoundingBox(){const e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Ki),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,mr),cu.copy(e.boundingBox).applyMatrix4(mr),this.boundingBox.union(cu)}computeBoundingSphere(){const e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Xr),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,mr),ts.copy(e.boundingSphere).applyMatrix4(mr),this.boundingSphere.union(ts)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){const i=t.morphTargetInfluences,r=this.morphTexture.source.data.data,s=i.length+1,a=e*s+1;for(let o=0;o<i.length;o++)i[o]=r[a+o]}raycast(e,t){const i=this.matrixWorld,r=this.count;if(es.geometry=this.geometry,es.material=this.material,es.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ts.copy(this.boundingSphere),ts.applyMatrix4(i),e.ray.intersectsSphere(ts)!==!1))for(let s=0;s<r;s++){this.getMatrixAt(s,mr),au.multiplyMatrices(i,mr),es.matrixWorld=au,es.raycast(e,co);for(let a=0,o=co.length;a<o;a++){const c=co[a];c.instanceId=s,c.object=this,t.push(c)}co.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Fo(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){const i=t.morphTargetInfluences,r=i.length+1;this.morphTexture===null&&(this.morphTexture=new k2(new Float32Array(r*this.count),r,this.count,gl,Dn));const s=this.morphTexture.source.data.data;let a=0;for(let l=0;l<i.length;l++)a+=i[l];const o=this.geometry.morphTargetsRelative?1:1-a,c=r*e;s[c]=o,s.set(i,c+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}}class Us extends Bt{constructor(e,t,i,r,s,a,o,c,l){super(e,t,i,r,s,a,o,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:hl}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=hl);const H2=n=>n/2**32|0,V2=n=>n>>>0;function G2(n,e,t,i){const r=H2(t),s=V2(t);n.setUint32(e,i?s:r,i),n.setUint32(e+4,i?r:s,i)}function Yc(n){return n instanceof Uint8Array||ArrayBuffer.isView(n)&&n.constructor.name==="Uint8Array"&&"BYTES_PER_ELEMENT"in n&&n.BYTES_PER_ELEMENT===1}const ys=n=>n?`"${n}" `:"";function hn(n,e=""){if(typeof n!="number")throw new TypeError(ys(e)+"expected number, got "+typeof n);if(!Number.isSafeInteger(n)||n<0)throw new RangeError(ys(e)+"expected integer >= 0, got "+n);return n}function yl(n,e="outputLen"){if(hn(n,e),n>=2**29)throw new RangeError(ys(e)+"expected fewer than 2^29 bytes");return n}function W2(n,e=""){if(typeof n!="boolean")throw new TypeError(ys(e)+"expected boolean, got type="+typeof n);return n}function Ci(n,e,t=""){if(Yc(n)&&(e===void 0||n.length===e))return n;e!==void 0&&hn(e,"length");const i=Yc(n),r=e!==void 0?` of length ${e}`:"",s=i?`length=${n.length}`:`type=${typeof n}`,a=ys(t)+"expected Uint8Array"+r+", got "+s;throw i?new RangeError(a):new TypeError(a)}function zd(n){if(typeof n!="function"||typeof n.create!="function")throw new TypeError("expected hash wrapped by utils.createHasher");if(Object.prototype.hasOwnProperty.call(n,"tupleMode")&&n.tupleMode)throw new TypeError("expected a byte-stream hash");if(hn(n.outputLen),hn(n.blockLen),n.outputLen<1||n.blockLen<1)throw new Error("hash blockLen / outputLen must be >= 1")}function yi(n,e=!0){if(e!==!0&&e!==!1)throw new TypeError('"checkFinished" expected boolean, got type='+typeof e);if(n.destroyed)throw new Error("hash was destroyed");if(e&&n.finished)throw new Error("digest() was already called")}function El(n,e){Ci(n,void 0,"output");const t=e.outputLen;if(!(n.length>=t))throw new RangeError('"output" expected length >= '+t)}function X2(n){return new Int32Array(n.buffer,n.byteOffset,Math.floor(n.byteLength/4))}function jc(...n){for(let e=0;e<n.length;e++)n[e].fill(0)}function lu(n){return new DataView(n.buffer,n.byteOffset,n.byteLength)}const Hd=new Uint8Array(new Uint32Array([287454020]).buffer)[0]===68;function $2(n){return n<<24&4278190080|n<<8&16711680|n>>>8&65280|n>>>24&255}function q2(n){for(let e=0;e<n.length;e++)n[e]=$2(n[e]);return n}const Oo=Hd?n=>n:q2,Vd=typeof Uint8Array.from([]).toHex=="function"&&typeof Uint8Array.fromHex=="function",Y2=Array.from({length:256},(n,e)=>e.toString(16).padStart(2,"0"));function Ai(n){if(Ci(n),Vd)return n.toHex();const e=[];let t="";for(const i of n)e.push(Y2[i]),e.length===4096&&(t+=e.join(""),e.length=0);return t+e.join("")}function fu(n){return n>=48&&n<=57?n-48:n>=65&&n<=70?n-55:n>=97&&n<=102?n-87:void 0}function qr(n){if(typeof n!="string")throw new TypeError("hex string expected, got "+typeof n);if(Vd)try{return Uint8Array.fromHex(n)}catch(r){throw r instanceof SyntaxError?new RangeError(r.message):r}const e=n.length,t=e/2;if(e%2)throw new RangeError("hex string expected, got unpadded hex of length "+e);const i=new Uint8Array(t);for(let r=0,s=0;r<t;r++,s+=2){const a=fu(n.charCodeAt(s)),o=fu(n.charCodeAt(s+1));if(a===void 0||o===void 0){const c=n[s]+n[s+1];throw new RangeError('hex string expected, got non-hex character "'+c+'" at index '+s)}i[r]=a*16+o}return i}function j2(...n){let e=0;for(let i=0;i<n.length;i++){const r=n[i];Ci(r),e+=r.length}const t=new Uint8Array(e);for(let i=0,r=0;i<n.length;i++){const s=n[i];t.set(s,r),r+=s.length}return t}function Z2(n,e){try{return yl(n.outputLen),n.update(e).digest()}catch(t){throw n.destroy(),t}}function K2(n){let e;try{return e=new Uint8Array(yl(n.outputLen)),n.digestInto(e),e}catch(t){throw e&&jc(e),n.destroy(),t}}function Gd(n,e,t,i=!1){const r=Uint8Array.prototype,s=Object.getPrototypeOf,a=ArrayBuffer.isView,o=Object.prototype.hasOwnProperty,c=Object.getOwnPropertyDescriptor(s(r),Symbol.toStringTag).get;return Object.freeze(Object.assign((f,u)=>i&&u!==void 0||!a(f)||s(f)!==r||c.call(f)!=="Uint8Array"||o.call(f,"length")||o.call(f,"buffer")||o.call(f,"byteOffset")||o.call(f,"byteLength")||f.length>e?n(f,u):t(f,f.length),n))}function J2(n,e,t){const i=e(void 0);return n.outputLen=i.outputLen,n.blockLen=i.blockLen,n.canXOF=i.canXOF,n.create=r=>e(r),t&&Object.assign(n,t),Object.freeze(n)}function Wd(n,e){return J2((i,r)=>{const s=n(r);try{return s.update(i).digest()}catch(a){throw s.destroy(),a}},n,e)}function Q2(n=32){hn(n,"bytesLength");const e=typeof globalThis=="object"?globalThis.crypto:null;if(typeof(e==null?void 0:e.getRandomValues)!="function")throw new Error("crypto.getRandomValues must be defined");if(n>65536)throw new RangeError(`"bytesLength" expected <= 65536, got ${n}`);return e.getRandomValues(new Uint8Array(n))}const ev=n=>({oid:Uint8Array.from([6,9,96,134,72,1,101,3,4,2,n])});class tv{constructor(e,t,i,r){Z(this,"blockLen");Z(this,"outputLen");Z(this,"canXOF",!1);Z(this,"padOffset");Z(this,"isLE");Z(this,"buffer");Z(this,"view");Z(this,"finished",!1);Z(this,"length",0);Z(this,"pos",0);Z(this,"destroyed",!1);hn(e,"blockLen"),hn(t,"outputLen"),hn(i,"padOffset"),W2(r,"isLE"),this.blockLen=e,this.outputLen=t,this.padOffset=i,this.isLE=r,this.buffer=new Uint8Array(e),this.view=lu(this.buffer)}update(e){yi(this),Ci(e);const{view:t,buffer:i,blockLen:r}=this,s=e.length;let a=!1;for(let o=0;o<s;){const c=Math.min(r-this.pos,s-o);if(c===r){if(s-o<2*r&&e.byteLength-o>=r){i.set(s===r?e:e.subarray(o,o+r)),this.process(t,0),i.fill(0),o+=r,a=!0;continue}const l=lu(e);for(;r<=s-o;o+=r)this.process(l,o);a=!0;continue}i.set(o===0&&c===s?e:e.subarray(o,o+c),this.pos),this.pos+=c,o+=c,this.pos===r&&(this.process(t,0),this.pos=0,a=!0)}return this.length+=e.length,a&&this.roundClean(),this}digestInto(e){yi(this),El(e,this),this.finished=!0;const{buffer:t,view:i,blockLen:r,isLE:s}=this;let{pos:a}=this;t[a++]=128,t.fill(0,a),this.padOffset>r-a&&(this.process(i,0),t.fill(0)),G2(i,r-8,this.length*8,s),this.process(i,0),this.roundClean();const o=this.outputLen,c=o/4,l=this.get();if(o%4||c>l.length)throw new Error("invalid outputLen");for(let f=0,u=0;f<c;f++,u+=4){const h=l[f];s?(e[u]=h,e[u+1]=h>>>8,e[u+2]=h>>>16,e[u+3]=h>>>24):(e[u]=h>>>24,e[u+1]=h>>>16,e[u+2]=h>>>8,e[u+3]=h)}}digest(){const{buffer:e,outputLen:t}=this;this.digestInto(e);const i=e.slice(0,t);return this.destroy(),i}_cloneIntoMeta(e){const{buffer:t,length:i,finished:r,destroyed:s,pos:a}=this;return e.destroyed=s,e.finished=r,e.length=i,e.pos=a,a&&e.buffer.set(t),e}clone(){return this._cloneInto()}}function Xd(n,e,t){let i=0;for(let r=2,s=0;s<n.length;r++){let a=2;for(;r%a;)a++;if(a===r){const o=e(r)%1*4294967296|0;n[s++]=o,i=(i<<5)-i+o|0}}if(i!==t)throw new Error("invalid SHA2 constants");return n}const $d=Xd(new Uint32Array(8),Math.sqrt,-1516613119),uu=Xd(new Int32Array(64),Math.cbrt,-366505483),Ao=new Int32Array(new ArrayBuffer(64));let za=!1;function nv(n,e,t){n[e]=t>>>24,n[e+1]=t>>>16,n[e+2]=t>>>8,n[e+3]=t}const iv=new Int32Array(8);function qd(n,e){let t=n[0],i=n[1],r=n[2],s=n[3],a=n[4],o=n[5],c=n[6],l=n[7],f=0,u=0;for(let h=0;h<64;h+=2){const d=h&15;let _=e[d];if(h>=16){const p=e[d+1&15],S=e[d+14&15];_=(_+((p>>>7|p<<25)^(p>>>18|p<<14)^p>>>3)|0)+(e[d+9&15]+((S>>>17|S<<15)^(S>>>19|S<<13)^S>>>10)|0)|0,e[d]=_}f=((l+uu[h]|0)+_|0)+(c^a&(o^c))|0,f=f+((a>>>6|a<<26)^(a>>>11|a<<21)^(a>>>25|a<<7))|0,u=((t>>>2|t<<30)^(t>>>13|t<<19)^(t>>>22|t<<10))+(t&i^r&(t^i))|0,l=c,c=o,o=a,a=s+f|0,s=r,r=i,i=t,t=f+u|0;const g=h+1&15;let m=e[g];if(h>=16){const p=e[g+1&15],S=e[g+14&15];m=(m+((p>>>7|p<<25)^(p>>>18|p<<14)^p>>>3)|0)+(e[g+9&15]+((S>>>17|S<<15)^(S>>>19|S<<13)^S>>>10)|0)|0,e[g]=m}f=((l+uu[h+1]|0)+m|0)+(c^a&(o^c))|0,f=f+((a>>>6|a<<26)^(a>>>11|a<<21)^(a>>>25|a<<7))|0,u=((t>>>2|t<<30)^(t>>>13|t<<19)^(t>>>22|t<<10))+(t&i^r&(t^i))|0,l=c,c=o,o=a,a=s+f|0,s=r,r=i,i=t,t=f+u|0}n[0]=t+n[0]|0,n[1]=i+n[1]|0,n[2]=r+n[2]|0,n[3]=s+n[3]|0,n[4]=a+n[4]|0,n[5]=o+n[5]|0,n[6]=c+n[6]|0,n[7]=l+n[7]|0}function rv(n,e,t,i,r,s){s.set(t);for(let o=0;;o+=64){const c=Math.min(64,Math.max(0,e-o));let l=0;for(;l+4<=c;l+=4){const d=o+l;r[l>>>2]=n[d]<<24|n[d+1]<<16|n[d+2]<<8|n[d+3]}for(let d=l>>>2;d<16;d++)r[d]=0;let f=0,u=24;for(;l<c;l++,u-=8)f|=n[o+l]<<u;e>=o&&c<64&&(r[l>>>2]=f|128<<u);const h=e-o<56;if(h&&(r[15]=e*8),qd(s,r),h)break}const a=new Uint8Array(i);for(let o=0;o<i;o+=4)nv(a,o,s[o>>>2]);return a}function sv(n,e,t,i){const r=!za,s=r?Ao:new Int32Array(16),a=r?iv:new Int32Array(8);r&&(za=!0);try{return rv(n,e,t,i,s,a)}finally{for(let o=0;o<16;o++)s[o]=0;for(let o=0;o<8;o++)a[o]=0;r&&(za=!1)}}function ov(n,e){const t=n.outputLen;return Gd(n,119,(i,r)=>sv(i,r,e,t))}class av extends tv{constructor(t,i){super(64,t,8,!1);Z(this,"S");const r=new Int32Array(8);r.set(i),this.S=r}get(){return this.S}_cloneInto(t){return(t||(t=new this.constructor)).S.set(this.S),this._cloneIntoMeta(t)}process(t,i){for(let r=0;r<16;r++,i+=4)Ao[r]=t.getInt32(i,!1);qd(this.S,Ao)}roundClean(){for(let t=0;t<16;t++)Ao[t]=0}destroy(){this.destroyed=!0,this.buffer.fill(0);for(let t=0;t<8;t++)this.S[t]=0}}class cv extends av{constructor(){super(32,$d)}}const Yd=ov(Wd(()=>new cv,ev(1)),$d);/*! noble-curves - MIT License (c) 2022 Paul Miller (paulmillr.com) */function jd(n,e,t=()=>{}){if(!Array.isArray(n))throw new TypeError(`"${e}" expected array, got type=${typeof n}`);for(let i=0;i<n.length;i++)t(n[i],`${e}[${i}]`);return n}const Ot=(n,e,t)=>Ci(n,e,t),Ns=hn;function lv(n,e=""){if(typeof n!="string"){const t=e&&`"${e}" `;throw new TypeError(t+"expected string, got type="+typeof n)}return n}function Rr(n,e="object"){if(n===null||typeof n!="object"||Array.isArray(n)||ArrayBuffer.isView(n)||Object.prototype.toString.call(n)!=="[object Object]")throw new TypeError(e==="object"?"expected valid options object":`"${e}" expected object, got type=${typeof n}`);return n}const du=(n,e)=>Object.prototype.hasOwnProperty.call(n,e);function bt(n,e){const t=n;if(du(t,e))return n[e];if(e in t){for(let i=Object.getPrototypeOf(t);i!==null;i=Object.getPrototypeOf(i))if(du(i,e)){if(i===Object.prototype)return;throw new TypeError(`param "${String(e)}" is invalid: expected own property`)}}}function gs(n,e){if(typeof n!="function")throw new TypeError(`"${e}" is invalid: expected function, got ${typeof n}`);return n}const Zd=Ai,vi=(...n)=>j2(...n),Zc=n=>qr(n),ea=Yc,wl=n=>Q2(n),Bo=BigInt(0),hu=BigInt(1),fv=n=>n?`"${n}" `:"";function An(n,e=""){if(typeof n!="boolean")throw new TypeError(fv(e)+"expected boolean, got type="+typeof n);return n}function Tl(n){if(typeof n=="bigint"){if(!Xi(n))throw new RangeError("positive bigint expected, got "+n)}else Ns(n);return n}function Kc(n,e=""){if(typeof n!="number"){const t=e&&`"${e}" `;throw new TypeError(t+"expected number, got type="+typeof n)}if(!Number.isSafeInteger(n)){const t=e&&`"${e}" `;throw new RangeError(t+"expected safe integer, got "+n)}}function lo(n){const e=Tl(n).toString(16);return e.length&1?"0"+e:e}function Kd(n){if(typeof n!="string")throw new TypeError("hex string expected, got "+typeof n);return n===""?Bo:BigInt("0x"+n)}function zr(n){return Kd(Ai(n))}function Jd(n){return Kd(Ai(uv(Ci(n)).reverse()))}function Al(n,e){if(hn(e),e===0)throw new Error("zero output length is invalid");n=Tl(n);const t=e*2,i=n.toString(16);if(i.length>t)throw new RangeError("number is too large");return qr(i.padStart(t,"0"))}function Qd(n,e){return Al(n,e).reverse()}function uv(n){return Uint8Array.from(Ot(n))}function Xi(n){return typeof n=="bigint"&&Bo<=n}function eh(n,e,t){return Xi(n)&&Xi(e)&&Xi(t)&&e<=n&&n<t}function th(n,e,t,i){if(!eh(e,t,i))throw new RangeError("expected valid "+n+": "+t+" <= n < "+i+", got "+e)}function Rl(n){if(n<Bo)throw new Error("expected non-negative bigint, got "+n);return n===Bo?0:n.toString(2).length}const Cl=n=>(Ns(n,"n"),(hu<<BigInt(n))-hu);function dv(n,e,t){if(hn(n,"hashLen"),hn(e,"qByteLen"),typeof t!="function")throw new TypeError("hmacFn must be a function");const i=m=>new Uint8Array(m),r=Uint8Array.of(),s=Uint8Array.of(0),a=Uint8Array.of(1),o=1e3;let c=i(n),l=i(n),f=0;const u=()=>{c.fill(1),l.fill(0),f=0},h=(...m)=>t(l,vi(c,...m)),d=(m=r)=>{l=h(s,m),c=h(),m.length!==0&&(l=h(a,m),c=h())},_=()=>{if(f++>=o)throw new Error("drbg: tried max amount of iterations");let m=0;const p=[];for(;m<e;){c=h();const S=c.slice();p.push(S),m+=c.length}return vi(...p)};return(m,p)=>{u(),d(m);let S;for(;(S=p(_()))===void 0;)d();return u(),S}}function Ji(n,e={},t={},i="object"){Rr(n,i),Rr(e,"fields"),Rr(t,"optFields");function r(a,o,c){const l=i==="object"?`param "${String(a)}"`:`"${i}.${String(a)}"`;let f;if(!c&&o==="function")f=n[a];else try{f=bt(n,a)}catch{throw new TypeError(`${l} is invalid: expected own property`)}if(c&&f===void 0)return;const u=typeof f;if(u!==o||f===null)throw new TypeError(`${l} is invalid: expected ${o}, got ${u}`)}const s=(a,o)=>Object.entries(a).forEach(([c,l])=>r(c,l,o));s(e,!1),s(t,!0)}/*! noble-curves - MIT License (c) 2022 Paul Miller (paulmillr.com) */const Tt=BigInt(0),lt=BigInt(1),xi=BigInt(2),nh=BigInt(3),Pl=BigInt(4),ih=BigInt(5),hv=BigInt(7),rh=BigInt(8),pv=BigInt(9),mv=BigInt(15),sh=BigInt(16),_v=BigInt("0x10000000000000000");function tn(n,e){if(e<=Tt)throw new Error("mod: expected positive modulus, got "+e);const t=n%e;return t>=Tt?t:e+t}function oh(n,e,t){if(t<=lt)throw new Error("pow: expected modulus > 1, got "+t);if(typeof e!="bigint")throw new TypeError("invalid exponent: expected bigint, got "+typeof e);if(e<Tt)throw new Error("invalid exponent, negatives unsupported");if(e===Tt)return lt;if(e===lt)return n;let i=n%t;if(i<Tt&&(i+=t),e<_v){let o=lt;for(;e>Tt;)e&lt&&(o=o*i%t),i=i*i%t,e>>=lt;return o}const r=[];for(;e>Tt;)r.push(Number(e&mv)),e>>=Pl;const s=new Array(16);s[0]=lt,s[1]=i;for(let o=2;o<16;o++)s[o]=s[o-1]*i%t;let a=s[r[r.length-1]];for(let o=r.length-2;o>=0;o--){a=a*a%t,a=a*a%t,a=a*a%t,a=a*a%t;const c=r[o];c!==0&&(a=a*s[c]%t)}return a}function ln(n,e,t){if(t<=lt)throw new Error("pow2: expected modulus > 1, got "+t);if(e<Tt)throw new Error("pow2: expected non-negative exponent, got "+e);let i=n;for(;e-- >Tt;)i*=i,i%=t;return i}function pu(n,e){if(n===Tt)throw new Error("invert: expected non-zero number");if(e<=lt)throw new Error("invert: expected modulus > 1, got "+e);let t=tn(n,e),i=e,r=Tt,s=lt;for(;t!==Tt;){const o=i/t,c=i-t*o,l=r-s*o;i=t,t=c,r=s,s=l}if(i!==lt)throw new Error("invert: does not exist");return tn(r,e)}function gv(n,e){if(e<=lt)throw new Error("invertCt: expected prime modulus > 1, got "+e);const t=tn(n,e);if(t===Tt)throw new Error("invertCt: expected non-zero number");const i=oh(t,e-xi,e);if(tn(t*i,e)!==lt)throw new Error("invertCt: does not exist");return i}function Il(n,e,t){const i=n;if(!i.eql(i.sqr(e),t))throw new Error("Cannot find square root")}function Ll(n,e){if((n&lt)===Tt)throw new Error(e+": expected odd modulus, got "+n)}function ah(n,e){const t=n,i=(t.ORDER+lt)/Pl,r=t.pow(e,i);return Il(t,r,e),r}function vv(n,e){const t=n,i=(t.ORDER-ih)/rh,r=t.mul(e,xi),s=t.pow(r,i),a=t.mul(e,s),o=t.mul(t.mul(a,xi),s),c=t.mul(a,t.sub(o,t.ONE));return Il(t,c,e),c}function xv(n){const e=ta(n),t=ch(n),i=t(e,e.neg(e.ONE)),r=t(e,i),s=t(e,e.neg(i)),a=(n+hv)/sh;return(o,c)=>{const l=o;let f=l.pow(c,a),u=l.mul(f,i);const h=l.mul(f,r),d=l.mul(f,s),_=l.eql(l.sqr(u),c),g=l.eql(l.sqr(h),c);f=l.cmov(f,u,_),u=l.cmov(d,h,g);const m=l.eql(l.sqr(u),c),p=l.cmov(f,u,m);return Il(l,p,c),p}}function ch(n){if(n<nh)throw new Error("sqrt is not defined for small field");Ll(n,"tonelliShanks");let e=n-lt,t=0;for(;e%xi===Tt;)e/=xi,t++;let i=xi;const r=ta(n);for(;mu(r,i)===1;)if(i++>1e3)throw new Error("Cannot find square root: probably non-prime P");if(t===1)return ah;let s=r.pow(i,e);const a=(e+lt)/xi;return function(c,l){const f=c;if(f.is0(l))return l;if(mu(f,l)!==1)throw new Error("Cannot find square root");let u=t,h=f.mul(f.ONE,s),d=f.pow(l,e),_=f.pow(l,a);for(;!f.eql(d,f.ONE);){if(f.is0(d))throw new Error("Cannot find square root: probably non-prime P");let g=1,m=f.sqr(d);for(;!f.eql(m,f.ONE);)if(g++,m=f.sqr(m),g===u)throw new Error("Cannot find square root");const p=lt<<BigInt(u-g-1),S=f.pow(h,p);u=g,h=f.sqr(S),d=f.mul(d,h),_=f.mul(_,S)}return _}}function bv(n){return Ll(n,"Fp.sqrt"),n%Pl===nh?ah:n%rh===ih?vv:n%sh===pv?xv(n):ch(n)}const Mv=["create","isValid","is0","neg","inv","sqrt","sqr","eql","add","sub","mul","pow","div","addN","subN","mulN","sqrN"];function Es(n){if(Rr(n,"field"),typeof n.ORDER!="bigint")throw new TypeError('param "ORDER" is invalid: expected bigint, got '+typeof n.ORDER);Kc(n.BYTES,"BYTES"),Kc(n.BITS,"BITS");for(const e of Mv)gs(n[e],"field."+e);if(n.BYTES<1||n.BITS<1)throw new Error("invalid field: expected BYTES/BITS > 0");if(n.ORDER<=lt)throw new Error("invalid field: expected ORDER > 1, got "+n.ORDER);return n}function lh(n,e,t=!1){Es(n),jd(e,"nums"),An(t,"passZero");const i=n,r=new Array(e.length).fill(t?i.ZERO:void 0),s=e.reduce((o,c,l)=>i.is0(c)?o:(r[l]=o,i.mul(o,c)),i.ONE),a=i.inv(s);return e.reduceRight((o,c,l)=>i.is0(c)?o:(r[l]=i.mul(o,r[l]),i.mul(o,c)),a),r}function mu(n,e){Es(n);const t=n;Ll(t.ORDER,"FpLegendre");const i=(t.ORDER-lt)/xi,r=t.pow(e,i),s=t.eql(r,t.ONE),a=t.eql(r,t.ZERO),o=t.eql(r,t.neg(t.ONE));if(!s&&!a&&!o)throw new Error("invalid Legendre symbol result");return s?1:a?0:-1}function Sv(n,e){if(e!==void 0&&Ns(e),n<=Tt)throw new Error("invalid n length: expected positive n, got "+n);if(e!==void 0&&e<1)throw new Error("invalid n length: expected positive bit length, got "+e);const t=Rl(n);if(e!==void 0&&e<t)throw new Error(`invalid n length: expected nBitLength (${e}) >= bitLen(n) (${t})`);const i=e!==void 0?e:t,r=Math.ceil(i/8);return{nBitLength:i,nByteLength:r}}const _u=new WeakMap;class gu{constructor(e,t={}){Z(this,"ORDER");Z(this,"BITS");Z(this,"BYTES");Z(this,"isLE");Z(this,"ZERO",Tt);Z(this,"ONE",lt);Z(this,"_lengths");Z(this,"_mod");if(e<=lt)throw new Error("invalid field: expected ORDER > 1, got "+e);let i;this.isLE=!1,Ji(t,{},{BITS:"number",sqrt:"function",isLE:"boolean",allowedLengths:"object",modFromBytes:"boolean"});const r=bt(t,"BITS"),s=bt(t,"sqrt"),a=bt(t,"isLE"),o=bt(t,"allowedLengths"),c=bt(t,"modFromBytes");typeof r=="number"&&(i=r),typeof s=="function"&&Object.defineProperty(this,"sqrt",{value:s,enumerable:!0}),typeof a=="boolean"&&(this.isLE=a),o&&(this._lengths=Object.freeze(o.slice())),typeof c=="boolean"&&(this._mod=c);const{nBitLength:l,nByteLength:f}=Sv(e,i);if(f>2048)throw new Error("invalid field: expected ORDER of <= 2048 bytes");this.ORDER=e,this.BITS=l,this.BYTES=f,Object.freeze(this)}create(e){return tn(e,this.ORDER)}isValid(e){if(typeof e!="bigint")throw new TypeError("invalid field element: expected bigint, got "+typeof e);return Tt<=e&&e<this.ORDER}is0(e){return e===Tt}isValidNot0(e){return!this.is0(e)&&this.isValid(e)}isOdd(e){return(e&lt)===lt}neg(e){return tn(-e,this.ORDER)}eql(e,t){return e===t}sqr(e){return tn(e*e,this.ORDER)}add(e,t){return tn(e+t,this.ORDER)}sub(e,t){return tn(e-t,this.ORDER)}mul(e,t){return tn(e*t,this.ORDER)}pow(e,t){return oh(e,t,this.ORDER)}div(e,t){return tn(e*pu(t,this.ORDER),this.ORDER)}sqrN(e){return e*e}addN(e,t){return e+t}subN(e,t){return e-t}mulN(e,t){return e*t}inv(e){return pu(e,this.ORDER)}sqrt(e){let t=_u.get(this);return t||_u.set(this,t=bv(this.ORDER)),t(this,e)}toBytes(e){return this.isLE?Qd(e,this.BYTES):Al(e,this.BYTES)}fromBytes(e,t=!1){Ot(e),An(t,"skipValidation");const{_lengths:i,BYTES:r,isLE:s,ORDER:a,_mod:o}=this;if(i){if(e.length<1||!i.includes(e.length)||e.length>r)throw new Error("Field.fromBytes: expected "+i+" bytes, got "+e.length);const l=new Uint8Array(r);l.set(e,s?0:l.length-e.length),e=l}if(e.length!==r)throw new Error("Field.fromBytes: expected "+r+" bytes, got "+e.length);let c=s?Jd(e):zr(e);if(o&&(c=tn(c,a)),!t&&!this.isValid(c))throw new Error("invalid field element: outside of range 0..ORDER");return c}invertBatch(e){return lh(this,e,!0)}cmov(e,t,i){return An(i,"condition"),i?t:e}}function ta(n,e={}){return Object.freeze(gu.prototype),new gu(n,e)}function fh(n){if(typeof n!="bigint")throw new Error("field order must be bigint");if(n<=lt)throw new Error("field order must be greater than 1");const e=Rl(n-lt);return Math.ceil(e/8)}function Dl(n){const e=fh(n);return e+Math.ceil(e/2)}function uh(n,e,t=!1){Ot(n),An(t,"isLE");const i=n.length,r=fh(e),s=Math.max(Dl(e),16);if(i<s||i>1024)throw new Error("expected "+s+"-1024 bytes of input, got "+i);const a=t?Jd(n):zr(n),o=tn(a,e-lt)+lt;return t?Qd(o,r):Al(o,r)}/*! noble-curves - MIT License (c) 2022 Paul Miller (paulmillr.com) */const Ul=BigInt(0),ws=BigInt(1),yv=BigInt(4),Ha=16,vu=128,Ev=5,xu=2**31;function Fs(n){const e=n;if(typeof e!="function")throw new TypeError('"Point" expected constructor, got type='+typeof n);gs(e.fromAffine,"Point.fromAffine"),gs(e.fromBytes,"Point.fromBytes"),gs(e.fromHex,"Point.fromHex"),Rr(e.BASE,"Point.BASE"),Rr(e.ZERO,"Point.ZERO"),Es(e.Fp),Es(e.Fn)}function wv(n,e){Fs(n),hh(e,n);const t=lh(n.Fp,e.map(i=>i.Z));return e.map((i,r)=>n.fromAffine(i.toAffine(t[r])))}function Tv(n,e,t=1){if(Ns(n,"windowSize"),n<t||n>e)throw new RangeError("invalid window size, expected ["+t+".."+e+"], got W="+n)}function Av(n,e){const t=n*(4*e+128);if(t>xu)throw new RangeError("invalid window size: table would need ~"+Math.ceil(t/2**20)+" MiB, max "+xu/2**20+" MiB")}function dh(n,e){if(n!==void 0){gs(n,"randomBytes");try{const t=n(e);if(!ea(t)||t.length!==e)return}catch{return}return n}}function hh(n,e){jd(n,"points"),n.forEach((t,i)=>{if(!(t instanceof e))throw new Error("invalid point at index "+i)})}function Rv(n,e,t){if(!Array.isArray(n))throw new Error("array of scalars expected");n.forEach((i,r)=>{if(!(t===void 0?e.isValid(i):Xi(i)&&i<t))throw new Error("invalid scalar at index "+r)})}const ph=new WeakMap;function Va(n){return ph.get(n)||1}function Cv(n,e){const t=n.double(),i=[n];for(let r=1;r<e;r++)i.push(i[r-1].add(t));return i}function Pv(n,e){const t=2**e,i=t/2,r=BigInt(t-1),s=[];for(;n>Ul;){let a=0;n&ws&&(a=Number(n&r),a>=i&&(a-=t),n-=BigInt(a)),s.push(a),n>>=ws}return s}function Iv(n,e,t){const i=2**e,r=i/2,s=BigInt(i-1),a=BigInt(e),o=[];for(let c=0;c<t;c++){let l=Number(n&s);n>>=a,l>r&&(l-=i,n+=ws),o.push(l)}if(n!==Ul)throw new Error("invalid wnaf");return o}function Lv(n,e,t){let i=0;for(const s of t)i=Math.max(i,s.length);let r=n;for(let s=i-1;s>=0;s--){s!==i-1&&(r=r.double());for(let a=0;a<t.length;a++){const o=t[a][s];if(o){const c=e[a][Math.abs(o)-1>>1];r=r.add(o<0?c.negate():c)}}}return r}class Dv{constructor(e,t){Z(this,"Point");Z(this,"BASE");Z(this,"ZERO");Z(this,"randomBytes");Z(this,"wnafPrecomputes",new WeakMap);Z(this,"baseCanBeBlinded");Z(this,"bits");Fs(e),this.randomBytes=dh(t,Ha),this.Point=e,this.BASE=e.BASE,this.ZERO=e.ZERO,this.bits=e.Fn.BITS}buildWnafTable(e,t,i){const r=Math.ceil(i/t)+1,s=2**(t-1),a=[];let o=e;for(let c=0;c<r;c++){let l=o;for(let f=0;f<s;f++)a.push(l),l=l.add(o);o=a[a.length-1].double()}return{W:t,bits:i,windows:r,comp:a}}wnafCachedCT(e,t){const{W:i,windows:r,comp:s}=e,a=2**(i-1),o=Iv(t,i,r);let c=this.ZERO,l=this.BASE;for(let f=0;f<r;f++){const u=o[f],h=f*a,d=Math.abs(u)-1;let _=s[h];for(let m=1;m<a;m++)_=m===d?s[h+m]:_;const g=_.negate();u===0?l=l.add(s[h]):c=c.add(u<0?g:_)}return{p:c,f:l}}getWnafPrecomputes(e,t,i,r){let s=this.wnafPrecomputes.get(t),a=s==null?void 0:s.find(o=>o.W===e&&o.bits===i);return a||(a=this.buildWnafTable(t,e,i),typeof r=="function"&&(a={...a,comp:r(a.comp)}),s||(s=[],this.wnafPrecomputes.set(t,s)),s.push(a)),a}assertPoint(e){if(!(e instanceof this.Point))throw new TypeError('"point" expected Point instance, got type='+typeof e)}validateMulInput(e,t){if(this.assertPoint(e),!eh(t,ws,this.Point.Fn.ORDER))throw new Error("invalid scalar")}runCT(e,t,i,r){const s=Va(e);return s===1?this.fixedWindowCT(e,t,i):this.wnafCachedCT(this.getWnafPrecomputes(s,e,i,r),t)}mulCT(e,t,i){return this.validateMulInput(e,t),this.runCT(e,t,this.bits,i)}mulCTBlinded(e,t,i){if(this.validateMulInput(e,t),this.randomBytes===void 0)throw new Error("randomBytes is required for scalar blinding");const r=this.Point.Fn.BITS+vu,s=this.randomBytes(Ha);if(!ea(s)||s.length!==Ha)throw new Error("randomBytes returned invalid byte array");s[0]=s[0]&63|128;const a=t+zr(s)*this.Point.Fn.ORDER;return this.runCT(e,a,r,i)}fixedWindowCT(e,t,i){const r=Ev,s=1<<r,a=Cl(r),o=new Array(s);o[0]=this.ZERO;for(let f=1;f<s;f++)o[f]=o[f-1].add(e);const c=Math.ceil(i/r);let l=this.ZERO;for(let f=c-1;f>=0;f--){if(f!==c-1)for(let d=0;d<r;d++)l=l.double();const u=Number(t>>BigInt(f*r)&a);let h=o[0];for(let d=1;d<s;d++)h=d===u?o[d]:h;l=l.add(h)}return{p:l,f:l}}shouldBlind(e,t){return this.randomBytes===void 0?!1:t===ws?!0:e!==this.BASE?!1:(this.baseCanBeBlinded===void 0&&(this.baseCanBeBlinded=this.mulUnsafe(this.BASE,this.Point.Fn.ORDER).is0()),this.baseCanBeBlinded)}mulSecret(e,t,i,r){return this.shouldBlind(e,i)?this.mulCTBlinded(e,t,r):this.mulCT(e,t,r)}mulUnsafe(e,t,i){if(this.assertPoint(e),!Xi(t))throw new Error("invalid scalar");const r=Va(e);if(r===1||t>=this.Point.Fn.ORDER)return Jc(this.Point,[e],[t],!0);const s=this.getWnafPrecomputes(r,e,this.bits,i);return this.wnafCachedCT(s,t).p}setWindowSize(e,t){this.assertPoint(e),Tv(t,this.bits);const i=Math.ceil((this.bits+vu)/t)+1;Av(i*2**(t-1),this.Point.Fp.BYTES),ph.set(e,t),this.wnafPrecomputes.delete(e)}hasWindowSize(e){return Va(e)!==1}}function Jc(n,e,t,i=!1){if(Fs(n),hh(e,n),An(i,"allowOversized"),Rv(t,n.Fn,i?n.Fn.ORDER**yv:void 0),e.length!==t.length)throw new Error("arrays of points and scalars must have equal length");const r=e.map(a=>Cv(a,4)),s=t.map(a=>Pv(a,4));return Lv(n.ZERO,r,s)}function bu(n,e,t){if(e){if(e.ORDER!==n)throw new Error("Field.ORDER must match order: Fp == p, Fn == n");return Es(e),e}else return ta(n,{isLE:t})}function Uv(n,e,t={},i){if(i===void 0&&(i=n==="edwards"),!e||typeof e!="object")throw new Error(`expected valid ${n} CURVE object`);Ji(t);const r="b",s={};for(const c of["p","n","h","Gx","Gy","a",r]){const l=bt(e,c);l!==void 0&&(s[c]=l)}for(const c of["p","n","h"]){const l=s[c];if(!(Xi(l)&&l!==Ul))throw new Error(`CURVE.${c} must be positive bigint`)}const a=bu(s.p,bt(t,"Fp"),i),o=bu(s.n,bt(t,"Fn"),i);for(const c of["Gx","Gy","a",r])if(!a.isValid(s[c]))throw new Error(`CURVE.${c} must be valid field element of CURVE.Fp`);return e=Object.freeze({...e,...s}),{CURVE:e,Fp:a,Fn:o}}function Nv(n,e){return function(i){const r=n(i);return{secretKey:r,publicKey:e(r)}}}class Mu{constructor(e,t){Z(this,"oHash");Z(this,"iHash");Z(this,"blockLen");Z(this,"outputLen");Z(this,"canXOF",!1);Z(this,"finished",!1);Z(this,"destroyed",!1);if(zd(e),Ci(t,void 0,"key"),this.iHash=e.create(),typeof this.iHash.update!="function")throw new Error("expected Hash instance");this.blockLen=this.iHash.blockLen,this.outputLen=this.iHash.outputLen;const i=this.blockLen,r=new Uint8Array(i);let s,a;try{if(t.length>i){const o=e.create();try{s=new Uint8Array(yl(o.outputLen)),o.update(t).digestInto(s)}finally{o.destroy()}}r.set(s??t);for(let o=0;o<r.length;o++)r[o]^=54;this.iHash.update(r),this.oHash=a=e.create();for(let o=0;o<r.length;o++)r[o]^=106;a.update(r)}catch(o){throw this.iHash.destroy(),a==null||a.destroy(),o}finally{jc(r),s&&jc(s)}}update(e){return yi(this),this.iHash.update(e),this}digestInto(e){yi(this),El(e,this),this.finished=!0;const t=e.subarray(0,this.outputLen);this.iHash.digestInto(t),this.oHash.update(t),this.oHash.digestInto(t),this.destroy()}digest(){return yi(this),K2(this)}_cloneInto(e){const t=e;e||(e=Object.create(Object.getPrototypeOf(this),{}));const{oHash:i,iHash:r,finished:s,destroyed:a,blockLen:o,outputLen:c,canXOF:l}=this;return e=e,e.finished=s,e.destroyed=a,e.blockLen=o,e.outputLen=c,e.canXOF=l,e.oHash=i._cloneInto(t==null?void 0:t.oHash),e.iHash=r._cloneInto(t==null?void 0:t.iHash),e}clone(){return this._cloneInto()}destroy(){this.destroyed=!0,this.oHash.destroy(),this.iHash.destroy()}}const Fv=(()=>{const n=(e,t,i)=>Z2(new Mu(e,t),i);return n.create=(e,t)=>new Mu(e,t),n})();/*! noble-curves - MIT License (c) 2022 Paul Miller (paulmillr.com) */const Ov=BigInt(0);class Bv extends Error{constructor(e=""){super(e)}}const Xn={Err:Bv,_tlv:{encode:(n,e)=>{const{Err:t}=Xn;if(Kc(n,"tag"),n<0||n>255)throw new t("tlv.encode: wrong tag");if(lv(e,"data"),e.length&1)throw new t("tlv.encode: unpadded data");const i=e.length/2,r=lo(i);if(r.length/2&128)throw new t("tlv.encode: long form length too big");const s=i>127?lo(r.length/2|128):"";return lo(n)+s+r+e},decode(n,e){const{Err:t}=Xn;e=Ot(e,void 0,"DER data");let i=0;if(n<0||n>255)throw new t("tlv.decode: wrong tag");if(e.length<2||e[i++]!==n)throw new t("tlv.decode: wrong tlv");const r=e[i++],s=!!(r&128);let a=0;if(!s)a=r;else{const c=r&127;if(!c)throw new t("tlv.decode(long): indefinite length not supported");if(c>4)throw new t("tlv.decode(long): byte length is too big");const l=e.subarray(i,i+c);if(l.length!==c)throw new t("tlv.decode: length bytes not complete");if(l[0]===0)throw new t("tlv.decode(long): zero leftmost byte");for(const f of l)a=a<<8|f;if(i+=c,a<128)throw new t("tlv.decode(long): not minimal encoding")}const o=e.subarray(i,i+a);if(o.length!==a)throw new t("tlv.decode: wrong value length");return{v:o,l:e.subarray(i+a)}}},_int:{encode(n){const{Err:e}=Xn;if(Tl(n),n<Ov)throw new e("integer: negative integers are not allowed");let t=lo(n);if(Number.parseInt(t[0],16)&8&&(t="00"+t),t.length&1)throw new e("unexpected DER parsing assertion: unpadded hex");return t},decode(n){const{Err:e}=Xn;if(n.length<1)throw new e("invalid signature integer: empty");if(n[0]&128)throw new e("invalid signature integer: negative");if(n.length>1&&n[0]===0&&!(n[1]&128))throw new e("invalid signature integer: unnecessary leading zero");return zr(n)}},toSig(n,e){const{Err:t,_int:i,_tlv:r}=Xn;if(e!==void 0&&(Ns(e,"maxScalarBytes"),e<1))throw new t("invalid signature: maxScalarBytes must be positive");const s=Ot(n,void 0,"signature"),{v:a,l:o}=r.decode(48,s);if(o.length)throw new t("invalid signature: left bytes after parsing");const{v:c,l}=r.decode(2,a),{v:f,l:u}=r.decode(2,l);if(u.length)throw new t("invalid signature: left bytes after parsing");if(e!==void 0&&(c.length>e||f.length>e))throw new t("invalid signature: integer too large");return{r:i.decode(c),s:i.decode(f)}},hexFromSig(n){const{_tlv:e,_int:t}=Xn;Ji(n,{r:"bigint",s:"bigint"},{},"sig");const i=e.encode(2,t.encode(n.r)),r=e.encode(2,t.encode(n.s)),s=i+r;return e.encode(48,s)}},Ga=(Object.freeze(Xn._tlv),Object.freeze(Xn._int),Object.freeze(Xn));/*! noble-curves - MIT License (c) 2022 Paul Miller (paulmillr.com) */const Su=(n,e)=>(n+(n>=0?e:-e)/mh)/e;function kv(n,e,t){th("scalar",n,$n,t);const[[i,r],[s,a]]=e,o=Su(a*n,t),c=Su(-r*n,t);let l=n-o*i-c*s,f=-o*r-c*a;const u=l<$n,h=f<$n;u&&(l=-l),h&&(f=-f);const d=Cl(Math.ceil(Rl(t)/2))+Wi;if(l<$n||l>=d||f<$n||f>=d)throw new Error("splitScalar (endomorphism): failed for k");return{k1neg:u,k1:l,k2neg:h,k2:f}}function Qc(n){if(typeof n!="string")throw new TypeError("Signature format must be a string, got type="+typeof n);if(!["compact","recovered","der"].includes(n))throw new RangeError('Signature format must be "compact", "recovered", or "der"');return n}function Wa(n,e){Ji(n);const t={};for(let i of Object.keys(e)){const r=bt(n,i);t[i]=r===void 0?e[i]:r}return An(t.lowS,"lowS"),An(t.prehash,"prehash"),t.format!==void 0&&Qc(t.format),t}const $n=BigInt(0),Wi=BigInt(1),mh=BigInt(2),fo=BigInt(3),zv=BigInt(4);function Hv(n,e={}){const t=Uv("weierstrass",n,e),i=t.Fp,r=t.Fn;let s=t.CURVE;const{h:a,n:o}=s;Ji(e,{},{allowInfinityPoint:"boolean",clearCofactor:"function",isTorsionFree:"function",fromBytes:"function",toBytes:"function",endo:"object",randomBytes:"function"});const c=bt(e,"endo"),l=bt(e,"allowInfinityPoint"),f=bt(e,"clearCofactor"),u=bt(e,"isTorsionFree"),h=bt(e,"fromBytes"),d=bt(e,"toBytes"),_=bt(e,"randomBytes")??wl;let g;if(c){const Q=bt(c,"beta"),U=bt(c,"basises");if(!i.is0(s.a)||typeof Q!="bigint"||!Array.isArray(U))throw new Error('invalid endo: expected "beta": bigint and "basises": array');g={beta:Q,basises:U.map(O=>[...O])}}const m=gh(i,r);function p(){if(!i.isOdd)throw new Error("compression is not supported: Field does not have .isOdd()")}function S(Q,U,O){if(U.is0()){if(!l)throw new RangeError("bad point: ZERO");return Uint8Array.of(0)}const{x:q,y:Y}=U.toAffine(),ae=i.toBytes(q);if(An(O,"isCompressed"),O){p();const le=!i.isOdd(Y);return vi(_h(le),ae)}else return vi(Uint8Array.of(4),ae,i.toBytes(Y))}function E(Q){Ot(Q,void 0,"Point");const{publicKey:U,publicKeyUncompressed:O}=m,q=Q.length,Y=Q[0],ae=Q.subarray(1);if(l&&q===1&&Y===0)return{x:i.ZERO,y:i.ZERO};if(q===U&&(Y===2||Y===3)){const le=i.fromBytes(ae);if(!i.isValid(le))throw new RangeError("bad point: is not on curve, wrong x");const ue=v(le);let ye;try{ye=i.sqrt(ue)}catch(N){const Ke=N instanceof Error?": "+N.message:"";throw new RangeError("bad point: is not on curve, sqrt error"+Ke)}if(i.is0(ye))throw new RangeError("bad point: y=0");p();const Te=i.isOdd(ye);return(Y&1)===1!==Te&&(ye=i.neg(ye)),{x:le,y:ye}}else if(q===O&&Y===4){const le=i.BYTES,ue=i.fromBytes(ae.subarray(0,le)),ye=i.fromBytes(ae.subarray(le,le*2));if(!y(ue,ye))throw new RangeError("bad point: is not on curve");if(i.is0(ye))throw new RangeError("bad point: y=0");return{x:ue,y:ye}}else throw new RangeError(`bad point: got length ${q}, expected compressed=${U} or uncompressed=${O}`)}const b=d===void 0?S:d,P=h===void 0?E:h,R=i.mul(s.b,fo),A=i.is0(s.a)?Q=>i.ZERO:Q=>i.mul(s.a,Q),T=i.eql(s.a,i.neg(i.mul(i.ONE,fo))),x=s.b;function v(Q){const U=i.sqr(Q),O=i.mul(U,Q);return i.add(i.add(O,i.mul(Q,s.a)),s.b)}function y(Q,U){const O=i.sqr(U),q=v(Q);return i.eql(O,q)}if(!y(s.Gx,s.Gy))throw new Error("bad curve params: generator point");const I=i.mul(i.pow(s.a,fo),zv),H=i.mul(i.sqr(s.b),BigInt(27));if(i.is0(i.add(I,H)))throw new Error("bad curve params: a or b");function V(Q,U,O=!1){if(!i.isValid(U)||O&&i.is0(U))throw new RangeError(`bad point coordinate ${Q}`);return typeof U=="object"&&U!==null?i.create(U):U}function D(Q){if(!(Q instanceof pe))throw new Error("Weierstrass Point expected")}function L(Q){if(!g||!g.basises)throw new Error("no endo");return kv(Q,g.basises,r.ORDER)}function ie(Q,U,O,q){if(!r.isValid(q))throw new RangeError("invalid scalar: out of range");if(g){const{k1neg:Y,k1:ae,k2neg:le,k2:ue}=L(q),ye=new pe(i.mul(O.X,g.beta),O.Y,O.Z);Q.push(Y?O.negate():O,le?ye.negate():ye),U.push(ae,ue)}else Q.push(O),U.push(q)}const j=new WeakSet,oe=class oe{constructor(U,O,q){Z(this,"X");Z(this,"Y");Z(this,"Z");this.X=V("x",U),this.Y=V("y",O,!0),this.Z=V("z",q),Object.freeze(this)}static CURVE(){return s}static fromAffine(U){const{x:O,y:q}=U||{};if(!U||!i.isValid(O)||!i.isValid(q))throw new Error("invalid affine point");if(U instanceof oe)throw new Error("projective point not allowed");return i.is0(O)&&i.is0(q)?oe.ZERO:new oe(O,q,i.ONE)}static fromBytes(U){const O=oe.fromAffine(P(Ot(U,void 0,"point")));return O.assertValidity(),O}static fromHex(U){return oe.fromBytes(Zc(U))}get x(){return this.toAffine().x}get y(){return this.toAffine().y}precompute(U=6,O=!0){return An(O,"isLazy"),Re.setWindowSize(this,U),O||this.multiply(fo),this}assertValidity(){const U=this;if(U.is0()){if(l&&i.is0(U.X)&&i.is0(U.Z))return;throw new RangeError("bad point: ZERO")}if(j.has(U))return;const{X:O,Y:q,Z:Y}=U,ae=i.sqr(Y),le=i.mul(i.sqr(q),Y),ue=i.mul(i.sqr(O),O),ye=i.add(i.add(ue,A(i.mul(O,ae))),i.mul(s.b,i.mul(ae,Y)));if(!i.eql(le,ye))throw new RangeError("bad point: equation left != right");if(!U.isTorsionFree())throw new RangeError("bad point: not in prime-order subgroup");j.add(U)}hasEvenY(){const{y:U}=this.toAffine();if(!i.isOdd)throw new Error("Field doesn't support isOdd");return!i.isOdd(U)}equals(U){D(U);const{X:O,Y:q,Z:Y}=this,{X:ae,Y:le,Z:ue}=U,ye=i.eql(i.mul(O,ue),i.mul(ae,Y)),Te=i.eql(i.mul(q,ue),i.mul(le,Y));return ye&&Te}negate(){return new oe(this.X,i.neg(this.Y),this.Z)}double(){const{X:U,Y:O,Z:q}=this;if(T){let N=i.sqr(U),Ke=i.sqr(O),Le=i.sqr(q),De=i.mul(U,O);De=i.addN(De,De);let ce=i.mul(U,q);ce=i.addN(ce,ce);let Ie=i.mul(x,Le);Ie=i.subN(Ie,ce);let _e=i.addN(Ie,Ie);return Ie=i.addN(_e,Ie),_e=i.subN(Ke,Ie),Ie=i.addN(Ke,Ie),Ie=i.mul(_e,Ie),_e=i.mul(_e,De),De=i.addN(Le,Le),Le=i.addN(Le,De),ce=i.mul(x,ce),ce=i.subN(ce,Le),ce=i.subN(ce,N),De=i.addN(ce,ce),ce=i.addN(ce,De),De=i.addN(N,N),N=i.addN(De,N),N=i.subN(N,Le),N=i.mul(N,ce),Ie=i.add(Ie,N),N=i.mul(O,q),N=i.addN(N,N),ce=i.mul(N,ce),_e=i.sub(_e,ce),ce=i.mul(N,Ke),ce=i.add(ce,ce),ce=i.add(ce,ce),new oe(_e,Ie,ce)}let Y=i.ZERO,ae=i.ZERO,le=i.ZERO,ue=i.mul(U,U),ye=i.mul(O,O),Te=i.mul(q,q),Oe=i.mul(U,O);return Oe=i.add(Oe,Oe),le=i.mul(U,q),le=i.add(le,le),Y=A(le),ae=i.mul(R,Te),ae=i.add(Y,ae),Y=i.sub(ye,ae),ae=i.add(ye,ae),ae=i.mul(Y,ae),Y=i.mul(Oe,Y),le=i.mul(R,le),Te=A(Te),Oe=i.sub(ue,Te),Oe=A(Oe),Oe=i.add(Oe,le),le=i.add(ue,ue),ue=i.add(le,ue),ue=i.add(ue,Te),ue=i.mul(ue,Oe),ae=i.add(ae,ue),Te=i.mul(O,q),Te=i.add(Te,Te),ue=i.mul(Te,Oe),Y=i.sub(Y,ue),le=i.mul(Te,ye),le=i.add(le,le),le=i.add(le,le),new oe(Y,ae,le)}add(U){D(U);const{X:O,Y:q,Z:Y}=this,{X:ae,Y:le,Z:ue}=U;if(T){let _e=i.mul(O,ae),C=i.mul(q,le),M=i.mul(Y,ue),z=i.addN(O,q),ee=i.addN(ae,le);z=i.mul(z,ee),ee=i.addN(_e,C),z=i.subN(z,ee),ee=i.addN(q,Y);let J=i.addN(le,ue);ee=i.mul(ee,J),J=i.addN(C,M),ee=i.subN(ee,J),J=i.addN(O,Y);let $=i.addN(ae,ue);J=i.mul(J,$),$=i.addN(_e,M),$=i.subN(J,$);let we=i.mul(x,M);return J=i.subN($,we),we=i.addN(J,J),J=i.addN(J,we),we=i.subN(C,J),J=i.addN(C,J),$=i.mul(x,$),C=i.addN(M,M),M=i.addN(C,M),$=i.subN($,M),$=i.subN($,_e),C=i.addN($,$),$=i.addN(C,$),C=i.addN(_e,_e),_e=i.addN(C,_e),_e=i.subN(_e,M),C=i.mul(ee,$),M=i.mul(_e,$),$=i.mul(J,we),$=i.add($,M),J=i.mul(z,J),J=i.sub(J,C),we=i.mul(ee,we),C=i.mul(z,_e),we=i.add(we,C),new oe(J,$,we)}let ye=i.ZERO,Te=i.ZERO,Oe=i.ZERO,N=i.mul(O,ae),Ke=i.mul(q,le),Le=i.mul(Y,ue),De=i.add(O,q),ce=i.add(ae,le);De=i.mul(De,ce),ce=i.add(N,Ke),De=i.sub(De,ce),ce=i.add(O,Y);let Ie=i.add(ae,ue);return ce=i.mul(ce,Ie),Ie=i.add(N,Le),ce=i.sub(ce,Ie),Ie=i.add(q,Y),ye=i.add(le,ue),Ie=i.mul(Ie,ye),ye=i.add(Ke,Le),Ie=i.sub(Ie,ye),Oe=A(ce),ye=i.mul(R,Le),Oe=i.add(ye,Oe),ye=i.sub(Ke,Oe),Oe=i.add(Ke,Oe),Te=i.mul(ye,Oe),Ke=i.add(N,N),Ke=i.add(Ke,N),Le=A(Le),ce=i.mul(R,ce),Ke=i.add(Ke,Le),Le=i.sub(N,Le),Le=A(Le),ce=i.add(ce,Le),N=i.mul(Ke,ce),Te=i.add(Te,N),N=i.mul(Ie,ce),ye=i.mul(De,ye),ye=i.sub(ye,N),N=i.mul(De,Ke),Oe=i.mul(Ie,Oe),Oe=i.add(Oe,N),new oe(ye,Te,Oe)}subtract(U){return D(U),this.add(U.negate())}is0(){return this.equals(oe.ZERO)}multiply(U){if(!r.isValidNot0(U))throw new RangeError("invalid scalar: out of range");const{p:O,f:q}=Re.mulSecret(this,U,a,xe);return xe([O,q])[0]}multiplyUnsafe(U){const O=this,q=U;if(!r.isValid(q))throw new RangeError("invalid scalar: out of range");if(q===$n||O.is0())return oe.ZERO;if(q===Wi)return O;if(Re.hasWindowSize(this))return Re.mulUnsafe(O,q,xe);const Y=[],ae=[];return ie(Y,ae,O,q),Jc(oe,Y,ae)}mulAddUnsafe(U,O,q){D(O);const Y=[],ae=[];return ie(Y,ae,this,U),ie(Y,ae,O,q),Jc(oe,Y,ae)}toAffine(U){const O=this;let q=U;if(q!=null&&!i.isValid(q))throw new RangeError('"invertedZ" expected valid field element');const{X:Y,Y:ae,Z:le}=O;if(i.eql(le,i.ONE))return{x:Y,y:ae};const ue=O.is0();q==null&&(q=ue?i.ONE:i.inv(le));const ye=i.mul(Y,q),Te=i.mul(ae,q),Oe=i.mul(le,q);if(ue)return{x:i.ZERO,y:i.ZERO};if(!i.eql(Oe,i.ONE))throw new Error("invZ was invalid");return{x:ye,y:Te}}isTorsionFree(){return a===Wi?!0:u?u(oe,this):Re.mulUnsafe(this,o).is0()}clearCofactor(){return a===Wi?this:f?f(oe,this):a<r.ORDER?this.multiplyUnsafe(a):Re.mulUnsafe(this,a,xe)}isSmallOrder(){return a===Wi?this.is0():this.clearCofactor().is0()}toBytes(U=!0){return An(U,"isCompressed"),this.assertValidity(),b(oe,this,U)}toHex(U=!0){return Zd(this.toBytes(U))}toString(){return`<Point ${this.is0()?"ZERO":this.toHex()}>`}};Z(oe,"BASE",new oe(s.Gx,s.Gy,i.ONE)),Z(oe,"ZERO",new oe(i.ZERO,i.ONE,i.ZERO)),Z(oe,"Fp",i),Z(oe,"Fn",r);let pe=oe;const xe=Q=>wv(pe,Q),Re=new Dv(pe,_);return Re.bits>=6&&pe.BASE.precompute(6),Object.freeze(pe.prototype),Object.freeze(pe),pe}function _h(n){return Uint8Array.of(n?2:3)}function gh(n,e){return{secretKey:e.BYTES,publicKey:1+n.BYTES,publicKeyUncompressed:1+2*n.BYTES,publicKeyHasPrefix:!0,signature:2*e.BYTES}}function Vv(n,e={}){Fs(n),Ji(e,{},{randomBytes:"function"});const{Fn:t}=n,i=bt(e,"randomBytes")??wl,r=Object.assign(gh(n.Fp,t),{seed:Math.max(Dl(t.ORDER),16)});function s(d){try{const _=t.fromBytes(d);return t.isValidNot0(_)}catch{return!1}}function a(d,_){const{publicKey:g,publicKeyUncompressed:m}=r;_!==void 0&&An(_,"isCompressed");try{const p=d.length;return _===!0&&p!==g||_===!1&&p!==m?!1:!n.fromBytes(d).is0()}catch{return!1}}function o(d){return d=d===void 0?i(r.seed):d,uh(Ot(d,r.seed,"seed"),t.ORDER)}function c(d,_=!0){return n.BASE.multiply(t.fromBytes(d)).toBytes(_)}function l(d){const{secretKey:_,publicKey:g,publicKeyUncompressed:m}=r,p=t._lengths;if(!ea(d))return;const S=Ot(d,void 0,"key").length,E=S===g||S===m,b=S===_||!!(p!=null&&p.includes(S));if(!(E&&b))return E}function f(d,_,g=!0){if(l(d)===!0)throw new Error("first arg must be private key");if(l(_)===!1)throw new Error("second arg must be public key");const m=t.fromBytes(d),p=n.fromBytes(_);if(p.is0())throw new Error("invalid public key: point at infinity");return p.multiply(m).toBytes(g)}const u={isValidSecretKey:s,isValidPublicKey:a,randomSecretKey:o},h=Nv(o,c);return Object.freeze(u),Object.freeze(r),Object.freeze({getPublicKey:c,getSharedSecret:f,keygen:h,Point:n,utils:u,lengths:r})}function Gv(n,e,t={}){Fs(n);const i=e;zd(i),Ji(t,{},{hmac:"function",lowS:"boolean",randomBytes:"function",bits2int:"function",bits2int_modN:"function"});const r=Object.create(null);for(const oe of["hmac","lowS","randomBytes","bits2int","bits2int_modN"]){const Q=bt(t,oe);Q!==void 0&&(r[oe]=Q)}const s=r.randomBytes===void 0?wl:r.randomBytes,a=r.hmac===void 0?(oe,Q)=>Fv(i,oe,Q):r.hmac,{Fp:o,Fn:c}=n,{ORDER:l,BITS:f}=c,u=Dl(l),h=dh(s,u),{keygen:d,getPublicKey:_,getSharedSecret:g,utils:m,lengths:p}=Vv(n,r),S={prehash:!0,lowS:typeof r.lowS=="boolean"?r.lowS:!0,format:"compact",extraEntropy:!1},E=l*mh+Wi<o.ORDER;function b(oe){const Q=l>>Wi;return oe>Q}function P(oe,Q){if(!c.isValidNot0(Q))throw new Error(`invalid signature ${oe}: out of range 1..Point.Fn.ORDER`);return Q}function R(){if(!o.isOdd)throw new Error("Field doesn't support isOdd")}function A(oe,Q,U){return R(),(oe===U?0:2)|Number(o.isOdd(Q))}function T(){if(E)throw new Error('"recovered" sig type is not supported for cofactor >2 curves')}function x(oe,Q){Qc(Q);const U=p.signature,O=Q==="compact"?U:Q==="recovered"?U+1:void 0;return Ot(oe,O)}class v{constructor(Q,U,O){Z(this,"r");Z(this,"s");Z(this,"recovery");if(this.r=P("r",Q),this.s=P("s",U),O!=null){if(T(),![0,1,2,3].includes(O))throw new Error("invalid recovery id");this.recovery=O}Object.freeze(this)}static fromBytes(Q,U=S.format){x(Q,U);let O;if(U==="der"){if(Q.length>2*c.BYTES+16)throw new Ga.Err("invalid signature: DER signature too long");const{r:le,s:ue}=Ga.toSig(Ot(Q),c.BYTES+1);return new v(le,ue)}U==="recovered"&&(O=Q[0],U="compact",Q=Q.subarray(1));const q=p.signature/2,Y=Q.subarray(0,q),ae=Q.subarray(q,q*2);return new v(c.fromBytes(Y),c.fromBytes(ae),O)}static fromHex(Q,U){return this.fromBytes(Zc(Q),U)}assertRecovery(){const{recovery:Q}=this;if(Q==null)throw new Error("invalid recovery id: must be present");return Q}addRecoveryBit(Q){return new v(this.r,this.s,Q)}recoverPublicKey(Q){const{r:U,s:O}=this,q=this.assertRecovery(),Y=q===2||q===3?U+l:U;if(!o.isValid(Y))throw new Error("invalid recovery id: sig.r+curve.n != R.x");const ae=o.toBytes(Y),le=n.fromBytes(vi(_h((q&1)===0),ae)),ue=c.inv(Y),ye=I(Ot(Q,void 0,"msgHash")),Te=c.create(-ye*ue),Oe=c.create(O*ue),N=n.BASE.mulAddUnsafe(Te,le,Oe);if(N.is0())throw new Error("invalid recovery: point at infinify");return N.assertValidity(),N}hasHighS(){return b(this.s)}toBytes(Q=S.format){if(Qc(Q),Q==="der")return Zc(Ga.hexFromSig(this));const{r:U,s:O}=this,q=c.toBytes(U),Y=c.toBytes(O);return Q==="recovered"?(T(),vi(Uint8Array.of(this.assertRecovery()),q,Y)):vi(q,Y)}toHex(Q){return Zd(this.toBytes(Q))}}Object.freeze(v.prototype),Object.freeze(v);const y=r.bits2int===void 0?function(Q){if(Q.length>8192)throw new Error("input is too large");const U=zr(Q),O=Q.length*8-f;return O>0?U>>BigInt(O):U}:r.bits2int,I=r.bits2int_modN===void 0?function(Q){return c.create(y(Q))}:r.bits2int_modN,H=Cl(f);function V(oe){return th("num < 2^"+f,oe,$n,H),c.toBytes(oe)}function D(oe,Q){return Ot(oe,void 0,"message"),Q?Ot(i(oe),void 0,"prehashed message"):oe}function L(oe,Q,U){const{lowS:O,prehash:q,extraEntropy:Y,format:ae}=Wa(U,S);oe=D(oe,q);const le=I(oe),ue=c.fromBytes(Q);if(!c.isValidNot0(ue))throw new Error("invalid private key");const ye=[V(ue),V(le)];if(Y!==!1){const Ke=Y===!0?s(p.secretKey):Y;ye.push(Ot(Ke,void 0,"extraEntropy"))}const Te=vi(...ye),Oe=le;function N(Ke){const Le=y(Ke);if(!c.isValidNot0(Le))return;const De=n.BASE.multiply(Le).toAffine(),ce=c.create(De.x);if(ce===$n)return;let Ie;if(h!==void 0){const M=zr(uh(h(u),l)),z=c.inv(c.mul(M,Le)),ee=c.mul(M,Oe),J=c.mul(M,ue);Ie=c.create(z*c.create(ee+J*ce))}else{const M=gv(Le,l);Ie=c.create(M*c.create(Oe+ce*ue))}if(Ie===$n)return;let _e=A(De.x,De.y,ce),C=Ie;return O&&b(Ie)&&(C=c.neg(Ie),_e^=1),new v(ce,C,E?void 0:_e)}return{seed:Te,k2sig:N,format:ae}}function ie(oe,Q,U={}){const{seed:O,k2sig:q,format:Y}=L(oe,Q,U);return dv(i.outputLen,c.BYTES,a)(O,q).toBytes(Y)}let j;function pe(){if(j!==void 0)return j;const oe=[],Q=[[n.BASE,!0],[n.BASE,!1],[n.ZERO,!0]];for(const[U,O]of Q)try{const q=U.toBytes(O).length;oe.includes(q)||oe.push(q)}catch{}return j=oe}function xe(oe,Q,U,O={}){const{lowS:q,prehash:Y,format:ae}=Wa(O,S);U=Ot(U,void 0,"publicKey");const le=pe();if(!le.includes(U.length))throw new RangeError(`"publicKey" expected Uint8Array of length ${le.join(" or ")}, got length=${U.length}`);if(Q=D(Q,Y),!ea(oe)){const ue=oe instanceof v?", use sig.toBytes()":"";throw new TypeError("verify expects Uint8Array signature"+ue)}x(oe,ae);try{const ue=v.fromBytes(oe,ae),ye=n.fromBytes(U);if(ye.is0()||q&&ue.hasHighS())return!1;const{r:Te,s:Oe}=ue,N=I(Q),Ke=c.inv(Oe),Le=c.create(N*Ke),De=c.create(Te*Ke),ce=n.BASE.mulAddUnsafe(Le,ye,De);if(ce.is0())return!1;const Ie=ce.toAffine();return!(c.create(Ie.x)!==Te||ae==="recovered"&&ue.recovery!==A(Ie.x,Ie.y,Te))}catch{return!1}}function Re(oe,Q,U={}){const{prehash:O}=Wa(U,S);return Q=D(Q,O),v.fromBytes(oe,"recovered").recoverPublicKey(Q).toBytes()}return Object.freeze({keygen:d,getPublicKey:_,getSharedSecret:g,utils:m,lengths:p,Point:n,sign:ie,verify:xe,recoverPublicKey:Re,Signature:v,hash:i})}/*! noble-curves - MIT License (c) 2022 Paul Miller (paulmillr.com) */const Nl={p:BigInt("0xfffffffffffffffffffffffffffffffffffffffffffffffffffffffefffffc2f"),n:BigInt("0xfffffffffffffffffffffffffffffffebaaedce6af48a03bbfd25e8cd0364141"),h:BigInt(1),a:BigInt(0),b:BigInt(7),Gx:BigInt("0x79be667ef9dcbbac55a06295ce870b07029bfcdb2dce28d959f2815b16f81798"),Gy:BigInt("0x483ada7726a3c4655da4fbfc0e1108a8fd17b448a68554199c47d08ffb10d4b8")},Wv={beta:BigInt("0x7ae96a2b657c07106e64479eac3434e99cf0497512f58995c1396c28719501ee"),basises:[[BigInt("0x3086d221a7d46bcde86c90e49284eb15"),-BigInt("0xe4437ed6010e88286f547fa90abfe4c3")],[BigInt("0x114ca50f7a8e2f3f657c1108d9d44cfd8"),BigInt("0x3086d221a7d46bcde86c90e49284eb15")]]},yu=BigInt(2);function Xv(n){const e=Nl.p,t=BigInt(3),i=BigInt(6),r=BigInt(11),s=BigInt(22),a=BigInt(23),o=BigInt(44),c=BigInt(88),l=n*n*n%e,f=l*l*n%e,u=ln(f,t,e)*f%e,h=ln(u,t,e)*f%e,d=ln(h,yu,e)*l%e,_=ln(d,r,e)*d%e,g=ln(_,s,e)*_%e,m=ln(g,o,e)*g%e,p=ln(m,c,e)*m%e,S=ln(p,o,e)*g%e,E=ln(S,t,e)*f%e,b=ln(E,a,e)*_%e,P=ln(b,i,e)*l%e,R=ln(P,yu,e);if(!el.eql(el.sqr(R),n))throw new Error("Cannot find square root");return R}const el=ta(Nl.p,{sqrt:Xv}),$v=Hv(Nl,{Fp:el,endo:Wv}),Fl=Gv($v,Yd),uo=(()=>{const n=new Int32Array(48);for(let e=0,t=1;e<24;e++)for(let i=0;i<7;i++)t=(t<<1^(t>>7)*113)&255,t&2&&(i===0?n[e]^=1:n[e+24]^=1<<(1<<i-1)-1);return n})(),se=(n,e)=>n<<e|n>>>32-e;function Ol(n,e,t=24){let i,r,s,a,o,c,l,f,u,h,d,_,g,m,p,S,E,b,P,R,A,T,x,v,y,I;r=n[0]^n[10]^n[20]^n[30]^n[40],s=n[1]^n[11]^n[21]^n[31]^n[41],a=n[2]^n[12]^n[22]^n[32]^n[42],o=n[3]^n[13]^n[23]^n[33]^n[43],c=n[4]^n[14]^n[24]^n[34]^n[44],l=n[5]^n[15]^n[25]^n[35]^n[45],f=n[6]^n[16]^n[26]^n[36]^n[46],u=n[7]^n[17]^n[27]^n[37]^n[47],h=n[8]^n[18]^n[28]^n[38]^n[48],d=n[9]^n[19]^n[29]^n[39]^n[49];const H=24-t;for(let V=H&-2;V<24;V++){if(V<H)e.set(n);else{const D=n,L=e;_=se(o,1)^h,g=a^d,m=se(l,1)^r,p=c^s,S=se(u,1)^a,E=f^o,b=se(d,1)^c,P=h^l,R=se(s,1)^f,A=r^u,T=D[0]^_,x=se(D[12]^m,22),v=se(D[25]^E,22),y=se(D[37]^P,11),I=se(D[48]^R,7),i=T^x&v^uo[V],L[0]=i,r=i,i=x^~v&y,L[2]=i,a=i,i=~v^(y|I),L[4]=i,c=i,i=y^I&T,L[6]=i,f=i,i=I^(T|x),L[8]=i,h=i,T=se(D[6]^b,14),x=se(D[18]^R,10),v=se(D[21]^g,2),y=se(D[33]^p,23),I=se(D[45]^E,31),i=T^x&v,L[10]=i,r^=i,i=x^(v|y),L[12]=i,a^=i,i=v^(~y|I),L[14]=i,c^=i,i=y^I&T,L[16]=i,f^=i,i=I^(T|x),L[18]=i,h^=i,T=se(D[3]^p,1),x=se(D[14]^S,3),v=se(D[27]^P,13),y=se(D[38]^R,4),I=se(D[40]^_,9),i=T^x&v,L[20]=i,r^=i,i=x^(v|y),L[22]=i,a^=i,i=v^y&I,L[24]=i,c^=i,i=y^(I|~T),L[26]=i,f^=i,i=I^(T|x),L[28]=i,h^=i,T=se(D[9]^A,14),x=se(D[10]^_,18),v=se(D[22]^m,5),y=se(D[35]^E,8),I=se(D[46]^b,28),i=T^(x|v),L[30]=i,r^=i,i=x^v&~y,L[32]=i,a^=i,i=v^y&I,L[34]=i,c^=i,i=y^(I|T),L[36]=i,f^=i,i=I^T&x,L[38]=i,h^=i,T=se(D[4]^S,31),x=se(D[17]^P,28),v=se(D[29]^A,20),y=se(D[31]^g,21),I=se(D[42]^m,1),i=T^x&v,L[40]=i,r^=i,i=x^(v|~y),L[42]=i,a^=i,i=v^(y|I),L[44]=i,c^=i,i=y^I&T,L[46]=i,f^=i,i=I^(T|x),L[48]=i,h^=i,T=D[1]^g,x=se(D[13]^p,22),v=se(D[24]^S,21),y=se(D[36]^b,10),I=se(D[49]^A,7),i=T^x&v^uo[V+24],L[1]=i,s=i,i=x^~v&y,L[3]=i,o=i,i=~v^(y|I),L[5]=i,l=i,i=y^I&T,L[7]=i,u=i,i=I^(T|x),L[9]=i,d=i,T=se(D[7]^P,14),x=se(D[19]^A,10),v=se(D[20]^_,1),y=se(D[32]^m,22),I=se(D[44]^S,30),i=T^x&v,L[11]=i,s^=i,i=x^(v|y),L[13]=i,o^=i,i=v^(~y|I),L[15]=i,l^=i,i=y^I&T,L[17]=i,u^=i,i=I^(T|x),L[19]=i,d^=i,T=D[2]^m,x=se(D[15]^E,3),v=se(D[26]^b,12),y=se(D[39]^A,4),I=se(D[41]^g,9),i=T^x&v,L[21]=i,s^=i,i=x^(v|y),L[23]=i,o^=i,i=v^y&I,L[25]=i,l^=i,i=y^(I|~T),L[27]=i,u^=i,i=I^(T|x),L[29]=i,d^=i,T=se(D[8]^R,13),x=se(D[11]^g,18),v=se(D[23]^p,5),y=se(D[34]^S,7),I=se(D[47]^P,28),i=T^(x|v),L[31]=i,s^=i,i=x^v&~y,L[33]=i,o^=i,i=v^y&I,L[35]=i,l^=i,i=y^(I|T),L[37]=i,u^=i,i=I^T&x,L[39]=i,d^=i,T=se(D[5]^E,31),x=se(D[16]^b,27),v=se(D[28]^R,19),y=se(D[30]^_,20),I=se(D[43]^p,1),i=T^x&v,L[41]=i,s^=i,i=x^(v|~y),L[43]=i,o^=i,i=v^(y|I),L[45]=i,l^=i,i=y^I&T,L[47]=i,u^=i,i=I^(T|x),L[49]=i,d^=i}V++;{const D=e,L=n;_=se(o,1)^h,g=a^d,m=se(l,1)^r,p=c^s,S=se(u,1)^a,E=f^o,b=se(d,1)^c,P=h^l,R=se(s,1)^f,A=r^u,T=D[0]^_,x=se(D[12]^m,22),v=se(D[25]^E,22),y=se(D[37]^P,11),I=se(D[48]^R,7),i=T^x&v^uo[V],L[0]=i,r=i,i=x^~v&y,L[2]=i,a=i,i=~v^(y|I),L[4]=i,c=i,i=y^I&T,L[6]=i,f=i,i=I^(T|x),L[8]=i,h=i,T=se(D[6]^b,14),x=se(D[18]^R,10),v=se(D[21]^g,2),y=se(D[33]^p,23),I=se(D[45]^E,31),i=T^x&v,L[10]=i,r^=i,i=x^(v|y),L[12]=i,a^=i,i=v^(~y|I),L[14]=i,c^=i,i=y^I&T,L[16]=i,f^=i,i=I^(T|x),L[18]=i,h^=i,T=se(D[3]^p,1),x=se(D[14]^S,3),v=se(D[27]^P,13),y=se(D[38]^R,4),I=se(D[40]^_,9),i=T^x&v,L[20]=i,r^=i,i=x^(v|y),L[22]=i,a^=i,i=v^y&I,L[24]=i,c^=i,i=y^(I|~T),L[26]=i,f^=i,i=I^(T|x),L[28]=i,h^=i,T=se(D[9]^A,14),x=se(D[10]^_,18),v=se(D[22]^m,5),y=se(D[35]^E,8),I=se(D[46]^b,28),i=T^(x|v),L[30]=i,r^=i,i=x^v&~y,L[32]=i,a^=i,i=v^y&I,L[34]=i,c^=i,i=y^(I|T),L[36]=i,f^=i,i=I^T&x,L[38]=i,h^=i,T=se(D[4]^S,31),x=se(D[17]^P,28),v=se(D[29]^A,20),y=se(D[31]^g,21),I=se(D[42]^m,1),i=T^x&v,L[40]=i,r^=i,i=x^(v|~y),L[42]=i,a^=i,i=v^(y|I),L[44]=i,c^=i,i=y^I&T,L[46]=i,f^=i,i=I^(T|x),L[48]=i,h^=i,T=D[1]^g,x=se(D[13]^p,22),v=se(D[24]^S,21),y=se(D[36]^b,10),I=se(D[49]^A,7),i=T^x&v^uo[V+24],L[1]=i,s=i,i=x^~v&y,L[3]=i,o=i,i=~v^(y|I),L[5]=i,l=i,i=y^I&T,L[7]=i,u=i,i=I^(T|x),L[9]=i,d=i,T=se(D[7]^P,14),x=se(D[19]^A,10),v=se(D[20]^_,1),y=se(D[32]^m,22),I=se(D[44]^S,30),i=T^x&v,L[11]=i,s^=i,i=x^(v|y),L[13]=i,o^=i,i=v^(~y|I),L[15]=i,l^=i,i=y^I&T,L[17]=i,u^=i,i=I^(T|x),L[19]=i,d^=i,T=D[2]^m,x=se(D[15]^E,3),v=se(D[26]^b,12),y=se(D[39]^A,4),I=se(D[41]^g,9),i=T^x&v,L[21]=i,s^=i,i=x^(v|y),L[23]=i,o^=i,i=v^y&I,L[25]=i,l^=i,i=y^(I|~T),L[27]=i,u^=i,i=I^(T|x),L[29]=i,d^=i,T=se(D[8]^R,13),x=se(D[11]^g,18),v=se(D[23]^p,5),y=se(D[34]^S,7),I=se(D[47]^P,28),i=T^(x|v),L[31]=i,s^=i,i=x^v&~y,L[33]=i,o^=i,i=v^y&I,L[35]=i,l^=i,i=y^(I|T),L[37]=i,u^=i,i=I^T&x,L[39]=i,d^=i,T=se(D[5]^E,31),x=se(D[16]^b,27),v=se(D[28]^R,19),y=se(D[30]^_,20),I=se(D[43]^p,1),i=T^x&v,L[41]=i,s^=i,i=x^(v|~y),L[43]=i,o^=i,i=v^(y|I),L[45]=i,l^=i,i=y^I&T,L[47]=i,u^=i,i=I^(T|x),L[49]=i,d^=i}}}function ko(n){let e=(n^n>>>1)&572662306;return n^=e^e<<1,e=(n^n>>>2)&202116108,n^=e^e<<2,e=(n^n>>>4)&15728880,n^=e^e<<4,e=(n^n>>>8)&65280,n^e^e<<8}function Eu(n){let e=(n^n>>>8)&65280;return n^=e^e<<8,e=(n^n>>>4)&15728880,n^=e^e<<4,e=(n^n>>>2)&202116108,n^=e^e<<2,e=(n^n>>>1)&572662306,n^e^e<<1}function Bl(n,e){for(let t=0;t<e;t+=2){const i=ko(n[t]),r=ko(n[t+1]);n[t]=i&65535|r<<16,n[t+1]=i>>>16|r&4294901760}}function kl(n,e){for(let t=0;t<e;t+=2){const i=n[t],r=n[t+1];n[t]=Eu(i&65535|r<<16),n[t+1]=Eu(i>>>16|r&4294901760)}}function Hr(n){n[2]=~n[2],n[3]=~n[3],n[14]=~n[14],n[15]=~n[15],n[16]=~n[16],n[17]=~n[17],n[28]=~n[28],n[29]=~n[29],n[34]=~n[34],n[35]=~n[35],n[44]=~n[44],n[45]=~n[45]}const na=new Int32Array(50);function zl(){for(let n=0;n<50;n++)na[n]=0}function qv(n,e){Bl(n,50),Hr(n),Ol(n,na,e),Hr(n),kl(n,50),zl()}function Yv(n,e,t,i,r,s){Bl(n,50),Hr(n);for(let a=0;a<i;a++,t+=r){for(let o=0;o<r;o+=2){const c=ko(e[t+o]),l=ko(e[t+o+1]);n[o]^=c&65535|l<<16,n[o+1]^=c>>>16|l&4294901760}Ol(n,na,s)}Hr(n),kl(n,50),zl()}function jv(n,e,t,i,r,s,a,o){for(let u=0;u<e;u++)s[u]=n[u];s[e]^=t;const c=(e>>>3)+1<<1,l=e>=i-8;l&&(s[i-1]^=128),Oo(a),Bl(o,c),l||(o[(i>>>2)-1]=-2147483648),Hr(o),Ol(o,na,24),Hr(o),kl(o,r+7>>>3<<1),Oo(a),zl();const f=new Uint8Array(r);for(let u=0;u<r;u++)f[u]=s[u];return f}class Hl{constructor(e,t,i){Z(this,"state");Z(this,"pos",0);Z(this,"posOut",0);Z(this,"finished",!1);Z(this,"state32");Z(this,"stateI32");Z(this,"destroyed",!1);Z(this,"blockLen");Z(this,"suffix");Z(this,"outputLen");Z(this,"canXOF",!1);this.blockLen=e,this.suffix=t,this.outputLen=i;const r=new ArrayBuffer(200);this.state=new Uint8Array(r),this.state32=new Uint32Array(r),this.stateI32=new Int32Array(r)}clone(){return this._cloneInto()}keccak(){const{state32:e}=this;Oo(e),qv(this.stateI32,24),Oo(e),this.posOut=0,this.pos=0}update(e){yi(this),Ci(e);const{blockLen:t,state:i,stateI32:r}=this,s=e.length,a=t>>>2,o=e.byteOffset%4===0&&s>=t?X2(e):void 0;for(let c=0;c<s;){if(o!==void 0&&this.pos===0&&c%4===0&&s-c>=t){const f=Math.floor((s-c)/t);if(Hd&&f>=2){Yv(r,o,c/4,f,a,24),c+=f*t,this.posOut=0;continue}for(let u=0,h=c/4;u<a;u++)r[u]^=o[h+u];c+=t,this.keccak();continue}const l=Math.min(t-this.pos,s-c);for(let f=0;f<l;f++)i[this.pos++]^=e[c++];this.pos===t&&this.keccak()}return this}digestInto(e){yi(this),El(e,this),this.finished=!0;const{state:t,suffix:i,pos:r,blockLen:s,outputLen:a}=this;t[r]^=i,t[s-1]^=128,this.keccak();for(let o=0;o<a;o++)e[o]=t[o];this.destroy()}digest(){yi(this);const e=new Uint8Array(this.outputLen);return this.digestInto(e),e}destroy(){this.destroyed=!0,this.state.fill(0)}_cloneInto(e){const{blockLen:t,suffix:i,outputLen:r}=this;return e||(e=new Hl(t,i,r)),e.blockLen=t,e.state32.set(this.state32),e.pos=this.pos,e.posOut=this.posOut,e.finished=this.finished,e.suffix=i,e.outputLen=r,e.destroyed=this.destroyed,e}}const Zv=(n,e,t,i)=>{const r=Wd(()=>new Hl(e,n,t),i),s=new ArrayBuffer(200),a=new Uint8Array(s),o=new Uint32Array(s),c=new Int32Array(s);let l=!1;const f=(u,h)=>{const d=!l,_=d?s:new ArrayBuffer(200),g=d?a:new Uint8Array(_),m=d?o:new Uint32Array(_),p=d?c:new Int32Array(_);d&&(l=!0);try{return jv(u,h,n,e,t,g,m,p)}finally{for(let S=0;S<50;S++)p[S]=0;d&&(l=!1)}};return Gd(r,e-1,f)},vh=Zv(1,136,32),tl=53;function Kv(n){return{buf:new Uint8Array(n+7>>>3),pos:0}}function xt(n,e){e&&(n.buf[n.pos>>>3]|=1<<(n.pos&7)),n.pos++}function Nt(n,e,t){if(t!==0){if(typeof e=="number"){if(t<=32){if((n.pos&7)===0&&(t&7)===0){let s=e>>>0,a=n.pos>>>3;for(let o=0;o<t;o+=8)n.buf[a++]=s&255,s>>>=8;n.pos+=t;return}let r=e>>>0;for(let s=0;s<t;s++)xt(n,r&1),r>>>=1;return}wu(n,BigInt(e),t);return}wu(n,e,t)}}function wu(n,e,t){if(t===0)return;if((n.pos&7)===0&&(t&7)===0){let s=e,a=n.pos>>>3;for(let o=0;o<t;o+=8)n.buf[a++]=Number(s&0xffn),s>>=8n;n.pos+=t;return}let r=e;for(let s=0;s<t;s++)xt(n,(r&1n)===0n?0:1),r>>=1n}function Jv(n,e){if(typeof e!="string")throw new TypeError("String value must be a string");for(let t=0;t<e.length;t++){let i=e.charCodeAt(t);if(i<128){xt(n,1),Nt(n,i,8);continue}if(i<2048){xt(n,1),Nt(n,192|i>>>6,8),xt(n,1),Nt(n,128|i&63,8);continue}if(i>=55296&&i<=56319){const r=t+1<e.length?e.charCodeAt(t+1):0;if(r>=56320&&r<=57343){t++;const s=(i-55296<<10)+(r-56320)+65536;xt(n,1),Nt(n,240|s>>>18,8),xt(n,1),Nt(n,128|s>>>12&63,8),xt(n,1),Nt(n,128|s>>>6&63,8),xt(n,1),Nt(n,128|s&63,8);continue}i=65533}else i>=56320&&i<=57343&&(i=65533);xt(n,1),Nt(n,224|i>>>12,8),xt(n,1),Nt(n,128|i>>>6&63,8),xt(n,1),Nt(n,128|i&63,8)}xt(n,0)}const Qv=new TextDecoder;function ex(n){return{buf:n,pos:0,len:n.length*8}}function xh(n,e){if(n.pos+e>n.len)throw new RangeError("decode read past end of buffer")}function $i(n){xh(n,1);const e=n.buf[n.pos>>>3]>>>(n.pos&7)&1;return n.pos++,e}function us(n,e){if(e===0)return 0;if(xh(n,e),e<=32){if((n.pos&7)===0&&(e&7)===0){let r=0,s=0,a=n.pos>>>3;for(let o=0;o<e;o+=8)r|=n.buf[a++]<<s,s+=8;return n.pos+=e,r>>>0}let i=0;for(let r=0;r<e;r++)$i(n)&&(i|=1<<r);return i>>>0}if(e<=tl){let t=0,i=1;for(let r=0;r<e;r++)$i(n)&&(t+=i),i*=2;return t}return tx(n,e)}function tx(n,e){if(e===0)return 0n;if((n.pos&7)===0&&(e&7)===0){let s=0n,a=0n,o=n.pos>>>3;for(let c=0;c<e;c+=8)s|=BigInt(n.buf[o++])<<a,a+=8n;return n.pos+=e,s}let i=0n,r=1n;for(let s=0;s<e;s++)$i(n)&&(i+=r),r<<=1n;return i}function nx(n){let e=new Uint8Array(16),t=0;for(;$i(n);){const i=us(n,8);if(t===e.length){const r=new Uint8Array(e.length*2);r.set(e),e=r}e[t++]=i}return Qv.decode(e.subarray(0,t))}function ix(n){if(typeof n!="string")throw new TypeError("String value must be a string");let e=0;for(let t=0;t<n.length;t++){const i=n.charCodeAt(t);if(i<128)e+=1;else if(i<2048)e+=2;else if(i>=55296&&i<=56319){const r=t+1<n.length?n.charCodeAt(t+1):0;r>=56320&&r<=57343?(t++,e+=4):e+=3}else i>=56320&&i<=57343,e+=3}return e}function vs(n,e){if(!Number.isInteger(n))throw new TypeError(`${e} must be an integer`)}function zo(n,e){if(!Array.isArray(n))throw new TypeError(`${e} value must be an Array`);return n}function bh(n,e){if(n&&typeof n=="object")return n[e];throw new TypeError("Struct value must be an object")}function Mh(n,e){if(!Array.isArray(n))throw new TypeError("List value must be an Array");for(let t=0;t<n.length;t++)e(n[t])}function Sh(n,e){if(n!=null){if(n instanceof Map){for(const[t,i]of n)e(t,i);return}if(typeof n=="object"){for(const t of Object.keys(n))e(t,n[t]);return}throw new TypeError("Map value must be a Map or object")}}const Tu=new WeakMap,Au=new WeakMap;function Vl(n){const e=Tu.get(n);if(e)return e;const t=Object.keys(n.variants).sort();if(t.length===0)throw new RangeError("Union must have at least one variant");const i=new Map;for(let a=0;a<t.length;a++)i.set(t[a],a);const r=t.length<=1?0:Math.ceil(Math.log2(t.length)),s={keys:t,index_by_tag:i,tag_bits:r};return Tu.set(n,s),s}function yh(n){if(!n||typeof n!="object")throw new TypeError("Union value must be an object with a $ tag");const e=n.$;if(typeof e!="string")throw new TypeError("Union value must have a string $ tag");return e}function Eh(n,e){return e.$!=="Struct"&&n&&typeof n=="object"&&Object.prototype.hasOwnProperty.call(n,"value")?n.value:n}function Gl(n){const e=Au.get(n);if(e)return e;const t=Object.keys(n);return Au.set(n,t),t}function Un(n){if(vs(n,"size"),n<0)throw new RangeError("size must be >= 0")}function di(n,e){switch(n.$){case"UInt":case"Int":return Un(n.size),n.size;case"Nat":{if(typeof e=="bigint"){if(e<0n)throw new RangeError("Nat must be >= 0");if(e>BigInt(Number.MAX_SAFE_INTEGER))throw new RangeError("Nat too large to size");return Number(e)+1}if(vs(e,"Nat"),e<0)throw new RangeError("Nat must be >= 0");return e+1}case"Tuple":{const t=n.fields,i=zo(e,"Tuple");let r=0;for(let s=0;s<t.length;s++)r+=di(t[s],i[s]);return r}case"Vector":{Un(n.size);const t=zo(e,"Vector");if(t.length!==n.size)throw new RangeError(`vector size mismatch: expected ${n.size}, got ${t.length}`);let i=0;for(let r=0;r<n.size;r++)i+=di(n.type,t[r]);return i}case"Struct":{let t=0;const i=Gl(n.fields);for(let r=0;r<i.length;r++){const s=i[r];t+=di(n.fields[s],bh(e,s))}return t}case"List":{let t=1;return Mh(e,i=>{t+=1,t+=di(n.type,i)}),t}case"Map":{let t=1;return Sh(e,(i,r)=>{t+=1,t+=di(n.key,i),t+=di(n.value,r)}),t}case"Union":{const t=Vl(n),i=yh(e),r=n.variants[i];if(!r)throw new RangeError(`Unknown union variant: ${i}`);const s=Eh(e,r);return t.tag_bits+di(r,s)}case"String":return 1+ix(e)*9;case"Hex":return Un(n.size),n.size*8}}function hi(n,e,t){switch(e.$){case"UInt":{if(Un(e.size),e.size===0){if(t===0||t===0n)return;throw new RangeError("UInt out of range")}if(typeof t=="bigint"){if(t<0n)throw new RangeError("UInt must be >= 0");const i=1n<<BigInt(e.size);if(t>=i)throw new RangeError("UInt out of range");Nt(n,t,e.size);return}if(vs(t,"UInt"),t<0)throw new RangeError("UInt must be >= 0");if(e.size>tl)throw new RangeError("UInt too large for number; use bigint");if(t>=2**e.size)throw new RangeError("UInt out of range");Nt(n,t,e.size);return}case"Int":{if(Un(e.size),e.size===0){if(t===0||t===0n)return;throw new RangeError("Int out of range")}if(typeof t=="bigint"){const a=BigInt(e.size),o=-(1n<<a-1n),c=(1n<<a-1n)-1n;if(t<o||t>c)throw new RangeError("Int out of range");let l=t;t<0n&&(l=(1n<<a)+t),Nt(n,l,e.size);return}if(vs(t,"Int"),e.size>tl)throw new RangeError("Int too large for number; use bigint");const i=-(2**(e.size-1)),r=2**(e.size-1)-1;if(t<i||t>r)throw new RangeError("Int out of range");let s=t;t<0&&(s=2**e.size+t),Nt(n,s,e.size);return}case"Nat":{if(typeof t=="bigint"){if(t<0n)throw new RangeError("Nat must be >= 0");let i=t;for(;i>0n;)xt(n,1),i-=1n;xt(n,0);return}if(vs(t,"Nat"),t<0)throw new RangeError("Nat must be >= 0");for(let i=0;i<t;i++)xt(n,1);xt(n,0);return}case"Tuple":{const i=e.fields,r=zo(t,"Tuple");for(let s=0;s<i.length;s++)hi(n,i[s],r[s]);return}case"Vector":{Un(e.size);const i=zo(t,"Vector");if(i.length!==e.size)throw new RangeError(`vector size mismatch: expected ${e.size}, got ${i.length}`);for(let r=0;r<e.size;r++)hi(n,e.type,i[r]);return}case"Struct":{const i=Gl(e.fields);for(let r=0;r<i.length;r++){const s=i[r];hi(n,e.fields[s],bh(t,s))}return}case"List":{Mh(t,i=>{xt(n,1),hi(n,e.type,i)}),xt(n,0);return}case"Map":{Sh(t,(i,r)=>{xt(n,1),hi(n,e.key,i),hi(n,e.value,r)}),xt(n,0);return}case"Union":{const i=Vl(e),r=yh(t),s=i.index_by_tag.get(r);if(s===void 0)throw new RangeError(`Unknown union variant: ${r}`);i.tag_bits>0&&Nt(n,s,i.tag_bits);const a=e.variants[r];hi(n,a,Eh(t,a));return}case"String":{Jv(n,t);return}case"Hex":{if(Un(e.size),typeof t!="string"||t.length!==e.size*2||!sx.test(t))throw new TypeError(`Hex value must be ${e.size*2} hex chars`);for(let i=0;i<e.size;i++)Nt(n,parseInt(t.slice(i*2,i*2+2),16),8);return}}}function pi(n,e){switch(e.$){case"UInt":return Un(e.size),us(n,e.size);case"Int":{if(Un(e.size),e.size===0)return 0;const t=us(n,e.size);if(typeof t=="bigint"){const r=1n<<BigInt(e.size-1);return t&r?t-(1n<<BigInt(e.size)):t}const i=2**(e.size-1);return t>=i?t-2**e.size:t}case"Nat":{let t=0,i=null;for(;$i(n);)i!==null?i+=1n:t===Number.MAX_SAFE_INTEGER?i=BigInt(t)+1n:t++;return i??t}case"Tuple":{const t=new Array(e.fields.length);for(let i=0;i<e.fields.length;i++)t[i]=pi(n,e.fields[i]);return t}case"Vector":{const t=new Array(e.size);for(let i=0;i<e.size;i++)t[i]=pi(n,e.type);return t}case"Struct":{const t={},i=Gl(e.fields);for(let r=0;r<i.length;r++){const s=i[r];t[s]=pi(n,e.fields[s])}return t}case"List":{const t=[];for(;$i(n);)t.push(pi(n,e.type));return t}case"Map":{const t=new Map;for(;$i(n);){const i=pi(n,e.key),r=pi(n,e.value);t.set(i,r)}return t}case"Union":{const t=Vl(e);let i=0;t.tag_bits>0&&(i=us(n,t.tag_bits));const r=typeof i=="bigint"?Number(i):i;if(r<0||r>=t.keys.length)throw new RangeError("Union tag index out of range");const s=t.keys[r],a=e.variants[s],o=pi(n,a);return a.$==="Struct"&&o&&typeof o=="object"?(o.$=s,o):{$:s,value:o}}case"String":return nx(n);case"Hex":{Un(e.size);let t="";for(let i=0;i<e.size;i++)t+=us(n,8).toString(16).padStart(2,"0");return t}}}function wh(n,e){const t=Kv(di(n,e));return hi(t,n,e),t.buf}function Th(n,e){return pi(ex(e),n)}const Ah="_abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789$",rx=/^([_a-zA-Z0-9$]{0,8})[#.]([0-9a-fA-F]{4})$/,sx=/^[0-9a-fA-F]*$/;function Rh(n){const e=rx.exec(n);if(!e)return null;const t=e[1].padStart(8,"_");let i=0n;for(let r=0;r<8;r++)i=i<<6n|BigInt(Ah.indexOf(t[r]));return i<<16n|BigInt(parseInt(e[2],16))}function Ts(n){if(n<0n||n>0xffffffffffffffffn)throw new RangeError("nick code out of u64 range");let e="",t=n>>16n;for(let r=0;r<8;r++)e=Ah[Number(t&63n)]+e,t>>=6n;const i=(n&0xffffn).toString(16).toUpperCase().padStart(4,"0");return e.replace(/^_+/,"")+"#"+i}function ox(n){const e=Rh(n);return e===null?null:Ts(e)}function ax(n){return n===null?{$:"none"}:{$:"some",tick:n.tick,hash:n.hash}}function cx(n){return n.$==="none"?null:{tick:n.tick,hash:n.hash}}const ns=53,is=64,Ru={$:"List",type:{$:"UInt",size:8}},Cu={$:"Union",variants:{none:{$:"Struct",fields:{}},some:{$:"Struct",fields:{tick:{$:"UInt",size:48},hash:{$:"UInt",size:32}}}}},Ch={$:"Union",variants:{get_time:{$:"Struct",fields:{nonce:{$:"UInt",size:32}}},info_time:{$:"Struct",fields:{nonce:{$:"UInt",size:32},time:{$:"UInt",size:ns}}},post:{$:"Struct",fields:{room:{$:"UInt",size:is},time:{$:"UInt",size:ns},name:{$:"String"},check:Cu,payload:Ru}},info_post:{$:"Struct",fields:{room:{$:"UInt",size:is},index:{$:"UInt",size:32},server_time:{$:"UInt",size:ns},client_time:{$:"UInt",size:ns},name:{$:"String"},check:Cu,payload:Ru}},watch:{$:"Struct",fields:{room:{$:"UInt",size:is},from:{$:"UInt",size:32}}},unwatch:{$:"Struct",fields:{room:{$:"UInt",size:is}}},checkpoint:{$:"Struct",fields:{room:{$:"UInt",size:is},latest_index:{$:"Int",size:32},server_time:{$:"UInt",size:ns}}}}};function lx(n){const e=new Array(n.length);for(let t=0;t<n.length;t++)e[t]=n[t];return e}function fx(n){const e=new Uint8Array(n.length);for(let t=0;t<n.length;t++)e[t]=n[t]&255;return e}function Pu(n){const e=Rh(n);if(e===null)throw new RangeError(`Invalid room nick: ${JSON.stringify(n)}`);return e}function ux(n){switch(n.$){case"get_time":case"info_time":return n;case"post":case"info_post":return{...n,room:Pu(n.room),payload:lx(n.payload)};default:return{...n,room:Pu(n.room)}}}function dx(n){switch(n.$){case"get_time":case"info_time":return n;case"post":case"info_post":return{...n,room:Ts(n.room),payload:fx(n.payload)};default:return{...n,room:Ts(n.room)}}}function ho(n){return wh(Ch,ux(n))}function hx(n){return dx(Th(Ch,n))}function ia(n,e){return Math.floor(n*e/1e3)}function px(n,e){const t=n.server_time-e.tolerance;return n.client_time<=t?t:n.client_time}function ra(n,e){return ia(px(n,e),e.tick_rate)}function mx(n){const e=JSON.stringify(n);let t=2166136261;for(let i=0;i<e.length;i++)t^=e.charCodeAt(i),t=Math.imul(t,16777619);return t>>>0}function Ph(n,e,t){let i=t.on_tick(n);if(e){for(const r of e.remote)r.data!==void 0&&(i=t.on_post(r.data,i));for(const r of e.local)i=t.on_post(r.data,i)}return i}const _x=64,Xa=4,gx=5e3;function vx(n){return{base_state:n.initial,base_tick:null,initial_tick:null,frontier_ms:0,next_index:0,max_index:-1,posts:new Map,locals:new Map,checks:[],desync:null}}function $a(n,e,t){switch(e.$){case"post":return Mx(n,e.post,t);case"local_post":return Sx(n,e.post);case"checkpoint":return yx(n,e,t)}}function xx(n,e,t,i){if(n.base_tick===null||n.initial_tick===null||e<n.initial_tick)return t.initial;let r=n.base_tick,s=n.base_state;if(i&&i.tick>r&&i.tick<=e&&(r=i.tick,s=i.state),e<=r)return s;const a=Lh(n,r+1,e,!0,t);for(let o=r+1;o<=e;o++)s=Ph(s,a.get(o),t);return s}function bx(n){return n.checks.length===0?null:n.checks[n.checks.length-1]}function Mx(n,e,t){if(e.index<n.next_index||n.posts.has(e.index))return n;const i=new Map(n.posts);i.set(e.index,e);let r=n.locals;e.name!==void 0&&r.has(e.name)&&(r=new Map(r),r.delete(e.name));let s=n.next_index,a=n.frontier_ms;for(;i.has(s);){const f=i.get(s);a=Math.max(a,f.server_time-t.tolerance),s+=1}let o=n.desync;if(o===null&&e.check!==null){const f=n.checks.find(u=>u.tick===e.check.tick);f&&f.hash!==e.check.hash&&(o={tick:f.tick,ours:f.hash,theirs:e.check.hash})}let c=n.initial_tick,l=n.base_tick;return e.index===0&&c===null&&(c=ra(e,t),l=c-1),Ih({...n,posts:i,locals:r,next_index:s,max_index:Math.max(n.max_index,e.index),frontier_ms:a,initial_tick:c,base_tick:l,desync:o},t)}function Sx(n,e){const t=new Map(n.locals);return t.set(e.name,e),{...n,locals:t}}function yx(n,e,t){if(e.latest_index>=n.next_index)return n;const i=Math.max(n.frontier_ms,e.server_time-t.tolerance);return i===n.frontier_ms?n:Ih({...n,frontier_ms:i},t)}function Ih(n,e){if(n.base_tick===null||n.initial_tick===null)return qa(n);const t=ia(n.frontier_ms,e.tick_rate)-1;if(t<=n.base_tick)return qa(n);const i=Lh(n,n.base_tick+1,t,!1,e),r=e.check_stride??_x,s=t-r*Xa;let a=n.base_state,o=n.checks;for(let l=n.base_tick+1;l<=t;l++)a=Ph(a,i.get(l),e),l%r===0&&l>s&&(o=[...o,{tick:l,hash:mx(a)}],o.length>Xa&&(o=o.slice(o.length-Xa)));const c=new Map;for(const[l,f]of n.posts)Math.max(ra(f,e),n.initial_tick)>t&&c.set(l,f);return qa({...n,base_state:a,base_tick:t,posts:c,checks:o})}function qa(n){let e=null;for(const[i,r]of n.locals)r.client_time<n.frontier_ms-gx&&(e??(e=[])).push(i);if(e===null)return n;const t=new Map(n.locals);for(const i of e)t.delete(i);return{...n,locals:t}}function Lh(n,e,t,i,r){const s=n.initial_tick,a=new Map,o=c=>{let l=a.get(c);return l||(l={remote:[],local:[]},a.set(c,l)),l};for(const c of n.posts.values()){const l=Math.max(ra(c,r),s);l>=e&&l<=t&&o(l).remote.push(c)}for(const c of a.values())c.remote.sort((l,f)=>l.index-f.index);if(i){const c=(n.base_tick??s-1)+1;for(const l of n.locals.values()){const f=Math.max(ia(l.client_time,r.tick_rate),c);f>=e&&f<=t&&o(f).local.push(l)}}return a}function Ho(n){const e=new Uint8Array(n);if(typeof crypto<"u"&&typeof crypto.getRandomValues=="function")crypto.getRandomValues(e);else for(let i=0;i<n;i++)e[i]=Math.floor(Math.random()*256);return e}function Dh(){const n="abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789_-",e=Ho(8);let t="";for(let i=0;i<8;i++)t+=n[e[i]%64];return t}function Ex(){const n=Ho(8);let e=0n;for(let t=0;t<8;t++)e=e<<8n|BigInt(n[t]);return Ts(e)}function wx(n){return Uh(Fl.getPublicKey(qr(n.key),!1))}function Uh(n){return"0x"+Ai(vh(n.subarray(1)).subarray(12))}function Tx(n){return Ts(BigInt("0x"+n.slice(-16)))}function Nh(n){const e=new TextEncoder().encode(n),t=new TextEncoder().encode(`Ethereum Signed Message:
${e.length}`),i=new Uint8Array(t.length+e.length);return i.set(t,0),i.set(e,t.length),vh(i)}function Ax(n,e){const t=qr(n.key),i=Fl.sign(Nh(e),t,{format:"recovered",prehash:!1}),r=new Uint8Array(65);return r.set(i.subarray(1),0),r[64]=27+i[0],Ai(r)}function Rx(n,e){try{const t=qr(n);if(t.length!==65)return null;const i=t[64]>=27?t[64]-27:t[64];if(i!==0&&i!==1)return null;const r=new Uint8Array(65);r[0]=i,r.set(t.subarray(0,64),1);const s=Fl.Signature.fromBytes(r,"recovered");return Uh(s.recoverPublicKey(Nh(e)).toBytes(!1))}catch{return null}}const Iu=16384;function Fh(n){return Ai(Yd(qr(n)).subarray(0,16))}function Lu(n,e){const t=new Array(e+1);t[0]=n.toLowerCase();for(let i=1;i<=e;i++)t[i]=Fh(t[i-1]);return{list:t,next:e-1}}function Cx(n){return n.list[n.list.length-1]}function Px(n){return n.next<0?null:[n.list[n.next],{list:n.list,next:n.next-1}]}function Ix(n,e){return Fh(e)===n}const Lx={$:"Union",variants:{Anon:{$:"Struct",fields:{}},Join:{$:"Struct",fields:{sign:{$:"Hex",size:65},head:{$:"Hex",size:16},time:{$:"UInt",size:53}}},Pass:{$:"Struct",fields:{link:{$:"Hex",size:16}}}}};function Dx(n){return{$:"Struct",fields:{auth:Lx,body:n}}}function Oh(n,e,t){return`vibinet/join v1
room: ${n}
head: ${e}
time: ${t}`}function Ux(){return{users:{}}}function Nx(n,e,t){switch(t.$){case"Anon":return[e,null];case"Join":{const i=Rx(t.sign,Oh(n,t.head,t.time));if(i===null)return[e,null];const r=e.users[i];return r!==void 0&&t.time<=r.time?[e,null]:[{users:{...e.users,[i]:{head:t.head,time:t.time}}},i]}case"Pass":{for(const i of Object.keys(e.users))if(Ix(e.users[i].head,t.link)){const r={head:t.link,time:e.users[i].time};return[{users:{...e.users,[i]:r}},i]}return[e,null]}}}function Fx(n,e){return{initial:{auth:Ux(),game:e.initial},on_tick:t=>({auth:t.auth,game:e.on_tick(t.game)}),on_post:(t,i)=>{const[r,s]=Nx(n,i.auth,t.auth),a={$user:s,$nick:s===null?null:Tx(s)},o={...t.body,...a};return{auth:r,game:e.on_post(o,i.game)}},tick_rate:e.tick_rate,tolerance:e.tolerance,check_stride:e.check_stride}}const Ox="wss://net.studiovibi.com";function Bx(n){let e=n;try{const i=new URL(n);i.protocol==="http:"?i.protocol="ws:":i.protocol==="https:"&&(i.protocol="wss:"),e=i.toString()}catch{e=n}if(typeof window<"u"&&window.location.protocol==="https:"&&e.startsWith("ws://")){const i=`wss://${e.slice(5)}`;return console.warn(`[VibiNet] Upgrading insecure WebSocket URL "${e}" to "${i}" because the page is HTTPS.`),i}return e}function Ya(){return Math.floor(performance.now())}function kx(n){const e={clock_offset:1/0,lowest_ping:1/0,request_sent_at:0,request_nonce:0,last_ping:1/0,avg_ping:1/0},t=new Map,i=new Set,r=new Map;let s=!1;const a=[];let o=null,c=null,l=0,f=!1,u=null;const h=[],d=Bx(n??Ox);function _(){if(!isFinite(e.clock_offset))throw new Error("server_time() called before initial sync");return Math.floor(Ya()+e.clock_offset)}function g(){o!==null&&(clearInterval(o),o=null)}function m(){c!==null&&(clearTimeout(c),c=null)}function p(){const H=Math.min(8e3,500*Math.pow(2,l)),V=Math.floor(Math.random()*250);return H+V}function S(){if(!(!u||u.readyState!==WebSocket.OPEN))for(;h.length>0;){if(!u||u.readyState!==WebSocket.OPEN)return;const y=h[0];try{u.send(y),h.shift()}catch{v();return}}}function E(){!u||u.readyState!==WebSocket.OPEN||(e.request_nonce=e.request_nonce+1>>>0,e.request_sent_at=Ya(),u.send(ho({$:"get_time",nonce:e.request_nonce})))}function b(y){return ho({$:"watch",room:y,from:r.get(y)??0})}function P(y){if(!u||u.readyState!==WebSocket.OPEN)return!1;try{return u.send(y),!0}catch{return!1}}function R(y){P(y)||v()}function A(y){h.push(y),v()}function T(y,I,H){const V=t.get(y);if(V){if(V.packer!==I)throw new Error(`Packed schema already registered for room: ${y}`);H&&(V.handler=H);return}t.set(y,{handler:H,packer:I})}function x(){if(f||c!==null)return;const y=p();c=setTimeout(()=>{c=null,l+=1,v()},y)}function v(){if(f||u&&(u.readyState===WebSocket.OPEN||u.readyState===WebSocket.CONNECTING))return;m();const y=new WebSocket(d);u=y,y.binaryType="arraybuffer",y.addEventListener("open",()=>{if(u===y){l=0,console.log("[WS] Connected"),e.lowest_ping=1/0,E(),g();for(const I of i.values())y.send(b(I));S(),o=setInterval(E,2e3)}}),y.addEventListener("message",I=>{const H=I.data instanceof ArrayBuffer?new Uint8Array(I.data):new Uint8Array(I.data),V=hx(H);switch(V.$){case"info_time":{if(V.nonce!==e.request_nonce)break;const D=Ya(),L=D-e.request_sent_at;if(e.last_ping=L,e.avg_ping=isFinite(e.avg_ping)?.8*e.avg_ping+.2*L:L,L<e.lowest_ping){const ie=Math.floor((e.request_sent_at+D)/2);e.clock_offset=V.time-ie,e.lowest_ping=L}if(!s){s=!0;for(const ie of a)ie();a.length=0}break}case"info_post":{const D=r.get(V.room)??0;V.index>=D&&r.set(V.room,V.index+1);const L=t.get(V.room);if(L&&L.handler){let ie;try{ie=Th(L.packer,V.payload)}catch{console.warn(`[VIBI] Undecodable payload in ${V.room} at index ${V.index}; skipped.`)}L.handler({$:"post",post:{index:V.index,server_time:V.server_time,client_time:V.client_time,name:V.name,check:cx(V.check),data:ie}})}break}case"checkpoint":{const D=t.get(V.room);D&&D.handler&&D.handler({$:"checkpoint",latest_index:V.latest_index,server_time:V.server_time});break}}}),y.addEventListener("close",I=>{u===y&&(g(),u=null,!f&&(console.warn(`[WS] Disconnected (code=${I.code}); reconnecting...`),x()))}),y.addEventListener("error",()=>{})}return v(),{on_sync:y=>{if(s){y();return}a.push(y)},watch:(y,I,H)=>{T(y,I,H),i.add(y),R(b(y))},post:(y,I,H,V)=>{const D=Dh(),L=ho({$:"post",room:y,time:_(),name:D,check:ax(V??null),payload:wh(H,I)});return h.length>0&&S(),P(L)||A(L),D},server_time:_,ping:()=>e.avg_ping,close:()=>{if(f=!0,m(),g(),u&&u.readyState===WebSocket.OPEN)for(const y of i.values())try{u.send(ho({$:"unwatch",room:y}))}catch{break}u&&u.close(),u=null},debug_dump:()=>({ws_url:d,ws_ready_state:u?u.readyState:WebSocket.CLOSED,is_synced:s,reconnect_attempt:l,reconnect_scheduled:c!==null,pending_post_count:h.length,watched_rooms:Array.from(i.values()),room_cursors:Object.fromEntries(r.entries()),room_watchers:Array.from(t.keys()),sync_listener_count:a.length,time_sync:{...e}})}}const zx=4,jo=class jo{constructor(e){Z(this,"room");Z(this,"packer");Z(this,"tick_rate");Z(this,"tolerance");Z(this,"smooth");Z(this,"cfg");Z(this,"engine");Z(this,"client_api");Z(this,"user");Z(this,"memos");Z(this,"unwrap");Z(this,"auth_on");Z(this,"chain");Z(this,"join_ms");Z(this,"on_desync_cb");Z(this,"desync_fired");const t=ox(e.room);if(t===null)throw new Error(`Invalid room nick: ${JSON.stringify(e.room)}`);this.room=t,this.tick_rate=e.tick_rate,this.tolerance=e.tolerance,this.smooth=e.smooth??((r,s)=>r);const i={initial:e.initial,on_tick:e.on_tick,on_post:e.on_post,tick_rate:e.tick_rate,tolerance:e.tolerance,check_stride:e.check_stride};if(this.auth_on=e.auth??!1,this.user=e.user??null,this.chain=null,this.join_ms=0,this.user!==null&&!this.auth_on)throw new Error("`user` requires `auth: true`");this.auth_on?(this.cfg=Fx(t,i),this.packer=Dx(e.packer),this.unwrap=r=>r.game,this.user!==null&&(this.chain=Lu(Ai(Ho(16)),Iu))):(this.cfg=i,this.packer=e.packer,this.unwrap=r=>r),this.engine=vx(this.cfg),this.client_api=e.client??kx(e.server),this.memos=[],this.on_desync_cb=e.on_desync??null,this.desync_fired=!1,this.client_api.on_sync(()=>{this.client_api.watch(this.room,this.packer,r=>{this.on_event(r)})})}post(e){const t=this.auth_on?{auth:this.auth_next(),body:e}:e,i=bx(this.engine),r=this.client_api.post(this.room,t,this.packer,i),s=this.server_time();this.engine=$a(this.engine,{$:"local_post",post:{name:r,client_time:s,data:t}},this.cfg),this.invalidate(this.time_to_tick(s))}compute_render_state(){const e=this.server_tick(),t=1e3/this.tick_rate,i=Math.ceil(this.tolerance/t),r=this.client_api.ping(),s=isFinite(r)?Math.ceil(r/2/t):0,a=Math.max(i,s+1),o=this.finalized_tick()??0,c=Math.max(o,e-a,0),l=this.compute_state_at(c),f=this.compute_state_at(e);return this.smooth(l,f)}compute_current_state(){return this.compute_state_at(this.server_tick())}compute_state_at(e){let t;for(const r of this.memos)r.tick<=e&&(!t||r.tick>t.tick)&&(t=r);const i=xx(this.engine,e,this.cfg,t);return this.remember(e,i),this.unwrap(i)}time_to_tick(e){return ia(e,this.tick_rate)}server_time(){return this.client_api.server_time()}server_tick(){return this.time_to_tick(this.server_time())}finalized_tick(){return this.engine.base_tick}initial_tick(){return this.engine.initial_tick}post_count(){return this.engine.max_index+1}ping(){return this.client_api.ping()}desync(){return this.engine.desync}on_sync(e){this.client_api.on_sync(e)}close(){this.client_api.close()}debug_dump(){var t,i;let e=null;try{e=this.server_time()}catch{e=null}return{room:this.room,tick_rate:this.tick_rate,tolerance:this.tolerance,auth:this.auth_on?{user:this.user===null?null:wx(this.user),joined:this.join_ms>0,links_left:this.chain===null?0:this.chain.next+1}:null,server_time:e,server_tick:e===null?null:this.time_to_tick(e),ping:this.ping(),engine:{base_tick:this.engine.base_tick,initial_tick:this.engine.initial_tick,frontier_ms:this.engine.frontier_ms,next_index:this.engine.next_index,max_index:this.engine.max_index,pending_posts:this.engine.posts.size,pending_locals:this.engine.locals.size,checks:this.engine.checks,desync:this.engine.desync},memo_ticks:this.memos.map(r=>r.tick),client_debug:((i=(t=this.client_api).debug_dump)==null?void 0:i.call(t))??null}}static name_gen(){return Dh()}static nick_gen(){return Ex()}on_event(e){if(e.$==="post"){let t=ra(e.post,this.cfg);const i=e.post.name;if(i!==void 0){const r=this.engine.locals.get(i);r&&(t=Math.min(t,this.time_to_tick(r.client_time)))}this.engine=$a(this.engine,e,this.cfg),this.invalidate(t),this.report_desync()}else this.engine=$a(this.engine,e,this.cfg)}invalidate(e){this.memos=this.memos.filter(t=>t.tick<e)}auth_next(){if(this.user===null)return{$:"Anon"};if(this.chain!==null&&this.join_ms>0){const i=Px(this.chain);if(i!==null)return this.chain=i[1],{$:"Pass",link:i[0]};this.chain=null}this.chain===null&&(this.chain=Lu(Ai(Ho(16)),Iu));const e=Math.max(this.server_time(),this.join_ms+1);this.join_ms=e;const t=Cx(this.chain);return{$:"Join",sign:Ax(this.user,Oh(this.room,t,e)),head:t,time:e}}remember(e,t){this.memos=this.memos.filter(i=>i.tick!==e),this.memos.push({tick:e,state:t}),this.memos.length>zx&&this.memos.shift()}report_desync(){if(this.desync_fired||this.engine.desync===null)return;this.desync_fired=!0;const e=this.engine.desync;console.error(`[VIBI] DESYNC at tick ${e.tick}: local hash ${e.ours} != remote hash ${e.theirs}`),this.on_desync_cb&&this.on_desync_cb(e)}};Z(jo,"game",jo);let Vo=jo;const Ro=8,Hx=Math.PI*2/Ro,Vx=["N","NW","W","SW","S","SE","E","NE"];class Gx{constructor(e){Z(this,"camera");Z(this,"step",0);Z(this,"yaw",0);Z(this,"distance",27);Z(this,"targetDistance",27);Z(this,"pitch",mf.degToRad(48));Z(this,"focus",new X);this.camera=new un(26,e,.5,500)}rotate(e){this.step+=e}zoom(e){this.targetDistance=mf.clamp(this.targetDistance*e,12,60)}get facingName(){return Vx[(this.step%Ro+Ro)%Ro]}basis(){const e=Math.sin(this.yaw),t=Math.cos(this.yaw);return{fx:-e,fz:-t,rx:t,rz:-e}}update(e,t){const i=1-Math.exp(-e*10);this.yaw+=(this.step*Hx-this.yaw)*i,this.distance+=(this.targetDistance-this.distance)*i,this.focus.lerp(t,1-Math.exp(-e*8));const r=this.distance*Math.cos(this.pitch);this.camera.position.set(this.focus.x+Math.sin(this.yaw)*r,this.focus.y+this.distance*Math.sin(this.pitch),this.focus.z+Math.cos(this.yaw)*r),this.camera.lookAt(this.focus.x,this.focus.y+.8,this.focus.z)}}const Et={ink:"#1e150e",woodDark:"#3a271a",wood:"#6b4a2e",woodLight:"#8a6340",parchment:"#b89a68",parchmentDark:"#9c7f52",red:"#a3283b",bone:"#d9c39a"};let Du=!1;function Wx(){if(Du)return;Du=!0;const n=document.createElementNS("http://www.w3.org/2000/svg","svg");n.setAttribute("width","0"),n.setAttribute("height","0"),n.style.position="absolute",n.innerHTML=`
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
    <stop offset="0" stop-color="${Et.woodLight}"/>
    <stop offset=".6" stop-color="${Et.wood}"/>
    <stop offset="1" stop-color="${Et.woodDark}"/>
  </radialGradient>
  <radialGradient id="ui-parchment" cx="45%" cy="40%" r="65%">
    <stop offset="0" stop-color="${Et.parchment}"/>
    <stop offset="1" stop-color="${Et.parchmentDark}"/>
  </radialGradient>
</defs>`,document.body.prepend(n)}const Uu=[["N",0],["E",90],["S",180],["W",270]],Nu=42;class Xx{constructor(e){Z(this,"rose");Z(this,"letters",[]);Z(this,"lastDeg",NaN);Wx();const t=[45,135,225,315].map(i=>`<polygon transform="rotate(${i})" points="0,-24 4,0 0,3 -4,0" fill="${Et.parchmentDark}" stroke="${Et.ink}" stroke-width="1.5" stroke-linejoin="round"/>`).join("");e.classList.add("ui-dial"),e.setAttribute("role","img"),e.setAttribute("aria-label","Compass"),e.innerHTML=`
<svg class="layer base" viewBox="-50 -50 100 100"><g filter="url(#ui-paint)">
  <circle r="47" fill="url(#ui-wood)" stroke="${Et.ink}" stroke-width="3.5"/>
  <circle r="37" fill="url(#ui-parchment)" stroke="${Et.ink}" stroke-width="2.5"/>
  <circle r="31" fill="none" stroke="${Et.ink}" stroke-width="1" stroke-dasharray="2 3" opacity=".5"/>
</g></svg>
<div class="layer rot rose"><svg viewBox="-50 -50 100 100"><g filter="url(#ui-paint)">
  ${t}
  <polygon points="0,-33 7,0 0,5 -7,0" fill="${Et.red}" stroke="${Et.ink}" stroke-width="2" stroke-linejoin="round"/>
  <polygon points="0,33 7,0 0,-5 -7,0" fill="${Et.bone}" stroke="${Et.ink}" stroke-width="2" stroke-linejoin="round"/>
</g></svg></div>
<svg class="layer" viewBox="-50 -50 100 100"><g filter="url(#ui-paint)">
  <circle r="4" fill="${Et.woodLight}" stroke="${Et.ink}" stroke-width="2"/>
</g></svg>
${Uu.map(([i])=>`<span class="compass-letter${i==="N"?" north":""}">${i}</span>`).join("")}`,this.rose=e.querySelector(".rose"),this.letters=[...e.querySelectorAll(".compass-letter")]}update(e){const t=e*180/Math.PI;Math.abs(t-this.lastDeg)<.05||(this.lastDeg=t,this.rose.style.transform=`rotate(${t.toFixed(2)}deg)`,Uu.forEach(([,i],r)=>{const s=(i+t)*Math.PI/180,a=Math.sin(s)*Nu,o=-Math.cos(s)*Nu;this.letters[r].style.transform=`translate(-50%, -50%) translate(${a.toFixed(2)}cqw, ${o.toFixed(2)}cqw)`}))}}const po=480,Fu=[{name:"Day",from:0,to:.5,color:"#d9a940"},{name:"Dusk",from:.5,to:.7,color:"#b0532f"},{name:"Night",from:.7,to:1,color:"#33456b"}],ds=8,nl=[.28,.37,.76],$x=[.07,.085,.16],ja=[[0,[.86,.74,.78]],[.06,[1,1,1]],[.46,[1,1,1]],[.53,[1,.8,.6]],[.64,[.86,.6,.55]],[.72,nl],[.94,nl],[1,[.86,.74,.78]]],qx=[[0,.25],[.06,0],[.6,0],[.72,.6],[.94,.6],[1,.25]],Yx=[[0,.2],[.06,0],[.48,0],[.62,.25],[.72,.6],[.94,.6],[1,.2]];function Za(n,e){for(let t=1;t<n.length;t++){const[i,r]=n[t];if(e<=i){const[s,a]=n[t-1],o=(e-s)/(i-s||1),c=o*o*(3-2*o);return typeof a=="number"?a+(r-a)*c:a.map((l,f)=>l+(r[f]-l)*c)}}return n[n.length-1][1]}class jx{constructor(e=.08){Z(this,"time");Z(this,"moonOverride",null);this.time=e*po}get moon(){return this.moonOverride!==null?this.moonOverride:(Math.floor(this.time/po-(this.fraction<.1?1:0))%ds+ds)%ds}get moonLight(){return(1+Math.cos(this.moon/ds*Math.PI*2))/2}get day(){return Math.floor(this.time/po)+1}get fraction(){return this.time/po%1}get phase(){const e=this.fraction;return Fu.find(t=>e>=t.from&&e<t.to)??Fu[0]}update(e){this.time+=e}apply(e,t,i,r){const s=this.fraction,a=this.moonLight,o=$x.map((d,_)=>d+(nl[_]-d)*a);ja[5][1]=ja[6][1]=o;const[c,l,f]=Za(ja,s);e.setRGB(c,l,f),t.value=Za(qx,s),i.setRGB(.1*c,.08*l,.06*f+.02);const u=Za(Yx,s),h=Math.min(1,Math.max(0,(u-.25)/.35));r.value=Math.min(1,u+.3*(1-a)*h)}}`${Array.from({length:8},(n,e)=>`<path transform="rotate(${e*45})" d="M-3 -10 L0 -16 L3 -10 Z" fill="#e8b23a" stroke="${Et.ink}" stroke-width="1.5" stroke-linejoin="round"/>`).join("")}${Et.ink}`;function Zx(n,e){const t=(n/ds+.5)%1,i=Math.cos(t*Math.PI*2),r=-1,s=[];for(let a=0;a<=24;a++){const o=-Math.PI/2+a/24*Math.PI;s.push(`${(r*e*Math.cos(o)).toFixed(2)} ${(e*Math.sin(o)).toFixed(2)}`)}for(let a=24;a>=0;a--){const o=-Math.PI/2+a/24*Math.PI;s.push(`${(r*i*e*Math.cos(o)).toFixed(2)} ${(e*Math.sin(o)).toFixed(2)}`)}return`M${s.join(" L")} Z`}`${Zx(0,11)}${Et.ink}`;class Kx{constructor(e){Z(this,"down",new Set);Z(this,"pressed",new Set);Z(this,"wheel",0);Z(this,"mouseX",-1);Z(this,"mouseY",-1);Z(this,"pageX",-1);Z(this,"pageY",-1);Z(this,"clicked",!1);Z(this,"rightClicked",!1);addEventListener("keydown",t=>{this.down.has(t.code)||this.pressed.add(t.code),this.down.add(t.code)}),addEventListener("keyup",t=>this.down.delete(t.code)),addEventListener("blur",()=>this.down.clear()),e.addEventListener("wheel",t=>{this.wheel+=Math.sign(t.deltaY),t.preventDefault()},{passive:!1}),addEventListener("mousemove",t=>{this.pageX=t.clientX,this.pageY=t.clientY}),e.addEventListener("mousemove",t=>{this.mouseX=t.clientX,this.mouseY=t.clientY}),e.addEventListener("mouseleave",()=>this.mouseX=this.mouseY=-1),e.addEventListener("mousedown",t=>{t.button===0&&(this.clicked=!0),t.button===2&&(this.rightClicked=!0)}),e.addEventListener("contextmenu",t=>t.preventDefault())}isDown(e){return this.down.has(e)}wasPressed(e){return this.pressed.has(e)}endFrame(){this.pressed.clear(),this.wheel=0,this.clicked=!1,this.rightClicked=!1}}function Wl(n){let e=n>>>0;return()=>{e=e+1831565813>>>0;let t=e;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}}function jn(n,e,t){let i=n*374761393+e*668265263+t*2246822519|0;return i=Math.imul(i^i>>>13,1274126177),i^=i>>>16,(i>>>0)/4294967296}const Ou=n=>n*n*(3-2*n);function Jx(n,e,t){const i=Math.floor(n),r=Math.floor(e),s=Ou(n-i),a=Ou(e-r),o=jn(i,r,t),c=jn(i+1,r,t),l=jn(i,r+1,t),f=jn(i+1,r+1,t);return o+(c-o)*s+(l-o)*a+(o-c-l+f)*s*a}function Ka(n,e,t,i=4){let r=0,s=1,a=0,o=1;for(let c=0;c<i;c++)r+=Jx(n*o,e*o,t+c*101)*s,a+=s,s*=.5,o*=2;return r/a}function _r(n,e,t,i,r,s,a=0){n.fillStyle=s,n.beginPath(),n.ellipse(e,t,i,r,a,0,Math.PI*2),n.fill()}function Cr(n,e,t,i,r,s,a,o){n.save(),n.translate(e,t),n.rotate(s),n.fillStyle=a,n.beginPath(),n.moveTo(0,0),n.quadraticCurveTo(r,-i*.5,0,-i),n.quadraticCurveTo(-r,-i*.5,0,0),n.fill(),o&&(n.strokeStyle=o,n.lineWidth=1,n.beginPath(),n.moveTo(0,-i*.1),n.lineTo(0,-i*.8),n.stroke()),n.restore()}function Ja(n,e,t,i,r,s,a,o){const c=(e+i)/2+s,l=(t+r)/2;n.strokeStyle=o,n.lineWidth=a,n.lineCap="round",n.beginPath(),n.moveTo(e,t),n.quadraticCurveTo(c,l,i,r),n.stroke()}function Bu(n,e,t,i,r,s){const a=(n+t)/2+r,o=(e+i)/2,c=1-s;return[c*c*n+2*c*s*a+s*s*t,c*c*e+2*c*s*o+s*s*i]}function ku(n,e,t,i=!1){const r=Wl(11),s=e/2,a=t-4;for(let c=0;c<14;c++){const l=-1.2+c/13*2.4;Cr(n,s+l*12,a,28+r()*12,6,l*.6,c%2?"#7a7a3a":"#8c8a45")}const o=7;for(let c=0;c<2;c++)for(let l=0;l<o;l++){if(l%2!==c)continue;const f=l/(o-1),u=-.75+f*1.5+(r()-.5)*.15,h=(82+r()*22-Math.abs(u)*12)*(i?.32:1),d=s+(f-.5)*14,_=a-6,g=s+Math.sin(u)*h,m=a-Math.cos(u)*h,p=(r()-.5)*18,S=c===0?"#6b4a2e":"#8a6238";if(Ja(n,d,_,g,m,p,c===0?7:6.5,S),i){n.fillStyle="#c9a26a",n.beginPath(),n.ellipse(g,m,3.2,2.2,u,0,Math.PI*2),n.fill(),r(),r(),r(),r();continue}const[E,b]=Bu(d,_,g,m,p,.55+r()*.15),P=u+(r()<.5?-.6:.6),R=16+r()*12;Ja(n,E,b,E+Math.sin(P)*R,b-Math.cos(P)*R,0,4.5,S),Ja(n,...Bu(d,_,g,m,p,.82),g,m,0,4,"#b48a58"),r()<.6&&Cr(n,g,m+5,15,6,u+.6,"#7d8a3e","#5d6a2c")}for(let c=0;c<9;c++){const l=-1+c/8*2;Cr(n,s+l*10,a+2,20+r()*8,5.5,l*.7,c%2?"#9a9850":"#86843f")}}function zu(n,e,t,i=!1){const r=Wl(5),s=e/2,a=t-4,o=t*.95,c=e*.4,l=[["#284a22","#1f3b1b",1],["#3a6a2c","#2e5824",.82],["#4f8a38","#40762f",.6]];for(const[u,h,d]of l)for(let _=0;_<16;_++){const g=r()*Math.PI,m=.55+r()*.45,p=s-Math.cos(g)*c*m*d-(d<.7?8:0),S=a-16-Math.sin(g)*o*.6*m*d-(d<.7?14:0);_r(n,p,S,20*d+7,17*d+6,u);for(let E=0;E<3;E++)Cr(n,p+(r()-.5)*18,S+(r()-.5)*10,14,6,(r()-.5)*2.4,u,h)}for(let u=0;u<13;u++){const h=.15+u/12*(Math.PI-.3),d=s-Math.cos(h)*c*.95,_=a-16-Math.sin(h)*o*.58;Cr(n,d,_,20,8,-Math.cos(h)*1.2+(r()-.5)*.5,u%3?"#3a6a2c":"#4f8a38","#24461f")}for(let u=0;u<7;u++)Cr(n,s-26+r()*30,a-o*.42-r()*22,15,6,(r()-.5)*1.5,"#7fb056");if(i){for(const[u,h]of[[-30,-40],[18,-66],[4,-30]])_r(n,s+u,a+h,3.6,3.6,"#6d8a3a"),_r(n,s+u-.8,a+h-.8,2.4,2.4,"#94b052");return}const f=[[-34,-36],[-10,-58],[22,-40],[34,-70],[-28,-82],[2,-26],[8,-92]];for(const[u,h]of f)for(const[d,_]of[[0,0],[7,3],[2,8]]){const g=s+u+d,m=a+h+_;_r(n,g,m,5.5,5.5,"#8e1f35"),_r(n,g-.8,m-.8,4.2,4.2,"#c23552"),_r(n,g-2,m-2.2,1.5,1.3,"#f3a0ae")}}const sa=[{item:"garland",name:"Garland",verb:"Hang"},{item:"ornament",name:"Ornaments",verb:"Hang"},{item:"string_lights",name:"String lights",verb:"Hang"},{item:"star",name:"Star",verb:"Top with"}],Hu="christmas_tree",Qa=n=>n?`${Hu}_${n}`:Hu,ec=n=>n?`pine_xmas_${n}`:"pine",Bh=Array.from({length:1<<sa.length},(n,e)=>e),Go=4,Wo=8,Qx=["plain","dots","stripes"],kh={red:["#c3333b","#f2d04a"],green:["#2e8a46","#e8433d"],blue:["#2f6fd0","#f4f0e6"],gold:["#e0b020","#c3333b"],purple:["#8a3ad0","#f2d04a"],pink:["#e86fa8","#f4f0e6"],white:["#f2efe6","#c3333b"],black:["#2e2c34","#e0b020"]},oa=Object.keys(kh),Vu=(n,e)=>`wrap_${n}_${e}`,Gu=(n,e)=>`gift_${n}_${e}`,Xl=["plain","cross","slime","star"],eb=oa,tb=n=>kh[n],Pr=(n,e)=>`banner_${n}_${e}`,et=40,Zt=[{id:"twig",name:"Twig",icon:"item_twig",stack:et},{id:"berries",name:"Berries",icon:"item_berries",stack:et},{id:"stone",name:"Stone",icon:"item_stone",stack:et},{id:"cut_grass",name:"Cut grass",icon:"item_cut_grass",stack:et},{id:"reed",name:"Reed",icon:"item_reed",stack:et},{id:"sharp_stone",name:"Knapped stone",icon:"item_sharp_stone",stack:et},{id:"hammer",name:"Hammer",icon:"item_hammer",stack:1},{id:"stone_axe",name:"Stone axe",icon:"item_stone_axe",stack:1,tier:1},{id:"log",name:"Log",icon:"item_log",stack:et},{id:"sapling",name:"Sapling",icon:"item_sapling",stack:et},{id:"shovel",name:"Shovel",icon:"item_shovel",stack:1},{id:"hoe",name:"Hoe",icon:"item_hoe",stack:1},{id:"wheat_seeds",name:"Wheat seeds",icon:"item_wheat_seeds",stack:et},{id:"wheat",name:"Wheat",icon:"item_wheat",stack:et},{id:"bucket",name:"Bucket",icon:"item_bucket",stack:1},{id:"water_bucket",name:"Bucket of water",icon:"item_water_bucket",stack:1},{id:"grass_tuft",name:"Grass tuft",icon:"item_grass_tuft",stack:et},{id:"flower_tuft",name:"Flower tuft",icon:"item_flower_tuft",stack:et},{id:"pinecone",name:"Pinecone",icon:"item_pinecone",stack:et},{id:"stone_pickaxe",name:"Stone pickaxe",icon:"item_stone_pickaxe",stack:1,tier:1},{id:"torch",name:"Torch",icon:"item_torch",stack:1,light:4.5},{id:"sturdy_axe",name:"Sturdy axe",icon:"item_sturdy_axe",stack:1,acts:"stone_axe",speed:.8},{id:"sturdy_axe_1",name:"Keen sturdy axe",icon:"item_sturdy_axe",stack:1,acts:"stone_axe",speed:.75},{id:"sturdy_axe_2",name:"Superb sturdy axe",icon:"item_sturdy_axe",stack:1,acts:"stone_axe",speed:.7},{id:"sturdy_axe_m",name:"Masterwork axe",icon:"item_sturdy_axe_m",stack:1,acts:"stone_axe",speed:.65,master:!0},{id:"sturdy_pickaxe",name:"Sturdy pickaxe",icon:"item_sturdy_pickaxe",stack:1,acts:"stone_pickaxe",speed:.8},{id:"sturdy_pickaxe_1",name:"Keen sturdy pickaxe",icon:"item_sturdy_pickaxe",stack:1,acts:"stone_pickaxe",speed:.75},{id:"sturdy_pickaxe_2",name:"Superb sturdy pickaxe",icon:"item_sturdy_pickaxe",stack:1,acts:"stone_pickaxe",speed:.7},{id:"sturdy_pickaxe_m",name:"Masterwork pickaxe",icon:"item_sturdy_pickaxe_m",stack:1,acts:"stone_pickaxe",speed:.65,master:!0},{id:"rope",name:"Rope",icon:"item_rope",stack:et},{id:"plank",name:"Plank",icon:"item_plank",stack:et},{id:"copper_ore",name:"Copper ore",icon:"item_copper_ore",stack:et},{id:"copper_bar",name:"Copper bar",icon:"item_copper_bar",stack:et},{id:"iron_ore",name:"Iron ore",icon:"item_iron_ore",stack:et},{id:"iron_bar",name:"Iron bar",icon:"item_iron_bar",stack:et},{id:"cloth",name:"Cloth",icon:"item_cloth",stack:et},{id:"leather",name:"Leather",icon:"item_leather",stack:et},{id:"stone_brick",name:"Stone brick",icon:"item_stone_brick",stack:et},{id:"gold_ore",name:"Gold ore",icon:"item_gold_ore",stack:et},{id:"leather_bag",name:"Leather bag",icon:"item_leather_bag",iconFull:"item_leather_bag_full",stack:1,bag:8},{id:"fiber_bag",name:"Fiber bag",icon:"item_fiber_bag",iconFull:"item_fiber_bag_full",stack:1,bag:2}];for(const[n,e,t,i]of[["copper","copper",2,.6],["iron","iron",3,.45]])for(const[r,s,a]of[["axe","axe","stone_axe"],["pickaxe","pickaxe","stone_pickaxe"]]){const c=[`${e[0].toUpperCase()+e.slice(1)} ${s}`,`Keen ${e} ${s}`,`Superb ${e} ${s}`,`Masterwork ${e} ${s}`];["","_1","_2","_m"].forEach((l,f)=>Zt.push({id:`${n}_${r}${l}`,name:c[f],icon:f===3?`item_${n}_${r}_m`:`item_${n}_${r}`,stack:1,acts:a,tier:t,speed:i-.05*f,master:f===3||void 0}))}for(const[n,e]of[["workbench","Workbench"],["workbench_2","Workbench II"],["tool_maker","Tool maker"],["furnace","Furnace"],["chest","Chest"],["campfire","Campfire"],["fence","Wooden fence"],["fence_gate","Gate"],["stone_wall","Stone wall"],["lantern","Lantern"],["flower_bed","Flower bed"],["bench","Bench"],["pressure_plate","Pressure plate"],["palisade","Palisade"],["battlement_wall","Battlement wall"],["timber_wall","Timber wall"],["window","Window"],["tower","Tower"],["table","Table"],["stool","Stool"],["bookshelf","Bookshelf"],["crate","Crate"],["barrel","Barrel"],["straw_bed","Straw bed"],["canopy_bed","Canopy bed"],["fireplace","Fireplace"],["candelabra","Candelabra"],["wall_torch","Wall torch"],["anvil","Anvil"],["loom","Loom"],["tannery","Tannery"],["mason_table","Mason's table"],["armor_stand","Slime armour"],["well","Well"],["scarecrow","Scarecrow"],["market_stall","Market stall"],["statue","Statue"],["fountain","Fountain"]])Zt.push({id:n,name:e,icon:n,stack:et,places:n});Zt.push({id:"wheelbarrow",name:"Wheelbarrow",icon:"wheelbarrow",stack:1,places:"wheelbarrow"});for(const n of Xl)for(const e of oa)Zt.push({id:Pr(n,e),name:"Banner",icon:Pr(n,e),stack:et,places:Pr(n,e)});Zt.push({id:"wood_floor",name:"Wooden floor",icon:"item_wood_floor",stack:et,floor:1});Zt.push({id:"cobble_path",name:"Cobblestone path",icon:"item_cobble_path",stack:et,floor:2});Zt.push({id:"thatch_roof",name:"Thatch roof",icon:"item_thatch_roof",stack:et,roof:1});Zt.push({id:"tile_roof",name:"Tiled roof",icon:"item_tile_roof",stack:et,roof:2});for(const[n,e]of[["festive_table","Festive table"],["christmas_tree","Christmas tree"],["present","Present"],["candy_cane","Candy cane"]])Zt.push({id:n,name:e,icon:n==="christmas_tree"?"christmas_tree":n,stack:et,places:n});for(const n of sa)Zt.push({id:n.item,name:n.name,icon:"item_"+n.item,stack:et});Zt.push({id:"gift_box",name:"Gift box",icon:"gift_box",stack:et,places:"gift_box"});for(const n of Qx)for(const e of oa)Zt.push({id:Vu(n,e),name:"Wrapping paper",icon:"item_"+Vu(n,e),stack:et}),Zt.push({id:Gu(n,e),name:"Present",icon:Gu(n,e),stack:1});const zh=Object.fromEntries(Zt.map(n=>[n.id,n])),Rn=[{id:"campfire_big",name:"Campfire",sprite:"campfire",width:2.1,radius:.55,shadow:.7,spacing:1.6,light:8,lightCore:3.5,flame:1.45,burns:!0,fire:"campfire"},{id:"campfire",name:"Campfire",sprite:"campfire",width:2.1,radius:.55,shadow:.7,spacing:1.6,light:8,flame:1,burns:!0,fire:"campfire"},{id:"campfire_low",name:"Campfire",sprite:"campfire_low",width:2.1,radius:.55,shadow:.7,spacing:1.6,light:5,flame:.55,burns:!0,fire:"campfire"},{id:"campfire_out",name:"Burnt-out campfire",sprite:"campfire_out",width:2.1,radius:.55,shadow:.7,spacing:1.6,fire:"campfire"},{id:"tree",name:"Tree",sprite:"tree",width:2.6,radius:.35,shadow:1,spacing:1.8},{id:"pine",name:"Pine",sprite:"pine",width:2.2,radius:.3,shadow:.9,spacing:1.7},{id:"boulder",name:"Boulder",sprite:"boulder",width:1.6,radius:.6,shadow:.8,spacing:1.8},{id:"stones",name:"Stones",sprite:"stones",width:.8,radius:0,shadow:.35},{id:"twig_bush",name:"Twig bush",sprite:"twig_bush",width:1.5,radius:.25,shadow:.5,spacing:1.3},{id:"berry_bush",name:"Berry bush",sprite:"berry_bush",width:1.5,radius:.3,shadow:.55,spacing:1.3},{id:"twig_bush_empty",name:"Picked twig bush",sprite:"twig_bush_empty",width:1.5,radius:.25,shadow:.45,spacing:1.3},{id:"berry_bush_empty",name:"Picked berry bush",sprite:"berry_bush_empty",width:1.5,radius:.3,shadow:.55,spacing:1.3},{id:"stones_bare",name:"Pebbles",sprite:"stones_bare",width:.6,radius:0,shadow:.15},{id:"grass",name:"Grass",sprite:"grass",width:.9,radius:0,shadow:.3,cover:!0},{id:"grass_cut",name:"Cut grass",sprite:"grass_cut",width:.9,radius:0,shadow:.15,cover:!0},{id:"flowers",name:"Flowers",sprite:"flowers",width:.7,radius:0,shadow:0,cover:!0},{id:"reeds",name:"Reeds",sprite:"reeds",width:.9,radius:0,shadow:.25},{id:"reeds_cut",name:"Cut reeds",sprite:"reeds_cut",width:.9,radius:0,shadow:.15},{id:"tree_young",name:"Young tree",sprite:"tree",width:1.5,radius:.2,shadow:.55,spacing:1.8},{id:"pine_young",name:"Young pine",sprite:"pine",width:1.3,radius:.18,shadow:.5,spacing:1.7},{id:"sapling_planted",name:"Sapling",sprite:"sapling_planted",width:.7,radius:0,shadow:.2,spacing:1.8},{id:"pinecone_planted",name:"Pine sprout",sprite:"pinecone_planted",width:.6,radius:0,shadow:.2,spacing:1.7},{id:"log_fallen",name:"Fallen tree",sprite:"log_fallen",width:2.4,radius:.4,shadow:.9,spacing:1.8},{id:"stump",name:"Stump",sprite:"stump",width:.9,radius:.3,shadow:.45,spacing:1.3},{id:"workbench",name:"Workbench",sprite:"workbench",width:1.7,radius:.5,shadow:.8,spacing:1.5,station:!0},{id:"workbench_2",name:"Workbench II",sprite:"workbench_2",width:1.9,radius:.55,shadow:.9,spacing:1.6,station:!0},{id:"tool_maker",name:"Tool maker",sprite:"tool_maker",width:1.8,radius:.55,shadow:.85,spacing:1.6,station:!0},{id:"chest",name:"Chest",sprite:"chest",width:1.3,radius:.45,shadow:.6,spacing:1.2,chest:15},{id:"crag",name:"Crag",sprite:"crag",width:2.6,radius:.85,shadow:1.2,spacing:2.6},{id:"crag_empty",name:"Crag",sprite:"crag_empty",width:2.6,radius:.85,shadow:1.2,spacing:2.6},{id:"crag_falling",name:"Crag",sprite:"crag_empty",width:2.6,radius:.85,shadow:1.2,spacing:2.6},{id:"boulder_chipped",name:"Chipped boulder",sprite:"boulder",width:1.05,radius:.4,shadow:.55,spacing:1.8},{id:"vein_copper_mined",name:"Mined copper vein",sprite:"vein_copper_mined",width:1.6,radius:.6,shadow:.8,spacing:1.8},{id:"vein_iron_mined",name:"Mined iron vein",sprite:"vein_iron_mined",width:1.7,radius:.6,shadow:.85,spacing:1.8},{id:"furnace",name:"Furnace",sprite:"furnace",width:1.7,radius:.55,shadow:.8,spacing:1.6,station:!0,light:4},{id:"vein_copper",name:"Copper vein",sprite:"vein_copper",width:1.6,radius:.6,shadow:.8,spacing:1.8},{id:"vein_iron",name:"Iron vein",sprite:"vein_iron",width:1.7,radius:.6,shadow:.85,spacing:1.8},{id:"mine_entrance",name:"Cave",sprite:"mine_entrance",width:3.8,radius:1.25,shadow:1.6,spacing:3.2,portal:"enter"},{id:"mine_exit",name:"Way out",sprite:"mine_exit",width:1.1,radius:.3,shadow:.3,portal:"out"},{id:"mine_up",name:"Ladder",sprite:"mine_up",width:.8,radius:.25,shadow:.3,portal:"up"},{id:"mine_hole",name:"Hole",sprite:"mine_hole",width:1.5,radius:.35,shadow:0,portal:"down"},{id:"boulder_hole",name:"Boulder",sprite:"boulder",width:1.6,radius:.6,shadow:.8,spacing:1.8},{id:"mine_wall",name:"Rock wall",sprite:"mine_wall",width:1.45,radius:.5,shadow:0,inert:!0},{id:"wall_mined",name:"Rock wall",sprite:"mine_wall",width:1.45,radius:.5,shadow:0,inert:!0},{id:"wall_copper",name:"Copper vein",sprite:"wall_copper",width:1.45,radius:.5,shadow:0},{id:"wall_iron",name:"Iron vein",sprite:"wall_iron",width:1.45,radius:.5,shadow:0},{id:"wall_gold",name:"Gold vein",sprite:"wall_gold",width:1.45,radius:.5,shadow:0},{id:"fence",name:"Wooden fence",sprite:"fence",width:1.15,radius:.35,shadow:.2,structure:"fence"},{id:"fence_gate",name:"Gate",sprite:"fence_gate",width:1.2,radius:.4,shadow:.2,structure:"gate"},{id:"fence_gate_open",name:"Gate",sprite:"fence_gate_open",width:1.2,radius:0,shadow:.2,structure:"gate"},{id:"stone_wall",name:"Stone wall",sprite:"stone_wall",width:1.25,radius:.48,shadow:.45,structure:"wall"},{id:"lantern",name:"Lantern",sprite:"lantern",width:.75,radius:.2,shadow:.25,light:5},{id:"flower_bed",name:"Flower bed",sprite:"flower_bed",width:1.3,radius:.4,shadow:.3,structure:"planter"},{id:"pressure_plate",name:"Pressure plate",sprite:"pressure_plate",width:.8,radius:0,shadow:.1,structure:"plate"},{id:"bench",name:"Bench",sprite:"bench",width:1.4,radius:.4,shadow:.3,structure:"bench"},{id:"palisade",name:"Palisade",sprite:"palisade",width:1.2,radius:.42,shadow:.4,structure:"palisade"},{id:"battlement_wall",name:"Battlement wall",sprite:"battlement_wall",width:1.25,radius:.48,shadow:.5,structure:"battlement"},{id:"timber_wall",name:"Timber wall",sprite:"timber_wall",width:1.25,radius:.48,shadow:.5,structure:"timber"},{id:"tower",name:"Tower",sprite:"tower",width:1.3,radius:.55,shadow:.7,structure:"tower"},{id:"window",name:"Window",sprite:"window",width:1.25,radius:.48,shadow:.5,structure:"window"},{id:"anvil",name:"Anvil",sprite:"anvil",width:1.3,radius:.45,shadow:.6,spacing:1.4,station:!0},{id:"loom",name:"Loom",sprite:"loom",width:1.6,radius:.5,shadow:.7,spacing:1.4,station:!0},{id:"tannery",name:"Tannery",sprite:"tannery",width:1.7,radius:.5,shadow:.7,spacing:1.4,station:!0},{id:"mason_table",name:"Mason's table",sprite:"mason_table",width:1.6,radius:.5,shadow:.7,spacing:1.4,station:!0},{id:"armor_stand",name:"Slime armour",sprite:"armor_stand",width:1.25,radius:.32,shadow:.4},{id:"farmland",name:"Tilled soil",sprite:"farmland",width:1.05,radius:0,shadow:0},{id:"farmland_wet",name:"Watered soil",sprite:"farmland_wet",width:1.05,radius:0,shadow:0},{id:"wheat_1",name:"Wheat sprouts",sprite:"wheat_1",width:1.05,radius:0,shadow:.05},{id:"wheat_1_wet",name:"Wheat sprouts",sprite:"wheat_1_wet",width:1.05,radius:0,shadow:.05},{id:"wheat_2",name:"Young wheat",sprite:"wheat_2",width:1.05,radius:0,shadow:.1},{id:"wheat_2_wet",name:"Young wheat",sprite:"wheat_2_wet",width:1.05,radius:0,shadow:.1},{id:"wheat_ripe",name:"Ripe wheat",sprite:"wheat_ripe",width:1.1,radius:0,shadow:.15},{id:"wheat_stubble",name:"Stubble",sprite:"wheat_stubble",width:1.05,radius:0,shadow:0},{id:"well",name:"Well",sprite:"well",width:1.7,radius:.55,shadow:.7,spacing:1.4},{id:"scarecrow",name:"Scarecrow",sprite:"scarecrow",width:1.2,radius:.2,shadow:.3},{id:"wheelbarrow",name:"Wheelbarrow",sprite:"wheelbarrow",width:1.2,radius:.35,shadow:.3,chest:8},{id:"market_stall",name:"Market stall",sprite:"market_stall",width:1.6,radius:.45,shadow:.5,structure:"stall",chest:8},{id:"statue",name:"Statue",sprite:"statue",width:1.3,radius:.45,shadow:.6},{id:"fountain",name:"Fountain",sprite:"fountain",width:2,radius:.7,shadow:.6,spacing:1.4},{id:"table",name:"Table",sprite:"table",width:1.2,radius:.42,shadow:.3,structure:"table"},{id:"stool",name:"Stool",sprite:"stool",width:.6,radius:.2,shadow:.2,structure:"stool"},{id:"bookshelf",name:"Bookshelf",sprite:"bookshelf",width:1.1,radius:.4,shadow:.4,structure:"bookshelf"},{id:"crate",name:"Crate",sprite:"crate",width:.9,radius:.36,shadow:.3,structure:"crate",chest:8},{id:"straw_bed",name:"Straw bed",sprite:"straw_bed",width:1.1,radius:.36,shadow:.2,structure:"bed",bed:!0},{id:"canopy_bed",name:"Canopy bed",sprite:"canopy_bed",width:1.3,radius:.42,shadow:.4,structure:"canopy_bed",bed:!0},{id:"barrel",name:"Barrel",sprite:"barrel",width:.8,radius:.32,shadow:.35,chest:8},{id:"candelabra",name:"Candelabra",sprite:"candelabra",width:.6,radius:.18,shadow:.15,light:4.5,glow:"candelabra_glow"},{id:"wall_torch",name:"Wall torch",sprite:"wall_torch",width:.5,radius:0,shadow:0,light:5.5,wallMount:!0,glow:"wall_torch_glow"},{id:"fireplace_big",name:"Fireplace",sprite:"fireplace",width:1.7,radius:.5,shadow:.6,light:8,lightCore:3,flame:.75,burns:!0,fire:"fireplace"},{id:"fireplace",name:"Fireplace",sprite:"fireplace",width:1.7,radius:.5,shadow:.6,light:7,flame:.6,burns:!0,fire:"fireplace"},{id:"fireplace_low",name:"Fireplace",sprite:"fireplace",width:1.7,radius:.5,shadow:.6,light:4.5,flame:.35,burns:!0,fire:"fireplace"},{id:"fireplace_out",name:"Cold fireplace",sprite:"fireplace_out",width:1.7,radius:.5,shadow:.6,fire:"fireplace"},{id:"window_open",name:"Window",sprite:"window",width:1.25,radius:.48,shadow:.5,structure:"window"},{id:"vein_gold",name:"Gold vein",sprite:"vein_gold",width:1.7,radius:.6,shadow:.85,spacing:1.8},{id:"vein_crystal",name:"Crystal vein",sprite:"vein_crystal",width:1.6,radius:.6,shadow:.8,spacing:1.8}];for(const n of Xl)for(const e of oa)Rn.push({id:Pr(n,e),name:"Banner",sprite:Pr(n,e),width:1.1,radius:.15,shadow:.2});Rn.push({id:"festive_table",name:"Festive table",sprite:"festive_table",width:2.1,radius:.55,shadow:.8,spacing:1.6,station:!0});for(const n of Bh)Rn.push({id:Qa(n),name:"Christmas tree",sprite:Qa(n),width:1.9,radius:.4,shadow:.8,spacing:1.4,light:n&Wo?4.5:n&Go?3.5:void 0,holds:sa.filter((e,t)=>n&1<<t).map(e=>e.item),glow:n&(Wo|Go)?`${Qa(n)}_glow`:void 0,decor:{kind:"tree",mask:n}});const nb=Rn.find(n=>n.id==="pine");for(const n of Bh.slice(1))Rn.push({...nb,id:ec(n),sprite:ec(n),light:n&Wo?4.5:n&Go?3.5:void 0,holds:sa.filter((e,t)=>n&1<<t).map(e=>e.item),glow:n&(Wo|Go)?`${ec(n)}_glow`:void 0,decor:{kind:"pine",mask:n}});Rn.push({id:"gift_box",name:"Gift box",sprite:"gift_box",width:.85,radius:.28,shadow:.3,chest:5});Rn.push({id:"present",name:"Present",sprite:"present",width:.75,radius:.25,shadow:.3});Rn.push({id:"candy_cane",name:"Candy cane",sprite:"candy_cane",width:.5,radius:.12,shadow:.2});for(const n of Object.values(zh))Rn.push({id:rb(n.id),name:n.name,sprite:n.icon,width:.55,radius:0,shadow:.22,drop:n.id});for(const n of Object.values(zh))n.bag&&n.iconFull&&Rn.push({id:ib(n.id),name:n.name,sprite:n.iconFull,width:.75,radius:0,shadow:.3,bagFull:n.id});function ib(n){return`full_${n}`}function rb(n){return`drop_${n}`}const il=Object.fromEntries(Rn.map(n=>[n.id,n]));var wt=(n=>(n[n.Water=0]="Water",n[n.Sand=1]="Sand",n[n.Grass=2]="Grass",n[n.Forest=3]="Forest",n[n.Rocky=4]="Rocky",n[n.MineFloor=5]="MineFloor",n[n.MineRock=6]="MineRock",n))(wt||{}),nn=(n=>(n[n.None=0]="None",n[n.Wood=1]="Wood",n[n.Cobble=2]="Cobble",n))(nn||{});function sb(n,e,t,i){const r=t-(n+.5),s=i-(e+.5);return Math.abs(r)>Math.abs(s)?r>0?1:3:s>=0?0:2}class ob{constructor(e,t){Z(this,"ground");Z(this,"objects");Z(this,"floor");Z(this,"roof");Z(this,"mineFloor");this.size=e,this.seed=t,this.ground=new Uint8Array(e*e),this.objects=new Array(e*e).fill(null),this.floor=new Uint8Array(e*e),this.roof=new Uint8Array(e*e)}inBounds(e,t){return e>=0&&t>=0&&e<this.size&&t<this.size}groundAt(e,t){return this.inBounds(e,t)?this.ground[t*this.size+e]:0}walkable(e,t){if(!this.inBounds(e,t))return!1;const i=this.ground[t*this.size+e];return i!==0&&i!==6}objectAt(e,t){return this.inBounds(e,t)?this.objects[t*this.size+e]:null}place(e,t,i,r=Math.random){const s=il[e];if(!s)throw new Error(`unknown object: ${e}`);const a=s.radius>0?.2:.35,o={def:s,tx:t,tz:i,x:t+.5+(r()-.5)*a,z:i+.5+(r()-.5)*a,scale:.88+r()*.24,flip:r()<.5};return this.objects[i*this.size+t]=o,o}replace(e,t){const i=e.tz*this.size+e.tx;if(this.objects[i]!==e)return null;if(t===null)return this.objects[i]=null,null;const r=il[t];if(!r)throw new Error(`unknown object: ${t}`);const s={...e,def:r};return this.objects[i]=s,s}crowded(e,t,i,r){if(i<=0)return null;const s=2,a=Math.floor(e),o=Math.floor(t);for(let c=-s;c<=s;c++)for(let l=-s;l<=s;l++){const f=this.objectAt(a+l,o+c);if(!f||f===r||!f.def.spacing)continue;const u=Math.max(i,f.def.spacing);if((f.x-e)**2+(f.z-t)**2<u*u)return f}return null}nearestTile(e,t,i,r){const s=Math.floor(e),a=Math.floor(t);let o=null,c=1/0;for(let l=-i;l<=i;l++)for(let f=-i;f<=i;f++){const u=s+f,h=a+l,d=(u+.5-e)**2+(h+.5-t)**2;d<c&&r(u,h)&&(c=d,o=[u,h])}return o}get spawn(){return{x:this.size/2+.5,z:this.size/2+.5}}}function ab(n,e){const t=new ob(n,e),i=Wl(e),r=n/2;for(let s=0;s<n;s++)for(let a=0;a<n;a++){const o=a-r,c=s-r,l=Math.hypot(o,c)/r,f=Ka(a/28,s/28,e)-Math.max(0,l-.72)*2.2,u=Ka(a/22,s/22,e+77),h=Ka(a/18,s/18,e+155)+l*.35;let d;f<.3?d=0:f<.34?d=1:h>.78&&l>.18?d=4:u>.55&&l>.1?d=3:d=2,l<.05&&(d=2),t.ground[s*n+a]=d}for(let s=0;s<n;s++)for(let a=0;a<n;a++){const o=t.ground[s*n+a],c=Math.hypot(a-r,s-r)/r;if(c<.03)continue;const l=jn(a,s,e+999);let f=null;switch(o){case 2:l<.02?f="tree":l<.04?f="twig_bush":l<.05?f="berry_bush":l<.06?f="stones":l<.11?f="grass":l<.14&&(f="flowers");break;case 3:l<.16?f="tree":l<.26?f="pine":l<.3?f="twig_bush":l<.32?f="berry_bush":l<.36&&(f="grass");break;case 4:l<.008?f="crag":l<.07?f="boulder":l<.1?f="stones":l<.125&&(f=cb(c));break;case 1:l<.05?f="reeds":l<.07&&(f="stones");break}if(!f)continue;const u=il[f].spacing??0;u>0&&t.crowded(a+.5,s+.5,u)||t.place(f,a,s,i)}return lb(t),t}function cb(n){return n<.4?"vein_copper":n<.6?"vein_iron":n<.75?"vein_gold":"vein_crystal"}function lb(n,e){const t=n.size/2;let i=null,r=1/0;for(let s=2;s<n.size-2;s++)for(let a=2;a<n.size-2;a++){let o;if(n.groundAt(a,s)!==4||(o=Math.hypot(a-t,s-t),o<18)||o>=r)continue;let c=!0;for(let l=-2;l<=3&&c;l++)for(let f=-2;f<=2;f++){const u=n.objectAt(a+f,s+l);(!n.walkable(a+f,s+l)||u&&(u.def.drop||u.def.station||u.def.chest||u.def.burns||u.kit||u.contents))&&(c=!1)}c&&([i,r]=[[a,s],o])}return i?fb(n,"mine_entrance",i[0],i[1]):null}function fb(n,e,t,i){for(let r=-2;r<=3;r++)for(let s=-2;s<=2;s++)n.inBounds(t+s,i+r)&&(n.objects[(i+r)*n.size+t+s]=null);return n.place(e,t,i,()=>.5)}const Pn=128;function rl(n,e,t=Pn){const i=t/Pn;if(n.save(),n.scale(i,i),n.beginPath(),n.rect(0,0,Pn,Pn),n.clip(),e===nn.Wood){const r=["#a4784a","#9a6f43","#ab7f50"];for(let s=0;s<3;s++){const a=s*43;n.fillStyle=r[s],n.fillRect(0,a,Pn,43),n.fillStyle="rgba(255,230,180,0.12)",n.fillRect(0,a+3,Pn,6),n.strokeStyle="rgba(70,45,25,0.35)",n.lineWidth=1.5;for(const c of[14,26,34])n.beginPath(),n.moveTo(0,a+c),n.bezierCurveTo(40,a+c-3,80,a+c+3,Pn,a+c),n.stroke();n.fillStyle="#4a3220",n.fillRect(0,a,Pn,3);const o=[40,96,12][s];n.fillRect(o,a,3,43),n.fillStyle="#3a281a";for(const c of[o-7,o+9])n.beginPath(),n.arc(c,a+12,2.2,0,Math.PI*2),n.arc(c,a+32,2.2,0,Math.PI*2),n.fill()}}else{n.fillStyle="#6b6459",n.fillRect(0,0,Pn,Pn);const r=[[20,18,22,16,"#9a9385"],[62,16,20,15,"#a39c8e"],[104,20,22,17,"#938c7f"],[0,54,18,16,"#9d9688"],[41,52,21,16,"#958e81"],[84,56,20,15,"#a19a8c"],[128,54,18,16,"#9d9688"],[22,92,21,17,"#a09a8c"],[64,94,20,16,"#968f82"],[106,90,21,17,"#9c9587"],[20,128,22,16,"#9a9385"],[62,128,20,15,"#a39c8e"],[104,128,22,17,"#938c7f"],[20,0,22,16,"#9a9385"],[62,0,20,15,"#a39c8e"],[104,0,22,17,"#938c7f"]];for(const[s,a,o,c,l]of r)n.fillStyle="#4f4941",n.beginPath(),n.ellipse(s,a+2,o,c,0,0,Math.PI*2),n.fill(),n.fillStyle=l,n.beginPath(),n.ellipse(s,a,o-2,c-2,0,0,Math.PI*2),n.fill(),n.fillStyle="rgba(255,250,235,0.18)",n.beginPath(),n.ellipse(s-o*.25,a-c*.3,o*.45,c*.35,0,0,Math.PI*2),n.fill()}n.restore()}const br="#2b2118",Co=5,hs={axe:"#c4473a",pickaxe:"#3f7fc4"};function me(n,e,t,i,r,s){n.fillStyle=s,n.beginPath(),n.ellipse(e,t,i,r,0,0,Math.PI*2),n.fill()}function ne(n,e,t){n.fillStyle=t,n.beginPath(),n.moveTo(e[0],e[1]);for(let i=2;i<e.length;i+=2)n.lineTo(e[i],e[i+1]);n.closePath(),n.fill()}function te(n,e,t,i){n.strokeStyle=t,n.lineWidth=i,n.lineCap="round",n.lineJoin="round",n.beginPath(),n.moveTo(e[0],e[1]);for(let r=2;r<e.length;r+=2)n.lineTo(e[r],e[r+1]);n.stroke()}function ct(n,e,t,i,r,s,a,o){const c=e-i/2,l=e+i/2,f=t-r;ne(n,[c,t,c+i*.06,t-r*.55,c+i*.3,f,l-i*.25,f+r*.05,l,t-r*.45,l-i*.04,t],s),ne(n,[c+i*.3,f,l-i*.25,f+r*.05,e+i*.05,t-r*.5,c+i*.18,t-r*.55],a),ne(n,[l-i*.25,f+r*.05,l,t-r*.45,l-i*.04,t,e+i*.1,t,e+i*.05,t-r*.5],o)}function xs(n,e,t,i){for(const[r,s]of e)ne(n,[r,s-9,r+7,s,r,s+8,r-7,s],t),ne(n,[r,s-9,r+7,s,r,s-1],i)}const rs={peak:[92,52],foot:[112,228]};function Wu(n,e,t,i){const r=e/2,s=t-2,a=[r-80,s,r-70,s-50,r-52,s-92,r-40,s-120,r-22,s-158,r-8,s-172,r+12,s-170,r+26,s-148,r+40,s-118,r+56,s-84,r+70,s-44,r+82,s];ne(n,a,"#7d766b"),ne(n,[r-80,s,r-70,s-50,r-52,s-92,r-40,s-120,r-22,s-158,r-8,s-172,r-2,s-120,r-18,s-70,r-30,s],"#9b9488"),ne(n,[r+12,s-170,r+26,s-148,r+40,s-118,r+56,s-84,r+70,s-44,r+82,s,r+30,s,r+22,s-60,r+10,s-120],"#5f594f"),te(n,[r-30,s-100,r-18,s-86,r-22,s-64],"#5b554d",3),te(n,[r+18,s-140,r+30,s-112],"#4b463f",3),te(n,[r-50,s-40,r-36,s-30],"#5b554d",3);for(const o of[-72,-58,64,76])ne(n,[r+o-5,s,r+o,s-14,r+o+5,s],"#7d8f3e");if(ct(n,rs.peak[0],rs.peak[1],54,36,"#9a9386","#b8b1a4","#787166"),i){const[o,c]=rs.foot,l=68,f=46;n.save(),n.translate(o,c),n.scale(1.1,1.12),n.translate(-o,-c),ct(n,o,c,l,f,"#2a2420","#2a2420","#2a2420"),n.restore(),ct(n,o,c,l,f,"#9a9386","#b8b1a4","#787166")}else ct(n,rs.foot[0]-14,s,14,9,"#857e72","#a19a8d","#68625a"),ct(n,rs.foot[0]+12,s,10,7,"#857e72","#a19a8d","#68625a")}function Xu(n,e){n.save(),n.filter="sepia(1) saturate(1.6) hue-rotate(-12deg) brightness(0.72)",e(),n.restore()}function ss(n,e,t,i,r){const s=(a,o)=>{n.fillStyle=o,n.beginPath(),n.moveTo(e-i*a,t),n.bezierCurveTo(e-i*a*1.1,t-r*a*.5,e-i*a*.2,t-r*a*.6,e,t-r*a),n.bezierCurveTo(e+i*a*.3,t-r*a*.55,e+i*a*1.1,t-r*a*.45,e+i*a,t),n.quadraticCurveTo(e,t+r*.12*a,e-i*a,t),n.fill()};s(1,"#e8662a"),s(.68,"#f6b73c"),s(.36,"#fff1b8")}function tc(n,e,t,i){const r=e/2,s=t-18;me(n,r,s,52,16,i?"#4a3a30":"#6b6560");for(const[l,f]of[[-40,-6],[-20,-13],[4,-15],[28,-12],[46,-4]])ct(n,r+l,s+f,24,16,"#8d867a","#aea79a","#6e685f");const a=i?"#7f5a38":"#3b302a",o=i?"#c79a62":"#5a4a40";te(n,[r-34,s+2,r+22,s-18],a,12),te(n,[r+34,s+2,r-22,s-18],a,12),me(n,r-34,s+2,6,6,o),me(n,r+34,s+2,6,6,o);const c=i?"#f08a2e":"#d9772f";for(const[l,f]of[[-10,-4],[6,-8],[14,0],[-2,2]])me(n,r+l,s+f,i?5:3.5,i?3.5:2.5,c);if(i)for(const[l,f]of[[-6,-2],[8,-4]])me(n,r+l,s+f,2.5,1.5,"#ffe08a");for(const[l,f]of[[-50,6],[-26,12],[0,14],[26,12],[50,6]])ct(n,r+l,s+f,26,17,"#8d867a","#aea79a","#6e685f")}function ub(n,e,t){const i=e/2,r=t-2;ne(n,[i-125,r,i-116,r-50,i-96,r-104,i-70,r-150,i-44,r-172,i-18,r-160,i+4,r-182,i+30,r-206,i+58,r-196,i+84,r-150,i+104,r-100,i+120,r-46,i+128,r],"#7a7368"),ne(n,[i-125,r,i-116,r-50,i-96,r-104,i-70,r-150,i-44,r-172,i-40,r-120,i-62,r-60,i-74,r],"#9b9488"),ne(n,[i+4,r-182,i+30,r-206,i+22,r-150,i+4,r-120],"#948d81"),ne(n,[i+58,r-196,i+84,r-150,i+104,r-100,i+120,r-46,i+128,r,i+70,r,i+64,r-80,i+50,r-150],"#5c564c"),te(n,[i-84,r-120,i-66,r-96,i-72,r-70],"#5b554d",3),te(n,[i+70,r-160,i+84,r-126],"#4b463f",3),te(n,[i+12,r-160,i+26,r-140],"#5b554d",3),n.fillStyle="#16110e",n.beginPath(),n.moveTo(i-46,r),n.lineTo(i-46,r-58),n.quadraticCurveTo(i-44,r-104,i,r-106),n.quadraticCurveTo(i+44,r-104,i+46,r-58),n.lineTo(i+46,r),n.closePath(),n.fill(),me(n,i,r-4,34,8,"#2a211b");const s="#8a6440",a="#b48756";ne(n,[i-50,r,i-50,r-80,i-40,r-82,i-40,r],s),ne(n,[i+40,r,i+40,r-82,i+50,r-80,i+50,r],s),te(n,[i-47,r-4,i-47,r-76],a,2),te(n,[i+43,r-4,i+43,r-76],a,2),ne(n,[i-58,r-78,i+58,r-82,i+58,r-92,i-58,r-88],s),te(n,[i-54,r-86,i+54,r-89],a,2),ct(n,i-70,r,30,18,"#8d867a","#a8a194","#6e685f"),ct(n,i+72,r,24,15,"#857e72","#a19a8d","#68625a");for(const o of[-112,-96,96,114])ne(n,[i+o-5,r,i+o,r-14,i+o+5,r],"#7d8f3e")}function Hh(n,e,t){const i=t-2;ne(n,[4,i,8,i-t*.5,22,i-t*.82,46,t*.04,78,2,100,t*.14,114,i-t*.55,e-2,i],"#4b453e"),ne(n,[8,i-t*.5,22,i-t*.82,46,t*.04,54,i-t*.45,40,i-20,14,i-10],"#625b52"),ne(n,[78,2,100,t*.14,114,i-t*.55,e-2,i,86,i,80,i-t*.5],"#383430"),te(n,[44,t*.3,54,t*.46,48,t*.6],"#3a352f",3),te(n,[88,t*.22,96,t*.4],"#2e2a26",3),ct(n,e*.26,i,e*.44,t*.3,"#5a534a","#726a5f","#423d36"),ct(n,e*.74,i,e*.42,t*.26,"#544d45","#6c645a","#3e3933")}function nc(n,e){return(t,i,r)=>{Hh(t,i,r),xs(t,[[i*.36,r*.36],[i*.58,r*.22],[i*.64,r*.5],[i*.3,r*.6],[i*.5,r*.72]],n,e)}}const Ei="#9a6f43",Ir="#c49562",bi="#6e4b2c";function $u(n,e,t){const i=t-4;for(const r of[i-46,i-22])ne(n,[4,r,e-4,r-2,e-4,r+9,4,r+11],Ei),te(n,[8,r+3,e-8,r+1],Ir,2);for(const r of[14,e-14])ne(n,[r-7,i,r-7,18,r,8,r+7,18,r+7,i],bi),te(n,[r-3,i-2,r-3,18],Ei,3)}function qu(n,e,t,i){const r=t-4;for(const s of[8,e-8])ne(n,[s-7,r,s-7,10,s,2,s+7,10,s+7,r],bi),te(n,[s-3,r-2,s-3,12],Ei,3);if(i)ne(n,[16,r-6,30,r-2,30,24,16,20],Ei),te(n,[20,r-8,20,24],Ir,2);else{ne(n,[16,r-6,e-16,r-6,e-16,22,16,22],Ei);for(let s=30;s<e-18;s+=16)te(n,[s,r-8,s,24],bi,2);te(n,[18,26,e-18,r-10],bi,5),te(n,[18,30,e-18,30],Ir,2),me(n,e-24,t*.55,3,3,"#3a2a1c")}}function db(n,e,t){const i=t-2,r=[[i,[0,34,70,104]],[i-26,[-14,20,54,90]],[i-52,[0,34,70,104]]];for(const[s,a]of r)for(const o of a){const c=Math.max(2,o+2),l=Math.min(e-2,o+34);l-c<8||ct(n,(c+l)/2,s,l-c,28,"#8d867a","#a8a194","#6e685f")}ne(n,[0,i-78,e,i-80,e-2,i-68,2,i-66],"#9c9588"),te(n,[4,i-76,e-4,i-78],"#bdb6a8",3)}function ze(n,e){As[n]||(As[n]=e)}const As={tree:{w:160,h:220,draw(n,e,t){ne(n,[e/2-14,t,e/2-9,t-90,e/2+9,t-90,e/2+15,t],"#6b4a2e"),te(n,[e/2+3,t-8,e/2+4,t-80],"#7f5a38",4),me(n,e/2,t-125,62,52,"#3f6b2f"),me(n,e/2-34,t-105,38,32,"#3a632b"),me(n,e/2+36,t-108,38,32,"#365c28"),me(n,e/2-8,t-158,44,38,"#4d7d36"),me(n,e/2-22,t-150,20,14,"#6a9a47"),me(n,e/2+18,t-128,14,10,"#5f8f40")}},pine:{w:130,h:230,draw(n,e,t){ne(n,[e/2-10,t,e/2-7,t-50,e/2+7,t-50,e/2+10,t],"#5e3f26");const i=[[t-40,58,60,"#2c5232"],[t-85,48,55,"#33603a"],[t-125,38,50,"#3a6c41"],[t-160,26,45,"#447a4a"]];for(const[r,s,a,o]of i)ne(n,[e/2-s,r,e/2,r-a,e/2+s,r],o)}},boulder:{w:150,h:110,draw(n,e,t){ct(n,e/2,t-2,e-14,t-14,"#8a8378","#a49d91","#6c665d"),te(n,[e*.45,t*.35,e*.52,t*.55,e*.48,t*.7],"#5b554d",3)}},crag:{w:170,h:230,draw:(n,e,t)=>Wu(n,e,t,!0)},crag_empty:{w:170,h:230,draw:(n,e,t)=>Wu(n,e,t,!1)},crag_stone:{w:60,h:42,draw(n,e,t){ct(n,e/2,t-2,e-6,t-6,"#9a9386","#b8b1a4","#787166")}},stones:{w:80,h:44,draw(n,e,t){ct(n,e*.32,t-2,34,22,"#8d867a","#a8a194","#6e685f"),ct(n,e*.68,t-2,28,17,"#857e72","#a19a8d","#68625a"),ct(n,e*.52,t-10,18,12,"#958e82","#aea79a","#746e64")}},twig_bush:{w:160,h:125,draw:ku},twig_bush_empty:{w:160,h:125,draw:(n,e,t)=>ku(n,e,t,!0)},berry_bush:{w:150,h:140,draw:zu},berry_bush_empty:{w:150,h:140,draw:(n,e,t)=>zu(n,e,t,!0)},stones_bare:{w:60,h:24,draw(n,e,t){ct(n,e*.35,t-2,14,9,"#8d867a","#a8a194","#6e685f"),ct(n,e*.66,t-2,10,7,"#857e72","#a19a8d","#68625a")}},grass_cut:{w:90,h:70,draw(n,e,t){for(const[i,r]of[[-16,"#7f8f3c"],[-7,"#8c9c45"],[1,"#97a64c"],[9,"#8a9a43"],[16,"#7c8c3a"]])ne(n,[e/2+i-4,t-2,e/2+i*1.2,t-16,e/2+i+4,t-2],r)}},reeds_cut:{w:90,h:100,draw(n,e,t){for(const i of[-12,-4,4,12])te(n,[e/2+i,t-2,e/2+i*1.15,t-20],"#8a8a4a",4)}},sapling_planted:{w:70,h:70,draw(n,e,t){me(n,e/2,t-4,16,5,"#6b4a2e"),te(n,[e/2,t-4,e/2+2,t-44],"#7f5a38",4),me(n,e/2-12,t-34,11,7,"#4d7d36"),me(n,e/2+13,t-42,11,7,"#3f6b2f"),me(n,e/2+2,t-52,10,9,"#5f8f40")}},pinecone_planted:{w:60,h:60,draw(n,e,t){me(n,e/2,t-4,14,5,"#6b4a2e"),te(n,[e/2,t-4,e/2,t-20],"#5e3f26",3),ne(n,[e/2-14,t-14,e/2,t-40,e/2+14,t-14],"#33603a"),ne(n,[e/2-10,t-26,e/2,t-50,e/2+10,t-26],"#447a4a")}},log_fallen:{w:220,h:80,draw(n,e,t){me(n,e-50,t-30,42,26,"#3a632b"),me(n,e-30,t-40,26,20,"#4d7d36"),me(n,e-64,t-44,22,16,"#365c28"),ne(n,[22,t-34,e-70,t-40,e-70,t-12,22,t-8],"#6b4a2e"),te(n,[30,t-26,e-80,t-30],"#7f5a38",4),te(n,[40,t-16,e-90,t-20],"#5a3d25",3),me(n,22,t-21,10,14,"#c9a26a"),me(n,22,t-21,5,7,"#a07a48")}},stump:{w:90,h:64,draw(n,e,t){ne(n,[e/2-28,t-2,e/2-22,t-38,e/2+22,t-38,e/2+28,t-2],"#6b4a2e"),te(n,[e/2-34,t-2,e/2-24,t-10],"#5e3f26",6),te(n,[e/2+34,t-2,e/2+24,t-10],"#5e3f26",6),me(n,e/2,t-38,22,8,"#c9a26a"),n.strokeStyle="#a07a48",n.lineWidth=2,n.beginPath(),n.ellipse(e/2,t-38,12,4,0,0,Math.PI*2),n.stroke()}},workbench:{w:170,h:120,draw(n,e,t){for(const i of[22,e-34])ne(n,[i,t-2,i+4,t-62,i+16,t-62,i+12,t-2],"#5e3f26");te(n,[30,t-26,e-26,t-26],"#6b4a2e",6),ne(n,[8,t-60,e-8,t-60,e-12,t-78,12,t-78],"#8a6340"),ne(n,[8,t-60,e-8,t-60,e-8,t-52,8,t-52],"#6b4a2e"),te(n,[20,t-70,e-60,t-70],"#a07a50",3),ct(n,e-46,t-78,40,26,"#8d867a","#a8a194","#6e685f"),te(n,[36,t-82,70,t-96],"#6b4a2e",5),ne(n,[64,t-104,82,t-96,76,t-86,58,t-94],"#7f5a38"),ne(n,[88,t-80,122,t-84,120,t-90,92,t-88],"#b7b2a8"),te(n,[92,t-80,120,t-83],"#7a756c",2)}},workbench_2:{w:190,h:140,draw(n,e,t){for(const i of[20,e-36])ne(n,[i,t-2,i+4,t-70,i+18,t-70,i+14,t-2],"#6b4a2e"),te(n,[i+1,t-40,i+17,t-46],"#c9a865",4),te(n,[i+1,t-34,i+17,t-40],"#c9a865",4);ne(n,[24,t-18,e-24,t-18,e-24,t-12,24,t-12],"#7f5a38"),ne(n,[6,t-68,e-6,t-68,e-10,t-88,10,t-88],"#b08455"),ne(n,[6,t-68,e-6,t-68,e-6,t-58,6,t-58],"#7f5a38");for(const i of[e/3,2*e/3])te(n,[i,t-88,i-2,t-68],"#7f5a38",2);ne(n,[30,t-88,36,t-132,44,t-132,40,t-88],"#6b4a2e"),ne(n,[e-40,t-88,e-44,t-132,e-36,t-132,e-30,t-88],"#6b4a2e"),te(n,[34,t-124,e-38,t-124],"#6b4a2e",6),te(n,[70,t-124,66,t-98],"#8a6238",4),ne(n,[56,t-104,76,t-102,72,t-94,58,t-96],"#8d867a"),te(n,[110,t-124,112,t-100],"#8a6238",4),ne(n,[100,t-100,112,t-108,124,t-100,112,t-104],"#8d867a"),ct(n,52,t-88,34,22,"#8d867a","#a8a194","#6e685f"),n.strokeStyle="#a9874c",n.lineWidth=6,n.beginPath(),n.ellipse(e-64,t-94,16,8,0,0,Math.PI*2),n.stroke()}},tool_maker:{w:180,h:140,draw(n,e,t){ne(n,[24,t-4,30,t-48,82,t-48,88,t-4],"#6b4a2e"),me(n,56,t-48,28,8,"#c9a26a"),ne(n,[28,t-54,86,t-54,92,t-72,74,t-80,34,t-78,22,t-68],"#8d867a"),ne(n,[74,t-80,92,t-72,86,t-66],"#aea79a"),ne(n,[40,t-82,52,t-92,66,t-92,74,t-86,60,t-88,48,t-86],"#6e685f"),ne(n,[112,t-4,118,t-60,124,t-60,120,t-4],"#6b4a2e"),ne(n,[e-18,t-4,e-24,t-60,e-30,t-60,e-26,t-4],"#6b4a2e"),me(n,(e+94)/2+2,t-70,26,26,"#a8a194"),me(n,(e+94)/2+2,t-70,9,9,"#6e685f"),te(n,[(e+94)/2+2,t-70,(e+94)/2+30,t-92],"#6b4a2e",4),ne(n,[86,t-4,90,t-30,112,t-30,108,t-4],"#7f5a38"),me(n,101,t-30,11,4,"#5f9ad0")}},ui_science:{w:64,h:64,draw(n){n.fillStyle="#8a6340",n.beginPath();for(let e=0;e<16;e++){const t=e/16*Math.PI*2,i=e%2?15:20;n.lineTo(44+Math.cos(t)*i,22+Math.sin(t)*i)}n.closePath(),n.fill(),me(n,44,22,6,6,"#5e3f26"),ne(n,[22,8,32,8,32,26,46,54,8,54,22,26],"#d9e8ef"),ne(n,[16,40,38,40,46,54,8,54],"#5ec27a"),me(n,22,46,3,3,"#9be3ae"),me(n,30,34,2.5,2.5,"#9be3ae"),te(n,[20,8,34,8],"#6b4a2e",4)}},item_sharp_stone:{w:64,h:64,draw(n){ne(n,[10,50,28,10,54,40,40,56],"#8d867a"),ne(n,[28,10,54,40,34,36],"#aea79a"),ne(n,[10,50,28,10,34,36,40,56],"#7a7368"),te(n,[28,12,52,40],"#d8d2c4",2)}},item_stone_pickaxe:{w:64,h:64,draw(n){te(n,[18,60,40,14],"#6b4a2e",7),te(n,[20,56,38,18],"#8a6238",3),ne(n,[8,22,22,10,40,6,58,12,60,18,42,14,26,18,12,28],"#8d867a"),ne(n,[40,6,58,12,60,18,46,12],"#aea79a"),te(n,[32,16,42,20],hs.pickaxe,5),te(n,[30,22,40,26],hs.pickaxe,4)}},item_rope:{w:64,h:64,draw(n){for(const[e,t,i]of[[22,17,"#8a6a3a"],[15,11,"#a9874c"],[8,6,"#8a6a3a"]])n.strokeStyle=i,n.lineWidth=7,n.beginPath(),n.ellipse(32,34,e,t,0,0,Math.PI*2),n.stroke();for(let e=0;e<10;e++){const t=e/10*Math.PI*2;te(n,[32+Math.cos(t)*19,34+Math.sin(t)*14,32+Math.cos(t+.25)*25,34+Math.sin(t+.25)*19],"#c9a865",2)}te(n,[50,44,60,58],"#8a6a3a",6)}},item_plank:{w:64,h:64,draw(n){ne(n,[6,40,46,16,58,24,18,48],"#b08455"),ne(n,[6,40,18,48,18,54,6,46],"#7f5a38"),ne(n,[18,48,58,24,58,30,18,54],"#8f6740"),te(n,[14,40,46,21],"#c99b66",2),te(n,[20,42,50,25],"#9a7047",2)}},item_sturdy_axe:{w:64,h:64,draw:n=>fn(n,"axe",!1)},item_sturdy_axe_m:{w:64,h:64,draw:n=>fn(n,"axe",!0)},item_sturdy_pickaxe:{w:64,h:64,draw:n=>fn(n,"pickaxe",!1)},item_sturdy_pickaxe_m:{w:64,h:64,draw:n=>fn(n,"pickaxe",!0)},item_torch:{w:64,h:64,draw(n){te(n,[18,60,38,22],"#6b4a2e",7),te(n,[20,56,36,25],"#8a6238",3),ne(n,[32,30,44,22,42,14,30,20],"#b8a05a"),ss(n,40,18,13,22)}},fire_flame:{w:120,h:78,draw(n,e,t){const i=t-6;ss(n,e/2-28,i,18,36),ss(n,e/2+28,i,18,40),ss(n,e/2-10,i,22,52),ss(n,e/2+12,i,22,60)}},ember:{w:14,h:14,draw(n,e,t){me(n,e/2,t/2,5,5,"#ffb347"),me(n,e/2,t/2,2.5,2.5,"#fff1b8")}},campfire:{w:150,h:80,draw:(n,e,t)=>tc(n,e,t,1)},campfire_low:{w:150,h:80,draw:(n,e,t)=>tc(n,e,t,.5)},campfire_out:{w:150,h:80,draw:(n,e,t)=>tc(n,e,t,0)},item_hammer:{w:64,h:64,draw(n){te(n,[14,58,40,20],"#6b4a2e",7),te(n,[16,54,38,22],"#8a6238",3),ne(n,[24,14,46,2,60,22,38,36],"#8d867a"),ne(n,[46,2,60,22,54,24,42,8],"#6e685f"),ne(n,[24,14,46,2,42,8,28,18],"#aea79a"),te(n,[34,18,46,28],"#b48a58",5),te(n,[30,24,42,33],"#b48a58",4)}},item_shovel:{w:64,h:64,draw(n){te(n,[44,8,26,40],"#6b4a2e",7),te(n,[42,11,28,36],"#8a6238",3),te(n,[37,4,52,12],"#6b4a2e",6),ne(n,[20,34,34,42,26,60,8,54],"#8d867a"),ne(n,[20,34,34,42,30,46,18,39],"#aea79a"),te(n,[22,36,32,42],"#b48a58",5)}},item_grass_tuft:{w:64,h:64,draw(n){te(n,[24,52,20,60],"#8a6238",2),te(n,[34,54,36,62],"#8a6238",2),te(n,[42,52,48,59],"#8a6238",2),me(n,32,48,20,9,"#6b4a2e"),me(n,30,46,14,5,"#7f5a38");for(const[e,t,i,r]of[[-10,-20,12,"#7f8f3c"],[-4,-8,4,"#8c9c45"],[1,3,2,"#97a64c"],[5,13,8,"#8a9a43"],[10,22,16,"#7c8c3a"]])ne(n,[32+e-4,46,32+t,i,32+e+4,46],r)}},item_flower_tuft:{w:64,h:64,draw(n){te(n,[24,52,20,60],"#8a6238",2),te(n,[40,53,44,61],"#8a6238",2),me(n,32,48,20,9,"#6b4a2e"),me(n,30,46,14,5,"#7f5a38");for(const[e,t,i]of[[-12,22,"#e9d36b"],[2,12,"#d9735c"],[14,24,"#e8e3d6"]])te(n,[32+e,46,32+e,t],"#5b7a33",3),me(n,32+e,t,7,7,i),me(n,32+e,t,2.5,2.5,"#6b4a2e")}},item_stone_axe:{w:64,h:64,draw(n){te(n,[16,58,42,12],"#6b4a2e",7),te(n,[18,54,40,16],"#8a6238",3),ne(n,[30,8,52,4,58,26,40,30],"#8d867a"),ne(n,[52,4,58,26,50,22],"#aea79a"),te(n,[34,22,46,16],hs.axe,5),te(n,[36,28,48,22],hs.axe,4)}},item_log:{w:64,h:64,draw(n){ne(n,[8,26,46,14,54,40,16,52],"#6b4a2e"),te(n,[14,34,48,24],"#7f5a38",3),me(n,50,27,9,13,"#c9a26a"),me(n,50,27,4,6,"#a07a48")}},item_sapling:{w:64,h:64,draw(n){te(n,[32,60,32,24],"#7f5a38",4),te(n,[32,60,24,56],"#6b4a2e",3),te(n,[32,60,40,57],"#6b4a2e",3),me(n,21,28,11,7,"#4d7d36"),me(n,43,22,11,7,"#3f6b2f"),me(n,32,13,10,9,"#5f8f40")}},item_twine:{w:64,h:64,draw(n){n.strokeStyle="#a99a4e",n.lineWidth=6,n.beginPath(),n.ellipse(32,34,20,16,0,0,Math.PI*2),n.stroke(),n.strokeStyle="#c4b366",n.lineWidth=3,n.beginPath(),n.ellipse(32,34,13,10,0,0,Math.PI*2),n.stroke(),te(n,[44,46,56,58],"#a99a4e",5)}},item_leather_bag:{w:64,h:64,draw:(n,e,t)=>Xu(n,()=>As.item_fiber_bag.draw(n,e,t))},item_leather_bag_full:{w:64,h:64,draw:(n,e,t)=>Xu(n,()=>As.item_fiber_bag_full.draw(n,e,t))},chest:{w:130,h:110,draw(n,e,t){const r=e-10,s=t-4,a=44;ne(n,[10,a,r,a,r-2,s,12,s],"#9b6b3f");for(const o of[a+18,a+38])te(n,[12,o,r-2,o],"#7f5532",3);n.fillStyle="#b07a48",n.beginPath(),n.moveTo(8,a+4),n.bezierCurveTo(10,6,r,6,r+2,a+4),n.closePath(),n.fill(),te(n,[14,a-10,r-4,a-10],"#c9935e",3),ne(n,[8,a,r+2,a,r+2,a+7,8,a+7],"#7f5532");for(const o of[28,r-24])ne(n,[o,a-26,o+7,a-27,o+7,s,o,s],"#5d6878"),me(n,o+3.5,a+20,2,2,"#a9b6c6"),me(n,o+3.5,a+44,2,2,"#a9b6c6");ne(n,[e/2-9,a-4,e/2+9,a-4,e/2+9,a+16,e/2-9,a+16],"#d8b237"),me(n,e/2,a+6,3,3.5,"#3b302a")}},item_fiber_bag:{w:64,h:64,draw(n){n.strokeStyle="#7d7034",n.lineWidth=5,n.beginPath(),n.moveTo(14,40),n.bezierCurveTo(10,22,30,18,34,34),n.stroke(),ne(n,[8,40,56,38,58,54,50,58,14,58,6,52],"#a99a4e");for(let e=44;e<57;e+=6)te(n,[10,e,54,e-1],"#8a7d3c",2);for(let e=16;e<52;e+=9)te(n,[e,40,e-1,57],"#c4b366",2);ne(n,[8,40,56,38,50,46,14,47],"#8a7d3c")}},item_fiber_bag_full:{w:64,h:64,draw(n){n.strokeStyle="#7d7034",n.lineWidth=5,n.beginPath(),n.arc(32,22,15,Math.PI,Math.PI*2),n.stroke(),te(n,[24,26,18,8],"#6b4a2e",5),me(n,40,20,7,7,"#c23552"),me(n,31,19,6,5,"#8a8f96"),me(n,32,44,25,18,"#a99a4e");for(const e of[38,45,52])te(n,[10,e,54,e],"#8a7d3c",2);for(let e=16;e<50;e+=8)te(n,[e,28,e+(e-32)*.15,60],"#c4b366",2);ne(n,[12,24,52,24,48,32,16,32],"#8a7d3c")}},item_pinecone:{w:64,h:64,draw(n){me(n,32,36,16,22,"#6b4a2e");for(const[e,t]of[[22,10],[30,14],[38,15],[46,12]])for(let i=-t;i<=t;i+=8)me(n,32+i,e,4.5,3.5,"#8a6238");te(n,[32,14,32,6],"#5e3f26",3)}},item_twig:{w:64,h:64,draw(n){te(n,[10,54,34,30,54,10],"#6b4a2e",7),te(n,[30,34,22,14],"#6b4a2e",5),te(n,[44,20,54,10],"#b48a58",5),te(n,[12,52,32,32],"#8a6238",3)}},item_berries:{w:64,h:64,draw(n){te(n,[32,8,30,20],"#5b7a33",3);for(const[e,t]of[[22,34],[40,32],[30,48],[44,48],[18,50]])me(n,e,t,10,10,"#8e1f35"),me(n,e-1.5,t-1.5,7.5,7.5,"#c23552"),me(n,e-4,t-4,2.6,2.2,"#f3a0ae")}},item_stone:{w:64,h:64,draw(n){ct(n,32,54,50,36,"#8d867a","#a8a194","#6e685f")}},item_cut_grass:{w:64,h:64,draw(n){for(const[e,t,i]of[[26,12,"#7f8f3c"],[30,26,"#97a64c"],[34,40,"#8c9c45"],[38,54,"#7c8c3a"]])ne(n,[e-4,58,t,6,e+4,58],i);te(n,[22,40,42,40],"#b48a58",5)}},item_reed:{w:64,h:64,draw(n){for(const[e,t]of[[26,16],[32,32],[38,48]])te(n,[e,60,t,14],"#8a8a4a",5),me(n,t,14,5,11,"#6b4a2e");te(n,[22,44,42,44],"#b48a58",5)}},grass:{w:90,h:70,draw(n,e,t){for(const[i,r,s,a]of[[-14,-30,10,"#7f8f3c"],[-6,-12,2,"#8c9c45"],[0,4,0,"#97a64c"],[6,20,8,"#8a9a43"],[12,34,18,"#7c8c3a"]])ne(n,[e/2+i-5,t-2,e/2+r,s+6,e/2+i+5,t-2],a)}},flowers:{w:70,h:50,draw(n,e,t){for(const[i,r,s]of[[-18,26,"#e9d36b"],[2,16,"#d9735c"],[20,28,"#e8e3d6"]])te(n,[e/2+i,t-2,e/2+i,r],"#5b7a33",3),me(n,e/2+i,r,7,7,s),me(n,e/2+i,r,2.5,2.5,"#6b4a2e")}},reeds:{w:90,h:100,draw(n,e,t){for(const[i,r,s]of[[-12,-22,14],[-4,-6,4],[4,10,10],[12,26,22]])te(n,[e/2+i,t-2,e/2+r,s+10],"#8a8a4a",4),me(n,e/2+r,s+18,4,10,"#6b4a2e")}},vein_copper_mined:{w:150,h:110,draw:gr("#6e685f","#8d867a")},vein_iron_mined:{w:160,h:115,draw:gr("#6e685f","#8d867a")},item_copper_ore:{w:64,h:64,draw(n){ct(n,32,54,46,34,"#7d776d","#968f84","#615c54"),xs(n,[[24,36],[38,30],[40,44]],"#c47a3f","#e7a066")}},item_iron_ore:{w:64,h:64,draw(n){ct(n,32,54,46,34,"#7d776d","#968f84","#615c54"),xs(n,[[24,36],[38,30],[40,44]],"#8f5a4a","#c08a74")}},item_gold_ore:{w:64,h:64,draw(n){ct(n,32,54,46,34,"#7d776d","#968f84","#615c54"),xs(n,[[24,36],[38,30],[40,44]],"#d8b237","#fbe27a")}},item_iron_bar:{w:64,h:64,draw(n){ne(n,[10,40,22,26,56,26,54,40],"#c3cad2"),ne(n,[10,40,54,40,52,52,12,52],"#8a929c"),ne(n,[54,40,56,26,58,38,52,52],"#5b626b"),te(n,[24,31,46,31],"#e4e9ee",3)}},item_iron_axe:{w:64,h:64,draw:n=>fn(n,"axe",!1,"#5d6672","#aab3bd","#d3dae2")},item_iron_axe_m:{w:64,h:64,draw:n=>fn(n,"axe",!0,"#5d6672","#aab3bd","#d3dae2")},item_iron_pickaxe:{w:64,h:64,draw:n=>fn(n,"pickaxe",!1,"#5d6672","#aab3bd","#d3dae2")},item_iron_pickaxe_m:{w:64,h:64,draw:n=>fn(n,"pickaxe",!0,"#5d6672","#aab3bd","#d3dae2")},item_copper_bar:{w:64,h:64,draw(n){ne(n,[10,40,22,26,56,26,54,40],"#e7a066"),ne(n,[10,40,54,40,52,52,12,52],"#c47a3f"),ne(n,[54,40,56,26,58,38,52,52],"#9b5a2c"),te(n,[24,31,46,31],"#f6c896",3)}},item_copper_axe:{w:64,h:64,draw:n=>fn(n,"axe",!1,"#c47a3f","#f0b47a","#f6c896")},item_copper_axe_m:{w:64,h:64,draw:n=>fn(n,"axe",!0,"#c47a3f","#f0b47a","#f6c896")},item_copper_pickaxe:{w:64,h:64,draw:n=>fn(n,"pickaxe",!1,"#c47a3f","#f0b47a","#f6c896")},item_copper_pickaxe_m:{w:64,h:64,draw:n=>fn(n,"pickaxe",!0,"#c47a3f","#f0b47a","#f6c896")},furnace:{w:150,h:150,draw(n,e,t){const i=e/2,r=t-4;for(const[s,a]of[[-46,0],[-16,2],[16,2],[46,0]])ct(n,i+s,r+a,34,22,"#8d867a","#aea79a","#6e685f");ne(n,[i+14,30,i+34,30,i+36,70,i+12,70],"#9e6a48"),ne(n,[i+10,24,i+38,24,i+38,32,i+10,32],"#7f5236"),n.fillStyle="#b97c55",n.beginPath(),n.moveTo(i-58,r-16),n.bezierCurveTo(i-60,r-90,i+60,r-90,i+58,r-16),n.closePath(),n.fill(),me(n,i-22,r-64,16,9,"#d39a70"),n.fillStyle="#3b241a",n.beginPath(),n.moveTo(i-22,r-18),n.quadraticCurveTo(i,r-62,i+22,r-18),n.closePath(),n.fill(),n.fillStyle="#f08a2e",n.beginPath(),n.moveTo(i-16,r-18),n.quadraticCurveTo(i,r-48,i+16,r-18),n.closePath(),n.fill(),me(n,i,r-22,9,5,"#ffe08a")}},mine_entrance:{w:270,h:215,draw:ub},mine_wall:{w:120,h:170,draw:Hh},wall_copper:{w:120,h:170,draw:nc("#c47a3f","#e7a066")},wall_iron:{w:120,h:170,draw:nc("#8f5a4a","#c08a74")},wall_gold:{w:120,h:170,draw:nc("#d8b237","#fbe27a")},mine_hole:{w:130,h:70,draw(n,e,t){me(n,e/2,t-22,58,20,"#5a534a"),me(n,e/2,t-22,46,14,"#0f0b09");for(const[i,r,s]of[[-52,-14,18],[-30,-2,16],[0,2,18],[32,-2,15],[54,-14,17]])ct(n,e/2+i,t-22+r+10,s*1.3,s*.8,"#6e675d","#8a8378","#514b43");te(n,[e/2-12,t-26,e/2-8,6],"#8a6440",5),te(n,[e/2+12,t-26,e/2+16,6],"#8a6440",5);for(const i of[12,24,36])te(n,[e/2-10,i,e/2+14,i],"#b48756",4)}},mine_up:{w:70,h:170,draw(n,e,t){me(n,e/2,t-6,30,8,"#3a342e"),te(n,[e/2-16,t-6,e/2-12,4],"#8a6440",6),te(n,[e/2+16,t-6,e/2+20,4],"#8a6440",6);for(let i=t-22;i>10;i-=22)te(n,[e/2-14,i,e/2+18,i],"#b48756",5)}},mine_exit:{w:110,h:180,draw(n,e,t){me(n,e/2,t-10,50,13,"#d9c98f"),me(n,e/2,t-10,34,8,"#efe3b0"),te(n,[e/2-16,t-8,e/2-12,4],"#8a6440",6),te(n,[e/2+16,t-8,e/2+20,4],"#8a6440",6);for(let i=t-24;i>10;i-=22)te(n,[e/2-14,i,e/2+18,i],"#b48756",5)}},fence:{w:110,h:84,draw:$u},fence_gate:{w:116,h:96,draw:(n,e,t)=>qu(n,e,t,!1)},fence_gate_open:{w:116,h:96,draw:(n,e,t)=>qu(n,e,t,!0)},stone_wall:{w:120,h:112,draw:db},lantern:{w:60,h:160,draw(n,e,t){const i=e/2;ne(n,[i-5,t-4,i-5,50,i+5,50,i+5,t-4],bi),me(n,i,t-6,14,5,"#6e685f"),te(n,[i,50,i,40],"#3a3530",3),ne(n,[i-16,18,i+16,18,i+14,50,i-14,50],"#3a3530"),ne(n,[i-12,22,i+12,22,i+10,46,i-10,46],"#ffd77a"),me(n,i,38,5,8,"#fff2c0"),ne(n,[i-20,18,i,4,i+20,18],"#4a443d"),te(n,[i,22,i,46],"#3a3530",2)}},flower_bed:{w:130,h:90,draw(n,e,t){const i=t-4,r=[[22,30,"#e05a6a"],[40,18,"#f2c14b"],[58,28,"#d07ad8"],[76,16,"#e05a6a"],[94,26,"#f2f2f2"],[110,22,"#f2c14b"],[32,40,"#f2f2f2"],[86,38,"#d07ad8"]];for(const[s,a]of r)te(n,[s,i-24,s+2,a+6],"#5d8a3a",3);for(const[s,a]of[[30,44],[66,40],[100,46]])ne(n,[s-10,i-22,s,a,s+10,i-22],"#6f9a44");for(const[s,a,o]of r){for(let c=0;c<5;c++)me(n,s+Math.cos(c*1.26)*5,a+Math.sin(c*1.26)*5,4,4,o);me(n,s,a,3,3,"#f7e08a")}ne(n,[4,i-26,e-4,i-26,e-8,i,8,i],Ei),ne(n,[4,i-26,e-4,i-26,e-4,i-20,4,i-20],Ir),te(n,[10,i-10,e-10,i-10],bi,2)}},pressure_plate:{w:80,h:40,draw(n,e,t){ne(n,[6,t-4,e-6,t-4,e-14,t-22,14,t-22],"#a39c8f"),ne(n,[6,t-4,e-6,t-4,e-6,t-1,6,t-1],"#6e685f"),te(n,[22,t-13,e-22,t-13],"#8a8378",2)}},flower_bed_flowers:{w:130,h:90,draw(n,e,t){const i=t-4,r=[[22,34,"#e05a6a"],[40,22,"#f2c14b"],[58,32,"#d07ad8"],[76,20,"#e05a6a"],[94,30,"#f2f2f2"],[110,26,"#f2c14b"],[32,46,"#f2f2f2"],[86,44,"#d07ad8"]];for(const[s,a]of r)te(n,[s,i-6,s+2,a+6],"#5d8a3a",3);for(const[s,a]of[[30,50],[66,46],[100,52]])ne(n,[s-10,i-6,s,a,s+10,i-6],"#6f9a44");for(const[s,a,o]of r){for(let c=0;c<5;c++)me(n,s+Math.cos(c*1.26)*5,a+Math.sin(c*1.26)*5,4,4,o);me(n,s,a,3,3,"#f7e08a")}}},bench:{w:140,h:80,draw(n,e,t){const i=t-4;for(const r of[22,e-22])ne(n,[r-6,i,r-6,i-34,r+6,i-34,r+6,i],bi);for(const r of[16,e-16])ne(n,[r-4,i-34,r-4,6,r+4,6,r+4,i-34],bi);ne(n,[6,10,e-6,10,e-6,26,6,26],Ei),te(n,[10,14,e-10,14],Ir,2),ne(n,[2,i-40,e-2,i-40,e-6,i-28,6,i-28],Ei),te(n,[8,i-37,e-8,i-37],Ir,3)}},item_wood_floor:{w:64,h:64,draw:n=>{n.translate(6,6),rl(n,nn.Wood,52)}},item_cobble_path:{w:64,h:64,draw:n=>{n.translate(6,6),rl(n,nn.Cobble,52)}},ui_build:{w:64,h:64,draw(n){$u(n,54,44),n.save(),n.translate(18,14),te(n,[10,44,32,10],"#8a6340",6),ne(n,[22,2,42,12,38,20,18,10],"#7d776d"),n.restore()}},vein_copper:{w:150,h:110,draw:gr("#c47a3f","#e7a066")},vein_iron:{w:160,h:115,draw:gr("#8f5a4a","#c08a74")},vein_gold:{w:160,h:115,draw:gr("#d8b237","#fbe27a")},vein_crystal:{w:150,h:120,draw:gr("#4fb8c9","#b6f1f7")},player:{w:120,h:112,draw:(n,e,t)=>Po(n,e,t,!1)},player_eat:{w:120,h:112,draw:(n,e,t)=>Po(n,e,t,!0)},player_strain:{w:120,h:112,draw:(n,e,t)=>Po(n,e,t,!1,!0)}};function fn(n,e,t,i="#9a948a",r="#b9b3a8",s="#c9c4ba"){ne(n,[14,58,19,61,45,14,40,11],"#c79a62"),te(n,[18,57,42,14],"#e2bb83",2);const a=t?"#e8c44a":r;e==="axe"?(ne(n,[30,10,50,2,60,20,56,32,40,30],i),ne(n,[50,2,60,20,56,32,54,18],a),te(n,[44,8,50,24],s,2)):(ne(n,[6,20,20,9,40,5,60,10,62,17,42,13,24,17,10,27],i),te(n,[42,7,60,11],a,3),te(n,[8,22,20,12],a,3));for(const o of[0,1,2])te(n,[31+o*2,24-o*4,41+o*2,28-o*4],hs[e],4);if(t){const l=[];for(let f=0;f<10;f++){const u=f%2?4.5:10,h=-Math.PI/2+f*Math.PI/5;l.push(13+Math.cos(h)*u,12+Math.sin(h)*u)}ne(n,l,"#f2cf4a")}}function Po(n,e,t,i,r=!1){const s=e/2,a=t-6,o=()=>{const l=u=>s+u,f=u=>a-u;n.beginPath(),n.moveTo(l(-34),f(0)),n.bezierCurveTo(l(-58),f(2),l(-60),f(40),l(-46),f(64)),n.bezierCurveTo(l(-34),f(88),l(-16),f(98),l(0),f(98)),n.bezierCurveTo(l(16),f(98),l(34),f(88),l(46),f(64)),n.bezierCurveTo(l(60),f(40),l(58),f(2),l(34),f(0)),n.bezierCurveTo(l(20),f(-6),l(-20),f(-6),l(-34),f(0)),n.closePath()};n.fillStyle="#4b95ec",o(),n.fill(),n.save(),o(),n.clip(),n.fillStyle="#2f6fcc",n.beginPath(),n.rect(0,0,e,t),n.ellipse(s-12,a-58,58,56,0,0,Math.PI*2,!0),n.fill("evenodd"),n.restore(),n.fillStyle="#bfe0ff",n.beginPath(),n.ellipse(s-26,a-72,12,7,-.7,0,Math.PI*2),n.fill(),me(n,s-10,a-86,4,4,"#bfe0ff");const c=l=>{me(n,s-33,l,8,4.5,"#f39ab8"),me(n,s+33,l,8,4.5,"#f39ab8")};if(r){n.strokeStyle=br,n.lineWidth=5,n.lineCap="round",n.lineJoin="round";for(const l of[-1,1]){const f=s+l*18;n.beginPath(),n.moveTo(f-l*9,a-56),n.lineTo(f+l*6,a-49),n.lineTo(f-l*9,a-42),n.stroke()}me(n,s-33,a-33,10,5.5,"#ee7f9f"),me(n,s+33,a-33,10,5.5,"#ee7f9f"),n.lineWidth=3.5,n.beginPath(),n.moveTo(s-10,a-27);for(let l=1;l<=4;l++)n.lineTo(s-10+l*5,a-27+(l%2?-3:0));n.stroke();return}if(i){n.strokeStyle=br,n.lineWidth=5,n.lineCap="round",n.lineJoin="round";for(const l of[-18,18])n.beginPath(),n.moveTo(s+l-9,a-46),n.lineTo(s+l,a-55),n.lineTo(s+l+9,a-46),n.stroke();c(a-36),me(n,s,a-24,15,13,br),me(n,s,a-17,9,5,"#ef6f8e");return}for(const l of[-18,18])me(n,s+l,a-48,11,15,br),me(n,s+l-4,a-54,4.6,5,"#ffffff"),me(n,s+l+4,a-42,2.2,2.2,"#ffffff");c(a-30),n.strokeStyle=br,n.lineWidth=3.5,n.lineCap="round",n.beginPath(),n.arc(s,a-32,6,.2*Math.PI,.8*Math.PI),n.stroke()}function gr(n,e){return(t,i,r)=>{ct(t,i/2,r-2,i-14,r-14,"#7d776d","#968f84","#615c54"),xs(t,[[i*.33,r*.5],[i*.55,r*.35],[i*.62,r*.68],[i*.42,r*.78]],n,e)}}function hb(n){const e=Co+2,t=document.createElement("canvas");t.width=n.w+e*2,t.height=n.h+e*2;const i=t.getContext("2d");i.translate(e,e),n.draw(i,n.w,n.h);const r=document.createElement("canvas");r.width=t.width,r.height=t.height;const s=r.getContext("2d");s.drawImage(t,0,0),s.globalCompositeOperation="source-in",s.fillStyle=br,s.fillRect(0,0,r.width,r.height);const a=document.createElement("canvas");a.width=t.width,a.height=t.height;const o=a.getContext("2d");for(let c=0;c<16;c++){const l=c/16*Math.PI*2;o.drawImage(r,Math.cos(l)*Co,Math.sin(l)*Co)}return o.drawImage(t,0,0),a}const Yu=new Map;function Vh(n){let e=Yu.get(n);if(e)return e;const t=As[n];if(!t)throw new Error(`unknown sprite: ${n}`);const i=hb(t),r=new Us(i);return r.colorSpace=Ft,r.anisotropy=4,e={texture:r,aspect:i.height/i.width,baseOffset:(Co+2)/i.height},Yu.set(n,e),e}const bs=12,Pt={uYaw:{value:0},uStretch:{value:1},uTint:{value:new it(1,1,1)},uDesat:{value:0},uLights:{value:Array.from({length:bs},()=>new vt)},uLightN:{value:0},uVig:{value:0},uRes:{value:new ft(1,1)},uLightCore:{value:new Array(bs).fill(0)}};function dn(n,e){n.onBeforeCompile=t=>{t.uniforms.uTint=Pt.uTint,t.uniforms.uDesat=Pt.uDesat,t.uniforms.uLights=Pt.uLights,t.uniforms.uLightN=Pt.uLightN,t.uniforms.uLightCore=Pt.uLightCore,t.uniforms.uVig=Pt.uVig,t.uniforms.uRes=Pt.uRes,t.vertexShader=t.vertexShader.replace("#include <common>",`#include <common>
varying vec2 vLW;
varying float vLH;`).replace("#include <project_vertex>",`#include <project_vertex>
         vec4 lwp = vec4(transformed, 1.0);
         #ifdef USE_INSTANCING
           lwp = instanceMatrix * lwp;
         #endif
         vec4 lww = modelMatrix * lwp;
         vLW = lww.xz;
         vLH = lww.y;`),t.fragmentShader=t.fragmentShader.replace("#include <common>",`#include <common>
         uniform vec3 uTint;
         uniform float uDesat;
         uniform vec4 uLights[${bs}];
         uniform int uLightN;
         uniform float uLightCore[${bs}];
         uniform float uVig;
         uniform vec2 uRes;
         varying vec2 vLW;
         varying float vLH;`).replace("#include <map_fragment>",`#include <map_fragment>
         #ifndef EMISSIVE
         // warm light pools: full near the source, soft edge; they only show as it gets dark
         float L = 0.0;
         for (int i = 0; i < ${bs}; i++) {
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
         #endif`),e==null||e(t)}}const ju=new Map,Gh=new Set(["fire_flame","ember"]);function Wh(n){Gh.add(n)}function pb(n,e=!1){const t=e?`${n}|ghost`:n,i=ju.get(t);if(i)return i;const r=Vh(n).texture,s=e?new Xt({map:r,alphaTest:.1,transparent:!0,opacity:.6,depthWrite:!1,side:yn}):new Xt({map:r,alphaTest:.5,side:yn});return Gh.has(n)&&(s.defines={EMISSIVE:""}),dn(s,a=>{a.uniforms.uYaw=Pt.uYaw,a.uniforms.uStretch=Pt.uStretch,a.vertexShader=a.vertexShader.replace("#include <common>",`#include <common>
attribute float aScale;
attribute float aSquash;
uniform float uYaw;
uniform float uStretch;`).replace("#include <begin_vertex>",`vec3 transformed = vec3(position);
         transformed.x *= aScale;
         transformed.y *= abs(aScale) * uStretch * aSquash;
         float cy = cos(uYaw), sy = sin(uYaw);
         transformed = vec3(transformed.x * cy, transformed.y, -transformed.x * sy);`)}),s.customProgramCacheKey=()=>"billboard",ju.set(t,s),s}const mo=new pt;class Os{constructor(e,t,i=64,r,s=!1){Z(this,"mesh");Z(this,"scales");Z(this,"squashes");Z(this,"free",[]);Z(this,"used",0);this.scene=e,this.key=t,this.capacity=i,this.bounds=r,this.ghost=s,this.mesh=this.build(i),this.scales=this.mesh.geometry.getAttribute("aScale"),this.squashes=this.mesh.geometry.getAttribute("aSquash")}build(e,t){const i=Vh(this.key),r=new Ri(1,i.aspect);r.translate(0,i.aspect/2-i.aspect*i.baseOffset,0);const s=new Float32Array(e),a=new Float32Array(e).fill(1),o=new kd(r,pb(this.key,this.ghost),e);if(t){const c=t.geometry.getAttribute("aScale");s.set(c.array),a.set(t.geometry.getAttribute("aSquash").array);for(let l=0;l<t.count;l++)t.getMatrixAt(l,mo),o.setMatrixAt(l,mo);this.scene.remove(t),t.geometry.dispose()}return r.setAttribute("aScale",new Fo(s,1)),r.setAttribute("aSquash",new Fo(a,1)),o.count=t?t.count:0,o.frustumCulled=!!this.bounds,this.bounds&&(o.boundingSphere=this.bounds.clone()),this.scene.add(o),o}add(e,t,i,r){let s=this.free.pop();return s===void 0&&(this.used>=this.capacity&&(this.capacity*=2,this.mesh=this.build(this.capacity,this.mesh),this.scales=this.mesh.geometry.getAttribute("aScale"),this.squashes=this.mesh.geometry.getAttribute("aSquash")),s=this.used++,this.mesh.count=this.used),this.set(s,e,t,i,r),s}set(e,t,i,r,s){mo.makeTranslation(t,i,r),this.mesh.setMatrixAt(e,mo),this.mesh.instanceMatrix.needsUpdate=!0,this.scales.setX(e,s),this.scales.needsUpdate=!0}get material(){return this.mesh.material}setSquash(e,t){this.squashes.setX(e,t),this.squashes.needsUpdate=!0}remove(e){this.scales.setX(e,0),this.scales.needsUpdate=!0,this.free.push(e)}}const jt=8,Xh={[wt.Water]:[52,86,96],[wt.Sand]:[196,172,122],[wt.Grass]:[122,128,68],[wt.Forest]:[78,92,52],[wt.Rocky]:[128,116,98],[wt.MineFloor]:[92,84,74],[wt.MineRock]:[26,22,20]},mb={[wt.Water]:["rgba(120,170,180,0.25)"],[wt.Sand]:["rgba(150,125,85,0.5)","rgba(225,205,160,0.5)"],[wt.Grass]:["rgba(90,100,45,0.6)","rgba(150,155,85,0.5)"],[wt.Forest]:["rgba(55,66,36,0.7)","rgba(100,90,50,0.45)"],[wt.Rocky]:["rgba(95,86,72,0.6)","rgba(160,150,130,0.5)"],[wt.MineFloor]:["rgba(64,58,50,0.6)","rgba(125,115,100,0.45)"],[wt.MineRock]:["rgba(10,8,8,0.5)"]};class _b{constructor(e){Z(this,"mesh");Z(this,"base");Z(this,"canvas");Z(this,"g");Z(this,"texture");Z(this,"onChange");this.world=e;const t=e.size;this.base=gb(e),this.canvas=document.createElement("canvas"),this.canvas.width=this.canvas.height=t*jt,this.g=this.canvas.getContext("2d"),this.g.drawImage(this.base,0,0);for(const s of e.objects)s&&this.paintShadow(s);this.texture=new Us(this.canvas),this.texture.colorSpace=Ft,this.texture.anisotropy=8;const i=new Ri(t,t);i.rotateX(-Math.PI/2),i.translate(t/2,0,t/2);const r=new Xt({map:this.texture});dn(r),this.mesh=new $t(i,r)}paintShadow(e){if(e.def.shadow<=0)return;const t=e.def.shadow*e.scale*.85*jt,i=e.x*jt,r=e.z*jt,s=this.g.createRadialGradient(i,r,t*.1,i,r,t);s.addColorStop(0,"rgba(20,14,8,0.5)"),s.addColorStop(.6,"rgba(20,14,8,0.32)"),s.addColorStop(1,"rgba(20,14,8,0)"),this.g.fillStyle=s,this.g.fillRect(i-t,r-t,t*2,t*2)}refreshAround(e,t){var c;(c=this.onChange)==null||c.call(this);const i=2,r=(e-i)*jt,s=(t-i)*jt,a=(i*2+1)*jt,o=this.g;o.save(),o.beginPath(),o.rect(r,s,a,a),o.clip(),o.drawImage(this.base,r,s,a,a,r,s,a,a);for(let l=-i-2;l<=i+2;l++)for(let f=-i-2;f<=i+2;f++){const u=this.world.objectAt(e+f,t+l);u&&this.paintShadow(u)}o.restore(),this.texture.needsUpdate=!0}}function gb(n){const e=n.size,t=document.createElement("canvas");t.width=t.height=e;const i=t.getContext("2d"),r=i.createImageData(e,e);for(let o=0;o<e;o++)for(let c=0;c<e;c++){const l=n.groundAt(c,o),[f,u,h]=Xh[l],d=(jn(c,o,7)-.5)*14,_=(o*e+c)*4;r.data[_]=f+d,r.data[_+1]=u+d,r.data[_+2]=h+d,r.data[_+3]=255}i.putImageData(r,0,0);const s=document.createElement("canvas");s.width=s.height=e*jt;const a=s.getContext("2d");a.imageSmoothingEnabled=!0,a.imageSmoothingQuality="high",a.drawImage(t,0,0,e*jt,e*jt);for(let o=0;o<e;o++)for(let c=0;c<e;c++){const l=mb[n.groundAt(c,o)];for(let f=0;f<3;f++){const u=jn(c*3+f,o,31);if(u>.55)continue;a.fillStyle=l[f%l.length];const h=c*jt+jn(c,o*3+f,5)*jt,d=o*jt+jn(c+f,o,9)*jt;a.fillRect(h,d,1+(u*4|0)%2,1)}}return s}function vb(n){const e=new Ri(n.size*6,n.size*6);e.rotateX(-Math.PI/2),e.translate(n.size/2,-.02,n.size/2);const t=Xh[wt.Water],i=new Xt({color:new it(`rgb(${t[0]},${t[1]},${t[2]})`)});return dn(i),new $t(e,i)}function xb(){const n=document.createElement("canvas");n.width=n.height=64;const e=n.getContext("2d"),t=e.createRadialGradient(32,32,4,32,32,32);return t.addColorStop(0,"rgba(20,14,8,0.55)"),t.addColorStop(.6,"rgba(20,14,8,0.35)"),t.addColorStop(1,"rgba(20,14,8,0)"),e.fillStyle=t,e.fillRect(0,0,64,64),new Us(n)}const _o=new pt,bb=new pt().makeScale(0,0,0);class Mb{constructor(e,t){Z(this,"mesh");Z(this,"free",[]);Z(this,"used",0);Z(this,"material");Z(this,"geometry");this.scene=e,this.capacity=t,this.geometry=new Ri(1,1),this.geometry.rotateX(-Math.PI/2),this.material=new Xt({map:xb(),transparent:!0,depthWrite:!1}),dn(this.material),this.mesh=this.build(t)}build(e,t){const i=new kd(this.geometry,this.material,e);if(i.frustumCulled=!1,i.renderOrder=1,i.count=0,t){for(let r=0;r<t.count;r++)t.getMatrixAt(r,_o),i.setMatrixAt(r,_o);i.count=t.count,this.scene.remove(t)}return this.scene.add(i),i}add(e,t,i){let r=this.free.pop();return r===void 0&&(this.used>=this.capacity&&(this.capacity*=2,this.mesh=this.build(this.capacity,this.mesh)),r=this.used++,this.mesh.count=this.used),this.move(r,e,t,i),r}move(e,t,i,r){_o.makeScale(r*2,1,r*1.4).setPosition(t,.02,i),this.mesh.setMatrixAt(e,_o),this.mesh.instanceMatrix.needsUpdate=!0}remove(e){this.mesh.setMatrixAt(e,bb),this.mesh.instanceMatrix.needsUpdate=!0,this.free.push(e)}}const Gn=16,Zu=5,Sb=1.6;class yb{constructor(e,t,i){Z(this,"chunks",new Map);Z(this,"handles",new WeakMap);Z(this,"lights",new Set);this.scene=e,this.world=t,this.ground=i;const r=new Map;for(const s of t.objects){if(!s)continue;const a=`${this.chunkId(s.tx,s.tz)}|${s.sprite??s.def.sprite}`;r.set(a,(r.get(a)??0)+1)}for(const[s,a]of r){const[o,c]=s.split("|");this.batch(Number(o),c,a+8)}for(const s of t.objects)s&&this.addSprite(s)}chunkId(e,t){const i=Math.ceil(this.world.size/Gn);return Math.floor(t/Gn)*i+Math.floor(e/Gn)}batch(e,t,i=16){let r=this.chunks.get(e);r||this.chunks.set(e,r=new Map);let s=r.get(t);if(!s){const a=Math.ceil(this.world.size/Gn),o=e%a*Gn+Gn/2,c=Math.floor(e/a)*Gn+Gn/2,l=Gn/2+Sb,f=new Xr(new X(o,Zu/2,c),Math.hypot(l,l,Zu/2));r.set(t,s=new Os(this.scene,t,i,f))}return s}addSprite(e){if(e.def.structure&&!e.def.overlay)return;const t=this.batch(this.chunkId(e.tx,e.tz),e.def.overlay??e.sprite??e.def.sprite),i=e.def.width*e.scale,r=t.add(e.x,0,e.z,e.flip?-i:i);let s;if(e.def.glow){const a=this.batch(this.chunkId(e.tx,e.tz),e.def.glow);a.mesh.renderOrder=1,s={batch:a,slot:a.add(e.x,0,e.z,e.flip?-i:i)}}this.handles.set(e,{batch:t,slot:r,glow:s}),e.def.light&&this.lights.add(e)}setTransform(e,t,i,r,s){var c;const a=this.handles.get(e);if(!a)return;const o=e.def.width*e.scale*s;a.batch.set(a.slot,t,i,r,e.flip?-o:o),(c=a.glow)==null||c.batch.set(a.glow.slot,t,i,r,e.flip?-o:o)}resetTransform(e){this.setTransform(e,e.x,0,e.z,1)}add(e){this.addSprite(e),this.ground.refreshAround(e.tx,e.tz)}remove(e){var i;const t=this.handles.get(e);t&&(t.batch.remove(t.slot),(i=t.glow)==null||i.batch.remove(t.glow.slot),this.handles.delete(e),this.lights.delete(e),this.ground.refreshAround(e.tx,e.tz))}}const ke=128;function Qi(n){const e=document.createElement("canvas");e.width=e.height=ke,n(e.getContext("2d"));const t=new Us(e);return t.colorSpace=Ft,t.wrapS=t.wrapT=Do,t.anisotropy=8,t}function Eb(){return Qi(n=>{n.fillStyle="#5f594f",n.fillRect(0,0,ke,ke);const e=4,t=ke/e;for(let i=0;i<e;i++){const r=i%2?0:ke/4;for(let s=-ke/2+r;s<ke;s+=ke/2){const a=["#938c7f","#8a8376","#9b9487","#857e72"][i*3+Math.round(s)&3];n.fillStyle=a,n.beginPath(),n.roundRect(s+3,i*t+3,ke/2-6,t-6,7),n.fill(),n.fillStyle="rgba(255,250,235,0.16)",n.fillRect(s+7,i*t+5,ke/2-18,4)}}})}function wb(){return Qi(n=>{n.fillStyle="#9a6f43",n.fillRect(0,0,ke,ke),n.strokeStyle="rgba(70,45,25,0.4)",n.lineWidth=2;for(let e=10;e<ke;e+=18)n.beginPath(),n.moveTo(0,e),n.bezierCurveTo(ke/3,e-4,2*ke/3,e+4,ke,e),n.stroke();n.fillStyle="rgba(255,230,180,0.12)",n.fillRect(0,0,ke,10)})}function Tb(){return Qi(n=>{n.fillStyle="#a4784a",n.fillRect(0,0,ke,ke),n.fillStyle="#5e4026";for(let e=0;e<ke;e+=ke/4)n.fillRect(e,0,4,ke);n.fillStyle="rgba(255,230,180,0.12)";for(let e=8;e<ke;e+=ke/4)n.fillRect(e,0,5,ke)})}function Ab(){return Qi(n=>{n.fillStyle="#ebe1cb",n.fillRect(0,0,ke,ke),n.fillStyle="rgba(160,140,110,0.18)";for(let i=0;i<40;i++)n.fillRect(i*53%ke,i*31%ke,3,2);const e="#5b3b22",t=9;n.fillStyle=e,n.fillRect(0,0,ke,t),n.fillRect(0,ke-t,ke,t),n.fillRect(0,ke/2-t/2,ke,t),n.fillRect(0,0,t/2,ke),n.fillRect(ke-t/2,0,t/2,ke),n.strokeStyle=e,n.lineWidth=t,n.beginPath(),n.moveTo(t,t),n.lineTo(ke/2,ke/2),n.moveTo(ke-t,t),n.lineTo(ke/2,ke/2),n.stroke()})}function Rb(){return Qi(n=>{n.fillStyle="#7a5434",n.fillRect(0,0,ke,ke),n.strokeStyle="rgba(50,30,15,0.45)",n.lineWidth=3;for(let e=6;e<ke;e+=14)n.beginPath(),n.moveTo(e,0),n.bezierCurveTo(e+4,ke/3,e-4,2*ke/3,e+2,ke),n.stroke();n.fillStyle="rgba(255,220,170,0.12)",n.fillRect(0,0,18,ke)})}function $h(n,e,t=ke){if(e===1){n.fillStyle="#c9a457",n.fillRect(0,0,t,t);for(let i=0;i<4;i++){const r=i*t/4;n.fillStyle=i%2?"#bf9a4d":"#d3ae60",n.fillRect(0,r,t,t/4-3),n.strokeStyle="rgba(120,85,35,0.5)",n.lineWidth=2;for(let s=2;s<t;s+=6)n.beginPath(),n.moveTo(s,r+2),n.lineTo(s+2,r+t/4-4),n.stroke();n.fillStyle="rgba(90,60,25,0.55)",n.fillRect(0,r+t/4-3,t,3)}}else{n.fillStyle="#7d3b26",n.fillRect(0,0,t,t);const i=5,r=t/i,s=6,a=t/s;for(let o=0;o<i;o++)for(let c=-1;c<s+1;c++){const l=c*a+(o%2?a/2:0),f=o*r;n.fillStyle=["#b65a3a","#a9512f","#bd6644"][(o+c+3)%3],n.beginPath(),n.moveTo(l+1,f),n.lineTo(l+a-1,f),n.lineTo(l+a-1,f+r*.6),n.quadraticCurveTo(l+a/2,f+r*1.05,l+1,f+r*.6),n.closePath(),n.fill(),n.fillStyle="rgba(255,220,190,0.18)",n.fillRect(l+3,f+2,a*.3,r*.35)}}}function Cb(){return Qi(n=>{n.fillStyle="#ffffff",n.fillRect(0,0,ke,ke),n.fillStyle="rgba(0,0,0,0.07)";for(let e=0;e<ke;e+=6)n.fillRect(e,0,2,ke),n.fillRect(0,e+3,ke,2)})}const bn=n=>[1,3,5].map(e=>parseInt(n.slice(e,e+2),16)/255),os={top:1,px:.78,nx:.9,pz:.86,nz:.7};function Ku(n,e,t,i,r,s,a,o=1,c=1,l=[1,1,1]){const f=(u,h,d)=>{for(const _ of[0,1,2,0,2,3])n.pos.push(...u[_]),n.uv.push(h[_][0]/o,h[_][1]/c),n.col.push(d*l[0],d*l[1],d*l[2])};f([[e,r,s],[e,r,a],[t,r,a],[t,r,s]],[[e,s],[e,a],[t,a],[t,s]],os.top),f([[e,i,a],[t,i,a],[t,r,a],[e,r,a]],[[e,i],[t,i],[t,r],[e,r]],os.pz),f([[t,i,s],[e,i,s],[e,r,s],[t,r,s]],[[t,i],[e,i],[e,r],[t,r]],os.nz),f([[t,i,a],[t,i,s],[t,r,s],[t,r,a]],[[a,i],[s,i],[s,r],[a,r]],os.px),f([[e,i,s],[e,i,a],[e,r,a],[e,r,s]],[[s,i],[a,i],[a,r],[s,r]],os.nx)}const Ju=new Set(["wall","battlement","timber"]),qh={wall:1.35,battlement:1.55,timber:1.8,window:1.8},sl=.32;function gi(n,e,t,i,r,s,a){const o=qh[e];if(e==="timber"){n("timber",t,i,0,o,r,s,1,o),n("wood",t-.04,i+.04,o,o+.09,r-.04,s+.04,1,.5);return}const c=.08;if(n("stone",t,i,0,o,r,s,1,1),n("cap",t-c,i+c,o,o+.12,r-c,s+c),e==="battlement"){const l=a?t:r,f=a?i:s,u=f-l,h=Math.max(1,Math.round(u/.5)),d=u/h,_=Math.min(d*.56,.36);for(let g=0;g<h;g++){const m=l+d*(g+.5);a?n("stone",m-_/2,m+_/2,o+.12,o+.46,r-.02,s+.02,1,1):n("stone",t-.02,i+.02,o+.12,o+.46,m-_/2,m+_/2,1,1)}}}function Mr(n,e,t,i,r){const s=Math.max(1,Math.round((t-e)/.2)+1),a=s>1?(t-e)/(s-1):0;for(let o=0;o<s;o++){const c=e+a*o,l=.095,f=1.42+Math.round(c*5)*37%11*.012,u=(h,d,_)=>r?n("bark",c-_,c+_,h,d,i-_,i+_,.3,1):n("bark",i-_,i+_,h,d,c-_,c+_,.3,1);u(0,f,l),u(f,f+.1,l*.62),u(f+.1,f+.18,l*.28)}}function ic(n,e,t,i,r,s,a=0){const o=t+.5,c=i+.5,[l,f,u,h]=r;if(n==="table"||n==="stool"||n==="bookshelf"||n==="crate"||n==="bed"||n==="canopy_bed"||n==="stall"){const d=[0,1,0,-1][a],_=[1,0,-1,0][a],g=d===0,m=(S,E,b,P,R,A,T,x=1,v=1,y)=>{const I=g?_:d,H=I*P,V=I*R,D=Math.min(H,V),L=Math.max(H,V);g?s(S,o+E,o+b,A,T,c+D,c+L,x,v,y):s(S,o+D,o+L,A,T,c+E,c+b,x,v,y)},p=(S,E,b,P=.035)=>{for(const R of[-S+P,S-P])for(const A of[-E+P,E-P])m("wood",R-P,R+P,A-P,A+P,0,b,.2,.5)};if(n==="stall"){m("door",-.56,.56,.02,.32,0,.82,1.1,.82),m("wood",-.56-.04,.56+.04,-.02,.38,.82,.88,1,.5);for(const T of[-.56,.56-.07])for(const x of[-.4,.3])m("wood",T,T+.07,x,x+.07,0,x<0?2.05:1.75,.2,1);const E=bn("#b8343c"),b=bn("#f1ead8"),P=7,R=(2*.56+.16)/P,A=[[-.48,-.16,2.02],[-.16,.14,1.9],[.14,.44,1.78]];for(const[T,x,v]of A)for(let y=0;y<P;y++)m("fabric",-.56-.08+y*R,-.56-.08+(y+1)*R,T,x,v,v+.07,1,1,y%2?b:E);for(let T=0;T<P;T++)m("fabric",-.56-.08+T*R,-.56-.08+(T+1)*R,.42,.45,1.66,1.78,1,1,T%2?b:E)}else if(n==="table")p(.46,.28,.7,.04),m("wood",-.5,.5,-.31,.31,.7,.78,1,.5);else if(n==="stool")p(.16,.16,.42,.03),m("wood",-.19,.19,-.19,.19,.42,.48,.5,.5);else if(n==="bookshelf"){m("wood",-.44,.44,-.18,-.18+.04,0,1.7,1,1),m("wood",-.44,-.44+.05,-.18,.16,0,1.7,.5,1),m("wood",.44-.05,.44,-.18,.16,0,1.7,.5,1);const R=[0,.42,.84,1.26,1.7-.05];for(const T of R)m("wood",-.44,.44,-.18,.16,T,T+.05,1,.5);const A=["#8a2f2f","#2f4f8a","#2f7a46","#a8862f","#5c3d7a","#7a4a2a"];for(let T=0;T<4;T++){let x=-.38,v=T*5;for(;x<.44-.1;){const y=.045+v*13%5*.008,I=.24+v*7%4*.035;v*11%9!==0&&m("paint",x,x+y,-.18+.06,.16-.02,R[T]+.05,R[T]+.05+I,1,1,bn(A[v%A.length])),x+=y+.01,v++}}}else if(n==="crate"){m("door",-.34,.34,-.34,.34,0,.68,.7,.7);for(const b of[0,.68-.06])m("wood",-.34-.01,.34+.01,-.34-.01,.34+.01,b,b+.06,.7,.3);m("wood",-.34-.01,.34+.01,-.03,.03,.68-.001,.68+.02,.7,.3)}else{const P=bn("#a8323a"),R=bn("#efe8da");if(n==="bed")m("straw",-.32,.32,-.48,.46,0,.18,.8,.8),m("fabric",-.32+.02,.32-.02,-.48+.3,.46-.02,.18,.21,1,1,bn("#6f8a5a")),m("fabric",-.32+.07,.32-.07,-.48+.04,-.48+.24,.18,.25,1,1,R);else{m("wood",-.32-.02,.32+.02,-.48,.46,.12,.3,1,.5),m("fabric",-.32+.02,.32-.02,-.48+.06,.46-.02,.3,.42,1,1,R),m("fabric",-.32,.32,-.48+.36,.46,.42,.46,1,1,P),m("fabric",-.32+.06,.32-.06,-.48+.08,-.48+.3,.42,.5,1,1,R),m("wood",-.32-.02,.32+.02,-.48-.04,-.48,.12,.8,1,.6);for(const A of[-.32-.02,.32-.04])for(const T of[-.48-.04,.46-.06])m("wood",A,A+.06,T,T+.06,0,1.95,.2,1);m("fabric",-.32-.06,.32+.06,-.48-.08,.46+.04,1.95,2.02,1,1,P);for(const A of[-.32-.06,.32+.02])m("fabric",A,A+.04,-.48-.08,-.48+.3,1.3,1.95,1,1,P)}}return}if(n==="bench"){const d=[0,1,0,-1][a],_=[1,0,-1,0][a],g=d===0,m=.55,p=.2,S=(P,R,A,T,x,v,y=1,I=.5)=>g?s("wood",o+P,o+R,x,v,c+A,c+T,y,I):s("wood",o+A,o+T,x,v,c+P,c+R,y,I),E=g?_:d;S(-m,m,-p,p,.36,.44);for(const P of[-m+.08,m-.14])for(const R of[-p+.04,p-.1])S(P,P+.06,R,R+.06,0,.36,.3,.4);const b=-E*(p-.03);for(const P of[-m+.06,m-.12])S(P,P+.06,Math.min(b,b-E*.06),Math.max(b,b-E*.06),.44,.86,.3,.4);S(-m,m,Math.min(b,b-E*.05),Math.max(b,b-E*.05),.64,.84);return}if(n==="planter"){const d=a%2===0,_=(A,T,x,v,y,I,H,V=1,D=1,L)=>d?s(A,o+T,o+x,I,H,c+v,c+y,V,D,L):s(A,o+v,o+y,I,H,c+T,c+x,V,D,L),g=.5,m=.32,p=.3,S=.06,E=p-.05;_("wood",-g,g,-m,-m+S,0,p,1,.5),_("wood",-g,g,m-S,m,0,p,1,.5),_("wood",-g,-g+S,-m+S,m-S,0,p,1,.5),_("wood",g-S,g,-m+S,m-S,0,p,1,.5),_("soil",-g+S,g-S,-m+S,m-S,0,E);const b=bn("#4f7f32"),P=bn("#6f9a44"),R=bn("#f7e08a");for(const[A,T,x,v]of Pb){const y=bn(v),I=E+x;_("paint",A-.012,A+.012,T-.012,T+.012,E,I,1,1,b),_("paint",A-.07,A,T-.015,T+.015,E+x*.3,E+x*.3+.025,1,1,P),_("paint",A,A+.06,T-.015,T+.015,E+x*.5,E+x*.5+.025,1,1,P),_("paint",A-.055,A+.055,T-.055,T+.055,I,I+.035,1,1,y),_("paint",A-.02,A+.02,T-.02,T+.02,I+.035,I+.05,1,1,R)}return}if(n==="plate"){const _=e?.022:.07;s("cap",o-.36,o+.36,0,_,c-.36,c+.36);return}if(n==="battlement"||n==="timber"){const d=sl;l&&gi(s,n,o,o+.5,c-d,c+d,!0),f&&gi(s,n,o-.5,o,c-d,c+d,!0),u&&gi(s,n,o-d,o+d,c,c+.5,!1),h&&gi(s,n,o-d,o+d,c-.5,c,!1),gi(s,n,o-d,o+d,c-d,c+d,!0);return}if(n==="tower"){s("stone",o-.6,o+.6,0,2.5,c-.6,c+.6,1,1),s("cap",o-.6-.08,o+.6+.08,2.5,2.5+.12,c-.6-.08,c+.6+.08);const g=.11,m=.09;for(const S of[-.6+.05+g,0,.6-.05-g])s("stone",o+S-g,o+S+g,2.5+.12,2.5+.5,c-.6-.06,c-.6-.06+2*m,1,1),s("stone",o+S-g,o+S+g,2.5+.12,2.5+.5,c+.6+.06-2*m,c+.6+.06,1,1),!(Math.abs(S)>.01)&&(s("stone",o-.6-.06,o-.6-.06+2*m,2.5+.12,2.5+.5,c+S-g,c+S+g,1,1),s("stone",o+.6+.06-2*m,o+.6+.06,2.5+.12,2.5+.5,c+S-g,c+S+g,1,1));const p=bn("#2a2420");s("paint",o-.035,o+.035,1.4,1.85,c+.6,c+.6+.012,1,1,p),s("paint",o-.035,o+.035,1.4,1.85,c-.6-.012,c-.6,1,1,p),s("paint",o+.6,o+.6+.012,1.4,1.85,c-.035,c+.035,1,1,p),s("paint",o-.6-.012,o-.6,1.4,1.85,c-.035,c+.035,1,1,p);return}if(n==="palisade"){const d=l||f||u||h;l&&Mr(s,o,o+.5,c,!0),f&&Mr(s,o-.5,o,c,!0),u&&Mr(s,c,c+.5,o,!1),h&&Mr(s,c-.5,c,o,!1),d||Mr(s,o-.3,o+.3,c,!0);return}if(n==="window"){const d=!l&&!f&&(u||h),_=sl,g=qh.window,m=.7,p=1.36,S=.3,E=(P,R,A,T)=>d?s("timber",o-_,o+_,A,T,c+P,c+R,1,g):s("timber",o+P,o+R,A,T,c-_,c+_,1,g);E(-.5,.5,0,m),E(-.5,.5,p,g),E(-.5,-S,m,p),E(S,.5,m,p);const b=(P,R,A,T,x,v,y="wood")=>d?s(y,o+x,o+v,A,T,c+P,c+R,.5,.5):s(y,o+P,o+R,A,T,c+x,c+v,.5,.5);if(b(-.54,.54,g,g+.09,-_-.04,_+.04),b(-S-.04,S+.04,m-.05,m,-_-.07,_+.07),!e)b(-S,0,m,p,-.03,.03,"door"),b(0,S,m,p,-.03,.03,"door");else for(const P of[-1,1])b(-S-.3,-S,m,p,P*(_+.01),P*(_+.05),"door"),b(S,S+.3,m,p,P*(_+.01),P*(_+.05),"door");return}if(n==="wall"){const m=[];l&&m.push([o,o+.5,c-.32,c+.32]),f&&m.push([o-.5,o,c-.32,c+.32]),u&&m.push([o-.32,o+.32,c,c+.5]),h&&m.push([o-.32,o+.32,c-.5,c]),m.push([o-.32,o+.32,c-.32,c+.32]);for(const[p,S,E,b]of m)s("stone",p,S,0,1.35,E,b,1,1),s("cap",p-(p===o-.32?.08:0),S+(S===o+.32?.08:0),1.35,1.35+.12,E-(E===c-.32?.08:0),b+(b===c+.32?.08:0))}else if(n==="fence"){s("wood",o-.07,o+.07,0,1.1,c-.07,c+.07,.3,1.1);const _=[];l&&_.push([1,0]),f&&_.push([-1,0]),u&&_.push([0,1]),h&&_.push([0,-1]),_.length||_.push([1,0],[-1,0]);for(const[g,m]of _)for(const p of[.42,.82]){const b=_.length===2&&!l&&!f&&!u&&!h?.45:.5,P=o+Math.min(0,g)*b,R=o+Math.max(0,g)*b,A=c+Math.min(0,m)*b,T=c+Math.max(0,m)*b;s("wood",g?P:o-.035,g?R:o+.035,p-.07,p+.07,m?A:c-.035,m?T:c+.035,1,.5)}}else{const d=!l&&!f&&(u||h),_=.08,g=.04;for(const m of[-.46,.46]){const p=d?o:o+m,S=d?c+m:c;s("wood",p-_,p+_,0,1.2,S-_,S+_,.3,1.2)}e?d?s("door",o,o+.76,.12,1,c-.38-g,c-.38+g,.76,.88):s("door",o-.38-g,o-.38+g,.12,1,c,c+.76,.76,.88):d?s("door",o-g,o+g,.12,1,c-.38,c+.38,.76,.88):s("door",o-.38,o+.38,.12,1,c-g,c+g,.76,.88)}}const Pb=[[-.33,-.1,.2,"#e05a6a"],[-.18,.12,.26,"#f2c14b"],[-.04,-.08,.3,"#d07ad8"],[.1,.1,.22,"#f2f2f2"],[.24,-.12,.27,"#e05a6a"],[.36,.08,.2,"#f2c14b"],[-.3,.14,.16,"#f2f2f2"],[.2,.15,.17,"#d07ad8"]],Ib=new Set,ol=new Set(["fence","gate","wall","palisade","battlement","timber","window","tower"]);function Lb(n,e){let t=null,i=26;for(let r=-5;r<=5;r++)for(let s=-5;s<=5;s++){const a=n.objectAt(e.tx+s,e.tz+r);a!=null&&a.def.burns&&s*s+r*r<i&&(t=a,i=s*s+r*r)}return t?sb(e.tx,e.tz,t.x,t.z):0}const go=.035;class Db{constructor(e){Z(this,"group",new Er);Z(this,"dirty",!0);Z(this,"meshes",[]);Z(this,"mats");Z(this,"ink");this.world=e;const t=a=>{const o=new Xt({map:a,vertexColors:!0});return dn(o),o},i=new Xt({color:"#a39c8f",vertexColors:!0});dn(i);const r=new Xt({color:"#5a3d26",vertexColors:!0});dn(r);const s=new Xt({vertexColors:!0});dn(s),this.mats={stone:t(Eb()),cap:i,wood:t(wb()),door:t(Tb()),soil:r,paint:s,timber:t(Ab()),bark:t(Rb()),fabric:t(Cb()),straw:t(Qi(a=>$h(a,1)))},this.ink=new Xt({color:"#2a2420",side:qt}),dn(this.ink)}update(){if(!this.dirty)return;this.dirty=!1;for(const u of this.meshes)this.group.remove(u),u.geometry.dispose();this.meshes=[];const e={stone:{pos:[],uv:[],col:[]},cap:{pos:[],uv:[],col:[]},wood:{pos:[],uv:[],col:[]},door:{pos:[],uv:[],col:[]},soil:{pos:[],uv:[],col:[]},paint:{pos:[],uv:[],col:[]},timber:{pos:[],uv:[],col:[]},bark:{pos:[],uv:[],col:[]},fabric:{pos:[],uv:[],col:[]},straw:{pos:[],uv:[],col:[]}},t={pos:[],uv:[],col:[]},i=(u,h,d,_,g,m,p,S=1,E=1,b)=>{Ku(e[u],h,d,_,g,m,p,S,E,b),u!=="paint"&&Ku(t,h-go,d+go,_,g-.002,m-go,p+go)},r=this.world,s=u=>u&&ol.has(u.def.structure)?u.def.structure:void 0,a=(u,h)=>s(r.objectAt(u,h)),o=new Set,c=sl,l=(u,h,d,_)=>{for(const g of[.42,.82])i("wood",u,h,g-.07,g+.07,d,_,1,.5)},f=r.objects.filter(u=>!!s(u));for(const u of[!0,!1]){const h=(d,_)=>u?[d.tx+_,d.tz]:[d.tx,d.tz+_];for(const d of f){const _=s(d);if(_==="gate"||_==="window"||_==="tower")continue;const g=(R,A)=>a(R,A)===_;if(g(...h(d,-1)))continue;let m=1;for(;g(...h(d,m));)m++;const p=!!a(...h(d,-1)),S=!!a(...h(d,m));if(m<2&&!p&&!S)continue;const E=(u?d.tx:d.tz)+.5,b=E+m-1,P=(u?d.tz:d.tx)+.5;if(Ju.has(_)){const R=p?E-.5:E-c,A=S?b+.5:b+c;u?gi(i,_,R,A,P-c,P+c,!0):gi(i,_,P-c,P+c,R,A,!1)}else if(_==="palisade")Mr(i,p?E-.5+.1:E,S?b+.5-.1:b,P,u);else{const R=p?E-.5:E,A=S?b+.5:b,T=.035;u?l(R,A,P-T,P+T):l(P-T,P+T,R,A)}for(let R=0;R<m;R++)o.add(h(d,R).join())}}for(const u of f){const h=s(u),d=u.tx+.5,_=u.tz+.5;if(Ju.has(h))o.has(`${u.tx},${u.tz}`)||gi(i,h,d-c,d+c,_-c,_+c,!0);else if(h==="palisade"){if(!o.has(`${u.tx},${u.tz}`)){const g=[[1,0],[-1,0],[0,1],[0,-1]].map(([m,p])=>!!a(u.tx+m,u.tz+p));ic(h,!1,u.tx,u.tz,g,i)}}else if(h==="fence")i("wood",d-.07,d+.07,0,1.1,_-.07,_+.07,.3,1.1),o.has(`${u.tx},${u.tz}`)||l(d-.45,d+.45,_-.035,_+.035);else{const g=[[1,0],[-1,0],[0,1],[0,-1]].map(([m,p])=>!!a(u.tx+m,u.tz+p));ic(h,u.def.id.endsWith("_open"),u.tx,u.tz,g,i)}}for(const u of r.objects){const h=u==null?void 0:u.def.structure;!u||!h||ol.has(h)||ic(h,Ib.has(u),u.tx,u.tz,[!1,!1,!1,!1],i,u.rot??Lb(r,u))}for(const u of Object.keys(e))e[u].pos.length&&this.mesh(e[u],this.mats[u]);t.pos.length&&this.mesh(t,this.ink)}mesh(e,t){const i=new ei;i.setAttribute("position",new Nn(e.pos,3)),i.setAttribute("uv",new Nn(e.uv,2)),i.setAttribute("color",new Nn(e.col,3));const r=new $t(i,t);r.frustumCulled=!1,this.group.add(r),this.meshes.push(r)}}const Ub="#2a2420",mi=128;function Yh(n){const e=document.createElement("canvas");e.width=e.height=mi,n(e.getContext("2d"));const t=new Us(e);return t.colorSpace=Ft,t.anisotropy=8,t}function Nb(){return Yh(n=>{const e=n.createRadialGradient(mi/2,mi/2,6,mi/2,mi/2,mi/2);e.addColorStop(0,"rgba(20,14,8,0.5)"),e.addColorStop(.6,"rgba(20,14,8,0.3)"),e.addColorStop(1,"rgba(20,14,8,0)"),n.fillStyle=e,n.fillRect(0,0,mi,mi)})}const fi=.012,ui=.07;class Fb{constructor(e){Z(this,"group",new Er);Z(this,"meshes",[]);Z(this,"materials",{});Z(this,"edgeMat");Z(this,"shadowMat");Z(this,"dirty",!0);this.world=e;for(const t of[nn.Wood,nn.Cobble]){const i=new Xt({map:Yh(r=>rl(r,t))});dn(i),this.materials[t]=i}this.edgeMat=new Xt({color:new it(Ub)}),dn(this.edgeMat),this.shadowMat=new Xt({map:Nb(),transparent:!0,depthWrite:!1}),dn(this.shadowMat)}update(){if(!this.dirty)return;this.dirty=!1;for(const c of this.meshes)this.group.remove(c),c.geometry.dispose();this.meshes=[];const e=this.world,t=e.size,i={[nn.Wood]:[],[nn.Cobble]:[]},r=[],s=[],a=(c,l)=>e.inBounds(c,l)?e.floor[l*t+c]:nn.None,o=(c,l)=>{var u;if(!e.inBounds(c,l)||e.floor[l*t+c])return!1;const f=(u=e.objectAt(c,l))==null?void 0:u.def.structure;return!!f&&ol.has(f)};for(let c=0;c<t;c++)for(let l=0;l<t;l++){const f=e.floor[c*t+l];if(!f)continue;i[f].push(l,c,l+1,c+1,fi);const u=.5,h=fi+.002,d=o(l,c-1),_=o(l,c+1),g=o(l-1,c),m=o(l+1,c);d?(i[f].push(l,c-u,l+1,c,fi),r.push(l,c-u,l+1,c-u+ui,h)):a(l,c-1)!==f&&r.push(l,c,l+1,c+ui,h),_?(i[f].push(l,c+1,l+1,c+1+u,fi),r.push(l,c+1+u-ui,l+1,c+1+u,h)):a(l,c+1)!==f&&r.push(l,c+1-ui,l+1,c+1,h),g?(i[f].push(l-u,c,l,c+1,fi),r.push(l-u,c,l-u+ui,c+1,h)):a(l-1,c)!==f&&r.push(l,c,l+ui,c+1,h),m?(i[f].push(l+1,c,l+1+u,c+1,fi),r.push(l+1+u-ui,c,l+1+u,c+1,h)):a(l+1,c)!==f&&r.push(l+1-ui,c,l+1,c+1,h);for(const[S,E,b,P]of[[d,g,-1,-1],[d,m,1,-1],[_,g,-1,1],[_,m,1,1]])if(S&&E&&o(l+b,c+P)){const R=b<0?l-u:l+1,A=P<0?c-u:c+1;i[f].push(R,A,R+u,A+u,fi)}const p=e.objectAt(l,c);if(p&&p.def.shadow>0){const S=p.def.shadow*p.scale*.85;s.push(p.x-S,p.z-S,p.x+S,p.z+S,fi+.004)}}for(const c of[nn.Wood,nn.Cobble])i[c].length&&this.add(i[c],this.materials[c],0,!0);r.length&&this.add(r,this.edgeMat,1),s.length&&this.add(s,this.shadowMat,2)}add(e,t,i,r=!1){const s=e.length/5,a=new Float32Array(s*12),o=new Float32Array(s*8),c=[];for(let u=0;u<s;u++){const[h,d,_,g,m]=e.slice(u*5,u*5+5);if(a.set([h,m,d,_,m,d,_,m,g,h,m,g],u*12),r){const S=Math.floor(h+1e-6),E=Math.floor(d+1e-6),b=h-S,P=_-S,R=1-(d-E),A=1-(g-E);o.set([b,R,P,R,P,A,b,A],u*8)}else o.set([0,1,1,1,1,0,0,0],u*8);const p=u*4;c.push(p,p+2,p+1,p,p+3,p+2)}const l=new ei;l.setAttribute("position",new on(a,3)),l.setAttribute("uv",new on(o,2)),l.setIndex(c);const f=new $t(l,t);f.renderOrder=i,f.frustumCulled=!1,this.group.add(f),this.meshes.push(f)}}function fe(n,e,t){n.fillStyle=t,n.beginPath(),n.moveTo(e[0],e[1]);for(let i=2;i<e.length;i+=2)n.lineTo(e[i],e[i+1]);n.closePath(),n.fill()}function yt(n,e,t,i,r,s){n.fillStyle=s,n.fillRect(e,t,i,r)}ze("palisade",{w:120,h:130,draw(n,e,t){for(let i=0;i<5;i++){const r=8+i*21,s=18+i*7%3*6;fe(n,[r,t-2,r,s+14,r+9,s,r+18,s+14,r+18,t-2],i%2?"#7a5434":"#8a6040"),yt(n,r+3,s+16,3,t-s-20,"rgba(255,220,170,0.18)")}yt(n,4,t-52,e-8,9,"#5e4026")}});ze("battlement_wall",{w:120,h:124,draw(n,e,t){yt(n,6,40,e-12,t-42,"#8d867a");for(let i=0;i<4;i++)for(let r=0;r<4;r++){const s=8+r*27+(i%2?13:0),a=44+i*20;s+24>e-6||yt(n,s,a,24,17,["#a39c8f","#968f83","#aaa395"][(i+r)%3])}yt(n,2,32,e-4,10,"#a39c8f");for(const i of[4,46,88])yt(n,i,6,28,28,"#8d867a");for(const i of[8,50,92])yt(n,i,10,20,6,"#b3ac9e")}});ze("timber_wall",{w:120,h:124,draw(n,e,t){yt(n,6,12,e-12,t-14,"#ebe1cb");const i="#5b3b22";yt(n,2,6,e-4,10,"#7a5232"),yt(n,6,t-12,e-12,10,i),yt(n,6,62,e-12,8,i);for(const r of[6,56,e-16])yt(n,r,12,10,t-14,i);n.strokeStyle=i,n.lineWidth=8,n.beginPath(),n.moveTo(16,18),n.lineTo(56,62),n.moveTo(e-16,18),n.lineTo(66,62),n.stroke()}});ze("window",{w:120,h:124,draw(n,e,t){yt(n,6,12,e-12,t-14,"#ebe1cb");const i="#5b3b22";yt(n,2,6,e-4,10,"#7a5232"),yt(n,6,t-12,e-12,10,i);for(const r of[6,e-16])yt(n,r,12,10,t-14,i);yt(n,38,34,44,46,"#3a3f4a"),yt(n,58,34,4,46,i),yt(n,38,55,44,4,i),yt(n,34,80,52,7,"#8a6238"),fe(n,[18,32,36,34,36,80,18,84],"#a4784a"),fe(n,[102,32,84,34,84,80,102,84],"#a4784a")}});function jh(n){return e=>{const t=document.createElement("canvas");t.width=t.height=128,$h(t.getContext("2d"),n),e.save(),e.beginPath(),e.moveTo(4,50),e.lineTo(32,10),e.lineTo(60,50),e.lineTo(60,58),e.lineTo(4,58),e.closePath(),e.clip(),e.drawImage(t,0,0,64,64),e.restore(),fe(e,[10,50,54,50,54,60,10,60],n===1?"#ebe1cb":"#8d867a")}}ze("item_thatch_roof",{w:64,h:64,draw:jh(1)});ze("item_tile_roof",{w:64,h:64,draw:jh(2)});function Ge(n,e,t,i,r,s){n.fillStyle=s,n.beginPath(),n.ellipse(e,t,i,r,0,0,Math.PI*2),n.fill()}function He(n,e,t,i){n.strokeStyle=t,n.lineWidth=i,n.lineCap="round",n.beginPath(),n.moveTo(e[0],e[1]);for(let r=2;r<e.length;r+=2)n.lineTo(e[r],e[r+1]);n.stroke()}const Kt="#9a6f43",ut="#6b4a2e",$l="#b8895a";function Zh(n,e,t,i){Ge(n,e,t-i*.9,i*.7,i*1.2,"#ffb347"),Ge(n,e,t-i*.7,i*.38,i*.7,"#fff1b8")}ze("table",{w:110,h:90,draw(n,e,t){for(const i of[14,e-24])fe(n,[i,34,i+10,34,i+10,t-4,i,t-4],ut);fe(n,[6,22,e-6,22,e-2,38,2,38],Kt),fe(n,[6,22,e-6,22,e-8,27,8,27],$l)}});ze("stool",{w:64,h:64,draw(n,e,t){He(n,[18,30,12,t-4],ut,6),He(n,[46,30,52,t-4],ut,6),He(n,[32,30,32,t-6],ut,6),Ge(n,32,26,22,9,Kt),Ge(n,32,24,17,5,$l)}});ze("bookshelf",{w:96,h:140,draw(n,e,t){fe(n,[8,4,e-8,4,e-8,t-2,8,t-2],ut),fe(n,[14,10,e-14,10,e-14,t-8,14,t-8],"#4a3220");const i=["#8a2f2f","#2f4f8a","#2f7a46","#a8862f","#5c3d7a","#7a4a2a"];for(let r=0;r<4;r++){const s=12+r*32;fe(n,[10,s+28,e-10,s+28,e-10,s+33,10,s+33],Kt);let a=16,o=r*3;for(;a<e-22;){const c=7+o*13%4*2,l=18+o*7%3*4;fe(n,[a,s+28,a+c,s+28,a+c,s+28-l,a,s+28-l],i[o%i.length]),a+=c+1,o++}}}});ze("crate",{w:80,h:80,draw(n,e,t){fe(n,[8,10,e-8,10,e-8,t-4,8,t-4],"#a4784a");for(const i of[26,44])fe(n,[i,10,i+3,10,i+3,t-4,i,t-4],"#7a5232");for(const[i,r]of[[8,10],[8,t-14]])fe(n,[i,r,e-8,r,e-8,r+10,i,r+10],ut);fe(n,[8,10,18,10,18,t-4,8,t-4],ut),fe(n,[e-18,10,e-8,10,e-8,t-4,e-18,t-4],ut),He(n,[18,t-14,e-18,20],ut,7)}});ze("barrel",{w:80,h:100,draw(n,e,t){fe(n,[14,12,e-14,12,e-6,t/2,e-14,t-6,14,t-6,6,t/2],"#9a6a3c");for(const i of[26,40,54])He(n,[i,14,i+(i-40)*.25,t/2,i,t-8],"#7a5232",2);for(const i of[24,t-20])He(n,[10,i,e-10,i],"#6e685f",6);Ge(n,e/2,12,e/2-14,6,"#b8895a")}});ze("straw_bed",{w:110,h:64,draw(n,e,t){fe(n,[4,30,e-4,30,e-6,t-4,6,t-4],"#c9a457");for(let i=10;i<e-8;i+=7)He(n,[i,32,i+3,t-8],"#a8843f",2);fe(n,[36,26,e-8,26,e-8,40,36,40],"#6f8a5a"),Ge(n,22,30,14,8,"#efe8da")}});ze("canopy_bed",{w:120,h:140,draw(n,e,t){for(const i of[8,e-16])fe(n,[i,14,i+8,14,i+8,t-4,i,t-4],ut);fe(n,[2,6,e-2,6,e-6,24,6,24],"#a8323a"),fe(n,[16,24,28,24,24,80,16,90],"#8e2a31"),fe(n,[e-28,24,e-16,24,e-16,90,e-24,80],"#8e2a31"),fe(n,[14,96,e-14,96,e-14,118,14,118],Kt),fe(n,[16,86,e-16,86,e-16,100,16,100],"#efe8da"),fe(n,[44,84,e-16,84,e-16,102,44,102],"#a8323a"),Ge(n,30,88,12,7,"#ffffff")}});function Kh(n){return(e,t,i)=>{fe(e,[t/2-22,4,t/2+22,4,t/2+26,60,t/2-26,60],"#8d867a"),fe(e,[6,60,t-6,60,t-6,i-2,6,i-2],"#8d867a");for(let r=0;r<5;r++)for(let s=0;s<5;s++){const a=10+s*24+(r%2?12:0),o=64+r*15;a+20>t-8||o+12>i-2||fe(e,[a,o,a+20,o,a+20,o+12,a,o+12],["#a39c8f","#968f83","#aaa395"][(r+s)%3])}fe(e,[2,54,t-2,54,t-2,64,2,64],"#a39c8f"),fe(e,[t/2-30,i-2,t/2-30,i-46,t/2,i-58,t/2+30,i-46,t/2+30,i-2],"#2a2420"),Ge(e,t/2,i-8,24,6,n?"#ff9a3a":"#4a443d"),He(e,[t/2-16,i-10,t/2+14,i-14],"#6b4a2e",6),He(e,[t/2-12,i-15,t/2+16,i-8],"#5e3f26",6)}}ze("fireplace",{w:140,h:150,draw:Kh(!0)});ze("fireplace_out",{w:140,h:150,draw:Kh(!1)});function Jh(n){return(e,t,i)=>{const r=t/2,s=[[r-20,34],[r,26],[r+20,34]];if(!n){Ge(e,r,i-6,16,5,"#b8733f"),He(e,[r,i-6,r,46],"#c47a3f",5),He(e,[r-20,46,r-20,50,r+20,50,r+20,46],"#c47a3f",4);for(const[a,o]of s)fe(e,[a-4,o,a+4,o,a+4,o+14,a-4,o+14],"#f2ead6")}for(const[a,o]of s)Zh(e,a,o,5)}}ze("candelabra",{w:60,h:110,draw:Jh(!1)});ze("candelabra_glow",{w:60,h:110,draw:Jh(!0)});Wh("candelabra_glow");function Qh(n){return(e,t)=>{const i=t/2;n||(He(e,[i-10,70,i,62,i+10,70],"#3a3530",4),He(e,[i,40,i,78],"#6b4a2e",7),Ge(e,i,40,7,6,"#4a3220")),Zh(e,i,38,9)}}ze("wall_torch",{w:40,h:120,draw:Qh(!1)});ze("wall_torch_glow",{w:40,h:120,draw:Qh(!0)});Wh("wall_torch_glow");const Qn="#8d867a",Zi="#a8a194",aa="#6e685f",Xo="#4b5058",$o="#7b828c",Rs="#33373d";ze("anvil",{w:150,h:120,draw(n,e,t){fe(n,[44,t-2,48,66,102,66,106,t-2],ut),Ge(n,75,66,28,8,"#b48a58");for(const i of[56,74,92])He(n,[i,72,i+2,t-6],"#5e3f26",2);fe(n,[58,62,62,48,90,48,94,62],Rs),fe(n,[20,30,116,30,112,50,50,50,32,42],Xo),fe(n,[116,30,132,32,128,44,112,50],Xo),fe(n,[20,30,116,30,114,35,26,35],$o),He(n,[118,84,136,t-6],Kt,6),fe(n,[108,74,128,72,130,84,110,86],Rs)}});ze("loom",{w:160,h:150,draw(n,e,t){for(const i of[18,e-28])fe(n,[i,10,i+10,10,i+10,t-2,i,t-2],ut);fe(n,[10,10,e-10,10,e-10,22,10,22],Kt),fe(n,[24,96,e-24,96,e-24,112,24,112],Kt),fe(n,[30,70,e-30,70,e-30,96,30,96],"#d9c7a0");for(let i=74;i<96;i+=5)He(n,[30,i,e-30,i],"#c2ad84",1.5);for(let i=34;i<e-30;i+=6)He(n,[i,22,i,70],"#efe3c6",1.5);fe(n,[28,54,e-28,54,e-28,60,28,60],$l),fe(n,[24,118,e-24,118,e-24,128,24,128],ut)}});ze("tannery",{w:170,h:140,draw(n,e,t){for(const i of[14,92])He(n,[i,t-2,i+6,16],ut,7);He(n,[10,22,100,22],Kt,7),fe(n,[24,28,88,28,92,50,84,82,56,92,28,82,20,50],"#b07a4a"),fe(n,[34,36,78,36,80,50,74,74,54,80,36,74,30,50],"#c48c58");for(const[i,r]of[[24,28],[88,28],[20,50],[92,50]])He(n,[i,r,i+(i<50?-6:6),r-6],"#d9c7a0",2);fe(n,[104,84,164,84,158,t-4,110,t-4],"#8a6238");for(const i of[96,120])He(n,[106,i,162,i],Rs,4);Ge(n,134,84,30,8,"#5e3f26"),Ge(n,134,84,24,5,"#7a5a34")}});ze("mason_table",{w:160,h:130,draw(n,e,t){for(const i of[18,e-30])fe(n,[i,70,i+12,70,i+12,t-2,i,t-2],ut);fe(n,[8,60,e-8,60,e-4,76,4,76],Kt),fe(n,[24,30,78,26,82,60,22,60],Qn),fe(n,[24,30,78,26,76,34,26,36],Zi),He(n,[54,30,50,58],aa,2);for(let i=0;i<3;i++)for(let r=0;r<2-(i===2?1:0);r++){const s=96+r*26+(i%2?13:0),a=46-i*14;fe(n,[s,a,s+24,a,s+24,a+13,s,a+13],["#a39c8f","#968f83","#aaa395"][(i+r)%3])}He(n,[36,18,50,2],$o,4),He(n,[64,12,86,4],Kt,5),fe(n,[56,4,66,2,70,18,60,20],ut)}});ze("armor_stand",{w:110,h:140,draw(n,e,t){const i=e/2;Ge(n,i,t-8,30,8,ut),He(n,[i,t-8,i,70],Kt,8),Ge(n,i,92,42,30,Xo),Ge(n,i-10,84,22,14,$o),fe(n,[i-42,96,i+42,96,i+40,104,i-40,104],"#7a5232");for(const r of[-28,0,28])Ge(n,i+r,100,3,3,"#d8b237");Ge(n,i,52,30,26,Xo),fe(n,[i-30,52,i+30,52,i+30,62,i-30,62],Rs),Ge(n,i-10,42,12,8,$o),fe(n,[i-3,52,i+3,52,i+2,70,i-2,70],Rs),fe(n,[i-4,28,i+4,28,i+8,4,i-8,6],"#a8323a")}});ze("item_cloth",{w:64,h:64,draw(n){fe(n,[8,22,50,14,58,42,14,52],"#e2d2ab");for(let e=0;e<6;e++)He(n,[12+e*7,20-e*1.2,18+e*7,50-e*1.5],"#cbb88e",1.5);fe(n,[14,52,58,42,58,48,16,58],"#c9b58a")}});ze("item_leather",{w:64,h:64,draw(n){fe(n,[10,18,26,10,40,14,56,10,54,30,58,48,40,54,26,58,8,50,12,32],"#a86f3f"),fe(n,[18,22,30,16,42,20,48,30,46,44,30,48,18,42],"#bd8350")}});ze("item_stone_brick",{w:64,h:64,draw(n){fe(n,[6,30,40,24,58,32,24,40],Zi),fe(n,[6,30,24,40,24,56,6,46],aa),fe(n,[24,40,58,32,58,48,24,56],Qn),He(n,[30,46,52,41],"#7d776d",2)}});function ca(n,e,t,i){const r=i?"#4a3220":"#6b4a2e",s=i?"#5e4129":"#86603c";fe(n,[4,t-4,12,t-22,e-12,t-22,e-4,t-4],r);for(let a=0;a<4;a++){const o=t-20+a*4.5;He(n,[14+a*2,o,e-14-a*2,o],s,3)}if(i)for(const a of[24,52,80])Ge(n,a,t-12,5,2,"rgba(160,200,230,0.5)")}function Bs(n,e){return(t,i,r)=>{t.save(),t.translate(0,r-30),ca(t,i,30,e),t.restore();const s=r-14,a=n===3?["#d9b24a","#c9a03c","#e3c25e"]:["#6f9a44","#5f8a3a","#7fae4f"],o=n===1?14:n===2?40:58;for(let c=0;c<9;c++){const l=16+c*((i-32)/8),f=c*5%3-1,u=s-o+c*7%3*4;He(t,[l,s,l+f*4,u],a[c%3],n===1?3:2.5),n>=2&&He(t,[l,s-o*.4,l-6,s-o*.55],a[(c+1)%3],2),n===3&&Ge(t,l+f*4,u-6,3.5,9,"#e8c766")}}}ze("farmland",{w:110,h:30,draw:(n,e,t)=>ca(n,e,t,!1)});ze("farmland_wet",{w:110,h:30,draw:(n,e,t)=>ca(n,e,t,!0)});ze("wheat_1",{w:110,h:46,draw:Bs(1,!1)});ze("wheat_1_wet",{w:110,h:46,draw:Bs(1,!0)});ze("wheat_2",{w:110,h:70,draw:Bs(2,!1)});ze("wheat_2_wet",{w:110,h:70,draw:Bs(2,!0)});ze("wheat_ripe",{w:110,h:96,draw:Bs(3,!1)});ze("wheat_stubble",{w:110,h:34,draw(n,e,t){ca(n,e,t,!1);for(let i=0;i<9;i++)He(n,[16+i*((e-32)/8),t-12,16+i*((e-32)/8),t-22],"#c9a03c",2.5)}});ze("item_hoe",{w:64,h:64,draw(n){He(n,[16,58,44,10],ut,7),He(n,[18,54,42,14],"#8a6238",3),fe(n,[36,8,58,14,56,22,40,18],Qn),fe(n,[36,8,58,14,57,17,38,12],Zi),He(n,[40,12,46,18],"#b48a58",4)}});ze("item_wheat_seeds",{w:64,h:64,draw(n){for(const[e,t]of[[22,30],[34,24],[44,34],[28,42],[40,46],[18,44],[50,24]])Ge(n,e,t,4.5,7,"#d9b24a")}});ze("item_wheat",{w:64,h:64,draw(n){for(const e of[14,32,50]){He(n,[32,60,e,16],"#c9a03c",3);for(let t=0;t<4;t++)Ge(n,e+(32-e)*.08*t,14+t*6,4,6,"#e3c25e")}He(n,[24,44,40,44],"#a8323a",4)}});function ep(n){return e=>{e.strokeStyle="#3a3530",e.lineWidth=3,e.beginPath(),e.arc(32,26,18,Math.PI,0),e.stroke(),fe(e,[12,24,52,24,46,58,18,58],"#9a6a3c");for(const t of[32,50])He(e,[13,t,51,t],"#6e685f",4);Ge(e,32,24,20,6,n?"#5b9bd5":"#5e3f26"),n&&Ge(e,26,23,7,2,"#a8d4f5")}}ze("item_bucket",{w:64,h:64,draw:ep(!1)});ze("item_water_bucket",{w:64,h:64,draw:ep(!0)});ze("well",{w:160,h:170,draw(n,e,t){const i=e/2;for(const r of[i-52,i+44])fe(n,[r,40,r+8,40,r+8,t-40,r,t-40],ut);fe(n,[i-66,44,i,6,i+66,44,i+58,50,i,18,i-58,50],"#a9512f"),He(n,[i-52,64,i+52,64],Kt,6),He(n,[i,64,i,96],"#c9b58a",2),fe(n,[i-8,96,i+8,96,i+6,110,i-6,110],"#9a6a3c"),fe(n,[i-62,t-50,i+62,t-50,i+62,t-4,i-62,t-4],Qn);for(let r=0;r<3;r++)for(let s=0;s<5;s++){const a=i-60+s*25+(r%2?12:0),o=t-48+r*14;a+22>i+62||fe(n,[a,o,a+22,o,a+22,o+11,a,o+11],["#a39c8f","#968f83","#aaa395"][(r+s)%3])}Ge(n,i,t-50,62,10,Zi),Ge(n,i,t-50,50,6,"#2b3a48")}});ze("scarecrow",{w:100,h:160,draw(n,e,t){const i=e/2;He(n,[i,t-2,i,30],ut,7),He(n,[8,62,e-8,62],ut,6),fe(n,[i-26,52,i+26,52,i+22,112,i-22,112],"#7a6aa0"),fe(n,[i+4,70,i+18,70,i+18,84,i+4,84],"#c98b4a");for(const r of[-1,1])He(n,[i+r*26,60,i+r*44,70],"#d9b24a",4);Ge(n,i,38,17,17,"#e2c98f"),Ge(n,i-6,36,2.5,2.5,"#2a2420"),Ge(n,i+6,36,2.5,2.5,"#2a2420"),He(n,[i-6,45,i+6,45],"#2a2420",2),fe(n,[i-30,26,i+30,26,i+14,20,i+8,4,i-8,4,i-14,20],"#a8843f")}});ze("wheelbarrow",{w:130,h:90,draw(n,e,t){He(n,[70,50,122,30],ut,5),He(n,[70,58,124,40],ut,5),fe(n,[14,30,92,30,84,60,26,60],"#a4784a"),fe(n,[14,30,92,30,90,36,16,36],"#c09060"),He(n,[86,60,92,t-4],ut,5),Ge(n,30,t-18,15,15,ut),Ge(n,30,t-18,6,6,"#6e685f")}});ze("market_stall",{w:150,h:160,draw(n,e,t){for(const i of[10,e-18])fe(n,[i,30,i+8,30,i+8,t-2,i,t-2],ut);for(let i=0;i<7;i++)fe(n,[4+i*20.3,18,24.3+i*20.3,18,24.3+i*20.3,46,4+i*20.3,46],i%2?"#f1ead8":"#b8343c");for(let i=0;i<7;i++)Ge(n,14+i*20.3,46,10,6,i%2?"#f1ead8":"#b8343c");fe(n,[12,96,e-12,96,e-12,t-4,12,t-4],"#a4784a"),fe(n,[6,90,e-6,90,e-6,100,6,100],Kt);for(const[i,r]of[[40,"#c94a3a"],[60,"#e3c25e"],[86,"#6f9a44"],[108,"#c94a3a"]])Ge(n,i,84,9,8,r)}});ze("statue",{w:120,h:170,draw(n,e,t){const i=e/2;fe(n,[i-40,t-4,i-40,t-44,i+40,t-44,i+40,t-4],aa),fe(n,[i-46,t-44,i+46,t-44,i+42,t-54,i-42,t-54],Qn),Ge(n,i,t-92,40,38,"#a8a194"),Ge(n,i-14,t-106,14,10,"#bdb6a8"),Ge(n,i-12,t-92,5,7,"#6e685f"),Ge(n,i+12,t-92,5,7,"#6e685f"),fe(n,[i-20,t-128,i-14,t-146,i-4,t-132,i+4,t-150,i+12,t-132,i+20,t-146,i+22,t-126],"#bdb6a8")}});ze("fountain",{w:200,h:150,draw(n,e,t){const i=e/2;Ge(n,i,t-26,92,24,aa),fe(n,[i-92,t-26,i-88,t-48,i+88,t-48,i+92,t-26],Qn),Ge(n,i,t-48,88,20,Zi),Ge(n,i,t-48,76,14,"#4f8fc0"),Ge(n,i-20,t-52,30,5,"#8cc4ea"),fe(n,[i-8,t-50,i+8,t-50,i+6,t-100,i-6,t-100],Qn),Ge(n,i,t-100,26,8,Zi),Ge(n,i,t-100,20,5,"#4f8fc0"),He(n,[i,t-104,i,t-134],"#bfe2f7",5),n.strokeStyle="#9fd0f0",n.lineWidth=3;for(const r of[-1,1])n.beginPath(),n.moveTo(i,t-132),n.quadraticCurveTo(i+r*30,t-140,i+r*40,t-58),n.stroke()}});for(const n of Xl)for(const e of eb)ze(Pr(n,e),{w:90,h:180,draw(t,i,r){const[s,a]=tb(e),o=i/2;if(He(t,[o,r-2,o,8],ut,6),Ge(t,o,8,5,5,"#d8b237"),He(t,[o-32,22,o+32,22],Kt,5),fe(t,[o-28,24,o+28,24,o+28,104,o,120,o-28,104],s),fe(t,[o-28,24,o+28,24,o+28,30,o-28,30],a),He(t,[o-28,104,o,120,o+28,104],a,4),n==="cross")fe(t,[o-5,34,o+5,34,o+5,106,o-5,106],a),fe(t,[o-24,58,o+24,58,o+24,68,o-24,68],a);else if(n==="slime")fe(t,[o-16,84,o-16,68,o-12,56,o,50,o+12,56,o+16,68,o+16,84],a),Ge(t,o-6,68,3,4,s),Ge(t,o+6,68,3,4,s);else if(n==="star"){const c=[];for(let l=0;l<10;l++){const f=-Math.PI/2+l*Math.PI/5,u=l%2?8:19;c.push(o+Math.cos(f)*u,68+Math.sin(f)*u)}fe(t,c,a)}}});ze("tower",{w:110,h:150,draw(n,e,t){fe(n,[14,36,e-14,36,e-14,t-2,14,t-2],Qn);for(let i=0;i<6;i++)for(let r=0;r<4;r++){const s=16+r*22+(i%2?11:0),a=42+i*18;s+19>e-14||fe(n,[s,a,s+19,a,s+19,a+15,s,a+15],["#a39c8f","#968f83","#aaa395"][(i+r)%3])}fe(n,[8,28,e-8,28,e-8,38,8,38],Zi);for(const i of[8,46,e-32])fe(n,[i,6,i+24,6,i+24,30,i,30],Qn);fe(n,[e/2-3,66,e/2+3,66,e/2+3,92,e/2-3,92],"#2a2420")}});const Io="#1e150e";function Wt(n,e,t,i,r,s){n.fillStyle=s,n.beginPath(),n.ellipse(e,t,i,r,0,0,Math.PI*2),n.fill()}function wn(n,e,t,i){n.strokeStyle=t,n.lineWidth=i,n.lineCap="round",n.lineJoin="round",n.beginPath(),n.moveTo(e[0],e[1]);for(let r=2;r<e.length;r+=2)n.lineTo(e[r],e[r+1]);n.stroke()}function tp(n,e,t,i,r){Wt(n,e,t,30*i,26*i,"#f0d2b0"),Wt(n,e+8*i,t+6*i,18*i,16*i,"#e6c09c");for(const s of[-1,1])Wt(n,e+s*12*i,t-5*i,6*i,4.5*i,r),wn(n,[e+s*19*i,t-13*i,e+s*6*i,t-14*i],"#5a3a22",3*i),Wt(n,e+s*20*i,t+6*i,5*i,3*i,"#e88a8a");wn(n,[e,t-2*i,e+3*i,t+6*i,e-1*i,t+7*i],"#b48a68",2.5*i),n.fillStyle="#5a3a22";for(const s of[-1,1])n.beginPath(),n.ellipse(e+s*8*i,t+12*i,9*i,3.5*i,s*.25,0,Math.PI*2),n.fill(),Wt(n,e+s*17*i,t+9*i,3*i,3*i,"#5a3a22");wn(n,[e-30*i,t-4*i,e-38*i,t-2*i],"#c9b38a",2*i),wn(n,[e+30*i,t-4*i,e+38*i,t-2*i],"#c9b38a",2*i)}ze("vs_masked",{w:120,h:112,draw(n,e,t){Po(n,e,t,!1),tp(n,e/2,t-52,1,Io);for(const i of[-1,1])Wt(n,e/2+i*12-1.5,t-59,1.8,1.8,"#fff")}});ze("vs_mask",{w:90,h:70,draw(n,e,t){tp(n,e/2,t-34,1.1,"#3b2a1e")}});function np(n,e,t,i,r,s){const a=e/2,o=t-12;Wt(n,a,o,54,13,i),Wt(n,a+22,o+3,22,8,r),Wt(n,a-30,o+4,12,6,i),Wt(n,a-18,o-4,10,3,"#bfe0ff");for(const c of[-11,11])s?(wn(n,[a+c-5,o-12,a+c+5,o-4],Io,3.5),wn(n,[a+c+5,o-12,a+c-5,o-4],Io,3.5)):(Wt(n,a+c,o-9,6,8,Io),Wt(n,a+c-2,o-12,2.4,2.6,"#fff"))}ze("vs_puddle",{w:120,h:50,draw:(n,e,t)=>np(n,e,t,"#4b95ec","#2f6fcc",!1)});ze("vs_ghost",{w:120,h:50,draw:(n,e,t)=>np(n,e,t,"#b9c8d8","#9aaabb",!0)});const rc={x:.43,y:1.55};ze("vs_cage",{w:150,h:190,draw(n,e,t){const i=e/2-10,r=40,s=t-18;wn(n,[e-18,t-4,e-18,34],"#5b3b22",7),n.fillStyle="#3a3330",n.beginPath(),n.moveTo(e-32,34),n.lineTo(e-4,34),n.lineTo(e-12,46),n.lineTo(e-24,46),n.closePath(),n.fill(),Wt(n,i,s,54,12,"#8d867a"),Wt(n,i,s-4,50,9,"#a39c8f"),n.strokeStyle="#3a3330",n.lineWidth=6,n.beginPath(),n.ellipse(i,r+22,46,22,0,Math.PI,2*Math.PI),n.stroke();for(let a=-3;a<=3;a++){const o=i+a*14,c=r+22-Math.sqrt(Math.max(0,1-(a*14/46)**2))*22;wn(n,[o,c,o,s-6],a%2?"#4a4440":"#3a3330",5)}wn(n,[i-46,r+22,i+46,r+22],"#3a3330",6),wn(n,[i-48,s-10,i+48,s-10],"#3a3330",7),wn(n,[i,r-2,i,r-16],"#3a3330",5),Wt(n,i,r-18,6,6,"#3a3330")}});const ti=20,Ob=300,Sn=8,Bb=[1e3,707,0,-707,-1e3,-707,0,707,0],kb=[0,707,1e3,707,0,-707,-1e3,-707,0],la=n=>Math.round(n*1e3/ti),zb=la(4.5),Hb=la(4.5*.6),Vb=la(4),Gb=la(6),al=5*ti,as=300,Lo=0,qn=1,Wb=Math.round(1.5*ti),sc=1800,vo=1400,Xb=ti,Lr=10*ti,$b=30*ti,cl=4*Lr,qb=3*ti,oc=1e3,cs=0,Sr=1,Oi={$:"UInt",size:32},Yb={$:"Union",variants:{spawn:{$:"Struct",fields:{pid:Oi}},dir:{$:"Struct",fields:{pid:Oi,d:{$:"UInt",size:4}}},use:{$:"Struct",fields:{pid:Oi}},role:{$:"Struct",fields:{pid:Oi,r:{$:"UInt",size:2}}},act:{$:"Struct",fields:{pid:Oi}},melt:{$:"Struct",fields:{pid:Oi}},run:{$:"Struct",fields:{pid:Oi,on:{$:"UInt",size:1}}}}};function ip(n){return{tick:0,players:{},doors:n.doors.map(()=>0),masks:n.masks.slice()}}const xo=(n,e)=>!n.by&&n.cage<0&&n.hp>0&&e>=n.reformEnd,ac=(n,e,t,i)=>(n-t)*(n-t)+(e-i)*(e-i);function jb(n){function e(l,f,u,h=!1){const d=as;for(const[_,g]of[[-d,-d],[d,-d],[-d,d],[d,d]]){const m=Math.floor((f+_)/1e3),p=Math.floor((u+g)/1e3);if(m<0||p<0||m>=n.size||p>=n.size)return!0;const S=p*n.size+m;if(n.solid[S])return!0;const E=n.doorAt[S];if(E&&!l.doors[E-1]&&!h)return!0}return!1}function t(l,f,u){for(const h in l.players){const d=l.players[h];if(d.x+as>f*1e3&&d.x-as<f*1e3+1e3&&d.z+as>u*1e3&&d.z-as<u*1e3+1e3)return!0}return!1}function i(l){let f=-1,u=sc*sc+1;return n.doors.forEach((h,d)=>{const _=h.tx*1e3+500-l.x,g=h.tz*1e3+500-l.z,m=_*_+g*g;m<u&&(u=m,f=d)}),f}const r=(l,f,u)=>l.doors.map((h,d)=>d===f?u:h);function s(l){const f=l.tick+1;let u=l.players,h=l.doors;const d=(_,g)=>{u===l.players&&(u={...u}),u[_]=g};for(const _ in l.players){let g=u[_];if(g.act>=oc){const A=g.act-oc,T=Object.keys(u).find(x=>u[x].cage===A);if(!T)d(_,g={...g,act:-1});else if(f>=g.actEnd){const x=u[T];d(T,{...x,cage:-1,burnTo:x.hp,x:g.x,z:g.z}),d(_,g={...g,act:-1})}}else g.act>=0&&(h[g.act]?d(_,g={...g,act:-1}):f>=g.actEnd&&(h=h.map((A,T)=>T===g.act?1:A),d(_,g={...g,act:-1})));if(g.cage>=0){if(g.hp>g.burnTo){const A=g.hp-1;d(_,g=A>0?{...g,hp:A,nextBurn:A===g.burnTo?f+$b:g.nextBurn}:{...g,hp:0,cage:-1,form:Sr})}else f>=g.nextBurn&&d(_,g={...g,burnTo:Math.max(0,g.hp-Lr)});continue}if(g.role===qn){const T=g.run&&!g.held&&g.d!==Sn&&g.stam>0?g.stam-1:f%2?Math.min(al,g.stam+1):g.stam;T!==g.stam&&d(_,g={...g,stam:T})}if(g.d===Sn||!xo(g,f))continue;const m=g.role===qn?g.run&&!g.held&&g.stam>0?Gb:Vb:g.form===Sr?Hb:zb,p=Math.trunc(Bb[g.d]*m/1e3),S=Math.trunc(kb[g.d]*m/1e3),E=h===l.doors?l:{...l,doors:h},b=g.form===Sr;let P=g.x,R=g.z;e(E,P+p,R+S,b)?(e(E,P+p,R,b)||(P+=p),e(E,P,R+S,b)||(R+=S)):(P+=p,R+=S),(P!==g.x||R!==g.z)&&d(_,{...g,x:P,z:R})}for(const _ in u){const g=u[_];if(!g.by)continue;const m=u[g.by];!m||m.held!==Number(_)?d(_,{...g,by:0}):(m.x!==g.x||m.z!==g.z)&&d(_,{...g,x:m.x,z:m.z})}return{...l,tick:f,players:u,doors:h}}function a(l,f){if(l.$==="spawn"){if(f.players[l.pid])return f;const _=Object.keys(f.players).length;let g=n.spawnX+500,m=n.spawnZ+500;for(let S=_;S<_+40;S++){const E=S%5,b=E%2?1:-1,P=n.spawnX+500+b*(E+1>>1)*1200,R=n.spawnZ+500+Math.floor(S/5)%5*1200;if(!e(f,P,R)){g=P,m=R;break}}const p={x:g,z:m,d:Sn,role:Lo,act:-1,actStart:0,actEnd:0,form:cs,reformEnd:0,mask:0,run:0,stam:al,held:0,by:0,cage:-1,hp:cl,burnTo:cl,nextBurn:0};return{...f,players:{...f.players,[l.pid]:p}}}const u=f.players[l.pid];if(!u)return f;const h=_=>({...f,players:{...f.players,[l.pid]:_}});if(l.$==="dir")return u.d===l.d||l.d>Sn?f:h({...u,d:l.d,act:l.d===Sn?u.act:-1});if(l.$==="role"){if(l.r>qn||u.held||u.by||u.cage>=0||u.hp<=0)return f;const _={...u,role:l.r,act:-1,form:cs,mask:0};return{...f,players:{...f.players,[l.pid]:_},masks:u.mask?[...f.masks,u.x,u.z]:f.masks}}if(l.$==="run")return u.run===l.on?f:h({...u,run:l.on});if(l.$==="melt")return o(f,l.pid,u);if(l.$==="act")return c(f,l.pid,u);if(!xo(u,f.tick)||u.form===Sr)return f;const d=i(u);if(d<0)return f;if(f.doors[d]){const _=n.doors[d];return t(f,_.tx,_.tz)?f:{...f,doors:r(f,d,0)}}return u.role===qn?{...f,doors:r(f,d,1)}:u.act===d?f:h({...u,d:Sn,act:d,actStart:f.tick,actEnd:f.tick+Wb})}function o(l,f,u){if(u.role!==Lo||!xo(u,l.tick))return l;const h=(d,_=l.masks)=>({...l,masks:_,players:{...l.players,[f]:d}});return u.form===cs?h({...u,form:Sr,act:-1,mask:0},u.mask?[...l.masks,u.x,u.z]:l.masks):e(l,u.x,u.z)?l:h({...u,form:cs,reformEnd:l.tick+Xb})}function c(l,f,u){if(!xo(u,l.tick))return l;const h={...l.players},d=(E,b,P)=>ac(u.x,u.z,E,b)<=P*P,_=()=>n.cages.findIndex(E=>d(E.x,E.z,sc)),g=E=>Object.keys(l.players).find(b=>l.players[b].cage===E);if(u.role===qn){if(u.held){const R=l.players[u.held];if(h[f]={...u,held:0},!R)return{...l,players:h};const A=_();if(A>=0&&!g(A)){const T=(Math.ceil(R.hp/Lr)-1)*Lr;h[u.held]={...R,by:0,cage:A,x:n.cages[A].x,z:n.cages[A].z,d:Sn,burnTo:T,nextBurn:l.tick}}else h[u.held]={...R,by:0};return{...l,players:h}}let E="",b=vo*vo+1;for(const R in l.players){const A=l.players[R];if(A.role!==Lo||A.by||A.cage>=0||A.hp<=0)continue;const T=ac(u.x,u.z,A.x,A.z);T<b&&(b=T,E=R)}if(!E)return l;const P=l.players[E];return h[f]={...u,held:Number(E),act:-1},h[E]={...P,by:f,act:-1,x:u.x,z:u.z},{...l,players:h}}const m=_();if(m>=0&&g(m)&&g(m)!==String(f))return h[f]={...u,d:Sn,act:oc+m,actStart:l.tick,actEnd:l.tick+qb},{...l,players:h};if(u.form!==cs)return l;if(u.mask)return h[f]={...u,mask:0},{...l,players:h,masks:[...l.masks,u.x,u.z]};let p=-1,S=vo*vo+1;for(let E=0;E<l.masks.length;E+=2){const b=ac(u.x,u.z,l.masks[E],l.masks[E+1]);b<S&&(S=b,p=E)}return p<0?l:(h[f]={...u,mask:1},{...l,players:h,masks:l.masks.filter((E,b)=>b!==p&&b!==p+1)})}return{on_tick:s,on_post:a}}const qi=["T#########T#########T","#,,,,,|.......|,,,,,#","#,,,,,|.......|,,,,,#","#,,,,,D.......D,,,,,#","#,,,,,|.......|,,,,,#","#||D||||||D||||||D||#","#,,,,|.........|,,,,#","#,,,,D.........D,,,,#","#,,,,|.........|,,,,#","#|||||.........|||||#","#...................#","T#########D#########T"],Zb={T:"tower","#":"battlement_wall","|":"stone_wall",D:"fence_gate"};function Kb(n,e,t){const i=[],r=qi.length,s=qi[0].length;for(let a=-3;a<r+4;a++)for(let o=-3;o<s+3;o++){const c=e+o,l=t+a;if(!n.inBounds(c,l))continue;const f=l*n.size+c;n.objects[f]=null,(n.ground[f]===wt.Water||n.ground[f]===wt.Sand)&&(n.ground[f]=wt.Grass)}for(let a=0;a<r;a++)for(let o=0;o<s;o++){const c=qi[a][o],l=e+o,f=t+a;c===","?n.floor[f*n.size+l]=nn.Wood:c==="."&&(n.floor[f*n.size+l]=nn.Cobble);const u=Zb[c];u&&(n.place(u,l,f,()=>.5),c==="D"&&i.push({tx:l,tz:f}))}return i}const qo=new URLSearchParams(location.search);let Dr=qo.get("room");Dr||(Dr=Vo.nick_gen(),qo.set("room",Dr),history.replaceState(null,"","?"+qo.toString()));let Cs=0;for(const n of Dr)Cs=Math.imul(Cs,31)+n.charCodeAt(0)|0;Cs=Math.abs(Cs)%1e5;const Mt=ab(96,Cs),ql=Math.floor(Mt.size/2)-(qi[0].length>>1),Yl=Math.floor(Mt.size/2)-qi.length,fa=Kb(Mt,ql,Yl),rp=new Uint8Array(Mt.size*Mt.size),jl=new Uint16Array(Mt.size*Mt.size);fa.forEach((n,e)=>jl[n.tz*Mt.size+n.tx]=e+1);for(let n=0;n<Mt.size;n++)for(let e=0;e<Mt.size;e++){const t=n*Mt.size+e,i=Mt.objectAt(e,n);rp[t]=!jl[t]&&(!Mt.walkable(e,n)||i&&i.def.radius>=.2)?1:0}const ll=qi[0].length,fl=qi.length,sp=(ql+(ll>>1))*1e3,op=(Yl+fl+1)*1e3,Zl=[[-2,3],[ll+1,3],[-2,fl-4],[ll+1,fl-4]].map(([n,e])=>({x:(ql+n)*1e3+500,z:(Yl+e)*1e3+500})),Jb=[-3,0,3].flatMap(n=>[sp+500+n*1e3,op+3500]),Ps={size:Mt.size,solid:rp,doorAt:jl,doors:fa,spawnX:sp,spawnZ:op,cages:Zl,masks:Jb},Qu=jb(Ps);let Vt=Number(sessionStorage.getItem("vs-pid"));Vt||(Vt=1+Math.floor(Math.random()*4294967294),sessionStorage.setItem("vs-pid",String(Vt)));const Qb="wss://d3vuwrhag9ia0q.cloudfront.net",eM=/^(localhost|127\.|192\.168\.|10\.)/.test(location.hostname),ps=qo.get("server")??(eM?"local":"cloud"),tM=ps==="official"?void 0:ps==="local"?`ws://${location.hostname}:8080`:ps==="cloud"?Qb:ps,Mn=new Vo.game({server:tM,room:Dr,initial:ip(Ps),on_tick:Qu.on_tick,on_post:Qu.on_post,packer:Yb,tick_rate:ti,tolerance:Ob,on_desync:n=>console.error("desync",n),smooth:(n,e)=>{const t=e.players[Vt];return t?{...n,players:{...n.players,[Vt]:t}}:n}});let ul=!1;Mn.on_sync(()=>{ul=!0,Mn.post({$:"spawn",pid:Vt})});const ap=document.getElementById("game"),Yo=new O2({canvas:ap,antialias:!0});Yo.setPixelRatio(Math.min(devicePixelRatio,1.5));const pn=new B2;pn.background=new it("#1a1410");pn.add(vb(Mt));const cp=new _b(Mt);pn.add(cp.mesh);new yb(pn,Mt,cp);const lp=new Fb(Mt),Kl=new Db(Mt);pn.add(lp.group,Kl.group);const ed=fa.map(()=>0);function nM(n){n.doors.forEach((e,t)=>{if(e===ed[t])return;ed[t]=e;const i=fa[t],r=Mt.objectAt(i.tx,i.tz);r&&Mt.replace(r,e?"fence_gate_open":"fence_gate"),Kl.dirty=!0})}const td=new Map;function iM(n){let e=td.get(n);if(!e){const t=document.createElement("div");t.className="work-ring",t.innerHTML=`<svg viewBox="0 0 40 40">
  <circle cx="20" cy="20" r="15" fill="rgba(30,21,14,.55)" stroke="#1e150e" stroke-width="7"/>
  <circle class="arc" cx="20" cy="20" r="15" fill="none" stroke="#e8c46a" stroke-width="4"
    stroke-linecap="round" pathLength="1" stroke-dasharray="1" stroke-dashoffset="1" transform="rotate(-90 20 20)"/>
</svg>`,document.body.append(t),td.set(n,e={el:t,arc:t.querySelector(".arc")})}return e}const nd=(n,e,t)=>{const i=new X(n,e,t).project(It.camera);return{x:(i.x+1)/2*innerWidth,y:(1-i.y)/2*innerHeight}},It=new Gx(innerWidth/innerHeight);Pt.uStretch.value=.55+.45/Math.cos(It.pitch);It.focus.set(Ps.spawnX/1e3,0,Ps.spawnZ/1e3);const Ht=new Kx(ap),rM=new Xx(document.getElementById("compass")),sM=document.getElementById("debug"),oM=new jx(.3),fp=16,aM={slime:"player",masked:"vs_masked",puddle:"vs_puddle",ghost:"vs_ghost",hunter:"scarecrow"},vr=Object.fromEntries(Object.entries(aM).map(([n,e])=>[n,new Os(pn,e,fp)])),id=new Mb(pn,fp),cc=new Map,dl=1.9,cM=new Os(pn,"vs_cage",4),up=new Os(pn,"fire_flame",4);for(const n of Zl)cM.add(n.x/1e3,0,n.z/1e3,dl),up.add(n.x/1e3,0,n.z/1e3,0);const rd=new Os(pn,"vs_mask",8),bo=[],sd=new Map;function lM(n){let e=sd.get(n);return e||(e=document.createElement("div"),e.className="life-pips",e.innerHTML="<i></i><i></i><i></i><i></i>",document.body.append(e),sd.set(n,e)),e}function dp(){Yo.setSize(innerWidth,innerHeight,!1),It.camera.aspect=innerWidth/innerHeight,It.camera.updateProjectionMatrix()}addEventListener("resize",dp);dp();function fM(){const n=(Ht.isDown("KeyW")?1:0)-(Ht.isDown("KeyS")?1:0),e=(Ht.isDown("KeyD")?1:0)-(Ht.isDown("KeyA")?1:0);if(!n&&!e)return Sn;const t=It.basis(),i=t.fx*n+t.rx*e,r=t.fz*n+t.rz*e,s=Math.atan2(r,i);return(Math.round(s/(Math.PI/4))%8+8)%8}let od=Sn,ad=0,cd=performance.now();function hp(n){const e=Math.min(.05,(n-cd)/1e3);if(cd=n,Ht.wasPressed("KeyQ")&&It.rotate(-1),Ht.wasPressed("KeyE")&&It.rotate(1),Ht.wheel&&It.zoom(Ht.wheel>0?1.12:1/1.12),ul){Ht.wasPressed("Space")&&Mn.post({$:"use",pid:Vt}),Ht.wasPressed("KeyF")&&Mn.post({$:"act",pid:Vt}),Ht.wasPressed("KeyC")&&Mn.post({$:"melt",pid:Vt});const l=Ht.isDown("ShiftLeft")||Ht.isDown("ShiftRight")?1:0;if(l!==ad&&(Mn.post({$:"run",pid:Vt,on:l}),ad=l),Ht.wasPressed("KeyH")){const u=Mn.compute_render_state().players[Vt];u&&Mn.post({$:"role",pid:Vt,r:u.role===qn?Lo:qn})}const f=fM();f!==od&&(Mn.post({$:"dir",pid:Vt,d:f}),od=f)}const t=ul?Mn.compute_render_state():ip(Ps);nM(t),lp.update(),Kl.update();const i=It.basis(),r=1-Math.exp(-e*18);for(const l in t.players){const f=Number(l),u=t.players[f],h=u.x/1e3,d=u.z/1e3;let _=cc.get(f);_||(_={slots:Object.fromEntries(Object.keys(vr).map(y=>[y,vr[y].add(h,0,d,0)])),shadow:id.add(h,d,.42),x:h,z:d,y:0,facing:1,phase:0},cc.set(f,_));const g=h-_.x,m=d-_.z;_.x+=g*r,_.z+=m*r,_.y+=((u.by?1.25:0)-_.y)*r;const p=g*i.rx+m*i.rz;Math.abs(p)>.01&&(_.facing=p>0?1:-1);const S=u.d!==Sn&&!u.by&&u.cage<0&&u.hp>0,E=u.role===qn,b=E?"hunter":u.hp<=0?"ghost":u.form===Sr?"puddle":u.mask?"masked":"slime";let P=0,R=1+.035*Math.sin(n/420+f);if(S){_.phase=(_.phase+e/(b==="puddle"?.5:.34))%1;const v=Math.sin(Math.PI*_.phase);b==="puddle"?R=1+.1*v:(P=v*.22,R=.84+.26*v)}t.tick<u.reformEnd&&(R*=.35+.65*(1-(u.reformEnd-t.tick)/ti)),u.by&&(R=1+.12*Math.sin(n/60));const A=b==="hunter"?1.1:b==="puddle"||b==="ghost"?1.3:1.15;for(const v of Object.keys(vr)){const y=v===b,I=y?b==="slime"||b==="masked"?A/Math.sqrt(R):A:0;vr[v].set(_.slots[v],_.x,_.y+(E?P*.4:P),_.z,I*_.facing),y&&vr[v].setSquash(_.slots[v],b==="slime"||b==="masked"?R*Math.sqrt(R):R)}const T=iM(f);if(u.act>=0){const v=Math.min(1,(t.tick-u.actStart)/(u.actEnd-u.actStart)),y=nd(_.x,1.05*Pt.uStretch.value,_.z);T.el.style.display="block",T.el.style.transform=`translate(${y.x-26}px, ${y.y-52}px)`,T.arc.setAttribute("stroke-dashoffset",String(1-v)),vr[b].setSquash(_.slots[b],1+.08*Math.sin(n/70))}else T.el.style.display="none";const x=lM(f);if(!E&&u.hp>0&&(u.hp<cl||u.cage>=0)){const v=nd(_.x,_.y+(b==="puddle"?.5:1.15)*Pt.uStretch.value,_.z);x.style.display="flex",x.style.transform=`translate(${v.x-34}px, ${v.y-18}px)`,x.querySelectorAll("i").forEach((y,I)=>y.style.setProperty("--f",String(Math.max(0,Math.min(1,(u.hp-I*Lr)/Lr)))))}else x.style.display="none";id.move(_.shadow,_.x,_.z,b==="puddle"||b==="ghost"?0:.42-P*.4)}const s=It.basis();Zl.forEach((l,f)=>{const h=Object.values(t.players).some(d=>d.cage===f&&d.hp>d.burnTo)?.75+.06*Math.sin(n/90+f):.3;up.set(f,l.x/1e3+s.rx*rc.x*dl,rc.y*Pt.uStretch.value,l.z/1e3+s.rz*rc.x*dl,h)});for(let l=0;l*2<t.masks.length||l<bo.length;l++){l>=bo.length&&bo.push(rd.add(0,0,0,0));const f=l*2<t.masks.length;rd.set(bo[l],f?t.masks[l*2]/1e3:0,0,f?t.masks[l*2+1]/1e3:0,f?.55:0)}const a=cc.get(Vt);a?It.update(e,new X(a.x,0,a.z)):It.update(e,It.focus),oM.apply(Pt.uTint.value,Pt.uDesat,pn.background,Pt.uVig),Yo.getDrawingBufferSize(Pt.uRes.value),Pt.uYaw.value=It.yaw,rM.update(It.yaw),Yo.render(pn,It.camera);const o=t.players[Vt],c=o&&o.role===qn?` · breath ${Math.round(100*o.stam/al)}%`:"";sM.textContent=`room ${Dr} · ${ps} · ${Object.keys(t.players).length} players · tick ${t.tick} · ping ${Math.round(Mn.ping())} ms${c}`,Ht.endFrame(),requestAnimationFrame(hp)}requestAnimationFrame(hp);
