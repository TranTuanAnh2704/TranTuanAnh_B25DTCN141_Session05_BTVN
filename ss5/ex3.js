let danhSachMaSach = [];
let danhSachTenSach = [];
let soLuongTonKho = [];

let soSachCanKiemTra = +prompt ("Có bao nhiêu loại sách cần kiểm tra bổ sung hôm nay?");

for (let i = 0; i < soSachCanKiemTra; i++) {
    let maSach;
    do {
        maSach = prompt ("Nhập mã sách: ");
        if (maSach === null || maSach === " ") {
            alert ("Không được để trống!");
        }
    } while (maSach === null || maSach === " ");
    danhSachMaSach.push (maSach);

    let tenSach;
    do {
        tenSach = prompt ("Nhập tên sách: ");
        if (tenSach === null || tenSach === " ") {
            alert ("Không được để trống!");
        }
    } while (tenSach === null || tenSach === " ");
    danhSachTenSach.push (tenSach);

    let soLuong;
    do {
        soLuong = +prompt ("Nhập số lượng tồn kho hiện tại (số nguyên ≥ 0): ");
        if (soLuong === null || soLuong === " " || soLuong < 0) {
            alert ("Cú pháp không hợp lệ, vui lòng nhập lại");
        }
    } while (soLuong === null || soLuong === " " || soLuong < 0);
    soLuongTonKho.push (soLuong);
}

let demSachItTon = 0;
let sachHetHang = "";

for (let i = 0; i < soLuongTonKho.length; i++) {
    if (soLuongTonKho[i] <= 5) {
        demSachItTon++;
    }

    if (soLuongTonKho[i] === 0) {
        sachHetHang += danhSachMaSach[i] + " ";
    }
}

console.log("Tổng số sách đang kiểm tra: ", danhSachMaSach.length);
for (let i = 0; i < danhSachMaSach.length; i++) {
    console.log((i + 1) + ". Mã: " + danhSachMaSach[i] + " - Tên: " + danhSachTenSach[i] + "- Còn: " + soLuongTonKho[i] + " bản"); 
}