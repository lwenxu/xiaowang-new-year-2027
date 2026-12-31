(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))i(s);new MutationObserver(s=>{for(const r of s)if(r.type==="childList")for(const o of r.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&i(o)}).observe(document,{childList:!0,subtree:!0});function n(s){const r={};return s.integrity&&(r.integrity=s.integrity),s.referrerPolicy&&(r.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?r.credentials="include":s.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function i(s){if(s.ep)return;s.ep=!0;const r=n(s);fetch(s.href,r)}})();/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const du="170",q1=0,Fd=1,Y1=2,F0=1,j1=2,Li=3,hs=0,mn=1,wn=2,as=0,xr=1,fi=2,kd=3,Nd=4,$1=5,ws=100,K1=101,Z1=102,J1=103,Q1=104,t_=200,e_=201,n_=202,i_=203,$l=204,Kl=205,s_=206,r_=207,o_=208,a_=209,c_=210,l_=211,h_=212,u_=213,d_=214,Zl=0,Jl=1,Ql=2,Tr=3,th=4,eh=5,nh=6,ih=7,k0=0,f_=1,p_=2,ki=0,m_=1,g_=2,__=3,v_=4,y_=5,x_=6,M_=7,N0=300,Ar=301,Cr=302,sh=303,rh=304,rc=306,oh=1e3,Di=1001,ah=1002,Tn=1003,S_=1004,Qo=1005,ln=1006,Uc=1007,hi=1008,mi=1009,B0=1010,O0=1011,Lo=1012,fu=1013,Os=1014,ui=1015,Xr=1016,pu=1017,mu=1018,Pr=1020,z0=35902,G0=1021,V0=1022,zn=1023,H0=1024,W0=1025,Mr=1026,Rr=1027,X0=1028,gu=1029,q0=1030,_u=1031,vu=1033,ka=33776,Na=33777,Ba=33778,Oa=33779,ch=35840,lh=35841,hh=35842,uh=35843,dh=36196,fh=37492,ph=37496,mh=37808,gh=37809,_h=37810,vh=37811,yh=37812,xh=37813,Mh=37814,Sh=37815,bh=37816,Eh=37817,wh=37818,Th=37819,Ah=37820,Ch=37821,za=36492,Ph=36494,Rh=36495,Y0=36283,Lh=36284,Ih=36285,Dh=36286,b_=3200,E_=3201,w_=0,T_=1,rs="",Ye="srgb",qr="srgb-linear",oc="linear",re="srgb",$s=7680,Bd=519,A_=512,C_=513,P_=514,j0=515,R_=516,L_=517,I_=518,D_=519,Od=35044,U_=35048,Ui="300 es",Fi=2e3,qa=2001;class Yr{addEventListener(t,n){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(n)===-1&&i[t].push(n)}hasEventListener(t,n){if(this._listeners===void 0)return!1;const i=this._listeners;return i[t]!==void 0&&i[t].indexOf(n)!==-1}removeEventListener(t,n){if(this._listeners===void 0)return;const s=this._listeners[t];if(s!==void 0){const r=s.indexOf(n);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;const i=this._listeners[t.type];if(i!==void 0){t.target=this;const s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}}const Ke=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let zd=1234567;const wo=Math.PI/180,Io=180/Math.PI;function jr(){const e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Ke[e&255]+Ke[e>>8&255]+Ke[e>>16&255]+Ke[e>>24&255]+"-"+Ke[t&255]+Ke[t>>8&255]+"-"+Ke[t>>16&15|64]+Ke[t>>24&255]+"-"+Ke[n&63|128]+Ke[n>>8&255]+"-"+Ke[n>>16&255]+Ke[n>>24&255]+Ke[i&255]+Ke[i>>8&255]+Ke[i>>16&255]+Ke[i>>24&255]).toLowerCase()}function cn(e,t,n){return Math.max(t,Math.min(n,e))}function yu(e,t){return(e%t+t)%t}function F_(e,t,n,i,s){return i+(e-t)*(s-i)/(n-t)}function k_(e,t,n){return e!==t?(n-e)/(t-e):0}function To(e,t,n){return(1-n)*e+n*t}function N_(e,t,n,i){return To(e,t,1-Math.exp(-n*i))}function B_(e,t=1){return t-Math.abs(yu(e,t*2)-t)}function O_(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t),e*e*(3-2*e))}function z_(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t),e*e*e*(e*(e*6-15)+10))}function G_(e,t){return e+Math.floor(Math.random()*(t-e+1))}function V_(e,t){return e+Math.random()*(t-e)}function H_(e){return e*(.5-Math.random())}function W_(e){e!==void 0&&(zd=e);let t=zd+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function X_(e){return e*wo}function q_(e){return e*Io}function Y_(e){return(e&e-1)===0&&e!==0}function j_(e){return Math.pow(2,Math.ceil(Math.log(e)/Math.LN2))}function $_(e){return Math.pow(2,Math.floor(Math.log(e)/Math.LN2))}function K_(e,t,n,i,s){const r=Math.cos,o=Math.sin,a=r(n/2),c=o(n/2),l=r((t+i)/2),h=o((t+i)/2),u=r((t-i)/2),d=o((t-i)/2),f=r((i-t)/2),m=o((i-t)/2);switch(s){case"XYX":e.set(a*h,c*u,c*d,a*l);break;case"YZY":e.set(c*d,a*h,c*u,a*l);break;case"ZXZ":e.set(c*u,c*d,a*h,a*l);break;case"XZX":e.set(a*h,c*m,c*f,a*l);break;case"YXY":e.set(c*f,a*h,c*m,a*l);break;case"ZYZ":e.set(c*m,c*f,a*h,a*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function mr(e,t){switch(t.constructor){case Float32Array:return e;case Uint32Array:return e/4294967295;case Uint16Array:return e/65535;case Uint8Array:return e/255;case Int32Array:return Math.max(e/2147483647,-1);case Int16Array:return Math.max(e/32767,-1);case Int8Array:return Math.max(e/127,-1);default:throw new Error("Invalid component type.")}}function sn(e,t){switch(t.constructor){case Float32Array:return e;case Uint32Array:return Math.round(e*4294967295);case Uint16Array:return Math.round(e*65535);case Uint8Array:return Math.round(e*255);case Int32Array:return Math.round(e*2147483647);case Int16Array:return Math.round(e*32767);case Int8Array:return Math.round(e*127);default:throw new Error("Invalid component type.")}}const Ni={DEG2RAD:wo,RAD2DEG:Io,generateUUID:jr,clamp:cn,euclideanModulo:yu,mapLinear:F_,inverseLerp:k_,lerp:To,damp:N_,pingpong:B_,smoothstep:O_,smootherstep:z_,randInt:G_,randFloat:V_,randFloatSpread:H_,seededRandom:W_,degToRad:X_,radToDeg:q_,isPowerOfTwo:Y_,ceilPowerOfTwo:j_,floorPowerOfTwo:$_,setQuaternionFromProperEuler:K_,normalize:sn,denormalize:mr};class Gt{constructor(t=0,n=0){Gt.prototype.isVector2=!0,this.x=t,this.y=n}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,n){return this.x=t,this.y=n,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,n){switch(t){case 0:this.x=n;break;case 1:this.y=n;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,n){return this.x=t.x+n.x,this.y=t.y+n.y,this}addScaledVector(t,n){return this.x+=t.x*n,this.y+=t.y*n,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,n){return this.x=t.x-n.x,this.y=t.y-n.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const n=this.x,i=this.y,s=t.elements;return this.x=s[0]*n+s[3]*i+s[6],this.y=s[1]*n+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,n){return this.x=Math.max(t.x,Math.min(n.x,this.x)),this.y=Math.max(t.y,Math.min(n.y,this.y)),this}clampScalar(t,n){return this.x=Math.max(t,Math.min(n,this.x)),this.y=Math.max(t,Math.min(n,this.y)),this}clampLength(t,n){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(n,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const n=Math.sqrt(this.lengthSq()*t.lengthSq());if(n===0)return Math.PI/2;const i=this.dot(t)/n;return Math.acos(cn(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const n=this.x-t.x,i=this.y-t.y;return n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,n){return this.x+=(t.x-this.x)*n,this.y+=(t.y-this.y)*n,this}lerpVectors(t,n,i){return this.x=t.x+(n.x-t.x)*i,this.y=t.y+(n.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,n=0){return this.x=t[n],this.y=t[n+1],this}toArray(t=[],n=0){return t[n]=this.x,t[n+1]=this.y,t}fromBufferAttribute(t,n){return this.x=t.getX(n),this.y=t.getY(n),this}rotateAround(t,n){const i=Math.cos(n),s=Math.sin(n),r=this.x-t.x,o=this.y-t.y;return this.x=r*i-o*s+t.x,this.y=r*s+o*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Bt{constructor(t,n,i,s,r,o,a,c,l){Bt.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,n,i,s,r,o,a,c,l)}set(t,n,i,s,r,o,a,c,l){const h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=n,h[4]=r,h[5]=c,h[6]=i,h[7]=o,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const n=this.elements,i=t.elements;return n[0]=i[0],n[1]=i[1],n[2]=i[2],n[3]=i[3],n[4]=i[4],n[5]=i[5],n[6]=i[6],n[7]=i[7],n[8]=i[8],this}extractBasis(t,n,i){return t.setFromMatrix3Column(this,0),n.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const n=t.elements;return this.set(n[0],n[4],n[8],n[1],n[5],n[9],n[2],n[6],n[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,n){const i=t.elements,s=n.elements,r=this.elements,o=i[0],a=i[3],c=i[6],l=i[1],h=i[4],u=i[7],d=i[2],f=i[5],m=i[8],_=s[0],g=s[3],p=s[6],b=s[1],y=s[4],v=s[7],I=s[2],S=s[5],T=s[8];return r[0]=o*_+a*b+c*I,r[3]=o*g+a*y+c*S,r[6]=o*p+a*v+c*T,r[1]=l*_+h*b+u*I,r[4]=l*g+h*y+u*S,r[7]=l*p+h*v+u*T,r[2]=d*_+f*b+m*I,r[5]=d*g+f*y+m*S,r[8]=d*p+f*v+m*T,this}multiplyScalar(t){const n=this.elements;return n[0]*=t,n[3]*=t,n[6]*=t,n[1]*=t,n[4]*=t,n[7]*=t,n[2]*=t,n[5]*=t,n[8]*=t,this}determinant(){const t=this.elements,n=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8];return n*o*h-n*a*l-i*r*h+i*a*c+s*r*l-s*o*c}invert(){const t=this.elements,n=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],u=h*o-a*l,d=a*c-h*r,f=l*r-o*c,m=n*u+i*d+s*f;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);const _=1/m;return t[0]=u*_,t[1]=(s*l-h*i)*_,t[2]=(a*i-s*o)*_,t[3]=d*_,t[4]=(h*n-s*c)*_,t[5]=(s*r-a*n)*_,t[6]=f*_,t[7]=(i*c-l*n)*_,t[8]=(o*n-i*r)*_,this}transpose(){let t;const n=this.elements;return t=n[1],n[1]=n[3],n[3]=t,t=n[2],n[2]=n[6],n[6]=t,t=n[5],n[5]=n[7],n[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const n=this.elements;return t[0]=n[0],t[1]=n[3],t[2]=n[6],t[3]=n[1],t[4]=n[4],t[5]=n[7],t[6]=n[2],t[7]=n[5],t[8]=n[8],this}setUvTransform(t,n,i,s,r,o,a){const c=Math.cos(r),l=Math.sin(r);return this.set(i*c,i*l,-i*(c*o+l*a)+o+t,-s*l,s*c,-s*(-l*o+c*a)+a+n,0,0,1),this}scale(t,n){return this.premultiply(Fc.makeScale(t,n)),this}rotate(t){return this.premultiply(Fc.makeRotation(-t)),this}translate(t,n){return this.premultiply(Fc.makeTranslation(t,n)),this}makeTranslation(t,n){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,n,0,0,1),this}makeRotation(t){const n=Math.cos(t),i=Math.sin(t);return this.set(n,-i,0,i,n,0,0,0,1),this}makeScale(t,n){return this.set(t,0,0,0,n,0,0,0,1),this}equals(t){const n=this.elements,i=t.elements;for(let s=0;s<9;s++)if(n[s]!==i[s])return!1;return!0}fromArray(t,n=0){for(let i=0;i<9;i++)this.elements[i]=t[i+n];return this}toArray(t=[],n=0){const i=this.elements;return t[n]=i[0],t[n+1]=i[1],t[n+2]=i[2],t[n+3]=i[3],t[n+4]=i[4],t[n+5]=i[5],t[n+6]=i[6],t[n+7]=i[7],t[n+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const Fc=new Bt;function $0(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}function Ya(e){return document.createElementNS("http://www.w3.org/1999/xhtml",e)}function Z_(){const e=Ya("canvas");return e.style.display="block",e}const Gd={};function xo(e){e in Gd||(Gd[e]=!0,console.warn(e))}function J_(e,t,n){return new Promise(function(i,s){function r(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:s();break;case e.TIMEOUT_EXPIRED:setTimeout(r,n);break;default:i()}}setTimeout(r,n)})}function Q_(e){const t=e.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function t2(e){const t=e.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}const $t={enabled:!0,workingColorSpace:qr,spaces:{},convert:function(e,t,n){return this.enabled===!1||t===n||!t||!n||(this.spaces[t].transfer===re&&(e.r=Bi(e.r),e.g=Bi(e.g),e.b=Bi(e.b)),this.spaces[t].primaries!==this.spaces[n].primaries&&(e.applyMatrix3(this.spaces[t].toXYZ),e.applyMatrix3(this.spaces[n].fromXYZ)),this.spaces[n].transfer===re&&(e.r=Sr(e.r),e.g=Sr(e.g),e.b=Sr(e.b))),e},fromWorkingColorSpace:function(e,t){return this.convert(e,this.workingColorSpace,t)},toWorkingColorSpace:function(e,t){return this.convert(e,t,this.workingColorSpace)},getPrimaries:function(e){return this.spaces[e].primaries},getTransfer:function(e){return e===rs?oc:this.spaces[e].transfer},getLuminanceCoefficients:function(e,t=this.workingColorSpace){return e.fromArray(this.spaces[t].luminanceCoefficients)},define:function(e){Object.assign(this.spaces,e)},_getMatrix:function(e,t,n){return e.copy(this.spaces[t].toXYZ).multiply(this.spaces[n].fromXYZ)},_getDrawingBufferColorSpace:function(e){return this.spaces[e].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(e=this.workingColorSpace){return this.spaces[e].workingColorSpaceConfig.unpackColorSpace}};function Bi(e){return e<.04045?e*.0773993808:Math.pow(e*.9478672986+.0521327014,2.4)}function Sr(e){return e<.0031308?e*12.92:1.055*Math.pow(e,.41666)-.055}const Vd=[.64,.33,.3,.6,.15,.06],Hd=[.2126,.7152,.0722],Wd=[.3127,.329],Xd=new Bt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),qd=new Bt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);$t.define({[qr]:{primaries:Vd,whitePoint:Wd,transfer:oc,toXYZ:Xd,fromXYZ:qd,luminanceCoefficients:Hd,workingColorSpaceConfig:{unpackColorSpace:Ye},outputColorSpaceConfig:{drawingBufferColorSpace:Ye}},[Ye]:{primaries:Vd,whitePoint:Wd,transfer:re,toXYZ:Xd,fromXYZ:qd,luminanceCoefficients:Hd,outputColorSpaceConfig:{drawingBufferColorSpace:Ye}}});let Ks;class e2{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Ks===void 0&&(Ks=Ya("canvas")),Ks.width=t.width,Ks.height=t.height;const i=Ks.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),n=Ks}return n.width>2048||n.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),n.toDataURL("image/jpeg",.6)):n.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const n=Ya("canvas");n.width=t.width,n.height=t.height;const i=n.getContext("2d");i.drawImage(t,0,0,t.width,t.height);const s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Bi(r[o]/255)*255;return i.putImageData(s,0,0),n}else if(t.data){const n=t.data.slice(0);for(let i=0;i<n.length;i++)n instanceof Uint8Array||n instanceof Uint8ClampedArray?n[i]=Math.floor(Bi(n[i]/255)*255):n[i]=Bi(n[i]);return{data:n,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let n2=0;class K0{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:n2++}),this.uuid=jr(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const n=t===void 0||typeof t=="string";if(!n&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(kc(s[o].image)):r.push(kc(s[o]))}else r=kc(s);i.url=r}return n||(t.images[this.uuid]=i),i}}function kc(e){return typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap?e2.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let i2=0;class Ne extends Yr{constructor(t=Ne.DEFAULT_IMAGE,n=Ne.DEFAULT_MAPPING,i=Di,s=Di,r=ln,o=hi,a=zn,c=mi,l=Ne.DEFAULT_ANISOTROPY,h=rs){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:i2++}),this.uuid=jr(),this.name="",this.source=new K0(t),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new Gt(0,0),this.repeat=new Gt(1,1),this.center=new Gt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Bt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){const n=t===void 0||typeof t=="string";if(!n&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),n||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==N0)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case oh:t.x=t.x-Math.floor(t.x);break;case Di:t.x=t.x<0?0:1;break;case ah:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case oh:t.y=t.y-Math.floor(t.y);break;case Di:t.y=t.y<0?0:1;break;case ah:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}Ne.DEFAULT_IMAGE=null;Ne.DEFAULT_MAPPING=N0;Ne.DEFAULT_ANISOTROPY=1;class Pe{constructor(t=0,n=0,i=0,s=1){Pe.prototype.isVector4=!0,this.x=t,this.y=n,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,n,i,s){return this.x=t,this.y=n,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,n){switch(t){case 0:this.x=n;break;case 1:this.y=n;break;case 2:this.z=n;break;case 3:this.w=n;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,n){return this.x=t.x+n.x,this.y=t.y+n.y,this.z=t.z+n.z,this.w=t.w+n.w,this}addScaledVector(t,n){return this.x+=t.x*n,this.y+=t.y*n,this.z+=t.z*n,this.w+=t.w*n,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,n){return this.x=t.x-n.x,this.y=t.y-n.y,this.z=t.z-n.z,this.w=t.w-n.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const n=this.x,i=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*n+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*n+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*n+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*n+o[7]*i+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const n=Math.sqrt(1-t.w*t.w);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let n,i,s,r;const c=t.elements,l=c[0],h=c[4],u=c[8],d=c[1],f=c[5],m=c[9],_=c[2],g=c[6],p=c[10];if(Math.abs(h-d)<.01&&Math.abs(u-_)<.01&&Math.abs(m-g)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+_)<.1&&Math.abs(m+g)<.1&&Math.abs(l+f+p-3)<.1)return this.set(1,0,0,0),this;n=Math.PI;const y=(l+1)/2,v=(f+1)/2,I=(p+1)/2,S=(h+d)/4,T=(u+_)/4,P=(m+g)/4;return y>v&&y>I?y<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(y),s=S/i,r=T/i):v>I?v<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(v),i=S/s,r=P/s):I<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(I),i=T/r,s=P/r),this.set(i,s,r,n),this}let b=Math.sqrt((g-m)*(g-m)+(u-_)*(u-_)+(d-h)*(d-h));return Math.abs(b)<.001&&(b=1),this.x=(g-m)/b,this.y=(u-_)/b,this.z=(d-h)/b,this.w=Math.acos((l+f+p-1)/2),this}setFromMatrixPosition(t){const n=t.elements;return this.x=n[12],this.y=n[13],this.z=n[14],this.w=n[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,n){return this.x=Math.max(t.x,Math.min(n.x,this.x)),this.y=Math.max(t.y,Math.min(n.y,this.y)),this.z=Math.max(t.z,Math.min(n.z,this.z)),this.w=Math.max(t.w,Math.min(n.w,this.w)),this}clampScalar(t,n){return this.x=Math.max(t,Math.min(n,this.x)),this.y=Math.max(t,Math.min(n,this.y)),this.z=Math.max(t,Math.min(n,this.z)),this.w=Math.max(t,Math.min(n,this.w)),this}clampLength(t,n){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(n,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,n){return this.x+=(t.x-this.x)*n,this.y+=(t.y-this.y)*n,this.z+=(t.z-this.z)*n,this.w+=(t.w-this.w)*n,this}lerpVectors(t,n,i){return this.x=t.x+(n.x-t.x)*i,this.y=t.y+(n.y-t.y)*i,this.z=t.z+(n.z-t.z)*i,this.w=t.w+(n.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,n=0){return this.x=t[n],this.y=t[n+1],this.z=t[n+2],this.w=t[n+3],this}toArray(t=[],n=0){return t[n]=this.x,t[n+1]=this.y,t[n+2]=this.z,t[n+3]=this.w,t}fromBufferAttribute(t,n){return this.x=t.getX(n),this.y=t.getY(n),this.z=t.getZ(n),this.w=t.getW(n),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class s2 extends Yr{constructor(t=1,n=1,i={}){super(),this.isRenderTarget=!0,this.width=t,this.height=n,this.depth=1,this.scissor=new Pe(0,0,t,n),this.scissorTest=!1,this.viewport=new Pe(0,0,t,n);const s={width:t,height:n,depth:1};i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:ln,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},i);const r=new Ne(s,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace);r.flipY=!1,r.generateMipmaps=i.generateMipmaps,r.internalFormat=i.internalFormat,this.textures=[];const o=i.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.depthTexture=i.depthTexture,this.samples=i.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,n,i=1){if(this.width!==t||this.height!==n||this.depth!==i){this.width=t,this.height=n,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=n,this.textures[s].image.depth=i;this.dispose()}this.viewport.set(0,0,t,n),this.scissor.set(0,0,t,n)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let i=0,s=t.textures.length;i<s;i++)this.textures[i]=t.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0;const n=Object.assign({},t.texture.image);return this.texture.source=new K0(n),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class us extends s2{constructor(t=1,n=1,i={}){super(t,n,i),this.isWebGLRenderTarget=!0}}class Z0 extends Ne{constructor(t=null,n=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:n,height:i,depth:s},this.magFilter=Tn,this.minFilter=Tn,this.wrapR=Di,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class r2 extends Ne{constructor(t=null,n=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:n,height:i,depth:s},this.magFilter=Tn,this.minFilter=Tn,this.wrapR=Di,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Oo{constructor(t=0,n=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=n,this._z=i,this._w=s}static slerpFlat(t,n,i,s,r,o,a){let c=i[s+0],l=i[s+1],h=i[s+2],u=i[s+3];const d=r[o+0],f=r[o+1],m=r[o+2],_=r[o+3];if(a===0){t[n+0]=c,t[n+1]=l,t[n+2]=h,t[n+3]=u;return}if(a===1){t[n+0]=d,t[n+1]=f,t[n+2]=m,t[n+3]=_;return}if(u!==_||c!==d||l!==f||h!==m){let g=1-a;const p=c*d+l*f+h*m+u*_,b=p>=0?1:-1,y=1-p*p;if(y>Number.EPSILON){const I=Math.sqrt(y),S=Math.atan2(I,p*b);g=Math.sin(g*S)/I,a=Math.sin(a*S)/I}const v=a*b;if(c=c*g+d*v,l=l*g+f*v,h=h*g+m*v,u=u*g+_*v,g===1-a){const I=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=I,l*=I,h*=I,u*=I}}t[n]=c,t[n+1]=l,t[n+2]=h,t[n+3]=u}static multiplyQuaternionsFlat(t,n,i,s,r,o){const a=i[s],c=i[s+1],l=i[s+2],h=i[s+3],u=r[o],d=r[o+1],f=r[o+2],m=r[o+3];return t[n]=a*m+h*u+c*f-l*d,t[n+1]=c*m+h*d+l*u-a*f,t[n+2]=l*m+h*f+a*d-c*u,t[n+3]=h*m-a*u-c*d-l*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,n,i,s){return this._x=t,this._y=n,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,n=!0){const i=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,c=Math.sin,l=a(i/2),h=a(s/2),u=a(r/2),d=c(i/2),f=c(s/2),m=c(r/2);switch(o){case"XYZ":this._x=d*h*u+l*f*m,this._y=l*f*u-d*h*m,this._z=l*h*m+d*f*u,this._w=l*h*u-d*f*m;break;case"YXZ":this._x=d*h*u+l*f*m,this._y=l*f*u-d*h*m,this._z=l*h*m-d*f*u,this._w=l*h*u+d*f*m;break;case"ZXY":this._x=d*h*u-l*f*m,this._y=l*f*u+d*h*m,this._z=l*h*m+d*f*u,this._w=l*h*u-d*f*m;break;case"ZYX":this._x=d*h*u-l*f*m,this._y=l*f*u+d*h*m,this._z=l*h*m-d*f*u,this._w=l*h*u+d*f*m;break;case"YZX":this._x=d*h*u+l*f*m,this._y=l*f*u+d*h*m,this._z=l*h*m-d*f*u,this._w=l*h*u-d*f*m;break;case"XZY":this._x=d*h*u-l*f*m,this._y=l*f*u-d*h*m,this._z=l*h*m+d*f*u,this._w=l*h*u+d*f*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return n===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,n){const i=n/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){const n=t.elements,i=n[0],s=n[4],r=n[8],o=n[1],a=n[5],c=n[9],l=n[2],h=n[6],u=n[10],d=i+a+u;if(d>0){const f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-c)*f,this._y=(r-l)*f,this._z=(o-s)*f}else if(i>a&&i>u){const f=2*Math.sqrt(1+i-a-u);this._w=(h-c)/f,this._x=.25*f,this._y=(s+o)/f,this._z=(r+l)/f}else if(a>u){const f=2*Math.sqrt(1+a-i-u);this._w=(r-l)/f,this._x=(s+o)/f,this._y=.25*f,this._z=(c+h)/f}else{const f=2*Math.sqrt(1+u-i-a);this._w=(o-s)/f,this._x=(r+l)/f,this._y=(c+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,n){let i=t.dot(n)+1;return i<Number.EPSILON?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*n.z-t.z*n.y,this._y=t.z*n.x-t.x*n.z,this._z=t.x*n.y-t.y*n.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(cn(this.dot(t),-1,1)))}rotateTowards(t,n){const i=this.angleTo(t);if(i===0)return this;const s=Math.min(1,n/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,n){const i=t._x,s=t._y,r=t._z,o=t._w,a=n._x,c=n._y,l=n._z,h=n._w;return this._x=i*h+o*a+s*l-r*c,this._y=s*h+o*c+r*a-i*l,this._z=r*h+o*l+i*c-s*a,this._w=o*h-i*a-s*c-r*l,this._onChangeCallback(),this}slerp(t,n){if(n===0)return this;if(n===1)return this.copy(t);const i=this._x,s=this._y,r=this._z,o=this._w;let a=o*t._w+i*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=i,this._y=s,this._z=r,this;const c=1-a*a;if(c<=Number.EPSILON){const f=1-n;return this._w=f*o+n*this._w,this._x=f*i+n*this._x,this._y=f*s+n*this._y,this._z=f*r+n*this._z,this.normalize(),this}const l=Math.sqrt(c),h=Math.atan2(l,a),u=Math.sin((1-n)*h)/l,d=Math.sin(n*h)/l;return this._w=o*u+this._w*d,this._x=i*u+this._x*d,this._y=s*u+this._y*d,this._z=r*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(t,n,i){return this.copy(t).slerp(n,i)}random(){const t=2*Math.PI*Math.random(),n=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(n),r*Math.cos(n))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,n=0){return this._x=t[n],this._y=t[n+1],this._z=t[n+2],this._w=t[n+3],this._onChangeCallback(),this}toArray(t=[],n=0){return t[n]=this._x,t[n+1]=this._y,t[n+2]=this._z,t[n+3]=this._w,t}fromBufferAttribute(t,n){return this._x=t.getX(n),this._y=t.getY(n),this._z=t.getZ(n),this._w=t.getW(n),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class U{constructor(t=0,n=0,i=0){U.prototype.isVector3=!0,this.x=t,this.y=n,this.z=i}set(t,n,i){return i===void 0&&(i=this.z),this.x=t,this.y=n,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,n){switch(t){case 0:this.x=n;break;case 1:this.y=n;break;case 2:this.z=n;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,n){return this.x=t.x+n.x,this.y=t.y+n.y,this.z=t.z+n.z,this}addScaledVector(t,n){return this.x+=t.x*n,this.y+=t.y*n,this.z+=t.z*n,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,n){return this.x=t.x-n.x,this.y=t.y-n.y,this.z=t.z-n.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,n){return this.x=t.x*n.x,this.y=t.y*n.y,this.z=t.z*n.z,this}applyEuler(t){return this.applyQuaternion(Yd.setFromEuler(t))}applyAxisAngle(t,n){return this.applyQuaternion(Yd.setFromAxisAngle(t,n))}applyMatrix3(t){const n=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*n+r[3]*i+r[6]*s,this.y=r[1]*n+r[4]*i+r[7]*s,this.z=r[2]*n+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const n=this.x,i=this.y,s=this.z,r=t.elements,o=1/(r[3]*n+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*n+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*n+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*n+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(t){const n=this.x,i=this.y,s=this.z,r=t.x,o=t.y,a=t.z,c=t.w,l=2*(o*s-a*i),h=2*(a*n-r*s),u=2*(r*i-o*n);return this.x=n+c*l+o*u-a*h,this.y=i+c*h+a*l-r*u,this.z=s+c*u+r*h-o*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const n=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*n+r[4]*i+r[8]*s,this.y=r[1]*n+r[5]*i+r[9]*s,this.z=r[2]*n+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,n){return this.x=Math.max(t.x,Math.min(n.x,this.x)),this.y=Math.max(t.y,Math.min(n.y,this.y)),this.z=Math.max(t.z,Math.min(n.z,this.z)),this}clampScalar(t,n){return this.x=Math.max(t,Math.min(n,this.x)),this.y=Math.max(t,Math.min(n,this.y)),this.z=Math.max(t,Math.min(n,this.z)),this}clampLength(t,n){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(n,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,n){return this.x+=(t.x-this.x)*n,this.y+=(t.y-this.y)*n,this.z+=(t.z-this.z)*n,this}lerpVectors(t,n,i){return this.x=t.x+(n.x-t.x)*i,this.y=t.y+(n.y-t.y)*i,this.z=t.z+(n.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,n){const i=t.x,s=t.y,r=t.z,o=n.x,a=n.y,c=n.z;return this.x=s*c-r*a,this.y=r*o-i*c,this.z=i*a-s*o,this}projectOnVector(t){const n=t.lengthSq();if(n===0)return this.set(0,0,0);const i=t.dot(this)/n;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return Nc.copy(this).projectOnVector(t),this.sub(Nc)}reflect(t){return this.sub(Nc.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const n=Math.sqrt(this.lengthSq()*t.lengthSq());if(n===0)return Math.PI/2;const i=this.dot(t)/n;return Math.acos(cn(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const n=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return n*n+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,n,i){const s=Math.sin(n)*t;return this.x=s*Math.sin(i),this.y=Math.cos(n)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,n,i){return this.x=t*Math.sin(n),this.y=i,this.z=t*Math.cos(n),this}setFromMatrixPosition(t){const n=t.elements;return this.x=n[12],this.y=n[13],this.z=n[14],this}setFromMatrixScale(t){const n=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=n,this.y=i,this.z=s,this}setFromMatrixColumn(t,n){return this.fromArray(t.elements,n*4)}setFromMatrix3Column(t,n){return this.fromArray(t.elements,n*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,n=0){return this.x=t[n],this.y=t[n+1],this.z=t[n+2],this}toArray(t=[],n=0){return t[n]=this.x,t[n+1]=this.y,t[n+2]=this.z,t}fromBufferAttribute(t,n){return this.x=t.getX(n),this.y=t.getY(n),this.z=t.getZ(n),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,n=Math.random()*2-1,i=Math.sqrt(1-n*n);return this.x=i*Math.cos(t),this.y=n,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Nc=new U,Yd=new Oo;class zo{constructor(t=new U(1/0,1/0,1/0),n=new U(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=n}set(t,n){return this.min.copy(t),this.max.copy(n),this}setFromArray(t){this.makeEmpty();for(let n=0,i=t.length;n<i;n+=3)this.expandByPoint(qn.fromArray(t,n));return this}setFromBufferAttribute(t){this.makeEmpty();for(let n=0,i=t.count;n<i;n++)this.expandByPoint(qn.fromBufferAttribute(t,n));return this}setFromPoints(t){this.makeEmpty();for(let n=0,i=t.length;n<i;n++)this.expandByPoint(t[n]);return this}setFromCenterAndSize(t,n){const i=qn.copy(n).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,n=!1){return this.makeEmpty(),this.expandByObject(t,n)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,n=!1){t.updateWorldMatrix(!1,!1);const i=t.geometry;if(i!==void 0){const r=i.getAttribute("position");if(n===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,qn):qn.fromBufferAttribute(r,o),qn.applyMatrix4(t.matrixWorld),this.expandByPoint(qn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),ta.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),ta.copy(i.boundingBox)),ta.applyMatrix4(t.matrixWorld),this.union(ta)}const s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],n);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,n){return n.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,qn),qn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let n,i;return t.normal.x>0?(n=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(n=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(n+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(n+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(n+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(n+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),n<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(ho),ea.subVectors(this.max,ho),Zs.subVectors(t.a,ho),Js.subVectors(t.b,ho),Qs.subVectors(t.c,ho),Yi.subVectors(Js,Zs),ji.subVectors(Qs,Js),gs.subVectors(Zs,Qs);let n=[0,-Yi.z,Yi.y,0,-ji.z,ji.y,0,-gs.z,gs.y,Yi.z,0,-Yi.x,ji.z,0,-ji.x,gs.z,0,-gs.x,-Yi.y,Yi.x,0,-ji.y,ji.x,0,-gs.y,gs.x,0];return!Bc(n,Zs,Js,Qs,ea)||(n=[1,0,0,0,1,0,0,0,1],!Bc(n,Zs,Js,Qs,ea))?!1:(na.crossVectors(Yi,ji),n=[na.x,na.y,na.z],Bc(n,Zs,Js,Qs,ea))}clampPoint(t,n){return n.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,qn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(qn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Ei[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Ei[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Ei[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Ei[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Ei[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Ei[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Ei[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Ei[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Ei),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}}const Ei=[new U,new U,new U,new U,new U,new U,new U,new U],qn=new U,ta=new zo,Zs=new U,Js=new U,Qs=new U,Yi=new U,ji=new U,gs=new U,ho=new U,ea=new U,na=new U,_s=new U;function Bc(e,t,n,i,s){for(let r=0,o=e.length-3;r<=o;r+=3){_s.fromArray(e,r);const a=s.x*Math.abs(_s.x)+s.y*Math.abs(_s.y)+s.z*Math.abs(_s.z),c=t.dot(_s),l=n.dot(_s),h=i.dot(_s);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}const o2=new zo,uo=new U,Oc=new U;class ac{constructor(t=new U,n=-1){this.isSphere=!0,this.center=t,this.radius=n}set(t,n){return this.center.copy(t),this.radius=n,this}setFromPoints(t,n){const i=this.center;n!==void 0?i.copy(n):o2.setFromPoints(t).getCenter(i);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const n=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=n*n}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,n){const i=this.center.distanceToSquared(t);return n.copy(t),i>this.radius*this.radius&&(n.sub(this.center).normalize(),n.multiplyScalar(this.radius).add(this.center)),n}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;uo.subVectors(t,this.center);const n=uo.lengthSq();if(n>this.radius*this.radius){const i=Math.sqrt(n),s=(i-this.radius)*.5;this.center.addScaledVector(uo,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Oc.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(uo.copy(t.center).add(Oc)),this.expandByPoint(uo.copy(t.center).sub(Oc))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}}const wi=new U,zc=new U,ia=new U,$i=new U,Gc=new U,sa=new U,Vc=new U;class cc{constructor(t=new U,n=new U(0,0,-1)){this.origin=t,this.direction=n}set(t,n){return this.origin.copy(t),this.direction.copy(n),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,n){return n.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,wi)),this}closestPointToPoint(t,n){n.subVectors(t,this.origin);const i=n.dot(this.direction);return i<0?n.copy(this.origin):n.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const n=wi.subVectors(t,this.origin).dot(this.direction);return n<0?this.origin.distanceToSquared(t):(wi.copy(this.origin).addScaledVector(this.direction,n),wi.distanceToSquared(t))}distanceSqToSegment(t,n,i,s){zc.copy(t).add(n).multiplyScalar(.5),ia.copy(n).sub(t).normalize(),$i.copy(this.origin).sub(zc);const r=t.distanceTo(n)*.5,o=-this.direction.dot(ia),a=$i.dot(this.direction),c=-$i.dot(ia),l=$i.lengthSq(),h=Math.abs(1-o*o);let u,d,f,m;if(h>0)if(u=o*c-a,d=o*a-c,m=r*h,u>=0)if(d>=-m)if(d<=m){const _=1/h;u*=_,d*=_,f=u*(u+o*d+2*a)+d*(o*u+d+2*c)+l}else d=r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*c)+l;else d=-r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*c)+l;else d<=-m?(u=Math.max(0,-(-o*r+a)),d=u>0?-r:Math.min(Math.max(-r,-c),r),f=-u*u+d*(d+2*c)+l):d<=m?(u=0,d=Math.min(Math.max(-r,-c),r),f=d*(d+2*c)+l):(u=Math.max(0,-(o*r+a)),d=u>0?r:Math.min(Math.max(-r,-c),r),f=-u*u+d*(d+2*c)+l);else d=o>0?-r:r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*c)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(zc).addScaledVector(ia,d),f}intersectSphere(t,n){wi.subVectors(t.center,this.origin);const i=wi.dot(this.direction),s=wi.dot(wi)-i*i,r=t.radius*t.radius;if(s>r)return null;const o=Math.sqrt(r-s),a=i-o,c=i+o;return c<0?null:a<0?this.at(c,n):this.at(a,n)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const n=t.normal.dot(this.direction);if(n===0)return t.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(t.normal)+t.constant)/n;return i>=0?i:null}intersectPlane(t,n){const i=this.distanceToPlane(t);return i===null?null:this.at(i,n)}intersectsPlane(t){const n=t.distanceToPoint(this.origin);return n===0||t.normal.dot(this.direction)*n<0}intersectBox(t,n){let i,s,r,o,a,c;const l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return l>=0?(i=(t.min.x-d.x)*l,s=(t.max.x-d.x)*l):(i=(t.max.x-d.x)*l,s=(t.min.x-d.x)*l),h>=0?(r=(t.min.y-d.y)*h,o=(t.max.y-d.y)*h):(r=(t.max.y-d.y)*h,o=(t.min.y-d.y)*h),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(t.min.z-d.z)*u,c=(t.max.z-d.z)*u):(a=(t.max.z-d.z)*u,c=(t.min.z-d.z)*u),i>c||a>s)||((a>i||i!==i)&&(i=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(i>=0?i:s,n)}intersectsBox(t){return this.intersectBox(t,wi)!==null}intersectTriangle(t,n,i,s,r){Gc.subVectors(n,t),sa.subVectors(i,t),Vc.crossVectors(Gc,sa);let o=this.direction.dot(Vc),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;$i.subVectors(this.origin,t);const c=a*this.direction.dot(sa.crossVectors($i,sa));if(c<0)return null;const l=a*this.direction.dot(Gc.cross($i));if(l<0||c+l>o)return null;const h=-a*$i.dot(Vc);return h<0?null:this.at(h/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Me{constructor(t,n,i,s,r,o,a,c,l,h,u,d,f,m,_,g){Me.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,n,i,s,r,o,a,c,l,h,u,d,f,m,_,g)}set(t,n,i,s,r,o,a,c,l,h,u,d,f,m,_,g){const p=this.elements;return p[0]=t,p[4]=n,p[8]=i,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=c,p[2]=l,p[6]=h,p[10]=u,p[14]=d,p[3]=f,p[7]=m,p[11]=_,p[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Me().fromArray(this.elements)}copy(t){const n=this.elements,i=t.elements;return n[0]=i[0],n[1]=i[1],n[2]=i[2],n[3]=i[3],n[4]=i[4],n[5]=i[5],n[6]=i[6],n[7]=i[7],n[8]=i[8],n[9]=i[9],n[10]=i[10],n[11]=i[11],n[12]=i[12],n[13]=i[13],n[14]=i[14],n[15]=i[15],this}copyPosition(t){const n=this.elements,i=t.elements;return n[12]=i[12],n[13]=i[13],n[14]=i[14],this}setFromMatrix3(t){const n=t.elements;return this.set(n[0],n[3],n[6],0,n[1],n[4],n[7],0,n[2],n[5],n[8],0,0,0,0,1),this}extractBasis(t,n,i){return t.setFromMatrixColumn(this,0),n.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(t,n,i){return this.set(t.x,n.x,i.x,0,t.y,n.y,i.y,0,t.z,n.z,i.z,0,0,0,0,1),this}extractRotation(t){const n=this.elements,i=t.elements,s=1/tr.setFromMatrixColumn(t,0).length(),r=1/tr.setFromMatrixColumn(t,1).length(),o=1/tr.setFromMatrixColumn(t,2).length();return n[0]=i[0]*s,n[1]=i[1]*s,n[2]=i[2]*s,n[3]=0,n[4]=i[4]*r,n[5]=i[5]*r,n[6]=i[6]*r,n[7]=0,n[8]=i[8]*o,n[9]=i[9]*o,n[10]=i[10]*o,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,this}makeRotationFromEuler(t){const n=this.elements,i=t.x,s=t.y,r=t.z,o=Math.cos(i),a=Math.sin(i),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){const d=o*h,f=o*u,m=a*h,_=a*u;n[0]=c*h,n[4]=-c*u,n[8]=l,n[1]=f+m*l,n[5]=d-_*l,n[9]=-a*c,n[2]=_-d*l,n[6]=m+f*l,n[10]=o*c}else if(t.order==="YXZ"){const d=c*h,f=c*u,m=l*h,_=l*u;n[0]=d+_*a,n[4]=m*a-f,n[8]=o*l,n[1]=o*u,n[5]=o*h,n[9]=-a,n[2]=f*a-m,n[6]=_+d*a,n[10]=o*c}else if(t.order==="ZXY"){const d=c*h,f=c*u,m=l*h,_=l*u;n[0]=d-_*a,n[4]=-o*u,n[8]=m+f*a,n[1]=f+m*a,n[5]=o*h,n[9]=_-d*a,n[2]=-o*l,n[6]=a,n[10]=o*c}else if(t.order==="ZYX"){const d=o*h,f=o*u,m=a*h,_=a*u;n[0]=c*h,n[4]=m*l-f,n[8]=d*l+_,n[1]=c*u,n[5]=_*l+d,n[9]=f*l-m,n[2]=-l,n[6]=a*c,n[10]=o*c}else if(t.order==="YZX"){const d=o*c,f=o*l,m=a*c,_=a*l;n[0]=c*h,n[4]=_-d*u,n[8]=m*u+f,n[1]=u,n[5]=o*h,n[9]=-a*h,n[2]=-l*h,n[6]=f*u+m,n[10]=d-_*u}else if(t.order==="XZY"){const d=o*c,f=o*l,m=a*c,_=a*l;n[0]=c*h,n[4]=-u,n[8]=l*h,n[1]=d*u+_,n[5]=o*h,n[9]=f*u-m,n[2]=m*u-f,n[6]=a*h,n[10]=_*u+d}return n[3]=0,n[7]=0,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,this}makeRotationFromQuaternion(t){return this.compose(a2,t,c2)}lookAt(t,n,i){const s=this.elements;return vn.subVectors(t,n),vn.lengthSq()===0&&(vn.z=1),vn.normalize(),Ki.crossVectors(i,vn),Ki.lengthSq()===0&&(Math.abs(i.z)===1?vn.x+=1e-4:vn.z+=1e-4,vn.normalize(),Ki.crossVectors(i,vn)),Ki.normalize(),ra.crossVectors(vn,Ki),s[0]=Ki.x,s[4]=ra.x,s[8]=vn.x,s[1]=Ki.y,s[5]=ra.y,s[9]=vn.y,s[2]=Ki.z,s[6]=ra.z,s[10]=vn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,n){const i=t.elements,s=n.elements,r=this.elements,o=i[0],a=i[4],c=i[8],l=i[12],h=i[1],u=i[5],d=i[9],f=i[13],m=i[2],_=i[6],g=i[10],p=i[14],b=i[3],y=i[7],v=i[11],I=i[15],S=s[0],T=s[4],P=s[8],M=s[12],x=s[1],E=s[5],C=s[9],R=s[13],D=s[2],z=s[6],O=s[10],q=s[14],G=s[3],Q=s[7],nt=s[11],ht=s[15];return r[0]=o*S+a*x+c*D+l*G,r[4]=o*T+a*E+c*z+l*Q,r[8]=o*P+a*C+c*O+l*nt,r[12]=o*M+a*R+c*q+l*ht,r[1]=h*S+u*x+d*D+f*G,r[5]=h*T+u*E+d*z+f*Q,r[9]=h*P+u*C+d*O+f*nt,r[13]=h*M+u*R+d*q+f*ht,r[2]=m*S+_*x+g*D+p*G,r[6]=m*T+_*E+g*z+p*Q,r[10]=m*P+_*C+g*O+p*nt,r[14]=m*M+_*R+g*q+p*ht,r[3]=b*S+y*x+v*D+I*G,r[7]=b*T+y*E+v*z+I*Q,r[11]=b*P+y*C+v*O+I*nt,r[15]=b*M+y*R+v*q+I*ht,this}multiplyScalar(t){const n=this.elements;return n[0]*=t,n[4]*=t,n[8]*=t,n[12]*=t,n[1]*=t,n[5]*=t,n[9]*=t,n[13]*=t,n[2]*=t,n[6]*=t,n[10]*=t,n[14]*=t,n[3]*=t,n[7]*=t,n[11]*=t,n[15]*=t,this}determinant(){const t=this.elements,n=t[0],i=t[4],s=t[8],r=t[12],o=t[1],a=t[5],c=t[9],l=t[13],h=t[2],u=t[6],d=t[10],f=t[14],m=t[3],_=t[7],g=t[11],p=t[15];return m*(+r*c*u-s*l*u-r*a*d+i*l*d+s*a*f-i*c*f)+_*(+n*c*f-n*l*d+r*o*d-s*o*f+s*l*h-r*c*h)+g*(+n*l*u-n*a*f-r*o*u+i*o*f+r*a*h-i*l*h)+p*(-s*a*h-n*c*u+n*a*d+s*o*u-i*o*d+i*c*h)}transpose(){const t=this.elements;let n;return n=t[1],t[1]=t[4],t[4]=n,n=t[2],t[2]=t[8],t[8]=n,n=t[6],t[6]=t[9],t[9]=n,n=t[3],t[3]=t[12],t[12]=n,n=t[7],t[7]=t[13],t[13]=n,n=t[11],t[11]=t[14],t[14]=n,this}setPosition(t,n,i){const s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=n,s[14]=i),this}invert(){const t=this.elements,n=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],u=t[9],d=t[10],f=t[11],m=t[12],_=t[13],g=t[14],p=t[15],b=u*g*l-_*d*l+_*c*f-a*g*f-u*c*p+a*d*p,y=m*d*l-h*g*l-m*c*f+o*g*f+h*c*p-o*d*p,v=h*_*l-m*u*l+m*a*f-o*_*f-h*a*p+o*u*p,I=m*u*c-h*_*c-m*a*d+o*_*d+h*a*g-o*u*g,S=n*b+i*y+s*v+r*I;if(S===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const T=1/S;return t[0]=b*T,t[1]=(_*d*r-u*g*r-_*s*f+i*g*f+u*s*p-i*d*p)*T,t[2]=(a*g*r-_*c*r+_*s*l-i*g*l-a*s*p+i*c*p)*T,t[3]=(u*c*r-a*d*r-u*s*l+i*d*l+a*s*f-i*c*f)*T,t[4]=y*T,t[5]=(h*g*r-m*d*r+m*s*f-n*g*f-h*s*p+n*d*p)*T,t[6]=(m*c*r-o*g*r-m*s*l+n*g*l+o*s*p-n*c*p)*T,t[7]=(o*d*r-h*c*r+h*s*l-n*d*l-o*s*f+n*c*f)*T,t[8]=v*T,t[9]=(m*u*r-h*_*r-m*i*f+n*_*f+h*i*p-n*u*p)*T,t[10]=(o*_*r-m*a*r+m*i*l-n*_*l-o*i*p+n*a*p)*T,t[11]=(h*a*r-o*u*r-h*i*l+n*u*l+o*i*f-n*a*f)*T,t[12]=I*T,t[13]=(h*_*s-m*u*s+m*i*d-n*_*d-h*i*g+n*u*g)*T,t[14]=(m*a*s-o*_*s-m*i*c+n*_*c+o*i*g-n*a*g)*T,t[15]=(o*u*s-h*a*s+h*i*c-n*u*c-o*i*d+n*a*d)*T,this}scale(t){const n=this.elements,i=t.x,s=t.y,r=t.z;return n[0]*=i,n[4]*=s,n[8]*=r,n[1]*=i,n[5]*=s,n[9]*=r,n[2]*=i,n[6]*=s,n[10]*=r,n[3]*=i,n[7]*=s,n[11]*=r,this}getMaxScaleOnAxis(){const t=this.elements,n=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(n,i,s))}makeTranslation(t,n,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,n,0,0,1,i,0,0,0,1),this}makeRotationX(t){const n=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,n,-i,0,0,i,n,0,0,0,0,1),this}makeRotationY(t){const n=Math.cos(t),i=Math.sin(t);return this.set(n,0,i,0,0,1,0,0,-i,0,n,0,0,0,0,1),this}makeRotationZ(t){const n=Math.cos(t),i=Math.sin(t);return this.set(n,-i,0,0,i,n,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,n){const i=Math.cos(n),s=Math.sin(n),r=1-i,o=t.x,a=t.y,c=t.z,l=r*o,h=r*a;return this.set(l*o+i,l*a-s*c,l*c+s*a,0,l*a+s*c,h*a+i,h*c-s*o,0,l*c-s*a,h*c+s*o,r*c*c+i,0,0,0,0,1),this}makeScale(t,n,i){return this.set(t,0,0,0,0,n,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,n,i,s,r,o){return this.set(1,i,r,0,t,1,o,0,n,s,1,0,0,0,0,1),this}compose(t,n,i){const s=this.elements,r=n._x,o=n._y,a=n._z,c=n._w,l=r+r,h=o+o,u=a+a,d=r*l,f=r*h,m=r*u,_=o*h,g=o*u,p=a*u,b=c*l,y=c*h,v=c*u,I=i.x,S=i.y,T=i.z;return s[0]=(1-(_+p))*I,s[1]=(f+v)*I,s[2]=(m-y)*I,s[3]=0,s[4]=(f-v)*S,s[5]=(1-(d+p))*S,s[6]=(g+b)*S,s[7]=0,s[8]=(m+y)*T,s[9]=(g-b)*T,s[10]=(1-(d+_))*T,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,n,i){const s=this.elements;let r=tr.set(s[0],s[1],s[2]).length();const o=tr.set(s[4],s[5],s[6]).length(),a=tr.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],Yn.copy(this);const l=1/r,h=1/o,u=1/a;return Yn.elements[0]*=l,Yn.elements[1]*=l,Yn.elements[2]*=l,Yn.elements[4]*=h,Yn.elements[5]*=h,Yn.elements[6]*=h,Yn.elements[8]*=u,Yn.elements[9]*=u,Yn.elements[10]*=u,n.setFromRotationMatrix(Yn),i.x=r,i.y=o,i.z=a,this}makePerspective(t,n,i,s,r,o,a=Fi){const c=this.elements,l=2*r/(n-t),h=2*r/(i-s),u=(n+t)/(n-t),d=(i+s)/(i-s);let f,m;if(a===Fi)f=-(o+r)/(o-r),m=-2*o*r/(o-r);else if(a===qa)f=-o/(o-r),m=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=l,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=h,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=f,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,n,i,s,r,o,a=Fi){const c=this.elements,l=1/(n-t),h=1/(i-s),u=1/(o-r),d=(n+t)*l,f=(i+s)*h;let m,_;if(a===Fi)m=(o+r)*u,_=-2*u;else if(a===qa)m=r*u,_=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-d,c[1]=0,c[5]=2*h,c[9]=0,c[13]=-f,c[2]=0,c[6]=0,c[10]=_,c[14]=-m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){const n=this.elements,i=t.elements;for(let s=0;s<16;s++)if(n[s]!==i[s])return!1;return!0}fromArray(t,n=0){for(let i=0;i<16;i++)this.elements[i]=t[i+n];return this}toArray(t=[],n=0){const i=this.elements;return t[n]=i[0],t[n+1]=i[1],t[n+2]=i[2],t[n+3]=i[3],t[n+4]=i[4],t[n+5]=i[5],t[n+6]=i[6],t[n+7]=i[7],t[n+8]=i[8],t[n+9]=i[9],t[n+10]=i[10],t[n+11]=i[11],t[n+12]=i[12],t[n+13]=i[13],t[n+14]=i[14],t[n+15]=i[15],t}}const tr=new U,Yn=new Me,a2=new U(0,0,0),c2=new U(1,1,1),Ki=new U,ra=new U,vn=new U,jd=new Me,$d=new Oo;class Oi{constructor(t=0,n=0,i=0,s=Oi.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=n,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,n,i,s=this._order){return this._x=t,this._y=n,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,n=this._order,i=!0){const s=t.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],h=s[9],u=s[2],d=s[6],f=s[10];switch(n){case"XYZ":this._y=Math.asin(cn(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,l),this._z=0);break;case"YXZ":this._x=Math.asin(-cn(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(cn(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-cn(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(cn(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-cn(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+n)}return this._order=n,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,n,i){return jd.makeRotationFromQuaternion(t),this.setFromRotationMatrix(jd,n,i)}setFromVector3(t,n=this._order){return this.set(t.x,t.y,t.z,n)}reorder(t){return $d.setFromEuler(this),this.setFromQuaternion($d,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],n=0){return t[n]=this._x,t[n+1]=this._y,t[n+2]=this._z,t[n+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Oi.DEFAULT_ORDER="XYZ";class xu{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let l2=0;const Kd=new U,er=new Oo,Ti=new Me,oa=new U,fo=new U,h2=new U,u2=new Oo,Zd=new U(1,0,0),Jd=new U(0,1,0),Qd=new U(0,0,1),tf={type:"added"},d2={type:"removed"},nr={type:"childadded",child:null},Hc={type:"childremoved",child:null};class hn extends Yr{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:l2++}),this.uuid=jr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=hn.DEFAULT_UP.clone();const t=new U,n=new Oi,i=new Oo,s=new U(1,1,1);function r(){i.setFromEuler(n,!1)}function o(){n.setFromQuaternion(i,void 0,!1)}n._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Me},normalMatrix:{value:new Bt}}),this.matrix=new Me,this.matrixWorld=new Me,this.matrixAutoUpdate=hn.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=hn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new xu,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,n){this.quaternion.setFromAxisAngle(t,n)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,n){return er.setFromAxisAngle(t,n),this.quaternion.multiply(er),this}rotateOnWorldAxis(t,n){return er.setFromAxisAngle(t,n),this.quaternion.premultiply(er),this}rotateX(t){return this.rotateOnAxis(Zd,t)}rotateY(t){return this.rotateOnAxis(Jd,t)}rotateZ(t){return this.rotateOnAxis(Qd,t)}translateOnAxis(t,n){return Kd.copy(t).applyQuaternion(this.quaternion),this.position.add(Kd.multiplyScalar(n)),this}translateX(t){return this.translateOnAxis(Zd,t)}translateY(t){return this.translateOnAxis(Jd,t)}translateZ(t){return this.translateOnAxis(Qd,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Ti.copy(this.matrixWorld).invert())}lookAt(t,n,i){t.isVector3?oa.copy(t):oa.set(t,n,i);const s=this.parent;this.updateWorldMatrix(!0,!1),fo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ti.lookAt(fo,oa,this.up):Ti.lookAt(oa,fo,this.up),this.quaternion.setFromRotationMatrix(Ti),s&&(Ti.extractRotation(s.matrixWorld),er.setFromRotationMatrix(Ti),this.quaternion.premultiply(er.invert()))}add(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.add(arguments[n]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(tf),nr.child=t,this.dispatchEvent(nr),nr.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const n=this.children.indexOf(t);return n!==-1&&(t.parent=null,this.children.splice(n,1),t.dispatchEvent(d2),Hc.child=t,this.dispatchEvent(Hc),Hc.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Ti.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Ti.multiply(t.parent.matrixWorld)),t.applyMatrix4(Ti),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(tf),nr.child=t,this.dispatchEvent(nr),nr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,n){if(this[t]===n)return this;for(let i=0,s=this.children.length;i<s;i++){const o=this.children[i].getObjectByProperty(t,n);if(o!==void 0)return o}}getObjectsByProperty(t,n,i=[]){this[t]===n&&i.push(this);const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,n,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(fo,t,h2),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(fo,u2,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const n=this.matrixWorld.elements;return t.set(n[8],n[9],n[10]).normalize()}raycast(){}traverse(t){t(this);const n=this.children;for(let i=0,s=n.length;i<s;i++)n[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const n=this.children;for(let i=0,s=n.length;i<s;i++)n[i].traverseVisible(t)}traverseAncestors(t){const n=this.parent;n!==null&&(t(n),n.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const n=this.children;for(let i=0,s=n.length;i<s;i++)n[i].updateMatrixWorld(t)}updateWorldMatrix(t,n){const i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),n===!0){const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){const n=t===void 0||typeof t=="string",i={};n&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){const u=c[l];r(t.shapes,u)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(t.materials,this.material[c]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){const c=this.animations[a];s.animations.push(r(t.animations,c))}}if(n){const a=o(t.geometries),c=o(t.materials),l=o(t.textures),h=o(t.images),u=o(t.shapes),d=o(t.skeletons),f=o(t.animations),m=o(t.nodes);a.length>0&&(i.geometries=a),c.length>0&&(i.materials=c),l.length>0&&(i.textures=l),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),d.length>0&&(i.skeletons=d),f.length>0&&(i.animations=f),m.length>0&&(i.nodes=m)}return i.object=s,i;function o(a){const c=[];for(const l in a){const h=a[l];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,n=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),n===!0)for(let i=0;i<t.children.length;i++){const s=t.children[i];this.add(s.clone())}return this}}hn.DEFAULT_UP=new U(0,1,0);hn.DEFAULT_MATRIX_AUTO_UPDATE=!0;hn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const jn=new U,Ai=new U,Wc=new U,Ci=new U,ir=new U,sr=new U,ef=new U,Xc=new U,qc=new U,Yc=new U,jc=new Pe,$c=new Pe,Kc=new Pe;class Kn{constructor(t=new U,n=new U,i=new U){this.a=t,this.b=n,this.c=i}static getNormal(t,n,i,s){s.subVectors(i,n),jn.subVectors(t,n),s.cross(jn);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,n,i,s,r){jn.subVectors(s,n),Ai.subVectors(i,n),Wc.subVectors(t,n);const o=jn.dot(jn),a=jn.dot(Ai),c=jn.dot(Wc),l=Ai.dot(Ai),h=Ai.dot(Wc),u=o*l-a*a;if(u===0)return r.set(0,0,0),null;const d=1/u,f=(l*c-a*h)*d,m=(o*h-a*c)*d;return r.set(1-f-m,m,f)}static containsPoint(t,n,i,s){return this.getBarycoord(t,n,i,s,Ci)===null?!1:Ci.x>=0&&Ci.y>=0&&Ci.x+Ci.y<=1}static getInterpolation(t,n,i,s,r,o,a,c){return this.getBarycoord(t,n,i,s,Ci)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Ci.x),c.addScaledVector(o,Ci.y),c.addScaledVector(a,Ci.z),c)}static getInterpolatedAttribute(t,n,i,s,r,o){return jc.setScalar(0),$c.setScalar(0),Kc.setScalar(0),jc.fromBufferAttribute(t,n),$c.fromBufferAttribute(t,i),Kc.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(jc,r.x),o.addScaledVector($c,r.y),o.addScaledVector(Kc,r.z),o}static isFrontFacing(t,n,i,s){return jn.subVectors(i,n),Ai.subVectors(t,n),jn.cross(Ai).dot(s)<0}set(t,n,i){return this.a.copy(t),this.b.copy(n),this.c.copy(i),this}setFromPointsAndIndices(t,n,i,s){return this.a.copy(t[n]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,n,i,s){return this.a.fromBufferAttribute(t,n),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return jn.subVectors(this.c,this.b),Ai.subVectors(this.a,this.b),jn.cross(Ai).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return Kn.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,n){return Kn.getBarycoord(t,this.a,this.b,this.c,n)}getInterpolation(t,n,i,s,r){return Kn.getInterpolation(t,this.a,this.b,this.c,n,i,s,r)}containsPoint(t){return Kn.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return Kn.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,n){const i=this.a,s=this.b,r=this.c;let o,a;ir.subVectors(s,i),sr.subVectors(r,i),Xc.subVectors(t,i);const c=ir.dot(Xc),l=sr.dot(Xc);if(c<=0&&l<=0)return n.copy(i);qc.subVectors(t,s);const h=ir.dot(qc),u=sr.dot(qc);if(h>=0&&u<=h)return n.copy(s);const d=c*u-h*l;if(d<=0&&c>=0&&h<=0)return o=c/(c-h),n.copy(i).addScaledVector(ir,o);Yc.subVectors(t,r);const f=ir.dot(Yc),m=sr.dot(Yc);if(m>=0&&f<=m)return n.copy(r);const _=f*l-c*m;if(_<=0&&l>=0&&m<=0)return a=l/(l-m),n.copy(i).addScaledVector(sr,a);const g=h*m-f*u;if(g<=0&&u-h>=0&&f-m>=0)return ef.subVectors(r,s),a=(u-h)/(u-h+(f-m)),n.copy(s).addScaledVector(ef,a);const p=1/(g+_+d);return o=_*p,a=d*p,n.copy(i).addScaledVector(ir,o).addScaledVector(sr,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const J0={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Zi={h:0,s:0,l:0},aa={h:0,s:0,l:0};function Zc(e,t,n){return n<0&&(n+=1),n>1&&(n-=1),n<1/6?e+(t-e)*6*n:n<1/2?t:n<2/3?e+(t-e)*6*(2/3-n):e}class Kt{constructor(t,n,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,n,i)}set(t,n,i){if(n===void 0&&i===void 0){const s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,n,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,n=Ye){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,$t.toWorkingColorSpace(this,n),this}setRGB(t,n,i,s=$t.workingColorSpace){return this.r=t,this.g=n,this.b=i,$t.toWorkingColorSpace(this,s),this}setHSL(t,n,i,s=$t.workingColorSpace){if(t=yu(t,1),n=cn(n,0,1),i=cn(i,0,1),n===0)this.r=this.g=this.b=i;else{const r=i<=.5?i*(1+n):i+n-i*n,o=2*i-r;this.r=Zc(o,r,t+1/3),this.g=Zc(o,r,t),this.b=Zc(o,r,t-1/3)}return $t.toWorkingColorSpace(this,s),this}setStyle(t,n=Ye){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r;const o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,n);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,n);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,n);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){const r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,n);if(o===6)return this.setHex(parseInt(r,16),n);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,n);return this}setColorName(t,n=Ye){const i=J0[t.toLowerCase()];return i!==void 0?this.setHex(i,n):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Bi(t.r),this.g=Bi(t.g),this.b=Bi(t.b),this}copyLinearToSRGB(t){return this.r=Sr(t.r),this.g=Sr(t.g),this.b=Sr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Ye){return $t.fromWorkingColorSpace(Ze.copy(this),t),Math.round(cn(Ze.r*255,0,255))*65536+Math.round(cn(Ze.g*255,0,255))*256+Math.round(cn(Ze.b*255,0,255))}getHexString(t=Ye){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,n=$t.workingColorSpace){$t.fromWorkingColorSpace(Ze.copy(this),n);const i=Ze.r,s=Ze.g,r=Ze.b,o=Math.max(i,s,r),a=Math.min(i,s,r);let c,l;const h=(a+o)/2;if(a===o)c=0,l=0;else{const u=o-a;switch(l=h<=.5?u/(o+a):u/(2-o-a),o){case i:c=(s-r)/u+(s<r?6:0);break;case s:c=(r-i)/u+2;break;case r:c=(i-s)/u+4;break}c/=6}return t.h=c,t.s=l,t.l=h,t}getRGB(t,n=$t.workingColorSpace){return $t.fromWorkingColorSpace(Ze.copy(this),n),t.r=Ze.r,t.g=Ze.g,t.b=Ze.b,t}getStyle(t=Ye){$t.fromWorkingColorSpace(Ze.copy(this),t);const n=Ze.r,i=Ze.g,s=Ze.b;return t!==Ye?`color(${t} ${n.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(n*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,n,i){return this.getHSL(Zi),this.setHSL(Zi.h+t,Zi.s+n,Zi.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,n){return this.r=t.r+n.r,this.g=t.g+n.g,this.b=t.b+n.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,n){return this.r+=(t.r-this.r)*n,this.g+=(t.g-this.g)*n,this.b+=(t.b-this.b)*n,this}lerpColors(t,n,i){return this.r=t.r+(n.r-t.r)*i,this.g=t.g+(n.g-t.g)*i,this.b=t.b+(n.b-t.b)*i,this}lerpHSL(t,n){this.getHSL(Zi),t.getHSL(aa);const i=To(Zi.h,aa.h,n),s=To(Zi.s,aa.s,n),r=To(Zi.l,aa.l,n);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const n=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*n+r[3]*i+r[6]*s,this.g=r[1]*n+r[4]*i+r[7]*s,this.b=r[2]*n+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,n=0){return this.r=t[n],this.g=t[n+1],this.b=t[n+2],this}toArray(t=[],n=0){return t[n]=this.r,t[n+1]=this.g,t[n+2]=this.b,t}fromBufferAttribute(t,n){return this.r=t.getX(n),this.g=t.getY(n),this.b=t.getZ(n),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Ze=new Kt;Kt.NAMES=J0;let f2=0;class Go extends Yr{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:f2++}),this.uuid=jr(),this.name="",this.blending=xr,this.side=hs,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=$l,this.blendDst=Kl,this.blendEquation=ws,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Kt(0,0,0),this.blendAlpha=0,this.depthFunc=Tr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Bd,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=$s,this.stencilZFail=$s,this.stencilZPass=$s,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const n in t){const i=t[n];if(i===void 0){console.warn(`THREE.Material: parameter '${n}' has value of undefined.`);continue}const s=this[n];if(s===void 0){console.warn(`THREE.Material: '${n}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[n]=i}}toJSON(t){const n=t===void 0||typeof t=="string";n&&(t={textures:{},images:{}});const i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==xr&&(i.blending=this.blending),this.side!==hs&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==$l&&(i.blendSrc=this.blendSrc),this.blendDst!==Kl&&(i.blendDst=this.blendDst),this.blendEquation!==ws&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==Tr&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Bd&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==$s&&(i.stencilFail=this.stencilFail),this.stencilZFail!==$s&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==$s&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){const o=[];for(const a in r){const c=r[a];delete c.metadata,o.push(c)}return o}if(n){const r=s(t.textures),o=s(t.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const n=t.clippingPlanes;let i=null;if(n!==null){const s=n.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=n[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class Ls extends Go{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new Kt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Oi,this.combine=k0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const Le=new U,ca=new Gt;class se{constructor(t,n,i=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=n,this.count=t!==void 0?t.length/n:0,this.normalized=i,this.usage=Od,this.updateRanges=[],this.gpuType=ui,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,n){this.updateRanges.push({start:t,count:n})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,n,i){t*=this.itemSize,i*=n.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=n.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let n=0,i=this.count;n<i;n++)ca.fromBufferAttribute(this,n),ca.applyMatrix3(t),this.setXY(n,ca.x,ca.y);else if(this.itemSize===3)for(let n=0,i=this.count;n<i;n++)Le.fromBufferAttribute(this,n),Le.applyMatrix3(t),this.setXYZ(n,Le.x,Le.y,Le.z);return this}applyMatrix4(t){for(let n=0,i=this.count;n<i;n++)Le.fromBufferAttribute(this,n),Le.applyMatrix4(t),this.setXYZ(n,Le.x,Le.y,Le.z);return this}applyNormalMatrix(t){for(let n=0,i=this.count;n<i;n++)Le.fromBufferAttribute(this,n),Le.applyNormalMatrix(t),this.setXYZ(n,Le.x,Le.y,Le.z);return this}transformDirection(t){for(let n=0,i=this.count;n<i;n++)Le.fromBufferAttribute(this,n),Le.transformDirection(t),this.setXYZ(n,Le.x,Le.y,Le.z);return this}set(t,n=0){return this.array.set(t,n),this}getComponent(t,n){let i=this.array[t*this.itemSize+n];return this.normalized&&(i=mr(i,this.array)),i}setComponent(t,n,i){return this.normalized&&(i=sn(i,this.array)),this.array[t*this.itemSize+n]=i,this}getX(t){let n=this.array[t*this.itemSize];return this.normalized&&(n=mr(n,this.array)),n}setX(t,n){return this.normalized&&(n=sn(n,this.array)),this.array[t*this.itemSize]=n,this}getY(t){let n=this.array[t*this.itemSize+1];return this.normalized&&(n=mr(n,this.array)),n}setY(t,n){return this.normalized&&(n=sn(n,this.array)),this.array[t*this.itemSize+1]=n,this}getZ(t){let n=this.array[t*this.itemSize+2];return this.normalized&&(n=mr(n,this.array)),n}setZ(t,n){return this.normalized&&(n=sn(n,this.array)),this.array[t*this.itemSize+2]=n,this}getW(t){let n=this.array[t*this.itemSize+3];return this.normalized&&(n=mr(n,this.array)),n}setW(t,n){return this.normalized&&(n=sn(n,this.array)),this.array[t*this.itemSize+3]=n,this}setXY(t,n,i){return t*=this.itemSize,this.normalized&&(n=sn(n,this.array),i=sn(i,this.array)),this.array[t+0]=n,this.array[t+1]=i,this}setXYZ(t,n,i,s){return t*=this.itemSize,this.normalized&&(n=sn(n,this.array),i=sn(i,this.array),s=sn(s,this.array)),this.array[t+0]=n,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,n,i,s,r){return t*=this.itemSize,this.normalized&&(n=sn(n,this.array),i=sn(i,this.array),s=sn(s,this.array),r=sn(r,this.array)),this.array[t+0]=n,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Od&&(t.usage=this.usage),t}}class Q0 extends se{constructor(t,n,i){super(new Uint16Array(t),n,i)}}class tm extends se{constructor(t,n,i){super(new Uint32Array(t),n,i)}}class ve extends se{constructor(t,n,i){super(new Float32Array(t),n,i)}}let p2=0;const kn=new Me,Jc=new hn,rr=new U,yn=new zo,po=new zo,We=new U;class Be extends Yr{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:p2++}),this.uuid=jr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new($0(t)?tm:Q0)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,n){return this.attributes[t]=n,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,n,i=0){this.groups.push({start:t,count:n,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,n){this.drawRange.start=t,this.drawRange.count=n}applyMatrix4(t){const n=this.attributes.position;n!==void 0&&(n.applyMatrix4(t),n.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const r=new Bt().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return kn.makeRotationFromQuaternion(t),this.applyMatrix4(kn),this}rotateX(t){return kn.makeRotationX(t),this.applyMatrix4(kn),this}rotateY(t){return kn.makeRotationY(t),this.applyMatrix4(kn),this}rotateZ(t){return kn.makeRotationZ(t),this.applyMatrix4(kn),this}translate(t,n,i){return kn.makeTranslation(t,n,i),this.applyMatrix4(kn),this}scale(t,n,i){return kn.makeScale(t,n,i),this.applyMatrix4(kn),this}lookAt(t){return Jc.lookAt(t),Jc.updateMatrix(),this.applyMatrix4(Jc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(rr).negate(),this.translate(rr.x,rr.y,rr.z),this}setFromPoints(t){const n=this.getAttribute("position");if(n===void 0){const i=[];for(let s=0,r=t.length;s<r;s++){const o=t[s];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new ve(i,3))}else{for(let i=0,s=n.count;i<s;i++){const r=t[i];n.setXYZ(i,r.x,r.y,r.z||0)}t.length>n.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),n.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new zo);const t=this.attributes.position,n=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new U(-1/0,-1/0,-1/0),new U(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),n)for(let i=0,s=n.length;i<s;i++){const r=n[i];yn.setFromBufferAttribute(r),this.morphTargetsRelative?(We.addVectors(this.boundingBox.min,yn.min),this.boundingBox.expandByPoint(We),We.addVectors(this.boundingBox.max,yn.max),this.boundingBox.expandByPoint(We)):(this.boundingBox.expandByPoint(yn.min),this.boundingBox.expandByPoint(yn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ac);const t=this.attributes.position,n=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new U,1/0);return}if(t){const i=this.boundingSphere.center;if(yn.setFromBufferAttribute(t),n)for(let r=0,o=n.length;r<o;r++){const a=n[r];po.setFromBufferAttribute(a),this.morphTargetsRelative?(We.addVectors(yn.min,po.min),yn.expandByPoint(We),We.addVectors(yn.max,po.max),yn.expandByPoint(We)):(yn.expandByPoint(po.min),yn.expandByPoint(po.max))}yn.getCenter(i);let s=0;for(let r=0,o=t.count;r<o;r++)We.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(We));if(n)for(let r=0,o=n.length;r<o;r++){const a=n[r],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)We.fromBufferAttribute(a,l),c&&(rr.fromBufferAttribute(t,l),We.add(rr)),s=Math.max(s,i.distanceToSquared(We))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,n=this.attributes;if(t===null||n.position===void 0||n.normal===void 0||n.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=n.position,s=n.normal,r=n.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new se(new Float32Array(4*i.count),4));const o=this.getAttribute("tangent"),a=[],c=[];for(let P=0;P<i.count;P++)a[P]=new U,c[P]=new U;const l=new U,h=new U,u=new U,d=new Gt,f=new Gt,m=new Gt,_=new U,g=new U;function p(P,M,x){l.fromBufferAttribute(i,P),h.fromBufferAttribute(i,M),u.fromBufferAttribute(i,x),d.fromBufferAttribute(r,P),f.fromBufferAttribute(r,M),m.fromBufferAttribute(r,x),h.sub(l),u.sub(l),f.sub(d),m.sub(d);const E=1/(f.x*m.y-m.x*f.y);isFinite(E)&&(_.copy(h).multiplyScalar(m.y).addScaledVector(u,-f.y).multiplyScalar(E),g.copy(u).multiplyScalar(f.x).addScaledVector(h,-m.x).multiplyScalar(E),a[P].add(_),a[M].add(_),a[x].add(_),c[P].add(g),c[M].add(g),c[x].add(g))}let b=this.groups;b.length===0&&(b=[{start:0,count:t.count}]);for(let P=0,M=b.length;P<M;++P){const x=b[P],E=x.start,C=x.count;for(let R=E,D=E+C;R<D;R+=3)p(t.getX(R+0),t.getX(R+1),t.getX(R+2))}const y=new U,v=new U,I=new U,S=new U;function T(P){I.fromBufferAttribute(s,P),S.copy(I);const M=a[P];y.copy(M),y.sub(I.multiplyScalar(I.dot(M))).normalize(),v.crossVectors(S,M);const E=v.dot(c[P])<0?-1:1;o.setXYZW(P,y.x,y.y,y.z,E)}for(let P=0,M=b.length;P<M;++P){const x=b[P],E=x.start,C=x.count;for(let R=E,D=E+C;R<D;R+=3)T(t.getX(R+0)),T(t.getX(R+1)),T(t.getX(R+2))}}computeVertexNormals(){const t=this.index,n=this.getAttribute("position");if(n!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new se(new Float32Array(n.count*3),3),this.setAttribute("normal",i);else for(let d=0,f=i.count;d<f;d++)i.setXYZ(d,0,0,0);const s=new U,r=new U,o=new U,a=new U,c=new U,l=new U,h=new U,u=new U;if(t)for(let d=0,f=t.count;d<f;d+=3){const m=t.getX(d+0),_=t.getX(d+1),g=t.getX(d+2);s.fromBufferAttribute(n,m),r.fromBufferAttribute(n,_),o.fromBufferAttribute(n,g),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(i,m),c.fromBufferAttribute(i,_),l.fromBufferAttribute(i,g),a.add(h),c.add(h),l.add(h),i.setXYZ(m,a.x,a.y,a.z),i.setXYZ(_,c.x,c.y,c.z),i.setXYZ(g,l.x,l.y,l.z)}else for(let d=0,f=n.count;d<f;d+=3)s.fromBufferAttribute(n,d+0),r.fromBufferAttribute(n,d+1),o.fromBufferAttribute(n,d+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),i.setXYZ(d+0,h.x,h.y,h.z),i.setXYZ(d+1,h.x,h.y,h.z),i.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let n=0,i=t.count;n<i;n++)We.fromBufferAttribute(t,n),We.normalize(),t.setXYZ(n,We.x,We.y,We.z)}toNonIndexed(){function t(a,c){const l=a.array,h=a.itemSize,u=a.normalized,d=new l.constructor(c.length*h);let f=0,m=0;for(let _=0,g=c.length;_<g;_++){a.isInterleavedBufferAttribute?f=c[_]*a.data.stride+a.offset:f=c[_]*h;for(let p=0;p<h;p++)d[m++]=l[f++]}return new se(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const n=new Be,i=this.index.array,s=this.attributes;for(const a in s){const c=s[a],l=t(c,i);n.setAttribute(a,l)}const r=this.morphAttributes;for(const a in r){const c=[],l=r[a];for(let h=0,u=l.length;h<u;h++){const d=l[h],f=t(d,i);c.push(f)}n.morphAttributes[a]=c}n.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,c=o.length;a<c;a++){const l=o[a];n.addGroup(l.start,l.count,l.materialIndex)}return n}toJSON(){const t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const c=this.parameters;for(const l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};const n=this.index;n!==null&&(t.data.index={type:n.array.constructor.name,array:Array.prototype.slice.call(n.array)});const i=this.attributes;for(const c in i){const l=i[c];t.data.attributes[c]=l.toJSON(t.data)}const s={};let r=!1;for(const c in this.morphAttributes){const l=this.morphAttributes[c],h=[];for(let u=0,d=l.length;u<d;u++){const f=l[u];h.push(f.toJSON(t.data))}h.length>0&&(s[c]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const n={};this.name=t.name;const i=t.index;i!==null&&this.setIndex(i.clone(n));const s=t.attributes;for(const l in s){const h=s[l];this.setAttribute(l,h.clone(n))}const r=t.morphAttributes;for(const l in r){const h=[],u=r[l];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(n));this.morphAttributes[l]=h}this.morphTargetsRelative=t.morphTargetsRelative;const o=t.groups;for(let l=0,h=o.length;l<h;l++){const u=o[l];this.addGroup(u.start,u.count,u.materialIndex)}const a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());const c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const nf=new Me,vs=new cc,la=new ac,sf=new U,ha=new U,ua=new U,da=new U,Qc=new U,fa=new U,rf=new U,pa=new U;class De extends hn{constructor(t=new Be,n=new Ls){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=n,this.updateMorphTargets()}copy(t,n){return super.copy(t,n),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const n=this.geometry.morphAttributes,i=Object.keys(n);if(i.length>0){const s=n[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,n){const i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,o=i.morphTargetsRelative;n.fromBufferAttribute(s,t);const a=this.morphTargetInfluences;if(r&&a){fa.set(0,0,0);for(let c=0,l=r.length;c<l;c++){const h=a[c],u=r[c];h!==0&&(Qc.fromBufferAttribute(u,t),o?fa.addScaledVector(Qc,h):fa.addScaledVector(Qc.sub(n),h))}n.add(fa)}return n}raycast(t,n){const i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),la.copy(i.boundingSphere),la.applyMatrix4(r),vs.copy(t.ray).recast(t.near),!(la.containsPoint(vs.origin)===!1&&(vs.intersectSphere(la,sf)===null||vs.origin.distanceToSquared(sf)>(t.far-t.near)**2))&&(nf.copy(r).invert(),vs.copy(t.ray).applyMatrix4(nf),!(i.boundingBox!==null&&vs.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,n,vs)))}_computeIntersections(t,n,i){let s;const r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let m=0,_=d.length;m<_;m++){const g=d[m],p=o[g.materialIndex],b=Math.max(g.start,f.start),y=Math.min(a.count,Math.min(g.start+g.count,f.start+f.count));for(let v=b,I=y;v<I;v+=3){const S=a.getX(v),T=a.getX(v+1),P=a.getX(v+2);s=ma(this,p,t,i,l,h,u,S,T,P),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=g.materialIndex,n.push(s))}}else{const m=Math.max(0,f.start),_=Math.min(a.count,f.start+f.count);for(let g=m,p=_;g<p;g+=3){const b=a.getX(g),y=a.getX(g+1),v=a.getX(g+2);s=ma(this,o,t,i,l,h,u,b,y,v),s&&(s.faceIndex=Math.floor(g/3),n.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let m=0,_=d.length;m<_;m++){const g=d[m],p=o[g.materialIndex],b=Math.max(g.start,f.start),y=Math.min(c.count,Math.min(g.start+g.count,f.start+f.count));for(let v=b,I=y;v<I;v+=3){const S=v,T=v+1,P=v+2;s=ma(this,p,t,i,l,h,u,S,T,P),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=g.materialIndex,n.push(s))}}else{const m=Math.max(0,f.start),_=Math.min(c.count,f.start+f.count);for(let g=m,p=_;g<p;g+=3){const b=g,y=g+1,v=g+2;s=ma(this,o,t,i,l,h,u,b,y,v),s&&(s.faceIndex=Math.floor(g/3),n.push(s))}}}}function m2(e,t,n,i,s,r,o,a){let c;if(t.side===mn?c=i.intersectTriangle(o,r,s,!0,a):c=i.intersectTriangle(s,r,o,t.side===hs,a),c===null)return null;pa.copy(a),pa.applyMatrix4(e.matrixWorld);const l=n.ray.origin.distanceTo(pa);return l<n.near||l>n.far?null:{distance:l,point:pa.clone(),object:e}}function ma(e,t,n,i,s,r,o,a,c,l){e.getVertexPosition(a,ha),e.getVertexPosition(c,ua),e.getVertexPosition(l,da);const h=m2(e,t,n,i,ha,ua,da,rf);if(h){const u=new U;Kn.getBarycoord(rf,ha,ua,da,u),s&&(h.uv=Kn.getInterpolatedAttribute(s,a,c,l,u,new Gt)),r&&(h.uv1=Kn.getInterpolatedAttribute(r,a,c,l,u,new Gt)),o&&(h.normal=Kn.getInterpolatedAttribute(o,a,c,l,u,new U),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));const d={a,b:c,c:l,normal:new U,materialIndex:0};Kn.getNormal(ha,ua,da,d.normal),h.face=d,h.barycoord=u}return h}class Vo extends Be{constructor(t=1,n=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:n,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};const a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);const c=[],l=[],h=[],u=[];let d=0,f=0;m("z","y","x",-1,-1,i,n,t,o,r,0),m("z","y","x",1,-1,i,n,-t,o,r,1),m("x","z","y",1,1,t,i,n,s,o,2),m("x","z","y",1,-1,t,i,-n,s,o,3),m("x","y","z",1,-1,t,n,i,s,r,4),m("x","y","z",-1,-1,t,n,-i,s,r,5),this.setIndex(c),this.setAttribute("position",new ve(l,3)),this.setAttribute("normal",new ve(h,3)),this.setAttribute("uv",new ve(u,2));function m(_,g,p,b,y,v,I,S,T,P,M){const x=v/T,E=I/P,C=v/2,R=I/2,D=S/2,z=T+1,O=P+1;let q=0,G=0;const Q=new U;for(let nt=0;nt<O;nt++){const ht=nt*E-R;for(let It=0;It<z;It++){const Vt=It*x-C;Q[_]=Vt*b,Q[g]=ht*y,Q[p]=D,l.push(Q.x,Q.y,Q.z),Q[_]=0,Q[g]=0,Q[p]=S>0?1:-1,h.push(Q.x,Q.y,Q.z),u.push(It/T),u.push(1-nt/P),q+=1}}for(let nt=0;nt<P;nt++)for(let ht=0;ht<T;ht++){const It=d+ht+z*nt,Vt=d+ht+z*(nt+1),Y=d+(ht+1)+z*(nt+1),J=d+(ht+1)+z*nt;c.push(It,Vt,J),c.push(Vt,Y,J),G+=6}a.addGroup(f,G,M),f+=G,d+=q}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Vo(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function Lr(e){const t={};for(const n in e){t[n]={};for(const i in e[n]){const s=e[n][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[n][i]=null):t[n][i]=s.clone():Array.isArray(s)?t[n][i]=s.slice():t[n][i]=s}}return t}function rn(e){const t={};for(let n=0;n<e.length;n++){const i=Lr(e[n]);for(const s in i)t[s]=i[s]}return t}function g2(e){const t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}function em(e){const t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:$t.workingColorSpace}const _2={clone:Lr,merge:rn};var v2=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,y2=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Re extends Go{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=v2,this.fragmentShader=y2,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Lr(t.uniforms),this.uniformsGroups=g2(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const n=super.toJSON(t);n.glslVersion=this.glslVersion,n.uniforms={};for(const s in this.uniforms){const o=this.uniforms[s].value;o&&o.isTexture?n.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?n.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?n.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?n.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?n.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?n.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?n.uniforms[s]={type:"m4",value:o.toArray()}:n.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(n.defines=this.defines),n.vertexShader=this.vertexShader,n.fragmentShader=this.fragmentShader,n.lights=this.lights,n.clipping=this.clipping;const i={};for(const s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(n.extensions=i),n}}class nm extends hn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Me,this.projectionMatrix=new Me,this.projectionMatrixInverse=new Me,this.coordinateSystem=Fi}copy(t,n){return super.copy(t,n),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,n){super.updateWorldMatrix(t,n),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Ji=new U,of=new Gt,af=new Gt;class En extends nm{constructor(t=50,n=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=n,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,n){return super.copy(t,n),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const n=.5*this.getFilmHeight()/t;this.fov=Io*2*Math.atan(n),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(wo*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Io*2*Math.atan(Math.tan(wo*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,n,i){Ji.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ji.x,Ji.y).multiplyScalar(-t/Ji.z),Ji.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Ji.x,Ji.y).multiplyScalar(-t/Ji.z)}getViewSize(t,n){return this.getViewBounds(t,of,af),n.subVectors(af,of)}setViewOffset(t,n,i,s,r,o){this.aspect=t/n,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=n,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let n=t*Math.tan(wo*.5*this.fov)/this.zoom,i=2*n,s=this.aspect*i,r=-.5*s;const o=this.view;if(this.view!==null&&this.view.enabled){const c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,n-=o.offsetY*i/l,s*=o.width/c,i*=o.height/l}const a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,n,n-i,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const n=super.toJSON(t);return n.object.fov=this.fov,n.object.zoom=this.zoom,n.object.near=this.near,n.object.far=this.far,n.object.focus=this.focus,n.object.aspect=this.aspect,this.view!==null&&(n.object.view=Object.assign({},this.view)),n.object.filmGauge=this.filmGauge,n.object.filmOffset=this.filmOffset,n}}const or=-90,ar=1;class x2 extends hn{constructor(t,n,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new En(or,ar,t,n);s.layers=this.layers,this.add(s);const r=new En(or,ar,t,n);r.layers=this.layers,this.add(r);const o=new En(or,ar,t,n);o.layers=this.layers,this.add(o);const a=new En(or,ar,t,n);a.layers=this.layers,this.add(a);const c=new En(or,ar,t,n);c.layers=this.layers,this.add(c);const l=new En(or,ar,t,n);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){const t=this.coordinateSystem,n=this.children.concat(),[i,s,r,o,a,c]=n;for(const l of n)this.remove(l);if(t===Fi)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===qa)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const l of n)this.add(l),l.updateMatrixWorld()}update(t,n){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[r,o,a,c,l,h]=this.children,u=t.getRenderTarget(),d=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),m=t.xr.enabled;t.xr.enabled=!1;const _=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,t.setRenderTarget(i,0,s),t.render(n,r),t.setRenderTarget(i,1,s),t.render(n,o),t.setRenderTarget(i,2,s),t.render(n,a),t.setRenderTarget(i,3,s),t.render(n,c),t.setRenderTarget(i,4,s),t.render(n,l),i.texture.generateMipmaps=_,t.setRenderTarget(i,5,s),t.render(n,h),t.setRenderTarget(u,d,f),t.xr.enabled=m,i.texture.needsPMREMUpdate=!0}}class im extends Ne{constructor(t,n,i,s,r,o,a,c,l,h){t=t!==void 0?t:[],n=n!==void 0?n:Ar,super(t,n,i,s,r,o,a,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class M2 extends us{constructor(t=1,n={}){super(t,t,n),this.isWebGLCubeRenderTarget=!0;const i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new im(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=n.generateMipmaps!==void 0?n.generateMipmaps:!1,this.texture.minFilter=n.minFilter!==void 0?n.minFilter:ln}fromEquirectangularTexture(t,n){this.texture.type=n.type,this.texture.colorSpace=n.colorSpace,this.texture.generateMipmaps=n.generateMipmaps,this.texture.minFilter=n.minFilter,this.texture.magFilter=n.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Vo(5,5,5),r=new Re({name:"CubemapFromEquirect",uniforms:Lr(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:mn,blending:as});r.uniforms.tEquirect.value=n;const o=new De(s,r),a=n.minFilter;return n.minFilter===hi&&(n.minFilter=ln),new x2(1,10,this).update(t,o),n.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,n,i,s){const r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(n,i,s);t.setRenderTarget(r)}}const tl=new U,S2=new U,b2=new Bt;class is{constructor(t=new U(1,0,0),n=0){this.isPlane=!0,this.normal=t,this.constant=n}set(t,n){return this.normal.copy(t),this.constant=n,this}setComponents(t,n,i,s){return this.normal.set(t,n,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,n){return this.normal.copy(t),this.constant=-n.dot(this.normal),this}setFromCoplanarPoints(t,n,i){const s=tl.subVectors(i,n).cross(S2.subVectors(t,n)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,n){return n.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,n){const i=t.delta(tl),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(t.start)===0?n.copy(t.start):null;const r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:n.copy(t.start).addScaledVector(i,r)}intersectsLine(t){const n=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return n<0&&i>0||i<0&&n>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,n){const i=n||b2.getNormalMatrix(t),s=this.coplanarPoint(tl).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const ys=new ac,ga=new U;class sm{constructor(t=new is,n=new is,i=new is,s=new is,r=new is,o=new is){this.planes=[t,n,i,s,r,o]}set(t,n,i,s,r,o){const a=this.planes;return a[0].copy(t),a[1].copy(n),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){const n=this.planes;for(let i=0;i<6;i++)n[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,n=Fi){const i=this.planes,s=t.elements,r=s[0],o=s[1],a=s[2],c=s[3],l=s[4],h=s[5],u=s[6],d=s[7],f=s[8],m=s[9],_=s[10],g=s[11],p=s[12],b=s[13],y=s[14],v=s[15];if(i[0].setComponents(c-r,d-l,g-f,v-p).normalize(),i[1].setComponents(c+r,d+l,g+f,v+p).normalize(),i[2].setComponents(c+o,d+h,g+m,v+b).normalize(),i[3].setComponents(c-o,d-h,g-m,v-b).normalize(),i[4].setComponents(c-a,d-u,g-_,v-y).normalize(),n===Fi)i[5].setComponents(c+a,d+u,g+_,v+y).normalize();else if(n===qa)i[5].setComponents(a,u,_,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+n);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),ys.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const n=t.geometry;n.boundingSphere===null&&n.computeBoundingSphere(),ys.copy(n.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(ys)}intersectsSprite(t){return ys.center.set(0,0,0),ys.radius=.7071067811865476,ys.applyMatrix4(t.matrixWorld),this.intersectsSphere(ys)}intersectsSphere(t){const n=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(n[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){const n=this.planes;for(let i=0;i<6;i++){const s=n[i];if(ga.x=s.normal.x>0?t.max.x:t.min.x,ga.y=s.normal.y>0?t.max.y:t.min.y,ga.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(ga)<0)return!1}return!0}containsPoint(t){const n=this.planes;for(let i=0;i<6;i++)if(n[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function rm(){let e=null,t=!1,n=null,i=null;function s(r,o){n(r,o),i=e.requestAnimationFrame(s)}return{start:function(){t!==!0&&n!==null&&(i=e.requestAnimationFrame(s),t=!0)},stop:function(){e.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){n=r},setContext:function(r){e=r}}}function E2(e){const t=new WeakMap;function n(a,c){const l=a.array,h=a.usage,u=l.byteLength,d=e.createBuffer();e.bindBuffer(c,d),e.bufferData(c,l,h),a.onUploadCallback();let f;if(l instanceof Float32Array)f=e.FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?f=e.HALF_FLOAT:f=e.UNSIGNED_SHORT;else if(l instanceof Int16Array)f=e.SHORT;else if(l instanceof Uint32Array)f=e.UNSIGNED_INT;else if(l instanceof Int32Array)f=e.INT;else if(l instanceof Int8Array)f=e.BYTE;else if(l instanceof Uint8Array)f=e.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)f=e.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:d,type:f,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:u}}function i(a,c,l){const h=c.array,u=c.updateRanges;if(e.bindBuffer(l,a),u.length===0)e.bufferSubData(l,0,h);else{u.sort((f,m)=>f.start-m.start);let d=0;for(let f=1;f<u.length;f++){const m=u[d],_=u[f];_.start<=m.start+m.count+1?m.count=Math.max(m.count,_.start+_.count-m.start):(++d,u[d]=_)}u.length=d+1;for(let f=0,m=u.length;f<m;f++){const _=u[f];e.bufferSubData(l,_.start*h.BYTES_PER_ELEMENT,h,_.start,_.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);const c=t.get(a);c&&(e.deleteBuffer(c.buffer),t.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const l=t.get(a);if(l===void 0)t.set(a,n(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(l.buffer,a,c),l.version=a.version}}return{get:s,remove:r,update:o}}class zi extends Be{constructor(t=1,n=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:n,widthSegments:i,heightSegments:s};const r=t/2,o=n/2,a=Math.floor(i),c=Math.floor(s),l=a+1,h=c+1,u=t/a,d=n/c,f=[],m=[],_=[],g=[];for(let p=0;p<h;p++){const b=p*d-o;for(let y=0;y<l;y++){const v=y*u-r;m.push(v,-b,0),_.push(0,0,1),g.push(y/a),g.push(1-p/c)}}for(let p=0;p<c;p++)for(let b=0;b<a;b++){const y=b+l*p,v=b+l*(p+1),I=b+1+l*(p+1),S=b+1+l*p;f.push(y,v,S),f.push(v,I,S)}this.setIndex(f),this.setAttribute("position",new ve(m,3)),this.setAttribute("normal",new ve(_,3)),this.setAttribute("uv",new ve(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new zi(t.width,t.height,t.widthSegments,t.heightSegments)}}var w2=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,T2=`#ifdef USE_ALPHAHASH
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
#endif`,A2=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,C2=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,P2=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,R2=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,L2=`#ifdef USE_AOMAP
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
#endif`,I2=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,D2=`#ifdef USE_BATCHING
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
#endif`,U2=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,F2=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,k2=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,N2=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,B2=`#ifdef USE_IRIDESCENCE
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
#endif`,O2=`#ifdef USE_BUMPMAP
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
#endif`,z2=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,G2=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,V2=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,H2=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,W2=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,X2=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,q2=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Y2=`#if defined( USE_COLOR_ALPHA )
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
#endif`,j2=`#define PI 3.141592653589793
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
} // validated`,$2=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,K2=`vec3 transformedNormal = objectNormal;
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
#endif`,Z2=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,J2=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Q2=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,tv=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,ev="gl_FragColor = linearToOutputTexel( gl_FragColor );",nv=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,iv=`#ifdef USE_ENVMAP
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
#endif`,sv=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,rv=`#ifdef USE_ENVMAP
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
#endif`,ov=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,av=`#ifdef USE_ENVMAP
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
#endif`,cv=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,lv=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,hv=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,uv=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,dv=`#ifdef USE_GRADIENTMAP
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
}`,fv=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,pv=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,mv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,gv=`uniform bool receiveShadow;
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
#endif`,_v=`#ifdef USE_ENVMAP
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
#endif`,vv=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,yv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,xv=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Mv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Sv=`PhysicalMaterial material;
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
#endif`,bv=`struct PhysicalMaterial {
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
}`,Ev=`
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
#endif`,wv=`#if defined( RE_IndirectDiffuse )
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
#endif`,Tv=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Av=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Cv=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Pv=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Rv=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Lv=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Iv=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Dv=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Uv=`#if defined( USE_POINTS_UV )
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
#endif`,Fv=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,kv=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Nv=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Bv=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Ov=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,zv=`#ifdef USE_MORPHTARGETS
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
#endif`,Gv=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Vv=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Hv=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Wv=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Xv=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,qv=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Yv=`#ifdef USE_NORMALMAP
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
#endif`,jv=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,$v=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Kv=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Zv=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Jv=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Qv=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,ty=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,ey=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,ny=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,iy=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,sy=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,ry=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,oy=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,ay=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,cy=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,ly=`float getShadowMask() {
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
}`,hy=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,uy=`#ifdef USE_SKINNING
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
#endif`,dy=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,fy=`#ifdef USE_SKINNING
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
#endif`,py=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,my=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,gy=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,_y=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,vy=`#ifdef USE_TRANSMISSION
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
#endif`,yy=`#ifdef USE_TRANSMISSION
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
#endif`,xy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,My=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Sy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,by=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Ey=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,wy=`uniform sampler2D t2D;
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
}`,Ty=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Ay=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Cy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Py=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ry=`#include <common>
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
}`,Ly=`#if DEPTH_PACKING == 3200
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
}`,Iy=`#define DISTANCE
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
}`,Dy=`#define DISTANCE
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
}`,Uy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Fy=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ky=`uniform float scale;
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
}`,Ny=`uniform vec3 diffuse;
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
}`,By=`#include <common>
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
}`,Oy=`uniform vec3 diffuse;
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
}`,zy=`#define LAMBERT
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
}`,Gy=`#define LAMBERT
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
}`,Vy=`#define MATCAP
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
}`,Hy=`#define MATCAP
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
}`,Wy=`#define NORMAL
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
}`,Xy=`#define NORMAL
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
}`,qy=`#define PHONG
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
}`,Yy=`#define PHONG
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
}`,jy=`#define STANDARD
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
}`,$y=`#define STANDARD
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
}`,Ky=`#define TOON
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
}`,Zy=`#define TOON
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
}`,Jy=`uniform float size;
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
}`,Qy=`uniform vec3 diffuse;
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
}`,t3=`#include <common>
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
}`,e3=`uniform vec3 color;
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
}`,n3=`uniform float rotation;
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
}`,i3=`uniform vec3 diffuse;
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
}`,zt={alphahash_fragment:w2,alphahash_pars_fragment:T2,alphamap_fragment:A2,alphamap_pars_fragment:C2,alphatest_fragment:P2,alphatest_pars_fragment:R2,aomap_fragment:L2,aomap_pars_fragment:I2,batching_pars_vertex:D2,batching_vertex:U2,begin_vertex:F2,beginnormal_vertex:k2,bsdfs:N2,iridescence_fragment:B2,bumpmap_pars_fragment:O2,clipping_planes_fragment:z2,clipping_planes_pars_fragment:G2,clipping_planes_pars_vertex:V2,clipping_planes_vertex:H2,color_fragment:W2,color_pars_fragment:X2,color_pars_vertex:q2,color_vertex:Y2,common:j2,cube_uv_reflection_fragment:$2,defaultnormal_vertex:K2,displacementmap_pars_vertex:Z2,displacementmap_vertex:J2,emissivemap_fragment:Q2,emissivemap_pars_fragment:tv,colorspace_fragment:ev,colorspace_pars_fragment:nv,envmap_fragment:iv,envmap_common_pars_fragment:sv,envmap_pars_fragment:rv,envmap_pars_vertex:ov,envmap_physical_pars_fragment:_v,envmap_vertex:av,fog_vertex:cv,fog_pars_vertex:lv,fog_fragment:hv,fog_pars_fragment:uv,gradientmap_pars_fragment:dv,lightmap_pars_fragment:fv,lights_lambert_fragment:pv,lights_lambert_pars_fragment:mv,lights_pars_begin:gv,lights_toon_fragment:vv,lights_toon_pars_fragment:yv,lights_phong_fragment:xv,lights_phong_pars_fragment:Mv,lights_physical_fragment:Sv,lights_physical_pars_fragment:bv,lights_fragment_begin:Ev,lights_fragment_maps:wv,lights_fragment_end:Tv,logdepthbuf_fragment:Av,logdepthbuf_pars_fragment:Cv,logdepthbuf_pars_vertex:Pv,logdepthbuf_vertex:Rv,map_fragment:Lv,map_pars_fragment:Iv,map_particle_fragment:Dv,map_particle_pars_fragment:Uv,metalnessmap_fragment:Fv,metalnessmap_pars_fragment:kv,morphinstance_vertex:Nv,morphcolor_vertex:Bv,morphnormal_vertex:Ov,morphtarget_pars_vertex:zv,morphtarget_vertex:Gv,normal_fragment_begin:Vv,normal_fragment_maps:Hv,normal_pars_fragment:Wv,normal_pars_vertex:Xv,normal_vertex:qv,normalmap_pars_fragment:Yv,clearcoat_normal_fragment_begin:jv,clearcoat_normal_fragment_maps:$v,clearcoat_pars_fragment:Kv,iridescence_pars_fragment:Zv,opaque_fragment:Jv,packing:Qv,premultiplied_alpha_fragment:ty,project_vertex:ey,dithering_fragment:ny,dithering_pars_fragment:iy,roughnessmap_fragment:sy,roughnessmap_pars_fragment:ry,shadowmap_pars_fragment:oy,shadowmap_pars_vertex:ay,shadowmap_vertex:cy,shadowmask_pars_fragment:ly,skinbase_vertex:hy,skinning_pars_vertex:uy,skinning_vertex:dy,skinnormal_vertex:fy,specularmap_fragment:py,specularmap_pars_fragment:my,tonemapping_fragment:gy,tonemapping_pars_fragment:_y,transmission_fragment:vy,transmission_pars_fragment:yy,uv_pars_fragment:xy,uv_pars_vertex:My,uv_vertex:Sy,worldpos_vertex:by,background_vert:Ey,background_frag:wy,backgroundCube_vert:Ty,backgroundCube_frag:Ay,cube_vert:Cy,cube_frag:Py,depth_vert:Ry,depth_frag:Ly,distanceRGBA_vert:Iy,distanceRGBA_frag:Dy,equirect_vert:Uy,equirect_frag:Fy,linedashed_vert:ky,linedashed_frag:Ny,meshbasic_vert:By,meshbasic_frag:Oy,meshlambert_vert:zy,meshlambert_frag:Gy,meshmatcap_vert:Vy,meshmatcap_frag:Hy,meshnormal_vert:Wy,meshnormal_frag:Xy,meshphong_vert:qy,meshphong_frag:Yy,meshphysical_vert:jy,meshphysical_frag:$y,meshtoon_vert:Ky,meshtoon_frag:Zy,points_vert:Jy,points_frag:Qy,shadow_vert:t3,shadow_frag:e3,sprite_vert:n3,sprite_frag:i3},st={common:{diffuse:{value:new Kt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Bt},alphaMap:{value:null},alphaMapTransform:{value:new Bt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Bt}},envmap:{envMap:{value:null},envMapRotation:{value:new Bt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Bt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Bt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Bt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Bt},normalScale:{value:new Gt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Bt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Bt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Bt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Bt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Kt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Kt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Bt},alphaTest:{value:0},uvTransform:{value:new Bt}},sprite:{diffuse:{value:new Kt(16777215)},opacity:{value:1},center:{value:new Gt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Bt},alphaMap:{value:null},alphaMapTransform:{value:new Bt},alphaTest:{value:0}}},li={basic:{uniforms:rn([st.common,st.specularmap,st.envmap,st.aomap,st.lightmap,st.fog]),vertexShader:zt.meshbasic_vert,fragmentShader:zt.meshbasic_frag},lambert:{uniforms:rn([st.common,st.specularmap,st.envmap,st.aomap,st.lightmap,st.emissivemap,st.bumpmap,st.normalmap,st.displacementmap,st.fog,st.lights,{emissive:{value:new Kt(0)}}]),vertexShader:zt.meshlambert_vert,fragmentShader:zt.meshlambert_frag},phong:{uniforms:rn([st.common,st.specularmap,st.envmap,st.aomap,st.lightmap,st.emissivemap,st.bumpmap,st.normalmap,st.displacementmap,st.fog,st.lights,{emissive:{value:new Kt(0)},specular:{value:new Kt(1118481)},shininess:{value:30}}]),vertexShader:zt.meshphong_vert,fragmentShader:zt.meshphong_frag},standard:{uniforms:rn([st.common,st.envmap,st.aomap,st.lightmap,st.emissivemap,st.bumpmap,st.normalmap,st.displacementmap,st.roughnessmap,st.metalnessmap,st.fog,st.lights,{emissive:{value:new Kt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:zt.meshphysical_vert,fragmentShader:zt.meshphysical_frag},toon:{uniforms:rn([st.common,st.aomap,st.lightmap,st.emissivemap,st.bumpmap,st.normalmap,st.displacementmap,st.gradientmap,st.fog,st.lights,{emissive:{value:new Kt(0)}}]),vertexShader:zt.meshtoon_vert,fragmentShader:zt.meshtoon_frag},matcap:{uniforms:rn([st.common,st.bumpmap,st.normalmap,st.displacementmap,st.fog,{matcap:{value:null}}]),vertexShader:zt.meshmatcap_vert,fragmentShader:zt.meshmatcap_frag},points:{uniforms:rn([st.points,st.fog]),vertexShader:zt.points_vert,fragmentShader:zt.points_frag},dashed:{uniforms:rn([st.common,st.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:zt.linedashed_vert,fragmentShader:zt.linedashed_frag},depth:{uniforms:rn([st.common,st.displacementmap]),vertexShader:zt.depth_vert,fragmentShader:zt.depth_frag},normal:{uniforms:rn([st.common,st.bumpmap,st.normalmap,st.displacementmap,{opacity:{value:1}}]),vertexShader:zt.meshnormal_vert,fragmentShader:zt.meshnormal_frag},sprite:{uniforms:rn([st.sprite,st.fog]),vertexShader:zt.sprite_vert,fragmentShader:zt.sprite_frag},background:{uniforms:{uvTransform:{value:new Bt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:zt.background_vert,fragmentShader:zt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Bt}},vertexShader:zt.backgroundCube_vert,fragmentShader:zt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:zt.cube_vert,fragmentShader:zt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:zt.equirect_vert,fragmentShader:zt.equirect_frag},distanceRGBA:{uniforms:rn([st.common,st.displacementmap,{referencePosition:{value:new U},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:zt.distanceRGBA_vert,fragmentShader:zt.distanceRGBA_frag},shadow:{uniforms:rn([st.lights,st.fog,{color:{value:new Kt(0)},opacity:{value:1}}]),vertexShader:zt.shadow_vert,fragmentShader:zt.shadow_frag}};li.physical={uniforms:rn([li.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Bt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Bt},clearcoatNormalScale:{value:new Gt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Bt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Bt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Bt},sheen:{value:0},sheenColor:{value:new Kt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Bt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Bt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Bt},transmissionSamplerSize:{value:new Gt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Bt},attenuationDistance:{value:0},attenuationColor:{value:new Kt(0)},specularColor:{value:new Kt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Bt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Bt},anisotropyVector:{value:new Gt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Bt}}]),vertexShader:zt.meshphysical_vert,fragmentShader:zt.meshphysical_frag};const _a={r:0,b:0,g:0},xs=new Oi,s3=new Me;function r3(e,t,n,i,s,r,o){const a=new Kt(0);let c=r===!0?0:1,l,h,u=null,d=0,f=null;function m(b){let y=b.isScene===!0?b.background:null;return y&&y.isTexture&&(y=(b.backgroundBlurriness>0?n:t).get(y)),y}function _(b){let y=!1;const v=m(b);v===null?p(a,c):v&&v.isColor&&(p(v,1),y=!0);const I=e.xr.getEnvironmentBlendMode();I==="additive"?i.buffers.color.setClear(0,0,0,1,o):I==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(e.autoClear||y)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))}function g(b,y){const v=m(y);v&&(v.isCubeTexture||v.mapping===rc)?(h===void 0&&(h=new De(new Vo(1,1,1),new Re({name:"BackgroundCubeMaterial",uniforms:Lr(li.backgroundCube.uniforms),vertexShader:li.backgroundCube.vertexShader,fragmentShader:li.backgroundCube.fragmentShader,side:mn,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(I,S,T){this.matrixWorld.copyPosition(T.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),xs.copy(y.backgroundRotation),xs.x*=-1,xs.y*=-1,xs.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(xs.y*=-1,xs.z*=-1),h.material.uniforms.envMap.value=v,h.material.uniforms.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(s3.makeRotationFromEuler(xs)),h.material.toneMapped=$t.getTransfer(v.colorSpace)!==re,(u!==v||d!==v.version||f!==e.toneMapping)&&(h.material.needsUpdate=!0,u=v,d=v.version,f=e.toneMapping),h.layers.enableAll(),b.unshift(h,h.geometry,h.material,0,0,null)):v&&v.isTexture&&(l===void 0&&(l=new De(new zi(2,2),new Re({name:"BackgroundMaterial",uniforms:Lr(li.background.uniforms),vertexShader:li.background.vertexShader,fragmentShader:li.background.fragmentShader,side:hs,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=v,l.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,l.material.toneMapped=$t.getTransfer(v.colorSpace)!==re,v.matrixAutoUpdate===!0&&v.updateMatrix(),l.material.uniforms.uvTransform.value.copy(v.matrix),(u!==v||d!==v.version||f!==e.toneMapping)&&(l.material.needsUpdate=!0,u=v,d=v.version,f=e.toneMapping),l.layers.enableAll(),b.unshift(l,l.geometry,l.material,0,0,null))}function p(b,y){b.getRGB(_a,em(e)),i.buffers.color.setClear(_a.r,_a.g,_a.b,y,o)}return{getClearColor:function(){return a},setClearColor:function(b,y=1){a.set(b),c=y,p(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(b){c=b,p(a,c)},render:_,addToRenderList:g}}function o3(e,t){const n=e.getParameter(e.MAX_VERTEX_ATTRIBS),i={},s=d(null);let r=s,o=!1;function a(x,E,C,R,D){let z=!1;const O=u(R,C,E);r!==O&&(r=O,l(r.object)),z=f(x,R,C,D),z&&m(x,R,C,D),D!==null&&t.update(D,e.ELEMENT_ARRAY_BUFFER),(z||o)&&(o=!1,v(x,E,C,R),D!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(D).buffer))}function c(){return e.createVertexArray()}function l(x){return e.bindVertexArray(x)}function h(x){return e.deleteVertexArray(x)}function u(x,E,C){const R=C.wireframe===!0;let D=i[x.id];D===void 0&&(D={},i[x.id]=D);let z=D[E.id];z===void 0&&(z={},D[E.id]=z);let O=z[R];return O===void 0&&(O=d(c()),z[R]=O),O}function d(x){const E=[],C=[],R=[];for(let D=0;D<n;D++)E[D]=0,C[D]=0,R[D]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:E,enabledAttributes:C,attributeDivisors:R,object:x,attributes:{},index:null}}function f(x,E,C,R){const D=r.attributes,z=E.attributes;let O=0;const q=C.getAttributes();for(const G in q)if(q[G].location>=0){const nt=D[G];let ht=z[G];if(ht===void 0&&(G==="instanceMatrix"&&x.instanceMatrix&&(ht=x.instanceMatrix),G==="instanceColor"&&x.instanceColor&&(ht=x.instanceColor)),nt===void 0||nt.attribute!==ht||ht&&nt.data!==ht.data)return!0;O++}return r.attributesNum!==O||r.index!==R}function m(x,E,C,R){const D={},z=E.attributes;let O=0;const q=C.getAttributes();for(const G in q)if(q[G].location>=0){let nt=z[G];nt===void 0&&(G==="instanceMatrix"&&x.instanceMatrix&&(nt=x.instanceMatrix),G==="instanceColor"&&x.instanceColor&&(nt=x.instanceColor));const ht={};ht.attribute=nt,nt&&nt.data&&(ht.data=nt.data),D[G]=ht,O++}r.attributes=D,r.attributesNum=O,r.index=R}function _(){const x=r.newAttributes;for(let E=0,C=x.length;E<C;E++)x[E]=0}function g(x){p(x,0)}function p(x,E){const C=r.newAttributes,R=r.enabledAttributes,D=r.attributeDivisors;C[x]=1,R[x]===0&&(e.enableVertexAttribArray(x),R[x]=1),D[x]!==E&&(e.vertexAttribDivisor(x,E),D[x]=E)}function b(){const x=r.newAttributes,E=r.enabledAttributes;for(let C=0,R=E.length;C<R;C++)E[C]!==x[C]&&(e.disableVertexAttribArray(C),E[C]=0)}function y(x,E,C,R,D,z,O){O===!0?e.vertexAttribIPointer(x,E,C,D,z):e.vertexAttribPointer(x,E,C,R,D,z)}function v(x,E,C,R){_();const D=R.attributes,z=C.getAttributes(),O=E.defaultAttributeValues;for(const q in z){const G=z[q];if(G.location>=0){let Q=D[q];if(Q===void 0&&(q==="instanceMatrix"&&x.instanceMatrix&&(Q=x.instanceMatrix),q==="instanceColor"&&x.instanceColor&&(Q=x.instanceColor)),Q!==void 0){const nt=Q.normalized,ht=Q.itemSize,It=t.get(Q);if(It===void 0)continue;const Vt=It.buffer,Y=It.type,J=It.bytesPerElement,mt=Y===e.INT||Y===e.UNSIGNED_INT||Q.gpuType===fu;if(Q.isInterleavedBufferAttribute){const it=Q.data,Mt=it.stride,Ct=Q.offset;if(it.isInstancedInterleavedBuffer){for(let Ft=0;Ft<G.locationSize;Ft++)p(G.location+Ft,it.meshPerAttribute);x.isInstancedMesh!==!0&&R._maxInstanceCount===void 0&&(R._maxInstanceCount=it.meshPerAttribute*it.count)}else for(let Ft=0;Ft<G.locationSize;Ft++)g(G.location+Ft);e.bindBuffer(e.ARRAY_BUFFER,Vt);for(let Ft=0;Ft<G.locationSize;Ft++)y(G.location+Ft,ht/G.locationSize,Y,nt,Mt*J,(Ct+ht/G.locationSize*Ft)*J,mt)}else{if(Q.isInstancedBufferAttribute){for(let it=0;it<G.locationSize;it++)p(G.location+it,Q.meshPerAttribute);x.isInstancedMesh!==!0&&R._maxInstanceCount===void 0&&(R._maxInstanceCount=Q.meshPerAttribute*Q.count)}else for(let it=0;it<G.locationSize;it++)g(G.location+it);e.bindBuffer(e.ARRAY_BUFFER,Vt);for(let it=0;it<G.locationSize;it++)y(G.location+it,ht/G.locationSize,Y,nt,ht*J,ht/G.locationSize*it*J,mt)}}else if(O!==void 0){const nt=O[q];if(nt!==void 0)switch(nt.length){case 2:e.vertexAttrib2fv(G.location,nt);break;case 3:e.vertexAttrib3fv(G.location,nt);break;case 4:e.vertexAttrib4fv(G.location,nt);break;default:e.vertexAttrib1fv(G.location,nt)}}}}b()}function I(){P();for(const x in i){const E=i[x];for(const C in E){const R=E[C];for(const D in R)h(R[D].object),delete R[D];delete E[C]}delete i[x]}}function S(x){if(i[x.id]===void 0)return;const E=i[x.id];for(const C in E){const R=E[C];for(const D in R)h(R[D].object),delete R[D];delete E[C]}delete i[x.id]}function T(x){for(const E in i){const C=i[E];if(C[x.id]===void 0)continue;const R=C[x.id];for(const D in R)h(R[D].object),delete R[D];delete C[x.id]}}function P(){M(),o=!0,r!==s&&(r=s,l(r.object))}function M(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:P,resetDefaultState:M,dispose:I,releaseStatesOfGeometry:S,releaseStatesOfProgram:T,initAttributes:_,enableAttribute:g,disableUnusedAttributes:b}}function a3(e,t,n){let i;function s(l){i=l}function r(l,h){e.drawArrays(i,l,h),n.update(h,i,1)}function o(l,h,u){u!==0&&(e.drawArraysInstanced(i,l,h,u),n.update(h,i,u))}function a(l,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,h,0,u);let f=0;for(let m=0;m<u;m++)f+=h[m];n.update(f,i,1)}function c(l,h,u,d){if(u===0)return;const f=t.get("WEBGL_multi_draw");if(f===null)for(let m=0;m<l.length;m++)o(l[m],h[m],d[m]);else{f.multiDrawArraysInstancedWEBGL(i,l,0,h,0,d,0,u);let m=0;for(let _=0;_<u;_++)m+=h[_]*d[_];n.update(m,i,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function c3(e,t,n,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){const T=t.get("EXT_texture_filter_anisotropic");s=e.getParameter(T.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(T){return!(T!==zn&&i.convert(T)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(T){const P=T===Xr&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(T!==mi&&i.convert(T)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE)&&T!==ui&&!P)}function c(T){if(T==="highp"){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return"highp";T="mediump"}return T==="mediump"&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=n.precision!==void 0?n.precision:"highp";const h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);const u=n.logarithmicDepthBuffer===!0,d=n.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),f=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),m=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=e.getParameter(e.MAX_TEXTURE_SIZE),g=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),p=e.getParameter(e.MAX_VERTEX_ATTRIBS),b=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),y=e.getParameter(e.MAX_VARYING_VECTORS),v=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),I=m>0,S=e.getParameter(e.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:u,reverseDepthBuffer:d,maxTextures:f,maxVertexTextures:m,maxTextureSize:_,maxCubemapSize:g,maxAttributes:p,maxVertexUniforms:b,maxVaryings:y,maxFragmentUniforms:v,vertexTextures:I,maxSamples:S}}function l3(e){const t=this;let n=null,i=0,s=!1,r=!1;const o=new is,a=new Bt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){const f=u.length!==0||d||i!==0||s;return s=d,i=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){n=h(u,d,0)},this.setState=function(u,d,f){const m=u.clippingPlanes,_=u.clipIntersection,g=u.clipShadows,p=e.get(u);if(!s||m===null||m.length===0||r&&!g)r?h(null):l();else{const b=r?0:i,y=b*4;let v=p.clippingState||null;c.value=v,v=h(m,d,y,f);for(let I=0;I!==y;++I)v[I]=n[I];p.clippingState=v,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=b}};function l(){c.value!==n&&(c.value=n,c.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(u,d,f,m){const _=u!==null?u.length:0;let g=null;if(_!==0){if(g=c.value,m!==!0||g===null){const p=f+_*4,b=d.matrixWorldInverse;a.getNormalMatrix(b),(g===null||g.length<p)&&(g=new Float32Array(p));for(let y=0,v=f;y!==_;++y,v+=4)o.copy(u[y]).applyMatrix4(b,a),o.normal.toArray(g,v),g[v+3]=o.constant}c.value=g,c.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,g}}function h3(e){let t=new WeakMap;function n(o,a){return a===sh?o.mapping=Ar:a===rh&&(o.mapping=Cr),o}function i(o){if(o&&o.isTexture){const a=o.mapping;if(a===sh||a===rh)if(t.has(o)){const c=t.get(o).texture;return n(c,o.mapping)}else{const c=o.image;if(c&&c.height>0){const l=new M2(c.height);return l.fromEquirectangularTexture(e,o),t.set(o,l),o.addEventListener("dispose",s),n(l.texture,o.mapping)}else return null}}return o}function s(o){const a=o.target;a.removeEventListener("dispose",s);const c=t.get(a);c!==void 0&&(t.delete(a),c.dispose())}function r(){t=new WeakMap}return{get:i,dispose:r}}class om extends nm{constructor(t=-1,n=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=n,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,n){return super.copy(t,n),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,n,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=n,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),n=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=i-t,o=i+t,a=s+n,c=s-n;if(this.view!==null&&this.view.enabled){const l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const n=super.toJSON(t);return n.object.zoom=this.zoom,n.object.left=this.left,n.object.right=this.right,n.object.top=this.top,n.object.bottom=this.bottom,n.object.near=this.near,n.object.far=this.far,this.view!==null&&(n.object.view=Object.assign({},this.view)),n}}const vr=4,cf=[.125,.215,.35,.446,.526,.582],Ts=20,el=new om,lf=new Kt;let nl=null,il=0,sl=0,rl=!1;const bs=(1+Math.sqrt(5))/2,cr=1/bs,hf=[new U(-bs,cr,0),new U(bs,cr,0),new U(-cr,0,bs),new U(cr,0,bs),new U(0,bs,-cr),new U(0,bs,cr),new U(-1,1,-1),new U(1,1,-1),new U(-1,1,1),new U(1,1,1)];class uf{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,n=0,i=.1,s=100){nl=this._renderer.getRenderTarget(),il=this._renderer.getActiveCubeFace(),sl=this._renderer.getActiveMipmapLevel(),rl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,i,s,r),n>0&&this._blur(r,0,0,n),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,n=null){return this._fromTexture(t,n)}fromCubemap(t,n=null){return this._fromTexture(t,n)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=pf(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=ff(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(nl,il,sl),this._renderer.xr.enabled=rl,t.scissorTest=!1,va(t,0,0,t.width,t.height)}_fromTexture(t,n){t.mapping===Ar||t.mapping===Cr?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),nl=this._renderer.getRenderTarget(),il=this._renderer.getActiveCubeFace(),sl=this._renderer.getActiveMipmapLevel(),rl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const i=n||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),n=4*this._cubeSize,i={magFilter:ln,minFilter:ln,generateMipmaps:!1,type:Xr,format:zn,colorSpace:qr,depthBuffer:!1},s=df(t,n,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==n){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=df(t,n,i);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=u3(r)),this._blurMaterial=d3(r,t,n)}return s}_compileMaterial(t){const n=new De(this._lodPlanes[0],t);this._renderer.compile(n,el)}_sceneToCubeUV(t,n,i,s){const a=new En(90,1,n,i),c=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,d=h.toneMapping;h.getClearColor(lf),h.toneMapping=ki,h.autoClear=!1;const f=new Ls({name:"PMREM.Background",side:mn,depthWrite:!1,depthTest:!1}),m=new De(new Vo,f);let _=!1;const g=t.background;g?g.isColor&&(f.color.copy(g),t.background=null,_=!0):(f.color.copy(lf),_=!0);for(let p=0;p<6;p++){const b=p%3;b===0?(a.up.set(0,c[p],0),a.lookAt(l[p],0,0)):b===1?(a.up.set(0,0,c[p]),a.lookAt(0,l[p],0)):(a.up.set(0,c[p],0),a.lookAt(0,0,l[p]));const y=this._cubeSize;va(s,b*y,p>2?y:0,y,y),h.setRenderTarget(s),_&&h.render(m,a),h.render(t,a)}m.geometry.dispose(),m.material.dispose(),h.toneMapping=d,h.autoClear=u,t.background=g}_textureToCubeUV(t,n){const i=this._renderer,s=t.mapping===Ar||t.mapping===Cr;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=pf()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=ff());const r=s?this._cubemapMaterial:this._equirectMaterial,o=new De(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;const c=this._cubeSize;va(n,0,0,3*c,2*c),i.setRenderTarget(n),i.render(o,el)}_applyPMREM(t){const n=this._renderer,i=n.autoClear;n.autoClear=!1;const s=this._lodPlanes.length;for(let r=1;r<s;r++){const o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=hf[(s-r-1)%hf.length];this._blur(t,r-1,r,o,a)}n.autoClear=i}_blur(t,n,i,s,r){const o=this._pingPongRenderTarget;this._halfBlur(t,o,n,i,s,"latitudinal",r),this._halfBlur(o,t,i,i,s,"longitudinal",r)}_halfBlur(t,n,i,s,r,o,a){const c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,u=new De(this._lodPlanes[s],l),d=l.uniforms,f=this._sizeLods[i]-1,m=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*Ts-1),_=r/m,g=isFinite(r)?1+Math.floor(h*_):Ts;g>Ts&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${Ts}`);const p=[];let b=0;for(let T=0;T<Ts;++T){const P=T/_,M=Math.exp(-P*P/2);p.push(M),T===0?b+=M:T<g&&(b+=2*M)}for(let T=0;T<p.length;T++)p[T]=p[T]/b;d.envMap.value=t.texture,d.samples.value=g,d.weights.value=p,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);const{_lodMax:y}=this;d.dTheta.value=m,d.mipInt.value=y-i;const v=this._sizeLods[s],I=3*v*(s>y-vr?s-y+vr:0),S=4*(this._cubeSize-v);va(n,I,S,3*v,2*v),c.setRenderTarget(n),c.render(u,el)}}function u3(e){const t=[],n=[],i=[];let s=e;const r=e-vr+1+cf.length;for(let o=0;o<r;o++){const a=Math.pow(2,s);n.push(a);let c=1/a;o>e-vr?c=cf[o-e+vr-1]:o===0&&(c=0),i.push(c);const l=1/(a-2),h=-l,u=1+l,d=[h,h,u,h,u,u,h,h,u,u,h,u],f=6,m=6,_=3,g=2,p=1,b=new Float32Array(_*m*f),y=new Float32Array(g*m*f),v=new Float32Array(p*m*f);for(let S=0;S<f;S++){const T=S%3*2/3-1,P=S>2?0:-1,M=[T,P,0,T+2/3,P,0,T+2/3,P+1,0,T,P,0,T+2/3,P+1,0,T,P+1,0];b.set(M,_*m*S),y.set(d,g*m*S);const x=[S,S,S,S,S,S];v.set(x,p*m*S)}const I=new Be;I.setAttribute("position",new se(b,_)),I.setAttribute("uv",new se(y,g)),I.setAttribute("faceIndex",new se(v,p)),t.push(I),s>vr&&s--}return{lodPlanes:t,sizeLods:n,sigmas:i}}function df(e,t,n){const i=new us(e,t,n);return i.texture.mapping=rc,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function va(e,t,n,i,s){e.viewport.set(t,n,i,s),e.scissor.set(t,n,i,s)}function d3(e,t,n){const i=new Float32Array(Ts),s=new U(0,1,0);return new Re({name:"SphericalGaussianBlur",defines:{n:Ts,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/n,CUBEUV_MAX_MIP:`${e}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Mu(),fragmentShader:`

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
		`,blending:as,depthTest:!1,depthWrite:!1})}function ff(){return new Re({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Mu(),fragmentShader:`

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
		`,blending:as,depthTest:!1,depthWrite:!1})}function pf(){return new Re({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Mu(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:as,depthTest:!1,depthWrite:!1})}function Mu(){return`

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
	`}function f3(e){let t=new WeakMap,n=null;function i(a){if(a&&a.isTexture){const c=a.mapping,l=c===sh||c===rh,h=c===Ar||c===Cr;if(l||h){let u=t.get(a);const d=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==d)return n===null&&(n=new uf(e)),u=l?n.fromEquirectangular(a,u):n.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),u.texture;if(u!==void 0)return u.texture;{const f=a.image;return l&&f&&f.height>0||h&&f&&s(f)?(n===null&&(n=new uf(e)),u=l?n.fromEquirectangular(a):n.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),a.addEventListener("dispose",r),u.texture):null}}}return a}function s(a){let c=0;const l=6;for(let h=0;h<l;h++)a[h]!==void 0&&c++;return c===l}function r(a){const c=a.target;c.removeEventListener("dispose",r);const l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function o(){t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:i,dispose:o}}function p3(e){const t={};function n(i){if(t[i]!==void 0)return t[i];let s;switch(i){case"WEBGL_depth_texture":s=e.getExtension("WEBGL_depth_texture")||e.getExtension("MOZ_WEBGL_depth_texture")||e.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=e.getExtension("EXT_texture_filter_anisotropic")||e.getExtension("MOZ_EXT_texture_filter_anisotropic")||e.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=e.getExtension("WEBGL_compressed_texture_s3tc")||e.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||e.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=e.getExtension("WEBGL_compressed_texture_pvrtc")||e.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=e.getExtension(i)}return t[i]=s,s}return{has:function(i){return n(i)!==null},init:function(){n("EXT_color_buffer_float"),n("WEBGL_clip_cull_distance"),n("OES_texture_float_linear"),n("EXT_color_buffer_half_float"),n("WEBGL_multisampled_render_to_texture"),n("WEBGL_render_shared_exponent")},get:function(i){const s=n(i);return s===null&&xo("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function m3(e,t,n,i){const s={},r=new WeakMap;function o(u){const d=u.target;d.index!==null&&t.remove(d.index);for(const m in d.attributes)t.remove(d.attributes[m]);for(const m in d.morphAttributes){const _=d.morphAttributes[m];for(let g=0,p=_.length;g<p;g++)t.remove(_[g])}d.removeEventListener("dispose",o),delete s[d.id];const f=r.get(d);f&&(t.remove(f),r.delete(d)),i.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,n.memory.geometries--}function a(u,d){return s[d.id]===!0||(d.addEventListener("dispose",o),s[d.id]=!0,n.memory.geometries++),d}function c(u){const d=u.attributes;for(const m in d)t.update(d[m],e.ARRAY_BUFFER);const f=u.morphAttributes;for(const m in f){const _=f[m];for(let g=0,p=_.length;g<p;g++)t.update(_[g],e.ARRAY_BUFFER)}}function l(u){const d=[],f=u.index,m=u.attributes.position;let _=0;if(f!==null){const b=f.array;_=f.version;for(let y=0,v=b.length;y<v;y+=3){const I=b[y+0],S=b[y+1],T=b[y+2];d.push(I,S,S,T,T,I)}}else if(m!==void 0){const b=m.array;_=m.version;for(let y=0,v=b.length/3-1;y<v;y+=3){const I=y+0,S=y+1,T=y+2;d.push(I,S,S,T,T,I)}}else return;const g=new($0(d)?tm:Q0)(d,1);g.version=_;const p=r.get(u);p&&t.remove(p),r.set(u,g)}function h(u){const d=r.get(u);if(d){const f=u.index;f!==null&&d.version<f.version&&l(u)}else l(u);return r.get(u)}return{get:a,update:c,getWireframeAttribute:h}}function g3(e,t,n){let i;function s(d){i=d}let r,o;function a(d){r=d.type,o=d.bytesPerElement}function c(d,f){e.drawElements(i,f,r,d*o),n.update(f,i,1)}function l(d,f,m){m!==0&&(e.drawElementsInstanced(i,f,r,d*o,m),n.update(f,i,m))}function h(d,f,m){if(m===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,f,0,r,d,0,m);let g=0;for(let p=0;p<m;p++)g+=f[p];n.update(g,i,1)}function u(d,f,m,_){if(m===0)return;const g=t.get("WEBGL_multi_draw");if(g===null)for(let p=0;p<d.length;p++)l(d[p]/o,f[p],_[p]);else{g.multiDrawElementsInstancedWEBGL(i,f,0,r,d,0,_,0,m);let p=0;for(let b=0;b<m;b++)p+=f[b]*_[b];n.update(p,i,1)}}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function _3(e){const t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(n.calls++,o){case e.TRIANGLES:n.triangles+=a*(r/3);break;case e.LINES:n.lines+=a*(r/2);break;case e.LINE_STRIP:n.lines+=a*(r-1);break;case e.LINE_LOOP:n.lines+=a*r;break;case e.POINTS:n.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:t,render:n,programs:null,autoReset:!0,reset:s,update:i}}function v3(e,t,n){const i=new WeakMap,s=new Pe;function r(o,a,c){const l=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0;let d=i.get(a);if(d===void 0||d.count!==u){let x=function(){P.dispose(),i.delete(a),a.removeEventListener("dispose",x)};var f=x;d!==void 0&&d.texture.dispose();const m=a.morphAttributes.position!==void 0,_=a.morphAttributes.normal!==void 0,g=a.morphAttributes.color!==void 0,p=a.morphAttributes.position||[],b=a.morphAttributes.normal||[],y=a.morphAttributes.color||[];let v=0;m===!0&&(v=1),_===!0&&(v=2),g===!0&&(v=3);let I=a.attributes.position.count*v,S=1;I>t.maxTextureSize&&(S=Math.ceil(I/t.maxTextureSize),I=t.maxTextureSize);const T=new Float32Array(I*S*4*u),P=new Z0(T,I,S,u);P.type=ui,P.needsUpdate=!0;const M=v*4;for(let E=0;E<u;E++){const C=p[E],R=b[E],D=y[E],z=I*S*4*E;for(let O=0;O<C.count;O++){const q=O*M;m===!0&&(s.fromBufferAttribute(C,O),T[z+q+0]=s.x,T[z+q+1]=s.y,T[z+q+2]=s.z,T[z+q+3]=0),_===!0&&(s.fromBufferAttribute(R,O),T[z+q+4]=s.x,T[z+q+5]=s.y,T[z+q+6]=s.z,T[z+q+7]=0),g===!0&&(s.fromBufferAttribute(D,O),T[z+q+8]=s.x,T[z+q+9]=s.y,T[z+q+10]=s.z,T[z+q+11]=D.itemSize===4?s.w:1)}}d={count:u,texture:P,size:new Gt(I,S)},i.set(a,d),a.addEventListener("dispose",x)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(e,"morphTexture",o.morphTexture,n);else{let m=0;for(let g=0;g<l.length;g++)m+=l[g];const _=a.morphTargetsRelative?1:1-m;c.getUniforms().setValue(e,"morphTargetBaseInfluence",_),c.getUniforms().setValue(e,"morphTargetInfluences",l)}c.getUniforms().setValue(e,"morphTargetsTexture",d.texture,n),c.getUniforms().setValue(e,"morphTargetsTextureSize",d.size)}return{update:r}}function y3(e,t,n,i){let s=new WeakMap;function r(c){const l=i.render.frame,h=c.geometry,u=t.get(c,h);if(s.get(u)!==l&&(t.update(u),s.set(u,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),s.get(c)!==l&&(n.update(c.instanceMatrix,e.ARRAY_BUFFER),c.instanceColor!==null&&n.update(c.instanceColor,e.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){const d=c.skeleton;s.get(d)!==l&&(d.update(),s.set(d,l))}return u}function o(){s=new WeakMap}function a(c){const l=c.target;l.removeEventListener("dispose",a),n.remove(l.instanceMatrix),l.instanceColor!==null&&n.remove(l.instanceColor)}return{update:r,dispose:o}}class am extends Ne{constructor(t,n,i,s,r,o,a,c,l,h=Mr){if(h!==Mr&&h!==Rr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&h===Mr&&(i=Os),i===void 0&&h===Rr&&(i=Pr),super(null,s,r,o,a,c,h,i,l),this.isDepthTexture=!0,this.image={width:t,height:n},this.magFilter=a!==void 0?a:Tn,this.minFilter=c!==void 0?c:Tn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){const n=super.toJSON(t);return this.compareFunction!==null&&(n.compareFunction=this.compareFunction),n}}const cm=new Ne,mf=new am(1,1),lm=new Z0,hm=new r2,um=new im,gf=[],_f=[],vf=new Float32Array(16),yf=new Float32Array(9),xf=new Float32Array(4);function $r(e,t,n){const i=e[0];if(i<=0||i>0)return e;const s=t*n;let r=gf[s];if(r===void 0&&(r=new Float32Array(s),gf[s]=r),t!==0){i.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=n,e[o].toArray(r,a)}return r}function Ge(e,t){if(e.length!==t.length)return!1;for(let n=0,i=e.length;n<i;n++)if(e[n]!==t[n])return!1;return!0}function Ve(e,t){for(let n=0,i=t.length;n<i;n++)e[n]=t[n]}function lc(e,t){let n=_f[t];n===void 0&&(n=new Int32Array(t),_f[t]=n);for(let i=0;i!==t;++i)n[i]=e.allocateTextureUnit();return n}function x3(e,t){const n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function M3(e,t){const n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(Ge(n,t))return;e.uniform2fv(this.addr,t),Ve(n,t)}}function S3(e,t){const n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(Ge(n,t))return;e.uniform3fv(this.addr,t),Ve(n,t)}}function b3(e,t){const n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(Ge(n,t))return;e.uniform4fv(this.addr,t),Ve(n,t)}}function E3(e,t){const n=this.cache,i=t.elements;if(i===void 0){if(Ge(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),Ve(n,t)}else{if(Ge(n,i))return;xf.set(i),e.uniformMatrix2fv(this.addr,!1,xf),Ve(n,i)}}function w3(e,t){const n=this.cache,i=t.elements;if(i===void 0){if(Ge(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),Ve(n,t)}else{if(Ge(n,i))return;yf.set(i),e.uniformMatrix3fv(this.addr,!1,yf),Ve(n,i)}}function T3(e,t){const n=this.cache,i=t.elements;if(i===void 0){if(Ge(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),Ve(n,t)}else{if(Ge(n,i))return;vf.set(i),e.uniformMatrix4fv(this.addr,!1,vf),Ve(n,i)}}function A3(e,t){const n=this.cache;n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function C3(e,t){const n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(Ge(n,t))return;e.uniform2iv(this.addr,t),Ve(n,t)}}function P3(e,t){const n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(Ge(n,t))return;e.uniform3iv(this.addr,t),Ve(n,t)}}function R3(e,t){const n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(Ge(n,t))return;e.uniform4iv(this.addr,t),Ve(n,t)}}function L3(e,t){const n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function I3(e,t){const n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(Ge(n,t))return;e.uniform2uiv(this.addr,t),Ve(n,t)}}function D3(e,t){const n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(Ge(n,t))return;e.uniform3uiv(this.addr,t),Ve(n,t)}}function U3(e,t){const n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(Ge(n,t))return;e.uniform4uiv(this.addr,t),Ve(n,t)}}function F3(e,t,n){const i=this.cache,s=n.allocateTextureUnit();i[0]!==s&&(e.uniform1i(this.addr,s),i[0]=s);let r;this.type===e.SAMPLER_2D_SHADOW?(mf.compareFunction=j0,r=mf):r=cm,n.setTexture2D(t||r,s)}function k3(e,t,n){const i=this.cache,s=n.allocateTextureUnit();i[0]!==s&&(e.uniform1i(this.addr,s),i[0]=s),n.setTexture3D(t||hm,s)}function N3(e,t,n){const i=this.cache,s=n.allocateTextureUnit();i[0]!==s&&(e.uniform1i(this.addr,s),i[0]=s),n.setTextureCube(t||um,s)}function B3(e,t,n){const i=this.cache,s=n.allocateTextureUnit();i[0]!==s&&(e.uniform1i(this.addr,s),i[0]=s),n.setTexture2DArray(t||lm,s)}function O3(e){switch(e){case 5126:return x3;case 35664:return M3;case 35665:return S3;case 35666:return b3;case 35674:return E3;case 35675:return w3;case 35676:return T3;case 5124:case 35670:return A3;case 35667:case 35671:return C3;case 35668:case 35672:return P3;case 35669:case 35673:return R3;case 5125:return L3;case 36294:return I3;case 36295:return D3;case 36296:return U3;case 35678:case 36198:case 36298:case 36306:case 35682:return F3;case 35679:case 36299:case 36307:return k3;case 35680:case 36300:case 36308:case 36293:return N3;case 36289:case 36303:case 36311:case 36292:return B3}}function z3(e,t){e.uniform1fv(this.addr,t)}function G3(e,t){const n=$r(t,this.size,2);e.uniform2fv(this.addr,n)}function V3(e,t){const n=$r(t,this.size,3);e.uniform3fv(this.addr,n)}function H3(e,t){const n=$r(t,this.size,4);e.uniform4fv(this.addr,n)}function W3(e,t){const n=$r(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function X3(e,t){const n=$r(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function q3(e,t){const n=$r(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function Y3(e,t){e.uniform1iv(this.addr,t)}function j3(e,t){e.uniform2iv(this.addr,t)}function $3(e,t){e.uniform3iv(this.addr,t)}function K3(e,t){e.uniform4iv(this.addr,t)}function Z3(e,t){e.uniform1uiv(this.addr,t)}function J3(e,t){e.uniform2uiv(this.addr,t)}function Q3(e,t){e.uniform3uiv(this.addr,t)}function tx(e,t){e.uniform4uiv(this.addr,t)}function ex(e,t,n){const i=this.cache,s=t.length,r=lc(n,s);Ge(i,r)||(e.uniform1iv(this.addr,r),Ve(i,r));for(let o=0;o!==s;++o)n.setTexture2D(t[o]||cm,r[o])}function nx(e,t,n){const i=this.cache,s=t.length,r=lc(n,s);Ge(i,r)||(e.uniform1iv(this.addr,r),Ve(i,r));for(let o=0;o!==s;++o)n.setTexture3D(t[o]||hm,r[o])}function ix(e,t,n){const i=this.cache,s=t.length,r=lc(n,s);Ge(i,r)||(e.uniform1iv(this.addr,r),Ve(i,r));for(let o=0;o!==s;++o)n.setTextureCube(t[o]||um,r[o])}function sx(e,t,n){const i=this.cache,s=t.length,r=lc(n,s);Ge(i,r)||(e.uniform1iv(this.addr,r),Ve(i,r));for(let o=0;o!==s;++o)n.setTexture2DArray(t[o]||lm,r[o])}function rx(e){switch(e){case 5126:return z3;case 35664:return G3;case 35665:return V3;case 35666:return H3;case 35674:return W3;case 35675:return X3;case 35676:return q3;case 5124:case 35670:return Y3;case 35667:case 35671:return j3;case 35668:case 35672:return $3;case 35669:case 35673:return K3;case 5125:return Z3;case 36294:return J3;case 36295:return Q3;case 36296:return tx;case 35678:case 36198:case 36298:case 36306:case 35682:return ex;case 35679:case 36299:case 36307:return nx;case 35680:case 36300:case 36308:case 36293:return ix;case 36289:case 36303:case 36311:case 36292:return sx}}class ox{constructor(t,n,i){this.id=t,this.addr=i,this.cache=[],this.type=n.type,this.setValue=O3(n.type)}}class ax{constructor(t,n,i){this.id=t,this.addr=i,this.cache=[],this.type=n.type,this.size=n.size,this.setValue=rx(n.type)}}class cx{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,n,i){const s=this.seq;for(let r=0,o=s.length;r!==o;++r){const a=s[r];a.setValue(t,n[a.id],i)}}}const ol=/(\w+)(\])?(\[|\.)?/g;function Mf(e,t){e.seq.push(t),e.map[t.id]=t}function lx(e,t,n){const i=e.name,s=i.length;for(ol.lastIndex=0;;){const r=ol.exec(i),o=ol.lastIndex;let a=r[1];const c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){Mf(n,l===void 0?new ox(a,e,t):new ax(a,e,t));break}else{let u=n.map[a];u===void 0&&(u=new cx(a),Mf(n,u)),n=u}}}class Ga{constructor(t,n){this.seq=[],this.map={};const i=t.getProgramParameter(n,t.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){const r=t.getActiveUniform(n,s),o=t.getUniformLocation(n,r.name);lx(r,o,this)}}setValue(t,n,i,s){const r=this.map[n];r!==void 0&&r.setValue(t,i,s)}setOptional(t,n,i){const s=n[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,n,i,s){for(let r=0,o=n.length;r!==o;++r){const a=n[r],c=i[a.id];c.needsUpdate!==!1&&a.setValue(t,c.value,s)}}static seqWithValue(t,n){const i=[];for(let s=0,r=t.length;s!==r;++s){const o=t[s];o.id in n&&i.push(o)}return i}}function Sf(e,t,n){const i=e.createShader(t);return e.shaderSource(i,n),e.compileShader(i),i}const hx=37297;let ux=0;function dx(e,t){const n=e.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,n.length);for(let o=s;o<r;o++){const a=o+1;i.push(`${a===t?">":" "} ${a}: ${n[o]}`)}return i.join(`
`)}const bf=new Bt;function fx(e){$t._getMatrix(bf,$t.workingColorSpace,e);const t=`mat3( ${bf.elements.map(n=>n.toFixed(4))} )`;switch($t.getTransfer(e)){case oc:return[t,"LinearTransferOETF"];case re:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",e),[t,"LinearTransferOETF"]}}function Ef(e,t,n){const i=e.getShaderParameter(t,e.COMPILE_STATUS),s=e.getShaderInfoLog(t).trim();if(i&&s==="")return"";const r=/ERROR: 0:(\d+)/.exec(s);if(r){const o=parseInt(r[1]);return n.toUpperCase()+`

`+s+`

`+dx(e.getShaderSource(t),o)}else return s}function px(e,t){const n=fx(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( value.rgb * ${n[0]}, value.a ) );`,"}"].join(`
`)}function mx(e,t){let n;switch(t){case m_:n="Linear";break;case g_:n="Reinhard";break;case __:n="Cineon";break;case v_:n="ACESFilmic";break;case x_:n="AgX";break;case M_:n="Neutral";break;case y_:n="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),n="Linear"}return"vec3 "+e+"( vec3 color ) { return "+n+"ToneMapping( color ); }"}const ya=new U;function gx(){$t.getLuminanceCoefficients(ya);const e=ya.x.toFixed(4),t=ya.y.toFixed(4),n=ya.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${e}, ${t}, ${n} );`,"	return dot( weights, rgb );","}"].join(`
`)}function _x(e){return[e.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",e.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Mo).join(`
`)}function vx(e){const t=[];for(const n in e){const i=e[n];i!==!1&&t.push("#define "+n+" "+i)}return t.join(`
`)}function yx(e,t){const n={},i=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){const r=e.getActiveAttrib(t,s),o=r.name;let a=1;r.type===e.FLOAT_MAT2&&(a=2),r.type===e.FLOAT_MAT3&&(a=3),r.type===e.FLOAT_MAT4&&(a=4),n[o]={type:r.type,location:e.getAttribLocation(t,o),locationSize:a}}return n}function Mo(e){return e!==""}function wf(e,t){const n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Tf(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const xx=/^[ \t]*#include +<([\w\d./]+)>/gm;function Uh(e){return e.replace(xx,Sx)}const Mx=new Map;function Sx(e,t){let n=zt[t];if(n===void 0){const i=Mx.get(t);if(i!==void 0)n=zt[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("Can not resolve #include <"+t+">")}return Uh(n)}const bx=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Af(e){return e.replace(bx,Ex)}function Ex(e,t,n,i){let s="";for(let r=parseInt(t);r<parseInt(n);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Cf(e){let t=`precision ${e.precision} float;
	precision ${e.precision} int;
	precision ${e.precision} sampler2D;
	precision ${e.precision} samplerCube;
	precision ${e.precision} sampler3D;
	precision ${e.precision} sampler2DArray;
	precision ${e.precision} sampler2DShadow;
	precision ${e.precision} samplerCubeShadow;
	precision ${e.precision} sampler2DArrayShadow;
	precision ${e.precision} isampler2D;
	precision ${e.precision} isampler3D;
	precision ${e.precision} isamplerCube;
	precision ${e.precision} isampler2DArray;
	precision ${e.precision} usampler2D;
	precision ${e.precision} usampler3D;
	precision ${e.precision} usamplerCube;
	precision ${e.precision} usampler2DArray;
	`;return e.precision==="highp"?t+=`
#define HIGH_PRECISION`:e.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:e.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function wx(e){let t="SHADOWMAP_TYPE_BASIC";return e.shadowMapType===F0?t="SHADOWMAP_TYPE_PCF":e.shadowMapType===j1?t="SHADOWMAP_TYPE_PCF_SOFT":e.shadowMapType===Li&&(t="SHADOWMAP_TYPE_VSM"),t}function Tx(e){let t="ENVMAP_TYPE_CUBE";if(e.envMap)switch(e.envMapMode){case Ar:case Cr:t="ENVMAP_TYPE_CUBE";break;case rc:t="ENVMAP_TYPE_CUBE_UV";break}return t}function Ax(e){let t="ENVMAP_MODE_REFLECTION";if(e.envMap)switch(e.envMapMode){case Cr:t="ENVMAP_MODE_REFRACTION";break}return t}function Cx(e){let t="ENVMAP_BLENDING_NONE";if(e.envMap)switch(e.combine){case k0:t="ENVMAP_BLENDING_MULTIPLY";break;case f_:t="ENVMAP_BLENDING_MIX";break;case p_:t="ENVMAP_BLENDING_ADD";break}return t}function Px(e){const t=e.envMapCubeUVHeight;if(t===null)return null;const n=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,n),112)),texelHeight:i,maxMip:n}}function Rx(e,t,n,i){const s=e.getContext(),r=n.defines;let o=n.vertexShader,a=n.fragmentShader;const c=wx(n),l=Tx(n),h=Ax(n),u=Cx(n),d=Px(n),f=_x(n),m=vx(r),_=s.createProgram();let g,p,b=n.glslVersion?"#version "+n.glslVersion+`
`:"";n.isRawShaderMaterial?(g=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,m].filter(Mo).join(`
`),g.length>0&&(g+=`
`),p=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,m].filter(Mo).join(`
`),p.length>0&&(p+=`
`)):(g=[Cf(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,m,n.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",n.batching?"#define USE_BATCHING":"",n.batchingColor?"#define USE_BATCHING_COLOR":"",n.instancing?"#define USE_INSTANCING":"",n.instancingColor?"#define USE_INSTANCING_COLOR":"",n.instancingMorph?"#define USE_INSTANCING_MORPH":"",n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.map?"#define USE_MAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+h:"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.displacementMap?"#define USE_DISPLACEMENTMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.mapUv?"#define MAP_UV "+n.mapUv:"",n.alphaMapUv?"#define ALPHAMAP_UV "+n.alphaMapUv:"",n.lightMapUv?"#define LIGHTMAP_UV "+n.lightMapUv:"",n.aoMapUv?"#define AOMAP_UV "+n.aoMapUv:"",n.emissiveMapUv?"#define EMISSIVEMAP_UV "+n.emissiveMapUv:"",n.bumpMapUv?"#define BUMPMAP_UV "+n.bumpMapUv:"",n.normalMapUv?"#define NORMALMAP_UV "+n.normalMapUv:"",n.displacementMapUv?"#define DISPLACEMENTMAP_UV "+n.displacementMapUv:"",n.metalnessMapUv?"#define METALNESSMAP_UV "+n.metalnessMapUv:"",n.roughnessMapUv?"#define ROUGHNESSMAP_UV "+n.roughnessMapUv:"",n.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+n.anisotropyMapUv:"",n.clearcoatMapUv?"#define CLEARCOATMAP_UV "+n.clearcoatMapUv:"",n.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+n.clearcoatNormalMapUv:"",n.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+n.clearcoatRoughnessMapUv:"",n.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+n.iridescenceMapUv:"",n.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+n.iridescenceThicknessMapUv:"",n.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+n.sheenColorMapUv:"",n.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+n.sheenRoughnessMapUv:"",n.specularMapUv?"#define SPECULARMAP_UV "+n.specularMapUv:"",n.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+n.specularColorMapUv:"",n.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+n.specularIntensityMapUv:"",n.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+n.transmissionMapUv:"",n.thicknessMapUv?"#define THICKNESSMAP_UV "+n.thicknessMapUv:"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexColors?"#define USE_COLOR":"",n.vertexAlphas?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.flatShading?"#define FLAT_SHADED":"",n.skinning?"#define USE_SKINNING":"",n.morphTargets?"#define USE_MORPHTARGETS":"",n.morphNormals&&n.flatShading===!1?"#define USE_MORPHNORMALS":"",n.morphColors?"#define USE_MORPHCOLORS":"",n.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+n.morphTextureStride:"",n.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+n.morphTargetsCount:"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+c:"",n.sizeAttenuation?"#define USE_SIZEATTENUATION":"",n.numLightProbes>0?"#define USE_LIGHT_PROBES":"",n.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",n.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Mo).join(`
`),p=[Cf(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,m,n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",n.map?"#define USE_MAP":"",n.matcap?"#define USE_MATCAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+l:"",n.envMap?"#define "+h:"",n.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoat?"#define USE_CLEARCOAT":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.dispersion?"#define USE_DISPERSION":"",n.iridescence?"#define USE_IRIDESCENCE":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaTest?"#define USE_ALPHATEST":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.sheen?"#define USE_SHEEN":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexColors||n.instancingColor||n.batchingColor?"#define USE_COLOR":"",n.vertexAlphas?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.gradientMap?"#define USE_GRADIENTMAP":"",n.flatShading?"#define FLAT_SHADED":"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+c:"",n.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",n.numLightProbes>0?"#define USE_LIGHT_PROBES":"",n.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",n.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",n.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",n.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",n.toneMapping!==ki?"#define TONE_MAPPING":"",n.toneMapping!==ki?zt.tonemapping_pars_fragment:"",n.toneMapping!==ki?mx("toneMapping",n.toneMapping):"",n.dithering?"#define DITHERING":"",n.opaque?"#define OPAQUE":"",zt.colorspace_pars_fragment,px("linearToOutputTexel",n.outputColorSpace),gx(),n.useDepthPacking?"#define DEPTH_PACKING "+n.depthPacking:"",`
`].filter(Mo).join(`
`)),o=Uh(o),o=wf(o,n),o=Tf(o,n),a=Uh(a),a=wf(a,n),a=Tf(a,n),o=Af(o),a=Af(a),n.isRawShaderMaterial!==!0&&(b=`#version 300 es
`,g=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,p=["#define varying in",n.glslVersion===Ui?"":"layout(location = 0) out highp vec4 pc_fragColor;",n.glslVersion===Ui?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const y=b+g+o,v=b+p+a,I=Sf(s,s.VERTEX_SHADER,y),S=Sf(s,s.FRAGMENT_SHADER,v);s.attachShader(_,I),s.attachShader(_,S),n.index0AttributeName!==void 0?s.bindAttribLocation(_,0,n.index0AttributeName):n.morphTargets===!0&&s.bindAttribLocation(_,0,"position"),s.linkProgram(_);function T(E){if(e.debug.checkShaderErrors){const C=s.getProgramInfoLog(_).trim(),R=s.getShaderInfoLog(I).trim(),D=s.getShaderInfoLog(S).trim();let z=!0,O=!0;if(s.getProgramParameter(_,s.LINK_STATUS)===!1)if(z=!1,typeof e.debug.onShaderError=="function")e.debug.onShaderError(s,_,I,S);else{const q=Ef(s,I,"vertex"),G=Ef(s,S,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(_,s.VALIDATE_STATUS)+`

Material Name: `+E.name+`
Material Type: `+E.type+`

Program Info Log: `+C+`
`+q+`
`+G)}else C!==""?console.warn("THREE.WebGLProgram: Program Info Log:",C):(R===""||D==="")&&(O=!1);O&&(E.diagnostics={runnable:z,programLog:C,vertexShader:{log:R,prefix:g},fragmentShader:{log:D,prefix:p}})}s.deleteShader(I),s.deleteShader(S),P=new Ga(s,_),M=yx(s,_)}let P;this.getUniforms=function(){return P===void 0&&T(this),P};let M;this.getAttributes=function(){return M===void 0&&T(this),M};let x=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return x===!1&&(x=s.getProgramParameter(_,hx)),x},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(_),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=ux++,this.cacheKey=t,this.usedTimes=1,this.program=_,this.vertexShader=I,this.fragmentShader=S,this}let Lx=0;class Ix{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const n=t.vertexShader,i=t.fragmentShader,s=this._getShaderStage(n),r=this._getShaderStage(i),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){const n=this.materialCache.get(t);for(const i of n)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const n=this.materialCache;let i=n.get(t);return i===void 0&&(i=new Set,n.set(t,i)),i}_getShaderStage(t){const n=this.shaderCache;let i=n.get(t);return i===void 0&&(i=new Dx(t),n.set(t,i)),i}}class Dx{constructor(t){this.id=Lx++,this.code=t,this.usedTimes=0}}function Ux(e,t,n,i,s,r,o){const a=new xu,c=new Ix,l=new Set,h=[],u=s.logarithmicDepthBuffer,d=s.vertexTextures;let f=s.precision;const m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(M){return l.add(M),M===0?"uv":`uv${M}`}function g(M,x,E,C,R){const D=C.fog,z=R.geometry,O=M.isMeshStandardMaterial?C.environment:null,q=(M.isMeshStandardMaterial?n:t).get(M.envMap||O),G=q&&q.mapping===rc?q.image.height:null,Q=m[M.type];M.precision!==null&&(f=s.getMaxPrecision(M.precision),f!==M.precision&&console.warn("THREE.WebGLProgram.getParameters:",M.precision,"not supported, using",f,"instead."));const nt=z.morphAttributes.position||z.morphAttributes.normal||z.morphAttributes.color,ht=nt!==void 0?nt.length:0;let It=0;z.morphAttributes.position!==void 0&&(It=1),z.morphAttributes.normal!==void 0&&(It=2),z.morphAttributes.color!==void 0&&(It=3);let Vt,Y,J,mt;if(Q){const ie=li[Q];Vt=ie.vertexShader,Y=ie.fragmentShader}else Vt=M.vertexShader,Y=M.fragmentShader,c.update(M),J=c.getVertexShaderID(M),mt=c.getFragmentShaderID(M);const it=e.getRenderTarget(),Mt=e.state.buffers.depth.getReversed(),Ct=R.isInstancedMesh===!0,Ft=R.isBatchedMesh===!0,ge=!!M.map,Yt=!!M.matcap,Ae=!!q,B=!!M.aoMap,Un=!!M.lightMap,Ht=!!M.bumpMap,Wt=!!M.normalMap,Pt=!!M.displacementMap,he=!!M.emissiveMap,At=!!M.metalnessMap,L=!!M.roughnessMap,w=M.anisotropy>0,V=M.clearcoat>0,$=M.dispersion>0,Z=M.iridescence>0,j=M.sheen>0,bt=M.transmission>0,ot=w&&!!M.anisotropyMap,ut=V&&!!M.clearcoatMap,jt=V&&!!M.clearcoatNormalMap,tt=V&&!!M.clearcoatRoughnessMap,ft=Z&&!!M.iridescenceMap,Rt=Z&&!!M.iridescenceThicknessMap,Lt=j&&!!M.sheenColorMap,pt=j&&!!M.sheenRoughnessMap,Xt=!!M.specularMap,Ot=!!M.specularColorMap,ce=!!M.specularIntensityMap,F=bt&&!!M.transmissionMap,rt=bt&&!!M.thicknessMap,X=!!M.gradientMap,K=!!M.alphaMap,lt=M.alphaTest>0,at=!!M.alphaHash,kt=!!M.extensions;let be=ki;M.toneMapped&&(it===null||it.isXRRenderTarget===!0)&&(be=e.toneMapping);const $e={shaderID:Q,shaderType:M.type,shaderName:M.name,vertexShader:Vt,fragmentShader:Y,defines:M.defines,customVertexShaderID:J,customFragmentShaderID:mt,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:f,batching:Ft,batchingColor:Ft&&R._colorsTexture!==null,instancing:Ct,instancingColor:Ct&&R.instanceColor!==null,instancingMorph:Ct&&R.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:it===null?e.outputColorSpace:it.isXRRenderTarget===!0?it.texture.colorSpace:qr,alphaToCoverage:!!M.alphaToCoverage,map:ge,matcap:Yt,envMap:Ae,envMapMode:Ae&&q.mapping,envMapCubeUVHeight:G,aoMap:B,lightMap:Un,bumpMap:Ht,normalMap:Wt,displacementMap:d&&Pt,emissiveMap:he,normalMapObjectSpace:Wt&&M.normalMapType===T_,normalMapTangentSpace:Wt&&M.normalMapType===w_,metalnessMap:At,roughnessMap:L,anisotropy:w,anisotropyMap:ot,clearcoat:V,clearcoatMap:ut,clearcoatNormalMap:jt,clearcoatRoughnessMap:tt,dispersion:$,iridescence:Z,iridescenceMap:ft,iridescenceThicknessMap:Rt,sheen:j,sheenColorMap:Lt,sheenRoughnessMap:pt,specularMap:Xt,specularColorMap:Ot,specularIntensityMap:ce,transmission:bt,transmissionMap:F,thicknessMap:rt,gradientMap:X,opaque:M.transparent===!1&&M.blending===xr&&M.alphaToCoverage===!1,alphaMap:K,alphaTest:lt,alphaHash:at,combine:M.combine,mapUv:ge&&_(M.map.channel),aoMapUv:B&&_(M.aoMap.channel),lightMapUv:Un&&_(M.lightMap.channel),bumpMapUv:Ht&&_(M.bumpMap.channel),normalMapUv:Wt&&_(M.normalMap.channel),displacementMapUv:Pt&&_(M.displacementMap.channel),emissiveMapUv:he&&_(M.emissiveMap.channel),metalnessMapUv:At&&_(M.metalnessMap.channel),roughnessMapUv:L&&_(M.roughnessMap.channel),anisotropyMapUv:ot&&_(M.anisotropyMap.channel),clearcoatMapUv:ut&&_(M.clearcoatMap.channel),clearcoatNormalMapUv:jt&&_(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:tt&&_(M.clearcoatRoughnessMap.channel),iridescenceMapUv:ft&&_(M.iridescenceMap.channel),iridescenceThicknessMapUv:Rt&&_(M.iridescenceThicknessMap.channel),sheenColorMapUv:Lt&&_(M.sheenColorMap.channel),sheenRoughnessMapUv:pt&&_(M.sheenRoughnessMap.channel),specularMapUv:Xt&&_(M.specularMap.channel),specularColorMapUv:Ot&&_(M.specularColorMap.channel),specularIntensityMapUv:ce&&_(M.specularIntensityMap.channel),transmissionMapUv:F&&_(M.transmissionMap.channel),thicknessMapUv:rt&&_(M.thicknessMap.channel),alphaMapUv:K&&_(M.alphaMap.channel),vertexTangents:!!z.attributes.tangent&&(Wt||w),vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!z.attributes.color&&z.attributes.color.itemSize===4,pointsUvs:R.isPoints===!0&&!!z.attributes.uv&&(ge||K),fog:!!D,useFog:M.fog===!0,fogExp2:!!D&&D.isFogExp2,flatShading:M.flatShading===!0,sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:Mt,skinning:R.isSkinnedMesh===!0,morphTargets:z.morphAttributes.position!==void 0,morphNormals:z.morphAttributes.normal!==void 0,morphColors:z.morphAttributes.color!==void 0,morphTargetsCount:ht,morphTextureStride:It,numDirLights:x.directional.length,numPointLights:x.point.length,numSpotLights:x.spot.length,numSpotLightMaps:x.spotLightMap.length,numRectAreaLights:x.rectArea.length,numHemiLights:x.hemi.length,numDirLightShadows:x.directionalShadowMap.length,numPointLightShadows:x.pointShadowMap.length,numSpotLightShadows:x.spotShadowMap.length,numSpotLightShadowsWithMaps:x.numSpotLightShadowsWithMaps,numLightProbes:x.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:M.dithering,shadowMapEnabled:e.shadowMap.enabled&&E.length>0,shadowMapType:e.shadowMap.type,toneMapping:be,decodeVideoTexture:ge&&M.map.isVideoTexture===!0&&$t.getTransfer(M.map.colorSpace)===re,decodeVideoTextureEmissive:he&&M.emissiveMap.isVideoTexture===!0&&$t.getTransfer(M.emissiveMap.colorSpace)===re,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===wn,flipSided:M.side===mn,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionClipCullDistance:kt&&M.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(kt&&M.extensions.multiDraw===!0||Ft)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()};return $e.vertexUv1s=l.has(1),$e.vertexUv2s=l.has(2),$e.vertexUv3s=l.has(3),l.clear(),$e}function p(M){const x=[];if(M.shaderID?x.push(M.shaderID):(x.push(M.customVertexShaderID),x.push(M.customFragmentShaderID)),M.defines!==void 0)for(const E in M.defines)x.push(E),x.push(M.defines[E]);return M.isRawShaderMaterial===!1&&(b(x,M),y(x,M),x.push(e.outputColorSpace)),x.push(M.customProgramCacheKey),x.join()}function b(M,x){M.push(x.precision),M.push(x.outputColorSpace),M.push(x.envMapMode),M.push(x.envMapCubeUVHeight),M.push(x.mapUv),M.push(x.alphaMapUv),M.push(x.lightMapUv),M.push(x.aoMapUv),M.push(x.bumpMapUv),M.push(x.normalMapUv),M.push(x.displacementMapUv),M.push(x.emissiveMapUv),M.push(x.metalnessMapUv),M.push(x.roughnessMapUv),M.push(x.anisotropyMapUv),M.push(x.clearcoatMapUv),M.push(x.clearcoatNormalMapUv),M.push(x.clearcoatRoughnessMapUv),M.push(x.iridescenceMapUv),M.push(x.iridescenceThicknessMapUv),M.push(x.sheenColorMapUv),M.push(x.sheenRoughnessMapUv),M.push(x.specularMapUv),M.push(x.specularColorMapUv),M.push(x.specularIntensityMapUv),M.push(x.transmissionMapUv),M.push(x.thicknessMapUv),M.push(x.combine),M.push(x.fogExp2),M.push(x.sizeAttenuation),M.push(x.morphTargetsCount),M.push(x.morphAttributeCount),M.push(x.numDirLights),M.push(x.numPointLights),M.push(x.numSpotLights),M.push(x.numSpotLightMaps),M.push(x.numHemiLights),M.push(x.numRectAreaLights),M.push(x.numDirLightShadows),M.push(x.numPointLightShadows),M.push(x.numSpotLightShadows),M.push(x.numSpotLightShadowsWithMaps),M.push(x.numLightProbes),M.push(x.shadowMapType),M.push(x.toneMapping),M.push(x.numClippingPlanes),M.push(x.numClipIntersection),M.push(x.depthPacking)}function y(M,x){a.disableAll(),x.supportsVertexTextures&&a.enable(0),x.instancing&&a.enable(1),x.instancingColor&&a.enable(2),x.instancingMorph&&a.enable(3),x.matcap&&a.enable(4),x.envMap&&a.enable(5),x.normalMapObjectSpace&&a.enable(6),x.normalMapTangentSpace&&a.enable(7),x.clearcoat&&a.enable(8),x.iridescence&&a.enable(9),x.alphaTest&&a.enable(10),x.vertexColors&&a.enable(11),x.vertexAlphas&&a.enable(12),x.vertexUv1s&&a.enable(13),x.vertexUv2s&&a.enable(14),x.vertexUv3s&&a.enable(15),x.vertexTangents&&a.enable(16),x.anisotropy&&a.enable(17),x.alphaHash&&a.enable(18),x.batching&&a.enable(19),x.dispersion&&a.enable(20),x.batchingColor&&a.enable(21),M.push(a.mask),a.disableAll(),x.fog&&a.enable(0),x.useFog&&a.enable(1),x.flatShading&&a.enable(2),x.logarithmicDepthBuffer&&a.enable(3),x.reverseDepthBuffer&&a.enable(4),x.skinning&&a.enable(5),x.morphTargets&&a.enable(6),x.morphNormals&&a.enable(7),x.morphColors&&a.enable(8),x.premultipliedAlpha&&a.enable(9),x.shadowMapEnabled&&a.enable(10),x.doubleSided&&a.enable(11),x.flipSided&&a.enable(12),x.useDepthPacking&&a.enable(13),x.dithering&&a.enable(14),x.transmission&&a.enable(15),x.sheen&&a.enable(16),x.opaque&&a.enable(17),x.pointsUvs&&a.enable(18),x.decodeVideoTexture&&a.enable(19),x.decodeVideoTextureEmissive&&a.enable(20),x.alphaToCoverage&&a.enable(21),M.push(a.mask)}function v(M){const x=m[M.type];let E;if(x){const C=li[x];E=_2.clone(C.uniforms)}else E=M.uniforms;return E}function I(M,x){let E;for(let C=0,R=h.length;C<R;C++){const D=h[C];if(D.cacheKey===x){E=D,++E.usedTimes;break}}return E===void 0&&(E=new Rx(e,x,M,r),h.push(E)),E}function S(M){if(--M.usedTimes===0){const x=h.indexOf(M);h[x]=h[h.length-1],h.pop(),M.destroy()}}function T(M){c.remove(M)}function P(){c.dispose()}return{getParameters:g,getProgramCacheKey:p,getUniforms:v,acquireProgram:I,releaseProgram:S,releaseShaderCache:T,programs:h,dispose:P}}function Fx(){let e=new WeakMap;function t(o){return e.has(o)}function n(o){let a=e.get(o);return a===void 0&&(a={},e.set(o,a)),a}function i(o){e.delete(o)}function s(o,a,c){e.get(o)[a]=c}function r(){e=new WeakMap}return{has:t,get:n,remove:i,update:s,dispose:r}}function kx(e,t){return e.groupOrder!==t.groupOrder?e.groupOrder-t.groupOrder:e.renderOrder!==t.renderOrder?e.renderOrder-t.renderOrder:e.material.id!==t.material.id?e.material.id-t.material.id:e.z!==t.z?e.z-t.z:e.id-t.id}function Pf(e,t){return e.groupOrder!==t.groupOrder?e.groupOrder-t.groupOrder:e.renderOrder!==t.renderOrder?e.renderOrder-t.renderOrder:e.z!==t.z?t.z-e.z:e.id-t.id}function Rf(){const e=[];let t=0;const n=[],i=[],s=[];function r(){t=0,n.length=0,i.length=0,s.length=0}function o(u,d,f,m,_,g){let p=e[t];return p===void 0?(p={id:u.id,object:u,geometry:d,material:f,groupOrder:m,renderOrder:u.renderOrder,z:_,group:g},e[t]=p):(p.id=u.id,p.object=u,p.geometry=d,p.material=f,p.groupOrder=m,p.renderOrder=u.renderOrder,p.z=_,p.group=g),t++,p}function a(u,d,f,m,_,g){const p=o(u,d,f,m,_,g);f.transmission>0?i.push(p):f.transparent===!0?s.push(p):n.push(p)}function c(u,d,f,m,_,g){const p=o(u,d,f,m,_,g);f.transmission>0?i.unshift(p):f.transparent===!0?s.unshift(p):n.unshift(p)}function l(u,d){n.length>1&&n.sort(u||kx),i.length>1&&i.sort(d||Pf),s.length>1&&s.sort(d||Pf)}function h(){for(let u=t,d=e.length;u<d;u++){const f=e[u];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:n,transmissive:i,transparent:s,init:r,push:a,unshift:c,finish:h,sort:l}}function Nx(){let e=new WeakMap;function t(i,s){const r=e.get(i);let o;return r===void 0?(o=new Rf,e.set(i,[o])):s>=r.length?(o=new Rf,r.push(o)):o=r[s],o}function n(){e=new WeakMap}return{get:t,dispose:n}}function Bx(){const e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case"DirectionalLight":n={direction:new U,color:new Kt};break;case"SpotLight":n={position:new U,direction:new U,color:new Kt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":n={position:new U,color:new Kt,distance:0,decay:0};break;case"HemisphereLight":n={direction:new U,skyColor:new Kt,groundColor:new Kt};break;case"RectAreaLight":n={color:new Kt,position:new U,halfWidth:new U,halfHeight:new U};break}return e[t.id]=n,n}}}function Ox(){const e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case"DirectionalLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Gt};break;case"SpotLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Gt};break;case"PointLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Gt,shadowCameraNear:1,shadowCameraFar:1e3};break}return e[t.id]=n,n}}}let zx=0;function Gx(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+(t.map?1:0)-(e.map?1:0)}function Vx(e){const t=new Bx,n=Ox(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)i.probe.push(new U);const s=new U,r=new Me,o=new Me;function a(l){let h=0,u=0,d=0;for(let M=0;M<9;M++)i.probe[M].set(0,0,0);let f=0,m=0,_=0,g=0,p=0,b=0,y=0,v=0,I=0,S=0,T=0;l.sort(Gx);for(let M=0,x=l.length;M<x;M++){const E=l[M],C=E.color,R=E.intensity,D=E.distance,z=E.shadow&&E.shadow.map?E.shadow.map.texture:null;if(E.isAmbientLight)h+=C.r*R,u+=C.g*R,d+=C.b*R;else if(E.isLightProbe){for(let O=0;O<9;O++)i.probe[O].addScaledVector(E.sh.coefficients[O],R);T++}else if(E.isDirectionalLight){const O=t.get(E);if(O.color.copy(E.color).multiplyScalar(E.intensity),E.castShadow){const q=E.shadow,G=n.get(E);G.shadowIntensity=q.intensity,G.shadowBias=q.bias,G.shadowNormalBias=q.normalBias,G.shadowRadius=q.radius,G.shadowMapSize=q.mapSize,i.directionalShadow[f]=G,i.directionalShadowMap[f]=z,i.directionalShadowMatrix[f]=E.shadow.matrix,b++}i.directional[f]=O,f++}else if(E.isSpotLight){const O=t.get(E);O.position.setFromMatrixPosition(E.matrixWorld),O.color.copy(C).multiplyScalar(R),O.distance=D,O.coneCos=Math.cos(E.angle),O.penumbraCos=Math.cos(E.angle*(1-E.penumbra)),O.decay=E.decay,i.spot[_]=O;const q=E.shadow;if(E.map&&(i.spotLightMap[I]=E.map,I++,q.updateMatrices(E),E.castShadow&&S++),i.spotLightMatrix[_]=q.matrix,E.castShadow){const G=n.get(E);G.shadowIntensity=q.intensity,G.shadowBias=q.bias,G.shadowNormalBias=q.normalBias,G.shadowRadius=q.radius,G.shadowMapSize=q.mapSize,i.spotShadow[_]=G,i.spotShadowMap[_]=z,v++}_++}else if(E.isRectAreaLight){const O=t.get(E);O.color.copy(C).multiplyScalar(R),O.halfWidth.set(E.width*.5,0,0),O.halfHeight.set(0,E.height*.5,0),i.rectArea[g]=O,g++}else if(E.isPointLight){const O=t.get(E);if(O.color.copy(E.color).multiplyScalar(E.intensity),O.distance=E.distance,O.decay=E.decay,E.castShadow){const q=E.shadow,G=n.get(E);G.shadowIntensity=q.intensity,G.shadowBias=q.bias,G.shadowNormalBias=q.normalBias,G.shadowRadius=q.radius,G.shadowMapSize=q.mapSize,G.shadowCameraNear=q.camera.near,G.shadowCameraFar=q.camera.far,i.pointShadow[m]=G,i.pointShadowMap[m]=z,i.pointShadowMatrix[m]=E.shadow.matrix,y++}i.point[m]=O,m++}else if(E.isHemisphereLight){const O=t.get(E);O.skyColor.copy(E.color).multiplyScalar(R),O.groundColor.copy(E.groundColor).multiplyScalar(R),i.hemi[p]=O,p++}}g>0&&(e.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=st.LTC_FLOAT_1,i.rectAreaLTC2=st.LTC_FLOAT_2):(i.rectAreaLTC1=st.LTC_HALF_1,i.rectAreaLTC2=st.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=u,i.ambient[2]=d;const P=i.hash;(P.directionalLength!==f||P.pointLength!==m||P.spotLength!==_||P.rectAreaLength!==g||P.hemiLength!==p||P.numDirectionalShadows!==b||P.numPointShadows!==y||P.numSpotShadows!==v||P.numSpotMaps!==I||P.numLightProbes!==T)&&(i.directional.length=f,i.spot.length=_,i.rectArea.length=g,i.point.length=m,i.hemi.length=p,i.directionalShadow.length=b,i.directionalShadowMap.length=b,i.pointShadow.length=y,i.pointShadowMap.length=y,i.spotShadow.length=v,i.spotShadowMap.length=v,i.directionalShadowMatrix.length=b,i.pointShadowMatrix.length=y,i.spotLightMatrix.length=v+I-S,i.spotLightMap.length=I,i.numSpotLightShadowsWithMaps=S,i.numLightProbes=T,P.directionalLength=f,P.pointLength=m,P.spotLength=_,P.rectAreaLength=g,P.hemiLength=p,P.numDirectionalShadows=b,P.numPointShadows=y,P.numSpotShadows=v,P.numSpotMaps=I,P.numLightProbes=T,i.version=zx++)}function c(l,h){let u=0,d=0,f=0,m=0,_=0;const g=h.matrixWorldInverse;for(let p=0,b=l.length;p<b;p++){const y=l[p];if(y.isDirectionalLight){const v=i.directional[u];v.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(g),u++}else if(y.isSpotLight){const v=i.spot[f];v.position.setFromMatrixPosition(y.matrixWorld),v.position.applyMatrix4(g),v.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(g),f++}else if(y.isRectAreaLight){const v=i.rectArea[m];v.position.setFromMatrixPosition(y.matrixWorld),v.position.applyMatrix4(g),o.identity(),r.copy(y.matrixWorld),r.premultiply(g),o.extractRotation(r),v.halfWidth.set(y.width*.5,0,0),v.halfHeight.set(0,y.height*.5,0),v.halfWidth.applyMatrix4(o),v.halfHeight.applyMatrix4(o),m++}else if(y.isPointLight){const v=i.point[d];v.position.setFromMatrixPosition(y.matrixWorld),v.position.applyMatrix4(g),d++}else if(y.isHemisphereLight){const v=i.hemi[_];v.direction.setFromMatrixPosition(y.matrixWorld),v.direction.transformDirection(g),_++}}}return{setup:a,setupView:c,state:i}}function Lf(e){const t=new Vx(e),n=[],i=[];function s(h){l.camera=h,n.length=0,i.length=0}function r(h){n.push(h)}function o(h){i.push(h)}function a(){t.setup(n)}function c(h){t.setupView(n,h)}const l={lightsArray:n,shadowsArray:i,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:a,setupLightsView:c,pushLight:r,pushShadow:o}}function Hx(e){let t=new WeakMap;function n(s,r=0){const o=t.get(s);let a;return o===void 0?(a=new Lf(e),t.set(s,[a])):r>=o.length?(a=new Lf(e),o.push(a)):a=o[r],a}function i(){t=new WeakMap}return{get:n,dispose:i}}class Wx extends Go{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=b_,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class Xx extends Go{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}const qx=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Yx=`uniform sampler2D shadow_pass;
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
}`;function jx(e,t,n){let i=new sm;const s=new Gt,r=new Gt,o=new Pe,a=new Wx({depthPacking:E_}),c=new Xx,l={},h=n.maxTextureSize,u={[hs]:mn,[mn]:hs,[wn]:wn},d=new Re({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Gt},radius:{value:4}},vertexShader:qx,fragmentShader:Yx}),f=d.clone();f.defines.HORIZONTAL_PASS=1;const m=new Be;m.setAttribute("position",new se(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const _=new De(m,d),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=F0;let p=this.type;this.render=function(S,T,P){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||S.length===0)return;const M=e.getRenderTarget(),x=e.getActiveCubeFace(),E=e.getActiveMipmapLevel(),C=e.state;C.setBlending(as),C.buffers.color.setClear(1,1,1,1),C.buffers.depth.setTest(!0),C.setScissorTest(!1);const R=p!==Li&&this.type===Li,D=p===Li&&this.type!==Li;for(let z=0,O=S.length;z<O;z++){const q=S[z],G=q.shadow;if(G===void 0){console.warn("THREE.WebGLShadowMap:",q,"has no shadow.");continue}if(G.autoUpdate===!1&&G.needsUpdate===!1)continue;s.copy(G.mapSize);const Q=G.getFrameExtents();if(s.multiply(Q),r.copy(G.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/Q.x),s.x=r.x*Q.x,G.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/Q.y),s.y=r.y*Q.y,G.mapSize.y=r.y)),G.map===null||R===!0||D===!0){const ht=this.type!==Li?{minFilter:Tn,magFilter:Tn}:{};G.map!==null&&G.map.dispose(),G.map=new us(s.x,s.y,ht),G.map.texture.name=q.name+".shadowMap",G.camera.updateProjectionMatrix()}e.setRenderTarget(G.map),e.clear();const nt=G.getViewportCount();for(let ht=0;ht<nt;ht++){const It=G.getViewport(ht);o.set(r.x*It.x,r.y*It.y,r.x*It.z,r.y*It.w),C.viewport(o),G.updateMatrices(q,ht),i=G.getFrustum(),v(T,P,G.camera,q,this.type)}G.isPointLightShadow!==!0&&this.type===Li&&b(G,P),G.needsUpdate=!1}p=this.type,g.needsUpdate=!1,e.setRenderTarget(M,x,E)};function b(S,T){const P=t.update(_);d.defines.VSM_SAMPLES!==S.blurSamples&&(d.defines.VSM_SAMPLES=S.blurSamples,f.defines.VSM_SAMPLES=S.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),S.mapPass===null&&(S.mapPass=new us(s.x,s.y)),d.uniforms.shadow_pass.value=S.map.texture,d.uniforms.resolution.value=S.mapSize,d.uniforms.radius.value=S.radius,e.setRenderTarget(S.mapPass),e.clear(),e.renderBufferDirect(T,null,P,d,_,null),f.uniforms.shadow_pass.value=S.mapPass.texture,f.uniforms.resolution.value=S.mapSize,f.uniforms.radius.value=S.radius,e.setRenderTarget(S.map),e.clear(),e.renderBufferDirect(T,null,P,f,_,null)}function y(S,T,P,M){let x=null;const E=P.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(E!==void 0)x=E;else if(x=P.isPointLight===!0?c:a,e.localClippingEnabled&&T.clipShadows===!0&&Array.isArray(T.clippingPlanes)&&T.clippingPlanes.length!==0||T.displacementMap&&T.displacementScale!==0||T.alphaMap&&T.alphaTest>0||T.map&&T.alphaTest>0){const C=x.uuid,R=T.uuid;let D=l[C];D===void 0&&(D={},l[C]=D);let z=D[R];z===void 0&&(z=x.clone(),D[R]=z,T.addEventListener("dispose",I)),x=z}if(x.visible=T.visible,x.wireframe=T.wireframe,M===Li?x.side=T.shadowSide!==null?T.shadowSide:T.side:x.side=T.shadowSide!==null?T.shadowSide:u[T.side],x.alphaMap=T.alphaMap,x.alphaTest=T.alphaTest,x.map=T.map,x.clipShadows=T.clipShadows,x.clippingPlanes=T.clippingPlanes,x.clipIntersection=T.clipIntersection,x.displacementMap=T.displacementMap,x.displacementScale=T.displacementScale,x.displacementBias=T.displacementBias,x.wireframeLinewidth=T.wireframeLinewidth,x.linewidth=T.linewidth,P.isPointLight===!0&&x.isMeshDistanceMaterial===!0){const C=e.properties.get(x);C.light=P}return x}function v(S,T,P,M,x){if(S.visible===!1)return;if(S.layers.test(T.layers)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&x===Li)&&(!S.frustumCulled||i.intersectsObject(S))){S.modelViewMatrix.multiplyMatrices(P.matrixWorldInverse,S.matrixWorld);const R=t.update(S),D=S.material;if(Array.isArray(D)){const z=R.groups;for(let O=0,q=z.length;O<q;O++){const G=z[O],Q=D[G.materialIndex];if(Q&&Q.visible){const nt=y(S,Q,M,x);S.onBeforeShadow(e,S,T,P,R,nt,G),e.renderBufferDirect(P,null,R,nt,S,G),S.onAfterShadow(e,S,T,P,R,nt,G)}}}else if(D.visible){const z=y(S,D,M,x);S.onBeforeShadow(e,S,T,P,R,z,null),e.renderBufferDirect(P,null,R,z,S,null),S.onAfterShadow(e,S,T,P,R,z,null)}}const C=S.children;for(let R=0,D=C.length;R<D;R++)v(C[R],T,P,M,x)}function I(S){S.target.removeEventListener("dispose",I);for(const P in l){const M=l[P],x=S.target.uuid;x in M&&(M[x].dispose(),delete M[x])}}}const $x={[Zl]:Jl,[Ql]:nh,[th]:ih,[Tr]:eh,[Jl]:Zl,[nh]:Ql,[ih]:th,[eh]:Tr};function Kx(e,t){function n(){let F=!1;const rt=new Pe;let X=null;const K=new Pe(0,0,0,0);return{setMask:function(lt){X!==lt&&!F&&(e.colorMask(lt,lt,lt,lt),X=lt)},setLocked:function(lt){F=lt},setClear:function(lt,at,kt,be,$e){$e===!0&&(lt*=be,at*=be,kt*=be),rt.set(lt,at,kt,be),K.equals(rt)===!1&&(e.clearColor(lt,at,kt,be),K.copy(rt))},reset:function(){F=!1,X=null,K.set(-1,0,0,0)}}}function i(){let F=!1,rt=!1,X=null,K=null,lt=null;return{setReversed:function(at){if(rt!==at){const kt=t.get("EXT_clip_control");rt?kt.clipControlEXT(kt.LOWER_LEFT_EXT,kt.ZERO_TO_ONE_EXT):kt.clipControlEXT(kt.LOWER_LEFT_EXT,kt.NEGATIVE_ONE_TO_ONE_EXT);const be=lt;lt=null,this.setClear(be)}rt=at},getReversed:function(){return rt},setTest:function(at){at?it(e.DEPTH_TEST):Mt(e.DEPTH_TEST)},setMask:function(at){X!==at&&!F&&(e.depthMask(at),X=at)},setFunc:function(at){if(rt&&(at=$x[at]),K!==at){switch(at){case Zl:e.depthFunc(e.NEVER);break;case Jl:e.depthFunc(e.ALWAYS);break;case Ql:e.depthFunc(e.LESS);break;case Tr:e.depthFunc(e.LEQUAL);break;case th:e.depthFunc(e.EQUAL);break;case eh:e.depthFunc(e.GEQUAL);break;case nh:e.depthFunc(e.GREATER);break;case ih:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}K=at}},setLocked:function(at){F=at},setClear:function(at){lt!==at&&(rt&&(at=1-at),e.clearDepth(at),lt=at)},reset:function(){F=!1,X=null,K=null,lt=null,rt=!1}}}function s(){let F=!1,rt=null,X=null,K=null,lt=null,at=null,kt=null,be=null,$e=null;return{setTest:function(ie){F||(ie?it(e.STENCIL_TEST):Mt(e.STENCIL_TEST))},setMask:function(ie){rt!==ie&&!F&&(e.stencilMask(ie),rt=ie)},setFunc:function(ie,Wn,Si){(X!==ie||K!==Wn||lt!==Si)&&(e.stencilFunc(ie,Wn,Si),X=ie,K=Wn,lt=Si)},setOp:function(ie,Wn,Si){(at!==ie||kt!==Wn||be!==Si)&&(e.stencilOp(ie,Wn,Si),at=ie,kt=Wn,be=Si)},setLocked:function(ie){F=ie},setClear:function(ie){$e!==ie&&(e.clearStencil(ie),$e=ie)},reset:function(){F=!1,rt=null,X=null,K=null,lt=null,at=null,kt=null,be=null,$e=null}}}const r=new n,o=new i,a=new s,c=new WeakMap,l=new WeakMap;let h={},u={},d=new WeakMap,f=[],m=null,_=!1,g=null,p=null,b=null,y=null,v=null,I=null,S=null,T=new Kt(0,0,0),P=0,M=!1,x=null,E=null,C=null,R=null,D=null;const z=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let O=!1,q=0;const G=e.getParameter(e.VERSION);G.indexOf("WebGL")!==-1?(q=parseFloat(/^WebGL (\d)/.exec(G)[1]),O=q>=1):G.indexOf("OpenGL ES")!==-1&&(q=parseFloat(/^OpenGL ES (\d)/.exec(G)[1]),O=q>=2);let Q=null,nt={};const ht=e.getParameter(e.SCISSOR_BOX),It=e.getParameter(e.VIEWPORT),Vt=new Pe().fromArray(ht),Y=new Pe().fromArray(It);function J(F,rt,X,K){const lt=new Uint8Array(4),at=e.createTexture();e.bindTexture(F,at),e.texParameteri(F,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(F,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let kt=0;kt<X;kt++)F===e.TEXTURE_3D||F===e.TEXTURE_2D_ARRAY?e.texImage3D(rt,0,e.RGBA,1,1,K,0,e.RGBA,e.UNSIGNED_BYTE,lt):e.texImage2D(rt+kt,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,lt);return at}const mt={};mt[e.TEXTURE_2D]=J(e.TEXTURE_2D,e.TEXTURE_2D,1),mt[e.TEXTURE_CUBE_MAP]=J(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),mt[e.TEXTURE_2D_ARRAY]=J(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),mt[e.TEXTURE_3D]=J(e.TEXTURE_3D,e.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),it(e.DEPTH_TEST),o.setFunc(Tr),Ht(!1),Wt(Fd),it(e.CULL_FACE),B(as);function it(F){h[F]!==!0&&(e.enable(F),h[F]=!0)}function Mt(F){h[F]!==!1&&(e.disable(F),h[F]=!1)}function Ct(F,rt){return u[F]!==rt?(e.bindFramebuffer(F,rt),u[F]=rt,F===e.DRAW_FRAMEBUFFER&&(u[e.FRAMEBUFFER]=rt),F===e.FRAMEBUFFER&&(u[e.DRAW_FRAMEBUFFER]=rt),!0):!1}function Ft(F,rt){let X=f,K=!1;if(F){X=d.get(rt),X===void 0&&(X=[],d.set(rt,X));const lt=F.textures;if(X.length!==lt.length||X[0]!==e.COLOR_ATTACHMENT0){for(let at=0,kt=lt.length;at<kt;at++)X[at]=e.COLOR_ATTACHMENT0+at;X.length=lt.length,K=!0}}else X[0]!==e.BACK&&(X[0]=e.BACK,K=!0);K&&e.drawBuffers(X)}function ge(F){return m!==F?(e.useProgram(F),m=F,!0):!1}const Yt={[ws]:e.FUNC_ADD,[K1]:e.FUNC_SUBTRACT,[Z1]:e.FUNC_REVERSE_SUBTRACT};Yt[J1]=e.MIN,Yt[Q1]=e.MAX;const Ae={[t_]:e.ZERO,[e_]:e.ONE,[n_]:e.SRC_COLOR,[$l]:e.SRC_ALPHA,[c_]:e.SRC_ALPHA_SATURATE,[o_]:e.DST_COLOR,[s_]:e.DST_ALPHA,[i_]:e.ONE_MINUS_SRC_COLOR,[Kl]:e.ONE_MINUS_SRC_ALPHA,[a_]:e.ONE_MINUS_DST_COLOR,[r_]:e.ONE_MINUS_DST_ALPHA,[l_]:e.CONSTANT_COLOR,[h_]:e.ONE_MINUS_CONSTANT_COLOR,[u_]:e.CONSTANT_ALPHA,[d_]:e.ONE_MINUS_CONSTANT_ALPHA};function B(F,rt,X,K,lt,at,kt,be,$e,ie){if(F===as){_===!0&&(Mt(e.BLEND),_=!1);return}if(_===!1&&(it(e.BLEND),_=!0),F!==$1){if(F!==g||ie!==M){if((p!==ws||v!==ws)&&(e.blendEquation(e.FUNC_ADD),p=ws,v=ws),ie)switch(F){case xr:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case fi:e.blendFunc(e.ONE,e.ONE);break;case kd:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case Nd:e.blendFuncSeparate(e.ZERO,e.SRC_COLOR,e.ZERO,e.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",F);break}else switch(F){case xr:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case fi:e.blendFunc(e.SRC_ALPHA,e.ONE);break;case kd:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case Nd:e.blendFunc(e.ZERO,e.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",F);break}b=null,y=null,I=null,S=null,T.set(0,0,0),P=0,g=F,M=ie}return}lt=lt||rt,at=at||X,kt=kt||K,(rt!==p||lt!==v)&&(e.blendEquationSeparate(Yt[rt],Yt[lt]),p=rt,v=lt),(X!==b||K!==y||at!==I||kt!==S)&&(e.blendFuncSeparate(Ae[X],Ae[K],Ae[at],Ae[kt]),b=X,y=K,I=at,S=kt),(be.equals(T)===!1||$e!==P)&&(e.blendColor(be.r,be.g,be.b,$e),T.copy(be),P=$e),g=F,M=!1}function Un(F,rt){F.side===wn?Mt(e.CULL_FACE):it(e.CULL_FACE);let X=F.side===mn;rt&&(X=!X),Ht(X),F.blending===xr&&F.transparent===!1?B(as):B(F.blending,F.blendEquation,F.blendSrc,F.blendDst,F.blendEquationAlpha,F.blendSrcAlpha,F.blendDstAlpha,F.blendColor,F.blendAlpha,F.premultipliedAlpha),o.setFunc(F.depthFunc),o.setTest(F.depthTest),o.setMask(F.depthWrite),r.setMask(F.colorWrite);const K=F.stencilWrite;a.setTest(K),K&&(a.setMask(F.stencilWriteMask),a.setFunc(F.stencilFunc,F.stencilRef,F.stencilFuncMask),a.setOp(F.stencilFail,F.stencilZFail,F.stencilZPass)),he(F.polygonOffset,F.polygonOffsetFactor,F.polygonOffsetUnits),F.alphaToCoverage===!0?it(e.SAMPLE_ALPHA_TO_COVERAGE):Mt(e.SAMPLE_ALPHA_TO_COVERAGE)}function Ht(F){x!==F&&(F?e.frontFace(e.CW):e.frontFace(e.CCW),x=F)}function Wt(F){F!==q1?(it(e.CULL_FACE),F!==E&&(F===Fd?e.cullFace(e.BACK):F===Y1?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))):Mt(e.CULL_FACE),E=F}function Pt(F){F!==C&&(O&&e.lineWidth(F),C=F)}function he(F,rt,X){F?(it(e.POLYGON_OFFSET_FILL),(R!==rt||D!==X)&&(e.polygonOffset(rt,X),R=rt,D=X)):Mt(e.POLYGON_OFFSET_FILL)}function At(F){F?it(e.SCISSOR_TEST):Mt(e.SCISSOR_TEST)}function L(F){F===void 0&&(F=e.TEXTURE0+z-1),Q!==F&&(e.activeTexture(F),Q=F)}function w(F,rt,X){X===void 0&&(Q===null?X=e.TEXTURE0+z-1:X=Q);let K=nt[X];K===void 0&&(K={type:void 0,texture:void 0},nt[X]=K),(K.type!==F||K.texture!==rt)&&(Q!==X&&(e.activeTexture(X),Q=X),e.bindTexture(F,rt||mt[F]),K.type=F,K.texture=rt)}function V(){const F=nt[Q];F!==void 0&&F.type!==void 0&&(e.bindTexture(F.type,null),F.type=void 0,F.texture=void 0)}function $(){try{e.compressedTexImage2D.apply(e,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Z(){try{e.compressedTexImage3D.apply(e,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function j(){try{e.texSubImage2D.apply(e,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function bt(){try{e.texSubImage3D.apply(e,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function ot(){try{e.compressedTexSubImage2D.apply(e,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function ut(){try{e.compressedTexSubImage3D.apply(e,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function jt(){try{e.texStorage2D.apply(e,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function tt(){try{e.texStorage3D.apply(e,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function ft(){try{e.texImage2D.apply(e,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Rt(){try{e.texImage3D.apply(e,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Lt(F){Vt.equals(F)===!1&&(e.scissor(F.x,F.y,F.z,F.w),Vt.copy(F))}function pt(F){Y.equals(F)===!1&&(e.viewport(F.x,F.y,F.z,F.w),Y.copy(F))}function Xt(F,rt){let X=l.get(rt);X===void 0&&(X=new WeakMap,l.set(rt,X));let K=X.get(F);K===void 0&&(K=e.getUniformBlockIndex(rt,F.name),X.set(F,K))}function Ot(F,rt){const K=l.get(rt).get(F);c.get(rt)!==K&&(e.uniformBlockBinding(rt,K,F.__bindingPointIndex),c.set(rt,K))}function ce(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),o.setReversed(!1),e.clearDepth(1),e.stencilMask(4294967295),e.stencilFunc(e.ALWAYS,0,4294967295),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),h={},Q=null,nt={},u={},d=new WeakMap,f=[],m=null,_=!1,g=null,p=null,b=null,y=null,v=null,I=null,S=null,T=new Kt(0,0,0),P=0,M=!1,x=null,E=null,C=null,R=null,D=null,Vt.set(0,0,e.canvas.width,e.canvas.height),Y.set(0,0,e.canvas.width,e.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:it,disable:Mt,bindFramebuffer:Ct,drawBuffers:Ft,useProgram:ge,setBlending:B,setMaterial:Un,setFlipSided:Ht,setCullFace:Wt,setLineWidth:Pt,setPolygonOffset:he,setScissorTest:At,activeTexture:L,bindTexture:w,unbindTexture:V,compressedTexImage2D:$,compressedTexImage3D:Z,texImage2D:ft,texImage3D:Rt,updateUBOMapping:Xt,uniformBlockBinding:Ot,texStorage2D:jt,texStorage3D:tt,texSubImage2D:j,texSubImage3D:bt,compressedTexSubImage2D:ot,compressedTexSubImage3D:ut,scissor:Lt,viewport:pt,reset:ce}}function If(e,t,n,i){const s=Zx(i);switch(n){case G0:return e*t;case H0:return e*t;case W0:return e*t*2;case X0:return e*t/s.components*s.byteLength;case gu:return e*t/s.components*s.byteLength;case q0:return e*t*2/s.components*s.byteLength;case _u:return e*t*2/s.components*s.byteLength;case V0:return e*t*3/s.components*s.byteLength;case zn:return e*t*4/s.components*s.byteLength;case vu:return e*t*4/s.components*s.byteLength;case ka:case Na:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case Ba:case Oa:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case lh:case uh:return Math.max(e,16)*Math.max(t,8)/4;case ch:case hh:return Math.max(e,8)*Math.max(t,8)/2;case dh:case fh:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case ph:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case mh:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case gh:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case _h:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case vh:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case yh:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case xh:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case Mh:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case Sh:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case bh:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case Eh:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case wh:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case Th:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case Ah:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case Ch:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case za:case Ph:case Rh:return Math.ceil(e/4)*Math.ceil(t/4)*16;case Y0:case Lh:return Math.ceil(e/4)*Math.ceil(t/4)*8;case Ih:case Dh:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${n} format.`)}function Zx(e){switch(e){case mi:case B0:return{byteLength:1,components:1};case Lo:case O0:case Xr:return{byteLength:2,components:1};case pu:case mu:return{byteLength:2,components:4};case Os:case fu:case ui:return{byteLength:4,components:1};case z0:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${e}.`)}function Jx(e,t,n,i,s,r,o){const a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Gt,h=new WeakMap;let u;const d=new WeakMap;let f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(L,w){return f?new OffscreenCanvas(L,w):Ya("canvas")}function _(L,w,V){let $=1;const Z=At(L);if((Z.width>V||Z.height>V)&&($=V/Math.max(Z.width,Z.height)),$<1)if(typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&L instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&L instanceof ImageBitmap||typeof VideoFrame<"u"&&L instanceof VideoFrame){const j=Math.floor($*Z.width),bt=Math.floor($*Z.height);u===void 0&&(u=m(j,bt));const ot=w?m(j,bt):u;return ot.width=j,ot.height=bt,ot.getContext("2d").drawImage(L,0,0,j,bt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+Z.width+"x"+Z.height+") to ("+j+"x"+bt+")."),ot}else return"data"in L&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+Z.width+"x"+Z.height+")."),L;return L}function g(L){return L.generateMipmaps}function p(L){e.generateMipmap(L)}function b(L){return L.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:L.isWebGL3DRenderTarget?e.TEXTURE_3D:L.isWebGLArrayRenderTarget||L.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function y(L,w,V,$,Z=!1){if(L!==null){if(e[L]!==void 0)return e[L];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+L+"'")}let j=w;if(w===e.RED&&(V===e.FLOAT&&(j=e.R32F),V===e.HALF_FLOAT&&(j=e.R16F),V===e.UNSIGNED_BYTE&&(j=e.R8)),w===e.RED_INTEGER&&(V===e.UNSIGNED_BYTE&&(j=e.R8UI),V===e.UNSIGNED_SHORT&&(j=e.R16UI),V===e.UNSIGNED_INT&&(j=e.R32UI),V===e.BYTE&&(j=e.R8I),V===e.SHORT&&(j=e.R16I),V===e.INT&&(j=e.R32I)),w===e.RG&&(V===e.FLOAT&&(j=e.RG32F),V===e.HALF_FLOAT&&(j=e.RG16F),V===e.UNSIGNED_BYTE&&(j=e.RG8)),w===e.RG_INTEGER&&(V===e.UNSIGNED_BYTE&&(j=e.RG8UI),V===e.UNSIGNED_SHORT&&(j=e.RG16UI),V===e.UNSIGNED_INT&&(j=e.RG32UI),V===e.BYTE&&(j=e.RG8I),V===e.SHORT&&(j=e.RG16I),V===e.INT&&(j=e.RG32I)),w===e.RGB_INTEGER&&(V===e.UNSIGNED_BYTE&&(j=e.RGB8UI),V===e.UNSIGNED_SHORT&&(j=e.RGB16UI),V===e.UNSIGNED_INT&&(j=e.RGB32UI),V===e.BYTE&&(j=e.RGB8I),V===e.SHORT&&(j=e.RGB16I),V===e.INT&&(j=e.RGB32I)),w===e.RGBA_INTEGER&&(V===e.UNSIGNED_BYTE&&(j=e.RGBA8UI),V===e.UNSIGNED_SHORT&&(j=e.RGBA16UI),V===e.UNSIGNED_INT&&(j=e.RGBA32UI),V===e.BYTE&&(j=e.RGBA8I),V===e.SHORT&&(j=e.RGBA16I),V===e.INT&&(j=e.RGBA32I)),w===e.RGB&&V===e.UNSIGNED_INT_5_9_9_9_REV&&(j=e.RGB9_E5),w===e.RGBA){const bt=Z?oc:$t.getTransfer($);V===e.FLOAT&&(j=e.RGBA32F),V===e.HALF_FLOAT&&(j=e.RGBA16F),V===e.UNSIGNED_BYTE&&(j=bt===re?e.SRGB8_ALPHA8:e.RGBA8),V===e.UNSIGNED_SHORT_4_4_4_4&&(j=e.RGBA4),V===e.UNSIGNED_SHORT_5_5_5_1&&(j=e.RGB5_A1)}return(j===e.R16F||j===e.R32F||j===e.RG16F||j===e.RG32F||j===e.RGBA16F||j===e.RGBA32F)&&t.get("EXT_color_buffer_float"),j}function v(L,w){let V;return L?w===null||w===Os||w===Pr?V=e.DEPTH24_STENCIL8:w===ui?V=e.DEPTH32F_STENCIL8:w===Lo&&(V=e.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===Os||w===Pr?V=e.DEPTH_COMPONENT24:w===ui?V=e.DEPTH_COMPONENT32F:w===Lo&&(V=e.DEPTH_COMPONENT16),V}function I(L,w){return g(L)===!0||L.isFramebufferTexture&&L.minFilter!==Tn&&L.minFilter!==ln?Math.log2(Math.max(w.width,w.height))+1:L.mipmaps!==void 0&&L.mipmaps.length>0?L.mipmaps.length:L.isCompressedTexture&&Array.isArray(L.image)?w.mipmaps.length:1}function S(L){const w=L.target;w.removeEventListener("dispose",S),P(w),w.isVideoTexture&&h.delete(w)}function T(L){const w=L.target;w.removeEventListener("dispose",T),x(w)}function P(L){const w=i.get(L);if(w.__webglInit===void 0)return;const V=L.source,$=d.get(V);if($){const Z=$[w.__cacheKey];Z.usedTimes--,Z.usedTimes===0&&M(L),Object.keys($).length===0&&d.delete(V)}i.remove(L)}function M(L){const w=i.get(L);e.deleteTexture(w.__webglTexture);const V=L.source,$=d.get(V);delete $[w.__cacheKey],o.memory.textures--}function x(L){const w=i.get(L);if(L.depthTexture&&(L.depthTexture.dispose(),i.remove(L.depthTexture)),L.isWebGLCubeRenderTarget)for(let $=0;$<6;$++){if(Array.isArray(w.__webglFramebuffer[$]))for(let Z=0;Z<w.__webglFramebuffer[$].length;Z++)e.deleteFramebuffer(w.__webglFramebuffer[$][Z]);else e.deleteFramebuffer(w.__webglFramebuffer[$]);w.__webglDepthbuffer&&e.deleteRenderbuffer(w.__webglDepthbuffer[$])}else{if(Array.isArray(w.__webglFramebuffer))for(let $=0;$<w.__webglFramebuffer.length;$++)e.deleteFramebuffer(w.__webglFramebuffer[$]);else e.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer&&e.deleteRenderbuffer(w.__webglDepthbuffer),w.__webglMultisampledFramebuffer&&e.deleteFramebuffer(w.__webglMultisampledFramebuffer),w.__webglColorRenderbuffer)for(let $=0;$<w.__webglColorRenderbuffer.length;$++)w.__webglColorRenderbuffer[$]&&e.deleteRenderbuffer(w.__webglColorRenderbuffer[$]);w.__webglDepthRenderbuffer&&e.deleteRenderbuffer(w.__webglDepthRenderbuffer)}const V=L.textures;for(let $=0,Z=V.length;$<Z;$++){const j=i.get(V[$]);j.__webglTexture&&(e.deleteTexture(j.__webglTexture),o.memory.textures--),i.remove(V[$])}i.remove(L)}let E=0;function C(){E=0}function R(){const L=E;return L>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+L+" texture units while this GPU supports only "+s.maxTextures),E+=1,L}function D(L){const w=[];return w.push(L.wrapS),w.push(L.wrapT),w.push(L.wrapR||0),w.push(L.magFilter),w.push(L.minFilter),w.push(L.anisotropy),w.push(L.internalFormat),w.push(L.format),w.push(L.type),w.push(L.generateMipmaps),w.push(L.premultiplyAlpha),w.push(L.flipY),w.push(L.unpackAlignment),w.push(L.colorSpace),w.join()}function z(L,w){const V=i.get(L);if(L.isVideoTexture&&Pt(L),L.isRenderTargetTexture===!1&&L.version>0&&V.__version!==L.version){const $=L.image;if($===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if($.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Y(V,L,w);return}}n.bindTexture(e.TEXTURE_2D,V.__webglTexture,e.TEXTURE0+w)}function O(L,w){const V=i.get(L);if(L.version>0&&V.__version!==L.version){Y(V,L,w);return}n.bindTexture(e.TEXTURE_2D_ARRAY,V.__webglTexture,e.TEXTURE0+w)}function q(L,w){const V=i.get(L);if(L.version>0&&V.__version!==L.version){Y(V,L,w);return}n.bindTexture(e.TEXTURE_3D,V.__webglTexture,e.TEXTURE0+w)}function G(L,w){const V=i.get(L);if(L.version>0&&V.__version!==L.version){J(V,L,w);return}n.bindTexture(e.TEXTURE_CUBE_MAP,V.__webglTexture,e.TEXTURE0+w)}const Q={[oh]:e.REPEAT,[Di]:e.CLAMP_TO_EDGE,[ah]:e.MIRRORED_REPEAT},nt={[Tn]:e.NEAREST,[S_]:e.NEAREST_MIPMAP_NEAREST,[Qo]:e.NEAREST_MIPMAP_LINEAR,[ln]:e.LINEAR,[Uc]:e.LINEAR_MIPMAP_NEAREST,[hi]:e.LINEAR_MIPMAP_LINEAR},ht={[A_]:e.NEVER,[D_]:e.ALWAYS,[C_]:e.LESS,[j0]:e.LEQUAL,[P_]:e.EQUAL,[I_]:e.GEQUAL,[R_]:e.GREATER,[L_]:e.NOTEQUAL};function It(L,w){if(w.type===ui&&t.has("OES_texture_float_linear")===!1&&(w.magFilter===ln||w.magFilter===Uc||w.magFilter===Qo||w.magFilter===hi||w.minFilter===ln||w.minFilter===Uc||w.minFilter===Qo||w.minFilter===hi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),e.texParameteri(L,e.TEXTURE_WRAP_S,Q[w.wrapS]),e.texParameteri(L,e.TEXTURE_WRAP_T,Q[w.wrapT]),(L===e.TEXTURE_3D||L===e.TEXTURE_2D_ARRAY)&&e.texParameteri(L,e.TEXTURE_WRAP_R,Q[w.wrapR]),e.texParameteri(L,e.TEXTURE_MAG_FILTER,nt[w.magFilter]),e.texParameteri(L,e.TEXTURE_MIN_FILTER,nt[w.minFilter]),w.compareFunction&&(e.texParameteri(L,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(L,e.TEXTURE_COMPARE_FUNC,ht[w.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===Tn||w.minFilter!==Qo&&w.minFilter!==hi||w.type===ui&&t.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||i.get(w).__currentAnisotropy){const V=t.get("EXT_texture_filter_anisotropic");e.texParameterf(L,V.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,s.getMaxAnisotropy())),i.get(w).__currentAnisotropy=w.anisotropy}}}function Vt(L,w){let V=!1;L.__webglInit===void 0&&(L.__webglInit=!0,w.addEventListener("dispose",S));const $=w.source;let Z=d.get($);Z===void 0&&(Z={},d.set($,Z));const j=D(w);if(j!==L.__cacheKey){Z[j]===void 0&&(Z[j]={texture:e.createTexture(),usedTimes:0},o.memory.textures++,V=!0),Z[j].usedTimes++;const bt=Z[L.__cacheKey];bt!==void 0&&(Z[L.__cacheKey].usedTimes--,bt.usedTimes===0&&M(w)),L.__cacheKey=j,L.__webglTexture=Z[j].texture}return V}function Y(L,w,V){let $=e.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&($=e.TEXTURE_2D_ARRAY),w.isData3DTexture&&($=e.TEXTURE_3D);const Z=Vt(L,w),j=w.source;n.bindTexture($,L.__webglTexture,e.TEXTURE0+V);const bt=i.get(j);if(j.version!==bt.__version||Z===!0){n.activeTexture(e.TEXTURE0+V);const ot=$t.getPrimaries($t.workingColorSpace),ut=w.colorSpace===rs?null:$t.getPrimaries(w.colorSpace),jt=w.colorSpace===rs||ot===ut?e.NONE:e.BROWSER_DEFAULT_WEBGL;e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,w.flipY),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),e.pixelStorei(e.UNPACK_ALIGNMENT,w.unpackAlignment),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,jt);let tt=_(w.image,!1,s.maxTextureSize);tt=he(w,tt);const ft=r.convert(w.format,w.colorSpace),Rt=r.convert(w.type);let Lt=y(w.internalFormat,ft,Rt,w.colorSpace,w.isVideoTexture);It($,w);let pt;const Xt=w.mipmaps,Ot=w.isVideoTexture!==!0,ce=bt.__version===void 0||Z===!0,F=j.dataReady,rt=I(w,tt);if(w.isDepthTexture)Lt=v(w.format===Rr,w.type),ce&&(Ot?n.texStorage2D(e.TEXTURE_2D,1,Lt,tt.width,tt.height):n.texImage2D(e.TEXTURE_2D,0,Lt,tt.width,tt.height,0,ft,Rt,null));else if(w.isDataTexture)if(Xt.length>0){Ot&&ce&&n.texStorage2D(e.TEXTURE_2D,rt,Lt,Xt[0].width,Xt[0].height);for(let X=0,K=Xt.length;X<K;X++)pt=Xt[X],Ot?F&&n.texSubImage2D(e.TEXTURE_2D,X,0,0,pt.width,pt.height,ft,Rt,pt.data):n.texImage2D(e.TEXTURE_2D,X,Lt,pt.width,pt.height,0,ft,Rt,pt.data);w.generateMipmaps=!1}else Ot?(ce&&n.texStorage2D(e.TEXTURE_2D,rt,Lt,tt.width,tt.height),F&&n.texSubImage2D(e.TEXTURE_2D,0,0,0,tt.width,tt.height,ft,Rt,tt.data)):n.texImage2D(e.TEXTURE_2D,0,Lt,tt.width,tt.height,0,ft,Rt,tt.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){Ot&&ce&&n.texStorage3D(e.TEXTURE_2D_ARRAY,rt,Lt,Xt[0].width,Xt[0].height,tt.depth);for(let X=0,K=Xt.length;X<K;X++)if(pt=Xt[X],w.format!==zn)if(ft!==null)if(Ot){if(F)if(w.layerUpdates.size>0){const lt=If(pt.width,pt.height,w.format,w.type);for(const at of w.layerUpdates){const kt=pt.data.subarray(at*lt/pt.data.BYTES_PER_ELEMENT,(at+1)*lt/pt.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,X,0,0,at,pt.width,pt.height,1,ft,kt)}w.clearLayerUpdates()}else n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,X,0,0,0,pt.width,pt.height,tt.depth,ft,pt.data)}else n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,X,Lt,pt.width,pt.height,tt.depth,0,pt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Ot?F&&n.texSubImage3D(e.TEXTURE_2D_ARRAY,X,0,0,0,pt.width,pt.height,tt.depth,ft,Rt,pt.data):n.texImage3D(e.TEXTURE_2D_ARRAY,X,Lt,pt.width,pt.height,tt.depth,0,ft,Rt,pt.data)}else{Ot&&ce&&n.texStorage2D(e.TEXTURE_2D,rt,Lt,Xt[0].width,Xt[0].height);for(let X=0,K=Xt.length;X<K;X++)pt=Xt[X],w.format!==zn?ft!==null?Ot?F&&n.compressedTexSubImage2D(e.TEXTURE_2D,X,0,0,pt.width,pt.height,ft,pt.data):n.compressedTexImage2D(e.TEXTURE_2D,X,Lt,pt.width,pt.height,0,pt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ot?F&&n.texSubImage2D(e.TEXTURE_2D,X,0,0,pt.width,pt.height,ft,Rt,pt.data):n.texImage2D(e.TEXTURE_2D,X,Lt,pt.width,pt.height,0,ft,Rt,pt.data)}else if(w.isDataArrayTexture)if(Ot){if(ce&&n.texStorage3D(e.TEXTURE_2D_ARRAY,rt,Lt,tt.width,tt.height,tt.depth),F)if(w.layerUpdates.size>0){const X=If(tt.width,tt.height,w.format,w.type);for(const K of w.layerUpdates){const lt=tt.data.subarray(K*X/tt.data.BYTES_PER_ELEMENT,(K+1)*X/tt.data.BYTES_PER_ELEMENT);n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,K,tt.width,tt.height,1,ft,Rt,lt)}w.clearLayerUpdates()}else n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,tt.width,tt.height,tt.depth,ft,Rt,tt.data)}else n.texImage3D(e.TEXTURE_2D_ARRAY,0,Lt,tt.width,tt.height,tt.depth,0,ft,Rt,tt.data);else if(w.isData3DTexture)Ot?(ce&&n.texStorage3D(e.TEXTURE_3D,rt,Lt,tt.width,tt.height,tt.depth),F&&n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,tt.width,tt.height,tt.depth,ft,Rt,tt.data)):n.texImage3D(e.TEXTURE_3D,0,Lt,tt.width,tt.height,tt.depth,0,ft,Rt,tt.data);else if(w.isFramebufferTexture){if(ce)if(Ot)n.texStorage2D(e.TEXTURE_2D,rt,Lt,tt.width,tt.height);else{let X=tt.width,K=tt.height;for(let lt=0;lt<rt;lt++)n.texImage2D(e.TEXTURE_2D,lt,Lt,X,K,0,ft,Rt,null),X>>=1,K>>=1}}else if(Xt.length>0){if(Ot&&ce){const X=At(Xt[0]);n.texStorage2D(e.TEXTURE_2D,rt,Lt,X.width,X.height)}for(let X=0,K=Xt.length;X<K;X++)pt=Xt[X],Ot?F&&n.texSubImage2D(e.TEXTURE_2D,X,0,0,ft,Rt,pt):n.texImage2D(e.TEXTURE_2D,X,Lt,ft,Rt,pt);w.generateMipmaps=!1}else if(Ot){if(ce){const X=At(tt);n.texStorage2D(e.TEXTURE_2D,rt,Lt,X.width,X.height)}F&&n.texSubImage2D(e.TEXTURE_2D,0,0,0,ft,Rt,tt)}else n.texImage2D(e.TEXTURE_2D,0,Lt,ft,Rt,tt);g(w)&&p($),bt.__version=j.version,w.onUpdate&&w.onUpdate(w)}L.__version=w.version}function J(L,w,V){if(w.image.length!==6)return;const $=Vt(L,w),Z=w.source;n.bindTexture(e.TEXTURE_CUBE_MAP,L.__webglTexture,e.TEXTURE0+V);const j=i.get(Z);if(Z.version!==j.__version||$===!0){n.activeTexture(e.TEXTURE0+V);const bt=$t.getPrimaries($t.workingColorSpace),ot=w.colorSpace===rs?null:$t.getPrimaries(w.colorSpace),ut=w.colorSpace===rs||bt===ot?e.NONE:e.BROWSER_DEFAULT_WEBGL;e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,w.flipY),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),e.pixelStorei(e.UNPACK_ALIGNMENT,w.unpackAlignment),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,ut);const jt=w.isCompressedTexture||w.image[0].isCompressedTexture,tt=w.image[0]&&w.image[0].isDataTexture,ft=[];for(let K=0;K<6;K++)!jt&&!tt?ft[K]=_(w.image[K],!0,s.maxCubemapSize):ft[K]=tt?w.image[K].image:w.image[K],ft[K]=he(w,ft[K]);const Rt=ft[0],Lt=r.convert(w.format,w.colorSpace),pt=r.convert(w.type),Xt=y(w.internalFormat,Lt,pt,w.colorSpace),Ot=w.isVideoTexture!==!0,ce=j.__version===void 0||$===!0,F=Z.dataReady;let rt=I(w,Rt);It(e.TEXTURE_CUBE_MAP,w);let X;if(jt){Ot&&ce&&n.texStorage2D(e.TEXTURE_CUBE_MAP,rt,Xt,Rt.width,Rt.height);for(let K=0;K<6;K++){X=ft[K].mipmaps;for(let lt=0;lt<X.length;lt++){const at=X[lt];w.format!==zn?Lt!==null?Ot?F&&n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+K,lt,0,0,at.width,at.height,Lt,at.data):n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+K,lt,Xt,at.width,at.height,0,at.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ot?F&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+K,lt,0,0,at.width,at.height,Lt,pt,at.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+K,lt,Xt,at.width,at.height,0,Lt,pt,at.data)}}}else{if(X=w.mipmaps,Ot&&ce){X.length>0&&rt++;const K=At(ft[0]);n.texStorage2D(e.TEXTURE_CUBE_MAP,rt,Xt,K.width,K.height)}for(let K=0;K<6;K++)if(tt){Ot?F&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,0,0,ft[K].width,ft[K].height,Lt,pt,ft[K].data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,Xt,ft[K].width,ft[K].height,0,Lt,pt,ft[K].data);for(let lt=0;lt<X.length;lt++){const kt=X[lt].image[K].image;Ot?F&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+K,lt+1,0,0,kt.width,kt.height,Lt,pt,kt.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+K,lt+1,Xt,kt.width,kt.height,0,Lt,pt,kt.data)}}else{Ot?F&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,0,0,Lt,pt,ft[K]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,Xt,Lt,pt,ft[K]);for(let lt=0;lt<X.length;lt++){const at=X[lt];Ot?F&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+K,lt+1,0,0,Lt,pt,at.image[K]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+K,lt+1,Xt,Lt,pt,at.image[K])}}}g(w)&&p(e.TEXTURE_CUBE_MAP),j.__version=Z.version,w.onUpdate&&w.onUpdate(w)}L.__version=w.version}function mt(L,w,V,$,Z,j){const bt=r.convert(V.format,V.colorSpace),ot=r.convert(V.type),ut=y(V.internalFormat,bt,ot,V.colorSpace),jt=i.get(w),tt=i.get(V);if(tt.__renderTarget=w,!jt.__hasExternalTextures){const ft=Math.max(1,w.width>>j),Rt=Math.max(1,w.height>>j);Z===e.TEXTURE_3D||Z===e.TEXTURE_2D_ARRAY?n.texImage3D(Z,j,ut,ft,Rt,w.depth,0,bt,ot,null):n.texImage2D(Z,j,ut,ft,Rt,0,bt,ot,null)}n.bindFramebuffer(e.FRAMEBUFFER,L),Wt(w)?a.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,$,Z,tt.__webglTexture,0,Ht(w)):(Z===e.TEXTURE_2D||Z>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&Z<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,$,Z,tt.__webglTexture,j),n.bindFramebuffer(e.FRAMEBUFFER,null)}function it(L,w,V){if(e.bindRenderbuffer(e.RENDERBUFFER,L),w.depthBuffer){const $=w.depthTexture,Z=$&&$.isDepthTexture?$.type:null,j=v(w.stencilBuffer,Z),bt=w.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,ot=Ht(w);Wt(w)?a.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,ot,j,w.width,w.height):V?e.renderbufferStorageMultisample(e.RENDERBUFFER,ot,j,w.width,w.height):e.renderbufferStorage(e.RENDERBUFFER,j,w.width,w.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,bt,e.RENDERBUFFER,L)}else{const $=w.textures;for(let Z=0;Z<$.length;Z++){const j=$[Z],bt=r.convert(j.format,j.colorSpace),ot=r.convert(j.type),ut=y(j.internalFormat,bt,ot,j.colorSpace),jt=Ht(w);V&&Wt(w)===!1?e.renderbufferStorageMultisample(e.RENDERBUFFER,jt,ut,w.width,w.height):Wt(w)?a.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,jt,ut,w.width,w.height):e.renderbufferStorage(e.RENDERBUFFER,ut,w.width,w.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function Mt(L,w){if(w&&w.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(n.bindFramebuffer(e.FRAMEBUFFER,L),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const $=i.get(w.depthTexture);$.__renderTarget=w,(!$.__webglTexture||w.depthTexture.image.width!==w.width||w.depthTexture.image.height!==w.height)&&(w.depthTexture.image.width=w.width,w.depthTexture.image.height=w.height,w.depthTexture.needsUpdate=!0),z(w.depthTexture,0);const Z=$.__webglTexture,j=Ht(w);if(w.depthTexture.format===Mr)Wt(w)?a.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,e.DEPTH_ATTACHMENT,e.TEXTURE_2D,Z,0,j):e.framebufferTexture2D(e.FRAMEBUFFER,e.DEPTH_ATTACHMENT,e.TEXTURE_2D,Z,0);else if(w.depthTexture.format===Rr)Wt(w)?a.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,e.DEPTH_STENCIL_ATTACHMENT,e.TEXTURE_2D,Z,0,j):e.framebufferTexture2D(e.FRAMEBUFFER,e.DEPTH_STENCIL_ATTACHMENT,e.TEXTURE_2D,Z,0);else throw new Error("Unknown depthTexture format")}function Ct(L){const w=i.get(L),V=L.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==L.depthTexture){const $=L.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),$){const Z=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,$.removeEventListener("dispose",Z)};$.addEventListener("dispose",Z),w.__depthDisposeCallback=Z}w.__boundDepthTexture=$}if(L.depthTexture&&!w.__autoAllocateDepthBuffer){if(V)throw new Error("target.depthTexture not supported in Cube render targets");Mt(w.__webglFramebuffer,L)}else if(V){w.__webglDepthbuffer=[];for(let $=0;$<6;$++)if(n.bindFramebuffer(e.FRAMEBUFFER,w.__webglFramebuffer[$]),w.__webglDepthbuffer[$]===void 0)w.__webglDepthbuffer[$]=e.createRenderbuffer(),it(w.__webglDepthbuffer[$],L,!1);else{const Z=L.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,j=w.__webglDepthbuffer[$];e.bindRenderbuffer(e.RENDERBUFFER,j),e.framebufferRenderbuffer(e.FRAMEBUFFER,Z,e.RENDERBUFFER,j)}}else if(n.bindFramebuffer(e.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=e.createRenderbuffer(),it(w.__webglDepthbuffer,L,!1);else{const $=L.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,Z=w.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,Z),e.framebufferRenderbuffer(e.FRAMEBUFFER,$,e.RENDERBUFFER,Z)}n.bindFramebuffer(e.FRAMEBUFFER,null)}function Ft(L,w,V){const $=i.get(L);w!==void 0&&mt($.__webglFramebuffer,L,L.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),V!==void 0&&Ct(L)}function ge(L){const w=L.texture,V=i.get(L),$=i.get(w);L.addEventListener("dispose",T);const Z=L.textures,j=L.isWebGLCubeRenderTarget===!0,bt=Z.length>1;if(bt||($.__webglTexture===void 0&&($.__webglTexture=e.createTexture()),$.__version=w.version,o.memory.textures++),j){V.__webglFramebuffer=[];for(let ot=0;ot<6;ot++)if(w.mipmaps&&w.mipmaps.length>0){V.__webglFramebuffer[ot]=[];for(let ut=0;ut<w.mipmaps.length;ut++)V.__webglFramebuffer[ot][ut]=e.createFramebuffer()}else V.__webglFramebuffer[ot]=e.createFramebuffer()}else{if(w.mipmaps&&w.mipmaps.length>0){V.__webglFramebuffer=[];for(let ot=0;ot<w.mipmaps.length;ot++)V.__webglFramebuffer[ot]=e.createFramebuffer()}else V.__webglFramebuffer=e.createFramebuffer();if(bt)for(let ot=0,ut=Z.length;ot<ut;ot++){const jt=i.get(Z[ot]);jt.__webglTexture===void 0&&(jt.__webglTexture=e.createTexture(),o.memory.textures++)}if(L.samples>0&&Wt(L)===!1){V.__webglMultisampledFramebuffer=e.createFramebuffer(),V.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,V.__webglMultisampledFramebuffer);for(let ot=0;ot<Z.length;ot++){const ut=Z[ot];V.__webglColorRenderbuffer[ot]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,V.__webglColorRenderbuffer[ot]);const jt=r.convert(ut.format,ut.colorSpace),tt=r.convert(ut.type),ft=y(ut.internalFormat,jt,tt,ut.colorSpace,L.isXRRenderTarget===!0),Rt=Ht(L);e.renderbufferStorageMultisample(e.RENDERBUFFER,Rt,ft,L.width,L.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+ot,e.RENDERBUFFER,V.__webglColorRenderbuffer[ot])}e.bindRenderbuffer(e.RENDERBUFFER,null),L.depthBuffer&&(V.__webglDepthRenderbuffer=e.createRenderbuffer(),it(V.__webglDepthRenderbuffer,L,!0)),n.bindFramebuffer(e.FRAMEBUFFER,null)}}if(j){n.bindTexture(e.TEXTURE_CUBE_MAP,$.__webglTexture),It(e.TEXTURE_CUBE_MAP,w);for(let ot=0;ot<6;ot++)if(w.mipmaps&&w.mipmaps.length>0)for(let ut=0;ut<w.mipmaps.length;ut++)mt(V.__webglFramebuffer[ot][ut],L,w,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+ot,ut);else mt(V.__webglFramebuffer[ot],L,w,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+ot,0);g(w)&&p(e.TEXTURE_CUBE_MAP),n.unbindTexture()}else if(bt){for(let ot=0,ut=Z.length;ot<ut;ot++){const jt=Z[ot],tt=i.get(jt);n.bindTexture(e.TEXTURE_2D,tt.__webglTexture),It(e.TEXTURE_2D,jt),mt(V.__webglFramebuffer,L,jt,e.COLOR_ATTACHMENT0+ot,e.TEXTURE_2D,0),g(jt)&&p(e.TEXTURE_2D)}n.unbindTexture()}else{let ot=e.TEXTURE_2D;if((L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(ot=L.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(ot,$.__webglTexture),It(ot,w),w.mipmaps&&w.mipmaps.length>0)for(let ut=0;ut<w.mipmaps.length;ut++)mt(V.__webglFramebuffer[ut],L,w,e.COLOR_ATTACHMENT0,ot,ut);else mt(V.__webglFramebuffer,L,w,e.COLOR_ATTACHMENT0,ot,0);g(w)&&p(ot),n.unbindTexture()}L.depthBuffer&&Ct(L)}function Yt(L){const w=L.textures;for(let V=0,$=w.length;V<$;V++){const Z=w[V];if(g(Z)){const j=b(L),bt=i.get(Z).__webglTexture;n.bindTexture(j,bt),p(j),n.unbindTexture()}}}const Ae=[],B=[];function Un(L){if(L.samples>0){if(Wt(L)===!1){const w=L.textures,V=L.width,$=L.height;let Z=e.COLOR_BUFFER_BIT;const j=L.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,bt=i.get(L),ot=w.length>1;if(ot)for(let ut=0;ut<w.length;ut++)n.bindFramebuffer(e.FRAMEBUFFER,bt.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+ut,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,bt.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+ut,e.TEXTURE_2D,null,0);n.bindFramebuffer(e.READ_FRAMEBUFFER,bt.__webglMultisampledFramebuffer),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,bt.__webglFramebuffer);for(let ut=0;ut<w.length;ut++){if(L.resolveDepthBuffer&&(L.depthBuffer&&(Z|=e.DEPTH_BUFFER_BIT),L.stencilBuffer&&L.resolveStencilBuffer&&(Z|=e.STENCIL_BUFFER_BIT)),ot){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,bt.__webglColorRenderbuffer[ut]);const jt=i.get(w[ut]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,jt,0)}e.blitFramebuffer(0,0,V,$,0,0,V,$,Z,e.NEAREST),c===!0&&(Ae.length=0,B.length=0,Ae.push(e.COLOR_ATTACHMENT0+ut),L.depthBuffer&&L.resolveDepthBuffer===!1&&(Ae.push(j),B.push(j),e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,B)),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,Ae))}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),ot)for(let ut=0;ut<w.length;ut++){n.bindFramebuffer(e.FRAMEBUFFER,bt.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+ut,e.RENDERBUFFER,bt.__webglColorRenderbuffer[ut]);const jt=i.get(w[ut]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,bt.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+ut,e.TEXTURE_2D,jt,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,bt.__webglMultisampledFramebuffer)}else if(L.depthBuffer&&L.resolveDepthBuffer===!1&&c){const w=L.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[w])}}}function Ht(L){return Math.min(s.maxSamples,L.samples)}function Wt(L){const w=i.get(L);return L.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function Pt(L){const w=o.render.frame;h.get(L)!==w&&(h.set(L,w),L.update())}function he(L,w){const V=L.colorSpace,$=L.format,Z=L.type;return L.isCompressedTexture===!0||L.isVideoTexture===!0||V!==qr&&V!==rs&&($t.getTransfer(V)===re?($!==zn||Z!==mi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",V)),w}function At(L){return typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement?(l.width=L.naturalWidth||L.width,l.height=L.naturalHeight||L.height):typeof VideoFrame<"u"&&L instanceof VideoFrame?(l.width=L.displayWidth,l.height=L.displayHeight):(l.width=L.width,l.height=L.height),l}this.allocateTextureUnit=R,this.resetTextureUnits=C,this.setTexture2D=z,this.setTexture2DArray=O,this.setTexture3D=q,this.setTextureCube=G,this.rebindTextures=Ft,this.setupRenderTarget=ge,this.updateRenderTargetMipmap=Yt,this.updateMultisampleRenderTarget=Un,this.setupDepthRenderbuffer=Ct,this.setupFrameBufferTexture=mt,this.useMultisampledRTT=Wt}function Qx(e,t){function n(i,s=rs){let r;const o=$t.getTransfer(s);if(i===mi)return e.UNSIGNED_BYTE;if(i===pu)return e.UNSIGNED_SHORT_4_4_4_4;if(i===mu)return e.UNSIGNED_SHORT_5_5_5_1;if(i===z0)return e.UNSIGNED_INT_5_9_9_9_REV;if(i===B0)return e.BYTE;if(i===O0)return e.SHORT;if(i===Lo)return e.UNSIGNED_SHORT;if(i===fu)return e.INT;if(i===Os)return e.UNSIGNED_INT;if(i===ui)return e.FLOAT;if(i===Xr)return e.HALF_FLOAT;if(i===G0)return e.ALPHA;if(i===V0)return e.RGB;if(i===zn)return e.RGBA;if(i===H0)return e.LUMINANCE;if(i===W0)return e.LUMINANCE_ALPHA;if(i===Mr)return e.DEPTH_COMPONENT;if(i===Rr)return e.DEPTH_STENCIL;if(i===X0)return e.RED;if(i===gu)return e.RED_INTEGER;if(i===q0)return e.RG;if(i===_u)return e.RG_INTEGER;if(i===vu)return e.RGBA_INTEGER;if(i===ka||i===Na||i===Ba||i===Oa)if(o===re)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===ka)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Na)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Ba)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Oa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===ka)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Na)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Ba)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Oa)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===ch||i===lh||i===hh||i===uh)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===ch)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===lh)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===hh)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===uh)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===dh||i===fh||i===ph)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===dh||i===fh)return o===re?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===ph)return o===re?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===mh||i===gh||i===_h||i===vh||i===yh||i===xh||i===Mh||i===Sh||i===bh||i===Eh||i===wh||i===Th||i===Ah||i===Ch)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===mh)return o===re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===gh)return o===re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===_h)return o===re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===vh)return o===re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===yh)return o===re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===xh)return o===re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Mh)return o===re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Sh)return o===re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===bh)return o===re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Eh)return o===re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===wh)return o===re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Th)return o===re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Ah)return o===re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Ch)return o===re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===za||i===Ph||i===Rh)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===za)return o===re?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Ph)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Rh)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Y0||i===Lh||i===Ih||i===Dh)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===za)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Lh)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Ih)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Dh)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Pr?e.UNSIGNED_INT_24_8:e[i]!==void 0?e[i]:null}return{convert:n}}class tM extends En{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}}class Zn extends hn{constructor(){super(),this.isGroup=!0,this.type="Group"}}const eM={type:"move"};class al{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Zn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Zn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new U,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new U),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Zn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new U,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new U),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const n=this._hand;if(n)for(const i of t.hand.values())this._getHandJoint(n,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,n,i){let s=null,r=null,o=null;const a=this._targetRay,c=this._grip,l=this._hand;if(t&&n.session.visibilityState!=="visible-blurred"){if(l&&t.hand){o=!0;for(const _ of t.hand.values()){const g=n.getJointPose(_,i),p=this._getHandJoint(l,_);g!==null&&(p.matrix.fromArray(g.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=g.radius),p.visible=g!==null}const h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,m=.005;l.inputState.pinching&&d>f+m?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&d<=f-m&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=n.getPose(t.gripSpace,i),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(s=n.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(eM)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(t,n){if(t.joints[n.jointName]===void 0){const i=new Zn;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[n.jointName]=i,t.add(i)}return t.joints[n.jointName]}}const nM=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,iM=`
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

}`;class sM{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,n,i){if(this.texture===null){const s=new Ne,r=t.properties.get(s);r.__webglTexture=n.texture,(n.depthNear!=i.depthNear||n.depthFar!=i.depthFar)&&(this.depthNear=n.depthNear,this.depthFar=n.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){const n=t.cameras[0].viewport,i=new Re({vertexShader:nM,fragmentShader:iM,uniforms:{depthColor:{value:this.texture},depthWidth:{value:n.z},depthHeight:{value:n.w}}});this.mesh=new De(new zi(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class rM extends Yr{constructor(t,n){super();const i=this;let s=null,r=1,o=null,a="local-floor",c=1,l=null,h=null,u=null,d=null,f=null,m=null;const _=new sM,g=n.getContextAttributes();let p=null,b=null;const y=[],v=[],I=new Gt;let S=null;const T=new En;T.viewport=new Pe;const P=new En;P.viewport=new Pe;const M=[T,P],x=new tM;let E=null,C=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Y){let J=y[Y];return J===void 0&&(J=new al,y[Y]=J),J.getTargetRaySpace()},this.getControllerGrip=function(Y){let J=y[Y];return J===void 0&&(J=new al,y[Y]=J),J.getGripSpace()},this.getHand=function(Y){let J=y[Y];return J===void 0&&(J=new al,y[Y]=J),J.getHandSpace()};function R(Y){const J=v.indexOf(Y.inputSource);if(J===-1)return;const mt=y[J];mt!==void 0&&(mt.update(Y.inputSource,Y.frame,l||o),mt.dispatchEvent({type:Y.type,data:Y.inputSource}))}function D(){s.removeEventListener("select",R),s.removeEventListener("selectstart",R),s.removeEventListener("selectend",R),s.removeEventListener("squeeze",R),s.removeEventListener("squeezestart",R),s.removeEventListener("squeezeend",R),s.removeEventListener("end",D),s.removeEventListener("inputsourceschange",z);for(let Y=0;Y<y.length;Y++){const J=v[Y];J!==null&&(v[Y]=null,y[Y].disconnect(J))}E=null,C=null,_.reset(),t.setRenderTarget(p),f=null,d=null,u=null,s=null,b=null,Vt.stop(),i.isPresenting=!1,t.setPixelRatio(S),t.setSize(I.width,I.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Y){r=Y,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Y){a=Y,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(Y){l=Y},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(Y){if(s=Y,s!==null){if(p=t.getRenderTarget(),s.addEventListener("select",R),s.addEventListener("selectstart",R),s.addEventListener("selectend",R),s.addEventListener("squeeze",R),s.addEventListener("squeezestart",R),s.addEventListener("squeezeend",R),s.addEventListener("end",D),s.addEventListener("inputsourceschange",z),g.xrCompatible!==!0&&await n.makeXRCompatible(),S=t.getPixelRatio(),t.getSize(I),s.renderState.layers===void 0){const J={antialias:g.antialias,alpha:!0,depth:g.depth,stencil:g.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,n,J),s.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),b=new us(f.framebufferWidth,f.framebufferHeight,{format:zn,type:mi,colorSpace:t.outputColorSpace,stencilBuffer:g.stencil})}else{let J=null,mt=null,it=null;g.depth&&(it=g.stencil?n.DEPTH24_STENCIL8:n.DEPTH_COMPONENT24,J=g.stencil?Rr:Mr,mt=g.stencil?Pr:Os);const Mt={colorFormat:n.RGBA8,depthFormat:it,scaleFactor:r};u=new XRWebGLBinding(s,n),d=u.createProjectionLayer(Mt),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),b=new us(d.textureWidth,d.textureHeight,{format:zn,type:mi,depthTexture:new am(d.textureWidth,d.textureHeight,mt,void 0,void 0,void 0,void 0,void 0,void 0,J),stencilBuffer:g.stencil,colorSpace:t.outputColorSpace,samples:g.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),Vt.setContext(s),Vt.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function z(Y){for(let J=0;J<Y.removed.length;J++){const mt=Y.removed[J],it=v.indexOf(mt);it>=0&&(v[it]=null,y[it].disconnect(mt))}for(let J=0;J<Y.added.length;J++){const mt=Y.added[J];let it=v.indexOf(mt);if(it===-1){for(let Ct=0;Ct<y.length;Ct++)if(Ct>=v.length){v.push(mt),it=Ct;break}else if(v[Ct]===null){v[Ct]=mt,it=Ct;break}if(it===-1)break}const Mt=y[it];Mt&&Mt.connect(mt)}}const O=new U,q=new U;function G(Y,J,mt){O.setFromMatrixPosition(J.matrixWorld),q.setFromMatrixPosition(mt.matrixWorld);const it=O.distanceTo(q),Mt=J.projectionMatrix.elements,Ct=mt.projectionMatrix.elements,Ft=Mt[14]/(Mt[10]-1),ge=Mt[14]/(Mt[10]+1),Yt=(Mt[9]+1)/Mt[5],Ae=(Mt[9]-1)/Mt[5],B=(Mt[8]-1)/Mt[0],Un=(Ct[8]+1)/Ct[0],Ht=Ft*B,Wt=Ft*Un,Pt=it/(-B+Un),he=Pt*-B;if(J.matrixWorld.decompose(Y.position,Y.quaternion,Y.scale),Y.translateX(he),Y.translateZ(Pt),Y.matrixWorld.compose(Y.position,Y.quaternion,Y.scale),Y.matrixWorldInverse.copy(Y.matrixWorld).invert(),Mt[10]===-1)Y.projectionMatrix.copy(J.projectionMatrix),Y.projectionMatrixInverse.copy(J.projectionMatrixInverse);else{const At=Ft+Pt,L=ge+Pt,w=Ht-he,V=Wt+(it-he),$=Yt*ge/L*At,Z=Ae*ge/L*At;Y.projectionMatrix.makePerspective(w,V,$,Z,At,L),Y.projectionMatrixInverse.copy(Y.projectionMatrix).invert()}}function Q(Y,J){J===null?Y.matrixWorld.copy(Y.matrix):Y.matrixWorld.multiplyMatrices(J.matrixWorld,Y.matrix),Y.matrixWorldInverse.copy(Y.matrixWorld).invert()}this.updateCamera=function(Y){if(s===null)return;let J=Y.near,mt=Y.far;_.texture!==null&&(_.depthNear>0&&(J=_.depthNear),_.depthFar>0&&(mt=_.depthFar)),x.near=P.near=T.near=J,x.far=P.far=T.far=mt,(E!==x.near||C!==x.far)&&(s.updateRenderState({depthNear:x.near,depthFar:x.far}),E=x.near,C=x.far),T.layers.mask=Y.layers.mask|2,P.layers.mask=Y.layers.mask|4,x.layers.mask=T.layers.mask|P.layers.mask;const it=Y.parent,Mt=x.cameras;Q(x,it);for(let Ct=0;Ct<Mt.length;Ct++)Q(Mt[Ct],it);Mt.length===2?G(x,T,P):x.projectionMatrix.copy(T.projectionMatrix),nt(Y,x,it)};function nt(Y,J,mt){mt===null?Y.matrix.copy(J.matrixWorld):(Y.matrix.copy(mt.matrixWorld),Y.matrix.invert(),Y.matrix.multiply(J.matrixWorld)),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale),Y.updateMatrixWorld(!0),Y.projectionMatrix.copy(J.projectionMatrix),Y.projectionMatrixInverse.copy(J.projectionMatrixInverse),Y.isPerspectiveCamera&&(Y.fov=Io*2*Math.atan(1/Y.projectionMatrix.elements[5]),Y.zoom=1)}this.getCamera=function(){return x},this.getFoveation=function(){if(!(d===null&&f===null))return c},this.setFoveation=function(Y){c=Y,d!==null&&(d.fixedFoveation=Y),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=Y)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(x)};let ht=null;function It(Y,J){if(h=J.getViewerPose(l||o),m=J,h!==null){const mt=h.views;f!==null&&(t.setRenderTargetFramebuffer(b,f.framebuffer),t.setRenderTarget(b));let it=!1;mt.length!==x.cameras.length&&(x.cameras.length=0,it=!0);for(let Ct=0;Ct<mt.length;Ct++){const Ft=mt[Ct];let ge=null;if(f!==null)ge=f.getViewport(Ft);else{const Ae=u.getViewSubImage(d,Ft);ge=Ae.viewport,Ct===0&&(t.setRenderTargetTextures(b,Ae.colorTexture,d.ignoreDepthValues?void 0:Ae.depthStencilTexture),t.setRenderTarget(b))}let Yt=M[Ct];Yt===void 0&&(Yt=new En,Yt.layers.enable(Ct),Yt.viewport=new Pe,M[Ct]=Yt),Yt.matrix.fromArray(Ft.transform.matrix),Yt.matrix.decompose(Yt.position,Yt.quaternion,Yt.scale),Yt.projectionMatrix.fromArray(Ft.projectionMatrix),Yt.projectionMatrixInverse.copy(Yt.projectionMatrix).invert(),Yt.viewport.set(ge.x,ge.y,ge.width,ge.height),Ct===0&&(x.matrix.copy(Yt.matrix),x.matrix.decompose(x.position,x.quaternion,x.scale)),it===!0&&x.cameras.push(Yt)}const Mt=s.enabledFeatures;if(Mt&&Mt.includes("depth-sensing")){const Ct=u.getDepthInformation(mt[0]);Ct&&Ct.isValid&&Ct.texture&&_.init(t,Ct,s.renderState)}}for(let mt=0;mt<y.length;mt++){const it=v[mt],Mt=y[mt];it!==null&&Mt!==void 0&&Mt.update(it,J,l||o)}ht&&ht(Y,J),J.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:J}),m=null}const Vt=new rm;Vt.setAnimationLoop(It),this.setAnimationLoop=function(Y){ht=Y},this.dispose=function(){}}}const Ms=new Oi,oM=new Me;function aM(e,t){function n(g,p){g.matrixAutoUpdate===!0&&g.updateMatrix(),p.value.copy(g.matrix)}function i(g,p){p.color.getRGB(g.fogColor.value,em(e)),p.isFog?(g.fogNear.value=p.near,g.fogFar.value=p.far):p.isFogExp2&&(g.fogDensity.value=p.density)}function s(g,p,b,y,v){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(g,p):p.isMeshToonMaterial?(r(g,p),u(g,p)):p.isMeshPhongMaterial?(r(g,p),h(g,p)):p.isMeshStandardMaterial?(r(g,p),d(g,p),p.isMeshPhysicalMaterial&&f(g,p,v)):p.isMeshMatcapMaterial?(r(g,p),m(g,p)):p.isMeshDepthMaterial?r(g,p):p.isMeshDistanceMaterial?(r(g,p),_(g,p)):p.isMeshNormalMaterial?r(g,p):p.isLineBasicMaterial?(o(g,p),p.isLineDashedMaterial&&a(g,p)):p.isPointsMaterial?c(g,p,b,y):p.isSpriteMaterial?l(g,p):p.isShadowMaterial?(g.color.value.copy(p.color),g.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(g,p){g.opacity.value=p.opacity,p.color&&g.diffuse.value.copy(p.color),p.emissive&&g.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(g.map.value=p.map,n(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,n(p.alphaMap,g.alphaMapTransform)),p.bumpMap&&(g.bumpMap.value=p.bumpMap,n(p.bumpMap,g.bumpMapTransform),g.bumpScale.value=p.bumpScale,p.side===mn&&(g.bumpScale.value*=-1)),p.normalMap&&(g.normalMap.value=p.normalMap,n(p.normalMap,g.normalMapTransform),g.normalScale.value.copy(p.normalScale),p.side===mn&&g.normalScale.value.negate()),p.displacementMap&&(g.displacementMap.value=p.displacementMap,n(p.displacementMap,g.displacementMapTransform),g.displacementScale.value=p.displacementScale,g.displacementBias.value=p.displacementBias),p.emissiveMap&&(g.emissiveMap.value=p.emissiveMap,n(p.emissiveMap,g.emissiveMapTransform)),p.specularMap&&(g.specularMap.value=p.specularMap,n(p.specularMap,g.specularMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest);const b=t.get(p),y=b.envMap,v=b.envMapRotation;y&&(g.envMap.value=y,Ms.copy(v),Ms.x*=-1,Ms.y*=-1,Ms.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(Ms.y*=-1,Ms.z*=-1),g.envMapRotation.value.setFromMatrix4(oM.makeRotationFromEuler(Ms)),g.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=p.reflectivity,g.ior.value=p.ior,g.refractionRatio.value=p.refractionRatio),p.lightMap&&(g.lightMap.value=p.lightMap,g.lightMapIntensity.value=p.lightMapIntensity,n(p.lightMap,g.lightMapTransform)),p.aoMap&&(g.aoMap.value=p.aoMap,g.aoMapIntensity.value=p.aoMapIntensity,n(p.aoMap,g.aoMapTransform))}function o(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,p.map&&(g.map.value=p.map,n(p.map,g.mapTransform))}function a(g,p){g.dashSize.value=p.dashSize,g.totalSize.value=p.dashSize+p.gapSize,g.scale.value=p.scale}function c(g,p,b,y){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.size.value=p.size*b,g.scale.value=y*.5,p.map&&(g.map.value=p.map,n(p.map,g.uvTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,n(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function l(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.rotation.value=p.rotation,p.map&&(g.map.value=p.map,n(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,n(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function h(g,p){g.specular.value.copy(p.specular),g.shininess.value=Math.max(p.shininess,1e-4)}function u(g,p){p.gradientMap&&(g.gradientMap.value=p.gradientMap)}function d(g,p){g.metalness.value=p.metalness,p.metalnessMap&&(g.metalnessMap.value=p.metalnessMap,n(p.metalnessMap,g.metalnessMapTransform)),g.roughness.value=p.roughness,p.roughnessMap&&(g.roughnessMap.value=p.roughnessMap,n(p.roughnessMap,g.roughnessMapTransform)),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)}function f(g,p,b){g.ior.value=p.ior,p.sheen>0&&(g.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),g.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(g.sheenColorMap.value=p.sheenColorMap,n(p.sheenColorMap,g.sheenColorMapTransform)),p.sheenRoughnessMap&&(g.sheenRoughnessMap.value=p.sheenRoughnessMap,n(p.sheenRoughnessMap,g.sheenRoughnessMapTransform))),p.clearcoat>0&&(g.clearcoat.value=p.clearcoat,g.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(g.clearcoatMap.value=p.clearcoatMap,n(p.clearcoatMap,g.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,n(p.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(g.clearcoatNormalMap.value=p.clearcoatNormalMap,n(p.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===mn&&g.clearcoatNormalScale.value.negate())),p.dispersion>0&&(g.dispersion.value=p.dispersion),p.iridescence>0&&(g.iridescence.value=p.iridescence,g.iridescenceIOR.value=p.iridescenceIOR,g.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(g.iridescenceMap.value=p.iridescenceMap,n(p.iridescenceMap,g.iridescenceMapTransform)),p.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=p.iridescenceThicknessMap,n(p.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),p.transmission>0&&(g.transmission.value=p.transmission,g.transmissionSamplerMap.value=b.texture,g.transmissionSamplerSize.value.set(b.width,b.height),p.transmissionMap&&(g.transmissionMap.value=p.transmissionMap,n(p.transmissionMap,g.transmissionMapTransform)),g.thickness.value=p.thickness,p.thicknessMap&&(g.thicknessMap.value=p.thicknessMap,n(p.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=p.attenuationDistance,g.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(g.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(g.anisotropyMap.value=p.anisotropyMap,n(p.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=p.specularIntensity,g.specularColor.value.copy(p.specularColor),p.specularColorMap&&(g.specularColorMap.value=p.specularColorMap,n(p.specularColorMap,g.specularColorMapTransform)),p.specularIntensityMap&&(g.specularIntensityMap.value=p.specularIntensityMap,n(p.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,p){p.matcap&&(g.matcap.value=p.matcap)}function _(g,p){const b=t.get(p).light;g.referencePosition.value.setFromMatrixPosition(b.matrixWorld),g.nearDistance.value=b.shadow.camera.near,g.farDistance.value=b.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function cM(e,t,n,i){let s={},r={},o=[];const a=e.getParameter(e.MAX_UNIFORM_BUFFER_BINDINGS);function c(b,y){const v=y.program;i.uniformBlockBinding(b,v)}function l(b,y){let v=s[b.id];v===void 0&&(m(b),v=h(b),s[b.id]=v,b.addEventListener("dispose",g));const I=y.program;i.updateUBOMapping(b,I);const S=t.render.frame;r[b.id]!==S&&(d(b),r[b.id]=S)}function h(b){const y=u();b.__bindingPointIndex=y;const v=e.createBuffer(),I=b.__size,S=b.usage;return e.bindBuffer(e.UNIFORM_BUFFER,v),e.bufferData(e.UNIFORM_BUFFER,I,S),e.bindBuffer(e.UNIFORM_BUFFER,null),e.bindBufferBase(e.UNIFORM_BUFFER,y,v),v}function u(){for(let b=0;b<a;b++)if(o.indexOf(b)===-1)return o.push(b),b;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(b){const y=s[b.id],v=b.uniforms,I=b.__cache;e.bindBuffer(e.UNIFORM_BUFFER,y);for(let S=0,T=v.length;S<T;S++){const P=Array.isArray(v[S])?v[S]:[v[S]];for(let M=0,x=P.length;M<x;M++){const E=P[M];if(f(E,S,M,I)===!0){const C=E.__offset,R=Array.isArray(E.value)?E.value:[E.value];let D=0;for(let z=0;z<R.length;z++){const O=R[z],q=_(O);typeof O=="number"||typeof O=="boolean"?(E.__data[0]=O,e.bufferSubData(e.UNIFORM_BUFFER,C+D,E.__data)):O.isMatrix3?(E.__data[0]=O.elements[0],E.__data[1]=O.elements[1],E.__data[2]=O.elements[2],E.__data[3]=0,E.__data[4]=O.elements[3],E.__data[5]=O.elements[4],E.__data[6]=O.elements[5],E.__data[7]=0,E.__data[8]=O.elements[6],E.__data[9]=O.elements[7],E.__data[10]=O.elements[8],E.__data[11]=0):(O.toArray(E.__data,D),D+=q.storage/Float32Array.BYTES_PER_ELEMENT)}e.bufferSubData(e.UNIFORM_BUFFER,C,E.__data)}}}e.bindBuffer(e.UNIFORM_BUFFER,null)}function f(b,y,v,I){const S=b.value,T=y+"_"+v;if(I[T]===void 0)return typeof S=="number"||typeof S=="boolean"?I[T]=S:I[T]=S.clone(),!0;{const P=I[T];if(typeof S=="number"||typeof S=="boolean"){if(P!==S)return I[T]=S,!0}else if(P.equals(S)===!1)return P.copy(S),!0}return!1}function m(b){const y=b.uniforms;let v=0;const I=16;for(let T=0,P=y.length;T<P;T++){const M=Array.isArray(y[T])?y[T]:[y[T]];for(let x=0,E=M.length;x<E;x++){const C=M[x],R=Array.isArray(C.value)?C.value:[C.value];for(let D=0,z=R.length;D<z;D++){const O=R[D],q=_(O),G=v%I,Q=G%q.boundary,nt=G+Q;v+=Q,nt!==0&&I-nt<q.storage&&(v+=I-nt),C.__data=new Float32Array(q.storage/Float32Array.BYTES_PER_ELEMENT),C.__offset=v,v+=q.storage}}}const S=v%I;return S>0&&(v+=I-S),b.__size=v,b.__cache={},this}function _(b){const y={boundary:0,storage:0};return typeof b=="number"||typeof b=="boolean"?(y.boundary=4,y.storage=4):b.isVector2?(y.boundary=8,y.storage=8):b.isVector3||b.isColor?(y.boundary=16,y.storage=12):b.isVector4?(y.boundary=16,y.storage=16):b.isMatrix3?(y.boundary=48,y.storage=48):b.isMatrix4?(y.boundary=64,y.storage=64):b.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",b),y}function g(b){const y=b.target;y.removeEventListener("dispose",g);const v=o.indexOf(y.__bindingPointIndex);o.splice(v,1),e.deleteBuffer(s[y.id]),delete s[y.id],delete r[y.id]}function p(){for(const b in s)e.deleteBuffer(s[b]);o=[],s={},r={}}return{bind:c,update:l,dispose:p}}class lM{constructor(t={}){const{canvas:n=Z_(),context:i=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:d=!1}=t;this.isWebGLRenderer=!0;let f;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=i.getContextAttributes().alpha}else f=o;const m=new Uint32Array(4),_=new Int32Array(4);let g=null,p=null;const b=[],y=[];this.domElement=n,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Ye,this.toneMapping=ki,this.toneMappingExposure=1;const v=this;let I=!1,S=0,T=0,P=null,M=-1,x=null;const E=new Pe,C=new Pe;let R=null;const D=new Kt(0);let z=0,O=n.width,q=n.height,G=1,Q=null,nt=null;const ht=new Pe(0,0,O,q),It=new Pe(0,0,O,q);let Vt=!1;const Y=new sm;let J=!1,mt=!1;const it=new Me,Mt=new Me,Ct=new U,Ft=new Pe,ge={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Yt=!1;function Ae(){return P===null?G:1}let B=i;function Un(A,k){return n.getContext(A,k)}try{const A={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in n&&n.setAttribute("data-engine",`three.js r${du}`),n.addEventListener("webglcontextlost",K,!1),n.addEventListener("webglcontextrestored",lt,!1),n.addEventListener("webglcontextcreationerror",at,!1),B===null){const k="webgl2";if(B=Un(k,A),B===null)throw Un(k)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(A){throw console.error("THREE.WebGLRenderer: "+A.message),A}let Ht,Wt,Pt,he,At,L,w,V,$,Z,j,bt,ot,ut,jt,tt,ft,Rt,Lt,pt,Xt,Ot,ce,F;function rt(){Ht=new p3(B),Ht.init(),Ot=new Qx(B,Ht),Wt=new c3(B,Ht,t,Ot),Pt=new Kx(B,Ht),Wt.reverseDepthBuffer&&d&&Pt.buffers.depth.setReversed(!0),he=new _3(B),At=new Fx,L=new Jx(B,Ht,Pt,At,Wt,Ot,he),w=new h3(v),V=new f3(v),$=new E2(B),ce=new o3(B,$),Z=new m3(B,$,he,ce),j=new y3(B,Z,$,he),Lt=new v3(B,Wt,L),tt=new l3(At),bt=new Ux(v,w,V,Ht,Wt,ce,tt),ot=new aM(v,At),ut=new Nx,jt=new Hx(Ht),Rt=new r3(v,w,V,Pt,j,f,c),ft=new jx(v,j,Wt),F=new cM(B,he,Wt,Pt),pt=new a3(B,Ht,he),Xt=new g3(B,Ht,he),he.programs=bt.programs,v.capabilities=Wt,v.extensions=Ht,v.properties=At,v.renderLists=ut,v.shadowMap=ft,v.state=Pt,v.info=he}rt();const X=new rM(v,B);this.xr=X,this.getContext=function(){return B},this.getContextAttributes=function(){return B.getContextAttributes()},this.forceContextLoss=function(){const A=Ht.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){const A=Ht.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return G},this.setPixelRatio=function(A){A!==void 0&&(G=A,this.setSize(O,q,!1))},this.getSize=function(A){return A.set(O,q)},this.setSize=function(A,k,H=!0){if(X.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}O=A,q=k,n.width=Math.floor(A*G),n.height=Math.floor(k*G),H===!0&&(n.style.width=A+"px",n.style.height=k+"px"),this.setViewport(0,0,A,k)},this.getDrawingBufferSize=function(A){return A.set(O*G,q*G).floor()},this.setDrawingBufferSize=function(A,k,H){O=A,q=k,G=H,n.width=Math.floor(A*H),n.height=Math.floor(k*H),this.setViewport(0,0,A,k)},this.getCurrentViewport=function(A){return A.copy(E)},this.getViewport=function(A){return A.copy(ht)},this.setViewport=function(A,k,H,W){A.isVector4?ht.set(A.x,A.y,A.z,A.w):ht.set(A,k,H,W),Pt.viewport(E.copy(ht).multiplyScalar(G).round())},this.getScissor=function(A){return A.copy(It)},this.setScissor=function(A,k,H,W){A.isVector4?It.set(A.x,A.y,A.z,A.w):It.set(A,k,H,W),Pt.scissor(C.copy(It).multiplyScalar(G).round())},this.getScissorTest=function(){return Vt},this.setScissorTest=function(A){Pt.setScissorTest(Vt=A)},this.setOpaqueSort=function(A){Q=A},this.setTransparentSort=function(A){nt=A},this.getClearColor=function(A){return A.copy(Rt.getClearColor())},this.setClearColor=function(){Rt.setClearColor.apply(Rt,arguments)},this.getClearAlpha=function(){return Rt.getClearAlpha()},this.setClearAlpha=function(){Rt.setClearAlpha.apply(Rt,arguments)},this.clear=function(A=!0,k=!0,H=!0){let W=0;if(A){let N=!1;if(P!==null){const et=P.texture.format;N=et===vu||et===_u||et===gu}if(N){const et=P.texture.type,ct=et===mi||et===Os||et===Lo||et===Pr||et===pu||et===mu,gt=Rt.getClearColor(),_t=Rt.getClearAlpha(),Dt=gt.r,Nt=gt.g,vt=gt.b;ct?(m[0]=Dt,m[1]=Nt,m[2]=vt,m[3]=_t,B.clearBufferuiv(B.COLOR,0,m)):(_[0]=Dt,_[1]=Nt,_[2]=vt,_[3]=_t,B.clearBufferiv(B.COLOR,0,_))}else W|=B.COLOR_BUFFER_BIT}k&&(W|=B.DEPTH_BUFFER_BIT),H&&(W|=B.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),B.clear(W)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){n.removeEventListener("webglcontextlost",K,!1),n.removeEventListener("webglcontextrestored",lt,!1),n.removeEventListener("webglcontextcreationerror",at,!1),ut.dispose(),jt.dispose(),At.dispose(),w.dispose(),V.dispose(),j.dispose(),ce.dispose(),F.dispose(),bt.dispose(),X.dispose(),X.removeEventListener("sessionstart",Ad),X.removeEventListener("sessionend",Cd),ms.stop()};function K(A){A.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),I=!0}function lt(){console.log("THREE.WebGLRenderer: Context Restored."),I=!1;const A=he.autoReset,k=ft.enabled,H=ft.autoUpdate,W=ft.needsUpdate,N=ft.type;rt(),he.autoReset=A,ft.enabled=k,ft.autoUpdate=H,ft.needsUpdate=W,ft.type=N}function at(A){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function kt(A){const k=A.target;k.removeEventListener("dispose",kt),be(k)}function be(A){$e(A),At.remove(A)}function $e(A){const k=At.get(A).programs;k!==void 0&&(k.forEach(function(H){bt.releaseProgram(H)}),A.isShaderMaterial&&bt.releaseShaderCache(A))}this.renderBufferDirect=function(A,k,H,W,N,et){k===null&&(k=ge);const ct=N.isMesh&&N.matrixWorld.determinant()<0,gt=H1(A,k,H,W,N);Pt.setMaterial(W,ct);let _t=H.index,Dt=1;if(W.wireframe===!0){if(_t=Z.getWireframeAttribute(H),_t===void 0)return;Dt=2}const Nt=H.drawRange,vt=H.attributes.position;let Jt=Nt.start*Dt,le=(Nt.start+Nt.count)*Dt;et!==null&&(Jt=Math.max(Jt,et.start*Dt),le=Math.min(le,(et.start+et.count)*Dt)),_t!==null?(Jt=Math.max(Jt,0),le=Math.min(le,_t.count)):vt!=null&&(Jt=Math.max(Jt,0),le=Math.min(le,vt.count));const ue=le-Jt;if(ue<0||ue===1/0)return;ce.setup(N,W,gt,H,_t);let un,ee=pt;if(_t!==null&&(un=$.get(_t),ee=Xt,ee.setIndex(un)),N.isMesh)W.wireframe===!0?(Pt.setLineWidth(W.wireframeLinewidth*Ae()),ee.setMode(B.LINES)):ee.setMode(B.TRIANGLES);else if(N.isLine){let Et=W.linewidth;Et===void 0&&(Et=1),Pt.setLineWidth(Et*Ae()),N.isLineSegments?ee.setMode(B.LINES):N.isLineLoop?ee.setMode(B.LINE_LOOP):ee.setMode(B.LINE_STRIP)}else N.isPoints?ee.setMode(B.POINTS):N.isSprite&&ee.setMode(B.TRIANGLES);if(N.isBatchedMesh)if(N._multiDrawInstances!==null)ee.renderMultiDrawInstances(N._multiDrawStarts,N._multiDrawCounts,N._multiDrawCount,N._multiDrawInstances);else if(Ht.get("WEBGL_multi_draw"))ee.renderMultiDraw(N._multiDrawStarts,N._multiDrawCounts,N._multiDrawCount);else{const Et=N._multiDrawStarts,bi=N._multiDrawCounts,ne=N._multiDrawCount,Xn=_t?$.get(_t).bytesPerElement:1,js=At.get(W).currentProgram.getUniforms();for(let _n=0;_n<ne;_n++)js.setValue(B,"_gl_DrawID",_n),ee.render(Et[_n]/Xn,bi[_n])}else if(N.isInstancedMesh)ee.renderInstances(Jt,ue,N.count);else if(H.isInstancedBufferGeometry){const Et=H._maxInstanceCount!==void 0?H._maxInstanceCount:1/0,bi=Math.min(H.instanceCount,Et);ee.renderInstances(Jt,ue,bi)}else ee.render(Jt,ue)};function ie(A,k,H){A.transparent===!0&&A.side===wn&&A.forceSinglePass===!1?(A.side=mn,A.needsUpdate=!0,Jo(A,k,H),A.side=hs,A.needsUpdate=!0,Jo(A,k,H),A.side=wn):Jo(A,k,H)}this.compile=function(A,k,H=null){H===null&&(H=A),p=jt.get(H),p.init(k),y.push(p),H.traverseVisible(function(N){N.isLight&&N.layers.test(k.layers)&&(p.pushLight(N),N.castShadow&&p.pushShadow(N))}),A!==H&&A.traverseVisible(function(N){N.isLight&&N.layers.test(k.layers)&&(p.pushLight(N),N.castShadow&&p.pushShadow(N))}),p.setupLights();const W=new Set;return A.traverse(function(N){if(!(N.isMesh||N.isPoints||N.isLine||N.isSprite))return;const et=N.material;if(et)if(Array.isArray(et))for(let ct=0;ct<et.length;ct++){const gt=et[ct];ie(gt,H,N),W.add(gt)}else ie(et,H,N),W.add(et)}),y.pop(),p=null,W},this.compileAsync=function(A,k,H=null){const W=this.compile(A,k,H);return new Promise(N=>{function et(){if(W.forEach(function(ct){At.get(ct).currentProgram.isReady()&&W.delete(ct)}),W.size===0){N(A);return}setTimeout(et,10)}Ht.get("KHR_parallel_shader_compile")!==null?et():setTimeout(et,10)})};let Wn=null;function Si(A){Wn&&Wn(A)}function Ad(){ms.stop()}function Cd(){ms.start()}const ms=new rm;ms.setAnimationLoop(Si),typeof self<"u"&&ms.setContext(self),this.setAnimationLoop=function(A){Wn=A,X.setAnimationLoop(A),A===null?ms.stop():ms.start()},X.addEventListener("sessionstart",Ad),X.addEventListener("sessionend",Cd),this.render=function(A,k){if(k!==void 0&&k.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(I===!0)return;if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),k.parent===null&&k.matrixWorldAutoUpdate===!0&&k.updateMatrixWorld(),X.enabled===!0&&X.isPresenting===!0&&(X.cameraAutoUpdate===!0&&X.updateCamera(k),k=X.getCamera()),A.isScene===!0&&A.onBeforeRender(v,A,k,P),p=jt.get(A,y.length),p.init(k),y.push(p),Mt.multiplyMatrices(k.projectionMatrix,k.matrixWorldInverse),Y.setFromProjectionMatrix(Mt),mt=this.localClippingEnabled,J=tt.init(this.clippingPlanes,mt),g=ut.get(A,b.length),g.init(),b.push(g),X.enabled===!0&&X.isPresenting===!0){const et=v.xr.getDepthSensingMesh();et!==null&&Dc(et,k,-1/0,v.sortObjects)}Dc(A,k,0,v.sortObjects),g.finish(),v.sortObjects===!0&&g.sort(Q,nt),Yt=X.enabled===!1||X.isPresenting===!1||X.hasDepthSensing()===!1,Yt&&Rt.addToRenderList(g,A),this.info.render.frame++,J===!0&&tt.beginShadows();const H=p.state.shadowsArray;ft.render(H,A,k),J===!0&&tt.endShadows(),this.info.autoReset===!0&&this.info.reset();const W=g.opaque,N=g.transmissive;if(p.setupLights(),k.isArrayCamera){const et=k.cameras;if(N.length>0)for(let ct=0,gt=et.length;ct<gt;ct++){const _t=et[ct];Rd(W,N,A,_t)}Yt&&Rt.render(A);for(let ct=0,gt=et.length;ct<gt;ct++){const _t=et[ct];Pd(g,A,_t,_t.viewport)}}else N.length>0&&Rd(W,N,A,k),Yt&&Rt.render(A),Pd(g,A,k);P!==null&&(L.updateMultisampleRenderTarget(P),L.updateRenderTargetMipmap(P)),A.isScene===!0&&A.onAfterRender(v,A,k),ce.resetDefaultState(),M=-1,x=null,y.pop(),y.length>0?(p=y[y.length-1],J===!0&&tt.setGlobalState(v.clippingPlanes,p.state.camera)):p=null,b.pop(),b.length>0?g=b[b.length-1]:g=null};function Dc(A,k,H,W){if(A.visible===!1)return;if(A.layers.test(k.layers)){if(A.isGroup)H=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(k);else if(A.isLight)p.pushLight(A),A.castShadow&&p.pushShadow(A);else if(A.isSprite){if(!A.frustumCulled||Y.intersectsSprite(A)){W&&Ft.setFromMatrixPosition(A.matrixWorld).applyMatrix4(Mt);const ct=j.update(A),gt=A.material;gt.visible&&g.push(A,ct,gt,H,Ft.z,null)}}else if((A.isMesh||A.isLine||A.isPoints)&&(!A.frustumCulled||Y.intersectsObject(A))){const ct=j.update(A),gt=A.material;if(W&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),Ft.copy(A.boundingSphere.center)):(ct.boundingSphere===null&&ct.computeBoundingSphere(),Ft.copy(ct.boundingSphere.center)),Ft.applyMatrix4(A.matrixWorld).applyMatrix4(Mt)),Array.isArray(gt)){const _t=ct.groups;for(let Dt=0,Nt=_t.length;Dt<Nt;Dt++){const vt=_t[Dt],Jt=gt[vt.materialIndex];Jt&&Jt.visible&&g.push(A,ct,Jt,H,Ft.z,vt)}}else gt.visible&&g.push(A,ct,gt,H,Ft.z,null)}}const et=A.children;for(let ct=0,gt=et.length;ct<gt;ct++)Dc(et[ct],k,H,W)}function Pd(A,k,H,W){const N=A.opaque,et=A.transmissive,ct=A.transparent;p.setupLightsView(H),J===!0&&tt.setGlobalState(v.clippingPlanes,H),W&&Pt.viewport(E.copy(W)),N.length>0&&Zo(N,k,H),et.length>0&&Zo(et,k,H),ct.length>0&&Zo(ct,k,H),Pt.buffers.depth.setTest(!0),Pt.buffers.depth.setMask(!0),Pt.buffers.color.setMask(!0),Pt.setPolygonOffset(!1)}function Rd(A,k,H,W){if((H.isScene===!0?H.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[W.id]===void 0&&(p.state.transmissionRenderTarget[W.id]=new us(1,1,{generateMipmaps:!0,type:Ht.has("EXT_color_buffer_half_float")||Ht.has("EXT_color_buffer_float")?Xr:mi,minFilter:hi,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:$t.workingColorSpace}));const et=p.state.transmissionRenderTarget[W.id],ct=W.viewport||E;et.setSize(ct.z,ct.w);const gt=v.getRenderTarget();v.setRenderTarget(et),v.getClearColor(D),z=v.getClearAlpha(),z<1&&v.setClearColor(16777215,.5),v.clear(),Yt&&Rt.render(H);const _t=v.toneMapping;v.toneMapping=ki;const Dt=W.viewport;if(W.viewport!==void 0&&(W.viewport=void 0),p.setupLightsView(W),J===!0&&tt.setGlobalState(v.clippingPlanes,W),Zo(A,H,W),L.updateMultisampleRenderTarget(et),L.updateRenderTargetMipmap(et),Ht.has("WEBGL_multisampled_render_to_texture")===!1){let Nt=!1;for(let vt=0,Jt=k.length;vt<Jt;vt++){const le=k[vt],ue=le.object,un=le.geometry,ee=le.material,Et=le.group;if(ee.side===wn&&ue.layers.test(W.layers)){const bi=ee.side;ee.side=mn,ee.needsUpdate=!0,Ld(ue,H,W,un,ee,Et),ee.side=bi,ee.needsUpdate=!0,Nt=!0}}Nt===!0&&(L.updateMultisampleRenderTarget(et),L.updateRenderTargetMipmap(et))}v.setRenderTarget(gt),v.setClearColor(D,z),Dt!==void 0&&(W.viewport=Dt),v.toneMapping=_t}function Zo(A,k,H){const W=k.isScene===!0?k.overrideMaterial:null;for(let N=0,et=A.length;N<et;N++){const ct=A[N],gt=ct.object,_t=ct.geometry,Dt=W===null?ct.material:W,Nt=ct.group;gt.layers.test(H.layers)&&Ld(gt,k,H,_t,Dt,Nt)}}function Ld(A,k,H,W,N,et){A.onBeforeRender(v,k,H,W,N,et),A.modelViewMatrix.multiplyMatrices(H.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),N.onBeforeRender(v,k,H,W,A,et),N.transparent===!0&&N.side===wn&&N.forceSinglePass===!1?(N.side=mn,N.needsUpdate=!0,v.renderBufferDirect(H,k,W,N,A,et),N.side=hs,N.needsUpdate=!0,v.renderBufferDirect(H,k,W,N,A,et),N.side=wn):v.renderBufferDirect(H,k,W,N,A,et),A.onAfterRender(v,k,H,W,N,et)}function Jo(A,k,H){k.isScene!==!0&&(k=ge);const W=At.get(A),N=p.state.lights,et=p.state.shadowsArray,ct=N.state.version,gt=bt.getParameters(A,N.state,et,k,H),_t=bt.getProgramCacheKey(gt);let Dt=W.programs;W.environment=A.isMeshStandardMaterial?k.environment:null,W.fog=k.fog,W.envMap=(A.isMeshStandardMaterial?V:w).get(A.envMap||W.environment),W.envMapRotation=W.environment!==null&&A.envMap===null?k.environmentRotation:A.envMapRotation,Dt===void 0&&(A.addEventListener("dispose",kt),Dt=new Map,W.programs=Dt);let Nt=Dt.get(_t);if(Nt!==void 0){if(W.currentProgram===Nt&&W.lightsStateVersion===ct)return Dd(A,gt),Nt}else gt.uniforms=bt.getUniforms(A),A.onBeforeCompile(gt,v),Nt=bt.acquireProgram(gt,_t),Dt.set(_t,Nt),W.uniforms=gt.uniforms;const vt=W.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(vt.clippingPlanes=tt.uniform),Dd(A,gt),W.needsLights=X1(A),W.lightsStateVersion=ct,W.needsLights&&(vt.ambientLightColor.value=N.state.ambient,vt.lightProbe.value=N.state.probe,vt.directionalLights.value=N.state.directional,vt.directionalLightShadows.value=N.state.directionalShadow,vt.spotLights.value=N.state.spot,vt.spotLightShadows.value=N.state.spotShadow,vt.rectAreaLights.value=N.state.rectArea,vt.ltc_1.value=N.state.rectAreaLTC1,vt.ltc_2.value=N.state.rectAreaLTC2,vt.pointLights.value=N.state.point,vt.pointLightShadows.value=N.state.pointShadow,vt.hemisphereLights.value=N.state.hemi,vt.directionalShadowMap.value=N.state.directionalShadowMap,vt.directionalShadowMatrix.value=N.state.directionalShadowMatrix,vt.spotShadowMap.value=N.state.spotShadowMap,vt.spotLightMatrix.value=N.state.spotLightMatrix,vt.spotLightMap.value=N.state.spotLightMap,vt.pointShadowMap.value=N.state.pointShadowMap,vt.pointShadowMatrix.value=N.state.pointShadowMatrix),W.currentProgram=Nt,W.uniformsList=null,Nt}function Id(A){if(A.uniformsList===null){const k=A.currentProgram.getUniforms();A.uniformsList=Ga.seqWithValue(k.seq,A.uniforms)}return A.uniformsList}function Dd(A,k){const H=At.get(A);H.outputColorSpace=k.outputColorSpace,H.batching=k.batching,H.batchingColor=k.batchingColor,H.instancing=k.instancing,H.instancingColor=k.instancingColor,H.instancingMorph=k.instancingMorph,H.skinning=k.skinning,H.morphTargets=k.morphTargets,H.morphNormals=k.morphNormals,H.morphColors=k.morphColors,H.morphTargetsCount=k.morphTargetsCount,H.numClippingPlanes=k.numClippingPlanes,H.numIntersection=k.numClipIntersection,H.vertexAlphas=k.vertexAlphas,H.vertexTangents=k.vertexTangents,H.toneMapping=k.toneMapping}function H1(A,k,H,W,N){k.isScene!==!0&&(k=ge),L.resetTextureUnits();const et=k.fog,ct=W.isMeshStandardMaterial?k.environment:null,gt=P===null?v.outputColorSpace:P.isXRRenderTarget===!0?P.texture.colorSpace:qr,_t=(W.isMeshStandardMaterial?V:w).get(W.envMap||ct),Dt=W.vertexColors===!0&&!!H.attributes.color&&H.attributes.color.itemSize===4,Nt=!!H.attributes.tangent&&(!!W.normalMap||W.anisotropy>0),vt=!!H.morphAttributes.position,Jt=!!H.morphAttributes.normal,le=!!H.morphAttributes.color;let ue=ki;W.toneMapped&&(P===null||P.isXRRenderTarget===!0)&&(ue=v.toneMapping);const un=H.morphAttributes.position||H.morphAttributes.normal||H.morphAttributes.color,ee=un!==void 0?un.length:0,Et=At.get(W),bi=p.state.lights;if(J===!0&&(mt===!0||A!==x)){const Fn=A===x&&W.id===M;tt.setState(W,A,Fn)}let ne=!1;W.version===Et.__version?(Et.needsLights&&Et.lightsStateVersion!==bi.state.version||Et.outputColorSpace!==gt||N.isBatchedMesh&&Et.batching===!1||!N.isBatchedMesh&&Et.batching===!0||N.isBatchedMesh&&Et.batchingColor===!0&&N.colorTexture===null||N.isBatchedMesh&&Et.batchingColor===!1&&N.colorTexture!==null||N.isInstancedMesh&&Et.instancing===!1||!N.isInstancedMesh&&Et.instancing===!0||N.isSkinnedMesh&&Et.skinning===!1||!N.isSkinnedMesh&&Et.skinning===!0||N.isInstancedMesh&&Et.instancingColor===!0&&N.instanceColor===null||N.isInstancedMesh&&Et.instancingColor===!1&&N.instanceColor!==null||N.isInstancedMesh&&Et.instancingMorph===!0&&N.morphTexture===null||N.isInstancedMesh&&Et.instancingMorph===!1&&N.morphTexture!==null||Et.envMap!==_t||W.fog===!0&&Et.fog!==et||Et.numClippingPlanes!==void 0&&(Et.numClippingPlanes!==tt.numPlanes||Et.numIntersection!==tt.numIntersection)||Et.vertexAlphas!==Dt||Et.vertexTangents!==Nt||Et.morphTargets!==vt||Et.morphNormals!==Jt||Et.morphColors!==le||Et.toneMapping!==ue||Et.morphTargetsCount!==ee)&&(ne=!0):(ne=!0,Et.__version=W.version);let Xn=Et.currentProgram;ne===!0&&(Xn=Jo(W,k,N));let js=!1,_n=!1,co=!1;const de=Xn.getUniforms(),ni=Et.uniforms;if(Pt.useProgram(Xn.program)&&(js=!0,_n=!0,co=!0),W.id!==M&&(M=W.id,_n=!0),js||x!==A){Pt.buffers.depth.getReversed()?(it.copy(A.projectionMatrix),Q_(it),t2(it),de.setValue(B,"projectionMatrix",it)):de.setValue(B,"projectionMatrix",A.projectionMatrix),de.setValue(B,"viewMatrix",A.matrixWorldInverse);const Xi=de.map.cameraPosition;Xi!==void 0&&Xi.setValue(B,Ct.setFromMatrixPosition(A.matrixWorld)),Wt.logarithmicDepthBuffer&&de.setValue(B,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(W.isMeshPhongMaterial||W.isMeshToonMaterial||W.isMeshLambertMaterial||W.isMeshBasicMaterial||W.isMeshStandardMaterial||W.isShaderMaterial)&&de.setValue(B,"isOrthographic",A.isOrthographicCamera===!0),x!==A&&(x=A,_n=!0,co=!0)}if(N.isSkinnedMesh){de.setOptional(B,N,"bindMatrix"),de.setOptional(B,N,"bindMatrixInverse");const Fn=N.skeleton;Fn&&(Fn.boneTexture===null&&Fn.computeBoneTexture(),de.setValue(B,"boneTexture",Fn.boneTexture,L))}N.isBatchedMesh&&(de.setOptional(B,N,"batchingTexture"),de.setValue(B,"batchingTexture",N._matricesTexture,L),de.setOptional(B,N,"batchingIdTexture"),de.setValue(B,"batchingIdTexture",N._indirectTexture,L),de.setOptional(B,N,"batchingColorTexture"),N._colorsTexture!==null&&de.setValue(B,"batchingColorTexture",N._colorsTexture,L));const lo=H.morphAttributes;if((lo.position!==void 0||lo.normal!==void 0||lo.color!==void 0)&&Lt.update(N,H,Xn),(_n||Et.receiveShadow!==N.receiveShadow)&&(Et.receiveShadow=N.receiveShadow,de.setValue(B,"receiveShadow",N.receiveShadow)),W.isMeshGouraudMaterial&&W.envMap!==null&&(ni.envMap.value=_t,ni.flipEnvMap.value=_t.isCubeTexture&&_t.isRenderTargetTexture===!1?-1:1),W.isMeshStandardMaterial&&W.envMap===null&&k.environment!==null&&(ni.envMapIntensity.value=k.environmentIntensity),_n&&(de.setValue(B,"toneMappingExposure",v.toneMappingExposure),Et.needsLights&&W1(ni,co),et&&W.fog===!0&&ot.refreshFogUniforms(ni,et),ot.refreshMaterialUniforms(ni,W,G,q,p.state.transmissionRenderTarget[A.id]),Ga.upload(B,Id(Et),ni,L)),W.isShaderMaterial&&W.uniformsNeedUpdate===!0&&(Ga.upload(B,Id(Et),ni,L),W.uniformsNeedUpdate=!1),W.isSpriteMaterial&&de.setValue(B,"center",N.center),de.setValue(B,"modelViewMatrix",N.modelViewMatrix),de.setValue(B,"normalMatrix",N.normalMatrix),de.setValue(B,"modelMatrix",N.matrixWorld),W.isShaderMaterial||W.isRawShaderMaterial){const Fn=W.uniformsGroups;for(let Xi=0,qi=Fn.length;Xi<qi;Xi++){const Ud=Fn[Xi];F.update(Ud,Xn),F.bind(Ud,Xn)}}return Xn}function W1(A,k){A.ambientLightColor.needsUpdate=k,A.lightProbe.needsUpdate=k,A.directionalLights.needsUpdate=k,A.directionalLightShadows.needsUpdate=k,A.pointLights.needsUpdate=k,A.pointLightShadows.needsUpdate=k,A.spotLights.needsUpdate=k,A.spotLightShadows.needsUpdate=k,A.rectAreaLights.needsUpdate=k,A.hemisphereLights.needsUpdate=k}function X1(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return S},this.getActiveMipmapLevel=function(){return T},this.getRenderTarget=function(){return P},this.setRenderTargetTextures=function(A,k,H){At.get(A.texture).__webglTexture=k,At.get(A.depthTexture).__webglTexture=H;const W=At.get(A);W.__hasExternalTextures=!0,W.__autoAllocateDepthBuffer=H===void 0,W.__autoAllocateDepthBuffer||Ht.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),W.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(A,k){const H=At.get(A);H.__webglFramebuffer=k,H.__useDefaultFramebuffer=k===void 0},this.setRenderTarget=function(A,k=0,H=0){P=A,S=k,T=H;let W=!0,N=null,et=!1,ct=!1;if(A){const _t=At.get(A);if(_t.__useDefaultFramebuffer!==void 0)Pt.bindFramebuffer(B.FRAMEBUFFER,null),W=!1;else if(_t.__webglFramebuffer===void 0)L.setupRenderTarget(A);else if(_t.__hasExternalTextures)L.rebindTextures(A,At.get(A.texture).__webglTexture,At.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){const vt=A.depthTexture;if(_t.__boundDepthTexture!==vt){if(vt!==null&&At.has(vt)&&(A.width!==vt.image.width||A.height!==vt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");L.setupDepthRenderbuffer(A)}}const Dt=A.texture;(Dt.isData3DTexture||Dt.isDataArrayTexture||Dt.isCompressedArrayTexture)&&(ct=!0);const Nt=At.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(Nt[k])?N=Nt[k][H]:N=Nt[k],et=!0):A.samples>0&&L.useMultisampledRTT(A)===!1?N=At.get(A).__webglMultisampledFramebuffer:Array.isArray(Nt)?N=Nt[H]:N=Nt,E.copy(A.viewport),C.copy(A.scissor),R=A.scissorTest}else E.copy(ht).multiplyScalar(G).floor(),C.copy(It).multiplyScalar(G).floor(),R=Vt;if(Pt.bindFramebuffer(B.FRAMEBUFFER,N)&&W&&Pt.drawBuffers(A,N),Pt.viewport(E),Pt.scissor(C),Pt.setScissorTest(R),et){const _t=At.get(A.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_CUBE_MAP_POSITIVE_X+k,_t.__webglTexture,H)}else if(ct){const _t=At.get(A.texture),Dt=k||0;B.framebufferTextureLayer(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,_t.__webglTexture,H||0,Dt)}M=-1},this.readRenderTargetPixels=function(A,k,H,W,N,et,ct){if(!(A&&A.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let gt=At.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&ct!==void 0&&(gt=gt[ct]),gt){Pt.bindFramebuffer(B.FRAMEBUFFER,gt);try{const _t=A.texture,Dt=_t.format,Nt=_t.type;if(!Wt.textureFormatReadable(Dt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Wt.textureTypeReadable(Nt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}k>=0&&k<=A.width-W&&H>=0&&H<=A.height-N&&B.readPixels(k,H,W,N,Ot.convert(Dt),Ot.convert(Nt),et)}finally{const _t=P!==null?At.get(P).__webglFramebuffer:null;Pt.bindFramebuffer(B.FRAMEBUFFER,_t)}}},this.readRenderTargetPixelsAsync=async function(A,k,H,W,N,et,ct){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let gt=At.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&ct!==void 0&&(gt=gt[ct]),gt){const _t=A.texture,Dt=_t.format,Nt=_t.type;if(!Wt.textureFormatReadable(Dt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Wt.textureTypeReadable(Nt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(k>=0&&k<=A.width-W&&H>=0&&H<=A.height-N){Pt.bindFramebuffer(B.FRAMEBUFFER,gt);const vt=B.createBuffer();B.bindBuffer(B.PIXEL_PACK_BUFFER,vt),B.bufferData(B.PIXEL_PACK_BUFFER,et.byteLength,B.STREAM_READ),B.readPixels(k,H,W,N,Ot.convert(Dt),Ot.convert(Nt),0);const Jt=P!==null?At.get(P).__webglFramebuffer:null;Pt.bindFramebuffer(B.FRAMEBUFFER,Jt);const le=B.fenceSync(B.SYNC_GPU_COMMANDS_COMPLETE,0);return B.flush(),await J_(B,le,4),B.bindBuffer(B.PIXEL_PACK_BUFFER,vt),B.getBufferSubData(B.PIXEL_PACK_BUFFER,0,et),B.deleteBuffer(vt),B.deleteSync(le),et}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(A,k=null,H=0){A.isTexture!==!0&&(xo("WebGLRenderer: copyFramebufferToTexture function signature has changed."),k=arguments[0]||null,A=arguments[1]);const W=Math.pow(2,-H),N=Math.floor(A.image.width*W),et=Math.floor(A.image.height*W),ct=k!==null?k.x:0,gt=k!==null?k.y:0;L.setTexture2D(A,0),B.copyTexSubImage2D(B.TEXTURE_2D,H,0,0,ct,gt,N,et),Pt.unbindTexture()},this.copyTextureToTexture=function(A,k,H=null,W=null,N=0){A.isTexture!==!0&&(xo("WebGLRenderer: copyTextureToTexture function signature has changed."),W=arguments[0]||null,A=arguments[1],k=arguments[2],N=arguments[3]||0,H=null);let et,ct,gt,_t,Dt,Nt,vt,Jt,le;const ue=A.isCompressedTexture?A.mipmaps[N]:A.image;H!==null?(et=H.max.x-H.min.x,ct=H.max.y-H.min.y,gt=H.isBox3?H.max.z-H.min.z:1,_t=H.min.x,Dt=H.min.y,Nt=H.isBox3?H.min.z:0):(et=ue.width,ct=ue.height,gt=ue.depth||1,_t=0,Dt=0,Nt=0),W!==null?(vt=W.x,Jt=W.y,le=W.z):(vt=0,Jt=0,le=0);const un=Ot.convert(k.format),ee=Ot.convert(k.type);let Et;k.isData3DTexture?(L.setTexture3D(k,0),Et=B.TEXTURE_3D):k.isDataArrayTexture||k.isCompressedArrayTexture?(L.setTexture2DArray(k,0),Et=B.TEXTURE_2D_ARRAY):(L.setTexture2D(k,0),Et=B.TEXTURE_2D),B.pixelStorei(B.UNPACK_FLIP_Y_WEBGL,k.flipY),B.pixelStorei(B.UNPACK_PREMULTIPLY_ALPHA_WEBGL,k.premultiplyAlpha),B.pixelStorei(B.UNPACK_ALIGNMENT,k.unpackAlignment);const bi=B.getParameter(B.UNPACK_ROW_LENGTH),ne=B.getParameter(B.UNPACK_IMAGE_HEIGHT),Xn=B.getParameter(B.UNPACK_SKIP_PIXELS),js=B.getParameter(B.UNPACK_SKIP_ROWS),_n=B.getParameter(B.UNPACK_SKIP_IMAGES);B.pixelStorei(B.UNPACK_ROW_LENGTH,ue.width),B.pixelStorei(B.UNPACK_IMAGE_HEIGHT,ue.height),B.pixelStorei(B.UNPACK_SKIP_PIXELS,_t),B.pixelStorei(B.UNPACK_SKIP_ROWS,Dt),B.pixelStorei(B.UNPACK_SKIP_IMAGES,Nt);const co=A.isDataArrayTexture||A.isData3DTexture,de=k.isDataArrayTexture||k.isData3DTexture;if(A.isRenderTargetTexture||A.isDepthTexture){const ni=At.get(A),lo=At.get(k),Fn=At.get(ni.__renderTarget),Xi=At.get(lo.__renderTarget);Pt.bindFramebuffer(B.READ_FRAMEBUFFER,Fn.__webglFramebuffer),Pt.bindFramebuffer(B.DRAW_FRAMEBUFFER,Xi.__webglFramebuffer);for(let qi=0;qi<gt;qi++)co&&B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,At.get(A).__webglTexture,N,Nt+qi),A.isDepthTexture?(de&&B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,At.get(k).__webglTexture,N,le+qi),B.blitFramebuffer(_t,Dt,et,ct,vt,Jt,et,ct,B.DEPTH_BUFFER_BIT,B.NEAREST)):de?B.copyTexSubImage3D(Et,N,vt,Jt,le+qi,_t,Dt,et,ct):B.copyTexSubImage2D(Et,N,vt,Jt,le+qi,_t,Dt,et,ct);Pt.bindFramebuffer(B.READ_FRAMEBUFFER,null),Pt.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else de?A.isDataTexture||A.isData3DTexture?B.texSubImage3D(Et,N,vt,Jt,le,et,ct,gt,un,ee,ue.data):k.isCompressedArrayTexture?B.compressedTexSubImage3D(Et,N,vt,Jt,le,et,ct,gt,un,ue.data):B.texSubImage3D(Et,N,vt,Jt,le,et,ct,gt,un,ee,ue):A.isDataTexture?B.texSubImage2D(B.TEXTURE_2D,N,vt,Jt,et,ct,un,ee,ue.data):A.isCompressedTexture?B.compressedTexSubImage2D(B.TEXTURE_2D,N,vt,Jt,ue.width,ue.height,un,ue.data):B.texSubImage2D(B.TEXTURE_2D,N,vt,Jt,et,ct,un,ee,ue);B.pixelStorei(B.UNPACK_ROW_LENGTH,bi),B.pixelStorei(B.UNPACK_IMAGE_HEIGHT,ne),B.pixelStorei(B.UNPACK_SKIP_PIXELS,Xn),B.pixelStorei(B.UNPACK_SKIP_ROWS,js),B.pixelStorei(B.UNPACK_SKIP_IMAGES,_n),N===0&&k.generateMipmaps&&B.generateMipmap(Et),Pt.unbindTexture()},this.copyTextureToTexture3D=function(A,k,H=null,W=null,N=0){return A.isTexture!==!0&&(xo("WebGLRenderer: copyTextureToTexture3D function signature has changed."),H=arguments[0]||null,W=arguments[1]||null,A=arguments[2],k=arguments[3],N=arguments[4]||0),xo('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(A,k,H,W,N)},this.initRenderTarget=function(A){At.get(A).__webglFramebuffer===void 0&&L.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?L.setTextureCube(A,0):A.isData3DTexture?L.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?L.setTexture2DArray(A,0):L.setTexture2D(A,0),Pt.unbindTexture()},this.resetState=function(){S=0,T=0,P=null,Pt.reset(),ce.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Fi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const n=this.getContext();n.drawingBufferColorspace=$t._getDrawingBufferColorSpace(t),n.unpackColorSpace=$t._getUnpackColorSpace()}}class Va extends hn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Oi,this.environmentIntensity=1,this.environmentRotation=new Oi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,n){return super.copy(t,n),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const n=super.toJSON(t);return this.fog!==null&&(n.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(n.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(n.object.backgroundIntensity=this.backgroundIntensity),n.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(n.object.environmentIntensity=this.environmentIntensity),n.object.environmentRotation=this.environmentRotation.toArray(),n}}class hM extends Ne{constructor(t=null,n=1,i=1,s,r,o,a,c,l=Tn,h=Tn,u,d){super(null,o,a,c,l,h,s,r,u,d),this.isDataTexture=!0,this.image={data:t,width:n,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class uM extends Go{static get type(){return"PointsMaterial"}constructor(t){super(),this.isPointsMaterial=!0,this.color=new Kt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const Df=new Me,Fh=new cc,xa=new ac,Ma=new U;class As extends hn{constructor(t=new Be,n=new uM){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=n,this.updateMorphTargets()}copy(t,n){return super.copy(t,n),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,n){const i=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),xa.copy(i.boundingSphere),xa.applyMatrix4(s),xa.radius+=r,t.ray.intersectsSphere(xa)===!1)return;Df.copy(s).invert(),Fh.copy(t.ray).applyMatrix4(Df);const a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=i.index,u=i.attributes.position;if(l!==null){const d=Math.max(0,o.start),f=Math.min(l.count,o.start+o.count);for(let m=d,_=f;m<_;m++){const g=l.getX(m);Ma.fromBufferAttribute(u,g),Uf(Ma,g,c,s,t,n,this)}}else{const d=Math.max(0,o.start),f=Math.min(u.count,o.start+o.count);for(let m=d,_=f;m<_;m++)Ma.fromBufferAttribute(u,m),Uf(Ma,m,c,s,t,n,this)}}updateMorphTargets(){const n=this.geometry.morphAttributes,i=Object.keys(n);if(i.length>0){const s=n[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}}function Uf(e,t,n,i,s,r,o){const a=Fh.distanceSqToPoint(e);if(a<n){const c=new U;Fh.closestPointToPoint(e,c),c.applyMatrix4(i);const l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}class dm extends Ne{constructor(t,n,i,s,r,o,a,c,l){super(t,n,i,s,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}}class ja extends Be{constructor(t=1,n=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:n,thetaStart:i,thetaLength:s},n=Math.max(3,n);const r=[],o=[],a=[],c=[],l=new U,h=new Gt;o.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let u=0,d=3;u<=n;u++,d+=3){const f=i+u/n*s;l.x=t*Math.cos(f),l.y=t*Math.sin(f),o.push(l.x,l.y,l.z),a.push(0,0,1),h.x=(o[d]/t+1)/2,h.y=(o[d+1]/t+1)/2,c.push(h.x,h.y)}for(let u=1;u<=n;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new ve(o,3)),this.setAttribute("normal",new ve(a,3)),this.setAttribute("uv",new ve(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ja(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class Su extends Be{constructor(t=1,n=1,i=1,s=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:n,height:i,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};const l=this;s=Math.floor(s),r=Math.floor(r);const h=[],u=[],d=[],f=[];let m=0;const _=[],g=i/2;let p=0;b(),o===!1&&(t>0&&y(!0),n>0&&y(!1)),this.setIndex(h),this.setAttribute("position",new ve(u,3)),this.setAttribute("normal",new ve(d,3)),this.setAttribute("uv",new ve(f,2));function b(){const v=new U,I=new U;let S=0;const T=(n-t)/i;for(let P=0;P<=r;P++){const M=[],x=P/r,E=x*(n-t)+t;for(let C=0;C<=s;C++){const R=C/s,D=R*c+a,z=Math.sin(D),O=Math.cos(D);I.x=E*z,I.y=-x*i+g,I.z=E*O,u.push(I.x,I.y,I.z),v.set(z,T,O).normalize(),d.push(v.x,v.y,v.z),f.push(R,1-x),M.push(m++)}_.push(M)}for(let P=0;P<s;P++)for(let M=0;M<r;M++){const x=_[M][P],E=_[M+1][P],C=_[M+1][P+1],R=_[M][P+1];(t>0||M!==0)&&(h.push(x,E,R),S+=3),(n>0||M!==r-1)&&(h.push(E,C,R),S+=3)}l.addGroup(p,S,0),p+=S}function y(v){const I=m,S=new Gt,T=new U;let P=0;const M=v===!0?t:n,x=v===!0?1:-1;for(let C=1;C<=s;C++)u.push(0,g*x,0),d.push(0,x,0),f.push(.5,.5),m++;const E=m;for(let C=0;C<=s;C++){const D=C/s*c+a,z=Math.cos(D),O=Math.sin(D);T.x=M*O,T.y=g*x,T.z=M*z,u.push(T.x,T.y,T.z),d.push(0,x,0),S.x=z*.5+.5,S.y=O*.5*x+.5,f.push(S.x,S.y),m++}for(let C=0;C<s;C++){const R=I+C,D=E+C;v===!0?h.push(D,D+1,R):h.push(D+1,D,R),P+=3}l.addGroup(p,P,v===!0?1:2),p+=P}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Su(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}const Ff=new Me;class bu{constructor(t,n,i=0,s=1/0){this.ray=new cc(t,n),this.near=i,this.far=s,this.camera=null,this.layers=new xu,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,n){this.ray.set(t,n)}setFromCamera(t,n){n.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(n.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(n).sub(this.ray.origin).normalize(),this.camera=n):n.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(n.near+n.far)/(n.near-n.far)).unproject(n),this.ray.direction.set(0,0,-1).transformDirection(n.matrixWorld),this.camera=n):console.error("THREE.Raycaster: Unsupported camera type: "+n.type)}setFromXRController(t){return Ff.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Ff),this}intersectObject(t,n=!0,i=[]){return kh(t,this,i,n),i.sort(kf),i}intersectObjects(t,n=!0,i=[]){for(let s=0,r=t.length;s<r;s++)kh(t[s],this,i,n);return i.sort(kf),i}}function kf(e,t){return e.distance-t.distance}function kh(e,t,n,i){let s=!0;if(e.layers.test(t.layers)&&e.raycast(t,n)===!1&&(s=!1),s===!0&&i===!0){const r=e.children;for(let o=0,a=r.length;o<a;o++)kh(r[o],t,n,!0)}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:du}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=du);const Is={newYearLantern:{id:"newYearLantern",name:"元旦赤金",swatch:"linear-gradient(135deg, #ffd584 0%, #ff6e6c 100%)",accent:"#ffd584",accentSoft:"rgba(255, 213, 132, 0.25)",palette:[[2.85,2.08,.92],[2.95,.92,.88],[3.28,3.04,2.66],[1.82,.56,.72],[3.95,2.95,1.38]],starBody:[3.75,2.48,.84],starCore:[9.8,8.9,6.9],skyBase:[.008,.004,.011],skyGlow:[.02,.008,.01],floorHaze:[.036,.015,.012],ribbonColor:[3.05,2.28,1.48],textColor:"#fff3e4",textShadow:"0 1px 3px rgba(0,0,0,0.9), 0 0 8px #ffd584, 0 0 22px rgba(255, 110, 108, 0.65)",sparkColors:[[4,3,1.25],[3.9,1.45,1.35],[4.2,3.9,3.4]]},pinkGold:{id:"pinkGold",name:"小狗奶糖",swatch:"linear-gradient(135deg, #f9dda0 0%, #f3a6d2 100%)",accent:"#f9dda0",accentSoft:"rgba(249, 221, 160, 0.24)",palette:[[2.35,1.85,.96],[2.15,1.18,1.72],[3.15,2.86,3],[1.65,.78,1.32],[3.65,2.85,1.65]],starBody:[3.55,2.26,.75],starCore:[9.5,8.6,6.8],skyBase:[.006,.004,.008],skyGlow:[.016,.007,.009],floorHaze:[.03,.015,.012],ribbonColor:[2.75,2.18,2.52],textColor:"#f7e4f0",textShadow:"0 1px 2px #000, 0 0 6px #f5c9e9, 0 0 18px #e79abc",sparkColors:[[3.8,2.8,1.4],[3.6,2.1,2.9],[4.2,3.9,3.5]]},bubuCocoa:{id:"bubuCocoa",name:"布布可可",swatch:"linear-gradient(135deg, #f3ba72 0%, #c87447 100%)",accent:"#f7c985",accentSoft:"rgba(247, 201, 133, 0.25)",palette:[[2.78,1.92,.96],[2.28,1.24,.74],[3.22,2.98,2.58],[1.62,.82,.56],[3.72,1.86,1.52]],starBody:[3.65,2.38,.92],starCore:[9.6,8.9,7.1],skyBase:[.007,.005,.004],skyGlow:[.018,.01,.005],floorHaze:[.032,.018,.008],ribbonColor:[2.98,2.24,1.55],textColor:"#fff0dc",textShadow:"0 1px 2px #000, 0 0 6px #f7c985, 0 0 18px #c87447",sparkColors:[[3.9,2.7,1.3],[3.8,1.9,1.6],[4.2,3.8,3.2]]},violetNebula:{id:"violetNebula",name:"星夜幻紫",swatch:"linear-gradient(135deg, #c9a0ff 0%, #7ce8d0 100%)",accent:"#dbb6ff",accentSoft:"rgba(219, 182, 255, 0.24)",palette:[[1.92,1.48,2.85],[1.35,2.48,2.45],[3.12,2.86,3.48],[1.18,.72,2.05],[3.65,2.85,1.55]],starBody:[2.95,2.28,3.75],starCore:[9.4,9,10.2],skyBase:[.005,.004,.012],skyGlow:[.013,.008,.023],floorHaze:[.02,.014,.034],ribbonColor:[2.58,2.15,3.25],textColor:"#f3e7ff",textShadow:"0 1px 2px #000, 0 0 6px #d6a4ff, 0 0 18px #8e63ff",sparkColors:[[3.4,2.4,4.2],[1.8,3.8,3.4],[4.2,3.5,1.8]]},auroraIce:{id:"auroraIce",name:"冰蓝极光",swatch:"linear-gradient(135deg, #a8f5ff 0%, #6d9bff 100%)",accent:"#9eeeff",accentSoft:"rgba(158, 238, 255, 0.24)",palette:[[1.35,2.3,2.85],[.95,2.35,2.05],[2.85,3.15,3.45],[.68,1.28,2.15],[2.6,3.55,3.85]],starBody:[1.65,2.85,3.85],starCore:[8.4,9.5,10.2],skyBase:[.003,.006,.011],skyGlow:[.005,.013,.02],floorHaze:[.008,.022,.036],ribbonColor:[1.85,2.85,3.35],textColor:"#e4f6ff",textShadow:"0 1px 2px #000, 0 0 6px #9ae8ff, 0 0 18px #58a6ff",sparkColors:[[1.9,3.4,4.1],[1.6,3.8,3.1],[3.8,4.1,4.4]]},classicEmerald:{id:"classicEmerald",name:"经典绿金",swatch:"linear-gradient(135deg, #f8d47b 0%, #37b874 100%)",accent:"#f8d47b",accentSoft:"rgba(248, 212, 123, 0.24)",palette:[[2.55,2,.88],[.82,2.05,1.18],[3.15,2.95,2.35],[.48,1.38,.76],[3.65,1.72,1.15]],starBody:[3.65,2.35,.72],starCore:[9.8,8.9,6.5],skyBase:[.004,.007,.005],skyGlow:[.007,.015,.008],floorHaze:[.02,.024,.009],ribbonColor:[2.95,2.48,1.48],textColor:"#fdf2d6",textShadow:"0 1px 2px #000, 0 0 6px #f6d37b, 0 0 18px #d78a35",sparkColors:[[3.9,2.9,1.1],[1.6,3.3,1.9],[4,2,1.4]]}},dM=["newYearLantern","pinkGold","bubuCocoa","violetNebula"],Sa={low:{id:"low",label:"流畅",scaleDesktop:.16,scaleMobile:.12,maxDpr:1,maxDim:1280,sizeBoost:1.24},medium:{id:"medium",label:"标准",scaleDesktop:.3,scaleMobile:.2,maxDpr:1.25,maxDim:1600,sizeBoost:1.14},high:{id:"high",label:"精细",scaleDesktop:.56,scaleMobile:.35,maxDpr:1.5,maxDim:1920,sizeBoost:1.04}},Do=Math.PI*2;let fM=class{constructor(t=2027){this.s=t|0||1}rand(){let t=this.s;return t^=t<<13,t^=t>>>17,t^=t<<5,this.s=t,(t>>>0)/4294967296}between(t,n){return t+(n-t)*this.rand()}normal(t=0,n=1){const i=Math.max(1e-7,this.rand()),s=this.rand();return t+n*Math.sqrt(-2*Math.log(i))*Math.cos(Do*s)}};function we(e,t,n,i,s,r,o,a=.08,c=0){const l=e.between(-1,1),h=e.between(0,Do),u=Math.sqrt(Math.max(0,1-l*l)),d=1-Math.abs(e.normal(0,a));let f=u*Math.cos(h)*s*d,m=l*r*d,_=u*Math.sin(h)*o*d;if(c){const g=Math.cos(c),p=Math.sin(c),b=f*g-m*p,y=f*p+m*g;f=b,m=y}return[t+f,n+m,i+_]}function Eu(e,t,n,i,s,r=.22){const o=e.between(0,Do),a=Math.pow(e.rand(),.35),c=16*Math.pow(Math.sin(o),3)/16,l=(13*Math.cos(o)-5*Math.cos(2*o)-2*Math.cos(3*o)-Math.cos(4*o))/16,h=e.normal(0,r*(1-a*.45));return[t+c*s*a,n+l*s*a,i+h]}function pM(e,t,n,i=.06){const s=e.rand();return[t[0]+(n[0]-t[0])*s+e.normal(0,i),t[1]+(n[1]-t[1])*s+e.normal(0,i),t[2]+(n[2]-t[2])*s+e.normal(0,i)]}function mM(e){const t=e.rand();if(t<.45){const o=e.rand();if(o<.46)for(let m=0;m<5;m++){const[_,g,p]=we(e,1.72,5.55,.05,1.48,1.24,1.22,.07),b=Math.atan2(g-5.55,_-1.72),y=.095*Math.sin(b*7),v=_+Math.cos(b)*y,I=g+Math.sin(b)*y;if(!(p<-.72&&(Math.hypot(v-(1.72+.56),I-5.5)<.17||Math.hypot(v-(1.72-.56),I-5.5)<.17||Math.hypot(v-1.72,I-5.38)<.13)))return[v,I,p,2.88,2.88,2.95,.9]}if(o<.58){const m=e.rand()<.5?-1:1,[_,g,p]=we(e,1.72+m*1.45,5.25,.02,.46,.72,.46,.09,m*.28);return[_,g,p,2.92,2.92,2.98,.9]}if(o<.64){if(e.rand()<.5)return[1.72+(e.rand()<.5?-1:1)*.56+e.normal(0,.03),5.54+e.normal(0,.03),-1.24,4.2,3.8,2.8,.95];const _=e.between(-1,1);return[1.72+_*.22,5.22-Math.abs(_)*.08,-1.25,3.8,1.35,1.45,.94]}if(o<.9){const[m,_,g]=we(e,1.72,3.12,.16,1.24,1.38,1.12,.09);return[m,_,g,2.82,2.84,2.92,.88]}const a=Math.floor(e.rand()*4),c=1.72+(a%2===0?-.68:.68),l=a<2?1.82:3.55,h=a<2?-.45:-.78,[u,d,f]=we(e,c,l,h,.34,.42,.34,.12);return[u,d,f,2.86,2.86,2.94,.88]}if(t<.9){const o=e.rand();if(o<.46)for(let m=0;m<5;m++){const[_,g,p]=we(e,-1.72,5.6,.05,1.52,1.28,1.26,.07);if(!(p<-.72&&(Math.hypot(_-(-1.72+.56),g-5.55)<.17||Math.hypot(_-(-1.72-.56),g-5.55)<.17||Math.hypot(_- -1.72,g-5.42)<.13)))return[_,g,p,3.12,2.28,1.28,.92]}if(o<.6){const m=e.rand()<.5?-1:1,[_,g,p]=we(e,-1.72+m*1.48,5.18,.04,.42,.88,.44,.09,m*.22);return[_,g,p,2.88,1.98,1.05,.93]}if(o<.65)return[-1.72+(e.rand()<.5?-1:1)*.56+e.normal(0,.03),5.58+e.normal(0,.03),-1.26,4.3,3.9,2.6,.95];if(o<.9){const[m,_,g]=we(e,-1.72,3.1,.16,1.32,1.44,1.18,.09);return[m,_,g,3.05,2.2,1.22,.92]}const a=Math.floor(e.rand()*4),c=-1.72+(a%2===0?-.72:.72),l=a<2?1.8:3.55,h=a<2?-.45:-.78,[u,d,f]=we(e,c,l,h,.36,.44,.36,.12);return[u,d,f,2.98,2.12,1.18,.92]}const[n,i,s]=Eu(e,0,7.65,-.25,.98,.2);return[n,i,s,4.15,.92,1.02,.96]}function gM(e){const t=e.rand();if(t<.43){const o=e.rand();if(o<.5)for(let m=0;m<5;m++){const[_,g,p]=we(e,1.72,5.52,0,1.66,1.24,1.32,.075),b=g<5.52?1.06:.96,y=1.72+(_-1.72)*b;if(p<-.78){if(Math.hypot(y-(1.72+.52),g-5.38)<.16||Math.hypot(y-(1.72-.52),g-5.38)<.16)continue;if(Math.hypot((y-(1.72+.98))*.85,g-5.16)<.28||Math.hypot((y-(1.72-.98))*.85,g-5.16)<.28)return[y,g,p,3.85,1.35,1.72,.95]}return[y,g,p,2.9,2.9,2.98,.9]}if(o<.6){const m=e.rand()<.5?-1:1,[_,g,p]=we(e,1.72+m*1.18,6.66,.04,.38,.36,.3,.1);return[_,g,p,.95,.82,1.55,.92]}if(o<.67){const m=e.rand()<.5?-1:1,[_,g,p]=we(e,1.72+m*.26,4.3,-.98,.24,.15,.12,.12,m*.2);return[_,g,p,1.15,.92,1.85,.92]}if(o<.9){const[m,_,g]=we(e,1.72,3.05,.1,1.24,1.38,1.16,.09);return[m,_,g,2.86,2.86,2.94,.89]}const a=Math.floor(e.rand()*4),c=1.72+(a%2===0?-.82:.82),l=a<2?1.82:3.55,h=a<2?-.35:-.68,[u,d,f]=we(e,c,l,h,.32,.36,.32,.12);return[u,d,f,1.02,.88,1.65,.9]}if(t<.86){const o=e.rand();if(o<.5)for(let m=0;m<5;m++){const[_,g,p]=we(e,-1.72,5.52,0,1.66,1.24,1.32,.075),b=g<5.52?1.06:.96,y=-1.72+(_- -1.72)*b;if(p<-.78){if(Math.hypot(y-(-1.72+.52),g-5.38)<.16||Math.hypot(y-(-1.72-.52),g-5.38)<.16)continue;if(Math.hypot((y-(-1.72+.98))*.85,g-5.16)<.28||Math.hypot((y-(-1.72-.98))*.85,g-5.16)<.28)return[y,g,p,3.85,1.32,1.52,.95]}return[y,g,p,2.82,1.68,.92,.93]}if(o<.6){const m=e.rand()<.5?-1:1,[_,g,p]=we(e,-1.72+m*1.18,6.66,.04,.38,.36,.3,.1);return[_,g,p,2.65,1.48,.78,.93]}if(o<.9){const[m,_,g]=we(e,-1.72,3.05,.1,1.26,1.4,1.18,.09);return[m,_,g,2.78,1.62,.88,.93]}const a=Math.floor(e.rand()*4),c=-1.72+(a%2===0?-.82:.82),l=a<2?1.82:3.55,h=a<2?-.35:-.68,[u,d,f]=we(e,c,l,h,.32,.36,.32,.12);return[u,d,f,2.68,1.52,.8,.93]}const[n,i,s]=Eu(e,0,8.1,-.22,1.26,.24);return[n,i,s,4.05,1.18,1.72,.96]}function _M(e){const t=e.rand();if(t<.48){const o=e.rand();if(o<.62)for(let d=0;d<5;d++){const f=e.rand(),m=2.55+f*5.05,_=Math.sin(f*Math.PI),g=1.58*Math.pow(1-f*.48,.85)*Math.pow(_,.52),p=e.between(0,Do),b=g*(.86+.14*e.rand()),y=1.82+b*Math.cos(p),v=b*.62*Math.sin(p);if(v<-.25&&m>5.2&&m<6.4&&(Math.hypot(y-(1.82+.36),m-5.85)<.15||Math.hypot(y-(1.82-.36),m-5.85)<.15))continue;return v>.08||b>g*.88?[y,m,v,.85,2.38,.92,.95]:[y,m,v,1.98,3.15,1.32,.94]}if(o<.82){const[d,f,m]=we(e,1.82,4.18,-.78,.82,.88,.62,.1);return[d,f,m,2.88,1.48,.64,.96]}if(o<.87){if(e.rand()<.4)return[1.82+(e.rand()<.5?-1:1)*.36+e.normal(0,.025),5.88+e.normal(0,.025),-.92,4.3,4.1,3.2,.96];const d=e.between(-.34,.34),f=5.48-.16*(1-(d/.34)**2);return[1.82+d,f,-.95,3.85,2.35,1.15,.95]}const a=e.rand()<.5?-1:1,c=1.82+a*.44;if(e.rand()<.72){const[d,f,m]=pM(e,[c,2.65,-.05],[c+a*.1,1.52,-.18],.13);return[d,f,m,2.55,1.42,.72,.95]}const[l,h,u]=we(e,c+a*.14,1.45,-.35,.22,.16,.32,.14);return[l,h,u,2.62,1.48,.75,.95]}if(t<.93){const o=e.rand();if(o<.28)for(let u=0;u<5;u++){const[d,f,m]=we(e,-1.86,5.75,.05,1.16,1.12,1.15,.09);if(m<-.68){if(Math.hypot(d-(-1.86+.42),f-5.82)<.15||Math.hypot(d-(-1.86-.42),f-5.82)<.15)continue;if(Math.hypot(d- -1.86,f-5.56)<.18)return[d,f,m,3.85,1.55,1.85,.95]}return[d,f,m,3.12,2.74,2.25,.92]}if(o<.62){const u=e.rand()<.5?-1:1,d=e.rand(),f=-1.86+u*(.78+d*.78+Math.sin(d*Math.PI)*.16),m=6.72-d*3.15,_=.05-Math.sin(d*Math.PI)*.18,g=.26+.24*Math.sin(d*Math.PI*.85),p=.22+.14*Math.sin(d*Math.PI),b=e.between(0,Do);return[f+Math.cos(b)*g,m+e.normal(0,.08),_+Math.sin(b)*p,3.05,2.62,2.12,.93]}if(o<.88){const[u,d,f]=we(e,-1.86,3.28,.18,1.32,1.56,1.24,.1);return[u,d,f,3.1,2.7,2.2,.92]}const a=e.rand()<.5?-1:1,[c,l,h]=we(e,-1.86+a*.78,1.92,-.78,.44,.36,.58,.12);return[c,l,h,3.18,2.78,2.28,.92]}const[n,i,s]=Eu(e,0,8.25,-.2,.78,.16);return[n,i,s,4.05,2.85,1.25,.95]}function vM(e,t){const n=new Float32Array(t*3),i=new Float32Array(t*4),s=e==="cat"?"jellycat":e,r={puppy:202711,bears:202712,jellycat:202713},o=new fM(r[s]||202799),a=s==="puppy"?mM:s==="bears"?gM:_M;for(let c=0;c<t;c++){const[l,h,u,d,f,m,_]=a(o),g=c*3;n[g]=l,n[g+1]=h,n[g+2]=u;const p=c*4;i[p]=d,i[p+1]=f,i[p+2]=m,i[p+3]=_}return{positions:n,colors:i}}const an=Math.PI*2,Uo=9.5,Ds=.88,yM=4.85,wu=3.72,gr=512,cl=["M -30 -42 C -13 -62 31 -57 28 -31 C 27 -15 12 -7 -7 -5 C 15 -8 37 1 35 24 C 32 53 -9 60 -33 41","M -34 -32 C -26 -58 27 -62 33 -33 C 39 -10 -3 9 -31 48 Q -2 43 34 48","M -21 -25 Q -4 -34 8 -52 Q 3 -3 4 47"],$a=(e,t,n)=>Math.max(t,Math.min(n,e)),dn=e=>{const t=$a(e,0,1);return t*t*(3-2*t)};function xM(){const e=new Float32Array(gr*cl.length*4),t=document.createElementNS("http://www.w3.org/2000/svg","path");cl.forEach((i,s)=>{t.setAttribute("d",i);const r=t.getTotalLength();for(let o=0;o<gr;o++){const a=t.getPointAtLength(r*o/(gr-1)),c=(s*gr+o)*4;e[c]=a.x*.01,e[c+1]=-a.y*.01}});const n=new hM(e,gr,cl.length,zn,ui);return n.needsUpdate=!0,n}class ll{constructor(t=2026){this.s=t|0||1}rand(){let t=this.s;return t^=t<<13,t^=t>>>17,t^=t<<5,this.s=t,(t>>>0)/4294967296}between(t,n){return t+(n-t)*this.rand()}int(t){return Math.floor(this.rand()*t)}normal(t=0,n=1){const i=Math.max(1e-7,this.rand()),s=this.rand();return t+n*Math.sqrt(-2*Math.log(i))*Math.cos(an*s)}pick(t,n){if(!n)return t[this.int(t.length)];let i=this.rand();for(let s=0;s<t.length;s++)if(i-=n[s],i<=0)return t[s];return t[t.length-1]}}function $n(e,t=0){const n=Math.max(0,1-e),i=wu*Math.pow(n,.9),s=an*yM*e+.35+t,r=Ds+(Uo-Ds)*e;return[i,s,r]}function Ha(e){const t=Math.max(0,1-e),n=.32+.095*Math.pow(Math.sin(e*an*2.4+.6),2);return Math.min(n*Math.sqrt(t),.72*(Uo-Ds)/.9*t)}const Cs=1600,lr=(()=>{const e=new Float64Array(Cs+1),[t,n,i]=$n(0);let s=[t*Math.cos(n),i,t*Math.sin(n)],r=0;for(let o=1;o<=Cs;o++){const[a,c,l]=$n(o/Cs),h=[a*Math.cos(c),l,a*Math.sin(c)];r+=Math.hypot(h[0]-s[0],h[1]-s[1],h[2]-s[2]),e[o]=r,s=h}return e})();function ba(e,t=0,n=1){let i=Math.max(0,Math.floor(t*Cs)),s=Math.min(Cs,Math.ceil(n*Cs));const r=e.between(lr[i],lr[s]);for(;i+1<s;){const a=i+s>>1;lr[a]<r?i=a:s=a}const o=Math.max(1e-9,lr[s]-lr[i]);return $a((i+(r-lr[i])/o)/Cs,t,n)}const MM=`
uniform float u_time;
uniform float u_pixelScale;
uniform float u_sizeBoost;
uniform float u_scatter;
uniform float u_scatterTwist;
uniform float u_sculptureMorph;
uniform float u_sculptureSpinMix;
uniform float u_countdown;
uniform float u_countdownRestore;
uniform bool u_treeVisible;
uniform highp sampler2D u_digits;
uniform float u_intro;
uniform vec3 u_palette[5];
uniform vec3 u_skyAtmo;
uniform vec3 u_pulseOrigin;
uniform float u_pulseAge;
uniform float u_pulseStrength;

attribute vec3 aTargetPos;
attribute vec4 aCustomColor;
attribute vec4 aTargetColor;
attribute vec3 aScatterPos;
attribute vec3 aColorSpec; // x: 主色调索引(0..4), y: 亮度增益, z: 辅助色混合权重
attribute float aSize;
attribute float aPhase;
attribute float aKind;
attribute float aSpeed;

out vec3 v_color;
out float v_phase;
out float v_speed;
out float v_rippleBoost;
flat out int v_kind;

vec2 rot2(vec2 v, float a) {
  float c = cos(a);
  float s = sin(a);
  return mat2(c, -s, s, c) * v;
}

vec3 resolveRoleColor(float role, float secondaryBlend, float yPos) {
  int idx = int(clamp(floor(role + 0.5), 0.0, 4.0));
  vec3 c0 = u_palette[0];
  vec3 base = c0;
  if (idx == 1) base = u_palette[1];
  else if (idx == 2) base = u_palette[2];
  else if (idx == 3) base = u_palette[3];
  else if (idx == 4) base = u_palette[4];

  base = mix(base, c0, secondaryBlend * 0.45);
  float crown = smoothstep(7.4, 9.4, yPos);
  return mix(base, c0 * 1.18 + vec3(0.25, 0.16, 0.04), crown * 0.36);
}

void main() {
  int kind = int(aKind + 0.5);
  bool treeBody = kind == 1 || kind == 2 || kind == 3 || kind == 8 || kind == 11
    || (kind == 10 && position.y >= 0.4);
  if (!u_treeVisible && (treeBody || kind == 6)) {
    gl_Position = vec4(2.0, 2.0, 2.0, 1.0);
    gl_PointSize = 0.0;
    return;
  }
  vec3 pTree = position;
  vec4 customCol = aCustomColor;
  float morphSwirlBoost = 0.0;

  if (treeBody && u_sculptureMorph > 0.0001) {
    float sm = smoothstep(0.0, 1.0, u_sculptureMorph);
    pTree = mix(position, aTargetPos, sm);
    float swirl = sin(sm * 3.14159265) * 2.15;
    float radial = clamp(length(pTree.xz) * 0.22, 0.25, 1.35);
    pTree.xz = rot2(pTree.xz, swirl * radial);
    pTree.y += sin(sm * 3.14159265 + aPhase) * 0.32;
    customCol = mix(aCustomColor, aTargetColor, sm);
    morphSwirlBoost = sin(sm * 3.14159265) * 0.85;
  }

  // 1. 树体/萌宠雕像模式动态（Y-up）
  if (kind == 5 || kind == 12) {
    pTree.y = mod(position.y - u_time * aSpeed + 38.0, 29.0) - 4.0;
    pTree.x += sin(u_time * 0.39 + aPhase) * 0.85;
    pTree.z += cos(u_time * 0.28 + aPhase * 0.81) * 0.48;
  } else if (kind == 1 || kind == 2 || kind == 3 || kind == 7 || kind == 8 || kind == 10 || kind == 11) {
    float treeSpin = u_time * ((position.y < 0.40) ? 0.014 : 0.065);
    float mascotSway = sin(u_time * 0.72) * 0.16;
    float spin = treeBody ? mix(treeSpin, mascotSway, u_sculptureSpinMix) : treeSpin;
    pTree.xz = rot2(pTree.xz, spin);
    float taper = clamp((9.50 - pTree.y) / 2.5, 0.0, 1.0);
    pTree.xz += 0.012 * taper * vec2(sin(u_time * 1.2 + aPhase), cos(u_time * 1.1 + aPhase));
    if (treeBody && u_sculptureSpinMix > 0.01) {
      pTree.y += sin(u_time * 1.9) * 0.11 * u_sculptureSpinMix;
    }
  } else if (kind == 0 || kind == 13 || kind == 14) {
    pTree.xz = rot2(pTree.xz, u_time * 0.014);
    if (kind == 14) {
      pTree.y += 0.13 * sin(u_time * aSpeed + aPhase);
      pTree.xz += 0.18 * vec2(sin(u_time * 0.19 + aPhase), cos(u_time * 0.17 + aPhase));
    }
  }

  // 2. 开场自底向上螺旋生长动画
  float introFade = 1.0;
  float introLead = 0.0;
  float introScale = 1.0;

  if (u_intro < 0.999) {
    if (kind == 4 || kind == 5 || kind == 12) {
      introFade = smoothstep(0.0, 0.22, u_intro);
    } else if (kind == 0 || kind == 6 || kind == 7 || kind == 13 || kind == 14) {
      float floorP = smoothstep(0.0, 0.38, u_intro);
      if (floorP <= 0.001) {
        gl_Position = vec4(2.0, 2.0, 2.0, 1.0);
        gl_PointSize = 0.0;
        return;
      }
      pTree.xz = rot2(pTree.xz * mix(0.06, 1.0, floorP), (1.0 - floorP) * 2.1);
      introFade = floorP;
      introScale = mix(0.45, 1.0, floorP);
    } else {
      float h = clamp((position.y - 0.5) / 9.2, 0.0, 1.0);
      float front = smoothstep(0.14, 0.78, u_intro);
      float appear = smoothstep(h - 0.07, h + 0.06, front * 1.07);
      if (appear <= 0.001) {
        gl_Position = vec4(2.0, 2.0, 2.0, 1.0);
        gl_PointSize = 0.0;
        return;
      }
      pTree.xz = rot2(pTree.xz * mix(1.42, 1.0, appear), (1.0 - appear) * 1.9);
      pTree.y -= (1.0 - appear) * 0.35;
      introFade = appear;
      introScale = mix(0.35, 1.0, appear);
      introLead = sin(appear * 3.14159265) * 1.35 * (1.0 - smoothstep(0.76, 0.92, u_intro));
    }
  }

  // 仅树身粒子重组。数字随相机朝向排列，保留薄薄一层景深。
  float digitAmount = 0.0;
  float sparkle = 0.0;
  if (u_countdown >= 0.0 && treeBody) {
    float phase = min(u_countdown, 2.999);
    int digit = int(phase);
    float seed = fract(aPhase * 19.431 + aSpeed * 0.391);
    int sampleId = int(seed * ${gr}.0);
    sparkle = fract(aPhase * 37.127 + aSpeed * 5.391);
    float delay = 0.12 * sparkle;
    float fly = smoothstep(delay, delay + 0.56, fract(phase));
    vec2 stroke = texelFetch(u_digits, ivec2(sampleId, digit), 0).rg;
    if (digit > 0) {
      vec2 previous = texelFetch(u_digits, ivec2(sampleId, digit - 1), 0).rg;
      stroke = mix(previous, stroke, fly);
    }

    float aspect = projectionMatrix[1][1] / projectionMatrix[0][0];
    float scale = mix(5.55, 6.9, smoothstep(0.5, 1.3, aspect));
    float spreadRadius = 0.069 * sqrt(fract(aPhase * 77.75 + aSpeed * 56.33));
    vec2 spread = vec2(cos(aPhase * 12.4), sin(aPhase * 12.4)) * spreadRadius;
    vec3 target = vec3((stroke + spread) * scale, (seed - 0.5) * 0.7);
    target += vec3(cos(aPhase), sin(aPhase * 2.7), sin(aPhase * 1.8)) * sin(fly * 3.14159265) * 0.48;
    vec3 digitPos = vec3(0.0, 5.43, 0.0) + transpose(mat3(modelViewMatrix)) * target;
    digitAmount = (digit == 0 ? fly : 1.0) * (1.0 - u_countdownRestore);
    pTree = mix(pTree, digitPos, digitAmount);
  }

  // 3. 树 <-> 星云 平滑变形（u_scatter <= 0.001 时直接走快速路径跳过星云运算）
  vec3 p = pTree;
  float morph = 0.0;
  if (u_scatter > 0.001) {
    morph = smoothstep(0.0, 1.0, u_scatter);
    if (kind != 4 && kind != 5 && kind != 12) {
      // 星云散开态只保留 75% 粒子，兼顾通透美感与高帧率
      float scatterHash = fract(aPhase * 13.719 + float(kind) * 0.173);
      if (scatterHash > 0.75) {
        float keepFade = 1.0 - smoothstep(0.08, 0.55, morph);
        if (keepFade <= 0.001) {
          gl_Position = vec4(2.0, 2.0, 2.0, 1.0);
          gl_PointSize = 0.0;
          return;
        }
        introFade *= keepFade;
        introScale *= mix(0.3, 1.0, keepFade);
      }
    }
    vec3 pScatter = aScatterPos;
    if (kind != 4 && kind != 5 && kind != 12) {
      float sSpin = u_time * 0.025 + aSpeed * 0.02;
      pScatter.xz = rot2(pScatter.xz, sSpin);
      pScatter.y += 0.18 * sin(u_time * 0.7 + aPhase);
    } else if (kind == 5 || kind == 12) {
      pScatter.y = pTree.y;
      pScatter.xz = pTree.xz;
    }
    p = mix(pTree, pScatter, morph);
    if (kind != 4 && kind != 5 && kind != 12) {
      float swirl = sin(morph * 3.14159265) * u_scatterTwist;
      float radialAtten = clamp(length(p.xz) * 0.16, 0.15, 1.45);
      p.xz = rot2(p.xz, swirl * radialAtten);
    }
  }

  // 4. 点击 / 捏合触发的 3D 星光脉冲波纹
  v_rippleBoost = introLead + morphSwirlBoost;
  if (u_pulseStrength > 0.001 && kind != 4 && kind != 5 && kind != 12) {
    vec3 diff = p - u_pulseOrigin;
    float dist = length(diff);
    float waveRadius = u_pulseAge * 13.0;
    float band = exp(-pow((dist - waveRadius) * 0.72, 2.0));
    float env = exp(-u_pulseAge * 1.45) * u_pulseStrength;
    float wave = band * env;
    vec3 pushDir = dist > 0.001 ? diff / dist : vec3(0.0, 1.0, 0.0);
    p += pushDir * wave * 0.36;
    v_rippleBoost += wave * 1.55;
  }

  // 4b. 丝带粒子同步流光脉冲
  if ((kind == 1 || kind == 2) && u_intro > 0.85 && morph < 0.85) {
    float hNorm = clamp((pTree.y - 0.55) / 9.2, 0.0, 1.0);
    float c1 = fract(u_time * 0.155);
    float c2 = fract(u_time * 0.155 + 0.5);
    float d1 = hNorm - c1;
    if (d1 > 0.5) d1 -= 1.0; else if (d1 < -0.5) d1 += 1.0;
    float d2 = hNorm - c2;
    if (d2 > 0.5) d2 -= 1.0; else if (d2 < -0.5) d2 += 1.0;
    float w1 = exp(-pow(d1 * (d1 > 0.0 ? 28.0 : 10.5), 2.0));
    float w2 = exp(-pow(d2 * (d2 > 0.0 ? 28.0 : 10.5), 2.0)) * 0.65;
    float cometBoost = (w1 + w2) * smoothstep(0.85, 1.0, u_intro) * (1.0 - smoothstep(0.15, 0.85, morph));
    v_rippleBoost += cometBoost * (kind == 2 ? 0.92 : 0.52);
  }

  vec4 mvPos = modelViewMatrix * vec4(p, 1.0);
  vec4 clip = projectionMatrix * mvPos;
  gl_Position = clip;

  float sz = aSize * u_pixelScale * u_sizeBoost * introScale / max(clip.w, 0.1);
  if (kind == 6) sz *= 1.0 + 0.11 * sin(u_time * 3.4 + aPhase);
  else if (kind == 0) sz *= 1.36;
  else if (kind == 13) sz *= 1.15;
  else if (kind == 1) sz *= 1.12;
  else if (kind == 5) sz *= 1.25;

  if (v_rippleBoost > 0.01) sz *= 1.0 + min(0.55, v_rippleBoost * 0.30);

  float maxSize = (kind == 6) ? 96.0
    : ((kind == 12) ? 52.0
    : ((kind == 5) ? 16.0
    : ((kind == 13) ? 10.0
    : ((kind == 11 || kind == 10) ? 24.0
    : ((kind == 4 || kind == 7) ? 9.0 : 12.0)))));
  gl_PointSize = clamp(sz, 1.5, maxSize);

  vec3 roleCol = resolveRoleColor(aColorSpec.x, aColorSpec.z, p.y);
  vec3 col = mix(roleCol, customCol.rgb, clamp(customCol.a, 0.0, 1.0)) * aColorSpec.y * introFade;

  // 利用 modelViewMatrix 第 2 列 + 第 4 列直接求轴心 clip.w，避免额外矩阵乘法
  vec4 axisClip = projectionMatrix * vec4(modelViewMatrix[3].xyz + modelViewMatrix[1].xyz * p.y, 1.0);
  float facing = clamp((axisClip.w - clip.w) / max(length(p.xz), 0.05), -1.0, 1.0);

  if (kind == 1 || kind == 2 || kind == 8) {
    col *= mix(0.48 + 0.52 * smoothstep(-0.65, 0.65, facing), 1.0, morph * 0.65);
  } else if (kind == 3 || kind == 11) {
    col *= mix(0.78 + 0.22 * smoothstep(-0.65, 0.65, facing), 1.0, morph * 0.65);
  }

  // 大气透视：远端粒子略暗并向主题夜空色调融合，增强空间纵深感
  if (kind != 4 && kind != 6) {
    float depthNorm = clamp((clip.w - 8.0) / 28.0, 0.0, 1.0);
    float depthAtten = mix(1.12, 0.72, depthNorm);
    float luma = dot(col, vec3(0.299, 0.587, 0.114));
    vec3 atmoTint = vec3(luma) * 0.82 + u_skyAtmo * 14.0;
    col = mix(col, atmoTint, depthNorm * 0.22) * depthAtten;
  }

  // 保留树脚内六圈光纹，外盘和画面底缘的星尘柔和渐暗。
  if (kind == 0 || kind == 13 || kind == 14 || kind == 7 || (kind == 10 && position.y < 0.4)) {
    float outer = smoothstep(6.8, 13.0, length(position.xz));
    float foreground = smoothstep(0.35, 1.0, -clip.y / max(clip.w, 0.1));
    col *= 1.0 - outer * (0.32 + 0.14 * foreground) * (1.0 - morph);
  }
  float digitLight = digitAmount * (1.0 - morph);
  if (digitLight > 0.0) {
    float glint = pow(sparkle, 8.0);
    vec3 gold = vec3(1.0, 0.81, 0.49);
    col = mix(col, gold * (0.18 + 3.0 * glint), digitLight);
    float digitSize = mix(2.25, 6.7, glint) * clamp(u_pixelScale / 850.0, 0.92, 1.40);
    gl_PointSize = mix(gl_PointSize, digitSize, digitLight);
    v_rippleBoost *= 1.0 - digitLight;
  }
  v_color = col;
  v_phase = aPhase;
  v_speed = aSpeed;
  v_kind = digitLight > 0.5 ? 1 : kind;
}
`,SM=`
uniform float u_time;
uniform float u_densityNormalizer;
uniform vec3 u_starCore;

in vec3 v_color;
in float v_phase;
in float v_speed;
in float v_rippleBoost;
flat in int v_kind;

out vec4 fragColor;

void main() {
  vec2 p = gl_PointCoord * 2.0 - 1.0;
  float rr = dot(p, p);
  if (rr > 1.0) discard;

  float glow = 0.0;
  float gain = 0.46;
  float pulse = 0.84 + 0.16 * sin(u_time * (1.5 + v_speed) + v_phase * 7.2);

  // 高占比圆点粒子的快速合并路径（避免深层分支发散）
  if (v_kind <= 3 || v_kind == 8 || v_kind == 13 || v_kind == 14) {
    float expK = (v_kind == 2) ? 18.0 : ((v_kind == 0) ? 15.0 : 13.0);
    float haloK = (v_kind == 8) ? 0.045 : ((v_kind == 1) ? 0.035 : 0.018);
    glow = 0.92 * exp(-rr * expK) + haloK * exp(-rr * 2.8);
    if (v_kind == 1) gain = 0.34;
    else if (v_kind == 2) gain = 0.38;
    else if (v_kind == 3) gain = 0.42;
    else if (v_kind == 8) gain = 0.33;
    else if (v_kind == 13) gain = 0.72;
    else if (v_kind == 14) gain = 0.76;
  } else if (v_kind == 4) {
    glow = 0.90 * exp(-rr * 12.0) + 0.018 * exp(-rr * 3.0);
    pulse = 0.70 + 0.30 * pow(0.5 + 0.5 * sin(u_time * 2.3 + v_phase * 6.8), 3.0);
    gain = 1.05;
  } else if (v_kind == 5) {
    float a = v_phase * 1.9;
    vec2 q = mat2(cos(a), -sin(a), sin(a), cos(a)) * p;
    float diamond = 1.0 - smoothstep(0.32, 0.63, abs(q.x) + 0.80 * abs(q.y));
    float shape = fract(v_phase * 3.34) > 0.82 ? diamond : exp(-rr * 9.0);
    glow = 0.60 * exp(-rr * 10.0) + 0.18 * shape;
    gain = 0.58;
  } else if (v_kind == 7 || v_kind == 10) {
    float sharp = (v_kind == 10) ? 30.0 : 24.0;
    float crossRay = exp(-abs(p.x) * sharp) * exp(-abs(p.y) * 2.6)
                   + exp(-abs(p.y) * sharp) * exp(-abs(p.x) * 2.6);
    glow = 1.05 * exp(-rr * (v_kind == 10 ? 35.0 : 25.0)) + (v_kind == 10 ? 0.20 : 0.075) * crossRay;
    if (v_kind == 10) {
      pulse = 0.35 + 0.65 * pow(0.5 + 0.5 * sin(u_time * (1.4 + v_speed) + v_phase), 5.0);
      gain = 1.12;
    } else {
      gain = 0.88;
    }
  } else if (v_kind == 11) {
    glow = 0.95 * exp(-rr * 9.0) + 0.07 * exp(-rr * 2.7);
    pulse = 0.80 + 0.20 * sin(u_time * (1.1 + v_speed) + v_phase);
    gain = 0.80;
  } else if (v_kind == 12) {
    glow = 0.25 * (1.0 - smoothstep(0.55, 1.0, sqrt(rr))) + 0.18 * exp(-rr * 3.0);
    pulse = 0.95 + 0.05 * sin(u_time * 1.3 + v_phase);
    gain = 0.45;
  } else {
    glow = 0.95 * exp(-rr * 7.0) + 0.025 * exp(-rr * 2.0);
    pulse = 0.95 + 0.05 * sin(u_time * 1.3 + v_phase);
    gain = 0.75;
  }

  vec3 emission = v_color * glow;
  if (v_kind == 11) {
    emission += vec3(1.0, 0.94, 0.95) * 0.50 * exp(-rr * 40.0);
  }
  if (v_rippleBoost > 0.01) {
    emission += (u_starCore * 0.12 + v_color * 0.72) * glow * v_rippleBoost;
  }

  float normalization = (v_kind == 6) ? 1.0 : u_densityNormalizer;
  fragColor = vec4(emission * pulse * gain * normalization, 1.0);
}
`,So=[[0,1],[.27038122,.37214782],[.95105652,.30901699],[.43748599,-.14214782],[.58778525,-.80901699],[0,-.46],[-.58778525,-.80901699],[-.43748599,-.14214782],[-.95105652,.30901699],[-.27038122,.37214782]],fm=5.1,Ka=2.15,Nh=.83,pm=224,Nf=`
uniform float u_time;
uniform float u_pixelScale;
uniform float u_scatter;
uniform float u_intro;
uniform float u_countdownVisibility;

out float v_flash;

void main() {
  float morph = smoothstep(0.0, 1.0, u_scatter);
  vec3 p = mix(position, vec3(0.0, ${fm}, 0.0), morph);

  float starP = smoothstep(0.70, 0.92, u_intro) * u_countdownVisibility;
  v_flash = starP;
  if (starP <= 0.001) {
    gl_Position = vec4(2.0, 2.0, 2.0, 1.0);
    gl_PointSize = 0.0;
    return;
  }

  float pop = starP * (1.0 + 0.34 * sin(starP * 3.14159265));
  vec4 clip = projectionMatrix * modelViewMatrix * vec4(p, 1.0);
  gl_Position = clip;
  float sz = 1.62 * ${Ka} * u_pixelScale * pop / max(clip.w, 0.1);
  gl_PointSize = clamp(sz, 2.0, ${pm}.0);
}
`,Bf=`
uniform float u_time;
uniform vec3 u_starBody;
uniform vec3 u_starCore;
uniform bool u_depthOnly;

in float v_flash;
out vec4 fragColor;

float star5_sdf(vec2 p) {
  const vec2 v[10] = vec2[10](
    ${So.map(([e,t])=>`vec2(${e.toFixed(8)}, ${t.toFixed(8)})`).join(`,
    `)}
  );
  p /= ${Nh};
  float d2 = 100.0;
  bool inside = false;
  for (int i = 0; i < 10; ++i) {
    vec2 a = v[i];
    vec2 b = v[(i + 1) % 10];
    vec2 e = b - a;
    vec2 w = p - a;
    vec2 nearest = w - e * clamp(dot(w, e) / dot(e, e), 0.0, 1.0);
    d2 = min(d2, dot(nearest, nearest));
    if ((a.y > p.y) != (b.y > p.y)) {
      float crossingX = a.x + (p.y - a.y) * (b.x - a.x) / (b.y - a.y);
      if (p.x < crossingX) inside = !inside;
    }
  }
  return ${Nh} * sqrt(d2) * (inside ? -1.0 : 1.0);
}

void main() {
  if (v_flash <= 0.001) discard;
  vec2 pointCoord = gl_PointCoord * 2.0 - 1.0;
  vec2 p = vec2(pointCoord.x, -pointCoord.y) * ${Ka};
  float sd = star5_sdf(p) - 0.006;
  if (u_depthOnly) {
    if (sd > 0.0) discard;
    fragColor = vec4(0.0);
    return;
  }
  float aa = max(fwidth(sd), 0.006);
  float coverage = 1.0 - smoothstep(-aa, aa, sd);
  float center = exp(-dot(p, p) * 6.0);
  vec3 body = mix(u_starBody, u_starCore, center) * coverage;

  float r = length(p);
  float ang = atan(p.y, p.x);
  float raysPrimary = pow(abs(cos((ang - u_time * 0.12) * 2.0)), 18.0) * exp(-r * 1.45);
  float raysSecondary = pow(abs(cos((ang + u_time * 0.08 + 0.785398) * 2.0)), 26.0) * exp(-r * 1.95) * 0.58;
  float flare = exp(-abs(p.y) * 22.0) * exp(-abs(p.x) * 1.35) * (0.28 + 0.06 * sin(u_time * 2.3));
  float edgeFade = (1.0 - smoothstep(1.60, 2.10, r)) * (1.0 - smoothstep(1.70, 2.10, abs(p.x)));

  float halo = exp(-max(sd, 0.0) * 7.0) * (1.0 - coverage) * 0.34;
  vec3 glow = (u_starBody * 0.36 + vec3(0.14)) * halo;
  glow += (u_starCore * 0.11) * exp(-dot(p, p) * 3.0) * (1.0 - coverage);
  glow += (u_starBody * 0.24 + u_starCore * 0.08) * (raysPrimary + raysSecondary);
  glow += (u_starCore * 0.14 + u_starBody * 0.22) * flare;
  glow *= edgeFade;
  float pulse = (0.96 + 0.04 * sin(u_time * 1.7)) * v_flash;
  fragColor = vec4((body + glow) * pulse, 1.0);
}
`,bM=`
uniform float u_time;
uniform float u_pixelScale;
uniform float u_intro;

attribute float aSize;
attribute float aPhase;
attribute float aSpeed;
attribute float aSpin;

uniform float u_scatter;
out vec2 v_lightDir;
out float v_warmth;
out float v_defocus;
out float v_rot;
out float v_alpha;
out float v_phase;

void main() {
  vec3 p = position;
  float drift = u_time * 0.24 + sin(u_time * 0.19) * 0.7;
  p.y = mod(position.y - u_time * aSpeed + 30.0, 24.0) - 2.5;
  p.x = mod(position.x + drift * (0.6 + aSpeed * 0.3) + sin(u_time * 0.48 + aPhase) * 1.15 + 14.0, 28.0) - 14.0;
  p.z = position.z + cos(u_time * 0.36 + aPhase * 0.7) * 0.85;

  vec4 clip = projectionMatrix * modelViewMatrix * vec4(p, 1.0);
  gl_Position = clip;

  // 树冠近似为锥面，用相机空间的方向照亮面向树的一侧。
  float treeY = clamp(p.y, ${Ds}, ${Uo});
  float radius = ${wu} * (1.0 - (treeY - ${Ds}) / (${Uo} - ${Ds}));
  float gap = length(vec2(max(length(p.xz) - radius, 0.0), p.y - treeY));
  v_warmth = (1.0 - smoothstep(0.5, 7.0, gap)) * (1.0 - u_scatter)
    * smoothstep(0.4, 0.86, u_intro);
  vec3 toTree = mat3(modelViewMatrix) * (vec3(0.0, treeY, 0.0) - p);
  v_lightDir = toTree.xy / max(length(toTree.xy), 0.5);
  v_defocus = 1.0 - smoothstep(8.0, 13.0, clip.w);

  float wrapFade = smoothstep(-2.3, 0.4, p.y)
    * (1.0 - smoothstep(18.5, 21.3, p.y))
    * smoothstep(3.5, 7.5, clip.w);
  float introFade = smoothstep(0.18, 0.55, u_intro);
  v_alpha = wrapFade * introFade * (1.0 - smoothstep(12.5, 14.0, abs(p.x)));
  v_rot = aPhase + u_time * aSpin;
  v_phase = aPhase;

  gl_PointSize = clamp(aSize / max(clip.w, 0.1), 0.016, 0.078) * u_pixelScale;
}
`,EM=`
uniform float u_time;
uniform vec3 u_tint;

in vec2 v_lightDir;
in float v_warmth;
in float v_defocus;
in float v_rot;
in float v_alpha;
in float v_phase;
out vec4 fragColor;

float sdSeg(vec2 p, vec2 a, vec2 b) {
  vec2 pa = p - a;
  vec2 ba = b - a;
  float h = clamp(dot(pa, ba) / dot(ba, ba), 0.0, 1.0);
  return length(pa - ba * h);
}

float snowflakeCrystal(vec2 q) {
  float r = length(q);
  float a = atan(q.y, q.x);
  const float SECTOR = 1.04719755;
  a = abs(mod(a + 0.5 * SECTOR, SECTOR) - 0.5 * SECTOR);
  vec2 w = r * vec2(cos(a), sin(a));

  // 同一片雪花的六条主轴共享分枝比例，枝梢逐渐收细。
  float growth = 0.5 + 0.5 * cos(v_phase * 3.0);
  vec2 branch = vec2(0.5, 0.8660254);
  vec2 base = vec2(0.34 + 0.06 * growth, 0.0);
  vec2 fork = base + branch * (0.14 + 0.035 * growth);
  float d = sdSeg(w, vec2(0.0), vec2(0.87, 0.0)) - mix(0.045, 0.016, r);
  d = min(d, sdSeg(w, vec2(0.17, 0.0), vec2(0.1275, 0.0736)) - 0.019);
  d = min(d, sdSeg(w, base, base + branch * (0.23 + 0.07 * growth)) - 0.024);
  d = min(d, sdSeg(w, fork, fork + vec2(0.10, 0.0)) - 0.013);
  d = min(d, sdSeg(w, vec2(0.58, 0.0), vec2(0.58, 0.0) + branch * (0.23 - 0.06 * growth)) - 0.021);
  d = min(d, sdSeg(w, vec2(0.73, 0.0), vec2(0.79, 0.104)) - 0.016);
  return d;
}

void main() {
  if (v_alpha <= 0.005) discard;
  vec2 uv = gl_PointCoord * 2.0 - 1.0;
  float r = length(uv);
  if (r > 1.0) discard;

  float c = cos(v_rot);
  float s = sin(v_rot);
  // 冰晶随风轻轻倾斜，反光沿晶面移动。
  float tilt = sin(v_phase + u_time * (0.58 + 0.15 * cos(v_phase)));
  vec2 q = mat2(c, -s, s, c) * uv;
  q.x /= 1.0 - 0.29 * tilt * tilt;

  float d = snowflakeCrystal(q);
  float aa = 0.65 * length(dFdx(q)) + 0.054 * v_defocus;
  float crystal = 1.0 - smoothstep(-aa, aa, d);
  float glint = 1.0 - smoothstep(0.0, 0.30, abs(dot(uv, vec2(0.8, -0.6)) - tilt));
  float halo = exp(-max(d, 0.0) * 21.0) * 0.12;
  float mask = 1.0 - smoothstep(0.90, 1.0, r);
  vec3 frost = mix(vec3(0.82, 0.93, 1.0), u_tint, 0.12);
  float facing = dot(vec2(uv.x, -uv.y), v_lightDir);
  float warm = v_warmth * smoothstep(-0.48, 0.52, facing);
  vec3 ice = mix(frost, vec3(1.0, 0.78, 0.43), warm);
  vec3 light = ice * (crystal * (0.55 + 0.30 * warm) + halo) + vec3(0.30 * crystal * glint);
  fragColor = vec4(light * mask * v_alpha * (1.0 - 0.24 * v_defocus), 1.0);
}
`;class wM{constructor(t){this.particleCount=0,this.group=new Zn,this.geometry=new Be,this.uniforms={u_time:{value:0},u_pixelScale:{value:500},u_sizeBoost:{value:1.14},u_densityNormalizer:{value:1.45},u_scatter:{value:0},u_scatterTwist:{value:1.35},u_sculptureMorph:{value:0},u_sculptureSpinMix:{value:0},u_countdown:{value:-1},u_countdownRestore:{value:0},u_treeVisible:{value:!0},u_digits:{value:null},u_intro:{value:0},u_palette:{value:t.palette.map(u=>new U(u[0],u[1],u[2]))},u_skyAtmo:{value:new U(...t.skyGlow)},u_starCore:{value:new U(...t.starCore)},u_pulseOrigin:{value:new U(0,4.6,0)},u_pulseAge:{value:10},u_pulseStrength:{value:0}},this.material=new Re({glslVersion:Ui,uniforms:this.uniforms,vertexShader:MM,fragmentShader:SM,transparent:!0,depthWrite:!1,depthTest:!1,blending:fi}),this.points=new As(this.geometry,this.material),this.points.frustumCulled=!1,this.starGeometry=new Be,this.starGeometry.setAttribute("position",new ve([0,9.93,0],3)),this.starUniforms={u_time:{value:0},u_pixelScale:{value:500},u_scatter:{value:0},u_intro:{value:0},u_countdownVisibility:{value:1},u_starBody:{value:new U(...t.starBody)},u_starCore:{value:new U(...t.starCore)},u_depthOnly:{value:!1}},this.starMaterial=new Re({glslVersion:Ui,uniforms:this.starUniforms,vertexShader:Nf,fragmentShader:Bf,transparent:!0,depthWrite:!1,depthTest:!1,blending:fi}),this.starPoints=new As(this.starGeometry,this.starMaterial),this.starPoints.frustumCulled=!1,this._starHitPoint=new U,this.starDepthPoints=new As(this.starGeometry,new Re({glslVersion:Ui,uniforms:{...this.starUniforms,u_depthOnly:{value:!0}},vertexShader:Nf,fragmentShader:Bf,colorWrite:!1,depthWrite:!0})),this.starDepthPoints.frustumCulled=!1;const n=new ll(992026),i=19,s=new Float32Array(i*3),r=new Float32Array(i),o=new Float32Array(i),a=new Float32Array(i),c=new Float32Array(i);for(let u=0;u<i;u++)s[u*3]=n.between(-13.5,13.5),s[u*3+1]=n.between(-2,21.5),s[u*3+2]=n.between(-7,10.5),r[u]=n.between(.76,1.4),o[u]=n.between(0,an),a[u]=n.between(.52,.98),c[u]=(n.rand()<.5?-1:1)*n.between(.16,.4);this.bigSnowGeometry=new Be,this.bigSnowGeometry.setAttribute("position",new se(s,3)),this.bigSnowGeometry.setAttribute("aSize",new se(r,1)),this.bigSnowGeometry.setAttribute("aPhase",new se(o,1)),this.bigSnowGeometry.setAttribute("aSpeed",new se(a,1)),this.bigSnowGeometry.setAttribute("aSpin",new se(c,1));const l=t.palette[2],h=Math.max(1,l[0],l[1],l[2]);this.bigSnowUniforms={u_scatter:this.uniforms.u_scatter,u_time:{value:0},u_pixelScale:{value:500},u_intro:{value:0},u_tint:{value:new U(l[0]/h,l[1]/h,l[2]/h)}},this.bigSnowMaterial=new Re({glslVersion:Ui,uniforms:this.bigSnowUniforms,vertexShader:bM,fragmentShader:EM,transparent:!0,depthWrite:!1,depthTest:!1,blending:fi}),this.bigSnowPoints=new As(this.bigSnowGeometry,this.bigSnowMaterial),this.bigSnowPoints.frustumCulled=!1,this.sculptureId="tree",this.targetSculptureId="tree",this.sculptureMorph=0,this.sculptureMorphing=!1,this.sculptureSpinMix=0,this._treeBodyIndices=[],this._sculptureCache=new Map,this.group.add(this.points),this.group.add(this.starPoints),this.group.add(this.bigSnowPoints)}rebuild(t,n=1.14){const i=new ll(2026),s=new ll(8202026),r=[],o=[],a=[],c=[],l=[],h=[],u=[],d=E=>Math.max(1,Math.round(E*t)),f=(E,C,R,D,z)=>{if(D===4||D===5||D===12)return[E,C,R];const O=Math.atan2(R,E)+z.normal(0,.65)+C*.22,q=D===0||D===13||D===14?z.between(6.5,19.5):z.between(3.2,13.8),G=z.between(-.68,.78),Q=4.6+Math.sin(G)*q*.68+z.normal(0,.45),nt=Math.cos(G)*q;return[nt*Math.cos(O),Q,nt*Math.sin(O)]},m=(E,C,R,D,z,O,q,G,Q=0,nt=i)=>{r.push(E,C,R);const[ht,It,Vt]=f(E,C,R,G,nt);o.push(ht,It,Vt),a.push(D,z,O),c.push(q),l.push(nt.between(0,an)),h.push(G),u.push(Q)},_=[2,2.7,3.5,4.4,5.4,6.5,7.7,9,10.4,11.9,13.5,15.3],g=_.map(E=>Math.pow(E,.8)),p=g.reduce((E,C)=>E+C,0),b=()=>{let E=i.rand()*p;for(let C=0;C<_.length;C++)if(E-=g[C],E<=0)return C;return _.length-1};for(let E=0;E<d(65e3);E++){const C=_[b()],R=i.between(0,an);let D=C+.075*Math.sin(3*R+C*.8)+.04*Math.sin(7*R-C)+i.normal(0,.1+C*.016);const z=dn((D-10.5)/6.5);D+=.1*Math.pow(Math.max(0,D-10),2);const O=i.pick([0,1,2],[.46,.34,.2]),q=i.between(.45,.95)*(1-z);m(D*Math.cos(R),i.normal(.02,.04),D*Math.sin(R),O,q,.25,i.between(.045,.095),0)}for(let E=0;E<d(48e3);E++){let C=Math.sqrt(i.between(4,275.56000000000006));const R=i.between(0,an),D=dn((C-10.5)/6.5);C+=.1*Math.pow(Math.max(0,C-10),2);const z=i.pick([0,1,3],[.44,.32,.24]),O=i.between(.25,.72)*(1-D);m(C*Math.cos(R),i.normal(.01,.05),C*Math.sin(R),z,O,.18,i.between(.044,.096),0)}for(let E=0;E<d(24e3);E++){const C=i.int(4);let R=i.between(2.5,16);const D=C*Math.PI/2+R*.33+i.normal(0,.1),z=i.between(.28,.8)*(1-dn((R-10.5)/6.5));R+=.1*Math.pow(Math.max(0,R-10),2);const O=C===1?1:0;m(R*Math.cos(D),i.normal(.04,.035),R*Math.sin(D),O,z,.2,i.between(.05,.102),0)}for(let E=0;E<d(4200);E++){let C=Math.sqrt(i.between(6.25,256));const R=i.between(0,an),D=1-dn((C-10.5)/6.5);C+=.1*Math.pow(Math.max(0,C-10),2);const z=i.pick([4,0,1],[.45,.29,.26]);m(C*Math.cos(R),i.between(.03,.12),C*Math.sin(R),z,1.15*D,.2,i.between(.094,.21),7)}for(let E=0;E<d(800);E++){const C=Math.abs(i.normal(.2,.11)),R=i.between(0,an);m(C*Math.cos(R),i.normal(.4,.18),C*Math.sin(R),0,i.between(.9,1.25),.1,i.between(.055,.11),7)}m(0,.35,0,0,.55,0,1.45,6),m(0,.39,0,0,1.05,.2,.52,6);for(let E=0;E<d(5e4);E++){const C=ba(i),[R,D,z]=$n(C),O=Ha(C),G=i.between(-1,1)*O,Q=-.9*wu/(Uo-Ds)*Math.pow(Math.max(.001,1-C),-.1),nt=R+G*-.38+i.normal(0,.032*Math.sqrt(1-C)+.002),ht=D+i.normal(0,.024),It=z+G*(1-Q*.04)+i.normal(0,.025*Math.sqrt(1-C)+.002),Vt=i.pick([1,0,2],[.56,.28,.16]),Y=i.between(.48,.96)*(.45+.55*dn(C/.14));m(nt*Math.cos(ht),It,nt*Math.sin(ht),Vt,Y,.25,i.between(.045,.095),1)}for(let E=0;E<d(18e3);E++){const C=ba(i),[R,D,z]=$n(C),O=Ha(C),q=[-.75,-.28,.33,.78][i.int(4)]+i.normal(0,.11),G=R-q*O*.38+i.normal(0,.022*Math.sqrt(1-C)+.001),Q=z+q*O+i.normal(0,.017*Math.sqrt(1-C)+.001),nt=i.between(.85,1.15)*(.4+.6*dn(C/.12));m(G*Math.cos(D),Q,G*Math.sin(D),2,nt,.3,i.between(.048,.092),2)}for(let E=0;E<d(2e4);E++){const C=ba(i,0,.94),[R,D,z]=$n(C),O=Math.pow(i.rand(),.6),q=(.28+.42*(1-C))*O,G=R+q*.2+i.normal(0,.12*Math.sqrt(1-C)),Q=D+i.normal(0,.023),nt=z-q+i.normal(0,.1*Math.sqrt(1-C)),ht=i.pick([1,3,0],[.45,.4,.15]);m(G*Math.cos(Q),nt,G*Math.sin(Q),ht,i.between(.35,.85),.15,i.between(.042,.095),8)}for(let E=0;E<d(2e3);E++){const C=ba(i,.81,1),[R,D,z]=$n(C,Math.PI),O=Ha(C),q=z+i.between(-.5,.5)*O,G=R+i.normal(0,.014*Math.sqrt(1-C)),Q=.85*dn((C-.81)/.075);m(G*Math.cos(D),q,G*Math.sin(D),0,Q,.25,i.between(.048,.087),2)}for(let E=0;E<d(25e3);E++){const C=Math.pow(i.rand(),1.25)*.96,[R,,D]=$n(C),z=i.between(0,an),O=R*Math.sqrt(i.between(.035,1)),q=i.pick([1,3,0],[.46,.38,.16]);m(O*Math.cos(z),D,O*Math.sin(z),q,i.between(.32,.82),.15,i.between(.04,.096),3)}for(let E=0;E<d(650);E++){const C=Math.pow(i.rand(),1.45)*.93,[R,,D]=$n(C),z=i.between(0,an),O=R*Math.sqrt(i.between(.04,.96)),q=i.pick([2,4,1,0],[.33,.31,.28,.08]),G=i.rand()<.055?i.between(.34,.44):i.between(.16,.33);m(O*Math.cos(z),D,O*Math.sin(z),q,1.15,.2,G,11,i.between(.15,.8))}for(let E=0;E<d(160);E++){const C=Math.pow(i.rand(),1.25)*.92,[R,,D]=$n(C),z=R*i.between(.45,1.03),O=i.between(0,an),q=i.pick([2,4,0]);m(z*Math.cos(O),D,z*Math.sin(O),q,1.35,.25,i.between(.33,.6),10,i.between(.2,1.3))}for(let E=0;E<d(140);E++){const C=i.between(3.5,15),R=i.between(0,an),D=i.pick([4,0,1],[.45,.3,.25]);m(C*Math.cos(R),i.between(.05,.18),C*Math.sin(R),D,1.2,.2,i.between(.24,.48),10,i.between(.2,1.2))}for(let E=0;E<d(14e3);E++){const C=i.pick([0,2,1],[.43,.32,.25]);m(i.between(-45,45),i.between(-7,33),i.between(-45,45),C,i.between(.45,1.15),.15,i.between(.09,.216),4)}for(let E=0;E<d(3200);E++){const C=i.pick([0,2,1],[.42,.32,.26]);m(i.between(-18,18),i.between(-4,27),i.between(-18,18),C,i.between(.68,1.25),.2,i.between(.1125,.275),5,i.between(.45,1.15))}for(let E=0;E<d(65);E++){const C=i.pick([0,2,1],[.42,.32,.26]);m(i.between(-16,16),i.between(-3,20),i.between(-10,12),C,.26,.15,i.between(.5,1.12),12,i.between(.35,.85))}for(let E=0;E<d(1e4);E++){let C=Math.sqrt(s.between(14.44,272.25));const R=s.between(0,an),D=s.between(.65,1.15)*(1-dn((C-10.5)/6.5));C+=.1*Math.pow(Math.max(0,C-10),2);const z=s.pick([4,2,1],[.44,.3,.26]);m(C*Math.cos(R),s.between(.025,.1),C*Math.sin(R),z,D,.2,s.between(.105,.22),13,0,s)}for(let E=0;E<d(4800);E++){const C=Math.sqrt(s.between(49,484)),R=s.between(0,an),D=-Math.log(Math.max(1e-7,s.rand()))+.08,z=(1-dn((C-10)/13))*Math.exp(-D*.13),O=s.pick([0,2,1],[.45,.3,.25]);m(C*Math.cos(R),D,C*Math.sin(R),O,z*s.between(.38,.82),.15,s.between(.085,.205),14,s.between(.2,.65),s)}this.particleCount=r.length/3+1,this.uniforms.u_densityNormalizer.value=$a(Math.pow(.75/t,.55),.75,2.15),this.uniforms.u_sizeBoost.value=n;const y=r.length/3,v=new Float32Array(r),I=new Float32Array(r),S=new Float32Array(y*4),T=new Float32Array(y*4);this._treeBodyIndices=[];for(let E=0;E<y;E++){const C=h[E],R=r[E*3+1];(C===1||C===2||C===3||C===8||C===11||C===10&&R>=.4)&&this._treeBodyIndices.push(E)}const P=new Float32Array(this._treeBodyIndices.length*3),M=new Float32Array(this._treeBodyIndices.length*4);for(let E=0;E<this._treeBodyIndices.length;E++){const C=this._treeBodyIndices[E];P[E*3]=v[C*3],P[E*3+1]=v[C*3+1],P[E*3+2]=v[C*3+2]}this._sculptureCache.clear(),this._sculptureCache.set("tree",{positions:P,colors:M}),this.geometry.setAttribute("position",new se(v,3)),this.geometry.setAttribute("aTargetPos",new se(I,3)),this.geometry.setAttribute("aCustomColor",new se(S,4)),this.geometry.setAttribute("aTargetColor",new se(T,4)),this.geometry.setAttribute("aScatterPos",new ve(o,3)),this.geometry.setAttribute("aColorSpec",new ve(a,3)),this.geometry.setAttribute("aSize",new ve(c,1)),this.geometry.setAttribute("aPhase",new ve(l,1)),this.geometry.setAttribute("aKind",new ve(h,1)),this.geometry.setAttribute("aSpeed",new ve(u,1)),this.geometry.computeBoundingSphere();const x=this.targetSculptureId;return this.sculptureId="tree",this.sculptureMorph=0,this.sculptureMorphing=!1,this.uniforms.u_sculptureMorph.value=0,x&&x!=="tree"&&this._applySculptureImmediate(x),this.particleCount}_getSculptureBuffers(t){const n=t==="cat"?"jellycat":t,i=["tree","puppy","bears","jellycat"].includes(n)?n:"tree";return this._sculptureCache.has(i)||this._sculptureCache.set(i,vM(i,this._treeBodyIndices.length)),this._sculptureCache.get(i)}_applySculptureImmediate(t){const n=this._getSculptureBuffers(t),i=this.geometry.getAttribute("position"),s=this.geometry.getAttribute("aTargetPos"),r=this.geometry.getAttribute("aCustomColor"),o=this.geometry.getAttribute("aTargetColor");if(!i||!s||!r||!o)return;const a=i.array,c=s.array,l=r.array,h=o.array;for(let u=0;u<this._treeBodyIndices.length;u++){const d=this._treeBodyIndices[u],f=d*3,m=d*4;a[f]=c[f]=n.positions[u*3],a[f+1]=c[f+1]=n.positions[u*3+1],a[f+2]=c[f+2]=n.positions[u*3+2],l[m]=h[m]=n.colors[u*4],l[m+1]=h[m+1]=n.colors[u*4+1],l[m+2]=h[m+2]=n.colors[u*4+2],l[m+3]=h[m+3]=n.colors[u*4+3]}i.needsUpdate=!0,s.needsUpdate=!0,r.needsUpdate=!0,o.needsUpdate=!0,this.sculptureId=t,this.targetSculptureId=t,this.sculptureMorph=0,this.sculptureMorphing=!1,this.sculptureSpinMix=t==="tree"?0:1,this.uniforms.u_sculptureMorph.value=0,this.uniforms.u_sculptureSpinMix.value=this.sculptureSpinMix}setSculpture(t){const n=t==="cat"?"jellycat":t,i=["tree","puppy","bears","jellycat"].includes(n)?n:"tree";if(i===this.targetSculptureId&&!this.sculptureMorphing)return!1;const s=this.geometry.getAttribute("position"),r=this.geometry.getAttribute("aTargetPos"),o=this.geometry.getAttribute("aCustomColor"),a=this.geometry.getAttribute("aTargetColor");if(!s||!r||!o||!a)return this.targetSculptureId=i,!0;const c=s.array,l=r.array,h=o.array,u=a.array;if(this.sculptureMorphing&&this.sculptureMorph>.001){const f=dn(this.sculptureMorph);for(let m=0;m<this._treeBodyIndices.length;m++){const _=this._treeBodyIndices[m],g=_*3,p=_*4;c[g]+=(l[g]-c[g])*f,c[g+1]+=(l[g+1]-c[g+1])*f,c[g+2]+=(l[g+2]-c[g+2])*f,h[p]+=(u[p]-h[p])*f,h[p+1]+=(u[p+1]-h[p+1])*f,h[p+2]+=(u[p+2]-h[p+2])*f,h[p+3]+=(u[p+3]-h[p+3])*f}s.needsUpdate=!0,o.needsUpdate=!0}const d=this._getSculptureBuffers(i);for(let f=0;f<this._treeBodyIndices.length;f++){const m=this._treeBodyIndices[f],_=m*3,g=m*4;l[_]=d.positions[f*3],l[_+1]=d.positions[f*3+1],l[_+2]=d.positions[f*3+2],u[g]=d.colors[f*4],u[g+1]=d.colors[f*4+1],u[g+2]=d.colors[f*4+2],u[g+3]=d.colors[f*4+3]}return r.needsUpdate=!0,a.needsUpdate=!0,this.targetSculptureId=i,this.sculptureMorph=0,this.sculptureMorphing=!0,this.uniforms.u_sculptureMorph.value=0,!0}get treeMorphWeight(){return 1-this.sculptureSpinMix}triggerPulse(t){this.uniforms.u_pulseOrigin.value.copy(t),this.uniforms.u_pulseAge.value=0,this.uniforms.u_pulseStrength.value=1}prepareCountdown(){var t;(t=this.uniforms.u_digits).value??(t.value=xM())}setTreeVisible(t){this.uniforms.u_treeVisible.value=t,this.starPoints.visible=t,this.starDepthPoints.visible=t}update(t,n,i,s,r=1,o=-1,a=0){this.sculptureMorphing&&(this.sculptureMorph=Math.min(1,this.sculptureMorph+t/1.15),this.uniforms.u_sculptureMorph.value=this.sculptureMorph,this.sculptureMorph>=1&&this._applySculptureImmediate(this.targetSculptureId));const c=this.targetSculptureId==="tree"?0:1;this.sculptureSpinMix+=(c-this.sculptureSpinMix)*(1-Math.exp(-Math.max(t,.016)*4.5)),this.uniforms.u_sculptureSpinMix.value=this.sculptureSpinMix,this.uniforms.u_time.value=n,this.uniforms.u_pixelScale.value=i,this.uniforms.u_scatter.value=s,this.uniforms.u_intro.value=r,this.uniforms.u_countdown.value=o,this.uniforms.u_countdownRestore.value=a,this.starUniforms.u_time.value=n,this.starUniforms.u_pixelScale.value=i,this.starUniforms.u_scatter.value=s,this.starUniforms.u_intro.value=r;const l=1-this.sculptureSpinMix*.72;this.starUniforms.u_countdownVisibility.value=(1-dn(o/.58)*(1-dn(s))*(1-a))*l,this.bigSnowUniforms.u_time.value=n,this.bigSnowUniforms.u_pixelScale.value=i,this.bigSnowUniforms.u_intro.value=r,this.uniforms.u_pulseStrength.value>.001&&(this.uniforms.u_pulseAge.value+=t,this.uniforms.u_pulseAge.value>3.2&&(this.uniforms.u_pulseStrength.value=0))}setLerpedTheme(t,n,i,s){for(let a=0;a<5;a++)this.uniforms.u_palette.value[a].copy(t[a]);s&&this.uniforms.u_skyAtmo.value.copy(s),this.uniforms.u_starCore.value.copy(i),this.starUniforms.u_starBody.value.copy(n),this.starUniforms.u_starCore.value.copy(i);const r=t[2],o=Math.max(1,r.x,r.y,r.z);this.bigSnowUniforms.u_tint.value.set(r.x/o,r.y/o,r.z/o)}starBodyDepthAtNDC(t,n,i,s,r,o){const a=this.starUniforms,c=dn((a.u_intro.value-.7)/.22)*a.u_countdownVisibility.value;if(c<=.001)return 1/0;const l=this._starHitPoint.fromBufferAttribute(this.starGeometry.getAttribute("position"),0);l.y=Ni.lerp(l.y,fm,dn(a.u_scatter.value)),t.updateMatrixWorld(),this.starPoints.localToWorld(l).applyMatrix4(t.matrixWorldInverse);const h=-l.z;if(h<t.near||h>t.far)return 1/0;l.applyMatrix4(t.projectionMatrix);const u=c*(1+.34*Math.sin(Math.PI*c)),d=$a(1.62*Ka*a.u_pixelScale.value*u/Math.max(h,.1),2,Math.min(pm,o)),f=Ka/(d*Nh),m=(n-l.x)*s*f,_=(i-l.y)*r*f;if(Math.abs(m)>1||Math.abs(_)>1)return 1/0;let g=!1;for(let p=0;p<So.length;p++){const[b,y]=So[p],[v,I]=So[(p+1)%So.length];y>_!=I>_&&m<b+(v-b)*(_-y)/(I-y)&&(g=!g)}return g?h:1/0}dispose(){var t;(t=this.uniforms.u_digits.value)==null||t.dispose(),this.geometry.dispose(),this.material.dispose(),this.starGeometry.dispose(),this.starMaterial.dispose(),this.starDepthPoints.material.dispose(),this.bigSnowGeometry.dispose(),this.bigSnowMaterial.dispose()}}const TM=`
uniform float u_time;

attribute float aEdge;
attribute float aProgress;

out float v_edge;
out float v_progress;
out float v_facing;

void main() {
  vec3 p = position;
  float a = u_time * 0.065;
  float c = cos(a);
  float s = sin(a);
  p.xz = mat2(c, -s, s, c) * p.xz;

  vec4 mvPos = modelViewMatrix * vec4(p, 1.0);
  vec4 clip = projectionMatrix * mvPos;
  gl_Position = clip;

  vec4 axisClip = projectionMatrix * vec4(modelViewMatrix[3].xyz + modelViewMatrix[1].xyz * p.y, 1.0);
  v_facing = clamp((axisClip.w - clip.w) / max(length(p.xz), 0.05), -1.0, 1.0);
  v_edge = aEdge;
  v_progress = aProgress;
}
`,AM=`
uniform float u_time;
uniform float u_scatter;
uniform float u_intro;
uniform vec3 u_ribbonColor;

in float v_edge;
in float v_progress;
in float v_facing;

out vec4 fragColor;

void main() {
  float fadeScatter = 1.0 - smoothstep(0.0, 0.48, u_scatter);
  if (fadeScatter <= 0.001) discard;

  float ribbonFront = smoothstep(0.14, 0.78, u_intro);
  float reveal = 1.0 - smoothstep(ribbonFront - 0.06, ribbonFront + 0.01, v_progress);
  if (reveal <= 0.001) discard;

  float center = pow(max(0.0, 1.0 - abs(v_edge)), 0.80);
  float shimmer = 0.84 + 0.16 * sin(v_progress * 200.0 - u_time * 1.6);
  float envelope = smoothstep(0.0, 0.018, v_progress) * (1.0 - smoothstep(0.97, 1.0, v_progress));
  float depth = 0.48 + 0.52 * smoothstep(-0.65, 0.65, v_facing);

  float leadGlow = exp(-pow((v_progress - ribbonFront) * 18.0, 2.0)) * (1.0 - smoothstep(0.74, 0.86, u_intro));

  float c1 = fract(u_time * 0.155);
  float c2 = fract(u_time * 0.155 + 0.5);
  float d1 = v_progress - c1;
  if (d1 > 0.5) d1 -= 1.0; else if (d1 < -0.5) d1 += 1.0;
  float comet1 = exp(-pow(d1 * (d1 > 0.0 ? 34.0 : 11.5), 2.0));

  float d2 = v_progress - c2;
  if (d2 > 0.5) d2 -= 1.0; else if (d2 < -0.5) d2 += 1.0;
  float comet2 = exp(-pow(d2 * (d2 > 0.0 ? 34.0 : 11.5), 2.0)) * 0.72;

  float comet = (comet1 + comet2) * smoothstep(0.85, 1.0, u_intro) * fadeScatter * envelope;

  float intensity = 0.048 * center * shimmer * envelope * fadeScatter * reveal;
  vec3 col = u_ribbonColor * depth * intensity
           + u_ribbonColor * leadGlow * center * 0.18
           + (u_ribbonColor * 0.16 + vec3(0.08, 0.07, 0.05)) * comet * center * depth;

  fragColor = vec4(col, intensity + leadGlow * 0.08 + comet * center * 0.06);
}
`;class CM{constructor(t){this.geometry=this._buildGeometry(),this.uniforms={u_time:{value:0},u_scatter:{value:0},u_intro:{value:0},u_ribbonColor:{value:new U(...t.ribbonColor)}},this.material=new Re({glslVersion:Ui,uniforms:this.uniforms,vertexShader:TM,fragmentShader:AM,transparent:!0,depthWrite:!1,depthTest:!1,side:wn,blending:fi}),this.mesh=new De(this.geometry,this.material),this.mesh.frustumCulled=!1}_buildGeometry(){const n=[],i=[],s=[],r=[];for(let a=0;a<2;a++){const c=n.length/3,l=a*Math.PI;for(let h=0;h<900;h++){const u=h/899,[d,f,m]=$n(u,l),_=Ha(u)*(a===0?1.05:.72),g=Math.cos(f),p=Math.sin(f);for(const b of[-1,1]){const y=d-b*_*.36,v=m+b*_;n.push(y*g,v,y*p),i.push(b),s.push(u)}}for(let h=0;h<899;h++){const u=c+h*2;r.push(u,u+1,u+2,u+1,u+3,u+2)}}const o=new Be;return o.setAttribute("position",new ve(n,3)),o.setAttribute("aEdge",new ve(i,1)),o.setAttribute("aProgress",new ve(s,1)),o.setIndex(r),o}update(t,n,i,s=1){this.uniforms.u_time.value=t,this.uniforms.u_scatter.value=n,this.uniforms.u_intro.value=s,this.uniforms.u_ribbonColor.value.copy(i)}dispose(){this.geometry.dispose(),this.material.dispose()}}const Pi=600,PM=`
uniform float u_pixelScale;

attribute vec3 aColor;
attribute float aSize;
attribute float aLife;

out vec3 v_color;
out float v_life;

void main() {
  v_color = aColor;
  v_life = aLife;
  if (aLife <= 0.001) {
    gl_Position = vec4(2.0, 2.0, 2.0, 1.0);
    gl_PointSize = 0.0;
    return;
  }
  vec4 mvPos = modelViewMatrix * vec4(position, 1.0);
  vec4 clip = projectionMatrix * mvPos;
  gl_Position = clip;
  float sz = aSize * u_pixelScale / max(clip.w, 0.1);
  gl_PointSize = clamp(sz * (0.4 + 0.8 * sin(aLife * 3.14159)), 0.0, 42.0);
}
`,RM=`
in vec3 v_color;
in float v_life;

out vec4 fragColor;

void main() {
  if (v_life <= 0.001) discard;
  vec2 p = gl_PointCoord * 2.0 - 1.0;
  float rr = dot(p, p);
  if (rr > 1.0) discard;

  float rays = exp(-abs(p.x) * 20.0) * exp(-abs(p.y) * 2.5)
             + exp(-abs(p.y) * 20.0) * exp(-abs(p.x) * 2.5);
  float glow = 1.05 * exp(-rr * 18.0) + 0.24 * rays;
  float fade = pow(v_life, 0.75);

  fragColor = vec4(v_color * glow * fade, 1.0);
}
`;class LM{constructor(){this.positions=new Float32Array(Pi*3),this.velocities=new Float32Array(Pi*3),this.colors=new Float32Array(Pi*3),this.sizes=new Float32Array(Pi),this.ages=new Float32Array(Pi),this.maxAges=new Float32Array(Pi),this.lives=new Float32Array(Pi),this.cursor=0,this.geometry=new Be,this.geometry.setAttribute("position",new se(this.positions,3)),this.geometry.setAttribute("aColor",new se(this.colors,3)),this.geometry.setAttribute("aSize",new se(this.sizes,1)),this.geometry.setAttribute("aLife",new se(this.lives,1)),this.uniforms={u_pixelScale:{value:500}},this.material=new Re({glslVersion:Ui,uniforms:this.uniforms,vertexShader:PM,fragmentShader:RM,transparent:!0,depthWrite:!1,depthTest:!1,blending:fi}),this.points=new As(this.geometry,this.material),this.points.frustumCulled=!1}trigger(t,n){for(let s=0;s<90;s++){const r=this.cursor;this.cursor=(this.cursor+1)%Pi;const o=r*3;this.positions[o]=t.x+(Math.random()-.5)*.25,this.positions[o+1]=t.y+(Math.random()-.5)*.25,this.positions[o+2]=t.z+(Math.random()-.5)*.25;const a=Math.random()*Math.PI*2,c=Math.acos(2*Math.random()-1),l=1.6+Math.random()*4.2;this.velocities[o]=Math.sin(c)*Math.cos(a)*l,this.velocities[o+1]=Math.cos(c)*l*.85+.85,this.velocities[o+2]=Math.sin(c)*Math.sin(a)*l;const h=n[s%n.length];this.colors[o]=h[0],this.colors[o+1]=h[1],this.colors[o+2]=h[2],this.sizes[r]=.2+Math.random()*.34,this.ages[r]=0,this.maxAges[r]=.75+Math.random()*.85,this.lives[r]=1}this.geometry.attributes.position.needsUpdate=!0,this.geometry.attributes.aColor.needsUpdate=!0,this.geometry.attributes.aSize.needsUpdate=!0,this.geometry.attributes.aLife.needsUpdate=!0}update(t,n){this.uniforms.u_pixelScale.value=n;let i=!1;for(let s=0;s<Pi;s++){if(this.lives[s]<=0)continue;i=!0,this.ages[s]+=t;const r=this.ages[s]/this.maxAges[s];if(r>=1){this.lives[s]=0;continue}this.lives[s]=1-r;const o=s*3,a=Math.exp(-t*2.1);this.velocities[o]*=a,this.velocities[o+1]=this.velocities[o+1]*a-.75*t,this.velocities[o+2]*=a,this.positions[o]+=this.velocities[o]*t,this.positions[o+1]+=this.velocities[o+1]*t,this.positions[o+2]+=this.velocities[o+2]*t}i&&(this.geometry.attributes.position.needsUpdate=!0,this.geometry.attributes.aLife.needsUpdate=!0)}dispose(){this.geometry.dispose(),this.material.dispose()}}const IM=`
out vec2 vUv;
void main() {
  vUv = uv;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}
`,DM=`
uniform vec3 u_color;
uniform float u_opacity;
in vec2 vUv;
out vec4 fragColor;

void main() {
  float side = (vUv.y - 0.5) * 2.0;
  float along = clamp(vUv.x, 0.0, 1.0);
  float headGlow = exp(-pow((along - 0.94) * 18.0, 2.0)) * exp(-side * side * 5.0);
  float tail = pow(along, 2.3) * smoothstep(0.0, 0.12, along);
  float core = exp(-side * side * (10.5 - 5.5 * along));
  vec3 col = u_color * (tail * core * 0.72 + headGlow * 1.1)
           + vec3(1.0, 0.96, 0.90) * (headGlow * 1.45 + tail * core * 0.35 * pow(along, 4.0));
  fragColor = vec4(col * u_opacity, 1.0);
}
`;class UM{constructor(t=3.5){this.positions=new Float32Array(12),this.geometry=new Be,this.posAttr=new se(this.positions,3),this.posAttr.setUsage(U_),this.geometry.setAttribute("position",this.posAttr),this.geometry.setAttribute("uv",new se(new Float32Array([0,0,0,1,1,0,1,1]),2)),this.geometry.setIndex([0,1,2,2,1,3]),this.uniforms={u_color:{value:new U(1,.9,.7)},u_opacity:{value:0}},this.material=new Re({glslVersion:Ui,uniforms:this.uniforms,vertexShader:IM,fragmentShader:DM,transparent:!0,depthWrite:!1,depthTest:!1,side:wn,blending:fi}),this.mesh=new De(this.geometry,this.material),this.mesh.frustumCulled=!1,this.mesh.visible=!1,this.active=!1,this.cooldown=t,this.age=0,this.duration=1.4,this.speed=24,this.trailLength=16,this.halfWidth=.22,this.startPos=new U,this.dir=new U,this._head=new U,this._tail=new U,this._forwardXZ=new U,this._rightXZ=new U,this._viewDir=new U,this._side=new U}_spawn(t){this._forwardXZ.set(-t.position.x,0,-t.position.z),this._forwardXZ.lengthSq()<1e-4?this._forwardXZ.set(0,0,-1):this._forwardXZ.normalize(),this._rightXZ.set(-this._forwardXZ.z,0,this._forwardXZ.x);const n=26+Math.random()*11,i=Math.random()<.5?1:-1,s=i*(7+Math.random()*9),r=11.5+Math.random()*7.5;this.startPos.copy(this._forwardXZ).multiplyScalar(n).addScaledVector(this._rightXZ,s),this.startPos.y=r;const o=-i*(15+Math.random()*11),a=-(5+Math.random()*4.5),c=(Math.random()-.5)*6;this.dir.set(0,a,0).addScaledVector(this._rightXZ,o).addScaledVector(this._forwardXZ,c).normalize(),this.duration=1.2+Math.random()*.45,this.speed=21+Math.random()*9,this.trailLength=13+Math.random()*6,this.halfWidth=.18+Math.random()*.08,this.age=0,this.active=!0,this.mesh.visible=!0}update(t,n,i,s){if(i<.98){this.mesh.visible=!1;return}if(!this.active){if(this.cooldown-=t,this.cooldown>0)return;this._spawn(n)}this.age+=t;const r=this.age/this.duration;if(r>=1){this.active=!1,this.mesh.visible=!1,this.cooldown=6.5+Math.random()*5;return}const o=Math.min(1,r/.15),a=1-Math.max(0,Math.min(1,(r-.65)/.35)),c=o*o*a*a;s&&this.uniforms.u_color.value.copy(s),this.uniforms.u_opacity.value=c*.95;const l=this.speed*this.age;this._head.copy(this.startPos).addScaledVector(this.dir,l);const h=Math.min(this.trailLength,l*.85+.6);this._tail.copy(this._head).addScaledVector(this.dir,-h),this._viewDir.subVectors(n.position,this._head).normalize(),this._side.crossVectors(this.dir,this._viewDir),this._side.lengthSq()<1e-6?this._side.set(0,1,0):this._side.normalize(),this._side.multiplyScalar(this.halfWidth);const u=this.positions;u[0]=this._tail.x-this._side.x,u[1]=this._tail.y-this._side.y,u[2]=this._tail.z-this._side.z,u[3]=this._tail.x+this._side.x,u[4]=this._tail.y+this._side.y,u[5]=this._tail.z+this._side.z,u[6]=this._head.x-this._side.x,u[7]=this._head.y-this._side.y,u[8]=this._head.z-this._side.z,u[9]=this._head.x+this._side.x,u[10]=this._head.y+this._side.y,u[11]=this._head.z+this._side.z,this.posAttr.needsUpdate=!0}dispose(){this.geometry.dispose(),this.material.dispose()}}const Es=(e,t,n)=>Math.max(t,Math.min(n,e)),Ea=(e,t,n)=>{const i=Es((n-e)/(t-e),0,1);return i*i*(3-2*i)},FM=2.399963229728653,mo=Math.PI*2,hr=1.2;class kM{constructor(t){this.renderer=t,this.group=new Zn,this.items=[],this.visible=!0,this.anyOpacityVisible=!1,this.themeAccent=new Kt("#f9dda0"),this._camDir=new U,this._targetPos=new U,this._lookDummy=new hn,this._projVec=new U,this._worldPos=new U,this._camRight=new U,this._camUp=new U,this._raycaster=new bu,this._pointer=new Gt,this._localRay=new cc,this._inverse=new Me,this.photoRadius=.46,this.frameSize=1.24,this.sharedPhotoGeom=new ja(this.photoRadius,64),this.sharedBackGeom=this.sharedPhotoGeom.clone();const n=this.sharedBackGeom.getAttribute("uv");for(let i=0;i<n.count;i++)n.setX(i,1-n.getX(i));this.sharedFrameGeom=new ja(this.frameSize*.5,64),this.sharedFrameTex=this._createLuminousRingTexture(),this.sharedRimGeom=new Su(.505,.505,.038,64,1,!0),this.sharedRimGeom.rotateX(Math.PI/2),this._sortList=[],this._layoutList=[]}hasVisiblePhotos(){return this.visible&&this.items.length>0}shouldRender(){return this.hasVisiblePhotos()&&this.anyOpacityVisible}setVisible(t){this.visible=!!t,this.visible||(this.anyOpacityVisible=!1,this.group.visible=!1)}setThemeAccent(t){this.themeAccent.set(t);const n=new Kt("#ffffff").lerp(this.themeAccent,.15);for(const i of this.items)i.frameMat.color.copy(n)}_createLuminousRingTexture(){var f,m,_;const s=this.photoRadius/this.frameSize*512-2,r=209,o=document.createElement("canvas");o.width=512,o.height=512;const a=o.getContext("2d",{colorSpace:"srgb"})||o.getContext("2d"),c=a.createRadialGradient(256,256,r-1,256,256,246);c.addColorStop(0,"rgba(255, 220, 151, 0.18)"),c.addColorStop(.45,"rgba(255, 210, 125, 0.06)"),c.addColorStop(1,"rgba(255, 190, 80, 0)"),a.fillStyle=c,a.beginPath(),a.arc(256,256,246,0,mo),a.arc(256,256,r-1,0,mo),a.fill("evenodd"),a.save(),a.beginPath(),a.arc(256,256,r,0,Math.PI*2),a.arc(256,256,s,0,Math.PI*2),a.clip("evenodd");const l=a.createLinearGradient(256-r,256-r,256+r,256+r);l.addColorStop(0,"#f8dfaf"),l.addColorStop(.24,"#d9a85b"),l.addColorStop(.5,"#8f642f"),l.addColorStop(.76,"#ebc587"),l.addColorStop(1,"#a27035"),a.fillStyle=l,a.fillRect(0,0,512,512);const h=(s+r)*.5,u=a.createRadialGradient(256,256,s,256,256,r);u.addColorStop(0,"rgba(255, 237, 194, 0.12)"),u.addColorStop(.58,"rgba(255, 242, 215, 0.31)"),u.addColorStop(1,"rgba(255, 232, 188, 0.10)"),a.strokeStyle=u,a.lineWidth=r-s,a.beginPath(),a.arc(256,256,h,0,Math.PI*2),a.stroke(),a.restore(),a.strokeStyle="rgba(255, 235, 190, 0.66)",a.lineWidth=2,a.beginPath(),a.arc(256,256,r-1.5,0,Math.PI*2),a.stroke(),a.strokeStyle="rgba(255, 229, 179, 0.45)",a.lineWidth=1.5,a.beginPath(),a.arc(256,256,s+2.5,0,Math.PI*2),a.stroke(),a.strokeStyle="rgba(255, 242, 213, 0.58)",a.lineWidth=3,a.lineCap="round",a.beginPath(),a.arc(256,256,r-5,-2.38,-1.72),a.stroke();const d=new dm(o);return d.colorSpace=Ye,d.generateMipmaps=!0,d.minFilter=hi,d.magFilter=ln,d.anisotropy=Math.min(8,((_=(m=(f=this.renderer)==null?void 0:f.capabilities)==null?void 0:m.getMaxAnisotropy)==null?void 0:_.call(m))||4),d}addPhoto({id:t,dataUrl:n,fallbackUrl:i=""}){var v,I,S;if(this.items.some(T=>T.id===t))return;const s=new Zn;s.scale.setScalar(.001),s.visible=!1;const r=new Ne;r.colorSpace=Ye,r.generateMipmaps=!0,r.minFilter=hi,r.magFilter=ln,r.anisotropy=Math.min(8,((S=(I=(v=this.renderer)==null?void 0:v.capabilities)==null?void 0:I.getMaxAnisotropy)==null?void 0:S.call(I))||4);const o=new Image;let a=!1;const c=T=>{/^https?:\/\//i.test(T)?o.crossOrigin="anonymous":typeof o.removeAttribute=="function"&&o.removeAttribute("crossOrigin"),o.src=T};o.onerror=()=>{!a&&i&&i!==n&&(a=!0,y.dataUrl=i,c(i))},o.onload=()=>{const T=Math.min(o.width,o.height),P=(o.width-T)*.5,M=(o.height-T)*.5,x=Math.min(768,Math.max(256,T)),E=document.createElement("canvas");E.width=x,E.height=x;const C=E.getContext("2d",{colorSpace:"srgb"})||E.getContext("2d");C?(C.drawImage(o,P,M,T,T,0,0,x,x),r.image=E):r.image=o,r.needsUpdate=!0};const l=new Ls({map:r,transparent:!0,opacity:1,toneMapped:!1,depthWrite:!1,depthTest:!0}),h=new De(this.sharedPhotoGeom,l);h.position.z=.02;const u=new Zn,d=new Ls({color:"#a47944",transparent:!0,toneMapped:!1,depthWrite:!1,depthTest:!0}),f=new De(this.sharedRimGeom,d),m=new De(this.sharedBackGeom,l);m.rotation.y=Math.PI,m.position.z=-h.position.z;const _=new Kt("#ffffff").lerp(this.themeAccent,.15),g=new Ls({map:this.sharedFrameTex,color:_,transparent:!0,opacity:0,toneMapped:!1,depthWrite:!1,depthTest:!0,side:wn}),p=new De(this.sharedFrameGeom,g);u.add(f,p,m,h),s.add(u),this.group.add(s);const b=(this.items.length*1.618+.37)%1,y={id:t,dataUrl:n,fallbackUrl:i,cardW:1.1,cardH:1.1,cardGroup:s,coin:u,rim:f,back:m,metal:d,frameMesh:p,photoMesh:h,photoMat:l,frameMat:g,tex:r,treeBase:new U,scatterBase:new U,targetPos:new U,screenPos:new Gt,baseScreenPos:new Gt,screenRadius:0,depth:0,phase:b*Math.PI*2,isFocused:!1,flipTime:hr,flipStart:0,currentOpacity:0,sortDepth:0};this.items.push(y),c(n),this._relayout()}removePhoto(t){const n=this.items.findIndex(s=>s.id===t);if(n===-1)return;const[i]=this.items.splice(n,1);this._disposeItem(i),this._relayout()}clear(){for(const t of this.items)this._disposeItem(t);this.items=[]}_disposeItem(t){this.group.remove(t.cardGroup),t.tex.dispose(),t.photoMat.dispose(),t.frameMat.dispose(),t.metal.dispose()}_relayout(){const t=this.items.length;if(t)for(let n=0;n<t;n++){const i=this.items[n],s=t===1?.44:.16+n/(t-1)*.62,[r,,o]=$n(s),a=r*1.15+.18,c=n*FM+.5;i.treeBase.set(a*Math.cos(c),o,a*Math.sin(c));const l=n/t*Math.PI*2+.4,h=6.8+n%3*1.5,u=2.2+n*.618%1*5;i.scatterBase.set(h*Math.cos(l),u,h*Math.sin(l))}}pickNearestToScreenPoint(t,n=0,i=0,s=null,r=1/0){if(!this.items.length)return null;let o=null,a=1/0;for(const c of this.items){if(this.items.length>1&&c.id===s||Number.isFinite(r)&&!c.cardGroup.visible||(c.cardGroup.getWorldPosition(this._worldPos),this._projVec.copy(this._worldPos).project(t),this._projVec.z<-1||this._projVec.z>1))continue;const l=Math.hypot(this._projVec.x-n,this._projVec.y-i);l<=r&&l<a&&(a=l,o=c.id)}return o||(Number.isFinite(r)?null:this.items[0].id)}focusFlipRemaining(t){const n=this.items.find(i=>i.id===t);return n?n.isFocused?hr-n.flipTime:hr:0}pickAtScreenPoint(t,n,i,s,r=0,o=1/0){if(!this.shouldRender()||Math.abs(n)>1||Math.abs(i)>1)return null;t.updateMatrixWorld(),this._raycaster.setFromCamera(this._pointer.set(n,i),t);const a=t.projectionMatrix.elements[5]*s*.5;let c=null,l=1/0,h=null,u=!1;for(const d of this.items){if(!d.cardGroup.visible||d.currentOpacity<.55)continue;d.photoMesh.updateWorldMatrix(!0,!1);const f=d.photoMesh.matrixWorld,m=-this._worldPos.setFromMatrixPosition(f).applyMatrix4(t.matrixWorldInverse).z;if(m<=t.near||m>=t.far)continue;const _=this._localRay.copy(this._raycaster.ray).applyMatrix4(this._inverse.copy(f).invert());if(Math.abs(_.direction.z)<1e-5)continue;const g=-_.origin.z/_.direction.z;if(g<=0)continue;_.at(g,this._worldPos);const p=Math.hypot(this._worldPos.x,this._worldPos.y);if(Number.isFinite(o)&&-this._worldPos.applyMatrix4(f).applyMatrix4(t.matrixWorldInverse).z>o)continue;const b=d.cardGroup.scale.x,y=g*b;p<=this.photoRadius&&y<l?(c=d.id,l=y):r&&p>this.photoRadius&&p<=this.photoRadius+r*m/(a*b)&&(u||(u=h!==null),h=d.id)}return c||(u?null:h)}_spaceCards(t,n,i,s){const r=this._layoutList;r.length=0;const o=t.aspect,a=o<.9;let c=1,l=a?1.22:1;for(const h of this.items){if(h.depth=-this._projVec.copy(h.targetPos).applyMatrix4(t.matrixWorldInverse).z,h.depth<=t.near)continue;const u=h.depth*s;if(this._projVec.copy(h.targetPos).project(t),h.screenPos.set(this._projVec.x*o,this._projVec.y),h.screenRadius=Math.min(.24,this.frameSize*.44*i/u),a){const d=h.screenRadius+.025;c=Math.min(c,(o-d)/Math.max(.01,Math.abs(h.screenPos.x))),l=Math.min(l,(.84-d)/Math.max(.01,Math.abs(h.screenPos.y)))}else if(Math.abs(h.screenPos.x)>o||Math.abs(h.screenPos.y)>1)continue;h.baseScreenPos.copy(h.screenPos),r.push(h)}for(const h of r)h.screenPos.x*=Math.max(0,c),h.screenPos.y*=l;for(let h=0;h<4;h++)for(let u=0;u<r.length;u++){const d=r[u];for(let f=u+1;f<r.length;f++){const m=r[f],_=m.screenPos.x-d.screenPos.x,g=m.screenPos.y-d.screenPos.y,p=d.screenRadius+m.screenRadius+.026,b=Math.hypot(_,g);if(b>=p)continue;const y=(p-b)*.5,v=b>1e-6?_/b*y:y,I=b>1e-6?g/b*y:0;d.screenPos.x=Es(d.screenPos.x-v,-o+d.screenRadius,o-d.screenRadius),d.screenPos.y=Es(d.screenPos.y-I,-1+d.screenRadius,1-d.screenRadius),m.screenPos.x=Es(m.screenPos.x+v,-o+m.screenRadius,o-m.screenRadius),m.screenPos.y=Es(m.screenPos.y+I,-1+m.screenRadius,1-m.screenRadius)}}this._camRight.setFromMatrixColumn(t.matrixWorld,0),this._camUp.setFromMatrixColumn(t.matrixWorld,1);for(const h of r){const u=h.depth*s*n;h.targetPos.addScaledVector(this._camRight,(h.screenPos.x-h.baseScreenPos.x)*u),h.targetPos.addScaledVector(this._camUp,(h.screenPos.y-h.baseScreenPos.y)*u)}}update(t,n,i,s,r,o,a,c=null){if(!this.hasVisiblePhotos())return;const l=Ea(.68,.96,a);if(l<=.001){this.group.visible=!1;return}this.group.visible=!0;const h=Ea(0,1,o),u=Ea(.18,.72,o),d=n*.065,f=Math.cos(d),m=Math.sin(d),_=n*.025,g=Math.cos(_),p=Math.sin(_);i.updateMatrixWorld(),i.getWorldDirection(this._camDir);const b=i.fov*Math.PI/180,y=Math.tan(b*.5);let v=0;this._sortList.length=0;const I=(.05+1.15*u)*l*Math.min(1,.8+i.aspect*.2)*Es(Math.sqrt(14/this.items.length),.76,1);for(const S of this.items){const T=S.treeBase.x*f-S.treeBase.z*m,P=S.treeBase.x*m+S.treeBase.z*f,M=n*.65+S.phase,x=S.scatterBase.x*g-S.scatterBase.z*p+Math.cos(M*.73)*.18,E=S.scatterBase.x*p+S.scatterBase.z*g,C=S.scatterBase.y+Math.sin(M)*.2;S.targetPos.set(T+(x-T)*h,S.treeBase.y+(C-S.treeBase.y)*h,P+(E-P)*h)}u>.01&&this._spaceCards(i,h,I,y);for(const S of this.items){const T=s==="FOCUS"&&S.id===r,P=s==="SCATTER"&&S.id===c,M=T?1:I,x=T?1:(s==="FOCUS"?.16:1)*u*l,E=this._targetPos.copy(S.targetPos);if(T){const O=S.cardW*.5/(.59*y*Math.max(.55,i.aspect)),q=S.cardH*.5/(.51*y),G=Es(Math.max(O,q),1.65,5.8);E.copy(i.position).addScaledVector(this._camDir,G),S.isFocused||(S.flipTime=0,S.flipStart=S.coin.rotation.y%mo)}if(S.isFocused=T,S.flipTime<hr){S.flipTime=Math.min(hr,S.flipTime+t);const O=S.flipTime/hr,q=(2+Math.ceil(S.flipStart/mo))*mo;S.coin.rotation.y=Ni.lerp(S.flipStart,q,Ea(0,1,O)),S.coin.rotation.z=.12*Math.sin(Math.PI*O)}this._lookDummy.position.copy(E),this._lookDummy.lookAt(i.position),T||this._lookDummy.rotateZ(.037*Math.sin(n*.65+S.phase));const C=1-Math.exp(-t*(T?6.2:5.5));S.cardGroup.position.lerp(E,C),S.cardGroup.quaternion.slerp(this._lookDummy.quaternion,C);const R=S.cardGroup.scale.x,D=R+(M-R)*C;S.cardGroup.scale.setScalar(D),S.currentOpacity+=(x-S.currentOpacity)*(1-Math.exp(-t*8)),x===0&&S.currentOpacity<.004&&(S.currentOpacity=0);const z=S.currentOpacity>.004;S.cardGroup.visible=z,z&&(S.photoMat.opacity=S.currentOpacity,S.metal.opacity=S.currentOpacity,S.frameMat.opacity+=(S.currentOpacity*(P?1:.88)-S.frameMat.opacity)*(1-Math.exp(-t*12)),S.sortDepth=T?-1:-this._projVec.copy(S.cardGroup.position).applyMatrix4(i.matrixWorldInverse).z,this._sortList.push(S),v=Math.max(v,S.currentOpacity))}if(this._sortList.length>0){this._sortList.sort((S,T)=>T.sortDepth-S.sortDepth);for(let S=0;S<this._sortList.length;S++){const T=this._sortList[S],P=S*4;T.rim.renderOrder=P,T.frameMesh.renderOrder=P+1,T.back.renderOrder=P+2,T.photoMesh.renderOrder=P+3}}this.anyOpacityVisible=v>.004,this.group.visible=this.anyOpacityVisible}dispose(){this.clear(),this.sharedPhotoGeom.dispose(),this.sharedBackGeom.dispose(),this.sharedFrameGeom.dispose(),this.sharedFrameTex.dispose(),this.sharedRimGeom.dispose()}}const NM="lwen-blog-static",BM="oss-cn-beijing.aliyuncs.com",OM="xiaowang-new-year-2027/v1/",Bh=`https://${NM}.${BM}/${OM}`;function zM(e=globalThis.location){if(!e)return!1;const t=e.hostname||"";if(!t||t==="localhost"||t==="127.0.0.1"||t==="[::1]")return!1;try{const n=new URLSearchParams(e.search||"");if(n.get("source")==="github"||n.get("source")==="local")return!1}catch{}return!0}function GM(e){return String(e||"").replace(/^\.?\//,"").replace(/^\/+/,"")}function cs(e,t=[],n=globalThis.location){const i=GM(e),s=`./${i}`,r=[];zM(n)&&r.push(`${Bh}${i}`),r.push(s);for(const o of t)typeof o=="string"&&o&&!r.includes(o)&&r.push(o);return r}function mm(e,t=globalThis.location){const n=cs(e,[],t);return new Promise((i,s)=>{let r=0;const o=()=>{if(r>=n.length){s(new Error(`Failed to load image: ${e}`));return}const a=n[r++],c=new Image;/^https?:\/\//i.test(a)&&(c.crossOrigin="anonymous"),c.onload=()=>i({img:c,url:a}),c.onerror=()=>o(),c.src=a};o()})}function VM(e,t,n=globalThis.location){const i=cs(t,[],n);let s=0;const r=()=>{if(s>=i.length)return;const o=i[s++];/^https?:\/\//i.test(o)&&(e.crossOrigin="anonymous"),e.src=o};e.onerror=()=>r(),r()}const Tu=8,gm=36,HM=2*Tu*Math.tan(Ni.degToRad(gm/2)),Oh=4.55,br=.64,WM=1,_m=1.2,zh=228,wa=6,XM=[.5,.5,.9,.82],qM={2:[[.46,.285,.84,.39],[.54,.715,.84,.39]],3:[[.49,.5,.84,.265],[.46,.2,.84,.265],[.54,.79,.84,.265]]},YM={2:[[.25,.5,.44,.8],[.75,.5,.44,.8]],3:[[.5,.5,.32,.78],[.165,.47,.3,.78],[.835,.53,.3,.78]]},jM=[.5,.5,.92,.9],$M={2:[[.49,.265,.9,.43],[.51,.735,.9,.43]],3:[[.5,.5,.9,.288],[.49,.182,.9,.288],[.51,.818,.9,.288]]},KM={2:[[.25,.5,.453,.89],[.75,.5,.453,.89]],3:[[.5,.5,.32,.89],[.164,.5,.302,.89],[.836,.5,.302,.89]]},ZM=[[],[1],[2],[1,2],[1,2,1],[2,1,2]];function JM(e,t,n,i,s=1,r=!1){const l=e/t<_m?r?$M:qM:r?KM:YM,h=r?jM:XM,[u,d,f,m]=s===1?h:l[s][i],_=Math.min(e*f,t*m*n);return{x:e*u,y:t*d,width:_,height:_/n}}function QM(e,t,n){const i=[],s=[],r=[];for(let o=0;o<n;o++)for(let a=0;a<t;a++){const c=(o*t+a)*4,l=e[c+3]/255;if(l<.08)continue;const h=(a+.5)/t-.5,u=.5-(o+.5)/n,d=Math.sin((c+1)*12.9898)*43758.5453;i.push(h,u,d-Math.floor(d)),s.push(e[c]/255,e[c+1]/255,e[c+2]/255),r.push(l)}return{positions:new Float32Array(i),colors:new Float32Array(s),opacity:new Float32Array(r),aspect:t/n,width:t,height:n}}async function Of(e){const t=new Image;return/^https?:\/\//i.test(e)&&(t.crossOrigin="anonymous"),t.src=e,await t.decode(),t}async function tS(e){let t;try{t=await Of(e)}catch(l){if(typeof e=="string"&&e.startsWith(Bh)){const h="./"+e.slice(Bh.length);t=await Of(h)}else throw l}const n=t.naturalWidth,i=t.naturalHeight,s=Math.min(310/Math.max(n,i),Math.sqrt(38e3/(n*i))),r=document.createElement("canvas");r.width=Math.max(1,Math.round(n*s)),r.height=Math.max(1,Math.round(i*s));const o=r.getContext("2d",{willReadFrequently:!0});o.drawImage(t,0,0,r.width,r.height);const{data:a}=o.getImageData(0,0,r.width,r.height),c=QM(a,r.width,r.height);return c.aspect=n/i,c.source=t,c}const eS=`
uniform float u_age;
uniform float u_size;
uniform float u_motion;
uniform float u_detail;
uniform vec2 u_extent;
attribute vec3 aColor;
attribute float aOpacity;
varying vec3 v_color;
varying float v_alpha;

void main() {
  float seed = position.z;
  float form = smoothstep(${br}, 1.72, u_age);
  float release = smoothstep(3.20 + seed * 0.22, ${Oh}, u_age);
  float burst = sin(form * 3.14159265);
  vec2 uv = position.xy;
  vec2 direction = normalize(uv + vec2(0.001));
  vec2 tremble = vec2(sin(seed * 73.0 + u_age * 3.0), cos(seed * 47.0 + u_age * 2.4));
  vec2 spread = uv * (mix(0.14, 1.0, form) + (0.28 * burst + 0.11 * release) * u_motion);
  spread += (direction * (seed - 0.35) * 0.12 * burst
    + tremble * (mix(0.003, 0.00045, u_detail) + 0.014 * release)) * u_motion;
  spread.y -= 0.06 * release * u_motion;
  float luma = dot(aColor, vec3(0.2126, 0.7152, 0.0722));
  float relief = (0.17 * luma + 0.045 * (seed - 0.5)) * mix(1.0, 0.10, u_detail)
    + 0.16 * burst * (seed - 0.5);
  vec3 p = vec3(spread * u_extent, relief * min(u_extent.x, u_extent.y));
  float turn = 0.15 * sin(u_age * 1.2) * u_motion * (1.0 - u_detail);
  p.xz = mat2(cos(turn), -sin(turn), sin(turn), cos(turn)) * p.xz;
  vec4 view = modelViewMatrix * vec4(p, 1.0);
  gl_Position = projectionMatrix * view;
  gl_PointSize = clamp(u_size * (${Tu}.0 / -view.z) * (0.81 + 0.33 * seed), 1.0, 5.0);
  vec2 edgeUv = abs(uv);
  float edge = max(edgeUv.x, edgeUv.y) + 0.10 * min(edgeUv.x, edgeUv.y);
  v_alpha = aOpacity * smoothstep(${br}, 1.24, u_age) * (1.0 - release) * mix(1.0, 0.52, u_detail);
  v_alpha *= 1.0 - smoothstep(0.37, 0.51, edge + 0.045 * (seed - 0.5));
  vec3 litColor = clamp(aColor * (1.08 + 0.12 * seed) + vec3(0.035), 0.0, 1.0);
  v_color = mix(litColor, aColor, u_detail);
}
`,nS=`
uniform float u_age;
uniform float u_sparkSize;
uniform float u_motion;
uniform vec2 u_extent;
uniform vec2 u_sparkExtent;
uniform vec3 u_accent;
varying vec3 v_color;
varying float v_alpha;

void main() {
  float i = position.x;
  float tail = position.y;
  float seed = fract(sin(i * 17.483 + 0.5) * 47531.33);
  float cooling = fract(sin(i * 41.231 + 2.17) * 46271.71);
  float angle = i * 2.399963;
  float size = 1.0;
  vec3 p;
  if (u_age < ${br}) {
    float trail = max(0.0, u_age - i * 0.013);
    float t = clamp(trail / ${br}, 0.0, 1.0);
    p = vec3((1.0 - t) * 0.11 + sin(t * 5.0) * 0.024 * (1.0 - t),
      mix(-0.57, 0.0, 1.0 - pow(1.0 - t, 1.45)), (seed - 0.5) * 0.1);
    p.xy *= u_extent;
    v_alpha = (1.0 - i / 25.0) * step(i, 24.0) * step(tail, 0.0) * smoothstep(0.0, 0.08, trail);
    size = 2.0 - min(i, 25.0) * 0.032;
  } else {
    // 尾迹沿同一条飞行轨迹错时采样。火星受阻减速，随后略向下坠。
    float t = u_age - ${br} - seed * 0.075 - tail * (0.22 + 0.15 * cooling);
    float flight = max(0.0, t);
    float radius = (1.0 - exp(-2.9 * flight)) * (0.57 + 0.39 * seed) * mix(0.70, 1.0, u_motion);
    float z = 1.0 - 2.0 * (i + 0.5) / ${zh}.0;
    float planar = sqrt(max(0.0, 1.0 - z * z));
    p = vec3(vec2(cos(angle), sin(angle)) * planar, z * 0.26) * radius;
    p.y -= min(0.13, 0.026 * flight * flight) * u_motion;
    p.xy *= u_sparkExtent;

    float lifetime = 1.60 + 1.80 * cooling;
    float heat = 1.0 - smoothstep(0.23, lifetime, flight);
    vec2 photoDistance = abs(2.0 * p.xy / max(u_extent, vec2(0.001)));
    float outside = smoothstep(0.66, 1.02, max(photoDistance.x, photoDistance.y));
    float clearCenter = mix(1.0, mix(0.025, 1.0, outside), smoothstep(0.92, 1.84, u_age));
    v_alpha = smoothstep(0.0, 0.085, t) * heat * pow(1.0 - tail, 1.65) * clearCenter;
    v_alpha *= 0.86 + 0.14 * sin(i + u_age * 11.0);
    size = (0.65 + 0.74 * seed) * mix(1.0, 0.52, tail) * (0.53 + 0.47 * heat);
  }
  p.z *= min(u_sparkExtent.x, u_sparkExtent.y) * u_motion;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.0);
  gl_PointSize = clamp(size * u_sparkSize, 1.0, 6.0);
  float heatTint = 1.0 - smoothstep(0.85, 2.8, u_age);
  vec3 ember = mix(u_accent, vec3(1.0, 0.52, 0.23), 0.46);
  v_color = mix(ember, vec3(1.0, 0.94, 0.78), heatTint * (0.55 + seed * 0.45));
  v_alpha *= mix(0.4, 1.0, u_motion);
}
`,iS=`
varying vec3 v_color;
varying float v_alpha;
void main() {
  vec2 p = gl_PointCoord * 2.0 - 1.0;
  float alpha = v_alpha * (1.0 - smoothstep(0.25, 1.0, dot(p, p)));
  if (alpha < 0.008) discard;
  gl_FragColor = vec4(v_color, alpha);
}
`,zf=`
varying vec2 v_uv;
void main() { v_uv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }
`,sS=`
uniform sampler2D u_image;
uniform float u_detail;
varying vec2 v_uv;

void main() {
  vec4 photo = texture2D(u_image, v_uv);
  vec2 p = abs(v_uv * 2.0 - 1.0);
  float edge = 1.0 - smoothstep(0.68, 0.995, max(p.x, p.y) + 0.08 * min(p.x, p.y));
  float grain = fract(52.9829189 * fract(dot(floor(gl_FragCoord.xy), vec2(0.06711056, 0.00583715))));
  gl_FragColor = vec4(photo.rgb, photo.a * u_detail * edge * (0.90 + 0.08 * grain));
}
`;class rS{constructor(){this.shot=null,this.stage=new Zn,this.stage.visible=!1,this.uniforms={u_age:{value:0},u_extent:{value:new Gt},u_size:{value:2},u_sparkSize:{value:3},u_sparkExtent:{value:new Gt},u_motion:{value:1},u_detail:{value:0},u_accent:{value:new Kt}};const t=i=>new Re({uniforms:this.uniforms,vertexShader:i,fragmentShader:iS,transparent:!0,depthTest:!1,depthWrite:!1});this.photo=new As(new Be,t(eS)),this.sparks=new As(new Be,t(nS)),this.sparks.material.blending=fi;const n=new Float32Array(zh*wa*3);for(let i=0;i<zh;i++)for(let s=0;s<wa;s++){const r=(i*wa+s)*3;n[r]=i,n[r+1]=s/wa}this.sparks.geometry.setAttribute("position",new se(n,3)),this.backdrop=new De(new zi(1,1),new Re({uniforms:{u_age:this.uniforms.u_age},vertexShader:zf,fragmentShader:`
        uniform float u_age;
        varying vec2 v_uv;
        void main() {
          vec2 p = abs(v_uv * 2.0 - 1.0);
          float edge = 1.0 - smoothstep(0.56, 1.0, max(p.x, p.y) + 0.16 * min(p.x, p.y));
          float reveal = smoothstep(0.75, 1.5, u_age) * (1.0 - smoothstep(3.24, ${Oh}, u_age));
          gl_FragColor = vec4(0.009, 0.013, 0.023, edge * reveal * 0.78);
        }
      `,transparent:!0,depthTest:!1,depthWrite:!1})),this.detail=new De(new zi(1,1),new Re({uniforms:{u_detail:this.uniforms.u_detail,u_image:{value:null}},vertexShader:zf,fragmentShader:sS,transparent:!0,depthTest:!1,depthWrite:!1})),this.detail.visible=!1,this.photo.frustumCulled=!1,this.sparks.frustumCulled=!1,this.detail.renderOrder=1,this.photo.renderOrder=2,this.sparks.renderOrder=3,this.stage.add(this.backdrop,this.detail,this.photo,this.sparks)}clear(){var n;if(!this.shot)return;this.shot=null,this.stage.visible=!1,this.photo.geometry.dispose(),this.photo.geometry=new Be;const t=this.detail.material.uniforms.u_image;(n=t.value)==null||n.dispose(),t.value=null,this.detail.visible=!1}start(t,n){if(this.uniforms.u_motion.value=n?0:1,this.photo.geometry.setAttribute("position",new se(t.positions,3)),this.photo.geometry.setAttribute("aColor",new se(t.colors,3)),this.photo.geometry.setAttribute("aOpacity",new se(t.opacity,1)),t.source){const i=new Ne(t.source);i.needsUpdate=!0,this.detail.material.uniforms.u_image.value=i}this.shot={age:0,aspect:t.aspect,cols:t.width,rows:t.height,launched:!1,bursted:!1}}update(t,n,i,s,r,o,a,c){const l=this.shot;if(!l)return!1;if(l.age+=t,l.age>=Oh)return this.clear(),!1;const h=JM(n,i,l.aspect,r,o,a),u=n>0?Math.max(-.75,Math.min(.75,(h.x/n-.5)*1.5)):0;l.launched||(l.launched=!0,c==null||c("launch",{pan:u,big:o===1})),l.age>=br&&!l.bursted&&(l.bursted=!0,c==null||c("burst",{pan:u,big:o===1}));const d=HM/i,f=n/i<_m,m=f?n/2:n/(2*o),_=f&&o>1?i/(2*o):i*.43;return this.stage.position.set((h.x-n*.5)*d,(i*.5-h.y)*d,0),this.uniforms.u_extent.value.set(h.width*d,h.height*d),this.uniforms.u_sparkExtent.value.set(Math.min(h.x,n-h.x,m)*.94*d,Math.min(Math.min(h.y,i-h.y)*.94,_)*d),this.uniforms.u_sparkSize.value=Ni.clamp(i/240,2.3,4.6),this.uniforms.u_age.value=l.age,this.uniforms.u_size.value=Math.max(1.15,Math.min(h.width/l.cols,h.height/l.rows)*1.58),this.uniforms.u_accent.value.set(s).convertLinearToSRGB(),this.backdrop.scale.set(1.08*h.width*d,1.08*h.height*d,1),this.uniforms.u_detail.value=Ni.smoothstep(l.age,1.52,2.02)*(1-Ni.smoothstep(l.age,3.1,3.62)),this.detail.scale.set(h.width*d,h.height*d,1),this.detail.visible=this.uniforms.u_detail.value>.001&&this.detail.material.uniforms.u_image.value!==null,this.stage.visible=!0,!0}dispose(){for(const t of[this.backdrop,this.detail,this.photo,this.sparks])t.geometry.dispose(),t.material.dispose()}}class oS{constructor(t=()=>{},n=tS,i=r=>r(),s=()=>{}){this.onChange=t,this.decode=n,this.playWithoutPhotos=i,this.onSound=s,this.run=null,this.slots=[],this.scene=new Va,this.scene.visible=!1,this.camera=new En(gm,1,.1,30),this.camera.position.z=Tu}get playing(){return this.run!==null}get hasPhotos(){var t;return!!((t=this.run)!=null&&t.photos.length)}start(t,n=!1,i=!1){if(this.playing)return!1;const s=i?[]:null;if(s){for(let a=t.length;a>=6;a-=6)s.push(1,2,3);s.push(...ZM[t.length%6])}const r=s?Math.max(0,...s):Math.min(3,Math.ceil(t.length/6));for(;this.slots.length<r;){const a=new rS;this.slots.push(a),this.scene.add(a.stage)}const o={photos:[...t],slots:this.slots.slice(0,r),reducedMotion:n,index:0,shown:0,pending:[],groupSizes:s,group:null,loading:!1,launchDelay:0,plainStarted:!1};return this.run=o,this.onChange(!0),r&&this._loadNext(o),!0}stop(t="stopped"){if(!this.run)return;const{slots:n}=this.run,i=t==="completed"?{hadPhotos:this.hasPhotos}:void 0;this.run=null,this.scene.visible=!1;for(const s of n)s.clear();this.onChange(!1,t==="failed",i)}async _loadNext(t){t.loading=!0;const n=t.groupSizes?t.groupSizes.shift():1;for(;this.run===t&&t.pending.length<n&&t.index<t.photos.length;){let i;try{i=await this.decode(t.photos[t.index++])}catch{continue}this.run!==t||!i.positions.length||t.pending.push(i)}t.loading=!1,this.run===t&&!t.pending.length&&!t.group&&!this.scene.visible&&this.stop(t.shown>0?"completed":"failed")}update(t,n,i,s,r="#ffcf87"){var u,d;const o=this.run;if(!o||!n)return;if(!this.hasPhotos){o.plainStarted||(o.plainStarted=!0,this.playWithoutPhotos(()=>{this.run===o&&this.stop("completed")}));return}const a=!!o.groupSizes;a&&!o.group&&!o.loading&&o.pending.length&&(o.group={photos:o.pending,size:o.pending.length},o.pending=[]);const c=((u=o.group)==null?void 0:u.size)??o.slots.length,l=a?(d=o.group)==null?void 0:d.photos:o.pending;if(o.launchDelay=Math.max(0,o.launchDelay-t),l!=null&&l.length&&o.launchDelay===0){const f=o.slots.find(m=>!m.shot);f&&(f.start(l.shift(),o.reducedMotion),o.launchDelay=c>1?WM:0,o.shown++)}let h=!1;for(const[f,m]of o.slots.entries())m.update(t,i,s,r,f,c,a,this.onSound)&&(h=!0);!h&&o.group&&!o.group.photos.length&&(o.group=null),this.scene.visible=h,h&&this.camera.aspect!==i/s&&(this.camera.aspect=i/s,this.camera.updateProjectionMatrix()),!o.loading&&!o.pending.length&&(a||c>1||!h)&&(o.index<o.photos.length?this._loadNext(o):!h&&!o.group&&this.stop(o.shown>0?"completed":"failed"))}dispose(){this.stop();for(const t of this.slots)t.dispose()}}const aS="2027-01-01T00:00:00+08:00",cS="小王",hl=[{id:"tree",icon:"🎄",label:"星愿树",title:"2027 跨年花灯星愿树",themeHint:"newYearLantern"},{id:"puppy",icon:"🐶",label:"线条小狗",title:"线条小狗 · 恒隆飘雪 & 一支麦",themeHint:"pinkGold"},{id:"bears",icon:"🐼",label:"一二布布",title:"一二布布 · 西溪摇橹船 & 山姆",themeHint:"bubuCocoa"},{id:"jellycat",icon:"🥑",label:"Jellycat",title:"Jellycat · 嘉里城 & 汤源温泉",themeHint:"violetNebula"}],lS=[{id:"puppy",name:"线条小狗",chapterId:"day1",image:"images/sticker-puppy.png",position:[4.55,1.85,-3.55],scale:2.85,bobSpeed:2.35,bobAmp:.24,tiltAmp:.08,phase:.2,haloColor:"#ffd584",quotes:["小王！明天 17:00 恒隆广场北门有免费人工飘雪，小白和小金毛陪你去拍照！","恒隆高层连廊看西湖 + CRYBABY 旋转木马，晚上再去工联 CC 看一支麦脱口秀！","记得提前 30 分钟进一支麦抢中间好视野，笑到 2027 腹肌出来～","百井坊巷步行 3 分钟就能吃超满足平价小馆，省钱又好吃！"]},{id:"bears",name:"一二布布",chapterId:"day2",image:"images/sticker-bubu-yier.png",position:[0,1.62,-4.85],scale:2.75,bobSpeed:1.95,bobAmp:.18,tiltAmp:.065,phase:2.1,haloColor:"#ff9ec4",quotes:["周六全程 6km 内零绕路！一二看西溪干塘捕鱼，布布负责包摇橹船晒太阳～","中午喝热腾腾的西溪鱼汤饭，下午顺路逛山姆买草莓、瑞士卷和现烤烤鸡！","晚上直接把山姆现烤烤鸡拉回海创园在家炫，不排队还立省 ¥150+！","提前携程买西溪门票 ¥70/人，干塘节免费围观不花冤枉钱，超会过日子 🐻"]},{id:"jellycat",name:"Jellycat",chapterId:"day3",image:"images/sticker-jellycat.png",position:[-4.55,1.9,-3.55],scale:3.25,bobSpeed:2.15,bobAmp:.2,tiltAmp:.055,phase:4,haloColor:"#98f0df",quotes:["周日睡到自然醒逛 12.17 新开的杭州嘉里城，看免费「线趣奇旅」艺术展！","15:00 打车 10 分钟直达汤源温泉！8–12h 团购泡汤汗蒸，免费榴莲水果吃到爽 🥑","中午嘉里城千万别吃太饱，把胃留给汤源温泉的免费榴莲和水果自由！","泡得暖呼呼再去睡眠区躺平看剧，21:30 舒舒服服回海创园完美收官 ♨️"]}],hS=[{label:"今晚 12.31",detail:"月芽晚饭 + 北门花灯 ¥0 + 印象城 ¥0 + 交通",cost:"约 ¥210–250"},{label:"Day 1 (1.1)",detail:"恒隆飘雪 ¥0 + 两餐 + 一支麦 + 地铁",cost:"约 ¥450–500"},{label:"Day 2 (1.2)",detail:"西溪门票 + 摇橹船 + 鱼汤饭 + 打车",cost:"约 ¥400*"},{label:"Day 3 (1.3)",detail:"嘉里城看展 ¥0 + 简餐 + 汤源 8–12h 含餐",cost:"约 ¥630–830"}],bn=[{id:"intro",tab:"总览",sculpture:"tree",dateBadge:"12.31 晚 — 01.03 · 杭州 3.5 天",mascotImage:"images/scene-eve-xixi.jpg",mascotTag:"✨ 线条小狗 × 一二布布 × Jellycat 联合邀约",title:"小王，元旦 3.5 天零绕路快乐企划！",quote:"“跨年不扎堆、新商场逛齐、脱口秀 / 西溪湿地 / 山姆 / 高品质汤泉全拿下，而且几乎零绕路！3.5 天双人全包预估仅 ¥1,690–1,980（人均 ¥845–990）。”",highlights:[{icon:"🏮",label:"今晚 12.31｜跨年夜 · 约 ¥210–250",desc:"月芽晚饭 → 西溪北门花灯 → 西溪印象城热梗&梗超市"},{icon:"❄️",label:"Day 1 (1.1)｜恒隆 & 脱口秀 · 约 ¥450–500",desc:"恒隆免费出片 + 17:00 飘雪 + 一支麦小剧场"},{icon:"🚣",label:"Day 2 (1.2)｜西溪 & 山姆 · 约 ¥400*",desc:"干塘节免费围观 + 暖阳摇橹船 + 山姆囤烤鸡"},{icon:"♨️",label:"Day 3 (1.3)｜嘉里城 & 汤源 · 约 ¥630–830",desc:"新开业嘉里城看展 + 汤源温泉榴莲自由回血"}],tip:"💡 戳戳 3D 舞台上的线条小狗、一二布布或 Jellycat，触发 8 万粒子实时变形与行程播报！"},{id:"eve",tab:"今晚",sculpture:"tree",dateBadge:"12.31 周四跨年夜 · 18:00 出发",mascotImage:"images/scene-eve-xixi.jpg",mascotTag:"🏮 今晚照着走 · 先看室外花灯再钻印象城",title:"月芽晚饭 → 西溪花灯 → 西溪印象城",quote:"“⚠️ 西溪收费区 17:00 已停入园，今晚走免费区！先看室外花灯防 22:30 关灯，再钻暖和的印象城免费玩到 23:00 打烊！”",budgetBadge:"💰 今晚双人预估：约 ¥210–250",activities:[{id:"eve-yueya",time:"18:00–19:30",icon:"🍽️",label:"月芽餐厅吃跨年晚饭",sub:"西溪总店(C2-20)出门几步即北门花灯；海创园荆长路店吃完打车 10 分钟到",defaultChecked:!0},{id:"eve-lantern",time:"19:30–20:30",icon:"🏮",label:"西溪湿地北门花灯 & 慢生活街区（¥0）",sub:"19 号线西溪湿地北站 E2 口拍网红花灯树，沿河渚街散步拍夜景",defaultChecked:!0},{id:"eve-mall",time:"20:45–23:00",icon:"🎁",label:"西溪印象城免费薅羊毛到打烊（¥0）",sub:"21:00 加场「HOW！是热梗圆桌宴」找 8 NPC 赢券 → B1「沃！是梗超市」15 秒抢货 +「遛遛街」千灯廊合照",defaultChecked:!0},{id:"eve-home",time:"23:00 后",icon:"🏠",label:"回海创园暖气屋牵手倒数跨 2027",sub:"买点热饮小零食打车 10 分钟回家，避开强冷空气露天挨冻，幸福感十倍！",defaultChecked:!0}]},{id:"day1",tab:"Day 1",sculpture:"puppy",dateBadge:"1月1日 周五 · 10:30 地铁出发",mascotImage:"images/scene-day1-hanglung.jpg",mascotTag:"🐶 线条小狗主理 · 恒隆飘雪 + 一支麦小剧场",title:"恒隆免费出片 + 17:00 飘雪 + 脱口秀",quote:"“省钱核心：19 号线转 1/3 号线至武林广场 E 口（往返双人约 ¥24 不堵车）+ 百井坊巷平价美食 + 恒隆高颜值免费区 + 一支麦常规拼盘票！”",budgetBadge:"💰 Day 1 双人预估：约 ¥450–500",activities:[{id:"d1-hanglung",time:"11:30–17:30",icon:"🏙️",label:"杭州恒隆广场 WESTLAKE66（¥0 免费打卡）",sub:"高层连廊俯瞰西湖 + CRYBABY 粉色圣诞树&旋转木马 + 4F 露台星光雪屋 + 迪士尼商店（1F 腊肠小狗展 ¥68 含咖啡按需选）",defaultChecked:!0},{id:"d1-lunch",time:"午饭省钱",icon:"🍜",label:"步行 3 分钟拐进百井坊巷吃本地小馆",sub:"避开恒隆轻奢正餐，百井坊巷两人 ¥100–130 吃得超满足",defaultChecked:!0},{id:"d1-snow",time:"17:00 必卡",icon:"❄️",label:"恒隆北门迪士尼冬日小镇免费人工飘雪",sub:"周五 17:00 准点飘雪，和线条小狗一起拍冬日浪漫大片！",defaultChecked:!0},{id:"d1-comedy",time:"19:30–21:00",icon:"🎤",label:"一支麦小剧场（工联 CC 6 楼 614）",sub:"1 号线 1 站至龙翔桥吃简餐；携程 ¥96 起/人（双人 ¥192–240）⚠️ 无固定座，提前 30 分钟检票抢中间好视野！",defaultChecked:!0}]},{id:"day2",tab:"Day 2",sculpture:"bears",dateBadge:"1月2日 周六 · 09:45 全程 6km 内",mascotImage:"images/scene-day2-xixi-boat.jpg",mascotTag:"🐼🐻 一二布布主理 · 西溪干塘节 + 摇橹船 + 山姆",title:"西溪干塘节 + 暖阳摇橹船 + 山姆囤货",quote:"“省钱核心：携程提前买票 ¥70/人（双人 ¥140 省 ¥20）+ 干塘节免费围观立省近 ¥200 + 摇橹船 1h 精华线 + 晚饭直接炫山姆现烤烤鸡！”",budgetBadge:"💰 Day 2 双人预估：约 ¥400（山姆采购另算）",activities:[{id:"d2-gantang",time:"10:15–12:30",icon:"🐟",label:"西溪干塘节免费围观 + 热乎鱼汤饭",sub:"西溪人家展馆鱼塘/福堤永福桥西侧免费看捕鱼&逛年货市集（不下水立省近 ¥200），中午喝鱼汤饭约 ¥120",defaultChecked:!0},{id:"d2-boat",time:"13:00–14:30",icon:"🚣",label:"暖阳摇橹船 1h 精华线 + 梅林赏腊梅",sub:"挑最暖午后包船 ¥100/小时/船，晃悠水巷晒太阳，下船顺看初绽腊梅",defaultChecked:!0},{id:"d2-sams",time:"15:00–17:30",icon:"🛒",label:"西溪印象城 · 山姆会员商店囤货试吃",sub:"紧挨湿地打车几分钟直达！草莓 / 车厘子 / 瑞士卷 / 烤鸡清单拿下",defaultChecked:!0},{id:"d2-chicken",time:"晚餐在家",icon:"🍗",label:"回海创园在家啃刚出炉山姆烤鸡 + 熟食",sub:"打车 10 分钟拉回家，省一顿外食（省 ¥150+）还不用排队！",defaultChecked:!0}]},{id:"day3",tab:"Day 3",sculpture:"jellycat",dateBadge:"1月3日 周日 · 11:00 睡到自然醒",mascotImage:"images/scene-day3-onsen.jpg",mascotTag:"🥑🐰 Jellycat 主理 · 全新嘉里城 + 汤源温泉",title:"免费逛全新杭州嘉里城 + 汤源温泉回血",quote:"“省钱核心：中午少吃留肚子 + 汤源买 8–12h 团购不买 ¥500+ 过夜票 + 避开棋牌/电竞等收费项，把免费榴莲和冬季水果吃回本！”",budgetBadge:"💰 Day 3 双人预估：约 ¥630–830",activities:[{id:"d3-kerry",time:"11:30–14:30",icon:"🎨",label:"杭州嘉里城免费逛新商场 + 公共艺术展",sub:"5 号线杭氧站 C 口直达（12.17 刚开业）！看免费「线趣奇旅·塞吉布洛克」展 + 首店拍照；简餐垫肚子约 ¥80–100 别吃太饱",defaultChecked:!0},{id:"d3-onsen",time:"15:00–21:00",icon:"♨️",label:"汤源温泉（拱墅沈半路 201 号 · 5.0 分）",sub:"嘉里城打车 10–15 分钟！美团/点评/抖音比价 8–12h 含餐团购（双人 ¥450–650），泡汤汗蒸 + 免费榴莲水果畅吃 + 独立睡眠区躺平看剧",defaultChecked:!0},{id:"d3-finish",time:"21:30 收官",icon:"🌙",label:"暖呼呼打车回海创园，元旦完美收官",sub:"满电收假不留遗憾，把 2027 第一份松弛感直接拉满！",defaultChecked:!0}]},{id:"rsvp",tab:"签收",sculpture:"tree",dateBadge:"VIP INVITATION · 致小王",mascotImage:"images/scene-eve-xixi.jpg",mascotTag:"🎟️ 3.5 天双人总账 & 赴约签收台",title:"小王，这份杭州 3.5 天企划签收吗？",quote:"“不含山姆囤货，吃喝玩乐泡全包双人仅约 ¥1,690–1,980（人均 ¥845–990）！点击同意点亮 2027 跨年烟花并生成专属行程通行证～”"}],ul=[{mascotId:"puppy",badge:"🐶 线条小狗委屈巴巴",text:"小王！恒隆 17:00 人工飘雪和一支麦脱口秀都排好了，忍心拒绝小白吗 🥺",btnLabel:"我再犹豫一下下…"},{mascotId:"bears",badge:"🐼 一二一把拉住衣角",text:"西溪干塘节免费围观 + 暖阳摇橹船 + 山姆现烤烤鸡，不去血亏呀！",btnLabel:"其实有点心动了…"},{mascotId:"jellycat",badge:"🥑 Jellycat 紧急劝说",text:"汤源温泉的免费榴莲和冬季水果正在向你招手！快点发光按钮锁座 ♨️",btnLabel:"别诱惑我了…"},{mascotId:"bears",badge:"🐻 布布发出跨年预警",text:"今晚 18:00 月芽跨年饭 + 西溪北门花灯 + 梗超市 15 秒抢货即将发车 ⚠️",btnLabel:"手滑快按不住同意键了"},{mascotId:"puppy",badge:"🎉 三大 IP 全员包围成功",text:"逃跑失败！线条小狗、一二布布、Jellycat 全票通过：小王 3.5 天必须全勤出席！",btnLabel:"😆 好啦好啦准时赴约！",surrender:!0}],uS=[{id:"preset-eve",relPath:"images/scene-eve-xixi.jpg",title:"12.31 跨年夜 · 西溪北门花灯"},{id:"preset-day1",relPath:"images/scene-day1-hanglung.jpg",title:"Day 1 · 恒隆 17:00 飘雪"},{id:"preset-day2",relPath:"images/scene-day2-xixi-boat.jpg",title:"Day 2 · 西溪暖阳摇橹船"},{id:"preset-day3",relPath:"images/scene-day3-onsen.jpg",title:"Day 3 · 汤源温泉榴莲自由"},{id:"preset-puppy",relPath:"images/sticker-puppy.png",title:"线条小狗 · 马尔济斯 & 小金毛"},{id:"preset-bears",relPath:"images/sticker-bubu-yier.png",title:"一二布布 · 熊猫一二 & 棕熊布布"},{id:"preset-jellycat",relPath:"images/sticker-jellycat.png",title:"Jellycat · 牛油果 × 邦尼兔 × 咖啡杯"}];function dS(e){const n=document.createElement("canvas");n.width=256,n.height=256;const i=n.getContext("2d"),s=256/2,r=256/2,o=i.createRadialGradient(s,r,24,s,r,122);o.addColorStop(0,`${e}00`),o.addColorStop(.55,`${e}30`),o.addColorStop(.74,`${e}95`),o.addColorStop(.84,"#ffffffcc"),o.addColorStop(.92,`${e}35`),o.addColorStop(1,`${e}00`),i.fillStyle=o,i.fillRect(0,0,256,256);const a=new dm(n);return a.colorSpace=Ye,a}function fS(e,t){const i=document.createElement("canvas");i.width=640,i.height=640;const s=i.getContext("2d");return s?(s.drawImage(e,0,0,640,640),t&&(s.save(),s.translate(490,236),s.rotate(.21),s.textAlign="center",s.textBaseline="middle",s.fillStyle="#5a321a",s.font='800 30px "PingFang SC", "Hiragino Maru Gothic ProN", "Microsoft YaHei", sans-serif',t.length>3?(s.fillText(t.slice(0,2),0,-17),s.fillText(t.slice(2),0,19)):s.fillText(t,0,0),s.restore()),i):e}class pS{constructor(t){this.renderer=t,this.group=new Zn,this.actors=[],this.activeMascotId=null,this.hoveredMascotId=null,this.celebratingUntil=0,this.visibleAlpha=0,this._raycaster=new bu,this._pointer=new Gt,this._tmpVec=new U,this._planeGeom=new zi(1,1),this._ringGeom=new zi(2.55,2.55),this._ringGeom.rotateX(-Math.PI/2);for(const n of lS)this._createActor(n)}_createActor(t){var h,u,d;const n=new Zn;n.position.set(...t.position),n.visible=!1;const i=dS(t.haloColor),s=new Ls({map:i,transparent:!0,opacity:0,toneMapped:!1,depthWrite:!1,depthTest:!0,blending:fi}),r=new De(this._ringGeom,s);r.position.y=-t.position[1]+.16,n.add(r);const o=new Ne;o.colorSpace=Ye,o.generateMipmaps=!0,o.minFilter=hi,o.magFilter=ln,o.anisotropy=Math.min(8,((d=(u=(h=this.renderer)==null?void 0:h.capabilities)==null?void 0:u.getMaxAnisotropy)==null?void 0:d.call(u))||4);const a=new Ls({map:o,transparent:!0,opacity:0,alphaTest:.04,toneMapped:!1,depthWrite:!1,depthTest:!0,side:wn}),c=new De(this._planeGeom,a);c.scale.setScalar(t.scale),c.userData.mascotId=t.id,n.add(c),this.group.add(n);const l={def:t,root:n,spriteMesh:c,spriteMat:a,haloMesh:r,haloMat:s,haloTex:i,tex:o,ready:!1,basePos:new U(...t.position),pokeAge:10,quoteCursor:0,activeBoost:0,hoverBoost:0};this.actors.push(l),mm(t.image).then(({img:f})=>{o.image=fS(f,t.signText),o.needsUpdate=!0,l.ready=!0}).catch(()=>{})}setActiveMascot(t){this.activeMascotId=t||null}poke(t){const n=this.actors.find(r=>r.def.id===t);if(!n)return null;n.pokeAge=0;const i=n.def.quotes||[],s=i.length?i[n.quoteCursor++%i.length]:"";return{id:n.def.id,name:n.def.name,chapterId:n.def.chapterId,text:s,worldPos:n.root.position.clone().add(new U(0,.35,0))}}celebrate(t,n=6){this.celebratingUntil=Math.max(this.celebratingUntil,t+n);for(const i of this.actors)i.pokeAge=0}shouldRender(){return this.visibleAlpha>.01&&this.actors.some(t=>t.ready)}pickAtNDC(t,n,i){if(!this.shouldRender()||Math.abs(n)>1||Math.abs(i)>1)return null;this._raycaster.setFromCamera(this._pointer.set(n,i),t);const s=this.actors.filter(o=>o.ready&&o.root.visible).map(o=>o.spriteMesh),r=this._raycaster.intersectObjects(s,!1);return r.length&&r[0].object.userData.mascotId||null}setHoveredAtNDC(t,n,i){return this.hoveredMascotId=this.pickAtNDC(t,n,i),this.hoveredMascotId}getBubbleScreenPos(t,n,i,s){const r=this.actors.find(o=>o.def.id===t);return!r||!r.root.visible||(this._tmpVec.copy(r.root.position),this._tmpVec.y+=r.def.scale*.52,this._tmpVec.project(n),this._tmpVec.z<-1||this._tmpVec.z>1)?null:{x:(this._tmpVec.x*.5+.5)*i,y:(.5-this._tmpVec.y*.5)*s}}update(t,n,i,s,r,o=!1){const a=o?0:Ni.smoothstep(r,.58,.96)*(1-Ni.smoothstep(s,.04,.42));this.visibleAlpha+=(a-this.visibleAlpha)*(1-Math.exp(-t*8.5));const c=n<this.celebratingUntil;for(const l of this.actors){const h=l.ready&&this.visibleAlpha>.01;if(l.root.visible=h,!h)continue;l.pokeAge=Math.min(10,l.pokeAge+t);const u=this.activeMascotId===l.def.id,d=this.hoveredMascotId===l.def.id,f=1-Math.exp(-t*8);l.activeBoost+=((u?1:0)-l.activeBoost)*f,l.hoverBoost+=((d?1:0)-l.hoverBoost)*f;const m=n*(c?l.def.bobSpeed*1.9:l.def.bobSpeed)+l.def.phase,_=Math.abs(Math.sin(m)),g=Math.exp(-l.pokeAge*3.8),p=Math.abs(Math.sin(l.pokeAge*13))*g*.95,b=Math.sin(l.pokeAge*18)*g*.16,y=_*(c?l.def.bobAmp*2.1:l.def.bobAmp)+p+l.activeBoost*.28,v=-(l.activeBoost*.65+l.hoverBoost*.25);l.root.position.set(l.basePos.x,l.basePos.y+y,l.basePos.z+v),l.spriteMesh.lookAt(i.position.x,l.root.position.y,i.position.z);const I=Math.sin(m*.5)*(c?l.def.tiltAmp*2.1:l.def.tiltAmp);l.spriteMesh.rotation.z+=I+Math.sin(l.pokeAge*14)*g*.24;const S=l.def.scale*(1+l.activeBoost*.15+l.hoverBoost*.08),T=S*(1-_*.035-b),P=S*(1+_*.045+b);l.spriteMesh.scale.set(T,P,1),l.spriteMat.opacity=this.visibleAlpha*(.94+.06*l.activeBoost),l.haloMesh.position.y=-l.root.position.y+.14,l.haloMesh.rotation.y=n*.45+l.def.phase;const M=1+l.activeBoost*.3+l.hoverBoost*.14+Math.sin(m)*.05;l.haloMesh.scale.setScalar(M),l.haloMat.opacity=this.visibleAlpha*(.5+l.activeBoost*.42+l.hoverBoost*.2)}}dispose(){this._planeGeom.dispose(),this._ringGeom.dispose();for(const t of this.actors)t.tex.dispose(),t.spriteMat.dispose(),t.haloTex.dispose(),t.haloMat.dispose()}}const Gh="landscape-rotated";function Ir(){const e=globalThis.document;return(e==null?void 0:e.fullscreenElement)||(e==null?void 0:e.webkitFullscreenElement)||null}function vm(){const e=globalThis.document,t=e==null?void 0:e.documentElement;return!t||e.fullscreenEnabled===!1&&e.webkitFullscreenEnabled!==!0?!1:typeof t.requestFullscreen=="function"||typeof t.webkitRequestFullscreen=="function"}async function ym(){if(Ir())return!0;if(!vm())return!1;const e=globalThis.document.documentElement;try{return await(typeof e.requestFullscreen=="function"?e.requestFullscreen():e.webkitRequestFullscreen()),!0}catch{return!1}}async function xm(){if(!Ir())return!0;const e=globalThis.document;try{const t=e.exitFullscreen||e.webkitExitFullscreen;return typeof t!="function"?!1:(await t.call(e),!0)}catch{return!1}}function mS(e,t,n,i=()=>{}){if(!n)return;const s=window.matchMedia("(orientation: portrait)");let r=!1,o=s.matches?"intro":null,a=!1,c=!1,l=!1,h;const u=document.body.classList,d=()=>{const p=r&&s.matches,b=o==="intro",y=u.contains(Gh)!==p;u.toggle(Gh,p),u.toggle("mobile-playback",a),u.toggle("playback-controls-hidden",c),e.hidden=!a||c&&!b||!r&&(!o||!s.matches),e.classList.toggle("landscape-toggle-intro",b),t.hidden=!r&&!s.matches,e.textContent=t.textContent=r?"退出横屏":"横屏",y&&window.dispatchEvent(new Event("resize"))},f=p=>{a!==p&&(a=p,c=a,a||(window.clearTimeout(h),o=null),d(),i())},m=()=>{a&&(c=!c,d(),c&&i())},_=()=>{var p,b,y;if(window.clearTimeout(h),o=null,r=!r,d(),i(),r)ym().then(v=>{var I,S,T,P,M;if(!(!v||!r)){l=!0;try{(M=(P=(T=(S=(I=globalThis.screen)==null?void 0:I.orientation)==null?void 0:S.lock)==null?void 0:T.call(S,"landscape"))==null?void 0:P.catch)==null||M.call(P,()=>{})}catch{}}});else{try{(y=(b=(p=globalThis.screen)==null?void 0:p.orientation)==null?void 0:b.unlock)==null||y.call(b)}catch{}(l||Ir())&&(l=!1,xm())}},g=()=>{Ir()||(l=!1)};return typeof document.addEventListener=="function"&&(document.addEventListener("fullscreenchange",g),document.addEventListener("webkitfullscreenchange",g)),e.addEventListener("click",_),t.addEventListener("click",_),s.addEventListener("change",d),d(),s.matches&&(h=window.setTimeout(()=>{o="corner",d()},4e3)),{setPlaying:f,toggleControls:m}}function Vh(){return document.body.classList.contains(Gh)}function Gf(e,t,n){const i=e.getBoundingClientRect();return Vh()?[n-i.top,i.right-t]:[t-i.left,n-i.top]}const nn=(e,t,n)=>Math.max(t,Math.min(n,e)),Vf=3.46,dl=`
varying vec2 vUv;
void main() {
  vUv = uv;
  gl_Position = vec4(position.xy, 0.0, 1.0);
}
`,gS=`
uniform sampler2D u_scene;
uniform float u_threshold;
varying vec2 vUv;

void main() {
  vec3 c = texture2D(u_scene, vUv).rgb;
  gl_FragColor = vec4(max(c - vec3(u_threshold), vec3(0.0)), 1.0);
}
`,_S=`
uniform sampler2D u_tex;
uniform vec2 u_step;
varying vec2 vUv;

void main() {
  vec3 c = texture2D(u_tex, vUv).rgb * 0.2270270;
  c += texture2D(u_tex, vUv + u_step * 1.3846154).rgb * 0.3162162;
  c += texture2D(u_tex, vUv - u_step * 1.3846154).rgb * 0.3162162;
  c += texture2D(u_tex, vUv + u_step * 3.2307692).rgb * 0.0702703;
  c += texture2D(u_tex, vUv - u_step * 3.2307692).rgb * 0.0702703;
  gl_FragColor = vec4(c, 1.0);
}
`,vS=`
uniform sampler2D u_scene;
uniform sampler2D u_bloom;
uniform float u_bloomStrength;
uniform float u_exposure;
uniform float u_aspect;
uniform vec3 u_skyBase;
uniform vec3 u_skyGlow;
uniform vec3 u_floorHaze;
uniform float u_time;
varying vec2 vUv;

void main() {
  vec3 hdr = texture2D(u_scene, vUv).rgb
           + texture2D(u_bloom, vUv).rgb * u_bloomStrength;
  vec3 color = vec3(1.0) - exp(-max(hdr, vec3(0.0)) * u_exposure);
  color = pow(color, vec3(1.04));

  vec2 uv = (vUv - 0.5) * vec2(u_aspect, 1.0);
  vec3 sky = u_skyBase + u_skyGlow * exp(-dot(uv, uv) * 1.3);
  vec2 floorCloud = uv - vec2(0.0, -0.34);
  float haze = exp(-((floorCloud.x * floorCloud.x) / 0.21 + (floorCloud.y * floorCloud.y) / 0.045));
  sky += u_floorHaze * haze;

  float vig = 1.0 - 0.24 * smoothstep(0.28, 1.32, length(uv));
  vec3 finalCol = (color + sky) * vig;
  float ign = fract(52.9829189 * fract(dot(gl_FragCoord.xy + fract(u_time * 13.7) * 64.0, vec2(0.06711056, 0.00583715))));
  finalCol += (ign - 0.5) * (1.35 / 255.0);
  gl_FragColor = vec4(max(finalCol, vec3(0.0)), 1.0);
}
`;class yS{constructor(t,n={}){this.canvas=t,this.onStatus=n.onStatus||(()=>{}),this.onError=n.onError||(()=>{}),this.onSpark=n.onSpark||(()=>{}),this.onCanvasTap=n.onCanvasTap||(()=>{}),this.onIntroStart=n.onIntroStart||(()=>{}),this.onFirstFrame=n.onFirstFrame||(()=>{}),this._firstFrameRendered=!1,this.onIntroReveal=n.onIntroReveal||(()=>{}),this.onIntroComplete=n.onIntroComplete||(()=>{}),this.onFocusChange=n.onFocusChange||(()=>{}),this.onReticleUpdate=n.onReticleUpdate||(()=>{}),this.onPhotoFireworksChange=n.onPhotoFireworksChange||(()=>{}),this.onSculptureChange=n.onSculptureChange||(()=>{}),this.onMascotPoke=n.onMascotPoke||(()=>{}),this.onBubbleTrack=n.onBubbleTrack||(()=>{}),this.playFireworksWithoutPhotos=n.playFireworksWithoutPhotos||(s=>s()),this.onFireworkSound=n.onFireworkSound||(()=>{}),this.mobile=window.matchMedia("(pointer: coarse)").matches||Math.min(window.innerWidth,window.innerHeight)<650,this.quality="medium",this.themeId="newYearLantern",this.targetTheme=Is[this.themeId],this.sculptureId="tree",this.activeBubbleMascotId=null,this.stageOffsetX=0,this.targetStageOffsetX=0,this.stageOffsetY=0,this.targetStageOffsetY=0,this._userOrbitedMascot=!1,this.lerpState={palette:this.targetTheme.palette.map(s=>new U(...s)),starBody:new U(...this.targetTheme.starBody),starCore:new U(...this.targetTheme.starCore),skyBase:new U(...this.targetTheme.skyBase),skyGlow:new U(...this.targetTheme.skyGlow),floorHaze:new U(...this.targetTheme.floorHaze),ribbonColor:new U(...this.targetTheme.ribbonColor)},this.mode="TREE",this.modeBeforeFocus="TREE",this.focusedPhotoId=null,this.hoveredPhotoId=null,this.photoFocusFromPinch=!1,this.photoReleaseAt=1/0,this.gesturePerformanceMode=!1,this._handAim=new Gt,this._reticleVisible=!1,this.scatterFactor=0,this.countdownElapsed=null,this.fireworkCountdown=!1,this.autoRotate=!0,this.introDuration=3.6,this.introElapsed=0,this.introProgress=0,this.introStarBurstDone=!1,this.introUiRevealed=!1,this.introCompleted=!1;const i=this._defaultDistance();this.yaw=-Math.PI*.85,this.pitch=.2,this.distance=i*1.22,this.targetYaw=-Math.PI/2,this.targetPitch=.36,this.targetDistance=i,this.lastPortrait=this._isPortraitPhone(),this.elapsed=0,this.lastTs=0,this.active=!0,this.rafId=0,this.renderW=0,this.renderH=0,this.fpsFrames=0,this.fpsWindowStart=performance.now(),this.currentFps=0,this.dragging=new Map,this.lastPinchDist=0,this.pointerDownMeta=null,this._handDetected=!1,this._handSmoothX=null,this._handSmoothY=null,this._handMovingX=!1,this._handMovingY=!1,this._tmpVec=new U,this._crownVec=new U(0,9.93,0),this._raycaster=new bu,this._ndc=new Gt,this._hitPlane=new is,this._hitPoint=new U,this._camDir=new U,this._initRenderer(),this._initScene(),this._initPostprocessing(),this._bindEvents(),this.setQuality(this.quality),this._resize(),this._startLoop()}_isPortraitPhone(){return this.mobile&&this.canvas.clientHeight>this.canvas.clientWidth*1.1}_defaultDistance(){return this._isPortraitPhone()?22:23}_initRenderer(){this.renderer=new lM({canvas:this.canvas,antialias:!1,alpha:!1,depth:!0,stencil:!1,powerPreference:"high-performance",preserveDrawingBuffer:!1}),this.renderer.toneMapping=ki,this.renderer.outputColorSpace=Ye,this.renderer.autoClear=!1;const t=this.renderer.getContext();this.starPointLimit=t.getParameter(t.ALIASED_POINT_SIZE_RANGE)[1]}_initScene(){this.scene=new Va,this.photoScene=new Va,this.camera=new En(47,1,.1,180),this.treeParticles=new wM(this.targetTheme),this.ribbonMesh=new CM(this.targetTheme),this.sparkBurst=new LM,this.shootingStars=[1.5,4,6.5].map(t=>new UM(t)),this.photoWall=new kM(this.renderer),this.mascotStage=new pS(this.renderer),this.photoFireworks=new oS((t,n,i)=>{i?(i.hadPhotos&&(this.scatterFactor=1),this.setMode("SCATTER")):!t&&this.fireworkCountdown&&this.cancelCountdown(),this.onPhotoFireworksChange(t,n)},void 0,this.playFireworksWithoutPhotos,this.onFireworkSound),this.scene.add(this.treeParticles.group),this.scene.add(this.ribbonMesh.mesh),this.scene.add(this.sparkBurst.points),this.scene.add(...this.shootingStars.map(t=>t.mesh)),this.photoScene.add(this.treeParticles.starDepthPoints),this.photoScene.add(this.mascotStage.group),this.photoScene.add(this.photoWall.group)}_initPostprocessing(){this.postScene=new Va,this.postCamera=new om(-1,1,1,-1,0,1),this.extractMat=new Re({uniforms:{u_scene:{value:null},u_threshold:{value:.56}},vertexShader:dl,fragmentShader:gS,depthTest:!1,depthWrite:!1}),this.blurMat=new Re({uniforms:{u_tex:{value:null},u_step:{value:new Gt(.002,0)}},vertexShader:dl,fragmentShader:_S,depthTest:!1,depthWrite:!1}),this.compositeMat=new Re({uniforms:{u_scene:{value:null},u_bloom:{value:null},u_bloomStrength:{value:.44},u_exposure:{value:.92},u_aspect:{value:1},u_skyBase:{value:new U(...this.targetTheme.skyBase)},u_skyGlow:{value:new U(...this.targetTheme.skyGlow)},u_floorHaze:{value:new U(...this.targetTheme.floorHaze)},u_time:{value:0}},vertexShader:dl,fragmentShader:vS,depthTest:!1,depthWrite:!1}),this.quadMesh=new De(new zi(2,2),this.compositeMat),this.quadMesh.frustumCulled=!1,this.postScene.add(this.quadMesh),this.mainTarget=null,this.bloomA=null,this.bloomB=null,this.bloomReady=!1}_makeRenderTarget(t,n,i){return new us(t,n,{type:i?Xr:mi,minFilter:ln,magFilter:ln,wrapS:Di,wrapT:Di,depthBuffer:!1,stencilBuffer:!1})}_rebuildTargets(t,n){var r,o,a;(r=this.mainTarget)==null||r.dispose(),(o=this.bloomA)==null||o.dispose(),(a=this.bloomB)==null||a.dispose();const i=this.renderer.getContext(),s=this.renderer.capabilities.isWebGL2&&!!(i.getExtension("EXT_color_buffer_float")||i.getExtension("EXT_color_buffer_half_float"));this.mainTarget=this._makeRenderTarget(t,n,s),this.bloomA=this._makeRenderTarget(Math.max(1,t>>2),Math.max(1,n>>2),s),this.bloomB=this._makeRenderTarget(Math.max(1,t>>2),Math.max(1,n>>2),s),this.bloomReady=!0}_emitStatus(t){this.onStatus({count:this.treeParticles.particleCount,ms:t,mode:this.mode,theme:this.targetTheme.name,fps:this.currentFps})}setQuality(t){const n=Sa[t]||Sa.medium;this.quality=n.id;const i=this.mobile?n.scaleMobile:n.scaleDesktop,s=performance.now(),r=this.treeParticles.rebuild(i,n.sizeBoost),o=Math.round(performance.now()-s);this._resize(),this.onStatus({count:r,ms:o,mode:this.mode,theme:this.targetTheme.name,fps:this.currentFps})}setTheme(t){Is[t]&&(this.themeId=t,this.targetTheme=Is[t],this.photoWall.setThemeAccent(this.targetTheme.accent),this._emitStatus())}setMode(t){this.photoFireworks.stop(),this.cancelCountdown(),t!=="FOCUS"?(this.focusedPhotoId=null,this.hoveredPhotoId=null,this.photoFocusFromPinch=!1,this.photoReleaseAt=1/0,this.mode=t==="SCATTER"?"SCATTER":"TREE",this.modeBeforeFocus=this.mode):this.mode="FOCUS",this.mode!=="SCATTER"&&(this._reticleVisible=!1,this.onReticleUpdate({visible:!1})),this.onFocusChange(this.focusedPhotoId),this._emitStatus()}startCountdown(){this.mode==="TREE"&&(this.treeParticles.prepareCountdown(),this.countdownElapsed=0,this.countdownReducedMotion=window.matchMedia("(prefers-reduced-motion: reduce)").matches)}startPhotoFireworks(){const t=this.photoWall.items.map(i=>i.dataUrl).filter(Boolean);this.setMode("TREE");const n=window.matchMedia("(prefers-reduced-motion: reduce)").matches;return this.fireworkCountdown=this.photoFireworks.start(t,n,this.mobile),this.fireworkCountdown}cancelCountdown(){this.countdownElapsed=null,this.fireworkCountdown=!1}_advanceCountdown(t,n){if(!this.fireworkCountdown)return;if(this.countdownElapsed===null){n&&this.startCountdown();return}this.countdownElapsed+=t;const i=this.photoFireworks.hasPhotos?3:Vf;this.countdownElapsed>=i&&this.cancelCountdown()}setSculpture(t,{focusCamera:n=!0}={}){const i=t==="cat"?"jellycat":t,s=["tree","puppy","bears","jellycat"].includes(i)?i:"tree";this.mode!=="TREE"&&this.setMode("TREE");const r=this.treeParticles.setSculpture(s);if(this.sculptureId=s,this.mascotStage.setActiveMascot(s==="tree"?null:s),this._userOrbitedMascot=!1,n)if(s==="tree")this.targetPitch=.3;else{const o=Math.round((this.yaw+Math.PI/2)/(Math.PI*2));this.targetYaw=-Math.PI/2+o*Math.PI*2,this.targetPitch=.19}if(r){const o=new U(0,5.2,0);this.sparkBurst.trigger(o,this.targetTheme.sparkColors),this.treeParticles.triggerPulse(o)}return this.onSculptureChange(s),this._emitStatus(),r}setStageOffsetX(t){this.targetStageOffsetX=Number(t)||0}setStageOffsetY(t){this.targetStageOffsetY=Number(t)||0}pokeMascot(t){const n=this.mascotStage.poke(t);return n?(this.activeBubbleMascotId=t,this.sparkBurst.trigger(n.worldPos,this.targetTheme.sparkColors),this.treeParticles.triggerPulse(n.worldPos),n):null}celebrateMascots(t=6.5){this.mascotStage.celebrate(this.elapsed,t),this.sparkBurst.trigger(new U(0,6.2,-1.5),this.targetTheme.sparkColors),this.treeParticles.triggerPulse(new U(0,5.5,0))}_updateTree(t,n){const i=this.countdownElapsed??-1,s=this.fireworkCountdown?Ni.smoothstep(i,3,Vf):0;let r=Math.min(3,i);r>=0&&this.countdownReducedMotion&&(r=Math.min(3,Math.floor(r)+.75));const o=Math.max(this.scatterFactor,nn(r/.65,0,1)*(1-s),this.treeParticles.sculptureSpinMix);this.treeParticles.update(t,this.elapsed,n,this.scatterFactor,this.introProgress,r,s),this.ribbonMesh.update(this.elapsed,o,this.lerpState.ribbonColor,this.introProgress)}resolvePhotoAtNDC(t,n,i=0){const s=this.treeParticles.starBodyDepthAtNDC(this.camera,t,n,this.renderW,this.renderH,this.starPointLimit);return this.photoWall.pickAtScreenPoint(this.camera,t,n,this.canvas.clientHeight,i,s)}resolveHandPhotoAtNDC(t,n){return this.resolvePhotoAtNDC(t,n,10)}focusPhoto(t,n=!1){return!t||!this.photoWall.hasVisiblePhotos()||!this.photoWall.items.some(i=>i.id===t)?!1:(this.photoFireworks.stop(),this.mode!=="FOCUS"&&(this.modeBeforeFocus=this.mode),this.focusedPhotoId=t,this.hoveredPhotoId=null,this._reticleVisible=!1,this.photoFocusFromPinch=n,this.photoReleaseAt=1/0,this.mode="FOCUS",this.targetYaw=this.yaw,this.targetPitch=this.pitch,this.targetDistance=this.distance,this.onReticleUpdate({visible:!1}),this.onFocusChange(t),this._emitStatus(),!0)}grabNearestPhoto(t=0,n=0,i=!1){if(!this.photoWall.hasVisiblePhotos())return!1;let s=null;if(i){if(this.mode!=="SCATTER")return!1;const r=this._reticleVisible?this._handAim:null;if(s=r&&this.hoveredPhotoId,!s)return this.triggerSparkAtNDC(r?r.x*2-1:t,r?1-r.y*2:n),!1}else s=this.photoWall.pickNearestToScreenPoint(this.camera,t,n,this.focusedPhotoId);return s?this.focusPhoto(s,i):!1}releasePinchedPhoto(){if(this.mode!=="FOCUS"||!this.photoFocusFromPinch)return;this.photoFocusFromPinch=!1;const t=this.photoWall.focusFlipRemaining(this.focusedPhotoId);t>0?this.photoReleaseAt=this.elapsed+t+.55:this.exitFocus()}exitFocus(t){if(this.mode!=="FOCUS"&&!this.focusedPhotoId)return;const n=t||this.modeBeforeFocus||"TREE";this.focusedPhotoId=null,this.photoFocusFromPinch=!1,this.photoReleaseAt=1/0,this.mode=n==="SCATTER"?"SCATTER":"TREE",this.onFocusChange(null),this._emitStatus()}setAutoRotate(t){this.autoRotate=!!t}resetView(){this.focusedPhotoId=null,this.targetYaw=-Math.PI/2,this.targetPitch=.36,this.targetDistance=this._defaultDistance(),this.setMode("TREE")}replayIntro(){this.focusedPhotoId=null,this.setMode("TREE"),this.introElapsed=0,this.introProgress=0,this.introStarBurstDone=!1,this.introUiRevealed=!1,this.introCompleted=!1;const t=this._defaultDistance();this.yaw=-Math.PI*.85,this.pitch=.2,this.distance=t*1.22,this.targetYaw=-Math.PI/2,this.targetPitch=.36,this.targetDistance=t,this.onIntroStart()}triggerSparkAtClient(t,n){this._setPointerNDC(t,n),this.triggerSparkAtNDC(this._ndc.x,this._ndc.y)}_setPointerNDC(t,n){const[i,s]=Gf(this.canvas,t,n);this._ndc.x=i/Math.max(1,this.canvas.clientWidth)*2-1,this._ndc.y=1-s/Math.max(1,this.canvas.clientHeight)*2}triggerSparkAtNDC(t,n){this._ndc.set(nn(t,-.95,.95),nn(n,-.95,.95)),this._raycaster.setFromCamera(this._ndc,this.camera);const i=this._isPortraitPhone()?5.15:4.35;this._tmpVec.set(0,i,0),this.camera.getWorldDirection(this._camDir),this._hitPlane.setFromNormalAndCoplanarPoint(this._camDir.negate(),this._tmpVec),this._raycaster.ray.intersectPlane(this._hitPlane,this._hitPoint)?(this._hitPoint.x=nn(this._hitPoint.x,-8,8),this._hitPoint.y=nn(this._hitPoint.y,.3,10.6),this._hitPoint.z=nn(this._hitPoint.z,-8,8)):this._hitPoint.copy(this._tmpVec),this.sparkBurst.trigger(this._hitPoint,this.targetTheme.sparkColors),this.treeParticles.triggerPulse(this._hitPoint),this.onSpark(this._hitPoint)}applyHandInput(t,n){const i=!!(t!=null&&t.detected&&this.mode==="SCATTER"&&this.photoWall.shouldRender());if(i){const s=this._handAim;if(!this._reticleVisible)s.set(t.pointerX,t.pointerY);else if(!t.aimFrozen){const o=t.pointerX-s.x,a=t.pointerY-s.y,c=Math.hypot(o*this.canvas.clientWidth,a*this.canvas.clientHeight);if(c>2.5){const l=14+8*nn((c-8)/48,0,1),h=(1-Math.exp(-n*l))*(1-2.5/c);s.x+=o*h,s.y+=a*h}}const r=this.hoveredPhotoId;this.hoveredPhotoId=this.resolveHandPhotoAtNDC(s.x*2-1,1-s.y*2),this.hoveredPhotoId&&!r&&(this.targetYaw=this.yaw,this.targetPitch=this.pitch,this.targetDistance=this.distance),this._reticleVisible=!0,this.onReticleUpdate({visible:!0,x:s.x,y:s.y,locked:!!this.hoveredPhotoId,pinching:!!t.pinching})}else this.hoveredPhotoId=null,this._reticleVisible=!1,this.onReticleUpdate({visible:!1});if(!t||!t.detected){this._handDetected=!1,this._handSmoothX=null,this._handSmoothY=null,this._handMovingX=!1,this._handMovingY=!1;return}if(this._handDetected=!0,this.mode==="FOCUS"||t.pinching||i&&(t.aimFrozen||this.hoveredPhotoId)){this._handSmoothX=t.x,this._handSmoothY=t.y,this._handMovingX=!1,this._handMovingY=!1;return}if(this._handSmoothX==null||this._handSmoothY==null)this._handSmoothX=t.x,this._handSmoothY=t.y,this._handMovingX=!1,this._handMovingY=!1;else{const c=1-Math.exp(-n*18),l=t.x-this._handSmoothX;if(!this._handMovingX&&Math.abs(l)>.016&&(this._handMovingX=!0),this._handMovingX)if(Math.abs(l)<=.002)this._handSmoothX=t.x,this._handMovingX=!1;else{const u=nn(l*c,-.25,.25);this._handSmoothX+=u,this.targetYaw-=u*2.72}const h=t.y-this._handSmoothY;if(!this._handMovingY&&Math.abs(h)>.016&&(this._handMovingY=!0),this._handMovingY)if(Math.abs(h)<=.002)this._handSmoothY=t.y,this._handMovingY=!1;else{const u=nn(h*c,-.25,.25);this._handSmoothY+=u,this.targetPitch=nn(this.targetPitch+u*.98,-.08,1.12)}}if(t.zoomFactor!==null&&t.zoomFactor!==void 0&&this.mode!=="FOCUS"){const s=33.5-t.zoomFactor*17.5,r=1-Math.exp(-n*4.5);this.targetDistance=nn(this.targetDistance+(s-this.targetDistance)*r,12,36)}}captureTreePosterFrame(){const t=this.yaw,n=this.pitch,i=this.distance,s=this.scatterFactor,r=this.introProgress,o=this.photoWall.visible,a=this.photoWall.anyOpacityVisible,c=this.photoWall.group.visible,l=this.renderH*.5/Math.tan(47*Math.PI/360);try{this.yaw=-Math.PI/2,this.pitch=.22,this.distance=25.5,this.scatterFactor=0,this.introProgress=1,this.photoWall.setVisible(!1),this.treeParticles.update(0,this.elapsed,l,0,1),this.ribbonMesh.update(this.elapsed,0,this.lerpState.ribbonColor,1),this._updateCamera(!1),this._renderFrame(!1);const h=this.renderer.domElement,u=document.createElement("canvas");u.width=h.width,u.height=h.height;const d=u.getContext("2d");if(!d)throw new Error("无法创建海报画布");return d.drawImage(h,0,0),u}finally{this.yaw=t,this.pitch=n,this.distance=i,this.scatterFactor=s,this.introProgress=r,this.photoWall.visible=o,this.photoWall.anyOpacityVisible=a,this.photoWall.group.visible=c,this._updateTree(0,l),this._updateCamera(),this._renderFrame()}}captureScreenshot(t,n){this._updateCamera(),this._renderFrame();const i=this.renderer.domElement,s=document.createElement("canvas");s.width=i.width,s.height=i.height;const r=s.getContext("2d");if(!r)throw new Error("无法创建图片绘图环境");if(r.drawImage(i,0,0),t&&n){const o=s.width/Math.max(1,this.canvas.clientWidth),a=s.height/Math.max(1,this.canvas.clientHeight),c=n.rect,l=Vh(),[h,u]=Gf(this.canvas,l?c.right:c.left,c.top),d=l?c.width:c.height,f=Math.max(16,parseFloat(n.fontSize)*o);r.save(),r.font=`italic ${f}px ${n.fontFamily}`,r.fillStyle=n.color,r.shadowColor=n.glowColor,r.shadowBlur=14*o,r.textBaseline="alphabetic";const m=n.centered?s.width/2:h*o;r.textAlign=n.centered?"center":"left",r.fillText(t,m,(u+d*.8)*a),r.restore()}s.toBlob(o=>{if(!o)return;const a=URL.createObjectURL(o),c=document.createElement("a");c.href=a,c.download=`Christmas-Tree-${this.themeId}.png`,document.body.appendChild(c),c.click(),c.remove(),setTimeout(()=>URL.revokeObjectURL(a),1500)},"image/png")}_lerpTheme(t){const n=1-Math.exp(-t*5.2),i=this.targetTheme,s=this._tmpVec;for(let o=0;o<5;o++)s.set(i.palette[o][0],i.palette[o][1],i.palette[o][2]),this.lerpState.palette[o].lerp(s,n);this.lerpState.starBody.lerp(s.set(...i.starBody),n),this.lerpState.starCore.lerp(s.set(...i.starCore),n),this.lerpState.skyBase.lerp(s.set(...i.skyBase),n),this.lerpState.skyGlow.lerp(s.set(...i.skyGlow),n),this.lerpState.floorHaze.lerp(s.set(...i.floorHaze),n),this.lerpState.ribbonColor.lerp(s.set(...i.ribbonColor),n),this.treeParticles.setLerpedTheme(this.lerpState.palette,this.lerpState.starBody,this.lerpState.starCore,this.lerpState.skyGlow);const r=this.compositeMat.uniforms;r.u_skyBase.value.copy(this.lerpState.skyBase),r.u_skyGlow.value.copy(this.lerpState.skyGlow),r.u_floorHaze.value.copy(this.lerpState.floorHaze)}_updateCamera(t=!0){const n=Math.cos(this.pitch),i=Math.sin(this.pitch),s=Math.cos(this.yaw),r=Math.sin(this.yaw),o=(this._isPortraitPhone()?5.15:4.35)+(t?this.stageOffsetY*(1-this.scatterFactor):0),a=t&&!this.mobile&&window.innerWidth>820?nn((this.camera.aspect-1.1)/.45,0,1):0,c=this.distance/(1+.1*a*(1-this.scatterFactor)),l=t?this.stageOffsetX*(1-this.scatterFactor):0;this.camera.position.set(l+c*n*s,o+c*i,c*n*r),this.camera.lookAt(l,o,0)}setGesturePerformanceMode(t){const n=!!t;this.gesturePerformanceMode!==n&&(this.gesturePerformanceMode=n,this._resize())}_resize(){const t=Math.max(1,this.canvas.clientWidth||window.innerWidth),n=Math.max(1,this.canvas.clientHeight||window.innerHeight),i=Sa[this.quality]||Sa.medium;let s=Math.min(window.devicePixelRatio||1,this.mobile?Math.min(1.2,i.maxDpr):i.maxDpr),r=this.mobile?960:i.maxDim;this.gesturePerformanceMode&&(s=Math.min(s,this.mobile?.95:1.15),r=Math.min(r,this.mobile?760:1280));let o=Math.max(1,Math.round(t*s)),a=Math.max(1,Math.round(n*s));const c=Math.min(1,r/Math.max(o,a));o=Math.max(1,Math.round(o*c)),a=Math.max(1,Math.round(a*c));const l=this._isPortraitPhone();l!==this.lastPortrait&&(this.lastPortrait=l,this.targetDistance=this._defaultDistance()),!(o===this.renderW&&a===this.renderH)&&(this.renderW=o,this.renderH=a,this.renderer.setPixelRatio(1),this.renderer.setSize(o,a,!1),this._rebuildTargets(o,a),this.camera.aspect=o/a,this.camera.updateProjectionMatrix(),this.compositeMat.uniforms.u_aspect.value=o/a)}_renderFrame(t=!0){const n=t&&this.photoFireworks.hasPhotos&&!this.fireworkCountdown;this.treeParticles.setTreeVisible(!n),this.ribbonMesh.mesh.visible=!n,this.renderer.setRenderTarget(this.mainTarget),this.renderer.setClearColor(0,1),this.renderer.clear(!0,!1,!1),this.renderer.render(this.scene,this.camera),this.bloomReady&&(this.extractMat.uniforms.u_scene.value=this.mainTarget.texture,this.quadMesh.material=this.extractMat,this.renderer.setRenderTarget(this.bloomA),this.renderer.clear(!0,!1,!1),this.renderer.render(this.postScene,this.postCamera),this.blurMat.uniforms.u_tex.value=this.bloomA.texture,this.blurMat.uniforms.u_step.value.set(1/this.bloomA.width,0),this.quadMesh.material=this.blurMat,this.renderer.setRenderTarget(this.bloomB),this.renderer.render(this.postScene,this.postCamera),this.blurMat.uniforms.u_tex.value=this.bloomB.texture,this.blurMat.uniforms.u_step.value.set(0,1/this.bloomB.height),this.renderer.setRenderTarget(this.bloomA),this.renderer.render(this.postScene,this.postCamera)),this.compositeMat.uniforms.u_scene.value=this.mainTarget.texture,this.compositeMat.uniforms.u_bloom.value=this.bloomReady?this.bloomA.texture:this.mainTarget.texture,this.quadMesh.material=this.compositeMat,this.renderer.setRenderTarget(null),this.renderer.render(this.postScene,this.postCamera),!n&&(this.photoWall.shouldRender()||this.mascotStage.shouldRender())&&(this.renderer.clearDepth(),this.renderer.render(this.photoScene,this.camera)),t&&this.photoFireworks.scene.visible&&this.renderer.render(this.photoFireworks.scene,this.photoFireworks.camera)}_bindEvents(){this._onResize=()=>this._resize(),window.addEventListener("resize",this._onResize),this._onVisibility=()=>{this.lastTs=0},document.addEventListener("visibilitychange",this._onVisibility),this._onContextLost=t=>{t.preventDefault(),this.active=!1,this.onError("图形上下文丢失，请刷新页面重新加载星河。")},this.canvas.addEventListener("webglcontextlost",this._onContextLost),this._onPointerDown=t=>{try{this.canvas.setPointerCapture(t.pointerId)}catch{}if(this.dragging.set(t.pointerId,[t.clientX,t.clientY]),this.dragging.size===1?this.pointerDownMeta={x:t.clientX,y:t.clientY,t:performance.now(),moved:!1}:this.pointerDownMeta=null,this.dragging.size===2){const n=[...this.dragging.values()];this.lastPinchDist=Math.hypot(n[0][0]-n[1][0],n[0][1]-n[1][1])}},this._onPointerMove=t=>{if(!this.dragging.has(t.pointerId)){if(t.pointerType==="mouse"&&this.mode==="TREE"&&this.mascotStage.shouldRender()){this._setPointerNDC(t.clientX,t.clientY);const r=this.mascotStage.setHoveredAtNDC(this.camera,this._ndc.x,this._ndc.y);this.canvas.style.cursor=r?"pointer":""}return}const n=this.dragging.get(t.pointerId),i=t.clientX-n[0],s=t.clientY-n[1];if(this.dragging.set(t.pointerId,[t.clientX,t.clientY]),this.pointerDownMeta&&Math.hypot(t.clientX-this.pointerDownMeta.x,t.clientY-this.pointerDownMeta.y)>7&&(this.pointerDownMeta.moved=!0,this.sculptureId!=="tree"&&(this._userOrbitedMascot=!0)),this.dragging.size===1){const r=t.pointerType==="touch"||this.mobile?1:-1,o=Vh();this.targetYaw+=(o?s:i)*.0065*r,this.targetPitch=nn(this.targetPitch+(o?-i:s)*.0048,-.08,1.12)}else if(this.dragging.size===2){const r=[...this.dragging.values()],o=Math.hypot(r[0][0]-r[1][0],r[0][1]-r[1][1]);this.lastPinchDist&&(this.targetDistance=nn(this.targetDistance+(this.lastPinchDist-o)*.045,12,36)),this.lastPinchDist=o}},this._onPointerUp=t=>{const n=this.pointerDownMeta;if(this.dragging.size===1&&n&&!n.moved&&performance.now()-n.t<320){t.type==="pointerup"&&this.onCanvasTap();let i=!1;if(this.photoWall.shouldRender()&&(this.mode==="SCATTER"||this.mode==="FOCUS")&&this.introProgress>=.72){this._setPointerNDC(t.clientX,t.clientY);const s=this.resolvePhotoAtNDC(this._ndc.x,this._ndc.y,4);this.mode==="FOCUS"?(this.exitFocus(),i=!0):s&&(i=this.focusPhoto(s))}else if(this.mode==="TREE"&&this.introProgress>=.65&&this.mascotStage.shouldRender()){this._setPointerNDC(t.clientX,t.clientY);const s=this.mascotStage.pickAtNDC(this.camera,this._ndc.x,this._ndc.y);if(s){const r=this.pokeMascot(s);r&&(this.onMascotPoke(r),i=!0)}}i||this.triggerSparkAtClient(t.clientX,t.clientY)}this.dragging.delete(t.pointerId),this.dragging.size<2&&(this.lastPinchDist=0),this.dragging.size===0&&(this.pointerDownMeta=null)},this._onWheel=t=>{t.preventDefault(),this.targetDistance=nn(this.targetDistance+t.deltaY*.013,12,36)},this.canvas.addEventListener("pointerdown",this._onPointerDown),this.canvas.addEventListener("pointermove",this._onPointerMove),this.canvas.addEventListener("pointerup",this._onPointerUp),this.canvas.addEventListener("pointercancel",this._onPointerUp),this.canvas.addEventListener("lostpointercapture",this._onPointerUp),this.canvas.addEventListener("wheel",this._onWheel,{passive:!1})}_startLoop(){const t=n=>{if(!this.active)return;this.rafId=requestAnimationFrame(t);const i=this.lastTs?Math.min((n-this.lastTs)/1e3,.08):.016;if(this.lastTs=n,this.elapsed+=i,this.elapsed>=this.photoReleaseAt&&this.exitFocus(),this.introProgress<1&&(this.introElapsed+=i,this.introProgress=Math.min(1,this.introElapsed/this.introDuration),!this.introStarBurstDone&&this.introProgress>=.74&&(this.introStarBurstDone=!0,this.sparkBurst.trigger(this._crownVec,this.targetTheme.sparkColors),this.treeParticles.triggerPulse(this._crownVec)),!this.introUiRevealed&&this.introProgress>=.72&&(this.introUiRevealed=!0,this.onIntroReveal()),this.introProgress>=1&&!this.introCompleted&&(this.introCompleted=!0,this.onIntroComplete())),!this.dragging.size&&!this._handDetected&&this.autoRotate&&this.mode!=="FOCUS"&&!this.hoveredPhotoId)if(this.mode==="TREE"&&this.sculptureId!=="tree"&&!this._userOrbitedMascot){const u=Math.round((this.targetYaw+Math.PI/2)/(Math.PI*2)),f=-Math.PI/2+u*Math.PI*2+Math.sin(this.elapsed*.42)*.14;this.targetYaw+=(f-this.targetYaw)*(1-Math.exp(-i*2.5))}else{const u=this.mode==="SCATTER"?.045:.068;this.targetYaw+=i*u}const s=1-Math.exp(-i*(this.introProgress<.9?3.2:11));this.yaw+=(this.targetYaw-this.yaw)*s,this.pitch+=(this.targetPitch-this.pitch)*s,this.distance+=(this.targetDistance-this.distance)*s,this.stageOffsetX+=(this.targetStageOffsetX-this.stageOffsetX)*(1-Math.exp(-i*6.5)),this.stageOffsetY+=(this.targetStageOffsetY-this.stageOffsetY)*(1-Math.exp(-i*6.5));const r=this.mode==="SCATTER"||this.mode==="FOCUS"&&this.modeBeforeFocus==="SCATTER"?1:0;this.scatterFactor+=(r-this.scatterFactor)*(1-Math.exp(-i*3.4));const o=this.introCompleted&&this.scatterFactor<.03;this._advanceCountdown(i,o);const a=o&&!this.fireworkCountdown;this.photoFireworks.update(i,a,this.renderW,this.renderH,this.targetTheme.accent),this._lerpTheme(i),this._updateCamera();const c=this.renderH*.5/Math.tan(47*Math.PI/360);this.compositeMat.uniforms.u_time.value=this.elapsed,this._updateTree(i,c),this.sparkBurst.update(i,c);for(const u of this.shootingStars)u.update(i,this.camera,this.introProgress,this.lerpState.ribbonColor);const l=this.fireworkCountdown||this.photoFireworks.playing;if(this.mascotStage.update(i,this.elapsed,this.camera,this.scatterFactor,this.introProgress,l),this.activeBubbleMascotId){const u=this.mascotStage.getBubbleScreenPos(this.activeBubbleMascotId,this.camera,this.canvas.clientWidth||window.innerWidth,this.canvas.clientHeight||window.innerHeight);this.onBubbleTrack(u)}this.photoWall.update(i,this.elapsed,this.camera,this.mode,this.focusedPhotoId,this.scatterFactor,this.introProgress,this.hoveredPhotoId),this._renderFrame(),this._firstFrameRendered||(this._firstFrameRendered=!0,this.onFirstFrame()),this.fpsFrames++;const h=n-this.fpsWindowStart;h>=500&&(this.currentFps=Math.round(this.fpsFrames*1e3/h),this.fpsFrames=0,this.fpsWindowStart=n,this._emitStatus())};this.rafId=requestAnimationFrame(t)}dispose(){var t,n,i;this.active=!1,cancelAnimationFrame(this.rafId),window.removeEventListener("resize",this._onResize),document.removeEventListener("visibilitychange",this._onVisibility),this.canvas.removeEventListener("webglcontextlost",this._onContextLost),this.canvas.removeEventListener("pointerdown",this._onPointerDown),this.canvas.removeEventListener("pointermove",this._onPointerMove),this.canvas.removeEventListener("pointerup",this._onPointerUp),this.canvas.removeEventListener("pointercancel",this._onPointerUp),this.canvas.removeEventListener("lostpointercapture",this._onPointerUp),this.canvas.removeEventListener("wheel",this._onWheel),(t=this.mainTarget)==null||t.dispose(),(n=this.bloomA)==null||n.dispose(),(i=this.bloomB)==null||i.dispose(),this.extractMat.dispose(),this.blurMat.dispose(),this.compositeMat.dispose(),this.quadMesh.geometry.dispose(),this.treeParticles.dispose(),this.ribbonMesh.dispose(),this.sparkBurst.dispose();for(const s of this.shootingStars)s.dispose();this.photoWall.dispose(),this.mascotStage.dispose(),this.photoFireworks.dispose(),this.renderer.dispose()}}var Dr=typeof self<"u"?self:{};function Mm(e,t){t:{for(var n=["CLOSURE_FLAGS"],i=Dr,s=0;s<n.length;s++)if((i=i[n[s]])==null){n=null;break t}n=i}return(e=n&&n[e])!=null?e:t}function Ss(){throw Error("Invalid UTF8")}function Hf(e,t){return t=String.fromCharCode.apply(null,t),e==null?t:e+t}let Ta,fl;const xS=typeof TextDecoder<"u";let MS;const SS=typeof TextEncoder<"u";function Sm(e){if(SS)e=(MS||(MS=new TextEncoder)).encode(e);else{let n=0;const i=new Uint8Array(3*e.length);for(let s=0;s<e.length;s++){var t=e.charCodeAt(s);if(t<128)i[n++]=t;else{if(t<2048)i[n++]=t>>6|192;else{if(t>=55296&&t<=57343){if(t<=56319&&s<e.length){const r=e.charCodeAt(++s);if(r>=56320&&r<=57343){t=1024*(t-55296)+r-56320+65536,i[n++]=t>>18|240,i[n++]=t>>12&63|128,i[n++]=t>>6&63|128,i[n++]=63&t|128;continue}s--}t=65533}i[n++]=t>>12|224,i[n++]=t>>6&63|128}i[n++]=63&t|128}}e=n===i.length?i:i.subarray(0,n)}return e}function bm(e){Dr.setTimeout((()=>{throw e}),0)}var Hh,bS=Mm(610401301,!1),Wf=Mm(748402147,!0);function Xf(){var e=Dr.navigator;return e&&(e=e.userAgent)?e:""}const qf=Dr.navigator;function hc(e){return hc[" "](e),e}Hh=qf&&qf.userAgentData||null,hc[" "]=function(){};const Em={};let bo=null;function ES(e){const t=e.length;let n=3*t/4;n%3?n=Math.floor(n):"=.".indexOf(e[t-1])!=-1&&(n="=.".indexOf(e[t-2])!=-1?n-2:n-1);const i=new Uint8Array(n);let s=0;return(function(r,o){function a(l){for(;c<r.length;){const h=r.charAt(c++),u=bo[h];if(u!=null)return u;if(!/^[\s\xa0]*$/.test(h))throw Error("Unknown base64 encoding at char: "+h)}return l}wm();let c=0;for(;;){const l=a(-1),h=a(0),u=a(64),d=a(64);if(d===64&&l===-1)break;o(l<<2|h>>4),u!=64&&(o(h<<4&240|u>>2),d!=64&&o(u<<6&192|d))}})(e,(function(r){i[s++]=r})),s!==n?i.subarray(0,s):i}function wm(){if(!bo){bo={};var e="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789".split(""),t=["+/=","+/","-_=","-_.","-_"];for(let n=0;n<5;n++){const i=e.concat(t[n].split(""));Em[n]=i;for(let s=0;s<i.length;s++){const r=i[s];bo[r]===void 0&&(bo[r]=s)}}}}var wS=typeof Uint8Array<"u",Tm=!(!(bS&&Hh&&Hh.brands.length>0)&&(Xf().indexOf("Trident")!=-1||Xf().indexOf("MSIE")!=-1))&&typeof btoa=="function";const Yf=/[-_.]/g,TS={"-":"+",_:"/",".":"="};function AS(e){return TS[e]||""}function Am(e){if(!Tm)return ES(e);e=Yf.test(e)?e.replace(Yf,AS):e,e=atob(e);const t=new Uint8Array(e.length);for(let n=0;n<e.length;n++)t[n]=e.charCodeAt(n);return t}function Au(e){return wS&&e!=null&&e instanceof Uint8Array}var Ur={};function zs(){return CS||(CS=new pi(null,Ur))}function Cu(e){Cm(Ur);var t=e.g;return(t=t==null||Au(t)?t:typeof t=="string"?Am(t):null)==null?t:e.g=t}var pi=class{h(){return new Uint8Array(Cu(this)||0)}constructor(e,t){if(Cm(t),this.g=e,e!=null&&e.length===0)throw Error("ByteString should be constructed with non-empty values")}};let CS,PS;function Cm(e){if(e!==Ur)throw Error("illegal external caller")}function Pm(e,t){e.__closure__error__context__984382||(e.__closure__error__context__984382={}),e.__closure__error__context__984382.severity=t}function Wh(e){return Pm(e=Error(e),"warning"),e}function Fr(e,t){if(e!=null){var n=PS??(PS={}),i=n[e]||0;i>=t||(n[e]=i+1,Pm(e=Error(),"incident"),bm(e))}}function Kr(){return typeof BigInt=="function"}var Zr=typeof Symbol=="function"&&typeof Symbol()=="symbol";function _i(e,t,n=!1){return typeof Symbol=="function"&&typeof Symbol()=="symbol"?n&&Symbol.for&&e?Symbol.for(e):e!=null?Symbol(e):Symbol():t}var RS=_i("jas",void 0,!0),jf=_i(void 0,"0di"),go=_i(void 0,"1oa"),An=_i(void 0,Symbol()),LS=_i(void 0,"0ub"),IS=_i(void 0,"0ubs"),Xh=_i(void 0,"0ubsb"),DS=_i(void 0,"0actk"),kr=_i("m_m","Pa",!0),$f=_i();const Rm={Ga:{value:0,configurable:!0,writable:!0,enumerable:!1}},Lm=Object.defineProperties,yt=Zr?RS:"Ga";var Hs;const Kf=[];function Ho(e,t){Zr||yt in e||Lm(e,Rm),e[yt]|=t}function He(e,t){Zr||yt in e||Lm(e,Rm),e[yt]=t}function Wo(e){return Ho(e,34),e}function Fo(e){return Ho(e,8192),e}He(Kf,7),Hs=Object.freeze(Kf);var Nr={};function Pn(e,t){return t===void 0?e.h!==Gs&&!!(2&(0|e.v[yt])):!!(2&t)&&e.h!==Gs}const Gs={};function Pu(e,t){if(e!=null){if(typeof e=="string")e=e?new pi(e,Ur):zs();else if(e.constructor!==pi)if(Au(e))e=e.length?new pi(new Uint8Array(e),Ur):zs();else{if(!t)throw Error();e=void 0}}return e}class Zf{constructor(t,n,i){this.g=t,this.h=n,this.l=i}next(){const t=this.g.next();return t.done||(t.value=this.h.call(this.l,t.value)),t}[Symbol.iterator](){return this}}var US=Object.freeze({});function Im(e,t,n){const i=128&t?0:-1,s=e.length;var r;(r=!!s)&&(r=(r=e[s-1])!=null&&typeof r=="object"&&r.constructor===Object);const o=s+(r?-1:0);for(t=128&t?1:0;t<o;t++)n(t-i,e[t]);if(r){e=e[s-1];for(const a in e)!isNaN(a)&&n(+a,e[a])}}var Dm={};function Jr(e){return 128&e?Dm:void 0}function uc(e){return e.Na=!0,e}var FS=uc((e=>typeof e=="number")),Jf=uc((e=>typeof e=="string")),kS=uc((e=>typeof e=="boolean")),dc=typeof Dr.BigInt=="function"&&typeof Dr.BigInt(0)=="bigint";function Cn(e){var t=e;if(Jf(t)){if(!/^\s*(?:-?[1-9]\d*|0)?\s*$/.test(t))throw Error(String(t))}else if(FS(t)&&!Number.isSafeInteger(t))throw Error(String(t));return dc?BigInt(e):e=kS(e)?e?"1":"0":Jf(e)?e.trim()||"0":String(e)}var qh=uc((e=>dc?e>=BS&&e<=zS:e[0]==="-"?Qf(e,NS):Qf(e,OS)));const NS=Number.MIN_SAFE_INTEGER.toString(),BS=dc?BigInt(Number.MIN_SAFE_INTEGER):void 0,OS=Number.MAX_SAFE_INTEGER.toString(),zS=dc?BigInt(Number.MAX_SAFE_INTEGER):void 0;function Qf(e,t){if(e.length>t.length)return!1;if(e.length<t.length||e===t)return!0;for(let n=0;n<e.length;n++){const i=e[n],s=t[n];if(i>s)return!1;if(i<s)return!0}}const GS=typeof Uint8Array.prototype.slice=="function";let VS,_e=0,Ie=0;function tp(e){const t=e>>>0;_e=t,Ie=(e-t)/4294967296>>>0}function Br(e){if(e<0){tp(-e);const[t,n]=Iu(_e,Ie);_e=t>>>0,Ie=n>>>0}else tp(e)}function Ru(e){const t=VS||(VS=new DataView(new ArrayBuffer(8)));t.setFloat32(0,+e,!0),Ie=0,_e=t.getUint32(0,!0)}function Um(e,t){const n=4294967296*t+(e>>>0);return Number.isSafeInteger(n)?n:ko(e,t)}function HS(e,t){return Cn(Kr()?BigInt.asUintN(64,(BigInt(t>>>0)<<BigInt(32))+BigInt(e>>>0)):ko(e,t))}function Fm(e,t){return Kr()?Cn(BigInt.asIntN(64,(BigInt.asUintN(32,BigInt(t))<<BigInt(32))+BigInt.asUintN(32,BigInt(e)))):Cn(Lu(e,t))}function ko(e,t){if(e>>>=0,(t>>>=0)<=2097151)var n=""+(4294967296*t+e);else Kr()?n=""+(BigInt(t)<<BigInt(32)|BigInt(e)):(e=(16777215&e)+6777216*(n=16777215&(e>>>24|t<<8))+6710656*(t=t>>16&65535),n+=8147497*t,t*=2,e>=1e7&&(n+=e/1e7>>>0,e%=1e7),n>=1e7&&(t+=n/1e7>>>0,n%=1e7),n=t+ep(n)+ep(e));return n}function ep(e){return e=String(e),"0000000".slice(e.length)+e}function Lu(e,t){if(2147483648&t)if(Kr())e=""+(BigInt(0|t)<<BigInt(32)|BigInt(e>>>0));else{const[n,i]=Iu(e,t);e="-"+ko(n,i)}else e=ko(e,t);return e}function fc(e){if(e.length<16)Br(Number(e));else if(Kr())e=BigInt(e),_e=Number(e&BigInt(4294967295))>>>0,Ie=Number(e>>BigInt(32)&BigInt(4294967295));else{const t=+(e[0]==="-");Ie=_e=0;const n=e.length;for(let i=t,s=(n-t)%6+t;s<=n;i=s,s+=6){const r=Number(e.slice(i,s));Ie*=1e6,_e=1e6*_e+r,_e>=4294967296&&(Ie+=Math.trunc(_e/4294967296),Ie>>>=0,_e>>>=0)}if(t){const[i,s]=Iu(_e,Ie);_e=i,Ie=s}}}function Iu(e,t){return t=~t,e?e=1+~e:t+=1,[e,t]}function Jn(e){return Array.prototype.slice.call(e)}const Xo=typeof BigInt=="function"?BigInt.asIntN:void 0,WS=typeof BigInt=="function"?BigInt.asUintN:void 0,Vs=Number.isSafeInteger,pc=Number.isFinite,Or=Math.trunc,XS=Cn(0);function Eo(e){if(e!=null&&typeof e!="number")throw Error(`Value of float/double field must be a number, found ${typeof e}: ${e}`);return e}function di(e){return e==null||typeof e=="number"?e:e==="NaN"||e==="Infinity"||e==="-Infinity"?Number(e):void 0}function No(e){if(e!=null&&typeof e!="boolean"){var t=typeof e;throw Error(`Expected boolean but got ${t!="object"?t:e?Array.isArray(e)?"array":t:"null"}: ${e}`)}return e}function km(e){return e==null||typeof e=="boolean"?e:typeof e=="number"?!!e:void 0}const qS=/^-?([1-9][0-9]*|0)(\.[0-9]+)?$/;function qo(e){switch(typeof e){case"bigint":return!0;case"number":return pc(e);case"string":return qS.test(e);default:return!1}}function Qr(e){if(e==null)return e;if(typeof e=="string"&&e)e=+e;else if(typeof e!="number")return;return pc(e)?0|e:void 0}function Nm(e){if(e==null)return e;if(typeof e=="string"&&e)e=+e;else if(typeof e!="number")return;return pc(e)?e>>>0:void 0}function Bm(e){const t=e.length;return(e[0]==="-"?t<20||t===20&&e<="-9223372036854775808":t<19||t===19&&e<="9223372036854775807")?e:(fc(e),Lu(_e,Ie))}function Du(e){if(e=Or(e),!Vs(e)){Br(e);var t=_e,n=Ie;(e=2147483648&n)&&(n=~n>>>0,(t=1+~t>>>0)==0&&(n=n+1>>>0)),e=typeof(t=Um(t,n))=="number"?e?-t:t:e?"-"+t:t}return e}function Om(e){var t=Or(Number(e));return Vs(t)?String(t):((t=e.indexOf("."))!==-1&&(e=e.substring(0,t)),Bm(e))}function zm(e){var t=Or(Number(e));return Vs(t)?Cn(t):((t=e.indexOf("."))!==-1&&(e=e.substring(0,t)),Kr()?Cn(Xo(64,BigInt(e))):Cn(Bm(e)))}function Gm(e){return Vs(e)?e=Cn(Du(e)):(e=Or(e),Vs(e)?e=String(e):(Br(e),e=Lu(_e,Ie)),e=Cn(e)),e}function Za(e){const t=typeof e;return e==null?e:t==="bigint"?Cn(Xo(64,e)):qo(e)?t==="string"?zm(e):Gm(e):void 0}function Vm(e){if(typeof e!="string")throw Error();return e}function Yo(e){if(e!=null&&typeof e!="string")throw Error();return e}function je(e){return e==null||typeof e=="string"?e:void 0}function Uu(e,t,n,i){return e!=null&&e[kr]===Nr?e:Array.isArray(e)?((i=(n=0|e[yt])|32&i|2&i)!==n&&He(e,i),new t(e)):(n?2&i?((e=t[jf])||(Wo((e=new t).v),e=t[jf]=e),t=e):t=new t:t=void 0,t)}function YS(e,t,n){if(t)t:{if(!qo(t=e))throw Wh("int64");switch(typeof t){case"string":t=zm(t);break t;case"bigint":t=Cn(Xo(64,t));break t;default:t=Gm(t)}}else t=Za(e);return(e=t)==null?n?XS:void 0:e}const jS={};let $S=(function(){try{return hc(new class extends Map{constructor(){super()}}),!1}catch{return!0}})();class pl{constructor(){this.g=new Map}get(t){return this.g.get(t)}set(t,n){return this.g.set(t,n),this.size=this.g.size,this}delete(t){return t=this.g.delete(t),this.size=this.g.size,t}clear(){this.g.clear(),this.size=this.g.size}has(t){return this.g.has(t)}entries(){return this.g.entries()}keys(){return this.g.keys()}values(){return this.g.values()}forEach(t,n){return this.g.forEach(t,n)}[Symbol.iterator](){return this.entries()}}const KS=$S?(Object.setPrototypeOf(pl.prototype,Map.prototype),Object.defineProperties(pl.prototype,{size:{value:0,configurable:!0,enumerable:!0,writable:!0}}),pl):class extends Map{constructor(){super()}};function np(e){return e}function ml(e){if(2&e.J)throw Error("Cannot mutate an immutable Map")}var Gi=class extends KS{constructor(e,t,n=np,i=np){super(),this.J=0|e[yt],this.K=t,this.S=n,this.fa=this.K?ZS:i;for(let s=0;s<e.length;s++){const r=e[s],o=n(r[0],!1,!0);let a=r[1];t?a===void 0&&(a=null):a=i(r[1],!1,!0,void 0,void 0,this.J),super.set(o,a)}}V(e){return Fo(Array.from(super.entries(),e))}clear(){ml(this),super.clear()}delete(e){return ml(this),super.delete(this.S(e,!0,!1))}entries(){if(this.K){var e=super.keys();e=new Zf(e,JS,this)}else e=super.entries();return e}values(){if(this.K){var e=super.keys();e=new Zf(e,Gi.prototype.get,this)}else e=super.values();return e}forEach(e,t){this.K?super.forEach(((n,i,s)=>{e.call(t,s.get(i),i,s)})):super.forEach(e,t)}set(e,t){return ml(this),(e=this.S(e,!0,!1))==null?this:t==null?(super.delete(e),this):super.set(e,this.fa(t,!0,!0,this.K,!1,this.J))}Ma(e){const t=this.S(e[0],!1,!0);e=e[1],e=this.K?e===void 0?null:e:this.fa(e,!1,!0,void 0,!1,this.J),super.set(t,e)}has(e){return super.has(this.S(e,!1,!1))}get(e){e=this.S(e,!1,!1);const t=super.get(e);if(t!==void 0){var n=this.K;return n?((n=this.fa(t,!1,!0,n,this.ra,this.J))!==t&&super.set(e,n),n):t}}[Symbol.iterator](){return this.entries()}};function ZS(e,t,n,i,s,r){return e=Uu(e,i,n,r),s&&(e=ku(e)),e}function JS(e){return[e,this.get(e)]}let QS;function ip(){return QS||(QS=new Gi(Wo([]),void 0,void 0,void 0,jS))}function mc(e){return An?e[An]:void 0}function Ja(e,t){for(const n in e)!isNaN(n)&&t(e,+n,e[n])}Gi.prototype.toJSON=void 0;var Yh=class{};const tb={Ka:!0};function eb(e,t){t<100||Fr(IS,1)}function gc(e,t,n,i){const s=i!==void 0;i=!!i;var r,o=An;!s&&Zr&&o&&(r=e[o])&&Ja(r,eb),o=[];var a=e.length;let c;r=4294967295;let l=!1;const h=!!(64&t),u=h?128&t?0:-1:void 0;1&t||(c=a&&e[a-1],c!=null&&typeof c=="object"&&c.constructor===Object?r=--a:c=void 0,!h||128&t||s||(l=!0,r=r-u+u)),t=void 0;for(var d=0;d<a;d++){let f=e[d];if(f!=null&&(f=n(f,i))!=null)if(h&&d>=r){const m=d-u;(t??(t={}))[m]=f}else o[d]=f}if(c)for(let f in c){if((a=c[f])==null||(a=n(a,i))==null)continue;let m;d=+f,h&&!Number.isNaN(d)&&(m=d+u)<r?o[m]=a:(t??(t={}))[f]=a}return t&&(l?o.push(t):o[r]=t),s&&An&&(e=mc(e))&&e instanceof Yh&&(o[An]=(function(f){const m=new Yh;return Ja(f,((_,g,p)=>{m[g]=Jn(p)})),m.da=f.da,m})(e)),o}function nb(e){return e[0]=Bo(e[0]),e[1]=Bo(e[1]),e}function Bo(e){switch(typeof e){case"number":return Number.isFinite(e)?e:""+e;case"bigint":return qh(e)?Number(e):""+e;case"boolean":return e?1:0;case"object":if(Array.isArray(e)){var t=0|e[yt];return e.length===0&&1&t?void 0:gc(e,t,Bo)}if(e!=null&&e[kr]===Nr)return Hm(e);if(e instanceof pi){if((t=e.g)==null)e="";else if(typeof t=="string")e=t;else{if(Tm){for(var n="",i=0,s=t.length-10240;i<s;)n+=String.fromCharCode.apply(null,t.subarray(i,i+=10240));n+=String.fromCharCode.apply(null,i?t.subarray(i):t),t=btoa(n)}else{n===void 0&&(n=0),wm(),n=Em[n],i=Array(Math.floor(t.length/3)),s=n[64]||"";let l=0,h=0;for(;l<t.length-2;l+=3){var r=t[l],o=t[l+1],a=t[l+2],c=n[r>>2];r=n[(3&r)<<4|o>>4],o=n[(15&o)<<2|a>>6],a=n[63&a],i[h++]=c+r+o+a}switch(c=0,a=s,t.length-l){case 2:a=n[(15&(c=t[l+1]))<<2]||s;case 1:t=t[l],i[h]=n[t>>2]+n[(3&t)<<4|c>>4]+a+s}t=i.join("")}e=e.g=t}return e}return e instanceof Gi?e=e.size!==0?e.V(nb):void 0:void 0}return e}let ib,sb;function Hm(e){return gc(e=e.v,0|e[yt],Bo)}function Us(e,t){return Wm(e,t[0],t[1])}function Wm(e,t,n,i=0){if(e==null){var s=32;n?(e=[n],s|=128):e=[],t&&(s=-16760833&s|(1023&t)<<14)}else{if(!Array.isArray(e))throw Error("narr");if(s=0|e[yt],Wf&&1&s)throw Error("rfarr");if(2048&s&&!(2&s)&&(function(){if(Wf)throw Error("carr");Fr(DS,5)})(),256&s)throw Error("farr");if(64&s)return(s|i)!==s&&He(e,s|i),e;if(n&&(s|=128,n!==e[0]))throw Error("mid");t:{s|=64;var r=(n=e).length;if(r){var o=r-1;const c=n[o];if(c!=null&&typeof c=="object"&&c.constructor===Object){if((o-=t=128&s?0:-1)>=1024)throw Error("pvtlmt");for(var a in c)(r=+a)<o&&(n[r+t]=c[a],delete c[a]);s=-16760833&s|(1023&o)<<14;break t}}if(t){if((a=Math.max(t,r-(128&s?0:-1)))>1024)throw Error("spvt");s=-16760833&s|(1023&a)<<14}}}return He(e,64|s|i),e}function rb(e,t){if(typeof e!="object")return e;if(Array.isArray(e)){var n=0|e[yt];return e.length===0&&1&n?void 0:sp(e,n,t)}if(e!=null&&e[kr]===Nr)return rp(e);if(e instanceof Gi){if(2&(t=e.J))return e;if(!e.size)return;if(n=Wo(e.V()),e.K)for(e=0;e<n.length;e++){const i=n[e];let s=i[1];s=s==null||typeof s!="object"?void 0:s!=null&&s[kr]===Nr?rp(s):Array.isArray(s)?sp(s,0|s[yt],!!(32&t)):void 0,i[1]=s}return n}return e instanceof pi?e:void 0}function sp(e,t,n){return 2&t||(!n||4096&t||16&t?e=to(e,t,!1,n&&!(16&t)):(Ho(e,34),4&t&&Object.freeze(e))),e}function Fu(e,t,n){return e=new e.constructor(t),n&&(e.h=Gs),e.m=Gs,e}function rp(e){const t=e.v,n=0|t[yt];return Pn(e,n)?e:Nu(e,t,n)?Fu(e,t):to(t,n)}function to(e,t,n,i){return i??(i=!!(34&t)),e=gc(e,t,rb,i),i=32,n&&(i|=2),He(e,t=16769217&t|i),e}function ku(e){const t=e.v,n=0|t[yt];return Pn(e,n)?Nu(e,t,n)?Fu(e,t,!0):new e.constructor(to(t,n,!1)):e}function eo(e){if(e.h!==Gs)return!1;var t=e.v;return Ho(t=to(t,0|t[yt]),2048),e.v=t,e.h=void 0,e.m=void 0,!0}function no(e){if(!eo(e)&&Pn(e,0|e.v[yt]))throw Error()}function Ws(e,t){t===void 0&&(t=0|e[yt]),32&t&&!(4096&t)&&He(e,4096|t)}function Nu(e,t,n){return!!(2&n)||!(!(32&n)||4096&n)&&(He(t,2|n),e.h=Gs,!0)}const Xm=Cn(0),Qi={};function ye(e,t,n,i,s){if((t=Vi(e.v,t,n,s))!==null||i&&e.m!==Gs)return t}function Vi(e,t,n,i){if(t===-1)return null;const s=t+(n?0:-1),r=e.length-1;let o,a;if(!(r<1+(n?0:-1))){if(s>=r)if(o=e[r],o!=null&&typeof o=="object"&&o.constructor===Object)n=o[t],a=!0;else{if(s!==r)return;n=o}else n=e[s];if(i&&n!=null){if((i=i(n))==null)return i;if(!Object.is(i,n))return a?o[t]=i:e[s]=i,i}return n}}function oe(e,t,n,i){no(e),Oe(e=e.v,0|e[yt],t,n,i)}function Oe(e,t,n,i,s){const r=n+(s?0:-1);var o=e.length-1;if(o>=1+(s?0:-1)&&r>=o){const a=e[o];if(a!=null&&typeof a=="object"&&a.constructor===Object)return a[n]=i,t}return r<=o?(e[r]=i,t):(i!==void 0&&(n>=(o=(t??(t=0|e[yt]))>>14&1023||536870912)?i!=null&&(e[o+(s?0:-1)]={[n]:i}):e[r]=i),t)}function Ps(){return US===void 0?2:4}function Rs(e,t,n,i,s){let r=e.v,o=0|r[yt];i=Pn(e,o)?1:i,s=!!s||i===3,i===2&&eo(e)&&(r=e.v,o=0|r[yt]);let a=(e=Bu(r,t))===Hs?7:0|e[yt],c=Ou(a,o);var l=!(4&c);if(l){4&c&&(e=Jn(e),a=0,c=ks(c,o),o=Oe(r,o,t,e));let h=0,u=0;for(;h<e.length;h++){const d=n(e[h]);d!=null&&(e[u++]=d)}u<h&&(e.length=u),n=-513&(4|c),c=n&=-1025,c&=-4097}return c!==a&&(He(e,c),2&c&&Object.freeze(e)),qm(e,c,r,o,t,i,l,s)}function qm(e,t,n,i,s,r,o,a){let c=t;return r===1||r===4&&(2&t||!(16&t)&&32&i)?Fs(t)||((t|=!e.length||o&&!(4096&t)||32&i&&!(4096&t||16&t)?2:256)!==c&&He(e,t),Object.freeze(e)):(r===2&&Fs(t)&&(e=Jn(e),c=0,t=ks(t,i),i=Oe(n,i,s,e)),Fs(t)||(a||(t|=16),t!==c&&He(e,t))),2&t||!(4096&t||16&t)||Ws(n,i),e}function Bu(e,t,n){return e=Vi(e,t,n),Array.isArray(e)?e:Hs}function Ou(e,t){return 2&t&&(e|=2),1|e}function Fs(e){return!!(2&e)&&!!(4&e)||!!(256&e)}function Ym(e){return Pu(e,!0)}function jm(e){e=Jn(e);for(let t=0;t<e.length;t++){const n=e[t]=Jn(e[t]);Array.isArray(n[1])&&(n[1]=Wo(n[1]))}return Fo(e)}function ss(e,t,n,i){no(e),Oe(e=e.v,0|e[yt],t,(i==="0"?Number(n)===0:n===i)?void 0:n)}function io(e,t,n){if(2&t)throw Error();const i=Jr(t);let s=Bu(e,n,i),r=s===Hs?7:0|s[yt],o=Ou(r,t);return(2&o||Fs(o)||16&o)&&(o===r||Fs(o)||He(s,o),s=Jn(s),r=0,o=ks(o,t),Oe(e,t,n,s,i)),o&=-13,o!==r&&He(s,o),s}function gl(e,t){var n=Og;return Gu(zu(e=e.v),e,void 0,n)===t?t:-1}function zu(e){if(Zr)return e[go]??(e[go]=new Map);if(go in e)return e[go];const t=new Map;return Object.defineProperty(e,go,{value:t}),t}function $m(e,t,n,i,s){const r=zu(e),o=Gu(r,e,t,n,s);return o!==i&&(o&&(t=Oe(e,t,o,void 0,s)),r.set(n,i)),t}function Gu(e,t,n,i,s){let r=e.get(i);if(r!=null)return r;r=0;for(let o=0;o<i.length;o++){const a=i[o];Vi(t,a,s)!=null&&(r!==0&&(n=Oe(t,n,r,void 0,s)),r=a)}return e.set(i,r),r}function Vu(e,t,n){let i=0|e[yt];const s=Jr(i),r=Vi(e,n,s);let o;if(r!=null&&r[kr]===Nr){if(!Pn(r))return eo(r),r.v;o=r.v}else Array.isArray(r)&&(o=r);if(o){const a=0|o[yt];2&a&&(o=to(o,a))}return o=Us(o,t),o!==r&&Oe(e,i,n,o,s),o}function Km(e,t,n,i,s){let r=!1;if((i=Vi(e,i,s,(o=>{const a=Uu(o,n,!1,t);return r=a!==o&&a!=null,a})))!=null)return r&&!Pn(i)&&Ws(e,t),i}function Qt(e,t,n,i){let s=e.v,r=0|s[yt];if((t=Km(s,r,t,n,i))==null)return t;if(r=0|s[yt],!Pn(e,r)){const o=ku(t);o!==t&&(eo(e)&&(s=e.v,r=0|s[yt]),r=Oe(s,r,n,t=o,i),Ws(s,r))}return t}function Zm(e,t,n,i,s,r,o,a){var c=Pn(e,n);r=c?1:r,o=!!o||r===3,c=a&&!c,(r===2||c)&&eo(e)&&(n=0|(t=e.v)[yt]);var l=(e=Bu(t,s))===Hs?7:0|e[yt],h=Ou(l,n);if(a=!(4&h)){var u=e,d=n;const f=!!(2&h);f&&(d|=2);let m=!f,_=!0,g=0,p=0;for(;g<u.length;g++){const b=Uu(u[g],i,!1,d);if(b instanceof i){if(!f){const y=Pn(b);m&&(m=!y),_&&(_=y)}u[p++]=b}}p<g&&(u.length=p),h|=4,h=_?-4097&h:4096|h,h=m?8|h:-9&h}if(h!==l&&(He(e,h),2&h&&Object.freeze(e)),c&&!(8&h||!e.length&&(r===1||r===4&&(2&h||!(16&h)&&32&n)))){for(Fs(h)&&(e=Jn(e),h=ks(h,n),n=Oe(t,n,s,e)),i=e,c=h,l=0;l<i.length;l++)(u=i[l])!==(h=ku(u))&&(i[l]=h);c|=8,He(e,h=c=i.length?4096|c:-4097&c)}return qm(e,h,t,n,s,r,a,o)}function Hi(e,t,n){const i=e.v;return Zm(e,i,0|i[yt],t,n,Ps(),!1,!0)}function Jm(e){return e==null&&(e=void 0),e}function Tt(e,t,n,i,s){return oe(e,n,i=Jm(i),s),i&&!Pn(i)&&Ws(e.v),e}function Ao(e,t,n,i){t:{var s=i=Jm(i);no(e);const r=e.v;let o=0|r[yt];if(s==null){const a=zu(r);if(Gu(a,r,o,n)!==t)break t;a.set(n,0)}else o=$m(r,o,n,t);Oe(r,o,t,s)}i&&!Pn(i)&&Ws(e.v)}function ks(e,t){return-273&(2&t?2|e:-3&e)}function Hu(e,t,n,i){var s=i;no(e),e=Zm(e,i=e.v,0|i[yt],n,t,2,!0),s=s??new n,e.push(s),t=n=e===Hs?7:0|e[yt],(s=Pn(s))?(n&=-9,e.length===1&&(n&=-4097)):n|=4096,n!==t&&He(e,n),s||Ws(i)}function Gn(e,t,n){return Qr(ye(e,t,void 0,n))}function Ce(e,t){return ye(e,t,void 0,void 0,di)??0}function Wi(e,t,n){if(n!=null){if(typeof n!="number"||!pc(n))throw Wh("int32");n|=0}oe(e,t,n)}function wt(e,t,n){oe(e,t,Eo(n))}function Rn(e,t,n){ss(e,t,Yo(n),"")}function Qa(e,t,n){{no(e);const o=e.v;let a=0|o[yt];if(n==null)Oe(o,a,t);else{var i=e=n===Hs?7:0|n[yt],s=Fs(e),r=s||Object.isFrozen(n);for(s||(e=0),r||(n=Jn(n),i=0,e=ks(e,a),r=!1),e|=5,e|=(4&e?512&e?512:1024&e?1024:0:void 0)??1024,s=0;s<n.length;s++){const c=n[s],l=Vm(c);Object.is(c,l)||(r&&(n=Jn(n),i=0,e=ks(e,a),r=!1),n[s]=l)}e!==i&&(r&&(n=Jn(n),e=ks(e,a)),He(n,e)),Oe(o,a,t,n)}}}function _c(e,t,n){no(e),Rs(e,t,je,2,!0).push(Vm(n))}var ur=class{constructor(e,t,n){if(this.buffer=e,n&&!t)throw Error();this.g=t}};function Wu(e,t){if(typeof e=="string")return new ur(Am(e),t);if(Array.isArray(e))return new ur(new Uint8Array(e),t);if(e.constructor===Uint8Array)return new ur(e,!1);if(e.constructor===ArrayBuffer)return e=new Uint8Array(e),new ur(e,!1);if(e.constructor===pi)return t=Cu(e)||new Uint8Array(0),new ur(t,!0,e);if(e instanceof Uint8Array)return e=e.constructor===Uint8Array?e:new Uint8Array(e.buffer,e.byteOffset,e.byteLength),new ur(e,!1);throw Error()}function Xu(e,t){let n,i=0,s=0,r=0;const o=e.h;let a=e.g;do n=o[a++],i|=(127&n)<<r,r+=7;while(r<32&&128&n);if(r>32)for(s|=(127&n)>>4,r=3;r<32&&128&n;r+=7)n=o[a++],s|=(127&n)<<r;if(Ns(e,a),!(128&n))return t(i>>>0,s>>>0);throw Error()}function qu(e){let t=0,n=e.g;const i=n+10,s=e.h;for(;n<i;){const r=s[n++];if(t|=r,(128&r)==0)return Ns(e,n),!!(127&t)}throw Error()}function ds(e){const t=e.h;let n=e.g,i=t[n++],s=127&i;if(128&i&&(i=t[n++],s|=(127&i)<<7,128&i&&(i=t[n++],s|=(127&i)<<14,128&i&&(i=t[n++],s|=(127&i)<<21,128&i&&(i=t[n++],s|=i<<28,128&i&&128&t[n++]&&128&t[n++]&&128&t[n++]&&128&t[n++]&&128&t[n++])))))throw Error();return Ns(e,n),s}function gi(e){return ds(e)>>>0}function tc(e){var t=e.h;const n=e.g;var i=t[n],s=t[n+1];const r=t[n+2];return t=t[n+3],Ns(e,e.g+4),e=2*((s=(i<<0|s<<8|r<<16|t<<24)>>>0)>>31)+1,i=s>>>23&255,s&=8388607,i==255?s?NaN:e*(1/0):i==0?1401298464324817e-60*e*s:e*Math.pow(2,i-150)*(s+8388608)}function ob(e){return ds(e)}function Ns(e,t){if(e.g=t,t>e.l)throw Error()}function Qm(e,t){if(t<0)throw Error();const n=e.g;if((t=n+t)>e.l)throw Error();return e.g=t,n}function tg(e,t){if(t==0)return zs();var n=Qm(e,t);return e.Y&&e.j?n=e.h.subarray(n,n+t):(e=e.h,n=n===(t=n+t)?new Uint8Array(0):GS?e.slice(n,t):new Uint8Array(e.subarray(n,t))),n.length==0?zs():new pi(n,Ur)}var op=[];function eg(e,t,n,i){if(ec.length){const s=ec.pop();return s.o(i),s.g.init(e,t,n,i),s}return new ab(e,t,n,i)}function ng(e){e.g.clear(),e.l=-1,e.h=-1,ec.length<100&&ec.push(e)}function ig(e){var t=e.g;if(t.g==t.l)return!1;e.m=e.g.g;var n=gi(e.g);if(t=n>>>3,!((n&=7)>=0&&n<=5)||t<1)throw Error();return e.l=t,e.h=n,!0}function Wa(e){switch(e.h){case 0:e.h!=0?Wa(e):qu(e.g);break;case 1:Ns(e=e.g,e.g+8);break;case 2:if(e.h!=2)Wa(e);else{var t=gi(e.g);Ns(e=e.g,e.g+t)}break;case 5:Ns(e=e.g,e.g+4);break;case 3:for(t=e.l;;){if(!ig(e))throw Error();if(e.h==4){if(e.l!=t)throw Error();break}Wa(e)}break;default:throw Error()}}function jo(e,t,n){const i=e.g.l;var s=gi(e.g);let r=(s=e.g.g+s)-i;if(r<=0&&(e.g.l=s,n(t,e,void 0,void 0,void 0),r=s-e.g.g),r)throw Error();return e.g.g=s,e.g.l=i,t}function Yu(e){var t=gi(e.g),n=Qm(e=e.g,t);if(e=e.h,xS){var i,s=e;(i=fl)||(i=fl=new TextDecoder("utf-8",{fatal:!0})),t=n+t,s=n===0&&t===s.length?s:s.subarray(n,t);try{var r=i.decode(s)}catch(a){if(Ta===void 0){try{i.decode(new Uint8Array([128]))}catch{}try{i.decode(new Uint8Array([97])),Ta=!0}catch{Ta=!1}}throw!Ta&&(fl=void 0),a}}else{t=(r=n)+t,n=[];let a,c=null;for(;r<t;){var o=e[r++];o<128?n.push(o):o<224?r>=t?Ss():(a=e[r++],o<194||(192&a)!=128?(r--,Ss()):n.push((31&o)<<6|63&a)):o<240?r>=t-1?Ss():(a=e[r++],(192&a)!=128||o===224&&a<160||o===237&&a>=160||(192&(i=e[r++]))!=128?(r--,Ss()):n.push((15&o)<<12|(63&a)<<6|63&i)):o<=244?r>=t-2?Ss():(a=e[r++],(192&a)!=128||a-144+(o<<28)>>30!=0||(192&(i=e[r++]))!=128||(192&(s=e[r++]))!=128?(r--,Ss()):(o=(7&o)<<18|(63&a)<<12|(63&i)<<6|63&s,o-=65536,n.push(55296+(o>>10&1023),56320+(1023&o)))):Ss(),n.length>=8192&&(c=Hf(c,n),n.length=0)}r=Hf(c,n)}return r}function sg(e){const t=gi(e.g);return tg(e.g,t)}function vc(e,t,n){var i=gi(e.g);for(i=e.g.g+i;e.g.g<i;)n.push(t(e.g))}var ab=class{constructor(e,t,n,i){if(op.length){const s=op.pop();s.init(e,t,n,i),e=s}else e=new class{constructor(s,r,o,a){this.h=null,this.j=!1,this.g=this.l=this.m=0,this.init(s,r,o,a)}init(s,r,o,{Y:a=!1,ea:c=!1}={}){this.Y=a,this.ea=c,s&&(s=Wu(s,this.ea),this.h=s.buffer,this.j=s.g,this.m=r||0,this.l=o!==void 0?this.m+o:this.h.length,this.g=this.m)}clear(){this.h=null,this.j=!1,this.g=this.l=this.m=0,this.Y=!1}}(e,t,n,i);this.g=e,this.m=this.g.g,this.h=this.l=-1,this.o(i)}o({ha:e=!1}={}){this.ha=e}},ec=[];function ap(e){return e?/^\d+$/.test(e)?(fc(e),new jh(_e,Ie)):null:cb||(cb=new jh(0,0))}var jh=class{constructor(e,t){this.h=e>>>0,this.g=t>>>0}};let cb;function cp(e){return e?/^-?\d+$/.test(e)?(fc(e),new $h(_e,Ie)):null:lb||(lb=new $h(0,0))}var $h=class{constructor(e,t){this.h=e>>>0,this.g=t>>>0}};let lb;function Er(e,t,n){for(;n>0||t>127;)e.g.push(127&t|128),t=(t>>>7|n<<25)>>>0,n>>>=7;e.g.push(t)}function so(e,t){for(;t>127;)e.g.push(127&t|128),t>>>=7;e.g.push(t)}function yc(e,t){if(t>=0)so(e,t);else{for(let n=0;n<9;n++)e.g.push(127&t|128),t>>=7;e.g.push(1)}}function ju(e){var t=_e;e.g.push(t>>>0&255),e.g.push(t>>>8&255),e.g.push(t>>>16&255),e.g.push(t>>>24&255)}function zr(e,t){t.length!==0&&(e.l.push(t),e.h+=t.length)}function Vn(e,t,n){so(e.g,8*t+n)}function $u(e,t){return Vn(e,t,2),t=e.g.end(),zr(e,t),t.push(e.h),t}function Ku(e,t){var n=t.pop();for(n=e.h+e.g.length()-n;n>127;)t.push(127&n|128),n>>>=7,e.h++;t.push(n),e.h++}function xc(e,t,n){Vn(e,t,2),so(e.g,n.length),zr(e,e.g.end()),zr(e,n)}function nc(e,t,n,i){n!=null&&(t=$u(e,t),i(n,e),Ku(e,t))}function vi(){const e=class{constructor(){throw Error()}};return Object.setPrototypeOf(e,e.prototype),e}var Zu=vi(),rg=vi(),Ju=vi(),Qu=vi(),td=vi(),og=vi(),hb=vi(),Mc=vi(),ag=vi(),cg=vi();function yi(e,t,n){var i=e.v;An&&An in i&&(i=i[An])&&delete i[t.g],t.h?t.j(e,t.h,t.g,n,t.l):t.j(e,t.g,n,t.l)}var xt=class{constructor(e,t){this.v=Wm(e,t,void 0,2048)}toJSON(){return Hm(this)}j(){var s;var e=Xb,t=this.v,n=e.g,i=An;if(Zr&&i&&((s=t[i])==null?void 0:s[n])!=null&&Fr(LS,3),t=e.g,$f&&An&&$f===void 0&&(i=(n=this.v)[An])&&(i=i.da))try{i(n,t,tb)}catch(r){bm(r)}return e.h?e.m(this,e.h,e.g,e.l):e.m(this,e.g,e.defaultValue,e.l)}clone(){const e=this.v,t=0|e[yt];return Nu(this,e,t)?Fu(this,e,!0):new this.constructor(to(e,t,!1))}};xt.prototype[kr]=Nr,xt.prototype.toString=function(){return this.v.toString()};var ro=class{constructor(e,t,n){this.g=e,this.h=t,e=Zu,this.l=!!e&&n===e||!1}};function Sc(e,t){return new ro(e,t,Zu)}function lg(e,t,n,i,s){nc(e,n,fg(t,i),s)}const ub=Sc((function(e,t,n,i,s){return e.h===2&&(jo(e,Vu(t,i,n),s),!0)}),lg),db=Sc((function(e,t,n,i,s){return e.h===2&&(jo(e,Vu(t,i,n),s),!0)}),lg);var bc=Symbol(),Ec=Symbol(),Kh=Symbol(),lp=Symbol(),hp=Symbol();let hg,ug;function Xs(e,t,n,i){var s=i[e];if(s)return s;(s={}).qa=i,s.T=(function(u){switch(typeof u){case"boolean":return ib||(ib=[0,void 0,!0]);case"number":return u>0?void 0:u===0?sb||(sb=[0,void 0]):[-u,void 0];case"string":return[0,u];case"object":return u}})(i[0]);var r=i[1];let o=1;r&&r.constructor===Object&&(s.ba=r,typeof(r=i[++o])=="function"&&(s.ma=!0,hg??(hg=r),ug??(ug=i[o+1]),r=i[o+=2]));const a={};for(;r&&Array.isArray(r)&&r.length&&typeof r[0]=="number"&&r[0]>0;){for(var c=0;c<r.length;c++)a[r[c]]=r;r=i[++o]}for(c=1;r!==void 0;){let u;typeof r=="number"&&(c+=r,r=i[++o]);var l=void 0;if(r instanceof ro?u=r:(u=ub,o--),u==null?void 0:u.l){r=i[++o],l=i;var h=o;typeof r=="function"&&(r=r(),l[h]=r),l=r}for(h=c+1,typeof(r=i[++o])=="number"&&r<0&&(h-=r,r=i[++o]);c<h;c++){const d=a[c];l?n(s,c,u,l,d):t(s,c,u,d)}}return i[e]=s}function dg(e){return Array.isArray(e)?e[0]instanceof ro?e:[db,e]:[e,void 0]}function fg(e,t){return e instanceof xt?e.v:Array.isArray(e)?Us(e,t):void 0}function ed(e,t,n,i){const s=n.g;e[t]=i?(r,o,a)=>s(r,o,a,i):s}function nd(e,t,n,i,s){const r=n.g;let o,a;e[t]=(c,l,h)=>r(c,l,h,a||(a=Xs(Ec,ed,nd,i).T),o||(o=id(i)),s)}function id(e){let t=e[Kh];if(t!=null)return t;const n=Xs(Ec,ed,nd,e);return t=n.ma?(i,s)=>hg(i,s,n):(i,s)=>{for(;ig(s)&&s.h!=4;){var r=s.l,o=n[r];if(o==null){var a=n.ba;a&&(a=a[r])&&(a=pb(a))!=null&&(o=n[r]=a)}if(o==null||!o(s,i,r)){if(o=(a=s).m,Wa(a),a.ha)var c=void 0;else c=a.g.g-o,a.g.g=o,c=tg(a.g,c);o=void 0,a=i,c&&((o=a[An]??(a[An]=new Yh))[r]??(o[r]=[])).push(c)}}return(i=mc(i))&&(i.da=n.qa[hp]),!0},e[Kh]=t,e[hp]=fb.bind(e),t}function fb(e,t,n,i){var s=this[Ec];const r=this[Kh],o=Us(void 0,s.T),a=mc(e);if(a){var c=!1,l=s.ba;if(l){if(s=(h,u,d)=>{if(d.length!==0)if(l[u])for(const f of d){h=eg(f);try{c=!0,r(o,h)}finally{ng(h)}}else i==null||i(e,u,d)},t==null)Ja(a,s);else if(a!=null){const h=a[t];h&&s(a,t,h)}if(c){let h=0|e[yt];if(2&h&&2048&h&&!(n!=null&&n.Ka))throw Error();const u=Jr(h),d=(f,m)=>{if(Vi(e,f,u)!=null){if((n==null?void 0:n.Qa)===1)return;throw Error()}m!=null&&(h=Oe(e,h,f,m,u)),delete a[f]};t==null?Im(o,0|o[yt],((f,m)=>{d(f,m)})):d(t,Vi(o,t,u))}}}}function pb(e){const t=(e=dg(e))[0].g;if(e=e[1]){const n=id(e),i=Xs(Ec,ed,nd,e).T;return(s,r,o)=>t(s,r,o,i,n)}return t}function wc(e,t,n){e[t]=n.h}function Tc(e,t,n,i){let s,r;const o=n.h;e[t]=(a,c,l)=>o(a,c,l,r||(r=Xs(bc,wc,Tc,i).T),s||(s=pg(i)))}function pg(e){let t=e[lp];if(!t){const n=Xs(bc,wc,Tc,e);t=(i,s)=>mg(i,s,n),e[lp]=t}return t}function mg(e,t,n){Im(e,0|e[yt],((i,s)=>{if(s!=null){var r=(function(o,a){var c=o[a];if(c)return c;if((c=o.ba)&&(c=c[a])){var l=(c=dg(c))[0].h;if(c=c[1]){const h=pg(c),u=Xs(bc,wc,Tc,c).T;c=o.ma?ug(u,h):(d,f,m)=>l(d,f,m,u,h)}else c=l;return o[a]=c}})(n,i);r?r(t,s,i):i<500||Fr(Xh,3)}})),(e=mc(e))&&Ja(e,((i,s,r)=>{for(zr(t,t.g.end()),i=0;i<r.length;i++)zr(t,Cu(r[i])||new Uint8Array(0))}))}const mb=Cn(0);function oo(e,t){if(Array.isArray(t)){var n=0|t[yt];if(4&n)return t;for(var i=0,s=0;i<t.length;i++){const r=e(t[i]);r!=null&&(t[s++]=r)}return s<i&&(t.length=s),(e=-1537&(5|n))!==n&&He(t,e),2&e&&Object.freeze(t),t}}function tn(e,t,n){return new ro(e,t,n)}function ao(e,t,n){return new ro(e,t,n)}function en(e,t,n){Oe(e,0|e[yt],t,n,Jr(0|e[yt]))}var gb=Sc((function(e,t,n,i,s){if(e.h!==2)return!1;if(e=Jn(e=jo(e,Us([void 0,void 0],i),s)),s=Jr(i=0|t[yt]),2&i)throw Error();let r=Vi(t,n,s);if(r instanceof Gi)(2&r.J)!=0?(r=r.V(),r.push(e),Oe(t,i,n,r,s)):r.Ma(e);else if(Array.isArray(r)){var o=0|r[yt];8192&o||He(r,o|=8192),2&o&&(r=jm(r),Oe(t,i,n,r,s)),r.push(e)}else Oe(t,i,n,Fo([e]),s);return!0}),(function(e,t,n,i,s){if(t instanceof Gi)t.forEach(((r,o)=>{nc(e,n,Us([o,r],i),s)}));else if(Array.isArray(t)){for(let r=0;r<t.length;r++){const o=t[r];Array.isArray(o)&&nc(e,n,Us(o,i),s)}Fo(t)}}));function gg(e,t,n){(t=di(t))!=null&&(Vn(e,n,5),e=e.g,Ru(t),ju(e))}function _g(e,t,n){if(t=(function(i){if(i==null)return i;const s=typeof i;if(s==="bigint")return String(Xo(64,i));if(qo(i)){if(s==="string")return Om(i);if(s==="number")return Du(i)}})(t),t!=null&&(typeof t=="string"&&cp(t),t!=null))switch(Vn(e,n,0),typeof t){case"number":e=e.g,Br(t),Er(e,_e,Ie);break;case"bigint":n=BigInt.asUintN(64,t),n=new $h(Number(n&BigInt(4294967295)),Number(n>>BigInt(32))),Er(e.g,n.h,n.g);break;default:n=cp(t),Er(e.g,n.h,n.g)}}function vg(e,t,n){(t=Qr(t))!=null&&t!=null&&(Vn(e,n,0),yc(e.g,t))}function yg(e,t,n){(t=km(t))!=null&&(Vn(e,n,0),e.g.g.push(t?1:0))}function xg(e,t,n){(t=je(t))!=null&&xc(e,n,Sm(t))}function Mg(e,t,n,i,s){nc(e,n,fg(t,i),s)}function Sg(e,t,n){(t=t==null||typeof t=="string"||t instanceof pi?t:void 0)!=null&&xc(e,n,Wu(t,!0).buffer)}function bg(e,t,n){(t=Nm(t))!=null&&t!=null&&(Vn(e,n,0),so(e.g,t))}function Eg(e,t,n){return(e.h===5||e.h===2)&&(t=io(t,0|t[yt],n),e.h==2?vc(e,tc,t):t.push(tc(e.g)),!0)}var Ue=tn((function(e,t,n){return e.h===5&&(en(t,n,tc(e.g)),!0)}),gg,Mc),_b=ao(Eg,(function(e,t,n){if((t=oo(di,t))!=null)for(let o=0;o<t.length;o++){var i=e,s=n,r=t[o];r!=null&&(Vn(i,s,5),i=i.g,Ru(r),ju(i))}}),Mc),sd=ao(Eg,(function(e,t,n){if((t=oo(di,t))!=null&&t.length){Vn(e,n,2),so(e.g,4*t.length);for(let i=0;i<t.length;i++)n=e.g,Ru(t[i]),ju(n)}}),Mc),vb=tn((function(e,t,n){return e.h===5&&(en(t,n,(e=tc(e.g))===0?void 0:e),!0)}),gg,Mc),fs=tn((function(e,t,n){return e.h!==0?e=!1:(en(t,n,Xu(e.g,Fm)),e=!0),e}),_g,og),_l=tn((function(e,t,n){return e.h!==0?t=!1:(en(t,n,(e=Xu(e.g,Fm))===mb?void 0:e),t=!0),t}),_g,og),yb=tn((function(e,t,n){return e.h!==0?e=!1:(en(t,n,Xu(e.g,HS)),e=!0),e}),(function(e,t,n){if(t=(function(i){if(i==null)return i;var s=typeof i;if(s==="bigint")return String(WS(64,i));if(qo(i)){if(s==="string")return s=Or(Number(i)),Vs(s)&&s>=0?i=String(s):((s=i.indexOf("."))!==-1&&(i=i.substring(0,s)),(s=i[0]!=="-"&&((s=i.length)<20||s===20&&i<="18446744073709551615"))||(fc(i),i=ko(_e,Ie))),i;if(s==="number")return(i=Or(i))>=0&&Vs(i)||(Br(i),i=Um(_e,Ie)),i}})(t),t!=null&&(typeof t=="string"&&ap(t),t!=null))switch(Vn(e,n,0),typeof t){case"number":e=e.g,Br(t),Er(e,_e,Ie);break;case"bigint":n=BigInt.asUintN(64,t),n=new jh(Number(n&BigInt(4294967295)),Number(n>>BigInt(32))),Er(e.g,n.h,n.g);break;default:n=ap(t),Er(e.g,n.h,n.g)}}),hb),ke=tn((function(e,t,n){return e.h===0&&(en(t,n,ds(e.g)),!0)}),vg,Qu),$o=ao((function(e,t,n){return(e.h===0||e.h===2)&&(t=io(t,0|t[yt],n),e.h==2?vc(e,ds,t):t.push(ds(e.g)),!0)}),(function(e,t,n){if((t=oo(Qr,t))!=null&&t.length){n=$u(e,n);for(let i=0;i<t.length;i++)yc(e.g,t[i]);Ku(e,n)}}),Qu),yr=tn((function(e,t,n){return e.h===0&&(en(t,n,(e=ds(e.g))===0?void 0:e),!0)}),vg,Qu),xe=tn((function(e,t,n){return e.h===0&&(en(t,n,qu(e.g)),!0)}),yg,rg),Bs=tn((function(e,t,n){return e.h===0&&(en(t,n,(e=qu(e.g))===!1?void 0:e),!0)}),yg,rg),Je=ao((function(e,t,n){return e.h===2&&(e=Yu(e),io(t,0|t[yt],n).push(e),!0)}),(function(e,t,n){if((t=oo(je,t))!=null)for(let o=0;o<t.length;o++){var i=e,s=n,r=t[o];r!=null&&xc(i,s,Sm(r))}}),Ju),os=tn((function(e,t,n){return e.h===2&&(en(t,n,(e=Yu(e))===""?void 0:e),!0)}),xg,Ju),ae=tn((function(e,t,n){return e.h===2&&(en(t,n,Yu(e)),!0)}),xg,Ju),qe=(function(e,t,n=Zu){return new ro(e,t,n)})((function(e,t,n,i,s){return e.h===2&&(i=Us(void 0,i),io(t,0|t[yt],n).push(i),jo(e,i,s),!0)}),(function(e,t,n,i,s){if(Array.isArray(t)){for(let r=0;r<t.length;r++)Mg(e,t[r],n,i,s);1&(e=0|t[yt])||He(t,1|e)}})),pe=Sc((function(e,t,n,i,s,r){if(e.h!==2)return!1;let o=0|t[yt];return $m(t,o,r,n,Jr(o)),jo(e,t=Vu(t,i,n),s),!0}),Mg),wg=tn((function(e,t,n){return e.h===2&&(en(t,n,sg(e)),!0)}),Sg,ag),xb=ao((function(e,t,n){return(e.h===0||e.h===2)&&(t=io(t,0|t[yt],n),e.h==2?vc(e,gi,t):t.push(gi(e.g)),!0)}),(function(e,t,n){if((t=oo(Nm,t))!=null)for(let o=0;o<t.length;o++){var i=e,s=n,r=t[o];r!=null&&(Vn(i,s,0),so(i.g,r))}}),td),Mb=tn((function(e,t,n){return e.h===0&&(en(t,n,(e=gi(e.g))===0?void 0:e),!0)}),bg,td),Qe=tn((function(e,t,n){return e.h===0&&(en(t,n,ds(e.g)),!0)}),(function(e,t,n){(t=Qr(t))!=null&&(t=parseInt(t,10),Vn(e,n,0),yc(e.g,t))}),cg);class Sb{constructor(t,n){var i=In;this.g=t,this.h=n,this.m=Qt,this.j=Tt,this.defaultValue=void 0,this.l=i.Oa!=null?Dm:void 0}register(){hc(this)}}function xi(e,t){return new Sb(e,t)}function ps(e,t){return(n,i)=>{{const r={ea:!0};i&&Object.assign(r,i),n=eg(n,void 0,void 0,r);try{const o=new e,a=o.v;id(t)(a,n);var s=o}finally{ng(n)}}return s}}function Ac(e){return function(){const t=new class{constructor(){this.l=[],this.h=0,this.g=new class{constructor(){this.g=[]}length(){return this.g.length}end(){const o=this.g;return this.g=[],o}}}};mg(this.v,t,Xs(bc,wc,Tc,e)),zr(t,t.g.end());const n=new Uint8Array(t.h),i=t.l,s=i.length;let r=0;for(let o=0;o<s;o++){const a=i[o];n.set(a,r),r+=a.length}return t.l=[n],n}}var up=class extends xt{constructor(e){super(e)}},dp=[0,os,tn((function(e,t,n){return e.h===2&&(en(t,n,(e=sg(e))===zs()?void 0:e),!0)}),(function(e,t,n){if(t!=null){if(t instanceof xt){const i=t.Ra;return void(i?(t=i(t),t!=null&&xc(e,n,Wu(t,!0).buffer)):Fr(Xh,3))}if(Array.isArray(t))return void Fr(Xh,3)}Sg(e,t,n)}),ag)];let vl,fp=globalThis.trustedTypes;function pp(e){var t;return vl===void 0&&(vl=(function(){let n=null;if(!fp)return n;try{const i=s=>s;n=fp.createPolicy("goog#html",{createHTML:i,createScript:i,createScriptURL:i})}catch{}return n})()),e=(t=vl)?t.createScriptURL(e):e,new class{constructor(n){this.g=n}toString(){return this.g+""}}(e)}function Aa(e,...t){if(t.length===0)return pp(e[0]);let n=e[0];for(let i=0;i<t.length;i++)n+=encodeURIComponent(t[i])+e[i+1];return pp(n)}var Tg=[0,ke,Qe,xe,-1,$o,Qe,-1,xe],bb=class extends xt{constructor(e){super(e)}},Ag=[0,xe,ae,xe,Qe,-1,ao((function(e,t,n){return(e.h===0||e.h===2)&&(t=io(t,0|t[yt],n),e.h==2?vc(e,ob,t):t.push(ds(e.g)),!0)}),(function(e,t,n){if((t=oo(Qr,t))!=null&&t.length){n=$u(e,n);for(let i=0;i<t.length;i++)yc(e.g,t[i]);Ku(e,n)}}),cg),ae,-1,[0,xe,-1],Qe,xe,-1],Cg=[0,3,xe,-1,2,[0,[2],ke,pe,[0,tn((function(e,t,n){return e.h===0&&(en(t,n,gi(e.g)),!0)}),bg,td)]],[0,Qe,xe,Qe,xe,Qe,xe,ae,-1],[0,[3,4],ae,-1,pe,[0,ke],pe,[0,Qe]],[0]],Pg=[0,ae,-2],mp=class extends xt{constructor(e){super(e)}},Rg=[0],Lg=[0,ke,xe,1,xe,-4],In=class extends xt{constructor(e){super(e,2)}},ze={};ze[336783863]=[0,ae,xe,-1,ke,[0,[1,2,3,4,5,6,7,8,9],pe,Rg,pe,Ag,pe,Pg,pe,Lg,pe,Tg,pe,[0,ae,-2],pe,[0,ae,Qe],pe,Cg,pe,[0,Qe,-1,xe]],[0,ae],xe,[0,[1,3],[2,4],pe,[0,$o],-1,pe,[0,Je],-1,qe,[0,ae,-1]],ae];var gp=[0,_l,-1,Bs,-3,_l,$o,os,yr,_l,-1,Bs,yr,Bs,-2,os];function me(e,t){_c(e,3,t)}function qt(e,t){_c(e,4,t)}var gn=class extends xt{constructor(e){super(e,500)}o(e){return Tt(this,0,7,e)}},Co=[-1,{}],_p=[0,ae,1,Co],vp=[0,ae,Je,Co];function Hn(e,t){Hu(e,1,gn,t)}function Se(e,t){_c(e,10,t)}function te(e,t){_c(e,15,t)}var Dn=class extends xt{constructor(e){super(e,500)}o(e){return Tt(this,0,1001,e)}},Ig=[-500,qe,[-500,os,-1,Je,-3,[-2,ze,xe],qe,dp,yr,-1,_p,vp,qe,[0,os,Bs],os,gp,yr,Je,987,Je],4,qe,[-500,ae,-1,[-1,{}],998,ae],qe,[-500,ae,Je,-1,[-2,{},xe],997,Je,-1],yr,qe,[-500,ae,Je,Co,998,Je],Je,yr,_p,vp,qe,[0,os,-1,Co],Je,-2,gp,os,-1,Bs,[0,Bs,Mb],978,Co,qe,dp];Dn.prototype.g=Ac(Ig);var Eb=ps(Dn,Ig),wb=class extends xt{constructor(e){super(e)}},Dg=class extends xt{constructor(e){super(e)}g(){return Hi(this,wb,1)}},Ug=[0,qe,[0,ke,Ue,ae,-1]],Cc=ps(Dg,Ug),Tb=class extends xt{constructor(e){super(e)}},Ab=class extends xt{constructor(e){super(e)}},yl=class extends xt{constructor(e){super(e)}l(){return Qt(this,Tb,2)}g(){return Hi(this,Ab,5)}},Fg=ps(class extends xt{constructor(e){super(e)}},[0,Je,$o,sd,[0,Qe,[0,ke,-3],[0,Ue,-3],[0,ke,-1,[0,qe,[0,ke,-2]]],qe,[0,Ue,-1,ae,Ue]],ae,-1,fs,qe,[0,ke,Ue],Je,fs]),kg=class extends xt{constructor(e){super(e)}},wr=ps(class extends xt{constructor(e){super(e)}},[0,qe,[0,Ue,-4]]),Ng=class extends xt{constructor(e){super(e)}},Ko=ps(class extends xt{constructor(e){super(e)}},[0,qe,[0,Ue,-4]]),Cb=class extends xt{constructor(e){super(e)}},Pb=[0,ke,-1,sd,Qe],Bg=class extends xt{constructor(e){super(e)}};Bg.prototype.g=Ac([0,Ue,-4,fs]);var Rb=class extends xt{constructor(e){super(e)}},Lb=ps(class extends xt{constructor(e){super(e)}},[0,qe,[0,1,ke,ae,Ug],fs]),yp=class extends xt{constructor(e){super(e)}},Ib=class extends xt{constructor(e){super(e)}na(){const e=ye(this,1,void 0,void 0,Ym);return e??zs()}},Db=class extends xt{constructor(e){super(e)}},Og=[1,2],Ub=ps(class extends xt{constructor(e){super(e)}},[0,qe,[0,Og,pe,[0,sd],pe,[0,wg],ke,ae],fs]),rd=class extends xt{constructor(e){super(e)}},zg=[0,ae,ke,Ue,Je,-1],xp=class extends xt{constructor(e){super(e)}},Fb=[0,xe,-1],Mp=class extends xt{constructor(e){super(e)}},Xa=[1,2,3,4,5,6],ic=class extends xt{constructor(e){super(e)}g(){return ye(this,1,void 0,void 0,Ym)!=null}l(){return je(ye(this,2))!=null}},Te=class extends xt{constructor(e){super(e)}g(){return km(ye(this,2))??!1}},Gg=[0,wg,ae,[0,ke,fs,-1],[0,yb,fs]],Fe=[0,Gg,xe,[0,Xa,pe,Lg,pe,Ag,pe,Tg,pe,Rg,pe,Pg,pe,Cg],Qe],Pc=class extends xt{constructor(e){super(e)}},od=[0,Fe,Ue,-1,ke],kb=xi(502141897,Pc);ze[502141897]=od;var Nb=ps(class extends xt{constructor(e){super(e)}},[0,[0,Qe,-1,_b,xb],Pb]),Vg=class extends xt{constructor(e){super(e)}},Hg=class extends xt{constructor(e){super(e)}},Zh=[0,Fe,Ue,[0,Fe],xe],Bb=xi(508968150,Hg);ze[508968150]=[0,Fe,od,Zh,Ue,[0,[0,Gg]]],ze[508968149]=Zh;var dr=class extends xt{constructor(e){super(e)}l(){return Qt(this,rd,2)}g(){oe(this,2)}},Wg=[0,Fe,zg];ze[478825465]=Wg;var Ob=class extends xt{constructor(e){super(e)}},Xg=class extends xt{constructor(e){super(e)}},ad=class extends xt{constructor(e){super(e)}},cd=class extends xt{constructor(e){super(e)}},qg=class extends xt{constructor(e){super(e)}},Sp=[0,Fe,[0,Fe],Wg,-1],Yg=[0,Fe,Ue,ke],ld=[0,Fe,Ue],jg=[0,Fe,Yg,ld,Ue],zb=xi(479097054,qg);ze[479097054]=[0,Fe,jg,Sp],ze[463370452]=Sp,ze[464864288]=Yg;var Gb=xi(462713202,cd);ze[462713202]=jg,ze[474472470]=ld;var Vb=class extends xt{constructor(e){super(e)}},$g=class extends xt{constructor(e){super(e)}},Kg=class extends xt{constructor(e){super(e)}},Zg=class extends xt{constructor(e){super(e)}},hd=[0,Fe,Ue,-1,ke],Jh=[0,Fe,Ue,xe];Zg.prototype.g=Ac([0,Fe,ld,[0,Fe],od,Zh,hd,Jh]);var Jg=class extends xt{constructor(e){super(e)}},Hb=xi(456383383,Jg);ze[456383383]=[0,Fe,zg];var Qg=class extends xt{constructor(e){super(e)}},Wb=xi(476348187,Qg);ze[476348187]=[0,Fe,Fb];var t1=class extends xt{constructor(e){super(e)}},bp=class extends xt{constructor(e){super(e)}},e1=[0,Qe,-1],Xb=xi(458105876,class extends xt{constructor(e){super(e)}g(){let e;var t=this.v;const n=0|t[yt];return e=Pn(this,n),t=(function(i,s,r,o){var a=bp;!o&&eo(i)&&(r=0|(s=i.v)[yt]);var c=Vi(s,2);if(i=!1,c==null){if(o)return ip();c=[]}else if(c.constructor===Gi){if(!(2&c.J)||o)return c;c=c.V()}else Array.isArray(c)?i=!!(2&(0|c[yt])):c=[];if(o){if(!c.length)return ip();i||(i=!0,Wo(c))}else i&&(i=!1,Fo(c),c=jm(c));return!i&&32&r&&Ho(c,32),r=Oe(s,r,2,o=new Gi(c,a,YS,void 0)),i||Ws(s,r),o})(this,t,n,e),!e&&bp&&(t.ra=!0),t}});ze[458105876]=[0,e1,gb,[!0,fs,[0,ae,-1,Je]],[0,$o,xe,Qe]];var ud=class extends xt{constructor(e){super(e)}},n1=xi(458105758,ud);ze[458105758]=[0,Fe,ae,e1];var xl=class extends xt{constructor(e){super(e)}},Ep=[0,vb,-1,Bs],qb=class extends xt{constructor(e){super(e)}},i1=class extends xt{constructor(e){super(e)}},Qh=[1,2];i1.prototype.g=Ac([0,Qh,pe,Ep,pe,[0,qe,Ep]]);var s1=class extends xt{constructor(e){super(e)}},Yb=xi(443442058,s1);ze[443442058]=[0,Fe,ae,ke,Ue,Je,-1,xe,Ue],ze[514774813]=hd;var r1=class extends xt{constructor(e){super(e)}},jb=xi(516587230,r1);function tu(e,t){return t=t?t.clone():new rd,e.displayNamesLocale!==void 0?oe(t,1,Yo(e.displayNamesLocale)):e.displayNamesLocale===void 0&&oe(t,1),e.maxResults!==void 0?Wi(t,2,e.maxResults):"maxResults"in e&&oe(t,2),e.scoreThreshold!==void 0?wt(t,3,e.scoreThreshold):"scoreThreshold"in e&&oe(t,3),e.categoryAllowlist!==void 0?Qa(t,4,e.categoryAllowlist):"categoryAllowlist"in e&&oe(t,4),e.categoryDenylist!==void 0?Qa(t,5,e.categoryDenylist):"categoryDenylist"in e&&oe(t,5),t}function o1(e){const t=Number(e);return Number.isSafeInteger(t)?t:String(e)}function dd(e,t=-1,n=""){return{categories:e.map((i=>({index:Gn(i,1)??0??-1,score:Ce(i,2)??0,categoryName:je(ye(i,3))??""??"",displayName:je(ye(i,4))??""??""}))),headIndex:t,headName:n}}function $b(e){const t={classifications:Hi(e,Rb,1).map((n=>{var i;return dd(((i=Qt(n,Dg,4))==null?void 0:i.g())??[],Gn(n,2)??0,je(ye(n,3))??"")}))};return(function(n){return n==null?n:typeof n=="bigint"?(qh(n)?n=Number(n):(n=Xo(64,n),n=qh(n)?Number(n):String(n)),n):qo(n)?typeof n=="number"?Du(n):Om(n):void 0})(ye(e,2,void 0,void 0,Za))!=null&&(t.timestampMs=o1(ye(e,2,void 0,void 0,Za)??Xm)),t}function a1(e){var o,a;var t=Rs(e,3,di,Ps()),n=Rs(e,2,Qr,Ps()),i=Rs(e,1,je,Ps()),s=Rs(e,9,je,Ps());const r={categories:[],keypoints:[]};for(let c=0;c<t.length;c++)r.categories.push({score:t[c],index:n[c]??-1,categoryName:i[c]??"",displayName:s[c]??""});if((t=(o=Qt(e,yl,4))==null?void 0:o.l())&&(r.boundingBox={originX:Gn(t,1,Qi)??0,originY:Gn(t,2,Qi)??0,width:Gn(t,3,Qi)??0,height:Gn(t,4,Qi)??0,angle:0}),(a=Qt(e,yl,4))==null?void 0:a.g().length)for(const c of Qt(e,yl,4).g())r.keypoints.push({x:ye(c,1,void 0,Qi,di)??0,y:ye(c,2,void 0,Qi,di)??0,score:ye(c,4,void 0,Qi,di)??0,label:je(ye(c,3,void 0,Qi))??""});return r}function Rc(e){const t=[];for(const n of Hi(e,Ng,1))t.push({x:Ce(n,1)??0,y:Ce(n,2)??0,z:Ce(n,3)??0,visibility:Ce(n,4)??0});return t}function Po(e){const t=[];for(const n of Hi(e,kg,1))t.push({x:Ce(n,1)??0,y:Ce(n,2)??0,z:Ce(n,3)??0,visibility:Ce(n,4)??0});return t}function wp(e){return Array.from(e,(t=>t>127?t-256:t))}function Tp(e,t){if(e.length!==t.length)throw Error(`Cannot compute cosine similarity between embeddings of different sizes (${e.length} vs. ${t.length}).`);let n=0,i=0,s=0;for(let r=0;r<e.length;r++)n+=e[r]*t[r],i+=e[r]*e[r],s+=t[r]*t[r];if(i<=0||s<=0)throw Error("Cannot compute cosine similarity on embedding with 0 norm.");return n/Math.sqrt(i*s)}let Ca;ze[516587230]=[0,Fe,hd,Jh,Ue],ze[518928384]=Jh;const Kb=new Uint8Array([0,97,115,109,1,0,0,0,1,5,1,96,0,1,123,3,2,1,0,10,10,1,8,0,65,0,253,15,253,98,11]);async function c1(e){if(e)return!0;if(Ca===void 0)try{await WebAssembly.instantiate(Kb),Ca=!0}catch{Ca=!1}return Ca}async function Pa(e,t,n){return{wasmLoaderPath:`${t}/${e}_${n=`wasm${n?"_module":""}${await c1(n)?"":"_nosimd"}_internal`}.js`,wasmBinaryPath:`${t}/${e}_${n}.wasm`}}var _r=class{};function l1(){var e=navigator;return typeof OffscreenCanvas<"u"&&(!(function(t=navigator){return(t=t.userAgent).includes("Safari")&&!t.includes("Chrome")})(e)||!!((e=e.userAgent.match(/Version\/([\d]+).*Safari/))&&e.length>=1&&Number(e[1])>=17))}async function Ap(e){if(typeof importScripts!="function"){const t=document.createElement("script");return t.src=e.toString(),t.crossOrigin="anonymous",new Promise(((n,i)=>{t.addEventListener("load",(()=>{n()}),!1),t.addEventListener("error",(s=>{i(s)}),!1),document.body.appendChild(t)}))}try{importScripts(e.toString())}catch(t){if(!(t instanceof TypeError))throw t;{const n=self.import;n?await n(e.toString()):await import(e.toString())}}}function h1(e){return e.videoWidth!==void 0?[e.videoWidth,e.videoHeight]:e.naturalWidth!==void 0?[e.naturalWidth,e.naturalHeight]:e.displayWidth!==void 0?[e.displayWidth,e.displayHeight]:[e.width,e.height]}function St(e,t,n){e.m||console.error("No wasm multistream support detected: ensure dependency inclusion of :gl_graph_runner_internal_multi_input target"),n(t=e.i.stringToNewUTF8(t)),e.i._free(t)}function Cp(e,t,n){if(!e.i.canvas)throw Error("No OpenGL canvas configured.");if(n?e.i._bindTextureToStream(n):e.i._bindTextureToCanvas(),!(n=e.i.canvas.getContext("webgl2")||e.i.canvas.getContext("webgl")))throw Error("Failed to obtain WebGL context from the provided canvas. `getContext()` should only be invoked with `webgl` or `webgl2`.");e.i.gpuOriginForWebTexturesIsBottomLeft&&n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!0),n.texImage2D(n.TEXTURE_2D,0,n.RGBA,n.RGBA,n.UNSIGNED_BYTE,t),e.i.gpuOriginForWebTexturesIsBottomLeft&&n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1);const[i,s]=h1(t);return!e.l||i===e.i.canvas.width&&s===e.i.canvas.height||(e.i.canvas.width=i,e.i.canvas.height=s),[i,s]}function Pp(e,t,n){e.m||console.error("No wasm multistream support detected: ensure dependency inclusion of :gl_graph_runner_internal_multi_input target");const i=new Uint32Array(t.length);for(let s=0;s<t.length;s++)i[s]=e.i.stringToNewUTF8(t[s]);t=e.i._malloc(4*i.length),e.i.HEAPU32.set(i,t>>2),n(t);for(const s of i)e.i._free(s);e.i._free(t)}function ii(e,t,n){e.i.simpleListeners=e.i.simpleListeners||{},e.i.simpleListeners[t]=n}function ts(e,t,n){let i=[];e.i.simpleListeners=e.i.simpleListeners||{},e.i.simpleListeners[t]=(s,r,o)=>{r?(n(i,o),i=[]):i.push(s)}}_r.forVisionTasks=function(e,t=!1){return Pa("vision",e??Aa``,t)},_r.forTextTasks=function(e,t=!1){return Pa("text",e??Aa``,t)},_r.forGenAiTasks=function(e,t=!1){return Pa("genai",e??Aa``,t)},_r.forAudioTasks=function(e,t=!1){return Pa("audio",e??Aa``,t)},_r.isSimdSupported=function(e=!1){return c1(e)};async function Zb(e,t,n,i){return e=await(async(s,r,o,a,c)=>{if(r&&await Ap(r),!self.ModuleFactory||o&&(await Ap(o),!self.ModuleFactory))throw Error("ModuleFactory not set.");return self.Module&&c&&((r=self.Module).locateFile=c.locateFile,c.mainScriptUrlOrBlob&&(r.mainScriptUrlOrBlob=c.mainScriptUrlOrBlob)),c=await self.ModuleFactory(self.Module||c),self.ModuleFactory=self.Module=void 0,new s(c,a)})(e,n.wasmLoaderPath,n.assetLoaderPath,t,{locateFile:s=>s.endsWith(".wasm")?n.wasmBinaryPath.toString():n.assetBinaryPath&&s.endsWith(".data")?n.assetBinaryPath.toString():s}),await e.o(i),e}function Ml(e,t){const n=Qt(e.baseOptions,ic,1)||new ic;typeof t=="string"?(oe(n,2,Yo(t)),oe(n,1)):t instanceof Uint8Array&&(oe(n,1,Pu(t,!1)),oe(n,2)),Tt(e.baseOptions,0,1,n)}function Rp(e){try{const t=e.H.length;if(t===1)throw Error(e.H[0].message);if(t>1)throw Error("Encountered multiple errors: "+e.H.map((n=>n.message)).join(", "))}finally{e.H=[]}}function dt(e,t){e.C=Math.max(e.C,t)}function Lc(e,t){e.B=new gn,Rn(e.B,2,"PassThroughCalculator"),me(e.B,"free_memory"),qt(e.B,"free_memory_unused_out"),Se(t,"free_memory"),Hn(t,e.B)}function Gr(e,t){me(e.B,t),qt(e.B,t+"_unused_out")}function Ic(e){e.g.addBoolToStream(!0,"free_memory",e.C)}var eu=class{constructor(e){this.g=e,this.H=[],this.C=0,this.g.setAutoRenderToScreen(!1)}l(e,t=!0){var n,i,s,r,o,a;if(t){const c=e.baseOptions||{};if((n=e.baseOptions)!=null&&n.modelAssetBuffer&&((i=e.baseOptions)!=null&&i.modelAssetPath))throw Error("Cannot set both baseOptions.modelAssetPath and baseOptions.modelAssetBuffer");if(!((s=Qt(this.baseOptions,ic,1))!=null&&s.g()||(r=Qt(this.baseOptions,ic,1))!=null&&r.l()||(o=e.baseOptions)!=null&&o.modelAssetBuffer||(a=e.baseOptions)!=null&&a.modelAssetPath))throw Error("Either baseOptions.modelAssetPath or baseOptions.modelAssetBuffer must be set");if((function(l,h){let u=Qt(l.baseOptions,Mp,3);if(!u){var d=u=new Mp,f=new mp;Ao(d,4,Xa,f)}"delegate"in h&&(h.delegate==="GPU"?(h=u,d=new bb,Ao(h,2,Xa,d)):(h=u,d=new mp,Ao(h,4,Xa,d))),Tt(l.baseOptions,0,3,u)})(this,c),c.modelAssetPath)return fetch(c.modelAssetPath.toString()).then((l=>{if(l.ok)return l.arrayBuffer();throw Error(`Failed to fetch model: ${c.modelAssetPath} (${l.status})`)})).then((l=>{try{this.g.i.FS_unlink("/model.dat")}catch{}this.g.i.FS_createDataFile("/","model.dat",new Uint8Array(l),!0,!1,!1),Ml(this,"/model.dat"),this.m(),this.L()}));if(c.modelAssetBuffer instanceof Uint8Array)Ml(this,c.modelAssetBuffer);else if(c.modelAssetBuffer)return(async function(l){const h=[];for(var u=0;;){const{done:d,value:f}=await l.read();if(d)break;h.push(f),u+=f.length}if(h.length===0)return new Uint8Array(0);if(h.length===1)return h[0];l=new Uint8Array(u),u=0;for(const d of h)l.set(d,u),u+=d.length;return l})(c.modelAssetBuffer).then((l=>{Ml(this,l),this.m(),this.L()}))}return this.m(),this.L(),Promise.resolve()}L(){}ca(){let e;if(this.g.ca((t=>{e=Eb(t)})),!e)throw Error("Failed to retrieve CalculatorGraphConfig");return e}setGraph(e,t){this.g.attachErrorListener(((n,i)=>{this.H.push(Error(i))})),this.g.Ja(),this.g.setGraph(e,t),this.B=void 0,Rp(this)}finishProcessing(){this.g.finishProcessing(),Rp(this)}close(){this.B=void 0,this.g.closeGraph()}};function ls(e,t){if(!e)throw Error(`Unable to obtain required WebGL resource: ${t}`);return e}eu.prototype.close=eu.prototype.close;class Jb{constructor(t,n,i,s){this.g=t,this.h=n,this.m=i,this.l=s}bind(){this.g.bindVertexArray(this.h)}close(){this.g.deleteVertexArray(this.h),this.g.deleteBuffer(this.m),this.g.deleteBuffer(this.l)}}function Lp(e,t,n){const i=e.g;if(n=ls(i.createShader(n),"Failed to create WebGL shader"),i.shaderSource(n,t),i.compileShader(n),!i.getShaderParameter(n,i.COMPILE_STATUS))throw Error(`Could not compile WebGL shader: ${i.getShaderInfoLog(n)}`);return i.attachShader(e.h,n),n}function Ip(e,t){const n=e.g,i=ls(n.createVertexArray(),"Failed to create vertex array");n.bindVertexArray(i);const s=ls(n.createBuffer(),"Failed to create buffer");n.bindBuffer(n.ARRAY_BUFFER,s),n.enableVertexAttribArray(e.O),n.vertexAttribPointer(e.O,2,n.FLOAT,!1,0,0),n.bufferData(n.ARRAY_BUFFER,new Float32Array([-1,-1,-1,1,1,1,1,-1]),n.STATIC_DRAW);const r=ls(n.createBuffer(),"Failed to create buffer");return n.bindBuffer(n.ARRAY_BUFFER,r),n.enableVertexAttribArray(e.L),n.vertexAttribPointer(e.L,2,n.FLOAT,!1,0,0),n.bufferData(n.ARRAY_BUFFER,new Float32Array(t?[0,1,0,0,1,0,1,1]:[0,0,0,1,1,1,1,0]),n.STATIC_DRAW),n.bindBuffer(n.ARRAY_BUFFER,null),n.bindVertexArray(null),new Jb(n,i,s,r)}function fd(e,t){if(e.g){if(t!==e.g)throw Error("Cannot change GL context once initialized")}else e.g=t}function Qb(e,t,n,i){return fd(e,t),e.h||(e.m(),e.D()),n?(e.u||(e.u=Ip(e,!0)),n=e.u):(e.A||(e.A=Ip(e,!1)),n=e.A),t.useProgram(e.h),n.bind(),e.l(),e=i(),n.g.bindVertexArray(null),e}function u1(e,t,n){return fd(e,t),e=ls(t.createTexture(),"Failed to create texture"),t.bindTexture(t.TEXTURE_2D,e),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_S,t.CLAMP_TO_EDGE),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_T,t.CLAMP_TO_EDGE),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MIN_FILTER,n??t.LINEAR),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MAG_FILTER,n??t.LINEAR),t.bindTexture(t.TEXTURE_2D,null),e}function d1(e,t,n){fd(e,t),e.B||(e.B=ls(t.createFramebuffer(),"Failed to create framebuffe.")),t.bindFramebuffer(t.FRAMEBUFFER,e.B),t.framebufferTexture2D(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,n,0)}function tE(e){var t;(t=e.g)==null||t.bindFramebuffer(e.g.FRAMEBUFFER,null)}var f1=class{H(){return`
  precision mediump float;
  varying vec2 vTex;
  uniform sampler2D inputTexture;
  void main() {
    gl_FragColor = texture2D(inputTexture, vTex);
  }
 `}m(){const e=this.g;if(this.h=ls(e.createProgram(),"Failed to create WebGL program"),this.X=Lp(this,`
  attribute vec2 aVertex;
  attribute vec2 aTex;
  varying vec2 vTex;
  void main(void) {
    gl_Position = vec4(aVertex, 0.0, 1.0);
    vTex = aTex;
  }`,e.VERTEX_SHADER),this.W=Lp(this,this.H(),e.FRAGMENT_SHADER),e.linkProgram(this.h),!e.getProgramParameter(this.h,e.LINK_STATUS))throw Error(`Error during program linking: ${e.getProgramInfoLog(this.h)}`);this.O=e.getAttribLocation(this.h,"aVertex"),this.L=e.getAttribLocation(this.h,"aTex")}D(){}l(){}close(){if(this.h){const e=this.g;e.deleteProgram(this.h),e.deleteShader(this.X),e.deleteShader(this.W)}this.B&&this.g.deleteFramebuffer(this.B),this.A&&this.A.close(),this.u&&this.u.close()}};function Ii(e,t){switch(t){case 0:return e.g.find((n=>n instanceof Uint8Array));case 1:return e.g.find((n=>n instanceof Float32Array));case 2:return e.g.find((n=>typeof WebGLTexture<"u"&&n instanceof WebGLTexture));default:throw Error(`Type is not supported: ${t}`)}}function nu(e){var t=Ii(e,1);if(!t){if(t=Ii(e,0))t=new Float32Array(t).map((i=>i/255));else{t=new Float32Array(e.width*e.height);const i=Vr(e);var n=pd(e);if(d1(n,i,p1(e)),"iPad Simulator;iPhone Simulator;iPod Simulator;iPad;iPhone;iPod".split(";").includes(navigator.platform)||navigator.userAgent.includes("Mac")&&"document"in self&&"ontouchend"in self.document){n=new Float32Array(e.width*e.height*4),i.readPixels(0,0,e.width,e.height,i.RGBA,i.FLOAT,n);for(let s=0,r=0;s<t.length;++s,r+=4)t[s]=n[r]}else i.readPixels(0,0,e.width,e.height,i.RED,i.FLOAT,t)}e.g.push(t)}return t}function p1(e){let t=Ii(e,2);if(!t){const n=Vr(e);t=g1(e);const i=nu(e),s=m1(e);n.texImage2D(n.TEXTURE_2D,0,s,e.width,e.height,0,n.RED,n.FLOAT,i),iu(e)}return t}function Vr(e){if(!e.canvas)throw Error("Conversion to different image formats require that a canvas is passed when initializing the image.");return e.h||(e.h=ls(e.canvas.getContext("webgl2"),"You cannot use a canvas that is already bound to a different type of rendering context.")),e.h}function m1(e){if(e=Vr(e),!Ra)if(e.getExtension("EXT_color_buffer_float")&&e.getExtension("OES_texture_float_linear")&&e.getExtension("EXT_float_blend"))Ra=e.R32F;else{if(!e.getExtension("EXT_color_buffer_half_float"))throw Error("GPU does not fully support 4-channel float32 or float16 formats");Ra=e.R16F}return Ra}function pd(e){return e.l||(e.l=new f1),e.l}function g1(e){const t=Vr(e);t.viewport(0,0,e.width,e.height),t.activeTexture(t.TEXTURE0);let n=Ii(e,2);return n||(n=u1(pd(e),t,e.m?t.LINEAR:t.NEAREST),e.g.push(n),e.j=!0),t.bindTexture(t.TEXTURE_2D,n),n}function iu(e){e.h.bindTexture(e.h.TEXTURE_2D,null)}var Ra,Xe=class{constructor(e,t,n,i,s,r,o){this.g=e,this.m=t,this.j=n,this.canvas=i,this.l=s,this.width=r,this.height=o,this.j&&--Dp===0&&console.error("You seem to be creating MPMask instances without invoking .close(). This leaks resources.")}Fa(){return!!Ii(this,0)}ka(){return!!Ii(this,1)}R(){return!!Ii(this,2)}ja(){return(t=Ii(e=this,0))||(t=nu(e),t=new Uint8Array(t.map((n=>Math.round(255*n)))),e.g.push(t)),t;var e,t}ia(){return nu(this)}N(){return p1(this)}clone(){const e=[];for(const t of this.g){let n;if(t instanceof Uint8Array)n=new Uint8Array(t);else if(t instanceof Float32Array)n=new Float32Array(t);else{if(!(t instanceof WebGLTexture))throw Error(`Type is not supported: ${t}`);{const i=Vr(this),s=pd(this);i.activeTexture(i.TEXTURE1),n=u1(s,i,this.m?i.LINEAR:i.NEAREST),i.bindTexture(i.TEXTURE_2D,n);const r=m1(this);i.texImage2D(i.TEXTURE_2D,0,r,this.width,this.height,0,i.RED,i.FLOAT,null),i.bindTexture(i.TEXTURE_2D,null),d1(s,i,n),Qb(s,i,!1,(()=>{g1(this),i.clearColor(0,0,0,0),i.clear(i.COLOR_BUFFER_BIT),i.drawArrays(i.TRIANGLE_FAN,0,4),iu(this)})),tE(s),iu(this)}}e.push(n)}return new Xe(e,this.m,this.R(),this.canvas,this.l,this.width,this.height)}close(){this.j&&Vr(this).deleteTexture(Ii(this,2)),Dp=-1}};Xe.prototype.close=Xe.prototype.close,Xe.prototype.clone=Xe.prototype.clone,Xe.prototype.getAsWebGLTexture=Xe.prototype.N,Xe.prototype.getAsFloat32Array=Xe.prototype.ia,Xe.prototype.getAsUint8Array=Xe.prototype.ja,Xe.prototype.hasWebGLTexture=Xe.prototype.R,Xe.prototype.hasFloat32Array=Xe.prototype.ka,Xe.prototype.hasUint8Array=Xe.prototype.Fa;var Dp=250;function Qn(...e){return e.map((([t,n])=>({start:t,end:n})))}const eE=(function(e){return class extends e{Ja(){this.i._registerModelResourcesGraphService()}}})((Up=class{constructor(e,t){this.l=!0,this.i=e,this.g=null,this.h=0,this.m=typeof this.i._addIntToInputStream=="function",t!==void 0?this.i.canvas=t:l1()?this.i.canvas=new OffscreenCanvas(1,1):(console.warn("OffscreenCanvas not supported and GraphRunner constructor glCanvas parameter is undefined. Creating backup canvas."),this.i.canvas=document.createElement("canvas"))}async initializeGraph(e){const t=await(await fetch(e)).arrayBuffer();e=!(e.endsWith(".pbtxt")||e.endsWith(".textproto")),this.setGraph(new Uint8Array(t),e)}setGraphFromString(e){this.setGraph(new TextEncoder().encode(e),!1)}setGraph(e,t){const n=e.length,i=this.i._malloc(n);this.i.HEAPU8.set(e,i),t?this.i._changeBinaryGraph(n,i):this.i._changeTextGraph(n,i),this.i._free(i)}configureAudio(e,t,n,i,s){this.i._configureAudio||console.warn('Attempting to use configureAudio without support for input audio. Is build dep ":gl_graph_runner_audio" missing?'),St(this,i||"input_audio",(r=>{St(this,s=s||"audio_header",(o=>{this.i._configureAudio(r,o,e,t??0,n)}))}))}setAutoResizeCanvas(e){this.l=e}setAutoRenderToScreen(e){this.i._setAutoRenderToScreen(e)}setGpuBufferVerticalFlip(e){this.i.gpuOriginForWebTexturesIsBottomLeft=e}ca(e){ii(this,"__graph_config__",(t=>{e(t)})),St(this,"__graph_config__",(t=>{this.i._getGraphConfig(t,void 0)})),delete this.i.simpleListeners.__graph_config__}attachErrorListener(e){this.i.errorListener=e}attachEmptyPacketListener(e,t){this.i.emptyPacketListeners=this.i.emptyPacketListeners||{},this.i.emptyPacketListeners[e]=t}addAudioToStream(e,t,n){this.addAudioToStreamWithShape(e,0,0,t,n)}addAudioToStreamWithShape(e,t,n,i,s){const r=4*e.length;this.h!==r&&(this.g&&this.i._free(this.g),this.g=this.i._malloc(r),this.h=r),this.i.HEAPF32.set(e,this.g/4),St(this,i,(o=>{this.i._addAudioToInputStream(this.g,t,n,o,s)}))}addGpuBufferToStream(e,t,n){St(this,t,(i=>{const[s,r]=Cp(this,e,i);this.i._addBoundTextureToStream(i,s,r,n)}))}addBoolToStream(e,t,n){St(this,t,(i=>{this.i._addBoolToInputStream(e,i,n)}))}addDoubleToStream(e,t,n){St(this,t,(i=>{this.i._addDoubleToInputStream(e,i,n)}))}addFloatToStream(e,t,n){St(this,t,(i=>{this.i._addFloatToInputStream(e,i,n)}))}addIntToStream(e,t,n){St(this,t,(i=>{this.i._addIntToInputStream(e,i,n)}))}addUintToStream(e,t,n){St(this,t,(i=>{this.i._addUintToInputStream(e,i,n)}))}addStringToStream(e,t,n){St(this,t,(i=>{St(this,e,(s=>{this.i._addStringToInputStream(s,i,n)}))}))}addStringRecordToStream(e,t,n){St(this,t,(i=>{Pp(this,Object.keys(e),(s=>{Pp(this,Object.values(e),(r=>{this.i._addFlatHashMapToInputStream(s,r,Object.keys(e).length,i,n)}))}))}))}addProtoToStream(e,t,n,i){St(this,n,(s=>{St(this,t,(r=>{const o=this.i._malloc(e.length);this.i.HEAPU8.set(e,o),this.i._addProtoToInputStream(o,e.length,r,s,i),this.i._free(o)}))}))}addEmptyPacketToStream(e,t){St(this,e,(n=>{this.i._addEmptyPacketToInputStream(n,t)}))}addBoolVectorToStream(e,t,n){St(this,t,(i=>{const s=this.i._allocateBoolVector(e.length);if(!s)throw Error("Unable to allocate new bool vector on heap.");for(const r of e)this.i._addBoolVectorEntry(s,r);this.i._addBoolVectorToInputStream(s,i,n)}))}addDoubleVectorToStream(e,t,n){St(this,t,(i=>{const s=this.i._allocateDoubleVector(e.length);if(!s)throw Error("Unable to allocate new double vector on heap.");for(const r of e)this.i._addDoubleVectorEntry(s,r);this.i._addDoubleVectorToInputStream(s,i,n)}))}addFloatVectorToStream(e,t,n){St(this,t,(i=>{const s=this.i._allocateFloatVector(e.length);if(!s)throw Error("Unable to allocate new float vector on heap.");for(const r of e)this.i._addFloatVectorEntry(s,r);this.i._addFloatVectorToInputStream(s,i,n)}))}addIntVectorToStream(e,t,n){St(this,t,(i=>{const s=this.i._allocateIntVector(e.length);if(!s)throw Error("Unable to allocate new int vector on heap.");for(const r of e)this.i._addIntVectorEntry(s,r);this.i._addIntVectorToInputStream(s,i,n)}))}addUintVectorToStream(e,t,n){St(this,t,(i=>{const s=this.i._allocateUintVector(e.length);if(!s)throw Error("Unable to allocate new unsigned int vector on heap.");for(const r of e)this.i._addUintVectorEntry(s,r);this.i._addUintVectorToInputStream(s,i,n)}))}addStringVectorToStream(e,t,n){St(this,t,(i=>{const s=this.i._allocateStringVector(e.length);if(!s)throw Error("Unable to allocate new string vector on heap.");for(const r of e)St(this,r,(o=>{this.i._addStringVectorEntry(s,o)}));this.i._addStringVectorToInputStream(s,i,n)}))}addBoolToInputSidePacket(e,t){St(this,t,(n=>{this.i._addBoolToInputSidePacket(e,n)}))}addDoubleToInputSidePacket(e,t){St(this,t,(n=>{this.i._addDoubleToInputSidePacket(e,n)}))}addFloatToInputSidePacket(e,t){St(this,t,(n=>{this.i._addFloatToInputSidePacket(e,n)}))}addIntToInputSidePacket(e,t){St(this,t,(n=>{this.i._addIntToInputSidePacket(e,n)}))}addUintToInputSidePacket(e,t){St(this,t,(n=>{this.i._addUintToInputSidePacket(e,n)}))}addStringToInputSidePacket(e,t){St(this,t,(n=>{St(this,e,(i=>{this.i._addStringToInputSidePacket(i,n)}))}))}addProtoToInputSidePacket(e,t,n){St(this,n,(i=>{St(this,t,(s=>{const r=this.i._malloc(e.length);this.i.HEAPU8.set(e,r),this.i._addProtoToInputSidePacket(r,e.length,s,i),this.i._free(r)}))}))}addBoolVectorToInputSidePacket(e,t){St(this,t,(n=>{const i=this.i._allocateBoolVector(e.length);if(!i)throw Error("Unable to allocate new bool vector on heap.");for(const s of e)this.i._addBoolVectorEntry(i,s);this.i._addBoolVectorToInputSidePacket(i,n)}))}addDoubleVectorToInputSidePacket(e,t){St(this,t,(n=>{const i=this.i._allocateDoubleVector(e.length);if(!i)throw Error("Unable to allocate new double vector on heap.");for(const s of e)this.i._addDoubleVectorEntry(i,s);this.i._addDoubleVectorToInputSidePacket(i,n)}))}addFloatVectorToInputSidePacket(e,t){St(this,t,(n=>{const i=this.i._allocateFloatVector(e.length);if(!i)throw Error("Unable to allocate new float vector on heap.");for(const s of e)this.i._addFloatVectorEntry(i,s);this.i._addFloatVectorToInputSidePacket(i,n)}))}addIntVectorToInputSidePacket(e,t){St(this,t,(n=>{const i=this.i._allocateIntVector(e.length);if(!i)throw Error("Unable to allocate new int vector on heap.");for(const s of e)this.i._addIntVectorEntry(i,s);this.i._addIntVectorToInputSidePacket(i,n)}))}addUintVectorToInputSidePacket(e,t){St(this,t,(n=>{const i=this.i._allocateUintVector(e.length);if(!i)throw Error("Unable to allocate new unsigned int vector on heap.");for(const s of e)this.i._addUintVectorEntry(i,s);this.i._addUintVectorToInputSidePacket(i,n)}))}addStringVectorToInputSidePacket(e,t){St(this,t,(n=>{const i=this.i._allocateStringVector(e.length);if(!i)throw Error("Unable to allocate new string vector on heap.");for(const s of e)St(this,s,(r=>{this.i._addStringVectorEntry(i,r)}));this.i._addStringVectorToInputSidePacket(i,n)}))}attachBoolListener(e,t){ii(this,e,t),St(this,e,(n=>{this.i._attachBoolListener(n)}))}attachBoolVectorListener(e,t){ts(this,e,t),St(this,e,(n=>{this.i._attachBoolVectorListener(n)}))}attachIntListener(e,t){ii(this,e,t),St(this,e,(n=>{this.i._attachIntListener(n)}))}attachIntVectorListener(e,t){ts(this,e,t),St(this,e,(n=>{this.i._attachIntVectorListener(n)}))}attachUintListener(e,t){ii(this,e,t),St(this,e,(n=>{this.i._attachUintListener(n)}))}attachUintVectorListener(e,t){ts(this,e,t),St(this,e,(n=>{this.i._attachUintVectorListener(n)}))}attachDoubleListener(e,t){ii(this,e,t),St(this,e,(n=>{this.i._attachDoubleListener(n)}))}attachDoubleVectorListener(e,t){ts(this,e,t),St(this,e,(n=>{this.i._attachDoubleVectorListener(n)}))}attachFloatListener(e,t){ii(this,e,t),St(this,e,(n=>{this.i._attachFloatListener(n)}))}attachFloatVectorListener(e,t){ts(this,e,t),St(this,e,(n=>{this.i._attachFloatVectorListener(n)}))}attachStringListener(e,t){ii(this,e,t),St(this,e,(n=>{this.i._attachStringListener(n)}))}attachStringVectorListener(e,t){ts(this,e,t),St(this,e,(n=>{this.i._attachStringVectorListener(n)}))}attachProtoListener(e,t,n){ii(this,e,t),St(this,e,(i=>{this.i._attachProtoListener(i,n||!1)}))}attachProtoVectorListener(e,t,n){ts(this,e,t),St(this,e,(i=>{this.i._attachProtoVectorListener(i,n||!1)}))}attachAudioListener(e,t,n){this.i._attachAudioListener||console.warn('Attempting to use attachAudioListener without support for output audio. Is build dep ":gl_graph_runner_audio_out" missing?'),ii(this,e,((i,s)=>{i=new Float32Array(i.buffer,i.byteOffset,i.length/4),t(i,s)})),St(this,e,(i=>{this.i._attachAudioListener(i,n||!1)}))}finishProcessing(){this.i._waitUntilIdle()}closeGraph(){this.i._closeGraph(),this.i.simpleListeners=void 0,this.i.emptyPacketListeners=void 0}},class extends Up{get ga(){return this.i}pa(e,t,n){St(this,t,(i=>{const[s,r]=Cp(this,e,i);this.ga._addBoundTextureAsImageToStream(i,s,r,n)}))}Z(e,t){ii(this,e,t),St(this,e,(n=>{this.ga._attachImageListener(n)}))}aa(e,t){ts(this,e,t),St(this,e,(n=>{this.ga._attachImageVectorListener(n)}))}}));var Up,ti=class extends eE{};async function Zt(e,t,n){return(async function(i,s,r,o){return Zb(i,s,r,o)})(e,n.canvas??(l1()?void 0:document.createElement("canvas")),t,n)}function _1(e,t,n,i){if(e.U){const r=new Bg;if(n!=null&&n.regionOfInterest){if(!e.oa)throw Error("This task doesn't support region-of-interest.");var s=n.regionOfInterest;if(s.left>=s.right||s.top>=s.bottom)throw Error("Expected RectF with left < right and top < bottom.");if(s.left<0||s.top<0||s.right>1||s.bottom>1)throw Error("Expected RectF values to be in [0,1].");wt(r,1,(s.left+s.right)/2),wt(r,2,(s.top+s.bottom)/2),wt(r,4,s.right-s.left),wt(r,3,s.bottom-s.top)}else wt(r,1,.5),wt(r,2,.5),wt(r,4,1),wt(r,3,1);if(n!=null&&n.rotationDegrees){if((n==null?void 0:n.rotationDegrees)%90!=0)throw Error("Expected rotation to be a multiple of 90°.");if(wt(r,5,-Math.PI*n.rotationDegrees/180),(n==null?void 0:n.rotationDegrees)%180!=0){const[o,a]=h1(t);n=Ce(r,3)*a/o,s=Ce(r,4)*o/a,wt(r,4,n),wt(r,3,s)}}e.g.addProtoToStream(r.g(),"mediapipe.NormalizedRect",e.U,i)}e.g.pa(t,e.X,i??performance.now()),e.finishProcessing()}function ei(e,t,n){var i;if((i=e.baseOptions)!=null&&i.g())throw Error("Task is not initialized with image mode. 'runningMode' must be set to 'IMAGE'.");_1(e,t,n,e.C+1)}function Mi(e,t,n,i){var s;if(!((s=e.baseOptions)!=null&&s.g()))throw Error("Task is not initialized with video mode. 'runningMode' must be set to 'VIDEO'.");_1(e,t,n,i)}function Hr(e,t,n,i){var s=t.data;const r=t.width,o=r*(t=t.height);if((s instanceof Uint8Array||s instanceof Float32Array)&&s.length!==o)throw Error("Unsupported channel count: "+s.length/o);return e=new Xe([s],n,!1,e.g.i.canvas,e.P,r,t),i?e.clone():e}var Ln=class extends eu{constructor(e,t,n,i){super(e),this.g=e,this.X=t,this.U=n,this.oa=i,this.P=new f1}l(e,t=!0){if("runningMode"in e&&oe(this.baseOptions,2,No(!!e.runningMode&&e.runningMode!=="IMAGE")),e.canvas!==void 0&&this.g.i.canvas!==e.canvas)throw Error("You must create a new task to reset the canvas.");return super.l(e,t)}close(){this.P.close(),super.close()}};Ln.prototype.close=Ln.prototype.close;var Nn=class extends Ln{constructor(e,t){super(new ti(e,t),"image_in","norm_rect_in",!1),this.j={detections:[]},Tt(e=this.h=new Pc,0,1,t=new Te),wt(this.h,2,.5),wt(this.h,3,.3)}get baseOptions(){return Qt(this.h,Te,1)}set baseOptions(e){Tt(this.h,0,1,e)}o(e){return"minDetectionConfidence"in e&&wt(this.h,2,e.minDetectionConfidence??.5),"minSuppressionThreshold"in e&&wt(this.h,3,e.minSuppressionThreshold??.3),this.l(e)}F(e,t){return this.j={detections:[]},ei(this,e,t),this.j}G(e,t,n){return this.j={detections:[]},Mi(this,e,n,t),this.j}m(){var e=new Dn;Se(e,"image_in"),Se(e,"norm_rect_in"),te(e,"detections");const t=new In;yi(t,kb,this.h);const n=new gn;Rn(n,2,"mediapipe.tasks.vision.face_detector.FaceDetectorGraph"),me(n,"IMAGE:image_in"),me(n,"NORM_RECT:norm_rect_in"),qt(n,"DETECTIONS:detections"),n.o(t),Hn(e,n),this.g.attachProtoVectorListener("detections",((i,s)=>{for(const r of i)i=Fg(r),this.j.detections.push(a1(i));dt(this,s)})),this.g.attachEmptyPacketListener("detections",(i=>{dt(this,i)})),e=e.g(),this.setGraph(new Uint8Array(e),!0)}};Nn.prototype.detectForVideo=Nn.prototype.G,Nn.prototype.detect=Nn.prototype.F,Nn.prototype.setOptions=Nn.prototype.o,Nn.createFromModelPath=async function(e,t){return Zt(Nn,e,{baseOptions:{modelAssetPath:t}})},Nn.createFromModelBuffer=function(e,t){return Zt(Nn,e,{baseOptions:{modelAssetBuffer:t}})},Nn.createFromOptions=function(e,t){return Zt(Nn,e,t)};var md=Qn([61,146],[146,91],[91,181],[181,84],[84,17],[17,314],[314,405],[405,321],[321,375],[375,291],[61,185],[185,40],[40,39],[39,37],[37,0],[0,267],[267,269],[269,270],[270,409],[409,291],[78,95],[95,88],[88,178],[178,87],[87,14],[14,317],[317,402],[402,318],[318,324],[324,308],[78,191],[191,80],[80,81],[81,82],[82,13],[13,312],[312,311],[311,310],[310,415],[415,308]),gd=Qn([263,249],[249,390],[390,373],[373,374],[374,380],[380,381],[381,382],[382,362],[263,466],[466,388],[388,387],[387,386],[386,385],[385,384],[384,398],[398,362]),_d=Qn([276,283],[283,282],[282,295],[295,285],[300,293],[293,334],[334,296],[296,336]),v1=Qn([474,475],[475,476],[476,477],[477,474]),vd=Qn([33,7],[7,163],[163,144],[144,145],[145,153],[153,154],[154,155],[155,133],[33,246],[246,161],[161,160],[160,159],[159,158],[158,157],[157,173],[173,133]),yd=Qn([46,53],[53,52],[52,65],[65,55],[70,63],[63,105],[105,66],[66,107]),y1=Qn([469,470],[470,471],[471,472],[472,469]),xd=Qn([10,338],[338,297],[297,332],[332,284],[284,251],[251,389],[389,356],[356,454],[454,323],[323,361],[361,288],[288,397],[397,365],[365,379],[379,378],[378,400],[400,377],[377,152],[152,148],[148,176],[176,149],[149,150],[150,136],[136,172],[172,58],[58,132],[132,93],[93,234],[234,127],[127,162],[162,21],[21,54],[54,103],[103,67],[67,109],[109,10]),x1=[...md,...gd,..._d,...vd,...yd,...xd],M1=Qn([127,34],[34,139],[139,127],[11,0],[0,37],[37,11],[232,231],[231,120],[120,232],[72,37],[37,39],[39,72],[128,121],[121,47],[47,128],[232,121],[121,128],[128,232],[104,69],[69,67],[67,104],[175,171],[171,148],[148,175],[118,50],[50,101],[101,118],[73,39],[39,40],[40,73],[9,151],[151,108],[108,9],[48,115],[115,131],[131,48],[194,204],[204,211],[211,194],[74,40],[40,185],[185,74],[80,42],[42,183],[183,80],[40,92],[92,186],[186,40],[230,229],[229,118],[118,230],[202,212],[212,214],[214,202],[83,18],[18,17],[17,83],[76,61],[61,146],[146,76],[160,29],[29,30],[30,160],[56,157],[157,173],[173,56],[106,204],[204,194],[194,106],[135,214],[214,192],[192,135],[203,165],[165,98],[98,203],[21,71],[71,68],[68,21],[51,45],[45,4],[4,51],[144,24],[24,23],[23,144],[77,146],[146,91],[91,77],[205,50],[50,187],[187,205],[201,200],[200,18],[18,201],[91,106],[106,182],[182,91],[90,91],[91,181],[181,90],[85,84],[84,17],[17,85],[206,203],[203,36],[36,206],[148,171],[171,140],[140,148],[92,40],[40,39],[39,92],[193,189],[189,244],[244,193],[159,158],[158,28],[28,159],[247,246],[246,161],[161,247],[236,3],[3,196],[196,236],[54,68],[68,104],[104,54],[193,168],[168,8],[8,193],[117,228],[228,31],[31,117],[189,193],[193,55],[55,189],[98,97],[97,99],[99,98],[126,47],[47,100],[100,126],[166,79],[79,218],[218,166],[155,154],[154,26],[26,155],[209,49],[49,131],[131,209],[135,136],[136,150],[150,135],[47,126],[126,217],[217,47],[223,52],[52,53],[53,223],[45,51],[51,134],[134,45],[211,170],[170,140],[140,211],[67,69],[69,108],[108,67],[43,106],[106,91],[91,43],[230,119],[119,120],[120,230],[226,130],[130,247],[247,226],[63,53],[53,52],[52,63],[238,20],[20,242],[242,238],[46,70],[70,156],[156,46],[78,62],[62,96],[96,78],[46,53],[53,63],[63,46],[143,34],[34,227],[227,143],[123,117],[117,111],[111,123],[44,125],[125,19],[19,44],[236,134],[134,51],[51,236],[216,206],[206,205],[205,216],[154,153],[153,22],[22,154],[39,37],[37,167],[167,39],[200,201],[201,208],[208,200],[36,142],[142,100],[100,36],[57,212],[212,202],[202,57],[20,60],[60,99],[99,20],[28,158],[158,157],[157,28],[35,226],[226,113],[113,35],[160,159],[159,27],[27,160],[204,202],[202,210],[210,204],[113,225],[225,46],[46,113],[43,202],[202,204],[204,43],[62,76],[76,77],[77,62],[137,123],[123,116],[116,137],[41,38],[38,72],[72,41],[203,129],[129,142],[142,203],[64,98],[98,240],[240,64],[49,102],[102,64],[64,49],[41,73],[73,74],[74,41],[212,216],[216,207],[207,212],[42,74],[74,184],[184,42],[169,170],[170,211],[211,169],[170,149],[149,176],[176,170],[105,66],[66,69],[69,105],[122,6],[6,168],[168,122],[123,147],[147,187],[187,123],[96,77],[77,90],[90,96],[65,55],[55,107],[107,65],[89,90],[90,180],[180,89],[101,100],[100,120],[120,101],[63,105],[105,104],[104,63],[93,137],[137,227],[227,93],[15,86],[86,85],[85,15],[129,102],[102,49],[49,129],[14,87],[87,86],[86,14],[55,8],[8,9],[9,55],[100,47],[47,121],[121,100],[145,23],[23,22],[22,145],[88,89],[89,179],[179,88],[6,122],[122,196],[196,6],[88,95],[95,96],[96,88],[138,172],[172,136],[136,138],[215,58],[58,172],[172,215],[115,48],[48,219],[219,115],[42,80],[80,81],[81,42],[195,3],[3,51],[51,195],[43,146],[146,61],[61,43],[171,175],[175,199],[199,171],[81,82],[82,38],[38,81],[53,46],[46,225],[225,53],[144,163],[163,110],[110,144],[52,65],[65,66],[66,52],[229,228],[228,117],[117,229],[34,127],[127,234],[234,34],[107,108],[108,69],[69,107],[109,108],[108,151],[151,109],[48,64],[64,235],[235,48],[62,78],[78,191],[191,62],[129,209],[209,126],[126,129],[111,35],[35,143],[143,111],[117,123],[123,50],[50,117],[222,65],[65,52],[52,222],[19,125],[125,141],[141,19],[221,55],[55,65],[65,221],[3,195],[195,197],[197,3],[25,7],[7,33],[33,25],[220,237],[237,44],[44,220],[70,71],[71,139],[139,70],[122,193],[193,245],[245,122],[247,130],[130,33],[33,247],[71,21],[21,162],[162,71],[170,169],[169,150],[150,170],[188,174],[174,196],[196,188],[216,186],[186,92],[92,216],[2,97],[97,167],[167,2],[141,125],[125,241],[241,141],[164,167],[167,37],[37,164],[72,38],[38,12],[12,72],[38,82],[82,13],[13,38],[63,68],[68,71],[71,63],[226,35],[35,111],[111,226],[101,50],[50,205],[205,101],[206,92],[92,165],[165,206],[209,198],[198,217],[217,209],[165,167],[167,97],[97,165],[220,115],[115,218],[218,220],[133,112],[112,243],[243,133],[239,238],[238,241],[241,239],[214,135],[135,169],[169,214],[190,173],[173,133],[133,190],[171,208],[208,32],[32,171],[125,44],[44,237],[237,125],[86,87],[87,178],[178,86],[85,86],[86,179],[179,85],[84,85],[85,180],[180,84],[83,84],[84,181],[181,83],[201,83],[83,182],[182,201],[137,93],[93,132],[132,137],[76,62],[62,183],[183,76],[61,76],[76,184],[184,61],[57,61],[61,185],[185,57],[212,57],[57,186],[186,212],[214,207],[207,187],[187,214],[34,143],[143,156],[156,34],[79,239],[239,237],[237,79],[123,137],[137,177],[177,123],[44,1],[1,4],[4,44],[201,194],[194,32],[32,201],[64,102],[102,129],[129,64],[213,215],[215,138],[138,213],[59,166],[166,219],[219,59],[242,99],[99,97],[97,242],[2,94],[94,141],[141,2],[75,59],[59,235],[235,75],[24,110],[110,228],[228,24],[25,130],[130,226],[226,25],[23,24],[24,229],[229,23],[22,23],[23,230],[230,22],[26,22],[22,231],[231,26],[112,26],[26,232],[232,112],[189,190],[190,243],[243,189],[221,56],[56,190],[190,221],[28,56],[56,221],[221,28],[27,28],[28,222],[222,27],[29,27],[27,223],[223,29],[30,29],[29,224],[224,30],[247,30],[30,225],[225,247],[238,79],[79,20],[20,238],[166,59],[59,75],[75,166],[60,75],[75,240],[240,60],[147,177],[177,215],[215,147],[20,79],[79,166],[166,20],[187,147],[147,213],[213,187],[112,233],[233,244],[244,112],[233,128],[128,245],[245,233],[128,114],[114,188],[188,128],[114,217],[217,174],[174,114],[131,115],[115,220],[220,131],[217,198],[198,236],[236,217],[198,131],[131,134],[134,198],[177,132],[132,58],[58,177],[143,35],[35,124],[124,143],[110,163],[163,7],[7,110],[228,110],[110,25],[25,228],[356,389],[389,368],[368,356],[11,302],[302,267],[267,11],[452,350],[350,349],[349,452],[302,303],[303,269],[269,302],[357,343],[343,277],[277,357],[452,453],[453,357],[357,452],[333,332],[332,297],[297,333],[175,152],[152,377],[377,175],[347,348],[348,330],[330,347],[303,304],[304,270],[270,303],[9,336],[336,337],[337,9],[278,279],[279,360],[360,278],[418,262],[262,431],[431,418],[304,408],[408,409],[409,304],[310,415],[415,407],[407,310],[270,409],[409,410],[410,270],[450,348],[348,347],[347,450],[422,430],[430,434],[434,422],[313,314],[314,17],[17,313],[306,307],[307,375],[375,306],[387,388],[388,260],[260,387],[286,414],[414,398],[398,286],[335,406],[406,418],[418,335],[364,367],[367,416],[416,364],[423,358],[358,327],[327,423],[251,284],[284,298],[298,251],[281,5],[5,4],[4,281],[373,374],[374,253],[253,373],[307,320],[320,321],[321,307],[425,427],[427,411],[411,425],[421,313],[313,18],[18,421],[321,405],[405,406],[406,321],[320,404],[404,405],[405,320],[315,16],[16,17],[17,315],[426,425],[425,266],[266,426],[377,400],[400,369],[369,377],[322,391],[391,269],[269,322],[417,465],[465,464],[464,417],[386,257],[257,258],[258,386],[466,260],[260,388],[388,466],[456,399],[399,419],[419,456],[284,332],[332,333],[333,284],[417,285],[285,8],[8,417],[346,340],[340,261],[261,346],[413,441],[441,285],[285,413],[327,460],[460,328],[328,327],[355,371],[371,329],[329,355],[392,439],[439,438],[438,392],[382,341],[341,256],[256,382],[429,420],[420,360],[360,429],[364,394],[394,379],[379,364],[277,343],[343,437],[437,277],[443,444],[444,283],[283,443],[275,440],[440,363],[363,275],[431,262],[262,369],[369,431],[297,338],[338,337],[337,297],[273,375],[375,321],[321,273],[450,451],[451,349],[349,450],[446,342],[342,467],[467,446],[293,334],[334,282],[282,293],[458,461],[461,462],[462,458],[276,353],[353,383],[383,276],[308,324],[324,325],[325,308],[276,300],[300,293],[293,276],[372,345],[345,447],[447,372],[352,345],[345,340],[340,352],[274,1],[1,19],[19,274],[456,248],[248,281],[281,456],[436,427],[427,425],[425,436],[381,256],[256,252],[252,381],[269,391],[391,393],[393,269],[200,199],[199,428],[428,200],[266,330],[330,329],[329,266],[287,273],[273,422],[422,287],[250,462],[462,328],[328,250],[258,286],[286,384],[384,258],[265,353],[353,342],[342,265],[387,259],[259,257],[257,387],[424,431],[431,430],[430,424],[342,353],[353,276],[276,342],[273,335],[335,424],[424,273],[292,325],[325,307],[307,292],[366,447],[447,345],[345,366],[271,303],[303,302],[302,271],[423,266],[266,371],[371,423],[294,455],[455,460],[460,294],[279,278],[278,294],[294,279],[271,272],[272,304],[304,271],[432,434],[434,427],[427,432],[272,407],[407,408],[408,272],[394,430],[430,431],[431,394],[395,369],[369,400],[400,395],[334,333],[333,299],[299,334],[351,417],[417,168],[168,351],[352,280],[280,411],[411,352],[325,319],[319,320],[320,325],[295,296],[296,336],[336,295],[319,403],[403,404],[404,319],[330,348],[348,349],[349,330],[293,298],[298,333],[333,293],[323,454],[454,447],[447,323],[15,16],[16,315],[315,15],[358,429],[429,279],[279,358],[14,15],[15,316],[316,14],[285,336],[336,9],[9,285],[329,349],[349,350],[350,329],[374,380],[380,252],[252,374],[318,402],[402,403],[403,318],[6,197],[197,419],[419,6],[318,319],[319,325],[325,318],[367,364],[364,365],[365,367],[435,367],[367,397],[397,435],[344,438],[438,439],[439,344],[272,271],[271,311],[311,272],[195,5],[5,281],[281,195],[273,287],[287,291],[291,273],[396,428],[428,199],[199,396],[311,271],[271,268],[268,311],[283,444],[444,445],[445,283],[373,254],[254,339],[339,373],[282,334],[334,296],[296,282],[449,347],[347,346],[346,449],[264,447],[447,454],[454,264],[336,296],[296,299],[299,336],[338,10],[10,151],[151,338],[278,439],[439,455],[455,278],[292,407],[407,415],[415,292],[358,371],[371,355],[355,358],[340,345],[345,372],[372,340],[346,347],[347,280],[280,346],[442,443],[443,282],[282,442],[19,94],[94,370],[370,19],[441,442],[442,295],[295,441],[248,419],[419,197],[197,248],[263,255],[255,359],[359,263],[440,275],[275,274],[274,440],[300,383],[383,368],[368,300],[351,412],[412,465],[465,351],[263,467],[467,466],[466,263],[301,368],[368,389],[389,301],[395,378],[378,379],[379,395],[412,351],[351,419],[419,412],[436,426],[426,322],[322,436],[2,164],[164,393],[393,2],[370,462],[462,461],[461,370],[164,0],[0,267],[267,164],[302,11],[11,12],[12,302],[268,12],[12,13],[13,268],[293,300],[300,301],[301,293],[446,261],[261,340],[340,446],[330,266],[266,425],[425,330],[426,423],[423,391],[391,426],[429,355],[355,437],[437,429],[391,327],[327,326],[326,391],[440,457],[457,438],[438,440],[341,382],[382,362],[362,341],[459,457],[457,461],[461,459],[434,430],[430,394],[394,434],[414,463],[463,362],[362,414],[396,369],[369,262],[262,396],[354,461],[461,457],[457,354],[316,403],[403,402],[402,316],[315,404],[404,403],[403,315],[314,405],[405,404],[404,314],[313,406],[406,405],[405,313],[421,418],[418,406],[406,421],[366,401],[401,361],[361,366],[306,408],[408,407],[407,306],[291,409],[409,408],[408,291],[287,410],[410,409],[409,287],[432,436],[436,410],[410,432],[434,416],[416,411],[411,434],[264,368],[368,383],[383,264],[309,438],[438,457],[457,309],[352,376],[376,401],[401,352],[274,275],[275,4],[4,274],[421,428],[428,262],[262,421],[294,327],[327,358],[358,294],[433,416],[416,367],[367,433],[289,455],[455,439],[439,289],[462,370],[370,326],[326,462],[2,326],[326,370],[370,2],[305,460],[460,455],[455,305],[254,449],[449,448],[448,254],[255,261],[261,446],[446,255],[253,450],[450,449],[449,253],[252,451],[451,450],[450,252],[256,452],[452,451],[451,256],[341,453],[453,452],[452,341],[413,464],[464,463],[463,413],[441,413],[413,414],[414,441],[258,442],[442,441],[441,258],[257,443],[443,442],[442,257],[259,444],[444,443],[443,259],[260,445],[445,444],[444,260],[467,342],[342,445],[445,467],[459,458],[458,250],[250,459],[289,392],[392,290],[290,289],[290,328],[328,460],[460,290],[376,433],[433,435],[435,376],[250,290],[290,392],[392,250],[411,416],[416,433],[433,411],[341,463],[463,464],[464,341],[453,464],[464,465],[465,453],[357,465],[465,412],[412,357],[343,412],[412,399],[399,343],[360,363],[363,440],[440,360],[437,399],[399,456],[456,437],[420,456],[456,363],[363,420],[401,435],[435,288],[288,401],[372,383],[383,353],[353,372],[339,255],[255,249],[249,339],[448,261],[261,255],[255,448],[133,243],[243,190],[190,133],[133,155],[155,112],[112,133],[33,246],[246,247],[247,33],[33,130],[130,25],[25,33],[398,384],[384,286],[286,398],[362,398],[398,414],[414,362],[362,463],[463,341],[341,362],[263,359],[359,467],[467,263],[263,249],[249,255],[255,263],[466,467],[467,260],[260,466],[75,60],[60,166],[166,75],[238,239],[239,79],[79,238],[162,127],[127,139],[139,162],[72,11],[11,37],[37,72],[121,232],[232,120],[120,121],[73,72],[72,39],[39,73],[114,128],[128,47],[47,114],[233,232],[232,128],[128,233],[103,104],[104,67],[67,103],[152,175],[175,148],[148,152],[119,118],[118,101],[101,119],[74,73],[73,40],[40,74],[107,9],[9,108],[108,107],[49,48],[48,131],[131,49],[32,194],[194,211],[211,32],[184,74],[74,185],[185,184],[191,80],[80,183],[183,191],[185,40],[40,186],[186,185],[119,230],[230,118],[118,119],[210,202],[202,214],[214,210],[84,83],[83,17],[17,84],[77,76],[76,146],[146,77],[161,160],[160,30],[30,161],[190,56],[56,173],[173,190],[182,106],[106,194],[194,182],[138,135],[135,192],[192,138],[129,203],[203,98],[98,129],[54,21],[21,68],[68,54],[5,51],[51,4],[4,5],[145,144],[144,23],[23,145],[90,77],[77,91],[91,90],[207,205],[205,187],[187,207],[83,201],[201,18],[18,83],[181,91],[91,182],[182,181],[180,90],[90,181],[181,180],[16,85],[85,17],[17,16],[205,206],[206,36],[36,205],[176,148],[148,140],[140,176],[165,92],[92,39],[39,165],[245,193],[193,244],[244,245],[27,159],[159,28],[28,27],[30,247],[247,161],[161,30],[174,236],[236,196],[196,174],[103,54],[54,104],[104,103],[55,193],[193,8],[8,55],[111,117],[117,31],[31,111],[221,189],[189,55],[55,221],[240,98],[98,99],[99,240],[142,126],[126,100],[100,142],[219,166],[166,218],[218,219],[112,155],[155,26],[26,112],[198,209],[209,131],[131,198],[169,135],[135,150],[150,169],[114,47],[47,217],[217,114],[224,223],[223,53],[53,224],[220,45],[45,134],[134,220],[32,211],[211,140],[140,32],[109,67],[67,108],[108,109],[146,43],[43,91],[91,146],[231,230],[230,120],[120,231],[113,226],[226,247],[247,113],[105,63],[63,52],[52,105],[241,238],[238,242],[242,241],[124,46],[46,156],[156,124],[95,78],[78,96],[96,95],[70,46],[46,63],[63,70],[116,143],[143,227],[227,116],[116,123],[123,111],[111,116],[1,44],[44,19],[19,1],[3,236],[236,51],[51,3],[207,216],[216,205],[205,207],[26,154],[154,22],[22,26],[165,39],[39,167],[167,165],[199,200],[200,208],[208,199],[101,36],[36,100],[100,101],[43,57],[57,202],[202,43],[242,20],[20,99],[99,242],[56,28],[28,157],[157,56],[124,35],[35,113],[113,124],[29,160],[160,27],[27,29],[211,204],[204,210],[210,211],[124,113],[113,46],[46,124],[106,43],[43,204],[204,106],[96,62],[62,77],[77,96],[227,137],[137,116],[116,227],[73,41],[41,72],[72,73],[36,203],[203,142],[142,36],[235,64],[64,240],[240,235],[48,49],[49,64],[64,48],[42,41],[41,74],[74,42],[214,212],[212,207],[207,214],[183,42],[42,184],[184,183],[210,169],[169,211],[211,210],[140,170],[170,176],[176,140],[104,105],[105,69],[69,104],[193,122],[122,168],[168,193],[50,123],[123,187],[187,50],[89,96],[96,90],[90,89],[66,65],[65,107],[107,66],[179,89],[89,180],[180,179],[119,101],[101,120],[120,119],[68,63],[63,104],[104,68],[234,93],[93,227],[227,234],[16,15],[15,85],[85,16],[209,129],[129,49],[49,209],[15,14],[14,86],[86,15],[107,55],[55,9],[9,107],[120,100],[100,121],[121,120],[153,145],[145,22],[22,153],[178,88],[88,179],[179,178],[197,6],[6,196],[196,197],[89,88],[88,96],[96,89],[135,138],[138,136],[136,135],[138,215],[215,172],[172,138],[218,115],[115,219],[219,218],[41,42],[42,81],[81,41],[5,195],[195,51],[51,5],[57,43],[43,61],[61,57],[208,171],[171,199],[199,208],[41,81],[81,38],[38,41],[224,53],[53,225],[225,224],[24,144],[144,110],[110,24],[105,52],[52,66],[66,105],[118,229],[229,117],[117,118],[227,34],[34,234],[234,227],[66,107],[107,69],[69,66],[10,109],[109,151],[151,10],[219,48],[48,235],[235,219],[183,62],[62,191],[191,183],[142,129],[129,126],[126,142],[116,111],[111,143],[143,116],[118,117],[117,50],[50,118],[223,222],[222,52],[52,223],[94,19],[19,141],[141,94],[222,221],[221,65],[65,222],[196,3],[3,197],[197,196],[45,220],[220,44],[44,45],[156,70],[70,139],[139,156],[188,122],[122,245],[245,188],[139,71],[71,162],[162,139],[149,170],[170,150],[150,149],[122,188],[188,196],[196,122],[206,216],[216,92],[92,206],[164,2],[2,167],[167,164],[242,141],[141,241],[241,242],[0,164],[164,37],[37,0],[11,72],[72,12],[12,11],[12,38],[38,13],[13,12],[70,63],[63,71],[71,70],[31,226],[226,111],[111,31],[36,101],[101,205],[205,36],[203,206],[206,165],[165,203],[126,209],[209,217],[217,126],[98,165],[165,97],[97,98],[237,220],[220,218],[218,237],[237,239],[239,241],[241,237],[210,214],[214,169],[169,210],[140,171],[171,32],[32,140],[241,125],[125,237],[237,241],[179,86],[86,178],[178,179],[180,85],[85,179],[179,180],[181,84],[84,180],[180,181],[182,83],[83,181],[181,182],[194,201],[201,182],[182,194],[177,137],[137,132],[132,177],[184,76],[76,183],[183,184],[185,61],[61,184],[184,185],[186,57],[57,185],[185,186],[216,212],[212,186],[186,216],[192,214],[214,187],[187,192],[139,34],[34,156],[156,139],[218,79],[79,237],[237,218],[147,123],[123,177],[177,147],[45,44],[44,4],[4,45],[208,201],[201,32],[32,208],[98,64],[64,129],[129,98],[192,213],[213,138],[138,192],[235,59],[59,219],[219,235],[141,242],[242,97],[97,141],[97,2],[2,141],[141,97],[240,75],[75,235],[235,240],[229,24],[24,228],[228,229],[31,25],[25,226],[226,31],[230,23],[23,229],[229,230],[231,22],[22,230],[230,231],[232,26],[26,231],[231,232],[233,112],[112,232],[232,233],[244,189],[189,243],[243,244],[189,221],[221,190],[190,189],[222,28],[28,221],[221,222],[223,27],[27,222],[222,223],[224,29],[29,223],[223,224],[225,30],[30,224],[224,225],[113,247],[247,225],[225,113],[99,60],[60,240],[240,99],[213,147],[147,215],[215,213],[60,20],[20,166],[166,60],[192,187],[187,213],[213,192],[243,112],[112,244],[244,243],[244,233],[233,245],[245,244],[245,128],[128,188],[188,245],[188,114],[114,174],[174,188],[134,131],[131,220],[220,134],[174,217],[217,236],[236,174],[236,198],[198,134],[134,236],[215,177],[177,58],[58,215],[156,143],[143,124],[124,156],[25,110],[110,7],[7,25],[31,228],[228,25],[25,31],[264,356],[356,368],[368,264],[0,11],[11,267],[267,0],[451,452],[452,349],[349,451],[267,302],[302,269],[269,267],[350,357],[357,277],[277,350],[350,452],[452,357],[357,350],[299,333],[333,297],[297,299],[396,175],[175,377],[377,396],[280,347],[347,330],[330,280],[269,303],[303,270],[270,269],[151,9],[9,337],[337,151],[344,278],[278,360],[360,344],[424,418],[418,431],[431,424],[270,304],[304,409],[409,270],[272,310],[310,407],[407,272],[322,270],[270,410],[410,322],[449,450],[450,347],[347,449],[432,422],[422,434],[434,432],[18,313],[313,17],[17,18],[291,306],[306,375],[375,291],[259,387],[387,260],[260,259],[424,335],[335,418],[418,424],[434,364],[364,416],[416,434],[391,423],[423,327],[327,391],[301,251],[251,298],[298,301],[275,281],[281,4],[4,275],[254,373],[373,253],[253,254],[375,307],[307,321],[321,375],[280,425],[425,411],[411,280],[200,421],[421,18],[18,200],[335,321],[321,406],[406,335],[321,320],[320,405],[405,321],[314,315],[315,17],[17,314],[423,426],[426,266],[266,423],[396,377],[377,369],[369,396],[270,322],[322,269],[269,270],[413,417],[417,464],[464,413],[385,386],[386,258],[258,385],[248,456],[456,419],[419,248],[298,284],[284,333],[333,298],[168,417],[417,8],[8,168],[448,346],[346,261],[261,448],[417,413],[413,285],[285,417],[326,327],[327,328],[328,326],[277,355],[355,329],[329,277],[309,392],[392,438],[438,309],[381,382],[382,256],[256,381],[279,429],[429,360],[360,279],[365,364],[364,379],[379,365],[355,277],[277,437],[437,355],[282,443],[443,283],[283,282],[281,275],[275,363],[363,281],[395,431],[431,369],[369,395],[299,297],[297,337],[337,299],[335,273],[273,321],[321,335],[348,450],[450,349],[349,348],[359,446],[446,467],[467,359],[283,293],[293,282],[282,283],[250,458],[458,462],[462,250],[300,276],[276,383],[383,300],[292,308],[308,325],[325,292],[283,276],[276,293],[293,283],[264,372],[372,447],[447,264],[346,352],[352,340],[340,346],[354,274],[274,19],[19,354],[363,456],[456,281],[281,363],[426,436],[436,425],[425,426],[380,381],[381,252],[252,380],[267,269],[269,393],[393,267],[421,200],[200,428],[428,421],[371,266],[266,329],[329,371],[432,287],[287,422],[422,432],[290,250],[250,328],[328,290],[385,258],[258,384],[384,385],[446,265],[265,342],[342,446],[386,387],[387,257],[257,386],[422,424],[424,430],[430,422],[445,342],[342,276],[276,445],[422,273],[273,424],[424,422],[306,292],[292,307],[307,306],[352,366],[366,345],[345,352],[268,271],[271,302],[302,268],[358,423],[423,371],[371,358],[327,294],[294,460],[460,327],[331,279],[279,294],[294,331],[303,271],[271,304],[304,303],[436,432],[432,427],[427,436],[304,272],[272,408],[408,304],[395,394],[394,431],[431,395],[378,395],[395,400],[400,378],[296,334],[334,299],[299,296],[6,351],[351,168],[168,6],[376,352],[352,411],[411,376],[307,325],[325,320],[320,307],[285,295],[295,336],[336,285],[320,319],[319,404],[404,320],[329,330],[330,349],[349,329],[334,293],[293,333],[333,334],[366,323],[323,447],[447,366],[316,15],[15,315],[315,316],[331,358],[358,279],[279,331],[317,14],[14,316],[316,317],[8,285],[285,9],[9,8],[277,329],[329,350],[350,277],[253,374],[374,252],[252,253],[319,318],[318,403],[403,319],[351,6],[6,419],[419,351],[324,318],[318,325],[325,324],[397,367],[367,365],[365,397],[288,435],[435,397],[397,288],[278,344],[344,439],[439,278],[310,272],[272,311],[311,310],[248,195],[195,281],[281,248],[375,273],[273,291],[291,375],[175,396],[396,199],[199,175],[312,311],[311,268],[268,312],[276,283],[283,445],[445,276],[390,373],[373,339],[339,390],[295,282],[282,296],[296,295],[448,449],[449,346],[346,448],[356,264],[264,454],[454,356],[337,336],[336,299],[299,337],[337,338],[338,151],[151,337],[294,278],[278,455],[455,294],[308,292],[292,415],[415,308],[429,358],[358,355],[355,429],[265,340],[340,372],[372,265],[352,346],[346,280],[280,352],[295,442],[442,282],[282,295],[354,19],[19,370],[370,354],[285,441],[441,295],[295,285],[195,248],[248,197],[197,195],[457,440],[440,274],[274,457],[301,300],[300,368],[368,301],[417,351],[351,465],[465,417],[251,301],[301,389],[389,251],[394,395],[395,379],[379,394],[399,412],[412,419],[419,399],[410,436],[436,322],[322,410],[326,2],[2,393],[393,326],[354,370],[370,461],[461,354],[393,164],[164,267],[267,393],[268,302],[302,12],[12,268],[312,268],[268,13],[13,312],[298,293],[293,301],[301,298],[265,446],[446,340],[340,265],[280,330],[330,425],[425,280],[322,426],[426,391],[391,322],[420,429],[429,437],[437,420],[393,391],[391,326],[326,393],[344,440],[440,438],[438,344],[458,459],[459,461],[461,458],[364,434],[434,394],[394,364],[428,396],[396,262],[262,428],[274,354],[354,457],[457,274],[317,316],[316,402],[402,317],[316,315],[315,403],[403,316],[315,314],[314,404],[404,315],[314,313],[313,405],[405,314],[313,421],[421,406],[406,313],[323,366],[366,361],[361,323],[292,306],[306,407],[407,292],[306,291],[291,408],[408,306],[291,287],[287,409],[409,291],[287,432],[432,410],[410,287],[427,434],[434,411],[411,427],[372,264],[264,383],[383,372],[459,309],[309,457],[457,459],[366,352],[352,401],[401,366],[1,274],[274,4],[4,1],[418,421],[421,262],[262,418],[331,294],[294,358],[358,331],[435,433],[433,367],[367,435],[392,289],[289,439],[439,392],[328,462],[462,326],[326,328],[94,2],[2,370],[370,94],[289,305],[305,455],[455,289],[339,254],[254,448],[448,339],[359,255],[255,446],[446,359],[254,253],[253,449],[449,254],[253,252],[252,450],[450,253],[252,256],[256,451],[451,252],[256,341],[341,452],[452,256],[414,413],[413,463],[463,414],[286,441],[441,414],[414,286],[286,258],[258,441],[441,286],[258,257],[257,442],[442,258],[257,259],[259,443],[443,257],[259,260],[260,444],[444,259],[260,467],[467,445],[445,260],[309,459],[459,250],[250,309],[305,289],[289,290],[290,305],[305,290],[290,460],[460,305],[401,376],[376,435],[435,401],[309,250],[250,392],[392,309],[376,411],[411,433],[433,376],[453,341],[341,464],[464,453],[357,453],[453,465],[465,357],[343,357],[357,412],[412,343],[437,343],[343,399],[399,437],[344,360],[360,440],[440,344],[420,437],[437,456],[456,420],[360,420],[420,363],[363,360],[361,401],[401,288],[288,361],[265,372],[372,353],[353,265],[390,339],[339,249],[249,390],[339,448],[448,255],[255,339]);function Fp(e){e.j={faceLandmarks:[],faceBlendshapes:[],facialTransformationMatrixes:[]}}var Ee=class extends Ln{constructor(e,t){super(new ti(e,t),"image_in","norm_rect",!1),this.j={faceLandmarks:[],faceBlendshapes:[],facialTransformationMatrixes:[]},this.outputFacialTransformationMatrixes=this.outputFaceBlendshapes=!1,Tt(e=this.h=new Hg,0,1,t=new Te),this.A=new Vg,Tt(this.h,0,3,this.A),this.u=new Pc,Tt(this.h,0,2,this.u),Wi(this.u,4,1),wt(this.u,2,.5),wt(this.A,2,.5),wt(this.h,4,.5)}get baseOptions(){return Qt(this.h,Te,1)}set baseOptions(e){Tt(this.h,0,1,e)}o(e){return"numFaces"in e&&Wi(this.u,4,e.numFaces??1),"minFaceDetectionConfidence"in e&&wt(this.u,2,e.minFaceDetectionConfidence??.5),"minTrackingConfidence"in e&&wt(this.h,4,e.minTrackingConfidence??.5),"minFacePresenceConfidence"in e&&wt(this.A,2,e.minFacePresenceConfidence??.5),"outputFaceBlendshapes"in e&&(this.outputFaceBlendshapes=!!e.outputFaceBlendshapes),"outputFacialTransformationMatrixes"in e&&(this.outputFacialTransformationMatrixes=!!e.outputFacialTransformationMatrixes),this.l(e)}F(e,t){return Fp(this),ei(this,e,t),this.j}G(e,t,n){return Fp(this),Mi(this,e,n,t),this.j}m(){var e=new Dn;Se(e,"image_in"),Se(e,"norm_rect"),te(e,"face_landmarks");const t=new In;yi(t,Bb,this.h);const n=new gn;Rn(n,2,"mediapipe.tasks.vision.face_landmarker.FaceLandmarkerGraph"),me(n,"IMAGE:image_in"),me(n,"NORM_RECT:norm_rect"),qt(n,"NORM_LANDMARKS:face_landmarks"),n.o(t),Hn(e,n),this.g.attachProtoVectorListener("face_landmarks",((i,s)=>{for(const r of i)i=Ko(r),this.j.faceLandmarks.push(Rc(i));dt(this,s)})),this.g.attachEmptyPacketListener("face_landmarks",(i=>{dt(this,i)})),this.outputFaceBlendshapes&&(te(e,"blendshapes"),qt(n,"BLENDSHAPES:blendshapes"),this.g.attachProtoVectorListener("blendshapes",((i,s)=>{if(this.outputFaceBlendshapes)for(const r of i)i=Cc(r),this.j.faceBlendshapes.push(dd(i.g()??[]));dt(this,s)})),this.g.attachEmptyPacketListener("blendshapes",(i=>{dt(this,i)}))),this.outputFacialTransformationMatrixes&&(te(e,"face_geometry"),qt(n,"FACE_GEOMETRY:face_geometry"),this.g.attachProtoVectorListener("face_geometry",((i,s)=>{if(this.outputFacialTransformationMatrixes)for(const r of i)(i=Qt(i=Nb(r),Cb,2))&&this.j.facialTransformationMatrixes.push({rows:Gn(i,1)??0??0,columns:Gn(i,2)??0??0,data:Rs(i,3,di,Ps()).slice()??[]});dt(this,s)})),this.g.attachEmptyPacketListener("face_geometry",(i=>{dt(this,i)}))),e=e.g(),this.setGraph(new Uint8Array(e),!0)}};Ee.prototype.detectForVideo=Ee.prototype.G,Ee.prototype.detect=Ee.prototype.F,Ee.prototype.setOptions=Ee.prototype.o,Ee.createFromModelPath=function(e,t){return Zt(Ee,e,{baseOptions:{modelAssetPath:t}})},Ee.createFromModelBuffer=function(e,t){return Zt(Ee,e,{baseOptions:{modelAssetBuffer:t}})},Ee.createFromOptions=function(e,t){return Zt(Ee,e,t)},Ee.FACE_LANDMARKS_LIPS=md,Ee.FACE_LANDMARKS_LEFT_EYE=gd,Ee.FACE_LANDMARKS_LEFT_EYEBROW=_d,Ee.FACE_LANDMARKS_LEFT_IRIS=v1,Ee.FACE_LANDMARKS_RIGHT_EYE=vd,Ee.FACE_LANDMARKS_RIGHT_EYEBROW=yd,Ee.FACE_LANDMARKS_RIGHT_IRIS=y1,Ee.FACE_LANDMARKS_FACE_OVAL=xd,Ee.FACE_LANDMARKS_CONTOURS=x1,Ee.FACE_LANDMARKS_TESSELATION=M1;var Md=Qn([0,1],[1,2],[2,3],[3,4],[0,5],[5,6],[6,7],[7,8],[5,9],[9,10],[10,11],[11,12],[9,13],[13,14],[14,15],[15,16],[13,17],[0,17],[17,18],[18,19],[19,20]);function kp(e){e.gestures=[],e.landmarks=[],e.worldLandmarks=[],e.handedness=[]}function Np(e){return e.gestures.length===0?{gestures:[],landmarks:[],worldLandmarks:[],handedness:[],handednesses:[]}:{gestures:e.gestures,landmarks:e.landmarks,worldLandmarks:e.worldLandmarks,handedness:e.handedness,handednesses:e.handedness}}function Bp(e,t=!0){const n=[];for(const s of e){var i=Cc(s);e=[];for(const r of i.g())i=t&&Gn(r,1)!=null?Gn(r,1)??0:-1,e.push({score:Ce(r,2)??0,index:i,categoryName:je(ye(r,3))??""??"",displayName:je(ye(r,4))??""??""});n.push(e)}return n}var xn=class extends Ln{constructor(e,t){super(new ti(e,t),"image_in","norm_rect",!1),this.gestures=[],this.landmarks=[],this.worldLandmarks=[],this.handedness=[],Tt(e=this.j=new qg,0,1,t=new Te),this.u=new cd,Tt(this.j,0,2,this.u),this.D=new ad,Tt(this.u,0,3,this.D),this.A=new Xg,Tt(this.u,0,2,this.A),this.h=new Ob,Tt(this.j,0,3,this.h),wt(this.A,2,.5),wt(this.u,4,.5),wt(this.D,2,.5)}get baseOptions(){return Qt(this.j,Te,1)}set baseOptions(e){Tt(this.j,0,1,e)}o(e){var s,r,o,a;if(Wi(this.A,3,e.numHands??1),"minHandDetectionConfidence"in e&&wt(this.A,2,e.minHandDetectionConfidence??.5),"minTrackingConfidence"in e&&wt(this.u,4,e.minTrackingConfidence??.5),"minHandPresenceConfidence"in e&&wt(this.D,2,e.minHandPresenceConfidence??.5),e.cannedGesturesClassifierOptions){var t=new dr,n=t,i=tu(e.cannedGesturesClassifierOptions,(s=Qt(this.h,dr,3))==null?void 0:s.l());Tt(n,0,2,i),Tt(this.h,0,3,t)}else e.cannedGesturesClassifierOptions===void 0&&((r=Qt(this.h,dr,3))==null||r.g());return e.customGesturesClassifierOptions?(Tt(n=t=new dr,0,2,i=tu(e.customGesturesClassifierOptions,(o=Qt(this.h,dr,4))==null?void 0:o.l())),Tt(this.h,0,4,t)):e.customGesturesClassifierOptions===void 0&&((a=Qt(this.h,dr,4))==null||a.g()),this.l(e)}Ha(e,t){return kp(this),ei(this,e,t),Np(this)}Ia(e,t,n){return kp(this),Mi(this,e,n,t),Np(this)}m(){var e=new Dn;Se(e,"image_in"),Se(e,"norm_rect"),te(e,"hand_gestures"),te(e,"hand_landmarks"),te(e,"world_hand_landmarks"),te(e,"handedness");const t=new In;yi(t,zb,this.j);const n=new gn;Rn(n,2,"mediapipe.tasks.vision.gesture_recognizer.GestureRecognizerGraph"),me(n,"IMAGE:image_in"),me(n,"NORM_RECT:norm_rect"),qt(n,"HAND_GESTURES:hand_gestures"),qt(n,"LANDMARKS:hand_landmarks"),qt(n,"WORLD_LANDMARKS:world_hand_landmarks"),qt(n,"HANDEDNESS:handedness"),n.o(t),Hn(e,n),this.g.attachProtoVectorListener("hand_landmarks",((i,s)=>{for(const r of i){i=Ko(r);const o=[];for(const a of Hi(i,Ng,1))o.push({x:Ce(a,1)??0,y:Ce(a,2)??0,z:Ce(a,3)??0,visibility:Ce(a,4)??0});this.landmarks.push(o)}dt(this,s)})),this.g.attachEmptyPacketListener("hand_landmarks",(i=>{dt(this,i)})),this.g.attachProtoVectorListener("world_hand_landmarks",((i,s)=>{for(const r of i){i=wr(r);const o=[];for(const a of Hi(i,kg,1))o.push({x:Ce(a,1)??0,y:Ce(a,2)??0,z:Ce(a,3)??0,visibility:Ce(a,4)??0});this.worldLandmarks.push(o)}dt(this,s)})),this.g.attachEmptyPacketListener("world_hand_landmarks",(i=>{dt(this,i)})),this.g.attachProtoVectorListener("hand_gestures",((i,s)=>{this.gestures.push(...Bp(i,!1)),dt(this,s)})),this.g.attachEmptyPacketListener("hand_gestures",(i=>{dt(this,i)})),this.g.attachProtoVectorListener("handedness",((i,s)=>{this.handedness.push(...Bp(i)),dt(this,s)})),this.g.attachEmptyPacketListener("handedness",(i=>{dt(this,i)})),e=e.g(),this.setGraph(new Uint8Array(e),!0)}};function Op(e){return{landmarks:e.landmarks,worldLandmarks:e.worldLandmarks,handednesses:e.handedness,handedness:e.handedness}}xn.prototype.recognizeForVideo=xn.prototype.Ia,xn.prototype.recognize=xn.prototype.Ha,xn.prototype.setOptions=xn.prototype.o,xn.createFromModelPath=function(e,t){return Zt(xn,e,{baseOptions:{modelAssetPath:t}})},xn.createFromModelBuffer=function(e,t){return Zt(xn,e,{baseOptions:{modelAssetBuffer:t}})},xn.createFromOptions=function(e,t){return Zt(xn,e,t)},xn.HAND_CONNECTIONS=Md;var on=class extends Ln{constructor(e,t){super(new ti(e,t),"image_in","norm_rect",!1),this.landmarks=[],this.worldLandmarks=[],this.handedness=[],Tt(e=this.h=new cd,0,1,t=new Te),this.u=new ad,Tt(this.h,0,3,this.u),this.j=new Xg,Tt(this.h,0,2,this.j),Wi(this.j,3,1),wt(this.j,2,.5),wt(this.u,2,.5),wt(this.h,4,.5)}get baseOptions(){return Qt(this.h,Te,1)}set baseOptions(e){Tt(this.h,0,1,e)}o(e){return"numHands"in e&&Wi(this.j,3,e.numHands??1),"minHandDetectionConfidence"in e&&wt(this.j,2,e.minHandDetectionConfidence??.5),"minTrackingConfidence"in e&&wt(this.h,4,e.minTrackingConfidence??.5),"minHandPresenceConfidence"in e&&wt(this.u,2,e.minHandPresenceConfidence??.5),this.l(e)}F(e,t){return this.landmarks=[],this.worldLandmarks=[],this.handedness=[],ei(this,e,t),Op(this)}G(e,t,n){return this.landmarks=[],this.worldLandmarks=[],this.handedness=[],Mi(this,e,n,t),Op(this)}m(){var e=new Dn;Se(e,"image_in"),Se(e,"norm_rect"),te(e,"hand_landmarks"),te(e,"world_hand_landmarks"),te(e,"handedness");const t=new In;yi(t,Gb,this.h);const n=new gn;Rn(n,2,"mediapipe.tasks.vision.hand_landmarker.HandLandmarkerGraph"),me(n,"IMAGE:image_in"),me(n,"NORM_RECT:norm_rect"),qt(n,"LANDMARKS:hand_landmarks"),qt(n,"WORLD_LANDMARKS:world_hand_landmarks"),qt(n,"HANDEDNESS:handedness"),n.o(t),Hn(e,n),this.g.attachProtoVectorListener("hand_landmarks",((i,s)=>{for(const r of i)i=Ko(r),this.landmarks.push(Rc(i));dt(this,s)})),this.g.attachEmptyPacketListener("hand_landmarks",(i=>{dt(this,i)})),this.g.attachProtoVectorListener("world_hand_landmarks",((i,s)=>{for(const r of i)i=wr(r),this.worldLandmarks.push(Po(i));dt(this,s)})),this.g.attachEmptyPacketListener("world_hand_landmarks",(i=>{dt(this,i)})),this.g.attachProtoVectorListener("handedness",((i,s)=>{var r=this.handedness,o=r.push;const a=[];for(const c of i){i=Cc(c);const l=[];for(const h of i.g())l.push({score:Ce(h,2)??0,index:Gn(h,1)??0??-1,categoryName:je(ye(h,3))??""??"",displayName:je(ye(h,4))??""??""});a.push(l)}o.call(r,...a),dt(this,s)})),this.g.attachEmptyPacketListener("handedness",(i=>{dt(this,i)})),e=e.g(),this.setGraph(new Uint8Array(e),!0)}};on.prototype.detectForVideo=on.prototype.G,on.prototype.detect=on.prototype.F,on.prototype.setOptions=on.prototype.o,on.createFromModelPath=function(e,t){return Zt(on,e,{baseOptions:{modelAssetPath:t}})},on.createFromModelBuffer=function(e,t){return Zt(on,e,{baseOptions:{modelAssetBuffer:t}})},on.createFromOptions=function(e,t){return Zt(on,e,t)},on.HAND_CONNECTIONS=Md;var S1=Qn([0,1],[1,2],[2,3],[3,7],[0,4],[4,5],[5,6],[6,8],[9,10],[11,12],[11,13],[13,15],[15,17],[15,19],[15,21],[17,19],[12,14],[14,16],[16,18],[16,20],[16,22],[18,20],[11,23],[12,24],[23,24],[23,25],[24,26],[25,27],[26,28],[27,29],[28,30],[29,31],[30,32],[27,31],[28,32]);function zp(e){e.h={faceLandmarks:[],faceBlendshapes:[],poseLandmarks:[],poseWorldLandmarks:[],poseSegmentationMasks:[],leftHandLandmarks:[],leftHandWorldLandmarks:[],rightHandLandmarks:[],rightHandWorldLandmarks:[]}}function Gp(e){try{if(!e.D)return e.h;e.D(e.h)}finally{Ic(e)}}function La(e,t){e=Ko(e),t.push(Rc(e))}var fe=class extends Ln{constructor(e,t){super(new ti(e,t),"input_frames_image",null,!1),this.h={faceLandmarks:[],faceBlendshapes:[],poseLandmarks:[],poseWorldLandmarks:[],poseSegmentationMasks:[],leftHandLandmarks:[],leftHandWorldLandmarks:[],rightHandLandmarks:[],rightHandWorldLandmarks:[]},this.outputPoseSegmentationMasks=this.outputFaceBlendshapes=!1,Tt(e=this.j=new Zg,0,1,t=new Te),this.I=new ad,Tt(this.j,0,2,this.I),this.W=new Vb,Tt(this.j,0,3,this.W),this.u=new Pc,Tt(this.j,0,4,this.u),this.O=new Vg,Tt(this.j,0,5,this.O),this.A=new $g,Tt(this.j,0,6,this.A),this.M=new Kg,Tt(this.j,0,7,this.M),wt(this.u,2,.5),wt(this.u,3,.3),wt(this.O,2,.5),wt(this.A,2,.5),wt(this.A,3,.3),wt(this.M,2,.5),wt(this.I,2,.5)}get baseOptions(){return Qt(this.j,Te,1)}set baseOptions(e){Tt(this.j,0,1,e)}o(e){return"minFaceDetectionConfidence"in e&&wt(this.u,2,e.minFaceDetectionConfidence??.5),"minFaceSuppressionThreshold"in e&&wt(this.u,3,e.minFaceSuppressionThreshold??.3),"minFacePresenceConfidence"in e&&wt(this.O,2,e.minFacePresenceConfidence??.5),"outputFaceBlendshapes"in e&&(this.outputFaceBlendshapes=!!e.outputFaceBlendshapes),"minPoseDetectionConfidence"in e&&wt(this.A,2,e.minPoseDetectionConfidence??.5),"minPoseSuppressionThreshold"in e&&wt(this.A,3,e.minPoseSuppressionThreshold??.3),"minPosePresenceConfidence"in e&&wt(this.M,2,e.minPosePresenceConfidence??.5),"outputPoseSegmentationMasks"in e&&(this.outputPoseSegmentationMasks=!!e.outputPoseSegmentationMasks),"minHandLandmarksConfidence"in e&&wt(this.I,2,e.minHandLandmarksConfidence??.5),this.l(e)}F(e,t,n){const i=typeof t!="function"?t:{};return this.D=typeof t=="function"?t:n,zp(this),ei(this,e,i),Gp(this)}G(e,t,n,i){const s=typeof n!="function"?n:{};return this.D=typeof n=="function"?n:i,zp(this),Mi(this,e,s,t),Gp(this)}m(){var e=new Dn;Se(e,"input_frames_image"),te(e,"pose_landmarks"),te(e,"pose_world_landmarks"),te(e,"face_landmarks"),te(e,"left_hand_landmarks"),te(e,"left_hand_world_landmarks"),te(e,"right_hand_landmarks"),te(e,"right_hand_world_landmarks");const t=new In,n=new up;Rn(n,1,"type.googleapis.com/mediapipe.tasks.vision.holistic_landmarker.proto.HolisticLandmarkerGraphOptions"),(function(s,r){if(r!=null)if(Array.isArray(r))oe(s,2,gc(r,0,Bo));else{if(!(typeof r=="string"||r instanceof pi||Au(r)))throw Error("invalid value in Any.value field: "+r+" expected a ByteString, a base64 encoded string, a Uint8Array or a jspb array");ss(s,2,Pu(r,!1),zs())}})(n,this.j.g());const i=new gn;Rn(i,2,"mediapipe.tasks.vision.holistic_landmarker.HolisticLandmarkerGraph"),Hu(i,8,up,n),me(i,"IMAGE:input_frames_image"),qt(i,"POSE_LANDMARKS:pose_landmarks"),qt(i,"POSE_WORLD_LANDMARKS:pose_world_landmarks"),qt(i,"FACE_LANDMARKS:face_landmarks"),qt(i,"LEFT_HAND_LANDMARKS:left_hand_landmarks"),qt(i,"LEFT_HAND_WORLD_LANDMARKS:left_hand_world_landmarks"),qt(i,"RIGHT_HAND_LANDMARKS:right_hand_landmarks"),qt(i,"RIGHT_HAND_WORLD_LANDMARKS:right_hand_world_landmarks"),i.o(t),Hn(e,i),Lc(this,e),this.g.attachProtoListener("pose_landmarks",((s,r)=>{La(s,this.h.poseLandmarks),dt(this,r)})),this.g.attachEmptyPacketListener("pose_landmarks",(s=>{dt(this,s)})),this.g.attachProtoListener("pose_world_landmarks",((s,r)=>{var o=this.h.poseWorldLandmarks;s=wr(s),o.push(Po(s)),dt(this,r)})),this.g.attachEmptyPacketListener("pose_world_landmarks",(s=>{dt(this,s)})),this.outputPoseSegmentationMasks&&(qt(i,"POSE_SEGMENTATION_MASK:pose_segmentation_mask"),Gr(this,"pose_segmentation_mask"),this.g.Z("pose_segmentation_mask",((s,r)=>{this.h.poseSegmentationMasks=[Hr(this,s,!0,!this.D)],dt(this,r)})),this.g.attachEmptyPacketListener("pose_segmentation_mask",(s=>{this.h.poseSegmentationMasks=[],dt(this,s)}))),this.g.attachProtoListener("face_landmarks",((s,r)=>{La(s,this.h.faceLandmarks),dt(this,r)})),this.g.attachEmptyPacketListener("face_landmarks",(s=>{dt(this,s)})),this.outputFaceBlendshapes&&(te(e,"extra_blendshapes"),qt(i,"FACE_BLENDSHAPES:extra_blendshapes"),this.g.attachProtoListener("extra_blendshapes",((s,r)=>{var o=this.h.faceBlendshapes;this.outputFaceBlendshapes&&(s=Cc(s),o.push(dd(s.g()??[]))),dt(this,r)})),this.g.attachEmptyPacketListener("extra_blendshapes",(s=>{dt(this,s)}))),this.g.attachProtoListener("left_hand_landmarks",((s,r)=>{La(s,this.h.leftHandLandmarks),dt(this,r)})),this.g.attachEmptyPacketListener("left_hand_landmarks",(s=>{dt(this,s)})),this.g.attachProtoListener("left_hand_world_landmarks",((s,r)=>{var o=this.h.leftHandWorldLandmarks;s=wr(s),o.push(Po(s)),dt(this,r)})),this.g.attachEmptyPacketListener("left_hand_world_landmarks",(s=>{dt(this,s)})),this.g.attachProtoListener("right_hand_landmarks",((s,r)=>{La(s,this.h.rightHandLandmarks),dt(this,r)})),this.g.attachEmptyPacketListener("right_hand_landmarks",(s=>{dt(this,s)})),this.g.attachProtoListener("right_hand_world_landmarks",((s,r)=>{var o=this.h.rightHandWorldLandmarks;s=wr(s),o.push(Po(s)),dt(this,r)})),this.g.attachEmptyPacketListener("right_hand_world_landmarks",(s=>{dt(this,s)})),e=e.g(),this.setGraph(new Uint8Array(e),!0)}};fe.prototype.detectForVideo=fe.prototype.G,fe.prototype.detect=fe.prototype.F,fe.prototype.setOptions=fe.prototype.o,fe.createFromModelPath=function(e,t){return Zt(fe,e,{baseOptions:{modelAssetPath:t}})},fe.createFromModelBuffer=function(e,t){return Zt(fe,e,{baseOptions:{modelAssetBuffer:t}})},fe.createFromOptions=function(e,t){return Zt(fe,e,t)},fe.HAND_CONNECTIONS=Md,fe.POSE_CONNECTIONS=S1,fe.FACE_LANDMARKS_LIPS=md,fe.FACE_LANDMARKS_LEFT_EYE=gd,fe.FACE_LANDMARKS_LEFT_EYEBROW=_d,fe.FACE_LANDMARKS_LEFT_IRIS=v1,fe.FACE_LANDMARKS_RIGHT_EYE=vd,fe.FACE_LANDMARKS_RIGHT_EYEBROW=yd,fe.FACE_LANDMARKS_RIGHT_IRIS=y1,fe.FACE_LANDMARKS_FACE_OVAL=xd,fe.FACE_LANDMARKS_CONTOURS=x1,fe.FACE_LANDMARKS_TESSELATION=M1;var Bn=class extends Ln{constructor(e,t){super(new ti(e,t),"input_image","norm_rect",!0),this.j={classifications:[]},Tt(e=this.h=new Jg,0,1,t=new Te)}get baseOptions(){return Qt(this.h,Te,1)}set baseOptions(e){Tt(this.h,0,1,e)}o(e){return Tt(this.h,0,2,tu(e,Qt(this.h,rd,2))),this.l(e)}sa(e,t){return this.j={classifications:[]},ei(this,e,t),this.j}ta(e,t,n){return this.j={classifications:[]},Mi(this,e,n,t),this.j}m(){var e=new Dn;Se(e,"input_image"),Se(e,"norm_rect"),te(e,"classifications");const t=new In;yi(t,Hb,this.h);const n=new gn;Rn(n,2,"mediapipe.tasks.vision.image_classifier.ImageClassifierGraph"),me(n,"IMAGE:input_image"),me(n,"NORM_RECT:norm_rect"),qt(n,"CLASSIFICATIONS:classifications"),n.o(t),Hn(e,n),this.g.attachProtoListener("classifications",((i,s)=>{this.j=$b(Lb(i)),dt(this,s)})),this.g.attachEmptyPacketListener("classifications",(i=>{dt(this,i)})),e=e.g(),this.setGraph(new Uint8Array(e),!0)}};Bn.prototype.classifyForVideo=Bn.prototype.ta,Bn.prototype.classify=Bn.prototype.sa,Bn.prototype.setOptions=Bn.prototype.o,Bn.createFromModelPath=function(e,t){return Zt(Bn,e,{baseOptions:{modelAssetPath:t}})},Bn.createFromModelBuffer=function(e,t){return Zt(Bn,e,{baseOptions:{modelAssetBuffer:t}})},Bn.createFromOptions=function(e,t){return Zt(Bn,e,t)};var Mn=class extends Ln{constructor(e,t){super(new ti(e,t),"image_in","norm_rect",!0),this.h=new Qg,this.embeddings={embeddings:[]},Tt(e=this.h,0,1,t=new Te)}get baseOptions(){return Qt(this.h,Te,1)}set baseOptions(e){Tt(this.h,0,1,e)}o(e){var t=this.h,n=Qt(this.h,xp,2);return n=n?n.clone():new xp,e.l2Normalize!==void 0?oe(n,1,No(e.l2Normalize)):"l2Normalize"in e&&oe(n,1),e.quantize!==void 0?oe(n,2,No(e.quantize)):"quantize"in e&&oe(n,2),Tt(t,0,2,n),this.l(e)}za(e,t){return ei(this,e,t),this.embeddings}Aa(e,t,n){return Mi(this,e,n,t),this.embeddings}m(){var e=new Dn;Se(e,"image_in"),Se(e,"norm_rect"),te(e,"embeddings_out");const t=new In;yi(t,Wb,this.h);const n=new gn;Rn(n,2,"mediapipe.tasks.vision.image_embedder.ImageEmbedderGraph"),me(n,"IMAGE:image_in"),me(n,"NORM_RECT:norm_rect"),qt(n,"EMBEDDINGS:embeddings_out"),n.o(t),Hn(e,n),this.g.attachProtoListener("embeddings_out",((i,s)=>{i=Ub(i),this.embeddings=(function(r){return{embeddings:Hi(r,Db,1).map((o=>{var l,h;const a={headIndex:Gn(o,3)??0??-1,headName:je(ye(o,4))??""??""};var c=o.v;return Km(c,0|c[yt],yp,gl(o,1))!==void 0?(o=Rs(o=Qt(o,yp,gl(o,1),void 0),1,di,Ps()),a.floatEmbedding=o.slice()):(c=new Uint8Array(0),a.quantizedEmbedding=((h=(l=Qt(o,Ib,gl(o,2),void 0))==null?void 0:l.na())==null?void 0:h.h())??c),a})),timestampMs:o1(ye(r,2,void 0,void 0,Za)??Xm)}})(i),dt(this,s)})),this.g.attachEmptyPacketListener("embeddings_out",(i=>{dt(this,i)})),e=e.g(),this.setGraph(new Uint8Array(e),!0)}};Mn.cosineSimilarity=function(e,t){if(e.floatEmbedding&&t.floatEmbedding)e=Tp(e.floatEmbedding,t.floatEmbedding);else{if(!e.quantizedEmbedding||!t.quantizedEmbedding)throw Error("Cannot compute cosine similarity between quantized and float embeddings.");e=Tp(wp(e.quantizedEmbedding),wp(t.quantizedEmbedding))}return e},Mn.prototype.embedForVideo=Mn.prototype.Aa,Mn.prototype.embed=Mn.prototype.za,Mn.prototype.setOptions=Mn.prototype.o,Mn.createFromModelPath=function(e,t){return Zt(Mn,e,{baseOptions:{modelAssetPath:t}})},Mn.createFromModelBuffer=function(e,t){return Zt(Mn,e,{baseOptions:{modelAssetBuffer:t}})},Mn.createFromOptions=function(e,t){return Zt(Mn,e,t)};var su=class{constructor(e,t,n){this.confidenceMasks=e,this.categoryMask=t,this.qualityScores=n}close(){var e,t;(e=this.confidenceMasks)==null||e.forEach((n=>{n.close()})),(t=this.categoryMask)==null||t.close()}};function nE(e){var n,i;const t=(function(s){return Hi(s,gn,1)})(e.ca()).filter((s=>(je(ye(s,1))??"").includes("mediapipe.tasks.TensorsToSegmentationCalculator")));if(e.u=[],t.length>1)throw Error("The graph has more than one mediapipe.tasks.TensorsToSegmentationCalculator.");t.length===1&&(((i=(n=Qt(t[0],In,7))==null?void 0:n.j())==null?void 0:i.g())??new Map).forEach(((s,r)=>{e.u[Number(r)]=je(ye(s,1))??""}))}function Vp(e){e.categoryMask=void 0,e.confidenceMasks=void 0,e.qualityScores=void 0}function Hp(e){try{const t=new su(e.confidenceMasks,e.categoryMask,e.qualityScores);if(!e.j)return t;e.j(t)}finally{Ic(e)}}su.prototype.close=su.prototype.close;var fn=class extends Ln{constructor(e,t){super(new ti(e,t),"image_in","norm_rect",!1),this.u=[],this.outputCategoryMask=!1,this.outputConfidenceMasks=!0,this.h=new ud,this.A=new t1,Tt(this.h,0,3,this.A),Tt(e=this.h,0,1,t=new Te)}get baseOptions(){return Qt(this.h,Te,1)}set baseOptions(e){Tt(this.h,0,1,e)}o(e){return e.displayNamesLocale!==void 0?oe(this.h,2,Yo(e.displayNamesLocale)):"displayNamesLocale"in e&&oe(this.h,2),"outputCategoryMask"in e&&(this.outputCategoryMask=e.outputCategoryMask??!1),"outputConfidenceMasks"in e&&(this.outputConfidenceMasks=e.outputConfidenceMasks??!0),super.l(e)}L(){nE(this)}segment(e,t,n){const i=typeof t!="function"?t:{};return this.j=typeof t=="function"?t:n,Vp(this),ei(this,e,i),Hp(this)}La(e,t,n,i){const s=typeof n!="function"?n:{};return this.j=typeof n=="function"?n:i,Vp(this),Mi(this,e,s,t),Hp(this)}Da(){return this.u}m(){var e=new Dn;Se(e,"image_in"),Se(e,"norm_rect");const t=new In;yi(t,n1,this.h);const n=new gn;Rn(n,2,"mediapipe.tasks.vision.image_segmenter.ImageSegmenterGraph"),me(n,"IMAGE:image_in"),me(n,"NORM_RECT:norm_rect"),n.o(t),Hn(e,n),Lc(this,e),this.outputConfidenceMasks&&(te(e,"confidence_masks"),qt(n,"CONFIDENCE_MASKS:confidence_masks"),Gr(this,"confidence_masks"),this.g.aa("confidence_masks",((i,s)=>{this.confidenceMasks=i.map((r=>Hr(this,r,!0,!this.j))),dt(this,s)})),this.g.attachEmptyPacketListener("confidence_masks",(i=>{this.confidenceMasks=[],dt(this,i)}))),this.outputCategoryMask&&(te(e,"category_mask"),qt(n,"CATEGORY_MASK:category_mask"),Gr(this,"category_mask"),this.g.Z("category_mask",((i,s)=>{this.categoryMask=Hr(this,i,!1,!this.j),dt(this,s)})),this.g.attachEmptyPacketListener("category_mask",(i=>{this.categoryMask=void 0,dt(this,i)}))),te(e,"quality_scores"),qt(n,"QUALITY_SCORES:quality_scores"),this.g.attachFloatVectorListener("quality_scores",((i,s)=>{this.qualityScores=i,dt(this,s)})),this.g.attachEmptyPacketListener("quality_scores",(i=>{this.categoryMask=void 0,dt(this,i)})),e=e.g(),this.setGraph(new Uint8Array(e),!0)}};fn.prototype.getLabels=fn.prototype.Da,fn.prototype.segmentForVideo=fn.prototype.La,fn.prototype.segment=fn.prototype.segment,fn.prototype.setOptions=fn.prototype.o,fn.createFromModelPath=function(e,t){return Zt(fn,e,{baseOptions:{modelAssetPath:t}})},fn.createFromModelBuffer=function(e,t){return Zt(fn,e,{baseOptions:{modelAssetBuffer:t}})},fn.createFromOptions=function(e,t){return Zt(fn,e,t)};var ru=class{constructor(e,t,n){this.confidenceMasks=e,this.categoryMask=t,this.qualityScores=n}close(){var e,t;(e=this.confidenceMasks)==null||e.forEach((n=>{n.close()})),(t=this.categoryMask)==null||t.close()}};ru.prototype.close=ru.prototype.close;var si=class extends Ln{constructor(e,t){super(new ti(e,t),"image_in","norm_rect_in",!1),this.outputCategoryMask=!1,this.outputConfidenceMasks=!0,this.h=new ud,this.u=new t1,Tt(this.h,0,3,this.u),Tt(e=this.h,0,1,t=new Te)}get baseOptions(){return Qt(this.h,Te,1)}set baseOptions(e){Tt(this.h,0,1,e)}o(e){return"outputCategoryMask"in e&&(this.outputCategoryMask=e.outputCategoryMask??!1),"outputConfidenceMasks"in e&&(this.outputConfidenceMasks=e.outputConfidenceMasks??!0),super.l(e)}segment(e,t,n,i){const s=typeof n!="function"?n:{};if(this.j=typeof n=="function"?n:i,this.qualityScores=this.categoryMask=this.confidenceMasks=void 0,n=this.C+1,i=new i1,t.keypoint&&t.scribble)throw Error("Cannot provide both keypoint and scribble.");if(t.keypoint){var r=new xl;ss(r,3,No(!0),!1),ss(r,1,Eo(t.keypoint.x),0),ss(r,2,Eo(t.keypoint.y),0),Ao(i,1,Qh,r)}else{if(!t.scribble)throw Error("Must provide either a keypoint or a scribble.");{const a=new qb;for(r of t.scribble)ss(t=new xl,3,No(!0),!1),ss(t,1,Eo(r.x),0),ss(t,2,Eo(r.y),0),Hu(a,1,xl,t);Ao(i,2,Qh,a)}}this.g.addProtoToStream(i.g(),"mediapipe.tasks.vision.interactive_segmenter.proto.RegionOfInterest","roi_in",n),ei(this,e,s);t:{try{const a=new ru(this.confidenceMasks,this.categoryMask,this.qualityScores);if(!this.j){var o=a;break t}this.j(a)}finally{Ic(this)}o=void 0}return o}m(){var e=new Dn;Se(e,"image_in"),Se(e,"roi_in"),Se(e,"norm_rect_in");const t=new In;yi(t,n1,this.h);const n=new gn;Rn(n,2,"mediapipe.tasks.vision.interactive_segmenter.InteractiveSegmenterGraphV2"),me(n,"IMAGE:image_in"),me(n,"ROI:roi_in"),me(n,"NORM_RECT:norm_rect_in"),n.o(t),Hn(e,n),Lc(this,e),this.outputConfidenceMasks&&(te(e,"confidence_masks"),qt(n,"CONFIDENCE_MASKS:confidence_masks"),Gr(this,"confidence_masks"),this.g.aa("confidence_masks",((i,s)=>{this.confidenceMasks=i.map((r=>Hr(this,r,!0,!this.j))),dt(this,s)})),this.g.attachEmptyPacketListener("confidence_masks",(i=>{this.confidenceMasks=[],dt(this,i)}))),this.outputCategoryMask&&(te(e,"category_mask"),qt(n,"CATEGORY_MASK:category_mask"),Gr(this,"category_mask"),this.g.Z("category_mask",((i,s)=>{this.categoryMask=Hr(this,i,!1,!this.j),dt(this,s)})),this.g.attachEmptyPacketListener("category_mask",(i=>{this.categoryMask=void 0,dt(this,i)}))),te(e,"quality_scores"),qt(n,"QUALITY_SCORES:quality_scores"),this.g.attachFloatVectorListener("quality_scores",((i,s)=>{this.qualityScores=i,dt(this,s)})),this.g.attachEmptyPacketListener("quality_scores",(i=>{this.categoryMask=void 0,dt(this,i)})),e=e.g(),this.setGraph(new Uint8Array(e),!0)}};si.prototype.segment=si.prototype.segment,si.prototype.setOptions=si.prototype.o,si.createFromModelPath=function(e,t){return Zt(si,e,{baseOptions:{modelAssetPath:t}})},si.createFromModelBuffer=function(e,t){return Zt(si,e,{baseOptions:{modelAssetBuffer:t}})},si.createFromOptions=function(e,t){return Zt(si,e,t)};var On=class extends Ln{constructor(e,t){super(new ti(e,t),"input_frame_gpu","norm_rect",!1),this.j={detections:[]},Tt(e=this.h=new s1,0,1,t=new Te)}get baseOptions(){return Qt(this.h,Te,1)}set baseOptions(e){Tt(this.h,0,1,e)}o(e){return e.displayNamesLocale!==void 0?oe(this.h,2,Yo(e.displayNamesLocale)):"displayNamesLocale"in e&&oe(this.h,2),e.maxResults!==void 0?Wi(this.h,3,e.maxResults):"maxResults"in e&&oe(this.h,3),e.scoreThreshold!==void 0?wt(this.h,4,e.scoreThreshold):"scoreThreshold"in e&&oe(this.h,4),e.categoryAllowlist!==void 0?Qa(this.h,5,e.categoryAllowlist):"categoryAllowlist"in e&&oe(this.h,5),e.categoryDenylist!==void 0?Qa(this.h,6,e.categoryDenylist):"categoryDenylist"in e&&oe(this.h,6),this.l(e)}F(e,t){return this.j={detections:[]},ei(this,e,t),this.j}G(e,t,n){return this.j={detections:[]},Mi(this,e,n,t),this.j}m(){var e=new Dn;Se(e,"input_frame_gpu"),Se(e,"norm_rect"),te(e,"detections");const t=new In;yi(t,Yb,this.h);const n=new gn;Rn(n,2,"mediapipe.tasks.vision.ObjectDetectorGraph"),me(n,"IMAGE:input_frame_gpu"),me(n,"NORM_RECT:norm_rect"),qt(n,"DETECTIONS:detections"),n.o(t),Hn(e,n),this.g.attachProtoVectorListener("detections",((i,s)=>{for(const r of i)i=Fg(r),this.j.detections.push(a1(i));dt(this,s)})),this.g.attachEmptyPacketListener("detections",(i=>{dt(this,i)})),e=e.g(),this.setGraph(new Uint8Array(e),!0)}};On.prototype.detectForVideo=On.prototype.G,On.prototype.detect=On.prototype.F,On.prototype.setOptions=On.prototype.o,On.createFromModelPath=async function(e,t){return Zt(On,e,{baseOptions:{modelAssetPath:t}})},On.createFromModelBuffer=function(e,t){return Zt(On,e,{baseOptions:{modelAssetBuffer:t}})},On.createFromOptions=function(e,t){return Zt(On,e,t)};var ou=class{constructor(e,t,n){this.landmarks=e,this.worldLandmarks=t,this.segmentationMasks=n}close(){var e;(e=this.segmentationMasks)==null||e.forEach((t=>{t.close()}))}};function Wp(e){e.landmarks=[],e.worldLandmarks=[],e.segmentationMasks=void 0}function Xp(e){try{const t=new ou(e.landmarks,e.worldLandmarks,e.segmentationMasks);if(!e.u)return t;e.u(t)}finally{Ic(e)}}ou.prototype.close=ou.prototype.close;var Sn=class extends Ln{constructor(e,t){super(new ti(e,t),"image_in","norm_rect",!1),this.landmarks=[],this.worldLandmarks=[],this.outputSegmentationMasks=!1,Tt(e=this.h=new r1,0,1,t=new Te),this.A=new Kg,Tt(this.h,0,3,this.A),this.j=new $g,Tt(this.h,0,2,this.j),Wi(this.j,4,1),wt(this.j,2,.5),wt(this.A,2,.5),wt(this.h,4,.5)}get baseOptions(){return Qt(this.h,Te,1)}set baseOptions(e){Tt(this.h,0,1,e)}o(e){return"numPoses"in e&&Wi(this.j,4,e.numPoses??1),"minPoseDetectionConfidence"in e&&wt(this.j,2,e.minPoseDetectionConfidence??.5),"minTrackingConfidence"in e&&wt(this.h,4,e.minTrackingConfidence??.5),"minPosePresenceConfidence"in e&&wt(this.A,2,e.minPosePresenceConfidence??.5),"outputSegmentationMasks"in e&&(this.outputSegmentationMasks=e.outputSegmentationMasks??!1),this.l(e)}F(e,t,n){const i=typeof t!="function"?t:{};return this.u=typeof t=="function"?t:n,Wp(this),ei(this,e,i),Xp(this)}G(e,t,n,i){const s=typeof n!="function"?n:{};return this.u=typeof n=="function"?n:i,Wp(this),Mi(this,e,s,t),Xp(this)}m(){var e=new Dn;Se(e,"image_in"),Se(e,"norm_rect"),te(e,"normalized_landmarks"),te(e,"world_landmarks"),te(e,"segmentation_masks");const t=new In;yi(t,jb,this.h);const n=new gn;Rn(n,2,"mediapipe.tasks.vision.pose_landmarker.PoseLandmarkerGraph"),me(n,"IMAGE:image_in"),me(n,"NORM_RECT:norm_rect"),qt(n,"NORM_LANDMARKS:normalized_landmarks"),qt(n,"WORLD_LANDMARKS:world_landmarks"),n.o(t),Hn(e,n),Lc(this,e),this.g.attachProtoVectorListener("normalized_landmarks",((i,s)=>{this.landmarks=[];for(const r of i)i=Ko(r),this.landmarks.push(Rc(i));dt(this,s)})),this.g.attachEmptyPacketListener("normalized_landmarks",(i=>{this.landmarks=[],dt(this,i)})),this.g.attachProtoVectorListener("world_landmarks",((i,s)=>{this.worldLandmarks=[];for(const r of i)i=wr(r),this.worldLandmarks.push(Po(i));dt(this,s)})),this.g.attachEmptyPacketListener("world_landmarks",(i=>{this.worldLandmarks=[],dt(this,i)})),this.outputSegmentationMasks&&(qt(n,"SEGMENTATION_MASK:segmentation_masks"),Gr(this,"segmentation_masks"),this.g.aa("segmentation_masks",((i,s)=>{this.segmentationMasks=i.map((r=>Hr(this,r,!0,!this.u))),dt(this,s)})),this.g.attachEmptyPacketListener("segmentation_masks",(i=>{this.segmentationMasks=[],dt(this,i)}))),e=e.g(),this.setGraph(new Uint8Array(e),!0)}};Sn.prototype.detectForVideo=Sn.prototype.G,Sn.prototype.detect=Sn.prototype.F,Sn.prototype.setOptions=Sn.prototype.o,Sn.createFromModelPath=function(e,t){return Zt(Sn,e,{baseOptions:{modelAssetPath:t}})},Sn.createFromModelBuffer=function(e,t){return Zt(Sn,e,{baseOptions:{modelAssetBuffer:t}})},Sn.createFromOptions=function(e,t){return Zt(Sn,e,t)},Sn.POSE_CONNECTIONS=S1;const iE="galaxy-tree-mediapipe-",b1="galaxy-tree-mediapipe-v0.10.35",qp="./mediapipe/wasm",sE="./mediapipe/hand_landmarker.task",Yp=["https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision@0.10.35/wasm","https://unpkg.com/@mediapipe/tasks-vision@0.10.35/wasm"],rE=["https://cdn.jsdelivr.net/gh/zwxll/galaxy-christmas-tree@main/public/mediapipe/hand_landmarker.task","https://fastly.jsdelivr.net/gh/zwxll/galaxy-christmas-tree@main/public/mediapipe/hand_landmarker.task"],Sl={"vision_wasm_internal.js":322044,"vision_wasm_internal.wasm":11153617,"vision_wasm_nosimd_internal.js":321847,"vision_wasm_nosimd_internal.wasm":10481398,"hand_landmarker.task":7819105},bl={loader:5e4,wasm:1e6,model:1e6};async function oE(e){if(!(!(e!=null&&e.keys)||!(e!=null&&e.delete)))try{const t=await e.keys();await Promise.all(t.filter(n=>n.startsWith(iE)&&n!==b1).map(n=>e.delete(n)))}catch{}}async function aE(e,t){if(!(e!=null&&e.open))return null;t.cleaned||(t.cleaned=!0,await oE(e));try{return await e.open(b1)}catch{return null}}async function cE(e,{expectedBytes:t=0,onChunk:n,onActivity:i}={}){var u,d,f;const s=Number((d=(u=e==null?void 0:e.headers)==null?void 0:u.get)==null?void 0:d.call(u,"content-length"))||0,r=Math.max(s,t||0);if(!((f=e==null?void 0:e.body)!=null&&f.getReader)){const m=new Uint8Array(await e.arrayBuffer());i==null||i();const _=Math.max(r,m.byteLength);return n==null||n(m.byteLength,_),m}const o=e.body.getReader(),a=[];let c=0;for(;;){const{done:m,value:_}=await o.read();if(m)break;if(_!=null&&_.byteLength){i==null||i(),a.push(_),c+=_.byteLength;const g=Math.max(r,c);n==null||n(Math.min(c,g),g)}}const l=new Uint8Array(c);let h=0;for(const m of a)l.set(m,h),h+=m.byteLength;return l}async function lE(e,{fetchFn:t,timeoutMs:n=2e4,maxTimeoutMs:i,expectedBytes:s=0,minBytes:r=1,onChunk:o}){var f,m,_,g,p,b;if(typeof t!="function")throw new Error("当前环境不支持网络请求");const a=new AbortController,c=i??(n>=1e3?Math.max(n*6,12e4):Math.max(n*4,200));let l=0;const h=()=>a.abort(new Error("Request timeout")),u=()=>{clearTimeout(l),l=setTimeout(h,n)};u();const d=setTimeout(h,c);try{const y=await t(e,{signal:a.signal});u();const v=(((m=(f=y==null?void 0:y.headers)==null?void 0:f.get)==null?void 0:m.call(f,"content-type"))||"").toLowerCase();if(!(y!=null&&y.ok)||v.includes("text/html"))throw(b=(g=(_=y==null?void 0:y.body)==null?void 0:_.cancel)==null?void 0:(p=g.call(_)).catch)==null||b.call(p,()=>{}),new Error(`无效资源响应 (${(y==null?void 0:y.status)||0}): ${e}`);const I=await cE(y,{expectedBytes:s,onChunk:o,onActivity:u});if(I.byteLength<r)throw new Error(`模型文件大小异常 (${I.byteLength})`);return I}catch(y){throw a.signal.aborted?a.signal.reason instanceof Error?a.signal.reason:new Error("Request timeout"):y}finally{clearTimeout(l),clearTimeout(d)}}function hE({fetchFn:e=(s=>(s=globalThis.fetch)==null?void 0:s.bind(globalThis))(),cacheStorage:t=globalThis.caches,timeoutMs:n=2e4,maxTimeoutMs:i}={}){const r=new Map,o=new Map,a={cleaned:!1};async function c({cacheKey:h,url:u,urls:d,expectedBytes:f=0,minBytes:m=1,contentType:_="application/octet-stream",onProgress:g}){if(r.has(h)){const y=r.get(h);return g==null||g(y.byteLength,y.byteLength),y}if(o.has(h)){const y=o.get(h);return g&&(y.listeners.add(g),y.loaded>0&&g(y.loaded,y.total)),y.promise}const p={loaded:0,total:f||m,listeners:new Set(g?[g]:[]),promise:null},b=(y,v)=>{p.loaded=y,p.total=v;for(const I of p.listeners)I(y,v)};p.promise=(async()=>{const y=`./mediapipe-cache/${h}`,v=await aE(t,a);if(v)try{const P=await v.match(y);if(P){const M=new Uint8Array(await P.arrayBuffer());if(M.byteLength>=m)return r.set(h,M),b(M.byteLength,M.byteLength),M}}catch{}const I=Array.isArray(d)&&d.length?d:[u];let S=null,T=null;for(const P of I)try{S=await lE(P,{fetchFn:e,timeoutMs:n,maxTimeoutMs:i,expectedBytes:f,minBytes:m,onChunk:b});break}catch(M){T=M}if(!S)throw T;if(r.set(h,S),v&&typeof Response<"u")try{await v.put(y,new Response(S,{headers:{"Content-Type":_,"Content-Length":String(S.byteLength)}}))}catch{}return b(S.byteLength,S.byteLength),S})(),o.set(h,p);try{return await p.promise}finally{o.delete(h),p.listeners.clear()}}async function l({loaderFile:h="vision_wasm_internal.js",wasmFile:u="vision_wasm_internal.wasm",onProgress:d}={}){const f=[{loaded:0,total:Sl[h]||322044},{loaded:0,total:Sl[u]||11153617},{loaded:0,total:Sl["hand_landmarker.task"]}];let m=0,_=-1;const g=()=>{if(!d)return;const S=f.reduce((M,x)=>M+x.loaded,0),T=Math.max(1,f.reduce((M,x)=>M+x.total,0));let P=Math.floor(S/T*100);P=m<f.length?Math.min(99,Math.max(0,P)):100,P>_&&(_=P,d(P))},p=(S,T)=>T.then(P=>(f[S].loaded=P.byteLength,f[S].total=P.byteLength,m++,g(),P)),b=S=>(T,P)=>{f[S].loaded=T,f[S].total=Math.max(f[S].total,P),g()},[y,v,I]=await Promise.all([p(0,c({cacheKey:h,url:`${qp}/${h}`,urls:cs(`mediapipe/wasm/${h}`,Yp.map(S=>`${S}/${h}`)),expectedBytes:f[0].total,minBytes:bl.loader,contentType:"application/javascript",onProgress:b(0)})),p(1,c({cacheKey:u,url:`${qp}/${u}`,urls:cs(`mediapipe/wasm/${u}`,Yp.map(S=>`${S}/${u}`)),expectedBytes:f[1].total,minBytes:bl.wasm,contentType:"application/wasm",onProgress:b(1)})),p(2,c({cacheKey:"hand_landmarker.task",url:sE,urls:cs("mediapipe/hand_landmarker.task",rE),expectedBytes:f[2].total,minBytes:bl.model,contentType:"application/octet-stream",onProgress:b(2)}))]);return{loaderBytes:y,wasmBytes:v,modelBytes:I}}return{loadAsset:c,loadBundle:l}}const jp=hE(),Ia=[3,2,1],uE=140,dE=2200,fE=[[0,1],[1,2],[2,3],[3,4],[0,5],[5,6],[6,7],[7,8],[5,9],[9,10],[10,11],[11,12],[9,13],[13,14],[14,15],[15,16],[13,17],[17,18],[18,19],[19,20],[0,17]];class pE{constructor(t={}){var n;this.video=t.video,this.previewCanvas=t.previewCanvas,this.previewCtx=((n=this.previewCanvas)==null?void 0:n.getContext("2d"))||null,this.onStateChange=t.onStateChange||(()=>{}),this.onGestureLabel=t.onGestureLabel||(()=>{}),this.onModeCommand=t.onModeCommand||(()=>{}),this.onFireworksGesture=t.onFireworksGesture||(()=>{}),this.onPinchSpark=t.onPinchSpark||(()=>{}),this.onPinchGrab=t.onPinchGrab||(()=>{}),this.onPinchRelease=t.onPinchRelease||(()=>{}),this.hasPhotos=t.hasPhotos||(()=>!1),this.onFrame=t.onFrame||(()=>{}),this.handLandmarker=null,this.stream=null,this.enabled=!1,this.loading=!1,this.preloadScheduled=!1,this.resolvedWasmFiles=null,this.rafId=0,this.lastVideoTime=-1,this.lastDetectTs=0,this.lastFrameTs=0,this.pendingMode=null,this.pendingSince=0,this.fireworksGesture=null,this.lastPinchBurstTs=0,this.isPinching=!1,this.pinchReleaseSince=0,this.smoothedPalmSpan=null,this.hadSkeleton=!1,this.lastLabelText="",this.lastLabelDetected=null,this.previewVisible=!0,this.handState={detected:!1,x:0,y:0,pointerX:.5,pointerY:.5,ndcX:0,ndcY:0,pinching:!1,aimFrozen:!1,zoomFactor:null},this.mobile=window.matchMedia("(pointer: coarse)").matches||Math.min(window.innerWidth,window.innerHeight)<650,this.adaptiveInterval=this.mobile?70:40}setPreviewVisible(t){this.previewVisible=!!t,!this.previewVisible&&this.hadSkeleton&&this.previewCanvas&&this.previewCtx&&(this.previewCtx.clearRect(0,0,this.previewCanvas.width,this.previewCanvas.height),this.hadSkeleton=!1)}async toggle(){return this.loading?this.enabled:this.enabled?(this.stop(),!1):(await this.start(),this.enabled)}async start(){var t;if(!(this.enabled||this.loading)){this.loading=!0,this.onStateChange({active:!1,loading:!0,message:"请求摄像头权限…"});try{if(!((t=navigator.mediaDevices)!=null&&t.getUserMedia))throw new Error("当前浏览器或非 HTTPS/Localhost 环境不支持摄像头调用");this.stream=await navigator.mediaDevices.getUserMedia({video:{width:{ideal:160,max:200},height:{ideal:120,max:160},frameRate:{ideal:12,max:15},facingMode:"user"},audio:!1}),this.video.srcObject=this.stream,await this.video.play(),this.handLandmarker||(this.onStateChange({active:!1,loading:!0,progress:2,message:"加载模型 0%…"}),this.handLandmarker=await this._createLandmarker(n=>{this.onStateChange({active:!1,loading:!0,progress:n,message:n>=100?"初始化手势引擎…":`加载模型 ${n}%…`})})),this.enabled=!0,this.loading=!1,this.lastVideoTime=-1,this.lastFrameTs=performance.now(),this.onStateChange({active:!0,loading:!1,progress:null,message:"摄像头已开启"}),this._emitLabel("等待手势…",!1),this._loop()}catch(n){this.stop(),this.loading=!1;const i=this._friendlyError(n);this.onStateChange({active:!1,loading:!1,progress:null,error:i})}}}async _resolveWasmFilenames(){if(this.resolvedWasmFiles)return this.resolvedWasmFiles;try{const t=await _r.forVisionTasks(""),n=((t==null?void 0:t.wasmLoaderPath)||"").replace(/^\/+/,"")||"vision_wasm_internal.js",i=((t==null?void 0:t.wasmBinaryPath)||"").replace(/^\/+/,"")||"vision_wasm_internal.wasm";this.resolvedWasmFiles={loaderFile:n,wasmFile:i}}catch{this.resolvedWasmFiles={loaderFile:"vision_wasm_internal.js",wasmFile:"vision_wasm_internal.wasm"}}return this.resolvedWasmFiles}schedulePreload(){var n;if(this.preloadScheduled||this.handLandmarker||(n=navigator.connection)!=null&&n.saveData)return;this.preloadScheduled=!0;const t=async()=>{if(!this.handLandmarker)try{const{loaderFile:i,wasmFile:s}=await this._resolveWasmFilenames();await jp.loadBundle({loaderFile:i,wasmFile:s})}catch{}};typeof requestIdleCallback=="function"?requestIdleCallback(()=>{t()},{timeout:2500}):setTimeout(t,1200)}async _createLandmarker(t){const{loaderFile:n,wasmFile:i}=await this._resolveWasmFilenames(),{loaderBytes:s,wasmBytes:r,modelBytes:o}=await jp.loadBundle({loaderFile:n,wasmFile:i,onProgress:t}),a=URL.createObjectURL(new Blob([s],{type:"text/javascript"})),c=URL.createObjectURL(new Blob([r],{type:"application/wasm"})),l={wasmLoaderPath:a,wasmBinaryPath:c},h=u=>({baseOptions:{modelAssetBuffer:o.slice(),delegate:u},runningMode:"VIDEO",numHands:1,minHandDetectionConfidence:.55,minHandPresenceConfidence:.55,minTrackingConfidence:.55});try{try{return await on.createFromOptions(l,h("GPU"))}catch{return await on.createFromOptions(l,h("CPU"))}}finally{URL.revokeObjectURL(a),URL.revokeObjectURL(c)}}_friendlyError(t){const n=(t==null?void 0:t.name)||"";return n==="NotAllowedError"||n==="PermissionDeniedError"?"未获得摄像头权限，请在浏览器地址栏允许访问后重试。":n==="NotFoundError"||n==="DevicesNotFoundError"?"未检测到可用摄像头设备，仍可直接使用鼠标/触控交互。":n==="NotReadableError"?"摄像头正被其他程序占用，请关闭占用后重试。":n==="AbortError"||/timeout/i.test((t==null?void 0:t.message)||"")?"手势模型下载超时，当前网络较慢，请稍后重试。":n==="TypeError"||/failed to fetch|networkerror/i.test((t==null?void 0:t.message)||"")?"手势模型下载失败，请检查网络连接后重试。":(t==null?void 0:t.message)||"无法启动手势识别，请检查网络或浏览器权限。"}_emitLabel(t,n){t===this.lastLabelText&&n===this.lastLabelDetected||(this.lastLabelText=t,this.lastLabelDetected=n,this.onGestureLabel(t,n))}_loop(){var s;if(!this.enabled)return;this.rafId=requestAnimationFrame(()=>this._loop());const t=performance.now(),n=this.handState.detected,i=this.lastFrameTs?Math.min((t-this.lastFrameTs)/1e3,.08):.016;if(this.lastFrameTs=t,this.video.readyState>=2&&this.handLandmarker&&this.video.currentTime!==this.lastVideoTime&&t-this.lastDetectTs>=this.adaptiveInterval){this.lastDetectTs=t,this.lastVideoTime=this.video.currentTime;try{const r=performance.now(),o=this.handLandmarker.detectForVideo(this.video,t),a=performance.now()-r,c=this.mobile?70:40;this.adaptiveInterval=Math.min(180,Math.max(c,a*2.2));const l=((s=o==null?void 0:o.landmarks)==null?void 0:s[0])||null;this._processLandmarks(l,t),this.previewVisible&&this._drawSkeleton(l)}catch(r){console.warn("Hand detection error:",r)}}(this.handState.detected||n)&&this.onFrame(this.handState,i)}_processLandmarks(t,n){var P,M;if(!t){this.handState.detected=!1,this.handState.pinching=!1,this.handState.aimFrozen=!1,this.handState.zoomFactor=null,this.smoothedPalmSpan=null,this.pendingMode=null,this.fireworksGesture=null,this.isPinching=!1,this.pinchReleaseSince=0,this._emitLabel("未检测到手掌",!1);return}const i=(.5-t[9].x)*2,s=(t[9].y-.5)*2,r=this.handState.detected;r?(this.handState.x+=(i-this.handState.x)*.82,this.handState.y+=(s-this.handState.y)*.82):(this.handState.x=i,this.handState.y=s),this.handState.detected=!0;const o=t[0],a=Math.max(.05,Math.hypot(t[9].x-o.x,t[9].y-o.y)),c=[8,12,16,20];let l=0,h=0;for(const[x,E]of c.entries()){const C=Math.hypot(t[E].x-o.x,t[E].y-o.y);l+=C;const R=t[E-2],D=Math.hypot(R.x-o.x,R.y-o.y);C-D>a*.2&&(h|=1<<x)}const u=l/(4*a),d=Math.hypot(t[4].x-t[8].x,t[4].y-t[8].y)/a,f=h===7?3:h===3?2:h===1?1:0,m=this._trackFireworksGesture(d>=.36&&!this.isPinching?f:0,n),_=(t[4].x+t[8].x)*.5,g=(t[4].y+t[8].y)*.5,p=Math.max(0,Math.min(1,(1-_-.1)/.8)),b=Math.max(0,Math.min(1,(g-.1)/.8));(!r||d>=.44)&&(this.handState.pointerX=p,this.handState.pointerY=b),this.handState.ndcX=this.handState.pointerX*2-1,this.handState.ndcY=1-this.handState.pointerY*2;const y=(P=this.video)!=null&&P.videoWidth&&((M=this.video)!=null&&M.videoHeight)?this.video.videoWidth/this.video.videoHeight:4/3,v=Math.hypot((t[9].x-o.x)*y,t[9].y-o.y),I=Math.hypot((t[5].x-t[17].x)*y,t[5].y-t[17].y),S=Math.max(v,I*1.15);this.smoothedPalmSpan===null?this.smoothedPalmSpan=S:Math.abs(S-this.smoothedPalmSpan)>.008&&(this.smoothedPalmSpan+=(S-this.smoothedPalmSpan)*.22),this.handState.zoomFactor=Math.max(0,Math.min(1,(this.smoothedPalmSpan-.12)/(.4-.12)));let T="移手旋转 · 远近缩放";if(d<.36){this.pinchReleaseSince=0;const x=!this.isPinching;this.isPinching=!0;const E=this.handState.ndcX,C=this.handState.ndcY;this.hasPhotos()?(T="捏合 · 聚焦照片",x&&this.onPinchGrab(E,C)):(T="捏合 · 撒落星光",n-this.lastPinchBurstTs>650&&(this.lastPinchBurstTs=n,this.onPinchSpark(E,C))),this.pendingMode=null}else this.isPinching&&(d>.56?this.pinchReleaseSince?n-this.pinchReleaseSince>=180&&(this.isPinching=!1,this.pinchReleaseSince=0,this.onPinchRelease()):this.pinchReleaseSince=n:this.pinchReleaseSince=0),this.isPinching?this.pendingMode=null:m||f===3?(T=m||"稳住三指 · 准备烟花",this.pendingMode=null):u>1.72?(T="张掌 · 星云散开",this._debounceMode("SCATTER",n)):u<1.18?(T="握拳 · 聚合成树",this._debounceMode("TREE",n)):this.pendingMode=null;this.handState.pinching=this.isPinching,this.handState.aimFrozen=d<.44||this.isPinching,this._emitLabel(T,!0)}_trackFireworksGesture(t,n){const i=this.fireworksGesture??(this.fireworksGesture={candidate:0,since:0,pose:0,step:0,deadline:0});if(n>i.deadline&&(i.step=0),t!==i.candidate)i.candidate=t,i.since=n;else if(t!==i.pose&&n-i.since>=uE&&(i.pose=t,t===Ia[i.step]?i.step++:i.step=t===Ia[0]?1:0,i.deadline=n+dE,i.step===Ia.length))return i.step=0,this.onFireworksGesture(),"3 · 2 · 1 · 烟花秀";return i.step?`烟花手势 · 请比 ${Ia[i.step]}`:""}_debounceMode(t,n){if(this.pendingMode!==t){this.pendingMode=t,this.pendingSince=n;return}n-this.pendingSince>=220&&(this.onModeCommand(t),this.pendingSince=n+900)}_drawSkeleton(t){const n=this.previewCanvas,i=this.previewCtx;if(!(!n||!i)){if(!t){this.hadSkeleton&&(i.clearRect(0,0,n.width,n.height),this.hadSkeleton=!1);return}i.clearRect(0,0,n.width,n.height),i.strokeStyle="rgba(249, 221, 160, 0.88)",i.lineWidth=1.6,i.beginPath();for(const[s,r]of fE){const o=(1-t[s].x)*n.width,a=t[s].y*n.height,c=(1-t[r].x)*n.width,l=t[r].y*n.height;i.moveTo(o,a),i.lineTo(c,l)}i.stroke();for(let s=0;s<t.length;s++){const r=(1-t[s].x)*n.width,o=t[s].y*n.height;i.fillStyle=s===4||s===8?"#ff9ee2":"#fff6dc",i.beginPath(),i.arc(r,o,s===4||s===8?3:2,0,Math.PI*2),i.fill()}this.hadSkeleton=!0}}stop(){if(this.enabled=!1,this.fireworksGesture=null,cancelAnimationFrame(this.rafId),this.handState.detected=!1,this.handState.pinching=!1,this.handState.aimFrozen=!1,this.handState.zoomFactor=null,this.smoothedPalmSpan=null,this.isPinching=!1,this.pinchReleaseSince=0,this.hadSkeleton=!1,this.lastLabelText="",this.lastLabelDetected=null,this.adaptiveInterval=this.mobile?70:40,this.stream){for(const t of this.stream.getTracks())t.stop();this.stream=null}this.video&&(this.video.srcObject=null),this.previewCanvas&&this.previewCtx&&this.previewCtx.clearRect(0,0,this.previewCanvas.width,this.previewCanvas.height),this.onFrame(this.handState,0),this.onStateChange({active:!1,loading:!1,message:"摄像头已关闭"})}dispose(){var t,n;this.stop(),(n=(t=this.handLandmarker)==null?void 0:t.close)==null||n.call(t),this.handLandmarker=null}}const mE="GalaxyTreePhotosDB",ri="photos",gE=1;function E1(e,{maxSide:t=1024,quality:n=.88,maxBytes:i=1/0}={}){return new Promise((s,r)=>{const o=new FileReader;o.onerror=()=>r(new Error("读取图片文件失败")),o.onload=()=>{const a=new Image;a.onerror=()=>r(new Error("图片解码失败")),a.onload=()=>{const c=Math.min(1,t/Math.max(a.width,a.height,1));let l=Math.max(1,Math.round(a.width*c)),h=Math.max(1,Math.round(a.height*c));const u=document.createElement("canvas"),d=u.getContext("2d",{colorSpace:"srgb"})||u.getContext("2d");if(!d){r(new Error("无法创建图片画布"));return}for(;;){u.width=l,u.height=h,d.fillStyle="#09070c",d.fillRect(0,0,l,h),d.drawImage(a,0,0,l,h);const f=u.toDataURL("image/jpeg",n),m=f.endsWith("==")?2:f.endsWith("=")?1:0,_=(f.length-23)*3/4-m;if(f.startsWith("data:image/jpeg;base64,")&&_<=i){s({dataUrl:f,width:l,height:h});return}if(Math.max(l,h)<=64){r(new Error("无法将照片压缩到分享大小"));return}l=Math.max(1,Math.floor(l*.8)),h=Math.max(1,Math.floor(h*.8))}},a.src=o.result},o.readAsDataURL(e)})}class _E{constructor(){this.db=null,this.memory=[]}async init(){if("indexedDB"in window)try{this.db=await new Promise((t,n)=>{const i=indexedDB.open(mE,gE);i.onupgradeneeded=s=>{const r=s.target.result;r.objectStoreNames.contains(ri)||r.createObjectStore(ri,{keyPath:"id"})},i.onsuccess=()=>t(i.result),i.onerror=()=>n(i.error)})}catch(t){console.warn("IndexedDB unavailable, using in-memory store:",t),this.db=null}}async getAll(){return this.db?new Promise(t=>{try{const i=this.db.transaction(ri,"readonly").objectStore(ri).getAll();i.onsuccess=()=>t(i.result||[]),i.onerror=()=>t([...this.memory])}catch{t([...this.memory])}}):[...this.memory]}async add(t){if(this.memory.push(t),!!this.db)return new Promise(n=>{try{const i=this.db.transaction(ri,"readwrite");i.objectStore(ri).put(t),i.oncomplete=()=>n(),i.onerror=()=>n()}catch{n()}})}async remove(t){if(this.memory=this.memory.filter(n=>n.id!==t),!!this.db)return new Promise(n=>{try{const i=this.db.transaction(ri,"readwrite");i.objectStore(ri).delete(t),i.oncomplete=()=>n(),i.onerror=()=>n()}catch{n()}})}async clear(){if(this.memory=[],!!this.db)return new Promise(t=>{try{const n=this.db.transaction(ri,"readwrite");n.objectStore(ri).clear(),n.oncomplete=()=>t(),n.onerror=()=>t()}catch{t()}})}}const vE="https://zpqbbawremufcxxszgde.supabase.co",yE="sb_publishable_TrHJT1OLWQ-mmoypikTASw_u9oHFaYi",pn=25,w1="galaxy_tree_share_identity",Sd=/^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i,T1=/^[a-f0-9]{64}$/,bd=e=>Array.from(e,t=>t.toString(16).padStart(2,"0")).join(""),xE=[1116352408,1899447441,3049323471,3921009573,961987163,1508970993,2453635748,2870763221,3624381080,310598401,607225278,1426881987,1925078388,2162078206,2614888103,3248222580,3835390401,4022224774,264347078,604807628,770255983,1249150122,1555081692,1996064986,2554220882,2821834349,2952996808,3210313671,3336571891,3584528711,113926993,338241895,666307205,773529912,1294757372,1396182291,1695183700,1986661051,2177026350,2456956037,2730485921,2820302411,3259730800,3345764771,3516065817,3600352804,4094571909,275423344,430227734,506948616,659060556,883997877,958139571,1322822218,1537002063,1747873779,1955562222,2024104815,2227730452,2361852424,2428436474,2756734187,3204031479,3329325298],oi=(e,t)=>t>>>e|t<<32-e;function A1(e){var n;const t=new Uint8Array(e);if(typeof((n=globalThis.crypto)==null?void 0:n.getRandomValues)=="function")return globalThis.crypto.getRandomValues(t);for(let i=0;i<e;i++)t[i]=Math.floor(Math.random()*256);return t}const $p=()=>bd(A1(32));function Kp(){var n;if(typeof((n=globalThis.crypto)==null?void 0:n.randomUUID)=="function")return globalThis.crypto.randomUUID();const e=A1(16);e[6]=e[6]&15|64,e[8]=e[8]&63|128;const t=bd(e);return`${t.slice(0,8)}-${t.slice(8,12)}-${t.slice(12,16)}-${t.slice(16,20)}-${t.slice(20)}`}function ME(e){const t=e.length,n=Math.ceil((t+9)/64)*64,i=new Uint8Array(n);i.set(e),i[t]=128;const s=new DataView(i.buffer),r=t*8;s.setUint32(n-8,Math.floor(r/4294967296),!1),s.setUint32(n-4,r>>>0,!1);let o=1779033703,a=3144134277,c=1013904242,l=2773480762,h=1359893119,u=2600822924,d=528734635,f=1541459225;const m=new Uint32Array(64);for(let _=0;_<n;_+=64){for(let P=0;P<16;P++)m[P]=s.getUint32(_+P*4,!1);for(let P=16;P<64;P++){const M=oi(7,m[P-15])^oi(18,m[P-15])^m[P-15]>>>3,x=oi(17,m[P-2])^oi(19,m[P-2])^m[P-2]>>>10;m[P]=m[P-16]+M+m[P-7]+x>>>0}let g=o,p=a,b=c,y=l,v=h,I=u,S=d,T=f;for(let P=0;P<64;P++){const M=oi(6,v)^oi(11,v)^oi(25,v),x=v&I^~v&S,E=T+M+x+xE[P]+m[P]>>>0,C=oi(2,g)^oi(13,g)^oi(22,g),R=g&p^g&b^p&b,D=C+R>>>0;T=S,S=I,I=v,v=y+E>>>0,y=b,b=p,p=g,g=E+D>>>0}o=o+g>>>0,a=a+p>>>0,c=c+b>>>0,l=l+y>>>0,h=h+v>>>0,u=u+I>>>0,d=d+S>>>0,f=f+T>>>0}return[o,a,c,l,h,u,d,f].map(_=>_.toString(16).padStart(8,"0")).join("")}const Zp=async e=>{var t,n;return typeof((n=(t=globalThis.crypto)==null?void 0:t.subtle)==null?void 0:n.digest)=="function"?bd(new Uint8Array(await globalThis.crypto.subtle.digest("SHA-256",e))):ME(e)};function C1(e,t){try{return JSON.parse(e.getItem(t))}catch{return null}}function Jp(e,t,n){try{e.setItem(t,JSON.stringify(n))}catch{throw new Error("浏览器无法保存分享凭证，请允许使用本地存储后重试")}}function P1(e=localStorage){const t=C1(e,w1);return Sd.test(t==null?void 0:t.browserId)&&T1.test(t==null?void 0:t.browserKey)?t:null}async function sc(e){const t=new AbortController,n=setTimeout(()=>t.abort(),45e3);try{const i=await fetch(vE+"/functions/v1/tree-share",{method:"POST",headers:{"Content-Type":"application/json",apikey:yE},body:JSON.stringify({protocolVersion:1,...e}),signal:t.signal}),s=await i.json().catch(()=>({}));if(!i.ok)throw new Error(s.error||"分享服务暂时不可用，请稍后重试");return s}catch(i){throw t.signal.aborted?new Error("分享请求超时，请重试"):i instanceof TypeError?new Error("无法连接分享服务，请检查网络后重试"):i}finally{clearTimeout(n)}}function Ed(e,t=location.href){const n=new URL(t);return n.search="",n.hash="",e&&n.searchParams.set("s",e),n.href}async function SE(e,{request:t=sc}={}){if(!Sd.test(e))throw new Error("分享链接无效，请扫描完整的二维码");const{snapshot:n}=await t({action:"read",shareId:e});if(!Array.isArray(n==null?void 0:n.photos)||n.photos.some(i=>!i.url))throw new Error("这份分享的照片暂时无法读取");return n}async function bE(e){const t=await(await fetch(e)).blob(),{dataUrl:n}=await E1(t,{maxSide:900,quality:.7,maxBytes:300*1024});return n}async function EE({greeting:e,blessing:t,themeId:n,photos:i=[]},{storage:s=localStorage,compress:r=bE,request:o=sc,onProgress:a=()=>{}}={}){if(!Array.isArray(i)||i.length>pn)throw new Error(`最多选择 ${pn} 张照片`);const c={greeting:e,blessing:t,themeId:n,photos:[],files:[]},l=new Map;for(const[_,g]of i.entries()){a("正在整理照片 "+(_+1)+" / "+i.length+"…");const p=await r(g),b=Uint8Array.from(atob(p.split(",")[1]),I=>I.charCodeAt(0)),y=await Zp(b);let v=l.get(y);if(!v){const I={fileId:"photo-"+(l.size+1),bytes:b.length,sha256:y};v={file:I,dataUrl:p},l.set(y,v),c.files.push(I)}c.photos.push({fileId:v.file.fileId})}let h=P1(s);h||(h={browserId:Kp(),browserKey:$p()},Jp(s,w1,h));const u=await Zp(new TextEncoder().encode(JSON.stringify(c))),d="galaxy_tree_share_pending:"+h.browserId+":"+u;let f=C1(s,d);(!Sd.test(f==null?void 0:f.shareId)||!T1.test(f==null?void 0:f.managementKey))&&(f={shareId:Kp(),managementKey:$p()},Jp(s,d,f));const m={...h,...f};try{a("正在检查云端空间…");const{uploadedIds:_}=await o({action:"begin",...m,manifest:c}),g=new Set(_);for(const{file:b,dataUrl:y}of l.values())g.has(b.fileId)||(a("正在上传照片 "+(g.size+1)+" / "+l.size+"…"),await o({action:"upload",...m,fileId:b.fileId,dataUrl:y}),g.add(b.fileId));a("正在发布圣诞树…");const{shareId:p}=await o({action:"finish",...m});return s.removeItem(d),p}catch(_){throw["上传会话已关闭","此分享链接已失效，请重新分享"].includes(_.message)&&s.removeItem(d),_}}function wE(e){return e&&e.__esModule&&Object.prototype.hasOwnProperty.call(e,"default")?e.default:e}var fr={},El,Qp;function TE(){return Qp||(Qp=1,El=function(){return typeof Promise=="function"&&Promise.prototype&&Promise.prototype.then}),El}var wl={},es={},t0;function qs(){if(t0)return es;t0=1;let e;const t=[0,26,44,70,100,134,172,196,242,292,346,404,466,532,581,655,733,815,901,991,1085,1156,1258,1364,1474,1588,1706,1828,1921,2051,2185,2323,2465,2611,2761,2876,3034,3196,3362,3532,3706];return es.getSymbolSize=function(i){if(!i)throw new Error('"version" cannot be null or undefined');if(i<1||i>40)throw new Error('"version" should be in range from 1 to 40');return i*4+17},es.getSymbolTotalCodewords=function(i){return t[i]},es.getBCHDigit=function(n){let i=0;for(;n!==0;)i++,n>>>=1;return i},es.setToSJISFunction=function(i){if(typeof i!="function")throw new Error('"toSJISFunc" is not a valid function.');e=i},es.isKanjiModeEnabled=function(){return typeof e<"u"},es.toSJIS=function(i){return e(i)},es}var Tl={},e0;function wd(){return e0||(e0=1,(function(e){e.L={bit:1},e.M={bit:0},e.Q={bit:3},e.H={bit:2};function t(n){if(typeof n!="string")throw new Error("Param is not a string");switch(n.toLowerCase()){case"l":case"low":return e.L;case"m":case"medium":return e.M;case"q":case"quartile":return e.Q;case"h":case"high":return e.H;default:throw new Error("Unknown EC Level: "+n)}}e.isValid=function(i){return i&&typeof i.bit<"u"&&i.bit>=0&&i.bit<4},e.from=function(i,s){if(e.isValid(i))return i;try{return t(i)}catch{return s}}})(Tl)),Tl}var Al,n0;function AE(){if(n0)return Al;n0=1;function e(){this.buffer=[],this.length=0}return e.prototype={get:function(t){const n=Math.floor(t/8);return(this.buffer[n]>>>7-t%8&1)===1},put:function(t,n){for(let i=0;i<n;i++)this.putBit((t>>>n-i-1&1)===1)},getLengthInBits:function(){return this.length},putBit:function(t){const n=Math.floor(this.length/8);this.buffer.length<=n&&this.buffer.push(0),t&&(this.buffer[n]|=128>>>this.length%8),this.length++}},Al=e,Al}var Cl,i0;function CE(){if(i0)return Cl;i0=1;function e(t){if(!t||t<1)throw new Error("BitMatrix size must be defined and greater than 0");this.size=t,this.data=new Uint8Array(t*t),this.reservedBit=new Uint8Array(t*t)}return e.prototype.set=function(t,n,i,s){const r=t*this.size+n;this.data[r]=i,s&&(this.reservedBit[r]=!0)},e.prototype.get=function(t,n){return this.data[t*this.size+n]},e.prototype.xor=function(t,n,i){this.data[t*this.size+n]^=i},e.prototype.isReserved=function(t,n){return this.reservedBit[t*this.size+n]},Cl=e,Cl}var Pl={},s0;function PE(){return s0||(s0=1,(function(e){const t=qs().getSymbolSize;e.getRowColCoords=function(i){if(i===1)return[];const s=Math.floor(i/7)+2,r=t(i),o=r===145?26:Math.ceil((r-13)/(2*s-2))*2,a=[r-7];for(let c=1;c<s-1;c++)a[c]=a[c-1]-o;return a.push(6),a.reverse()},e.getPositions=function(i){const s=[],r=e.getRowColCoords(i),o=r.length;for(let a=0;a<o;a++)for(let c=0;c<o;c++)a===0&&c===0||a===0&&c===o-1||a===o-1&&c===0||s.push([r[a],r[c]]);return s}})(Pl)),Pl}var Rl={},r0;function RE(){if(r0)return Rl;r0=1;const e=qs().getSymbolSize,t=7;return Rl.getPositions=function(i){const s=e(i);return[[0,0],[s-t,0],[0,s-t]]},Rl}var Ll={},o0;function LE(){return o0||(o0=1,(function(e){e.Patterns={PATTERN000:0,PATTERN001:1,PATTERN010:2,PATTERN011:3,PATTERN100:4,PATTERN101:5,PATTERN110:6,PATTERN111:7};const t={N1:3,N2:3,N3:40,N4:10};e.isValid=function(s){return s!=null&&s!==""&&!isNaN(s)&&s>=0&&s<=7},e.from=function(s){return e.isValid(s)?parseInt(s,10):void 0},e.getPenaltyN1=function(s){const r=s.size;let o=0,a=0,c=0,l=null,h=null;for(let u=0;u<r;u++){a=c=0,l=h=null;for(let d=0;d<r;d++){let f=s.get(u,d);f===l?a++:(a>=5&&(o+=t.N1+(a-5)),l=f,a=1),f=s.get(d,u),f===h?c++:(c>=5&&(o+=t.N1+(c-5)),h=f,c=1)}a>=5&&(o+=t.N1+(a-5)),c>=5&&(o+=t.N1+(c-5))}return o},e.getPenaltyN2=function(s){const r=s.size;let o=0;for(let a=0;a<r-1;a++)for(let c=0;c<r-1;c++){const l=s.get(a,c)+s.get(a,c+1)+s.get(a+1,c)+s.get(a+1,c+1);(l===4||l===0)&&o++}return o*t.N2},e.getPenaltyN3=function(s){const r=s.size;let o=0,a=0,c=0;for(let l=0;l<r;l++){a=c=0;for(let h=0;h<r;h++)a=a<<1&2047|s.get(l,h),h>=10&&(a===1488||a===93)&&o++,c=c<<1&2047|s.get(h,l),h>=10&&(c===1488||c===93)&&o++}return o*t.N3},e.getPenaltyN4=function(s){let r=0;const o=s.data.length;for(let c=0;c<o;c++)r+=s.data[c];return Math.abs(Math.ceil(r*100/o/5)-10)*t.N4};function n(i,s,r){switch(i){case e.Patterns.PATTERN000:return(s+r)%2===0;case e.Patterns.PATTERN001:return s%2===0;case e.Patterns.PATTERN010:return r%3===0;case e.Patterns.PATTERN011:return(s+r)%3===0;case e.Patterns.PATTERN100:return(Math.floor(s/2)+Math.floor(r/3))%2===0;case e.Patterns.PATTERN101:return s*r%2+s*r%3===0;case e.Patterns.PATTERN110:return(s*r%2+s*r%3)%2===0;case e.Patterns.PATTERN111:return(s*r%3+(s+r)%2)%2===0;default:throw new Error("bad maskPattern:"+i)}}e.applyMask=function(s,r){const o=r.size;for(let a=0;a<o;a++)for(let c=0;c<o;c++)r.isReserved(c,a)||r.xor(c,a,n(s,c,a))},e.getBestMask=function(s,r){const o=Object.keys(e.Patterns).length;let a=0,c=1/0;for(let l=0;l<o;l++){r(l),e.applyMask(l,s);const h=e.getPenaltyN1(s)+e.getPenaltyN2(s)+e.getPenaltyN3(s)+e.getPenaltyN4(s);e.applyMask(l,s),h<c&&(c=h,a=l)}return a}})(Ll)),Ll}var Da={},a0;function R1(){if(a0)return Da;a0=1;const e=wd(),t=[1,1,1,1,1,1,1,1,1,1,2,2,1,2,2,4,1,2,4,4,2,4,4,4,2,4,6,5,2,4,6,6,2,5,8,8,4,5,8,8,4,5,8,11,4,8,10,11,4,9,12,16,4,9,16,16,6,10,12,18,6,10,17,16,6,11,16,19,6,13,18,21,7,14,21,25,8,16,20,25,8,17,23,25,9,17,23,34,9,18,25,30,10,20,27,32,12,21,29,35,12,23,34,37,12,25,34,40,13,26,35,42,14,28,38,45,15,29,40,48,16,31,43,51,17,33,45,54,18,35,48,57,19,37,51,60,19,38,53,63,20,40,56,66,21,43,59,70,22,45,62,74,24,47,65,77,25,49,68,81],n=[7,10,13,17,10,16,22,28,15,26,36,44,20,36,52,64,26,48,72,88,36,64,96,112,40,72,108,130,48,88,132,156,60,110,160,192,72,130,192,224,80,150,224,264,96,176,260,308,104,198,288,352,120,216,320,384,132,240,360,432,144,280,408,480,168,308,448,532,180,338,504,588,196,364,546,650,224,416,600,700,224,442,644,750,252,476,690,816,270,504,750,900,300,560,810,960,312,588,870,1050,336,644,952,1110,360,700,1020,1200,390,728,1050,1260,420,784,1140,1350,450,812,1200,1440,480,868,1290,1530,510,924,1350,1620,540,980,1440,1710,570,1036,1530,1800,570,1064,1590,1890,600,1120,1680,1980,630,1204,1770,2100,660,1260,1860,2220,720,1316,1950,2310,750,1372,2040,2430];return Da.getBlocksCount=function(s,r){switch(r){case e.L:return t[(s-1)*4+0];case e.M:return t[(s-1)*4+1];case e.Q:return t[(s-1)*4+2];case e.H:return t[(s-1)*4+3];default:return}},Da.getTotalCodewordsCount=function(s,r){switch(r){case e.L:return n[(s-1)*4+0];case e.M:return n[(s-1)*4+1];case e.Q:return n[(s-1)*4+2];case e.H:return n[(s-1)*4+3];default:return}},Da}var Il={},_o={},c0;function IE(){if(c0)return _o;c0=1;const e=new Uint8Array(512),t=new Uint8Array(256);return(function(){let i=1;for(let s=0;s<255;s++)e[s]=i,t[i]=s,i<<=1,i&256&&(i^=285);for(let s=255;s<512;s++)e[s]=e[s-255]})(),_o.log=function(i){if(i<1)throw new Error("log("+i+")");return t[i]},_o.exp=function(i){return e[i]},_o.mul=function(i,s){return i===0||s===0?0:e[t[i]+t[s]]},_o}var l0;function DE(){return l0||(l0=1,(function(e){const t=IE();e.mul=function(i,s){const r=new Uint8Array(i.length+s.length-1);for(let o=0;o<i.length;o++)for(let a=0;a<s.length;a++)r[o+a]^=t.mul(i[o],s[a]);return r},e.mod=function(i,s){let r=new Uint8Array(i);for(;r.length-s.length>=0;){const o=r[0];for(let c=0;c<s.length;c++)r[c]^=t.mul(s[c],o);let a=0;for(;a<r.length&&r[a]===0;)a++;r=r.slice(a)}return r},e.generateECPolynomial=function(i){let s=new Uint8Array([1]);for(let r=0;r<i;r++)s=e.mul(s,new Uint8Array([1,t.exp(r)]));return s}})(Il)),Il}var Dl,h0;function UE(){if(h0)return Dl;h0=1;const e=DE();function t(n){this.genPoly=void 0,this.degree=n,this.degree&&this.initialize(this.degree)}return t.prototype.initialize=function(i){this.degree=i,this.genPoly=e.generateECPolynomial(this.degree)},t.prototype.encode=function(i){if(!this.genPoly)throw new Error("Encoder not initialized");const s=new Uint8Array(i.length+this.degree);s.set(i);const r=e.mod(s,this.genPoly),o=this.degree-r.length;if(o>0){const a=new Uint8Array(this.degree);return a.set(r,o),a}return r},Dl=t,Dl}var Ul={},Fl={},kl={},u0;function L1(){return u0||(u0=1,kl.isValid=function(t){return!isNaN(t)&&t>=1&&t<=40}),kl}var ai={},d0;function I1(){if(d0)return ai;d0=1;const e="[0-9]+",t="[A-Z $%*+\\-./:]+";let n="(?:[u3000-u303F]|[u3040-u309F]|[u30A0-u30FF]|[uFF00-uFFEF]|[u4E00-u9FAF]|[u2605-u2606]|[u2190-u2195]|u203B|[u2010u2015u2018u2019u2025u2026u201Cu201Du2225u2260]|[u0391-u0451]|[u00A7u00A8u00B1u00B4u00D7u00F7])+";n=n.replace(/u/g,"\\u");const i="(?:(?![A-Z0-9 $%*+\\-./:]|"+n+`)(?:.|[\r
]))+`;ai.KANJI=new RegExp(n,"g"),ai.BYTE_KANJI=new RegExp("[^A-Z0-9 $%*+\\-./:]+","g"),ai.BYTE=new RegExp(i,"g"),ai.NUMERIC=new RegExp(e,"g"),ai.ALPHANUMERIC=new RegExp(t,"g");const s=new RegExp("^"+n+"$"),r=new RegExp("^"+e+"$"),o=new RegExp("^[A-Z0-9 $%*+\\-./:]+$");return ai.testKanji=function(c){return s.test(c)},ai.testNumeric=function(c){return r.test(c)},ai.testAlphanumeric=function(c){return o.test(c)},ai}var f0;function Ys(){return f0||(f0=1,(function(e){const t=L1(),n=I1();e.NUMERIC={id:"Numeric",bit:1,ccBits:[10,12,14]},e.ALPHANUMERIC={id:"Alphanumeric",bit:2,ccBits:[9,11,13]},e.BYTE={id:"Byte",bit:4,ccBits:[8,16,16]},e.KANJI={id:"Kanji",bit:8,ccBits:[8,10,12]},e.MIXED={bit:-1},e.getCharCountIndicator=function(r,o){if(!r.ccBits)throw new Error("Invalid mode: "+r);if(!t.isValid(o))throw new Error("Invalid version: "+o);return o>=1&&o<10?r.ccBits[0]:o<27?r.ccBits[1]:r.ccBits[2]},e.getBestModeForData=function(r){return n.testNumeric(r)?e.NUMERIC:n.testAlphanumeric(r)?e.ALPHANUMERIC:n.testKanji(r)?e.KANJI:e.BYTE},e.toString=function(r){if(r&&r.id)return r.id;throw new Error("Invalid mode")},e.isValid=function(r){return r&&r.bit&&r.ccBits};function i(s){if(typeof s!="string")throw new Error("Param is not a string");switch(s.toLowerCase()){case"numeric":return e.NUMERIC;case"alphanumeric":return e.ALPHANUMERIC;case"kanji":return e.KANJI;case"byte":return e.BYTE;default:throw new Error("Unknown mode: "+s)}}e.from=function(r,o){if(e.isValid(r))return r;try{return i(r)}catch{return o}}})(Fl)),Fl}var p0;function FE(){return p0||(p0=1,(function(e){const t=qs(),n=R1(),i=wd(),s=Ys(),r=L1(),o=7973,a=t.getBCHDigit(o);function c(d,f,m){for(let _=1;_<=40;_++)if(f<=e.getCapacity(_,m,d))return _}function l(d,f){return s.getCharCountIndicator(d,f)+4}function h(d,f){let m=0;return d.forEach(function(_){const g=l(_.mode,f);m+=g+_.getBitsLength()}),m}function u(d,f){for(let m=1;m<=40;m++)if(h(d,m)<=e.getCapacity(m,f,s.MIXED))return m}e.from=function(f,m){return r.isValid(f)?parseInt(f,10):m},e.getCapacity=function(f,m,_){if(!r.isValid(f))throw new Error("Invalid QR Code version");typeof _>"u"&&(_=s.BYTE);const g=t.getSymbolTotalCodewords(f),p=n.getTotalCodewordsCount(f,m),b=(g-p)*8;if(_===s.MIXED)return b;const y=b-l(_,f);switch(_){case s.NUMERIC:return Math.floor(y/10*3);case s.ALPHANUMERIC:return Math.floor(y/11*2);case s.KANJI:return Math.floor(y/13);case s.BYTE:default:return Math.floor(y/8)}},e.getBestVersionForData=function(f,m){let _;const g=i.from(m,i.M);if(Array.isArray(f)){if(f.length>1)return u(f,g);if(f.length===0)return 1;_=f[0]}else _=f;return c(_.mode,_.getLength(),g)},e.getEncodedBits=function(f){if(!r.isValid(f)||f<7)throw new Error("Invalid QR Code version");let m=f<<12;for(;t.getBCHDigit(m)-a>=0;)m^=o<<t.getBCHDigit(m)-a;return f<<12|m}})(Ul)),Ul}var Nl={},m0;function kE(){if(m0)return Nl;m0=1;const e=qs(),t=1335,n=21522,i=e.getBCHDigit(t);return Nl.getEncodedBits=function(r,o){const a=r.bit<<3|o;let c=a<<10;for(;e.getBCHDigit(c)-i>=0;)c^=t<<e.getBCHDigit(c)-i;return(a<<10|c)^n},Nl}var Bl={},Ol,g0;function NE(){if(g0)return Ol;g0=1;const e=Ys();function t(n){this.mode=e.NUMERIC,this.data=n.toString()}return t.getBitsLength=function(i){return 10*Math.floor(i/3)+(i%3?i%3*3+1:0)},t.prototype.getLength=function(){return this.data.length},t.prototype.getBitsLength=function(){return t.getBitsLength(this.data.length)},t.prototype.write=function(i){let s,r,o;for(s=0;s+3<=this.data.length;s+=3)r=this.data.substr(s,3),o=parseInt(r,10),i.put(o,10);const a=this.data.length-s;a>0&&(r=this.data.substr(s),o=parseInt(r,10),i.put(o,a*3+1))},Ol=t,Ol}var zl,_0;function BE(){if(_0)return zl;_0=1;const e=Ys(),t=["0","1","2","3","4","5","6","7","8","9","A","B","C","D","E","F","G","H","I","J","K","L","M","N","O","P","Q","R","S","T","U","V","W","X","Y","Z"," ","$","%","*","+","-",".","/",":"];function n(i){this.mode=e.ALPHANUMERIC,this.data=i}return n.getBitsLength=function(s){return 11*Math.floor(s/2)+6*(s%2)},n.prototype.getLength=function(){return this.data.length},n.prototype.getBitsLength=function(){return n.getBitsLength(this.data.length)},n.prototype.write=function(s){let r;for(r=0;r+2<=this.data.length;r+=2){let o=t.indexOf(this.data[r])*45;o+=t.indexOf(this.data[r+1]),s.put(o,11)}this.data.length%2&&s.put(t.indexOf(this.data[r]),6)},zl=n,zl}var Gl,v0;function OE(){if(v0)return Gl;v0=1;const e=Ys();function t(n){this.mode=e.BYTE,typeof n=="string"?this.data=new TextEncoder().encode(n):this.data=new Uint8Array(n)}return t.getBitsLength=function(i){return i*8},t.prototype.getLength=function(){return this.data.length},t.prototype.getBitsLength=function(){return t.getBitsLength(this.data.length)},t.prototype.write=function(n){for(let i=0,s=this.data.length;i<s;i++)n.put(this.data[i],8)},Gl=t,Gl}var Vl,y0;function zE(){if(y0)return Vl;y0=1;const e=Ys(),t=qs();function n(i){this.mode=e.KANJI,this.data=i}return n.getBitsLength=function(s){return s*13},n.prototype.getLength=function(){return this.data.length},n.prototype.getBitsLength=function(){return n.getBitsLength(this.data.length)},n.prototype.write=function(i){let s;for(s=0;s<this.data.length;s++){let r=t.toSJIS(this.data[s]);if(r>=33088&&r<=40956)r-=33088;else if(r>=57408&&r<=60351)r-=49472;else throw new Error("Invalid SJIS character: "+this.data[s]+`
Make sure your charset is UTF-8`);r=(r>>>8&255)*192+(r&255),i.put(r,13)}},Vl=n,Vl}var Hl={exports:{}},x0;function GE(){return x0||(x0=1,(function(e){var t={single_source_shortest_paths:function(n,i,s){var r={},o={};o[i]=0;var a=t.PriorityQueue.make();a.push(i,0);for(var c,l,h,u,d,f,m,_,g;!a.empty();){c=a.pop(),l=c.value,u=c.cost,d=n[l]||{};for(h in d)d.hasOwnProperty(h)&&(f=d[h],m=u+f,_=o[h],g=typeof o[h]>"u",(g||_>m)&&(o[h]=m,a.push(h,m),r[h]=l))}if(typeof s<"u"&&typeof o[s]>"u"){var p=["Could not find a path from ",i," to ",s,"."].join("");throw new Error(p)}return r},extract_shortest_path_from_predecessor_list:function(n,i){for(var s=[],r=i;r;)s.push(r),n[r],r=n[r];return s.reverse(),s},find_path:function(n,i,s){var r=t.single_source_shortest_paths(n,i,s);return t.extract_shortest_path_from_predecessor_list(r,s)},PriorityQueue:{make:function(n){var i=t.PriorityQueue,s={},r;n=n||{};for(r in i)i.hasOwnProperty(r)&&(s[r]=i[r]);return s.queue=[],s.sorter=n.sorter||i.default_sorter,s},default_sorter:function(n,i){return n.cost-i.cost},push:function(n,i){var s={value:n,cost:i};this.queue.push(s),this.queue.sort(this.sorter)},pop:function(){return this.queue.shift()},empty:function(){return this.queue.length===0}}};e.exports=t})(Hl)),Hl.exports}var M0;function VE(){return M0||(M0=1,(function(e){const t=Ys(),n=NE(),i=BE(),s=OE(),r=zE(),o=I1(),a=qs(),c=GE();function l(p){return unescape(encodeURIComponent(p)).length}function h(p,b,y){const v=[];let I;for(;(I=p.exec(y))!==null;)v.push({data:I[0],index:I.index,mode:b,length:I[0].length});return v}function u(p){const b=h(o.NUMERIC,t.NUMERIC,p),y=h(o.ALPHANUMERIC,t.ALPHANUMERIC,p);let v,I;return a.isKanjiModeEnabled()?(v=h(o.BYTE,t.BYTE,p),I=h(o.KANJI,t.KANJI,p)):(v=h(o.BYTE_KANJI,t.BYTE,p),I=[]),b.concat(y,v,I).sort(function(T,P){return T.index-P.index}).map(function(T){return{data:T.data,mode:T.mode,length:T.length}})}function d(p,b){switch(b){case t.NUMERIC:return n.getBitsLength(p);case t.ALPHANUMERIC:return i.getBitsLength(p);case t.KANJI:return r.getBitsLength(p);case t.BYTE:return s.getBitsLength(p)}}function f(p){return p.reduce(function(b,y){const v=b.length-1>=0?b[b.length-1]:null;return v&&v.mode===y.mode?(b[b.length-1].data+=y.data,b):(b.push(y),b)},[])}function m(p){const b=[];for(let y=0;y<p.length;y++){const v=p[y];switch(v.mode){case t.NUMERIC:b.push([v,{data:v.data,mode:t.ALPHANUMERIC,length:v.length},{data:v.data,mode:t.BYTE,length:v.length}]);break;case t.ALPHANUMERIC:b.push([v,{data:v.data,mode:t.BYTE,length:v.length}]);break;case t.KANJI:b.push([v,{data:v.data,mode:t.BYTE,length:l(v.data)}]);break;case t.BYTE:b.push([{data:v.data,mode:t.BYTE,length:l(v.data)}])}}return b}function _(p,b){const y={},v={start:{}};let I=["start"];for(let S=0;S<p.length;S++){const T=p[S],P=[];for(let M=0;M<T.length;M++){const x=T[M],E=""+S+M;P.push(E),y[E]={node:x,lastCount:0},v[E]={};for(let C=0;C<I.length;C++){const R=I[C];y[R]&&y[R].node.mode===x.mode?(v[R][E]=d(y[R].lastCount+x.length,x.mode)-d(y[R].lastCount,x.mode),y[R].lastCount+=x.length):(y[R]&&(y[R].lastCount=x.length),v[R][E]=d(x.length,x.mode)+4+t.getCharCountIndicator(x.mode,b))}}I=P}for(let S=0;S<I.length;S++)v[I[S]].end=0;return{map:v,table:y}}function g(p,b){let y;const v=t.getBestModeForData(p);if(y=t.from(b,v),y!==t.BYTE&&y.bit<v.bit)throw new Error('"'+p+'" cannot be encoded with mode '+t.toString(y)+`.
 Suggested mode is: `+t.toString(v));switch(y===t.KANJI&&!a.isKanjiModeEnabled()&&(y=t.BYTE),y){case t.NUMERIC:return new n(p);case t.ALPHANUMERIC:return new i(p);case t.KANJI:return new r(p);case t.BYTE:return new s(p)}}e.fromArray=function(b){return b.reduce(function(y,v){return typeof v=="string"?y.push(g(v,null)):v.data&&y.push(g(v.data,v.mode)),y},[])},e.fromString=function(b,y){const v=u(b,a.isKanjiModeEnabled()),I=m(v),S=_(I,y),T=c.find_path(S.map,"start","end"),P=[];for(let M=1;M<T.length-1;M++)P.push(S.table[T[M]].node);return e.fromArray(f(P))},e.rawSplit=function(b){return e.fromArray(u(b,a.isKanjiModeEnabled()))}})(Bl)),Bl}var S0;function HE(){if(S0)return wl;S0=1;const e=qs(),t=wd(),n=AE(),i=CE(),s=PE(),r=RE(),o=LE(),a=R1(),c=UE(),l=FE(),h=kE(),u=Ys(),d=VE();function f(S,T){const P=S.size,M=r.getPositions(T);for(let x=0;x<M.length;x++){const E=M[x][0],C=M[x][1];for(let R=-1;R<=7;R++)if(!(E+R<=-1||P<=E+R))for(let D=-1;D<=7;D++)C+D<=-1||P<=C+D||(R>=0&&R<=6&&(D===0||D===6)||D>=0&&D<=6&&(R===0||R===6)||R>=2&&R<=4&&D>=2&&D<=4?S.set(E+R,C+D,!0,!0):S.set(E+R,C+D,!1,!0))}}function m(S){const T=S.size;for(let P=8;P<T-8;P++){const M=P%2===0;S.set(P,6,M,!0),S.set(6,P,M,!0)}}function _(S,T){const P=s.getPositions(T);for(let M=0;M<P.length;M++){const x=P[M][0],E=P[M][1];for(let C=-2;C<=2;C++)for(let R=-2;R<=2;R++)C===-2||C===2||R===-2||R===2||C===0&&R===0?S.set(x+C,E+R,!0,!0):S.set(x+C,E+R,!1,!0)}}function g(S,T){const P=S.size,M=l.getEncodedBits(T);let x,E,C;for(let R=0;R<18;R++)x=Math.floor(R/3),E=R%3+P-8-3,C=(M>>R&1)===1,S.set(x,E,C,!0),S.set(E,x,C,!0)}function p(S,T,P){const M=S.size,x=h.getEncodedBits(T,P);let E,C;for(E=0;E<15;E++)C=(x>>E&1)===1,E<6?S.set(E,8,C,!0):E<8?S.set(E+1,8,C,!0):S.set(M-15+E,8,C,!0),E<8?S.set(8,M-E-1,C,!0):E<9?S.set(8,15-E-1+1,C,!0):S.set(8,15-E-1,C,!0);S.set(M-8,8,1,!0)}function b(S,T){const P=S.size;let M=-1,x=P-1,E=7,C=0;for(let R=P-1;R>0;R-=2)for(R===6&&R--;;){for(let D=0;D<2;D++)if(!S.isReserved(x,R-D)){let z=!1;C<T.length&&(z=(T[C]>>>E&1)===1),S.set(x,R-D,z),E--,E===-1&&(C++,E=7)}if(x+=M,x<0||P<=x){x-=M,M=-M;break}}}function y(S,T,P){const M=new n;P.forEach(function(D){M.put(D.mode.bit,4),M.put(D.getLength(),u.getCharCountIndicator(D.mode,S)),D.write(M)});const x=e.getSymbolTotalCodewords(S),E=a.getTotalCodewordsCount(S,T),C=(x-E)*8;for(M.getLengthInBits()+4<=C&&M.put(0,4);M.getLengthInBits()%8!==0;)M.putBit(0);const R=(C-M.getLengthInBits())/8;for(let D=0;D<R;D++)M.put(D%2?17:236,8);return v(M,S,T)}function v(S,T,P){const M=e.getSymbolTotalCodewords(T),x=a.getTotalCodewordsCount(T,P),E=M-x,C=a.getBlocksCount(T,P),R=M%C,D=C-R,z=Math.floor(M/C),O=Math.floor(E/C),q=O+1,G=z-O,Q=new c(G);let nt=0;const ht=new Array(C),It=new Array(C);let Vt=0;const Y=new Uint8Array(S.buffer);for(let Ct=0;Ct<C;Ct++){const Ft=Ct<D?O:q;ht[Ct]=Y.slice(nt,nt+Ft),It[Ct]=Q.encode(ht[Ct]),nt+=Ft,Vt=Math.max(Vt,Ft)}const J=new Uint8Array(M);let mt=0,it,Mt;for(it=0;it<Vt;it++)for(Mt=0;Mt<C;Mt++)it<ht[Mt].length&&(J[mt++]=ht[Mt][it]);for(it=0;it<G;it++)for(Mt=0;Mt<C;Mt++)J[mt++]=It[Mt][it];return J}function I(S,T,P,M){let x;if(Array.isArray(S))x=d.fromArray(S);else if(typeof S=="string"){let z=T;if(!z){const O=d.rawSplit(S);z=l.getBestVersionForData(O,P)}x=d.fromString(S,z||40)}else throw new Error("Invalid data");const E=l.getBestVersionForData(x,P);if(!E)throw new Error("The amount of data is too big to be stored in a QR Code");if(!T)T=E;else if(T<E)throw new Error(`
The chosen QR Code version cannot contain this amount of data.
Minimum version required to store current data is: `+E+`.
`);const C=y(T,P,x),R=e.getSymbolSize(T),D=new i(R);return f(D,T),m(D),_(D,T),p(D,P,0),T>=7&&g(D,T),b(D,C),isNaN(M)&&(M=o.getBestMask(D,p.bind(null,D,P))),o.applyMask(M,D),p(D,P,M),{modules:D,version:T,errorCorrectionLevel:P,maskPattern:M,segments:x}}return wl.create=function(T,P){if(typeof T>"u"||T==="")throw new Error("No input text");let M=t.M,x,E;return typeof P<"u"&&(M=t.from(P.errorCorrectionLevel,t.M),x=l.from(P.version),E=o.from(P.maskPattern),P.toSJISFunc&&e.setToSJISFunction(P.toSJISFunc)),I(T,x,M,E)},wl}var Wl={},Xl={},b0;function D1(){return b0||(b0=1,(function(e){function t(n){if(typeof n=="number"&&(n=n.toString()),typeof n!="string")throw new Error("Color should be defined as hex string");let i=n.slice().replace("#","").split("");if(i.length<3||i.length===5||i.length>8)throw new Error("Invalid hex color: "+n);(i.length===3||i.length===4)&&(i=Array.prototype.concat.apply([],i.map(function(r){return[r,r]}))),i.length===6&&i.push("F","F");const s=parseInt(i.join(""),16);return{r:s>>24&255,g:s>>16&255,b:s>>8&255,a:s&255,hex:"#"+i.slice(0,6).join("")}}e.getOptions=function(i){i||(i={}),i.color||(i.color={});const s=typeof i.margin>"u"||i.margin===null||i.margin<0?4:i.margin,r=i.width&&i.width>=21?i.width:void 0,o=i.scale||4;return{width:r,scale:r?4:o,margin:s,color:{dark:t(i.color.dark||"#000000ff"),light:t(i.color.light||"#ffffffff")},type:i.type,rendererOpts:i.rendererOpts||{}}},e.getScale=function(i,s){return s.width&&s.width>=i+s.margin*2?s.width/(i+s.margin*2):s.scale},e.getImageWidth=function(i,s){const r=e.getScale(i,s);return Math.floor((i+s.margin*2)*r)},e.qrToImageData=function(i,s,r){const o=s.modules.size,a=s.modules.data,c=e.getScale(o,r),l=Math.floor((o+r.margin*2)*c),h=r.margin*c,u=[r.color.light,r.color.dark];for(let d=0;d<l;d++)for(let f=0;f<l;f++){let m=(d*l+f)*4,_=r.color.light;if(d>=h&&f>=h&&d<l-h&&f<l-h){const g=Math.floor((d-h)/c),p=Math.floor((f-h)/c);_=u[a[g*o+p]?1:0]}i[m++]=_.r,i[m++]=_.g,i[m++]=_.b,i[m]=_.a}}})(Xl)),Xl}var E0;function WE(){return E0||(E0=1,(function(e){const t=D1();function n(s,r,o){s.clearRect(0,0,r.width,r.height),r.style||(r.style={}),r.height=o,r.width=o,r.style.height=o+"px",r.style.width=o+"px"}function i(){try{return document.createElement("canvas")}catch{throw new Error("You need to specify a canvas element")}}e.render=function(r,o,a){let c=a,l=o;typeof c>"u"&&(!o||!o.getContext)&&(c=o,o=void 0),o||(l=i()),c=t.getOptions(c);const h=t.getImageWidth(r.modules.size,c),u=l.getContext("2d"),d=u.createImageData(h,h);return t.qrToImageData(d.data,r,c),n(u,l,h),u.putImageData(d,0,0),l},e.renderToDataURL=function(r,o,a){let c=a;typeof c>"u"&&(!o||!o.getContext)&&(c=o,o=void 0),c||(c={});const l=e.render(r,o,c),h=c.type||"image/png",u=c.rendererOpts||{};return l.toDataURL(h,u.quality)}})(Wl)),Wl}var ql={},w0;function XE(){if(w0)return ql;w0=1;const e=D1();function t(s,r){const o=s.a/255,a=r+'="'+s.hex+'"';return o<1?a+" "+r+'-opacity="'+o.toFixed(2).slice(1)+'"':a}function n(s,r,o){let a=s+r;return typeof o<"u"&&(a+=" "+o),a}function i(s,r,o){let a="",c=0,l=!1,h=0;for(let u=0;u<s.length;u++){const d=Math.floor(u%r),f=Math.floor(u/r);!d&&!l&&(l=!0),s[u]?(h++,u>0&&d>0&&s[u-1]||(a+=l?n("M",d+o,.5+f+o):n("m",c,0),c=0,l=!1),d+1<r&&s[u+1]||(a+=n("h",h),h=0)):c++}return a}return ql.render=function(r,o,a){const c=e.getOptions(o),l=r.modules.size,h=r.modules.data,u=l+c.margin*2,d=c.color.light.a?"<path "+t(c.color.light,"fill")+' d="M0 0h'+u+"v"+u+'H0z"/>':"",f="<path "+t(c.color.dark,"stroke")+' d="'+i(h,l,c.margin)+'"/>',m='viewBox="0 0 '+u+" "+u+'"',g='<svg xmlns="http://www.w3.org/2000/svg" '+(c.width?'width="'+c.width+'" height="'+c.width+'" ':"")+m+' shape-rendering="crispEdges">'+d+f+`</svg>
`;return typeof a=="function"&&a(null,g),g},ql}var T0;function qE(){if(T0)return fr;T0=1;const e=TE(),t=HE(),n=WE(),i=XE();function s(r,o,a,c,l){const h=[].slice.call(arguments,1),u=h.length,d=typeof h[u-1]=="function";if(!d&&!e())throw new Error("Callback required as last argument");if(d){if(u<2)throw new Error("Too few arguments provided");u===2?(l=a,a=o,o=c=void 0):u===3&&(o.getContext&&typeof l>"u"?(l=c,c=void 0):(l=c,c=a,a=o,o=void 0))}else{if(u<1)throw new Error("Too few arguments provided");return u===1?(a=o,o=c=void 0):u===2&&!o.getContext&&(c=a,a=o,o=void 0),new Promise(function(f,m){try{const _=t.create(a,c);f(r(_,o,c))}catch(_){m(_)}})}try{const f=t.create(a,c);l(null,r(f,o,c))}catch(f){l(f)}}return fr.create=t.create,fr.toCanvas=s.bind(null,n.render),fr.toDataURL=s.bind(null,n.renderToDataURL),fr.toString=s.bind(null,function(r,o,a){return i.render(r,a)}),fr}var YE=qE();const jE=wE(YE);function vo(e,t,n,i,s,r){const o=Math.min(r,i/2,s/2);e.beginPath(),e.moveTo(t+o,n),e.arcTo(t+i,n,t+i,n+s,o),e.arcTo(t+i,n+s,t,n+s,o),e.arcTo(t,n+s,t,n,o),e.arcTo(t,n,t+i,n,o),e.closePath()}function $E(e,t=1,n=1){const i=Math.min(255,Math.round(((e==null?void 0:e[0])??.03)*255*t)),s=Math.min(255,Math.round(((e==null?void 0:e[1])??.02)*255*t)),r=Math.min(255,Math.round(((e==null?void 0:e[2])??.04)*255*t));return`rgba(${i}, ${s}, ${r}, ${n})`}async function KE({treeCanvas:e,greeting:t="Merry Christmas",blessing:n={to:"",lines:[]},sharerName:i="",themeId:s="classicEmerald",photoCount:r=0,shareUrl:o}){var M;if(!o)throw new Error("缺少分享链接，无法生成海报二维码");(M=document.fonts)!=null&&M.ready&&await Promise.race([document.fonts.ready,new Promise(x=>setTimeout(x,2e3))]).catch(()=>{});const a=Is[s]||Is.classicEmerald,c=a.accent||"#f9dda0",l=a.textColor||"#f7e4f0",h=String(i||"").trim(),u=String(t||"").trim()||"Merry Christmas",d=1080,f=1440,m=document.createElement("canvas");m.width=d,m.height=f;const _=m.getContext("2d",{colorSpace:"srgb"})||m.getContext("2d");if(!_)throw new Error("无法创建海报画布");const g=_.createLinearGradient(0,0,0,f);g.addColorStop(0,"#080510"),g.addColorStop(.5,$E(a.skyGlow,2.2,1)),g.addColorStop(1,"#05030a"),_.fillStyle=g,_.fillRect(0,0,d,f);const p=_.createRadialGradient(d*.5,520,40,d*.5,520,560);p.addColorStop(0,a.accentSoft||"rgba(249, 221, 160, 0.22)"),p.addColorStop(1,"rgba(8, 5, 14, 0)"),_.fillStyle=p,_.fillRect(0,0,d,f);for(let x=0;x<64;x++){const E=(Math.sin((x+1)*91.37)*43758.5453%1+1)%1,C=(Math.sin((x+1)*37.19)*29183.123%1+1)%1;_.fillStyle=x%3===0?c:"#fff6ee",_.globalAlpha=.16+x%5*.09,_.beginPath(),_.arc(E*d,C*f,1+x%3*.8,0,Math.PI*2),_.fill()}_.globalAlpha=1,_.strokeStyle=c,_.globalAlpha=.42,_.lineWidth=2,vo(_,28,28,d-56,f-56,28),_.stroke(),_.globalAlpha=.18,_.lineWidth=1,vo(_,38,38,d-76,f-76,22),_.stroke(),_.globalAlpha=1;const b=68,y=68,v=d-136,I=960;if(_.save(),vo(_,b,y,v,I,28),_.clip(),_.fillStyle="#07050c",_.fillRect(b,y,v,I),e&&e.width&&e.height){const x=Math.max(v/e.width,I/e.height),E=e.width*x,C=e.height*x;_.drawImage(e,b+(v-E)/2,y+(I-C)/2,E,C)}const S=_.createLinearGradient(0,y,0,y+250);S.addColorStop(0,"rgba(6, 4, 12, 0.78)"),S.addColorStop(1,"rgba(6, 4, 12, 0)"),_.fillStyle=S,_.fillRect(b,y,v,250),_.restore(),_.strokeStyle="rgba(255, 232, 204, 0.28)",_.lineWidth=2,vo(_,b,y,v,I,28),_.stroke(),_.textAlign="center",_.fillStyle=c,_.font='600 21px system-ui, "PingFang SC", "Microsoft YaHei", sans-serif',_.fillText("✦  GALAXY CHRISTMAS TREE  ✦",d/2,y+44),_.save(),_.shadowColor=c,_.shadowBlur=22,_.fillStyle=l,_.font='italic 64px Georgia, "Times New Roman", "PingFang SC", serif',_.fillText(u,d/2,y+112,v-96),_.restore();const T=String((n==null?void 0:n.to)||"").trim();T&&(_.save(),_.shadowColor=c,_.shadowBlur=12,_.fillStyle="rgba(255, 246, 238, 0.94)",_.font='italic 40px Georgia, "STKaiti", "KaiTi", serif',_.fillText(T,d/2,y+172,v-120),_.restore());const P=document.createElement("canvas");return await jE.toCanvas(P,o,{width:244,margin:0,errorCorrectionLevel:"M",color:{dark:"#100c18",light:"#ffffff"}}),_.fillStyle="#ffffff",vo(_,68,1072,284,284,20),_.fill(),_.drawImage(P,88,1092,244,244),_.textAlign="left",_.fillStyle=c,_.font='bold 42px system-ui, "PingFang SC", "Microsoft YaHei", sans-serif',_.fillText("微信扫码",396,1152),_.fillStyle="#fff6ee",_.font='600 32px system-ui, "PingFang SC", "Microsoft YaHei", sans-serif',_.fillText(h?`查收「${h}」的圣诞树`:"点亮专属星河圣诞树",396,1218,d-456),_.fillStyle="rgba(246, 232, 218, 0.78)",_.font='24px system-ui, "PingFang SC", "Microsoft YaHei", sans-serif',_.fillText(r>0?"旋转赏树 · 星云看照片 · 读冬日祝福":"旋转赏树 · 赏星河粒子 · 读冬日祝福",396,1276,d-456),_.fillStyle="rgba(246, 232, 218, 0.56)",_.font='21px system-ui, "PingFang SC", "Microsoft YaHei", sans-serif',_.fillText(r>0?`${a.name} · 共 ${r} 张星河照片`:`${a.name} · 专属星河祝福`,396,1324,d-456),m}const au="galaxy_tree_sharer_name",U1="./images/support-alipay.jpg",ZE=6e3,JE=6e3;function Ut(e,t,n){const i=document.createElement(e);return t&&(i.textContent=t),n&&(i.className=n),i}function F1(){const e=Ut("section","","tree-share-notice"),t=Ut("p");t.append("该网站使用者已超 ",Ut("strong","3000 人以上","tree-share-notice-accent"),"。如果这份作品给您带来了温暖，制作不易，你的支持是我最大的动力！");const n=Ut("p","如果这个作品给你或重要的人带去了冬日里的浪漫与快乐，欢迎稍微支持一下我的作品，感谢使用！"),i=Ut("p");i.append("您可截图用支付宝扫下面的码支付 ",Ut("strong","任意你想支付的金额（1、2、5、10 等）","tree-share-notice-accent"),"。感谢您的支持。");const s=Ut("p","分享二维码在三天及以上可能会被清除，如被清除你可再次重新上传照片。"),r=Ut("img","","tree-share-support-qr");return r.src=U1,r.alt="支付宝赞赏二维码",r.loading="eager",r.decoding="sync",e.append(Ut("strong","作者：资源告急","tree-share-notice-title"),t,n,i,s,r),e}function QE(){const e=Ut("div","","tree-share-uploading-card"),t=Ut("div","","tree-share-uploading-head"),n=Ut("span","","tree-share-spinner");n.setAttribute("aria-hidden","true");const i=Ut("span","正在准备上传…","tree-share-uploading-progress");t.append(n,i);const s=F1(),r=Ut("section","","tree-share-notice hidden");r.append(Ut("strong","开源说明与版权声明","tree-share-notice-title"),Ut("p","欢迎大家体验和使用本开源项目！如果喜欢这个项目，欢迎点一个 Star ⭐ 支持一下！"));const o=Ut("p");o.append("想查看项目演示效果和详细使用教程，欢迎关注我的抖音号：",Ut("strong","Vvxxx1223","tree-share-notice-accent"),"，抖音里有详细使用教程。");const a=Ut("p");a.append(Ut("strong","原创声明：","tree-share-notice-accent"),"本项目代码与视觉/交互设计均为个人倾心打造。如需基于本项目进行二次创作、转载、视频展示或用于其他场景，请务必明确标注原创来源与作者信息（本 GitHub 仓库及抖音号 Vvxxx1223）；未经授权严禁抹除署名、倒卖或违规商用，侵权必究。"),r.append(o,a),e.append(t,s,r);let c=0,l=!1,h=!1,u;const d=new Promise(_=>{u=_}),f=()=>{h||(h=!0,u())};return c=setTimeout(()=>{l||(s.classList.add("hidden"),r.classList.remove("hidden"),c=setTimeout(()=>{l||f()},JE))},ZE),{card:e,progress:i,minShowcaseDone:d,dispose:()=>{l=!0,clearTimeout(c),f()}}}function pr(e,t,n="tool-btn"){const i=Ut("button",e,n);return i.type="button",i.addEventListener("click",t),i}function A0(){try{return localStorage.getItem(au)||""}catch{return""}}function tw(e){try{e?localStorage.setItem(au,e):localStorage.removeItem(au)}catch{}}function k1(e=globalThis.window,t=globalThis.navigator){var i,s;const n=(t==null?void 0:t.userAgent)||"";return/Android|iPhone|iPad|iPod|Mobile|MicroMessenger/i.test(n)?!0:!!((s=(i=e==null?void 0:e.matchMedia)==null?void 0:i.call(e,"(pointer: coarse)"))!=null&&s.matches)}function ew(e,t,n){return e!=null&&e.toBlob?new Promise(i=>{e.toBlob(s=>i(s||null),t,n)}):Promise.resolve(null)}function N1(e,t=globalThis.navigator){if(!e||typeof(t==null?void 0:t.share)!="function")return!1;if(typeof t.canShare!="function")return!0;try{return!!t.canShare({files:[e]})}catch{return!1}}function nw({blob:e,file:t,filename:n,mobile:i=k1(),nav:s=globalThis.navigator,doc:r=globalThis.document,urlApi:o=globalThis.URL}){if(i){if(N1(t,s)){const l=s.share({files:[t]});return Promise.resolve(l).then(()=>({outcome:"shared",message:"已调起系统保存，请在相册中查看海报照片。"}),h=>(h==null?void 0:h.name)==="AbortError"?{outcome:"cancelled",message:"已取消系统保存，也可直接长按上方海报选择「存储到照片」。"}:{outcome:"long-press",message:"当前浏览器不支持一键存相册，请直接长按上方海报选择「存储到照片 / 保存图片」。"})}return Promise.resolve({outcome:"long-press",message:"请直接长按上方海报照片，选择「保存到相册 / 存储到照片」。"})}if(!e)return Promise.resolve({outcome:"error",message:"海报导出失败，请右键海报保存"});const a=o.createObjectURL(e),c=r.createElement("a");return c.href=a,c.download=n,r.body.append(c),c.click(),c.remove(),setTimeout(()=>o.revokeObjectURL(a),15e3),Promise.resolve({outcome:"downloaded",message:"海报已开始下载。"})}class iw{constructor(t){var n;this.getTree=t,this.dialog=document.getElementById("tree-share-dialog"),this.title=document.getElementById("tree-share-title"),this.content=document.getElementById("tree-share-content"),this.status=document.getElementById("tree-share-status"),this.closeButton=document.getElementById("tree-share-close"),this.dialog.addEventListener("cancel",i=>{this.closeButton.disabled&&i.preventDefault()}),document.getElementById("btn-tree-share").addEventListener("click",()=>this.selectPhotos()),document.getElementById("btn-tree-share-manage").addEventListener("click",()=>{this.open("管理分享"),this.manage()}),(n=document.getElementById("btn-support-qr"))==null||n.addEventListener("click",()=>{this.showSupportQr()})}open(t){this.title.textContent=t,this.content.replaceChildren(),this.status.textContent="",this.dialog.open||this.dialog.showModal()}showSupportQr(){this.open("赞赏二维码"),this.content.append(F1())}selectPhotos(){if(this.open("分享圣诞树"),typeof Image=="function"){const u=new Image;u.src=U1}const t=this.getTree(),n=Ut("p","当前主题、祝福语和选中的照片（可选）将一起生成分享海报。拿到链接或二维码的人都能查看。","photo-modal-tip"),i=Ut("label","","blessing-field");i.append(Ut("span","分享者署名（选填，将印在海报上）"));const s=Ut("input","","blessing-input");s.type="text",s.maxLength=24,s.placeholder="例如：你的名字 / 小星",s.value=A0(),i.append(s);const r=Ut("div","","photo-grid tree-share-selection"),o=t.photos.map((u,d)=>{const f=Ut("label","","photo-thumb-card"),m=Ut("input");m.type="checkbox",m.setAttribute("aria-label","选择第 "+(d+1)+" 张照片"),m.checked=d<pn;const _=Ut("img");return _.src=u,_.alt="",_.loading="lazy",f.append(_,m),r.append(f),m}),a=Ut("div","","tree-share-form"),c=Ut("div","","photo-modal-actions"),l=pr("上传并生成分享海报",async()=>{var p;const u=t.photos.filter((b,y)=>o[y].checked),d=s.value.trim();tw(d),l.disabled=this.closeButton.disabled=s.disabled=!0,o.forEach(b=>{b.disabled=!0});const{card:f,progress:m,minShowcaseDone:_,dispose:g}=QE();a.classList.add("hidden"),this.content.append(f),this.status.textContent="";try{const b=(p=t.captureTree)==null?void 0:p.call(t),y=await EE({...t,photos:u},{onProgress:v=>{m.textContent=v}});m.textContent="分享已就绪，即将展示海报…",await _,await this.showLink(y,{greeting:t.greeting,blessing:t.blessing,sharerName:d,themeId:t.themeId,photoCount:u.length,treeCanvas:b})}catch(b){f.remove(),a.classList.remove("hidden"),this.status.textContent=b.message}finally{g(),this.closeButton.disabled=s.disabled=!1,o.forEach(b=>{b.disabled=!1}),l.disabled=!1}},"tool-btn active"),h=()=>{const u=o.filter(d=>d.checked).length;t.photos.length?u?this.status.textContent="已选 "+u+" 张 · 每份最多 "+pn+" 张":this.status.textContent="已选 0 张照片 · 将仅分享圣诞树与冬日祝福":this.status.textContent="当前未上传照片 · 可直接分享圣诞树与冬日祝福",l.textContent=u>0?"上传并生成分享海报":"生成分享海报",l.disabled=u>pn};r.addEventListener("change",h),c.append(l),t.photos.length?a.append(n,i,r,c):a.append(n,i,c),this.content.append(a),h()}async showLink(t,n={}){var c;this.open("圣诞树分享海报");const i=Ed(t),s=Ut("p","保存海报后发送到微信，好友扫码即可观赏圣诞树与照片。","photo-modal-tip"),r=Ut("input","","blessing-input tree-share-link");r.readOnly=!0,r.value=i,r.setAttribute("aria-label","分享链接"),r.addEventListener("focus",()=>r.select());const o=Ut("div","","photo-modal-actions"),a=Ut("a","打开分享","tool-btn");a.href=i,a.target="_blank",a.rel="noopener",o.append(pr("复制链接",async()=>{try{await navigator.clipboard.writeText(i),this.status.textContent="链接已复制"}catch{r.focus(),this.status.textContent="请手动复制选中的链接"}}),a),this.content.append(s,r,o),this.status.textContent="正在合成分享海报…";try{const l=this.getTree(),h=await KE({treeCanvas:n.treeCanvas??((c=l.captureTree)==null?void 0:c.call(l)),greeting:n.greeting??l.greeting,blessing:n.blessing??l.blessing,sharerName:n.sharerName??A0(),themeId:n.themeId??l.themeId,photoCount:n.photoCount??l.photos.length,shareUrl:i}),u=k1(),d=u?"image/jpeg":"image/png",f=u?.95:void 0,m=u?"星河圣诞树分享海报.jpg":"星河圣诞树分享海报.png",_=Ut("img","","tree-share-poster");_.src=h.toDataURL(d,f),_.alt="星河圣诞树分享海报";const g=await ew(h,d,f),p=g&&typeof File<"u"?new File([g],m,{type:d}):null,b=u&&N1(p),v=pr(u?b?"保存到相册":"长按海报存相册":"保存海报",async()=>{var S;const I=await nw({blob:g,file:p,filename:m,mobile:u});this.status.textContent=I.message,I.outcome==="long-press"&&((S=_.scrollIntoView)==null||S.call(_,{behavior:"smooth",block:"center"}))},"tool-btn active");s.after(_),o.prepend(v),u?(s.textContent=b?"点击「保存到相册」后在系统弹窗中选择「存储图像」，或长按海报保存为照片。":"请直接长按上方海报照片，选择「保存到相册 / 存储到照片」。",this.status.textContent=b?"海报照片已生成，点击「保存到相册」或长按图片即可存入相册。":"海报照片已生成，请长按上方图片保存到相册。"):this.status.textContent="分享海报已生成，保存后发给好友扫码即可观赏。"}catch{this.status.textContent="海报生成失败，仍可复制下方链接分享。"}}async manage(){const t=P1();if(!t){this.status.textContent="此浏览器还没有可管理的分享。";return}this.status.textContent="正在读取分享记录…",this.closeButton.disabled=!0;try{const n=await sc({action:"list",...t}),i=Ut("div","","tree-share-history"),s=Ut("div","","photo-modal-actions"),r=async(o,a)=>{if(!(o==="revoke"&&!window.confirm("撤销这份分享或草稿？原二维码将失效。"))){[...i.querySelectorAll("button"),...s.querySelectorAll("button")].forEach(c=>{c.disabled=!0}),this.closeButton.disabled=!0;try{await sc({action:o,...t,shareId:a}),await this.manage()}catch(c){this.status.textContent=c.message,[...i.querySelectorAll("button"),...s.querySelectorAll("button")].forEach(l=>{l.disabled=!1})}finally{this.closeButton.disabled=!1}}};for(const o of n.shares){const a=Ut("section","","tree-share-history-row"),c=Ut("div","","photo-modal-actions"),l=o.kind==="published";a.append(Ut("strong",o.greeting),Ut("p",(l?"已发布":"上传草稿")+" · "+o.photoCount+" 张 · "+new Date(o.updatedAt).toLocaleString(),"photo-modal-tip")),l&&c.append(pr("查看海报",()=>this.showLink(o.shareId,{greeting:o.greeting,themeId:o.themeId,photoCount:o.photoCount}))),c.append(pr(l?"撤销分享":"删除草稿",()=>r("revoke",o.shareId))),a.append(c),i.append(a)}n.cleanupPending&&s.append(pr("重试清理",()=>r("retry-cleanup"))),this.content.replaceChildren(i,s),this.status.textContent=n.shares.length?"":"此浏览器没有可管理的分享。"}catch(n){this.status.textContent=n.message}finally{this.closeButton.disabled=!1}}}const Td=1.7,cu=4,sw=2.36,C0="#ffd082",rw="#fff7e2",Wr=e=>Math.max(0,Math.min(1,e)),ow=e=>1-(1-Wr(e))**3,P0=(e,t)=>Array.from((e||"").trim().replace(/\s+/g," ")).slice(0,t).join("");function yo(e){const t=document.createElement("canvas");t.width=t.height=48;const n=t.getContext("2d"),i=n.createRadialGradient(24,24,0,24,24,24);return i.addColorStop(0,"#fff"),i.addColorStop(.1,rw),i.addColorStop(.23,e),i.addColorStop(.43,e+"38"),i.addColorStop(1,e+"00"),n.fillStyle=i,n.fillRect(0,0,48,48),t}function Ro(e,t,n,i,s){e.drawImage(t,n-s,i-s,s*2,s*2)}const lu=e=>"400 "+e+'px "Long Cang", "STKaiti", "Kaiti SC", "KaiTi", "Songti SC", "Noto Serif SC", Georgia, serif';function aw(e,t,n,i){if(i(e)<=t*1.18)return[e];const s=Array.from(e);let r=[e],o=1/0;for(let a=1;a<s.length;a++){const c=s.slice(0,a).join("").trim(),l=s.slice(a).join("").trim();if(!c||!l)continue;const h=/^[，、。！？；：,.!?;:]/.test(l)||/[a-z0-9]$/i.test(s[a-1])&&/^[a-z0-9]/i.test(s[a]),u=Math.max(i(c),i(l))+(h?n*1.35:0);u<o&&(o=u,r=[c,l])}return r}function cw(e,t,n,i,s){const r=i*1.18,o=r*n.length;e.width=Math.ceil(s+16),e.height=Math.ceil(o+i*.36+16),t.font=lu(i),t.textAlign="center",t.textBaseline="middle",t.lineWidth=Math.max(.65,i*.009),t.lineJoin="round",n.forEach((h,u)=>{const d=e.height/2+(u-(n.length-1)/2)*r;t.fillText(h,e.width/2,d),t.strokeText(h,e.width/2,d)});const a=t.getImageData(0,0,e.width,e.height).data,c=[],l=Math.max(1,Math.sqrt(e.width*e.height/36e3));for(let h=0;h<e.height;h+=l)for(let u=0;u<e.width;u+=l)a[(Math.floor(h)*e.width+Math.floor(u))*4+3]>120&&c.push([u-e.width/2+(Math.random()-.5)*l,h-e.height/2+(Math.random()-.5)*l,Math.random()]);return{points:c,height:o}}function lw(e,t,n,i){const s=document.createElement("canvas"),r=s.getContext("2d",{willReadFrequently:!0}),o=y=>r.measureText(y).width,a=Math.min(n*(n>=820?.076:.125),i*.132,118),c=n*.86;r.font=lu(a);const l=[e,t].filter(Boolean).map(y=>aw(y,c,a,o)),h=Math.max(...l.flat().map(o)),u=l.reduce((y,v)=>y+v.length,0),d=Math.min(a,a*c/h,i*.65/(1.18*u+.3));r.font=lu(d);const f=l.map(y=>Math.max(...y.map(o))),m=l.map((y,v)=>cw(s,r,y,d,f[v])),_=m.length>1?d*.3:0,g=u*d*1.18+_;let b=i*.49-g/2;for(const y of m)y.y=b+y.height/2,b+=y.height+_;return m}function ns(e,t,n,i,s,r,o=104){const a=Math.round(o*.52),c=Array.from({length:o+a},(l,h)=>{const u=h>=o,d=u?a:o,f=(h%o+Math.random())*(2*Math.PI/d),m=Math.random(),_=u?.27+m*.44:.75+m*.35;return{vx:Math.cos(f)*_,vy:Math.sin(f)*_,life:.8+Math.random()*(Td-.8),size:u?2.5+m*2.5:4+m*3.5,seed:m,core:u}});return{x:e,y:t,start:n,color:i,sprite:s,scale:r,sparks:c}}function hw(e,t){const n=["left","left","right","left","right","right","right","left","right","left"];return n.slice(0,t?8:n.length).map((i,s)=>{const r=s*29%53/53,o=s*19%47/47,a=t?.24+.1*r:.18+.16*r,c=i==="left"?a:1-a,l=.19+.37*o,h=.48+.5*s,[u,d]=e[(s*3+Math.floor(s/4))%e.length],f=(t?.72:.86)+.31*o;return ns(c,l,h,u,d,f,t?42:62)})}const uw=(e,t,n)=>Math.min(t*.46,n*.34,325)*e.scale,R0=(e,t)=>(1-Math.exp(-Math.max(0,t)*3.1))*e;function dw(e,t,n,i,s,r,o){const a=ow(1+t/.56),c=Math.min(s*.38,285),l=i+(1-a)*c;e.strokeStyle=r,e.lineWidth=1.35,e.globalAlpha=.8*a,e.beginPath(),e.moveTo(n-11*(1-a),l),e.lineTo(n-14*(1-a),l+20*a),e.stroke();for(let h=4;h>=0;h--)e.globalAlpha=(1-h*.18)*a,Ro(e,o,n-11*(1-a),l+h*5,7-h*.8)}function L0(e,t,n,i,s,r=uw(t,i,s)){const o=n-t.start;if(o<-.56||o>=Td)return;const a=t.x*i,c=t.y*s;if(e.strokeStyle=t.color,e.lineWidth=1.35,o<0){dw(e,o,a,c,s,t.color,t.sprite);return}const l=R0(r,o),h=R0(r,o-.11),u=o*o*44,d=1-Wr(o/.21);d>0&&(e.globalAlpha=d*.9,Ro(e,t.sprite,a,c,20+42*(1-d)));for(const f of t.sparks){if(o>=f.life)continue;const m=a+f.vx*l,_=c+f.vy*l+u,g=Wr((f.life-o)/.53)*(.74+.26*Math.cos(f.seed*32+o*24));e.globalAlpha=g*.53,e.beginPath(),e.moveTo(a+f.vx*h,c+f.vy*h+u-o*9),e.lineTo(m,_),e.stroke(),e.globalAlpha=g,Ro(e,t.sprite,m,_,f.size),f.core&&f.seed>.65&&o>.27&&(e.globalAlpha=g*.7,Ro(e,t.sprite,m+f.vx*8,_+9+o*10,2.8))}}function fw(e,t,n,i,s,r,o,a){const c=r?0:Wr((i-cu+1.05)/1.05),l=r?0:Math.exp(-i*5),h=1-.16*l,u=(t[0].y-t[0].height/2+t.at(-1).y+t.at(-1).height/2)/2;e.fillStyle=o.textColor;for(const d of t)for(const[f,m,_]of d.points){const g=_*Math.PI*2,p=n/2+f*h+Math.cos(g)*c*38,b=u+(d.y+m-u)*h+(16+Math.sin(g)*31)*c,y=.9+_*.8,v=r?.94:.72+.27*Math.cos(i*5+_*31);e.globalAlpha=Math.min(1,s*v*(1+.26*l)),e.fillRect(p-y*.5,b-y*.5,y,y),_>.93&&Ro(e,a,p,b,3.8+l*2)}}function I0(e,t,n,i){const s=t-e.start;if(s<-.56||s>=Td)return;const r=Math.max(-.75,Math.min(.75,(e.x-.5)*1.5));e.launched||(e.launched=!0,i("launch",{pan:r,big:n})),s>=0&&!e.bursted&&(e.bursted=!0,i("burst",{pan:r,big:n}))}class pw{constructor(t,n,i=()=>{}){this.canvas=t,this.getTheme=n,this.onSound=i,this.frame=0}cancel(){cancelAnimationFrame(this.frame),this.frame=0,this.canvas.hidden=!0}play(t,n,{standalone:i=!1}={}){this.cancel();const s=this.canvas.getContext("2d");if(!s){n();return}const r=P0(t.sender,16),o=P0(t.fireworkText,24)||"2027元旦快乐";this.canvas.setAttribute("aria-label",[r,o].filter(Boolean).join(" · ")),this.canvas.hidden=!1;const a=window.matchMedia("(prefers-reduced-motion: reduce)").matches,c=yo("#ffb54b"),l=yo("#ff826f"),h=yo("#a2bbff"),u=yo("#e9a9ff"),d=a?[]:i?hw([["#ffc877",c],["#ffad92",l],["#b9caff",h],["#f2bdff",u]],(this.canvas.clientWidth||window.innerWidth)<=820):[ns(.17,.25,.54,"#ffc877",c,1.03),ns(.8,.21,.72,"#b9caff",h,.94),ns(.31,.4,.94,"#ffad92",l,.85),ns(.71,.43,1.14,C0,c,1.06),ns(.105,.51,1.47,"#b9caff",h,.69),ns(.89,.55,1.67,"#f2bdff",u,.81)],f=a?null:ns(.5,.49,i?d.at(-1).start+.95:sw,C0,c,1,304),m=f?f.start+.3:0;let _=0,g=0,p,b,y,v,I=0,S=!1;const T=P=>{if(b!==void 0&&(I+=Math.min(.12,(P-b)/1e3)),b=P,I>=m+cu){this.cancel(),n();return}const M=this.canvas.clientWidth||window.innerWidth,x=this.canvas.clientHeight||window.innerHeight;if(M!==_||x!==g){_=M,g=x;const R=Math.min(window.devicePixelRatio||1,1.5);this.canvas.width=Math.round(M*R),this.canvas.height=Math.round(x*R),s.setTransform(R,0,0,R,0,0),p=lw(r,o,M,x)}const E=this.getTheme();E!==y&&(y=E,v=yo(y.accent),f&&(f.color=y.accent,f.sprite=v)),s.globalAlpha=1,s.clearRect(0,0,_,g);const C=I-m;if(s.globalCompositeOperation=a?"source-over":"lighter",f){for(const D of d)I0(D,I,!1,this.onSound),L0(s,D,I,_,g);const R=Math.min(_*.47,g*.59,460);I0(f,I,!0,this.onSound),L0(s,f,I,_,g,R)}if(C>=0){S||(S=!0,this.onSound("chime"));const D=(a?1:.48+.52*Wr(C/.22))*Wr((cu-C)/1.05);fw(s,p,_,C,D,a,y,v)}this.frame=requestAnimationFrame(T)};this.frame=requestAnimationFrame(T)}}const D0="xiaowang_ny2027_greeting",U0="xiaowang_ny2027_blessing",Ua="致小王 · 2027 元旦邀约",Ri={to:"TO: 亲爱的小王",lines:["2027 元旦快乐！","线条小狗、一二布布与 Jellycat，","陪你花灯飘雪摇橹泡温泉，","杭州 3.5 天快乐出发！"]};class mw{constructor({experience:t,handController:n,photoStore:i,sharedTree:s,sound:r=null,onOpeningPlaybackChange:o}){var a,c;if(this.experience=t,this.handController=n,this.photoStore=i,this.sound=r,this.shared=!!s,this.openingPlaying=!1,this.onOpeningPlaybackChange=o,this.greetingEl=document.getElementById("greeting"),this.btnRotate=document.getElementById("btn-rotate"),this.btnReplay=document.getElementById("btn-replay"),this.btnMode=document.getElementById("btn-mode"),this.btnPhotoFireworks=document.getElementById("btn-photo-fireworks"),this.modeLabel=document.getElementById("mode-label"),this.themeGroup=document.getElementById("theme-group"),this.selectQuality=document.getElementById("select-quality"),this.btnCam=document.getElementById("btn-cam"),this.btnPhotos=document.getElementById("btn-photos"),this.photoBadge=document.getElementById("photo-badge"),this.btnBlessing=document.getElementById("btn-blessing"),this.btnReset=document.getElementById("btn-reset"),this.btnFull=document.getElementById("btn-full"),this.btnToolbarHide=document.getElementById("btn-toolbar-hide"),this.btnToolbarShow=document.getElementById("btn-toolbar-show"),this.btnSound=document.getElementById("btn-sound"),this.btnMusicNext=document.getElementById("btn-music-next"),this.toolbarHidden=!1,this.photoInput=document.getElementById("photo-input"),this.photoModal=document.getElementById("photo-modal"),this.photoModalTitle=document.getElementById("photo-modal-title"),this.photoModalStatus=document.getElementById("photo-modal-status"),this.btnPhotoClose=document.getElementById("btn-photo-close"),this.btnPhotoUpload=document.getElementById("btn-photo-upload"),this.btnPhotoClear=document.getElementById("btn-photo-clear"),this.photoGrid=document.getElementById("photo-grid"),this.camHud=document.getElementById("cam-hud"),this.handReticle=document.getElementById("hand-reticle"),this.btnCamCollapse=document.getElementById("btn-cam-collapse"),this.btnCamClose=document.getElementById("btn-cam-close"),this.camCollapsed=!1,this._lastReticle={visible:!1,px:-1,py:-1,locked:!1,pinching:!1},this.gestureBadge=document.getElementById("gesture-badge"),this.camProgress=document.getElementById("cam-progress"),this.camProgressBar=document.getElementById("cam-progress-bar"),this.camError=document.getElementById("cam-error"),this.statusEl=document.getElementById("status"),this.hintEl=document.getElementById("hint"),this.introPoetry=document.getElementById("intro-poetry"),this.poetryLetter=document.getElementById("poetry-letter"),this.poetryToEl=document.getElementById("poetry-to"),this.poetryLinesEl=document.getElementById("poetry-lines"),this.poetryTimers=[],this.poetryRunId=0,this.finale=new pw(document.getElementById("blessing-finale"),()=>this.experience.targetTheme,(l,h)=>{var u;return(u=this.sound)==null?void 0:u.playFireworkEvent(l,h)}),this.plainFireworksActive=!1,this._finaleFireworksActive=!1,this._fontPreloadKey="",this._fontPreloadPromise=null,this.blessingModal=document.getElementById("blessing-modal"),this.btnBlessingClose=document.getElementById("btn-blessing-close"),this.inputBlessingTo=document.getElementById("input-blessing-to"),this.inputBlessingBody=document.getElementById("input-blessing-body"),this.inputBlessingSender=document.getElementById("input-blessing-sender"),this.inputBlessingFirework=document.getElementById("input-blessing-firework"),this.btnBlessingSave=document.getElementById("btn-blessing-save"),this.btnBlessingReset=document.getElementById("btn-blessing-reset"),this.btnBlessingCancel=document.getElementById("btn-blessing-cancel"),this.blessing=s?s.blessing:this._loadBlessing(),this._preloadBlessingFonts(this.blessing),this.themeButtons=new Map,this.editingGreeting=!1,this.savedGreeting=(s?s.greeting:localStorage.getItem(D0))||Ua,this._initGreeting(),this._initThemeDots(),this._initHintText(),this._bindEvents(),this.applyThemeUI(this.experience.themeId),this.syncRotateUI(),this.syncModeUI(),this.syncFullscreenUI(),this.syncSoundUI(),(c=(a=this.sound)==null?void 0:a.setOnChange)==null||c.call(a,()=>this.syncSoundUI()),s){document.body.classList.add("shared-mode"),this.experience.setTheme(s.themeId),this.applyThemeUI(this.experience.themeId),this.btnBlessing.classList.add("hidden"),this.greetingEl.removeAttribute("title"),this.greetingEl.removeAttribute("aria-label"),this.poetryLetter.removeAttribute("title"),document.getElementById("photo-edit-actions").classList.add("hidden");const l=document.getElementById("make-own-tree");l.href=Ed(),l.classList.remove("hidden");for(const h of s.photos)this.experience.photoWall.addPhoto({id:h.id,dataUrl:h.url});this.refreshPhotoUI()}else this.storedPhotosReady=this._loadStoredPhotos(),new iw(()=>({greeting:this.savedGreeting,blessing:this.blessing,themeId:this.experience.themeId,photos:this.experience.photoWall.items.map(l=>l.dataUrl),captureTree:()=>this.experience.captureTreePosterFrame()}));this.setToolbarHidden(!0)}_loadBlessing(){try{const t=localStorage.getItem(U0);if(t){const n=JSON.parse(t),i=typeof(n==null?void 0:n.to)=="string"?n.to:Ri.to,s=Array.isArray(n==null?void 0:n.lines)?n.lines.filter(r=>typeof r=="string"):Ri.lines;if(i||s.length)return{to:i,lines:s,sender:typeof n.sender=="string"?n.sender:"",fireworkText:typeof n.fireworkText=="string"?n.fireworkText:""}}}catch{}return{to:Ri.to,lines:[...Ri.lines]}}_hasCustomBlessing(){var c;const t=(c=this.savedGreeting)==null?void 0:c.trim(),{to:n,lines:i,sender:s,fireworkText:r}=this.blessing,o=n.trim(),a=i.map(l=>l.trim()).filter(Boolean).join(`
`);return!!(s!=null&&s.trim()||r!=null&&r.trim()||t&&t!==Ua||o&&o!==Ri.to||a&&a!==Ri.lines.join(`
`))}openBlessingModal(){this.shared||(this.cancelIntroPoetry(),this.inputBlessingTo.value=this.blessing.to,this.inputBlessingBody.value=this.blessing.lines.join(`
`),this.inputBlessingSender.value=this.blessing.sender||"",this.inputBlessingFirework.value=this.blessing.fireworkText||"",this.blessingModal.classList.remove("hidden"),this.inputBlessingBody.focus())}closeBlessingModal(){this.blessingModal.classList.add("hidden")}_getBlessingChars(t=this.blessing){const n=[t==null?void 0:t.to,...(t==null?void 0:t.lines)||[],t==null?void 0:t.sender,(t==null?void 0:t.fireworkText)||"2027元旦快乐"].join("").replace(/\s+/g,"");return Array.from(new Set(n))}_preloadBlessingFonts(t=this.blessing){var r;const n=this._getBlessingChars(t),i=n.join("");if(!i||!((r=document.fonts)!=null&&r.load))return Promise.resolve(!1);if(this._fontPreloadKey===i&&this._fontPreloadPromise)return this._fontPreloadPromise;const s=Promise.all(n.map(o=>document.fonts.load('400 24px "Long Cang"',o))).then(o=>{const a=new Set;for(const l of o)for(const h of l||[])a.add(h);const c=a.size>0&&Array.from(a).every(l=>l.status==="loaded");return!c&&this._fontPreloadPromise===s&&(this._fontPreloadKey="",this._fontPreloadPromise=null),c}).catch(()=>(this._fontPreloadPromise===s&&(this._fontPreloadKey="",this._fontPreloadPromise=null),!1));return this._fontPreloadKey=i,this._fontPreloadPromise=s,s}_waitForBlessingFonts(t,n=2200){const i=this._preloadBlessingFonts(t);return new Promise(s=>{let r=!1;const o=setTimeout(()=>{r||(r=!0,s(!1))},n);i.then(a=>{r||(r=!0,clearTimeout(o),s(a))})})}_syncFireworksAudioDuck(){var t;(t=this.sound)==null||t.setFireworksActive(!!(this._finaleFireworksActive||this.experience.photoFireworks.playing))}cancelIntroPoetry(){this.plainFireworksActive||(this.finale.cancel(),this._finaleFireworksActive=!1,this._syncFireworksAudioDuck()),this.experience.fireworkCountdown||this.experience.cancelCountdown(),this._clearIntroPoetry(),this._setOpeningPlaying(!1)}_clearIntroPoetry(){this.poetryRunId+=1;for(const t of this.poetryTimers)clearTimeout(t);this.poetryTimers=[],this.introPoetry&&(this.introPoetry.classList.add("hidden"),this.introPoetry.classList.remove("is-visible","is-fading"),this.poetryToEl.textContent="",this.poetryLinesEl.innerHTML="")}_setOpeningPlaying(t){var n;!!this.openingPlaying!==t&&(this.openingPlaying=t,(n=this.onOpeningPlaybackChange)==null||n.call(this))}async playIntroPoetry(){if(!this.introPoetry||this.experience.mode!=="TREE"||this.experience.photoFireworks.playing||!this.blessingModal.classList.contains("hidden"))return;this.cancelIntroPoetry(),this._setOpeningPlaying(!0);const t=this.poetryRunId,n=this._preloadBlessingFonts(this.blessing),i=await this._waitForBlessingFonts(this.blessing,2200);if(t!==this.poetryRunId||!this.introPoetry)return;this.introPoetry.classList.toggle("poetry-font-ready",i),i||n.then(l=>{l&&t===this.poetryRunId&&this.introPoetry&&!this.introPoetry.classList.contains("hidden")&&!this.introPoetry.classList.contains("is-fading")&&this.introPoetry.classList.add("poetry-font-ready")});const s=(l,h)=>{const u=setTimeout(l,h);return this.poetryTimers.push(u),u};this.introPoetry.classList.remove("hidden","is-fading"),requestAnimationFrame(()=>{t===this.poetryRunId&&this.introPoetry.classList.add("is-visible")});const r=document.createElement("span");r.className="typing-cursor";let o=80,a=o;const c=Array.from(this.blessing.to||"");c.length&&(c.forEach((l,h)=>{s(()=>{this.poetryToEl.textContent=c.slice(0,h+1).join(""),this.poetryToEl.appendChild(r)},o),o+=36}),a=o-36,o+=160),(this.blessing.lines||[]).forEach(l=>{const h=document.createElement("div");h.className="poetry-line",this.poetryLinesEl.appendChild(h);const u=Array.from(l);if(!u.length){o+=90;return}u.forEach((d,f)=>{s(()=>{h.textContent=u.slice(0,f+1).join(""),h.appendChild(r)},o),o+=38}),a=o-38,o+=120}),s(()=>{r.remove(),this.introPoetry.classList.add("is-fading"),this.introPoetry.classList.remove("is-visible"),s(async()=>{if(this._clearIntroPoetry(),!this._hasCustomBlessing()){const l=this.poetryRunId;if(await this.storedPhotosReady,l!==this.poetryRunId)return;if(this.experience.mode!=="TREE"||!this.experience.photoWall.items.some(h=>h.dataUrl)){this._setOpeningPlaying(!1);return}}this._finaleFireworksActive=!0,this._syncFireworksAudioDuck(),this.finale.play(this.blessing,()=>{this.experience.mode==="TREE"&&this.experience.startPhotoFireworks(),this._finaleFireworksActive=!1,this._syncFireworksAudioDuck(),this._setOpeningPlaying(!1)})},3e3)},a)}_initGreeting(){this.greetingEl.textContent=this.savedGreeting}_initThemeDots(){this.themeGroup.innerHTML="";for(const t of dM){const n=Is[t],i=document.createElement("button");i.type="button",i.className="theme-dot",i.style.background=n.swatch,i.title=n.name,i.setAttribute("aria-label",`切换${n.name}主题`),i.dataset.themeId=t,i.addEventListener("click",()=>{var s;this.experience.setTheme(t),this.applyThemeUI(t),(s=this.sound)==null||s.playSfx("theme")}),this.themeGroup.appendChild(i),this.themeButtons.set(t,i)}}_initHintText(){this._hintTipTimer=0,this._autoplayHintActive=!1,this._updateHintText=()=>{if(this.viewportW=this.experience.canvas.clientWidth||window.innerWidth,this.viewportH=this.experience.canvas.clientHeight||window.innerHeight,!this.hintEl||this.hintEl.classList.contains("is-toast"))return;this.experience.mobile||this.viewportW<=820?this.hintEl.textContent=this.shared?"单指旋转 · 双指缩放 · 点击萌宠互动":"单指旋转 · 双指缩放 · 戳戳萌宠互动 · 底部切换变形":this.hintEl.textContent="拖拽旋转 3D 视角 · 点击萌宠冒泡互动 · 底部切换 8 万粒子变形 · X 星云照片墙"},this._updateHintText(),window.addEventListener("resize",this._updateHintText)}_showToast(t,n=2600){!this.hintEl||!t||(clearTimeout(this._hintTipTimer),this._autoplayHintActive=!1,this.hintEl.textContent=t,this.hintEl.classList.add("is-toast"),this._hintTipTimer=setTimeout(()=>{var i;this._autoplayHintActive=!1,this.hintEl.classList.remove("is-toast"),(i=this._updateHintText)==null||i.call(this)},n))}showAutoplayHint(){var t;(t=this.sound)!=null&&t.isPendingUnlock&&(this._showToast("音乐已默认开启 · 点击任意处开始播放",4200),this._autoplayHintActive=!0)}_showFullscreenFallbackTip(){const t=(navigator==null?void 0:navigator.userAgent)||"",n=/MicroMessenger/i.test(t)?"微信内不支持网页全屏，请点右上角「···」用浏览器打开":/iPhone|iPod/i.test(t)?"iPhone 浏览器不支持按钮全屏，可「添加到主屏幕」或隐藏工具栏":"当前浏览器不支持网页全屏";this._showToast(n,4500)}applyThemeUI(t){const n=Is[t];if(!n)return;const i=document.documentElement.style;i.setProperty("--accent",n.accent),i.setProperty("--accent-soft",n.accentSoft),i.setProperty("--greeting-color",n.textColor),i.setProperty("--greeting-shadow",n.textShadow);for(const[s,r]of this.themeButtons)r.classList.toggle("active",s===t)}syncRotateUI(){const t=this.experience.autoRotate;this.btnRotate.textContent=t?"❚❚":"▶",this.btnRotate.setAttribute("aria-label",t?"暂停自动旋转":"继续自动旋转")}syncModeUI(){const t=this.experience.mode==="SCATTER",n=this.experience.mode==="FOCUS",i=t||n;this._syncGreetingVisibility(),i&&this.openingPlaying&&this.cancelIntroPoetry(),this.modeLabel.textContent=t?"聚合成树":"星云散开",this.btnMode.classList.toggle("active",i)}_syncGreetingVisibility(){const t=this.experience.mode!=="TREE"||this.experience.photoFireworks.hasPhotos;t&&this.editingGreeting&&this._finishEditGreeting(!0),this.greetingEl.inert=t,this.greetingEl.classList.toggle("greeting-hidden",t)}updateStatus({count:t,ms:n,mode:i,theme:s,fps:r}){const a=i==="SCATTER"?"星云画廊":i==="FOCUS"?"剧照聚焦":{tree:"星愿树",puppy:"线条小狗",bears:"一二布布",jellycat:"Jellycat"}[this.experience.sculptureId]||"星愿树",c=r?` · ${r} FPS`:"",l=n!==void 0?` · ${n} ms`:"";this.statusEl.textContent=`${t.toLocaleString()} 粒子 · ${s} · ${a}${c}${l}`}syncPhotoFireworksUI(t,n){this.btnPhotoFireworks.classList.toggle("active",t),this.btnPhotoFireworks.setAttribute("aria-pressed",String(t)),this.btnPhotoFireworks.textContent=t?"停止烟花":"烟花秀",this._syncGreetingVisibility(),!t&&this.plainFireworksActive&&(this.plainFireworksActive=!1,this.finale.cancel()),this._syncFireworksAudioDuck(),n&&(this.openPhotoModal(),this._setPhotoModalStatus("这些照片暂时无法读取，烟花秀没有播放。"))}playFireworksWithoutPhotos(t){var i,s;this.plainFireworksActive=!0;const n={...this.blessing,sender:((i=this.blessing)==null?void 0:i.sender)||"致小王 · 萌宠天团",fireworkText:((s=this.blessing)==null?void 0:s.fireworkText)||"2027元旦快乐 一起玩呀!"};this.finale.play(n,t,{standalone:!0})}playCelebrationTextFireworks(){var n,i;this.cancelIntroPoetry(),this.experience.photoFireworks.playing&&this.experience.photoFireworks.stop(),this._finaleFireworksActive=!0,this._syncFireworksAudioDuck(),this._setOpeningPlaying(!0);const t={sender:((n=this.blessing)==null?void 0:n.sender)||"致小王 · 萌宠天团",fireworkText:((i=this.blessing)==null?void 0:i.fireworkText)||"2027元旦快乐 一起玩呀!"};this.finale.play(t,()=>{this._finaleFireworksActive=!1,this._syncFireworksAudioDuck(),this._setOpeningPlaying(!1)},{standalone:!0})}_populateDefaultGallery(){for(const t of uS){const n=cs(t.relPath);this.experience.photoWall.addPhoto({id:t.id,dataUrl:n[0],fallbackUrl:n[1]||n[0]})}}async _loadStoredPhotos(){if(!this.photoStore)return;await this.photoStore.init();const t=await this.photoStore.getAll();if(t.length>0)for(const n of t)this.experience.photoWall.addPhoto(n);else this._populateDefaultGallery();this.refreshPhotoUI()}_setPhotoModalStatus(t){this.photoModalStatus&&(this.photoModalStatus.textContent=t||"",this.photoModalStatus.classList.toggle("hidden",!t))}refreshPhotoUI(){var i,s,r;const t=this.experience.photoWall.items,n=t.length;if(this.photoBadge.textContent=String(n),this.photoBadge.classList.toggle("hidden",n===0),this.photoModalTitle&&(this.photoModalTitle.textContent=this.shared?"星河照片挂件":`星河照片挂件（${n} / ${pn}）`),this.shared||(this.btnPhotoUpload&&(this.btnPhotoUpload.disabled=n>=pn),n>=pn&&!((i=this.photoModalStatus)!=null&&i.textContent)?this._setPhotoModalStatus(`每位用户最多上传 ${pn} 张照片，如需更换请先删除已有照片。`):n<pn&&((r=(s=this.photoModalStatus)==null?void 0:s.textContent)!=null&&r.includes("如需更换请先删除"))&&this._setPhotoModalStatus("")),this.photoGrid.innerHTML="",!n){const o=document.createElement("div");o.className="photo-empty",o.textContent="暂无挂件照片，点击「上传照片」即可添加到圣诞树。",this.photoGrid.appendChild(o);return}for(const o of t){const a=document.createElement("div");a.className="photo-thumb-card",a.title="点击在 3D 场景中聚焦观赏";const c=document.createElement("img");c.src=o.dataUrl,c.alt="照片挂件";const l=document.createElement("button");l.type="button",l.className="photo-thumb-del",l.textContent="×",l.title="删除照片",l.addEventListener("click",async h=>{var u;h.stopPropagation(),await((u=this.photoStore)==null?void 0:u.remove(o.id)),this.experience.photoWall.removePhoto(o.id),this.experience.focusedPhotoId===o.id&&this.experience.exitFocus(),this.refreshPhotoUI()}),a.addEventListener("click",()=>{this.experience.photoWall.visible||this.experience.photoWall.setVisible(!0),this.closePhotoModal(),this.experience.focusPhoto(o.id),this.syncModeUI()}),a.appendChild(c),this.shared||a.appendChild(l),this.photoGrid.appendChild(a)}}openPhotoModal(){this._setPhotoModalStatus(""),this.refreshPhotoUI(),this.photoModal.classList.remove("hidden")}closePhotoModal(){this.photoModal.classList.add("hidden")}setCamCollapsed(t){var n,i;this.camCollapsed=!!t,(n=this.camHud)==null||n.classList.toggle("is-collapsed",this.camCollapsed),(i=this.handController)==null||i.setPreviewVisible(!this.camCollapsed),this.btnCamCollapse&&(this.btnCamCollapse.textContent=this.camCollapsed?"展开":"收起",this.btnCamCollapse.setAttribute("aria-label",this.camCollapsed?"展开摄像头画面":"收起摄像头画面"))}handleCamState({active:t,loading:n,message:i,error:s,progress:r}){var a;const o=!!t;this.btnCam.classList.toggle("active",o),document.body.classList.toggle("gesture-active",o),this.experience.setGesturePerformanceMode(o),o?(a=this.handController)==null||a.setPreviewVisible(!this.camCollapsed):this.updateReticle({visible:!1}),t||n||s?this.camHud.classList.remove("hidden"):this.camHud.classList.add("hidden"),this.camProgress&&this.camProgressBar&&(n&&typeof r=="number"?(this.camProgress.classList.remove("hidden"),this.camProgressBar.style.width=`${Math.max(4,Math.min(100,r))}%`):(this.camProgress.classList.add("hidden"),this.camProgressBar.style.width="0%")),s?(this.setCamCollapsed(!1),this.camError.textContent=s,this.camError.classList.remove("hidden"),this.gestureBadge.textContent="手势不可用",this.gestureBadge.classList.remove("active")):(this.camError.classList.add("hidden"),i&&(this.gestureBadge.textContent=i))}handleGestureLabel(t,n){this.gestureBadge.textContent=t,this.gestureBadge.classList.toggle("active",!!n),n||this.updateReticle({visible:!1})}updateReticle({visible:t,x:n=.5,y:i=.5,locked:s=!1,pinching:r=!1}){if(!this.handReticle)return;const o=this._lastReticle;if(!t){if(!o.visible)return;o.visible=!1,o.locked=!1,o.pinching=!1,this.handReticle.classList.add("hidden"),this.handReticle.classList.remove("is-locked","is-pinching");return}o.visible||this.handReticle.classList.remove("hidden");const a=!!s;a!==o.locked&&(this.handReticle.classList.toggle("is-locked",a),o.locked=a);const c=!!r;c!==o.pinching&&(this.handReticle.classList.toggle("is-pinching",c),o.pinching=c);const l=(n*this.viewportW).toFixed(1),h=(i*this.viewportH).toFixed(1);(!o.visible||l!==o.px||h!==o.py)&&(this.handReticle.style.translate=`calc(${l}px - 50%) calc(${h}px - 50%)`,o.px=l,o.py=h),o.visible=!0}_beginEditGreeting(){if(this.shared||this.editingGreeting)return;this.editingGreeting=!0,this.savedGreeting=this.greetingEl.textContent.trim()||Ua,this.greetingEl.contentEditable="true",this.greetingEl.focus();const t=window.getSelection(),n=document.createRange();n.selectNodeContents(this.greetingEl),t.removeAllRanges(),t.addRange(n)}_finishEditGreeting(t){if(this.editingGreeting)if(this.editingGreeting=!1,this.greetingEl.contentEditable="false",t){const n=this.greetingEl.textContent.replace(/\s+/g," ").trim();this.savedGreeting=n||Ua,this.greetingEl.textContent=this.savedGreeting,localStorage.setItem(D0,this.savedGreeting)}else this.greetingEl.textContent=this.savedGreeting}syncFullscreenUI(){if(!this.btnFull)return;const t=!!Ir();this.btnFull.classList.toggle("active",t),this.btnFull.textContent=t?"退出全屏":"全屏",this.btnFull.setAttribute("aria-label",t?"退出全屏":"切换全屏")}syncSoundUI(){var r,o,a,c,l,h;const t=!!((r=this.sound)!=null&&r.isPlaying),n=!!((o=this.sound)!=null&&o.isPendingUnlock),i=t||n,s=((c=(a=this.sound)==null?void 0:a.currentTrack)==null?void 0:c.name)||"";this.btnSound&&(this.btnSound.classList.toggle("active",t),this.btnSound.classList.toggle("pending",n),this.btnSound.setAttribute("aria-pressed",String(i)),this.btnSound.setAttribute("aria-label",t?"关闭音乐与音效":n?"音乐已默认开启，点击开始播放":"开启音乐与音效"),this.btnSound.title=n?`音乐已默认开启，点击开始播放${s?` · ${s}`:""} (M)`:`${t?"关闭":"开启"}音乐与音效${s?` · ${s}`:""} (M)`),t&&this._autoplayHintActive&&((l=this.hintEl)!=null&&l.classList.contains("is-toast"))&&(this._autoplayHintActive=!1,clearTimeout(this._hintTipTimer),this.hintEl.classList.remove("is-toast"),(h=this._updateHintText)==null||h.call(this)),this.btnMusicNext&&(this.btnMusicNext.title=`切换内置曲目${s?`：${s}`:""} (N)`)}async _switchTrack(){var n;const t=await((n=this.sound)==null?void 0:n.nextTrack());t!=null&&t.name&&this._showToast(`正在播放：${t.name}`)}_toggleFullscreen(){if(Ir()){xm();return}if(!vm()){this._showFullscreenFallbackTip();return}ym().then(t=>{t||this._showFullscreenFallbackTip()})}setToolbarHidden(t){const n=this.btnToolbarHide.closest(".toolbar"),i=t?n.contains(document.activeElement):document.activeElement===this.btnToolbarShow;this.toolbarHidden=!!t,n.inert=this.toolbarHidden,document.body.classList.toggle("toolbar-hidden",this.toolbarHidden),this.btnToolbarShow.classList.toggle("hidden",!this.toolbarHidden),i&&(t?this.btnToolbarShow:this.btnRotate).focus({preventScroll:!0})}startFireworks(){this.experience.photoFireworks.playing||!this.experience.startPhotoFireworks()||(this.cancelIntroPoetry(),(this.experience.mobile||this.viewportW<=820)&&this.setToolbarHidden(!0))}_bindEvents(){var t,n,i,s,r,o,a,c,l,h,u,d,f,m,_,g,p,b,y;this.btnRotate.addEventListener("click",()=>{this.experience.setAutoRotate(!this.experience.autoRotate),this.syncRotateUI()}),(t=this.btnReplay)==null||t.addEventListener("click",()=>{this.experience.replayIntro(),this.syncModeUI()}),this.btnMode.addEventListener("click",()=>{var I;const v=this.experience.mode==="TREE"?"SCATTER":"TREE";this.experience.setMode(v),this.syncModeUI(),(I=this.sound)==null||I.playSfx(v==="SCATTER"?"explode":"gather")}),this.btnPhotoFireworks.addEventListener("click",()=>{if(this.experience.photoFireworks.playing){this.experience.photoFireworks.stop();return}this.startFireworks()}),this.selectQuality.addEventListener("change",v=>{this.experience.setQuality(v.target.value)}),this.btnCam.addEventListener("click",()=>{this.handController.toggle()}),(n=this.btnCamCollapse)==null||n.addEventListener("click",()=>{this.setCamCollapsed(!this.camCollapsed)}),this.btnCamClose.addEventListener("click",()=>{this.handController.stop()}),(i=this.btnPhotos)==null||i.addEventListener("click",()=>this.openPhotoModal()),(s=this.btnBlessing)==null||s.addEventListener("click",()=>this.openBlessingModal()),(r=this.poetryLetter)==null||r.addEventListener("click",()=>this.openBlessingModal()),(o=this.btnBlessingClose)==null||o.addEventListener("click",()=>this.closeBlessingModal()),(a=this.btnBlessingCancel)==null||a.addEventListener("click",()=>this.closeBlessingModal()),(c=this.blessingModal)==null||c.addEventListener("click",v=>{v.target===this.blessingModal&&this.closeBlessingModal()}),(l=this.btnBlessingReset)==null||l.addEventListener("click",()=>{this.inputBlessingTo.value=Ri.to,this.inputBlessingBody.value=Ri.lines.join(`
`),this.inputBlessingSender.value="",this.inputBlessingFirework.value=""}),(h=this.btnBlessingSave)==null||h.addEventListener("click",()=>{const v=this.inputBlessingTo.value.trim(),I=this.inputBlessingBody.value.split(/\r?\n/).map(S=>S.trim()).filter(Boolean);this.blessing={...v||I.length?{to:v,lines:I}:Ri,sender:this.inputBlessingSender.value.trim(),fireworkText:this.inputBlessingFirework.value.trim()},localStorage.setItem(U0,JSON.stringify(this.blessing)),this.closeBlessingModal(),this.experience.mode!=="TREE"&&this.experience.setMode("TREE"),this.experience.introCompleted&&this.playIntroPoetry()}),(u=this.btnPhotoClose)==null||u.addEventListener("click",()=>this.closePhotoModal()),(d=this.photoModal)==null||d.addEventListener("click",v=>{v.target===this.photoModal&&this.closePhotoModal()}),(f=this.btnPhotoUpload)==null||f.addEventListener("click",()=>this.photoInput.click()),(m=this.photoInput)==null||m.addEventListener("change",async v=>{var x;const I=Array.from(v.target.files||[]);if(v.target.value="",!I.length)return;const S=Math.max(0,pn-this.experience.photoWall.items.length);if(S<=0){this._setPhotoModalStatus(`每位用户最多上传 ${pn} 张照片，请先删除部分照片后再上传。`),this.refreshPhotoUI();return}const T=I.slice(0,S),P=I.length-T.length;let M=0;for(const E of T){if(this.experience.photoWall.items.length>=pn)break;try{const C=await E1(E),R={id:`photo-${Date.now()}-${Math.random().toString(36).slice(2,7)}`,...C};await((x=this.photoStore)==null?void 0:x.add(R)),this.experience.photoWall.addPhoto(R),M++}catch(C){console.warn("Upload photo skipped:",C)}}P>0?this._setPhotoModalStatus(`每位用户最多上传 ${pn} 张照片，已添加前 ${M} 张（超出 ${P} 张未导入）。`):this._setPhotoModalStatus(""),this.experience.photoWall.visible||this.experience.photoWall.setVisible(!0),this.refreshPhotoUI()}),(_=this.btnPhotoClear)==null||_.addEventListener("click",async()=>{var v;await((v=this.photoStore)==null?void 0:v.clear()),this.experience.photoWall.clear(),this._populateDefaultGallery(),this.experience.mode==="FOCUS"&&this.experience.exitFocus(),this._setPhotoModalStatus("已恢复 7 张 2027 元旦默认萌宠剧照。"),this.refreshPhotoUI()}),this.btnReset.addEventListener("click",()=>{var I;const v=this.experience.mode;this.experience.resetView(),this.syncModeUI(),v!=="TREE"&&((I=this.sound)==null||I.playSfx("gather"))}),this.btnFull.addEventListener("click",()=>this._toggleFullscreen()),document.addEventListener("fullscreenchange",()=>this.syncFullscreenUI()),document.addEventListener("webkitfullscreenchange",()=>this.syncFullscreenUI()),(g=this.btnToolbarHide)==null||g.addEventListener("click",()=>this.setToolbarHidden(!0)),(p=this.btnToolbarShow)==null||p.addEventListener("click",()=>this.setToolbarHidden(!1)),(b=this.btnSound)==null||b.addEventListener("click",()=>{var v;return(v=this.sound)==null?void 0:v.toggle()}),(y=this.btnMusicNext)==null||y.addEventListener("click",()=>this._switchTrack()),this.greetingEl.addEventListener("click",()=>this._beginEditGreeting()),this.greetingEl.addEventListener("blur",()=>this._finishEditGreeting(!0)),this.greetingEl.addEventListener("keydown",v=>{v.key==="Enter"?(v.preventDefault(),this._finishEditGreeting(!0)):v.key==="Escape"&&(v.preventDefault(),this._finishEditGreeting(!1))}),document.addEventListener("keydown",v=>{var T,P,M,x,E;if(this.editingGreeting||document.getElementById("tree-share-dialog").open)return;if(v.key==="Escape"){if(this.blessingModal&&!this.blessingModal.classList.contains("hidden")){this.closeBlessingModal();return}if(!this.photoModal.classList.contains("hidden")){this.closePhotoModal();return}if(this.experience.photoFireworks.playing){this.experience.photoFireworks.stop();return}this.experience.mode==="FOCUS"&&(this.experience.exitFocus(),this.syncModeUI());return}const I=(T=document.activeElement)==null?void 0:T.tagName;if(["INPUT","TEXTAREA","SELECT"].includes(I))return;const S=v.key.toLowerCase();if(v.code==="Space"){if(I==="BUTTON"&&document.activeElement.matches(":focus-visible"))return;v.preventDefault(),this.experience.setAutoRotate(!this.experience.autoRotate),this.syncRotateUI()}else if(S==="x"||S==="2"){const C=this.experience.mode==="TREE"?"SCATTER":"TREE";this.experience.setMode(C),this.syncModeUI(),(P=this.sound)==null||P.playSfx(C==="SCATTER"?"explode":"gather")}else if(S==="t"||S==="1"){const C=this.experience.mode;this.experience.setMode("TREE"),this.syncModeUI(),C!=="TREE"&&((M=this.sound)==null||M.playSfx("gather"))}else if(S==="r"){const C=this.experience.mode;this.experience.resetView(),this.syncModeUI(),C!=="TREE"&&((x=this.sound)==null||x.playSfx("gather"))}else S==="i"?(this.experience.replayIntro(),this.syncModeUI()):S==="g"?this.experience.photoWall.hasVisiblePhotos()?(this.experience.grabNearestPhoto(0,0),this.syncModeUI()):this.openPhotoModal():S==="f"?this._toggleFullscreen():S==="h"?this.setToolbarHidden(!this.toolbarHidden):S==="m"?(E=this.sound)==null||E.toggle():S==="n"&&this._switchTrack()})}}const B1="xiaowang_ny2027_picks_v2",O1="xiaowang_ny2027_rsvp_v2";function gw(){const e=new Set;for(const t of bn)for(const n of t.activities||[])n.defaultChecked&&e.add(n.id);return e}function _w(){try{const e=localStorage.getItem(B1);if(e){const t=JSON.parse(e);if(Array.isArray(t))return new Set(t)}}catch{}return gw()}function vw(){try{const e=localStorage.getItem(O1);if(e)return JSON.parse(e)}catch{}return{accepted:!1,note:"",acceptedAt:""}}function Fa(e,t,n,i,s,r){const o=Math.min(r,i/2,s/2);e.beginPath(),e.moveTo(t+o,n),e.arcTo(t+i,n,t+i,n+s,o),e.arcTo(t+i,n+s,t,n+s,o),e.arcTo(t,n+s,t,n,o),e.arcTo(t,n,t+i,n,o),e.closePath()}async function yw({pickedIds:e,note:t}){const s=document.createElement("canvas");s.width=900,s.height=1280;const r=s.getContext("2d");if(!r)return s;const o=r.createLinearGradient(0,0,900,1280);o.addColorStop(0,"#130a24"),o.addColorStop(.5,"#1d102c"),o.addColorStop(1,"#261020"),r.fillStyle=o,r.fillRect(0,0,900,1280);const a=r.createRadialGradient(900*.5,290,20,900*.5,290,420);a.addColorStop(0,"rgba(255, 213, 132, 0.28)"),a.addColorStop(.55,"rgba(255, 110, 108, 0.10)"),a.addColorStop(1,"rgba(0, 0, 0, 0)"),r.fillStyle=a,r.fillRect(0,0,900,1280);for(let p=0;p<85;p++){const b=(p*197+43)%820+40,y=(p*313+71)%1200+40,v=p%4===0?2.4:1.3;r.fillStyle=p%3===0?"rgba(255, 218, 146, 0.72)":"rgba(255, 244, 232, 0.45)",r.beginPath(),r.arc(b,y,v,0,Math.PI*2),r.fill()}const c=38;r.save(),Fa(r,c,c,900-c*2,1280-c*2,34),r.fillStyle="rgba(18, 12, 30, 0.78)",r.fill(),r.lineWidth=2.5,r.strokeStyle="rgba(255, 213, 132, 0.65)",r.stroke(),Fa(r,c+12,c+12,900-(c+12)*2,1280-(c+12)*2,26),r.lineWidth=1,r.strokeStyle="rgba(255, 213, 132, 0.28)",r.stroke(),r.restore(),r.textAlign="center",r.fillStyle="#ffd584",r.font='600 22px system-ui, -apple-system, "PingFang SC", sans-serif',r.fillText("✦  2027 HANGZHOU NEW YEAR · VIP PASS  ✦",900/2,108),r.fillStyle="#fff5e6",r.font='800 46px "PingFang SC", "Hiragino Sans GB", "Microsoft YaHei", sans-serif',r.fillText(`致${cS} · 杭州跨年 3.5 天通行证`,900/2,174),r.fillStyle="rgba(255, 232, 200, 0.80)",r.font='500 21px "PingFang SC", "Microsoft YaHei", sans-serif',r.fillText("2026.12.31 晚 — 2027.01.03  ·  零绕路高性价比全勤有效",900/2,218);const l=["images/sticker-puppy.png","images/sticker-bubu-yier.png","images/sticker-jellycat.png"],h=await Promise.all(l.map(p=>mm(p).then(b=>b.img).catch(()=>null))),u=[206,450,694];h.forEach((p,b)=>{const y=u[b],v=342,I=r.createRadialGradient(y,v,18,y,v,108);if(I.addColorStop(0,b===1?"rgba(255, 162, 198, 0.34)":"rgba(255, 213, 132, 0.30)"),I.addColorStop(1,"rgba(255, 213, 132, 0)"),r.fillStyle=I,r.beginPath(),r.arc(y,v,108,0,Math.PI*2),r.fill(),p){const S=b===2?216:194;r.drawImage(p,y-S/2,v-S/2,S,S)}});const d=468;r.save(),r.setLineDash([10,10]),r.strokeStyle="rgba(255, 213, 132, 0.42)",r.lineWidth=2,r.beginPath(),r.moveTo(c+24,d),r.lineTo(900-c-24,d),r.stroke(),r.restore(),r.fillStyle="#180d25";for(const p of[c,900-c])r.beginPath(),r.arc(p,d,22,0,Math.PI*2),r.fill(),r.strokeStyle="rgba(255, 213, 132, 0.55)",r.lineWidth=2,r.stroke();const f=bn.filter(p=>p.activities);let m=500;for(const p of f){const b=p.activities.filter(P=>e.has(P.id)),y=b.length?b:p.activities.slice(0,2),v=128;Fa(r,76,m,748,v,18),r.fillStyle="rgba(255, 240, 220, 0.065)",r.fill(),r.strokeStyle="rgba(255, 213, 132, 0.24)",r.lineWidth=1.5,r.stroke(),r.textAlign="left",r.fillStyle="#ffd584",r.font='700 22px "PingFang SC", "Microsoft YaHei", sans-serif',r.fillText(`${p.dateBadge}  ·  ${p.title}`,102,m+38),r.fillStyle="#fff3e4",r.font='500 19px "PingFang SC", "Microsoft YaHei", sans-serif';const I=y.map(P=>`${P.icon} ${P.label.replace(/（.*?）/g,"")}`),S=I.slice(0,2).join("   "),T=I.slice(2,4).join("   ");r.fillText(S,102,m+76),T&&r.fillText(T,102,m+108),m+=v+14}const _=m+8;Fa(r,76,_,748,92,16),r.fillStyle="rgba(255, 110, 108, 0.12)",r.fill(),r.strokeStyle="rgba(255, 140, 136, 0.35)",r.lineWidth=1.5,r.stroke(),r.textAlign="left",r.fillStyle="#ffbfa8",r.font='600 19px "PingFang SC", "Microsoft YaHei", sans-serif',r.fillText("💌 小王的跨年许愿留言（双人 3.5 天全包预估 ¥1,690–1,980）：",102,_+35),r.fillStyle="#fff5e6",r.font='500 20px "PingFang SC", "Microsoft YaHei", sans-serif';const g=(t||"").trim()||"今晚 18:00 出发！花灯飘雪摇橹温泉全拿下～";return r.fillText(g.slice(0,26),102,_+71),r.save(),r.translate(728,_+46),r.rotate(-.22),r.beginPath(),r.arc(0,0,58,0,Math.PI*2),r.fillStyle="rgba(255, 86, 86, 0.18)",r.fill(),r.lineWidth=3.5,r.strokeStyle="#ff7b78",r.stroke(),r.beginPath(),r.arc(0,0,48,0,Math.PI*2),r.lineWidth=1.2,r.stroke(),r.textAlign="center",r.fillStyle="#ffd584",r.font='800 21px "PingFang SC", "Microsoft YaHei", sans-serif',r.fillText("已签收赴约",0,-4),r.fillStyle="#ff9a96",r.font="700 15px system-ui, sans-serif",r.fillText("2027 VIP ✓",0,21),r.restore(),r.textAlign="center",r.fillStyle="rgba(255, 224, 184, 0.56)",r.font='500 18px system-ui, "PingFang SC", sans-serif',r.fillText("线条小狗 · 一二布布 · Jellycat 联合盖章签发  |  截图发给我即可锁座！",900/2,1212),s}class xw{constructor({experience:t,sound:n,onCelebrate:i,onThemeHint:s}){this.experience=t,this.sound=n,this.onCelebrate=i||(()=>{}),this.onThemeHint=s||(()=>{}),this.panelEl=document.getElementById("invite-panel"),this.tabsEl=document.getElementById("invite-tabs"),this.bodyEl=document.getElementById("invite-body"),this.btnToggleEl=document.getElementById("btn-invite-toggle"),this.btnExpandEl=document.getElementById("btn-invite-expand"),this.btnPrevEl=document.getElementById("btn-invite-prev"),this.btnNextEl=document.getElementById("btn-invite-next"),this.countdownEl=document.getElementById("ny-countdown"),this.dockEl=document.getElementById("sculpture-dock"),this.bubbleEl=document.getElementById("mascot-bubble"),this.bubbleNameEl=document.getElementById("mascot-bubble-name"),this.bubbleTextEl=document.getElementById("mascot-bubble-text"),this.passModalEl=document.getElementById("vip-pass-modal"),this.passPreviewWrap=document.getElementById("vip-pass-preview"),this.btnPassClose=document.getElementById("btn-pass-close"),this.btnPassDownload=document.getElementById("btn-pass-download"),this.btnPassFireworks=document.getElementById("btn-pass-fireworks"),this.chapterIdx=0,this.collapsed=!1,this.pickedIds=_w(),this.rsvp=vw(),this.dodgeCount=0,this.bubbleTimer=0,this.countdownTimer=0,this.lastPassCanvas=null,this._initDock(),this._initTabs(),this._initEvents(),this._startCountdown(),this.renderChapter(0,{syncSculpture:!1}),this._syncStageOffset()}_initDock(){if(!this.dockEl)return;this.dockButtons=new Map;const t=document.createDocumentFragment();for(const s of hl){const r=document.createElement("button");r.type="button",r.className="dock-btn",r.dataset.sculpture=s.id,r.title=s.title,r.innerHTML=`<span class="dock-ico" aria-hidden="true">${s.icon}</span><span class="dock-lbl">${s.label}</span>`,r.addEventListener("click",()=>{this.selectSculpture(s.id,{syncChapter:!0,poke:s.id!=="tree"})}),t.appendChild(r),this.dockButtons.set(s.id,r)}const n=document.createElement("span");n.className="dock-sep",n.setAttribute("aria-hidden","true"),t.appendChild(n);const i=document.createElement("button");i.type="button",i.id="btn-dock-fireworks",i.className="dock-btn dock-btn-festive",i.innerHTML='<span class="dock-ico" aria-hidden="true">🎆</span><span class="dock-lbl">烟花秀</span>',i.addEventListener("click",()=>{this.onCelebrate({openPass:!1,mode:"photo"})}),t.appendChild(i),this.dockFireworksBtn=i,this.dockEl.replaceChildren(t),this.syncDockActive("tree")}_initTabs(){if(!this.tabsEl)return;this.tabButtons=[];const t=document.createDocumentFragment();bn.forEach((n,i)=>{const s=document.createElement("button");s.type="button",s.className="invite-tab",s.textContent=n.tab,s.addEventListener("click",()=>{this.renderChapter(i,{syncSculpture:!0})}),t.appendChild(s),this.tabButtons.push(s)}),this.tabsEl.replaceChildren(t)}_initEvents(){var t,n,i,s,r,o,a,c,l;(t=this.btnToggleEl)==null||t.addEventListener("click",()=>this.setCollapsed(!0)),(n=this.btnExpandEl)==null||n.addEventListener("click",()=>this.setCollapsed(!1)),(i=this.btnPrevEl)==null||i.addEventListener("click",()=>{const h=(this.chapterIdx-1+bn.length)%bn.length;this.renderChapter(h,{syncSculpture:!0})}),(s=this.btnNextEl)==null||s.addEventListener("click",()=>{const h=(this.chapterIdx+1)%bn.length;this.renderChapter(h,{syncSculpture:!0})}),(r=this.countdownEl)==null||r.addEventListener("click",()=>{this.experience.celebrateMascots(5.5),this.onCelebrate({openPass:!1,mode:"text"})}),(o=this.btnPassClose)==null||o.addEventListener("click",()=>this.closePassModal()),(a=this.passModalEl)==null||a.addEventListener("click",h=>{h.target===this.passModalEl&&this.closePassModal()}),(c=this.btnPassDownload)==null||c.addEventListener("click",()=>this._downloadPass()),(l=this.btnPassFireworks)==null||l.addEventListener("click",()=>{this.closePassModal(),this.onCelebrate({openPass:!1,mode:"photo"})}),window.addEventListener("resize",()=>this._syncStageOffset())}_startCountdown(){if(!this.countdownEl)return;const t=new Date(aS).getTime(),n=s=>String(Math.max(0,Math.floor(s))).padStart(2,"0"),i=()=>{const s=t-Date.now();if(s<=0){this.countdownEl.innerHTML='<span class="cd-dot"></span><span>🎉 2027 元旦快乐 · 假期游玩模式 ON!</span>';return}const r=Math.floor(s/1e3),o=Math.floor(r/86400),a=Math.floor(r%86400/3600),c=Math.floor(r%3600/60),l=r%60,h=o>0?`${o}天 `:"";this.countdownEl.innerHTML=`<span class="cd-dot"></span><span>距 2027 元旦 <strong>${h}${n(a)}:${n(c)}:${n(l)}</strong> · 点我放烟花</span>`};i(),this.countdownTimer=setInterval(i,1e3)}setCollapsed(t){var n,i;this.collapsed=!!t,(n=this.panelEl)==null||n.classList.toggle("is-collapsed",this.collapsed),(i=this.btnExpandEl)==null||i.classList.toggle("hidden",!this.collapsed),document.body.classList.toggle("invite-panel-collapsed",this.collapsed),this._syncStageOffset()}setHiddenForShow(t){document.body.classList.toggle("invite-cinema-mode",!!t)}_syncStageOffset(){const t=window.innerWidth;!this.collapsed&&t>=980?(this.experience.setStageOffsetX(-2.45),this.experience.setStageOffsetY(0)):!this.collapsed&&t<=860?(this.experience.setStageOffsetX(0),this.experience.setStageOffsetY(-1.85)):(this.experience.setStageOffsetX(0),this.experience.setStageOffsetY(0))}syncDockActive(t){if(this.dockButtons)for(const[n,i]of this.dockButtons)i.classList.toggle("active",n===t)}selectSculpture(t,{syncChapter:n=!1,poke:i=!1}={}){var o;const s=this.experience.setSculpture(t);this.syncDockActive(t),s&&((o=this.sound)==null||o.playSfx("theme"));const r=hl.find(a=>a.id===t);if(r!=null&&r.themeHint&&this.onThemeHint(r.themeHint),i&&t!=="tree"){const a=this.experience.pokeMascot(t);a&&this.showMascotBubble(a.name,a.text)}if(n){const a=bn.findIndex(c=>c.sculpture===t);a!==-1&&a!==this.chapterIdx&&this.renderChapter(a,{syncSculpture:!1})}}handleMascotPoke(t){var s;if(!t)return;(s=this.sound)==null||s.playSfx("flip"),this.showMascotBubble(t.name,t.text),this.experience.setSculpture(t.id),this.syncDockActive(t.id);const n=hl.find(r=>r.id===t.id);n!=null&&n.themeHint&&this.onThemeHint(n.themeHint);const i=bn.findIndex(r=>r.id===t.chapterId);i!==-1&&this.renderChapter(i,{syncSculpture:!1})}showMascotBubble(t,n,i=4600){this.bubbleEl&&(clearTimeout(this.bubbleTimer),this.bubbleNameEl.textContent=t,this.bubbleTextEl.textContent=n,this.bubbleEl.classList.remove("hidden"),this.bubbleEl.classList.remove("pop-in"),this.bubbleEl.offsetWidth,this.bubbleEl.classList.add("pop-in"),this.bubbleTimer=setTimeout(()=>{this.bubbleEl.classList.add("hidden")},i))}hideMascotBubble(){var t;clearTimeout(this.bubbleTimer),(t=this.bubbleEl)==null||t.classList.add("hidden")}updateBubblePosition(t){if(!this.bubbleEl||this.bubbleEl.classList.contains("hidden"))return;if(this.experience.mode!=="TREE"){this.hideMascotBubble();return}if(!t)return;const n=window.innerWidth,i=window.innerHeight,s=n>=980&&!this.collapsed?n-560:n-148,r=n<=860&&!this.collapsed?i*.45:i-150,o=Math.max(142,Math.min(s,t.x)),a=Math.max(106,Math.min(r,t.y-18));this.bubbleEl.style.left=`${o.toFixed(1)}px`,this.bubbleEl.style.top=`${a.toFixed(1)}px`}_savePicks(){try{localStorage.setItem(B1,JSON.stringify([...this.pickedIds]))}catch{}}_saveRsvp(){try{localStorage.setItem(O1,JSON.stringify(this.rsvp))}catch{}}renderChapter(t,{syncSculpture:n=!0}={}){var u;const i=Math.max(0,Math.min(bn.length-1,t));this.chapterIdx=i;const s=bn[i];if((u=this.tabButtons)==null||u.forEach((d,f)=>{d.classList.toggle("active",f===i)}),n&&s.sculpture&&this.selectSculpture(s.sculpture,{syncChapter:!1,poke:s.sculpture!=="tree"}),this.btnPrevEl&&(this.btnPrevEl.textContent=i===0?"◀ 签收页":`◀ ${bn[i-1].tab}`),this.btnNextEl&&(this.btnNextEl.textContent=i===bn.length-1?"回到序章 ↺":`${bn[i+1].tab} ▶`),!this.bodyEl)return;const r=document.createElement("div");r.className="invite-chapter-view";const o=document.createElement("div");o.className="invite-hero-card";const a=document.createElement("img");a.className="invite-hero-img",a.alt=s.title,VM(a,s.mascotImage);const c=document.createElement("div");c.className="invite-hero-overlay",c.innerHTML=`
      <span class="invite-date-pill">${s.dateBadge}</span>
      <span class="invite-host-tag">${s.mascotTag}</span>
    `,o.append(a,c),r.appendChild(o);const l=document.createElement("h2");l.className="invite-title",l.textContent=s.title,r.appendChild(l);const h=document.createElement("p");if(h.className="invite-quote",h.textContent=s.quote,r.appendChild(h),s.highlights){const d=document.createElement("div");if(d.className="invite-highlights",s.highlights.forEach((f,m)=>{const _=document.createElement("button");_.type="button",_.className="invite-hl-row",_.innerHTML=`
          <span class="invite-hl-ico">${f.icon}</span>
          <span class="invite-hl-main">
            <strong>${f.label}</strong>
            <small>${f.desc}</small>
          </span>
          <span class="invite-hl-arrow">›</span>
        `,_.addEventListener("click",()=>{this.renderChapter(m+1,{syncSculpture:!0})}),d.appendChild(_)}),r.appendChild(d),s.tip){const f=document.createElement("div");f.className="invite-tip",f.textContent=s.tip,r.appendChild(f)}}if(s.activities){if(s.budgetBadge){const m=document.createElement("div");m.className="invite-budget-pill",m.textContent=s.budgetBadge,r.appendChild(m)}const d=document.createElement("div");d.className="invite-list-head",d.innerHTML="<span>点击可勾选/调整，自动同步到专属通行证</span>",r.appendChild(d);const f=document.createElement("div");f.className="invite-activities";for(const m of s.activities){const _=this.pickedIds.has(m.id),g=document.createElement("button");g.type="button",g.className=`invite-act-item${_?" is-picked":""}`,g.setAttribute("aria-pressed",String(_));const p=m.time?`<span class="act-time">${m.time}</span>`:"";g.innerHTML=`
          <span class="act-ico">${m.icon}</span>
          <span class="act-copy">
            <span class="act-head-line">${p}<strong>${m.label}</strong></span>
            <small>${m.sub}</small>
          </span>
          <span class="act-check" aria-hidden="true">${_?"✓":"+"}</span>
        `,g.addEventListener("click",()=>{var y;this.pickedIds.has(m.id)?this.pickedIds.delete(m.id):this.pickedIds.add(m.id),this._savePicks();const b=this.pickedIds.has(m.id);g.classList.toggle("is-picked",b),g.setAttribute("aria-pressed",String(b)),g.querySelector(".act-check").textContent=b?"✓":"+",(y=this.sound)==null||y.playSfx("flip")}),f.appendChild(g)}r.appendChild(f)}if(s.id==="rsvp"){const d=document.createElement("div");d.className="rsvp-budget-card",d.innerHTML=`
        <div class="rsvp-budget-head">💰 双人总花销明细（精打细算版）</div>
        ${hS.map(T=>`
          <div class="rsvp-budget-row">
            <span class="rsvp-b-day">${T.label}</span>
            <span class="rsvp-b-detail">${T.detail}</span>
            <strong class="rsvp-b-cost">${T.cost}</strong>
          </div>
        `).join("")}
        <div class="rsvp-budget-total">
          <span>3.5 天吃喝玩乐泡全包（*山姆另算）</span>
          <strong>约 ¥1,690–1,980（人均 ¥845–990）</strong>
        </div>
      `,r.appendChild(d);const f=this.pickedIds.size,m=document.createElement("div");m.className="rsvp-summary-pill",m.innerHTML=`<span>✨ 小王已锁定 <strong>${f}</strong> 项跨年元旦打卡计划</span>`,r.appendChild(m);const _=document.createElement("label");_.className="rsvp-note-wrap",_.innerHTML="<span>给邀请人捎句话（选填，将印在通行证上）</span>";const g=document.createElement("input");g.type="text",g.maxLength=32,g.className="rsvp-note-input",g.placeholder="比如：今晚 18:00 准时出发，我要吃爆汤源榴莲！",g.value=this.rsvp.note||"",g.addEventListener("input",()=>{this.rsvp.note=g.value,this._saveRsvp()}),_.appendChild(g),r.appendChild(_);const p=document.createElement("div");p.className="rsvp-reaction hidden",r.appendChild(p);const b=document.createElement("div");b.className="rsvp-actions";const y=document.createElement("button");y.type="button",y.className="rsvp-btn-accept",y.textContent=this.rsvp.accepted?"🎟️ 查看杭州 3.5 天 VIP 通行证 & 再放烟花":"🎆 好耶！3.5 天全程锁座赴约！",y.addEventListener("click",()=>this._acceptInvitation());const v=document.createElement("div");v.className="rsvp-dodge-zone";const I=document.createElement("button");I.type="button",I.className="rsvp-btn-dodge",I.textContent="🤔 让我再考虑亿下…";const S=T=>{var x;if(this.dodgeCount>=ul.length){this._acceptInvitation();return}T.preventDefault();const P=ul[this.dodgeCount];if(this.dodgeCount+=1,p.classList.remove("hidden"),p.innerHTML=`<strong>${P.badge}</strong><span>${P.text}</span>`,I.textContent=P.btnLabel,this.experience.pokeMascot(P.mascotId)&&this.showMascotBubble(P.badge,P.text,4800),(x=this.sound)==null||x.playSfx("flip"),P.surrender)I.classList.add("is-surrendered"),I.style.transform="translate(0px, 0px)";else{const E=[[46,-6],[-52,6],[56,8],[-42,-8]],[C,R]=E[(this.dodgeCount-1)%E.length];I.style.transform=`translate(${C}px, ${R}px) scale(${Math.max(.84,1-this.dodgeCount*.035)})`}};I.addEventListener("click",S),I.addEventListener("pointerenter",T=>{T.pointerType==="mouse"&&this.dodgeCount<ul.length-1&&S(T)}),v.appendChild(I),b.append(y,v),r.appendChild(b)}this.bodyEl.replaceChildren(r),this.bodyEl.scrollTop=0}async _acceptInvitation(){this.rsvp.accepted=!0,this.rsvp.acceptedAt=new Date().toISOString(),this._saveRsvp(),this.experience.celebrateMascots(8.5),this.showMascotBubble("🎉 全员欢呼","太棒啦！小王已签收 2027 元旦三天快乐邀约！",5500),this.onCelebrate({openPass:!0,mode:"text"}),this.renderChapter(this.chapterIdx,{syncSculpture:!1}),setTimeout(()=>{this.openPassModal()},1100)}async openPassModal(){if(!this.passModalEl||!this.passPreviewWrap)return;this.passModalEl.classList.remove("hidden"),this.passPreviewWrap.innerHTML='<div class="pass-loading">正在为小王盖章生成 2027 元旦 VIP 通行证…</div>';const t=await yw({pickedIds:this.pickedIds,note:this.rsvp.note});this.lastPassCanvas=t;const n=document.createElement("img");n.className="vip-pass-img",n.src=t.toDataURL("image/png"),n.alt="致小王 2027 元旦三天快乐通行证",this.passPreviewWrap.replaceChildren(n)}closePassModal(){var t;(t=this.passModalEl)==null||t.classList.add("hidden")}_downloadPass(){if(!this.lastPassCanvas)return;const t=this.lastPassCanvas.toDataURL("image/png"),n=document.createElement("a");n.href=t,n.download="小王-2027元旦三天快乐通行证.png",document.body.appendChild(n),n.click(),n.remove()}dispose(){clearInterval(this.countdownTimer),clearTimeout(this.bubbleTimer)}}const Mw=[{id:"newYearParty",name:"🎆 新年好 · 萌宠派对",get audioUrls(){return cs("audio/new-year-party.mp3")},tempoMs:250,sleighBell:!0,melody:[523.25,0,523.25,0,523.25,0,392,0,659.25,0,659.25,0,659.25,0,523.25,0,523.25,0,659.25,0,783.99,0,783.99,0,698.46,0,659.25,0,587.33,0,0,0,587.33,0,659.25,0,698.46,0,698.46,0,659.25,0,587.33,0,659.25,0,523.25,0,523.25,0,659.25,0,587.33,0,392,0,493.88,0,587.33,0,523.25,0,0,0,783.99,880,783.99,659.25,523.25,0,659.25,0,880,0,783.99,698.46,659.25,0,587.33,0,659.25,783.99,1046.5,0,987.77,0,880,0,783.99,0,659.25,587.33,587.33,0,0,0,659.25,0,783.99,0,880,0,783.99,0,698.46,0,659.25,0,587.33,0,523.25,0,587.33,659.25,783.99,880,783.99,0,587.33,0,659.25,0,587.33,0,523.25,0,0,0],chords:[[261.63,329.63,392],[261.63,329.63,392],[261.63,329.63,392],[196,246.94,293.66],[349.23,440,523.25],[261.63,329.63,392],[196,246.94,293.66],[261.63,329.63,392],[261.63,329.63,392],[349.23,440,523.25],[220,261.63,329.63],[196,246.94,293.66],[261.63,329.63,392],[349.23,440,523.25],[196,246.94,293.66],[261.63,329.63,392]],bass:[130.81,130.81,164.81,196,174.61,130.81,196,130.81,130.81,174.61,110,196,130.81,174.61,196,130.81]},{id:"auldLangSyne",name:"🥂 友谊地久天长 · 跨年星光",tempoMs:310,sleighBell:!1,melody:[392,0,523.25,0,523.25,0,523.25,0,659.25,0,587.33,0,523.25,0,587.33,0,659.25,0,523.25,0,523.25,0,659.25,0,783.99,0,880,0,880,0,0,0,880,0,783.99,0,659.25,0,659.25,0,523.25,0,587.33,0,523.25,0,587.33,0,659.25,0,523.25,0,440,0,440,0,392,0,523.25,0,523.25,0,0,0,880,0,783.99,0,659.25,0,659.25,0,523.25,0,587.33,0,523.25,0,587.33,0,880,0,783.99,0,659.25,0,783.99,0,880,0,1046.5,0,1046.5,0,0,0],chords:[[261.63,329.63,392],[196,246.94,293.66],[261.63,329.63,392],[349.23,440,523.25],[261.63,329.63,392],[196,246.94,293.66],[220,261.63,329.63],[261.63,329.63,392],[261.63,329.63,392],[196,246.94,293.66],[261.63,329.63,392],[349.23,440,523.25]],bass:[130.81,196,130.81,174.61,130.81,196,110,130.81,130.81,196,130.81,174.61]},{id:"xiYangYang",name:"🏮 喜洋洋 · 元旦撒欢",tempoMs:240,sleighBell:!0,melody:[523.25,587.33,659.25,783.99,880,0,783.99,0,659.25,783.99,659.25,587.33,523.25,0,0,0,587.33,659.25,783.99,880,1046.5,0,880,0,783.99,0,659.25,587.33,587.33,0,0,0,659.25,783.99,880,1046.5,880,783.99,659.25,0,587.33,659.25,783.99,659.25,523.25,0,392,0,440,523.25,587.33,659.25,783.99,0,587.33,0,659.25,587.33,523.25,0,523.25,0,0,0],chords:[[261.63,329.63,392],[261.63,329.63,392],[349.23,440,523.25],[196,246.94,293.66],[261.63,329.63,392],[220,261.63,329.63],[349.23,440,523.25],[261.63,329.63,392]],bass:[130.81,130.81,174.61,196,130.81,110,174.61,130.81]},{id:"odeToJoy",name:"✨ 欢乐颂 · 2027 启程",tempoMs:265,sleighBell:!0,melody:[659.25,0,659.25,0,698.46,0,783.99,0,783.99,0,698.46,0,659.25,0,587.33,0,523.25,0,523.25,0,587.33,0,659.25,0,659.25,0,0,587.33,587.33,0,0,0,659.25,0,659.25,0,698.46,0,783.99,0,783.99,0,698.46,0,659.25,0,587.33,0,523.25,0,523.25,0,587.33,0,659.25,0,587.33,0,0,523.25,523.25,0,0,0],chords:[[261.63,329.63,392],[196,246.94,293.66],[261.63,329.63,392],[196,246.94,293.66],[261.63,329.63,392],[196,246.94,293.66],[349.23,440,523.25],[261.63,329.63,392]],bass:[130.81,196,130.81,196,130.81,196,174.61,130.81]}],Yl=Mw,Sw="audio/fireworks/",bw={lift:["lift1.mp3","lift2.mp3","lift3.mp3"],burst:["burst1.mp3","burst2.mp3"],burstSmall:["burst-sm-1.mp3","burst-sm-2.mp3"],crackle:["crackle1.mp3"],crackleSmall:["crackle-sm-1.mp3"]},jl=(e,t,n)=>Math.max(t,Math.min(n,e)),Ew="data:audio/wav;base64,UklGRigAAABXQVZFZm10IBAAAAABAAEARKwAAIhYAQACABAAZGF0YQQAAAAAAAAA";function ww(e,t){return new Promise((n,i)=>{const s=e.decodeAudioData(t,n,i);s&&typeof s.then=="function"&&s.then(n,i)})}class Tw{constructor(t={}){var n;if(this.onChange=t.onChange||(()=>{}),this.enabled=!0,this.readyToPlay=!t.deferStart,this.currentTrackIdx=0,this.noteStep=0,this.musicTimer=0,this.suspendedByPage=!1,this.ctx=null,this.masterGain=null,this.musicGain=null,this.sfxGain=null,this.noiseBuffer=null,this.samples={lift:[],burst:[],burstSmall:[],crackle:[],crackleSmall:[]},this._samplesPromise=null,this._preloadTimer=0,this._duckRestoreTimer=0,this._lastLiftMs=0,this.lastSparkMs=0,this.sparkIndex=0,this._iosHtmlAudio=null,this._trackAudio=null,this._trackAudioUrl="",this._trackAudioPlaying=!1,this._trackBaseVolume=.82,this._audioTrackFailed=new Set,this._audioPlaySeq=0,this._audioStallTimer=0,this._trackAudioBound=!1,this._trackAudioPending=!1,this._trackAudioPendingFromGesture=!1,this._trackAudioPendingPromise=null,this._primingTrackAudio=!1,this._reusedDomAudio=!1,this._fireworksDuckActive=!1,this._duckSynthGain=.36,this._duckAudioVolume=.28,this.enabled&&!this._isIOS()&&this._shouldUseAudioTrack(this.currentTrack))try{const i=this._ensureTrackAudio(this._getTrackAudioUrls(this.currentTrack)[0]);this._reusedDomAudio||(n=i.load)==null||n.call(i)}catch{}}get isPlaying(){var n;const t=this._trackAudioPlaying&&((n=this._trackAudio)==null?void 0:n.paused)!==!0;return!!(this.enabled&&!this.suspendedByPage&&(t||this.ctx&&this.ctx.state==="running"&&this.musicTimer))}get isPendingUnlock(){return!!(this.enabled&&!this.suspendedByPage&&!this.isPlaying)}get currentTrack(){return Yl[this.currentTrackIdx]||Yl[0]}setOnChange(t){this.onChange=t||(()=>{})}_emitChange(){this.onChange(this.isPlaying)}_getAudioContextCtor(){return globalThis.AudioContext||globalThis.webkitAudioContext||null}_isIOS(){const t=globalThis.navigator;if(!t)return!1;const n=t.userAgent||"";return/iPhone|iPad|iPod/i.test(n)||t.platform==="MacIntel"&&(t.maxTouchPoints||0)>1}_configureAudioSession(){var t;try{const n=(t=globalThis.navigator)==null?void 0:t.audioSession;n&&n.type!=="playback"&&(n.type="playback")}catch{}}_primeIOSAudio(t,{skipHtmlAudio:n=!1}={}){var i,s,r,o,a;if(!n&&!((i=globalThis.navigator)!=null&&i.audioSession)&&typeof globalThis.Audio=="function")try{if(!this._iosHtmlAudio){const l=new globalThis.Audio(Ew);l.playsInline=!0,(s=l.setAttribute)==null||s.call(l,"playsinline",""),(r=l.setAttribute)==null||r.call(l,"webkit-playsinline",""),this._iosHtmlAudio=l}const c=(a=(o=this._iosHtmlAudio).play)==null?void 0:a.call(o);c&&typeof c.catch=="function"&&c.catch(()=>{})}catch{}if(t&&typeof t.createBuffer=="function"&&typeof t.createBufferSource=="function")try{const c=t.createBuffer(1,1,22050),l=t.createBufferSource();l.buffer=c,l.connect(t.destination),l.start(0)}catch{}}ensureAudio(){var t;if(!this.ctx){const n=this._getAudioContextCtor();if(!n)return null;this._configureAudioSession();const i=new n;this.ctx=i,(t=i.addEventListener)==null||t.call(i,"statechange",()=>{this.enabled&&this.readyToPlay&&i.state==="running"&&!this.suspendedByPage&&!this.musicTimer&&!this._trackAudioPlaying?this.startMusicPlayback():this._emitChange()}),this.masterGain=i.createGain(),this.masterGain.gain.value=.85,this.masterGain.connect(i.destination),this.musicGain=i.createGain(),this.musicGain.gain.value=this._fireworksDuckActive?this._duckSynthGain:.9,this.musicGain.connect(this.masterGain);const s=typeof i.createDynamicsCompressor=="function"?(()=>{const l=i.createDynamicsCompressor();return l.threshold.value=-10,l.knee.value=16,l.ratio.value=4,l.attack.value=.003,l.release.value=.18,l.connect(this.masterGain),l})():this.masterGain;this.sfxGain=i.createGain(),this.sfxGain.gain.value=.95,this.sfxGain.connect(s);const r=i.sampleRate||44100,o=Math.max(1,Math.floor(r*.2)),a=i.createBuffer(1,o,r),c=a.getChannelData(0);for(let l=0;l<o;l++)c[l]=Math.random()*2-1;this.noiseBuffer=a}return this.ctx}_scheduleFireworkPreload(){this._samplesPromise||this._preloadTimer||(this._preloadTimer=globalThis.setTimeout(()=>{this._preloadTimer=0,this.preloadFireworkSamples()},600))}preloadFireworkSamples(){if(this._samplesPromise)return this._samplesPromise;const t=this.ctx;if(!t||typeof t.decodeAudioData!="function"||typeof globalThis.fetch!="function")return Promise.resolve(this.samples);const n=async s=>{for(const r of s)try{const o=await globalThis.fetch(r);if(o!=null&&o.ok)return await o.arrayBuffer()}catch{}return null},i=[];for(const[s,r]of Object.entries(bw))for(const o of r){const a=cs(Sw+o);i.push(n(a).then(c=>c&&this.ctx?ww(this.ctx,c):null).then(c=>{c&&this.samples[s].push(c)}).catch(()=>{}))}return this._samplesPromise=Promise.all(i).then(()=>this.samples),this._samplesPromise}_playSample(t,{pan:n=0,volume:i=.75,rateMin:s=.92,rateMax:r=1.1,delay:o=0}={}){const a=this.ctx,c=this.samples[t];if(!a||!this.sfxGain||!(c!=null&&c.length))return!1;const l=c[Math.floor(Math.random()*c.length)],h=a.createBufferSource();h.buffer=l,h.playbackRate&&(h.playbackRate.value=s+Math.random()*(r-s));const u=a.createGain();if(u.gain.value=i,h.connect(u),n&&typeof a.createStereoPanner=="function"){const d=a.createStereoPanner();d.pan.value=jl(n,-.85,.85),u.connect(d),d.connect(this.sfxGain)}else u.connect(this.sfxGain);return h.start(a.currentTime+o),!0}setFireworksActive(t){const n=!!t;if(this._fireworksDuckActive!==n){if(this._fireworksDuckActive=n,globalThis.clearTimeout(this._duckRestoreTimer),this._duckRestoreTimer=0,this._trackAudio)try{this._trackAudio.volume=n?this._duckAudioVolume:this._trackBaseVolume}catch{}if(this.ctx&&this.musicGain){const i=this.ctx.currentTime;this.musicGain.gain.cancelScheduledValues(i),this.musicGain.gain.setValueAtTime(this.musicGain.gain.value,i),this.musicGain.gain.linearRampToValueAtTime(n?this._duckSynthGain:.9,i+(n?.18:.9))}}}_duckMusic(t=2.4){if(!this._fireworksDuckActive){if(this.ctx&&this.musicGain){const n=this.ctx.currentTime;this.musicGain.gain.cancelScheduledValues(n),this.musicGain.gain.setValueAtTime(this.musicGain.gain.value,n),this.musicGain.gain.linearRampToValueAtTime(this._duckSynthGain,n+.14)}if(this._trackAudio)try{this._trackAudio.volume=this._duckAudioVolume}catch{}globalThis.clearTimeout(this._duckRestoreTimer),this._duckRestoreTimer=globalThis.setTimeout(()=>{if(this._fireworksDuckActive)return;if(this._trackAudio)try{this._trackAudio.volume=this._trackBaseVolume}catch{}if(!this.ctx||!this.musicGain)return;const n=this.ctx.currentTime;this.musicGain.gain.cancelScheduledValues(n),this.musicGain.gain.setValueAtTime(this.musicGain.gain.value,n),this.musicGain.gain.linearRampToValueAtTime(.9,n+.8)},t*1e3)}}playBellNote(t,n=.45,i=.14,s=0,r=this.musicGain,o=0){const a=this.ctx;if(!a||!t||!r)return[];const c=a.currentTime+s,l=a.createGain();if(l.gain.setValueAtTime(1e-4,c),l.gain.linearRampToValueAtTime(i,c+.008),l.gain.exponentialRampToValueAtTime(1e-4,c+n),o&&typeof a.createStereoPanner=="function"){const f=a.createStereoPanner();f.pan.value=jl(o,-.85,.85),l.connect(f),f.connect(r)}else l.connect(r);const h=a.createOscillator();h.type="sine",h.frequency.setValueAtTime(t,c),h.connect(l),h.start(c),h.stop(c+n+.02);const u=a.createOscillator();u.type="triangle",u.frequency.setValueAtTime(t*2,c);const d=a.createGain();return d.gain.value=.24,u.connect(d),d.connect(l),u.start(c),u.stop(c+n+.02),[h,u]}playWarmPad(t,n=1.9,i=.045){const s=this.ctx;if(!s||!this.musicGain||!(t!=null&&t.length))return;const r=s.currentTime,o=s.createBiquadFilter();o.type="lowpass",o.frequency.setValueAtTime(950,r);const a=s.createGain();a.gain.setValueAtTime(1e-4,r),a.gain.linearRampToValueAtTime(i,r+Math.min(.28,n*.2)),a.gain.exponentialRampToValueAtTime(1e-4,r+n),o.connect(a),a.connect(this.musicGain);for(const c of t){const l=s.createOscillator();l.type="triangle",l.frequency.setValueAtTime(c,r),l.connect(o),l.start(r),l.stop(r+n+.03)}}playSleighShaker(t=.065,n=.045){const i=this.ctx;if(!i||!this.musicGain||!this.noiseBuffer)return;const s=i.currentTime,r=i.createBufferSource();r.buffer=this.noiseBuffer;const o=i.createBiquadFilter();o.type="highpass",o.frequency.setValueAtTime(5800,s);const a=i.createGain();a.gain.setValueAtTime(n,s),a.gain.exponentialRampToValueAtTime(1e-4,s+t),r.connect(o),o.connect(a),a.connect(this.musicGain),r.start(s),r.stop(s+t+.01)}_getTrackAudioUrls(t){return(Array.isArray(t==null?void 0:t.audioUrls)?t.audioUrls:t!=null&&t.audioUrl?[t.audioUrl]:[]).filter(i=>typeof i=="string"&&i&&!this._audioTrackFailed.has(i))}_shouldUseAudioTrack(t){return typeof globalThis.Audio=="function"&&this._getTrackAudioUrls(t).length>0}_clearAudioStallTimer(){this._audioStallTimer&&(globalThis.clearTimeout(this._audioStallTimer),this._audioStallTimer=0)}_ensureTrackAudio(t){var i,s,r,o,a,c,l,h,u,d,f;if(!this._trackAudio){const m=(s=(i=globalThis.document)==null?void 0:i.getElementById)==null?void 0:s.call(i,"bgm-audio"),_=!!(m&&typeof m.play=="function"),g=_?m:new globalThis.Audio(t);this._reusedDomAudio=_,this._trackAudio=g;const p=_?((r=m.getAttribute)==null?void 0:r.call(m,"src"))||"":t;this._trackAudioUrl=p,g.loop=!0,g.preload="auto",g.playsInline=!0,g.volume=this._fireworksDuckActive?this._duckAudioVolume:this._trackBaseVolume,(o=g.setAttribute)==null||o.call(g,"playsinline",""),(a=g.setAttribute)==null||a.call(g,"webkit-playsinline",""),(c=g.setAttribute)==null||c.call(g,"x5-playsinline","")}const n=this._trackAudio;if(!this._trackAudioBound){this._trackAudioBound=!0;const m=()=>{this._clearAudioStallTimer()};(l=n.addEventListener)==null||l.call(n,"playing",()=>{m(),this.enabled&&this.readyToPlay&&!this.suspendedByPage&&!this._primingTrackAudio&&this._shouldUseAudioTrack(this.currentTrack)&&(this._trackAudioPlaying=!0,this._emitChange())}),(h=n.addEventListener)==null||h.call(n,"canplay",m),(u=n.addEventListener)==null||u.call(n,"pause",()=>{this._trackAudioPlaying&&(this._trackAudioPlaying=!1,this._emitChange())}),(d=n.addEventListener)==null||d.call(n,"error",()=>{const _=this._trackAudioUrl;_&&(this._clearAudioStallTimer(),this._audioTrackFailed.add(_),this._trackAudioPending=!1,this._trackAudioPendingPromise=null,this._primingTrackAudio=!1,this._trackAudioPlaying&&(this._trackAudioPlaying=!1,this._getTrackAudioUrls(this.currentTrack).length>0?this._startAudioTrack(this.currentTrack,{fromGesture:this._trackAudioPendingFromGesture}):this._startSynthPlayback(this.currentTrack)))})}return this._trackAudioUrl!==t&&(this._reusedDomAudio=!1,this._trackAudioUrl=t,n.src=t,(f=n.load)==null||f.call(n)),n}_primeTrackAudio(t){var o,a;if(this._primingTrackAudio)return;const n=this._getTrackAudioUrls(t)[0];if(!n)return;let i=null,s=this._audioPlaySeq;const r=()=>{i&&(i.muted=!1,i.volume=this._fireworksDuckActive?this._duckAudioVolume:this._trackBaseVolume)};try{i=this._ensureTrackAudio(n),this._primingTrackAudio=!0,s=++this._audioPlaySeq,i.muted=!0,i.volume=0;const c=(o=i.play)==null?void 0:o.call(i);c&&typeof c.then=="function"?c.then(()=>{var l;if(s===this._audioPlaySeq){if(this._primingTrackAudio=!1,!this.readyToPlay)try{(l=i.pause)==null||l.call(i),i.currentTime=0}catch{}r()}},()=>{s===this._audioPlaySeq&&(this._primingTrackAudio=!1,r())}):s===this._audioPlaySeq&&(this._primingTrackAudio=!1,this.readyToPlay||((a=i.pause)==null||a.call(i),i.currentTime=0),r())}catch{if(s===this._audioPlaySeq){this._primingTrackAudio=!1;try{r()}catch{}}}}_startAudioTrack(t,{fromGesture:n=!1}={}){var a,c;if(!this.enabled||!this.readyToPlay||this.suspendedByPage)return Promise.resolve(!1);const i=this._getTrackAudioUrls(t);if(!i.length)return Promise.resolve(!1);const s=i[0];if(this._trackAudioPending&&this._trackAudioPendingPromise&&this._trackAudioUrl===s&&(!n||this._trackAudioPendingFromGesture))return this._trackAudioPendingPromise;this.stopMusicPlayback();const r=this._ensureTrackAudio(s),o=++this._audioPlaySeq;try{r.muted=!1,r.volume=this._fireworksDuckActive?this._duckAudioVolume:this._trackBaseVolume;const l=(a=r.play)==null?void 0:a.call(r);if(this._trackAudioPlaying=!0,this._trackAudioPending=!!(l&&typeof l.then=="function"),this._trackAudioPendingFromGesture=!!n,this._clearAudioStallTimer(),i.length>1&&typeof r.readyState=="number"&&r.readyState<2&&(this._audioStallTimer=globalThis.setTimeout(()=>{this._audioStallTimer=0,o===this._audioPlaySeq&&this._trackAudioPlaying&&r.readyState<2&&(this._audioTrackFailed.add(s),this._trackAudioPlaying=!1,this._trackAudioPending=!1,this._trackAudioPendingPromise=null,this._startAudioTrack(t,{fromGesture:n}))},3e3)),this._scheduleFireworkPreload(),this._emitChange(),l&&typeof l.then=="function"){const h=l.then(()=>o!==this._audioPlaySeq?!1:(this._trackAudioPending=!1,this._trackAudioPendingPromise=null,this._trackAudioPlaying&&r.paused!==!0),u=>{var f;if(o!==this._audioPlaySeq)return!1;this._clearAudioStallTimer(),this._trackAudioPending=!1,this._trackAudioPendingPromise=null,this._trackAudioPlaying=!1;const d=(u==null?void 0:u.name)||"";return d==="NotAllowedError"||d==="AbortError"?(this._emitChange(),!1):(this._audioTrackFailed.add(s),this._getTrackAudioUrls(t).length>0?this._startAudioTrack(t,{fromGesture:n}):(this.enabled&&this.readyToPlay&&!this.suspendedByPage&&((f=this.ctx)==null?void 0:f.state)==="running"?this._startSynthPlayback(t):this._emitChange(),!1))});return this._trackAudioPendingPromise=h,h}return Promise.resolve(!0)}catch{return this._clearAudioStallTimer(),this._trackAudioPending=!1,this._trackAudioPendingPromise=null,this._trackAudioPlaying=!1,this._audioTrackFailed.add(s),this._getTrackAudioUrls(t).length>0?this._startAudioTrack(t,{fromGesture:n}):(((c=this.ctx)==null?void 0:c.state)==="running"?this._startSynthPlayback(t):this._emitChange(),Promise.resolve(!1))}}_startSynthPlayback(t=this.currentTrack){if(this.musicTimer&&(globalThis.clearInterval(this.musicTimer),this.musicTimer=0),!this.enabled||!this.readyToPlay||this.suspendedByPage||!this.ctx||this.ctx.state!=="running")return;const n=()=>{if(!this.enabled||this.suspendedByPage||!this.ctx||this.ctx.state!=="running")return;const i=t.melody[this.noteStep%t.melody.length];if(i>0&&this.playBellNote(i,t.tempoMs/1e3*1.9,.14),this.noteStep%8===0){const s=Math.floor(this.noteStep%t.melody.length/8);this.playWarmPad(t.chords[s%t.chords.length],t.tempoMs*8/1e3,.045),this.playBellNote(t.bass[s%t.bass.length],t.tempoMs*6/1e3,.075)}t.sleighBell&&this.noteStep%2===0&&this.playSleighShaker(),this.noteStep++};n(),this.musicTimer=globalThis.setInterval(n,t.tempoMs),this._scheduleFireworkPreload(),this._emitChange()}startMusicPlayback(){if(this.stopMusicPlayback(),!this.enabled||!this.readyToPlay||this.suspendedByPage)return;const t=this.currentTrack;if(this._shouldUseAudioTrack(t)){this._startAudioTrack(t);return}this._startSynthPlayback(t)}stopMusicPlayback({resetTime:t=!1}={}){var i,s;this.musicTimer&&(globalThis.clearInterval(this.musicTimer),this.musicTimer=0),this._clearAudioStallTimer();const n=this._trackAudioPlaying;if(this._audioPlaySeq++,this._trackAudioPlaying=!1,this._trackAudioPending=!1,this._trackAudioPendingFromGesture=!1,this._trackAudioPendingPromise=null,this._primingTrackAudio=!1,this._trackAudio&&(n||t))try{(s=(i=this._trackAudio).pause)==null||s.call(i),t&&(this._trackAudio.currentTime=0)}catch{}}playFireworkLaunch({pan:t=0,big:n=!1}={}){var r,o;if(!this.enabled||this.suspendedByPage||!this.ctx||this.ctx.state!=="running")return!1;this._samplesPromise||this.preloadFireworkSamples();const i=((o=(r=globalThis.performance)==null?void 0:r.now)==null?void 0:o.call(r))??Date.now();if(i-this._lastLiftMs<45)return!1;this._lastLiftMs=i;const s=this._playSample("lift",{pan:t,volume:n?.56:.42,rateMin:.9,rateMax:1.12});return s&&this._duckMusic(2.2),s}playFireworkBurst({pan:t=0,big:n=!1}={}){if(!this.enabled||this.suspendedByPage||!this.ctx||this.ctx.state!=="running")return!1;this._samplesPromise||this.preloadFireworkSamples();const i=n?"burst":"burstSmall",s=n?"burstSmall":"burst";if(this._playSample(i,{pan:t,volume:n?.95:.72,rateMin:.88,rateMax:1.1})||this._playSample(s,{pan:t,volume:n?.95:.72,rateMin:.88,rateMax:1.1})){if(this._duckMusic(2.6),n||Math.random()<.65){const o=n?"crackle":"crackleSmall",a=n?"crackleSmall":"crackle",c={pan:jl(t+(Math.random()-.5)*.35,-.85,.85),volume:n?.52:.34,rateMin:.92,rateMax:1.08,delay:.14+Math.random()*.12};this._playSample(o,c)||this._playSample(a,c)}return!0}return this.playSfx("firework"),!1}playSfx(t){if(!this.enabled||this.suspendedByPage)return;const n=this.ctx;if(!(!n||n.state!=="running"||!this.sfxGain)){if(t==="flip")this.playBellNote(1046.5,.24,.12,0,this.sfxGain),this.playBellNote(1318.5,.3,.12,.07,this.sfxGain);else if(t==="explode")[659.3,783.99,1046.5,1318.5,2093].forEach((i,s)=>{this.playBellNote(i,.42,.12,s*.055,this.sfxGain)});else if(t==="gather")[1568,1318.5,1046.5,659.3].forEach((i,s)=>{this.playBellNote(i,.38,.12,s*.06,this.sfxGain)});else if(t==="theme")[784,1046.5,1318.5,1568].forEach((i,s)=>{this.playBellNote(i,.35,.11,s*.055,this.sfxGain)});else if(t==="firework"){const i=n.currentTime,s=n.createOscillator();s.type="sine",s.frequency.setValueAtTime(210,i),s.frequency.exponentialRampToValueAtTime(48,i+.22);const r=n.createGain();r.gain.setValueAtTime(.24,i),r.gain.exponentialRampToValueAtTime(1e-4,i+.24),s.connect(r),r.connect(this.sfxGain),s.start(i),s.stop(i+.25),[1568,1975.5,2349.3].forEach((o,a)=>{this.playBellNote(o,.42,.12,.04+a*.055,this.sfxGain)})}}}playFireworkEvent(t,n={}){t==="launch"?this.playFireworkLaunch(n):t==="burst"?this.playFireworkBurst(n):t==="chime"&&this.playSfx("theme")}playSpark(){var i,s;if(!this.enabled||this.suspendedByPage||!this.ctx||this.ctx.state!=="running")return;const t=((s=(i=globalThis.performance)==null?void 0:i.now)==null?void 0:s.call(i))??Date.now();if(t-this.lastSparkMs<75)return;this.lastSparkMs=t;const n=[1046.5,1174.66,1318.51,1567.98,1760];this.playBellNote(n[this.sparkIndex++%n.length],.28,.08,0,this.sfxGain)}_invokeWeChatUnlock(t){var i;const n=globalThis.WeixinJSBridge||((i=globalThis.window)==null?void 0:i.WeixinJSBridge);if(typeof(n==null?void 0:n.invoke)!="function")return!1;try{return n.invoke("getNetworkType",{},t),!0}catch{return!1}}markSceneReady(){var t;this.readyToPlay||(this.readyToPlay=!0,!(!this.enabled||this.suspendedByPage)&&(this._invokeWeChatUnlock(()=>{var n;this.enabled&&!this.suspendedByPage&&(!this.isPlaying||((n=this.ctx)==null?void 0:n.state)!=="running")&&this.unlock({fromGesture:!0})}),(!this.isPlaying||((t=this.ctx)==null?void 0:t.state)!=="running")&&this.unlock({fromGesture:!1})))}async unlock({fromGesture:t=!0}={}){var a,c;if(!this.enabled||this.suspendedByPage)return!1;if(this.isPlaying&&((a=this.ctx)==null?void 0:a.state)==="running")return!0;const n=this.currentTrack,i=this._shouldUseAudioTrack(n);let s=null;i&&(!this._trackAudioPlaying||((c=this._trackAudio)==null?void 0:c.paused)===!0)&&(this.readyToPlay?s=this._startAudioTrack(n,{fromGesture:t}):t&&this._primeTrackAudio(n));const r=this._isIOS();if(r&&!t&&!this.ctx)return s&&await s,this.isPlaying;this._configureAudioSession();const o=this.ensureAudio();if(r&&t&&o&&o.state!=="running"&&this._primeIOSAudio(o,{skipHtmlAudio:i}),o&&o.state!=="running"&&o.state!=="closed"&&typeof o.resume=="function")try{await o.resume()}catch{}return s&&await s,!this.enabled||this.suspendedByPage?!1:(this.readyToPlay&&!this.musicTimer&&!this._trackAudioPlaying&&(this._shouldUseAudioTrack(this.currentTrack)?s||await this._startAudioTrack(this.currentTrack):(o==null?void 0:o.state)==="running"&&this._startSynthPlayback(this.currentTrack)),this._emitChange(),this.isPlaying)}async nextTrack(){var t;return this.currentTrackIdx=(this.currentTrackIdx+1)%Yl.length,this.noteStep=0,this.enabled=!0,this.readyToPlay=!0,this.stopMusicPlayback({resetTime:!0}),await this.unlock({fromGesture:!0}),this.enabled&&!this.musicTimer&&!this._trackAudioPlaying&&(this._shouldUseAudioTrack(this.currentTrack)?await this._startAudioTrack(this.currentTrack):((t=this.ctx)==null?void 0:t.state)==="running"&&this._startSynthPlayback(this.currentTrack)),this._emitChange(),this.currentTrack}async toggle(){return this.isPlaying?(this.enabled=!1,this.stopMusicPlayback(),this._emitChange(),!1):(this.enabled=!0,this.readyToPlay=!0,await this.unlock({fromGesture:!0}),this.isPlaying)}async setPageHidden(t){var n,i;if(this.suspendedByPage=!!t,this.suspendedByPage){if(this.stopMusicPlayback(),((n=this.ctx)==null?void 0:n.state)==="running"&&typeof this.ctx.suspend=="function")try{await this.ctx.suspend()}catch{}this._emitChange();return}if(this.enabled){if(this._configureAudioSession(),this.ctx&&this.ctx.state!=="running"&&this.ctx.state!=="closed"&&typeof this.ctx.resume=="function")try{await this.ctx.resume()}catch{}this.readyToPlay&&(this._shouldUseAudioTrack(this.currentTrack)||((i=this.ctx)==null?void 0:i.state)==="running")&&this.startMusicPlayback()}this._emitChange()}dispose(){if(this._fireworksDuckActive=!1,this.stopMusicPlayback({resetTime:!0}),this._trackAudio=null,this._trackAudioUrl="",this._trackAudioBound=!1,this._primingTrackAudio=!1,this._reusedDomAudio=!1,this._iosHtmlAudio=null,globalThis.clearTimeout(this._preloadTimer),this._preloadTimer=0,globalThis.clearTimeout(this._duckRestoreTimer),this.ctx&&typeof this.ctx.close=="function")try{this.ctx.close()}catch{}this.ctx=null}}const Aw=document.getElementById("scene"),hu=document.getElementById("webgl-error"),z1=document.getElementById("webgl-error-title"),G1=document.getElementById("webgl-error-text"),uu=new URL(location.href).searchParams.get("s");let ci;function V1(e){var i,s;if(G1.textContent=e,hu.classList.remove("hidden"),uu===null)return;const t=document.getElementById("share-fallback");t.classList.remove("hidden");const n=document.createElement("a");if(n.href=Ed(),n.className="tool-btn",n.textContent="制作我的元旦邀约",z1.textContent=(ci==null?void 0:ci.greeting)||"无法打开元旦邀约分享",t.replaceChildren(),ci){const r=document.createElement("p");r.textContent=[(i=ci.blessing)==null?void 0:i.to,...((s=ci.blessing)==null?void 0:s.lines)||[]].filter(Boolean).join(`
`);const o=document.createElement("div");o.className="photo-grid";for(const a of ci.photos){const c=document.createElement("a");c.className="photo-thumb-card",c.href=a.url;const l=document.createElement("img");l.src=a.url,l.alt="查看分享照片",l.loading="lazy",c.append(l),o.append(c)}t.append(r,o)}t.append(n)}async function Cw(){var h;const e=new Tw({deferStart:!0}),t=u=>{var d,f;(f=(d=u.target)==null?void 0:d.closest)!=null&&f.call(d,"#btn-sound, #btn-music-next")||e.unlock({fromGesture:!0})};for(const u of["touchend","click","keydown"])window.addEventListener(u,t,{capture:!0,passive:!0});const n=()=>{var u;e.readyToPlay&&(typeof((u=window.WeixinJSBridge)==null?void 0:u.invoke)=="function"?window.WeixinJSBridge.invoke("getNetworkType",{},()=>e.unlock({fromGesture:!0})):e.unlock({fromGesture:!0}))};typeof((h=window.WeixinJSBridge)==null?void 0:h.invoke)!="function"&&document.addEventListener("WeixinJSBridgeReady",n,{once:!0}),document.addEventListener("visibilitychange",()=>e.setPageHidden(document.hidden)),uu!==null&&(z1.textContent="正在打开 2027 元旦邀约",G1.textContent="正在读取照片和祝福…",hu.classList.remove("hidden"),ci=await SE(uu),hu.classList.add("hidden"));let i=null,s=null,r;const o=()=>{const u=!!(i!=null&&i.openingPlaying)||c.photoFireworks.playing||c.mode==="FOCUS";r==null||r.setPlaying(!c.introCompleted||u),s==null||s.setHiddenForShow(u)},a=ci?null:new _E,c=new yS(Aw,{onStatus:u=>i==null?void 0:i.updateStatus(u),onError:u=>V1(u),onSpark:()=>{var u;return e.playSpark((((u=c._ndc)==null?void 0:u.x)||0)*.65)},onFireworkSound:(u,d)=>e.playFireworkEvent(u,d),onFirstFrame:()=>{e.markSceneReady(),setTimeout(()=>{e.isPendingUnlock&&(i==null||i.showAutoplayHint())},450)},onIntroStart:()=>{document.body.classList.add("intro-pending"),i==null||i.cancelIntroPoetry(),o()},onIntroReveal:()=>document.body.classList.remove("intro-pending"),onIntroComplete:()=>{c.pokeMascot("puppy")&&(s==null||s.showMascotBubble("🐶 线条小狗来信","小王！翻看杭州 3.5 天跨年元旦攻略，或戳戳我们几个玩呀～",5200)),o(),l.schedulePreload()},onMascotPoke:u=>s==null?void 0:s.handleMascotPoke(u),onBubbleTrack:u=>s==null?void 0:s.updateBubblePosition(u),onSculptureChange:u=>s==null?void 0:s.syncDockActive(u),onFocusChange:u=>{i==null||i.syncModeUI(),o(),u&&e.playSfx("flip")},onReticleUpdate:u=>i==null?void 0:i.updateReticle(u),onCanvasTap:()=>r==null?void 0:r.toggleControls(),onPhotoFireworksChange:(u,d)=>{i==null||i.syncPhotoFireworksUI(u,d),o()},playFireworksWithoutPhotos:u=>i.playFireworksWithoutPhotos(u)}),l=new pE({video:document.getElementById("webcam-video"),previewCanvas:document.getElementById("webcam-canvas"),onStateChange:u=>i==null?void 0:i.handleCamState(u),onGestureLabel:(u,d)=>i==null?void 0:i.handleGestureLabel(u,d),onFireworksGesture:()=>i==null?void 0:i.startFireworks(),onModeCommand:u=>{c.photoFireworks.playing||u==="SCATTER"&&c.mode==="FOCUS"||c.mode!==u&&(c.setMode(u),i==null||i.syncModeUI(),e.playSfx(u==="SCATTER"?"explode":"gather"))},hasPhotos:()=>c.photoWall.hasVisiblePhotos()&&(c.mode==="SCATTER"||c.mode==="FOCUS"),onPinchGrab:(u,d)=>{c.grabNearestPhoto(u,d,!0)},onPinchRelease:()=>c.releasePinchedPhoto(),onPinchSpark:(u,d)=>{c.triggerSparkAtNDC(u,d)},onFrame:(u,d)=>{c.applyHandInput(u,d)}});i=new mw({experience:c,handController:l,photoStore:a,sharedTree:ci,sound:e,onOpeningPlaybackChange:o}),s=new xw({experience:c,sound:e,onThemeHint:u=>{c.setTheme(u),i.applyThemeUI(u)},onCelebrate:({mode:u})=>{u==="photo"?i.startFireworks():i.playCelebrationTextFireworks()}}),r=mS(document.getElementById("btn-landscape"),document.getElementById("btn-toolbar-landscape"),c.mobile,()=>i.setToolbarHidden(!0)),o(),i.updateStatus({count:c.treeParticles.particleCount,mode:c.mode,theme:c.targetTheme.name})}Cw().catch(e=>{console.error(e),V1((e==null?void 0:e.message)||"初始化 WebGL 渲染环境失败，请检查浏览器硬件加速设置。")});
