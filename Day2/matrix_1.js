// Challenges Day02 - Matrix

function Table(table, matrix) {
    console.log("\n" + table);
    console.table(matrix);
}

// Pattern 1
var matrix1 = [];
var angka = 1;

for (var i = 0; i < 5; i++) {
    matrix1[i] = [];

    for (var j = 0; j < 5; j++) {
        matrix1[i][j] = angka;
        angka++;
    }
}

Table("Pattern 1", matrix1);

// Pattern 2
var matrix2 = [];

for (var i = 0; i < 5; i++) {
    matrix2[i] = [];

    for (var j = 0; j < 5; j++) {
        if (j <= i) {
            matrix2[i][j] = i + j + 1;
        } else {
            matrix2[i][j] = "";
        }
    }
}

Table("Pattern 2", matrix2);

// Pattern 3
var matrix3 = [];

for (var i = 0; i < 5; i++) {
    matrix3[i] = [];

    for (var j = 0; j < 5; j++) {
        if (j <= 4 - i) {
            matrix3[i][j] = i + j + 1;
        } else {
            matrix3[i][j] = "";
        }
    }
}

Table("Pattern 3", matrix3);

// Pattern 4
var matrix4 = [];

for (var i = 0; i < 5; i++) {
    matrix4[i] = [];

    for (var j = 0; j < 5; j++) {
        if (j >= i) {
            matrix4[i][j] = j + 1;
        } else {
            matrix4[i][j] = "";
        }
    }
}

Table("Pattern 4", matrix4);

// Pattern 5
var matrix5 = [];

for (var i = 0; i < 5; i++) {
    matrix5[i] = [];

    for (var j = 0; j < 5; j++) {
        if (i == j) {
            matrix5[i][j] = i + 1;
        } else if (j > i) {
            matrix5[i][j] = 10;
        } else {
            matrix5[i][j] = 20;
        }
    }
}

Table("Pattern 5", matrix5);

// Pattern 6
var matrix6 = [];

for (var i = 0; i < 5; i++) {
    matrix6[i] = [];

    for (var j = 0; j < 5; j++) {
        if (i == j) {
            matrix6[i][j] = 5 - i;
        } else if (j > i) {
            matrix6[i][j] = 20;
        } else {
            matrix6[i][j] = 10;
        }
    }
}

Table("Pattern 6", matrix6);

// Pattern 7
console.log("\nPattern 7");

var jumlah = 8;

console.log("Input jumlah baris piramid : " + jumlah);

for (var i = jumlah; i >= 1; i--) {
    var text = "";

    for (var j = i; j >= 1; j--) {
        text = text + j + " ";
    }

    for (var k = 2; k <= i; k++) {
        text = text + k + " ";
    }

    console.log(text);
}

// Pattern 8
var primeNumber = [];
primeNumber[0] = [];

var angka = 2;
var index = 0;

while (index < 5) {
    var pembagi = 0;

    for (var i = 1; i <= angka; i++) {
        if (angka % i == 0) {
            pembagi++;
        }
    }

    if (pembagi == 2) {
        primeNumber[0][index] = angka;
        index++;
    }

    angka++;
}

Table("Pattern 8", primeNumber);

// Pattern 9a
var n = 9;
var matrix9a = [];

for (var i = 0; i < n; i++) {
    matrix9a[i] = [];

    for (var j = 0; j < n; j++) {
        if (i % 2 == 0) {
            matrix9a[i][j] = n - j;
        } else {
            matrix9a[i][j] = j + 1;
        }
    }
}

Table("Pattern 9a", matrix9a);

// Pattern 9b
var n2 = 5;
var matrix9b = [];

for (var i = 0; i < n2; i++) {
    matrix9b[i] = [];

    for (var j = 0; j < n2; j++) {
        if (i % 2 == 0) {
            matrix9b[i][j] = n2 - j;
        } else {
            matrix9b[i][j] = j + 1;
        }
    }
}

Table("Pattern 9b", matrix9b);

// Pattern 10a
var n3 = 9;
var matrix10a = [];

for (var i = 0; i < n3; i++) {
    matrix10a[i] = [];

    for (var j = 0; j < n3; j++) {
        if (i % 2 == 0) {
            if (j % 2 == 0) {
                matrix10a[i][j] = "-";
            } else {
                matrix10a[i][j] = j + 1;
            }
        } else {
            if (j % 2 == 0) {
                matrix10a[i][j] = j + 1;
            } else {
                matrix10a[i][j] = "-";
            }
        }
    }
}

Table("Pattern 10a", matrix10a);

// Pattern 10b
var n4 = 5;
var matrix10b = [];

for (var i = 0; i < n4; i++) {
    matrix10b[i] = [];

    for (var j = 0; j < n4; j++) {
        if (i % 2 == 0) {
            if (j % 2 == 0) {
                matrix10b[i][j] = "-";
            } else {
                matrix10b[i][j] = j + 1;
            }
        } else {
            if (j % 2 == 0) {
                matrix10b[i][j] = j + 1;
            } else {
                matrix10b[i][j] = "-";
            }
        }
    }
}

Table("Pattern 10b", matrix10b);