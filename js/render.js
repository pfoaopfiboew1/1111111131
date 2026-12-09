function createCard(project)
{
    const card = document.createElement('article');
    card.className = 'project';

    const body = document.createElement('div');
    body.className = 'project__body';

    const title = document.createElement('h3');
    title.textContent = project.title;

    const description = document.createElement('p');
    description.textContent = project.description;

    body.append(title, description);
    card.append(body);

    return card;
}

export function renderCards(container, projects)
{
    const fragment = document.createDocumentFragment();

    projects.forEach(project =>
    {
        fragment.append(createCard(project));
    });

    container.replaceChildren(fragment);
}

export function renderFilters(container, items, onSelect)
{
    const buttons = items.map(item =>
    {
        const button = document.createElement('button');
        button.type = 'button';
        button.className = 'button';
        button.textContent = item.title;

        if (item.active === true)
        {
            button.classList.add('active');
        }

        button.addEventListener('click', () => onSelect(item.value));

        return button;
    });

    container.replaceChildren(...buttons);
}
