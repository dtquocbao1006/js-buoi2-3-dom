function tongLuong(){
    let luongNgay = document.getElementById("luongNgay").value;
    let soNgay = document.getElementById("soNgay").value;
    let ketQuaLuong = luongNgay * soNgay;
    document.getElementById("ketQuaLuong").innerHTML = "Lương nhận được: " + ketQuaLuong;
}

function tinhTrungBinhCong(){
    let so1 = +document.getElementById("so1").value;
    let so2 = +document.getElementById("so2").value;
    let so3 = +document.getElementById("so3").value;
    let so4 = +document.getElementById("so4").value;
    let so5 = +document.getElementById("so5").value;
    let ketQuaTBC = (so1 + so2 + so3 + so4 + so5)/5;
    document.getElementById("ketQuaTBC").innerHTML = ketQuaTBC;
}

function tinhQuyDoi(){
    let giaTien = +document.getElementById("giaTien").value;
    let ketQuaQD = giaTien*23500;
    let formatted = new Intl.NumberFormat('vi-VN').format(ketQuaQD);
    document.getElementById("ketQuaQD").innerHTML = formatted + " VND";
}

function tinh2So(){
    let so2Chu = +document.getElementById("so2Chu").value;
    let hangDonVi = so2Chu % 10; 
    let hangChuc = Math.floor(so2Chu / 10) 
    let tong = hangDonVi + hangChuc; 
    document.getElementById("ketQuaTinh2So").innerHTML = tong;
}

function tinhCVDT(){
    let chieuDai = +document.getElementById("chieuDai").value;
    let chieuRong = +document.getElementById("chieuRong").value;
    let dienTich = chieuDai * chieuRong;
    let chuVi = (chieuDai + chieuRong) * 2;
    document.getElementById("ketQuaChuVi").innerHTML = "Chu vi chữ nhật: " + chuVi;
    document.getElementById("ketQuaDienTich").innerHTML = "Diện tích chữ nhật: " + dienTich;
}