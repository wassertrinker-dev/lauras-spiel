let muted=false;
const song=$('song'),tracks=Array.from({length:3},()=>({url:''}));
function showTracks(){
 $('choose').hidden=false;
 tracks.forEach((_,i)=>$('slot'+i).classList.toggle('current',i===game.stage));
}
$('sound').onclick=()=>{
 muted=!muted;song.muted=muted;audioFX.unlock();audioFX.mute(muted);
 $('sound').setAttribute('aria-pressed',String(!muted));
};
tracks.forEach((track,i)=>{
 const input=$(i?'track'+i:'track');
 input.onchange=()=>{
  const file=input.files[0];if(!file)return;
  if(track.url){
   if(song.src===track.url){song.pause();song.removeAttribute('src');song.load()}
   URL.revokeObjectURL(track.url);
  }
  track.url=URL.createObjectURL(file);$('name'+i).textContent=file.name;
  input.value='';
 };
});
function playTrack(){
 const index=game.stage,url=tracks[index].url;
 if(!url){song.pause();return}
 const failed=()=>{if(song.src===url&&tracks[index].url===url)$('name'+index).textContent='Andere Musik wählen'};
 song.onerror=failed;
 if(song.src!==url)song.src=url;
 song.play().catch(e=>{if(e.name!=='AbortError')failed()});
}
