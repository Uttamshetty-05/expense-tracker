const balance = document.getElementById('balance');
const list = document.getElementById('list');
const form = document.getElementById('form');
const text = document.getElementById('text');
const amount = document.getElementById('amount');

let transactions = JSON.parse(localStorage.getItem('transactions')) || [];

function updateUI() {
    list.innerHTML = '';
    let total = 0;

    transactions.forEach((t, index) => {
        const li = document.createElement('li');
        li.className = t.amount > 0 ? 'plus' : 'minus';
        li.innerHTML = `
            ${t.text} <span>${t.amount}</span>
            <button onclick="remove(${index})">x</button>
        `;
        list.appendChild(li);
        total += t.amount;
    });

    balance.innerText = total;
    localStorage.setItem('transactions', JSON.stringify(transactions));
}

function remove(index) {
    transactions.splice(index, 1);
    updateUI();
}

form.addEventListener('submit', e => {
    e.preventDefault();
    transactions.push({
        text: text.value,
        amount: +amount.value
    });
    text.value = '';
    amount.value = '';
    updateUI();
});

updateUI();
