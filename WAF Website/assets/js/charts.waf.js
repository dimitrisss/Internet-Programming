
window.TasksChart = (function(){
  let chart;
  function init(canvasId){
    const ctx = document.getElementById(canvasId);
    chart = new Chart(ctx, { type:'bar', data:{ labels:['P1','P2','P3','P4','P5'], datasets:[{ label:'Tasks', data:[0,0,0,0,0] }] }, options:{ plugins:{ legend:{ labels:{ color:'#e8eef9' } } }, scales:{ x:{ ticks:{ color:'#e8eef9' }, grid:{ color:'#1e293b'} }, y:{ ticks:{ color:'#e8eef9' }, grid:{ color:'#1e293b'} } } } });
  }
  function update(tasks){
    const counts=[0,0,0,0,0];
    tasks.forEach(t=>{ const i=(t.priority||3)-1; if(i>=0&&i<5) counts[i]++; });
    if(chart){ chart.data.datasets[0].data = counts; chart.update(); }
  }
  return { init, update };
})();