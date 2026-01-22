const statuses = ['Todo', 'In Progress', 'Review', 'Done'];

const projects = [
  { id: 'p1', name: 'Atlas Redesign', description: 'Refine IA and front-end for Atlas.' },
  { id: 'p2', name: 'Beacon Mobile', description: 'Ship MVP of the Beacon mobile app.' },
  { id: 'p3', name: 'Nova Data', description: 'Data pipeline improvements and governance.' }
];

let tasks = [
  { id: 't1', projectId: 'p1', title: 'Audit navigation', assignee: 'Jamie', status: 'Todo' },
  { id: 't2', projectId: 'p1', title: 'Prototype dashboard', assignee: 'Alex', status: 'In Progress' },
  { id: 't3', projectId: 'p1', title: 'Review metrics spec', assignee: 'Morgan', status: 'Review' },
  { id: 't4', projectId: 'p2', title: 'Integrate push notifications', assignee: 'Taylor', status: 'In Progress' },
  { id: 't5', projectId: 'p2', title: 'Finalize onboarding copy', assignee: 'Casey', status: 'Todo' },
  { id: 't6', projectId: 'p3', title: 'Define data contracts', assignee: 'Riley', status: 'Review' },
  { id: 't7', projectId: 'p3', title: 'Instrument observability', assignee: 'Jordan', status: 'Todo' }
];

let currentProjectId = projects[0].id;
let selectedTaskId = null;

const els = {
  projectList: document.getElementById('project-list'),
  board: document.getElementById('board'),
  detailBody: document.getElementById('detail-body'),
  createForm: document.getElementById('create-task'),
  showCreate: document.getElementById('show-create'),
  cancelCreate: document.getElementById('cancel-create'),
  titleInput: document.getElementById('title-input'),
  assigneeInput: document.getElementById('assignee-input'),
  statusInput: document.getElementById('status-input')
};

renderProjectList();
renderBoard();
renderDetail();
wireCreateForm();

function renderProjectList() {
  els.projectList.innerHTML = '';
  projects.forEach((project) => {
    const btn = document.createElement('button');
    btn.className = 'project' + (project.id === currentProjectId ? ' active' : '');
    btn.innerHTML = `<div><strong>${project.name}</strong></div><p class="hint">${project.description}</p>`;
    btn.addEventListener('click', () => {
      currentProjectId = project.id;
      selectedTaskId = null;
      renderProjectList();
      renderBoard();
      renderDetail();
    });
    els.projectList.appendChild(btn);
  });
}

function renderBoard() {
  els.board.innerHTML = '';
  const projectTasks = tasks.filter((t) => t.projectId === currentProjectId);

  statuses.forEach((status) => {
    const column = document.createElement('div');
    column.className = 'column';

    const header = document.createElement('div');
    header.className = 'column-header';
    const count = projectTasks.filter((t) => t.status === status).length;
    header.innerHTML = `<span>${status}</span><span class="badge">${count}</span>`;
    column.appendChild(header);

    projectTasks
      .filter((t) => t.status === status)
      .forEach((task) => {
        const card = document.createElement('div');
        card.className = 'card' + (task.id === selectedTaskId ? ' active' : '');
        card.dataset.id = task.id;
        card.innerHTML = `
          <div class="title">${task.title}</div>
          <div class="meta">
            <span class="pill">${task.status}</span>
            <span>•</span>
            <span>${task.assignee}</span>
          </div>
        `;

        const controls = document.createElement('div');
        controls.className = 'controls';
        const left = document.createElement('button');
        left.textContent = '← Move left';
        left.disabled = statuses.indexOf(task.status) === 0;
        left.addEventListener('click', (e) => {
          e.stopPropagation();
          moveTask(task.id, -1);
        });

        const right = document.createElement('button');
        right.textContent = 'Move right →';
        right.disabled = statuses.indexOf(task.status) === statuses.length - 1;
        right.addEventListener('click', (e) => {
          e.stopPropagation();
          moveTask(task.id, 1);
        });

        controls.append(left, right);
        card.appendChild(controls);

        card.addEventListener('click', () => {
          selectedTaskId = task.id;
          renderBoard();
          renderDetail();
        });

        column.appendChild(card);
      });

    els.board.appendChild(column);
  });
}

function renderDetail() {
  const task = tasks.find((t) => t.id === selectedTaskId);
  if (!task) {
    els.detailBody.className = 'detail-body empty';
    els.detailBody.innerHTML = '<p class="hint">No task selected. Choose a task from the board.</p>';
    return;
  }

  els.detailBody.className = 'detail-body';
  const project = projects.find((p) => p.id === task.projectId);

  els.detailBody.innerHTML = `
    <div class="meta-row"><span>${project.name}</span><span class="pill">${task.status}</span></div>
    <div class="field">
      <label for="detail-title">Title</label>
      <input id="detail-title" value="${task.title}" />
    </div>
    <div class="field">
      <label for="detail-assignee">Assignee</label>
      <input id="detail-assignee" value="${task.assignee}" />
    </div>
    <div class="field">
      <label for="detail-status">Status</label>
      <div class="status-select">
        <select id="detail-status">
          ${statuses.map((s) => `<option value="${s}" ${s === task.status ? 'selected' : ''}>${s}</option>`).join('')}
        </select>
        <button id="detail-save" class="primary">Save changes</button>
      </div>
    </div>
  `;

  document.getElementById('detail-save').addEventListener('click', () => {
    const updated = {
      title: document.getElementById('detail-title').value.trim(),
      assignee: document.getElementById('detail-assignee').value.trim(),
      status: document.getElementById('detail-status').value
    };
    applyTaskUpdate(task.id, updated);
  });
}

function wireCreateForm() {
  els.showCreate.addEventListener('click', () => {
    els.createForm.classList.remove('hidden');
    els.titleInput.focus();
  });

  els.cancelCreate.addEventListener('click', () => {
    els.createForm.classList.add('hidden');
    els.titleInput.value = '';
    els.assigneeInput.value = '';
    els.statusInput.value = 'Todo';
  });

  els.createForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const title = els.titleInput.value.trim();
    const assignee = els.assigneeInput.value.trim();
    const status = els.statusInput.value;
    if (!title || !assignee) return;

    const newTask = {
      id: `t${Date.now()}`,
      projectId: currentProjectId,
      title,
      assignee,
      status
    };
    tasks.push(newTask);
    selectedTaskId = newTask.id;
    els.createForm.classList.add('hidden');
    els.titleInput.value = '';
    els.assigneeInput.value = '';
    els.statusInput.value = 'Todo';
    renderBoard();
    renderDetail();
  });
}

function moveTask(taskId, direction) {
  const task = tasks.find((t) => t.id === taskId);
  if (!task) return;
  const idx = statuses.indexOf(task.status);
  const next = idx + direction;
  if (next < 0 || next >= statuses.length) return;
  task.status = statuses[next];
  renderBoard();
  renderDetail();
}

function applyTaskUpdate(taskId, updates) {
  const task = tasks.find((t) => t.id === taskId);
  if (!task) return;
  task.title = updates.title || task.title;
  task.assignee = updates.assignee || task.assignee;
  task.status = updates.status;
  renderBoard();
  renderDetail();
}
