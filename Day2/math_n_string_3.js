// Challenges Day02 - Math & String

// 3. IsNoDuplicateChar
function IsNoDuplicateChar(s) {
    for (var i = 0; i < s.length; i++) {
        for (var j = i + 1; j < s.length; j++) {
            if (s[i] == s[j]) {
                return false;
            }
        }
    }

    return true;
}

console.log(IsNoDuplicateChar("codeid"));
console.log(IsNoDuplicateChar("abcde"));
console.log(IsNoDuplicateChar("jdbc"));