
const foods = [
    {
        name: "بيتزا مارجريتا",
        category: "pizza",
        price: 120,
        image: "https://images.unsplash.com/photo-1579751626657-72bc17010498?w=600",
        description: "جبنة موتزاريلا وصلصة طماطم."
    },
    {
        name: "بيتزا بيبروني",
        category: "pizza",
        price: 160,
        image: "https://images.unsplash.com/photo-1628840042765-356cda07504e?w=600",
        description: "بيبروني وجبنة ومكونات شهية."
    },
    {
        name: "بيتزا تشيكن",
        category: "pizza",
        price: 150,
        image: "https://images.unsplash.com/photo-1594007654729-407eedc4be65?w=600",
        description: "قطع دجاج وجبنة وصوص خاص."
    },
    {
        name: "تشيز برجر",
        category: "burger",
        price: 110,
        image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=600",
        description: "برجر لحم وجبنة شيدر."
    },
    {
        name: "دبل برجر",
        category: "burger",
        price: 150,
        image: "https://images.unsplash.com/photo-1553979459-d2229ba7433a?w=600",
        description: "قطعتان من اللحم مع الجبنة."
    },
    {
        name: "برجر دجاج",
        category: "burger",
        price: 100,
        image: "https://images.unsplash.com/photo-1606755962773-d324e0a13086?w=600",
        description: "دجاج مقرمش وخضروات."
    },
    {
        name: "فراخ كريسبي",
        category: "chicken",
        price: 130,
        image: "https://images.unsplash.com/photo-1562967914-608f82629710?w=600",
        description: "قطع دجاج مقرمشة ولذيذة."
    },
    {
        name: "وجبة دجاج",
        category: "chicken",
        price: 180,
        image: "https://images.unsplash.com/photo-1626082927389-6cd097cdc6ec?w=600",
        description: "دجاج مع البطاطس والصوص."
    },
    {
        name: "وجبة مشويات",
        category: "chicken",
        price: 220,
        image: "https://images.unsplash.com/photo-1544025162-d76694265947?w=600",
        description: "تشكيلة من المشويات الشهية."
    },
    {
        name: "عصير برتقال",
        category: "drinks",
        price: 35,
        image: "https://images.unsplash.com/photo-1613478223719-2ab802602423?w=600",
        description: "عصير برتقال طبيعي."
    },
    {
        name: "ميلك شيك",
        category: "drinks",
        price: 60,
        image: "https://images.unsplash.com/photo-1572490122747-3968b75cc699?w=600",
        description: "ميلك شيك بطعم رائع."
    },
    {
        name: "مشروب بارد",
        category: "drinks",
        price: 30,
        image: "https://images.unsplash.com/photo-1544145945-f90425340c7e?w=600",
        description: "مشروب منعش."
    }
];

const container = document.getElementById("foodContainer");
const search = document.getElementById("search");
const categoryButtons = document.querySelectorAll(".category");

let selectedCategory = "all";

function displayFoods() {
    const searchText = search.value.toLowerCase().trim();

    const filteredFoods = foods.filter(function(food) {
        const categoryMatch =
            selectedCategory === "all" ||
            food.category === selectedCategory;

        const searchMatch =
            food.name.toLowerCase().includes(searchText);

        return categoryMatch && searchMatch;
    });

    container.innerHTML = "";

    if (filteredFoods.length === 0) {
        container.innerHTML = "<p>لا توجد وجبات مطابقة للبحث.</p>";
        return;
    }

    filteredFoods.forEach(function(food) {
        const card = document.createElement("div");
        card.className = "food-card";

        card.innerHTML = `
            <img src="${food.image}" alt="${food.name}">
            <div class="food-info">
                <h3>${food.name}</h3>
                <p>${food.description}</p>
                <div class="food-price">${food.price} جنيه</div>
                <button>اطلب الآن</button>
            </div>
        `;

        card.querySelector("button").addEventListener("click", function() {
            alert("لقد اخترت: " + food.name +
                  "\nالسعر: " + food.price + " جنيه");
        });

        container.appendChild(card);
    });
}

categoryButtons.forEach(function(button) {
    button.addEventListener("click", function() {
        categoryButtons.forEach(function(item) {
            item.classList.remove("active");
        });

        button.classList.add("active");
        selectedCategory = button.dataset.category;

        displayFoods();
    });
});

search.addEventListener("input", displayFoods);

displayFoods();
