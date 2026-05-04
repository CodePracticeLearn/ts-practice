function maxSlidingWindow(nums: number[], k: number): number[] {
    const deque: number[] = []; // stores indices
    const result: number[] = [];

    for (let i = 0; i < nums.length; i++) {

        console.log(`\n➡️ Step i=${i}, num=${nums[i]}`);

        // 1. Remove elements out of window
        if (deque.length && deque[0] <= i - k) {
            console.log(`❌ Removing out-of-window index: ${deque[0]} (${nums[deque[0]]})`);
            deque.shift();
        }

        // 2. Remove smaller elements from back
        while (deque.length && nums[deque[deque.length - 1]] < nums[i]) {
            console.log(`❌ Removing smaller element: index=${deque[deque.length - 1]} (${nums[deque[deque.length - 1]]})`);
            deque.pop();
        }

        // 3. Add current index
        deque.push(i);
        console.log(`✅ Deque after push: [${deque.map(idx => nums[idx]).join(", ")}]`);

        // 4. Add to result once window is formed
        if (i >= k - 1) {
            const maxVal = nums[deque[0]];
            result.push(maxVal);
            console.log(`⭐ Window Max: ${maxVal}`);
        }
    }

    return result;
}


// Example run
const nums = [1,3,-1,-3,5,3,6,7];
const k = 3;

const result = maxSlidingWindow(nums, k);
console.log("\nFinal Answer:", result);

/*
================= SAMPLE OUTPUT =================

➡️ Step i=0, num=1
✅ Deque after push: [1]

➡️ Step i=1, num=3
❌ Removing smaller element: index=0 (1)
✅ Deque after push: [3]

➡️ Step i=2, num=-1
✅ Deque after push: [3, -1]
⭐ Window Max: 3

➡️ Step i=3, num=-3
✅ Deque after push: [3, -1, -3]
⭐ Window Max: 3

➡️ Step i=4, num=5
❌ Removing out-of-window index: 1 (3)
❌ Removing smaller element: index=3 (-3)
❌ Removing smaller element: index=2 (-1)
✅ Deque after push: [5]
⭐ Window Max: 5

➡️ Step i=5, num=3
✅ Deque after push: [5, 3]
⭐ Window Max: 5

➡️ Step i=6, num=6
❌ Removing smaller element: index=5 (3)
❌ Removing smaller element: index=4 (5)
✅ Deque after push: [6]
⭐ Window Max: 6

➡️ Step i=7, num=7
❌ Removing smaller element: index=6 (6)
✅ Deque after push: [7]
⭐ Window Max: 7

Final Answer: [3, 3, 5, 5, 6, 7]
point to note:
We are finding maximum for EVERY window
================================================
*/