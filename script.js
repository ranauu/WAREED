const types = ["A+", "A-", "B+", "B-", "O+", "O-", "AB+", "AB-"];
const cities = ["Cairo", "Alexandria", "Giza", "Dakahlia", "Gharbia", "Sharqia", "Aswan"];

const people = [
    ["Ahmed Mohamed", "m"], ["Sara Ali", "f"], ["Omar Hassan", "m"], ["Mona Ahmed", "f"], ["Tarek Nabil", "m"],
    ["Youssef Adel", "m"], ["Nourhan Samy", "f"], ["Khaled Walid", "m"], ["Salma Hany", "f"], ["Mostafa Amr", "m"],
    ["Heba Mahmoud", "f"], ["Amr Khaled", "m"], ["Dina Ashraf", "f"], ["Hassan Fathy", "m"], ["Reem Essam", "f"],
    ["Ziad Sherif", "m"], ["Mariam Osama", "f"], ["Ali Gamal", "m"], ["Nada Ehab", "f"], ["Ibrahim Saeed", "m"],
    ["Kareem Samy", "m"], ["Aya Hossam", "f"], ["Mohamed Nasser", "m"], ["Farah Wael", "f"], ["Ramy Magdy", "m"],
    ["Mahmoud Tarek", "m"], ["Esraa Reda", "f"], ["Hazem Adel", "m"], ["Menna Yasser", "f"], ["Seif Eldin", "m"],
    ["Yasmine Fouad", "f"], ["Marwan Hatem", "m"], ["Hagar Shawky", "f"], ["Bassem Ashraf", "m"], ["Laila Mamdouh", "f"],
    ["Sherif Kamal", "m"], ["Doaa Emad", "f"], ["Eslam Hamdy", "m"], ["Rana Tamer", "f"], ["Waleed Soliman", "m"]
];

const donors = people.map(([name, g], i) => ({
    name,
    bloodType: types[Math.floor(i / 5)],
    city: cities[i % cities.length],
    phone: "010" + String(10000000 + i * 137891).slice(0, 8),
    img: `https://randomuser.me/api/portraits/${g === "f" ? "women" : "men"}/${(i % 70) + 1}.jpg`
}));

const grid = document.getElementById("grid");
const count = document.getElementById("count");
const bloodSelect = document.getElementById("bloodSelect");
const citySelect = document.getElementById("citySelect");

function render(list) {
    count.textContent = `${list.length} donors found`;
    grid.innerHTML = list.length ? list.map(d => `
        <div class="card">
            <img src="${d.img}" alt="${d.name}">
            <h3>${d.name}</h3>
            <span class="blood">${d.bloodType}</span>
            <p>${d.city}</p>
            <p>${d.phone}</p>
            <button onclick="alert('Contact ${d.name}: ${d.phone}')">Contact</button>
        </div>
    `).join("") : `<p>No donors found.</p>`;
}

function search() {
    render(donors.filter(d =>
        (bloodSelect.value === "ALL" || d.bloodType === bloodSelect.value) &&
        (citySelect.value === "ALL" || d.city === citySelect.value)
    ));
}

document.getElementById("searchBtn").addEventListener("click", search);
search();