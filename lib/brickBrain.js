import * as THREE from 'three';
import {RoundedBoxGeometry} from 'three/addons/geometries/RoundedBoxGeometry.js';
import {RoomEnvironment} from 'three/addons/environments/RoomEnvironment.js';

export function brickBrain(canvas,section,steps){
const still=matchMedia('(prefers-reduced-motion:reduce)').matches;
const rnd=i=>{const v=Math.sin(i*127.1+311.7)*43758.5453;return v-Math.floor(v)};
const ease=t=>{t=Math.min(1,Math.max(0,t));return t*t*(3-2*t)};
// brain: side profile, nose toward +x
const P=s=>s.split(' ').map(p=>p.split(',').map(Number));
const CER=P('-14,0 -14.6,3.4 -12.4,7 -8.4,9.8 -2.5,11.2 4,10.8 9.6,8.8 13.4,5.6 14.8,2 14.2,-.8 11.6,-2.4 8,-2.6 6.6,-3 8.8,-4.4 9,-6.4 6.4,-8 1.5,-8.2 -3,-6.6 -6,-4.2 -10.5,-3.4 -13,-2');
const CBL=P('-12.2,-3.6 -8,-3.4 -4.6,-5 -3.8,-7.2 -5.6,-9.4 -9,-10.2 -12,-8.6 -13.2,-5.8');
const STEM=P('-1.6,-6 -3,-8 -3.9,-9.2');
const SYL=P('9,-2.9 5,-2.2 1,-.8 -3,.9 -5.6,2.6');
const SULCI=['-.6,11.4 -1.4,9 .4,7 -.2,5 1.8,3 2,1.2','4.6,11 4,8.6 5.6,6.8 5,4.8 6.4,3 6,1','14,3 11,3.6 9.4,2.2 7,2.6 5.6,1.4','11.6,7.4 9.4,6.4 8.8,4.6','8,-5.2 4.6,-5 2,-4.2 -1,-3.6 -4,-2 -6.4,-1.6','-5,11 -5.6,8.4 -4,6.6 -5,4.6 -7,4','-9,9.6 -8.6,7 -10.4,5.4 -10,3 -11.6,1.6','-13.8,4.4 -12,3.6 -11.6,1.6','-6,-3.6 -8,-1.2 -10.6,-.6'].map(P);
const line=(x,y,p,closed)=>{let d=1e9;for(let i=0;i<p.length-(closed?0:1);i++){const a=p[i],b=p[(i+1)%p.length],dx=b[0]-a[0],dy=b[1]-a[1],t=Math.max(0,Math.min(1,((x-a[0])*dx+(y-a[1])*dy)/(dx*dx+dy*dy)));d=Math.min(d,Math.hypot(x-a[0]-t*dx,y-a[1]-t*dy))}return d};
const poly=(x,y,p)=>{let c=false;for(let i=0,j=p.length-1;i<p.length;j=i++)if((p[i][1]>y)!==(p[j][1]>y)&&x<(p[j][0]-p[i][0])*(y-p[i][1])/(p[j][1]-p[i][1])+p[i][0])c=!c;return c};
const puff=(d,R)=>Math.sqrt(1-(1-Math.min(1,d/R))**2);
const hs=(x,y,z)=>{const v=Math.sin(x*127.1+y*311.7+z*74.7)*43758.5453;return v-Math.floor(v)};
const vn=(x,y,z)=>{const X=Math.floor(x),Y=Math.floor(y),Z=Math.floor(z),f=t=>t*t*(3-2*t),u=f(x-X),v=f(y-Y),w=f(z-Z),L=(a,b,t)=>a+(b-a)*t,at=(j,k)=>L(hs(X,Y+j,Z+k),hs(X+1,Y+j,Z+k),u);return L(L(at(0,0),at(1,0),v),L(at(0,1),at(1,1),v),w)};
const H=.8,vox=[];
const inside=(x,y,z)=>{const a=Math.abs(z);
  if(poly(x,y,CER)&&a<=.8+7.8*puff(line(x,y,CER,true),7.5)&&!(a<.7&&y>1))return 1;
  if(poly(x,y,CBL)&&a<=.6+5.6*puff(line(x,y,CBL,true),3.6))return 2;
  return Math.hypot(line(x,y,STEM),a)<=1.55?3:0};
for(let j=-16;j<=15;j++)for(let x=-15;x<=15;x++)for(let k=-9;k<9;k++){
  const y=j*H,z=k+.5,t=inside(x,y,z);if(!t)continue;
  const near=n=>[[n,0,0],[-n,0,0],[0,n*H,0],[0,-n*H,0],[0,0,n],[0,0,-n]].some(d=>!inside(x+d[0],y+d[1],z+d[2]));
  const open=near(1);if(!open&&!near(2))continue;
  let groove=false;
  if(t===1){const w=vn(x*.22,y*.22,z*.22)*2.4;groove=Math.abs(vn(x*.3+w,y*.36+w,z*.24)-.5)<.045||line(x,y,SYL)<.7||SULCI.some(p=>line(x,y,p)<.55)}
  if(t===2)groove=((j%2)+2)%2===0;
  if(t===1&&groove&&open)continue;
  let part=3; // 0 Brain, 1 Chat, 2 Anywhere, 3 It develops itself
  if(t===1){const syl=-.42*(x-9)-2.9,cs=1.2-.24*(y-3)+Math.sin(y*.9)*.8,occ=-8.4+.12*y+Math.sin(y*.8)*.7;part=(x>-7&&y<Math.min(syl,2.2))?2:x>cs?0:x>occ?1:3}
  vox.push({x,y,z,j,part,groove:groove||(t===1&&!open)});
}
const taken=new Set(vox.map(b=>[b.x,b.j,b.z]+''));
const COLORS=['#8E8E98','#17171B','#5E5E68','#303037'],C=new THREE.Color();
vox.forEach((b,i)=>{C.set(COLORS[b.part]);if(b.groove)C.multiplyScalar(b.part===0?.66:.55);else if(rnd(i)<.18)C.multiplyScalar(b.part===0?1.12:1.18);else if(rnd(i+9)<.12)C.multiplyScalar(.86);
  b.color=C.clone();b.stud=!taken.has([b.x,b.j+1,b.z]+'');b.delay=(b.y+13)*.075+rnd(i)*.5});
// renderer and lights
const r=new THREE.WebGLRenderer({canvas,antialias:true,alpha:true});
r.setPixelRatio(Math.min(devicePixelRatio,2));r.shadowMap.enabled=true;r.shadowMap.type=THREE.PCFSoftShadowMap;
const scene=new THREE.Scene(),camera=new THREE.PerspectiveCamera(26,1,1,600);
scene.environment=new THREE.PMREMGenerator(r).fromScene(new RoomEnvironment(),.04).texture;scene.environmentIntensity=.55;
const sun=new THREE.DirectionalLight(0xffffff,2.1);sun.position.set(18,34,22);sun.castShadow=true;sun.shadow.mapSize.set(2048,2048);
Object.assign(sun.shadow.camera,{left:-32,right:32,top:32,bottom:-32,far:120});sun.shadow.bias=-.0004;sun.shadow.normalBias=.03;
scene.add(sun,new THREE.HemisphereLight(0xffffff,0xd8d4e8,.45));
const floor=new THREE.Mesh(new THREE.PlaneGeometry(200,200),new THREE.ShadowMaterial({opacity:0}));floor.rotation.x=-Math.PI/2;floor.position.y=-15;floor.receiveShadow=true;scene.add(floor);
// instanced bricks and studs, one group per part
const cube=new RoundedBoxGeometry(.975,.78,.975,2,.055);
const stud=new THREE.LatheGeometry([[0,0],[.3,0],[.3,.17],[.27,.21],[0,.21]].map(a=>new THREE.Vector2(...a)),20);
const brain=new THREE.Group(),M=new THREE.Matrix4();scene.add(brain);
const parts=[0,1,2,3].map(n=>{const g=new THREE.Group(),mat=new THREE.MeshPhysicalMaterial({roughness:.32,clearcoat:.6,clearcoatRoughness:.25});
  const make=(geo,items,dy)=>{const m=new THREE.InstancedMesh(geo,mat,items.length);m.castShadow=m.receiveShadow=true;m.frustumCulled=false;items.forEach((b,i)=>m.setColorAt(i,b.color));g.add(m);return{m,items,dy}};
  const own=vox.filter(b=>b.part===n);g.userData={mat,dim:0,pop:0,sets:[make(cube,own,0),make(stud,own.filter(b=>b.stud),.38)]};brain.add(g);return g});
const drop=s=>parts.forEach(g=>g.userData.sets.forEach(({m,items,dy})=>{items.forEach((b,i)=>{const p=Math.min(1,Math.max(0,(s-b.delay)/.7));m.setMatrixAt(i,p?M.makeTranslation(b.x,b.y+dy+(1-p)**3*14,b.z):M.makeScale(0,0,0))});m.instanceMatrix.needsUpdate=true}));
const DIR=[[7,1,0],[-1,7,0],[2.5,-5,4],[-7.5,-.5,0]].map(a=>new THREE.Vector3(...a));
let by=0,mx=0,my=0,t0,yaw=0,raf;
const place=()=>{r.setSize(canvas.clientWidth,canvas.clientHeight,false);camera.aspect=canvas.clientWidth/canvas.clientHeight;camera.updateProjectionMatrix()};
const move=e=>{mx=e.clientX/innerWidth-.5;my=e.clientY/innerHeight-.5};
addEventListener('resize',place);addEventListener('pointermove',move);place();
function frame(ms){
  raf=requestAnimationFrame(frame);
  const rc=section.getBoundingClientRect(),p=Math.min(1,Math.max(0,-rc.top/(rc.height-innerHeight)));
  if(rc.bottom<0||(t0===undefined&&rc.top>innerHeight*.6))return;
  t0??=ms;const s=still?99:(ms-t0)/1000;
  if(s<6)drop(s);
  const open=ease((p-.04)/.14),idx=p<.2?-1:Math.min(3,Math.floor((p-.2)/.2)),narrow=camera.aspect<.9;
  parts.forEach((g,i)=>{const u=g.userData,on=idx===i;
    u.pop+=((on?1:0)-u.pop)*.08;u.dim+=((idx>=0&&!on?1:0)-u.dim)*.1;
    g.position.copy(DIR[i]).multiplyScalar(open*.55+u.pop*.45);g.scale.setScalar((1+u.pop*.08)*(1-u.dim*.22));
    const k=u.dim;u.mat.color.setScalar(1-k*.6);u.mat.emissive.setScalar(k*.74);u.mat.envMapIntensity=1-k*.6});
  steps.forEach((el,i)=>el.style.opacity=i===idx?1:0);
  yaw+=((idx===3?.4:idx===0?-.42:idx>0?-.1:-.2)+mx*.35+(idx<0?Math.sin(s*.35)*.12:0)-yaw)*.06;brain.rotation.y=yaw;
  const dist=(narrow?78/Math.max(camera.aspect,.42)*.8:80)+14*open;
  brain.position.x+=((narrow||idx<0?0:8)-brain.position.x)*.06;by+=((narrow&&idx>=0?5:0)-by)*.06;
  brain.position.y=by;
  floor.material.opacity=.14;
  camera.position.set(0,10-my*5,dist);camera.lookAt(0,0,0);
  r.render(scene,camera);
}
raf=requestAnimationFrame(frame);
return()=>{cancelAnimationFrame(raf);removeEventListener('resize',place);removeEventListener('pointermove',move);r.dispose()};
}
