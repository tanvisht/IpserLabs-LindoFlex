(globalThis.TURBOPACK||(globalThis.TURBOPACK=[])).push(["object"==typeof document?document.currentScript:void 0,5575,e=>{"use strict";var t=e.i(83329),r=e.i(43882),i=e.i(94318);function o(e,t,r){let i=e.createProgram();if(!i)return null;if(e.attachShader(i,t),e.attachShader(i,r),e.bindAttribLocation(i,0,"aPosition"),e.linkProgram(i),!e.getProgramParameter(i,e.LINK_STATUS))return e.deleteProgram(i),null;let o={},a=e.getProgramParameter(i,e.ACTIVE_UNIFORMS);for(let t=0;t<a;t+=1){let r=e.getActiveUniform(i,t);r&&(o[r.name]=e.getUniformLocation(i,r.name))}return{program:i,uniforms:o}}function a(e,t,r){let i=e.createShader(t);return i?(e.shaderSource(i,r),e.compileShader(i),e.getShaderParameter(i,e.COMPILE_STATUS))?i:(e.deleteShader(i),null):null}function u(e,t,r,i,o){let a=n(e,t,r,i,o);return a||(i!==e.UNSIGNED_BYTE||o!==e.LINEAR?n(e,t,r,e.UNSIGNED_BYTE,e.LINEAR):null)}function n(e,t,r,i,o){let a=e.createTexture(),u=e.createFramebuffer();return a&&u?(e.bindTexture(e.TEXTURE_2D,a),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,o),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,o),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE),e.texImage2D(e.TEXTURE_2D,0,e.RGBA,t,r,0,e.RGBA,i,null),e.bindFramebuffer(e.FRAMEBUFFER,u),e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,a,0),e.checkFramebufferStatus(e.FRAMEBUFFER)!==e.FRAMEBUFFER_COMPLETE)?(e.deleteTexture(a),e.deleteFramebuffer(u),null):{texture:a,fbo:u,width:t,height:r}:null}function l(e,t){e.bindFramebuffer(e.FRAMEBUFFER,t.fbo),e.viewport(0,0,t.width,t.height),e.clearColor(0,0,0,0),e.clear(e.COLOR_BUFFER_BIT)}function m(e,t,r){let i=e/t;return i>1?r*i:r}e.s(["createShowcaseCursorSpotlight",0,function(){return{setup:e=>{let n=(0,i.qs)(r.SELECTORS.HERO_SHOWCASE_VIEWPORT,e),s=n?(0,i.qs)(r.SELECTORS.WINE_PANELS_LAYER,n):null,c=s?(0,i.qs)(r.SELECTORS.HERO_SHOWCASE_SPOTLIGHT,s):null,f=s?(0,i.qsa)(r.SELECTORS.WINE_PANEL,s):[],v=window.matchMedia("(hover: hover) and (pointer: fine)").matches;if(!n||!s||!c||!f.length||!v||(0,t.isTouchDevice)())return;let E=c.getContext("webgl",{alpha:!0,antialias:!1,depth:!1,premultipliedAlpha:!1,preserveDrawingBuffer:!1,stencil:!1});if(!E)return;let d=E.getExtension("OES_texture_half_float"),T=E.getExtension("OES_texture_half_float_linear"),h=d?.HALF_FLOAT_OES??E.UNSIGNED_BYTE,R=d&&!T?E.NEAREST:E.LINEAR,p=function(e){let t=a(e,e.VERTEX_SHADER,`
    attribute vec2 aPosition;
    varying vec2 vUv;

    void main() {
      vUv = aPosition * 0.5 + 0.5;
      gl_Position = vec4(aPosition, 0.0, 1.0);
    }
  `),r=a(e,e.FRAGMENT_SHADER,`
    precision highp float;
    precision highp sampler2D;

    varying vec2 vUv;
    uniform sampler2D uTarget;
    uniform float uAspect;
    uniform vec3 uColor;
    uniform vec2 uPoint;
    uniform float uRadius;

    void main() {
      vec2 p = vUv - uPoint;
      p.x *= uAspect;
      vec3 splat = exp(-dot(p, p) / uRadius) * uColor;
      vec3 base = texture2D(uTarget, vUv).xyz;
      gl_FragColor = vec4(base + splat, 1.0);
    }
  `),i=a(e,e.FRAGMENT_SHADER,`
    precision highp float;
    precision highp sampler2D;

    varying vec2 vUv;
    uniform sampler2D uVelocity;
    uniform sampler2D uSource;
    uniform vec2 uVelocityTexelSize;
    uniform vec2 uSourceTexelSize;
    uniform float uDt;
    uniform float uDissipation;

    vec4 bilerp(sampler2D sam, vec2 uv, vec2 sourceTexelSize) {
      vec2 st = uv / sourceTexelSize - 0.5;
      vec2 iuv = floor(st);
      vec2 fuv = fract(st);
      vec4 a = texture2D(sam, (iuv + vec2(0.5, 0.5)) * sourceTexelSize);
      vec4 b = texture2D(sam, (iuv + vec2(1.5, 0.5)) * sourceTexelSize);
      vec4 c = texture2D(sam, (iuv + vec2(0.5, 1.5)) * sourceTexelSize);
      vec4 d = texture2D(sam, (iuv + vec2(1.5, 1.5)) * sourceTexelSize);
      return mix(mix(a, b, fuv.x), mix(c, d, fuv.x), fuv.y);
    }

    void main() {
      vec2 coord = vUv - uDt * texture2D(uVelocity, vUv).xy * uVelocityTexelSize;
      vec4 result = bilerp(uSource, coord, uSourceTexelSize);
      float decay = 1.0 + uDissipation * uDt;
      gl_FragColor = result / decay;
    }
  `),u=a(e,e.FRAGMENT_SHADER,`
    precision highp float;

    varying vec2 vUv;
    uniform sampler2D uSmoke;
    uniform sampler2D uImage;
    uniform vec2 uResolution;
    uniform vec2 uImageSize;
    uniform float uOpacity;

    vec2 coverUv(vec2 uv, vec2 imageSize, vec2 resolution) {
      float imageAspect = imageSize.x / imageSize.y;
      float resolutionAspect = resolution.x / resolution.y;
      vec2 coverScale = resolutionAspect > imageAspect
        ? vec2(1.0, resolutionAspect / imageAspect)
        : vec2(imageAspect / resolutionAspect, 1.0);

      return (uv - 0.5) / coverScale + 0.5;
    }

    void main() {
      vec2 screenUv = vec2(vUv.x, 1.0 - vUv.y);
      vec2 imageUv = coverUv(screenUv, uImageSize, uResolution);
      vec4 imageColor = texture2D(uImage, imageUv);
      float insideImage = step(0.0, imageUv.x) * step(imageUv.x, 1.0) * step(0.0, imageUv.y) * step(imageUv.y, 1.0);

      float smoke = texture2D(uSmoke, vUv).r;
      float mask = smoothstep(0.015, 0.72, smoke);
      mask *= smoothstep(0.0, 0.08, smoke);

      float alpha = imageColor.a * mask * uOpacity * insideImage;
      gl_FragColor = vec4(imageColor.rgb * alpha, alpha);
    }
  `);if(!t||!r||!i||!u)return null;let n=e.createBuffer(),l=e.createTexture(),m=o(e,t,r),s=o(e,t,i),c=o(e,t,u);return(e.deleteShader(t),e.deleteShader(r),e.deleteShader(i),e.deleteShader(u),n&&l&&m&&s&&c)?(e.bindBuffer(e.ARRAY_BUFFER,n),e.bufferData(e.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,1,1]),e.STATIC_DRAW),e.enableVertexAttribArray(0),e.vertexAttribPointer(0,2,e.FLOAT,!1,0,0),e.bindTexture(e.TEXTURE_2D,l),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),{advect:s,display:c,imageTexture:l,splat:m,blit(){e.bindBuffer(e.ARRAY_BUFFER,n),e.enableVertexAttribArray(0),e.vertexAttribPointer(0,2,e.FLOAT,!1,0,0),e.drawArrays(e.TRIANGLE_STRIP,0,4)},dispose(){e.deleteTexture(l),e.deleteBuffer(n),e.deleteProgram(m.program),e.deleteProgram(s.program),e.deleteProgram(c.program)}}):(n&&e.deleteBuffer(n),l&&e.deleteTexture(l),[m,s,c].forEach(t=>{t&&e.deleteProgram(t.program)}),null)}(E);if(!p)return;let g=new Image,x={x:.5,y:.5,prevX:.5,prevY:.5,velocityX:0,velocityY:0,hasPosition:!1,lastMoveTime:0},_=0,A=1,U=1,S=1,F=0,b=0,D=0,w=0,P=null,y=null,M=!1,L=!1,X=[],B=(e,t,r)=>Math.min(Math.max(e,t),r),C=(e,t,r)=>e+(t-e)*r,I=()=>{E.bindFramebuffer(E.FRAMEBUFFER,null),E.viewport(0,0,c.width,c.height),E.clearColor(0,0,0,0),E.clear(E.COLOR_BUFFER_BIT)},O=()=>{_||(_=requestAnimationFrame(V))},N=()=>{if(!P)return;let e=P.write;P.write=P.read,P.read=e},z=()=>{if(!y)return;let e=y.write;y.write=y.read,y.read=e},Y=()=>{[...P?[P.read,P.write]:[],...y?[y.read,y.write]:[]].forEach(e=>{E.deleteTexture(e.texture),E.deleteFramebuffer(e.fbo)}),P=null,y=null},G=()=>{let e,t,r,i,o,a,n,m,f,v=s.getBoundingClientRect();A=Math.max(1,Math.round(v.width)),U=Math.max(1,Math.round(v.height)),S=Math.min(window.devicePixelRatio||1,2);let d=Math.max(1,Math.round(A*S)),T=Math.max(1,Math.round(U*S)),p=c.width!==d||c.height!==T;c.width=d,c.height=T,(p||!P)&&(Y(),t=Math.max(2,Math.round((e=A/U)>=1?768:768*e)),r=Math.max(2,Math.round(e>=1?768/e:768)),i=Math.max(2,Math.round(e>=1?192:192*e)),o=Math.max(2,Math.round(e>=1?192/e:192)),a=u(E,t,r,h,R),n=u(E,t,r,h,R),m=u(E,i,o,h,R),f=u(E,i,o,h,R),a&&n&&m&&f&&(P={read:a,write:n},y={read:m,write:f},l(E,a),l(E,n),l(E,m),l(E,f))),O()},V=()=>{_=0;let e=performance.now(),t=D?Math.min((e-D)/1e3,.033):.016;(D=e,w+=t,F=C(F,b,.16),x.velocityX*=.92,x.velocityY*=.92,(e=>{if(P&&y&&(E.disable(E.BLEND),E.useProgram(p.advect.program),E.bindFramebuffer(E.FRAMEBUFFER,y.write.fbo),E.viewport(0,0,y.write.width,y.write.height),E.activeTexture(E.TEXTURE0),E.bindTexture(E.TEXTURE_2D,y.read.texture),E.uniform1i(p.advect.uniforms.uVelocity,0),E.uniform1i(p.advect.uniforms.uSource,0),E.uniform2f(p.advect.uniforms.uVelocityTexelSize,1/y.read.width,1/y.read.height),E.uniform2f(p.advect.uniforms.uSourceTexelSize,1/y.read.width,1/y.read.height),E.uniform1f(p.advect.uniforms.uDt,e),E.uniform1f(p.advect.uniforms.uDissipation,6.2),p.blit(),z(),E.bindFramebuffer(E.FRAMEBUFFER,P.write.fbo),E.viewport(0,0,P.write.width,P.write.height),E.activeTexture(E.TEXTURE0),E.bindTexture(E.TEXTURE_2D,y.read.texture),E.uniform1i(p.advect.uniforms.uVelocity,0),E.activeTexture(E.TEXTURE1),E.bindTexture(E.TEXTURE_2D,P.read.texture),E.uniform1i(p.advect.uniforms.uSource,1),E.uniform2f(p.advect.uniforms.uVelocityTexelSize,1/y.read.width,1/y.read.height),E.uniform2f(p.advect.uniforms.uSourceTexelSize,1/P.read.width,1/P.read.height),E.uniform1f(p.advect.uniforms.uDt,e),E.uniform1f(p.advect.uniforms.uDissipation,4.8),p.blit(),N(),X.length&&P&&y))for(E.disable(E.BLEND),E.useProgram(p.splat.program);X.length;){let e=X.shift();e&&(E.bindFramebuffer(E.FRAMEBUFFER,y.write.fbo),E.viewport(0,0,y.write.width,y.write.height),E.activeTexture(E.TEXTURE0),E.bindTexture(E.TEXTURE_2D,y.read.texture),E.uniform1i(p.splat.uniforms.uTarget,0),E.uniform1f(p.splat.uniforms.uAspect,A/U),E.uniform2f(p.splat.uniforms.uPoint,e.x,e.y),E.uniform3f(p.splat.uniforms.uColor,7200*e.dx*e.force,7200*e.dy*e.force,0),E.uniform1f(p.splat.uniforms.uRadius,m(A,U,.08*e.radius)),p.blit(),z(),E.bindFramebuffer(E.FRAMEBUFFER,P.write.fbo),E.viewport(0,0,P.write.width,P.write.height),E.activeTexture(E.TEXTURE0),E.bindTexture(E.TEXTURE_2D,P.read.texture),E.uniform1i(p.splat.uniforms.uTarget,0),E.uniform1f(p.splat.uniforms.uAspect,A/U),E.uniform2f(p.splat.uniforms.uPoint,e.x,e.y),E.uniform3f(p.splat.uniforms.uColor,e.force,e.force,e.force),E.uniform1f(p.splat.uniforms.uRadius,m(A,U,.11*e.radius)),p.blit(),N())}})(t),P&&L?(E.bindFramebuffer(E.FRAMEBUFFER,null),E.viewport(0,0,c.width,c.height),E.clearColor(0,0,0,0),E.clear(E.COLOR_BUFFER_BIT),E.useProgram(p.display.program),E.activeTexture(E.TEXTURE0),E.bindTexture(E.TEXTURE_2D,P.read.texture),E.uniform1i(p.display.uniforms.uSmoke,0),E.activeTexture(E.TEXTURE1),E.bindTexture(E.TEXTURE_2D,p.imageTexture),E.uniform1i(p.display.uniforms.uImage,1),E.uniform2f(p.display.uniforms.uResolution,c.width,c.height),E.uniform2f(p.display.uniforms.uImageSize,g.naturalWidth,g.naturalHeight),E.uniform1f(p.display.uniforms.uOpacity,F),p.blit()):I(),F>.002||b>.002||Math.abs(x.velocityX)>.08||Math.abs(x.velocityY)>.08||X.length>0)?O():(F=0,I())},H=()=>{b=0,x.velocityX=0,x.velocityY=0,x.hasPosition=!1,O()},W=e=>{var t,i,o,a;let u,n,l,m,c,f,v,E,d,T,h=s.getBoundingClientRect(),R=e.clientX>=h.left&&e.clientX<=h.right&&e.clientY>=h.top&&e.clientY<=h.bottom,p=document.elementsFromPoint(e.clientX,e.clientY).some(e=>e.closest(r.SELECTORS.CULTURE_PANEL));!R||p?H():(M||(M=!0,g.src="MASK_V2.png"),t=B((e.clientX-h.left)/h.width,0,1),i=B(1-(e.clientY-h.top)/h.height,0,1),u=performance.now(),n=x.lastMoveTime?Math.max((u-x.lastMoveTime)/1e3,.016):.016,x.prevX=x.x,x.prevY=x.y,x.x=t,x.y=i,l=x.hasPosition?(t-x.prevX)/n:0,m=x.hasPosition?(i-x.prevY)/n:0,x.velocityX=C(x.velocityX,l,.75),x.velocityY=C(x.velocityY,m,.75),x.hasPosition=!0,x.lastMoveTime=u,b=1,c=B(Math.hypot(o=x.velocityX,a=x.velocityY)/1800,0,1),f=B(o/1500,-1,1),v=B(a/1500,-1,1),E=C(.035,.0275,c),d=C(.42,1,c),T=-v,X.push({x:t,y:i,dx:f,dy:v,radius:E,force:d}),X.push({x:B(t+T*E*.55,0,1),y:B(i+f*E*.55,0,1),dx:.72*f+.18*T,dy:.72*v+.18*f,radius:.62*E,force:.42*d}),X.push({x:B(t-T*E*.42-f*E*.28,0,1),y:B(i-f*E*.42-v*E*.28,0,1),dx:.5*f-.12*T,dy:.5*v-.12*f,radius:.5*E,force:.3*d}),X.length>6&&X.splice(0,X.length-6),O())},k=new ResizeObserver(G);return g.onload=()=>{var e,t,r;L=!0,e=E,t=p.imageTexture,r=g,e.bindTexture(e.TEXTURE_2D,t),e.texImage2D(e.TEXTURE_2D,0,e.RGBA,e.RGBA,e.UNSIGNED_BYTE,r),O()},G(),k.observe(s),document.addEventListener("pointermove",W,{passive:!0}),document.addEventListener("pointerleave",H),window.addEventListener("blur",H),window.addEventListener("resize",G),()=>{_&&cancelAnimationFrame(_),g.onload=null,k.disconnect(),document.removeEventListener("pointermove",W),document.removeEventListener("pointerleave",H),window.removeEventListener("blur",H),window.removeEventListener("resize",G),Y(),p.dispose(),I()}}}}])}]);