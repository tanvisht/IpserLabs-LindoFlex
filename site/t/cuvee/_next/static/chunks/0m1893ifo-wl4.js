(globalThis.TURBOPACK||(globalThis.TURBOPACK=[])).push(["object"==typeof document?document.currentScript:void 0,83329,e=>{"use strict";e.s(["isTouchDevice",0,function(){return navigator.maxTouchPoints>0||"ontouchstart"in window||window.matchMedia("(any-pointer: coarse)").matches}])},84019,e=>{"use strict";let t;var r,i=e.i(43476),a=e.i(83329),o=e.i(71645);e.i(50639);let n=(0,e.i(90289).css)({position:"absolute",inset:0,width:"100%",height:"100%",display:"block",pointerEvents:"none",zIndex:0,opacity:1,mixBlendMode:"multiply"}),l={r:parseInt((t="#F3F0EB".replace("#","")).slice(0,2),16)/255,g:parseInt(t.slice(2,4),16)/255,b:parseInt(t.slice(4,6),16)/255},s=`vec3(${l.r.toFixed(6)}, ${l.g.toFixed(6)}, ${l.b.toFixed(6)})`,c=.5*(.299*(r=l).r+.587*r.g+.114*r.b);function u(e,t,r,i){return!function(e,t,r,i){let a=e.createTexture(),o=e.createFramebuffer();if(!a||!o)return!1;e.bindTexture(e.TEXTURE_2D,a),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,e.NEAREST),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE),e.texImage2D(e.TEXTURE_2D,0,t,4,4,0,r,i,null),e.bindFramebuffer(e.FRAMEBUFFER,o),e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,a,0);let n=e.checkFramebufferStatus(e.FRAMEBUFFER);return e.deleteTexture(a),e.deleteFramebuffer(o),n===e.FRAMEBUFFER_COMPLETE}(e,t,r,i)?t===e.R16F?u(e,e.RG16F,e.RG,i):t===e.RG16F?u(e,e.RGBA16F,e.RGBA,i):null:{internalFormat:t,format:r}}function d(e,t){let r=e.drawingBufferWidth/e.drawingBufferHeight;r<1&&(r=1/r);let i=Math.round(t),a=Math.round(t*r);return e.drawingBufferWidth>e.drawingBufferHeight?{width:a,height:i}:{width:i,height:a}}function m(){let e=Math.min(Math.max(c*(1+(Math.random()-.5)*.14),0),1);return{r:e,g:e,b:e}}function f(e){return Math.floor(e*(window.devicePixelRatio||1))}e.s(["FluidBackground",0,function({interactionTargetSelector:e}){let t=(0,o.useRef)(null);return(0,o.useEffect)(()=>{let r=t.current;if(!r||(0,a.isTouchDevice)()||window.matchMedia("(prefers-reduced-motion: reduce)").matches)return;let i=e?document.querySelector(e):window;if(i)return function(e,t){let r,i,a,o,n,l=function(e){let t={alpha:!0,depth:!1,stencil:!1,antialias:!1,preserveDrawingBuffer:!1},r=e.getContext("webgl2",t),i=e.getContext("webgl",t),a=r??i;if(!a)return null;let o=a instanceof WebGL2RenderingContext,n=o?null:a.getExtension("OES_texture_half_float"),l=o?a.getExtension("OES_texture_float_linear"):a.getExtension("OES_texture_half_float_linear");if(o&&a.getExtension("EXT_color_buffer_float"),!o&&!n)return null;let s=o?a.HALF_FLOAT:n.HALF_FLOAT_OES,c=o?u(a,a.RGBA16F,a.RGBA,s):u(a,a.RGBA,a.RGBA,s),d=o?u(a,a.RG16F,a.RG,s):u(a,a.RGBA,a.RGBA,s),m=o?u(a,a.R16F,a.RED,s):u(a,a.RGBA,a.RGBA,s);return c&&d&&m?(a.clearColor(0,0,0,0),{gl:a,ext:{formatRGBA:c,formatRG:d,formatR:m,halfFloatTexType:s,supportLinearFiltering:!!l}}):null}(e);if(!l)return;let{gl:c,ext:p}=l,h={texcoordX:0,texcoordY:0,prevTexcoordX:0,prevTexcoordY:0,deltaX:0,deltaY:0,moved:!1,color:m()},v=(e,t,r=[])=>{let i=c.createShader(e);if(!i)throw Error("Unable to create WebGL shader.");return c.shaderSource(i,`${r.map(e=>`#define ${e}
`).join("")}${t}`),c.compileShader(i),i},x=(e,t)=>{let r=c.createProgram();if(!r)throw Error("Unable to create WebGL program.");return c.attachShader(r,e),c.attachShader(r,t),c.bindAttribLocation(r,0,"aPosition"),c.linkProgram(r),{program:r,uniforms:(e=>{let t={},r=c.getProgramParameter(e,c.ACTIVE_UNIFORMS);for(let i=0;i<r;i+=1){let r=c.getActiveUniform(e,i);r&&(t[r.name]=c.getUniformLocation(e,r.name))}return t})(r),bind:()=>c.useProgram(r)}},g=v(c.VERTEX_SHADER,`
    precision highp float;
    attribute vec2 aPosition;
    varying vec2 vUv;
    varying vec2 vL;
    varying vec2 vR;
    varying vec2 vT;
    varying vec2 vB;
    uniform vec2 texelSize;
    void main () {
      vUv = aPosition * 0.5 + 0.5;
      vL = vUv - vec2(texelSize.x, 0.0);
      vR = vUv + vec2(texelSize.x, 0.0);
      vT = vUv + vec2(0.0, texelSize.y);
      vB = vUv - vec2(0.0, texelSize.y);
      gl_Position = vec4(aPosition, 0.0, 1.0);
    }
  `),E=v(c.FRAGMENT_SHADER,`
    precision mediump float;
    precision mediump sampler2D;
    varying highp vec2 vUv;
    uniform sampler2D uTexture;
    uniform float value;
    void main () {
      gl_FragColor = value * texture2D(uTexture, vUv);
    }
  `),T=`
    precision highp float;
    precision highp sampler2D;
    varying vec2 vUv;
    varying vec2 vL;
    varying vec2 vR;
    varying vec2 vT;
    varying vec2 vB;
    uniform sampler2D uTexture;
    uniform vec2 texelSize;
    void main () {
      vec3 c = texture2D(uTexture, vUv).rgb;
      vec3 lc = texture2D(uTexture, vL).rgb;
      vec3 rc = texture2D(uTexture, vR).rgb;
      vec3 tc = texture2D(uTexture, vT).rgb;
      vec3 bc = texture2D(uTexture, vB).rgb;
      float dx = length(rc) - length(lc);
      float dy = length(tc) - length(bc);
      vec3 n = normalize(vec3(dx, dy, length(texelSize)));
      float diffuse = clamp(dot(n, vec3(0.0, 0.0, 1.0)) + 0.7, 0.7, 1.0);
      c *= diffuse;
      float density = max(c.r, max(c.g, c.b));
      float flow = smoothstep(0.015, 0.42, density);
      vec3 color = ${s};
      float a = flow * 0.85;
      gl_FragColor = vec4(color * a, a);
    }
  `,y=v(c.FRAGMENT_SHADER,`
    precision highp float;
    precision highp sampler2D;
    varying vec2 vUv;
    uniform sampler2D uTarget;
    uniform float aspectRatio;
    uniform vec3 color;
    uniform vec2 point;
    uniform float radius;
    void main () {
      vec2 p = vUv - point.xy;
      p.x *= aspectRatio;
      vec3 splat = exp(-dot(p, p) / radius) * color;
      vec3 base = texture2D(uTarget, vUv).xyz;
      gl_FragColor = vec4(base + splat, 1.0);
    }
  `),R=v(c.FRAGMENT_SHADER,`
    precision highp float;
    precision highp sampler2D;
    varying vec2 vUv;
    uniform sampler2D uVelocity;
    uniform sampler2D uSource;
    uniform vec2 texelSize;
    uniform vec2 dyeTexelSize;
    uniform float dt;
    uniform float dissipation;
    vec4 bilerp (sampler2D sam, vec2 uv, vec2 tsize) {
      vec2 st = uv / tsize - 0.5;
      vec2 iuv = floor(st);
      vec2 fuv = fract(st);
      vec4 a = texture2D(sam, (iuv + vec2(0.5, 0.5)) * tsize);
      vec4 b = texture2D(sam, (iuv + vec2(1.5, 0.5)) * tsize);
      vec4 c = texture2D(sam, (iuv + vec2(0.5, 1.5)) * tsize);
      vec4 d = texture2D(sam, (iuv + vec2(1.5, 1.5)) * tsize);
      return mix(mix(a, b, fuv.x), mix(c, d, fuv.x), fuv.y);
    }
    void main () {
    #ifdef MANUAL_FILTERING
      vec2 coord = vUv - dt * bilerp(uVelocity, vUv, texelSize).xy * texelSize;
      vec4 result = bilerp(uSource, coord, dyeTexelSize);
    #else
      vec2 coord = vUv - dt * texture2D(uVelocity, vUv).xy * texelSize;
      vec4 result = texture2D(uSource, coord);
    #endif
      float decay = 1.0 + dissipation * dt;
      gl_FragColor = result / decay;
    }
  `,p.supportLinearFiltering?[]:["MANUAL_FILTERING"]),b=v(c.FRAGMENT_SHADER,`
    precision mediump float;
    precision mediump sampler2D;
    varying highp vec2 vUv;
    varying highp vec2 vL;
    varying highp vec2 vR;
    varying highp vec2 vT;
    varying highp vec2 vB;
    uniform sampler2D uVelocity;
    void main () {
      float L = texture2D(uVelocity, vL).x;
      float R = texture2D(uVelocity, vR).x;
      float T = texture2D(uVelocity, vT).y;
      float B = texture2D(uVelocity, vB).y;
      vec2 C = texture2D(uVelocity, vUv).xy;
      if (vL.x < 0.0) { L = -C.x; }
      if (vR.x > 1.0) { R = -C.x; }
      if (vT.y > 1.0) { T = -C.y; }
      if (vB.y < 0.0) { B = -C.y; }
      gl_FragColor = vec4(0.5 * (R - L + T - B), 0.0, 0.0, 1.0);
    }
  `),S=v(c.FRAGMENT_SHADER,`
    precision mediump float;
    precision mediump sampler2D;
    varying highp vec2 vUv;
    varying highp vec2 vL;
    varying highp vec2 vR;
    varying highp vec2 vT;
    varying highp vec2 vB;
    uniform sampler2D uVelocity;
    void main () {
      float L = texture2D(uVelocity, vL).y;
      float R = texture2D(uVelocity, vR).y;
      float T = texture2D(uVelocity, vT).x;
      float B = texture2D(uVelocity, vB).x;
      gl_FragColor = vec4(0.5 * (R - L - T + B), 0.0, 0.0, 1.0);
    }
  `),w=v(c.FRAGMENT_SHADER,`
    precision highp float;
    precision highp sampler2D;
    varying vec2 vUv;
    varying vec2 vL;
    varying vec2 vR;
    varying vec2 vT;
    varying vec2 vB;
    uniform sampler2D uVelocity;
    uniform sampler2D uCurl;
    uniform float curl;
    uniform float dt;
    void main () {
      float L = texture2D(uCurl, vL).x;
      float R = texture2D(uCurl, vR).x;
      float T = texture2D(uCurl, vT).x;
      float B = texture2D(uCurl, vB).x;
      float C = texture2D(uCurl, vUv).x;
      vec2 force = 0.5 * vec2(abs(T) - abs(B), abs(R) - abs(L));
      force /= length(force) + 0.0001;
      force *= curl * C;
      force.y *= -1.0;
      vec2 velocity = texture2D(uVelocity, vUv).xy;
      velocity += force * dt;
      velocity = min(max(velocity, -1000.0), 1000.0);
      gl_FragColor = vec4(velocity, 0.0, 1.0);
    }
  `),_=v(c.FRAGMENT_SHADER,`
    precision mediump float;
    precision mediump sampler2D;
    varying highp vec2 vUv;
    varying highp vec2 vL;
    varying highp vec2 vR;
    varying highp vec2 vT;
    varying highp vec2 vB;
    uniform sampler2D uPressure;
    uniform sampler2D uDivergence;
    void main () {
      float L = texture2D(uPressure, vL).x;
      float R = texture2D(uPressure, vR).x;
      float T = texture2D(uPressure, vT).x;
      float B = texture2D(uPressure, vB).x;
      float divergence = texture2D(uDivergence, vUv).x;
      float pressure = (L + R + B + T - divergence) * 0.25;
      gl_FragColor = vec4(pressure, 0.0, 0.0, 1.0);
    }
  `),A=v(c.FRAGMENT_SHADER,`
    precision mediump float;
    precision mediump sampler2D;
    varying highp vec2 vUv;
    varying highp vec2 vL;
    varying highp vec2 vR;
    varying highp vec2 vT;
    varying highp vec2 vB;
    uniform sampler2D uPressure;
    uniform sampler2D uVelocity;
    void main () {
      float L = texture2D(uPressure, vL).x;
      float R = texture2D(uPressure, vR).x;
      float T = texture2D(uPressure, vT).x;
      float B = texture2D(uPressure, vB).x;
      vec2 velocity = texture2D(uVelocity, vUv).xy;
      velocity.xy -= vec2(R - L, T - B);
      gl_FragColor = vec4(velocity, 0.0, 1.0);
    }
  `),C=v(c.FRAGMENT_SHADER,`
    precision mediump float;
    precision mediump sampler2D;
    varying highp vec2 vUv;
    uniform sampler2D uTexture;
    void main () {
      gl_FragColor = texture2D(uTexture, vUv);
    }
  `),L=(c.bindBuffer(c.ARRAY_BUFFER,c.createBuffer()),c.bufferData(c.ARRAY_BUFFER,new Float32Array([-1,-1,-1,1,1,1,1,-1]),c.STATIC_DRAW),c.bindBuffer(c.ELEMENT_ARRAY_BUFFER,c.createBuffer()),c.bufferData(c.ELEMENT_ARRAY_BUFFER,new Uint16Array([0,1,2,0,2,3]),c.STATIC_DRAW),c.vertexAttribPointer(0,2,c.FLOAT,!1,0,0),c.enableVertexAttribArray(0),(e,t=!1)=>{e?(c.viewport(0,0,e.width,e.height),c.bindFramebuffer(c.FRAMEBUFFER,e.fbo)):(c.viewport(0,0,c.drawingBufferWidth,c.drawingBufferHeight),c.bindFramebuffer(c.FRAMEBUFFER,null)),t&&(c.clearColor(0,0,0,0),c.clear(c.COLOR_BUFFER_BIT)),c.drawElements(c.TRIANGLES,6,c.UNSIGNED_SHORT,0)}),D=x(g,C),B=x(g,E),F=x(g,y),N=x(g,R),O=x(g,b),U=x(g,S),z=x(g,w),I=x(g,_),M=x(g,A),P=new class{vertexShader;fragmentShaderSource;programs;activeProgram;uniforms;constructor(e,t){this.vertexShader=e,this.fragmentShaderSource=t,this.programs={},this.activeProgram=null,this.uniforms={}}setKeywords(e){let t=e.reduce((e,t)=>e+function(e){let t=0;for(let r=0;r<e.length;r+=1)t=(t<<5)-t+e.charCodeAt(r)|0;return t}(t),0);this.programs[t]??=x(this.vertexShader,v(c.FRAGMENT_SHADER,this.fragmentShaderSource,e)),this.activeProgram=this.programs[t],this.uniforms=this.activeProgram.uniforms}bind(){this.activeProgram&&this.activeProgram.bind()}}(g,T);P.setKeywords([]);let G=Date.now(),j=0,X=0,H=!0,Y=!1,V=(e,t,r,i,a,o)=>{let n=c.createTexture(),l=c.createFramebuffer();if(!n||!l)throw Error("Unable to create WebGL framebuffer.");return c.activeTexture(c.TEXTURE0),c.bindTexture(c.TEXTURE_2D,n),c.texParameteri(c.TEXTURE_2D,c.TEXTURE_MIN_FILTER,o),c.texParameteri(c.TEXTURE_2D,c.TEXTURE_MAG_FILTER,o),c.texParameteri(c.TEXTURE_2D,c.TEXTURE_WRAP_S,c.CLAMP_TO_EDGE),c.texParameteri(c.TEXTURE_2D,c.TEXTURE_WRAP_T,c.CLAMP_TO_EDGE),c.texImage2D(c.TEXTURE_2D,0,r,e,t,0,i,a,null),c.bindFramebuffer(c.FRAMEBUFFER,l),c.framebufferTexture2D(c.FRAMEBUFFER,c.COLOR_ATTACHMENT0,c.TEXTURE_2D,n,0),c.viewport(0,0,e,t),c.clear(c.COLOR_BUFFER_BIT),{texture:n,fbo:l,width:e,height:t,texelSizeX:1/e,texelSizeY:1/t,attach:e=>(c.activeTexture(c.TEXTURE0+e),c.bindTexture(c.TEXTURE_2D,n),e)}},k=(e,t,r,i,a,o)=>{let n=V(e,t,r,i,a,o),l=V(e,t,r,i,a,o);return{width:e,height:t,texelSizeX:n.texelSizeX,texelSizeY:n.texelSizeY,get read(){return n},set read(value){n=value},get write(){return l},set write(value){l=value},swap(){let e=n;n=l,l=e}}},W=(e,t,r,i,a,o,n)=>{var l;let s;return e.width===t&&e.height===r?e:(l=e.read,s=V(t,r,i,a,o,n),D.bind(),c.uniform1i(D.uniforms.uTexture,l.attach(0)),L(s),e.read=s,e.write=V(t,r,i,a,o,n),e.width=t,e.height=r,e.texelSizeX=1/t,e.texelSizeY=1/r,e)},$=()=>{let e=d(c,128),t=d(c,p.supportLinearFiltering?1024:512),l=p.supportLinearFiltering?c.LINEAR:c.NEAREST;c.disable(c.BLEND),r=r?W(r,t.width,t.height,p.formatRGBA.internalFormat,p.formatRGBA.format,p.halfFloatTexType,l):k(t.width,t.height,p.formatRGBA.internalFormat,p.formatRGBA.format,p.halfFloatTexType,l),i=i?W(i,e.width,e.height,p.formatRG.internalFormat,p.formatRG.format,p.halfFloatTexType,l):k(e.width,e.height,p.formatRG.internalFormat,p.formatRG.format,p.halfFloatTexType,l),a=V(e.width,e.height,p.formatR.internalFormat,p.formatR.format,p.halfFloatTexType,c.NEAREST),o=V(e.width,e.height,p.formatR.internalFormat,p.formatR.format,p.halfFloatTexType,c.NEAREST),n=k(e.width,e.height,p.formatR.internalFormat,p.formatR.format,p.halfFloatTexType,c.NEAREST)},q=()=>{let t=f(e.clientWidth),r=f(e.clientHeight);return(e.width!==t||e.height!==r)&&(e.width=t,e.height=r,!0)},K=(t,a,o,n,l)=>{var s,u;let d;F.bind(),c.uniform1i(F.uniforms.uTarget,i.read.attach(0)),c.uniform1f(F.uniforms.aspectRatio,e.width/e.height),c.uniform2f(F.uniforms.point,t,a),c.uniform3f(F.uniforms.color,o,n,0),c.uniform1f(F.uniforms.radius,(u=.005,(d=(s=e).width/s.height)>1?u*d:u)),L(i.write),i.swap(),c.uniform1i(F.uniforms.uTarget,r.read.attach(0)),c.uniform3f(F.uniforms.color,l.r,l.g,l.b),L(r.write),r.swap()},Q=()=>{var e;let t;if(Y||(X=requestAnimationFrame(Q),!H))return;let l=Date.now(),s=Math.min((l-G)/1e3,.016666);G=l,q()&&$(),(j+=10*s)>=1&&(e=j,j=0==(t=1)?0:(e-0)%t+0,h.color=m()),h.moved&&(h.moved=!1,K(h.texcoordX,h.texcoordY,6e3*h.deltaX,6e3*h.deltaY,h.color));c.disable(c.BLEND),U.bind(),c.uniform2f(U.uniforms.texelSize,i.texelSizeX,i.texelSizeY),c.uniform1i(U.uniforms.uVelocity,i.read.attach(0)),L(o),z.bind(),c.uniform2f(z.uniforms.texelSize,i.texelSizeX,i.texelSizeY),c.uniform1i(z.uniforms.uVelocity,i.read.attach(0)),c.uniform1i(z.uniforms.uCurl,o.attach(1)),c.uniform1f(z.uniforms.curl,10),c.uniform1f(z.uniforms.dt,s),L(i.write),i.swap(),O.bind(),c.uniform2f(O.uniforms.texelSize,i.texelSizeX,i.texelSizeY),c.uniform1i(O.uniforms.uVelocity,i.read.attach(0)),L(a),B.bind(),c.uniform1i(B.uniforms.uTexture,n.read.attach(0)),c.uniform1f(B.uniforms.value,.1),L(n.write),n.swap(),I.bind(),c.uniform2f(I.uniforms.texelSize,i.texelSizeX,i.texelSizeY),c.uniform1i(I.uniforms.uDivergence,a.attach(0));for(let e=0;e<20;e+=1)c.uniform1i(I.uniforms.uPressure,n.read.attach(1)),L(n.write),n.swap();M.bind(),c.uniform2f(M.uniforms.texelSize,i.texelSizeX,i.texelSizeY),c.uniform1i(M.uniforms.uPressure,n.read.attach(0)),c.uniform1i(M.uniforms.uVelocity,i.read.attach(1)),L(i.write),i.swap(),N.bind(),c.uniform2f(N.uniforms.texelSize,i.texelSizeX,i.texelSizeY),p.supportLinearFiltering||c.uniform2f(N.uniforms.dyeTexelSize,i.texelSizeX,i.texelSizeY);let u=i.read.attach(0);c.uniform1i(N.uniforms.uVelocity,u),c.uniform1i(N.uniforms.uSource,u),c.uniform1f(N.uniforms.dt,s),c.uniform1f(N.uniforms.dissipation,2),L(i.write),i.swap(),p.supportLinearFiltering||c.uniform2f(N.uniforms.dyeTexelSize,r.texelSizeX,r.texelSizeY),c.uniform1i(N.uniforms.uVelocity,i.read.attach(0)),c.uniform1i(N.uniforms.uSource,r.read.attach(1)),c.uniform1f(N.uniforms.dissipation,3.5),L(r.write),r.swap(),c.blendFunc(c.ONE,c.ONE_MINUS_SRC_ALPHA),c.enable(c.BLEND),P.bind(),c.uniform2f(P.uniforms.texelSize,1/c.drawingBufferWidth,1/c.drawingBufferHeight),c.uniform1i(P.uniforms.uTexture,r.read.attach(0)),L(null)},Z=(t,r)=>{var i,a,o,n;let l,s,c=e.getBoundingClientRect(),u=f(t-c.left),d=f(r-c.top);h.prevTexcoordX=h.texcoordX,h.prevTexcoordY=h.texcoordY,h.texcoordX=u/e.width,h.texcoordY=1-d/e.height,i=e,a=h.texcoordX-h.prevTexcoordX,h.deltaX=(l=i.width/i.height)<1?a*l:a,o=e,n=h.texcoordY-h.prevTexcoordY,h.deltaY=(s=o.width/o.height)>1?n/s:n,h.moved=h.texcoordX>=0&&h.texcoordX<=1&&h.texcoordY>=0&&h.texcoordY<=1},J=e=>{Z(e.clientX,e.clientY)},ee=e=>{let t=e.targetTouches[0];t&&Z(t.clientX,t.clientY)},et=e=>{Z(e.clientX,e.clientY),K(h.texcoordX,h.texcoordY,10*(Math.random()-.5),30*(Math.random()-.5),m())},er=new IntersectionObserver(([e])=>{H=!!e?.isIntersecting,G=Date.now()});q(),$();for(let e=0;e<6;e+=1)K(Math.random(),Math.random(),900*(Math.random()-.5),900*(Math.random()-.5),m());return er.observe(e),t.addEventListener("mousemove",J,{passive:!0}),t.addEventListener("mousedown",et,{passive:!0}),t.addEventListener("touchmove",ee,{passive:!0}),X=requestAnimationFrame(Q),()=>{Y=!0,cancelAnimationFrame(X),er.disconnect(),t.removeEventListener("mousemove",J),t.removeEventListener("mousedown",et),t.removeEventListener("touchmove",ee)}}(r,i)},[e]),(0,i.jsx)("canvas",{ref:t,className:n,"aria-hidden":"true","data-fluid-background":!0})}])},75383,e=>{"use strict";function t(e){return e?Array.isArray(e)?t(e[0]):e.url||"attributes"in e&&e.attributes?.url?e:"data"in e?t(e.data):null:null}function r(e,t){return/^https?:\/\//i.test(e)||!t?e:new URL(e,t).toString()}e.s(["getStrapiImageProps",0,function(e,i,a="large"){let o=t(e);if(!o)return null;let n="attributes"in o&&o.attributes?o.attributes:o,l=n.formats,s=l?.[a],c=s?.url??n.url,u=s?.width??n.width,d=s?.height??n.height;return c&&u&&d?{src:r(c,i),alt:n.alternativeText??"",width:u,height:d}:null},"getStrapiMediaUrl",0,function(e,i){let a,o=(a=t(e))?a.url?a.url:"attributes"in a&&a.attributes?.url?a.attributes.url:null:null;return o?r(o,i):null}])},82968,84772,e=>{"use strict";var t=e.i(43476);e.i(50639);var r=e.i(90289);let i=(0,r.css)({width:"full",px:"grid"}),a=(0,r.css)({display:"flex",flexWrap:"wrap",mx:"calc({spacing.grid} / -2)"}),o=(0,r.css)({minWidth:0,display:"flex",flexDirection:"column",flex:{base:"0 0 calc(var(--grid-col-base) / 3 * 100%)",sm:"0 0 calc(var(--grid-col-sm) / 12 * 100%)",md:"0 0 calc(var(--grid-col-md) / 12 * 100%)",lg:"0 0 calc(var(--grid-col-lg) / 12 * 100%)",xl:"0 0 calc(var(--grid-col-xl) / 12 * 100%)"},maxWidth:{base:"calc(var(--grid-col-base) / 3 * 100%)",sm:"calc(var(--grid-col-sm) / 12 * 100%)",md:"calc(var(--grid-col-md) / 12 * 100%)",lg:"calc(var(--grid-col-lg) / 12 * 100%)",xl:"calc(var(--grid-col-xl) / 12 * 100%)"},px:"calc({spacing.grid} / 2)",ml:{base:"calc(var(--grid-col-offset-base) / 3 * 100%)",sm:"calc(var(--grid-col-offset-sm) / 12 * 100%)",md:"calc(var(--grid-col-offset-md) / 12 * 100%)",lg:"calc(var(--grid-col-offset-lg) / 12 * 100%)",xl:"calc(var(--grid-col-offset-xl) / 12 * 100%)"}});function n(...e){return e.filter(Boolean).join(" ")}function l(e,t,r){return Math.max(t,Math.min(r,e))}function s(e,t,r,i){return e?l(e-1,0,i-r):void 0!==t?l(t,0,i-r):0}e.s(["GridCol",0,function({className:e,span:r,base:i,sm:a,md:c,lg:u,xl:d,baseStart:m,smStart:f,mdStart:p,lgStart:h,xlStart:v,baseOffset:x,smOffset:g,mdOffset:E,lgOffset:T,xlOffset:y,style:R,...b}){let S=l(i??(r?Math.min(r,3):3),1,3),w=l(a,1,12),_=l(c??w,1,12),A=l(u??_,1,12),C=l(d??A,1,12),L=s(m,x,S,3),D=s(f,g,w,12),B=void 0!==p||void 0!==E?s(p,E,_,12):D,F=void 0!==h||void 0!==T?s(h,T,A,12):B,N=void 0!==v||void 0!==y?s(v,y,C,12):F,O={...R,"--grid-col-base":String(S),"--grid-col-sm":String(w),"--grid-col-md":String(_),"--grid-col-lg":String(A),"--grid-col-xl":String(C),"--grid-col-offset-base":String(L),"--grid-col-offset-sm":String(D),"--grid-col-offset-md":String(B),"--grid-col-offset-lg":String(F),"--grid-col-offset-xl":String(N)};return(0,t.jsx)("div",{className:n(o,e),style:O,...b})},"GridContainer",0,function({className:e,...r}){return(0,t.jsx)("div",{className:n(i,e),...r})},"GridRow",0,function({className:e,...r}){return(0,t.jsx)("div",{className:n(a,e),...r})}],84772),e.s([],82968)},32854,e=>{"use strict";var t=e.i(43476),r=e.i(57688),i=e.i(22016),a=e.i(18566),o=e.i(75383);e.i(50639);var n=e.i(90289),l=e.i(6315);e.i(82968);var s=e.i(84772),c=e.i(49994),u=e.i(6659);e.i(52531);var d=e.i(39877);let m={root:(0,n.css)({minHeight:"viewport",position:"relative",overflow:"hidden",bg:"transparent",color:"brown",display:"flex",flexDirection:"column"}),mainContainer:(0,n.css)({flex:"1 1 auto",position:"relative",zIndex:1,display:"flex",flexDirection:"column"}),logo:(0,n.css)({width:{base:"108px",sm:"132px",md:"132px",xl:"150px"},height:"auto",display:"block"}),productLink:(0,n.css)({display:"inline-flex",width:"100%",whiteSpace:"nowrap",transition:"opacity 160ms ease",_hover:{opacity:.72},_focusVisible:{outlineOffset:"4px",outline:"2px solid {colors.brown}"}}),topRow:(0,n.css)({position:"relative"}),topLogoCol:(0,n.css)({visibility:"hidden",pointerEvents:"none",opacity:0,order:{base:1,sm:0,md:0}}),topTitleCol:(0,n.css)({visibility:"hidden",pointerEvents:"none",opacity:0,order:{base:3,sm:0,md:0}}),topMailCol:(0,n.css)({visibility:"hidden",pointerEvents:"none",opacity:0,order:{base:2,sm:0,md:0}}),mobileLanguage:(0,n.css)({position:"absolute",right:"calc({spacing.grid} / 2)",top:"100px",display:{base:"inline-flex",sm:"none",md:"none"},gap:"2px",width:"fit-content",zIndex:1}),eu:(0,n.css)({width:{base:"338px",sm:"355px",xl:"439px"},maxWidth:"100%",height:"auto",display:"block"}),menu:(0,n.css)({display:"flex",flexDirection:"column",gap:"0",mt:{base:"74px",sm:"none",md:"none"},mb:{base:"40px",sm:"60px",md:"60px",xl:"84px"},rowGap:{base:"20px",sm:"4px",md:"4px"}}),menuLink:(0,n.css)({display:"inline-flex",width:"fit-content",transition:"opacity 160ms ease",_hover:{opacity:.72},_focusVisible:{outline:"2px solid {colors.brown}",outlineOffset:"4px"}}),menuText:(0,n.css)({fontFamily:"body",fontWeight:"regular"}),social:(0,n.css)({display:"flex",flexDirection:"column",gap:{base:"8px",sm:"4px",md:"4px"}}),link:(0,n.css)({width:"100%",transition:"opacity 160ms ease",overflowX:"visible !important",_hover:{opacity:.72},_focusVisible:{outline:"2px solid {colors.brown}",outlineOffset:"4px"}}),address:(0,n.css)({display:"flex",flexDirection:"column",marginTop:{base:"40px",sm:"60px",md:"60px",lg:"0px"},gap:{base:"12px",sm:"12px",md:"12px"},fontStyle:"normal"}),phone:(0,n.css)({display:"block",whiteSpace:"nowrap",wordBreak:"keep-all",overflowWrap:"normal",hyphens:"none","& .klimt-contact-split-word":{whiteSpace:"nowrap",wordBreak:"keep-all",overflowWrap:"normal",hyphens:"none"}}),addressText:(0,n.css)({display:"block",whiteSpace:"pre-line",wordBreak:"normal",overflowWrap:"normal",hyphens:"none","& .klimt-contact-split-word":{wordBreak:"normal",overflowWrap:"normal",hyphens:"none"}}),footerContainer:(0,n.css)({position:"relative",zIndex:1,borderTop:"1px solid rgba(25, 23, 20, 0.1)"}),footerRow:(0,n.css)({py:"20px","&&":{display:{base:"grid",md:"flex"},mx:{base:"0",md:"calc({spacing.grid} / -2)"}},gridTemplateAreas:{base:'"privacy badge" "copyright dops"',sm:'"language badge copyright dops privacy"'},gridTemplateColumns:{base:"max-content minmax(0, 1fr)",sm:"auto auto minmax(0, 1fr) auto auto"},columnGap:{base:"8px",sm:"16px",md:"0"},rowGap:{base:"12px",sm:"0"},alignItems:"center","@media (max-width: 1023px)":{"& > div":{maxWidth:"none",ml:"0",px:"0"}}}),aiContentBadge:(0,n.css)({gridArea:"badge",justifySelf:{base:"end",sm:"start"},width:{base:"94.2746px",xl:"145.084px"},position:{base:"static",md:"absolute"},top:{md:"22.6px",xl:"16.8px"},left:{md:"6.875vw"},lineHeight:0}),aiContentBadgeImage:(0,n.css)({display:"block",width:{base:"94.2746px",xl:"145.084px"},height:"auto"}),footerLanguageCol:(0,n.css)({gridArea:"language",display:{base:"none",sm:"flex",md:"flex"}}),language:(0,n.css)({display:"inline-flex",gap:"2px",width:"fit-content"}),copyright:(0,n.css)({fontSize:{base:"clamp(11px, 3.2vw, 14px)",sm:"14px",xl:"18px"},whiteSpace:{base:"nowrap"}}),copyrightCol:(0,n.css)({gridArea:"copyright",display:"flex",justifyContent:{base:"flex-start",sm:"center"},order:{base:3,sm:0,md:0},marginTop:"0"}),dopsCol:(0,n.css)({gridArea:"dops",display:"flex",justifyContent:"center",order:{base:2,sm:0,md:0}}),privacyCol:(0,n.css)({gridArea:"privacy",order:{base:1,sm:0,md:0}}),privacy:(0,n.css)({display:"inline-flex",width:"100%",textAlign:{base:"left",sm:"right",md:"right"}}),dopsText:(0,n.css)({fontSize:{base:"clamp(11px, 3.2vw, 14px)",sm:"14px",xl:"18px"}}),dops:(0,n.css)({overflowX:"visible",display:{base:"flex",sm:"block",md:"block"},justifyContent:"flex-end"}),inactiveLanguage:(0,n.css)({opacity:.42})},f=(0,n.css)({py:{base:"20px 40px",sm:"32px",md:"32px"},rowGap:{base:"40px"}}),p=(0,n.css)({alignItems:"start",py:{base:"40px",sm:"160px",md:"160px",xl:"200px"}});e.s(["ContactBlock",0,function({className:e,config:n,locale:h,navigationContext:v="home",mediaBaseUrl:x,wines:g=[]}){let E=(0,a.usePathname)().replace(/^\/(en|fr)(?=\/|$)/,`/${"en"===h?"fr":"en"}`),T=new Date().getFullYear(),y=(0,o.getStrapiImageProps)(n.funding_logo,x),R=n.address?.mail??"",b=[...g.map(e=>(function(e){var t;if(!e){let t=(0,c.getSectionNavigationItem)(e);return{href:t.href,label:t.label,sectionTarget:t.target}}let r=(t=e.documentId,`wine-${t}`);return{anchorId:r,href:`#${r}`,label:e.name,wineId:e.documentId}})(e)),...(n.section_list??[]).map(e=>{let t=(0,c.getSectionNavigationItem)(e);return{href:"contacts"===t.target&&R?`mailto:${R}`:t.href,label:t.label,sectionTarget:t.target}})].map(e=>({...e,href:"page"===v&&e.href.startsWith("#")?`/${h}${e.href}`:e.href})),S=["privacy","/privacy"].includes(n.privacy?.url??"")?`/${h}/privacy`:n.privacy?.url;return(0,t.jsxs)("section",{className:[m.root,e].filter(Boolean).join(" "),id:"contacts","data-contact-section":!0,children:[(0,t.jsxs)(s.GridContainer,{className:m.mainContainer,children:[(0,t.jsxs)(s.GridRow,{className:`${f} ${m.topRow}`,children:[(0,t.jsx)(s.GridCol,{className:m.topLogoCol,base:1,sm:2,md:2,children:(0,t.jsx)("div",{"data-contact-reveal":!0,children:(0,t.jsx)(i.default,{href:`/${h}`,"aria-label":"Haley Austria home",children:(0,t.jsx)(r.default,{className:m.logo,src:"logo.png",alt:"",width:133,height:54})})})}),(0,t.jsx)(s.GridCol,{className:m.topTitleCol,base:2,sm:3,smOffset:4,md:3,mdOffset:4,lg:4,children:(0,t.jsx)("div",{"data-contact-reveal":!0,children:(0,t.jsx)(d.Text,{as:"p",textStyle:"bodyText",color:"brown","data-contact-split":!0,children:n.contact_title})})}),(0,t.jsx)(s.GridCol,{className:m.topMailCol,base:2,sm:3,md:3,lg:2,children:(0,t.jsx)("a",{className:m.productLink,"data-contact-reveal":!0,href:"mailto:"+R,children:(0,t.jsx)(d.Text,{textStyle:"bodyText",color:"brown",textAlign:"right",width:"100%","data-contact-split":!0,children:R})})}),(0,t.jsxs)(i.default,{className:m.mobileLanguage,href:E,children:[(0,t.jsx)(d.Text,{className:"en"!==h?m.inactiveLanguage:"",as:"span",textStyle:"bodyText",color:"brown",children:"En"}),(0,t.jsx)(d.Text,{className:m.inactiveLanguage,as:"span",textStyle:"bodyText",color:"brown",children:"/"}),(0,t.jsx)(d.Text,{className:"fr"!==h?m.inactiveLanguage:"",as:"span",textStyle:"bodyText",color:"brown",children:"Fr"})]})]}),(0,t.jsxs)(s.GridRow,{className:p,children:[(0,t.jsx)(s.GridCol,{base:3,sm:5,md:5,lg:4,children:(0,t.jsx)("div",{"data-contact-reveal":!0,children:y&&(0,t.jsx)(r.default,{className:m.eu,src:y.src,alt:y.alt||"WIR leben Land — Gemeinsame Agrarpolitik Österreich. Funded by the European Union.",width:y.width??439,height:y.height??65,unoptimized:!0})})}),(0,t.jsxs)(s.GridCol,{base:2,sm:4,smOffset:1,md:4,mdOffset:1,lg:4,lgOffset:2,children:[(0,t.jsx)("nav",{className:m.menu,"data-contact-reveal":!0,"aria-label":"Contact section navigation",children:b.map(e=>(0,t.jsx)("a",{className:m.menuLink,href:e.href,onClick:t=>{e.href.startsWith("mailto:")||"page"===v||((t.preventDefault(),e.wineId)?window.dispatchEvent(new CustomEvent(c.WINE_ANCHOR_REQUEST_EVENT,{detail:{wineId:e.wineId,anchorId:e.anchorId,href:e.href}})):!e.sectionTarget?(0,u.smoothScrollTo)(e.href):window.dispatchEvent(new CustomEvent(c.SECTION_ANCHOR_REQUEST_EVENT,{cancelable:!0,detail:{target:e.sectionTarget,href:e.href,label:e.label}}))&&(0,u.smoothScrollTo)(e.href))},children:(0,t.jsx)(d.Text,{className:m.menuText,textStyle:"heading4",as:"span",color:"brown","data-contact-split":!0,children:e.label})},`${e.href}:${e.label}`))}),(0,t.jsx)("div",{className:m.social,"data-contact-reveal":!0,children:n.social?.map(e=>(0,t.jsx)("a",{className:m.link,href:e.url,target:"_blank",rel:"noreferrer",children:(0,t.jsx)(d.Text,{as:"span",textStyle:"bodyText",color:"brown","data-contact-split":!0,children:e.label})},e.id))})]}),(0,t.jsx)(s.GridCol,{base:2,sm:4,smOffset:6,md:3,mdOffset:6,lg:2,lgOffset:0,children:(0,t.jsxs)("address",{className:m.address,"data-contact-reveal":!0,children:[(0,t.jsx)("a",{className:m.link,href:`tel:${n.address.phone.replace(/[^\d+]/g,"")}`,children:(0,t.jsx)(d.Text,{className:m.phone,textStyle:"heading4",as:"span",color:"brown","data-contact-split":!0,children:n.address.phone})}),(0,t.jsx)(d.Text,{className:m.addressText,as:"span",textStyle:"bodyText",color:"brown","data-contact-split":!0,children:n.address.address})]})})]})]}),(0,t.jsx)(s.GridContainer,{className:m.footerContainer,children:(0,t.jsxs)(s.GridRow,{className:m.footerRow,children:[(0,t.jsx)("div",{className:m.aiContentBadge,"data-contact-reveal":!0,"data-ai-content-badge":!0,children:(0,t.jsx)(r.default,{className:m.aiContentBadgeImage,src:"ai-modified.svg",alt:"AI MODIFIED",width:145.084,height:31.41,unoptimized:!0})}),(0,t.jsx)(s.GridCol,{className:m.footerLanguageCol,base:1,sm:3,md:2,children:(0,t.jsx)("div",{"data-contact-reveal":!0,children:(0,t.jsxs)(i.default,{className:m.language,href:E,children:[(0,t.jsx)(d.Text,{className:"en"!==h?m.inactiveLanguage:"",as:"span",textStyle:"bodyText",color:"brown",children:"En"}),(0,t.jsx)(d.Text,{className:m.inactiveLanguage,as:"span",textStyle:"bodyText",color:"brown",children:"/"}),(0,t.jsx)(d.Text,{className:"fr"!==h?m.inactiveLanguage:"",as:"span",textStyle:"bodyText",color:"brown",children:"Fr"})]})})}),(0,t.jsx)(s.GridCol,{className:m.copyrightCol,base:2,sm:5,smOffset:0,md:3,mdOffset:4,lg:2,lgOffset:4,children:(0,t.jsx)("div",{"data-contact-reveal":!0,children:(0,t.jsxs)(d.Text,{className:m.copyright,as:"p",textStyle:"bodyText",color:"brown","data-contact-split":!0,children:["© ",T," ",l.i18n[h].copyright]})})}),(0,t.jsx)(s.GridCol,{className:m.dopsCol,base:2,sm:3,md:1,lg:1,lgOffset:1,children:(0,t.jsx)("div",{"data-contact-reveal":!0,style:{overflowX:"visible"},children:(0,t.jsx)("a",{className:`${m.link} ${m.dops}`,href:"https://dops.agency/",children:(0,t.jsx)(d.Text,{className:m.dopsText,as:"p",textStyle:"bodyText",color:"brown",style:{overflowX:"visible"},textAlign:{base:"right",sm:"left",md:"left"},whiteSpace:"nowrap","data-contact-split":!0,children:"Website by Dops"})})})}),(0,t.jsx)(s.GridCol,{className:m.privacyCol,base:1,sm:3,md:2,lg:2,children:(0,t.jsx)("div",{"data-contact-reveal":!0,children:(0,t.jsx)("a",{className:`${m.link} ${m.privacy}`,href:S,children:(0,t.jsx)(d.Text,{as:"p",textStyle:"bodyText",color:"brown",textAlign:{base:"left",sm:"right",md:"right"},width:"100%",whiteSpace:"nowrap","data-contact-split":!0,children:n.privacy?.label})})})})]})})]})}],32854)},90530,e=>{"use strict";var t=e.i(43882);let r=[t.SELECTORS.HERO_SECTION,t.SELECTORS.HERO_TITLE,t.SELECTORS.HERO_COPY,t.SELECTORS.HERO_SCROLL,t.SELECTORS.HERO_MENU,t.SELECTORS.HERO_BOTTLE,t.SELECTORS.HERO_BEHIND,t.SELECTORS.HERO_BEHIND_EYEBROW,t.SELECTORS.HERO_BEHIND_TEXT,t.SELECTORS.WINE_PANEL,t.SELECTORS.WINE_RULE,t.SELECTORS.WINE_DOT,t.SELECTORS.BUY_REVEAL,t.SELECTORS.BUY_BOTTLE,t.SELECTORS.BUY_BRANCH,t.SELECTORS.CONTACT_REVEAL,".char",".word",".line",".char-mask",".klimt-wine-split-line",".klimt-seq-split-line",".klimt-buy-split-line",".klimt-contact-split-line"],i=[t.SELECTORS.HERO_SHOWCASE_SPOTLIGHT,t.SELECTORS.CULTURE_SEQUENCE,t.SELECTORS.SEQUENCE_DIM_OVERLAY,t.SELECTORS.CAROUSEL_COVER_PANEL];function a(e){e.style.opacity="1",e.style.visibility="visible",e.style.transform="none"}function o(e){e.style.opacity="0",e.style.visibility="hidden",e.style.pointerEvents="none"}e.s(["applyHomePageMotionFallback",0,function(e){e.dataset.homeMotionFallback="true";let n=e.querySelector(t.SELECTORS.HERO_SHOWCASE_SECTION);n&&(n.dataset.wineStatic="true"),r.forEach(t=>{e.querySelectorAll(t).forEach(a)}),i.forEach(t=>{e.querySelectorAll(t).forEach(o)}),e.querySelectorAll(t.SELECTORS.CAROUSEL_TRANSITION_PANEL).forEach(e=>{e.style.transform="none"}),document.documentElement.dataset.klimtHeroMotionReady="true",document.documentElement.dataset.klimtHeroBottleEntrySettled="true",window.dispatchEvent(new Event(t.EVENTS.HERO_MOTION_READY))}])},94318,e=>{"use strict";var t=e.i(89970);function r(e,t=document){return t.querySelector(e)}e.s(["qs",0,r,"qsa",0,function(e,r=document){return t.default.utils.toArray(e,r)},"requiredElement",0,function(e,t,i){let a=r(e,t);if(!a)throw Error(`[HomePageMotion] ${i} is rendered but required element is missing: ${e}`);return a}])},15259,e=>{"use strict";var t=e.i(89970);e.s(["clamp01",0,function(e){return t.default.utils.clamp(0,1,e)},"getStaggeredTweenSpan",0,function(e,t,r){return t+Math.max(0,e-1)*r},"interpolate",0,function(e,r,i){return t.default.utils.interpolate(e,r,i)}])},48352,e=>{"use strict";var t=e.i(42957),r=e.i(43882),i=e.i(94318),a=e.i(15259);let o=2*Math.tan(t.BUY_CAMERA.fov*Math.PI/360)*t.BUY_CAMERA.position[2],n=2*Math.tan(t.HERO_CAMERA.fov*Math.PI/360)*t.HERO_CAMERA.position[2];function l(){return window.innerWidth>=r.BREAKPOINTS.TABLET_MIN&&window.innerWidth<r.BREAKPOINTS.DESKTOP_MIN}function s(){return window.innerWidth>=r.BREAKPOINTS.SMALL_TABLET_MIN&&window.innerWidth<r.BREAKPOINTS.TABLET_MIN}function c(){return window.innerWidth<r.BREAKPOINTS.SMALL_TABLET_MIN}function u(e){return e*Math.PI/180}function d(e){return s()?{...e,zoom:.9*e.zoom}:e}function m(e,t,r){let i=window.getComputedStyle(e).getPropertyValue(t).trim();if(!i)return r;let a=Number.parseFloat(i);return Number.isFinite(a)?a:r}let f=2*Math.PI,p={x:0,y:.045*n,z:0,yaw:u(0),roll:u(0),pitch:u(0),zoom:.9},h={...p,y:.085*n,zoom:.94},v={...h},x={...p,y:.132*n,zoom:.75},g=p.yaw-2*f,E={x:0,y:4.45,z:0,yaw:u(-34),roll:u(-14),pitch:u(-6),zoom:.82},T={entry:{from:{x:0,y:4.45,z:0,yaw:u(-34),roll:u(-14),pitch:u(-6),zoom:.92}},hero:{front:p},heroBehind:{spinPeak:{x:0,y:.09,z:0,yaw:p.yaw-u(360),roll:u(-45),pitch:u(0),zoom:1},rollAmount:u(0),pitchAmount:u(0)},wineReveal:{settled:{x:0,y:-.02,z:0,yaw:g,roll:0,pitch:0,zoom:1},rollAmount:0,pitchAmount:0},wineSwitch:{front:{x:0,y:-.02,z:0,yaw:g,roll:0,pitch:0,zoom:1},midSpin:{x:0,y:-.015,z:0,yaw:p.yaw+f+Math.PI,roll:u(0),pitch:u(0),zoom:1},rollAmount:u(0),identitySwitchProgress:.5,identityBlendRange:.64},cultureHandoff:{x:0,y:-.02,z:0,yaw:p.yaw+f,roll:0,pitch:0,zoom:1},buyReveal:{from:R(t.BUY_BOTTLE_REVEAL_POSE.from),settled:R(t.BUY_BOTTLE_REVEAL_POSE.settled),rollAmount:u(0)}};function y(e){return c()?.65*e.zoom:s()?.85*e.zoom:l()?.9*e.zoom:e.zoom}function R(e){return{x:e.position[0],y:e.position[1],z:e.position[2],pitch:e.rotation[0],yaw:e.rotation[1],roll:e.rotation[2],zoom:e.zoom}}e.s(["BOTTLE_POSE",0,T,"FULL_TURN",0,f,"getBuyBranchSettledY",0,function(e){let a=(0,i.qs)(r.SELECTORS.BUY_BRANCH),n=(0,i.qs)(r.SELECTORS.BUY_BOTTLE);if(!a||!n)return T.buyReveal.settled.y;let u=a.getBoundingClientRect(),d=n.getBoundingClientRect();if(u.height<=0||d.height<=0)return T.buyReveal.settled.y;let f=d.height/o,p=d.top+d.height/2,h=Math.min(.95,Math.max(.05,m(a,"--buy-branch-contact-ratio",.38)));return(p-(u.top+u.height*h))/f+o*t.BOTTLE_VIEWPORT_HEIGHT_RATIO*e/2+m(a,"--buy-bottle-contact-offset",u.height/f*(c()?-.088:s()||l()?-.082:-.092))},"getBuyPose",0,function(e,t=e.y){return{...e,y:t,zoom:y(e)}},"getBuyPoseZoom",0,y,"getCultureBottleHandoffDuration",0,function(e){return c()?Math.max(e,.58):e},"getCultureHandoffPose",0,function(){return c()?{...T.cultureHandoff,zoom:1}:d(T.cultureHandoff)},"getCultureSequenceStartDelay",0,function(e){return c()?e+.58-.465:e},"getEntryFromPose",0,function(){return s()?d(E):l()?E:T.entry.from},"getHeroFrontPose",0,function(){return c()?x:s()?d(v):l()?h:T.hero.front},"getMobileWinePose",0,function(e){return c()?{...e,zoom:.427}:d(e)},"interpolatePose",0,function(e,t,r){return{x:(0,a.interpolate)(e.x,t.x,r),y:(0,a.interpolate)(e.y,t.y,r),z:(0,a.interpolate)(e.z,t.z,r),yaw:(0,a.interpolate)(e.yaw,t.yaw,r),roll:(0,a.interpolate)(e.roll,t.roll,r),pitch:(0,a.interpolate)(e.pitch,t.pitch,r),zoom:(0,a.interpolate)(e.zoom,t.zoom,r)}},"isMobileViewport",0,c,"isSmallTabletViewport",0,s,"isTabletViewport",0,l])},64724,e=>{"use strict";e.s(["ACTIVE_ASPECT_RATIO",0,926/520,"ACTIVE_ASPECT_RATIO_CSS",0,"926 / 520"])}]);