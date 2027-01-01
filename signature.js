
const serviceData=[["Find your direction.","A tailored plan that connects your strengths and ambitions to realistic career opportunities.",["Career and profile assessment","Role and industry guidance","Personalized career roadmap"],"career-guidance.html"],["Make each application count.","Focus your job search on opportunities that align with your actual experience and skills.",["Personalized job market research","Targeted application support","Ongoing progress review"],"job-search-assistance.html"],["Present your strongest self.","Communicate your genuine skills and experience with a clear, relevant professional profile.",["Professional resume writing","ATS-friendly resume formatting","LinkedIn profile optimization"],"resume-linkedin-optimization.html"],["Walk in prepared.","Develop how you communicate your experience and prepare for role-specific interview conversations.",["Mock interview practice","Behavioral and job-specific preparation","Feedback and career coaching"],"interview-preparation.html"]];
const stages=[["Clarity before action.","We begin with your professional experience, target role, aspirations and the challenges you face."],["A strategy that fits you.","Identify your target roles, search priorities and practical steps for your career goals."],["Make your experience understood.","Refine your resume, LinkedIn profile and interview communication."],["Keep moving forward.","Review your progress, learn from feedback and adapt the strategy as needed."]];
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;if(!reduced)document.documentElement.classList.add('motion');
function animate(el){el.classList.remove('change');void el.offsetWidth;el.classList.add('change')}
function bindTabs(sel,action){const tabs=$$(sel);function choose(i){tabs.forEach((t,j)=>{t.setAttribute('aria-selected',i===j);t.tabIndex=i===j?0:-1});action(i,tabs[i]);}tabs.forEach((t,i)=>{t.onclick=()=>choose(i);t.onkeydown=e=>{if(!['ArrowUp','ArrowDown','ArrowLeft','ArrowRight','Home','End'].includes(e.key))return;e.preventDefault();let n=e.key==='Home'?0:e.key==='End'?tabs.length-1:(i+(['ArrowRight','ArrowDown'].includes(e.key)?1:-1)+tabs.length)%tabs.length;choose(n);tabs[n].focus()}});choose(0)}
if($('.tab'))bindTabs('.tab',(i,t)=>{const d=serviceData[i];$('#servicePanel').setAttribute('aria-labelledby',t.id);$('#serviceTitle').textContent=d[0];$('#serviceDesc').textContent=d[1];$('#serviceItems').replaceChildren(...d[2].map(x=>{let l=document.createElement('li');l.textContent=x;return l}));$('#serviceLink').href='/'+d[3];animate($('#servicePanel'))});
if($('.journey-step'))bindTabs('.journey-step',(i,t)=>{$('#journeyPanel').setAttribute('aria-labelledby',t.id);$('#stageLabel').textContent='Stage 0'+(i+1)+' of 04';$('#stageTitle').textContent=stages[i][0];$('#stageDesc').textContent=stages[i][1];animate($('#journeyPanel'))});
const menu=$('.menu'),links=$('.navlinks');if(menu&&links)menu.onclick=()=>{let open=links.classList.toggle('open');menu.setAttribute('aria-expanded',open)};$$('.navlinks a').forEach(a=>a.onclick=()=>{links.classList.remove('open');menu.setAttribute('aria-expanded','false')});
if(!reduced&&'IntersectionObserver'in window){const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('visible');io.unobserve(e.target)}}),{threshold:.06});$$('.reveal').forEach(e=>io.observe(e))}else{$$('.reveal').forEach(e=>e.classList.add('visible'))}
let px=0,py=0,scheduled=false;const hero=$('.hero'),photo=$('.feature-photo'),nav=$('.nav');function update(){scheduled=false;const y=scrollY;nav.classList.toggle('scrolled',y>60||document.body.classList.contains('signature-inner'));$('.progress').style.width=100*y/Math.max(1,document.documentElement.scrollHeight-innerHeight)+'%';if(!reduced){let h=hero?.getBoundingClientRect();if(h&&h.bottom>0&&!document.body.classList.contains('signature-inner')){hero.style.setProperty('--px',px+'px');hero.style.setProperty('--py',(py+Math.min(55,y*.075))+'px');hero.style.setProperty('--hero-scale',1.035+Math.min(.035,y*.00004))}let r=photo?.getBoundingClientRect();if(r&&r.top<innerHeight&&r.bottom>0){let move=Math.max(-8,Math.min(0,-4+(innerHeight/2-(r.top+r.height/2))/innerHeight*7));photo.style.setProperty('--photo-y',move+'%')}}}function schedule(){if(!scheduled){scheduled=true;requestAnimationFrame(update)}}addEventListener('scroll',schedule,{passive:true});addEventListener('resize',schedule);if(hero&&$('.hero-photo')&&!reduced&&matchMedia('(pointer:fine)').matches){hero.addEventListener('pointermove',e=>{const b=hero.getBoundingClientRect();px=(e.clientX/b.width-.5)*-20;py=((e.clientY-b.top)/b.height-.5)*-14;schedule()});hero.addEventListener('pointerleave',()=>{px=py=0;schedule()})}schedule();



const journeySteps = document.querySelectorAll('.journey-step');

if (
    journeySteps.length > 0 &&
    !window.matchMedia('(prefers-reduced-motion: reduce)').matches
) {
    let journeyTimer;

    function startJourney() {
        clearInterval(journeyTimer);

        journeyTimer = setInterval(() => {
            const current = Array.from(journeySteps).findIndex(
                step => step.getAttribute('aria-selected') === 'true'
            );

            const next = (current + 1) % journeySteps.length;

            journeySteps[next].click();
        }, 5000);
    }

    const observer = new IntersectionObserver(entries => {
        if (entries[0].isIntersecting) {
            startJourney();
        } else {
            clearInterval(journeyTimer);
        }
    }, { threshold: 0.2 });

    observer.observe(document.querySelector('.journey-grid'));

    journeySteps.forEach(step => {
        step.addEventListener('click', event => {
            if (event.isTrusted) {
                clearInterval(journeyTimer);
            }
        });
    });
}