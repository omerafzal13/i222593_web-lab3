//1
const getAverage = (arr) => {
  let sum = 0;

  for (let i = 0; i < arr.length; i++) {
    sum += arr[i];
  }

  return sum / arr.length;
};

console.log(getAverage([10, 20, 30]));

//2
function findLongestWord(str) {
  let words = str.split(" ");

  return words.reduce((a, b) => {
    if (a.length > b.length) {
      return a;
    } else {
      return b;
    }
  });
}

console.log(findLongestWord("JavaScript is very powerful language"));

//3
const getAverage_2 = (arr) => {
  let sum = 0;

  for (let i = 0; i < arr.length; i++) {
    sum += arr[i];
  }

  return sum / arr.length;
};

console.log(getAverage_2([10, 20, 30]));

