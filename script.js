let addBtn = document.getElementById("addBtn");
let titleInput = document.getElementById("title");
let amountInput = document.getElementById("amount");
let expenseList = document.getElementById("expenseList");
let totalText = document.getElementById("total");

let total = 0;


// Error message between Add Expense & Total
let errorMsg = document.createElement("p");
errorMsg.style.color = "red";
errorMsg.style.marginTop = "10px";
errorMsg.style.fontWeight = "bold";
addBtn.parentNode.appendChild(errorMsg);
    // Validate Title (letters only)
titleInput.addEventListener("input", function () {
    let textOnly = /^[A-Za-z ]+$/;

    if (textOnly.test(titleInput.value.trim())) {
        titleInput.classList.add("input-valid");
        titleInput.classList.remove("input-invalid");
    } else {
        titleInput.classList.add("input-invalid");
        titleInput.classList.remove("input-valid");
    }
});


// Validate Amount (>0)
amountInput.addEventListener("input", function () {
    if (Number(amountInput.value) > 0) {
        amountInput.classList.add("input-valid");
        amountInput.classList.remove("input-invalid");
    } else {
        amountInput.classList.add("input-invalid");
        amountInput.classList.remove("input-valid");
    }
});

// Add Expense button
addBtn.addEventListener("click", function () {
    let title = titleInput.value.trim();
    let amount = Number(amountInput.value);
    let textOnly = /^[A-Za-z ]+$/;

    // Reset error message
    errorMsg.textContent = "";

    // VALIDATION
    if (!textOnly.test(title)) {
        errorMsg.textContent = "❌ Expense Title must contain letters only!";
        titleInput.classList.add("input-invalid");
        return;
    }

    if (amount <= 0) {
        errorMsg.textContent = "❌ Amount must be greater than 0!";
        amountInput.classList.add("input-invalid");
        return;
    }

    // Clear error
    errorMsg.textContent = "";

    // Create list item
    let li = document.createElement("li");
    li.innerHTML = `
        ${title} - $${amount}
        <span class="deleteBtn">X</span>
    `;

    expenseList.appendChild(li);

    // Update total
    total += amount;
    totalText.textContent = total;

    // Clear fields + remove borders
    titleInput.value = "";
    amountInput.value = "";

    titleInput.classList.remove("input-valid", "input-invalid");
    amountInput.classList.remove("input-valid", "input-invalid");
});

// Delete expense
expenseList.addEventListener("click", function (e) {
    if (e.target.classList.contains("deleteBtn")) {
        let item = e.target.parentElement;
        let amount = Number(item.textContent.match(/\$(\d+)/)[1]);
        total -= amount;
        totalText.textContent = total;
        item.remove();
    }
});