let luaChon;
let danhSachSach = ["Nha Gia Kim", "Dac Nhan Tam", "Tuan Lam Viec 4 Gio"];

do {
    luaChon = +prompt (`
        --- THƯ VIỆN KHOA HỌC ---
        1. Xem danh sách
        2. Nhập sách mới
        3. Mượn sách (Xóa)
        4. Sửa tên sách
        5. Sắp xếp kệ
        0. Thoát
    `);
    
    if (luaChon === 1) {
        console.log("Số lượng sách trong kho: ", danhSachSach.length);
        console.log("Danh sách các quyển sách trong kho: ");
        for (let i = 0; i < danhSachSach.length; i++) {
            console.log(`${i + 1}. ${danhSachSach[i]}`);
        }
    } else if (luaChon === 2) {
        let tenSachMoi = prompt ("Nhập tên sách cần thêm: ");
        danhSachSach.push (tenSachMoi);
        alert ("Thêm sách thành công");
    } else if (luaChon === 3) {
        let tenSachMuon = prompt ("Nhập tên cuốn sách cần mượn: ");
        let viTriTimThay = -1;
        for (let i = 0; i < danhSachSach.length; i++) {
            if (danhSachSach[i] === tenSachMuon) {
                viTriTimThay = i;
            }
        }
        
        if (viTriTimThay !== -1) {
            alert (`Đã mượn cuốn sách ${tenSachMuon}`);
            for (let i = viTriTimThay; i < danhSachSach.length - 1; i++) {
                danhSachSach[i] = danhSachSach[i + 1];
            }
            danhSachSach.length = danhSachSach.length - 1;
        } else {
            alert ("Không có sách trong kho");
        }
    } else if (luaChon === 4) {
        let tenSachCu = prompt ("Vui lòng nhập tên sách cần cập nhật: ");
        let viTriSachCu = -1;
        for (let i = 0; i < danhSachSach.length; i++) {
            if (danhSachSach[i] === tenSachCu) {
                viTriSachCu = i;
            }
        }
        
        if (viTriSachCu !== -1) {
            let tenSachMoi = prompt ("Vui lòng nhập tên sách mới: ");
            danhSachSach[viTriSachCu] = tenSachMoi;
            alert ("Cập nhật sách thành công");
        } else {
            alert ("Không tìm thấy sách");
        }
    } else if (luaChon === 5) {
        danhSachSach.sort();
        console.log("Danh sách sau khi sắp xếp", danhSachSach);
        for (let i = 0; i < danhSachSach.length; i++) {
           console.log(`${i+1}. ${danhSachSach[i]}`); 
        }
    } else if (luaChon === 0) {
        alert ("Đã thoát chương trình");
    }
} while (luaChon !== 0);