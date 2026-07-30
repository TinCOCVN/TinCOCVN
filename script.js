// 1. Tạo một mảng các đối tượng chứa thông tin của từng base
const basesData = [
    {
        name: "Town Hall 9 - Farm Base",
        image: "images/th9_farmbase.jpg",
        link: "https://link.clashofclans.com/vi?action=OpenLayout&id=TH9%3AHV%3AAAAAUwAAAAH64gPnJRnLqR_FbkTKUZgZ"
    },
    {
        name: "Town Hall 9 - War/Trophy Base",
        image: "images/th9_war_trophybase.jpg", 
        link: "https://link.clashofclans.com/vi?action=OpenLayout&id=TH9%3AHV%3AAAAAUwAAAAH64h0JJbxYm2OY_9tL_SC9"
    },
];

// Hàm mở trực tiếp link base sang tab mới
function openBase(baseLink) {
    // Thuộc tính '_blank' giúp mở link trong một tab mới, 
    // không làm mất trang web kho base của bạn.
    window.open(baseLink, '_blank');
}

// 2. Hàm tự động sinh HTML từ mảng dữ liệu
function renderBases() {
    // Tìm thẻ div có id="gallery" bên HTML
    const gallery = document.getElementById("gallery");
    
    // Xóa nội dung cũ (nếu có)
    gallery.innerHTML = "";

    // Duyệt qua từng phần tử trong mảng basesData
    basesData.forEach(function(base) {
        // Tạo ra chuỗi HTML cho mỗi thẻ
        // Thay thế đoạn <button> cũ bằng đoạn này
        const cardHTML = `
            <div class="base-card">
                <h2>${base.name}</h2>
                <img src="${base.image}" alt="${base.name}">
                <button onclick="openBase('${base.link}')" class="copy-btn" style="border: none; cursor: pointer;">
                    Mở Base Trong Game
                </button>
            </div>
        `;
        // Nhét chuỗi HTML đó vào trong thẻ gallery
        gallery.innerHTML += cardHTML;
    });
}

// 3. Chạy hàm render ngay khi trang web vừa tải xong
renderBases();