function findAnagramsOptimized(s: string, p: string): number[] {
    let result: number[] = [];

    const freq = new Array(26).fill(0);
    const aCharCode = 'a'.charCodeAt(0);
    console.log(aCharCode); // 97
    // Build freq map for p
    /*

    Faster (O(1) access)
    No hashing overhead
    Perfect for sliding window

    */
    for (let char of p) {
        freq[char.charCodeAt(0) - aCharCode]++;
    }

    let left = 0;
    let count = p.length;

    for (let right = 0; right < s.length; right++) {
        const rightIndex = s.charCodeAt(right) - aCharCode;
        console.log(rightIndex); // 97 for 'a', 98 for 'b', 99 for 'c'
        if (freq[rightIndex] > 0) {
            count--;
        }
        console.log(count); // Decreasing count when we find a needed char
        freq[rightIndex]--;

        if (count === 0) {
            result.push(left);
        }
        console.log(freq); // Frequency array after processing right char
        if (right - left + 1 === p.length) {// Window size reached
            const leftIndex = s.charCodeAt(left) - aCharCode;
            // When we move left, we need to restore the freq and count if it was a needed char
            if (freq[leftIndex] >= 0) {
                count++;
            }
            // Restore freq for the left char as we are moving the window
            freq[leftIndex]++;
            left++;
        }
    }

    return result;
}
console.log(findAnagramsOptimized("spabc", "ab"));  //[2]
[ 1 ]