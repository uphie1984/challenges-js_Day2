// Challenges Day02 - Math & String

// 1. IsPalindrome
function IsPalindrome(n) {
    var angka = n.toString();
    var balik = "";

    for (var i = angka.length - 1; i >= 0; i--) {
        balik = balik + angka[i];
    }

    if (angka == balik) {
        return true;
    } else {
        return false;
    }
}

console.log(IsPalindrome(121));
console.log(IsPalindrome(2147447412));
console.log(IsPalindrome(110));