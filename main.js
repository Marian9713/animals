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

function change_dog(button) {
  let id_task = document.getElementById("task");

  if (currentStep === 1) {
    id_task.innerHTML = name2; // Змінюємо текст завдання
    button.disabled = true; // Блокуємо кнопку
    currentStep = 2; // Переходимо до наступного кроку

    // Автоматично скролимо сторінку на самий верх:
    window.scrollTo({ top: 0, behavior: "smooth" });
  }
}

function change_hors(button) {
  let id_task = document.getElementById("task");

  if (currentStep === 2) {
    id_task.innerHTML = name3; //
    button.disabled = true; //
    currentStep = 3; //

    window.scrollTo({ top: 0, behavior: "smooth" });
  }
}

function change_cat(button) {
  let id_task = document.getElementById("task");

  if (currentStep === 3) {
    id_task.innerHTML = name4; //
    button.disabled = true; //
    currentStep = 4; //

    window.scrollTo({ top: 0, behavior: "smooth" });
  }
}

function change_zebra(button) {
  let id_task = document.getElementById("task");

  if (currentStep === 4) {
    id_task.innerHTML = name5; //
    button.disabled = true; //
    currentStep = 5; //

    window.scrollTo({ top: 0, behavior: "smooth" });
  }
}

function change_fox(button) {
  let id_task = document.getElementById("task");

  if (currentStep === 5) {
    id_task.innerHTML = name6; //
    button.disabled = true; //
    currentStep = 6; //

    window.scrollTo({ top: 0, behavior: "smooth" });
  }
}

function change_lemur(button) {
  let id_task = document.getElementById("task");

  if (currentStep === 6) {
    id_task.innerHTML = name7; //
    button.disabled = true; //
    currentStep = 7; //

    window.scrollTo({ top: 0, behavior: "smooth" });
  }
}

function change_alpaka(button) {
  let id_task = document.getElementById("task");

  if (currentStep === 7) {
    id_task.innerHTML = name8; //
    button.disabled = true; //
    currentStep = 8; //

    window.scrollTo({ top: 0, behavior: "smooth" });
  }
}

function change_kapibara(button) {
  let id_task = document.getElementById("task");

  if (currentStep === 8) {
    id_task.innerHTML = name9; //
    button.disabled = true; //
    currentStep = 9; //

    window.scrollTo({ top: 0, behavior: "smooth" });
  }
}
