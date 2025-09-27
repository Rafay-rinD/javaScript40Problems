var arrOne = [1,2,3,4,5];
var arrTwo = [6,7,8,9,10];
var total = arrOne.length + arrTwo.length;
var mergedArr = [];

for(var i = 0; i<total; i++){
        mergedArr = arrOne + arrTwo;
}
console.log(mergedArr);
