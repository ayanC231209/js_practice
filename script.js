let totalAmount=parseFloat(document.getElementById("total_amount").innerText)

console.log(totalAmount)


document.getElementById("depositbtn").addEventListener("click",function(){

const depositAmount =parseFloat(document.getElementById("deposit_amount").value)

if(depositAmount>0){
totalAmount= totalAmount+depositAmount
document.getElementById("total_amount").innerText=totalAmount

}

else{
    alert("Enter a valid amount")
}
document.getElementById("deposit_amount").value=""


})



document.getElementById("withdrawbtn").addEventListener("click",function(){

    const withdrawAmount =parseFloat(document.getElementById("withdraw_amount").value)
    
    if(withdrawAmount>0 && withdrawAmount<=totalAmount){
    totalAmount= totalAmount-withdrawAmount
    document.getElementById("total_amount").innerText=totalAmount
    
    }
    
    else{
        alert("your'e poor")
    }
    document.getElementById("withdraw_amount").value=""
    
    
    })