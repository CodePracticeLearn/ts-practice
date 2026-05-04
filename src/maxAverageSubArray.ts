// Average of Subarrays of Size K solution 

/* This solution uses exactly the same sliding window idea as the previous problem. 
    The only difference is that instead of tracking the maximum sum, 
    we compute the average for each window. */

function findAverages(nums: number[], k: number): number[] {
    const result: number[] = [];
    // Step 1: Calculate first window sum
    let windowSum = 0;

    for (let i = 0; i < k; i++) {
        windowSum += nums[i];
    }
    console.log("initial windowSum: ", windowSum);
    result.push(windowSum / k);
    console.log("initial result: ", result);
    // Step 2: Slide the window
    for (let right = k; right < nums.length; right++) {
        console.log("windowSum",windowSum,"nums[right]",nums[right])    // add new element
        windowSum += nums[right];   
        console.log("windowSum",windowSum,"nums[right - k]",nums[right - k])    // remove left element
        windowSum -= nums[right - k];   // remove left element
        result.push(windowSum / k);
    }
   console.log("result: ", result);
    return result;
}

console.log(findAverages([1,3,2,6,-1,4,1,8,2], 5));

/*
 initial windowSum:  11
initial result:  [ 2.2 ]
windowSum 11 nums[right] 4
windowSum 15 nums[right - k] 1
windowSum 14 nums[right] 1
windowSum 15 nums[right - k] 3
windowSum 12 nums[right] 8
windowSum 20 nums[right - k] 2
windowSum 18 nums[right] 2
windowSum 20 nums[right - k] 6
result:  [ 2.2, 2.8, 2.4, 3.6, 2.8 ]
[ 2.2, 2.8, 2.4, 3.6, 2.8 ]

*/