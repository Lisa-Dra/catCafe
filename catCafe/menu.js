const searchInput = document.getElementById('searchInput');
const filterSelect = document.getElementById('categoryFilter');
const sortSelect = document.getElementById('sortPrice');
const table = document.getElementById('menuTable');


const originalRows = Array.from(table.querySelectorAll('tr'));

function filterAndSortTable() {
  const filter = filterSelect.value.toLowerCase();
  const search = searchInput.value.toLowerCase();
  const sortOrder = sortSelect.value;

  
  let filteredRows = originalRows.filter(row => {
    const category = row.cells[1].textContent.toLowerCase();
    const name = row.cells[0].textContent.toLowerCase();
    const matchCategory = (filter === 'all' || category === filter);
    const matchName = name.includes(search);
    return matchCategory && matchName;
  });


  if(sortOrder !== 'none') {
    filteredRows.sort((a, b) => {
      const priceA = parseFloat(a.cells[2].textContent.replace(' €',''));
      const priceB = parseFloat(b.cells[2].textContent.replace(' €',''));
      return sortOrder === 'asc' ? priceA - priceB : priceB - priceA;
    });
  }

  
  table.innerHTML = '';
  filteredRows.forEach(row => table.appendChild(row));
}


searchInput.addEventListener('input', filterAndSortTable);
filterSelect.addEventListener('change', filterAndSortTable);
sortSelect.addEventListener('change', filterAndSortTable);

const receiptList = document.getElementById('receiptList');
const totalText = document.getElementById('totalText');
const donationText = document.getElementById('donationText');


const quantities = {}; 
function updateReceipt() {
  receiptList.innerHTML = '';
  let total = 0;

  Array.from(table.querySelectorAll('tr')).forEach(row => {
    const name = row.cells[0].textContent;
    const price = parseFloat(row.cells[2].textContent.replace(' €',''));
    let quantity = quantities[name] || 0;
    if(quantity > 0) {
      total += price * quantity;

      const li = document.createElement('li');
      li.classList.add('list-group-item', 'd-flex', 'justify-content-between', 'align-items-center');
      li.innerHTML = `
        ${name} x ${quantity} (${(price*quantity).toFixed(2)} €)
        <span>
          <button class="btn btn-sm btn-success addBtnReceipt">+</button>
          <button class="btn btn-sm btn-danger removeBtnReceipt">-</button>
        </span>
      `;
      receiptList.appendChild(li);

      li.querySelector('.addBtnReceipt').addEventListener('click', () => {
        quantities[name]++;
        updateReceipt();
      });
      li.querySelector('.removeBtnReceipt').addEventListener('click', () => {
        quantities[name]--;
        if(quantities[name] < 0) quantities[name] = 0;
        updateReceipt();
      });
    }
  });

  totalText.textContent = `Gesamtsumme: ${total.toFixed(2)} €`;
  let donation= Math.floor(total / 10) * 0.10;
  donation += Math.floor(total / 50) * 0.50;
  donationText.textContent = `Spende für Fellnasen: ${donation.toFixed(2)} €`;
}

table.addEventListener('click', (e) => {
  if(e.target.classList.contains('addBtn')) {
    const row = e.target.closest('tr');
    const name = row.cells[0].textContent;
    quantities[name] = (quantities[name] || 0) + 1;
    updateReceipt();
  }
  if(e.target.classList.contains('removeBtn')) {
    const row = e.target.closest('tr');
    const name = row.cells[0].textContent;
    quantities[name] = (quantities[name] || 0) - 1;
    if(quantities[name] < 0) quantities[name] = 0;
    updateReceipt();
  }
});
