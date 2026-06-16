// 1. Tạo một mảng các đối tượng chứa thông tin của từng base
const basesData = [
    {
        name: "Town Hall 5 - War Base",
        image: "images/th5-base.png",
        link: "https://link.clashofclans.com/vi?action=OpenLayout&id=TH13%3AHV%3AAAAAMwAAAAKF-SlL19i8cDdHcGTXXBp1"
    },
    {
        name: "Town Hall 6 - Farm Base",
        image: "images/th5-base.png", // Bạn có thể thay tên ảnh khác nếu có
        link: "https://link.clashofclans.com/vi?action=OpenLayout&id=TH13%3AHV%3AAAAAMwAAAAKF-SlL19i8cDdHcGTXXBp1"
    },
    {
        name: "Town Hall 7 - Trophy Base",
        image: "images/th5-base.png", 
        link: "https://link.clashofclans.com/vi?action=OpenLayout&id=TH13%3AHV%3AAAAAMwAAAAKF-SlL19i8cDdHcGTXXBp1"
    }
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