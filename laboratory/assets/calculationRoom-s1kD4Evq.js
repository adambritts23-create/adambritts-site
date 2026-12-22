import{I as e}from"./index-BFPVjWzx.js";import{Ft as t,Jt as n,Nt as r,O as i,Qt as a,R as o,T as s,W as c,Xt as l,Yt as u,Zt as d,_t as f,d as p,f as m,gt as h,h as g,j as _,l as v,lt as y,ot as b,qt as x,s as S,st as C,u as w,ut as T,x as E,xt as D}from"./three.module-BevO_MIe.js";import{t as ee}from"./GLTFLoader-DUnZFdgy.js";function te(e,n){let r=new t({transparent:!0,depthWrite:!1,uniforms:{room:{value:e},crop:{value:e.repeat},origin:{value:e.offset},level:{value:0},dye:{value:n.dye}},vertexShader:`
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
      uniform vec4 dye;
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
        // Colour the refracted view only below the waterline. The reflections
        // from the outside of the glass remain the colour of the room lights.
        float chord=sqrt(max(0.,1.-incidence*incidence));
        vec3 filterRGB=exp(-dye.rgb*(.25+.75*chord));
        float beam=.24*strip(side,-.62,.24)+.17*strip(side,.68,.18);
        float baseLight=.16*strip(h,.085,.067)+.10*strip(h,.16-.06*side,.10);
        vec3 diffuse=filterRGB*(.013+beam*(1.-.8*h)+baseLight);
        transmitted=mix(transmitted,transmitted*filterRGB+diffuse*dye.w,wet);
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
    `});return r.onBeforeRender=()=>{r.uniforms.level.value=n.body.position.y+n.body.scale.y/2},r}function ne(e,n){let r=new b(new D(n*5,n*6),new t({transparent:!0,depthWrite:!1,blending:2,uniforms:{dye:{value:e.dye}},vertexShader:`
      varying vec2 uv0;
      void main(){
        uv0=uv;
        gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
      }
    `,fragmentShader:`
      varying vec2 uv0;
      uniform vec4 dye;
      void main(){
        vec2 p=(uv0-.5)*vec2(5.,6.);
        float r=length(p);
        float y=p.y;
        float grain=fract(sin(dot(floor(uv0*vec2(85.,680.)),vec2(37.1,13.7)))*43758.54);
        float band=exp(-pow(abs((r-1.42)*2.65),2.))*(.4+.6*abs(p.x)/max(.1,r));
        float streak=exp(-1.3*p.x*p.x-1.25*(y+1.6)*(y+1.6))*smoothstep(-2.95,-1.7,y);
        float spill=(.32*band+.21*streak)*(.55+.45*grain)*smoothstep(1.16,1.28,r);
        vec3 hue=exp(-dye.rgb*.9);
        gl_FragColor=vec4(hue,dye.w*spill);
        #include <colorspace_fragment>
      }
    `}));return r.rotation.x=-Math.PI/2,r.position.y=-.0079,r.name=`Reflected solution light`,r.visible=!1,r}function re(e,t,n){let i=document.createElement(`canvas`);i.width=384,i.height=1024;let a=i.getContext(`2d`);a.fillStyle=`#e3f2ef`,a.font=`500 33px Arial`,a.textBaseline=`middle`,a.textAlign=`right`;for(let r=1;r<=20;r++){let i=1024*(1-(t+n*r/20)/.1407),o=r%4==0,s=o?114:r%2==0?78:45;a.fillRect(357-s,Math.round(i),s,o?6:4),o&&a.fillText(String(r*e/20),217,i+2)}a.fillText(`mL`,217,59);let o=new w(i);o.colorSpace=r,o.anisotropy=4;let s=new b(new E(.055,.055,.1407,64,1,!0,-.89,.88),new C({map:o,transparent:!0,opacity:.83,depthWrite:!1,toneMapped:!1}));return s.position.y=.1407/2,s.name=`Graduations`,s.renderOrder=10,s}function ie(){let e=new b(new D(.046,.018),new t({transparent:!0,depthWrite:!1,vertexShader:`
      varying vec2 offset;
      void main(){
        offset=position.xy;
        gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
      }`,fragmentShader:`
      varying vec2 offset;
      void main(){
        vec2 d=vec2(max(abs(offset.x)-.013,0.),offset.y)*240.;
        gl_FragColor=vec4(.012,.019,.022,.78*exp(-dot(d,d)));
      }`}));return e.rotation.x=-Math.PI/2,e.position.y=-.0041,e.renderOrder=3.25,e}var O=e=>.2-(1-e*e)**4;function ae(e,t,n=!1){let r=[0,0,0],o=[],c=[];for(let t=1;t<=24;t++){let n=t/24,i=1+(t-1)*64;for(let a=0;a<64;a++){let s=a*2*Math.PI/64;r.push(e*n*Math.cos(s),0,e*n*Math.sin(s)),c.push({r:n,angle:s,profile:O(n),edge:n**24});let l=i+a,u=i+(a+1)%64;t===1?o.push(0,u,l):o.push(l-64,u,l,l-64,u-64,u)}}let l=new v,u=new i(r,3).setUsage(s);l.setAttribute(`position`,u),l.setIndex(o);let d=new y({roughness:.045,ior:1.333,transparent:!0,side:2,depthWrite:!1,envMapIntensity:.72,opacity:.14});d.forceSinglePass=!0,n&&(d.defines.BENCH_REFLECTIONS=``),d.onBeforeCompile=e=>{e.fragmentShader=e.fragmentShader.replace(`#include <opaque_fragment>`,`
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
    `)};let f=new b(l,d);f.name=`Stirred_surface`,f.renderOrder=6;let p=new b(new E(e,e,1,64,1,!0),new y({transparent:!0,side:2,depthWrite:!1,ior:1.333,roughness:.13,envMapIntensity:.5}));p.name=`Solution`,p.renderOrder=5,p.material.defines.USE_UV=``;let m=new a(0,0,0,0),h=new a(0,0,0,0),_=!1;n&&(p.material.defines.BENCH_TINT=``),p.material.onBeforeCompile=e=>{e.uniforms.solutionDye={value:m},e.fragmentShader=`uniform vec4 solutionDye;
`+e.fragmentShader,e.fragmentShader=e.fragmentShader.replace(`#include <opaque_fragment>`,`
      float grazing = 1. - clamp(abs(dot(normal, normalize(vViewPosition))),0.,1.);
      float line = smoothstep(1.-max(.009,1.35*fwidth(vUv.y)),1.,vUv.y);
      float glint = gl_FrontFacing ? .45 : .16;
      diffuseColor.a += line*glint + .18*grazing*grazing;
      outgoingLight *= .52 + .26*vUv.y;
      #ifdef BENCH_TINT
        // A shorter optical path near the curved edges lets light through.
        float path = mix(.36,1.,1.-grazing);
        vec3 through = exp(-solutionDye.rgb*path);
        float caustic = exp(-pow(abs((grazing-.31)*6.),2.));
        float foot = exp(-pow(abs((vUv.y-.045)*13.),2.));
        vec3 tint = through * (.16+.12*vUv.y+.56*caustic+.6*foot);
        outgoingLight = mix(outgoingLight, tint + totalSpecular*.18, solutionDye.w);
      #endif
      outgoingLight = mix(outgoingLight, vec3(.82,.99,1.), line);
      #include <opaque_fragment>
    `)};let x,S,C;function w(){let e=p.material.color.setRGB(Math.exp(-m.x),Math.exp(-m.y),Math.exp(-m.z));f.material.color.set(10341073).lerp(e,m.w),e.lerp(T,1-m.w),p.material.opacity=(n?.048:.1)+m.w*.185}let T=new g(7185586);function D(e,t,n=!1){let r=t?.absorption;if(r||!e){r?h.set(...r,t.strength):h.set(0,0,0,0),_=n&&!h.equals(m),_||(m.copy(h),w());return}_=!1,m.set(0,0,0,0),f.material.color.set(e),p.material.color.set(e),p.material.opacity=.275}function ee(e){return _?(m.lerp(h,1-Math.exp(-e*13)),Math.abs(m.w-h.w)<.001&&Math.abs(m.x-h.x)+Math.abs(m.y-h.y)+Math.abs(m.z-h.z)<.004&&(m.copy(h),_=!1),w(),!0):!1}function te(e,n,r){let i=e-t,a=Math.min(.014,i*.45)*n*n;if(e===x&&n===S&&r===C)return a;x=e,S=n,C=r,f.visible=p.visible=i>0;let o=Math.min(.0017,i*.09),s=i+a*O(1)+o;p.scale.y=Math.max(1e-5,s),p.position.y=t+s/2,f.position.y=e,u.setY(0,a*O(0));let d=Math.min(i*.05,.003)*n;for(let e=0;e<c.length;e++){let{r:t,angle:n,profile:i,edge:s}=c[e],l=Math.sin(2*n-r*.46+12*t)+.42*Math.sin(5*n-r*.83-17*t);u.setY(e+1,a*i+o*s+d*t*t*(1-t)*l)}return u.needsUpdate=!0,l.computeVertexNormals(),a}return{surface:f,body:p,tint:D,dye:m,fade:ee,update:te}}function oe(){let e=new t({transparent:!0,depthWrite:!1,uniforms:{suspension:{value:0}},vertexShader:`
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
    `}),n=new o(new D(.0135,.0135),e,640);return n.name=`Suspended_precipitate`,n.count=0,n.setColorAt(0,new g),n.instanceMatrix.setUsage(s),n.frustumCulled=!1,n.renderOrder=4,n}var se=`/adambritts-site/laboratory/assets/beaker-1l-CPtMcjzq.glb`;function k({capacityMl:t=1e3,benchTexture:r=null,onChange:i=()=>{},onLoaded:a=()=>{}}={}){let s=new _;s.name=`Animated_equilibrium_vessel`;let c=.0518,l=.0053,v=!1,x=l,w=0,D=0,k=!1,A=[],j=null,M=!1,N=0,ce=new Map,P=new h,F=null,I=new _;I.name=`Electrochemical_hardware`,I.visible=!1,s.add(I);let L=new T({color:`#b7bfc4`,metalness:.85,roughness:.28}),R=new b(new S(.014,.132,.0028),L);R.name=`Immersed_metal_electrode`,R.userData.apparatus=`Cell electrode`,R.position.set(-.023,.092,-.002),I.add(R);let z=new b(new S(.02,.012,.008),new T({color:`#424d52`,roughness:.55}));z.userData.apparatus=`Cell electrode`,z.position.set(-.023,.164,-.002),I.add(z);let B=new b(new E(.0032,.0032,.104,20),new y({color:`#b9dddd`,transparent:!0,opacity:.55,roughness:.12,depthWrite:!1}));B.name=`Immersed_salt_bridge`,B.position.set(.026,.111,-.004),I.add(B);let V=new h;V.position.set(.026,.163,-.004),I.add(V);let H=new o(new f(.0011,0),new T({color:`#a2d5d2`,transparent:!0,opacity:.85}),32);H.count=0,H.frustumCulled=!1,I.add(H);let U=new o(new n(.0022,28e-5,6,20),new C({color:`#e4f7ff`,transparent:!0,opacity:.75,depthWrite:!1,side:2}),24);U.count=0,U.frustumCulled=!1,I.add(U);let W=0,G=new b(new E(.021,.019,.002,48),new T({color:12172994,roughness:.4,metalness:.3}));G.position.set(.078,.002,-.026),G.visible=!1,s.add(G);let K=ae(c,l,!!r),q=r?ne(K,.055):null,le=globalThis.matchMedia?.(`(prefers-reduced-motion: reduce)`);r&&(s.add(q),s.add(re(t,l,.119)),K.body.material.envMapIntensity=.16,K.surface.material.envMapIntensity=.19),s.add(K.surface,K.body);let J=new _;J.position.y=.0095;let Y=new T({color:15329503,roughness:.32}),X=new b(new p(.0032,.028,6,16),Y);X.rotation.z=Math.PI/2,J.add(X);let Z=new b(new n(.00335,65e-5,8,24),Y);Z.rotation.y=Math.PI/2,J.add(Z),s.add(J);let ue=[];for(let e=0;e<128;e++){let t=e/128*Math.PI*2,n=Math.max(0,Math.cos(t))**28*.023699999999999985/.023;ue.push(new d((.054+.009*n)*Math.cos(t),.1407+.0015*n,-.054*Math.sin(t)))}let Q=new b(new u(new m(ue,!0),128,38e-5,6,!0),new C({color:14478314,transparent:!0,opacity:.52,depthWrite:!1}));Q.renderOrder=7,r&&(Q.material.opacity=.31),s.add(Q),r&&(J.add(ie()),Y.color.set(`#abb9b8`),Y.envMapIntensity=.24,Y.transparent=!0,X.renderOrder=Z.renderOrder=3.5);let $=oe();s.add($);function de(e){let t=new Set,n=new Set;e.traverse(e=>{e.geometry&&t.add(e.geometry);for(let t of Array.isArray(e.material)?e.material:[e.material])t&&n.add(t)}),t.forEach(e=>e.dispose()),n.forEach(e=>{e.map?.dispose(),e.dispose()})}new ee().load(se,e=>{if(v){de(e.scene);return}let t=e.scene.getObjectByName(`Vessel_Glass`);t.removeFromParent(),de(e.scene),t.material.dispose(),t.material=r?te(r,K):new y({color:16777215,roughness:.035,transmission:1,depthWrite:!1,thickness:.0025,ior:1.47,side:0,envMapIntensity:.45}),F=t,t.renderOrder=3,s.add(t),j&&fe(j),a(),i()},void 0,()=>{s.visible=!1,i()});function fe(n){I.visible=!!n.electrochemistry,R.visible=z.visible=I.visible;let a=n.electrochemistry?.side===`right`?-1:1;B.position.x=V.position.x=a*.03,R.position.x=z.position.x=-a*.023,L.color.set(n.electrochemistry?.metal===`Cu`?`#ba7950`:n.electrochemistry?.metal===`Au`?`#dcb652`:`#b7bfc4`),B.visible=n.electrochemistry?.bridge!==!1,r&&(L.transparent=!0,R.renderOrder=B.renderOrder=3.5,H.renderOrder=U.renderOrder=4),F&&!r&&(F.material.transmission=+!n.transparentBackground,F.material.transparent=!!n.transparentBackground,F.material.opacity=n.transparentBackground?.13:1,F.material.needsUpdate=!0),K.tint(n.liquidColor,n.liquidTint,!!j&&!!r&&!le?.matches),!!n.collected!==M&&(M=!!n.collected,N=0),G.visible=M,j=n,x=l+Math.max(0,Math.min(1,(n.volumeMl??0)/t))*.119,J.visible=x>l;let o=e(n.accepted?(n.visibleSolids??[]).map(e=>({...e,amount:n.schematic?e.amount:e.moles})):[],!0),s=n.schematic?1:Math.sqrt((n.solidMagnification??10)/10),c=o.reduce((e,t)=>e+t.count*s,0);for(let e of o)e.count=Math.floor(e.count*s*Math.min(1,640/Math.max(1,c)));A=[];for(let e of o){let t=ce.get(e.id)??[];ce.set(e.id,t);let r=new g(n.solidColorMode===`white`?`#eeeae2`:e.color??`#c4b1d7`);for(let n=0;n<e.count;n++){if(!t[n]){let e=.47+Math.random()**2*1.04,r=l+8e-4*e+Math.random()*.0018;t[n]={angle:Math.random()*Math.PI*2,orbit:Math.random()*Math.PI*2,centre:.46+.27*Math.random(),width:.1+.11*Math.random(),y:r,bed:r,size:e,drift:.65+.72*Math.random(),lift:.65+.33*Math.random(),pileAngle:Math.random()*Math.PI*2,pileRadius:Math.sqrt(Math.random()),pileHeight:Math.random(),tilt:Math.random()*Math.PI*2}}$.setColorAt(A.length,r),A.push(t[n])}}$.count=A.length,$.instanceColor&&($.instanceColor.needsUpdate=!0),pe(0,!1),i()}function pe(e,t){let n=K.fade(e);if(q){q.visible=K.dye.w>.006&&x>l;let{x:e,y:t,z:n}=K.dye;Y.color.set(`#abb9b8`),Y.color.r*=Math.exp(-.46*e),Y.color.g*=Math.exp(-.46*t),Y.color.b*=Math.exp(-.46*n)}let r=j?.electrochemistry?.effect,i=!!r&&t;W+=i?e:0,H.count=i&&r.metal?32:0,U.count=i&&r.gas?24:0;for(let e=0;e<H.count;e++){let t=(W/4+e/32)%1,n=r.metal===`deposit`?1-t:t;P.position.set(R.position.x+Math.sin(e*9.3)*(.006+n*.013),.032+e%9/9*Math.max(.005,x-.04),.002+n*.025),P.scale.setScalar(.6+Math.sin(Math.PI*t)*.7),P.rotation.set(t*3,e,0),P.updateMatrix(),H.setMatrixAt(e,P.matrix)}H.count&&(H.material.color.set(r.metal===`deposit`?`#f0b65c`:`#45d6cf`),H.instanceMatrix.needsUpdate=!0);for(let e=0;e<U.count;e++){let t=(W/5+e/24)%1;P.position.set(R.position.x+Math.sin(e*12.4)*.006+Math.sin(t*12+e)*.001,.03+t*Math.max(.005,x-.031),.004+Math.cos(e)*.003),P.scale.setScalar(.55+t*.65),P.rotation.set(0,0,0),P.updateMatrix(),U.setMatrixAt(e,P.matrix)}U.count&&(U.instanceMatrix.needsUpdate=!0),M&&(N=globalThis.matchMedia?.(`(prefers-reduced-motion: reduce)`).matches?4:N+e);let a=t&&x>l?1:0;w+=(a-w)*(1-Math.exp(-e*2.5)),!a&&w<5e-4&&(w=0),D+=e*w*12,J.rotation.y=-D;let o=K.update(x,w,D);$.material.uniforms.suspension.value=M?w*Math.max(0,1-N):w,k=!1;for(let t=0;t<A.length;t++){let n=A[t];n.orbit+=e*w*n.drift*1.18;let r=n.centre+n.width*Math.cos(n.orbit);n.angle+=e*w*n.drift*(1.55+2*(1-r));let i=x+o*O(r),a=(.5+.47*Math.sin(n.orbit))*n.lift*(1-.18*(n.size-.47)),s=n.bed+w*Math.max(0,i-n.bed-.003)*a,l=w>.05?2.3:1.1+n.size*.65;n.y+=(s-n.y)*(1-Math.exp(-e*l)),n.y=Math.max(n.bed,Math.min(n.y,i-.002)),Math.abs(n.y-n.bed)>8e-5&&(k=!0),P.position.set(Math.cos(n.angle)*c*r,n.y,Math.sin(n.angle)*c*r);let u=M?Math.max(0,Math.min(1,(N-t/Math.max(1,A.length)*.55)/3.1)):0;if(M){let e=.078+Math.cos(n.pileAngle)*n.pileRadius*.016,t=-.026+Math.sin(n.pileAngle)*n.pileRadius*.019,r=.004+.012*(1-n.pileRadius)*n.pileHeight;if(u<.35){let e=u/.35;P.position.y+=(.175-n.y)*e*e}else if(u<.65){let n=(u-.35)/.3,r=n*n*(3-2*n);P.position.x+=(e-P.position.x)*r,P.position.z+=(t-P.position.z)*r,P.position.y=.175+.015*Math.sin(Math.PI*n)}else{let n=(u-.65)/.35,i=n*n*(3-2*n);P.position.set(e,.175+(r-.175)*i,t)}}n.tilt+=e*w*(1-u)*n.drift*1.8,P.scale.setScalar(n.size),P.rotation.set(0,0,n.tilt),P.updateMatrix(),$.setMatrixAt(t,P.matrix)}return A.length&&($.instanceMatrix.needsUpdate=!0),!!(n||w||k||a||M&&N<3.7)}return{group:s,update:fe,tick:pe,pickObjects:[R,z],connectionAnchors(){return I.visible?(s.updateWorldMatrix(!0,!0),{wire:z.getWorldPosition(new d),bridge:V.getWorldPosition(new d)}):null},get state(){return j},dispose(){v=!0,de(s)}}}function A(e){for(let[t,n,r,i,a]of[[-5,-2,`#c2fa64`,.32,9],[5,-1,`#ff4223`,.45,12],[4,-4,`#a8e4ff`,.18,19],[-4,-4,`#e6faff`,.22,14]]){let o=new b(new S(i,5,.52),new C({color:new g(r).multiplyScalar(a)}));o.position.set(t,4,n),e.add(o)}}function j(e,t,n){let r=new _;r.name=`Magnetic stirrer`,r.position.y=t,e.add(r);let i=(e,t,n)=>new T({color:e,roughness:t,metalness:n,envMapIntensity:.22}),a=i(`#77888c`,.26,.88),o=i(`#141b1f`,.36,.65),s=i(`#141d20`,.48,.23),u=new C({color:`#72e1d5`,toneMapped:!1});function d(e,t){let i=new b(new c(e.map(([e,t])=>new l(n*e,t)),128),t);r.add(i)}d([[1.12,-.008],[1.23,-.007],[1.24,-.006],[1.24,-.002],[1.21,-.001],[1,-.001]],o),d([[1.238,-.006],[1.245,-.0056],[1.245,-.0051],[1.238,-.0048]],a),d([[1.241,-.0031],[1.241,-.00265]],u),d([[1.24,-.002],[1.226,-.001],[1.21,-6e-4],[1.13,-6e-4],[1.125,-9e-4]],a),d([[1.14,-8e-4],[1.123,-1e-4],[1.1,0],[0,0]],s);let f=document.createElement(`canvas`);f.width=f.height=128;let p=f.getContext(`2d`),m=p.createRadialGradient(64,64,0,64,64,64);for(let[e,t]of[[0,.9],[.64,.95],[.71,.56],[.83,.16],[1,0]])m.addColorStop(e,`rgba(0,0,0,`+t+`)`);p.fillStyle=m,p.fillRect(0,0,128,128);let h=new b(new D(n*3.5,n*3.5),new C({map:new w(f),transparent:!0,depthWrite:!1}));h.rotation.x=-Math.PI/2,h.position.y=-.0081,r.add(h)}function M(e,t,n,r){return j(e,t,n),N(e,r)}function N(e,t){let n=!1,i=new x().load(new URL(`/adambritts-site/laboratory/assets/night-bench-BU1OtjtY.webp`,``+import.meta.url).href,i=>{n||(i.colorSpace=r,e.background=i,t())});return{texture:i,resize(e,t=!1){let n=e/1.5,r=t?Math.min(1,Math.max(.54,1/n)):Math.min(1,1/n);i.repeat.set(Math.min(1,n**.55),r),i.offset.set((1-i.repeat.x)/2,(1-r)*(t?.29:.15))},dispose(){n=!0,i.dispose()}}}export{k as a,j as i,N as n,se as o,M as r,A as t};