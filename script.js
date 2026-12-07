document.querySelectorAll("[data-copy]").forEach(b=>b.onclick=()=>{
  navigator.clipboard.writeText(b.dataset.copy).then(()=>{const t=b.textContent;b.textContent="Copied";setTimeout(()=>b.textContent=t,1500)})
})
