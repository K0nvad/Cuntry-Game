/*Pourpose of this file is to converw file that I got in xlsx into Json
scripts takes only data that will be use later to recude operating power by 
taking only what is necessary
*/
const XLSX = require("xlsx"); // for getting excel file
const fs = require('fs');     // for creating json file

var workbook = XLSX.readFile("Data.xlsx"); // Get the file
var sheet_list = workbook.SheetNames;

// delete sheets unnecessary for this project
temp = sheet_list;
sheet_list = [temp[1], temp[2], temp[3], temp[4]];
delete temp;  
//

var data =[]; // variable where all data will be kept 

// creating JSON Database 
let i = 6;  
while (i < 200) {
  let cellRef = "A" + i;
  data.push({"Country": workbook.Sheets[sheet_list[0]][cellRef].v});
  // Population data
  cellRef = "D" + i;
  data[i-6].Population = workbook.Sheets[sheet_list[0]][cellRef].v * 1000;

  // Life expectancy
  cellRef = "F" + i;
  data[i-6].Life_expectancy = workbook.Sheets[sheet_list[0]][cellRef].v;
  
  // Medical staff per 10 000
  cellRef = "K" + i;
  let doctors = workbook.Sheets[sheet_list[2]][cellRef].v;
  cellRef = "L" + i;
  let nurces = workbook.Sheets[sheet_list[2]][cellRef].v;
  cellRef = "M" + i;
  let dentists = workbook.Sheets[sheet_list[2]][cellRef].v;
  cellRef = "K" + i;
  let pharmacists = workbook.Sheets[sheet_list[2]][cellRef].v;

  let med_staff = [dentists, nurces, pharmacists, doctors];
  medical_personel = 0;
  for(let i = 0; i < med_staff.length; i++){
    if (typeof med_staff[i] === "string")
      med_staff[i] = 0;
      medical_personel += med_staff[i]
  }

  data[i-6].Medical_personel = Number((medical_personel).toFixed(1));
  
  // Substances use
  // liters per person a year
  cellRef = "D" + i;
  data[i-6].Alcohol_use = workbook.Sheets[sheet_list[1]][cellRef].v;
  
  // percent of users
  cellRef = "B" + i;
  data[i-6].Tobacco_use = workbook.Sheets[sheet_list[2]][cellRef].v;

  // clean water access
  cellRef = "K" + i
  data[i-6].Water_access = workbook.Sheets[sheet_list[3]][cellRef].v;

  i++;
}
// delete what's useless
workbook = null;
sheet_list = null;

// create json file
let jsonData = JSON.stringify(data);
jsonData = '{ "Data":\n' + jsonData + '}';
// write json file
fs.writeFile('data.json', jsonData, (err) => {
  if (err) {
    console.error('Error writing JSON file:', err);
    return;
  }
  console.log('JSON file has been written successfully.');
});

