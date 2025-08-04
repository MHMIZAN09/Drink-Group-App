let groupCount = 0;

const allDrinksProduct = () => {
  fetch('https://www.thecocktaildb.com/api/json/v1/1/search.php?s=margarita')
    .then((res) => res.json())
    .then((data) => {
      displayDrinks(data.drinks);
    })
    .catch((err) => {
      console.error('Error fetching drinks:', err);
    });
};

function displayDrinks(drinks) {
  const container = document.getElementById('drinksContainer');

  drinks.forEach((drink) => {
    const createDiv = document.createElement('div');
    createDiv.classList.add('col-md-4', 'mb-4');

    createDiv.innerHTML = `
      <div class="card h-100 shadow-sm">
        <img src="${drink.strDrinkThumb}" class="card-img-top" alt="${
      drink.strDrink
    }" />
        <div class="card-body d-flex flex-column">
          <h5 class="card-title">Name: ${drink.strDrink}</h5>
          <p class="card-subtitle mb-2 text-muted">Category: ${
            drink.strCategory
          }</p>
          <p class="card-text">Instructions: ${drink.strInstructions.slice(
            0,
            15
          )}...</p>
          <div class="mt-auto d-flex justify-content-between">
            <button class="btn btn-success btn-sm" onclick="handleAddToGroup('${
              drink.strDrink
            }', '${drink.strDrinkThumb}')">Add to Group</button>
            <button class="btn btn-primary btn-sm" onclick='showDrinkDetails("${
              drink.strDrink
            }")'>Details</button>
          </div>
        </div>
      </div>
    `;

    container.appendChild(createDiv);
  });
}

const handleAddToGroup = (drinkName, drinkThumb) => {
  if (groupCount >= 7) {
    alert("You can't add more than 7 items to the group!");
    return;
  }

  groupCount++;

  const groupContainer = document.getElementById('groupContainer');
  const div = document.createElement('div');
  div.classList.add(
    'border',
    'rounded',
    'p-2',
    'mb-2',
    'bg-light',
    'd-flex',
    'align-items-center',
    'gap-2'
  );

  const slSpan = document.createElement('span');
  slSpan.textContent = groupCount + '.';
  slSpan.classList.add('fw-bold', 'me-2');

  const img = document.createElement('img');
  img.src = drinkThumb;
  img.alt = drinkName;
  img.style.width = '40px';
  img.style.height = '40px';
  img.style.objectFit = 'cover';
  img.style.borderRadius = '4px';

  const nameSpan = document.createElement('span');
  nameSpan.textContent = drinkName;
  nameSpan.classList.add('fw-bold', 'text-primary');

  div.appendChild(slSpan);
  div.appendChild(img);
  div.appendChild(nameSpan);

  groupContainer.appendChild(div);

  document.getElementById('groupCountDisplay').innerHTML = `
    <p class="fs-4 text-center fw-bold mb-2"> Total Items: <span class="text-danger">${groupCount}</span></p>
  `;
};

const searchDrinks = () => {
  const query = document.getElementById('searchInput').value.trim();
  fetch(`https://www.thecocktaildb.com/api/json/v1/1/search.php?s=${query}`)
    .then((res) => res.json())
    .then((data) => {
      if (!data.drinks) {
        displayNotFound();
      } else {
        displayDrinks(data.drinks);
      }
    });
};

function displayNotFound() {
  const container = document.getElementById('drinksContainer');
  container.innerHTML = `
    <div class="col-12">
      <div class="alert alert-warning text-center">
        No drinks found. Try a different search!
      </div>
    </div>
  `;
}

function showDrinkDetails(drinkName) {
  fetch(`https://www.thecocktaildb.com/api/json/v1/1/search.php?s=${drinkName}`)
    .then((res) => res.json())
    .then((data) => {
      const drink = data.drinks.find((d) => d.strDrink === drinkName);
      if (!drink) return;

      const detailsContainer = document.getElementById('modalBodyContent');
      detailsContainer.innerHTML = `
        <div class="card shadow-lg border-0">
          <div class="row g-0">
            <div class="col-md-4">
              <img src="${drink.strDrinkThumb}" class="img-fluid rounded-start" alt="${drink.strDrink}">
            </div>
            <div class="col-md-8">
              <div class="card-body">
                <h4 class="card-title text-primary">${drink.strDrink}</h4>
                <p><strong>Category:</strong> ${drink.strCategory}</p>
                <p><strong>Alcoholic:</strong> ${drink.strAlcoholic}</p>
                <p><strong>Glass:</strong> ${drink.strGlass}</p>
                <p><strong>Instructions:</strong> ${drink.strInstructions}</p>
              </div>
            </div>
          </div>
        </div>
      `;

      const modal = new bootstrap.Modal(
        document.getElementById('drinkDetailsModal')
      );
      modal.show();
    });
}

allDrinksProduct();
