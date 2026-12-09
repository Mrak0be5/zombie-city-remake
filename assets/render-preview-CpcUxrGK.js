import{k as yt,b as T,D as Jt,l as cs,a as It,P as Ts,m as ls,n as Is,S as hs,o as As,M as O,Q as it,p as Ie,q as Pe,r as Rs,s as Ls,t as Tt,G as Cs,u as _s,v as ms,w as ce,x as xt,y as Et,z as Bs,I as us,E as Fe,J as Ne,K as Ws,T as te,X as ds,Y as re,Z as qs,_ as Es,H as Ds,$ as Qe,a0 as Ge,a1 as se,a2 as Bt,a3 as Oe,V as He,a4 as Ps,a5 as Fs,B as Ae,a6 as Ns,a7 as Qs,h as Gs,a8 as Re,a9 as Os,aa as Hs,ab as Ve,ac as Ue,ad as Vs,c as Vt,A as Ut,ae as Ke,af as Us,ag as Ks,ah as Ys,ai as Ye,aj as $e,ak as Le}from"./vendor-three-ZPxMmLwh.js";import{A as Se,E as $s,a as js,b as Kt}from"./game-data-CC0BNIbB.js";import{M as ke}from"./vendor-meshopt-ByX8vB1A.js";const Xs=1664525,Zs=1013904223,Js=1/4294967295;function Ce(i){let t=i>>>0;return()=>(t=Math.imul(t,Xs)+Zs>>>0,t*Js)}function Ri(i){const t=Ce(i);return()=>t()*2-1}const tn=`
  varying vec3 vDir;
  void main() {
    vDir = normalize(position);
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;function en(i){return i==="night_indigo"?`
      varying vec3 vDir;
      void main() {
        vec3 d = normalize(vDir);
        float y = d.y;
        vec3 zenith = vec3(0.07, 0.07, 0.24);
        vec3 midSky = vec3(0.18, 0.16, 0.46);
        vec3 horizon = vec3(0.42, 0.44, 0.80);
        vec3 ground = vec3(0.10, 0.14, 0.23);

        vec3 sky = mix(midSky, zenith, smoothstep(0.08, 0.88, max(y, 0.0)));
        sky = mix(horizon, sky, smoothstep(0.0, 0.34, max(y, 0.0)));
        vec3 col = y >= 0.0 ? sky : mix(horizon * 0.52, ground, smoothstep(0.0, 0.65, -y));

        // Crisp silver-blue HDR moon disc & atmospheric corona
        vec3 moonDir = normalize(vec3(0.46, 0.70, 0.54));
        float mDot = max(dot(d, moonDir), 0.0);
        col += vec3(4.2, 4.7, 6.2) * pow(mDot, 84.0);
        col += vec3(0.75, 0.86, 1.38) * pow(mDot, 9.0);

        // Warm golden-amber brazier & castle-window uplight lobe
        vec3 warmDir = normalize(vec3(-0.56, 0.16, -0.50));
        col += vec3(2.45, 1.28, 0.44) * pow(max(dot(d, warmDir), 0.0), 7.0);

        // Subtle bio-lab emerald reflection accent
        vec3 labDir = normalize(vec3(0.68, 0.14, -0.55));
        col += vec3(0.35, 1.55, 0.58) * pow(max(dot(d, labDir), 0.0), 10.0);

        gl_FragColor = vec4(col, 1.0);
      }
    `:i==="studio"?`
      varying vec3 vDir;
      void main() {
        vec3 d = normalize(vDir);
        float y = d.y;
        vec3 topCol = vec3(0.09, 0.11, 0.18);
        vec3 midCol = vec3(0.14, 0.16, 0.25);
        vec3 botCol = vec3(0.08, 0.09, 0.14);
        vec3 col = y >= 0.0
          ? mix(midCol, topCol, smoothstep(0.0, 0.85, y))
          : mix(midCol * 0.65, botCol, smoothstep(0.0, 0.70, -y));

        // Crisp warm-white overhead studio softbox key (rich speculars without white glare)
        vec3 keyDir = normalize(vec3(0.46, 0.76, 0.46));
        float kDot = max(dot(d, keyDir), 0.0);
        col += vec3(3.2, 2.95, 2.62) * pow(kDot, 36.0);
        col += vec3(0.46, 0.45, 0.44) * pow(kDot, 5.5);

        // Crisp cyan rim strip light (left-rear)
        vec3 rimCyan = normalize(vec3(-0.74, 0.36, -0.52));
        col += vec3(0.75, 2.55, 3.45) * pow(max(dot(d, rimCyan), 0.0), 20.0);

        // Warm golden-orange kicker strip (right-rear)
        vec3 rimWarm = normalize(vec3(0.72, 0.24, -0.58));
        col += vec3(2.85, 1.40, 0.62) * pow(max(dot(d, rimWarm), 0.0), 18.0);

        // Soft front catchlight for eyes, teeth, badges & chest locks
        vec3 fillDir = normalize(vec3(-0.22, 0.24, 0.94));
        col += vec3(0.38, 0.44, 0.56) * pow(max(dot(d, fillDir), 0.0), 10.0);

        gl_FragColor = vec4(col, 1.0);
      }
    `:`
    varying vec3 vDir;
    void main() {
      vec3 d = normalize(vDir);
      float y = d.y;

      // Tempered cerulean zenith -> clear sky -> warm ivory horizon (zero blue-white diffuse washout)
      vec3 zenith = vec3(0.14, 0.36, 0.68);
      vec3 midSky = vec3(0.30, 0.50, 0.68);
      vec3 horizon = vec3(0.62, 0.60, 0.50);

      // Balanced sunlit meadow ground bounce (calm saturation so metallic weapons stay clean)
      vec3 meadowNear = vec3(0.20, 0.35, 0.17);
      vec3 meadowNadir = vec3(0.09, 0.20, 0.09);

      vec3 sky = mix(midSky, zenith, smoothstep(0.14, 0.90, max(y, 0.0)));
      sky = mix(horizon, sky, smoothstep(0.0, 0.30, max(y, 0.0)));

      // Soft stylized cumulus cloud highlights so chrome/metal reflections read richly organic
      float cloudWave = sin(d.x * 4.5 + 0.6) * cos(d.z * 3.8 - 0.4) * 0.5 + 0.5;
      float cloudBand = smoothstep(0.05, 0.18, y) * (1.0 - smoothstep(0.28, 0.55, y));
      sky += vec3(0.22, 0.23, 0.22) * cloudBand * smoothstep(0.40, 0.86, cloudWave);

      vec3 ground = mix(meadowNear, meadowNadir, smoothstep(0.0, 0.68, -y));
      vec3 col = y >= 0.0 ? sky : mix(horizon * 0.62, ground, smoothstep(0.0, 0.16, -y));

      // Tight punchy HDR warm golden sun disc (strong metallic glints with minimal diffuse washout)
      vec3 sunDir = normalize(vec3(0.56, 0.80, -0.20));
      float sDot = max(dot(d, sunDir), 0.0);
      col += vec3(7.4, 6.1, 4.1) * pow(sDot, 112.0);
      col += vec3(0.82, 0.68, 0.45) * pow(sDot, 18.0);

      // Opposite cool-azure specular reflector panel for crisp metallic edge glints
      vec3 coolDir = normalize(vec3(-0.62, 0.46, -0.56));
      col += vec3(0.50, 0.88, 1.32) * pow(max(dot(d, coolDir), 0.0), 14.0);

      gl_FragColor = vec4(col, 1.0);
    }
  `}function Te(i,t){const e=new Ts(i),s=new ls,n=new Is(10,24,16),o=new hs({vertexShader:tn,fragmentShader:en(t),side:As,depthWrite:!1,toneMapped:!1}),a=new O(n,o);s.add(a);const c=e.fromScene(s,.035);return n.dispose(),o.dispose(),e.dispose(),c}const zt={suburban_day:{bgColor:7518300,sunColor:16774100,sunIntensity:1.86,sunDir:[40,58,-15],hemiSky:11196159,hemiGround:5276740,hemiIntensity:.46,rimColor:12379903,rimIntensity:.34,rimDir:[-34,28,-28],lampGlowStrength:.12,exposure:.95,envIntensity:.4,gradeTint:[1.006,1,.978],gradeVibrance:.14,gradeContrast:.11,vignetteStrength:.13,vignetteTint:[.8,.9,.96]},downtown_dusk:{bgColor:6855254,sunColor:16760944,sunIntensity:2,sunDir:[48,44,-14],hemiSky:8168680,hemiGround:5794886,hemiIntensity:.49,rimColor:16752200,rimIntensity:.56,rimDir:[-36,24,-26],lampGlowStrength:.44,exposure:.96,envIntensity:.4,gradeTint:[1.036,.994,.938],gradeVibrance:.15,gradeContrast:.12,vignetteStrength:.18,vignetteTint:[.8,.78,.92]},quarantine_twilight:{bgColor:4544077,sunColor:14478079,sunIntensity:1.98,sunDir:[-28,54,32],hemiSky:8829148,hemiGround:4346954,hemiIntensity:.56,rimColor:7268540,rimIntensity:.58,rimDir:[34,24,-30],lampGlowStrength:.72,exposure:1.01,envIntensity:.4,gradeTint:[.98,1.006,1.024],gradeVibrance:.14,gradeContrast:.13,vignetteStrength:.2,vignetteTint:[.7,.8,.88]},boss_crimson:{bgColor:6259278,sunColor:16768160,sunIntensity:1.92,sunDir:[38,54,-22],hemiSky:10931455,hemiGround:5073730,hemiIntensity:.47,rimColor:16731228,rimIntensity:.78,rimDir:[-36,26,34],lampGlowStrength:.4,exposure:.94,envIntensity:.42,gradeTint:[1.018,.998,.96],gradeVibrance:.15,gradeContrast:.12,vignetteStrength:.18,vignetteTint:[.86,.72,.78]}};class Li{sunLight;hemiLight;rimLight;boundScene;envTarget=null;currentMood="suburban_day";quality="high";cheap=!1;arenaW=25;arenaH=25;tmpLightView=new yt;tmpLightInv=new yt;tmpCorner=new T;tmpUp=new T(0,1,0);constructor(t){this.boundScene=t,this.sunLight=new Jt(16774100,1.88),this.sunLight.castShadow=!0,this.sunLight.shadow.mapSize.set(2048,2048),this.sunLight.shadow.bias=-28e-5,this.sunLight.shadow.normalBias=.032,this.sunLight.shadow.radius=2.2,this.sunLight.shadow.camera.near=10,this.sunLight.shadow.camera.far=140,this.hemiLight=new cs(11196159,5411392,.44),this.rimLight=new Jt(12379903,.34),t.add(this.sunLight,this.sunLight.target,this.hemiLight,this.rimLight),this.applyMood(t,null,"suburban_day",25,25)}initEnvironment(t,e,s=!1){const n=e??this.boundScene;if(this.boundScene=n,s&&this.envTarget&&(n.environment===this.envTarget.texture&&(n.environment=null),this.envTarget.dispose(),this.envTarget=null),!this.envTarget)try{this.envTarget=Te(t,"sunlit")}catch{this.envTarget=null}if(this.envTarget){n.environment=this.envTarget.texture;const o=zt[this.currentMood]??zt.suburban_day;n.environmentIntensity=this.getEffectiveEnvIntensity(o)}this.applyCheapLighting()}applyMood(t,e,s,n,o){this.boundScene=t,this.currentMood=s;const a=zt[s]??zt.suburban_day;return t.background=new It(a.bgColor),t.fog=null,e?(this.initEnvironment(e,t),e.toneMappingExposure=a.exposure):this.envTarget&&(t.environment=this.envTarget.texture,t.environmentIntensity=this.getEffectiveEnvIntensity(a)),this.sunLight.color.setHex(a.sunColor),this.sunLight.intensity=a.sunIntensity,this.sunLight.position.set(a.sunDir[0],a.sunDir[1],a.sunDir[2]),this.sunLight.target.position.set(0,0,0),this.sunLight.target.updateMatrixWorld(),this.sunLight.updateMatrixWorld(),this.hemiLight.color.setHex(a.hemiSky),this.hemiLight.groundColor.setHex(a.hemiGround),this.hemiLight.intensity=a.hemiIntensity,this.rimLight.color.setHex(a.rimColor),this.rimLight.intensity=a.rimIntensity,this.rimLight.position.set(a.rimDir[0],a.rimDir[1],a.rimDir[2]),this.applyCheapLighting(),this.arenaW=Math.max(18,n),this.arenaH=Math.max(18,o),this.updateShadowFrustum(),a}setQuality(t,e=t!=="low",s=!1){this.quality=t,s!==this.cheap&&(this.cheap=s,this.applyCheapLighting());const n=zt[this.currentMood]??zt.suburban_day;if(this.envTarget&&(this.boundScene.environmentIntensity=this.getEffectiveEnvIntensity(n)),!e)this.sunLight.castShadow=!1;else{this.sunLight.castShadow=!0;const o=t==="high"?2048:1024;this.sunLight.shadow.radius=t==="high"?2.2:1.6,this.sunLight.shadow.mapSize.x!==o&&(this.sunLight.shadow.mapSize.set(o,o),this.sunLight.shadow.map&&(this.sunLight.shadow.map.dispose(),this.sunLight.shadow.map=null)),this.updateShadowFrustum()}}applyCheapLighting(){const t=zt[this.currentMood]??zt.suburban_day;this.rimLight.visible=!this.cheap,this.cheap?(this.boundScene.environment=null,this.hemiLight.intensity=t.hemiIntensity+t.envIntensity*.9):(this.envTarget&&(this.boundScene.environment=this.envTarget.texture),this.hemiLight.intensity=t.hemiIntensity)}getEffectiveEnvIntensity(t){return this.quality==="low"?t.envIntensity*.78:t.envIntensity}updateShadowFrustum(){const t=this.arenaW*.5+3.2,e=this.arenaH*.5+3.2,s=8;this.tmpLightView.lookAt(this.sunLight.position,this.sunLight.target.position,this.tmpUp),this.tmpLightView.setPosition(this.sunLight.position),this.tmpLightInv.copy(this.tmpLightView).invert();let n=1/0,o=-1/0,a=1/0,c=-1/0,r=1/0,l=-1/0;for(let f=-1;f<=1;f+=2)for(let I=0;I<=1;I++)for(let w=-1;w<=1;w+=2)this.tmpCorner.set(f*t,I*s,w*e).applyMatrix4(this.tmpLightInv),this.tmpCorner.x<n&&(n=this.tmpCorner.x),this.tmpCorner.x>o&&(o=this.tmpCorner.x),this.tmpCorner.y<a&&(a=this.tmpCorner.y),this.tmpCorner.y>c&&(c=this.tmpCorner.y),this.tmpCorner.z<r&&(r=this.tmpCorner.z),this.tmpCorner.z>l&&(l=this.tmpCorner.z);const h=1.6,g=this.sunLight.shadow.camera;g.left=n-h,g.right=o+h,g.bottom=a-h,g.top=c+h,g.near=Math.max(4,-l-8),g.far=Math.max(g.near+24,-r+12),g.updateProjectionMatrix()}getMood(){return this.currentMood}getQuality(){return this.quality}dispose(){this.envTarget&&(this.boundScene.environment===this.envTarget.texture&&(this.boundScene.environment=null),this.envTarget.dispose(),this.envTarget=null),this.sunLight.shadow.map&&(this.sunLight.shadow.map.dispose(),this.sunLight.shadow.map=null),this.sunLight.removeFromParent(),this.sunLight.target.removeFromParent(),this.hemiLight.removeFromParent(),this.rimLight.removeFromParent()}}const Rt=30,sn=1.12,rt=Math.PI/180,je=.14,ge=.66,me=new WeakMap,Xe=new WeakSet;function nn(i){return me.get(i)}const ue={strideMul:.9,stanceWalk:.66,stanceRun:.46,liftWalk:.075,liftRun:.17,heelStrikeWalk:-5,heelStrikeRun:-4,toeOffWalk:16,toeOffRun:26,reachWalk:.93,reachRun:.92,compressRun:.03,swayWalk:.05,swayRun:.03,widthWalk:1,widthRun:.9,toeOutDeg:7},on={...ue,strideMul:.94,stanceWalk:.64,liftWalk:.09,heelStrikeWalk:-8,toeOffWalk:20,reachWalk:.94,swayWalk:.055,widthWalk:1.04,toeOutDeg:9},an={...ue,strideMul:.9,stanceWalk:.6,liftWalk:.11,heelStrikeWalk:-6,toeOffWalk:24,reachWalk:.9,reachRun:.89,swayWalk:.035,widthWalk:1,toeOutDeg:5},rn={...ue,strideMul:.86,stanceWalk:.66,liftWalk:.14,heelStrikeWalk:-10,toeOffWalk:18,reachWalk:.95,reachRun:.94,swayWalk:.06,widthWalk:1.06,widthRun:1,toeOutDeg:10},cn={strideMul:1,stanceWalk:.6,stanceRun:.4,liftWalk:.12,liftRun:.22,heelStrikeWalk:-12,heelStrikeRun:-6,toeOffWalk:24,toeOffRun:34,reachWalk:.97,reachRun:.955,compressRun:.045,swayWalk:.03,swayRun:.015,widthWalk:1,widthRun:.85,toeOutDeg:6},ln={strideMul:1,stanceWalk:.62,stanceRun:.38,liftWalk:.11,liftRun:.27,heelStrikeWalk:-14,heelStrikeRun:-7,toeOffWalk:28,toeOffRun:42,reachWalk:.985,reachRun:.965,compressRun:.05,swayWalk:.025,swayRun:.012,widthWalk:.92,widthRun:.72,toeOutDeg:4},hn={strideMul:.9,stanceWalk:.62,stanceRun:.46,liftWalk:.12,liftRun:.18,heelStrikeWalk:-6,heelStrikeRun:-4,toeOffWalk:14,toeOffRun:18,reachWalk:.95,reachRun:.95,compressRun:.02,swayWalk:.02,swayRun:.015,widthWalk:1,widthRun:.95,toeOutDeg:3};function _e(i){return i.startsWith("Mega_Knight")?cn:i.startsWith("Zombie_Tank")?rn:i.startsWith("Zombie_Range")?an:i.startsWith("Zombie_Soldier")?on:i.startsWith("Zombie_")?ue:i==="mech_walker"||i==="boss_mech"?hn:ln}let pt=null;function mn(i){if(!pt){pt=new Map;for(const e of Se){if(!e.modelKey||!(e.moveSpeed>0))continue;const s=e.moveSpeed*(e.modelKey.startsWith("Mega_Knight")?1.2:1.15),n=pt.get(e.modelKey);(!n||s>n.speed)&&pt.set(e.modelKey,{speed:s,scale:e.scale||1})}for(const e of $s)if(e.moveSpeed>0)for(const s of[e.modelKey,...e.variantModelKeys??[]]){if(!s)continue;const n=pt.get(s);(!n||e.moveSpeed>n.speed)&&pt.set(s,{speed:e.moveSpeed,scale:e.scale||1})}}const t=pt.get(i);if(t)return t;if(i.startsWith("Mega_Knight"))return pt.get("Mega_Knight")??null;if(i==="boss_mech")return pt.get("mech_walker")??null;if(i.startsWith("boss_")){const e=i.slice(5);return pt.get(e)??pt.get(`${e}_trooper`)??null}return null}const un=i=>Math.min(1,Math.max(0,i)),mt=i=>{const t=un(i);return t*t*(3-2*t)},vt=(i,t,e)=>i+(t-i)*e,dn=(i,t,e,s,n)=>{const o=n*n,a=o*n;return(2*a-3*o+1)*i+(a-2*o+n)*e+(-2*a+3*o)*t+(a-o)*s},Ze=i=>i-Math.floor(i),fs=(i,t,e)=>{if(e<=0)return Math.min(i,t);const s=Math.max(e-Math.abs(i-t),0)/e;return Math.min(i,t)-s*s*e*.25},ps=new T(1,0,0),fn=new T(0,1,0),ft=()=>({ankle:new T,quat:new it}),gs=(i,t)=>(t.ankle.copy(i.ankle),t.quat.copy(i.quat),t);function $(i,t){return t.setFromMatrixPosition(i.matrixWorld)}const pn=new T,gn=new T;function Lt(i,t){return i.matrixWorld.decompose(pn,t,gn),t}function ne(i,t){let e=null;return i.traverse(s=>{!e&&s.isBone&&s.name===t&&(e=s)}),e}function vs(i){for(const t of i.samplers.values())t.bone.position.copy(t.restPos),t.bone.quaternion.copy(t.restQuat),t.bone.scale.copy(t.restScale)}function de(i,t){const e=new Map;for(const s of i.samplers.values())s.pos=null,s.quat=null,s.scale=null,e.set(s.bone.name,s);for(const s of t.tracks){const n=Ie.parseTrackName(s.name),o=e.get(n.nodeName);if(!o)continue;const a=s.createInterpolant();n.propertyName==="position"?o.pos=a:n.propertyName==="quaternion"?o.quat=a:n.propertyName==="scale"&&(o.scale=a)}}function Nt(i,t){for(const e of i.samplers.values()){if(e.pos){const s=e.pos.evaluate(t);e.bone.position.set(s[0],s[1],s[2])}else e.bone.position.copy(e.restPos);if(e.quat){const s=e.quat.evaluate(t);e.bone.quaternion.set(s[0],s[1],s[2],s[3]).normalize()}else e.bone.quaternion.copy(e.restQuat);if(e.scale){const s=e.scale.evaluate(t);e.bone.scale.set(s[0],s[1],s[2])}else e.bone.scale.copy(e.restScale)}i.root.updateMatrixWorld(!0)}function vn(i){let t=null;if(i.scene.traverse(m=>{!t&&m.isSkinnedMesh&&(t=m)}),!t)return null;const e=t,s=i.scene,n=ne(s,"Hips");if(!n)return null;const o=new Map,a=[];s.traverse(m=>{m.isBone&&(a.push(m),o.set(m,{bone:m,restPos:m.position.clone(),restQuat:m.quaternion.clone(),restScale:m.scale.clone(),pos:null,quat:null,scale:null}))});const c=[];for(const m of["L","R"]){const B=ne(s,`Thigh_${m}`),C=ne(s,`Shin_${m}`),x=ne(s,`Foot_${m}`);if(!B||!C||!x||C.parent!==B||x.parent!==C||C.position.lengthSq()<1e-8||x.position.lengthSq()<1e-8)return null;c.push({thigh:B,shin:C,foot:x,L1:0,L2:0,thighAxis:C.position.clone().normalize(),shinAxis:x.position.clone().normalize(),hingeLocal:new T(1,0,0),side:1,restAnkle:new T,restFootQ:new it,ankleH:0,sole:[],heelRel:new T,toeRel:new T,midRel:new T})}const r={root:s,hips:n,restHipsQInv:new it,restHipsWorld:new T,legs:[c[0],c[1]],samplers:o,allBones:a,legLen:0};if(vs(r),s.updateMatrixWorld(!0),!s.matrixWorld.equals(new yt))return null;const l=e.geometry,h=l.attributes.position,g=l.attributes.skinIndex,f=l.attributes.skinWeight;if(!h||!g||!f)return null;const I=e.skeleton.bones,w=new T;let R=1/0;const M=new Float32Array(h.count),k=new Float32Array(h.count),z=new Float32Array(h.count),p=new Int16Array(h.count);for(let m=0;m<h.count;m++){w.fromBufferAttribute(h,m),e.applyBoneTransform(m,w),w.applyMatrix4(e.matrixWorld),M[m]=w.x,k[m]=w.y,z[m]=w.z,w.y<R&&(R=w.y);let B=-1,C=-1;for(let x=0;x<4;x++){const S=f.getComponent(m,x);S>C&&(C=S,B=g.getComponent(m,x))}p[m]=B}const d=new it;for(const m of r.legs){const B=I.indexOf(m.foot);if(B<0)return null;let C=1/0;for(let q=0;q<h.count;q++)p[q]===B&&k[q]<C&&(C=k[q]);if(!Number.isFinite(C)||C>R+.03)return null;let x=1/0,S=-1/0,b=1/0,E=-1/0,Q=0;for(let q=0;q<h.count;q++)p[q]!==B||k[q]>C+.03||(x=Math.min(x,M[q]),S=Math.max(S,M[q]),b=Math.min(b,z[q]),E=Math.max(E,z[q]),Q++);if(Q<3)return null;const P=$(m.thigh,new T),G=$(m.shin,new T),F=$(m.foot,new T);if(m.L1=P.distanceTo(G),m.L2=G.distanceTo(F),m.L1<.001||m.L2<.001)return null;m.restAnkle.copy(F),Lt(m.foot,m.restFootQ),m.hingeLocal.copy(ps).applyQuaternion(Lt(m.thigh,d).invert()).normalize(),m.side=Math.sign(F.x)||1,m.ankleH=F.y-C;const H=C-F.y,j=b-F.z,ot=E-F.z,V=(m.side>0?x:S)-F.x,W=(m.side>0?S:x)-F.x;m.sole=[new T(V,H,j),new T(W,H,j),new T(V,H,ot),new T(W,H,ot)],m.heelRel.set(0,H,j),m.toeRel.set(0,H,ot),m.midRel.set(0,H,0)}if(r.legs[0].side===r.legs[1].side)return null;const u=($(r.legs[0].thigh,w).y+$(r.legs[1].thigh,new T).y)*.5,y=Math.min(r.legs[0].restAnkle.y-r.legs[0].ankleH,r.legs[1].restAnkle.y-r.legs[1].ankleH);return r.legLen=Math.max(.15,u-y),$(n,r.restHipsWorld),Lt(n,r.restHipsQInv).invert(),r}const ve=new it,Je=new it,ye=new it,ts=new T;function Dt(i,t,e,s,n,o){return ve.setFromAxisAngle(fn,n),Je.setFromAxisAngle(ps,s),ye.multiplyQuaternions(ve,Je),ts.copy(e).applyQuaternion(ve).add(t),o.ankle.copy(e).applyQuaternion(ye).negate().add(ts),o.quat.copy(ye).multiply(i.restFootQ),o}const es=new it,yn=new it,xn=new T;function le(i,t){es.copy(t.quat).multiply(yn.copy(i.restFootQ).invert());let e=1/0;for(const s of i.sole){const n=xn.copy(s).applyQuaternion(es).add(t.ankle).y;n<e&&(e=n)}return e}const wn=new T;function ss(i,t,e,s,n){return Dt(i,wn.set(t,i.ankleH,e),i.midRel,0,s,n)}const Mn=new T,wt=new T,Yt=new T,ie=new T,xe=new T,At=new T,Mt=new T,$t=new T,jt=new T,we=new it,St=new it,Xt=new it,Wt=new it;function Qt(i,t,e){const s=$(i.thigh,Mn);wt.subVectors(t.ankle,s);let n=wt.length();if(n<1e-5)return;wt.multiplyScalar(1/n);const o=(i.L1+i.L2)*.9995,a=Math.abs(i.L1-i.L2)+.001;n=Math.min(o,Math.max(a,n));const c=Tt.clamp((i.L1*i.L1+n*n-i.L2*i.L2)/(2*i.L1*n),-1,1),r=Math.sqrt(Math.max(0,1-c*c));Yt.copy(e).addScaledVector(wt,-e.dot(wt)),Yt.lengthSq()<1e-8&&Yt.set(0,0,1).addScaledVector(wt,-wt.z),Yt.normalize(),ie.copy(s).addScaledVector(wt,i.L1*c).addScaledVector(Yt,i.L1*r),xe.copy(s).addScaledVector(wt,n),Lt(i.thigh.parent,we),St.multiplyQuaternions(we,i.thigh.quaternion),At.copy(i.thighAxis).applyQuaternion(St),Mt.subVectors(ie,s).normalize(),Wt.setFromUnitVectors(At,Mt),St.premultiply(Wt),At.subVectors(xe,ie).normalize(),$t.crossVectors(Mt,At);const l=$t.length();if(l>.001){$t.multiplyScalar(1/l),jt.copy(i.hingeLocal).applyQuaternion(St),jt.addScaledVector(Mt,-jt.dot(Mt)).normalize();const h=At.crossVectors(jt,$t).dot(Mt),g=Math.atan2(h,jt.dot($t))*mt(l/.08);Wt.setFromAxisAngle(Mt,g),St.premultiply(Wt)}i.thigh.quaternion.copy(we).invert().multiply(St).normalize(),Xt.multiplyQuaternions(St,i.shin.quaternion),At.copy(i.shinAxis).applyQuaternion(Xt),Mt.subVectors(xe,ie).normalize(),Wt.setFromUnitVectors(At,Mt),Xt.premultiply(Wt),i.shin.quaternion.copy(St).invert().multiply(Xt).normalize(),i.foot.quaternion.copy(Xt).invert().multiply(t.quat).normalize(),i.thigh.updateMatrixWorld(!0)}const bt=new it;function Gt(i,t,e){Lt(i.hips,bt).multiply(i.restHipsQInv);const s=2*(bt.x*bt.z+bt.w*bt.y),n=1-2*(bt.x*bt.x+bt.y*bt.y),o=Math.hypot(s,n),a=o>1e-4?s/o:0,c=o>1e-4?n/o:1;return e.set(a*.5,0,1+c*.5).normalize(),e.x+=t.side*.12,e.normalize()}const bn=new yt,ns=new T;function Be(i,t,e,s){const n=i.hips.parent;ns.set(t,e,s).applyMatrix4(bn.copy(n.matrixWorld).invert()),i.hips.position.copy(ns),i.hips.updateMatrixWorld(!0)}function ee(i,t,e,s,n){const o=i.x-(t+s.x),a=i.z-(e+s.z),c=Math.max(n,.001),r=Math.min(o*o+a*a,c*c*.81);return i.y+Math.sqrt(c*c-r)-s.y}function zn(i){const t=new Map;for(const e of i.tracks){const s=Ie.parseTrackName(e.name);let n=t.get(s.nodeName);n||t.set(s.nodeName,n=new Set),n.add(s.propertyName)}return t}class We{constructor(t){this.bones=t;for(const e of t)this.data.set(e,{p:[],q:[],s:[]})}times=[];data=new Map;record(t){this.times.push(t);for(const e of this.bones){const s=this.data.get(e);s.p.push(e.position.x,e.position.y,e.position.z);const n=e.quaternion,o=s.q.length;o>=4&&s.q[o-4]*n.x+s.q[o-3]*n.y+s.q[o-2]*n.z+s.q[o-1]*n.w<0?s.q.push(-n.x,-n.y,-n.z,-n.w):s.q.push(n.x,n.y,n.z,n.w),s.s.push(e.scale.x,e.scale.y,e.scale.z)}}build(t,e,s,n){const o=(c,r)=>{for(let l=r;l<c.length;l++)if(Math.abs(c[l]-c[l%r])>1e-6)return!1;return!0},a=[];for(const c of this.bones){const r=this.data.get(c),l=s.get(c.name);(l?.has("position")||!o(r.p,3))&&a.push(new Pe(`${c.name}.position`,this.times,r.p)),(l?.has("quaternion")||!o(r.q,4))&&a.push(new Rs(`${c.name}.quaternion`,this.times,r.q)),(l?.has("scale")||!o(r.s,3))&&a.push(new Pe(`${c.name}.scale`,this.times,r.s))}return a.push(...n),new Ls(t,e,a)}}function qe(i,t,e,s){const n=new Set(i.allBones.map(a=>a.name)),o=[];for(const a of t.tracks){const c=Ie.parseTrackName(a.name).nodeName;if(n.has(c))continue;const r=a.createInterpolant(),l=r.resultBuffer.length,h=new Float32Array(e.length*l);for(let f=0;f<e.length;f++){const I=r.evaluate(s[f]);for(let w=0;w<l;w++)h[f*l+w]=I[w]}const g=a.constructor;o.push(new g(a.name,e,h))}return o}function Ee(i,t){const e=zn(t),s=(n,o)=>{let a=e.get(n);a||e.set(n,a=new Set),a.add(o)};for(const n of i.legs)s(n.thigh.name,"quaternion"),s(n.shin.name,"quaternion"),s(n.foot.name,"quaternion");return s(i.hips.name,"position"),s(i.hips.name,"quaternion"),e}function Sn(i,t,e,s){const n=_e(i),o=e.legLen,a=Math.min(e.legs[0].L1+e.legs[0].L2,e.legs[1].L1+e.legs[1].L2),c=mn(i),r=t.toLowerCase(),l=r==="panic",h=r==="run",g=r==="walk_limp",f=c?c.speed:i.startsWith("Zombie_")?1.1:2.8,I=(c?c.scale:1)*sn;if(h){const m=Math.max(2.35*Math.sqrt(o),f*1.48/I),B=m/Math.sqrt(9.81*o),C=n.stanceRun,x=n.reachRun;let S=o*(.94+1.55*B)*n.strideMul*1.08;S=Tt.clamp(S,.9*o,3.2*o),S=Math.min(S,1.1*a*x/C);let b=Tt.clamp(S/m,.44,.86);(!Number.isFinite(b)||b<=0)&&(b=s),S=Math.min(S,m*b);const E=o*n.liftRun*1.18,Q=n.toeOutDeg*rt;return{T:b,S,beta:[C,C],lift:[E,E],heelStrike:n.heelStrikeRun*rt,toeOff:n.toeOffRun*rt,reach:[x,x],compress:n.compressRun*1.12,sway:o*n.swayRun,swayBias:0,width:n.widthRun,toeOut:[Q,Q],zCenterOff:[0,0],heelStrikeU:[.25,.75],flightArc:.032}}if(g){const m=Math.max(.32,f*.88/I),B=m/Math.sqrt(9.81*o),C=Math.min(.72,n.stanceWalk+.02),x=Math.min(.78,n.stanceWalk+.1),S=n.reachWalk,b=n.reachWalk*.9,E=Math.max(C,x),Q=Math.min(S,b);let P=o*(.76+1.25*B)*n.strideMul*.86;P=Tt.clamp(P,.52*o,1.9*o),P=Math.min(P,.94*a*Q/E);let G=Tt.clamp(P/m,.72,1.45);(!Number.isFinite(G)||G<=0)&&(G=s),P=Math.min(P,m*G);const F=n.toeOutDeg*rt;return{T:G,S:P,beta:[C,x],lift:[o*n.liftWalk*1.12,o*n.liftWalk*.44],heelStrike:n.heelStrikeWalk*rt,toeOff:n.toeOffWalk*.85*rt,reach:[S,b],compress:.015,sway:o*n.swayWalk*1.65,swayBias:o*.028,width:n.widthWalk*1.04,toeOut:[F,F*1.85],zCenterOff:[o*.055,-o*.095],heelStrikeU:[.2,.63],flightArc:.02}}const w=Math.max(.35,f/I),R=w/Math.sqrt(9.81*o),M=mt((R-.42)/(.95-.42)),k=vt(n.stanceWalk,n.stanceRun,M),z=vt(n.reachWalk,n.reachRun,M);let p=o*(.84+1.5*R)*n.strideMul*(l?.94:1);p=Tt.clamp(p,.6*o,3.2*o),p=Math.min(p,1.1*a*z/k);let d=Tt.clamp(p/w,.5,1.35);(!Number.isFinite(d)||d<=0)&&(d=s),p=Math.min(p,w*d);const u=o*vt(n.liftWalk,n.liftRun,M)*(l?1.12:1),y=n.toeOutDeg*rt;return{T:d,S:p,beta:[k,k],lift:[u,u],heelStrike:vt(n.heelStrikeWalk,n.heelStrikeRun,M)*rt,toeOff:vt(n.toeOffWalk,n.toeOffRun,M)*rt,reach:[z,z],compress:n.compressRun*M,sway:o*vt(n.swayWalk,n.swayRun,M),swayBias:0,width:vt(n.widthWalk,n.widthRun,M),toeOut:[y,y],zCenterOff:[0,0],heelStrikeU:[.25,.75],flightArc:.025}}const oe=new T,kn=ft(),Tn=ft();function Me(i,t,e,s,n){const o=e.beta[t],a=i.side*e.toeOut[t];if(oe.set(i.restAnkle.x*e.width,i.ankleH,e.zCenterOff[t]+e.S*o*.5-e.S*s),s<je*o){const c=1-mt(s/(je*o));return Dt(i,oe,i.heelRel,e.heelStrike*c,a,n)}if(s>ge*o){const c=mt((s-ge*o)/((1-ge)*o));return Dt(i,oe,i.toeRel,e.toeOff*c,a,n)}return Dt(i,oe,i.midRel,0,a,n)}function In(i,t,e,s,n){const o=e.beta[t];if(s<o)return Me(i,t,e,s,n),Math.min(mt(s/(.18*o)),1-mt((s-.8*o)/(.2*o)));const a=(s-o)/(1-o),c=Me(i,t,e,o,kn),r=Me(i,t,e,0,Tn),l=-e.S*(1-o);n.ankle.set(vt(c.ankle.x,r.ankle.x,a),vt(c.ankle.y,r.ankle.y,mt(a))+e.lift[t]*Math.pow(Math.sin(Math.PI*a),1.3),dn(c.ankle.z,r.ankle.z,l,l,a)),n.quat.copy(c.quat).slerp(r.quat,mt(a));const h=le(i,n);return h<0&&(n.ankle.y-=h),-1}function An(i,t,e){const s=Sn(i,e.name,t,e.duration),o=Math.max(9,Math.round(s.T*Rt)+1)-1,a=o/Rt;s.S*=a/s.T,s.T=a,de(t,e);const c=[],r=[new T,new T],l=new T,h=[0,0];for(let p=0;p<o;p++){const d=p/o;Nt(t,d*e.duration),$(t.hips,l);const u=[ft(),ft()];let y=0,m=0;for(let b=0;b<2;b++){const E=t.legs[b];$(E.thigh,r[b]).sub(l),h[b]=In(E,b,s,Ze(d-s.heelStrikeU[b]),u[b]),h[b]>=0&&(y+=E.side*(.25+h[b]),m+=.25+h[b])}const B=t.restHipsWorld.x+s.swayBias+(m>0?y/m*s.sway:0),C=l.z;let x=NaN,S=NaN;for(let b=0;b<2;b++){if(h[b]<0)continue;const E=t.legs[b],Q=Ze(d-s.heelStrikeU[b]),P=E.L1+E.L2,G=s.compress*Math.sin(Math.PI*Math.min(1,Q/s.beta[b]))*t.legLen,F=ee(u[b].ankle,B,C,r[b],P*s.reach[b]-G),H=ee(u[b].ankle,B,C,r[b],P*.995);x=Number.isNaN(x)?F:Math.min(x,F),S=Number.isNaN(S)?H:Math.min(S,H)}c.push({poses:u,hipsX:B,hipsZ:C,soft:x,hard:S})}const g=new Float64Array(o),f=c.some(p=>!Number.isNaN(p.soft));for(let p=0;p<o;p++){if(!f){g[p]=t.restHipsWorld.y;continue}if(!Number.isNaN(c[p].soft)){g[p]=c[p].soft;continue}let d=p,u=0;do d=(d-1+o)%o,u++;while(Number.isNaN(c[d].soft));let y=p,m=0;do y=(y+1)%o,m++;while(Number.isNaN(c[y].soft));const B=u/(u+m);g[p]=vt(c[d].soft,c[y].soft,B)+t.legLen*s.flightArc*Math.sin(Math.PI*B)}let I=g;for(let p=0;p<4;p++){const d=new Float64Array(o);for(let u=0;u<o;u++)d[u]=.25*I[(u-1+o)%o]+.5*I[u]+.25*I[(u+1)%o];for(let u=0;u<o;u++)Number.isNaN(c[u].hard)||(d[u]=Math.min(d[u],c[u].hard));I=d}const w=new We(t.allBones),R=new T,M=[],k=[];for(let p=0;p<=o;p++){const d=p%o,u=d/o*e.duration;Nt(t,u);const y=c[d];Be(t,y.hipsX,I[d],y.hipsZ),Qt(t.legs[0],y.poses[0],Gt(t,t.legs[0],R)),Qt(t.legs[1],y.poses[1],Gt(t,t.legs[1],R)),w.record(p/Rt),M.push(p/Rt),k.push(u)}const z=w.build(e.name,a,Ee(t,e),qe(t,e,M,k));return me.set(z,{planted:!0,strideMeters:s.S,naturalSpeedMps:s.S/a}),z}function Rn(i,t){const e=_e(i).toeOutDeg*rt,[s,n]=t.legs;return[ss(s,s.restAnkle.x,s.restAnkle.z,s.side*e,ft()),ss(n,n.restAnkle.x,n.restAnkle.z,n.side*e,ft())]}function Ln(i,t,e){if(!t)return 0;de(i,t);const s=Math.max(2,Math.round(t.duration*Rt)+1),n=new T,o=new T;let a=0;for(let c=0;c<s;c++){Nt(i,c/(s-1)*t.duration),$(i.hips,n);for(let r=0;r<2;r++){const l=i.legs[r];$(l.thigh,o).sub(n);const h=ee(e[r].ankle,n.x,n.z,o,(l.L1+l.L2)*.97);a=Math.min(a,h-n.y)}}return Math.max(a,-.07*i.legLen)}function is(i,t,e,s,n){const o=Math.max(2,Math.round(t.duration*Rt)+1),a=t.duration,c=k=>k/(o-1)*a;de(i,t);const r=[new Float64Array(o),new Float64Array(o)];if(n){const k=ft();for(let z=0;z<o;z++){Nt(i,c(z));for(let p=0;p<2;p++){const d=i.legs[p];$(d.foot,k.ankle),k.ankle.y+=s,Lt(d.foot,k.quat),r[p][z]=mt((-le(d,k)-.01)/.03)}}for(let z=0;z<2;z++){const p=r[z].slice(),d=r[z];for(let u=0;u<3;u++){const y=d.slice();for(let m=0;m<o;m++){const B=y[Math.max(0,m-1)],C=y[Math.min(o-1,m+1)];d[m]=Math.max(p[m],.25*B+.5*y[m]+.25*C)}}}}const l=new We(i.allBones),h=new T,g=new T,f=new T,I=[ft(),ft()],w=ft(),R=[];for(let k=0;k<o;k++){const z=c(k);Nt(i,z),$(i.hips,g);let p=1/0;for(let u=0;u<2;u++){const y=i.legs[u],m=r[u][k];m>0?($(y.foot,w.ankle),w.ankle.y+=s,Lt(y.foot,w.quat),I[u].ankle.copy(e[u].ankle).lerp(w.ankle,m),I[u].quat.copy(e[u].quat).slerp(w.quat,m)):gs(e[u],I[u]),m<.5&&($(y.thigh,f).sub(g),p=Math.min(p,ee(I[u].ankle,g.x,g.z,f,(y.L1+y.L2)*.995)))}let d=g.y+s;Number.isFinite(p)&&(d=fs(d,p-.002,.03*i.legLen)),Be(i,g.x,d,g.z),Qt(i.legs[0],I[0],Gt(i,i.legs[0],h)),Qt(i.legs[1],I[1],Gt(i,i.legs[1],h)),l.record(z),R.push(z)}const M=l.build(t.name,a,Ee(i,t),qe(i,t,R,R));return me.set(M,{planted:!n,strideMeters:0,naturalSpeedMps:0}),M}function Cn(i,t){const e=Math.min(t.legs[0].L1+t.legs[0].L2,t.legs[1].L1+t.legs[1].L2),s=i.startsWith("Mega_Knight")||i.startsWith("Zombie_Tank")||i==="boss_michone"||i==="boss_daryl_machete",n=i==="mech_walker"||i==="boss_mech"||i.includes("gun")||i.includes("sniper")||i.includes("shotgun")||i.includes("flame")||i.includes("acid")||i.includes("freeze")||i.includes("chemist")||i.includes("police")||i.includes("sheriff")||i.includes("army")||i.includes("engineer")||i.includes("bomber")||i.startsWith("Zombie_Range"),o=s?.35:n?.24:.3;return Tt.clamp(o,.16,Math.min(.38,e*.52))}function _n(i,t,e,s,n,o){const a=Math.max(2,Math.round(e.duration*Rt)+1),c=e.duration,r=C=>C/(a-1)*c,h=_e(i).toeOutDeg*rt,g=Cn(i,t),f=t.legLen*.085,I=o?1:0,w=1-I,R=t.legs[I],M=t.legs[w];de(t,e);const k=new We(t.allBones),z=new T,p=new T,d=new T,u=[ft(),ft()],y=new T,m=[];for(let C=0;C<a;C++){const x=r(C),S=a>1?C/(a-1):0;Nt(t,x),$(t.hips,p);let b=0,E=0,Q=0,P=0;if(S>=.2&&S<.37){const W=(S-.2)/.17;P=Math.pow(Math.sin(Math.PI*W),.7),E=f*P,b=g*mt((W-.1)/.8),Q=-6*rt*Math.sin(Math.PI*W)}else if(S>=.37&&S<.62)b=g,E=0,Q=0;else if(S>=.62&&S<.95){const W=(S-.62)/.33;P=Math.pow(Math.sin(Math.PI*W),.7),E=f*.82*P,b=g*(1-mt((W-.1)/.8)),Q=4*rt*Math.sin(Math.PI*W)}if(y.set(s[I].ankle.x,R.ankleH+E,s[I].ankle.z+b),Dt(R,y,R.midRel,Q,R.side*h,u[I]),E>0){const W=le(R,u[I]);W<0&&(u[I].ankle.y-=W)}let G=0;if(S>.38&&S<.6){const W=(S-.38)/.22;G=8.5*rt*Math.sin(Math.PI*W)}if(G>1e-4){y.set(s[w].ankle.x,M.ankleH,s[w].ankle.z),Dt(M,y,M.toeRel,G,M.side*h,u[w]);const W=le(M,u[w]);W<0&&(u[w].ankle.y-=W)}else gs(s[w],u[w]);let F=0;S>=.18&&S<.4?F=mt((S-.18)/.22):S>=.4&&S<.58?F=1:S>=.58&&S<.94&&(F=1-mt((S-.58)/.36));const H=p.x+M.side*t.legLen*.028*P,j=p.z+g*.48*F;let ot=1/0;for(let W=0;W<2;W++){const q=t.legs[W];$(q.thigh,d).sub(p),ot=Math.min(ot,ee(u[W].ankle,H,j,d,(q.L1+q.L2)*.992))}let V=p.y+n;Number.isFinite(ot)&&(V=fs(V,ot-.002,.03*t.legLen)),Be(t,H,V,j),Qt(t.legs[0],u[0],Gt(t,t.legs[0],z)),Qt(t.legs[1],u[1],Gt(t,t.legs[1],z)),k.record(x),m.push(x)}const B=k.build(e.name,c,Ee(t,e),qe(t,e,m,m));return me.set(B,{planted:!0,strideMeters:0,naturalSpeedMps:0}),B}const Bn=new Set(["walk","run","walk_limp","panic"]),Wn=new Set(["idle","cast","hit","action","reload"]),qn=new Set(["attack","attack2"]);function En(i,t){if(Xe.has(t)||(Xe.add(t),!t.animations||t.animations.length===0)||i.includes("_bike")||i.includes("motorbike"))return!1;const e=vn(t);if(!e)return!1;const s=Rn(i,e),n=t.animations.find(c=>c.name.toLowerCase()==="idle");let o=0;try{o=Ln(e,n,s)}catch(c){console.warn(`[AnimRetarget] ${i}: standing drop`,c)}const a=[];for(const c of t.animations){const r=c.name.toLowerCase();let l=c;try{Bn.has(r)?l=An(i,e,c):qn.has(r)?l=_n(i,e,c,s,o,r==="attack2"):Wn.has(r)?l=is(e,c,s,o,!1):r==="spawn"&&(l=is(e,c,s,o,!0))}catch(h){console.warn(`[AnimRetarget] ${i}/${c.name}:`,h),l=c}a.push(l)}return vs(e),e.root.updateMatrixWorld(!0),t.animations.splice(0,t.animations.length,...a),!0}const os=new WeakSet,Pt="#include <common>",Ft="#include <opaque_fragment>",fe={value:new Ws(1,1,1,0)},Zt=new It;function Dn(i,t=.35){i instanceof It?Zt.copy(i):Zt.set(i);const e=Number.isFinite(t)?Math.max(0,Math.min(1,t)):0;fe.value.set(Zt.r,Zt.g,Zt.b,e)}function Ci(i,t){const e=i.userData.zcmFactionRimUniform;e?e.value=t:i.userData.zcmFactionRimUniform={value:t}}function De(i,t,e,s,n,o){const a=i?"zcmOm * zcmOm * zcmOm":"zcmOm * zcmOm * sqrt( max( zcmOm, 1e-6 ) )",c=i?"0.50":"1.0",r=o?`
    // Distinct faction upper-silhouette rim (crisp toxic-mint zombies vs vivid crimson-orange enemies/bosses)
    float zcmFac = ${o};
    float zcmFacMask = zcmFresnel * ( 0.16 + 0.84 * smoothstep( 0.12, 0.56, zcmWorldN.y ) ) * zcmHighlightGuard;
    if ( zcmFac > 0.25 ) {
      // Рядовые зомби (0.26…0.5): кожа темнее на 6–18 % с разбросом по юнитам и тусклый контур —
      // орда читается массой; яркий контур (0.9) остаётся у танков, плевунов и некромантов
      float zcmRank = 1.0 - step( 0.6, zcmFac );
      outgoingLight *= 1.0 - zcmRank * ( 0.62 - zcmFac ) * 0.5;
      outgoingLight += vec3( 0.36, 1.0, 0.56 ) * zcmFacMask * ( 0.30 * zcmFac );
    } else if ( zcmFac < -0.25 ) {
      outgoingLight += vec3( 1.0, 0.34, 0.22 ) * zcmFacMask * ( 0.32 * ( -zcmFac ) );
    }`:"";return`
  {
    vec3 zcmN = geometryNormal * inversesqrt( max( dot( geometryNormal, geometryNormal ), 1e-8 ) );
    vec3 zcmV = geometryViewDir * inversesqrt( max( dot( geometryViewDir, geometryViewDir ), 1e-8 ) );
    float zcmNdotV = clamp( dot( zcmN, zcmV ), 0.0, 1.0 );
    float zcmOm = max( 0.0, 1.0 - zcmNdotV );
    float zcmFresnel = ${a};
    vec3 zcmWorldN = inverseTransformDirection( zcmN, viewMatrix );
    zcmWorldN *= inversesqrt( max( dot( zcmWorldN, zcmWorldN ), 1e-8 ) );

    float zcmMoodW = uMoodRimTint.w * ${c};

    // 1. Stylized Soft Shadow Lift (Wrapped-Diffuse / Cool Sky-Indigo Fill so shadowed faces & guns never crush black)
    float zcmLum = dot( outgoingLight, vec3( 0.2126, 0.7152, 0.0722 ) );
    float zcmShadowMask = 1.0 - smoothstep( 0.06, 0.34, zcmLum );
    float zcmWrapOrient = 0.55 + 0.45 * clamp( zcmWorldN.y * 0.5 + 0.5, 0.0, 1.0 );
    vec3 zcmShadowFillTint = mix( vec3( 0.52, 0.58, 0.92 ), uMoodRimTint.rgb, zcmMoodW * 0.35 );
    outgoingLight += diffuseColor.rgb * zcmShadowFillTint * ( zcmShadowMask * zcmWrapOrient * ${n} );

    // 2. Zone A — Stylized Dark Ink Contour (0-DC silhouette separation on grazing side & lower edges)
    float zcmInkEdge = 1.0 - smoothstep( 0.05, 0.34, zcmNdotV );
    float zcmInkSideMask = 1.0 - smoothstep( 0.18, 0.62, zcmWorldN.y ) * 0.82;
    float zcmEmissivePeak = max( totalEmissiveRadiance.r, max( totalEmissiveRadiance.g, totalEmissiveRadiance.b ) );
    float zcmInkEmissiveGuard = 1.0 - smoothstep( 0.06, 0.45, zcmEmissivePeak );
    float zcmInkBlend = zcmInkEdge * zcmInkSideMask * zcmInkEmissiveGuard * ${s};
    vec3 zcmInkTone = min( outgoingLight * 0.72, vec3( 0.09, 0.08, 0.16 ) );
    outgoingLight = mix( outgoingLight, zcmInkTone, zcmInkBlend );

    // Back off bright rims gently on already-bright sunlit whites so bloom threshold (0.88) stays clean
    float zcmPeak = max( outgoingLight.r, max( outgoingLight.g, outgoingLight.b ) );
    float zcmHighlightGuard = 1.0 - smoothstep( 0.68, 1.18, zcmPeak ) * 0.58;

    // 3. Zone B — Crisp Sunlit Upper Rim (focused tightly on upper-facing silhouettes zcmWorldN.y > 0.18)
    float zcmUpperRim = smoothstep( 0.18, 0.68, zcmWorldN.y );
    float zcmSpecPop = 1.0 + clamp( metalnessFactor * ( 1.0 - roughnessFactor * 0.7 ), 0.0, 1.0 ) * 0.45;
    float zcmRimMask = zcmFresnel * zcmUpperRim * zcmSpecPop;
    vec3 zcmRimTint = mix( vec3( 0.84, 0.94, 1.0 ), vec3( 1.0, 0.96, 0.84 ), smoothstep( 0.22, 0.85, zcmWorldN.y ) );
    zcmRimTint = mix( zcmRimTint, uMoodRimTint.rgb, zcmMoodW );
    vec3 zcmRimBase = mix( vec3( 0.46 ), max( diffuseColor.rgb, vec3( 0.16 ) ), 0.52 );
    float zcmMoodBoost = 1.0 + zcmMoodW * 0.42;
    outgoingLight += zcmRimBase * zcmRimTint * ( zcmRimMask * zcmHighlightGuard * ${t} * zcmMoodBoost );

    // Subtle upward-normal sky-tint fill for 3D cartoon top-down volume on helmets, shoulders & roofs
    float zcmSkyLift = smoothstep( 0.20, 0.96, zcmWorldN.y ) * zcmHighlightGuard * ${e};
    vec3 zcmSkyTint = mix( vec3( 0.78, 0.91, 1.04 ), uMoodRimTint.rgb, zcmMoodW * 0.60 );
    outgoingLight += diffuseColor.rgb * zcmSkyTint * zcmSkyLift;${r}
  }
`}const Pn=De(!1,"0.52","0.075","0.48","0.24","uFactionRim"),Fn=De(!1,"0.52","0.075","0.48","0.24","vFactionRim"),Nn=De(!0,"0.18","0.042","0.18","0.08",null),Qn=()=>"zcm-v11-stylized-ink-rim-char",Gn=()=>"zcm-v11-stylized-ink-rim-prop",On=i=>{i.uniforms.uMoodRimTint=fe,i.fragmentShader.includes(Pt)&&(i.fragmentShader=i.fragmentShader.replace(Pt,`${Pt}
uniform vec4 uMoodRimTint;`)),i.fragmentShader.includes(Ft)&&(i.fragmentShader=i.fragmentShader.replace(Ft,`${Nn}
${Ft}`))};function ys(i,t){const e=[i.map,i.normalMap,i.roughnessMap,i.metalnessMap,i.emissiveMap,i.aoMap];for(let s=0;s<e.length;s++){const n=e[s];n&&n.anisotropy!==t&&(n.anisotropy=t,n.needsUpdate=!0)}}function kt(i,t,e){ys(i,e);const s=Number.isFinite(i.metalness)?i.metalness:0,n=Number.isFinite(i.roughness)?i.roughness:.7;if(i.metalnessMap?i.envMapIntensity=t==="character"?1.18:.86:s>=.35?i.envMapIntensity=(t==="character"?1.08:.9)+s*.35:i.envMapIntensity=t==="character"?.72+(1-n)*.28:.6+(1-n)*.22,!os.has(i))if(os.add(i),i.userData.zcmStylizedRim=t,t==="character"){const o=i.userData.zcmFactionRimUniform??{value:0};i.userData.zcmFactionRimUniform=o,i.onBeforeCompile=a=>{a.uniforms.uMoodRimTint=fe,a.uniforms.uFactionRim=o,a.fragmentShader.includes(Pt)&&(a.fragmentShader=a.fragmentShader.replace(Pt,`${Pt}
uniform vec4 uMoodRimTint;
uniform float uFactionRim;`)),a.fragmentShader.includes(Ft)&&(a.fragmentShader=a.fragmentShader.replace(Ft,`${Pn}
${Ft}`))},i.customProgramCacheKey=Qn}else i.onBeforeCompile=On,i.customProgramCacheKey=Gn}class Hn{loader=new Cs;cache=new Map;inflight=new Map;staticCache=new Map;fallbackCache=new Map;missing=new Set;listeners=new Set;textureAnisotropy=4;qaStrictModels=!1;disposed=!1;constructor(){this.loader.setMeshoptDecoder(_s)}setStrictMode(t){this.qaStrictModels=t}setQuality(t){const e=t==="high"?4:t==="med"?2:1;if(e!==this.textureAnisotropy){this.textureAnisotropy=e;for(const s of this.cache.values())s.scene.traverse(n=>{const o=n;if(!o.isMesh)return;const a=Array.isArray(o.material)?o.material:[o.material];for(const c of a){const r=c;r&&r.isMeshStandardMaterial&&ys(r,e)}})}}onModelLoaded(t){return this.listeners.add(t),()=>this.listeners.delete(t)}hasLoaded(t){return this.cache.has(t)}getCachedGltf(t){return this.cache.get(t)}getTextureAnisotropy(){return this.textureAnisotropy}getMissingModels(){return Array.from(this.missing).sort()}async preloadBootTier(){const t=js.filter(e=>e.loadTier==="boot");await this.loadBatch(t,6)}startBackgroundStream(){}async preloadKeys(t,e=4){if(this.disposed)return;const s=[],n=new Set;for(const o of t){if(!o||n.has(o)||this.cache.has(o))continue;n.add(o);const a=Kt[o];a&&s.push(a)}s.length!==0&&await this.loadBatch(s,Math.max(1,e))}async ensureLoaded(t){if(this.disposed)return null;const e=this.cache.get(t);if(e)return e;const s=this.inflight.get(t);if(s)return s;const n=Kt[t];if(!n)return this.missing.add(t),this.qaStrictModels&&console.error(`[ModelRegistry] Unknown manifest modelKey: "${t}"`),null;const o=`./${n.glbPath}`,a=this.resolveRimProfile(t,n),c=new Promise(r=>{this.loader.load(o,l=>{if(this.inflight.delete(t),this.disposed){r(null);return}if(n.category==="zombie"||n.category==="enemy")try{En(t,l)}catch(h){console.warn(`[ModelRegistry] retarget failed for ${t}`,h)}this.prepareLoadedScene(l.scene,a),this.cache.set(t,l),this.missing.delete(t),this.staticCache.delete(t);for(const h of this.listeners)h(t);r(l)},void 0,()=>{this.inflight.delete(t),this.missing.add(t),this.qaStrictModels&&console.error(`[ModelRegistry] Missing required GLB in strict mode: ${o} (${t})`),r(null)})});return this.inflight.set(t,c),c}resolveRimProfile(t,e){return e&&e.category==="world"&&!t.includes("chest")?"prop":"character"}async loadBatch(t,e){let s=0;const n=async()=>{for(;!this.disposed&&s<t.length;){const a=t[s++];!this.cache.has(a.key)&&!this.inflight.has(a.key)&&await this.ensureLoaded(a.key)}},o=[];for(let a=0;a<Math.min(e,t.length);a++)o.push(n());await Promise.all(o)}prepareLoadedScene(t,e){t.traverse(s=>{const n=s;if(!n.isMesh)return;n.castShadow=!0,n.receiveShadow=!0,n.isSkinnedMesh&&(n.frustumCulled=!1);const o=Array.isArray(n.material)?n.material:[n.material];for(const a of o){const c=a;c&&c.isMeshStandardMaterial&&kt(c,e,this.textureAnisotropy)}})}cloneAnimated(t){const e=this.cache.get(t);if(e){const s=this.resolveRimProfile(t,Kt[t]),n=ms(e.scene),o=[];return n.traverse(a=>{const c=a;if(c.isMesh){if(c.castShadow=!0,c.receiveShadow=!0,c.isSkinnedMesh&&(c.frustumCulled=!1),Array.isArray(c.material)){const r=c.material.map(l=>{const h=l.clone();if(h.isMeshStandardMaterial){const g=h;kt(g,s,this.textureAnisotropy),o.push(g)}return h});c.material=r}else if(c.material){const r=c.material.clone();if(r.isMeshStandardMaterial){const l=r;kt(l,s,this.textureAnisotropy),o.push(l)}c.material=r}}}),{root:n,clips:e.animations,materials:o,isFallback:!1}}return!this.inflight.has(t)&&!this.missing.has(t)&&this.ensureLoaded(t),this.buildFallbackAnimated(t)}getStaticTemplate(t){const e=this.staticCache.get(t);if(e)return e;const s=this.cache.get(t);if(s){s.scene.updateMatrixWorld(!0);const c=[];if(s.scene.traverse(r=>{const l=r;!l.isMesh||!l.geometry||c.push({geometry:l.geometry,material:l.material,localMatrix:l.matrixWorld.clone()})}),c.length>0){const r={parts:c,isFallback:!1};return this.staticCache.set(t,r),r}}!this.inflight.has(t)&&!this.missing.has(t)&&this.ensureLoaded(t);const n=this.getOrBuildFallbackGroup(t);n.updateMatrixWorld(!0);const o=[];n.traverse(c=>{const r=c;!r.isMesh||!r.geometry||o.push({geometry:r.geometry,material:r.material,localMatrix:r.matrixWorld.clone()})});const a={parts:o,isFallback:!0};return this.staticCache.set(t,a),a}buildFallbackAnimated(t){const e=Kt[t],s=e?.fallbackColor??"#6ba368",[n,o,a]=e?.fallbackScale??[.68,1.75,.68],c=new ce,r=[],l=new xt({color:new It(s),roughness:.62,metalness:.12}),h=new xt({color:new It(s).offsetHSL(0,.08,-.15),roughness:.7,metalness:.15});if(kt(l,"character",this.textureAnisotropy),kt(h,"character",this.textureAnisotropy),r.push(l,h),e?.category==="object"){const g=new O(new Et(n*.45,n*.5,o,10),l);g.position.y=o*.5,g.castShadow=!0,g.receiveShadow=!0,c.add(g)}else{const g=o*.36,f=o*.38,I=Math.min(n,a)*.32,w=new O(new Et(n*.28,n*.34,g,8),h);w.position.y=g*.5,w.castShadow=!0;const R=new O(new Bs(n*.34,Math.max(.1,f-n*.4),6,10),l);R.position.y=g+f*.5,R.castShadow=!0;const M=new O(new us(I,1),l);M.position.y=g+f+I*.85,M.castShadow=!0,c.add(w,R,M)}return{root:c,clips:[],materials:r,isFallback:!0}}getOrBuildFallbackGroup(t){const e=this.fallbackCache.get(t);if(e)return e;const s=Kt[t],[n,o,a]=s?.fallbackScale??[2.5,3,2.5],c=new It(s?.fallbackColor??"#7a838c"),r=new ce,l=new xt({color:c,roughness:.78,metalness:.08});if(kt(l,"prop",this.textureAnisotropy),t.includes("tree")){const h=new xt({color:6044968,roughness:.9});kt(h,"prop",this.textureAnisotropy);const g=new O(new Et(.18,.28,o*.4,7),h);g.position.y=o*.2;const f=new O(new Fe(n*.52,o*.7,7),l);f.position.y=o*.65,r.add(g,f)}else if(t.includes("house")){const h=new xt({color:c.clone().multiplyScalar(.65),roughness:.85});kt(h,"prop",this.textureAnisotropy);const g=new O(new Ne(n*.94,o*.72,a*.94),l);g.position.y=o*.36;const f=new O(new Fe(Math.max(n,a)*.72,o*.35,4),h);f.rotation.y=Math.PI*.25,f.position.y=o*.89,r.add(g,f)}else{const h=new O(new Ne(n*.92,o,a*.92),l);h.position.y=o*.5,r.add(h)}return this.fallbackCache.set(t,r),r}dispose(){this.disposed=!0,this.listeners.clear();for(const t of this.cache.values())t.scene.traverse(e=>{const s=e;if(!s.isMesh)return;s.geometry?.dispose();const n=Array.isArray(s.material)?s.material:[s.material];for(const o of n){if(!o)continue;const a=o;a.map?.dispose(),a.normalMap?.dispose(),a.roughnessMap?.dispose(),a.metalnessMap?.dispose(),a.emissiveMap?.dispose(),a.aoMap?.dispose(),o.dispose()}});this.cache.clear(),this.staticCache.clear();for(const t of this.fallbackCache.values())t.traverse(e=>{const s=e;if(!s.isMesh)return;s.geometry?.dispose();const n=Array.isArray(s.material)?s.material:[s.material];for(const o of n)o?.dispose()});this.fallbackCache.clear()}}function be(i,t){i.addUpdateRange(0,t*i.itemSize),i.needsUpdate=!0}let he=!1;ke.ready.then(()=>{he=ke.supported}).catch(()=>{he=!1});function Vn(){return he}function Un(i,t,e){if(!he)return null;const s=i.getAttribute("position");if(!s||s.count<64)return null;const n=s.count,o=new Float32Array(n*3);for(let h=0;h<n;h++)o[h*3]=s.getX(h),o[h*3+1]=s.getY(h),o[h*3+2]=s.getZ(h);let a;if(i.index){a=new Uint32Array(i.index.count);for(let h=0;h<i.index.count;h++)a[h]=i.index.getX(h)}else{a=new Uint32Array(n);for(let h=0;h<n;h++)a[h]=h}const c=Math.max(3,Math.floor(a.length*t/3)*3),[r]=ke.simplify(a,o,3,c,e);if(r.length<3||r.length>a.length*.85)return null;const l=n<65535?Uint16Array.from(r):r;return new te(l,1)}const Kn=30,Yn=64,$n=48,jn=32,Xn=[{ratio:.45,error:.0075},{ratio:.22,error:.025}],ae=512,Zn=()=>"zcm-v11-instanced-dqs-ink-fresnel-veins",Jn=()=>"zcm-v11-instanced-mat4-ink-fresnel-veins",ti=()=>"zcm-v11-instanced-depth-dqs",ei=()=>"zcm-v11-instanced-depth-mat4",si=`
#include <skinning_pars_vertex>
attribute vec4 skinIndex;
attribute vec4 skinWeight;
attribute vec4 aAnim;
attribute vec4 aEmissive;
uniform sampler2D uBoneTex;
uniform vec2 uBoneTexInvSize;
varying vec4 vInstEmissive;
varying float vFactionRim;

void zcmLoadBoneDQ(float boneIdx, float frameIdx, out vec4 qr, out vec4 qd) {
  float v = (frameIdx + 0.5) * uBoneTexInvSize.y;
  float bx = boneIdx * 2.0;
  qr = texture2D(uBoneTex, vec2((bx + 0.5) * uBoneTexInvSize.x, v));
  qd = texture2D(uBoneTex, vec2((bx + 1.5) * uBoneTexInvSize.x, v));
}

void zcmBlendBoneDQ(float boneIdx, vec3 anim, out vec4 qr, out vec4 qd) {
  zcmLoadBoneDQ(boneIdx, anim.x, qr, qd);
  if (anim.z > 0.001) {
    vec4 qrB, qdB;
    zcmLoadBoneDQ(boneIdx, anim.y, qrB, qdB);
    if (dot(qr, qrB) < 0.0) {
      qrB = -qrB;
      qdB = -qdB;
    }
    qr = mix(qr, qrB, anim.z);
    qd = mix(qd, qdB, anim.z);
  }
  float invL = inversesqrt(max(dot(qr, qr), 1e-8));
  qr *= invL;
  qd *= invL;
  qd -= qr * dot(qr, qd);
}

vec3 zcmQuatRot(vec4 q, vec3 v) {
  vec3 u = q.xyz;
  vec3 t = 2.0 * cross(u, v);
  return v + q.w * t + cross(u, t);
}

vec3 zcmDqTrans(vec4 qr, vec4 qd) {
  return 2.0 * (qr.w * qd.xyz - qd.w * qr.xyz + cross(qr.xyz, qd.xyz));
}
`,ni=`
#include <skinbase_vertex>
vInstEmissive = aEmissive;
vFactionRim = aAnim.w;
vec4 zcmSkinQr = vec4(0.0, 0.0, 0.0, 1.0);
vec4 zcmSkinQd = vec4(0.0);
if (skinWeight.x + skinWeight.y > 0.001) {
  vec4 zcmQ0r = vec4(0.0, 0.0, 0.0, 1.0);
  vec4 zcmQ0d = vec4(0.0);
  if (skinWeight.x > 0.001) {
    zcmBlendBoneDQ(skinIndex.x, aAnim.xyz, zcmQ0r, zcmQ0d);
  }
  zcmSkinQr = zcmQ0r * skinWeight.x;
  zcmSkinQd = zcmQ0d * skinWeight.x;
  if (skinWeight.y > 0.001) {
    vec4 zcmQ1r, zcmQ1d;
    zcmBlendBoneDQ(skinIndex.y, aAnim.xyz, zcmQ1r, zcmQ1d);
    if (skinWeight.x > 0.001 && dot(zcmQ0r, zcmQ1r) < 0.0) {
      zcmQ1r = -zcmQ1r;
      zcmQ1d = -zcmQ1d;
    }
    zcmSkinQr += zcmQ1r * skinWeight.y;
    zcmSkinQd += zcmQ1d * skinWeight.y;
  }
  float zcmSkinInvL = inversesqrt(max(dot(zcmSkinQr, zcmSkinQr), 1e-8));
  zcmSkinQr *= zcmSkinInvL;
  zcmSkinQd *= zcmSkinInvL;
  zcmSkinQd -= zcmSkinQr * dot(zcmSkinQr, zcmSkinQd);
}
`,ii=`
#include <skinnormal_vertex>
objectNormal = zcmQuatRot(zcmSkinQr, objectNormal);
float zcmObjNLenSq = dot(objectNormal, objectNormal);
if (zcmObjNLenSq > 1e-8) {
  objectNormal *= inversesqrt(zcmObjNLenSq);
} else {
  objectNormal = vec3(0.0, 1.0, 0.0);
}
#ifdef USE_TANGENT
  objectTangent = zcmQuatRot(zcmSkinQr, objectTangent);
#endif
`,as=`
#include <skinning_vertex>
transformed = zcmQuatRot(zcmSkinQr, transformed) + zcmDqTrans(zcmSkinQr, zcmSkinQd);
`,oi=`
#include <skinning_pars_vertex>
attribute vec4 skinIndex;
attribute vec4 skinWeight;
attribute vec4 aAnim;
uniform sampler2D uBoneTex;
uniform vec2 uBoneTexInvSize;

void zcmLoadBoneDQ(float boneIdx, float frameIdx, out vec4 qr, out vec4 qd) {
  float v = (frameIdx + 0.5) * uBoneTexInvSize.y;
  float bx = boneIdx * 2.0;
  qr = texture2D(uBoneTex, vec2((bx + 0.5) * uBoneTexInvSize.x, v));
  qd = texture2D(uBoneTex, vec2((bx + 1.5) * uBoneTexInvSize.x, v));
}

void zcmBlendBoneDQ(float boneIdx, vec3 anim, out vec4 qr, out vec4 qd) {
  zcmLoadBoneDQ(boneIdx, anim.x, qr, qd);
  if (anim.z > 0.001) {
    vec4 qrB, qdB;
    zcmLoadBoneDQ(boneIdx, anim.y, qrB, qdB);
    if (dot(qr, qrB) < 0.0) {
      qrB = -qrB;
      qdB = -qdB;
    }
    qr = mix(qr, qrB, anim.z);
    qd = mix(qd, qdB, anim.z);
  }
  float invL = inversesqrt(max(dot(qr, qr), 1e-8));
  qr *= invL;
  qd *= invL;
  qd -= qr * dot(qr, qd);
}

vec3 zcmQuatRot(vec4 q, vec3 v) {
  vec3 u = q.xyz;
  vec3 t = 2.0 * cross(u, v);
  return v + q.w * t + cross(u, t);
}

vec3 zcmDqTrans(vec4 qr, vec4 qd) {
  return 2.0 * (qr.w * qd.xyz - qd.w * qr.xyz + cross(qr.xyz, qd.xyz));
}
`,ai=`
#include <skinbase_vertex>
vec4 zcmSkinQr = vec4(0.0, 0.0, 0.0, 1.0);
vec4 zcmSkinQd = vec4(0.0);
if (skinWeight.x + skinWeight.y > 0.001) {
  vec4 zcmQ0r = vec4(0.0, 0.0, 0.0, 1.0);
  vec4 zcmQ0d = vec4(0.0);
  if (skinWeight.x > 0.001) {
    zcmBlendBoneDQ(skinIndex.x, aAnim.xyz, zcmQ0r, zcmQ0d);
  }
  zcmSkinQr = zcmQ0r * skinWeight.x;
  zcmSkinQd = zcmQ0d * skinWeight.x;
  if (skinWeight.y > 0.001) {
    vec4 zcmQ1r, zcmQ1d;
    zcmBlendBoneDQ(skinIndex.y, aAnim.xyz, zcmQ1r, zcmQ1d);
    if (skinWeight.x > 0.001 && dot(zcmQ0r, zcmQ1r) < 0.0) {
      zcmQ1r = -zcmQ1r;
      zcmQ1d = -zcmQ1d;
    }
    zcmSkinQr += zcmQ1r * skinWeight.y;
    zcmSkinQd += zcmQ1d * skinWeight.y;
  }
  float zcmSkinInvL = inversesqrt(max(dot(zcmSkinQr, zcmSkinQr), 1e-8));
  zcmSkinQr *= zcmSkinInvL;
  zcmSkinQd *= zcmSkinInvL;
  zcmSkinQd -= zcmSkinQr * dot(zcmSkinQr, zcmSkinQd);
}
`,ri=`
#include <skinning_pars_vertex>
attribute vec4 skinIndex;
attribute vec4 skinWeight;
attribute vec4 aAnim;
attribute vec4 aEmissive;
uniform sampler2D uBoneTex;
uniform vec2 uBoneTexInvSize;
varying vec4 vInstEmissive;
varying float vFactionRim;

mat4 zcmLoadBone(float boneIdx, float frameIdx) {
  float v = (frameIdx + 0.5) * uBoneTexInvSize.y;
  float bx = boneIdx * 3.0;
  vec4 r0 = texture2D(uBoneTex, vec2((bx + 0.5) * uBoneTexInvSize.x, v));
  vec4 r1 = texture2D(uBoneTex, vec2((bx + 1.5) * uBoneTexInvSize.x, v));
  vec4 r2 = texture2D(uBoneTex, vec2((bx + 2.5) * uBoneTexInvSize.x, v));
  return mat4(
    vec4(r0.x, r1.x, r2.x, 0.0),
    vec4(r0.y, r1.y, r2.y, 0.0),
    vec4(r0.z, r1.z, r2.z, 0.0),
    vec4(r0.w, r1.w, r2.w, 1.0)
  );
}

mat4 zcmBlendBone(float boneIdx, vec3 anim) {
  mat4 mA = zcmLoadBone(boneIdx, anim.x);
  if (anim.z <= 0.001) return mA;
  mat4 mB = zcmLoadBone(boneIdx, anim.y);
  float t = anim.z;
  float sx = mix(length(mA[0].xyz), length(mB[0].xyz), t);
  float sy = mix(length(mA[1].xyz), length(mB[1].xyz), t);
  float sz = mix(length(mA[2].xyz), length(mB[2].xyz), t);
  vec3 c0 = mix(mA[0].xyz, mB[0].xyz, t);
  float l0 = dot(c0, c0);
  if (l0 <= 1e-6) { c0 = mA[0].xyz; l0 = dot(c0, c0); }
  c0 = l0 > 1e-6 ? c0 * inversesqrt(l0) : vec3(1.0, 0.0, 0.0);
  vec3 c1 = mix(mA[1].xyz, mB[1].xyz, t);
  c1 -= c0 * dot(c0, c1);
  float l1 = dot(c1, c1);
  if (l1 <= 1e-6) { c1 = mA[1].xyz - c0 * dot(c0, mA[1].xyz); l1 = dot(c1, c1); }
  c1 = l1 > 1e-6 ? c1 * inversesqrt(l1) : vec3(0.0, 1.0, 0.0);
  vec3 c2 = mix(mA[2].xyz, mB[2].xyz, t);
  vec3 c2o = cross(c0, c1);
  if (dot(c2o, c2) < 0.0) c2o = -c2o;
  vec3 tr = mix(mA[3].xyz, mB[3].xyz, t);
  return mat4(
    vec4(c0 * sx, 0.0),
    vec4(c1 * sy, 0.0),
    vec4(c2o * sz, 0.0),
    vec4(tr, 1.0)
  );
}
`,ci=`
#include <skinbase_vertex>
vInstEmissive = aEmissive;
vFactionRim = aAnim.w;
mat4 zcmSkinMat = mat4(1.0);
if (skinWeight.x + skinWeight.y > 0.001) {
  zcmSkinMat = mat4(0.0);
  if (skinWeight.x > 0.001) zcmSkinMat += zcmBlendBone(skinIndex.x, aAnim.xyz) * skinWeight.x;
  if (skinWeight.y > 0.001) zcmSkinMat += zcmBlendBone(skinIndex.y, aAnim.xyz) * skinWeight.y;
}
`,li=`
#include <skinnormal_vertex>
objectNormal = mat3(zcmSkinMat) * objectNormal;
float zcmObjNLenSq = dot(objectNormal, objectNormal);
if (zcmObjNLenSq > 1e-8) {
  objectNormal *= inversesqrt(zcmObjNLenSq);
} else {
  objectNormal = vec3(0.0, 1.0, 0.0);
}
#ifdef USE_TANGENT
  objectTangent = mat3(zcmSkinMat) * objectTangent;
#endif
`,rs=`
#include <skinning_vertex>
transformed = (zcmSkinMat * vec4(transformed, 1.0)).xyz;
`,hi=`
#include <common>
uniform vec4 uMoodRimTint;
varying vec4 vInstEmissive;
varying float vFactionRim;
`,mi=`
#include <emissivemap_fragment>
if (vInstEmissive.a >= 4.5) {
  float zcmVeinK = clamp(vInstEmissive.a - 5.0, 0.0, 1.0);
#ifdef USE_MAP
  vec2 zcmVp = vMapUv * 58.0;
#else
  vec2 zcmVp = vViewPosition.xy * 11.0;
#endif
  // две семьи извилистых линий: сетка «вен», привязанная к развёртке тела
  float zcmV1 = abs(sin(zcmVp.x + 2.1 * sin(zcmVp.y * 0.77)));
  float zcmV2 = abs(sin(zcmVp.y * 1.17 + 1.8 * sin(zcmVp.x * 0.69 + 2.3)));
  float zcmVein = 1.0 - smoothstep(0.05, 0.24, min(zcmV1, zcmV2));
  diffuseColor.rgb *= 1.0 - 0.3 * zcmVeinK;
  totalEmissiveRadiance += vInstEmissive.rgb * zcmVeinK * (zcmVein + 0.08);
} else if (vInstEmissive.a >= 2.5) {
  float zcmBuffStr = clamp(vInstEmissive.a - 3.0, 0.0, 1.5);
  vec3 zcmBuffN = normal * inversesqrt(max(dot(normal, normal), 1e-8));
  vec3 zcmBuffV = (isOrthographic)
    ? vec3(0.0, 0.0, 1.0)
    : vViewPosition * inversesqrt(max(dot(vViewPosition, vViewPosition), 1e-8));
  float zcmBuffOm = max(0.0, 1.0 - clamp(dot(zcmBuffN, zcmBuffV), 0.0, 1.0));
  float zcmBuffRim = zcmBuffOm * zcmBuffOm * sqrt(max(zcmBuffOm, 1e-6));
  float zcmBuffMask = 0.26 + 0.74 * zcmBuffRim;
  totalEmissiveRadiance += vInstEmissive.rgb * (zcmBuffMask * zcmBuffStr);
} else if (vInstEmissive.a > 0.001) {
  vec3 zcmInstEmissive = vInstEmissive.rgb;
#ifdef USE_EMISSIVEMAP
  if (vInstEmissive.a > 1.5) zcmInstEmissive *= emissiveColor.rgb;
#endif
  totalEmissiveRadiance = mix(totalEmissiveRadiance, zcmInstEmissive, min(vInstEmissive.a, 1.0));
} else if (vInstEmissive.a < -0.001) {
  float zcmFadeK = clamp(-vInstEmissive.a, 0.0, 1.0);
  diffuseColor.rgb *= (1.0 - zcmFadeK * 0.72);
  totalEmissiveRadiance *= (1.0 - zcmFadeK);
}
`,ui=`${Fn}
#include <opaque_fragment>`,di=`
#include <skinning_pars_vertex>
attribute vec4 skinIndex;
attribute vec4 skinWeight;
attribute vec4 aAnim;
uniform sampler2D uBoneTex;
uniform vec2 uBoneTexInvSize;

mat4 zcmLoadBone(float boneIdx, float frameIdx) {
  float v = (frameIdx + 0.5) * uBoneTexInvSize.y;
  float bx = boneIdx * 3.0;
  vec4 r0 = texture2D(uBoneTex, vec2((bx + 0.5) * uBoneTexInvSize.x, v));
  vec4 r1 = texture2D(uBoneTex, vec2((bx + 1.5) * uBoneTexInvSize.x, v));
  vec4 r2 = texture2D(uBoneTex, vec2((bx + 2.5) * uBoneTexInvSize.x, v));
  return mat4(
    vec4(r0.x, r1.x, r2.x, 0.0),
    vec4(r0.y, r1.y, r2.y, 0.0),
    vec4(r0.z, r1.z, r2.z, 0.0),
    vec4(r0.w, r1.w, r2.w, 1.0)
  );
}

mat4 zcmBlendBone(float boneIdx, vec3 anim) {
  mat4 mA = zcmLoadBone(boneIdx, anim.x);
  if (anim.z <= 0.001) return mA;
  mat4 mB = zcmLoadBone(boneIdx, anim.y);
  float t = anim.z;
  float sx = mix(length(mA[0].xyz), length(mB[0].xyz), t);
  float sy = mix(length(mA[1].xyz), length(mB[1].xyz), t);
  float sz = mix(length(mA[2].xyz), length(mB[2].xyz), t);
  vec3 c0 = mix(mA[0].xyz, mB[0].xyz, t);
  float l0 = dot(c0, c0);
  if (l0 <= 1e-6) { c0 = mA[0].xyz; l0 = dot(c0, c0); }
  c0 = l0 > 1e-6 ? c0 * inversesqrt(l0) : vec3(1.0, 0.0, 0.0);
  vec3 c1 = mix(mA[1].xyz, mB[1].xyz, t);
  c1 -= c0 * dot(c0, c1);
  float l1 = dot(c1, c1);
  if (l1 <= 1e-6) { c1 = mA[1].xyz - c0 * dot(c0, mA[1].xyz); l1 = dot(c1, c1); }
  c1 = l1 > 1e-6 ? c1 * inversesqrt(l1) : vec3(0.0, 1.0, 0.0);
  vec3 c2 = mix(mA[2].xyz, mB[2].xyz, t);
  vec3 c2o = cross(c0, c1);
  if (dot(c2o, c2) < 0.0) c2o = -c2o;
  vec3 tr = mix(mA[3].xyz, mB[3].xyz, t);
  return mat4(
    vec4(c0 * sx, 0.0),
    vec4(c1 * sy, 0.0),
    vec4(c2o * sz, 0.0),
    vec4(tr, 1.0)
  );
}
`,fi=`
#include <skinbase_vertex>
mat4 zcmSkinMat = mat4(1.0);
if (skinWeight.x + skinWeight.y > 0.001) {
  zcmSkinMat = mat4(0.0);
  if (skinWeight.x > 0.001) zcmSkinMat += zcmBlendBone(skinIndex.x, aAnim.xyz) * skinWeight.x;
  if (skinWeight.y > 0.001) zcmSkinMat += zcmBlendBone(skinIndex.y, aAnim.xyz) * skinWeight.y;
}
`;function pi(i){const t=i.attributes.skinIndex,e=i.attributes.skinWeight,s=i.attributes.position.count;let n=!1;for(let r=0;r<s;r++)if(e.getZ(r)>1e-4||e.getW(r)>1e-4||e.getX(r)+e.getY(r)<=.001){n=!0;break}if(!n)return{geometry:i,clonedWrapper:!1};const o=new Uint16Array(s*4),a=new Float32Array(s*4);for(let r=0;r<s;r++){const l=t.getX(r),h=t.getY(r),g=t.getZ(r),f=t.getW(r),I=e.getX(r),w=e.getY(r),R=e.getZ(r),M=e.getW(r);let k=l,z=I,p=h,d=w;d>z&&(k=h,z=w,p=l,d=I),R>z?(p=k,d=z,k=g,z=R):R>d&&(p=g,d=R),M>z?(p=k,d=z,k=f,z=M):M>d&&(p=f,d=M);const u=z+d;u>1e-6?(z/=u,d/=u):(z=1,d=0);const y=r*4;o[y+0]=k,o[y+1]=p,o[y+2]=0,o[y+3]=0,a[y+0]=z,a[y+1]=d,a[y+2]=0,a[y+3]=0}const c=new Ae;for(const r of Object.keys(i.attributes))r==="skinIndex"||r==="skinWeight"||c.setAttribute(r,i.attributes[r]);return c.setAttribute("skinIndex",new te(o,4)),c.setAttribute("skinWeight",new te(a,4)),i.index&&c.setIndex(i.index),c.boundingBox=i.boundingBox,c.boundingSphere=i.boundingSphere,{geometry:c,clonedWrapper:!0}}function xs(i,t){if(!t.animations||t.animations.length===0)return null;let e=0,s=null;if(t.scene.traverse(A=>{const L=A;L.isMesh&&(e++,L.isSkinnedMesh&&(s=L))}),e!==1||!s)return null;const n=s;if(Array.isArray(n.material)||!n.material?.isMeshStandardMaterial)return null;const o=n.material,a=n.geometry;if(!a.attributes.skinIndex||!a.attributes.skinWeight||!n.skeleton||n.skeleton.bones.length===0||n.skeleton.bones.length>$n)return null;const c=ms(t.scene);let r=null;if(c.traverse(A=>{A.isSkinnedMesh&&(r=A)}),!r)return null;const l=r,h=l.skeleton.bones,g=l.skeleton.boneInverses,f=h.length,I=[],w=new Set;for(let A=0;A<t.animations.length;A++){const L=t.animations[A];!L||w.has(L.name)||(w.add(L.name),I.push(L))}if(I.length===0)return null;const R=[];let M=0;for(let A=0;A<I.length;A++){const L=I[A],_=Math.max(.05,L.duration),D=Math.max(2,Math.min(Yn,Math.ceil(_*Kn-1e-4)+1)),at=(D-1)/_;R.push({clip:L,range:{name:L.name,startFrame:M,frameCount:D,duration:_,fps:at,groundOffsets:new Float32Array(D),strideMeters:1.25,naturalSpeedMps:1.4}}),M+=D}const{geometry:k,clonedWrapper:z}=pi(a),p=k.attributes.position,d=k.attributes.skinIndex,u=k.attributes.skinWeight,y=p.count;let m=null,B=null;for(let A=0;A<f;A++){const L=h[A].name.toLowerCase();!m&&L.includes("foot_l")&&(m=h[A]),!B&&L.includes("foot_r")&&(B=h[A])}const C=M,x=new Float32Array(M*f*12);let S=!0;const b=new Float32Array(f*4),E=[];for(let A=0;A<f;A++)E.push(new yt);const Q=new ds(c),P=new yt,G=new yt,F=new yt,H=new yt,j=new T,ot=()=>{let A=1/0;for(let L=0;L<y;L++){const _=p.getX(L),D=p.getY(L),at=p.getZ(L);let X=0;const K=u.getX(L);if(K>.001){const Z=d.getX(L)*4;X+=K*(b[Z]*_+b[Z+1]*D+b[Z+2]*at+b[Z+3])}const N=u.getY(L);if(N>.001){const Z=d.getY(L)*4;X+=N*(b[Z]*_+b[Z+1]*D+b[Z+2]*at+b[Z+3])}X<A&&(A=X)}return Number.isFinite(A)?A:0};for(let A=0;A<R.length;A++){const{clip:L,range:_}=R[A],D=L.name.toLowerCase(),at=D==="spawn",X=D==="death"||D.startsWith("death_"),K=D==="walk"||D==="run"||D==="walk_limp"||D==="panic",N=nn(L),Z=!!N?.planted;Q.stopAllAction();const dt=Q.clipAction(L);dt.reset(),dt.setLoop(re,1),dt.clampWhenFinished=!0,dt.enabled=!0,dt.play();let Y=1/0,lt=-1/0;for(let J=0;J<_.frameCount;J++){const ht=_.frameCount>1?Math.min(L.duration,J/(_.frameCount-1)*L.duration):0;dt.time=ht,Q.update(0),c.updateMatrixWorld(!0),P.copy(c.matrixWorld).invert(),G.multiplyMatrices(P,l.matrixWorld),F.multiplyMatrices(G,l.bindMatrixInverse),K&&m&&!N&&(m.getWorldPosition(j).applyMatrix4(P),j.z<Y&&(Y=j.z),j.z>lt&&(lt=j.z));for(let st=0;st<f;st++){H.multiplyMatrices(h[st].matrixWorld,g[st]);const U=E[st];U.multiplyMatrices(F,H),U.multiply(l.bindMatrix);const v=U.elements,_t=st*4;if(b[_t+0]=v[1],b[_t+1]=v[5],b[_t+2]=v[9],b[_t+3]=v[13],S){const pe=v[0]*v[0]+v[1]*v[1]+v[2]*v[2],gt=v[4]*v[4]+v[5]*v[5]+v[6]*v[6],Ms=v[8]*v[8]+v[9]*v[9]+v[10]*v[10];if(Math.abs(pe-1)>.04||Math.abs(gt-1)>.04||Math.abs(Ms-1)>.04)S=!1;else{const bs=Math.abs(v[0]*v[4]+v[1]*v[5]+v[2]*v[6]),zs=Math.abs(v[0]*v[8]+v[1]*v[9]+v[2]*v[10]),Ss=Math.abs(v[4]*v[8]+v[5]*v[9]+v[6]*v[10]),ks=v[0]*(v[5]*v[10]-v[6]*v[9])-v[4]*(v[1]*v[10]-v[2]*v[9])+v[8]*(v[1]*v[6]-v[2]*v[5]);(bs>.03||zs>.03||Ss>.03||ks<.94)&&(S=!1)}}}const tt=Z?0:ot();let et=0;Z?et=0:at?tt>.002&&(et=-tt):X?tt>.004?et=-tt:tt<-.025&&(et=-.025-tt):et=-tt,_.groundOffsets[J]=et;const Ct=(_.startFrame+J)*f*12;for(let st=0;st<f;st++){const U=E[st].elements,v=Ct+st*12;x[v+0]=U[0],x[v+1]=U[4],x[v+2]=U[8],x[v+3]=U[12],x[v+4]=U[1],x[v+5]=U[5],x[v+6]=U[9],x[v+7]=U[13]+et,x[v+8]=U[2],x[v+9]=U[6],x[v+10]=U[10],x[v+11]=U[14]}}if(N&&N.strideMeters>0)_.strideMeters=N.strideMeters,_.naturalSpeedMps=N.naturalSpeedMps;else if(K&&m&&Number.isFinite(Y)&&Number.isFinite(lt)){const J=Math.max(0,lt-Y),ht=Math.max(.55,J*2);_.strideMeters=ht,_.naturalSpeedMps=Math.max(.65,ht/_.duration)}else K&&(_.strideMeters=.95,_.naturalSpeedMps=Math.max(.75,.95/_.duration))}Q.stopAllAction(),Q.uncacheRoot(c);const V=A=>Ns.toHalfFloat(Number.isFinite(A)?Math.max(-65e3,Math.min(65e3,A)):0),W=S?"dq":"mat4",q=W==="dq"?f*2:f*3,nt=new Uint16Array(q*C*4);if(W==="dq"){const A=new yt,L=new it,_=new Float32Array(f*4);for(let D=0;D<R.length;D++){const{range:at}=R[D];for(let X=0;X<at.frameCount;X++){const K=at.startFrame+X,N=K*f*12,Z=K*q*4;for(let dt=0;dt<f;dt++){const Y=N+dt*12;A.set(x[Y+0],x[Y+1],x[Y+2],0,x[Y+4],x[Y+5],x[Y+6],0,x[Y+8],x[Y+9],x[Y+10],0,0,0,0,1),L.setFromRotationMatrix(A).normalize();let lt=L.x,J=L.y,ht=L.z,tt=L.w;const et=dt*4;X>0&&lt*_[et]+J*_[et+1]+ht*_[et+2]+tt*_[et+3]<0&&(lt=-lt,J=-J,ht=-ht,tt=-tt),_[et+0]=lt,_[et+1]=J,_[et+2]=ht,_[et+3]=tt;const Ht=x[Y+3],Ct=x[Y+7],st=x[Y+11],U=.5*(Ht*tt+Ct*ht-st*J),v=.5*(Ct*tt+st*lt-Ht*ht),_t=.5*(st*tt+Ht*J-Ct*lt),pe=.5*(-Ht*lt-Ct*J-st*ht),gt=Z+dt*8;nt[gt+0]=V(lt),nt[gt+1]=V(J),nt[gt+2]=V(ht),nt[gt+3]=V(tt),nt[gt+4]=V(U),nt[gt+5]=V(v),nt[gt+6]=V(_t),nt[gt+7]=V(pe)}}}}else for(let A=0;A<M;A++){const L=A*f*12,_=A*q*4;for(let D=0;D<f;D++){const at=L+D*12,X=_+D*12;for(let K=0;K<12;K++)nt[X+K]=V(x[at+K])}}const ct=new qs(nt,q,C,Es,Ds);ct.minFilter=Qe,ct.magFilter=Qe,ct.wrapS=Ge,ct.wrapT=Ge,ct.generateMipmaps=!1,ct.flipY=!1,ct.needsUpdate=!0;const ut=new Map;for(let A=0;A<R.length;A++){const L=R[A].range;ut.set(L.name,L),ut.set(L.name.toLowerCase(),L)}ws.set(i,ut);const Ot=ut.get("Idle")??ut.get("idle")??R[0].range;return{modelKey:i,sourceGeometry:k,sourceMaterial:o,baseEmissive:o.emissive.clone(),baseEmissiveIntensity:o.emissiveIntensity,boneTex:ct,skinMode:W,texWidth:q,texHeight:C,numBones:f,clips:ut,defaultClip:Ot,hasSpawnClip:ut.has("Spawn")||ut.has("spawn"),ownsSourceGeometry:z}}const ws=new Map;function gi(i,t){const e=ws.get(i);if(e)return e;if(!t)return null;const s=xs(i,t);return s?(s.boneTex.dispose(),s.ownsSourceGeometry&&s.sourceGeometry.dispose(),s.clips):null}function vi(i,t,e){const s=i.groundOffsets;if(s.length===0||i.duration<=.001)return 0;const n=e?Math.max(0,Math.min(i.duration,t)):(t%i.duration+i.duration)%i.duration,o=Math.min(s.length-1,Math.max(0,n*i.fps)),a=Math.floor(o),c=Math.min(s.length-1,a+1),r=o-a;return s[a]*(1-r)+s[c]*r}function _i(i,t){const e=i.clips.get(t)??i.clips.get(t.toLowerCase());return e||(t==="Run"||t==="Walk_Limp"||t==="Panic"?i.clips.get("Walk")??i.clips.get("walk")??i.defaultClip:t==="Attack2"||t==="Cast"||t==="Action"?i.clips.get("Attack")??i.clips.get("attack")??i.defaultClip:t==="Reload"?i.clips.get("Idle")??i.clips.get("idle")??i.defaultClip:t==="Death_Fwd"||t==="Death_Side"||t==="Death_Blast"?i.clips.get("Death")??i.clips.get("death")??i.defaultClip:i.defaultClip)}class yi{archetype;parentGroup;capacity;count=0;geometry;lodGeometries=[null,null];lodLevel=0;material;depthMaterial;castShadow;mesh;animData;emissiveData;animAttr;emissiveAttr;constructor(t,e,s=!1,n=jn){this.archetype=t,this.parentGroup=e,this.castShadow=s,this.capacity=Math.max(8,Math.min(ae,n)),this.material=this.createInstancedMaterial(t),this.depthMaterial=this.createDepthMaterial(t),this.geometry=t.sourceGeometry.clone(),this.animData=new Float32Array(this.capacity*4),this.emissiveData=new Float32Array(this.capacity*4),this.animAttr=new se(this.animData,4),this.emissiveAttr=new se(this.emissiveData,4),this.animAttr.setUsage(Bt),this.emissiveAttr.setUsage(Bt),this.geometry.setAttribute("aAnim",this.animAttr),this.geometry.setAttribute("aEmissive",this.emissiveAttr),this.mesh=new Oe(this.geometry,this.material,this.capacity),this.mesh.name=`InstancedBatch_${t.modelKey}`,this.mesh.instanceMatrix.setUsage(Bt),this.mesh.frustumCulled=!1,this.mesh.matrixAutoUpdate=!1,this.mesh.updateMatrix(),this.mesh.customDepthMaterial=this.depthMaterial,this.mesh.castShadow=this.castShadow,this.mesh.receiveShadow=!0,this.mesh.count=0,this.mesh.visible=!1,this.parentGroup.add(this.mesh)}createInstancedMaterial(t){const e=t.sourceMaterial.clone(),s=t.boneTex,n=new He(1/t.texWidth,1/t.texHeight),o=t.skinMode==="dq";return e.customProgramCacheKey=o?Zn:Jn,e.onBeforeCompile=a=>{a.uniforms.uBoneTex={value:s},a.uniforms.uBoneTexInvSize={value:n},a.uniforms.uMoodRimTint=fe,a.vertexShader=a.vertexShader.replace("#include <skinning_pars_vertex>",o?si:ri).replace("#include <skinbase_vertex>",o?ni:ci).replace("#include <skinnormal_vertex>",o?ii:li).replace("#include <skinning_vertex>",o?as:rs),a.fragmentShader=a.fragmentShader.replace("#include <common>",hi).replace("#include <emissivemap_fragment>",mi).replace("#include <opaque_fragment>",ui)},e}createDepthMaterial(t){const e=new Ps({depthPacking:Fs}),s=t.boneTex,n=new He(1/t.texWidth,1/t.texHeight),o=t.skinMode==="dq";return e.customProgramCacheKey=o?ti:ei,e.onBeforeCompile=a=>{a.uniforms.uBoneTex={value:s},a.uniforms.uBoneTexInvSize={value:n},a.vertexShader=a.vertexShader.replace("#include <skinning_pars_vertex>",o?oi:di).replace("#include <skinbase_vertex>",o?ai:fi).replace("#include <skinning_vertex>",o?as:rs)},e}setCastShadow(t){this.castShadow=t,this.mesh.castShadow=t}setLodLevel(t){this.lodLevel=t,this.mesh.geometry=this.pickGeometry()}pickGeometry(){for(let t=this.lodLevel;t>=1;t--){this.lodGeometries[t-1]||(this.lodGeometries[t-1]=this.buildLodGeometry(t));const e=this.lodGeometries[t-1];if(e)return e}return this.geometry}buildLodGeometry(t){const e=this.archetype.lodIndex?.[t-1];if(!e)return null;const s=new Ae;for(const n of Object.keys(this.geometry.attributes))s.setAttribute(n,this.geometry.attributes[n]);return s.setIndex(e),s.boundingBox=this.geometry.boundingBox,s.boundingSphere=this.geometry.boundingSphere,s}growCapacity(t){const e=Math.min(ae,Math.max(this.capacity*2,t+16));if(e<=this.capacity)return;const s=this.mesh,n=this.geometry,o=s.instanceMatrix.array,a=this.animData,c=this.emissiveData;this.capacity=e,this.geometry=this.archetype.sourceGeometry.clone(),this.animData=new Float32Array(this.capacity*4),this.emissiveData=new Float32Array(this.capacity*4),this.animData.set(a.subarray(0,this.count*4)),this.emissiveData.set(c.subarray(0,this.count*4)),this.animAttr=new se(this.animData,4),this.emissiveAttr=new se(this.emissiveData,4),this.animAttr.setUsage(Bt),this.emissiveAttr.setUsage(Bt),this.geometry.setAttribute("aAnim",this.animAttr),this.geometry.setAttribute("aEmissive",this.emissiveAttr);for(const l of this.lodGeometries)l?.dispose();this.lodGeometries=[null,null];const r=new Oe(this.pickGeometry(),this.material,this.capacity);r.name=s.name,r.instanceMatrix.setUsage(Bt),r.instanceMatrix.array.set(o.subarray(0,this.count*16)),r.frustumCulled=!1,r.matrixAutoUpdate=!1,r.updateMatrix(),r.customDepthMaterial=this.depthMaterial,r.castShadow=this.castShadow,r.receiveShadow=!0,r.count=this.count,r.visible=this.count>0,s.removeFromParent(),s.dispose(),n.dispose(),this.mesh=r,this.parentGroup.add(this.mesh)}beginFrame(){this.count=0}pushInstance(t,e,s,n,o,a,c,r,l=0){if(this.count>=this.capacity){if(this.capacity>=ae)return;this.growCapacity(this.count+1)}const h=this.count++;this.mesh.instanceMatrix.array.set(t.elements,h*16);const f=h*4;this.animData[f+0]=e,this.animData[f+1]=s,this.animData[f+2]=n,this.animData[f+3]=l,this.emissiveData[f+0]=o,this.emissiveData[f+1]=a,this.emissiveData[f+2]=c,this.emissiveData[f+3]=r}pushInstanceTRS(t,e,s,n,o,a,c,r,l,h,g,f,I,w,R,M,k,z=0){if(this.count>=this.capacity){if(this.capacity>=ae)return;this.growCapacity(this.count+1)}const p=this.count++,d=this.mesh.instanceMatrix.array,u=p*16;d[u+0]=n*a,d[u+1]=0,d[u+2]=-o*a,d[u+3]=0,l===0&&h===0?(d[u+4]=0,d[u+5]=c,d[u+6]=0):(d[u+4]=(n*l+o*h)*c,d[u+5]=c,d[u+6]=(-o*l+n*h)*c),d[u+7]=0,d[u+8]=o*r,d[u+9]=0,d[u+10]=n*r,d[u+11]=0,d[u+12]=t,d[u+13]=e,d[u+14]=s,d[u+15]=1;const y=p*4;this.animData[y+0]=g,this.animData[y+1]=f,this.animData[y+2]=I,this.animData[y+3]=z,this.emissiveData[y+0]=w,this.emissiveData[y+1]=R,this.emissiveData[y+2]=M,this.emissiveData[y+3]=k}commitFrame(){this.mesh.count=this.count,this.mesh.visible=this.count>0,this.count>0&&(be(this.mesh.instanceMatrix,this.count),be(this.animAttr,this.count),be(this.emissiveAttr,this.count))}getVisibleCount(){return this.count}dispose(){this.mesh.removeFromParent(),this.mesh.dispose();for(const t of this.lodGeometries)t?.dispose();this.geometry.dispose(),this.material.dispose(),this.depthMaterial.dispose()}}class Bi{group=new ce;archetypes=new Map;batches=new Map;castShadow=!1;lodLevel=0;lodPending=!1;constructor(t){this.group.name="InstancedSkinBatchGroup",this.group.matrixAutoUpdate=!1,this.group.updateMatrix(),t.add(this.group)}setMoodRimTint(t,e){Dn(t,e)}getOrBakeArchetype(t,e){const s=this.archetypes.get(t);if(s!==void 0)return s;if(!e)return null;const n=xs(t,e);return this.archetypes.set(t,n),n}getOrCreateBatch(t){let e=this.batches.get(t.modelKey);return e||(e=new yi(t,this.group,this.castShadow),this.batches.set(t.modelKey,e),this.lodLevel>0&&this.applyLod(e)),e}setLodLevel(t){if(!(this.lodLevel===t&&!(t>0&&this.lodPending))){this.lodLevel=t,this.lodPending=!1;for(const e of this.batches.values())this.applyLod(e)}}applyLod(t){const e=t.archetype;if(this.lodLevel>0&&e.lodIndex===void 0)if(Vn()){e.lodIndex=Xn.map(o=>Un(e.sourceGeometry,o.ratio,o.error));const[s,n]=e.lodIndex;s&&n&&n.count>=s.count*.9&&(e.lodIndex[1]=null)}else this.lodPending=!0;t.setLodLevel(this.lodLevel)}setCastShadow(t){if(this.castShadow!==t){this.castShadow=t;for(const e of this.batches.values())e.setCastShadow(t)}}beginFrame(){for(const t of this.batches.values())t.beginFrame()}commitFrame(){for(const t of this.batches.values())t.commitFrame()}getActiveBatchCount(){let t=0;for(const e of this.batches.values())e.getVisibleCount()>0&&t++;return t}clearLevel(){for(const t of this.batches.values())t.beginFrame(),t.commitFrame()}dispose(){for(const t of this.batches.values())t.dispose();this.batches.clear();for(const t of this.archetypes.values())t?.boneTex.dispose(),t?.ownsSourceGeometry&&t.sourceGeometry.dispose();this.archetypes.clear(),this.group.removeFromParent()}}const ze=56;let qt=null;function xi(i){if(!qt){qt=new Map;for(let s=0;s<Se.length;s++){const n=Se[s];qt.set(n.key,n.rarity),n.modelKey&&qt.set(n.modelKey,n.rarity)}qt.set("Mega_Knight","legendary")}const t=qt.get(i);if(t)return t;const e=i.toLowerCase();return e.includes("legendary")?"legendary":e.includes("epic")?"epic":e.includes("rare")||e.includes("gold")?"rare":e.includes("uncommon")||e.includes("silver")?"uncommon":null}const wi=`
  attribute vec4 aSeed;
  uniform float uTime;
  uniform float uBurst;
  uniform float uBurstProgress;
  uniform float uPixelRatio;

  varying float vAlpha;
  varying float vColorMix;

  void main() {
    float phase = aSeed.x;
    float speed = aSeed.y;
    float baseR = aSeed.z;
    vColorMix = aSeed.w;

    // Gentle idle orbital drift around pedestal rim
    float idleCycle = fract(uTime * 0.22 * speed + phase * 0.15915);
    float idleAng = uTime * (0.55 + speed * 0.45) + phase;
    vec3 idlePos = vec3(
      cos(idleAng) * baseR,
      0.08 + idleCycle * 1.95,
      sin(idleAng) * baseR
    );
    float idleFade = smoothstep(0.0, 0.18, idleCycle) * (1.0 - smoothstep(0.76, 1.0, idleCycle));

    // Dramatic upward spiraling fountain of magic/biohazard sparkles during 3D chest opening!
    float bp = max(0.0, uBurstProgress);
    float burstAng = phase * 2.0 + bp * (5.2 + speed * 3.8);
    float burstR = (0.28 + baseR * 0.85) * (0.35 + pow(bp, 0.55) * 1.15);
    float burstY = 0.25 + bp * (2.35 + speed * 0.95) - bp * bp * 0.45;
    vec3 burstPos = vec3(
      cos(burstAng) * burstR,
      max(0.06, burstY),
      sin(burstAng) * burstR
    );
    float burstFade = smoothstep(0.0, 0.12, bp) * (1.0 - smoothstep(0.68, 1.0, bp));

    vec3 pos = mix(idlePos, burstPos, uBurst);
    float twinkle = 0.55 + 0.45 * sin(uTime * (4.2 + speed * 3.0) + phase * 3.7);
    vAlpha = mix(idleFade * 0.48, burstFade * 1.05, uBurst) * twinkle;

    vec4 mvPos = modelViewMatrix * vec4(pos, 1.0);
    gl_Position = projectionMatrix * mvPos;
    float baseSize = mix(28.0, 56.0, uBurst) * (0.7 + 0.5 * speed);
    gl_PointSize = clamp(baseSize * uPixelRatio / max(1.8, -mvPos.z), 3.0, 26.0);
  }
`,Mi=`
  uniform vec3 uColorPrimary;
  uniform vec3 uColorSecondary;

  varying float vAlpha;
  varying float vColorMix;

  void main() {
    vec2 p = gl_PointCoord * 2.0 - 1.0;
    float r = length(p);
    if (r > 1.0) discard;

    // Crisp 4-point star sparkle + soft radial magic halo
    float crossSpark = exp(-abs(p.x) * 7.5) * exp(-abs(p.y) * 2.2) + exp(-abs(p.y) * 7.5) * exp(-abs(p.x) * 2.2);
    float halo = pow(max(0.0, 1.0 - r), 2.3);
    float core = 1.0 - smoothstep(0.0, 0.36, r);

    vec3 col = mix(uColorPrimary, uColorSecondary, vColorMix);
    col = mix(col, vec3(1.0, 0.99, 0.94), clamp(core * 0.78 + crossSpark * 0.35, 0.0, 1.0));

    float alpha = clamp((halo * 0.65 + core * 0.7 + crossSpark * 0.42), 0.0, 1.0) * vAlpha;
    if (alpha < 0.015) discard;
    gl_FragColor = vec4(col, alpha);
  }
`;function bi(){const t=document.createElement("canvas");t.width=512,t.height=512;const e=t.getContext("2d");if(e){const a=e.createRadialGradient(256,256,14,256,256,250);a.addColorStop(0,"#3e465a"),a.addColorStop(.54,"#2e3547"),a.addColorStop(.84,"#202536"),a.addColorStop(1,"#161a27"),e.fillStyle=a,e.fillRect(0,0,512,512);const c=Ce(743084527);for(let l=0;l<1800;l++){const h=c()*512,g=c()*512,f=1.5+c()*3.5;e.fillStyle=l%2===0?"rgba(182, 198, 224, 0.08)":"rgba(16, 20, 32, 0.14)",e.fillRect(h,g,f,f)}e.strokeStyle="rgba(18, 22, 34, 0.55)",e.lineWidth=3;for(let l=0;l<12;l++){const h=l/12*Math.PI*2;e.beginPath(),e.moveTo(256+Math.cos(h)*112,256+Math.sin(h)*112),e.lineTo(256+Math.cos(h)*246,256+Math.sin(h)*246),e.stroke(),e.strokeStyle="rgba(186, 204, 232, 0.16)",e.lineWidth=1.5,e.beginPath(),e.moveTo(256+Math.cos(h+.014)*114,256+Math.sin(h+.014)*114),e.lineTo(256+Math.cos(h+.014)*244,256+Math.sin(h+.014)*244),e.stroke(),e.strokeStyle="rgba(18, 22, 34, 0.55)",e.lineWidth=3}const r=[[112,"rgba(18, 22, 34, 0.60)",4],[116,"rgba(195, 212, 238, 0.22)",2],[192,"rgba(18, 22, 34, 0.45)",3],[196,"rgba(195, 212, 238, 0.18)",1.5],[234,"rgba(18, 22, 34, 0.65)",5],[228,"rgba(205, 220, 245, 0.26)",2]];for(const[l,h,g]of r)e.strokeStyle=h,e.lineWidth=g,e.beginPath(),e.arc(256,256,l,0,Math.PI*2),e.stroke()}const s=new Le(t);return s.colorSpace=Re,s.anisotropy=4,s.needsUpdate=!0,s}function zi(){const t=document.createElement("canvas");t.width=128,t.height=128;const e=t.getContext("2d");if(e){const n=e.createRadialGradient(64,64,8,64,64,60);n.addColorStop(0,"rgba(8, 10, 18, 0.68)"),n.addColorStop(.48,"rgba(10, 12, 22, 0.40)"),n.addColorStop(.78,"rgba(12, 14, 24, 0.12)"),n.addColorStop(1,"rgba(12, 14, 24, 0.0)"),e.fillStyle=n,e.fillRect(0,0,128,128)}const s=new Le(t);return s.needsUpdate=!0,s}function Si(){const t=document.createElement("canvas");t.width=128,t.height=128;const e=t.getContext("2d");if(e){e.clearRect(0,0,128,128);const n=e.createRadialGradient(64,64,34,64,64,63);n.addColorStop(0,"rgba(255,255,255,0.0)"),n.addColorStop(.45,"rgba(255,255,255,0.28)"),n.addColorStop(.68,"rgba(255,255,255,0.92)"),n.addColorStop(.86,"rgba(255,255,255,0.34)"),n.addColorStop(1,"rgba(255,255,255,0.0)"),e.fillStyle=n,e.fillRect(0,0,128,128)}const s=new Le(t);return s.colorSpace=Re,s.needsUpdate=!0,s}class ki{sharedRegistry;ownsRegistry;renderer=null;canvas=null;scene=null;camera=null;pivot=null;envTarget=null;keyLight=null;contextLost=!1;cleanupContextListeners=null;currentRoot=null;currentIsFallback=!1;currentMixer=null;currentActions=new Map;currentMaterials=[];currentModelKey="";currentAction=null;currentClipName="Idle";currentClipMetrics=null;currentScale=1;returnToIdleTimer=0;pedestalRing=null;pedestalRimTorusMat=null;reflectionDiscMat=null;primaryRimLight=null;underGlowLight=null;sparkleMat=null;burstGlow=null;burstRing=null;burstLight=null;chestBurstTimer=0;clipPulseTimer=0;studioGeometries=[];studioMaterials=[];studioTextures=[];autoRotate=!0;yaw=.45;elapsed=0;rafId=null;lastTimeMs=0;loadSeq=0;framedScaledH=1.78;framedIsChest=!1;constructor(t){t?(this.sharedRegistry=t,this.ownsRegistry=!1):(this.sharedRegistry=new Hn,this.ownsRegistry=!0)}attach(t){if(this.renderer&&this.canvas===t&&!this.contextLost){const N=Math.max(120,t.clientWidth||t.width||320),Z=Math.max(120,t.clientHeight||t.height||320);this.resize(N,Z),this.startLoop();return}this.detach(),this.canvas=t,this.contextLost=!1;const e=Math.max(120,t.clientWidth||t.width||320),s=Math.max(120,t.clientHeight||t.height||320),n=new Qs({canvas:t,antialias:!0,alpha:!0,powerPreference:"high-performance"});n.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),n.setSize(e,s,!1),n.toneMapping=Gs,n.toneMappingExposure=.96,n.outputColorSpace=Re,n.shadowMap.enabled=!0,n.shadowMap.type=Os;const o=new ls;try{this.envTarget=Te(n,"studio"),o.environment=this.envTarget.texture,o.environmentIntensity=.56}catch{this.envTarget=null}const a=new Hs(36,e/s,.1,50);a.position.set(0,1.85,4.4),a.lookAt(0,.95,0);const c=new cs(13164287,1843248,.52),r=new Jt(16774368,1.85);r.position.set(3.2,5.8,4.1),r.castShadow=!0,r.shadow.mapSize.set(1024,1024),r.shadow.camera.left=-2.2,r.shadow.camera.right=2.2,r.shadow.camera.top=2.6,r.shadow.camera.bottom=-1.6,r.shadow.camera.near=1,r.shadow.camera.far=16,r.shadow.bias=-4e-4,r.shadow.normalBias=.024,r.shadow.radius=2.6;const l=new Jt(4581631,1.15);l.position.set(-4.2,3.2,-3.5);const h=new Jt(16745533,.78);h.position.set(4,2.2,-3.8);const g=new Ve(3729663,.85,5,1.9);g.position.set(0,.25,.35),o.add(c,r,l,h,g),this.keyLight=r,this.primaryRimLight=l,this.underGlowLight=g;const f=bi(),I=zi(),w=Si();this.studioTextures=[f,I,w];const R=new Et(1.36,1.54,.16,36),M=new xt({color:1712174,roughness:.78,metalness:.16}),k=new O(R,M);k.position.y=-.22,k.receiveShadow=!0;const z=new Et(1.24,1.38,.1,16),p=new xt({color:2436159,roughness:.72,metalness:.14,flatShading:!0}),d=new O(z,p);d.position.y=-.1,d.receiveShadow=!0;const u=new Et(1.16,1.24,.08,36),y=new xt({map:f,roughness:.56,metalness:.14}),m=new O(u,y);m.position.y=-.04,m.receiveShadow=!0;const B=new Ue(1.21,.032,10,48);B.rotateX(Math.PI/2);const C=new xt({color:4542568,roughness:.34,metalness:.75}),x=new O(B,C);x.position.y=-.006;const S=new Ue(1.13,.024,12,48);S.rotateX(Math.PI/2);const b=new xt({color:3729663,emissive:3729663,emissiveIntensity:1.05,roughness:.24,metalness:.3}),E=new O(S,b);E.position.y=.008,this.pedestalRimTorusMat=b;const Q=new Vs(2.75,2.75);Q.rotateX(-Math.PI/2);const P=new Vt({map:w,color:3729663,transparent:!0,opacity:.44,depthWrite:!1,blending:Ut});this.pedestalRing=new O(Q,P),this.pedestalRing.position.y=.014;const G=new Ke(.96,32);G.rotateX(-Math.PI/2);const F=new Vt({map:I,transparent:!0,depthWrite:!1}),H=new O(G,F);H.position.y=.005;const j=new Ke(1.06,32);j.rotateX(-Math.PI/2);const ot=new Vt({map:w,color:3729663,transparent:!0,opacity:.11,depthWrite:!1,blending:Ut}),V=new O(j,ot);V.position.y=.008,this.reflectionDiscMat=ot,o.add(k,d,m,x,E,this.pedestalRing,H,V);const W=new Float32Array(ze*3),q=new Float32Array(ze*4),nt=Ce(2447680813);for(let N=0;N<ze;N++)W[N*3+0]=0,W[N*3+1]=0,W[N*3+2]=0,q[N*4+0]=nt()*Math.PI*2,q[N*4+1]=.65+nt()*.85,q[N*4+2]=.72+nt()*.62,q[N*4+3]=nt();const ct=new Ae;ct.setAttribute("position",new te(W,3)),ct.setAttribute("aSeed",new te(q,4));const ut=new hs({uniforms:{uTime:{value:0},uBurst:{value:0},uBurstProgress:{value:0},uPixelRatio:{value:n.getPixelRatio()},uColorPrimary:{value:new It(3729663)},uColorSecondary:{value:new It(7143250)}},vertexShader:wi,fragmentShader:Mi,transparent:!0,depthWrite:!1,blending:Ut,toneMapped:!1}),Ot=new Us(ct,ut);Ot.frustumCulled=!1,Ot.renderOrder=4,this.sparkleMat=ut,o.add(Ot);const A=new us(.55,2),L=new Vt({color:16763972,transparent:!0,opacity:0,depthWrite:!1,blending:Ut});this.burstGlow=new O(A,L),this.burstGlow.position.set(0,.78,0),this.burstGlow.visible=!1;const _=new Ks(.55,.85,36);_.rotateX(-Math.PI/2);const D=new Vt({color:16766794,transparent:!0,opacity:0,depthWrite:!1,blending:Ut,side:Ys});this.burstRing=new O(_,D),this.burstRing.position.set(0,.08,0),this.burstRing.visible=!1,this.burstLight=new Ve(16766784,0,12),this.burstLight.position.set(0,1.2,.4),o.add(this.burstGlow,this.burstRing,this.burstLight),this.studioGeometries=[R,z,u,B,S,Q,G,j,ct,A,_],this.studioMaterials=[M,p,y,C,b,P,F,ot,ut,L,D];const at=new ce;o.add(at),this.renderer=n,this.scene=o,this.camera=a,this.pivot=at;const X=N=>{N.preventDefault(),this.contextLost=!0,this.rafId!==null&&(cancelAnimationFrame(this.rafId),this.rafId=null)},K=()=>{if(this.contextLost=!1,!(!this.renderer||!this.scene)){try{this.envTarget?.dispose(),this.envTarget=Te(this.renderer,"studio"),this.scene.environment=this.envTarget.texture,this.scene.environmentIntensity=.56}catch{this.envTarget=null}this.lastTimeMs=performance.now(),this.startLoop()}};t.addEventListener("webglcontextlost",X,!1),t.addEventListener("webglcontextrestored",K,!1),this.cleanupContextListeners=()=>{t.removeEventListener("webglcontextlost",X,!1),t.removeEventListener("webglcontextrestored",K,!1)},this.lastTimeMs=performance.now(),this.startLoop()}async showModel(t,e){if(!this.pivot||!this.camera)return;const s=++this.loadSeq;if(this.currentModelKey=t,this.autoRotate=e?.autoRotate??!0,this.chestBurstTimer=0,this.returnToIdleTimer=0,await this.sharedRegistry.ensureLoaded(t),s!==this.loadSeq||!this.pivot||!this.camera)return;this.clearCurrentModel();const n=this.sharedRegistry.cloneAnimated(t),o=n.root;o.traverse(y=>{const m=y;m.isMesh&&(m.castShadow=!0,m.receiveShadow=!0)}),o.updateMatrixWorld(!0);const a=new Ye().setFromObject(o),c=new T,r=new T;a.getSize(c),a.getCenter(r);const l=t.includes("chest"),h=Math.max(.5,c.x,c.y,c.z),g=l?1.14:1.78,f=g/h;this.currentScale=f,o.scale.setScalar(f),o.position.set(-r.x*f,-a.min.y*f,-r.z*f),this.pivot.add(o),this.currentRoot=o,this.currentIsFallback=n.isFallback,this.currentMaterials=n.materials,this.currentClipMetrics=l?null:gi(t,this.sharedRegistry.getCachedGltf(t));const I=new ds(o);this.currentMixer=I,this.currentActions.clear();for(const y of n.clips){const m=I.clipAction(y);this.currentActions.set(y.name,m),this.currentActions.set(y.name.toLowerCase(),m)}const w=e?.playClip??"Idle";this.playClip(w);const R=e?.rarity??xi(t);let M,k,z;R==="legendary"?(M=16766720,k=16774056,z=16769140):R==="epic"?(M=12616956,k=16020150,z=14199039):R==="rare"?(M=3718648,k=9684477,z=6333946):R==="uncommon"?(M=4906624,k=10741301,z=7268279):l?(M=16096779,k=7208788,z=16765044):(M=3729663,k=7143250,z=4581631),this.pedestalRing&&this.pedestalRing.material.color.setHex(M),this.pedestalRimTorusMat&&(this.pedestalRimTorusMat.color.setHex(M),this.pedestalRimTorusMat.emissive.setHex(M)),this.reflectionDiscMat&&this.reflectionDiscMat.color.setHex(M),this.underGlowLight&&this.underGlowLight.color.setHex(M),this.primaryRimLight&&this.primaryRimLight.color.setHex(z),this.sparkleMat&&(this.sparkleMat.uniforms.uColorPrimary.value.setHex(M),this.sparkleMat.uniforms.uColorSecondary.value.setHex(k)),o.updateMatrixWorld(!0);const p=new Ye().setFromObject(o),d=Math.max(.5,c.y*f),u=Number.isFinite(p.max.y)?p.max.y:d;this.framedScaledH=Math.max(d,Math.min(g*1.35,u)),this.framedIsChest=l,this.applyCameraFraming()}applyCameraFraming(){if(!this.camera)return;const t=this.framedScaledH,e=this.camera.aspect<.95?.95/Math.max(.65,this.camera.aspect):1;if(this.framedIsChest){const s=Math.max(4.45,t*3.65)*e,n=t*.96+.58;this.camera.position.set(0,n,s),this.camera.lookAt(0,t*.72,0)}else{const s=Math.max(4.35,t*2.38)*e,n=t*.62+.35;this.camera.position.set(0,n,s),this.camera.lookAt(0,t*.48,0)}}playClip(t){if(!this.currentMixer||this.currentActions.size===0){this.currentClipName=t;return}const e=t.toLowerCase();let s=this.currentActions.get(t)??this.currentActions.get(e);if(!s&&e==="cast"&&(s=this.currentActions.get("Attack")??this.currentActions.get("attack")),!s&&e==="attack"&&(s=this.currentActions.get("Action")??this.currentActions.get("action")),s||(s=this.currentActions.get("Idle")??this.currentActions.values().next().value),!s)return;const n=this.currentAction,o=e==="death",a=e==="attack"||e==="cast"||e==="hit"||e==="spawn",c=Math.max(.45,s.getClip().duration||.9);s.enabled=!0,s.reset(),o?(s.setLoop(re,1),s.clampWhenFinished=!0,this.returnToIdleTimer=c+1.5):a?(s.setLoop($e,1/0),s.clampWhenFinished=!1,this.returnToIdleTimer=Math.max(2,Math.min(2.8,c*2.1))):(s.setLoop($e,1/0),s.clampWhenFinished=!1,this.returnToIdleTimer=0),n&&n!==s&&s.crossFadeFrom(n,.14,!1),s.play(),a?(this.currentMixer.update(Math.min(.22,c*.28)),this.clipPulseTimer=.45):n||this.currentMixer.update(.016),this.currentAction=s,this.currentClipName=t,this.applyPreviewGrounding()}applyPreviewGrounding(){if(!this.currentRoot||!this.currentClipMetrics||!this.currentAction)return;const t=this.currentAction.getClip().name,e=this.currentClipMetrics.get(t)??this.currentClipMetrics.get(t.toLowerCase())??this.currentClipMetrics.get("Idle")??this.currentClipMetrics.get("idle");if(!e)return;const s=this.currentAction.loop===re,n=vi(e,this.currentAction.time,s);this.currentRoot.position.y=n*this.currentScale}getCurrentClip(){return this.currentClipName}getCurrentModelKey(){return this.currentModelKey}triggerChestOpen(){this.chestBurstTimer=1.35,this.returnToIdleTimer=0;const t=this.currentActions.get("Action")??this.currentActions.get("action")??this.currentActions.get("Open");t&&(this.currentMixer?.stopAllAction(),t.reset(),t.setLoop(re,1),t.clampWhenFinished=!0,t.play(),this.currentAction=t),this.burstGlow&&(this.burstGlow.visible=!0),this.burstRing&&(this.burstRing.visible=!0)}rotateBy(t){this.yaw+=t}resize(t,e){if(!this.renderer||!this.camera)return;const s=Math.max(64,t),n=Math.max(64,e);this.camera.aspect=s/n,this.camera.updateProjectionMatrix(),this.renderer.setSize(s,n,!1),this.sparkleMat&&(this.sparkleMat.uniforms.uPixelRatio.value=this.renderer.getPixelRatio()),this.currentRoot&&this.applyCameraFraming()}startLoop(){if(this.rafId!==null)return;const t=e=>{this.rafId=requestAnimationFrame(t);const s=Math.min(.05,Math.max(.001,(e-this.lastTimeMs)/1e3));this.lastTimeMs=e,this.renderFrame(s)};this.rafId=requestAnimationFrame(t)}renderFrame(t){if(this.contextLost||!this.renderer||!this.scene||!this.camera||!this.pivot)return;this.elapsed+=t,this.autoRotate&&(this.yaw+=t*.58),this.pivot.rotation.y=this.yaw,this.currentMixer&&(this.currentMixer.update(t),this.applyPreviewGrounding()),this.returnToIdleTimer>0&&(this.returnToIdleTimer-=t,this.returnToIdleTimer<=0&&(this.returnToIdleTimer=0,this.playClip("Idle")));let e=0;if(this.pedestalRing)if(this.clipPulseTimer>0){this.clipPulseTimer=Math.max(0,this.clipPulseTimer-t),e=Math.sin(this.clipPulseTimer/.45*Math.PI);const s=1+e*.12;this.pedestalRing.scale.set(s,1,s)}else{const s=1+Math.sin(this.elapsed*2.4)*.025;this.pedestalRing.scale.set(s,1,s)}if(this.pedestalRimTorusMat&&(this.pedestalRimTorusMat.emissiveIntensity=1.02+Math.sin(this.elapsed*2.8)*.18+e*.62),this.underGlowLight&&(this.underGlowLight.intensity=.82+Math.sin(this.elapsed*2.8)*.14+e*.75),this.chestBurstTimer>0){this.chestBurstTimer=Math.max(0,this.chestBurstTimer-t);const s=1-this.chestBurstTimer/1.35,n=s<.24?1+Math.sin(s/.24*Math.PI)*.2:1;this.pivot.scale.set(n,1/Math.sqrt(n),n);const o=s<.18?s/.18:Math.max(0,1-(s-.18)/.82);if(this.burstGlow&&this.burstLight){const a=.45+s*2.05;this.burstGlow.scale.setScalar(a),this.burstGlow.rotation.y+=t*3.5,this.burstGlow.material.opacity=o*.38,this.burstGlow.visible=o>.01,this.burstLight.intensity=o*6}if(this.burstRing){const a=Math.max(0,1-s*1.25),c=.62+s*2.45;this.burstRing.scale.set(c,1,c),this.burstRing.material.opacity=a*.52,this.burstRing.visible=a>.01}this.sparkleMat&&(this.sparkleMat.uniforms.uTime.value=this.elapsed,this.sparkleMat.uniforms.uBurst.value=Math.min(1,o*1.6),this.sparkleMat.uniforms.uBurstProgress.value=s)}else this.pivot.scale.set(1,1,1),this.burstGlow&&(this.burstGlow.visible=!1),this.burstRing&&(this.burstRing.visible=!1),this.burstLight&&(this.burstLight.intensity=0),this.sparkleMat&&(this.sparkleMat.uniforms.uTime.value=this.elapsed,this.sparkleMat.uniforms.uBurst.value=0,this.sparkleMat.uniforms.uBurstProgress.value=0);this.renderer.render(this.scene,this.camera)}clearCurrentModel(){this.currentMixer&&this.currentRoot&&(this.currentMixer.stopAllAction(),this.currentMixer.uncacheRoot(this.currentRoot)),this.currentRoot&&(this.currentRoot.removeFromParent(),this.currentIsFallback&&this.currentRoot.traverse(t=>{const e=t;e.isMesh&&e.geometry?.dispose()}),this.currentRoot=null),this.currentIsFallback=!1;for(const t of this.currentMaterials)t.dispose();this.currentMaterials=[],this.currentMixer=null,this.currentAction=null,this.currentClipMetrics=null,this.currentScale=1,this.currentActions.clear()}detach(){this.loadSeq++,this.returnToIdleTimer=0,this.rafId!==null&&(cancelAnimationFrame(this.rafId),this.rafId=null),this.cleanupContextListeners&&(this.cleanupContextListeners(),this.cleanupContextListeners=null),this.clearCurrentModel(),this.keyLight?.shadow.map&&(this.keyLight.shadow.map.dispose(),this.keyLight.shadow.map=null),this.keyLight=null;for(const t of this.studioGeometries)t.dispose();this.studioGeometries=[];for(const t of this.studioMaterials)t.dispose();this.studioMaterials=[];for(const t of this.studioTextures)t.dispose();if(this.studioTextures=[],this.envTarget&&(this.scene&&this.scene.environment===this.envTarget.texture&&(this.scene.environment=null),this.envTarget.dispose(),this.envTarget=null),this.scene&&(this.scene.clear(),this.scene=null),this.renderer){try{this.renderer.forceContextLoss()}catch{}this.renderer.dispose(),this.renderer=null}this.canvas=null,this.currentModelKey="",this.contextLost=!1,this.camera=null,this.pivot=null,this.pedestalRing=null,this.pedestalRimTorusMat=null,this.reflectionDiscMat=null,this.primaryRimLight=null,this.underGlowLight=null,this.sparkleMat=null,this.burstGlow=null,this.burstRing=null,this.burstLight=null}dispose(){this.detach(),this.ownsRegistry&&this.sharedRegistry.dispose()}}const Wi=Object.freeze(Object.defineProperty({__proto__:null,PreviewRenderer:ki},Symbol.toStringTag,{value:"Module"}));export{Bi as I,Li as L,Hn as M,Wi as P,Ce as a,Dn as b,Te as c,Ci as d,Ri as e,gi as g,be as m,_i as r,vi as s};
