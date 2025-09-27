var arr = [1,2,3,4,5,6,7,8,9,10];
var even = 0;
var odd = 0;

for(var i = 0; i<arr.length; i++){
    if(arr[i] % 2 === 0){
        even++;
    }
    if(arr[i] % 2 !== 0){
        odd++;
    }
}

console.log(even + " are even numbers &", odd + " are odd numbers");