// Challenges Day02 - Math & String

// 2. Capitalize
function Capitalize(input) {
    var hasil = "";
    var hurufBesar = true;

    for (var i = 0; i < input.length; i++) {
        var huruf = input[i];

        if (huruf == " ") {
            hasil = hasil + huruf;
            hurufBesar = true;
        } else {
            if (hurufBesar == true) {
                hasil = hasil + huruf.toUpperCase();
                hurufBesar = false;
            } else {
                hasil = hasil + huruf.toLowerCase();
            }
        }
    }

    return hasil;
}

console.log(Capitalize("this is a very special title"));
console.log(Capitalize("effective java is great"));