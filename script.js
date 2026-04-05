document.addEventListener('DOMContentLoaded', function() {
    const radios = document.querySelectorAll('input[name="house"]');
    const houses = document.querySelectorAll('.house');
    function filterHouses() {
        const selected = document.querySelector('input[name="house"]:checked').value;
        houses.forEach(house => {
            const category = house.getAttribute('data-category');
            if (selected === 'all' || category === selected) {
                house.style.display = "block";
            } else {
                house.style.display = 'none';
            }
        });
    }
    radios.forEach(radio => radio.addEventListener('change', filterHouses));
    filterHouses();

    const addButtons = document.querySelectorAll('.add-to-cart');
    addButtons.forEach(button => {
        button.addEventListener('click', () => {
            const houseId = Number(button.getAttribute('data-id'));
            addToHouse(houseId);
        });
    });

    const savedCart = localStorage.getItem("cart");
    if (savedCart) {
        cart = JSON.parse(savedCart);
    }
    renderCart();
});

const housesData = [
  {
    id: 1,
    name: "Дом Таргариенов",
    img: "images/таргариены.svg",
    link: "targarians.html",
    category: "south",
    knights: 8000
  },
  {
    id: 2,
    name: "Дом Старков",
    img: "images/старки.svg",
    link: "starkes.html",
    category: "north",
    knights: 10000
  },
  {
    id: 3,
    name: "Дом Баратеонов",
    img: "images/баратеоны.svg",
    link: "baratheons.html",
    category: "south",
    knights: 40000
  },
  {
    id: 4,
    name: "Дом Ланнистеров",
    img: "images/ланнистеры.svg",
    link: "lanisters.html",
    category: "south",
    knights: 20000
  }
];

let cart = [];

function addToHouse(houseId) {
    const house = housesData.find(h => h.id === houseId);
    const existing = cart.find(item => item.id === houseId);
    if (existing) {
        existing.quantity += 1;
    } else {
        cart.push({
            id: house.id,
            name: house.name,
            knights: house.knights,
            quantity: 1
        });
    }
    renderCart();
}


function calculateTotalKnights() {
    let total = 0;
    for (const item of cart) {
        total += item.knights * item.quantity;
    }
    return total;
}

function removeFromCart(houseId) {
    const index = cart.findIndex(item => item.id === houseId);
    if (index != -1) {
        cart.splice(index, 1);
        renderCart();
    }
}

function clearCart() {
    cart = [];
    renderCart();
}

function pay() {
        alert('Теперь у вас есть армия');
        clearCart();  
}

function renderCart() {
    localStorage.setItem("cart", JSON.stringify(cart)); 
    const container = document.getElementById('cart-container');
    if (cart.length === 0) {
        container.innerHTML = '<p>Корзина пуста</p>';
        return;
    }

    let html = '<ul>';
    cart.forEach(item => {
        html += `
            <li>
                ${item.name} x ${item.quantity} = ${item.knights * item.quantity} рыцарей
                <button class="remove-item" data-id="${item.id}">Удалить</button>
            </li>
        `;
    });
    html += `</ul><p><strong>Всего рыцарей: ${calculateTotalKnights()}</strong></p>`;
    html += '<button id="clear-cart-btn">Очистить корзину</button> ';
    html += '<button id="pay-btn">Нанять</button>';
    container.innerHTML = html;

    const removeButtons = document.querySelectorAll('.remove-item');
    removeButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            const id = parseInt(btn.getAttribute('data-id'));
            removeFromCart(id);
        });
    });

    const clearBtn = document.getElementById('clear-cart-btn');
    clearBtn.addEventListener('click', clearCart);

    const payBtn = document.getElementById('pay-btn');
    payBtn.addEventListener('click', pay);
}