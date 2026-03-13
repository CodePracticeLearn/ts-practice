//Given an array nums and integer k, return the maximum sum of any contiguous subarray of size k.

function findMaxAverage(nums: number[], k: number): number {
    let windowSum = 0;
    let i:number;
    for (i=0;i<k;i++)
    { console.log("nums[i]: ", nums[i]);
        windowSum = windowSum+nums[i]
    }
    let maxSum = windowSum;
    console.log("windowSum: ", windowSum);
     // Slide window
  for (let i = k; i < nums.length; i++) {
    console.log("nums[i]: ", nums[i], "nums[i-k]: ", nums[i-k]);
    windowSum += nums[i] - nums[i - k];
    console.log("windowSum: ", windowSum);
    maxSum = Math.max(maxSum, windowSum);
  }
  return maxSum / k;
}

//Example usage:
const nums = [1,12,-5,-6,50,3];
const k = 4;
const result = findMaxAverage(nums, k);
console.log(result); 