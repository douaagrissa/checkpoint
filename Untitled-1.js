//find minmax array

function minMax(arr) {
	arr.sort(function(a, b){return a - b});
	const	min= arr[0];
	const max= arr[arr.length - 1 ];
	const	arrayminmax= [min,max];
	return(arrayminmax);
}

//sumofcubes
function sumOfCubes(nums) {
	let sum = 0;
  for (let i = 0; i < nums.length ; i++) {
	   sum +=  Math.pow(nums[i], 3) ;
}
	return sum ;
}
//filterArray
function filterArray(arr) {
	let result = [];
  for (let i = 0; i < arr.length; i++) {
    if (typeof arr[i] === "number") {
      result.push(arr[i]);
    }
  }
  return result;
}



//countTrue
function countTrue(arr) {
  let count = 0;
  for (let i = 0; i < arr.length; i++) {
    if (arr[i] === true) {
      count++;
    }
  }
  return count;
}

//objectToArray
function objectToArray(obj) {
  let result = [];
  for (let key in obj) {
    result.push([key, obj[key]]);
  }
  return result;
}
	
// arrayOfMultiples
function arrayOfMultiples (num, length) {
  let result = [];
  for (let i = 1; i <= length; i++) {
    result.push(num * i);
  }
  return result;
	
}
//marathonDistance
function marathonDistance(d) {
  let total = 0;

  for (let i = 0; i < d.length; i++) {
    total += Number(d[i]); // تحويل لأي رقم
  }

  if (total === 25) {
    return true;
  } else {
    return false;
  }
}


//isSpecialArray
function isSpecialArray(arr) {{
  for (let i = 0; i < arr.length; i++) {
    if (i % 2 === 0) {
      if (arr[i] % 2 !== 0) {
        return false;
      }
    } else {
      if (arr[i] % 2 !== 1) {
        return false;
      }
    }
  }
  return true;
}
	
}

//triArea
function triArea(base, height) {
  let area;
  
  if (base > 0 && height > 0) {
    area = (base * height) / 2;
  } else {
    area = 0;
  }
  
  return area;
}


//getFirstValue
function getFirstValue(arr) {
  let first = undefined;

  for (let i = 0; i < arr.length; i++) {
    if (i === 0) {      
      first = arr[i];
      break;         
    }
  }

  return first;
}



//addition
function addition(a, b) {
  return a + b;
}
