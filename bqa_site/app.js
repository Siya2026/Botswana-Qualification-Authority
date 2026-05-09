// ── COURSE DATA ──
const courses = [
  {id:1,title:"BSc in Data Science",inst:"University of Botswana",level:"Level 7 (Bachelor's)",ncqf:"NCQF Level 7",field:"Computing / IT",deadline:"30 Nov 2025",fee:"P300",credits:360,duration:"4 Years",mode:"Full Time",campus:"Gaborone",req:"BGCSE Maths: Min C\nBGCSE English: Min C\n36 points in best 6 subjects\nPrior programming advantageous"},
  {id:2,title:"BSc in Information Technology",inst:"University of Botswana",level:"Level 7 (Bachelor's)",ncqf:"NCQF Level 7",field:"Computing / IT",deadline:"30 Nov 2025",fee:"P300",credits:360,duration:"4 Years",mode:"Full Time",campus:"Gaborone",req:"BGCSE Maths: Min C\nBGCSE English: Min C\n36 points in best 6 subjects"},
  {id:3,title:"Diploma in Computing",inst:"Botho University",level:"Level 6 (Diploma)",ncqf:"NCQF Level 6",field:"Computing / IT",deadline:"15 Dec 2025",fee:"P250",credits:240,duration:"2 Years",mode:"Full Time",campus:"Gaborone",req:"BGCSE Maths: Min D\nBGCSE English: Min D\n24 points in best 5 subjects"},
  {id:4,title:"Bachelor of Information Systems",inst:"Botho University",level:"Level 7 (Bachelor's)",ncqf:"NCQF Level 7",field:"Computing / IT",deadline:"15 Dec 2025",fee:"P280",credits:360,duration:"4 Years",mode:"Full Time",campus:"Gaborone / Online",req:"BGCSE Maths: Min C\nBGCSE English: Min C\n30 points in best 6 subjects"},
  {id:5,title:"ICT Certificate",inst:"BA ISAGO University",level:"Level 5 (Certificate)",ncqf:"NCQF Level 5",field:"Computing / IT",deadline:"20 Jan 2026",fee:"P200",credits:120,duration:"1 Year",mode:"Full Time / Part Time",campus:"Gaborone",req:"BGCSE any 5 subjects\nBGCSE English: Min E"},
  {id:6,title:"BSc Computer Science",inst:"BIUST",level:"Level 7 (Bachelor's)",ncqf:"NCQF Level 7",field:"Computing / IT",deadline:"28 Feb 2026",fee:"P320",credits:360,duration:"4 Years",mode:"Full Time",campus:"Palapye",req:"BGCSE Maths: Min B\nBGCSE English: Min C\n40 points in best 6 subjects"},
];

// ── SESSION STORAGE HELPERS ──
function saveCourse(id){ sessionStorage.setItem('selectedCourse', id); }
function getCourse(){ return parseInt(sessionStorage.getItem('selectedCourse')||'1'); }
function saveProgs(progs){ sessionStorage.setItem('selectedProgs', JSON.stringify(progs)); }
function getProgs(){ return JSON.parse(sessionStorage.getItem('selectedProgs')||'[]'); }

// ── FAQ TOGGLE ──
function faqToggle(el){
  const a = el.querySelector('.faq-a');
  const arr = el.querySelector('.faq-q span');
  a.classList.toggle('open');
  if(arr) arr.textContent = a.classList.contains('open') ? '▲' : '▼';
}

// ── PAYMENT METHOD SELECT ──
function selectPayMethod(m){
  ['card','orange','myzaka'].forEach(x=>{
    const el=document.getElementById('pm-'+x);
    if(!el) return;
    el.classList.remove('selected');
    el.querySelector('input').checked=false;
  });
  const sel=document.getElementById('pm-'+m);
  if(sel){ sel.classList.add('selected'); sel.querySelector('input').checked=true; }
  const cardSec=document.getElementById('card-section');
  const mobSec=document.getElementById('mobile-section');
  if(cardSec) cardSec.style.display=m==='card'?'block':'none';
  if(mobSec) mobSec.style.display=m!=='card'?'block':'none';
}

// ── WISHLIST BUTTON ──
function savedWishlist(btn){
  btn.textContent='✓ Saved!'; btn.style.background='#007a40';
  setTimeout(()=>{ btn.textContent='SAVE TO WISHLIST'; btn.style.background=''; }, 2000);
}

// ── ELIGIBILITY CHECKBOX COUNT ──
function updateEligCount(){
  const checked=document.querySelectorAll('.prog-checkbox:checked').length;
  const msg=document.getElementById('elig-msg');
  const btn=document.getElementById('elig-continue-btn');
  if(!msg||!btn) return;
  if(checked===0){ msg.textContent='Select up to 2 programmes to continue.'; btn.disabled=true; btn.style.opacity='.5'; btn.style.cursor='not-allowed'; }
  else if(checked===1){ msg.textContent='1 programme selected. You can select 1 more, or continue.'; btn.disabled=false; btn.style.opacity='1'; btn.style.cursor='pointer'; }
  else if(checked===2){ msg.textContent='2 programmes selected. Ready to continue.'; btn.disabled=false; btn.style.opacity='1'; btn.style.cursor='pointer'; }
  else{ msg.style.color='#c0392b'; msg.textContent='Maximum 2 programmes allowed. Please deselect one.'; document.querySelectorAll('.prog-checkbox:checked')[2]&&(document.querySelectorAll('.prog-checkbox:checked')[2].checked=false); updateEligCount(); }
}

// ── GO TO APP FORM FROM ELIGIBILITY ──
function goToAppForm(){
  const checked=document.querySelectorAll('.prog-checkbox:checked');
  let progs=[];
  const labels={p1:{title:"BSc in Data Science",inst:"University of Botswana",fee:"P300"},p2:{title:"Bachelor of Information Systems",inst:"Botho University",fee:"P280"},p3:{title:"BSc in Information Technology",inst:"University of Botswana",fee:"P300"}};
  checked.forEach(cb=>{ if(labels[cb.id]) progs.push(labels[cb.id]); });
  if(progs.length===0) progs=[{title:"BSc in Data Science",inst:"University of Botswana",fee:"P300"},{title:"Bachelor of Information Systems",inst:"Botho University",fee:"P280"}];
  saveProgs(progs);
  window.location.href='appform.html';
}
