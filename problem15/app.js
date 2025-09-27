var arr = [1,2,3,4,5,6,7,8,9,10];
var num = +prompt("Enter a number");
var count = 0;
for(var i = 0; i<arr.length; i++){
    if(num === arr[i]){
        count++;
    }    
}
alert(num + " appeared " + count + " times");