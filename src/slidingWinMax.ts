function findMaxAverage(nums: number[], k: number): number {
    let windowSum = 0;

    for (i=0;i<k;i++)
    {
        windowSum + = nums[i]
    }
    let maxSum = windowSum;
     // Slide window
  for (let i = k; i < nums.length; i++) {
    windowSum += nums[i] - nums[i - k];
    maxSum = Math.max(maxSum, windowSum);
  }

  return maxSum / k;
}

