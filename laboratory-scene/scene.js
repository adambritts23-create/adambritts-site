const scene=document.querySelector('#scene');
const inspect=document.querySelector('#inspect');
const note=document.querySelector('#view-note');
const viewer=document.querySelector('#viewer');
const fullscreen=document.querySelector('#fullscreen');
const buttons=[...document.querySelectorAll('[data-view]')];
const views={
  room:{src:'room.webp',alt:'A dark red-lit laboratory with green fluorescent glassware and a softly illuminated central beaker',note:'Select the beaker to look closer.'},
  beaker:{src:'beaker.webp',alt:'Close-up of the illuminated glass beaker with red and green reflections, beneath the supported burette',note:'The same vessel used in our chemistry workspace.'}
};
function selectView(name){
  const view=views[name];
  if(!view)return;
  scene.src=view.src;scene.alt=view.alt;note.textContent=view.note;
  inspect.hidden=name!=='room';
  for(const button of buttons)button.setAttribute('aria-pressed',String(button.dataset.view===name));
}
buttons.forEach(button=>button.addEventListener('click',()=>selectView(button.dataset.view)));
inspect.addEventListener('click',()=>selectView('beaker'));
fullscreen.addEventListener('click',async()=>{
  try{
    if(document.fullscreenElement)await document.exitFullscreen();
    else if(viewer.requestFullscreen)await viewer.requestFullscreen();
    else window.open(scene.src,'_blank','noopener');
  }catch{window.open(scene.src,'_blank','noopener');}
});
document.addEventListener('fullscreenchange',()=>{fullscreen.textContent=document.fullscreenElement?'Exit full screen ⛶':'Full screen ⛶';});
const preload=new Image();preload.src=views.beaker.src;
