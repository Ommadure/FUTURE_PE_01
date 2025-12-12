/**
 * Binary Insertion Sort Implementation
 *
 * This algorithm combines the efficiency of binary search with the simplicity of insertion sort.
 *
 * Time Complexity:
 * - Comparisons: O(n log n) - Binary search is used for every element.
 * - Shifts/Swaps: O(n^2) - In the worst case (reverse sorted), we shift O(i) elements for the i-th element.
 *   Overall worst/average case time complexity is O(n^2) due to data movement.
 *
 * Space Complexity:
 * - O(1) - The sorting is performed in-place.
 */

/**
 * Binary search to find the index where 'item' should be inserted
 * in the sorted subarray arr[low...high].
 *
 * @param {number[]} arr - The array to search
 * @param {number} item - The value to insert
 * @param {number} low - The lower bound index
 * @param {number} high - The upper bound index
 * @returns {number} - The index where 'item' should be inserted
 */
function binarySearch(arr, item, low, high) {
    while (low <= high) {
        let mid = (low + high) >>> 1;
        if (arr[mid] === item) {
            return mid + 1; // Insert after equal element for stability
        } else if (arr[mid] < item) {
            low = mid + 1;
        } else {
            high = mid - 1;
        }
    }
    return low;
}

/**
 * Sorts an array using the Binary Insertion Sort algorithm.
 *
 * @param {number[]} arr - The array to sort
 * @returns {number[]} - The sorted array
 */
function binaryInsertionSort(arr) {
    for (let i = 1; i < arr.length; i++) {
        let key = arr[i];
        
        // Find the position where key should be inserted in the sorted part arr[0...i-1]
        let location = binarySearch(arr, key, 0, i - 1);
        
        // Shift all elements from 'location' to 'i-1' one position to the right
        // We iterate backwards from i-1 down to location
        for (let j = i - 1; j >= location; j--) {
            arr[j + 1] = arr[j];
        }
        
        // Insert key at the correct position
        arr[location] = key;
    }
    return arr;
}

// Test case provided in requirements
const inputArray = [112, 345, 23, 1234, 312, 12, 123, 95, 859, 4583];
console.log("Original Array:", inputArray);

const sortedArray = binaryInsertionSort(inputArray);
console.log("Sorted Array:  ", sortedArray);

// Expected output verification
const expectedOutput = [12, 23, 95, 112, 123, 312, 345, 859, 1234, 4583];
const isSortedCorrectly = JSON.stringify(sortedArray) === JSON.stringify(expectedOutput);
console.log("Sort Correct:  ", isSortedCorrectly);
