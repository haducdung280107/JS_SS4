let LOGINATTEMPTS = 0;
let ISAUTHENTICATED = false;

while (LOGINATTEMPTS < 3) {
    let USERNAME = prompt("Nhập tài khoản:");
    let PASSWORD = prompt("Nhập mật khẩu:");
    if (USERNAME === "admin" && PASSWORD === "12345") {
        alert("Đăng nhập thành công!");
        ISAUTHENTICATED = true;
        break;
    } else {
        LOGINATTEMPTS++;
        let REMAIN = 3 - LOGINATTEMPTS;
        if (USERNAME !== "admin" && PASSWORD !== "12345") {
            alert("Sai tài khoản và mật khẩu! Còn " + REMAIN + " lần");
        } else if (USERNAME !== "admin") {
            alert("Sai tài khoản! Còn " + REMAIN + " lần");
        } else {
            alert("Sai mật khẩu! Còn " + REMAIN + " lần");
        }
    }
}

if (ISAUTHENTICATED === false) {
    alert("Tài khoản đã bị khóa!");
} else {
    let CHOICE;
    do {
        CHOICE =+prompt(
            "MENU\n" +
            "1. Phân loại mã số sách\n" +
            "2. Thiết kế sơ đồ kho sách\n" +
            "3. Dự toán phí bảo trì sách\n" +
            "4. Tìm mã số sách may mắn\n" +
            "5. Thoát"
        );

        switch (CHOICE) {
            case 1:
                let TOTAL = 0;
                let EVEN = 0;
                let ODD = 0;
                alert("Nhập mã sách, nhập 0 để kết thúc");
                while (true) {
                    let CODE = Number(prompt("Nhập mã sách:"));
                    if (isNaN(CODE)) 
                        continue;
                    if (CODE === 0) 
                        break;
                    TOTAL++;
                    if (CODE % 2 === 0) EVEN++;
                    else ODD++;
                }
                console.log(TOTAL, EVEN, ODD);
                break;

            case 2:
                let ROWS = +prompt("Nhập số hàng:");
                let COLS = +prompt("Nhập số cột:");
                if (isNaN(ROWS) || isNaN(COLS) || ROWS <= 0 || COLS <= 0) 
                    break;
                for (let I = 1; I <= ROWS; I++) {
                    let LINE = "";
                    for (let J = 1; J <= COLS; J++) {
                        LINE += I === J ? "* " : "- ";
                    }
                    console.log(LINE);
                }
                break;

            case 3:
                let QUANTITY = prompt("Nhập số lượng sách:");
                let COST = prompt("Nhập phí bảo trì 1 cuốn:");
                let YEARS = prompt("Nhập số năm:");
                if (isNaN(QUANTITY) || isNaN(COST) || isNaN(YEARS)) 
                    break;
                for (let Y = 1; Y <= YEARS; Y++) {
                    let TOTALCOST = QUANTITY * COST;
                    console.log(TOTALCOST);
                    COST = COST * 1.1;
                }
                break;

            case 4:
                let N = +prompt("Nhập n:");
                if (isNaN(N) || N <= 0) 
                    break;
                let COUNT = 0;
                let LIST = "";
                for (let I = 1; I <= N; I++) {
                    if (I % 3 === 0 && I % 5 !== 0) {
                        COUNT++;
                        LIST += I + " ";
                    }
                }
                console.log(LIST, COUNT);
                break;

            case 5:
                alert("Đã đăng xuất");
                break;
        }
    } while (CHOICE !== 5);
}
