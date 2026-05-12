import readlineSync from "readline-sync";


const todayDate = () => {
  return new Date().toLocaleDateString();
};

const getTaskTittle = (task) => task.tittle;
const getTaskDescription = (task) => task.description;
const getTaskkeyWords = (task) => task.keyWords;
const getTaskDate = (task) => task.date;

const makeNewTask = () => {
  const tittle = readlineSync.question("How'd you name your new task?: ");
  const description = readlineSync.question("What should you do?: ");
  const keyWords = readlineSync.question("Type several key words: ").split(" ");
  const date = todayDate();
  return { tittle, description, keyWords, date };
};

