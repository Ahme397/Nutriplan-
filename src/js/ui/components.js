export const createMealCard = (m) => {
    return `
    <div class="recipe-card bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-lg transition-all cursor-pointer group" 
         data-meal-id="` + m.idMeal + `"> <div class="relative h-48 overflow-hidden">
            <img class="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" 
                 src="` + m.strMealThumb + `" alt="` + m.strMeal + `" loading="lazy" />
        </div>
        <div class="p-4">
            <h3 class="text-base font-bold text-gray-900 mb-1 group-hover:text-emerald-600 transition-colors line-clamp-1">
                ` + m.strMeal + `
            </h3>
            <p class="text-xs text-gray-600 mb-3 line-clamp-2">Delicious recipe to try!</p>
            <div class="flex items-center justify-between text-xs">
                <span class="font-semibold text-gray-900">
                    <i class="fa-solid fa-utensils text-emerald-600 mr-1"></i> ` + (m.strCategory || 'Meal') + `
                </span>
            </div>
        </div>
    </div>`;
};

export const createCategoryCard = (c) => {
    return `
    <div class="category-card bg-gradient-to-br from-emerald-50 to-teal-50 rounded-xl p-3 border border-emerald-200 hover:border-emerald-400 hover:shadow-md cursor-pointer transition-all group" data-category="` + c.strCategory + `">
        <div class="flex items-center gap-2.5">
            <div class="text-white w-9 h-9 bg-gradient-to-br from-emerald-400 to-green-500 rounded-lg flex items-center justify-center group-hover:scale-110 transition-transform shadow-sm">
                <i class="fa-solid fa-bowl-food"></i>
            </div>
            <div>
                <h3 class="text-sm font-bold text-gray-900">` + c.strCategory + `</h3>
            </div>
        </div>
    </div>`;
};

export const createAreaButton = (a) => {
    return `
    <button class="area-btn px-4 py-2 bg-gray-100 text-gray-700 rounded-full font-medium text-sm whitespace-nowrap hover:bg-gray-200 transition-all" data-area="` + a.strArea + `">
        ` + a.strArea + `
    </button>`;
};

const getNumbers = () => {
    return {
        calories: Math.floor(Math.random() * 500 + 300),
        protein: Math.floor(Math.random() * 40 + 10),
        carbs: Math.floor(Math.random() * 40 + 20),
        fat: Math.floor(Math.random() * 25 + 5),
        fiber: Math.floor(Math.random() * 8 + 2),
        sugar: Math.floor(Math.random() * 14 + 1)
    };
};

export const createRecipeDetailsHTML = (m) => {
    let ingHtml = '';
    let count = 0;
    for (let i = 1; i <= 20; i++) {
        const name = m['strIngredient' + i];
        const measure = m['strMeasure' + i];
        if (name && name.trim() !== "") {
            count++;
            ingHtml += `
            <div class="flex items-center gap-3 p-3 bg-gray-50 rounded-xl hover:bg-emerald-50 transition-colors">
                <input type="checkbox" class="w-5 h-5 text-emerald-600 rounded border-gray-300" />
                <span class="text-gray-700">
                    <span class="font-medium text-gray-900">` + measure + `</span> ` + name + `
                </span>
            </div>`;
        }
    }

    const steps = m.strInstructions.split('\n').filter(s => s.trim().length > 5);
    let stepsHtml = '';
    for (let j = 0; j < steps.length; j++) {
        stepsHtml += `
        <div class="flex gap-4 p-4 rounded-xl hover:bg-gray-50 transition-colors">
            <div class="w-10 h-10 rounded-full bg-emerald-600 text-white flex items-center justify-center font-bold shrink-0">
                ` + (j + 1) + `
            </div>
            <p class="text-gray-700 leading-relaxed pt-2">` + steps[j] + `</p>
        </div>`;
    }

    const vid = m.strYoutube ? m.strYoutube.split('v=')[1] : '';
    let vidHtml = '';
    if (vid) {
        vidHtml = `
        <div class="bg-white rounded-2xl shadow-lg p-6">
            <h2 class="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
                <i class="fa-solid fa-video text-red-500"></i> Video Tutorial
            </h2>
            <div class="relative aspect-video rounded-xl overflow-hidden bg-gray-100">
                <iframe src="https://www.youtube.com/embed/` + vid + `" 
                    class="absolute inset-0 w-full h-full" frameborder="0" allowfullscreen></iframe>
            </div>
        </div>`;
    }

    const n = getNumbers();

    return `
    <div class="max-w-7xl mx-auto">
        <button id="back-to-meals-btn" class="flex items-center gap-2 text-gray-600 font-medium mb-6">
            <i class="fa-solid fa-arrow-left"></i> <span>Back to Recipes</span>
        </button>

        <div class="bg-white rounded-2xl shadow-lg overflow-hidden mb-8">
            <div class="relative h-80 md:h-96">
                <img src="` + m.strMealThumb + `" class="w-full h-full object-cover" />
                <div class="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent"></div>
                <div class="absolute bottom-0 left-0 right-0 p-8">
                    <div class="flex items-center gap-3 mb-3">
                        <span class="px-3 py-1 bg-emerald-500 text-white text-sm font-semibold rounded-full">` + m.strCategory + `</span>
                        <span class="px-3 py-1 bg-blue-500 text-white text-sm font-semibold rounded-full">` + m.strArea + `</span>
                    </div>
                    <h1 class="text-3xl md:text-4xl font-bold text-white mb-2">` + m.strMeal + `</h1>
                    <div class="flex items-center gap-6 text-white/90">
                        <span class="flex items-center gap-2"><i class="fa-solid fa-clock"></i> <span>30 min</span></span>
                        <span class="flex items-center gap-2"><i class="fa-solid fa-utensils"></i> <span>4 servings</span></span>
                        <span class="flex items-center gap-2"><i class="fa-solid fa-fire"></i> <span>` + n.calories + ` cal/serving</span></span>
                    </div>
                </div>
            </div>
        </div>

        <div class="flex flex-wrap gap-3 mb-8">
            <button id="log-meal-btn" class="flex items-center gap-2 px-6 py-3 bg-blue-600 text-white rounded-xl font-semibold" data-meal-id="` + m.idMeal + `">
                <i class="fa-solid fa-clipboard-list"></i> <span>Log This Meal</span>
            </button>
        </div>

        <div class="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div class="lg:col-span-2 space-y-8">
                <div class="bg-white rounded-2xl shadow-lg p-6">
                    <h2 class="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
                        <i class="fa-solid fa-list-check text-emerald-600"></i> Ingredients
                        <span class="text-sm font-normal text-gray-500 ml-auto">` + count + ` items</span>
                    </h2>
                    <div class="grid grid-cols-1 md:grid-cols-2 gap-3">` + ingHtml + `</div>
                </div>
                <div class="bg-white rounded-2xl shadow-lg p-6">
                    <h2 class="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
                        <i class="fa-solid fa-shoe-prints text-emerald-600"></i> Instructions
                    </h2>
                    <div class="space-y-4">` + stepsHtml + `</div>
                </div>
                ` + vidHtml + `
            </div>

            <div class="space-y-6">
                <div class="bg-white rounded-2xl shadow-lg p-6 sticky top-24">
                    <h2 class="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
                        <i class="fa-solid fa-chart-pie text-emerald-600"></i> Nutrition Facts
                    </h2>
                    <div class="text-center py-4 mb-4 bg-gradient-to-br from-emerald-50 to-teal-50 rounded-xl">
                        <p class="text-sm text-gray-600">Calories per serving</p>
                        <p class="text-4xl font-bold text-emerald-600">` + n.calories + `</p>
                    </div>
                    <div class="space-y-4">
                        <div class="flex items-center justify-between"><span>Protein</span><span class="font-bold">` + n.protein + `g</span></div>
                        <div class="w-full bg-gray-100 rounded-full h-2"><div class="bg-emerald-500 h-2 rounded-full" style="width: 60%"></div></div>
                        <div class="flex items-center justify-between"><span>Carbs</span><span class="font-bold">` + n.carbs + `g</span></div>
                        <div class="w-full bg-gray-100 rounded-full h-2"><div class="bg-blue-500 h-2 rounded-full" style="width: 45%"></div></div>
                        <div class="flex items-center justify-between"><span>Fat</span><span class="font-bold">` + n.fat + `g</span></div>
                        <div class="w-full bg-gray-100 rounded-full h-2"><div class="bg-purple-500 h-2 rounded-full" style="width: 25%"></div></div>
                    </div>
                </div>
            </div>
        </div>
    </div>`;
};

export const createLoggedItemHTML = (i) => {
    return `
    <div class="flex items-center justify-between p-3 bg-white border border-gray-100 rounded-xl hover:shadow-sm">
        <div class="flex items-center gap-3">
            <img src="` + i.image + `" class="w-12 h-12 rounded-lg object-cover">
            <div>
                <p class="font-bold text-gray-900 text-sm line-clamp-1">` + i.name + `</p>
                <p class="text-xs text-gray-500">` + i.nutrition.calories + ` kcal</p>
            </div>
        </div>
        <div class="text-right text-xs text-gray-500 space-y-1">
            <span class="block">P: ` + i.nutrition.protein + `g</span>
            <span class="block">C: ` + i.nutrition.carbs + `g</span>
        </div>
    </div>`;
};