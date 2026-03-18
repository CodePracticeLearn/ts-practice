function longestSubstring(s: string): number {
    let set = new Set<string>();
    let left = 0;
    let maxLength = 0;
    console.log("Input string:", s);
    for (let right = 0; right < s.length; right++) {

    console.log(`Right pointer at index ${right}, character: '${s[right]}'`);

        // Remove duplicates
        while (set.has(s[right])) {

            console.log(`Duplicate found: '${s[right]}', removing '${s[left]}' at index ${left}`);

            set.delete(s[left]);
            left++;
        }
        set.add(s[right]);

        console.log(`Current window: '${s.substring(left, right + 1)}', length: ${right - left + 1}`);

        maxLength = Math.max(maxLength, right - left + 1);
    }
    return maxLength;
}
console.log(longestSubstring("abca")); // Output: 3

/*

Input string: abca
Right pointer at index 0, character: 'a'
Current window: 'a', length: 1
Right pointer at index 1, character: 'b'
Current window: 'ab', length: 2
Right pointer at index 2, character: 'c'
Current window: 'abc', length: 3
Right pointer at index 3, character: 'a'
Duplicate found: 'a', removing 'a' at index 0
Current window: 'bca', length: 3
3




*/