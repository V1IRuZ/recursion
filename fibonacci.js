function fibs(num) {
  let result = [];

  for (let i = 0; i < num; i++) {
      if (i === 0) {
        result.push(i);
      } else if (i === 1) {
        result.push(i);
      } else {
        result.push(result[i - 1] + result[i - 2])
      }
  }

  return result;
}

function fibsRec(num) {

  if (num === 0) {
    return []
  }

  if (num === 1) {
    return [0]
  }

  if (num === 2) {
    return [0, 1]
  }

  const previous = fibsRec(num - 1);
  const next = previous[previous.length - 1] + previous[previous.length - 2];

  return [...previous, next];
}

const test = fibsRec(8);
console.log(test)

