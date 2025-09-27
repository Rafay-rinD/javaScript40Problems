var arr = [-1,-2,-3,-4,-5,1,2,3,4,5,9];
var negative = 0;
var positive = 0;

for(var i = 0; i<arr.length; i++){
        if(arr[i] < 0){
        negative++;
        }

        if(arr[i] > 0){
        positive++;
        }
}

console.log(negative + " are Negative numbers");
console.log(positive + " are Positive numbers");