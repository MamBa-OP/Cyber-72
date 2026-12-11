/* Live neighbourhood conversation. No second renderer or simulation loop. */
window.C72StreetConversation={create(api){
  const T=THREE,S=C72Streets,look=new T.Vector3(),eye=new T.Vector3(),rotation=new T.Quaternion(),framing=new T.PerspectiveCamera();
  const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
  let person=null,saved=null,face=null,opening=0;const occluders=new Set();
  function clearFace(){if(!face)return;face.mesh.geometry=face.original;face.mesh.updateMorphTargets();face.geometry.dispose();face=null;}
  function attachFace(){
    const mesh=person?.kit?.root.children[0];if(!mesh?.isSkinnedMesh)return;
    if(face?.mesh===mesh&&mesh.geometry===face.geometry)return;clearFace();
    const original=mesh.geometry,geometry=original.clone(),p=geometry.attributes.position,j=geometry.attributes.skinIndex,f=geometry.attributes.faceCoord;
    if(!f){geometry.dispose();return;}
    const mouth=new Float32Array(p.count*3),blink=new Float32Array(p.count*3),clamp=T.MathUtils.clamp;
    for(let i=0;i<p.count;i++){
      if(j.getX(i)!==3)continue;const x=p.getX(i),y=p.getY(i)-1.443,z=p.getZ(i);
      if(z>.07&&f.getZ(i)>.5&&y>.025&&y<.093)mouth[i*3+1]=-.006*clamp((y-.025)/.035,0,1)*clamp((.05-Math.abs(x))/.024,0,1);
      const d=Math.abs(Math.abs(x)-.0308);if(z>.082&&d<.018&&Math.abs(y-.1384)<.014)blink[i*3+1]=(.1384-y)*.94*clamp((.018-d)/.005,0,1);
    }
    const targets=geometry.morphAttributes.position||[],index=targets.length;geometry.morphTargetsRelative=true;
    geometry.morphAttributes.position=[...targets,new T.BufferAttribute(mouth,3),new T.BufferAttribute(blink,3)];
    mesh.geometry=geometry;mesh.updateMorphTargets();face={mesh,geometry,original,index};
  }
  function end(){
    for(const root of occluders)root.visible=true;occluders.clear();
    clearFace();if(person)person.missionSpeaking=false;
    if(saved){api.camera.position.copy(saved.position);api.camera.quaternion.copy(saved.quaternion);api.hero.root.visible=saved.visible;}
    person=null;saved=null;opening=0;
  }
  function begin(next){
    if(person===next&&saved)return;end();if(!next||Math.hypot(next.x-api.player.x,next.z-api.player.z)>6)return;person=next;
    saved={position:api.camera.position.clone(),quaternion:api.camera.quaternion.clone(),visible:api.hero.root.visible};
    const yaw=Math.atan2(api.player.x-next.x,api.player.z-next.z),ground=S.groundAt(next.x,next.z);
    look.set(next.x,ground+1.28,next.z);
    // Use a close three-quarter view beside the player-to-NPC line. A camera
    // directly behind the player frames Rakib's head instead of the speaker.
    let best=-Infinity;
    for(const offset of [.92,-.92,1.18,-1.18,.72,-.72]){
      const angle=yaw+offset;let distance=1.42;
      for(let d=.24;d<=1.42;d+=.07){
        const x=next.x+Math.sin(angle)*d,z=next.z+Math.cos(angle)*d,y=ground+1.58;
        const wall=api.world.near(x,z).some(b=>b.top>y-.15&&b.bottom<y+.15&&x>b.x0-.12&&x<b.x1+.12&&z>b.z0-.12&&z<b.z1+.12);
        if(y<S.groundAt(x,z)+.2||wall){distance=Math.max(.3,d-.18);break;}
      }
      const x=next.x+Math.sin(angle)*distance,z=next.z+Math.cos(angle)*distance;
      const score=-Math.abs(distance-1.12)-Math.abs(Math.abs(offset)-.9)*.45-(Math.hypot(x-api.player.x,z-api.player.z)<.6?1.2:0);
      if(score>best){best=score;eye.set(x,ground+1.6,z);}
    }
    api.player.vx=api.player.vz=0;
  }
  function update(dt,time,energy,speaking){
    if(!person||!saved)return;
    const yaw=Math.atan2(api.player.x-person.x,api.player.z-person.z),blend=1-Math.exp(-dt*8);
    person.yaw+=Math.atan2(Math.sin(yaw-person.yaw),Math.cos(yaw-person.yaw))*blend;
    const playerYaw=yaw+Math.PI;api.player.heading+=Math.atan2(Math.sin(playerYaw-api.player.heading),Math.cos(playerYaw-api.player.heading))*blend;
    api.hero.root.rotation.y=api.player.heading;api.hero.pose('idle',time,0,{ground:S.groundAt});
    person.missionSpeaking=!reduced&&speaking&&energy>.025;
    if(person.kit){person.kit.root.rotation.y=person.yaw;person.kit.pose(person.missionSpeaking?'talk':'idle',time+person.offset,0);attachFace();}
    opening+=(energy-opening)*Math.min(1,dt*14);
    if(face){face.mesh.morphTargetInfluences[face.index]=reduced?0:opening;const phase=(time+person.seed*.31)%4.7;face.mesh.morphTargetInfluences[face.index+1]=reduced?0:Math.max(0,1-Math.abs(phase-.12)/.12);}
    // Put the face above subtitles even on a short landscape phone viewport.
    look.y=S.groundAt(person.x,person.z)+(api.camera.aspect>2.05?1.18:1.34);
    framing.position.copy(eye);framing.lookAt(look);rotation.copy(framing.quaternion);
    const ease=reduced?1:1-Math.exp(-dt*5);
    // Snap if an interpolated point would cross a shop wall.
    const next=api.camera.position.clone().lerp(eye,ease);
    const blocked=api.world.near(next.x,next.z).some(b=>b.top>next.y&&b.bottom<next.y&&next.x>b.x0&&next.x<b.x1&&next.z>b.z0&&next.z<b.z1);
    api.camera.position.lerp(eye,blocked?1:ease);api.camera.quaternion.slerp(rotation,blocked?1:ease);
    // Hide Rakib for the close NPC shot so the player's head cannot block it.
    api.hero.root.visible=false;
    // Pedestrians keep their routes, but cannot put a head through the lens or
    // obscure the speaker. Normal visibility returns with the next city frame.
    const cx=api.camera.position.x,cz=api.camera.position.z,dx=person.x-cx,dz=person.z-cz,length=dx*dx+dz*dz;
    for(const p of api.life.people){
      if(p===person||!p.kit?.root.visible)continue;
      const f=((p.x-cx)*dx+(p.z-cz)*dz)/Math.max(.001,length);
      if(Math.hypot(p.x-cx,p.z-cz)<.85||f>0&&f<1&&Math.hypot(p.x-cx-dx*f,p.z-cz-dz*f)<.55){p.kit.root.visible=false;occluders.add(p.kit.root);}
    }
  }
  return {begin,update,end};
}};
