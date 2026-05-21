const name1 = "Перш за все знайди - собаку!";
const name2 = "Супер! А тепер покажи мені - коня!";
const name3 = "Ай справді кінь... А тепер вкажи на - кішку!";
const name4 = "Нічого собі. А покажи - зебру!";
const name5 = "Ну зараз ти точно не впораєшся... Знайди - лисицю!";
const name6 = "Бачив(ла) мультик Мадагаскар? Не важливо, покажи - лемура!";
const name7 = "Ти дійшов(ла) майже до кіцня!!! А тепер покажи - альпаку!";
const name8 = "Тепер останнє завдання. Знайди - капібару і виграй приз!";
const name9 =
  "Вітаю! Ти проявив(ла) себе як справжній(я) зоолог!!! І твій приз - марно витрачений вільний час:)";

let currentStep = 1;

function checkAnswer(button, animalName) {
  let id_task = document.getElementById("task");

  if (currentStep === 1) {
    if (animalName === "собака") {
      id_task.innerHTML = name2;
      button.disabled = true;
      currentStep = 2;
      window.scrollTo({ top: 0, behavior: "smooth" });
    } else {
      alert("Невірно! Шукай собаку.");
    }
  } else if (currentStep === 2) {
    if (animalName === "кінь") {
      id_task.innerHTML = name3;
      button.disabled = true;
      currentStep = 3;
      window.scrollTo({ top: 0, behavior: "smooth" });
    } else {
      alert("Невірно! Шукай коня.");
    }
  } else if (currentStep === 3) {
    if (animalName === "кішка") {
      id_task.innerHTML = name4;
      button.disabled = true;
      currentStep = 4;
      window.scrollTo({ top: 0, behavior: "smooth" });
    } else {
      alert("Невірно! Шукай кішку.");
    }
  } else if (currentStep === 4) {
    if (animalName === "зебра") {
      id_task.innerHTML = name5;
      button.disabled = true;
      currentStep = 5;
      window.scrollTo({ top: 0, behavior: "smooth" });
    } else {
      alert("Невірно! Шукай зебру.");
    }
  } else if (currentStep === 5) {
    if (animalName === "лисиця") {
      id_task.innerHTML = name6;
      button.disabled = true;
      currentStep = 6;
      window.scrollTo({ top: 0, behavior: "smooth" });
    } else {
      alert("Невірно! Шукай лисицю.");
    }
  } else if (currentStep === 6) {
    if (animalName === "лемур") {
      id_task.innerHTML = name7;
      button.disabled = true;
      currentStep = 7;
      window.scrollTo({ top: 0, behavior: "smooth" });
    } else {
      alert("Невірно! Шукай лемура.");
    }
  } else if (currentStep === 7) {
    if (animalName === "альпака") {
      id_task.innerHTML = name8;
      button.disabled = true;
      currentStep = 8;
      window.scrollTo({ top: 0, behavior: "smooth" });
    } else {
      alert("Невірно! Шукай альпаку.");
    }
  } else if (currentStep === 8) {
    if (animalName === "капібара") {
      id_task.innerHTML = name9;
      button.disabled = true;
      currentStep = 9;
      window.scrollTo({ top: 0, behavior: "smooth" });
    } else {
      alert("Невірно! Шукай капібару.");
    }
  }
}
