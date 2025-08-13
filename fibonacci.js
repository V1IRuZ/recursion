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

  return result
}

let test = fibs(12);
console.log(test)