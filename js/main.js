import { loadProjects } from './api.js';
import { renderCards, renderFilters } from './render.js';

const allCat = 'all';

const errorBox = document.getElementById('error');
const errorText = document.getElementById('error-text');
const portfolio = document.getElementById('portfolio');
const filtersBox = document.getElementById('filters');
const projectsBox = document.getElementById('projects');
const emptyBox = document.getElementById('empty');

let projects = [];
let categories = [];
let currentCategory = allCat;

function getCategories(list)
{
    const result = [];

    for (const project of list)
    {
        if (result.includes(project.category) === false)
        {
            result.push(project.category);
        }
    }

    return result;
}

function filterProjects(list, category)
{
    if (category === allCat)
    {
        return list;
    }

    return list.filter(project => project.category === category);
}

function getFilterItems()
{
    const items = [
{ value: allCat, title: 'all', active: currentCategory === allCat }
    ];
    for (const category of categories)
    {
        items.push({ value: category, title: category, active: currentCategory === category });
    }

    return items;
}

function draw()
{
    const visible = filterProjects(projects, currentCategory);
    renderFilters(filtersBox, getFilterItems(), selectCategory);
    renderCards(projectsBox, visible);
    emptyBox.hidden = visible.length > 0;
}

function selectCategory(category)
{
    currentCategory = category;
    draw();
}

async function start()
{
    errorBox.hidden = true;
    portfolio.hidden = true;

    try
    {
        projects = await loadProjects();
        categories = getCategories(projects);
        currentCategory = 'all';
        portfolio.hidden = false;
        draw();
    }
    catch (error)
    {
        console.error(error);
        errorBox.hidden = false;
        errorText.textContent = 'Ошибка загрузки проектов.';
    }
}

start();
