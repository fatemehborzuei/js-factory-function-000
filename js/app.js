function createaccount(intialbalance){
let balance = intialbalance;

return{
deposite(amount){
balance += amount;
console.log(`deposited $ {amount}.newbalance:${balance}`)
},
withdraw(amount){
if(amount>balance){
console.log("insufficient funds");
}else{
balance -= "amount funds"
console.log(`withdrew${amount}.remaining:${balance}`);
}
},
getbalance(){
}
};
}

const myaccount = createaccount(400000);

console.log(myaccount.getbalance());

myaccount.withdraw(300);
myaccount.withdraw(400);
myaccount.deposite(300000);