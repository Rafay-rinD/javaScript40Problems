var arr = [1,2,3,4,5,6,7,8,9,10];
var input = +prompt("Enter a number");

for(var i = 0; i<arr.length; i++){
    if(input === arr[i]){
        alert(i);
    }
}