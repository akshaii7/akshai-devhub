import{r as h,B as T,a as M,u as E,j as p,A as W,M as C,C as I}from"./three-CaBbb_Og.js";const A=92,V=62,P=A*V,z=4e3,O=`
  uniform float uCycle;
  uniform float uVisibility;
  uniform float uPixelRatio;

  attribute float aRandom;
  attribute float aSize;

  varying float vStrength;
  varying float vRandom;

  void main() {
    vRandom = aRandom;
    vec3 pos = position;

    // Smooth 4-second seamless envelope: 0 at start & end, peaks in middle
    float pi = 3.14159265;
    float envelope = pow(sin(pi * uCycle), 2.0);
    float easeInOut = 0.5 - 0.5 * cos(pi * uCycle);

    // Wave center starts near center, expands outward, and drifts left while fading
    vec2 waveCenter = vec2(-3.6 * easeInOut, 0.25 * sin(pi * uCycle));
    float dist = length(pos.xz - waveCenter);

    // Expanding Gaussian falloff + concentric ripple rings
    float sigma = 1.15 + 1.45 * easeInOut;
    float gaussian = exp(-(dist * dist) / (2.0 * sigma * sigma));
    float frequency = 4.2;
    float speedPhase = uCycle * 2.0 * pi * 2.0;

    float hill = 0.72 * gaussian;
    float ripple = 0.38 * sin(dist * frequency - speedPhase) * gaussian;
    float amplitude = 1.35;
    float displacement = amplitude * envelope * (hill + ripple);

    pos.y += displacement;

    float strength = clamp(abs(displacement) / (amplitude * 0.85), 0.0, 1.0);
    vStrength = strength;

    vec4 mvPosition = modelViewMatrix * vec4(pos, 1.0);
    gl_Position = projectionMatrix * mvPosition;
    gl_PointSize =
      aSize *
      (1.0 + strength * 1.15) *
      uPixelRatio *
      (16.0 / -mvPosition.z) *
      (0.35 + 0.65 * uVisibility);
  }
`,G=`
  uniform float uVisibility;
  varying float vStrength;
  varying float vRandom;

  void main() {
    vec2 uv = gl_PointCoord - vec2(0.5);
    float d = length(uv);
    if (d > 0.5) discard;

    float alpha = smoothstep(0.5, 0.05, d);
    vec3 baseWhite = vec3(0.95, 0.94, 1.0);
    vec3 violetGlow = vec3(0.545, 0.361, 0.965);
    vec3 lavenderGlow = vec3(0.769, 0.71, 0.992);

    vec3 color = mix(
      baseWhite,
      mix(violetGlow, lavenderGlow, vRandom),
      clamp(vStrength * 1.25 + vRandom * 0.16, 0.0, 1.0)
    );
    float brightness = 0.18 + vStrength * 0.78;
    gl_FragColor = vec4(color, alpha * brightness * uVisibility);
  }
`;function L({scrollStateRef:t}){const o=h.useRef(null),c=h.useRef(null),d=h.useRef(0),m=h.useRef(null),s=h.useRef(!1);h.useEffect(()=>{const i=()=>{s.current=document.hidden,document.hidden||(m.current=performance.now())};return document.addEventListener("visibilitychange",i),()=>document.removeEventListener("visibilitychange",i)},[]);const{geometry:e,uniforms:r}=h.useMemo(()=>{const i=new Float32Array(P*3),n=new Float32Array(P),a=new Float32Array(P),f=16.5,v=11.5;let l=0;for(let b=0;b<V;b++){const g=(b/(V-1)-.5)*v;for(let y=0;y<A;y++){const j=(y/(A-1)-.5)*f;i[l*3]=j,i[l*3+1]=0,i[l*3+2]=g,n[l]=Math.random(),a[l]=.85+Math.random()*.45,l++}}const u=new T;u.setAttribute("position",new M(i,3)),u.setAttribute("aRandom",new M(n,1)),u.setAttribute("aSize",new M(a,1));const R={uCycle:{value:0},uVisibility:{value:1},uPixelRatio:{value:Math.min(window.devicePixelRatio||1,2)}};return{geometry:u,uniforms:R}},[]);return E((i,n)=>{const a=c.current,f=o.current;if(!a||!f)return;const v=t.current.heroVisibility;if(f.visible=v>.01,!f.visible||s.current)return;const l=performance.now();m.current===null&&(m.current=l);const u=Math.min(l-m.current,50);m.current=l,d.current+=u;const R=d.current%z/z;a.uniforms.uCycle.value=R;const b=Math.min(n,.05),g=1-Math.exp(-10*b);a.uniforms.uVisibility.value=C.lerp(a.uniforms.uVisibility.value,v,g)}),p.jsx("points",{ref:o,geometry:e,position:[0,-.65,0],rotation:[.42,0,0],frustumCulled:!1,children:p.jsx("shaderMaterial",{ref:c,vertexShader:O,fragmentShader:G,uniforms:r,transparent:!0,depthWrite:!1,blending:W})})}const x=2800,B=`
  uniform float uTime;
  uniform float uMorph;
  uniform float uVisibility;
  uniform float uPixelRatio;

  attribute vec3 aShape1;
  attribute vec3 aShape2;
  attribute vec3 aShape3;
  attribute float aRandom;

  varying float vMix;
  varying float vRandom;

  vec3 getShapePos(float m) {
    if (m <= 1.0) {
      return mix(position, aShape1, smoothstep(0.0, 1.0, m));
    } else if (m <= 2.0) {
      return mix(aShape1, aShape2, smoothstep(1.0, 2.0, m));
    }
    return mix(aShape2, aShape3, smoothstep(2.0, 3.0, m));
  }

  void main() {
    vRandom = aRandom;
    vMix = uMorph;

    vec3 morphed = getShapePos(clamp(uMorph, 0.0, 3.0));
    morphed.x += sin(uTime * 1.4 + aRandom * 6.28) * 0.035;
    morphed.y += cos(uTime * 1.1 + aRandom * 6.28) * 0.035;

    vec4 mvPosition = modelViewMatrix * vec4(morphed, 1.0);
    gl_Position = projectionMatrix * mvPosition;
    gl_PointSize = (1.75 + aRandom * 1.4) * uPixelRatio * (18.0 / -mvPosition.z) * uVisibility;
  }
`,N=`
  uniform float uVisibility;
  varying float vMix;
  varying float vRandom;

  void main() {
    vec2 uv = gl_PointCoord - vec2(0.5);
    if (length(uv) > 0.5) discard;

    float alpha = smoothstep(0.5, 0.08, length(uv));
    vec3 indigo = vec3(0.545, 0.361, 0.965);
    vec3 violet = vec3(0.655, 0.545, 0.98);
    vec3 iceWhite = vec3(0.95, 0.94, 1.0);

    vec3 tint = mix(indigo, violet, sin(vMix * 1.04) * 0.5 + 0.5);
    vec3 col = mix(tint, iceWhite, 0.35 + vRandom * 0.45);
    gl_FragColor = vec4(col, alpha * 0.95 * uVisibility);
  }
`;function U(){const t=new Float32Array(x*3),o=new Float32Array(x*3),c=new Float32Array(x*3),d=new Float32Array(x*3),m=new Float32Array(x);for(let s=0;s<x;s++){const e=s*3;m[s]=Math.random();const r=s%6,i=(Math.random()-.5)*2.7,n=(Math.random()-.5)*2.7,a=1.35;if(r===0?(t[e]=a,t[e+1]=i,t[e+2]=n):r===1?(t[e]=-a,t[e+1]=i,t[e+2]=n):r===2?(t[e]=i,t[e+1]=a,t[e+2]=n):r===3?(t[e]=i,t[e+1]=-a,t[e+2]=n):r===4?(t[e]=i,t[e+1]=n,t[e+2]=a):(t[e]=i,t[e+1]=n,t[e+2]=-a),Math.random()<.48)o[e]=-1.7+Math.random()*2.1,o[e+1]=(Math.random()-.5)*.58,o[e+2]=(Math.random()-.5)*.58;else{const w=Math.random(),F=(1-w)*1.45,_=Math.random()*Math.PI*2;o[e]=.25+w*1.65,o[e+1]=Math.cos(_)*F,o[e+2]=Math.sin(_)*F}const v=s%2===0?0:Math.PI,l=(s/x-.5)*4,u=l*2.5+v,R=1.05+(Math.random()-.5)*.14;if(s%14===0){const w=(Math.random()-.5)*2;c[e]=Math.cos(u)*w,c[e+1]=l,c[e+2]=Math.sin(u)*w}else c[e]=Math.cos(u)*R,c[e+1]=l,c[e+2]=Math.sin(u)*R;const b=s%2===0?1:-1,g=Math.acos(2*Math.random()-1),y=Math.random()*Math.PI*2,S=1.55*(1+.18*Math.sin(g*6)*Math.cos(y*5));d[e]=Math.sin(g)*Math.cos(y)*S*.72+b*.34,d[e+1]=Math.cos(g)*S*.85,d[e+2]=Math.sin(g)*Math.sin(y)*S*.95}return{cube:t,arrow:o,dna:c,brain:d,randoms:m}}function q({scrollStateRef:t}){const o=h.useRef(null),c=h.useRef(null),{geometry:d,uniforms:m}=h.useMemo(()=>{const{cube:s,arrow:e,dna:r,brain:i,randoms:n}=U(),a=new T;a.setAttribute("position",new M(s,3)),a.setAttribute("aShape1",new M(e,3)),a.setAttribute("aShape2",new M(r,3)),a.setAttribute("aShape3",new M(i,3)),a.setAttribute("aRandom",new M(n,1));const f={uTime:{value:0},uMorph:{value:0},uVisibility:{value:0},uPixelRatio:{value:Math.min(window.devicePixelRatio||1,1.5)}};return{geometry:a,uniforms:f}},[]);return E((s,e)=>{const r=o.current,i=c.current;if(!r||!i)return;const n=Math.min(e,.05),a=t.current.servicesVisibility,f=t.current.servicesMorph;if(r.visible=a>.01,!r.visible)return;const v=1-Math.exp(-8*n);i.uniforms.uTime.value+=n,i.uniforms.uVisibility.value=C.lerp(i.uniforms.uVisibility.value,a,v),i.uniforms.uMorph.value=C.lerp(i.uniforms.uMorph.value,f,v),r.rotation.y+=n*.26,r.rotation.x=Math.sin(i.uniforms.uTime.value*.4)*.16}),p.jsx("points",{ref:o,geometry:d,position:[-2.5,-.25,0],frustumCulled:!1,children:p.jsx("shaderMaterial",{ref:c,vertexShader:B,fragmentShader:N,uniforms:m,transparent:!0,depthWrite:!1,blending:W})})}function k({scrollStateRef:t,pointerRef:o}){return p.jsx("div",{className:"fixed inset-0 z-0 pointer-events-none","aria-hidden":"true",children:p.jsxs(I,{dpr:[1,1.5],camera:{position:[0,0,8.5],fov:45},gl:{antialias:!1,alpha:!0,powerPreference:"high-performance"},children:[p.jsx("ambientLight",{intensity:.45,color:"#a5b4fc"}),p.jsx(L,{scrollStateRef:t,pointerRef:o}),p.jsx(q,{scrollStateRef:t})]})})}export{k as default};
