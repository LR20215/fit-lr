const recipes = [
    {
        title: "Poulet Curry & Riz",
        img: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c",
        ingredients: ["150g filet de poulet", "80g riz basmati", "1 càs curry", "100ml lait de coco light", "brocoli et carottes"],
        steps: ["Cuire le riz", "Faire revenir le poulet avec le curry", "Ajouter légumes et lait de coco", "Laisser mijoter 10-12 minutes"],
        prepTime: "10 min",
        cookTime: "20 min",
        ovenTemp: "Aucun",
        protein: "45g"
    },
    {
        title: "Shake Banane Beurre de Cacahuète",
        img: "https://images.unsplash.com/photo-1565299623644-8c2e6e5f5e5e",
        ingredients: ["1 banane mûre", "30g whey vanille", "20g beurre de cacahuète", "300ml lait d'amande", "30g avoine"],
        steps: ["Tout mettre dans un blender", "Mixer jusqu'à texture lisse"],
        prepTime: "5 min",
        cookTime: "0 min",
        ovenTemp: "Aucun",
        protein: "35g"
    },
    {
        title: "Saumon & Patate Douce",
        img: "https://images.unsplash.com/photo-1567620905732-2d1ec7ab7445",
        ingredients: ["150g saumon", "250g patate douce", "200g brocoli"],
        steps: ["Préchauffer le four", "Couper patates en cubes", "Cuire le saumon et les légumes"],
        prepTime: "10 min",
        cookTime: "25 min",
        ovenTemp: "200°C",
        protein: "40g"
    },
    {
        title: "Omelette Légumes & Fromage",
        img: "https://images.unsplash.com/photo-1555126634-323283e090fa",
        ingredients: ["3 œufs", "épinards frais", "tomate", "50g fromage blanc 0%"],
        steps: ["Battre les œufs", "Cuire les légumes à la poêle", "Ajouter œufs et fromage"],
        prepTime: "5 min",
        cookTime: "8 min",
        ovenTemp: "Aucun",
        protein: "28g"
    },
    {
        title: "Pancakes Protéinés",
        img: "https://images.unsplash.com/photo-1511699651485-9c9c6c4c3c3c",
        ingredients: ["50g flocons d'avoine", "2 œufs", "20g whey", "1 banane", "cannelle"],
        steps: ["Mixer tous les ingrédients", "Cuire à la poêle à feu moyen"],
        prepTime: "5 min",
        cookTime: "10 min",
        ovenTemp: "Aucun",
        protein: "30g"
    },
    {
        title: "Bowl Poulet Avocat",
        img: "https://images.unsplash.com/photo-1593253482264-2c0c8f3e5c3a",
        ingredients: ["150g poulet grillé", "1 avocat", "100g riz", "tomate cerise"],
        steps: ["Cuire le poulet et le riz", "Assembler le bowl"],
        prepTime: "12 min",
        cookTime: "15 min",
        ovenTemp: "Aucun",
        protein: "42g"
    },
    {
        title: "Steak & Légumes Grillés",
        img: "https://images.unsplash.com/photo-1598679253544-2c9797f2f5e5",
        ingredients: ["150g steak", "haricots verts", "courgettes"],
        steps: ["Griller le steak", "Cuire les légumes à la poêle"],
        prepTime: "5 min",
        cookTime: "15 min",
        ovenTemp: "Aucun",
        protein: "48g"
    },
    {
        title: "Barres Protéinées Maison",
        img: "https://images.unsplash.com/photo-1627308595229-5e2a2a5b5e5e",
        ingredients: ["50g avoine", "30g whey", "2 càs beurre cacahuète", "1 càs miel"],
        steps: ["Mélanger tous les ingrédients", "Tasser dans un moule", "Mettre au frigo"],
        prepTime: "10 min",
        cookTime: "0 min",
        ovenTemp: "Aucun (frigo 1h)",
        protein: "25g"
    },
    {
        title: "Chili Con Carne Light",
        img: "https://images.unsplash.com/photo-1517244683841-3f5c0f8a3e5c",
        ingredients: ["150g bœuf haché 5%", "haricots rouges", "tomates concassées"],
        steps: ["Faire revenir la viande", "Ajouter haricots et tomates", "Laisser mijoter"],
        prepTime: "10 min",
        cookTime: "25 min",
        ovenTemp: "Aucun",
        protein: "40g"
    },
    {
        title: "Wrap Poulet & Avocat",
        img: "https://images.unsplash.com/photo-1546833999-8feaff55ab30",
        ingredients: ["1 tortilla", "150g poulet", "1/2 avocat", "salade"],
        steps: ["Griller le poulet", "Assembler le wrap"],
        prepTime: "8 min",
        cookTime: "10 min",
        ovenTemp: "Aucun",
        protein: "38g"
    },
    {
        title: "Shake Fraise Protéiné",
        img: "https://images.unsplash.com/photo-1565299585323-38d6f7f4e6f7",
        ingredients: ["200g fraises", "30g whey", "300ml lait amande"],
        steps: ["Mixer tous les ingrédients"],
        prepTime: "5 min",
        cookTime: "0 min",
        ovenTemp: "Aucun",
        protein: "30g"
    },
    {
        title: "Saumon au Four & Quinoa",
        img: "https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8",
        ingredients: ["150g saumon", "80g quinoa", "asperges"],
        steps: ["Préchauffer le four", "Cuire le saumon et les asperges"],
        prepTime: "10 min",
        cookTime: "20 min",
        ovenTemp: "190°C",
        protein: "42g"
    },
    {
        title: "Crêpes Protéinées Chocolat",
        img: "https://images.unsplash.com/photo-1604152135912-04a022e8786f",
        ingredients: ["40g avoine", "2 œufs", "20g whey chocolat", "lait"],
        steps: ["Mixer", "Cuire à la poêle"],
        prepTime: "5 min",
        cookTime: "12 min",
        ovenTemp: "Aucun",
        protein: "28g"
    },
    {
        title: "Bœuf Stir Fry",
        img: "https://images.unsplash.com/photo-1565956510715-1c4e3c4a5d5c",
        ingredients: ["150g bœuf", "légumes pour wok", "sauce soja light"],
        steps: ["Faire revenir à feu vif"],
        prepTime: "8 min",
        cookTime: "10 min",
        ovenTemp: "Aucun",
        protein: "42g"
    },
    {
        title: "Tacos Poulet Épicé",
        img: "https://images.unsplash.com/photo-1556909114-f6e7ad7d5c6e",
        ingredients: ["Tortillas", "150g poulet", "avocat", "salsa"],
        steps: ["Cuire poulet épicé", "Assembler les tacos"],
        prepTime: "10 min",
        cookTime: "12 min",
        ovenTemp: "Aucun",
        protein: "38g"
    },
    {
        title: "Œufs Brouillés & Saumon Fumé",
        img: "https://images.unsplash.com/photo-1621996346565-e3dbc353d2e5",
        ingredients: ["3 œufs", "50g saumon fumé", "épinards"],
        steps: ["Cuire les œufs brouillés avec épinards"],
        prepTime: "5 min",
        cookTime: "6 min",
        ovenTemp: "Aucun",
        protein: "32g"
    },
    {
        title: "Bowl Saumon & Mangue",
        img: "https://images.unsplash.com/photo-1546833999-8feaff55ab30",
        ingredients: ["150g saumon", "1/2 mangue", "riz", "avocat"],
        steps: ["Cuire saumon et riz", "Assembler"],
        prepTime: "12 min",
        cookTime: "18 min",
        ovenTemp: "200°C",
        protein: "40g"
    },
    {
        title: "Poulet Basquaise",
        img: "https://images.unsplash.com/photo-1600585154340-be6161a56a9c",
        ingredients: ["150g poulet", "poivrons", "tomates", "oignon"],
        steps: ["Faire mijoter le tout"],
        prepTime: "10 min",
        cookTime: "25 min",
        ovenTemp: "Aucun",
        protein: "44g"
    },
    {
        title: "Muffins Protéinés Banane",
        img: "https://images.unsplash.com/photo-1600585154340-be6161a56a9c",
        ingredients: ["2 bananes", "2 œufs", "40g avoine", "20g whey"],
        steps: ["Mixer", "Cuire au four"],
        prepTime: "8 min",
        cookTime: "20 min",
        ovenTemp: "180°C",
        protein: "22g par muffin"
    },
    {
        title: "Salade Thon & Œufs",
        img: "https://images.unsplash.com/photo-1600585154340-be6161a56a9c",
        ingredients: ["1 boîte thon", "2 œufs durs", "salade verte", "tomate"],
        steps: ["Assembler la salade"],
        prepTime: "5 min",
        cookTime: "0 min",
        ovenTemp: "Aucun",
        protein: "35g"
    }
];

// Génère les cartes
function createRecipeCards() {
    const container = document.getElementById('recipeGrid');
    container.innerHTML = '';
    recipes.forEach(recipe => {
        const card = document.createElement('div');
        card.className = 'recipe-card';
        card.innerHTML = `
            <img src="${recipe.img}" alt="${recipe.title}">
            <h3>${recipe.title}</h3>
        `;
        card.onclick = () => showRecipe(recipe);
        container.appendChild(card);
    });
}

// Afficher le modal
function showRecipe(recipe) {
    const modal = document.createElement('div');
    modal.className = 'modal';
    modal.innerHTML = `
        <div class="modal-content">
            <span class="close">&times;</span>
            <h2>${recipe.title}</h2>
            <img src="${recipe.img}" style="width:100%; border-radius:12px; margin:15px 0;">
           
            <h3>Ingrédients</h3>
            <ul>${recipe.ingredients.map(i => `<li>${i}</li>`).join('')}</ul>
           
            <h3>Étapes de préparation</h3>
            <ol>${recipe.steps.map(s => `<li>${s}</li>`).join('')}</ol>
           
            <p><strong>Temps de préparation :</strong> ${recipe.prepTime}</p>
            <p><strong>Temps de cuisson :</strong> ${recipe.cookTime}</p>
            <p><strong>Température du four :</strong> ${recipe.ovenTemp}</p>
            <p><strong>Protéines :</strong> ${recipe.protein}</p>
        </div>
    `;
    document.body.appendChild(modal);
    modal.querySelector('.close').onclick = () => modal.remove();
    modal.onclick = (e) => { if (e.target === modal) modal.remove(); };
}

document.addEventListener('DOMContentLoaded', createRecipeCards);

// ==================== MENU BURGER ====================
const burger = document.getElementById('burger');
const menuMobile = document.getElementById('menu-mobile');

if (burger && menuMobile) {
    burger.addEventListener('click', () => {
        burger.classList.toggle('active');
        menuMobile.classList.toggle('active');
    });
}