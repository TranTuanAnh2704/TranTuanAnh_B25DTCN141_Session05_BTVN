let danhSachMaThe = [];
let danhSachTenBan = [];
let danhSachSachMuon = [];
let danhSachQuaHan = [];

let soLuong = +prompt("Hôm nay có bao nhiêu bạn đọc bị ghi nhận quá hạn? ");

do {
    if (isNaN(soLuong) || soLuong <= 0) {
        alert("Vui lòng nhập một số nguyên dương!");
        soLuong = +prompt("Hôm nay có bao nhiêu bạn đọc bị ghi nhận quá hạn? ");
    }
} while (isNaN(soLuong) || soLuong <= 0);

for (let i = 0; i < soLuong; i++) {
    console.log("=== Nhập thông tin bạn đọc thứ " + (i + 1) + " ===");
    
    let maThe;
    let coTrung;
    do {
        maThe = prompt("Nhập mã thẻ bạn đọc thứ " + (i + 1) + ":");
        
        if (maThe === null || maThe === "") {
            alert("Mã thẻ không được để trống!");
            coTrung = 1;
        } else {
            coTrung = 0;
            for (let j = 0; j < danhSachMaThe.length; j++) {
                if (danhSachMaThe[j] === maThe) {
                    alert("Mã thẻ này đã tồn tại! Vui lòng nhập mã thẻ khác.");
                    coTrung = 1;
                    break;
                }
            }
            if (coTrung === 0) {
                danhSachMaThe.push(maThe);
            }
        }
    } while (coTrung === 1);

    let tenBan;
    do {
        tenBan = prompt("Nhập tên bạn đọc thứ " + (i + 1) + ":");
        if (tenBan === null || tenBan === "") {
            alert("Tên bạn đọc không được để trống!");
        }
    } while (tenBan === null || tenBan === "");
    danhSachTenBan.push(tenBan);

    let sachMuon = prompt("Nhập mã sách đang mượn (cách nhau bởi dấu phẩy) cho bạn đọc thứ " + (i + 1) + ":");
    if (sachMuon === null) {
        sachMuon = "";
    }
    danhSachSachMuon.push(sachMuon);

    let soNgayQuaHan;
    do {
        soNgayQuaHan = +prompt("Nhập số ngày quá hạn cho bạn đọc thứ " + (i + 1) + ":");
        if (isNaN(soNgayQuaHan) || soNgayQuaHan < 0) {
            alert("Vui lòng nhập một số nguyên không âm!");
        }
    } while (isNaN(soNgayQuaHan) || soNgayQuaHan < 0);
    danhSachQuaHan.push(soNgayQuaHan);
}

console.log("========== KẾT QUẢ THỐNG KÊ ==========");

let demQuaHan10Ngay = 0;
for (let i = 0; i < danhSachQuaHan.length; i++) {
    if (danhSachQuaHan[i] >= 10) {
        demQuaHan10Ngay++;
    }
}
console.log("a) Tổng số bạn đọc có quá hạn ≥ 10 ngày: " + demQuaHan10Ngay);
alert("a) Tổng số bạn đọc có quá hạn ≥ 10 ngày: " + demQuaHan10Ngay);

let banDocCoJSvaPYT = "";
for (let i = 0; i < danhSachSachMuon.length; i++) {
    let daySach = danhSachSachMuon[i].split(",");
    let coJS = 0;
    let coPYT = 0;

    for (let j = 0; j < daySach.length; j++) {
        let maChuan = daySach[j];
        let maHoa = "";

        for (let k = 0; k < maChuan.length; k++) {
            let ky = maChuan[k];

            if (ky >= 'a' && ky <= 'z') {
                maHoa += String.fromCharCode(ky.charCodeAt(0) - 32);
            } else {
                maHoa += ky;
            }
        }

        if (maHoa[0] === 'J' && maHoa[1] === 'S') {
            coJS = 1;
        }
        if (maHoa[0] === 'P' && maHoa[1] === 'Y' && maHoa[2] === 'T') {
            coPYT = 1;
        }
    }
    
    if (coJS === 1 && coPYT === 1) {
        if (banDocCoJSvaPYT === "") {
            banDocCoJSvaPYT = danhSachMaThe[i];
        } else {
            banDocCoJSvaPYT += ", " + danhSachMaThe[i];
        }
    }
}

if (banDocCoJSvaPYT === "") {
    banDocCoJSvaPYT = "Không có bạn đọc nào";
}
console.log("b) Mã thẻ bạn đọc mượn cả sách JS và PYT: " + banDocCoJSvaPYT);
alert("b) Mã thẻ bạn đọc mượn cả sách JS và PYT:\n" + banDocCoJSvaPYT);

let quaHanCaoNhat = -1;
let banDocQuaHanNhieu = "";
for (let i = 0; i < danhSachQuaHan.length; i++) {
    if (danhSachQuaHan[i] > quaHanCaoNhat) {
        quaHanCaoNhat = danhSachQuaHan[i];
        banDocQuaHanNhieu = danhSachTenBan[i];
    }
}
console.log("c) Bạn đọc có số ngày quá hạn cao nhất: " + banDocQuaHanNhieu + " (" + quaHanCaoNhat + " ngày)");
alert("c) Bạn đọc có số ngày quá hạn cao nhất:\n" + banDocQuaHanNhieu + " (" + quaHanCaoNhat + " ngày)");

let demQuaHan7Ngay = 0;
for (let i = 0; i < danhSachQuaHan.length; i++) {
    if (danhSachQuaHan[i] >= 7) {
        demQuaHan7Ngay++;
    }
}

let canh = "";
if (demQuaHan7Ngay === 0) {
    canh = "Tình hình trả sách hôm nay khá tốt!";
} else if (demQuaHan7Ngay >= 1 && demQuaHan7Ngay <= 4) {
    canh = "Cần gửi nhắc nhở cho một số bạn đọc!";
} else {
    canh = "Tình trạng quá hạn nghiêm trọng! Cần liên hệ ngay!";
}

console.log("d) Cảnh báo: " + canh);
alert("d) Cảnh báo:\n" + canh);

console.log("========== DỮ LIỆU ĐẦU VÀO ==========");
for (let i = 0; i < danhSachMaThe.length; i++) {
    console.log("Bạn đọc " + (i + 1) + ": Mã thẻ: " + danhSachMaThe[i] + " - Tên: " + danhSachTenBan[i] + " - Sách mượn: " + danhSachSachMuon[i] + " - Quá hạn: " + danhSachQuaHan[i] + " ngày");
}
