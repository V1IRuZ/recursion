function mergeSort(array) {
  if (array.length <= 1) {
    return array
  }

  let mid = array.length / 2;
  const left = array.slice(0, mid);
  const right = array.slice(mid);

  const sortLeft = mergeSort(left)
  const sortRight = mergeSort(right) 

  // return merge(sortLeft, sortRight)
}