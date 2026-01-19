import * as api from './api/mealdb.js';
import * as ui from './ui/components.js';
import * as state from './state/appState.js';

const t1 = document.querySelector('#header-title');
const t2 = document.querySelector('#header-subtitle');
const loader = document.querySelector('#app-loading-overlay');

const allSections = [
    document.querySelector('#search-filters-section'),
    document.querySelector('#meal-categories-section'),
    document.querySelector('#all-recipes-section'),
    document.querySelector('#meal-details'),
    document.querySelector('#foodlog-section'),
    document.querySelector('#products-section')
];

const grid1 = document.querySelector('#recipes-grid');
const grid2 = document.querySelector('#categories-grid');
const areasDiv = document.querySelector('.flex.items-center.gap-3.overflow-x-auto'); 
const list1 = document.querySelector('#logged-items-list');
const btnClear = document.querySelector('#clear-foodlog');
const grid3 = document.querySelector('#products-grid');
const counter1 = document.querySelector('#products-count');

const myGoals = { calories: 2000, protein: 150, carbs: 250, fat: 70 };

async function init() {
    try {
        setup();
        checkHash(); 

        if(loader) {
            loader.style.display = 'flex';
        }

        const cats = await api.fetchCategories();
        const ars = await api.fetchAreas();
        const ms = await api.fetchInitialMeals();

        if(grid2) {
            let html = "";
            for(let i=0; i<cats.length; i++) {
                html += ui.createCategoryCard(cats[i]);
            }
            grid2.innerHTML = html;
        }
        
        if(areasDiv) {
            areasDiv.innerHTML = `<button class="area-btn px-4 py-2 bg-emerald-600 text-white rounded-full font-medium text-sm whitespace-nowrap" data-area="all">All Cuisines</button>`;
            let areaHtml = ars.map(a => ui.createAreaButton(a)).join('');
            areasDiv.innerHTML = areasDiv.innerHTML + areaHtml;
        }

        showMeals(ms);
        refreshLog();

    } catch (e) {
        console.log("error logic", e);
    } finally {
        if(loader) loader.style.display = 'none';
    }
}

function goTo(p) {
    for(let i=0; i<allSections.length; i++) {
        if(allSections[i]) allSections[i].classList.add('hidden');
    }
    
    if (p === 'home') {
        document.querySelector('#search-filters-section').classList.remove('hidden');
        document.querySelector('#meal-categories-section').classList.remove('hidden');
        document.querySelector('#all-recipes-section').classList.remove('hidden');
        t1.textContent = "Meals & Recipes";
        t2.textContent = "Discover delicious and nutritious recipes tailored for you";
    } else if (p === 'details') {
        document.querySelector('#meal-details').classList.remove('hidden');
        t1.textContent = "Recipe Details";
        t2.textContent = "View full recipe information";
    } else if (p === 'log') {
        document.querySelector('#foodlog-section').classList.remove('hidden');
        t1.textContent = "Food Log";
        t2.textContent = "Track your daily nutrition and food intake";
    } else if (p === 'scanner') {
        document.querySelector('#products-section').classList.remove('hidden');
        t1.textContent = "Product Scanner";
        t2.textContent = "Search packaged foods by name or barcode";
    }

    window.location.hash = p;
    
    const links = document.querySelectorAll('.nav-link');
    links.forEach(l => {
        l.classList.remove('bg-emerald-50', 'text-emerald-700', 'font-semibold');
        l.classList.add('text-gray-600');
    });

    let activeId = "";
    if(p === 'home') activeId = 'nav-meals';
    else if(p === 'log') activeId = 'nav-food-log';
    else activeId = 'nav-' + p;

    const activeLink = document.getElementById(activeId);
    if(activeLink) {
        activeLink.classList.add('bg-emerald-50', 'text-emerald-700', 'font-semibold');
    }

    window.scrollTo(0, 0);
}

function checkHash() {
    let h = window.location.hash.replace('#', '');
    if(h === 'home' || h === 'details' || h === 'log' || h === 'scanner') {
        goTo(h);
    } else {
        goTo('home');
    }
}

function showMeals(arr) {
    const txt = document.querySelector('#recipes-count');
    if(!grid1) return;
    
    if (arr && arr.length > 0) {
        grid1.innerHTML = arr.map(m => ui.createMealCard(m)).join('');
        if(txt) txt.textContent = "Showing " + arr.length + " recipes";
    } else {
        grid1.innerHTML = `<p class="col-span-full text-center py-10 text-gray-500">No recipes found.</p>`;
        if(txt) txt.textContent = "Showing 0 recipes";
    }
}

function refreshLog() {
    const s = state.getTodaySummary();
    
    doProgress('Calories', s.calories, myGoals.calories);
    doProgress('Protein', s.protein, myGoals.protein);
    doProgress('Carbs', s.carbs, myGoals.carbs);
    doProgress('Fat', s.fat, myGoals.fat);

    if (s.items.length > 0) {
        list1.innerHTML = s.items.map(i => ui.createLoggedItemHTML(i)).join('');
        btnClear.style.display = 'block';
    } else {
        list1.innerHTML = `<div class="text-center py-8 text-gray-500"><p>No meals logged today</p></div>`;
        btnClear.style.display = 'none';
    }
}

function doProgress(lab, now, total) {
    const allLabels = Array.from(document.querySelectorAll('.text-sm.font-semibold'));
    let target;
    for(let i=0; i<allLabels.length; i++) {
        if(allLabels[i].textContent.includes(lab)) {
            target = allLabels[i];
        }
    }
    
    if (target) {
        const div1 = target.closest('div').parentElement;
        const bar = div1.querySelector('.rounded-full > div');
        const info = div1.querySelector('.text-sm.text-gray-500');
        
        let p = (now / total) * 100;
        if(p > 100) p = 100;
        bar.style.width = p + "%";
        info.textContent = now + " / " + total;
    }
}

async function findProd(q) {
    grid3.innerHTML = '<p>Searching...</p>';
    try {
        const res = await fetch(`https://world.openfoodfacts.org/cgi/search.pl?search_terms=${q}&page_size=20&json=true`);
        const d = await res.json();
        drawProds(d.products, "Search results for " + q);
    } catch (err) {
        grid3.innerHTML = '<p>Error.</p>';
    }
}

async function findBarcode(b) {
    grid3.innerHTML = '<p>Scanning...</p>';
    try {
        const res = await fetch(`https://world.openfoodfacts.org/api/v0/product/${b}.json`);
        const d = await res.json();
        if(d.status === 1) {
            drawProds([d.product], "Barcode: " + b);
        } else {
            grid3.innerHTML = '<p>Not found.</p>';
        }
    } catch (err) {
        console.log(err);
    }
}

async function findCat(c) {
    grid3.innerHTML = '<p>Loading ' + c + '...</p>';
    try {
        const res = await fetch(`https://world.openfoodfacts.org/category/${c}.json?page_size=24`);
        const d = await res.json();
        if (d.products && d.products.length > 0) {
            drawProds(d.products, "Category: " + c);
        } else {
            grid3.innerHTML = '<p>Empty category.</p>';
        }
    } catch (err) {
        grid3.innerHTML = '<p>Failed to load.</p>';
    }
}

function drawProds(prods, title) {
    if(counter1) counter1.textContent = title;
    if (prods && prods.length > 0) {
        grid3.innerHTML = prods.map(p => ui.createProductCard(p)).join('');
    } else {
        grid3.innerHTML = '<p>No products.</p>';
    }
}

function setup() {
    window.addEventListener('hashchange', checkHash);

    const sInp = document.getElementById('search-input');
    if (sInp) {
        sInp.addEventListener('input', async (e) => {
            let v = e.target.value;
            if (v.length > 1) {
                if (loader) loader.style.display = 'flex';
                try {
                    const r = await fetch('https://www.themealdb.com/api/json/v1/1/search.php?s=' + v);
                    const d = await r.json();
                    if (d.meals) {
                        showMeals(d.meals);
                    } else {
                        if (grid1) grid1.innerHTML = '<p class="col-span-full text-center py-10">No results found.</p>';
                    }
                } catch (err) {
                    console.log(err);
                } finally {
                    if (loader) loader.style.display = 'none';
                }
            } 
            if (v === "") {
                const ms = await api.fetchInitialMeals();
                showMeals(ms);
            }
        });
    }

    document.getElementById('nav-meals')?.addEventListener('click', (e) => { e.preventDefault(); goTo('home'); });
    document.getElementById('nav-scanner')?.addEventListener('click', (e) => { e.preventDefault(); goTo('scanner'); });
    document.getElementById('nav-food-log')?.addEventListener('click', (e) => { e.preventDefault(); goTo('log'); });

    areasDiv?.addEventListener('click', async (e) => {
        const b = e.target.closest('.area-btn');
        if(!b) return;
        loader.style.display = 'flex';
        let data;
        if(b.dataset.area === 'all') {
            data = await api.fetchInitialMeals();
        } else {
            data = await api.filterMeals('a', b.dataset.area);
        }
        showMeals(data);
        loader.style.display = 'none';
    });

    grid2?.addEventListener('click', async (e) => {
        const c = e.target.closest('.category-card');
        if(c) {
            loader.style.display = 'flex';
            const data = await api.filterMeals('c', c.dataset.category);
            showMeals(data);
            loader.style.display = 'none';
        }
    });

    grid1?.addEventListener('click', async (e) => {
        const c = e.target.closest('.recipe-card');
        if (c) {
            loader.style.display = 'flex';
            const m = await api.fetchMealById(c.dataset.mealId);
            const detailArea = document.querySelector('#meal-details');
            if (m) {
                const n = { 
                    calories: 300, 
                    protein: 20,
                    carbs: 40, 
                    fat: 10 
                };
                detailArea.innerHTML = ui.createRecipeDetailsHTML(m, n);
                goTo('details');
            }
            loader.style.display = 'none';
        }
    });

    document.querySelector('#meal-details')?.addEventListener('click', async (e) => {
        if (e.target.closest('#back-to-meals-btn')) goTo('home');
        
        const lb = e.target.closest('#log-meal-btn');
        if (lb) {
            const m = await api.fetchMealById(lb.dataset.mealId);
            state.addMealToLog(m, { calories: 400, protein: 20, carbs: 40, fat: 10 });
            refreshLog();
            goTo('log');
        }
    });

    document.getElementById('search-product-btn')?.addEventListener('click', () => {
        const v = document.getElementById('product-search-input').value;
        if(v) findProd(v);
    });

    document.getElementById('lookup-barcode-btn')?.addEventListener('click', () => {
        const v = document.getElementById('barcode-input').value;
        if(v) findBarcode(v);
    });

    document.getElementById('product-categories')?.addEventListener('click', (e) => {
        const b = e.target.closest('.product-category-btn');
        if(b) {
            if(b.dataset.category) findCat(b.dataset.category);
        }
    });

    grid3?.addEventListener('click', (e) => {
        const b = e.target.closest('.log-product-btn'); 
        if(b) {
            const pData = { strMeal: b.dataset.name, strMealThumb: b.dataset.img };
            const nData = { calories: parseInt(b.dataset.cal || 0), protein: 0, carbs: 0, fat: 0 };
            state.addMealToLog(pData, nData);
            alert('Added!');
            refreshLog();
        }
    });

    btnClear?.addEventListener('click', () => {
        if(confirm('Clear everything?')) {
            state.clearLogs();
            refreshLog();
        }
    });
}

document.addEventListener('DOMContentLoaded', init);