
window.LatestActivity = (function(){
  function toTime(ts){ try{ return new Date(ts*1000).toLocaleTimeString(); }catch{ return '—'; } }
  function mount(listSel, btnSel){
    async function refresh(){
      try{
        const list = await window.WafApi.ndjson();
        updateList(listSel, list);
      }catch(e){ console.warn('latest activity error', e); }
    }
    refresh(); if(btnSel) $(btnSel).on('click', refresh);
    setInterval(refresh, 6000);
  }
  function updateList(listSel, list){
    const $ul = $(listSel).empty();
    list.slice(0,15).forEach(ev=>{
      const li = $(`<li class="list-group-item d-flex justify-content-between align-items-start">
        <div class="ms-2 me-auto">
          <div class="fw-bold">${(ev.action||'UNKNOWN')}</div>
          <div class="small subtle">${(ev.site||'default')} · ${(ev.path||'/')} · ${(ev.ip||'')}</div>
        </div>
        <span class="badge rounded-pill badge-soft">${toTime(ev.ts||0)}</span>
      </li>`);
      $ul.append(li);
    });
  }
  function renderCharts(list, donutId, lineId, sizeSel){
    const actions = {}; const byMinute = {};
    list.forEach(ev=>{
      const a = (ev.action||'UNKNOWN').toUpperCase();
      actions[a] = (actions[a]||0)+1;
      const d = new Date((ev.ts||0)*1000); if(isNaN(d)) return;
      const key = d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')+' '+String(d.getHours()).padStart(2,'0')+':'+String(d.getMinutes()).padStart(2,'0');
      if(!byMinute[key]) byMinute[key]={allow:0, block:0};
      const isAllow = a.startsWith('ALLOW');
      const isRep = a.startsWith('REPUTATION') || a.includes('BLOCK') || a.includes('SQLI') || a.includes('XSS') || a.includes('CAPTCHA') || a.includes('RATE_LIMIT') || a.includes('LOCKED');
      if(isAllow) byMinute[key].allow++; else if(isRep) byMinute[key].block++;
    });
    const labels = Object.keys(actions); const values = labels.map(k=>actions[k]);
    $(sizeSel).text('n='+values.reduce((a,b)=>a+b,0));

    if(!window._chartActions){
      window._chartActions = new Chart(document.getElementById(donutId), { type:'doughnut', data:{ labels, datasets:[{ data: values }] }, options:{ plugins:{ legend:{ labels:{ color:'#e8eef9' } } } } });
    }else{
      _chartActions.data.labels = labels; _chartActions.data.datasets[0].data = values; _chartActions.update();
    }
    const tLabels = Object.keys(byMinute).sort();
    const allowSeries = tLabels.map(k=>byMinute[k].allow);
    const blockSeries = tLabels.map(k=>byMinute[k].block);
    if(!window._chartTimeline){
      window._chartTimeline = new Chart(document.getElementById(lineId), { type:'line', data:{ labels:tLabels, datasets:[{label:'Allows', data:allowSeries},{label:'Blocks', data:blockSeries}] }, options:{ scales:{ x:{ ticks:{ color:'#e8eef9' }, grid:{ color:'#1e293b'} }, y:{ ticks:{ color:'#e8eef9' }, grid:{ color:'#1e293b'} }}, plugins:{ legend:{ labels:{ color:'#e8eef9' } } } } });
    }else{
      _chartTimeline.data.labels = tLabels; _chartTimeline.data.datasets[0].data = allowSeries; _chartTimeline.data.datasets[1].data = blockSeries; _chartTimeline.update();
    }
  }
  return { mount, updateList, renderCharts };
})();