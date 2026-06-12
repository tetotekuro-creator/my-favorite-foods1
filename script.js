// 必要な要素を全部つかまえる
const modal = document.getElementById("modal");
const modalImg = document.getElementById("modal-img");
const closeBtn = document.querySelector(".close-btn");
const images = document.querySelectorAll(".zoom-img");

// 全ての画像に「クリックされた時の動き」をつける
images.forEach(img => {
    img.onclick = function() {
        modal.style.display = "block"; // モーダルを表示
        modalImg.src = this.src;      // クリックした画像のURLを拡大用に入れる
    }
});

// 閉じるボタンを押したら隠す
closeBtn.onclick = function() {
    modal.style.display = "none";
}

// 背景の黒い部分を押しても閉じるようにする
modal.onclick = function(e) {
    if (e.target === modal) {
        modal.style.display = "none";
    }
}