(()=>{var Sh=Object.defineProperty;var Th=(o,t)=>{for(var e in t)Sh(o,e,{get:t[e],enumerable:!0})};/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */var Es=0,_a=1,Mt=2;var pr=1,de=2;var Ko=100;var Qo=204,ta=205;var ya=0,va=1,ba=2,mr=3,Ma=4,Sa=5,Ta=6,wa=7,Aa=0;var qi=2;var Ea=300;var Br=303;var si=1e3,hr=1001,ea=1002;var ql=1006;var Yl=1008;var Ra=1009;var Zl=1015;var Jl=1023;var gr=2300,Rs=2301,ws=2302,na=2400,ia=2401,ra=2402;var $l=0;var Ca="",xe="srgb",sa="srgb-linear",oa="linear",As="srgb";var ri=7680;var aa=519;var Cs=35044;var Pn=2e3,Is=2001;var oi=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let i=n[t];if(i!==void 0){let r=i.indexOf(e);r!==-1&&i.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let i=n.slice(0);for(let r=0,s=i.length;r<s;r++)i[r].call(this,t);t.target=null}}},se=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var So=Math.PI/180,la=180/Math.PI;function pn(){let o=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(se[o&255]+se[o>>8&255]+se[o>>16&255]+se[o>>24&255]+"-"+se[t&255]+se[t>>8&255]+"-"+se[t>>16&15|64]+se[t>>24&255]+"-"+se[e&63|128]+se[e>>8&255]+"-"+se[e>>16&255]+se[e>>24&255]+se[n&255]+se[n>>8&255]+se[n>>16&255]+se[n>>24&255]).toLowerCase()}function ot(o,t,e){return Math.max(t,Math.min(e,o))}function wh(o,t){return(o%t+t)%t}function To(o,t,e){return(1-e)*o+e*t}function Ye(o,t){switch(t.constructor){case Float32Array:return o;case Uint32Array:return o/4294967295;case Uint16Array:return o/65535;case Uint8Array:return o/255;case Int32Array:return Math.max(o/2147483647,-1);case Int16Array:return Math.max(o/32767,-1);case Int8Array:return Math.max(o/127,-1);default:throw new Error("Invalid component type.")}}function Rt(o,t){switch(t.constructor){case Float32Array:return o;case Uint32Array:return Math.round(o*4294967295);case Uint16Array:return Math.round(o*65535);case Uint8Array:return Math.round(o*255);case Int32Array:return Math.round(o*2147483647);case Int16Array:return Math.round(o*32767);case Int8Array:return Math.round(o*127);default:throw new Error("Invalid component type.")}}var F=class o{constructor(t=0,e=0){o.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,i=t.elements;return this.x=i[0]*e+i[3]*n+i[6],this.y=i[1]*e+i[4]*n+i[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=ot(this.x,t.x,e.x),this.y=ot(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=ot(this.x,t,e),this.y=ot(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ot(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ot(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),i=Math.sin(e),r=this.x-t.x,s=this.y-t.y;return this.x=r*n-s*i+t.x,this.y=r*i+s*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},gn=class{constructor(t=0,e=0,n=0,i=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=i}static slerpFlat(t,e,n,i,r,s,a){let l=n[i+0],c=n[i+1],h=n[i+2],u=n[i+3],f=r[s+0],d=r[s+1],p=r[s+2],m=r[s+3];if(a===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u;return}if(a===1){t[e+0]=f,t[e+1]=d,t[e+2]=p,t[e+3]=m;return}if(u!==m||l!==f||c!==d||h!==p){let g=1-a,x=l*f+c*d+h*p+u*m,_=x>=0?1:-1,y=1-x*x;if(y>Number.EPSILON){let T=Math.sqrt(y),C=Math.atan2(T,x*_);g=Math.sin(g*C)/T,a=Math.sin(a*C)/T}let v=a*_;if(l=l*g+f*v,c=c*g+d*v,h=h*g+p*v,u=u*g+m*v,g===1-a){let T=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=T,c*=T,h*=T,u*=T}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,i,r,s){let a=n[i],l=n[i+1],c=n[i+2],h=n[i+3],u=r[s],f=r[s+1],d=r[s+2],p=r[s+3];return t[e]=a*p+h*u+l*d-c*f,t[e+1]=l*p+h*f+c*u-a*d,t[e+2]=c*p+h*d+a*f-l*u,t[e+3]=h*p-a*u-l*f-c*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,i){return this._x=t,this._y=e,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,i=t._y,r=t._z,s=t._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(i/2),u=a(r/2),f=l(n/2),d=l(i/2),p=l(r/2);switch(s){case"XYZ":this._x=f*h*u+c*d*p,this._y=c*d*u-f*h*p,this._z=c*h*p+f*d*u,this._w=c*h*u-f*d*p;break;case"YXZ":this._x=f*h*u+c*d*p,this._y=c*d*u-f*h*p,this._z=c*h*p-f*d*u,this._w=c*h*u+f*d*p;break;case"ZXY":this._x=f*h*u-c*d*p,this._y=c*d*u+f*h*p,this._z=c*h*p+f*d*u,this._w=c*h*u-f*d*p;break;case"ZYX":this._x=f*h*u-c*d*p,this._y=c*d*u+f*h*p,this._z=c*h*p-f*d*u,this._w=c*h*u+f*d*p;break;case"YZX":this._x=f*h*u+c*d*p,this._y=c*d*u+f*h*p,this._z=c*h*p-f*d*u,this._w=c*h*u-f*d*p;break;case"XZY":this._x=f*h*u-c*d*p,this._y=c*d*u-f*h*p,this._z=c*h*p+f*d*u,this._w=c*h*u+f*d*p;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+s)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,i=Math.sin(n);return this._x=t.x*i,this._y=t.y*i,this._z=t.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],i=e[4],r=e[8],s=e[1],a=e[5],l=e[9],c=e[2],h=e[6],u=e[10],f=n+a+u;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-l)*d,this._y=(r-c)*d,this._z=(s-i)*d}else if(n>a&&n>u){let d=2*Math.sqrt(1+n-a-u);this._w=(h-l)/d,this._x=.25*d,this._y=(i+s)/d,this._z=(r+c)/d}else if(a>u){let d=2*Math.sqrt(1+a-n-u);this._w=(r-c)/d,this._x=(i+s)/d,this._y=.25*d,this._z=(l+h)/d}else{let d=2*Math.sqrt(1+u-n-a);this._w=(s-i)/d,this._x=(r+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ot(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let i=Math.min(1,e/n);return this.slerp(t,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,i=t._y,r=t._z,s=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+s*a+i*c-r*l,this._y=i*h+s*l+r*a-n*c,this._z=r*h+s*c+n*l-i*a,this._w=s*h-n*a-i*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,i=this._y,r=this._z,s=this._w,a=s*t._w+n*t._x+i*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=s,this._x=n,this._y=i,this._z=r,this;let l=1-a*a;if(l<=Number.EPSILON){let d=1-e;return this._w=d*s+e*this._w,this._x=d*n+e*this._x,this._y=d*i+e*this._y,this._z=d*r+e*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,a),u=Math.sin((1-e)*h)/c,f=Math.sin(e*h)/c;return this._w=s*u+this._w*f,this._x=n*u+this._x*f,this._y=i*u+this._y*f,this._z=r*u+this._z*f,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(t),i*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},b=class o{constructor(t=0,e=0,n=0){o.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(_l.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(_l.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*i,this.y=r[1]*e+r[4]*n+r[7]*i,this.z=r[2]*e+r[5]*n+r[8]*i,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,r=t.elements,s=1/(r[3]*e+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*i+r[12])*s,this.y=(r[1]*e+r[5]*n+r[9]*i+r[13])*s,this.z=(r[2]*e+r[6]*n+r[10]*i+r[14])*s,this}applyQuaternion(t){let e=this.x,n=this.y,i=this.z,r=t.x,s=t.y,a=t.z,l=t.w,c=2*(s*i-a*n),h=2*(a*e-r*i),u=2*(r*n-s*e);return this.x=e+l*c+s*u-a*h,this.y=n+l*h+a*c-r*u,this.z=i+l*u+r*h-s*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*i,this.y=r[1]*e+r[5]*n+r[9]*i,this.z=r[2]*e+r[6]*n+r[10]*i,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=ot(this.x,t.x,e.x),this.y=ot(this.y,t.y,e.y),this.z=ot(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=ot(this.x,t,e),this.y=ot(this.y,t,e),this.z=ot(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ot(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,i=t.y,r=t.z,s=e.x,a=e.y,l=e.z;return this.x=i*l-r*a,this.y=r*s-n*l,this.z=n*a-i*s,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return wo.copy(this).projectOnVector(t),this.sub(wo)}reflect(t){return this.sub(wo.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ot(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,i=this.z-t.z;return e*e+n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let i=Math.sin(e)*t;return this.x=i*Math.sin(n),this.y=Math.cos(e)*t,this.z=i*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),i=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=i,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},wo=new b,_l=new gn,nt=class o{constructor(t,e,n,i,r,s,a,l,c){o.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,s,a,l,c)}set(t,e,n,i,r,s,a,l,c){let h=this.elements;return h[0]=t,h[1]=i,h[2]=a,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=s,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,r=this.elements,s=n[0],a=n[3],l=n[6],c=n[1],h=n[4],u=n[7],f=n[2],d=n[5],p=n[8],m=i[0],g=i[3],x=i[6],_=i[1],y=i[4],v=i[7],T=i[2],C=i[5],U=i[8];return r[0]=s*m+a*_+l*T,r[3]=s*g+a*y+l*C,r[6]=s*x+a*v+l*U,r[1]=c*m+h*_+u*T,r[4]=c*g+h*y+u*C,r[7]=c*x+h*v+u*U,r[2]=f*m+d*_+p*T,r[5]=f*g+d*y+p*C,r[8]=f*x+d*v+p*U,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],s=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*s*h-e*a*c-n*r*h+n*a*l+i*r*c-i*s*l}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],s=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=h*s-a*c,f=a*l-h*r,d=c*r-s*l,p=e*u+n*f+i*d;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/p;return t[0]=u*m,t[1]=(i*c-h*n)*m,t[2]=(a*n-i*s)*m,t[3]=f*m,t[4]=(h*e-i*l)*m,t[5]=(i*r-a*e)*m,t[6]=d*m,t[7]=(n*l-c*e)*m,t[8]=(s*e-n*r)*m,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,i,r,s,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*s+c*a)+s+t,-i*c,i*l,-i*(-c*s+l*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(Ao.makeScale(t,e)),this}rotate(t){return this.premultiply(Ao.makeRotation(-t)),this}translate(t,e){return this.premultiply(Ao.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<9;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Ao=new nt;function jl(o){for(let t=o.length-1;t>=0;--t)if(o[t]>=65535)return!0;return!1}function ca(o){return document.createElementNS("http://www.w3.org/1999/xhtml",o)}var yl={};function ha(o){o in yl||(yl[o]=!0,console.warn(o))}var vl=new nt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),bl=new nt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Ah(){let o={enabled:!0,workingColorSpace:sa,spaces:{},convert:function(i,r,s){return this.enabled===!1||r===s||!r||!s||(this.spaces[r].transfer===As&&(i.r=mn(i.r),i.g=mn(i.g),i.b=mn(i.b)),this.spaces[r].primaries!==this.spaces[s].primaries&&(i.applyMatrix3(this.spaces[r].toXYZ),i.applyMatrix3(this.spaces[s].fromXYZ)),this.spaces[s].transfer===As&&(i.r=Oi(i.r),i.g=Oi(i.g),i.b=Oi(i.b))),i},workingToColorSpace:function(i,r){return this.convert(i,this.workingColorSpace,r)},colorSpaceToWorking:function(i,r){return this.convert(i,r,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Ca?oa:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,r=this.workingColorSpace){return i.fromArray(this.spaces[r].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,r,s){return i.copy(this.spaces[r].toXYZ).multiply(this.spaces[s].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(i,r){return ha("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),o.workingToColorSpace(i,r)},toWorkingColorSpace:function(i,r){return ha("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),o.colorSpaceToWorking(i,r)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return o.define({[sa]:{primaries:t,whitePoint:n,transfer:oa,toXYZ:vl,fromXYZ:bl,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:xe},outputColorSpaceConfig:{drawingBufferColorSpace:xe}},[xe]:{primaries:t,whitePoint:n,transfer:As,toXYZ:vl,fromXYZ:bl,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:xe}}}),o}var De=Ah();function mn(o){return o<.04045?o*.0773993808:Math.pow(o*.9478672986+.0521327014,2.4)}function Oi(o){return o<.0031308?o*12.92:1.055*Math.pow(o,.41666)-.055}var Ti,Ps=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Ti===void 0&&(Ti=ca("canvas")),Ti.width=t.width,Ti.height=t.height;let i=Ti.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),n=Ti}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=ca("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let i=n.getImageData(0,0,t.width,t.height),r=i.data;for(let s=0;s<r.length;s++)r[s]=mn(r[s]/255)*255;return n.putImageData(i,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(mn(e[n]/255)*255):e[n]=mn(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Eh=0,Ls=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Eh++}),this.uuid=pn(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let s=0,a=i.length;s<a;s++)i[s].isDataTexture?r.push(Eo(i[s].image)):r.push(Eo(i[s]))}else r=Eo(i);n.url=r}return e||(t.images[this.uuid]=n),n}};function Eo(o){return typeof HTMLImageElement<"u"&&o instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&o instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&o instanceof ImageBitmap?Ps.getDataURL(o):o.data?{data:Array.from(o.data),width:o.width,height:o.height,type:o.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Rh=0,Ro=new b,ae=class o extends oi{constructor(t=o.DEFAULT_IMAGE,e=o.DEFAULT_MAPPING,n=hr,i=hr,r=ql,s=Yl,a=Jl,l=Ra,c=o.DEFAULT_ANISOTROPY,h=Ca){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Rh++}),this.uuid=pn(),this.name="",this.source=new Ls(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=s,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new F(0,0),this.repeat=new F(1,1),this.center=new F(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new nt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Ro).x}get height(){return this.source.getSize(Ro).y}get depth(){return this.source.getSize(Ro).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let i=this[e];if(i===void 0){console.warn(`THREE.Texture.setValues(): property '${e}' does not exist.`);continue}i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Ea)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case si:t.x=t.x-Math.floor(t.x);break;case hr:t.x=t.x<0?0:1;break;case ea:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case si:t.y=t.y-Math.floor(t.y);break;case hr:t.y=t.y<0?0:1;break;case ea:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};ae.DEFAULT_IMAGE=null;ae.DEFAULT_MAPPING=Ea;ae.DEFAULT_ANISOTROPY=1;var Ae=class o{constructor(t=0,e=0,n=0,i=1){o.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=i}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,i){return this.x=t,this.y=e,this.z=n,this.w=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,r=this.w,s=t.elements;return this.x=s[0]*e+s[4]*n+s[8]*i+s[12]*r,this.y=s[1]*e+s[5]*n+s[9]*i+s[13]*r,this.z=s[2]*e+s[6]*n+s[10]*i+s[14]*r,this.w=s[3]*e+s[7]*n+s[11]*i+s[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,i,r,l=t.elements,c=l[0],h=l[4],u=l[8],f=l[1],d=l[5],p=l[9],m=l[2],g=l[6],x=l[10];if(Math.abs(h-f)<.01&&Math.abs(u-m)<.01&&Math.abs(p-g)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+m)<.1&&Math.abs(p+g)<.1&&Math.abs(c+d+x-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let y=(c+1)/2,v=(d+1)/2,T=(x+1)/2,C=(h+f)/4,U=(u+m)/4,D=(p+g)/4;return y>v&&y>T?y<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(y),i=C/n,r=U/n):v>T?v<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(v),n=C/i,r=D/i):T<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(T),n=U/r,i=D/r),this.set(n,i,r,e),this}let _=Math.sqrt((g-p)*(g-p)+(u-m)*(u-m)+(f-h)*(f-h));return Math.abs(_)<.001&&(_=1),this.x=(g-p)/_,this.y=(u-m)/_,this.z=(f-h)/_,this.w=Math.acos((c+d+x-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=ot(this.x,t.x,e.x),this.y=ot(this.y,t.y,e.y),this.z=ot(this.z,t.z,e.z),this.w=ot(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=ot(this.x,t,e),this.y=ot(this.y,t,e),this.z=ot(this.z,t,e),this.w=ot(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ot(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};var Ln=class{constructor(t=new b(1/0,1/0,1/0),e=new b(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(ze.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(ze.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=ze.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let s=0,a=r.count;s<a;s++)t.isMesh===!0?t.getVertexPosition(s,ze):ze.fromBufferAttribute(r,s),ze.applyMatrix4(t.matrixWorld),this.expandByPoint(ze);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Qr.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Qr.copy(n.boundingBox)),Qr.applyMatrix4(t.matrixWorld),this.union(Qr)}let i=t.children;for(let r=0,s=i.length;r<s;r++)this.expandByObject(i[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,ze),ze.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(nr),ts.subVectors(this.max,nr),wi.subVectors(t.a,nr),Ai.subVectors(t.b,nr),Ei.subVectors(t.c,nr),wn.subVectors(Ai,wi),An.subVectors(Ei,Ai),ti.subVectors(wi,Ei);let e=[0,-wn.z,wn.y,0,-An.z,An.y,0,-ti.z,ti.y,wn.z,0,-wn.x,An.z,0,-An.x,ti.z,0,-ti.x,-wn.y,wn.x,0,-An.y,An.x,0,-ti.y,ti.x,0];return!Co(e,wi,Ai,Ei,ts)||(e=[1,0,0,0,1,0,0,0,1],!Co(e,wi,Ai,Ei,ts))?!1:(es.crossVectors(wn,An),e=[es.x,es.y,es.z],Co(e,wi,Ai,Ei,ts))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,ze).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(ze).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(an[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),an[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),an[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),an[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),an[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),an[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),an[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),an[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(an),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},an=[new b,new b,new b,new b,new b,new b,new b,new b],ze=new b,Qr=new Ln,wi=new b,Ai=new b,Ei=new b,wn=new b,An=new b,ti=new b,nr=new b,ts=new b,es=new b,ei=new b;function Co(o,t,e,n,i){for(let r=0,s=o.length-3;r<=s;r+=3){ei.fromArray(o,r);let a=i.x*Math.abs(ei.x)+i.y*Math.abs(ei.y)+i.z*Math.abs(ei.z),l=t.dot(ei),c=e.dot(ei),h=n.dot(ei);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var Ch=new Ln,ir=new b,Io=new b,Dn=class{constructor(t=new b,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Ch.setFromPoints(t).getCenter(n);let i=0;for(let r=0,s=t.length;r<s;r++)i=Math.max(i,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(i),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;ir.subVectors(t,this.center);let e=ir.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),i=(n-this.radius)*.5;this.center.addScaledVector(ir,i/n),this.radius+=i}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Io.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(ir.copy(t.center).add(Io)),this.expandByPoint(ir.copy(t.center).sub(Io))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},ln=new b,Po=new b,ns=new b,En=new b,Lo=new b,is=new b,Do=new b,xr=class{constructor(t=new b,e=new b(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,ln)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=ln.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(ln.copy(this.origin).addScaledVector(this.direction,e),ln.distanceToSquared(t))}distanceSqToSegment(t,e,n,i){Po.copy(t).add(e).multiplyScalar(.5),ns.copy(e).sub(t).normalize(),En.copy(this.origin).sub(Po);let r=t.distanceTo(e)*.5,s=-this.direction.dot(ns),a=En.dot(this.direction),l=-En.dot(ns),c=En.lengthSq(),h=Math.abs(1-s*s),u,f,d,p;if(h>0)if(u=s*l-a,f=s*a-l,p=r*h,u>=0)if(f>=-p)if(f<=p){let m=1/h;u*=m,f*=m,d=u*(u+s*f+2*a)+f*(s*u+f+2*l)+c}else f=r,u=Math.max(0,-(s*f+a)),d=-u*u+f*(f+2*l)+c;else f=-r,u=Math.max(0,-(s*f+a)),d=-u*u+f*(f+2*l)+c;else f<=-p?(u=Math.max(0,-(-s*r+a)),f=u>0?-r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+c):f<=p?(u=0,f=Math.min(Math.max(-r,-l),r),d=f*(f+2*l)+c):(u=Math.max(0,-(s*r+a)),f=u>0?r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+c);else f=s>0?-r:r,u=Math.max(0,-(s*f+a)),d=-u*u+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),i&&i.copy(Po).addScaledVector(ns,f),d}intersectSphere(t,e){ln.subVectors(t.center,this.origin);let n=ln.dot(this.direction),i=ln.dot(ln)-n*n,r=t.radius*t.radius;if(i>r)return null;let s=Math.sqrt(r-i),a=n-s,l=n+s;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,i,r,s,a,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return c>=0?(n=(t.min.x-f.x)*c,i=(t.max.x-f.x)*c):(n=(t.max.x-f.x)*c,i=(t.min.x-f.x)*c),h>=0?(r=(t.min.y-f.y)*h,s=(t.max.y-f.y)*h):(r=(t.max.y-f.y)*h,s=(t.min.y-f.y)*h),n>s||r>i||((r>n||isNaN(n))&&(n=r),(s<i||isNaN(i))&&(i=s),u>=0?(a=(t.min.z-f.z)*u,l=(t.max.z-f.z)*u):(a=(t.max.z-f.z)*u,l=(t.min.z-f.z)*u),n>l||a>i)||((a>n||n!==n)&&(n=a),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,e)}intersectsBox(t){return this.intersectBox(t,ln)!==null}intersectTriangle(t,e,n,i,r){Lo.subVectors(e,t),is.subVectors(n,t),Do.crossVectors(Lo,is);let s=this.direction.dot(Do),a;if(s>0){if(i)return null;a=1}else if(s<0)a=-1,s=-s;else return null;En.subVectors(this.origin,t);let l=a*this.direction.dot(is.crossVectors(En,is));if(l<0)return null;let c=a*this.direction.dot(Lo.cross(En));if(c<0||l+c>s)return null;let h=-a*En.dot(Do);return h<0?null:this.at(h/s,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ft=class o{constructor(t,e,n,i,r,s,a,l,c,h,u,f,d,p,m,g){o.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,s,a,l,c,h,u,f,d,p,m,g)}set(t,e,n,i,r,s,a,l,c,h,u,f,d,p,m,g){let x=this.elements;return x[0]=t,x[4]=e,x[8]=n,x[12]=i,x[1]=r,x[5]=s,x[9]=a,x[13]=l,x[2]=c,x[6]=h,x[10]=u,x[14]=f,x[3]=d,x[7]=p,x[11]=m,x[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new o().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,i=1/Ri.setFromMatrixColumn(t,0).length(),r=1/Ri.setFromMatrixColumn(t,1).length(),s=1/Ri.setFromMatrixColumn(t,2).length();return e[0]=n[0]*i,e[1]=n[1]*i,e[2]=n[2]*i,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*s,e[9]=n[9]*s,e[10]=n[10]*s,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,i=t.y,r=t.z,s=Math.cos(n),a=Math.sin(n),l=Math.cos(i),c=Math.sin(i),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let f=s*h,d=s*u,p=a*h,m=a*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=d+p*c,e[5]=f-m*c,e[9]=-a*l,e[2]=m-f*c,e[6]=p+d*c,e[10]=s*l}else if(t.order==="YXZ"){let f=l*h,d=l*u,p=c*h,m=c*u;e[0]=f+m*a,e[4]=p*a-d,e[8]=s*c,e[1]=s*u,e[5]=s*h,e[9]=-a,e[2]=d*a-p,e[6]=m+f*a,e[10]=s*l}else if(t.order==="ZXY"){let f=l*h,d=l*u,p=c*h,m=c*u;e[0]=f-m*a,e[4]=-s*u,e[8]=p+d*a,e[1]=d+p*a,e[5]=s*h,e[9]=m-f*a,e[2]=-s*c,e[6]=a,e[10]=s*l}else if(t.order==="ZYX"){let f=s*h,d=s*u,p=a*h,m=a*u;e[0]=l*h,e[4]=p*c-d,e[8]=f*c+m,e[1]=l*u,e[5]=m*c+f,e[9]=d*c-p,e[2]=-c,e[6]=a*l,e[10]=s*l}else if(t.order==="YZX"){let f=s*l,d=s*c,p=a*l,m=a*c;e[0]=l*h,e[4]=m-f*u,e[8]=p*u+d,e[1]=u,e[5]=s*h,e[9]=-a*h,e[2]=-c*h,e[6]=d*u+p,e[10]=f-m*u}else if(t.order==="XZY"){let f=s*l,d=s*c,p=a*l,m=a*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=f*u+m,e[5]=s*h,e[9]=d*u-p,e[2]=p*u-d,e[6]=a*h,e[10]=m*u+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Ih,t,Ph)}lookAt(t,e,n){let i=this.elements;return Te.subVectors(t,e),Te.lengthSq()===0&&(Te.z=1),Te.normalize(),Rn.crossVectors(n,Te),Rn.lengthSq()===0&&(Math.abs(n.z)===1?Te.x+=1e-4:Te.z+=1e-4,Te.normalize(),Rn.crossVectors(n,Te)),Rn.normalize(),rs.crossVectors(Te,Rn),i[0]=Rn.x,i[4]=rs.x,i[8]=Te.x,i[1]=Rn.y,i[5]=rs.y,i[9]=Te.y,i[2]=Rn.z,i[6]=rs.z,i[10]=Te.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,r=this.elements,s=n[0],a=n[4],l=n[8],c=n[12],h=n[1],u=n[5],f=n[9],d=n[13],p=n[2],m=n[6],g=n[10],x=n[14],_=n[3],y=n[7],v=n[11],T=n[15],C=i[0],U=i[4],D=i[8],V=i[12],G=i[1],J=i[5],mt=i[9],ct=i[13],At=i[2],bt=i[6],P=i[10],et=i[14],Ht=i[3],gt=i[7],yt=i[11],st=i[15];return r[0]=s*C+a*G+l*At+c*Ht,r[4]=s*U+a*J+l*bt+c*gt,r[8]=s*D+a*mt+l*P+c*yt,r[12]=s*V+a*ct+l*et+c*st,r[1]=h*C+u*G+f*At+d*Ht,r[5]=h*U+u*J+f*bt+d*gt,r[9]=h*D+u*mt+f*P+d*yt,r[13]=h*V+u*ct+f*et+d*st,r[2]=p*C+m*G+g*At+x*Ht,r[6]=p*U+m*J+g*bt+x*gt,r[10]=p*D+m*mt+g*P+x*yt,r[14]=p*V+m*ct+g*et+x*st,r[3]=_*C+y*G+v*At+T*Ht,r[7]=_*U+y*J+v*bt+T*gt,r[11]=_*D+y*mt+v*P+T*yt,r[15]=_*V+y*ct+v*et+T*st,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],i=t[8],r=t[12],s=t[1],a=t[5],l=t[9],c=t[13],h=t[2],u=t[6],f=t[10],d=t[14],p=t[3],m=t[7],g=t[11],x=t[15];return p*(+r*l*u-i*c*u-r*a*f+n*c*f+i*a*d-n*l*d)+m*(+e*l*d-e*c*f+r*s*f-i*s*d+i*c*h-r*l*h)+g*(+e*c*u-e*a*d-r*s*u+n*s*d+r*a*h-n*c*h)+x*(-i*a*h-e*l*u+e*a*f+i*s*u-n*s*f+n*l*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let i=this.elements;return t.isVector3?(i[12]=t.x,i[13]=t.y,i[14]=t.z):(i[12]=t,i[13]=e,i[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],s=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=t[9],f=t[10],d=t[11],p=t[12],m=t[13],g=t[14],x=t[15],_=u*g*c-m*f*c+m*l*d-a*g*d-u*l*x+a*f*x,y=p*f*c-h*g*c-p*l*d+s*g*d+h*l*x-s*f*x,v=h*m*c-p*u*c+p*a*d-s*m*d-h*a*x+s*u*x,T=p*u*l-h*m*l-p*a*f+s*m*f+h*a*g-s*u*g,C=e*_+n*y+i*v+r*T;if(C===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let U=1/C;return t[0]=_*U,t[1]=(m*f*r-u*g*r-m*i*d+n*g*d+u*i*x-n*f*x)*U,t[2]=(a*g*r-m*l*r+m*i*c-n*g*c-a*i*x+n*l*x)*U,t[3]=(u*l*r-a*f*r-u*i*c+n*f*c+a*i*d-n*l*d)*U,t[4]=y*U,t[5]=(h*g*r-p*f*r+p*i*d-e*g*d-h*i*x+e*f*x)*U,t[6]=(p*l*r-s*g*r-p*i*c+e*g*c+s*i*x-e*l*x)*U,t[7]=(s*f*r-h*l*r+h*i*c-e*f*c-s*i*d+e*l*d)*U,t[8]=v*U,t[9]=(p*u*r-h*m*r-p*n*d+e*m*d+h*n*x-e*u*x)*U,t[10]=(s*m*r-p*a*r+p*n*c-e*m*c-s*n*x+e*a*x)*U,t[11]=(h*a*r-s*u*r-h*n*c+e*u*c+s*n*d-e*a*d)*U,t[12]=T*U,t[13]=(h*m*i-p*u*i+p*n*f-e*m*f-h*n*g+e*u*g)*U,t[14]=(p*a*i-s*m*i-p*n*l+e*m*l+s*n*g-e*a*g)*U,t[15]=(s*u*i-h*a*i+h*n*l-e*u*l-s*n*f+e*a*f)*U,this}scale(t){let e=this.elements,n=t.x,i=t.y,r=t.z;return e[0]*=n,e[4]*=i,e[8]*=r,e[1]*=n,e[5]*=i,e[9]*=r,e[2]*=n,e[6]*=i,e[10]*=r,e[3]*=n,e[7]*=i,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],i=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,i))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),i=Math.sin(e),r=1-n,s=t.x,a=t.y,l=t.z,c=r*s,h=r*a;return this.set(c*s+n,c*a-i*l,c*l+i*a,0,c*a+i*l,h*a+n,h*l-i*s,0,c*l-i*a,h*l+i*s,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,i,r,s){return this.set(1,n,r,0,t,1,s,0,e,i,1,0,0,0,0,1),this}compose(t,e,n){let i=this.elements,r=e._x,s=e._y,a=e._z,l=e._w,c=r+r,h=s+s,u=a+a,f=r*c,d=r*h,p=r*u,m=s*h,g=s*u,x=a*u,_=l*c,y=l*h,v=l*u,T=n.x,C=n.y,U=n.z;return i[0]=(1-(m+x))*T,i[1]=(d+v)*T,i[2]=(p-y)*T,i[3]=0,i[4]=(d-v)*C,i[5]=(1-(f+x))*C,i[6]=(g+_)*C,i[7]=0,i[8]=(p+y)*U,i[9]=(g-_)*U,i[10]=(1-(f+m))*U,i[11]=0,i[12]=t.x,i[13]=t.y,i[14]=t.z,i[15]=1,this}decompose(t,e,n){let i=this.elements,r=Ri.set(i[0],i[1],i[2]).length(),s=Ri.set(i[4],i[5],i[6]).length(),a=Ri.set(i[8],i[9],i[10]).length();this.determinant()<0&&(r=-r),t.x=i[12],t.y=i[13],t.z=i[14],ke.copy(this);let c=1/r,h=1/s,u=1/a;return ke.elements[0]*=c,ke.elements[1]*=c,ke.elements[2]*=c,ke.elements[4]*=h,ke.elements[5]*=h,ke.elements[6]*=h,ke.elements[8]*=u,ke.elements[9]*=u,ke.elements[10]*=u,e.setFromRotationMatrix(ke),n.x=r,n.y=s,n.z=a,this}makePerspective(t,e,n,i,r,s,a=Pn,l=!1){let c=this.elements,h=2*r/(e-t),u=2*r/(n-i),f=(e+t)/(e-t),d=(n+i)/(n-i),p,m;if(l)p=r/(s-r),m=s*r/(s-r);else if(a===Pn)p=-(s+r)/(s-r),m=-2*s*r/(s-r);else if(a===Is)p=-s/(s-r),m=-s*r/(s-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=u,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,i,r,s,a=Pn,l=!1){let c=this.elements,h=2/(e-t),u=2/(n-i),f=-(e+t)/(e-t),d=-(n+i)/(n-i),p,m;if(l)p=1/(s-r),m=s/(s-r);else if(a===Pn)p=-2/(s-r),m=-(s+r)/(s-r);else if(a===Is)p=-1/(s-r),m=-r/(s-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=u,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<16;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},Ri=new b,ke=new Ft,Ih=new b(0,0,0),Ph=new b(1,1,1),Rn=new b,rs=new b,Te=new b,Ml=new Ft,Sl=new gn,xn=class o{constructor(t=0,e=0,n=0,i=o.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=i}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,i=this._order){return this._x=t,this._y=e,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let i=t.elements,r=i[0],s=i[4],a=i[8],l=i[1],c=i[5],h=i[9],u=i[2],f=i[6],d=i[10];switch(e){case"XYZ":this._y=Math.asin(ot(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-s,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ot(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(ot(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-s,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-ot(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-s,c));break;case"YZX":this._z=Math.asin(ot(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-ot(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Ml.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Ml,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Sl.setFromEuler(this),this.setFromQuaternion(Sl,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};xn.DEFAULT_ORDER="XYZ";var Ds=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Lh=0,Tl=new b,Ci=new gn,cn=new Ft,ss=new b,rr=new b,Dh=new b,Uh=new gn,wl=new b(1,0,0),Al=new b(0,1,0),El=new b(0,0,1),Rl={type:"added"},Nh={type:"removed"},Ii={type:"childadded",child:null},Uo={type:"childremoved",child:null},_e=class o extends oi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Lh++}),this.uuid=pn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=o.DEFAULT_UP.clone();let t=new b,e=new xn,n=new gn,i=new b(1,1,1);function r(){n.setFromEuler(e,!1)}function s(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(s),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new Ft},normalMatrix:{value:new nt}}),this.matrix=new Ft,this.matrixWorld=new Ft,this.matrixAutoUpdate=o.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=o.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ds,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Ci.setFromAxisAngle(t,e),this.quaternion.multiply(Ci),this}rotateOnWorldAxis(t,e){return Ci.setFromAxisAngle(t,e),this.quaternion.premultiply(Ci),this}rotateX(t){return this.rotateOnAxis(wl,t)}rotateY(t){return this.rotateOnAxis(Al,t)}rotateZ(t){return this.rotateOnAxis(El,t)}translateOnAxis(t,e){return Tl.copy(t).applyQuaternion(this.quaternion),this.position.add(Tl.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(wl,t)}translateY(t){return this.translateOnAxis(Al,t)}translateZ(t){return this.translateOnAxis(El,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(cn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?ss.copy(t):ss.set(t,e,n);let i=this.parent;this.updateWorldMatrix(!0,!1),rr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?cn.lookAt(rr,ss,this.up):cn.lookAt(ss,rr,this.up),this.quaternion.setFromRotationMatrix(cn),i&&(cn.extractRotation(i.matrixWorld),Ci.setFromRotationMatrix(cn),this.quaternion.premultiply(Ci.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Rl),Ii.child=t,this.dispatchEvent(Ii),Ii.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Nh),Uo.child=t,this.dispatchEvent(Uo),Uo.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),cn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),cn.multiply(t.parent.matrixWorld)),t.applyMatrix4(cn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Rl),Ii.child=t,this.dispatchEvent(Ii),Ii.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,i=this.children.length;n<i;n++){let s=this.children[n].getObjectByProperty(t,e);if(s!==void 0)return s}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let i=this.children;for(let r=0,s=i.length;r<s;r++)i[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(rr,t,Dh),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(rr,Uh,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let i=this.children;for(let r=0,s=i.length;r<s;r++)i[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(a=>({...a})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(t),i.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));i.material=a}else i.material=r(t.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];i.animations.push(r(t.animations,l))}}if(e){let a=s(t.geometries),l=s(t.materials),c=s(t.textures),h=s(t.images),u=s(t.shapes),f=s(t.skeletons),d=s(t.animations),p=s(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),p.length>0&&(n.nodes=p)}return n.object=i,n;function s(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let i=t.children[n];this.add(i.clone())}return this}};_e.DEFAULT_UP=new b(0,1,0);_e.DEFAULT_MATRIX_AUTO_UPDATE=!0;_e.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Ve=new b,hn=new b,No=new b,un=new b,Pi=new b,Li=new b,Cl=new b,Fo=new b,Bo=new b,Oo=new b,zo=new Ae,ko=new Ae,Vo=new Ae,dn=class o{constructor(t=new b,e=new b,n=new b){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,i){i.subVectors(n,e),Ve.subVectors(t,e),i.cross(Ve);let r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(t,e,n,i,r){Ve.subVectors(i,e),hn.subVectors(n,e),No.subVectors(t,e);let s=Ve.dot(Ve),a=Ve.dot(hn),l=Ve.dot(No),c=hn.dot(hn),h=hn.dot(No),u=s*c-a*a;if(u===0)return r.set(0,0,0),null;let f=1/u,d=(c*l-a*h)*f,p=(s*h-a*l)*f;return r.set(1-d-p,p,d)}static containsPoint(t,e,n,i){return this.getBarycoord(t,e,n,i,un)===null?!1:un.x>=0&&un.y>=0&&un.x+un.y<=1}static getInterpolation(t,e,n,i,r,s,a,l){return this.getBarycoord(t,e,n,i,un)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,un.x),l.addScaledVector(s,un.y),l.addScaledVector(a,un.z),l)}static getInterpolatedAttribute(t,e,n,i,r,s){return zo.setScalar(0),ko.setScalar(0),Vo.setScalar(0),zo.fromBufferAttribute(t,e),ko.fromBufferAttribute(t,n),Vo.fromBufferAttribute(t,i),s.setScalar(0),s.addScaledVector(zo,r.x),s.addScaledVector(ko,r.y),s.addScaledVector(Vo,r.z),s}static isFrontFacing(t,e,n,i){return Ve.subVectors(n,e),hn.subVectors(t,e),Ve.cross(hn).dot(i)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,i){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[i]),this}setFromAttributeAndIndices(t,e,n,i){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,i),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Ve.subVectors(this.c,this.b),hn.subVectors(this.a,this.b),Ve.cross(hn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return o.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return o.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,i,r){return o.getInterpolation(t,this.a,this.b,this.c,e,n,i,r)}containsPoint(t){return o.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return o.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,i=this.b,r=this.c,s,a;Pi.subVectors(i,n),Li.subVectors(r,n),Fo.subVectors(t,n);let l=Pi.dot(Fo),c=Li.dot(Fo);if(l<=0&&c<=0)return e.copy(n);Bo.subVectors(t,i);let h=Pi.dot(Bo),u=Li.dot(Bo);if(h>=0&&u<=h)return e.copy(i);let f=l*u-h*c;if(f<=0&&l>=0&&h<=0)return s=l/(l-h),e.copy(n).addScaledVector(Pi,s);Oo.subVectors(t,r);let d=Pi.dot(Oo),p=Li.dot(Oo);if(p>=0&&d<=p)return e.copy(r);let m=d*c-l*p;if(m<=0&&c>=0&&p<=0)return a=c/(c-p),e.copy(n).addScaledVector(Li,a);let g=h*p-d*u;if(g<=0&&u-h>=0&&d-p>=0)return Cl.subVectors(r,i),a=(u-h)/(u-h+(d-p)),e.copy(i).addScaledVector(Cl,a);let x=1/(g+m+f);return s=m*x,a=f*x,e.copy(n).addScaledVector(Pi,s).addScaledVector(Li,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Kl={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Cn={h:0,s:0,l:0},os={h:0,s:0,l:0};function Go(o,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?o+(t-o)*6*e:e<1/2?t:e<2/3?o+(t-o)*6*(2/3-e):o}var xt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let i=t;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=xe){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,De.colorSpaceToWorking(this,e),this}setRGB(t,e,n,i=De.workingColorSpace){return this.r=t,this.g=e,this.b=n,De.colorSpaceToWorking(this,i),this}setHSL(t,e,n,i=De.workingColorSpace){if(t=wh(t,1),e=ot(e,0,1),n=ot(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,s=2*n-r;this.r=Go(s,r,t+1/3),this.g=Go(s,r,t),this.b=Go(s,r,t-1/3)}return De.colorSpaceToWorking(this,i),this}setStyle(t,e=xe){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,s=i[1],a=i[2];switch(s){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=i[1],s=r.length;if(s===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(s===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=xe){let n=Kl[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=mn(t.r),this.g=mn(t.g),this.b=mn(t.b),this}copyLinearToSRGB(t){return this.r=Oi(t.r),this.g=Oi(t.g),this.b=Oi(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=xe){return De.workingToColorSpace(oe.copy(this),t),Math.round(ot(oe.r*255,0,255))*65536+Math.round(ot(oe.g*255,0,255))*256+Math.round(ot(oe.b*255,0,255))}getHexString(t=xe){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=De.workingColorSpace){De.workingToColorSpace(oe.copy(this),e);let n=oe.r,i=oe.g,r=oe.b,s=Math.max(n,i,r),a=Math.min(n,i,r),l,c,h=(a+s)/2;if(a===s)l=0,c=0;else{let u=s-a;switch(c=h<=.5?u/(s+a):u/(2-s-a),s){case n:l=(i-r)/u+(i<r?6:0);break;case i:l=(r-n)/u+2;break;case r:l=(n-i)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=De.workingColorSpace){return De.workingToColorSpace(oe.copy(this),e),t.r=oe.r,t.g=oe.g,t.b=oe.b,t}getStyle(t=xe){De.workingToColorSpace(oe.copy(this),t);let e=oe.r,n=oe.g,i=oe.b;return t!==xe?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(t,e,n){return this.getHSL(Cn),this.setHSL(Cn.h+t,Cn.s+e,Cn.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Cn),t.getHSL(os);let n=To(Cn.h,os.h,e),i=To(Cn.s,os.s,e),r=To(Cn.l,os.l,e);return this.setHSL(n,i,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,i=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*i,this.g=r[1]*e+r[4]*n+r[7]*i,this.b=r[2]*e+r[5]*n+r[8]*i,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},oe=new xt;xt.NAMES=Kl;var Fh=0,Un=class extends oi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Fh++}),this.uuid=pn(),this.name="",this.type="Material",this.blending=pr,this.side=Es,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Qo,this.blendDst=ta,this.blendEquation=Ko,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new xt(0,0,0),this.blendAlpha=0,this.depthFunc=mr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=aa,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ri,this.stencilZFail=ri,this.stencilZPass=ri,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let i=this[e];if(i===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==pr&&(n.blending=this.blending),this.side!==Es&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Qo&&(n.blendSrc=this.blendSrc),this.blendDst!==ta&&(n.blendDst=this.blendDst),this.blendEquation!==Ko&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==mr&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==aa&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==ri&&(n.stencilFail=this.stencilFail),this.stencilZFail!==ri&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==ri&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){let s=[];for(let a in r){let l=r[a];delete l.metadata,s.push(l)}return s}if(e){let r=i(t.textures),s=i(t.images);r.length>0&&(n.textures=r),s.length>0&&(n.images=s)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let i=e.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},Je=class extends Un{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new xt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new xn,this.combine=Aa,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var qt=new b,as=new F,Bh=0,Et=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Bh++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Cs,this.updateRanges=[],this.gpuType=Zl,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[t+i]=e.array[n+i];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)as.fromBufferAttribute(this,e),as.applyMatrix3(t),this.setXY(e,as.x,as.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)qt.fromBufferAttribute(this,e),qt.applyMatrix3(t),this.setXYZ(e,qt.x,qt.y,qt.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)qt.fromBufferAttribute(this,e),qt.applyMatrix4(t),this.setXYZ(e,qt.x,qt.y,qt.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)qt.fromBufferAttribute(this,e),qt.applyNormalMatrix(t),this.setXYZ(e,qt.x,qt.y,qt.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)qt.fromBufferAttribute(this,e),qt.transformDirection(t),this.setXYZ(e,qt.x,qt.y,qt.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=Ye(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Rt(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Ye(e,this.array)),e}setX(t,e){return this.normalized&&(e=Rt(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Ye(e,this.array)),e}setY(t,e){return this.normalized&&(e=Rt(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Ye(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Rt(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Ye(e,this.array)),e}setW(t,e){return this.normalized&&(e=Rt(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=Rt(e,this.array),n=Rt(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,i){return t*=this.itemSize,this.normalized&&(e=Rt(e,this.array),n=Rt(n,this.array),i=Rt(i,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this}setXYZW(t,e,n,i,r){return t*=this.itemSize,this.normalized&&(e=Rt(e,this.array),n=Rt(n,this.array),i=Rt(i,this.array),r=Rt(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Cs&&(t.usage=this.usage),t}};var Us=class extends Et{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Ns=class extends Et{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var j=class extends Et{constructor(t,e,n){super(new Float32Array(t),e,n)}},Oh=0,Le=new Ft,Ho=new _e,Di=new b,we=new Ln,sr=new Ln,Kt=new b,ht=class o extends oi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Oh++}),this.uuid=pn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(jl(t)?Ns:Us)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new nt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(t),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Le.makeRotationFromQuaternion(t),this.applyMatrix4(Le),this}rotateX(t){return Le.makeRotationX(t),this.applyMatrix4(Le),this}rotateY(t){return Le.makeRotationY(t),this.applyMatrix4(Le),this}rotateZ(t){return Le.makeRotationZ(t),this.applyMatrix4(Le),this}translate(t,e,n){return Le.makeTranslation(t,e,n),this.applyMatrix4(Le),this}scale(t,e,n){return Le.makeScale(t,e,n),this.applyMatrix4(Le),this}lookAt(t){return Ho.lookAt(t),Ho.updateMatrix(),this.applyMatrix4(Ho.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Di).negate(),this.translate(Di.x,Di.y,Di.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let i=0,r=t.length;i<r;i++){let s=t[i];n.push(s.x,s.y,s.z||0)}this.setAttribute("position",new j(n,3))}else{let n=Math.min(t.length,e.count);for(let i=0;i<n;i++){let r=t[i];e.setXYZ(i,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ln);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new b(-1/0,-1/0,-1/0),new b(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,i=e.length;n<i;n++){let r=e[n];we.setFromBufferAttribute(r),this.morphTargetsRelative?(Kt.addVectors(this.boundingBox.min,we.min),this.boundingBox.expandByPoint(Kt),Kt.addVectors(this.boundingBox.max,we.max),this.boundingBox.expandByPoint(Kt)):(this.boundingBox.expandByPoint(we.min),this.boundingBox.expandByPoint(we.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Dn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new b,1/0);return}if(t){let n=this.boundingSphere.center;if(we.setFromBufferAttribute(t),e)for(let r=0,s=e.length;r<s;r++){let a=e[r];sr.setFromBufferAttribute(a),this.morphTargetsRelative?(Kt.addVectors(we.min,sr.min),we.expandByPoint(Kt),Kt.addVectors(we.max,sr.max),we.expandByPoint(Kt)):(we.expandByPoint(sr.min),we.expandByPoint(sr.max))}we.getCenter(n);let i=0;for(let r=0,s=t.count;r<s;r++)Kt.fromBufferAttribute(t,r),i=Math.max(i,n.distanceToSquared(Kt));if(e)for(let r=0,s=e.length;r<s;r++){let a=e[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)Kt.fromBufferAttribute(a,c),l&&(Di.fromBufferAttribute(t,c),Kt.add(Di)),i=Math.max(i,n.distanceToSquared(Kt))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,i=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Et(new Float32Array(4*n.count),4));let s=this.getAttribute("tangent"),a=[],l=[];for(let D=0;D<n.count;D++)a[D]=new b,l[D]=new b;let c=new b,h=new b,u=new b,f=new F,d=new F,p=new F,m=new b,g=new b;function x(D,V,G){c.fromBufferAttribute(n,D),h.fromBufferAttribute(n,V),u.fromBufferAttribute(n,G),f.fromBufferAttribute(r,D),d.fromBufferAttribute(r,V),p.fromBufferAttribute(r,G),h.sub(c),u.sub(c),d.sub(f),p.sub(f);let J=1/(d.x*p.y-p.x*d.y);isFinite(J)&&(m.copy(h).multiplyScalar(p.y).addScaledVector(u,-d.y).multiplyScalar(J),g.copy(u).multiplyScalar(d.x).addScaledVector(h,-p.x).multiplyScalar(J),a[D].add(m),a[V].add(m),a[G].add(m),l[D].add(g),l[V].add(g),l[G].add(g))}let _=this.groups;_.length===0&&(_=[{start:0,count:t.count}]);for(let D=0,V=_.length;D<V;++D){let G=_[D],J=G.start,mt=G.count;for(let ct=J,At=J+mt;ct<At;ct+=3)x(t.getX(ct+0),t.getX(ct+1),t.getX(ct+2))}let y=new b,v=new b,T=new b,C=new b;function U(D){T.fromBufferAttribute(i,D),C.copy(T);let V=a[D];y.copy(V),y.sub(T.multiplyScalar(T.dot(V))).normalize(),v.crossVectors(C,V);let J=v.dot(l[D])<0?-1:1;s.setXYZW(D,y.x,y.y,y.z,J)}for(let D=0,V=_.length;D<V;++D){let G=_[D],J=G.start,mt=G.count;for(let ct=J,At=J+mt;ct<At;ct+=3)U(t.getX(ct+0)),U(t.getX(ct+1)),U(t.getX(ct+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Et(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);let i=new b,r=new b,s=new b,a=new b,l=new b,c=new b,h=new b,u=new b;if(t)for(let f=0,d=t.count;f<d;f+=3){let p=t.getX(f+0),m=t.getX(f+1),g=t.getX(f+2);i.fromBufferAttribute(e,p),r.fromBufferAttribute(e,m),s.fromBufferAttribute(e,g),h.subVectors(s,r),u.subVectors(i,r),h.cross(u),a.fromBufferAttribute(n,p),l.fromBufferAttribute(n,m),c.fromBufferAttribute(n,g),a.add(h),l.add(h),c.add(h),n.setXYZ(p,a.x,a.y,a.z),n.setXYZ(m,l.x,l.y,l.z),n.setXYZ(g,c.x,c.y,c.z)}else for(let f=0,d=e.count;f<d;f+=3)i.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),s.fromBufferAttribute(e,f+2),h.subVectors(s,r),u.subVectors(i,r),h.cross(u),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Kt.fromBufferAttribute(t,e),Kt.normalize(),t.setXYZ(e,Kt.x,Kt.y,Kt.z)}toNonIndexed(){function t(a,l){let c=a.array,h=a.itemSize,u=a.normalized,f=new c.constructor(l.length*h),d=0,p=0;for(let m=0,g=l.length;m<g;m++){a.isInterleavedBufferAttribute?d=l[m]*a.data.stride+a.offset:d=l[m]*h;for(let x=0;x<h;x++)f[p++]=c[d++]}return new Et(f,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new o,n=this.index.array,i=this.attributes;for(let a in i){let l=i[a],c=t(l,n);e.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,u=c.length;h<u;h++){let f=c[h],d=t(f,n);l.push(d)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let s=this.groups;for(let a=0,l=s.length;a<l;a++){let c=s[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let i={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,f=c.length;u<f;u++){let d=c[u];h.push(d.toJSON(t.data))}h.length>0&&(i[l]=h,r=!0)}r&&(t.data.morphAttributes=i,t.data.morphTargetsRelative=this.morphTargetsRelative);let s=this.groups;s.length>0&&(t.data.groups=JSON.parse(JSON.stringify(s)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let i=t.attributes;for(let c in i){let h=i[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],u=r[c];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let s=t.groups;for(let c=0,h=s.length;c<h;c++){let u=s[c];this.addGroup(u.start,u.count,u.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Il=new Ft,ni=new xr,ls=new Dn,Pl=new b,cs=new b,hs=new b,us=new b,Wo=new b,fs=new b,Ll=new b,ds=new b,_r=class extends _e{constructor(t=new ht,e=new Je){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,s=i.length;r<s;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let n=this.geometry,i=n.attributes.position,r=n.morphAttributes.position,s=n.morphTargetsRelative;e.fromBufferAttribute(i,t);let a=this.morphTargetInfluences;if(r&&a){fs.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=a[l],u=r[l];h!==0&&(Wo.fromBufferAttribute(u,t),s?fs.addScaledVector(Wo,h):fs.addScaledVector(Wo.sub(e),h))}e.add(fs)}return e}raycast(t,e){let n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ls.copy(n.boundingSphere),ls.applyMatrix4(r),ni.copy(t.ray).recast(t.near),!(ls.containsPoint(ni.origin)===!1&&(ni.intersectSphere(ls,Pl)===null||ni.origin.distanceToSquared(Pl)>(t.far-t.near)**2))&&(Il.copy(r).invert(),ni.copy(t.ray).applyMatrix4(Il),!(n.boundingBox!==null&&ni.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,ni)))}_computeIntersections(t,e,n){let i,r=this.geometry,s=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(s))for(let p=0,m=f.length;p<m;p++){let g=f[p],x=s[g.materialIndex],_=Math.max(g.start,d.start),y=Math.min(a.count,Math.min(g.start+g.count,d.start+d.count));for(let v=_,T=y;v<T;v+=3){let C=a.getX(v),U=a.getX(v+1),D=a.getX(v+2);i=ps(this,x,t,n,c,h,u,C,U,D),i&&(i.faceIndex=Math.floor(v/3),i.face.materialIndex=g.materialIndex,e.push(i))}}else{let p=Math.max(0,d.start),m=Math.min(a.count,d.start+d.count);for(let g=p,x=m;g<x;g+=3){let _=a.getX(g),y=a.getX(g+1),v=a.getX(g+2);i=ps(this,s,t,n,c,h,u,_,y,v),i&&(i.faceIndex=Math.floor(g/3),e.push(i))}}else if(l!==void 0)if(Array.isArray(s))for(let p=0,m=f.length;p<m;p++){let g=f[p],x=s[g.materialIndex],_=Math.max(g.start,d.start),y=Math.min(l.count,Math.min(g.start+g.count,d.start+d.count));for(let v=_,T=y;v<T;v+=3){let C=v,U=v+1,D=v+2;i=ps(this,x,t,n,c,h,u,C,U,D),i&&(i.faceIndex=Math.floor(v/3),i.face.materialIndex=g.materialIndex,e.push(i))}}else{let p=Math.max(0,d.start),m=Math.min(l.count,d.start+d.count);for(let g=p,x=m;g<x;g+=3){let _=g,y=g+1,v=g+2;i=ps(this,s,t,n,c,h,u,_,y,v),i&&(i.faceIndex=Math.floor(g/3),e.push(i))}}}};function zh(o,t,e,n,i,r,s,a){let l;if(t.side===_a?l=n.intersectTriangle(s,r,i,!0,a):l=n.intersectTriangle(i,r,s,t.side===Es,a),l===null)return null;ds.copy(a),ds.applyMatrix4(o.matrixWorld);let c=e.ray.origin.distanceTo(ds);return c<e.near||c>e.far?null:{distance:c,point:ds.clone(),object:o}}function ps(o,t,e,n,i,r,s,a,l,c){o.getVertexPosition(a,cs),o.getVertexPosition(l,hs),o.getVertexPosition(c,us);let h=zh(o,t,e,n,cs,hs,us,Ll);if(h){let u=new b;dn.getBarycoord(Ll,cs,hs,us,u),i&&(h.uv=dn.getInterpolatedAttribute(i,a,l,c,u,new F)),r&&(h.uv1=dn.getInterpolatedAttribute(r,a,l,c,u,new F)),s&&(h.normal=dn.getInterpolatedAttribute(s,a,l,c,u,new b),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let f={a,b:l,c,normal:new b,materialIndex:0};dn.getNormal(cs,hs,us,f.normal),h.face=f,h.barycoord=u}return h}var ai=class o extends ht{constructor(t=1,e=1,n=1,i=1,r=1,s=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:i,heightSegments:r,depthSegments:s};let a=this;i=Math.floor(i),r=Math.floor(r),s=Math.floor(s);let l=[],c=[],h=[],u=[],f=0,d=0;p("z","y","x",-1,-1,n,e,t,s,r,0),p("z","y","x",1,-1,n,e,-t,s,r,1),p("x","z","y",1,1,t,n,e,i,s,2),p("x","z","y",1,-1,t,n,-e,i,s,3),p("x","y","z",1,-1,t,e,n,i,r,4),p("x","y","z",-1,-1,t,e,-n,i,r,5),this.setIndex(l),this.setAttribute("position",new j(c,3)),this.setAttribute("normal",new j(h,3)),this.setAttribute("uv",new j(u,2));function p(m,g,x,_,y,v,T,C,U,D,V){let G=v/U,J=T/D,mt=v/2,ct=T/2,At=C/2,bt=U+1,P=D+1,et=0,Ht=0,gt=new b;for(let yt=0;yt<P;yt++){let st=yt*J-ct;for(let Wt=0;Wt<bt;Wt++){let ge=Wt*G-mt;gt[m]=ge*_,gt[g]=st*y,gt[x]=At,c.push(gt.x,gt.y,gt.z),gt[m]=0,gt[g]=0,gt[x]=C>0?1:-1,h.push(gt.x,gt.y,gt.z),u.push(Wt/U),u.push(1-yt/D),et+=1}}for(let yt=0;yt<D;yt++)for(let st=0;st<U;st++){let Wt=f+st+bt*yt,ge=f+st+bt*(yt+1),Tn=f+(st+1)+bt*(yt+1),Kn=f+(st+1)+bt*yt;l.push(Wt,ge,Kn),l.push(ge,Tn,Kn),Ht+=6}a.addGroup(d,Ht,V),d+=Ht,f+=et}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new o(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function Ia(o){let t={};for(let e in o){t[e]={};for(let n in o[e]){let i=o[e][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=i.clone():Array.isArray(i)?t[e][n]=i.slice():t[e][n]=i}}return t}function pe(o){let t={};for(let e=0;e<o.length;e++){let n=Ia(o[e]);for(let i in n)t[i]=n[i]}return t}function kh(o){let t=[];for(let e=0;e<o.length;e++)t.push(o[e].clone());return t}var Vh=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Gh=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,zi=class extends Un{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Vh,this.fragmentShader=Gh,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Ia(t.uniforms),this.uniformsGroups=kh(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let i in this.uniforms){let s=this.uniforms[i].value;s&&s.isTexture?e.uniforms[i]={type:"t",value:s.toJSON(t).uuid}:s&&s.isColor?e.uniforms[i]={type:"c",value:s.getHex()}:s&&s.isVector2?e.uniforms[i]={type:"v2",value:s.toArray()}:s&&s.isVector3?e.uniforms[i]={type:"v3",value:s.toArray()}:s&&s.isVector4?e.uniforms[i]={type:"v4",value:s.toArray()}:s&&s.isMatrix3?e.uniforms[i]={type:"m3",value:s.toArray()}:s&&s.isMatrix4?e.uniforms[i]={type:"m4",value:s.toArray()}:e.uniforms[i]={value:s}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},Fs=class extends _e{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ft,this.projectionMatrix=new Ft,this.projectionMatrixInverse=new Ft,this.coordinateSystem=Pn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},In=new b,Dl=new F,Ul=new F,ki=class extends Fs{constructor(t=50,e=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=la*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(So*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return la*2*Math.atan(Math.tan(So*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){In.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(In.x,In.y).multiplyScalar(-t/In.z),In.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(In.x,In.y).multiplyScalar(-t/In.z)}getViewSize(t,e){return this.getViewBounds(t,Dl,Ul),e.subVectors(Ul,Dl)}setViewOffset(t,e,n,i,r,s){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=s,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(So*.5*this.fov)/this.zoom,n=2*e,i=this.aspect*n,r=-.5*i,s=this.view;if(this.view!==null&&this.view.enabled){let l=s.fullWidth,c=s.fullHeight;r+=s.offsetX*i/l,e-=s.offsetY*n/c,i*=s.width/l,n*=s.height/c}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var Ee=class extends _e{constructor(){super(),this.isGroup=!0,this.type="Group"}};var yr=class extends _e{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new xn,this.environmentIntensity=1,this.environmentRotation=new xn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}},vr=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Cs,this.updateRanges=[],this.version=0,this.uuid=pn()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let i=0,r=this.stride;i<r;i++)this.array[t+i]=e.array[n+i];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=pn()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=pn()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},fe=new b,Vi=class o{constructor(t,e,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=i}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)fe.fromBufferAttribute(this,e),fe.applyMatrix4(t),this.setXYZ(e,fe.x,fe.y,fe.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)fe.fromBufferAttribute(this,e),fe.applyNormalMatrix(t),this.setXYZ(e,fe.x,fe.y,fe.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)fe.fromBufferAttribute(this,e),fe.transformDirection(t),this.setXYZ(e,fe.x,fe.y,fe.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=Ye(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Rt(n,this.array)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=Rt(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=Rt(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=Rt(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=Rt(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=Ye(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=Ye(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=Ye(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=Ye(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=Rt(e,this.array),n=Rt(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=Rt(e,this.array),n=Rt(n,this.array),i=Rt(i,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=i,this}setXYZW(t,e,n,i,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=Rt(e,this.array),n=Rt(n,this.array),i=Rt(i,this.array),r=Rt(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=i,this.data.array[t+3]=r,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[i+r])}return new Et(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new o(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[i+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},Gi=class extends Un{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new xt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Ui,or=new b,Ni=new b,Fi=new b,Bi=new F,ar=new F,Ql=new Ft,ms=new b,lr=new b,gs=new b,Nl=new F,Xo=new F,Fl=new F,br=class extends _e{constructor(t=new Gi){if(super(),this.isSprite=!0,this.type="Sprite",Ui===void 0){Ui=new ht;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new vr(e,5);Ui.setIndex([0,1,2,0,2,3]),Ui.setAttribute("position",new Vi(n,3,0,!1)),Ui.setAttribute("uv",new Vi(n,2,3,!1))}this.geometry=Ui,this.material=t,this.center=new F(.5,.5),this.count=1}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Ni.setFromMatrixScale(this.matrixWorld),Ql.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Fi.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Ni.multiplyScalar(-Fi.z);let n=this.material.rotation,i,r;n!==0&&(r=Math.cos(n),i=Math.sin(n));let s=this.center;xs(ms.set(-.5,-.5,0),Fi,s,Ni,i,r),xs(lr.set(.5,-.5,0),Fi,s,Ni,i,r),xs(gs.set(.5,.5,0),Fi,s,Ni,i,r),Nl.set(0,0),Xo.set(1,0),Fl.set(1,1);let a=t.ray.intersectTriangle(ms,lr,gs,!1,or);if(a===null&&(xs(lr.set(-.5,.5,0),Fi,s,Ni,i,r),Xo.set(0,1),a=t.ray.intersectTriangle(ms,gs,lr,!1,or),a===null))return;let l=t.ray.origin.distanceTo(or);l<t.near||l>t.far||e.push({distance:l,point:or.clone(),uv:dn.getInterpolation(or,ms,lr,gs,Nl,Xo,Fl,new F),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}};function xs(o,t,e,n,i,r){Bi.subVectors(o,e).addScalar(.5).multiply(n),i!==void 0?(ar.x=r*Bi.x-i*Bi.y,ar.y=i*Bi.x+r*Bi.y):ar.copy(Bi),o.copy(t),o.x+=ar.x,o.y+=ar.y,o.applyMatrix4(Ql)}var qo=new b,Hh=new b,Wh=new nt,fn=class{constructor(t=new b(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,i){return this.normal.set(t,e,n),this.constant=i,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let i=qo.subVectors(n,e).cross(Hh.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(i,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(qo),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/i;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Wh.getNormalMatrix(t),i=this.coplanarPoint(qo).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},ii=new Dn,Xh=new F(.5,.5),_s=new b,Bs=class{constructor(t=new fn,e=new fn,n=new fn,i=new fn,r=new fn,s=new fn){this.planes=[t,e,n,i,r,s]}set(t,e,n,i,r,s){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(i),a[4].copy(r),a[5].copy(s),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Pn,n=!1){let i=this.planes,r=t.elements,s=r[0],a=r[1],l=r[2],c=r[3],h=r[4],u=r[5],f=r[6],d=r[7],p=r[8],m=r[9],g=r[10],x=r[11],_=r[12],y=r[13],v=r[14],T=r[15];if(i[0].setComponents(c-s,d-h,x-p,T-_).normalize(),i[1].setComponents(c+s,d+h,x+p,T+_).normalize(),i[2].setComponents(c+a,d+u,x+m,T+y).normalize(),i[3].setComponents(c-a,d-u,x-m,T-y).normalize(),n)i[4].setComponents(l,f,g,v).normalize(),i[5].setComponents(c-l,d-f,x-g,T-v).normalize();else if(i[4].setComponents(c-l,d-f,x-g,T-v).normalize(),e===Pn)i[5].setComponents(c+l,d+f,x+g,T+v).normalize();else if(e===Is)i[5].setComponents(l,f,g,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),ii.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),ii.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(ii)}intersectsSprite(t){ii.center.set(0,0,0);let e=Xh.distanceTo(t.center);return ii.radius=.7071067811865476+e,ii.applyMatrix4(t.matrixWorld),this.intersectsSphere(ii)}intersectsSphere(t){let e=this.planes,n=t.center,i=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let i=e[n];if(_s.x=i.normal.x>0?t.max.x:t.min.x,_s.y=i.normal.y>0?t.max.y:t.min.y,_s.z=i.normal.z>0?t.max.z:t.min.z,i.distanceToPoint(_s)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var li=class extends Un{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new xt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Bl=new Ft,ua=new xr,ys=new Dn,vs=new b,Hi=class extends _e{constructor(t=new ht,e=new li){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){let n=this.geometry,i=this.matrixWorld,r=t.params.Points.threshold,s=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ys.copy(n.boundingSphere),ys.applyMatrix4(i),ys.radius+=r,t.ray.intersectsSphere(ys)===!1)return;Bl.copy(i).invert(),ua.copy(t.ray).applyMatrix4(Bl);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=n.index,u=n.attributes.position;if(c!==null){let f=Math.max(0,s.start),d=Math.min(c.count,s.start+s.count);for(let p=f,m=d;p<m;p++){let g=c.getX(p);vs.fromBufferAttribute(u,g),Ol(vs,g,l,i,t,e,this)}}else{let f=Math.max(0,s.start),d=Math.min(u.count,s.start+s.count);for(let p=f,m=d;p<m;p++)vs.fromBufferAttribute(u,p),Ol(vs,p,l,i,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,s=i.length;r<s;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Ol(o,t,e,n,i,r,s){let a=ua.distanceSqToPoint(o);if(a<e){let l=new b;ua.closestPointToPoint(o,l),l.applyMatrix4(n);let c=i.ray.origin.distanceTo(l);if(c<i.near||c>i.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:s})}}var Mr=class extends ae{constructor(t,e,n,i,r,s,a,l,c){super(t,e,n,i,r,s,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var ci=class o extends ht{constructor(t=1,e=32,n=0,i=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:i},e=Math.max(3,e);let r=[],s=[],a=[],l=[],c=new b,h=new F;s.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let u=0,f=3;u<=e;u++,f+=3){let d=n+u/e*i;c.x=t*Math.cos(d),c.y=t*Math.sin(d),s.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(s[f]/t+1)/2,h.y=(s[f+1]/t+1)/2,l.push(h.x,h.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new j(s,3)),this.setAttribute("normal",new j(a,3)),this.setAttribute("uv",new j(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new o(t.radius,t.segments,t.thetaStart,t.thetaLength)}},Nn=class o extends ht{constructor(t=1,e=1,n=1,i=32,r=1,s=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:i,heightSegments:r,openEnded:s,thetaStart:a,thetaLength:l};let c=this;i=Math.floor(i),r=Math.floor(r);let h=[],u=[],f=[],d=[],p=0,m=[],g=n/2,x=0;_(),s===!1&&(t>0&&y(!0),e>0&&y(!1)),this.setIndex(h),this.setAttribute("position",new j(u,3)),this.setAttribute("normal",new j(f,3)),this.setAttribute("uv",new j(d,2));function _(){let v=new b,T=new b,C=0,U=(e-t)/n;for(let D=0;D<=r;D++){let V=[],G=D/r,J=G*(e-t)+t;for(let mt=0;mt<=i;mt++){let ct=mt/i,At=ct*l+a,bt=Math.sin(At),P=Math.cos(At);T.x=J*bt,T.y=-G*n+g,T.z=J*P,u.push(T.x,T.y,T.z),v.set(bt,U,P).normalize(),f.push(v.x,v.y,v.z),d.push(ct,1-G),V.push(p++)}m.push(V)}for(let D=0;D<i;D++)for(let V=0;V<r;V++){let G=m[V][D],J=m[V+1][D],mt=m[V+1][D+1],ct=m[V][D+1];(t>0||V!==0)&&(h.push(G,J,ct),C+=3),(e>0||V!==r-1)&&(h.push(J,mt,ct),C+=3)}c.addGroup(x,C,0),x+=C}function y(v){let T=p,C=new F,U=new b,D=0,V=v===!0?t:e,G=v===!0?1:-1;for(let mt=1;mt<=i;mt++)u.push(0,g*G,0),f.push(0,G,0),d.push(.5,.5),p++;let J=p;for(let mt=0;mt<=i;mt++){let At=mt/i*l+a,bt=Math.cos(At),P=Math.sin(At);U.x=V*P,U.y=g*G,U.z=V*bt,u.push(U.x,U.y,U.z),f.push(0,G,0),C.x=bt*.5+.5,C.y=P*.5*G+.5,d.push(C.x,C.y),p++}for(let mt=0;mt<i;mt++){let ct=T+mt,At=J+mt;v===!0?h.push(At,At+1,ct):h.push(At+1,At,ct),D+=3}c.addGroup(x,D,v===!0?1:2),x+=D}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new o(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var Re=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,i=this.getPoint(0),r=0;e.push(0);for(let s=1;s<=t;s++)n=this.getPoint(s/t),r+=n.distanceTo(i),e.push(r),i=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),i=0,r=n.length,s;e?s=e:s=t*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(i=Math.floor(a+(l-a)/2),c=n[i]-s,c<0)a=i+1;else if(c>0)l=i-1;else{l=i;break}if(i=l,n[i]===s)return i/(r-1);let h=n[i],f=n[i+1]-h,d=(s-h)/f;return(i+d)/(r-1)}getTangent(t,e){let i=t-1e-4,r=t+1e-4;i<0&&(i=0),r>1&&(r=1);let s=this.getPoint(i),a=this.getPoint(r),l=e||(s.isVector2?new F:new b);return l.copy(a).sub(s).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new b,i=[],r=[],s=[],a=new b,l=new Ft;for(let d=0;d<=t;d++){let p=d/t;i[d]=this.getTangentAt(p,new b)}r[0]=new b,s[0]=new b;let c=Number.MAX_VALUE,h=Math.abs(i[0].x),u=Math.abs(i[0].y),f=Math.abs(i[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),f<=c&&n.set(0,0,1),a.crossVectors(i[0],n).normalize(),r[0].crossVectors(i[0],a),s[0].crossVectors(i[0],r[0]);for(let d=1;d<=t;d++){if(r[d]=r[d-1].clone(),s[d]=s[d-1].clone(),a.crossVectors(i[d-1],i[d]),a.length()>Number.EPSILON){a.normalize();let p=Math.acos(ot(i[d-1].dot(i[d]),-1,1));r[d].applyMatrix4(l.makeRotationAxis(a,p))}s[d].crossVectors(i[d],r[d])}if(e===!0){let d=Math.acos(ot(r[0].dot(r[t]),-1,1));d/=t,i[0].dot(a.crossVectors(r[0],r[t]))>0&&(d=-d);for(let p=1;p<=t;p++)r[p].applyMatrix4(l.makeRotationAxis(i[p],d*p)),s[p].crossVectors(i[p],r[p])}return{tangents:i,normals:r,binormals:s}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},Wi=class extends Re{constructor(t=0,e=0,n=1,i=1,r=0,s=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=i,this.aStartAngle=r,this.aEndAngle=s,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new F){let n=e,i=Math.PI*2,r=this.aEndAngle-this.aStartAngle,s=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=i;for(;r>i;)r-=i;r<Number.EPSILON&&(s?r=0:r=i),this.aClockwise===!0&&!s&&(r===i?r=-i:r=r-i);let a=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=l-this.aX,d=c-this.aY;l=f*h-d*u+this.aX,c=f*u+d*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Os=class extends Wi{constructor(t,e,n,i,r,s){super(t,e,n,n,i,r,s),this.isArcCurve=!0,this.type="ArcCurve"}};function Pa(){let o=0,t=0,e=0,n=0;function i(r,s,a,l){o=r,t=a,e=-3*r+3*s-2*a-l,n=2*r-2*s+a+l}return{initCatmullRom:function(r,s,a,l,c){i(s,a,c*(a-r),c*(l-s))},initNonuniformCatmullRom:function(r,s,a,l,c,h,u){let f=(s-r)/c-(a-r)/(c+h)+(a-s)/h,d=(a-s)/h-(l-s)/(h+u)+(l-a)/u;f*=h,d*=h,i(s,a,f,d)},calc:function(r){let s=r*r,a=s*r;return o+t*r+e*s+n*a}}}var bs=new b,Yo=new Pa,Zo=new Pa,Jo=new Pa,Fn=class extends Re{constructor(t=[],e=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=i}getPoint(t,e=new b){let n=e,i=this.points,r=i.length,s=(r-(this.closed?0:1))*t,a=Math.floor(s),l=s-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=i[(a-1)%r]:(bs.subVectors(i[0],i[1]).add(i[0]),c=bs);let u=i[a%r],f=i[(a+1)%r];if(this.closed||a+2<r?h=i[(a+2)%r]:(bs.subVectors(i[r-1],i[r-2]).add(i[r-1]),h=bs),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,p=Math.pow(c.distanceToSquared(u),d),m=Math.pow(u.distanceToSquared(f),d),g=Math.pow(f.distanceToSquared(h),d);m<1e-4&&(m=1),p<1e-4&&(p=m),g<1e-4&&(g=m),Yo.initNonuniformCatmullRom(c.x,u.x,f.x,h.x,p,m,g),Zo.initNonuniformCatmullRom(c.y,u.y,f.y,h.y,p,m,g),Jo.initNonuniformCatmullRom(c.z,u.z,f.z,h.z,p,m,g)}else this.curveType==="catmullrom"&&(Yo.initCatmullRom(c.x,u.x,f.x,h.x,this.tension),Zo.initCatmullRom(c.y,u.y,f.y,h.y,this.tension),Jo.initCatmullRom(c.z,u.z,f.z,h.z,this.tension));return n.set(Yo.calc(l),Zo.calc(l),Jo.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(i.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let i=this.points[e];t.points.push(i.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(new b().fromArray(i))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function zl(o,t,e,n,i){let r=(n-t)*.5,s=(i-e)*.5,a=o*o,l=o*a;return(2*e-2*n+r+s)*l+(-3*e+3*n-2*r-s)*a+r*o+e}function qh(o,t){let e=1-o;return e*e*t}function Yh(o,t){return 2*(1-o)*o*t}function Zh(o,t){return o*o*t}function fr(o,t,e,n){return qh(o,t)+Yh(o,e)+Zh(o,n)}function Jh(o,t){let e=1-o;return e*e*e*t}function $h(o,t){let e=1-o;return 3*e*e*o*t}function jh(o,t){return 3*(1-o)*o*o*t}function Kh(o,t){return o*o*o*t}function dr(o,t,e,n,i){return Jh(o,t)+$h(o,e)+jh(o,n)+Kh(o,i)}var Sr=class extends Re{constructor(t=new F,e=new F,n=new F,i=new F){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new F){let n=e,i=this.v0,r=this.v1,s=this.v2,a=this.v3;return n.set(dr(t,i.x,r.x,s.x,a.x),dr(t,i.y,r.y,s.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},zs=class extends Re{constructor(t=new b,e=new b,n=new b,i=new b){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new b){let n=e,i=this.v0,r=this.v1,s=this.v2,a=this.v3;return n.set(dr(t,i.x,r.x,s.x,a.x),dr(t,i.y,r.y,s.y,a.y),dr(t,i.z,r.z,s.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Tr=class extends Re{constructor(t=new F,e=new F){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new F){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new F){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ks=class extends Re{constructor(t=new b,e=new b){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new b){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new b){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},wr=class extends Re{constructor(t=new F,e=new F,n=new F){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new F){let n=e,i=this.v0,r=this.v1,s=this.v2;return n.set(fr(t,i.x,r.x,s.x),fr(t,i.y,r.y,s.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ar=class extends Re{constructor(t=new b,e=new b,n=new b){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new b){let n=e,i=this.v0,r=this.v1,s=this.v2;return n.set(fr(t,i.x,r.x,s.x),fr(t,i.y,r.y,s.y),fr(t,i.z,r.z,s.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Er=class extends Re{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new F){let n=e,i=this.points,r=(i.length-1)*t,s=Math.floor(r),a=r-s,l=i[s===0?s:s-1],c=i[s],h=i[s>i.length-2?i.length-1:s+1],u=i[s>i.length-3?i.length-1:s+2];return n.set(zl(a,l.x,c.x,h.x,u.x),zl(a,l.y,c.y,h.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(i.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let i=this.points[e];t.points.push(i.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(new F().fromArray(i))}return this}},Vs=Object.freeze({__proto__:null,ArcCurve:Os,CatmullRomCurve3:Fn,CubicBezierCurve:Sr,CubicBezierCurve3:zs,EllipseCurve:Wi,LineCurve:Tr,LineCurve3:ks,QuadraticBezierCurve:wr,QuadraticBezierCurve3:Ar,SplineCurve:Er}),Gs=class extends Re{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Vs[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),i=this.getCurveLengths(),r=0;for(;r<i.length;){if(i[r]>=n){let s=i[r]-n,a=this.curves[r],l=a.getLength(),c=l===0?0:1-s/l;return a.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,i=this.curves.length;n<i;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let i=0,r=this.curves;i<r.length;i++){let s=r[i],a=s.isEllipseCurve?t*2:s.isLineCurve||s.isLineCurve3?1:s.isSplineCurve?t*s.points.length:t,l=s.getPoints(a);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let i=t.curves[e];this.curves.push(i.clone())}return this.autoClose=t.autoClose,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let i=this.curves[e];t.curves.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let i=t.curves[e];this.curves.push(new Vs[i.type]().fromJSON(i))}return this}},hi=class extends Gs{constructor(t){super(),this.type="Path",this.currentPoint=new F,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new Tr(this.currentPoint.clone(),new F(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,i){let r=new wr(this.currentPoint.clone(),new F(t,e),new F(n,i));return this.curves.push(r),this.currentPoint.set(n,i),this}bezierCurveTo(t,e,n,i,r,s){let a=new Sr(this.currentPoint.clone(),new F(t,e),new F(n,i),new F(r,s));return this.curves.push(a),this.currentPoint.set(r,s),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new Er(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,i,r,s){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+a,e+l,n,i,r,s),this}absarc(t,e,n,i,r,s){return this.absellipse(t,e,n,n,i,r,s),this}ellipse(t,e,n,i,r,s,a,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,n,i,r,s,a,l),this}absellipse(t,e,n,i,r,s,a,l){let c=new Wi(t,e,n,i,r,s,a,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},Ce=class extends hi{constructor(t){super(t),this.uuid=pn(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,i=this.holes.length;n<i;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let i=t.holes[e];this.holes.push(i.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let i=this.holes[e];t.holes.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let i=t.holes[e];this.holes.push(new hi().fromJSON(i))}return this}};function Qh(o,t,e=2){let n=t&&t.length,i=n?t[0]*e:o.length,r=tc(o,0,i,e,!0),s=[];if(!r||r.next===r.prev)return s;let a,l,c;if(n&&(r=ru(o,t,r,e)),o.length>80*e){a=1/0,l=1/0;let h=-1/0,u=-1/0;for(let f=e;f<i;f+=e){let d=o[f],p=o[f+1];d<a&&(a=d),p<l&&(l=p),d>h&&(h=d),p>u&&(u=p)}c=Math.max(h-a,u-l),c=c!==0?32767/c:0}return Rr(r,s,e,a,l,c,0),s}function tc(o,t,e,n,i){let r;if(i===mu(o,t,e,n)>0)for(let s=t;s<e;s+=n)r=kl(s/n|0,o[s],o[s+1],r);else for(let s=e-n;s>=t;s-=n)r=kl(s/n|0,o[s],o[s+1],r);return r&&Xi(r,r.next)&&(Ir(r),r=r.next),r}function ui(o,t){if(!o)return o;t||(t=o);let e=o,n;do if(n=!1,!e.steiner&&(Xi(e,e.next)||Gt(e.prev,e,e.next)===0)){if(Ir(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function Rr(o,t,e,n,i,r,s){if(!o)return;!s&&r&&cu(o,n,i,r);let a=o;for(;o.prev!==o.next;){let l=o.prev,c=o.next;if(r?eu(o,n,i,r):tu(o)){t.push(l.i,o.i,c.i),Ir(o),o=c.next,a=c.next;continue}if(o=c,o===a){s?s===1?(o=nu(ui(o),t),Rr(o,t,e,n,i,r,2)):s===2&&iu(o,t,e,n,i,r):Rr(ui(o),t,e,n,i,r,1);break}}}function tu(o){let t=o.prev,e=o,n=o.next;if(Gt(t,e,n)>=0)return!1;let i=t.x,r=e.x,s=n.x,a=t.y,l=e.y,c=n.y,h=Math.min(i,r,s),u=Math.min(a,l,c),f=Math.max(i,r,s),d=Math.max(a,l,c),p=n.next;for(;p!==t;){if(p.x>=h&&p.x<=f&&p.y>=u&&p.y<=d&&ur(i,a,r,l,s,c,p.x,p.y)&&Gt(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function eu(o,t,e,n){let i=o.prev,r=o,s=o.next;if(Gt(i,r,s)>=0)return!1;let a=i.x,l=r.x,c=s.x,h=i.y,u=r.y,f=s.y,d=Math.min(a,l,c),p=Math.min(h,u,f),m=Math.max(a,l,c),g=Math.max(h,u,f),x=fa(d,p,t,e,n),_=fa(m,g,t,e,n),y=o.prevZ,v=o.nextZ;for(;y&&y.z>=x&&v&&v.z<=_;){if(y.x>=d&&y.x<=m&&y.y>=p&&y.y<=g&&y!==i&&y!==s&&ur(a,h,l,u,c,f,y.x,y.y)&&Gt(y.prev,y,y.next)>=0||(y=y.prevZ,v.x>=d&&v.x<=m&&v.y>=p&&v.y<=g&&v!==i&&v!==s&&ur(a,h,l,u,c,f,v.x,v.y)&&Gt(v.prev,v,v.next)>=0))return!1;v=v.nextZ}for(;y&&y.z>=x;){if(y.x>=d&&y.x<=m&&y.y>=p&&y.y<=g&&y!==i&&y!==s&&ur(a,h,l,u,c,f,y.x,y.y)&&Gt(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;v&&v.z<=_;){if(v.x>=d&&v.x<=m&&v.y>=p&&v.y<=g&&v!==i&&v!==s&&ur(a,h,l,u,c,f,v.x,v.y)&&Gt(v.prev,v,v.next)>=0)return!1;v=v.nextZ}return!0}function nu(o,t){let e=o;do{let n=e.prev,i=e.next.next;!Xi(n,i)&&nc(n,e,e.next,i)&&Cr(n,i)&&Cr(i,n)&&(t.push(n.i,e.i,i.i),Ir(e),Ir(e.next),e=o=i),e=e.next}while(e!==o);return ui(e)}function iu(o,t,e,n,i,r){let s=o;do{let a=s.next.next;for(;a!==s.prev;){if(s.i!==a.i&&fu(s,a)){let l=ic(s,a);s=ui(s,s.next),l=ui(l,l.next),Rr(s,t,e,n,i,r,0),Rr(l,t,e,n,i,r,0);return}a=a.next}s=s.next}while(s!==o)}function ru(o,t,e,n){let i=[];for(let r=0,s=t.length;r<s;r++){let a=t[r]*n,l=r<s-1?t[r+1]*n:o.length,c=tc(o,a,l,n,!1);c===c.next&&(c.steiner=!0),i.push(uu(c))}i.sort(su);for(let r=0;r<i.length;r++)e=ou(i[r],e);return e}function su(o,t){let e=o.x-t.x;if(e===0&&(e=o.y-t.y,e===0)){let n=(o.next.y-o.y)/(o.next.x-o.x),i=(t.next.y-t.y)/(t.next.x-t.x);e=n-i}return e}function ou(o,t){let e=au(o,t);if(!e)return t;let n=ic(e,o);return ui(n,n.next),ui(e,e.next)}function au(o,t){let e=t,n=o.x,i=o.y,r=-1/0,s;if(Xi(o,e))return e;do{if(Xi(o,e.next))return e.next;if(i<=e.y&&i>=e.next.y&&e.next.y!==e.y){let u=e.x+(i-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(u<=n&&u>r&&(r=u,s=e.x<e.next.x?e:e.next,u===n))return s}e=e.next}while(e!==t);if(!s)return null;let a=s,l=s.x,c=s.y,h=1/0;e=s;do{if(n>=e.x&&e.x>=l&&n!==e.x&&ec(i<c?n:r,i,l,c,i<c?r:n,i,e.x,e.y)){let u=Math.abs(i-e.y)/(n-e.x);Cr(e,o)&&(u<h||u===h&&(e.x>s.x||e.x===s.x&&lu(s,e)))&&(s=e,h=u)}e=e.next}while(e!==a);return s}function lu(o,t){return Gt(o.prev,o,t.prev)<0&&Gt(t.next,o,o.next)<0}function cu(o,t,e,n){let i=o;do i.z===0&&(i.z=fa(i.x,i.y,t,e,n)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==o);i.prevZ.nextZ=null,i.prevZ=null,hu(i)}function hu(o){let t,e=1;do{let n=o,i;o=null;let r=null;for(t=0;n;){t++;let s=n,a=0;for(let c=0;c<e&&(a++,s=s.nextZ,!!s);c++);let l=e;for(;a>0||l>0&&s;)a!==0&&(l===0||!s||n.z<=s.z)?(i=n,n=n.nextZ,a--):(i=s,s=s.nextZ,l--),r?r.nextZ=i:o=i,i.prevZ=r,r=i;n=s}r.nextZ=null,e*=2}while(t>1);return o}function fa(o,t,e,n,i){return o=(o-e)*i|0,t=(t-n)*i|0,o=(o|o<<8)&16711935,o=(o|o<<4)&252645135,o=(o|o<<2)&858993459,o=(o|o<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,o|t<<1}function uu(o){let t=o,e=o;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==o);return e}function ec(o,t,e,n,i,r,s,a){return(i-s)*(t-a)>=(o-s)*(r-a)&&(o-s)*(n-a)>=(e-s)*(t-a)&&(e-s)*(r-a)>=(i-s)*(n-a)}function ur(o,t,e,n,i,r,s,a){return!(o===s&&t===a)&&ec(o,t,e,n,i,r,s,a)}function fu(o,t){return o.next.i!==t.i&&o.prev.i!==t.i&&!du(o,t)&&(Cr(o,t)&&Cr(t,o)&&pu(o,t)&&(Gt(o.prev,o,t.prev)||Gt(o,t.prev,t))||Xi(o,t)&&Gt(o.prev,o,o.next)>0&&Gt(t.prev,t,t.next)>0)}function Gt(o,t,e){return(t.y-o.y)*(e.x-t.x)-(t.x-o.x)*(e.y-t.y)}function Xi(o,t){return o.x===t.x&&o.y===t.y}function nc(o,t,e,n){let i=Ss(Gt(o,t,e)),r=Ss(Gt(o,t,n)),s=Ss(Gt(e,n,o)),a=Ss(Gt(e,n,t));return!!(i!==r&&s!==a||i===0&&Ms(o,e,t)||r===0&&Ms(o,n,t)||s===0&&Ms(e,o,n)||a===0&&Ms(e,t,n))}function Ms(o,t,e){return t.x<=Math.max(o.x,e.x)&&t.x>=Math.min(o.x,e.x)&&t.y<=Math.max(o.y,e.y)&&t.y>=Math.min(o.y,e.y)}function Ss(o){return o>0?1:o<0?-1:0}function du(o,t){let e=o;do{if(e.i!==o.i&&e.next.i!==o.i&&e.i!==t.i&&e.next.i!==t.i&&nc(e,e.next,o,t))return!0;e=e.next}while(e!==o);return!1}function Cr(o,t){return Gt(o.prev,o,o.next)<0?Gt(o,t,o.next)>=0&&Gt(o,o.prev,t)>=0:Gt(o,t,o.prev)<0||Gt(o,o.next,t)<0}function pu(o,t){let e=o,n=!1,i=(o.x+t.x)/2,r=(o.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&i<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==o);return n}function ic(o,t){let e=da(o.i,o.x,o.y),n=da(t.i,t.x,t.y),i=o.next,r=t.prev;return o.next=t,t.prev=o,e.next=i,i.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function kl(o,t,e,n){let i=da(o,t,e);return n?(i.next=n.next,i.prev=n,n.next.prev=i,n.next=i):(i.prev=i,i.next=i),i}function Ir(o){o.next.prev=o.prev,o.prev.next=o.next,o.prevZ&&(o.prevZ.nextZ=o.nextZ),o.nextZ&&(o.nextZ.prevZ=o.prevZ)}function da(o,t,e){return{i:o,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function mu(o,t,e,n){let i=0;for(let r=t,s=e-n;r<e;r+=n)i+=(o[s]-o[r])*(o[r+1]+o[s+1]),s=r;return i}var pa=class{static triangulate(t,e,n=2){return Qh(t,e,n)}},Ze=class o{static area(t){let e=t.length,n=0;for(let i=e-1,r=0;r<e;i=r++)n+=t[i].x*t[r].y-t[r].x*t[i].y;return n*.5}static isClockWise(t){return o.area(t)<0}static triangulateShape(t,e){let n=[],i=[],r=[];Vl(t),Gl(n,t);let s=t.length;e.forEach(Vl);for(let l=0;l<e.length;l++)i.push(s),s+=e[l].length,Gl(n,e[l]);let a=pa.triangulate(n,i);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function Vl(o){let t=o.length;t>2&&o[t-1].equals(o[0])&&o.pop()}function Gl(o,t){for(let e=0;e<t.length;e++)o.push(t[e].x),o.push(t[e].y)}var Ge=class o extends ht{constructor(t=new Ce([new F(.5,.5),new F(-.5,.5),new F(-.5,-.5),new F(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,i=[],r=[];for(let a=0,l=t.length;a<l;a++){let c=t[a];s(c)}this.setAttribute("position",new j(i,3)),this.setAttribute("uv",new j(r,2)),this.computeVertexNormals();function s(a){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,u=e.depth!==void 0?e.depth:1,f=e.bevelEnabled!==void 0?e.bevelEnabled:!0,d=e.bevelThickness!==void 0?e.bevelThickness:.2,p=e.bevelSize!==void 0?e.bevelSize:d-.1,m=e.bevelOffset!==void 0?e.bevelOffset:0,g=e.bevelSegments!==void 0?e.bevelSegments:3,x=e.extrudePath,_=e.UVGenerator!==void 0?e.UVGenerator:gu,y,v=!1,T,C,U,D;x&&(y=x.getSpacedPoints(h),v=!0,f=!1,T=x.computeFrenetFrames(h,!1),C=new b,U=new b,D=new b),f||(g=0,d=0,p=0,m=0);let V=a.extractPoints(c),G=V.shape,J=V.holes;if(!Ze.isClockWise(G)){G=G.reverse();for(let B=0,z=J.length;B<z;B++){let k=J[B];Ze.isClockWise(k)&&(J[B]=k.reverse())}}function ct(B){let k=10000000000000001e-36,Z=B[0];for(let X=1;X<=B.length;X++){let vt=X%B.length,it=B[vt],Bt=it.x-Z.x,Vt=it.y-Z.y,Jt=Bt*Bt+Vt*Vt,Me=Math.max(Math.abs(it.x),Math.abs(it.y),Math.abs(Z.x),Math.abs(Z.y)),Qn=k*Me*Me;if(Jt<=Qn){B.splice(vt,1),X--;continue}Z=it}}ct(G),J.forEach(ct);let At=J.length,bt=G;for(let B=0;B<At;B++){let z=J[B];G=G.concat(z)}function P(B,z,k){return z||console.error("THREE.ExtrudeGeometry: vec does not exist"),B.clone().addScaledVector(z,k)}let et=G.length;function Ht(B,z,k){let Z,X,vt,it=B.x-z.x,Bt=B.y-z.y,Vt=k.x-B.x,Jt=k.y-B.y,Me=it*it+Bt*Bt,Qn=it*Jt-Bt*Vt;if(Math.abs(Qn)>Number.EPSILON){let Se=Math.sqrt(Me),dl=Math.sqrt(Vt*Vt+Jt*Jt),pl=z.x-Bt/Se,ml=z.y+it/Se,bh=k.x-Jt/dl,Mh=k.y+Vt/dl,gl=((bh-pl)*Jt-(Mh-ml)*Vt)/(it*Jt-Bt*Vt);Z=pl+it*gl-B.x,X=ml+Bt*gl-B.y;let xl=Z*Z+X*X;if(xl<=2)return new F(Z,X);vt=Math.sqrt(xl/2)}else{let Se=!1;it>Number.EPSILON?Vt>Number.EPSILON&&(Se=!0):it<-Number.EPSILON?Vt<-Number.EPSILON&&(Se=!0):Math.sign(Bt)===Math.sign(Jt)&&(Se=!0),Se?(Z=-Bt,X=it,vt=Math.sqrt(Me)):(Z=it,X=Bt,vt=Math.sqrt(Me/2))}return new F(Z/vt,X/vt)}let gt=[];for(let B=0,z=bt.length,k=z-1,Z=B+1;B<z;B++,k++,Z++)k===z&&(k=0),Z===z&&(Z=0),gt[B]=Ht(bt[B],bt[k],bt[Z]);let yt=[],st,Wt=gt.concat();for(let B=0,z=At;B<z;B++){let k=J[B];st=[];for(let Z=0,X=k.length,vt=X-1,it=Z+1;Z<X;Z++,vt++,it++)vt===X&&(vt=0),it===X&&(it=0),st[Z]=Ht(k[Z],k[vt],k[it]);yt.push(st),Wt=Wt.concat(st)}let ge;if(g===0)ge=Ze.triangulateShape(bt,J);else{let B=[],z=[];for(let k=0;k<g;k++){let Z=k/g,X=d*Math.cos(Z*Math.PI/2),vt=p*Math.sin(Z*Math.PI/2)+m;for(let it=0,Bt=bt.length;it<Bt;it++){let Vt=P(bt[it],gt[it],vt);rn(Vt.x,Vt.y,-X),Z===0&&B.push(Vt)}for(let it=0,Bt=At;it<Bt;it++){let Vt=J[it];st=yt[it];let Jt=[];for(let Me=0,Qn=Vt.length;Me<Qn;Me++){let Se=P(Vt[Me],st[Me],vt);rn(Se.x,Se.y,-X),Z===0&&Jt.push(Se)}Z===0&&z.push(Jt)}}ge=Ze.triangulateShape(B,z)}let Tn=ge.length,Kn=p+m;for(let B=0;B<et;B++){let z=f?P(G[B],Wt[B],Kn):G[B];v?(U.copy(T.normals[0]).multiplyScalar(z.x),C.copy(T.binormals[0]).multiplyScalar(z.y),D.copy(y[0]).add(U).add(C),rn(D.x,D.y,D.z)):rn(z.x,z.y,0)}for(let B=1;B<=h;B++)for(let z=0;z<et;z++){let k=f?P(G[z],Wt[z],Kn):G[z];v?(U.copy(T.normals[B]).multiplyScalar(k.x),C.copy(T.binormals[B]).multiplyScalar(k.y),D.copy(y[B]).add(U).add(C),rn(D.x,D.y,D.z)):rn(k.x,k.y,u/h*B)}for(let B=g-1;B>=0;B--){let z=B/g,k=d*Math.cos(z*Math.PI/2),Z=p*Math.sin(z*Math.PI/2)+m;for(let X=0,vt=bt.length;X<vt;X++){let it=P(bt[X],gt[X],Z);rn(it.x,it.y,u+k)}for(let X=0,vt=J.length;X<vt;X++){let it=J[X];st=yt[X];for(let Bt=0,Vt=it.length;Bt<Vt;Bt++){let Jt=P(it[Bt],st[Bt],Z);v?rn(Jt.x,Jt.y+y[h-1].y,y[h-1].x+k):rn(Jt.x,Jt.y,u+k)}}}bo(),Mo();function bo(){let B=i.length/3;if(f){let z=0,k=et*z;for(let Z=0;Z<Tn;Z++){let X=ge[Z];Kr(X[2]+k,X[1]+k,X[0]+k)}z=h+g*2,k=et*z;for(let Z=0;Z<Tn;Z++){let X=ge[Z];Kr(X[0]+k,X[1]+k,X[2]+k)}}else{for(let z=0;z<Tn;z++){let k=ge[z];Kr(k[2],k[1],k[0])}for(let z=0;z<Tn;z++){let k=ge[z];Kr(k[0]+et*h,k[1]+et*h,k[2]+et*h)}}n.addGroup(B,i.length/3-B,0)}function Mo(){let B=i.length/3,z=0;fl(bt,z),z+=bt.length;for(let k=0,Z=J.length;k<Z;k++){let X=J[k];fl(X,z),z+=X.length}n.addGroup(B,i.length/3-B,1)}function fl(B,z){let k=B.length;for(;--k>=0;){let Z=k,X=k-1;X<0&&(X=B.length-1);for(let vt=0,it=h+g*2;vt<it;vt++){let Bt=et*vt,Vt=et*(vt+1),Jt=z+Z+Bt,Me=z+X+Bt,Qn=z+X+Vt,Se=z+Z+Vt;vh(Jt,Me,Qn,Se)}}}function rn(B,z,k){l.push(B),l.push(z),l.push(k)}function Kr(B,z,k){sn(B),sn(z),sn(k);let Z=i.length/3,X=_.generateTopUV(n,i,Z-3,Z-2,Z-1);on(X[0]),on(X[1]),on(X[2])}function vh(B,z,k,Z){sn(B),sn(z),sn(Z),sn(z),sn(k),sn(Z);let X=i.length/3,vt=_.generateSideWallUV(n,i,X-6,X-3,X-2,X-1);on(vt[0]),on(vt[1]),on(vt[3]),on(vt[1]),on(vt[2]),on(vt[3])}function sn(B){i.push(l[B*3+0]),i.push(l[B*3+1]),i.push(l[B*3+2])}function on(B){r.push(B.x),r.push(B.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return xu(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,s=t.shapes.length;r<s;r++){let a=e[t.shapes[r]];n.push(a)}let i=t.options.extrudePath;return i!==void 0&&(t.options.extrudePath=new Vs[i.type]().fromJSON(i)),new o(n,t.options)}},gu={generateTopUV:function(o,t,e,n,i){let r=t[e*3],s=t[e*3+1],a=t[n*3],l=t[n*3+1],c=t[i*3],h=t[i*3+1];return[new F(r,s),new F(a,l),new F(c,h)]},generateSideWallUV:function(o,t,e,n,i,r){let s=t[e*3],a=t[e*3+1],l=t[e*3+2],c=t[n*3],h=t[n*3+1],u=t[n*3+2],f=t[i*3],d=t[i*3+1],p=t[i*3+2],m=t[r*3],g=t[r*3+1],x=t[r*3+2];return Math.abs(a-h)<Math.abs(s-c)?[new F(s,1-l),new F(c,1-u),new F(f,1-p),new F(m,1-x)]:[new F(a,1-l),new F(h,1-u),new F(d,1-p),new F(g,1-x)]}};function xu(o,t,e){if(e.shapes=[],Array.isArray(o))for(let n=0,i=o.length;n<i;n++){let r=o[n];e.shapes.push(r.uuid)}else e.shapes.push(o.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var Pr=class o extends ht{constructor(t=[new F(0,-.5),new F(.5,0),new F(0,.5)],e=12,n=0,i=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:i},e=Math.floor(e),i=ot(i,0,Math.PI*2);let r=[],s=[],a=[],l=[],c=[],h=1/e,u=new b,f=new F,d=new b,p=new b,m=new b,g=0,x=0;for(let _=0;_<=t.length-1;_++)switch(_){case 0:g=t[_+1].x-t[_].x,x=t[_+1].y-t[_].y,d.x=x*1,d.y=-g,d.z=x*0,m.copy(d),d.normalize(),l.push(d.x,d.y,d.z);break;case t.length-1:l.push(m.x,m.y,m.z);break;default:g=t[_+1].x-t[_].x,x=t[_+1].y-t[_].y,d.x=x*1,d.y=-g,d.z=x*0,p.copy(d),d.x+=m.x,d.y+=m.y,d.z+=m.z,d.normalize(),l.push(d.x,d.y,d.z),m.copy(p)}for(let _=0;_<=e;_++){let y=n+_*h*i,v=Math.sin(y),T=Math.cos(y);for(let C=0;C<=t.length-1;C++){u.x=t[C].x*v,u.y=t[C].y,u.z=t[C].x*T,s.push(u.x,u.y,u.z),f.x=_/e,f.y=C/(t.length-1),a.push(f.x,f.y);let U=l[3*C+0]*v,D=l[3*C+1],V=l[3*C+0]*T;c.push(U,D,V)}}for(let _=0;_<e;_++)for(let y=0;y<t.length-1;y++){let v=y+_*t.length,T=v,C=v+t.length,U=v+t.length+1,D=v+1;r.push(T,C,D),r.push(U,D,C)}this.setIndex(r),this.setAttribute("position",new j(s,3)),this.setAttribute("uv",new j(a,2)),this.setAttribute("normal",new j(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new o(t.points,t.segments,t.phiStart,t.phiLength)}};var Qt=class o extends ht{constructor(t=1,e=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:i};let r=t/2,s=e/2,a=Math.floor(n),l=Math.floor(i),c=a+1,h=l+1,u=t/a,f=e/l,d=[],p=[],m=[],g=[];for(let x=0;x<h;x++){let _=x*f-s;for(let y=0;y<c;y++){let v=y*u-r;p.push(v,-_,0),m.push(0,0,1),g.push(y/a),g.push(1-x/l)}}for(let x=0;x<l;x++)for(let _=0;_<a;_++){let y=_+c*x,v=_+c*(x+1),T=_+1+c*(x+1),C=_+1+c*x;d.push(y,v,C),d.push(v,T,C)}this.setIndex(d),this.setAttribute("position",new j(p,3)),this.setAttribute("normal",new j(m,3)),this.setAttribute("uv",new j(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new o(t.width,t.height,t.widthSegments,t.heightSegments)}};var Lr=class o extends ht{constructor(t=new Ce([new F(0,.5),new F(-.5,-.5),new F(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};let n=[],i=[],r=[],s=[],a=0,l=0;if(Array.isArray(t)===!1)c(t);else for(let h=0;h<t.length;h++)c(t[h]),this.addGroup(a,l,h),a+=l,l=0;this.setIndex(n),this.setAttribute("position",new j(i,3)),this.setAttribute("normal",new j(r,3)),this.setAttribute("uv",new j(s,2));function c(h){let u=i.length/3,f=h.extractPoints(e),d=f.shape,p=f.holes;Ze.isClockWise(d)===!1&&(d=d.reverse());for(let g=0,x=p.length;g<x;g++){let _=p[g];Ze.isClockWise(_)===!0&&(p[g]=_.reverse())}let m=Ze.triangulateShape(d,p);for(let g=0,x=p.length;g<x;g++){let _=p[g];d=d.concat(_)}for(let g=0,x=d.length;g<x;g++){let _=d[g];i.push(_.x,_.y,0),r.push(0,0,1),s.push(_.x,_.y)}for(let g=0,x=m.length;g<x;g++){let _=m[g],y=_[0]+u,v=_[1]+u,T=_[2]+u;n.push(y,v,T),l+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes;return _u(e,t)}static fromJSON(t,e){let n=[];for(let i=0,r=t.shapes.length;i<r;i++){let s=e[t.shapes[i]];n.push(s)}return new o(n,t.curveSegments)}};function _u(o,t){if(t.shapes=[],Array.isArray(o))for(let e=0,n=o.length;e<n;e++){let i=o[e];t.shapes.push(i.uuid)}else t.shapes.push(o.uuid);return t}var Yt=class o extends ht{constructor(t=1,e=32,n=16,i=0,r=Math.PI*2,s=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:i,phiLength:r,thetaStart:s,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(s+a,Math.PI),c=0,h=[],u=new b,f=new b,d=[],p=[],m=[],g=[];for(let x=0;x<=n;x++){let _=[],y=x/n,v=0;x===0&&s===0?v=.5/e:x===n&&l===Math.PI&&(v=-.5/e);for(let T=0;T<=e;T++){let C=T/e;u.x=-t*Math.cos(i+C*r)*Math.sin(s+y*a),u.y=t*Math.cos(s+y*a),u.z=t*Math.sin(i+C*r)*Math.sin(s+y*a),p.push(u.x,u.y,u.z),f.copy(u).normalize(),m.push(f.x,f.y,f.z),g.push(C+v,1-y),_.push(c++)}h.push(_)}for(let x=0;x<n;x++)for(let _=0;_<e;_++){let y=h[x][_+1],v=h[x][_],T=h[x+1][_],C=h[x+1][_+1];(x!==0||s>0)&&d.push(y,v,C),(x!==n-1||l<Math.PI)&&d.push(v,T,C)}this.setIndex(d),this.setAttribute("position",new j(p,3)),this.setAttribute("normal",new j(m,3)),this.setAttribute("uv",new j(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new o(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var fi=class o extends ht{constructor(t=1,e=.4,n=12,i=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:i,arc:r},n=Math.floor(n),i=Math.floor(i);let s=[],a=[],l=[],c=[],h=new b,u=new b,f=new b;for(let d=0;d<=n;d++)for(let p=0;p<=i;p++){let m=p/i*r,g=d/n*Math.PI*2;u.x=(t+e*Math.cos(g))*Math.cos(m),u.y=(t+e*Math.cos(g))*Math.sin(m),u.z=e*Math.sin(g),a.push(u.x,u.y,u.z),h.x=t*Math.cos(m),h.y=t*Math.sin(m),f.subVectors(u,h).normalize(),l.push(f.x,f.y,f.z),c.push(p/i),c.push(d/n)}for(let d=1;d<=n;d++)for(let p=1;p<=i;p++){let m=(i+1)*d+p-1,g=(i+1)*(d-1)+p-1,x=(i+1)*(d-1)+p,_=(i+1)*d+p;s.push(m,g,_),s.push(g,x,_)}this.setIndex(s),this.setAttribute("position",new j(a,3)),this.setAttribute("normal",new j(l,3)),this.setAttribute("uv",new j(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new o(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}};var Dr=class o extends ht{constructor(t=new Ar(new b(-1,-1,0),new b(-1,1,0),new b(1,1,0)),e=64,n=1,i=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:i,closed:r};let s=t.computeFrenetFrames(e,r);this.tangents=s.tangents,this.normals=s.normals,this.binormals=s.binormals;let a=new b,l=new b,c=new F,h=new b,u=[],f=[],d=[],p=[];m(),this.setIndex(p),this.setAttribute("position",new j(u,3)),this.setAttribute("normal",new j(f,3)),this.setAttribute("uv",new j(d,2));function m(){for(let y=0;y<e;y++)g(y);g(r===!1?e:0),_(),x()}function g(y){h=t.getPointAt(y/e,h);let v=s.normals[y],T=s.binormals[y];for(let C=0;C<=i;C++){let U=C/i*Math.PI*2,D=Math.sin(U),V=-Math.cos(U);l.x=V*v.x+D*T.x,l.y=V*v.y+D*T.y,l.z=V*v.z+D*T.z,l.normalize(),f.push(l.x,l.y,l.z),a.x=h.x+n*l.x,a.y=h.y+n*l.y,a.z=h.z+n*l.z,u.push(a.x,a.y,a.z)}}function x(){for(let y=1;y<=e;y++)for(let v=1;v<=i;v++){let T=(i+1)*(y-1)+(v-1),C=(i+1)*y+(v-1),U=(i+1)*y+v,D=(i+1)*(y-1)+v;p.push(T,C,D),p.push(C,U,D)}}function _(){for(let y=0;y<=e;y++)for(let v=0;v<=i;v++)c.x=y/e,c.y=v/i,d.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new o(new Vs[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};var Ur=class extends Un{constructor(t){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new xt(16777215),this.specular=new xt(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new xt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=$l,this.normalScale=new F(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new xn,this.combine=Aa,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.specular.copy(t.specular),this.shininess=t.shininess,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};function Ts(o,t){return!o||o.constructor===t?o:typeof t.BYTES_PER_ELEMENT=="number"?new t(o):Array.prototype.slice.call(o)}function yu(o){return ArrayBuffer.isView(o)&&!(o instanceof DataView)}var di=class{constructor(t,e,n,i){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,i=e[n],r=e[n-1];n:{t:{let s;e:{i:if(!(t<i)){for(let a=n+2;;){if(i===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=i,i=e[++n],t<i)break t}s=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(i=r,r=e[--n-1],t>=r)break t}s=n,n=0;break e}break n}for(;n<s;){let a=n+s>>>1;t<e[a]?s=a:n=a+1}if(i=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,i)}return this.interpolate_(n,r,t,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=t*i;for(let s=0;s!==i;++s)e[s]=n[r+s];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Hs=class extends di{constructor(t,e,n,i){super(t,e,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:na,endingEnd:na}}intervalChanged_(t,e,n){let i=this.parameterPositions,r=t-2,s=t+1,a=i[r],l=i[s];if(a===void 0)switch(this.getSettings_().endingStart){case ia:r=t,a=2*e-n;break;case ra:r=i.length-2,a=e+i[r]-i[r+1];break;default:r=t,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case ia:s=t,l=2*n-e;break;case ra:s=1,l=n+i[1]-i[0];break;default:s=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=s*h}interpolate_(t,e,n,i){let r=this.resultBuffer,s=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,d=this._weightNext,p=(n-e)/(i-e),m=p*p,g=m*p,x=-f*g+2*f*m-f*p,_=(1+f)*g+(-1.5-2*f)*m+(-.5+f)*p+1,y=(-1-d)*g+(1.5+d)*m+.5*p,v=d*g-d*m;for(let T=0;T!==a;++T)r[T]=x*s[h+T]+_*s[c+T]+y*s[l+T]+v*s[u+T];return r}},Ws=class extends di{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let r=this.resultBuffer,s=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=(n-e)/(i-e),u=1-h;for(let f=0;f!==a;++f)r[f]=s[c+f]*u+s[l+f]*h;return r}},Xs=class extends di{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t){return this.copySampleValue_(t-1)}},Ie=class{constructor(t,e,n,i){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Ts(e,this.TimeBufferType),this.values=Ts(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Ts(t.times,Array),values:Ts(t.values,Array)};let i=t.getInterpolation();i!==t.DefaultInterpolation&&(n.interpolation=i)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Xs(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Ws(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Hs(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case gr:e=this.InterpolantFactoryMethodDiscrete;break;case Rs:e=this.InterpolantFactoryMethodLinear;break;case ws:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return gr;case this.InterpolantFactoryMethodLinear:return Rs;case this.InterpolantFactoryMethodSmooth:return ws}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]*=t}return this}trim(t,e){let n=this.times,i=n.length,r=0,s=i-1;for(;r!==i&&n[r]<t;)++r;for(;s!==-1&&n[s]>e;)--s;if(++s,r!==0||s!==i){r>=s&&(s=Math.max(s,1),r=s-1);let a=this.getValueSize();this.times=n.slice(r,s),this.values=this.values.slice(r*a,s*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,i=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let s=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(s!==null&&s>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,s),t=!1;break}s=l}if(i!==void 0&&yu(i))for(let a=0,l=i.length;a!==l;++a){let c=i[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===ws,r=t.length-1,s=1;for(let a=1;a<r;++a){let l=!1,c=t[a],h=t[a+1];if(c!==h&&(a!==1||c!==t[0]))if(i)l=!0;else{let u=a*n,f=u-n,d=u+n;for(let p=0;p!==n;++p){let m=e[u+p];if(m!==e[f+p]||m!==e[d+p]){l=!0;break}}}if(l){if(a!==s){t[s]=t[a];let u=a*n,f=s*n;for(let d=0;d!==n;++d)e[f+d]=e[u+d]}++s}}if(r>0){t[s]=t[r];for(let a=r*n,l=s*n,c=0;c!==n;++c)e[l+c]=e[a+c];++s}return s!==t.length?(this.times=t.slice(0,s),this.values=e.slice(0,s*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,i=new n(this.name,t,e);return i.createInterpolant=this.createInterpolant,i}};Ie.prototype.ValueTypeName="";Ie.prototype.TimeBufferType=Float32Array;Ie.prototype.ValueBufferType=Float32Array;Ie.prototype.DefaultInterpolation=Rs;var Bn=class extends Ie{constructor(t,e,n){super(t,e,n)}};Bn.prototype.ValueTypeName="bool";Bn.prototype.ValueBufferType=Array;Bn.prototype.DefaultInterpolation=gr;Bn.prototype.InterpolantFactoryMethodLinear=void 0;Bn.prototype.InterpolantFactoryMethodSmooth=void 0;var qs=class extends Ie{constructor(t,e,n,i){super(t,e,n,i)}};qs.prototype.ValueTypeName="color";var Ys=class extends Ie{constructor(t,e,n,i){super(t,e,n,i)}};Ys.prototype.ValueTypeName="number";var Zs=class extends di{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let r=this.resultBuffer,s=this.sampleValues,a=this.valueSize,l=(n-e)/(i-e),c=t*a;for(let h=c+a;c!==h;c+=4)gn.slerpFlat(r,0,s,c-a,s,c,l);return r}},Nr=class extends Ie{constructor(t,e,n,i){super(t,e,n,i)}InterpolantFactoryMethodLinear(t){return new Zs(this.times,this.values,this.getValueSize(),t)}};Nr.prototype.ValueTypeName="quaternion";Nr.prototype.InterpolantFactoryMethodSmooth=void 0;var On=class extends Ie{constructor(t,e,n){super(t,e,n)}};On.prototype.ValueTypeName="string";On.prototype.ValueBufferType=Array;On.prototype.DefaultInterpolation=gr;On.prototype.InterpolantFactoryMethodLinear=void 0;On.prototype.InterpolantFactoryMethodSmooth=void 0;var Js=class extends Ie{constructor(t,e,n,i){super(t,e,n,i)}};Js.prototype.ValueTypeName="vector";var $s=class{constructor(t,e,n){let i=this,r=!1,s=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.abortController=new AbortController,this.itemStart=function(h){a++,r===!1&&i.onStart!==void 0&&i.onStart(h,s,a),r=!0},this.itemEnd=function(h){s++,i.onProgress!==void 0&&i.onProgress(h,s,a),s===a&&(r=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(h){i.onError!==void 0&&i.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=c.length;u<f;u+=2){let d=c[u],p=c[u+1];if(d.global&&(d.lastIndex=0),d.test(h))return p}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},rc=new $s,js=class{constructor(t){this.manager=t!==void 0?t:rc,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(i,r){n.load(t,i,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}};js.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ks=class extends _e{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new xt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}};var $o=new Ft,Hl=new b,Wl=new b,ma=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new F(512,512),this.mapType=Ra,this.map=null,this.mapPass=null,this.matrix=new Ft,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Bs,this._frameExtents=new F(1,1),this._viewportCount=1,this._viewports=[new Ae(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,n=this.matrix;Hl.setFromMatrixPosition(t.matrixWorld),e.position.copy(Hl),Wl.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Wl),e.updateMatrixWorld(),$o.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix($o,e.coordinateSystem,e.reversedDepth),e.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply($o)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var Xl=new Ft,cr=new b,jo=new b,ga=class extends ma{constructor(){super(new ki(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new F(4,2),this._viewportCount=6,this._viewports=[new Ae(2,1,1,1),new Ae(0,1,1,1),new Ae(3,1,1,1),new Ae(1,1,1,1),new Ae(3,0,1,1),new Ae(1,0,1,1)],this._cubeDirections=[new b(1,0,0),new b(-1,0,0),new b(0,0,1),new b(0,0,-1),new b(0,1,0),new b(0,-1,0)],this._cubeUps=[new b(0,1,0),new b(0,1,0),new b(0,1,0),new b(0,1,0),new b(0,0,1),new b(0,0,-1)]}updateMatrices(t,e=0){let n=this.camera,i=this.matrix,r=t.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),cr.setFromMatrixPosition(t.matrixWorld),n.position.copy(cr),jo.copy(n.position),jo.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(jo),n.updateMatrixWorld(),i.makeTranslation(-cr.x,-cr.y,-cr.z),Xl.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Xl,n.coordinateSystem,n.reversedDepth)}},Fr=class extends Ks{constructor(t,e,n=0,i=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new ga}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}};var La="\\[\\]\\.:\\/",vu=new RegExp("["+La+"]","g"),Da="[^"+La+"]",bu="[^"+La.replace("\\.","")+"]",Mu=/((?:WC+[\/:])*)/.source.replace("WC",Da),Su=/(WCOD+)?/.source.replace("WCOD",bu),Tu=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Da),wu=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Da),Au=new RegExp("^"+Mu+Su+Tu+wu+"$"),Eu=["material","materials","bones","map"],xa=class{constructor(t,e,n){let i=n||Nt.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,i)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,r=n.length;i!==r;++i)n[i].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Nt=class o{constructor(t,e,n){this.path=e,this.parsedPath=n||o.parseTrackName(e),this.node=o.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new o.Composite(t,e,n):new o(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(vu,"")}static parseTrackName(t){let e=Au.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let r=n.nodeName.substring(i+1);Eu.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let s=0;s<r.length;s++){let a=r[s];if(a.name===e||a.uuid===e)return a;let l=n(a.children);if(l)return l}return null},i=n(t.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)t[e++]=n[i]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,i=e.propertyName,r=e.propertyIndex;if(t||(t=o.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let s=t[i];if(s===void 0){let c=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+i+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(i==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=s,this.propertyIndex=r}else s.fromArray!==void 0&&s.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=s):Array.isArray(s)?(l=this.BindingType.EntireArray,this.resolvedProperty=s):this.propertyName=i;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Nt.Composite=xa;Nt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Nt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Nt.prototype.GetterByBindingType=[Nt.prototype._getValue_direct,Nt.prototype._getValue_array,Nt.prototype._getValue_arrayElement,Nt.prototype._getValue_toArray];Nt.prototype.SetterByBindingTypeAndVersioning=[[Nt.prototype._setValue_direct,Nt.prototype._setValue_direct_setNeedsUpdate,Nt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Nt.prototype._setValue_array,Nt.prototype._setValue_array_setNeedsUpdate,Nt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Nt.prototype._setValue_arrayElement,Nt.prototype._setValue_arrayElement_setNeedsUpdate,Nt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Nt.prototype._setValue_fromArray,Nt.prototype._setValue_fromArray_setNeedsUpdate,Nt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var X0=new Float32Array(1);typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */var Du=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Uu=`#ifdef USE_ALPHAHASH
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
#endif`,Nu=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Fu=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Bu=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Ou=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,zu=`#ifdef USE_AOMAP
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
#endif`,ku=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Vu=`#ifdef USE_BATCHING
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
#endif`,Gu=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Hu=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Wu=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Xu=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,qu=`#ifdef USE_IRIDESCENCE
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
#endif`,Yu=`#ifdef USE_BUMPMAP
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
#endif`,Zu=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Ju=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,$u=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,ju=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Ku=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Qu=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,tf=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,ef=`#if defined( USE_COLOR_ALPHA )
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
#endif`,nf=`#define PI 3.141592653589793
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
} // validated`,rf=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,sf=`vec3 transformedNormal = objectNormal;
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
#endif`,of=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,af=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,lf=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,cf=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,hf="gl_FragColor = linearToOutputTexel( gl_FragColor );",uf=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,ff=`#ifdef USE_ENVMAP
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
#endif`,df=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,pf=`#ifdef USE_ENVMAP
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
#endif`,mf=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,gf=`#ifdef USE_ENVMAP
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
#endif`,xf=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,_f=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,yf=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,vf=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,bf=`#ifdef USE_GRADIENTMAP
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
}`,Mf=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Sf=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Tf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,wf=`uniform bool receiveShadow;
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
#endif`,Af=`#ifdef USE_ENVMAP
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
#endif`,Ef=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Rf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Cf=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,If=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Pf=`PhysicalMaterial material;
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
#endif`,Lf=`struct PhysicalMaterial {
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
}`,Df=`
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
#endif`,Uf=`#if defined( RE_IndirectDiffuse )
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
#endif`,Nf=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Ff=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Bf=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Of=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,zf=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,kf=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Vf=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Gf=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Hf=`#if defined( USE_POINTS_UV )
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
#endif`,Wf=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Xf=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,qf=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Yf=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Zf=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Jf=`#ifdef USE_MORPHTARGETS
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
#endif`,$f=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,jf=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Kf=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Qf=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,td=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,ed=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,nd=`#ifdef USE_NORMALMAP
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
#endif`,id=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,rd=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,sd=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,od=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,ad=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,ld=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,cd=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,hd=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,ud=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,fd=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,dd=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,pd=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,md=`#if NUM_SPOT_LIGHT_COORDS > 0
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
		float depth = unpackRGBAToDepth( texture2D( depths, uv ) );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			return step( depth, compare );
		#else
			return step( compare, depth );
		#endif
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow( sampler2D shadow, vec2 uv, float compare ) {
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			float hard_shadow = step( distribution.x, compare );
		#else
			float hard_shadow = step( compare, distribution.x );
		#endif
		if ( hard_shadow != 1.0 ) {
			float distance = compare - distribution.x;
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
#endif`,gd=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,xd=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,_d=`float getShadowMask() {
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
}`,yd=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,vd=`#ifdef USE_SKINNING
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
#endif`,bd=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Md=`#ifdef USE_SKINNING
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
#endif`,Sd=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Td=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,wd=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Ad=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Ed=`#ifdef USE_TRANSMISSION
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
#endif`,Rd=`#ifdef USE_TRANSMISSION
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
#endif`,Cd=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Id=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Pd=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ld=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Dd=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Ud=`uniform sampler2D t2D;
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
}`,Nd=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Fd=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Bd=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Od=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,zd=`#include <common>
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
}`,kd=`#if DEPTH_PACKING == 3200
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
}`,Vd=`#define DISTANCE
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
}`,Gd=`#define DISTANCE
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
}`,Hd=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Wd=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Xd=`uniform float scale;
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
}`,qd=`uniform vec3 diffuse;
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
}`,Yd=`#include <common>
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
}`,Zd=`uniform vec3 diffuse;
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
}`,Jd=`#define LAMBERT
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
}`,$d=`#define LAMBERT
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
}`,jd=`#define MATCAP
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
}`,Kd=`#define MATCAP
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
}`,Qd=`#define NORMAL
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
}`,tp=`#define NORMAL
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
}`,ep=`#define PHONG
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
}`,np=`#define PHONG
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
}`,ip=`#define STANDARD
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
}`,rp=`#define STANDARD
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
}`,sp=`#define TOON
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
}`,op=`#define TOON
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
}`,ap=`uniform float size;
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
}`,lp=`uniform vec3 diffuse;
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
}`,cp=`#include <common>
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
}`,hp=`uniform vec3 color;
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
}`,up=`uniform float rotation;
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
}`,fp=`uniform vec3 diffuse;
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
}`,lt={alphahash_fragment:Du,alphahash_pars_fragment:Uu,alphamap_fragment:Nu,alphamap_pars_fragment:Fu,alphatest_fragment:Bu,alphatest_pars_fragment:Ou,aomap_fragment:zu,aomap_pars_fragment:ku,batching_pars_vertex:Vu,batching_vertex:Gu,begin_vertex:Hu,beginnormal_vertex:Wu,bsdfs:Xu,iridescence_fragment:qu,bumpmap_pars_fragment:Yu,clipping_planes_fragment:Zu,clipping_planes_pars_fragment:Ju,clipping_planes_pars_vertex:$u,clipping_planes_vertex:ju,color_fragment:Ku,color_pars_fragment:Qu,color_pars_vertex:tf,color_vertex:ef,common:nf,cube_uv_reflection_fragment:rf,defaultnormal_vertex:sf,displacementmap_pars_vertex:of,displacementmap_vertex:af,emissivemap_fragment:lf,emissivemap_pars_fragment:cf,colorspace_fragment:hf,colorspace_pars_fragment:uf,envmap_fragment:ff,envmap_common_pars_fragment:df,envmap_pars_fragment:pf,envmap_pars_vertex:mf,envmap_physical_pars_fragment:Af,envmap_vertex:gf,fog_vertex:xf,fog_pars_vertex:_f,fog_fragment:yf,fog_pars_fragment:vf,gradientmap_pars_fragment:bf,lightmap_pars_fragment:Mf,lights_lambert_fragment:Sf,lights_lambert_pars_fragment:Tf,lights_pars_begin:wf,lights_toon_fragment:Ef,lights_toon_pars_fragment:Rf,lights_phong_fragment:Cf,lights_phong_pars_fragment:If,lights_physical_fragment:Pf,lights_physical_pars_fragment:Lf,lights_fragment_begin:Df,lights_fragment_maps:Uf,lights_fragment_end:Nf,logdepthbuf_fragment:Ff,logdepthbuf_pars_fragment:Bf,logdepthbuf_pars_vertex:Of,logdepthbuf_vertex:zf,map_fragment:kf,map_pars_fragment:Vf,map_particle_fragment:Gf,map_particle_pars_fragment:Hf,metalnessmap_fragment:Wf,metalnessmap_pars_fragment:Xf,morphinstance_vertex:qf,morphcolor_vertex:Yf,morphnormal_vertex:Zf,morphtarget_pars_vertex:Jf,morphtarget_vertex:$f,normal_fragment_begin:jf,normal_fragment_maps:Kf,normal_pars_fragment:Qf,normal_pars_vertex:td,normal_vertex:ed,normalmap_pars_fragment:nd,clearcoat_normal_fragment_begin:id,clearcoat_normal_fragment_maps:rd,clearcoat_pars_fragment:sd,iridescence_pars_fragment:od,opaque_fragment:ad,packing:ld,premultiplied_alpha_fragment:cd,project_vertex:hd,dithering_fragment:ud,dithering_pars_fragment:fd,roughnessmap_fragment:dd,roughnessmap_pars_fragment:pd,shadowmap_pars_fragment:md,shadowmap_pars_vertex:gd,shadowmap_vertex:xd,shadowmask_pars_fragment:_d,skinbase_vertex:yd,skinning_pars_vertex:vd,skinning_vertex:bd,skinnormal_vertex:Md,specularmap_fragment:Sd,specularmap_pars_fragment:Td,tonemapping_fragment:wd,tonemapping_pars_fragment:Ad,transmission_fragment:Ed,transmission_pars_fragment:Rd,uv_pars_fragment:Cd,uv_pars_vertex:Id,uv_vertex:Pd,worldpos_vertex:Ld,background_vert:Dd,background_frag:Ud,backgroundCube_vert:Nd,backgroundCube_frag:Fd,cube_vert:Bd,cube_frag:Od,depth_vert:zd,depth_frag:kd,distanceRGBA_vert:Vd,distanceRGBA_frag:Gd,equirect_vert:Hd,equirect_frag:Wd,linedashed_vert:Xd,linedashed_frag:qd,meshbasic_vert:Yd,meshbasic_frag:Zd,meshlambert_vert:Jd,meshlambert_frag:$d,meshmatcap_vert:jd,meshmatcap_frag:Kd,meshnormal_vert:Qd,meshnormal_frag:tp,meshphong_vert:ep,meshphong_frag:np,meshphysical_vert:ip,meshphysical_frag:rp,meshtoon_vert:sp,meshtoon_frag:op,points_vert:ap,points_frag:lp,shadow_vert:cp,shadow_frag:hp,sprite_vert:up,sprite_frag:fp},O={common:{diffuse:{value:new xt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new nt},alphaMap:{value:null},alphaMapTransform:{value:new nt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new nt}},envmap:{envMap:{value:null},envMapRotation:{value:new nt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new nt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new nt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new nt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new nt},normalScale:{value:new F(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new nt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new nt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new nt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new nt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new xt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new xt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new nt},alphaTest:{value:0},uvTransform:{value:new nt}},sprite:{diffuse:{value:new xt(16777215)},opacity:{value:1},center:{value:new F(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new nt},alphaMap:{value:null},alphaMapTransform:{value:new nt},alphaTest:{value:0}}},sc={basic:{uniforms:pe([O.common,O.specularmap,O.envmap,O.aomap,O.lightmap,O.fog]),vertexShader:lt.meshbasic_vert,fragmentShader:lt.meshbasic_frag},lambert:{uniforms:pe([O.common,O.specularmap,O.envmap,O.aomap,O.lightmap,O.emissivemap,O.bumpmap,O.normalmap,O.displacementmap,O.fog,O.lights,{emissive:{value:new xt(0)}}]),vertexShader:lt.meshlambert_vert,fragmentShader:lt.meshlambert_frag},phong:{uniforms:pe([O.common,O.specularmap,O.envmap,O.aomap,O.lightmap,O.emissivemap,O.bumpmap,O.normalmap,O.displacementmap,O.fog,O.lights,{emissive:{value:new xt(0)},specular:{value:new xt(1118481)},shininess:{value:30}}]),vertexShader:lt.meshphong_vert,fragmentShader:lt.meshphong_frag},standard:{uniforms:pe([O.common,O.envmap,O.aomap,O.lightmap,O.emissivemap,O.bumpmap,O.normalmap,O.displacementmap,O.roughnessmap,O.metalnessmap,O.fog,O.lights,{emissive:{value:new xt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:lt.meshphysical_vert,fragmentShader:lt.meshphysical_frag},toon:{uniforms:pe([O.common,O.aomap,O.lightmap,O.emissivemap,O.bumpmap,O.normalmap,O.displacementmap,O.gradientmap,O.fog,O.lights,{emissive:{value:new xt(0)}}]),vertexShader:lt.meshtoon_vert,fragmentShader:lt.meshtoon_frag},matcap:{uniforms:pe([O.common,O.bumpmap,O.normalmap,O.displacementmap,O.fog,{matcap:{value:null}}]),vertexShader:lt.meshmatcap_vert,fragmentShader:lt.meshmatcap_frag},points:{uniforms:pe([O.points,O.fog]),vertexShader:lt.points_vert,fragmentShader:lt.points_frag},dashed:{uniforms:pe([O.common,O.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:lt.linedashed_vert,fragmentShader:lt.linedashed_frag},depth:{uniforms:pe([O.common,O.displacementmap]),vertexShader:lt.depth_vert,fragmentShader:lt.depth_frag},normal:{uniforms:pe([O.common,O.bumpmap,O.normalmap,O.displacementmap,{opacity:{value:1}}]),vertexShader:lt.meshnormal_vert,fragmentShader:lt.meshnormal_frag},sprite:{uniforms:pe([O.sprite,O.fog]),vertexShader:lt.sprite_vert,fragmentShader:lt.sprite_frag},background:{uniforms:{uvTransform:{value:new nt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:lt.background_vert,fragmentShader:lt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new nt}},vertexShader:lt.backgroundCube_vert,fragmentShader:lt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:lt.cube_vert,fragmentShader:lt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:lt.equirect_vert,fragmentShader:lt.equirect_frag},distanceRGBA:{uniforms:pe([O.common,O.displacementmap,{referencePosition:{value:new b},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:lt.distanceRGBA_vert,fragmentShader:lt.distanceRGBA_frag},shadow:{uniforms:pe([O.lights,O.fog,{color:{value:new xt(0)},opacity:{value:1}}]),vertexShader:lt.shadow_vert,fragmentShader:lt.shadow_frag}};sc.physical={uniforms:pe([sc.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new nt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new nt},clearcoatNormalScale:{value:new F(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new nt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new nt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new nt},sheen:{value:0},sheenColor:{value:new xt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new nt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new nt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new nt},transmissionSamplerSize:{value:new F},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new nt},attenuationDistance:{value:0},attenuationColor:{value:new xt(0)},specularColor:{value:new xt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new nt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new nt},anisotropyVector:{value:new F},anisotropyMap:{value:null},anisotropyMapTransform:{value:new nt}}]),vertexShader:lt.meshphysical_vert,fragmentShader:lt.meshphysical_frag};var pi=(1+Math.sqrt(5))/2,Yi=1/pi,ly=[new b(-pi,Yi,0),new b(pi,Yi,0),new b(-Yi,0,pi),new b(Yi,0,pi),new b(0,pi,-Yi),new b(0,pi,Yi),new b(-1,1,-1),new b(1,1,-1),new b(-1,1,1),new b(1,1,1)];var cy=new Float32Array(16),hy=new Float32Array(9),uy=new Float32Array(4);var fy={[ya]:va,[ba]:Ta,[Ma]:wa,[mr]:Sa,[va]:ya,[Ta]:ba,[wa]:Ma,[Sa]:mr};var{PI:dp,cos:my,sin:gy}=Math,xy=2*dp,oc=[["#a31026","#570b1d","#ffcd76",16761691,7540005],["#0b596b","#083047","#fdeccb",16772288,738385],["#cc7b34","#934324","#ffeea7",11410480,8856360],["#175542","#092e32","#f6cc77",15091769,8598057],["#ffdfa9","#eab573","#a42638",11868722,7607596],["#f29aa2","#8e3c59","#ffe8ef",16761298,7087430],["#71b8c5","#24566b","#e9fbff",12053759,1458778],["#efc46f","#9a5628","#fff1b6",16767083,7156254],["#9d87d3","#4b356f","#f0e6ff",14203135,3613780],["#d886b6","#703a65","#ffe4f4",16759005,5514829],["#6ab28d","#275b4b","#e2ffe9",11923906,1918521],["#ef916d","#843f34","#ffe4d6",16756877,5907743]];var{sin:pp,cos:mp,PI:Ua}=Math,gp=Ua*2;function Ot(o=161225){let t=o>>>0,e=()=>(t=Math.imul(t,1664525)+1013904223>>>0)/4294967296;return e.state=()=>t,e.skip=n=>{let i=1664525,r=1013904223;for(;n>0;n>>>=1)n&1&&(t=Math.imul(i,t)+r>>>0),r=Math.imul(i+1,r)>>>0,i=Math.imul(i,i)>>>0},e}function _n(o,t,e,n,i=4,r=.31,s=0){o.beginPath();for(let a=0;a<2*i;a++){let l=Ua*a/i+s,c=(a%2?r:1)*n;o.lineTo(t+c*pp(l),e-c*mp(l))}o.closePath()}function He(o,t,e,n){o.beginPath(),o.arc(t,e,n,0,gp)}function Qs(o,t,e,n,i,r){o.beginPath(),o.roundRect(t,e,n,i,r)}function Or(o,t,e,n,i,r=1){o.save(),o.translate(t,e),o.scale(n,n),o.strokeStyle=i,o.lineWidth=r,o.lineCap="round";for(let s=0;s<6;s++){o.rotate(Ua/3),o.beginPath(),o.moveTo(0,0),o.lineTo(0,-10);for(let a of[-1,1])o.moveTo(0,-5),o.lineTo(a*2.8,-8),o.moveTo(0,-2),o.lineTo(2.1*a,-3.5);o.stroke()}o.restore()}function zn(o,t,e,n=.16,i=5){o.save(),o.globalAlpha=n;for(let r=0;r<e;r+=i)o.fillStyle="#fff1c7",o.fillRect(0,r,t,1.7),o.fillStyle="#190610",o.fillRect(0,r+2,t,1.5);for(let r=0;r<t;r+=i)o.fillStyle="#fffff7",o.fillRect(r,0,1,e),o.fillStyle="#1d100d",o.fillRect(r+2.5,0,1,e);o.restore()}function xp(o,t){let e=[12500,3100,450][o],n=new Float32Array(e*3),i=new Float32Array(e*3),r=new b,s=new xt,a=[11060991,16768950,16777215,7909375].map(l=>new xt(l));for(let l=0;l<e;l++)r.randomDirection().multiplyScalar(410).toArray(n,3*l),s.copy(a[Math.floor(t()*a.length)]).multiplyScalar(.34+t()*.65).toArray(i,3*l);return{a:n,b:i}}function _p(o){let e=new b,n=new Float32Array(3*21700),i=new Float32Array(3*21700),r=[9030399,16771515,11978239,15193087].map(a=>new xt(a)),s=new Float32Array(21700*3);for(let a=0;a<21700;a++){let l=o()*Math.PI*2,c=Math.sin(l),h=-Math.cos(l),u=.18*c-.155*h+(o()+o()+o()-1.5)*(a%3?.13:.32);e.set(c,u,h).normalize().multiplyScalar(375+o()*25).toArray(n,3*a),i[a*3]=o(),i[a*3+1]=o()*6.28,i[a*3+2]=o(),r[a%4].toArray(s,3*a)}return{p:n,f:i,rgb:s}}var ac=[[[-.256,-.426],[-.19,-.393],[-.132,-.472],[-.067,-.424],[.013,-.514]],[[.008,-.102],[.093,-.068],[.186,-.088],[.256,-.064],[.344,-.122],[.285,-.232],[.196,-.2],[.256,-.064]],[[-.248,-.201],[-.084,-.152],[-.162,-.054],[-.19,-.039],[-.218,-.024],[-.296,.12],[-.093,.149],[-.162,-.054]],[[-.248,-.201],[-.218,-.024]],[[.056,.134],[.145,.202],[.267,.132],[.175,.077],[.056,.134],[.143,.262]]];function yp(){let o=(...d)=>new b(...d),t=d=>(d=Math.max(0,Math.min(d,1)),d*d*(3-2*d)),e=3*(10420+ac.reduce((d,p)=>d+p.length,0)),n=[],i=new Float32Array(e),r=new Float32Array(e),s=new Float32Array(e),a=Ot(147627),l=o(),c=new xt,h=0,u=[9428223,16772022,13950207,8370943,16771051].map(d=>new xt(d));function f(d,p,m,g,x,_=0){l.set(d,p,m).normalize().multiplyScalar(342).toArray(i,h),r[h]=g,r[h+1]=a()*6.28,r[h+2]=_,c.copy(u[Math.floor(a()*u.length)]).multiplyScalar(x).toArray(s,h),h+=3}for(let d=0;d<10420;d++){let p=a()*1.95-.975,m=(a()+a()+a()-1.5)*.45+.075-.32*p,g=Math.sqrt(1-m*m-p*p);if(!(g>.46))continue;let x=a()**12;f(m,g,p,1+x*1.83+9*(x>.992),(.067+.587*x)*t((g-.46)*4))}for(let d of ac){let p=null;for(let[m,g]of d){let x=o(m,Math.sqrt(1-m*m-g*g),g).multiplyScalar(345);p&&n.push(...p.toArray(),...x.toArray()),f(...x.toArray(),2.2+1.3*a(),1,1),p=x}}return{seg:new Float32Array(n),a:i,b:r,c:s,cursor:h}}function Na(o,t){let e=new Yt(o,t,96),{position:n,normal:i,uv:r}=e.attributes;e.computeBoundingSphere();let{center:s,radius:a}=e.boundingSphere;return{position:n.array,normal:i.array,uv:r.array,index:e.index.array,bounds:[...s.toArray(),a]}}function Fa(o=1691389906){let t=Ot(o),e=0,n=()=>(e++,t()),i=[0,1,2].map(s=>xp(s,n)),r=_p(n);return{seed:o,draws:e,layers:i,dust:r,chart:yp(),earth:Na(49,144),air:Na(52.4,144),moon:Na(4.16,128)}}var lc;function vp(){let o=new ai(1,1,1,5,5,5),t=o.attributes.position,e=t.count,n=new Int8Array(3*e),i=new Float64Array(3*e),r=new Uint8Array(2*e),s=new Uint8Array(2*e),a=new Uint8Array(2*e),l=new Float64Array(2*e),c=new b,h=new b,u=new b;for(let f=0;f<e;f++){c.fromBufferAttribute(t,f);for(let x=0;x<3;x++){let _=c.getComponent(x),y=Math.sign(_);n[3*f+x]=y,c.setComponent(x,_-y*.1)}c.normalize().toArray(i,3*f);let d=Math.floor(f/36),p=d>>1;h.set(0,0,0).setComponent(p,d%2?-1:1);let m=p===0?2:0,g=p===1?2:1;s[2*f]=+(d!==0&&d!==5),s[2*f+1]=+(d!==2);for(let x=0;x<2;x++){let _=2*f+x,y=x?g:m;r[_]=y,u.copy(c).setComponent(x?m:g,0).normalize(),a[_]=+(u.getComponent(y)>0),l[_]=1-u.angleTo(h)/(Math.PI/4)}}return{signs:n,normal:i,axes:r,reverse:s,outer:a,angle:l,source:o}}function cc(o,t,e,n){lc??=vp();let{signs:i,normal:r,axes:s,reverse:a,outer:l,angle:c,source:h}=lc,u=Math.min(n,o/2,t/2,e/2),f=[o*.5-u,t*.5-u,e*.5-u],d=Math.PI*.5*u,p=[],m=[];for(let y=0;y<3;y++){let v=2*f[y];p[y]=.5*d/(d+v),m[y]=v/(d+v)}let g=new Float32Array(r.length),x=new Float32Array(c.length);for(let y=0;y<g.length;y++)g[y]=f[y%3]*i[y]+r[y]*u;for(let y=0;y<x.length;y++){let v=s[y],T=p[v],C=c[y],U=l[y]?C*T:m[v]+T+T*(1-C);x[y]=a[y]?1-U:U}let _=new ht;_.setIndex(h.index.clone()),_.setAttribute("position",new Et(g,3)),_.setAttribute("normal",new Et(new Float32Array(r),3)),_.setAttribute("uv",new Et(x,2));for(let y of h.groups)_.addGroup(y.start,y.count,y.materialIndex);return _}function uc(o,t=!1){let e=o[0].index!==null,n=new Set(Object.keys(o[0].attributes)),i=new Set(Object.keys(o[0].morphAttributes)),r={},s={},a=o[0].morphTargetsRelative,l=new ht,c=0;for(let h=0;h<o.length;++h){let u=o[h],f=0;if(e!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let d in u.attributes){if(!n.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+d+'" attribute exists among all geometries, or in none of them.'),null;r[d]===void 0&&(r[d]=[]),r[d].push(u.attributes[d]),f++}if(f!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let d in u.morphAttributes){if(!i.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;s[d]===void 0&&(s[d]=[]),s[d].push(u.morphAttributes[d])}if(t){let d;if(e)d=u.index.count;else if(u.attributes.position!==void 0)d=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,d,h),c+=d}}if(e){let h=0,u=[];for(let f=0;f<o.length;++f){let d=o[f].index;for(let p=0;p<d.count;++p)u.push(d.getX(p)+h);h+=o[f].attributes.position.count}l.setIndex(u)}for(let h in r){let u=hc(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,u)}for(let h in s){let u=s[h][0].length;if(u===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let f=0;f<u;++f){let d=[];for(let m=0;m<s[h].length;++m)d.push(s[h][m][f]);let p=hc(d);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(p)}}return l}function hc(o){let t,e,n,i=-1,r=0;for(let c=0;c<o.length;++c){let h=o[c];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(i===-1&&(i=h.gpuType),i!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}let s=new t(r),a=new Et(s,e,n),l=0;for(let c=0;c<o.length;++c){let h=o[c];if(h.isInterleavedBufferAttribute){let u=l/e;for(let f=0,d=h.count;f<d;f++)for(let p=0;p<e;p++){let m=h.getComponent(f,p);a.setComponent(f+u,p,m)}}else s.set(h.array,l);l+=h.count*e}return i!==void 0&&(a.gpuType=i),a}var{sin:w,cos:L,PI:A,pow:Yy,sqrt:Zy,abs:Oa,max:Mp,min:Sp}=Math,$=A*2,We=(o,t=0,e=1)=>Sp(e,Mp(t,o)),$e=o=>We(o)**2*(3-2*We(o)),mi=Ot(122524);var S=(...o)=>new b(...o),za=new yr,Tp=new ki(62,1,.025,850);Tp.rotation.order="YXZ";function zr(o,t,e=0,n=0,i=0){return o.add(t),t.position.set(e,n,i),t}var M=(o,...t)=>zr(o,new Ee,...t),N=(o,t={})=>new Ur({color:o,specular:3352098,shininess:32,...t}),K=(o,t={})=>new Je({color:o,...t}),Y=(o,t,e,...n)=>zr(o,new _r(t,e),...n),to=new Map;function ee(o,t){return to?(to.has(o)||to.set(o,t()),to.get(o)):t()}var wp=new ai,Ap=new Yt(1,20,14),Ep=new Qt;function I(o,t,e,n,i,r,s,a,l=0){let c=Y(o,l?ee([e,n,i,l].join(),()=>cc(e,n,i,l)):wp,t,r,s,a);return l||c.scale.set(e,n,i),c}function le(o,t,e,...n){let i=Y(o,Ap,t,...n);return i.scale.setScalar(e),i}function ft(o,t,e,n,i,r,s,a,l=36){return Y(o,ee("c"+[e,n,i,l].join(),()=>new Nn(e,n,i,l)),t,r,s,a)}function Pe(o,t,e,n,...i){return Y(o,ee("r"+e+","+n,()=>new fi(e,n,8,48)),t,...i)}function me(o,t,e,n,...i){let r=Y(o,Ep,t,...i);return r.scale.set(e,n,1),r}function ut(o,t,e,n=.01,i=!1,r=e.length*3){let s=new Fn(e,i);return Y(o,new Dr(s,r,n,6,i),t)}function Rp(o,t,e,n){let[i,r,s,,a,l,c,,h,u,f,,d,p,m,g]=n.elements,x=1/g;for(let _=0,y=e;_<o.length;_+=3){let v=o[_],T=o[_+1],C=o[_+2];t[y++]=(i*v+a*T+h*C+d)*x,t[y++]=(r*v+l*T+u*C+p)*x,t[y++]=(s*v+c*T+f*C+m)*x}}function Cp(o,t,e,n){let[i,r,s,a,l,c,h,u,f]=n.elements;for(let d=0,p=e;d<o.length;d+=3){let m=o[d],g=o[d+1],x=o[d+2],_=i*m+a*g+h*x,y=r*m+l*g+u*x,v=s*m+c*g+f*x,T=1/(Math.sqrt(_*_+y*y+v*v)||1);t[p++]=_*T,t[p++]=y*T,t[p++]=v*T}}function ka(o,t){let e=o[0].geometry,n=Object.keys(e.attributes);if(!n.includes("position")||n.some(f=>!["position","normal","uv","color"].includes(f)))return;let i=0,r=0;for(let f of o){let d=f.geometry,p=d.attributes;if(Object.keys(p).length!==n.length||d.morphAttributes.position||d.isInstancedBufferGeometry||n.some(m=>!p[m]?.isBufferAttribute||p[m].normalized||p[m].itemSize!==e.attributes[m].itemSize||p[m].array.constructor!==Float32Array||p[m].count!==p.position.count))return;i+=p.position.count,r+=d.index?.count??p.position.count}let s=new ht,a=new Ft,l=new nt,c=i>=65535?new Uint32Array(r):new Uint16Array(r);for(let f of n){let d=e.attributes[f].itemSize;s.setAttribute(f,new Et(new Float32Array(i*d),d))}let h=0,u=0;for(let f of o){let d=f.geometry,p=d.attributes.position.count;a.multiplyMatrices(t,f.matrixWorld),l.getNormalMatrix(a);for(let m of n){let g=d.attributes[m],x=s.attributes[m].array;m==="position"?Rp(g.array,x,3*h,a):m==="normal"?Cp(g.array,x,3*h,l):x.set(g.array,h*g.itemSize)}if(d.index){let m=d.index.array;for(let g=0;g<m.length;g++)c[u++]=h+m[g]}else for(let m=0;m<p;m++)c[u++]=h+m;h+=p}return s.setIndex(new Et(c,1)),s}function at(o,t=!1){o.updateWorldMatrix(!0,!0);let e=o.matrixWorld.clone().invert(),n=new Map;o.traverse(i=>{if(!i.isMesh||i.material.transparent||i.userData.keep)return;for(let s=i.parent;s&&s!==o;s=s.parent)if(s.userData.keep)return;let r=n.get(i.material)||[];r.push(i),n.set(i.material,r)});for(let[i,r]of n){if(r.length<2)continue;let s=t&&ka(r,e),a=s?null:r.map(l=>{let c=l.geometry,h=!t&&c.index?c.toNonIndexed():new ht().copy(c);if(t&&!h.index){let u=h.attributes.position.count,f=u>65535?new Uint32Array(u):new Uint16Array(u);for(let d=0;d<u;d++)f[d]=d;h.setIndex(new Et(f,1))}return h.applyMatrix4(new Ft().multiplyMatrices(e,l.matrixWorld)),h});for(let l of r){let c=l.parent;for(l.removeFromParent();c&&c!==o&&c.isGroup&&!c.children.length&&!c.name&&!Object.keys(c.userData).length;){let h=c.parent;c.removeFromParent(),c=h}}Y(o,s||uc(a),i)}}function St(o,t,e){let n=typeof document>"u"?new OffscreenCanvas(o,t):document.createElement("canvas");n.width=o,n.height=t,e(n.getContext("2d"),o,t);let i=new Mr(n);return i.colorSpace=xe,i.anisotropy=12,i}var fc=o=>St(128,128,t=>{let e=t.createRadialGradient(64,64,0,64,64,64);o.forEach(([n,i])=>e.addColorStop(n,"rgba(255,255,255,"+i+")")),t.fillStyle=e,t.fillRect(0,0,128,128)}),dc=fc([[0,1],[.08,.8],[.19,.38],[.4,.12],[.7,.032],[1,0]]),pc=fc([[0,1],[.35,.8],[.65,.33],[1,0]]),Ba=new Map;function _t(o,t,e,n,i,r,s=.58){let a=t+"-"+s;Ba.has(a)||Ba.set(a,new Gi({map:dc,color:t,opacity:s,blending:de,depthWrite:!1}));let l=zr(o,new br(Ba.get(a)),n,i,r);return l.scale.setScalar(e),l}function kr(o,t,e,n,i,r=590600,s=.88,a=.012){let l=K(r,{transparent:!0,map:pc,opacity:s,depthWrite:!1,blending:r===590600?pr:de}),c=me(o,l,n,i,t,a,e);return c.rotation.x=-A/2,c}var gi=N(16771267),eo=N(11364152,{specular:16760448,shininess:45}),Jy=N(2433840),no=N(12915753),io=N(8010789),ro=N(16759109,{specular:16772544,shininess:50}),so=K(16770732),$y=K(8911085),Va=St(512,256,o=>{let t=o.createLinearGradient(0,0,0,256);["#fff1cb","#895b3a","#251412","#150e12","#ffb662"].forEach((e,n)=>t.addColorStop(n*.25,e)),o.fillStyle=t,o.fillRect(0,0,512,256),o.fillStyle="#f5fcff",o.fillRect(155,42,103,77),o.fillStyle="#a3cbff",o.fillRect(300,95,139,21);for(let e=0;e<60;e++)o.fillStyle="#ffedb4",o.fillRect(mi()*512,mi()*168,mi()*10,mi()*9)});Va.mapping=Br;var mc={halo:dc,soft:pc,env:Va},je=o=>N(o,{specular:16775406,shininess:90,envMap:Va,combine:qi,reflectivity:.32}),Vr=je(14813220),Zi=je(16755485),oo=je(554873);function Ga(o,t,e,n,...i){return zr(o,new Fr(t,e,n,1.65),...i)}var gc=[[-1.179,1.352,.447,-.082],[-.788,-.387,.421,.641],[.698,-1.831,.418,-.288],[2.991,.142,.439,-.355],[1.006,.839,.454,-.29],[-2.683,3.086,.424,1.691],[1.361,1.939,.395,-.538],[-.674,1.706,.398,.305],[-.769,-1.686,.383,.752],[.78,-.989,.398,-.549],[2.958,.899,.392,-.187],[-1.753,3.142,.388,1.759],[1.944,2.373,.394,-.964]];var Ip=[{h:1.545,d:.923,ink:"#325280",paper:"#f7e8cc",trim:"#eeb339",en:"DIMOO WORLD × PIXAR",pins:[[306,246],[735,276],[735,1006],[307,958],[469,193],[897,225],[897,870]]},{h:1.815,d:1.022,ink:"#a6242c",paper:"#f8efd7",trim:"#225039",en:"WISHES COME TRUE",pins:[[379,302],[691,324],[688,938],[377,904],[514,264],[822,284],[818,834]]},{h:1.515,d:.873,ink:"#365342",paper:"#c1e5ea",trim:"#f06536",en:"FARM TALES",pins:[[296,239],[742,271],[743,1012],[296,962],[467,188],[903,219],[903,880]]},{h:1.535,d:.931,ink:"#514442",paper:"#e4e1de",trim:"#998883",en:"I’m Zsiga",pins:[[315,258],[729,282],[728,987],[315,940],[468,213],[885,240],[882,881]]},{h:1.291,d:.986,ink:"#965b4b",paper:"#f8e1c6",trim:"#c9836f",en:"Crush on Coffee",pins:[[266,285],[742,315],[740,991],[266,949],[463,211],[934,240],[932,846]]},{h:1.561,d:.822,ink:"#59352f",paper:"#b9d5d2",trim:"#edcf92",en:"THE SECRET THEATRE CLUB",pins:[[304,224],[750,255],[746,1023],[300,974],[448,179],[903,209],[897,905]]},{h:1.54,d:.996,ink:"#ab3413",paper:"#ffee61",trim:"#ee6429",en:"VACATION MODE ON",pins:[[291,259],[727,286],[725,998],[291,951],[469,201],[911,226],[907,856]]},{h:1.45,d:.978,ink:"#784226",paper:"#faf1e3",trim:"#598cac",en:"BETWEEN PLACES",pins:[[383,361],[699,383],[699,876],[383,843],[515,324],[818,346],[818,777]]},{h:.86,d:1,ink:"#faf0c6",paper:"#34517a",trim:"#e0ae62",en:"WISH UPON A STAR"}];function Ha(o,t,e,n=2.5){let[i,r,s,a]=e,l=r[0]-s[0],c=r[1]-s[1],h=a[0]-s[0],u=a[1]-s[1],f=i[0]-r[0]+s[0]-a[0],d=i[1]-r[1]+s[1]-a[1],p=l*u-h*c,m=(f*u-h*d)/p,g=(l*d-f*c)/p,x=n/Math.hypot(i[0]-r[0],i[1]-r[1]),_=n/Math.hypot(i[0]-a[0],i[1]-a[1]),y=new Qt(o,t,12,12),v=y.attributes.uv;for(let T=0;T<v.count;T++){let C=x+v.getX(T)*(1-2*x),U=_+(1-v.getY(T))*(1-2*_),D=1+m*C+g*U,V=G=>(i[G]*(1-C-U)+(1+m)*C*r[G]+(1+g)*U*a[G])/D/1200;v.setXY(T,V(0),1-V(1))}return y}var xi=N(16379864,{specular:920072}),Ji=N(15127471,{specular:1051399}),Wa=N(13942432,{specular:1050884}),ev=N(16115400,{specular:12163169,transparent:!0,opacity:.69,depthWrite:!1});function xc(o,t,e,n){let i=M(o,t*.489,e-.02,0),r=ee("flap"+n,()=>{let a=new Ce,l=n*.472,c=.32;return a.moveTo(0,-l),a.lineTo(.245,-l+.02),a.quadraticCurveTo(c,-l+.035,c,-l+.093),a.lineTo(c,l-.11),a.quadraticCurveTo(c,l-.048,c-.042,l-.034),a.lineTo(0,l),a.closePath(),new Ge(a,{depth:.012,bevelEnabled:!1})}),s=Y(i,r,Ji);return s.rotation.x=-A*.5,s.scale.x=-t,i}function Pp(o,t,e,n,i){o.updateWorldMatrix(!0,!0);let r=o.matrixWorld.clone().invert(),s=[];for(let a of[xi,n]){let l=[t,e].map(h=>h.children.find(u=>u.material===a));if(l.includes(void 0))continue;let c=ee("folded-"+i+"-"+a.id,()=>ka(l,r));c&&s.push({parts:l,batch:Y(o,c,a)})}return s}function Lp(o,t,e){let[,,,n,i,r,s]=e,{h:a,d:l,pins:c}=Ip[t],[h,u,f,d,p,m,g]=c,x=M(o),_=M(x);x.name="Open carton",_.name="Cardboard walls";let y=.012,v=l/2;I(_,xi,.99,a,y,0,a/2,v-.006),I(_,xi,.99,a,y,0,a/2,-v+.006);for(let J of[-1,1])I(_,xi,y,a,l-.012,J*.494,a/2,0);I(_,Ji,.996,.018,l-.016,0,.009,0),I(_,Wa,.956,.016,l-.03,0,.026,0),I(_,Ji,.091,a-.054,.004,-.436,a/2,-v+.015),Y(_,ee("photo0-"+t,()=>Ha(1,a,[h,u,f,d])),n,0,a/2,v+9e-4),Y(_,ee("photo1-"+t,()=>Ha(l,a,[u,m,g,f])),n,.5009,a/2,0).rotation.y=A/2,me(_,i,1,a,0,a/2,-v-9e-4).rotation.y=A,me(_,r,l,a,-.5009,a/2,0).rotation.y=-A/2;let T=M(_,0,-.0014,0);I(T,s,1,.005,l,0,0,0),I(T,Wa,.996,.002,.014,0,-.0035,0),at(_,!0);let C=M(x,0,a,-v);C.name="Top flap",I(C,xi,1,.012,l,0,.006,v),Y(C,ee("photo2-"+t,()=>Ha(1,l,[p,m,u,h],3.5)),n,0,.013,v).rotation.x=-A/2;let U=M(C,0,.006,l-.027);I(U,Ji,.89,.184,.009,0,-.084,0,.004),I(U,xi,.839,.048,.009,0,-.182,0,.004);let D=[xc(x,-1,a,l),xc(x,1,a,l)],V=[U,...D,..._.children.filter(J=>J.isMesh&&J.material===Ji)];for(let J of V)J.visible=!1;let G=Pp(x,_,C,n,t);return{carton:x,lid:C,tuck:U,tabs:D,inner:V,pairs:G}}function _c(o){return gc.slice(0,8).map(([t,e,n,i],r)=>{let s=new Ee;s.position.set(t,.016,e),s.rotation.y=i;let a=M(s);a.scale.setScalar(n);let l=[xi,Ji,Wa,N(0),N(0),N(0),N(0)],c=Lp(a,r,l),h=[],u=new Map([[a,-1]]),f=d=>u.get(d);return c.carton.traverse(d=>{u.set(d,h.length);let p=d.isMesh?l.indexOf(d.material):-1;if(d.isMesh&&p<0)throw Error("Carton finish not registered");h.push({parent:f(d.parent),geo:d.isMesh?o(d.geometry):null,paint:p,p:d.position.toArray(),q:d.quaternion.toArray(),s:d.scale.toArray(),name:d.name,visible:d.visible})}),{list:h,lid:f(c.lid),tuck:f(c.tuck),tabs:c.tabs.map(f),inner:c.inner.map(f),pairs:c.pairs.map(({parts:d,batch:p})=>[...d.map(f),f(p)])}})}var Xa=384*3;function yc(o){let t=o.geometry;if(!o.isMesh||o.children.length||o.userData.keep||o.material.transparent||!t.attributes.position?.isBufferAttribute||t.attributes.position.itemSize!==3||!t.index||t.index.count<18e3||t.groups.length||t.drawRange.start||t.drawRange.count!==1/0)return;let e=t.attributes.position.array,n=t.index.array,i=new Float32Array(6*Math.ceil(n.length/Xa));for(let r=0,s=0;r<n.length;r+=Xa,s+=6){let a=1/0,l=a,c=a,h=-a,u=-a,f=-a,d=Math.min(n.length,r+Xa);for(let p=r;p<d;p++){let m=n[p]*3;a=Math.min(a,e[m]),h=Math.max(h,e[m]),l=Math.min(l,e[m+1]),u=Math.max(u,e[m+1]),c=Math.min(c,e[m+2]),f=Math.max(f,e[m+2])}i[s]=a,i[s+1]=l,i[s+2]=c,i[s+3]=h,i[s+4]=u,i[s+5]=f}return i}function vc(o,t){let e=new Float32Array(o.length);for(let n=0;n<t.length;n+=3){let i=t[n]*3,r=t[n+1]*3,s=t[n+2]*3,a=o[s]-o[r],l=o[s+1]-o[r+1],c=o[s+2]-o[r+2],h=o[i]-o[r],u=o[i+1]-o[r+1],f=o[i+2]-o[r+2],d=l*f-c*u,p=c*h-a*f,m=a*u-l*h;for(let g=n;g<n+3;g++){let x=t[g]*3;e[x]+=d,e[x+1]+=p,e[x+2]+=m}}for(let n=0;n<e.length;n+=3){let i=e[n],r=e[n+1],s=e[n+2],a=1/(Math.sqrt(i*i+r*r+s*s)||1);e[n]=i*a,e[n+1]=r*a,e[n+2]=s*a}return e}var dv=Ot(2109);function bc(o,t,e,n){let i=(o+1)*(t+1),r=new Float32Array(i*3),s=new Float32Array(i*2),a=0,l=0;for(let u=0;u<=t;u++)for(let f=0;f<=o;f++){let d=f/o,p=u/t,[m,g,x,_=d,y=p]=e(d,p,f,u);r[a++]=m,r[a++]=g,r[a++]=x,s[l++]=_,s[l++]=y}let c=ee("grid"+[o,t,n].join(),()=>{let u=i>=65535?Uint32Array:Uint16Array,f=new u(o*t*6),d=0;for(let p=0;p<t;p++)for(let m=0;m<o;m++){let g=p*(o+1)+m,x=g+1,_=g+o+1,y=_+1;f[d++]=g,f[d++]=n?y:x,f[d++]=n?x:y,f[d++]=g,f[d++]=n?_:y,f[d++]=n?y:_}return new Et(f,1)}),h=new ht;return h.setAttribute("position",new Et(r,3)),h.setAttribute("uv",new Et(s,2)),h.setAttribute("normal",new Et(vc(r,c.array),3)),h.setIndex(c),h}function Ct(o,t,e,n,i,r=!1){return Y(o,bc(e,n,i,r),t)}function Mc(o,t,e,n){let i=[];e=Math.min(e,o*.4999,t*.4999);for(let r=0;r<4;r++)for(let s=0;s<=n;s++){let a=(r+s/n)*A/2,l=L(a),c=w(a);i.push([(r===1||r===2?-1:1)*(o/2-e)+e*l,(r>1?-1:1)*(t/2-e)+e*c,l,c])}return i}function Sc(o,t,e,n,i,r,s=0,a=0,l=0,c=12){let h=ee("profile"+[e,n,i,c,r].join(),()=>{let u=Mc(e,n,i,c);return bc(u.length,r.length-1,(f,d,p,m)=>{let[g,x,_,y]=u[p%u.length],[v,T]=r[m];return[g+_*v,x+y*v,T,f*(e+n)*.66,d]},!1)});return Y(o,h,t,s,a,l)}function $t(o,t,e,n,i,r,s,a,l,c=r,h=10,u=8){let f=[];for(let d=0;d<=u;d++)f.push([r*L($*d/u),c*w($*d/u)]);return Sc(o,t,e,n,i,f,s,a,l,h)}function dt(o,t,e,n,i,r,s,a,l,c,h=12){let u=r*.5,f=s*.5,d=Math.min(.027,u*.48,f*.54);return Sc(o,t,e,n,i,[[u-d,-f],[u,-f+d],[u,f-d],[u-.28*d,f-.28*d],[u-d,f],[-u+d,f],[-u+.28*d,f-.28*d],[-u,f-d],[-u,-f+d],[-u+d,-f],[u-d,-f]],a,l,c,h)}function R(o,t,e,n,i,r,s,a,l=.05,c=.012,h=6){let u=ee("panel"+[e,n,i,l,c,h].join(),()=>Dp(e,n,i,l,c,h));return Y(o,u,t,r,s,a)}function Dp(o,t,e,n,i,r){n=Math.min(o*.499,t*.499,n);let s=Math.min(i,e*.49,n*.9),a=Mc(o,t,n,r),l=[[-s,-e*.5],[-.29*s,-e*.5+.29*s],[0,-e*.5+s],[0,e*.5-s],[-.29*s,e*.5-.29*s],[-s,e*.5]],c=[],h=[],u=[],f=[];function d(m,g,x,_,y,v){c.push(m,g,x),h.push(_,y,v),u.push(.5+m/o,.5+g/t)}for(let m=0;m<l.length;m++){let[g,x]=l[m],_=[-A/2,-A/4,0,0,A/4,A/2][m];for(let y=0;y<a.length;y++){let[v,T,C,U]=a[y],D=m*a.length+y,V=m*a.length+(y+1)%a.length;if(d(v+C*g,T+U*g,x,C*L(_),U*L(_),w(_)),m){let G=a.length;f.push(D-G,V-G,V,V,D,D-G)}}}for(let m of[-1,1]){let g=c.length/3,x=m===1?a.length*(l.length-1):0;d(0,0,m*e*.5,0,0,m);for(let _=0;_<a.length;_++){let y=x+_,v=x+(_+1)%a.length;m>0?f.push(g,y,v):f.push(g,v,y)}}let p=new ht;return p.setAttribute("position",new j(c,3)),p.setAttribute("normal",new j(h,3)),p.setAttribute("uv",new j(u,2)),p.setIndex(f),p}function rt(o,t,e,n,i,r,s,a,l=.05,c=.013,h=6){let u=R(o,t,e,n,i,r,s,a,l,c,h);return u.rotation.x=-A/2,u}function H(o,t,e,n,i,r,s=.012,a=10){let l=Y(o,ee("stud"+[e,s,a].join(),()=>new Nn(e*.91,e,s,a)),t,n,i,r);return l.rotation.x=A/2,l}function q(o,t,e,n,i,r,s,a,l=16){let c=Y(o,ee("ellipsoid"+l,()=>new Yt(1,l,Math.max(5,Math.round(l*.66)))),t,e,n,i);return c.scale.set(r,s,a),c}function Q(o,t,e,n,i,r=i,s=10){let a=n.clone().sub(e),l=a.length(),c=Y(o,ee("rod"+[r,i,l,s].join(),()=>new Nn(r,i,l,s)),t);return c.position.lerpVectors(e,n,.5),c.quaternion.setFromUnitVectors(S(0,1,0),a.normalize()),c}function zt(o,t,e,n=0,i=0,r=0,s=32){return Y(o,new Pr(e.map(([a,l])=>new F(a,l)),s),t,n,i,r)}function tt(o,t,e,n,i,r,s,a=84,l=8){return Y(o,ee("torus"+[e,n,l,a].join(),()=>new fi(e,n,l,a)),t,i,r,s)}function Pt(o,t,e,n,i,r,s,a=8,l=.38){let c=[],h=[],u=[];for(let p=0;p<a*2;p++){let m=p*A/a,g=e*(p%2?l:p%4===2?.69:1);c.push(g*w(m),g*L(m),0),h.push(.5+w(m)*.5,.5+L(m)*.5);let x=(p+1)%(a*2);u.push(2*a,x,p,2*a+1,p,x)}c.push(0,0,n,0,0,-n*.5),h.push(.5,.5,.5,.5);let f=new ht;f.setAttribute("position",new j(c,3)),f.setAttribute("uv",new j(h,2)),f.setIndex(u);let d=Y(o,f.toNonIndexed(),t,i,r,s);return d.geometry.computeVertexNormals(),d}function Tc(o,t,e,n,i,r,s,a=.014){for(let l of[-1,1])for(let c of[-1,1])H(o,t,a,i+l*e*.5,r+c*n*.5,s,.01,6)}function Up(o,t,e,n){return St(o,t,(i,r,s)=>{n&&(i.fillStyle=n,i.fillRect(0,0,r,s)),i.textAlign="center",i.textBaseline="middle";for(let[a,l,c,h,u="#ffdb96",f="bold",d="Arial, Microsoft YaHei, sans-serif"]of e)i.fillStyle=u,i.font=f+" "+s*h+"px "+d,i.fillText(a,r*l,s*c,r*.965)})}function ce(o,t,e,n,i,r,s,a=null,l=768,c=!1){let h=[l,Math.max(68,Math.round(l*e/t)),s,a],u=typeof document>"u"&&!a&&!globalThis.navigator?.userAgentData?.brands?.some(p=>p.brand==="Chromium"),f=u?new ae:Up(...h);u&&(f.userData.letters=h);let d={map:f,alphaTest:a?0:.29,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1};return me(o,c?K(16777215,d):N(16777215,d),t,e,n,i,r)}var qa=new Map;function yn(o,t,e,n,i,r,s=.65,a=1248011){let l=[s,a].join(":");if(!qa.has(l)){let c=St(128,128,h=>{let u=h.createRadialGradient(64,64,0,64,64,64);for(let[f,d]of[[0,1],[.27,.91],[.57,.47],[.84,.08],[1,0]])u.addColorStop(f,"rgba(255,255,255,"+d+")");h.fillStyle=u,h.fillRect(0,0,128,128)});qa.set(l,K(a,{map:c,transparent:!0,opacity:s,depthWrite:!1}))}return me(o,qa.get(l),t,e,n,i,r)}function $i(o){o.updateWorldMatrix(!0,!0);let t=o.matrixWorld.clone().invert(),e=[];if(o.traverse(u=>{if(!(!u.isSprite||u.material.blending!==de||u.material.rotation)){for(let f=u;f&&f!==o;f=f.parent)if(f.userData.keep)return;e.push(u)}}),e.length<3)return;let n=[],i=[],r=[],s=[],a=[];for(let[u,f]of e.entries()){let d=f.material,p=d.color,m=new Ft().multiplyMatrices(t,f.matrixWorld),g=S().setFromMatrixPosition(m),x=S().setFromMatrixScale(m);for(let[y,v]of[[0,0],[1,0],[1,1],[0,1]])n.push(...g.toArray()),r.push(y,v),a.push((y-.5)*x.x,(v-.5)*x.y),i.push(p.r,p.g,p.b,d.opacity);let _=u*4;s.push(_,_+1,_+2,_,_+2,_+3),f.removeFromParent()}let l=new ht;for(let[u,f,d]of[["position",n,3],["uv",r,2],["offsetXY",a,2],["tint",i,4]])l.setAttribute(u,new j(f,d));l.setIndex(s);let c=new zi({uniforms:{tex:{value:e[0].material.map}},transparent:!0,depthWrite:!1,blending:de,vertexShader:"attribute vec2 offsetXY; attribute vec4 tint; varying vec4 c;varying vec2 u;void main(){vec4 a=modelViewMatrix*vec4(position,1.);a.xy+=offsetXY;gl_Position=projectionMatrix*a;c=tint;u=uv;}",fragmentShader:"uniform sampler2D tex;varying vec4 c;varying vec2 u;void main(){gl_FragColor=vec4(c.rgb,c.a*texture2D(tex,u).a);}"}),h=Y(o,l,c);return h.name="Glass bulb halos",h.raycast=()=>{},h.renderOrder=2,h}var $a={};Th($a,{accentLight:()=>jt,bottle:()=>yi,brass:()=>E,cabinMaps:()=>Ja,champagne:()=>W,cherry:()=>Wr,chilly:()=>ye,circle:()=>He,claret:()=>Zt,cognac:()=>Mn,copper:()=>pt,cord:()=>Np,deepTeal:()=>Ut,ebony:()=>Lt,enamel:()=>Ke,evergreen:()=>Wn,flake:()=>Or,flute:()=>Ne,forest:()=>Za,goldFoil:()=>Ki,gunmetal:()=>wt,hide:()=>Xn,holly:()=>Hn,illuminate:()=>Cc,lagoon:()=>Sn,leather:()=>Mi,milk:()=>ne,moss:()=>vi,oak:()=>Hr,oxblood:()=>bn,pewter:()=>Xt,pine:()=>kn,plankTexture:()=>uo,porcelain:()=>Fe,railLight:()=>ie,rosewood:()=>kt,round:()=>Qs,rubber:()=>vn,ruby:()=>Gn,signal:()=>Xe,sprout:()=>bi,starPath:()=>_n,steel:()=>Tt,sugar:()=>qe,vaultLight:()=>Rc,walnut:()=>It,warm:()=>Vn,weave:()=>zn,welt:()=>Dt,wool:()=>Be});function _i(...o){let t=new ae;return t.userData.recipe=o,t}var Ue=Ot(81031),co=o=>(o.wrapS=o.wrapT=si,o);function wc(o,t,e=!1){let n=_i(e?"cross":"long",o,t,Ue.state()),i=1024+o*t+900*6;return Ue.skip(i),co(n)}var Ya=wc(1024,512),Ac=wc(512,1024,!0);function Gr(o,t=Ya){return N(o,{map:t,bumpMap:t,bumpScale:.0014,specular:4798251,shininess:30})}var Hr=Gr(12943700),It=Gr(9524023),kt=Gr(6829351),Ne=Gr(11034425,Ac),Lt=Gr(4596521),Ec=co(St(512,256,(o,t,e)=>{o.fillStyle="#f8f3e9",o.fillRect(0,0,t,e);for(let n=0;n<2500;n++){let i=Ue()*t,r=Ue()*e;o.fillStyle=n%2?"#332b2010":"#ffffff3a",o.fillRect(i,r,2+Ue()*120,.4)}})),ho=St(512,256,(o,t,e)=>{let n=o.createLinearGradient(0,0,0,e);for(let[i,r]of[[0,"#3b3332"],[.2,"#ffdeae"],[.3,"#74523a"],[.46,"#34231f"],[.6,"#231817"],[.91,"#8a532e"],[1,"#2c1915"]])n.addColorStop(i,r);o.fillStyle=n,o.fillRect(0,0,t,e),o.fillStyle="#cfe6ff",o.fillRect(316,75,132,62);for(let i=0;i<6;i++)o.fillStyle="#ffe0a6",o.fillRect(i*89,85,7,68),o.fillRect(i*89+16,52,41,12);for(let i=0;i<98;i++)o.fillStyle="#fff7d2",o.fillRect(Ue()*511,70+Ue()*96,1+Ue()*3,2+Ue()*5)});ho.mapping=Br;function ji(o,t=.086,e=45){return N(o,{map:Ec,envMap:ho,combine:qi,reflectivity:t,specular:12100485,shininess:e})}var E=ji(15181648,.14,58),W=ji(16241294,.109,70),pt=ji(11887926,.089),Xt=ji(7897480,.043),Dt=ji(7749928,.035),Ki=ji(16761681,.19),Fe=N(16509385,{specular:9798252,shininess:66}),Ke=N(15062453,{specular:7891289,shininess:44}),Ut=N(1590087,{specular:4150608,shininess:38}),yi=N(548953,{specular:7247747,shininess:78,envMap:ho,combine:qi,reflectivity:.065}),Tt=N(2700096,{specular:4212824,shininess:42}),wt=N(1581360,{specular:4604492,shininess:51}),vn=N(1053982,{specular:1381658,shininess:9}),Zt=N(9904179,{specular:7487810,shininess:38}),vi=N(2512440,{specular:1581846}),kn=N(1258793),bi=N(5866040),Wr=N(11931429,{shininess:83,specular:16094548}),Vn=K(16764543),ne=K(16772556),Xe=K(7269085),ye=K(9751295),Gn=K(16729690),ao=co(_i("ribbon",512,512,Ue.state()));Ue.skip(512*512);ao.repeat.set(2,2);function Be(o){return N(o,{name:"Wool "+o.toString(16),map:ao,bumpMap:ao,bumpScale:.0013,shininess:8,specular:920329})}var Hn=Be(13571884),qe=Be(16773590),Wn=Be(1139297),bn=Be(9446710),lo=co(St(256,256,(o,t,e)=>{let n=o.createImageData(t,e);for(let i=0;i<n.data.length;i+=4){let r=214+39*Ue();n.data[i]=n.data[i+1]=n.data[i+2]=r,n.data[i+3]=255}o.putImageData(n,0,0)}));lo.repeat.set(3,3);var Xn=o=>N(o,{map:lo,bumpMap:lo,bumpScale:.0016,shininess:14,specular:3154209}),Mi=Xn(8930861),Mn=Xn(11428926),Sn=Xn(1069655),Za=Xn(1523769),Np=Xn(10367298),ie=K(16766868),Rc=K(16772289),jt=K(16759127);function Cc(o){for(let[t,e]of[[ie,[16766868,8055295,16748987,6454424]],[Rc,[16772289,12646143,16763350,5399171]],[jt,[16759127,6790623,16340363,6637614]]])t.color.setHex(e[o])}var uo=Ya,Ja={long:Ya,cross:Ac,satin:Ec,ribbon:ao,reflections:ho,pebbles:lo};var kv=Ot(120319),ja=Be(16772825),Fp=Be(10756920),fo=Be(15582358),Lc=Xn(1658972),Ka=N(6371106),Qa=N(2495516,{specular:10051652,shininess:81});function Ic(o,t,e,n,i,r,s,a,l=.18){let c=M(o,t,e,n);for(let u of[-1,1])Ct(c,a,40,26,(f,d)=>{let p=f*2-1,m=d*2-1,g=Math.max(0,(1-p*p)*(1-m*m))**.52,x=(Math.abs(p)>.66?w(27*m+p):L(26*p+m))*Math.exp(-((g-.27)**2)/.046)*.039;return[.5*i*p*(1-l*m**6),.5*r*m*(1-l*p**6),u*s*(.052+.452*g+x)]},u<0);let h=[];for(let u=0;u<4;u++)for(let f=0;f<29;f++){let d=f/14.5-1,p=[1,-d,-1,d][u],m=[d,1,-d,-1][u];h.push(S(.5*i*p*(1-l*m**6),.5*r*m*(1-l*p**6),0))}return ut(c,fo,h,s*.061,!0,130),c}var qn=Be(12681546),Xr=Be(16767139),Dc=Be(15438444),tl=K(16773080),Uc={cotton:ja,velour:Fp,braid:fo,marine:Lc,toe:Ka,choc:Qa,fur:qn,paws:Xr,cheek:Dc,gloss:tl};function Pc(o,t,e,n,i=1,r=!1){let s=M(o,t,e,n);s.scale.setScalar(i),s.name=r?"Dream bear":"Hug bear";let a=r?Wn:Hn;q(s,qn,0,.177,0,.164,.164,.132,26),q(s,Xr,0,.159,.079,.123,.118,.059,20),q(s,qn,0,.396,.006,.194,.166,.157,32);for(let h of[-1,1]){q(s,qn,.153*h,.514,.003,.071,.07,.053,18),q(s,Xr,.154*h,.517,.039,.044,.044,.023,16);let u=M(s,h*.163,.194,.039);u.rotation.z=.335*h,q(u,qn,0,0,0,.065,.099,.064,16),q(s,qn,h*.123,.085,.106,.091,.088,.094,20),q(s,Xr,h*.123,.078,.184,.056,.053,.019,17),q(s,qn,h*.123,.068,.202,.026,.021,.005,10);for(let f=-1;f<=1;f++)q(s,qn,h*.123+f*.021,.099+.005*(1-Oa(f)),.201,.007,.008,.004,8);q(s,Qa,h*.073,.408,.15,.016,.018,.014,20),q(s,tl,h*.073-.004,.414,.162,.004,.004,.002,8),q(s,Dc,h*.109,.371,.136,.025,.011,.006,12).rotation.y=.67*h}q(s,Xr,0,.363,.148,.079,.061,.046,24),q(s,Qa,0,.381,.192,.024,.018,.014,16),ut(s,Ka,[S(0,.378,.196),S(0,.361,.196),S(0,.35,.193)],.003,!1,6);for(let h of[-1,1])ut(s,Ka,[S(0,.351,.194),S(.011*h,.345,.193),S(.026*h,.351,.191)],.003,!1,8);let l=tt(s,a,.137,.031,0,.286,.015,38,12);l.rotation.x=A/2,l.scale.y=.81;let c=R(s,a,.066,.139,.034,.084,.218,.133,.026,.015);c.rotation.z=.31,c.rotation.y=.18;for(let h=0;h<2;h++)I(s,qe,.065,.009,.012,.099+h*.005,.182-h*.016,.15).rotation.z=.31;return q(s,a,.066,.271,.124,.047,.037,.041),Pt(s,W,.023,.009,.065,.271,.165,5,.46),at(s,!0),s}function Bp(o){o.name="09 • Sleep alcove",rt(o,Lt,1.853,2.738,.193,0,.115,0,.144,.041),rt(o,E,1.921,2.789,.026,0,.174,0,.157,.01),rt(o,jt,1.905,2.78,.024,0,.197,0,.143,.009),rt(o,kt,2.106,2.928,.221,0,.306,0,.124,.04),rt(o,E,2.134,2.943,.03,0,.345,0,.122,.012),rt(o,It,2.115,2.953,.089,0,.399,0,.125,.029),rt(o,ja,2.034,2.89,.263,0,.525,0,.149,.102);for(let i of[.471,.621]){let r=$t(o,fo,2.023,2.88,.151,.009,0,i,0,.013);r.rotation.x=-A/2}let t=M(o,0,.859,-1.484);R(t,kt,2.183,1.272,.199,0,-.094,0,.207,.059,10),R(t,E,2.138,1.119,.079,0,-.048,.073,.168,.028),R(t,Sn,2.102,1.05,.101,0,-.038,.103,.156,.046);for(let i=0;i<7;i++){let r=(i-3)*.277;R(t,Lc,.274,.877,.161,r,-.021,.119,.129,.072,9);for(let s of[.003,.278])H(t,E,.018,r,s,.201,.017,16)}for(let i of[-1,1]){Ic(o,i*.477,.953,-1.109,.924,.747,.335,ja,.106).rotation.set(-.783,i*.019,i*.038,"YXZ");for(let s of[-1,1]){let a=H(t,E,.02,i*.961,.258+s*.103,.167,.018,10)}}let e=Ic(o,-.018,.963,-.979,.497,.457,.23,fo,.083);e.rotation.set(-.337,.26,.126),Pt(e,W,.132,.021,0,0,.138,8,.216);let n=M(o,0,.266,1.464);R(n,It,1.952,.152,.051,0,.005,0,.069,.021);for(let i of[-1,1]){for(let r=-2;r<=2;r++)I(n,Lt,.391,.009,.012,i*.654,r*.02,.026);for(let r of[-1,1])H(n,E,.018,i*(.641+r*.255),0,.031,.01,10)}R(n,E,.632,.131,.039,0,0,.042,.057),R(n,Ut,.597,.108,.025,0,0,.063,.051),ce(n,.522,.074,0,0,.077,[["B E R T H   /   0 1",.5,.563,.69,"#ffe2b0"]],null,512)}function Op(){let o=St(2048,1792,(e,n,i)=>{e.fillStyle="#fff3dd",e.fillRect(0,0,n,i);let r=(a,l,c)=>{e.fillStyle=l,e.fillRect(0,a,n,c)};e.save(),e.setLineDash([6,5]),e.lineWidth=2.6,e.strokeStyle="#b3895d6e";for(let a=-10;a<20;a++)for(let l of[-1,1])e.beginPath(),e.moveTo(a*254,0),e.lineTo(a*254+l*i,i),e.stroke();e.restore();for(let a=0;a<9;a++)for(let l=0;l<10;l++)e.fillStyle="#c4a47499",_n(e,l*254+a%2*127,a*127,9,4,.41),e.fill();for(let[a,l,c]of[[0,115,"#f7e5cd"],[72,7,"#a87134"],[92,4,"#a87134"],[108,19,"#992435"],[125,4,"#537960"],[1133,659,"#8d0e22"],[1124,14,"#80313d"],[1149,11,"#d29959"],[1174,28,"#fff2cc"],[1202,57,"#143f43"],[1259,12,"#f6d594"],[1280,8,"#ffdabe"],[1547,10,"#ffe4ac"],[1567,11,"#ffc96b"],[1581,17,"#133b3d"],[1601,12,"#fff3cd"],[1617,140,"#7e1023"],[1764,28,"#f8d889"]])r(a,c,l);for(let a=0;a<32;a++){let l=(a+.5)*64;for(let c of[1231,1587])e.fillStyle="#edc987",_n(e,l,c,21,4,.74),e.fill(),e.fillStyle="#214449",He(e,l,c,5),e.fill()}let s=(a,l,c)=>{e.save(),e.translate(a,l),e.scale(c,c),e.strokeStyle=e.fillStyle="#ffdeaa",e.lineWidth=7,e.lineJoin="round",e.lineCap="round";function h(u){e.beginPath();for(let f of u)e.lineTo(...f);e.stroke()}e.beginPath(),e.ellipse(-12,0,41,19,-.07,0,$),e.fill(),e.beginPath(),e.ellipse(45,-33,15,9,.35,0,$),e.fill(),h([[23,4],[37,-33],[14,2]]),h([[-41,1],[-48,28],[-61,49]]),h([[-32,4],[-35,29],[-16,48]]),h([[9,4],[13,21],[4,52]]),h([[20,7],[26,23],[51,41]]),h([[-48,0],[-61,-17]]),h([[35,-32],[29,-47],[11,-62],[10,-77]]),e.lineWidth=4,h([[27,-50],[26,-73]]),h([[15,-60],[-2,-62],[-13,-71]]),h([[38,-40],[44,-62],[37,-82]]),h([[43,-58],[56,-71]]),h([[33,-33],[19,-40]]),e.restore()};for(let a=0;a<16;a++){let l=(a+.5)*n/16;a%2===0?Or(e,l,1421,6.28,"#ffedc1",1.29):s(l,1434,.963);for(let c of[1343,1493])e.fillStyle="#edb972",_n(e,l-n/32,c,12),e.fill()}for(let a=0;a<15;a++){let l=(a+.5)*n/15;a%2===0?s(l,1699,.739):Or(e,l,1697,4.095,"#f4d697",1.2)}for(let a of[22,34,2014,2026])for(let l=1;l<i;l+=16)e.fillStyle="#ad8147",e.fillRect(a,l,3,10);zn(e,n,i,.18,5),e.lineWidth=1.35,e.strokeStyle="#fff5c33d",e.beginPath();for(let a=1134;a<i;a+=5)for(let l=2;l<n;l+=9)e.moveTo(l-4,a),e.lineTo(l,a+6),e.lineTo(l+4,a);e.stroke()}),t=St(512,512,(e,n,i)=>{e.fillStyle="#eeeeee",e.fillRect(0,0,n,i),zn(e,n,i,.55,4)});return t.wrapS=t.wrapT=si,t.repeat.set(3,2.5),N(16776440,{name:"Fair Isle",map:o,bumpMap:t,bumpScale:.0019,side:Mt,specular:1248779,shininess:12})}function Nc(){let o=new Qt(1,1,68,84);return zp(o,0),o}function zp(o,t){let e=o.attributes.position;for(let n=0;n<85;n++)for(let i=0;i<69;i++){let r=i/34-1,s=n/84,a=We((Oa(r)-.753)/.247),l=We((s-.793)/.207),c=s*2.28,h=.074*r+.036*L(5*r),u=We(t+h*w(A*t)),f=w(A*u),d=$e((u-.07)/.87),p=-.19+1.048*d+.021*r*d,m=c-p,g=.082+.092*f,x=Math.sqrt(m*m+g*g),_=.5*(1-m/x),y=r*1.3-Math.sign(r)*a**2*.24+f*.038*w(5*r+4*s),v=-.382+p+x-.282*l*l,T=.312*Math.exp(-((y/.379)**2)-(v/.406)**4),C=.013*w(18*r+2*w(10*s))+.009*L(37*s+9*r)+.008*w(39*r+12*s),U=f*(.25+.107*(1-r*r))*(.32+.68*_)*Math.exp(-Math.max(0,m)*2.7),D=_*(.146+.024*L(7*r+17*s))+.072*Math.exp(-((m/.12)**2))*d,V=.043*Math.exp(-((s-.023)**2)/63e-5),J=.0165*Math.abs(w((i/8.46+n/12)*A)*w((i/8.46-n/12)*A))**.81*$e((.68-s)*12),mt=.005*w(62*r+1.7*L(s*9))*(.3+$e((s-.61)*12)),ct=.017*Math.exp(-((s-.654)**2)/64e-5),At=.029*w(26*s+2.63*w(3.98*r)+r)*w(A*s)+.023*L(11*r+3.78*w(7*s))+.016*w(18*r+29*s+1.72*w(19*s)),P=.791+(1-.68*d)*(At+C+J+mt)+Math.max(T,U)+D+V+ct-.397*Math.max(a**2*(1-.57*_),l**2);e.setXYZ(n*69+i,y,P,v)}o.computeBoundingSphere(),o.computeVertexNormals(),e.needsUpdate=!0}function kp(o){o.name="10 • Nightstand";let t=M(o);t.rotation.y=A/2;for(let h of[-1,1]){R(t,Ne,.076,1.095,1.095,.604*h,.591,.008,.037,.019),R(t,E,.023,1.029,.036,.605*h,.58,.569,.01);for(let u of[-.493,.451])ft(t,E,.065,.048,.129,.527*h,.073,u,20),ft(t,Lt,.057,.063,.03,.527*h,.025,u,20)}R(t,Lt,1.249,1.009,.053,0,.581,-.489,.039,.007);for(let h=0;h<=3;h++){let u=.095+h*.33;rt(t,h===0?kt:Lt,1.16,1.039,h===0?.079:.022,0,u-(h===0?.028:0),.012,.044,.008,3),R(t,h===0?E:Dt,1.173,.018,.028,0,u,.553,.008)}rt(t,kt,1.359,1.194,.103,0,1.119,0,.101,.021),rt(t,E,1.352,1.189,.02,0,1.152,0,.095,.006),rt(t,Hr,1.337,1.182,.038,0,1.174,0,.092,.011);let e=rt(t,Sn,1.171,1.032,.014,0,1.197,0,.083,.004);$t(t,W,1.134,.984,.072,.003,0,1.205,0,.003).rotation.x=-A/2;let n=M(o,0,1.199,.055);n.name="Bedside lamp",n.userData.keep=!0,yn(n,.637,.553,0,.008,0,.7).rotation.x=-A/2,zt(n,E,[[0,.005],[.186,.005],[.191,.019],[.181,.035],[.151,.045],[.147,.06],[0,.061]],0,0,0,46),zt(n,Ut,[[.125,.045],[.121,.081],[.088,.125],[.085,.146],[.115,.187],[.112,.215],[.091,.242],[.054,.271],[.041,.323]],0,0,0,46);for(let[h,u]of[[.084,.118],[.141,.088],[.187,.113],[.242,.094],[.309,.048]])tt(n,W,u,.006,0,h,0,44,6).rotation.x=A/2;ft(n,E,.028,.047,.204,0,.396,0,24),q(n,tl,0,.483,0,.081,.118,.081,24);let i=St(1024,256,(h,u,f)=>{let d=h.createLinearGradient(0,0,0,f);for(let[p,m]of[[0,"#bb916a"],[.09,"#deb886"],[.47,"#fff8d1"],[.93,"#f3deb1"],[1,"#bb8a54"]])d.addColorStop(p,m);h.fillStyle=d,h.fillRect(0,0,u,f),zn(h,u,f,.104,4);for(let p=0;p<32;p++){let m=p*32;h.fillStyle="#6e432a25",h.fillRect(m,0,6,f),h.fillStyle="#e7c37b99",_n(h,m+16,210,11),h.fill()}}),r=K(16768942,{map:i,side:Mt}),s=Ct(n,r,160,12,(h,u,f,d)=>{let p=h*$,m=.276-.124*u+.009*L(32*p)-.008*w(A*u);return[m*w(p),.374+.342*u,m*L(p),h,u]});s.name="Reading lamp • Light switch",s.userData.keep=!0;for(let[h,u]of[[.374,.282],[.716,.157]])tt(n,E,u,.0113,0,h,0,96,8).rotation.x=A/2;for(let h=0;h<3;h++){let u=$*h/3;Q(n,E,S(0,.53,0),S(.153*w(u),.713,.153*L(u)),.004)}q(n,W,0,.728,0,.033,.039,.033);for(let h=0;h<14;h++)q(n,W,.133,.397-.011*h,.093,.004,.007,.004,6);q(n,E,.133,.231,.093,.014,.027,.014,16);let a=Ga(n,16760691,2.37,3.16,.118,.451,0),l=_t(n,16755810,1.116,.173,.514,.114,.39),c=M(t,.368,1.208,.138);return c.rotation.y=.128,rt(c,bn,.312,.479,.022,0,.016,0,.019,.008),rt(c,Ke,.289,.451,.025,.007,.035,0,.009,.004),rt(c,Zt,.321,.476,.023,0,.058,0,.022,.007),$t(c,E,.268,.419,.019,.003,0,.071,0,.003,4).rotation.x=-A/2,Pt(c,W,.083,.006,.018,.072,-.033,8).rotation.x=-A/2,I(c,E,.011,.007,.456,-.112,.07,0),I(c,Wn,.024,.012,.158,.081,.036,.216),Q(c,E,S(-.094,.086,.141),S(.162,.087,.095),.011),Q(c,Tt,S(-.153,.086,.151),S(-.094,.086,.141),.002,.011),at(n,!0),{readingLamp:n,shade:s,bulb:a,shine:l}}function Vp(o,t){let e=M(o);e.rotation.y=A/2,rt(e,It,1.075,.756,.031,0,-.137,-.394,.019,.01);for(let n of[-1,1])R(e,Ne,.037,.256,.755,.536*n,-.015,-.401,.015,.007),R(e,E,.043,.017,.759,.536*n,.111,-.399,.008,.004),R(e,Xt,.009,.04,.722,.554*n,-.063,-.394,.004,.002);R(e,Ne,1.045,.232,.045,0,-.025,-.758,.021,.009),R(e,It,1.131,.304,.091,0,0,-.007,.046,.021),dt(e,E,1.054,.244,.05,.012,.02,0,0,.039,5),R(e,kt,1.019,.2,.022,0,0,.046,.046,.011);for(let n of[-1,1]){let i=n*.203;H(e,Dt,.05,i,0,.067,.028,18),H(e,E,.035,i,0,.095,.063,20),H(e,Lt,.012,i,0,.137,.012,6);for(let r of[-1,1])H(e,pt,.013,n*.459,.058*r,.056,.012,9)}Q(e,E,S(-.225,0,.125),S(.225,0,.125),.021,.021,18),Q(e,Ut,S(-.145,0,.125),S(.145,0,.125),.022,.022,20);for(let n of[-1,1])for(let i=-1;i<=1;i++)Q(e,W,S(n*.14+i*.012,0,.125),S(n*.14+i*.012+.005,0,.125),.024,.024,14);Pt(e,W,.049,.009,-.354,0,.059,5,.52),ce(e,.156,.093,.346,0,.059,[[["点心","糖果","巧克力"][t],.5,.52,.61]],null,320,!0)}function Fc(o){let t=[],e=Ot(827746),n=[],i=[],r=[];for(let l=0;l<67;l++){let c=l+1,h=5796+c,u=l*2.4,f=.141+e()*.043,d=n.length/3;for(let p=0;p<7;p++){let m=p===0?10:5,g=(p-1)*$/6,x=.979+.062*e();for(let[_,[y,v]]of[[.006,0],[.011,.017],[.015,.027],[.009,.042],[.008,.062],[.017,.101],[.021,f],[.014,f+.007],[.001,f+.009]].entries())for(let T=0;T<m;T++){let C=T*$/m+g*.31,U=p===0?0:y*.86,D=y*(p===0?.92:.329),V=n.length/3;if(n.push(D*w(C)+U*w(g),-v*x,D*L(C)+U*L(g)),r.push(T/m,_/8),_){let G=T+1===m?V-m+1:V+1;i.push(V-m,V,G,G,G-m,V-m)}}}t.push({start:d,end:n.length/3,id:h,phase:u})}let s=new ht;s.setIndex(i),s.setAttribute("position",new j(n,3)),s.setAttribute("uv",new j(r,2));let a={g:s,data:new Float64Array(n),knots:t};return Gp(o,a,0),a}function Gp(o,{g:t,knots:e,data:n},i){let r=o.attributes.position,s=t.attributes.position;for(let{start:a,end:l,id:c,phase:h}of e){let u=r.getX(c),f=r.getY(c),d=r.getZ(c),p=w(h+i*3),m=.146+.105*L(h+i*2);for(let g=a;g<l;g++){let x=-n[g*3+1];s.setXYZ(g,u+n[g*3]+.084*x*p,f-x,d+.012+n[g*3+2]+x*m)}}t.attributes.normal||t.computeVertexNormals(),t.computeBoundingSphere(),s.needsUpdate=!0}function Bc(){let o=new Ee,t=M(o,-2.48,0,-1.31);Bp(t);let e=Pc(o,-1.94,.675,-1.86,1.295);e.rotation.y=.37;let n=Pc(t,0,0,.24,.84,!0);n.rotation.x=-1.48,n.userData.keep=!0,at(t,!0);let i=Op(),r=M(o,-3.052,0,.94),s=kp(r),a=[];for(let l=0;l<3;l++){let c=M(o,-2.496,.26+l*.33,.94);c.name=["Pastries","Fruit sweets","Chocolate"][l],Vp(c,l),at(c,!0),a.push(c)}return at(r,!0),{root:o,berth:t,bear:e,sleeper:n,cabinet:r,...s,frames:a,quilt:i}}var el=[],Hp=[],Wp=o=>Hp[o]??=_i("wrapping-"+o,1024,1024,o);function Oc(o){if(el[o])return el[o];let[,,,t,e]=oc[o],n=Wp(o),i=je(t);i.reflectivity=.19,i.side=Mt;let r=je(o===1?16764546:16768910);r.reflectivity=.35,r.side=Mt;let s=N(o===4?16773577:16174753,{specular:6635824,shininess:25}),a=N(16777215,{map:n,specular:2759185,shininess:26}),l=N(e,{specular:9524040,shininess:43});return el[o]={ribbon:i,border:r,inside:s,sides:a,crest:l}}function nl(o,t,e,n,i,r,s){let a=new Fn(n.map(u=>S(...u).multiplyScalar(s))),l=new Qt(1,1,30,5),c=l.attributes.position;function h(u,f){let d=a.getPoint(u),p=a.getTangent(u),m=S(.36*w(u*A*1.7+r),.18*w(u*A+r),1);return m.addScaledVector(p,-m.dot(p)).normalize(),d.addScaledVector(m,f*i*s*(.74+.26*w(u*A))),d.addScaledVector(p.cross(m),(.13-f*f)*i*.29*s),d}for(let u=0;u<c.count;u++){let f=h(c.getX(u)+.5,c.getY(u));c.setXYZ(u,f.x,f.y,f.z)}l.computeVertexNormals(),Y(o,l,t);for(let u of[-.47,.47])ut(o,e,Array.from({length:21},(f,d)=>h(d/20,u)),.0027*s,!1,28)}function Xp(o,t,e){let{ribbon:n,border:i,crest:r}=t,s=M(o,0,.021*e,0);for(let l of[-1,1]){let c=l>0?.021:0;nl(s,n,i,[[0,.042,0],[l*.177,.215+c,-.021],[l*.323,.187,.007],[l*.295,.087,.05],[l*.144,.054,.029],[0,.062,.001]],.157,l*.69,e),nl(s,n,i,[[0,.061,.003],[l*.098,.126,.062],[l*.187,.152,.115],[l*.177,.084,.131],[l*.043,.047,.055]],.102,l,e),nl(s,n,i,[[0,.055,0],[l*.092,.081,-.033],[l*.224,.042,-.102],[l*.36,.034,-.141],[l*.418,.048,-.096]],.12,l*.3,e)}I(s,n,.139*e,.114*e,.175*e,0,.078*e,.018*e,.041*e);for(let l of[-1,1])I(s,i,.009*e,.112*e,.174*e,l*.046*e,.079*e,.019*e,.004*e);let a=le(s,r,.041*e,0,.08*e,.103*e);return a.scale.z*=.49,Pe(s,i,.039*e,.005*e,0,.079*e,.111*e),at(s,!0),s}function qp(o,t,e){let{border:n,crest:i}=t,r=M(o,0,.484*e,.535*e);r.rotation.z=-.135;let s=.111*e,a=ft(r,i,s,s,.026*e,0,0,0,40);a.rotation.x=A/2,Pe(r,n,.093*e,.0054*e,0,0,.014*e),Pe(r,i,.109*e,.0075*e,0,0,.006*e);let l=new Ce;for(let h=0;h<10;h++){let u=A/2+h*A/5,f=(h%2?.038:.078)*e;h?l.lineTo(f*L(u),f*w(u)):l.moveTo(f*L(u),f*w(u))}l.closePath();let c=new Ge(l,{depth:e*.006,bevelSize:.003*e,bevelThickness:.004*e,bevelSegments:2});Y(r,c,n,0,0,.014*e)}function Yp(o,t,e,n="",i=!1){let r=Oc(e),{sides:s,ribbon:a,inside:l,border:c}=r,h=M(o),u=M(o,0,t*.83,0),f=[],d=M(h);I(d,s,t,.079*t,t,0,.041*t,0,.022*t),I(d,l,.937*t,.039*t,.937*t,0,.087*t,0,.015*t);for(let g=0;g<4;g++){let x=M(h);x.rotation.y=g*A/2;let _=M(x,0,.061*t,.479*t);f.push(_),I(_,s,.998*t,.73*t,.046*t,0,.351*t,0,.009*t),I(_,l,.925*t,.658*t,.009*t,0,.378*t,-.024*t),I(_,c,.982*t,.014*t,.05*t,0,.718*t,0),I(_,a,.151*t,.731*t,.009*t,0,.35*t,.026*t);for(let v of[-1,1])I(_,c,.0057*t,.709*t,.0042*t,v*.062*t,.36*t,.031*t),g<2&&(I(d,c,.0066*t,.008*t,.96*t,v*.062*t,.108*t,0).rotation.y=A*g/2);g%2||qp(M(_,0,-.061*t,-.479*t),r,t),i||at(_,!0);let y=M(u);y.rotation.y=A/2*g,I(y,s,1.048*t,.16*t,.052*t,0,-.076*t,.496*t,.009*t),I(y,a,.155*t,.172*t,.012*t,0,-.074*t,.526*t),I(y,c,1.044*t,.009*t,.01*t,0,-.139*t,.524*t);for(let v of[-1,1])I(y,c,.006*t,.161*t,.006*t,v*.065*t,-.071*t,.533*t);if(g<2){I(y,a,.156*t,.009*t,t*1.047,0,(.014+g*.003)*t,0);for(let v of[-1,1])I(y,c,.0057*t,.007*t,1.047*t,v*.064*t,.021*t,0)}}if(I(u,s,1.049*t,.046*t,1.049*t,0,-.014*t,0,.016*t),I(u,l,.96*t,.008*t,.96*t,0,-.038*t,0),n){let g=St(384,128,_=>{_.fillStyle="#fff8e9",_.fillRect(0,0,384,128),_.fillStyle="#332632",_.font="bold 28px Microsoft YaHei",_.textAlign="center",_.fillText(n,192,53),_.font="16px Arial",_.fillText("POP MART · COLLECTIBLE",192,91)}),x=Y(u,new Qt(.62*t,.21*t),N(16777215,{map:g,side:Mt}),0,.025*t,0);x.rotation.x=-A/2}i||(at(d,!0),at(u,!0));let p=Xp(u,r,t),m=_t(h,16767608,t*1.52,0,t*.688,0,.71);return m.material=m.material.clone(),m.visible=!1,{body:h,lid:u,walls:f,bow:p,inner:m}}var zc=null,il;function Zp(){let o=new Ee,t=Yp(o,1,0),e=[],n=new Map(Object.entries(Oc(0)).map(([s,a])=>[a,s]));o.traverse(s=>e.push(s)),il={form:o,inks:n,body:e.indexOf(t.body),lid:e.indexOf(t.lid),walls:t.walls.map(s=>e.indexOf(s)),bow:e.indexOf(t.bow),inner:e.indexOf(t.inner)};let i=o.clone(),r=[];i.traverse(s=>r.push(s)),r[il.inner].removeFromParent(),at(i,!0),zc=i.children.map(s=>({geometry:s.geometry,key:n.get(s.material)}))}function kc(o,t,e){Zp();let{form:n,inks:i,...r}=il;for(let[s,a]of i)e.set(s,"paper."+a);return n.traverse(o),{joints:r,display:zc.map(({geometry:s,key:a})=>({geo:t(s),key:a}))}}var rl=Ot(110325),B2=N(4805473,{specular:4147276,shininess:40}),O2=N(13157559,{specular:10654843,shininess:48}),z2=K(9750517,{side:Mt,transparent:!0,opacity:.035,depthWrite:!1,blending:de});function Zn(o,t,e,n,i,r,s,a,l=0,c=0,h=0,u=0){let f=new Ce;for(let g=0;g<4;g++)for(let x=0;x<=24;x++){let _=(g+x/24)*A/2,y=g<2?Array.isArray(c)?c[g]:c:h;x&&!y||f[g||x?"lineTo":"moveTo"]((g===1||g===2?-1:1)*(e/2-y)+L(_)*y,l+(g>1?-1:1)*(n/2-y)+w(_)*y)}f.closePath();let d=new hi;for(let g=0;g<4;g++)for(let x=0;x<=24;x++){let _=(g+x/24)*A/2,y=(g===1||g===2?-1:1)*(i/2-s)+L(_)*s,v=(g>1?-1:1)*(r/2-s)+w(_)*s;d[g||x?"lineTo":"moveTo"](y,v)}d.closePath(),f.holes.push(d);let p=u?new Ge(f,{depth:u,steps:1,bevelEnabled:!1}):new Lr(f),m=p.attributes.uv;for(let g=0;g<m.count;g++)m.setXY(g,m.getX(g)/e+.5,m.getY(g)/n+.5);return Y(o,p,t,0,0,a)}function Jp(){return _i("rug",2048,2048,rl.state())}function Vc(o){let t=M(o);t.name="01 • Walnut deck",I(t,vn,8.39,.23,8.42,0,-.164,0);let e=[12419155,11828050,10578248,11171668,11432008].map(c=>N(c,{name:"Floor "+c.toString(16),map:uo,bumpMap:uo,bumpScale:.001,specular:6045740,shininess:41}));for(let c=0;c<28;c++){let h=(c-13.5)*.262;for(let u=-4;u<3.915;){let f=Math.min(4,u+(u===-4?.68+c*3%4*.65:2.28+rl()*.86)),d=f-u,p=rt(t,e[(c+Math.floor(rl()*4))%e.length],d-.004,.259,.055,h,-.029,(u+f)*.5,.007,.003,1);if(p.rotation.y=A*.5,p.rotation.order="YXZ",(c%7===0||c%7===6)&&d>.25)for(let m of[-1,1])ft(t,Dt,.0105,.0105,.003,h+m*.073,-.001,u+.065,8);u=f}}for(let c of[-1,1]){I(t,Tt,.56,.085,8.18,3.93*c,-.043,0);for(let[h,u,f]of[[3.5,.19,Lt],[3.455,.024,E],[3.55,.026,ie],[3.33,.015,W]])I(t,f,u,.004,7.99,c*h,.001,0);for(let h=0;h<12;h++){let u=-3.64+h*.649;rt(t,wt,.23,.618,.033,c*3.678,.005,u,.03,.007,3);for(let f=0;f<9;f++)I(t,Xt,.143,.008,.015,3.68*c,.024,u-.24+.06*f)}for(let[h,u,f]of[[3.43,.045,E],[3.54,.027,jt],[-2.89,.039,E],[-2.94,.018,pt]])I(t,f,3.394,.005,u,1.696*c,.002,h)}let n=M(t,.045,0,.47);n.scale.set(.833,1,.833);let i=Jp(),r=N(16775924,{name:"Compass rug",map:i,bumpMap:i,bumpScale:.0014,specular:1248010,shininess:8}),s=Y(n,new ci(1.778,164),r,0,.009,0);s.rotation.x=-A*.5,s.rotation.z=A/8,ft(n,Zt,1.78,1.782,.01,0,.002,0,164);for(let[c,h]of[[1.777,Mn],[1.762,Mi]])tt(n,h,c,.006,0,.008,0,164,5).rotation.x=A/2;for(let c=0;c<256;c++){let h=$*c/256,u=c%2?.052:.034,f=1.778+u*.35,d=I(n,c%3===0?Mn:Ke,.009,.0035,u,f*w(h),.002,f*L(h));d.rotation.y=h+.14*w(c*7)}let a=yn(t,5.89,1.88,0,.011,-2.65,.33,3037068);a.rotation.x=-A/2,a.material.blending=de;let l=yn(t,3.4,4.1,1.35,.011,-.47,.17,16750136);l.rotation.x=-A/2,l.material.blending=de}var Yn=[];for(let o of[-1,1]){let t=[];t.push([o*3.93,-.08,-o,0],[o*3.93,2.77,-o,0]);for(let e=1;e<=23;e++){let n=A/2*e/23;t.push([o*(2.65+1.28*L(n)),2.77+1.28*w(n),-o*L(n),-w(n)])}t.push([o*1.47,4.05,0,-1],[0,4.05,0,-1]),o===1&&t.reverse().shift(),Yn.push(...t)}function Qe(o,t,e,n,{both:i=!1,left:r=!1,right:s=!1,band:a=!1,edge:l=!1}={}){let c=l?r?Yn.slice(a?1:0,13):Yn.slice(-13,a?-1:void 0):r?Yn.slice(a?1:0,26):s?a?Yn.slice(-26,-1):Yn.slice(-26):a?Yn.slice(1,-1):Yn,h=Ct(o,t,c.length-1,n.length-1,(u,f,d,p)=>{let[m,g,x,_]=c[d],[y,v]=n[p];return[m+y*x,g+y*_,e+v,u*6,f]});return i&&(h.material.side=Mt),h}var Jn=N(11254983,{specular:8361140,shininess:53,emissive:2574698,emissiveIntensity:.19}),$n=N(14212058,{specular:9150377,shininess:33,emissive:4809601,emissiveIntensity:.26}),he=N(3424338,{specular:7504017,shininess:44,emissive:1518914,emissiveIntensity:.29}),qr=N(13126708,{specular:9916743,shininess:37,emissive:7544854,emissiveIntensity:.26}),tn=N(7110801,{specular:7244190,shininess:41}),Oe=N(12752746,{specular:14980959,shininess:78}),$p=N(11984383,{map:St(512,1024,(o,t,e)=>{let n=o.createLinearGradient(0,0,245,e);for(let[i,r]of[[0,"#314580"],[.37,"#142c62"],[.66,"#2c367a"],[1,"#191938"]])n.addColorStop(i,r);o.fillStyle=n,o.fillRect(0,0,t,e);for(let i=0;i<16;i++)for(let r=0;r<8;r++){let s=r*64,a=i*64;o.strokeStyle="#8996ba",o.lineWidth=2,o.beginPath();for(let[l,c]of[[1,6],[6,1],[58,1],[63,6],[63,58],[58,63],[6,63],[1,58]])o.lineTo(s+l,a+c);o.closePath(),o.stroke(),o.fillStyle="#a9caff77",o.fillRect(s+19,a,1.8,64),o.fillRect(s+44,a,1.8,64),o.fillStyle="#d5e2f143";for(let l=1;l<13;l++)o.fillRect(s+1,a+4.8*l,62,1.1)}}),specular:7574747,shininess:38,emissive:794447,emissiveIntensity:.69});function jp(o,t){let e=M(o,5.037*t,1.977,.28);e.name=t>0?"Starboard array":"Port array",Q(e,tn,S(),S(9.008*t,0,0),.115,.071,18),Q(e,qr,S(.54*t,0,0),S(1.128*t,0,0),.185,.185,26);for(let i of[.228,.46,.88,1.134])Q(e,$n,S(i*t,0,0),S((i+.084)*t,0,0),.249,.249,28);let n=M(e,0,0,0);n.rotation.x=-.47;for(let i=0;i<4;i++){let r=t*(2.22+i*2.016);for(let s of[-1,1]){let a=M(n,r,1.432*s,0);R(a,tn,1.994,2.54,.072,0,0,0,.06,.015,2);for(let l of[-1,1])me(a,$p,1.894,2.443,0,0,.039*l).rotation.y=l===-1?A:0,I(a,Oe,1.94,.019,.028,0,0,.044*l);for(let l of[-1,1])I(a,$n,.023,2.51,.107,l*.976,0,0),I(a,Oe,.028,2.48,.113,l*.481,0,0)}Q(e,Oe,S(r-.142,0,0),S(r+.142,0,0),.156,.156,16)}I(n,Tt,.138,5.533,.167,t*9.261,0,0,.041);for(let i of[-2.69,2.69])q(n,t<0?Gn:Xe,t*9.262,i,-.081,.061,.063,.062,10),_t(n,t<0?15934779:4128729,1.374,t*9.268,i,-.117,.89)}function Kp(o,t){let e=M(o,t*4.664,1.759,-.04);e.name=t>0?"Starboard engine":"Port engine";let n=M(e,0,0,4.284);n.rotation.x=A/2,zt(n,tn,[[.329,-.049],[.317,.029],[.281,.123],[.31,.266],[.46,.52],[.437,.562],[.39,.549],[.196,.16],[.116,.099],[0,.099]],0,0,0,48);for(let[r,s,a]of[[.401,.53,Oe],[.201,.182,ye],[.116,.113,Xe]])tt(e,a,r,.017,0,0,4.286+s,52);let i=M(e);i.rotation.x=A/2,zt(i,he,[[.22,-4.314],[.348,-4.315],[.487,-4.213],[.569,-4.043],[.571,3.528],[.527,3.938],[.418,4.227],[.345,4.301]],0,0,0,44);for(let r of[-3.52,-2.259,-.999,.26,1.52,2.78])zt(i,Jn,[[.564,r-.597],[.589,r-.552],[.591,r+.559],[.559,r+.603]],0,0,0,36),zt(i,qr,[[.574,r+.39],[.607,r+.41],[.607,r+.539],[.566,r+.564]],0,0,0,36);H(e,he,.39,0,0,-4.306,.114,40),tt(e,$n,.423,.042,0,0,-4.311,48),tt(e,ye,.271,.021,0,0,-4.378,48),H(e,Tt,.17,0,0,-4.387,.046,24);for(let r=0;r<12;r++){let s=r*$/12,a=M(e,.346*L(s),.346*w(s),-4.373);a.rotation.z=s,I(a,Oe,.09,.028,.036,0,0,0)}_t(e,4363007,1.8,0,0,-4.536,.38);for(let r of[-1,1]){I(e,Jn,.429,.307,7.94,-t*.402,.61*r,.102,.134),I(e,qr,.224,.036,6.83,-t*.365,.771*r,.02);for(let s=-3;s<=3;s++)I(e,tn,.47,.34,.056,-t*.388,.611*r,s*1.077)}}function Gc(o,t=!1){let e=M(o);e.name="08 • Pressure hull & photovoltaic arrays",e.userData.keep=!0;for(let i of[-1,1]){let r=i<0?{left:!0,edge:!0}:{right:!0,edge:!0};Qe(e,he,0,[[-.112,4.415],[-.112,-4.218]],r);for(let s=0;s<6;s++){let a=.108+(s-2.5)*1.408;Qe(e,s%3===0?Jn:$n,a,[[-.079,.698],[-.138,.667],[-.151,.634],[-.151,-.634],[-.138,-.667],[-.079,-.698]],r)}for(let s of[-3.947,-2.718,.121,2.91,4.029])Qe(e,he,s,[[-.146,.144],[-.18,.14],[-.197,.128],[-.197,-.116],[-.175,-.135],[-.146,-.145]],r),Qe(e,Oe,s,[[-.199,.049],[-.208,.033],[-.208,-.034],[-.199,-.047]],r);I(e,he,4.15,.117,.36,0,4.072,i*4.005);for(let s of[.198,3.235]){R(e,Jn,.697,.597,.798,i*3.811,s,-4.177,.224,.165,8);let a=-4.614;H(e,tn,.175,3.789*i,s,a,.114,28),tt(e,he,.145,.031,3.789*i,s,a-.056,36),H(e,i<0?Gn:Xe,.096,3.789*i,s,a-.076,.066,24),_t(e,i<0?16724258:5107711,1.261,i*3.789,s,a-.132,.814)}Kp(e,i),jp(e,i)}rt(e,tn,8.264,8.775,.332,0,-.188,.097,.416,.119,10);for(let i=-2;i<=2;i++){rt(e,Jn,7.386,1.507,.101,0,-.385,i*1.602,.212,.038);for(let r of[-1,1])rt(e,Tt,.31,1.49,.221,r*2.965,-.445,i*1.602,.118,.036)}let n=M(e,0,2.139,-4.261);n.rotation.y=A,Zn(n,Jn,8.321,4.547,6.747,2.849,.67,-.273,-.142,1.389,.328,.275);for(let i of[-1,1]){let r=M(n,0,0,.014);for(let[s,a,l]of[[he,1.334,.038],[Oe,1.277,.026]]){let c=[];for(let h=0;h<=24;h++){let u=.585+h*.96/24;c.push(S(i*(2.759+a*L(u)),.737+a*w(u),0))}ut(r,s,c,l,!1,32)}for(let s=0;s<5;s++){let a=.73+s*.173;H(r,Xt,.033,i*(2.745+1.21*L(a)),.73+1.21*w(a),.027,.029,8)}}dt(n,he,6.942,3.042,.763,.431,.339,0,0,-.018,20),dt(n,$n,7.264,3.362,.939,.284,.254,0,0,.138,19),$t(n,Oe,7.037,3.159,.829,.043,0,0,.229,.039,17),dt(n,tn,6.735,2.82,.664,.217,.179,0,0,.119,18),$t(n,ye,6.583,2.659,.586,.014,0,0,.211,.015,18);for(let i of[-1,1]){R(n,$n,.501,2.862,.211,i*3.81,-.341,.083,.227,.045,8);for(let r=0;r<9;r++)R(n,Tt,.224,.073,.04,i*3.866,-1.269+r*.246,.198,.024,.009,2);R(n,Tt,2.296,.309,.149,2.011*i,-2.046,.057,.094);for(let r=0;r<16;r++)I(n,r%3===1?ye:Xt,.083,.17,.021,2.011*i+.122*(r-7.5),-2.046,.139);Q(n,Xt,S(.917*i,1.507,.17),S(1.618*i,2.274,.347),.034,.025),q(n,Vn,1.618*i,2.275,.347,.036,.042,.031),_t(n,16747565,.58,1.618*i,2.29,.368,.71)}R(n,he,2.744,.438,.147,0,1.677,.268,.15,.038,8),ce(n,2.31,.243,0,1.688,.351,[["N O E L    /    O R B I T",.5,.545,.836,"#e5f3ff"]],null,1024,!0);for(let i of[-1,1])for(let r of[-1,1])R(n,qr,1.122,.083,.107,2.093*i,1.708+r*.063,.192,.036,.021,3);R(n,Tt,1.616,.373,.181,0,-2.046,.094,.137,.049),Pt(n,ne,.146,.039,0,-2.046,.181,8);for(let i of[-1,1])for(let r=0;r<4;r++)R(n,Gn,.035,.146,.027,i*(.348+.075*r),-2.046,.202,.012).rotation.z=.379;return Qp(e),$i(e),t||at(e,!0),e}function Qp(o){let t=M(o,0,2.011,4.45);t.name="Aft air seal";for(let n of[-1,1]){let i=M(t,n*2.727,0,0);Zn(i,Jn,2.79,4.546,1.824,2.01,.57,-.104,-.022,n>0?[1.39,0]:[0,1.39],.338,.178),dt(i,he,2.024,2.219,.67,.28,.133,0,-.02,.115,18),dt(i,$n,2.069,2.264,.719,.179,.161,0,-.02,.166,18),$t(i,Oe,1.984,2.179,.665,.027,0,-.02,.236,.029,16),dt(i,Tt,1.848,2.031,.576,.093,.233,0,-.02,.026,18),$t(i,ye,1.834,2.018,.563,.012,0,-.02,.151),R(i,he,2.074,.48,.117,0,-1.745,.113,.117,.026);for(let r=-6;r<=6;r++)R(i,r%4===0?ye:Xt,.08,.294,.063,.144*r,-1.746,.166,.039);for(let r of[1.29,-1.272])R(i,qr,1.79,.074,.021,0,r,.089,.028);for(let r=-1;r<2;r++)H(i,Xt,.039,.48*r,1.531,.092,.042,8);for(let r of[-1,1])H(i,n>0?Xe:Gn,.062,.816*r,-1.314,.119,.071,16)}R(t,Jn,2.782,4.549,.178,0,-.023,.004,.168,.057,12),R(t,he,2.718,3.656,.209,0,-.041,.151,.658,.078,17),dt(t,tn,2.417,3.379,.557,.176,.226,0,-.041,.267,17),R(t,$n,2.219,3.169,.114,0,-.041,.22,.493,.051,15);for(let[n,i,r,s]of[[he,.949,.098,.297],[Oe,.834,.044,.345],[Tt,.737,.113,.392],[ye,.539,.02,.364]])tt(t,n,i,r,0,.04,s,80);H(t,he,.866,0,.04,.301,.083,50);for(let n=0;n<16;n++)H(t,n%2?Xt:ye,.044,.95*w(n*A/8),.04+.95*L(n*A/8),.398,.028,8);Pt(t,W,.436,.093,0,.042,.369,8),ce(t,1.683,.179,0,1.298,.289,[["N O E L    /    0 1",.5,.51,.921,"#17253a"]],null,768);for(let n of[-1,1])R(t,Tt,.652,.136,.096,n*.568,-1.333,.279,.051);for(let n of[-1,1])for(let i of[-1,1]){let r=M(o,1.73*i,-.439,1.88*n);r.rotation.x=A/2,R(r,he,1.123,2.652,.108,0,0,0,.186,.037);for(let s=-7;s<=7;s++)R(r,Xt,.876,.076,.068,0,s*.16,.064,.031,.015,2);for(let s of[-1,1])H(r,ye,.032,s*.368,1.202,.068,.009)}let e=M(o,0,-.472,0);e.rotation.x=A/2,R(e,tn,1.897,7.412,.132,0,0,0,.22,.057);for(let n of[-2.38,2.38])H(e,he,.724,0,n,.109,.081,48),tt(e,Oe,.671,.045,0,n,.153,52),tt(e,ye,.471,.026,0,n,.157,52),H(e,tn,.39,0,n,.144,.086,16);Pt(e,Oe,.65,.131,0,0,.102,8)}var Hc=N(9676728,{emissive:1911095,specular:10066852,shininess:56,side:Mt}),Wc=N(1716801,{specular:6510405,shininess:46,side:Mt}),sl=[0,3.442,-1.222];function t0(o,t,e=0){let n=1-(t/4.41)**4;return S(3.601*w(o),3.655+(.395+.623*n)*L(o)**2.55+e,t)}function Qi(o,t,e=0){return t0(Math.asin(o*.99995),t,e)}function e0(o){let t=M(o);t.name="Crystal vault";let e=K(9885695,{transparent:!0,opacity:.014,depthWrite:!1,side:Mt,blending:de});Ct(t,e,90,44,(n,i)=>Qi(2*n-1,8.372*(i-.5)+.048,-.006).toArray());for(let[n,i]of[-3.775,-3.266,-1.242,1.402,3.368,3.963].entries()){let r=n===0||n===5,s=n===1||n===4,a=r?.131:s?.106:.037,l=(c,h)=>Ct(t,c,108,h.length-1,(u,f,d,p)=>{let[m,g]=h[p],x=Qi(2*u-1,i+g*a,m);return[x.x,x.y,x.z,u*9,f]});if(l(Wc,[[.041,-1],[0,-1.04],[-.072,-.88],[-.076,.88],[0,1.04],[.041,1],[.041,-1]]),l(Hc,[[.04,1],[.066,.78],[.066,-.78],[.04,-1]]),l(s?It:E,[[-.071,-.78],[-.086,-.64],[-.086,.64],[-.071,.78]]),s||r){for(let c of[-1,1])l(E,[[-.077,.47*c-.181],[-.099,.47*c-.122],[-.099,.47*c+.122],[-.077,.47*c+.181]]);l(ie,[[-.1,-.106],[-.102,.106]])}}for(let n of[-1,1])for(let[i,r]of[[.221,.018],[.609,.036],[.877,.048],[.984,.074]]){let s=(l,c)=>Qi(n*i,8.092*l-3.964,c),a=Array.from({length:33},(l,c)=>s(c/32,0));ut(t,wt,a,r*1.31,!1,60),ut(t,E,a.map(l=>l.clone().add(S(0,-r*.92,0))),r*.75,!1,60),i>.82&&ut(t,ie,a.map(l=>l.clone().add(S(-n*r,-r*1.32,0))),r*.21,!1,60)}for(let n of[-1,1]){let i=n===1?4.112:-3.834;Ct(t,Wc,116,1,(r,s)=>{let a=Qi(2*r-1,i),l=3.631+.193*(1-(2*r-1)**8);return[a.x,l+(a.y-l+.055)*s,i]}),Ct(t,Hc,112,1,(r,s)=>{let a=Qi(2*r-1,i);return[a.x,3.79+(a.y-3.733)*s,i+.025*n]});for(let r of[-1,1]){let s=Array.from({length:45},(a,l)=>{let c=l/44;return S(r*(.012+c*3.48),3.775+.135*(1-c)+.212*w(c*A)**2,.016+i-.059*n)});ut(t,Dt,s,.059,!1,56),ut(t,E,s.map(a=>a.add(S(0,-.042,-.026*n))),.021,!1,56)}}}function Yc(o){let t=M(o);t.name="02 • Vaulted observatory";for(let e of[{left:!0,edge:!0},{right:!0,edge:!0}]){Qe(t,Ut,0,[[-.049,-4.12],[-.049,4.12]],e);for(let n=0;n<6;n++){let i=-3.225+1.29*n;Qe(t,n%2===1?It:kt,i,[[.009,-.636],[.042,-.597],[.042,.597],[.009,.636]],e);for(let r of[-1,1])Qe(t,E,i,[[.044,.561*r-.005],[.044,.561*r+.005]],e)}for(let n of[-3.37,-1.593,0,1.593,3.35]){let i=(r,s)=>Qe(t,r,n,s,{...e,band:!0});i(Ut,[[.044,-.147],[.12,-.149],[.179,-.122],[.195,-.087],[.195,.087],[.179,.122],[.12,.149],[.044,.147]]),i(E,[[.196,-.068],[.211,-.051],[.211,.051],[.196,.068]]),i(wt,[[.213,-.024],[.219,-.016],[.219,.016],[.213,.024]])}}for(let e of[-1,1])for(let[n,i,r,s]of[[3.573,3.556,.187,Ut],[3.412,3.606,.074,It],[3.386,3.637,.039,E],[3.367,3.567,.018,ie],[3.609,3.287,.048,E],[3.568,3.265,.017,jt]])Q(t,s,S(n*e,i,-3.94),S(n*e,i,4.059),r,r,22);e0(t)}var Yr=N(16233806,{emissive:8337158,specular:16766361,shininess:60}),Xc=N(16768121,{emissive:16755769,emissiveIntensity:1.07,specular:16774094}),n0=N(16163889,{emissive:13388038,emissiveIntensity:.702,specular:16777149}),qc=K(16774598);function Zr(o,t,e=8,n=1){let i=M(o);for(let r=0;r<e;r++){let s=M(i);s.rotation.z=A*r*2/e;let a=(r%2?.59:1)*t*n,l=.111*t,c=[[0,0,-l],[l,.177*t,0],[0,a,0],[-l,.177*t,0],[0,.095*t,l],[0,0,-l]];for(let h=0;h<4;h++){let u=[[0,1,2],[0,2,3],[1,4,2],[4,3,2]][h],f=new ht;f.setAttribute("position",new j(u.flatMap(p=>c[p]),3)),f.setAttribute("uv",new j([0,0,1,0,1,1],2)),f.computeVertexNormals();let d=[E,n0,Xc,qc][h];d.side=Mt,Y(s,f,d)}Q(s,Yr,S(-l,.177*t,0),S(0,a,0),t*.014,t*.005,6),Q(s,Yr,S(l,.177*t,0),S(0,a,0),t*.014,t*.005,6)}return q(i,Xc,0,0,0,t*.164,t*.164,t*.161),q(i,qc,0,0,.137*t,t*.079,t*.079,t*.057),_t(i,16750388,3.78*t,0,0,t*.17,.73),i}function po(o,t,e,n,i,r){let s=M(o),a=t-e*.5,l=t+e*.5,c=e*.26,h=[[l-c,-c],[l,0],[l,c],[a,c],[a,0],[a+c,-c],[l-c,-c]];Ct(s,i,108,h.length-1,(u,f,d,p)=>{let[m,g]=h[p];return[w($*u)*m,L($*u)*m,g,u,f]},!0);for(let u=0;u<n;u++){let f=u*$/n,d=M(s);d.rotation.z=-f,u%6===0?Pt(d,r,e*.43,e*.19,0,t,c+.002,4):I(d,r,e*.064,e*(u%2?.4:.6),.003,0,t,c+.0015)}for(let u of[-1,1])tt(s,Yr,t+u*e*.49,e*.096,0,0,c,106,6);return s}function Zc(o,t){let e=M(o,...sl);e.name="Meridian • brass armillary";let n=Qi(0,sl[2]).y;Q(e,E,S(0,.505,0),S(0,n-sl[1]-.056,0),.021,.038);for(let d of[.583,.777,.85])zt(e,E,[[.019,0],[.057,.013],[.061,.033],[.048,.056],[.022,.066]],0,d,0,24);let i=M(e);i.rotation.x=-.367;let r=po(i,.551,.043,96,E,Dt),s=po(i,.816,.022,72,pt,W);s.scale.y=.714;let a=M(i);a.userData.keep=!0,a.name="Moving ecliptic",t.gimbal=a,po(a,.495,.041,72,W,Dt).rotation.set(.525,-.863,.051,"ZXY"),po(a,.534,.037,72,E,wt).rotation.set(1.281,.208,-.478,"ZXY");let h=M(i);Q(h,pt,S(-.948,0,.005),S(.948,0,.005),.008,.008,10),Q(h,W,S(0,-.717,0),S(0,.685,0),.009,.009,10);for(let d of[-1,1]){let p=M(i,.63*d,0,0);for(let m=0;m<3;m++)Q(p,E,S(d*(-.079+m*.026),0,0),S(d*(-.052+m*.026),0,0),[.021,.038,.028][m],.025,14);Q(p,Yr,S(.199*d,0,0),S(.342*d,0,0),.029,.002,10);for(let m of[-1,1])tt(p,W,.038,.004,m*.037,0,0,20,6).rotation.y=A/2}for(let[d,p,m]of[["N",0,.598],["S",0,-.593],["E",.859,0],["W",-.859,0]]){let g=M(i,p,m,.04);H(g,Dt,.064,0,0,0,.018,26),tt(g,Yr,.063,.006,0,0,.009,28,5),ce(g,.132,.137,0,.001,.015,[[d,.5,.513,.839,"#ffe7a6","bold","Georgia,serif"]],null,256,!0)}let u=Zr(i,.389,8);u.position.z=.099,_t(i,16759610,.416,0,0,.204,.99);for(let d=0;d<16;d++){let p=M(i);p.rotation.z=(d+.5)*$/16,Q(p,W,S(0,.114,.077),S(0,d%2?.213:.312,.066),.005,.0018,6)}at(a,!0);let f=Y(a,new Yt(.528,22,13),new Je({visible:!1}));f.scale.z=.412}var Jr=K(16761936);Jr.color.multiplyScalar(1.95);var Jc=K(16770474),i0=St(512,512,(o,t,e)=>{o.translate(256,256);let n=o.createRadialGradient(0,0,20,0,0,260);n.addColorStop(0,"#fff7db"),n.addColorStop(.71,"#ffd393"),n.addColorStop(1,"#a75b25"),o.fillStyle=n,o.fillRect(-256,-256,512,512),o.fillStyle="#503015",o.strokeStyle="#6e4021",o.lineWidth=4;for(let i of[169,234,243])He(o,0,0,i),o.stroke();o.font="bold 43px Georgia",o.textAlign="center",o.textBaseline="middle";for(let i=0;i<60;i++){let r=i*$/60;o.save(),o.rotate(r),i>20&&i<27&&(o.fillStyle="#ce3b28"),o.fillRect(-3,-223,6,i%5?19:42),o.restore(),i%5===0&&o.fillText(""+(i===0?12:i/5),132*w(r),-132*L(r))}_n(o,0,0,84,8,.32),o.fillStyle="#9f5d38",o.fill()}),r0=K(16777215,{map:i0});function $c(o,t,e,n,i){let r=M(o,t,e,n);H(r,wt,.111,0,0,0,.055,38),tt(r,E,.102,.012,0,0,.025,44,8),Y(r,new ci(.094,52),r0,0,0,.031);for(let[s,a]of[i,i*2.72].entries()){let l=M(r,0,0,.035+s*.005);l.rotation.z=a,Q(l,Lt,S(0,-.018,0),S(0,s?.084:.059,0),s?.003:.006,.0018,6)}H(r,E,.009,0,0,.043,.008,15)}function jc(o,t){let e=t.beacon=M(o,0,0,.477);e.userData.keep=!0,e.name="Lantern • helm",zt(e,Lt,[[0,.018],[.316,.018],[.334,.063],[.288,.126],[.294,.621],[.31,.679],[.342,.716],[.339,.792],[.31,.819],[0,.819]],0,0,0,60);for(let[n,i,r]of[[.333,.081,.023],[.303,.132,.013],[.299,.611,.022],[.344,.714,.02],[.347,.784,.011],[.229,.824,.016],[.175,.843,.017]])tt(e,E,n,r,0,i,0,64,7).rotation.x=A/2;ft(e,jt,.299,.299,.445,0,.376,0,52);for(let n=-16;n<=16;n++){let i=n*A/32,r=.307*w(i),s=.307*L(i),a=I(e,n%4===0?E:Dt,n%4===0?.035:.02,.458,.033,r,.368,s);if(a.rotation.y=i,n%4===0)for(let l of[.178,.569])q(e,W,r*1.052,l,s*1.052,.011,.011,.011,8)}for(let n=1;n<12;n++)tt(e,Dt,.307,.004,0,.145+.038*n,0,52,4).rotation.x=A/2;q(e,Jr,0,.856,0,.147,.077,.147,28),at(e,!0),_t(e,16756020,1.05,0,.916,.017,.54),_t(e,16746025,1.34,0,.36,.332,.31);for(let n of[-1,1]){let i=M(o,.874*n,0,.518);R(i,kt,.984,.614,.152,0,.369,0,.131,.039,10),dt(i,E,.896,.513,.095,.022,.029,0,.377,.081,9),R(i,Lt,.837,.457,.044,0,.371,.066,.067,.014);for(let r of[-1,1])H(i,pt,.037,.182*r,.459,.109,.066,18);Q(i,E,S(-.206,.459,.15),S(.206,.459,.15),.019,.019,18),rt(i,E,1.211,.272,.045,0,.69,-.012,.113,.016),rt(i,kt,1.216,.266,.097,0,.747,-.012,.12,.03);for(let r of[.001,.068])I(i,W,.872,.011,.026,0,.784,.106-r,.005)}}var s0=N(8896511,{transparent:!0,opacity:.17,shininess:108,specular:15990783,depthWrite:!1});function Kc(o){let t=M(o,-3.328,2.33,-2.603);t.name="Pleated reading light";let e=M(t);e.rotation.y=A/2,H(e,pt,.108,0,-.022,0,.063,36),H(e,E,.082,0,-.022,.061,.077,36),ut(t,E,[S(.045,-.032,0),S(.117,.217,0),S(.21,.287,0),S(.332,.261,0),S(.366,.147,0)],.014,!1,40);let n=M(t,.366,.031,0);Ct(n,Jc,128,8,(l,c)=>{let h=$*l,u=.203-.115*c+.0095*L(24*h)-.013*w(A*c);return[w(h)*u,c*.181-.093,L(h)*u]}).material.side=Mt;for(let l of[-.102,.091])tt(n,E,l<0?.21:.091,.009,0,l,0,49,6).rotation.x=A/2;for(let l=0;l<16;l++){let c=$*l/16;Q(n,E,S(.205*L(c),-.1,.205*w(c)),S(.092*L(c),.093,.092*w(c)),.003)}ft(n,E,.041,.079,.068,0,.126,0),q(n,Jr,0,-.066,0,.093,.071,.092),_t(n,16754738,.863,.062,-.123,.072,.68);let i=M(o,-3.472,1.028,-.771);i.name="Miniature winter village";let r=M(i);r.rotation.y=A/2;for(let[l,c,h,u]of[[.19,.022,.045,Lt],[.177,.052,.023,E],[.159,.075,.031,Jc]])ft(r,u,l,l+.005,h,0,c,0,38);q(r,s0,0,.218,0,.175,.175,.175,38),R(r,kt,.124,.12,.072,-.032,.147,0,.014,.004,3);for(let l of[-1,1]){let c=I(r,ne,.106,.012,.099,-.032+.035*l,.234,0);c.rotation.z=-.81*l,I(r,Jr,.019,.028,.008,-.032+.028*l,.166,.037)}for(let l=0;l<3;l++)ft(r,ne,.002,.049-l*.008,.1,.085,.151+l*.047,.017,12);for(let l=0;l<37;l++){let c=l*2.4,h=.1+.259*(l/37),u=Math.sqrt(.159**2-(h-.211)**2)*.93;q(r,ne,u*w(c),h,u*L(c),.003,.003,.003,5)}_t(r,16758850,.376,0,.132,.06,.37);let s=M(o,-3.382,2.279,-.323);for(let l=0;l<4;l++){let c=[];for(let h=0;h<=13;h++){let u=h/13,f=S(.073*w(u*5+l)+.082,.146-u*(.959+l*.087),.009+l*.059+.059*L(u*5+l));c.push(f),q(s,[vi,kn,bi][(l+h)%3],f.x,f.y,f.z,.032,.065,.013,10).rotation.set(.593,1.25,.608*(h%2===0?-1:1))}ut(s,kn,c,.004,!1,22)}let a=M(o,-2.74,1.208,1.291);zt(a,E,[[0,0],[.113,.003],[.119,.017],[.112,.037],[0,.038]],0,0,0,32),ft(a,Jr,.062,.072,.161,0,.104,0),q(a,ne,0,.207,0,.024,.051,.022);for(let l=0;l<23;l++){let c=l*$/23;Q(a,pt,S(.101*w(c),.029,.101*L(c)),S(.105*w(c+.18),.254,.105*L(c+.18)),.005,.005,5)}for(let l=0;l<10;l++)tt(a,E,.105,.005,0,.031+l*.025,0,24,5).rotation.x=A/2;_t(a,16751146,.462,0,.182,0,.74)}var ol=Ot(42107),jn="#8ef3de",tr="#ffc180",$r="#effffb",o0=N(1057066,{specular:1915457});function a0(o,t,e,n){o.fillStyle="#041420",o.fillRect(0,0,t,e);let i=o.createRadialGradient(t*.45,e*.69,7,t*.45,e*.69,t*.52);i.addColorStop(0,"#104349"),i.addColorStop(1,"#04101b"),o.fillStyle=i,o.fillRect(0,0,t,e),o.strokeStyle="#24505a",o.lineWidth=1;for(let a=0;a<t;a+=32)o.beginPath(),o.moveTo(a,0),o.lineTo(a,e),o.stroke();for(let a=0;a<e;a+=32)o.beginPath(),o.moveTo(0,a),o.lineTo(t,a),o.stroke();function r(a,l,c,h,u,f=2){o.beginPath(),o.strokeStyle=u,o.lineWidth=f,o.moveTo(a,l),o.lineTo(c,h),o.stroke()}function s(a,l,c,h=jn,u=21){o.fillStyle=h,o.font="bold "+u+"px Consolas, monospace",o.fillText(a,l,c)}if(s(["METEOR   /   RADIANT","EARTH   /   ORBIT  01","FLIGHT   /   E.V.A.","LUNA   /   RELAY","METEOR   /   AMPLITUDE"][n+2],23,33,$r,23),s("N O E L    +    1 2 . 2 5",447,33,tr,18),r(20,49,747,49,"#428889"),Math.abs(n)===1){for(let u=0;u<4;u++)o.beginPath(),o.strokeStyle=u===3?tr:"#488899",o.lineWidth=u===3?2:1.6,o.ellipse(230,177,107+u*25,44+u*10,-.31,0,$),o.stroke();let h=o.createRadialGradient(204,131,8,230,177,89);h.addColorStop(0,n<0?"#3f96b8":"#aaa68d"),h.addColorStop(1,"#102636"),He(o,230,177,85),o.fillStyle=h,o.fill(),o.strokeStyle=jn,o.lineWidth=3,o.stroke(),o.save(),o.translate(230,177),o.rotate(.25);for(let u=-3;u<=3;u++){o.beginPath(),o.strokeStyle="#b9fff5a6",o.lineWidth=1,o.ellipse(0,0,85*(Math.abs(u)+.1)/4,85,0,0,$),o.stroke();let f=85*u/4,d=Math.sqrt(7225-f*f);r(-d,f,d,f,"#ade7f196",1.4)}o.restore();for(let u=0;u<3;u++)He(o,358-u*123,84+u*82,6),o.fillStyle=tr,o.fill();s(n<0?"ALTITUDE":"RANGE",458,96,jn,20),s(n<0?"408.25 KM":"384 400 KM",456,142,$r,42),s(n<0?"VELOCITY   7.67 KM/S":"PHASE    + 68.3°",458,185,tr,21);for(let u=0;u<38;u++)o.fillStyle=u>31?"#143742":u%5?jn:$r,o.fillRect(458+7.15*u,227,4,22+6*w(u*2.91))}else{for(let a=0;a<76;a++){let l=23+ol()*714,c=65+ol()*198;He(o,l,c,ol()*1.8+.4),o.fillStyle="#91edea",o.fill()}for(let a=0;a<3;a++){let l=a===1?tr:a===2?"#7fadc5":jn;o.strokeStyle=l,o.lineWidth=2.4,o.beginPath();for(let c=0;c<=325;c++){let h=14+25*Math.exp(-((c-212)**2)/1108)+32*Math.exp(-((c-61)**2)/533),u=164+(a-1)*31+h*(w(c*.062+a*3.5)+w(c*.134+a*3.2)*.43+w(c*1.74)*.21);o.lineTo(c*1.6+20,u)}o.stroke()}r(560,63,560,259,"#37767a"),s("TRACKING",591,104,tr),s("流 星 雨",588,163,$r,36),s("ACTIVATE",593,215,jn,24)}for(let a=1;a<e;a+=4)o.fillStyle="#000b1220",o.fillRect(0,a,t,1)}function l0(o,t){let e=M(o);for(let n=0;n<9;n++){let i=(n-4)*.086;R(e,vn,.073,.058,.021,i,-.232,.051,.011,.005,2),R(e,(n+t+3)%4?Xt:Zt,.059,.04,.02,i,-.232,.067,.008,.004,2),n%2&&I(e,n===3?Xe:Vn,.027,.005,.007,i,-.224,.079)}for(let n of[-1,1]){$c(e,.547*n,.088,.049,.81*n+.31*t);for(let i=-1;i<2;i++){let r=.547*n+i*.052;H(e,vn,.021,r,-.099,.046,.022),Q(e,Xt,S(r,-.099,.056),S(r,-.099+.018*n,.093),.006),H(e,i===1?Gn:Ke,.009,r,-.099+.018*n,.094,.015)}for(let i=-1;i<=1;i++)I(e,i===n?Xe:jt,.039,.016,.007,.552*n+i*.059,-.214,.048)}}function c0(o,t){let e=t.airlock=M(o,0,1.06,.135);e.userData.keep=!0,e.name="EVA • 出舱",e.rotation.x=-.24,e.scale.set(.837,.813,.803);for(let i of[-1,1])H(e,wt,.065,i*.549,-.047,-.024,.102,24),Q(e,E,S(.45*i,-.044,-.045),S(.45*i,-.205,-.214),.031,.033);R(e,wt,1.142,.42,.112,0,0,0,.128,.022,10),dt(e,E,1.128,.402,.11,.029,.05,0,0,.042),$t(e,Xe,1.072,.351,.09,.012,0,0,.065),R(e,o0,1.044,.326,.036,0,0,.058,.086,.016,9);let n=typeof document>"u"?new ae:h0();typeof document>"u"&&(n.userData.exit=!0),me(e,K(16777215,{alphaTest:.3,map:n}),1.047,.326,0,0,.078),at(e,!0)}function h0(){return St(1024,304,(o,t,e)=>{Qs(o,0,0,t,e,76),o.clip();let n=o.createLinearGradient(0,0,0,e);n.addColorStop(0,"#12545c"),n.addColorStop(.48,"#08343c"),n.addColorStop(1,"#052636"),o.fillStyle=n,o.fillRect(0,0,t,e),o.lineWidth=10,o.strokeStyle=jn,o.lineCap="round",o.lineJoin="round",He(o,182,152,98),o.stroke(),o.beginPath(),o.moveTo(182,200),o.lineTo(182,95),o.moveTo(129,145),o.lineTo(182,92),o.lineTo(235,145),o.stroke(),o.fillStyle=$r,o.font="bold 170px Microsoft YaHei, sans-serif",o.fillText("出 舱",359,188),o.fillStyle=jn,o.font="bold 35px Consolas, monospace",o.fillText("E V A   /   0 1",373,256);for(let i=0;i<3;i++)o.fillStyle=i===0?"#91ffe5":"#54aeab",o.fillRect(862,88+i*50,72,26)})}function Qc(o,t){let e=M(o,0,2.139,-3.968);e.name="03 • Bay window";let n=7.12,i=3.227,r=.858;Zn(e,Ut,8.09,4.33,n,i,r,0,-.1,1.33,.203);let s=(c,h,u,f,d)=>dt(e,c,n+h*2,i+h*2,r+h,u,f,0,0,d,22);s(Tt,.177,.31,.26,.055),s(Ke,.128,.22,.36,.118),s(pt,.12,.17,.12,.299),s(It,.106,.125,.119,.336),s(E,.046,.038,.081,.398),s(vn,-.012,.078,.386,.177),$t(e,ie,n-.031,i-.031,r-.015,.0132,0,0,.385,.016,25),s(Tt,-.089,.099,.174,.156),$t(e,Xt,n-.217,i-.217,r-.108,.033,0,0,.227,.042,20),s(Ut,-.179,.095,.384,-.035),$t(e,ye,n-.38,i-.38,r-.19,.009,0,0,.172,.008,24,6),s(wt,-.253,.064,.335,-.093);for(let c of[-1,1]){for(let h=0;h<9;h++){let u=A/2*(h+.5)/9,f=c*(n/2-r+(r+.107)*L(u)),d=i/2-r+(r+.107)*w(u),p=M(e,f,d,.407);p.rotation.z=c*(u-A/2),h===1||h===7?(R(p,E,.106,.197,.053,0,0,0,.018,.01),R(p,Dt,.065,.134,.021,0,0,.024,.019,.007,4),H(p,W,.015,0,.047,.04),H(p,W,.015,0,-.047,.04)):H(p,W,.014,0,0,0,.043,6)}for(let h=0;h<3;h++){let u=M(e,3.5*c,-.58+h*.61,.395);dt(u,E,.135,.434,.061,.034,.05,0,0,0,5),R(u,wt,.117,.4,.04,0,0,0,.05),R(u,Xe,.043,.231,.036,0,0,.024,.022,.005)}}let a=me(e,K(16777215,{transparent:!0,side:Mt,blending:de,depthWrite:!1,map:St(1536,768,(c,h,u)=>{let f=c.createLinearGradient(0,0,0,u);for(let[d,p]of[[0,"#85d6ff44"],[.21,"#93b3ec05"],[.39,"#3273bf00"],[.76,"#167bcc03"],[1,"#4791fc2d"]])f.addColorStop(d,p);c.fillStyle=f,c.fillRect(0,0,h,u);for(let[d,p]of[[139,.031],[262,.018],[1332,.022],[1240,.012]]){c.save(),c.translate(d,0),c.transform(1,0,-.44,1,0,0);let m=c.createLinearGradient(0,0,102,0);m.addColorStop(0,"rgba(204,228,255,"+p+")"),m.addColorStop(1,"rgba(120,203,250,0)"),c.fillStyle=m,c.fillRect(0,0,102,u),c.restore()}})}),n-.128,i-.11,0,0,.002);a.renderOrder=-1;let l=M(o,0,0,-3.49);l.name="04 • Flight deck",rt(l,Tt,7.15,.922,.172,0,.099,-.018,.132,.028),R(l,vn,7.051,.69,.78,0,.385,-.044,.146,.039),rt(l,It,7.176,.97,.147,0,.714,-.034,.183,.038,10),rt(l,E,7.161,.976,.036,0,.681,-.033,.176,.009,10);for(let c=-2;c<=2;c++){let h=M(l,c*1.36,0,0);if(R(h,kt,1.342,.574,.131,0,.406,.327,.097,.031),R(h,Mi,1.263,.487,.054,0,.409,.409,.088,.014),dt(h,pt,1.189,.423,.069,.022,.024,0,.402,.431,5),R(h,wt,1.063,.318,.038,0,.397,.433,.076,.007),c)for(let f=-9;f<=9;f++){let d=f*.051;I(h,f===-9||f===9?E:Tt,.022,.246,.022,d,.393,.463).rotation.y=.36,f%4===0&&I(h,jt,.008,.151,.007,d+.018,.397,.46)}else{for(let f of[-1,1])for(let d=0;d<4;d++)I(h,d===2?Vn:Xt,.159,.015,.02,.354*f,.325+d*.045,.464);ce(h,.463,.218,0,.397,.459,[["NOEL",.5,.325,.392],["O R B I T",.5,.755,.19]],null,512)}Tc(h,W,1.155,.359,0,.405,.451),R(h,jt,.74,.019,.018,0,.094,.443,.008,.003);let u=M(h,0,.966,.018+.049*c*c);if(u.rotation.order="YXZ",u.rotation.y=-.09*c,u.rotation.x=-.685,R(u,Tt,1.358,.692,.158,0,.015,-.047,.075,.035),R(u,wt,1.308,.618,.043,0,.006,.021,.059,.01),c){let f=M(u,0,.052,.052);f.userData.keep=!0,f.name="Meteor control "+c,t.panels.push(f),R(f,E,.943,.426,.073,0,0,-.011,.055,.019),R(f,vn,.91,.399,.047,0,0,.013,.048,.012),me(f,K(16777215,{map:St(768,294,(d,p,m)=>a0(d,p,m,c))}),.852,.332,0,0,.04)}else c0(h,t);c&&l0(u,c)}jc(l,t)}var er=K(16772273),al=N(16775390),u0=N(1139025),ll=N(1321017),jr=N(9643830),ve=je(14391360);function th(o,t,e,n,i,r,s,a){let l=M(o,e,n,.401);l.userData.keep=!0,l.rotation.z=t==="sock"?.071:-.074,l.name="Flight note • "+t;let c=St(640,260,h=>{h.fillStyle="#ffebbc",h.fillRect(0,0,640,260),h.lineWidth=5,h.strokeStyle="#b8834c",h.strokeRect(14,14,612,232),h.fillStyle=a,h.font="bold 35px Microsoft YaHei",h.textAlign="center",h.fillText("✦    星 夜 号   /   "+(t==="sock"?"01":"02")+"    ✦",320,73),h.fillStyle="#533327",h.font="bold 47px Microsoft YaHei",h.fillText(s[0],320,148,574),h.fillText(s[1],320,215,565)});return me(l,K(16777215,{map:c}),i,r,0,0,.005),I(l,ve,i+.025,r+.022,.018,0,0,-.011,.009),le(l,jr,.025,0,r*.5-.02,.021),l}function f0(o,t,e){let n=M(o,t,e,.654);n.userData.keep=!0,n.name="The solstice snow globe",ft(n,ll,.345,.383,.09,0,-.321,0,64),ft(n,jr,.322,.343,.105,0,-.243,0,64);for(let[m,g]of[[-.363,.379],[-.289,.348],[-.214,.331]])Pe(n,ve,g,.012,0,m,0).rotation.x=A/2;let i=M(n);i.userData.keep=!0;let r=M(i);r.userData.keep=!0,le(r,al,.298,0,-.172,0).scale.y=.072;let s=M(r,.025,-.124,.021);I(s,jr,.171,.112,.133,0,0,0,.009);let a=M(s,0,.058,0);for(let m of[-1,1])I(a,ll,.134,.021,.177,.048*m,.034,0,.003).rotation.z=-m*.633,I(a,al,.14,.015,.181,.051*m,.046,0,.004).rotation.z=-m*.633;I(s,jr,.024,.082,.024,.057,.117,-.031);for(let m=-1;m<=1;m++)I(s,m?er:ve,.031,m?.038:.068,.009,.053*m,m?.014:-.012,.068,.003);for(let[m,g,x]of[[-.166,.012,1],[.157,-.07,.824],[-.055,-.167,1.31],[.157,.094,.54]]){for(let _=0;_<3;_++){let y=-.077+_*.066*x,v=(.163-.021*_)*x,T=(.078-.013*_)*x;ft(r,u0,.001,T,v,m,y,g,14),ft(r,al,.001,T*.816,v*.829,m,y+v*.126,g,14)}le(r,er,.009,m,-.065+.197*x,g)}let l=le(r,er,.038,.136,.127,-.071);_t(l,16767609,3.5,0,0,0,.48),at(r,!0);let c=je(10738426);c.reflectivity=.25,c.opacity=.14,c.transparent=!0,c.depthWrite=!1,c.shininess=106,Y(i,new Yt(.346,60,42),c);let h=K(15203583,{transparent:!0,opacity:.76,depthWrite:!1});for(let[m,g,x]of[[-.136,.184,.068],[-.205,.118,.024],[.236,-.066,.031]]){let _=le(i,h,1,m,g,Math.sqrt(.12110399999999999-m*m-g*g));_.scale.set(x*.34,x,.004),_.lookAt(_.localToWorld(S(m,g,1))),_.rotation.z=-.57}let u=Pe(i,h,.343,.003,0,0,.005),f=new Et(new Float32Array(567),3),d=new ht;d.setAttribute("position",f);let p=new Hi(d,new li({color:16776433,size:.009,transparent:!0,depthWrite:!1,opacity:.95}));return p.raycast=()=>{},p.frustumCulled=!1,i.add(p),at(n,!0),d0(n,i,r,u,p)}function d0(o,t,e,n,i){let r=i.geometry.attributes.position,s=0,a=0;return{o,parts:[o,t,e,n,i],start(){a=6.7},step(l,c){a=Math.max(0,a-c);let h=$e(a/5),u=6.7-a;t.rotation.z=.187*w(u*13)*Math.exp(-u*2.65),s+=c*(.061+h*1.84),e.rotation.y=s,n.rotation.y=.29*w(l*.27);for(let f=0;f<r.count;f++){let d=(f*.618033989+.01)%1,p=.303*Math.sqrt(d),m=Math.sqrt(.104-p*p),g=Math.max(-.182,-m),x=(1+(f*.2771-p0(l,f)-s*.103)%1)%1,_=f*2.392+s*1.1+l*.11+x*.85;r.setXYZ(f,p*L(_),g+(m-g)*x,p*w(_))}r.needsUpdate=!0},get busy(){return a>0}}}var p0=(o,t)=>o*(.044+.007*(t%9));function eh(o,t,e){if(t<0){e.socksNote=th(o,"sock",-2.212,1.387,1.26,.43,["如果点五次袜子","会发生什么呢？"],"#953e37");return}I(o,ll,2.478,.116,.643,-1.611,.995,.533,.025),I(o,ve,2.499,.029,.661,-1.611,1.047,.53,.011),e.crystal=f0(o,-2.243,1.439);let n=e.chimes=M(o,-1.398,1.974,.445);n.userData.keep=!0,Pe(n,ve,.201,.011,0,.049,.02).rotation.x=A/2;for(let s=0;s<6;s++){let a=.193*L(s*A/3),l=.193*w(s*A/3),c=.225+.08*L(s*1.7);ft(n,ve,.003,.003,.223,a,-.058,l,6),ft(n,s%2?er:ve,.019,.024,c,a,-.123-c/2,l,12),le(n,ve,.024,a,-.145-c,l)}ut(n,ve,[S(0,.17,0),S(-.199,.045,0),S(-.199,.044,.016)],.006),ut(n,ve,[S(0,.17,0),S(.199,.045,0),S(.199,.044,.016)],.006),le(n,jr,.059,0,-.264,0),at(n,!0);let i=e.orbitCharm=M(o,-.735,1.712,.454);i.userData.keep=!0,Pe(i,ve,.236,.014,0,0,0),Pe(i,er,.219,.004,0,0,0);for(let s=0;s<8;s++)le(i,ve,.022,.24*L(s*A/4),.24*w(s*A/4),0);let r=ft(i,ve,.007,.007,.18,0,.33,0,8);le(i,je(4819097),.127,0,0,0);for(let s=0;s<3;s++)Pe(i,s===1?er:ve,.16+s*.012,.005,0,0,0).rotation.set(1.25,0,-.27,"ZXY");at(i,!0),e.globeNote=th(o,"globe",-2.248,2.173,1.052,.378,["摇一摇水晶球","把极光送到窗外"],"#28665a")}var Si=Ot(271224),nh=[Ut,Zt,Hr,Sn,Mn,Tt,yi,bn,Mi,Lt,Fe],qM=N(16768676,{specular:1643011}),m0=N(14992267,{specular:1249807}),sh=N(2840694),YM=N(7782854),g0=N(16103010),ZM=N(726829),x0=new Yt(1,8,5);function ih(o,t,e,n,i,r){Y(o,x0,t,e,n,i).scale.setScalar(r)}function _0(o,t,e,n){let i=new Ge(e,{depth:.06,bevelSegments:3,steps:1,bevelSize:.024,bevelThickness:.037,curveSegments:6}),r=i.attributes.position,s=i.attributes.uv;for(let a=0;a<r.count;a++)s.setXY(a,(r.getX(a)+.16)*1.36,(r.getY(a)+.26)*1.36);return Y(o,i,t,0,0,n-.03)}var nn=new Ce;nn.moveTo(-.105,.165);nn.lineTo(-.117,-.116);nn.bezierCurveTo(-.123,-.211,-.052,-.277,.032,-.263);nn.lineTo(.239,-.222);nn.bezierCurveTo(.328,-.2,.292,-.083,.223,-.074);nn.lineTo(.141,-.074);nn.quadraticCurveTo(.096,-.071,.102,-.003);nn.lineTo(.112,.165);nn.closePath();var JM=K(16771780);function y0(o,t,e,n,i){H(o,Dt,.052,e+.039,n+.309,i-.036,.082,20),H(o,E,.032,e+.039,n+.309,i+.014,.039,18);let r=M(o,e,n,i);r.rotation.z=-.16,r.userData.keep=!0,r.name="Stocking "+(t+1);let s=[Hn,bn,Wn,Hn][t%4];_0(r,s,nn,0),q(r,qe,.253,-.154,.003,.083,.103,.081,19).rotation.z=.21,q(r,qe,-.065,-.194,.001,.075,.077,.069,17),R(r,qe,.326,.122,.169,0,.18,0,.054,.046);for(let l=0;l<13;l++){let c=l/12-.5,h=I(r,l%4===2?Ke:qe,.016,.096,.016,.278*c,.18,.081-.013*(c*2)**8,.007);h.scale.y=1-.13*(2*c)**8}R(r,s,.279,.027,.154,0,.105,0,.012,.008);for(let l=0;l<10;l++){let c=.012+.021*l;I(r,qe,.013,.005,.005,c,-.218+.189*c,.058).rotation.z=.186}let a=tt(r,E,.056,.008,0,.266,-.01,20,5);if(a.scale.x=.56,t%2===0)Pt(r,t%4===0?W:Fe,.092,.019,0,-.018,.073,5,.47),ih(r,E,0,-.018,.095,.012);else for(let l=0;l<6;l++){let c=M(r,0,-.012,.071);c.rotation.z=A/3*l,I(c,Fe,.011,.08,.009,0,.039,0);for(let h of[-1,1])I(c,Fe,.008,.038,.01,.012*h,.047,0).rotation.z=-h*.71}for(let l of[-1,1])for(let c of[-1,1])ih(r,qe,.092*l,.066*c-.01,.065,.007);return r}function v0(o,t,e,n,i,r){let l=M(o,t,e,r);R(l,wt,n+.089,i+.088,.077,0,0,-.064,.095);let c=Ct(l,Sn,96,64,(h,u)=>{let f=Math.abs(w((h*6+u*4)*A/2)),d=Math.abs(w((h*6-u*4)*A/2)),p=We(Math.min(1-h,h,1-u,u)*21);return[(h-.5)*n,(u-.5)*i,-.014+(.026+.058*(f*d)**.6)*p,2*h,u]});for(let h=1;h<6;h++)for(let u=1;u<4;u++)(h+u)%2===0&&H(l,E,.021,(h/6-.5)*n,(u/4-.5)*i,.006,.055,12);$t(l,pt,n+.016,i+.016,.053,.018,0,0,-.016)}var b0=["ATLAS","LUNA","EARTH","FABLES","NOËL","WISH","MARS","LIGHT","STARS","ARCTIC","ORBIT","OCEAN"],M0=N(16307353,{alphaTest:.42,map:St(1536,512,(o,t,e)=>{for(let n=0;n<12;n++){let i=n*128+64;o.save(),o.translate(i,256),o.rotate(A*.5),o.fillStyle="#fff",o.font="bold 69px Georgia, serif",o.textAlign="center",o.textBaseline="middle",o.fillText(b0[n],0,0,465),o.restore()}})});function oh(o,t,e,n,i,r,s,a,l=0){let c=M(o,t,e,n),h=nh[a%nh.length];c.rotation.z=l,I(c,m0,i*.81,r-.02,s-.013,0,r/2,-.004);for(let f of[-1,1])I(c,h,.009,r,s,f*(i*.5-.005),r*.5,0);let u=R(c,h,i,r,.042,0,r*.5,s*.5-.01,.014,.009,2);for(let f of[.093,.14,.835,.881])I(c,f>.8?W:E,i*.89,.005,.003,0,r*f,s*.5+.012);if(h!==Fe){let f=new Qt(i*.69,r*.44),d=f.attributes.uv;for(let p=0;p<d.count;p++)d.setX(p,(d.getX(p)+a%12)/12);Y(c,f,M0,0,r*.512,s*.5+.013),i>.089&&Pt(c,E,.018,.004,0,r*.212,s*.5+.014,4)}return c}function en(o,t,e,n,i,r,s=!0){let a=t;for(let l=0;l<i;l++){let c=.055+.052*Si(),h=.282+.175*Si(),u=.223+.073*Si();oh(o,a+c/2,e,n+Si()*.039,c,h,u,(r+Math.floor(Si()*8)+l*3)%12,l===i-1&&s?-.183:0),a+=c+.008}return a}function mo(o,t,e,n,i){for(let r=0;r<3;r++){let s=.052+r*.008,a=.42-r*.025,l=M(o,t,e+s*.5,n);l.rotation.y=(r-1)*.096,oh(l,a*.5,0,0,s,a,.264,i+r,A*.5),e+=s+.003}}function rh(o,t,e,n,i=1){let r=M(o,t,e,n);r.scale.setScalar(i),zt(r,Fe,[[0,0],[.112,0],[.126,.019],[.157,.189],[.168,.202],[.167,.226],[.152,.232],[.142,.204],[0,.194]],0,0,0,28);for(let s=0;s<3;s++)tt(r,s===2?E:Ut,.155+s*.003,.005,0,.176+s*.014,0,28,5).rotation.x=A/2;ft(r,Lt,.141,.141,.017,0,.205,0,26);for(let s=0;s<16;s++){let a=M(r,0,.195,0),l=.26+Si()*.14;a.rotation.y=s*2.4,Ct(a,[bi,vi,kn][s%3],4,8,(c,h)=>{let u=w(h*A)**.63;return[(c-.5)*(.136-s*.002)*u,l*h*(.64+s*.063)-.14*h**4,.021+(.291-s*.015)*h+.026*(2*c-1)**2*u+.035*h**3]}).material.side=Mt}}function cl(o,t,e,n,i=1,r=Fe){let s=M(o,t,e,n);s.scale.setScalar(i),zt(s,r,[[0,.006],[.086,.006],[.103,.018],[.11,.051],[.114,.19],[.11,.2],[.1,.202],[.097,.173],[.091,.04],[0,.039]]),tt(s,E,.109,.006,0,.198,0,34,5).rotation.x=A/2,ft(s,Lt,.096,.095,.006,0,.179,0,32),tt(s,r,.064,.014,.113,.114,0,24,8).scale.x=.91,Pt(s,r===Zt?W:pt,.043,.009,0,.113,.113,5,.48);for(let a=0;a<4;a++)q(s,qe,.039*w(2.4*a),.183+.014*Si(),.034*L(a*2.4),.024,.016,.025,10)}function S0(o,t,e,n,i){let r=M(o,t,e,n);zt(r,Lt,[[0,0],[.214,0],[.213,.039],[.178,.055],[.177,.083],[0,.083]]),ft(r,E,.191,.201,.024,0,.052,0),zt(r,E,[[.112,.083],[.096,.099],[.025,.118],[.011,.213]]),q(r,g0,0,.29,0,.098,.098,.098,24),tt(r,E,.116,.011,0,.29,0,36,6).rotation.x=.65;let s=M(r,0,.283,0);s.userData.keep=!0,s.name="Orrery";for(let[h,u]of[.173,.269,.319].entries()){let f=M(s);f.rotation.z=.42-h*.26,f.rotation.y=1.25*h,tt(f,W,u,.0048,0,0,0,42,5).rotation.x=A/2;let d=M(f,u,0,0);d.rotation.z=-.26;let p=h===2?.044:.052;q(d,[yi,Mn,sh][h],0,0,0,p,p,p,16),h===1&&(tt(d,E,.083,.01,0,0,0,26,6).rotation.x=A/2)}let a=R(r,E,.322,.072,.04,0,.054,.212,.02);a.userData.keep=!0;let l=_t(s,10349311,.9,0,0,0,.79);l.visible=!1,i.orbLight=l,ce(r,.296,.051,0,.054,.234,[["S T A R   M A P",.5,.526,.82,"#512614"]],null,512,!0),i.orrery=s,i.orreryButton=a,at(s,!0);let c=Y(s,new Yt(.312,18,12),new Je({visible:!1}));c.scale.y=.635,c.name="Orrery pick volume"}function T0(o,t,e,n,i){let r=M(o,t,e,n);for(let l of[-1,1])Q(r,E,S(.091*l,0,0),S(.057*l,.077,0),.015),q(r,pt,.102*l,.361,0,.078,.041,.052,14).rotation.z=-l*.47;let s=M(r,0,.185,0);H(s,Ut,.192,0,0,.015,.117,48),H(s,Fe,.16,0,0,.076,.038,50),tt(s,E,.167,.019,0,0,.088,56);for(let l=0;l<12;l++){let c=$*l/12;I(s,Lt,.007,.021,.008,.135*w(c),.135*L(c),.101).rotation.z=-c}let a=[];for(let[l,c]of[.071,.119,.138].entries()){let h=M(s,0,0,.107+.005*l);h.userData.keep=!0,I(h,l===2?Zt:wt,l===2?.004:.011,c+.019,.005,0,(c-.019)/2,0),a.push(h)}H(s,W,.019,0,0,.124,.013),i.clock=a}function w0(o,t,e,n){let i=M(o,t,e+.238,n);i.rotation.z=.285,Q(i,pt,S(-.28,0,0),S(.224,0,0),.065,.097,32),Q(i,Tt,S(.211,0,0),S(.316,0,0),.113,.114,32),Q(i,sh,S(.31,0,0),S(.317,0,0),.098,.096,32);for(let[r,s]of[[-.283,.076],[-.091,.088],[.171,.104],[.293,.124]])Q(i,E,S(r,0,0),S(r+.025,0,0),s,s,22);for(let r of[-1,1])Q(o,Dt,S(t+.195*r,e,n),S(t,e+.248,n),.019,.022)}function A0(o,t,e){let i=M(o,1.603,0,0);R(i,It,2.83,2.707,.169,0,1.697,.21,.174,.051),R(i,Ut,2.687,1.961,.082,0,1.948,.302,.124,.027),dt(i,E,2.672,1.984,.144,.027,.024,0,1.946,.347);for(let r of[-1,1])R(i,Ne,.144,2.528,.301,r*1.334,1.685,.411,.059,.022),R(i,E,.024,2.172,.031,r*1.334,1.69,.566,.012);for(let r=0;r<3;r++){let s=M(i,0,1.027+r*.602,0);yn(s,3.44,.51,0,.438,.348,.55),yn(s,3.81,.32,0,.006,.347,.51),rt(s,It,2.652,.427,.093,0,-.046,.484,.036,.016),R(s,E,2.564,.018,.022,0,-.038,.697,.009),R(s,ie,2.445,.014,.026,0,-.084,.671,.007,.004);for(let a of[-1,1])H(s,E,.019,a*1.27,-.04,.714);t===-1&&r===0&&(en(s,-.642,0,.49,4,1),mo(s,-.02,0,.507,3),cl(s,-.041,.182,.5,.9,Zt),rh(s,.58,0,.472,.834),en(s,.801,0,.5,3,0,!1)),t===-1&&r===1&&(T0(s,-.949,0,.477,e),en(s,-.651,0,.49,9,4),mo(s,.565,0,.502,5),en(s,.869,0,.51,4,7,!1)),t===-1&&r===2&&(en(s,-1.237,0,.49,10,6),w0(s,.18,0,.511),en(s,.672,0,.497,5,5,!1)),t===1&&r===0&&(mo(s,-.961,0,.503,1),en(s,-.623,0,.5,10,9),cl(s,.605,0,.532,1.22),cl(s,.985,0,.508,1.1,yi)),t===1&&r===1&&(en(s,-1.242,0,.498,7,2),rt(s,It,.689,.593,.063,.015,-.034,.61,.183,.015),rt(s,E,.669,.559,.019,.015,-.03,.637,.172,.007),S0(s,.015,0,.687,e),en(s,.526,0,.505,7,3,!1)),t===1&&r===2&&(rh(s,-.917,0,.472,.926),en(s,-.576,0,.486,12,6),mo(s,.898,0,.498,1))}rt(i,kt,2.812,.391,.141,0,2.925,.448,.054,.014),R(i,ie,2.551,.024,.038,0,2.835,.585,.012);for(let r=-1;r<=1;r++){let s=r*.848;R(i,Ne,.824,.496,.224,s,.679,.411,.075,.016),dt(i,Dt,.751,.424,.052,.027,.033,s,.679,.532,5),R(i,E,.167,.057,.024,s,.711,.546,.018),R(i,Lt,.116,.017,.038,s,.707,.559,.008)}}function ah(o,t){for(let e of[-1,1]){let n=M(o,4*e,0,0);n.rotation.y=-e*A/2,n.name=e===-1?"05 • Port berths":"06 • Starboard library";for(let[r,s,a,l,c]of[[.092,.194,.204,.218,wt],[.212,.067,.213,.228,E],[.27,.028,.212,.242,jt],[.32,.068,.206,.201,kt],[3.02,.117,.284,.198,It],[2.945,.027,.33,.117,E]])I(n,c,7.913,s,l,0,r,a);for(let r=-1;r<2;r++){let s=r*3.28;R(n,Ut,.238,2.892,.206,s,1.584,.253,.084,.03);for(let a of[-1,1])R(n,pt,.024,2.635,.022,s+a*.083,1.63,.356,.01);for(let a of[.55,2.657])H(n,E,.058,s,a,.369,.048,18),H(n,wt,.029,s,a,.397,.02,6);R(n,kt,.352,.302,.265,s,.444,.252,.085,.04),R(n,kt,.352,.392,.311,s,2.88,.251,.085,.04),Pt(n,W,.085,.021,s,2.854,.431,4)}let i=-1.633;R(n,Ne,2.875,2.574,.088,i,1.665,.124,.146,.035),v0(n,i,1.641,2.619,1.581,.216);for(let r=-1;r<2;r++){R(n,It,.861,.364,.085,i+r*.893,.596,.257,.055,.015),dt(n,pt,.765,.268,.051,.029,.024,i+r*.893,.596,.296,4);for(let s=-4;s<=4;s++)I(n,Lt,.016,.185,.011,i+r*.893+s*.071,.596,.307)}if(Q(n,E,S(-2.981,e<0?2.308:2.136,.311),S(-.29,e<0?2.308:2.136,.311),.026,.026,20),eh(n,e,t),e<0)for(let r=0;r<4;r++){let s=y0(n,r,-2.857+r*.481,2.002,.376);t.socks.push(s),yn(n,.526,.85,-2.829+r*.481,1.94,.291,.54)}R(n,Ut,2.636,.363,.078,i,2.669,.242,.121,.023),dt(n,E,2.545,.284,.11,.021,.023,i,2.666,.289),ce(n,1.481,.195,i,2.665,.288,[[e<0?"P O L A R I S    /    0 1":"C A P E L L A    /    0 2",.5,.512,.53,"#ffdb86"]],null,768,!0);for(let r of[-1,1])for(let s=0;s<3;s++)Pt(n,s===1?ne:W,s===1?.069:.038,.012,i+r*(.823+s*.127),2.66,.308,4,.32);A0(n,e,t)}}var ue=Ot(82247),go=N(9177126,{name:"Crimson velvet",specular:7683126,shininess:12,side:Mt,map:St(256,256,(o,t,e)=>{o.fillStyle="#efedef",o.fillRect(0,0,t,e),zn(o,t,e,.123,3)})}),_o=N(14917707,{specular:16770713,shininess:53}),lh=K(16768911);lh.color.multiplyScalar(2.34);var E0=new Yt(1,8,6);function xo(o,t,e,n,i,r){let s=Y(o,E0,t,e,n,i);return s.scale.setScalar(r),s}function R0(o,t,e,n,i=1){let r=M(o,t,e,n);r.scale.setScalar(i),zt(r,E,[[.069,-.361],[.079,-.352],[.04,-.125],[.031,-.054],[.026,-.042],[0,-.042]],0,0,0,26);for(let s=0;s<24;s++){let a=$*s/24,l=.076+.011*ue(),c=.347+.026*ue();Q(r,s%2?_o:W,S(.029*w(a),-.057,.029*L(a)),S(l*w(a+.13),-c,l*L(a+.13)),.006,.009,5)}q(r,_o,0,-.042,0,.058,.072,.057);for(let s of[-1,0,1])tt(r,W,.051,.006,0,-.089+s*.011,0,25,5).rotation.x=A/2}function C0(o,t){let e=M(o,t*3.276,2.161,-3.469);e.name=(t>0?"R":"L")+" • Velvet drape";function n(r,s){let a=s-.48,l=Math.abs(a)*2,c=.262+(a>0?.64:.38)*l**.88,h=(7.36*r+.073*w(7*s+4*r)+.136*w(s*11+r))*$,u=w(h)*(.022+l*.031)+.017*w(h*2)*l+.018*L(h*.46)*l;return[t*(.165-(1-r)*c-.028*L(9*s)),-1.192+s*2.546+.023*L(7*r*$)*(1-s)**9,.024+u+.051*L(A*a)+.134*r]}Ct(e,go,122,63,n,t<0);for(let r of[.005,.026,.977])ut(e,r===.026?pt:_o,Array.from({length:52},(s,a)=>S(...n(r,a/51)).add(S(0,0,.007))),.007,!1,58);for(let r=0;r<3;r++){let s=[];for(let a=0;a<=34;a++){let l=a/34;s.push(S(t*(.27-.46*l),.203-.299*l-.063*w(l*A)+.022*r,.249+.106*w(l*A)+.01*w(33*l+r)))}ut(e,r%2?_o:W,s,.014,!1,42)}let i=M(e,-t*.182,-.073,.247);tt(i,W,.051,.014,0,0,0,32),q(i,E,0,0,0,.023,.034,.024);for(let r of[-1,1]){let s=.184+.038*r;ut(i,E,[S(),S(.059*r,-.072,.047),S(.058*r,-s,.032)],.011,!1,16),R0(i,.058*r,-s,.032,.852)}}function I0(o,t,e,n,i,r){let s=M(o,t,e,n);s.scale.setScalar(i),s.rotation.set(.31,0,r),zt(s,Ki,[[.075,-.123],[.105,-.124],[.114,-.116],[.111,-.106],[.093,-.092],[.076,-.032],[.072,.035],[.057,.076],[.024,.092],[0,.092]],0,0,0,44),zt(s,Dt,[[.099,-.124],[.067,-.064],[0,.019]],0,0,0,32).material.side=Mt;for(let a of[-.078,-.065,.026,.035])tt(s,W,a>0?.074:.091,.004,0,a,0,36,6).rotation.x=A/2;q(s,E,0,-.108,0,.032,.033,.032);for(let a=0;a<12;a++){let l=a*A/6;xo(s,W,.079*w(l),-.04,.079*L(l),.007)}tt(s,E,.026,.007,0,.107,0,18)}function P0(o,t,e,n,i){let r=M(o,t,e,n);r.scale.setScalar(i);for(let s of[-1,1]){let a=function(c,h){let u=h*$,f=w(c*A*.73),d=.055+.118*f;return[s*(c*.346+.033*f*w(u)),d*L(u)+.082*c+.046*w(4*c)+.013*L(3*u),.005+.116*f*w(u)+.025*w(3*u)*c+.059*c]};Ct(r,go,24,36,a,s<0),ut(r,pt,Array.from({length:41},(c,h)=>S(...a(1,h/41))),.006,!0,48);let l=(c,h)=>[s*(.011+.21*w(1.96*h)+.094*h+(c-.5)*(.091+.103*h)),-.487*h+.098*(1-Math.abs(c*2-1))*h**6+.053*c*h,.031+.052*w(h*7+c)+.037*L(c*$)];Ct(r,go,12,31,l);for(let c of[.04,.968])ut(r,Dt,Array.from({length:29},(h,u)=>S(...l(c,u/28))),.004,!1,30);ut(r,E,[S(),S(s*.048,-.118,.128),S(s*.109,-.23+s*.033,.171)],.008,!1,12),I0(r,s*.109,-.313+s*.037,.19,1.053+s*.079,.22*s)}r.rotation.y=-Math.sign(t)*.555,q(r,go,0,.029,.067,.084,.102,.091);for(let s of[-1,1])ut(r,Zt,[S(s*.06,.093,.085),S(s*.043,.017,.153),S(s*.049,-.051,.076)],.007)}var L0=St(512,384,(o,t,e)=>{o.lineCap="round";let n=(i,r,s,a,l,c)=>{o.strokeStyle=l,o.lineWidth=c,o.beginPath(),o.moveTo(i,r),o.lineTo(s,a),o.stroke()};n(9,195,482,189,"#795328",6);for(let i=0;i<124;i++){let r=ue(),s=6+r*443,a=(1-r*.67)*(49+106*ue());n(s,193,s+a*(.61+.36*ue()),193+a*(ue()>.5?1:-1)*(.66+.66*ue()),["#0a3023","#236245","#0c482c","#335f38","#6e8947","#3f7246","#2f5938"][i%7],2+ue()*3)}}),D0=N(16777215,{map:L0,side:Mt,alphaTest:.34,specular:1054475});function U0(o,t,e,n,i){let r=M(o,t,e,n);r.scale.setScalar(i),r.rotation.x=.54,r.rotation.z=-.42,q(r,kt,0,0,0,.071,.145,.071,12);for(let s=0;s<6;s++){let a=s/6;for(let l=0;l<7;l++){let c=$*l/7+s*.4,h=.067*w((.15+.86*a)*A),u=M(r,h*L(c),.085-.22*a,h*w(c));u.rotation.y=-c;let f=q(u,(l+s)%3===0?pt:Dt,0,0,0,.021,.054,.034,7);f.rotation.z=.736}}}function ch(o){for(let t of[-1,1]){C0(o,t);let e=M(o);e.name="Fir & bells "+t;let n=r=>S(t*(2.346+.881*Math.min(1,r*2.76)+.062*w(r*8)),3.465-.234*L(A*r*1.51)+.059*w(11*r),-3.168+4.583*r),i=[];for(let r=0;r<=66;r++){let s=r/66,a=n(s);i.push(a);let l=M(e,...a.toArray());for(let c=0;c<6;c++){let h=c*2.4+s*12.18,u=.055+.091*ue(),f=.213+.123*ue(),d=Y(l,new Qt(f*1.44,f*.81),D0,-t*.024,u*L(h),u*w(h));d.rotation.order="YXZ",d.rotation.y=-1.09*t+.93*w(h),d.rotation.z=.723*L(h)+.58*ue(),d.rotation.x=ue()*A}if(r%9===2&&U0(l,-t*.146,-.049,.101,.803),r%5===1)for(let c=0;c<5;c++)xo(l,Wr,-t*(.126+.046*L(c*2.51)),.047*w(c*2.51),.126+.016*ue(),.027+ue()*.015);if(r%2===0){let c=S(-t*(.14+.055*ue()),.104*L(r*1.271),.117+.092*w(r*.873));xo(l,r%6?lh:ne,...c.toArray(),.016+.009*ue()),_t(l,16750122,.39,...c.toArray(),.63)}}ut(e,Wn,i,.096,!1,69),P0(e,t*2.936,3.429,-1.174,1.028);for(let[r,s,a,l]of[[2.892,-1.442,2.867,.151],[3.099,-.588,2.948,.088]]){let c=M(e,r*t,a,s);c.rotation.y=-t*.36,Q(c,E,S(0,l*.8,0),S(0,.694,0),.0038);for(let h=0;h<12;h++)xo(c,W,0,l+.04*h,0,.009);Zr(c,l)}}}var yo=Ot(65049),N0=[vi,kn,bi,yi];function F0(o,t,e,n,i){q(o,Wr,t,e,n,i,i,i,10),q(o,Fe,t-i*.25,e+i*.5,n+i*.78,i*.15,i*.15,i*.15,6)}function vo(o,t,e,n,i=1){let r=M(o,t,e,n);r.scale.setScalar(i);let s=(a,l,c)=>{let h=$*l,u=.024+.123*w(a*A*.86)+.021*a,f=u*(1+.061*L(5*h))*L(h);return[c*(.024+a*.252+.042*w(h)*a),f+.053*w(a*A*.68),.66*u*w(h)+.023*a]};for(let a of[-1,1]){let l=function(c,h){return[a*(.019+h*.175+(c-.5)*(.094+.062*h)),-h*(.353-.063*(1-Math.abs(2*c-1))*h**6),.037+.04*w(4*h)+.036*c]};Ct(r,Zt,20,24,(c,h)=>s(c,h,a),a<0);for(let c of[.91,.965])Ct(r,W,2,24,(h,u)=>{let[f,d,p]=s(c+h*.021,u,a);return[f,d+.0015*L(u*$),p+.0015*w(u*$)]},a<0);Ct(r,Zt,14,20,l,a>0).material.side=Mt;for(let c of[.064,.91])Ct(r,E,1,20,(h,u)=>{let[f,d,p]=l(c+.031*h,u);return[f,d,p+.0024]},a>0)}q(r,Zt,0,0,.048,.076,.096,.083,22),Pt(r,W,.046,.014,0,.004,.132,5,.48)}function B0(o,t,e,n=1){let i=[];for(let r=0;r<=e;r++){let s=r/e,a=t(s),l=t(r===e?s-.001:s+.001),c=M(o,...a.toArray());i.push(a);let h=l.sub(a).multiplyScalar(r===e?-1:1);c.rotation.z=Math.atan2(h.y,h.x),c.scale.setScalar(n);for(let u=0;u<9;u++){let f=$*(u*2.39+r*.27),d=.023+yo()*.047,p=(yo()-.4)*.18,m=L(f)*d,g=w(f)*d,x=q(c,N0[Math.floor(yo()*3)],p,m,g,.095+yo()*.032,.023,.018,7);x.rotation.z=L(f)*.71,x.rotation.y=-w(f)*.76}if(r%4===2)for(let[u,f]of[[-.018,.009],[.023,-.015],[.025,.031]])F0(c,u,f,.087,.026);r%4===0&&(q(c,r%8===0?ne:Vn,0,0,.094,.024,.024,.024,8),_t(c,16757327,.31,0,0,.119,.61))}ut(o,Za,i,.036*n,!1,e)}function hh(o,t){let e=M(o,0,0,4.278);e.name="07 • Aft observatory",e.rotation.y=A;let n=[];I(e,wt,5.409,.305,.56,0,4.032,.194),I(e,It,8.266,.244,.66,0,.022,.204);for(let s of[-1,1])I(e,Tt,.295,2.82,.604,s*3.947,1.329,.23);R(e,Ut,2.915,4.205,.25,0,1.96,0,.09,.031),R(e,Ne,2.754,3.524,.187,0,1.729,.178,.323,.029),dt(e,Tt,2.647,3.483,.399,.157,.189,0,1.708,.233,18),dt(e,pt,2.577,3.406,.354,.065,.102,0,1.708,.32,17),$t(e,ie,2.519,3.341,.339,.019,0,1.718,.36,.012,15),R(e,wt,2.447,3.393,.123,0,1.673,.246,.31,.021,14);for(let s of[-1,1]){R(e,Sn,1.18,3.202,.151,.601*s,1.661,.25,.128,.029),R(e,It,.94,.594,.068,.61*s,.55,.343,.118,.02),dt(e,Dt,.909,.562,.101,.026,.042,.61*s,.554,.383);for(let a=-3;a<=3;a++)R(e,Lt,.735,.021,.016,.61*s,.552+.053*a,.391,.009,.004,2);R(e,E,.035,2.86,.024,.099*s,1.664,.329,.017),R(e,Mn,.932,1.776,.042,.605*s,1.789,.331,.164,.019),dt(e,E,.93,1.763,.163,.019,.032,.603*s,1.785,.357);for(let a of[1.065,2.499])H(e,E,.036,1.015*s,a,.387,.025),H(e,wt,.015,1.015*s,a,.406,.01,6);R(e,wt,.147,.547,.048,1.034*s,1.762,.372,.065);for(let a of[1.58,1.94])H(e,pt,.039,1.034*s,a,.432,.136);Q(e,W,S(1.034*s,1.546,.487),S(1.034*s,1.994,.487),.034,.034,16)}R(e,E,1.58,.258,.057,0,2.945,.379,.103),R(e,wt,1.526,.217,.043,0,2.945,.406,.094),ce(e,1.381,.171,0,2.945,.432,[["N O E L     •     O R B I T",.5,.53,.68,"#ffda91"]],null,896,!0);let i=t.doorStar=M(e,0,1.794,.363);i.name="Window shutter handle",i.userData.keep=!0,H(i,wt,.806,0,0,.06,.111,96);for(let[s,a,l,c]of[[E,.795,.042,.112],[Xt,.722,.018,.11],[jt,.683,.012,.115],[E,.645,.033,.122],[pt,.462,.025,.127]])tt(i,s,a,l,0,0,c,96);H(i,Ut,.616,0,0,.096,.042,72);for(let s=0;s<60;s++){let a=$*s/60,l=M(i);l.rotation.z=a,I(l,s%5?E:ne,s%5?.009:.024,s%5?.032:.084,.018,0,.559,.126),s%5||(H(l,E,.025,0,.755,.147,.018,8),H(l,wt,.009,0,.755,.16,.008,6))}let r=t.compass=M(i,0,0,.122);r.userData.keep=!0,Pt(r,E,.463,.077,0,0,.021,8),Pt(r,ie,.403,.08,0,0,.064,8),H(r,It,.108,0,0,.165,.05,32),tt(r,E,.106,.012,0,0,.196),Pt(r,W,.074,.025,0,0,.202,5,.47),at(r,!0),R(i,Ut,.645,.154,.08,0,-.899,.076,.055),dt(i,E,.645,.156,.058,.014,.018,0,-.899,.12),ce(i,.527,.121,0,-.899,.135,[["观 景 窗",.5,.54,.948,"#ffdfaa"]],null,512,!0),at(i,!0);for(let s of[-1,1]){let a=M(e,2.727*s,1.991,0);R(e,It,.246,3.029,.379,s*3.816,1.566,.227,.084),R(e,E,.081,2.994,.052,s*3.765,1.609,.431,.04),Zn(a,Ut,2.606,4.318,1.834,2.031,.586,.017,.02,s>0?[1.338,0]:[0,1.338]),Zn(a,Tt,2.61,4.321,1.834,2.031,.586,-.09,.02,s>0?[0,1.338]:[1.338,0]).rotation.y=A,dt(a,It,2.081,2.28,.653,.326,.289,0,0,.136,16),dt(a,E,2.038,2.229,.627,.057,.087,0,0,.308,19),$t(a,ie,1.97,2.162,.619,.014,0,0,.332,.014,17),dt(a,Tt,1.854,2.043,.564,.137,.268,0,0,.127),dt(a,Xt,1.727,1.91,.502,.053,.117,0,0,.146),dt(a,wt,1.661,1.837,.49,.044,.248,0,0,.022);for(let c of[-1,1])for(let h=-1;h<=1;h++){let u=M(a,c*1.108,h*.379,.277);H(u,pt,.032,0,0,.03,.024,10),H(u,Tt,.014,0,0,.049,.018,6)}let l=M(a,0,0,.084);l.name="Venetian blind",l.userData.keep=!0;for(let c=0;c<11;c++){let h=(c-5)*.173,u=.51,f=Math.max(0,Math.abs(h)-.372),d=M(l,0,h,0),p=2*(.374+Math.sqrt(Math.max(.022,u*u-Math.max(0,f-.083)**2)));d.name="Slat "+(s===1?"A":"B")+" "+("0"+c).slice(-2),R(d,It,p,.192,.042,0,0,0,.021,.009,4),I(d,E,p-.022,.012,.013,0,-.081,.021),n.push({g:d,y:h,index:c,s})}for(let c=-1;c<=1;c++){let h=c*.689;R(a,Ne,.673,.556,.152,h,-1.435,.135,.074,.022),dt(a,pt,.596,.486,.065,.024,.024,h,-1.435,.224,4),R(a,E,.258,.066,.065,h,-1.372,.224,.026),R(a,Lt,.176,.022,.026,h,-1.372,.256,.009)}rt(a,It,2.28,.479,.112,0,-1.128,.242,.071,.017),R(a,jt,1.922,.019,.024,0,-1.183,.476,.009),R(a,kt,2.277,.173,.156,0,-1.814,.132,.052),rt(a,E,2.241,.25,.047,0,-1.729,.113,.039,.016);for(let c=0;c<3;c++)Pt(a,c===1?ne:E,c===1?.084:.043,.013,(c-1)*.182,1.315,.26,4)}B0(e,s=>S((s-.5)*4.56,3.45+.065*L(2*A*s)-.118*L(4*A*s),.357),52,.86),vo(e,0,3.438,.463,.85);for(let s of[-1,1])vo(e,s*2.21,3.299,.427,.55);t.blinds=O0(r,n)}function O0(o,t){let e=!0,n=1;function i(r,s=!1){if(s&&(e=!0,n=1),!s&&n===(e?1:0))return;n=We(n+r*(e?1.03:-1.03));let a=$e(n);o.rotation.z=-a*A*.5;for(let{g:l,y:c,index:h,s:u}of t){let f=$e((n-.043*(u+1)-.009*h)/.82);l.position.y=c+(.889-c)*f,l.position.z=h*.005*f,l.rotation.x=-.104-.919*f,l.visible=f<.993}}return i(0,!0),{shutters:t,animate:i,flip(){return e=!e,e},get open(){return e},get amount(){return n}}}var z0=K(1052441),k0=K(16757331),be={socks:[],panels:[]},re=M(za);re.name="Starry Night • NOEL ORBIT";be.hull=re;function uh(o,t,e,n=!1){let i=[];for(let r=0;r<=e;r++){let s=t(r/e);if(i.push(s),!r)continue;let{x:a,y:l,z:c}=s;le(o,r%3?so:k0,n?.032:.023,a,l,c),_t(o,r%3?16757831:16745266,n?.44:.35,a,l,c,.78)}ut(o,z0,i,.008)}function V0(){ah(re,be),hh(re,be),ch(re),Kc(re)}function*fh(o=!1){Vc(re),Yc(re),yield 16,Zc(re,be),Qc(re,be),yield 23,V0(),yield 31,be.skin=Gc(re,o),yield 38,kr(re,-.35,-2.85,4.7,3.15,3237807,.34),kr(re,1,-.85,2.4,3,16747568,.28),be.sunlight=Array.from({length:13},()=>kr(re,0,0,1,1,16752190,.048)),kr(re,-2.78,.86,2.43,2.76);for(let t of be.socks)at(t,!0);$i(re),yield 43,o||at(re,!0)}function dh(o){let t=M(o);t.name="Fluted tree drum";for(let[e,n,i]of[[Hn,0,.78],[W,.917,.781],[bn,.949,.782]])Ct(t,e,192,9,(r,s)=>{let a=n?s*.026+n:s,l=r*$,c=.024*L(24*l)*a,h=a*.41+.369+c;return[h*L(l),.141*(1-a)**1.57+.007+.024*(.5+.5*w(24*l))*a**1.7+(n?.003:0),h*w(l),r*4,a]});zt(t,Ut,[[0,.033],[.494,.033],[.492,.114],[.433,.31],[.401,.377],[0,.38]],0,0,0,56);for(let[e,n,i]of[[.49,.086,.025],[.476,.124,.008],[.436,.284,.009],[.423,.356,.026]])tt(t,E,e,i,0,n,0,64).rotation.x=A/2;for(let e=0;e<24;e++){let n=A*e/12,i=M(t);i.rotation.y=n,e%2===0?Pt(i,W,.055,.013,0,.209,.461,5,.51):I(i,pt,.016,.147,.023,0,.205,.461).rotation.x=-.329}}function ph(o,t){let e=[[-.56,1.47,.662],[-.209,2.259,.496],[-.788,.838,.721],[.697,1.626,.597],[-1.914,2.013,.549],[2.153,1.238,.637],[-2.156,.91,.611],[3.072,1.865,.58]];for(let[n,i,r]of e){let s,a=-1/0;for(let c=-4;c<=4;c++)for(let h=-5;h<=5;h++){let u=n+.093*c,f=i+.037*h,d=1.08-.955*(f-.47)/2.4+.038,p=S(d*w(u),f,d*L(u)),m=1/0;for(let x of t)m=Math.min(m,p.distanceTo(x));let g=Math.min(m,.228)-.003*(c*c+h*h);g>a&&(s={p,a:u},a=g)}let l=M(o,...s.p.toArray());l.rotation.y=s.a,vo(l,0,0,0,r),t.push(s.p)}}function mh(o,t){let e=K(16764788);e.color.multiplyScalar(1.937);let n=new Yt(1,7,5);for(let i=0;i<475;i++){let r=i/475,s=r*31.419+1.735,a=t(r,.075),l=.423+2.293*r+.061*L(7*s),c=Y(o,n,i%7===0?e:i%3?Ki:W,a*w(s),l,a*L(s));c.scale.setScalar(i%7===0?.013:.009),i%7||_t(o,16750886,.24,c.position.x,l,c.position.z,.65)}for(let i=0;i<24;i++){let r=i/24,s=2.4*i+.79,a=t(r,.029),l=.51+r*2.151,c=M(o,a*w(s),l,a*L(s));c.scale.setScalar(.81+.207*w(13*i));let h=i%3===0?bn:i%3===1?Ki:Zt;Ct(c,h,72,17,(u,f)=>{let d=$*u,p=(.09+.006*w(12*d+1.24*f))*w(f*A);return[w(d)*p,-.108*L(f*A),L(d)*p]}),ft(c,E,.026,.023,.035,0,.106,0,12);for(let u=0;u<5;u++){let f=$*u/5,d=M(c,w(f)*.095,0,L(f)*.095);d.rotation.y=f,Pt(d,W,.027,.004,0,0,0,4,.32)}}}var hl=[2.214,.014,-1.05];function gh(o=mi){let t=o.state(),e=[],n=[];for(let i=0;i<24;i++){let r=i/24,s=1.055*(1-r)+.085,a=6+Math.floor(15*(1-r));for(let l=0;l<a;l++){let c=$*(l/a+i*.381)+o()*.14,h=.41+r*2.276,u=.06+o()*.22,f=s*(.87+o()*.19);e.push([c,h,u,f,A*.5+.25-r*.91+o()*.23,o()-.5,A*.36-r*.5+o()*.3,(l%2?1:-1)*.88])}}for(let i=0;i<87;i++)if(i%9!==2&&i%7!==0){let r=(i+.5)/87;n[i]=[(.058+o()*.046)*(1-r*.31),Math.floor(o()*6)]}return{seed:t,foliage:e,ornaments:n}}function G0(o,t,e){let n=N(16776683,{map:t,alphaTest:.34,side:Mt,specular:527106}),i=new Qt(1,1,3,5),r=i.attributes.position;for(let s=0;s<r.count;s++){let a=r.getY(s)+.5;r.setXYZ(s,r.getX(s),a,.38*r.getX(s)**2-.1*w(a*A))}i.computeVertexNormals();for(let[s,a,l,c,h,u,f,d]of e.foliage){let p=M(o,0,a,0);p.rotation.y=s;let m=Y(p,i,n,0,.2,l*c);m.scale.set(.14+c*.46,c*(1-l)+.11,1),m.rotation.x=h,m.rotation.y=u;let g=Y(p,i,n,0,.14,c*.45);g.scale.set(.16+c*.26,.24+c*.29,1),g.rotation.x=f,g.rotation.y=d}}function xh(o,t,e){o.name="11 • Evergreen",o.scale.x=o.scale.z=.958,dh(o),ft(o,io,.056,.12,2.64,0,1.32,0),G0(o,t,e);let n=(s,a=0)=>1.08-s*.955+a;uh(o,s=>S(w(s*40)*n(s),.48+2.347*s,L(s*40)*n(s)),134);let i=[];for(let s=0;s<87;s++){let a=(s+.5)/87,l=s*2.4,c=n(a,.012),h=w(l)*c,u=.47+a*2.29,f=L(l)*c;i.push(S(h,u,f));let d=M(o,h,u,f);if(d.rotation.y=l,s%9===2){let p=[S(0,-.136),S(0,.08),S(.026,.126),S(.075,.125),S(.1,.078)];ut(d,gi,p,.022),d.rotation.z=-.39;for(let m=0;m<7;m++){let g=ft(d,no,.023,.023,.017,0,-.12+m*.034,0,12);g.rotation.z=.35}}else if(s%7===0)for(let p=0;p<6;p++){let m=M(d);m.rotation.z=p*A/3,I(m,gi,.012,.086,.014,0,.04,0);for(let g of[-1,1])I(m,gi,.01,.04,.01,.013*g,.056,0).rotation.z=-g*.87}else{let[p,m]=e.ornaments[s];le(d,[Vr,Zi,Vr,oo,Zi,gi][m],p,0,0,0),ft(d,ro,.021,.023,.027,0,p,0,10),Pe(d,eo,.018,.004,0,p+.026,0)}}ph(o,i);let r=M(o,0,3.146,.014);r.rotation.y=-.31,r.userData.keep=!0,ft(o,Zi,.014,.019,.261,0,2.943,.013,12),Zr(r,.278,8),at(r,!0),mh(o,n),_t(r,16757553,1.56,0,0,.12,.88);for(let s=0;s<8;s++){let a=_t(r,16766345,.81,0,0,.12,.45);a.material=a.material.clone(),a.material.rotation=s*A/4,a.scale.y=.028}return $i(o),at(o,!0),r}var _h={...mc,...Ja},H0={...Uc,ivory:gi,bronze:eo,red:no,wood:io,gold:ro,candy:Vr,teal:oo,brass:Zi,lamp:so},ul={...Object.fromEntries(Object.entries($a).filter(([,o])=>o?.isMaterial)),...Object.fromEntries(Object.entries(H0).map(([o,t])=>["world."+o,t]))};function yh(o,t,e){let n=[],i=new Map,r=[],s=[],a=[],l=new Map,c=new Set,h=new Map([...Object.entries(ul),...Object.entries(_h)].map(([P,et])=>[et,P]));e&&h.set(e,"spruce");function u(P,et,Ht){return h.has(P)?h.get(P):(l.has(P)||(l.set(P,et.length),et.push(Ht())),l.get(P))}function f(P){return u(P,a,()=>{if(P.userData.recipe)return{recipe:P.userData.recipe};if(P.userData.letters||P.userData.exit)return P.userData;let et=P.image.transferToImageBitmap();c.add(et);let{wrapS:Ht,wrapT:gt,flipY:yt,colorSpace:st,anisotropy:Wt,mapping:ge,magFilter:Tn,minFilter:Kn,generateMipmaps:bo,premultiplyAlpha:Mo}=P;return{bitmap:et,repeat:P.repeat.toArray(),offset:P.offset.toArray(),center:P.center.toArray(),rotation:P.rotation,props:{wrapS:Ht,wrapT:gt,flipY:yt,colorSpace:st,anisotropy:Wt,mapping:ge,magFilter:Tn,minFilter:Kn,generateMipmaps:bo,premultiplyAlpha:Mo}}})}function d(P){return u(P,s,()=>{let et={},Ht={},gt={},yt={};for(let[st,Wt]of Object.entries(P))st==="uuid"||st==="version"||st==="type"||st.startsWith("is")||(Wt?.isColor?Ht[st]=Wt.toArray():Wt?.isVector2?yt[st]=Wt.toArray():Wt?.isTexture?gt[st]=f(Wt):["boolean","number","string"].includes(typeof Wt)&&(et[st]=Wt));return P.isShaderMaterial&&(gt.tex=f(P.uniforms.tex.value)),{type:P.type,props:et,colors:Ht,textures:gt,vectors:yt}})}function p(P){return u(P,r,()=>{let et=yt=>{let st=!t&&P.type!=="BufferGeometry"?yt.array.slice():yt.array;return c.add(st.buffer),[st,yt.itemSize,yt.normalized]},Ht=Object.fromEntries(Object.entries(P.attributes).map(([yt,st])=>[yt,et(st)]));P.computeBoundingSphere();let gt=P.boundingSphere;return{attributes:Ht,element:P.index&&et(P.index),bounds:[...gt.center.toArray(),gt.radius],groups:P.groups,range:P.drawRange}})}function m(P){i.set(P,n.length),n.push({parent:i.get(P.parent),type:P.type,name:P.name,p:P.position.toArray(),q:P.quaternion.toArray(),limits:P.parent===o?yc(P):void 0,order:P.rotation.order,s:P.scale.toArray(),keep:P.userData.keep,visible:P.visible,cull:P.frustumCulled,light:P.isPointLight?[P.color.toArray(),P.intensity,P.distance,P.decay]:null,sort:P.renderOrder,skip:Object.hasOwn(P,"raycast"),geo:P.geometry&&!P.isSprite?p(P.geometry):null,paint:P.material?d(P.material):null})}o.traverse(m);function g(P){if(!i.has(P))throw Error("Missing cabin part");return i.get(P)}if(t){let P={nodes:n,geometries:r,materials:s,maps:a,topper:g(t)};return()=>self.postMessage(P,[...c])}let x={};for(let[P,et]of Object.entries(be))et.isObject3D?x[P]=g(et):Array.isArray(et)&&(x[P]=et.map(g));let _=be.blinds.shutters.map(({g:P,y:et,index:Ht,s:gt})=>[g(P),et,Ht,gt]),y=be.crystal.parts.map(g),{root:v,frames:T,quilt:C,...U}=Bc();v.traverse(m);let D=Nc(),{g:V,data:G,knots:J}=Fc(D);c.add(G.buffer);let mt={frames:T.map(g),quilt:d(C),cloth:p(D),fringe:{geometry:p(V),data:G,knots:J},props:Object.fromEntries(Object.entries(U).map(([P,et])=>[P,g(et)]))},ct=Object.fromEntries(Object.entries(ul).map(([P,et])=>[P,et.side])),At={root:n.length,...kc(m,p,h)},bt=_c(p);self.postMessage({nodes:n,geometries:r,materials:s,maps:a,controls:x,shutters:_,globe:y,sides:ct,parcel:At,room:mt,boards:bt},[...c])}try{let o=Fa(),t=[];for(let a of[...o.layers,o.dust,o.chart,o.earth,o.air,o.moon])for(let l of Object.values(a))ArrayBuffer.isView(l)&&t.push(l.buffer);self.postMessage({layout:o},t);for(let a of fh());yh(be.hull);let e=Ot(o.seed);e.skip(o.draws+114+3600*3+be.sunlight.length*4);let n=gh(e),i=new Ee,r=new ae;i.position.fromArray(hl);let s=yh(i,xh(i,r,n),r);self.onmessage=({data:{seed:a,position:l}})=>{a===n.seed&&hl.every((c,h)=>c===l[h])?s():self.postMessage(null),self.close()}}catch(o){self.postMessage({error:String(o)})}})();
