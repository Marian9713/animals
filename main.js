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

let currentStep = 1; // Створюємо змінну-лічильник для відстеження поточного кроку гри (починаємо з 1)

let wrongAttempts = 0; // Створюємо змінну для підрахунку неправильних спроб підряд

// Оголошуємо головну функцію перевірки відповіді, яка приймає два параметри:
// button — сама кнопка, на яку клікнули (this), та animalName — назва тварини текстом
function checkAnswer(button, animalName) {
  let id_task = document.getElementById("task"); // Знаходимо на сторінці HTML-елемент з id="task" (куди виводиться текст завдання)

  // Перевіряємо: якщо зараз триває перший крок гри
  if (currentStep === 1) {
    // Перевіряємо внутрішньою умовою: якщо гравець натиснув саме на "собака"
    if (animalName === "собака") {
      id_task.innerHTML = name2; // Змінюємо текст завдання на сторінці на наступне (name2)
      button.disabled = true; // Робимо кнопку собаки неактивною, щоб на неї не можна було клікнути знову
      currentStep = 2; // Перемикаємо гру на наступний крок (другий)
      wrongAttempts = 0; // Обнуляємо лічильник помилок, бо відповідь була правильною
      window.scrollTo({ top: 0, behavior: "smooth" }); // Плавно прокручуємо сторінку вгору до завдання
    } else {
      // Цей блок спрацює, якщо на 1 кроці натиснули будь-яку іншу тварину (помилка)
      wrongAttempts++; // Збільшуємо кількість помилок на одиницю (+1)

      // Перевіряємо, яка це помилка за рахунком на цьому кроці
      if (wrongAttempts === 1) {
        alert("Невірно! Шукай собаку."); // Повідомлення при першій помилці
      } else {
        alert("Уважніше! Тобі все ще треба знайти собаку 🐶"); // Повідомлення при повторній помилці
      }
    }
  } else if (currentStep === 2) {
    if (animalName === "кінь") {
      id_task.innerHTML = name3;
      button.disabled = true;
      currentStep = 3;
      wrongAttempts = 0;
      window.scrollTo({ top: 0, behavior: "smooth" });
    } else {
      wrongAttempts++;

      if (wrongAttempts === 1) {
        alert("Невірно! Шукай коня.");
      } else {
        alert("Підказка: шукай коня! Він великий і вміє іго-го 🐴");
      }
    }
  } else if (currentStep === 3) {
    if (animalName === "кішка") {
      id_task.innerHTML = name4;
      button.disabled = true;
      currentStep = 4;
      wrongAttempts = 0;
      window.scrollTo({ top: 0, behavior: "smooth" });
    } else {
      wrongAttempts++;

      if (wrongAttempts === 1) {
        alert("Невірно! Шукай кішку.");
      } else {
        alert("Ні! Ти шукаєш домашню тваринку, яка робить м'яу 🐈‍⬛");
      }
    }
  } else if (currentStep === 4) {
    if (animalName === "зебра") {
      id_task.innerHTML = name5;
      button.disabled = true;
      currentStep = 5;
      wrongAttempts = 0;
      window.scrollTo({ top: 0, behavior: "smooth" });
    } else {
      wrongAttempts++;

      if (wrongAttempts === 1) {
        alert("Невірно! Шукай зебру.");
      } else {
        alert("Ця тваринка в чорну і білу полоску... Чи в білу і чорну... 🦓");
      }
    }
  } else if (currentStep === 5) {
    if (animalName === "лисиця") {
      id_task.innerHTML = name6;
      button.disabled = true;
      currentStep = 6;
      wrongAttempts = 0;
      window.scrollTo({ top: 0, behavior: "smooth" });
    } else {
      wrongAttempts++;

      if (wrongAttempts === 1) {
        alert("Невірно! Шукай лисицю.");
      } else {
        alert("Руда, хитра і з'їла колобка... 🦊");
      }
    }
  } else if (currentStep === 6) {
    if (animalName === "лемур") {
      id_task.innerHTML = name7;
      button.disabled = true;
      currentStep = 7;
      wrongAttempts = 0;
      window.scrollTo({ top: 0, behavior: "smooth" });
    } else {
      wrongAttempts++;

      if (wrongAttempts === 1) {
        alert("Невірно! Шукай лемура.");
      } else {
        alert("Він же КОРОЛЬ ДЖУЛІАН!!! 👑");
      }
    }
  } else if (currentStep === 7) {
    if (animalName === "альпака") {
      id_task.innerHTML = name8;
      button.disabled = true;
      currentStep = 8;
      wrongAttempts = 0;
      window.scrollTo({ top: 0, behavior: "smooth" });
    } else {
      wrongAttempts++;

      if (wrongAttempts === 1) {
        alert("Невірно! Шукай альпаку.");
      } else {
        alert(
          " Якщо довго дивитися на альпаку, вона почне жувати вашу зачіску. 🦙",
        );
      }
    }
  } else if (currentStep === 8) {
    if (animalName === "капібара") {
      id_task.innerHTML = name9;
      button.disabled = true;
      currentStep = 9;
      wrongAttempts = 0;
      window.scrollTo({ top: 0, behavior: "smooth" });

      // ВИКЛИКАЄМО НАШ НАПИСАНИЙ ФЕЄРВЕРК 🎉
      launchLocalFireworks();
    } else {
      wrongAttempts++;
      // Ваш код обробки помилки...
    }
  }
}

// Функція, яка створює і запускає феєрверк на чистому коді
function launchLocalFireworks() {
  // Створюємо на сторінці invisible-контейнер для салюту
  const container = document.createElement("div");
  container.className = "confetti-container";
  document.body.appendChild(container);

  // Масив яскравих кольорів для частинок
  const colors = [
    "#FF5733",
    "#33FF57",
    "#3357FF",
    "#F3FF33",
    "#FF33F3",
    "#33FFF0",
  ];

  // Цикл створює 100 окремих частинок
  for (let i = 0; i < 100; i++) {
    const piece = document.createElement("div");
    piece.className = "confetti-piece";

    // Ставимо початкову точку вибуху: центр екрана
    piece.style.left = "50%";
    piece.style.top = "50%";

    // Обираємо випадковий колір із масиву
    const randomColor = colors[Math.floor(Math.random() * colors.length)];
    piece.style.backgroundColor = randomColor;

    // Генеруємо випадковий напрямок розлітання (в радіусі 400 пікселів навколо)
    const angle = Math.random() * Math.PI * 2; // Випадковий кут
    const radius = Math.random() * 400 + 100; // Випадкова дальність польоту
    const x = Math.cos(angle) * radius + "px";
    const y = Math.sin(angle) * radius + 200 + "px"; // +200 додає ефект падіння вниз

    // Передаємо ці координати в CSS-анімацію
    piece.style.setProperty("--x", x);
    piece.style.setProperty("--y", y);

    // Додаємо частинку в контейнер
    container.appendChild(piece);
  }

  // Через 2 секунди повністю видаляємо контейнер з пам'яті сайту, коли анімація завершиться
  setTimeout(() => {
    container.remove();
  }, 2000);
}
