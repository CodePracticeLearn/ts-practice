//Given an array nums and integer k, return the maximum sum of any contiguous subarray of size k.
//Sliding window approach:
function findMaxAverage(nums: number[], k: number): number {
    let windowSum = 0;
    let i:number;
    for (i=0;i<k;i++)
    { console.log("nums[i]: ", nums[i]);
        windowSum = windowSum+nums[i]
    }
    let maxSum = windowSum;
     // Slide window
  for (let i = k; i < nums.length; i++) {
    console.log("nums[i]: ", nums[i], "nums[i-k]: ", nums[i-k]);
    windowSum += nums[i] - nums[i - k];
    console.log("windowSum: ", windowSum);
    maxSum = Math.max(maxSum, windowSum);
  }
  console.log("maxsum",maxSum);
  return maxSum / k;
}

//Example usage:
const nums = [1,12,-5,-6,50,3];
const k = 4;
const result = findMaxAverage(nums, k);
console.log(result); 

// solution:
// nums[i]:  1
// nums[i]:  12
// nums[i]:  -5
// nums[i]:  -6
// windowSum:  2
// nums[i]:  50 nums[i-k]:  1
// windowSum:  51
// nums[i]:  3 nums[i-k]:  12
// windowSum:  42
// 12.75