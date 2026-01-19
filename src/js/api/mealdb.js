const URL = 'https://www.themealdb.com/api/json/v1/1/';

export const fetchCategories = async () => {
    const r = await fetch(URL + 'categories.php');
    const d = await r.json();
    return d.categories;
};

export const fetchAreas = async () => {
    const r = await fetch(URL + 'list.php?a=list');
    const d = await r.json();
    return d.meals; 
};

export const fetchInitialMeals = async () => {
    const r = await fetch(URL + 'search.php?s=');
    const d = await r.json();
    let m = d.meals;
    if (m) {
        return m.slice(0, 25);
    } else {
        return [];
    }
};

export const filterMeals = async (t, v) => {
    const r = await fetch(URL + 'filter.php?' + t + '=' + v);
    const d = await r.json();
    if (d.meals) {
        return d.meals.slice(0, 25);
    } else {
        return [];
    }
};

export const fetchMealById = async (id) => {
    const res = await fetch(URL + 'lookup.php?i=' + id);
    const data = await res.json();
    if (data.meals) {
        return data.meals[0];
    } else {
        return null;
    }
};