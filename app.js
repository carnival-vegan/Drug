
const questions=[
{q:'β1受容体が共役するGタンパクは？',a:'Gs',c:['Gs','Gi','Gq'],e:'Gs→cAMP↑'},
{q:'α2受容体が共役するGタンパクは？',a:'Gi',c:['Gs','Gi','Gq'],e:'Gi→cAMP↓'},
{q:'H1受容体が共役するGタンパクは？',a:'Gq',c:['Gs','Gi','Gq'],e:'Gq→IP3/DAG↑'},
{q:'サルブタモール',a:'β2刺激',c:['β2刺激','β1遮断','α1刺激','M3遮断'],e:'Gs→cAMP↑→気管支拡張'},
{q:'ロサルタン',a:'AT1遮断',c:['AT1遮断','β2刺激','P2Y12遮断','D2刺激'],e:'Gq系抑制'},
{q:'モンテルカスト',a:'CysLT1遮断',c:['CysLT1遮断','AT1遮断','H1遮断','β1刺激'],e:'気管支収縮抑制'},
{q:'クロピドグレル',a:'P2Y12遮断',c:['P2Y12遮断','AT1遮断','D2刺激','β2刺激'],e:'血小板凝集抑制'},
{q:'アリピプラゾール',a:'D2部分刺激',c:['D2部分刺激','D2遮断','β1刺激','M3刺激'],e:'ドパミン安定化'}
];
let set=[];let i=0;let score=0;
const wrong=JSON.parse(localStorage.getItem('wrong')||'[]');

function updateStats(){
document.getElementById('stats').innerHTML='間違い記録:'+wrong.length;
}
updateStats();

function start(n){
set=[...questions].sort(()=>Math.random()-0.5).slice(0,Math.min(n,questions.length));
i=0;score=0;show();
}
function wrongOnly(){
set=questions.filter(x=>wrong.includes(x.q));
i=0;score=0;show();
}
function show(){
if(i>=set.length){document.getElementById('app').innerHTML='<h2>終了 '+score+'/'+set.length+'</h2>';return;}
let q=set[i];
let h='<h2>'+(i+1)+'/'+set.length+'</h2><p>'+q.q+'</p>';
q.c.sort(()=>Math.random()-0.5).forEach(c=>{
h+=`<button class="choice" onclick="ans('${c}')">${c}</button>`;
});
document.getElementById('app').innerHTML=h;
}
function ans(x){
let q=set[i];
if(x===q.a){score++;document.getElementById('app').innerHTML+='<div class="correct">正解 '+q.e+'</div>';}
else{
if(!wrong.includes(q.q)){wrong.push(q.q);localStorage.setItem('wrong',JSON.stringify(wrong));}
document.getElementById('app').innerHTML+='<div class="wrong">不正解 正答:'+q.a+'<br>'+q.e+'</div>';
}
updateStats();
i++;
setTimeout(show,1200);
}
