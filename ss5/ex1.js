let danhSachTraSach = [];

let tongSoSach = +prompt ("Bạn muốn trả bao nhiêu cuốn sách: ");

for (let i = 1; i <= tongSoSach; i++) {
    let tenSach = prompt ("Nhập tên cuốn sách thứ " + i + ": ");
    danhSachTraSach.push(tenSach);
}

console.log("Tổng số sách được trả: ", tongSoSach);
console.log("Danh sách đã trả:");
for (let i = 0; i < danhSachTraSach.length; i++) {
    console.log(`${i + 1}. ${danhSachTraSach[i]}`);
}