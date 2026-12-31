// Menu links remain relative to this edition, including a locally extracted copy.
(() => {
  const nav = document.getElementById('bp-nav')
  if (!nav || self !== top) return
  const review = nav.classList.contains('bp-review')
  const sections = {overview:'results', forest:'pairwise', tsa:'TSA', network:'NMA', methods:'Methods'}
  const params = new URLSearchParams(location.search)
  const key = params.get('desk')
  const page = Object.hasOwn(sections, key) ? key : 'overview'
  const desk = document.getElementById('atlas5')
  const deskTitle = document.getElementById('section5')
  if (review) nav.querySelector('[data-bp="'+page+'"]').setAttribute('aria-current','page')
  const back = nav.querySelector('[data-bp="back"]')
  const prefix = back?.getAttribute('href').startsWith('../') ? '../' : ''
  const last = 'bp-trial-lab:4.2:review', restore = last + ':restore'
  function read(k) {
    try { return JSON.parse(sessionStorage.getItem(k)) } catch { return null }
  }
  function write(k, value) {
    try { sessionStorage.setItem(k,JSON.stringify(value)) } catch { /* the static links still work */ }
  }
  function remember() {
    const panels = [...document.querySelectorAll('main details[open][id]')].map(el=>el.id)
    write(last, {page,hash:location.hash,panels,scroll:scrollY})
  }
  function resume() {
    const saved = read(restore)
    if (!saved) return
    write(restore,null)
    if (saved.page!==page || saved.hash!==location.hash) return
    if (Array.isArray(saved.panels)) for (const id of saved.panels) {
      const panel=document.getElementById(id)
      if (panel?.tagName==='DETAILS') panel.open=true
    }
    if (Number.isFinite(saved.scroll)) document.fonts.ready.then(()=>{
      requestAnimationFrame(()=>window.scrollTo({top:saved.scroll,behavior:'instant'}))
    })
  }
  if (review) {
    resume()
    document.addEventListener('click', e=>{
      const a=e.target.closest('a[href]')
      if (a && !a.hasAttribute('download') && /\.html(?:[?#]|$)/.test(a.href)) remember()
    },true)
  } else {
    const saved=read(last)
    if (saved && Object.hasOwn(sections,saved.page) && typeof saved.hash==='string' &&
        (!saved.hash || saved.hash.startsWith('#'))) {
      const route=saved.page==='overview' ? '' : '?desk='+saved.page
      back.setAttribute('href',prefix+'index.html'+route+saved.hash)
      back.querySelector('span').textContent='Back to '+sections[saved.page]
      back.addEventListener('click',()=>write(restore,saved))
    }
    const label=nav.querySelector('.bp-place span')
    if (desk && deskTitle) {
      // The research desk changes panels in place, leaving the entry URL intact.
      const update=()=>{
        label.textContent=desk.open ? (deskTitle.textContent || 'Research desk') : '3D trial'
      }
      const observer=new MutationObserver(update)
      observer.observe(desk,{attributeFilter:['open']})
      observer.observe(deskTitle,{childList:true})
      update()
    }
    if (params.get('film')==='1') label.textContent='90-second film'
  }

  let menu, trigger
  function place() {
    const box=trigger.getBoundingClientRect()
    const topEdge=Math.max(0,Math.min(nav.getBoundingClientRect().bottom,innerHeight/3))
    const offset=innerWidth<=760?0:Math.max(10,Math.min(innerWidth-menu.offsetWidth-10,
      innerWidth-box.right-(menu.offsetWidth-box.width)/2))
    menu.style.setProperty('--bp-x',offset+'px')
    menu.style.setProperty('--bp-y',topEdge+'px')
  }
  function createMenu() {
    document.body.insertAdjacentHTML('beforeend', "<dialog id=\"bp-menu\" aria-labelledby=\"bp-caption\"><div class=\"bp-title\"><h2 id=\"bp-caption\">Menu</h2><button type=\"button\" aria-label=\"Close menu\" autofocus>Close <svg aria-hidden=\"true\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linejoin=\"round\" stroke-linecap=\"round\"><path d=\"M6 6L18 18M18 6L6 18\"/></svg></button></div><div class=\"bp-columns\"><section><h3>Review results</h3><a data-bp=\"overview\" href=\"index.html\"><strong>Results overview</strong><small>All three review findings</small></a><a data-bp=\"forest\" href=\"index.html?desk=forest\"><strong>Pairwise meta-analysis</strong><small>Do chatbots lower blood pressure?</small></a><a data-bp=\"tsa\" href=\"index.html?desk=tsa\"><strong>Trial sequential analysis</strong><small>Is the evidence sufficient?</small></a><a data-bp=\"network\" href=\"index.html?desk=network\"><strong>Network meta-analysis</strong><small>How do the technologies compare?</small></a><a data-bp=\"methods\" href=\"index.html?desk=methods\"><strong>Studies and methods</strong><small>Study selection and risk of bias</small></a></section><section><h3>Plan a future trial</h3><a data-bp=\"simulate\" href=\"Harbour.html?desk=simulation\"><strong>Simulate 20,000 trials</strong><small>Change assumptions and compare designs.</small></a><a data-bp=\"planner\" href=\"Planner.html\"><strong>Plan a trial</strong><small>Explore sample size and allocation.</small></a><a data-bp=\"settings\" href=\"Settings.html\"><strong>Compare study settings</strong><small>South Africa, Nigeria and Uganda</small></a><a data-bp=\"field\" href=\"Fieldwork.html\"><strong>Planning resources</strong><small>Check staffing and resource needs.</small></a><a data-bp=\"lab\" href=\"Research.html?section=trial\"><strong>Research lab</strong><small>Explore a simulated trial in detail.</small></a></section><section><h3>Virtual trial and community</h3><a data-bp=\"world\" href=\"Harbour.html\"><strong>Explore a trial in 3D</strong><small>Follow a patient or choose a role.</small></a><a data-bp=\"film\" href=\"Explore.html?film=1\"><strong>Watch the 90-second film</strong><small>Take a guided tour of the original clinic.</small></a><a data-bp=\"stills\" href=\"Harbour.html?stills=1\"><strong>Use the low-data version</strong><small>Follow the story with still images.</small></a><a data-bp=\"illustrated\" href=\"Clinic.html\"><strong>Illustrated clinic</strong><small>Explore five chapters in pictures.</small></a><a data-bp=\"community\" href=\"Population.html\"><strong>Explore the community</strong><small>Examine access in a fictional population.</small></a><a data-bp=\"policy\" href=\"Hearing.html\"><strong>Join a policy hearing</strong><small>Consider service costs and inequalities.</small></a><a data-bp=\"game\" href=\"Explore.html?game=1\"><strong>Play the strategy game</strong><small>Make decisions under pressure.</small></a></section></div><p>The planning tools and virtual experiences use hypothetical scenarios.</p></dialog>")
    menu=document.getElementById('bp-menu')
    menu.querySelectorAll('a[data-bp]').forEach(a=>{
      if (prefix) a.setAttribute('href',prefix+a.getAttribute('href'))
    })
    menu.querySelector('button').addEventListener('click',()=>menu.close())
    menu.addEventListener('click',e=>{
      if (e.target.closest('a[href]')) {menu.close();return}
      if (e.target!==menu) return
      const r=menu.getBoundingClientRect()
      if (e.clientX<r.left || e.clientX>r.right || e.clientY<r.top || e.clientY>r.bottom) menu.close()
    })
    menu.addEventListener('close',()=>{
      trigger.setAttribute('aria-expanded','false')
      trigger.focus({preventScroll:true})
      window.removeEventListener('resize',place)
    })
    // Keep Escape and game shortcuts local to the top dialog.
    window.addEventListener('keydown',e=>{
      if (!menu.open) return
      e.stopImmediatePropagation()
      if (e.key==='Escape') {e.preventDefault();menu.close()}
    },true)
    window.addEventListener('pageshow',e=>{if (e.persisted && menu.open) menu.close()})
  }
  nav.addEventListener('click',e=>{
    const button=e.target.closest('button[data-menu]')
    if (!button) return
    e.preventDefault()
    e.stopPropagation()
    if (!menu) createMenu()
    trigger=button
    const tool=desk?.open && desk.querySelector('[data-tool][aria-current]')?.dataset.tool
    for (const a of menu.querySelectorAll('a[data-bp]')) {
      const current=review ? a.dataset.bp===page :
        desk?.open ? tool==='simulation' && a.dataset.bp==='simulate' :
        desk ? a.dataset.bp===(params.get('stills')==='1'?'stills':'world') : a.href===location.href
      if (current) a.setAttribute('aria-current','page')
      else a.removeAttribute('aria-current')
    }
    const kind=button.dataset.menu
    menu.className='bp-'+kind
    menu.querySelector('#bp-caption').textContent={tools:'Trial tools',results:'Results',all:'Menu'}[kind]
    button.setAttribute('aria-expanded','true')
    menu.showModal()
    menu.scrollTop=0
    place()
    window.addEventListener('resize',place)
  })
})()
