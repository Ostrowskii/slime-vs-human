var p0=Object.defineProperty;var m0=(t,e,n)=>e in t?p0(t,e,{enumerable:!0,configurable:!0,writable:!0,value:n}):t[e]=n;var q=(t,e,n)=>m0(t,typeof e!="symbol"?e+"":e,n);(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const r of document.querySelectorAll('link[rel="modulepreload"]'))i(r);new MutationObserver(r=>{for(const s of r)if(s.type==="childList")for(const o of s.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&i(o)}).observe(document,{childList:!0,subtree:!0});function n(r){const s={};return r.integrity&&(s.integrity=r.integrity),r.referrerPolicy&&(s.referrerPolicy=r.referrerPolicy),r.crossOrigin==="use-credentials"?s.credentials="include":r.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function i(r){if(r.ep)return;r.ep=!0;const s=n(r);fetch(r.href,s)}})();/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Cf="170",_0=0,Au=1,g0=2,jh=1,v0=2,ui=3,Zi=0,fn=1,Vn=2,$i=0,rs=1,Ru=2,Cu=3,Pu=4,x0=5,dr=100,b0=101,y0=102,M0=103,S0=104,w0=200,E0=201,T0=202,A0=203,pl=204,ml=205,R0=206,C0=207,P0=208,I0=209,L0=210,D0=211,U0=212,N0=213,k0=214,_l=0,gl=1,vl=2,ps=3,xl=4,bl=5,yl=6,Ml=7,Kh=0,O0=1,F0=2,qi=0,B0=1,z0=2,H0=3,V0=4,G0=5,W0=6,X0=7,Zh=300,ms=301,_s=302,Sl=303,wl=304,Ka=306,Aa=1e3,mr=1001,El=1002,Sn=1003,$0=1004,Lo=1005,Wn=1006,dc=1007,_r=1008,bi=1009,Jh=1010,Qh=1011,ao=1012,Pf=1013,Sr=1014,Jn=1015,yo=1016,If=1017,Lf=1018,gs=1020,ep=35902,tp=1021,np=1022,Xn=1023,ip=1024,rp=1025,ss=1026,vs=1027,Df=1028,Uf=1029,sp=1030,Nf=1031,kf=1033,ha=33776,pa=33777,ma=33778,_a=33779,Tl=35840,Al=35841,Rl=35842,Cl=35843,Pl=36196,Il=37492,Ll=37496,Dl=37808,Ul=37809,Nl=37810,kl=37811,Ol=37812,Fl=37813,Bl=37814,zl=37815,Hl=37816,Vl=37817,Gl=37818,Wl=37819,Xl=37820,$l=37821,ga=36492,ql=36494,Yl=36495,op=36283,jl=36284,Kl=36285,Zl=36286,q0=3200,Y0=3201,j0=0,K0=1,Hi="",Zt="srgb",Ss="srgb-linear",Za="linear",ut="srgb",Pr=7680,Iu=519,Z0=512,J0=513,Q0=514,ap=515,e_=516,t_=517,n_=518,i_=519,Lu=35044,Du="300 es",_i=2e3,Ra=2001;class ws{addEventListener(e,n){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(n)===-1&&i[e].push(n)}hasEventListener(e,n){if(this._listeners===void 0)return!1;const i=this._listeners;return i[e]!==void 0&&i[e].indexOf(n)!==-1}removeEventListener(e,n){if(this._listeners===void 0)return;const r=this._listeners[e];if(r!==void 0){const s=r.indexOf(n);s!==-1&&r.splice(s,1)}}dispatchEvent(e){if(this._listeners===void 0)return;const i=this._listeners[e.type];if(i!==void 0){e.target=this;const r=i.slice(0);for(let s=0,o=r.length;s<o;s++)r[s].call(this,e);e.target=null}}}const qt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let Uu=1234567;const Qs=Math.PI/180,co=180/Math.PI;function Es(){const t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(qt[t&255]+qt[t>>8&255]+qt[t>>16&255]+qt[t>>24&255]+"-"+qt[e&255]+qt[e>>8&255]+"-"+qt[e>>16&15|64]+qt[e>>24&255]+"-"+qt[n&63|128]+qt[n>>8&255]+"-"+qt[n>>16&255]+qt[n>>24&255]+qt[i&255]+qt[i>>8&255]+qt[i>>16&255]+qt[i>>24&255]).toLowerCase()}function an(t,e,n){return Math.max(e,Math.min(n,t))}function Of(t,e){return(t%e+e)%e}function r_(t,e,n,i,r){return i+(t-e)*(r-i)/(n-e)}function s_(t,e,n){return t!==e?(n-t)/(e-t):0}function eo(t,e,n){return(1-n)*t+n*e}function o_(t,e,n,i){return eo(t,e,1-Math.exp(-n*i))}function a_(t,e=1){return e-Math.abs(Of(t,e*2)-e)}function c_(t,e,n){return t<=e?0:t>=n?1:(t=(t-e)/(n-e),t*t*(3-2*t))}function l_(t,e,n){return t<=e?0:t>=n?1:(t=(t-e)/(n-e),t*t*t*(t*(t*6-15)+10))}function f_(t,e){return t+Math.floor(Math.random()*(e-t+1))}function u_(t,e){return t+Math.random()*(e-t)}function d_(t){return t*(.5-Math.random())}function h_(t){t!==void 0&&(Uu=t);let e=Uu+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function p_(t){return t*Qs}function m_(t){return t*co}function __(t){return(t&t-1)===0&&t!==0}function g_(t){return Math.pow(2,Math.ceil(Math.log(t)/Math.LN2))}function v_(t){return Math.pow(2,Math.floor(Math.log(t)/Math.LN2))}function x_(t,e,n,i,r){const s=Math.cos,o=Math.sin,a=s(n/2),c=o(n/2),l=s((e+i)/2),f=o((e+i)/2),u=s((e-i)/2),m=o((e-i)/2),p=s((i-e)/2),_=o((i-e)/2);switch(r){case"XYX":t.set(a*f,c*u,c*m,a*l);break;case"YZY":t.set(c*m,a*f,c*u,a*l);break;case"ZXZ":t.set(c*u,c*m,a*f,a*l);break;case"XZX":t.set(a*f,c*_,c*p,a*l);break;case"YXY":t.set(c*p,a*f,c*_,a*l);break;case"ZYZ":t.set(c*_,c*p,a*f,a*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+r)}}function Kr(t,e){switch(e.constructor){case Float32Array:return t;case Uint32Array:return t/4294967295;case Uint16Array:return t/65535;case Uint8Array:return t/255;case Int32Array:return Math.max(t/2147483647,-1);case Int16Array:return Math.max(t/32767,-1);case Int8Array:return Math.max(t/127,-1);default:throw new Error("Invalid component type.")}}function sn(t,e){switch(e.constructor){case Float32Array:return t;case Uint32Array:return Math.round(t*4294967295);case Uint16Array:return Math.round(t*65535);case Uint8Array:return Math.round(t*255);case Int32Array:return Math.round(t*2147483647);case Int16Array:return Math.round(t*32767);case Int8Array:return Math.round(t*127);default:throw new Error("Invalid component type.")}}const Nu={DEG2RAD:Qs,RAD2DEG:co,generateUUID:Es,clamp:an,euclideanModulo:Of,mapLinear:r_,inverseLerp:s_,lerp:eo,damp:o_,pingpong:a_,smoothstep:c_,smootherstep:l_,randInt:f_,randFloat:u_,randFloatSpread:d_,seededRandom:h_,degToRad:p_,radToDeg:m_,isPowerOfTwo:__,ceilPowerOfTwo:g_,floorPowerOfTwo:v_,setQuaternionFromProperEuler:x_,normalize:sn,denormalize:Kr};class pt{constructor(e=0,n=0){pt.prototype.isVector2=!0,this.x=e,this.y=n}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,n){return this.x=e,this.y=n,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,n){switch(e){case 0:this.x=n;break;case 1:this.y=n;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,n){return this.x=e.x+n.x,this.y=e.y+n.y,this}addScaledVector(e,n){return this.x+=e.x*n,this.y+=e.y*n,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,n){return this.x=e.x-n.x,this.y=e.y-n.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const n=this.x,i=this.y,r=e.elements;return this.x=r[0]*n+r[3]*i+r[6],this.y=r[1]*n+r[4]*i+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,n){return this.x=Math.max(e.x,Math.min(n.x,this.x)),this.y=Math.max(e.y,Math.min(n.y,this.y)),this}clampScalar(e,n){return this.x=Math.max(e,Math.min(n,this.x)),this.y=Math.max(e,Math.min(n,this.y)),this}clampLength(e,n){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(n,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const n=Math.sqrt(this.lengthSq()*e.lengthSq());if(n===0)return Math.PI/2;const i=this.dot(e)/n;return Math.acos(an(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const n=this.x-e.x,i=this.y-e.y;return n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,n){return this.x+=(e.x-this.x)*n,this.y+=(e.y-this.y)*n,this}lerpVectors(e,n,i){return this.x=e.x+(n.x-e.x)*i,this.y=e.y+(n.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,n=0){return this.x=e[n],this.y=e[n+1],this}toArray(e=[],n=0){return e[n]=this.x,e[n+1]=this.y,e}fromBufferAttribute(e,n){return this.x=e.getX(n),this.y=e.getY(n),this}rotateAround(e,n){const i=Math.cos(n),r=Math.sin(n),s=this.x-e.x,o=this.y-e.y;return this.x=s*i-o*r+e.x,this.y=s*r+o*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Ke{constructor(e,n,i,r,s,o,a,c,l){Ke.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,n,i,r,s,o,a,c,l)}set(e,n,i,r,s,o,a,c,l){const f=this.elements;return f[0]=e,f[1]=r,f[2]=a,f[3]=n,f[4]=s,f[5]=c,f[6]=i,f[7]=o,f[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const n=this.elements,i=e.elements;return n[0]=i[0],n[1]=i[1],n[2]=i[2],n[3]=i[3],n[4]=i[4],n[5]=i[5],n[6]=i[6],n[7]=i[7],n[8]=i[8],this}extractBasis(e,n,i){return e.setFromMatrix3Column(this,0),n.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const n=e.elements;return this.set(n[0],n[4],n[8],n[1],n[5],n[9],n[2],n[6],n[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,n){const i=e.elements,r=n.elements,s=this.elements,o=i[0],a=i[3],c=i[6],l=i[1],f=i[4],u=i[7],m=i[2],p=i[5],_=i[8],b=r[0],d=r[3],h=r[6],A=r[1],R=r[4],T=r[7],y=r[2],M=r[5],x=r[8];return s[0]=o*b+a*A+c*y,s[3]=o*d+a*R+c*M,s[6]=o*h+a*T+c*x,s[1]=l*b+f*A+u*y,s[4]=l*d+f*R+u*M,s[7]=l*h+f*T+u*x,s[2]=m*b+p*A+_*y,s[5]=m*d+p*R+_*M,s[8]=m*h+p*T+_*x,this}multiplyScalar(e){const n=this.elements;return n[0]*=e,n[3]*=e,n[6]*=e,n[1]*=e,n[4]*=e,n[7]*=e,n[2]*=e,n[5]*=e,n[8]*=e,this}determinant(){const e=this.elements,n=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],c=e[6],l=e[7],f=e[8];return n*o*f-n*a*l-i*s*f+i*a*c+r*s*l-r*o*c}invert(){const e=this.elements,n=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],c=e[6],l=e[7],f=e[8],u=f*o-a*l,m=a*c-f*s,p=l*s-o*c,_=n*u+i*m+r*p;if(_===0)return this.set(0,0,0,0,0,0,0,0,0);const b=1/_;return e[0]=u*b,e[1]=(r*l-f*i)*b,e[2]=(a*i-r*o)*b,e[3]=m*b,e[4]=(f*n-r*c)*b,e[5]=(r*s-a*n)*b,e[6]=p*b,e[7]=(i*c-l*n)*b,e[8]=(o*n-i*s)*b,this}transpose(){let e;const n=this.elements;return e=n[1],n[1]=n[3],n[3]=e,e=n[2],n[2]=n[6],n[6]=e,e=n[5],n[5]=n[7],n[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const n=this.elements;return e[0]=n[0],e[1]=n[3],e[2]=n[6],e[3]=n[1],e[4]=n[4],e[5]=n[7],e[6]=n[2],e[7]=n[5],e[8]=n[8],this}setUvTransform(e,n,i,r,s,o,a){const c=Math.cos(s),l=Math.sin(s);return this.set(i*c,i*l,-i*(c*o+l*a)+o+e,-r*l,r*c,-r*(-l*o+c*a)+a+n,0,0,1),this}scale(e,n){return this.premultiply(hc.makeScale(e,n)),this}rotate(e){return this.premultiply(hc.makeRotation(-e)),this}translate(e,n){return this.premultiply(hc.makeTranslation(e,n)),this}makeTranslation(e,n){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,n,0,0,1),this}makeRotation(e){const n=Math.cos(e),i=Math.sin(e);return this.set(n,-i,0,i,n,0,0,0,1),this}makeScale(e,n){return this.set(e,0,0,0,n,0,0,0,1),this}equals(e){const n=this.elements,i=e.elements;for(let r=0;r<9;r++)if(n[r]!==i[r])return!1;return!0}fromArray(e,n=0){for(let i=0;i<9;i++)this.elements[i]=e[i+n];return this}toArray(e=[],n=0){const i=this.elements;return e[n]=i[0],e[n+1]=i[1],e[n+2]=i[2],e[n+3]=i[3],e[n+4]=i[4],e[n+5]=i[5],e[n+6]=i[6],e[n+7]=i[7],e[n+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const hc=new Ke;function cp(t){for(let e=t.length-1;e>=0;--e)if(t[e]>=65535)return!0;return!1}function Ca(t){return document.createElementNS("http://www.w3.org/1999/xhtml",t)}function b_(){const t=Ca("canvas");return t.style.display="block",t}const ku={};function $s(t){t in ku||(ku[t]=!0,console.warn(t))}function y_(t,e,n){return new Promise(function(i,r){function s(){switch(t.clientWaitSync(e,t.SYNC_FLUSH_COMMANDS_BIT,0)){case t.WAIT_FAILED:r();break;case t.TIMEOUT_EXPIRED:setTimeout(s,n);break;default:i()}}setTimeout(s,n)})}function M_(t){const e=t.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function S_(t){const e=t.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}const it={enabled:!0,workingColorSpace:Ss,spaces:{},convert:function(t,e,n){return this.enabled===!1||e===n||!e||!n||(this.spaces[e].transfer===ut&&(t.r=xi(t.r),t.g=xi(t.g),t.b=xi(t.b)),this.spaces[e].primaries!==this.spaces[n].primaries&&(t.applyMatrix3(this.spaces[e].toXYZ),t.applyMatrix3(this.spaces[n].fromXYZ)),this.spaces[n].transfer===ut&&(t.r=os(t.r),t.g=os(t.g),t.b=os(t.b))),t},fromWorkingColorSpace:function(t,e){return this.convert(t,this.workingColorSpace,e)},toWorkingColorSpace:function(t,e){return this.convert(t,e,this.workingColorSpace)},getPrimaries:function(t){return this.spaces[t].primaries},getTransfer:function(t){return t===Hi?Za:this.spaces[t].transfer},getLuminanceCoefficients:function(t,e=this.workingColorSpace){return t.fromArray(this.spaces[e].luminanceCoefficients)},define:function(t){Object.assign(this.spaces,t)},_getMatrix:function(t,e,n){return t.copy(this.spaces[e].toXYZ).multiply(this.spaces[n].fromXYZ)},_getDrawingBufferColorSpace:function(t){return this.spaces[t].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(t=this.workingColorSpace){return this.spaces[t].workingColorSpaceConfig.unpackColorSpace}};function xi(t){return t<.04045?t*.0773993808:Math.pow(t*.9478672986+.0521327014,2.4)}function os(t){return t<.0031308?t*12.92:1.055*Math.pow(t,.41666)-.055}const Ou=[.64,.33,.3,.6,.15,.06],Fu=[.2126,.7152,.0722],Bu=[.3127,.329],zu=new Ke().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Hu=new Ke().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);it.define({[Ss]:{primaries:Ou,whitePoint:Bu,transfer:Za,toXYZ:zu,fromXYZ:Hu,luminanceCoefficients:Fu,workingColorSpaceConfig:{unpackColorSpace:Zt},outputColorSpaceConfig:{drawingBufferColorSpace:Zt}},[Zt]:{primaries:Ou,whitePoint:Bu,transfer:ut,toXYZ:zu,fromXYZ:Hu,luminanceCoefficients:Fu,outputColorSpaceConfig:{drawingBufferColorSpace:Zt}}});let Ir;class w_{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Ir===void 0&&(Ir=Ca("canvas")),Ir.width=e.width,Ir.height=e.height;const i=Ir.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),n=Ir}return n.width>2048||n.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),n.toDataURL("image/jpeg",.6)):n.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const n=Ca("canvas");n.width=e.width,n.height=e.height;const i=n.getContext("2d");i.drawImage(e,0,0,e.width,e.height);const r=i.getImageData(0,0,e.width,e.height),s=r.data;for(let o=0;o<s.length;o++)s[o]=xi(s[o]/255)*255;return i.putImageData(r,0,0),n}else if(e.data){const n=e.data.slice(0);for(let i=0;i<n.length;i++)n instanceof Uint8Array||n instanceof Uint8ClampedArray?n[i]=Math.floor(xi(n[i]/255)*255):n[i]=xi(n[i]);return{data:n,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let E_=0;class lp{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:E_++}),this.uuid=Es(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const n=e===void 0||typeof e=="string";if(!n&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let o=0,a=r.length;o<a;o++)r[o].isDataTexture?s.push(pc(r[o].image)):s.push(pc(r[o]))}else s=pc(r);i.url=s}return n||(e.images[this.uuid]=i),i}}function pc(t){return typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap?w_.getDataURL(t):t.data?{data:Array.from(t.data),width:t.width,height:t.height,type:t.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let T_=0;class tn extends ws{constructor(e=tn.DEFAULT_IMAGE,n=tn.DEFAULT_MAPPING,i=mr,r=mr,s=Wn,o=_r,a=Xn,c=bi,l=tn.DEFAULT_ANISOTROPY,f=Hi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:T_++}),this.uuid=Es(),this.name="",this.source=new lp(e),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=i,this.wrapT=r,this.magFilter=s,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new pt(0,0),this.repeat=new pt(1,1),this.center=new pt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ke,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=f,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){const n=e===void 0||typeof e=="string";if(!n&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),n||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Zh)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Aa:e.x=e.x-Math.floor(e.x);break;case mr:e.x=e.x<0?0:1;break;case El:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Aa:e.y=e.y-Math.floor(e.y);break;case mr:e.y=e.y<0?0:1;break;case El:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}tn.DEFAULT_IMAGE=null;tn.DEFAULT_MAPPING=Zh;tn.DEFAULT_ANISOTROPY=1;class Rt{constructor(e=0,n=0,i=0,r=1){Rt.prototype.isVector4=!0,this.x=e,this.y=n,this.z=i,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,n,i,r){return this.x=e,this.y=n,this.z=i,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,n){switch(e){case 0:this.x=n;break;case 1:this.y=n;break;case 2:this.z=n;break;case 3:this.w=n;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,n){return this.x=e.x+n.x,this.y=e.y+n.y,this.z=e.z+n.z,this.w=e.w+n.w,this}addScaledVector(e,n){return this.x+=e.x*n,this.y+=e.y*n,this.z+=e.z*n,this.w+=e.w*n,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,n){return this.x=e.x-n.x,this.y=e.y-n.y,this.z=e.z-n.z,this.w=e.w-n.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const n=this.x,i=this.y,r=this.z,s=this.w,o=e.elements;return this.x=o[0]*n+o[4]*i+o[8]*r+o[12]*s,this.y=o[1]*n+o[5]*i+o[9]*r+o[13]*s,this.z=o[2]*n+o[6]*i+o[10]*r+o[14]*s,this.w=o[3]*n+o[7]*i+o[11]*r+o[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const n=Math.sqrt(1-e.w*e.w);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let n,i,r,s;const c=e.elements,l=c[0],f=c[4],u=c[8],m=c[1],p=c[5],_=c[9],b=c[2],d=c[6],h=c[10];if(Math.abs(f-m)<.01&&Math.abs(u-b)<.01&&Math.abs(_-d)<.01){if(Math.abs(f+m)<.1&&Math.abs(u+b)<.1&&Math.abs(_+d)<.1&&Math.abs(l+p+h-3)<.1)return this.set(1,0,0,0),this;n=Math.PI;const R=(l+1)/2,T=(p+1)/2,y=(h+1)/2,M=(f+m)/4,x=(u+b)/4,S=(_+d)/4;return R>T&&R>y?R<.01?(i=0,r=.707106781,s=.707106781):(i=Math.sqrt(R),r=M/i,s=x/i):T>y?T<.01?(i=.707106781,r=0,s=.707106781):(r=Math.sqrt(T),i=M/r,s=S/r):y<.01?(i=.707106781,r=.707106781,s=0):(s=Math.sqrt(y),i=x/s,r=S/s),this.set(i,r,s,n),this}let A=Math.sqrt((d-_)*(d-_)+(u-b)*(u-b)+(m-f)*(m-f));return Math.abs(A)<.001&&(A=1),this.x=(d-_)/A,this.y=(u-b)/A,this.z=(m-f)/A,this.w=Math.acos((l+p+h-1)/2),this}setFromMatrixPosition(e){const n=e.elements;return this.x=n[12],this.y=n[13],this.z=n[14],this.w=n[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,n){return this.x=Math.max(e.x,Math.min(n.x,this.x)),this.y=Math.max(e.y,Math.min(n.y,this.y)),this.z=Math.max(e.z,Math.min(n.z,this.z)),this.w=Math.max(e.w,Math.min(n.w,this.w)),this}clampScalar(e,n){return this.x=Math.max(e,Math.min(n,this.x)),this.y=Math.max(e,Math.min(n,this.y)),this.z=Math.max(e,Math.min(n,this.z)),this.w=Math.max(e,Math.min(n,this.w)),this}clampLength(e,n){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(n,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,n){return this.x+=(e.x-this.x)*n,this.y+=(e.y-this.y)*n,this.z+=(e.z-this.z)*n,this.w+=(e.w-this.w)*n,this}lerpVectors(e,n,i){return this.x=e.x+(n.x-e.x)*i,this.y=e.y+(n.y-e.y)*i,this.z=e.z+(n.z-e.z)*i,this.w=e.w+(n.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,n=0){return this.x=e[n],this.y=e[n+1],this.z=e[n+2],this.w=e[n+3],this}toArray(e=[],n=0){return e[n]=this.x,e[n+1]=this.y,e[n+2]=this.z,e[n+3]=this.w,e}fromBufferAttribute(e,n){return this.x=e.getX(n),this.y=e.getY(n),this.z=e.getZ(n),this.w=e.getW(n),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class A_ extends ws{constructor(e=1,n=1,i={}){super(),this.isRenderTarget=!0,this.width=e,this.height=n,this.depth=1,this.scissor=new Rt(0,0,e,n),this.scissorTest=!1,this.viewport=new Rt(0,0,e,n);const r={width:e,height:n,depth:1};i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Wn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},i);const s=new tn(r,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace);s.flipY=!1,s.generateMipmaps=i.generateMipmaps,s.internalFormat=i.internalFormat,this.textures=[];const o=i.count;for(let a=0;a<o;a++)this.textures[a]=s.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.depthTexture=i.depthTexture,this.samples=i.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,n,i=1){if(this.width!==e||this.height!==n||this.depth!==i){this.width=e,this.height=n,this.depth=i;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=e,this.textures[r].image.height=n,this.textures[r].image.depth=i;this.dispose()}this.viewport.set(0,0,e,n),this.scissor.set(0,0,e,n)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let i=0,r=e.textures.length;i<r;i++)this.textures[i]=e.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0;const n=Object.assign({},e.texture.image);return this.texture.source=new lp(n),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class wr extends A_{constructor(e=1,n=1,i={}){super(e,n,i),this.isWebGLRenderTarget=!0}}class fp extends tn{constructor(e=null,n=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:n,height:i,depth:r},this.magFilter=Sn,this.minFilter=Sn,this.wrapR=mr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class R_ extends tn{constructor(e=null,n=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:n,height:i,depth:r},this.magFilter=Sn,this.minFilter=Sn,this.wrapR=mr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Mo{constructor(e=0,n=0,i=0,r=1){this.isQuaternion=!0,this._x=e,this._y=n,this._z=i,this._w=r}static slerpFlat(e,n,i,r,s,o,a){let c=i[r+0],l=i[r+1],f=i[r+2],u=i[r+3];const m=s[o+0],p=s[o+1],_=s[o+2],b=s[o+3];if(a===0){e[n+0]=c,e[n+1]=l,e[n+2]=f,e[n+3]=u;return}if(a===1){e[n+0]=m,e[n+1]=p,e[n+2]=_,e[n+3]=b;return}if(u!==b||c!==m||l!==p||f!==_){let d=1-a;const h=c*m+l*p+f*_+u*b,A=h>=0?1:-1,R=1-h*h;if(R>Number.EPSILON){const y=Math.sqrt(R),M=Math.atan2(y,h*A);d=Math.sin(d*M)/y,a=Math.sin(a*M)/y}const T=a*A;if(c=c*d+m*T,l=l*d+p*T,f=f*d+_*T,u=u*d+b*T,d===1-a){const y=1/Math.sqrt(c*c+l*l+f*f+u*u);c*=y,l*=y,f*=y,u*=y}}e[n]=c,e[n+1]=l,e[n+2]=f,e[n+3]=u}static multiplyQuaternionsFlat(e,n,i,r,s,o){const a=i[r],c=i[r+1],l=i[r+2],f=i[r+3],u=s[o],m=s[o+1],p=s[o+2],_=s[o+3];return e[n]=a*_+f*u+c*p-l*m,e[n+1]=c*_+f*m+l*u-a*p,e[n+2]=l*_+f*p+a*m-c*u,e[n+3]=f*_-a*u-c*m-l*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,n,i,r){return this._x=e,this._y=n,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,n=!0){const i=e._x,r=e._y,s=e._z,o=e._order,a=Math.cos,c=Math.sin,l=a(i/2),f=a(r/2),u=a(s/2),m=c(i/2),p=c(r/2),_=c(s/2);switch(o){case"XYZ":this._x=m*f*u+l*p*_,this._y=l*p*u-m*f*_,this._z=l*f*_+m*p*u,this._w=l*f*u-m*p*_;break;case"YXZ":this._x=m*f*u+l*p*_,this._y=l*p*u-m*f*_,this._z=l*f*_-m*p*u,this._w=l*f*u+m*p*_;break;case"ZXY":this._x=m*f*u-l*p*_,this._y=l*p*u+m*f*_,this._z=l*f*_+m*p*u,this._w=l*f*u-m*p*_;break;case"ZYX":this._x=m*f*u-l*p*_,this._y=l*p*u+m*f*_,this._z=l*f*_-m*p*u,this._w=l*f*u+m*p*_;break;case"YZX":this._x=m*f*u+l*p*_,this._y=l*p*u+m*f*_,this._z=l*f*_-m*p*u,this._w=l*f*u-m*p*_;break;case"XZY":this._x=m*f*u-l*p*_,this._y=l*p*u-m*f*_,this._z=l*f*_+m*p*u,this._w=l*f*u+m*p*_;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return n===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,n){const i=n/2,r=Math.sin(i);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){const n=e.elements,i=n[0],r=n[4],s=n[8],o=n[1],a=n[5],c=n[9],l=n[2],f=n[6],u=n[10],m=i+a+u;if(m>0){const p=.5/Math.sqrt(m+1);this._w=.25/p,this._x=(f-c)*p,this._y=(s-l)*p,this._z=(o-r)*p}else if(i>a&&i>u){const p=2*Math.sqrt(1+i-a-u);this._w=(f-c)/p,this._x=.25*p,this._y=(r+o)/p,this._z=(s+l)/p}else if(a>u){const p=2*Math.sqrt(1+a-i-u);this._w=(s-l)/p,this._x=(r+o)/p,this._y=.25*p,this._z=(c+f)/p}else{const p=2*Math.sqrt(1+u-i-a);this._w=(o-r)/p,this._x=(s+l)/p,this._y=(c+f)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,n){let i=e.dot(n)+1;return i<Number.EPSILON?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*n.z-e.z*n.y,this._y=e.z*n.x-e.x*n.z,this._z=e.x*n.y-e.y*n.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(an(this.dot(e),-1,1)))}rotateTowards(e,n){const i=this.angleTo(e);if(i===0)return this;const r=Math.min(1,n/i);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,n){const i=e._x,r=e._y,s=e._z,o=e._w,a=n._x,c=n._y,l=n._z,f=n._w;return this._x=i*f+o*a+r*l-s*c,this._y=r*f+o*c+s*a-i*l,this._z=s*f+o*l+i*c-r*a,this._w=o*f-i*a-r*c-s*l,this._onChangeCallback(),this}slerp(e,n){if(n===0)return this;if(n===1)return this.copy(e);const i=this._x,r=this._y,s=this._z,o=this._w;let a=o*e._w+i*e._x+r*e._y+s*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=i,this._y=r,this._z=s,this;const c=1-a*a;if(c<=Number.EPSILON){const p=1-n;return this._w=p*o+n*this._w,this._x=p*i+n*this._x,this._y=p*r+n*this._y,this._z=p*s+n*this._z,this.normalize(),this}const l=Math.sqrt(c),f=Math.atan2(l,a),u=Math.sin((1-n)*f)/l,m=Math.sin(n*f)/l;return this._w=o*u+this._w*m,this._x=i*u+this._x*m,this._y=r*u+this._y*m,this._z=s*u+this._z*m,this._onChangeCallback(),this}slerpQuaternions(e,n,i){return this.copy(e).slerp(n,i)}random(){const e=2*Math.PI*Math.random(),n=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(n),s*Math.cos(n))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,n=0){return this._x=e[n],this._y=e[n+1],this._z=e[n+2],this._w=e[n+3],this._onChangeCallback(),this}toArray(e=[],n=0){return e[n]=this._x,e[n+1]=this._y,e[n+2]=this._z,e[n+3]=this._w,e}fromBufferAttribute(e,n){return this._x=e.getX(n),this._y=e.getY(n),this._z=e.getZ(n),this._w=e.getW(n),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class te{constructor(e=0,n=0,i=0){te.prototype.isVector3=!0,this.x=e,this.y=n,this.z=i}set(e,n,i){return i===void 0&&(i=this.z),this.x=e,this.y=n,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,n){switch(e){case 0:this.x=n;break;case 1:this.y=n;break;case 2:this.z=n;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,n){return this.x=e.x+n.x,this.y=e.y+n.y,this.z=e.z+n.z,this}addScaledVector(e,n){return this.x+=e.x*n,this.y+=e.y*n,this.z+=e.z*n,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,n){return this.x=e.x-n.x,this.y=e.y-n.y,this.z=e.z-n.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,n){return this.x=e.x*n.x,this.y=e.y*n.y,this.z=e.z*n.z,this}applyEuler(e){return this.applyQuaternion(Vu.setFromEuler(e))}applyAxisAngle(e,n){return this.applyQuaternion(Vu.setFromAxisAngle(e,n))}applyMatrix3(e){const n=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*n+s[3]*i+s[6]*r,this.y=s[1]*n+s[4]*i+s[7]*r,this.z=s[2]*n+s[5]*i+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const n=this.x,i=this.y,r=this.z,s=e.elements,o=1/(s[3]*n+s[7]*i+s[11]*r+s[15]);return this.x=(s[0]*n+s[4]*i+s[8]*r+s[12])*o,this.y=(s[1]*n+s[5]*i+s[9]*r+s[13])*o,this.z=(s[2]*n+s[6]*i+s[10]*r+s[14])*o,this}applyQuaternion(e){const n=this.x,i=this.y,r=this.z,s=e.x,o=e.y,a=e.z,c=e.w,l=2*(o*r-a*i),f=2*(a*n-s*r),u=2*(s*i-o*n);return this.x=n+c*l+o*u-a*f,this.y=i+c*f+a*l-s*u,this.z=r+c*u+s*f-o*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const n=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*n+s[4]*i+s[8]*r,this.y=s[1]*n+s[5]*i+s[9]*r,this.z=s[2]*n+s[6]*i+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,n){return this.x=Math.max(e.x,Math.min(n.x,this.x)),this.y=Math.max(e.y,Math.min(n.y,this.y)),this.z=Math.max(e.z,Math.min(n.z,this.z)),this}clampScalar(e,n){return this.x=Math.max(e,Math.min(n,this.x)),this.y=Math.max(e,Math.min(n,this.y)),this.z=Math.max(e,Math.min(n,this.z)),this}clampLength(e,n){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(n,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,n){return this.x+=(e.x-this.x)*n,this.y+=(e.y-this.y)*n,this.z+=(e.z-this.z)*n,this}lerpVectors(e,n,i){return this.x=e.x+(n.x-e.x)*i,this.y=e.y+(n.y-e.y)*i,this.z=e.z+(n.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,n){const i=e.x,r=e.y,s=e.z,o=n.x,a=n.y,c=n.z;return this.x=r*c-s*a,this.y=s*o-i*c,this.z=i*a-r*o,this}projectOnVector(e){const n=e.lengthSq();if(n===0)return this.set(0,0,0);const i=e.dot(this)/n;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return mc.copy(this).projectOnVector(e),this.sub(mc)}reflect(e){return this.sub(mc.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const n=Math.sqrt(this.lengthSq()*e.lengthSq());if(n===0)return Math.PI/2;const i=this.dot(e)/n;return Math.acos(an(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const n=this.x-e.x,i=this.y-e.y,r=this.z-e.z;return n*n+i*i+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,n,i){const r=Math.sin(n)*e;return this.x=r*Math.sin(i),this.y=Math.cos(n)*e,this.z=r*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,n,i){return this.x=e*Math.sin(n),this.y=i,this.z=e*Math.cos(n),this}setFromMatrixPosition(e){const n=e.elements;return this.x=n[12],this.y=n[13],this.z=n[14],this}setFromMatrixScale(e){const n=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=n,this.y=i,this.z=r,this}setFromMatrixColumn(e,n){return this.fromArray(e.elements,n*4)}setFromMatrix3Column(e,n){return this.fromArray(e.elements,n*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,n=0){return this.x=e[n],this.y=e[n+1],this.z=e[n+2],this}toArray(e=[],n=0){return e[n]=this.x,e[n+1]=this.y,e[n+2]=this.z,e}fromBufferAttribute(e,n){return this.x=e.getX(n),this.y=e.getY(n),this.z=e.getZ(n),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,n=Math.random()*2-1,i=Math.sqrt(1-n*n);return this.x=i*Math.cos(e),this.y=n,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const mc=new te,Vu=new Mo;class Tr{constructor(e=new te(1/0,1/0,1/0),n=new te(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=n}set(e,n){return this.min.copy(e),this.max.copy(n),this}setFromArray(e){this.makeEmpty();for(let n=0,i=e.length;n<i;n+=3)this.expandByPoint(Fn.fromArray(e,n));return this}setFromBufferAttribute(e){this.makeEmpty();for(let n=0,i=e.count;n<i;n++)this.expandByPoint(Fn.fromBufferAttribute(e,n));return this}setFromPoints(e){this.makeEmpty();for(let n=0,i=e.length;n<i;n++)this.expandByPoint(e[n]);return this}setFromCenterAndSize(e,n){const i=Fn.copy(n).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,n=!1){return this.makeEmpty(),this.expandByObject(e,n)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,n=!1){e.updateWorldMatrix(!1,!1);const i=e.geometry;if(i!==void 0){const s=i.getAttribute("position");if(n===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=s.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,Fn):Fn.fromBufferAttribute(s,o),Fn.applyMatrix4(e.matrixWorld),this.expandByPoint(Fn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Do.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Do.copy(i.boundingBox)),Do.applyMatrix4(e.matrixWorld),this.union(Do)}const r=e.children;for(let s=0,o=r.length;s<o;s++)this.expandByObject(r[s],n);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,n){return n.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Fn),Fn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let n,i;return e.normal.x>0?(n=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(n=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(n+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(n+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(n+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(n+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),n<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Ls),Uo.subVectors(this.max,Ls),Lr.subVectors(e.a,Ls),Dr.subVectors(e.b,Ls),Ur.subVectors(e.c,Ls),Ai.subVectors(Dr,Lr),Ri.subVectors(Ur,Dr),ir.subVectors(Lr,Ur);let n=[0,-Ai.z,Ai.y,0,-Ri.z,Ri.y,0,-ir.z,ir.y,Ai.z,0,-Ai.x,Ri.z,0,-Ri.x,ir.z,0,-ir.x,-Ai.y,Ai.x,0,-Ri.y,Ri.x,0,-ir.y,ir.x,0];return!_c(n,Lr,Dr,Ur,Uo)||(n=[1,0,0,0,1,0,0,0,1],!_c(n,Lr,Dr,Ur,Uo))?!1:(No.crossVectors(Ai,Ri),n=[No.x,No.y,No.z],_c(n,Lr,Dr,Ur,Uo))}clampPoint(e,n){return n.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Fn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Fn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(ii[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ii[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ii[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ii[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ii[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ii[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ii[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ii[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ii),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}}const ii=[new te,new te,new te,new te,new te,new te,new te,new te],Fn=new te,Do=new Tr,Lr=new te,Dr=new te,Ur=new te,Ai=new te,Ri=new te,ir=new te,Ls=new te,Uo=new te,No=new te,rr=new te;function _c(t,e,n,i,r){for(let s=0,o=t.length-3;s<=o;s+=3){rr.fromArray(t,s);const a=r.x*Math.abs(rr.x)+r.y*Math.abs(rr.y)+r.z*Math.abs(rr.z),c=e.dot(rr),l=n.dot(rr),f=i.dot(rr);if(Math.max(-Math.max(c,l,f),Math.min(c,l,f))>a)return!1}return!0}const C_=new Tr,Ds=new te,gc=new te;class Ts{constructor(e=new te,n=-1){this.isSphere=!0,this.center=e,this.radius=n}set(e,n){return this.center.copy(e),this.radius=n,this}setFromPoints(e,n){const i=this.center;n!==void 0?i.copy(n):C_.setFromPoints(e).getCenter(i);let r=0;for(let s=0,o=e.length;s<o;s++)r=Math.max(r,i.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const n=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=n*n}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,n){const i=this.center.distanceToSquared(e);return n.copy(e),i>this.radius*this.radius&&(n.sub(this.center).normalize(),n.multiplyScalar(this.radius).add(this.center)),n}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Ds.subVectors(e,this.center);const n=Ds.lengthSq();if(n>this.radius*this.radius){const i=Math.sqrt(n),r=(i-this.radius)*.5;this.center.addScaledVector(Ds,r/i),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(gc.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Ds.copy(e.center).add(gc)),this.expandByPoint(Ds.copy(e.center).sub(gc))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}}const ri=new te,vc=new te,ko=new te,Ci=new te,xc=new te,Oo=new te,bc=new te;class P_{constructor(e=new te,n=new te(0,0,-1)){this.origin=e,this.direction=n}set(e,n){return this.origin.copy(e),this.direction.copy(n),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,n){return n.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ri)),this}closestPointToPoint(e,n){n.subVectors(e,this.origin);const i=n.dot(this.direction);return i<0?n.copy(this.origin):n.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const n=ri.subVectors(e,this.origin).dot(this.direction);return n<0?this.origin.distanceToSquared(e):(ri.copy(this.origin).addScaledVector(this.direction,n),ri.distanceToSquared(e))}distanceSqToSegment(e,n,i,r){vc.copy(e).add(n).multiplyScalar(.5),ko.copy(n).sub(e).normalize(),Ci.copy(this.origin).sub(vc);const s=e.distanceTo(n)*.5,o=-this.direction.dot(ko),a=Ci.dot(this.direction),c=-Ci.dot(ko),l=Ci.lengthSq(),f=Math.abs(1-o*o);let u,m,p,_;if(f>0)if(u=o*c-a,m=o*a-c,_=s*f,u>=0)if(m>=-_)if(m<=_){const b=1/f;u*=b,m*=b,p=u*(u+o*m+2*a)+m*(o*u+m+2*c)+l}else m=s,u=Math.max(0,-(o*m+a)),p=-u*u+m*(m+2*c)+l;else m=-s,u=Math.max(0,-(o*m+a)),p=-u*u+m*(m+2*c)+l;else m<=-_?(u=Math.max(0,-(-o*s+a)),m=u>0?-s:Math.min(Math.max(-s,-c),s),p=-u*u+m*(m+2*c)+l):m<=_?(u=0,m=Math.min(Math.max(-s,-c),s),p=m*(m+2*c)+l):(u=Math.max(0,-(o*s+a)),m=u>0?s:Math.min(Math.max(-s,-c),s),p=-u*u+m*(m+2*c)+l);else m=o>0?-s:s,u=Math.max(0,-(o*m+a)),p=-u*u+m*(m+2*c)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(vc).addScaledVector(ko,m),p}intersectSphere(e,n){ri.subVectors(e.center,this.origin);const i=ri.dot(this.direction),r=ri.dot(ri)-i*i,s=e.radius*e.radius;if(r>s)return null;const o=Math.sqrt(s-r),a=i-o,c=i+o;return c<0?null:a<0?this.at(c,n):this.at(a,n)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const n=e.normal.dot(this.direction);if(n===0)return e.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(e.normal)+e.constant)/n;return i>=0?i:null}intersectPlane(e,n){const i=this.distanceToPlane(e);return i===null?null:this.at(i,n)}intersectsPlane(e){const n=e.distanceToPoint(this.origin);return n===0||e.normal.dot(this.direction)*n<0}intersectBox(e,n){let i,r,s,o,a,c;const l=1/this.direction.x,f=1/this.direction.y,u=1/this.direction.z,m=this.origin;return l>=0?(i=(e.min.x-m.x)*l,r=(e.max.x-m.x)*l):(i=(e.max.x-m.x)*l,r=(e.min.x-m.x)*l),f>=0?(s=(e.min.y-m.y)*f,o=(e.max.y-m.y)*f):(s=(e.max.y-m.y)*f,o=(e.min.y-m.y)*f),i>o||s>r||((s>i||isNaN(i))&&(i=s),(o<r||isNaN(r))&&(r=o),u>=0?(a=(e.min.z-m.z)*u,c=(e.max.z-m.z)*u):(a=(e.max.z-m.z)*u,c=(e.min.z-m.z)*u),i>c||a>r)||((a>i||i!==i)&&(i=a),(c<r||r!==r)&&(r=c),r<0)?null:this.at(i>=0?i:r,n)}intersectsBox(e){return this.intersectBox(e,ri)!==null}intersectTriangle(e,n,i,r,s){xc.subVectors(n,e),Oo.subVectors(i,e),bc.crossVectors(xc,Oo);let o=this.direction.dot(bc),a;if(o>0){if(r)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Ci.subVectors(this.origin,e);const c=a*this.direction.dot(Oo.crossVectors(Ci,Oo));if(c<0)return null;const l=a*this.direction.dot(xc.cross(Ci));if(l<0||c+l>o)return null;const f=-a*Ci.dot(bc);return f<0?null:this.at(f/o,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class xt{constructor(e,n,i,r,s,o,a,c,l,f,u,m,p,_,b,d){xt.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,n,i,r,s,o,a,c,l,f,u,m,p,_,b,d)}set(e,n,i,r,s,o,a,c,l,f,u,m,p,_,b,d){const h=this.elements;return h[0]=e,h[4]=n,h[8]=i,h[12]=r,h[1]=s,h[5]=o,h[9]=a,h[13]=c,h[2]=l,h[6]=f,h[10]=u,h[14]=m,h[3]=p,h[7]=_,h[11]=b,h[15]=d,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new xt().fromArray(this.elements)}copy(e){const n=this.elements,i=e.elements;return n[0]=i[0],n[1]=i[1],n[2]=i[2],n[3]=i[3],n[4]=i[4],n[5]=i[5],n[6]=i[6],n[7]=i[7],n[8]=i[8],n[9]=i[9],n[10]=i[10],n[11]=i[11],n[12]=i[12],n[13]=i[13],n[14]=i[14],n[15]=i[15],this}copyPosition(e){const n=this.elements,i=e.elements;return n[12]=i[12],n[13]=i[13],n[14]=i[14],this}setFromMatrix3(e){const n=e.elements;return this.set(n[0],n[3],n[6],0,n[1],n[4],n[7],0,n[2],n[5],n[8],0,0,0,0,1),this}extractBasis(e,n,i){return e.setFromMatrixColumn(this,0),n.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,n,i){return this.set(e.x,n.x,i.x,0,e.y,n.y,i.y,0,e.z,n.z,i.z,0,0,0,0,1),this}extractRotation(e){const n=this.elements,i=e.elements,r=1/Nr.setFromMatrixColumn(e,0).length(),s=1/Nr.setFromMatrixColumn(e,1).length(),o=1/Nr.setFromMatrixColumn(e,2).length();return n[0]=i[0]*r,n[1]=i[1]*r,n[2]=i[2]*r,n[3]=0,n[4]=i[4]*s,n[5]=i[5]*s,n[6]=i[6]*s,n[7]=0,n[8]=i[8]*o,n[9]=i[9]*o,n[10]=i[10]*o,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,this}makeRotationFromEuler(e){const n=this.elements,i=e.x,r=e.y,s=e.z,o=Math.cos(i),a=Math.sin(i),c=Math.cos(r),l=Math.sin(r),f=Math.cos(s),u=Math.sin(s);if(e.order==="XYZ"){const m=o*f,p=o*u,_=a*f,b=a*u;n[0]=c*f,n[4]=-c*u,n[8]=l,n[1]=p+_*l,n[5]=m-b*l,n[9]=-a*c,n[2]=b-m*l,n[6]=_+p*l,n[10]=o*c}else if(e.order==="YXZ"){const m=c*f,p=c*u,_=l*f,b=l*u;n[0]=m+b*a,n[4]=_*a-p,n[8]=o*l,n[1]=o*u,n[5]=o*f,n[9]=-a,n[2]=p*a-_,n[6]=b+m*a,n[10]=o*c}else if(e.order==="ZXY"){const m=c*f,p=c*u,_=l*f,b=l*u;n[0]=m-b*a,n[4]=-o*u,n[8]=_+p*a,n[1]=p+_*a,n[5]=o*f,n[9]=b-m*a,n[2]=-o*l,n[6]=a,n[10]=o*c}else if(e.order==="ZYX"){const m=o*f,p=o*u,_=a*f,b=a*u;n[0]=c*f,n[4]=_*l-p,n[8]=m*l+b,n[1]=c*u,n[5]=b*l+m,n[9]=p*l-_,n[2]=-l,n[6]=a*c,n[10]=o*c}else if(e.order==="YZX"){const m=o*c,p=o*l,_=a*c,b=a*l;n[0]=c*f,n[4]=b-m*u,n[8]=_*u+p,n[1]=u,n[5]=o*f,n[9]=-a*f,n[2]=-l*f,n[6]=p*u+_,n[10]=m-b*u}else if(e.order==="XZY"){const m=o*c,p=o*l,_=a*c,b=a*l;n[0]=c*f,n[4]=-u,n[8]=l*f,n[1]=m*u+b,n[5]=o*f,n[9]=p*u-_,n[2]=_*u-p,n[6]=a*f,n[10]=b*u+m}return n[3]=0,n[7]=0,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,this}makeRotationFromQuaternion(e){return this.compose(I_,e,L_)}lookAt(e,n,i){const r=this.elements;return xn.subVectors(e,n),xn.lengthSq()===0&&(xn.z=1),xn.normalize(),Pi.crossVectors(i,xn),Pi.lengthSq()===0&&(Math.abs(i.z)===1?xn.x+=1e-4:xn.z+=1e-4,xn.normalize(),Pi.crossVectors(i,xn)),Pi.normalize(),Fo.crossVectors(xn,Pi),r[0]=Pi.x,r[4]=Fo.x,r[8]=xn.x,r[1]=Pi.y,r[5]=Fo.y,r[9]=xn.y,r[2]=Pi.z,r[6]=Fo.z,r[10]=xn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,n){const i=e.elements,r=n.elements,s=this.elements,o=i[0],a=i[4],c=i[8],l=i[12],f=i[1],u=i[5],m=i[9],p=i[13],_=i[2],b=i[6],d=i[10],h=i[14],A=i[3],R=i[7],T=i[11],y=i[15],M=r[0],x=r[4],S=r[8],g=r[12],v=r[1],w=r[5],C=r[9],L=r[13],k=r[2],I=r[6],D=r[10],j=r[14],Y=r[3],Z=r[7],ne=r[11],F=r[15];return s[0]=o*M+a*v+c*k+l*Y,s[4]=o*x+a*w+c*I+l*Z,s[8]=o*S+a*C+c*D+l*ne,s[12]=o*g+a*L+c*j+l*F,s[1]=f*M+u*v+m*k+p*Y,s[5]=f*x+u*w+m*I+p*Z,s[9]=f*S+u*C+m*D+p*ne,s[13]=f*g+u*L+m*j+p*F,s[2]=_*M+b*v+d*k+h*Y,s[6]=_*x+b*w+d*I+h*Z,s[10]=_*S+b*C+d*D+h*ne,s[14]=_*g+b*L+d*j+h*F,s[3]=A*M+R*v+T*k+y*Y,s[7]=A*x+R*w+T*I+y*Z,s[11]=A*S+R*C+T*D+y*ne,s[15]=A*g+R*L+T*j+y*F,this}multiplyScalar(e){const n=this.elements;return n[0]*=e,n[4]*=e,n[8]*=e,n[12]*=e,n[1]*=e,n[5]*=e,n[9]*=e,n[13]*=e,n[2]*=e,n[6]*=e,n[10]*=e,n[14]*=e,n[3]*=e,n[7]*=e,n[11]*=e,n[15]*=e,this}determinant(){const e=this.elements,n=e[0],i=e[4],r=e[8],s=e[12],o=e[1],a=e[5],c=e[9],l=e[13],f=e[2],u=e[6],m=e[10],p=e[14],_=e[3],b=e[7],d=e[11],h=e[15];return _*(+s*c*u-r*l*u-s*a*m+i*l*m+r*a*p-i*c*p)+b*(+n*c*p-n*l*m+s*o*m-r*o*p+r*l*f-s*c*f)+d*(+n*l*u-n*a*p-s*o*u+i*o*p+s*a*f-i*l*f)+h*(-r*a*f-n*c*u+n*a*m+r*o*u-i*o*m+i*c*f)}transpose(){const e=this.elements;let n;return n=e[1],e[1]=e[4],e[4]=n,n=e[2],e[2]=e[8],e[8]=n,n=e[6],e[6]=e[9],e[9]=n,n=e[3],e[3]=e[12],e[12]=n,n=e[7],e[7]=e[13],e[13]=n,n=e[11],e[11]=e[14],e[14]=n,this}setPosition(e,n,i){const r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=n,r[14]=i),this}invert(){const e=this.elements,n=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],c=e[6],l=e[7],f=e[8],u=e[9],m=e[10],p=e[11],_=e[12],b=e[13],d=e[14],h=e[15],A=u*d*l-b*m*l+b*c*p-a*d*p-u*c*h+a*m*h,R=_*m*l-f*d*l-_*c*p+o*d*p+f*c*h-o*m*h,T=f*b*l-_*u*l+_*a*p-o*b*p-f*a*h+o*u*h,y=_*u*c-f*b*c-_*a*m+o*b*m+f*a*d-o*u*d,M=n*A+i*R+r*T+s*y;if(M===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const x=1/M;return e[0]=A*x,e[1]=(b*m*s-u*d*s-b*r*p+i*d*p+u*r*h-i*m*h)*x,e[2]=(a*d*s-b*c*s+b*r*l-i*d*l-a*r*h+i*c*h)*x,e[3]=(u*c*s-a*m*s-u*r*l+i*m*l+a*r*p-i*c*p)*x,e[4]=R*x,e[5]=(f*d*s-_*m*s+_*r*p-n*d*p-f*r*h+n*m*h)*x,e[6]=(_*c*s-o*d*s-_*r*l+n*d*l+o*r*h-n*c*h)*x,e[7]=(o*m*s-f*c*s+f*r*l-n*m*l-o*r*p+n*c*p)*x,e[8]=T*x,e[9]=(_*u*s-f*b*s-_*i*p+n*b*p+f*i*h-n*u*h)*x,e[10]=(o*b*s-_*a*s+_*i*l-n*b*l-o*i*h+n*a*h)*x,e[11]=(f*a*s-o*u*s-f*i*l+n*u*l+o*i*p-n*a*p)*x,e[12]=y*x,e[13]=(f*b*r-_*u*r+_*i*m-n*b*m-f*i*d+n*u*d)*x,e[14]=(_*a*r-o*b*r-_*i*c+n*b*c+o*i*d-n*a*d)*x,e[15]=(o*u*r-f*a*r+f*i*c-n*u*c-o*i*m+n*a*m)*x,this}scale(e){const n=this.elements,i=e.x,r=e.y,s=e.z;return n[0]*=i,n[4]*=r,n[8]*=s,n[1]*=i,n[5]*=r,n[9]*=s,n[2]*=i,n[6]*=r,n[10]*=s,n[3]*=i,n[7]*=r,n[11]*=s,this}getMaxScaleOnAxis(){const e=this.elements,n=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(n,i,r))}makeTranslation(e,n,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,n,0,0,1,i,0,0,0,1),this}makeRotationX(e){const n=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,n,-i,0,0,i,n,0,0,0,0,1),this}makeRotationY(e){const n=Math.cos(e),i=Math.sin(e);return this.set(n,0,i,0,0,1,0,0,-i,0,n,0,0,0,0,1),this}makeRotationZ(e){const n=Math.cos(e),i=Math.sin(e);return this.set(n,-i,0,0,i,n,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,n){const i=Math.cos(n),r=Math.sin(n),s=1-i,o=e.x,a=e.y,c=e.z,l=s*o,f=s*a;return this.set(l*o+i,l*a-r*c,l*c+r*a,0,l*a+r*c,f*a+i,f*c-r*o,0,l*c-r*a,f*c+r*o,s*c*c+i,0,0,0,0,1),this}makeScale(e,n,i){return this.set(e,0,0,0,0,n,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,n,i,r,s,o){return this.set(1,i,s,0,e,1,o,0,n,r,1,0,0,0,0,1),this}compose(e,n,i){const r=this.elements,s=n._x,o=n._y,a=n._z,c=n._w,l=s+s,f=o+o,u=a+a,m=s*l,p=s*f,_=s*u,b=o*f,d=o*u,h=a*u,A=c*l,R=c*f,T=c*u,y=i.x,M=i.y,x=i.z;return r[0]=(1-(b+h))*y,r[1]=(p+T)*y,r[2]=(_-R)*y,r[3]=0,r[4]=(p-T)*M,r[5]=(1-(m+h))*M,r[6]=(d+A)*M,r[7]=0,r[8]=(_+R)*x,r[9]=(d-A)*x,r[10]=(1-(m+b))*x,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,n,i){const r=this.elements;let s=Nr.set(r[0],r[1],r[2]).length();const o=Nr.set(r[4],r[5],r[6]).length(),a=Nr.set(r[8],r[9],r[10]).length();this.determinant()<0&&(s=-s),e.x=r[12],e.y=r[13],e.z=r[14],Bn.copy(this);const l=1/s,f=1/o,u=1/a;return Bn.elements[0]*=l,Bn.elements[1]*=l,Bn.elements[2]*=l,Bn.elements[4]*=f,Bn.elements[5]*=f,Bn.elements[6]*=f,Bn.elements[8]*=u,Bn.elements[9]*=u,Bn.elements[10]*=u,n.setFromRotationMatrix(Bn),i.x=s,i.y=o,i.z=a,this}makePerspective(e,n,i,r,s,o,a=_i){const c=this.elements,l=2*s/(n-e),f=2*s/(i-r),u=(n+e)/(n-e),m=(i+r)/(i-r);let p,_;if(a===_i)p=-(o+s)/(o-s),_=-2*o*s/(o-s);else if(a===Ra)p=-o/(o-s),_=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=l,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=f,c[9]=m,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=_,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,n,i,r,s,o,a=_i){const c=this.elements,l=1/(n-e),f=1/(i-r),u=1/(o-s),m=(n+e)*l,p=(i+r)*f;let _,b;if(a===_i)_=(o+s)*u,b=-2*u;else if(a===Ra)_=s*u,b=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-m,c[1]=0,c[5]=2*f,c[9]=0,c[13]=-p,c[2]=0,c[6]=0,c[10]=b,c[14]=-_,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){const n=this.elements,i=e.elements;for(let r=0;r<16;r++)if(n[r]!==i[r])return!1;return!0}fromArray(e,n=0){for(let i=0;i<16;i++)this.elements[i]=e[i+n];return this}toArray(e=[],n=0){const i=this.elements;return e[n]=i[0],e[n+1]=i[1],e[n+2]=i[2],e[n+3]=i[3],e[n+4]=i[4],e[n+5]=i[5],e[n+6]=i[6],e[n+7]=i[7],e[n+8]=i[8],e[n+9]=i[9],e[n+10]=i[10],e[n+11]=i[11],e[n+12]=i[12],e[n+13]=i[13],e[n+14]=i[14],e[n+15]=i[15],e}}const Nr=new te,Bn=new xt,I_=new te(0,0,0),L_=new te(1,1,1),Pi=new te,Fo=new te,xn=new te,Gu=new xt,Wu=new Mo;class yi{constructor(e=0,n=0,i=0,r=yi.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=n,this._z=i,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,n,i,r=this._order){return this._x=e,this._y=n,this._z=i,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,n=this._order,i=!0){const r=e.elements,s=r[0],o=r[4],a=r[8],c=r[1],l=r[5],f=r[9],u=r[2],m=r[6],p=r[10];switch(n){case"XYZ":this._y=Math.asin(an(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-f,p),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(m,l),this._z=0);break;case"YXZ":this._x=Math.asin(-an(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(a,p),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,s),this._z=0);break;case"ZXY":this._x=Math.asin(an(m,-1,1)),Math.abs(m)<.9999999?(this._y=Math.atan2(-u,p),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,s));break;case"ZYX":this._y=Math.asin(-an(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(m,p),this._z=Math.atan2(c,s)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(an(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-f,l),this._y=Math.atan2(-u,s)):(this._x=0,this._y=Math.atan2(a,p));break;case"XZY":this._z=Math.asin(-an(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(m,l),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-f,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+n)}return this._order=n,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,n,i){return Gu.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Gu,n,i)}setFromVector3(e,n=this._order){return this.set(e.x,e.y,e.z,n)}reorder(e){return Wu.setFromEuler(this),this.setFromQuaternion(Wu,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],n=0){return e[n]=this._x,e[n+1]=this._y,e[n+2]=this._z,e[n+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}yi.DEFAULT_ORDER="XYZ";class up{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let D_=0;const Xu=new te,kr=new Mo,si=new xt,Bo=new te,Us=new te,U_=new te,N_=new Mo,$u=new te(1,0,0),qu=new te(0,1,0),Yu=new te(0,0,1),ju={type:"added"},k_={type:"removed"},Or={type:"childadded",child:null},yc={type:"childremoved",child:null};class wn extends ws{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:D_++}),this.uuid=Es(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=wn.DEFAULT_UP.clone();const e=new te,n=new yi,i=new Mo,r=new te(1,1,1);function s(){i.setFromEuler(n,!1)}function o(){n.setFromQuaternion(i,void 0,!1)}n._onChange(s),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new xt},normalMatrix:{value:new Ke}}),this.matrix=new xt,this.matrixWorld=new xt,this.matrixAutoUpdate=wn.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=wn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new up,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,n){this.quaternion.setFromAxisAngle(e,n)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,n){return kr.setFromAxisAngle(e,n),this.quaternion.multiply(kr),this}rotateOnWorldAxis(e,n){return kr.setFromAxisAngle(e,n),this.quaternion.premultiply(kr),this}rotateX(e){return this.rotateOnAxis($u,e)}rotateY(e){return this.rotateOnAxis(qu,e)}rotateZ(e){return this.rotateOnAxis(Yu,e)}translateOnAxis(e,n){return Xu.copy(e).applyQuaternion(this.quaternion),this.position.add(Xu.multiplyScalar(n)),this}translateX(e){return this.translateOnAxis($u,e)}translateY(e){return this.translateOnAxis(qu,e)}translateZ(e){return this.translateOnAxis(Yu,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(si.copy(this.matrixWorld).invert())}lookAt(e,n,i){e.isVector3?Bo.copy(e):Bo.set(e,n,i);const r=this.parent;this.updateWorldMatrix(!0,!1),Us.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?si.lookAt(Us,Bo,this.up):si.lookAt(Bo,Us,this.up),this.quaternion.setFromRotationMatrix(si),r&&(si.extractRotation(r.matrixWorld),kr.setFromRotationMatrix(si),this.quaternion.premultiply(kr.invert()))}add(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.add(arguments[n]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(ju),Or.child=e,this.dispatchEvent(Or),Or.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const n=this.children.indexOf(e);return n!==-1&&(e.parent=null,this.children.splice(n,1),e.dispatchEvent(k_),yc.child=e,this.dispatchEvent(yc),yc.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),si.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),si.multiply(e.parent.matrixWorld)),e.applyMatrix4(si),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(ju),Or.child=e,this.dispatchEvent(Or),Or.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,n){if(this[e]===n)return this;for(let i=0,r=this.children.length;i<r;i++){const o=this.children[i].getObjectByProperty(e,n);if(o!==void 0)return o}}getObjectsByProperty(e,n,i=[]){this[e]===n&&i.push(this);const r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].getObjectsByProperty(e,n,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Us,e,U_),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Us,N_,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const n=this.matrixWorld.elements;return e.set(n[8],n[9],n[10]).normalize()}raycast(){}traverse(e){e(this);const n=this.children;for(let i=0,r=n.length;i<r;i++)n[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const n=this.children;for(let i=0,r=n.length;i<r;i++)n[i].traverseVisible(e)}traverseAncestors(e){const n=this.parent;n!==null&&(e(n),n.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const n=this.children;for(let i=0,r=n.length;i<r;i++)n[i].updateMatrixWorld(e)}updateWorldMatrix(e,n){const i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),n===!0){const r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].updateWorldMatrix(!1,!0)}}toJSON(e){const n=e===void 0||typeof e=="string",i={};n&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const r={};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.visibility=this._visibility,r.active=this._active,r.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.geometryCount=this._geometryCount,r.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere={center:r.boundingSphere.center.toArray(),radius:r.boundingSphere.radius}),this.boundingBox!==null&&(r.boundingBox={min:r.boundingBox.min.toArray(),max:r.boundingBox.max.toArray()}));function s(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const c=a.shapes;if(Array.isArray(c))for(let l=0,f=c.length;l<f;l++){const u=c[l];s(e.shapes,u)}else s(e.shapes,c)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(s(e.materials,this.material[c]));r.material=a}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let a=0;a<this.children.length;a++)r.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let a=0;a<this.animations.length;a++){const c=this.animations[a];r.animations.push(s(e.animations,c))}}if(n){const a=o(e.geometries),c=o(e.materials),l=o(e.textures),f=o(e.images),u=o(e.shapes),m=o(e.skeletons),p=o(e.animations),_=o(e.nodes);a.length>0&&(i.geometries=a),c.length>0&&(i.materials=c),l.length>0&&(i.textures=l),f.length>0&&(i.images=f),u.length>0&&(i.shapes=u),m.length>0&&(i.skeletons=m),p.length>0&&(i.animations=p),_.length>0&&(i.nodes=_)}return i.object=r,i;function o(a){const c=[];for(const l in a){const f=a[l];delete f.metadata,c.push(f)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,n=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),n===!0)for(let i=0;i<e.children.length;i++){const r=e.children[i];this.add(r.clone())}return this}}wn.DEFAULT_UP=new te(0,1,0);wn.DEFAULT_MATRIX_AUTO_UPDATE=!0;wn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const zn=new te,oi=new te,Mc=new te,ai=new te,Fr=new te,Br=new te,Ku=new te,Sc=new te,wc=new te,Ec=new te,Tc=new Rt,Ac=new Rt,Rc=new Rt;class Gn{constructor(e=new te,n=new te,i=new te){this.a=e,this.b=n,this.c=i}static getNormal(e,n,i,r){r.subVectors(i,n),zn.subVectors(e,n),r.cross(zn);const s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,n,i,r,s){zn.subVectors(r,n),oi.subVectors(i,n),Mc.subVectors(e,n);const o=zn.dot(zn),a=zn.dot(oi),c=zn.dot(Mc),l=oi.dot(oi),f=oi.dot(Mc),u=o*l-a*a;if(u===0)return s.set(0,0,0),null;const m=1/u,p=(l*c-a*f)*m,_=(o*f-a*c)*m;return s.set(1-p-_,_,p)}static containsPoint(e,n,i,r){return this.getBarycoord(e,n,i,r,ai)===null?!1:ai.x>=0&&ai.y>=0&&ai.x+ai.y<=1}static getInterpolation(e,n,i,r,s,o,a,c){return this.getBarycoord(e,n,i,r,ai)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(s,ai.x),c.addScaledVector(o,ai.y),c.addScaledVector(a,ai.z),c)}static getInterpolatedAttribute(e,n,i,r,s,o){return Tc.setScalar(0),Ac.setScalar(0),Rc.setScalar(0),Tc.fromBufferAttribute(e,n),Ac.fromBufferAttribute(e,i),Rc.fromBufferAttribute(e,r),o.setScalar(0),o.addScaledVector(Tc,s.x),o.addScaledVector(Ac,s.y),o.addScaledVector(Rc,s.z),o}static isFrontFacing(e,n,i,r){return zn.subVectors(i,n),oi.subVectors(e,n),zn.cross(oi).dot(r)<0}set(e,n,i){return this.a.copy(e),this.b.copy(n),this.c.copy(i),this}setFromPointsAndIndices(e,n,i,r){return this.a.copy(e[n]),this.b.copy(e[i]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,n,i,r){return this.a.fromBufferAttribute(e,n),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return zn.subVectors(this.c,this.b),oi.subVectors(this.a,this.b),zn.cross(oi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return Gn.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,n){return Gn.getBarycoord(e,this.a,this.b,this.c,n)}getInterpolation(e,n,i,r,s){return Gn.getInterpolation(e,this.a,this.b,this.c,n,i,r,s)}containsPoint(e){return Gn.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return Gn.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,n){const i=this.a,r=this.b,s=this.c;let o,a;Fr.subVectors(r,i),Br.subVectors(s,i),Sc.subVectors(e,i);const c=Fr.dot(Sc),l=Br.dot(Sc);if(c<=0&&l<=0)return n.copy(i);wc.subVectors(e,r);const f=Fr.dot(wc),u=Br.dot(wc);if(f>=0&&u<=f)return n.copy(r);const m=c*u-f*l;if(m<=0&&c>=0&&f<=0)return o=c/(c-f),n.copy(i).addScaledVector(Fr,o);Ec.subVectors(e,s);const p=Fr.dot(Ec),_=Br.dot(Ec);if(_>=0&&p<=_)return n.copy(s);const b=p*l-c*_;if(b<=0&&l>=0&&_<=0)return a=l/(l-_),n.copy(i).addScaledVector(Br,a);const d=f*_-p*u;if(d<=0&&u-f>=0&&p-_>=0)return Ku.subVectors(s,r),a=(u-f)/(u-f+(p-_)),n.copy(r).addScaledVector(Ku,a);const h=1/(d+b+m);return o=b*h,a=m*h,n.copy(i).addScaledVector(Fr,o).addScaledVector(Br,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const dp={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ii={h:0,s:0,l:0},zo={h:0,s:0,l:0};function Cc(t,e,n){return n<0&&(n+=1),n>1&&(n-=1),n<1/6?t+(e-t)*6*n:n<1/2?e:n<2/3?t+(e-t)*6*(2/3-n):t}class at{constructor(e,n,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,n,i)}set(e,n,i){if(n===void 0&&i===void 0){const r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,n,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,n=Zt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,it.toWorkingColorSpace(this,n),this}setRGB(e,n,i,r=it.workingColorSpace){return this.r=e,this.g=n,this.b=i,it.toWorkingColorSpace(this,r),this}setHSL(e,n,i,r=it.workingColorSpace){if(e=Of(e,1),n=an(n,0,1),i=an(i,0,1),n===0)this.r=this.g=this.b=i;else{const s=i<=.5?i*(1+n):i+n-i*n,o=2*i-s;this.r=Cc(o,s,e+1/3),this.g=Cc(o,s,e),this.b=Cc(o,s,e-1/3)}return it.toWorkingColorSpace(this,r),this}setStyle(e,n=Zt){function i(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s;const o=r[1],a=r[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,n);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,n);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,n);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){const s=r[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,n);if(o===6)return this.setHex(parseInt(s,16),n);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,n);return this}setColorName(e,n=Zt){const i=dp[e.toLowerCase()];return i!==void 0?this.setHex(i,n):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=xi(e.r),this.g=xi(e.g),this.b=xi(e.b),this}copyLinearToSRGB(e){return this.r=os(e.r),this.g=os(e.g),this.b=os(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Zt){return it.fromWorkingColorSpace(Yt.copy(this),e),Math.round(an(Yt.r*255,0,255))*65536+Math.round(an(Yt.g*255,0,255))*256+Math.round(an(Yt.b*255,0,255))}getHexString(e=Zt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,n=it.workingColorSpace){it.fromWorkingColorSpace(Yt.copy(this),n);const i=Yt.r,r=Yt.g,s=Yt.b,o=Math.max(i,r,s),a=Math.min(i,r,s);let c,l;const f=(a+o)/2;if(a===o)c=0,l=0;else{const u=o-a;switch(l=f<=.5?u/(o+a):u/(2-o-a),o){case i:c=(r-s)/u+(r<s?6:0);break;case r:c=(s-i)/u+2;break;case s:c=(i-r)/u+4;break}c/=6}return e.h=c,e.s=l,e.l=f,e}getRGB(e,n=it.workingColorSpace){return it.fromWorkingColorSpace(Yt.copy(this),n),e.r=Yt.r,e.g=Yt.g,e.b=Yt.b,e}getStyle(e=Zt){it.fromWorkingColorSpace(Yt.copy(this),e);const n=Yt.r,i=Yt.g,r=Yt.b;return e!==Zt?`color(${e} ${n.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(n*255)},${Math.round(i*255)},${Math.round(r*255)})`}offsetHSL(e,n,i){return this.getHSL(Ii),this.setHSL(Ii.h+e,Ii.s+n,Ii.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,n){return this.r=e.r+n.r,this.g=e.g+n.g,this.b=e.b+n.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,n){return this.r+=(e.r-this.r)*n,this.g+=(e.g-this.g)*n,this.b+=(e.b-this.b)*n,this}lerpColors(e,n,i){return this.r=e.r+(n.r-e.r)*i,this.g=e.g+(n.g-e.g)*i,this.b=e.b+(n.b-e.b)*i,this}lerpHSL(e,n){this.getHSL(Ii),e.getHSL(zo);const i=eo(Ii.h,zo.h,n),r=eo(Ii.s,zo.s,n),s=eo(Ii.l,zo.l,n);return this.setHSL(i,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const n=this.r,i=this.g,r=this.b,s=e.elements;return this.r=s[0]*n+s[3]*i+s[6]*r,this.g=s[1]*n+s[4]*i+s[7]*r,this.b=s[2]*n+s[5]*i+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,n=0){return this.r=e[n],this.g=e[n+1],this.b=e[n+2],this}toArray(e=[],n=0){return e[n]=this.r,e[n+1]=this.g,e[n+2]=this.b,e}fromBufferAttribute(e,n){return this.r=e.getX(n),this.g=e.getY(n),this.b=e.getZ(n),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Yt=new at;at.NAMES=dp;let O_=0;class Ja extends ws{static get type(){return"Material"}get type(){return this.constructor.type}set type(e){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:O_++}),this.uuid=Es(),this.name="",this.blending=rs,this.side=Zi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=pl,this.blendDst=ml,this.blendEquation=dr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new at(0,0,0),this.blendAlpha=0,this.depthFunc=ps,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Iu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Pr,this.stencilZFail=Pr,this.stencilZPass=Pr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const n in e){const i=e[n];if(i===void 0){console.warn(`THREE.Material: parameter '${n}' has value of undefined.`);continue}const r=this[n];if(r===void 0){console.warn(`THREE.Material: '${n}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(i):r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[n]=i}}toJSON(e){const n=e===void 0||typeof e=="string";n&&(e={textures:{},images:{}});const i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==rs&&(i.blending=this.blending),this.side!==Zi&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==pl&&(i.blendSrc=this.blendSrc),this.blendDst!==ml&&(i.blendDst=this.blendDst),this.blendEquation!==dr&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==ps&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Iu&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Pr&&(i.stencilFail=this.stencilFail),this.stencilZFail!==Pr&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==Pr&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function r(s){const o=[];for(const a in s){const c=s[a];delete c.metadata,o.push(c)}return o}if(n){const s=r(e.textures),o=r(e.images);s.length>0&&(i.textures=s),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const n=e.clippingPlanes;let i=null;if(n!==null){const r=n.length;i=new Array(r);for(let s=0;s!==r;++s)i[s]=n[s].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class cn extends Ja{static get type(){return"MeshBasicMaterial"}constructor(e){super(),this.isMeshBasicMaterial=!0,this.color=new at(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new yi,this.combine=Kh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const Dt=new te,Ho=new pt;class En{constructor(e,n,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=n,this.count=e!==void 0?e.length/n:0,this.normalized=i,this.usage=Lu,this.updateRanges=[],this.gpuType=Jn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,n){this.updateRanges.push({start:e,count:n})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,n,i){e*=this.itemSize,i*=n.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=n.array[i+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let n=0,i=this.count;n<i;n++)Ho.fromBufferAttribute(this,n),Ho.applyMatrix3(e),this.setXY(n,Ho.x,Ho.y);else if(this.itemSize===3)for(let n=0,i=this.count;n<i;n++)Dt.fromBufferAttribute(this,n),Dt.applyMatrix3(e),this.setXYZ(n,Dt.x,Dt.y,Dt.z);return this}applyMatrix4(e){for(let n=0,i=this.count;n<i;n++)Dt.fromBufferAttribute(this,n),Dt.applyMatrix4(e),this.setXYZ(n,Dt.x,Dt.y,Dt.z);return this}applyNormalMatrix(e){for(let n=0,i=this.count;n<i;n++)Dt.fromBufferAttribute(this,n),Dt.applyNormalMatrix(e),this.setXYZ(n,Dt.x,Dt.y,Dt.z);return this}transformDirection(e){for(let n=0,i=this.count;n<i;n++)Dt.fromBufferAttribute(this,n),Dt.transformDirection(e),this.setXYZ(n,Dt.x,Dt.y,Dt.z);return this}set(e,n=0){return this.array.set(e,n),this}getComponent(e,n){let i=this.array[e*this.itemSize+n];return this.normalized&&(i=Kr(i,this.array)),i}setComponent(e,n,i){return this.normalized&&(i=sn(i,this.array)),this.array[e*this.itemSize+n]=i,this}getX(e){let n=this.array[e*this.itemSize];return this.normalized&&(n=Kr(n,this.array)),n}setX(e,n){return this.normalized&&(n=sn(n,this.array)),this.array[e*this.itemSize]=n,this}getY(e){let n=this.array[e*this.itemSize+1];return this.normalized&&(n=Kr(n,this.array)),n}setY(e,n){return this.normalized&&(n=sn(n,this.array)),this.array[e*this.itemSize+1]=n,this}getZ(e){let n=this.array[e*this.itemSize+2];return this.normalized&&(n=Kr(n,this.array)),n}setZ(e,n){return this.normalized&&(n=sn(n,this.array)),this.array[e*this.itemSize+2]=n,this}getW(e){let n=this.array[e*this.itemSize+3];return this.normalized&&(n=Kr(n,this.array)),n}setW(e,n){return this.normalized&&(n=sn(n,this.array)),this.array[e*this.itemSize+3]=n,this}setXY(e,n,i){return e*=this.itemSize,this.normalized&&(n=sn(n,this.array),i=sn(i,this.array)),this.array[e+0]=n,this.array[e+1]=i,this}setXYZ(e,n,i,r){return e*=this.itemSize,this.normalized&&(n=sn(n,this.array),i=sn(i,this.array),r=sn(r,this.array)),this.array[e+0]=n,this.array[e+1]=i,this.array[e+2]=r,this}setXYZW(e,n,i,r,s){return e*=this.itemSize,this.normalized&&(n=sn(n,this.array),i=sn(i,this.array),r=sn(r,this.array),s=sn(s,this.array)),this.array[e+0]=n,this.array[e+1]=i,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Lu&&(e.usage=this.usage),e}}class hp extends En{constructor(e,n,i){super(new Uint16Array(e),n,i)}}class pp extends En{constructor(e,n,i){super(new Uint32Array(e),n,i)}}class ei extends En{constructor(e,n,i){super(new Float32Array(e),n,i)}}let F_=0;const An=new xt,Pc=new wn,zr=new te,bn=new Tr,Ns=new Tr,Vt=new te;class wi extends ws{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:F_++}),this.uuid=Es(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(cp(e)?pp:hp)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,n){return this.attributes[e]=n,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,n,i=0){this.groups.push({start:e,count:n,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,n){this.drawRange.start=e,this.drawRange.count=n}applyMatrix4(e){const n=this.attributes.position;n!==void 0&&(n.applyMatrix4(e),n.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const s=new Ke().getNormalMatrix(e);i.applyNormalMatrix(s),i.needsUpdate=!0}const r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return An.makeRotationFromQuaternion(e),this.applyMatrix4(An),this}rotateX(e){return An.makeRotationX(e),this.applyMatrix4(An),this}rotateY(e){return An.makeRotationY(e),this.applyMatrix4(An),this}rotateZ(e){return An.makeRotationZ(e),this.applyMatrix4(An),this}translate(e,n,i){return An.makeTranslation(e,n,i),this.applyMatrix4(An),this}scale(e,n,i){return An.makeScale(e,n,i),this.applyMatrix4(An),this}lookAt(e){return Pc.lookAt(e),Pc.updateMatrix(),this.applyMatrix4(Pc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(zr).negate(),this.translate(zr.x,zr.y,zr.z),this}setFromPoints(e){const n=this.getAttribute("position");if(n===void 0){const i=[];for(let r=0,s=e.length;r<s;r++){const o=e[r];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new ei(i,3))}else{for(let i=0,r=n.count;i<r;i++){const s=e[i];n.setXYZ(i,s.x,s.y,s.z||0)}e.length>n.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),n.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Tr);const e=this.attributes.position,n=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new te(-1/0,-1/0,-1/0),new te(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),n)for(let i=0,r=n.length;i<r;i++){const s=n[i];bn.setFromBufferAttribute(s),this.morphTargetsRelative?(Vt.addVectors(this.boundingBox.min,bn.min),this.boundingBox.expandByPoint(Vt),Vt.addVectors(this.boundingBox.max,bn.max),this.boundingBox.expandByPoint(Vt)):(this.boundingBox.expandByPoint(bn.min),this.boundingBox.expandByPoint(bn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ts);const e=this.attributes.position,n=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new te,1/0);return}if(e){const i=this.boundingSphere.center;if(bn.setFromBufferAttribute(e),n)for(let s=0,o=n.length;s<o;s++){const a=n[s];Ns.setFromBufferAttribute(a),this.morphTargetsRelative?(Vt.addVectors(bn.min,Ns.min),bn.expandByPoint(Vt),Vt.addVectors(bn.max,Ns.max),bn.expandByPoint(Vt)):(bn.expandByPoint(Ns.min),bn.expandByPoint(Ns.max))}bn.getCenter(i);let r=0;for(let s=0,o=e.count;s<o;s++)Vt.fromBufferAttribute(e,s),r=Math.max(r,i.distanceToSquared(Vt));if(n)for(let s=0,o=n.length;s<o;s++){const a=n[s],c=this.morphTargetsRelative;for(let l=0,f=a.count;l<f;l++)Vt.fromBufferAttribute(a,l),c&&(zr.fromBufferAttribute(e,l),Vt.add(zr)),r=Math.max(r,i.distanceToSquared(Vt))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,n=this.attributes;if(e===null||n.position===void 0||n.normal===void 0||n.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=n.position,r=n.normal,s=n.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new En(new Float32Array(4*i.count),4));const o=this.getAttribute("tangent"),a=[],c=[];for(let S=0;S<i.count;S++)a[S]=new te,c[S]=new te;const l=new te,f=new te,u=new te,m=new pt,p=new pt,_=new pt,b=new te,d=new te;function h(S,g,v){l.fromBufferAttribute(i,S),f.fromBufferAttribute(i,g),u.fromBufferAttribute(i,v),m.fromBufferAttribute(s,S),p.fromBufferAttribute(s,g),_.fromBufferAttribute(s,v),f.sub(l),u.sub(l),p.sub(m),_.sub(m);const w=1/(p.x*_.y-_.x*p.y);isFinite(w)&&(b.copy(f).multiplyScalar(_.y).addScaledVector(u,-p.y).multiplyScalar(w),d.copy(u).multiplyScalar(p.x).addScaledVector(f,-_.x).multiplyScalar(w),a[S].add(b),a[g].add(b),a[v].add(b),c[S].add(d),c[g].add(d),c[v].add(d))}let A=this.groups;A.length===0&&(A=[{start:0,count:e.count}]);for(let S=0,g=A.length;S<g;++S){const v=A[S],w=v.start,C=v.count;for(let L=w,k=w+C;L<k;L+=3)h(e.getX(L+0),e.getX(L+1),e.getX(L+2))}const R=new te,T=new te,y=new te,M=new te;function x(S){y.fromBufferAttribute(r,S),M.copy(y);const g=a[S];R.copy(g),R.sub(y.multiplyScalar(y.dot(g))).normalize(),T.crossVectors(M,g);const w=T.dot(c[S])<0?-1:1;o.setXYZW(S,R.x,R.y,R.z,w)}for(let S=0,g=A.length;S<g;++S){const v=A[S],w=v.start,C=v.count;for(let L=w,k=w+C;L<k;L+=3)x(e.getX(L+0)),x(e.getX(L+1)),x(e.getX(L+2))}}computeVertexNormals(){const e=this.index,n=this.getAttribute("position");if(n!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new En(new Float32Array(n.count*3),3),this.setAttribute("normal",i);else for(let m=0,p=i.count;m<p;m++)i.setXYZ(m,0,0,0);const r=new te,s=new te,o=new te,a=new te,c=new te,l=new te,f=new te,u=new te;if(e)for(let m=0,p=e.count;m<p;m+=3){const _=e.getX(m+0),b=e.getX(m+1),d=e.getX(m+2);r.fromBufferAttribute(n,_),s.fromBufferAttribute(n,b),o.fromBufferAttribute(n,d),f.subVectors(o,s),u.subVectors(r,s),f.cross(u),a.fromBufferAttribute(i,_),c.fromBufferAttribute(i,b),l.fromBufferAttribute(i,d),a.add(f),c.add(f),l.add(f),i.setXYZ(_,a.x,a.y,a.z),i.setXYZ(b,c.x,c.y,c.z),i.setXYZ(d,l.x,l.y,l.z)}else for(let m=0,p=n.count;m<p;m+=3)r.fromBufferAttribute(n,m+0),s.fromBufferAttribute(n,m+1),o.fromBufferAttribute(n,m+2),f.subVectors(o,s),u.subVectors(r,s),f.cross(u),i.setXYZ(m+0,f.x,f.y,f.z),i.setXYZ(m+1,f.x,f.y,f.z),i.setXYZ(m+2,f.x,f.y,f.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let n=0,i=e.count;n<i;n++)Vt.fromBufferAttribute(e,n),Vt.normalize(),e.setXYZ(n,Vt.x,Vt.y,Vt.z)}toNonIndexed(){function e(a,c){const l=a.array,f=a.itemSize,u=a.normalized,m=new l.constructor(c.length*f);let p=0,_=0;for(let b=0,d=c.length;b<d;b++){a.isInterleavedBufferAttribute?p=c[b]*a.data.stride+a.offset:p=c[b]*f;for(let h=0;h<f;h++)m[_++]=l[p++]}return new En(m,f,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const n=new wi,i=this.index.array,r=this.attributes;for(const a in r){const c=r[a],l=e(c,i);n.setAttribute(a,l)}const s=this.morphAttributes;for(const a in s){const c=[],l=s[a];for(let f=0,u=l.length;f<u;f++){const m=l[f],p=e(m,i);c.push(p)}n.morphAttributes[a]=c}n.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,c=o.length;a<c;a++){const l=o[a];n.addGroup(l.start,l.count,l.materialIndex)}return n}toJSON(){const e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const c=this.parameters;for(const l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};const n=this.index;n!==null&&(e.data.index={type:n.array.constructor.name,array:Array.prototype.slice.call(n.array)});const i=this.attributes;for(const c in i){const l=i[c];e.data.attributes[c]=l.toJSON(e.data)}const r={};let s=!1;for(const c in this.morphAttributes){const l=this.morphAttributes[c],f=[];for(let u=0,m=l.length;u<m;u++){const p=l[u];f.push(p.toJSON(e.data))}f.length>0&&(r[c]=f,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(e.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const n={};this.name=e.name;const i=e.index;i!==null&&this.setIndex(i.clone(n));const r=e.attributes;for(const l in r){const f=r[l];this.setAttribute(l,f.clone(n))}const s=e.morphAttributes;for(const l in s){const f=[],u=s[l];for(let m=0,p=u.length;m<p;m++)f.push(u[m].clone(n));this.morphAttributes[l]=f}this.morphTargetsRelative=e.morphTargetsRelative;const o=e.groups;for(let l=0,f=o.length;l<f;l++){const u=o[l];this.addGroup(u.start,u.count,u.materialIndex)}const a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());const c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Zu=new xt,sr=new P_,Vo=new Ts,Ju=new te,Go=new te,Wo=new te,Xo=new te,Ic=new te,$o=new te,Qu=new te,qo=new te;class ln extends wn{constructor(e=new wi,n=new cn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=n,this.updateMorphTargets()}copy(e,n){return super.copy(e,n),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const n=this.geometry.morphAttributes,i=Object.keys(n);if(i.length>0){const r=n[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){const a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(e,n){const i=this.geometry,r=i.attributes.position,s=i.morphAttributes.position,o=i.morphTargetsRelative;n.fromBufferAttribute(r,e);const a=this.morphTargetInfluences;if(s&&a){$o.set(0,0,0);for(let c=0,l=s.length;c<l;c++){const f=a[c],u=s[c];f!==0&&(Ic.fromBufferAttribute(u,e),o?$o.addScaledVector(Ic,f):$o.addScaledVector(Ic.sub(n),f))}n.add($o)}return n}raycast(e,n){const i=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Vo.copy(i.boundingSphere),Vo.applyMatrix4(s),sr.copy(e.ray).recast(e.near),!(Vo.containsPoint(sr.origin)===!1&&(sr.intersectSphere(Vo,Ju)===null||sr.origin.distanceToSquared(Ju)>(e.far-e.near)**2))&&(Zu.copy(s).invert(),sr.copy(e.ray).applyMatrix4(Zu),!(i.boundingBox!==null&&sr.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,n,sr)))}_computeIntersections(e,n,i){let r;const s=this.geometry,o=this.material,a=s.index,c=s.attributes.position,l=s.attributes.uv,f=s.attributes.uv1,u=s.attributes.normal,m=s.groups,p=s.drawRange;if(a!==null)if(Array.isArray(o))for(let _=0,b=m.length;_<b;_++){const d=m[_],h=o[d.materialIndex],A=Math.max(d.start,p.start),R=Math.min(a.count,Math.min(d.start+d.count,p.start+p.count));for(let T=A,y=R;T<y;T+=3){const M=a.getX(T),x=a.getX(T+1),S=a.getX(T+2);r=Yo(this,h,e,i,l,f,u,M,x,S),r&&(r.faceIndex=Math.floor(T/3),r.face.materialIndex=d.materialIndex,n.push(r))}}else{const _=Math.max(0,p.start),b=Math.min(a.count,p.start+p.count);for(let d=_,h=b;d<h;d+=3){const A=a.getX(d),R=a.getX(d+1),T=a.getX(d+2);r=Yo(this,o,e,i,l,f,u,A,R,T),r&&(r.faceIndex=Math.floor(d/3),n.push(r))}}else if(c!==void 0)if(Array.isArray(o))for(let _=0,b=m.length;_<b;_++){const d=m[_],h=o[d.materialIndex],A=Math.max(d.start,p.start),R=Math.min(c.count,Math.min(d.start+d.count,p.start+p.count));for(let T=A,y=R;T<y;T+=3){const M=T,x=T+1,S=T+2;r=Yo(this,h,e,i,l,f,u,M,x,S),r&&(r.faceIndex=Math.floor(T/3),r.face.materialIndex=d.materialIndex,n.push(r))}}else{const _=Math.max(0,p.start),b=Math.min(c.count,p.start+p.count);for(let d=_,h=b;d<h;d+=3){const A=d,R=d+1,T=d+2;r=Yo(this,o,e,i,l,f,u,A,R,T),r&&(r.faceIndex=Math.floor(d/3),n.push(r))}}}}function B_(t,e,n,i,r,s,o,a){let c;if(e.side===fn?c=i.intersectTriangle(o,s,r,!0,a):c=i.intersectTriangle(r,s,o,e.side===Zi,a),c===null)return null;qo.copy(a),qo.applyMatrix4(t.matrixWorld);const l=n.ray.origin.distanceTo(qo);return l<n.near||l>n.far?null:{distance:l,point:qo.clone(),object:t}}function Yo(t,e,n,i,r,s,o,a,c,l){t.getVertexPosition(a,Go),t.getVertexPosition(c,Wo),t.getVertexPosition(l,Xo);const f=B_(t,e,n,i,Go,Wo,Xo,Qu);if(f){const u=new te;Gn.getBarycoord(Qu,Go,Wo,Xo,u),r&&(f.uv=Gn.getInterpolatedAttribute(r,a,c,l,u,new pt)),s&&(f.uv1=Gn.getInterpolatedAttribute(s,a,c,l,u,new pt)),o&&(f.normal=Gn.getInterpolatedAttribute(o,a,c,l,u,new te),f.normal.dot(i.direction)>0&&f.normal.multiplyScalar(-1));const m={a,b:c,c:l,normal:new te,materialIndex:0};Gn.getNormal(Go,Wo,Xo,m.normal),f.face=m,f.barycoord=u}return f}class So extends wi{constructor(e=1,n=1,i=1,r=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:n,depth:i,widthSegments:r,heightSegments:s,depthSegments:o};const a=this;r=Math.floor(r),s=Math.floor(s),o=Math.floor(o);const c=[],l=[],f=[],u=[];let m=0,p=0;_("z","y","x",-1,-1,i,n,e,o,s,0),_("z","y","x",1,-1,i,n,-e,o,s,1),_("x","z","y",1,1,e,i,n,r,o,2),_("x","z","y",1,-1,e,i,-n,r,o,3),_("x","y","z",1,-1,e,n,i,r,s,4),_("x","y","z",-1,-1,e,n,-i,r,s,5),this.setIndex(c),this.setAttribute("position",new ei(l,3)),this.setAttribute("normal",new ei(f,3)),this.setAttribute("uv",new ei(u,2));function _(b,d,h,A,R,T,y,M,x,S,g){const v=T/x,w=y/S,C=T/2,L=y/2,k=M/2,I=x+1,D=S+1;let j=0,Y=0;const Z=new te;for(let ne=0;ne<D;ne++){const F=ne*w-L;for(let K=0;K<I;K++){const X=K*v-C;Z[b]=X*A,Z[d]=F*R,Z[h]=k,l.push(Z.x,Z.y,Z.z),Z[b]=0,Z[d]=0,Z[h]=M>0?1:-1,f.push(Z.x,Z.y,Z.z),u.push(K/x),u.push(1-ne/S),j+=1}}for(let ne=0;ne<S;ne++)for(let F=0;F<x;F++){const K=m+F+I*ne,X=m+F+I*(ne+1),N=m+(F+1)+I*(ne+1),B=m+(F+1)+I*ne;c.push(K,X,B),c.push(X,N,B),Y+=6}a.addGroup(p,Y,g),p+=Y,m+=j}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new So(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function xs(t){const e={};for(const n in t){e[n]={};for(const i in t[n]){const r=t[n][i];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[n][i]=null):e[n][i]=r.clone():Array.isArray(r)?e[n][i]=r.slice():e[n][i]=r}}return e}function on(t){const e={};for(let n=0;n<t.length;n++){const i=xs(t[n]);for(const r in i)e[r]=i[r]}return e}function z_(t){const e=[];for(let n=0;n<t.length;n++)e.push(t[n].clone());return e}function mp(t){const e=t.getRenderTarget();return e===null?t.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:it.workingColorSpace}const H_={clone:xs,merge:on};var V_=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,G_=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Ji extends Ja{static get type(){return"ShaderMaterial"}constructor(e){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=V_,this.fragmentShader=G_,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=xs(e.uniforms),this.uniformsGroups=z_(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const n=super.toJSON(e);n.glslVersion=this.glslVersion,n.uniforms={};for(const r in this.uniforms){const o=this.uniforms[r].value;o&&o.isTexture?n.uniforms[r]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?n.uniforms[r]={type:"c",value:o.getHex()}:o&&o.isVector2?n.uniforms[r]={type:"v2",value:o.toArray()}:o&&o.isVector3?n.uniforms[r]={type:"v3",value:o.toArray()}:o&&o.isVector4?n.uniforms[r]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?n.uniforms[r]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?n.uniforms[r]={type:"m4",value:o.toArray()}:n.uniforms[r]={value:o}}Object.keys(this.defines).length>0&&(n.defines=this.defines),n.vertexShader=this.vertexShader,n.fragmentShader=this.fragmentShader,n.lights=this.lights,n.clipping=this.clipping;const i={};for(const r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(n.extensions=i),n}}class _p extends wn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new xt,this.projectionMatrix=new xt,this.projectionMatrixInverse=new xt,this.coordinateSystem=_i}copy(e,n){return super.copy(e,n),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,n){super.updateWorldMatrix(e,n),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Li=new te,ed=new pt,td=new pt;class Ln extends _p{constructor(e=50,n=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=n,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,n){return super.copy(e,n),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const n=.5*this.getFilmHeight()/e;this.fov=co*2*Math.atan(n),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(Qs*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return co*2*Math.atan(Math.tan(Qs*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,n,i){Li.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Li.x,Li.y).multiplyScalar(-e/Li.z),Li.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Li.x,Li.y).multiplyScalar(-e/Li.z)}getViewSize(e,n){return this.getViewBounds(e,ed,td),n.subVectors(td,ed)}setViewOffset(e,n,i,r,s,o){this.aspect=e/n,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=n,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let n=e*Math.tan(Qs*.5*this.fov)/this.zoom,i=2*n,r=this.aspect*i,s=-.5*r;const o=this.view;if(this.view!==null&&this.view.enabled){const c=o.fullWidth,l=o.fullHeight;s+=o.offsetX*r/c,n-=o.offsetY*i/l,r*=o.width/c,i*=o.height/l}const a=this.filmOffset;a!==0&&(s+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,n,n-i,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const n=super.toJSON(e);return n.object.fov=this.fov,n.object.zoom=this.zoom,n.object.near=this.near,n.object.far=this.far,n.object.focus=this.focus,n.object.aspect=this.aspect,this.view!==null&&(n.object.view=Object.assign({},this.view)),n.object.filmGauge=this.filmGauge,n.object.filmOffset=this.filmOffset,n}}const Hr=-90,Vr=1;class W_ extends wn{constructor(e,n,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const r=new Ln(Hr,Vr,e,n);r.layers=this.layers,this.add(r);const s=new Ln(Hr,Vr,e,n);s.layers=this.layers,this.add(s);const o=new Ln(Hr,Vr,e,n);o.layers=this.layers,this.add(o);const a=new Ln(Hr,Vr,e,n);a.layers=this.layers,this.add(a);const c=new Ln(Hr,Vr,e,n);c.layers=this.layers,this.add(c);const l=new Ln(Hr,Vr,e,n);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){const e=this.coordinateSystem,n=this.children.concat(),[i,r,s,o,a,c]=n;for(const l of n)this.remove(l);if(e===_i)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===Ra)i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const l of n)this.add(l),l.updateMatrixWorld()}update(e,n){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[s,o,a,c,l,f]=this.children,u=e.getRenderTarget(),m=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),_=e.xr.enabled;e.xr.enabled=!1;const b=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,r),e.render(n,s),e.setRenderTarget(i,1,r),e.render(n,o),e.setRenderTarget(i,2,r),e.render(n,a),e.setRenderTarget(i,3,r),e.render(n,c),e.setRenderTarget(i,4,r),e.render(n,l),i.texture.generateMipmaps=b,e.setRenderTarget(i,5,r),e.render(n,f),e.setRenderTarget(u,m,p),e.xr.enabled=_,i.texture.needsPMREMUpdate=!0}}class gp extends tn{constructor(e,n,i,r,s,o,a,c,l,f){e=e!==void 0?e:[],n=n!==void 0?n:ms,super(e,n,i,r,s,o,a,c,l,f),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class X_ extends wr{constructor(e=1,n={}){super(e,e,n),this.isWebGLCubeRenderTarget=!0;const i={width:e,height:e,depth:1},r=[i,i,i,i,i,i];this.texture=new gp(r,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=n.generateMipmaps!==void 0?n.generateMipmaps:!1,this.texture.minFilter=n.minFilter!==void 0?n.minFilter:Wn}fromEquirectangularTexture(e,n){this.texture.type=n.type,this.texture.colorSpace=n.colorSpace,this.texture.generateMipmaps=n.generateMipmaps,this.texture.minFilter=n.minFilter,this.texture.magFilter=n.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new So(5,5,5),s=new Ji({name:"CubemapFromEquirect",uniforms:xs(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:fn,blending:$i});s.uniforms.tEquirect.value=n;const o=new ln(r,s),a=n.minFilter;return n.minFilter===_r&&(n.minFilter=Wn),new W_(1,10,this).update(e,o),n.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,n,i,r){const s=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(n,i,r);e.setRenderTarget(s)}}const Lc=new te,$_=new te,q_=new Ke;class fr{constructor(e=new te(1,0,0),n=0){this.isPlane=!0,this.normal=e,this.constant=n}set(e,n){return this.normal.copy(e),this.constant=n,this}setComponents(e,n,i,r){return this.normal.set(e,n,i),this.constant=r,this}setFromNormalAndCoplanarPoint(e,n){return this.normal.copy(e),this.constant=-n.dot(this.normal),this}setFromCoplanarPoints(e,n,i){const r=Lc.subVectors(i,n).cross($_.subVectors(e,n)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,n){return n.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,n){const i=e.delta(Lc),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(e.start)===0?n.copy(e.start):null;const s=-(e.start.dot(this.normal)+this.constant)/r;return s<0||s>1?null:n.copy(e.start).addScaledVector(i,s)}intersectsLine(e){const n=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return n<0&&i>0||i<0&&n>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,n){const i=n||q_.getNormalMatrix(e),r=this.coplanarPoint(Lc).applyMatrix4(e),s=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const or=new Ts,jo=new te;class vp{constructor(e=new fr,n=new fr,i=new fr,r=new fr,s=new fr,o=new fr){this.planes=[e,n,i,r,s,o]}set(e,n,i,r,s,o){const a=this.planes;return a[0].copy(e),a[1].copy(n),a[2].copy(i),a[3].copy(r),a[4].copy(s),a[5].copy(o),this}copy(e){const n=this.planes;for(let i=0;i<6;i++)n[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,n=_i){const i=this.planes,r=e.elements,s=r[0],o=r[1],a=r[2],c=r[3],l=r[4],f=r[5],u=r[6],m=r[7],p=r[8],_=r[9],b=r[10],d=r[11],h=r[12],A=r[13],R=r[14],T=r[15];if(i[0].setComponents(c-s,m-l,d-p,T-h).normalize(),i[1].setComponents(c+s,m+l,d+p,T+h).normalize(),i[2].setComponents(c+o,m+f,d+_,T+A).normalize(),i[3].setComponents(c-o,m-f,d-_,T-A).normalize(),i[4].setComponents(c-a,m-u,d-b,T-R).normalize(),n===_i)i[5].setComponents(c+a,m+u,d+b,T+R).normalize();else if(n===Ra)i[5].setComponents(a,u,b,R).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+n);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),or.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const n=e.geometry;n.boundingSphere===null&&n.computeBoundingSphere(),or.copy(n.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(or)}intersectsSprite(e){return or.center.set(0,0,0),or.radius=.7071067811865476,or.applyMatrix4(e.matrixWorld),this.intersectsSphere(or)}intersectsSphere(e){const n=this.planes,i=e.center,r=-e.radius;for(let s=0;s<6;s++)if(n[s].distanceToPoint(i)<r)return!1;return!0}intersectsBox(e){const n=this.planes;for(let i=0;i<6;i++){const r=n[i];if(jo.x=r.normal.x>0?e.max.x:e.min.x,jo.y=r.normal.y>0?e.max.y:e.min.y,jo.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(jo)<0)return!1}return!0}containsPoint(e){const n=this.planes;for(let i=0;i<6;i++)if(n[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function xp(){let t=null,e=!1,n=null,i=null;function r(s,o){n(s,o),i=t.requestAnimationFrame(r)}return{start:function(){e!==!0&&n!==null&&(i=t.requestAnimationFrame(r),e=!0)},stop:function(){t.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(s){n=s},setContext:function(s){t=s}}}function Y_(t){const e=new WeakMap;function n(a,c){const l=a.array,f=a.usage,u=l.byteLength,m=t.createBuffer();t.bindBuffer(c,m),t.bufferData(c,l,f),a.onUploadCallback();let p;if(l instanceof Float32Array)p=t.FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?p=t.HALF_FLOAT:p=t.UNSIGNED_SHORT;else if(l instanceof Int16Array)p=t.SHORT;else if(l instanceof Uint32Array)p=t.UNSIGNED_INT;else if(l instanceof Int32Array)p=t.INT;else if(l instanceof Int8Array)p=t.BYTE;else if(l instanceof Uint8Array)p=t.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)p=t.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:m,type:p,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:u}}function i(a,c,l){const f=c.array,u=c.updateRanges;if(t.bindBuffer(l,a),u.length===0)t.bufferSubData(l,0,f);else{u.sort((p,_)=>p.start-_.start);let m=0;for(let p=1;p<u.length;p++){const _=u[m],b=u[p];b.start<=_.start+_.count+1?_.count=Math.max(_.count,b.start+b.count-_.start):(++m,u[m]=b)}u.length=m+1;for(let p=0,_=u.length;p<_;p++){const b=u[p];t.bufferSubData(l,b.start*f.BYTES_PER_ELEMENT,f,b.start,b.count)}c.clearUpdateRanges()}c.onUploadCallback()}function r(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function s(a){a.isInterleavedBufferAttribute&&(a=a.data);const c=e.get(a);c&&(t.deleteBuffer(c.buffer),e.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const f=e.get(a);(!f||f.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const l=e.get(a);if(l===void 0)e.set(a,n(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(l.buffer,a,c),l.version=a.version}}return{get:r,remove:s,update:o}}class er extends wi{constructor(e=1,n=1,i=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:n,widthSegments:i,heightSegments:r};const s=e/2,o=n/2,a=Math.floor(i),c=Math.floor(r),l=a+1,f=c+1,u=e/a,m=n/c,p=[],_=[],b=[],d=[];for(let h=0;h<f;h++){const A=h*m-o;for(let R=0;R<l;R++){const T=R*u-s;_.push(T,-A,0),b.push(0,0,1),d.push(R/a),d.push(1-h/c)}}for(let h=0;h<c;h++)for(let A=0;A<a;A++){const R=A+l*h,T=A+l*(h+1),y=A+1+l*(h+1),M=A+1+l*h;p.push(R,T,M),p.push(T,y,M)}this.setIndex(p),this.setAttribute("position",new ei(_,3)),this.setAttribute("normal",new ei(b,3)),this.setAttribute("uv",new ei(d,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new er(e.width,e.height,e.widthSegments,e.heightSegments)}}var j_=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,K_=`#ifdef USE_ALPHAHASH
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
#endif`,Z_=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,J_=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Q_=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,eg=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,tg=`#ifdef USE_AOMAP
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
#endif`,ng=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,ig=`#ifdef USE_BATCHING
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
#endif`,rg=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,sg=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,og=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,ag=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,cg=`#ifdef USE_IRIDESCENCE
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
#endif`,lg=`#ifdef USE_BUMPMAP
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
#endif`,fg=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,ug=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,dg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,hg=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,pg=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,mg=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,_g=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,gg=`#if defined( USE_COLOR_ALPHA )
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
#endif`,vg=`#define PI 3.141592653589793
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
} // validated`,xg=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,bg=`vec3 transformedNormal = objectNormal;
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
#endif`,yg=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Mg=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Sg=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,wg=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Eg="gl_FragColor = linearToOutputTexel( gl_FragColor );",Tg=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Ag=`#ifdef USE_ENVMAP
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
#endif`,Rg=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Cg=`#ifdef USE_ENVMAP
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
#endif`,Pg=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Ig=`#ifdef USE_ENVMAP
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
#endif`,Lg=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Dg=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Ug=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Ng=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,kg=`#ifdef USE_GRADIENTMAP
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
}`,Og=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Fg=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Bg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,zg=`uniform bool receiveShadow;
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
#endif`,Hg=`#ifdef USE_ENVMAP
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
#endif`,Vg=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Gg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Wg=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Xg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,$g=`PhysicalMaterial material;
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
#endif`,qg=`struct PhysicalMaterial {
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
}`,Yg=`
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
#endif`,jg=`#if defined( RE_IndirectDiffuse )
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
#endif`,Kg=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Zg=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Jg=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Qg=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,e1=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,t1=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,n1=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,i1=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,r1=`#if defined( USE_POINTS_UV )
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
#endif`,s1=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,o1=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,a1=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,c1=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,l1=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,f1=`#ifdef USE_MORPHTARGETS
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
#endif`,u1=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,d1=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,h1=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,p1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,m1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,_1=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,g1=`#ifdef USE_NORMALMAP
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
#endif`,v1=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,x1=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,b1=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,y1=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,M1=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,S1=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,w1=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,E1=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,T1=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,A1=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,R1=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,C1=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,P1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,I1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,L1=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,D1=`float getShadowMask() {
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
}`,U1=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,N1=`#ifdef USE_SKINNING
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
#endif`,k1=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,O1=`#ifdef USE_SKINNING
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
#endif`,F1=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,B1=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,z1=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,H1=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,V1=`#ifdef USE_TRANSMISSION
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
#endif`,G1=`#ifdef USE_TRANSMISSION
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
#endif`,W1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,X1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,$1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,q1=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Y1=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,j1=`uniform sampler2D t2D;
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
}`,K1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Z1=`#ifdef ENVMAP_TYPE_CUBE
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
}`,J1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Q1=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,e2=`#include <common>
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
}`,t2=`#if DEPTH_PACKING == 3200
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
}`,n2=`#define DISTANCE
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
}`,i2=`#define DISTANCE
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
}`,r2=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,s2=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,o2=`uniform float scale;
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
}`,a2=`uniform vec3 diffuse;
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
}`,c2=`#include <common>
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
}`,l2=`uniform vec3 diffuse;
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
}`,f2=`#define LAMBERT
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
}`,u2=`#define LAMBERT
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
}`,d2=`#define MATCAP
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
}`,h2=`#define MATCAP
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
}`,p2=`#define NORMAL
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
}`,m2=`#define NORMAL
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
}`,_2=`#define PHONG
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
}`,g2=`#define PHONG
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
}`,v2=`#define STANDARD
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
}`,x2=`#define STANDARD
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
}`,b2=`#define TOON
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
}`,y2=`#define TOON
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
}`,M2=`uniform float size;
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
}`,S2=`uniform vec3 diffuse;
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
}`,w2=`#include <common>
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
}`,E2=`uniform vec3 color;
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
}`,T2=`uniform float rotation;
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
}`,A2=`uniform vec3 diffuse;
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
}`,Je={alphahash_fragment:j_,alphahash_pars_fragment:K_,alphamap_fragment:Z_,alphamap_pars_fragment:J_,alphatest_fragment:Q_,alphatest_pars_fragment:eg,aomap_fragment:tg,aomap_pars_fragment:ng,batching_pars_vertex:ig,batching_vertex:rg,begin_vertex:sg,beginnormal_vertex:og,bsdfs:ag,iridescence_fragment:cg,bumpmap_pars_fragment:lg,clipping_planes_fragment:fg,clipping_planes_pars_fragment:ug,clipping_planes_pars_vertex:dg,clipping_planes_vertex:hg,color_fragment:pg,color_pars_fragment:mg,color_pars_vertex:_g,color_vertex:gg,common:vg,cube_uv_reflection_fragment:xg,defaultnormal_vertex:bg,displacementmap_pars_vertex:yg,displacementmap_vertex:Mg,emissivemap_fragment:Sg,emissivemap_pars_fragment:wg,colorspace_fragment:Eg,colorspace_pars_fragment:Tg,envmap_fragment:Ag,envmap_common_pars_fragment:Rg,envmap_pars_fragment:Cg,envmap_pars_vertex:Pg,envmap_physical_pars_fragment:Hg,envmap_vertex:Ig,fog_vertex:Lg,fog_pars_vertex:Dg,fog_fragment:Ug,fog_pars_fragment:Ng,gradientmap_pars_fragment:kg,lightmap_pars_fragment:Og,lights_lambert_fragment:Fg,lights_lambert_pars_fragment:Bg,lights_pars_begin:zg,lights_toon_fragment:Vg,lights_toon_pars_fragment:Gg,lights_phong_fragment:Wg,lights_phong_pars_fragment:Xg,lights_physical_fragment:$g,lights_physical_pars_fragment:qg,lights_fragment_begin:Yg,lights_fragment_maps:jg,lights_fragment_end:Kg,logdepthbuf_fragment:Zg,logdepthbuf_pars_fragment:Jg,logdepthbuf_pars_vertex:Qg,logdepthbuf_vertex:e1,map_fragment:t1,map_pars_fragment:n1,map_particle_fragment:i1,map_particle_pars_fragment:r1,metalnessmap_fragment:s1,metalnessmap_pars_fragment:o1,morphinstance_vertex:a1,morphcolor_vertex:c1,morphnormal_vertex:l1,morphtarget_pars_vertex:f1,morphtarget_vertex:u1,normal_fragment_begin:d1,normal_fragment_maps:h1,normal_pars_fragment:p1,normal_pars_vertex:m1,normal_vertex:_1,normalmap_pars_fragment:g1,clearcoat_normal_fragment_begin:v1,clearcoat_normal_fragment_maps:x1,clearcoat_pars_fragment:b1,iridescence_pars_fragment:y1,opaque_fragment:M1,packing:S1,premultiplied_alpha_fragment:w1,project_vertex:E1,dithering_fragment:T1,dithering_pars_fragment:A1,roughnessmap_fragment:R1,roughnessmap_pars_fragment:C1,shadowmap_pars_fragment:P1,shadowmap_pars_vertex:I1,shadowmap_vertex:L1,shadowmask_pars_fragment:D1,skinbase_vertex:U1,skinning_pars_vertex:N1,skinning_vertex:k1,skinnormal_vertex:O1,specularmap_fragment:F1,specularmap_pars_fragment:B1,tonemapping_fragment:z1,tonemapping_pars_fragment:H1,transmission_fragment:V1,transmission_pars_fragment:G1,uv_pars_fragment:W1,uv_pars_vertex:X1,uv_vertex:$1,worldpos_vertex:q1,background_vert:Y1,background_frag:j1,backgroundCube_vert:K1,backgroundCube_frag:Z1,cube_vert:J1,cube_frag:Q1,depth_vert:e2,depth_frag:t2,distanceRGBA_vert:n2,distanceRGBA_frag:i2,equirect_vert:r2,equirect_frag:s2,linedashed_vert:o2,linedashed_frag:a2,meshbasic_vert:c2,meshbasic_frag:l2,meshlambert_vert:f2,meshlambert_frag:u2,meshmatcap_vert:d2,meshmatcap_frag:h2,meshnormal_vert:p2,meshnormal_frag:m2,meshphong_vert:_2,meshphong_frag:g2,meshphysical_vert:v2,meshphysical_frag:x2,meshtoon_vert:b2,meshtoon_frag:y2,points_vert:M2,points_frag:S2,shadow_vert:w2,shadow_frag:E2,sprite_vert:T2,sprite_frag:A2},ye={common:{diffuse:{value:new at(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ke},alphaMap:{value:null},alphaMapTransform:{value:new Ke},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ke}},envmap:{envMap:{value:null},envMapRotation:{value:new Ke},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ke}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ke}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ke},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ke},normalScale:{value:new pt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ke},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ke}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ke}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ke}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new at(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new at(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ke},alphaTest:{value:0},uvTransform:{value:new Ke}},sprite:{diffuse:{value:new at(16777215)},opacity:{value:1},center:{value:new pt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ke},alphaMap:{value:null},alphaMapTransform:{value:new Ke},alphaTest:{value:0}}},Zn={basic:{uniforms:on([ye.common,ye.specularmap,ye.envmap,ye.aomap,ye.lightmap,ye.fog]),vertexShader:Je.meshbasic_vert,fragmentShader:Je.meshbasic_frag},lambert:{uniforms:on([ye.common,ye.specularmap,ye.envmap,ye.aomap,ye.lightmap,ye.emissivemap,ye.bumpmap,ye.normalmap,ye.displacementmap,ye.fog,ye.lights,{emissive:{value:new at(0)}}]),vertexShader:Je.meshlambert_vert,fragmentShader:Je.meshlambert_frag},phong:{uniforms:on([ye.common,ye.specularmap,ye.envmap,ye.aomap,ye.lightmap,ye.emissivemap,ye.bumpmap,ye.normalmap,ye.displacementmap,ye.fog,ye.lights,{emissive:{value:new at(0)},specular:{value:new at(1118481)},shininess:{value:30}}]),vertexShader:Je.meshphong_vert,fragmentShader:Je.meshphong_frag},standard:{uniforms:on([ye.common,ye.envmap,ye.aomap,ye.lightmap,ye.emissivemap,ye.bumpmap,ye.normalmap,ye.displacementmap,ye.roughnessmap,ye.metalnessmap,ye.fog,ye.lights,{emissive:{value:new at(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Je.meshphysical_vert,fragmentShader:Je.meshphysical_frag},toon:{uniforms:on([ye.common,ye.aomap,ye.lightmap,ye.emissivemap,ye.bumpmap,ye.normalmap,ye.displacementmap,ye.gradientmap,ye.fog,ye.lights,{emissive:{value:new at(0)}}]),vertexShader:Je.meshtoon_vert,fragmentShader:Je.meshtoon_frag},matcap:{uniforms:on([ye.common,ye.bumpmap,ye.normalmap,ye.displacementmap,ye.fog,{matcap:{value:null}}]),vertexShader:Je.meshmatcap_vert,fragmentShader:Je.meshmatcap_frag},points:{uniforms:on([ye.points,ye.fog]),vertexShader:Je.points_vert,fragmentShader:Je.points_frag},dashed:{uniforms:on([ye.common,ye.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Je.linedashed_vert,fragmentShader:Je.linedashed_frag},depth:{uniforms:on([ye.common,ye.displacementmap]),vertexShader:Je.depth_vert,fragmentShader:Je.depth_frag},normal:{uniforms:on([ye.common,ye.bumpmap,ye.normalmap,ye.displacementmap,{opacity:{value:1}}]),vertexShader:Je.meshnormal_vert,fragmentShader:Je.meshnormal_frag},sprite:{uniforms:on([ye.sprite,ye.fog]),vertexShader:Je.sprite_vert,fragmentShader:Je.sprite_frag},background:{uniforms:{uvTransform:{value:new Ke},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Je.background_vert,fragmentShader:Je.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ke}},vertexShader:Je.backgroundCube_vert,fragmentShader:Je.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Je.cube_vert,fragmentShader:Je.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Je.equirect_vert,fragmentShader:Je.equirect_frag},distanceRGBA:{uniforms:on([ye.common,ye.displacementmap,{referencePosition:{value:new te},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Je.distanceRGBA_vert,fragmentShader:Je.distanceRGBA_frag},shadow:{uniforms:on([ye.lights,ye.fog,{color:{value:new at(0)},opacity:{value:1}}]),vertexShader:Je.shadow_vert,fragmentShader:Je.shadow_frag}};Zn.physical={uniforms:on([Zn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ke},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ke},clearcoatNormalScale:{value:new pt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ke},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ke},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ke},sheen:{value:0},sheenColor:{value:new at(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ke},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ke},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ke},transmissionSamplerSize:{value:new pt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ke},attenuationDistance:{value:0},attenuationColor:{value:new at(0)},specularColor:{value:new at(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ke},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ke},anisotropyVector:{value:new pt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ke}}]),vertexShader:Je.meshphysical_vert,fragmentShader:Je.meshphysical_frag};const Ko={r:0,b:0,g:0},ar=new yi,R2=new xt;function C2(t,e,n,i,r,s,o){const a=new at(0);let c=s===!0?0:1,l,f,u=null,m=0,p=null;function _(A){let R=A.isScene===!0?A.background:null;return R&&R.isTexture&&(R=(A.backgroundBlurriness>0?n:e).get(R)),R}function b(A){let R=!1;const T=_(A);T===null?h(a,c):T&&T.isColor&&(h(T,1),R=!0);const y=t.xr.getEnvironmentBlendMode();y==="additive"?i.buffers.color.setClear(0,0,0,1,o):y==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(t.autoClear||R)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil))}function d(A,R){const T=_(R);T&&(T.isCubeTexture||T.mapping===Ka)?(f===void 0&&(f=new ln(new So(1,1,1),new Ji({name:"BackgroundCubeMaterial",uniforms:xs(Zn.backgroundCube.uniforms),vertexShader:Zn.backgroundCube.vertexShader,fragmentShader:Zn.backgroundCube.fragmentShader,side:fn,depthTest:!1,depthWrite:!1,fog:!1})),f.geometry.deleteAttribute("normal"),f.geometry.deleteAttribute("uv"),f.onBeforeRender=function(y,M,x){this.matrixWorld.copyPosition(x.matrixWorld)},Object.defineProperty(f.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(f)),ar.copy(R.backgroundRotation),ar.x*=-1,ar.y*=-1,ar.z*=-1,T.isCubeTexture&&T.isRenderTargetTexture===!1&&(ar.y*=-1,ar.z*=-1),f.material.uniforms.envMap.value=T,f.material.uniforms.flipEnvMap.value=T.isCubeTexture&&T.isRenderTargetTexture===!1?-1:1,f.material.uniforms.backgroundBlurriness.value=R.backgroundBlurriness,f.material.uniforms.backgroundIntensity.value=R.backgroundIntensity,f.material.uniforms.backgroundRotation.value.setFromMatrix4(R2.makeRotationFromEuler(ar)),f.material.toneMapped=it.getTransfer(T.colorSpace)!==ut,(u!==T||m!==T.version||p!==t.toneMapping)&&(f.material.needsUpdate=!0,u=T,m=T.version,p=t.toneMapping),f.layers.enableAll(),A.unshift(f,f.geometry,f.material,0,0,null)):T&&T.isTexture&&(l===void 0&&(l=new ln(new er(2,2),new Ji({name:"BackgroundMaterial",uniforms:xs(Zn.background.uniforms),vertexShader:Zn.background.vertexShader,fragmentShader:Zn.background.fragmentShader,side:Zi,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(l)),l.material.uniforms.t2D.value=T,l.material.uniforms.backgroundIntensity.value=R.backgroundIntensity,l.material.toneMapped=it.getTransfer(T.colorSpace)!==ut,T.matrixAutoUpdate===!0&&T.updateMatrix(),l.material.uniforms.uvTransform.value.copy(T.matrix),(u!==T||m!==T.version||p!==t.toneMapping)&&(l.material.needsUpdate=!0,u=T,m=T.version,p=t.toneMapping),l.layers.enableAll(),A.unshift(l,l.geometry,l.material,0,0,null))}function h(A,R){A.getRGB(Ko,mp(t)),i.buffers.color.setClear(Ko.r,Ko.g,Ko.b,R,o)}return{getClearColor:function(){return a},setClearColor:function(A,R=1){a.set(A),c=R,h(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(A){c=A,h(a,c)},render:b,addToRenderList:d}}function P2(t,e){const n=t.getParameter(t.MAX_VERTEX_ATTRIBS),i={},r=m(null);let s=r,o=!1;function a(v,w,C,L,k){let I=!1;const D=u(L,C,w);s!==D&&(s=D,l(s.object)),I=p(v,L,C,k),I&&_(v,L,C,k),k!==null&&e.update(k,t.ELEMENT_ARRAY_BUFFER),(I||o)&&(o=!1,T(v,w,C,L),k!==null&&t.bindBuffer(t.ELEMENT_ARRAY_BUFFER,e.get(k).buffer))}function c(){return t.createVertexArray()}function l(v){return t.bindVertexArray(v)}function f(v){return t.deleteVertexArray(v)}function u(v,w,C){const L=C.wireframe===!0;let k=i[v.id];k===void 0&&(k={},i[v.id]=k);let I=k[w.id];I===void 0&&(I={},k[w.id]=I);let D=I[L];return D===void 0&&(D=m(c()),I[L]=D),D}function m(v){const w=[],C=[],L=[];for(let k=0;k<n;k++)w[k]=0,C[k]=0,L[k]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:w,enabledAttributes:C,attributeDivisors:L,object:v,attributes:{},index:null}}function p(v,w,C,L){const k=s.attributes,I=w.attributes;let D=0;const j=C.getAttributes();for(const Y in j)if(j[Y].location>=0){const ne=k[Y];let F=I[Y];if(F===void 0&&(Y==="instanceMatrix"&&v.instanceMatrix&&(F=v.instanceMatrix),Y==="instanceColor"&&v.instanceColor&&(F=v.instanceColor)),ne===void 0||ne.attribute!==F||F&&ne.data!==F.data)return!0;D++}return s.attributesNum!==D||s.index!==L}function _(v,w,C,L){const k={},I=w.attributes;let D=0;const j=C.getAttributes();for(const Y in j)if(j[Y].location>=0){let ne=I[Y];ne===void 0&&(Y==="instanceMatrix"&&v.instanceMatrix&&(ne=v.instanceMatrix),Y==="instanceColor"&&v.instanceColor&&(ne=v.instanceColor));const F={};F.attribute=ne,ne&&ne.data&&(F.data=ne.data),k[Y]=F,D++}s.attributes=k,s.attributesNum=D,s.index=L}function b(){const v=s.newAttributes;for(let w=0,C=v.length;w<C;w++)v[w]=0}function d(v){h(v,0)}function h(v,w){const C=s.newAttributes,L=s.enabledAttributes,k=s.attributeDivisors;C[v]=1,L[v]===0&&(t.enableVertexAttribArray(v),L[v]=1),k[v]!==w&&(t.vertexAttribDivisor(v,w),k[v]=w)}function A(){const v=s.newAttributes,w=s.enabledAttributes;for(let C=0,L=w.length;C<L;C++)w[C]!==v[C]&&(t.disableVertexAttribArray(C),w[C]=0)}function R(v,w,C,L,k,I,D){D===!0?t.vertexAttribIPointer(v,w,C,k,I):t.vertexAttribPointer(v,w,C,L,k,I)}function T(v,w,C,L){b();const k=L.attributes,I=C.getAttributes(),D=w.defaultAttributeValues;for(const j in I){const Y=I[j];if(Y.location>=0){let Z=k[j];if(Z===void 0&&(j==="instanceMatrix"&&v.instanceMatrix&&(Z=v.instanceMatrix),j==="instanceColor"&&v.instanceColor&&(Z=v.instanceColor)),Z!==void 0){const ne=Z.normalized,F=Z.itemSize,K=e.get(Z);if(K===void 0)continue;const X=K.buffer,N=K.type,B=K.bytesPerElement,H=N===t.INT||N===t.UNSIGNED_INT||Z.gpuType===Pf;if(Z.isInterleavedBufferAttribute){const $=Z.data,J=$.stride,re=Z.offset;if($.isInstancedInterleavedBuffer){for(let ce=0;ce<Y.locationSize;ce++)h(Y.location+ce,$.meshPerAttribute);v.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=$.meshPerAttribute*$.count)}else for(let ce=0;ce<Y.locationSize;ce++)d(Y.location+ce);t.bindBuffer(t.ARRAY_BUFFER,X);for(let ce=0;ce<Y.locationSize;ce++)R(Y.location+ce,F/Y.locationSize,N,ne,J*B,(re+F/Y.locationSize*ce)*B,H)}else{if(Z.isInstancedBufferAttribute){for(let $=0;$<Y.locationSize;$++)h(Y.location+$,Z.meshPerAttribute);v.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=Z.meshPerAttribute*Z.count)}else for(let $=0;$<Y.locationSize;$++)d(Y.location+$);t.bindBuffer(t.ARRAY_BUFFER,X);for(let $=0;$<Y.locationSize;$++)R(Y.location+$,F/Y.locationSize,N,ne,F*B,F/Y.locationSize*$*B,H)}}else if(D!==void 0){const ne=D[j];if(ne!==void 0)switch(ne.length){case 2:t.vertexAttrib2fv(Y.location,ne);break;case 3:t.vertexAttrib3fv(Y.location,ne);break;case 4:t.vertexAttrib4fv(Y.location,ne);break;default:t.vertexAttrib1fv(Y.location,ne)}}}}A()}function y(){S();for(const v in i){const w=i[v];for(const C in w){const L=w[C];for(const k in L)f(L[k].object),delete L[k];delete w[C]}delete i[v]}}function M(v){if(i[v.id]===void 0)return;const w=i[v.id];for(const C in w){const L=w[C];for(const k in L)f(L[k].object),delete L[k];delete w[C]}delete i[v.id]}function x(v){for(const w in i){const C=i[w];if(C[v.id]===void 0)continue;const L=C[v.id];for(const k in L)f(L[k].object),delete L[k];delete C[v.id]}}function S(){g(),o=!0,s!==r&&(s=r,l(s.object))}function g(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:a,reset:S,resetDefaultState:g,dispose:y,releaseStatesOfGeometry:M,releaseStatesOfProgram:x,initAttributes:b,enableAttribute:d,disableUnusedAttributes:A}}function I2(t,e,n){let i;function r(l){i=l}function s(l,f){t.drawArrays(i,l,f),n.update(f,i,1)}function o(l,f,u){u!==0&&(t.drawArraysInstanced(i,l,f,u),n.update(f,i,u))}function a(l,f,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,f,0,u);let p=0;for(let _=0;_<u;_++)p+=f[_];n.update(p,i,1)}function c(l,f,u,m){if(u===0)return;const p=e.get("WEBGL_multi_draw");if(p===null)for(let _=0;_<l.length;_++)o(l[_],f[_],m[_]);else{p.multiDrawArraysInstancedWEBGL(i,l,0,f,0,m,0,u);let _=0;for(let b=0;b<u;b++)_+=f[b]*m[b];n.update(_,i,1)}}this.setMode=r,this.render=s,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function L2(t,e,n,i){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){const x=e.get("EXT_texture_filter_anisotropic");r=t.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function o(x){return!(x!==Xn&&i.convert(x)!==t.getParameter(t.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(x){const S=x===yo&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(x!==bi&&i.convert(x)!==t.getParameter(t.IMPLEMENTATION_COLOR_READ_TYPE)&&x!==Jn&&!S)}function c(x){if(x==="highp"){if(t.getShaderPrecisionFormat(t.VERTEX_SHADER,t.HIGH_FLOAT).precision>0&&t.getShaderPrecisionFormat(t.FRAGMENT_SHADER,t.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&t.getShaderPrecisionFormat(t.VERTEX_SHADER,t.MEDIUM_FLOAT).precision>0&&t.getShaderPrecisionFormat(t.FRAGMENT_SHADER,t.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=n.precision!==void 0?n.precision:"highp";const f=c(l);f!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",f,"instead."),l=f);const u=n.logarithmicDepthBuffer===!0,m=n.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),p=t.getParameter(t.MAX_TEXTURE_IMAGE_UNITS),_=t.getParameter(t.MAX_VERTEX_TEXTURE_IMAGE_UNITS),b=t.getParameter(t.MAX_TEXTURE_SIZE),d=t.getParameter(t.MAX_CUBE_MAP_TEXTURE_SIZE),h=t.getParameter(t.MAX_VERTEX_ATTRIBS),A=t.getParameter(t.MAX_VERTEX_UNIFORM_VECTORS),R=t.getParameter(t.MAX_VARYING_VECTORS),T=t.getParameter(t.MAX_FRAGMENT_UNIFORM_VECTORS),y=_>0,M=t.getParameter(t.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:u,reverseDepthBuffer:m,maxTextures:p,maxVertexTextures:_,maxTextureSize:b,maxCubemapSize:d,maxAttributes:h,maxVertexUniforms:A,maxVaryings:R,maxFragmentUniforms:T,vertexTextures:y,maxSamples:M}}function D2(t){const e=this;let n=null,i=0,r=!1,s=!1;const o=new fr,a=new Ke,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,m){const p=u.length!==0||m||i!==0||r;return r=m,i=u.length,p},this.beginShadows=function(){s=!0,f(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(u,m){n=f(u,m,0)},this.setState=function(u,m,p){const _=u.clippingPlanes,b=u.clipIntersection,d=u.clipShadows,h=t.get(u);if(!r||_===null||_.length===0||s&&!d)s?f(null):l();else{const A=s?0:i,R=A*4;let T=h.clippingState||null;c.value=T,T=f(_,m,R,p);for(let y=0;y!==R;++y)T[y]=n[y];h.clippingState=T,this.numIntersection=b?this.numPlanes:0,this.numPlanes+=A}};function l(){c.value!==n&&(c.value=n,c.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function f(u,m,p,_){const b=u!==null?u.length:0;let d=null;if(b!==0){if(d=c.value,_!==!0||d===null){const h=p+b*4,A=m.matrixWorldInverse;a.getNormalMatrix(A),(d===null||d.length<h)&&(d=new Float32Array(h));for(let R=0,T=p;R!==b;++R,T+=4)o.copy(u[R]).applyMatrix4(A,a),o.normal.toArray(d,T),d[T+3]=o.constant}c.value=d,c.needsUpdate=!0}return e.numPlanes=b,e.numIntersection=0,d}}function U2(t){let e=new WeakMap;function n(o,a){return a===Sl?o.mapping=ms:a===wl&&(o.mapping=_s),o}function i(o){if(o&&o.isTexture){const a=o.mapping;if(a===Sl||a===wl)if(e.has(o)){const c=e.get(o).texture;return n(c,o.mapping)}else{const c=o.image;if(c&&c.height>0){const l=new X_(c.height);return l.fromEquirectangularTexture(t,o),e.set(o,l),o.addEventListener("dispose",r),n(l.texture,o.mapping)}else return null}}return o}function r(o){const a=o.target;a.removeEventListener("dispose",r);const c=e.get(a);c!==void 0&&(e.delete(a),c.dispose())}function s(){e=new WeakMap}return{get:i,dispose:s}}class N2 extends _p{constructor(e=-1,n=1,i=1,r=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=n,this.top=i,this.bottom=r,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(e,n){return super.copy(e,n),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,n,i,r,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=n,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),n=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2;let s=i-e,o=i+e,a=r+n,c=r-n;if(this.view!==null&&this.view.enabled){const l=(this.right-this.left)/this.view.fullWidth/this.zoom,f=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=l*this.view.offsetX,o=s+l*this.view.width,a-=f*this.view.offsetY,c=a-f*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const n=super.toJSON(e);return n.object.zoom=this.zoom,n.object.left=this.left,n.object.right=this.right,n.object.top=this.top,n.object.bottom=this.bottom,n.object.near=this.near,n.object.far=this.far,this.view!==null&&(n.object.view=Object.assign({},this.view)),n}}const ts=4,nd=[.125,.215,.35,.446,.526,.582],hr=20,Dc=new N2,id=new at;let Uc=null,Nc=0,kc=0,Oc=!1;const ur=(1+Math.sqrt(5))/2,Gr=1/ur,rd=[new te(-ur,Gr,0),new te(ur,Gr,0),new te(-Gr,0,ur),new te(Gr,0,ur),new te(0,ur,-Gr),new te(0,ur,Gr),new te(-1,1,-1),new te(1,1,-1),new te(-1,1,1),new te(1,1,1)];class sd{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,n=0,i=.1,r=100){Uc=this._renderer.getRenderTarget(),Nc=this._renderer.getActiveCubeFace(),kc=this._renderer.getActiveMipmapLevel(),Oc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const s=this._allocateTargets();return s.depthBuffer=!0,this._sceneToCubeUV(e,i,r,s),n>0&&this._blur(s,0,0,n),this._applyPMREM(s),this._cleanup(s),s}fromEquirectangular(e,n=null){return this._fromTexture(e,n)}fromCubemap(e,n=null){return this._fromTexture(e,n)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=cd(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=ad(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Uc,Nc,kc),this._renderer.xr.enabled=Oc,e.scissorTest=!1,Zo(e,0,0,e.width,e.height)}_fromTexture(e,n){e.mapping===ms||e.mapping===_s?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Uc=this._renderer.getRenderTarget(),Nc=this._renderer.getActiveCubeFace(),kc=this._renderer.getActiveMipmapLevel(),Oc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const i=n||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),n=4*this._cubeSize,i={magFilter:Wn,minFilter:Wn,generateMipmaps:!1,type:yo,format:Xn,colorSpace:Ss,depthBuffer:!1},r=od(e,n,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==n){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=od(e,n,i);const{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=k2(s)),this._blurMaterial=O2(s,e,n)}return r}_compileMaterial(e){const n=new ln(this._lodPlanes[0],e);this._renderer.compile(n,Dc)}_sceneToCubeUV(e,n,i,r){const a=new Ln(90,1,n,i),c=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],f=this._renderer,u=f.autoClear,m=f.toneMapping;f.getClearColor(id),f.toneMapping=qi,f.autoClear=!1;const p=new cn({name:"PMREM.Background",side:fn,depthWrite:!1,depthTest:!1}),_=new ln(new So,p);let b=!1;const d=e.background;d?d.isColor&&(p.color.copy(d),e.background=null,b=!0):(p.color.copy(id),b=!0);for(let h=0;h<6;h++){const A=h%3;A===0?(a.up.set(0,c[h],0),a.lookAt(l[h],0,0)):A===1?(a.up.set(0,0,c[h]),a.lookAt(0,l[h],0)):(a.up.set(0,c[h],0),a.lookAt(0,0,l[h]));const R=this._cubeSize;Zo(r,A*R,h>2?R:0,R,R),f.setRenderTarget(r),b&&f.render(_,a),f.render(e,a)}_.geometry.dispose(),_.material.dispose(),f.toneMapping=m,f.autoClear=u,e.background=d}_textureToCubeUV(e,n){const i=this._renderer,r=e.mapping===ms||e.mapping===_s;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=cd()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=ad());const s=r?this._cubemapMaterial:this._equirectMaterial,o=new ln(this._lodPlanes[0],s),a=s.uniforms;a.envMap.value=e;const c=this._cubeSize;Zo(n,0,0,3*c,2*c),i.setRenderTarget(n),i.render(o,Dc)}_applyPMREM(e){const n=this._renderer,i=n.autoClear;n.autoClear=!1;const r=this._lodPlanes.length;for(let s=1;s<r;s++){const o=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),a=rd[(r-s-1)%rd.length];this._blur(e,s-1,s,o,a)}n.autoClear=i}_blur(e,n,i,r,s){const o=this._pingPongRenderTarget;this._halfBlur(e,o,n,i,r,"latitudinal",s),this._halfBlur(o,e,i,i,r,"longitudinal",s)}_halfBlur(e,n,i,r,s,o,a){const c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const f=3,u=new ln(this._lodPlanes[r],l),m=l.uniforms,p=this._sizeLods[i]-1,_=isFinite(s)?Math.PI/(2*p):2*Math.PI/(2*hr-1),b=s/_,d=isFinite(s)?1+Math.floor(f*b):hr;d>hr&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${d} samples when the maximum is set to ${hr}`);const h=[];let A=0;for(let x=0;x<hr;++x){const S=x/b,g=Math.exp(-S*S/2);h.push(g),x===0?A+=g:x<d&&(A+=2*g)}for(let x=0;x<h.length;x++)h[x]=h[x]/A;m.envMap.value=e.texture,m.samples.value=d,m.weights.value=h,m.latitudinal.value=o==="latitudinal",a&&(m.poleAxis.value=a);const{_lodMax:R}=this;m.dTheta.value=_,m.mipInt.value=R-i;const T=this._sizeLods[r],y=3*T*(r>R-ts?r-R+ts:0),M=4*(this._cubeSize-T);Zo(n,y,M,3*T,2*T),c.setRenderTarget(n),c.render(u,Dc)}}function k2(t){const e=[],n=[],i=[];let r=t;const s=t-ts+1+nd.length;for(let o=0;o<s;o++){const a=Math.pow(2,r);n.push(a);let c=1/a;o>t-ts?c=nd[o-t+ts-1]:o===0&&(c=0),i.push(c);const l=1/(a-2),f=-l,u=1+l,m=[f,f,u,f,u,u,f,f,u,u,f,u],p=6,_=6,b=3,d=2,h=1,A=new Float32Array(b*_*p),R=new Float32Array(d*_*p),T=new Float32Array(h*_*p);for(let M=0;M<p;M++){const x=M%3*2/3-1,S=M>2?0:-1,g=[x,S,0,x+2/3,S,0,x+2/3,S+1,0,x,S,0,x+2/3,S+1,0,x,S+1,0];A.set(g,b*_*M),R.set(m,d*_*M);const v=[M,M,M,M,M,M];T.set(v,h*_*M)}const y=new wi;y.setAttribute("position",new En(A,b)),y.setAttribute("uv",new En(R,d)),y.setAttribute("faceIndex",new En(T,h)),e.push(y),r>ts&&r--}return{lodPlanes:e,sizeLods:n,sigmas:i}}function od(t,e,n){const i=new wr(t,e,n);return i.texture.mapping=Ka,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Zo(t,e,n,i,r){t.viewport.set(e,n,i,r),t.scissor.set(e,n,i,r)}function O2(t,e,n){const i=new Float32Array(hr),r=new te(0,1,0);return new Ji({name:"SphericalGaussianBlur",defines:{n:hr,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/n,CUBEUV_MAX_MIP:`${t}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:r}},vertexShader:Ff(),fragmentShader:`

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
		`,blending:$i,depthTest:!1,depthWrite:!1})}function ad(){return new Ji({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Ff(),fragmentShader:`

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
		`,blending:$i,depthTest:!1,depthWrite:!1})}function cd(){return new Ji({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Ff(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:$i,depthTest:!1,depthWrite:!1})}function Ff(){return`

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
	`}function F2(t){let e=new WeakMap,n=null;function i(a){if(a&&a.isTexture){const c=a.mapping,l=c===Sl||c===wl,f=c===ms||c===_s;if(l||f){let u=e.get(a);const m=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==m)return n===null&&(n=new sd(t)),u=l?n.fromEquirectangular(a,u):n.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),u.texture;if(u!==void 0)return u.texture;{const p=a.image;return l&&p&&p.height>0||f&&p&&r(p)?(n===null&&(n=new sd(t)),u=l?n.fromEquirectangular(a):n.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),a.addEventListener("dispose",s),u.texture):null}}}return a}function r(a){let c=0;const l=6;for(let f=0;f<l;f++)a[f]!==void 0&&c++;return c===l}function s(a){const c=a.target;c.removeEventListener("dispose",s);const l=e.get(c);l!==void 0&&(e.delete(c),l.dispose())}function o(){e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:i,dispose:o}}function B2(t){const e={};function n(i){if(e[i]!==void 0)return e[i];let r;switch(i){case"WEBGL_depth_texture":r=t.getExtension("WEBGL_depth_texture")||t.getExtension("MOZ_WEBGL_depth_texture")||t.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=t.getExtension("EXT_texture_filter_anisotropic")||t.getExtension("MOZ_EXT_texture_filter_anisotropic")||t.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":r=t.getExtension("WEBGL_compressed_texture_s3tc")||t.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||t.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=t.getExtension("WEBGL_compressed_texture_pvrtc")||t.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:r=t.getExtension(i)}return e[i]=r,r}return{has:function(i){return n(i)!==null},init:function(){n("EXT_color_buffer_float"),n("WEBGL_clip_cull_distance"),n("OES_texture_float_linear"),n("EXT_color_buffer_half_float"),n("WEBGL_multisampled_render_to_texture"),n("WEBGL_render_shared_exponent")},get:function(i){const r=n(i);return r===null&&$s("THREE.WebGLRenderer: "+i+" extension not supported."),r}}}function z2(t,e,n,i){const r={},s=new WeakMap;function o(u){const m=u.target;m.index!==null&&e.remove(m.index);for(const _ in m.attributes)e.remove(m.attributes[_]);for(const _ in m.morphAttributes){const b=m.morphAttributes[_];for(let d=0,h=b.length;d<h;d++)e.remove(b[d])}m.removeEventListener("dispose",o),delete r[m.id];const p=s.get(m);p&&(e.remove(p),s.delete(m)),i.releaseStatesOfGeometry(m),m.isInstancedBufferGeometry===!0&&delete m._maxInstanceCount,n.memory.geometries--}function a(u,m){return r[m.id]===!0||(m.addEventListener("dispose",o),r[m.id]=!0,n.memory.geometries++),m}function c(u){const m=u.attributes;for(const _ in m)e.update(m[_],t.ARRAY_BUFFER);const p=u.morphAttributes;for(const _ in p){const b=p[_];for(let d=0,h=b.length;d<h;d++)e.update(b[d],t.ARRAY_BUFFER)}}function l(u){const m=[],p=u.index,_=u.attributes.position;let b=0;if(p!==null){const A=p.array;b=p.version;for(let R=0,T=A.length;R<T;R+=3){const y=A[R+0],M=A[R+1],x=A[R+2];m.push(y,M,M,x,x,y)}}else if(_!==void 0){const A=_.array;b=_.version;for(let R=0,T=A.length/3-1;R<T;R+=3){const y=R+0,M=R+1,x=R+2;m.push(y,M,M,x,x,y)}}else return;const d=new(cp(m)?pp:hp)(m,1);d.version=b;const h=s.get(u);h&&e.remove(h),s.set(u,d)}function f(u){const m=s.get(u);if(m){const p=u.index;p!==null&&m.version<p.version&&l(u)}else l(u);return s.get(u)}return{get:a,update:c,getWireframeAttribute:f}}function H2(t,e,n){let i;function r(m){i=m}let s,o;function a(m){s=m.type,o=m.bytesPerElement}function c(m,p){t.drawElements(i,p,s,m*o),n.update(p,i,1)}function l(m,p,_){_!==0&&(t.drawElementsInstanced(i,p,s,m*o,_),n.update(p,i,_))}function f(m,p,_){if(_===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,p,0,s,m,0,_);let d=0;for(let h=0;h<_;h++)d+=p[h];n.update(d,i,1)}function u(m,p,_,b){if(_===0)return;const d=e.get("WEBGL_multi_draw");if(d===null)for(let h=0;h<m.length;h++)l(m[h]/o,p[h],b[h]);else{d.multiDrawElementsInstancedWEBGL(i,p,0,s,m,0,b,0,_);let h=0;for(let A=0;A<_;A++)h+=p[A]*b[A];n.update(h,i,1)}}this.setMode=r,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=f,this.renderMultiDrawInstances=u}function V2(t){const e={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,o,a){switch(n.calls++,o){case t.TRIANGLES:n.triangles+=a*(s/3);break;case t.LINES:n.lines+=a*(s/2);break;case t.LINE_STRIP:n.lines+=a*(s-1);break;case t.LINE_LOOP:n.lines+=a*s;break;case t.POINTS:n.points+=a*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function r(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:e,render:n,programs:null,autoReset:!0,reset:r,update:i}}function G2(t,e,n){const i=new WeakMap,r=new Rt;function s(o,a,c){const l=o.morphTargetInfluences,f=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=f!==void 0?f.length:0;let m=i.get(a);if(m===void 0||m.count!==u){let v=function(){S.dispose(),i.delete(a),a.removeEventListener("dispose",v)};var p=v;m!==void 0&&m.texture.dispose();const _=a.morphAttributes.position!==void 0,b=a.morphAttributes.normal!==void 0,d=a.morphAttributes.color!==void 0,h=a.morphAttributes.position||[],A=a.morphAttributes.normal||[],R=a.morphAttributes.color||[];let T=0;_===!0&&(T=1),b===!0&&(T=2),d===!0&&(T=3);let y=a.attributes.position.count*T,M=1;y>e.maxTextureSize&&(M=Math.ceil(y/e.maxTextureSize),y=e.maxTextureSize);const x=new Float32Array(y*M*4*u),S=new fp(x,y,M,u);S.type=Jn,S.needsUpdate=!0;const g=T*4;for(let w=0;w<u;w++){const C=h[w],L=A[w],k=R[w],I=y*M*4*w;for(let D=0;D<C.count;D++){const j=D*g;_===!0&&(r.fromBufferAttribute(C,D),x[I+j+0]=r.x,x[I+j+1]=r.y,x[I+j+2]=r.z,x[I+j+3]=0),b===!0&&(r.fromBufferAttribute(L,D),x[I+j+4]=r.x,x[I+j+5]=r.y,x[I+j+6]=r.z,x[I+j+7]=0),d===!0&&(r.fromBufferAttribute(k,D),x[I+j+8]=r.x,x[I+j+9]=r.y,x[I+j+10]=r.z,x[I+j+11]=k.itemSize===4?r.w:1)}}m={count:u,texture:S,size:new pt(y,M)},i.set(a,m),a.addEventListener("dispose",v)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(t,"morphTexture",o.morphTexture,n);else{let _=0;for(let d=0;d<l.length;d++)_+=l[d];const b=a.morphTargetsRelative?1:1-_;c.getUniforms().setValue(t,"morphTargetBaseInfluence",b),c.getUniforms().setValue(t,"morphTargetInfluences",l)}c.getUniforms().setValue(t,"morphTargetsTexture",m.texture,n),c.getUniforms().setValue(t,"morphTargetsTextureSize",m.size)}return{update:s}}function W2(t,e,n,i){let r=new WeakMap;function s(c){const l=i.render.frame,f=c.geometry,u=e.get(c,f);if(r.get(u)!==l&&(e.update(u),r.set(u,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),r.get(c)!==l&&(n.update(c.instanceMatrix,t.ARRAY_BUFFER),c.instanceColor!==null&&n.update(c.instanceColor,t.ARRAY_BUFFER),r.set(c,l))),c.isSkinnedMesh){const m=c.skeleton;r.get(m)!==l&&(m.update(),r.set(m,l))}return u}function o(){r=new WeakMap}function a(c){const l=c.target;l.removeEventListener("dispose",a),n.remove(l.instanceMatrix),l.instanceColor!==null&&n.remove(l.instanceColor)}return{update:s,dispose:o}}class bp extends tn{constructor(e,n,i,r,s,o,a,c,l,f=ss){if(f!==ss&&f!==vs)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&f===ss&&(i=Sr),i===void 0&&f===vs&&(i=gs),super(null,r,s,o,a,c,f,i,l),this.isDepthTexture=!0,this.image={width:e,height:n},this.magFilter=a!==void 0?a:Sn,this.minFilter=c!==void 0?c:Sn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){const n=super.toJSON(e);return this.compareFunction!==null&&(n.compareFunction=this.compareFunction),n}}const yp=new tn,ld=new bp(1,1),Mp=new fp,Sp=new R_,wp=new gp,fd=[],ud=[],dd=new Float32Array(16),hd=new Float32Array(9),pd=new Float32Array(4);function As(t,e,n){const i=t[0];if(i<=0||i>0)return t;const r=e*n;let s=fd[r];if(s===void 0&&(s=new Float32Array(r),fd[r]=s),e!==0){i.toArray(s,0);for(let o=1,a=0;o!==e;++o)a+=n,t[o].toArray(s,a)}return s}function zt(t,e){if(t.length!==e.length)return!1;for(let n=0,i=t.length;n<i;n++)if(t[n]!==e[n])return!1;return!0}function Ht(t,e){for(let n=0,i=e.length;n<i;n++)t[n]=e[n]}function Qa(t,e){let n=ud[e];n===void 0&&(n=new Int32Array(e),ud[e]=n);for(let i=0;i!==e;++i)n[i]=t.allocateTextureUnit();return n}function X2(t,e){const n=this.cache;n[0]!==e&&(t.uniform1f(this.addr,e),n[0]=e)}function $2(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y)&&(t.uniform2f(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y);else{if(zt(n,e))return;t.uniform2fv(this.addr,e),Ht(n,e)}}function q2(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)&&(t.uniform3f(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z);else if(e.r!==void 0)(n[0]!==e.r||n[1]!==e.g||n[2]!==e.b)&&(t.uniform3f(this.addr,e.r,e.g,e.b),n[0]=e.r,n[1]=e.g,n[2]=e.b);else{if(zt(n,e))return;t.uniform3fv(this.addr,e),Ht(n,e)}}function Y2(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)&&(t.uniform4f(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w);else{if(zt(n,e))return;t.uniform4fv(this.addr,e),Ht(n,e)}}function j2(t,e){const n=this.cache,i=e.elements;if(i===void 0){if(zt(n,e))return;t.uniformMatrix2fv(this.addr,!1,e),Ht(n,e)}else{if(zt(n,i))return;pd.set(i),t.uniformMatrix2fv(this.addr,!1,pd),Ht(n,i)}}function K2(t,e){const n=this.cache,i=e.elements;if(i===void 0){if(zt(n,e))return;t.uniformMatrix3fv(this.addr,!1,e),Ht(n,e)}else{if(zt(n,i))return;hd.set(i),t.uniformMatrix3fv(this.addr,!1,hd),Ht(n,i)}}function Z2(t,e){const n=this.cache,i=e.elements;if(i===void 0){if(zt(n,e))return;t.uniformMatrix4fv(this.addr,!1,e),Ht(n,e)}else{if(zt(n,i))return;dd.set(i),t.uniformMatrix4fv(this.addr,!1,dd),Ht(n,i)}}function J2(t,e){const n=this.cache;n[0]!==e&&(t.uniform1i(this.addr,e),n[0]=e)}function Q2(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y)&&(t.uniform2i(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y);else{if(zt(n,e))return;t.uniform2iv(this.addr,e),Ht(n,e)}}function ev(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)&&(t.uniform3i(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z);else{if(zt(n,e))return;t.uniform3iv(this.addr,e),Ht(n,e)}}function tv(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)&&(t.uniform4i(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w);else{if(zt(n,e))return;t.uniform4iv(this.addr,e),Ht(n,e)}}function nv(t,e){const n=this.cache;n[0]!==e&&(t.uniform1ui(this.addr,e),n[0]=e)}function iv(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y)&&(t.uniform2ui(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y);else{if(zt(n,e))return;t.uniform2uiv(this.addr,e),Ht(n,e)}}function rv(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)&&(t.uniform3ui(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z);else{if(zt(n,e))return;t.uniform3uiv(this.addr,e),Ht(n,e)}}function sv(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)&&(t.uniform4ui(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w);else{if(zt(n,e))return;t.uniform4uiv(this.addr,e),Ht(n,e)}}function ov(t,e,n){const i=this.cache,r=n.allocateTextureUnit();i[0]!==r&&(t.uniform1i(this.addr,r),i[0]=r);let s;this.type===t.SAMPLER_2D_SHADOW?(ld.compareFunction=ap,s=ld):s=yp,n.setTexture2D(e||s,r)}function av(t,e,n){const i=this.cache,r=n.allocateTextureUnit();i[0]!==r&&(t.uniform1i(this.addr,r),i[0]=r),n.setTexture3D(e||Sp,r)}function cv(t,e,n){const i=this.cache,r=n.allocateTextureUnit();i[0]!==r&&(t.uniform1i(this.addr,r),i[0]=r),n.setTextureCube(e||wp,r)}function lv(t,e,n){const i=this.cache,r=n.allocateTextureUnit();i[0]!==r&&(t.uniform1i(this.addr,r),i[0]=r),n.setTexture2DArray(e||Mp,r)}function fv(t){switch(t){case 5126:return X2;case 35664:return $2;case 35665:return q2;case 35666:return Y2;case 35674:return j2;case 35675:return K2;case 35676:return Z2;case 5124:case 35670:return J2;case 35667:case 35671:return Q2;case 35668:case 35672:return ev;case 35669:case 35673:return tv;case 5125:return nv;case 36294:return iv;case 36295:return rv;case 36296:return sv;case 35678:case 36198:case 36298:case 36306:case 35682:return ov;case 35679:case 36299:case 36307:return av;case 35680:case 36300:case 36308:case 36293:return cv;case 36289:case 36303:case 36311:case 36292:return lv}}function uv(t,e){t.uniform1fv(this.addr,e)}function dv(t,e){const n=As(e,this.size,2);t.uniform2fv(this.addr,n)}function hv(t,e){const n=As(e,this.size,3);t.uniform3fv(this.addr,n)}function pv(t,e){const n=As(e,this.size,4);t.uniform4fv(this.addr,n)}function mv(t,e){const n=As(e,this.size,4);t.uniformMatrix2fv(this.addr,!1,n)}function _v(t,e){const n=As(e,this.size,9);t.uniformMatrix3fv(this.addr,!1,n)}function gv(t,e){const n=As(e,this.size,16);t.uniformMatrix4fv(this.addr,!1,n)}function vv(t,e){t.uniform1iv(this.addr,e)}function xv(t,e){t.uniform2iv(this.addr,e)}function bv(t,e){t.uniform3iv(this.addr,e)}function yv(t,e){t.uniform4iv(this.addr,e)}function Mv(t,e){t.uniform1uiv(this.addr,e)}function Sv(t,e){t.uniform2uiv(this.addr,e)}function wv(t,e){t.uniform3uiv(this.addr,e)}function Ev(t,e){t.uniform4uiv(this.addr,e)}function Tv(t,e,n){const i=this.cache,r=e.length,s=Qa(n,r);zt(i,s)||(t.uniform1iv(this.addr,s),Ht(i,s));for(let o=0;o!==r;++o)n.setTexture2D(e[o]||yp,s[o])}function Av(t,e,n){const i=this.cache,r=e.length,s=Qa(n,r);zt(i,s)||(t.uniform1iv(this.addr,s),Ht(i,s));for(let o=0;o!==r;++o)n.setTexture3D(e[o]||Sp,s[o])}function Rv(t,e,n){const i=this.cache,r=e.length,s=Qa(n,r);zt(i,s)||(t.uniform1iv(this.addr,s),Ht(i,s));for(let o=0;o!==r;++o)n.setTextureCube(e[o]||wp,s[o])}function Cv(t,e,n){const i=this.cache,r=e.length,s=Qa(n,r);zt(i,s)||(t.uniform1iv(this.addr,s),Ht(i,s));for(let o=0;o!==r;++o)n.setTexture2DArray(e[o]||Mp,s[o])}function Pv(t){switch(t){case 5126:return uv;case 35664:return dv;case 35665:return hv;case 35666:return pv;case 35674:return mv;case 35675:return _v;case 35676:return gv;case 5124:case 35670:return vv;case 35667:case 35671:return xv;case 35668:case 35672:return bv;case 35669:case 35673:return yv;case 5125:return Mv;case 36294:return Sv;case 36295:return wv;case 36296:return Ev;case 35678:case 36198:case 36298:case 36306:case 35682:return Tv;case 35679:case 36299:case 36307:return Av;case 35680:case 36300:case 36308:case 36293:return Rv;case 36289:case 36303:case 36311:case 36292:return Cv}}class Iv{constructor(e,n,i){this.id=e,this.addr=i,this.cache=[],this.type=n.type,this.setValue=fv(n.type)}}class Lv{constructor(e,n,i){this.id=e,this.addr=i,this.cache=[],this.type=n.type,this.size=n.size,this.setValue=Pv(n.type)}}class Dv{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,n,i){const r=this.seq;for(let s=0,o=r.length;s!==o;++s){const a=r[s];a.setValue(e,n[a.id],i)}}}const Fc=/(\w+)(\])?(\[|\.)?/g;function md(t,e){t.seq.push(e),t.map[e.id]=e}function Uv(t,e,n){const i=t.name,r=i.length;for(Fc.lastIndex=0;;){const s=Fc.exec(i),o=Fc.lastIndex;let a=s[1];const c=s[2]==="]",l=s[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===r){md(n,l===void 0?new Iv(a,t,e):new Lv(a,t,e));break}else{let u=n.map[a];u===void 0&&(u=new Dv(a),md(n,u)),n=u}}}class va{constructor(e,n){this.seq=[],this.map={};const i=e.getProgramParameter(n,e.ACTIVE_UNIFORMS);for(let r=0;r<i;++r){const s=e.getActiveUniform(n,r),o=e.getUniformLocation(n,s.name);Uv(s,o,this)}}setValue(e,n,i,r){const s=this.map[n];s!==void 0&&s.setValue(e,i,r)}setOptional(e,n,i){const r=n[i];r!==void 0&&this.setValue(e,i,r)}static upload(e,n,i,r){for(let s=0,o=n.length;s!==o;++s){const a=n[s],c=i[a.id];c.needsUpdate!==!1&&a.setValue(e,c.value,r)}}static seqWithValue(e,n){const i=[];for(let r=0,s=e.length;r!==s;++r){const o=e[r];o.id in n&&i.push(o)}return i}}function _d(t,e,n){const i=t.createShader(e);return t.shaderSource(i,n),t.compileShader(i),i}const Nv=37297;let kv=0;function Ov(t,e){const n=t.split(`
`),i=[],r=Math.max(e-6,0),s=Math.min(e+6,n.length);for(let o=r;o<s;o++){const a=o+1;i.push(`${a===e?">":" "} ${a}: ${n[o]}`)}return i.join(`
`)}const gd=new Ke;function Fv(t){it._getMatrix(gd,it.workingColorSpace,t);const e=`mat3( ${gd.elements.map(n=>n.toFixed(4))} )`;switch(it.getTransfer(t)){case Za:return[e,"LinearTransferOETF"];case ut:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",t),[e,"LinearTransferOETF"]}}function vd(t,e,n){const i=t.getShaderParameter(e,t.COMPILE_STATUS),r=t.getShaderInfoLog(e).trim();if(i&&r==="")return"";const s=/ERROR: 0:(\d+)/.exec(r);if(s){const o=parseInt(s[1]);return n.toUpperCase()+`

`+r+`

`+Ov(t.getShaderSource(e),o)}else return r}function Bv(t,e){const n=Fv(e);return[`vec4 ${t}( vec4 value ) {`,`	return ${n[1]}( vec4( value.rgb * ${n[0]}, value.a ) );`,"}"].join(`
`)}function zv(t,e){let n;switch(e){case B0:n="Linear";break;case z0:n="Reinhard";break;case H0:n="Cineon";break;case V0:n="ACESFilmic";break;case W0:n="AgX";break;case X0:n="Neutral";break;case G0:n="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),n="Linear"}return"vec3 "+t+"( vec3 color ) { return "+n+"ToneMapping( color ); }"}const Jo=new te;function Hv(){it.getLuminanceCoefficients(Jo);const t=Jo.x.toFixed(4),e=Jo.y.toFixed(4),n=Jo.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${t}, ${e}, ${n} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Vv(t){return[t.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",t.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(qs).join(`
`)}function Gv(t){const e=[];for(const n in t){const i=t[n];i!==!1&&e.push("#define "+n+" "+i)}return e.join(`
`)}function Wv(t,e){const n={},i=t.getProgramParameter(e,t.ACTIVE_ATTRIBUTES);for(let r=0;r<i;r++){const s=t.getActiveAttrib(e,r),o=s.name;let a=1;s.type===t.FLOAT_MAT2&&(a=2),s.type===t.FLOAT_MAT3&&(a=3),s.type===t.FLOAT_MAT4&&(a=4),n[o]={type:s.type,location:t.getAttribLocation(e,o),locationSize:a}}return n}function qs(t){return t!==""}function xd(t,e){const n=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return t.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function bd(t,e){return t.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const Xv=/^[ \t]*#include +<([\w\d./]+)>/gm;function Jl(t){return t.replace(Xv,qv)}const $v=new Map;function qv(t,e){let n=Je[e];if(n===void 0){const i=$v.get(e);if(i!==void 0)n=Je[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("Can not resolve #include <"+e+">")}return Jl(n)}const Yv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function yd(t){return t.replace(Yv,jv)}function jv(t,e,n,i){let r="";for(let s=parseInt(e);s<parseInt(n);s++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function Md(t){let e=`precision ${t.precision} float;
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
#define LOW_PRECISION`),e}function Kv(t){let e="SHADOWMAP_TYPE_BASIC";return t.shadowMapType===jh?e="SHADOWMAP_TYPE_PCF":t.shadowMapType===v0?e="SHADOWMAP_TYPE_PCF_SOFT":t.shadowMapType===ui&&(e="SHADOWMAP_TYPE_VSM"),e}function Zv(t){let e="ENVMAP_TYPE_CUBE";if(t.envMap)switch(t.envMapMode){case ms:case _s:e="ENVMAP_TYPE_CUBE";break;case Ka:e="ENVMAP_TYPE_CUBE_UV";break}return e}function Jv(t){let e="ENVMAP_MODE_REFLECTION";if(t.envMap)switch(t.envMapMode){case _s:e="ENVMAP_MODE_REFRACTION";break}return e}function Qv(t){let e="ENVMAP_BLENDING_NONE";if(t.envMap)switch(t.combine){case Kh:e="ENVMAP_BLENDING_MULTIPLY";break;case O0:e="ENVMAP_BLENDING_MIX";break;case F0:e="ENVMAP_BLENDING_ADD";break}return e}function ex(t){const e=t.envMapCubeUVHeight;if(e===null)return null;const n=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,n),7*16)),texelHeight:i,maxMip:n}}function tx(t,e,n,i){const r=t.getContext(),s=n.defines;let o=n.vertexShader,a=n.fragmentShader;const c=Kv(n),l=Zv(n),f=Jv(n),u=Qv(n),m=ex(n),p=Vv(n),_=Gv(s),b=r.createProgram();let d,h,A=n.glslVersion?"#version "+n.glslVersion+`
`:"";n.isRawShaderMaterial?(d=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,_].filter(qs).join(`
`),d.length>0&&(d+=`
`),h=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,_].filter(qs).join(`
`),h.length>0&&(h+=`
`)):(d=[Md(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,_,n.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",n.batching?"#define USE_BATCHING":"",n.batchingColor?"#define USE_BATCHING_COLOR":"",n.instancing?"#define USE_INSTANCING":"",n.instancingColor?"#define USE_INSTANCING_COLOR":"",n.instancingMorph?"#define USE_INSTANCING_MORPH":"",n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.map?"#define USE_MAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+f:"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.displacementMap?"#define USE_DISPLACEMENTMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.mapUv?"#define MAP_UV "+n.mapUv:"",n.alphaMapUv?"#define ALPHAMAP_UV "+n.alphaMapUv:"",n.lightMapUv?"#define LIGHTMAP_UV "+n.lightMapUv:"",n.aoMapUv?"#define AOMAP_UV "+n.aoMapUv:"",n.emissiveMapUv?"#define EMISSIVEMAP_UV "+n.emissiveMapUv:"",n.bumpMapUv?"#define BUMPMAP_UV "+n.bumpMapUv:"",n.normalMapUv?"#define NORMALMAP_UV "+n.normalMapUv:"",n.displacementMapUv?"#define DISPLACEMENTMAP_UV "+n.displacementMapUv:"",n.metalnessMapUv?"#define METALNESSMAP_UV "+n.metalnessMapUv:"",n.roughnessMapUv?"#define ROUGHNESSMAP_UV "+n.roughnessMapUv:"",n.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+n.anisotropyMapUv:"",n.clearcoatMapUv?"#define CLEARCOATMAP_UV "+n.clearcoatMapUv:"",n.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+n.clearcoatNormalMapUv:"",n.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+n.clearcoatRoughnessMapUv:"",n.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+n.iridescenceMapUv:"",n.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+n.iridescenceThicknessMapUv:"",n.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+n.sheenColorMapUv:"",n.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+n.sheenRoughnessMapUv:"",n.specularMapUv?"#define SPECULARMAP_UV "+n.specularMapUv:"",n.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+n.specularColorMapUv:"",n.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+n.specularIntensityMapUv:"",n.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+n.transmissionMapUv:"",n.thicknessMapUv?"#define THICKNESSMAP_UV "+n.thicknessMapUv:"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexColors?"#define USE_COLOR":"",n.vertexAlphas?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.flatShading?"#define FLAT_SHADED":"",n.skinning?"#define USE_SKINNING":"",n.morphTargets?"#define USE_MORPHTARGETS":"",n.morphNormals&&n.flatShading===!1?"#define USE_MORPHNORMALS":"",n.morphColors?"#define USE_MORPHCOLORS":"",n.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+n.morphTextureStride:"",n.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+n.morphTargetsCount:"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+c:"",n.sizeAttenuation?"#define USE_SIZEATTENUATION":"",n.numLightProbes>0?"#define USE_LIGHT_PROBES":"",n.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",n.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(qs).join(`
`),h=[Md(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,_,n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",n.map?"#define USE_MAP":"",n.matcap?"#define USE_MATCAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+l:"",n.envMap?"#define "+f:"",n.envMap?"#define "+u:"",m?"#define CUBEUV_TEXEL_WIDTH "+m.texelWidth:"",m?"#define CUBEUV_TEXEL_HEIGHT "+m.texelHeight:"",m?"#define CUBEUV_MAX_MIP "+m.maxMip+".0":"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoat?"#define USE_CLEARCOAT":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.dispersion?"#define USE_DISPERSION":"",n.iridescence?"#define USE_IRIDESCENCE":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaTest?"#define USE_ALPHATEST":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.sheen?"#define USE_SHEEN":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexColors||n.instancingColor||n.batchingColor?"#define USE_COLOR":"",n.vertexAlphas?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.gradientMap?"#define USE_GRADIENTMAP":"",n.flatShading?"#define FLAT_SHADED":"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+c:"",n.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",n.numLightProbes>0?"#define USE_LIGHT_PROBES":"",n.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",n.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",n.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",n.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",n.toneMapping!==qi?"#define TONE_MAPPING":"",n.toneMapping!==qi?Je.tonemapping_pars_fragment:"",n.toneMapping!==qi?zv("toneMapping",n.toneMapping):"",n.dithering?"#define DITHERING":"",n.opaque?"#define OPAQUE":"",Je.colorspace_pars_fragment,Bv("linearToOutputTexel",n.outputColorSpace),Hv(),n.useDepthPacking?"#define DEPTH_PACKING "+n.depthPacking:"",`
`].filter(qs).join(`
`)),o=Jl(o),o=xd(o,n),o=bd(o,n),a=Jl(a),a=xd(a,n),a=bd(a,n),o=yd(o),a=yd(a),n.isRawShaderMaterial!==!0&&(A=`#version 300 es
`,d=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+d,h=["#define varying in",n.glslVersion===Du?"":"layout(location = 0) out highp vec4 pc_fragColor;",n.glslVersion===Du?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+h);const R=A+d+o,T=A+h+a,y=_d(r,r.VERTEX_SHADER,R),M=_d(r,r.FRAGMENT_SHADER,T);r.attachShader(b,y),r.attachShader(b,M),n.index0AttributeName!==void 0?r.bindAttribLocation(b,0,n.index0AttributeName):n.morphTargets===!0&&r.bindAttribLocation(b,0,"position"),r.linkProgram(b);function x(w){if(t.debug.checkShaderErrors){const C=r.getProgramInfoLog(b).trim(),L=r.getShaderInfoLog(y).trim(),k=r.getShaderInfoLog(M).trim();let I=!0,D=!0;if(r.getProgramParameter(b,r.LINK_STATUS)===!1)if(I=!1,typeof t.debug.onShaderError=="function")t.debug.onShaderError(r,b,y,M);else{const j=vd(r,y,"vertex"),Y=vd(r,M,"fragment");console.error("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(b,r.VALIDATE_STATUS)+`

Material Name: `+w.name+`
Material Type: `+w.type+`

Program Info Log: `+C+`
`+j+`
`+Y)}else C!==""?console.warn("THREE.WebGLProgram: Program Info Log:",C):(L===""||k==="")&&(D=!1);D&&(w.diagnostics={runnable:I,programLog:C,vertexShader:{log:L,prefix:d},fragmentShader:{log:k,prefix:h}})}r.deleteShader(y),r.deleteShader(M),S=new va(r,b),g=Wv(r,b)}let S;this.getUniforms=function(){return S===void 0&&x(this),S};let g;this.getAttributes=function(){return g===void 0&&x(this),g};let v=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return v===!1&&(v=r.getProgramParameter(b,Nv)),v},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(b),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=kv++,this.cacheKey=e,this.usedTimes=1,this.program=b,this.vertexShader=y,this.fragmentShader=M,this}let nx=0;class ix{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const n=e.vertexShader,i=e.fragmentShader,r=this._getShaderStage(n),s=this._getShaderStage(i),o=this._getShaderCacheForMaterial(e);return o.has(r)===!1&&(o.add(r),r.usedTimes++),o.has(s)===!1&&(o.add(s),s.usedTimes++),this}remove(e){const n=this.materialCache.get(e);for(const i of n)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const n=this.materialCache;let i=n.get(e);return i===void 0&&(i=new Set,n.set(e,i)),i}_getShaderStage(e){const n=this.shaderCache;let i=n.get(e);return i===void 0&&(i=new rx(e),n.set(e,i)),i}}class rx{constructor(e){this.id=nx++,this.code=e,this.usedTimes=0}}function sx(t,e,n,i,r,s,o){const a=new up,c=new ix,l=new Set,f=[],u=r.logarithmicDepthBuffer,m=r.vertexTextures;let p=r.precision;const _={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function b(g){return l.add(g),g===0?"uv":`uv${g}`}function d(g,v,w,C,L){const k=C.fog,I=L.geometry,D=g.isMeshStandardMaterial?C.environment:null,j=(g.isMeshStandardMaterial?n:e).get(g.envMap||D),Y=j&&j.mapping===Ka?j.image.height:null,Z=_[g.type];g.precision!==null&&(p=r.getMaxPrecision(g.precision),p!==g.precision&&console.warn("THREE.WebGLProgram.getParameters:",g.precision,"not supported, using",p,"instead."));const ne=I.morphAttributes.position||I.morphAttributes.normal||I.morphAttributes.color,F=ne!==void 0?ne.length:0;let K=0;I.morphAttributes.position!==void 0&&(K=1),I.morphAttributes.normal!==void 0&&(K=2),I.morphAttributes.color!==void 0&&(K=3);let X,N,B,H;if(Z){const ft=Zn[Z];X=ft.vertexShader,N=ft.fragmentShader}else X=g.vertexShader,N=g.fragmentShader,c.update(g),B=c.getVertexShaderID(g),H=c.getFragmentShaderID(g);const $=t.getRenderTarget(),J=t.state.buffers.depth.getReversed(),re=L.isInstancedMesh===!0,ce=L.isBatchedMesh===!0,me=!!g.map,be=!!g.matcap,Ae=!!j,O=!!g.aoMap,We=!!g.lightMap,Me=!!g.bumpMap,Ne=!!g.normalMap,de=!!g.displacementMap,Pe=!!g.emissiveMap,xe=!!g.metalnessMap,U=!!g.roughnessMap,E=g.anisotropy>0,W=g.clearcoat>0,oe=g.dispersion>0,ae=g.iridescence>0,ie=g.sheen>0,Ce=g.transmission>0,we=E&&!!g.anisotropyMap,Ie=W&&!!g.clearcoatMap,tt=W&&!!g.clearcoatNormalMap,_e=W&&!!g.clearcoatRoughnessMap,Le=ae&&!!g.iridescenceMap,Ge=ae&&!!g.iridescenceThicknessMap,$e=ie&&!!g.sheenColorMap,De=ie&&!!g.sheenRoughnessMap,et=!!g.specularMap,Ze=!!g.specularColorMap,_t=!!g.specularIntensityMap,z=Ce&&!!g.transmissionMap,Se=Ce&&!!g.thicknessMap,se=!!g.gradientMap,ue=!!g.alphaMap,Re=g.alphaTest>0,Ee=!!g.alphaHash,Ye=!!g.extensions;let At=qi;g.toneMapped&&($===null||$.isXRRenderTarget===!0)&&(At=t.toneMapping);const $t={shaderID:Z,shaderType:g.type,shaderName:g.name,vertexShader:X,fragmentShader:N,defines:g.defines,customVertexShaderID:B,customFragmentShaderID:H,isRawShaderMaterial:g.isRawShaderMaterial===!0,glslVersion:g.glslVersion,precision:p,batching:ce,batchingColor:ce&&L._colorsTexture!==null,instancing:re,instancingColor:re&&L.instanceColor!==null,instancingMorph:re&&L.morphTexture!==null,supportsVertexTextures:m,outputColorSpace:$===null?t.outputColorSpace:$.isXRRenderTarget===!0?$.texture.colorSpace:Ss,alphaToCoverage:!!g.alphaToCoverage,map:me,matcap:be,envMap:Ae,envMapMode:Ae&&j.mapping,envMapCubeUVHeight:Y,aoMap:O,lightMap:We,bumpMap:Me,normalMap:Ne,displacementMap:m&&de,emissiveMap:Pe,normalMapObjectSpace:Ne&&g.normalMapType===K0,normalMapTangentSpace:Ne&&g.normalMapType===j0,metalnessMap:xe,roughnessMap:U,anisotropy:E,anisotropyMap:we,clearcoat:W,clearcoatMap:Ie,clearcoatNormalMap:tt,clearcoatRoughnessMap:_e,dispersion:oe,iridescence:ae,iridescenceMap:Le,iridescenceThicknessMap:Ge,sheen:ie,sheenColorMap:$e,sheenRoughnessMap:De,specularMap:et,specularColorMap:Ze,specularIntensityMap:_t,transmission:Ce,transmissionMap:z,thicknessMap:Se,gradientMap:se,opaque:g.transparent===!1&&g.blending===rs&&g.alphaToCoverage===!1,alphaMap:ue,alphaTest:Re,alphaHash:Ee,combine:g.combine,mapUv:me&&b(g.map.channel),aoMapUv:O&&b(g.aoMap.channel),lightMapUv:We&&b(g.lightMap.channel),bumpMapUv:Me&&b(g.bumpMap.channel),normalMapUv:Ne&&b(g.normalMap.channel),displacementMapUv:de&&b(g.displacementMap.channel),emissiveMapUv:Pe&&b(g.emissiveMap.channel),metalnessMapUv:xe&&b(g.metalnessMap.channel),roughnessMapUv:U&&b(g.roughnessMap.channel),anisotropyMapUv:we&&b(g.anisotropyMap.channel),clearcoatMapUv:Ie&&b(g.clearcoatMap.channel),clearcoatNormalMapUv:tt&&b(g.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:_e&&b(g.clearcoatRoughnessMap.channel),iridescenceMapUv:Le&&b(g.iridescenceMap.channel),iridescenceThicknessMapUv:Ge&&b(g.iridescenceThicknessMap.channel),sheenColorMapUv:$e&&b(g.sheenColorMap.channel),sheenRoughnessMapUv:De&&b(g.sheenRoughnessMap.channel),specularMapUv:et&&b(g.specularMap.channel),specularColorMapUv:Ze&&b(g.specularColorMap.channel),specularIntensityMapUv:_t&&b(g.specularIntensityMap.channel),transmissionMapUv:z&&b(g.transmissionMap.channel),thicknessMapUv:Se&&b(g.thicknessMap.channel),alphaMapUv:ue&&b(g.alphaMap.channel),vertexTangents:!!I.attributes.tangent&&(Ne||E),vertexColors:g.vertexColors,vertexAlphas:g.vertexColors===!0&&!!I.attributes.color&&I.attributes.color.itemSize===4,pointsUvs:L.isPoints===!0&&!!I.attributes.uv&&(me||ue),fog:!!k,useFog:g.fog===!0,fogExp2:!!k&&k.isFogExp2,flatShading:g.flatShading===!0,sizeAttenuation:g.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:J,skinning:L.isSkinnedMesh===!0,morphTargets:I.morphAttributes.position!==void 0,morphNormals:I.morphAttributes.normal!==void 0,morphColors:I.morphAttributes.color!==void 0,morphTargetsCount:F,morphTextureStride:K,numDirLights:v.directional.length,numPointLights:v.point.length,numSpotLights:v.spot.length,numSpotLightMaps:v.spotLightMap.length,numRectAreaLights:v.rectArea.length,numHemiLights:v.hemi.length,numDirLightShadows:v.directionalShadowMap.length,numPointLightShadows:v.pointShadowMap.length,numSpotLightShadows:v.spotShadowMap.length,numSpotLightShadowsWithMaps:v.numSpotLightShadowsWithMaps,numLightProbes:v.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:g.dithering,shadowMapEnabled:t.shadowMap.enabled&&w.length>0,shadowMapType:t.shadowMap.type,toneMapping:At,decodeVideoTexture:me&&g.map.isVideoTexture===!0&&it.getTransfer(g.map.colorSpace)===ut,decodeVideoTextureEmissive:Pe&&g.emissiveMap.isVideoTexture===!0&&it.getTransfer(g.emissiveMap.colorSpace)===ut,premultipliedAlpha:g.premultipliedAlpha,doubleSided:g.side===Vn,flipSided:g.side===fn,useDepthPacking:g.depthPacking>=0,depthPacking:g.depthPacking||0,index0AttributeName:g.index0AttributeName,extensionClipCullDistance:Ye&&g.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ye&&g.extensions.multiDraw===!0||ce)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:g.customProgramCacheKey()};return $t.vertexUv1s=l.has(1),$t.vertexUv2s=l.has(2),$t.vertexUv3s=l.has(3),l.clear(),$t}function h(g){const v=[];if(g.shaderID?v.push(g.shaderID):(v.push(g.customVertexShaderID),v.push(g.customFragmentShaderID)),g.defines!==void 0)for(const w in g.defines)v.push(w),v.push(g.defines[w]);return g.isRawShaderMaterial===!1&&(A(v,g),R(v,g),v.push(t.outputColorSpace)),v.push(g.customProgramCacheKey),v.join()}function A(g,v){g.push(v.precision),g.push(v.outputColorSpace),g.push(v.envMapMode),g.push(v.envMapCubeUVHeight),g.push(v.mapUv),g.push(v.alphaMapUv),g.push(v.lightMapUv),g.push(v.aoMapUv),g.push(v.bumpMapUv),g.push(v.normalMapUv),g.push(v.displacementMapUv),g.push(v.emissiveMapUv),g.push(v.metalnessMapUv),g.push(v.roughnessMapUv),g.push(v.anisotropyMapUv),g.push(v.clearcoatMapUv),g.push(v.clearcoatNormalMapUv),g.push(v.clearcoatRoughnessMapUv),g.push(v.iridescenceMapUv),g.push(v.iridescenceThicknessMapUv),g.push(v.sheenColorMapUv),g.push(v.sheenRoughnessMapUv),g.push(v.specularMapUv),g.push(v.specularColorMapUv),g.push(v.specularIntensityMapUv),g.push(v.transmissionMapUv),g.push(v.thicknessMapUv),g.push(v.combine),g.push(v.fogExp2),g.push(v.sizeAttenuation),g.push(v.morphTargetsCount),g.push(v.morphAttributeCount),g.push(v.numDirLights),g.push(v.numPointLights),g.push(v.numSpotLights),g.push(v.numSpotLightMaps),g.push(v.numHemiLights),g.push(v.numRectAreaLights),g.push(v.numDirLightShadows),g.push(v.numPointLightShadows),g.push(v.numSpotLightShadows),g.push(v.numSpotLightShadowsWithMaps),g.push(v.numLightProbes),g.push(v.shadowMapType),g.push(v.toneMapping),g.push(v.numClippingPlanes),g.push(v.numClipIntersection),g.push(v.depthPacking)}function R(g,v){a.disableAll(),v.supportsVertexTextures&&a.enable(0),v.instancing&&a.enable(1),v.instancingColor&&a.enable(2),v.instancingMorph&&a.enable(3),v.matcap&&a.enable(4),v.envMap&&a.enable(5),v.normalMapObjectSpace&&a.enable(6),v.normalMapTangentSpace&&a.enable(7),v.clearcoat&&a.enable(8),v.iridescence&&a.enable(9),v.alphaTest&&a.enable(10),v.vertexColors&&a.enable(11),v.vertexAlphas&&a.enable(12),v.vertexUv1s&&a.enable(13),v.vertexUv2s&&a.enable(14),v.vertexUv3s&&a.enable(15),v.vertexTangents&&a.enable(16),v.anisotropy&&a.enable(17),v.alphaHash&&a.enable(18),v.batching&&a.enable(19),v.dispersion&&a.enable(20),v.batchingColor&&a.enable(21),g.push(a.mask),a.disableAll(),v.fog&&a.enable(0),v.useFog&&a.enable(1),v.flatShading&&a.enable(2),v.logarithmicDepthBuffer&&a.enable(3),v.reverseDepthBuffer&&a.enable(4),v.skinning&&a.enable(5),v.morphTargets&&a.enable(6),v.morphNormals&&a.enable(7),v.morphColors&&a.enable(8),v.premultipliedAlpha&&a.enable(9),v.shadowMapEnabled&&a.enable(10),v.doubleSided&&a.enable(11),v.flipSided&&a.enable(12),v.useDepthPacking&&a.enable(13),v.dithering&&a.enable(14),v.transmission&&a.enable(15),v.sheen&&a.enable(16),v.opaque&&a.enable(17),v.pointsUvs&&a.enable(18),v.decodeVideoTexture&&a.enable(19),v.decodeVideoTextureEmissive&&a.enable(20),v.alphaToCoverage&&a.enable(21),g.push(a.mask)}function T(g){const v=_[g.type];let w;if(v){const C=Zn[v];w=H_.clone(C.uniforms)}else w=g.uniforms;return w}function y(g,v){let w;for(let C=0,L=f.length;C<L;C++){const k=f[C];if(k.cacheKey===v){w=k,++w.usedTimes;break}}return w===void 0&&(w=new tx(t,v,g,s),f.push(w)),w}function M(g){if(--g.usedTimes===0){const v=f.indexOf(g);f[v]=f[f.length-1],f.pop(),g.destroy()}}function x(g){c.remove(g)}function S(){c.dispose()}return{getParameters:d,getProgramCacheKey:h,getUniforms:T,acquireProgram:y,releaseProgram:M,releaseShaderCache:x,programs:f,dispose:S}}function ox(){let t=new WeakMap;function e(o){return t.has(o)}function n(o){let a=t.get(o);return a===void 0&&(a={},t.set(o,a)),a}function i(o){t.delete(o)}function r(o,a,c){t.get(o)[a]=c}function s(){t=new WeakMap}return{has:e,get:n,remove:i,update:r,dispose:s}}function ax(t,e){return t.groupOrder!==e.groupOrder?t.groupOrder-e.groupOrder:t.renderOrder!==e.renderOrder?t.renderOrder-e.renderOrder:t.material.id!==e.material.id?t.material.id-e.material.id:t.z!==e.z?t.z-e.z:t.id-e.id}function Sd(t,e){return t.groupOrder!==e.groupOrder?t.groupOrder-e.groupOrder:t.renderOrder!==e.renderOrder?t.renderOrder-e.renderOrder:t.z!==e.z?e.z-t.z:t.id-e.id}function wd(){const t=[];let e=0;const n=[],i=[],r=[];function s(){e=0,n.length=0,i.length=0,r.length=0}function o(u,m,p,_,b,d){let h=t[e];return h===void 0?(h={id:u.id,object:u,geometry:m,material:p,groupOrder:_,renderOrder:u.renderOrder,z:b,group:d},t[e]=h):(h.id=u.id,h.object=u,h.geometry=m,h.material=p,h.groupOrder=_,h.renderOrder=u.renderOrder,h.z=b,h.group=d),e++,h}function a(u,m,p,_,b,d){const h=o(u,m,p,_,b,d);p.transmission>0?i.push(h):p.transparent===!0?r.push(h):n.push(h)}function c(u,m,p,_,b,d){const h=o(u,m,p,_,b,d);p.transmission>0?i.unshift(h):p.transparent===!0?r.unshift(h):n.unshift(h)}function l(u,m){n.length>1&&n.sort(u||ax),i.length>1&&i.sort(m||Sd),r.length>1&&r.sort(m||Sd)}function f(){for(let u=e,m=t.length;u<m;u++){const p=t[u];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:n,transmissive:i,transparent:r,init:s,push:a,unshift:c,finish:f,sort:l}}function cx(){let t=new WeakMap;function e(i,r){const s=t.get(i);let o;return s===void 0?(o=new wd,t.set(i,[o])):r>=s.length?(o=new wd,s.push(o)):o=s[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}function lx(){const t={};return{get:function(e){if(t[e.id]!==void 0)return t[e.id];let n;switch(e.type){case"DirectionalLight":n={direction:new te,color:new at};break;case"SpotLight":n={position:new te,direction:new te,color:new at,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":n={position:new te,color:new at,distance:0,decay:0};break;case"HemisphereLight":n={direction:new te,skyColor:new at,groundColor:new at};break;case"RectAreaLight":n={color:new at,position:new te,halfWidth:new te,halfHeight:new te};break}return t[e.id]=n,n}}}function fx(){const t={};return{get:function(e){if(t[e.id]!==void 0)return t[e.id];let n;switch(e.type){case"DirectionalLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new pt};break;case"SpotLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new pt};break;case"PointLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new pt,shadowCameraNear:1,shadowCameraFar:1e3};break}return t[e.id]=n,n}}}let ux=0;function dx(t,e){return(e.castShadow?2:0)-(t.castShadow?2:0)+(e.map?1:0)-(t.map?1:0)}function hx(t){const e=new lx,n=fx(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)i.probe.push(new te);const r=new te,s=new xt,o=new xt;function a(l){let f=0,u=0,m=0;for(let g=0;g<9;g++)i.probe[g].set(0,0,0);let p=0,_=0,b=0,d=0,h=0,A=0,R=0,T=0,y=0,M=0,x=0;l.sort(dx);for(let g=0,v=l.length;g<v;g++){const w=l[g],C=w.color,L=w.intensity,k=w.distance,I=w.shadow&&w.shadow.map?w.shadow.map.texture:null;if(w.isAmbientLight)f+=C.r*L,u+=C.g*L,m+=C.b*L;else if(w.isLightProbe){for(let D=0;D<9;D++)i.probe[D].addScaledVector(w.sh.coefficients[D],L);x++}else if(w.isDirectionalLight){const D=e.get(w);if(D.color.copy(w.color).multiplyScalar(w.intensity),w.castShadow){const j=w.shadow,Y=n.get(w);Y.shadowIntensity=j.intensity,Y.shadowBias=j.bias,Y.shadowNormalBias=j.normalBias,Y.shadowRadius=j.radius,Y.shadowMapSize=j.mapSize,i.directionalShadow[p]=Y,i.directionalShadowMap[p]=I,i.directionalShadowMatrix[p]=w.shadow.matrix,A++}i.directional[p]=D,p++}else if(w.isSpotLight){const D=e.get(w);D.position.setFromMatrixPosition(w.matrixWorld),D.color.copy(C).multiplyScalar(L),D.distance=k,D.coneCos=Math.cos(w.angle),D.penumbraCos=Math.cos(w.angle*(1-w.penumbra)),D.decay=w.decay,i.spot[b]=D;const j=w.shadow;if(w.map&&(i.spotLightMap[y]=w.map,y++,j.updateMatrices(w),w.castShadow&&M++),i.spotLightMatrix[b]=j.matrix,w.castShadow){const Y=n.get(w);Y.shadowIntensity=j.intensity,Y.shadowBias=j.bias,Y.shadowNormalBias=j.normalBias,Y.shadowRadius=j.radius,Y.shadowMapSize=j.mapSize,i.spotShadow[b]=Y,i.spotShadowMap[b]=I,T++}b++}else if(w.isRectAreaLight){const D=e.get(w);D.color.copy(C).multiplyScalar(L),D.halfWidth.set(w.width*.5,0,0),D.halfHeight.set(0,w.height*.5,0),i.rectArea[d]=D,d++}else if(w.isPointLight){const D=e.get(w);if(D.color.copy(w.color).multiplyScalar(w.intensity),D.distance=w.distance,D.decay=w.decay,w.castShadow){const j=w.shadow,Y=n.get(w);Y.shadowIntensity=j.intensity,Y.shadowBias=j.bias,Y.shadowNormalBias=j.normalBias,Y.shadowRadius=j.radius,Y.shadowMapSize=j.mapSize,Y.shadowCameraNear=j.camera.near,Y.shadowCameraFar=j.camera.far,i.pointShadow[_]=Y,i.pointShadowMap[_]=I,i.pointShadowMatrix[_]=w.shadow.matrix,R++}i.point[_]=D,_++}else if(w.isHemisphereLight){const D=e.get(w);D.skyColor.copy(w.color).multiplyScalar(L),D.groundColor.copy(w.groundColor).multiplyScalar(L),i.hemi[h]=D,h++}}d>0&&(t.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=ye.LTC_FLOAT_1,i.rectAreaLTC2=ye.LTC_FLOAT_2):(i.rectAreaLTC1=ye.LTC_HALF_1,i.rectAreaLTC2=ye.LTC_HALF_2)),i.ambient[0]=f,i.ambient[1]=u,i.ambient[2]=m;const S=i.hash;(S.directionalLength!==p||S.pointLength!==_||S.spotLength!==b||S.rectAreaLength!==d||S.hemiLength!==h||S.numDirectionalShadows!==A||S.numPointShadows!==R||S.numSpotShadows!==T||S.numSpotMaps!==y||S.numLightProbes!==x)&&(i.directional.length=p,i.spot.length=b,i.rectArea.length=d,i.point.length=_,i.hemi.length=h,i.directionalShadow.length=A,i.directionalShadowMap.length=A,i.pointShadow.length=R,i.pointShadowMap.length=R,i.spotShadow.length=T,i.spotShadowMap.length=T,i.directionalShadowMatrix.length=A,i.pointShadowMatrix.length=R,i.spotLightMatrix.length=T+y-M,i.spotLightMap.length=y,i.numSpotLightShadowsWithMaps=M,i.numLightProbes=x,S.directionalLength=p,S.pointLength=_,S.spotLength=b,S.rectAreaLength=d,S.hemiLength=h,S.numDirectionalShadows=A,S.numPointShadows=R,S.numSpotShadows=T,S.numSpotMaps=y,S.numLightProbes=x,i.version=ux++)}function c(l,f){let u=0,m=0,p=0,_=0,b=0;const d=f.matrixWorldInverse;for(let h=0,A=l.length;h<A;h++){const R=l[h];if(R.isDirectionalLight){const T=i.directional[u];T.direction.setFromMatrixPosition(R.matrixWorld),r.setFromMatrixPosition(R.target.matrixWorld),T.direction.sub(r),T.direction.transformDirection(d),u++}else if(R.isSpotLight){const T=i.spot[p];T.position.setFromMatrixPosition(R.matrixWorld),T.position.applyMatrix4(d),T.direction.setFromMatrixPosition(R.matrixWorld),r.setFromMatrixPosition(R.target.matrixWorld),T.direction.sub(r),T.direction.transformDirection(d),p++}else if(R.isRectAreaLight){const T=i.rectArea[_];T.position.setFromMatrixPosition(R.matrixWorld),T.position.applyMatrix4(d),o.identity(),s.copy(R.matrixWorld),s.premultiply(d),o.extractRotation(s),T.halfWidth.set(R.width*.5,0,0),T.halfHeight.set(0,R.height*.5,0),T.halfWidth.applyMatrix4(o),T.halfHeight.applyMatrix4(o),_++}else if(R.isPointLight){const T=i.point[m];T.position.setFromMatrixPosition(R.matrixWorld),T.position.applyMatrix4(d),m++}else if(R.isHemisphereLight){const T=i.hemi[b];T.direction.setFromMatrixPosition(R.matrixWorld),T.direction.transformDirection(d),b++}}}return{setup:a,setupView:c,state:i}}function Ed(t){const e=new hx(t),n=[],i=[];function r(f){l.camera=f,n.length=0,i.length=0}function s(f){n.push(f)}function o(f){i.push(f)}function a(){e.setup(n)}function c(f){e.setupView(n,f)}const l={lightsArray:n,shadowsArray:i,camera:null,lights:e,transmissionRenderTarget:{}};return{init:r,state:l,setupLights:a,setupLightsView:c,pushLight:s,pushShadow:o}}function px(t){let e=new WeakMap;function n(r,s=0){const o=e.get(r);let a;return o===void 0?(a=new Ed(t),e.set(r,[a])):s>=o.length?(a=new Ed(t),o.push(a)):a=o[s],a}function i(){e=new WeakMap}return{get:n,dispose:i}}class mx extends Ja{static get type(){return"MeshDepthMaterial"}constructor(e){super(),this.isMeshDepthMaterial=!0,this.depthPacking=q0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class _x extends Ja{static get type(){return"MeshDistanceMaterial"}constructor(e){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}const gx=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,vx=`uniform sampler2D shadow_pass;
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
}`;function xx(t,e,n){let i=new vp;const r=new pt,s=new pt,o=new Rt,a=new mx({depthPacking:Y0}),c=new _x,l={},f=n.maxTextureSize,u={[Zi]:fn,[fn]:Zi,[Vn]:Vn},m=new Ji({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new pt},radius:{value:4}},vertexShader:gx,fragmentShader:vx}),p=m.clone();p.defines.HORIZONTAL_PASS=1;const _=new wi;_.setAttribute("position",new En(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const b=new ln(_,m),d=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=jh;let h=this.type;this.render=function(M,x,S){if(d.enabled===!1||d.autoUpdate===!1&&d.needsUpdate===!1||M.length===0)return;const g=t.getRenderTarget(),v=t.getActiveCubeFace(),w=t.getActiveMipmapLevel(),C=t.state;C.setBlending($i),C.buffers.color.setClear(1,1,1,1),C.buffers.depth.setTest(!0),C.setScissorTest(!1);const L=h!==ui&&this.type===ui,k=h===ui&&this.type!==ui;for(let I=0,D=M.length;I<D;I++){const j=M[I],Y=j.shadow;if(Y===void 0){console.warn("THREE.WebGLShadowMap:",j,"has no shadow.");continue}if(Y.autoUpdate===!1&&Y.needsUpdate===!1)continue;r.copy(Y.mapSize);const Z=Y.getFrameExtents();if(r.multiply(Z),s.copy(Y.mapSize),(r.x>f||r.y>f)&&(r.x>f&&(s.x=Math.floor(f/Z.x),r.x=s.x*Z.x,Y.mapSize.x=s.x),r.y>f&&(s.y=Math.floor(f/Z.y),r.y=s.y*Z.y,Y.mapSize.y=s.y)),Y.map===null||L===!0||k===!0){const F=this.type!==ui?{minFilter:Sn,magFilter:Sn}:{};Y.map!==null&&Y.map.dispose(),Y.map=new wr(r.x,r.y,F),Y.map.texture.name=j.name+".shadowMap",Y.camera.updateProjectionMatrix()}t.setRenderTarget(Y.map),t.clear();const ne=Y.getViewportCount();for(let F=0;F<ne;F++){const K=Y.getViewport(F);o.set(s.x*K.x,s.y*K.y,s.x*K.z,s.y*K.w),C.viewport(o),Y.updateMatrices(j,F),i=Y.getFrustum(),T(x,S,Y.camera,j,this.type)}Y.isPointLightShadow!==!0&&this.type===ui&&A(Y,S),Y.needsUpdate=!1}h=this.type,d.needsUpdate=!1,t.setRenderTarget(g,v,w)};function A(M,x){const S=e.update(b);m.defines.VSM_SAMPLES!==M.blurSamples&&(m.defines.VSM_SAMPLES=M.blurSamples,p.defines.VSM_SAMPLES=M.blurSamples,m.needsUpdate=!0,p.needsUpdate=!0),M.mapPass===null&&(M.mapPass=new wr(r.x,r.y)),m.uniforms.shadow_pass.value=M.map.texture,m.uniforms.resolution.value=M.mapSize,m.uniforms.radius.value=M.radius,t.setRenderTarget(M.mapPass),t.clear(),t.renderBufferDirect(x,null,S,m,b,null),p.uniforms.shadow_pass.value=M.mapPass.texture,p.uniforms.resolution.value=M.mapSize,p.uniforms.radius.value=M.radius,t.setRenderTarget(M.map),t.clear(),t.renderBufferDirect(x,null,S,p,b,null)}function R(M,x,S,g){let v=null;const w=S.isPointLight===!0?M.customDistanceMaterial:M.customDepthMaterial;if(w!==void 0)v=w;else if(v=S.isPointLight===!0?c:a,t.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0){const C=v.uuid,L=x.uuid;let k=l[C];k===void 0&&(k={},l[C]=k);let I=k[L];I===void 0&&(I=v.clone(),k[L]=I,x.addEventListener("dispose",y)),v=I}if(v.visible=x.visible,v.wireframe=x.wireframe,g===ui?v.side=x.shadowSide!==null?x.shadowSide:x.side:v.side=x.shadowSide!==null?x.shadowSide:u[x.side],v.alphaMap=x.alphaMap,v.alphaTest=x.alphaTest,v.map=x.map,v.clipShadows=x.clipShadows,v.clippingPlanes=x.clippingPlanes,v.clipIntersection=x.clipIntersection,v.displacementMap=x.displacementMap,v.displacementScale=x.displacementScale,v.displacementBias=x.displacementBias,v.wireframeLinewidth=x.wireframeLinewidth,v.linewidth=x.linewidth,S.isPointLight===!0&&v.isMeshDistanceMaterial===!0){const C=t.properties.get(v);C.light=S}return v}function T(M,x,S,g,v){if(M.visible===!1)return;if(M.layers.test(x.layers)&&(M.isMesh||M.isLine||M.isPoints)&&(M.castShadow||M.receiveShadow&&v===ui)&&(!M.frustumCulled||i.intersectsObject(M))){M.modelViewMatrix.multiplyMatrices(S.matrixWorldInverse,M.matrixWorld);const L=e.update(M),k=M.material;if(Array.isArray(k)){const I=L.groups;for(let D=0,j=I.length;D<j;D++){const Y=I[D],Z=k[Y.materialIndex];if(Z&&Z.visible){const ne=R(M,Z,g,v);M.onBeforeShadow(t,M,x,S,L,ne,Y),t.renderBufferDirect(S,null,L,ne,M,Y),M.onAfterShadow(t,M,x,S,L,ne,Y)}}}else if(k.visible){const I=R(M,k,g,v);M.onBeforeShadow(t,M,x,S,L,I,null),t.renderBufferDirect(S,null,L,I,M,null),M.onAfterShadow(t,M,x,S,L,I,null)}}const C=M.children;for(let L=0,k=C.length;L<k;L++)T(C[L],x,S,g,v)}function y(M){M.target.removeEventListener("dispose",y);for(const S in l){const g=l[S],v=M.target.uuid;v in g&&(g[v].dispose(),delete g[v])}}}const bx={[_l]:gl,[vl]:yl,[xl]:Ml,[ps]:bl,[gl]:_l,[yl]:vl,[Ml]:xl,[bl]:ps};function yx(t,e){function n(){let z=!1;const Se=new Rt;let se=null;const ue=new Rt(0,0,0,0);return{setMask:function(Re){se!==Re&&!z&&(t.colorMask(Re,Re,Re,Re),se=Re)},setLocked:function(Re){z=Re},setClear:function(Re,Ee,Ye,At,$t){$t===!0&&(Re*=At,Ee*=At,Ye*=At),Se.set(Re,Ee,Ye,At),ue.equals(Se)===!1&&(t.clearColor(Re,Ee,Ye,At),ue.copy(Se))},reset:function(){z=!1,se=null,ue.set(-1,0,0,0)}}}function i(){let z=!1,Se=!1,se=null,ue=null,Re=null;return{setReversed:function(Ee){if(Se!==Ee){const Ye=e.get("EXT_clip_control");Se?Ye.clipControlEXT(Ye.LOWER_LEFT_EXT,Ye.ZERO_TO_ONE_EXT):Ye.clipControlEXT(Ye.LOWER_LEFT_EXT,Ye.NEGATIVE_ONE_TO_ONE_EXT);const At=Re;Re=null,this.setClear(At)}Se=Ee},getReversed:function(){return Se},setTest:function(Ee){Ee?$(t.DEPTH_TEST):J(t.DEPTH_TEST)},setMask:function(Ee){se!==Ee&&!z&&(t.depthMask(Ee),se=Ee)},setFunc:function(Ee){if(Se&&(Ee=bx[Ee]),ue!==Ee){switch(Ee){case _l:t.depthFunc(t.NEVER);break;case gl:t.depthFunc(t.ALWAYS);break;case vl:t.depthFunc(t.LESS);break;case ps:t.depthFunc(t.LEQUAL);break;case xl:t.depthFunc(t.EQUAL);break;case bl:t.depthFunc(t.GEQUAL);break;case yl:t.depthFunc(t.GREATER);break;case Ml:t.depthFunc(t.NOTEQUAL);break;default:t.depthFunc(t.LEQUAL)}ue=Ee}},setLocked:function(Ee){z=Ee},setClear:function(Ee){Re!==Ee&&(Se&&(Ee=1-Ee),t.clearDepth(Ee),Re=Ee)},reset:function(){z=!1,se=null,ue=null,Re=null,Se=!1}}}function r(){let z=!1,Se=null,se=null,ue=null,Re=null,Ee=null,Ye=null,At=null,$t=null;return{setTest:function(ft){z||(ft?$(t.STENCIL_TEST):J(t.STENCIL_TEST))},setMask:function(ft){Se!==ft&&!z&&(t.stencilMask(ft),Se=ft)},setFunc:function(ft,kn,ti){(se!==ft||ue!==kn||Re!==ti)&&(t.stencilFunc(ft,kn,ti),se=ft,ue=kn,Re=ti)},setOp:function(ft,kn,ti){(Ee!==ft||Ye!==kn||At!==ti)&&(t.stencilOp(ft,kn,ti),Ee=ft,Ye=kn,At=ti)},setLocked:function(ft){z=ft},setClear:function(ft){$t!==ft&&(t.clearStencil(ft),$t=ft)},reset:function(){z=!1,Se=null,se=null,ue=null,Re=null,Ee=null,Ye=null,At=null,$t=null}}}const s=new n,o=new i,a=new r,c=new WeakMap,l=new WeakMap;let f={},u={},m=new WeakMap,p=[],_=null,b=!1,d=null,h=null,A=null,R=null,T=null,y=null,M=null,x=new at(0,0,0),S=0,g=!1,v=null,w=null,C=null,L=null,k=null;const I=t.getParameter(t.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let D=!1,j=0;const Y=t.getParameter(t.VERSION);Y.indexOf("WebGL")!==-1?(j=parseFloat(/^WebGL (\d)/.exec(Y)[1]),D=j>=1):Y.indexOf("OpenGL ES")!==-1&&(j=parseFloat(/^OpenGL ES (\d)/.exec(Y)[1]),D=j>=2);let Z=null,ne={};const F=t.getParameter(t.SCISSOR_BOX),K=t.getParameter(t.VIEWPORT),X=new Rt().fromArray(F),N=new Rt().fromArray(K);function B(z,Se,se,ue){const Re=new Uint8Array(4),Ee=t.createTexture();t.bindTexture(z,Ee),t.texParameteri(z,t.TEXTURE_MIN_FILTER,t.NEAREST),t.texParameteri(z,t.TEXTURE_MAG_FILTER,t.NEAREST);for(let Ye=0;Ye<se;Ye++)z===t.TEXTURE_3D||z===t.TEXTURE_2D_ARRAY?t.texImage3D(Se,0,t.RGBA,1,1,ue,0,t.RGBA,t.UNSIGNED_BYTE,Re):t.texImage2D(Se+Ye,0,t.RGBA,1,1,0,t.RGBA,t.UNSIGNED_BYTE,Re);return Ee}const H={};H[t.TEXTURE_2D]=B(t.TEXTURE_2D,t.TEXTURE_2D,1),H[t.TEXTURE_CUBE_MAP]=B(t.TEXTURE_CUBE_MAP,t.TEXTURE_CUBE_MAP_POSITIVE_X,6),H[t.TEXTURE_2D_ARRAY]=B(t.TEXTURE_2D_ARRAY,t.TEXTURE_2D_ARRAY,1,1),H[t.TEXTURE_3D]=B(t.TEXTURE_3D,t.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),a.setClear(0),$(t.DEPTH_TEST),o.setFunc(ps),Me(!1),Ne(Au),$(t.CULL_FACE),O($i);function $(z){f[z]!==!0&&(t.enable(z),f[z]=!0)}function J(z){f[z]!==!1&&(t.disable(z),f[z]=!1)}function re(z,Se){return u[z]!==Se?(t.bindFramebuffer(z,Se),u[z]=Se,z===t.DRAW_FRAMEBUFFER&&(u[t.FRAMEBUFFER]=Se),z===t.FRAMEBUFFER&&(u[t.DRAW_FRAMEBUFFER]=Se),!0):!1}function ce(z,Se){let se=p,ue=!1;if(z){se=m.get(Se),se===void 0&&(se=[],m.set(Se,se));const Re=z.textures;if(se.length!==Re.length||se[0]!==t.COLOR_ATTACHMENT0){for(let Ee=0,Ye=Re.length;Ee<Ye;Ee++)se[Ee]=t.COLOR_ATTACHMENT0+Ee;se.length=Re.length,ue=!0}}else se[0]!==t.BACK&&(se[0]=t.BACK,ue=!0);ue&&t.drawBuffers(se)}function me(z){return _!==z?(t.useProgram(z),_=z,!0):!1}const be={[dr]:t.FUNC_ADD,[b0]:t.FUNC_SUBTRACT,[y0]:t.FUNC_REVERSE_SUBTRACT};be[M0]=t.MIN,be[S0]=t.MAX;const Ae={[w0]:t.ZERO,[E0]:t.ONE,[T0]:t.SRC_COLOR,[pl]:t.SRC_ALPHA,[L0]:t.SRC_ALPHA_SATURATE,[P0]:t.DST_COLOR,[R0]:t.DST_ALPHA,[A0]:t.ONE_MINUS_SRC_COLOR,[ml]:t.ONE_MINUS_SRC_ALPHA,[I0]:t.ONE_MINUS_DST_COLOR,[C0]:t.ONE_MINUS_DST_ALPHA,[D0]:t.CONSTANT_COLOR,[U0]:t.ONE_MINUS_CONSTANT_COLOR,[N0]:t.CONSTANT_ALPHA,[k0]:t.ONE_MINUS_CONSTANT_ALPHA};function O(z,Se,se,ue,Re,Ee,Ye,At,$t,ft){if(z===$i){b===!0&&(J(t.BLEND),b=!1);return}if(b===!1&&($(t.BLEND),b=!0),z!==x0){if(z!==d||ft!==g){if((h!==dr||T!==dr)&&(t.blendEquation(t.FUNC_ADD),h=dr,T=dr),ft)switch(z){case rs:t.blendFuncSeparate(t.ONE,t.ONE_MINUS_SRC_ALPHA,t.ONE,t.ONE_MINUS_SRC_ALPHA);break;case Ru:t.blendFunc(t.ONE,t.ONE);break;case Cu:t.blendFuncSeparate(t.ZERO,t.ONE_MINUS_SRC_COLOR,t.ZERO,t.ONE);break;case Pu:t.blendFuncSeparate(t.ZERO,t.SRC_COLOR,t.ZERO,t.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",z);break}else switch(z){case rs:t.blendFuncSeparate(t.SRC_ALPHA,t.ONE_MINUS_SRC_ALPHA,t.ONE,t.ONE_MINUS_SRC_ALPHA);break;case Ru:t.blendFunc(t.SRC_ALPHA,t.ONE);break;case Cu:t.blendFuncSeparate(t.ZERO,t.ONE_MINUS_SRC_COLOR,t.ZERO,t.ONE);break;case Pu:t.blendFunc(t.ZERO,t.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",z);break}A=null,R=null,y=null,M=null,x.set(0,0,0),S=0,d=z,g=ft}return}Re=Re||Se,Ee=Ee||se,Ye=Ye||ue,(Se!==h||Re!==T)&&(t.blendEquationSeparate(be[Se],be[Re]),h=Se,T=Re),(se!==A||ue!==R||Ee!==y||Ye!==M)&&(t.blendFuncSeparate(Ae[se],Ae[ue],Ae[Ee],Ae[Ye]),A=se,R=ue,y=Ee,M=Ye),(At.equals(x)===!1||$t!==S)&&(t.blendColor(At.r,At.g,At.b,$t),x.copy(At),S=$t),d=z,g=!1}function We(z,Se){z.side===Vn?J(t.CULL_FACE):$(t.CULL_FACE);let se=z.side===fn;Se&&(se=!se),Me(se),z.blending===rs&&z.transparent===!1?O($i):O(z.blending,z.blendEquation,z.blendSrc,z.blendDst,z.blendEquationAlpha,z.blendSrcAlpha,z.blendDstAlpha,z.blendColor,z.blendAlpha,z.premultipliedAlpha),o.setFunc(z.depthFunc),o.setTest(z.depthTest),o.setMask(z.depthWrite),s.setMask(z.colorWrite);const ue=z.stencilWrite;a.setTest(ue),ue&&(a.setMask(z.stencilWriteMask),a.setFunc(z.stencilFunc,z.stencilRef,z.stencilFuncMask),a.setOp(z.stencilFail,z.stencilZFail,z.stencilZPass)),Pe(z.polygonOffset,z.polygonOffsetFactor,z.polygonOffsetUnits),z.alphaToCoverage===!0?$(t.SAMPLE_ALPHA_TO_COVERAGE):J(t.SAMPLE_ALPHA_TO_COVERAGE)}function Me(z){v!==z&&(z?t.frontFace(t.CW):t.frontFace(t.CCW),v=z)}function Ne(z){z!==_0?($(t.CULL_FACE),z!==w&&(z===Au?t.cullFace(t.BACK):z===g0?t.cullFace(t.FRONT):t.cullFace(t.FRONT_AND_BACK))):J(t.CULL_FACE),w=z}function de(z){z!==C&&(D&&t.lineWidth(z),C=z)}function Pe(z,Se,se){z?($(t.POLYGON_OFFSET_FILL),(L!==Se||k!==se)&&(t.polygonOffset(Se,se),L=Se,k=se)):J(t.POLYGON_OFFSET_FILL)}function xe(z){z?$(t.SCISSOR_TEST):J(t.SCISSOR_TEST)}function U(z){z===void 0&&(z=t.TEXTURE0+I-1),Z!==z&&(t.activeTexture(z),Z=z)}function E(z,Se,se){se===void 0&&(Z===null?se=t.TEXTURE0+I-1:se=Z);let ue=ne[se];ue===void 0&&(ue={type:void 0,texture:void 0},ne[se]=ue),(ue.type!==z||ue.texture!==Se)&&(Z!==se&&(t.activeTexture(se),Z=se),t.bindTexture(z,Se||H[z]),ue.type=z,ue.texture=Se)}function W(){const z=ne[Z];z!==void 0&&z.type!==void 0&&(t.bindTexture(z.type,null),z.type=void 0,z.texture=void 0)}function oe(){try{t.compressedTexImage2D.apply(t,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function ae(){try{t.compressedTexImage3D.apply(t,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function ie(){try{t.texSubImage2D.apply(t,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Ce(){try{t.texSubImage3D.apply(t,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function we(){try{t.compressedTexSubImage2D.apply(t,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Ie(){try{t.compressedTexSubImage3D.apply(t,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function tt(){try{t.texStorage2D.apply(t,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function _e(){try{t.texStorage3D.apply(t,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Le(){try{t.texImage2D.apply(t,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Ge(){try{t.texImage3D.apply(t,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function $e(z){X.equals(z)===!1&&(t.scissor(z.x,z.y,z.z,z.w),X.copy(z))}function De(z){N.equals(z)===!1&&(t.viewport(z.x,z.y,z.z,z.w),N.copy(z))}function et(z,Se){let se=l.get(Se);se===void 0&&(se=new WeakMap,l.set(Se,se));let ue=se.get(z);ue===void 0&&(ue=t.getUniformBlockIndex(Se,z.name),se.set(z,ue))}function Ze(z,Se){const ue=l.get(Se).get(z);c.get(Se)!==ue&&(t.uniformBlockBinding(Se,ue,z.__bindingPointIndex),c.set(Se,ue))}function _t(){t.disable(t.BLEND),t.disable(t.CULL_FACE),t.disable(t.DEPTH_TEST),t.disable(t.POLYGON_OFFSET_FILL),t.disable(t.SCISSOR_TEST),t.disable(t.STENCIL_TEST),t.disable(t.SAMPLE_ALPHA_TO_COVERAGE),t.blendEquation(t.FUNC_ADD),t.blendFunc(t.ONE,t.ZERO),t.blendFuncSeparate(t.ONE,t.ZERO,t.ONE,t.ZERO),t.blendColor(0,0,0,0),t.colorMask(!0,!0,!0,!0),t.clearColor(0,0,0,0),t.depthMask(!0),t.depthFunc(t.LESS),o.setReversed(!1),t.clearDepth(1),t.stencilMask(4294967295),t.stencilFunc(t.ALWAYS,0,4294967295),t.stencilOp(t.KEEP,t.KEEP,t.KEEP),t.clearStencil(0),t.cullFace(t.BACK),t.frontFace(t.CCW),t.polygonOffset(0,0),t.activeTexture(t.TEXTURE0),t.bindFramebuffer(t.FRAMEBUFFER,null),t.bindFramebuffer(t.DRAW_FRAMEBUFFER,null),t.bindFramebuffer(t.READ_FRAMEBUFFER,null),t.useProgram(null),t.lineWidth(1),t.scissor(0,0,t.canvas.width,t.canvas.height),t.viewport(0,0,t.canvas.width,t.canvas.height),f={},Z=null,ne={},u={},m=new WeakMap,p=[],_=null,b=!1,d=null,h=null,A=null,R=null,T=null,y=null,M=null,x=new at(0,0,0),S=0,g=!1,v=null,w=null,C=null,L=null,k=null,X.set(0,0,t.canvas.width,t.canvas.height),N.set(0,0,t.canvas.width,t.canvas.height),s.reset(),o.reset(),a.reset()}return{buffers:{color:s,depth:o,stencil:a},enable:$,disable:J,bindFramebuffer:re,drawBuffers:ce,useProgram:me,setBlending:O,setMaterial:We,setFlipSided:Me,setCullFace:Ne,setLineWidth:de,setPolygonOffset:Pe,setScissorTest:xe,activeTexture:U,bindTexture:E,unbindTexture:W,compressedTexImage2D:oe,compressedTexImage3D:ae,texImage2D:Le,texImage3D:Ge,updateUBOMapping:et,uniformBlockBinding:Ze,texStorage2D:tt,texStorage3D:_e,texSubImage2D:ie,texSubImage3D:Ce,compressedTexSubImage2D:we,compressedTexSubImage3D:Ie,scissor:$e,viewport:De,reset:_t}}function Td(t,e,n,i){const r=Mx(i);switch(n){case tp:return t*e;case ip:return t*e;case rp:return t*e*2;case Df:return t*e/r.components*r.byteLength;case Uf:return t*e/r.components*r.byteLength;case sp:return t*e*2/r.components*r.byteLength;case Nf:return t*e*2/r.components*r.byteLength;case np:return t*e*3/r.components*r.byteLength;case Xn:return t*e*4/r.components*r.byteLength;case kf:return t*e*4/r.components*r.byteLength;case ha:case pa:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*8;case ma:case _a:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*16;case Al:case Cl:return Math.max(t,16)*Math.max(e,8)/4;case Tl:case Rl:return Math.max(t,8)*Math.max(e,8)/2;case Pl:case Il:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*8;case Ll:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*16;case Dl:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*16;case Ul:return Math.floor((t+4)/5)*Math.floor((e+3)/4)*16;case Nl:return Math.floor((t+4)/5)*Math.floor((e+4)/5)*16;case kl:return Math.floor((t+5)/6)*Math.floor((e+4)/5)*16;case Ol:return Math.floor((t+5)/6)*Math.floor((e+5)/6)*16;case Fl:return Math.floor((t+7)/8)*Math.floor((e+4)/5)*16;case Bl:return Math.floor((t+7)/8)*Math.floor((e+5)/6)*16;case zl:return Math.floor((t+7)/8)*Math.floor((e+7)/8)*16;case Hl:return Math.floor((t+9)/10)*Math.floor((e+4)/5)*16;case Vl:return Math.floor((t+9)/10)*Math.floor((e+5)/6)*16;case Gl:return Math.floor((t+9)/10)*Math.floor((e+7)/8)*16;case Wl:return Math.floor((t+9)/10)*Math.floor((e+9)/10)*16;case Xl:return Math.floor((t+11)/12)*Math.floor((e+9)/10)*16;case $l:return Math.floor((t+11)/12)*Math.floor((e+11)/12)*16;case ga:case ql:case Yl:return Math.ceil(t/4)*Math.ceil(e/4)*16;case op:case jl:return Math.ceil(t/4)*Math.ceil(e/4)*8;case Kl:case Zl:return Math.ceil(t/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${n} format.`)}function Mx(t){switch(t){case bi:case Jh:return{byteLength:1,components:1};case ao:case Qh:case yo:return{byteLength:2,components:1};case If:case Lf:return{byteLength:2,components:4};case Sr:case Pf:case Jn:return{byteLength:4,components:1};case ep:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${t}.`)}function Sx(t,e,n,i,r,s,o){const a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new pt,f=new WeakMap;let u;const m=new WeakMap;let p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function _(U,E){return p?new OffscreenCanvas(U,E):Ca("canvas")}function b(U,E,W){let oe=1;const ae=xe(U);if((ae.width>W||ae.height>W)&&(oe=W/Math.max(ae.width,ae.height)),oe<1)if(typeof HTMLImageElement<"u"&&U instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&U instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&U instanceof ImageBitmap||typeof VideoFrame<"u"&&U instanceof VideoFrame){const ie=Math.floor(oe*ae.width),Ce=Math.floor(oe*ae.height);u===void 0&&(u=_(ie,Ce));const we=E?_(ie,Ce):u;return we.width=ie,we.height=Ce,we.getContext("2d").drawImage(U,0,0,ie,Ce),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ae.width+"x"+ae.height+") to ("+ie+"x"+Ce+")."),we}else return"data"in U&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ae.width+"x"+ae.height+")."),U;return U}function d(U){return U.generateMipmaps}function h(U){t.generateMipmap(U)}function A(U){return U.isWebGLCubeRenderTarget?t.TEXTURE_CUBE_MAP:U.isWebGL3DRenderTarget?t.TEXTURE_3D:U.isWebGLArrayRenderTarget||U.isCompressedArrayTexture?t.TEXTURE_2D_ARRAY:t.TEXTURE_2D}function R(U,E,W,oe,ae=!1){if(U!==null){if(t[U]!==void 0)return t[U];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+U+"'")}let ie=E;if(E===t.RED&&(W===t.FLOAT&&(ie=t.R32F),W===t.HALF_FLOAT&&(ie=t.R16F),W===t.UNSIGNED_BYTE&&(ie=t.R8)),E===t.RED_INTEGER&&(W===t.UNSIGNED_BYTE&&(ie=t.R8UI),W===t.UNSIGNED_SHORT&&(ie=t.R16UI),W===t.UNSIGNED_INT&&(ie=t.R32UI),W===t.BYTE&&(ie=t.R8I),W===t.SHORT&&(ie=t.R16I),W===t.INT&&(ie=t.R32I)),E===t.RG&&(W===t.FLOAT&&(ie=t.RG32F),W===t.HALF_FLOAT&&(ie=t.RG16F),W===t.UNSIGNED_BYTE&&(ie=t.RG8)),E===t.RG_INTEGER&&(W===t.UNSIGNED_BYTE&&(ie=t.RG8UI),W===t.UNSIGNED_SHORT&&(ie=t.RG16UI),W===t.UNSIGNED_INT&&(ie=t.RG32UI),W===t.BYTE&&(ie=t.RG8I),W===t.SHORT&&(ie=t.RG16I),W===t.INT&&(ie=t.RG32I)),E===t.RGB_INTEGER&&(W===t.UNSIGNED_BYTE&&(ie=t.RGB8UI),W===t.UNSIGNED_SHORT&&(ie=t.RGB16UI),W===t.UNSIGNED_INT&&(ie=t.RGB32UI),W===t.BYTE&&(ie=t.RGB8I),W===t.SHORT&&(ie=t.RGB16I),W===t.INT&&(ie=t.RGB32I)),E===t.RGBA_INTEGER&&(W===t.UNSIGNED_BYTE&&(ie=t.RGBA8UI),W===t.UNSIGNED_SHORT&&(ie=t.RGBA16UI),W===t.UNSIGNED_INT&&(ie=t.RGBA32UI),W===t.BYTE&&(ie=t.RGBA8I),W===t.SHORT&&(ie=t.RGBA16I),W===t.INT&&(ie=t.RGBA32I)),E===t.RGB&&W===t.UNSIGNED_INT_5_9_9_9_REV&&(ie=t.RGB9_E5),E===t.RGBA){const Ce=ae?Za:it.getTransfer(oe);W===t.FLOAT&&(ie=t.RGBA32F),W===t.HALF_FLOAT&&(ie=t.RGBA16F),W===t.UNSIGNED_BYTE&&(ie=Ce===ut?t.SRGB8_ALPHA8:t.RGBA8),W===t.UNSIGNED_SHORT_4_4_4_4&&(ie=t.RGBA4),W===t.UNSIGNED_SHORT_5_5_5_1&&(ie=t.RGB5_A1)}return(ie===t.R16F||ie===t.R32F||ie===t.RG16F||ie===t.RG32F||ie===t.RGBA16F||ie===t.RGBA32F)&&e.get("EXT_color_buffer_float"),ie}function T(U,E){let W;return U?E===null||E===Sr||E===gs?W=t.DEPTH24_STENCIL8:E===Jn?W=t.DEPTH32F_STENCIL8:E===ao&&(W=t.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):E===null||E===Sr||E===gs?W=t.DEPTH_COMPONENT24:E===Jn?W=t.DEPTH_COMPONENT32F:E===ao&&(W=t.DEPTH_COMPONENT16),W}function y(U,E){return d(U)===!0||U.isFramebufferTexture&&U.minFilter!==Sn&&U.minFilter!==Wn?Math.log2(Math.max(E.width,E.height))+1:U.mipmaps!==void 0&&U.mipmaps.length>0?U.mipmaps.length:U.isCompressedTexture&&Array.isArray(U.image)?E.mipmaps.length:1}function M(U){const E=U.target;E.removeEventListener("dispose",M),S(E),E.isVideoTexture&&f.delete(E)}function x(U){const E=U.target;E.removeEventListener("dispose",x),v(E)}function S(U){const E=i.get(U);if(E.__webglInit===void 0)return;const W=U.source,oe=m.get(W);if(oe){const ae=oe[E.__cacheKey];ae.usedTimes--,ae.usedTimes===0&&g(U),Object.keys(oe).length===0&&m.delete(W)}i.remove(U)}function g(U){const E=i.get(U);t.deleteTexture(E.__webglTexture);const W=U.source,oe=m.get(W);delete oe[E.__cacheKey],o.memory.textures--}function v(U){const E=i.get(U);if(U.depthTexture&&(U.depthTexture.dispose(),i.remove(U.depthTexture)),U.isWebGLCubeRenderTarget)for(let oe=0;oe<6;oe++){if(Array.isArray(E.__webglFramebuffer[oe]))for(let ae=0;ae<E.__webglFramebuffer[oe].length;ae++)t.deleteFramebuffer(E.__webglFramebuffer[oe][ae]);else t.deleteFramebuffer(E.__webglFramebuffer[oe]);E.__webglDepthbuffer&&t.deleteRenderbuffer(E.__webglDepthbuffer[oe])}else{if(Array.isArray(E.__webglFramebuffer))for(let oe=0;oe<E.__webglFramebuffer.length;oe++)t.deleteFramebuffer(E.__webglFramebuffer[oe]);else t.deleteFramebuffer(E.__webglFramebuffer);if(E.__webglDepthbuffer&&t.deleteRenderbuffer(E.__webglDepthbuffer),E.__webglMultisampledFramebuffer&&t.deleteFramebuffer(E.__webglMultisampledFramebuffer),E.__webglColorRenderbuffer)for(let oe=0;oe<E.__webglColorRenderbuffer.length;oe++)E.__webglColorRenderbuffer[oe]&&t.deleteRenderbuffer(E.__webglColorRenderbuffer[oe]);E.__webglDepthRenderbuffer&&t.deleteRenderbuffer(E.__webglDepthRenderbuffer)}const W=U.textures;for(let oe=0,ae=W.length;oe<ae;oe++){const ie=i.get(W[oe]);ie.__webglTexture&&(t.deleteTexture(ie.__webglTexture),o.memory.textures--),i.remove(W[oe])}i.remove(U)}let w=0;function C(){w=0}function L(){const U=w;return U>=r.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+U+" texture units while this GPU supports only "+r.maxTextures),w+=1,U}function k(U){const E=[];return E.push(U.wrapS),E.push(U.wrapT),E.push(U.wrapR||0),E.push(U.magFilter),E.push(U.minFilter),E.push(U.anisotropy),E.push(U.internalFormat),E.push(U.format),E.push(U.type),E.push(U.generateMipmaps),E.push(U.premultiplyAlpha),E.push(U.flipY),E.push(U.unpackAlignment),E.push(U.colorSpace),E.join()}function I(U,E){const W=i.get(U);if(U.isVideoTexture&&de(U),U.isRenderTargetTexture===!1&&U.version>0&&W.__version!==U.version){const oe=U.image;if(oe===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(oe.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{N(W,U,E);return}}n.bindTexture(t.TEXTURE_2D,W.__webglTexture,t.TEXTURE0+E)}function D(U,E){const W=i.get(U);if(U.version>0&&W.__version!==U.version){N(W,U,E);return}n.bindTexture(t.TEXTURE_2D_ARRAY,W.__webglTexture,t.TEXTURE0+E)}function j(U,E){const W=i.get(U);if(U.version>0&&W.__version!==U.version){N(W,U,E);return}n.bindTexture(t.TEXTURE_3D,W.__webglTexture,t.TEXTURE0+E)}function Y(U,E){const W=i.get(U);if(U.version>0&&W.__version!==U.version){B(W,U,E);return}n.bindTexture(t.TEXTURE_CUBE_MAP,W.__webglTexture,t.TEXTURE0+E)}const Z={[Aa]:t.REPEAT,[mr]:t.CLAMP_TO_EDGE,[El]:t.MIRRORED_REPEAT},ne={[Sn]:t.NEAREST,[$0]:t.NEAREST_MIPMAP_NEAREST,[Lo]:t.NEAREST_MIPMAP_LINEAR,[Wn]:t.LINEAR,[dc]:t.LINEAR_MIPMAP_NEAREST,[_r]:t.LINEAR_MIPMAP_LINEAR},F={[Z0]:t.NEVER,[i_]:t.ALWAYS,[J0]:t.LESS,[ap]:t.LEQUAL,[Q0]:t.EQUAL,[n_]:t.GEQUAL,[e_]:t.GREATER,[t_]:t.NOTEQUAL};function K(U,E){if(E.type===Jn&&e.has("OES_texture_float_linear")===!1&&(E.magFilter===Wn||E.magFilter===dc||E.magFilter===Lo||E.magFilter===_r||E.minFilter===Wn||E.minFilter===dc||E.minFilter===Lo||E.minFilter===_r)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),t.texParameteri(U,t.TEXTURE_WRAP_S,Z[E.wrapS]),t.texParameteri(U,t.TEXTURE_WRAP_T,Z[E.wrapT]),(U===t.TEXTURE_3D||U===t.TEXTURE_2D_ARRAY)&&t.texParameteri(U,t.TEXTURE_WRAP_R,Z[E.wrapR]),t.texParameteri(U,t.TEXTURE_MAG_FILTER,ne[E.magFilter]),t.texParameteri(U,t.TEXTURE_MIN_FILTER,ne[E.minFilter]),E.compareFunction&&(t.texParameteri(U,t.TEXTURE_COMPARE_MODE,t.COMPARE_REF_TO_TEXTURE),t.texParameteri(U,t.TEXTURE_COMPARE_FUNC,F[E.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(E.magFilter===Sn||E.minFilter!==Lo&&E.minFilter!==_r||E.type===Jn&&e.has("OES_texture_float_linear")===!1)return;if(E.anisotropy>1||i.get(E).__currentAnisotropy){const W=e.get("EXT_texture_filter_anisotropic");t.texParameterf(U,W.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,r.getMaxAnisotropy())),i.get(E).__currentAnisotropy=E.anisotropy}}}function X(U,E){let W=!1;U.__webglInit===void 0&&(U.__webglInit=!0,E.addEventListener("dispose",M));const oe=E.source;let ae=m.get(oe);ae===void 0&&(ae={},m.set(oe,ae));const ie=k(E);if(ie!==U.__cacheKey){ae[ie]===void 0&&(ae[ie]={texture:t.createTexture(),usedTimes:0},o.memory.textures++,W=!0),ae[ie].usedTimes++;const Ce=ae[U.__cacheKey];Ce!==void 0&&(ae[U.__cacheKey].usedTimes--,Ce.usedTimes===0&&g(E)),U.__cacheKey=ie,U.__webglTexture=ae[ie].texture}return W}function N(U,E,W){let oe=t.TEXTURE_2D;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&(oe=t.TEXTURE_2D_ARRAY),E.isData3DTexture&&(oe=t.TEXTURE_3D);const ae=X(U,E),ie=E.source;n.bindTexture(oe,U.__webglTexture,t.TEXTURE0+W);const Ce=i.get(ie);if(ie.version!==Ce.__version||ae===!0){n.activeTexture(t.TEXTURE0+W);const we=it.getPrimaries(it.workingColorSpace),Ie=E.colorSpace===Hi?null:it.getPrimaries(E.colorSpace),tt=E.colorSpace===Hi||we===Ie?t.NONE:t.BROWSER_DEFAULT_WEBGL;t.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,E.flipY),t.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),t.pixelStorei(t.UNPACK_ALIGNMENT,E.unpackAlignment),t.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,tt);let _e=b(E.image,!1,r.maxTextureSize);_e=Pe(E,_e);const Le=s.convert(E.format,E.colorSpace),Ge=s.convert(E.type);let $e=R(E.internalFormat,Le,Ge,E.colorSpace,E.isVideoTexture);K(oe,E);let De;const et=E.mipmaps,Ze=E.isVideoTexture!==!0,_t=Ce.__version===void 0||ae===!0,z=ie.dataReady,Se=y(E,_e);if(E.isDepthTexture)$e=T(E.format===vs,E.type),_t&&(Ze?n.texStorage2D(t.TEXTURE_2D,1,$e,_e.width,_e.height):n.texImage2D(t.TEXTURE_2D,0,$e,_e.width,_e.height,0,Le,Ge,null));else if(E.isDataTexture)if(et.length>0){Ze&&_t&&n.texStorage2D(t.TEXTURE_2D,Se,$e,et[0].width,et[0].height);for(let se=0,ue=et.length;se<ue;se++)De=et[se],Ze?z&&n.texSubImage2D(t.TEXTURE_2D,se,0,0,De.width,De.height,Le,Ge,De.data):n.texImage2D(t.TEXTURE_2D,se,$e,De.width,De.height,0,Le,Ge,De.data);E.generateMipmaps=!1}else Ze?(_t&&n.texStorage2D(t.TEXTURE_2D,Se,$e,_e.width,_e.height),z&&n.texSubImage2D(t.TEXTURE_2D,0,0,0,_e.width,_e.height,Le,Ge,_e.data)):n.texImage2D(t.TEXTURE_2D,0,$e,_e.width,_e.height,0,Le,Ge,_e.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){Ze&&_t&&n.texStorage3D(t.TEXTURE_2D_ARRAY,Se,$e,et[0].width,et[0].height,_e.depth);for(let se=0,ue=et.length;se<ue;se++)if(De=et[se],E.format!==Xn)if(Le!==null)if(Ze){if(z)if(E.layerUpdates.size>0){const Re=Td(De.width,De.height,E.format,E.type);for(const Ee of E.layerUpdates){const Ye=De.data.subarray(Ee*Re/De.data.BYTES_PER_ELEMENT,(Ee+1)*Re/De.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(t.TEXTURE_2D_ARRAY,se,0,0,Ee,De.width,De.height,1,Le,Ye)}E.clearLayerUpdates()}else n.compressedTexSubImage3D(t.TEXTURE_2D_ARRAY,se,0,0,0,De.width,De.height,_e.depth,Le,De.data)}else n.compressedTexImage3D(t.TEXTURE_2D_ARRAY,se,$e,De.width,De.height,_e.depth,0,De.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Ze?z&&n.texSubImage3D(t.TEXTURE_2D_ARRAY,se,0,0,0,De.width,De.height,_e.depth,Le,Ge,De.data):n.texImage3D(t.TEXTURE_2D_ARRAY,se,$e,De.width,De.height,_e.depth,0,Le,Ge,De.data)}else{Ze&&_t&&n.texStorage2D(t.TEXTURE_2D,Se,$e,et[0].width,et[0].height);for(let se=0,ue=et.length;se<ue;se++)De=et[se],E.format!==Xn?Le!==null?Ze?z&&n.compressedTexSubImage2D(t.TEXTURE_2D,se,0,0,De.width,De.height,Le,De.data):n.compressedTexImage2D(t.TEXTURE_2D,se,$e,De.width,De.height,0,De.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ze?z&&n.texSubImage2D(t.TEXTURE_2D,se,0,0,De.width,De.height,Le,Ge,De.data):n.texImage2D(t.TEXTURE_2D,se,$e,De.width,De.height,0,Le,Ge,De.data)}else if(E.isDataArrayTexture)if(Ze){if(_t&&n.texStorage3D(t.TEXTURE_2D_ARRAY,Se,$e,_e.width,_e.height,_e.depth),z)if(E.layerUpdates.size>0){const se=Td(_e.width,_e.height,E.format,E.type);for(const ue of E.layerUpdates){const Re=_e.data.subarray(ue*se/_e.data.BYTES_PER_ELEMENT,(ue+1)*se/_e.data.BYTES_PER_ELEMENT);n.texSubImage3D(t.TEXTURE_2D_ARRAY,0,0,0,ue,_e.width,_e.height,1,Le,Ge,Re)}E.clearLayerUpdates()}else n.texSubImage3D(t.TEXTURE_2D_ARRAY,0,0,0,0,_e.width,_e.height,_e.depth,Le,Ge,_e.data)}else n.texImage3D(t.TEXTURE_2D_ARRAY,0,$e,_e.width,_e.height,_e.depth,0,Le,Ge,_e.data);else if(E.isData3DTexture)Ze?(_t&&n.texStorage3D(t.TEXTURE_3D,Se,$e,_e.width,_e.height,_e.depth),z&&n.texSubImage3D(t.TEXTURE_3D,0,0,0,0,_e.width,_e.height,_e.depth,Le,Ge,_e.data)):n.texImage3D(t.TEXTURE_3D,0,$e,_e.width,_e.height,_e.depth,0,Le,Ge,_e.data);else if(E.isFramebufferTexture){if(_t)if(Ze)n.texStorage2D(t.TEXTURE_2D,Se,$e,_e.width,_e.height);else{let se=_e.width,ue=_e.height;for(let Re=0;Re<Se;Re++)n.texImage2D(t.TEXTURE_2D,Re,$e,se,ue,0,Le,Ge,null),se>>=1,ue>>=1}}else if(et.length>0){if(Ze&&_t){const se=xe(et[0]);n.texStorage2D(t.TEXTURE_2D,Se,$e,se.width,se.height)}for(let se=0,ue=et.length;se<ue;se++)De=et[se],Ze?z&&n.texSubImage2D(t.TEXTURE_2D,se,0,0,Le,Ge,De):n.texImage2D(t.TEXTURE_2D,se,$e,Le,Ge,De);E.generateMipmaps=!1}else if(Ze){if(_t){const se=xe(_e);n.texStorage2D(t.TEXTURE_2D,Se,$e,se.width,se.height)}z&&n.texSubImage2D(t.TEXTURE_2D,0,0,0,Le,Ge,_e)}else n.texImage2D(t.TEXTURE_2D,0,$e,Le,Ge,_e);d(E)&&h(oe),Ce.__version=ie.version,E.onUpdate&&E.onUpdate(E)}U.__version=E.version}function B(U,E,W){if(E.image.length!==6)return;const oe=X(U,E),ae=E.source;n.bindTexture(t.TEXTURE_CUBE_MAP,U.__webglTexture,t.TEXTURE0+W);const ie=i.get(ae);if(ae.version!==ie.__version||oe===!0){n.activeTexture(t.TEXTURE0+W);const Ce=it.getPrimaries(it.workingColorSpace),we=E.colorSpace===Hi?null:it.getPrimaries(E.colorSpace),Ie=E.colorSpace===Hi||Ce===we?t.NONE:t.BROWSER_DEFAULT_WEBGL;t.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,E.flipY),t.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),t.pixelStorei(t.UNPACK_ALIGNMENT,E.unpackAlignment),t.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ie);const tt=E.isCompressedTexture||E.image[0].isCompressedTexture,_e=E.image[0]&&E.image[0].isDataTexture,Le=[];for(let ue=0;ue<6;ue++)!tt&&!_e?Le[ue]=b(E.image[ue],!0,r.maxCubemapSize):Le[ue]=_e?E.image[ue].image:E.image[ue],Le[ue]=Pe(E,Le[ue]);const Ge=Le[0],$e=s.convert(E.format,E.colorSpace),De=s.convert(E.type),et=R(E.internalFormat,$e,De,E.colorSpace),Ze=E.isVideoTexture!==!0,_t=ie.__version===void 0||oe===!0,z=ae.dataReady;let Se=y(E,Ge);K(t.TEXTURE_CUBE_MAP,E);let se;if(tt){Ze&&_t&&n.texStorage2D(t.TEXTURE_CUBE_MAP,Se,et,Ge.width,Ge.height);for(let ue=0;ue<6;ue++){se=Le[ue].mipmaps;for(let Re=0;Re<se.length;Re++){const Ee=se[Re];E.format!==Xn?$e!==null?Ze?z&&n.compressedTexSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+ue,Re,0,0,Ee.width,Ee.height,$e,Ee.data):n.compressedTexImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+ue,Re,et,Ee.width,Ee.height,0,Ee.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ze?z&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+ue,Re,0,0,Ee.width,Ee.height,$e,De,Ee.data):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+ue,Re,et,Ee.width,Ee.height,0,$e,De,Ee.data)}}}else{if(se=E.mipmaps,Ze&&_t){se.length>0&&Se++;const ue=xe(Le[0]);n.texStorage2D(t.TEXTURE_CUBE_MAP,Se,et,ue.width,ue.height)}for(let ue=0;ue<6;ue++)if(_e){Ze?z&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+ue,0,0,0,Le[ue].width,Le[ue].height,$e,De,Le[ue].data):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+ue,0,et,Le[ue].width,Le[ue].height,0,$e,De,Le[ue].data);for(let Re=0;Re<se.length;Re++){const Ye=se[Re].image[ue].image;Ze?z&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+ue,Re+1,0,0,Ye.width,Ye.height,$e,De,Ye.data):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+ue,Re+1,et,Ye.width,Ye.height,0,$e,De,Ye.data)}}else{Ze?z&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+ue,0,0,0,$e,De,Le[ue]):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+ue,0,et,$e,De,Le[ue]);for(let Re=0;Re<se.length;Re++){const Ee=se[Re];Ze?z&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+ue,Re+1,0,0,$e,De,Ee.image[ue]):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+ue,Re+1,et,$e,De,Ee.image[ue])}}}d(E)&&h(t.TEXTURE_CUBE_MAP),ie.__version=ae.version,E.onUpdate&&E.onUpdate(E)}U.__version=E.version}function H(U,E,W,oe,ae,ie){const Ce=s.convert(W.format,W.colorSpace),we=s.convert(W.type),Ie=R(W.internalFormat,Ce,we,W.colorSpace),tt=i.get(E),_e=i.get(W);if(_e.__renderTarget=E,!tt.__hasExternalTextures){const Le=Math.max(1,E.width>>ie),Ge=Math.max(1,E.height>>ie);ae===t.TEXTURE_3D||ae===t.TEXTURE_2D_ARRAY?n.texImage3D(ae,ie,Ie,Le,Ge,E.depth,0,Ce,we,null):n.texImage2D(ae,ie,Ie,Le,Ge,0,Ce,we,null)}n.bindFramebuffer(t.FRAMEBUFFER,U),Ne(E)?a.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,oe,ae,_e.__webglTexture,0,Me(E)):(ae===t.TEXTURE_2D||ae>=t.TEXTURE_CUBE_MAP_POSITIVE_X&&ae<=t.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&t.framebufferTexture2D(t.FRAMEBUFFER,oe,ae,_e.__webglTexture,ie),n.bindFramebuffer(t.FRAMEBUFFER,null)}function $(U,E,W){if(t.bindRenderbuffer(t.RENDERBUFFER,U),E.depthBuffer){const oe=E.depthTexture,ae=oe&&oe.isDepthTexture?oe.type:null,ie=T(E.stencilBuffer,ae),Ce=E.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,we=Me(E);Ne(E)?a.renderbufferStorageMultisampleEXT(t.RENDERBUFFER,we,ie,E.width,E.height):W?t.renderbufferStorageMultisample(t.RENDERBUFFER,we,ie,E.width,E.height):t.renderbufferStorage(t.RENDERBUFFER,ie,E.width,E.height),t.framebufferRenderbuffer(t.FRAMEBUFFER,Ce,t.RENDERBUFFER,U)}else{const oe=E.textures;for(let ae=0;ae<oe.length;ae++){const ie=oe[ae],Ce=s.convert(ie.format,ie.colorSpace),we=s.convert(ie.type),Ie=R(ie.internalFormat,Ce,we,ie.colorSpace),tt=Me(E);W&&Ne(E)===!1?t.renderbufferStorageMultisample(t.RENDERBUFFER,tt,Ie,E.width,E.height):Ne(E)?a.renderbufferStorageMultisampleEXT(t.RENDERBUFFER,tt,Ie,E.width,E.height):t.renderbufferStorage(t.RENDERBUFFER,Ie,E.width,E.height)}}t.bindRenderbuffer(t.RENDERBUFFER,null)}function J(U,E){if(E&&E.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(n.bindFramebuffer(t.FRAMEBUFFER,U),!(E.depthTexture&&E.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const oe=i.get(E.depthTexture);oe.__renderTarget=E,(!oe.__webglTexture||E.depthTexture.image.width!==E.width||E.depthTexture.image.height!==E.height)&&(E.depthTexture.image.width=E.width,E.depthTexture.image.height=E.height,E.depthTexture.needsUpdate=!0),I(E.depthTexture,0);const ae=oe.__webglTexture,ie=Me(E);if(E.depthTexture.format===ss)Ne(E)?a.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,t.DEPTH_ATTACHMENT,t.TEXTURE_2D,ae,0,ie):t.framebufferTexture2D(t.FRAMEBUFFER,t.DEPTH_ATTACHMENT,t.TEXTURE_2D,ae,0);else if(E.depthTexture.format===vs)Ne(E)?a.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,t.DEPTH_STENCIL_ATTACHMENT,t.TEXTURE_2D,ae,0,ie):t.framebufferTexture2D(t.FRAMEBUFFER,t.DEPTH_STENCIL_ATTACHMENT,t.TEXTURE_2D,ae,0);else throw new Error("Unknown depthTexture format")}function re(U){const E=i.get(U),W=U.isWebGLCubeRenderTarget===!0;if(E.__boundDepthTexture!==U.depthTexture){const oe=U.depthTexture;if(E.__depthDisposeCallback&&E.__depthDisposeCallback(),oe){const ae=()=>{delete E.__boundDepthTexture,delete E.__depthDisposeCallback,oe.removeEventListener("dispose",ae)};oe.addEventListener("dispose",ae),E.__depthDisposeCallback=ae}E.__boundDepthTexture=oe}if(U.depthTexture&&!E.__autoAllocateDepthBuffer){if(W)throw new Error("target.depthTexture not supported in Cube render targets");J(E.__webglFramebuffer,U)}else if(W){E.__webglDepthbuffer=[];for(let oe=0;oe<6;oe++)if(n.bindFramebuffer(t.FRAMEBUFFER,E.__webglFramebuffer[oe]),E.__webglDepthbuffer[oe]===void 0)E.__webglDepthbuffer[oe]=t.createRenderbuffer(),$(E.__webglDepthbuffer[oe],U,!1);else{const ae=U.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,ie=E.__webglDepthbuffer[oe];t.bindRenderbuffer(t.RENDERBUFFER,ie),t.framebufferRenderbuffer(t.FRAMEBUFFER,ae,t.RENDERBUFFER,ie)}}else if(n.bindFramebuffer(t.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer===void 0)E.__webglDepthbuffer=t.createRenderbuffer(),$(E.__webglDepthbuffer,U,!1);else{const oe=U.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,ae=E.__webglDepthbuffer;t.bindRenderbuffer(t.RENDERBUFFER,ae),t.framebufferRenderbuffer(t.FRAMEBUFFER,oe,t.RENDERBUFFER,ae)}n.bindFramebuffer(t.FRAMEBUFFER,null)}function ce(U,E,W){const oe=i.get(U);E!==void 0&&H(oe.__webglFramebuffer,U,U.texture,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,0),W!==void 0&&re(U)}function me(U){const E=U.texture,W=i.get(U),oe=i.get(E);U.addEventListener("dispose",x);const ae=U.textures,ie=U.isWebGLCubeRenderTarget===!0,Ce=ae.length>1;if(Ce||(oe.__webglTexture===void 0&&(oe.__webglTexture=t.createTexture()),oe.__version=E.version,o.memory.textures++),ie){W.__webglFramebuffer=[];for(let we=0;we<6;we++)if(E.mipmaps&&E.mipmaps.length>0){W.__webglFramebuffer[we]=[];for(let Ie=0;Ie<E.mipmaps.length;Ie++)W.__webglFramebuffer[we][Ie]=t.createFramebuffer()}else W.__webglFramebuffer[we]=t.createFramebuffer()}else{if(E.mipmaps&&E.mipmaps.length>0){W.__webglFramebuffer=[];for(let we=0;we<E.mipmaps.length;we++)W.__webglFramebuffer[we]=t.createFramebuffer()}else W.__webglFramebuffer=t.createFramebuffer();if(Ce)for(let we=0,Ie=ae.length;we<Ie;we++){const tt=i.get(ae[we]);tt.__webglTexture===void 0&&(tt.__webglTexture=t.createTexture(),o.memory.textures++)}if(U.samples>0&&Ne(U)===!1){W.__webglMultisampledFramebuffer=t.createFramebuffer(),W.__webglColorRenderbuffer=[],n.bindFramebuffer(t.FRAMEBUFFER,W.__webglMultisampledFramebuffer);for(let we=0;we<ae.length;we++){const Ie=ae[we];W.__webglColorRenderbuffer[we]=t.createRenderbuffer(),t.bindRenderbuffer(t.RENDERBUFFER,W.__webglColorRenderbuffer[we]);const tt=s.convert(Ie.format,Ie.colorSpace),_e=s.convert(Ie.type),Le=R(Ie.internalFormat,tt,_e,Ie.colorSpace,U.isXRRenderTarget===!0),Ge=Me(U);t.renderbufferStorageMultisample(t.RENDERBUFFER,Ge,Le,U.width,U.height),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+we,t.RENDERBUFFER,W.__webglColorRenderbuffer[we])}t.bindRenderbuffer(t.RENDERBUFFER,null),U.depthBuffer&&(W.__webglDepthRenderbuffer=t.createRenderbuffer(),$(W.__webglDepthRenderbuffer,U,!0)),n.bindFramebuffer(t.FRAMEBUFFER,null)}}if(ie){n.bindTexture(t.TEXTURE_CUBE_MAP,oe.__webglTexture),K(t.TEXTURE_CUBE_MAP,E);for(let we=0;we<6;we++)if(E.mipmaps&&E.mipmaps.length>0)for(let Ie=0;Ie<E.mipmaps.length;Ie++)H(W.__webglFramebuffer[we][Ie],U,E,t.COLOR_ATTACHMENT0,t.TEXTURE_CUBE_MAP_POSITIVE_X+we,Ie);else H(W.__webglFramebuffer[we],U,E,t.COLOR_ATTACHMENT0,t.TEXTURE_CUBE_MAP_POSITIVE_X+we,0);d(E)&&h(t.TEXTURE_CUBE_MAP),n.unbindTexture()}else if(Ce){for(let we=0,Ie=ae.length;we<Ie;we++){const tt=ae[we],_e=i.get(tt);n.bindTexture(t.TEXTURE_2D,_e.__webglTexture),K(t.TEXTURE_2D,tt),H(W.__webglFramebuffer,U,tt,t.COLOR_ATTACHMENT0+we,t.TEXTURE_2D,0),d(tt)&&h(t.TEXTURE_2D)}n.unbindTexture()}else{let we=t.TEXTURE_2D;if((U.isWebGL3DRenderTarget||U.isWebGLArrayRenderTarget)&&(we=U.isWebGL3DRenderTarget?t.TEXTURE_3D:t.TEXTURE_2D_ARRAY),n.bindTexture(we,oe.__webglTexture),K(we,E),E.mipmaps&&E.mipmaps.length>0)for(let Ie=0;Ie<E.mipmaps.length;Ie++)H(W.__webglFramebuffer[Ie],U,E,t.COLOR_ATTACHMENT0,we,Ie);else H(W.__webglFramebuffer,U,E,t.COLOR_ATTACHMENT0,we,0);d(E)&&h(we),n.unbindTexture()}U.depthBuffer&&re(U)}function be(U){const E=U.textures;for(let W=0,oe=E.length;W<oe;W++){const ae=E[W];if(d(ae)){const ie=A(U),Ce=i.get(ae).__webglTexture;n.bindTexture(ie,Ce),h(ie),n.unbindTexture()}}}const Ae=[],O=[];function We(U){if(U.samples>0){if(Ne(U)===!1){const E=U.textures,W=U.width,oe=U.height;let ae=t.COLOR_BUFFER_BIT;const ie=U.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,Ce=i.get(U),we=E.length>1;if(we)for(let Ie=0;Ie<E.length;Ie++)n.bindFramebuffer(t.FRAMEBUFFER,Ce.__webglMultisampledFramebuffer),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+Ie,t.RENDERBUFFER,null),n.bindFramebuffer(t.FRAMEBUFFER,Ce.__webglFramebuffer),t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0+Ie,t.TEXTURE_2D,null,0);n.bindFramebuffer(t.READ_FRAMEBUFFER,Ce.__webglMultisampledFramebuffer),n.bindFramebuffer(t.DRAW_FRAMEBUFFER,Ce.__webglFramebuffer);for(let Ie=0;Ie<E.length;Ie++){if(U.resolveDepthBuffer&&(U.depthBuffer&&(ae|=t.DEPTH_BUFFER_BIT),U.stencilBuffer&&U.resolveStencilBuffer&&(ae|=t.STENCIL_BUFFER_BIT)),we){t.framebufferRenderbuffer(t.READ_FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.RENDERBUFFER,Ce.__webglColorRenderbuffer[Ie]);const tt=i.get(E[Ie]).__webglTexture;t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,tt,0)}t.blitFramebuffer(0,0,W,oe,0,0,W,oe,ae,t.NEAREST),c===!0&&(Ae.length=0,O.length=0,Ae.push(t.COLOR_ATTACHMENT0+Ie),U.depthBuffer&&U.resolveDepthBuffer===!1&&(Ae.push(ie),O.push(ie),t.invalidateFramebuffer(t.DRAW_FRAMEBUFFER,O)),t.invalidateFramebuffer(t.READ_FRAMEBUFFER,Ae))}if(n.bindFramebuffer(t.READ_FRAMEBUFFER,null),n.bindFramebuffer(t.DRAW_FRAMEBUFFER,null),we)for(let Ie=0;Ie<E.length;Ie++){n.bindFramebuffer(t.FRAMEBUFFER,Ce.__webglMultisampledFramebuffer),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+Ie,t.RENDERBUFFER,Ce.__webglColorRenderbuffer[Ie]);const tt=i.get(E[Ie]).__webglTexture;n.bindFramebuffer(t.FRAMEBUFFER,Ce.__webglFramebuffer),t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0+Ie,t.TEXTURE_2D,tt,0)}n.bindFramebuffer(t.DRAW_FRAMEBUFFER,Ce.__webglMultisampledFramebuffer)}else if(U.depthBuffer&&U.resolveDepthBuffer===!1&&c){const E=U.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT;t.invalidateFramebuffer(t.DRAW_FRAMEBUFFER,[E])}}}function Me(U){return Math.min(r.maxSamples,U.samples)}function Ne(U){const E=i.get(U);return U.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function de(U){const E=o.render.frame;f.get(U)!==E&&(f.set(U,E),U.update())}function Pe(U,E){const W=U.colorSpace,oe=U.format,ae=U.type;return U.isCompressedTexture===!0||U.isVideoTexture===!0||W!==Ss&&W!==Hi&&(it.getTransfer(W)===ut?(oe!==Xn||ae!==bi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",W)),E}function xe(U){return typeof HTMLImageElement<"u"&&U instanceof HTMLImageElement?(l.width=U.naturalWidth||U.width,l.height=U.naturalHeight||U.height):typeof VideoFrame<"u"&&U instanceof VideoFrame?(l.width=U.displayWidth,l.height=U.displayHeight):(l.width=U.width,l.height=U.height),l}this.allocateTextureUnit=L,this.resetTextureUnits=C,this.setTexture2D=I,this.setTexture2DArray=D,this.setTexture3D=j,this.setTextureCube=Y,this.rebindTextures=ce,this.setupRenderTarget=me,this.updateRenderTargetMipmap=be,this.updateMultisampleRenderTarget=We,this.setupDepthRenderbuffer=re,this.setupFrameBufferTexture=H,this.useMultisampledRTT=Ne}function wx(t,e){function n(i,r=Hi){let s;const o=it.getTransfer(r);if(i===bi)return t.UNSIGNED_BYTE;if(i===If)return t.UNSIGNED_SHORT_4_4_4_4;if(i===Lf)return t.UNSIGNED_SHORT_5_5_5_1;if(i===ep)return t.UNSIGNED_INT_5_9_9_9_REV;if(i===Jh)return t.BYTE;if(i===Qh)return t.SHORT;if(i===ao)return t.UNSIGNED_SHORT;if(i===Pf)return t.INT;if(i===Sr)return t.UNSIGNED_INT;if(i===Jn)return t.FLOAT;if(i===yo)return t.HALF_FLOAT;if(i===tp)return t.ALPHA;if(i===np)return t.RGB;if(i===Xn)return t.RGBA;if(i===ip)return t.LUMINANCE;if(i===rp)return t.LUMINANCE_ALPHA;if(i===ss)return t.DEPTH_COMPONENT;if(i===vs)return t.DEPTH_STENCIL;if(i===Df)return t.RED;if(i===Uf)return t.RED_INTEGER;if(i===sp)return t.RG;if(i===Nf)return t.RG_INTEGER;if(i===kf)return t.RGBA_INTEGER;if(i===ha||i===pa||i===ma||i===_a)if(o===ut)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(i===ha)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===pa)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===ma)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===_a)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(i===ha)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===pa)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===ma)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===_a)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Tl||i===Al||i===Rl||i===Cl)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(i===Tl)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Al)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Rl)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Cl)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Pl||i===Il||i===Ll)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(i===Pl||i===Il)return o===ut?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(i===Ll)return o===ut?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===Dl||i===Ul||i===Nl||i===kl||i===Ol||i===Fl||i===Bl||i===zl||i===Hl||i===Vl||i===Gl||i===Wl||i===Xl||i===$l)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(i===Dl)return o===ut?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Ul)return o===ut?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Nl)return o===ut?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===kl)return o===ut?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Ol)return o===ut?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Fl)return o===ut?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Bl)return o===ut?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===zl)return o===ut?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Hl)return o===ut?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Vl)return o===ut?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Gl)return o===ut?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Wl)return o===ut?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Xl)return o===ut?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===$l)return o===ut?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===ga||i===ql||i===Yl)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(i===ga)return o===ut?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===ql)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Yl)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===op||i===jl||i===Kl||i===Zl)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(i===ga)return s.COMPRESSED_RED_RGTC1_EXT;if(i===jl)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Kl)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Zl)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===gs?t.UNSIGNED_INT_24_8:t[i]!==void 0?t[i]:null}return{convert:n}}class Ex extends Ln{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}}class ns extends wn{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Tx={type:"move"};class Bc{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ns,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ns,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new te,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new te),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ns,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new te,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new te),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const n=this._hand;if(n)for(const i of e.hand.values())this._getHandJoint(n,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,n,i){let r=null,s=null,o=null;const a=this._targetRay,c=this._grip,l=this._hand;if(e&&n.session.visibilityState!=="visible-blurred"){if(l&&e.hand){o=!0;for(const b of e.hand.values()){const d=n.getJointPose(b,i),h=this._getHandJoint(l,b);d!==null&&(h.matrix.fromArray(d.transform.matrix),h.matrix.decompose(h.position,h.rotation,h.scale),h.matrixWorldNeedsUpdate=!0,h.jointRadius=d.radius),h.visible=d!==null}const f=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],m=f.position.distanceTo(u.position),p=.02,_=.005;l.inputState.pinching&&m>p+_?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&m<=p-_&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(s=n.getPose(e.gripSpace,i),s!==null&&(c.matrix.fromArray(s.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,s.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(s.linearVelocity)):c.hasLinearVelocity=!1,s.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(s.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(r=n.getPose(e.targetRaySpace,i),r===null&&s!==null&&(r=s),r!==null&&(a.matrix.fromArray(r.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,r.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(r.linearVelocity)):a.hasLinearVelocity=!1,r.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(r.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Tx)))}return a!==null&&(a.visible=r!==null),c!==null&&(c.visible=s!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(e,n){if(e.joints[n.jointName]===void 0){const i=new ns;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[n.jointName]=i,e.add(i)}return e.joints[n.jointName]}}const Ax=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Rx=`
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

}`;class Cx{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,n,i){if(this.texture===null){const r=new tn,s=e.properties.get(r);s.__webglTexture=n.texture,(n.depthNear!=i.depthNear||n.depthFar!=i.depthFar)&&(this.depthNear=n.depthNear,this.depthFar=n.depthFar),this.texture=r}}getMesh(e){if(this.texture!==null&&this.mesh===null){const n=e.cameras[0].viewport,i=new Ji({vertexShader:Ax,fragmentShader:Rx,uniforms:{depthColor:{value:this.texture},depthWidth:{value:n.z},depthHeight:{value:n.w}}});this.mesh=new ln(new er(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Px extends ws{constructor(e,n){super();const i=this;let r=null,s=1,o=null,a="local-floor",c=1,l=null,f=null,u=null,m=null,p=null,_=null;const b=new Cx,d=n.getContextAttributes();let h=null,A=null;const R=[],T=[],y=new pt;let M=null;const x=new Ln;x.viewport=new Rt;const S=new Ln;S.viewport=new Rt;const g=[x,S],v=new Ex;let w=null,C=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(N){let B=R[N];return B===void 0&&(B=new Bc,R[N]=B),B.getTargetRaySpace()},this.getControllerGrip=function(N){let B=R[N];return B===void 0&&(B=new Bc,R[N]=B),B.getGripSpace()},this.getHand=function(N){let B=R[N];return B===void 0&&(B=new Bc,R[N]=B),B.getHandSpace()};function L(N){const B=T.indexOf(N.inputSource);if(B===-1)return;const H=R[B];H!==void 0&&(H.update(N.inputSource,N.frame,l||o),H.dispatchEvent({type:N.type,data:N.inputSource}))}function k(){r.removeEventListener("select",L),r.removeEventListener("selectstart",L),r.removeEventListener("selectend",L),r.removeEventListener("squeeze",L),r.removeEventListener("squeezestart",L),r.removeEventListener("squeezeend",L),r.removeEventListener("end",k),r.removeEventListener("inputsourceschange",I);for(let N=0;N<R.length;N++){const B=T[N];B!==null&&(T[N]=null,R[N].disconnect(B))}w=null,C=null,b.reset(),e.setRenderTarget(h),p=null,m=null,u=null,r=null,A=null,X.stop(),i.isPresenting=!1,e.setPixelRatio(M),e.setSize(y.width,y.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(N){s=N,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(N){a=N,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(N){l=N},this.getBaseLayer=function(){return m!==null?m:p},this.getBinding=function(){return u},this.getFrame=function(){return _},this.getSession=function(){return r},this.setSession=async function(N){if(r=N,r!==null){if(h=e.getRenderTarget(),r.addEventListener("select",L),r.addEventListener("selectstart",L),r.addEventListener("selectend",L),r.addEventListener("squeeze",L),r.addEventListener("squeezestart",L),r.addEventListener("squeezeend",L),r.addEventListener("end",k),r.addEventListener("inputsourceschange",I),d.xrCompatible!==!0&&await n.makeXRCompatible(),M=e.getPixelRatio(),e.getSize(y),r.renderState.layers===void 0){const B={antialias:d.antialias,alpha:!0,depth:d.depth,stencil:d.stencil,framebufferScaleFactor:s};p=new XRWebGLLayer(r,n,B),r.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),A=new wr(p.framebufferWidth,p.framebufferHeight,{format:Xn,type:bi,colorSpace:e.outputColorSpace,stencilBuffer:d.stencil})}else{let B=null,H=null,$=null;d.depth&&($=d.stencil?n.DEPTH24_STENCIL8:n.DEPTH_COMPONENT24,B=d.stencil?vs:ss,H=d.stencil?gs:Sr);const J={colorFormat:n.RGBA8,depthFormat:$,scaleFactor:s};u=new XRWebGLBinding(r,n),m=u.createProjectionLayer(J),r.updateRenderState({layers:[m]}),e.setPixelRatio(1),e.setSize(m.textureWidth,m.textureHeight,!1),A=new wr(m.textureWidth,m.textureHeight,{format:Xn,type:bi,depthTexture:new bp(m.textureWidth,m.textureHeight,H,void 0,void 0,void 0,void 0,void 0,void 0,B),stencilBuffer:d.stencil,colorSpace:e.outputColorSpace,samples:d.antialias?4:0,resolveDepthBuffer:m.ignoreDepthValues===!1})}A.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await r.requestReferenceSpace(a),X.setContext(r),X.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return b.getDepthTexture()};function I(N){for(let B=0;B<N.removed.length;B++){const H=N.removed[B],$=T.indexOf(H);$>=0&&(T[$]=null,R[$].disconnect(H))}for(let B=0;B<N.added.length;B++){const H=N.added[B];let $=T.indexOf(H);if($===-1){for(let re=0;re<R.length;re++)if(re>=T.length){T.push(H),$=re;break}else if(T[re]===null){T[re]=H,$=re;break}if($===-1)break}const J=R[$];J&&J.connect(H)}}const D=new te,j=new te;function Y(N,B,H){D.setFromMatrixPosition(B.matrixWorld),j.setFromMatrixPosition(H.matrixWorld);const $=D.distanceTo(j),J=B.projectionMatrix.elements,re=H.projectionMatrix.elements,ce=J[14]/(J[10]-1),me=J[14]/(J[10]+1),be=(J[9]+1)/J[5],Ae=(J[9]-1)/J[5],O=(J[8]-1)/J[0],We=(re[8]+1)/re[0],Me=ce*O,Ne=ce*We,de=$/(-O+We),Pe=de*-O;if(B.matrixWorld.decompose(N.position,N.quaternion,N.scale),N.translateX(Pe),N.translateZ(de),N.matrixWorld.compose(N.position,N.quaternion,N.scale),N.matrixWorldInverse.copy(N.matrixWorld).invert(),J[10]===-1)N.projectionMatrix.copy(B.projectionMatrix),N.projectionMatrixInverse.copy(B.projectionMatrixInverse);else{const xe=ce+de,U=me+de,E=Me-Pe,W=Ne+($-Pe),oe=be*me/U*xe,ae=Ae*me/U*xe;N.projectionMatrix.makePerspective(E,W,oe,ae,xe,U),N.projectionMatrixInverse.copy(N.projectionMatrix).invert()}}function Z(N,B){B===null?N.matrixWorld.copy(N.matrix):N.matrixWorld.multiplyMatrices(B.matrixWorld,N.matrix),N.matrixWorldInverse.copy(N.matrixWorld).invert()}this.updateCamera=function(N){if(r===null)return;let B=N.near,H=N.far;b.texture!==null&&(b.depthNear>0&&(B=b.depthNear),b.depthFar>0&&(H=b.depthFar)),v.near=S.near=x.near=B,v.far=S.far=x.far=H,(w!==v.near||C!==v.far)&&(r.updateRenderState({depthNear:v.near,depthFar:v.far}),w=v.near,C=v.far),x.layers.mask=N.layers.mask|2,S.layers.mask=N.layers.mask|4,v.layers.mask=x.layers.mask|S.layers.mask;const $=N.parent,J=v.cameras;Z(v,$);for(let re=0;re<J.length;re++)Z(J[re],$);J.length===2?Y(v,x,S):v.projectionMatrix.copy(x.projectionMatrix),ne(N,v,$)};function ne(N,B,H){H===null?N.matrix.copy(B.matrixWorld):(N.matrix.copy(H.matrixWorld),N.matrix.invert(),N.matrix.multiply(B.matrixWorld)),N.matrix.decompose(N.position,N.quaternion,N.scale),N.updateMatrixWorld(!0),N.projectionMatrix.copy(B.projectionMatrix),N.projectionMatrixInverse.copy(B.projectionMatrixInverse),N.isPerspectiveCamera&&(N.fov=co*2*Math.atan(1/N.projectionMatrix.elements[5]),N.zoom=1)}this.getCamera=function(){return v},this.getFoveation=function(){if(!(m===null&&p===null))return c},this.setFoveation=function(N){c=N,m!==null&&(m.fixedFoveation=N),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=N)},this.hasDepthSensing=function(){return b.texture!==null},this.getDepthSensingMesh=function(){return b.getMesh(v)};let F=null;function K(N,B){if(f=B.getViewerPose(l||o),_=B,f!==null){const H=f.views;p!==null&&(e.setRenderTargetFramebuffer(A,p.framebuffer),e.setRenderTarget(A));let $=!1;H.length!==v.cameras.length&&(v.cameras.length=0,$=!0);for(let re=0;re<H.length;re++){const ce=H[re];let me=null;if(p!==null)me=p.getViewport(ce);else{const Ae=u.getViewSubImage(m,ce);me=Ae.viewport,re===0&&(e.setRenderTargetTextures(A,Ae.colorTexture,m.ignoreDepthValues?void 0:Ae.depthStencilTexture),e.setRenderTarget(A))}let be=g[re];be===void 0&&(be=new Ln,be.layers.enable(re),be.viewport=new Rt,g[re]=be),be.matrix.fromArray(ce.transform.matrix),be.matrix.decompose(be.position,be.quaternion,be.scale),be.projectionMatrix.fromArray(ce.projectionMatrix),be.projectionMatrixInverse.copy(be.projectionMatrix).invert(),be.viewport.set(me.x,me.y,me.width,me.height),re===0&&(v.matrix.copy(be.matrix),v.matrix.decompose(v.position,v.quaternion,v.scale)),$===!0&&v.cameras.push(be)}const J=r.enabledFeatures;if(J&&J.includes("depth-sensing")){const re=u.getDepthInformation(H[0]);re&&re.isValid&&re.texture&&b.init(e,re,r.renderState)}}for(let H=0;H<R.length;H++){const $=T[H],J=R[H];$!==null&&J!==void 0&&J.update($,B,l||o)}F&&F(N,B),B.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:B}),_=null}const X=new xp;X.setAnimationLoop(K),this.setAnimationLoop=function(N){F=N},this.dispose=function(){}}}const cr=new yi,Ix=new xt;function Lx(t,e){function n(d,h){d.matrixAutoUpdate===!0&&d.updateMatrix(),h.value.copy(d.matrix)}function i(d,h){h.color.getRGB(d.fogColor.value,mp(t)),h.isFog?(d.fogNear.value=h.near,d.fogFar.value=h.far):h.isFogExp2&&(d.fogDensity.value=h.density)}function r(d,h,A,R,T){h.isMeshBasicMaterial||h.isMeshLambertMaterial?s(d,h):h.isMeshToonMaterial?(s(d,h),u(d,h)):h.isMeshPhongMaterial?(s(d,h),f(d,h)):h.isMeshStandardMaterial?(s(d,h),m(d,h),h.isMeshPhysicalMaterial&&p(d,h,T)):h.isMeshMatcapMaterial?(s(d,h),_(d,h)):h.isMeshDepthMaterial?s(d,h):h.isMeshDistanceMaterial?(s(d,h),b(d,h)):h.isMeshNormalMaterial?s(d,h):h.isLineBasicMaterial?(o(d,h),h.isLineDashedMaterial&&a(d,h)):h.isPointsMaterial?c(d,h,A,R):h.isSpriteMaterial?l(d,h):h.isShadowMaterial?(d.color.value.copy(h.color),d.opacity.value=h.opacity):h.isShaderMaterial&&(h.uniformsNeedUpdate=!1)}function s(d,h){d.opacity.value=h.opacity,h.color&&d.diffuse.value.copy(h.color),h.emissive&&d.emissive.value.copy(h.emissive).multiplyScalar(h.emissiveIntensity),h.map&&(d.map.value=h.map,n(h.map,d.mapTransform)),h.alphaMap&&(d.alphaMap.value=h.alphaMap,n(h.alphaMap,d.alphaMapTransform)),h.bumpMap&&(d.bumpMap.value=h.bumpMap,n(h.bumpMap,d.bumpMapTransform),d.bumpScale.value=h.bumpScale,h.side===fn&&(d.bumpScale.value*=-1)),h.normalMap&&(d.normalMap.value=h.normalMap,n(h.normalMap,d.normalMapTransform),d.normalScale.value.copy(h.normalScale),h.side===fn&&d.normalScale.value.negate()),h.displacementMap&&(d.displacementMap.value=h.displacementMap,n(h.displacementMap,d.displacementMapTransform),d.displacementScale.value=h.displacementScale,d.displacementBias.value=h.displacementBias),h.emissiveMap&&(d.emissiveMap.value=h.emissiveMap,n(h.emissiveMap,d.emissiveMapTransform)),h.specularMap&&(d.specularMap.value=h.specularMap,n(h.specularMap,d.specularMapTransform)),h.alphaTest>0&&(d.alphaTest.value=h.alphaTest);const A=e.get(h),R=A.envMap,T=A.envMapRotation;R&&(d.envMap.value=R,cr.copy(T),cr.x*=-1,cr.y*=-1,cr.z*=-1,R.isCubeTexture&&R.isRenderTargetTexture===!1&&(cr.y*=-1,cr.z*=-1),d.envMapRotation.value.setFromMatrix4(Ix.makeRotationFromEuler(cr)),d.flipEnvMap.value=R.isCubeTexture&&R.isRenderTargetTexture===!1?-1:1,d.reflectivity.value=h.reflectivity,d.ior.value=h.ior,d.refractionRatio.value=h.refractionRatio),h.lightMap&&(d.lightMap.value=h.lightMap,d.lightMapIntensity.value=h.lightMapIntensity,n(h.lightMap,d.lightMapTransform)),h.aoMap&&(d.aoMap.value=h.aoMap,d.aoMapIntensity.value=h.aoMapIntensity,n(h.aoMap,d.aoMapTransform))}function o(d,h){d.diffuse.value.copy(h.color),d.opacity.value=h.opacity,h.map&&(d.map.value=h.map,n(h.map,d.mapTransform))}function a(d,h){d.dashSize.value=h.dashSize,d.totalSize.value=h.dashSize+h.gapSize,d.scale.value=h.scale}function c(d,h,A,R){d.diffuse.value.copy(h.color),d.opacity.value=h.opacity,d.size.value=h.size*A,d.scale.value=R*.5,h.map&&(d.map.value=h.map,n(h.map,d.uvTransform)),h.alphaMap&&(d.alphaMap.value=h.alphaMap,n(h.alphaMap,d.alphaMapTransform)),h.alphaTest>0&&(d.alphaTest.value=h.alphaTest)}function l(d,h){d.diffuse.value.copy(h.color),d.opacity.value=h.opacity,d.rotation.value=h.rotation,h.map&&(d.map.value=h.map,n(h.map,d.mapTransform)),h.alphaMap&&(d.alphaMap.value=h.alphaMap,n(h.alphaMap,d.alphaMapTransform)),h.alphaTest>0&&(d.alphaTest.value=h.alphaTest)}function f(d,h){d.specular.value.copy(h.specular),d.shininess.value=Math.max(h.shininess,1e-4)}function u(d,h){h.gradientMap&&(d.gradientMap.value=h.gradientMap)}function m(d,h){d.metalness.value=h.metalness,h.metalnessMap&&(d.metalnessMap.value=h.metalnessMap,n(h.metalnessMap,d.metalnessMapTransform)),d.roughness.value=h.roughness,h.roughnessMap&&(d.roughnessMap.value=h.roughnessMap,n(h.roughnessMap,d.roughnessMapTransform)),h.envMap&&(d.envMapIntensity.value=h.envMapIntensity)}function p(d,h,A){d.ior.value=h.ior,h.sheen>0&&(d.sheenColor.value.copy(h.sheenColor).multiplyScalar(h.sheen),d.sheenRoughness.value=h.sheenRoughness,h.sheenColorMap&&(d.sheenColorMap.value=h.sheenColorMap,n(h.sheenColorMap,d.sheenColorMapTransform)),h.sheenRoughnessMap&&(d.sheenRoughnessMap.value=h.sheenRoughnessMap,n(h.sheenRoughnessMap,d.sheenRoughnessMapTransform))),h.clearcoat>0&&(d.clearcoat.value=h.clearcoat,d.clearcoatRoughness.value=h.clearcoatRoughness,h.clearcoatMap&&(d.clearcoatMap.value=h.clearcoatMap,n(h.clearcoatMap,d.clearcoatMapTransform)),h.clearcoatRoughnessMap&&(d.clearcoatRoughnessMap.value=h.clearcoatRoughnessMap,n(h.clearcoatRoughnessMap,d.clearcoatRoughnessMapTransform)),h.clearcoatNormalMap&&(d.clearcoatNormalMap.value=h.clearcoatNormalMap,n(h.clearcoatNormalMap,d.clearcoatNormalMapTransform),d.clearcoatNormalScale.value.copy(h.clearcoatNormalScale),h.side===fn&&d.clearcoatNormalScale.value.negate())),h.dispersion>0&&(d.dispersion.value=h.dispersion),h.iridescence>0&&(d.iridescence.value=h.iridescence,d.iridescenceIOR.value=h.iridescenceIOR,d.iridescenceThicknessMinimum.value=h.iridescenceThicknessRange[0],d.iridescenceThicknessMaximum.value=h.iridescenceThicknessRange[1],h.iridescenceMap&&(d.iridescenceMap.value=h.iridescenceMap,n(h.iridescenceMap,d.iridescenceMapTransform)),h.iridescenceThicknessMap&&(d.iridescenceThicknessMap.value=h.iridescenceThicknessMap,n(h.iridescenceThicknessMap,d.iridescenceThicknessMapTransform))),h.transmission>0&&(d.transmission.value=h.transmission,d.transmissionSamplerMap.value=A.texture,d.transmissionSamplerSize.value.set(A.width,A.height),h.transmissionMap&&(d.transmissionMap.value=h.transmissionMap,n(h.transmissionMap,d.transmissionMapTransform)),d.thickness.value=h.thickness,h.thicknessMap&&(d.thicknessMap.value=h.thicknessMap,n(h.thicknessMap,d.thicknessMapTransform)),d.attenuationDistance.value=h.attenuationDistance,d.attenuationColor.value.copy(h.attenuationColor)),h.anisotropy>0&&(d.anisotropyVector.value.set(h.anisotropy*Math.cos(h.anisotropyRotation),h.anisotropy*Math.sin(h.anisotropyRotation)),h.anisotropyMap&&(d.anisotropyMap.value=h.anisotropyMap,n(h.anisotropyMap,d.anisotropyMapTransform))),d.specularIntensity.value=h.specularIntensity,d.specularColor.value.copy(h.specularColor),h.specularColorMap&&(d.specularColorMap.value=h.specularColorMap,n(h.specularColorMap,d.specularColorMapTransform)),h.specularIntensityMap&&(d.specularIntensityMap.value=h.specularIntensityMap,n(h.specularIntensityMap,d.specularIntensityMapTransform))}function _(d,h){h.matcap&&(d.matcap.value=h.matcap)}function b(d,h){const A=e.get(h).light;d.referencePosition.value.setFromMatrixPosition(A.matrixWorld),d.nearDistance.value=A.shadow.camera.near,d.farDistance.value=A.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:r}}function Dx(t,e,n,i){let r={},s={},o=[];const a=t.getParameter(t.MAX_UNIFORM_BUFFER_BINDINGS);function c(A,R){const T=R.program;i.uniformBlockBinding(A,T)}function l(A,R){let T=r[A.id];T===void 0&&(_(A),T=f(A),r[A.id]=T,A.addEventListener("dispose",d));const y=R.program;i.updateUBOMapping(A,y);const M=e.render.frame;s[A.id]!==M&&(m(A),s[A.id]=M)}function f(A){const R=u();A.__bindingPointIndex=R;const T=t.createBuffer(),y=A.__size,M=A.usage;return t.bindBuffer(t.UNIFORM_BUFFER,T),t.bufferData(t.UNIFORM_BUFFER,y,M),t.bindBuffer(t.UNIFORM_BUFFER,null),t.bindBufferBase(t.UNIFORM_BUFFER,R,T),T}function u(){for(let A=0;A<a;A++)if(o.indexOf(A)===-1)return o.push(A),A;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function m(A){const R=r[A.id],T=A.uniforms,y=A.__cache;t.bindBuffer(t.UNIFORM_BUFFER,R);for(let M=0,x=T.length;M<x;M++){const S=Array.isArray(T[M])?T[M]:[T[M]];for(let g=0,v=S.length;g<v;g++){const w=S[g];if(p(w,M,g,y)===!0){const C=w.__offset,L=Array.isArray(w.value)?w.value:[w.value];let k=0;for(let I=0;I<L.length;I++){const D=L[I],j=b(D);typeof D=="number"||typeof D=="boolean"?(w.__data[0]=D,t.bufferSubData(t.UNIFORM_BUFFER,C+k,w.__data)):D.isMatrix3?(w.__data[0]=D.elements[0],w.__data[1]=D.elements[1],w.__data[2]=D.elements[2],w.__data[3]=0,w.__data[4]=D.elements[3],w.__data[5]=D.elements[4],w.__data[6]=D.elements[5],w.__data[7]=0,w.__data[8]=D.elements[6],w.__data[9]=D.elements[7],w.__data[10]=D.elements[8],w.__data[11]=0):(D.toArray(w.__data,k),k+=j.storage/Float32Array.BYTES_PER_ELEMENT)}t.bufferSubData(t.UNIFORM_BUFFER,C,w.__data)}}}t.bindBuffer(t.UNIFORM_BUFFER,null)}function p(A,R,T,y){const M=A.value,x=R+"_"+T;if(y[x]===void 0)return typeof M=="number"||typeof M=="boolean"?y[x]=M:y[x]=M.clone(),!0;{const S=y[x];if(typeof M=="number"||typeof M=="boolean"){if(S!==M)return y[x]=M,!0}else if(S.equals(M)===!1)return S.copy(M),!0}return!1}function _(A){const R=A.uniforms;let T=0;const y=16;for(let x=0,S=R.length;x<S;x++){const g=Array.isArray(R[x])?R[x]:[R[x]];for(let v=0,w=g.length;v<w;v++){const C=g[v],L=Array.isArray(C.value)?C.value:[C.value];for(let k=0,I=L.length;k<I;k++){const D=L[k],j=b(D),Y=T%y,Z=Y%j.boundary,ne=Y+Z;T+=Z,ne!==0&&y-ne<j.storage&&(T+=y-ne),C.__data=new Float32Array(j.storage/Float32Array.BYTES_PER_ELEMENT),C.__offset=T,T+=j.storage}}}const M=T%y;return M>0&&(T+=y-M),A.__size=T,A.__cache={},this}function b(A){const R={boundary:0,storage:0};return typeof A=="number"||typeof A=="boolean"?(R.boundary=4,R.storage=4):A.isVector2?(R.boundary=8,R.storage=8):A.isVector3||A.isColor?(R.boundary=16,R.storage=12):A.isVector4?(R.boundary=16,R.storage=16):A.isMatrix3?(R.boundary=48,R.storage=48):A.isMatrix4?(R.boundary=64,R.storage=64):A.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",A),R}function d(A){const R=A.target;R.removeEventListener("dispose",d);const T=o.indexOf(R.__bindingPointIndex);o.splice(T,1),t.deleteBuffer(r[R.id]),delete r[R.id],delete s[R.id]}function h(){for(const A in r)t.deleteBuffer(r[A]);o=[],r={},s={}}return{bind:c,update:l,dispose:h}}class Ux{constructor(e={}){const{canvas:n=b_(),context:i=null,depth:r=!0,stencil:s=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:f="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:m=!1}=e;this.isWebGLRenderer=!0;let p;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=i.getContextAttributes().alpha}else p=o;const _=new Uint32Array(4),b=new Int32Array(4);let d=null,h=null;const A=[],R=[];this.domElement=n,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Zt,this.toneMapping=qi,this.toneMappingExposure=1;const T=this;let y=!1,M=0,x=0,S=null,g=-1,v=null;const w=new Rt,C=new Rt;let L=null;const k=new at(0);let I=0,D=n.width,j=n.height,Y=1,Z=null,ne=null;const F=new Rt(0,0,D,j),K=new Rt(0,0,D,j);let X=!1;const N=new vp;let B=!1,H=!1;const $=new xt,J=new xt,re=new te,ce=new Rt,me={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let be=!1;function Ae(){return S===null?Y:1}let O=i;function We(P,V){return n.getContext(P,V)}try{const P={alpha:!0,depth:r,stencil:s,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:f,failIfMajorPerformanceCaveat:u};if("setAttribute"in n&&n.setAttribute("data-engine",`three.js r${Cf}`),n.addEventListener("webglcontextlost",ue,!1),n.addEventListener("webglcontextrestored",Re,!1),n.addEventListener("webglcontextcreationerror",Ee,!1),O===null){const V="webgl2";if(O=We(V,P),O===null)throw We(V)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(P){throw console.error("THREE.WebGLRenderer: "+P.message),P}let Me,Ne,de,Pe,xe,U,E,W,oe,ae,ie,Ce,we,Ie,tt,_e,Le,Ge,$e,De,et,Ze,_t,z;function Se(){Me=new B2(O),Me.init(),Ze=new wx(O,Me),Ne=new L2(O,Me,e,Ze),de=new yx(O,Me),Ne.reverseDepthBuffer&&m&&de.buffers.depth.setReversed(!0),Pe=new V2(O),xe=new ox,U=new Sx(O,Me,de,xe,Ne,Ze,Pe),E=new U2(T),W=new F2(T),oe=new Y_(O),_t=new P2(O,oe),ae=new z2(O,oe,Pe,_t),ie=new W2(O,ae,oe,Pe),$e=new G2(O,Ne,U),_e=new D2(xe),Ce=new sx(T,E,W,Me,Ne,_t,_e),we=new Lx(T,xe),Ie=new cx,tt=new px(Me),Ge=new C2(T,E,W,de,ie,p,c),Le=new xx(T,ie,Ne),z=new Dx(O,Pe,Ne,de),De=new I2(O,Me,Pe),et=new H2(O,Me,Pe),Pe.programs=Ce.programs,T.capabilities=Ne,T.extensions=Me,T.properties=xe,T.renderLists=Ie,T.shadowMap=Le,T.state=de,T.info=Pe}Se();const se=new Px(T,O);this.xr=se,this.getContext=function(){return O},this.getContextAttributes=function(){return O.getContextAttributes()},this.forceContextLoss=function(){const P=Me.get("WEBGL_lose_context");P&&P.loseContext()},this.forceContextRestore=function(){const P=Me.get("WEBGL_lose_context");P&&P.restoreContext()},this.getPixelRatio=function(){return Y},this.setPixelRatio=function(P){P!==void 0&&(Y=P,this.setSize(D,j,!1))},this.getSize=function(P){return P.set(D,j)},this.setSize=function(P,V,Q=!0){if(se.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}D=P,j=V,n.width=Math.floor(P*Y),n.height=Math.floor(V*Y),Q===!0&&(n.style.width=P+"px",n.style.height=V+"px"),this.setViewport(0,0,P,V)},this.getDrawingBufferSize=function(P){return P.set(D*Y,j*Y).floor()},this.setDrawingBufferSize=function(P,V,Q){D=P,j=V,Y=Q,n.width=Math.floor(P*Q),n.height=Math.floor(V*Q),this.setViewport(0,0,P,V)},this.getCurrentViewport=function(P){return P.copy(w)},this.getViewport=function(P){return P.copy(F)},this.setViewport=function(P,V,Q,ee){P.isVector4?F.set(P.x,P.y,P.z,P.w):F.set(P,V,Q,ee),de.viewport(w.copy(F).multiplyScalar(Y).round())},this.getScissor=function(P){return P.copy(K)},this.setScissor=function(P,V,Q,ee){P.isVector4?K.set(P.x,P.y,P.z,P.w):K.set(P,V,Q,ee),de.scissor(C.copy(K).multiplyScalar(Y).round())},this.getScissorTest=function(){return X},this.setScissorTest=function(P){de.setScissorTest(X=P)},this.setOpaqueSort=function(P){Z=P},this.setTransparentSort=function(P){ne=P},this.getClearColor=function(P){return P.copy(Ge.getClearColor())},this.setClearColor=function(){Ge.setClearColor.apply(Ge,arguments)},this.getClearAlpha=function(){return Ge.getClearAlpha()},this.setClearAlpha=function(){Ge.setClearAlpha.apply(Ge,arguments)},this.clear=function(P=!0,V=!0,Q=!0){let ee=0;if(P){let G=!1;if(S!==null){const ge=S.texture.format;G=ge===kf||ge===Nf||ge===Uf}if(G){const ge=S.texture.type,Te=ge===bi||ge===Sr||ge===ao||ge===gs||ge===If||ge===Lf,ke=Ge.getClearColor(),Oe=Ge.getClearAlpha(),qe=ke.r,je=ke.g,Fe=ke.b;Te?(_[0]=qe,_[1]=je,_[2]=Fe,_[3]=Oe,O.clearBufferuiv(O.COLOR,0,_)):(b[0]=qe,b[1]=je,b[2]=Fe,b[3]=Oe,O.clearBufferiv(O.COLOR,0,b))}else ee|=O.COLOR_BUFFER_BIT}V&&(ee|=O.DEPTH_BUFFER_BIT),Q&&(ee|=O.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),O.clear(ee)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){n.removeEventListener("webglcontextlost",ue,!1),n.removeEventListener("webglcontextrestored",Re,!1),n.removeEventListener("webglcontextcreationerror",Ee,!1),Ie.dispose(),tt.dispose(),xe.dispose(),E.dispose(),W.dispose(),ie.dispose(),_t.dispose(),z.dispose(),Ce.dispose(),se.dispose(),se.removeEventListener("sessionstart",xu),se.removeEventListener("sessionend",bu),nr.stop()};function ue(P){P.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),y=!0}function Re(){console.log("THREE.WebGLRenderer: Context Restored."),y=!1;const P=Pe.autoReset,V=Le.enabled,Q=Le.autoUpdate,ee=Le.needsUpdate,G=Le.type;Se(),Pe.autoReset=P,Le.enabled=V,Le.autoUpdate=Q,Le.needsUpdate=ee,Le.type=G}function Ee(P){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",P.statusMessage)}function Ye(P){const V=P.target;V.removeEventListener("dispose",Ye),At(V)}function At(P){$t(P),xe.remove(P)}function $t(P){const V=xe.get(P).programs;V!==void 0&&(V.forEach(function(Q){Ce.releaseProgram(Q)}),P.isShaderMaterial&&Ce.releaseShaderCache(P))}this.renderBufferDirect=function(P,V,Q,ee,G,ge){V===null&&(V=me);const Te=G.isMesh&&G.matrixWorld.determinant()<0,ke=u0(P,V,Q,ee,G);de.setMaterial(ee,Te);let Oe=Q.index,qe=1;if(ee.wireframe===!0){if(Oe=ae.getWireframeAttribute(Q),Oe===void 0)return;qe=2}const je=Q.drawRange,Fe=Q.attributes.position;let st=je.start*qe,gt=(je.start+je.count)*qe;ge!==null&&(st=Math.max(st,ge.start*qe),gt=Math.min(gt,(ge.start+ge.count)*qe)),Oe!==null?(st=Math.max(st,0),gt=Math.min(gt,Oe.count)):Fe!=null&&(st=Math.max(st,0),gt=Math.min(gt,Fe.count));const bt=gt-st;if(bt<0||bt===1/0)return;_t.setup(G,ee,ke,Q,Oe);let un,ct=De;if(Oe!==null&&(un=oe.get(Oe),ct=et,ct.setIndex(un)),G.isMesh)ee.wireframe===!0?(de.setLineWidth(ee.wireframeLinewidth*Ae()),ct.setMode(O.LINES)):ct.setMode(O.TRIANGLES);else if(G.isLine){let Be=ee.linewidth;Be===void 0&&(Be=1),de.setLineWidth(Be*Ae()),G.isLineSegments?ct.setMode(O.LINES):G.isLineLoop?ct.setMode(O.LINE_LOOP):ct.setMode(O.LINE_STRIP)}else G.isPoints?ct.setMode(O.POINTS):G.isSprite&&ct.setMode(O.TRIANGLES);if(G.isBatchedMesh)if(G._multiDrawInstances!==null)ct.renderMultiDrawInstances(G._multiDrawStarts,G._multiDrawCounts,G._multiDrawCount,G._multiDrawInstances);else if(Me.get("WEBGL_multi_draw"))ct.renderMultiDraw(G._multiDrawStarts,G._multiDrawCounts,G._multiDrawCount);else{const Be=G._multiDrawStarts,ni=G._multiDrawCounts,lt=G._multiDrawCount,On=Oe?oe.get(Oe).bytesPerElement:1,Cr=xe.get(ee).currentProgram.getUniforms();for(let vn=0;vn<lt;vn++)Cr.setValue(O,"_gl_DrawID",vn),ct.render(Be[vn]/On,ni[vn])}else if(G.isInstancedMesh)ct.renderInstances(st,bt,G.count);else if(Q.isInstancedBufferGeometry){const Be=Q._maxInstanceCount!==void 0?Q._maxInstanceCount:1/0,ni=Math.min(Q.instanceCount,Be);ct.renderInstances(st,bt,ni)}else ct.render(st,bt)};function ft(P,V,Q){P.transparent===!0&&P.side===Vn&&P.forceSinglePass===!1?(P.side=fn,P.needsUpdate=!0,Io(P,V,Q),P.side=Zi,P.needsUpdate=!0,Io(P,V,Q),P.side=Vn):Io(P,V,Q)}this.compile=function(P,V,Q=null){Q===null&&(Q=P),h=tt.get(Q),h.init(V),R.push(h),Q.traverseVisible(function(G){G.isLight&&G.layers.test(V.layers)&&(h.pushLight(G),G.castShadow&&h.pushShadow(G))}),P!==Q&&P.traverseVisible(function(G){G.isLight&&G.layers.test(V.layers)&&(h.pushLight(G),G.castShadow&&h.pushShadow(G))}),h.setupLights();const ee=new Set;return P.traverse(function(G){if(!(G.isMesh||G.isPoints||G.isLine||G.isSprite))return;const ge=G.material;if(ge)if(Array.isArray(ge))for(let Te=0;Te<ge.length;Te++){const ke=ge[Te];ft(ke,Q,G),ee.add(ke)}else ft(ge,Q,G),ee.add(ge)}),R.pop(),h=null,ee},this.compileAsync=function(P,V,Q=null){const ee=this.compile(P,V,Q);return new Promise(G=>{function ge(){if(ee.forEach(function(Te){xe.get(Te).currentProgram.isReady()&&ee.delete(Te)}),ee.size===0){G(P);return}setTimeout(ge,10)}Me.get("KHR_parallel_shader_compile")!==null?ge():setTimeout(ge,10)})};let kn=null;function ti(P){kn&&kn(P)}function xu(){nr.stop()}function bu(){nr.start()}const nr=new xp;nr.setAnimationLoop(ti),typeof self<"u"&&nr.setContext(self),this.setAnimationLoop=function(P){kn=P,se.setAnimationLoop(P),P===null?nr.stop():nr.start()},se.addEventListener("sessionstart",xu),se.addEventListener("sessionend",bu),this.render=function(P,V){if(V!==void 0&&V.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(y===!0)return;if(P.matrixWorldAutoUpdate===!0&&P.updateMatrixWorld(),V.parent===null&&V.matrixWorldAutoUpdate===!0&&V.updateMatrixWorld(),se.enabled===!0&&se.isPresenting===!0&&(se.cameraAutoUpdate===!0&&se.updateCamera(V),V=se.getCamera()),P.isScene===!0&&P.onBeforeRender(T,P,V,S),h=tt.get(P,R.length),h.init(V),R.push(h),J.multiplyMatrices(V.projectionMatrix,V.matrixWorldInverse),N.setFromProjectionMatrix(J),H=this.localClippingEnabled,B=_e.init(this.clippingPlanes,H),d=Ie.get(P,A.length),d.init(),A.push(d),se.enabled===!0&&se.isPresenting===!0){const ge=T.xr.getDepthSensingMesh();ge!==null&&uc(ge,V,-1/0,T.sortObjects)}uc(P,V,0,T.sortObjects),d.finish(),T.sortObjects===!0&&d.sort(Z,ne),be=se.enabled===!1||se.isPresenting===!1||se.hasDepthSensing()===!1,be&&Ge.addToRenderList(d,P),this.info.render.frame++,B===!0&&_e.beginShadows();const Q=h.state.shadowsArray;Le.render(Q,P,V),B===!0&&_e.endShadows(),this.info.autoReset===!0&&this.info.reset();const ee=d.opaque,G=d.transmissive;if(h.setupLights(),V.isArrayCamera){const ge=V.cameras;if(G.length>0)for(let Te=0,ke=ge.length;Te<ke;Te++){const Oe=ge[Te];Mu(ee,G,P,Oe)}be&&Ge.render(P);for(let Te=0,ke=ge.length;Te<ke;Te++){const Oe=ge[Te];yu(d,P,Oe,Oe.viewport)}}else G.length>0&&Mu(ee,G,P,V),be&&Ge.render(P),yu(d,P,V);S!==null&&(U.updateMultisampleRenderTarget(S),U.updateRenderTargetMipmap(S)),P.isScene===!0&&P.onAfterRender(T,P,V),_t.resetDefaultState(),g=-1,v=null,R.pop(),R.length>0?(h=R[R.length-1],B===!0&&_e.setGlobalState(T.clippingPlanes,h.state.camera)):h=null,A.pop(),A.length>0?d=A[A.length-1]:d=null};function uc(P,V,Q,ee){if(P.visible===!1)return;if(P.layers.test(V.layers)){if(P.isGroup)Q=P.renderOrder;else if(P.isLOD)P.autoUpdate===!0&&P.update(V);else if(P.isLight)h.pushLight(P),P.castShadow&&h.pushShadow(P);else if(P.isSprite){if(!P.frustumCulled||N.intersectsSprite(P)){ee&&ce.setFromMatrixPosition(P.matrixWorld).applyMatrix4(J);const Te=ie.update(P),ke=P.material;ke.visible&&d.push(P,Te,ke,Q,ce.z,null)}}else if((P.isMesh||P.isLine||P.isPoints)&&(!P.frustumCulled||N.intersectsObject(P))){const Te=ie.update(P),ke=P.material;if(ee&&(P.boundingSphere!==void 0?(P.boundingSphere===null&&P.computeBoundingSphere(),ce.copy(P.boundingSphere.center)):(Te.boundingSphere===null&&Te.computeBoundingSphere(),ce.copy(Te.boundingSphere.center)),ce.applyMatrix4(P.matrixWorld).applyMatrix4(J)),Array.isArray(ke)){const Oe=Te.groups;for(let qe=0,je=Oe.length;qe<je;qe++){const Fe=Oe[qe],st=ke[Fe.materialIndex];st&&st.visible&&d.push(P,Te,st,Q,ce.z,Fe)}}else ke.visible&&d.push(P,Te,ke,Q,ce.z,null)}}const ge=P.children;for(let Te=0,ke=ge.length;Te<ke;Te++)uc(ge[Te],V,Q,ee)}function yu(P,V,Q,ee){const G=P.opaque,ge=P.transmissive,Te=P.transparent;h.setupLightsView(Q),B===!0&&_e.setGlobalState(T.clippingPlanes,Q),ee&&de.viewport(w.copy(ee)),G.length>0&&Po(G,V,Q),ge.length>0&&Po(ge,V,Q),Te.length>0&&Po(Te,V,Q),de.buffers.depth.setTest(!0),de.buffers.depth.setMask(!0),de.buffers.color.setMask(!0),de.setPolygonOffset(!1)}function Mu(P,V,Q,ee){if((Q.isScene===!0?Q.overrideMaterial:null)!==null)return;h.state.transmissionRenderTarget[ee.id]===void 0&&(h.state.transmissionRenderTarget[ee.id]=new wr(1,1,{generateMipmaps:!0,type:Me.has("EXT_color_buffer_half_float")||Me.has("EXT_color_buffer_float")?yo:bi,minFilter:_r,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:it.workingColorSpace}));const ge=h.state.transmissionRenderTarget[ee.id],Te=ee.viewport||w;ge.setSize(Te.z,Te.w);const ke=T.getRenderTarget();T.setRenderTarget(ge),T.getClearColor(k),I=T.getClearAlpha(),I<1&&T.setClearColor(16777215,.5),T.clear(),be&&Ge.render(Q);const Oe=T.toneMapping;T.toneMapping=qi;const qe=ee.viewport;if(ee.viewport!==void 0&&(ee.viewport=void 0),h.setupLightsView(ee),B===!0&&_e.setGlobalState(T.clippingPlanes,ee),Po(P,Q,ee),U.updateMultisampleRenderTarget(ge),U.updateRenderTargetMipmap(ge),Me.has("WEBGL_multisampled_render_to_texture")===!1){let je=!1;for(let Fe=0,st=V.length;Fe<st;Fe++){const gt=V[Fe],bt=gt.object,un=gt.geometry,ct=gt.material,Be=gt.group;if(ct.side===Vn&&bt.layers.test(ee.layers)){const ni=ct.side;ct.side=fn,ct.needsUpdate=!0,Su(bt,Q,ee,un,ct,Be),ct.side=ni,ct.needsUpdate=!0,je=!0}}je===!0&&(U.updateMultisampleRenderTarget(ge),U.updateRenderTargetMipmap(ge))}T.setRenderTarget(ke),T.setClearColor(k,I),qe!==void 0&&(ee.viewport=qe),T.toneMapping=Oe}function Po(P,V,Q){const ee=V.isScene===!0?V.overrideMaterial:null;for(let G=0,ge=P.length;G<ge;G++){const Te=P[G],ke=Te.object,Oe=Te.geometry,qe=ee===null?Te.material:ee,je=Te.group;ke.layers.test(Q.layers)&&Su(ke,V,Q,Oe,qe,je)}}function Su(P,V,Q,ee,G,ge){P.onBeforeRender(T,V,Q,ee,G,ge),P.modelViewMatrix.multiplyMatrices(Q.matrixWorldInverse,P.matrixWorld),P.normalMatrix.getNormalMatrix(P.modelViewMatrix),G.onBeforeRender(T,V,Q,ee,P,ge),G.transparent===!0&&G.side===Vn&&G.forceSinglePass===!1?(G.side=fn,G.needsUpdate=!0,T.renderBufferDirect(Q,V,ee,G,P,ge),G.side=Zi,G.needsUpdate=!0,T.renderBufferDirect(Q,V,ee,G,P,ge),G.side=Vn):T.renderBufferDirect(Q,V,ee,G,P,ge),P.onAfterRender(T,V,Q,ee,G,ge)}function Io(P,V,Q){V.isScene!==!0&&(V=me);const ee=xe.get(P),G=h.state.lights,ge=h.state.shadowsArray,Te=G.state.version,ke=Ce.getParameters(P,G.state,ge,V,Q),Oe=Ce.getProgramCacheKey(ke);let qe=ee.programs;ee.environment=P.isMeshStandardMaterial?V.environment:null,ee.fog=V.fog,ee.envMap=(P.isMeshStandardMaterial?W:E).get(P.envMap||ee.environment),ee.envMapRotation=ee.environment!==null&&P.envMap===null?V.environmentRotation:P.envMapRotation,qe===void 0&&(P.addEventListener("dispose",Ye),qe=new Map,ee.programs=qe);let je=qe.get(Oe);if(je!==void 0){if(ee.currentProgram===je&&ee.lightsStateVersion===Te)return Eu(P,ke),je}else ke.uniforms=Ce.getUniforms(P),P.onBeforeCompile(ke,T),je=Ce.acquireProgram(ke,Oe),qe.set(Oe,je),ee.uniforms=ke.uniforms;const Fe=ee.uniforms;return(!P.isShaderMaterial&&!P.isRawShaderMaterial||P.clipping===!0)&&(Fe.clippingPlanes=_e.uniform),Eu(P,ke),ee.needsLights=h0(P),ee.lightsStateVersion=Te,ee.needsLights&&(Fe.ambientLightColor.value=G.state.ambient,Fe.lightProbe.value=G.state.probe,Fe.directionalLights.value=G.state.directional,Fe.directionalLightShadows.value=G.state.directionalShadow,Fe.spotLights.value=G.state.spot,Fe.spotLightShadows.value=G.state.spotShadow,Fe.rectAreaLights.value=G.state.rectArea,Fe.ltc_1.value=G.state.rectAreaLTC1,Fe.ltc_2.value=G.state.rectAreaLTC2,Fe.pointLights.value=G.state.point,Fe.pointLightShadows.value=G.state.pointShadow,Fe.hemisphereLights.value=G.state.hemi,Fe.directionalShadowMap.value=G.state.directionalShadowMap,Fe.directionalShadowMatrix.value=G.state.directionalShadowMatrix,Fe.spotShadowMap.value=G.state.spotShadowMap,Fe.spotLightMatrix.value=G.state.spotLightMatrix,Fe.spotLightMap.value=G.state.spotLightMap,Fe.pointShadowMap.value=G.state.pointShadowMap,Fe.pointShadowMatrix.value=G.state.pointShadowMatrix),ee.currentProgram=je,ee.uniformsList=null,je}function wu(P){if(P.uniformsList===null){const V=P.currentProgram.getUniforms();P.uniformsList=va.seqWithValue(V.seq,P.uniforms)}return P.uniformsList}function Eu(P,V){const Q=xe.get(P);Q.outputColorSpace=V.outputColorSpace,Q.batching=V.batching,Q.batchingColor=V.batchingColor,Q.instancing=V.instancing,Q.instancingColor=V.instancingColor,Q.instancingMorph=V.instancingMorph,Q.skinning=V.skinning,Q.morphTargets=V.morphTargets,Q.morphNormals=V.morphNormals,Q.morphColors=V.morphColors,Q.morphTargetsCount=V.morphTargetsCount,Q.numClippingPlanes=V.numClippingPlanes,Q.numIntersection=V.numClipIntersection,Q.vertexAlphas=V.vertexAlphas,Q.vertexTangents=V.vertexTangents,Q.toneMapping=V.toneMapping}function u0(P,V,Q,ee,G){V.isScene!==!0&&(V=me),U.resetTextureUnits();const ge=V.fog,Te=ee.isMeshStandardMaterial?V.environment:null,ke=S===null?T.outputColorSpace:S.isXRRenderTarget===!0?S.texture.colorSpace:Ss,Oe=(ee.isMeshStandardMaterial?W:E).get(ee.envMap||Te),qe=ee.vertexColors===!0&&!!Q.attributes.color&&Q.attributes.color.itemSize===4,je=!!Q.attributes.tangent&&(!!ee.normalMap||ee.anisotropy>0),Fe=!!Q.morphAttributes.position,st=!!Q.morphAttributes.normal,gt=!!Q.morphAttributes.color;let bt=qi;ee.toneMapped&&(S===null||S.isXRRenderTarget===!0)&&(bt=T.toneMapping);const un=Q.morphAttributes.position||Q.morphAttributes.normal||Q.morphAttributes.color,ct=un!==void 0?un.length:0,Be=xe.get(ee),ni=h.state.lights;if(B===!0&&(H===!0||P!==v)){const Tn=P===v&&ee.id===g;_e.setState(ee,P,Tn)}let lt=!1;ee.version===Be.__version?(Be.needsLights&&Be.lightsStateVersion!==ni.state.version||Be.outputColorSpace!==ke||G.isBatchedMesh&&Be.batching===!1||!G.isBatchedMesh&&Be.batching===!0||G.isBatchedMesh&&Be.batchingColor===!0&&G.colorTexture===null||G.isBatchedMesh&&Be.batchingColor===!1&&G.colorTexture!==null||G.isInstancedMesh&&Be.instancing===!1||!G.isInstancedMesh&&Be.instancing===!0||G.isSkinnedMesh&&Be.skinning===!1||!G.isSkinnedMesh&&Be.skinning===!0||G.isInstancedMesh&&Be.instancingColor===!0&&G.instanceColor===null||G.isInstancedMesh&&Be.instancingColor===!1&&G.instanceColor!==null||G.isInstancedMesh&&Be.instancingMorph===!0&&G.morphTexture===null||G.isInstancedMesh&&Be.instancingMorph===!1&&G.morphTexture!==null||Be.envMap!==Oe||ee.fog===!0&&Be.fog!==ge||Be.numClippingPlanes!==void 0&&(Be.numClippingPlanes!==_e.numPlanes||Be.numIntersection!==_e.numIntersection)||Be.vertexAlphas!==qe||Be.vertexTangents!==je||Be.morphTargets!==Fe||Be.morphNormals!==st||Be.morphColors!==gt||Be.toneMapping!==bt||Be.morphTargetsCount!==ct)&&(lt=!0):(lt=!0,Be.__version=ee.version);let On=Be.currentProgram;lt===!0&&(On=Io(ee,V,G));let Cr=!1,vn=!1,Ps=!1;const yt=On.getUniforms(),Yn=Be.uniforms;if(de.useProgram(On.program)&&(Cr=!0,vn=!0,Ps=!0),ee.id!==g&&(g=ee.id,vn=!0),Cr||v!==P){de.buffers.depth.getReversed()?($.copy(P.projectionMatrix),M_($),S_($),yt.setValue(O,"projectionMatrix",$)):yt.setValue(O,"projectionMatrix",P.projectionMatrix),yt.setValue(O,"viewMatrix",P.matrixWorldInverse);const Ei=yt.map.cameraPosition;Ei!==void 0&&Ei.setValue(O,re.setFromMatrixPosition(P.matrixWorld)),Ne.logarithmicDepthBuffer&&yt.setValue(O,"logDepthBufFC",2/(Math.log(P.far+1)/Math.LN2)),(ee.isMeshPhongMaterial||ee.isMeshToonMaterial||ee.isMeshLambertMaterial||ee.isMeshBasicMaterial||ee.isMeshStandardMaterial||ee.isShaderMaterial)&&yt.setValue(O,"isOrthographic",P.isOrthographicCamera===!0),v!==P&&(v=P,vn=!0,Ps=!0)}if(G.isSkinnedMesh){yt.setOptional(O,G,"bindMatrix"),yt.setOptional(O,G,"bindMatrixInverse");const Tn=G.skeleton;Tn&&(Tn.boneTexture===null&&Tn.computeBoneTexture(),yt.setValue(O,"boneTexture",Tn.boneTexture,U))}G.isBatchedMesh&&(yt.setOptional(O,G,"batchingTexture"),yt.setValue(O,"batchingTexture",G._matricesTexture,U),yt.setOptional(O,G,"batchingIdTexture"),yt.setValue(O,"batchingIdTexture",G._indirectTexture,U),yt.setOptional(O,G,"batchingColorTexture"),G._colorsTexture!==null&&yt.setValue(O,"batchingColorTexture",G._colorsTexture,U));const Is=Q.morphAttributes;if((Is.position!==void 0||Is.normal!==void 0||Is.color!==void 0)&&$e.update(G,Q,On),(vn||Be.receiveShadow!==G.receiveShadow)&&(Be.receiveShadow=G.receiveShadow,yt.setValue(O,"receiveShadow",G.receiveShadow)),ee.isMeshGouraudMaterial&&ee.envMap!==null&&(Yn.envMap.value=Oe,Yn.flipEnvMap.value=Oe.isCubeTexture&&Oe.isRenderTargetTexture===!1?-1:1),ee.isMeshStandardMaterial&&ee.envMap===null&&V.environment!==null&&(Yn.envMapIntensity.value=V.environmentIntensity),vn&&(yt.setValue(O,"toneMappingExposure",T.toneMappingExposure),Be.needsLights&&d0(Yn,Ps),ge&&ee.fog===!0&&we.refreshFogUniforms(Yn,ge),we.refreshMaterialUniforms(Yn,ee,Y,j,h.state.transmissionRenderTarget[P.id]),va.upload(O,wu(Be),Yn,U)),ee.isShaderMaterial&&ee.uniformsNeedUpdate===!0&&(va.upload(O,wu(Be),Yn,U),ee.uniformsNeedUpdate=!1),ee.isSpriteMaterial&&yt.setValue(O,"center",G.center),yt.setValue(O,"modelViewMatrix",G.modelViewMatrix),yt.setValue(O,"normalMatrix",G.normalMatrix),yt.setValue(O,"modelMatrix",G.matrixWorld),ee.isShaderMaterial||ee.isRawShaderMaterial){const Tn=ee.uniformsGroups;for(let Ei=0,Ti=Tn.length;Ei<Ti;Ei++){const Tu=Tn[Ei];z.update(Tu,On),z.bind(Tu,On)}}return On}function d0(P,V){P.ambientLightColor.needsUpdate=V,P.lightProbe.needsUpdate=V,P.directionalLights.needsUpdate=V,P.directionalLightShadows.needsUpdate=V,P.pointLights.needsUpdate=V,P.pointLightShadows.needsUpdate=V,P.spotLights.needsUpdate=V,P.spotLightShadows.needsUpdate=V,P.rectAreaLights.needsUpdate=V,P.hemisphereLights.needsUpdate=V}function h0(P){return P.isMeshLambertMaterial||P.isMeshToonMaterial||P.isMeshPhongMaterial||P.isMeshStandardMaterial||P.isShadowMaterial||P.isShaderMaterial&&P.lights===!0}this.getActiveCubeFace=function(){return M},this.getActiveMipmapLevel=function(){return x},this.getRenderTarget=function(){return S},this.setRenderTargetTextures=function(P,V,Q){xe.get(P.texture).__webglTexture=V,xe.get(P.depthTexture).__webglTexture=Q;const ee=xe.get(P);ee.__hasExternalTextures=!0,ee.__autoAllocateDepthBuffer=Q===void 0,ee.__autoAllocateDepthBuffer||Me.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),ee.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(P,V){const Q=xe.get(P);Q.__webglFramebuffer=V,Q.__useDefaultFramebuffer=V===void 0},this.setRenderTarget=function(P,V=0,Q=0){S=P,M=V,x=Q;let ee=!0,G=null,ge=!1,Te=!1;if(P){const Oe=xe.get(P);if(Oe.__useDefaultFramebuffer!==void 0)de.bindFramebuffer(O.FRAMEBUFFER,null),ee=!1;else if(Oe.__webglFramebuffer===void 0)U.setupRenderTarget(P);else if(Oe.__hasExternalTextures)U.rebindTextures(P,xe.get(P.texture).__webglTexture,xe.get(P.depthTexture).__webglTexture);else if(P.depthBuffer){const Fe=P.depthTexture;if(Oe.__boundDepthTexture!==Fe){if(Fe!==null&&xe.has(Fe)&&(P.width!==Fe.image.width||P.height!==Fe.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");U.setupDepthRenderbuffer(P)}}const qe=P.texture;(qe.isData3DTexture||qe.isDataArrayTexture||qe.isCompressedArrayTexture)&&(Te=!0);const je=xe.get(P).__webglFramebuffer;P.isWebGLCubeRenderTarget?(Array.isArray(je[V])?G=je[V][Q]:G=je[V],ge=!0):P.samples>0&&U.useMultisampledRTT(P)===!1?G=xe.get(P).__webglMultisampledFramebuffer:Array.isArray(je)?G=je[Q]:G=je,w.copy(P.viewport),C.copy(P.scissor),L=P.scissorTest}else w.copy(F).multiplyScalar(Y).floor(),C.copy(K).multiplyScalar(Y).floor(),L=X;if(de.bindFramebuffer(O.FRAMEBUFFER,G)&&ee&&de.drawBuffers(P,G),de.viewport(w),de.scissor(C),de.setScissorTest(L),ge){const Oe=xe.get(P.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_CUBE_MAP_POSITIVE_X+V,Oe.__webglTexture,Q)}else if(Te){const Oe=xe.get(P.texture),qe=V||0;O.framebufferTextureLayer(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,Oe.__webglTexture,Q||0,qe)}g=-1},this.readRenderTargetPixels=function(P,V,Q,ee,G,ge,Te){if(!(P&&P.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let ke=xe.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget&&Te!==void 0&&(ke=ke[Te]),ke){de.bindFramebuffer(O.FRAMEBUFFER,ke);try{const Oe=P.texture,qe=Oe.format,je=Oe.type;if(!Ne.textureFormatReadable(qe)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Ne.textureTypeReadable(je)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}V>=0&&V<=P.width-ee&&Q>=0&&Q<=P.height-G&&O.readPixels(V,Q,ee,G,Ze.convert(qe),Ze.convert(je),ge)}finally{const Oe=S!==null?xe.get(S).__webglFramebuffer:null;de.bindFramebuffer(O.FRAMEBUFFER,Oe)}}},this.readRenderTargetPixelsAsync=async function(P,V,Q,ee,G,ge,Te){if(!(P&&P.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ke=xe.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget&&Te!==void 0&&(ke=ke[Te]),ke){const Oe=P.texture,qe=Oe.format,je=Oe.type;if(!Ne.textureFormatReadable(qe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Ne.textureTypeReadable(je))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(V>=0&&V<=P.width-ee&&Q>=0&&Q<=P.height-G){de.bindFramebuffer(O.FRAMEBUFFER,ke);const Fe=O.createBuffer();O.bindBuffer(O.PIXEL_PACK_BUFFER,Fe),O.bufferData(O.PIXEL_PACK_BUFFER,ge.byteLength,O.STREAM_READ),O.readPixels(V,Q,ee,G,Ze.convert(qe),Ze.convert(je),0);const st=S!==null?xe.get(S).__webglFramebuffer:null;de.bindFramebuffer(O.FRAMEBUFFER,st);const gt=O.fenceSync(O.SYNC_GPU_COMMANDS_COMPLETE,0);return O.flush(),await y_(O,gt,4),O.bindBuffer(O.PIXEL_PACK_BUFFER,Fe),O.getBufferSubData(O.PIXEL_PACK_BUFFER,0,ge),O.deleteBuffer(Fe),O.deleteSync(gt),ge}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(P,V=null,Q=0){P.isTexture!==!0&&($s("WebGLRenderer: copyFramebufferToTexture function signature has changed."),V=arguments[0]||null,P=arguments[1]);const ee=Math.pow(2,-Q),G=Math.floor(P.image.width*ee),ge=Math.floor(P.image.height*ee),Te=V!==null?V.x:0,ke=V!==null?V.y:0;U.setTexture2D(P,0),O.copyTexSubImage2D(O.TEXTURE_2D,Q,0,0,Te,ke,G,ge),de.unbindTexture()},this.copyTextureToTexture=function(P,V,Q=null,ee=null,G=0){P.isTexture!==!0&&($s("WebGLRenderer: copyTextureToTexture function signature has changed."),ee=arguments[0]||null,P=arguments[1],V=arguments[2],G=arguments[3]||0,Q=null);let ge,Te,ke,Oe,qe,je,Fe,st,gt;const bt=P.isCompressedTexture?P.mipmaps[G]:P.image;Q!==null?(ge=Q.max.x-Q.min.x,Te=Q.max.y-Q.min.y,ke=Q.isBox3?Q.max.z-Q.min.z:1,Oe=Q.min.x,qe=Q.min.y,je=Q.isBox3?Q.min.z:0):(ge=bt.width,Te=bt.height,ke=bt.depth||1,Oe=0,qe=0,je=0),ee!==null?(Fe=ee.x,st=ee.y,gt=ee.z):(Fe=0,st=0,gt=0);const un=Ze.convert(V.format),ct=Ze.convert(V.type);let Be;V.isData3DTexture?(U.setTexture3D(V,0),Be=O.TEXTURE_3D):V.isDataArrayTexture||V.isCompressedArrayTexture?(U.setTexture2DArray(V,0),Be=O.TEXTURE_2D_ARRAY):(U.setTexture2D(V,0),Be=O.TEXTURE_2D),O.pixelStorei(O.UNPACK_FLIP_Y_WEBGL,V.flipY),O.pixelStorei(O.UNPACK_PREMULTIPLY_ALPHA_WEBGL,V.premultiplyAlpha),O.pixelStorei(O.UNPACK_ALIGNMENT,V.unpackAlignment);const ni=O.getParameter(O.UNPACK_ROW_LENGTH),lt=O.getParameter(O.UNPACK_IMAGE_HEIGHT),On=O.getParameter(O.UNPACK_SKIP_PIXELS),Cr=O.getParameter(O.UNPACK_SKIP_ROWS),vn=O.getParameter(O.UNPACK_SKIP_IMAGES);O.pixelStorei(O.UNPACK_ROW_LENGTH,bt.width),O.pixelStorei(O.UNPACK_IMAGE_HEIGHT,bt.height),O.pixelStorei(O.UNPACK_SKIP_PIXELS,Oe),O.pixelStorei(O.UNPACK_SKIP_ROWS,qe),O.pixelStorei(O.UNPACK_SKIP_IMAGES,je);const Ps=P.isDataArrayTexture||P.isData3DTexture,yt=V.isDataArrayTexture||V.isData3DTexture;if(P.isRenderTargetTexture||P.isDepthTexture){const Yn=xe.get(P),Is=xe.get(V),Tn=xe.get(Yn.__renderTarget),Ei=xe.get(Is.__renderTarget);de.bindFramebuffer(O.READ_FRAMEBUFFER,Tn.__webglFramebuffer),de.bindFramebuffer(O.DRAW_FRAMEBUFFER,Ei.__webglFramebuffer);for(let Ti=0;Ti<ke;Ti++)Ps&&O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,xe.get(P).__webglTexture,G,je+Ti),P.isDepthTexture?(yt&&O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,xe.get(V).__webglTexture,G,gt+Ti),O.blitFramebuffer(Oe,qe,ge,Te,Fe,st,ge,Te,O.DEPTH_BUFFER_BIT,O.NEAREST)):yt?O.copyTexSubImage3D(Be,G,Fe,st,gt+Ti,Oe,qe,ge,Te):O.copyTexSubImage2D(Be,G,Fe,st,gt+Ti,Oe,qe,ge,Te);de.bindFramebuffer(O.READ_FRAMEBUFFER,null),de.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else yt?P.isDataTexture||P.isData3DTexture?O.texSubImage3D(Be,G,Fe,st,gt,ge,Te,ke,un,ct,bt.data):V.isCompressedArrayTexture?O.compressedTexSubImage3D(Be,G,Fe,st,gt,ge,Te,ke,un,bt.data):O.texSubImage3D(Be,G,Fe,st,gt,ge,Te,ke,un,ct,bt):P.isDataTexture?O.texSubImage2D(O.TEXTURE_2D,G,Fe,st,ge,Te,un,ct,bt.data):P.isCompressedTexture?O.compressedTexSubImage2D(O.TEXTURE_2D,G,Fe,st,bt.width,bt.height,un,bt.data):O.texSubImage2D(O.TEXTURE_2D,G,Fe,st,ge,Te,un,ct,bt);O.pixelStorei(O.UNPACK_ROW_LENGTH,ni),O.pixelStorei(O.UNPACK_IMAGE_HEIGHT,lt),O.pixelStorei(O.UNPACK_SKIP_PIXELS,On),O.pixelStorei(O.UNPACK_SKIP_ROWS,Cr),O.pixelStorei(O.UNPACK_SKIP_IMAGES,vn),G===0&&V.generateMipmaps&&O.generateMipmap(Be),de.unbindTexture()},this.copyTextureToTexture3D=function(P,V,Q=null,ee=null,G=0){return P.isTexture!==!0&&($s("WebGLRenderer: copyTextureToTexture3D function signature has changed."),Q=arguments[0]||null,ee=arguments[1]||null,P=arguments[2],V=arguments[3],G=arguments[4]||0),$s('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(P,V,Q,ee,G)},this.initRenderTarget=function(P){xe.get(P).__webglFramebuffer===void 0&&U.setupRenderTarget(P)},this.initTexture=function(P){P.isCubeTexture?U.setTextureCube(P,0):P.isData3DTexture?U.setTexture3D(P,0):P.isDataArrayTexture||P.isCompressedArrayTexture?U.setTexture2DArray(P,0):U.setTexture2D(P,0),de.unbindTexture()},this.resetState=function(){M=0,x=0,S=null,de.reset(),_t.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return _i}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const n=this.getContext();n.drawingBufferColorspace=it._getDrawingBufferColorSpace(e),n.unpackColorSpace=it._getUnpackColorSpace()}}class Nx extends wn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new yi,this.environmentIntensity=1,this.environmentRotation=new yi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,n){return super.copy(e,n),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const n=super.toJSON(e);return this.fog!==null&&(n.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(n.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(n.object.backgroundIntensity=this.backgroundIntensity),n.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(n.object.environmentIntensity=this.environmentIntensity),n.object.environmentRotation=this.environmentRotation.toArray(),n}}class Bf extends tn{constructor(e=null,n=1,i=1,r,s,o,a,c,l=Sn,f=Sn,u,m){super(null,o,a,c,l,f,r,s,u,m),this.isDataTexture=!0,this.image={data:e,width:n,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Pa extends En{constructor(e,n,i,r=1){super(e,n,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const Wr=new xt,Ad=new xt,Qo=[],Rd=new Tr,kx=new xt,ks=new ln,Os=new Ts;class Ep extends ln{constructor(e,n,i){super(e,n),this.isInstancedMesh=!0,this.instanceMatrix=new Pa(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<i;r++)this.setMatrixAt(r,kx)}computeBoundingBox(){const e=this.geometry,n=this.count;this.boundingBox===null&&(this.boundingBox=new Tr),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<n;i++)this.getMatrixAt(i,Wr),Rd.copy(e.boundingBox).applyMatrix4(Wr),this.boundingBox.union(Rd)}computeBoundingSphere(){const e=this.geometry,n=this.count;this.boundingSphere===null&&(this.boundingSphere=new Ts),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<n;i++)this.getMatrixAt(i,Wr),Os.copy(e.boundingSphere).applyMatrix4(Wr),this.boundingSphere.union(Os)}copy(e,n){return super.copy(e,n),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,n){n.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,n){n.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,n){const i=n.morphTargetInfluences,r=this.morphTexture.source.data.data,s=i.length+1,o=e*s+1;for(let a=0;a<i.length;a++)i[a]=r[o+a]}raycast(e,n){const i=this.matrixWorld,r=this.count;if(ks.geometry=this.geometry,ks.material=this.material,ks.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Os.copy(this.boundingSphere),Os.applyMatrix4(i),e.ray.intersectsSphere(Os)!==!1))for(let s=0;s<r;s++){this.getMatrixAt(s,Wr),Ad.multiplyMatrices(i,Wr),ks.matrixWorld=Ad,ks.raycast(e,Qo);for(let o=0,a=Qo.length;o<a;o++){const c=Qo[o];c.instanceId=s,c.object=this,n.push(c)}Qo.length=0}}setColorAt(e,n){this.instanceColor===null&&(this.instanceColor=new Pa(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),n.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,n){n.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,n){const i=n.morphTargetInfluences,r=i.length+1;this.morphTexture===null&&(this.morphTexture=new Bf(new Float32Array(r*this.count),r,this.count,Df,Jn));const s=this.morphTexture.source.data.data;let o=0;for(let l=0;l<i.length;l++)o+=i[l];const a=this.geometry.morphTargetsRelative?1:1-o,c=r*e;s[c]=a,s.set(i,c+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}}class wo extends tn{constructor(e,n,i,r,s,o,a,c,l){super(e,n,i,r,s,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Cf}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Cf);const Ox=t=>t/2**32|0,Fx=t=>t>>>0;function Bx(t,e,n,i){const r=Ox(n),s=Fx(n);t.setUint32(e,i?s:r,i),t.setUint32(e+4,i?r:s,i)}function Ql(t){return t instanceof Uint8Array||ArrayBuffer.isView(t)&&t.constructor.name==="Uint8Array"&&"BYTES_PER_ELEMENT"in t&&t.BYTES_PER_ELEMENT===1}const lo=t=>t?`"${t}" `:"";function Un(t,e=""){if(typeof t!="number")throw new TypeError(lo(e)+"expected number, got "+typeof t);if(!Number.isSafeInteger(t)||t<0)throw new RangeError(lo(e)+"expected integer >= 0, got "+t);return t}function zf(t,e="outputLen"){if(Un(t,e),t>=2**29)throw new RangeError(lo(e)+"expected fewer than 2^29 bytes");return t}function zx(t,e=""){if(typeof t!="boolean")throw new TypeError(lo(e)+"expected boolean, got type="+typeof t);return t}function tr(t,e,n=""){if(Ql(t)&&(e===void 0||t.length===e))return t;e!==void 0&&Un(e,"length");const i=Ql(t),r=e!==void 0?` of length ${e}`:"",s=i?`length=${t.length}`:`type=${typeof t}`,o=lo(n)+"expected Uint8Array"+r+", got "+s;throw i?new RangeError(o):new TypeError(o)}function Tp(t){if(typeof t!="function"||typeof t.create!="function")throw new TypeError("expected hash wrapped by utils.createHasher");if(Object.prototype.hasOwnProperty.call(t,"tupleMode")&&t.tupleMode)throw new TypeError("expected a byte-stream hash");if(Un(t.outputLen),Un(t.blockLen),t.outputLen<1||t.blockLen<1)throw new Error("hash blockLen / outputLen must be >= 1")}function Yi(t,e=!0){if(e!==!0&&e!==!1)throw new TypeError('"checkFinished" expected boolean, got type='+typeof e);if(t.destroyed)throw new Error("hash was destroyed");if(e&&t.finished)throw new Error("digest() was already called")}function Hf(t,e){tr(t,void 0,"output");const n=e.outputLen;if(!(t.length>=n))throw new RangeError('"output" expected length >= '+n)}function Hx(t){return new Int32Array(t.buffer,t.byteOffset,Math.floor(t.byteLength/4))}function ef(...t){for(let e=0;e<t.length;e++)t[e].fill(0)}function Cd(t){return new DataView(t.buffer,t.byteOffset,t.byteLength)}const Ap=new Uint8Array(new Uint32Array([287454020]).buffer)[0]===68;function Vx(t){return t<<24&4278190080|t<<8&16711680|t>>>8&65280|t>>>24&255}function Gx(t){for(let e=0;e<t.length;e++)t[e]=Vx(t[e]);return t}const Ia=Ap?t=>t:Gx,Rp=typeof Uint8Array.from([]).toHex=="function"&&typeof Uint8Array.fromHex=="function",Wx=Array.from({length:256},(t,e)=>e.toString(16).padStart(2,"0"));function Qi(t){if(tr(t),Rp)return t.toHex();const e=[];let n="";for(const i of t)e.push(Wx[i]),e.length===4096&&(n+=e.join(""),e.length=0);return n+e.join("")}function Pd(t){return t>=48&&t<=57?t-48:t>=65&&t<=70?t-55:t>=97&&t<=102?t-87:void 0}function Rs(t){if(typeof t!="string")throw new TypeError("hex string expected, got "+typeof t);if(Rp)try{return Uint8Array.fromHex(t)}catch(r){throw r instanceof SyntaxError?new RangeError(r.message):r}const e=t.length,n=e/2;if(e%2)throw new RangeError("hex string expected, got unpadded hex of length "+e);const i=new Uint8Array(n);for(let r=0,s=0;r<n;r++,s+=2){const o=Pd(t.charCodeAt(s)),a=Pd(t.charCodeAt(s+1));if(o===void 0||a===void 0){const c=t[s]+t[s+1];throw new RangeError('hex string expected, got non-hex character "'+c+'" at index '+s)}i[r]=o*16+a}return i}function Xx(...t){let e=0;for(let i=0;i<t.length;i++){const r=t[i];tr(r),e+=r.length}const n=new Uint8Array(e);for(let i=0,r=0;i<t.length;i++){const s=t[i];n.set(s,r),r+=s.length}return n}function $x(t,e){try{return zf(t.outputLen),t.update(e).digest()}catch(n){throw t.destroy(),n}}function qx(t){let e;try{return e=new Uint8Array(zf(t.outputLen)),t.digestInto(e),e}catch(n){throw e&&ef(e),t.destroy(),n}}function Cp(t,e,n,i=!1){const r=Uint8Array.prototype,s=Object.getPrototypeOf,o=ArrayBuffer.isView,a=Object.prototype.hasOwnProperty,c=Object.getOwnPropertyDescriptor(s(r),Symbol.toStringTag).get;return Object.freeze(Object.assign((f,u)=>i&&u!==void 0||!o(f)||s(f)!==r||c.call(f)!=="Uint8Array"||a.call(f,"length")||a.call(f,"buffer")||a.call(f,"byteOffset")||a.call(f,"byteLength")||f.length>e?t(f,u):n(f,f.length),t))}function Yx(t,e,n){const i=e(void 0);return t.outputLen=i.outputLen,t.blockLen=i.blockLen,t.canXOF=i.canXOF,t.create=r=>e(r),n&&Object.assign(t,n),Object.freeze(t)}function Pp(t,e){return Yx((i,r)=>{const s=t(r);try{return s.update(i).digest()}catch(o){throw s.destroy(),o}},t,e)}function jx(t=32){Un(t,"bytesLength");const e=typeof globalThis=="object"?globalThis.crypto:null;if(typeof(e==null?void 0:e.getRandomValues)!="function")throw new Error("crypto.getRandomValues must be defined");if(t>65536)throw new RangeError(`"bytesLength" expected <= 65536, got ${t}`);return e.getRandomValues(new Uint8Array(t))}const Kx=t=>({oid:Uint8Array.from([6,9,96,134,72,1,101,3,4,2,t])});class Zx{constructor(e,n,i,r){q(this,"blockLen");q(this,"outputLen");q(this,"canXOF",!1);q(this,"padOffset");q(this,"isLE");q(this,"buffer");q(this,"view");q(this,"finished",!1);q(this,"length",0);q(this,"pos",0);q(this,"destroyed",!1);Un(e,"blockLen"),Un(n,"outputLen"),Un(i,"padOffset"),zx(r,"isLE"),this.blockLen=e,this.outputLen=n,this.padOffset=i,this.isLE=r,this.buffer=new Uint8Array(e),this.view=Cd(this.buffer)}update(e){Yi(this),tr(e);const{view:n,buffer:i,blockLen:r}=this,s=e.length;let o=!1;for(let a=0;a<s;){const c=Math.min(r-this.pos,s-a);if(c===r){if(s-a<2*r&&e.byteLength-a>=r){i.set(s===r?e:e.subarray(a,a+r)),this.process(n,0),i.fill(0),a+=r,o=!0;continue}const l=Cd(e);for(;r<=s-a;a+=r)this.process(l,a);o=!0;continue}i.set(a===0&&c===s?e:e.subarray(a,a+c),this.pos),this.pos+=c,a+=c,this.pos===r&&(this.process(n,0),this.pos=0,o=!0)}return this.length+=e.length,o&&this.roundClean(),this}digestInto(e){Yi(this),Hf(e,this),this.finished=!0;const{buffer:n,view:i,blockLen:r,isLE:s}=this;let{pos:o}=this;n[o++]=128,n.fill(0,o),this.padOffset>r-o&&(this.process(i,0),n.fill(0)),Bx(i,r-8,this.length*8,s),this.process(i,0),this.roundClean();const a=this.outputLen,c=a/4,l=this.get();if(a%4||c>l.length)throw new Error("invalid outputLen");for(let f=0,u=0;f<c;f++,u+=4){const m=l[f];s?(e[u]=m,e[u+1]=m>>>8,e[u+2]=m>>>16,e[u+3]=m>>>24):(e[u]=m>>>24,e[u+1]=m>>>16,e[u+2]=m>>>8,e[u+3]=m)}}digest(){const{buffer:e,outputLen:n}=this;this.digestInto(e);const i=e.slice(0,n);return this.destroy(),i}_cloneIntoMeta(e){const{buffer:n,length:i,finished:r,destroyed:s,pos:o}=this;return e.destroyed=s,e.finished=r,e.length=i,e.pos=o,o&&e.buffer.set(n),e}clone(){return this._cloneInto()}}function Ip(t,e,n){let i=0;for(let r=2,s=0;s<t.length;r++){let o=2;for(;r%o;)o++;if(o===r){const a=e(r)%1*4294967296|0;t[s++]=a,i=(i<<5)-i+a|0}}if(i!==n)throw new Error("invalid SHA2 constants");return t}const Lp=Ip(new Uint32Array(8),Math.sqrt,-1516613119),Id=Ip(new Int32Array(64),Math.cbrt,-366505483),xa=new Int32Array(new ArrayBuffer(64));let zc=!1;function Jx(t,e,n){t[e]=n>>>24,t[e+1]=n>>>16,t[e+2]=n>>>8,t[e+3]=n}const Qx=new Int32Array(8);function Dp(t,e){let n=t[0],i=t[1],r=t[2],s=t[3],o=t[4],a=t[5],c=t[6],l=t[7],f=0,u=0;for(let m=0;m<64;m+=2){const p=m&15;let _=e[p];if(m>=16){const h=e[p+1&15],A=e[p+14&15];_=(_+((h>>>7|h<<25)^(h>>>18|h<<14)^h>>>3)|0)+(e[p+9&15]+((A>>>17|A<<15)^(A>>>19|A<<13)^A>>>10)|0)|0,e[p]=_}f=((l+Id[m]|0)+_|0)+(c^o&(a^c))|0,f=f+((o>>>6|o<<26)^(o>>>11|o<<21)^(o>>>25|o<<7))|0,u=((n>>>2|n<<30)^(n>>>13|n<<19)^(n>>>22|n<<10))+(n&i^r&(n^i))|0,l=c,c=a,a=o,o=s+f|0,s=r,r=i,i=n,n=f+u|0;const b=m+1&15;let d=e[b];if(m>=16){const h=e[b+1&15],A=e[b+14&15];d=(d+((h>>>7|h<<25)^(h>>>18|h<<14)^h>>>3)|0)+(e[b+9&15]+((A>>>17|A<<15)^(A>>>19|A<<13)^A>>>10)|0)|0,e[b]=d}f=((l+Id[m+1]|0)+d|0)+(c^o&(a^c))|0,f=f+((o>>>6|o<<26)^(o>>>11|o<<21)^(o>>>25|o<<7))|0,u=((n>>>2|n<<30)^(n>>>13|n<<19)^(n>>>22|n<<10))+(n&i^r&(n^i))|0,l=c,c=a,a=o,o=s+f|0,s=r,r=i,i=n,n=f+u|0}t[0]=n+t[0]|0,t[1]=i+t[1]|0,t[2]=r+t[2]|0,t[3]=s+t[3]|0,t[4]=o+t[4]|0,t[5]=a+t[5]|0,t[6]=c+t[6]|0,t[7]=l+t[7]|0}function eb(t,e,n,i,r,s){s.set(n);for(let a=0;;a+=64){const c=Math.min(64,Math.max(0,e-a));let l=0;for(;l+4<=c;l+=4){const p=a+l;r[l>>>2]=t[p]<<24|t[p+1]<<16|t[p+2]<<8|t[p+3]}for(let p=l>>>2;p<16;p++)r[p]=0;let f=0,u=24;for(;l<c;l++,u-=8)f|=t[a+l]<<u;e>=a&&c<64&&(r[l>>>2]=f|128<<u);const m=e-a<56;if(m&&(r[15]=e*8),Dp(s,r),m)break}const o=new Uint8Array(i);for(let a=0;a<i;a+=4)Jx(o,a,s[a>>>2]);return o}function tb(t,e,n,i){const r=!zc,s=r?xa:new Int32Array(16),o=r?Qx:new Int32Array(8);r&&(zc=!0);try{return eb(t,e,n,i,s,o)}finally{for(let a=0;a<16;a++)s[a]=0;for(let a=0;a<8;a++)o[a]=0;r&&(zc=!1)}}function nb(t,e){const n=t.outputLen;return Cp(t,119,(i,r)=>tb(i,r,e,n))}class ib extends Zx{constructor(n,i){super(64,n,8,!1);q(this,"S");const r=new Int32Array(8);r.set(i),this.S=r}get(){return this.S}_cloneInto(n){return(n||(n=new this.constructor)).S.set(this.S),this._cloneIntoMeta(n)}process(n,i){for(let r=0;r<16;r++,i+=4)xa[r]=n.getInt32(i,!1);Dp(this.S,xa)}roundClean(){for(let n=0;n<16;n++)xa[n]=0}destroy(){this.destroyed=!0,this.buffer.fill(0);for(let n=0;n<8;n++)this.S[n]=0}}class rb extends ib{constructor(){super(32,Lp)}}const Up=nb(Pp(()=>new rb,Kx(1)),Lp);/*! noble-curves - MIT License (c) 2022 Paul Miller (paulmillr.com) */function Np(t,e,n=()=>{}){if(!Array.isArray(t))throw new TypeError(`"${e}" expected array, got type=${typeof t}`);for(let i=0;i<t.length;i++)n(t[i],`${e}[${i}]`);return t}const Jt=(t,e,n)=>tr(t,e,n),Eo=Un;function sb(t,e=""){if(typeof t!="string"){const n=e&&`"${e}" `;throw new TypeError(n+"expected string, got type="+typeof t)}return t}function as(t,e="object"){if(t===null||typeof t!="object"||Array.isArray(t)||ArrayBuffer.isView(t)||Object.prototype.toString.call(t)!=="[object Object]")throw new TypeError(e==="object"?"expected valid options object":`"${e}" expected object, got type=${typeof t}`);return t}const Ld=(t,e)=>Object.prototype.hasOwnProperty.call(t,e);function Pt(t,e){const n=t;if(Ld(n,e))return t[e];if(e in n){for(let i=Object.getPrototypeOf(n);i!==null;i=Object.getPrototypeOf(i))if(Ld(i,e)){if(i===Object.prototype)return;throw new TypeError(`param "${String(e)}" is invalid: expected own property`)}}}function to(t,e){if(typeof t!="function")throw new TypeError(`"${e}" is invalid: expected function, got ${typeof t}`);return t}const kp=Qi,Gi=(...t)=>Xx(...t),tf=t=>Rs(t),ec=Ql,Vf=t=>jx(t),La=BigInt(0),Dd=BigInt(1),ob=t=>t?`"${t}" `:"";function $n(t,e=""){if(typeof t!="boolean")throw new TypeError(ob(e)+"expected boolean, got type="+typeof t);return t}function Gf(t){if(typeof t=="bigint"){if(!xr(t))throw new RangeError("positive bigint expected, got "+t)}else Eo(t);return t}function nf(t,e=""){if(typeof t!="number"){const n=e&&`"${e}" `;throw new TypeError(n+"expected number, got type="+typeof t)}if(!Number.isSafeInteger(t)){const n=e&&`"${e}" `;throw new RangeError(n+"expected safe integer, got "+t)}}function ea(t){const e=Gf(t).toString(16);return e.length&1?"0"+e:e}function Op(t){if(typeof t!="string")throw new TypeError("hex string expected, got "+typeof t);return t===""?La:BigInt("0x"+t)}function bs(t){return Op(Qi(t))}function Fp(t){return Op(Qi(ab(tr(t)).reverse()))}function Wf(t,e){if(Un(e),e===0)throw new Error("zero output length is invalid");t=Gf(t);const n=e*2,i=t.toString(16);if(i.length>n)throw new RangeError("number is too large");return Rs(i.padStart(n,"0"))}function Bp(t,e){return Wf(t,e).reverse()}function ab(t){return Uint8Array.from(Jt(t))}function xr(t){return typeof t=="bigint"&&La<=t}function zp(t,e,n){return xr(t)&&xr(e)&&xr(n)&&e<=t&&t<n}function Hp(t,e,n,i){if(!zp(e,n,i))throw new RangeError("expected valid "+t+": "+n+" <= n < "+i+", got "+e)}function Xf(t){if(t<La)throw new Error("expected non-negative bigint, got "+t);return t===La?0:t.toString(2).length}const $f=t=>(Eo(t,"n"),(Dd<<BigInt(t))-Dd);function cb(t,e,n){if(Un(t,"hashLen"),Un(e,"qByteLen"),typeof n!="function")throw new TypeError("hmacFn must be a function");const i=d=>new Uint8Array(d),r=Uint8Array.of(),s=Uint8Array.of(0),o=Uint8Array.of(1),a=1e3;let c=i(t),l=i(t),f=0;const u=()=>{c.fill(1),l.fill(0),f=0},m=(...d)=>n(l,Gi(c,...d)),p=(d=r)=>{l=m(s,d),c=m(),d.length!==0&&(l=m(o,d),c=m())},_=()=>{if(f++>=a)throw new Error("drbg: tried max amount of iterations");let d=0;const h=[];for(;d<e;){c=m();const A=c.slice();h.push(A),d+=c.length}return Gi(...h)};return(d,h)=>{u(),p(d);let A;for(;(A=h(_()))===void 0;)p();return u(),A}}function Ar(t,e={},n={},i="object"){as(t,i),as(e,"fields"),as(n,"optFields");function r(o,a,c){const l=i==="object"?`param "${String(o)}"`:`"${i}.${String(o)}"`;let f;if(!c&&a==="function")f=t[o];else try{f=Pt(t,o)}catch{throw new TypeError(`${l} is invalid: expected own property`)}if(c&&f===void 0)return;const u=typeof f;if(u!==a||f===null)throw new TypeError(`${l} is invalid: expected ${a}, got ${u}`)}const s=(o,a)=>Object.entries(o).forEach(([c,l])=>r(c,l,a));s(e,!1),s(n,!0)}/*! noble-curves - MIT License (c) 2022 Paul Miller (paulmillr.com) */const Bt=BigInt(0),ht=BigInt(1),Wi=BigInt(2),Vp=BigInt(3),qf=BigInt(4),Gp=BigInt(5),lb=BigInt(7),Wp=BigInt(8),fb=BigInt(9),ub=BigInt(15),Xp=BigInt(16),db=BigInt("0x10000000000000000");function yn(t,e){if(e<=Bt)throw new Error("mod: expected positive modulus, got "+e);const n=t%e;return n>=Bt?n:e+n}function $p(t,e,n){if(n<=ht)throw new Error("pow: expected modulus > 1, got "+n);if(typeof e!="bigint")throw new TypeError("invalid exponent: expected bigint, got "+typeof e);if(e<Bt)throw new Error("invalid exponent, negatives unsupported");if(e===Bt)return ht;if(e===ht)return t;let i=t%n;if(i<Bt&&(i+=n),e<db){let a=ht;for(;e>Bt;)e&ht&&(a=a*i%n),i=i*i%n,e>>=ht;return a}const r=[];for(;e>Bt;)r.push(Number(e&ub)),e>>=qf;const s=new Array(16);s[0]=ht,s[1]=i;for(let a=2;a<16;a++)s[a]=s[a-1]*i%n;let o=s[r[r.length-1]];for(let a=r.length-2;a>=0;a--){o=o*o%n,o=o*o%n,o=o*o%n,o=o*o%n;const c=r[a];c!==0&&(o=o*s[c]%n)}return o}function Rn(t,e,n){if(n<=ht)throw new Error("pow2: expected modulus > 1, got "+n);if(e<Bt)throw new Error("pow2: expected non-negative exponent, got "+e);let i=t;for(;e-- >Bt;)i*=i,i%=n;return i}function Ud(t,e){if(t===Bt)throw new Error("invert: expected non-zero number");if(e<=ht)throw new Error("invert: expected modulus > 1, got "+e);let n=yn(t,e),i=e,r=Bt,s=ht;for(;n!==Bt;){const a=i/n,c=i-n*a,l=r-s*a;i=n,n=c,r=s,s=l}if(i!==ht)throw new Error("invert: does not exist");return yn(r,e)}function hb(t,e){if(e<=ht)throw new Error("invertCt: expected prime modulus > 1, got "+e);const n=yn(t,e);if(n===Bt)throw new Error("invertCt: expected non-zero number");const i=$p(n,e-Wi,e);if(yn(n*i,e)!==ht)throw new Error("invertCt: does not exist");return i}function Yf(t,e,n){const i=t;if(!i.eql(i.sqr(e),n))throw new Error("Cannot find square root")}function jf(t,e){if((t&ht)===Bt)throw new Error(e+": expected odd modulus, got "+t)}function qp(t,e){const n=t,i=(n.ORDER+ht)/qf,r=n.pow(e,i);return Yf(n,r,e),r}function pb(t,e){const n=t,i=(n.ORDER-Gp)/Wp,r=n.mul(e,Wi),s=n.pow(r,i),o=n.mul(e,s),a=n.mul(n.mul(o,Wi),s),c=n.mul(o,n.sub(a,n.ONE));return Yf(n,c,e),c}function mb(t){const e=tc(t),n=Yp(t),i=n(e,e.neg(e.ONE)),r=n(e,i),s=n(e,e.neg(i)),o=(t+lb)/Xp;return(a,c)=>{const l=a;let f=l.pow(c,o),u=l.mul(f,i);const m=l.mul(f,r),p=l.mul(f,s),_=l.eql(l.sqr(u),c),b=l.eql(l.sqr(m),c);f=l.cmov(f,u,_),u=l.cmov(p,m,b);const d=l.eql(l.sqr(u),c),h=l.cmov(f,u,d);return Yf(l,h,c),h}}function Yp(t){if(t<Vp)throw new Error("sqrt is not defined for small field");jf(t,"tonelliShanks");let e=t-ht,n=0;for(;e%Wi===Bt;)e/=Wi,n++;let i=Wi;const r=tc(t);for(;Nd(r,i)===1;)if(i++>1e3)throw new Error("Cannot find square root: probably non-prime P");if(n===1)return qp;let s=r.pow(i,e);const o=(e+ht)/Wi;return function(c,l){const f=c;if(f.is0(l))return l;if(Nd(f,l)!==1)throw new Error("Cannot find square root");let u=n,m=f.mul(f.ONE,s),p=f.pow(l,e),_=f.pow(l,o);for(;!f.eql(p,f.ONE);){if(f.is0(p))throw new Error("Cannot find square root: probably non-prime P");let b=1,d=f.sqr(p);for(;!f.eql(d,f.ONE);)if(b++,d=f.sqr(d),b===u)throw new Error("Cannot find square root");const h=ht<<BigInt(u-b-1),A=f.pow(m,h);u=b,m=f.sqr(A),p=f.mul(p,m),_=f.mul(_,A)}return _}}function _b(t){return jf(t,"Fp.sqrt"),t%qf===Vp?qp:t%Wp===Gp?pb:t%Xp===fb?mb(t):Yp(t)}const gb=["create","isValid","is0","neg","inv","sqrt","sqr","eql","add","sub","mul","pow","div","addN","subN","mulN","sqrN"];function fo(t){if(as(t,"field"),typeof t.ORDER!="bigint")throw new TypeError('param "ORDER" is invalid: expected bigint, got '+typeof t.ORDER);nf(t.BYTES,"BYTES"),nf(t.BITS,"BITS");for(const e of gb)to(t[e],"field."+e);if(t.BYTES<1||t.BITS<1)throw new Error("invalid field: expected BYTES/BITS > 0");if(t.ORDER<=ht)throw new Error("invalid field: expected ORDER > 1, got "+t.ORDER);return t}function jp(t,e,n=!1){fo(t),Np(e,"nums"),$n(n,"passZero");const i=t,r=new Array(e.length).fill(n?i.ZERO:void 0),s=e.reduce((a,c,l)=>i.is0(c)?a:(r[l]=a,i.mul(a,c)),i.ONE),o=i.inv(s);return e.reduceRight((a,c,l)=>i.is0(c)?a:(r[l]=i.mul(a,r[l]),i.mul(a,c)),o),r}function Nd(t,e){fo(t);const n=t;jf(n.ORDER,"FpLegendre");const i=(n.ORDER-ht)/Wi,r=n.pow(e,i),s=n.eql(r,n.ONE),o=n.eql(r,n.ZERO),a=n.eql(r,n.neg(n.ONE));if(!s&&!o&&!a)throw new Error("invalid Legendre symbol result");return s?1:o?0:-1}function vb(t,e){if(e!==void 0&&Eo(e),t<=Bt)throw new Error("invalid n length: expected positive n, got "+t);if(e!==void 0&&e<1)throw new Error("invalid n length: expected positive bit length, got "+e);const n=Xf(t);if(e!==void 0&&e<n)throw new Error(`invalid n length: expected nBitLength (${e}) >= bitLen(n) (${n})`);const i=e!==void 0?e:n,r=Math.ceil(i/8);return{nBitLength:i,nByteLength:r}}const kd=new WeakMap;class Od{constructor(e,n={}){q(this,"ORDER");q(this,"BITS");q(this,"BYTES");q(this,"isLE");q(this,"ZERO",Bt);q(this,"ONE",ht);q(this,"_lengths");q(this,"_mod");if(e<=ht)throw new Error("invalid field: expected ORDER > 1, got "+e);let i;this.isLE=!1,Ar(n,{},{BITS:"number",sqrt:"function",isLE:"boolean",allowedLengths:"object",modFromBytes:"boolean"});const r=Pt(n,"BITS"),s=Pt(n,"sqrt"),o=Pt(n,"isLE"),a=Pt(n,"allowedLengths"),c=Pt(n,"modFromBytes");typeof r=="number"&&(i=r),typeof s=="function"&&Object.defineProperty(this,"sqrt",{value:s,enumerable:!0}),typeof o=="boolean"&&(this.isLE=o),a&&(this._lengths=Object.freeze(a.slice())),typeof c=="boolean"&&(this._mod=c);const{nBitLength:l,nByteLength:f}=vb(e,i);if(f>2048)throw new Error("invalid field: expected ORDER of <= 2048 bytes");this.ORDER=e,this.BITS=l,this.BYTES=f,Object.freeze(this)}create(e){return yn(e,this.ORDER)}isValid(e){if(typeof e!="bigint")throw new TypeError("invalid field element: expected bigint, got "+typeof e);return Bt<=e&&e<this.ORDER}is0(e){return e===Bt}isValidNot0(e){return!this.is0(e)&&this.isValid(e)}isOdd(e){return(e&ht)===ht}neg(e){return yn(-e,this.ORDER)}eql(e,n){return e===n}sqr(e){return yn(e*e,this.ORDER)}add(e,n){return yn(e+n,this.ORDER)}sub(e,n){return yn(e-n,this.ORDER)}mul(e,n){return yn(e*n,this.ORDER)}pow(e,n){return $p(e,n,this.ORDER)}div(e,n){return yn(e*Ud(n,this.ORDER),this.ORDER)}sqrN(e){return e*e}addN(e,n){return e+n}subN(e,n){return e-n}mulN(e,n){return e*n}inv(e){return Ud(e,this.ORDER)}sqrt(e){let n=kd.get(this);return n||kd.set(this,n=_b(this.ORDER)),n(this,e)}toBytes(e){return this.isLE?Bp(e,this.BYTES):Wf(e,this.BYTES)}fromBytes(e,n=!1){Jt(e),$n(n,"skipValidation");const{_lengths:i,BYTES:r,isLE:s,ORDER:o,_mod:a}=this;if(i){if(e.length<1||!i.includes(e.length)||e.length>r)throw new Error("Field.fromBytes: expected "+i+" bytes, got "+e.length);const l=new Uint8Array(r);l.set(e,s?0:l.length-e.length),e=l}if(e.length!==r)throw new Error("Field.fromBytes: expected "+r+" bytes, got "+e.length);let c=s?Fp(e):bs(e);if(a&&(c=yn(c,o)),!n&&!this.isValid(c))throw new Error("invalid field element: outside of range 0..ORDER");return c}invertBatch(e){return jp(this,e,!0)}cmov(e,n,i){return $n(i,"condition"),i?n:e}}function tc(t,e={}){return Object.freeze(Od.prototype),new Od(t,e)}function Kp(t){if(typeof t!="bigint")throw new Error("field order must be bigint");if(t<=ht)throw new Error("field order must be greater than 1");const e=Xf(t-ht);return Math.ceil(e/8)}function Kf(t){const e=Kp(t);return e+Math.ceil(e/2)}function Zp(t,e,n=!1){Jt(t),$n(n,"isLE");const i=t.length,r=Kp(e),s=Math.max(Kf(e),16);if(i<s||i>1024)throw new Error("expected "+s+"-1024 bytes of input, got "+i);const o=n?Fp(t):bs(t),a=yn(o,e-ht)+ht;return n?Bp(a,r):Wf(a,r)}/*! noble-curves - MIT License (c) 2022 Paul Miller (paulmillr.com) */const Zf=BigInt(0),uo=BigInt(1),xb=BigInt(4),Hc=16,Fd=128,bb=5,Bd=2**31;function To(t){const e=t;if(typeof e!="function")throw new TypeError('"Point" expected constructor, got type='+typeof t);to(e.fromAffine,"Point.fromAffine"),to(e.fromBytes,"Point.fromBytes"),to(e.fromHex,"Point.fromHex"),as(e.BASE,"Point.BASE"),as(e.ZERO,"Point.ZERO"),fo(e.Fp),fo(e.Fn)}function yb(t,e){To(t),Qp(e,t);const n=jp(t.Fp,e.map(i=>i.Z));return e.map((i,r)=>t.fromAffine(i.toAffine(n[r])))}function Mb(t,e,n=1){if(Eo(t,"windowSize"),t<n||t>e)throw new RangeError("invalid window size, expected ["+n+".."+e+"], got W="+t)}function Sb(t,e){const n=t*(4*e+128);if(n>Bd)throw new RangeError("invalid window size: table would need ~"+Math.ceil(n/2**20)+" MiB, max "+Bd/2**20+" MiB")}function Jp(t,e){if(t!==void 0){to(t,"randomBytes");try{const n=t(e);if(!ec(n)||n.length!==e)return}catch{return}return t}}function Qp(t,e){Np(t,"points"),t.forEach((n,i)=>{if(!(n instanceof e))throw new Error("invalid point at index "+i)})}function wb(t,e,n){if(!Array.isArray(t))throw new Error("array of scalars expected");t.forEach((i,r)=>{if(!(n===void 0?e.isValid(i):xr(i)&&i<n))throw new Error("invalid scalar at index "+r)})}const em=new WeakMap;function Vc(t){return em.get(t)||1}function Eb(t,e){const n=t.double(),i=[t];for(let r=1;r<e;r++)i.push(i[r-1].add(n));return i}function Tb(t,e){const n=2**e,i=n/2,r=BigInt(n-1),s=[];for(;t>Zf;){let o=0;t&uo&&(o=Number(t&r),o>=i&&(o-=n),t-=BigInt(o)),s.push(o),t>>=uo}return s}function Ab(t,e,n){const i=2**e,r=i/2,s=BigInt(i-1),o=BigInt(e),a=[];for(let c=0;c<n;c++){let l=Number(t&s);t>>=o,l>r&&(l-=i,t+=uo),a.push(l)}if(t!==Zf)throw new Error("invalid wnaf");return a}function Rb(t,e,n){let i=0;for(const s of n)i=Math.max(i,s.length);let r=t;for(let s=i-1;s>=0;s--){s!==i-1&&(r=r.double());for(let o=0;o<n.length;o++){const a=n[o][s];if(a){const c=e[o][Math.abs(a)-1>>1];r=r.add(a<0?c.negate():c)}}}return r}class Cb{constructor(e,n){q(this,"Point");q(this,"BASE");q(this,"ZERO");q(this,"randomBytes");q(this,"wnafPrecomputes",new WeakMap);q(this,"baseCanBeBlinded");q(this,"bits");To(e),this.randomBytes=Jp(n,Hc),this.Point=e,this.BASE=e.BASE,this.ZERO=e.ZERO,this.bits=e.Fn.BITS}buildWnafTable(e,n,i){const r=Math.ceil(i/n)+1,s=2**(n-1),o=[];let a=e;for(let c=0;c<r;c++){let l=a;for(let f=0;f<s;f++)o.push(l),l=l.add(a);a=o[o.length-1].double()}return{W:n,bits:i,windows:r,comp:o}}wnafCachedCT(e,n){const{W:i,windows:r,comp:s}=e,o=2**(i-1),a=Ab(n,i,r);let c=this.ZERO,l=this.BASE;for(let f=0;f<r;f++){const u=a[f],m=f*o,p=Math.abs(u)-1;let _=s[m];for(let d=1;d<o;d++)_=d===p?s[m+d]:_;const b=_.negate();u===0?l=l.add(s[m]):c=c.add(u<0?b:_)}return{p:c,f:l}}getWnafPrecomputes(e,n,i,r){let s=this.wnafPrecomputes.get(n),o=s==null?void 0:s.find(a=>a.W===e&&a.bits===i);return o||(o=this.buildWnafTable(n,e,i),typeof r=="function"&&(o={...o,comp:r(o.comp)}),s||(s=[],this.wnafPrecomputes.set(n,s)),s.push(o)),o}assertPoint(e){if(!(e instanceof this.Point))throw new TypeError('"point" expected Point instance, got type='+typeof e)}validateMulInput(e,n){if(this.assertPoint(e),!zp(n,uo,this.Point.Fn.ORDER))throw new Error("invalid scalar")}runCT(e,n,i,r){const s=Vc(e);return s===1?this.fixedWindowCT(e,n,i):this.wnafCachedCT(this.getWnafPrecomputes(s,e,i,r),n)}mulCT(e,n,i){return this.validateMulInput(e,n),this.runCT(e,n,this.bits,i)}mulCTBlinded(e,n,i){if(this.validateMulInput(e,n),this.randomBytes===void 0)throw new Error("randomBytes is required for scalar blinding");const r=this.Point.Fn.BITS+Fd,s=this.randomBytes(Hc);if(!ec(s)||s.length!==Hc)throw new Error("randomBytes returned invalid byte array");s[0]=s[0]&63|128;const o=n+bs(s)*this.Point.Fn.ORDER;return this.runCT(e,o,r,i)}fixedWindowCT(e,n,i){const r=bb,s=1<<r,o=$f(r),a=new Array(s);a[0]=this.ZERO;for(let f=1;f<s;f++)a[f]=a[f-1].add(e);const c=Math.ceil(i/r);let l=this.ZERO;for(let f=c-1;f>=0;f--){if(f!==c-1)for(let p=0;p<r;p++)l=l.double();const u=Number(n>>BigInt(f*r)&o);let m=a[0];for(let p=1;p<s;p++)m=p===u?a[p]:m;l=l.add(m)}return{p:l,f:l}}shouldBlind(e,n){return this.randomBytes===void 0?!1:n===uo?!0:e!==this.BASE?!1:(this.baseCanBeBlinded===void 0&&(this.baseCanBeBlinded=this.mulUnsafe(this.BASE,this.Point.Fn.ORDER).is0()),this.baseCanBeBlinded)}mulSecret(e,n,i,r){return this.shouldBlind(e,i)?this.mulCTBlinded(e,n,r):this.mulCT(e,n,r)}mulUnsafe(e,n,i){if(this.assertPoint(e),!xr(n))throw new Error("invalid scalar");const r=Vc(e);if(r===1||n>=this.Point.Fn.ORDER)return rf(this.Point,[e],[n],!0);const s=this.getWnafPrecomputes(r,e,this.bits,i);return this.wnafCachedCT(s,n).p}setWindowSize(e,n){this.assertPoint(e),Mb(n,this.bits);const i=Math.ceil((this.bits+Fd)/n)+1;Sb(i*2**(n-1),this.Point.Fp.BYTES),em.set(e,n),this.wnafPrecomputes.delete(e)}hasWindowSize(e){return Vc(e)!==1}}function rf(t,e,n,i=!1){if(To(t),Qp(e,t),$n(i,"allowOversized"),wb(n,t.Fn,i?t.Fn.ORDER**xb:void 0),e.length!==n.length)throw new Error("arrays of points and scalars must have equal length");const r=e.map(o=>Eb(o,4)),s=n.map(o=>Tb(o,4));return Rb(t.ZERO,r,s)}function zd(t,e,n){if(e){if(e.ORDER!==t)throw new Error("Field.ORDER must match order: Fp == p, Fn == n");return fo(e),e}else return tc(t,{isLE:n})}function Pb(t,e,n={},i){if(i===void 0&&(i=t==="edwards"),!e||typeof e!="object")throw new Error(`expected valid ${t} CURVE object`);Ar(n);const r="b",s={};for(const c of["p","n","h","Gx","Gy","a",r]){const l=Pt(e,c);l!==void 0&&(s[c]=l)}for(const c of["p","n","h"]){const l=s[c];if(!(xr(l)&&l!==Zf))throw new Error(`CURVE.${c} must be positive bigint`)}const o=zd(s.p,Pt(n,"Fp"),i),a=zd(s.n,Pt(n,"Fn"),i);for(const c of["Gx","Gy","a",r])if(!o.isValid(s[c]))throw new Error(`CURVE.${c} must be valid field element of CURVE.Fp`);return e=Object.freeze({...e,...s}),{CURVE:e,Fp:o,Fn:a}}function Ib(t,e){return function(i){const r=t(i);return{secretKey:r,publicKey:e(r)}}}class Hd{constructor(e,n){q(this,"oHash");q(this,"iHash");q(this,"blockLen");q(this,"outputLen");q(this,"canXOF",!1);q(this,"finished",!1);q(this,"destroyed",!1);if(Tp(e),tr(n,void 0,"key"),this.iHash=e.create(),typeof this.iHash.update!="function")throw new Error("expected Hash instance");this.blockLen=this.iHash.blockLen,this.outputLen=this.iHash.outputLen;const i=this.blockLen,r=new Uint8Array(i);let s,o;try{if(n.length>i){const a=e.create();try{s=new Uint8Array(zf(a.outputLen)),a.update(n).digestInto(s)}finally{a.destroy()}}r.set(s??n);for(let a=0;a<r.length;a++)r[a]^=54;this.iHash.update(r),this.oHash=o=e.create();for(let a=0;a<r.length;a++)r[a]^=106;o.update(r)}catch(a){throw this.iHash.destroy(),o==null||o.destroy(),a}finally{ef(r),s&&ef(s)}}update(e){return Yi(this),this.iHash.update(e),this}digestInto(e){Yi(this),Hf(e,this),this.finished=!0;const n=e.subarray(0,this.outputLen);this.iHash.digestInto(n),this.oHash.update(n),this.oHash.digestInto(n),this.destroy()}digest(){return Yi(this),qx(this)}_cloneInto(e){const n=e;e||(e=Object.create(Object.getPrototypeOf(this),{}));const{oHash:i,iHash:r,finished:s,destroyed:o,blockLen:a,outputLen:c,canXOF:l}=this;return e=e,e.finished=s,e.destroyed=o,e.blockLen=a,e.outputLen=c,e.canXOF=l,e.oHash=i._cloneInto(n==null?void 0:n.oHash),e.iHash=r._cloneInto(n==null?void 0:n.iHash),e}clone(){return this._cloneInto()}destroy(){this.destroyed=!0,this.oHash.destroy(),this.iHash.destroy()}}const Lb=(()=>{const t=(e,n,i)=>$x(new Hd(e,n),i);return t.create=(e,n)=>new Hd(e,n),t})();/*! noble-curves - MIT License (c) 2022 Paul Miller (paulmillr.com) */const Db=BigInt(0);class Ub extends Error{constructor(e=""){super(e)}}const pi={Err:Ub,_tlv:{encode:(t,e)=>{const{Err:n}=pi;if(nf(t,"tag"),t<0||t>255)throw new n("tlv.encode: wrong tag");if(sb(e,"data"),e.length&1)throw new n("tlv.encode: unpadded data");const i=e.length/2,r=ea(i);if(r.length/2&128)throw new n("tlv.encode: long form length too big");const s=i>127?ea(r.length/2|128):"";return ea(t)+s+r+e},decode(t,e){const{Err:n}=pi;e=Jt(e,void 0,"DER data");let i=0;if(t<0||t>255)throw new n("tlv.decode: wrong tag");if(e.length<2||e[i++]!==t)throw new n("tlv.decode: wrong tlv");const r=e[i++],s=!!(r&128);let o=0;if(!s)o=r;else{const c=r&127;if(!c)throw new n("tlv.decode(long): indefinite length not supported");if(c>4)throw new n("tlv.decode(long): byte length is too big");const l=e.subarray(i,i+c);if(l.length!==c)throw new n("tlv.decode: length bytes not complete");if(l[0]===0)throw new n("tlv.decode(long): zero leftmost byte");for(const f of l)o=o<<8|f;if(i+=c,o<128)throw new n("tlv.decode(long): not minimal encoding")}const a=e.subarray(i,i+o);if(a.length!==o)throw new n("tlv.decode: wrong value length");return{v:a,l:e.subarray(i+o)}}},_int:{encode(t){const{Err:e}=pi;if(Gf(t),t<Db)throw new e("integer: negative integers are not allowed");let n=ea(t);if(Number.parseInt(n[0],16)&8&&(n="00"+n),n.length&1)throw new e("unexpected DER parsing assertion: unpadded hex");return n},decode(t){const{Err:e}=pi;if(t.length<1)throw new e("invalid signature integer: empty");if(t[0]&128)throw new e("invalid signature integer: negative");if(t.length>1&&t[0]===0&&!(t[1]&128))throw new e("invalid signature integer: unnecessary leading zero");return bs(t)}},toSig(t,e){const{Err:n,_int:i,_tlv:r}=pi;if(e!==void 0&&(Eo(e,"maxScalarBytes"),e<1))throw new n("invalid signature: maxScalarBytes must be positive");const s=Jt(t,void 0,"signature"),{v:o,l:a}=r.decode(48,s);if(a.length)throw new n("invalid signature: left bytes after parsing");const{v:c,l}=r.decode(2,o),{v:f,l:u}=r.decode(2,l);if(u.length)throw new n("invalid signature: left bytes after parsing");if(e!==void 0&&(c.length>e||f.length>e))throw new n("invalid signature: integer too large");return{r:i.decode(c),s:i.decode(f)}},hexFromSig(t){const{_tlv:e,_int:n}=pi;Ar(t,{r:"bigint",s:"bigint"},{},"sig");const i=e.encode(2,n.encode(t.r)),r=e.encode(2,n.encode(t.s)),s=i+r;return e.encode(48,s)}},Gc=(Object.freeze(pi._tlv),Object.freeze(pi._int),Object.freeze(pi));/*! noble-curves - MIT License (c) 2022 Paul Miller (paulmillr.com) */const Vd=(t,e)=>(t+(t>=0?e:-e)/tm)/e;function Nb(t,e,n){Hp("scalar",t,mi,n);const[[i,r],[s,o]]=e,a=Vd(o*t,n),c=Vd(-r*t,n);let l=t-a*i-c*s,f=-a*r-c*o;const u=l<mi,m=f<mi;u&&(l=-l),m&&(f=-f);const p=$f(Math.ceil(Xf(n)/2))+gr;if(l<mi||l>=p||f<mi||f>=p)throw new Error("splitScalar (endomorphism): failed for k");return{k1neg:u,k1:l,k2neg:m,k2:f}}function sf(t){if(typeof t!="string")throw new TypeError("Signature format must be a string, got type="+typeof t);if(!["compact","recovered","der"].includes(t))throw new RangeError('Signature format must be "compact", "recovered", or "der"');return t}function Wc(t,e){Ar(t);const n={};for(let i of Object.keys(e)){const r=Pt(t,i);n[i]=r===void 0?e[i]:r}return $n(n.lowS,"lowS"),$n(n.prehash,"prehash"),n.format!==void 0&&sf(n.format),n}const mi=BigInt(0),gr=BigInt(1),tm=BigInt(2),ta=BigInt(3),kb=BigInt(4);function Ob(t,e={}){const n=Pb("weierstrass",t,e),i=n.Fp,r=n.Fn;let s=n.CURVE;const{h:o,n:a}=s;Ar(e,{},{allowInfinityPoint:"boolean",clearCofactor:"function",isTorsionFree:"function",fromBytes:"function",toBytes:"function",endo:"object",randomBytes:"function"});const c=Pt(e,"endo"),l=Pt(e,"allowInfinityPoint"),f=Pt(e,"clearCofactor"),u=Pt(e,"isTorsionFree"),m=Pt(e,"fromBytes"),p=Pt(e,"toBytes"),_=Pt(e,"randomBytes")??Vf;let b;if(c){const X=Pt(c,"beta"),N=Pt(c,"basises");if(!i.is0(s.a)||typeof X!="bigint"||!Array.isArray(N))throw new Error('invalid endo: expected "beta": bigint and "basises": array');b={beta:X,basises:N.map(B=>[...B])}}const d=im(i,r);function h(){if(!i.isOdd)throw new Error("compression is not supported: Field does not have .isOdd()")}function A(X,N,B){if(N.is0()){if(!l)throw new RangeError("bad point: ZERO");return Uint8Array.of(0)}const{x:H,y:$}=N.toAffine(),J=i.toBytes(H);if($n(B,"isCompressed"),B){h();const re=!i.isOdd($);return Gi(nm(re),J)}else return Gi(Uint8Array.of(4),J,i.toBytes($))}function R(X){Jt(X,void 0,"Point");const{publicKey:N,publicKeyUncompressed:B}=d,H=X.length,$=X[0],J=X.subarray(1);if(l&&H===1&&$===0)return{x:i.ZERO,y:i.ZERO};if(H===N&&($===2||$===3)){const re=i.fromBytes(J);if(!i.isValid(re))throw new RangeError("bad point: is not on curve, wrong x");const ce=v(re);let me;try{me=i.sqrt(ce)}catch(O){const We=O instanceof Error?": "+O.message:"";throw new RangeError("bad point: is not on curve, sqrt error"+We)}if(i.is0(me))throw new RangeError("bad point: y=0");h();const be=i.isOdd(me);return($&1)===1!==be&&(me=i.neg(me)),{x:re,y:me}}else if(H===B&&$===4){const re=i.BYTES,ce=i.fromBytes(J.subarray(0,re)),me=i.fromBytes(J.subarray(re,re*2));if(!w(ce,me))throw new RangeError("bad point: is not on curve");if(i.is0(me))throw new RangeError("bad point: y=0");return{x:ce,y:me}}else throw new RangeError(`bad point: got length ${H}, expected compressed=${N} or uncompressed=${B}`)}const T=p===void 0?A:p,y=m===void 0?R:m,M=i.mul(s.b,ta),x=i.is0(s.a)?X=>i.ZERO:X=>i.mul(s.a,X),S=i.eql(s.a,i.neg(i.mul(i.ONE,ta))),g=s.b;function v(X){const N=i.sqr(X),B=i.mul(N,X);return i.add(i.add(B,i.mul(X,s.a)),s.b)}function w(X,N){const B=i.sqr(N),H=v(X);return i.eql(B,H)}if(!w(s.Gx,s.Gy))throw new Error("bad curve params: generator point");const C=i.mul(i.pow(s.a,ta),kb),L=i.mul(i.sqr(s.b),BigInt(27));if(i.is0(i.add(C,L)))throw new Error("bad curve params: a or b");function k(X,N,B=!1){if(!i.isValid(N)||B&&i.is0(N))throw new RangeError(`bad point coordinate ${X}`);return typeof N=="object"&&N!==null?i.create(N):N}function I(X){if(!(X instanceof Z))throw new Error("Weierstrass Point expected")}function D(X){if(!b||!b.basises)throw new Error("no endo");return Nb(X,b.basises,r.ORDER)}function j(X,N,B,H){if(!r.isValid(H))throw new RangeError("invalid scalar: out of range");if(b){const{k1neg:$,k1:J,k2neg:re,k2:ce}=D(H),me=new Z(i.mul(B.X,b.beta),B.Y,B.Z);X.push($?B.negate():B,re?me.negate():me),N.push(J,ce)}else X.push(B),N.push(H)}const Y=new WeakSet,K=class K{constructor(N,B,H){q(this,"X");q(this,"Y");q(this,"Z");this.X=k("x",N),this.Y=k("y",B,!0),this.Z=k("z",H),Object.freeze(this)}static CURVE(){return s}static fromAffine(N){const{x:B,y:H}=N||{};if(!N||!i.isValid(B)||!i.isValid(H))throw new Error("invalid affine point");if(N instanceof K)throw new Error("projective point not allowed");return i.is0(B)&&i.is0(H)?K.ZERO:new K(B,H,i.ONE)}static fromBytes(N){const B=K.fromAffine(y(Jt(N,void 0,"point")));return B.assertValidity(),B}static fromHex(N){return K.fromBytes(tf(N))}get x(){return this.toAffine().x}get y(){return this.toAffine().y}precompute(N=6,B=!0){return $n(B,"isLazy"),F.setWindowSize(this,N),B||this.multiply(ta),this}assertValidity(){const N=this;if(N.is0()){if(l&&i.is0(N.X)&&i.is0(N.Z))return;throw new RangeError("bad point: ZERO")}if(Y.has(N))return;const{X:B,Y:H,Z:$}=N,J=i.sqr($),re=i.mul(i.sqr(H),$),ce=i.mul(i.sqr(B),B),me=i.add(i.add(ce,x(i.mul(B,J))),i.mul(s.b,i.mul(J,$)));if(!i.eql(re,me))throw new RangeError("bad point: equation left != right");if(!N.isTorsionFree())throw new RangeError("bad point: not in prime-order subgroup");Y.add(N)}hasEvenY(){const{y:N}=this.toAffine();if(!i.isOdd)throw new Error("Field doesn't support isOdd");return!i.isOdd(N)}equals(N){I(N);const{X:B,Y:H,Z:$}=this,{X:J,Y:re,Z:ce}=N,me=i.eql(i.mul(B,ce),i.mul(J,$)),be=i.eql(i.mul(H,ce),i.mul(re,$));return me&&be}negate(){return new K(this.X,i.neg(this.Y),this.Z)}double(){const{X:N,Y:B,Z:H}=this;if(S){let O=i.sqr(N),We=i.sqr(B),Me=i.sqr(H),Ne=i.mul(N,B);Ne=i.addN(Ne,Ne);let de=i.mul(N,H);de=i.addN(de,de);let Pe=i.mul(g,Me);Pe=i.subN(Pe,de);let xe=i.addN(Pe,Pe);return Pe=i.addN(xe,Pe),xe=i.subN(We,Pe),Pe=i.addN(We,Pe),Pe=i.mul(xe,Pe),xe=i.mul(xe,Ne),Ne=i.addN(Me,Me),Me=i.addN(Me,Ne),de=i.mul(g,de),de=i.subN(de,Me),de=i.subN(de,O),Ne=i.addN(de,de),de=i.addN(de,Ne),Ne=i.addN(O,O),O=i.addN(Ne,O),O=i.subN(O,Me),O=i.mul(O,de),Pe=i.add(Pe,O),O=i.mul(B,H),O=i.addN(O,O),de=i.mul(O,de),xe=i.sub(xe,de),de=i.mul(O,We),de=i.add(de,de),de=i.add(de,de),new K(xe,Pe,de)}let $=i.ZERO,J=i.ZERO,re=i.ZERO,ce=i.mul(N,N),me=i.mul(B,B),be=i.mul(H,H),Ae=i.mul(N,B);return Ae=i.add(Ae,Ae),re=i.mul(N,H),re=i.add(re,re),$=x(re),J=i.mul(M,be),J=i.add($,J),$=i.sub(me,J),J=i.add(me,J),J=i.mul($,J),$=i.mul(Ae,$),re=i.mul(M,re),be=x(be),Ae=i.sub(ce,be),Ae=x(Ae),Ae=i.add(Ae,re),re=i.add(ce,ce),ce=i.add(re,ce),ce=i.add(ce,be),ce=i.mul(ce,Ae),J=i.add(J,ce),be=i.mul(B,H),be=i.add(be,be),ce=i.mul(be,Ae),$=i.sub($,ce),re=i.mul(be,me),re=i.add(re,re),re=i.add(re,re),new K($,J,re)}add(N){I(N);const{X:B,Y:H,Z:$}=this,{X:J,Y:re,Z:ce}=N;if(S){let xe=i.mul(B,J),U=i.mul(H,re),E=i.mul($,ce),W=i.addN(B,H),oe=i.addN(J,re);W=i.mul(W,oe),oe=i.addN(xe,U),W=i.subN(W,oe),oe=i.addN(H,$);let ae=i.addN(re,ce);oe=i.mul(oe,ae),ae=i.addN(U,E),oe=i.subN(oe,ae),ae=i.addN(B,$);let ie=i.addN(J,ce);ae=i.mul(ae,ie),ie=i.addN(xe,E),ie=i.subN(ae,ie);let Ce=i.mul(g,E);return ae=i.subN(ie,Ce),Ce=i.addN(ae,ae),ae=i.addN(ae,Ce),Ce=i.subN(U,ae),ae=i.addN(U,ae),ie=i.mul(g,ie),U=i.addN(E,E),E=i.addN(U,E),ie=i.subN(ie,E),ie=i.subN(ie,xe),U=i.addN(ie,ie),ie=i.addN(U,ie),U=i.addN(xe,xe),xe=i.addN(U,xe),xe=i.subN(xe,E),U=i.mul(oe,ie),E=i.mul(xe,ie),ie=i.mul(ae,Ce),ie=i.add(ie,E),ae=i.mul(W,ae),ae=i.sub(ae,U),Ce=i.mul(oe,Ce),U=i.mul(W,xe),Ce=i.add(Ce,U),new K(ae,ie,Ce)}let me=i.ZERO,be=i.ZERO,Ae=i.ZERO,O=i.mul(B,J),We=i.mul(H,re),Me=i.mul($,ce),Ne=i.add(B,H),de=i.add(J,re);Ne=i.mul(Ne,de),de=i.add(O,We),Ne=i.sub(Ne,de),de=i.add(B,$);let Pe=i.add(J,ce);return de=i.mul(de,Pe),Pe=i.add(O,Me),de=i.sub(de,Pe),Pe=i.add(H,$),me=i.add(re,ce),Pe=i.mul(Pe,me),me=i.add(We,Me),Pe=i.sub(Pe,me),Ae=x(de),me=i.mul(M,Me),Ae=i.add(me,Ae),me=i.sub(We,Ae),Ae=i.add(We,Ae),be=i.mul(me,Ae),We=i.add(O,O),We=i.add(We,O),Me=x(Me),de=i.mul(M,de),We=i.add(We,Me),Me=i.sub(O,Me),Me=x(Me),de=i.add(de,Me),O=i.mul(We,de),be=i.add(be,O),O=i.mul(Pe,de),me=i.mul(Ne,me),me=i.sub(me,O),O=i.mul(Ne,We),Ae=i.mul(Pe,Ae),Ae=i.add(Ae,O),new K(me,be,Ae)}subtract(N){return I(N),this.add(N.negate())}is0(){return this.equals(K.ZERO)}multiply(N){if(!r.isValidNot0(N))throw new RangeError("invalid scalar: out of range");const{p:B,f:H}=F.mulSecret(this,N,o,ne);return ne([B,H])[0]}multiplyUnsafe(N){const B=this,H=N;if(!r.isValid(H))throw new RangeError("invalid scalar: out of range");if(H===mi||B.is0())return K.ZERO;if(H===gr)return B;if(F.hasWindowSize(this))return F.mulUnsafe(B,H,ne);const $=[],J=[];return j($,J,B,H),rf(K,$,J)}mulAddUnsafe(N,B,H){I(B);const $=[],J=[];return j($,J,this,N),j($,J,B,H),rf(K,$,J)}toAffine(N){const B=this;let H=N;if(H!=null&&!i.isValid(H))throw new RangeError('"invertedZ" expected valid field element');const{X:$,Y:J,Z:re}=B;if(i.eql(re,i.ONE))return{x:$,y:J};const ce=B.is0();H==null&&(H=ce?i.ONE:i.inv(re));const me=i.mul($,H),be=i.mul(J,H),Ae=i.mul(re,H);if(ce)return{x:i.ZERO,y:i.ZERO};if(!i.eql(Ae,i.ONE))throw new Error("invZ was invalid");return{x:me,y:be}}isTorsionFree(){return o===gr?!0:u?u(K,this):F.mulUnsafe(this,a).is0()}clearCofactor(){return o===gr?this:f?f(K,this):o<r.ORDER?this.multiplyUnsafe(o):F.mulUnsafe(this,o,ne)}isSmallOrder(){return o===gr?this.is0():this.clearCofactor().is0()}toBytes(N=!0){return $n(N,"isCompressed"),this.assertValidity(),T(K,this,N)}toHex(N=!0){return kp(this.toBytes(N))}toString(){return`<Point ${this.is0()?"ZERO":this.toHex()}>`}};q(K,"BASE",new K(s.Gx,s.Gy,i.ONE)),q(K,"ZERO",new K(i.ZERO,i.ONE,i.ZERO)),q(K,"Fp",i),q(K,"Fn",r);let Z=K;const ne=X=>yb(Z,X),F=new Cb(Z,_);return F.bits>=6&&Z.BASE.precompute(6),Object.freeze(Z.prototype),Object.freeze(Z),Z}function nm(t){return Uint8Array.of(t?2:3)}function im(t,e){return{secretKey:e.BYTES,publicKey:1+t.BYTES,publicKeyUncompressed:1+2*t.BYTES,publicKeyHasPrefix:!0,signature:2*e.BYTES}}function Fb(t,e={}){To(t),Ar(e,{},{randomBytes:"function"});const{Fn:n}=t,i=Pt(e,"randomBytes")??Vf,r=Object.assign(im(t.Fp,n),{seed:Math.max(Kf(n.ORDER),16)});function s(p){try{const _=n.fromBytes(p);return n.isValidNot0(_)}catch{return!1}}function o(p,_){const{publicKey:b,publicKeyUncompressed:d}=r;_!==void 0&&$n(_,"isCompressed");try{const h=p.length;return _===!0&&h!==b||_===!1&&h!==d?!1:!t.fromBytes(p).is0()}catch{return!1}}function a(p){return p=p===void 0?i(r.seed):p,Zp(Jt(p,r.seed,"seed"),n.ORDER)}function c(p,_=!0){return t.BASE.multiply(n.fromBytes(p)).toBytes(_)}function l(p){const{secretKey:_,publicKey:b,publicKeyUncompressed:d}=r,h=n._lengths;if(!ec(p))return;const A=Jt(p,void 0,"key").length,R=A===b||A===d,T=A===_||!!(h!=null&&h.includes(A));if(!(R&&T))return R}function f(p,_,b=!0){if(l(p)===!0)throw new Error("first arg must be private key");if(l(_)===!1)throw new Error("second arg must be public key");const d=n.fromBytes(p),h=t.fromBytes(_);if(h.is0())throw new Error("invalid public key: point at infinity");return h.multiply(d).toBytes(b)}const u={isValidSecretKey:s,isValidPublicKey:o,randomSecretKey:a},m=Ib(a,c);return Object.freeze(u),Object.freeze(r),Object.freeze({getPublicKey:c,getSharedSecret:f,keygen:m,Point:t,utils:u,lengths:r})}function Bb(t,e,n={}){To(t);const i=e;Tp(i),Ar(n,{},{hmac:"function",lowS:"boolean",randomBytes:"function",bits2int:"function",bits2int_modN:"function"});const r=Object.create(null);for(const K of["hmac","lowS","randomBytes","bits2int","bits2int_modN"]){const X=Pt(n,K);X!==void 0&&(r[K]=X)}const s=r.randomBytes===void 0?Vf:r.randomBytes,o=r.hmac===void 0?(K,X)=>Lb(i,K,X):r.hmac,{Fp:a,Fn:c}=t,{ORDER:l,BITS:f}=c,u=Kf(l),m=Jp(s,u),{keygen:p,getPublicKey:_,getSharedSecret:b,utils:d,lengths:h}=Fb(t,r),A={prehash:!0,lowS:typeof r.lowS=="boolean"?r.lowS:!0,format:"compact",extraEntropy:!1},R=l*tm+gr<a.ORDER;function T(K){const X=l>>gr;return K>X}function y(K,X){if(!c.isValidNot0(X))throw new Error(`invalid signature ${K}: out of range 1..Point.Fn.ORDER`);return X}function M(){if(!a.isOdd)throw new Error("Field doesn't support isOdd")}function x(K,X,N){return M(),(K===N?0:2)|Number(a.isOdd(X))}function S(){if(R)throw new Error('"recovered" sig type is not supported for cofactor >2 curves')}function g(K,X){sf(X);const N=h.signature,B=X==="compact"?N:X==="recovered"?N+1:void 0;return Jt(K,B)}class v{constructor(X,N,B){q(this,"r");q(this,"s");q(this,"recovery");if(this.r=y("r",X),this.s=y("s",N),B!=null){if(S(),![0,1,2,3].includes(B))throw new Error("invalid recovery id");this.recovery=B}Object.freeze(this)}static fromBytes(X,N=A.format){g(X,N);let B;if(N==="der"){if(X.length>2*c.BYTES+16)throw new Gc.Err("invalid signature: DER signature too long");const{r:re,s:ce}=Gc.toSig(Jt(X),c.BYTES+1);return new v(re,ce)}N==="recovered"&&(B=X[0],N="compact",X=X.subarray(1));const H=h.signature/2,$=X.subarray(0,H),J=X.subarray(H,H*2);return new v(c.fromBytes($),c.fromBytes(J),B)}static fromHex(X,N){return this.fromBytes(tf(X),N)}assertRecovery(){const{recovery:X}=this;if(X==null)throw new Error("invalid recovery id: must be present");return X}addRecoveryBit(X){return new v(this.r,this.s,X)}recoverPublicKey(X){const{r:N,s:B}=this,H=this.assertRecovery(),$=H===2||H===3?N+l:N;if(!a.isValid($))throw new Error("invalid recovery id: sig.r+curve.n != R.x");const J=a.toBytes($),re=t.fromBytes(Gi(nm((H&1)===0),J)),ce=c.inv($),me=C(Jt(X,void 0,"msgHash")),be=c.create(-me*ce),Ae=c.create(B*ce),O=t.BASE.mulAddUnsafe(be,re,Ae);if(O.is0())throw new Error("invalid recovery: point at infinify");return O.assertValidity(),O}hasHighS(){return T(this.s)}toBytes(X=A.format){if(sf(X),X==="der")return tf(Gc.hexFromSig(this));const{r:N,s:B}=this,H=c.toBytes(N),$=c.toBytes(B);return X==="recovered"?(S(),Gi(Uint8Array.of(this.assertRecovery()),H,$)):Gi(H,$)}toHex(X){return kp(this.toBytes(X))}}Object.freeze(v.prototype),Object.freeze(v);const w=r.bits2int===void 0?function(X){if(X.length>8192)throw new Error("input is too large");const N=bs(X),B=X.length*8-f;return B>0?N>>BigInt(B):N}:r.bits2int,C=r.bits2int_modN===void 0?function(X){return c.create(w(X))}:r.bits2int_modN,L=$f(f);function k(K){return Hp("num < 2^"+f,K,mi,L),c.toBytes(K)}function I(K,X){return Jt(K,void 0,"message"),X?Jt(i(K),void 0,"prehashed message"):K}function D(K,X,N){const{lowS:B,prehash:H,extraEntropy:$,format:J}=Wc(N,A);K=I(K,H);const re=C(K),ce=c.fromBytes(X);if(!c.isValidNot0(ce))throw new Error("invalid private key");const me=[k(ce),k(re)];if($!==!1){const We=$===!0?s(h.secretKey):$;me.push(Jt(We,void 0,"extraEntropy"))}const be=Gi(...me),Ae=re;function O(We){const Me=w(We);if(!c.isValidNot0(Me))return;const Ne=t.BASE.multiply(Me).toAffine(),de=c.create(Ne.x);if(de===mi)return;let Pe;if(m!==void 0){const E=bs(Zp(m(u),l)),W=c.inv(c.mul(E,Me)),oe=c.mul(E,Ae),ae=c.mul(E,ce);Pe=c.create(W*c.create(oe+ae*de))}else{const E=hb(Me,l);Pe=c.create(E*c.create(Ae+de*ce))}if(Pe===mi)return;let xe=x(Ne.x,Ne.y,de),U=Pe;return B&&T(Pe)&&(U=c.neg(Pe),xe^=1),new v(de,U,R?void 0:xe)}return{seed:be,k2sig:O,format:J}}function j(K,X,N={}){const{seed:B,k2sig:H,format:$}=D(K,X,N);return cb(i.outputLen,c.BYTES,o)(B,H).toBytes($)}let Y;function Z(){if(Y!==void 0)return Y;const K=[],X=[[t.BASE,!0],[t.BASE,!1],[t.ZERO,!0]];for(const[N,B]of X)try{const H=N.toBytes(B).length;K.includes(H)||K.push(H)}catch{}return Y=K}function ne(K,X,N,B={}){const{lowS:H,prehash:$,format:J}=Wc(B,A);N=Jt(N,void 0,"publicKey");const re=Z();if(!re.includes(N.length))throw new RangeError(`"publicKey" expected Uint8Array of length ${re.join(" or ")}, got length=${N.length}`);if(X=I(X,$),!ec(K)){const ce=K instanceof v?", use sig.toBytes()":"";throw new TypeError("verify expects Uint8Array signature"+ce)}g(K,J);try{const ce=v.fromBytes(K,J),me=t.fromBytes(N);if(me.is0()||H&&ce.hasHighS())return!1;const{r:be,s:Ae}=ce,O=C(X),We=c.inv(Ae),Me=c.create(O*We),Ne=c.create(be*We),de=t.BASE.mulAddUnsafe(Me,me,Ne);if(de.is0())return!1;const Pe=de.toAffine();return!(c.create(Pe.x)!==be||J==="recovered"&&ce.recovery!==x(Pe.x,Pe.y,be))}catch{return!1}}function F(K,X,N={}){const{prehash:B}=Wc(N,A);return X=I(X,B),v.fromBytes(K,"recovered").recoverPublicKey(X).toBytes()}return Object.freeze({keygen:p,getPublicKey:_,getSharedSecret:b,utils:d,lengths:h,Point:t,sign:j,verify:ne,recoverPublicKey:F,Signature:v,hash:i})}/*! noble-curves - MIT License (c) 2022 Paul Miller (paulmillr.com) */const Jf={p:BigInt("0xfffffffffffffffffffffffffffffffffffffffffffffffffffffffefffffc2f"),n:BigInt("0xfffffffffffffffffffffffffffffffebaaedce6af48a03bbfd25e8cd0364141"),h:BigInt(1),a:BigInt(0),b:BigInt(7),Gx:BigInt("0x79be667ef9dcbbac55a06295ce870b07029bfcdb2dce28d959f2815b16f81798"),Gy:BigInt("0x483ada7726a3c4655da4fbfc0e1108a8fd17b448a68554199c47d08ffb10d4b8")},zb={beta:BigInt("0x7ae96a2b657c07106e64479eac3434e99cf0497512f58995c1396c28719501ee"),basises:[[BigInt("0x3086d221a7d46bcde86c90e49284eb15"),-BigInt("0xe4437ed6010e88286f547fa90abfe4c3")],[BigInt("0x114ca50f7a8e2f3f657c1108d9d44cfd8"),BigInt("0x3086d221a7d46bcde86c90e49284eb15")]]},Gd=BigInt(2);function Hb(t){const e=Jf.p,n=BigInt(3),i=BigInt(6),r=BigInt(11),s=BigInt(22),o=BigInt(23),a=BigInt(44),c=BigInt(88),l=t*t*t%e,f=l*l*t%e,u=Rn(f,n,e)*f%e,m=Rn(u,n,e)*f%e,p=Rn(m,Gd,e)*l%e,_=Rn(p,r,e)*p%e,b=Rn(_,s,e)*_%e,d=Rn(b,a,e)*b%e,h=Rn(d,c,e)*d%e,A=Rn(h,a,e)*b%e,R=Rn(A,n,e)*f%e,T=Rn(R,o,e)*_%e,y=Rn(T,i,e)*l%e,M=Rn(y,Gd,e);if(!of.eql(of.sqr(M),t))throw new Error("Cannot find square root");return M}const of=tc(Jf.p,{sqrt:Hb}),Vb=Ob(Jf,{Fp:of,endo:zb}),Qf=Bb(Vb,Up),na=(()=>{const t=new Int32Array(48);for(let e=0,n=1;e<24;e++)for(let i=0;i<7;i++)n=(n<<1^(n>>7)*113)&255,n&2&&(i===0?t[e]^=1:t[e+24]^=1<<(1<<i-1)-1);return t})(),he=(t,e)=>t<<e|t>>>32-e;function eu(t,e,n=24){let i,r,s,o,a,c,l,f,u,m,p,_,b,d,h,A,R,T,y,M,x,S,g,v,w,C;r=t[0]^t[10]^t[20]^t[30]^t[40],s=t[1]^t[11]^t[21]^t[31]^t[41],o=t[2]^t[12]^t[22]^t[32]^t[42],a=t[3]^t[13]^t[23]^t[33]^t[43],c=t[4]^t[14]^t[24]^t[34]^t[44],l=t[5]^t[15]^t[25]^t[35]^t[45],f=t[6]^t[16]^t[26]^t[36]^t[46],u=t[7]^t[17]^t[27]^t[37]^t[47],m=t[8]^t[18]^t[28]^t[38]^t[48],p=t[9]^t[19]^t[29]^t[39]^t[49];const L=24-n;for(let k=L&-2;k<24;k++){if(k<L)e.set(t);else{const I=t,D=e;_=he(a,1)^m,b=o^p,d=he(l,1)^r,h=c^s,A=he(u,1)^o,R=f^a,T=he(p,1)^c,y=m^l,M=he(s,1)^f,x=r^u,S=I[0]^_,g=he(I[12]^d,22),v=he(I[25]^R,22),w=he(I[37]^y,11),C=he(I[48]^M,7),i=S^g&v^na[k],D[0]=i,r=i,i=g^~v&w,D[2]=i,o=i,i=~v^(w|C),D[4]=i,c=i,i=w^C&S,D[6]=i,f=i,i=C^(S|g),D[8]=i,m=i,S=he(I[6]^T,14),g=he(I[18]^M,10),v=he(I[21]^b,2),w=he(I[33]^h,23),C=he(I[45]^R,31),i=S^g&v,D[10]=i,r^=i,i=g^(v|w),D[12]=i,o^=i,i=v^(~w|C),D[14]=i,c^=i,i=w^C&S,D[16]=i,f^=i,i=C^(S|g),D[18]=i,m^=i,S=he(I[3]^h,1),g=he(I[14]^A,3),v=he(I[27]^y,13),w=he(I[38]^M,4),C=he(I[40]^_,9),i=S^g&v,D[20]=i,r^=i,i=g^(v|w),D[22]=i,o^=i,i=v^w&C,D[24]=i,c^=i,i=w^(C|~S),D[26]=i,f^=i,i=C^(S|g),D[28]=i,m^=i,S=he(I[9]^x,14),g=he(I[10]^_,18),v=he(I[22]^d,5),w=he(I[35]^R,8),C=he(I[46]^T,28),i=S^(g|v),D[30]=i,r^=i,i=g^v&~w,D[32]=i,o^=i,i=v^w&C,D[34]=i,c^=i,i=w^(C|S),D[36]=i,f^=i,i=C^S&g,D[38]=i,m^=i,S=he(I[4]^A,31),g=he(I[17]^y,28),v=he(I[29]^x,20),w=he(I[31]^b,21),C=he(I[42]^d,1),i=S^g&v,D[40]=i,r^=i,i=g^(v|~w),D[42]=i,o^=i,i=v^(w|C),D[44]=i,c^=i,i=w^C&S,D[46]=i,f^=i,i=C^(S|g),D[48]=i,m^=i,S=I[1]^b,g=he(I[13]^h,22),v=he(I[24]^A,21),w=he(I[36]^T,10),C=he(I[49]^x,7),i=S^g&v^na[k+24],D[1]=i,s=i,i=g^~v&w,D[3]=i,a=i,i=~v^(w|C),D[5]=i,l=i,i=w^C&S,D[7]=i,u=i,i=C^(S|g),D[9]=i,p=i,S=he(I[7]^y,14),g=he(I[19]^x,10),v=he(I[20]^_,1),w=he(I[32]^d,22),C=he(I[44]^A,30),i=S^g&v,D[11]=i,s^=i,i=g^(v|w),D[13]=i,a^=i,i=v^(~w|C),D[15]=i,l^=i,i=w^C&S,D[17]=i,u^=i,i=C^(S|g),D[19]=i,p^=i,S=I[2]^d,g=he(I[15]^R,3),v=he(I[26]^T,12),w=he(I[39]^x,4),C=he(I[41]^b,9),i=S^g&v,D[21]=i,s^=i,i=g^(v|w),D[23]=i,a^=i,i=v^w&C,D[25]=i,l^=i,i=w^(C|~S),D[27]=i,u^=i,i=C^(S|g),D[29]=i,p^=i,S=he(I[8]^M,13),g=he(I[11]^b,18),v=he(I[23]^h,5),w=he(I[34]^A,7),C=he(I[47]^y,28),i=S^(g|v),D[31]=i,s^=i,i=g^v&~w,D[33]=i,a^=i,i=v^w&C,D[35]=i,l^=i,i=w^(C|S),D[37]=i,u^=i,i=C^S&g,D[39]=i,p^=i,S=he(I[5]^R,31),g=he(I[16]^T,27),v=he(I[28]^M,19),w=he(I[30]^_,20),C=he(I[43]^h,1),i=S^g&v,D[41]=i,s^=i,i=g^(v|~w),D[43]=i,a^=i,i=v^(w|C),D[45]=i,l^=i,i=w^C&S,D[47]=i,u^=i,i=C^(S|g),D[49]=i,p^=i}k++;{const I=e,D=t;_=he(a,1)^m,b=o^p,d=he(l,1)^r,h=c^s,A=he(u,1)^o,R=f^a,T=he(p,1)^c,y=m^l,M=he(s,1)^f,x=r^u,S=I[0]^_,g=he(I[12]^d,22),v=he(I[25]^R,22),w=he(I[37]^y,11),C=he(I[48]^M,7),i=S^g&v^na[k],D[0]=i,r=i,i=g^~v&w,D[2]=i,o=i,i=~v^(w|C),D[4]=i,c=i,i=w^C&S,D[6]=i,f=i,i=C^(S|g),D[8]=i,m=i,S=he(I[6]^T,14),g=he(I[18]^M,10),v=he(I[21]^b,2),w=he(I[33]^h,23),C=he(I[45]^R,31),i=S^g&v,D[10]=i,r^=i,i=g^(v|w),D[12]=i,o^=i,i=v^(~w|C),D[14]=i,c^=i,i=w^C&S,D[16]=i,f^=i,i=C^(S|g),D[18]=i,m^=i,S=he(I[3]^h,1),g=he(I[14]^A,3),v=he(I[27]^y,13),w=he(I[38]^M,4),C=he(I[40]^_,9),i=S^g&v,D[20]=i,r^=i,i=g^(v|w),D[22]=i,o^=i,i=v^w&C,D[24]=i,c^=i,i=w^(C|~S),D[26]=i,f^=i,i=C^(S|g),D[28]=i,m^=i,S=he(I[9]^x,14),g=he(I[10]^_,18),v=he(I[22]^d,5),w=he(I[35]^R,8),C=he(I[46]^T,28),i=S^(g|v),D[30]=i,r^=i,i=g^v&~w,D[32]=i,o^=i,i=v^w&C,D[34]=i,c^=i,i=w^(C|S),D[36]=i,f^=i,i=C^S&g,D[38]=i,m^=i,S=he(I[4]^A,31),g=he(I[17]^y,28),v=he(I[29]^x,20),w=he(I[31]^b,21),C=he(I[42]^d,1),i=S^g&v,D[40]=i,r^=i,i=g^(v|~w),D[42]=i,o^=i,i=v^(w|C),D[44]=i,c^=i,i=w^C&S,D[46]=i,f^=i,i=C^(S|g),D[48]=i,m^=i,S=I[1]^b,g=he(I[13]^h,22),v=he(I[24]^A,21),w=he(I[36]^T,10),C=he(I[49]^x,7),i=S^g&v^na[k+24],D[1]=i,s=i,i=g^~v&w,D[3]=i,a=i,i=~v^(w|C),D[5]=i,l=i,i=w^C&S,D[7]=i,u=i,i=C^(S|g),D[9]=i,p=i,S=he(I[7]^y,14),g=he(I[19]^x,10),v=he(I[20]^_,1),w=he(I[32]^d,22),C=he(I[44]^A,30),i=S^g&v,D[11]=i,s^=i,i=g^(v|w),D[13]=i,a^=i,i=v^(~w|C),D[15]=i,l^=i,i=w^C&S,D[17]=i,u^=i,i=C^(S|g),D[19]=i,p^=i,S=I[2]^d,g=he(I[15]^R,3),v=he(I[26]^T,12),w=he(I[39]^x,4),C=he(I[41]^b,9),i=S^g&v,D[21]=i,s^=i,i=g^(v|w),D[23]=i,a^=i,i=v^w&C,D[25]=i,l^=i,i=w^(C|~S),D[27]=i,u^=i,i=C^(S|g),D[29]=i,p^=i,S=he(I[8]^M,13),g=he(I[11]^b,18),v=he(I[23]^h,5),w=he(I[34]^A,7),C=he(I[47]^y,28),i=S^(g|v),D[31]=i,s^=i,i=g^v&~w,D[33]=i,a^=i,i=v^w&C,D[35]=i,l^=i,i=w^(C|S),D[37]=i,u^=i,i=C^S&g,D[39]=i,p^=i,S=he(I[5]^R,31),g=he(I[16]^T,27),v=he(I[28]^M,19),w=he(I[30]^_,20),C=he(I[43]^h,1),i=S^g&v,D[41]=i,s^=i,i=g^(v|~w),D[43]=i,a^=i,i=v^(w|C),D[45]=i,l^=i,i=w^C&S,D[47]=i,u^=i,i=C^(S|g),D[49]=i,p^=i}}}function Da(t){let e=(t^t>>>1)&572662306;return t^=e^e<<1,e=(t^t>>>2)&202116108,t^=e^e<<2,e=(t^t>>>4)&15728880,t^=e^e<<4,e=(t^t>>>8)&65280,t^e^e<<8}function Wd(t){let e=(t^t>>>8)&65280;return t^=e^e<<8,e=(t^t>>>4)&15728880,t^=e^e<<4,e=(t^t>>>2)&202116108,t^=e^e<<2,e=(t^t>>>1)&572662306,t^e^e<<1}function tu(t,e){for(let n=0;n<e;n+=2){const i=Da(t[n]),r=Da(t[n+1]);t[n]=i&65535|r<<16,t[n+1]=i>>>16|r&4294901760}}function nu(t,e){for(let n=0;n<e;n+=2){const i=t[n],r=t[n+1];t[n]=Wd(i&65535|r<<16),t[n+1]=Wd(i>>>16|r&4294901760)}}function ys(t){t[2]=~t[2],t[3]=~t[3],t[14]=~t[14],t[15]=~t[15],t[16]=~t[16],t[17]=~t[17],t[28]=~t[28],t[29]=~t[29],t[34]=~t[34],t[35]=~t[35],t[44]=~t[44],t[45]=~t[45]}const nc=new Int32Array(50);function iu(){for(let t=0;t<50;t++)nc[t]=0}function Gb(t,e){tu(t,50),ys(t),eu(t,nc,e),ys(t),nu(t,50),iu()}function Wb(t,e,n,i,r,s){tu(t,50),ys(t);for(let o=0;o<i;o++,n+=r){for(let a=0;a<r;a+=2){const c=Da(e[n+a]),l=Da(e[n+a+1]);t[a]^=c&65535|l<<16,t[a+1]^=c>>>16|l&4294901760}eu(t,nc,s)}ys(t),nu(t,50),iu()}function Xb(t,e,n,i,r,s,o,a){for(let u=0;u<e;u++)s[u]=t[u];s[e]^=n;const c=(e>>>3)+1<<1,l=e>=i-8;l&&(s[i-1]^=128),Ia(o),tu(a,c),l||(a[(i>>>2)-1]=-2147483648),ys(a),eu(a,nc,24),ys(a),nu(a,r+7>>>3<<1),Ia(o),iu();const f=new Uint8Array(r);for(let u=0;u<r;u++)f[u]=s[u];return f}class ru{constructor(e,n,i){q(this,"state");q(this,"pos",0);q(this,"posOut",0);q(this,"finished",!1);q(this,"state32");q(this,"stateI32");q(this,"destroyed",!1);q(this,"blockLen");q(this,"suffix");q(this,"outputLen");q(this,"canXOF",!1);this.blockLen=e,this.suffix=n,this.outputLen=i;const r=new ArrayBuffer(200);this.state=new Uint8Array(r),this.state32=new Uint32Array(r),this.stateI32=new Int32Array(r)}clone(){return this._cloneInto()}keccak(){const{state32:e}=this;Ia(e),Gb(this.stateI32,24),Ia(e),this.posOut=0,this.pos=0}update(e){Yi(this),tr(e);const{blockLen:n,state:i,stateI32:r}=this,s=e.length,o=n>>>2,a=e.byteOffset%4===0&&s>=n?Hx(e):void 0;for(let c=0;c<s;){if(a!==void 0&&this.pos===0&&c%4===0&&s-c>=n){const f=Math.floor((s-c)/n);if(Ap&&f>=2){Wb(r,a,c/4,f,o,24),c+=f*n,this.posOut=0;continue}for(let u=0,m=c/4;u<o;u++)r[u]^=a[m+u];c+=n,this.keccak();continue}const l=Math.min(n-this.pos,s-c);for(let f=0;f<l;f++)i[this.pos++]^=e[c++];this.pos===n&&this.keccak()}return this}digestInto(e){Yi(this),Hf(e,this),this.finished=!0;const{state:n,suffix:i,pos:r,blockLen:s,outputLen:o}=this;n[r]^=i,n[s-1]^=128,this.keccak();for(let a=0;a<o;a++)e[a]=n[a];this.destroy()}digest(){Yi(this);const e=new Uint8Array(this.outputLen);return this.digestInto(e),e}destroy(){this.destroyed=!0,this.state.fill(0)}_cloneInto(e){const{blockLen:n,suffix:i,outputLen:r}=this;return e||(e=new ru(n,i,r)),e.blockLen=n,e.state32.set(this.state32),e.pos=this.pos,e.posOut=this.posOut,e.finished=this.finished,e.suffix=i,e.outputLen=r,e.destroyed=this.destroyed,e}}const $b=(t,e,n,i)=>{const r=Pp(()=>new ru(e,t,n),i),s=new ArrayBuffer(200),o=new Uint8Array(s),a=new Uint32Array(s),c=new Int32Array(s);let l=!1;const f=(u,m)=>{const p=!l,_=p?s:new ArrayBuffer(200),b=p?o:new Uint8Array(_),d=p?a:new Uint32Array(_),h=p?c:new Int32Array(_);p&&(l=!0);try{return Xb(u,m,t,e,n,b,d,h)}finally{for(let A=0;A<50;A++)h[A]=0;p&&(l=!1)}};return Cp(r,e-1,f)},rm=$b(1,136,32),af=53;function qb(t){return{buf:new Uint8Array(t+7>>>3),pos:0}}function Ct(t,e){e&&(t.buf[t.pos>>>3]|=1<<(t.pos&7)),t.pos++}function Kt(t,e,n){if(n!==0){if(typeof e=="number"){if(n<=32){if((t.pos&7)===0&&(n&7)===0){let s=e>>>0,o=t.pos>>>3;for(let a=0;a<n;a+=8)t.buf[o++]=s&255,s>>>=8;t.pos+=n;return}let r=e>>>0;for(let s=0;s<n;s++)Ct(t,r&1),r>>>=1;return}Xd(t,BigInt(e),n);return}Xd(t,e,n)}}function Xd(t,e,n){if(n===0)return;if((t.pos&7)===0&&(n&7)===0){let s=e,o=t.pos>>>3;for(let a=0;a<n;a+=8)t.buf[o++]=Number(s&0xffn),s>>=8n;t.pos+=n;return}let r=e;for(let s=0;s<n;s++)Ct(t,(r&1n)===0n?0:1),r>>=1n}function Yb(t,e){if(typeof e!="string")throw new TypeError("String value must be a string");for(let n=0;n<e.length;n++){let i=e.charCodeAt(n);if(i<128){Ct(t,1),Kt(t,i,8);continue}if(i<2048){Ct(t,1),Kt(t,192|i>>>6,8),Ct(t,1),Kt(t,128|i&63,8);continue}if(i>=55296&&i<=56319){const r=n+1<e.length?e.charCodeAt(n+1):0;if(r>=56320&&r<=57343){n++;const s=(i-55296<<10)+(r-56320)+65536;Ct(t,1),Kt(t,240|s>>>18,8),Ct(t,1),Kt(t,128|s>>>12&63,8),Ct(t,1),Kt(t,128|s>>>6&63,8),Ct(t,1),Kt(t,128|s&63,8);continue}i=65533}else i>=56320&&i<=57343&&(i=65533);Ct(t,1),Kt(t,224|i>>>12,8),Ct(t,1),Kt(t,128|i>>>6&63,8),Ct(t,1),Kt(t,128|i&63,8)}Ct(t,0)}const jb=new TextDecoder;function Kb(t){return{buf:t,pos:0,len:t.length*8}}function sm(t,e){if(t.pos+e>t.len)throw new RangeError("decode read past end of buffer")}function br(t){sm(t,1);const e=t.buf[t.pos>>>3]>>>(t.pos&7)&1;return t.pos++,e}function Ys(t,e){if(e===0)return 0;if(sm(t,e),e<=32){if((t.pos&7)===0&&(e&7)===0){let r=0,s=0,o=t.pos>>>3;for(let a=0;a<e;a+=8)r|=t.buf[o++]<<s,s+=8;return t.pos+=e,r>>>0}let i=0;for(let r=0;r<e;r++)br(t)&&(i|=1<<r);return i>>>0}if(e<=af){let n=0,i=1;for(let r=0;r<e;r++)br(t)&&(n+=i),i*=2;return n}return Zb(t,e)}function Zb(t,e){if(e===0)return 0n;if((t.pos&7)===0&&(e&7)===0){let s=0n,o=0n,a=t.pos>>>3;for(let c=0;c<e;c+=8)s|=BigInt(t.buf[a++])<<o,o+=8n;return t.pos+=e,s}let i=0n,r=1n;for(let s=0;s<e;s++)br(t)&&(i+=r),r<<=1n;return i}function Jb(t){let e=new Uint8Array(16),n=0;for(;br(t);){const i=Ys(t,8);if(n===e.length){const r=new Uint8Array(e.length*2);r.set(e),e=r}e[n++]=i}return jb.decode(e.subarray(0,n))}function Qb(t){if(typeof t!="string")throw new TypeError("String value must be a string");let e=0;for(let n=0;n<t.length;n++){const i=t.charCodeAt(n);if(i<128)e+=1;else if(i<2048)e+=2;else if(i>=55296&&i<=56319){const r=n+1<t.length?t.charCodeAt(n+1):0;r>=56320&&r<=57343?(n++,e+=4):e+=3}else i>=56320&&i<=57343,e+=3}return e}function no(t,e){if(!Number.isInteger(t))throw new TypeError(`${e} must be an integer`)}function Ua(t,e){if(!Array.isArray(t))throw new TypeError(`${e} value must be an Array`);return t}function om(t,e){if(t&&typeof t=="object")return t[e];throw new TypeError("Struct value must be an object")}function am(t,e){if(!Array.isArray(t))throw new TypeError("List value must be an Array");for(let n=0;n<t.length;n++)e(t[n])}function cm(t,e){if(t!=null){if(t instanceof Map){for(const[n,i]of t)e(n,i);return}if(typeof t=="object"){for(const n of Object.keys(t))e(n,t[n]);return}throw new TypeError("Map value must be a Map or object")}}const $d=new WeakMap,qd=new WeakMap;function su(t){const e=$d.get(t);if(e)return e;const n=Object.keys(t.variants).sort();if(n.length===0)throw new RangeError("Union must have at least one variant");const i=new Map;for(let o=0;o<n.length;o++)i.set(n[o],o);const r=n.length<=1?0:Math.ceil(Math.log2(n.length)),s={keys:n,index_by_tag:i,tag_bits:r};return $d.set(t,s),s}function lm(t){if(!t||typeof t!="object")throw new TypeError("Union value must be an object with a $ tag");const e=t.$;if(typeof e!="string")throw new TypeError("Union value must have a string $ tag");return e}function fm(t,e){return e.$!=="Struct"&&t&&typeof t=="object"&&Object.prototype.hasOwnProperty.call(t,"value")?t.value:t}function ou(t){const e=qd.get(t);if(e)return e;const n=Object.keys(t);return qd.set(t,n),n}function Qn(t){if(no(t,"size"),t<0)throw new RangeError("size must be >= 0")}function ki(t,e){switch(t.$){case"UInt":case"Int":return Qn(t.size),t.size;case"Nat":{if(typeof e=="bigint"){if(e<0n)throw new RangeError("Nat must be >= 0");if(e>BigInt(Number.MAX_SAFE_INTEGER))throw new RangeError("Nat too large to size");return Number(e)+1}if(no(e,"Nat"),e<0)throw new RangeError("Nat must be >= 0");return e+1}case"Tuple":{const n=t.fields,i=Ua(e,"Tuple");let r=0;for(let s=0;s<n.length;s++)r+=ki(n[s],i[s]);return r}case"Vector":{Qn(t.size);const n=Ua(e,"Vector");if(n.length!==t.size)throw new RangeError(`vector size mismatch: expected ${t.size}, got ${n.length}`);let i=0;for(let r=0;r<t.size;r++)i+=ki(t.type,n[r]);return i}case"Struct":{let n=0;const i=ou(t.fields);for(let r=0;r<i.length;r++){const s=i[r];n+=ki(t.fields[s],om(e,s))}return n}case"List":{let n=1;return am(e,i=>{n+=1,n+=ki(t.type,i)}),n}case"Map":{let n=1;return cm(e,(i,r)=>{n+=1,n+=ki(t.key,i),n+=ki(t.value,r)}),n}case"Union":{const n=su(t),i=lm(e),r=t.variants[i];if(!r)throw new RangeError(`Unknown union variant: ${i}`);const s=fm(e,r);return n.tag_bits+ki(r,s)}case"String":return 1+Qb(e)*9;case"Hex":return Qn(t.size),t.size*8}}function Oi(t,e,n){switch(e.$){case"UInt":{if(Qn(e.size),e.size===0){if(n===0||n===0n)return;throw new RangeError("UInt out of range")}if(typeof n=="bigint"){if(n<0n)throw new RangeError("UInt must be >= 0");const i=1n<<BigInt(e.size);if(n>=i)throw new RangeError("UInt out of range");Kt(t,n,e.size);return}if(no(n,"UInt"),n<0)throw new RangeError("UInt must be >= 0");if(e.size>af)throw new RangeError("UInt too large for number; use bigint");if(n>=2**e.size)throw new RangeError("UInt out of range");Kt(t,n,e.size);return}case"Int":{if(Qn(e.size),e.size===0){if(n===0||n===0n)return;throw new RangeError("Int out of range")}if(typeof n=="bigint"){const o=BigInt(e.size),a=-(1n<<o-1n),c=(1n<<o-1n)-1n;if(n<a||n>c)throw new RangeError("Int out of range");let l=n;n<0n&&(l=(1n<<o)+n),Kt(t,l,e.size);return}if(no(n,"Int"),e.size>af)throw new RangeError("Int too large for number; use bigint");const i=-(2**(e.size-1)),r=2**(e.size-1)-1;if(n<i||n>r)throw new RangeError("Int out of range");let s=n;n<0&&(s=2**e.size+n),Kt(t,s,e.size);return}case"Nat":{if(typeof n=="bigint"){if(n<0n)throw new RangeError("Nat must be >= 0");let i=n;for(;i>0n;)Ct(t,1),i-=1n;Ct(t,0);return}if(no(n,"Nat"),n<0)throw new RangeError("Nat must be >= 0");for(let i=0;i<n;i++)Ct(t,1);Ct(t,0);return}case"Tuple":{const i=e.fields,r=Ua(n,"Tuple");for(let s=0;s<i.length;s++)Oi(t,i[s],r[s]);return}case"Vector":{Qn(e.size);const i=Ua(n,"Vector");if(i.length!==e.size)throw new RangeError(`vector size mismatch: expected ${e.size}, got ${i.length}`);for(let r=0;r<e.size;r++)Oi(t,e.type,i[r]);return}case"Struct":{const i=ou(e.fields);for(let r=0;r<i.length;r++){const s=i[r];Oi(t,e.fields[s],om(n,s))}return}case"List":{am(n,i=>{Ct(t,1),Oi(t,e.type,i)}),Ct(t,0);return}case"Map":{cm(n,(i,r)=>{Ct(t,1),Oi(t,e.key,i),Oi(t,e.value,r)}),Ct(t,0);return}case"Union":{const i=su(e),r=lm(n),s=i.index_by_tag.get(r);if(s===void 0)throw new RangeError(`Unknown union variant: ${r}`);i.tag_bits>0&&Kt(t,s,i.tag_bits);const o=e.variants[r];Oi(t,o,fm(n,o));return}case"String":{Yb(t,n);return}case"Hex":{if(Qn(e.size),typeof n!="string"||n.length!==e.size*2||!ty.test(n))throw new TypeError(`Hex value must be ${e.size*2} hex chars`);for(let i=0;i<e.size;i++)Kt(t,parseInt(n.slice(i*2,i*2+2),16),8);return}}}function Fi(t,e){switch(e.$){case"UInt":return Qn(e.size),Ys(t,e.size);case"Int":{if(Qn(e.size),e.size===0)return 0;const n=Ys(t,e.size);if(typeof n=="bigint"){const r=1n<<BigInt(e.size-1);return n&r?n-(1n<<BigInt(e.size)):n}const i=2**(e.size-1);return n>=i?n-2**e.size:n}case"Nat":{let n=0,i=null;for(;br(t);)i!==null?i+=1n:n===Number.MAX_SAFE_INTEGER?i=BigInt(n)+1n:n++;return i??n}case"Tuple":{const n=new Array(e.fields.length);for(let i=0;i<e.fields.length;i++)n[i]=Fi(t,e.fields[i]);return n}case"Vector":{const n=new Array(e.size);for(let i=0;i<e.size;i++)n[i]=Fi(t,e.type);return n}case"Struct":{const n={},i=ou(e.fields);for(let r=0;r<i.length;r++){const s=i[r];n[s]=Fi(t,e.fields[s])}return n}case"List":{const n=[];for(;br(t);)n.push(Fi(t,e.type));return n}case"Map":{const n=new Map;for(;br(t);){const i=Fi(t,e.key),r=Fi(t,e.value);n.set(i,r)}return n}case"Union":{const n=su(e);let i=0;n.tag_bits>0&&(i=Ys(t,n.tag_bits));const r=typeof i=="bigint"?Number(i):i;if(r<0||r>=n.keys.length)throw new RangeError("Union tag index out of range");const s=n.keys[r],o=e.variants[s],a=Fi(t,o);return o.$==="Struct"&&a&&typeof a=="object"?(a.$=s,a):{$:s,value:a}}case"String":return Jb(t);case"Hex":{Qn(e.size);let n="";for(let i=0;i<e.size;i++)n+=Ys(t,8).toString(16).padStart(2,"0");return n}}}function um(t,e){const n=qb(ki(t,e));return Oi(n,t,e),n.buf}function dm(t,e){return Fi(Kb(e),t)}const hm="_abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789$",ey=/^([_a-zA-Z0-9$]{0,8})[#.]([0-9a-fA-F]{4})$/,ty=/^[0-9a-fA-F]*$/;function pm(t){const e=ey.exec(t);if(!e)return null;const n=e[1].padStart(8,"_");let i=0n;for(let r=0;r<8;r++)i=i<<6n|BigInt(hm.indexOf(n[r]));return i<<16n|BigInt(parseInt(e[2],16))}function ho(t){if(t<0n||t>0xffffffffffffffffn)throw new RangeError("nick code out of u64 range");let e="",n=t>>16n;for(let r=0;r<8;r++)e=hm[Number(n&63n)]+e,n>>=6n;const i=(t&0xffffn).toString(16).toUpperCase().padStart(4,"0");return e.replace(/^_+/,"")+"#"+i}function ny(t){const e=pm(t);return e===null?null:ho(e)}function iy(t){return t===null?{$:"none"}:{$:"some",tick:t.tick,hash:t.hash}}function ry(t){return t.$==="none"?null:{tick:t.tick,hash:t.hash}}const Fs=53,Bs=64,Yd={$:"List",type:{$:"UInt",size:8}},jd={$:"Union",variants:{none:{$:"Struct",fields:{}},some:{$:"Struct",fields:{tick:{$:"UInt",size:48},hash:{$:"UInt",size:32}}}}},mm={$:"Union",variants:{get_time:{$:"Struct",fields:{nonce:{$:"UInt",size:32}}},info_time:{$:"Struct",fields:{nonce:{$:"UInt",size:32},time:{$:"UInt",size:Fs}}},post:{$:"Struct",fields:{room:{$:"UInt",size:Bs},time:{$:"UInt",size:Fs},name:{$:"String"},check:jd,payload:Yd}},info_post:{$:"Struct",fields:{room:{$:"UInt",size:Bs},index:{$:"UInt",size:32},server_time:{$:"UInt",size:Fs},client_time:{$:"UInt",size:Fs},name:{$:"String"},check:jd,payload:Yd}},watch:{$:"Struct",fields:{room:{$:"UInt",size:Bs},from:{$:"UInt",size:32}}},unwatch:{$:"Struct",fields:{room:{$:"UInt",size:Bs}}},checkpoint:{$:"Struct",fields:{room:{$:"UInt",size:Bs},latest_index:{$:"Int",size:32},server_time:{$:"UInt",size:Fs}}}}};function sy(t){const e=new Array(t.length);for(let n=0;n<t.length;n++)e[n]=t[n];return e}function oy(t){const e=new Uint8Array(t.length);for(let n=0;n<t.length;n++)e[n]=t[n]&255;return e}function Kd(t){const e=pm(t);if(e===null)throw new RangeError(`Invalid room nick: ${JSON.stringify(t)}`);return e}function ay(t){switch(t.$){case"get_time":case"info_time":return t;case"post":case"info_post":return{...t,room:Kd(t.room),payload:sy(t.payload)};default:return{...t,room:Kd(t.room)}}}function cy(t){switch(t.$){case"get_time":case"info_time":return t;case"post":case"info_post":return{...t,room:ho(t.room),payload:oy(t.payload)};default:return{...t,room:ho(t.room)}}}function ia(t){return um(mm,ay(t))}function ly(t){return cy(dm(mm,t))}function ic(t,e){return Math.floor(t*e/1e3)}function fy(t,e){const n=t.server_time-e.tolerance;return t.client_time<=n?n:t.client_time}function rc(t,e){return ic(fy(t,e),e.tick_rate)}function uy(t){const e=JSON.stringify(t);let n=2166136261;for(let i=0;i<e.length;i++)n^=e.charCodeAt(i),n=Math.imul(n,16777619);return n>>>0}function _m(t,e,n){let i=n.on_tick(t);if(e){for(const r of e.remote)r.data!==void 0&&(i=n.on_post(r.data,i));for(const r of e.local)i=n.on_post(r.data,i)}return i}const dy=64,Xc=4,hy=5e3;function py(t){return{base_state:t.initial,base_tick:null,initial_tick:null,frontier_ms:0,next_index:0,max_index:-1,posts:new Map,locals:new Map,checks:[],desync:null}}function $c(t,e,n){switch(e.$){case"post":return gy(t,e.post,n);case"local_post":return vy(t,e.post);case"checkpoint":return xy(t,e,n)}}function my(t,e,n,i){if(t.base_tick===null||t.initial_tick===null||e<t.initial_tick)return n.initial;let r=t.base_tick,s=t.base_state;if(i&&i.tick>r&&i.tick<=e&&(r=i.tick,s=i.state),e<=r)return s;const o=vm(t,r+1,e,!0,n);for(let a=r+1;a<=e;a++)s=_m(s,o.get(a),n);return s}function _y(t){return t.checks.length===0?null:t.checks[t.checks.length-1]}function gy(t,e,n){if(e.index<t.next_index||t.posts.has(e.index))return t;const i=new Map(t.posts);i.set(e.index,e);let r=t.locals;e.name!==void 0&&r.has(e.name)&&(r=new Map(r),r.delete(e.name));let s=t.next_index,o=t.frontier_ms;for(;i.has(s);){const f=i.get(s);o=Math.max(o,f.server_time-n.tolerance),s+=1}let a=t.desync;if(a===null&&e.check!==null){const f=t.checks.find(u=>u.tick===e.check.tick);f&&f.hash!==e.check.hash&&(a={tick:f.tick,ours:f.hash,theirs:e.check.hash})}let c=t.initial_tick,l=t.base_tick;return e.index===0&&c===null&&(c=rc(e,n),l=c-1),gm({...t,posts:i,locals:r,next_index:s,max_index:Math.max(t.max_index,e.index),frontier_ms:o,initial_tick:c,base_tick:l,desync:a},n)}function vy(t,e){const n=new Map(t.locals);return n.set(e.name,e),{...t,locals:n}}function xy(t,e,n){if(e.latest_index>=t.next_index)return t;const i=Math.max(t.frontier_ms,e.server_time-n.tolerance);return i===t.frontier_ms?t:gm({...t,frontier_ms:i},n)}function gm(t,e){if(t.base_tick===null||t.initial_tick===null)return qc(t);const n=ic(t.frontier_ms,e.tick_rate)-1;if(n<=t.base_tick)return qc(t);const i=vm(t,t.base_tick+1,n,!1,e),r=e.check_stride??dy,s=n-r*Xc;let o=t.base_state,a=t.checks;for(let l=t.base_tick+1;l<=n;l++)o=_m(o,i.get(l),e),l%r===0&&l>s&&(a=[...a,{tick:l,hash:uy(o)}],a.length>Xc&&(a=a.slice(a.length-Xc)));const c=new Map;for(const[l,f]of t.posts)Math.max(rc(f,e),t.initial_tick)>n&&c.set(l,f);return qc({...t,base_state:o,base_tick:n,posts:c,checks:a})}function qc(t){let e=null;for(const[i,r]of t.locals)r.client_time<t.frontier_ms-hy&&(e??(e=[])).push(i);if(e===null)return t;const n=new Map(t.locals);for(const i of e)n.delete(i);return{...t,locals:n}}function vm(t,e,n,i,r){const s=t.initial_tick,o=new Map,a=c=>{let l=o.get(c);return l||(l={remote:[],local:[]},o.set(c,l)),l};for(const c of t.posts.values()){const l=Math.max(rc(c,r),s);l>=e&&l<=n&&a(l).remote.push(c)}for(const c of o.values())c.remote.sort((l,f)=>l.index-f.index);if(i){const c=(t.base_tick??s-1)+1;for(const l of t.locals.values()){const f=Math.max(ic(l.client_time,r.tick_rate),c);f>=e&&f<=n&&a(f).local.push(l)}}return o}function Na(t){const e=new Uint8Array(t);if(typeof crypto<"u"&&typeof crypto.getRandomValues=="function")crypto.getRandomValues(e);else for(let i=0;i<t;i++)e[i]=Math.floor(Math.random()*256);return e}function xm(){const t="abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789_-",e=Na(8);let n="";for(let i=0;i<8;i++)n+=t[e[i]%64];return n}function by(){const t=Na(8);let e=0n;for(let n=0;n<8;n++)e=e<<8n|BigInt(t[n]);return ho(e)}function yy(t){return bm(Qf.getPublicKey(Rs(t.key),!1))}function bm(t){return"0x"+Qi(rm(t.subarray(1)).subarray(12))}function My(t){return ho(BigInt("0x"+t.slice(-16)))}function ym(t){const e=new TextEncoder().encode(t),n=new TextEncoder().encode(`Ethereum Signed Message:
${e.length}`),i=new Uint8Array(n.length+e.length);return i.set(n,0),i.set(e,n.length),rm(i)}function Sy(t,e){const n=Rs(t.key),i=Qf.sign(ym(e),n,{format:"recovered",prehash:!1}),r=new Uint8Array(65);return r.set(i.subarray(1),0),r[64]=27+i[0],Qi(r)}function wy(t,e){try{const n=Rs(t);if(n.length!==65)return null;const i=n[64]>=27?n[64]-27:n[64];if(i!==0&&i!==1)return null;const r=new Uint8Array(65);r[0]=i,r.set(n.subarray(0,64),1);const s=Qf.Signature.fromBytes(r,"recovered");return bm(s.recoverPublicKey(ym(e)).toBytes(!1))}catch{return null}}const Zd=16384;function Mm(t){return Qi(Up(Rs(t)).subarray(0,16))}function Jd(t,e){const n=new Array(e+1);n[0]=t.toLowerCase();for(let i=1;i<=e;i++)n[i]=Mm(n[i-1]);return{list:n,next:e-1}}function Ey(t){return t.list[t.list.length-1]}function Ty(t){return t.next<0?null:[t.list[t.next],{list:t.list,next:t.next-1}]}function Ay(t,e){return Mm(e)===t}const Ry={$:"Union",variants:{Anon:{$:"Struct",fields:{}},Join:{$:"Struct",fields:{sign:{$:"Hex",size:65},head:{$:"Hex",size:16},time:{$:"UInt",size:53}}},Pass:{$:"Struct",fields:{link:{$:"Hex",size:16}}}}};function Cy(t){return{$:"Struct",fields:{auth:Ry,body:t}}}function Sm(t,e,n){return`vibinet/join v1
room: ${t}
head: ${e}
time: ${n}`}function Py(){return{users:{}}}function Iy(t,e,n){switch(n.$){case"Anon":return[e,null];case"Join":{const i=wy(n.sign,Sm(t,n.head,n.time));if(i===null)return[e,null];const r=e.users[i];return r!==void 0&&n.time<=r.time?[e,null]:[{users:{...e.users,[i]:{head:n.head,time:n.time}}},i]}case"Pass":{for(const i of Object.keys(e.users))if(Ay(e.users[i].head,n.link)){const r={head:n.link,time:e.users[i].time};return[{users:{...e.users,[i]:r}},i]}return[e,null]}}}function Ly(t,e){return{initial:{auth:Py(),game:e.initial},on_tick:n=>({auth:n.auth,game:e.on_tick(n.game)}),on_post:(n,i)=>{const[r,s]=Iy(t,i.auth,n.auth),o={$user:s,$nick:s===null?null:My(s)},a={...n.body,...o};return{auth:r,game:e.on_post(a,i.game)}},tick_rate:e.tick_rate,tolerance:e.tolerance,check_stride:e.check_stride}}const Dy="wss://net.studiovibi.com";function Uy(t){let e=t;try{const i=new URL(t);i.protocol==="http:"?i.protocol="ws:":i.protocol==="https:"&&(i.protocol="wss:"),e=i.toString()}catch{e=t}if(typeof window<"u"&&window.location.protocol==="https:"&&e.startsWith("ws://")){const i=`wss://${e.slice(5)}`;return console.warn(`[VibiNet] Upgrading insecure WebSocket URL "${e}" to "${i}" because the page is HTTPS.`),i}return e}function Yc(){return Math.floor(performance.now())}function Ny(t){const e={clock_offset:1/0,lowest_ping:1/0,request_sent_at:0,request_nonce:0,last_ping:1/0,avg_ping:1/0},n=new Map,i=new Set,r=new Map;let s=!1;const o=[];let a=null,c=null,l=0,f=!1,u=null;const m=[],p=Uy(t??Dy);function _(){if(!isFinite(e.clock_offset))throw new Error("server_time() called before initial sync");return Math.floor(Yc()+e.clock_offset)}function b(){a!==null&&(clearInterval(a),a=null)}function d(){c!==null&&(clearTimeout(c),c=null)}function h(){const L=Math.min(8e3,500*Math.pow(2,l)),k=Math.floor(Math.random()*250);return L+k}function A(){if(!(!u||u.readyState!==WebSocket.OPEN))for(;m.length>0;){if(!u||u.readyState!==WebSocket.OPEN)return;const w=m[0];try{u.send(w),m.shift()}catch{v();return}}}function R(){!u||u.readyState!==WebSocket.OPEN||(e.request_nonce=e.request_nonce+1>>>0,e.request_sent_at=Yc(),u.send(ia({$:"get_time",nonce:e.request_nonce})))}function T(w){return ia({$:"watch",room:w,from:r.get(w)??0})}function y(w){if(!u||u.readyState!==WebSocket.OPEN)return!1;try{return u.send(w),!0}catch{return!1}}function M(w){y(w)||v()}function x(w){m.push(w),v()}function S(w,C,L){const k=n.get(w);if(k){if(k.packer!==C)throw new Error(`Packed schema already registered for room: ${w}`);L&&(k.handler=L);return}n.set(w,{handler:L,packer:C})}function g(){if(f||c!==null)return;const w=h();c=setTimeout(()=>{c=null,l+=1,v()},w)}function v(){if(f||u&&(u.readyState===WebSocket.OPEN||u.readyState===WebSocket.CONNECTING))return;d();const w=new WebSocket(p);u=w,w.binaryType="arraybuffer",w.addEventListener("open",()=>{if(u===w){l=0,console.log("[WS] Connected"),e.lowest_ping=1/0,R(),b();for(const C of i.values())w.send(T(C));A(),a=setInterval(R,2e3)}}),w.addEventListener("message",C=>{const L=C.data instanceof ArrayBuffer?new Uint8Array(C.data):new Uint8Array(C.data),k=ly(L);switch(k.$){case"info_time":{if(k.nonce!==e.request_nonce)break;const I=Yc(),D=I-e.request_sent_at;if(e.last_ping=D,e.avg_ping=isFinite(e.avg_ping)?.8*e.avg_ping+.2*D:D,D<e.lowest_ping){const j=Math.floor((e.request_sent_at+I)/2);e.clock_offset=k.time-j,e.lowest_ping=D}if(!s){s=!0;for(const j of o)j();o.length=0}break}case"info_post":{const I=r.get(k.room)??0;k.index>=I&&r.set(k.room,k.index+1);const D=n.get(k.room);if(D&&D.handler){let j;try{j=dm(D.packer,k.payload)}catch{console.warn(`[VIBI] Undecodable payload in ${k.room} at index ${k.index}; skipped.`)}D.handler({$:"post",post:{index:k.index,server_time:k.server_time,client_time:k.client_time,name:k.name,check:ry(k.check),data:j}})}break}case"checkpoint":{const I=n.get(k.room);I&&I.handler&&I.handler({$:"checkpoint",latest_index:k.latest_index,server_time:k.server_time});break}}}),w.addEventListener("close",C=>{u===w&&(b(),u=null,!f&&(console.warn(`[WS] Disconnected (code=${C.code}); reconnecting...`),g()))}),w.addEventListener("error",()=>{})}return v(),{on_sync:w=>{if(s){w();return}o.push(w)},watch:(w,C,L)=>{S(w,C,L),i.add(w),M(T(w))},post:(w,C,L,k)=>{const I=xm(),D=ia({$:"post",room:w,time:_(),name:I,check:iy(k??null),payload:um(L,C)});return m.length>0&&A(),y(D)||x(D),I},server_time:_,ping:()=>e.avg_ping,close:()=>{if(f=!0,d(),b(),u&&u.readyState===WebSocket.OPEN)for(const w of i.values())try{u.send(ia({$:"unwatch",room:w}))}catch{break}u&&u.close(),u=null},debug_dump:()=>({ws_url:p,ws_ready_state:u?u.readyState:WebSocket.CLOSED,is_synced:s,reconnect_attempt:l,reconnect_scheduled:c!==null,pending_post_count:m.length,watched_rooms:Array.from(i.values()),room_cursors:Object.fromEntries(r.entries()),room_watchers:Array.from(n.keys()),sync_listener_count:o.length,time_sync:{...e}})}}const ky=4,ja=class ja{constructor(e){q(this,"room");q(this,"packer");q(this,"tick_rate");q(this,"tolerance");q(this,"smooth");q(this,"cfg");q(this,"engine");q(this,"client_api");q(this,"user");q(this,"memos");q(this,"unwrap");q(this,"auth_on");q(this,"chain");q(this,"join_ms");q(this,"on_desync_cb");q(this,"desync_fired");const n=ny(e.room);if(n===null)throw new Error(`Invalid room nick: ${JSON.stringify(e.room)}`);this.room=n,this.tick_rate=e.tick_rate,this.tolerance=e.tolerance,this.smooth=e.smooth??((r,s)=>r);const i={initial:e.initial,on_tick:e.on_tick,on_post:e.on_post,tick_rate:e.tick_rate,tolerance:e.tolerance,check_stride:e.check_stride};if(this.auth_on=e.auth??!1,this.user=e.user??null,this.chain=null,this.join_ms=0,this.user!==null&&!this.auth_on)throw new Error("`user` requires `auth: true`");this.auth_on?(this.cfg=Ly(n,i),this.packer=Cy(e.packer),this.unwrap=r=>r.game,this.user!==null&&(this.chain=Jd(Qi(Na(16)),Zd))):(this.cfg=i,this.packer=e.packer,this.unwrap=r=>r),this.engine=py(this.cfg),this.client_api=e.client??Ny(e.server),this.memos=[],this.on_desync_cb=e.on_desync??null,this.desync_fired=!1,this.client_api.on_sync(()=>{this.client_api.watch(this.room,this.packer,r=>{this.on_event(r)})})}post(e){const n=this.auth_on?{auth:this.auth_next(),body:e}:e,i=_y(this.engine),r=this.client_api.post(this.room,n,this.packer,i),s=this.server_time();this.engine=$c(this.engine,{$:"local_post",post:{name:r,client_time:s,data:n}},this.cfg),this.invalidate(this.time_to_tick(s))}compute_render_state(){const e=this.server_tick(),n=1e3/this.tick_rate,i=Math.ceil(this.tolerance/n),r=this.client_api.ping(),s=isFinite(r)?Math.ceil(r/2/n):0,o=Math.max(i,s+1),a=this.finalized_tick()??0,c=Math.max(a,e-o,0),l=this.compute_state_at(c),f=this.compute_state_at(e);return this.smooth(l,f)}compute_current_state(){return this.compute_state_at(this.server_tick())}compute_state_at(e){let n;for(const r of this.memos)r.tick<=e&&(!n||r.tick>n.tick)&&(n=r);const i=my(this.engine,e,this.cfg,n);return this.remember(e,i),this.unwrap(i)}time_to_tick(e){return ic(e,this.tick_rate)}server_time(){return this.client_api.server_time()}server_tick(){return this.time_to_tick(this.server_time())}finalized_tick(){return this.engine.base_tick}initial_tick(){return this.engine.initial_tick}post_count(){return this.engine.max_index+1}ping(){return this.client_api.ping()}desync(){return this.engine.desync}on_sync(e){this.client_api.on_sync(e)}close(){this.client_api.close()}debug_dump(){var n,i;let e=null;try{e=this.server_time()}catch{e=null}return{room:this.room,tick_rate:this.tick_rate,tolerance:this.tolerance,auth:this.auth_on?{user:this.user===null?null:yy(this.user),joined:this.join_ms>0,links_left:this.chain===null?0:this.chain.next+1}:null,server_time:e,server_tick:e===null?null:this.time_to_tick(e),ping:this.ping(),engine:{base_tick:this.engine.base_tick,initial_tick:this.engine.initial_tick,frontier_ms:this.engine.frontier_ms,next_index:this.engine.next_index,max_index:this.engine.max_index,pending_posts:this.engine.posts.size,pending_locals:this.engine.locals.size,checks:this.engine.checks,desync:this.engine.desync},memo_ticks:this.memos.map(r=>r.tick),client_debug:((i=(n=this.client_api).debug_dump)==null?void 0:i.call(n))??null}}static name_gen(){return xm()}static nick_gen(){return by()}on_event(e){if(e.$==="post"){let n=rc(e.post,this.cfg);const i=e.post.name;if(i!==void 0){const r=this.engine.locals.get(i);r&&(n=Math.min(n,this.time_to_tick(r.client_time)))}this.engine=$c(this.engine,e,this.cfg),this.invalidate(n),this.report_desync()}else this.engine=$c(this.engine,e,this.cfg)}invalidate(e){this.memos=this.memos.filter(n=>n.tick<e)}auth_next(){if(this.user===null)return{$:"Anon"};if(this.chain!==null&&this.join_ms>0){const i=Ty(this.chain);if(i!==null)return this.chain=i[1],{$:"Pass",link:i[0]};this.chain=null}this.chain===null&&(this.chain=Jd(Qi(Na(16)),Zd));const e=Math.max(this.server_time(),this.join_ms+1);this.join_ms=e;const n=Ey(this.chain);return{$:"Join",sign:Sy(this.user,Sm(this.room,n,e)),head:n,time:e}}remember(e,n){this.memos=this.memos.filter(i=>i.tick!==e),this.memos.push({tick:e,state:n}),this.memos.length>ky&&this.memos.shift()}report_desync(){if(this.desync_fired||this.engine.desync===null)return;this.desync_fired=!0;const e=this.engine.desync;console.error(`[VIBI] DESYNC at tick ${e.tick}: local hash ${e.ours} != remote hash ${e.theirs}`),this.on_desync_cb&&this.on_desync_cb(e)}};q(ja,"game",ja);let cf=ja;const ba=8,Oy=Math.PI*2/ba,Fy=["N","NW","W","SW","S","SE","E","NE"];class By{constructor(e){q(this,"camera");q(this,"step",0);q(this,"yaw",0);q(this,"distance",27);q(this,"targetDistance",27);q(this,"pitch",Nu.degToRad(48));q(this,"focus",new te);this.camera=new Ln(26,e,.5,500)}rotate(e){this.step+=e}zoom(e){this.targetDistance=Nu.clamp(this.targetDistance*e,12,60)}get facingName(){return Fy[(this.step%ba+ba)%ba]}basis(){const e=Math.sin(this.yaw),n=Math.cos(this.yaw);return{fx:-e,fz:-n,rx:n,rz:-e}}update(e,n){const i=1-Math.exp(-e*10);this.yaw+=(this.step*Oy-this.yaw)*i,this.distance+=(this.targetDistance-this.distance)*i,this.focus.lerp(n,1-Math.exp(-e*8));const r=this.distance*Math.cos(this.pitch);this.camera.position.set(this.focus.x+Math.sin(this.yaw)*r,this.focus.y+this.distance*Math.sin(this.pitch),this.focus.z+Math.cos(this.yaw)*r),this.camera.lookAt(this.focus.x,this.focus.y+.8,this.focus.z)}}const Ot={ink:"#1e150e",woodDark:"#3a271a",wood:"#6b4a2e",woodLight:"#8a6340",parchment:"#b89a68",parchmentDark:"#9c7f52",red:"#a3283b",bone:"#d9c39a"};let Qd=!1;function zy(){if(Qd)return;Qd=!0;const t=document.createElementNS("http://www.w3.org/2000/svg","svg");t.setAttribute("width","0"),t.setAttribute("height","0"),t.style.position="absolute",t.innerHTML=`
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
    <stop offset="0" stop-color="${Ot.woodLight}"/>
    <stop offset=".6" stop-color="${Ot.wood}"/>
    <stop offset="1" stop-color="${Ot.woodDark}"/>
  </radialGradient>
  <radialGradient id="ui-parchment" cx="45%" cy="40%" r="65%">
    <stop offset="0" stop-color="${Ot.parchment}"/>
    <stop offset="1" stop-color="${Ot.parchmentDark}"/>
  </radialGradient>
</defs>`,document.body.prepend(t)}const eh=[["N",0],["E",90],["S",180],["W",270]],th=42;class Hy{constructor(e){q(this,"rose");q(this,"letters",[]);q(this,"lastDeg",NaN);zy();const n=[45,135,225,315].map(i=>`<polygon transform="rotate(${i})" points="0,-24 4,0 0,3 -4,0" fill="${Ot.parchmentDark}" stroke="${Ot.ink}" stroke-width="1.5" stroke-linejoin="round"/>`).join("");e.classList.add("ui-dial"),e.setAttribute("role","img"),e.setAttribute("aria-label","Compass"),e.innerHTML=`
<svg class="layer base" viewBox="-50 -50 100 100"><g filter="url(#ui-paint)">
  <circle r="47" fill="url(#ui-wood)" stroke="${Ot.ink}" stroke-width="3.5"/>
  <circle r="37" fill="url(#ui-parchment)" stroke="${Ot.ink}" stroke-width="2.5"/>
  <circle r="31" fill="none" stroke="${Ot.ink}" stroke-width="1" stroke-dasharray="2 3" opacity=".5"/>
</g></svg>
<div class="layer rot rose"><svg viewBox="-50 -50 100 100"><g filter="url(#ui-paint)">
  ${n}
  <polygon points="0,-33 7,0 0,5 -7,0" fill="${Ot.red}" stroke="${Ot.ink}" stroke-width="2" stroke-linejoin="round"/>
  <polygon points="0,33 7,0 0,-5 -7,0" fill="${Ot.bone}" stroke="${Ot.ink}" stroke-width="2" stroke-linejoin="round"/>
</g></svg></div>
<svg class="layer" viewBox="-50 -50 100 100"><g filter="url(#ui-paint)">
  <circle r="4" fill="${Ot.woodLight}" stroke="${Ot.ink}" stroke-width="2"/>
</g></svg>
${eh.map(([i])=>`<span class="compass-letter${i==="N"?" north":""}">${i}</span>`).join("")}`,this.rose=e.querySelector(".rose"),this.letters=[...e.querySelectorAll(".compass-letter")]}update(e){const n=e*180/Math.PI;Math.abs(n-this.lastDeg)<.05||(this.lastDeg=n,this.rose.style.transform=`rotate(${n.toFixed(2)}deg)`,eh.forEach(([,i],r)=>{const s=(i+n)*Math.PI/180,o=Math.sin(s)*th,a=-Math.cos(s)*th;this.letters[r].style.transform=`translate(-50%, -50%) translate(${o.toFixed(2)}cqw, ${a.toFixed(2)}cqw)`}))}}const ra=480,nh=[{name:"Day",from:0,to:.5,color:"#d9a940"},{name:"Dusk",from:.5,to:.7,color:"#b0532f"},{name:"Night",from:.7,to:1,color:"#33456b"}],js=8,lf=[.28,.37,.76],Vy=[.07,.085,.16],jc=[[0,[.86,.74,.78]],[.06,[1,1,1]],[.46,[1,1,1]],[.53,[1,.8,.6]],[.64,[.86,.6,.55]],[.72,lf],[.94,lf],[1,[.86,.74,.78]]],Gy=[[0,.25],[.06,0],[.6,0],[.72,.6],[.94,.6],[1,.25]],Wy=[[0,.2],[.06,0],[.48,0],[.62,.25],[.72,.6],[.94,.6],[1,.2]];function Kc(t,e){for(let n=1;n<t.length;n++){const[i,r]=t[n];if(e<=i){const[s,o]=t[n-1],a=(e-s)/(i-s||1),c=a*a*(3-2*a);return typeof o=="number"?o+(r-o)*c:o.map((l,f)=>l+(r[f]-l)*c)}}return t[t.length-1][1]}class Xy{constructor(e=.08){q(this,"time");q(this,"moonOverride",null);this.time=e*ra}get moon(){return this.moonOverride!==null?this.moonOverride:(Math.floor(this.time/ra-(this.fraction<.1?1:0))%js+js)%js}get moonLight(){return(1+Math.cos(this.moon/js*Math.PI*2))/2}get day(){return Math.floor(this.time/ra)+1}get fraction(){return this.time/ra%1}get phase(){const e=this.fraction;return nh.find(n=>e>=n.from&&e<n.to)??nh[0]}update(e){this.time+=e}apply(e,n,i,r){const s=this.fraction,o=this.moonLight,a=Vy.map((p,_)=>p+(lf[_]-p)*o);jc[5][1]=jc[6][1]=a;const[c,l,f]=Kc(jc,s);e.setRGB(c,l,f),n.value=Kc(Gy,s),i.setRGB(.1*c,.08*l,.06*f+.02);const u=Kc(Wy,s),m=Math.min(1,Math.max(0,(u-.25)/.35));r.value=Math.min(1,u+.3*(1-o)*m)}}`${Array.from({length:8},(t,e)=>`<path transform="rotate(${e*45})" d="M-3 -10 L0 -16 L3 -10 Z" fill="#e8b23a" stroke="${Ot.ink}" stroke-width="1.5" stroke-linejoin="round"/>`).join("")}${Ot.ink}`;function $y(t,e){const n=(t/js+.5)%1,i=Math.cos(n*Math.PI*2),r=-1,s=[];for(let o=0;o<=24;o++){const a=-Math.PI/2+o/24*Math.PI;s.push(`${(r*e*Math.cos(a)).toFixed(2)} ${(e*Math.sin(a)).toFixed(2)}`)}for(let o=24;o>=0;o--){const a=-Math.PI/2+o/24*Math.PI;s.push(`${(r*i*e*Math.cos(a)).toFixed(2)} ${(e*Math.sin(a)).toFixed(2)}`)}return`M${s.join(" L")} Z`}`${$y(0,11)}${Ot.ink}`;class qy{constructor(e){q(this,"down",new Set);q(this,"pressed",new Set);q(this,"wheel",0);q(this,"mouseX",-1);q(this,"mouseY",-1);q(this,"pageX",-1);q(this,"pageY",-1);q(this,"clicked",!1);q(this,"rightClicked",!1);addEventListener("keydown",n=>{this.down.has(n.code)||this.pressed.add(n.code),this.down.add(n.code)}),addEventListener("keyup",n=>this.down.delete(n.code)),addEventListener("blur",()=>this.down.clear()),e.addEventListener("wheel",n=>{this.wheel+=Math.sign(n.deltaY),n.preventDefault()},{passive:!1}),addEventListener("mousemove",n=>{this.pageX=n.clientX,this.pageY=n.clientY}),e.addEventListener("mousemove",n=>{this.mouseX=n.clientX,this.mouseY=n.clientY}),e.addEventListener("mouseleave",()=>this.mouseX=this.mouseY=-1),e.addEventListener("mousedown",n=>{n.button===0&&(this.clicked=!0),n.button===2&&(this.rightClicked=!0)}),e.addEventListener("contextmenu",n=>n.preventDefault())}isDown(e){return this.down.has(e)}wasPressed(e){return this.pressed.has(e)}endFrame(){this.pressed.clear(),this.wheel=0,this.clicked=!1,this.rightClicked=!1}}function au(t){let e=t>>>0;return()=>{e=e+1831565813>>>0;let n=e;return n=Math.imul(n^n>>>15,n|1),n^=n+Math.imul(n^n>>>7,n|61),((n^n>>>14)>>>0)/4294967296}}function gi(t,e,n){let i=t*374761393+e*668265263+n*2246822519|0;return i=Math.imul(i^i>>>13,1274126177),i^=i>>>16,(i>>>0)/4294967296}const ih=t=>t*t*(3-2*t);function Yy(t,e,n){const i=Math.floor(t),r=Math.floor(e),s=ih(t-i),o=ih(e-r),a=gi(i,r,n),c=gi(i+1,r,n),l=gi(i,r+1,n),f=gi(i+1,r+1,n);return a+(c-a)*s+(l-a)*o+(a-c-l+f)*s*o}function Zc(t,e,n,i=4){let r=0,s=1,o=0,a=1;for(let c=0;c<i;c++)r+=Yy(t*a,e*a,n+c*101)*s,o+=s,s*=.5,a*=2;return r/o}function Xr(t,e,n,i,r,s,o=0){t.fillStyle=s,t.beginPath(),t.ellipse(e,n,i,r,o,0,Math.PI*2),t.fill()}function cs(t,e,n,i,r,s,o,a){t.save(),t.translate(e,n),t.rotate(s),t.fillStyle=o,t.beginPath(),t.moveTo(0,0),t.quadraticCurveTo(r,-i*.5,0,-i),t.quadraticCurveTo(-r,-i*.5,0,0),t.fill(),a&&(t.strokeStyle=a,t.lineWidth=1,t.beginPath(),t.moveTo(0,-i*.1),t.lineTo(0,-i*.8),t.stroke()),t.restore()}function Jc(t,e,n,i,r,s,o,a){const c=(e+i)/2+s,l=(n+r)/2;t.strokeStyle=a,t.lineWidth=o,t.lineCap="round",t.beginPath(),t.moveTo(e,n),t.quadraticCurveTo(c,l,i,r),t.stroke()}function rh(t,e,n,i,r,s){const o=(t+n)/2+r,a=(e+i)/2,c=1-s;return[c*c*t+2*c*s*o+s*s*n,c*c*e+2*c*s*a+s*s*i]}function sh(t,e,n,i=!1){const r=au(11),s=e/2,o=n-4;for(let c=0;c<14;c++){const l=-1.2+c/13*2.4;cs(t,s+l*12,o,28+r()*12,6,l*.6,c%2?"#7a7a3a":"#8c8a45")}const a=7;for(let c=0;c<2;c++)for(let l=0;l<a;l++){if(l%2!==c)continue;const f=l/(a-1),u=-.75+f*1.5+(r()-.5)*.15,m=(82+r()*22-Math.abs(u)*12)*(i?.32:1),p=s+(f-.5)*14,_=o-6,b=s+Math.sin(u)*m,d=o-Math.cos(u)*m,h=(r()-.5)*18,A=c===0?"#6b4a2e":"#8a6238";if(Jc(t,p,_,b,d,h,c===0?7:6.5,A),i){t.fillStyle="#c9a26a",t.beginPath(),t.ellipse(b,d,3.2,2.2,u,0,Math.PI*2),t.fill(),r(),r(),r(),r();continue}const[R,T]=rh(p,_,b,d,h,.55+r()*.15),y=u+(r()<.5?-.6:.6),M=16+r()*12;Jc(t,R,T,R+Math.sin(y)*M,T-Math.cos(y)*M,0,4.5,A),Jc(t,...rh(p,_,b,d,h,.82),b,d,0,4,"#b48a58"),r()<.6&&cs(t,b,d+5,15,6,u+.6,"#7d8a3e","#5d6a2c")}for(let c=0;c<9;c++){const l=-1+c/8*2;cs(t,s+l*10,o+2,20+r()*8,5.5,l*.7,c%2?"#9a9850":"#86843f")}}function oh(t,e,n,i=!1){const r=au(5),s=e/2,o=n-4,a=n*.95,c=e*.4,l=[["#284a22","#1f3b1b",1],["#3a6a2c","#2e5824",.82],["#4f8a38","#40762f",.6]];for(const[u,m,p]of l)for(let _=0;_<16;_++){const b=r()*Math.PI,d=.55+r()*.45,h=s-Math.cos(b)*c*d*p-(p<.7?8:0),A=o-16-Math.sin(b)*a*.6*d*p-(p<.7?14:0);Xr(t,h,A,20*p+7,17*p+6,u);for(let R=0;R<3;R++)cs(t,h+(r()-.5)*18,A+(r()-.5)*10,14,6,(r()-.5)*2.4,u,m)}for(let u=0;u<13;u++){const m=.15+u/12*(Math.PI-.3),p=s-Math.cos(m)*c*.95,_=o-16-Math.sin(m)*a*.58;cs(t,p,_,20,8,-Math.cos(m)*1.2+(r()-.5)*.5,u%3?"#3a6a2c":"#4f8a38","#24461f")}for(let u=0;u<7;u++)cs(t,s-26+r()*30,o-a*.42-r()*22,15,6,(r()-.5)*1.5,"#7fb056");if(i){for(const[u,m]of[[-30,-40],[18,-66],[4,-30]])Xr(t,s+u,o+m,3.6,3.6,"#6d8a3a"),Xr(t,s+u-.8,o+m-.8,2.4,2.4,"#94b052");return}const f=[[-34,-36],[-10,-58],[22,-40],[34,-70],[-28,-82],[2,-26],[8,-92]];for(const[u,m]of f)for(const[p,_]of[[0,0],[7,3],[2,8]]){const b=s+u+p,d=o+m+_;Xr(t,b,d,5.5,5.5,"#8e1f35"),Xr(t,b-.8,d-.8,4.2,4.2,"#c23552"),Xr(t,b-2,d-2.2,1.5,1.3,"#f3a0ae")}}const sc=[{item:"garland",name:"Garland",verb:"Hang"},{item:"ornament",name:"Ornaments",verb:"Hang"},{item:"string_lights",name:"String lights",verb:"Hang"},{item:"star",name:"Star",verb:"Top with"}],ah="christmas_tree",Qc=t=>t?`${ah}_${t}`:ah,el=t=>t?`pine_xmas_${t}`:"pine",wm=Array.from({length:1<<sc.length},(t,e)=>e),ka=4,Oa=8,jy=["plain","dots","stripes"],Em={red:["#c3333b","#f2d04a"],green:["#2e8a46","#e8433d"],blue:["#2f6fd0","#f4f0e6"],gold:["#e0b020","#c3333b"],purple:["#8a3ad0","#f2d04a"],pink:["#e86fa8","#f4f0e6"],white:["#f2efe6","#c3333b"],black:["#2e2c34","#e0b020"]},oc=Object.keys(Em),ch=(t,e)=>`wrap_${t}_${e}`,lh=(t,e)=>`gift_${t}_${e}`,cu=["plain","cross","slime","star"],Ky=oc,Zy=t=>Em[t],ls=(t,e)=>`banner_${t}_${e}`,nt=40,_n=[{id:"twig",name:"Twig",icon:"item_twig",stack:nt},{id:"berries",name:"Berries",icon:"item_berries",stack:nt},{id:"stone",name:"Stone",icon:"item_stone",stack:nt},{id:"cut_grass",name:"Cut grass",icon:"item_cut_grass",stack:nt},{id:"reed",name:"Reed",icon:"item_reed",stack:nt},{id:"sharp_stone",name:"Knapped stone",icon:"item_sharp_stone",stack:nt},{id:"hammer",name:"Hammer",icon:"item_hammer",stack:1},{id:"stone_axe",name:"Stone axe",icon:"item_stone_axe",stack:1,tier:1},{id:"log",name:"Log",icon:"item_log",stack:nt},{id:"sapling",name:"Sapling",icon:"item_sapling",stack:nt},{id:"shovel",name:"Shovel",icon:"item_shovel",stack:1},{id:"hoe",name:"Hoe",icon:"item_hoe",stack:1},{id:"wheat_seeds",name:"Wheat seeds",icon:"item_wheat_seeds",stack:nt},{id:"wheat",name:"Wheat",icon:"item_wheat",stack:nt},{id:"bucket",name:"Bucket",icon:"item_bucket",stack:1},{id:"water_bucket",name:"Bucket of water",icon:"item_water_bucket",stack:1},{id:"grass_tuft",name:"Grass tuft",icon:"item_grass_tuft",stack:nt},{id:"flower_tuft",name:"Flower tuft",icon:"item_flower_tuft",stack:nt},{id:"pinecone",name:"Pinecone",icon:"item_pinecone",stack:nt},{id:"stone_pickaxe",name:"Stone pickaxe",icon:"item_stone_pickaxe",stack:1,tier:1},{id:"torch",name:"Torch",icon:"item_torch",stack:1,light:4.5},{id:"sturdy_axe",name:"Sturdy axe",icon:"item_sturdy_axe",stack:1,acts:"stone_axe",speed:.8},{id:"sturdy_axe_1",name:"Keen sturdy axe",icon:"item_sturdy_axe",stack:1,acts:"stone_axe",speed:.75},{id:"sturdy_axe_2",name:"Superb sturdy axe",icon:"item_sturdy_axe",stack:1,acts:"stone_axe",speed:.7},{id:"sturdy_axe_m",name:"Masterwork axe",icon:"item_sturdy_axe_m",stack:1,acts:"stone_axe",speed:.65,master:!0},{id:"sturdy_pickaxe",name:"Sturdy pickaxe",icon:"item_sturdy_pickaxe",stack:1,acts:"stone_pickaxe",speed:.8},{id:"sturdy_pickaxe_1",name:"Keen sturdy pickaxe",icon:"item_sturdy_pickaxe",stack:1,acts:"stone_pickaxe",speed:.75},{id:"sturdy_pickaxe_2",name:"Superb sturdy pickaxe",icon:"item_sturdy_pickaxe",stack:1,acts:"stone_pickaxe",speed:.7},{id:"sturdy_pickaxe_m",name:"Masterwork pickaxe",icon:"item_sturdy_pickaxe_m",stack:1,acts:"stone_pickaxe",speed:.65,master:!0},{id:"rope",name:"Rope",icon:"item_rope",stack:nt},{id:"plank",name:"Plank",icon:"item_plank",stack:nt},{id:"copper_ore",name:"Copper ore",icon:"item_copper_ore",stack:nt},{id:"copper_bar",name:"Copper bar",icon:"item_copper_bar",stack:nt},{id:"iron_ore",name:"Iron ore",icon:"item_iron_ore",stack:nt},{id:"iron_bar",name:"Iron bar",icon:"item_iron_bar",stack:nt},{id:"cloth",name:"Cloth",icon:"item_cloth",stack:nt},{id:"leather",name:"Leather",icon:"item_leather",stack:nt},{id:"stone_brick",name:"Stone brick",icon:"item_stone_brick",stack:nt},{id:"gold_ore",name:"Gold ore",icon:"item_gold_ore",stack:nt},{id:"leather_bag",name:"Leather bag",icon:"item_leather_bag",iconFull:"item_leather_bag_full",stack:1,bag:8},{id:"fiber_bag",name:"Fiber bag",icon:"item_fiber_bag",iconFull:"item_fiber_bag_full",stack:1,bag:2}];for(const[t,e,n,i]of[["copper","copper",2,.6],["iron","iron",3,.45]])for(const[r,s,o]of[["axe","axe","stone_axe"],["pickaxe","pickaxe","stone_pickaxe"]]){const c=[`${e[0].toUpperCase()+e.slice(1)} ${s}`,`Keen ${e} ${s}`,`Superb ${e} ${s}`,`Masterwork ${e} ${s}`];["","_1","_2","_m"].forEach((l,f)=>_n.push({id:`${t}_${r}${l}`,name:c[f],icon:f===3?`item_${t}_${r}_m`:`item_${t}_${r}`,stack:1,acts:o,tier:n,speed:i-.05*f,master:f===3||void 0}))}for(const[t,e]of[["workbench","Workbench"],["workbench_2","Workbench II"],["tool_maker","Tool maker"],["furnace","Furnace"],["chest","Chest"],["campfire","Campfire"],["fence","Wooden fence"],["fence_gate","Gate"],["stone_wall","Stone wall"],["lantern","Lantern"],["flower_bed","Flower bed"],["bench","Bench"],["pressure_plate","Pressure plate"],["palisade","Palisade"],["battlement_wall","Battlement wall"],["timber_wall","Timber wall"],["window","Window"],["tower","Tower"],["table","Table"],["stool","Stool"],["bookshelf","Bookshelf"],["crate","Crate"],["barrel","Barrel"],["straw_bed","Straw bed"],["canopy_bed","Canopy bed"],["fireplace","Fireplace"],["candelabra","Candelabra"],["wall_torch","Wall torch"],["anvil","Anvil"],["loom","Loom"],["tannery","Tannery"],["mason_table","Mason's table"],["armor_stand","Slime armour"],["well","Well"],["scarecrow","Scarecrow"],["market_stall","Market stall"],["statue","Statue"],["fountain","Fountain"]])_n.push({id:t,name:e,icon:t,stack:nt,places:t});_n.push({id:"wheelbarrow",name:"Wheelbarrow",icon:"wheelbarrow",stack:1,places:"wheelbarrow"});for(const t of cu)for(const e of oc)_n.push({id:ls(t,e),name:"Banner",icon:ls(t,e),stack:nt,places:ls(t,e)});_n.push({id:"wood_floor",name:"Wooden floor",icon:"item_wood_floor",stack:nt,floor:1});_n.push({id:"cobble_path",name:"Cobblestone path",icon:"item_cobble_path",stack:nt,floor:2});_n.push({id:"thatch_roof",name:"Thatch roof",icon:"item_thatch_roof",stack:nt,roof:1});_n.push({id:"tile_roof",name:"Tiled roof",icon:"item_tile_roof",stack:nt,roof:2});for(const[t,e]of[["festive_table","Festive table"],["christmas_tree","Christmas tree"],["present","Present"],["candy_cane","Candy cane"]])_n.push({id:t,name:e,icon:t==="christmas_tree"?"christmas_tree":t,stack:nt,places:t});for(const t of sc)_n.push({id:t.item,name:t.name,icon:"item_"+t.item,stack:nt});_n.push({id:"gift_box",name:"Gift box",icon:"gift_box",stack:nt,places:"gift_box"});for(const t of jy)for(const e of oc)_n.push({id:ch(t,e),name:"Wrapping paper",icon:"item_"+ch(t,e),stack:nt}),_n.push({id:lh(t,e),name:"Present",icon:lh(t,e),stack:1});const Tm=Object.fromEntries(_n.map(t=>[t.id,t])),qn=[{id:"campfire_big",name:"Campfire",sprite:"campfire",width:2.1,radius:.55,shadow:.7,spacing:1.6,light:8,lightCore:3.5,flame:1.45,burns:!0,fire:"campfire"},{id:"campfire",name:"Campfire",sprite:"campfire",width:2.1,radius:.55,shadow:.7,spacing:1.6,light:8,flame:1,burns:!0,fire:"campfire"},{id:"campfire_low",name:"Campfire",sprite:"campfire_low",width:2.1,radius:.55,shadow:.7,spacing:1.6,light:5,flame:.55,burns:!0,fire:"campfire"},{id:"campfire_out",name:"Burnt-out campfire",sprite:"campfire_out",width:2.1,radius:.55,shadow:.7,spacing:1.6,fire:"campfire"},{id:"tree",name:"Tree",sprite:"tree",width:2.6,radius:.35,shadow:1,spacing:1.8},{id:"pine",name:"Pine",sprite:"pine",width:2.2,radius:.3,shadow:.9,spacing:1.7},{id:"boulder",name:"Boulder",sprite:"boulder",width:1.6,radius:.6,shadow:.8,spacing:1.8},{id:"stones",name:"Stones",sprite:"stones",width:.8,radius:0,shadow:.35},{id:"twig_bush",name:"Twig bush",sprite:"twig_bush",width:1.5,radius:.25,shadow:.5,spacing:1.3},{id:"berry_bush",name:"Berry bush",sprite:"berry_bush",width:1.5,radius:.3,shadow:.55,spacing:1.3},{id:"twig_bush_empty",name:"Picked twig bush",sprite:"twig_bush_empty",width:1.5,radius:.25,shadow:.45,spacing:1.3},{id:"berry_bush_empty",name:"Picked berry bush",sprite:"berry_bush_empty",width:1.5,radius:.3,shadow:.55,spacing:1.3},{id:"stones_bare",name:"Pebbles",sprite:"stones_bare",width:.6,radius:0,shadow:.15},{id:"grass",name:"Grass",sprite:"grass",width:.9,radius:0,shadow:.3,cover:!0},{id:"grass_cut",name:"Cut grass",sprite:"grass_cut",width:.9,radius:0,shadow:.15,cover:!0},{id:"flowers",name:"Flowers",sprite:"flowers",width:.7,radius:0,shadow:0,cover:!0},{id:"reeds",name:"Reeds",sprite:"reeds",width:.9,radius:0,shadow:.25},{id:"reeds_cut",name:"Cut reeds",sprite:"reeds_cut",width:.9,radius:0,shadow:.15},{id:"tree_young",name:"Young tree",sprite:"tree",width:1.5,radius:.2,shadow:.55,spacing:1.8},{id:"pine_young",name:"Young pine",sprite:"pine",width:1.3,radius:.18,shadow:.5,spacing:1.7},{id:"sapling_planted",name:"Sapling",sprite:"sapling_planted",width:.7,radius:0,shadow:.2,spacing:1.8},{id:"pinecone_planted",name:"Pine sprout",sprite:"pinecone_planted",width:.6,radius:0,shadow:.2,spacing:1.7},{id:"log_fallen",name:"Fallen tree",sprite:"log_fallen",width:2.4,radius:.4,shadow:.9,spacing:1.8},{id:"stump",name:"Stump",sprite:"stump",width:.9,radius:.3,shadow:.45,spacing:1.3},{id:"workbench",name:"Workbench",sprite:"workbench",width:1.7,radius:.5,shadow:.8,spacing:1.5,station:!0},{id:"workbench_2",name:"Workbench II",sprite:"workbench_2",width:1.9,radius:.55,shadow:.9,spacing:1.6,station:!0},{id:"tool_maker",name:"Tool maker",sprite:"tool_maker",width:1.8,radius:.55,shadow:.85,spacing:1.6,station:!0},{id:"chest",name:"Chest",sprite:"chest",width:1.3,radius:.45,shadow:.6,spacing:1.2,chest:15},{id:"crag",name:"Crag",sprite:"crag",width:2.6,radius:.85,shadow:1.2,spacing:2.6},{id:"crag_empty",name:"Crag",sprite:"crag_empty",width:2.6,radius:.85,shadow:1.2,spacing:2.6},{id:"crag_falling",name:"Crag",sprite:"crag_empty",width:2.6,radius:.85,shadow:1.2,spacing:2.6},{id:"boulder_chipped",name:"Chipped boulder",sprite:"boulder",width:1.05,radius:.4,shadow:.55,spacing:1.8},{id:"vein_copper_mined",name:"Mined copper vein",sprite:"vein_copper_mined",width:1.6,radius:.6,shadow:.8,spacing:1.8},{id:"vein_iron_mined",name:"Mined iron vein",sprite:"vein_iron_mined",width:1.7,radius:.6,shadow:.85,spacing:1.8},{id:"furnace",name:"Furnace",sprite:"furnace",width:1.7,radius:.55,shadow:.8,spacing:1.6,station:!0,light:4},{id:"vein_copper",name:"Copper vein",sprite:"vein_copper",width:1.6,radius:.6,shadow:.8,spacing:1.8},{id:"vein_iron",name:"Iron vein",sprite:"vein_iron",width:1.7,radius:.6,shadow:.85,spacing:1.8},{id:"mine_entrance",name:"Cave",sprite:"mine_entrance",width:3.8,radius:1.25,shadow:1.6,spacing:3.2,portal:"enter"},{id:"mine_exit",name:"Way out",sprite:"mine_exit",width:1.1,radius:.3,shadow:.3,portal:"out"},{id:"mine_up",name:"Ladder",sprite:"mine_up",width:.8,radius:.25,shadow:.3,portal:"up"},{id:"mine_hole",name:"Hole",sprite:"mine_hole",width:1.5,radius:.35,shadow:0,portal:"down"},{id:"boulder_hole",name:"Boulder",sprite:"boulder",width:1.6,radius:.6,shadow:.8,spacing:1.8},{id:"mine_wall",name:"Rock wall",sprite:"mine_wall",width:1.45,radius:.5,shadow:0,inert:!0},{id:"wall_mined",name:"Rock wall",sprite:"mine_wall",width:1.45,radius:.5,shadow:0,inert:!0},{id:"wall_copper",name:"Copper vein",sprite:"wall_copper",width:1.45,radius:.5,shadow:0},{id:"wall_iron",name:"Iron vein",sprite:"wall_iron",width:1.45,radius:.5,shadow:0},{id:"wall_gold",name:"Gold vein",sprite:"wall_gold",width:1.45,radius:.5,shadow:0},{id:"fence",name:"Wooden fence",sprite:"fence",width:1.15,radius:.35,shadow:.2,structure:"fence"},{id:"fence_gate",name:"Gate",sprite:"fence_gate",width:1.2,radius:.4,shadow:.2,structure:"gate"},{id:"fence_gate_open",name:"Gate",sprite:"fence_gate_open",width:1.2,radius:0,shadow:.2,structure:"gate"},{id:"stone_wall",name:"Stone wall",sprite:"stone_wall",width:1.25,radius:.48,shadow:.45,structure:"wall"},{id:"lantern",name:"Lantern",sprite:"lantern",width:.75,radius:.2,shadow:.25,light:5},{id:"flower_bed",name:"Flower bed",sprite:"flower_bed",width:1.3,radius:.4,shadow:.3,structure:"planter"},{id:"pressure_plate",name:"Pressure plate",sprite:"pressure_plate",width:.8,radius:0,shadow:.1,structure:"plate"},{id:"bench",name:"Bench",sprite:"bench",width:1.4,radius:.4,shadow:.3,structure:"bench"},{id:"palisade",name:"Palisade",sprite:"palisade",width:1.2,radius:.42,shadow:.4,structure:"palisade"},{id:"battlement_wall",name:"Battlement wall",sprite:"battlement_wall",width:1.25,radius:.48,shadow:.5,structure:"battlement"},{id:"timber_wall",name:"Timber wall",sprite:"timber_wall",width:1.25,radius:.48,shadow:.5,structure:"timber"},{id:"tower",name:"Tower",sprite:"tower",width:1.3,radius:.55,shadow:.7,structure:"tower"},{id:"window",name:"Window",sprite:"window",width:1.25,radius:.48,shadow:.5,structure:"window"},{id:"anvil",name:"Anvil",sprite:"anvil",width:1.3,radius:.45,shadow:.6,spacing:1.4,station:!0},{id:"loom",name:"Loom",sprite:"loom",width:1.6,radius:.5,shadow:.7,spacing:1.4,station:!0},{id:"tannery",name:"Tannery",sprite:"tannery",width:1.7,radius:.5,shadow:.7,spacing:1.4,station:!0},{id:"mason_table",name:"Mason's table",sprite:"mason_table",width:1.6,radius:.5,shadow:.7,spacing:1.4,station:!0},{id:"armor_stand",name:"Slime armour",sprite:"armor_stand",width:1.25,radius:.32,shadow:.4},{id:"farmland",name:"Tilled soil",sprite:"farmland",width:1.05,radius:0,shadow:0},{id:"farmland_wet",name:"Watered soil",sprite:"farmland_wet",width:1.05,radius:0,shadow:0},{id:"wheat_1",name:"Wheat sprouts",sprite:"wheat_1",width:1.05,radius:0,shadow:.05},{id:"wheat_1_wet",name:"Wheat sprouts",sprite:"wheat_1_wet",width:1.05,radius:0,shadow:.05},{id:"wheat_2",name:"Young wheat",sprite:"wheat_2",width:1.05,radius:0,shadow:.1},{id:"wheat_2_wet",name:"Young wheat",sprite:"wheat_2_wet",width:1.05,radius:0,shadow:.1},{id:"wheat_ripe",name:"Ripe wheat",sprite:"wheat_ripe",width:1.1,radius:0,shadow:.15},{id:"wheat_stubble",name:"Stubble",sprite:"wheat_stubble",width:1.05,radius:0,shadow:0},{id:"well",name:"Well",sprite:"well",width:1.7,radius:.55,shadow:.7,spacing:1.4},{id:"scarecrow",name:"Scarecrow",sprite:"scarecrow",width:1.2,radius:.2,shadow:.3},{id:"wheelbarrow",name:"Wheelbarrow",sprite:"wheelbarrow",width:1.2,radius:.35,shadow:.3,chest:8},{id:"market_stall",name:"Market stall",sprite:"market_stall",width:1.6,radius:.45,shadow:.5,structure:"stall",chest:8},{id:"statue",name:"Statue",sprite:"statue",width:1.3,radius:.45,shadow:.6},{id:"fountain",name:"Fountain",sprite:"fountain",width:2,radius:.7,shadow:.6,spacing:1.4},{id:"table",name:"Table",sprite:"table",width:1.2,radius:.42,shadow:.3,structure:"table"},{id:"stool",name:"Stool",sprite:"stool",width:.6,radius:.2,shadow:.2,structure:"stool"},{id:"bookshelf",name:"Bookshelf",sprite:"bookshelf",width:1.1,radius:.4,shadow:.4,structure:"bookshelf"},{id:"crate",name:"Crate",sprite:"crate",width:.9,radius:.36,shadow:.3,structure:"crate",chest:8},{id:"straw_bed",name:"Straw bed",sprite:"straw_bed",width:1.1,radius:.36,shadow:.2,structure:"bed",bed:!0},{id:"canopy_bed",name:"Canopy bed",sprite:"canopy_bed",width:1.3,radius:.42,shadow:.4,structure:"canopy_bed",bed:!0},{id:"barrel",name:"Barrel",sprite:"barrel",width:.8,radius:.32,shadow:.35,chest:8},{id:"candelabra",name:"Candelabra",sprite:"candelabra",width:.6,radius:.18,shadow:.15,light:4.5,glow:"candelabra_glow"},{id:"wall_torch",name:"Wall torch",sprite:"wall_torch",width:.5,radius:0,shadow:0,light:5.5,wallMount:!0,glow:"wall_torch_glow"},{id:"fireplace_big",name:"Fireplace",sprite:"fireplace",width:1.7,radius:.5,shadow:.6,light:8,lightCore:3,flame:.75,burns:!0,fire:"fireplace"},{id:"fireplace",name:"Fireplace",sprite:"fireplace",width:1.7,radius:.5,shadow:.6,light:7,flame:.6,burns:!0,fire:"fireplace"},{id:"fireplace_low",name:"Fireplace",sprite:"fireplace",width:1.7,radius:.5,shadow:.6,light:4.5,flame:.35,burns:!0,fire:"fireplace"},{id:"fireplace_out",name:"Cold fireplace",sprite:"fireplace_out",width:1.7,radius:.5,shadow:.6,fire:"fireplace"},{id:"window_open",name:"Window",sprite:"window",width:1.25,radius:.48,shadow:.5,structure:"window"},{id:"vein_gold",name:"Gold vein",sprite:"vein_gold",width:1.7,radius:.6,shadow:.85,spacing:1.8},{id:"vein_crystal",name:"Crystal vein",sprite:"vein_crystal",width:1.6,radius:.6,shadow:.8,spacing:1.8}];for(const t of cu)for(const e of oc)qn.push({id:ls(t,e),name:"Banner",sprite:ls(t,e),width:1.1,radius:.15,shadow:.2});qn.push({id:"festive_table",name:"Festive table",sprite:"festive_table",width:2.1,radius:.55,shadow:.8,spacing:1.6,station:!0});for(const t of wm)qn.push({id:Qc(t),name:"Christmas tree",sprite:Qc(t),width:1.9,radius:.4,shadow:.8,spacing:1.4,light:t&Oa?4.5:t&ka?3.5:void 0,holds:sc.filter((e,n)=>t&1<<n).map(e=>e.item),glow:t&(Oa|ka)?`${Qc(t)}_glow`:void 0,decor:{kind:"tree",mask:t}});const Jy=qn.find(t=>t.id==="pine");for(const t of wm.slice(1))qn.push({...Jy,id:el(t),sprite:el(t),light:t&Oa?4.5:t&ka?3.5:void 0,holds:sc.filter((e,n)=>t&1<<n).map(e=>e.item),glow:t&(Oa|ka)?`${el(t)}_glow`:void 0,decor:{kind:"pine",mask:t}});qn.push({id:"gift_box",name:"Gift box",sprite:"gift_box",width:.85,radius:.28,shadow:.3,chest:5});qn.push({id:"present",name:"Present",sprite:"present",width:.75,radius:.25,shadow:.3});qn.push({id:"candy_cane",name:"Candy cane",sprite:"candy_cane",width:.5,radius:.12,shadow:.2});for(const t of Object.values(Tm))qn.push({id:eM(t.id),name:t.name,sprite:t.icon,width:.55,radius:0,shadow:.22,drop:t.id});for(const t of Object.values(Tm))t.bag&&t.iconFull&&qn.push({id:Qy(t.id),name:t.name,sprite:t.iconFull,width:.75,radius:0,shadow:.3,bagFull:t.id});function Qy(t){return`full_${t}`}function eM(t){return`drop_${t}`}const ff=Object.fromEntries(qn.map(t=>[t.id,t]));var kt=(t=>(t[t.Water=0]="Water",t[t.Sand=1]="Sand",t[t.Grass=2]="Grass",t[t.Forest=3]="Forest",t[t.Rocky=4]="Rocky",t[t.MineFloor=5]="MineFloor",t[t.MineRock=6]="MineRock",t))(kt||{}),Mn=(t=>(t[t.None=0]="None",t[t.Wood=1]="Wood",t[t.Cobble=2]="Cobble",t))(Mn||{});function tM(t,e,n,i){const r=n-(t+.5),s=i-(e+.5);return Math.abs(r)>Math.abs(s)?r>0?1:3:s>=0?0:2}class nM{constructor(e,n){q(this,"ground");q(this,"objects");q(this,"floor");q(this,"roof");q(this,"mineFloor");this.size=e,this.seed=n,this.ground=new Uint8Array(e*e),this.objects=new Array(e*e).fill(null),this.floor=new Uint8Array(e*e),this.roof=new Uint8Array(e*e)}inBounds(e,n){return e>=0&&n>=0&&e<this.size&&n<this.size}groundAt(e,n){return this.inBounds(e,n)?this.ground[n*this.size+e]:0}walkable(e,n){if(!this.inBounds(e,n))return!1;const i=this.ground[n*this.size+e];return i!==0&&i!==6}objectAt(e,n){return this.inBounds(e,n)?this.objects[n*this.size+e]:null}place(e,n,i,r=Math.random){const s=ff[e];if(!s)throw new Error(`unknown object: ${e}`);const o=s.radius>0?.2:.35,a={def:s,tx:n,tz:i,x:n+.5+(r()-.5)*o,z:i+.5+(r()-.5)*o,scale:.88+r()*.24,flip:r()<.5};return this.objects[i*this.size+n]=a,a}replace(e,n){const i=e.tz*this.size+e.tx;if(this.objects[i]!==e)return null;if(n===null)return this.objects[i]=null,null;const r=ff[n];if(!r)throw new Error(`unknown object: ${n}`);const s={...e,def:r};return this.objects[i]=s,s}crowded(e,n,i,r){if(i<=0)return null;const s=2,o=Math.floor(e),a=Math.floor(n);for(let c=-s;c<=s;c++)for(let l=-s;l<=s;l++){const f=this.objectAt(o+l,a+c);if(!f||f===r||!f.def.spacing)continue;const u=Math.max(i,f.def.spacing);if((f.x-e)**2+(f.z-n)**2<u*u)return f}return null}nearestTile(e,n,i,r){const s=Math.floor(e),o=Math.floor(n);let a=null,c=1/0;for(let l=-i;l<=i;l++)for(let f=-i;f<=i;f++){const u=s+f,m=o+l,p=(u+.5-e)**2+(m+.5-n)**2;p<c&&r(u,m)&&(c=p,a=[u,m])}return a}get spawn(){return{x:this.size/2+.5,z:this.size/2+.5}}}function iM(t,e){const n=new nM(t,e),i=au(e),r=t/2;for(let s=0;s<t;s++)for(let o=0;o<t;o++){const a=o-r,c=s-r,l=Math.hypot(a,c)/r,f=Zc(o/28,s/28,e)-Math.max(0,l-.72)*2.2,u=Zc(o/22,s/22,e+77),m=Zc(o/18,s/18,e+155)+l*.35;let p;f<.3?p=0:f<.34?p=1:m>.78&&l>.18?p=4:u>.55&&l>.1?p=3:p=2,l<.05&&(p=2),n.ground[s*t+o]=p}for(let s=0;s<t;s++)for(let o=0;o<t;o++){const a=n.ground[s*t+o],c=Math.hypot(o-r,s-r)/r;if(c<.03)continue;const l=gi(o,s,e+999);let f=null;switch(a){case 2:l<.02?f="tree":l<.04?f="twig_bush":l<.05?f="berry_bush":l<.06?f="stones":l<.11?f="grass":l<.14&&(f="flowers");break;case 3:l<.16?f="tree":l<.26?f="pine":l<.3?f="twig_bush":l<.32?f="berry_bush":l<.36&&(f="grass");break;case 4:l<.008?f="crag":l<.07?f="boulder":l<.1?f="stones":l<.125&&(f=rM(c));break;case 1:l<.05?f="reeds":l<.07&&(f="stones");break}if(!f)continue;const u=ff[f].spacing??0;u>0&&n.crowded(o+.5,s+.5,u)||n.place(f,o,s,i)}return sM(n),n}function rM(t){return t<.4?"vein_copper":t<.6?"vein_iron":t<.75?"vein_gold":"vein_crystal"}function sM(t,e){const n=t.size/2;let i=null,r=1/0;for(let s=2;s<t.size-2;s++)for(let o=2;o<t.size-2;o++){let a;if(t.groundAt(o,s)!==4||(a=Math.hypot(o-n,s-n),a<18)||a>=r)continue;let c=!0;for(let l=-2;l<=3&&c;l++)for(let f=-2;f<=2;f++){const u=t.objectAt(o+f,s+l);(!t.walkable(o+f,s+l)||u&&(u.def.drop||u.def.station||u.def.chest||u.def.burns||u.kit||u.contents))&&(c=!1)}c&&([i,r]=[[o,s],a])}return i?oM(t,"mine_entrance",i[0],i[1]):null}function oM(t,e,n,i){for(let r=-2;r<=3;r++)for(let s=-2;s<=2;s++)t.inBounds(n+s,i+r)&&(t.objects[(i+r)*t.size+n+s]=null);return t.place(e,n,i,()=>.5)}const Cn=128;function uf(t,e,n=Cn){const i=n/Cn;if(t.save(),t.scale(i,i),t.beginPath(),t.rect(0,0,Cn,Cn),t.clip(),e===Mn.Wood){const r=["#a4784a","#9a6f43","#ab7f50"];for(let s=0;s<3;s++){const o=s*43;t.fillStyle=r[s],t.fillRect(0,o,Cn,43),t.fillStyle="rgba(255,230,180,0.12)",t.fillRect(0,o+3,Cn,6),t.strokeStyle="rgba(70,45,25,0.35)",t.lineWidth=1.5;for(const c of[14,26,34])t.beginPath(),t.moveTo(0,o+c),t.bezierCurveTo(40,o+c-3,80,o+c+3,Cn,o+c),t.stroke();t.fillStyle="#4a3220",t.fillRect(0,o,Cn,3);const a=[40,96,12][s];t.fillRect(a,o,3,43),t.fillStyle="#3a281a";for(const c of[a-7,a+9])t.beginPath(),t.arc(c,o+12,2.2,0,Math.PI*2),t.arc(c,o+32,2.2,0,Math.PI*2),t.fill()}}else{t.fillStyle="#6b6459",t.fillRect(0,0,Cn,Cn);const r=[[20,18,22,16,"#9a9385"],[62,16,20,15,"#a39c8e"],[104,20,22,17,"#938c7f"],[0,54,18,16,"#9d9688"],[41,52,21,16,"#958e81"],[84,56,20,15,"#a19a8c"],[128,54,18,16,"#9d9688"],[22,92,21,17,"#a09a8c"],[64,94,20,16,"#968f82"],[106,90,21,17,"#9c9587"],[20,128,22,16,"#9a9385"],[62,128,20,15,"#a39c8e"],[104,128,22,17,"#938c7f"],[20,0,22,16,"#9a9385"],[62,0,20,15,"#a39c8e"],[104,0,22,17,"#938c7f"]];for(const[s,o,a,c,l]of r)t.fillStyle="#4f4941",t.beginPath(),t.ellipse(s,o+2,a,c,0,0,Math.PI*2),t.fill(),t.fillStyle=l,t.beginPath(),t.ellipse(s,o,a-2,c-2,0,0,Math.PI*2),t.fill(),t.fillStyle="rgba(255,250,235,0.18)",t.beginPath(),t.ellipse(s-a*.25,o-c*.3,a*.45,c*.35,0,0,Math.PI*2),t.fill();t.fillStyle="rgba(28, 24, 20, 0.16)",t.fillRect(0,0,Cn,Cn)}t.restore()}const Zr="#2b2118",ya=5,Ks={axe:"#c4473a",pickaxe:"#3f7fc4"};function ve(t,e,n,i,r,s){t.fillStyle=s,t.beginPath(),t.ellipse(e,n,i,r,0,0,Math.PI*2),t.fill()}function fe(t,e,n){t.fillStyle=n,t.beginPath(),t.moveTo(e[0],e[1]);for(let i=2;i<e.length;i+=2)t.lineTo(e[i],e[i+1]);t.closePath(),t.fill()}function le(t,e,n,i){t.strokeStyle=n,t.lineWidth=i,t.lineCap="round",t.lineJoin="round",t.beginPath(),t.moveTo(e[0],e[1]);for(let r=2;r<e.length;r+=2)t.lineTo(e[r],e[r+1]);t.stroke()}function dt(t,e,n,i,r,s,o,a){const c=e-i/2,l=e+i/2,f=n-r;fe(t,[c,n,c+i*.06,n-r*.55,c+i*.3,f,l-i*.25,f+r*.05,l,n-r*.45,l-i*.04,n],s),fe(t,[c+i*.3,f,l-i*.25,f+r*.05,e+i*.05,n-r*.5,c+i*.18,n-r*.55],o),fe(t,[l-i*.25,f+r*.05,l,n-r*.45,l-i*.04,n,e+i*.1,n,e+i*.05,n-r*.5],a)}function io(t,e,n,i){for(const[r,s]of e)fe(t,[r,s-9,r+7,s,r,s+8,r-7,s],n),fe(t,[r,s-9,r+7,s,r,s-1],i)}const zs={peak:[92,52],foot:[112,228]};function fh(t,e,n,i){const r=e/2,s=n-2,o=[r-80,s,r-70,s-50,r-52,s-92,r-40,s-120,r-22,s-158,r-8,s-172,r+12,s-170,r+26,s-148,r+40,s-118,r+56,s-84,r+70,s-44,r+82,s];fe(t,o,"#7d766b"),fe(t,[r-80,s,r-70,s-50,r-52,s-92,r-40,s-120,r-22,s-158,r-8,s-172,r-2,s-120,r-18,s-70,r-30,s],"#9b9488"),fe(t,[r+12,s-170,r+26,s-148,r+40,s-118,r+56,s-84,r+70,s-44,r+82,s,r+30,s,r+22,s-60,r+10,s-120],"#5f594f"),le(t,[r-30,s-100,r-18,s-86,r-22,s-64],"#5b554d",3),le(t,[r+18,s-140,r+30,s-112],"#4b463f",3),le(t,[r-50,s-40,r-36,s-30],"#5b554d",3);for(const a of[-72,-58,64,76])fe(t,[r+a-5,s,r+a,s-14,r+a+5,s],"#7d8f3e");if(dt(t,zs.peak[0],zs.peak[1],54,36,"#9a9386","#b8b1a4","#787166"),i){const[a,c]=zs.foot,l=68,f=46;t.save(),t.translate(a,c),t.scale(1.1,1.12),t.translate(-a,-c),dt(t,a,c,l,f,"#2a2420","#2a2420","#2a2420"),t.restore(),dt(t,a,c,l,f,"#9a9386","#b8b1a4","#787166")}else dt(t,zs.foot[0]-14,s,14,9,"#857e72","#a19a8d","#68625a"),dt(t,zs.foot[0]+12,s,10,7,"#857e72","#a19a8d","#68625a")}function uh(t,e){t.save(),t.filter="sepia(1) saturate(1.6) hue-rotate(-12deg) brightness(0.72)",e(),t.restore()}function Hs(t,e,n,i,r){const s=(o,a)=>{t.fillStyle=a,t.beginPath(),t.moveTo(e-i*o,n),t.bezierCurveTo(e-i*o*1.1,n-r*o*.5,e-i*o*.2,n-r*o*.6,e,n-r*o),t.bezierCurveTo(e+i*o*.3,n-r*o*.55,e+i*o*1.1,n-r*o*.45,e+i*o,n),t.quadraticCurveTo(e,n+r*.12*o,e-i*o,n),t.fill()};s(1,"#e8662a"),s(.68,"#f6b73c"),s(.36,"#fff1b8")}function tl(t,e,n,i){const r=e/2,s=n-18;ve(t,r,s,52,16,i?"#4a3a30":"#6b6560");for(const[l,f]of[[-40,-6],[-20,-13],[4,-15],[28,-12],[46,-4]])dt(t,r+l,s+f,24,16,"#8d867a","#aea79a","#6e685f");const o=i?"#7f5a38":"#3b302a",a=i?"#c79a62":"#5a4a40";le(t,[r-34,s+2,r+22,s-18],o,12),le(t,[r+34,s+2,r-22,s-18],o,12),ve(t,r-34,s+2,6,6,a),ve(t,r+34,s+2,6,6,a);const c=i?"#f08a2e":"#d9772f";for(const[l,f]of[[-10,-4],[6,-8],[14,0],[-2,2]])ve(t,r+l,s+f,i?5:3.5,i?3.5:2.5,c);if(i)for(const[l,f]of[[-6,-2],[8,-4]])ve(t,r+l,s+f,2.5,1.5,"#ffe08a");for(const[l,f]of[[-50,6],[-26,12],[0,14],[26,12],[50,6]])dt(t,r+l,s+f,26,17,"#8d867a","#aea79a","#6e685f")}function aM(t,e,n){const i=e/2,r=n-2;fe(t,[i-125,r,i-116,r-50,i-96,r-104,i-70,r-150,i-44,r-172,i-18,r-160,i+4,r-182,i+30,r-206,i+58,r-196,i+84,r-150,i+104,r-100,i+120,r-46,i+128,r],"#7a7368"),fe(t,[i-125,r,i-116,r-50,i-96,r-104,i-70,r-150,i-44,r-172,i-40,r-120,i-62,r-60,i-74,r],"#9b9488"),fe(t,[i+4,r-182,i+30,r-206,i+22,r-150,i+4,r-120],"#948d81"),fe(t,[i+58,r-196,i+84,r-150,i+104,r-100,i+120,r-46,i+128,r,i+70,r,i+64,r-80,i+50,r-150],"#5c564c"),le(t,[i-84,r-120,i-66,r-96,i-72,r-70],"#5b554d",3),le(t,[i+70,r-160,i+84,r-126],"#4b463f",3),le(t,[i+12,r-160,i+26,r-140],"#5b554d",3),t.fillStyle="#16110e",t.beginPath(),t.moveTo(i-46,r),t.lineTo(i-46,r-58),t.quadraticCurveTo(i-44,r-104,i,r-106),t.quadraticCurveTo(i+44,r-104,i+46,r-58),t.lineTo(i+46,r),t.closePath(),t.fill(),ve(t,i,r-4,34,8,"#2a211b");const s="#8a6440",o="#b48756";fe(t,[i-50,r,i-50,r-80,i-40,r-82,i-40,r],s),fe(t,[i+40,r,i+40,r-82,i+50,r-80,i+50,r],s),le(t,[i-47,r-4,i-47,r-76],o,2),le(t,[i+43,r-4,i+43,r-76],o,2),fe(t,[i-58,r-78,i+58,r-82,i+58,r-92,i-58,r-88],s),le(t,[i-54,r-86,i+54,r-89],o,2),dt(t,i-70,r,30,18,"#8d867a","#a8a194","#6e685f"),dt(t,i+72,r,24,15,"#857e72","#a19a8d","#68625a");for(const a of[-112,-96,96,114])fe(t,[i+a-5,r,i+a,r-14,i+a+5,r],"#7d8f3e")}function Am(t,e,n){const i=n-2;fe(t,[4,i,8,i-n*.5,22,i-n*.82,46,n*.04,78,2,100,n*.14,114,i-n*.55,e-2,i],"#4b453e"),fe(t,[8,i-n*.5,22,i-n*.82,46,n*.04,54,i-n*.45,40,i-20,14,i-10],"#625b52"),fe(t,[78,2,100,n*.14,114,i-n*.55,e-2,i,86,i,80,i-n*.5],"#383430"),le(t,[44,n*.3,54,n*.46,48,n*.6],"#3a352f",3),le(t,[88,n*.22,96,n*.4],"#2e2a26",3),dt(t,e*.26,i,e*.44,n*.3,"#5a534a","#726a5f","#423d36"),dt(t,e*.74,i,e*.42,n*.26,"#544d45","#6c645a","#3e3933")}function nl(t,e){return(n,i,r)=>{Am(n,i,r),io(n,[[i*.36,r*.36],[i*.58,r*.22],[i*.64,r*.5],[i*.3,r*.6],[i*.5,r*.72]],t,e)}}const ji="#9a6f43",fs="#c49562",Xi="#6e4b2c";function dh(t,e,n){const i=n-4;for(const r of[i-46,i-22])fe(t,[4,r,e-4,r-2,e-4,r+9,4,r+11],ji),le(t,[8,r+3,e-8,r+1],fs,2);for(const r of[14,e-14])fe(t,[r-7,i,r-7,18,r,8,r+7,18,r+7,i],Xi),le(t,[r-3,i-2,r-3,18],ji,3)}function hh(t,e,n,i){const r=n-4;for(const s of[8,e-8])fe(t,[s-7,r,s-7,10,s,2,s+7,10,s+7,r],Xi),le(t,[s-3,r-2,s-3,12],ji,3);if(i)fe(t,[16,r-6,30,r-2,30,24,16,20],ji),le(t,[20,r-8,20,24],fs,2);else{fe(t,[16,r-6,e-16,r-6,e-16,22,16,22],ji);for(let s=30;s<e-18;s+=16)le(t,[s,r-8,s,24],Xi,2);le(t,[18,26,e-18,r-10],Xi,5),le(t,[18,30,e-18,30],fs,2),ve(t,e-24,n*.55,3,3,"#3a2a1c")}}function cM(t,e,n){const i=n-2,r=[[i,[0,34,70,104]],[i-26,[-14,20,54,90]],[i-52,[0,34,70,104]]];for(const[s,o]of r)for(const a of o){const c=Math.max(2,a+2),l=Math.min(e-2,a+34);l-c<8||dt(t,(c+l)/2,s,l-c,28,"#8d867a","#a8a194","#6e685f")}fe(t,[0,i-78,e,i-80,e-2,i-68,2,i-66],"#9c9588"),le(t,[4,i-76,e-4,i-78],"#bdb6a8",3)}function Ue(t,e){Ms[t]||(Ms[t]=e)}const Ms={tree:{w:160,h:220,draw(t,e,n){fe(t,[e/2-14,n,e/2-9,n-90,e/2+9,n-90,e/2+15,n],"#6b4a2e"),le(t,[e/2+3,n-8,e/2+4,n-80],"#7f5a38",4),ve(t,e/2,n-125,62,52,"#3f6b2f"),ve(t,e/2-34,n-105,38,32,"#3a632b"),ve(t,e/2+36,n-108,38,32,"#365c28"),ve(t,e/2-8,n-158,44,38,"#4d7d36"),ve(t,e/2-22,n-150,20,14,"#6a9a47"),ve(t,e/2+18,n-128,14,10,"#5f8f40")}},pine:{w:130,h:230,draw(t,e,n){fe(t,[e/2-10,n,e/2-7,n-50,e/2+7,n-50,e/2+10,n],"#5e3f26");const i=[[n-40,58,60,"#2c5232"],[n-85,48,55,"#33603a"],[n-125,38,50,"#3a6c41"],[n-160,26,45,"#447a4a"]];for(const[r,s,o,a]of i)fe(t,[e/2-s,r,e/2,r-o,e/2+s,r],a)}},boulder:{w:150,h:110,draw(t,e,n){dt(t,e/2,n-2,e-14,n-14,"#8a8378","#a49d91","#6c665d"),le(t,[e*.45,n*.35,e*.52,n*.55,e*.48,n*.7],"#5b554d",3)}},crag:{w:170,h:230,draw:(t,e,n)=>fh(t,e,n,!0)},crag_empty:{w:170,h:230,draw:(t,e,n)=>fh(t,e,n,!1)},crag_stone:{w:60,h:42,draw(t,e,n){dt(t,e/2,n-2,e-6,n-6,"#9a9386","#b8b1a4","#787166")}},stones:{w:80,h:44,draw(t,e,n){dt(t,e*.32,n-2,34,22,"#8d867a","#a8a194","#6e685f"),dt(t,e*.68,n-2,28,17,"#857e72","#a19a8d","#68625a"),dt(t,e*.52,n-10,18,12,"#958e82","#aea79a","#746e64")}},twig_bush:{w:160,h:125,draw:sh},twig_bush_empty:{w:160,h:125,draw:(t,e,n)=>sh(t,e,n,!0)},berry_bush:{w:150,h:140,draw:oh},berry_bush_empty:{w:150,h:140,draw:(t,e,n)=>oh(t,e,n,!0)},stones_bare:{w:60,h:24,draw(t,e,n){dt(t,e*.35,n-2,14,9,"#8d867a","#a8a194","#6e685f"),dt(t,e*.66,n-2,10,7,"#857e72","#a19a8d","#68625a")}},grass_cut:{w:90,h:70,draw(t,e,n){for(const[i,r]of[[-16,"#7f8f3c"],[-7,"#8c9c45"],[1,"#97a64c"],[9,"#8a9a43"],[16,"#7c8c3a"]])fe(t,[e/2+i-4,n-2,e/2+i*1.2,n-16,e/2+i+4,n-2],r)}},reeds_cut:{w:90,h:100,draw(t,e,n){for(const i of[-12,-4,4,12])le(t,[e/2+i,n-2,e/2+i*1.15,n-20],"#8a8a4a",4)}},sapling_planted:{w:70,h:70,draw(t,e,n){ve(t,e/2,n-4,16,5,"#6b4a2e"),le(t,[e/2,n-4,e/2+2,n-44],"#7f5a38",4),ve(t,e/2-12,n-34,11,7,"#4d7d36"),ve(t,e/2+13,n-42,11,7,"#3f6b2f"),ve(t,e/2+2,n-52,10,9,"#5f8f40")}},pinecone_planted:{w:60,h:60,draw(t,e,n){ve(t,e/2,n-4,14,5,"#6b4a2e"),le(t,[e/2,n-4,e/2,n-20],"#5e3f26",3),fe(t,[e/2-14,n-14,e/2,n-40,e/2+14,n-14],"#33603a"),fe(t,[e/2-10,n-26,e/2,n-50,e/2+10,n-26],"#447a4a")}},log_fallen:{w:220,h:80,draw(t,e,n){ve(t,e-50,n-30,42,26,"#3a632b"),ve(t,e-30,n-40,26,20,"#4d7d36"),ve(t,e-64,n-44,22,16,"#365c28"),fe(t,[22,n-34,e-70,n-40,e-70,n-12,22,n-8],"#6b4a2e"),le(t,[30,n-26,e-80,n-30],"#7f5a38",4),le(t,[40,n-16,e-90,n-20],"#5a3d25",3),ve(t,22,n-21,10,14,"#c9a26a"),ve(t,22,n-21,5,7,"#a07a48")}},stump:{w:90,h:64,draw(t,e,n){fe(t,[e/2-28,n-2,e/2-22,n-38,e/2+22,n-38,e/2+28,n-2],"#6b4a2e"),le(t,[e/2-34,n-2,e/2-24,n-10],"#5e3f26",6),le(t,[e/2+34,n-2,e/2+24,n-10],"#5e3f26",6),ve(t,e/2,n-38,22,8,"#c9a26a"),t.strokeStyle="#a07a48",t.lineWidth=2,t.beginPath(),t.ellipse(e/2,n-38,12,4,0,0,Math.PI*2),t.stroke()}},workbench:{w:170,h:120,draw(t,e,n){for(const i of[22,e-34])fe(t,[i,n-2,i+4,n-62,i+16,n-62,i+12,n-2],"#5e3f26");le(t,[30,n-26,e-26,n-26],"#6b4a2e",6),fe(t,[8,n-60,e-8,n-60,e-12,n-78,12,n-78],"#8a6340"),fe(t,[8,n-60,e-8,n-60,e-8,n-52,8,n-52],"#6b4a2e"),le(t,[20,n-70,e-60,n-70],"#a07a50",3),dt(t,e-46,n-78,40,26,"#8d867a","#a8a194","#6e685f"),le(t,[36,n-82,70,n-96],"#6b4a2e",5),fe(t,[64,n-104,82,n-96,76,n-86,58,n-94],"#7f5a38"),fe(t,[88,n-80,122,n-84,120,n-90,92,n-88],"#b7b2a8"),le(t,[92,n-80,120,n-83],"#7a756c",2)}},workbench_2:{w:190,h:140,draw(t,e,n){for(const i of[20,e-36])fe(t,[i,n-2,i+4,n-70,i+18,n-70,i+14,n-2],"#6b4a2e"),le(t,[i+1,n-40,i+17,n-46],"#c9a865",4),le(t,[i+1,n-34,i+17,n-40],"#c9a865",4);fe(t,[24,n-18,e-24,n-18,e-24,n-12,24,n-12],"#7f5a38"),fe(t,[6,n-68,e-6,n-68,e-10,n-88,10,n-88],"#b08455"),fe(t,[6,n-68,e-6,n-68,e-6,n-58,6,n-58],"#7f5a38");for(const i of[e/3,2*e/3])le(t,[i,n-88,i-2,n-68],"#7f5a38",2);fe(t,[30,n-88,36,n-132,44,n-132,40,n-88],"#6b4a2e"),fe(t,[e-40,n-88,e-44,n-132,e-36,n-132,e-30,n-88],"#6b4a2e"),le(t,[34,n-124,e-38,n-124],"#6b4a2e",6),le(t,[70,n-124,66,n-98],"#8a6238",4),fe(t,[56,n-104,76,n-102,72,n-94,58,n-96],"#8d867a"),le(t,[110,n-124,112,n-100],"#8a6238",4),fe(t,[100,n-100,112,n-108,124,n-100,112,n-104],"#8d867a"),dt(t,52,n-88,34,22,"#8d867a","#a8a194","#6e685f"),t.strokeStyle="#a9874c",t.lineWidth=6,t.beginPath(),t.ellipse(e-64,n-94,16,8,0,0,Math.PI*2),t.stroke()}},tool_maker:{w:180,h:140,draw(t,e,n){fe(t,[24,n-4,30,n-48,82,n-48,88,n-4],"#6b4a2e"),ve(t,56,n-48,28,8,"#c9a26a"),fe(t,[28,n-54,86,n-54,92,n-72,74,n-80,34,n-78,22,n-68],"#8d867a"),fe(t,[74,n-80,92,n-72,86,n-66],"#aea79a"),fe(t,[40,n-82,52,n-92,66,n-92,74,n-86,60,n-88,48,n-86],"#6e685f"),fe(t,[112,n-4,118,n-60,124,n-60,120,n-4],"#6b4a2e"),fe(t,[e-18,n-4,e-24,n-60,e-30,n-60,e-26,n-4],"#6b4a2e"),ve(t,(e+94)/2+2,n-70,26,26,"#a8a194"),ve(t,(e+94)/2+2,n-70,9,9,"#6e685f"),le(t,[(e+94)/2+2,n-70,(e+94)/2+30,n-92],"#6b4a2e",4),fe(t,[86,n-4,90,n-30,112,n-30,108,n-4],"#7f5a38"),ve(t,101,n-30,11,4,"#5f9ad0")}},ui_science:{w:64,h:64,draw(t){t.fillStyle="#8a6340",t.beginPath();for(let e=0;e<16;e++){const n=e/16*Math.PI*2,i=e%2?15:20;t.lineTo(44+Math.cos(n)*i,22+Math.sin(n)*i)}t.closePath(),t.fill(),ve(t,44,22,6,6,"#5e3f26"),fe(t,[22,8,32,8,32,26,46,54,8,54,22,26],"#d9e8ef"),fe(t,[16,40,38,40,46,54,8,54],"#5ec27a"),ve(t,22,46,3,3,"#9be3ae"),ve(t,30,34,2.5,2.5,"#9be3ae"),le(t,[20,8,34,8],"#6b4a2e",4)}},item_sharp_stone:{w:64,h:64,draw(t){fe(t,[10,50,28,10,54,40,40,56],"#8d867a"),fe(t,[28,10,54,40,34,36],"#aea79a"),fe(t,[10,50,28,10,34,36,40,56],"#7a7368"),le(t,[28,12,52,40],"#d8d2c4",2)}},item_stone_pickaxe:{w:64,h:64,draw(t){le(t,[18,60,40,14],"#6b4a2e",7),le(t,[20,56,38,18],"#8a6238",3),fe(t,[8,22,22,10,40,6,58,12,60,18,42,14,26,18,12,28],"#8d867a"),fe(t,[40,6,58,12,60,18,46,12],"#aea79a"),le(t,[32,16,42,20],Ks.pickaxe,5),le(t,[30,22,40,26],Ks.pickaxe,4)}},item_rope:{w:64,h:64,draw(t){for(const[e,n,i]of[[22,17,"#8a6a3a"],[15,11,"#a9874c"],[8,6,"#8a6a3a"]])t.strokeStyle=i,t.lineWidth=7,t.beginPath(),t.ellipse(32,34,e,n,0,0,Math.PI*2),t.stroke();for(let e=0;e<10;e++){const n=e/10*Math.PI*2;le(t,[32+Math.cos(n)*19,34+Math.sin(n)*14,32+Math.cos(n+.25)*25,34+Math.sin(n+.25)*19],"#c9a865",2)}le(t,[50,44,60,58],"#8a6a3a",6)}},item_plank:{w:64,h:64,draw(t){fe(t,[6,40,46,16,58,24,18,48],"#b08455"),fe(t,[6,40,18,48,18,54,6,46],"#7f5a38"),fe(t,[18,48,58,24,58,30,18,54],"#8f6740"),le(t,[14,40,46,21],"#c99b66",2),le(t,[20,42,50,25],"#9a7047",2)}},item_sturdy_axe:{w:64,h:64,draw:t=>Pn(t,"axe",!1)},item_sturdy_axe_m:{w:64,h:64,draw:t=>Pn(t,"axe",!0)},item_sturdy_pickaxe:{w:64,h:64,draw:t=>Pn(t,"pickaxe",!1)},item_sturdy_pickaxe_m:{w:64,h:64,draw:t=>Pn(t,"pickaxe",!0)},item_torch:{w:64,h:64,draw(t){le(t,[18,60,38,22],"#6b4a2e",7),le(t,[20,56,36,25],"#8a6238",3),fe(t,[32,30,44,22,42,14,30,20],"#b8a05a"),Hs(t,40,18,13,22)}},fire_flame:{w:120,h:78,draw(t,e,n){const i=n-6;Hs(t,e/2-28,i,18,36),Hs(t,e/2+28,i,18,40),Hs(t,e/2-10,i,22,52),Hs(t,e/2+12,i,22,60)}},ember:{w:14,h:14,draw(t,e,n){ve(t,e/2,n/2,5,5,"#ffb347"),ve(t,e/2,n/2,2.5,2.5,"#fff1b8")}},campfire:{w:150,h:80,draw:(t,e,n)=>tl(t,e,n,1)},campfire_low:{w:150,h:80,draw:(t,e,n)=>tl(t,e,n,.5)},campfire_out:{w:150,h:80,draw:(t,e,n)=>tl(t,e,n,0)},item_hammer:{w:64,h:64,draw(t){le(t,[14,58,40,20],"#6b4a2e",7),le(t,[16,54,38,22],"#8a6238",3),fe(t,[24,14,46,2,60,22,38,36],"#8d867a"),fe(t,[46,2,60,22,54,24,42,8],"#6e685f"),fe(t,[24,14,46,2,42,8,28,18],"#aea79a"),le(t,[34,18,46,28],"#b48a58",5),le(t,[30,24,42,33],"#b48a58",4)}},item_shovel:{w:64,h:64,draw(t){le(t,[44,8,26,40],"#6b4a2e",7),le(t,[42,11,28,36],"#8a6238",3),le(t,[37,4,52,12],"#6b4a2e",6),fe(t,[20,34,34,42,26,60,8,54],"#8d867a"),fe(t,[20,34,34,42,30,46,18,39],"#aea79a"),le(t,[22,36,32,42],"#b48a58",5)}},item_grass_tuft:{w:64,h:64,draw(t){le(t,[24,52,20,60],"#8a6238",2),le(t,[34,54,36,62],"#8a6238",2),le(t,[42,52,48,59],"#8a6238",2),ve(t,32,48,20,9,"#6b4a2e"),ve(t,30,46,14,5,"#7f5a38");for(const[e,n,i,r]of[[-10,-20,12,"#7f8f3c"],[-4,-8,4,"#8c9c45"],[1,3,2,"#97a64c"],[5,13,8,"#8a9a43"],[10,22,16,"#7c8c3a"]])fe(t,[32+e-4,46,32+n,i,32+e+4,46],r)}},item_flower_tuft:{w:64,h:64,draw(t){le(t,[24,52,20,60],"#8a6238",2),le(t,[40,53,44,61],"#8a6238",2),ve(t,32,48,20,9,"#6b4a2e"),ve(t,30,46,14,5,"#7f5a38");for(const[e,n,i]of[[-12,22,"#e9d36b"],[2,12,"#d9735c"],[14,24,"#e8e3d6"]])le(t,[32+e,46,32+e,n],"#5b7a33",3),ve(t,32+e,n,7,7,i),ve(t,32+e,n,2.5,2.5,"#6b4a2e")}},item_stone_axe:{w:64,h:64,draw(t){le(t,[16,58,42,12],"#6b4a2e",7),le(t,[18,54,40,16],"#8a6238",3),fe(t,[30,8,52,4,58,26,40,30],"#8d867a"),fe(t,[52,4,58,26,50,22],"#aea79a"),le(t,[34,22,46,16],Ks.axe,5),le(t,[36,28,48,22],Ks.axe,4)}},item_log:{w:64,h:64,draw(t){fe(t,[8,26,46,14,54,40,16,52],"#6b4a2e"),le(t,[14,34,48,24],"#7f5a38",3),ve(t,50,27,9,13,"#c9a26a"),ve(t,50,27,4,6,"#a07a48")}},item_sapling:{w:64,h:64,draw(t){le(t,[32,60,32,24],"#7f5a38",4),le(t,[32,60,24,56],"#6b4a2e",3),le(t,[32,60,40,57],"#6b4a2e",3),ve(t,21,28,11,7,"#4d7d36"),ve(t,43,22,11,7,"#3f6b2f"),ve(t,32,13,10,9,"#5f8f40")}},item_twine:{w:64,h:64,draw(t){t.strokeStyle="#a99a4e",t.lineWidth=6,t.beginPath(),t.ellipse(32,34,20,16,0,0,Math.PI*2),t.stroke(),t.strokeStyle="#c4b366",t.lineWidth=3,t.beginPath(),t.ellipse(32,34,13,10,0,0,Math.PI*2),t.stroke(),le(t,[44,46,56,58],"#a99a4e",5)}},item_leather_bag:{w:64,h:64,draw:(t,e,n)=>uh(t,()=>Ms.item_fiber_bag.draw(t,e,n))},item_leather_bag_full:{w:64,h:64,draw:(t,e,n)=>uh(t,()=>Ms.item_fiber_bag_full.draw(t,e,n))},chest:{w:130,h:110,draw(t,e,n){const r=e-10,s=n-4,o=44;fe(t,[10,o,r,o,r-2,s,12,s],"#9b6b3f");for(const a of[o+18,o+38])le(t,[12,a,r-2,a],"#7f5532",3);t.fillStyle="#b07a48",t.beginPath(),t.moveTo(8,o+4),t.bezierCurveTo(10,6,r,6,r+2,o+4),t.closePath(),t.fill(),le(t,[14,o-10,r-4,o-10],"#c9935e",3),fe(t,[8,o,r+2,o,r+2,o+7,8,o+7],"#7f5532");for(const a of[28,r-24])fe(t,[a,o-26,a+7,o-27,a+7,s,a,s],"#5d6878"),ve(t,a+3.5,o+20,2,2,"#a9b6c6"),ve(t,a+3.5,o+44,2,2,"#a9b6c6");fe(t,[e/2-9,o-4,e/2+9,o-4,e/2+9,o+16,e/2-9,o+16],"#d8b237"),ve(t,e/2,o+6,3,3.5,"#3b302a")}},item_fiber_bag:{w:64,h:64,draw(t){t.strokeStyle="#7d7034",t.lineWidth=5,t.beginPath(),t.moveTo(14,40),t.bezierCurveTo(10,22,30,18,34,34),t.stroke(),fe(t,[8,40,56,38,58,54,50,58,14,58,6,52],"#a99a4e");for(let e=44;e<57;e+=6)le(t,[10,e,54,e-1],"#8a7d3c",2);for(let e=16;e<52;e+=9)le(t,[e,40,e-1,57],"#c4b366",2);fe(t,[8,40,56,38,50,46,14,47],"#8a7d3c")}},item_fiber_bag_full:{w:64,h:64,draw(t){t.strokeStyle="#7d7034",t.lineWidth=5,t.beginPath(),t.arc(32,22,15,Math.PI,Math.PI*2),t.stroke(),le(t,[24,26,18,8],"#6b4a2e",5),ve(t,40,20,7,7,"#c23552"),ve(t,31,19,6,5,"#8a8f96"),ve(t,32,44,25,18,"#a99a4e");for(const e of[38,45,52])le(t,[10,e,54,e],"#8a7d3c",2);for(let e=16;e<50;e+=8)le(t,[e,28,e+(e-32)*.15,60],"#c4b366",2);fe(t,[12,24,52,24,48,32,16,32],"#8a7d3c")}},item_pinecone:{w:64,h:64,draw(t){ve(t,32,36,16,22,"#6b4a2e");for(const[e,n]of[[22,10],[30,14],[38,15],[46,12]])for(let i=-n;i<=n;i+=8)ve(t,32+i,e,4.5,3.5,"#8a6238");le(t,[32,14,32,6],"#5e3f26",3)}},item_twig:{w:64,h:64,draw(t){le(t,[10,54,34,30,54,10],"#6b4a2e",7),le(t,[30,34,22,14],"#6b4a2e",5),le(t,[44,20,54,10],"#b48a58",5),le(t,[12,52,32,32],"#8a6238",3)}},item_berries:{w:64,h:64,draw(t){le(t,[32,8,30,20],"#5b7a33",3);for(const[e,n]of[[22,34],[40,32],[30,48],[44,48],[18,50]])ve(t,e,n,10,10,"#8e1f35"),ve(t,e-1.5,n-1.5,7.5,7.5,"#c23552"),ve(t,e-4,n-4,2.6,2.2,"#f3a0ae")}},item_stone:{w:64,h:64,draw(t){dt(t,32,54,50,36,"#8d867a","#a8a194","#6e685f")}},item_cut_grass:{w:64,h:64,draw(t){for(const[e,n,i]of[[26,12,"#7f8f3c"],[30,26,"#97a64c"],[34,40,"#8c9c45"],[38,54,"#7c8c3a"]])fe(t,[e-4,58,n,6,e+4,58],i);le(t,[22,40,42,40],"#b48a58",5)}},item_reed:{w:64,h:64,draw(t){for(const[e,n]of[[26,16],[32,32],[38,48]])le(t,[e,60,n,14],"#8a8a4a",5),ve(t,n,14,5,11,"#6b4a2e");le(t,[22,44,42,44],"#b48a58",5)}},grass:{w:90,h:70,draw(t,e,n){for(const[i,r,s,o]of[[-14,-30,10,"#7f8f3c"],[-6,-12,2,"#8c9c45"],[0,4,0,"#97a64c"],[6,20,8,"#8a9a43"],[12,34,18,"#7c8c3a"]])fe(t,[e/2+i-5,n-2,e/2+r,s+6,e/2+i+5,n-2],o)}},flowers:{w:70,h:50,draw(t,e,n){for(const[i,r,s]of[[-18,26,"#e9d36b"],[2,16,"#d9735c"],[20,28,"#e8e3d6"]])le(t,[e/2+i,n-2,e/2+i,r],"#5b7a33",3),ve(t,e/2+i,r,7,7,s),ve(t,e/2+i,r,2.5,2.5,"#6b4a2e")}},reeds:{w:90,h:100,draw(t,e,n){for(const[i,r,s]of[[-12,-22,14],[-4,-6,4],[4,10,10],[12,26,22]])le(t,[e/2+i,n-2,e/2+r,s+10],"#8a8a4a",4),ve(t,e/2+r,s+18,4,10,"#6b4a2e")}},vein_copper_mined:{w:150,h:110,draw:$r("#6e685f","#8d867a")},vein_iron_mined:{w:160,h:115,draw:$r("#6e685f","#8d867a")},item_copper_ore:{w:64,h:64,draw(t){dt(t,32,54,46,34,"#7d776d","#968f84","#615c54"),io(t,[[24,36],[38,30],[40,44]],"#c47a3f","#e7a066")}},item_iron_ore:{w:64,h:64,draw(t){dt(t,32,54,46,34,"#7d776d","#968f84","#615c54"),io(t,[[24,36],[38,30],[40,44]],"#8f5a4a","#c08a74")}},item_gold_ore:{w:64,h:64,draw(t){dt(t,32,54,46,34,"#7d776d","#968f84","#615c54"),io(t,[[24,36],[38,30],[40,44]],"#d8b237","#fbe27a")}},item_iron_bar:{w:64,h:64,draw(t){fe(t,[10,40,22,26,56,26,54,40],"#c3cad2"),fe(t,[10,40,54,40,52,52,12,52],"#8a929c"),fe(t,[54,40,56,26,58,38,52,52],"#5b626b"),le(t,[24,31,46,31],"#e4e9ee",3)}},item_iron_axe:{w:64,h:64,draw:t=>Pn(t,"axe",!1,"#5d6672","#aab3bd","#d3dae2")},item_iron_axe_m:{w:64,h:64,draw:t=>Pn(t,"axe",!0,"#5d6672","#aab3bd","#d3dae2")},item_iron_pickaxe:{w:64,h:64,draw:t=>Pn(t,"pickaxe",!1,"#5d6672","#aab3bd","#d3dae2")},item_iron_pickaxe_m:{w:64,h:64,draw:t=>Pn(t,"pickaxe",!0,"#5d6672","#aab3bd","#d3dae2")},item_copper_bar:{w:64,h:64,draw(t){fe(t,[10,40,22,26,56,26,54,40],"#e7a066"),fe(t,[10,40,54,40,52,52,12,52],"#c47a3f"),fe(t,[54,40,56,26,58,38,52,52],"#9b5a2c"),le(t,[24,31,46,31],"#f6c896",3)}},item_copper_axe:{w:64,h:64,draw:t=>Pn(t,"axe",!1,"#c47a3f","#f0b47a","#f6c896")},item_copper_axe_m:{w:64,h:64,draw:t=>Pn(t,"axe",!0,"#c47a3f","#f0b47a","#f6c896")},item_copper_pickaxe:{w:64,h:64,draw:t=>Pn(t,"pickaxe",!1,"#c47a3f","#f0b47a","#f6c896")},item_copper_pickaxe_m:{w:64,h:64,draw:t=>Pn(t,"pickaxe",!0,"#c47a3f","#f0b47a","#f6c896")},furnace:{w:150,h:150,draw(t,e,n){const i=e/2,r=n-4;for(const[s,o]of[[-46,0],[-16,2],[16,2],[46,0]])dt(t,i+s,r+o,34,22,"#8d867a","#aea79a","#6e685f");fe(t,[i+14,30,i+34,30,i+36,70,i+12,70],"#9e6a48"),fe(t,[i+10,24,i+38,24,i+38,32,i+10,32],"#7f5236"),t.fillStyle="#b97c55",t.beginPath(),t.moveTo(i-58,r-16),t.bezierCurveTo(i-60,r-90,i+60,r-90,i+58,r-16),t.closePath(),t.fill(),ve(t,i-22,r-64,16,9,"#d39a70"),t.fillStyle="#3b241a",t.beginPath(),t.moveTo(i-22,r-18),t.quadraticCurveTo(i,r-62,i+22,r-18),t.closePath(),t.fill(),t.fillStyle="#f08a2e",t.beginPath(),t.moveTo(i-16,r-18),t.quadraticCurveTo(i,r-48,i+16,r-18),t.closePath(),t.fill(),ve(t,i,r-22,9,5,"#ffe08a")}},mine_entrance:{w:270,h:215,draw:aM},mine_wall:{w:120,h:170,draw:Am},wall_copper:{w:120,h:170,draw:nl("#c47a3f","#e7a066")},wall_iron:{w:120,h:170,draw:nl("#8f5a4a","#c08a74")},wall_gold:{w:120,h:170,draw:nl("#d8b237","#fbe27a")},mine_hole:{w:130,h:70,draw(t,e,n){ve(t,e/2,n-22,58,20,"#5a534a"),ve(t,e/2,n-22,46,14,"#0f0b09");for(const[i,r,s]of[[-52,-14,18],[-30,-2,16],[0,2,18],[32,-2,15],[54,-14,17]])dt(t,e/2+i,n-22+r+10,s*1.3,s*.8,"#6e675d","#8a8378","#514b43");le(t,[e/2-12,n-26,e/2-8,6],"#8a6440",5),le(t,[e/2+12,n-26,e/2+16,6],"#8a6440",5);for(const i of[12,24,36])le(t,[e/2-10,i,e/2+14,i],"#b48756",4)}},mine_up:{w:70,h:170,draw(t,e,n){ve(t,e/2,n-6,30,8,"#3a342e"),le(t,[e/2-16,n-6,e/2-12,4],"#8a6440",6),le(t,[e/2+16,n-6,e/2+20,4],"#8a6440",6);for(let i=n-22;i>10;i-=22)le(t,[e/2-14,i,e/2+18,i],"#b48756",5)}},mine_exit:{w:110,h:180,draw(t,e,n){ve(t,e/2,n-10,50,13,"#d9c98f"),ve(t,e/2,n-10,34,8,"#efe3b0"),le(t,[e/2-16,n-8,e/2-12,4],"#8a6440",6),le(t,[e/2+16,n-8,e/2+20,4],"#8a6440",6);for(let i=n-24;i>10;i-=22)le(t,[e/2-14,i,e/2+18,i],"#b48756",5)}},fence:{w:110,h:84,draw:dh},fence_gate:{w:116,h:96,draw:(t,e,n)=>hh(t,e,n,!1)},fence_gate_open:{w:116,h:96,draw:(t,e,n)=>hh(t,e,n,!0)},stone_wall:{w:120,h:112,draw:cM},lantern:{w:60,h:160,draw(t,e,n){const i=e/2;fe(t,[i-5,n-4,i-5,50,i+5,50,i+5,n-4],Xi),ve(t,i,n-6,14,5,"#6e685f"),le(t,[i,50,i,40],"#3a3530",3),fe(t,[i-16,18,i+16,18,i+14,50,i-14,50],"#3a3530"),fe(t,[i-12,22,i+12,22,i+10,46,i-10,46],"#ffd77a"),ve(t,i,38,5,8,"#fff2c0"),fe(t,[i-20,18,i,4,i+20,18],"#4a443d"),le(t,[i,22,i,46],"#3a3530",2)}},flower_bed:{w:130,h:90,draw(t,e,n){const i=n-4,r=[[22,30,"#e05a6a"],[40,18,"#f2c14b"],[58,28,"#d07ad8"],[76,16,"#e05a6a"],[94,26,"#f2f2f2"],[110,22,"#f2c14b"],[32,40,"#f2f2f2"],[86,38,"#d07ad8"]];for(const[s,o]of r)le(t,[s,i-24,s+2,o+6],"#5d8a3a",3);for(const[s,o]of[[30,44],[66,40],[100,46]])fe(t,[s-10,i-22,s,o,s+10,i-22],"#6f9a44");for(const[s,o,a]of r){for(let c=0;c<5;c++)ve(t,s+Math.cos(c*1.26)*5,o+Math.sin(c*1.26)*5,4,4,a);ve(t,s,o,3,3,"#f7e08a")}fe(t,[4,i-26,e-4,i-26,e-8,i,8,i],ji),fe(t,[4,i-26,e-4,i-26,e-4,i-20,4,i-20],fs),le(t,[10,i-10,e-10,i-10],Xi,2)}},pressure_plate:{w:80,h:40,draw(t,e,n){fe(t,[6,n-4,e-6,n-4,e-14,n-22,14,n-22],"#a39c8f"),fe(t,[6,n-4,e-6,n-4,e-6,n-1,6,n-1],"#6e685f"),le(t,[22,n-13,e-22,n-13],"#8a8378",2)}},flower_bed_flowers:{w:130,h:90,draw(t,e,n){const i=n-4,r=[[22,34,"#e05a6a"],[40,22,"#f2c14b"],[58,32,"#d07ad8"],[76,20,"#e05a6a"],[94,30,"#f2f2f2"],[110,26,"#f2c14b"],[32,46,"#f2f2f2"],[86,44,"#d07ad8"]];for(const[s,o]of r)le(t,[s,i-6,s+2,o+6],"#5d8a3a",3);for(const[s,o]of[[30,50],[66,46],[100,52]])fe(t,[s-10,i-6,s,o,s+10,i-6],"#6f9a44");for(const[s,o,a]of r){for(let c=0;c<5;c++)ve(t,s+Math.cos(c*1.26)*5,o+Math.sin(c*1.26)*5,4,4,a);ve(t,s,o,3,3,"#f7e08a")}}},bench:{w:140,h:80,draw(t,e,n){const i=n-4;for(const r of[22,e-22])fe(t,[r-6,i,r-6,i-34,r+6,i-34,r+6,i],Xi);for(const r of[16,e-16])fe(t,[r-4,i-34,r-4,6,r+4,6,r+4,i-34],Xi);fe(t,[6,10,e-6,10,e-6,26,6,26],ji),le(t,[10,14,e-10,14],fs,2),fe(t,[2,i-40,e-2,i-40,e-6,i-28,6,i-28],ji),le(t,[8,i-37,e-8,i-37],fs,3)}},item_wood_floor:{w:64,h:64,draw:t=>{t.translate(6,6),uf(t,Mn.Wood,52)}},item_cobble_path:{w:64,h:64,draw:t=>{t.translate(6,6),uf(t,Mn.Cobble,52)}},ui_build:{w:64,h:64,draw(t){dh(t,54,44),t.save(),t.translate(18,14),le(t,[10,44,32,10],"#8a6340",6),fe(t,[22,2,42,12,38,20,18,10],"#7d776d"),t.restore()}},vein_copper:{w:150,h:110,draw:$r("#c47a3f","#e7a066")},vein_iron:{w:160,h:115,draw:$r("#8f5a4a","#c08a74")},vein_gold:{w:160,h:115,draw:$r("#d8b237","#fbe27a")},vein_crystal:{w:150,h:120,draw:$r("#4fb8c9","#b6f1f7")},player:{w:120,h:112,draw:(t,e,n)=>Ma(t,e,n,!1)},player_eat:{w:120,h:112,draw:(t,e,n)=>Ma(t,e,n,!0)},player_strain:{w:120,h:112,draw:(t,e,n)=>Ma(t,e,n,!1,!0)}};function Pn(t,e,n,i="#9a948a",r="#b9b3a8",s="#c9c4ba"){fe(t,[14,58,19,61,45,14,40,11],"#c79a62"),le(t,[18,57,42,14],"#e2bb83",2);const o=n?"#e8c44a":r;e==="axe"?(fe(t,[30,10,50,2,60,20,56,32,40,30],i),fe(t,[50,2,60,20,56,32,54,18],o),le(t,[44,8,50,24],s,2)):(fe(t,[6,20,20,9,40,5,60,10,62,17,42,13,24,17,10,27],i),le(t,[42,7,60,11],o,3),le(t,[8,22,20,12],o,3));for(const a of[0,1,2])le(t,[31+a*2,24-a*4,41+a*2,28-a*4],Ks[e],4);if(n){const l=[];for(let f=0;f<10;f++){const u=f%2?4.5:10,m=-Math.PI/2+f*Math.PI/5;l.push(13+Math.cos(m)*u,12+Math.sin(m)*u)}fe(t,l,"#f2cf4a")}}function Ma(t,e,n,i,r=!1){const s=e/2,o=n-6,a=()=>{const l=u=>s+u,f=u=>o-u;t.beginPath(),t.moveTo(l(-34),f(0)),t.bezierCurveTo(l(-58),f(2),l(-60),f(40),l(-46),f(64)),t.bezierCurveTo(l(-34),f(88),l(-16),f(98),l(0),f(98)),t.bezierCurveTo(l(16),f(98),l(34),f(88),l(46),f(64)),t.bezierCurveTo(l(60),f(40),l(58),f(2),l(34),f(0)),t.bezierCurveTo(l(20),f(-6),l(-20),f(-6),l(-34),f(0)),t.closePath()};t.fillStyle="#4b95ec",a(),t.fill(),t.save(),a(),t.clip(),t.fillStyle="#2f6fcc",t.beginPath(),t.rect(0,0,e,n),t.ellipse(s-12,o-58,58,56,0,0,Math.PI*2,!0),t.fill("evenodd"),t.restore(),t.fillStyle="#bfe0ff",t.beginPath(),t.ellipse(s-26,o-72,12,7,-.7,0,Math.PI*2),t.fill(),ve(t,s-10,o-86,4,4,"#bfe0ff");const c=l=>{ve(t,s-33,l,8,4.5,"#f39ab8"),ve(t,s+33,l,8,4.5,"#f39ab8")};if(r){t.strokeStyle=Zr,t.lineWidth=5,t.lineCap="round",t.lineJoin="round";for(const l of[-1,1]){const f=s+l*18;t.beginPath(),t.moveTo(f-l*9,o-56),t.lineTo(f+l*6,o-49),t.lineTo(f-l*9,o-42),t.stroke()}ve(t,s-33,o-33,10,5.5,"#ee7f9f"),ve(t,s+33,o-33,10,5.5,"#ee7f9f"),t.lineWidth=3.5,t.beginPath(),t.moveTo(s-10,o-27);for(let l=1;l<=4;l++)t.lineTo(s-10+l*5,o-27+(l%2?-3:0));t.stroke();return}if(i){t.strokeStyle=Zr,t.lineWidth=5,t.lineCap="round",t.lineJoin="round";for(const l of[-18,18])t.beginPath(),t.moveTo(s+l-9,o-46),t.lineTo(s+l,o-55),t.lineTo(s+l+9,o-46),t.stroke();c(o-36),ve(t,s,o-24,15,13,Zr),ve(t,s,o-17,9,5,"#ef6f8e");return}for(const l of[-18,18])ve(t,s+l,o-48,11,15,Zr),ve(t,s+l-4,o-54,4.6,5,"#ffffff"),ve(t,s+l+4,o-42,2.2,2.2,"#ffffff");c(o-30),t.strokeStyle=Zr,t.lineWidth=3.5,t.lineCap="round",t.beginPath(),t.arc(s,o-32,6,.2*Math.PI,.8*Math.PI),t.stroke()}function $r(t,e){return(n,i,r)=>{dt(n,i/2,r-2,i-14,r-14,"#7d776d","#968f84","#615c54"),io(n,[[i*.33,r*.5],[i*.55,r*.35],[i*.62,r*.68],[i*.42,r*.78]],t,e)}}function Rm(t){const e=ya+2,n=document.createElement("canvas");n.width=t.w+e*2,n.height=t.h+e*2;const i=n.getContext("2d");i.translate(e,e),t.draw(i,t.w,t.h);const r=document.createElement("canvas");r.width=n.width,r.height=n.height;const s=r.getContext("2d");s.drawImage(n,0,0),s.globalCompositeOperation="source-in",s.fillStyle=Zr,s.fillRect(0,0,r.width,r.height);const o=document.createElement("canvas");o.width=n.width,o.height=n.height;const a=o.getContext("2d");for(let c=0;c<16;c++){const l=c/16*Math.PI*2;a.drawImage(r,Math.cos(l)*ya,Math.sin(l)*ya)}return a.drawImage(n,0,0),o}const ph=new Map;function Cm(t){let e=ph.get(t);if(e)return e;const n=Ms[t];if(!n)throw new Error(`unknown sprite: ${t}`);const i=Rm(n),r=new wo(i);return r.colorSpace=Zt,r.anisotropy=4,e={texture:r,aspect:i.height/i.width,baseOffset:(ya+2)/i.height},ph.set(t,e),e}function po(t){const e=Ms[t];if(!e)throw new Error(`unknown sprite: ${t}`);return Rm(e)}const ro=12,Tt={uYaw:{value:0},uStretch:{value:1},uTint:{value:new at(1,1,1)},uDesat:{value:0},uLights:{value:Array.from({length:ro},()=>new Rt)},uLightN:{value:0},uVig:{value:0},uRes:{value:new pt(1,1)},uLightCore:{value:new Array(ro).fill(0)},uFog:{value:new Bf(new Uint8Array([255,255,255,255]),1,1)},uFogOn:{value:0},uFogSize:{value:1}};Tt.uFog.value.needsUpdate=!0;function Dn(t,e){t.onBeforeCompile=n=>{n.uniforms.uTint=Tt.uTint,n.uniforms.uDesat=Tt.uDesat,n.uniforms.uLights=Tt.uLights,n.uniforms.uLightN=Tt.uLightN,n.uniforms.uLightCore=Tt.uLightCore,n.uniforms.uVig=Tt.uVig,n.uniforms.uRes=Tt.uRes,n.uniforms.uFog=Tt.uFog,n.uniforms.uFogOn=Tt.uFogOn,n.uniforms.uFogSize=Tt.uFogSize,n.vertexShader=n.vertexShader.replace("#include <common>",`#include <common>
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
         uniform vec4 uLights[${ro}];
         uniform int uLightN;
         uniform float uLightCore[${ro}];
         uniform float uVig;
         uniform vec2 uRes;
         uniform sampler2D uFog;
         uniform float uFogOn;
         uniform float uFogSize;
         varying vec2 vLW;
         varying float vLH;`).replace("#include <map_fragment>",`#include <map_fragment>
         #ifndef EMISSIVE
         // warm light pools: full near the source, soft edge; they only show as it gets dark
         float L = 0.0;
         for (int i = 0; i < ${ro}; i++) {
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
         #endif
         // versus: what the player can't see right now is shaded (a bit darker, a bit greyer; the map still reads)
         if (uFogOn > 0.5) {
           float seen = texture2D(uFog, vLW / uFogSize).r;
           float g = dot(diffuseColor.rgb, vec3(0.299, 0.587, 0.114));
           diffuseColor.rgb = mix(mix(diffuseColor.rgb, vec3(g), 0.5) * vec3(0.2, 0.21, 0.26), diffuseColor.rgb, seen);
         }`),e==null||e(n)}}const mh=new Map,Pm=new Set(["fire_flame","ember"]);function Im(t){Pm.add(t)}function lM(t,e=!1){const n=e?`${t}|ghost`:t,i=mh.get(n);if(i)return i;const r=Cm(t).texture,s=e?new cn({map:r,alphaTest:.1,transparent:!0,opacity:.6,depthWrite:!1,side:Vn}):new cn({map:r,alphaTest:.5,side:Vn});return Pm.has(t)&&(s.defines={EMISSIVE:""}),Dn(s,o=>{o.uniforms.uYaw=Tt.uYaw,o.uniforms.uStretch=Tt.uStretch,o.vertexShader=o.vertexShader.replace("#include <common>",`#include <common>
attribute float aScale;
attribute float aSquash;
uniform float uYaw;
uniform float uStretch;`).replace("#include <begin_vertex>",`vec3 transformed = vec3(position);
         transformed.x *= aScale;
         transformed.y *= abs(aScale) * uStretch * aSquash;
         float cy = cos(uYaw), sy = sin(uYaw);
         transformed = vec3(transformed.x * cy, transformed.y, -transformed.x * sy);`)}),s.customProgramCacheKey=()=>"billboard",mh.set(n,s),s}const sa=new xt;class Ao{constructor(e,n,i=64,r,s=!1){q(this,"mesh");q(this,"scales");q(this,"squashes");q(this,"free",[]);q(this,"used",0);this.scene=e,this.key=n,this.capacity=i,this.bounds=r,this.ghost=s,this.mesh=this.build(i),this.scales=this.mesh.geometry.getAttribute("aScale"),this.squashes=this.mesh.geometry.getAttribute("aSquash")}build(e,n){const i=Cm(this.key),r=new er(1,i.aspect);r.translate(0,i.aspect/2-i.aspect*i.baseOffset,0);const s=new Float32Array(e),o=new Float32Array(e).fill(1),a=new Ep(r,lM(this.key,this.ghost),e);if(n){const c=n.geometry.getAttribute("aScale");s.set(c.array),o.set(n.geometry.getAttribute("aSquash").array);for(let l=0;l<n.count;l++)n.getMatrixAt(l,sa),a.setMatrixAt(l,sa);this.scene.remove(n),n.geometry.dispose()}return r.setAttribute("aScale",new Pa(s,1)),r.setAttribute("aSquash",new Pa(o,1)),a.count=n?n.count:0,a.frustumCulled=!!this.bounds,this.bounds&&(a.boundingSphere=this.bounds.clone()),this.scene.add(a),a}add(e,n,i,r){let s=this.free.pop();return s===void 0&&(this.used>=this.capacity&&(this.capacity*=2,this.mesh=this.build(this.capacity,this.mesh),this.scales=this.mesh.geometry.getAttribute("aScale"),this.squashes=this.mesh.geometry.getAttribute("aSquash")),s=this.used++,this.mesh.count=this.used),this.set(s,e,n,i,r),s}set(e,n,i,r,s){sa.makeTranslation(n,i,r),this.mesh.setMatrixAt(e,sa),this.mesh.instanceMatrix.needsUpdate=!0,this.scales.setX(e,s),this.scales.needsUpdate=!0}get material(){return this.mesh.material}setSquash(e,n){this.squashes.setX(e,n),this.squashes.needsUpdate=!0}remove(e){this.scales.setX(e,0),this.scales.needsUpdate=!0,this.free.push(e)}}const pn=8,Lm={[kt.Water]:[52,86,96],[kt.Sand]:[196,172,122],[kt.Grass]:[122,128,68],[kt.Forest]:[78,92,52],[kt.Rocky]:[128,116,98],[kt.MineFloor]:[92,84,74],[kt.MineRock]:[26,22,20]},fM={[kt.Water]:["rgba(120,170,180,0.25)"],[kt.Sand]:["rgba(150,125,85,0.5)","rgba(225,205,160,0.5)"],[kt.Grass]:["rgba(90,100,45,0.6)","rgba(150,155,85,0.5)"],[kt.Forest]:["rgba(55,66,36,0.7)","rgba(100,90,50,0.45)"],[kt.Rocky]:["rgba(95,86,72,0.6)","rgba(160,150,130,0.5)"],[kt.MineFloor]:["rgba(64,58,50,0.6)","rgba(125,115,100,0.45)"],[kt.MineRock]:["rgba(10,8,8,0.5)"]};class uM{constructor(e){q(this,"mesh");q(this,"base");q(this,"canvas");q(this,"g");q(this,"texture");q(this,"onChange");this.world=e;const n=e.size;this.base=dM(e),this.canvas=document.createElement("canvas"),this.canvas.width=this.canvas.height=n*pn,this.g=this.canvas.getContext("2d"),this.g.drawImage(this.base,0,0);for(const s of e.objects)s&&this.paintShadow(s);this.texture=new wo(this.canvas),this.texture.colorSpace=Zt,this.texture.anisotropy=8;const i=new er(n,n);i.rotateX(-Math.PI/2),i.translate(n/2,0,n/2);const r=new cn({map:this.texture});Dn(r),this.mesh=new ln(i,r)}paintShadow(e){if(e.def.shadow<=0)return;const n=e.def.shadow*e.scale*.85*pn,i=e.x*pn,r=e.z*pn,s=this.g.createRadialGradient(i,r,n*.1,i,r,n);s.addColorStop(0,"rgba(20,14,8,0.5)"),s.addColorStop(.6,"rgba(20,14,8,0.32)"),s.addColorStop(1,"rgba(20,14,8,0)"),this.g.fillStyle=s,this.g.fillRect(i-n,r-n,n*2,n*2)}refreshAround(e,n){var c;(c=this.onChange)==null||c.call(this);const i=2,r=(e-i)*pn,s=(n-i)*pn,o=(i*2+1)*pn,a=this.g;a.save(),a.beginPath(),a.rect(r,s,o,o),a.clip(),a.drawImage(this.base,r,s,o,o,r,s,o,o);for(let l=-i-2;l<=i+2;l++)for(let f=-i-2;f<=i+2;f++){const u=this.world.objectAt(e+f,n+l);u&&this.paintShadow(u)}a.restore(),this.texture.needsUpdate=!0}}function dM(t){const e=t.size,n=document.createElement("canvas");n.width=n.height=e;const i=n.getContext("2d"),r=i.createImageData(e,e);for(let a=0;a<e;a++)for(let c=0;c<e;c++){const l=t.groundAt(c,a),[f,u,m]=Lm[l],p=(gi(c,a,7)-.5)*14,_=(a*e+c)*4;r.data[_]=f+p,r.data[_+1]=u+p,r.data[_+2]=m+p,r.data[_+3]=255}i.putImageData(r,0,0);const s=document.createElement("canvas");s.width=s.height=e*pn;const o=s.getContext("2d");o.imageSmoothingEnabled=!0,o.imageSmoothingQuality="high",o.drawImage(n,0,0,e*pn,e*pn);for(let a=0;a<e;a++)for(let c=0;c<e;c++){const l=fM[t.groundAt(c,a)];for(let f=0;f<3;f++){const u=gi(c*3+f,a,31);if(u>.55)continue;o.fillStyle=l[f%l.length];const m=c*pn+gi(c,a*3+f,5)*pn,p=a*pn+gi(c+f,a,9)*pn;o.fillRect(m,p,1+(u*4|0)%2,1)}}return s}function hM(t){const e=new er(t.size*6,t.size*6);e.rotateX(-Math.PI/2),e.translate(t.size/2,-.02,t.size/2);const n=Lm[kt.Water],i=new cn({color:new at(`rgb(${n[0]},${n[1]},${n[2]})`)});return Dn(i),new ln(e,i)}function pM(){const t=document.createElement("canvas");t.width=t.height=64;const e=t.getContext("2d"),n=e.createRadialGradient(32,32,4,32,32,32);return n.addColorStop(0,"rgba(20,14,8,0.55)"),n.addColorStop(.6,"rgba(20,14,8,0.35)"),n.addColorStop(1,"rgba(20,14,8,0)"),e.fillStyle=n,e.fillRect(0,0,64,64),new wo(t)}const oa=new xt,mM=new xt().makeScale(0,0,0);class _M{constructor(e,n){q(this,"mesh");q(this,"free",[]);q(this,"used",0);q(this,"material");q(this,"geometry");this.scene=e,this.capacity=n,this.geometry=new er(1,1),this.geometry.rotateX(-Math.PI/2),this.material=new cn({map:pM(),transparent:!0,depthWrite:!1}),Dn(this.material),this.mesh=this.build(n)}build(e,n){const i=new Ep(this.geometry,this.material,e);if(i.frustumCulled=!1,i.renderOrder=1,i.count=0,n){for(let r=0;r<n.count;r++)n.getMatrixAt(r,oa),i.setMatrixAt(r,oa);i.count=n.count,this.scene.remove(n)}return this.scene.add(i),i}add(e,n,i){let r=this.free.pop();return r===void 0&&(this.used>=this.capacity&&(this.capacity*=2,this.mesh=this.build(this.capacity,this.mesh)),r=this.used++,this.mesh.count=this.used),this.move(r,e,n,i),r}move(e,n,i,r){oa.makeScale(r*2,1,r*1.4).setPosition(n,.02,i),this.mesh.setMatrixAt(e,oa),this.mesh.instanceMatrix.needsUpdate=!0}remove(e){this.mesh.setMatrixAt(e,mM),this.mesh.instanceMatrix.needsUpdate=!0,this.free.push(e)}}const ci=16,_h=5,gM=1.6;class vM{constructor(e,n,i){q(this,"chunks",new Map);q(this,"handles",new WeakMap);q(this,"lights",new Set);this.scene=e,this.world=n,this.ground=i;const r=new Map;for(const s of n.objects){if(!s)continue;const o=`${this.chunkId(s.tx,s.tz)}|${s.sprite??s.def.sprite}`;r.set(o,(r.get(o)??0)+1)}for(const[s,o]of r){const[a,c]=s.split("|");this.batch(Number(a),c,o+8)}for(const s of n.objects)s&&this.addSprite(s)}chunkId(e,n){const i=Math.ceil(this.world.size/ci);return Math.floor(n/ci)*i+Math.floor(e/ci)}batch(e,n,i=16){let r=this.chunks.get(e);r||this.chunks.set(e,r=new Map);let s=r.get(n);if(!s){const o=Math.ceil(this.world.size/ci),a=e%o*ci+ci/2,c=Math.floor(e/o)*ci+ci/2,l=ci/2+gM,f=new Ts(new te(a,_h/2,c),Math.hypot(l,l,_h/2));r.set(n,s=new Ao(this.scene,n,i,f))}return s}addSprite(e){if(e.def.structure&&!e.def.overlay)return;const n=this.batch(this.chunkId(e.tx,e.tz),e.def.overlay??e.sprite??e.def.sprite),i=e.def.width*e.scale,r=n.add(e.x,0,e.z,e.flip?-i:i);let s;if(e.def.glow){const o=this.batch(this.chunkId(e.tx,e.tz),e.def.glow);o.mesh.renderOrder=1,s={batch:o,slot:o.add(e.x,0,e.z,e.flip?-i:i)}}this.handles.set(e,{batch:n,slot:r,glow:s}),e.def.light&&this.lights.add(e)}setTransform(e,n,i,r,s){var c;const o=this.handles.get(e);if(!o)return;const a=e.def.width*e.scale*s;o.batch.set(o.slot,n,i,r,e.flip?-a:a),(c=o.glow)==null||c.batch.set(o.glow.slot,n,i,r,e.flip?-a:a)}resetTransform(e){this.setTransform(e,e.x,0,e.z,1)}add(e){this.addSprite(e),this.ground.refreshAround(e.tx,e.tz)}remove(e){var i;const n=this.handles.get(e);n&&(n.batch.remove(n.slot),(i=n.glow)==null||i.batch.remove(n.glow.slot),this.handles.delete(e),this.lights.delete(e),this.ground.refreshAround(e.tx,e.tz))}}const ze=128;function Rr(t){const e=document.createElement("canvas");e.width=e.height=ze,t(e.getContext("2d"));const n=new wo(e);return n.colorSpace=Zt,n.wrapS=n.wrapT=Aa,n.anisotropy=8,n}function xM(){return Rr(t=>{t.fillStyle="#5f594f",t.fillRect(0,0,ze,ze);const e=4,n=ze/e;for(let i=0;i<e;i++){const r=i%2?0:ze/4;for(let s=-ze/2+r;s<ze;s+=ze/2){const o=["#938c7f","#8a8376","#9b9487","#857e72"][i*3+Math.round(s)&3];t.fillStyle=o,t.beginPath(),t.roundRect(s+3,i*n+3,ze/2-6,n-6,7),t.fill(),t.fillStyle="rgba(255,250,235,0.16)",t.fillRect(s+7,i*n+5,ze/2-18,4)}}})}function bM(){return Rr(t=>{t.fillStyle="#9a6f43",t.fillRect(0,0,ze,ze),t.strokeStyle="rgba(70,45,25,0.4)",t.lineWidth=2;for(let e=10;e<ze;e+=18)t.beginPath(),t.moveTo(0,e),t.bezierCurveTo(ze/3,e-4,2*ze/3,e+4,ze,e),t.stroke();t.fillStyle="rgba(255,230,180,0.12)",t.fillRect(0,0,ze,10)})}function yM(){return Rr(t=>{t.fillStyle="#a4784a",t.fillRect(0,0,ze,ze),t.fillStyle="#5e4026";for(let e=0;e<ze;e+=ze/4)t.fillRect(e,0,4,ze);t.fillStyle="rgba(255,230,180,0.12)";for(let e=8;e<ze;e+=ze/4)t.fillRect(e,0,5,ze)})}function MM(){return Rr(t=>{t.fillStyle="#ebe1cb",t.fillRect(0,0,ze,ze),t.fillStyle="rgba(160,140,110,0.18)";for(let i=0;i<40;i++)t.fillRect(i*53%ze,i*31%ze,3,2);const e="#5b3b22",n=9;t.fillStyle=e,t.fillRect(0,0,ze,n),t.fillRect(0,ze-n,ze,n),t.fillRect(0,ze/2-n/2,ze,n),t.fillRect(0,0,n/2,ze),t.fillRect(ze-n/2,0,n/2,ze),t.strokeStyle=e,t.lineWidth=n,t.beginPath(),t.moveTo(n,n),t.lineTo(ze/2,ze/2),t.moveTo(ze-n,n),t.lineTo(ze/2,ze/2),t.stroke()})}function SM(){return Rr(t=>{t.fillStyle="#7a5434",t.fillRect(0,0,ze,ze),t.strokeStyle="rgba(50,30,15,0.45)",t.lineWidth=3;for(let e=6;e<ze;e+=14)t.beginPath(),t.moveTo(e,0),t.bezierCurveTo(e+4,ze/3,e-4,2*ze/3,e+2,ze),t.stroke();t.fillStyle="rgba(255,220,170,0.12)",t.fillRect(0,0,18,ze)})}function Dm(t,e,n=ze){if(e===1){t.fillStyle="#c9a457",t.fillRect(0,0,n,n);for(let i=0;i<4;i++){const r=i*n/4;t.fillStyle=i%2?"#bf9a4d":"#d3ae60",t.fillRect(0,r,n,n/4-3),t.strokeStyle="rgba(120,85,35,0.5)",t.lineWidth=2;for(let s=2;s<n;s+=6)t.beginPath(),t.moveTo(s,r+2),t.lineTo(s+2,r+n/4-4),t.stroke();t.fillStyle="rgba(90,60,25,0.55)",t.fillRect(0,r+n/4-3,n,3)}}else{t.fillStyle="#7d3b26",t.fillRect(0,0,n,n);const i=5,r=n/i,s=6,o=n/s;for(let a=0;a<i;a++)for(let c=-1;c<s+1;c++){const l=c*o+(a%2?o/2:0),f=a*r;t.fillStyle=["#b65a3a","#a9512f","#bd6644"][(a+c+3)%3],t.beginPath(),t.moveTo(l+1,f),t.lineTo(l+o-1,f),t.lineTo(l+o-1,f+r*.6),t.quadraticCurveTo(l+o/2,f+r*1.05,l+1,f+r*.6),t.closePath(),t.fill(),t.fillStyle="rgba(255,220,190,0.18)",t.fillRect(l+3,f+2,o*.3,r*.35)}}}function wM(){return Rr(t=>{t.fillStyle="#ffffff",t.fillRect(0,0,ze,ze),t.fillStyle="rgba(0,0,0,0.07)";for(let e=0;e<ze;e+=6)t.fillRect(e,0,2,ze),t.fillRect(0,e+3,ze,2)})}const dn=t=>[1,3,5].map(e=>parseInt(t.slice(e,e+2),16)/255),Vs={top:1,px:.78,nx:.9,pz:.86,nz:.7};function gh(t,e,n,i,r,s,o,a=1,c=1,l=[1,1,1]){const f=(u,m,p)=>{for(const _ of[0,1,2,0,2,3])t.pos.push(...u[_]),t.uv.push(m[_][0]/a,m[_][1]/c),t.col.push(p*l[0],p*l[1],p*l[2])};f([[e,r,s],[e,r,o],[n,r,o],[n,r,s]],[[e,s],[e,o],[n,o],[n,s]],Vs.top),f([[e,i,o],[n,i,o],[n,r,o],[e,r,o]],[[e,i],[n,i],[n,r],[e,r]],Vs.pz),f([[n,i,s],[e,i,s],[e,r,s],[n,r,s]],[[n,i],[e,i],[e,r],[n,r]],Vs.nz),f([[n,i,o],[n,i,s],[n,r,s],[n,r,o]],[[o,i],[s,i],[s,r],[o,r]],Vs.px),f([[e,i,s],[e,i,o],[e,r,o],[e,r,s]],[[s,i],[o,i],[o,r],[s,r]],Vs.nx)}const vh=new Set(["wall","battlement","timber"]),Um={wall:1.35,battlement:1.55,timber:1.8,window:1.8},df=.32;function Vi(t,e,n,i,r,s,o){const a=Um[e];if(e==="timber"){t("timber",n,i,0,a,r,s,1,a),t("wood",n-.04,i+.04,a,a+.09,r-.04,s+.04,1,.5);return}const c=.08;if(t("stone",n,i,0,a,r,s,1,1),t("cap",n-c,i+c,a,a+.12,r-c,s+c),e==="battlement"){const l=o?n:r,f=o?i:s,u=f-l,m=Math.max(1,Math.round(u/.5)),p=u/m,_=Math.min(p*.56,.36);for(let b=0;b<m;b++){const d=l+p*(b+.5);o?t("stone",d-_/2,d+_/2,a+.12,a+.46,r-.02,s+.02,1,1):t("stone",n-.02,i+.02,a+.12,a+.46,d-_/2,d+_/2,1,1)}}}function Jr(t,e,n,i,r){const s=Math.max(1,Math.round((n-e)/.2)+1),o=s>1?(n-e)/(s-1):0;for(let a=0;a<s;a++){const c=e+o*a,l=.095,f=1.42+Math.round(c*5)*37%11*.012,u=(m,p,_)=>r?t("bark",c-_,c+_,m,p,i-_,i+_,.3,1):t("bark",i-_,i+_,m,p,c-_,c+_,.3,1);u(0,f,l),u(f,f+.1,l*.62),u(f+.1,f+.18,l*.28)}}function il(t,e,n,i,r,s,o=0){const a=n+.5,c=i+.5,[l,f,u,m]=r;if(t==="table"||t==="stool"||t==="bookshelf"||t==="crate"||t==="bed"||t==="canopy_bed"||t==="stall"){const p=[0,1,0,-1][o],_=[1,0,-1,0][o],b=p===0,d=(A,R,T,y,M,x,S,g=1,v=1,w)=>{const C=b?_:p,L=C*y,k=C*M,I=Math.min(L,k),D=Math.max(L,k);b?s(A,a+R,a+T,x,S,c+I,c+D,g,v,w):s(A,a+I,a+D,x,S,c+R,c+T,g,v,w)},h=(A,R,T,y=.035)=>{for(const M of[-A+y,A-y])for(const x of[-R+y,R-y])d("wood",M-y,M+y,x-y,x+y,0,T,.2,.5)};if(t==="stall"){d("door",-.56,.56,.02,.32,0,.82,1.1,.82),d("wood",-.56-.04,.56+.04,-.02,.38,.82,.88,1,.5);for(const S of[-.56,.56-.07])for(const g of[-.4,.3])d("wood",S,S+.07,g,g+.07,0,g<0?2.05:1.75,.2,1);const R=dn("#b8343c"),T=dn("#f1ead8"),y=7,M=(2*.56+.16)/y,x=[[-.48,-.16,2.02],[-.16,.14,1.9],[.14,.44,1.78]];for(const[S,g,v]of x)for(let w=0;w<y;w++)d("fabric",-.56-.08+w*M,-.56-.08+(w+1)*M,S,g,v,v+.07,1,1,w%2?T:R);for(let S=0;S<y;S++)d("fabric",-.56-.08+S*M,-.56-.08+(S+1)*M,.42,.45,1.66,1.78,1,1,S%2?T:R)}else if(t==="table")h(.46,.28,.7,.04),d("wood",-.5,.5,-.31,.31,.7,.78,1,.5);else if(t==="stool")h(.16,.16,.42,.03),d("wood",-.19,.19,-.19,.19,.42,.48,.5,.5);else if(t==="bookshelf"){d("wood",-.44,.44,-.18,-.18+.04,0,1.7,1,1),d("wood",-.44,-.44+.05,-.18,.16,0,1.7,.5,1),d("wood",.44-.05,.44,-.18,.16,0,1.7,.5,1);const M=[0,.42,.84,1.26,1.7-.05];for(const S of M)d("wood",-.44,.44,-.18,.16,S,S+.05,1,.5);const x=["#8a2f2f","#2f4f8a","#2f7a46","#a8862f","#5c3d7a","#7a4a2a"];for(let S=0;S<4;S++){let g=-.38,v=S*5;for(;g<.44-.1;){const w=.045+v*13%5*.008,C=.24+v*7%4*.035;v*11%9!==0&&d("paint",g,g+w,-.18+.06,.16-.02,M[S]+.05,M[S]+.05+C,1,1,dn(x[v%x.length])),g+=w+.01,v++}}}else if(t==="crate"){d("door",-.34,.34,-.34,.34,0,.68,.7,.7);for(const T of[0,.68-.06])d("wood",-.34-.01,.34+.01,-.34-.01,.34+.01,T,T+.06,.7,.3);d("wood",-.34-.01,.34+.01,-.03,.03,.68-.001,.68+.02,.7,.3)}else{const y=dn("#a8323a"),M=dn("#efe8da");if(t==="bed")d("straw",-.32,.32,-.48,.46,0,.18,.8,.8),d("fabric",-.32+.02,.32-.02,-.48+.3,.46-.02,.18,.21,1,1,dn("#6f8a5a")),d("fabric",-.32+.07,.32-.07,-.48+.04,-.48+.24,.18,.25,1,1,M);else{d("wood",-.32-.02,.32+.02,-.48,.46,.12,.3,1,.5),d("fabric",-.32+.02,.32-.02,-.48+.06,.46-.02,.3,.42,1,1,M),d("fabric",-.32,.32,-.48+.36,.46,.42,.46,1,1,y),d("fabric",-.32+.06,.32-.06,-.48+.08,-.48+.3,.42,.5,1,1,M),d("wood",-.32-.02,.32+.02,-.48-.04,-.48,.12,.8,1,.6);for(const x of[-.32-.02,.32-.04])for(const S of[-.48-.04,.46-.06])d("wood",x,x+.06,S,S+.06,0,1.95,.2,1);d("fabric",-.32-.06,.32+.06,-.48-.08,.46+.04,1.95,2.02,1,1,y);for(const x of[-.32-.06,.32+.02])d("fabric",x,x+.04,-.48-.08,-.48+.3,1.3,1.95,1,1,y)}}return}if(t==="bench"){const p=[0,1,0,-1][o],_=[1,0,-1,0][o],b=p===0,d=.55,h=.2,A=(y,M,x,S,g,v,w=1,C=.5)=>b?s("wood",a+y,a+M,g,v,c+x,c+S,w,C):s("wood",a+x,a+S,g,v,c+y,c+M,w,C),R=b?_:p;A(-d,d,-h,h,.36,.44);for(const y of[-d+.08,d-.14])for(const M of[-h+.04,h-.1])A(y,y+.06,M,M+.06,0,.36,.3,.4);const T=-R*(h-.03);for(const y of[-d+.06,d-.12])A(y,y+.06,Math.min(T,T-R*.06),Math.max(T,T-R*.06),.44,.86,.3,.4);A(-d,d,Math.min(T,T-R*.05),Math.max(T,T-R*.05),.64,.84);return}if(t==="planter"){const p=o%2===0,_=(x,S,g,v,w,C,L,k=1,I=1,D)=>p?s(x,a+S,a+g,C,L,c+v,c+w,k,I,D):s(x,a+v,a+w,C,L,c+S,c+g,k,I,D),b=.5,d=.32,h=.3,A=.06,R=h-.05;_("wood",-b,b,-d,-d+A,0,h,1,.5),_("wood",-b,b,d-A,d,0,h,1,.5),_("wood",-b,-b+A,-d+A,d-A,0,h,1,.5),_("wood",b-A,b,-d+A,d-A,0,h,1,.5),_("soil",-b+A,b-A,-d+A,d-A,0,R);const T=dn("#4f7f32"),y=dn("#6f9a44"),M=dn("#f7e08a");for(const[x,S,g,v]of EM){const w=dn(v),C=R+g;_("paint",x-.012,x+.012,S-.012,S+.012,R,C,1,1,T),_("paint",x-.07,x,S-.015,S+.015,R+g*.3,R+g*.3+.025,1,1,y),_("paint",x,x+.06,S-.015,S+.015,R+g*.5,R+g*.5+.025,1,1,y),_("paint",x-.055,x+.055,S-.055,S+.055,C,C+.035,1,1,w),_("paint",x-.02,x+.02,S-.02,S+.02,C+.035,C+.05,1,1,M)}return}if(t==="plate"){const _=e?.022:.07;s("cap",a-.36,a+.36,0,_,c-.36,c+.36);return}if(t==="battlement"||t==="timber"){const p=df;l&&Vi(s,t,a,a+.5,c-p,c+p,!0),f&&Vi(s,t,a-.5,a,c-p,c+p,!0),u&&Vi(s,t,a-p,a+p,c,c+.5,!1),m&&Vi(s,t,a-p,a+p,c-.5,c,!1),Vi(s,t,a-p,a+p,c-p,c+p,!0);return}if(t==="tower"){s("stone",a-.6,a+.6,0,2.5,c-.6,c+.6,1,1),s("cap",a-.6-.08,a+.6+.08,2.5,2.5+.12,c-.6-.08,c+.6+.08);const b=.11,d=.09;for(const A of[-.6+.05+b,0,.6-.05-b])s("stone",a+A-b,a+A+b,2.5+.12,2.5+.5,c-.6-.06,c-.6-.06+2*d,1,1),s("stone",a+A-b,a+A+b,2.5+.12,2.5+.5,c+.6+.06-2*d,c+.6+.06,1,1),!(Math.abs(A)>.01)&&(s("stone",a-.6-.06,a-.6-.06+2*d,2.5+.12,2.5+.5,c+A-b,c+A+b,1,1),s("stone",a+.6+.06-2*d,a+.6+.06,2.5+.12,2.5+.5,c+A-b,c+A+b,1,1));const h=dn("#2a2420");s("paint",a-.035,a+.035,1.4,1.85,c+.6,c+.6+.012,1,1,h),s("paint",a-.035,a+.035,1.4,1.85,c-.6-.012,c-.6,1,1,h),s("paint",a+.6,a+.6+.012,1.4,1.85,c-.035,c+.035,1,1,h),s("paint",a-.6-.012,a-.6,1.4,1.85,c-.035,c+.035,1,1,h);return}if(t==="palisade"){const p=l||f||u||m;l&&Jr(s,a,a+.5,c,!0),f&&Jr(s,a-.5,a,c,!0),u&&Jr(s,c,c+.5,a,!1),m&&Jr(s,c-.5,c,a,!1),p||Jr(s,a-.3,a+.3,c,!0);return}if(t==="window"){const p=!l&&!f&&(u||m),_=df,b=Um.window,d=.7,h=1.36,A=.3,R=(y,M,x,S)=>p?s("timber",a-_,a+_,x,S,c+y,c+M,1,b):s("timber",a+y,a+M,x,S,c-_,c+_,1,b);R(-.5,.5,0,d),R(-.5,.5,h,b),R(-.5,-A,d,h),R(A,.5,d,h);const T=(y,M,x,S,g,v,w="wood")=>p?s(w,a+g,a+v,x,S,c+y,c+M,.5,.5):s(w,a+y,a+M,x,S,c+g,c+v,.5,.5);if(T(-.54,.54,b,b+.09,-_-.04,_+.04),T(-A-.04,A+.04,d-.05,d,-_-.07,_+.07),!e)T(-A,0,d,h,-.03,.03,"door"),T(0,A,d,h,-.03,.03,"door");else for(const y of[-1,1])T(-A-.3,-A,d,h,y*(_+.01),y*(_+.05),"door"),T(A,A+.3,d,h,y*(_+.01),y*(_+.05),"door");return}if(t==="wall"){const d=[];l&&d.push([a,a+.5,c-.32,c+.32]),f&&d.push([a-.5,a,c-.32,c+.32]),u&&d.push([a-.32,a+.32,c,c+.5]),m&&d.push([a-.32,a+.32,c-.5,c]),d.push([a-.32,a+.32,c-.32,c+.32]);for(const[h,A,R,T]of d)s("stone",h,A,0,1.35,R,T,1,1),s("cap",h-(h===a-.32?.08:0),A+(A===a+.32?.08:0),1.35,1.35+.12,R-(R===c-.32?.08:0),T+(T===c+.32?.08:0))}else if(t==="fence"){s("wood",a-.07,a+.07,0,1.1,c-.07,c+.07,.3,1.1);const _=[];l&&_.push([1,0]),f&&_.push([-1,0]),u&&_.push([0,1]),m&&_.push([0,-1]),_.length||_.push([1,0],[-1,0]);for(const[b,d]of _)for(const h of[.42,.82]){const T=_.length===2&&!l&&!f&&!u&&!m?.45:.5,y=a+Math.min(0,b)*T,M=a+Math.max(0,b)*T,x=c+Math.min(0,d)*T,S=c+Math.max(0,d)*T;s("wood",b?y:a-.035,b?M:a+.035,h-.07,h+.07,d?x:c-.035,d?S:c+.035,1,.5)}}else{const p=!l&&!f&&(u||m),_=.08,b=.04;for(const A of[-.46,.46]){const R=p?a:a+A,T=p?c+A:c;s("wood",R-_,R+_,0,1.2,T-_,T+_,.3,1.2)}const d=Nm.get(`${n},${i}`),h=d?dn(d):void 0;if(e)p?s("door",a,a+.76,.12,1,c-.38-b,c-.38+b,.76,.88,h):s("door",a-.38-b,a-.38+b,.12,1,c,c+.76,.76,.88,h);else if(p?s("door",a-b,a+b,.12,1,c-.38,c+.38,.76,.88,h):s("door",a-.38,a+.38,.12,1,c-b,c+b,.76,.88,h),hf.has(`${n},${i}`)){const A=dn(d??"#c9a040"),R=dn("#2a2420");for(const T of[-1,1]){const y=T*(b+.005),M=T*(b+.05),x=Math.min(y,M),S=Math.max(y,M),g=(v,w,C,L,k)=>p?s("paint",a+x,a+S,C,L,c+v,c+w,1,1,k):s("paint",a+v,a+w,C,L,c+x,c+S,1,1,k);g(-.11,.11,.42,.62,R),g(-.08,.08,.45,.59,A),g(-.08,-.05,.62,.74,R),g(.05,.08,.62,.74,R),g(-.08,.08,.72,.76,R)}}}}const EM=[[-.33,-.1,.2,"#e05a6a"],[-.18,.12,.26,"#f2c14b"],[-.04,-.08,.3,"#d07ad8"],[.1,.1,.22,"#f2f2f2"],[.24,-.12,.27,"#e05a6a"],[.36,.08,.2,"#f2c14b"],[-.3,.14,.16,"#f2f2f2"],[.2,.15,.17,"#d07ad8"]],Nm=new Map,hf=new Set,TM=new Set,pf=new Set(["fence","gate","wall","palisade","battlement","timber","window","tower"]);function AM(t,e){let n=null,i=26;for(let r=-5;r<=5;r++)for(let s=-5;s<=5;s++){const o=t.objectAt(e.tx+s,e.tz+r);o!=null&&o.def.burns&&s*s+r*r<i&&(n=o,i=s*s+r*r)}return n?tM(e.tx,e.tz,n.x,n.z):0}const aa=.035;class RM{constructor(e){q(this,"group",new ns);q(this,"dirty",!0);q(this,"meshes",[]);q(this,"mats");q(this,"ink");this.world=e;const n=o=>{const a=new cn({map:o,vertexColors:!0});return Dn(a),a},i=new cn({color:"#a39c8f",vertexColors:!0});Dn(i);const r=new cn({color:"#5a3d26",vertexColors:!0});Dn(r);const s=new cn({vertexColors:!0});Dn(s),this.mats={stone:n(xM()),cap:i,wood:n(bM()),door:n(yM()),soil:r,paint:s,timber:n(MM()),bark:n(SM()),fabric:n(wM()),straw:n(Rr(o=>Dm(o,1)))},this.ink=new cn({color:"#2a2420",side:fn}),Dn(this.ink)}update(){if(!this.dirty)return;this.dirty=!1;for(const u of this.meshes)this.group.remove(u),u.geometry.dispose();this.meshes=[];const e={stone:{pos:[],uv:[],col:[]},cap:{pos:[],uv:[],col:[]},wood:{pos:[],uv:[],col:[]},door:{pos:[],uv:[],col:[]},soil:{pos:[],uv:[],col:[]},paint:{pos:[],uv:[],col:[]},timber:{pos:[],uv:[],col:[]},bark:{pos:[],uv:[],col:[]},fabric:{pos:[],uv:[],col:[]},straw:{pos:[],uv:[],col:[]}},n={pos:[],uv:[],col:[]},i=(u,m,p,_,b,d,h,A=1,R=1,T)=>{gh(e[u],m,p,_,b,d,h,A,R,T),u!=="paint"&&gh(n,m-aa,p+aa,_,b-.002,d-aa,h+aa)},r=this.world,s=u=>u&&pf.has(u.def.structure)?u.def.structure:void 0,o=(u,m)=>s(r.objectAt(u,m)),a=new Set,c=df,l=(u,m,p,_)=>{for(const b of[.42,.82])i("wood",u,m,b-.07,b+.07,p,_,1,.5)},f=r.objects.filter(u=>!!s(u));for(const u of[!0,!1]){const m=(p,_)=>u?[p.tx+_,p.tz]:[p.tx,p.tz+_];for(const p of f){const _=s(p);if(_==="gate"||_==="window"||_==="tower")continue;const b=(M,x)=>o(M,x)===_;if(b(...m(p,-1)))continue;let d=1;for(;b(...m(p,d));)d++;const h=!!o(...m(p,-1)),A=!!o(...m(p,d));if(d<2&&!h&&!A)continue;const R=(u?p.tx:p.tz)+.5,T=R+d-1,y=(u?p.tz:p.tx)+.5;if(vh.has(_)){const M=h?R-.5:R-c,x=A?T+.5:T+c;u?Vi(i,_,M,x,y-c,y+c,!0):Vi(i,_,y-c,y+c,M,x,!1)}else if(_==="palisade")Jr(i,h?R-.5+.1:R,A?T+.5-.1:T,y,u);else{const M=h?R-.5:R,x=A?T+.5:T,S=.035;u?l(M,x,y-S,y+S):l(y-S,y+S,M,x)}for(let M=0;M<d;M++)a.add(m(p,M).join())}}for(const u of f){const m=s(u),p=u.tx+.5,_=u.tz+.5;if(vh.has(m))a.has(`${u.tx},${u.tz}`)||Vi(i,m,p-c,p+c,_-c,_+c,!0);else if(m==="palisade"){if(!a.has(`${u.tx},${u.tz}`)){const b=[[1,0],[-1,0],[0,1],[0,-1]].map(([d,h])=>!!o(u.tx+d,u.tz+h));il(m,!1,u.tx,u.tz,b,i)}}else if(m==="fence")i("wood",p-.07,p+.07,0,1.1,_-.07,_+.07,.3,1.1),a.has(`${u.tx},${u.tz}`)||l(p-.45,p+.45,_-.035,_+.035);else{const b=[[1,0],[-1,0],[0,1],[0,-1]].map(([d,h])=>!!o(u.tx+d,u.tz+h));il(m,u.def.id.endsWith("_open"),u.tx,u.tz,b,i)}}for(const u of r.objects){const m=u==null?void 0:u.def.structure;!u||!m||pf.has(m)||il(m,TM.has(u),u.tx,u.tz,[!1,!1,!1,!1],i,u.rot??AM(r,u))}for(const u of Object.keys(e))e[u].pos.length&&this.mesh(e[u],this.mats[u]);n.pos.length&&this.mesh(n,this.ink)}mesh(e,n){const i=new wi;i.setAttribute("position",new ei(e.pos,3)),i.setAttribute("uv",new ei(e.uv,2)),i.setAttribute("color",new ei(e.col,3));const r=new ln(i,n);r.frustumCulled=!1,this.group.add(r),this.meshes.push(r)}}const CM="#2a2420",Bi=128;function km(t){const e=document.createElement("canvas");e.width=e.height=Bi,t(e.getContext("2d"));const n=new wo(e);return n.colorSpace=Zt,n.anisotropy=8,n}function PM(){return km(t=>{const e=t.createRadialGradient(Bi/2,Bi/2,6,Bi/2,Bi/2,Bi/2);e.addColorStop(0,"rgba(20,14,8,0.5)"),e.addColorStop(.6,"rgba(20,14,8,0.3)"),e.addColorStop(1,"rgba(20,14,8,0)"),t.fillStyle=e,t.fillRect(0,0,Bi,Bi)})}const Di=.012,Ui=.07;class IM{constructor(e){q(this,"group",new ns);q(this,"meshes",[]);q(this,"materials",{});q(this,"edgeMat");q(this,"shadowMat");q(this,"dirty",!0);this.world=e;for(const n of[Mn.Wood,Mn.Cobble]){const i=new cn({map:km(r=>uf(r,n))});Dn(i),this.materials[n]=i}this.edgeMat=new cn({color:new at(CM)}),Dn(this.edgeMat),this.shadowMat=new cn({map:PM(),transparent:!0,depthWrite:!1}),Dn(this.shadowMat)}update(){if(!this.dirty)return;this.dirty=!1;for(const c of this.meshes)this.group.remove(c),c.geometry.dispose();this.meshes=[];const e=this.world,n=e.size,i={[Mn.Wood]:[],[Mn.Cobble]:[]},r=[],s=[],o=(c,l)=>e.inBounds(c,l)?e.floor[l*n+c]:Mn.None,a=(c,l)=>{var u;if(!e.inBounds(c,l)||e.floor[l*n+c])return!1;const f=(u=e.objectAt(c,l))==null?void 0:u.def.structure;return!!f&&pf.has(f)};for(let c=0;c<n;c++)for(let l=0;l<n;l++){const f=e.floor[c*n+l];if(!f)continue;i[f].push(l,c,l+1,c+1,Di);const u=.5,m=Di+.002,p=a(l,c-1),_=a(l,c+1),b=a(l-1,c),d=a(l+1,c);p?(i[f].push(l,c-u,l+1,c,Di),r.push(l,c-u,l+1,c-u+Ui,m)):o(l,c-1)!==f&&r.push(l,c,l+1,c+Ui,m),_?(i[f].push(l,c+1,l+1,c+1+u,Di),r.push(l,c+1+u-Ui,l+1,c+1+u,m)):o(l,c+1)!==f&&r.push(l,c+1-Ui,l+1,c+1,m),b?(i[f].push(l-u,c,l,c+1,Di),r.push(l-u,c,l-u+Ui,c+1,m)):o(l-1,c)!==f&&r.push(l,c,l+Ui,c+1,m),d?(i[f].push(l+1,c,l+1+u,c+1,Di),r.push(l+1+u-Ui,c,l+1+u,c+1,m)):o(l+1,c)!==f&&r.push(l+1-Ui,c,l+1,c+1,m);for(const[A,R,T,y]of[[p,b,-1,-1],[p,d,1,-1],[_,b,-1,1],[_,d,1,1]])if(A&&R&&a(l+T,c+y)){const M=T<0?l-u:l+1,x=y<0?c-u:c+1;i[f].push(M,x,M+u,x+u,Di)}const h=e.objectAt(l,c);if(h&&h.def.shadow>0){const A=h.def.shadow*h.scale*.85;s.push(h.x-A,h.z-A,h.x+A,h.z+A,Di+.004)}}for(const c of[Mn.Wood,Mn.Cobble])i[c].length&&this.add(i[c],this.materials[c],0,!0);r.length&&this.add(r,this.edgeMat,1),s.length&&this.add(s,this.shadowMat,2)}add(e,n,i,r=!1){const s=e.length/5,o=new Float32Array(s*12),a=new Float32Array(s*8),c=[];for(let u=0;u<s;u++){const[m,p,_,b,d]=e.slice(u*5,u*5+5);if(o.set([m,d,p,_,d,p,_,d,b,m,d,b],u*12),r){const A=Math.floor(m+1e-6),R=Math.floor(p+1e-6),T=m-A,y=_-A,M=1-(p-R),x=1-(b-R);a.set([T,M,y,M,y,x,T,x],u*8)}else a.set([0,1,1,1,1,0,0,0],u*8);const h=u*4;c.push(h,h+2,h+1,h,h+3,h+2)}const l=new wi;l.setAttribute("position",new En(o,3)),l.setAttribute("uv",new En(a,2)),l.setIndex(c);const f=new ln(l,n);f.renderOrder=i,f.frustumCulled=!1,this.group.add(f),this.meshes.push(f)}}function pe(t,e,n){t.fillStyle=n,t.beginPath(),t.moveTo(e[0],e[1]);for(let i=2;i<e.length;i+=2)t.lineTo(e[i],e[i+1]);t.closePath(),t.fill()}function Nt(t,e,n,i,r,s){t.fillStyle=s,t.fillRect(e,n,i,r)}Ue("palisade",{w:120,h:130,draw(t,e,n){for(let i=0;i<5;i++){const r=8+i*21,s=18+i*7%3*6;pe(t,[r,n-2,r,s+14,r+9,s,r+18,s+14,r+18,n-2],i%2?"#7a5434":"#8a6040"),Nt(t,r+3,s+16,3,n-s-20,"rgba(255,220,170,0.18)")}Nt(t,4,n-52,e-8,9,"#5e4026")}});Ue("battlement_wall",{w:120,h:124,draw(t,e,n){Nt(t,6,40,e-12,n-42,"#8d867a");for(let i=0;i<4;i++)for(let r=0;r<4;r++){const s=8+r*27+(i%2?13:0),o=44+i*20;s+24>e-6||Nt(t,s,o,24,17,["#a39c8f","#968f83","#aaa395"][(i+r)%3])}Nt(t,2,32,e-4,10,"#a39c8f");for(const i of[4,46,88])Nt(t,i,6,28,28,"#8d867a");for(const i of[8,50,92])Nt(t,i,10,20,6,"#b3ac9e")}});Ue("timber_wall",{w:120,h:124,draw(t,e,n){Nt(t,6,12,e-12,n-14,"#ebe1cb");const i="#5b3b22";Nt(t,2,6,e-4,10,"#7a5232"),Nt(t,6,n-12,e-12,10,i),Nt(t,6,62,e-12,8,i);for(const r of[6,56,e-16])Nt(t,r,12,10,n-14,i);t.strokeStyle=i,t.lineWidth=8,t.beginPath(),t.moveTo(16,18),t.lineTo(56,62),t.moveTo(e-16,18),t.lineTo(66,62),t.stroke()}});Ue("window",{w:120,h:124,draw(t,e,n){Nt(t,6,12,e-12,n-14,"#ebe1cb");const i="#5b3b22";Nt(t,2,6,e-4,10,"#7a5232"),Nt(t,6,n-12,e-12,10,i);for(const r of[6,e-16])Nt(t,r,12,10,n-14,i);Nt(t,38,34,44,46,"#3a3f4a"),Nt(t,58,34,4,46,i),Nt(t,38,55,44,4,i),Nt(t,34,80,52,7,"#8a6238"),pe(t,[18,32,36,34,36,80,18,84],"#a4784a"),pe(t,[102,32,84,34,84,80,102,84],"#a4784a")}});function Om(t){return e=>{const n=document.createElement("canvas");n.width=n.height=128,Dm(n.getContext("2d"),t),e.save(),e.beginPath(),e.moveTo(4,50),e.lineTo(32,10),e.lineTo(60,50),e.lineTo(60,58),e.lineTo(4,58),e.closePath(),e.clip(),e.drawImage(n,0,0,64,64),e.restore(),pe(e,[10,50,54,50,54,60,10,60],t===1?"#ebe1cb":"#8d867a")}}Ue("item_thatch_roof",{w:64,h:64,draw:Om(1)});Ue("item_tile_roof",{w:64,h:64,draw:Om(2)});function Xe(t,e,n,i,r,s){t.fillStyle=s,t.beginPath(),t.ellipse(e,n,i,r,0,0,Math.PI*2),t.fill()}function Ve(t,e,n,i){t.strokeStyle=n,t.lineWidth=i,t.lineCap="round",t.beginPath(),t.moveTo(e[0],e[1]);for(let r=2;r<e.length;r+=2)t.lineTo(e[r],e[r+1]);t.stroke()}const gn="#9a6f43",mt="#6b4a2e",lu="#b8895a";function Fm(t,e,n,i){Xe(t,e,n-i*.9,i*.7,i*1.2,"#ffb347"),Xe(t,e,n-i*.7,i*.38,i*.7,"#fff1b8")}Ue("table",{w:110,h:90,draw(t,e,n){for(const i of[14,e-24])pe(t,[i,34,i+10,34,i+10,n-4,i,n-4],mt);pe(t,[6,22,e-6,22,e-2,38,2,38],gn),pe(t,[6,22,e-6,22,e-8,27,8,27],lu)}});Ue("stool",{w:64,h:64,draw(t,e,n){Ve(t,[18,30,12,n-4],mt,6),Ve(t,[46,30,52,n-4],mt,6),Ve(t,[32,30,32,n-6],mt,6),Xe(t,32,26,22,9,gn),Xe(t,32,24,17,5,lu)}});Ue("bookshelf",{w:96,h:140,draw(t,e,n){pe(t,[8,4,e-8,4,e-8,n-2,8,n-2],mt),pe(t,[14,10,e-14,10,e-14,n-8,14,n-8],"#4a3220");const i=["#8a2f2f","#2f4f8a","#2f7a46","#a8862f","#5c3d7a","#7a4a2a"];for(let r=0;r<4;r++){const s=12+r*32;pe(t,[10,s+28,e-10,s+28,e-10,s+33,10,s+33],gn);let o=16,a=r*3;for(;o<e-22;){const c=7+a*13%4*2,l=18+a*7%3*4;pe(t,[o,s+28,o+c,s+28,o+c,s+28-l,o,s+28-l],i[a%i.length]),o+=c+1,a++}}}});Ue("crate",{w:80,h:80,draw(t,e,n){pe(t,[8,10,e-8,10,e-8,n-4,8,n-4],"#a4784a");for(const i of[26,44])pe(t,[i,10,i+3,10,i+3,n-4,i,n-4],"#7a5232");for(const[i,r]of[[8,10],[8,n-14]])pe(t,[i,r,e-8,r,e-8,r+10,i,r+10],mt);pe(t,[8,10,18,10,18,n-4,8,n-4],mt),pe(t,[e-18,10,e-8,10,e-8,n-4,e-18,n-4],mt),Ve(t,[18,n-14,e-18,20],mt,7)}});Ue("barrel",{w:80,h:100,draw(t,e,n){pe(t,[14,12,e-14,12,e-6,n/2,e-14,n-6,14,n-6,6,n/2],"#9a6a3c");for(const i of[26,40,54])Ve(t,[i,14,i+(i-40)*.25,n/2,i,n-8],"#7a5232",2);for(const i of[24,n-20])Ve(t,[10,i,e-10,i],"#6e685f",6);Xe(t,e/2,12,e/2-14,6,"#b8895a")}});Ue("straw_bed",{w:110,h:64,draw(t,e,n){pe(t,[4,30,e-4,30,e-6,n-4,6,n-4],"#c9a457");for(let i=10;i<e-8;i+=7)Ve(t,[i,32,i+3,n-8],"#a8843f",2);pe(t,[36,26,e-8,26,e-8,40,36,40],"#6f8a5a"),Xe(t,22,30,14,8,"#efe8da")}});Ue("canopy_bed",{w:120,h:140,draw(t,e,n){for(const i of[8,e-16])pe(t,[i,14,i+8,14,i+8,n-4,i,n-4],mt);pe(t,[2,6,e-2,6,e-6,24,6,24],"#a8323a"),pe(t,[16,24,28,24,24,80,16,90],"#8e2a31"),pe(t,[e-28,24,e-16,24,e-16,90,e-24,80],"#8e2a31"),pe(t,[14,96,e-14,96,e-14,118,14,118],gn),pe(t,[16,86,e-16,86,e-16,100,16,100],"#efe8da"),pe(t,[44,84,e-16,84,e-16,102,44,102],"#a8323a"),Xe(t,30,88,12,7,"#ffffff")}});function Bm(t){return(e,n,i)=>{pe(e,[n/2-22,4,n/2+22,4,n/2+26,60,n/2-26,60],"#8d867a"),pe(e,[6,60,n-6,60,n-6,i-2,6,i-2],"#8d867a");for(let r=0;r<5;r++)for(let s=0;s<5;s++){const o=10+s*24+(r%2?12:0),a=64+r*15;o+20>n-8||a+12>i-2||pe(e,[o,a,o+20,a,o+20,a+12,o,a+12],["#a39c8f","#968f83","#aaa395"][(r+s)%3])}pe(e,[2,54,n-2,54,n-2,64,2,64],"#a39c8f"),pe(e,[n/2-30,i-2,n/2-30,i-46,n/2,i-58,n/2+30,i-46,n/2+30,i-2],"#2a2420"),Xe(e,n/2,i-8,24,6,t?"#ff9a3a":"#4a443d"),Ve(e,[n/2-16,i-10,n/2+14,i-14],"#6b4a2e",6),Ve(e,[n/2-12,i-15,n/2+16,i-8],"#5e3f26",6)}}Ue("fireplace",{w:140,h:150,draw:Bm(!0)});Ue("fireplace_out",{w:140,h:150,draw:Bm(!1)});function zm(t){return(e,n,i)=>{const r=n/2,s=[[r-20,34],[r,26],[r+20,34]];if(!t){Xe(e,r,i-6,16,5,"#b8733f"),Ve(e,[r,i-6,r,46],"#c47a3f",5),Ve(e,[r-20,46,r-20,50,r+20,50,r+20,46],"#c47a3f",4);for(const[o,a]of s)pe(e,[o-4,a,o+4,a,o+4,a+14,o-4,a+14],"#f2ead6")}for(const[o,a]of s)Fm(e,o,a,5)}}Ue("candelabra",{w:60,h:110,draw:zm(!1)});Ue("candelabra_glow",{w:60,h:110,draw:zm(!0)});Im("candelabra_glow");function Hm(t){return(e,n)=>{const i=n/2;t||(Ve(e,[i-10,70,i,62,i+10,70],"#3a3530",4),Ve(e,[i,40,i,78],"#6b4a2e",7),Xe(e,i,40,7,6,"#4a3220")),Fm(e,i,38,9)}}Ue("wall_torch",{w:40,h:120,draw:Hm(!1)});Ue("wall_torch_glow",{w:40,h:120,draw:Hm(!0)});Im("wall_torch_glow");const Mi="#8d867a",Er="#a8a194",ac="#6e685f",Fa="#4b5058",Ba="#7b828c",mo="#33373d";Ue("anvil",{w:150,h:120,draw(t,e,n){pe(t,[44,n-2,48,66,102,66,106,n-2],mt),Xe(t,75,66,28,8,"#b48a58");for(const i of[56,74,92])Ve(t,[i,72,i+2,n-6],"#5e3f26",2);pe(t,[58,62,62,48,90,48,94,62],mo),pe(t,[20,30,116,30,112,50,50,50,32,42],Fa),pe(t,[116,30,132,32,128,44,112,50],Fa),pe(t,[20,30,116,30,114,35,26,35],Ba),Ve(t,[118,84,136,n-6],gn,6),pe(t,[108,74,128,72,130,84,110,86],mo)}});Ue("loom",{w:160,h:150,draw(t,e,n){for(const i of[18,e-28])pe(t,[i,10,i+10,10,i+10,n-2,i,n-2],mt);pe(t,[10,10,e-10,10,e-10,22,10,22],gn),pe(t,[24,96,e-24,96,e-24,112,24,112],gn),pe(t,[30,70,e-30,70,e-30,96,30,96],"#d9c7a0");for(let i=74;i<96;i+=5)Ve(t,[30,i,e-30,i],"#c2ad84",1.5);for(let i=34;i<e-30;i+=6)Ve(t,[i,22,i,70],"#efe3c6",1.5);pe(t,[28,54,e-28,54,e-28,60,28,60],lu),pe(t,[24,118,e-24,118,e-24,128,24,128],mt)}});Ue("tannery",{w:170,h:140,draw(t,e,n){for(const i of[14,92])Ve(t,[i,n-2,i+6,16],mt,7);Ve(t,[10,22,100,22],gn,7),pe(t,[24,28,88,28,92,50,84,82,56,92,28,82,20,50],"#b07a4a"),pe(t,[34,36,78,36,80,50,74,74,54,80,36,74,30,50],"#c48c58");for(const[i,r]of[[24,28],[88,28],[20,50],[92,50]])Ve(t,[i,r,i+(i<50?-6:6),r-6],"#d9c7a0",2);pe(t,[104,84,164,84,158,n-4,110,n-4],"#8a6238");for(const i of[96,120])Ve(t,[106,i,162,i],mo,4);Xe(t,134,84,30,8,"#5e3f26"),Xe(t,134,84,24,5,"#7a5a34")}});Ue("mason_table",{w:160,h:130,draw(t,e,n){for(const i of[18,e-30])pe(t,[i,70,i+12,70,i+12,n-2,i,n-2],mt);pe(t,[8,60,e-8,60,e-4,76,4,76],gn),pe(t,[24,30,78,26,82,60,22,60],Mi),pe(t,[24,30,78,26,76,34,26,36],Er),Ve(t,[54,30,50,58],ac,2);for(let i=0;i<3;i++)for(let r=0;r<2-(i===2?1:0);r++){const s=96+r*26+(i%2?13:0),o=46-i*14;pe(t,[s,o,s+24,o,s+24,o+13,s,o+13],["#a39c8f","#968f83","#aaa395"][(i+r)%3])}Ve(t,[36,18,50,2],Ba,4),Ve(t,[64,12,86,4],gn,5),pe(t,[56,4,66,2,70,18,60,20],mt)}});Ue("armor_stand",{w:110,h:140,draw(t,e,n){const i=e/2;Xe(t,i,n-8,30,8,mt),Ve(t,[i,n-8,i,70],gn,8),Xe(t,i,92,42,30,Fa),Xe(t,i-10,84,22,14,Ba),pe(t,[i-42,96,i+42,96,i+40,104,i-40,104],"#7a5232");for(const r of[-28,0,28])Xe(t,i+r,100,3,3,"#d8b237");Xe(t,i,52,30,26,Fa),pe(t,[i-30,52,i+30,52,i+30,62,i-30,62],mo),Xe(t,i-10,42,12,8,Ba),pe(t,[i-3,52,i+3,52,i+2,70,i-2,70],mo),pe(t,[i-4,28,i+4,28,i+8,4,i-8,6],"#a8323a")}});Ue("item_cloth",{w:64,h:64,draw(t){pe(t,[8,22,50,14,58,42,14,52],"#e2d2ab");for(let e=0;e<6;e++)Ve(t,[12+e*7,20-e*1.2,18+e*7,50-e*1.5],"#cbb88e",1.5);pe(t,[14,52,58,42,58,48,16,58],"#c9b58a")}});Ue("item_leather",{w:64,h:64,draw(t){pe(t,[10,18,26,10,40,14,56,10,54,30,58,48,40,54,26,58,8,50,12,32],"#a86f3f"),pe(t,[18,22,30,16,42,20,48,30,46,44,30,48,18,42],"#bd8350")}});Ue("item_stone_brick",{w:64,h:64,draw(t){pe(t,[6,30,40,24,58,32,24,40],Er),pe(t,[6,30,24,40,24,56,6,46],ac),pe(t,[24,40,58,32,58,48,24,56],Mi),Ve(t,[30,46,52,41],"#7d776d",2)}});function cc(t,e,n,i){const r=i?"#4a3220":"#6b4a2e",s=i?"#5e4129":"#86603c";pe(t,[4,n-4,12,n-22,e-12,n-22,e-4,n-4],r);for(let o=0;o<4;o++){const a=n-20+o*4.5;Ve(t,[14+o*2,a,e-14-o*2,a],s,3)}if(i)for(const o of[24,52,80])Xe(t,o,n-12,5,2,"rgba(160,200,230,0.5)")}function Ro(t,e){return(n,i,r)=>{n.save(),n.translate(0,r-30),cc(n,i,30,e),n.restore();const s=r-14,o=t===3?["#d9b24a","#c9a03c","#e3c25e"]:["#6f9a44","#5f8a3a","#7fae4f"],a=t===1?14:t===2?40:58;for(let c=0;c<9;c++){const l=16+c*((i-32)/8),f=c*5%3-1,u=s-a+c*7%3*4;Ve(n,[l,s,l+f*4,u],o[c%3],t===1?3:2.5),t>=2&&Ve(n,[l,s-a*.4,l-6,s-a*.55],o[(c+1)%3],2),t===3&&Xe(n,l+f*4,u-6,3.5,9,"#e8c766")}}}Ue("farmland",{w:110,h:30,draw:(t,e,n)=>cc(t,e,n,!1)});Ue("farmland_wet",{w:110,h:30,draw:(t,e,n)=>cc(t,e,n,!0)});Ue("wheat_1",{w:110,h:46,draw:Ro(1,!1)});Ue("wheat_1_wet",{w:110,h:46,draw:Ro(1,!0)});Ue("wheat_2",{w:110,h:70,draw:Ro(2,!1)});Ue("wheat_2_wet",{w:110,h:70,draw:Ro(2,!0)});Ue("wheat_ripe",{w:110,h:96,draw:Ro(3,!1)});Ue("wheat_stubble",{w:110,h:34,draw(t,e,n){cc(t,e,n,!1);for(let i=0;i<9;i++)Ve(t,[16+i*((e-32)/8),n-12,16+i*((e-32)/8),n-22],"#c9a03c",2.5)}});Ue("item_hoe",{w:64,h:64,draw(t){Ve(t,[16,58,44,10],mt,7),Ve(t,[18,54,42,14],"#8a6238",3),pe(t,[36,8,58,14,56,22,40,18],Mi),pe(t,[36,8,58,14,57,17,38,12],Er),Ve(t,[40,12,46,18],"#b48a58",4)}});Ue("item_wheat_seeds",{w:64,h:64,draw(t){for(const[e,n]of[[22,30],[34,24],[44,34],[28,42],[40,46],[18,44],[50,24]])Xe(t,e,n,4.5,7,"#d9b24a")}});Ue("item_wheat",{w:64,h:64,draw(t){for(const e of[14,32,50]){Ve(t,[32,60,e,16],"#c9a03c",3);for(let n=0;n<4;n++)Xe(t,e+(32-e)*.08*n,14+n*6,4,6,"#e3c25e")}Ve(t,[24,44,40,44],"#a8323a",4)}});function Vm(t){return e=>{e.strokeStyle="#3a3530",e.lineWidth=3,e.beginPath(),e.arc(32,26,18,Math.PI,0),e.stroke(),pe(e,[12,24,52,24,46,58,18,58],"#9a6a3c");for(const n of[32,50])Ve(e,[13,n,51,n],"#6e685f",4);Xe(e,32,24,20,6,t?"#5b9bd5":"#5e3f26"),t&&Xe(e,26,23,7,2,"#a8d4f5")}}Ue("item_bucket",{w:64,h:64,draw:Vm(!1)});Ue("item_water_bucket",{w:64,h:64,draw:Vm(!0)});Ue("well",{w:160,h:170,draw(t,e,n){const i=e/2;for(const r of[i-52,i+44])pe(t,[r,40,r+8,40,r+8,n-40,r,n-40],mt);pe(t,[i-66,44,i,6,i+66,44,i+58,50,i,18,i-58,50],"#a9512f"),Ve(t,[i-52,64,i+52,64],gn,6),Ve(t,[i,64,i,96],"#c9b58a",2),pe(t,[i-8,96,i+8,96,i+6,110,i-6,110],"#9a6a3c"),pe(t,[i-62,n-50,i+62,n-50,i+62,n-4,i-62,n-4],Mi);for(let r=0;r<3;r++)for(let s=0;s<5;s++){const o=i-60+s*25+(r%2?12:0),a=n-48+r*14;o+22>i+62||pe(t,[o,a,o+22,a,o+22,a+11,o,a+11],["#a39c8f","#968f83","#aaa395"][(r+s)%3])}Xe(t,i,n-50,62,10,Er),Xe(t,i,n-50,50,6,"#2b3a48")}});Ue("scarecrow",{w:100,h:160,draw(t,e,n){const i=e/2;Ve(t,[i,n-2,i,30],mt,7),Ve(t,[8,62,e-8,62],mt,6),pe(t,[i-26,52,i+26,52,i+22,112,i-22,112],"#7a6aa0"),pe(t,[i+4,70,i+18,70,i+18,84,i+4,84],"#c98b4a");for(const r of[-1,1])Ve(t,[i+r*26,60,i+r*44,70],"#d9b24a",4);Xe(t,i,38,17,17,"#e2c98f"),Xe(t,i-6,36,2.5,2.5,"#2a2420"),Xe(t,i+6,36,2.5,2.5,"#2a2420"),Ve(t,[i-6,45,i+6,45],"#2a2420",2),pe(t,[i-30,26,i+30,26,i+14,20,i+8,4,i-8,4,i-14,20],"#a8843f")}});Ue("wheelbarrow",{w:130,h:90,draw(t,e,n){Ve(t,[70,50,122,30],mt,5),Ve(t,[70,58,124,40],mt,5),pe(t,[14,30,92,30,84,60,26,60],"#a4784a"),pe(t,[14,30,92,30,90,36,16,36],"#c09060"),Ve(t,[86,60,92,n-4],mt,5),Xe(t,30,n-18,15,15,mt),Xe(t,30,n-18,6,6,"#6e685f")}});Ue("market_stall",{w:150,h:160,draw(t,e,n){for(const i of[10,e-18])pe(t,[i,30,i+8,30,i+8,n-2,i,n-2],mt);for(let i=0;i<7;i++)pe(t,[4+i*20.3,18,24.3+i*20.3,18,24.3+i*20.3,46,4+i*20.3,46],i%2?"#f1ead8":"#b8343c");for(let i=0;i<7;i++)Xe(t,14+i*20.3,46,10,6,i%2?"#f1ead8":"#b8343c");pe(t,[12,96,e-12,96,e-12,n-4,12,n-4],"#a4784a"),pe(t,[6,90,e-6,90,e-6,100,6,100],gn);for(const[i,r]of[[40,"#c94a3a"],[60,"#e3c25e"],[86,"#6f9a44"],[108,"#c94a3a"]])Xe(t,i,84,9,8,r)}});Ue("statue",{w:120,h:170,draw(t,e,n){const i=e/2;pe(t,[i-40,n-4,i-40,n-44,i+40,n-44,i+40,n-4],ac),pe(t,[i-46,n-44,i+46,n-44,i+42,n-54,i-42,n-54],Mi),Xe(t,i,n-92,40,38,"#a8a194"),Xe(t,i-14,n-106,14,10,"#bdb6a8"),Xe(t,i-12,n-92,5,7,"#6e685f"),Xe(t,i+12,n-92,5,7,"#6e685f"),pe(t,[i-20,n-128,i-14,n-146,i-4,n-132,i+4,n-150,i+12,n-132,i+20,n-146,i+22,n-126],"#bdb6a8")}});Ue("fountain",{w:200,h:150,draw(t,e,n){const i=e/2;Xe(t,i,n-26,92,24,ac),pe(t,[i-92,n-26,i-88,n-48,i+88,n-48,i+92,n-26],Mi),Xe(t,i,n-48,88,20,Er),Xe(t,i,n-48,76,14,"#4f8fc0"),Xe(t,i-20,n-52,30,5,"#8cc4ea"),pe(t,[i-8,n-50,i+8,n-50,i+6,n-100,i-6,n-100],Mi),Xe(t,i,n-100,26,8,Er),Xe(t,i,n-100,20,5,"#4f8fc0"),Ve(t,[i,n-104,i,n-134],"#bfe2f7",5),t.strokeStyle="#9fd0f0",t.lineWidth=3;for(const r of[-1,1])t.beginPath(),t.moveTo(i,n-132),t.quadraticCurveTo(i+r*30,n-140,i+r*40,n-58),t.stroke()}});for(const t of cu)for(const e of Ky)Ue(ls(t,e),{w:90,h:180,draw(n,i,r){const[s,o]=Zy(e),a=i/2;if(Ve(n,[a,r-2,a,8],mt,6),Xe(n,a,8,5,5,"#d8b237"),Ve(n,[a-32,22,a+32,22],gn,5),pe(n,[a-28,24,a+28,24,a+28,104,a,120,a-28,104],s),pe(n,[a-28,24,a+28,24,a+28,30,a-28,30],o),Ve(n,[a-28,104,a,120,a+28,104],o,4),t==="cross")pe(n,[a-5,34,a+5,34,a+5,106,a-5,106],o),pe(n,[a-24,58,a+24,58,a+24,68,a-24,68],o);else if(t==="slime")pe(n,[a-16,84,a-16,68,a-12,56,a,50,a+12,56,a+16,68,a+16,84],o),Xe(n,a-6,68,3,4,s),Xe(n,a+6,68,3,4,s);else if(t==="star"){const c=[];for(let l=0;l<10;l++){const f=-Math.PI/2+l*Math.PI/5,u=l%2?8:19;c.push(a+Math.cos(f)*u,68+Math.sin(f)*u)}pe(n,c,o)}}});Ue("tower",{w:110,h:150,draw(t,e,n){pe(t,[14,36,e-14,36,e-14,n-2,14,n-2],Mi);for(let i=0;i<6;i++)for(let r=0;r<4;r++){const s=16+r*22+(i%2?11:0),o=42+i*18;s+19>e-14||pe(t,[s,o,s+19,o,s+19,o+15,s,o+15],["#a39c8f","#968f83","#aaa395"][(i+r)%3])}pe(t,[8,28,e-8,28,e-8,38,8,38],Er);for(const i of[8,46,e-32])pe(t,[i,6,i+24,6,i+24,30,i,30],Mi);pe(t,[e/2-3,66,e/2+3,66,e/2+3,92,e/2-3,92],"#2a2420")}});const yr="#1e150e";function He(t,e,n,i,r,s){t.fillStyle=s,t.beginPath(),t.ellipse(e,n,i,r,0,0,Math.PI*2),t.fill()}function rt(t,e,n,i){t.strokeStyle=n,t.lineWidth=i,t.lineCap="round",t.lineJoin="round",t.beginPath(),t.moveTo(e[0],e[1]);for(let r=2;r<e.length;r+=2)t.lineTo(e[r],e[r+1]);t.stroke()}function za(t,e,n,i,r,s=!1){s&&He(t,e,n,32*i,28*i,"#d9a640"),He(t,e,n,30*i,26*i,s?"#f6dcc0":"#f0d2b0"),s||He(t,e+8*i,n+6*i,18*i,16*i,"#e6c09c");for(const o of[-1,1])He(t,e+o*12*i,n-5*i,6*i,4.5*i,r),rt(t,[e+o*19*i,n-13*i,e+o*6*i,n-14*i],"#5a3a22",3*i),He(t,e+o*20*i,n+6*i,5*i,3*i,"#e88a8a");rt(t,[e,n-2*i,e+3*i,n+6*i,e-1*i,n+7*i],"#b48a68",2.5*i),t.fillStyle="#5a3a22";for(const o of[-1,1])t.beginPath(),t.ellipse(e+o*8*i,n+12*i,9*i,3.5*i,o*.25,0,Math.PI*2),t.fill(),He(t,e+o*17*i,n+9*i,3*i,3*i,"#5a3a22");rt(t,[e-30*i,n-4*i,e-38*i,n-2*i],"#c9b38a",2*i),rt(t,[e+30*i,n-4*i,e+38*i,n-2*i],"#c9b38a",2*i)}for(const t of[!1,!0])Ue(t?"vs_masked_painted":"vs_masked",{w:120,h:112,draw(e,n,i){Ma(e,n,i,!1),za(e,n/2,i-52,1,yr,t);for(const r of[-1,1])He(e,n/2+r*12-1.5,i-59,1.8,1.8,"#fff")}}),Ue(t?"item_painted_mask":"item_crude_mask",{w:90,h:70,draw(e,n,i){za(e,n/2,i-34,1.1,"#3b2a1e",t)}});const xh="#f0c9a0",bh="#4b95ec",LM="#2f6fcc",Ha={servant:{body:"#8a6a48",trim:"#6b4f33",legs:"#4a3a2a",hat:(t,e,n)=>{He(t,e,n+4,17,8,"#6b4f33")}},cook:{body:"#f2efe6",trim:"#c9c3b2",legs:"#5a4a3a",apron:!0,hat:(t,e,n)=>{He(t,e,n-10,15,14,"#ffffff"),He(t,e-9,n-4,8,8,"#ffffff"),He(t,e+9,n-4,8,8,"#ffffff"),t.fillStyle="#ece7da",t.fillRect(e-14,n-2,28,9)}},noble:{body:"#6e3c8c",trim:"#e0b84a",legs:"#3a2440",cloak:"#a8344a",hat:(t,e,n)=>{He(t,e,n+2,22,7,"#2e1f38"),He(t,e,n-4,14,9,"#2e1f38"),rt(t,[e+6,n-8,e+24,n-24],"#f3e6c0",4)}},guard:{body:"#8d939a",trim:"#5f666e",legs:"#3d4248",hat:(t,e,n)=>{t.fillStyle="#7d848b",t.beginPath(),t.ellipse(e,n+8,17,15,0,Math.PI,2*Math.PI),t.fill(),t.fillRect(e-18,n+6,36,5),rt(t,[e,n-8,e,n+6],"#5f666e",3)}},hunter:{body:"#3f5a36",trim:"#2c3f26",legs:"#2a2a2a",cloak:"#26341f",hat:(t,e,n)=>{t.fillStyle="#26341f",t.beginPath(),t.moveTo(e-20,n+22),t.quadraticCurveTo(e-20,n-10,e+4,n-12),t.quadraticCurveTo(e+22,n-6,e+20,n+22),t.closePath(),t.fill()}}};function mf(t,e,n,i,r,s){var f;const o=e/2,a=n-4,c=r==="skin"?xh:bh;i.cloak&&(t.fillStyle=i.cloak,t.beginPath(),t.moveTo(o-24,70),t.lineTo(o+24,70),t.lineTo(o+30,a-18),t.lineTo(o-30,a-18),t.closePath(),t.fill());for(const u of[-1,1])rt(t,[o+u*9,a-40,o+u*10,a-8],i.legs,11),He(t,o+u*12,a-5,9,5,"#2b2118");t.fillStyle=i.body,t.beginPath(),t.moveTo(o-20,66),t.lineTo(o+20,66),t.lineTo(o+27,a-34),t.lineTo(o-27,a-34),t.closePath(),t.fill(),t.fillStyle=i.trim,t.fillRect(o-27,a-40,54,7),t.fillRect(o-3,68,6,a-108),i.apron&&(t.fillStyle="#ffffff",t.fillRect(o-15,86,30,a-122),rt(t,[o-15,86,o-10,70],"#e0dccf",3),rt(t,[o+15,86,o+10,70],"#e0dccf",3));for(const u of[-1,1])rt(t,[o+u*19,72,o+u*27,108],i.body,10),He(t,o+u*28,113,6.5,6.5,c);const l=46;if(r==="skin"){He(t,o,l,17,19,xh);for(const u of[-1,1])He(t,o+u*6,l-2,2.6,3,yr);He(t,o+9,l+6,4,2.5,"#e8a090"),He(t,o-9,l+6,4,2.5,"#e8a090"),rt(t,[o-4,l+9,o+4,l+9],"#8a5a40",2)}else if(He(t,o,l+2,21,21,bh),He(t,o+6,l+8,13,11,LM),He(t,o-9,l-8,5,3,"#bfe0ff"),r==="jelly"){for(const u of[-1,1])He(t,o+u*7,l,4,5.5,yr);He(t,o-8,l-2,1.6,1.8,"#fff"),He(t,o+6,l-2,1.6,1.8,"#fff")}else za(t,o,l+2,.62,yr,r==="painted");(f=i.hat)==null||f.call(i,t,o,l-20),s==null||s(t,o)}for(const t of["servant","cook","noble","guard"]){Ue(`vs_${t}`,{w:100,h:170,draw:(e,n,i)=>mf(e,n,i,Ha[t],"skin")});for(const e of["jelly","crude","painted"])Ue(`vs_${t}_${e}`,{w:100,h:170,draw:(n,i,r)=>mf(n,i,r,Ha[t],e)})}Ue("vs_hunter",{w:110,h:180,draw(t,e,n){mf(t,e,n-6,Ha.hunter,"skin",(i,r)=>{rt(i,[r+30,116,r+40,56],"#6b4a2e",6),He(i,r+41,50,9,12,"#f0a030"),He(i,r+41,54,5,7,"#fff0a0")})}});const rl=64;function Cs(t,e){Ue(t,{w:rl,h:rl,draw:n=>e(n,rl/2)})}const ca=["#e8453c","#3f7fe0","#f2c43a"];["red","blue","yellow"].forEach((t,e)=>Cs(`item_key_${t}`,(n,i)=>{n.strokeStyle=ca[e],n.lineWidth=6,n.beginPath(),n.arc(i-12,i,10,0,Math.PI*2),n.stroke(),rt(n,[i-2,i,i+22,i],ca[e],6),rt(n,[i+14,i,i+14,i+9],ca[e],5),rt(n,[i+21,i,i+21,i+8],ca[e],5)}));Cs("item_crown",(t,e)=>{t.fillStyle="#e8c040",t.beginPath(),t.moveTo(e-22,e+14),t.lineTo(e-24,e-12),t.lineTo(e-11,e+2),t.lineTo(e,e-18),t.lineTo(e+11,e+2),t.lineTo(e+24,e-12),t.lineTo(e+22,e+14),t.closePath(),t.fill(),He(t,e,e+6,4,4,"#c8344a"),He(t,e-13,e+8,3,3,"#3a7fd0"),He(t,e+13,e+8,3,3,"#3a9a50")});Cs("item_sceptre",(t,e)=>{rt(t,[e-18,e+22,e+12,e-10],"#c9a040",6),He(t,e+15,e-14,9,9,"#c8344a"),He(t,e+12,e-17,3,3,"#ffd0d8")});Cs("item_seal",(t,e)=>{He(t,e,e+6,18,12,"#b8343c"),He(t,e,e+4,11,7,"#d4484e"),rt(t,[e,e-4,e,e-22],"#6b4a2e",7),He(t,e,e-22,6,5,"#6b4a2e")});Cs("item_lockpick",(t,e)=>{rt(t,[e-20,e+16,e+10,e-10],"#7a5434",6),rt(t,[e+10,e-10,e+20,e-14,e+22,e-6],"#8d867a",5)});Cs("item_bait",(t,e)=>{He(t,e,e+12,22,8,"#e0e0e8"),t.fillStyle="#f0c060",t.beginPath(),t.moveTo(e-16,e+10),t.lineTo(e-12,e-10),t.quadraticCurveTo(e,e-18,e+12,e-10),t.lineTo(e+16,e+10),t.closePath(),t.fill(),t.fillStyle="#7a3a1a",t.beginPath(),t.ellipse(e,e-11,13,5,0,0,Math.PI*2),t.fill(),He(t,e,e-18,4,4,"#d4343c")});Ue("vs_throne",{w:120,h:170,draw(t,e,n){const i=e/2;t.fillStyle="#c9a040",t.fillRect(i-34,20,68,n-50),t.fillStyle="#a8344a",t.fillRect(i-24,32,48,n-80),He(t,i,18,16,14,"#e8c040"),He(t,i,14,6,6,"#c8344a"),t.fillStyle="#c9a040",t.fillRect(i-46,n-70,92,22),t.fillStyle="#a8344a",t.fillRect(i-40,n-76,80,10);for(const r of[-1,1])t.fillRect(i+r*38-5,n-50,10,46);t.fillStyle="#c9a040";for(const r of[-1,1])t.fillRect(i+r*38-5,n-50,10,46)}});Ue("vs_bell",{w:100,h:150,draw(t,e,n){const i=e/2;for(const r of[-1,1])rt(t,[i+r*32,n-4,i+r*26,18],"#6b4a2e",8);rt(t,[i-34,20,i+34,20],"#5b3b22",9),t.fillStyle="#c9a040",t.beginPath(),t.moveTo(i-8,26),t.quadraticCurveTo(i-22,30,i-26,76),t.lineTo(i+26,76),t.quadraticCurveTo(i+22,30,i+8,26),t.closePath(),t.fill(),He(t,i,78,6,5,"#8a6a20"),rt(t,[i+14,30,i+20,70],"#e8d080",3)}});["guard","cook","noble"].forEach(t=>Ue(`vs_rack_${t}`,{w:100,h:150,draw(e,n,i){var o;const r=n/2,s=Ha[t];rt(e,[r,i-6,r,14],"#6b4a2e",6),rt(e,[r-22,i-4,r+22,i-4],"#5b3b22",7),rt(e,[r-24,22,r+24,22],"#6b4a2e",5),e.fillStyle=s.body,e.beginPath(),e.moveTo(r-18,28),e.lineTo(r+18,28),e.lineTo(r+26,96),e.lineTo(r-26,96),e.closePath(),e.fill(),e.fillStyle=s.trim,e.fillRect(r-26,90,52,6),s.apron&&(e.fillStyle="#ffffff",e.fillRect(r-13,44,26,46)),(o=s.hat)==null||o.call(s,e,r,-4)}}));Ue("vs_torch",{w:40,h:110,draw(t,e,n){rt(t,[e/2,n-4,e/2,26],"#6b4a2e",7),t.fillStyle="#3a3330",t.fillRect(e/2-9,18,18,12)}});Ue("vs_goo",{w:60,h:24,draw(t,e,n){He(t,e/2,n/2,26,8,"#7fc0ff"),He(t,e/2+8,n/2+2,10,4,"#4b95ec")}});function Gm(t,e,n,i,r,s){const o=e/2,a=n-12;He(t,o,a,54,13,i),He(t,o+22,a+3,22,8,r),He(t,o-30,a+4,12,6,i),He(t,o-18,a-4,10,3,"#bfe0ff");for(const c of[-11,11])s?(rt(t,[o+c-5,a-12,o+c+5,a-4],yr,3.5),rt(t,[o+c+5,a-12,o+c-5,a-4],yr,3.5)):(He(t,o+c,a-9,6,8,yr),He(t,o+c-2,a-12,2.4,2.6,"#fff"))}Ue("vs_puddle",{w:120,h:50,draw:(t,e,n)=>Gm(t,e,n,"#4b95ec","#2f6fcc",!1)});Ue("vs_ghost",{w:120,h:50,draw:(t,e,n)=>Gm(t,e,n,"#b9c8d8","#9aaabb",!0)});const sl={x:.43,y:1.55};Ue("vs_cage",{w:150,h:190,draw(t,e,n){const i=e/2-10,r=40,s=n-18;rt(t,[e-18,n-4,e-18,34],"#5b3b22",7),t.fillStyle="#3a3330",t.beginPath(),t.moveTo(e-32,34),t.lineTo(e-4,34),t.lineTo(e-12,46),t.lineTo(e-24,46),t.closePath(),t.fill(),He(t,i,s,54,12,"#8d867a"),He(t,i,s-4,50,9,"#a39c8f"),t.strokeStyle="#3a3330",t.lineWidth=6,t.beginPath(),t.ellipse(i,r+22,46,22,0,Math.PI,2*Math.PI),t.stroke();for(let o=-3;o<=3;o++){const a=i+o*14,c=r+22-Math.sqrt(Math.max(0,1-(o*14/46)**2))*22;rt(t,[a,c,a,s-6],o%2?"#4a4440":"#3a3330",5)}rt(t,[i-46,r+22,i+46,r+22],"#3a3330",6),rt(t,[i-48,s-10,i+48,s-10],"#3a3330",7),rt(t,[i,r-2,i,r-16],"#3a3330",5),He(t,i,r-18,6,6,"#3a3330")}});const Si=20,DM=300,Et=t=>Math.round(t*Si),jt=8,UM=[1e3,707,0,-707,-1e3,-707,0,707,0],NM=[0,707,1e3,707,0,-707,-1e3,-707,0],lc=t=>Math.round(t*1e3/Si),kM=lc(4.5),OM=lc(4),FM=lc(6),BM=lc(1.6),li=280,Mt=0,vt=1,It=2,_f=3,mn=0,us=1,Sa=2,zM=1,gf=2,HM=Et(15),vf=14,Wm=[10,20,30,60],yh=1,VM=2,ol=3,GM=4,hn=5,Mr=6,wa=7,Mh=8,Xm=9,la=10,WM=13,XM=14,$M=15,_o=[WM,XM,$M],fu=3,so=[{out:hn,need:[[yh,1],[VM,1],[ol,1]]},{out:Mr,need:[[hn,1],[ol,2]]},{out:wa,need:[[GM,1],[yh,1]]},{out:Xm,need:[[ol,2]]}],uu=["slippery","deep_pocket","cool","discreet","quick","cheeky","dry_goo","locksmith"],du=["nose","torchbearer","strong_arm","lungs","bell_ringer","watchman"],qM=Et(1.5),YM=Et(3),jM=Et(2),KM=Et(1),al=1800,qr=1300,fa=1600,ds=Et(10),ZM=Et(30),xf=4*ds,JM=Et(3),hu=3,Sh=Et(20),QM=3e3,Zs=1e3,wh=7,eS=3,Ea=1e3,$m=Et(5),tS=Et(6),cl=Et(30),nS=10,bf=Et(5),iS=1500,Eh=2,rS=Et(3),sS=Et(20),Th=Et(60),oS=Et(60),aS=Et(10),ll=1e3,fl=2e3,di=0,In=1,Hn={$:"UInt",size:32},lr={$:"Struct",fields:{pid:Hn}},cS={$:"Union",variants:{join:{$:"Struct",fields:{pid:Hn,name:{$:"String"}}},look:{$:"Struct",fields:{pid:Hn,s:{$:"String"}}},team:{$:"Struct",fields:{pid:Hn,r:{$:"UInt",size:2}}},start:{$:"Struct",fields:{pid:Hn,mins:{$:"UInt",size:8}}},lobby:lr,leave:lr,here:lr,door:lr,act:lr,melt:lr,torch:lr,dir:{$:"Struct",fields:{pid:Hn,d:{$:"UInt",size:4}}},run:{$:"Struct",fields:{pid:Hn,on:{$:"UInt",size:1}}},item:{$:"Struct",fields:{pid:Hn,slot:{$:"UInt",size:2}}},drop:{$:"Struct",fields:{pid:Hn,slot:{$:"UInt",size:2}}},craft:{$:"Struct",fields:{pid:Hn,r:{$:"UInt",size:3}}},role:{$:"Struct",fields:{pid:Hn,r:{$:"UInt",size:2}}}}};function jn(...t){let e=2654435769;for(const n of t)e=Math.imul(e^(n|0),2246822507),e^=e>>>13,e=Math.imul(e,3266489909),e^=e>>>16;return e>>>0}function qm(t){return{tick:0,players:{},doors:t.doors.map(()=>0),locks:t.doors.map(e=>e.lock),items:[],spots:[],torches:[],trail:[],alerts:[],npcs:[],delivered:0,bellUntil:0,phase:mn,started:0,length:0,winner:0,ended:0,order:[]}}const Ni=(t,e)=>t.role!==It&&!t.by&&t.cage<0&&t.hp>0&&e>=t.reformEnd&&e>=t.stunUntil,vi=t=>t.order[0]??0,ul=(t,e)=>Object.values(t.players).filter(n=>n.role===e).length,zi=(t,e,n,i)=>(t-n)*(t-n)+(e-i)*(e-i),Kn=(t,e,n,i,r)=>zi(t,e,n,i)<=r*r,Wt=(t,e)=>t.perks.some(n=>(t.role===vt?du:uu)[n]===e),is=t=>hu+(Wt(t,"torchbearer")?1:0),yf=t=>Wt(t,"lungs")?bf*3>>1:bf,Ym=t=>t.phase===us&&t.tick>=t.started+Math.floor(t.length*5/6),lS=t=>t.phase===us?Math.max(0,t.started+t.length-t.tick):0;function fS(t){return t.replace(/[\u0000-\u001f]/g,"").trim().slice(0,vf)||"Slime"}function Ah(t,e){return{name:t,look:"",seen:e,x:0,z:0,d:jt,role:Mt,act:-1,actStart:0,actEnd:0,form:di,reformEnd:0,mask:0,outfit:0,bag:[0,0,0],melt:0,sus:0,trailUntil:0,run:0,stam:bf,held:0,charges:hu,nextCharge:0,bellReady:0,stunUntil:0,by:0,cage:-1,hp:xf,burnTo:xf,nextBurn:0,perks:[],used:0}}const uS=t=>t.bag.filter(e=>e).length,ua=(t,e)=>t.bag.includes(e);function da(t,e){const n=t.indexOf(0);return n<0?null:t.map((i,r)=>r===n?e:i)}function dl(t,e){const n=t.indexOf(e);return n<0?t:t.map((i,r)=>r===n?0:i)}function dS(t){const e=t.size;function n(y,M,x,S=!1){const g=li;for(const[v,w]of[[-g,-g],[g,-g],[-g,g],[g,g]]){const C=Math.floor((M+v)/1e3),L=Math.floor((x+w)/1e3);if(C<0||L<0||C>=e||L>=e)return!0;const k=L*e+C;if(t.solid[k])return!0;const I=t.doorAt[k];if(I&&!y.doors[I-1]&&!S)return!0}return!1}function i(y,M,x){for(const S in y.players){const g=y.players[S];if(g.role!==It&&g.x+li>M*1e3&&g.x-li<M*1e3+1e3&&g.z+li>x*1e3&&g.z-li<x*1e3+1e3)return!0}return!1}function r(y,M){let x=qr*qr+1;const S=(g,v)=>x=Math.min(x,zi(M.x,M.z,g,v));if(M.role===vt){for(const g in y.players){const v=y.players[g];v.role===Mt&&!v.by&&v.cage<0&&v.hp>0&&S(v.x,v.z)}for(const g of y.npcs)S(g.x,g.z);S(t.bell.x,t.bell.z)}else{for(let g=0;g<y.items.length;g+=3)S(y.items[g+1],y.items[g+2]);for(let g=0;g<t.spots.length;g+=3)y.spots[g/3]||S(t.spots[g+1],t.spots[g+2]);S(t.throne.x,t.throne.z),S(t.well.x,t.well.z);for(const g of t.racks)S(g.x,g.z);for(const g of t.cages)S(g.x,g.z)}return x}function s(y){let M=-1,x=al*al+1;return t.doors.forEach((S,g)=>{const v=zi(S.tx*1e3+500,S.tz*1e3+500,y.x,y.z);v<x&&(x=v,M=g)}),M}const o=new globalThis.Map;function a(y){let M=o.get(y);if(M)return M;M=new Int16Array(e*e).fill(-1);const x=[y];M[y]=0;for(let S=0;S<x.length;S++){const g=x[S],v=g%e,w=g/e|0;for(const[C,L]of[[1,0],[-1,0],[0,1],[0,-1]]){const k=v+C,I=w+L;if(k<0||I<0||k>=e||I>=e)continue;const D=I*e+k;M[D]>=0||t.npcSolid[D]||(M[D]=M[g]+1,x.push(D))}}return o.set(y,M),M}function c(y,M,x){for(let S=0;S<y.torches.length;S+=3)if(Kn(M,x,y.torches[S],y.torches[S+1],QM))return!0;for(const S in y.players){const g=y.players[S];if(g.cage>=0&&Kn(M,x,t.cages[g.cage].x,t.cages[g.cage].z,2e3))return!0}return!1}const l=y=>{for(const M in y.players)if(y.players[M].role===vt)return y.players[M]};function f(y){const M=y.tick+1;if(y.phase===mn)for(const ne in y.players)M-y.players[ne].seen>HM&&(y=Rh(y,Number(ne)));let x=y.players,S=y.doors,g=y.locks,v=y.items,w=y.trail,C=y.alerts,L=y.npcs,k=y.spots;const I=(ne,F)=>{x===y.players&&(x={...x}),x[ne]=F},D=y.phase===us,j=l(y),Y=j&&Wt(j,"nose")?cl*2:cl;for(const ne in y.players){let F=x[ne];if(F.role===It)continue;if(F.act>=fl)M>=F.actEnd&&I(ne,F=m(F,F.act-fl));else if(F.act>=ll){const re=F.act-ll,ce=Object.keys(x).find(me=>x[me].cage===re);if(!ce)I(ne,F={...F,act:-1});else if(M>=F.actEnd){const me=x[ce];I(ce,{...me,cage:-1,burnTo:me.hp,x:F.x,z:F.z}),I(ne,F={...F,act:-1})}}else if(F.act>=0){if(S[F.act]||M<y.bellUntil)I(ne,F={...F,act:-1});else if(M>=F.actEnd){const re=F.act;if(S=S.map((ce,me)=>me===re?1:ce),g[re]){const ce=la+g[re]-1;!ua(F,ce)&&ua(F,wa)&&(Wt(F,"locksmith")&&!(F.used&2)?F={...F,used:F.used|2}:F={...F,bag:dl(F.bag,wa)}),g=g.map((me,be)=>be===re?0:me)}I(ne,F={...F,act:-1})}}if(F.cage>=0){if(F.hp>F.burnTo){const re=F.hp-1;I(ne,F=re>0?{...F,hp:re,nextBurn:re===F.burnTo?M+ZM:F.nextBurn}:{...F,hp:0,cage:-1,form:In})}else M>=F.nextBurn&&I(ne,F={...F,burnTo:Math.max(0,F.hp-ds)});continue}if(F.role===vt){const ce=F.run&&(!F.held||Wt(F,"strong_arm"))&&F.d!==jt&&F.stam>0?F.stam-1:M%2?Math.min(yf(F),F.stam+1):F.stam;ce!==F.stam&&I(ne,F={...F,stam:ce}),F.charges<is(F)&&M>=F.nextCharge&&I(ne,F={...F,charges:F.charges+1,nextCharge:M+Sh})}else if(F.hp>0&&!F.by&&D){const re=c(y,F.x,F.z),ce=Wt(F,"cool")?wh-2:wh,me=re?Math.min(Zs,F.melt+ce):Math.max(0,F.melt-(M%2?eS:0)),be=re?M+(Wt(F,"dry_goo")?Et(10):Y):F.trailUntil;if((me!==F.melt||be!==F.trailUntil)&&I(ne,F={...F,melt:me,trailUntil:be}),F.melt>=Zs&&F.form===di){const Ae=u(F,v);v=Ae.items,I(ne,F=Ae.p)}F.trailUntil>M&&F.d!==jt&&M%nS===0&&(w=[...w,F.x,F.z,M])}if(F.role===Mt&&F.cage<0&&!F.by)for(let re=0;re<g.length;re++)g[re]&&F.bag.includes(la+g[re]-1)&&Kn(F.x,F.z,t.doors[re].tx*1e3+500,t.doors[re].tz*1e3+500,iS)&&(g=g.map((ce,me)=>me===re?0:ce));if(F.d===jt||!Ni(F,M))continue;let K;F.role===vt?K=F.run&&(!F.held||Wt(F,"strong_arm"))&&F.stam>0?FM:OM:(K=kM,Wt(F,"quick")&&(K=K*110/100),F.form===In&&(K=K*60/100),F.melt>=Zs/2&&(K=K*80/100),D&&c(y,F.x,F.z)&&(K=K*60/100),K=Math.trunc(K));const X=Math.trunc(UM[F.d]*K/1e3),N=Math.trunc(NM[F.d]*K/1e3),B=S===y.doors?y:{...y,doors:S},H=F.form===In;let $=F.x,J=F.z;if(!n(B,$+X,J+N,H))$+=X,J+=N;else if(n(B,$+X,J,H)||($+=X),n(B,$,J+N,H)||(J+=N),$===F.x&&J===F.z&&(!X||!N)){const re=(Ae,O)=>{const We=O*e+Ae,Me=t.doorAt[We];return Ae>=0&&O>=0&&Ae<e&&O<e&&!t.solid[We]&&(!Me||!!B.doors[Me-1]||H)},ce=Math.abs(X||N),me=Math.floor(X?($+Math.sign(X)*(li+200))/1e3:(J+Math.sign(N)*(li+200))/1e3),be=X?J:$;for(const Ae of[-li,li]){const O=Math.floor((be+Ae)/1e3);if(!(X?re(me,O):re(O,me)))continue;const We=O*1e3+500-be,Me=Math.sign(We)*Math.min(Math.abs(We),ce);if(Me&&(X?!n(B,$,J+Me,H):!n(B,$+Me,J,H))){X?J+=Me:$+=Me;break}}}($!==F.x||J!==F.z)&&I(ne,F={...F,x:$,z:J})}for(const ne in x){const F=x[ne];if(!F.by)continue;const K=x[F.by];!K||K.held!==Number(ne)?I(ne,{...F,by:0}):(K.x!==F.x||K.z!==F.z)&&I(ne,{...F,x:K.x,z:K.z})}if(D){const ne=[];for(let N=0;N<v.length;N+=3)v[N]===Xm&&ne.push(N);const F=j&&Wt(j,"watchman")?6e3:4e3;let K=-1;L=L.map((N,B)=>{let H=N,$=-1,J=-1;for(const E of ne)if(Kn(H.x,H.z,v[E+1],v[E+2],7e3)){J=E,$=Math.floor(v[E+2]/1e3)*e+Math.floor(v[E+1]/1e3);break}if(J>=0&&Kn(H.x,H.z,v[J+1],v[J+2],700))return H.set!==3||H.wait<M-1?{...H,wait:M+aS,say:M,set:3,line:jn(M,B)%5}:M>=H.wait?(K=J,{...H,set:0,wait:M}):H;if($<0){if(M<H.wait)return H;if(Math.floor(H.z/1e3)*e+Math.floor(H.x/1e3)===H.goal){const W=Ym(y)?t.hall:t.npcs[B].goals,oe=W[jn(M,B,7)%W.length];return{...H,goal:oe,wait:M+Et(3)+jn(M,B)%Et(6)}}$=H.goal}const re=a($),ce=Math.floor(H.x/1e3),me=Math.floor(H.z/1e3);let be=ce,Ae=me,O=re[me*e+ce]<0?16384:re[me*e+ce];for(const[E,W]of[[1,0],[-1,0],[0,1],[0,-1]]){const oe=re[(me+W)*e+ce+E];oe>=0&&oe<O&&(O=oe,be=ce+E,Ae=me+W)}const We=t.doorAt[Ae*e+be];We&&!S[We-1]&&(S=S.map((E,W)=>W===We-1?1:E));const Me=be*1e3+500,Ne=Ae*1e3+500,de=Me-H.x,Pe=Ne-H.z,xe=Math.abs(de)+Math.abs(Pe);if(xe===0)return H;const U=Math.min(BM,xe);return{...H,x:H.x+Math.trunc(de*U/xe),z:H.z+Math.trunc(Pe*U/xe)}}),K>=0&&(v=v.filter((N,B)=>B<K||B>=K+3));const X={};L=L.map((N,B)=>{let H=N;for(const $ in x){const J=x[$];if(J.role!==Mt||J.hp<=0||J.by||J.cage>=0||J.d===jt)continue;const re=Wt(J,"discreet")?F>>1:F;let ce=0;J.form===In||!J.mask?ce=Kn(H.x,H.z,J.x,J.z,re)?40:0:J.outfit?ce=0:J.mask===hn?ce=Kn(H.x,H.z,J.x,J.z,2e3)?8:0:ce=Kn(H.x,H.z,J.x,J.z,1500)?4:0,ce&&(X[$]=(X[$]??0)+ce,J.sus+X[$]>=Ea&&M>=H.cool&&(C=[...C,J.x,J.z,M],H={...H,say:M,set:J.form===In?2:0,line:jn(M,B,Number($))%(J.form===In?5:25),cool:M+Et(10)},X[$]=-Ea))}return H});for(const N in x){const B=x[N];if(B.role!==Mt)continue;const H=X[N]===void 0?Math.max(0,B.sus-(M%2?5:0)):Math.max(0,Math.min(Ea,B.sus+X[N]));H!==B.sus&&I(N,{...B,sus:H})}k.some(N=>N&&N<=M)&&(k=k.map(N=>N&&N<=M?0:N)),w.length&&w[2]<M-cl*2&&(w=w.slice(3)),C.length&&C[2]<M-$m&&(C=C.slice(3))}let Z={...y,tick:M,players:x,doors:S,locks:g,items:v,trail:w,alerts:C,npcs:L,spots:k};if(D){const ne=Object.values(x).filter(F=>F.role===Mt);(M>=y.started+y.length||ne.length&&ne.every(F=>F.hp<=0))&&(Z={...Z,phase:Sa,winner:gf,ended:M})}return Z}function u(y,M){const x=Wt(y,"deep_pocket")?2:1,S=[...M];y.mask&&S.push(y.mask,y.x,y.z);let g=0;const v=y.bag.map((w,C)=>w?g<x?(g++,w):(S.push(w,y.x+(C-1)*400,y.z+400),0):0);return{p:{...y,form:In,act:-1,mask:0,bag:v},items:S}}function m(y,M){if(!p(y,M))return{...y,act:-1};const x=so[M];let S=y.bag,g=y.mask;for(const[v,w]of x.need)for(let C=0;C<w;C++)v===hn&&!S.includes(hn)&&g===hn?g=0:S=dl(S,v);return(x.out===hn||x.out===Mr)&&!g?g=x.out:S=da(S,x.out)??S,{...y,act:-1,bag:S,mask:g}}function p(y,M){const x=so[M];if(!x)return!1;for(const[S,g]of x.need)if(y.bag.filter(w=>w===S).length+(S===hn&&y.mask===hn?1:0)<g)return!1;return!0}function _(y,M){if(y.$==="join"){const g=fS(y.name),v=M.players[y.pid];if(v)return v.name===g?M:{...M,players:{...M.players,[y.pid]:{...v,name:g,seen:M.tick}}};const w=M.phase===mn&&ul(M,Mt)<_f?Mt:It,C={...Ah(g,M.tick),role:w},L={...M,players:{...M.players,[y.pid]:C},order:[...M.order,y.pid]};return{...L,players:{...L.players,[y.pid]:d(L,y.pid,C)}}}if(!M.players[y.pid])return M;M.players[y.pid].seen!==M.tick&&(M={...M,players:{...M.players,[y.pid]:{...M.players[y.pid],seen:M.tick}}});const x=M.players[y.pid],S=(g,v={})=>({...M,...v,players:{...M.players,[y.pid]:g}});switch(y.$){case"here":return M;case"look":return M.phase!==mn||!/^[A-Za-z0-9_-]{67}$/.test(y.s)||y.s===x.look?M:S({...x,look:y.s});case"leave":return Rh(M,y.pid);case"team":{if(M.phase!==mn||x.role===y.r||y.r>It||y.r===Mt&&ul(M,Mt)>=_f||y.r===vt&&ul(M,vt)>=1)return M;const g=S({...x,role:y.r});return{...g,players:{...g.players,[y.pid]:d(g,y.pid,g.players[y.pid])}}}case"start":return M.phase!==mn||vi(M)!==y.pid?M:h({...M,phase:us,started:M.tick,length:(Wm.includes(y.mins)?y.mins:60)*60*Si,winner:0},!0);case"lobby":return M.phase!==mn&&vi(M)===y.pid?h({...M,phase:mn,winner:0},!1):M;case"role":return y.r>vt||x.role===It||x.held||x.by||x.cage>=0||x.hp<=0?M:S({...x,role:y.r,act:-1,form:di,mask:0,charges:hu});case"dir":return x.d===y.d||y.d>jt?M:S({...x,d:y.d,act:y.d===jt?x.act:-1});case"run":return x.run===y.on?M:S({...x,run:y.on})}if(x.role===It||M.phase===Sa)return M;switch(y.$){case"melt":return A(M,y.pid,x);case"act":{const g=s(x);if(g>=0&&!x.held){const w=t.doors[g];if(zi(x.x,x.z,w.tx*1e3+500,w.tz*1e3+500)<=r(M,x)){const L=b(M,y.pid,x);if(L!==M)return L}}const v=T(M,y.pid,x);return v!==M?v:b(M,y.pid,x)}case"door":return b(M,y.pid,x);case"torch":{if(x.role!==vt||!Ni(x,M.tick)||!x.charges||M.phase!==us)return M;let g=[...M.torches,x.x,x.z,M.tick];g.length/3>is(x)&&(g=g.slice(3));const v=x.charges===is(x)?M.tick+Sh:x.nextCharge;return S({...x,charges:x.charges-1,nextCharge:v},{torches:g})}case"craft":return x.role!==Mt||!Ni(x,M.tick)||x.form!==di||!p(x,y.r)?M:S({...x,d:jt,act:fl+y.r,actStart:M.tick,actEnd:M.tick+jM});case"drop":{const g=x.bag[y.slot];return!g||x.role!==Mt||!Ni(x,M.tick)?M:S({...x,bag:x.bag.map((v,w)=>w===y.slot?0:v)},{items:[...M.items,g,x.x,x.z]})}case"item":return R(M,y.pid,x,y.slot)}return M}function b(y,M,x){if(!Ni(x,y.tick)||x.form===In)return y;const S=s(x);if(S<0)return y;if(y.doors[S]){const w=t.doors[S];return i(y,w.tx,w.tz)?y:{...y,doors:y.doors.map((C,L)=>L===S?0:C)}}if(x.role===vt)return{...y,doors:y.doors.map((w,C)=>C===S?1:w)};if(y.tick<y.bellUntil||x.act===S)return y;let g=Wt(x,"slippery")?Et(1):qM;const v=y.locks[S];if(v&&!ua(x,la+v-1)){if(!ua(x,wa))return y;g=YM}return{...y,players:{...y.players,[M]:{...x,d:jt,act:S,actStart:y.tick,actEnd:y.tick+g}}}}function d(y,M,x){let S=t.spawnX+500,g=t.spawnZ+500;if(x.role===vt)S=t.hunterX,g=t.hunterZ;else{const v=y.order.filter(w=>y.players[w]&&y.players[w].role===x.role).indexOf(M);for(let w=Math.max(0,v)+(x.role===It?10:0);w<v+60;w++){const C=w%5,L=C%2?1:-1,k=t.spawnX+500+L*(C+1>>1)*1200,I=t.spawnZ+500+Math.floor(w/5)%6*1200;if(!n(y,k,I)){S=k,g=I;break}}}return{...x,x:S,z:g}}function h(y,M){const x={...y,doors:t.doors.map(()=>0),locks:t.doors.map(g=>g.lock),torches:[],trail:[],alerts:[],delivered:0,bellUntil:0,spots:[],items:[],npcs:[]};if(M){const g=[],v=new Set;for(let C=1;C<=3;C++){let L=[];for(let k=0;k<t.keySpots.length;k+=3)t.keySpots[k+2]===C-1&&!v.has(k)&&L.push(k);if(C>1&&L.length<Eh&&(L=[]),!L.length)for(let k=0;k<t.keySpots.length;k+=3)t.keySpots[k+2]<C&&!v.has(k)&&L.push(k);for(let k=0;k<Eh&&L.length;k++){const I=L.splice(jn(y.tick,C,k)%L.length,1)[0];v.add(I),g.push(la+C-1,t.keySpots[I],t.keySpots[I+1])}}const w=Array.from({length:t.pieces.length/2},(C,L)=>L);for(const C of _o){const L=w.splice(jn(y.tick,C)%w.length,1)[0];g.push(C,t.pieces[L*2],t.pieces[L*2+1])}x.items=g,x.spots=t.spots.filter((C,L)=>L%3===0).map(()=>0),x.npcs=t.npcs.map((C,L)=>{const k=C.goals[jn(y.tick,L)%C.goals.length];return{kind:C.kind,x:k%t.size*1e3+500,z:Math.floor(k/t.size)*1e3+500,goal:k,wait:0,say:-999,set:0,line:0,cool:0}})}const S={};for(const g in y.players){const v=y.players[g],w=v.role===vt?du.length:uu.length,C=jn(y.tick,Number(g))%w,L=(C+1+jn(y.tick,Number(g),3)%(w-1))%w;let k={...Ah(v.name,v.seen),role:v.role,perks:M&&v.role!==It?[C,L]:[]};k=d(x,Number(g),k),v.role===vt&&(k={...k,stam:yf(k),charges:is(k)}),S[g]=k}return{...x,players:S}}function A(y,M,x){if(x.role!==Mt||!Ni(x,y.tick))return y;if(x.form===di){const S=u(x,y.items);return{...y,items:S.items,players:{...y.players,[M]:S.p}}}return n(y,x.x,x.z)||x.melt>=Zs*6/10?y:{...y,players:{...y.players,[M]:{...x,form:di,reformEnd:y.tick+KM}}}}function R(y,M,x,S){const g=x.bag[S];if(!g||x.role!==Mt||!Ni(x,y.tick))return y;const v=x.bag.map((C,L)=>L===S?0:C),w=(C,L={})=>({...y,...L,players:{...y.players,[M]:C}});if(g===hn||g===Mr)return x.form===In?y:w({...x,mask:g,bag:x.mask?v.map((C,L)=>L===S?x.mask:C):v});if(g===Mh){for(let C=0;C<y.torches.length;C+=3)if(Kn(x.x,x.z,y.torches[C],y.torches[C+1],2e3))return w({...x,bag:v},{torches:y.torches.filter((L,k)=>k<C||k>=C+3)});return w({...x,bag:v,melt:0})}return w({...x,bag:v},{items:[...y.items,g,x.x,x.z]})}function T(y,M,x){if(!Ni(x,y.tick))return y;const S={...y.players},g=(Z,ne,F)=>Kn(x.x,x.z,Z,ne,F),v=()=>t.cages.findIndex(Z=>g(Z.x,Z.z,al)),w=Z=>Object.keys(y.players).find(ne=>y.players[ne].cage===Z);if(x.role===vt){if(x.held){const X=y.players[x.held];if(S[M]={...x,held:0},!X)return{...y,players:S};const N=v();if(N>=0&&!w(N)){const B=(Math.ceil(X.hp/ds)-1)*ds;S[x.held]={...X,by:0,cage:N,x:t.cages[N].x,z:t.cages[N].z,d:jt,burnTo:B,nextBurn:y.tick,act:-1}}else S[x.held]={...X,by:0};return{...y,players:S}}if(g(t.bell.x,t.bell.z,fa)&&y.tick>=x.bellReady){const X=y.doors.map((N,B)=>N&&!i(y,t.doors[B].tx,t.doors[B].tz)?0:N);return S[M]={...x,bellReady:y.tick+(Wt(x,"bell_ringer")?Th/2:Th)},{...y,players:S,doors:X,bellUntil:y.tick+sS}}let Z="",ne=qr*qr+1,F=-1;for(const X in y.players){const N=y.players[X];if(N.role!==Mt||N.by||N.cage>=0||N.hp<=0)continue;const B=zi(x.x,x.z,N.x,N.z);B<ne&&(ne=B,Z=X)}if(y.npcs.forEach((X,N)=>{const B=zi(x.x,x.z,X.x,X.z);B<ne&&(ne=B,F=N,Z="")}),F>=0){S[M]={...x,stunUntil:y.tick+rS,d:jt};const X=y.npcs.map((N,B)=>B===F?{...N,say:y.tick,set:1,line:jn(y.tick,B)%15}:N);return{...y,players:S,npcs:X}}if(!Z)return y;const K=y.players[Z];return Wt(K,"cheeky")&&!(K.used&1)?(S[Z]={...K,used:K.used|1},S[M]={...x,stunUntil:y.tick+Et(1)},{...y,players:S}):(S[M]={...x,held:Number(Z),act:-1},S[Z]={...K,by:M,act:-1,x:x.x,z:x.z},{...y,players:S})}const C=v();if(C>=0&&w(C)&&w(C)!==String(M))return S[M]={...x,d:jt,act:ll+C,actStart:y.tick,actEnd:y.tick+JM},{...y,players:S};if(g(t.throne.x,t.throne.z,fa)){let Z=y.delivered,ne=x.bag;if(_o.forEach((F,K)=>{ne.includes(F)&&(Z|=1<<K,ne=dl(ne,F))}),Z===7&&x.mask&&x.form===di)return S[M]={...x,bag:ne,x:t.throne.x,z:t.throne.z,d:jt},{...y,players:S,delivered:Z,phase:Sa,winner:zM,ended:y.tick};if(Z!==y.delivered)return S[M]={...x,bag:ne},{...y,players:S,delivered:Z}}const L=t.racks.find(Z=>g(Z.x,Z.z,fa));if(L&&x.form===In)return S[M]={...x,outfit:x.outfit===L.kind?0:L.kind},{...y,players:S};const k=x.form===In?Wt(x,"deep_pocket")?2:1:fu,I=uS(x)<k;if(g(t.well.x,t.well.z,fa)&&I&&x.form===di)return S[M]={...x,bag:da(x.bag,Mh)},{...y,players:S};let D=-1,j=-1,Y=qr*qr+1;for(let Z=0;Z<y.items.length;Z+=3){const ne=zi(x.x,x.z,y.items[Z+1],y.items[Z+2]);ne<Y&&(Y=ne,D=Z)}for(let Z=0;Z<t.spots.length;Z+=3){if(y.spots[Z/3])continue;const ne=zi(x.x,x.z,t.spots[Z+1],t.spots[Z+2]);ne<Y&&(Y=ne,j=Z,D=-1)}if(D>=0){const Z=y.items[D],ne=y.items.filter((F,K)=>K<D||K>=D+3);return(Z===hn||Z===Mr)&&!x.mask&&x.form===di?(S[M]={...x,mask:Z},{...y,players:S,items:ne}):I?(S[M]={...x,bag:da(x.bag,Z)},{...y,players:S,items:ne}):y}if(j>=0&&I){S[M]={...x,bag:da(x.bag,t.spots[j])};const Z=y.spots.map((ne,F)=>F===j/3?y.tick+oS:ne);return{...y,players:S,spots:Z}}return y}return{on_tick:f,on_post:_,blocked:n}}function Rh(t,e){if(!t.players[e])return t;const n={};for(const i in t.players){if(Number(i)===e)continue;const r=t.players[i];n[i]=r.held===e?{...r,held:0}:r.by===e?{...r,by:0}:r}return{...t,players:n,order:t.order.filter(i=>i!==e)}}const pr=["                           T###################T                           ","           T#############  #,,,,,,,,,,,,,,,,,,,#  #############T           ","           #,s,s,s,s,s,,#  #,,,l,,,,,,,,,,,l,,,#  #,,,,,,,,,,,,#           ","           #,,,,,,,,,,,,#  #,,,,,,u,,K,,u,,,,,,#  #,rr,,,,,,vr,#           ","           #,,p,,,,,,,k,#  #,,,,,,,,,,,,,,,,,,,#  #,,,,,,,,,,v,#           ","           #,,,,,,,,,,,,#  #,j,,,,,,,,,,,,,,,j,#  #,,k,,,,,,,,,#           ","           #,s,s,,,s,s,,#  #,,,,,,,,,,,,,,,,,,,#  #,,,,,,p,,,,,#           ","           #,,,,,,,,,,,,#  #,,,,,,,,,,,,,,,,,,,#  #,,,,,,,,,,,,#           ","           #,,k,,o,,,,,,#  #,j,,,,,,,,,,,,,,,j,#  #,,,,,,,,,,,,#           ","           #,,,,,,,,,,,j#  #,,,l,,,,,,,,,,,l,,,#  #,vv,,,,,,,,,#           ","           #,,,,,,,,,,,,#  #,,,,,,,,,,,,,,,,,,,#  #,,,,,,,,,,,,#           ","           #|||||1||||||####|||||||||3|||||||||####|||||2||||||#           ","           #,,,,,,,,,,,,|.........................|,,,,,,,,,,,,#           ","           #,j,,,u,,,,j,|.m...n.................k.|,B,B,B,,,Bx,#           ","           #,,,n,,,,p,,,|.........................|,,,,,,,,,,,,#           ","           #,,,,,,,,,,,,D...|gg|gg|gg.gg|gg|gg|...1,,,,,,,p,,,,#           ","           T,,e,e,,e,e,,|...ggggggggg.ggggggggg...|,,,,,,o,,,,,T           ","           #,,,,,,,,,,z,|...gggtggigg.ggiggtggg...|,,,,k,,,,,,,#           ","           #,ke,e,,e,e,,|...|gkggbggg.qggbgggi|...|,B,B,,,B,B,,#           ","           #,,,,,,,,n,,,|...ggiggggte.ggggggggg...|,,,,,,,,,,k,#           ","           #|||||D|||||||.n.ggggqnggg.gggqggggg...|||||||||||||#           ","           #,,,,,,,,,,,,|.....b....e.f.e....b.....|,,,,,,,,,,,,#           ","           #,h,,,,,,,,r,|...gggggqggg.gggnqgggg.n.|,a,a,,,,,ar,#           ","           #,,,,,,k,c,,,|...ggggggggg.etggggigg...|,,,,,,,,,,,,#           ","           #,,c,,,,,,,,,|...|igggbggq.gggbgggg|...|,,,,,,,,,,,,#           ","           #,,,,o,,o,,,,D...gggtggigg.ggiggtggg...2,,,,,,,,,,,,#           ","           #,y,,,,,,,,,,|...ggggggggg.ggggkgggg...|,,,,,,p,,,k,#           ","           #,,,,,,,,p,,,|...|gg|gg|gg.gg|gg|gg|...|,,,,,,,,,,,,#           ","           #,c,,o,,,,,k,|.........................|,,,,,,,,,,,,#           ","           #,rr,,,c,,vv,|.k..........m......n...m.|,v,,,,,,,vv,#           ","           #,,,,,,,,,,,,|.........................|,,,,,,,,,,,,#           ","    T######T|||||D|||||||||||||||||||D||||||||||||||||||2||||||T######T    ","    #................................................w................#    ","    #................................w............................k...#    ","    #..kt.....................t......m......t.....................tw..#    ","    #....................................................vvr..........#    ","    #.......M...M...M....................................v............#    ","    #....................k............................................#    ","    #....W......................................................A.....#    ","    #.................................................................#    ","    T.......M........................u.................r..............T    ","    #.................................................................#    ","    #.....m...................................k.......................#    ","    #.................................................................#    ","    #...t.............m.............................m.........m...t...#    ","    #.......................t.................t....................k..#    ","    #..w.........................k..w.w...............................#    ","    #.................................................................#    ","    T###############T##############T#D#T##############T###############T    ","                                                                           ","                                                                           "],hS={T:"tower","#":"battlement_wall","|":"stone_wall",D:"fence_gate",1:"fence_gate",2:"fence_gate",3:"fence_gate"},Ch={D:0,1:1,2:2,3:3},pS=["","#e8453c","#3f7fe0","#f2c43a"],Ph=/[KWApkxyznmcwq]/,hl={f:"fountain",b:"flower_bed",t:"tree",i:"flowers",e:"bench",u:"statue",s:"bookshelf",r:"barrel",o:"table",l:"lantern",M:"market_stall",v:"crate",j:"candelabra",h:"fireplace",B:"straw_bed",a:"armor_stand"},mS=["servant","cook","noble","guard"],_S=[[0,"ncm"],[0,"ncm"],[0,"cm"],[0,"nm"],[1,"c"],[1,"c"],[2,"nq"],[2,"nq"],[2,"nm"],[3,"wm"],[3,"wm"],[3,"w"]];function gS(t,e,n){var w,C;const i=pr.length,r=pr[0].length,s=t.size;for(const L of pr)if(L.length!==r)throw new Error("castle rows differ in length");for(let L=-3;L<i+4;L++)for(let k=-3;k<r+3;k++){const I=e+k,D=n+L;if(!t.inBounds(I,D))continue;const j=D*s+I;t.objects[j]=null,(t.ground[j]===kt.Water||t.ground[j]===kt.Sand)&&(t.ground[j]=kt.Grass)}for(let L=i+3;L<i+11;L++)for(let k=(r>>1)-6;k<=(r>>1)+6;k++)t.inBounds(e+k,n+L)&&(t.objects[(n+L)*s+e+k]=null);const o=[],a={},c=[],l=new Uint8Array(s*s);for(let L=0;L<i;L++)for(let k=0;k<r;k++){const I=pr[L][k],D=e+k,j=n+L,Y=j*s+D;let Z=I;if(Ph.test(I)||hl[I]){const F={};for(let K=1;K<=3&&!Object.keys(F).length;K++)for(const[X,N]of[[K,0],[-K,0],[0,K],[0,-K]]){const B=(w=pr[L+N])==null?void 0:w[k+X];B&&",.g".includes(B)&&(F[B]=(F[B]??0)+1)}Z=((C=Object.entries(F).sort((K,X)=>X[1]-K[1])[0])==null?void 0:C[0])??"."}Z===","?t.floor[Y]=Mn.Wood:Z==="."?t.floor[Y]=Mn.Cobble:Z==="g"&&(t.ground[Y]=kt.Grass),hl[I]&&t.place(hl[I],D,j,()=>.5),Ph.test(I)&&(a[I]??(a[I]=[])).push(D,j),"xyz".includes(I)&&c.push({x:D*1e3+500,z:j*1e3+500,kind:"xyz".indexOf(I)+1}),I==="W"&&t.place("well",D,j,()=>.5),"T#|".includes(I)&&(l[Y]=1);const ne=hS[I];ne&&(t.place(ne,D,j,()=>.5),I in Ch&&o.push({tx:D,tz:j,lock:Ch[I]}))}const f=(L,k)=>[L*1e3+500,k*1e3+500],u=L=>({x:f(a[L][0],a[L][1])[0],z:f(a[L][0],a[L][1])[1]}),m=new Uint8Array(s*s),p=new Uint16Array(s*s);o.forEach((L,k)=>p[L.tz*s+L.tx]=k+1);for(let L=0;L<s;L++)for(let k=0;k<s;k++){const I=L*s+k,D=t.objectAt(k,L);m[I]=!p[I]&&(!t.walkable(k,L)||D&&D.def.radius>=.2)?1:0}const _=m.slice();for(const L of o)L.lock&&(_[L.tz*s+L.tx]=1);const b=new Int8Array(s*s).fill(-1);for(let L=0;L<=3;L++){const k=[];if(L===0){const I=(n+i+2)*s+e+(r>>1);b[I]=0,k.push(I)}else for(let I=0;I<s*s;I++)b[I]>=0&&k.push(I);for(let I=0;I<k.length;I++){const D=k[I],j=D%s,Y=D/s|0;for(const[Z,ne]of[[1,0],[-1,0],[0,1],[0,-1]]){const F=(Y+ne)*s+j+Z;if(j+Z<0||Y+ne<0||j+Z>=s||Y+ne>=s||b[F]>=0||m[F])continue;const K=p[F]?o[p[F]-1]:null;K&&K.lock>L||(b[F]=L,k.push(F))}}}const d=[],h=a.k??[];for(let L=0;L<h.length;L+=2)d.push(...f(h[L],h[L+1]),Math.max(0,b[h[L+1]*s+h[L]]));for(let L=0;L<10;L++){const k=L/10*Math.PI*2,I=Math.round(e+r/2+Math.cos(k)*(r/2+5)),D=Math.round(n+i/2+Math.sin(k)*(i/2+5));for(let j=0;j<4;j++){const Y=(D+j)*s+I;if(t.inBounds(I,D+j)&&!m[Y]&&b[Y]===0){d.push(...f(I,D+j),0);break}}}const A={twig_bush:1,grass:2,berry_bush:3,stones:4},R=[],T=e+r/2,y=n+i/2;for(let L=0;L<s;L++)for(let k=0;k<s;k++){const I=t.objectAt(k,L),D=I&&A[I.def.id];!D||Math.hypot((k-T)/(r/2+14),(L-y)/(i/2+14))>1||D===2&&(k*7+L*13)%4||R.push(D,...f(k,L))}const M=L=>{const k=[];for(const I of L){const D=a[I]??[];for(let j=0;j<D.length;j+=2)b[D[j+1]*s+D[j]]===0&&k.push(D[j+1]*s+D[j])}return k},x=_S.map(([L,k])=>({kind:L,goals:M(k)})),S=M("q"),g=a.p??[];return{map:{size:s,solid:m,npcSolid:_,opaque:l,doorAt:p,doors:o,spawnX:(e+(r>>1))*1e3,spawnZ:(n+i+6)*1e3,hunterX:u("A").x-3e3,hunterZ:u("A").z,cages:[[6,6],[r-7,6],[0,i-6],[r-1,i-6]].map(([L,k])=>({x:(e+L)*1e3+500,z:(n+k)*1e3+500})),spots:R,pieces:g.flatMap((L,k)=>k%2?[]:f(L,g[k+1])),keySpots:d,throne:u("K"),well:u("W"),bell:u("A"),racks:c,npcs:x,hall:S}}}const vS=[["W A S D","Move"],["Space / F","Use what is near: door, pick up, gather, throne, well, clothes rack, free a friend"],["1 2 3","Use an item (or click it); right click drops it"],["C","Melt into a puddle / back (a puddle slips under doors and changes clothes)"],["Q E","Turn the camera"],["Wheel","Zoom"],["Esc","Menu"]],xS=[["W A S D","Move"],["Shift","Run"],["Space / F","Use what is near: door, grab a slime, put it in a cage, ring the bell"],["R","Put down a torch (slimes melt near it)"],["Q E","Turn the camera"],["Wheel","Zoom"],["Esc","Menu"]],bS={[Mt]:"Find the crown, the sceptre and the seal, bring them to the throne, then sit on it wearing a mask.",[vt]:"Catch the slimes and burn them in the cages before time runs out."};function hi(t,e="",n=""){const i=document.createElement(t);return e&&(i.className=e),n&&(i.textContent=n),i}function jm(t){const e=hi("div","vs-help"),n=(i,r,s)=>{const o=hi("div","vs-help-side");o.append(hi("div","vs-help-title",r),hi("div","vs-help-goal",bS[i]));for(const[a,c]of s){const l=hi("div","vs-help-row");l.append(hi("span","vs-key",a),hi("span","",c)),o.append(l)}return o};return t!==vt&&e.append(n(Mt,"Slime",vS)),t!==Mt&&e.append(n(vt,"Hunter",xS)),e}class yS{constructor(){q(this,"btn",hi("button","vs-help-btn","?"));q(this,"card",hi("div","vs-panel vs-help-pop"));q(this,"role",-1);document.body.append(this.btn,this.card),this.card.style.display="none",this.btn.title="Controls",this.btn.onclick=()=>this.toggle()}toggle(){this.card.style.display=this.card.style.display==="none"?"flex":"none"}update(e,n){this.btn.style.display=e?"block":"none",e||(this.card.style.display="none"),n!==this.role&&(this.role=n,this.card.replaceChildren(jm(n)))}}const wt=20,Lt=18,Mf="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_",Va=Math.ceil(wt*Lt/6),MS=Va+7,pu=["#5aa9f0","#6cc46a","#f08cb8","#a77de0","#f2a14a","#e8453c","#9a9385","#6e685f","#a4784a","#5e4128","#e2b93b","#f4ecd8","#3a3530","#8a1e2e"];function Sf(){const t=new Uint8Array(wt*Lt);for(let e=0;e<Lt;e++)for(let n=0;n<wt;n++){const i=(n+.5-wt/2)/(wt/2-1),r=(Lt-1-e+.5)/(Lt-4);e>=4&&e<Lt-1&&i*i+r*r*r<1&&(t[e*wt+n]=1)}return{cells:t,eyes:[7,10,12,10],mouth:[10,13],color:0}}function wf(t){let e="";for(let n=0;n<Va;n++){let i=0;for(let r=0;r<6;r++)t.cells[n*6+r]&&(i|=1<<r);e+=Mf[i]}for(const n of[...t.eyes,...t.mouth,t.color])e+=Mf[n];return e}function mu(t){if(!t||t.length!==MS)return null;const e=o=>Mf.indexOf(t[o]);for(let o=0;o<t.length;o++)if(e(o)<0)return null;const n=new Uint8Array(wt*Lt);for(let o=0;o<Va;o++)for(let a=0;a<6;a++)o*6+a<wt*Lt&&e(o)&1<<a&&(n[o*6+a]=1);const i=o=>e(Va+o),r=[i(0),i(1),i(2),i(3)],s=[i(4),i(5)];return[r[0],r[2],s[0]].some(o=>o>=wt)||[r[1],r[3],s[1]].some(o=>o>=Lt)||!n.some(o=>o)?null:{cells:n,eyes:r,mouth:s,color:Math.min(i(6),pu.length-1)}}const SS=(t,e)=>{const n=[1,3,5].map(r=>parseInt(t.slice(r,r+2),16)),i=r=>Math.round(r*(1+e));return`rgb(${n.map(i).join(",")})`};function Km(t,e,n,i,r=!1){const s=Math.min(e/wt,n/Lt),o=(e-s*wt)/2,a=n-s*Lt,c=pu[i.color],l=(m,p,_=0)=>{t.fillStyle=m;for(let b=0;b<Lt;b++)for(let d=0;d<wt;d++)i.cells[b*wt+d]&&(t.beginPath(),t.arc(o+(d+.5)*s,a+(b+.5)*s+_,s*p,0,Math.PI*2),t.fill())};if(!r){l(SS(c,-.22),.78),l(c,.72,-s*.18);let m=Lt,p=wt,_=0,b=0;for(let A=0;A<Lt;A++)for(let R=0;R<wt;R++)i.cells[A*wt+R]&&(m=Math.min(m,A),p=Math.min(p,R),_=Math.max(_,R),b=Math.max(b,A));const d=(_-p+1)*s,h=(b-m+1)*s;t.save(),t.globalCompositeOperation="source-atop",t.fillStyle="rgba(255,255,255,0.4)",t.beginPath(),t.ellipse(o+p*s+d*.26,a+m*s+h*.2,Math.max(s,d*.14),Math.max(s*.7,h*.08),-.5,0,Math.PI*2),t.fill(),t.restore()}for(const[m,p]of[[i.eyes[0],i.eyes[1]],[i.eyes[2],i.eyes[3]]]){const _=o+(m+.5)*s,b=a+(p+.5)*s;t.fillStyle="#2a2420",t.beginPath(),t.ellipse(_,b,s*.75,s*.95,0,0,Math.PI*2),t.fill(),t.fillStyle="#fff",t.beginPath(),t.arc(_-s*.25,b-s*.35,s*.3,0,Math.PI*2),t.fill()}const f=o+(i.mouth[0]+.5)*s,u=a+(i.mouth[1]+.3)*s;t.strokeStyle="#2a2420",t.lineWidth=s*.35,t.lineCap="round",t.beginPath(),t.arc(f,u-s*.3,s*.6,Math.PI*.2,Math.PI*.8),t.stroke()}function go(t,e=0){const n=mu(t);if(!n)return"";const i=`vs_look${e}_${t}`;return Ue(i,{w:120,h:112,draw(r,s,o){if(Km(r,s,o,n),!e)return;const a=Math.min(s/wt,o/Lt),c=(s-a*wt)/2,l=o-a*Lt,f=c+((n.eyes[0]+n.eyes[2])/2+.5)*a,u=l+((n.eyes[1]+n.eyes[3])/2+.5)*a,m=Math.hypot(n.eyes[2]-n.eyes[0],n.eyes[3]-n.eyes[1])*a;za(r,f,u+5,Math.max(.55,Math.min(1.3,(m+24)/48)),"#2a2420",e===2)}}),i}const Zm="vs-look";function Jm(){const t=localStorage.getItem(Zm)??"";return mu(t)?t:wf(Sf())}function wS(t){localStorage.setItem(Zm,t)}const Yr=22;function rn(t,e="",n=""){const i=document.createElement(t);return e&&(i.className=e),n&&(i.textContent=n),i}class ES{constructor(e,n){q(this,"box",rn("div","vs-panel vs-editor"));q(this,"canvas",rn("canvas","vs-ed-canvas"));q(this,"preview",rn("img","vs-ed-preview"));q(this,"look");q(this,"tool","brush");q(this,"size",1);q(this,"eye",1);q(this,"toolBtns",new Map);q(this,"sizeBtns",[]);q(this,"swatches",[]);this.done=n,this.look=mu(e)??Sf(),this.canvas.width=wt*Yr,this.canvas.height=Lt*Yr;const i=rn("div","vs-ed-tools"),r=(p,_,b)=>{const d=rn("button","vs-btn small",_);d.title=b,d.onclick=()=>this.setTool(p),this.toolBtns.set(p,d),i.append(d)};r("brush","🖌️","Paint"),r("erase","🧽","Erase"),r("eyes","👀","Eyes"),r("mouth","👄","Mouth"),i.append(rn("div","vs-ed-gap"));for(const p of[1,2,3]){const _=rn("button","vs-btn small vs-ed-size","●");_.style.fontSize=`${8+p*5}px`,_.title=`Brush ${p}`,_.onclick=()=>{this.size=p,this.refresh()},this.sizeBtns.push(_),i.append(_)}i.append(rn("div","vs-ed-gap"));const s=rn("button","vs-btn small","🔄");s.title="Start over",s.onclick=()=>{const p=this.look.color;this.look={...Sf(),color:p},this.refresh()};const o=rn("button","vs-btn small","🗑️");o.title="Clear",o.onclick=()=>{this.look.cells.fill(0),this.refresh()},i.append(s,o);const a=rn("div","vs-ed-side");a.append(this.preview);const c=rn("div","vs-ed-palette");pu.forEach((p,_)=>{const b=rn("button","vs-ed-swatch");b.style.background=p,b.onclick=()=>{this.look.color=_,this.refresh()},this.swatches.push(b),c.append(b)}),a.append(c);const l=rn("button","vs-btn big","Done");l.onclick=()=>this.close(!0),a.append(l);const f=rn("div","vs-ed-mid");f.append(this.canvas),this.box.append(i,f,a),document.body.append(this.box);let u=!1;const m=p=>{const _=this.canvas.getBoundingClientRect();return[Math.floor((p.clientX-_.left)/_.width*wt),Math.floor((p.clientY-_.top)/_.height*Lt)]};this.canvas.onpointerdown=p=>{u=!0,this.canvas.setPointerCapture(p.pointerId);const[_,b]=m(p);if(this.tool==="eyes"){const d=this.look,h=Math.hypot(_-d.eyes[0],b-d.eyes[1]),A=Math.hypot(_-d.eyes[2],b-d.eyes[3]);h<=1.5||A<=1.5?this.eye=h<=A?0:1:this.eye=1-this.eye}this.paint(_,b,p.button===2)},this.canvas.onpointermove=p=>u&&this.paint(...m(p),(p.buttons&2)!==0),this.canvas.onpointerup=()=>u=!1,this.canvas.oncontextmenu=p=>p.preventDefault(),this.box.onkeydown=p=>p.stopPropagation(),this.refresh()}setTool(e){this.tool=e,this.refresh()}paint(e,n,i){if(e<0||n<0||e>=wt||n>=Lt)return;const r=this.look;if(this.tool==="eyes")r.eyes[this.eye*2]=e,r.eyes[this.eye*2+1]=n;else if(this.tool==="mouth")r.mouth=[e,n];else{const s=this.tool==="brush"&&!i?1:0,o=this.size-1;for(let a=-o;a<=o;a++)for(let c=-o;c<=o;c++){const l=e+c,f=n+a;l>=0&&f>=0&&l<wt&&f<Lt&&c*c+a*a<=o*o+o&&(r.cells[f*wt+l]=s)}}this.refresh()}refresh(){const e=this.canvas.getContext("2d"),n=this.canvas.width,i=this.canvas.height;e.clearRect(0,0,n,i),e.fillStyle="#f3e7c8",e.fillRect(0,0,n,i),e.strokeStyle="rgba(91,59,34,0.15)",e.lineWidth=1;for(let o=0;o<=wt;o++)e.beginPath(),e.moveTo(o*Yr+.5,0),e.lineTo(o*Yr+.5,i),e.stroke();for(let o=0;o<=Lt;o++)e.beginPath(),e.moveTo(0,o*Yr+.5),e.lineTo(n,o*Yr+.5),e.stroke();Km(e,n,i,this.look);for(const[o,a]of this.toolBtns)a.classList.toggle("on",o===this.tool);this.sizeBtns.forEach((o,a)=>o.classList.toggle("on",a+1===this.size)),this.swatches.forEach((o,a)=>o.classList.toggle("on",a===this.look.color));const r=wf(this.look),s=go(r);s&&(this.preview.src=po(s).toDataURL())}close(e){e&&this.look.cells.some(n=>n)&&this.done(wf(this.look)),this.box.remove()}}const Ef="ABCDEFGHJKLMNPQRSTUVWXYZ23456789",_u=5;function TS(){let t="";for(let e=0;e<_u;e++)t+=Ef[Math.floor(Math.random()*Ef.length)];return t}function Qm(t){const e=t.toUpperCase().replace(/[^A-Z0-9]/g,"");return e.length===_u&&[...e].every(n=>Ef.includes(n))?e:null}const AS=t=>`svh${t}#5648`,e0="vs-name",Ih=["Wobble","Jelly","Puddin","Gloop","Squish","Blub","Mochi","Drip","Goo","Bloop"];function Tf(){return localStorage.getItem(e0)||Ih[Math.floor(Math.random()*Ih.length)]}const Lh=t=>po(t).toDataURL();let hs="",gu="";function t0(){hs||(hs=Lh("player"),gu=Lh("vs_hunter"))}function Qe(t,e="",n=""){const i=document.createElement(t);return e&&(i.className=e),n&&(i.textContent=n),i}function RS(t){t0();const e=Qe("div","vs-panel vs-start"),n=Qe("div","vs-logo");n.innerHTML=`<img src="${hs}"><span>vs</span><img src="${gu}">`;const i=Qe("input","vs-input");i.maxLength=vf,i.placeholder="Your name",i.value=Tf();const r=Qe("button","vs-btn big","Create room"),s=Qe("div","vs-row"),o=Qe("input","vs-input code");o.maxLength=_u+2,o.placeholder="Code";const a=Qe("button","vs-btn","Join");s.append(o,a),e.append(n,i,r,s),document.body.append(e);const c=()=>{const f=i.value.trim().slice(0,vf)||Tf();return localStorage.setItem(e0,f),f};r.onclick=()=>t(c(),null);const l=()=>{const f=Qm(o.value);if(!f){o.classList.remove("bad"),o.offsetWidth,o.classList.add("bad");return}t(c(),f)};a.onclick=l,o.onkeydown=f=>{f.key==="Enter"&&l()},i.onkeydown=f=>{f.key==="Enter"&&t(c(),null)},i.focus()}class CS{constructor(e,n,i,r){q(this,"panel",Qe("div","vs-panel vs-lobby"));q(this,"menu",Qe("div","vs-panel vs-menu"));q(this,"sig","");q(this,"menuOpen",!1);q(this,"mins",60);q(this,"help",Qe("div","vs-panel vs-lobby-help"));q(this,"helpRole",-1);q(this,"editor",null);this.code=e,this.pid=n,this.act=i,this.dev=r,t0(),document.body.append(this.panel,this.menu,this.help),this.menu.style.display="none"}openEditor(e){var n;(n=this.editor)==null||n.close(!1),this.editor=new ES(e||Jm(),i=>this.act.look(i))}link(){return`${location.origin}${location.pathname}?code=${this.code}`}toggleMenu(e){if(this.menuOpen=!this.menuOpen,this.menu.style.display=this.menuOpen?"flex":"none",!this.menuOpen)return;if(this.menu.replaceChildren(),vi(e)===this.pid&&e.phase!==mn){const r=Qe("button","vs-btn","Back to lobby");r.onclick=()=>{this.act.toLobby(),this.toggleMenu(e)},this.menu.append(r)}const n=Qe("button","vs-btn","Leave room");n.onclick=()=>this.act.leave();const i=Qe("button","vs-btn ghost","Back");i.onclick=()=>this.toggleMenu(e),this.menu.append(n,i)}update(e){var T,y;if(e.phase!==mn){(T=this.editor)==null||T.close(!1),this.editor=null,this.panel.style.display="none",this.help.style.display="none",this.sig="";return}this.panel.style.display="flex",this.help.style.display="flex";const n=((y=e.players[this.pid])==null?void 0:y.role)??It;n!==this.helpRole&&(this.helpRole=n,this.help.replaceChildren(jm(n)));const i=JSON.stringify([e.order,e.order.map(M=>{var x,S,g;return[(x=e.players[M])==null?void 0:x.role,(S=e.players[M])==null?void 0:S.name,(g=e.players[M])==null?void 0:g.look]})]);if(i===this.sig)return;this.sig=i;const r=e.players[this.pid],s=vi(e)===this.pid,o=this.panel;o.replaceChildren();const a=Qe("div","vs-code");a.append(Qe("span","",this.code));const c=Qe("button","vs-btn small","🔗");c.title="Copy link",c.onclick=()=>{var M;(M=navigator.clipboard)==null||M.writeText(this.link()),c.textContent="✓",setTimeout(()=>c.textContent="🔗",1200)},a.append(c),o.append(a);const l=(M,x,S)=>{const g=Qe("div","vs-team"+((r==null?void 0:r.role)===M?" mine":"")),v=e.order.filter(L=>{var k;return((k=e.players[L])==null?void 0:k.role)===M}),w=Qe("div","vs-team-head");w.innerHTML=`<img src="${x}"><b>${v.length}/${S}</b>`,g.append(w);for(let L=0;L<S;L++){const k=v[L],I=Qe("div","vs-slot"+(k?"":" empty"));if(k){if(I.textContent=e.players[k].name,M===Mt){const D=Qe("img","vs-face"),j=go(e.players[k].look);if(D.src=j?po(j).toDataURL():hs,I.prepend(D),k===this.pid){const Y=Qe("button","vs-edit","🖌️");Y.title="Draw my slime",Y.onclick=Z=>{Z.stopPropagation(),this.openEditor(e.players[k].look)},I.append(Y)}}k===vi(e)&&I.prepend(Qe("i","crown","👑")),k===this.pid&&I.classList.add("me")}g.append(I)}const C=v.length>=S;return r&&r.role!==M&&!C&&(g.classList.add("pick"),g.title=M===vt?"Be the hunter":"Be a slime",g.onclick=()=>this.act.team(M)),g},f=Qe("div","vs-teams");if(f.append(l(Mt,hs,_f),l(vt,gu,1)),o.append(f),(r==null?void 0:r.role)===Mt){const M=Qe("button","vs-btn vs-draw"),x=Qe("img","vs-face"),S=go(r.look);x.src=S?po(S).toDataURL():hs,M.append(x,Qe("span","","🖌️ Draw my slime")),M.onclick=()=>this.openEditor(r.look),o.append(M)}const u=e.order.filter(M=>{var x;return((x=e.players[M])==null?void 0:x.role)===It}),m=Qe("div","vs-watch"+((r==null?void 0:r.role)===It?" mine":""));m.append(Qe("span","eye","👁"));for(const M of u){const x=Qe("span","vs-chip"+(M===this.pid?" me":""),e.players[M].name);M===vi(e)&&x.prepend(Qe("i","crown","👑")),m.append(x)}r&&r.role!==It&&(m.classList.add("pick"),m.title="Watch",m.onclick=()=>this.act.team(It)),o.append(m);const p=e.order.filter(M=>{var x;return((x=e.players[M])==null?void 0:x.role)===Mt}).length,_=e.order.filter(M=>{var x;return((x=e.players[M])==null?void 0:x.role)===vt}).length,b=this.dev||p>=1&&_===1,d=Qe("div","vs-len");for(const M of Wm){const x=Qe("button","vs-btn small"+(M===this.mins?" on":""),`${M} min`);x.title=`${M} min`,x.disabled=!s,x.onclick=()=>{this.mins=M,this.sig=""},d.append(x)}o.append(d);const h=Qe("button","vs-btn big","Start");h.disabled=!s||!b,s||(h.title="The host starts"),h.onclick=()=>this.act.start(this.mins);const A=Qe("button","vs-btn ghost","Leave");A.onclick=()=>this.act.leave();const R=Qe("div","vs-row");R.append(A,h),o.append(R)}}const PS=["Did that man just... jiggle?","Sir, you're dripping on the carpet.","Strange. My pudding has legs.","Is it raining indoors again?","That guard is wobbling. Must be the wine.","Excuse me, your face is sliding.","Who let the jelly out of the kitchen?","I could swear that barrel blinked.","Hmm. Smells like wet bread.","Your shoes are... where are your shoes?","Mother always said never trust a shiny nobleman.","Did someone spill the soup? It's moving.","Odd fellow. Very... round.","He ate the doormat. The whole doormat.","Was that a squelch? I heard a squelch.","Sir, your mask is upside down.","I'm telling the cook her jelly escaped again.","Funny, I don't remember hiring anyone blue.","That's no way to walk up stairs. Or to walk at all.","Bless you. Wait, was that a sneeze or a bubble?","I've seen slimes before, you know. Not that you are one. Are you?","Lovely complexion. Very... translucent.","Hey! Stop melting on the tapestry!","Somebody fetch a bucket. And maybe a guard.","The floor is sticky. Why is the floor sticky?"],IS=["Sir, my face is my own, thank you.","Poke me again and I'm calling my mother.","Yes, I'm solid. Want to check my teeth too?","I am a cook. That's gravy, not slime.","Personal space, hunter. Personal space.","Twenty years in this castle and nobody ever poked me before.","If I were a slime, would I be this sweaty?","Careful, that nose is real and it bruises.","I'm ticklish! Stop it!","You missed a spot. The slime went that way. Probably.","Do I look wobbly to you? Don't answer that.","I'll have you know I'm mostly bones.","Another inspection? I'll start charging.","The only thing green here is your judgement.","Not a slime. Just had a long day."],LS=["Step back from the fire, friend, you're getting runny.","Is he sweating or is he... leaking?","Close the window, the duke is evaporating.","Too much soup, not enough man.","He's going all gooey by the hearth again."],DS=["Did he just eat the candle?","That was my hat!","Manners! We use plates here!","He swallowed the key. Whole. Without chewing.","Is that... chewing? With his whole body?"],vr={1:"item_twig",2:"item_cut_grass",3:"item_berries",4:"item_stone",5:"item_crude_mask",6:"item_painted_mask",7:"item_lockpick",8:"item_water_bucket",9:"item_bait",10:"item_key_red",11:"item_key_blue",12:"item_key_yellow",13:"item_crown",14:"item_sceptre",15:"item_seal"},Gs={1:"Twig",2:"Grass",3:"Berries",4:"Stone",5:"Crude mask",6:"Painted mask",7:"Lockpick",8:"Bucket of water",9:"Pudding bait",10:"Red key",11:"Blue key",12:"Yellow key",13:"Crown",14:"Sceptre",15:"Royal seal"},Dh={slippery:["💧","Slippery: opens doors in 1 s"],deep_pocket:["👝","Deep pocket: a puddle keeps 2 things"],cool:["❄️","Cool: melts slower"],discreet:["🤫","Discreet: people notice from half as far"],quick:["💨","Quick: a bit faster"],cheeky:["😜","Cheeky: slips out of the hunter’s hand once"],dry_goo:["🏜️","Dry goo: the trail lasts 10 s"],locksmith:["🗝️","Locksmith: the first lockpick doesn’t break"],nose:["👃","Nose: the trail lasts twice as long"],torchbearer:["🔥","Torchbearer: one more torch"],strong_arm:["💪","Strong arm: runs while carrying"],lungs:["🫁","Lungs: runs longer"],bell_ringer:["🔔","Bell ringer: the bell comes back twice as fast"],watchman:["👁️","Watchman: people notice from farther"]},US=["","vs_rack_guard","vs_rack_cook","vs_rack_noble"],NS=["","Guard’s clothes","Cook’s clothes","Noble’s clothes"],Uh=new Map;function Qr(t){let e=Uh.get(t);return e||Uh.set(t,e=po(t).toDataURL()),e}function Ut(t,e="",n){const i=document.createElement(t);return e&&(i.className=e),n==null||n.append(i),i}const kS=t=>{const e=Math.ceil(t/Si);return`${Math.floor(e/60)}:${String(e%60).padStart(2,"0")}`};class OS{constructor(e){q(this,"top",Ut("div","vs-top",document.body));q(this,"clock",Ut("span","vs-clock",this.top));q(this,"pieces",_o.map(e=>{const n=Ut("img","vs-piece",this.top);return n.src=Qr(vr[e]),n.title=Gs[e],n}));q(this,"feast",Ut("span","vs-flag",this.top));q(this,"bottom",Ut("div","vs-bottom",document.body));q(this,"end",Ut("div","vs-panel vs-end",document.body));q(this,"sig","");q(this,"endSig","");this.act=e,this.feast.textContent="🍰",this.feast.title="The banquet: everyone in the hall",this.end.style.display="none"}update(e,n,i){const r=e.players[n],s=e.phase!==0&&!!r;if(this.top.style.display=e.phase===0?"none":"flex",this.bottom.style.display=s&&r.role!==2?"flex":"none",e.phase===0){this.end.style.display="none",this.endSig="";return}if(this.clock.textContent=kS(e.phase===us?lS(e):0),this.pieces.forEach((c,l)=>c.classList.toggle("got",!!(e.delivered&1<<l))),this.feast.style.display=Ym(e)?"inline":"none",this.endBanner(e,n),!r||r.role===2)return;const o=JSON.stringify([r.role,r.bag,r.mask,r.outfit,r.perks,r.form,r.charges,r.role===vt?0:so.map((c,l)=>this.can(r,l))]);o!==this.sig&&(this.sig=o,this.build(e,n));const a=(c,l)=>{const f=this.bottom.querySelector(c);f&&f.style.setProperty("--f",String(Math.max(0,Math.min(1,l))))};if(r.role===Mt)a(".melt",r.melt/Zs),a(".sus",r.sus/Ea);else{a(".breath",r.stam/yf(r));const c=Math.max(0,r.nextCharge-e.tick);a(".torch-next",r.charges>=is(r)?1:1-c/(20*Si)),a(".bell",r.bellReady<=e.tick?1:1-(r.bellReady-e.tick)/(60*Si))}}can(e,n){return so[n].need.every(([i,r])=>e.bag.filter(s=>s===i).length+(i===hn&&e.mask===hn?1:0)>=r)}build(e,n){const i=e.players[n],r=this.bottom;r.replaceChildren();const s=(a,c,l="")=>{const f=Ut("div","vs-slot2 "+l,r);if(a){const u=Ut("img","",f);u.src=Qr(a)}return f.title=c,f},o=(a,c,l)=>{const f=Ut("div","vs-meter "+a,r);return f.title=l,Ut("span","",f).textContent=c,Ut("i","",f),f};if(i.role===Mt){s(i.mask?vr[i.mask]:"",i.mask?Gs[i.mask]:"Mask","mask"+(i.mask?"":" empty-mask")),s(US[i.outfit],i.outfit?NS[i.outfit]:"Clothes","outfit"),Ut("div","vs-gap",r);for(let a=0;a<fu;a++){const c=i.bag[a],l=s(c?vr[c]:"",c?Gs[c]:"","bag");Ut("b","num",l).textContent=String(a+1),l.onclick=()=>this.act.use(a),l.oncontextmenu=f=>{f.preventDefault(),this.act.drop(a)}}Ut("div","vs-gap",r),so.forEach((a,c)=>{const l=s(vr[a.out],Gs[a.out]+" ← "+a.need.map(([f,u])=>(u>1?u+" ":"")+Gs[f]).join(" + "),"craft");this.can(i,c)?l.onclick=()=>this.act.craft(c):l.classList.add("off")}),Ut("div","vs-gap",r),o("melt","🫠","Melting"),o("sus","👀","Suspicion")}else{for(let a=0;a<is(i);a++)s("item_torch","Torch (R)","torch"+(a<i.charges?"":" off"));o("torch-next","🔥","Next torch"),o("breath","💨","Breath (Shift)"),o("bell","🔔","Alarm bell")}Ut("div","vs-gap",r);for(const a of i.perks){const c=(i.role===vt?du:uu)[a],l=Ut("div","vs-perk",r);l.textContent=Dh[c][0],l.title=Dh[c][1]}}endBanner(e,n){if(e.phase!==Sa){this.end.style.display="none",this.endSig="";return}const i=`${e.winner}:${vi(e)===n}`;if(this.end.style.display="flex",i===this.endSig)return;this.endSig=i;const r=this.end;r.replaceChildren();const s=Ut("div","vs-logo",r);if(s.innerHTML=e.winner===gf?`<img src="${Qr("vs_hunter")}">`:`<img src="${Qr("vs_masked_painted")}"><img src="${Qr("item_crown")}">`,Ut("div","vs-end-title",r).textContent=e.winner===gf?"The hunter wins":"A slime is king!",vi(e)===n){const o=Ut("button","vs-btn big",r);o.textContent="Back to lobby",o.onclick=()=>this.act.toLobby()}}}const fc=new URLSearchParams(location.search),Ga=fc.get("dev")==="1",Wa=Qm(fc.get("code")??""),vo=Wa?AS(Wa):fc.get("room");vo||RS((t,e)=>{const n=new URLSearchParams(location.search);n.delete("room"),n.set("code",e??TS()),localStorage.setItem("vs-name",t),location.search="?"+n.toString()});let xo=0;for(const t of vo??"svhSTART#0000")xo=Math.imul(xo,31)+t.charCodeAt(0)|0;xo=Math.abs(xo)%1e5;const nn=iM(140,xo);var Yh;for(let t=0;t<nn.objects.length;t++)((Yh=nn.objects[t])==null?void 0:Yh.def.id)==="mine_entrance"&&(nn.objects[t]=null);const FS=Math.floor(nn.size/2)-(pr[0].length>>1),BS=Math.floor(nn.size/2)-(pr.length>>1)-6,zS=gS(nn,FS,BS),St=zS.map,Nh=dS(St);let ot=Number(sessionStorage.getItem("vs-pid"));ot||(ot=1+Math.floor(Math.random()*4294967294),sessionStorage.setItem("vs-pid",String(ot)));const HS="wss://d3vuwrhag9ia0q.cloudfront.net",VS=/^(localhost|127\.|192\.168\.|10\.)/.test(location.hostname),Js=fc.get("server")??(VS?"local":"cloud"),GS=Js==="official"?void 0:Js==="local"?`ws://${location.hostname}:8080`:Js==="cloud"?HS:Js,Ft=vo?new cf.game({server:GS,room:vo,initial:qm(St),on_tick:Nh.on_tick,on_post:Nh.on_post,packer:cS,tick_rate:Si,tolerance:DM,on_desync:t=>console.error("desync",t),smooth:(t,e)=>{const n=e.players[ot];return n?{...t,players:{...t.players,[ot]:n}}:t}}):null;let bo=!1;Ft==null||Ft.on_sync(()=>{bo=!0,Ft.post({$:"join",pid:ot,name:Tf()}),Ft.post({$:"look",pid:ot,s:Jm()})});Ft&&setInterval(()=>bo&&Ft.post({$:"here",pid:ot}),5e3);const Qt=t=>bo&&(Ft==null?void 0:Ft.post(t)),WS=()=>{Qt({$:"leave",pid:ot}),setTimeout(()=>location.search="",150)},Ws=Wa&&Ft?new CS(Wa,ot,{team:t=>Qt({$:"team",pid:ot,r:t}),look:t=>{wS(t),Qt({$:"look",pid:ot,s:t})},start:t=>Qt({$:"start",pid:ot,mins:t}),leave:WS,toLobby:()=>Qt({$:"lobby",pid:ot})},Ga):null,XS=new OS({use:t=>Qt({$:"item",pid:ot,slot:t}),drop:t=>Qt({$:"drop",pid:ot,slot:t}),craft:t=>Qt({$:"craft",pid:ot,r:t}),toLobby:()=>Qt({$:"lobby",pid:ot})}),n0=document.getElementById("game"),Xa=new Ux({canvas:n0,antialias:!0});Xa.setPixelRatio(Math.min(devicePixelRatio,1.5));const Nn=new Nx;Nn.background=new at("#1a1410");Nn.add(hM(nn));const i0=new uM(nn);Nn.add(i0.mesh);const kh=new vM(Nn,nn,i0),r0=new IM(nn),$a=new RM(nn);Nn.add(r0.group,$a.group);const Oh=St.doors.map(()=>0),Fh=St.doors.map(()=>-1);for(const t of St.doors)t.lock&&Nm.set(`${t.tx},${t.tz}`,pS[t.lock]);function $S(t){t.locks.forEach((e,n)=>{if(e===Fh[n])return;Fh[n]=e;const i=`${St.doors[n].tx},${St.doors[n].tz}`;e?hf.add(i):hf.delete(i),$a.dirty=!0}),t.doors.forEach((e,n)=>{if(e===Oh[n])return;Oh[n]=e;const i=St.doors[n],r=nn.objectAt(i.tx,i.tz);r&&nn.replace(r,e?"fence_gate_open":"fence_gate"),$a.dirty=!0})}const s0={twig_bush:"twig_bush_empty",berry_bush:"berry_bush_empty",grass:"grass_cut",stones:"stones_bare"},qS=Object.fromEntries(Object.entries(s0).map(([t,e])=>[e,t])),Bh=[];function YS(t){for(let e=0;e*3<St.spots.length;e++){const n=t.spots[e]?1:0;if((Bh[e]??0)===n)continue;Bh[e]=n;const i=nn.objectAt(Math.floor(St.spots[e*3+1]/1e3),Math.floor(St.spots[e*3+2]/1e3)),r=i&&(n?s0[i.def.id]:qS[i.def.id]);if(!i||!r)continue;kh.remove(i);const s=nn.replace(i,r);s&&kh.add(s)}}const Xt=new By(innerWidth/innerHeight);Xt.zoom(17/27);Xt.distance=17;Tt.uStretch.value=.55+.45/Math.cos(Xt.pitch);Xt.focus.set(St.spawnX/1e3,0,St.spawnZ/1e3);const Gt=new qy(n0),jS=new Hy(document.getElementById("compass")),Af=document.getElementById("debug");Ga||(Af.style.display="none");const KS=new Xy(.3),vu=(t,e,n,i)=>new Ao(Nn,t,1).add(e,0,n,i);vu("vs_throne",St.throne.x/1e3,St.throne.z/1e3-.2,.95);const Ki=document.createElement("div");Ki.className="vs-throne-mark";Ki.innerHTML='<span class="arrow">⬆</span>';const ZS=_o.map(t=>{const e=document.createElement("img");return e.src=Qr(vr[t]),Ki.insertBefore(e,Ki.lastChild),e});document.body.append(Ki);const JS=new yS;vu("vs_bell",St.bell.x/1e3,St.bell.z/1e3,.85);for(const t of St.racks)vu(`vs_rack_${["","guard","cook","noble"][t.kind]}`,t.x/1e3,t.z/1e3,.8);const Ta=1.7,QS=new Ao(Nn,"vs_cage",4),o0=new Ao(Nn,"fire_flame",12);for(const t of St.cages)QS.add(t.x/1e3,0,t.z/1e3,Ta),o0.add(t.x/1e3,0,t.z/1e3,0);class ew{constructor(){q(this,"batches",new Map)}begin(){for(const e of this.batches.values())e.used=0}put(e,n,i,r,s,o=1){let a=this.batches.get(e);a||this.batches.set(e,a={b:new Ao(Nn,e,16),slots:[],used:0}),a.used>=a.slots.length&&a.slots.push(a.b.add(0,0,0,0));const c=a.slots[a.used++];a.b.set(c,n,i,r,s),a.b.setSquash(c,o)}end(){for(const e of this.batches.values())for(let n=e.used;n<e.slots.length;n++)e.b.set(e.slots[n],0,-50,0,0)}}const fi=new ew;function Co(t,e=""){const n=new Map;return i=>{let r=n.get(i);return r||(r=document.createElement("div"),r.className=t,r.innerHTML=e,document.body.append(r),n.set(i,r)),r}}const tw=Co("work-ring",`<svg viewBox="0 0 40 40">
  <circle cx="20" cy="20" r="15" fill="rgba(30,21,14,.55)" stroke="#1e150e" stroke-width="7"/>
  <circle class="arc" cx="20" cy="20" r="15" fill="none" stroke="#e8c46a" stroke-width="4"
    stroke-linecap="round" pathLength="1" stroke-dasharray="1" stroke-dashoffset="1" transform="rotate(-90 20 20)"/>
</svg>`),nw=Co("life-pips","<i></i><i></i><i></i><i></i>"),iw=Co("name-tag"),rw=Co("vs-bubble"),sw=Co("vs-alert","!"),Rf=new Set,Xs=(t,e,n)=>{t.style.display="block",t.style.transform=`translate(${e}px, ${n}px)`,Rf.add(t)},jr=(t,e,n)=>{const i=new te(t,e,n).project(Xt.camera);return{x:(i.x+1)/2*innerWidth,y:(1-i.y)/2*innerHeight}},en=nn.size,zh=5.5,qa=new Uint8Array(en*en),Hh=new Float32Array(en*en),a0=new Uint8Array(en*en*4),Ya=new Bf(a0,en,en);Ya.magFilter=Ya.minFilter=Wn;Tt.uFog.value=Ya;Tt.uFogSize.value=en;function ow(t){const e=Math.min(1,t*8);for(let n=0;n<en*en;n++)a0[n*4]=Math.round((Hh[n]+=(qa[n]-Hh[n])*e)*255);Ya.needsUpdate=!0}function aw(t,e,n){qa.fill(0);const i=(a,c)=>{const l=c*en+a;if(St.opaque[l])return!0;const f=St.doorAt[l];return!!f&&!t.doors[f-1]},r=Math.floor(e),s=Math.floor(n),o=Math.ceil(zh);for(let a=s-o;a<=s+o;a++)for(let c=r-o;c<=r+o;c++){if(c<0||a<0||c>=en||a>=en)continue;const l=c+.5-e,f=a+.5-n,u=Math.hypot(l,f);if(u>zh)continue;const m=Math.ceil(u/.3);let p=!0;for(let _=1;_<m;_++){const b=Math.floor(e+l*_/m),d=Math.floor(n+f*_/m);if((b!==c||d!==a)&&(b!==r||d!==s)&&i(b,d)){p=!1;break}}p&&(qa[a*en+c]=1)}}let c0=!1;const Vh=(t,e)=>!c0||qa[Math.floor(e)*en+Math.floor(t)]===1,es=new _M(Nn,32),oo=new Map;function Gh(t,e,n,i,r){let s=oo.get(t);s||oo.set(t,s={shadow:es.add(e,n,.36),x:e,z:n,y:0,facing:1,phase:0});const o=e-s.x,a=n-s.z;s.x+=o*i,s.z+=a*i;const c=o*r.rx+a*r.rz;return Math.abs(c)>.004&&(s.facing=c>0?1:-1),s}const cw=["","guard","cook","noble"],Wh=[PS,IS,LS,DS];function l0(){Xa.setSize(innerWidth,innerHeight,!1),Xt.camera.aspect=innerWidth/innerHeight,Xt.camera.updateProjectionMatrix()}addEventListener("resize",l0);l0();function lw(){const t=(Gt.isDown("KeyW")?1:0)-(Gt.isDown("KeyS")?1:0),e=(Gt.isDown("KeyD")?1:0)-(Gt.isDown("KeyA")?1:0);if(!t&&!e)return jt;const n=Xt.basis(),i=n.fx*t+n.rx*e,r=n.fz*t+n.rz*e,s=Math.atan2(r,i);return(Math.round(s/(Math.PI/4))%8+8)%8}let Xh=jt,$h=0,qh=performance.now();function f0(t){const e=Math.min(.05,(t-qh)/1e3);qh=t,Gt.wasPressed("KeyQ")&&Xt.rotate(-1),Gt.wasPressed("KeyE")&&Xt.rotate(1),Gt.wheel&&Xt.zoom(Gt.wheel>0?1.12:1/1.12);const n=document.activeElement instanceof HTMLInputElement;if(bo&&Ft&&!n){Gt.wasPressed("Escape")&&Ws&&Ws.toggleMenu(Ft.compute_render_state()),(Gt.wasPressed("KeyF")||Gt.wasPressed("Space"))&&Qt({$:"act",pid:ot}),Gt.wasPressed("KeyC")&&Qt({$:"melt",pid:ot}),Gt.wasPressed("KeyR")&&Qt({$:"torch",pid:ot});for(let d=0;d<fu;d++)Gt.wasPressed(`Digit${d+1}`)&&Qt({$:"item",pid:ot,slot:d});const _=Gt.isDown("ShiftLeft")||Gt.isDown("ShiftRight")?1:0;if(_!==$h&&(Qt({$:"run",pid:ot,on:_}),$h=_),Ga&&Gt.wasPressed("KeyH")){const d=Ft.compute_render_state().players[ot];d&&Qt({$:"role",pid:ot,r:d.role===vt?Mt:vt})}const b=lw();b!==Xh&&(Qt({$:"dir",pid:ot,d:b}),Xh=b)}const i=bo&&Ft?Ft.compute_render_state():qm(St);Ws==null||Ws.update(i),$S(i),YS(i),r0.update(),$a.update();const r=Xt.basis(),s=1-Math.exp(-e*18),o=i.players[ot],a=(o==null?void 0:o.role)??It,c=a===vt;for(const _ of Rf)_.style.display="none";Rf.clear(),fi.begin();const l=new Set,f=Tt.uStretch.value,u=i.phase!==mn&&!!o&&o.role!==It&&o.hp>0;if(c0=u,u){const _=oo.get(String(ot));aw(i,_?_.x:o.x/1e3,_?_.z:o.z/1e3),ow(e)}Tt.uFogOn.value=u?1:0;for(const _ in i.players){const b=Number(_),d=i.players[b];if(d.role===It)continue;l.add(_);const h=Gh(_,d.x/1e3,d.z/1e3,s,r);if(h.y+=((d.by?1.15:0)-h.y)*s,b!==ot&&!Vh(h.x,h.z)){es.move(h.shadow,h.x,h.z,0);continue}const A=d.d!==jt&&!d.by&&d.cage<0&&d.hp>0,R=d.role===vt;let T,y,M=!1;R?(T="vs_hunter",y=.78,M=!0):d.hp<=0?(T="vs_ghost",y=.95):d.form===In?(T="vs_puddle",y=.95):d.outfit?(T=`vs_${cw[d.outfit]}_${d.mask===Mr?"painted":d.mask===hn?"crude":"jelly"}`,y=.72,M=!0):d.mask?(T=go(d.look,d.mask===Mr?2:1)||(d.mask===Mr?"vs_masked_painted":"vs_masked"),y=.82):(T=go(d.look)||"player",y=.82);const x=T==="vs_puddle"||T==="vs_ghost";let S=0,g=1+.035*Math.sin(t/420+b);if(A){h.phase=(h.phase+e/(x?.5:M?.3:.34))%1;const C=Math.sin(Math.PI*h.phase);x?g=1+.1*C:M?(S=C*.06,g=1):(S=C*.2,g=.84+.26*C)}i.tick<d.reformEnd&&(g*=.35+.65*(1-(d.reformEnd-i.tick)/Si)),d.by&&(g=1+.12*Math.sin(t/60)),d.act>=0&&(g=1+.08*Math.sin(t/70));const v=!x&&!M;fi.put(T,h.x,h.y+S,h.z,(v?y/Math.sqrt(g):y)*h.facing,v?g*Math.sqrt(g):g);const w=_o.filter(C=>d.bag.includes(C));if(w.forEach((C,L)=>fi.put(vr[C],h.x+(L-(w.length-1)/2)*.3,h.y+(M?1.25:.72)*f,h.z,.32)),es.move(h.shadow,h.x,h.z,x?0:.36-S*.4),d.act>=0){const C=jr(h.x,(M?1.3:.9)*f,h.z),L=tw(b);L.querySelector(".arc").setAttribute("stroke-dashoffset",String(1-Math.min(1,(i.tick-d.actStart)/(d.actEnd-d.actStart)))),Xs(L,C.x-26,C.y-52)}if(!R&&d.hp>0&&(d.hp<xf||d.cage>=0)){const C=jr(h.x,h.y+(x?.45:.95)*f,h.z),L=nw(b);L.querySelectorAll("i").forEach((k,I)=>k.style.setProperty("--f",String(Math.max(0,Math.min(1,(d.hp-I*ds)/ds))))),Xs(L,C.x-34,C.y-18),L.style.display="flex"}if(i.phase===mn||a===d.role&&b!==ot||a===It){const C=jr(h.x,h.y,h.z),L=iw(b);L.textContent=d.name,Xs(L,C.x,C.y+4),L.style.transform+=" translateX(-50%)"}}i.npcs.forEach((_,b)=>{const d="n"+b;l.add(d);const h=Gh(d,_.x/1e3,_.z/1e3,s,r);if(!Vh(h.x,h.z)){es.move(h.shadow,h.x,h.z,0);return}if(Math.abs(_.x/1e3-h.x)+Math.abs(_.z/1e3-h.z)>.01&&(h.phase=(h.phase+e/.36)%1),fi.put(`vs_${mS[_.kind]}`,h.x,Math.sin(Math.PI*h.phase)*.05,h.z,.72*h.facing),es.move(h.shadow,h.x,h.z,.36),i.tick-_.say<tS){const R=jr(h.x,1.45*f,h.z),T=rw(b),y=Wh[_.set][_.line%Wh[_.set].length];T.textContent!==y&&(T.textContent=y),Xs(T,R.x,R.y),T.style.transform+=" translate(-50%, -100%)"}});for(const[_,b]of oo)l.has(_)||es.move(b.shadow,b.x,b.z,0);for(let _=0;_<i.items.length;_+=3){const b=i.items[_];fi.put(vr[b],i.items[_+1]/1e3,.05,i.items[_+2]/1e3,b>=10?.5:.42)}for(let _=0;_<i.torches.length;_+=3){const b=i.torches[_]/1e3,d=i.torches[_+1]/1e3;fi.put("vs_torch",b,0,d,.32),fi.put("fire_flame",b,.66*f,d,.42+.04*Math.sin(t/80+_))}if(c||Ga){for(let _=0;_<i.trail.length;_+=3){const b=i.tick-i.trail[_+2],d=(o&&Wt(o,"nose")?60:30)*Si-b;d>0&&fi.put("vs_goo",i.trail[_]/1e3,.02,i.trail[_+1]/1e3,.45*Math.min(1,d/100))}for(let _=0;_<i.alerts.length;_+=3)if(i.tick-i.alerts[_+2]<$m){const b=jr(i.alerts[_]/1e3,1.2*f,i.alerts[_+1]/1e3);Xs(sw(_),b.x-14,b.y-40)}}if(fi.end(),St.cages.forEach((_,b)=>{const h=Object.values(i.players).some(A=>A.cage===b&&A.hp>A.burnTo)?.7+.06*Math.sin(t/90+b):.28;o0.set(b,_.x/1e3+r.rx*sl.x*Ta,sl.y*(Ta/1.9)*f,_.z/1e3+r.rz*sl.x*Ta,h)}),XS.update(i,ot,t),JS.update(i.phase!==mn,(o==null?void 0:o.role)??It),i.phase!==mn){const _=jr(St.throne.x/1e3,0,St.throne.z/1e3+.3);Ki.style.display="flex",Ki.style.transform=`translate(${_.x}px, ${_.y}px) translate(-50%, 0)`,ZS.forEach((b,d)=>b.classList.toggle("on",!!(i.delivered&1<<d)))}else Ki.style.display="none";const m=o&&o.role!==It?ot:[vi(i),...i.order].find(_=>i.players[_]&&i.players[_].role!==It),p=m?oo.get(String(m)):void 0;Xt.update(e,p?new te(p.x,0,p.z):Xt.focus),KS.apply(Tt.uTint.value,Tt.uDesat,Nn.background,Tt.uVig),Xa.getDrawingBufferSize(Tt.uRes.value),Tt.uYaw.value=Xt.yaw,jS.update(Xt.yaw),Xa.render(Nn,Xt.camera),Af.style.display!=="none"&&(Af.textContent=`room ${vo} · ${Js} · ${Object.keys(i.players).length} players · tick ${i.tick} · ping ${Math.round((Ft==null?void 0:Ft.ping())??0)} ms`),Gt.endFrame(),requestAnimationFrame(f0)}requestAnimationFrame(f0);
