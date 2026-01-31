// ===== ポイント管理 =====
function getPoints() {
  return Number(localStorage.getItem("points") || 0);
}
function setPoints(p) {
  localStorage.setItem("points", p);
}

// 「今日はここまで」ボタン
const stopBtn = document.getElementById("stopToday");
if (stopBtn) {
  stopBtn.addEventListener("click", () => {
    let points = getPoints();
    points++;
    setPoints(points);

    alert(`今日はえらい！\n現在のポイント：${points}`);

    // 10ポイントごとのボーナス動画解放
    const lastBonus = Number(localStorage.getItem("lastBonus") || 0);
    if (Math.floor(points / 10) > lastBonus) {
      localStorage.setItem("lastBonus", Math.floor(points / 10));
    }

    // 50ポイントで特別権利解放
    if (points >= 50) {
      localStorage.setItem("specialUnlocked", "true");
    }

    // index.html に戻る
    location.href = "index.html";
  });
}

// index.html 側の表示
const pointArea = document.getElementById("pointArea");
if (pointArea) {
  const points = getPoints();
  pointArea.innerText = `🌟 ポイント：${points} / 50`;
}

// ボーナス動画表示
const bonusArea = document.getElementById("bonusArea");
if (bonusArea) {
  bonusArea.innerHTML = "";
  const lastBonus = Number(localStorage.getItem("lastBonus") || 0);
  for (let i = 1; i <= lastBonus; i++) {
    bonusArea.innerHTML += `
      <h3>🎉 ${i*10}ポイントボーナス動画</h3>
      <ul>
        <li><a href="bonus${i}_1.html">ボーナス動画①</a></li>
        <li><a href="bonus${i}_2.html">ボーナス動画②</a></li>
        <li><a href="bonus${i}_3.html">ボーナス動画③</a></li>
        <li><a href="bonus${i}_4.html">ボーナス動画④</a></li>
        <li><a href="bonus${i}_5.html">ボーナス動画⑤</a></li>
      </ul>
    `;
  }
}

// 50ポイント特別権利表示
const specialArea = document.getElementById("specialArea");
if (specialArea && localStorage.getItem("specialUnlocked") === "true") {
  specialArea.innerHTML = `
    <h2>🌟 スペシャル権利！</h2>
    <p>登録チャンネルの動画5本解禁！</p>
    <ul>
      <li><a href="special1.html">特別動画①</a></li>
      <li><a href="special2.html">特別動画②</a></li>
      <li><a href="special3.html">特別動画③</a></li>
      <li><a href="special4.html">特別動画④</a></li>
      <li><a href="special5.html">特別動画⑤</a></li>
    </ul>
  `;
}
