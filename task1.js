
let steps = [4500, 6200, 5800, 7100, 4900, 8300, 6700];


function addSteps(dayIndex, newSteps) {
  if (dayIndex >= 0 && dayIndex < steps.length) {
    steps[dayIndex] = newSteps;
  }
}


function getHighestSteps() {
  let highest = steps[0];
  for (let i = 1; i < steps.length; i++) {
    if (steps[i] > highest) {
      highest = steps[i];
    }
  }
  return highest;
}


function getLowestSteps() {
  let lowest = steps[0];
  for (let i = 1; i < steps.length; i++) {
    if (steps[i] < lowest) {
      lowest = steps[i];
    }
  }
  return lowest;
}


function getAverageSteps() {
  let total = 0;
  for (let i = 0; i < steps.length; i++) {
    total += steps[i];
  }
  return total / steps.length;
}


function getAboveAverageDays() {
  let average = getAverageSteps();
  return steps.filter(step => step > average);
}


console.log("Highest steps:", getHighestSteps());
console.log("Lowest steps:", getLowestSteps());
console.log("Average steps:", getAverageSteps());
console.log("Above average days:", getAboveAverageDays());