const BankAccount = function (accountNumber, balance) {
    let _accountNumber = accountNumber
    let _balance = balance

    this.getAccountNumber = function () {
        return _accountNumber
    }
    this.setAccountNumber = function (accountNumber) {
        _accountNumber = accountNumber
    }
    this.getBalance = function () {
        return _balance
    }
    this.setBalance = function (balance) {
        _balance = balance
    }
}

BankAccount.prototype.deposit = function (amount) {
    if (amount <= 0) {
        throw new Error("The amount should be positive number")

    }
    let newBalance = this.getBalance() + amount
    this.setBalance(newBalance)
    return this.getBalance()
}

BankAccount.transferFunds = function (outAccount, inAccount, fund) {

    if (outAccount.getBalance() >= fund && fund >= 0) {
        let outBalance = outAccount.getBalance() - fund
        let inBalance = inAccount.getBalance() + fund
        outAccount.setBalance(outBalance) 
        inAccount.setBalance(inBalance) 

        return `Successful Transaction , Account ${outAccount.getAccountNumber()} balance: ${outAccount.getBalance()}, Account ${inAccount.getAccountNumber()} balance: ${inAccount.getBalance()}`
    } else {
        throw new Error("Insufficient Amount")
    }
}

let acc1 = new BankAccount(1, 500)
let acc2 = new BankAccount(2, 100)

console.log('Initial Balances : ')
console.log(`Account ${acc1.getAccountNumber()} Balance = ${acc1.getBalance()}`)
console.log(`Account ${acc2.getAccountNumber()} Balance = ${acc2.getBalance()}`)

console.log('Deposit:', acc1.deposit(30))
console.log(`Account ${acc1.getAccountNumber()} Balance after deposit = ${acc1.getBalance()}`)
console.log('Transfer:', BankAccount.transferFunds(acc1, acc2, 70))