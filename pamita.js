

let time=3
while(time>=1){


let pass1= prompt("Enter password:")
let pass2= prompt("Re-enter password: ")
if(pass1 == pass2)
{
    alert("Matched")
    break
}
else{
    alert("Not matched, you have "+(time-1)+"times left!")
}
time--
}
if(time==0){
    document.write("Try later")
}
else{
    document.write("Welcome User")
}


