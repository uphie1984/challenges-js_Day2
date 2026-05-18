// Challenges Day02 - Arrays

// 1. OrderEvenBeforeOdd
function DisplayArray(arr) {
    console.log("[ " + arr.join(", ") + " ]");
}

function OrderEvenBeforeOdd(arr) {
    for (var i = 0; i < arr.length; i++) {
        for (var j = i + 1; j < arr.length; j++) {
            if (arr[i] % 2 == 0 && arr[j] % 2 == 0) {
                if (arr[i] > arr[j]) {
                    var temp = arr[i];
                    arr[i] = arr[j];
                    arr[j] = temp;
                }
            }
        }
    }

    var posisi = 0;

    for (var k = 0; k < arr.length; k++) {
        if (arr[k] % 2 == 0) {
            var temp2 = arr[posisi];
            arr[posisi] = arr[k];
            arr[k] = temp2;

            posisi++;
        }
    }

    return arr;
}

var angka1 = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
var angka2 = [3, 4, 5, 2, 10];
var angka3 = [2, 4, 6, 10, 1];

DisplayArray(OrderEvenBeforeOdd(angka1));
DisplayArray(OrderEvenBeforeOdd(angka2));
DisplayArray(OrderEvenBeforeOdd(angka3));