// Challenges Day02 - Math & String

// 4. IsBrace
function IsBrace(s) {
    var jumlahKurung = 0;

    for (var i = 0; i < s.length; i++) {
        if (s[i] == "(") {
            jumlahKurung++;
        } else if (s[i] == ")") {
            jumlahKurung--;
        }

        if (jumlahKurung < 0) {
            return false;
        }
    }

    if (jumlahKurung == 0) {
        return true;
    } else {
        return false;
    }
}

console.log(IsBrace("(())"));
console.log(IsBrace("()()"));
console.log(IsBrace("((()"));