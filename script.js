const boxes=document.querySelectorAll('.box');
const resetBtn=document.getElementById('reset-btn');
const newBtn=document.getElementById('new-btn');
const msg=document.getElementById('msg');
let turnO=true;
const winPatterns=[[0,1,2],[3,4,5],[6,7,8],[0,3,6],[1,4,7],[2,5,8],[0,4,8],[2,4,6]];
boxes.forEach(box=>{
 box.addEventListener('click',()=>{
  if(box.innerText!=='') return;
  box.innerText=turnO?'O':'X';
  box.disabled=true;
  turnO=!turnO;
  checkWinner();
  checkDraw();
 });
});
function disableBoxes(){boxes.forEach(b=>b.disabled=true);}
function resetGame(){
 boxes.forEach(b=>{b.disabled=false;b.innerText='';});
 msg.innerText='';
 turnO=true;
}
function checkWinner(){
 for(const p of winPatterns){
  const [a,b,c]=p;
  const v1=boxes[a].innerText,v2=boxes[b].innerText,v3=boxes[c].innerText;
  if(v1&&v1===v2&&v2===v3){
   msg.innerText=`Winner: ${v1}`;
   disableBoxes();
   return true;
  }
 }
 return false;
}
function checkDraw(){
 if(msg.innerText) return;
 if([...boxes].every(b=>b.innerText!=='')){
  msg.innerText='Match Draw';
 }
}
resetBtn.addEventListener('click',resetGame);
newBtn.addEventListener('click',resetGame);
