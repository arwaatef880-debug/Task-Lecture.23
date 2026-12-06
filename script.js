// Task 1 : Shopping List.

let shoppingList =[" Eggs " , " Bread "  , " Milk "];
shoppingList.push(" Cheese ")
shoppingList.unshift(" Water ")
console.log("After adding  : "+ shoppingList);
console.log("Items count  : " + shoppingList.length);
console.log("Removed  : "+ shoppingList.shift());
console.log("Removed  : "+ shoppingList.pop());
console.log("Final list  : "+shoppingList);
console.log("Items count  : "+shoppingList.length);
console.log(shoppingList .join(" , "));





// Task 2 : Search.

function findItem(arr, item) {

    for (let i = 0; i < arr.length; i++) {
        if (arr[i] === item) {
            console.log(item + " found at index: " + i);
            return;
        }
    }
    console.log(item + " not found");
}

let drinks = ["Water", "Juice", "Cola", "Tea"];

findItem(drinks, "Cola");
findItem(drinks, "Coffee");





// Task 3 : Grades Report.

let grades = [85, 42, 90, 67, 30, 78, 55];
let sum =0;
for(let i=0; i< grades.length; i++){
    sum = sum + grades[i] ;
}
console.log("Sum  :"+ sum);

let Average = sum / grades.length
console.log("Average  :  "+ Average.toFixed(2));

let max = grades[0]
let min = grades[0]
for(let i=0 ; i <grades.length; i++){
     if(grades[i]>max){
        max = grades[i]
     }   
     else if(grades[i]< min){
        min = grades[i]
     }
}
console.log("Highest  : " + max);
console.log("Lowest  : " +min);

let count =0 ;
let count2 =0 ;
for(let i=0; i<grades.length; i++){
    if(grades[i]>=50){
       count++;
    }
    else if(grades[i] < 50){
        count2++;
    }
}
console.log("Passed  : "+ count);
console.log("Failed  : "+ count2);





// Task 4 : Reverse.

let numbers = [1, 2, 3, 4, 5];
let result =[]
for(let i = numbers.length ; i>0; i--){
    result.push([i])
}
console.log(" My reverse  :  " + result.join( " , "));
console.log(" Original after my function   :  " + numbers.join(" , "));
console.log(" Original after reverse()  : " + numbers.reverse().join( " , "));





// Task 5 : Remove Duplicates.


let numberss = [1, 2, 2, 3, 4, 4, 4, 5, 1];
function removeDuplicates(arr) {
  let newArr = [];
  for (let i = 0; i < arr.length; i++) {
    let item = arr[i];
    let isExist = newArr.includes(item);
    if (isExist === false) {
      newArr.push(item);
    }
  }
  return newArr;
}
 result = removeDuplicates(numberss);
 removedItems = numberss.length - result.length;
console.log("Unique: " + result);
console.log("Removed: " + removedItems + " items");





// Task 6 : Playlist.

let playlist = ["Song A", "Song B", "Song C", "Song D", "Song E"];
let newSongs = ["Song Y", "Song Z"];
let topThree = playlist.slice(0, 3);
console.log("Top three:", topThree.join(" | "));
let removed = playlist.indexOf("Song C");
playlist.splice(removed, 1);
playlist.splice(1, 0, "Song X");
let finalPlaylist = playlist.concat(newSongs);
console.log("Final playlist:", finalPlaylist.join(" | "));
console.log("Songs count:", finalPlaylist.length);





// Task 7 : Sort Names.

let students = ["Omar", "Ahmed", "Sara", "Mona", "Karim"];
let copy = students.slice();
console.log("A to Z : " + copy.sort().join(" , "));
console.log("Z to A : " + copy.reverse().join(" , "));
console.log("Original : "+ students.join(" , "));
console.log("First : ", students.slice().sort()[0]);
console.log("Last : ", students.slice().sort()[4]);
let countt = 0;
for (let i = 0; i < students.length; i++) {
    if (students[i].length > 4) {
        countt++;
    }
}
console.log("Names Longer than 4 letters :  " + countt);





// Task 8 : Sentence Tools.

function sentenceInfo(sentence) {
  let words = sentence.split(" ");
  console.log("Words: " + words.length);
  console.log("First: " + words[0] + " | " + "Last: " + words[words.length - 1]);
  let reversedSentence = words.reverse().join(" ");
  console.log("Reversed: " + reversedSentence);
}
sentenceInfo("I love learning JavaScript");
 




// Task 9 : Palindrome Checker.

function isPalindrome(word) {
  let Word = word.toLowerCase();
  let reversedWord = Word.split("").reverse().join("");
  if(Word === reversedWord) return true;
  return false ;
}
console.log(isPalindrome("level"));   
console.log(isPalindrome("Racecar")); 
console.log(isPalindrome("hello"));   





// Mini Project: To-Do List.

let tasks = [];
let doneTasks = [];


// Task P1: addTask(task).

function addTask(task) {
  let NewTask = task.trim();

  if (NewTask === "") 
    {
    console.log("Task can't be empty");
    } 
  else if (tasks.includes(NewTask)) 
    {
    console.log("Task already exists");
    } 
  else
    {
    tasks.push(NewTask);
    console.log("Added: " + NewTask);
    }
}





// Task P2: removeTask(index).

function removeTask(index) {
  if (index < 1 || index > tasks.length)
     {
    console.log("Invalid task number");
  } 
  else
     {
    let position = index - 1;
    let taskName = tasks[position];
    tasks.splice(position, 1);
    console.log("Removed: " + taskName);
  }
}





// Task P3: completeTask(index).

function completeTask(index) {
  if (index < 1 || index > tasks.length) {
    console.log("Invalid task number");
  } else {
    let position = index - 1;
    let taskName = tasks[position];
    tasks.splice(position, 1);
    doneTasks.push(taskName);
    console.log("Completed: " + taskName);
  }
}




function clearDone() {
  let count = doneTasks.length;
  doneTasks = [];
  console.log("Cleared " + count + " done tasks");
}


addTask("Study JS");
addTask("Buy milk");
addTask("Go to gym");
completeTask(2);
clearDone();
removeTask(10);



