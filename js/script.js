const taskInput = document.getElementById("taskInput");
const dateInput = document.getElementById("dateInput");
const addBtn = document.getElementById("addBtn");
const taskList = document.getElementById("taskList");
const deleteAllBtn = document.getElementById("deleteAllBtn");
const filterButtons = document.querySelectorAll(".filter");

let tasks = [];
let currentFilter = "all"; 

function renderTasks() {
  taskList.innerHTML = "";

  // Filter data
  let filteredTasks = tasks;
  if (currentFilter === "completed") {
    filteredTasks = tasks.filter(t => t.selesai);
  } else if (currentFilter === "pending") {
    filteredTasks = tasks.filter(t => !t.selesai);
  }

  
  if (filteredTasks.length === 0) {
    taskList.innerHTML = "<li>Tidak ada kegiatan.</li>";
    return;
  }

  // Tampilkan daftar
  filteredTasks.forEach((task, index) => {
    const li = document.createElement("li");
    li.classList.add("task");
    if (task.selesai) li.classList.add("selesai");

    li.innerHTML = `
      <div>
        <span>${task.nama}</span>
        <small>${task.tanggal ? `📅 ${task.tanggal}` : ""}</small>
      </div>
      <div class="actions">
        <button onclick="toggleTask(${index})">${task.selesai ? "Batal" : "Selesai"}</button>
        <button class="danger" onclick="deleteTask(${index})">Hapus</button>
      </div>
    `;

    taskList.appendChild(li);
  });
}

// ====== Tambah Kegiatan ======
function addTask() {
  const nama = taskInput.value.trim();
  const tanggal = dateInput.value;

  if (nama === "") {
    alert("⚠️ Harap isi nama kegiatan terlebih dahulu!");
    return;
  }

  tasks.push({ nama, tanggal, selesai: false });

  taskInput.value = "";
  dateInput.value = "";

  renderTasks();
}

// ====== Tandai selesai / batal ======
function toggleTask(index) {
  tasks[index].selesai = !tasks[index].selesai;
  renderTasks();
}

// ====== Hapus satu kegiatan ======
function deleteTask(index) {
  tasks.splice(index, 1);
  renderTasks();
}

// ====== Hapus semua kegiatan ======
function deleteAll() {
  if (confirm("Yakin ingin menghapus semua kegiatan?")) {
    tasks = [];
    renderTasks();
  }
}


filterButtons.forEach(btn => {
  btn.addEventListener("click", () => {
    document.querySelector(".filter.active")?.classList.remove("active");
    btn.classList.add("active");
    currentFilter = btn.getAttribute("data-filter");
    renderTasks();
  });
});


addBtn.addEventListener("click", addTask);
deleteAllBtn.addEventListener("click", deleteAll);


renderTasks();
