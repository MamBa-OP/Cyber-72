/* An original, offline victory fanfare. Scheduled once; never loops. */
window.C72VictoryAudio=(()=>{
 let context,nodes=[];
 function stop(){for(const n of nodes){try{n.stop();}catch{}try{n.disconnect();}catch{}}nodes=[];}
 function play(prefs){
  stop();if(prefs.muted||prefs.effects===false||prefs.effectsVolume===0||document.hidden)return;
  try{
   const Context=window.AudioContext||window.webkitAudioContext;if(!Context)return;
   context??=new Context();context.resume().catch(()=>{});const start=context.currentTime+.03,volume=(prefs.effectsVolume??50)/100;
   function note(midi,delay,length,peak){const osc=context.createOscillator(),gain=context.createGain(),at=start+delay;osc.type='triangle';osc.frequency.value=440*2**((midi-69)/12);gain.gain.setValueAtTime(0,at);gain.gain.linearRampToValueAtTime(peak*volume,at+.025);gain.gain.exponentialRampToValueAtTime(.0001,at+length);osc.connect(gain);gain.connect(context.destination);osc.onended=()=>{osc.disconnect();gain.disconnect();nodes=nodes.filter(n=>n!==osc);};nodes.push(osc);osc.start(at);osc.stop(at+length+.02);}
   [60,64,67,72,71,67,69,74,76,74,72].forEach((n,i)=>note(n,i*.19,i===10?1.9:.45,.12));
   [[48,55,60],[53,60,65],[55,62,67],[48,55,64,72]].forEach((chord,i)=>chord.forEach(n=>note(n,i*.65,1.55,.035)));
  }catch{stop();}
 }
 document.addEventListener('visibilitychange',()=>{if(document.hidden)stop();});
 return {play,stop};
})();
