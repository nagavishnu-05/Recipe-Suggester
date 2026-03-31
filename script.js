const recipe = [
    // 🥦 Vegetarian Recipes
    { 
        name: "Vegetable Biryani",
        ingredients: "Basmati rice, mixed vegetables, biryani masala, yogurt, onion, garlic",
        steps: [
            "Cook rice until 80% done.",
            "Sauté onions, garlic, and mixed vegetables.",
            "Add biryani masala and yogurt, mix well.",
            "Layer rice over veggies and steam for 10 minutes.",
            "Serve hot with raita."
        ]
    },
    { 
        name: "Paneer Butter Masala",
        ingredients: "Paneer, tomato, butter, cream, cashews, garam masala",
        steps: [
            "Blend tomato and cashews into a paste.",
            "Sauté paste in butter, add spices and cream.",
            "Add paneer cubes and simmer.",
            "Serve hot with naan or rice."
        ]
    },
    { 
        name: "Aloo Paratha",
        ingredients: "Wheat flour, potatoes, green chilies, coriander, ghee",
        steps: [
            "Knead dough and prepare potato stuffing.",
            "Roll out dough, stuff with potatoes, and seal.",
            "Cook on a hot griddle with ghee.",
            "Serve with yogurt or pickle."
        ]
    },
    { 
        name: "Chana Masala",
        ingredients: "Chickpeas, onion, tomato, cumin, coriander, garam masala",
        steps: [
            "Soak and boil chickpeas.",
            "Sauté onions and tomatoes with spices.",
            "Add chickpeas and simmer for 10 minutes.",
            "Serve with rice or bread."
        ]
    },
    { 
        name: "Dal Tadka",
        ingredients: "Lentils, garlic, ghee, cumin, red chilies, turmeric",
        steps: [
            "Boil lentils until soft.",
            "Prepare tempering with garlic, cumin, and red chilies.",
            "Pour tempering over dal and mix well.",
            "Serve with rice or chapati."
        ]
    },
    { 
        name: "Vegetable Pulao",
        ingredients: "Basmati rice, carrots, beans, peas, bay leaf, cumin",
        steps: [
            "Sauté spices in oil.",
            "Add chopped vegetables and mix well.",
            "Add rice and cook until done.",
            "Serve hot with raita."
        ]
    },
    { 
        name: "Rajma Curry",
        ingredients: "Kidney beans, onion, tomato, garlic, garam masala",
        steps: [
            "Soak and cook kidney beans until soft.",
            "Sauté onion, garlic, and tomato with spices.",
            "Add cooked beans and simmer.",
            "Serve with rice."
        ]
    },
    { 
        name: "Masala Dosa",
        ingredients: "Rice, urad dal, potatoes, mustard seeds, curry leaves",
        steps: [
            "Soak and grind rice and dal into a batter.",
            "Ferment overnight and prepare dosa on a pan.",
            "Make potato filling with spices and stuff dosa.",
            "Serve with chutney and sambar."
        ]
    },
    { 
        name: "Baingan Bharta",
        ingredients: "Eggplant, tomatoes, garlic, onion, cumin, coriander",
        steps: [
            "Roast eggplant over flame and peel skin.",
            "Mash and sauté with onions, tomatoes, and spices.",
            "Serve hot with roti or rice."
        ]
    },
    { 
        name: "Kadai Paneer",
        ingredients: "Paneer, bell peppers, tomato, onion, garam masala, ginger",
        steps: [
            "Sauté onion, ginger, and tomatoes.",
            "Add bell peppers and spices, mix well.",
            "Add paneer cubes and cook for 5 minutes.",
            "Serve with roti or naan."
        ]
    },

    // 🍗 Non-Vegetarian Recipes
    { 
        name: "Butter Chicken",
        ingredients: "Chicken, tomato puree, butter, cream, garam masala",
        steps: [
            "Marinate chicken with spices and yogurt.",
            "Cook in butter, add tomato puree and cream.",
            "Simmer for 15 minutes and serve hot."
        ]
    },
    { 
        name: "Mutton Rogan Josh",
        ingredients: "Mutton, yogurt, onions, Kashmiri red chili, cloves, cinnamon",
        steps: [
            "Marinate mutton with yogurt and spices.",
            "Sauté onions, add mutton, and slow cook.",
            "Simmer until tender and serve hot."
        ]
    },
    { 
        name: "Fish Fry",
        ingredients: "Fish, turmeric, chili powder, lemon, garlic, oil",
        steps: [
            "Marinate fish with spices and lemon juice.",
            "Heat oil and fry fish until golden brown.",
            "Serve hot with chutney."
        ]
    },
    { 
        name: "Egg Curry",
        ingredients: "Eggs, onion, tomato, coconut milk, curry leaves",
        steps: [
            "Boil and peel eggs.",
            "Prepare curry with onion, tomato, and coconut milk.",
            "Add eggs and simmer for 5 minutes.",
            "Serve with rice or roti."
        ]
    },
    { 
        name: "Grilled Chicken",
        ingredients: "Chicken, olive oil, garlic, lemon juice, pepper",
        steps: [
            "Marinate chicken with spices and lemon juice.",
            "Grill on medium heat until cooked.",
            "Serve hot with salad."
        ]
    },
    { 
        name: "Prawn Masala",
        ingredients: "Prawns, onion, tomato, mustard seeds, coconut milk",
        steps: [
            "Sauté onions, mustard seeds, and tomatoes.",
            "Add prawns and cook for 5 minutes.",
            "Pour coconut milk and simmer.",
            "Serve with rice."
        ]
    },
    { 
        name: "Chicken Kebab",
        ingredients: "Chicken, yogurt, garlic, ginger, chili powder",
        steps: [
            "Marinate chicken with yogurt and spices.",
            "Skewer and grill until golden brown.",
            "Serve with mint chutney."
        ]
    },
    { 
        name: "Mutton Keema",
        ingredients: "Mutton mince, onion, tomato, peas, spices",
        steps: [
            "Sauté onion and tomatoes with spices.",
            "Add mutton mince and cook until brown.",
            "Mix in peas and simmer.",
            "Serve with roti or rice."
        ]
    },
    { 
        name: "Fish Curry",
        ingredients: "Fish, tamarind, onion, tomato, coconut milk, mustard seeds",
        steps: [
            "Prepare tamarind-based curry with coconut milk.",
            "Add fish and cook for 10 minutes.",
            "Serve with rice."
        ]
    },
    { 
        name: "Tandoori Chicken",
        ingredients: "Chicken, yogurt, tandoori masala, lemon juice, butter",
        steps: [
            "Marinate chicken in yogurt and tandoori spices.",
            "Grill until charred and cooked.",
            "Serve with onions and lemon."
        ]
    },
    { 
        name: "Masala Dosa",
        ingredients: "Rice, urad dal, potatoes, mustard seeds, curry leaves, green chilies",
        steps: [
            "Soak and grind rice and dal into a batter, ferment overnight.",
            "Prepare potato masala with spices.",
            "Spread batter on a hot tawa, cook till crisp.",
            "Fill with potato masala and serve with chutney."
        ]
    },
    { 
        name: "Baingan Bharta",
        ingredients: "Eggplant, onion, tomato, garlic, green chilies, coriander",
        steps: [
            "Roast eggplant over an open flame, peel and mash.",
            "Sauté onions, garlic, and chilies in oil.",
            "Add mashed eggplant and tomatoes, cook well.",
            "Garnish with coriander and serve with roti."
        ]
    },
    { 
        name: "Palak Paneer",
        ingredients: "Spinach, paneer, garlic, onion, tomato, cream",
        steps: [
            "Blanch spinach and blend into a puree.",
            "Sauté onions, garlic, and tomatoes with spices.",
            "Add spinach puree and paneer cubes, mix well.",
            "Finish with cream and serve hot."
        ]
    },
    { 
        name: "Bhindi Masala",
        ingredients: "Okra, onion, tomato, cumin, coriander, turmeric",
        steps: [
            "Wash and dry okra, cut into pieces.",
            "Sauté onions and tomatoes with spices.",
            "Add okra and cook until soft.",
            "Serve with chapati or rice."
        ]
    },
    { 
        name: "Gobi Manchurian",
        ingredients: "Cauliflower, all-purpose flour, soy sauce, garlic, chili sauce",
        steps: [
            "Coat cauliflower florets in flour batter and deep-fry.",
            "Sauté garlic and chili sauce in oil.",
            "Toss fried cauliflower in sauce mix.",
            "Serve hot as a snack or with fried rice."
        ]
    },
    { 
        name: "Dhokla",
        ingredients: "Gram flour, yogurt, mustard seeds, curry leaves, green chilies",
        steps: [
            "Mix gram flour, yogurt, and water, ferment overnight.",
            "Steam the batter for 20 minutes.",
            "Prepare tempering with mustard seeds and green chilies.",
            "Pour tempering over dhokla and serve."
        ]
    },
    { 
        name: "Pav Bhaji",
        ingredients: "Potatoes, peas, tomatoes, onion, pav bhaji masala, butter",
        steps: [
            "Boil and mash vegetables.",
            "Sauté onions, tomatoes, and spices in butter.",
            "Mix mashed vegetables and simmer.",
            "Serve with buttered pav bread."
        ]
    },
    { 
        name: "Lemon Rice",
        ingredients: "Rice, mustard seeds, curry leaves, green chilies, lemon juice",
        steps: [
            "Cook rice and let it cool.",
            "Sauté mustard seeds, curry leaves, and chilies in oil.",
            "Mix with rice and add lemon juice.",
            "Serve with pickle or curd."
        ]
    },

    // 🍗 Non-Vegetarian Recipes
    { 
        name: "Pepper Chicken",
        ingredients: "Chicken, black pepper, onion, garlic, curry leaves",
        steps: [
            "Marinate chicken with spices.",
            "Sauté onions, garlic, and curry leaves in oil.",
            "Add chicken and black pepper, cook until done.",
            "Serve hot with rice or roti."
        ]
    },
    { 
        name: "Mutton Biryani",
        ingredients: "Basmati rice, mutton, yogurt, fried onions, biryani masala",
        steps: [
            "Marinate mutton with yogurt and spices.",
            "Cook mutton until tender.",
            "Layer with rice and cook on low flame.",
            "Serve hot with raita."
        ]
    },
    { 
        name: "Chicken 65",
        ingredients: "Chicken, yogurt, ginger-garlic paste, curry leaves, red chilies",
        steps: [
            "Marinate chicken with spices and yogurt.",
            "Deep-fry until crispy.",
            "Toss with sautéed curry leaves and red chilies.",
            "Serve hot as a snack."
        ]
    },
    { 
        name: "Egg Fried Rice",
        ingredients: "Rice, eggs, soy sauce, garlic, spring onions, carrots",
        steps: [
            "Scramble eggs in a pan.",
            "Sauté garlic, carrots, and spring onions.",
            "Add rice and soy sauce, mix well.",
            "Serve hot with chili sauce."
        ]
    },
    { 
        name: "Tandoori Fish",
        ingredients: "Fish, yogurt, tandoori masala, lemon juice, mustard oil",
        steps: [
            "Marinate fish with yogurt and spices.",
            "Grill until charred and cooked.",
            "Serve hot with lemon wedges."
        ]
    },
    { 
        name: "Chicken Soup",
        ingredients: "Chicken, ginger, garlic, carrots, black pepper, stock",
        steps: [
            "Boil chicken with ginger and garlic.",
            "Add chopped carrots and seasonings.",
            "Simmer for 20 minutes and serve hot."
        ]
    },
    { 
        name: "Mutton Curry",
        ingredients: "Mutton, onion, tomato, ginger, garlic, garam masala",
        steps: [
            "Sauté onions, tomatoes, and spices.",
            "Add mutton and cook until tender.",
            "Simmer and serve hot with rice or roti."
        ]
    },
    { 
        name: "Shrimp Pulao",
        ingredients: "Shrimp, basmati rice, onion, garam masala, bay leaf",
        steps: [
            "Sauté onions and spices in oil.",
            "Add shrimp and cook briefly.",
            "Mix in rice and water, cook until done.",
            "Serve hot with yogurt."
        ]
    },
    { 
        name: "Chole Bhature",
        ingredients: "Chickpeas, all-purpose flour, yogurt, onions, tomatoes, spices",
        steps: [
            "Soak and boil chickpeas with spices.",
            "Prepare onion-tomato gravy and mix with chickpeas.",
            "Make dough with flour and yogurt, roll into bhature.",
            "Deep-fry bhature and serve with chole."
        ]
    },
    { 
        name: "Rajma Chawal",
        ingredients: "Kidney beans, rice, onions, tomatoes, ginger, garlic, spices",
        steps: [
            "Soak and pressure cook kidney beans.",
            "Sauté onions, tomatoes, and spices, then add cooked beans.",
            "Simmer for 10 minutes and serve with rice."
        ]
    },
    { 
        name: "Malai Kofta",
        ingredients: "Paneer, potatoes, cream, cashews, onions, tomatoes, spices",
        steps: [
            "Mash paneer and potatoes, make balls, and deep-fry.",
            "Prepare rich onion-tomato gravy with cream.",
            "Add fried kofta and cook for a few minutes.",
            "Serve with naan or rice."
        ]
    },
    { 
        name: "Pani Puri",
        ingredients: "Semolina, potatoes, chickpeas, mint, tamarind, spices",
        steps: [
            "Prepare crispy puris from semolina dough.",
            "Make spicy mint water and tangy tamarind chutney.",
            "Stuff puris with potatoes, chickpeas, and flavored water.",
            "Serve immediately."
        ]
    },
    { 
        name: "Misal Pav",
        ingredients: "Sprouted lentils, onions, tomatoes, farsan, pav",
        steps: [
            "Cook sprouted lentils with spices.",
            "Prepare spicy gravy with onions and tomatoes.",
            "Serve with pav, topped with farsan and onions."
        ]
    },
    { 
        name: "Daal Baati Churma",
        ingredients: "Wheat flour, lentils, ghee, jaggery, spices",
        steps: [
            "Make dough, shape into baati, and bake until golden.",
            "Cook lentils with spices.",
            "Crush baati, mix with ghee and jaggery to make churma.",
            "Serve daal with baati and churma."
        ]
    },

    // 🍲 South Indian Dishes
    { 
        name: "Rasam",
        ingredients: "Tamarind, tomatoes, garlic, black pepper, cumin, coriander",
        steps: [
            "Boil tamarind extract with tomatoes and spices.",
            "Prepare tempering with mustard seeds and curry leaves.",
            "Simmer and serve hot with rice."
        ]
    },
    { 
        name: "Vada",
        ingredients: "Urad dal, green chilies, ginger, curry leaves, black pepper",
        steps: [
            "Soak and grind urad dal into a thick batter.",
            "Mix with chopped chilies, ginger, and spices.",
            "Shape into rings and deep-fry until golden.",
            "Serve with chutney and sambar."
        ]
    },
    { 
        name: "Kothu Parotta",
        ingredients: "Parotta, eggs, chicken, onions, tomatoes, curry leaves, spices",
        steps: [
            "Shred parotta into small pieces.",
            "Sauté onions, tomatoes, and spices.",
            "Add eggs and chicken, mix well with shredded parotta.",
            "Cook and serve hot."
        ]
    },
    { 
        name: "Appam with Stew",
        ingredients: "Rice flour, coconut milk, yeast, vegetables, coconut oil",
        steps: [
            "Ferment rice flour batter and make soft appams.",
            "Prepare coconut milk-based vegetable stew.",
            "Serve appams with hot stew."
        ]
    },

    // 🍖 Non-Vegetarian Dishes
    { 
        name: "Prawn Masala",
        ingredients: "Prawns, onions, tomatoes, garlic, curry leaves, spices",
        steps: [
            "Marinate prawns with turmeric and chili powder.",
            "Sauté onions, tomatoes, and spices.",
            "Add prawns, cook until done.",
            "Serve with rice or roti."
        ]
    },
    { 
        name: "Keema Paratha",
        ingredients: "Minced meat, whole wheat flour, onions, ginger, garlic, spices",
        steps: [
            "Cook minced meat with onions and spices.",
            "Stuff into wheat dough, roll into paratha.",
            "Cook on tawa with ghee until golden brown.",
            "Serve with yogurt and pickle."
        ]
    },
    { 
        name: "Butter Garlic Crab",
        ingredients: "Crab, butter, garlic, lemon juice, pepper, coriander",
        steps: [
            "Clean and cook crab in water.",
            "Sauté garlic in butter, add crab and spices.",
            "Toss well and serve hot with lemon wedges."
        ]
    },

    // 🥗 International Dishes
    { 
        name: "Sushi",
        ingredients: "Sushi rice, seaweed, salmon, avocado, soy sauce",
        steps: [
            "Prepare sushi rice with vinegar.",
            "Place seaweed on a bamboo mat, spread rice.",
            "Add salmon and avocado, roll tightly.",
            "Slice and serve with soy sauce."
        ]
    },
    { 
        name: "Tacos",
        ingredients: "Tortillas, ground beef, lettuce, cheese, salsa, sour cream",
        steps: [
            "Cook ground beef with spices.",
            "Warm tortillas and fill with beef, lettuce, and cheese.",
            "Top with salsa and sour cream.",
            "Serve immediately."
        ]
    },
    { 
        name: "Pasta Alfredo",
        ingredients: "Pasta, butter, cream, garlic, parmesan cheese, black pepper",
        steps: [
            "Cook pasta until al dente.",
            "Sauté garlic in butter, add cream and parmesan.",
            "Mix with pasta, season with black pepper.",
            "Serve hot."
        ]
    },
    { 
        name: "Falafel",
        ingredients: "Chickpeas, parsley, garlic, cumin, coriander, flour",
        steps: [
            "Blend chickpeas with spices and flour.",
            "Shape into balls and deep-fry until crispy.",
            "Serve with pita and tahini sauce."
        ]
    },
    { 
        name: "Shakshuka",
        ingredients: "Eggs, tomatoes, onion, bell peppers, garlic, spices",
        steps: [
            "Sauté onions, garlic, and bell peppers.",
            "Add tomatoes and simmer until thick.",
            "Make wells and crack eggs into them.",
            "Cover and cook until eggs are done."
        ]
    },
    { 
        name: "Ratatouille",
        ingredients: "Zucchini, eggplant, tomatoes, bell peppers, garlic, olive oil",
        steps: [
            "Slice vegetables into thin rounds.",
            "Layer in a baking dish and drizzle with olive oil.",
            "Bake until tender and serve."
        ]
    },
    { 
        name: "Paella",
        ingredients: "Rice, shrimp, chicken, saffron, bell peppers, peas",
        steps: [
            "Sauté chicken and shrimp in olive oil.",
            "Add rice, saffron, and broth, cook until done.",
            "Mix in bell peppers and peas.",
            "Serve hot."
        ]
    }
];

// Function to search for recipes
function searchRecipe(query) {
    let resultsTable = document.getElementById("results-table");
    resultsTable.innerHTML = ""; // Clear previous results

    let foundRecipes = recipes.filter(recipe => recipe.name.toLowerCase().includes(query.toLowerCase()));

    if (foundRecipes.length === 0) {
        resultsTable.innerHTML = `<tr><td colspan="4" class="text-center p-4 text-gray-500">❌ No recipes found</td></tr>`;
        return;
    }

    foundRecipes.forEach(recipe => {
        let row = document.createElement("tr");
        row.classList.add("border-b");

        row.innerHTML = `
            <td class="p-2">${recipe.name}</td>
            <td class="p-2">${recipe.ingredients}</td>
            <td class="p-2">${recipe.steps.join("<br>")}</td>
            <td class="p-2">
                <button class="bg-green-500 text-white px-3 py-1 rounded-md hover:bg-green-700" onclick="saveRecipe('${recipe.name}')">Save</button>
            </td>
        `;
        resultsTable.appendChild(row);
    });
}

// Function to save a recipe
function saveRecipe(recipeName) {
    let savedRecipes = JSON.parse(localStorage.getItem("savedRecipes")) || [];
    if (!savedRecipes.includes(recipeName)) {
        savedRecipes.push(recipeName);
        localStorage.setItem("savedRecipes", JSON.stringify(savedRecipes));
        alert("✅ Recipe saved successfully!");
    } else {
        alert("⚠ Recipe is already saved!");
    }
}

// Function to display saved recipes
function displaySavedRecipes() {
    let savedRecipes = JSON.parse(localStorage.getItem("savedRecipes")) || [];
    let savedList = document.getElementById("saved-list");
    savedList.innerHTML = "";

    if (savedRecipes.length === 0) {
        savedList.innerHTML = `<p class="text-gray-500">No saved recipes yet.</p>`;
        return;
    }

    savedRecipes.forEach(recipeName => {
        let listItem = document.createElement("li");
        listItem.classList.add("p-2", "border-b");
        listItem.textContent = recipeName;

        let removeBtn = document.createElement("button");
        removeBtn.textContent = "❌ Remove";
        removeBtn.classList.add("bg-red-500", "text-white", "px-2", "py-1", "ml-4", "rounded-md", "hover:bg-red-700");
        removeBtn.onclick = () => removeRecipe(recipeName);

        listItem.appendChild(removeBtn);
        savedList.appendChild(listItem);
    });
}

// Function to remove a saved recipe
function removeRecipe(recipeName) {
    let savedRecipes = JSON.parse(localStorage.getItem("savedRecipes")) || [];
    savedRecipes = savedRecipes.filter(name => name !== recipeName);
    localStorage.setItem("savedRecipes", JSON.stringify(savedRecipes));
    displaySavedRecipes();
}
