var arr = [1,2,3,4,5,6,7,8,9,10];
var num;
for(var i = 0; i<arr.length; i++){
    if(arr[i] % 2 === 0){
        num = arr[i];
        break;
    }    
}
alert(num);