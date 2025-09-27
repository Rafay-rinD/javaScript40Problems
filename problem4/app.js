var arr = [1,2,3,4,5,6,7,8];
var averageResult = 0;

for(var i = 0; i<arr.length; i++){
    averageResult = averageResult + arr[i];       
}
var result = averageResult / arr.length;

console.log(result);