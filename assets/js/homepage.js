// Original material study: photograph + spatially varying optical surface.
// WebGL 1, no external dependencies. The photograph is also the non-GPU fallback.
import { softLaminateFragment } from "./optical-glass.js";
import "./identity.js";
if (document.querySelector(".gtm-system")) import("./data-flow.js");
const art=document.querySelector('.hero-art');
const hero=document.querySelector('.hero');
const reduced=matchMedia('(prefers-reduced-motion: reduce)');
const pace=1;
let playing=!reduced.matches;
let visible=true,ready=false,raf=0,previous=0,lastDraw=0,time=3.7;
let tx=.72,ty=.48,weight=0,px=tx,py=ty,influence=0;
const canvas=document.createElement('canvas');
canvas.className='organic-glass';canvas.setAttribute('aria-hidden','true');
art.prepend(canvas);
const vertex=`attribute vec2 position;
varying vec2 uv;
void main(){uv=position*.5+.5;gl_Position=vec4(position,0.,1.);}`;
let gl,program,tex,uniforms;

function fail(){
 ready=false;stop();canvas.classList.remove('ready');
}
function compile(kind,source){
 const shader=gl.createShader(kind);gl.shaderSource(shader,source);gl.compileShader(shader);
 if(!gl.getShaderParameter(shader,gl.COMPILE_STATUS)){
  const err=gl.getShaderInfoLog(shader);gl.deleteShader(shader);throw new Error(err);
 }
 return shader;
}
function resize(){
 if(!ready)return;
 const w=canvas.clientWidth,h=canvas.clientHeight;
 if(!w||!h)return;
 const ratio=Math.min(devicePixelRatio||1,1.25,Math.sqrt(760000/(w*h)));
 const width=Math.max(1,Math.round(w*ratio)),height=Math.max(1,Math.round(h*ratio));
 if(canvas.width!==width||canvas.height!==height){canvas.width=width;canvas.height=height;}
 gl.viewport(0,0,width,height);gl.uniform2f(uniforms.resolution,width,height);draw();
}
function draw(){
 if(!ready||gl.isContextLost())return;
 gl.uniform1f(uniforms.elapsed,time);
 gl.uniform1f(uniforms.intensity,pace);
 gl.uniform2f(uniforms.pointer,px,py);
 gl.uniform1f(uniforms.presence,influence);
 gl.drawArrays(gl.TRIANGLES,0,6);
}
function stop(){if(raf)cancelAnimationFrame(raf);raf=0;previous=0;lastDraw=0;}
function start(){
 if(ready&&playing&&visible&&!document.hidden&&!raf)raf=requestAnimationFrame(tick);
}
function tick(ms){
 raf=0;if(!ready||!playing||!visible||document.hidden)return;
 let dt=previous?Math.min(.05,(ms-previous)/1000):0;previous=ms;
 time+=dt*.90;
 const easing=1-Math.exp(-dt*3.5);
 px+=(tx-px)*easing;py+=(ty-py)*easing;
 influence+=(weight-influence)*(1-Math.exp(-dt*2.1));
 if(ms-lastDraw>=30){draw();lastDraw=ms;}
 start();
}
function updateMotion(){if(playing)start();else stop();}
reduced.addEventListener('change',e=>{playing=!e.matches;updateMotion();});
hero.addEventListener('pointermove',e=>{
 const b=canvas.getBoundingClientRect();
 if(b.width===0||b.height===0)return;
 tx=Math.max(0,Math.min(1,(e.clientX-b.left)/b.width));
 ty=1-Math.max(0,Math.min(1,(e.clientY-b.top)/b.height));
 weight=e.clientX>=b.left&&e.clientX<=b.right&&e.clientY>=b.top&&e.clientY<=b.bottom?1:0;
},{passive:true});
hero.addEventListener('pointerleave',()=>{weight=0;});
new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;if(visible)start();else stop();}).observe(hero);
document.addEventListener('visibilitychange',()=>{if(document.hidden)stop();else start();});
canvas.addEventListener('webglcontextlost',e=>{e.preventDefault();fail();});
canvas.addEventListener('webglcontextrestored',initialize);
const observer=new ResizeObserver(resize);observer.observe(canvas);
function initialize(){
 try{
  gl=canvas.getContext('webgl',{alpha:false,antialias:false,depth:false,stencil:false,powerPreference:'low-power'});
  if(!gl){fail();return;}
  const v=compile(gl.VERTEX_SHADER,vertex),f=compile(gl.FRAGMENT_SHADER,softLaminateFragment);
  program=gl.createProgram();gl.attachShader(program,v);gl.attachShader(program,f);gl.linkProgram(program);
  gl.deleteShader(v);gl.deleteShader(f);
  if(!gl.getProgramParameter(program,gl.LINK_STATUS))throw new Error(gl.getProgramInfoLog(program));
  gl.useProgram(program);
  const buffer=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,buffer);
  gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,-1,1,1,-1,1,1]),gl.STATIC_DRAW);
  const loc=gl.getAttribLocation(program,'position');gl.enableVertexAttribArray(loc);gl.vertexAttribPointer(loc,2,gl.FLOAT,false,0,0);
  uniforms=Object.fromEntries(['image','resolution','imageSize','pointer','presence','elapsed','intensity'].map(k=>[k,gl.getUniformLocation(program,k)]));
  tex=gl.createTexture();gl.activeTexture(gl.TEXTURE0);gl.bindTexture(gl.TEXTURE_2D,tex);
  gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);
  gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,gl.LINEAR);
  const photo=new Image();
  photo.onload=()=>{
   try{
    gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL,true);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGB,gl.RGB,gl.UNSIGNED_BYTE,photo);
    gl.uniform1i(uniforms.image,0);gl.uniform2f(uniforms.imageSize,photo.naturalWidth,photo.naturalHeight);
    ready=true;resize();canvas.classList.add('ready');updateMotion();
   }catch(e){console.warn('Organic glass fallback:',e);fail();}
  };
  photo.onerror=fail;photo.src='/assets/images/brand/glass-hero.png';
 }catch(e){console.warn('Organic glass fallback:',e);fail();}
}
initialize();
