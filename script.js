let balance = 0;
function addTransaction(){
    const desc = document.getElementById("desc").value;
    const amount = Number(document.getElementById("amount").value);
    balance += amount;
document.getElementById("balance").innerText = "Balance: " + balance;
const li = document.createElement("li");
li.innerText = desc + ":" + amount
document.getElementById("list").appendChild(li);
}