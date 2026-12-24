(()=>{var Tc=Object.defineProperty;var wc=(o,t)=>{for(var e in t)Tc(o,e,{get:t[e],enumerable:!0})};/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */var ds=0,Ko=1,Et=2;var er=1,re=2;var Lo=100;var Do=204,Uo=205;var jo=0,Qo=1,ta=2,nr=3,ea=4,na=5,ia=6,ra=7,sa=0;var Ri=2;var oa=300;var wr=303;var ir=1e3,Ki=1001,No=1002;var ol=1006;var al=1008;var ll=1009;var cl=1015;var hl=1023;var rr=2300,ps=2301,us=2302,Fo=2400,Oo=2401,Bo=2402;var ul=0;var aa="",le="srgb",zo="srgb-linear",ko="linear",fs="srgb";var Nn=7680;var Vo=519;var ms=35044;var xi=2e3,Go=2001;var Fn=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let i=n[t];if(i!==void 0){let r=i.indexOf(e);r!==-1&&i.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let i=n.slice(0);for(let r=0,s=i.length;r<s;r++)i[r].call(this,t);t.target=null}}},jt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var so=Math.PI/180,Ho=180/Math.PI;function Qe(){let o=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(jt[o&255]+jt[o>>8&255]+jt[o>>16&255]+jt[o>>24&255]+"-"+jt[t&255]+jt[t>>8&255]+"-"+jt[t>>16&15|64]+jt[t>>24&255]+"-"+jt[e&63|128]+jt[e>>8&255]+"-"+jt[e>>16&255]+jt[e>>24&255]+jt[n&255]+jt[n>>8&255]+jt[n>>16&255]+jt[n>>24&255]).toLowerCase()}function tt(o,t,e){return Math.max(t,Math.min(e,o))}function Ac(o,t){return(o%t+t)%t}function oo(o,t,e){return(1-e)*o+e*t}function Oe(o,t){switch(t.constructor){case Float32Array:return o;case Uint32Array:return o/4294967295;case Uint16Array:return o/65535;case Uint8Array:return o/255;case Int32Array:return Math.max(o/2147483647,-1);case Int16Array:return Math.max(o/32767,-1);case Int8Array:return Math.max(o/127,-1);default:throw new Error("Invalid component type.")}}function pt(o,t){switch(t.constructor){case Float32Array:return o;case Uint32Array:return Math.round(o*4294967295);case Uint16Array:return Math.round(o*65535);case Uint8Array:return Math.round(o*255);case Int32Array:return Math.round(o*2147483647);case Int16Array:return Math.round(o*32767);case Int8Array:return Math.round(o*127);default:throw new Error("Invalid component type.")}}var D=class o{constructor(t=0,e=0){o.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,i=t.elements;return this.x=i[0]*e+i[3]*n+i[6],this.y=i[1]*e+i[4]*n+i[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=tt(this.x,t.x,e.x),this.y=tt(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=tt(this.x,t,e),this.y=tt(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(tt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(tt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),i=Math.sin(e),r=this.x-t.x,s=this.y-t.y;return this.x=r*n-s*i+t.x,this.y=r*i+s*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},en=class{constructor(t=0,e=0,n=0,i=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=i}static slerpFlat(t,e,n,i,r,s,a){let c=n[i+0],l=n[i+1],h=n[i+2],u=n[i+3],f=r[s+0],d=r[s+1],p=r[s+2],m=r[s+3];if(a===0){t[e+0]=c,t[e+1]=l,t[e+2]=h,t[e+3]=u;return}if(a===1){t[e+0]=f,t[e+1]=d,t[e+2]=p,t[e+3]=m;return}if(u!==m||c!==f||l!==d||h!==p){let g=1-a,_=c*f+l*d+h*p+u*m,v=_>=0?1:-1,y=1-_*_;if(y>Number.EPSILON){let b=Math.sqrt(y),E=Math.atan2(b,_*v);g=Math.sin(g*E)/b,a=Math.sin(a*E)/b}let x=a*v;if(c=c*g+f*x,l=l*g+d*x,h=h*g+p*x,u=u*g+m*x,g===1-a){let b=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=b,l*=b,h*=b,u*=b}}t[e]=c,t[e+1]=l,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,i,r,s){let a=n[i],c=n[i+1],l=n[i+2],h=n[i+3],u=r[s],f=r[s+1],d=r[s+2],p=r[s+3];return t[e]=a*p+h*u+c*d-l*f,t[e+1]=c*p+h*f+l*u-a*d,t[e+2]=l*p+h*d+a*f-c*u,t[e+3]=h*p-a*u-c*f-l*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,i){return this._x=t,this._y=e,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,i=t._y,r=t._z,s=t._order,a=Math.cos,c=Math.sin,l=a(n/2),h=a(i/2),u=a(r/2),f=c(n/2),d=c(i/2),p=c(r/2);switch(s){case"XYZ":this._x=f*h*u+l*d*p,this._y=l*d*u-f*h*p,this._z=l*h*p+f*d*u,this._w=l*h*u-f*d*p;break;case"YXZ":this._x=f*h*u+l*d*p,this._y=l*d*u-f*h*p,this._z=l*h*p-f*d*u,this._w=l*h*u+f*d*p;break;case"ZXY":this._x=f*h*u-l*d*p,this._y=l*d*u+f*h*p,this._z=l*h*p+f*d*u,this._w=l*h*u-f*d*p;break;case"ZYX":this._x=f*h*u-l*d*p,this._y=l*d*u+f*h*p,this._z=l*h*p-f*d*u,this._w=l*h*u+f*d*p;break;case"YZX":this._x=f*h*u+l*d*p,this._y=l*d*u+f*h*p,this._z=l*h*p-f*d*u,this._w=l*h*u-f*d*p;break;case"XZY":this._x=f*h*u-l*d*p,this._y=l*d*u-f*h*p,this._z=l*h*p+f*d*u,this._w=l*h*u+f*d*p;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+s)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,i=Math.sin(n);return this._x=t.x*i,this._y=t.y*i,this._z=t.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],i=e[4],r=e[8],s=e[1],a=e[5],c=e[9],l=e[2],h=e[6],u=e[10],f=n+a+u;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-c)*d,this._y=(r-l)*d,this._z=(s-i)*d}else if(n>a&&n>u){let d=2*Math.sqrt(1+n-a-u);this._w=(h-c)/d,this._x=.25*d,this._y=(i+s)/d,this._z=(r+l)/d}else if(a>u){let d=2*Math.sqrt(1+a-n-u);this._w=(r-l)/d,this._x=(i+s)/d,this._y=.25*d,this._z=(c+h)/d}else{let d=2*Math.sqrt(1+u-n-a);this._w=(s-i)/d,this._x=(r+l)/d,this._y=(c+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(tt(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let i=Math.min(1,e/n);return this.slerp(t,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,i=t._y,r=t._z,s=t._w,a=e._x,c=e._y,l=e._z,h=e._w;return this._x=n*h+s*a+i*l-r*c,this._y=i*h+s*c+r*a-n*l,this._z=r*h+s*l+n*c-i*a,this._w=s*h-n*a-i*c-r*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,i=this._y,r=this._z,s=this._w,a=s*t._w+n*t._x+i*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=s,this._x=n,this._y=i,this._z=r,this;let c=1-a*a;if(c<=Number.EPSILON){let d=1-e;return this._w=d*s+e*this._w,this._x=d*n+e*this._x,this._y=d*i+e*this._y,this._z=d*r+e*this._z,this.normalize(),this}let l=Math.sqrt(c),h=Math.atan2(l,a),u=Math.sin((1-e)*h)/l,f=Math.sin(e*h)/l;return this._w=s*u+this._w*f,this._x=n*u+this._x*f,this._y=i*u+this._y*f,this._z=r*u+this._z*f,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(t),i*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},M=class o{constructor(t=0,e=0,n=0){o.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Na.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Na.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*i,this.y=r[1]*e+r[4]*n+r[7]*i,this.z=r[2]*e+r[5]*n+r[8]*i,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,r=t.elements,s=1/(r[3]*e+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*i+r[12])*s,this.y=(r[1]*e+r[5]*n+r[9]*i+r[13])*s,this.z=(r[2]*e+r[6]*n+r[10]*i+r[14])*s,this}applyQuaternion(t){let e=this.x,n=this.y,i=this.z,r=t.x,s=t.y,a=t.z,c=t.w,l=2*(s*i-a*n),h=2*(a*e-r*i),u=2*(r*n-s*e);return this.x=e+c*l+s*u-a*h,this.y=n+c*h+a*l-r*u,this.z=i+c*u+r*h-s*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*i,this.y=r[1]*e+r[5]*n+r[9]*i,this.z=r[2]*e+r[6]*n+r[10]*i,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=tt(this.x,t.x,e.x),this.y=tt(this.y,t.y,e.y),this.z=tt(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=tt(this.x,t,e),this.y=tt(this.y,t,e),this.z=tt(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(tt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,i=t.y,r=t.z,s=e.x,a=e.y,c=e.z;return this.x=i*c-r*a,this.y=r*s-n*c,this.z=n*a-i*s,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return ao.copy(this).projectOnVector(t),this.sub(ao)}reflect(t){return this.sub(ao.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(tt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,i=this.z-t.z;return e*e+n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let i=Math.sin(e)*t;return this.x=i*Math.sin(n),this.y=Math.cos(e)*t,this.z=i*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),i=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=i,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},ao=new M,Na=new en,J=class o{constructor(t,e,n,i,r,s,a,c,l){o.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,s,a,c,l)}set(t,e,n,i,r,s,a,c,l){let h=this.elements;return h[0]=t,h[1]=i,h[2]=a,h[3]=e,h[4]=r,h[5]=c,h[6]=n,h[7]=s,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,r=this.elements,s=n[0],a=n[3],c=n[6],l=n[1],h=n[4],u=n[7],f=n[2],d=n[5],p=n[8],m=i[0],g=i[3],_=i[6],v=i[1],y=i[4],x=i[7],b=i[2],E=i[5],P=i[8];return r[0]=s*m+a*v+c*b,r[3]=s*g+a*y+c*E,r[6]=s*_+a*x+c*P,r[1]=l*m+h*v+u*b,r[4]=l*g+h*y+u*E,r[7]=l*_+h*x+u*P,r[2]=f*m+d*v+p*b,r[5]=f*g+d*y+p*E,r[8]=f*_+d*x+p*P,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],s=t[4],a=t[5],c=t[6],l=t[7],h=t[8];return e*s*h-e*a*l-n*r*h+n*a*c+i*r*l-i*s*c}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],s=t[4],a=t[5],c=t[6],l=t[7],h=t[8],u=h*s-a*l,f=a*c-h*r,d=l*r-s*c,p=e*u+n*f+i*d;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/p;return t[0]=u*m,t[1]=(i*l-h*n)*m,t[2]=(a*n-i*s)*m,t[3]=f*m,t[4]=(h*e-i*c)*m,t[5]=(i*r-a*e)*m,t[6]=d*m,t[7]=(n*c-l*e)*m,t[8]=(s*e-n*r)*m,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,i,r,s,a){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*s+l*a)+s+t,-i*l,i*c,-i*(-l*s+c*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(lo.makeScale(t,e)),this}rotate(t){return this.premultiply(lo.makeRotation(-t)),this}translate(t,e){return this.premultiply(lo.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<9;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},lo=new J;function fl(o){for(let t=o.length-1;t>=0;--t)if(o[t]>=65535)return!0;return!1}function Wo(o){return document.createElementNS("http://www.w3.org/1999/xhtml",o)}var Fa={};function Xo(o){o in Fa||(Fa[o]=!0,console.warn(o))}var Oa=new J().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Ba=new J().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Ec(){let o={enabled:!0,workingColorSpace:zo,spaces:{},convert:function(i,r,s){return this.enabled===!1||r===s||!r||!s||(this.spaces[r].transfer===fs&&(i.r=tn(i.r),i.g=tn(i.g),i.b=tn(i.b)),this.spaces[r].primaries!==this.spaces[s].primaries&&(i.applyMatrix3(this.spaces[r].toXYZ),i.applyMatrix3(this.spaces[s].fromXYZ)),this.spaces[s].transfer===fs&&(i.r=_i(i.r),i.g=_i(i.g),i.b=_i(i.b))),i},workingToColorSpace:function(i,r){return this.convert(i,this.workingColorSpace,r)},colorSpaceToWorking:function(i,r){return this.convert(i,r,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===aa?ko:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,r=this.workingColorSpace){return i.fromArray(this.spaces[r].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,r,s){return i.copy(this.spaces[r].toXYZ).multiply(this.spaces[s].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(i,r){return Xo("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),o.workingToColorSpace(i,r)},toWorkingColorSpace:function(i,r){return Xo("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),o.colorSpaceToWorking(i,r)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return o.define({[zo]:{primaries:t,whitePoint:n,transfer:ko,toXYZ:Oa,fromXYZ:Ba,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:le},outputColorSpaceConfig:{drawingBufferColorSpace:le}},[le]:{primaries:t,whitePoint:n,transfer:fs,toXYZ:Oa,fromXYZ:Ba,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:le}}}),o}var Te=Ec();function tn(o){return o<.04045?o*.0773993808:Math.pow(o*.9478672986+.0521327014,2.4)}function _i(o){return o<.0031308?o*12.92:1.055*Math.pow(o,.41666)-.055}var ii,gs=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{ii===void 0&&(ii=Wo("canvas")),ii.width=t.width,ii.height=t.height;let i=ii.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),n=ii}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Wo("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let i=n.getImageData(0,0,t.width,t.height),r=i.data;for(let s=0;s<r.length;s++)r[s]=tn(r[s]/255)*255;return n.putImageData(i,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(tn(e[n]/255)*255):e[n]=tn(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Rc=0,xs=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Rc++}),this.uuid=Qe(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let s=0,a=i.length;s<a;s++)i[s].isDataTexture?r.push(co(i[s].image)):r.push(co(i[s]))}else r=co(i);n.url=r}return e||(t.images[this.uuid]=n),n}};function co(o){return typeof HTMLImageElement<"u"&&o instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&o instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&o instanceof ImageBitmap?gs.getDataURL(o):o.data?{data:Array.from(o.data),width:o.width,height:o.height,type:o.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Cc=0,ho=new M,te=class o extends Fn{constructor(t=o.DEFAULT_IMAGE,e=o.DEFAULT_MAPPING,n=Ki,i=Ki,r=ol,s=al,a=hl,c=ll,l=o.DEFAULT_ANISOTROPY,h=aa){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Cc++}),this.uuid=Qe(),this.name="",this.source=new xs(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=s,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new D(0,0),this.repeat=new D(1,1),this.center=new D(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new J,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(ho).x}get height(){return this.source.getSize(ho).y}get depth(){return this.source.getSize(ho).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let i=this[e];if(i===void 0){console.warn(`THREE.Texture.setValues(): property '${e}' does not exist.`);continue}i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==oa)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case ir:t.x=t.x-Math.floor(t.x);break;case Ki:t.x=t.x<0?0:1;break;case No:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case ir:t.y=t.y-Math.floor(t.y);break;case Ki:t.y=t.y<0?0:1;break;case No:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};te.DEFAULT_IMAGE=null;te.DEFAULT_MAPPING=oa;te.DEFAULT_ANISOTROPY=1;var yi=class o{constructor(t=0,e=0,n=0,i=1){o.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=i}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,i){return this.x=t,this.y=e,this.z=n,this.w=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,r=this.w,s=t.elements;return this.x=s[0]*e+s[4]*n+s[8]*i+s[12]*r,this.y=s[1]*e+s[5]*n+s[9]*i+s[13]*r,this.z=s[2]*e+s[6]*n+s[10]*i+s[14]*r,this.w=s[3]*e+s[7]*n+s[11]*i+s[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,i,r,c=t.elements,l=c[0],h=c[4],u=c[8],f=c[1],d=c[5],p=c[9],m=c[2],g=c[6],_=c[10];if(Math.abs(h-f)<.01&&Math.abs(u-m)<.01&&Math.abs(p-g)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+m)<.1&&Math.abs(p+g)<.1&&Math.abs(l+d+_-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let y=(l+1)/2,x=(d+1)/2,b=(_+1)/2,E=(h+f)/4,P=(u+m)/4,C=(p+g)/4;return y>x&&y>b?y<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(y),i=E/n,r=P/n):x>b?x<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(x),n=E/i,r=C/i):b<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(b),n=P/r,i=C/r),this.set(n,i,r,e),this}let v=Math.sqrt((g-p)*(g-p)+(u-m)*(u-m)+(f-h)*(f-h));return Math.abs(v)<.001&&(v=1),this.x=(g-p)/v,this.y=(u-m)/v,this.z=(f-h)/v,this.w=Math.acos((l+d+_-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=tt(this.x,t.x,e.x),this.y=tt(this.y,t.y,e.y),this.z=tt(this.z,t.z,e.z),this.w=tt(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=tt(this.x,t,e),this.y=tt(this.y,t,e),this.z=tt(this.z,t,e),this.w=tt(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(tt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};var gn=class{constructor(t=new M(1/0,1/0,1/0),e=new M(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Pe.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Pe.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Pe.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let s=0,a=r.count;s<a;s++)t.isMesh===!0?t.getVertexPosition(s,Pe):Pe.fromBufferAttribute(r,s),Pe.applyMatrix4(t.matrixWorld),this.expandByPoint(Pe);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),kr.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),kr.copy(n.boundingBox)),kr.applyMatrix4(t.matrixWorld),this.union(kr)}let i=t.children;for(let r=0,s=i.length;r<s;r++)this.expandByObject(i[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Pe),Pe.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Wi),Vr.subVectors(this.max,Wi),ri.subVectors(t.a,Wi),si.subVectors(t.b,Wi),oi.subVectors(t.c,Wi),hn.subVectors(si,ri),un.subVectors(oi,si),Ln.subVectors(ri,oi);let e=[0,-hn.z,hn.y,0,-un.z,un.y,0,-Ln.z,Ln.y,hn.z,0,-hn.x,un.z,0,-un.x,Ln.z,0,-Ln.x,-hn.y,hn.x,0,-un.y,un.x,0,-Ln.y,Ln.x,0];return!uo(e,ri,si,oi,Vr)||(e=[1,0,0,0,1,0,0,0,1],!uo(e,ri,si,oi,Vr))?!1:(Gr.crossVectors(hn,un),e=[Gr.x,Gr.y,Gr.z],uo(e,ri,si,oi,Vr))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Pe).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Pe).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Ye[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Ye[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Ye[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Ye[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Ye[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Ye[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Ye[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Ye[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Ye),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Ye=[new M,new M,new M,new M,new M,new M,new M,new M],Pe=new M,kr=new gn,ri=new M,si=new M,oi=new M,hn=new M,un=new M,Ln=new M,Wi=new M,Vr=new M,Gr=new M,Dn=new M;function uo(o,t,e,n,i){for(let r=0,s=o.length-3;r<=s;r+=3){Dn.fromArray(o,r);let a=i.x*Math.abs(Dn.x)+i.y*Math.abs(Dn.y)+i.z*Math.abs(Dn.z),c=t.dot(Dn),l=e.dot(Dn),h=n.dot(Dn);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}var Ic=new gn,Xi=new M,fo=new M,vi=class{constructor(t=new M,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Ic.setFromPoints(t).getCenter(n);let i=0;for(let r=0,s=t.length;r<s;r++)i=Math.max(i,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(i),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Xi.subVectors(t,this.center);let e=Xi.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),i=(n-this.radius)*.5;this.center.addScaledVector(Xi,i/n),this.radius+=i}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(fo.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Xi.copy(t.center).add(fo)),this.expandByPoint(Xi.copy(t.center).sub(fo))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Ze=new M,po=new M,Hr=new M,fn=new M,mo=new M,Wr=new M,go=new M,sr=class{constructor(t=new M,e=new M(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Ze)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Ze.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Ze.copy(this.origin).addScaledVector(this.direction,e),Ze.distanceToSquared(t))}distanceSqToSegment(t,e,n,i){po.copy(t).add(e).multiplyScalar(.5),Hr.copy(e).sub(t).normalize(),fn.copy(this.origin).sub(po);let r=t.distanceTo(e)*.5,s=-this.direction.dot(Hr),a=fn.dot(this.direction),c=-fn.dot(Hr),l=fn.lengthSq(),h=Math.abs(1-s*s),u,f,d,p;if(h>0)if(u=s*c-a,f=s*a-c,p=r*h,u>=0)if(f>=-p)if(f<=p){let m=1/h;u*=m,f*=m,d=u*(u+s*f+2*a)+f*(s*u+f+2*c)+l}else f=r,u=Math.max(0,-(s*f+a)),d=-u*u+f*(f+2*c)+l;else f=-r,u=Math.max(0,-(s*f+a)),d=-u*u+f*(f+2*c)+l;else f<=-p?(u=Math.max(0,-(-s*r+a)),f=u>0?-r:Math.min(Math.max(-r,-c),r),d=-u*u+f*(f+2*c)+l):f<=p?(u=0,f=Math.min(Math.max(-r,-c),r),d=f*(f+2*c)+l):(u=Math.max(0,-(s*r+a)),f=u>0?r:Math.min(Math.max(-r,-c),r),d=-u*u+f*(f+2*c)+l);else f=s>0?-r:r,u=Math.max(0,-(s*f+a)),d=-u*u+f*(f+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,u),i&&i.copy(po).addScaledVector(Hr,f),d}intersectSphere(t,e){Ze.subVectors(t.center,this.origin);let n=Ze.dot(this.direction),i=Ze.dot(Ze)-n*n,r=t.radius*t.radius;if(i>r)return null;let s=Math.sqrt(r-i),a=n-s,c=n+s;return c<0?null:a<0?this.at(c,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,i,r,s,a,c,l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return l>=0?(n=(t.min.x-f.x)*l,i=(t.max.x-f.x)*l):(n=(t.max.x-f.x)*l,i=(t.min.x-f.x)*l),h>=0?(r=(t.min.y-f.y)*h,s=(t.max.y-f.y)*h):(r=(t.max.y-f.y)*h,s=(t.min.y-f.y)*h),n>s||r>i||((r>n||isNaN(n))&&(n=r),(s<i||isNaN(i))&&(i=s),u>=0?(a=(t.min.z-f.z)*u,c=(t.max.z-f.z)*u):(a=(t.max.z-f.z)*u,c=(t.min.z-f.z)*u),n>c||a>i)||((a>n||n!==n)&&(n=a),(c<i||i!==i)&&(i=c),i<0)?null:this.at(n>=0?n:i,e)}intersectsBox(t){return this.intersectBox(t,Ze)!==null}intersectTriangle(t,e,n,i,r){mo.subVectors(e,t),Wr.subVectors(n,t),go.crossVectors(mo,Wr);let s=this.direction.dot(go),a;if(s>0){if(i)return null;a=1}else if(s<0)a=-1,s=-s;else return null;fn.subVectors(this.origin,t);let c=a*this.direction.dot(Wr.crossVectors(fn,Wr));if(c<0)return null;let l=a*this.direction.dot(mo.cross(fn));if(l<0||c+l>s)return null;let h=-a*fn.dot(go);return h<0?null:this.at(h/s,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Pt=class o{constructor(t,e,n,i,r,s,a,c,l,h,u,f,d,p,m,g){o.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,s,a,c,l,h,u,f,d,p,m,g)}set(t,e,n,i,r,s,a,c,l,h,u,f,d,p,m,g){let _=this.elements;return _[0]=t,_[4]=e,_[8]=n,_[12]=i,_[1]=r,_[5]=s,_[9]=a,_[13]=c,_[2]=l,_[6]=h,_[10]=u,_[14]=f,_[3]=d,_[7]=p,_[11]=m,_[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new o().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,i=1/ai.setFromMatrixColumn(t,0).length(),r=1/ai.setFromMatrixColumn(t,1).length(),s=1/ai.setFromMatrixColumn(t,2).length();return e[0]=n[0]*i,e[1]=n[1]*i,e[2]=n[2]*i,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*s,e[9]=n[9]*s,e[10]=n[10]*s,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,i=t.y,r=t.z,s=Math.cos(n),a=Math.sin(n),c=Math.cos(i),l=Math.sin(i),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let f=s*h,d=s*u,p=a*h,m=a*u;e[0]=c*h,e[4]=-c*u,e[8]=l,e[1]=d+p*l,e[5]=f-m*l,e[9]=-a*c,e[2]=m-f*l,e[6]=p+d*l,e[10]=s*c}else if(t.order==="YXZ"){let f=c*h,d=c*u,p=l*h,m=l*u;e[0]=f+m*a,e[4]=p*a-d,e[8]=s*l,e[1]=s*u,e[5]=s*h,e[9]=-a,e[2]=d*a-p,e[6]=m+f*a,e[10]=s*c}else if(t.order==="ZXY"){let f=c*h,d=c*u,p=l*h,m=l*u;e[0]=f-m*a,e[4]=-s*u,e[8]=p+d*a,e[1]=d+p*a,e[5]=s*h,e[9]=m-f*a,e[2]=-s*l,e[6]=a,e[10]=s*c}else if(t.order==="ZYX"){let f=s*h,d=s*u,p=a*h,m=a*u;e[0]=c*h,e[4]=p*l-d,e[8]=f*l+m,e[1]=c*u,e[5]=m*l+f,e[9]=d*l-p,e[2]=-l,e[6]=a*c,e[10]=s*c}else if(t.order==="YZX"){let f=s*c,d=s*l,p=a*c,m=a*l;e[0]=c*h,e[4]=m-f*u,e[8]=p*u+d,e[1]=u,e[5]=s*h,e[9]=-a*h,e[2]=-l*h,e[6]=d*u+p,e[10]=f-m*u}else if(t.order==="XZY"){let f=s*c,d=s*l,p=a*c,m=a*l;e[0]=c*h,e[4]=-u,e[8]=l*h,e[1]=f*u+m,e[5]=s*h,e[9]=d*u-p,e[2]=p*u-d,e[6]=a*h,e[10]=m*u+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Pc,t,Lc)}lookAt(t,e,n){let i=this.elements;return pe.subVectors(t,e),pe.lengthSq()===0&&(pe.z=1),pe.normalize(),dn.crossVectors(n,pe),dn.lengthSq()===0&&(Math.abs(n.z)===1?pe.x+=1e-4:pe.z+=1e-4,pe.normalize(),dn.crossVectors(n,pe)),dn.normalize(),Xr.crossVectors(pe,dn),i[0]=dn.x,i[4]=Xr.x,i[8]=pe.x,i[1]=dn.y,i[5]=Xr.y,i[9]=pe.y,i[2]=dn.z,i[6]=Xr.z,i[10]=pe.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,r=this.elements,s=n[0],a=n[4],c=n[8],l=n[12],h=n[1],u=n[5],f=n[9],d=n[13],p=n[2],m=n[6],g=n[10],_=n[14],v=n[3],y=n[7],x=n[11],b=n[15],E=i[0],P=i[4],C=i[8],z=i[12],V=i[1],Z=i[5],ct=i[9],rt=i[13],xt=i[2],ht=i[6],zt=i[10],Yt=i[14],Ce=i[3],Ct=i[7],Ot=i[11],It=i[15];return r[0]=s*E+a*V+c*xt+l*Ce,r[4]=s*P+a*Z+c*ht+l*Ct,r[8]=s*C+a*ct+c*zt+l*Ot,r[12]=s*z+a*rt+c*Yt+l*It,r[1]=h*E+u*V+f*xt+d*Ce,r[5]=h*P+u*Z+f*ht+d*Ct,r[9]=h*C+u*ct+f*zt+d*Ot,r[13]=h*z+u*rt+f*Yt+d*It,r[2]=p*E+m*V+g*xt+_*Ce,r[6]=p*P+m*Z+g*ht+_*Ct,r[10]=p*C+m*ct+g*zt+_*Ot,r[14]=p*z+m*rt+g*Yt+_*It,r[3]=v*E+y*V+x*xt+b*Ce,r[7]=v*P+y*Z+x*ht+b*Ct,r[11]=v*C+y*ct+x*zt+b*Ot,r[15]=v*z+y*rt+x*Yt+b*It,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],i=t[8],r=t[12],s=t[1],a=t[5],c=t[9],l=t[13],h=t[2],u=t[6],f=t[10],d=t[14],p=t[3],m=t[7],g=t[11],_=t[15];return p*(+r*c*u-i*l*u-r*a*f+n*l*f+i*a*d-n*c*d)+m*(+e*c*d-e*l*f+r*s*f-i*s*d+i*l*h-r*c*h)+g*(+e*l*u-e*a*d-r*s*u+n*s*d+r*a*h-n*l*h)+_*(-i*a*h-e*c*u+e*a*f+i*s*u-n*s*f+n*c*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let i=this.elements;return t.isVector3?(i[12]=t.x,i[13]=t.y,i[14]=t.z):(i[12]=t,i[13]=e,i[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],s=t[4],a=t[5],c=t[6],l=t[7],h=t[8],u=t[9],f=t[10],d=t[11],p=t[12],m=t[13],g=t[14],_=t[15],v=u*g*l-m*f*l+m*c*d-a*g*d-u*c*_+a*f*_,y=p*f*l-h*g*l-p*c*d+s*g*d+h*c*_-s*f*_,x=h*m*l-p*u*l+p*a*d-s*m*d-h*a*_+s*u*_,b=p*u*c-h*m*c-p*a*f+s*m*f+h*a*g-s*u*g,E=e*v+n*y+i*x+r*b;if(E===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let P=1/E;return t[0]=v*P,t[1]=(m*f*r-u*g*r-m*i*d+n*g*d+u*i*_-n*f*_)*P,t[2]=(a*g*r-m*c*r+m*i*l-n*g*l-a*i*_+n*c*_)*P,t[3]=(u*c*r-a*f*r-u*i*l+n*f*l+a*i*d-n*c*d)*P,t[4]=y*P,t[5]=(h*g*r-p*f*r+p*i*d-e*g*d-h*i*_+e*f*_)*P,t[6]=(p*c*r-s*g*r-p*i*l+e*g*l+s*i*_-e*c*_)*P,t[7]=(s*f*r-h*c*r+h*i*l-e*f*l-s*i*d+e*c*d)*P,t[8]=x*P,t[9]=(p*u*r-h*m*r-p*n*d+e*m*d+h*n*_-e*u*_)*P,t[10]=(s*m*r-p*a*r+p*n*l-e*m*l-s*n*_+e*a*_)*P,t[11]=(h*a*r-s*u*r-h*n*l+e*u*l+s*n*d-e*a*d)*P,t[12]=b*P,t[13]=(h*m*i-p*u*i+p*n*f-e*m*f-h*n*g+e*u*g)*P,t[14]=(p*a*i-s*m*i-p*n*c+e*m*c+s*n*g-e*a*g)*P,t[15]=(s*u*i-h*a*i+h*n*c-e*u*c-s*n*f+e*a*f)*P,this}scale(t){let e=this.elements,n=t.x,i=t.y,r=t.z;return e[0]*=n,e[4]*=i,e[8]*=r,e[1]*=n,e[5]*=i,e[9]*=r,e[2]*=n,e[6]*=i,e[10]*=r,e[3]*=n,e[7]*=i,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],i=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,i))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),i=Math.sin(e),r=1-n,s=t.x,a=t.y,c=t.z,l=r*s,h=r*a;return this.set(l*s+n,l*a-i*c,l*c+i*a,0,l*a+i*c,h*a+n,h*c-i*s,0,l*c-i*a,h*c+i*s,r*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,i,r,s){return this.set(1,n,r,0,t,1,s,0,e,i,1,0,0,0,0,1),this}compose(t,e,n){let i=this.elements,r=e._x,s=e._y,a=e._z,c=e._w,l=r+r,h=s+s,u=a+a,f=r*l,d=r*h,p=r*u,m=s*h,g=s*u,_=a*u,v=c*l,y=c*h,x=c*u,b=n.x,E=n.y,P=n.z;return i[0]=(1-(m+_))*b,i[1]=(d+x)*b,i[2]=(p-y)*b,i[3]=0,i[4]=(d-x)*E,i[5]=(1-(f+_))*E,i[6]=(g+v)*E,i[7]=0,i[8]=(p+y)*P,i[9]=(g-v)*P,i[10]=(1-(f+m))*P,i[11]=0,i[12]=t.x,i[13]=t.y,i[14]=t.z,i[15]=1,this}decompose(t,e,n){let i=this.elements,r=ai.set(i[0],i[1],i[2]).length(),s=ai.set(i[4],i[5],i[6]).length(),a=ai.set(i[8],i[9],i[10]).length();this.determinant()<0&&(r=-r),t.x=i[12],t.y=i[13],t.z=i[14],Le.copy(this);let l=1/r,h=1/s,u=1/a;return Le.elements[0]*=l,Le.elements[1]*=l,Le.elements[2]*=l,Le.elements[4]*=h,Le.elements[5]*=h,Le.elements[6]*=h,Le.elements[8]*=u,Le.elements[9]*=u,Le.elements[10]*=u,e.setFromRotationMatrix(Le),n.x=r,n.y=s,n.z=a,this}makePerspective(t,e,n,i,r,s,a=xi,c=!1){let l=this.elements,h=2*r/(e-t),u=2*r/(n-i),f=(e+t)/(e-t),d=(n+i)/(n-i),p,m;if(c)p=r/(s-r),m=s*r/(s-r);else if(a===xi)p=-(s+r)/(s-r),m=-2*s*r/(s-r);else if(a===Go)p=-s/(s-r),m=-s*r/(s-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=f,l[12]=0,l[1]=0,l[5]=u,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=p,l[14]=m,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,i,r,s,a=xi,c=!1){let l=this.elements,h=2/(e-t),u=2/(n-i),f=-(e+t)/(e-t),d=-(n+i)/(n-i),p,m;if(c)p=1/(s-r),m=s/(s-r);else if(a===xi)p=-2/(s-r),m=-(s+r)/(s-r);else if(a===Go)p=-1/(s-r),m=-r/(s-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=0,l[12]=f,l[1]=0,l[5]=u,l[9]=0,l[13]=d,l[2]=0,l[6]=0,l[10]=p,l[14]=m,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<16;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},ai=new M,Le=new Pt,Pc=new M(0,0,0),Lc=new M(1,1,1),dn=new M,Xr=new M,pe=new M,za=new Pt,ka=new en,nn=class o{constructor(t=0,e=0,n=0,i=o.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=i}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,i=this._order){return this._x=t,this._y=e,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let i=t.elements,r=i[0],s=i[4],a=i[8],c=i[1],l=i[5],h=i[9],u=i[2],f=i[6],d=i[10];switch(e){case"XYZ":this._y=Math.asin(tt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-s,r)):(this._x=Math.atan2(f,l),this._z=0);break;case"YXZ":this._x=Math.asin(-tt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(tt(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-s,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-tt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-s,l));break;case"YZX":this._z=Math.asin(tt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-tt(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(f,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return za.makeRotationFromQuaternion(t),this.setFromRotationMatrix(za,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return ka.setFromEuler(this),this.setFromQuaternion(ka,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};nn.DEFAULT_ORDER="XYZ";var _s=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Dc=0,Va=new M,li=new en,Je=new Pt,qr=new M,qi=new M,Uc=new M,Nc=new en,Ga=new M(1,0,0),Ha=new M(0,1,0),Wa=new M(0,0,1),Xa={type:"added"},Fc={type:"removed"},ci={type:"childadded",child:null},xo={type:"childremoved",child:null},ge=class o extends Fn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Dc++}),this.uuid=Qe(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=o.DEFAULT_UP.clone();let t=new M,e=new nn,n=new en,i=new M(1,1,1);function r(){n.setFromEuler(e,!1)}function s(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(s),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new Pt},normalMatrix:{value:new J}}),this.matrix=new Pt,this.matrixWorld=new Pt,this.matrixAutoUpdate=o.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=o.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new _s,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return li.setFromAxisAngle(t,e),this.quaternion.multiply(li),this}rotateOnWorldAxis(t,e){return li.setFromAxisAngle(t,e),this.quaternion.premultiply(li),this}rotateX(t){return this.rotateOnAxis(Ga,t)}rotateY(t){return this.rotateOnAxis(Ha,t)}rotateZ(t){return this.rotateOnAxis(Wa,t)}translateOnAxis(t,e){return Va.copy(t).applyQuaternion(this.quaternion),this.position.add(Va.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Ga,t)}translateY(t){return this.translateOnAxis(Ha,t)}translateZ(t){return this.translateOnAxis(Wa,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Je.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?qr.copy(t):qr.set(t,e,n);let i=this.parent;this.updateWorldMatrix(!0,!1),qi.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Je.lookAt(qi,qr,this.up):Je.lookAt(qr,qi,this.up),this.quaternion.setFromRotationMatrix(Je),i&&(Je.extractRotation(i.matrixWorld),li.setFromRotationMatrix(Je),this.quaternion.premultiply(li.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Xa),ci.child=t,this.dispatchEvent(ci),ci.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Fc),xo.child=t,this.dispatchEvent(xo),xo.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Je.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Je.multiply(t.parent.matrixWorld)),t.applyMatrix4(Je),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Xa),ci.child=t,this.dispatchEvent(ci),ci.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,i=this.children.length;n<i;n++){let s=this.children[n].getObjectByProperty(t,e);if(s!==void 0)return s}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let i=this.children;for(let r=0,s=i.length;r<s;r++)i[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(qi,t,Uc),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(qi,Nc,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let i=this.children;for(let r=0,s=i.length;r<s;r++)i[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(a=>({...a})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(t),i.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let u=c[l];r(t.shapes,u)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(t.materials,this.material[c]));i.material=a}else i.material=r(t.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];i.animations.push(r(t.animations,c))}}if(e){let a=s(t.geometries),c=s(t.materials),l=s(t.textures),h=s(t.images),u=s(t.shapes),f=s(t.skeletons),d=s(t.animations),p=s(t.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),p.length>0&&(n.nodes=p)}return n.object=i,n;function s(a){let c=[];for(let l in a){let h=a[l];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let i=t.children[n];this.add(i.clone())}return this}};ge.DEFAULT_UP=new M(0,1,0);ge.DEFAULT_MATRIX_AUTO_UPDATE=!0;ge.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var De=new M,$e=new M,_o=new M,Ke=new M,hi=new M,ui=new M,qa=new M,yo=new M,vo=new M,Mo=new M,bo=new yi,So=new yi,To=new yi,je=class o{constructor(t=new M,e=new M,n=new M){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,i){i.subVectors(n,e),De.subVectors(t,e),i.cross(De);let r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(t,e,n,i,r){De.subVectors(i,e),$e.subVectors(n,e),_o.subVectors(t,e);let s=De.dot(De),a=De.dot($e),c=De.dot(_o),l=$e.dot($e),h=$e.dot(_o),u=s*l-a*a;if(u===0)return r.set(0,0,0),null;let f=1/u,d=(l*c-a*h)*f,p=(s*h-a*c)*f;return r.set(1-d-p,p,d)}static containsPoint(t,e,n,i){return this.getBarycoord(t,e,n,i,Ke)===null?!1:Ke.x>=0&&Ke.y>=0&&Ke.x+Ke.y<=1}static getInterpolation(t,e,n,i,r,s,a,c){return this.getBarycoord(t,e,n,i,Ke)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Ke.x),c.addScaledVector(s,Ke.y),c.addScaledVector(a,Ke.z),c)}static getInterpolatedAttribute(t,e,n,i,r,s){return bo.setScalar(0),So.setScalar(0),To.setScalar(0),bo.fromBufferAttribute(t,e),So.fromBufferAttribute(t,n),To.fromBufferAttribute(t,i),s.setScalar(0),s.addScaledVector(bo,r.x),s.addScaledVector(So,r.y),s.addScaledVector(To,r.z),s}static isFrontFacing(t,e,n,i){return De.subVectors(n,e),$e.subVectors(t,e),De.cross($e).dot(i)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,i){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[i]),this}setFromAttributeAndIndices(t,e,n,i){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,i),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return De.subVectors(this.c,this.b),$e.subVectors(this.a,this.b),De.cross($e).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return o.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return o.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,i,r){return o.getInterpolation(t,this.a,this.b,this.c,e,n,i,r)}containsPoint(t){return o.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return o.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,i=this.b,r=this.c,s,a;hi.subVectors(i,n),ui.subVectors(r,n),yo.subVectors(t,n);let c=hi.dot(yo),l=ui.dot(yo);if(c<=0&&l<=0)return e.copy(n);vo.subVectors(t,i);let h=hi.dot(vo),u=ui.dot(vo);if(h>=0&&u<=h)return e.copy(i);let f=c*u-h*l;if(f<=0&&c>=0&&h<=0)return s=c/(c-h),e.copy(n).addScaledVector(hi,s);Mo.subVectors(t,r);let d=hi.dot(Mo),p=ui.dot(Mo);if(p>=0&&d<=p)return e.copy(r);let m=d*l-c*p;if(m<=0&&l>=0&&p<=0)return a=l/(l-p),e.copy(n).addScaledVector(ui,a);let g=h*p-d*u;if(g<=0&&u-h>=0&&d-p>=0)return qa.subVectors(r,i),a=(u-h)/(u-h+(d-p)),e.copy(i).addScaledVector(qa,a);let _=1/(g+m+f);return s=m*_,a=f*_,e.copy(n).addScaledVector(hi,s).addScaledVector(ui,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},dl={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},pn={h:0,s:0,l:0},Yr={h:0,s:0,l:0};function wo(o,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?o+(t-o)*6*e:e<1/2?t:e<2/3?o+(t-o)*6*(2/3-e):o}var yt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let i=t;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=le){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Te.colorSpaceToWorking(this,e),this}setRGB(t,e,n,i=Te.workingColorSpace){return this.r=t,this.g=e,this.b=n,Te.colorSpaceToWorking(this,i),this}setHSL(t,e,n,i=Te.workingColorSpace){if(t=Ac(t,1),e=tt(e,0,1),n=tt(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,s=2*n-r;this.r=wo(s,r,t+1/3),this.g=wo(s,r,t),this.b=wo(s,r,t-1/3)}return Te.colorSpaceToWorking(this,i),this}setStyle(t,e=le){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,s=i[1],a=i[2];switch(s){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=i[1],s=r.length;if(s===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(s===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=le){let n=dl[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=tn(t.r),this.g=tn(t.g),this.b=tn(t.b),this}copyLinearToSRGB(t){return this.r=_i(t.r),this.g=_i(t.g),this.b=_i(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=le){return Te.workingToColorSpace(Qt.copy(this),t),Math.round(tt(Qt.r*255,0,255))*65536+Math.round(tt(Qt.g*255,0,255))*256+Math.round(tt(Qt.b*255,0,255))}getHexString(t=le){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Te.workingColorSpace){Te.workingToColorSpace(Qt.copy(this),e);let n=Qt.r,i=Qt.g,r=Qt.b,s=Math.max(n,i,r),a=Math.min(n,i,r),c,l,h=(a+s)/2;if(a===s)c=0,l=0;else{let u=s-a;switch(l=h<=.5?u/(s+a):u/(2-s-a),s){case n:c=(i-r)/u+(i<r?6:0);break;case i:c=(r-n)/u+2;break;case r:c=(n-i)/u+4;break}c/=6}return t.h=c,t.s=l,t.l=h,t}getRGB(t,e=Te.workingColorSpace){return Te.workingToColorSpace(Qt.copy(this),e),t.r=Qt.r,t.g=Qt.g,t.b=Qt.b,t}getStyle(t=le){Te.workingToColorSpace(Qt.copy(this),t);let e=Qt.r,n=Qt.g,i=Qt.b;return t!==le?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(t,e,n){return this.getHSL(pn),this.setHSL(pn.h+t,pn.s+e,pn.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(pn),t.getHSL(Yr);let n=oo(pn.h,Yr.h,e),i=oo(pn.s,Yr.s,e),r=oo(pn.l,Yr.l,e);return this.setHSL(n,i,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,i=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*i,this.g=r[1]*e+r[4]*n+r[7]*i,this.b=r[2]*e+r[5]*n+r[8]*i,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Qt=new yt;yt.NAMES=dl;var Oc=0,xn=class extends Fn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Oc++}),this.uuid=Qe(),this.name="",this.type="Material",this.blending=er,this.side=ds,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Do,this.blendDst=Uo,this.blendEquation=Lo,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new yt(0,0,0),this.blendAlpha=0,this.depthFunc=nr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Vo,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Nn,this.stencilZFail=Nn,this.stencilZPass=Nn,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let i=this[e];if(i===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==er&&(n.blending=this.blending),this.side!==ds&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Do&&(n.blendSrc=this.blendSrc),this.blendDst!==Uo&&(n.blendDst=this.blendDst),this.blendEquation!==Lo&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==nr&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Vo&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Nn&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Nn&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Nn&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){let s=[];for(let a in r){let c=r[a];delete c.metadata,s.push(c)}return s}if(e){let r=i(t.textures),s=i(t.images);r.length>0&&(n.textures=r),s.length>0&&(n.images=s)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let i=e.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},ze=class extends xn{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new yt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new nn,this.combine=sa,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var Bt=new M,Zr=new D,Bc=0,_t=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Bc++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=ms,this.updateRanges=[],this.gpuType=cl,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[t+i]=e.array[n+i];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Zr.fromBufferAttribute(this,e),Zr.applyMatrix3(t),this.setXY(e,Zr.x,Zr.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Bt.fromBufferAttribute(this,e),Bt.applyMatrix3(t),this.setXYZ(e,Bt.x,Bt.y,Bt.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Bt.fromBufferAttribute(this,e),Bt.applyMatrix4(t),this.setXYZ(e,Bt.x,Bt.y,Bt.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Bt.fromBufferAttribute(this,e),Bt.applyNormalMatrix(t),this.setXYZ(e,Bt.x,Bt.y,Bt.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Bt.fromBufferAttribute(this,e),Bt.transformDirection(t),this.setXYZ(e,Bt.x,Bt.y,Bt.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=Oe(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=pt(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Oe(e,this.array)),e}setX(t,e){return this.normalized&&(e=pt(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Oe(e,this.array)),e}setY(t,e){return this.normalized&&(e=pt(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Oe(e,this.array)),e}setZ(t,e){return this.normalized&&(e=pt(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Oe(e,this.array)),e}setW(t,e){return this.normalized&&(e=pt(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=pt(e,this.array),n=pt(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,i){return t*=this.itemSize,this.normalized&&(e=pt(e,this.array),n=pt(n,this.array),i=pt(i,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this}setXYZW(t,e,n,i,r){return t*=this.itemSize,this.normalized&&(e=pt(e,this.array),n=pt(n,this.array),i=pt(i,this.array),r=pt(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==ms&&(t.usage=this.usage),t}};var ys=class extends _t{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var vs=class extends _t{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var q=class extends _t{constructor(t,e,n){super(new Float32Array(t),e,n)}},zc=0,Se=new Pt,Ao=new ge,fi=new M,me=new gn,Yi=new gn,Ht=new M,ot=class o extends Fn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:zc++}),this.uuid=Qe(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(fl(t)?vs:ys)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new J().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(t),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Se.makeRotationFromQuaternion(t),this.applyMatrix4(Se),this}rotateX(t){return Se.makeRotationX(t),this.applyMatrix4(Se),this}rotateY(t){return Se.makeRotationY(t),this.applyMatrix4(Se),this}rotateZ(t){return Se.makeRotationZ(t),this.applyMatrix4(Se),this}translate(t,e,n){return Se.makeTranslation(t,e,n),this.applyMatrix4(Se),this}scale(t,e,n){return Se.makeScale(t,e,n),this.applyMatrix4(Se),this}lookAt(t){return Ao.lookAt(t),Ao.updateMatrix(),this.applyMatrix4(Ao.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(fi).negate(),this.translate(fi.x,fi.y,fi.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let i=0,r=t.length;i<r;i++){let s=t[i];n.push(s.x,s.y,s.z||0)}this.setAttribute("position",new q(n,3))}else{let n=Math.min(t.length,e.count);for(let i=0;i<n;i++){let r=t[i];e.setXYZ(i,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new gn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new M(-1/0,-1/0,-1/0),new M(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,i=e.length;n<i;n++){let r=e[n];me.setFromBufferAttribute(r),this.morphTargetsRelative?(Ht.addVectors(this.boundingBox.min,me.min),this.boundingBox.expandByPoint(Ht),Ht.addVectors(this.boundingBox.max,me.max),this.boundingBox.expandByPoint(Ht)):(this.boundingBox.expandByPoint(me.min),this.boundingBox.expandByPoint(me.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new vi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new M,1/0);return}if(t){let n=this.boundingSphere.center;if(me.setFromBufferAttribute(t),e)for(let r=0,s=e.length;r<s;r++){let a=e[r];Yi.setFromBufferAttribute(a),this.morphTargetsRelative?(Ht.addVectors(me.min,Yi.min),me.expandByPoint(Ht),Ht.addVectors(me.max,Yi.max),me.expandByPoint(Ht)):(me.expandByPoint(Yi.min),me.expandByPoint(Yi.max))}me.getCenter(n);let i=0;for(let r=0,s=t.count;r<s;r++)Ht.fromBufferAttribute(t,r),i=Math.max(i,n.distanceToSquared(Ht));if(e)for(let r=0,s=e.length;r<s;r++){let a=e[r],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)Ht.fromBufferAttribute(a,l),c&&(fi.fromBufferAttribute(t,l),Ht.add(fi)),i=Math.max(i,n.distanceToSquared(Ht))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,i=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new _t(new Float32Array(4*n.count),4));let s=this.getAttribute("tangent"),a=[],c=[];for(let C=0;C<n.count;C++)a[C]=new M,c[C]=new M;let l=new M,h=new M,u=new M,f=new D,d=new D,p=new D,m=new M,g=new M;function _(C,z,V){l.fromBufferAttribute(n,C),h.fromBufferAttribute(n,z),u.fromBufferAttribute(n,V),f.fromBufferAttribute(r,C),d.fromBufferAttribute(r,z),p.fromBufferAttribute(r,V),h.sub(l),u.sub(l),d.sub(f),p.sub(f);let Z=1/(d.x*p.y-p.x*d.y);isFinite(Z)&&(m.copy(h).multiplyScalar(p.y).addScaledVector(u,-d.y).multiplyScalar(Z),g.copy(u).multiplyScalar(d.x).addScaledVector(h,-p.x).multiplyScalar(Z),a[C].add(m),a[z].add(m),a[V].add(m),c[C].add(g),c[z].add(g),c[V].add(g))}let v=this.groups;v.length===0&&(v=[{start:0,count:t.count}]);for(let C=0,z=v.length;C<z;++C){let V=v[C],Z=V.start,ct=V.count;for(let rt=Z,xt=Z+ct;rt<xt;rt+=3)_(t.getX(rt+0),t.getX(rt+1),t.getX(rt+2))}let y=new M,x=new M,b=new M,E=new M;function P(C){b.fromBufferAttribute(i,C),E.copy(b);let z=a[C];y.copy(z),y.sub(b.multiplyScalar(b.dot(z))).normalize(),x.crossVectors(E,z);let Z=x.dot(c[C])<0?-1:1;s.setXYZW(C,y.x,y.y,y.z,Z)}for(let C=0,z=v.length;C<z;++C){let V=v[C],Z=V.start,ct=V.count;for(let rt=Z,xt=Z+ct;rt<xt;rt+=3)P(t.getX(rt+0)),P(t.getX(rt+1)),P(t.getX(rt+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new _t(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);let i=new M,r=new M,s=new M,a=new M,c=new M,l=new M,h=new M,u=new M;if(t)for(let f=0,d=t.count;f<d;f+=3){let p=t.getX(f+0),m=t.getX(f+1),g=t.getX(f+2);i.fromBufferAttribute(e,p),r.fromBufferAttribute(e,m),s.fromBufferAttribute(e,g),h.subVectors(s,r),u.subVectors(i,r),h.cross(u),a.fromBufferAttribute(n,p),c.fromBufferAttribute(n,m),l.fromBufferAttribute(n,g),a.add(h),c.add(h),l.add(h),n.setXYZ(p,a.x,a.y,a.z),n.setXYZ(m,c.x,c.y,c.z),n.setXYZ(g,l.x,l.y,l.z)}else for(let f=0,d=e.count;f<d;f+=3)i.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),s.fromBufferAttribute(e,f+2),h.subVectors(s,r),u.subVectors(i,r),h.cross(u),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Ht.fromBufferAttribute(t,e),Ht.normalize(),t.setXYZ(e,Ht.x,Ht.y,Ht.z)}toNonIndexed(){function t(a,c){let l=a.array,h=a.itemSize,u=a.normalized,f=new l.constructor(c.length*h),d=0,p=0;for(let m=0,g=c.length;m<g;m++){a.isInterleavedBufferAttribute?d=c[m]*a.data.stride+a.offset:d=c[m]*h;for(let _=0;_<h;_++)f[p++]=l[d++]}return new _t(f,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new o,n=this.index.array,i=this.attributes;for(let a in i){let c=i[a],l=t(c,n);e.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let c=[],l=r[a];for(let h=0,u=l.length;h<u;h++){let f=l[h],d=t(f,n);c.push(d)}e.morphAttributes[a]=c}e.morphTargetsRelative=this.morphTargetsRelative;let s=this.groups;for(let a=0,c=s.length;a<c;a++){let l=s[a];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let c in n){let l=n[c];t.data.attributes[c]=l.toJSON(t.data)}let i={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let u=0,f=l.length;u<f;u++){let d=l[u];h.push(d.toJSON(t.data))}h.length>0&&(i[c]=h,r=!0)}r&&(t.data.morphAttributes=i,t.data.morphTargetsRelative=this.morphTargetsRelative);let s=this.groups;s.length>0&&(t.data.groups=JSON.parse(JSON.stringify(s)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let i=t.attributes;for(let l in i){let h=i[l];this.setAttribute(l,h.clone(e))}let r=t.morphAttributes;for(let l in r){let h=[],u=r[l];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(e));this.morphAttributes[l]=h}this.morphTargetsRelative=t.morphTargetsRelative;let s=t.groups;for(let l=0,h=s.length;l<h;l++){let u=s[l];this.addGroup(u.start,u.count,u.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ya=new Pt,Un=new sr,Jr=new vi,Za=new M,$r=new M,Kr=new M,jr=new M,Eo=new M,Qr=new M,Ja=new M,ts=new M,or=class extends ge{constructor(t=new ot,e=new ze){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,s=i.length;r<s;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let n=this.geometry,i=n.attributes.position,r=n.morphAttributes.position,s=n.morphTargetsRelative;e.fromBufferAttribute(i,t);let a=this.morphTargetInfluences;if(r&&a){Qr.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let h=a[c],u=r[c];h!==0&&(Eo.fromBufferAttribute(u,t),s?Qr.addScaledVector(Eo,h):Qr.addScaledVector(Eo.sub(e),h))}e.add(Qr)}return e}raycast(t,e){let n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Jr.copy(n.boundingSphere),Jr.applyMatrix4(r),Un.copy(t.ray).recast(t.near),!(Jr.containsPoint(Un.origin)===!1&&(Un.intersectSphere(Jr,Za)===null||Un.origin.distanceToSquared(Za)>(t.far-t.near)**2))&&(Ya.copy(r).invert(),Un.copy(t.ray).applyMatrix4(Ya),!(n.boundingBox!==null&&Un.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Un)))}_computeIntersections(t,e,n){let i,r=this.geometry,s=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(s))for(let p=0,m=f.length;p<m;p++){let g=f[p],_=s[g.materialIndex],v=Math.max(g.start,d.start),y=Math.min(a.count,Math.min(g.start+g.count,d.start+d.count));for(let x=v,b=y;x<b;x+=3){let E=a.getX(x),P=a.getX(x+1),C=a.getX(x+2);i=es(this,_,t,n,l,h,u,E,P,C),i&&(i.faceIndex=Math.floor(x/3),i.face.materialIndex=g.materialIndex,e.push(i))}}else{let p=Math.max(0,d.start),m=Math.min(a.count,d.start+d.count);for(let g=p,_=m;g<_;g+=3){let v=a.getX(g),y=a.getX(g+1),x=a.getX(g+2);i=es(this,s,t,n,l,h,u,v,y,x),i&&(i.faceIndex=Math.floor(g/3),e.push(i))}}else if(c!==void 0)if(Array.isArray(s))for(let p=0,m=f.length;p<m;p++){let g=f[p],_=s[g.materialIndex],v=Math.max(g.start,d.start),y=Math.min(c.count,Math.min(g.start+g.count,d.start+d.count));for(let x=v,b=y;x<b;x+=3){let E=x,P=x+1,C=x+2;i=es(this,_,t,n,l,h,u,E,P,C),i&&(i.faceIndex=Math.floor(x/3),i.face.materialIndex=g.materialIndex,e.push(i))}}else{let p=Math.max(0,d.start),m=Math.min(c.count,d.start+d.count);for(let g=p,_=m;g<_;g+=3){let v=g,y=g+1,x=g+2;i=es(this,s,t,n,l,h,u,v,y,x),i&&(i.faceIndex=Math.floor(g/3),e.push(i))}}}};function kc(o,t,e,n,i,r,s,a){let c;if(t.side===Ko?c=n.intersectTriangle(s,r,i,!0,a):c=n.intersectTriangle(i,r,s,t.side===ds,a),c===null)return null;ts.copy(a),ts.applyMatrix4(o.matrixWorld);let l=e.ray.origin.distanceTo(ts);return l<e.near||l>e.far?null:{distance:l,point:ts.clone(),object:o}}function es(o,t,e,n,i,r,s,a,c,l){o.getVertexPosition(a,$r),o.getVertexPosition(c,Kr),o.getVertexPosition(l,jr);let h=kc(o,t,e,n,$r,Kr,jr,Ja);if(h){let u=new M;je.getBarycoord(Ja,$r,Kr,jr,u),i&&(h.uv=je.getInterpolatedAttribute(i,a,c,l,u,new D)),r&&(h.uv1=je.getInterpolatedAttribute(r,a,c,l,u,new D)),s&&(h.normal=je.getInterpolatedAttribute(s,a,c,l,u,new M),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let f={a,b:c,c:l,normal:new M,materialIndex:0};je.getNormal($r,Kr,jr,f.normal),h.face=f,h.barycoord=u}return h}var On=class o extends ot{constructor(t=1,e=1,n=1,i=1,r=1,s=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:i,heightSegments:r,depthSegments:s};let a=this;i=Math.floor(i),r=Math.floor(r),s=Math.floor(s);let c=[],l=[],h=[],u=[],f=0,d=0;p("z","y","x",-1,-1,n,e,t,s,r,0),p("z","y","x",1,-1,n,e,-t,s,r,1),p("x","z","y",1,1,t,n,e,i,s,2),p("x","z","y",1,-1,t,n,-e,i,s,3),p("x","y","z",1,-1,t,e,n,i,r,4),p("x","y","z",-1,-1,t,e,-n,i,r,5),this.setIndex(c),this.setAttribute("position",new q(l,3)),this.setAttribute("normal",new q(h,3)),this.setAttribute("uv",new q(u,2));function p(m,g,_,v,y,x,b,E,P,C,z){let V=x/P,Z=b/C,ct=x/2,rt=b/2,xt=E/2,ht=P+1,zt=C+1,Yt=0,Ce=0,Ct=new M;for(let Ot=0;Ot<zt;Ot++){let It=Ot*Z-rt;for(let Ie=0;Ie<ht;Ie++){let be=Ie*V-ct;Ct[m]=be*v,Ct[g]=It*y,Ct[_]=xt,l.push(Ct.x,Ct.y,Ct.z),Ct[m]=0,Ct[g]=0,Ct[_]=E>0?1:-1,h.push(Ct.x,Ct.y,Ct.z),u.push(Ie/P),u.push(1-Ot/C),Yt+=1}}for(let Ot=0;Ot<C;Ot++)for(let It=0;It<P;It++){let Ie=f+It+ht*Ot,be=f+It+ht*(Ot+1),ni=f+(It+1)+ht*(Ot+1),Hi=f+(It+1)+ht*Ot;c.push(Ie,be,Hi),c.push(be,ni,Hi),Ce+=6}a.addGroup(d,Ce,z),d+=Ce,f+=Yt}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new o(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function la(o){let t={};for(let e in o){t[e]={};for(let n in o[e]){let i=o[e][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=i.clone():Array.isArray(i)?t[e][n]=i.slice():t[e][n]=i}}return t}function se(o){let t={};for(let e=0;e<o.length;e++){let n=la(o[e]);for(let i in n)t[i]=n[i]}return t}function Vc(o){let t=[];for(let e=0;e<o.length;e++)t.push(o[e].clone());return t}var Gc=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Hc=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Mi=class extends xn{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Gc,this.fragmentShader=Hc,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=la(t.uniforms),this.uniformsGroups=Vc(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let i in this.uniforms){let s=this.uniforms[i].value;s&&s.isTexture?e.uniforms[i]={type:"t",value:s.toJSON(t).uuid}:s&&s.isColor?e.uniforms[i]={type:"c",value:s.getHex()}:s&&s.isVector2?e.uniforms[i]={type:"v2",value:s.toArray()}:s&&s.isVector3?e.uniforms[i]={type:"v3",value:s.toArray()}:s&&s.isVector4?e.uniforms[i]={type:"v4",value:s.toArray()}:s&&s.isMatrix3?e.uniforms[i]={type:"m3",value:s.toArray()}:s&&s.isMatrix4?e.uniforms[i]={type:"m4",value:s.toArray()}:e.uniforms[i]={value:s}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},Ms=class extends ge{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Pt,this.projectionMatrix=new Pt,this.projectionMatrixInverse=new Pt,this.coordinateSystem=xi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},mn=new M,$a=new D,Ka=new D,ar=class extends Ms{constructor(t=50,e=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Ho*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(so*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Ho*2*Math.atan(Math.tan(so*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){mn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(mn.x,mn.y).multiplyScalar(-t/mn.z),mn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(mn.x,mn.y).multiplyScalar(-t/mn.z)}getViewSize(t,e){return this.getViewBounds(t,$a,Ka),e.subVectors(Ka,$a)}setViewOffset(t,e,n,i,r,s){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=s,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(so*.5*this.fov)/this.zoom,n=2*e,i=this.aspect*n,r=-.5*i,s=this.view;if(this.view!==null&&this.view.enabled){let c=s.fullWidth,l=s.fullHeight;r+=s.offsetX*i/c,e-=s.offsetY*n/l,i*=s.width/c,n*=s.height/l}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var Bn=class extends ge{constructor(){super(),this.isGroup=!0,this.type="Group"}};var lr=class extends ge{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new nn,this.environmentIntensity=1,this.environmentRotation=new nn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}},cr=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=ms,this.updateRanges=[],this.version=0,this.uuid=Qe()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let i=0,r=this.stride;i<r;i++)this.array[t+i]=e.array[n+i];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Qe()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Qe()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},ie=new M,bi=class o{constructor(t,e,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=i}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)ie.fromBufferAttribute(this,e),ie.applyMatrix4(t),this.setXYZ(e,ie.x,ie.y,ie.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)ie.fromBufferAttribute(this,e),ie.applyNormalMatrix(t),this.setXYZ(e,ie.x,ie.y,ie.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)ie.fromBufferAttribute(this,e),ie.transformDirection(t),this.setXYZ(e,ie.x,ie.y,ie.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=Oe(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=pt(n,this.array)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=pt(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=pt(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=pt(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=pt(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=Oe(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=Oe(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=Oe(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=Oe(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=pt(e,this.array),n=pt(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=pt(e,this.array),n=pt(n,this.array),i=pt(i,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=i,this}setXYZW(t,e,n,i,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=pt(e,this.array),n=pt(n,this.array),i=pt(i,this.array),r=pt(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=i,this.data.array[t+3]=r,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[i+r])}return new _t(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new o(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[i+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},Si=class extends xn{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new yt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},di,Zi=new M,pi=new M,mi=new M,gi=new D,Ji=new D,pl=new Pt,ns=new M,$i=new M,is=new M,ja=new D,Ro=new D,Qa=new D,hr=class extends ge{constructor(t=new Si){if(super(),this.isSprite=!0,this.type="Sprite",di===void 0){di=new ot;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new cr(e,5);di.setIndex([0,1,2,0,2,3]),di.setAttribute("position",new bi(n,3,0,!1)),di.setAttribute("uv",new bi(n,2,3,!1))}this.geometry=di,this.material=t,this.center=new D(.5,.5),this.count=1}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),pi.setFromMatrixScale(this.matrixWorld),pl.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),mi.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&pi.multiplyScalar(-mi.z);let n=this.material.rotation,i,r;n!==0&&(r=Math.cos(n),i=Math.sin(n));let s=this.center;rs(ns.set(-.5,-.5,0),mi,s,pi,i,r),rs($i.set(.5,-.5,0),mi,s,pi,i,r),rs(is.set(.5,.5,0),mi,s,pi,i,r),ja.set(0,0),Ro.set(1,0),Qa.set(1,1);let a=t.ray.intersectTriangle(ns,$i,is,!1,Zi);if(a===null&&(rs($i.set(-.5,.5,0),mi,s,pi,i,r),Ro.set(0,1),a=t.ray.intersectTriangle(ns,is,$i,!1,Zi),a===null))return;let c=t.ray.origin.distanceTo(Zi);c<t.near||c>t.far||e.push({distance:c,point:Zi.clone(),uv:je.getInterpolation(Zi,ns,$i,is,ja,Ro,Qa,new D),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}};function rs(o,t,e,n,i,r){gi.subVectors(o,e).addScalar(.5).multiply(n),i!==void 0?(Ji.x=r*gi.x-i*gi.y,Ji.y=i*gi.x+r*gi.y):Ji.copy(gi),o.copy(t),o.x+=Ji.x,o.y+=Ji.y,o.applyMatrix4(pl)}var zn=class extends xn{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new yt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},tl=new Pt,qo=new sr,ss=new vi,os=new M,Ti=class extends ge{constructor(t=new ot,e=new zn){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){let n=this.geometry,i=this.matrixWorld,r=t.params.Points.threshold,s=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ss.copy(n.boundingSphere),ss.applyMatrix4(i),ss.radius+=r,t.ray.intersectsSphere(ss)===!1)return;tl.copy(i).invert(),qo.copy(t.ray).applyMatrix4(tl);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=n.index,u=n.attributes.position;if(l!==null){let f=Math.max(0,s.start),d=Math.min(l.count,s.start+s.count);for(let p=f,m=d;p<m;p++){let g=l.getX(p);os.fromBufferAttribute(u,g),el(os,g,c,i,t,e,this)}}else{let f=Math.max(0,s.start),d=Math.min(u.count,s.start+s.count);for(let p=f,m=d;p<m;p++)os.fromBufferAttribute(u,p),el(os,p,c,i,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,s=i.length;r<s;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function el(o,t,e,n,i,r,s){let a=qo.distanceSqToPoint(o);if(a<e){let c=new M;qo.closestPointToPoint(o,c),c.applyMatrix4(n);let l=i.ray.origin.distanceTo(c);if(l<i.near||l>i.far)return;r.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:t,face:null,faceIndex:null,barycoord:null,object:s})}}var ur=class extends te{constructor(t,e,n,i,r,s,a,c,l){super(t,e,n,i,r,s,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}};var kn=class o extends ot{constructor(t=1,e=32,n=0,i=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:i},e=Math.max(3,e);let r=[],s=[],a=[],c=[],l=new M,h=new D;s.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let u=0,f=3;u<=e;u++,f+=3){let d=n+u/e*i;l.x=t*Math.cos(d),l.y=t*Math.sin(d),s.push(l.x,l.y,l.z),a.push(0,0,1),h.x=(s[f]/t+1)/2,h.y=(s[f+1]/t+1)/2,c.push(h.x,h.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new q(s,3)),this.setAttribute("normal",new q(a,3)),this.setAttribute("uv",new q(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new o(t.radius,t.segments,t.thetaStart,t.thetaLength)}},_n=class o extends ot{constructor(t=1,e=1,n=1,i=32,r=1,s=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:i,heightSegments:r,openEnded:s,thetaStart:a,thetaLength:c};let l=this;i=Math.floor(i),r=Math.floor(r);let h=[],u=[],f=[],d=[],p=0,m=[],g=n/2,_=0;v(),s===!1&&(t>0&&y(!0),e>0&&y(!1)),this.setIndex(h),this.setAttribute("position",new q(u,3)),this.setAttribute("normal",new q(f,3)),this.setAttribute("uv",new q(d,2));function v(){let x=new M,b=new M,E=0,P=(e-t)/n;for(let C=0;C<=r;C++){let z=[],V=C/r,Z=V*(e-t)+t;for(let ct=0;ct<=i;ct++){let rt=ct/i,xt=rt*c+a,ht=Math.sin(xt),zt=Math.cos(xt);b.x=Z*ht,b.y=-V*n+g,b.z=Z*zt,u.push(b.x,b.y,b.z),x.set(ht,P,zt).normalize(),f.push(x.x,x.y,x.z),d.push(rt,1-V),z.push(p++)}m.push(z)}for(let C=0;C<i;C++)for(let z=0;z<r;z++){let V=m[z][C],Z=m[z+1][C],ct=m[z+1][C+1],rt=m[z][C+1];(t>0||z!==0)&&(h.push(V,Z,rt),E+=3),(e>0||z!==r-1)&&(h.push(Z,ct,rt),E+=3)}l.addGroup(_,E,0),_+=E}function y(x){let b=p,E=new D,P=new M,C=0,z=x===!0?t:e,V=x===!0?1:-1;for(let ct=1;ct<=i;ct++)u.push(0,g*V,0),f.push(0,V,0),d.push(.5,.5),p++;let Z=p;for(let ct=0;ct<=i;ct++){let xt=ct/i*c+a,ht=Math.cos(xt),zt=Math.sin(xt);P.x=z*zt,P.y=g*V,P.z=z*ht,u.push(P.x,P.y,P.z),f.push(0,V,0),E.x=ht*.5+.5,E.y=zt*.5*V+.5,d.push(E.x,E.y),p++}for(let ct=0;ct<i;ct++){let rt=b+ct,xt=Z+ct;x===!0?h.push(xt,xt+1,rt):h.push(xt+1,xt,rt),C+=3}l.addGroup(_,C,x===!0?1:2),_+=C}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new o(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var xe=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,i=this.getPoint(0),r=0;e.push(0);for(let s=1;s<=t;s++)n=this.getPoint(s/t),r+=n.distanceTo(i),e.push(r),i=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),i=0,r=n.length,s;e?s=e:s=t*n[r-1];let a=0,c=r-1,l;for(;a<=c;)if(i=Math.floor(a+(c-a)/2),l=n[i]-s,l<0)a=i+1;else if(l>0)c=i-1;else{c=i;break}if(i=c,n[i]===s)return i/(r-1);let h=n[i],f=n[i+1]-h,d=(s-h)/f;return(i+d)/(r-1)}getTangent(t,e){let i=t-1e-4,r=t+1e-4;i<0&&(i=0),r>1&&(r=1);let s=this.getPoint(i),a=this.getPoint(r),c=e||(s.isVector2?new D:new M);return c.copy(a).sub(s).normalize(),c}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new M,i=[],r=[],s=[],a=new M,c=new Pt;for(let d=0;d<=t;d++){let p=d/t;i[d]=this.getTangentAt(p,new M)}r[0]=new M,s[0]=new M;let l=Number.MAX_VALUE,h=Math.abs(i[0].x),u=Math.abs(i[0].y),f=Math.abs(i[0].z);h<=l&&(l=h,n.set(1,0,0)),u<=l&&(l=u,n.set(0,1,0)),f<=l&&n.set(0,0,1),a.crossVectors(i[0],n).normalize(),r[0].crossVectors(i[0],a),s[0].crossVectors(i[0],r[0]);for(let d=1;d<=t;d++){if(r[d]=r[d-1].clone(),s[d]=s[d-1].clone(),a.crossVectors(i[d-1],i[d]),a.length()>Number.EPSILON){a.normalize();let p=Math.acos(tt(i[d-1].dot(i[d]),-1,1));r[d].applyMatrix4(c.makeRotationAxis(a,p))}s[d].crossVectors(i[d],r[d])}if(e===!0){let d=Math.acos(tt(r[0].dot(r[t]),-1,1));d/=t,i[0].dot(a.crossVectors(r[0],r[t]))>0&&(d=-d);for(let p=1;p<=t;p++)r[p].applyMatrix4(c.makeRotationAxis(i[p],d*p)),s[p].crossVectors(i[p],r[p])}return{tangents:i,normals:r,binormals:s}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},wi=class extends xe{constructor(t=0,e=0,n=1,i=1,r=0,s=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=i,this.aStartAngle=r,this.aEndAngle=s,this.aClockwise=a,this.aRotation=c}getPoint(t,e=new D){let n=e,i=Math.PI*2,r=this.aEndAngle-this.aStartAngle,s=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=i;for(;r>i;)r-=i;r<Number.EPSILON&&(s?r=0:r=i),this.aClockwise===!0&&!s&&(r===i?r=-i:r=r-i);let a=this.aStartAngle+t*r,c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=c-this.aX,d=l-this.aY;c=f*h-d*u+this.aX,l=f*u+d*h+this.aY}return n.set(c,l)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},bs=class extends wi{constructor(t,e,n,i,r,s){super(t,e,n,n,i,r,s),this.isArcCurve=!0,this.type="ArcCurve"}};function ca(){let o=0,t=0,e=0,n=0;function i(r,s,a,c){o=r,t=a,e=-3*r+3*s-2*a-c,n=2*r-2*s+a+c}return{initCatmullRom:function(r,s,a,c,l){i(s,a,l*(a-r),l*(c-s))},initNonuniformCatmullRom:function(r,s,a,c,l,h,u){let f=(s-r)/l-(a-r)/(l+h)+(a-s)/h,d=(a-s)/h-(c-s)/(h+u)+(c-a)/u;f*=h,d*=h,i(s,a,f,d)},calc:function(r){let s=r*r,a=s*r;return o+t*r+e*s+n*a}}}var as=new M,Co=new ca,Io=new ca,Po=new ca,Ai=class extends xe{constructor(t=[],e=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=i}getPoint(t,e=new M){let n=e,i=this.points,r=i.length,s=(r-(this.closed?0:1))*t,a=Math.floor(s),c=s-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let l,h;this.closed||a>0?l=i[(a-1)%r]:(as.subVectors(i[0],i[1]).add(i[0]),l=as);let u=i[a%r],f=i[(a+1)%r];if(this.closed||a+2<r?h=i[(a+2)%r]:(as.subVectors(i[r-1],i[r-2]).add(i[r-1]),h=as),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,p=Math.pow(l.distanceToSquared(u),d),m=Math.pow(u.distanceToSquared(f),d),g=Math.pow(f.distanceToSquared(h),d);m<1e-4&&(m=1),p<1e-4&&(p=m),g<1e-4&&(g=m),Co.initNonuniformCatmullRom(l.x,u.x,f.x,h.x,p,m,g),Io.initNonuniformCatmullRom(l.y,u.y,f.y,h.y,p,m,g),Po.initNonuniformCatmullRom(l.z,u.z,f.z,h.z,p,m,g)}else this.curveType==="catmullrom"&&(Co.initCatmullRom(l.x,u.x,f.x,h.x,this.tension),Io.initCatmullRom(l.y,u.y,f.y,h.y,this.tension),Po.initCatmullRom(l.z,u.z,f.z,h.z,this.tension));return n.set(Co.calc(c),Io.calc(c),Po.calc(c)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(i.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let i=this.points[e];t.points.push(i.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(new M().fromArray(i))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function nl(o,t,e,n,i){let r=(n-t)*.5,s=(i-e)*.5,a=o*o,c=o*a;return(2*e-2*n+r+s)*c+(-3*e+3*n-2*r-s)*a+r*o+e}function Wc(o,t){let e=1-o;return e*e*t}function Xc(o,t){return 2*(1-o)*o*t}function qc(o,t){return o*o*t}function Qi(o,t,e,n){return Wc(o,t)+Xc(o,e)+qc(o,n)}function Yc(o,t){let e=1-o;return e*e*e*t}function Zc(o,t){let e=1-o;return 3*e*e*o*t}function Jc(o,t){return 3*(1-o)*o*o*t}function $c(o,t){return o*o*o*t}function tr(o,t,e,n,i){return Yc(o,t)+Zc(o,e)+Jc(o,n)+$c(o,i)}var fr=class extends xe{constructor(t=new D,e=new D,n=new D,i=new D){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new D){let n=e,i=this.v0,r=this.v1,s=this.v2,a=this.v3;return n.set(tr(t,i.x,r.x,s.x,a.x),tr(t,i.y,r.y,s.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Ss=class extends xe{constructor(t=new M,e=new M,n=new M,i=new M){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new M){let n=e,i=this.v0,r=this.v1,s=this.v2,a=this.v3;return n.set(tr(t,i.x,r.x,s.x,a.x),tr(t,i.y,r.y,s.y,a.y),tr(t,i.z,r.z,s.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},dr=class extends xe{constructor(t=new D,e=new D){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new D){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new D){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ts=class extends xe{constructor(t=new M,e=new M){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new M){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new M){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},pr=class extends xe{constructor(t=new D,e=new D,n=new D){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new D){let n=e,i=this.v0,r=this.v1,s=this.v2;return n.set(Qi(t,i.x,r.x,s.x),Qi(t,i.y,r.y,s.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},mr=class extends xe{constructor(t=new M,e=new M,n=new M){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new M){let n=e,i=this.v0,r=this.v1,s=this.v2;return n.set(Qi(t,i.x,r.x,s.x),Qi(t,i.y,r.y,s.y),Qi(t,i.z,r.z,s.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},gr=class extends xe{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new D){let n=e,i=this.points,r=(i.length-1)*t,s=Math.floor(r),a=r-s,c=i[s===0?s:s-1],l=i[s],h=i[s>i.length-2?i.length-1:s+1],u=i[s>i.length-3?i.length-1:s+2];return n.set(nl(a,c.x,l.x,h.x,u.x),nl(a,c.y,l.y,h.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(i.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let i=this.points[e];t.points.push(i.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(new D().fromArray(i))}return this}},ws=Object.freeze({__proto__:null,ArcCurve:bs,CatmullRomCurve3:Ai,CubicBezierCurve:fr,CubicBezierCurve3:Ss,EllipseCurve:wi,LineCurve:dr,LineCurve3:Ts,QuadraticBezierCurve:pr,QuadraticBezierCurve3:mr,SplineCurve:gr}),As=class extends xe{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new ws[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),i=this.getCurveLengths(),r=0;for(;r<i.length;){if(i[r]>=n){let s=i[r]-n,a=this.curves[r],c=a.getLength(),l=c===0?0:1-s/c;return a.getPointAt(l,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,i=this.curves.length;n<i;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let i=0,r=this.curves;i<r.length;i++){let s=r[i],a=s.isEllipseCurve?t*2:s.isLineCurve||s.isLineCurve3?1:s.isSplineCurve?t*s.points.length:t,c=s.getPoints(a);for(let l=0;l<c.length;l++){let h=c[l];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let i=t.curves[e];this.curves.push(i.clone())}return this.autoClose=t.autoClose,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let i=this.curves[e];t.curves.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let i=t.curves[e];this.curves.push(new ws[i.type]().fromJSON(i))}return this}},Vn=class extends As{constructor(t){super(),this.type="Path",this.currentPoint=new D,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new dr(this.currentPoint.clone(),new D(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,i){let r=new pr(this.currentPoint.clone(),new D(t,e),new D(n,i));return this.curves.push(r),this.currentPoint.set(n,i),this}bezierCurveTo(t,e,n,i,r,s){let a=new fr(this.currentPoint.clone(),new D(t,e),new D(n,i),new D(r,s));return this.curves.push(a),this.currentPoint.set(r,s),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new gr(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,i,r,s){let a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(t+a,e+c,n,i,r,s),this}absarc(t,e,n,i,r,s){return this.absellipse(t,e,n,n,i,r,s),this}ellipse(t,e,n,i,r,s,a,c){let l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+l,e+h,n,i,r,s,a,c),this}absellipse(t,e,n,i,r,s,a,c){let l=new wi(t,e,n,i,r,s,a,c);if(this.curves.length>0){let u=l.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(l);let h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},rn=class extends Vn{constructor(t){super(t),this.uuid=Qe(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,i=this.holes.length;n<i;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let i=t.holes[e];this.holes.push(i.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let i=this.holes[e];t.holes.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let i=t.holes[e];this.holes.push(new Vn().fromJSON(i))}return this}};function Kc(o,t,e=2){let n=t&&t.length,i=n?t[0]*e:o.length,r=ml(o,0,i,e,!0),s=[];if(!r||r.next===r.prev)return s;let a,c,l;if(n&&(r=nh(o,t,r,e)),o.length>80*e){a=1/0,c=1/0;let h=-1/0,u=-1/0;for(let f=e;f<i;f+=e){let d=o[f],p=o[f+1];d<a&&(a=d),p<c&&(c=p),d>h&&(h=d),p>u&&(u=p)}l=Math.max(h-a,u-c),l=l!==0?32767/l:0}return xr(r,s,e,a,c,l,0),s}function ml(o,t,e,n,i){let r;if(i===dh(o,t,e,n)>0)for(let s=t;s<e;s+=n)r=il(s/n|0,o[s],o[s+1],r);else for(let s=e-n;s>=t;s-=n)r=il(s/n|0,o[s],o[s+1],r);return r&&Ei(r,r.next)&&(yr(r),r=r.next),r}function Gn(o,t){if(!o)return o;t||(t=o);let e=o,n;do if(n=!1,!e.steiner&&(Ei(e,e.next)||At(e.prev,e,e.next)===0)){if(yr(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function xr(o,t,e,n,i,r,s){if(!o)return;!s&&r&&ah(o,n,i,r);let a=o;for(;o.prev!==o.next;){let c=o.prev,l=o.next;if(r?Qc(o,n,i,r):jc(o)){t.push(c.i,o.i,l.i),yr(o),o=l.next,a=l.next;continue}if(o=l,o===a){s?s===1?(o=th(Gn(o),t),xr(o,t,e,n,i,r,2)):s===2&&eh(o,t,e,n,i,r):xr(Gn(o),t,e,n,i,r,1);break}}}function jc(o){let t=o.prev,e=o,n=o.next;if(At(t,e,n)>=0)return!1;let i=t.x,r=e.x,s=n.x,a=t.y,c=e.y,l=n.y,h=Math.min(i,r,s),u=Math.min(a,c,l),f=Math.max(i,r,s),d=Math.max(a,c,l),p=n.next;for(;p!==t;){if(p.x>=h&&p.x<=f&&p.y>=u&&p.y<=d&&ji(i,a,r,c,s,l,p.x,p.y)&&At(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function Qc(o,t,e,n){let i=o.prev,r=o,s=o.next;if(At(i,r,s)>=0)return!1;let a=i.x,c=r.x,l=s.x,h=i.y,u=r.y,f=s.y,d=Math.min(a,c,l),p=Math.min(h,u,f),m=Math.max(a,c,l),g=Math.max(h,u,f),_=Yo(d,p,t,e,n),v=Yo(m,g,t,e,n),y=o.prevZ,x=o.nextZ;for(;y&&y.z>=_&&x&&x.z<=v;){if(y.x>=d&&y.x<=m&&y.y>=p&&y.y<=g&&y!==i&&y!==s&&ji(a,h,c,u,l,f,y.x,y.y)&&At(y.prev,y,y.next)>=0||(y=y.prevZ,x.x>=d&&x.x<=m&&x.y>=p&&x.y<=g&&x!==i&&x!==s&&ji(a,h,c,u,l,f,x.x,x.y)&&At(x.prev,x,x.next)>=0))return!1;x=x.nextZ}for(;y&&y.z>=_;){if(y.x>=d&&y.x<=m&&y.y>=p&&y.y<=g&&y!==i&&y!==s&&ji(a,h,c,u,l,f,y.x,y.y)&&At(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;x&&x.z<=v;){if(x.x>=d&&x.x<=m&&x.y>=p&&x.y<=g&&x!==i&&x!==s&&ji(a,h,c,u,l,f,x.x,x.y)&&At(x.prev,x,x.next)>=0)return!1;x=x.nextZ}return!0}function th(o,t){let e=o;do{let n=e.prev,i=e.next.next;!Ei(n,i)&&xl(n,e,e.next,i)&&_r(n,i)&&_r(i,n)&&(t.push(n.i,e.i,i.i),yr(e),yr(e.next),e=o=i),e=e.next}while(e!==o);return Gn(e)}function eh(o,t,e,n,i,r){let s=o;do{let a=s.next.next;for(;a!==s.prev;){if(s.i!==a.i&&hh(s,a)){let c=_l(s,a);s=Gn(s,s.next),c=Gn(c,c.next),xr(s,t,e,n,i,r,0),xr(c,t,e,n,i,r,0);return}a=a.next}s=s.next}while(s!==o)}function nh(o,t,e,n){let i=[];for(let r=0,s=t.length;r<s;r++){let a=t[r]*n,c=r<s-1?t[r+1]*n:o.length,l=ml(o,a,c,n,!1);l===l.next&&(l.steiner=!0),i.push(ch(l))}i.sort(ih);for(let r=0;r<i.length;r++)e=rh(i[r],e);return e}function ih(o,t){let e=o.x-t.x;if(e===0&&(e=o.y-t.y,e===0)){let n=(o.next.y-o.y)/(o.next.x-o.x),i=(t.next.y-t.y)/(t.next.x-t.x);e=n-i}return e}function rh(o,t){let e=sh(o,t);if(!e)return t;let n=_l(e,o);return Gn(n,n.next),Gn(e,e.next)}function sh(o,t){let e=t,n=o.x,i=o.y,r=-1/0,s;if(Ei(o,e))return e;do{if(Ei(o,e.next))return e.next;if(i<=e.y&&i>=e.next.y&&e.next.y!==e.y){let u=e.x+(i-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(u<=n&&u>r&&(r=u,s=e.x<e.next.x?e:e.next,u===n))return s}e=e.next}while(e!==t);if(!s)return null;let a=s,c=s.x,l=s.y,h=1/0;e=s;do{if(n>=e.x&&e.x>=c&&n!==e.x&&gl(i<l?n:r,i,c,l,i<l?r:n,i,e.x,e.y)){let u=Math.abs(i-e.y)/(n-e.x);_r(e,o)&&(u<h||u===h&&(e.x>s.x||e.x===s.x&&oh(s,e)))&&(s=e,h=u)}e=e.next}while(e!==a);return s}function oh(o,t){return At(o.prev,o,t.prev)<0&&At(t.next,o,o.next)<0}function ah(o,t,e,n){let i=o;do i.z===0&&(i.z=Yo(i.x,i.y,t,e,n)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==o);i.prevZ.nextZ=null,i.prevZ=null,lh(i)}function lh(o){let t,e=1;do{let n=o,i;o=null;let r=null;for(t=0;n;){t++;let s=n,a=0;for(let l=0;l<e&&(a++,s=s.nextZ,!!s);l++);let c=e;for(;a>0||c>0&&s;)a!==0&&(c===0||!s||n.z<=s.z)?(i=n,n=n.nextZ,a--):(i=s,s=s.nextZ,c--),r?r.nextZ=i:o=i,i.prevZ=r,r=i;n=s}r.nextZ=null,e*=2}while(t>1);return o}function Yo(o,t,e,n,i){return o=(o-e)*i|0,t=(t-n)*i|0,o=(o|o<<8)&16711935,o=(o|o<<4)&252645135,o=(o|o<<2)&858993459,o=(o|o<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,o|t<<1}function ch(o){let t=o,e=o;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==o);return e}function gl(o,t,e,n,i,r,s,a){return(i-s)*(t-a)>=(o-s)*(r-a)&&(o-s)*(n-a)>=(e-s)*(t-a)&&(e-s)*(r-a)>=(i-s)*(n-a)}function ji(o,t,e,n,i,r,s,a){return!(o===s&&t===a)&&gl(o,t,e,n,i,r,s,a)}function hh(o,t){return o.next.i!==t.i&&o.prev.i!==t.i&&!uh(o,t)&&(_r(o,t)&&_r(t,o)&&fh(o,t)&&(At(o.prev,o,t.prev)||At(o,t.prev,t))||Ei(o,t)&&At(o.prev,o,o.next)>0&&At(t.prev,t,t.next)>0)}function At(o,t,e){return(t.y-o.y)*(e.x-t.x)-(t.x-o.x)*(e.y-t.y)}function Ei(o,t){return o.x===t.x&&o.y===t.y}function xl(o,t,e,n){let i=cs(At(o,t,e)),r=cs(At(o,t,n)),s=cs(At(e,n,o)),a=cs(At(e,n,t));return!!(i!==r&&s!==a||i===0&&ls(o,e,t)||r===0&&ls(o,n,t)||s===0&&ls(e,o,n)||a===0&&ls(e,t,n))}function ls(o,t,e){return t.x<=Math.max(o.x,e.x)&&t.x>=Math.min(o.x,e.x)&&t.y<=Math.max(o.y,e.y)&&t.y>=Math.min(o.y,e.y)}function cs(o){return o>0?1:o<0?-1:0}function uh(o,t){let e=o;do{if(e.i!==o.i&&e.next.i!==o.i&&e.i!==t.i&&e.next.i!==t.i&&xl(e,e.next,o,t))return!0;e=e.next}while(e!==o);return!1}function _r(o,t){return At(o.prev,o,o.next)<0?At(o,t,o.next)>=0&&At(o,o.prev,t)>=0:At(o,t,o.prev)<0||At(o,o.next,t)<0}function fh(o,t){let e=o,n=!1,i=(o.x+t.x)/2,r=(o.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&i<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==o);return n}function _l(o,t){let e=Zo(o.i,o.x,o.y),n=Zo(t.i,t.x,t.y),i=o.next,r=t.prev;return o.next=t,t.prev=o,e.next=i,i.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function il(o,t,e,n){let i=Zo(o,t,e);return n?(i.next=n.next,i.prev=n,n.next.prev=i,n.next=i):(i.prev=i,i.next=i),i}function yr(o){o.next.prev=o.prev,o.prev.next=o.next,o.prevZ&&(o.prevZ.nextZ=o.nextZ),o.nextZ&&(o.nextZ.prevZ=o.prevZ)}function Zo(o,t,e){return{i:o,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function dh(o,t,e,n){let i=0;for(let r=t,s=e-n;r<e;r+=n)i+=(o[s]-o[r])*(o[r+1]+o[s+1]),s=r;return i}var Jo=class{static triangulate(t,e,n=2){return Kc(t,e,n)}},Be=class o{static area(t){let e=t.length,n=0;for(let i=e-1,r=0;r<e;i=r++)n+=t[i].x*t[r].y-t[r].x*t[i].y;return n*.5}static isClockWise(t){return o.area(t)<0}static triangulateShape(t,e){let n=[],i=[],r=[];rl(t),sl(n,t);let s=t.length;e.forEach(rl);for(let c=0;c<e.length;c++)i.push(s),s+=e[c].length,sl(n,e[c]);let a=Jo.triangulate(n,i);for(let c=0;c<a.length;c+=3)r.push(a.slice(c,c+3));return r}};function rl(o){let t=o.length;t>2&&o[t-1].equals(o[0])&&o.pop()}function sl(o,t){for(let e=0;e<t.length;e++)o.push(t[e].x),o.push(t[e].y)}var Hn=class o extends ot{constructor(t=new rn([new D(.5,.5),new D(-.5,.5),new D(-.5,-.5),new D(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,i=[],r=[];for(let a=0,c=t.length;a<c;a++){let l=t[a];s(l)}this.setAttribute("position",new q(i,3)),this.setAttribute("uv",new q(r,2)),this.computeVertexNormals();function s(a){let c=[],l=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,u=e.depth!==void 0?e.depth:1,f=e.bevelEnabled!==void 0?e.bevelEnabled:!0,d=e.bevelThickness!==void 0?e.bevelThickness:.2,p=e.bevelSize!==void 0?e.bevelSize:d-.1,m=e.bevelOffset!==void 0?e.bevelOffset:0,g=e.bevelSegments!==void 0?e.bevelSegments:3,_=e.extrudePath,v=e.UVGenerator!==void 0?e.UVGenerator:ph,y,x=!1,b,E,P,C;_&&(y=_.getSpacedPoints(h),x=!0,f=!1,b=_.computeFrenetFrames(h,!1),E=new M,P=new M,C=new M),f||(g=0,d=0,p=0,m=0);let z=a.extractPoints(l),V=z.shape,Z=z.holes;if(!Be.isClockWise(V)){V=V.reverse();for(let U=0,O=Z.length;U<O;U++){let B=Z[U];Be.isClockWise(B)&&(Z[U]=B.reverse())}}function rt(U){let B=10000000000000001e-36,H=U[0];for(let G=1;G<=U.length;G++){let st=G%U.length,Q=U[st],bt=Q.x-H.x,wt=Q.y-H.y,kt=bt*bt+wt*wt,fe=Math.max(Math.abs(Q.x),Math.abs(Q.y),Math.abs(H.x),Math.abs(H.y)),Pn=B*fe*fe;if(kt<=Pn){U.splice(st,1),G--;continue}H=Q}}rt(V),Z.forEach(rt);let xt=Z.length,ht=V;for(let U=0;U<xt;U++){let O=Z[U];V=V.concat(O)}function zt(U,O,B){return O||console.error("THREE.ExtrudeGeometry: vec does not exist"),U.clone().addScaledVector(O,B)}let Yt=V.length;function Ce(U,O,B){let H,G,st,Q=U.x-O.x,bt=U.y-O.y,wt=B.x-U.x,kt=B.y-U.y,fe=Q*Q+bt*bt,Pn=Q*kt-bt*wt;if(Math.abs(Pn)>Number.EPSILON){let de=Math.sqrt(fe),Ia=Math.sqrt(wt*wt+kt*kt),Pa=O.x-bt/de,La=O.y+Q/de,bc=B.x-kt/Ia,Sc=B.y+wt/Ia,Da=((bc-Pa)*kt-(Sc-La)*wt)/(Q*kt-bt*wt);H=Pa+Q*Da-U.x,G=La+bt*Da-U.y;let Ua=H*H+G*G;if(Ua<=2)return new D(H,G);st=Math.sqrt(Ua/2)}else{let de=!1;Q>Number.EPSILON?wt>Number.EPSILON&&(de=!0):Q<-Number.EPSILON?wt<-Number.EPSILON&&(de=!0):Math.sign(bt)===Math.sign(kt)&&(de=!0),de?(H=-bt,G=Q,st=Math.sqrt(fe)):(H=Q,G=bt,st=Math.sqrt(fe/2))}return new D(H/st,G/st)}let Ct=[];for(let U=0,O=ht.length,B=O-1,H=U+1;U<O;U++,B++,H++)B===O&&(B=0),H===O&&(H=0),Ct[U]=Ce(ht[U],ht[B],ht[H]);let Ot=[],It,Ie=Ct.concat();for(let U=0,O=xt;U<O;U++){let B=Z[U];It=[];for(let H=0,G=B.length,st=G-1,Q=H+1;H<G;H++,st++,Q++)st===G&&(st=0),Q===G&&(Q=0),It[H]=Ce(B[H],B[st],B[Q]);Ot.push(It),Ie=Ie.concat(It)}let be;if(g===0)be=Be.triangulateShape(ht,Z);else{let U=[],O=[];for(let B=0;B<g;B++){let H=B/g,G=d*Math.cos(H*Math.PI/2),st=p*Math.sin(H*Math.PI/2)+m;for(let Q=0,bt=ht.length;Q<bt;Q++){let wt=zt(ht[Q],Ct[Q],st);We(wt.x,wt.y,-G),H===0&&U.push(wt)}for(let Q=0,bt=xt;Q<bt;Q++){let wt=Z[Q];It=Ot[Q];let kt=[];for(let fe=0,Pn=wt.length;fe<Pn;fe++){let de=zt(wt[fe],It[fe],st);We(de.x,de.y,-G),H===0&&kt.push(de)}H===0&&O.push(kt)}}be=Be.triangulateShape(U,O)}let ni=be.length,Hi=p+m;for(let U=0;U<Yt;U++){let O=f?zt(V[U],Ie[U],Hi):V[U];x?(P.copy(b.normals[0]).multiplyScalar(O.x),E.copy(b.binormals[0]).multiplyScalar(O.y),C.copy(y[0]).add(P).add(E),We(C.x,C.y,C.z)):We(O.x,O.y,0)}for(let U=1;U<=h;U++)for(let O=0;O<Yt;O++){let B=f?zt(V[O],Ie[O],Hi):V[O];x?(P.copy(b.normals[U]).multiplyScalar(B.x),E.copy(b.binormals[U]).multiplyScalar(B.y),C.copy(y[U]).add(P).add(E),We(C.x,C.y,C.z)):We(B.x,B.y,u/h*U)}for(let U=g-1;U>=0;U--){let O=U/g,B=d*Math.cos(O*Math.PI/2),H=p*Math.sin(O*Math.PI/2)+m;for(let G=0,st=ht.length;G<st;G++){let Q=zt(ht[G],Ct[G],H);We(Q.x,Q.y,u+B)}for(let G=0,st=Z.length;G<st;G++){let Q=Z[G];It=Ot[G];for(let bt=0,wt=Q.length;bt<wt;bt++){let kt=zt(Q[bt],It[bt],H);x?We(kt.x,kt.y+y[h-1].y,y[h-1].x+B):We(kt.x,kt.y,u+B)}}}yc(),vc();function yc(){let U=i.length/3;if(f){let O=0,B=Yt*O;for(let H=0;H<ni;H++){let G=be[H];zr(G[2]+B,G[1]+B,G[0]+B)}O=h+g*2,B=Yt*O;for(let H=0;H<ni;H++){let G=be[H];zr(G[0]+B,G[1]+B,G[2]+B)}}else{for(let O=0;O<ni;O++){let B=be[O];zr(B[2],B[1],B[0])}for(let O=0;O<ni;O++){let B=be[O];zr(B[0]+Yt*h,B[1]+Yt*h,B[2]+Yt*h)}}n.addGroup(U,i.length/3-U,0)}function vc(){let U=i.length/3,O=0;Ca(ht,O),O+=ht.length;for(let B=0,H=Z.length;B<H;B++){let G=Z[B];Ca(G,O),O+=G.length}n.addGroup(U,i.length/3-U,1)}function Ca(U,O){let B=U.length;for(;--B>=0;){let H=B,G=B-1;G<0&&(G=U.length-1);for(let st=0,Q=h+g*2;st<Q;st++){let bt=Yt*st,wt=Yt*(st+1),kt=O+H+bt,fe=O+G+bt,Pn=O+G+wt,de=O+H+wt;Mc(kt,fe,Pn,de)}}}function We(U,O,B){c.push(U),c.push(O),c.push(B)}function zr(U,O,B){Xe(U),Xe(O),Xe(B);let H=i.length/3,G=v.generateTopUV(n,i,H-3,H-2,H-1);qe(G[0]),qe(G[1]),qe(G[2])}function Mc(U,O,B,H){Xe(U),Xe(O),Xe(H),Xe(O),Xe(B),Xe(H);let G=i.length/3,st=v.generateSideWallUV(n,i,G-6,G-3,G-2,G-1);qe(st[0]),qe(st[1]),qe(st[3]),qe(st[1]),qe(st[2]),qe(st[3])}function Xe(U){i.push(c[U*3+0]),i.push(c[U*3+1]),i.push(c[U*3+2])}function qe(U){r.push(U.x),r.push(U.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return mh(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,s=t.shapes.length;r<s;r++){let a=e[t.shapes[r]];n.push(a)}let i=t.options.extrudePath;return i!==void 0&&(t.options.extrudePath=new ws[i.type]().fromJSON(i)),new o(n,t.options)}},ph={generateTopUV:function(o,t,e,n,i){let r=t[e*3],s=t[e*3+1],a=t[n*3],c=t[n*3+1],l=t[i*3],h=t[i*3+1];return[new D(r,s),new D(a,c),new D(l,h)]},generateSideWallUV:function(o,t,e,n,i,r){let s=t[e*3],a=t[e*3+1],c=t[e*3+2],l=t[n*3],h=t[n*3+1],u=t[n*3+2],f=t[i*3],d=t[i*3+1],p=t[i*3+2],m=t[r*3],g=t[r*3+1],_=t[r*3+2];return Math.abs(a-h)<Math.abs(s-l)?[new D(s,1-c),new D(l,1-u),new D(f,1-p),new D(m,1-_)]:[new D(a,1-c),new D(h,1-u),new D(d,1-p),new D(g,1-_)]}};function mh(o,t,e){if(e.shapes=[],Array.isArray(o))for(let n=0,i=o.length;n<i;n++){let r=o[n];e.shapes.push(r.uuid)}else e.shapes.push(o.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var vr=class o extends ot{constructor(t=[new D(0,-.5),new D(.5,0),new D(0,.5)],e=12,n=0,i=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:i},e=Math.floor(e),i=tt(i,0,Math.PI*2);let r=[],s=[],a=[],c=[],l=[],h=1/e,u=new M,f=new D,d=new M,p=new M,m=new M,g=0,_=0;for(let v=0;v<=t.length-1;v++)switch(v){case 0:g=t[v+1].x-t[v].x,_=t[v+1].y-t[v].y,d.x=_*1,d.y=-g,d.z=_*0,m.copy(d),d.normalize(),c.push(d.x,d.y,d.z);break;case t.length-1:c.push(m.x,m.y,m.z);break;default:g=t[v+1].x-t[v].x,_=t[v+1].y-t[v].y,d.x=_*1,d.y=-g,d.z=_*0,p.copy(d),d.x+=m.x,d.y+=m.y,d.z+=m.z,d.normalize(),c.push(d.x,d.y,d.z),m.copy(p)}for(let v=0;v<=e;v++){let y=n+v*h*i,x=Math.sin(y),b=Math.cos(y);for(let E=0;E<=t.length-1;E++){u.x=t[E].x*x,u.y=t[E].y,u.z=t[E].x*b,s.push(u.x,u.y,u.z),f.x=v/e,f.y=E/(t.length-1),a.push(f.x,f.y);let P=c[3*E+0]*x,C=c[3*E+1],z=c[3*E+0]*b;l.push(P,C,z)}}for(let v=0;v<e;v++)for(let y=0;y<t.length-1;y++){let x=y+v*t.length,b=x,E=x+t.length,P=x+t.length+1,C=x+1;r.push(b,E,C),r.push(P,C,E)}this.setIndex(r),this.setAttribute("position",new q(s,3)),this.setAttribute("uv",new q(a,2)),this.setAttribute("normal",new q(l,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new o(t.points,t.segments,t.phiStart,t.phiLength)}};var Ue=class o extends ot{constructor(t=1,e=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:i};let r=t/2,s=e/2,a=Math.floor(n),c=Math.floor(i),l=a+1,h=c+1,u=t/a,f=e/c,d=[],p=[],m=[],g=[];for(let _=0;_<h;_++){let v=_*f-s;for(let y=0;y<l;y++){let x=y*u-r;p.push(x,-v,0),m.push(0,0,1),g.push(y/a),g.push(1-_/c)}}for(let _=0;_<c;_++)for(let v=0;v<a;v++){let y=v+l*_,x=v+l*(_+1),b=v+1+l*(_+1),E=v+1+l*_;d.push(y,x,E),d.push(x,b,E)}this.setIndex(d),this.setAttribute("position",new q(p,3)),this.setAttribute("normal",new q(m,3)),this.setAttribute("uv",new q(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new o(t.width,t.height,t.widthSegments,t.heightSegments)}};var Mr=class o extends ot{constructor(t=new rn([new D(0,.5),new D(-.5,-.5),new D(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};let n=[],i=[],r=[],s=[],a=0,c=0;if(Array.isArray(t)===!1)l(t);else for(let h=0;h<t.length;h++)l(t[h]),this.addGroup(a,c,h),a+=c,c=0;this.setIndex(n),this.setAttribute("position",new q(i,3)),this.setAttribute("normal",new q(r,3)),this.setAttribute("uv",new q(s,2));function l(h){let u=i.length/3,f=h.extractPoints(e),d=f.shape,p=f.holes;Be.isClockWise(d)===!1&&(d=d.reverse());for(let g=0,_=p.length;g<_;g++){let v=p[g];Be.isClockWise(v)===!0&&(p[g]=v.reverse())}let m=Be.triangulateShape(d,p);for(let g=0,_=p.length;g<_;g++){let v=p[g];d=d.concat(v)}for(let g=0,_=d.length;g<_;g++){let v=d[g];i.push(v.x,v.y,0),r.push(0,0,1),s.push(v.x,v.y)}for(let g=0,_=m.length;g<_;g++){let v=m[g],y=v[0]+u,x=v[1]+u,b=v[2]+u;n.push(y,x,b),c+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes;return gh(e,t)}static fromJSON(t,e){let n=[];for(let i=0,r=t.shapes.length;i<r;i++){let s=e[t.shapes[i]];n.push(s)}return new o(n,t.curveSegments)}};function gh(o,t){if(t.shapes=[],Array.isArray(o))for(let e=0,n=o.length;e<n;e++){let i=o[e];t.shapes.push(i.uuid)}else t.shapes.push(o.uuid);return t}var Wt=class o extends ot{constructor(t=1,e=32,n=16,i=0,r=Math.PI*2,s=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:i,phiLength:r,thetaStart:s,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let c=Math.min(s+a,Math.PI),l=0,h=[],u=new M,f=new M,d=[],p=[],m=[],g=[];for(let _=0;_<=n;_++){let v=[],y=_/n,x=0;_===0&&s===0?x=.5/e:_===n&&c===Math.PI&&(x=-.5/e);for(let b=0;b<=e;b++){let E=b/e;u.x=-t*Math.cos(i+E*r)*Math.sin(s+y*a),u.y=t*Math.cos(s+y*a),u.z=t*Math.sin(i+E*r)*Math.sin(s+y*a),p.push(u.x,u.y,u.z),f.copy(u).normalize(),m.push(f.x,f.y,f.z),g.push(E+x,1-y),v.push(l++)}h.push(v)}for(let _=0;_<n;_++)for(let v=0;v<e;v++){let y=h[_][v+1],x=h[_][v],b=h[_+1][v],E=h[_+1][v+1];(_!==0||s>0)&&d.push(y,x,E),(_!==n-1||c<Math.PI)&&d.push(x,b,E)}this.setIndex(d),this.setAttribute("position",new q(p,3)),this.setAttribute("normal",new q(m,3)),this.setAttribute("uv",new q(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new o(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Wn=class o extends ot{constructor(t=1,e=.4,n=12,i=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:i,arc:r},n=Math.floor(n),i=Math.floor(i);let s=[],a=[],c=[],l=[],h=new M,u=new M,f=new M;for(let d=0;d<=n;d++)for(let p=0;p<=i;p++){let m=p/i*r,g=d/n*Math.PI*2;u.x=(t+e*Math.cos(g))*Math.cos(m),u.y=(t+e*Math.cos(g))*Math.sin(m),u.z=e*Math.sin(g),a.push(u.x,u.y,u.z),h.x=t*Math.cos(m),h.y=t*Math.sin(m),f.subVectors(u,h).normalize(),c.push(f.x,f.y,f.z),l.push(p/i),l.push(d/n)}for(let d=1;d<=n;d++)for(let p=1;p<=i;p++){let m=(i+1)*d+p-1,g=(i+1)*(d-1)+p-1,_=(i+1)*(d-1)+p,v=(i+1)*d+p;s.push(m,g,v),s.push(g,_,v)}this.setIndex(s),this.setAttribute("position",new q(a,3)),this.setAttribute("normal",new q(c,3)),this.setAttribute("uv",new q(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new o(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}};var br=class o extends ot{constructor(t=new mr(new M(-1,-1,0),new M(-1,1,0),new M(1,1,0)),e=64,n=1,i=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:i,closed:r};let s=t.computeFrenetFrames(e,r);this.tangents=s.tangents,this.normals=s.normals,this.binormals=s.binormals;let a=new M,c=new M,l=new D,h=new M,u=[],f=[],d=[],p=[];m(),this.setIndex(p),this.setAttribute("position",new q(u,3)),this.setAttribute("normal",new q(f,3)),this.setAttribute("uv",new q(d,2));function m(){for(let y=0;y<e;y++)g(y);g(r===!1?e:0),v(),_()}function g(y){h=t.getPointAt(y/e,h);let x=s.normals[y],b=s.binormals[y];for(let E=0;E<=i;E++){let P=E/i*Math.PI*2,C=Math.sin(P),z=-Math.cos(P);c.x=z*x.x+C*b.x,c.y=z*x.y+C*b.y,c.z=z*x.z+C*b.z,c.normalize(),f.push(c.x,c.y,c.z),a.x=h.x+n*c.x,a.y=h.y+n*c.y,a.z=h.z+n*c.z,u.push(a.x,a.y,a.z)}}function _(){for(let y=1;y<=e;y++)for(let x=1;x<=i;x++){let b=(i+1)*(y-1)+(x-1),E=(i+1)*y+(x-1),P=(i+1)*y+x,C=(i+1)*(y-1)+x;p.push(b,E,C),p.push(E,P,C)}}function v(){for(let y=0;y<=e;y++)for(let x=0;x<=i;x++)l.x=y/e,l.y=x/i,d.push(l.x,l.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new o(new ws[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};var Sr=class extends xn{constructor(t){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new yt(16777215),this.specular=new yt(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new yt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ul,this.normalScale=new D(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new nn,this.combine=sa,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.specular.copy(t.specular),this.shininess=t.shininess,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};function hs(o,t){return!o||o.constructor===t?o:typeof t.BYTES_PER_ELEMENT=="number"?new t(o):Array.prototype.slice.call(o)}function xh(o){return ArrayBuffer.isView(o)&&!(o instanceof DataView)}var Xn=class{constructor(t,e,n,i){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,i=e[n],r=e[n-1];n:{t:{let s;e:{i:if(!(t<i)){for(let a=n+2;;){if(i===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=i,i=e[++n],t<i)break t}s=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(i=r,r=e[--n-1],t>=r)break t}s=n,n=0;break e}break n}for(;n<s;){let a=n+s>>>1;t<e[a]?s=a:n=a+1}if(i=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,i)}return this.interpolate_(n,r,t,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=t*i;for(let s=0;s!==i;++s)e[s]=n[r+s];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Es=class extends Xn{constructor(t,e,n,i){super(t,e,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Fo,endingEnd:Fo}}intervalChanged_(t,e,n){let i=this.parameterPositions,r=t-2,s=t+1,a=i[r],c=i[s];if(a===void 0)switch(this.getSettings_().endingStart){case Oo:r=t,a=2*e-n;break;case Bo:r=i.length-2,a=e+i[r]-i[r+1];break;default:r=t,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case Oo:s=t,c=2*n-e;break;case Bo:s=1,c=n+i[1]-i[0];break;default:s=t-1,c=e}let l=(n-e)*.5,h=this.valueSize;this._weightPrev=l/(e-a),this._weightNext=l/(c-n),this._offsetPrev=r*h,this._offsetNext=s*h}interpolate_(t,e,n,i){let r=this.resultBuffer,s=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,d=this._weightNext,p=(n-e)/(i-e),m=p*p,g=m*p,_=-f*g+2*f*m-f*p,v=(1+f)*g+(-1.5-2*f)*m+(-.5+f)*p+1,y=(-1-d)*g+(1.5+d)*m+.5*p,x=d*g-d*m;for(let b=0;b!==a;++b)r[b]=_*s[h+b]+v*s[l+b]+y*s[c+b]+x*s[u+b];return r}},Rs=class extends Xn{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let r=this.resultBuffer,s=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,h=(n-e)/(i-e),u=1-h;for(let f=0;f!==a;++f)r[f]=s[l+f]*u+s[c+f]*h;return r}},Cs=class extends Xn{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t){return this.copySampleValue_(t-1)}},_e=class{constructor(t,e,n,i){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=hs(e,this.TimeBufferType),this.values=hs(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:hs(t.times,Array),values:hs(t.values,Array)};let i=t.getInterpolation();i!==t.DefaultInterpolation&&(n.interpolation=i)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Cs(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Rs(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Es(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case rr:e=this.InterpolantFactoryMethodDiscrete;break;case ps:e=this.InterpolantFactoryMethodLinear;break;case us:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return rr;case this.InterpolantFactoryMethodLinear:return ps;case this.InterpolantFactoryMethodSmooth:return us}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]*=t}return this}trim(t,e){let n=this.times,i=n.length,r=0,s=i-1;for(;r!==i&&n[r]<t;)++r;for(;s!==-1&&n[s]>e;)--s;if(++s,r!==0||s!==i){r>=s&&(s=Math.max(s,1),r=s-1);let a=this.getValueSize();this.times=n.slice(r,s),this.values=this.values.slice(r*a,s*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,i=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let s=null;for(let a=0;a!==r;a++){let c=n[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),t=!1;break}if(s!==null&&s>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,s),t=!1;break}s=c}if(i!==void 0&&xh(i))for(let a=0,c=i.length;a!==c;++a){let l=i[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===us,r=t.length-1,s=1;for(let a=1;a<r;++a){let c=!1,l=t[a],h=t[a+1];if(l!==h&&(a!==1||l!==t[0]))if(i)c=!0;else{let u=a*n,f=u-n,d=u+n;for(let p=0;p!==n;++p){let m=e[u+p];if(m!==e[f+p]||m!==e[d+p]){c=!0;break}}}if(c){if(a!==s){t[s]=t[a];let u=a*n,f=s*n;for(let d=0;d!==n;++d)e[f+d]=e[u+d]}++s}}if(r>0){t[s]=t[r];for(let a=r*n,c=s*n,l=0;l!==n;++l)e[c+l]=e[a+l];++s}return s!==t.length?(this.times=t.slice(0,s),this.values=e.slice(0,s*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,i=new n(this.name,t,e);return i.createInterpolant=this.createInterpolant,i}};_e.prototype.ValueTypeName="";_e.prototype.TimeBufferType=Float32Array;_e.prototype.ValueBufferType=Float32Array;_e.prototype.DefaultInterpolation=ps;var yn=class extends _e{constructor(t,e,n){super(t,e,n)}};yn.prototype.ValueTypeName="bool";yn.prototype.ValueBufferType=Array;yn.prototype.DefaultInterpolation=rr;yn.prototype.InterpolantFactoryMethodLinear=void 0;yn.prototype.InterpolantFactoryMethodSmooth=void 0;var Is=class extends _e{constructor(t,e,n,i){super(t,e,n,i)}};Is.prototype.ValueTypeName="color";var Ps=class extends _e{constructor(t,e,n,i){super(t,e,n,i)}};Ps.prototype.ValueTypeName="number";var Ls=class extends Xn{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let r=this.resultBuffer,s=this.sampleValues,a=this.valueSize,c=(n-e)/(i-e),l=t*a;for(let h=l+a;l!==h;l+=4)en.slerpFlat(r,0,s,l-a,s,l,c);return r}},Tr=class extends _e{constructor(t,e,n,i){super(t,e,n,i)}InterpolantFactoryMethodLinear(t){return new Ls(this.times,this.values,this.getValueSize(),t)}};Tr.prototype.ValueTypeName="quaternion";Tr.prototype.InterpolantFactoryMethodSmooth=void 0;var vn=class extends _e{constructor(t,e,n){super(t,e,n)}};vn.prototype.ValueTypeName="string";vn.prototype.ValueBufferType=Array;vn.prototype.DefaultInterpolation=rr;vn.prototype.InterpolantFactoryMethodLinear=void 0;vn.prototype.InterpolantFactoryMethodSmooth=void 0;var Ds=class extends _e{constructor(t,e,n,i){super(t,e,n,i)}};Ds.prototype.ValueTypeName="vector";var Us=class{constructor(t,e,n){let i=this,r=!1,s=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.abortController=new AbortController,this.itemStart=function(h){a++,r===!1&&i.onStart!==void 0&&i.onStart(h,s,a),r=!0},this.itemEnd=function(h){s++,i.onProgress!==void 0&&i.onProgress(h,s,a),s===a&&(r=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(h){i.onError!==void 0&&i.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,u){return l.push(h,u),this},this.removeHandler=function(h){let u=l.indexOf(h);return u!==-1&&l.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=l.length;u<f;u+=2){let d=l[u],p=l[u+1];if(d.global&&(d.lastIndex=0),d.test(h))return p}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},yl=new Us,Ns=class{constructor(t){this.manager=t!==void 0?t:yl,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(i,r){n.load(t,i,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}};Ns.DEFAULT_MATERIAL_NAME="__DEFAULT";var ha="\\[\\]\\.:\\/",_h=new RegExp("["+ha+"]","g"),ua="[^"+ha+"]",yh="[^"+ha.replace("\\.","")+"]",vh=/((?:WC+[\/:])*)/.source.replace("WC",ua),Mh=/(WCOD+)?/.source.replace("WCOD",yh),bh=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",ua),Sh=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",ua),Th=new RegExp("^"+vh+Mh+bh+Sh+"$"),wh=["material","materials","bones","map"],$o=class{constructor(t,e,n){let i=n||vt.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,i)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,r=n.length;i!==r;++i)n[i].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},vt=class o{constructor(t,e,n){this.path=e,this.parsedPath=n||o.parseTrackName(e),this.node=o.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new o.Composite(t,e,n):new o(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(_h,"")}static parseTrackName(t){let e=Th.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let r=n.nodeName.substring(i+1);wh.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let s=0;s<r.length;s++){let a=r[s];if(a.name===e||a.uuid===e)return a;let c=n(a.children);if(c)return c}return null},i=n(t.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)t[e++]=n[i]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,i=e.propertyName,r=e.propertyIndex;if(t||(t=o.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===l){l=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(l!==void 0){if(t[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}let s=t[i];if(s===void 0){let l=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+i+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(i==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=s,this.propertyIndex=r}else s.fromArray!==void 0&&s.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=s):Array.isArray(s)?(c=this.BindingType.EntireArray,this.resolvedProperty=s):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};vt.Composite=$o;vt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};vt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};vt.prototype.GetterByBindingType=[vt.prototype._getValue_direct,vt.prototype._getValue_array,vt.prototype._getValue_arrayElement,vt.prototype._getValue_toArray];vt.prototype.SetterByBindingTypeAndVersioning=[[vt.prototype._setValue_direct,vt.prototype._setValue_direct_setNeedsUpdate,vt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[vt.prototype._setValue_array,vt.prototype._setValue_array_setNeedsUpdate,vt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[vt.prototype._setValue_arrayElement,vt.prototype._setValue_arrayElement_setNeedsUpdate,vt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[vt.prototype._setValue_fromArray,vt.prototype._setValue_fromArray_setNeedsUpdate,vt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var wp=new Float32Array(1);typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */var Lh=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Dh=`#ifdef USE_ALPHAHASH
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
#endif`,Uh=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Nh=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Fh=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Oh=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Bh=`#ifdef USE_AOMAP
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
#endif`,zh=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,kh=`#ifdef USE_BATCHING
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
#endif`,Vh=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Gh=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Hh=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Wh=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Xh=`#ifdef USE_IRIDESCENCE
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
#endif`,qh=`#ifdef USE_BUMPMAP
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
#endif`,Yh=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Zh=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Jh=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,$h=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Kh=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,jh=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Qh=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,tu=`#if defined( USE_COLOR_ALPHA )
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
#endif`,eu=`#define PI 3.141592653589793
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
} // validated`,nu=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,iu=`vec3 transformedNormal = objectNormal;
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
#endif`,ru=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,su=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,ou=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,au=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,lu="gl_FragColor = linearToOutputTexel( gl_FragColor );",cu=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,hu=`#ifdef USE_ENVMAP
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
#endif`,uu=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,fu=`#ifdef USE_ENVMAP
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
#endif`,du=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,pu=`#ifdef USE_ENVMAP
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
#endif`,mu=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,gu=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,xu=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,_u=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,yu=`#ifdef USE_GRADIENTMAP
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
}`,vu=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Mu=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,bu=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Su=`uniform bool receiveShadow;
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
#endif`,Tu=`#ifdef USE_ENVMAP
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
#endif`,wu=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Au=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Eu=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Ru=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Cu=`PhysicalMaterial material;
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
#endif`,Iu=`struct PhysicalMaterial {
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
}`,Pu=`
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
#endif`,Lu=`#if defined( RE_IndirectDiffuse )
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
#endif`,Du=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Uu=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Nu=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Fu=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Ou=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Bu=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,zu=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,ku=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Vu=`#if defined( USE_POINTS_UV )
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
#endif`,Gu=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Hu=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Wu=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Xu=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,qu=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Yu=`#ifdef USE_MORPHTARGETS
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
#endif`,Zu=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Ju=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,$u=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Ku=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,ju=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Qu=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,tf=`#ifdef USE_NORMALMAP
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
#endif`,ef=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,nf=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,rf=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,sf=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,of=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,af=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,lf=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,cf=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,hf=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,uf=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,ff=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,df=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,pf=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,mf=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,gf=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,xf=`float getShadowMask() {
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
}`,_f=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,yf=`#ifdef USE_SKINNING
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
#endif`,vf=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Mf=`#ifdef USE_SKINNING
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
#endif`,bf=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Sf=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Tf=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,wf=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Af=`#ifdef USE_TRANSMISSION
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
#endif`,Ef=`#ifdef USE_TRANSMISSION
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
#endif`,Rf=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Cf=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,If=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Pf=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Lf=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Df=`uniform sampler2D t2D;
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
}`,Uf=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Nf=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Ff=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Of=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Bf=`#include <common>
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
}`,zf=`#if DEPTH_PACKING == 3200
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
}`,kf=`#define DISTANCE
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
}`,Vf=`#define DISTANCE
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
}`,Gf=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Hf=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Wf=`uniform float scale;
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
}`,Xf=`uniform vec3 diffuse;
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
}`,qf=`#include <common>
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
}`,Yf=`uniform vec3 diffuse;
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
}`,Zf=`#define LAMBERT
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
}`,Jf=`#define LAMBERT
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
}`,$f=`#define MATCAP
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
}`,Kf=`#define MATCAP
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
}`,jf=`#define NORMAL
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
}`,Qf=`#define NORMAL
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
}`,td=`#define PHONG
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
}`,ed=`#define PHONG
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
}`,nd=`#define STANDARD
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
}`,id=`#define STANDARD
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
}`,rd=`#define TOON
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
}`,sd=`#define TOON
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
}`,od=`uniform float size;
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
}`,ad=`uniform vec3 diffuse;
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
}`,ld=`#include <common>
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
}`,cd=`uniform vec3 color;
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
}`,hd=`uniform float rotation;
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
}`,ud=`uniform vec3 diffuse;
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
}`,nt={alphahash_fragment:Lh,alphahash_pars_fragment:Dh,alphamap_fragment:Uh,alphamap_pars_fragment:Nh,alphatest_fragment:Fh,alphatest_pars_fragment:Oh,aomap_fragment:Bh,aomap_pars_fragment:zh,batching_pars_vertex:kh,batching_vertex:Vh,begin_vertex:Gh,beginnormal_vertex:Hh,bsdfs:Wh,iridescence_fragment:Xh,bumpmap_pars_fragment:qh,clipping_planes_fragment:Yh,clipping_planes_pars_fragment:Zh,clipping_planes_pars_vertex:Jh,clipping_planes_vertex:$h,color_fragment:Kh,color_pars_fragment:jh,color_pars_vertex:Qh,color_vertex:tu,common:eu,cube_uv_reflection_fragment:nu,defaultnormal_vertex:iu,displacementmap_pars_vertex:ru,displacementmap_vertex:su,emissivemap_fragment:ou,emissivemap_pars_fragment:au,colorspace_fragment:lu,colorspace_pars_fragment:cu,envmap_fragment:hu,envmap_common_pars_fragment:uu,envmap_pars_fragment:fu,envmap_pars_vertex:du,envmap_physical_pars_fragment:Tu,envmap_vertex:pu,fog_vertex:mu,fog_pars_vertex:gu,fog_fragment:xu,fog_pars_fragment:_u,gradientmap_pars_fragment:yu,lightmap_pars_fragment:vu,lights_lambert_fragment:Mu,lights_lambert_pars_fragment:bu,lights_pars_begin:Su,lights_toon_fragment:wu,lights_toon_pars_fragment:Au,lights_phong_fragment:Eu,lights_phong_pars_fragment:Ru,lights_physical_fragment:Cu,lights_physical_pars_fragment:Iu,lights_fragment_begin:Pu,lights_fragment_maps:Lu,lights_fragment_end:Du,logdepthbuf_fragment:Uu,logdepthbuf_pars_fragment:Nu,logdepthbuf_pars_vertex:Fu,logdepthbuf_vertex:Ou,map_fragment:Bu,map_pars_fragment:zu,map_particle_fragment:ku,map_particle_pars_fragment:Vu,metalnessmap_fragment:Gu,metalnessmap_pars_fragment:Hu,morphinstance_vertex:Wu,morphcolor_vertex:Xu,morphnormal_vertex:qu,morphtarget_pars_vertex:Yu,morphtarget_vertex:Zu,normal_fragment_begin:Ju,normal_fragment_maps:$u,normal_pars_fragment:Ku,normal_pars_vertex:ju,normal_vertex:Qu,normalmap_pars_fragment:tf,clearcoat_normal_fragment_begin:ef,clearcoat_normal_fragment_maps:nf,clearcoat_pars_fragment:rf,iridescence_pars_fragment:sf,opaque_fragment:of,packing:af,premultiplied_alpha_fragment:lf,project_vertex:cf,dithering_fragment:hf,dithering_pars_fragment:uf,roughnessmap_fragment:ff,roughnessmap_pars_fragment:df,shadowmap_pars_fragment:pf,shadowmap_pars_vertex:mf,shadowmap_vertex:gf,shadowmask_pars_fragment:xf,skinbase_vertex:_f,skinning_pars_vertex:yf,skinning_vertex:vf,skinnormal_vertex:Mf,specularmap_fragment:bf,specularmap_pars_fragment:Sf,tonemapping_fragment:Tf,tonemapping_pars_fragment:wf,transmission_fragment:Af,transmission_pars_fragment:Ef,uv_pars_fragment:Rf,uv_pars_vertex:Cf,uv_vertex:If,worldpos_vertex:Pf,background_vert:Lf,background_frag:Df,backgroundCube_vert:Uf,backgroundCube_frag:Nf,cube_vert:Ff,cube_frag:Of,depth_vert:Bf,depth_frag:zf,distanceRGBA_vert:kf,distanceRGBA_frag:Vf,equirect_vert:Gf,equirect_frag:Hf,linedashed_vert:Wf,linedashed_frag:Xf,meshbasic_vert:qf,meshbasic_frag:Yf,meshlambert_vert:Zf,meshlambert_frag:Jf,meshmatcap_vert:$f,meshmatcap_frag:Kf,meshnormal_vert:jf,meshnormal_frag:Qf,meshphong_vert:td,meshphong_frag:ed,meshphysical_vert:nd,meshphysical_frag:id,meshtoon_vert:rd,meshtoon_frag:sd,points_vert:od,points_frag:ad,shadow_vert:ld,shadow_frag:cd,sprite_vert:hd,sprite_frag:ud},N={common:{diffuse:{value:new yt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new J},alphaMap:{value:null},alphaMapTransform:{value:new J},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new J}},envmap:{envMap:{value:null},envMapRotation:{value:new J},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new J}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new J}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new J},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new J},normalScale:{value:new D(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new J},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new J}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new J}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new J}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new yt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new yt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new J},alphaTest:{value:0},uvTransform:{value:new J}},sprite:{diffuse:{value:new yt(16777215)},opacity:{value:1},center:{value:new D(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new J},alphaMap:{value:null},alphaMapTransform:{value:new J},alphaTest:{value:0}}},vl={basic:{uniforms:se([N.common,N.specularmap,N.envmap,N.aomap,N.lightmap,N.fog]),vertexShader:nt.meshbasic_vert,fragmentShader:nt.meshbasic_frag},lambert:{uniforms:se([N.common,N.specularmap,N.envmap,N.aomap,N.lightmap,N.emissivemap,N.bumpmap,N.normalmap,N.displacementmap,N.fog,N.lights,{emissive:{value:new yt(0)}}]),vertexShader:nt.meshlambert_vert,fragmentShader:nt.meshlambert_frag},phong:{uniforms:se([N.common,N.specularmap,N.envmap,N.aomap,N.lightmap,N.emissivemap,N.bumpmap,N.normalmap,N.displacementmap,N.fog,N.lights,{emissive:{value:new yt(0)},specular:{value:new yt(1118481)},shininess:{value:30}}]),vertexShader:nt.meshphong_vert,fragmentShader:nt.meshphong_frag},standard:{uniforms:se([N.common,N.envmap,N.aomap,N.lightmap,N.emissivemap,N.bumpmap,N.normalmap,N.displacementmap,N.roughnessmap,N.metalnessmap,N.fog,N.lights,{emissive:{value:new yt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:nt.meshphysical_vert,fragmentShader:nt.meshphysical_frag},toon:{uniforms:se([N.common,N.aomap,N.lightmap,N.emissivemap,N.bumpmap,N.normalmap,N.displacementmap,N.gradientmap,N.fog,N.lights,{emissive:{value:new yt(0)}}]),vertexShader:nt.meshtoon_vert,fragmentShader:nt.meshtoon_frag},matcap:{uniforms:se([N.common,N.bumpmap,N.normalmap,N.displacementmap,N.fog,{matcap:{value:null}}]),vertexShader:nt.meshmatcap_vert,fragmentShader:nt.meshmatcap_frag},points:{uniforms:se([N.points,N.fog]),vertexShader:nt.points_vert,fragmentShader:nt.points_frag},dashed:{uniforms:se([N.common,N.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:nt.linedashed_vert,fragmentShader:nt.linedashed_frag},depth:{uniforms:se([N.common,N.displacementmap]),vertexShader:nt.depth_vert,fragmentShader:nt.depth_frag},normal:{uniforms:se([N.common,N.bumpmap,N.normalmap,N.displacementmap,{opacity:{value:1}}]),vertexShader:nt.meshnormal_vert,fragmentShader:nt.meshnormal_frag},sprite:{uniforms:se([N.sprite,N.fog]),vertexShader:nt.sprite_vert,fragmentShader:nt.sprite_frag},background:{uniforms:{uvTransform:{value:new J},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:nt.background_vert,fragmentShader:nt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new J}},vertexShader:nt.backgroundCube_vert,fragmentShader:nt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:nt.cube_vert,fragmentShader:nt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:nt.equirect_vert,fragmentShader:nt.equirect_frag},distanceRGBA:{uniforms:se([N.common,N.displacementmap,{referencePosition:{value:new M},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:nt.distanceRGBA_vert,fragmentShader:nt.distanceRGBA_frag},shadow:{uniforms:se([N.lights,N.fog,{color:{value:new yt(0)},opacity:{value:1}}]),vertexShader:nt.shadow_vert,fragmentShader:nt.shadow_frag}};vl.physical={uniforms:se([vl.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new J},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new J},clearcoatNormalScale:{value:new D(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new J},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new J},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new J},sheen:{value:0},sheenColor:{value:new yt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new J},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new J},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new J},transmissionSamplerSize:{value:new D},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new J},attenuationDistance:{value:0},attenuationColor:{value:new yt(0)},specularColor:{value:new yt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new J},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new J},anisotropyVector:{value:new D},anisotropyMap:{value:null},anisotropyMapTransform:{value:new J}}]),vertexShader:nt.meshphysical_vert,fragmentShader:nt.meshphysical_frag};var qn=(1+Math.sqrt(5))/2,Ci=1/qn,X1=[new M(-qn,Ci,0),new M(qn,Ci,0),new M(-Ci,0,qn),new M(Ci,0,qn),new M(0,qn,-Ci),new M(0,qn,Ci),new M(-1,1,-1),new M(1,1,-1),new M(-1,1,1),new M(1,1,1)];var q1=new Float32Array(16),Y1=new Float32Array(9),Z1=new Float32Array(4);var J1={[jo]:Qo,[ta]:ia,[ea]:ra,[nr]:na,[Qo]:jo,[ia]:ta,[ra]:ea,[na]:nr};function Ml(o,t){let e=new Float32Array(o.length);for(let n=0;n<t.length;n+=3){let i=t[n]*3,r=t[n+1]*3,s=t[n+2]*3,a=o[s]-o[r],c=o[s+1]-o[r+1],l=o[s+2]-o[r+2],h=o[i]-o[r],u=o[i+1]-o[r+1],f=o[i+2]-o[r+2],d=c*f-l*u,p=l*h-a*f,m=a*u-c*h;for(let g=n;g<n+3;g++){let _=t[g]*3;e[_]+=d,e[_+1]+=p,e[_+2]+=m}}for(let n=0;n<e.length;n+=3){let i=e[n],r=e[n+1],s=e[n+2],a=1/(Math.sqrt(i*i+r*r+s*s)||1);e[n]=i*a,e[n+1]=r*a,e[n+2]=s*a}return e}var{PI:fd,cos:Q1,sin:t_}=Math,e_=2*fd;var{sin:dd,cos:pd,PI:fa}=Math,md=fa*2;function oe(o=161225){let t=o>>>0,e=()=>(t=Math.imul(t,1664525)+1013904223>>>0)/4294967296;return e.state=()=>t,e.skip=n=>{let i=1664525,r=1013904223;for(;n>0;n>>>=1)n&1&&(t=Math.imul(i,t)+r>>>0),r=Math.imul(i+1,r)>>>0,i=Math.imul(i,i)>>>0},e}function Fs(o,t,e,n,i=4,r=.31,s=0){o.beginPath();for(let a=0;a<2*i;a++){let c=fa*a/i+s,l=(a%2?r:1)*n;o.lineTo(t+l*dd(c),e-l*pd(c))}o.closePath()}function sn(o,t,e,n){o.beginPath(),o.arc(t,e,n,0,md)}function Os(o,t,e,n,i,r){o.beginPath(),o.roundRect(t,e,n,i,r)}function bl(o,t,e,n,i,r=1){o.save(),o.translate(t,e),o.scale(n,n),o.strokeStyle=i,o.lineWidth=r,o.lineCap="round";for(let s=0;s<6;s++){o.rotate(fa/3),o.beginPath(),o.moveTo(0,0),o.lineTo(0,-10);for(let a of[-1,1])o.moveTo(0,-5),o.lineTo(a*2.8,-8),o.moveTo(0,-2),o.lineTo(2.1*a,-3.5);o.stroke()}o.restore()}function Bs(o,t,e,n=.16,i=5){o.save(),o.globalAlpha=n;for(let r=0;r<e;r+=i)o.fillStyle="#fff1c7",o.fillRect(0,r,t,1.7),o.fillStyle="#190610",o.fillRect(0,r+2,t,1.5);for(let r=0;r<t;r+=i)o.fillStyle="#fffff7",o.fillRect(r,0,1,e),o.fillStyle="#1d100d",o.fillRect(r+2.5,0,1,e);o.restore()}var p_=oe(2109);function Sl(o,t,e,n){let i=(o+1)*(t+1),r=new Float32Array(i*3),s=new Float32Array(i*2),a=0,c=0;for(let u=0;u<=t;u++)for(let f=0;f<=o;f++){let d=f/o,p=u/t,[m,g,_,v=d,y=p]=e(d,p,f,u);r[a++]=m,r[a++]=g,r[a++]=_,s[c++]=v,s[c++]=y}let l=Ne("grid"+[o,t,n].join(),()=>{let u=i>=65535?Uint32Array:Uint16Array,f=new u(o*t*6),d=0;for(let p=0;p<t;p++)for(let m=0;m<o;m++){let g=p*(o+1)+m,_=g+1,v=g+o+1,y=v+1;f[d++]=g,f[d++]=n?y:_,f[d++]=n?_:y,f[d++]=g,f[d++]=n?v:y,f[d++]=n?y:v}return new _t(f,1)}),h=new ot;return h.setAttribute("position",new _t(r,3)),h.setAttribute("uv",new _t(s,2)),h.setAttribute("normal",new _t(Ml(r,l.array),3)),h.setIndex(l),h}function Mt(o,t,e,n,i,r=!1){return Y(o,Sl(e,n,i,r),t)}function Tl(o,t,e,n){let i=[];e=Math.min(e,o*.4999,t*.4999);for(let r=0;r<4;r++)for(let s=0;s<=n;s++){let a=(r+s/n)*R/2,c=L(a),l=A(a);i.push([(r===1||r===2?-1:1)*(o/2-e)+e*c,(r>1?-1:1)*(t/2-e)+e*l,c,l])}return i}function wl(o,t,e,n,i,r,s=0,a=0,c=0,l=12){let h=Ne("profile"+[e,n,i,l,r].join(),()=>{let u=Tl(e,n,i,l);return Sl(u.length,r.length-1,(f,d,p,m)=>{let[g,_,v,y]=u[p%u.length],[x,b]=r[m];return[g+v*x,_+y*x,b,f*(e+n)*.66,d]},!1)});return Y(o,h,t,s,a,c)}function ae(o,t,e,n,i,r,s,a,c,l=r,h=10,u=8){let f=[];for(let d=0;d<=u;d++)f.push([r*L($*d/u),l*A($*d/u)]);return wl(o,t,e,n,i,f,s,a,c,h)}function at(o,t,e,n,i,r,s,a,c,l,h=12){let u=r*.5,f=s*.5,d=Math.min(.027,u*.48,f*.54);return wl(o,t,e,n,i,[[u-d,-f],[u,-f+d],[u,f-d],[u-.28*d,f-.28*d],[u-d,f],[-u+d,f],[-u+.28*d,f-.28*d],[-u,f-d],[-u,-f+d],[-u+d,-f],[u-d,-f]],a,c,l,h)}function I(o,t,e,n,i,r,s,a,c=.05,l=.012,h=6){let u=Ne("panel"+[e,n,i,c,l,h].join(),()=>gd(e,n,i,c,l,h));return Y(o,u,t,r,s,a)}function gd(o,t,e,n,i,r){n=Math.min(o*.499,t*.499,n);let s=Math.min(i,e*.49,n*.9),a=Tl(o,t,n,r),c=[[-s,-e*.5],[-.29*s,-e*.5+.29*s],[0,-e*.5+s],[0,e*.5-s],[-.29*s,e*.5-.29*s],[-s,e*.5]],l=[],h=[],u=[],f=[];function d(m,g,_,v,y,x){l.push(m,g,_),h.push(v,y,x),u.push(.5+m/o,.5+g/t)}for(let m=0;m<c.length;m++){let[g,_]=c[m],v=[-R/2,-R/4,0,0,R/4,R/2][m];for(let y=0;y<a.length;y++){let[x,b,E,P]=a[y],C=m*a.length+y,z=m*a.length+(y+1)%a.length;if(d(x+E*g,b+P*g,_,E*L(v),P*L(v),A(v)),m){let V=a.length;f.push(C-V,z-V,z,z,C,C-V)}}}for(let m of[-1,1]){let g=l.length/3,_=m===1?a.length*(c.length-1):0;d(0,0,m*e*.5,0,0,m);for(let v=0;v<a.length;v++){let y=_+v,x=_+(v+1)%a.length;m>0?f.push(g,y,x):f.push(g,x,y)}}let p=new ot;return p.setAttribute("position",new q(l,3)),p.setAttribute("normal",new q(h,3)),p.setAttribute("uv",new q(u,2)),p.setIndex(f),p}function Lt(o,t,e,n,i,r,s,a,c=.05,l=.013,h=6){let u=I(o,t,e,n,i,r,s,a,c,l,h);return u.rotation.x=-R/2,u}function W(o,t,e,n,i,r,s=.012,a=10){let c=Y(o,Ne("stud"+[e,s,a].join(),()=>new _n(e*.91,e,s,a)),t,n,i,r);return c.rotation.x=R/2,c}function it(o,t,e,n,i,r,s,a,c=16){let l=Y(o,Ne("ellipsoid"+c,()=>new Wt(1,c,Math.max(5,Math.round(c*.66)))),t,e,n,i);return l.scale.set(r,s,a),l}function et(o,t,e,n,i,r=i,s=10){let a=n.clone().sub(e),c=a.length(),l=Y(o,Ne("rod"+[r,i,c,s].join(),()=>new _n(r,i,c,s)),t);return l.position.lerpVectors(e,n,.5),l.quaternion.setFromUnitVectors(S(0,1,0),a.normalize()),l}function Nt(o,t,e,n=0,i=0,r=0,s=32){return Y(o,new vr(e.map(([a,c])=>new D(a,c)),s),t,n,i,r)}function j(o,t,e,n,i,r,s,a=84,c=8){return Y(o,Ne("torus"+[e,n,c,a].join(),()=>new Wn(e,n,c,a)),t,i,r,s)}function Ft(o,t,e,n,i,r,s,a=8,c=.38){let l=[],h=[],u=[];for(let p=0;p<a*2;p++){let m=p*R/a,g=e*(p%2?c:p%4===2?.69:1);l.push(g*A(m),g*L(m),0),h.push(.5+A(m)*.5,.5+L(m)*.5);let _=(p+1)%(a*2);u.push(2*a,_,p,2*a+1,p,_)}l.push(0,0,n,0,0,-n*.5),h.push(.5,.5,.5,.5);let f=new ot;f.setAttribute("position",new q(l,3)),f.setAttribute("uv",new q(h,2)),f.setIndex(u);let d=Y(o,f.toNonIndexed(),t,i,r,s);return d.geometry.computeVertexNormals(),d}function Al(o,t,e,n,i,r,s,a=.014){for(let c of[-1,1])for(let l of[-1,1])W(o,t,a,i+c*e*.5,r+l*n*.5,s,.01,6)}function xd(o,t,e,n){return St(o,t,(i,r,s)=>{n&&(i.fillStyle=n,i.fillRect(0,0,r,s)),i.textAlign="center",i.textBaseline="middle";for(let[a,c,l,h,u="#ffdb96",f="bold",d="Arial, Microsoft YaHei, sans-serif"]of e)i.fillStyle=u,i.font=f+" "+s*h+"px "+d,i.fillText(a,r*c,s*l,r*.965)})}function ve(o,t,e,n,i,r,s,a=null,c=768,l=!1){let h=[c,Math.max(68,Math.round(c*e/t)),s,a],u=typeof document>"u"&&!a,f=u?new te:xd(...h);u&&(f.userData.letters=h);let d={map:f,alphaTest:a?0:.29,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1};return we(o,l?K(16777215,d):F(16777215,d),t,e,n,i,r)}var da=new Map;function Yn(o,t,e,n,i,r,s=.65,a=1248011){let c=[s,a].join(":");if(!da.has(c)){let l=St(128,128,h=>{let u=h.createRadialGradient(64,64,0,64,64,64);for(let[f,d]of[[0,1],[.27,.91],[.57,.47],[.84,.08],[1,0]])u.addColorStop(f,"rgba(255,255,255,"+d+")");h.fillStyle=u,h.fillRect(0,0,128,128)});da.set(c,K(a,{map:l,transparent:!0,opacity:s,depthWrite:!1}))}return we(o,da.get(c),t,e,n,i,r)}function Ii(o){o.updateWorldMatrix(!0,!0);let t=o.matrixWorld.clone().invert(),e=[];if(o.traverse(u=>{if(!(!u.isSprite||u.material.blending!==re||u.material.rotation)){for(let f=u;f&&f!==o;f=f.parent)if(f.userData.keep)return;e.push(u)}}),e.length<3)return;let n=[],i=[],r=[],s=[],a=[];for(let[u,f]of e.entries()){let d=f.material,p=d.color,m=new Pt().multiplyMatrices(t,f.matrixWorld),g=S().setFromMatrixPosition(m),_=S().setFromMatrixScale(m);for(let[y,x]of[[0,0],[1,0],[1,1],[0,1]])n.push(...g.toArray()),r.push(y,x),a.push((y-.5)*_.x,(x-.5)*_.y),i.push(p.r,p.g,p.b,d.opacity);let v=u*4;s.push(v,v+1,v+2,v,v+2,v+3),f.removeFromParent()}let c=new ot;for(let[u,f,d]of[["position",n,3],["uv",r,2],["offsetXY",a,2],["tint",i,4]])c.setAttribute(u,new q(f,d));c.setIndex(s);let l=new Mi({uniforms:{tex:{value:e[0].material.map}},transparent:!0,depthWrite:!1,blending:re,vertexShader:"attribute vec2 offsetXY; attribute vec4 tint; varying vec4 c;varying vec2 u;void main(){vec4 a=modelViewMatrix*vec4(position,1.);a.xy+=offsetXY;gl_Position=projectionMatrix*a;c=tint;u=uv;}",fragmentShader:"uniform sampler2D tex;varying vec4 c;varying vec2 u;void main(){gl_FragColor=vec4(c.rgb,c.a*texture2D(tex,u).a);}"}),h=Y(o,c,l);return h.name="Glass bulb halos",h.raycast=()=>{},h.renderOrder=2,h}var El;function _d(){let o=new On(1,1,1,5,5,5),t=o.attributes.position,e=t.count,n=new Int8Array(3*e),i=new Float64Array(3*e),r=new Uint8Array(2*e),s=new Uint8Array(2*e),a=new Uint8Array(2*e),c=new Float64Array(2*e),l=new M,h=new M,u=new M;for(let f=0;f<e;f++){l.fromBufferAttribute(t,f);for(let _=0;_<3;_++){let v=l.getComponent(_),y=Math.sign(v);n[3*f+_]=y,l.setComponent(_,v-y*.1)}l.normalize().toArray(i,3*f);let d=Math.floor(f/36),p=d>>1;h.set(0,0,0).setComponent(p,d%2?-1:1);let m=p===0?2:0,g=p===1?2:1;s[2*f]=+(d!==0&&d!==5),s[2*f+1]=+(d!==2);for(let _=0;_<2;_++){let v=2*f+_,y=_?g:m;r[v]=y,u.copy(l).setComponent(_?m:g,0).normalize(),a[v]=+(u.getComponent(y)>0),c[v]=1-u.angleTo(h)/(Math.PI/4)}}return{signs:n,normal:i,axes:r,reverse:s,outer:a,angle:c,source:o}}function Rl(o,t,e,n){El??=_d();let{signs:i,normal:r,axes:s,reverse:a,outer:c,angle:l,source:h}=El,u=Math.min(n,o/2,t/2,e/2),f=[o*.5-u,t*.5-u,e*.5-u],d=Math.PI*.5*u,p=[],m=[];for(let y=0;y<3;y++){let x=2*f[y];p[y]=.5*d/(d+x),m[y]=x/(d+x)}let g=new Float32Array(r.length),_=new Float32Array(l.length);for(let y=0;y<g.length;y++)g[y]=f[y%3]*i[y]+r[y]*u;for(let y=0;y<_.length;y++){let x=s[y],b=p[x],E=l[y],P=c[y]?E*b:m[x]+b+b*(1-E);_[y]=a[y]?1-P:P}let v=new ot;v.setIndex(h.index.clone()),v.setAttribute("position",new _t(g,3)),v.setAttribute("normal",new _t(new Float32Array(r),3)),v.setAttribute("uv",new _t(_,2));for(let y of h.groups)v.addGroup(y.start,y.count,y.materialIndex);return v}function Il(o,t=!1){let e=o[0].index!==null,n=new Set(Object.keys(o[0].attributes)),i=new Set(Object.keys(o[0].morphAttributes)),r={},s={},a=o[0].morphTargetsRelative,c=new ot,l=0;for(let h=0;h<o.length;++h){let u=o[h],f=0;if(e!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let d in u.attributes){if(!n.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+d+'" attribute exists among all geometries, or in none of them.'),null;r[d]===void 0&&(r[d]=[]),r[d].push(u.attributes[d]),f++}if(f!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let d in u.morphAttributes){if(!i.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;s[d]===void 0&&(s[d]=[]),s[d].push(u.morphAttributes[d])}if(t){let d;if(e)d=u.index.count;else if(u.attributes.position!==void 0)d=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,d,h),l+=d}}if(e){let h=0,u=[];for(let f=0;f<o.length;++f){let d=o[f].index;for(let p=0;p<d.count;++p)u.push(d.getX(p)+h);h+=o[f].attributes.position.count}c.setIndex(u)}for(let h in r){let u=Cl(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;c.setAttribute(h,u)}for(let h in s){let u=s[h][0].length;if(u===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[h]=[];for(let f=0;f<u;++f){let d=[];for(let m=0;m<s[h].length;++m)d.push(s[h][m][f]);let p=Cl(d);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;c.morphAttributes[h].push(p)}}return c}function Cl(o){let t,e,n,i=-1,r=0;for(let l=0;l<o.length;++l){let h=o[l];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(i===-1&&(i=h.gpuType),i!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}let s=new t(r),a=new _t(s,e,n),c=0;for(let l=0;l<o.length;++l){let h=o[l];if(h.isInterleavedBufferAttribute){let u=c/e;for(let f=0,d=h.count;f<d;f++)for(let p=0;p<e;p++){let m=h.getComponent(f,p);a.setComponent(f+u,p,m)}}else s.set(h.array,c);c+=h.count*e}return i!==void 0&&(a.gpuType=i),a}var{sin:A,cos:L,PI:R,pow:N_,sqrt:F_,abs:O_,max:yd,min:vd}=Math,$=R*2,Di=(o,t=0,e=1)=>vd(e,yd(t,o)),Pi=o=>Di(o)**2*(3-2*Di(o)),Pl=122524,Li=()=>(Pl=Math.imul(1664525,Pl)+1013904223>>>0)/4294967296;var S=(...o)=>new M(...o),ma=new lr,Md=new ar(62,1,.025,850);Md.rotation.order="YXZ";function ks(o,t,e=0,n=0,i=0){return o.add(t),t.position.set(e,n,i),t}var T=(o,...t)=>ks(o,new Bn,...t),F=(o,t={})=>new Sr({color:o,specular:3352098,shininess:32,...t}),K=(o,t={})=>new ze({color:o,...t}),Y=(o,t,e,...n)=>ks(o,new or(t,e),...n),zs=new Map;function Ne(o,t){return zs?(zs.has(o)||zs.set(o,t()),zs.get(o)):t()}var bd=new On,Sd=new Wt(1,20,14),Td=new Ue;function k(o,t,e,n,i,r,s,a,c=0){let l=Y(o,c?Ne([e,n,i,c].join(),()=>Rl(e,n,i,c)):bd,t,r,s,a);return c||l.scale.set(e,n,i),l}function ce(o,t,e,...n){let i=Y(o,Sd,t,...n);return i.scale.setScalar(e),i}function mt(o,t,e,n,i,r,s,a,c=36){return Y(o,Ne("c"+[e,n,i,c].join(),()=>new _n(e,n,i,c)),t,r,s,a)}function on(o,t,e,n,...i){return Y(o,Ne("r"+e+","+n,()=>new Wn(e,n,8,48)),t,...i)}function we(o,t,e,n,...i){let r=Y(o,Td,t,...i);return r.scale.set(e,n,1),r}function ft(o,t,e,n=.01,i=!1,r=e.length*3){let s=new Ai(e,i);return Y(o,new br(s,r,n,6,i),t)}function wd(o,t,e,n){let[i,r,s,,a,c,l,,h,u,f,,d,p,m,g]=n.elements,_=1/g;for(let v=0,y=e;v<o.length;v+=3){let x=o[v],b=o[v+1],E=o[v+2];t[y++]=(i*x+a*b+h*E+d)*_,t[y++]=(r*x+c*b+u*E+p)*_,t[y++]=(s*x+l*b+f*E+m)*_}}function Ad(o,t,e,n){let[i,r,s,a,c,l,h,u,f]=n.elements;for(let d=0,p=e;d<o.length;d+=3){let m=o[d],g=o[d+1],_=o[d+2],v=i*m+a*g+h*_,y=r*m+c*g+u*_,x=s*m+l*g+f*_,b=1/(Math.sqrt(v*v+y*y+x*x)||1);t[p++]=v*b,t[p++]=y*b,t[p++]=x*b}}function Ed(o,t){let e=o[0].geometry,n=Object.keys(e.attributes);if(!n.includes("position")||n.some(f=>!["position","normal","uv","color"].includes(f)))return;let i=0,r=0;for(let f of o){let d=f.geometry,p=d.attributes;if(Object.keys(p).length!==n.length||d.morphAttributes.position||d.isInstancedBufferGeometry||n.some(m=>!p[m]?.isBufferAttribute||p[m].normalized||p[m].itemSize!==e.attributes[m].itemSize||p[m].array.constructor!==Float32Array||p[m].count!==p.position.count))return;i+=p.position.count,r+=d.index?.count??p.position.count}let s=new ot,a=new Pt,c=new J,l=i>=65535?new Uint32Array(r):new Uint16Array(r);for(let f of n){let d=e.attributes[f].itemSize;s.setAttribute(f,new _t(new Float32Array(i*d),d))}let h=0,u=0;for(let f of o){let d=f.geometry,p=d.attributes.position.count;a.multiplyMatrices(t,f.matrixWorld),c.getNormalMatrix(a);for(let m of n){let g=d.attributes[m],_=s.attributes[m].array;m==="position"?wd(g.array,_,3*h,a):m==="normal"?Ad(g.array,_,3*h,c):_.set(g.array,h*g.itemSize)}if(d.index){let m=d.index.array;for(let g=0;g<m.length;g++)l[u++]=h+m[g]}else for(let m=0;m<p;m++)l[u++]=h+m;h+=p}return s.setIndex(new _t(l,1)),s}function Tt(o,t=!1){o.updateWorldMatrix(!0,!0);let e=o.matrixWorld.clone().invert(),n=new Map;o.traverse(i=>{if(!i.isMesh||i.material.transparent||i.userData.keep)return;for(let s=i.parent;s&&s!==o;s=s.parent)if(s.userData.keep)return;let r=n.get(i.material)||[];r.push(i),n.set(i.material,r)});for(let[i,r]of n){if(r.length<2)continue;let s=t&&Ed(r,e),a=s?null:r.map(c=>{let l=c.geometry,h=!t&&l.index?l.toNonIndexed():new ot().copy(l);if(t&&!h.index){let u=h.attributes.position.count,f=u>65535?new Uint32Array(u):new Uint16Array(u);for(let d=0;d<u;d++)f[d]=d;h.setIndex(new _t(f,1))}return h.applyMatrix4(new Pt().multiplyMatrices(e,c.matrixWorld)),h});for(let c of r){let l=c.parent;for(c.removeFromParent();l&&l!==o&&l.isGroup&&!l.children.length&&!l.name&&!Object.keys(l.userData).length;){let h=l.parent;l.removeFromParent(),l=h}}Y(o,s||Il(a),i)}}function St(o,t,e){let n=typeof document>"u"?new OffscreenCanvas(o,t):document.createElement("canvas");n.width=o,n.height=t,e(n.getContext("2d"),o,t);let i=new ur(n);return i.colorSpace=le,i.anisotropy=12,i}var Ll=o=>St(128,128,t=>{let e=t.createRadialGradient(64,64,0,64,64,64);o.forEach(([n,i])=>e.addColorStop(n,"rgba(255,255,255,"+i+")")),t.fillStyle=e,t.fillRect(0,0,128,128)}),Dl=Ll([[0,1],[.08,.8],[.19,.38],[.4,.12],[.7,.032],[1,0]]),Ul=Ll([[0,1],[.35,.8],[.65,.33],[1,0]]),pa=new Map;function dt(o,t,e,n,i,r,s=.58){let a=t+"-"+s;pa.has(a)||pa.set(a,new Si({map:Dl,color:t,opacity:s,blending:re,depthWrite:!1}));let c=ks(o,new hr(pa.get(a)),n,i,r);return c.scale.setScalar(e),c}function Ar(o,t,e,n,i,r=590600,s=.88,a=.012){let c=K(r,{transparent:!0,map:Ul,opacity:s,depthWrite:!1,blending:r===590600?er:re}),l=we(o,c,n,i,t,a,e);return l.rotation.x=-R/2,l}var Zn=F(16771267),Vs=F(11364152,{specular:16760448,shininess:45}),B_=F(2433840),Gs=F(12915753),Hs=F(8010789),Ws=F(16759109,{specular:16772544,shininess:50}),Xs=K(16770732),z_=K(8911085),ga=St(512,256,o=>{let t=o.createLinearGradient(0,0,0,256);["#fff1cb","#895b3a","#251412","#150e12","#ffb662"].forEach((e,n)=>t.addColorStop(n*.25,e)),o.fillStyle=t,o.fillRect(0,0,512,256),o.fillStyle="#f5fcff",o.fillRect(155,42,103,77),o.fillStyle="#a3cbff",o.fillRect(300,95,139,21);for(let e=0;e<60;e++)o.fillStyle="#ffedb4",o.fillRect(Li()*512,Li()*168,Li()*10,Li()*9)});ga.mapping=wr;var Nl={halo:Dl,soft:Ul,env:ga},Jn=o=>F(o,{specular:16775406,shininess:90,envMap:ga,combine:Ri,reflectivity:.32}),Er=Jn(14813220),Ui=Jn(16755485),qs=Jn(554873);var Ma={};wc(Ma,{accentLight:()=>$t,bottle:()=>$n,brass:()=>w,cabinMaps:()=>va,champagne:()=>X,cherry:()=>Ir,chilly:()=>he,circle:()=>sn,claret:()=>qt,cognac:()=>cn,copper:()=>lt,cord:()=>Rd,deepTeal:()=>Ut,ebony:()=>Vt,enamel:()=>bn,evergreen:()=>Lr,flake:()=>bl,flute:()=>Mn,forest:()=>ya,goldFoil:()=>Fi,gunmetal:()=>ut,hide:()=>Bi,holly:()=>Oi,illuminate:()=>kl,lagoon:()=>zi,leather:()=>ti,milk:()=>Zt,moss:()=>Kn,oak:()=>_a,oxblood:()=>Qn,pewter:()=>Gt,pine:()=>Sn,plankTexture:()=>Ks,porcelain:()=>Ee,railLight:()=>Jt,rosewood:()=>Xt,round:()=>Os,rubber:()=>an,ruby:()=>wn,signal:()=>Fe,sprout:()=>jn,starPath:()=>Fs,steel:()=>gt,sugar:()=>ln,vaultLight:()=>zl,walnut:()=>Dt,warm:()=>Tn,weave:()=>Bs,welt:()=>Rt,wool:()=>Pr});function Rr(...o){let t=new te;return t.userData.recipe=o,t}var Ae=oe(81031),Js=o=>(o.wrapS=o.wrapT=ir,o);function Fl(o,t,e=!1){let n=Rr(e?"cross":"long",o,t,Ae.state()),i=1024+o*t+900*6;return Ae.skip(i),Js(n)}var xa=Fl(1024,512),Ol=Fl(512,1024,!0);function Cr(o,t=xa){return F(o,{map:t,bumpMap:t,bumpScale:.0014,specular:4798251,shininess:30})}var _a=Cr(12943700),Dt=Cr(9524023),Xt=Cr(6829351),Mn=Cr(11034425,Ol),Vt=Cr(4596521),Bl=Js(St(512,256,(o,t,e)=>{o.fillStyle="#f8f3e9",o.fillRect(0,0,t,e);for(let n=0;n<2500;n++){let i=Ae()*t,r=Ae()*e;o.fillStyle=n%2?"#332b2010":"#ffffff3a",o.fillRect(i,r,2+Ae()*120,.4)}})),$s=St(512,256,(o,t,e)=>{let n=o.createLinearGradient(0,0,0,e);for(let[i,r]of[[0,"#3b3332"],[.2,"#ffdeae"],[.3,"#74523a"],[.46,"#34231f"],[.6,"#231817"],[.91,"#8a532e"],[1,"#2c1915"]])n.addColorStop(i,r);o.fillStyle=n,o.fillRect(0,0,t,e),o.fillStyle="#cfe6ff",o.fillRect(316,75,132,62);for(let i=0;i<6;i++)o.fillStyle="#ffe0a6",o.fillRect(i*89,85,7,68),o.fillRect(i*89+16,52,41,12);for(let i=0;i<98;i++)o.fillStyle="#fff7d2",o.fillRect(Ae()*511,70+Ae()*96,1+Ae()*3,2+Ae()*5)});$s.mapping=wr;function Ni(o,t=.086,e=45){return F(o,{map:Bl,envMap:$s,combine:Ri,reflectivity:t,specular:12100485,shininess:e})}var w=Ni(15181648,.14,58),X=Ni(16241294,.109,70),lt=Ni(11887926,.089),Gt=Ni(7897480,.043),Rt=Ni(7749928,.035),Fi=Ni(16761681,.19),Ee=F(16509385,{specular:9798252,shininess:66}),bn=F(15062453,{specular:7891289,shininess:44}),Ut=F(1590087,{specular:4150608,shininess:38}),$n=F(548953,{specular:7247747,shininess:78,envMap:$s,combine:Ri,reflectivity:.065}),gt=F(2700096,{specular:4212824,shininess:42}),ut=F(1581360,{specular:4604492,shininess:51}),an=F(1053982,{specular:1381658,shininess:9}),qt=F(9904179,{specular:7487810,shininess:38}),Kn=F(2512440,{specular:1581846}),Sn=F(1258793),jn=F(5866040),Ir=F(11931429,{shininess:83,specular:16094548}),Tn=K(16764543),Zt=K(16772556),Fe=K(7269085),he=K(9751295),wn=K(16729690),Ys=Js(Rr("ribbon",512,512,Ae.state()));Ae.skip(512*512);Ys.repeat.set(2,2);function Pr(o){return F(o,{name:"Wool "+o.toString(16),map:Ys,bumpMap:Ys,bumpScale:.0013,shininess:8,specular:920329})}var Oi=Pr(13571884),ln=Pr(16773590),Lr=Pr(1139297),Qn=Pr(9446710),Zs=Js(St(256,256,(o,t,e)=>{let n=o.createImageData(t,e);for(let i=0;i<n.data.length;i+=4){let r=214+39*Ae();n.data[i]=n.data[i+1]=n.data[i+2]=r,n.data[i+3]=255}o.putImageData(n,0,0)}));Zs.repeat.set(3,3);var Bi=o=>F(o,{map:Zs,bumpMap:Zs,bumpScale:.0016,shininess:14,specular:3154209}),ti=Bi(8930861),cn=Bi(11428926),zi=Bi(1069655),ya=Bi(1523769),Rd=Bi(10367298),Jt=K(16766868),zl=K(16772289),$t=K(16759127);function kl(o){for(let[t,e]of[[Jt,[16766868,8055295,16748987,6454424]],[zl,[16772289,12646143,16763350,5399171]],[$t,[16759127,6790623,16340363,6637614]]])t.color.setHex(e[o])}var Ks=xa,va={long:xa,cross:Ol,satin:Bl,ribbon:Ys,reflections:$s,pebbles:Zs};var ba=oe(110325),ky=F(4805473,{specular:4147276,shininess:40}),Vy=F(13157559,{specular:10654843,shininess:48}),Gy=K(9750517,{side:Et,transparent:!0,opacity:.035,depthWrite:!1,blending:re});function En(o,t,e,n,i,r,s,a,c=0,l=0,h=0,u=0){let f=new rn;for(let g=0;g<4;g++)for(let _=0;_<=24;_++){let v=(g+_/24)*R/2,y=g<2?Array.isArray(l)?l[g]:l:h;_&&!y||f[g||_?"lineTo":"moveTo"]((g===1||g===2?-1:1)*(e/2-y)+L(v)*y,c+(g>1?-1:1)*(n/2-y)+A(v)*y)}f.closePath();let d=new Vn;for(let g=0;g<4;g++)for(let _=0;_<=24;_++){let v=(g+_/24)*R/2,y=(g===1||g===2?-1:1)*(i/2-s)+L(v)*s,x=(g>1?-1:1)*(r/2-s)+A(v)*s;d[g||_?"lineTo":"moveTo"](y,x)}d.closePath(),f.holes.push(d);let p=u?new Hn(f,{depth:u,steps:1,bevelEnabled:!1}):new Mr(f),m=p.attributes.uv;for(let g=0;g<m.count;g++)m.setXY(g,m.getX(g)/e+.5,m.getY(g)/n+.5);return Y(o,p,t,0,0,a)}function Cd(){return Rr("rug",2048,2048,ba.state())}function Vl(o){let t=T(o);t.name="01 • Walnut deck",k(t,an,8.39,.23,8.42,0,-.164,0);let e=[12419155,11828050,10578248,11171668,11432008].map(l=>F(l,{name:"Floor "+l.toString(16),map:Ks,bumpMap:Ks,bumpScale:.001,specular:6045740,shininess:41}));for(let l=0;l<28;l++){let h=(l-13.5)*.262;for(let u=-4;u<3.915;){let f=Math.min(4,u+(u===-4?.68+l*3%4*.65:2.28+ba()*.86)),d=f-u,p=Lt(t,e[(l+Math.floor(ba()*4))%e.length],d-.004,.259,.055,h,-.029,(u+f)*.5,.007,.003,1);if(p.rotation.y=R*.5,p.rotation.order="YXZ",(l%7===0||l%7===6)&&d>.25)for(let m of[-1,1])mt(t,Rt,.0105,.0105,.003,h+m*.073,-.001,u+.065,8);u=f}}for(let l of[-1,1]){k(t,gt,.56,.085,8.18,3.93*l,-.043,0);for(let[h,u,f]of[[3.5,.19,Vt],[3.455,.024,w],[3.55,.026,Jt],[3.33,.015,X]])k(t,f,u,.004,7.99,l*h,.001,0);for(let h=0;h<12;h++){let u=-3.64+h*.649;Lt(t,ut,.23,.618,.033,l*3.678,.005,u,.03,.007,3);for(let f=0;f<9;f++)k(t,Gt,.143,.008,.015,3.68*l,.024,u-.24+.06*f)}for(let[h,u,f]of[[3.43,.045,w],[3.54,.027,$t],[-2.89,.039,w],[-2.94,.018,lt]])k(t,f,3.394,.005,u,1.696*l,.002,h)}let n=T(t,.045,0,.47);n.scale.set(.833,1,.833);let i=Cd(),r=F(16775924,{name:"Compass rug",map:i,bumpMap:i,bumpScale:.0014,specular:1248010,shininess:8}),s=Y(n,new kn(1.778,164),r,0,.009,0);s.rotation.x=-R*.5,s.rotation.z=R/8,mt(n,qt,1.78,1.782,.01,0,.002,0,164);for(let[l,h]of[[1.777,cn],[1.762,ti]])j(n,h,l,.006,0,.008,0,164,5).rotation.x=R/2;for(let l=0;l<256;l++){let h=$*l/256,u=l%2?.052:.034,f=1.778+u*.35,d=k(n,l%3===0?cn:bn,.009,.0035,u,f*A(h),.002,f*L(h));d.rotation.y=h+.14*A(l*7)}let a=Yn(t,5.89,1.88,0,.011,-2.65,.33,3037068);a.rotation.x=-R/2,a.material.blending=re;let c=Yn(t,3.4,4.1,1.35,.011,-.47,.17,16750136);c.rotation.x=-R/2,c.material.blending=re}var An=[];for(let o of[-1,1]){let t=[];t.push([o*3.93,-.08,-o,0],[o*3.93,2.77,-o,0]);for(let e=1;e<=23;e++){let n=R/2*e/23;t.push([o*(2.65+1.28*L(n)),2.77+1.28*A(n),-o*L(n),-A(n)])}t.push([o*1.47,4.05,0,-1],[0,4.05,0,-1]),o===1&&t.reverse().shift(),An.push(...t)}function ke(o,t,e,n,{both:i=!1,left:r=!1,right:s=!1,band:a=!1,edge:c=!1}={}){let l=c?r?An.slice(a?1:0,13):An.slice(-13,a?-1:void 0):r?An.slice(a?1:0,26):s?a?An.slice(-26,-1):An.slice(-26):a?An.slice(1,-1):An,h=Mt(o,t,l.length-1,n.length-1,(u,f,d,p)=>{let[m,g,_,v]=l[d],[y,x]=n[p];return[m+y*_,g+y*v,e+x,u*6,f]});return i&&(h.material.side=Et),h}var Rn=F(11254983,{specular:8361140,shininess:53,emissive:2574698,emissiveIntensity:.19}),Cn=F(14212058,{specular:9150377,shininess:33,emissive:4809601,emissiveIntensity:.26}),ee=F(3424338,{specular:7504017,shininess:44,emissive:1518914,emissiveIntensity:.29}),Dr=F(13126708,{specular:9916743,shininess:37,emissive:7544854,emissiveIntensity:.26}),Ve=F(7110801,{specular:7244190,shininess:41}),Re=F(12752746,{specular:14980959,shininess:78}),Id=F(11984383,{map:St(512,1024,(o,t,e)=>{let n=o.createLinearGradient(0,0,245,e);for(let[i,r]of[[0,"#314580"],[.37,"#142c62"],[.66,"#2c367a"],[1,"#191938"]])n.addColorStop(i,r);o.fillStyle=n,o.fillRect(0,0,t,e);for(let i=0;i<16;i++)for(let r=0;r<8;r++){let s=r*64,a=i*64;o.strokeStyle="#8996ba",o.lineWidth=2,o.beginPath();for(let[c,l]of[[1,6],[6,1],[58,1],[63,6],[63,58],[58,63],[6,63],[1,58]])o.lineTo(s+c,a+l);o.closePath(),o.stroke(),o.fillStyle="#a9caff77",o.fillRect(s+19,a,1.8,64),o.fillRect(s+44,a,1.8,64),o.fillStyle="#d5e2f143";for(let c=1;c<13;c++)o.fillRect(s+1,a+4.8*c,62,1.1)}}),specular:7574747,shininess:38,emissive:794447,emissiveIntensity:.69});function Pd(o,t){let e=T(o,5.037*t,1.977,.28);e.name=t>0?"Starboard array":"Port array",et(e,Ve,S(),S(9.008*t,0,0),.115,.071,18),et(e,Dr,S(.54*t,0,0),S(1.128*t,0,0),.185,.185,26);for(let i of[.228,.46,.88,1.134])et(e,Cn,S(i*t,0,0),S((i+.084)*t,0,0),.249,.249,28);let n=T(e,0,0,0);n.rotation.x=-.47;for(let i=0;i<4;i++){let r=t*(2.22+i*2.016);for(let s of[-1,1]){let a=T(n,r,1.432*s,0);I(a,Ve,1.994,2.54,.072,0,0,0,.06,.015,2);for(let c of[-1,1])we(a,Id,1.894,2.443,0,0,.039*c).rotation.y=c===-1?R:0,k(a,Re,1.94,.019,.028,0,0,.044*c);for(let c of[-1,1])k(a,Cn,.023,2.51,.107,c*.976,0,0),k(a,Re,.028,2.48,.113,c*.481,0,0)}et(e,Re,S(r-.142,0,0),S(r+.142,0,0),.156,.156,16)}k(n,gt,.138,5.533,.167,t*9.261,0,0,.041);for(let i of[-2.69,2.69])it(n,t<0?wn:Fe,t*9.262,i,-.081,.061,.063,.062,10),dt(n,t<0?15934779:4128729,1.374,t*9.268,i,-.117,.89)}function Ld(o,t){let e=T(o,t*4.664,1.759,-.04);e.name=t>0?"Starboard engine":"Port engine";let n=T(e,0,0,4.284);n.rotation.x=R/2,Nt(n,Ve,[[.329,-.049],[.317,.029],[.281,.123],[.31,.266],[.46,.52],[.437,.562],[.39,.549],[.196,.16],[.116,.099],[0,.099]],0,0,0,48);for(let[r,s,a]of[[.401,.53,Re],[.201,.182,he],[.116,.113,Fe]])j(e,a,r,.017,0,0,4.286+s,52);let i=T(e);i.rotation.x=R/2,Nt(i,ee,[[.22,-4.314],[.348,-4.315],[.487,-4.213],[.569,-4.043],[.571,3.528],[.527,3.938],[.418,4.227],[.345,4.301]],0,0,0,44);for(let r of[-3.52,-2.259,-.999,.26,1.52,2.78])Nt(i,Rn,[[.564,r-.597],[.589,r-.552],[.591,r+.559],[.559,r+.603]],0,0,0,36),Nt(i,Dr,[[.574,r+.39],[.607,r+.41],[.607,r+.539],[.566,r+.564]],0,0,0,36);W(e,ee,.39,0,0,-4.306,.114,40),j(e,Cn,.423,.042,0,0,-4.311,48),j(e,he,.271,.021,0,0,-4.378,48),W(e,gt,.17,0,0,-4.387,.046,24);for(let r=0;r<12;r++){let s=r*$/12,a=T(e,.346*L(s),.346*A(s),-4.373);a.rotation.z=s,k(a,Re,.09,.028,.036,0,0,0)}dt(e,4363007,1.8,0,0,-4.536,.38);for(let r of[-1,1]){k(e,Rn,.429,.307,7.94,-t*.402,.61*r,.102,.134),k(e,Dr,.224,.036,6.83,-t*.365,.771*r,.02);for(let s=-3;s<=3;s++)k(e,Ve,.47,.34,.056,-t*.388,.611*r,s*1.077)}}function Gl(o,t=!1){let e=T(o);e.name="08 • Pressure hull & photovoltaic arrays",e.userData.keep=!0;for(let i of[-1,1]){let r=i<0?{left:!0,edge:!0}:{right:!0,edge:!0};ke(e,ee,0,[[-.112,4.415],[-.112,-4.218]],r);for(let s=0;s<6;s++){let a=.108+(s-2.5)*1.408;ke(e,s%3===0?Rn:Cn,a,[[-.079,.698],[-.138,.667],[-.151,.634],[-.151,-.634],[-.138,-.667],[-.079,-.698]],r)}for(let s of[-3.947,-2.718,.121,2.91,4.029])ke(e,ee,s,[[-.146,.144],[-.18,.14],[-.197,.128],[-.197,-.116],[-.175,-.135],[-.146,-.145]],r),ke(e,Re,s,[[-.199,.049],[-.208,.033],[-.208,-.034],[-.199,-.047]],r);k(e,ee,4.15,.117,.36,0,4.072,i*4.005);for(let s of[.198,3.235]){I(e,Rn,.697,.597,.798,i*3.811,s,-4.177,.224,.165,8);let a=-4.614;W(e,Ve,.175,3.789*i,s,a,.114,28),j(e,ee,.145,.031,3.789*i,s,a-.056,36),W(e,i<0?wn:Fe,.096,3.789*i,s,a-.076,.066,24),dt(e,i<0?16724258:5107711,1.261,i*3.789,s,a-.132,.814)}Ld(e,i),Pd(e,i)}Lt(e,Ve,8.264,8.775,.332,0,-.188,.097,.416,.119,10);for(let i=-2;i<=2;i++){Lt(e,Rn,7.386,1.507,.101,0,-.385,i*1.602,.212,.038);for(let r of[-1,1])Lt(e,gt,.31,1.49,.221,r*2.965,-.445,i*1.602,.118,.036)}let n=T(e,0,2.139,-4.261);n.rotation.y=R,En(n,Rn,8.321,4.547,6.747,2.849,.67,-.273,-.142,1.389,.328,.275);for(let i of[-1,1]){let r=T(n,0,0,.014);for(let[s,a,c]of[[ee,1.334,.038],[Re,1.277,.026]]){let l=[];for(let h=0;h<=24;h++){let u=.585+h*.96/24;l.push(S(i*(2.759+a*L(u)),.737+a*A(u),0))}ft(r,s,l,c,!1,32)}for(let s=0;s<5;s++){let a=.73+s*.173;W(r,Gt,.033,i*(2.745+1.21*L(a)),.73+1.21*A(a),.027,.029,8)}}at(n,ee,6.942,3.042,.763,.431,.339,0,0,-.018,20),at(n,Cn,7.264,3.362,.939,.284,.254,0,0,.138,19),ae(n,Re,7.037,3.159,.829,.043,0,0,.229,.039,17),at(n,Ve,6.735,2.82,.664,.217,.179,0,0,.119,18),ae(n,he,6.583,2.659,.586,.014,0,0,.211,.015,18);for(let i of[-1,1]){I(n,Cn,.501,2.862,.211,i*3.81,-.341,.083,.227,.045,8);for(let r=0;r<9;r++)I(n,gt,.224,.073,.04,i*3.866,-1.269+r*.246,.198,.024,.009,2);I(n,gt,2.296,.309,.149,2.011*i,-2.046,.057,.094);for(let r=0;r<16;r++)k(n,r%3===1?he:Gt,.083,.17,.021,2.011*i+.122*(r-7.5),-2.046,.139);et(n,Gt,S(.917*i,1.507,.17),S(1.618*i,2.274,.347),.034,.025),it(n,Tn,1.618*i,2.275,.347,.036,.042,.031),dt(n,16747565,.58,1.618*i,2.29,.368,.71)}I(n,ee,2.744,.438,.147,0,1.677,.268,.15,.038,8),ve(n,2.31,.243,0,1.688,.351,[["N O E L    /    O R B I T",.5,.545,.836,"#e5f3ff"]],null,1024,!0);for(let i of[-1,1])for(let r of[-1,1])I(n,Dr,1.122,.083,.107,2.093*i,1.708+r*.063,.192,.036,.021,3);I(n,gt,1.616,.373,.181,0,-2.046,.094,.137,.049),Ft(n,Zt,.146,.039,0,-2.046,.181,8);for(let i of[-1,1])for(let r=0;r<4;r++)I(n,wn,.035,.146,.027,i*(.348+.075*r),-2.046,.202,.012).rotation.z=.379;return Dd(e),Ii(e),t||Tt(e,!0),e}function Dd(o){let t=T(o,0,2.011,4.45);t.name="Aft air seal";for(let n of[-1,1]){let i=T(t,n*2.727,0,0);En(i,Rn,2.79,4.546,1.824,2.01,.57,-.104,-.022,n>0?[1.39,0]:[0,1.39],.338,.178),at(i,ee,2.024,2.219,.67,.28,.133,0,-.02,.115,18),at(i,Cn,2.069,2.264,.719,.179,.161,0,-.02,.166,18),ae(i,Re,1.984,2.179,.665,.027,0,-.02,.236,.029,16),at(i,gt,1.848,2.031,.576,.093,.233,0,-.02,.026,18),ae(i,he,1.834,2.018,.563,.012,0,-.02,.151),I(i,ee,2.074,.48,.117,0,-1.745,.113,.117,.026);for(let r=-6;r<=6;r++)I(i,r%4===0?he:Gt,.08,.294,.063,.144*r,-1.746,.166,.039);for(let r of[1.29,-1.272])I(i,Dr,1.79,.074,.021,0,r,.089,.028);for(let r=-1;r<2;r++)W(i,Gt,.039,.48*r,1.531,.092,.042,8);for(let r of[-1,1])W(i,n>0?Fe:wn,.062,.816*r,-1.314,.119,.071,16)}I(t,Rn,2.782,4.549,.178,0,-.023,.004,.168,.057,12),I(t,ee,2.718,3.656,.209,0,-.041,.151,.658,.078,17),at(t,Ve,2.417,3.379,.557,.176,.226,0,-.041,.267,17),I(t,Cn,2.219,3.169,.114,0,-.041,.22,.493,.051,15);for(let[n,i,r,s]of[[ee,.949,.098,.297],[Re,.834,.044,.345],[gt,.737,.113,.392],[he,.539,.02,.364]])j(t,n,i,r,0,.04,s,80);W(t,ee,.866,0,.04,.301,.083,50);for(let n=0;n<16;n++)W(t,n%2?Gt:he,.044,.95*A(n*R/8),.04+.95*L(n*R/8),.398,.028,8);Ft(t,X,.436,.093,0,.042,.369,8),ve(t,1.683,.179,0,1.298,.289,[["N O E L    /    0 1",.5,.51,.921,"#17253a"]],null,768);for(let n of[-1,1])I(t,gt,.652,.136,.096,n*.568,-1.333,.279,.051);for(let n of[-1,1])for(let i of[-1,1]){let r=T(o,1.73*i,-.439,1.88*n);r.rotation.x=R/2,I(r,ee,1.123,2.652,.108,0,0,0,.186,.037);for(let s=-7;s<=7;s++)I(r,Gt,.876,.076,.068,0,s*.16,.064,.031,.015,2);for(let s of[-1,1])W(r,he,.032,s*.368,1.202,.068,.009)}let e=T(o,0,-.472,0);e.rotation.x=R/2,I(e,Ve,1.897,7.412,.132,0,0,0,.22,.057);for(let n of[-2.38,2.38])W(e,ee,.724,0,n,.109,.081,48),j(e,Re,.671,.045,0,n,.153,52),j(e,he,.471,.026,0,n,.157,52),W(e,Ve,.39,0,n,.144,.086,16);Ft(e,Re,.65,.131,0,0,.102,8)}var Hl=F(9676728,{emissive:1911095,specular:10066852,shininess:56,side:Et}),Wl=F(1716801,{specular:6510405,shininess:46,side:Et}),Sa=[0,3.442,-1.222];function Ud(o,t,e=0){let n=1-(t/4.41)**4;return S(3.601*A(o),3.655+(.395+.623*n)*L(o)**2.55+e,t)}function ki(o,t,e=0){return Ud(Math.asin(o*.99995),t,e)}function Nd(o){let t=T(o);t.name="Crystal vault";let e=K(9885695,{transparent:!0,opacity:.014,depthWrite:!1,side:Et,blending:re});Mt(t,e,90,44,(n,i)=>ki(2*n-1,8.372*(i-.5)+.048,-.006).toArray());for(let[n,i]of[-3.775,-3.266,-1.242,1.402,3.368,3.963].entries()){let r=n===0||n===5,s=n===1||n===4,a=r?.131:s?.106:.037,c=(l,h)=>Mt(t,l,108,h.length-1,(u,f,d,p)=>{let[m,g]=h[p],_=ki(2*u-1,i+g*a,m);return[_.x,_.y,_.z,u*9,f]});if(c(Wl,[[.041,-1],[0,-1.04],[-.072,-.88],[-.076,.88],[0,1.04],[.041,1],[.041,-1]]),c(Hl,[[.04,1],[.066,.78],[.066,-.78],[.04,-1]]),c(s?Dt:w,[[-.071,-.78],[-.086,-.64],[-.086,.64],[-.071,.78]]),s||r){for(let l of[-1,1])c(w,[[-.077,.47*l-.181],[-.099,.47*l-.122],[-.099,.47*l+.122],[-.077,.47*l+.181]]);c(Jt,[[-.1,-.106],[-.102,.106]])}}for(let n of[-1,1])for(let[i,r]of[[.221,.018],[.609,.036],[.877,.048],[.984,.074]]){let s=(c,l)=>ki(n*i,8.092*c-3.964,l),a=Array.from({length:33},(c,l)=>s(l/32,0));ft(t,ut,a,r*1.31,!1,60),ft(t,w,a.map(c=>c.clone().add(S(0,-r*.92,0))),r*.75,!1,60),i>.82&&ft(t,Jt,a.map(c=>c.clone().add(S(-n*r,-r*1.32,0))),r*.21,!1,60)}for(let n of[-1,1]){let i=n===1?4.112:-3.834;Mt(t,Wl,116,1,(r,s)=>{let a=ki(2*r-1,i),c=3.631+.193*(1-(2*r-1)**8);return[a.x,c+(a.y-c+.055)*s,i]}),Mt(t,Hl,112,1,(r,s)=>{let a=ki(2*r-1,i);return[a.x,3.79+(a.y-3.733)*s,i+.025*n]});for(let r of[-1,1]){let s=Array.from({length:45},(a,c)=>{let l=c/44;return S(r*(.012+l*3.48),3.775+.135*(1-l)+.212*A(l*R)**2,.016+i-.059*n)});ft(t,Rt,s,.059,!1,56),ft(t,w,s.map(a=>a.add(S(0,-.042,-.026*n))),.021,!1,56)}}}function Yl(o){let t=T(o);t.name="02 • Vaulted observatory";for(let e of[{left:!0,edge:!0},{right:!0,edge:!0}]){ke(t,Ut,0,[[-.049,-4.12],[-.049,4.12]],e);for(let n=0;n<6;n++){let i=-3.225+1.29*n;ke(t,n%2===1?Dt:Xt,i,[[.009,-.636],[.042,-.597],[.042,.597],[.009,.636]],e);for(let r of[-1,1])ke(t,w,i,[[.044,.561*r-.005],[.044,.561*r+.005]],e)}for(let n of[-3.37,-1.593,0,1.593,3.35]){let i=(r,s)=>ke(t,r,n,s,{...e,band:!0});i(Ut,[[.044,-.147],[.12,-.149],[.179,-.122],[.195,-.087],[.195,.087],[.179,.122],[.12,.149],[.044,.147]]),i(w,[[.196,-.068],[.211,-.051],[.211,.051],[.196,.068]]),i(ut,[[.213,-.024],[.219,-.016],[.219,.016],[.213,.024]])}}for(let e of[-1,1])for(let[n,i,r,s]of[[3.573,3.556,.187,Ut],[3.412,3.606,.074,Dt],[3.386,3.637,.039,w],[3.367,3.567,.018,Jt],[3.609,3.287,.048,w],[3.568,3.265,.017,$t]])et(t,s,S(n*e,i,-3.94),S(n*e,i,4.059),r,r,22);Nd(t)}var Ur=F(16233806,{emissive:8337158,specular:16766361,shininess:60}),Xl=F(16768121,{emissive:16755769,emissiveIntensity:1.07,specular:16774094}),Fd=F(16163889,{emissive:13388038,emissiveIntensity:.702,specular:16777149}),ql=K(16774598);function Nr(o,t,e=8,n=1){let i=T(o);for(let r=0;r<e;r++){let s=T(i);s.rotation.z=R*r*2/e;let a=(r%2?.59:1)*t*n,c=.111*t,l=[[0,0,-c],[c,.177*t,0],[0,a,0],[-c,.177*t,0],[0,.095*t,c],[0,0,-c]];for(let h=0;h<4;h++){let u=[[0,1,2],[0,2,3],[1,4,2],[4,3,2]][h],f=new ot;f.setAttribute("position",new q(u.flatMap(p=>l[p]),3)),f.setAttribute("uv",new q([0,0,1,0,1,1],2)),f.computeVertexNormals();let d=[w,Fd,Xl,ql][h];d.side=Et,Y(s,f,d)}et(s,Ur,S(-c,.177*t,0),S(0,a,0),t*.014,t*.005,6),et(s,Ur,S(c,.177*t,0),S(0,a,0),t*.014,t*.005,6)}return it(i,Xl,0,0,0,t*.164,t*.164,t*.161),it(i,ql,0,0,.137*t,t*.079,t*.079,t*.057),dt(i,16750388,3.78*t,0,0,t*.17,.73),i}function js(o,t,e,n,i,r){let s=T(o),a=t-e*.5,c=t+e*.5,l=e*.26,h=[[c-l,-l],[c,0],[c,l],[a,l],[a,0],[a+l,-l],[c-l,-l]];Mt(s,i,108,h.length-1,(u,f,d,p)=>{let[m,g]=h[p];return[A($*u)*m,L($*u)*m,g,u,f]},!0);for(let u=0;u<n;u++){let f=u*$/n,d=T(s);d.rotation.z=-f,u%6===0?Ft(d,r,e*.43,e*.19,0,t,l+.002,4):k(d,r,e*.064,e*(u%2?.4:.6),.003,0,t,l+.0015)}for(let u of[-1,1])j(s,Ur,t+u*e*.49,e*.096,0,0,l,106,6);return s}function Zl(o,t){let e=T(o,...Sa);e.name="Meridian • brass armillary";let n=ki(0,Sa[2]).y;et(e,w,S(0,.505,0),S(0,n-Sa[1]-.056,0),.021,.038);for(let d of[.583,.777,.85])Nt(e,w,[[.019,0],[.057,.013],[.061,.033],[.048,.056],[.022,.066]],0,d,0,24);let i=T(e);i.rotation.x=-.367;let r=js(i,.551,.043,96,w,Rt),s=js(i,.816,.022,72,lt,X);s.scale.y=.714;let a=T(i);a.userData.keep=!0,a.name="Moving ecliptic",t.gimbal=a,js(a,.495,.041,72,X,Rt).rotation.set(.525,-.863,.051,"ZXY"),js(a,.534,.037,72,w,ut).rotation.set(1.281,.208,-.478,"ZXY");let h=T(i);et(h,lt,S(-.948,0,.005),S(.948,0,.005),.008,.008,10),et(h,X,S(0,-.717,0),S(0,.685,0),.009,.009,10);for(let d of[-1,1]){let p=T(i,.63*d,0,0);for(let m=0;m<3;m++)et(p,w,S(d*(-.079+m*.026),0,0),S(d*(-.052+m*.026),0,0),[.021,.038,.028][m],.025,14);et(p,Ur,S(.199*d,0,0),S(.342*d,0,0),.029,.002,10);for(let m of[-1,1])j(p,X,.038,.004,m*.037,0,0,20,6).rotation.y=R/2}for(let[d,p,m]of[["N",0,.598],["S",0,-.593],["E",.859,0],["W",-.859,0]]){let g=T(i,p,m,.04);W(g,Rt,.064,0,0,0,.018,26),j(g,Ur,.063,.006,0,0,.009,28,5),ve(g,.132,.137,0,.001,.015,[[d,.5,.513,.839,"#ffe7a6","bold","Georgia,serif"]],null,256,!0)}let u=Nr(i,.389,8);u.position.z=.099,dt(i,16759610,.416,0,0,.204,.99);for(let d=0;d<16;d++){let p=T(i);p.rotation.z=(d+.5)*$/16,et(p,X,S(0,.114,.077),S(0,d%2?.213:.312,.066),.005,.0018,6)}Tt(a,!0);let f=Y(a,new Wt(.528,22,13),new ze({visible:!1}));f.scale.z=.412}var Fr=K(16761936);Fr.color.multiplyScalar(1.95);var Jl=K(16770474),Od=St(512,512,(o,t,e)=>{o.translate(256,256);let n=o.createRadialGradient(0,0,20,0,0,260);n.addColorStop(0,"#fff7db"),n.addColorStop(.71,"#ffd393"),n.addColorStop(1,"#a75b25"),o.fillStyle=n,o.fillRect(-256,-256,512,512),o.fillStyle="#503015",o.strokeStyle="#6e4021",o.lineWidth=4;for(let i of[169,234,243])sn(o,0,0,i),o.stroke();o.font="bold 43px Georgia",o.textAlign="center",o.textBaseline="middle";for(let i=0;i<60;i++){let r=i*$/60;o.save(),o.rotate(r),i>20&&i<27&&(o.fillStyle="#ce3b28"),o.fillRect(-3,-223,6,i%5?19:42),o.restore(),i%5===0&&o.fillText(""+(i===0?12:i/5),132*A(r),-132*L(r))}Fs(o,0,0,84,8,.32),o.fillStyle="#9f5d38",o.fill()}),Bd=K(16777215,{map:Od});function $l(o,t,e,n,i){let r=T(o,t,e,n);W(r,ut,.111,0,0,0,.055,38),j(r,w,.102,.012,0,0,.025,44,8),Y(r,new kn(.094,52),Bd,0,0,.031);for(let[s,a]of[i,i*2.72].entries()){let c=T(r,0,0,.035+s*.005);c.rotation.z=a,et(c,Vt,S(0,-.018,0),S(0,s?.084:.059,0),s?.003:.006,.0018,6)}W(r,w,.009,0,0,.043,.008,15)}function Kl(o,t){let e=t.beacon=T(o,0,0,.477);e.userData.keep=!0,e.name="Lantern • helm",Nt(e,Vt,[[0,.018],[.316,.018],[.334,.063],[.288,.126],[.294,.621],[.31,.679],[.342,.716],[.339,.792],[.31,.819],[0,.819]],0,0,0,60);for(let[n,i,r]of[[.333,.081,.023],[.303,.132,.013],[.299,.611,.022],[.344,.714,.02],[.347,.784,.011],[.229,.824,.016],[.175,.843,.017]])j(e,w,n,r,0,i,0,64,7).rotation.x=R/2;mt(e,$t,.299,.299,.445,0,.376,0,52);for(let n=-16;n<=16;n++){let i=n*R/32,r=.307*A(i),s=.307*L(i),a=k(e,n%4===0?w:Rt,n%4===0?.035:.02,.458,.033,r,.368,s);if(a.rotation.y=i,n%4===0)for(let c of[.178,.569])it(e,X,r*1.052,c,s*1.052,.011,.011,.011,8)}for(let n=1;n<12;n++)j(e,Rt,.307,.004,0,.145+.038*n,0,52,4).rotation.x=R/2;it(e,Fr,0,.856,0,.147,.077,.147,28),Tt(e,!0),dt(e,16756020,1.05,0,.916,.017,.54),dt(e,16746025,1.34,0,.36,.332,.31);for(let n of[-1,1]){let i=T(o,.874*n,0,.518);I(i,Xt,.984,.614,.152,0,.369,0,.131,.039,10),at(i,w,.896,.513,.095,.022,.029,0,.377,.081,9),I(i,Vt,.837,.457,.044,0,.371,.066,.067,.014);for(let r of[-1,1])W(i,lt,.037,.182*r,.459,.109,.066,18);et(i,w,S(-.206,.459,.15),S(.206,.459,.15),.019,.019,18),Lt(i,w,1.211,.272,.045,0,.69,-.012,.113,.016),Lt(i,Xt,1.216,.266,.097,0,.747,-.012,.12,.03);for(let r of[.001,.068])k(i,X,.872,.011,.026,0,.784,.106-r,.005)}}var zd=F(8896511,{transparent:!0,opacity:.17,shininess:108,specular:15990783,depthWrite:!1});function jl(o){let t=T(o,-3.328,2.33,-2.603);t.name="Pleated reading light";let e=T(t);e.rotation.y=R/2,W(e,lt,.108,0,-.022,0,.063,36),W(e,w,.082,0,-.022,.061,.077,36),ft(t,w,[S(.045,-.032,0),S(.117,.217,0),S(.21,.287,0),S(.332,.261,0),S(.366,.147,0)],.014,!1,40);let n=T(t,.366,.031,0);Mt(n,Jl,128,8,(c,l)=>{let h=$*c,u=.203-.115*l+.0095*L(24*h)-.013*A(R*l);return[A(h)*u,l*.181-.093,L(h)*u]}).material.side=Et;for(let c of[-.102,.091])j(n,w,c<0?.21:.091,.009,0,c,0,49,6).rotation.x=R/2;for(let c=0;c<16;c++){let l=$*c/16;et(n,w,S(.205*L(l),-.1,.205*A(l)),S(.092*L(l),.093,.092*A(l)),.003)}mt(n,w,.041,.079,.068,0,.126,0),it(n,Fr,0,-.066,0,.093,.071,.092),dt(n,16754738,.863,.062,-.123,.072,.68);let i=T(o,-3.472,1.028,-.771);i.name="Miniature winter village";let r=T(i);r.rotation.y=R/2;for(let[c,l,h,u]of[[.19,.022,.045,Vt],[.177,.052,.023,w],[.159,.075,.031,Jl]])mt(r,u,c,c+.005,h,0,l,0,38);it(r,zd,0,.218,0,.175,.175,.175,38),I(r,Xt,.124,.12,.072,-.032,.147,0,.014,.004,3);for(let c of[-1,1]){let l=k(r,Zt,.106,.012,.099,-.032+.035*c,.234,0);l.rotation.z=-.81*c,k(r,Fr,.019,.028,.008,-.032+.028*c,.166,.037)}for(let c=0;c<3;c++)mt(r,Zt,.002,.049-c*.008,.1,.085,.151+c*.047,.017,12);for(let c=0;c<37;c++){let l=c*2.4,h=.1+.259*(c/37),u=Math.sqrt(.159**2-(h-.211)**2)*.93;it(r,Zt,u*A(l),h,u*L(l),.003,.003,.003,5)}dt(r,16758850,.376,0,.132,.06,.37);let s=T(o,-3.382,2.279,-.323);for(let c=0;c<4;c++){let l=[];for(let h=0;h<=13;h++){let u=h/13,f=S(.073*A(u*5+c)+.082,.146-u*(.959+c*.087),.009+c*.059+.059*L(u*5+c));l.push(f),it(s,[Kn,Sn,jn][(c+h)%3],f.x,f.y,f.z,.032,.065,.013,10).rotation.set(.593,1.25,.608*(h%2===0?-1:1))}ft(s,Sn,l,.004,!1,22)}let a=T(o,-2.74,1.208,1.291);Nt(a,w,[[0,0],[.113,.003],[.119,.017],[.112,.037],[0,.038]],0,0,0,32),mt(a,Fr,.062,.072,.161,0,.104,0),it(a,Zt,0,.207,0,.024,.051,.022);for(let c=0;c<23;c++){let l=c*$/23;et(a,lt,S(.101*A(l),.029,.101*L(l)),S(.105*A(l+.18),.254,.105*L(l+.18)),.005,.005,5)}for(let c=0;c<10;c++)j(a,w,.105,.005,0,.031+c*.025,0,24,5).rotation.x=R/2;dt(a,16751146,.462,0,.182,0,.74)}var Ta=oe(42107),In="#8ef3de",Vi="#ffc180",Or="#effffb",kd=F(1057066,{specular:1915457});function Vd(o,t,e,n){o.fillStyle="#041420",o.fillRect(0,0,t,e);let i=o.createRadialGradient(t*.45,e*.69,7,t*.45,e*.69,t*.52);i.addColorStop(0,"#104349"),i.addColorStop(1,"#04101b"),o.fillStyle=i,o.fillRect(0,0,t,e),o.strokeStyle="#24505a",o.lineWidth=1;for(let a=0;a<t;a+=32)o.beginPath(),o.moveTo(a,0),o.lineTo(a,e),o.stroke();for(let a=0;a<e;a+=32)o.beginPath(),o.moveTo(0,a),o.lineTo(t,a),o.stroke();function r(a,c,l,h,u,f=2){o.beginPath(),o.strokeStyle=u,o.lineWidth=f,o.moveTo(a,c),o.lineTo(l,h),o.stroke()}function s(a,c,l,h=In,u=21){o.fillStyle=h,o.font="bold "+u+"px Consolas, monospace",o.fillText(a,c,l)}if(s(["METEOR   /   RADIANT","EARTH   /   ORBIT  01","FLIGHT   /   E.V.A.","LUNA   /   RELAY","METEOR   /   AMPLITUDE"][n+2],23,33,Or,23),s("N O E L    +    1 2 . 2 5",447,33,Vi,18),r(20,49,747,49,"#428889"),Math.abs(n)===1){for(let u=0;u<4;u++)o.beginPath(),o.strokeStyle=u===3?Vi:"#488899",o.lineWidth=u===3?2:1.6,o.ellipse(230,177,107+u*25,44+u*10,-.31,0,$),o.stroke();let h=o.createRadialGradient(204,131,8,230,177,89);h.addColorStop(0,n<0?"#3f96b8":"#aaa68d"),h.addColorStop(1,"#102636"),sn(o,230,177,85),o.fillStyle=h,o.fill(),o.strokeStyle=In,o.lineWidth=3,o.stroke(),o.save(),o.translate(230,177),o.rotate(.25);for(let u=-3;u<=3;u++){o.beginPath(),o.strokeStyle="#b9fff5a6",o.lineWidth=1,o.ellipse(0,0,85*(Math.abs(u)+.1)/4,85,0,0,$),o.stroke();let f=85*u/4,d=Math.sqrt(7225-f*f);r(-d,f,d,f,"#ade7f196",1.4)}o.restore();for(let u=0;u<3;u++)sn(o,358-u*123,84+u*82,6),o.fillStyle=Vi,o.fill();s(n<0?"ALTITUDE":"RANGE",458,96,In,20),s(n<0?"408.25 KM":"384 400 KM",456,142,Or,42),s(n<0?"VELOCITY   7.67 KM/S":"PHASE    + 68.3°",458,185,Vi,21);for(let u=0;u<38;u++)o.fillStyle=u>31?"#143742":u%5?In:Or,o.fillRect(458+7.15*u,227,4,22+6*A(u*2.91))}else{for(let a=0;a<76;a++){let c=23+Ta()*714,l=65+Ta()*198;sn(o,c,l,Ta()*1.8+.4),o.fillStyle="#91edea",o.fill()}for(let a=0;a<3;a++){let c=a===1?Vi:a===2?"#7fadc5":In;o.strokeStyle=c,o.lineWidth=2.4,o.beginPath();for(let l=0;l<=325;l++){let h=14+25*Math.exp(-((l-212)**2)/1108)+32*Math.exp(-((l-61)**2)/533),u=164+(a-1)*31+h*(A(l*.062+a*3.5)+A(l*.134+a*3.2)*.43+A(l*1.74)*.21);o.lineTo(l*1.6+20,u)}o.stroke()}r(560,63,560,259,"#37767a"),s("TRACKING",591,104,Vi),s("流 星 雨",588,163,Or,36),s("ACTIVATE",593,215,In,24)}for(let a=1;a<e;a+=4)o.fillStyle="#000b1220",o.fillRect(0,a,t,1)}function Gd(o,t){let e=T(o);for(let n=0;n<9;n++){let i=(n-4)*.086;I(e,an,.073,.058,.021,i,-.232,.051,.011,.005,2),I(e,(n+t+3)%4?Gt:qt,.059,.04,.02,i,-.232,.067,.008,.004,2),n%2&&k(e,n===3?Fe:Tn,.027,.005,.007,i,-.224,.079)}for(let n of[-1,1]){$l(e,.547*n,.088,.049,.81*n+.31*t);for(let i=-1;i<2;i++){let r=.547*n+i*.052;W(e,an,.021,r,-.099,.046,.022),et(e,Gt,S(r,-.099,.056),S(r,-.099+.018*n,.093),.006),W(e,i===1?wn:bn,.009,r,-.099+.018*n,.094,.015)}for(let i=-1;i<=1;i++)k(e,i===n?Fe:$t,.039,.016,.007,.552*n+i*.059,-.214,.048)}}function Hd(o,t){let e=t.airlock=T(o,0,1.06,.135);e.userData.keep=!0,e.name="EVA • 出舱",e.rotation.x=-.24,e.scale.set(.837,.813,.803);for(let i of[-1,1])W(e,ut,.065,i*.549,-.047,-.024,.102,24),et(e,w,S(.45*i,-.044,-.045),S(.45*i,-.205,-.214),.031,.033);I(e,ut,1.142,.42,.112,0,0,0,.128,.022,10),at(e,w,1.128,.402,.11,.029,.05,0,0,.042),ae(e,Fe,1.072,.351,.09,.012,0,0,.065),I(e,kd,1.044,.326,.036,0,0,.058,.086,.016,9);let n=typeof document>"u"?new te:Wd();typeof document>"u"&&(n.userData.exit=!0),we(e,K(16777215,{alphaTest:.3,map:n}),1.047,.326,0,0,.078),Tt(e,!0)}function Wd(){return St(1024,304,(o,t,e)=>{Os(o,0,0,t,e,76),o.clip();let n=o.createLinearGradient(0,0,0,e);n.addColorStop(0,"#12545c"),n.addColorStop(.48,"#08343c"),n.addColorStop(1,"#052636"),o.fillStyle=n,o.fillRect(0,0,t,e),o.lineWidth=10,o.strokeStyle=In,o.lineCap="round",o.lineJoin="round",sn(o,182,152,98),o.stroke(),o.beginPath(),o.moveTo(182,200),o.lineTo(182,95),o.moveTo(129,145),o.lineTo(182,92),o.lineTo(235,145),o.stroke(),o.fillStyle=Or,o.font="bold 170px Microsoft YaHei, sans-serif",o.fillText("出 舱",359,188),o.fillStyle=In,o.font="bold 35px Consolas, monospace",o.fillText("E V A   /   0 1",373,256);for(let i=0;i<3;i++)o.fillStyle=i===0?"#91ffe5":"#54aeab",o.fillRect(862,88+i*50,72,26)})}function Ql(o,t){let e=T(o,0,2.139,-3.968);e.name="03 • Bay window";let n=7.12,i=3.227,r=.858;En(e,Ut,8.09,4.33,n,i,r,0,-.1,1.33,.203);let s=(l,h,u,f,d)=>at(e,l,n+h*2,i+h*2,r+h,u,f,0,0,d,22);s(gt,.177,.31,.26,.055),s(bn,.128,.22,.36,.118),s(lt,.12,.17,.12,.299),s(Dt,.106,.125,.119,.336),s(w,.046,.038,.081,.398),s(an,-.012,.078,.386,.177),ae(e,Jt,n-.031,i-.031,r-.015,.0132,0,0,.385,.016,25),s(gt,-.089,.099,.174,.156),ae(e,Gt,n-.217,i-.217,r-.108,.033,0,0,.227,.042,20),s(Ut,-.179,.095,.384,-.035),ae(e,he,n-.38,i-.38,r-.19,.009,0,0,.172,.008,24,6),s(ut,-.253,.064,.335,-.093);for(let l of[-1,1]){for(let h=0;h<9;h++){let u=R/2*(h+.5)/9,f=l*(n/2-r+(r+.107)*L(u)),d=i/2-r+(r+.107)*A(u),p=T(e,f,d,.407);p.rotation.z=l*(u-R/2),h===1||h===7?(I(p,w,.106,.197,.053,0,0,0,.018,.01),I(p,Rt,.065,.134,.021,0,0,.024,.019,.007,4),W(p,X,.015,0,.047,.04),W(p,X,.015,0,-.047,.04)):W(p,X,.014,0,0,0,.043,6)}for(let h=0;h<3;h++){let u=T(e,3.5*l,-.58+h*.61,.395);at(u,w,.135,.434,.061,.034,.05,0,0,0,5),I(u,ut,.117,.4,.04,0,0,0,.05),I(u,Fe,.043,.231,.036,0,0,.024,.022,.005)}}let a=we(e,K(16777215,{transparent:!0,side:Et,blending:re,depthWrite:!1,map:St(1536,768,(l,h,u)=>{let f=l.createLinearGradient(0,0,0,u);for(let[d,p]of[[0,"#85d6ff44"],[.21,"#93b3ec05"],[.39,"#3273bf00"],[.76,"#167bcc03"],[1,"#4791fc2d"]])f.addColorStop(d,p);l.fillStyle=f,l.fillRect(0,0,h,u);for(let[d,p]of[[139,.031],[262,.018],[1332,.022],[1240,.012]]){l.save(),l.translate(d,0),l.transform(1,0,-.44,1,0,0);let m=l.createLinearGradient(0,0,102,0);m.addColorStop(0,"rgba(204,228,255,"+p+")"),m.addColorStop(1,"rgba(120,203,250,0)"),l.fillStyle=m,l.fillRect(0,0,102,u),l.restore()}})}),n-.128,i-.11,0,0,.002);a.renderOrder=-1;let c=T(o,0,0,-3.49);c.name="04 • Flight deck",Lt(c,gt,7.15,.922,.172,0,.099,-.018,.132,.028),I(c,an,7.051,.69,.78,0,.385,-.044,.146,.039),Lt(c,Dt,7.176,.97,.147,0,.714,-.034,.183,.038,10),Lt(c,w,7.161,.976,.036,0,.681,-.033,.176,.009,10);for(let l=-2;l<=2;l++){let h=T(c,l*1.36,0,0);if(I(h,Xt,1.342,.574,.131,0,.406,.327,.097,.031),I(h,ti,1.263,.487,.054,0,.409,.409,.088,.014),at(h,lt,1.189,.423,.069,.022,.024,0,.402,.431,5),I(h,ut,1.063,.318,.038,0,.397,.433,.076,.007),l)for(let f=-9;f<=9;f++){let d=f*.051;k(h,f===-9||f===9?w:gt,.022,.246,.022,d,.393,.463).rotation.y=.36,f%4===0&&k(h,$t,.008,.151,.007,d+.018,.397,.46)}else{for(let f of[-1,1])for(let d=0;d<4;d++)k(h,d===2?Tn:Gt,.159,.015,.02,.354*f,.325+d*.045,.464);ve(h,.463,.218,0,.397,.459,[["NOEL",.5,.325,.392],["O R B I T",.5,.755,.19]],null,512)}Al(h,X,1.155,.359,0,.405,.451),I(h,$t,.74,.019,.018,0,.094,.443,.008,.003);let u=T(h,0,.966,.018+.049*l*l);if(u.rotation.order="YXZ",u.rotation.y=-.09*l,u.rotation.x=-.685,I(u,gt,1.358,.692,.158,0,.015,-.047,.075,.035),I(u,ut,1.308,.618,.043,0,.006,.021,.059,.01),l){let f=T(u,0,.052,.052);f.userData.keep=!0,f.name="Meteor control "+l,t.panels.push(f),I(f,w,.943,.426,.073,0,0,-.011,.055,.019),I(f,an,.91,.399,.047,0,0,.013,.048,.012),we(f,K(16777215,{map:St(768,294,(d,p,m)=>Vd(d,p,m,l))}),.852,.332,0,0,.04)}else Hd(h,t);l&&Gd(u,l)}Kl(c,t)}var Gi=K(16772273),wa=F(16775390),Xd=F(1139025),Aa=F(1321017),Br=F(9643830),ue=Jn(14391360);function tc(o,t,e,n,i,r,s,a){let c=T(o,e,n,.401);c.userData.keep=!0,c.rotation.z=t==="sock"?.071:-.074,c.name="Flight note • "+t;let l=St(640,260,h=>{h.fillStyle="#ffebbc",h.fillRect(0,0,640,260),h.lineWidth=5,h.strokeStyle="#b8834c",h.strokeRect(14,14,612,232),h.fillStyle=a,h.font="bold 35px Microsoft YaHei",h.textAlign="center",h.fillText("✦    星 夜 号   /   "+(t==="sock"?"01":"02")+"    ✦",320,73),h.fillStyle="#533327",h.font="bold 47px Microsoft YaHei",h.fillText(s[0],320,148,574),h.fillText(s[1],320,215,565)});return we(c,K(16777215,{map:l}),i,r,0,0,.005),k(c,ue,i+.025,r+.022,.018,0,0,-.011,.009),ce(c,Br,.025,0,r*.5-.02,.021),c}function qd(o,t,e){let n=T(o,t,e,.654);n.userData.keep=!0,n.name="The solstice snow globe",mt(n,Aa,.345,.383,.09,0,-.321,0,64),mt(n,Br,.322,.343,.105,0,-.243,0,64);for(let[m,g]of[[-.363,.379],[-.289,.348],[-.214,.331]])on(n,ue,g,.012,0,m,0).rotation.x=R/2;let i=T(n);i.userData.keep=!0;let r=T(i);r.userData.keep=!0,ce(r,wa,.298,0,-.172,0).scale.y=.072;let s=T(r,.025,-.124,.021);k(s,Br,.171,.112,.133,0,0,0,.009);let a=T(s,0,.058,0);for(let m of[-1,1])k(a,Aa,.134,.021,.177,.048*m,.034,0,.003).rotation.z=-m*.633,k(a,wa,.14,.015,.181,.051*m,.046,0,.004).rotation.z=-m*.633;k(s,Br,.024,.082,.024,.057,.117,-.031);for(let m=-1;m<=1;m++)k(s,m?Gi:ue,.031,m?.038:.068,.009,.053*m,m?.014:-.012,.068,.003);for(let[m,g,_]of[[-.166,.012,1],[.157,-.07,.824],[-.055,-.167,1.31],[.157,.094,.54]]){for(let v=0;v<3;v++){let y=-.077+v*.066*_,x=(.163-.021*v)*_,b=(.078-.013*v)*_;mt(r,Xd,.001,b,x,m,y,g,14),mt(r,wa,.001,b*.816,x*.829,m,y+x*.126,g,14)}ce(r,Gi,.009,m,-.065+.197*_,g)}let c=ce(r,Gi,.038,.136,.127,-.071);dt(c,16767609,3.5,0,0,0,.48),Tt(r,!0);let l=Jn(10738426);l.reflectivity=.25,l.opacity=.14,l.transparent=!0,l.depthWrite=!1,l.shininess=106,Y(i,new Wt(.346,60,42),l);let h=K(15203583,{transparent:!0,opacity:.76,depthWrite:!1});for(let[m,g,_]of[[-.136,.184,.068],[-.205,.118,.024],[.236,-.066,.031]]){let v=ce(i,h,1,m,g,Math.sqrt(.12110399999999999-m*m-g*g));v.scale.set(_*.34,_,.004),v.lookAt(v.localToWorld(S(m,g,1))),v.rotation.z=-.57}let u=on(i,h,.343,.003,0,0,.005),f=new _t(new Float32Array(567),3),d=new ot;d.setAttribute("position",f);let p=new Ti(d,new zn({color:16776433,size:.009,transparent:!0,depthWrite:!1,opacity:.95}));return p.raycast=()=>{},p.frustumCulled=!1,i.add(p),Tt(n,!0),Yd(n,i,r,u,p)}function Yd(o,t,e,n,i){let r=i.geometry.attributes.position,s=0,a=0;return{o,parts:[o,t,e,n,i],start(){a=6.7},step(c,l){a=Math.max(0,a-l);let h=Pi(a/5),u=6.7-a;t.rotation.z=.187*A(u*13)*Math.exp(-u*2.65),s+=l*(.061+h*1.84),e.rotation.y=s,n.rotation.y=.29*A(c*.27);for(let f=0;f<r.count;f++){let d=(f*.618033989+.01)%1,p=.303*Math.sqrt(d),m=Math.sqrt(.104-p*p),g=Math.max(-.182,-m),_=(1+(f*.2771-Zd(c,f)-s*.103)%1)%1,v=f*2.392+s*1.1+c*.11+_*.85;r.setXYZ(f,p*L(v),g+(m-g)*_,p*A(v))}r.needsUpdate=!0},get busy(){return a>0}}}var Zd=(o,t)=>o*(.044+.007*(t%9));function ec(o,t,e){if(t<0){e.socksNote=tc(o,"sock",-2.212,1.387,1.26,.43,["如果点五次袜子","会发生什么呢？"],"#953e37");return}k(o,Aa,2.478,.116,.643,-1.611,.995,.533,.025),k(o,ue,2.499,.029,.661,-1.611,1.047,.53,.011),e.crystal=qd(o,-2.243,1.439);let n=e.chimes=T(o,-1.398,1.974,.445);n.userData.keep=!0,on(n,ue,.201,.011,0,.049,.02).rotation.x=R/2;for(let s=0;s<6;s++){let a=.193*L(s*R/3),c=.193*A(s*R/3),l=.225+.08*L(s*1.7);mt(n,ue,.003,.003,.223,a,-.058,c,6),mt(n,s%2?Gi:ue,.019,.024,l,a,-.123-l/2,c,12),ce(n,ue,.024,a,-.145-l,c)}ft(n,ue,[S(0,.17,0),S(-.199,.045,0),S(-.199,.044,.016)],.006),ft(n,ue,[S(0,.17,0),S(.199,.045,0),S(.199,.044,.016)],.006),ce(n,Br,.059,0,-.264,0),Tt(n,!0);let i=e.orbitCharm=T(o,-.735,1.712,.454);i.userData.keep=!0,on(i,ue,.236,.014,0,0,0),on(i,Gi,.219,.004,0,0,0);for(let s=0;s<8;s++)ce(i,ue,.022,.24*L(s*R/4),.24*A(s*R/4),0);let r=mt(i,ue,.007,.007,.18,0,.33,0,8);ce(i,Jn(4819097),.127,0,0,0);for(let s=0;s<3;s++)on(i,s===1?Gi:ue,.16+s*.012,.005,0,0,0).rotation.set(1.25,0,-.27,"ZXY");Tt(i,!0),e.globeNote=tc(o,"globe",-2.248,2.173,1.052,.378,["摇一摇水晶球","把极光送到窗外"],"#28665a")}var ei=oe(271224),nc=[Ut,qt,_a,zi,cn,gt,$n,Qn,ti,Vt,Ee],JM=F(16768676,{specular:1643011}),Jd=F(14992267,{specular:1249807}),sc=F(2840694),$M=F(7782854),$d=F(16103010),KM=F(726829),Kd=new Wt(1,8,5);function ic(o,t,e,n,i,r){Y(o,Kd,t,e,n,i).scale.setScalar(r)}function jd(o,t,e,n){let i=new Hn(e,{depth:.06,bevelSegments:3,steps:1,bevelSize:.024,bevelThickness:.037,curveSegments:6}),r=i.attributes.position,s=i.attributes.uv;for(let a=0;a<r.count;a++)s.setXY(a,(r.getX(a)+.16)*1.36,(r.getY(a)+.26)*1.36);return Y(o,i,t,0,0,n-.03)}var He=new rn;He.moveTo(-.105,.165);He.lineTo(-.117,-.116);He.bezierCurveTo(-.123,-.211,-.052,-.277,.032,-.263);He.lineTo(.239,-.222);He.bezierCurveTo(.328,-.2,.292,-.083,.223,-.074);He.lineTo(.141,-.074);He.quadraticCurveTo(.096,-.071,.102,-.003);He.lineTo(.112,.165);He.closePath();var jM=K(16771780);function Qd(o,t,e,n,i){W(o,Rt,.052,e+.039,n+.309,i-.036,.082,20),W(o,w,.032,e+.039,n+.309,i+.014,.039,18);let r=T(o,e,n,i);r.rotation.z=-.16,r.userData.keep=!0,r.name="Stocking "+(t+1);let s=[Oi,Qn,Lr,Oi][t%4];jd(r,s,He,0),it(r,ln,.253,-.154,.003,.083,.103,.081,19).rotation.z=.21,it(r,ln,-.065,-.194,.001,.075,.077,.069,17),I(r,ln,.326,.122,.169,0,.18,0,.054,.046);for(let c=0;c<13;c++){let l=c/12-.5,h=k(r,c%4===2?bn:ln,.016,.096,.016,.278*l,.18,.081-.013*(l*2)**8,.007);h.scale.y=1-.13*(2*l)**8}I(r,s,.279,.027,.154,0,.105,0,.012,.008);for(let c=0;c<10;c++){let l=.012+.021*c;k(r,ln,.013,.005,.005,l,-.218+.189*l,.058).rotation.z=.186}let a=j(r,w,.056,.008,0,.266,-.01,20,5);if(a.scale.x=.56,t%2===0)Ft(r,t%4===0?X:Ee,.092,.019,0,-.018,.073,5,.47),ic(r,w,0,-.018,.095,.012);else for(let c=0;c<6;c++){let l=T(r,0,-.012,.071);l.rotation.z=R/3*c,k(l,Ee,.011,.08,.009,0,.039,0);for(let h of[-1,1])k(l,Ee,.008,.038,.01,.012*h,.047,0).rotation.z=-h*.71}for(let c of[-1,1])for(let l of[-1,1])ic(r,ln,.092*c,.066*l-.01,.065,.007);return r}function tp(o,t,e,n,i,r){let c=T(o,t,e,r);I(c,ut,n+.089,i+.088,.077,0,0,-.064,.095);let l=Mt(c,zi,96,64,(h,u)=>{let f=Math.abs(A((h*6+u*4)*R/2)),d=Math.abs(A((h*6-u*4)*R/2)),p=Di(Math.min(1-h,h,1-u,u)*21);return[(h-.5)*n,(u-.5)*i,-.014+(.026+.058*(f*d)**.6)*p,2*h,u]});for(let h=1;h<6;h++)for(let u=1;u<4;u++)(h+u)%2===0&&W(c,w,.021,(h/6-.5)*n,(u/4-.5)*i,.006,.055,12);ae(c,lt,n+.016,i+.016,.053,.018,0,0,-.016)}var ep=["ATLAS","LUNA","EARTH","FABLES","NOËL","WISH","MARS","LIGHT","STARS","ARCTIC","ORBIT","OCEAN"],np=F(16307353,{alphaTest:.42,map:St(1536,512,(o,t,e)=>{for(let n=0;n<12;n++){let i=n*128+64;o.save(),o.translate(i,256),o.rotate(R*.5),o.fillStyle="#fff",o.font="bold 69px Georgia, serif",o.textAlign="center",o.textBaseline="middle",o.fillText(ep[n],0,0,465),o.restore()}})});function oc(o,t,e,n,i,r,s,a,c=0){let l=T(o,t,e,n),h=nc[a%nc.length];l.rotation.z=c,k(l,Jd,i*.81,r-.02,s-.013,0,r/2,-.004);for(let f of[-1,1])k(l,h,.009,r,s,f*(i*.5-.005),r*.5,0);let u=I(l,h,i,r,.042,0,r*.5,s*.5-.01,.014,.009,2);for(let f of[.093,.14,.835,.881])k(l,f>.8?X:w,i*.89,.005,.003,0,r*f,s*.5+.012);if(h!==Ee){let f=new Ue(i*.69,r*.44),d=f.attributes.uv;for(let p=0;p<d.count;p++)d.setX(p,(d.getX(p)+a%12)/12);Y(l,f,np,0,r*.512,s*.5+.013),i>.089&&Ft(l,w,.018,.004,0,r*.212,s*.5+.014,4)}return l}function Ge(o,t,e,n,i,r,s=!0){let a=t;for(let c=0;c<i;c++){let l=.055+.052*ei(),h=.282+.175*ei(),u=.223+.073*ei();oc(o,a+l/2,e,n+ei()*.039,l,h,u,(r+Math.floor(ei()*8)+c*3)%12,c===i-1&&s?-.183:0),a+=l+.008}return a}function Qs(o,t,e,n,i){for(let r=0;r<3;r++){let s=.052+r*.008,a=.42-r*.025,c=T(o,t,e+s*.5,n);c.rotation.y=(r-1)*.096,oc(c,a*.5,0,0,s,a,.264,i+r,R*.5),e+=s+.003}}function rc(o,t,e,n,i=1){let r=T(o,t,e,n);r.scale.setScalar(i),Nt(r,Ee,[[0,0],[.112,0],[.126,.019],[.157,.189],[.168,.202],[.167,.226],[.152,.232],[.142,.204],[0,.194]],0,0,0,28);for(let s=0;s<3;s++)j(r,s===2?w:Ut,.155+s*.003,.005,0,.176+s*.014,0,28,5).rotation.x=R/2;mt(r,Vt,.141,.141,.017,0,.205,0,26);for(let s=0;s<16;s++){let a=T(r,0,.195,0),c=.26+ei()*.14;a.rotation.y=s*2.4,Mt(a,[jn,Kn,Sn][s%3],4,8,(l,h)=>{let u=A(h*R)**.63;return[(l-.5)*(.136-s*.002)*u,c*h*(.64+s*.063)-.14*h**4,.021+(.291-s*.015)*h+.026*(2*l-1)**2*u+.035*h**3]}).material.side=Et}}function Ea(o,t,e,n,i=1,r=Ee){let s=T(o,t,e,n);s.scale.setScalar(i),Nt(s,r,[[0,.006],[.086,.006],[.103,.018],[.11,.051],[.114,.19],[.11,.2],[.1,.202],[.097,.173],[.091,.04],[0,.039]]),j(s,w,.109,.006,0,.198,0,34,5).rotation.x=R/2,mt(s,Vt,.096,.095,.006,0,.179,0,32),j(s,r,.064,.014,.113,.114,0,24,8).scale.x=.91,Ft(s,r===qt?X:lt,.043,.009,0,.113,.113,5,.48);for(let a=0;a<4;a++)it(s,ln,.039*A(2.4*a),.183+.014*ei(),.034*L(a*2.4),.024,.016,.025,10)}function ip(o,t,e,n,i){let r=T(o,t,e,n);Nt(r,Vt,[[0,0],[.214,0],[.213,.039],[.178,.055],[.177,.083],[0,.083]]),mt(r,w,.191,.201,.024,0,.052,0),Nt(r,w,[[.112,.083],[.096,.099],[.025,.118],[.011,.213]]),it(r,$d,0,.29,0,.098,.098,.098,24),j(r,w,.116,.011,0,.29,0,36,6).rotation.x=.65;let s=T(r,0,.283,0);s.userData.keep=!0,s.name="Orrery";for(let[h,u]of[.173,.269,.319].entries()){let f=T(s);f.rotation.z=.42-h*.26,f.rotation.y=1.25*h,j(f,X,u,.0048,0,0,0,42,5).rotation.x=R/2;let d=T(f,u,0,0);d.rotation.z=-.26;let p=h===2?.044:.052;it(d,[$n,cn,sc][h],0,0,0,p,p,p,16),h===1&&(j(d,w,.083,.01,0,0,0,26,6).rotation.x=R/2)}let a=I(r,w,.322,.072,.04,0,.054,.212,.02);a.userData.keep=!0;let c=dt(s,10349311,.9,0,0,0,.79);c.visible=!1,i.orbLight=c,ve(r,.296,.051,0,.054,.234,[["S T A R   M A P",.5,.526,.82,"#512614"]],null,512,!0),i.orrery=s,i.orreryButton=a,Tt(s,!0);let l=Y(s,new Wt(.312,18,12),new ze({visible:!1}));l.scale.y=.635,l.name="Orrery pick volume"}function rp(o,t,e,n,i){let r=T(o,t,e,n);for(let c of[-1,1])et(r,w,S(.091*c,0,0),S(.057*c,.077,0),.015),it(r,lt,.102*c,.361,0,.078,.041,.052,14).rotation.z=-c*.47;let s=T(r,0,.185,0);W(s,Ut,.192,0,0,.015,.117,48),W(s,Ee,.16,0,0,.076,.038,50),j(s,w,.167,.019,0,0,.088,56);for(let c=0;c<12;c++){let l=$*c/12;k(s,Vt,.007,.021,.008,.135*A(l),.135*L(l),.101).rotation.z=-l}let a=[];for(let[c,l]of[.071,.119,.138].entries()){let h=T(s,0,0,.107+.005*c);h.userData.keep=!0,k(h,c===2?qt:ut,c===2?.004:.011,l+.019,.005,0,(l-.019)/2,0),a.push(h)}W(s,X,.019,0,0,.124,.013),i.clock=a}function sp(o,t,e,n){let i=T(o,t,e+.238,n);i.rotation.z=.285,et(i,lt,S(-.28,0,0),S(.224,0,0),.065,.097,32),et(i,gt,S(.211,0,0),S(.316,0,0),.113,.114,32),et(i,sc,S(.31,0,0),S(.317,0,0),.098,.096,32);for(let[r,s]of[[-.283,.076],[-.091,.088],[.171,.104],[.293,.124]])et(i,w,S(r,0,0),S(r+.025,0,0),s,s,22);for(let r of[-1,1])et(o,Rt,S(t+.195*r,e,n),S(t,e+.248,n),.019,.022)}function op(o,t,e){let i=T(o,1.603,0,0);I(i,Dt,2.83,2.707,.169,0,1.697,.21,.174,.051),I(i,Ut,2.687,1.961,.082,0,1.948,.302,.124,.027),at(i,w,2.672,1.984,.144,.027,.024,0,1.946,.347);for(let r of[-1,1])I(i,Mn,.144,2.528,.301,r*1.334,1.685,.411,.059,.022),I(i,w,.024,2.172,.031,r*1.334,1.69,.566,.012);for(let r=0;r<3;r++){let s=T(i,0,1.027+r*.602,0);Yn(s,3.44,.51,0,.438,.348,.55),Yn(s,3.81,.32,0,.006,.347,.51),Lt(s,Dt,2.652,.427,.093,0,-.046,.484,.036,.016),I(s,w,2.564,.018,.022,0,-.038,.697,.009),I(s,Jt,2.445,.014,.026,0,-.084,.671,.007,.004);for(let a of[-1,1])W(s,w,.019,a*1.27,-.04,.714);t===-1&&r===0&&(Ge(s,-.642,0,.49,4,1),Qs(s,-.02,0,.507,3),Ea(s,-.041,.182,.5,.9,qt),rc(s,.58,0,.472,.834),Ge(s,.801,0,.5,3,0,!1)),t===-1&&r===1&&(rp(s,-.949,0,.477,e),Ge(s,-.651,0,.49,9,4),Qs(s,.565,0,.502,5),Ge(s,.869,0,.51,4,7,!1)),t===-1&&r===2&&(Ge(s,-1.237,0,.49,10,6),sp(s,.18,0,.511),Ge(s,.672,0,.497,5,5,!1)),t===1&&r===0&&(Qs(s,-.961,0,.503,1),Ge(s,-.623,0,.5,10,9),Ea(s,.605,0,.532,1.22),Ea(s,.985,0,.508,1.1,$n)),t===1&&r===1&&(Ge(s,-1.242,0,.498,7,2),Lt(s,Dt,.689,.593,.063,.015,-.034,.61,.183,.015),Lt(s,w,.669,.559,.019,.015,-.03,.637,.172,.007),ip(s,.015,0,.687,e),Ge(s,.526,0,.505,7,3,!1)),t===1&&r===2&&(rc(s,-.917,0,.472,.926),Ge(s,-.576,0,.486,12,6),Qs(s,.898,0,.498,1))}Lt(i,Xt,2.812,.391,.141,0,2.925,.448,.054,.014),I(i,Jt,2.551,.024,.038,0,2.835,.585,.012);for(let r=-1;r<=1;r++){let s=r*.848;I(i,Mn,.824,.496,.224,s,.679,.411,.075,.016),at(i,Rt,.751,.424,.052,.027,.033,s,.679,.532,5),I(i,w,.167,.057,.024,s,.711,.546,.018),I(i,Vt,.116,.017,.038,s,.707,.559,.008)}}function ac(o,t){for(let e of[-1,1]){let n=T(o,4*e,0,0);n.rotation.y=-e*R/2,n.name=e===-1?"05 • Port berths":"06 • Starboard library";for(let[r,s,a,c,l]of[[.092,.194,.204,.218,ut],[.212,.067,.213,.228,w],[.27,.028,.212,.242,$t],[.32,.068,.206,.201,Xt],[3.02,.117,.284,.198,Dt],[2.945,.027,.33,.117,w]])k(n,l,7.913,s,c,0,r,a);for(let r=-1;r<2;r++){let s=r*3.28;I(n,Ut,.238,2.892,.206,s,1.584,.253,.084,.03);for(let a of[-1,1])I(n,lt,.024,2.635,.022,s+a*.083,1.63,.356,.01);for(let a of[.55,2.657])W(n,w,.058,s,a,.369,.048,18),W(n,ut,.029,s,a,.397,.02,6);I(n,Xt,.352,.302,.265,s,.444,.252,.085,.04),I(n,Xt,.352,.392,.311,s,2.88,.251,.085,.04),Ft(n,X,.085,.021,s,2.854,.431,4)}let i=-1.633;I(n,Mn,2.875,2.574,.088,i,1.665,.124,.146,.035),tp(n,i,1.641,2.619,1.581,.216);for(let r=-1;r<2;r++){I(n,Dt,.861,.364,.085,i+r*.893,.596,.257,.055,.015),at(n,lt,.765,.268,.051,.029,.024,i+r*.893,.596,.296,4);for(let s=-4;s<=4;s++)k(n,Vt,.016,.185,.011,i+r*.893+s*.071,.596,.307)}if(et(n,w,S(-2.981,e<0?2.308:2.136,.311),S(-.29,e<0?2.308:2.136,.311),.026,.026,20),ec(n,e,t),e<0)for(let r=0;r<4;r++){let s=Qd(n,r,-2.857+r*.481,2.002,.376);t.socks.push(s),Yn(n,.526,.85,-2.829+r*.481,1.94,.291,.54)}I(n,Ut,2.636,.363,.078,i,2.669,.242,.121,.023),at(n,w,2.545,.284,.11,.021,.023,i,2.666,.289),ve(n,1.481,.195,i,2.665,.288,[[e<0?"P O L A R I S    /    0 1":"C A P E L L A    /    0 2",.5,.512,.53,"#ffdb86"]],null,768,!0);for(let r of[-1,1])for(let s=0;s<3;s++)Ft(n,s===1?Zt:X,s===1?.069:.038,.012,i+r*(.823+s*.127),2.66,.308,4,.32);op(n,e,t)}}var ne=oe(82247),to=F(9177126,{name:"Crimson velvet",specular:7683126,shininess:12,side:Et,map:St(256,256,(o,t,e)=>{o.fillStyle="#efedef",o.fillRect(0,0,t,e),Bs(o,t,e,.123,3)})}),no=F(14917707,{specular:16770713,shininess:53}),lc=K(16768911);lc.color.multiplyScalar(2.34);var ap=new Wt(1,8,6);function eo(o,t,e,n,i,r){let s=Y(o,ap,t,e,n,i);return s.scale.setScalar(r),s}function lp(o,t,e,n,i=1){let r=T(o,t,e,n);r.scale.setScalar(i),Nt(r,w,[[.069,-.361],[.079,-.352],[.04,-.125],[.031,-.054],[.026,-.042],[0,-.042]],0,0,0,26);for(let s=0;s<24;s++){let a=$*s/24,c=.076+.011*ne(),l=.347+.026*ne();et(r,s%2?no:X,S(.029*A(a),-.057,.029*L(a)),S(c*A(a+.13),-l,c*L(a+.13)),.006,.009,5)}it(r,no,0,-.042,0,.058,.072,.057);for(let s of[-1,0,1])j(r,X,.051,.006,0,-.089+s*.011,0,25,5).rotation.x=R/2}function cp(o,t){let e=T(o,t*3.276,2.161,-3.469);e.name=(t>0?"R":"L")+" • Velvet drape";function n(r,s){let a=s-.48,c=Math.abs(a)*2,l=.262+(a>0?.64:.38)*c**.88,h=(7.36*r+.073*A(7*s+4*r)+.136*A(s*11+r))*$,u=A(h)*(.022+c*.031)+.017*A(h*2)*c+.018*L(h*.46)*c;return[t*(.165-(1-r)*l-.028*L(9*s)),-1.192+s*2.546+.023*L(7*r*$)*(1-s)**9,.024+u+.051*L(R*a)+.134*r]}Mt(e,to,122,63,n,t<0);for(let r of[.005,.026,.977])ft(e,r===.026?lt:no,Array.from({length:52},(s,a)=>S(...n(r,a/51)).add(S(0,0,.007))),.007,!1,58);for(let r=0;r<3;r++){let s=[];for(let a=0;a<=34;a++){let c=a/34;s.push(S(t*(.27-.46*c),.203-.299*c-.063*A(c*R)+.022*r,.249+.106*A(c*R)+.01*A(33*c+r)))}ft(e,r%2?no:X,s,.014,!1,42)}let i=T(e,-t*.182,-.073,.247);j(i,X,.051,.014,0,0,0,32),it(i,w,0,0,0,.023,.034,.024);for(let r of[-1,1]){let s=.184+.038*r;ft(i,w,[S(),S(.059*r,-.072,.047),S(.058*r,-s,.032)],.011,!1,16),lp(i,.058*r,-s,.032,.852)}}function hp(o,t,e,n,i,r){let s=T(o,t,e,n);s.scale.setScalar(i),s.rotation.set(.31,0,r),Nt(s,Fi,[[.075,-.123],[.105,-.124],[.114,-.116],[.111,-.106],[.093,-.092],[.076,-.032],[.072,.035],[.057,.076],[.024,.092],[0,.092]],0,0,0,44),Nt(s,Rt,[[.099,-.124],[.067,-.064],[0,.019]],0,0,0,32).material.side=Et;for(let a of[-.078,-.065,.026,.035])j(s,X,a>0?.074:.091,.004,0,a,0,36,6).rotation.x=R/2;it(s,w,0,-.108,0,.032,.033,.032);for(let a=0;a<12;a++){let c=a*R/6;eo(s,X,.079*A(c),-.04,.079*L(c),.007)}j(s,w,.026,.007,0,.107,0,18)}function up(o,t,e,n,i){let r=T(o,t,e,n);r.scale.setScalar(i);for(let s of[-1,1]){let a=function(l,h){let u=h*$,f=A(l*R*.73),d=.055+.118*f;return[s*(l*.346+.033*f*A(u)),d*L(u)+.082*l+.046*A(4*l)+.013*L(3*u),.005+.116*f*A(u)+.025*A(3*u)*l+.059*l]};Mt(r,to,24,36,a,s<0),ft(r,lt,Array.from({length:41},(l,h)=>S(...a(1,h/41))),.006,!0,48);let c=(l,h)=>[s*(.011+.21*A(1.96*h)+.094*h+(l-.5)*(.091+.103*h)),-.487*h+.098*(1-Math.abs(l*2-1))*h**6+.053*l*h,.031+.052*A(h*7+l)+.037*L(l*$)];Mt(r,to,12,31,c);for(let l of[.04,.968])ft(r,Rt,Array.from({length:29},(h,u)=>S(...c(l,u/28))),.004,!1,30);ft(r,w,[S(),S(s*.048,-.118,.128),S(s*.109,-.23+s*.033,.171)],.008,!1,12),hp(r,s*.109,-.313+s*.037,.19,1.053+s*.079,.22*s)}r.rotation.y=-Math.sign(t)*.555,it(r,to,0,.029,.067,.084,.102,.091);for(let s of[-1,1])ft(r,qt,[S(s*.06,.093,.085),S(s*.043,.017,.153),S(s*.049,-.051,.076)],.007)}var fp=St(512,384,(o,t,e)=>{o.lineCap="round";let n=(i,r,s,a,c,l)=>{o.strokeStyle=c,o.lineWidth=l,o.beginPath(),o.moveTo(i,r),o.lineTo(s,a),o.stroke()};n(9,195,482,189,"#795328",6);for(let i=0;i<124;i++){let r=ne(),s=6+r*443,a=(1-r*.67)*(49+106*ne());n(s,193,s+a*(.61+.36*ne()),193+a*(ne()>.5?1:-1)*(.66+.66*ne()),["#0a3023","#236245","#0c482c","#335f38","#6e8947","#3f7246","#2f5938"][i%7],2+ne()*3)}}),dp=F(16777215,{map:fp,side:Et,alphaTest:.34,specular:1054475});function pp(o,t,e,n,i){let r=T(o,t,e,n);r.scale.setScalar(i),r.rotation.x=.54,r.rotation.z=-.42,it(r,Xt,0,0,0,.071,.145,.071,12);for(let s=0;s<6;s++){let a=s/6;for(let c=0;c<7;c++){let l=$*c/7+s*.4,h=.067*A((.15+.86*a)*R),u=T(r,h*L(l),.085-.22*a,h*A(l));u.rotation.y=-l;let f=it(u,(c+s)%3===0?lt:Rt,0,0,0,.021,.054,.034,7);f.rotation.z=.736}}}function cc(o){for(let t of[-1,1]){cp(o,t);let e=T(o);e.name="Fir & bells "+t;let n=r=>S(t*(2.346+.881*Math.min(1,r*2.76)+.062*A(r*8)),3.465-.234*L(R*r*1.51)+.059*A(11*r),-3.168+4.583*r),i=[];for(let r=0;r<=66;r++){let s=r/66,a=n(s);i.push(a);let c=T(e,...a.toArray());for(let l=0;l<6;l++){let h=l*2.4+s*12.18,u=.055+.091*ne(),f=.213+.123*ne(),d=Y(c,new Ue(f*1.44,f*.81),dp,-t*.024,u*L(h),u*A(h));d.rotation.order="YXZ",d.rotation.y=-1.09*t+.93*A(h),d.rotation.z=.723*L(h)+.58*ne(),d.rotation.x=ne()*R}if(r%9===2&&pp(c,-t*.146,-.049,.101,.803),r%5===1)for(let l=0;l<5;l++)eo(c,Ir,-t*(.126+.046*L(l*2.51)),.047*A(l*2.51),.126+.016*ne(),.027+ne()*.015);if(r%2===0){let l=S(-t*(.14+.055*ne()),.104*L(r*1.271),.117+.092*A(r*.873));eo(c,r%6?lc:Zt,...l.toArray(),.016+.009*ne()),dt(c,16750122,.39,...l.toArray(),.63)}}ft(e,Lr,i,.096,!1,69),up(e,t*2.936,3.429,-1.174,1.028);for(let[r,s,a,c]of[[2.892,-1.442,2.867,.151],[3.099,-.588,2.948,.088]]){let l=T(e,r*t,a,s);l.rotation.y=-t*.36,et(l,w,S(0,c*.8,0),S(0,.694,0),.0038);for(let h=0;h<12;h++)eo(l,X,0,c+.04*h,0,.009);Nr(l,c)}}}var io=oe(65049),mp=[Kn,Sn,jn,$n];function gp(o,t,e,n,i){it(o,Ir,t,e,n,i,i,i,10),it(o,Ee,t-i*.25,e+i*.5,n+i*.78,i*.15,i*.15,i*.15,6)}function ro(o,t,e,n,i=1){let r=T(o,t,e,n);r.scale.setScalar(i);let s=(a,c,l)=>{let h=$*c,u=.024+.123*A(a*R*.86)+.021*a,f=u*(1+.061*L(5*h))*L(h);return[l*(.024+a*.252+.042*A(h)*a),f+.053*A(a*R*.68),.66*u*A(h)+.023*a]};for(let a of[-1,1]){let c=function(l,h){return[a*(.019+h*.175+(l-.5)*(.094+.062*h)),-h*(.353-.063*(1-Math.abs(2*l-1))*h**6),.037+.04*A(4*h)+.036*l]};Mt(r,qt,20,24,(l,h)=>s(l,h,a),a<0);for(let l of[.91,.965])Mt(r,X,2,24,(h,u)=>{let[f,d,p]=s(l+h*.021,u,a);return[f,d+.0015*L(u*$),p+.0015*A(u*$)]},a<0);Mt(r,qt,14,20,c,a>0).material.side=Et;for(let l of[.064,.91])Mt(r,w,1,20,(h,u)=>{let[f,d,p]=c(l+.031*h,u);return[f,d,p+.0024]},a>0)}it(r,qt,0,0,.048,.076,.096,.083,22),Ft(r,X,.046,.014,0,.004,.132,5,.48)}function xp(o,t,e,n=1){let i=[];for(let r=0;r<=e;r++){let s=r/e,a=t(s),c=t(r===e?s-.001:s+.001),l=T(o,...a.toArray());i.push(a);let h=c.sub(a).multiplyScalar(r===e?-1:1);l.rotation.z=Math.atan2(h.y,h.x),l.scale.setScalar(n);for(let u=0;u<9;u++){let f=$*(u*2.39+r*.27),d=.023+io()*.047,p=(io()-.4)*.18,m=L(f)*d,g=A(f)*d,_=it(l,mp[Math.floor(io()*3)],p,m,g,.095+io()*.032,.023,.018,7);_.rotation.z=L(f)*.71,_.rotation.y=-A(f)*.76}if(r%4===2)for(let[u,f]of[[-.018,.009],[.023,-.015],[.025,.031]])gp(l,u,f,.087,.026);r%4===0&&(it(l,r%8===0?Zt:Tn,0,0,.094,.024,.024,.024,8),dt(l,16757327,.31,0,0,.119,.61))}ft(o,ya,i,.036*n,!1,e)}function hc(o,t){let e=T(o,0,0,4.278);e.name="07 • Aft observatory",e.rotation.y=R;let n=[];k(e,ut,5.409,.305,.56,0,4.032,.194),k(e,Dt,8.266,.244,.66,0,.022,.204);for(let s of[-1,1])k(e,gt,.295,2.82,.604,s*3.947,1.329,.23);I(e,Ut,2.915,4.205,.25,0,1.96,0,.09,.031),I(e,Mn,2.754,3.524,.187,0,1.729,.178,.323,.029),at(e,gt,2.647,3.483,.399,.157,.189,0,1.708,.233,18),at(e,lt,2.577,3.406,.354,.065,.102,0,1.708,.32,17),ae(e,Jt,2.519,3.341,.339,.019,0,1.718,.36,.012,15),I(e,ut,2.447,3.393,.123,0,1.673,.246,.31,.021,14);for(let s of[-1,1]){I(e,zi,1.18,3.202,.151,.601*s,1.661,.25,.128,.029),I(e,Dt,.94,.594,.068,.61*s,.55,.343,.118,.02),at(e,Rt,.909,.562,.101,.026,.042,.61*s,.554,.383);for(let a=-3;a<=3;a++)I(e,Vt,.735,.021,.016,.61*s,.552+.053*a,.391,.009,.004,2);I(e,w,.035,2.86,.024,.099*s,1.664,.329,.017),I(e,cn,.932,1.776,.042,.605*s,1.789,.331,.164,.019),at(e,w,.93,1.763,.163,.019,.032,.603*s,1.785,.357);for(let a of[1.065,2.499])W(e,w,.036,1.015*s,a,.387,.025),W(e,ut,.015,1.015*s,a,.406,.01,6);I(e,ut,.147,.547,.048,1.034*s,1.762,.372,.065);for(let a of[1.58,1.94])W(e,lt,.039,1.034*s,a,.432,.136);et(e,X,S(1.034*s,1.546,.487),S(1.034*s,1.994,.487),.034,.034,16)}I(e,w,1.58,.258,.057,0,2.945,.379,.103),I(e,ut,1.526,.217,.043,0,2.945,.406,.094),ve(e,1.381,.171,0,2.945,.432,[["N O E L     •     O R B I T",.5,.53,.68,"#ffda91"]],null,896,!0);let i=t.doorStar=T(e,0,1.794,.363);i.name="Window shutter handle",i.userData.keep=!0,W(i,ut,.806,0,0,.06,.111,96);for(let[s,a,c,l]of[[w,.795,.042,.112],[Gt,.722,.018,.11],[$t,.683,.012,.115],[w,.645,.033,.122],[lt,.462,.025,.127]])j(i,s,a,c,0,0,l,96);W(i,Ut,.616,0,0,.096,.042,72);for(let s=0;s<60;s++){let a=$*s/60,c=T(i);c.rotation.z=a,k(c,s%5?w:Zt,s%5?.009:.024,s%5?.032:.084,.018,0,.559,.126),s%5||(W(c,w,.025,0,.755,.147,.018,8),W(c,ut,.009,0,.755,.16,.008,6))}let r=t.compass=T(i,0,0,.122);r.userData.keep=!0,Ft(r,w,.463,.077,0,0,.021,8),Ft(r,Jt,.403,.08,0,0,.064,8),W(r,Dt,.108,0,0,.165,.05,32),j(r,w,.106,.012,0,0,.196),Ft(r,X,.074,.025,0,0,.202,5,.47),Tt(r,!0),I(i,Ut,.645,.154,.08,0,-.899,.076,.055),at(i,w,.645,.156,.058,.014,.018,0,-.899,.12),ve(i,.527,.121,0,-.899,.135,[["观 景 窗",.5,.54,.948,"#ffdfaa"]],null,512,!0),Tt(i,!0);for(let s of[-1,1]){let a=T(e,2.727*s,1.991,0);I(e,Dt,.246,3.029,.379,s*3.816,1.566,.227,.084),I(e,w,.081,2.994,.052,s*3.765,1.609,.431,.04),En(a,Ut,2.606,4.318,1.834,2.031,.586,.017,.02,s>0?[1.338,0]:[0,1.338]),En(a,gt,2.61,4.321,1.834,2.031,.586,-.09,.02,s>0?[0,1.338]:[1.338,0]).rotation.y=R,at(a,Dt,2.081,2.28,.653,.326,.289,0,0,.136,16),at(a,w,2.038,2.229,.627,.057,.087,0,0,.308,19),ae(a,Jt,1.97,2.162,.619,.014,0,0,.332,.014,17),at(a,gt,1.854,2.043,.564,.137,.268,0,0,.127),at(a,Gt,1.727,1.91,.502,.053,.117,0,0,.146),at(a,ut,1.661,1.837,.49,.044,.248,0,0,.022);for(let l of[-1,1])for(let h=-1;h<=1;h++){let u=T(a,l*1.108,h*.379,.277);W(u,lt,.032,0,0,.03,.024,10),W(u,gt,.014,0,0,.049,.018,6)}let c=T(a,0,0,.084);c.name="Venetian blind",c.userData.keep=!0;for(let l=0;l<11;l++){let h=(l-5)*.173,u=.51,f=Math.max(0,Math.abs(h)-.372),d=T(c,0,h,0),p=2*(.374+Math.sqrt(Math.max(.022,u*u-Math.max(0,f-.083)**2)));d.name="Slat "+(s===1?"A":"B")+" "+("0"+l).slice(-2),I(d,Dt,p,.192,.042,0,0,0,.021,.009,4),k(d,w,p-.022,.012,.013,0,-.081,.021),n.push({g:d,y:h,index:l,s})}for(let l=-1;l<=1;l++){let h=l*.689;I(a,Mn,.673,.556,.152,h,-1.435,.135,.074,.022),at(a,lt,.596,.486,.065,.024,.024,h,-1.435,.224,4),I(a,w,.258,.066,.065,h,-1.372,.224,.026),I(a,Vt,.176,.022,.026,h,-1.372,.256,.009)}Lt(a,Dt,2.28,.479,.112,0,-1.128,.242,.071,.017),I(a,$t,1.922,.019,.024,0,-1.183,.476,.009),I(a,Xt,2.277,.173,.156,0,-1.814,.132,.052),Lt(a,w,2.241,.25,.047,0,-1.729,.113,.039,.016);for(let l=0;l<3;l++)Ft(a,l===1?Zt:w,l===1?.084:.043,.013,(l-1)*.182,1.315,.26,4)}xp(e,s=>S((s-.5)*4.56,3.45+.065*L(2*R*s)-.118*L(4*R*s),.357),52,.86),ro(e,0,3.438,.463,.85);for(let s of[-1,1])ro(e,s*2.21,3.299,.427,.55);t.blinds=_p(r,n)}function _p(o,t){let e=!0,n=1;function i(r,s=!1){if(s&&(e=!0,n=1),!s&&n===(e?1:0))return;n=Di(n+r*(e?1.03:-1.03));let a=Pi(n);o.rotation.z=-a*R*.5;for(let{g:c,y:l,index:h,s:u}of t){let f=Pi((n-.043*(u+1)-.009*h)/.82);c.position.y=l+(.889-l)*f,c.position.z=h*.005*f,c.rotation.x=-.104-.919*f,c.visible=f<.993}}return i(0,!0),{shutters:t,animate:i,flip(){return e=!e,e},get open(){return e},get amount(){return n}}}var yp=K(1052441),vp=K(16757331),Me={socks:[],panels:[]},Kt=T(ma);Kt.name="Starry Night • NOEL ORBIT";Me.hull=Kt;function uc(o,t,e,n=!1){let i=[];for(let r=0;r<=e;r++){let s=t(r/e);if(i.push(s),!r)continue;let{x:a,y:c,z:l}=s;ce(o,r%3?Xs:vp,n?.032:.023,a,c,l),dt(o,r%3?16757831:16745266,n?.44:.35,a,c,l,.78)}ft(o,yp,i,.008)}function Mp(){ac(Kt,Me),hc(Kt,Me),cc(Kt),jl(Kt)}function*fc(o=!1){Vl(Kt),Yl(Kt),yield 16,Zl(Kt,Me),Ql(Kt,Me),yield 23,Mp(),yield 31,Me.skin=Gl(Kt,o),yield 38,Ar(Kt,-.35,-2.85,4.7,3.15,3237807,.34),Ar(Kt,1,-.85,2.4,3,16747568,.28),Me.sunlight=Array.from({length:13},()=>Ar(Kt,0,0,1,1,16752190,.048)),Ar(Kt,-2.78,.86,2.43,2.76);for(let t of Me.socks)Tt(t,!0);Ii(Kt),yield 43,o||Tt(Kt,!0)}function dc(o){let t=T(o);t.name="Fluted tree drum";for(let[e,n,i]of[[Oi,0,.78],[X,.917,.781],[Qn,.949,.782]])Mt(t,e,192,9,(r,s)=>{let a=n?s*.026+n:s,c=r*$,l=.024*L(24*c)*a,h=a*.41+.369+l;return[h*L(c),.141*(1-a)**1.57+.007+.024*(.5+.5*A(24*c))*a**1.7+(n?.003:0),h*A(c),r*4,a]});Nt(t,Ut,[[0,.033],[.494,.033],[.492,.114],[.433,.31],[.401,.377],[0,.38]],0,0,0,56);for(let[e,n,i]of[[.49,.086,.025],[.476,.124,.008],[.436,.284,.009],[.423,.356,.026]])j(t,w,e,i,0,n,0,64).rotation.x=R/2;for(let e=0;e<24;e++){let n=R*e/12,i=T(t);i.rotation.y=n,e%2===0?Ft(i,X,.055,.013,0,.209,.461,5,.51):k(i,lt,.016,.147,.023,0,.205,.461).rotation.x=-.329}}function pc(o,t){let e=[[-.56,1.47,.662],[-.209,2.259,.496],[-.788,.838,.721],[.697,1.626,.597],[-1.914,2.013,.549],[2.153,1.238,.637],[-2.156,.91,.611],[3.072,1.865,.58]];for(let[n,i,r]of e){let s,a=-1/0;for(let l=-4;l<=4;l++)for(let h=-5;h<=5;h++){let u=n+.093*l,f=i+.037*h,d=1.08-.955*(f-.47)/2.4+.038,p=S(d*A(u),f,d*L(u)),m=1/0;for(let _ of t)m=Math.min(m,p.distanceTo(_));let g=Math.min(m,.228)-.003*(l*l+h*h);g>a&&(s={p,a:u},a=g)}let c=T(o,...s.p.toArray());c.rotation.y=s.a,ro(c,0,0,0,r),t.push(s.p)}}function mc(o,t){let e=K(16764788);e.color.multiplyScalar(1.937);let n=new Wt(1,7,5);for(let i=0;i<475;i++){let r=i/475,s=r*31.419+1.735,a=t(r,.075),c=.423+2.293*r+.061*L(7*s),l=Y(o,n,i%7===0?e:i%3?Fi:X,a*A(s),c,a*L(s));l.scale.setScalar(i%7===0?.013:.009),i%7||dt(o,16750886,.24,l.position.x,c,l.position.z,.65)}for(let i=0;i<24;i++){let r=i/24,s=2.4*i+.79,a=t(r,.029),c=.51+r*2.151,l=T(o,a*A(s),c,a*L(s));l.scale.setScalar(.81+.207*A(13*i));let h=i%3===0?Qn:i%3===1?Fi:qt;Mt(l,h,72,17,(u,f)=>{let d=$*u,p=(.09+.006*A(12*d+1.24*f))*A(f*R);return[A(d)*p,-.108*L(f*R),L(d)*p]}),mt(l,w,.026,.023,.035,0,.106,0,12);for(let u=0;u<5;u++){let f=$*u/5,d=T(l,A(f)*.095,0,L(f)*.095);d.rotation.y=f,Ft(d,X,.027,.004,0,0,0,4,.32)}}}function bp(o,t,e){let n=F(16776683,{map:t,alphaTest:.34,side:Et,specular:527106}),i=new Ue(1,1,3,5),r=i.attributes.position;for(let s=0;s<r.count;s++){let a=r.getY(s)+.5;r.setXYZ(s,r.getX(s),a,.38*r.getX(s)**2-.1*A(a*R))}i.computeVertexNormals();for(let[s,a,c,l,h,u,f,d]of e.foliage){let p=T(o,0,a,0);p.rotation.y=s;let m=Y(p,i,n,0,.2,c*l);m.scale.set(.14+l*.46,l*(1-c)+.11,1),m.rotation.x=h,m.rotation.y=u;let g=Y(p,i,n,0,.14,l*.45);g.scale.set(.16+l*.26,.24+l*.29,1),g.rotation.x=f,g.rotation.y=d}}function gc(o,t,e){o.name="11 • Evergreen",o.scale.x=o.scale.z=.958,dc(o),mt(o,Hs,.056,.12,2.64,0,1.32,0),bp(o,t,e);let n=(s,a=0)=>1.08-s*.955+a;uc(o,s=>S(A(s*40)*n(s),.48+2.347*s,L(s*40)*n(s)),134);let i=[];for(let s=0;s<87;s++){let a=(s+.5)/87,c=s*2.4,l=n(a,.012),h=A(c)*l,u=.47+a*2.29,f=L(c)*l;i.push(S(h,u,f));let d=T(o,h,u,f);if(d.rotation.y=c,s%9===2){let p=[S(0,-.136),S(0,.08),S(.026,.126),S(.075,.125),S(.1,.078)];ft(d,Zn,p,.022),d.rotation.z=-.39;for(let m=0;m<7;m++){let g=mt(d,Gs,.023,.023,.017,0,-.12+m*.034,0,12);g.rotation.z=.35}}else if(s%7===0)for(let p=0;p<6;p++){let m=T(d);m.rotation.z=p*R/3,k(m,Zn,.012,.086,.014,0,.04,0);for(let g of[-1,1])k(m,Zn,.01,.04,.01,.013*g,.056,0).rotation.z=-g*.87}else{let[p,m]=e.ornaments[s];ce(d,[Er,Ui,Er,qs,Ui,Zn][m],p,0,0,0),mt(d,Ws,.021,.023,.027,0,p,0,10),on(d,Vs,.018,.004,0,p+.026,0)}}pc(o,i);let r=T(o,0,3.146,.014);r.rotation.y=-.31,r.userData.keep=!0,mt(o,Ui,.014,.019,.261,0,2.943,.013,12),Nr(r,.278,8),Tt(r,!0),mc(o,n),dt(r,16757553,1.56,0,0,.12,.88);for(let s=0;s<8;s++){let a=dt(r,16766345,.81,0,0,.12,.45);a.material=a.material.clone(),a.material.rotation=s*R/4,a.scale.y=.028}return Ii(o),Tt(o,!0),r}var xc={...Nl,...va},Sp={ivory:Zn,bronze:Vs,red:Gs,wood:Hs,gold:Ws,candy:Er,teal:qs,brass:Ui,lamp:Xs},Ra={...Object.fromEntries(Object.entries(Ma).filter(([,o])=>o?.isMaterial)),...Object.fromEntries(Object.entries(Sp).map(([o,t])=>["world."+o,t]))};function _c(o,t,e){let n=[],i=new Map,r=[],s=[],a=[],c=new Map,l=new Set,h=new Map([...Object.entries(Ra),...Object.entries(xc)].map(([x,b])=>[b,x]));e&&h.set(e,"spruce");function u(x,b,E){return h.has(x)?h.get(x):(c.has(x)||(c.set(x,b.length),b.push(E())),c.get(x))}function f(x){return u(x,a,()=>{if(x.userData.recipe)return{recipe:x.userData.recipe};if(x.userData.letters||x.userData.exit)return x.userData;let b=x.image.transferToImageBitmap();l.add(b);let{wrapS:E,wrapT:P,flipY:C,colorSpace:z,anisotropy:V,mapping:Z,magFilter:ct,minFilter:rt,generateMipmaps:xt,premultiplyAlpha:ht}=x;return{bitmap:b,repeat:x.repeat.toArray(),offset:x.offset.toArray(),center:x.center.toArray(),rotation:x.rotation,props:{wrapS:E,wrapT:P,flipY:C,colorSpace:z,anisotropy:V,mapping:Z,magFilter:ct,minFilter:rt,generateMipmaps:xt,premultiplyAlpha:ht}}})}function d(x){return u(x,s,()=>{let b={},E={},P={},C={};for(let[z,V]of Object.entries(x))z==="uuid"||z==="version"||z==="type"||z.startsWith("is")||(V?.isColor?E[z]=V.toArray():V?.isVector2?C[z]=V.toArray():V?.isTexture?P[z]=f(V):["boolean","number","string"].includes(typeof V)&&(b[z]=V));return x.isShaderMaterial&&(P.tex=f(x.uniforms.tex.value)),{type:x.type,props:b,colors:E,textures:P,vectors:C}})}function p(x){return u(x,r,()=>{let b=C=>{let z=!t&&x.type!=="BufferGeometry"?C.array.slice():C.array;return l.add(z.buffer),[z,C.itemSize,C.normalized]},E=Object.fromEntries(Object.entries(x.attributes).map(([C,z])=>[C,b(z)]));x.computeBoundingSphere();let P=x.boundingSphere;return{attributes:E,element:x.index&&b(x.index),bounds:[...P.center.toArray(),P.radius],groups:x.groups,range:x.drawRange}})}o.traverse(x=>{i.set(x,n.length),n.push({parent:i.get(x.parent),type:x.type,name:x.name,p:x.position.toArray(),q:x.quaternion.toArray(),order:x.rotation.order,s:x.scale.toArray(),keep:x.userData.keep,visible:x.visible,cull:x.frustumCulled,sort:x.renderOrder,skip:Object.hasOwn(x,"raycast"),geo:x.geometry&&!x.isSprite?p(x.geometry):null,paint:x.material?d(x.material):null})});function m(x){if(!i.has(x))throw Error("Missing cabin part");return i.get(x)}if(t){self.postMessage({nodes:n,geometries:r,materials:s,maps:a,topper:m(t)},[...l]);return}let g={};for(let[x,b]of Object.entries(Me))b.isObject3D?g[x]=m(b):Array.isArray(b)&&(g[x]=b.map(m));let _=Me.blinds.shutters.map(({g:x,y:b,index:E,s:P})=>[m(x),b,E,P]),v=Me.crystal.parts.map(m),y=Object.fromEntries(Object.entries(Ra).map(([x,b])=>[x,b.side]));self.postMessage({nodes:n,geometries:r,materials:s,maps:a,controls:g,shutters:_,globe:v,sides:y},[...l])}try{for(let o of fc());_c(Me.hull),self.onmessage=({data:{plan:o,position:t}})=>{try{let e=new Bn,n=new te;e.position.fromArray(t),_c(e,gc(e,n,o),n)}catch(e){self.postMessage({error:String(e)})}self.close()}}catch(o){self.postMessage({error:String(o)})}})();
