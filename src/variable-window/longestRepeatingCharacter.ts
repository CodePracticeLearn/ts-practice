
/* 🟠 Level 2
 👉 This is where sliding window becomes smart, not just mechanical.

    Window expands normally

    But shrinking depends on:

    👉 window size - maxFreq > k

    Key insight:

    👉 “We don’t decrease maxFreq when shrinking — and that’s the trick!”

        Why?

        Even if maxFreq is slightly outdated

        It never breaks correctness

        It helps maintain O(n) complexity */ 



function characterReplacement(s: string, k: number): number {
    let left = 0;
    let maxFreq = 0;
    let freqMap: Record<string, number> = {};
    let maxLength = 0;

    for (let right = 0; right < s.length; right++) {
        const char = s[right];
        freqMap[char] = (freqMap[char] || 0) + 1;

        // track max frequency in current window
        maxFreq = Math.max(maxFreq, freqMap[char]);

        // if window is invalid → shrink
        while ((right - left + 1) - maxFreq > k) {
            freqMap[s[left]]--;
            left++;
        }

        maxLength = Math.max(maxLength, right - left + 1);
    }

    return maxLength;
}

console.log(characterReplacement("AABABBA", 1)); // 4

/*

s = "AABABBA", k = 1

| Right | Char | Window | freqMap | maxFreq | Action  |
| ----- | ---- | ------ | ------- | ------- | ------- |
| 0     | A    | A      | A:1     | 1       | ✅ valid |
| 1     | A    | AA     | A:2     | 2       | ✅ valid |
| 2     | B    | AAB    | A:2 B:1 | 2       | ✅ valid |
| 3     | A    | AABA   | A:3 B:1 | 3       | ✅ valid |
 

👉 Window = "AABA"
👉 Changes needed = 4 - 3 = 1 ≤ k ✅
⚠️ Step 2: Becomes Invalid
Right	Char	Window	maxFreq	Check
    4	B	   AABAB	 3	     5 - 3 = 2 ❌

👉 Too many replacements needed → shrink

🔁 Step 3: Shrink Window

Remove left = A

New window = "ABAB"

Now:

size = 4

maxFreq = 3 (we DO NOT recompute)

👉 4 - 3 = 1 ≤ k ✅

🔁 Continue
Right	Char	Window	Result
5	B	ABABB	shrink again
6	A	BABBA	continue
🏁 Final Answer
maxLength = 4



*/