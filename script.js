let balance = 20;
let selectedAvatar = "";

function goTo(screenId) {
  document.querySelectorAll(".screen").forEach(screen => {
    screen.classList.remove("active");
  });

  document.getElementById(screenId).classList.add("active");

  if (screenId === "complete") {
    document.getElementById("finalBalance").textContent = balance;
  }

  updateBalance();
}

function selectAvatar(name) {
  selectedAvatar = name;
  document.getElementById("avatarName").textContent =
    "Avatar dipilih: " + selectedAvatar;
  goTo("map");
}

function updateBalance() {
  const balanceDisplay = document.getElementById("balance");
  if (balanceDisplay) {
    balanceDisplay.textContent = balance;
  }
}

function correct(nextScreen) {
  document.getElementById("feedbackTitle").textContent = "Tahniah! Pilihan Bijak";
  document.getElementById("feedbackText").textContent =
    "Pilihan kamu menunjukkan perancangan wang yang baik.";
  goTo(nextScreen);
}

function wrong() {
  document.getElementById("feedbackTitle").textContent = "Cuba Lagi";
  document.getElementById("feedbackText").textContent =
    "Fikir semula. Bezakan keperluan dan kehendak sebelum membuat pilihan.";
  goTo("feedback");
}

function buyItem(cost, itemName) {
  if (balance - cost < 0) {
    document.getElementById("feedbackTitle").textContent = "Wang Tidak Cukup";
    document.getElementById("feedbackText").textContent =
      "Kamu tidak mempunyai baki wang yang mencukupi.";
    goTo("feedback");
    return;
  }

  balance -= cost;
  updateBalance();

  document.getElementById("feedbackTitle").textContent = "Pilihan Direkodkan";
  document.getElementById("feedbackText").textContent =
    "Kamu memilih " + itemName + ". Baki wang kamu ialah RM" + balance + ".";
  goTo("feedback");
}

function badSpending() {
  document.getElementById("feedbackTitle").textContent = "Fikir Semula";
  document.getElementById("feedbackText").textContent =
    "Adakah pilihan ini keperluan atau kehendak? Cuba pilih pilihan yang lebih bijak.";
  goTo("feedback");
}

function restart() {
  balance = 20;
  selectedAvatar = "";
  updateBalance();
  goTo("cover");
}
