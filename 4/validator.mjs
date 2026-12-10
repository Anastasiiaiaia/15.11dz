export function emailCheck(email) {
    if(email.includes("@") && email.includes(".")) {
    return "Email is valid!";
    }
    else {
        return "Email is not valid!";
    }
}

export function phoneCheck(phone) {
    if(phone.startsWith("+380") && phone.length == 13) {
        return "Phone is valid!";
    }
    else {
        return "Phone is not valid!";
    }
}

export function lengthCheck(str, checkLength) {
    if(str.length === checkLength) {
        return "String length is valid!";
    }
    else {
        return "String length is not valid!";
    }
}
