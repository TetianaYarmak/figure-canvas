document.addEventListener('DOMContentLoaded', () => {
  const canvas = document.getElementById('myCanvas');
  const ctx = canvas.getContext('2d');

  // Елементи форми
  const shapeSelect = document.getElementById('shapeType');
  const rectInputs = document.getElementById('rectInputs');
  const radiusInput = document.getElementById('radiusInput');
  const sidesInput = document.getElementById('sidesInput');

  const drawBtn = document.getElementById('drawBtn');
  const clearBtn = document.getElementById('clearBtn');

  // Встановлюємо розмір canvas
  canvas.width = 600;
  canvas.height = 500;

  // Функція для показу/приховування полів вводу залежно від вибору фігури
  shapeSelect.addEventListener('change', () => {
    const type = shapeSelect.value;

    // Скидаємо видимість
    rectInputs.classList.add('hidden');
    radiusInput.classList.add('hidden');
    sidesInput.classList.add('hidden');

    if (type === 'rectangle') {
      rectInputs.classList.remove('hidden');
    } else if (type === 'circle') {
      radiusInput.classList.remove('hidden');
    } else if (type === 'polygon') {
      radiusInput.classList.remove('hidden');
      sidesInput.classList.remove('hidden');
    }
  });

  // Основна функція малювання
  drawBtn.addEventListener('click', () => {
    const type = shapeSelect.value;
    const color = document.getElementById('color').value;
    const borderColor = document.getElementById('borderColor').value;

    // Отримуємо координати або ставимо центр, якщо поля пусті
    let x = parseInt(document.getElementById('posX').value);
    let y = parseInt(document.getElementById('posY').value);

    if (isNaN(x)) x = canvas.width / 2;
    if (isNaN(y)) y = canvas.height / 2;

    ctx.fillStyle = color;
    ctx.strokeStyle = borderColor;
    ctx.lineWidth = 3;

    ctx.beginPath(); // Починаємо новий шлях

    if (type === 'rectangle') {
      const w = parseInt(document.getElementById('width').value) || 100;
      const h = parseInt(document.getElementById('height').value) || 100;

      // Малюємо прямокутник (зміщуємо, щоб x,y були центром)
      ctx.rect(x - w / 2, y - h / 2, w, h);

    } else if (type === 'circle') {
      const r = parseInt(document.getElementById('radius').value) || 50;

      // Малюємо коло: x, y, радіус, початковий кут, кінцевий кут
      ctx.arc(x, y, r, 0, Math.PI * 2);

    } else if (type === 'polygon') {
      const r = parseInt(document.getElementById('radius').value) || 50;
      const sides = parseInt(document.getElementById('sides').value) || 3;

      drawPolygon(ctx, x, y, r, sides);
    }

    ctx.fill();   // Заливаємо кольором
    ctx.stroke(); // Малюємо рамку
    ctx.closePath();
  });

  // Кнопка очищення
  clearBtn.addEventListener('click', () => {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
  });

  // Математика для малювання багатокутника
  function drawPolygon(ctx, x, y, radius, sides) {
    if (sides < 3) return;

    const angleStep = (Math.PI * 2) / sides;

    // Повертаємо фігуру так, щоб вершина дивилася вгору (опціонально)
    const rotation = -Math.PI / 2;

    for (let i = 0; i < sides; i++) {
      const angle = i * angleStep + rotation;
      const px = x + radius * Math.cos(angle);
      const py = y + radius * Math.sin(angle);

      if (i === 0) {
        ctx.moveTo(px, py);
      } else {
        ctx.lineTo(px, py);
      }
    }
    ctx.closePath();
  }
});