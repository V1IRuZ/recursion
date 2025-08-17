function mergeSort(array) {
  if (array.length <= 1) {
    return array;
  }

  let mid = Math.floor(array.length / 2);
  const left = array.slice(0, mid);
  const right = array.slice(mid);

  const sortLeft = mergeSort(left);
  const sortRight = mergeSort(right); 

  return merge(sortLeft, sortRight);
}

function merge(left, right) {
  let result = [];
  let i = 0, j = 0;

  // Compare, add the smaller number to the result array
  while (i < left.length && j < right.length) {      
    if (left[i] <= right[j]) {
      result.push(left[i++]);
    } else {
      result.push(right[j++]);
    }
  }

  // If there are any remaining numbers in the left array, add them.
  for (;i < left.length; i++) {
    result.push(left[i]);
  }

  // If there are any remaining numbers in the right array, add them.
  for (;j < right.length; j++) {
    result.push(right[j]);
  } 

  return result;
}

  const test1 = mergeSort([3, 2, 1, 13, 8, 5, 0, 1]);
  const test2 = mergeSort([105, 79, 100, 110]);

  console.log(`Array1: ${test1}`);
  console.log(`Array2: ${test2}`);