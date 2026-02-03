let danhSachMaSach = [];
let danhSachTenSach = [];
let tinhTrangSach = [];

let soSachKiemTra = +prompt ("Có bao nhiêu loại sách cần kiểm tra tình trạng hôm nay?");

for (let i = 0; i < soSachKiemTra; i++) {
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

    let tinhTrang;
    do {
        tinhTrang = +prompt (`
            Nhập tình trạng sách: 
            1 → "Hỏng nhẹ" 
            2 → "Hỏng nặng" 
            3 → "Cần sửa gấp"`
        );
        if (tinhTrang !== 1 && tinhTrang !== 2 && tinhTrang !== 3) {
            alert ("Chỉ được nhập 1, 2 hoặc 3");
        }
    } while (tinhTrang !== 1 && tinhTrang !== 2 && tinhTrang !== 3);
    
    if (tinhTrang === 1) {
        tinhTrangSach.push("Hỏng nhẹ");
    } else if (tinhTrang === 2) {
        tinhTrangSach.push("Hỏng nặng");
    } else {
        tinhTrangSach.push("Cần sửa gấp");
    }
}

console.log(`Danh sách hiện tại (${danhSachMaSach.length} cuốn):`);
for (let i = 0; i < danhSachMaSach.length; i++) {
    console.log(`${i + 1}. ${danhSachMaSach[i]} - ${danhSachTenSach[i]} - ${tinhTrangSach[i]}`); 
}

let luaChon;

do {
    luaChon = +prompt (`
        Bạn muốn làm gì?
        1: Sửa tình trạng một cuốn sách
        2: Loại bỏ (xóa) một cuốn sách khỏi danh sách
        0: Kết thúc và in báo cáo cuối
        `);

    if (luaChon === 1) {
        let maSachCanSua;
        do {
            maSachCanSua = prompt ("Nhập mã sách cần sửa: ");
            if (maSachCanSua === null || maSachCanSua === " ") {
                alert ("Không được để trống!");
            }
        } while (maSachCanSua === null || maSachCanSua === " ");

        let viTriSach = -1;
        for (let i = 0; i < danhSachMaSach.length; i++) {
            if (danhSachMaSach[i] === maSachCanSua) {
                viTriSach = i;
            }
        }

        if (viTriSach !== -1) {
            let tinhTrangMoi = "";
            let tinhTrang;
            do {
                tinhTrang = +prompt (`
                    Chọn tình trạng: 
                    1: Hỏng nhẹ 
                    2: Hỏng nặng 
                    3: Cần sửa gấp 
                    4: Đã sửa xong 
                    5: Loại bỏ
                    `);
                if (tinhTrang < 1 || tinhTrang > 5) {
                    alert("Chỉ được nhập từ 1 đến 5!");
                }
            } while (tinhTrang < 1 || tinhTrang > 5);
            
            if (tinhTrang === 1) {
                tinhTrangMoi = "Hỏng nhẹ";
            } else if (tinhTrang === 2) {
                tinhTrangMoi = "Hỏng nặng";
            } else if (tinhTrang === 3) {
                tinhTrangMoi = "Cần sửa gấp";
            } else if (tinhTrang === 4) {
                tinhTrangMoi = "Đã sửa xong";
            } else {
                tinhTrangMoi = "Loại bỏ";
            }
            tinhTrangSach[viTriSach] = tinhTrangMoi;
            alert ("Cập nhật sách thành công tình trạng mới");
        } else {
            alert ("Không tìm thấy sách");
        }
    } else if (luaChon === 2) {
        let maSachCanXoa;
        do {
            maSachCanXoa = prompt ("Nhập mã sách cần xóa: ");
            if (maSachCanXoa === null || maSachCanXoa === " ") {
                alert ("Không được để trống!");
            }
        } while (maSachCanXoa === null || maSachCanXoa === " ");

        let viTriSachCanXoa = -1;
        for (let i = 0; i < danhSachMaSach.length; i++) {
            if (danhSachMaSach[i] === maSachCanXoa) {
                viTriSachCanXoa = i;
            }
        }

        if (viTriSachCanXoa !== -1) {
            for (let i = viTriSachCanXoa; i < danhSachMaSach.length - 1; i++) {
                danhSachMaSach[i] = danhSachMaSach[i + 1];
                danhSachTenSach[i] = danhSachTenSach[i + 1];
                tinhTrangSach[i] = tinhTrangSach[i + 1];
            }
            danhSachMaSach.length = danhSachMaSach.length - 1;
            danhSachTenSach.length = danhSachTenSach.length - 1;
            tinhTrangSach.length = tinhTrangSach.length - 1;
            alert ("Đã xóa thành công");
        } else {
            alert ("Không tìm thấy sách cần xóa");
        }
    } else if (luaChon === 0) {
        alert("Kết thúc chỉnh sửa!");
    }
} while (luaChon !== 0);

let demDaSua = 0;
let demLoaiBo = 0;

for (let i = 0; i < tinhTrangSach.length; i++) {
    if (tinhTrangSach[i] === "Đã sửa xong") {
        demDaSua++;
    }
    if (tinhTrangSach[i] === "Loại bỏ") {
        demLoaiBo++;
    }
}
console.log(`
    BÁO CÁO CUỐI:
    Tổng số sách còn lại: ${danhSachMaSach.length}
    Số sách đã "Đã sửa xong": ${demDaSua}
    Số sách "Loại bỏ": ${demLoaiBo}
    `);