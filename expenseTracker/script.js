const balanceEl = document.getElementById("balance");
const incomeAmountEl = document.getElementById("income-amount");
const expenseAmountEl = document.getElementById("expense-amount");
const transactionListEl = document.getElementById("transaction-list");
const transactionFormEl = document.getElementById("transaction-form");
const descriptionEl = document.getElementById("description");
const amountEl = document.getElementById("amount");

let transactions = JSON.parse(localStorage.getItem("transactions")) || [];

transactionFormEl.addEventListener("submit", addTransaction);

// default behaviour of form is to call method and refresh

function addTransaction(e) {
    e.preventDefault();
    //fetch form value

    const description = descriptionEl.value.trim();
    const amount = parseFloat(amountEl.value); //by default form return all value as string

    //agar key and value ka variable same h toh apan sirf ek baar hi like toh kaam chal jayega
    // description : description -> description
    transactions.push({
        id: Date.now(), //so we can sort them
        description,
        amount,
    });
    localStorage.setItem("transactions", JSON.stringify(transactions));

    updateTransactionList();
    updateSummary();
    transactionFormEl.reset();
}

function updateTransactionList() {
    transactionListEl.innerHTML = "";
    const sortedTranscations = [...transactions].reverse();
    sortedTranscations.forEach((transaction) => {
        const transactionEl = createTransactionElement(transaction);
        //above method will return a element
        transactionListEl.appendChild(transactionEl);
    });
}
function createTransactionElement(transaction) {
    const li = document.createElement("li");
    li.classList.add("transaction");
    li.classList.add(transaction.amount > 0 ? "income" : "expense");
    //todo: update the amount formatting
    li.innerHTML = `
    <span>${transaction.description}</span>
    <span>${formatCurrency(transaction.amount)}
       <button class="delete-btn" onclick="removeTransaction(${transaction.id})">x</button>
   </span>
    `;
    return li;
}
function removeTransaction(id) {
    //filter out the one we want to delte
    transactions = transactions.filter((transactions) => transactions.id != id);
    localStorage.setItem("transaction", JSON.stringify(transactions));
    updateSummary();
    updateTransactionList();
}
function updateSummary() {
    //100 , -50 ,200,-200 = 0 + 100 +(-50 ) + 200 +(-200) = 50
    const balance = transactions.reduce((acc, transaction) => acc + transaction.amount, 0);
    //filter income then reduce it
    const income = transactions
        .filter((transaction) => transaction.amount > 0)
        .reduce((acc, transaction) => acc + transaction.amount, 0);
    const expense = transactions
        .filter((transaction) => transaction.amount < 0)
        .reduce((acc, transaction) => acc + transaction.amount, 0);
    //update ui => todoL  make a function to fix formatting
    balanceEl.textContent = formatCurrency(balance);
    incomeAmountEl.textContent = formatCurrency(income);
    expenseAmountEl.textContent = formatCurrency(expense);
}

function formatCurrency(number) {
    return new Intl.NumberFormat("en-US", {
        style: "currency",
        currency: "USD",
    }).format(number);
}

//initial render
updateTransactionList();
updateSummary();

//
