/* Academic portfolio analytics: consent-first, no advertising features. */
(function () {
  'use strict';
  const ID='G-MP6FVP1Q5Q', KEY='academic-analytics-consent-v1';
  let started=false, choice=null;
  try {choice=localStorage.getItem(KEY);}catch(e){}
  const permitted=()=>choice==='yes';
  function start(){
    if(started||!permitted())return;
    started=true;
    window['ga-disable-'+ID]=false;
    window.dataLayer=window.dataLayer||[];
    window.gtag=window.gtag||function(){window.dataLayer.push(arguments);};
    gtag('consent','default',{analytics_storage:'denied',ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied'});
    gtag('consent','update',{analytics_storage:'granted',ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied'});
    gtag('js',new Date());
    gtag('config',ID,{allow_google_signals:false,allow_ad_personalization_signals:false,page_location:location.origin+location.pathname,page_referrer:document.referrer.split(/[?#]/)[0]});
    const tag=document.createElement('script');tag.async=true;tag.src='https://www.googletagmanager.com/gtag/js?id='+ID;document.head.appendChild(tag);
  }
  function event(name,data){if(started&&permitted()&&typeof window.gtag==='function')window.gtag('event',name,data);}
  function label(el){return (el&&el.textContent||'').trim().replace(/\s+/g,' ').slice(0,100);}
  document.addEventListener('click',function(e){
    if(!permitted()||!started||!e.target.closest)return;
    const a=e.target.closest('a[href]');if(!a)return;
    let u;try{u=new URL(a.href,location.href);}catch(err){return;}
    if(!/^https?:$/.test(u.protocol))return;
    const file=u.pathname.split('/').pop()||'', link=u.origin+u.pathname;
    const paper=a.closest('.paper,.featured-main,.feature-stack article');
    const cert=a.closest('.credential');
    const paperPage=/^\/(?:human-capital-market-technology-orientations-east-java-msmes|sdg-13-manufacturing-organizations|shariah-index-inclusion-and-stock-price-efficiency)\.html$/.test(location.pathname);
    if(file==='academic-cv.pdf'){event('cv_download_click',{file_name:file});return;}
    if(/^credential-/.test(file)){
      if(a.hasAttribute('download')||a.classList.contains('download'))event('certificate_download_click',{file_name:file});
      else event('certificate_view_click',{file_name:file});
      return;
    }
    if(paper||(paperPage&&(u.origin!==location.origin||/\.pdf$/i.test(u.pathname)))||a.closest('.archive-links')){
      const title=label(paper&&paper.querySelector('h3'))||label(document.querySelector('main h1'))||label(a);
      const pdf=/\.pdf$/i.test(u.pathname)||a.classList.contains('fulltext-link')||/pdf|full text/i.test(label(a));
      event(pdf?'paper_pdf_click':'paper_link_click',{paper_title:title,link_url:link});
    }
  },true);
  if(permitted())start();
  function setup(){
    const css=document.createElement('style');
    css.textContent='.ak-analytics-controls{background:#fdfcf9;color:#172c42;text-align:center;padding:12px 18px;font:12px/1.5 system-ui,sans-serif;border-top:1px solid #dbe2e6}.ak-analytics-controls button,.ak-analytics-box button{font:inherit;cursor:pointer;border:1px solid #175b62;background:white;color:#175b62;border-radius:7px;padding:9px 13px}.ak-analytics-box button.ak-allow{background:#175b62;color:white}.ak-analytics-box{position:fixed;z-index:1000;bottom:16px;left:16px;right:16px;max-width:560px;margin:auto;background:#fdfcf9;color:#172c42;border:1px solid #dbe2e6;border-radius:13px;padding:18px;box-shadow:0 8px 40px #102b4333;font:14px/1.5 system-ui,sans-serif}.ak-analytics-box[hidden]{display:none!important}.ak-analytics-box p{font:inherit;color:#526477;margin:8px 0 12px}.ak-analytics-box a,.ak-analytics-controls a{color:#175b62;text-decoration:underline}.ak-analytics-buttons{display:flex;gap:8px;flex-wrap:wrap}.ak-analytics-box button:focus-visible,.ak-analytics-controls button:focus-visible{outline:3px solid #98743d;outline-offset:3px}@media print{.ak-analytics-box,.ak-analytics-controls{display:none!important}}';
    document.head.appendChild(css);
    const box=document.createElement('section');box.className='ak-analytics-box';box.setAttribute('aria-label','Analytics privacy preferences');box.hidden=choice==='yes'||choice==='no';
    box.innerHTML='<strong>Help improve this academic website</strong><p>Optional Google Analytics measures pages visited, approximate country or city, device type and research or document link clicks using analytics cookies. Advertising features are disabled. You may decline without affecting access to any content. <a href="https://policies.google.com/privacy" target="_blank" rel="noopener noreferrer">Google privacy policy</a>.</p><div class="ak-analytics-buttons"><button type="button" class="ak-allow">Allow analytics</button><button type="button" class="ak-deny">Decline analytics</button></div>';
    const controls=document.createElement('div');controls.className='ak-analytics-controls';controls.innerHTML='<button type="button">Analytics &amp; privacy settings</button>';
    document.body.appendChild(controls);document.body.appendChild(box);
    function save(value){
      const was=permitted();choice=value;
      try{localStorage.setItem(KEY,value);}catch(e){}
      box.hidden=true;
      if(value==='yes'){start();return;}
      window['ga-disable-'+ID]=true;
      if(was){
        if(typeof window.gtag==='function')window.gtag('consent','update',{analytics_storage:'denied',ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied'});
        document.cookie.split(';').map(v=>v.trim().split('=')[0]).filter(n=>/^_ga(?:_|$)/.test(n)).forEach(n=>{document.cookie=n+'=; Max-Age=0; path=/';document.cookie=n+'=; Max-Age=0; path=/; domain='+location.hostname;});
        location.reload();
      }
    }
    box.querySelector('.ak-allow').addEventListener('click',()=>save('yes'));
    box.querySelector('.ak-deny').addEventListener('click',()=>save('no'));
    controls.querySelector('button').addEventListener('click',()=>{box.hidden=false;box.querySelector('button').focus();});
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',setup,{once:true});else setup();
})();