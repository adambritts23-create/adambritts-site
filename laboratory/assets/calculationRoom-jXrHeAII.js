import{I as e}from"./index-B-iLSPzQ.js";import{Ft as t,Jt as n,Nt as r,O as i,R as a,T as o,W as s,Xt as c,Yt as l,Zt as u,_t as d,d as f,f as p,gt as m,h,j as g,l as _,lt as v,ot as y,qt as b,s as x,st as S,u as C,ut as w,x as T,xt as E}from"./three.module-DL2ymSlI.js";import{t as ee}from"./GLTFLoader-CPKPCI9d.js";function te(e,n){let r=new t({transparent:!0,depthWrite:!1,uniforms:{room:{value:e},crop:{value:e.repeat},origin:{value:e.offset},level:{value:0}},vertexShader:`
      varying vec3 eye, glassNormal, local;
      varying vec4 projected;
      void main() {
        local = position;
        glassNormal = normalMatrix * normal;
        vec4 mv = modelViewMatrix * vec4(position,1.);
        eye = -mv.xyz;
        projected = projectionMatrix * mv;
        gl_Position = projected;
      }
    `,fragmentShader:`
      uniform sampler2D room;
      uniform vec2 crop, origin;
      uniform float level;
      varying vec3 eye, glassNormal, local;
      varying vec4 projected;
      float strip(float x,float centre,float width) {
        float s = (x-centre)/width;
        return exp(-s*s);
      }
      void main() {
        vec3 n=normalize(glassNormal), v=isOrthographic ? vec3(0.,0.,1.) : normalize(eye);
        float edge=1.-clamp(dot(n,v),0.,1.);
        float fresnel=.042+.958*pow(edge,5.);
        float h=local.y/.1407;
        float wall=1.-smoothstep(.2,.82,abs(n.y));
        float outside=step(0.,dot(local.xz,n.xz));
        float side=n.x;
        vec2 uv=projected.xy/projected.w*.5+.5;
        float wet=(1.-smoothstep(level-.0006,level,local.y))*wall*outside;
        // A ray crossing a cylindrical water column bends once on each side.
        float incidence=clamp(side*v.z-n.z*v.x,-.998,.998);
        float deviation=2.*(asin(incidence)-asin(incidence/1.333));
        float bend=isOrthographic ? .24 : .77;
        vec2 shift=vec2(-.024*side-bend*sin(deviation)*wet,-.022*n.y);
        vec3 transmitted=texture2D(room,origin+crop*clamp(uv+shift,.001,.999)).rgb;
        transmitted*=mix(vec3(.94,.99,1.),vec3(.45,.67,.73),wet);
        vec3 cool=vec3(.77,.94,1.);
        vec3 red=vec3(1.,.112,.045), green=vec3(.48,1.,.16);
        // Long bench light reflections taper away from their sources.
        vec3 glow=red*(.13*strip(side,-.81,.115)+.9*strip(side,-.78,.014))*(.21+.79*h);
        glow+=green*(.086*strip(side,.85,.094)+.49*strip(side,.84,.013))*(1.1-.68*h);
        glow+=cool*(.024*strip(side,-.57,.094)+.28*strip(side,-.65,.011)+
          .53*strip(side,.72,.009)+.045*strip(side,.68,.044))*(.26+.74*h);
        float heel=strip(h,.033,.008);
        float lip=smoothstep(.954,1.,h);
        glow*=wall*mix(.18,1.,outside);
        float glint=strip(n.y,.42,.09)+.72*strip(n.y,-.32,.08);
        float rimLight=.06+.75*glint+.2*strip(side,-.5,.24)+.34*strip(side,.35,.13);
        glow+=cool*(.19*pow(edge,4.)+rimLight*lip+.075*heel);
        glow+=(red*max(-side,0.)+green*max(side,0.))*(.18*heel+rimLight*lip);
        float alpha=clamp(.038+.64*fresnel+.12*heel+.11*lip+.74*wet*smoothstep(.015,.038,local.y),.04,.94);
        alpha=max(alpha,min(.92,1.55*max(glow.r,max(glow.b,glow.g))));
        gl_FragColor=vec4(transmitted*(1.-fresnel)+glow/max(.08,alpha),alpha);
        #include <colorspace_fragment>
      }
    `});return r.onBeforeRender=()=>{r.uniforms.level.value=n.body.position.y+n.body.scale.y/2},r}function ne(e,t,n){let i=document.createElement(`canvas`);i.width=384,i.height=1024;let a=i.getContext(`2d`);a.fillStyle=`#e3f2ef`,a.font=`500 33px Arial`,a.textBaseline=`middle`,a.textAlign=`right`;for(let r=1;r<=20;r++){let i=1024*(1-(t+n*r/20)/.1407),o=r%4==0,s=o?114:r%2==0?78:45;a.fillRect(357-s,Math.round(i),s,o?6:4),o&&a.fillText(String(r*e/20),217,i+2)}a.fillText(`mL`,217,59);let o=new C(i);o.colorSpace=r,o.anisotropy=4;let s=new y(new T(.055,.055,.1407,64,1,!0,-.89,.88),new S({map:o,transparent:!0,opacity:.83,depthWrite:!1,toneMapped:!1}));return s.position.y=.1407/2,s.name=`Graduations`,s.renderOrder=10,s}function re(){let e=new y(new E(.046,.018),new t({transparent:!0,depthWrite:!1,vertexShader:`
      varying vec2 offset;
      void main(){
        offset=position.xy;
        gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
      }`,fragmentShader:`
      varying vec2 offset;
      void main(){
        vec2 d=vec2(max(abs(offset.x)-.013,0.),offset.y)*240.;
        gl_FragColor=vec4(.012,.019,.022,.78*exp(-dot(d,d)));
      }`}));return e.rotation.x=-Math.PI/2,e.position.y=-.0041,e.renderOrder=3.25,e}var D=e=>.2-(1-e*e)**4;function ie(e,t,n=!1){let r=[0,0,0],a=[],s=[];for(let t=1;t<=24;t++){let n=t/24,i=1+(t-1)*64;for(let o=0;o<64;o++){let c=o*2*Math.PI/64;r.push(e*n*Math.cos(c),0,e*n*Math.sin(c)),s.push({r:n,angle:c,profile:D(n),edge:n**24});let l=i+o,u=i+(o+1)%64;t===1?a.push(0,u,l):a.push(l-64,u,l,l-64,u-64,u)}}let c=new _,l=new i(r,3).setUsage(o);c.setAttribute(`position`,l),c.setIndex(a);let u=new v({roughness:.045,ior:1.333,transparent:!0,side:2,depthWrite:!1,envMapIntensity:.72,opacity:.14});u.forceSinglePass=!0,n&&(u.defines.BENCH_REFLECTIONS=``),u.onBeforeCompile=e=>{e.fragmentShader=e.fragmentShader.replace(`#include <opaque_fragment>`,`
      float grazing = max(0., 1.0 - abs(dot(normal, normalize(vViewPosition))));
      float highlight = max(totalSpecular.r, max(totalSpecular.g, totalSpecular.b));
      diffuseColor.a = clamp(opacity + 0.19 * pow(grazing, 4.0) + highlight * 0.55, 0.0, 0.83);
      outgoingLight = totalDiffuse * 0.20 + totalSpecular / diffuseColor.a;
      #ifdef BENCH_REFLECTIONS
        // The moving surface reflects two side lights and a cool overhead strip.
        vec3 ray = reflect(-normalize(vViewPosition), normal);
        float leftLamp = exp(-pow(abs((ray.x+.21)*17.),2.));
        float rightLamp = exp(-pow(abs((ray.x-.205)*23.),2.));
        float strip = exp(-pow(abs((ray.y-.12)*21.),2.));
        vec3 lights = vec3(.93,.083,.024)*leftLamp + vec3(.34,.86,.065)*rightLamp
                    + vec3(.52,.75,.9)*strip;
        diffuseColor.a = clamp(.12 + .25*grazing + .34*max(lights.r,lights.g), .12, .83);
        outgoingLight = totalDiffuse*.052 + (totalSpecular*.62 + lights*.25)/diffuseColor.a;
      #endif
      #include <opaque_fragment>
    `)};let d=new y(c,u);d.name=`Stirred_surface`,d.renderOrder=6;let f=new y(new T(e,e,1,64,1,!0),new v({transparent:!0,side:2,depthWrite:!1,ior:1.333,roughness:.13,envMapIntensity:.5}));f.name=`Solution`,f.renderOrder=5,f.material.defines.USE_UV=``,f.material.onBeforeCompile=e=>{e.fragmentShader=e.fragmentShader.replace(`#include <opaque_fragment>`,`
      float grazing = 1. - clamp(abs(dot(normal, normalize(vViewPosition))),0.,1.);
      float line = smoothstep(1.-max(.009,1.35*fwidth(vUv.y)),1.,vUv.y);
      float glint = gl_FrontFacing ? .45 : .16;
      diffuseColor.a += line*glint + .18*grazing*grazing;
      outgoingLight = mix(outgoingLight * (.52 + .26*vUv.y), vec3(.82,.99,1.), line);
      #include <opaque_fragment>
    `)};let p,m,h;function g(e){d.material.color.set(e??10341073),f.material.color.set(e??7185586),f.material.opacity=e?.275:.1}function b(e,n,r){let i=e-t,a=Math.min(.014,i*.45)*n*n;if(e===p&&n===m&&r===h)return a;p=e,m=n,h=r,d.visible=f.visible=i>0;let o=Math.min(.0017,i*.09),u=i+a*D(1)+o;f.scale.y=Math.max(1e-5,u),f.position.y=t+u/2,d.position.y=e,l.setY(0,a*D(0));let g=Math.min(i*.05,.003)*n;for(let e=0;e<s.length;e++){let{r:t,angle:n,profile:i,edge:c}=s[e],u=Math.sin(2*n-r*.46+12*t)+.42*Math.sin(5*n-r*.83-17*t);l.setY(e+1,a*i+o*c+g*t*t*(1-t)*u)}return l.needsUpdate=!0,c.computeVertexNormals(),a}return{surface:d,body:f,tint:g,update:b}}function ae(){let e=new t({transparent:!0,depthWrite:!1,uniforms:{suspension:{value:0}},vertexShader:`
      varying vec2 offset;
      varying vec3 pigment;
      varying float front;
      void main() {
        vec4 centre = modelViewMatrix * instanceMatrix[3];
        vec4 axis = modelViewMatrix * vec4(0.,instanceMatrix[3].y,0.,1.);
        float scale = length(modelViewMatrix[0].xyz);
        front = clamp(.5 + (centre.z-axis.z)/(.104*scale),0.,1.);
        pigment = instanceColor;
        offset = (2.*uv-1.)*1.35;
        centre.xy += mat2(instanceMatrix) * position.xy * scale;
        gl_Position = projectionMatrix * centre;
      }
    `,fragmentShader:`
      uniform float suspension;
      varying vec2 offset;
      varying vec3 pigment;
      varying float front;
      float grain(vec2 centre, float radius) {
        float d = length(offset-centre);
        float blur = .035 + .035*(1.-front) + .35*fwidth(d);
        return 1.-smoothstep(radius-blur,radius+blur,d);
      }
      void main() {
        float r2 = dot(offset,offset);
        float core = max(grain(vec2(-.045,.02),.154),grain(vec2(.105,-.05),.106));
        core = max(core,max(grain(vec2(.075,.12),.068),grain(vec2(-.22,-.08),.055)));
        float haze = (1.-smoothstep(.0,1.8,r2)) * exp(-1.6*r2);
        float alpha = core*(.48+.45*front) + haze*(.018+.25*suspension);
        if (alpha < .003) discard;
        vec3 color = pigment*(.94+.9*front) + vec3(.047+.07*offset.y)*core + .044*haze*suspension;
        gl_FragColor = vec4(color, min(1.,alpha));
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }
    `}),n=new a(new E(.0135,.0135),e,640);return n.name=`Suspended_precipitate`,n.count=0,n.setColorAt(0,new h),n.instanceMatrix.setUsage(o),n.frustumCulled=!1,n.renderOrder=4,n}var oe=`/adambritts-site/laboratory/assets/beaker-1l-CPtMcjzq.glb`;function O({capacityMl:t=1e3,benchTexture:r=null,onChange:i=()=>{},onLoaded:o=()=>{}}={}){let s=new g;s.name=`Animated_equilibrium_vessel`;let c=.0518,_=.0053,b=!1,C=_,E=0,O=0,k=!1,A=[],j=null,M=!1,N=0,se=new Map,P=new m,F=null,I=new g;I.name=`Electrochemical_hardware`,I.visible=!1,s.add(I);let L=new w({color:`#b7bfc4`,metalness:.85,roughness:.28}),R=new y(new x(.014,.132,.0028),L);R.name=`Immersed_metal_electrode`,R.userData.apparatus=`Cell electrode`,R.position.set(-.023,.092,-.002),I.add(R);let z=new y(new x(.02,.012,.008),new w({color:`#424d52`,roughness:.55}));z.userData.apparatus=`Cell electrode`,z.position.set(-.023,.164,-.002),I.add(z);let B=new y(new T(.0032,.0032,.104,20),new v({color:`#b9dddd`,transparent:!0,opacity:.55,roughness:.12,depthWrite:!1}));B.name=`Immersed_salt_bridge`,B.position.set(.026,.111,-.004),I.add(B);let V=new m;V.position.set(.026,.163,-.004),I.add(V);let H=new a(new d(.0011,0),new w({color:`#a2d5d2`,transparent:!0,opacity:.85}),32);H.count=0,H.frustumCulled=!1,I.add(H);let U=new a(new n(.0022,28e-5,6,20),new S({color:`#e4f7ff`,transparent:!0,opacity:.75,depthWrite:!1,side:2}),24);U.count=0,U.frustumCulled=!1,I.add(U);let W=0,G=new y(new T(.021,.019,.002,48),new w({color:12172994,roughness:.4,metalness:.3}));G.position.set(.078,.002,-.026),G.visible=!1,s.add(G);let K=ie(c,_,!!r);r&&(s.add(ne(t,_,.119)),K.body.material.envMapIntensity=.16,K.surface.material.envMapIntensity=.19),s.add(K.surface,K.body);let q=new g;q.position.y=.0095;let J=new w({color:15329503,roughness:.32}),Y=new y(new f(.0032,.028,6,16),J);Y.rotation.z=Math.PI/2,q.add(Y);let X=new y(new n(.00335,65e-5,8,24),J);X.rotation.y=Math.PI/2,q.add(X),s.add(q);let ce=[];for(let e=0;e<128;e++){let t=e/128*Math.PI*2,n=Math.max(0,Math.cos(t))**28*.023699999999999985/.023;ce.push(new u((.054+.009*n)*Math.cos(t),.1407+.0015*n,-.054*Math.sin(t)))}let Z=new y(new l(new p(ce,!0),128,38e-5,6,!0),new S({color:14478314,transparent:!0,opacity:.52,depthWrite:!1}));Z.renderOrder=7,r&&(Z.material.opacity=.31),s.add(Z),r&&(q.add(re()),J.color.set(`#abb9b8`),J.envMapIntensity=.24,J.transparent=!0,Y.renderOrder=X.renderOrder=3.5);let Q=ae();s.add(Q);function $(e){let t=new Set,n=new Set;e.traverse(e=>{e.geometry&&t.add(e.geometry);for(let t of Array.isArray(e.material)?e.material:[e.material])t&&n.add(t)}),t.forEach(e=>e.dispose()),n.forEach(e=>{e.map?.dispose(),e.dispose()})}new ee().load(oe,e=>{if(b){$(e.scene);return}let t=e.scene.getObjectByName(`Vessel_Glass`);t.removeFromParent(),$(e.scene),t.material.dispose(),t.material=r?te(r,K):new v({color:16777215,roughness:.035,transmission:1,depthWrite:!1,thickness:.0025,ior:1.47,side:0,envMapIntensity:.45}),F=t,t.renderOrder=3,s.add(t),j&&le(j),o(),i()},void 0,()=>{s.visible=!1,i()});function le(n){I.visible=!!n.electrochemistry,R.visible=z.visible=I.visible;let a=n.electrochemistry?.side===`right`?-1:1;B.position.x=V.position.x=a*.03,R.position.x=z.position.x=-a*.023,L.color.set(n.electrochemistry?.metal===`Cu`?`#ba7950`:n.electrochemistry?.metal===`Au`?`#dcb652`:`#b7bfc4`),B.visible=n.electrochemistry?.bridge!==!1,r&&(L.transparent=!0,R.renderOrder=B.renderOrder=3.5,H.renderOrder=U.renderOrder=4),F&&!r&&(F.material.transmission=+!n.transparentBackground,F.material.transparent=!!n.transparentBackground,F.material.opacity=n.transparentBackground?.13:1,F.material.needsUpdate=!0),K.tint(n.liquidColor),r&&!n.liquidColor&&(K.body.material.opacity=.048),!!n.collected!==M&&(M=!!n.collected,N=0),G.visible=M,j=n,C=_+Math.max(0,Math.min(1,(n.volumeMl??0)/t))*.119,q.visible=C>_;let o=e(n.accepted?(n.visibleSolids??[]).map(e=>({...e,amount:n.schematic?e.amount:e.moles})):[],!0),s=n.schematic?1:Math.sqrt((n.solidMagnification??10)/10),c=o.reduce((e,t)=>e+t.count*s,0);for(let e of o)e.count=Math.floor(e.count*s*Math.min(1,640/Math.max(1,c)));A=[];for(let e of o){let t=se.get(e.id)??[];se.set(e.id,t);let r=new h(n.solidColorMode===`white`?`#eeeae2`:e.color??`#c4b1d7`);for(let n=0;n<e.count;n++){if(!t[n]){let e=.47+Math.random()**2*1.04,r=_+8e-4*e+Math.random()*.0018;t[n]={angle:Math.random()*Math.PI*2,orbit:Math.random()*Math.PI*2,centre:.46+.27*Math.random(),width:.1+.11*Math.random(),y:r,bed:r,size:e,drift:.65+.72*Math.random(),lift:.65+.33*Math.random(),pileAngle:Math.random()*Math.PI*2,pileRadius:Math.sqrt(Math.random()),pileHeight:Math.random(),tilt:Math.random()*Math.PI*2}}Q.setColorAt(A.length,r),A.push(t[n])}}Q.count=A.length,Q.instanceColor&&(Q.instanceColor.needsUpdate=!0),ue(0,!1),i()}function ue(e,t){let n=j?.electrochemistry?.effect,r=!!n&&t;W+=r?e:0,H.count=r&&n.metal?32:0,U.count=r&&n.gas?24:0;for(let e=0;e<H.count;e++){let t=(W/4+e/32)%1,r=n.metal===`deposit`?1-t:t;P.position.set(R.position.x+Math.sin(e*9.3)*(.006+r*.013),.032+e%9/9*Math.max(.005,C-.04),.002+r*.025),P.scale.setScalar(.6+Math.sin(Math.PI*t)*.7),P.rotation.set(t*3,e,0),P.updateMatrix(),H.setMatrixAt(e,P.matrix)}H.count&&(H.material.color.set(n.metal===`deposit`?`#f0b65c`:`#45d6cf`),H.instanceMatrix.needsUpdate=!0);for(let e=0;e<U.count;e++){let t=(W/5+e/24)%1;P.position.set(R.position.x+Math.sin(e*12.4)*.006+Math.sin(t*12+e)*.001,.03+t*Math.max(.005,C-.031),.004+Math.cos(e)*.003),P.scale.setScalar(.55+t*.65),P.rotation.set(0,0,0),P.updateMatrix(),U.setMatrixAt(e,P.matrix)}U.count&&(U.instanceMatrix.needsUpdate=!0),M&&(N=globalThis.matchMedia?.(`(prefers-reduced-motion: reduce)`).matches?4:N+e);let i=t&&C>_?1:0;E+=(i-E)*(1-Math.exp(-e*2.5)),!i&&E<5e-4&&(E=0),O+=e*E*12,q.rotation.y=-O;let a=K.update(C,E,O);Q.material.uniforms.suspension.value=M?E*Math.max(0,1-N):E,k=!1;for(let t=0;t<A.length;t++){let n=A[t];n.orbit+=e*E*n.drift*1.18;let r=n.centre+n.width*Math.cos(n.orbit);n.angle+=e*E*n.drift*(1.55+2*(1-r));let i=C+a*D(r),o=(.5+.47*Math.sin(n.orbit))*n.lift*(1-.18*(n.size-.47)),s=n.bed+E*Math.max(0,i-n.bed-.003)*o,l=E>.05?2.3:1.1+n.size*.65;n.y+=(s-n.y)*(1-Math.exp(-e*l)),n.y=Math.max(n.bed,Math.min(n.y,i-.002)),Math.abs(n.y-n.bed)>8e-5&&(k=!0),P.position.set(Math.cos(n.angle)*c*r,n.y,Math.sin(n.angle)*c*r);let u=M?Math.max(0,Math.min(1,(N-t/Math.max(1,A.length)*.55)/3.1)):0;if(M){let e=.078+Math.cos(n.pileAngle)*n.pileRadius*.016,t=-.026+Math.sin(n.pileAngle)*n.pileRadius*.019,r=.004+.012*(1-n.pileRadius)*n.pileHeight;if(u<.35){let e=u/.35;P.position.y+=(.175-n.y)*e*e}else if(u<.65){let n=(u-.35)/.3,r=n*n*(3-2*n);P.position.x+=(e-P.position.x)*r,P.position.z+=(t-P.position.z)*r,P.position.y=.175+.015*Math.sin(Math.PI*n)}else{let n=(u-.65)/.35,i=n*n*(3-2*n);P.position.set(e,.175+(r-.175)*i,t)}}n.tilt+=e*E*(1-u)*n.drift*1.8,P.scale.setScalar(n.size),P.rotation.set(0,0,n.tilt),P.updateMatrix(),Q.setMatrixAt(t,P.matrix)}return A.length&&(Q.instanceMatrix.needsUpdate=!0),!!(E||k||i||M&&N<3.7)}return{group:s,update:le,tick:ue,pickObjects:[R,z],connectionAnchors(){return I.visible?(s.updateWorldMatrix(!0,!0),{wire:z.getWorldPosition(new u),bridge:V.getWorldPosition(new u)}):null},get state(){return j},dispose(){b=!0,$(s)}}}function k(e){for(let[t,n,r,i,a]of[[-5,-2,`#c2fa64`,.32,9],[5,-1,`#ff4223`,.45,12],[4,-4,`#a8e4ff`,.18,19],[-4,-4,`#e6faff`,.22,14]]){let o=new y(new x(i,5,.52),new S({color:new h(r).multiplyScalar(a)}));o.position.set(t,4,n),e.add(o)}}function A(e,t,n){let r=new g;r.name=`Magnetic stirrer`,r.position.y=t,e.add(r);let i=(e,t,n)=>new w({color:e,roughness:t,metalness:n,envMapIntensity:.22}),a=i(`#77888c`,.26,.88),o=i(`#141b1f`,.36,.65),l=i(`#141d20`,.48,.23),u=new S({color:`#72e1d5`,toneMapped:!1});function d(e,t){let i=new y(new s(e.map(([e,t])=>new c(n*e,t)),128),t);r.add(i)}d([[1.12,-.008],[1.23,-.007],[1.24,-.006],[1.24,-.002],[1.21,-.001],[1,-.001]],o),d([[1.238,-.006],[1.245,-.0056],[1.245,-.0051],[1.238,-.0048]],a),d([[1.241,-.0031],[1.241,-.00265]],u),d([[1.24,-.002],[1.226,-.001],[1.21,-6e-4],[1.13,-6e-4],[1.125,-9e-4]],a),d([[1.14,-8e-4],[1.123,-1e-4],[1.1,0],[0,0]],l);let f=document.createElement(`canvas`);f.width=f.height=128;let p=f.getContext(`2d`),m=p.createRadialGradient(64,64,0,64,64,64);for(let[e,t]of[[0,.9],[.64,.95],[.71,.56],[.83,.16],[1,0]])m.addColorStop(e,`rgba(0,0,0,`+t+`)`);p.fillStyle=m,p.fillRect(0,0,128,128);let h=new y(new E(n*3.5,n*3.5),new S({map:new C(f),transparent:!0,depthWrite:!1}));h.rotation.x=-Math.PI/2,h.position.y=-.0081,r.add(h)}function j(e,t,n,r){return A(e,t,n),M(e,r)}function M(e,t){let n=!1,i=new b().load(new URL(`/adambritts-site/laboratory/assets/night-bench-BU1OtjtY.webp`,``+import.meta.url).href,i=>{n||(i.colorSpace=r,e.background=i,t())});return{texture:i,resize(e,t=!1){let n=e/1.5,r=t?Math.min(1,Math.max(.54,1/n)):Math.min(1,1/n);i.repeat.set(Math.min(1,n**.55),r),i.offset.set((1-i.repeat.x)/2,(1-r)*(t?.29:.15))},dispose(){n=!0,i.dispose()}}}export{O as a,A as i,M as n,oe as o,j as r,k as t};