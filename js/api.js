const API_URL = 'https://dummyjson.com/products?limit=12&select=id,title,description,category';

export async function loadProjects()
{
    const response = await fetch(API_URL);

    if (!response.ok)
    {
        throw new Error('Сервер ответил с ошибкой ' + response.status);
    }

    const data = await response.json();

    return data.products;
}
