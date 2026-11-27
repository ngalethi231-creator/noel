const snow = document.getElementById('snow');
for (let i = 0; i < 55; i++) {
  const flake = document.createElement('span');
  flake.className = 'flake';
  flake.textContent = Math.random() > 0.5 ? '❄' : '·';
  flake.style.left = Math.random() * 100 + '%';
  flake.style.fontSize = (8 + Math.random() * 13) + 'px';
  flake.style.animationDuration = (7 + Math.random() * 12) + 's';
  flake.style.animationDelay = (-Math.random() * 18) + 's';
  flake.style.setProperty('--drift', (Math.random() * 140 - 70) + 'px');
  snow.appendChild(flake);
}

const gifts = [
  {emoji:'🎄', title:'Chúc mừng Giáng sinh!', text:'Chúc em có một mùa Noel thật ấm áp, được ở bên những người mình yêu thương, nhận thật nhiều niềm vui và luôn nở nụ cười. Merry Christmas nhé!'},
  {emoji:'⭐', title:'Em làm tốt hơn em nghĩ đấy!', text:'Đừng quá áp lực khi mọi thứ chưa hoàn hảo. Cứ kiên trì, chăm chỉ và tin vào bản thân. Mỗi bước tiến nhỏ hôm nay đều đang đưa em đến gần mục tiêu hơn.'},
  {emoji:'🎆', title:'Một năm mới thật rực rỡ!', text:'Chúc em năm 2027 nhiều sức khỏe, may mắn, học tập tiến bộ và đủ dũng khí để thử sức với những điều mới. Mong những điều tốt đẹp sẽ tìm đến em!'}
];
const modal = document.getElementById('giftModal');
document.querySelectorAll('.gift-card').forEach(card => card.addEventListener('click', () => {
  const gift = gifts[Number(card.dataset.gift)];
  document.getElementById('modalEmoji').textContent = gift.emoji;
  document.getElementById('modalTitle').textContent = gift.title;
  document.getElementById('modalText').textContent = gift.text;
  modal.classList.add('show');
}));
function closeModal(){ modal.classList.remove('show'); }
document.getElementById('modalClose').addEventListener('click', closeModal);
document.getElementById('modalOk').addEventListener('click', closeModal);
modal.addEventListener('click', e => { if(e.target === modal) closeModal(); });
document.addEventListener('keydown', e => { if(e.key === 'Escape') closeModal(); });

const toast = document.getElementById('toast');
let toastTimer;
function showToast(message){
  toast.textContent = message; toast.classList.add('show');
  clearTimeout(toastTimer); toastTimer = setTimeout(() => toast.classList.remove('show'), 2600);
}

// Lời chúc được lưu cục bộ trên trình duyệt hiện tại, không gửi lên máy chủ.
const STORAGE_KEY = 'anhHuyNoelWishes2026';
const wishList = document.getElementById('wishList');
function loadWishes(){
  let wishes = [];
  try { wishes = JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]'); } catch(e) {}
  wishList.replaceChildren();
  if(!wishes.length){
    const empty = document.createElement('p'); empty.className = 'empty-state';
    empty.textContent = 'Chưa có lời chúc nào. Hãy là người đầu tiên nhé!';
    wishList.appendChild(empty); return;
  }
  wishes.slice().reverse().forEach(w => {
    const item = document.createElement('article'); item.className = 'wish-item';
    const name = document.createElement('strong'); name.textContent = w.name;
    const type = document.createElement('small'); type.textContent = '· ' + w.type;
    const message = document.createElement('p'); message.textContent = w.message;
    item.append(name, type, message); wishList.appendChild(item);
  });
}
document.getElementById('wishForm').addEventListener('submit', e => {
  e.preventDefault();
  const name = document.getElementById('studentName').value.trim();
  const type = document.getElementById('wishType').value;
  const message = document.getElementById('wishMessage').value.trim();
  if(!name || !message) return;
  let wishes = [];
  try { wishes = JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]'); } catch(e) {}
  wishes.push({name, type, message, date:Date.now()});
  try { localStorage.setItem(STORAGE_KEY, JSON.stringify(wishes.slice(-50))); }
  catch(e) { showToast('Trình duyệt không thể lưu lời chúc.'); return; }
  e.target.reset(); loadWishes(); showToast('Đã lưu lời chúc trên thiết bị này 💛');
});
document.getElementById('clearWishes').addEventListener('click', () => {
  if(confirm('Bạn có chắc muốn xóa các lời chúc đã lưu trên thiết bị này?')){
    localStorage.removeItem(STORAGE_KEY); loadWishes(); showToast('Đã xóa lời chúc.');
  }
});
loadWishes();


// Nhạc nền Christmas Lofi từ file MP3 trong thư mục music.
const christmasMusic = new Audio("music/christmas-lofi.mp3");
christmasMusic.loop = true;
christmasMusic.volume = 0.5; // Âm lượng từ 0.0 đến 1.0

const soundBtn = document.getElementById("soundBtn");

soundBtn.addEventListener("click", async () => {
  if (christmasMusic.paused) {
    try {
      await christmasMusic.play();
      soundBtn.innerHTML = '♫ <span>Nhạc: bật</span>';
    } catch (error) {
      showToast("Chưa tìm thấy file nhạc hoặc trình duyệt không phát được.");
      console.error("Không thể phát nhạc:", error);
    }
  } else {
    christmasMusic.pause();
    soundBtn.innerHTML = '♫ <span>Nhạc: tắt</span>';
  }
});

// Nếu người dùng chuyển sang tab khác, nhạc vẫn phát; có thể tắt bằng nút trên thanh menu.
// ===== ĐẾM NGƯỢC NOEL 2026 =====

const christmasDate = new Date(2026, 11, 25, 0, 0, 0).getTime();

function updateCountdown() {
    const now = new Date().getTime();
    const distance = christmasDate - now;

    if (distance <= 0) {
        document.getElementById("days").textContent = "00";
        document.getElementById("hours").textContent = "00";
        document.getElementById("minutes").textContent = "00";
        document.getElementById("seconds").textContent = "00";

        document.querySelector(".countdown-note").textContent =
            "Merry Christmas! 🎄 Chúc các em một mùa Noel thật vui vẻ!";

        return;
    }

    const days = Math.floor(distance / (1000 * 60 * 60 * 24));
    const hours = Math.floor((distance / (1000 * 60 * 60)) % 24);
    const minutes = Math.floor((distance / (1000 * 60)) % 60);
    const seconds = Math.floor((distance / 1000) % 60);

    document.getElementById("days").textContent = String(days).padStart(2, "0");
    document.getElementById("hours").textContent = String(hours).padStart(2, "0");
    document.getElementById("minutes").textContent = String(minutes).padStart(2, "0");
    document.getElementById("seconds").textContent = String(seconds).padStart(2, "0");
}

updateCountdown();
setInterval(updateCountdown, 1000);