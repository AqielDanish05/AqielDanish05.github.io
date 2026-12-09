// Update the clock and greeting using Malaysia time.
function updateClock() {
    const now=new Date();
    const clock=document.getElementById('clock');
    if(!clock)return;
    clock.textContent=now.toLocaleTimeString('en-MY', {
        timeZone:'Asia/Kuala_Lumpur',hour12:true
    });
    document.getElementById('date').textContent=now.toLocaleDateString('en-MY', {
        timeZone:'Asia/Kuala_Lumpur',dateStyle:'full'
    });
    const hour = Number(now.toLocaleString('en-GB', {
    timeZone: 'Asia/Kuala_Lumpur',
    hour: '2-digit',
    hourCycle: 'h23'
}));
    document.getElementById('greeting').textContent=hour<12?'GOOD MORNING':hour<18?'GOOD AFTERNOON':'GOOD EVENING';
}
updateClock();
setInterval(updateClock,1000);
// Filter local page links.
const search=document.getElementById('search');
if(search)search.addEventListener('input',function() {
    let count=0;
    document.querySelectorAll('[data-search]').forEach(function(tile) {
        tile.hidden=!tile.dataset.search.toLowerCase().includes(search.value.toLowerCase());
        if(!tile.hidden)count++;
    });
    document.getElementById('search-status').textContent=count+' pages found';
});
// Open photographs without leaving the current page.
const viewer=document.getElementById('photo-viewer');
let trigger;
document.querySelectorAll('.gallery a, a.gallery').forEach(function(link) {
    link.addEventListener('click',function(event) {
        if(event.ctrlKey||event.metaKey||event.shiftKey||event.altKey)return;
        event.preventDefault();
        trigger=link;
        viewer.querySelector('img').src=link.href;
        viewer.querySelector('img').alt=link.querySelector('img').alt;
        viewer.showModal();
    });
});
viewer.querySelector('button').onclick=function() {
    viewer.close();
};
viewer.addEventListener('click',function(event) {
    if(event.target===viewer)viewer.close();
});
viewer.addEventListener('close',function() {
    if(trigger)trigger.focus( {
        preventScroll:true
    });
    viewer.querySelector('img').removeAttribute('src');
});
// Accessibility preference.
const contrast=document.getElementById('contrast');
if(localStorage.getItem('contrast')==='yes')document.body.classList.add('high-contrast');
contrast.onclick=function() {
    const enabled=document.body.classList.toggle('high-contrast');
    localStorage.setItem('contrast',enabled?'yes':'no');
    contrast.setAttribute('aria-pressed',String(enabled));
};
// Validate and compose an email locally.
const form=document.getElementById('contact-form');
if(form)form.addEventListener('submit',function(event) {
    event.preventDefault();
    const data=new FormData(form);
    if(!String(data.get('message')).trim()||!String(data.get('name')).trim()) {
        document.getElementById('form-status').textContent='Please enter your name and message.';
        return;
    }
    location.href='mailto:aqieldanish050310@gmail.com?subject='+encodeURIComponent('Portfolio message from '+data.get('name'))+'&body='+encodeURIComponent(data.get('message')+'\nFrom: '+data.get('email'));
});
// Repeating Typing Effect on Home Page
const typingName = document.getElementById('typing-name');

if (typingName && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    const fullName = typingName.textContent;
    let position = 0;
    let deleting = false;

    typingName.classList.add('is-typing');

    function typeName() {
        typingName.textContent = fullName.slice(0, position);

        if (!deleting && position === fullName.length) {
            deleting = true;
            setTimeout(typeName, 2000);
            return;
        }

        if (deleting && position === 0) {
            deleting = false;
            setTimeout(typeName, 500);
            return;
        }

        position += deleting ? -1 : 1;
        setTimeout(typeName, deleting ? 80 : 140);
    }

    typeName();
}
