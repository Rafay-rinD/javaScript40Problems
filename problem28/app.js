var arr = [1,2,3,4,5,6];
var result = 0;
for(var i = 0; i<arr.length; i++){
        if(arr[i] % 2 === 0){
        result = result + arr[i];
        }
}

console.log(result);