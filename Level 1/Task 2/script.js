document.addEventListener('DOMContentLoaded', () => {
  // --- 1. Color Changing Button (Slide 1 - Blue Theme) ---
  const colorBtn = document.getElementById('colorBtn');
  const colorName = document.getElementById('colorName');

  const cognifyzColors = [
    { name: 'Cognifyz Blue', hex: '#0083B0' },
    { name: 'Cognifyz Orange', hex: '#FF7B25' },
    { name: 'Cognifyz Green', hex: '#65C136' }
  ];

  let currentColorIndex = 0;

  if (colorBtn && colorName) {
    colorBtn.addEventListener('click', () => {
      currentColorIndex = (currentColorIndex + 1) % cognifyzColors.length;
      const selectedColor = cognifyzColors[currentColorIndex];

      colorBtn.style.backgroundColor = selectedColor.hex;
      colorName.textContent = selectedColor.name;
      colorName.style.color = selectedColor.hex;
      colorName.style.borderColor = selectedColor.hex;
    });
  }

  // --- 2. Time-Based Greeting Alert (Slide 2 - Orange Theme) ---
  const greetBtn = document.getElementById('greetBtn');
  const greetDisplay = document.getElementById('greetDisplay');

  if (greetBtn) {
    greetBtn.addEventListener('click', () => {
      const now = new Date();
      const hours = now.getHours();
      let greeting = '';

      if (hours >= 5 && hours < 12) {
        greeting = 'Good Morning! ☀️ Welcome to Cognifyz Technologies.';
      } else if (hours >= 12 && hours < 17) {
        greeting = 'Good Afternoon! 🌤️ Welcome to Cognifyz Technologies.';
      } else if (hours >= 17 && hours < 22) {
        greeting = 'Good Evening! 🌙 Welcome to Cognifyz Technologies.';
      } else {
        greeting = 'Have a Great Night! 🌟 Welcome to Cognifyz Technologies.';
      }

      alert(greeting);

      if (greetDisplay) {
        greetDisplay.textContent = greeting;
        greetDisplay.style.display = 'inline-block';
      }
    });
  }

  // --- 3. Basic Calculator Addition (Slide 3 - Green Theme) ---
  const addBtn = document.getElementById('addBtn');
  const calcNum1 = document.getElementById('calcNum1');
  const calcNum2 = document.getElementById('calcNum2');
  const calcResult = document.getElementById('calcResult');

  if (addBtn && calcNum1 && calcNum2 && calcResult) {
    addBtn.addEventListener('click', () => {
      const val1 = calcNum1.value.trim();
      const val2 = calcNum2.value.trim();

      if (val1 === '' || val2 === '') {
        calcResult.textContent = 'Please enter both numbers!';
        calcResult.style.color = '#dc2626';
        calcResult.style.backgroundColor = '#fef2f2';
        calcResult.style.borderColor = '#fecaca';
        calcResult.style.display = 'block';
        return;
      }

      const num1 = parseFloat(val1);
      const num2 = parseFloat(val2);

      if (isNaN(num1) || isNaN(num2)) {
        calcResult.textContent = 'Please enter valid numerical values!';
        calcResult.style.color = '#dc2626';
        calcResult.style.backgroundColor = '#fef2f2';
        calcResult.style.borderColor = '#fecaca';
        calcResult.style.display = 'block';
        return;
      }

      const sum = num1 + num2;
      calcResult.textContent = `Result: ${num1} + ${num2} = ${sum}`;
      calcResult.style.color = '#15803d';
      calcResult.style.backgroundColor = '#f0fdf4';
      calcResult.style.borderColor = '#bbf7d0';
      calcResult.style.display = 'block';
    });
  }

  // --- 4. Horizontal Slider Navigation ---
  const sliderTrack = document.getElementById('sliderTrack');
  const nextBtn = document.getElementById('nextBtn');
  const prevBtn = document.getElementById('prevBtn');
  const dot0 = document.getElementById('dot0');
  const dot1 = document.getElementById('dot1');
  const dot2 = document.getElementById('dot2');

  let currentSlide = 0;
  const totalSlides = 3;

  function updateSlider() {
    sliderTrack.style.transform = `translateX(-${currentSlide * 100}%)`;

    // 3 Themes Dots
    if (dot0 && dot1 && dot2) {
      dot0.className = currentSlide === 0 ? 'step-dot active-blue' : 'step-dot';
      dot1.className = currentSlide === 1 ? 'step-dot active-orange' : 'step-dot';
      dot2.className = currentSlide === 2 ? 'step-dot active-green' : 'step-dot';
    }

    // Dynamic Prev Button
    if (prevBtn) {
      if (currentSlide === 0) {
        prevBtn.style.display = 'none';
      } else {
        prevBtn.style.display = 'inline-flex';
        if (currentSlide === 1) {
          prevBtn.className = 'nav-control-btn prev-btn theme-orange';
        } else if (currentSlide === 2) {
          prevBtn.className = 'nav-control-btn prev-btn theme-green';
        }
      }
    }

    // Next Button Visibility
    if (nextBtn) {
      nextBtn.style.display = currentSlide === totalSlides - 1 ? 'none' : 'inline-flex';
    }
  }

  if (nextBtn) {
    nextBtn.addEventListener('click', () => {
      if (currentSlide < totalSlides - 1) {
        currentSlide++;
        updateSlider();
      }
    });
  }

  if (prevBtn) {
    prevBtn.addEventListener('click', () => {
      if (currentSlide > 0) {
        currentSlide--;
        updateSlider();
      }
    });
  }
});
