const expenseForm = document.getElementById("expenseForm");
const expenseTable = document.getElementById("expenseTable");

const budgetInput = document.getElementById("budgetInput");
const setBudgetBtn = document.getElementById("setBudgetBtn");

const budgetDisplay = document.getElementById("budgetDisplay");
const remainingBudget = document.getElementById("remainingBudget");
const totalExpense = document.getElementById("totalExpense");

const budgetProgress = document.getElementById("budgetProgress");
const budgetStatus = document.getElementById("budgetStatus");

const transactionCount = document.getElementById("transactionCount");
const highestCategory = document.getElementById("highestCategory");
const averageExpense = document.getElementById("averageExpense");

const search = document.getElementById("search");
const filterCategory = document.getElementById("filterCategory");
const filterMonth = document.getElementById("filterMonth");

let expenses = JSON.parse(localStorage.getItem("expenses")) || [];

let budget = Number(localStorage.getItem("budget")) || 0;

let editIndex = -1;

budgetDisplay.textContent = "₹" + budget;

setBudgetBtn.addEventListener("click", () => {

    budget = Number(budgetInput.value);

    localStorage.setItem("budget", budget);

    budgetDisplay.textContent = "₹" + budget;

    budgetInput.value = "";

    updateDashboard();

});

expenseForm.addEventListener("submit", function(e){

    e.preventDefault();

    const expense = {

        title: document.getElementById("title").value,

        amount: Number(document.getElementById("amount").value),

        category: document.getElementById("category").value,

        date: document.getElementById("date").value

    };

    if(editIndex === -1){

        expenses.push(expense);

    }else{

        expenses[editIndex] = expense;

        editIndex = -1;

    }

    saveExpenses();

    expenseForm.reset();

});

function saveExpenses(){

    localStorage.setItem(
        "expenses",
        JSON.stringify(expenses)
    );

    renderExpenses();

}

function renderExpenses(data = expenses){

    expenseTable.innerHTML = "";

    data.forEach((expense,index)=>{

        const row = document.createElement("tr");

        row.innerHTML = `

        <td>${expense.title}</td>

        <td>₹${expense.amount}</td>

        <td>${expense.category}</td>

        <td>${expense.date}</td>

        <td>

            <button
                class="edit-btn"
                onclick="editExpense(${index})">

                Edit

            </button>

            <button
                class="delete-btn"
                onclick="deleteExpense(${index})">

                Delete

            </button>

        </td>

        `;

        expenseTable.appendChild(row);

    });

    updateDashboard();

}

renderExpenses();

function editExpense(index){

    const expense = expenses[index];

    document.getElementById("title").value = expense.title;

    document.getElementById("amount").value = expense.amount;

    document.getElementById("category").value = expense.category;

    document.getElementById("date").value = expense.date;

    editIndex = index;

}

function deleteExpense(index){

    if(confirm("Delete this expense?")){

        expenses.splice(index,1);

        saveExpenses();

    }

}

function updateDashboard(){

    let total = 0;

    const categoryTotals = {};

    expenses.forEach(expense=>{

        total += expense.amount;

        if(categoryTotals[expense.category]){

            categoryTotals[expense.category] += expense.amount;

        }else{

            categoryTotals[expense.category] = expense.amount;

        }

    });

    totalExpense.textContent = "₹" + total;

    budgetDisplay.textContent = "₹" + budget;

    const remaining = budget - total;

    remainingBudget.textContent = "₹" + remaining;

    // Progress Bar

    if(budget > 0){

        const percent = Math.min(
            (total / budget) * 100,
            100
        );

        budgetProgress.style.width = percent + "%";

        if(percent < 70){

            budgetProgress.style.background = "#16a34a";

        }else if(percent < 100){

            budgetProgress.style.background = "#f59e0b";

        }else{

            budgetProgress.style.background = "#dc2626";

        }

    }else{

        budgetProgress.style.width = "0%";

    }

    // Budget Status

    if(budget === 0){

        budgetStatus.textContent =
        "Set a monthly budget.";

        budgetStatus.style.color = "#2563eb";

    }

    else if(total > budget){

        budgetStatus.textContent =
        "⚠ Budget Exceeded";

        budgetStatus.style.color = "red";

    }

    else{

        budgetStatus.textContent =
        "Within Budget";

        budgetStatus.style.color = "green";

    }

    // ==================
    // Monthly Summary
    // ==================

    transactionCount.textContent =
        expenses.length;

    averageExpense.textContent =
        expenses.length === 0
        ? "₹0"
        : "₹" + (total/expenses.length).toFixed(2);

    let highest = "-";
    let highestAmount = 0;

    for(let category in categoryTotals){

        if(categoryTotals[category] > highestAmount){

            highestAmount = categoryTotals[category];

            highest = category;

        }

    }

    if(highest !== "-"){

        highestCategory.textContent =
        highest + " (₹" + highestAmount + ")";

    }else{

        highestCategory.textContent = "-";

    }

}

search.addEventListener("input", applyFilters);

filterCategory.addEventListener("change", applyFilters);

filterMonth.addEventListener("change", applyFilters);

function applyFilters(){

    let filtered = [...expenses];

    const searchText = search.value.toLowerCase();

    if(searchText){

        filtered = filtered.filter(expense =>
            expense.title.toLowerCase().includes(searchText)
        );

    }

    if(filterCategory.value !== "All"){

        filtered = filtered.filter(expense =>
            expense.category === filterCategory.value
        );

    }

    if(filterMonth.value){

        filtered = filtered.filter(expense =>
            expense.date.startsWith(filterMonth.value)
        );

    }

    renderFilteredExpenses(filtered);

}

function renderFilteredExpenses(data){

    expenseTable.innerHTML = "";

    data.forEach((expense,index)=>{

        const originalIndex = expenses.indexOf(expense);

        const row = document.createElement("tr");

        row.innerHTML = `
        <td>${expense.title}</td>
        <td>₹${expense.amount}</td>
        <td>${expense.category}</td>
        <td>${expense.date}</td>

        <td>

            <button
                class="edit-btn"
                onclick="editExpense(${originalIndex})">

                Edit

            </button>

            <button
                class="delete-btn"
                onclick="deleteExpense(${originalIndex})">

                Delete

            </button>

        </td>
        `;

        expenseTable.appendChild(row);

    });

}

let pieChart = null;
let barChart = null;

function updateCharts(){

    const categoryTotals = {};

    const monthlyTotals = {};

    expenses.forEach(expense=>{

        if(categoryTotals[expense.category]){

            categoryTotals[expense.category] += expense.amount;

        }else{

            categoryTotals[expense.category] = expense.amount;

        }

        const month = expense.date.substring(0,7);

        if(monthlyTotals[month]){

            monthlyTotals[month] += expense.amount;

        }else{

            monthlyTotals[month] = expense.amount;

        }

    });

    if(pieChart){

        pieChart.destroy();

    }

    if(barChart){

        barChart.destroy();

    }

    pieChart = new Chart(
        document.getElementById("pieChart"),
        {

            type:"pie",

            data:{

                labels:Object.keys(categoryTotals),

                datasets:[{

                    data:Object.values(categoryTotals)

                }]

            },

            options:{

                responsive:true

            }

        }
    );

    barChart = new Chart(
        document.getElementById("barChart"),
        {

            type:"bar",

            data:{

                labels:Object.keys(monthlyTotals),

                datasets:[{

                    label:"Monthly Expenses",

                    data:Object.values(monthlyTotals)

                }]

            },

            options:{

                responsive:true,

                scales:{

                    y:{

                        beginAtZero:true

                    }

                }

            }

        }
    );

}

function saveExpenses(){

    localStorage.setItem(
        "expenses",
        JSON.stringify(expenses)
    );

    renderExpenses();

    updateCharts();

}

renderExpenses();

updateCharts();

updateDashboard();