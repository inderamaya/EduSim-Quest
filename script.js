let balance = 20;
let avatarName = "";
let currentMission = "";
let earnedBadges = new Set();

function goTo(screenId) {
  document.querySelectorAll(".screen").forEach(s => s.classList.remove("active"));
  document.getElementById(screenId).classList.add("active");
  updateDashboard();

  if (screenId === "complete") {
    document.getElementById("final-balance").textContent = balance;
    displayBadges();
  }
}

function updateDashboard() {
  const balanceSpan = document.getElementById("balance");
  if (balanceSpan) balanceSpan.textContent = balance;
}

function selectAvatar(name) {
  avatarName = name;
  document.getElementById("cert-name").textContent = name;
  goTo("map");
}

// Sound Placeholders
function playStart() { console.log("Sound: Start Mission"); }
function playCorrect() { console.log("Sound: Correct Answer"); }
function playWrong() { console.log("Sound: Try Again"); }
function playComplete() { console.log("Sound: Mission Complete"); }

// Game Logic
function correctChoice(badge, nextScreen) {
  playCorrect();
  if (badge) earnedBadges.add(badge);
  document.getElementById("correct-msg").textContent = "Tahniah! Pilihan kamu menunjukkan perancangan wang yang baik.";
  document.getElementById("earned-badge").textContent = badge || "Tiada";
  document.getElementById("next-btn").onclick = () => goTo(nextScreen);
  goTo("feedback-correct");
}

function wrongChoice(msg) {
  playWrong();
  document.getElementById("wrong-msg").textContent = msg;
  goTo("feedback-wrong");
}

function goBackToMission() {
  // Simple way to go back to the last mission
  const activeScreens = ["mission1", "mission2", "mission3", "mission4", "mission5", "mission6", "ithink", "kbat"];
  // This logic is a bit flawed because we are already on feedback-wrong.
  // We need to track currentMission.
  goTo(currentMission || "map");
}

function buyItem(cost, itemName, badge) {
  if (balance >= cost) {
    balance -= cost;
    earnedBadges.add(badge);
    document.getElementById("correct-msg").textContent = `Kamu telah membeli ${itemName} dengan harga RM${cost}.`;
    document.getElementById("earned-badge").textContent = badge;
    document.getElementById("next-btn").onclick = () => goTo("map");
    playCorrect();
    goTo("feedback-correct");
  } else {
    wrongChoice("Wang kamu tidak cukup untuk membeli barang ini!");
  }
}

// Mission tracking
document.querySelectorAll('.map-point, .secondary').forEach(btn => {
  btn.addEventListener('click', function() {
    const onclickAttr = this.getAttribute('onclick');
    if (onclickAttr && onclickAttr.includes('goTo')) {
      const match = onclickAttr.match(/'([^']+)'/);
      if (match) currentMission = match[1];
    }
  });
});

// Drag and Drop for i-Think
function allowDrop(ev) {
  ev.preventDefault();
}

function drag(ev) {
  ev.dataTransfer.setData("text", ev.target.id);
}

function drop(ev) {
  ev.preventDefault();
  var data = ev.dataTransfer.getData("text");
  ev.target.appendChild(document.getElementById(data));
}

function checkIThink() {
  const keperluanZone = document.getElementById("drop-keperluan");
  const kehendakZone = document.getElementById("drop-kehendak");

  let correctCount = 0;
  keperluanZone.querySelectorAll(".draggable").forEach(item => {
    if (item.dataset.type === "keperluan") correctCount++;
  });
  kehendakZone.querySelectorAll(".draggable").forEach(item => {
    if (item.dataset.type === "kehendak") correctCount++;
  });

  if (correctCount === 8) {
    correctChoice("Pakar Klasifikasi", "map");
  } else {
    wrongChoice("Sesetengah barangan diletakkan di kategori yang salah. Cuba lagi!");
  }
}

// KBAT Challenge
const kbatInputs = ["kbat-sarapan", "kbat-kantin", "kbat-alat-tulis", "kbat-kehendak", "kbat-simpanan"];
kbatInputs.forEach(id => {
  document.getElementById(id).addEventListener("input", calculateKBAT);
});

function calculateKBAT() {
  let total = 0;
  kbatInputs.forEach(id => {
    total += parseFloat(document.getElementById(id).value) || 0;
  });
  document.getElementById("kbat-total").textContent = total;
}

function checkKBAT() {
  const total = parseFloat(document.getElementById("kbat-total").textContent);
  const simpanan = parseFloat(document.getElementById("kbat-simpanan").value) || 0;

  if (total === 20 && simpanan > 0) {
    correctChoice("Perancang Hebat", "6c");
  } else if (total !== 20) {
    wrongChoice("Jumlah perbelanjaan dan simpanan mesti tepat RM20.");
  } else {
    wrongChoice("Kamu perlu mempunyai sekurang-kurangnya sedikit simpanan!");
  }
}

// Reflection
function reflect(choice) {
  const msg = document.getElementById("reflection-msg");
  if (choice === 'ya') {
    msg.textContent = "Bagus! Teruskan amalan bijak wang ini.";
  } else if (choice === 'tidak') {
    msg.textContent = "Jangan risau, kamu boleh cuba lagi untuk lebih mahir.";
  } else {
    msg.textContent = "Latihan akan membantu kamu menjadi lebih bijak!";
  }
  document.getElementById("final-btn").style.display = "inline-block";
}

// Display Badges in Certificate
function displayBadges() {
  const container = document.getElementById("earned-badges-display");
  container.innerHTML = "";
  earnedBadges.forEach(badgeName => {
    const badgeDiv = document.createElement("div");
    badgeDiv.className = "badge earned";
    badgeDiv.textContent = badgeName;
    container.appendChild(badgeDiv);
  });
  playComplete();
}
