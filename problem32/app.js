var arr = [1,2,3,4,5,6,7,8,9];
var divisible = 0;

for(var i = 0; i<arr.length; i++){
        if(arr[i] % 3 === 0){
        divisible++;
        }
}

console.log(divisible + " can be divisible by 3");