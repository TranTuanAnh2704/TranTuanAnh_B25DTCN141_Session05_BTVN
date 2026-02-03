let danhSachMaSach = [];
let danhSachTenSach = [];
let theLoaiSach = [];
let soLuongTonKho = [];

let soSachCapNhat = +prompt ("Có bao nhiêu loại sách cần nhập thông tin hôm nay?");

for (let i = 0; i < soSachCapNhat; i++) {
    let maSach;
    let maTrung;
    do {
        maSach = prompt ("Nhập mã sách: ");
        maTrung = 0;
        for (let j = 0; j < danhSachMaSach.length; j++) {
            if (danhSachMaSach[j] === maSach) {
                maTrung = 1;
            }
        }
        if (maSach === null || maSach === " " || maTrung === 1) {
            alert ("Mã sách không hợp lệ hoặc đã bị trùng");
        }
    } while (maSach === null || maSach === " " || maTrung === 1);
    danhSachMaSach.push (maSach);

    let tenSach;
    do {
        tenSach = prompt ("Nhập tên sách: ");
        if (tenSach === null || tenSach === " ") {
            alert ("Không được để trống!");
        }
    } while (tenSach === null || tenSach === " ");
    danhSachTenSach.push (tenSach);

    let theLoai;
    do {
        theLoai = prompt ("Nhập các thể loại: ");
        if (theLoai === null || theLoai === " ") {
            alert ("Không được để trống!");
        }
    } while (theLoai === null || theLoai === " ");
    theLoaiSach.push (theLoai);

    let soLuong;
    do {
        soLuong = +prompt ("Nhập số lượng tồn kho: ");
        if (soLuong === null || soLuong === " " || soLuong < 0) {
            alert ("Số lượng không hợp lệ!");
        }
    } while (soLuong === null || soLuong === " " || soLuong < 0);
    soLuongTonKho.push (soLuong);
}

let demLapTrinh = 0;
for (let i = 0; i < theLoaiSach.length; i++) {
    let theLoaiThuong = theLoaiSach[i].toLowerCase();
    let coLapTrinh = 0;
    for (let j = 0; j <= theLoaiThuong.length - 9; j++) {
        if (theLoaiThuong[j] === 'l' && theLoaiThuong[j+1] === 'ậ' && theLoaiThuong[j+2] === 'p' && 
            theLoaiThuong[j+3] === ' ' && theLoaiThuong[j+4] === 't' && theLoaiThuong[j+5] === 'r' && 
            theLoaiThuong[j+6] === 'ì' && theLoaiThuong[j+7] === 'n' && theLoaiThuong[j+8] === 'h') {
            coLapTrinh = 1;
        }
    }
    if (coLapTrinh === 1) {
        demLapTrinh++;
    }
}

let maSachJSWeb = "";

for (let i = 0; i < theLoaiSach.length; i++) {
    let theLoaiThuong = theLoaiSach[i].toLowerCase();
    let coJS = 0;
    let coWeb = 0;
    
    for (let j = 0; j <= theLoaiThuong.length - 10; j++) {
        if (theLoaiThuong[j] === 'j' && theLoaiThuong[j+1] === 'a' && theLoaiThuong[j+2] === 'v' && 
            theLoaiThuong[j+3] === 'a' && theLoaiThuong[j+4] === 's' && theLoaiThuong[j+5] === 'c' && 
            theLoaiThuong[j+6] === 'r' && theLoaiThuong[j+7] === 'i' && theLoaiThuong[j+8] === 'p' && 
            theLoaiThuong[j+9] === 't') {
            coJS = 1;
        }
    }
    
    for (let j = 0; j <= theLoaiThuong.length - 3; j++) {
        if (theLoaiThuong[j] === 'w' && theLoaiThuong[j+1] === 'e' && theLoaiThuong[j+2] === 'b') {
            coWeb = 1;
        }
    }

    if (coJS === 1 && coWeb === 1) {
        maSachJSWeb += danhSachMaSach[i] + " ";
    }
}

let soLuongThapNhat = soLuongTonKho[0];
let viTriThapNhat = 0;

for (let i = 1; i < soLuongTonKho.length; i++) {
    if (soLuongTonKho[i] < soLuongThapNhat) {
        soLuongThapNhat = soLuongTonKho[i];
        viTriThapNhat = i;
    }
}

if (maSachJSWeb === "") {
    maSachJSWeb = "Không có";
}

console.log(`
    Tổng số sách thuộc thể loại 'Lập trình': ${demLapTrinh}
    Danh sách mã sách thuộc cả hai thể loại "JavaScript" và "Web": ${maSachJSWeb}
    Loại sách có số lượng tồn kho thấp nhất:
    Mã sách: ${danhSachMaSach[viTriThapNhat]}, Tên sách: ${danhSachTenSach[viTriThapNhat]}, Tồn kho: ${soLuongTonKho[viTriThapNhat]}
    `);