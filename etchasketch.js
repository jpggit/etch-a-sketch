//Grab elements and set default values
const gridContainer = document.querySelector('.sketch-body');
const gridSizeInput = document.querySelector('.grid-size');

let gridSize = 60; // default

createGrid(gridSize); //run create grid to display a grid upon load

//function to remove the grid
function clearGrid() { 
  while (gridContainer.firstChild) {
    gridContainer.removeChild(gridContainer.firstChild);
  }
}

function createGrid(size) {
  clearGrid();  // clear previous grid
  gridContainer.style.setProperty('--cols', size); // set CSS var before building

  for (let i = 0; i < size * size; i++) {
    const gridDiv = document.createElement('div');
    gridDiv.classList.add('grid-square');
    gridDiv.addEventListener('mouseover', () => {
      gridDiv.classList.add('hovered');
    });
    gridContainer.appendChild(gridDiv);
  }
}

gridSizeInput.addEventListener('input', (e) => {
  const n = parseInt(e.target.value, 10);
  if (!Number.isInteger(n) || n <= 0) return; // ignore bad input
  gridSize = Math.min(n, 100); // cap at 100
  createGrid(gridSize); 
});



//grab elements and set default values
// run createGrid to get a grid upon load
//function clearGrid() clears grid using the .removeChild function
//core function: create grid: 
    //clear grid()
    //for loop that runs size*size times to: 
        //add squares
        //add event listener 'mouseover' => gridDiv.classList.add('hovered')
    //gridContainer.appendChild(gridDiv) - appends the grid divs to the parent container
//Grid size input: event listener that takes 'input' (e) => 
    //defines constant n that = parseInt(e.target.value);
    //if !Number.isIntever(n) || n<=0, then return an empty result;
    //gridSize calculation = Math.min(n, 100); //cap at 100
    //createGrid(gridSize)
