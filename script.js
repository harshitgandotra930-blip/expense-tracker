const category = document.getElementById("category");
const text = document.getElementById("text");
const amount = document.getElementById("amount");
const type = document.getElementById("type");
const addBtn = document.getElementById("addBtn");

const balance = document.getElementById("balance");
const income = document.getElementById("income");
const expense = document.getElementById("expense");

const list = document.getElementById("list");

let transactions = JSON.parse(localStorage.getItem("transactions")) || [];

// ==============================
// Save
// ==============================

function saveTransactions() {
    localStorage.setItem("transactions", JSON.stringify(transactions));
}

function showToast(message){

    const toast = document.getElementById("toast");

    toast.textContent = message;

    toast.classList.add("show");

    setTimeout(()=>{

        toast.classList.remove("show");

    },2000);

}


// ==============================
// Update Summary
// ==============================

function updateSummary() {

    let totalIncome = 0;
    let totalExpense = 0;

    transactions.forEach(item => {

        if(item.type === "income"){
            totalIncome += item.amount;
        }else{
            totalExpense += item.amount;
        }

    });

    income.textContent = "₹" + totalIncome.toLocaleString();

    expense.textContent = "₹" + totalExpense.toLocaleString();

    balance.textContent = "₹" + (totalIncome - totalExpense).toLocaleString();

}

// ==============================
// Render
// ==============================

function renderTransactions(){

    list.innerHTML = "";

if(transactions.length === 0){

    list.innerHTML = `
        <li class="empty-state">
            💰<br><br>
            <strong>No Transactions Yet</strong><br>
            Add your first transaction.
        </li>
    `;

    updateSummary();

    return;
}

    list.innerHTML = "";

    transactions.forEach((item,index)=>{

        const li = document.createElement("li");

        li.className = item.type === "income" ? "plus" : "minus";

li.innerHTML = `
    <div>

        <strong>${item.text}</strong><br>

        <small>${item.category} • ${item.date}</small><br>

        ₹${item.amount.toLocaleString("en-IN")}

    </div>

   <div class="actions">

    <button class="edit-btn">
        Edit
    </button>

    <button class="delete-btn">
        Delete
    </button>

</div>
`;

li.querySelector(".edit-btn").addEventListener("click",()=>{

    const newName = prompt("Transaction Name", item.text);

    if(newName === null || newName.trim() === "") return;

    const newAmount = prompt("Amount", item.amount);

    if(newAmount === null || Number(newAmount) <= 0) return;

    const newType = prompt(
        "Type (income / expense)",
        item.type
    );

    if(
        newType === null ||
        (newType.toLowerCase() !== "income" &&
         newType.toLowerCase() !== "expense")
    ){
        alert("Please enter only income or expense.");
        return;
    }

    const newCategory = prompt(

    "Category (Food, Shopping, Travel, Salary, Bills, Entertainment, Health, Others)",

    item.category

);

if(newCategory === null || newCategory.trim() === "") return;

    item.text = newName.trim();

    item.amount = Number(newAmount);

    item.type = newType.toLowerCase();

    item.category = newCategory.trim();

    saveTransactions();

    renderTransactions();

    showToast("✏️ Transaction Updated");

});

        li.querySelector(".delete-btn").addEventListener("click",()=>{

            if(confirm("Are you sure you want to delete this transaction?")){

            transactions.splice(index,1);

            saveTransactions();

            renderTransactions();

            showToast("🗑 Transaction Deleted");
            }

        });

        list.appendChild(li);

    });

    updateSummary();

}

// ==============================
// Add Transaction
// ==============================

function addTransaction(){

    const name = text.value.trim();

    const value = Number(amount.value);

    if(name === "" || value <= 0){

        alert("Please enter valid details.");

        return;

    }

    transactions.push({

        text:name,

        amount:value,

        type:type.value,

         category: category.value || "Others",

         date: new Date().toLocaleDateString("en-IN")

    });

    text.value = "";

    amount.value = "";

    category.value="";

    type.value = "income";

    saveTransactions();

    renderTransactions();

    showToast("✅ Transaction Added");

}

addBtn.addEventListener("click",addTransaction);

amount.addEventListener("keypress",(e)=>{

    if(e.key==="Enter"){

        addTransaction();

    }

});

renderTransactions();