function reverseString(str){
    let rev ="";
    for(let i= str.length -1;i>=0;i--)
    {
        rev += str[i];
    }
    return rev;
}

function splitAndReverse(str){
    return str.split("").reverse().join("");
}

function reverseReduce(str){
    return str.split("").reduce((rev,char)=>char+rev,"");
}

console.log(splitAndReverse("work"));
console.log(reverseString("work"));
console.log(reverseReduce("work"));