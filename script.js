let totalAmount=parseFloat(document.getElementById("total_amount").innerText)

console.log(totalAmount)
let sl=1

function addtohistory(type,amount){
 let history =document.getElementById("history")
 let tr=document.createElement("tr")
const color = type==="Deposit"?"bg-green-400":"bg-rose-400"
tr.classList=`text-xl ${color}`
const now = new Date();
const formattedDateTime = now.toLocaleString('en-GB', {
  day: '2-digit',
  month: 'short',
  year: 'numeric',
  hour: '2-digit',
  minute: '2-digit'
});
tr.innerHTML=`<th>${sl}</th>
<td >
  <div>${formattedDateTime}</div>
  
</td>
<td>${type}</td>
<td>$<span>${amount}</span> </td>`
history.prepend(tr)
sl +=1
}


document.getElementById("depositbtn").addEventListener("click",function(){

const depositAmount =parseFloat(document.getElementById("deposit_amount").value)

if(depositAmount>0){
totalAmount= totalAmount+depositAmount
document.getElementById("total_amount").innerText=totalAmount
addtohistory("Deposit",depositAmount)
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
    addtohistory("Withdraw",withdrawAmount)
    }
    
    else{
        alert("your'e poor")
    }
    document.getElementById("withdraw_amount").value=""
    
    
    })