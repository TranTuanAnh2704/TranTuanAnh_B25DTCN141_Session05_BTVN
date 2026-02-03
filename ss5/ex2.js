let danhSachSachMuon = [];
let soSachTraMuon = +prompt ("Hôm nay có bao nhiêu cuốn sách bị trả muộn?");

for (let i = 1; i <= soSachTraMuon; i++) {
    let tenSach = prompt ("Nhập tên cuốn sách bị trả muộn thứ " + i + ":");
    danhSachSachMuon.push (tenSach);
}

console.log("Tổng số sách bị trả muộn: ", soSachTraMuon);
console.log("Danh sách sách bị trả muộn: ");

for (let i = 0; i < danhSachSachMuon.length; i++) {
    console.log(`${i + 1}. ${danhSachSachMuon[i]}`);
}

let demTenDai = 0;
for (let i = 0; i < danhSachSachMuon.length; i++) {
    if (danhSachSachMuon[i].length > 20) {
        demTenDai++;
    }
}
console.log("Số lượng sách có tên dài hơn 20 ký tự: ", demTenDai);