var arr = [1,2,3,4,5,6,7,8,9,10];
var smallestNum = arr[0];
var largestNum = 0;
for(var i = 0; i<arr.length; i++){
    if(arr[i] < smallestNum){
        smallestNum = arr[i];
    }
    if(arr[i] > largestNum){
        largestNum = arr[i]
    }
}
console.log(smallestNum + " is smallest number &", largestNum + " is largest number");