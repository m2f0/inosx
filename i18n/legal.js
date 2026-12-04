(async () => {
 const requested=new URL(location.href).searchParams.get('lang') || localStorage.getItem('inosx_lang');
 const terms=document.body.dataset.legalPage==='terms';
 const lang=requested==='pt' && terms ? 'pt' : requested==='es' ? 'es' : 'en';
 const response=await fetch('/i18n/'+document.body.dataset.legalPage+'-legal.json?v='+(terms?'20261203':'5.1.1'));
 if(!response.ok)throw new Error('Legal translation unavailable');
 const entries=await response.json();
 document.querySelectorAll('[data-legal]').forEach(el=>{el.innerHTML=entries[el.dataset.legal][lang]});
 document.documentElement.lang=lang;localStorage.setItem('inosx_lang',lang);
 document.title=entries['0'][lang]+' | INOSX';
 if(lang==='es'||lang==='pt'){
  const labels=lang==='pt'?{'Home':'Início','Store':'Loja','Company':'Empresa','Contact':'Contato','Email':'E-mail','Phone':'Telefone','Products & Services':'Produtos e serviços','Terms of Service':'Termos de Uso','Privacy Policy':'Política de Privacidade','© 2026 INOSX, Inc. All rights reserved.':'© 2026 INOSX, Inc. Todos os direitos reservados.'}:{'Store':'Tienda','Home':'Inicio','Company':'Empresa','Contact':'Contacto','Email':'Correo electrónico','Phone':'Teléfono','Products & Services':'Productos y servicios','Terms':'Términos','Terms of Service':'Términos de servicio','Privacy Policy':'Política de privacidad','INOSX, Inc. All rights reserved.':'INOSX, Inc. Todos los derechos reservados.','© 2026 INOSX, Inc. All rights reserved.':'© 2026 INOSX, Inc. Todos los derechos reservados.'};
  document.querySelectorAll('.legal-languages a:not([lang]),footer a,footer h4,footer strong,footer p,footer span,footer .legal').forEach(el=>{const t=el.textContent.trim();if(labels[t])el.textContent=labels[t]});
  const nav=document.querySelector('footer nav');if(nav)nav.setAttribute('aria-label',lang==='pt'?'Links jurídicos':'Enlaces legales');
 }
 const meta=document.querySelector('meta[name=description]');if(meta)meta.content=document.querySelector('[data-legal="1"]').textContent.trim();
 document.querySelectorAll('.legal-languages a[lang]').forEach(a=>{const u=new URL(location.href);u.searchParams.set('lang',a.lang);a.href=u.href;if(a.lang===lang)a.setAttribute('aria-current','page')});
 document.dispatchEvent(new CustomEvent('inosx-language',{detail:lang}));
})();
