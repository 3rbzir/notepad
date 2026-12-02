function today(number) {
    
    switch (number) {
        case 0:
            return 'YekShanbeh';
            break;
        case 1:
            return 'DoShanbeh';
            break;
        case 2:
            return 'Seshanbeh';
            break;
        case 3:
            return 'ChaharShanbeh';
            break;
        case 4:
            return 'PanjShanbeh';
            break;
        case 5:
            return 'Jom-eh';
            break;
        case 6:
            return 'Shanbeh';
            break;
    }
}

function persianToEnglish(str) {
    return str.replace(/[۰-۹]/g, digit => "۰۱۲۳۴۵۶۷۸۹".indexOf(digit));
}

export function now() {
    let time = new Date();
    let s = time.getSeconds();
    let m = time.getMinutes();
    let h = time.getHours();
    
    let persianDate = new Intl.DateTimeFormat("fa-IR").format(new Date());
    const persianDateWithEnglish = persianToEnglish(persianDate);
    
    let dateInfo = `${persianDateWithEnglish} - ${today(time.getDay())} - ${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
    return dateInfo;
}