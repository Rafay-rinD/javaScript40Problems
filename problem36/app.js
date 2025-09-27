var arr = [1,2,3,4,5];
var swap = arr[0];
for(var i = 0; i<arr.length; i++){
    if(i === arr.length - 1){
        arr[0] = arr[i];
        arr[i] = swap;
    }
}
console.log(arr);