
const cats = [
    {name: "Minka",race:"Mischling",age:"2"},
    {name: "Luna",race:"Ragdoll",age:"1"},
    {name: "Simba",race:"Britisch Kurzhaar",age:"2"},
    {name: "Bella",race:"Maine Coon",age:"5"},
    {name: "Whiskers",race:"Ragdoll",age:"3"},
    {name: "Nala",race:"Angora",age:"4"},
    {name: "Oscar",race:"Britisch Kurzhaar",age:"8"},
    {name: "Milo",race:"Mischling",age:"3"},
    {name: "Tiger",race:"Mischling",age:"1"}
    
 
  ];
  
  const listContainer = document.getElementById("catList");
  const searchInput = document.getElementById("searchInput");
  const raceInput = document.getElementById("raceFilter");
  const ageInput = document.getElementById("ageInput")
  
  function renderList(data) {
    listContainer.innerHTML = "";
    data.forEach(cat => {
      const row = document.createElement("tr");
      row.innerHTML = `<td>${cat.name}</td>
      <td>${cat.race}</td>
      <td>${cat.age} </td>`;
      row.id=`${cat.race}`;
      listContainer.appendChild(row);
    });
  }
  
  renderList(cats);
  
  searchInput.addEventListener("input", () => {
    const searchValue = searchInput.value.toLowerCase();
    const filteredCats = cats.filter(cat => cat.name.toLowerCase().includes(searchValue));
    renderList(filteredCats);
  });
  raceInput.addEventListener("change", () => {
    const raceValue = raceInput.value.toLowerCase();
    if(raceValue === "all"){
      renderList(cats);
    }
    else{
    const filteredCats = cats.filter(cat => cat.race.toLowerCase().includes(raceValue));
    
    renderList(filteredCats);
    }
    
  });
  ageInput.addEventListener("input", () => {
    const ageValue = ageInput.value.toLowerCase();
    const age = document.getElementById("rangeValue");
    age.textContent = ageValue;
    const filteredCats = cats.filter(cat => cat.age<=ageValue);
    renderList(filteredCats);
  });
  