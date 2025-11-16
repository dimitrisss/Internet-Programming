
/* Tasks page logic (jQuery + localStorage) */
(function($){
  'use strict';
  const K = window.DWAF.STORAGE_KEYS;

  function loadTasks(){
    return JSON.parse(localStorage.getItem(K.tasks) || '[]');
  }
  function saveTasks(tasks){
    localStorage.setItem(K.tasks, JSON.stringify(tasks));
    updateSummary(tasks);
  }
  function updateSummary(tasks){
    $('#sum-total').text(tasks.length);
    const completed = tasks.filter(t => t.completed).length;
    $('#sum-completed').text(completed);
    $('#sum-pending').text(tasks.length - completed);
  }

  function row(t){
    const tr = $('<tr>').attr('data-id', t.id).toggleClass('completed', t.completed);
    tr.append($('<td>').text(t.name));
    tr.append($('<td>').text(t.desc || '—'));
    tr.append($('<td>').text(t.due));
    tr.append($('<td>').html(`<span class="priority-pill priority-${t.priority}">${t.priority}</span>`));
    tr.append($('<td>').text(t.completed ? 'Completed' : 'Pending'));
    const actions = $('<td class="text-end">');
    actions.append(`<button class="btn btn-sm btn-success me-1 btn-complete" aria-label="Mark completed"><i class="bi bi-check2-circle"></i></button>`);
    actions.append(`<button class="btn btn-sm btn-outline-secondary me-1 btn-edit" data-bs-toggle="modal" data-bs-target="#editModal" aria-label="Edit"><i class="bi bi-pencil"></i></button>`);
    actions.append(`<button class="btn btn-sm btn-outline-danger btn-delete" aria-label="Delete"><i class="bi bi-trash"></i></button>`);
    tr.append(actions);
    return tr;
  }

  function render(){
    const tasks = applySortAndFilters(loadTasks());
    const $tbody = $('#tasks-tbody').empty();
    tasks.forEach(t => $tbody.append(row(t)));
    updateSummary(loadTasks());
  }

  function applySortAndFilters(tasks){
    const status = $('#filter-status').val();
    const priority = $('#filter-priority').val();
    const sortBy = $('#sort-by').val();

    let list = tasks.slice();
    if(status !== 'all'){
      list = list.filter(t => (status === 'completed') ? t.completed : !t.completed);
    }
    if(priority !== 'all'){
      list = list.filter(t => t.priority === priority);
    }
    if(sortBy === 'due'){
      list.sort((a,b) => (a.due || '').localeCompare(b.due || ''));
    } else if (sortBy === 'name'){
      list.sort((a,b) => a.name.localeCompare(b.name));
    }
    return list;
  }

  // Form submit (add)
  $('#task-form').on('submit', function(e){
    e.preventDefault();
    const form = this;
    form.classList.add('was-validated');
    if(!form.checkValidity()) return;

    const tasks = loadTasks();
    const t = {
      id: crypto.randomUUID(),
      name: $('#task-name').val().trim(),
      desc: $('#task-desc').val().trim(),
      due: $('#task-due').val(),
      priority: $('#task-priority').val(),
      completed: false
    };
    tasks.push(t);
    saveTasks(tasks);
    render();
    window.DWAF.pushActivity(`Added: "${t.name}" (${t.priority})`);
    form.reset();
    form.classList.remove('was-validated');
  });

  // Complete
  $(document).on('click', '.btn-complete', function(){
    const id = $(this).closest('tr').data('id');
    const tasks = loadTasks();
    const t = tasks.find(x => x.id === id);
    if(t){ t.completed = !t.completed; saveTasks(tasks); render(); window.DWAF.pushActivity(`${t.completed ? 'Completed' : 'Reopened'}: "${t.name}"`); }
  });

  // Edit open
  $(document).on('click', '.btn-edit', function(){
    const id = $(this).closest('tr').data('id');
    const t = loadTasks().find(x => x.id === id);
    if(!t) return;
    $('#edit-id').val(t.id);
    $('#edit-name').val(t.name);
    $('#edit-desc').val(t.desc);
    $('#edit-due').val(t.due);
    $('#edit-priority').val(t.priority);
  });

  // Edit submit
  $('#edit-form').on('submit', function(e){
    e.preventDefault();
    const form = this;
    form.classList.add('was-validated');
    if(!form.checkValidity()) return;

    const id = $('#edit-id').val();
    const tasks = loadTasks();
    const idx = tasks.findIndex(x => x.id === id);
    if(idx>-1){
      tasks[idx].name = $('#edit-name').val().trim();
      tasks[idx].desc = $('#edit-desc').val().trim();
      tasks[idx].due = $('#edit-due').val();
      tasks[idx].priority = $('#edit-priority').val();
      saveTasks(tasks);
      render();
      window.DWAF.pushActivity(`Edited: "${tasks[idx].name}"`);
      bootstrap.Modal.getInstance(document.getElementById('editModal')).hide();
    }
  });

  // Delete
  $(document).on('click', '.btn-delete', function(){
    const id = $(this).closest('tr').data('id');
    let tasks = loadTasks();
    const t = tasks.find(x => x.id === id);
    if(!t) return;
    if(confirm(`Delete "${t.name}"?`)){
      tasks = tasks.filter(x => x.id !== id);
      saveTasks(tasks);
      render();
      window.DWAF.pushActivity(`Deleted: "${t.name}"`);
    }
  });

  // Filters/sorts
  $('#filter-status, #filter-priority, #sort-by').on('change', render);

  // Initial
  render();

  // Expose for analytics
  window.DWAF.getTasks = loadTasks;

})(jQuery);
