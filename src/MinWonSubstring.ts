function minWindow(s: string, t: string): string {
    if (t.length > s.length) return "";

    const tFreq: Record<string, number> = {};
    for (const ch of t) {
        tFreq[ch] = (tFreq[ch] || 0) + 1;
    }

    let left = 0;
    let right = 0;

    let formed = 0;
    const required = Object.keys(tFreq).length;

    const windowCounts: Record<string, number> = {};

    let minLen = Infinity;
    let minWindow = "";

    while (right < s.length) {
        const char = s[right];
        windowCounts[char] = (windowCounts[char] || 0) + 1;

        // check if current char satisfies requirement
        if (tFreq[char] && windowCounts[char] === tFreq[char]) {
            formed++;
        }

        console.log(`➡️ Expand: right=${right}, char=${char}, formed=${formed}`);

        // try to shrink when valid
        while (left <= right && formed === required) {
            const windowSize = right - left + 1;

            console.log(`✅ Valid Window: ${s.substring(left, right + 1)}`);

            if (windowSize < minLen) {
                minLen = windowSize;
                minWindow = s.substring(left, right + 1);
                console.log(`⭐ New Min Window: ${minWindow}`);
            }

            const leftChar = s[left];
            windowCounts[leftChar]--;

            if (tFreq[leftChar] && windowCounts[leftChar] < tFreq[leftChar]) {
                formed--;
            }

            console.log(`⬅️ Shrink: left=${left}, removed=${leftChar}, formed=${formed}`);

            left++;
        }

        right++;
    }

    return minWindow;
}


// Example run
const s = "ADOBECOD";
const t = "ABC";

const result = minWindow(s, t);
console.log("Final Answer:", result);

/*
SAMPLE OUTPUT 
================================================
➡️ Expand: right=0, char=A, formed=1
➡️ Expand: right=1, char=D, formed=1
➡️ Expand: right=2, char=O, formed=1
➡️ Expand: right=3, char=B, formed=2
➡️ Expand: right=4, char=E, formed=2
➡️ Expand: right=5, char=C, formed=3
✅ Valid Window: ADOBEC
⭐ New Min Window: ADOBEC

⬅️ Shrink: left=0, removed=A, formed=2
➡️ Expand: right=6, char=O, formed=2
➡️ Expand: right=7, char=D, formed=2
Final Answer: ADOBEC

================================================
*/

// VALID → record answer → shrink → INVALID → expand → VALID → shrink → repeat
