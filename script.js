async function getData(gameMode){ // arguably the most important function
    const LoadData = await fetch('api.php') // using Fetch to connect to an api
      .then(response => response.json())  // gettinf raw json data
      .then(data => {   // working on a raw data
        // get the data necessary for the game
        let gameData = [];
        for(let i = 0; i < data.Data.length; i++)
          gameData.push([data.Data[i].Country, data.Data[i][gameMode]]);
        
        data = null; // delete whats useless
        
        game(gameData, gameMode);  // passing all the important data for the chosen mode, and starting the game

      })
      .catch(error => console.error('Error retrieving JSON data:', error)); // in case of any errors it will catch it
      
}

function game(gameData, gameMode = "", prev_country = null, score=0){ // game finstion itself
  function randomNumber(max){ // First function of the project
    return Math.floor(Math.random() * max); // returns a random number 
  }
  function compare(countries, choice){  // function that will compare if chosen country has bigger given value than the other
    if (countries[choice][1] >= countries[2 - (choice + 1)][1])
      return true;
    else
      return false;
  }
  function addComma(number){
    number = number.toString();
    first_comma = number.length % 3;
    let new_number = "";

    for (let i = 0; i < number.length; i++){
      if (i % 3 == number.length % 3 && i != 0)
        new_number += ", ";

      new_number += number[i];
    }
      return new_number;
  }
  // declaring all important constants and variables
  let max = gameData.length;
  let resoult = true;

  const leftDiv = document.getElementById('left');  // div for buttons
  const rightDiv = document.getElementById('right');
  const menuDiv = document.getElementById('menu');  // reusing menu div for score
  const leftTextDiv = document.getElementById('left_text'); // div for name of the country
  const rightTextDiv = document.getElementById('right_text');
  const flag_2 = document.getElementById('flag_2'); // div to display flag
  const flag_1 = document.getElementById('flag_1');
  const top_bar = document.getElementById('top_bar'); // reusing top bar to display game mode

  menuDiv.style.margin = "0";  // changing style of menuDiv so it will fit better when game starts

  if (gameMode == "Population") // giving a game mode title
    top_bar.textContent = "Population";
  if (gameMode == "Life_expectancy")
    top_bar.textContent = "Life Expectancy";
  if (gameMode == "Medical_personel")
    top_bar.textContent = "Medical Staff per 10 000 people";
  if (gameMode == "Alcohol_use")
    top_bar.textContent = "Liter of pure alcohol drunk per capita";
  if (gameMode == "Tobacco_use")
    top_bar.textContent = "Prevelance of Tabacco users";
  if (gameMode == "Water_access")
    top_bar.textContent = "Percent of population using safe to dring water";
    
  menuDiv.textContent = "Score: " + score; // adding a score counter
  

  let countries;

  if (!prev_country){     // if its first round, both countries are random
    let random_number1;
    let random_number2;
    while (true){       // making sure 2 same countries are not possible
      random_number1 = randomNumber(max);
      random_number2 = randomNumber(max);

      if (random_number1 != random_number2){
        if (typeof gameData[random_number1][1] !== "number") // sometimes value can be <1 or <0.1
          gameData.splice(random_number1, 1);           // it is necessary to remove "<"
        if (typeof gameData[random_number2][1] !== "number")
          gameData.splice(random_number2, 1);
        if (gameData[random_number2][1] != "-"){ // is some cases there is no data represented as "-"
          if (gameData[random_number1][1] != "-")  // countries like this cannot be a part of the game
          break;
        }
      }
    }
    
  countries = [gameData[random_number1], gameData[random_number2]]; // coutries that passed the previous test
  }

  else{ // if it is not a first round
      let new_country;  // making sure 2 same countries are not possible
      while (true){
        new_country = gameData[randomNumber(max)]; // checking the same things as above, but only for a new country
        if (new_country[0] != prev_country[0])
          if(typeof new_country[1] !== "number")
            gameData.splice(gameData.indexOf(new_country), 1);
          if (new_country[1] != "-"){
            if (new_country[1] != "-")
            break;
            }
      }
    if (prev_country[2] == 0){ // its to keep previous country on correct side 0 = left, 1 = right
      new_country[2] = 1;
      countries = [prev_country, new_country];
      if (prev_country[1] > 1000) // transforming big number like 1234567 into 1, 234, 567
        leftTextDiv.textContent = addComma(prev_country[1]);
      else
        leftTextDiv.textContent = prev_country[1];
    }
    else{
      if (prev_country[2] == 1){
        new_country[2] = 0;
        countries = [new_country, prev_country];
      if (prev_country[1] > 1000) 
        rightTextDiv.textContent = addComma(prev_country[1]);
      else
        rightTextDiv.textContent = prev_country[1];
      }
    }
  }
  // getting a flag for each country
  flag_1.style.backgroundImage = "url(Maps/" + countries[0][0].replace(/ /g, "%20").replace(/'/g, "%27").replace(/\(/g, "%28").replace(/\)/g, "%29") + ".png)";
  flag_1.style.backgroundPosition = "center";
  flag_1.style.backgroundSize = 'cover';
  
  flag_2.style.backgroundImage = "url(Maps/" + countries[1][0].replace(/ /g, "%20").replace(/'/g, "%27").replace(/\(/g, "%28").replace(/\)/g, "%29") + ".png)";
  flag_2.style.backgroundPosition = "center";
  flag_2.style.backgroundSize = 'cover';
  // creating the buttons
  let buttons = [document.createElement('button'), document.createElement('button')];
  
  for(let i = 0; i < 2; i++){ 
    buttons[i].textContent = countries[i][0]; // printing name of the country
    buttons[i].addEventListener('click', async function(){ // adding function to each button
      resoult = compare(countries, i);  // checking the answer
      if (countries[0][1] > 1000 || countries[1][1] > 1000){ // formatting numbers
        leftTextDiv.textContent = addComma(countries[0][1]); // printing the numbers
        rightTextDiv.textContent = addComma(countries[1][1]);
      }
      else{
        leftTextDiv.textContent = countries[0][1]; // printing the numbers
        rightTextDiv.textContent = countries[1][1];
      }

      await new Promise(r => setTimeout(r, 2000)); // waiting 2 seconds after an answer
      leftTextDiv.textContent = ""; // clearing the interface
      rightTextDiv.textContent = ""; 
      leftDiv.removeChild(buttons[0]);
      rightDiv.removeChild(buttons[1]);
      flag_1.style.backgroundImage = 'none';
      flag_2.style.backgroundImage = 'none';

        if (resoult){     // if right answer
          score++;
          leftDiv.textContent = "";
          rightDiv.textContent = "";
          if(prev_country){     // if it's not a first round, newest country will stay
            if (prev_country[0] == countries[0][0]){
              game(gameData, gameMode, countries[1], score);
            }
            else{
              game(gameData, gameMode, countries[0], score);
            }}

          else{         // if it is first round, bigger country will stay
            countries[i][2] = i;
            game(gameData, gameMode, countries[i], score);
        }
      }
      else{     // if wrong answer
        const again = document.createElement('button'); // creating buttons
        const menu = document.createElement('button');
        again.textContent = "Again";
        menu.textContent = "Menu";
        again.addEventListener('click', function(){ // adding functions
          menuDiv.removeChild(menu); // clearing divs again
          menuDiv.removeChild(again);
          game(gameData); // start again
        });
        menu.addEventListener('click', function(){
          menuDiv.removeChild(menu);
          menuDiv.removeChild(again);
          createMenu(); // opening the menu
        });
        menuDiv.appendChild(again);
        menuDiv.appendChild(menu);
      }
    });
  }
  leftDiv.appendChild(buttons[0]);
  rightDiv.appendChild(buttons[1]);
}

function createMenu(){ // creating the menu
  // Declareting divs
  const top_bar = document.getElementById('top_bar');
  top_bar.textContent = "How well is your country doing?";
  const menuDiv = document.getElementById('menu');
  menuDiv.textContent = "";
  // Opional modes of the game
  const gameModes = ["Population", "Life_expectancy", "Medical_personel", "Alcohol_use", "Tobacco_use", "Water_access"];
  // Creating all the  buttons
  let buttons = [];
  for(let i = 0; i < gameModes.length; i++){
    buttons.push(document.createElement('button'));
    buttons[i].textContent = gameModes[i]
    buttons[i].addEventListener('click', function(){
      for(let i = 0; i < buttons.length; i++)
        // after pressing the button, menu will disapear and the game will start
        menuDiv.removeChild(buttons[i]);
        getData(gameModes[i]);
    })
    menuDiv.appendChild(buttons[i]);
  }
}

createMenu();
