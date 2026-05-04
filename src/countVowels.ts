function maxVowels(s: string, k: number): number {

    const vowels = new Set(['a','e','i','o','u']);
    let count = 0;

    for (let i = 0; i < k; i++) if (vowels.has(s[i])) count++;

    let maxCount = count;

    for (let i = k; i < s.length; i++) {

        count += (vowels.has(s[i]) ? 1 : 0) - (vowels.has(s[i-k]) ? 1 : 0);

        maxCount = Math.max(maxCount, count);
    }

    return maxCount;
}

console.log(maxVowels("abciiideef", 4));  //3

// if you want to print the substring, 
function printSubstrings(s: string, k: number): void {

    for (let i = 0; i <= s.length - k; i++) {
        const window = s.substring(i, i + k);
        console.log(window);
    }

}

printSubstrings("abciiidef", 3);

/* 
abc
bci
cii
iii
iid
ide
def


*/

/*
Window -> abc
Window -> bci
Window -> cii
*/