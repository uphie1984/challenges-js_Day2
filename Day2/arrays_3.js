// Challenges Day02 - Arrays

// 3. AddOnePlus
function DisplayArray(arr) {
    console.log("[ " + arr.join(", ") + " ]");
}

function AddOnePlus(arr) {
    var carry = 1;

    for (var i = arr.length - 1; i >= 0; i--) {
        var hasil = arr[i] + carry;

        if (hasil == 10) {
            arr[i] = 0;
            carry = 1;
        } else {
            arr[i] = hasil;
            carry = 0;
            break;
        }
    }

    if (carry == 1) {
        var arrayBaru = [];
        arrayBaru[0] = 1;

        for (var j = 0; j < arr.length; j++) {
            arrayBaru[j + 1] = arr[j];
        }

        return arrayBaru;
    }

    return arr;
}

var plus1 = [1, 3, 2, 4];
var plus2 = [1, 4, 8, 9];
var plus3 = [9, 9, 9, 9];

DisplayArray(AddOnePlus(plus1));
DisplayArray(AddOnePlus(plus2));
DisplayArray(AddOnePlus(plus3));