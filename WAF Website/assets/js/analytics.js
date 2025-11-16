
/* Build charts from localStorage tasks */
(function(){
  function getCounts(){
    const tasks = (window.DWAF?.getTasks?.() || JSON.parse(localStorage.getItem('dwaf_tasks')||'[]'));
    const completed = tasks.filter(t => t.completed).length;
    const pending = tasks.length - completed;
    const byPriority = { High: 0, Medium: 0, Low: 0 };
    tasks.forEach(t => { if(byPriority[t.priority] !== undefined) byPriority[t.priority]++; });
    return { completed, pending, byPriority };
  }
  const { completed, pending, byPriority } = getCounts();

  // Chart: Completed vs Pending
  const ctx1 = document.getElementById('chart-status');
  if(ctx1){
    new Chart(ctx1, {
      type: 'bar',
      data: {
        labels: ['Completed', 'Pending'],
        datasets: [{ label: 'Tasks', data: [completed, pending] }]
      },
      options: { responsive: true, plugins: { legend: { display: false } } }
    });
  }
  // Chart: Priorities
  const ctx2 = document.getElementById('chart-priority');
  if(ctx2){
    new Chart(ctx2, {
      type: 'pie',
      data: {
        labels: ['High','Medium','Low'],
        datasets: [{ label: 'By Priority', data: [byPriority.High, byPriority.Medium, byPriority.Low] }]
      },
      options: { responsive: true }
    });
  }
})();
