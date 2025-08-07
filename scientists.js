const prizeListElement = document.querySelector(".prize-list");
const getSearchInput = document.getElementById('search-input');

async function main(num, filter) {
  let searchTerm = getSearchInput.value;
  const prize = await fetch(
    "https://api.nobelprize.org/v1/laureate.json?gender=All"
  );
  const prizeData = await prize.json();
  const loadingSpinner = document.getElementById('search__loading--spinner--search');
  loadingSpinner.style.display = "block";
  setTimeout(() => {
  loadingSpinner.style.display = "none";
  let filteredArr = prizeData.laureates.filter(element => 
    element.prizes[0].year.includes(searchTerm) ||
    (element.prizes?.[0]?.affiliations?.[0]?.name ?? '').toLowerCase().includes(searchTerm.toLowerCase()) ||
    (element.prizes?.[0]?.category ?? '').toLowerCase().includes(searchTerm.toLowerCase()) ||
    (element.prizes?.[0]?.motivation ?? '').toLowerCase().includes(searchTerm.toLowerCase()) ||
    (element.firstname?? '').toLowerCase().includes(searchTerm.toLowerCase()) ||
    (element.surname?? '').toLowerCase().includes(searchTerm.toLowerCase()) ||
    (element.bornCountry?? '').toLowerCase().includes(searchTerm.toLowerCase())
);

  if (filter === "YEAR-ASCENDING") {
    filteredArr.sort((a,b) => a.prizes[0].year - b.prizes[0].year)
  }
  else if (filter === "YEAR-DESCENDING") {
    filteredArr.sort((a,b) => b.prizes[0].year - a.prizes[0].year)
  }
  else if (filter === "FIRST NAME") {
    filteredArr.sort((a,b) => a.firstname.localeCompare(b.firstname))
  }
  else if (filter === "LAST NAME") {
    filteredArr.sort((a,b) => a.surname.localeCompare(b.surname))
  }
  else if (filter === "SUBJECT") {
    filteredArr.sort((a,b) => a.prizes[0].category.localeCompare(b.prizes[0].category))
  }

  if (num === 6) {
    prizeListElement.innerHTML = filteredArr.slice(0,num)
      .map((prize) =>filteredPrizeHTML(prize)).join("");
  }
  else {prizeListElement.innerHTML = filteredArr
    .map((prize) =>filteredPrizeHTML(prize)).join("");
  }
  if (filteredArr.length === 0) {
    window.alert('Your search word turned up no results. Try another keyword for other Nobel Prize recipients.');
  }

}, 1000);
  
}

function filterWinners(event) {
  main('all', event.target.value);
}

function onSearch() {
    main('all');
}

function onSearchSix() {
    main(6);
}

function filteredPrizeHTML(prize) {
  return `<div class="prize-card">
              <div class="prize-card__container">
                  <h3>${prize.firstname} ${prize.surname}</h4>
                    <p><b>Category:</b> ${prize.prizes[0].category}</p>
                    <p><b>Year:</b> ${prize.prizes[0].year}</p>
                    <p><b>University Affiliation:</b> ${prize.prizes[0].affiliations[0].name}</p>
                    <p><b>Country of Origin:</b> ${prize.bornCountry}</p>
                    <p><b>Description:</b> ${prize.prizes[0].motivation}</p>
              </div>
          </div>`;
}