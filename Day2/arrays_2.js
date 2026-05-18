// Challenges Day02 - Arrays

// 2. String Palindrome
function DisplayArray(arr) {
    console.log("[ " + arr.join(", ") + " ]");
}

function IsPalindrome(arr) {
    var kiri = 0;
    var kanan = arr.length - 1;

    while (kiri < kanan) {
        if (arr[kiri] != arr[kanan]) {
            return false;
        }

        kiri++;
        kanan--;
    }

    return true;
}

var kata1 = ["donout", "king", "donout"];
var kata2 = ["min", "max", "min"];
var kata3 = ["true", "false", "false"];

console.log(IsPalindrome(kata1));
console.log(IsPalindrome(kata2));
console.log(IsPalindrome(kata3));