const KEY = 'nutriplan_logs';

const getMyLogs = () => {
    const data = localStorage.getItem(KEY);
    if (data) {
        return JSON.parse(data);
    } else {
        return [];
    }
};

export const addMealToLog = (meal, nut) => {
    const all = getMyLogs();
    
    const obj = {
        id: Date.now(),
        mealId: meal.idMeal,
        name: meal.strMeal,
        image: meal.strMealThumb,
        date: new Date().toLocaleDateString('en-US'),
        nutrition: nut
    };

    all.push(obj);
    localStorage.setItem(KEY, JSON.stringify(all));
    return obj;
};

export const getTodaySummary = () => {
    const all = getMyLogs();
    const t = new Date().toLocaleDateString('en-US');
    
    const todayData = all.filter(item => item.date === t);

    let c = 0;
    let p = 0;
    let carb = 0;
    let f = 0;

    for (let i = 0; i < todayData.length; i++) {
        c = c + todayData[i].nutrition.calories;
        p = p + todayData[i].nutrition.protein;
        carb = carb + todayData[i].nutrition.carbs;
        f = f + todayData[i].nutrition.fat;
    }

    return {
        calories: c,
        protein: p,
        carbs: carb,
        fat: f,
        items: todayData
    };
};

export const clearLogs = () => {
    localStorage.removeItem(KEY);
};