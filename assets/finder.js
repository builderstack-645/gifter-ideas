'use strict';
// Local, deterministic recommendations. No data collection, storage, analytics, or network.
const rows={
 birthday:[
 ['memory-letter','A five-memory letter','short','free','words','partner friend family other','birthday-gift-ideas'],
 ['birthday-trail','A tiny surprise trail','long','low','experience','partner friend family','birthday-gift-ideas'],
 ['favourite-day','A favourite-things day','long','flex','experience','partner friend family other','birthday-gift-ideas'],
 ['memory-video','A short memory video','medium','free','words','partner friend family','birthday-gift-ideas'],
 ['helpful-gift','An afternoon back','medium','free','practical','partner friend family other','birthday-gift-ideas'],
 ['experience','An experience with a memory hook','long','flex','experience','partner friend family other','birthday-gift-ideas']],
 anniversary:[
 ['timeline','A timeline of the year','medium','free','words','partner friend family','anniversary-gift-ideas'],
 ['date-jar','A jar of possible dates','short','low','experience','partner','anniversary-gift-ideas'],
 ['first-date','Revisit a first shared memory','long','flex','experience','partner','anniversary-gift-ideas'],
 ['gratitude','A three-specific gratitude card','short','free','words','partner friend family other','anniversary-gift-ideas'],
 ['shared-project','Start a tiny project together','medium','free','practical','partner friend family','anniversary-gift-ideas'],
 ['quiet-celebration','A low-pressure celebration','long','low','experience','partner friend family','anniversary-gift-ideas']],
 distance:[
 ['open-later','An open-when note','short','free','words','partner friend family other','long-distance-gift-ideas'],
 ['voice-postcard','A voice postcard','short','free','words','partner friend family other','long-distance-gift-ideas'],
 ['same-evening','A shared evening plan','medium','free','experience','partner friend family other','long-distance-gift-ideas'],
 ['memory-swap','A three-memory swap','short','free','words','partner friend family','long-distance-gift-ideas'],
 ['future-visit','A future visit plan','long','free','experience','partner friend family','long-distance-gift-ideas'],
 ['small-care','A remote act of care','medium','low','practical','partner friend family other','long-distance-gift-ideas']],
 lastminute:[
 ['10-minutes','A specific three-sentence message','short','free','words','partner friend family other','last-minute-gift-ideas'],
 ['30-minutes','A mini memory card','short','free','words','partner friend family other','last-minute-gift-ideas'],
 ['60-minutes','Their favourite snack and a note','medium','low','practical','partner friend family other','last-minute-gift-ideas'],
 ['same-day','A simple at-home celebration','long','low','experience','partner friend family','last-minute-gift-ideas'],
 ['gift-time','A gift of time with a real appointment','short','free','experience','partner friend family other','last-minute-gift-ideas'],
 ['digital-note','A private digital memory note','short','free','practical','partner friend family other','last-minute-gift-ideas']]
};
const rankTime={short:0,medium:1,long:2},rankBudget={free:0,low:1,flex:2};
const byId=id=>document.getElementById(id);
const fields=['occasion','relationship','budget','time','style'];
const original=byId('result').innerHTML;
const timeLabel={short:'10–30 minutes',medium:'30–60 minutes',long:'a few hours or more'},budgetLabel={free:'without spending',low:'with a small budget',flex:'with a flexible budget'};
const relationshipLabel={partner:'your partner',friend:'your friend',family:'your family member',other:'the recipient'};
function recommend(){
 const vals=Object.fromEntries(fields.map(id=>[id,byId(id).value]));
 const chosen=rows[vals.occasion].filter(x=>x[5].split(' ').includes(vals.relationship)&&rankTime[x[2]]<=rankTime[vals.time]&&rankBudget[x[3]]<=rankBudget[vals.budget])
 .map((x,i)=>({x,i,score:(x[4]===vals.style?12:0)+(x[2]===vals.time?3:0)+(x[3]===vals.budget?2:0)})).sort((a,b)=>b.score-a.score||a.i-b.i)[0];
 if(!chosen){byId('result').textContent='No matching idea in this guide. Try more time or browse a different occasion.';return;}
 const [anchor,title,time,budget,style,relations,slug]=chosen.x;
 const result=byId('result');result.replaceChildren();
 const badge=document.createElement('span');badge.className='kicker';badge.textContent='Your idea';
 const strong=document.createElement('strong');strong.textContent=title;
 const reason=document.createElement('p');reason.textContent='Fits '+relationshipLabel[vals.relationship]+' in '+timeLabel[time]+' '+budgetLabel[budget]+(style===vals.style?'. It matches your preferred gesture.':'. It is a practical alternative within your chosen time and budget.')+(vals.occasion==='anniversary'&&vals.relationship!=='partner'?' If celebrating another couple, adapt the note around their relationship.':'');
 const link=document.createElement('a');link.href='./guides/'+slug+'.html#'+anchor;link.className='arrow';link.textContent='Read the step-by-step idea →';
 result.append(badge,strong,reason,link);
 // A secondary option only for a story-based birthday or anniversary recommendation.
 // Ranking and main free guide link are unchanged.
 if(vals.budget==='flex'&&vals.time==='long'&&((slug==='birthday-gift-ideas'&&anchor==='memory-letter')||(slug==='anniversary-gift-ideas'&&['timeline','gratitude'].includes(anchor)))){
  const related=document.createElement('a');related.href='./guides/'+slug+'.html#personalised-storybook';related.className='finder-related';related.textContent='Explore a personalised '+(slug==='birthday-gift-ideas'?'birthday':'anniversary')+' storybook (paid; only if you can allow several days; check delivery at listing) →';result.append(related);
 }
}
byId('find').disabled=false;byId('reset').disabled=false;byId('draw').disabled=false;
byId('find').addEventListener('click',recommend);
byId('reset').addEventListener('click',()=>{fields.forEach(id=>{byId(id).selectedIndex=0});byId('result').innerHTML=original;byId('occasion').focus()});
const challenge=['Write one shared memory, one thing you appreciate, and one wish for the year ahead.','Pick a favourite activity and offer two dates to enjoy it together.','Make a three-line thank-you note using specific details.','Think of one small task that would make their day easier. Offer help, not a promise without a date.','Write a tiny clue leading to a note or treat. Keep the surprise private and low-pressure.','Choose one photo you both enjoy and write a sentence about that moment. Share only with permission.'];
let pos=0;
byId('draw').addEventListener('click',()=>{pos=(pos+1)%challenge.length;byId('challenge-result').textContent=challenge[pos]});
