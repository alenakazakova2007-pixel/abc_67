const form = document.getElementById('creditForm');
const termInput = document.getElementById('term');
const termOutput = document.getElementById('termOutput');
const resultBlock = document.getElementById('resultBlock');
const resetBtn = document.getElementById('resetBtn');

termInput.addEventListener('input', () => {
  termOutput.textContent = termInput.value;
});

function setError(inputId, errorId, message) {
  const input = document.getElementById(inputId);
  const errorEl = document.getElementById(errorId);
  if (input && input.type !== 'checkbox') {
    input.classList.add('input-error');
  }
  errorEl.textContent = message;
}

function clearError(inputId, errorId) {
  const input = document.getElementById(inputId);
  const errorEl = document.getElementById(errorId);
  if (input) {
    input.classList.remove('input-error');
  }
  errorEl.textContent = '';
}

function clearAllErrors() {
  const fields = [
    ['fullName', 'fullNameError'],
    ['birthDate', 'birthDateError'],
    ['phone', 'phoneError'],
    ['email', 'emailError'],
    ['city', 'cityError'],
    ['amount', 'amountError'],
    ['term', 'termError'],
    ['income', 'incomeError'],
    ['document', 'documentError'],
    ['agreement', 'agreementError']
  ];
  fields.forEach(([inputId, errorId]) => clearError(inputId, errorId));
}

resetBtn.addEventListener('click', () => {
  clearAllErrors();
  termOutput.textContent = '3';
  resultBlock.hidden = true;
});

form.addEventListener('submit', (event) => {
  event.preventDefault();
  clearAllErrors();
  let isValid = true;

  const fullName = document.getElementById('fullName').value.trim();
  const nameRegex = /^[А-ЯЁа-яёA-Za-z-]+(?:\s+[А-ЯЁа-яёA-Za-z-]+)+$/;
  if (!fullName) {
    setError('fullName', 'fullNameError', 'Поле «ФИО полностью» обязательно для заполнения.');
    isValid = false;
  } else if (!nameRegex.test(fullName)) {
    setError('fullName', 'fullNameError', 'Введите корректные фамилию и имя (только буквы, минимум 2 слова).');
    isValid = false;
  }

  const birthDateVal = document.getElementById('birthDate').value;
  if (!birthDateVal) {
    setError('birthDate', 'birthDateError', 'Укажите дату рождения.');
    isValid = false;
  } else {
    const birthDate = new Date(birthDateVal);
    const today = new Date();
    let age = today.getFullYear() - birthDate.getFullYear();
    const monthDiff = today.getMonth() - birthDate.getMonth();
    if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birthDate.getDate())) {
      age--;
    }

    if (birthDate > today) {
      setError('birthDate', 'birthDateError', 'Дата рождения не может быть в будущем.');
      isValid = false;
    } else if (age < 18 || age > 85) {
      setError('birthDate', 'birthDateError', 'Возраст заёмщика должен быть от 18 до 85 лет.');
      isValid = false;
    }
  }

  const phone = document.getElementById('phone').value.trim();
  const phoneRegex = /^(\+7|8)[\s-]?\(?\d{3}\)?[\s-]?\d{3}[\s-]?\d{2}[\s-]?\d{2}$/;
  if (!phone) {
    setError('phone', 'phoneError', 'Укажите контактный телефон.');
    isValid = false;
  } else if (!phoneRegex.test(phone)) {
    setError('phone', 'phoneError', 'Введите корректный номер телефона (например, +7 999 123-45-67).');
    isValid = false;
  }

  const email = document.getElementById('email').value.trim();
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
  if (!email) {
    setError('email', 'emailError', 'Укажите электронную почту.');
    isValid = false;
  } else if (!emailRegex.test(email)) {
    setError('email', 'emailError', 'Введите корректный адрес электронной почты.');
    isValid = false;
  }

  const city = document.getElementById('city').value.trim();
  const cityRegex = /^[А-ЯЁа-яёA-Za-z\s-]{2,}$/;
  if (!city) {
    setError('city', 'cityError', 'Укажите город проживания.');
    isValid = false;
  } else if (!cityRegex.test(city)) {
    setError('city', 'cityError', 'Название города должно содержать только буквы.');
    isValid = false;
  }

  const amountVal = document.getElementById('amount').value.trim();
  const amount = Number(amountVal);
  if (!amountVal) {
    setError('amount', 'amountError', 'Укажите желаемую сумму кредита.');
    isValid = false;
  } else if (isNaN(amount) || amount < 10000 || amount > 10000000) {
    setError('amount', 'amountError', 'Сумма кредита должна быть от 10 000 до 10 000 000 руб.');
    isValid = false;
  }

  const incomeVal = document.getElementById('income').value.trim();
  const income = Number(incomeVal);
  if (!incomeVal) {
    setError('income', 'incomeError', 'Укажите ежемесячный доход.');
    isValid = false;
  } else if (isNaN(income) || income < 10000) {
    setError('income', 'incomeError', 'Ежемесячный доход должен быть не менее 10 000 руб.');
    isValid = false;
  }

  const documentInput = document.getElementById('document');
  if (documentInput.files.length === 0) {
    setError('document', 'documentError', 'Прикрепите скан паспорта или справку 2-НДФЛ.');
    isValid = false;
  } else {
    const fileName = documentInput.files[0].name.toLowerCase();
    const allowedExt = /\.(pdf|jpg|jpeg|png)$/;
    if (!allowedExt.test(fileName)) {
      setError('document', 'documentError', 'Допустимые форматы файла: PDF, JPG, PNG.');
      isValid = false;
    }
  }

  const agreement = document.getElementById('agreement').checked;
  if (!agreement) {
    setError('agreement', 'agreementError', 'Необходимо подтвердить достоверность данных и дать согласие.');
    isValid = false;
  }

  if (!isValid) {
    resultBlock.hidden = true;
    return;
  }

  const purpose = document.getElementById('purpose').value;
  const term = termInput.value;
  const employment = document.querySelector('input[name="employment"]:checked').value;
  const uploadedFileName = documentInput.files[0].name;
  const extraInfo = document.getElementById('extraInfo').value.trim() || 'Не указана';

  resultBlock.innerHTML = `
    <h2>Заявка успешно отправлена!</h2>
    <p><strong>ФИО заёмщика:</strong> ${escapeHtml(fullName)}</p>
    <p><strong>Дата рождения:</strong> ${escapeHtml(birthDateVal)}</p>
    <p><strong>Контактный телефон:</strong> ${escapeHtml(phone)}</p>
    <p><strong>Электронная почта:</strong> ${escapeHtml(email)}</p>
    <p><strong>Город проживания:</strong> ${escapeHtml(city)}</p>
    <p><strong>Цель кредитования:</strong> ${escapeHtml(purpose)}</p>
    <p><strong>Сумма кредита:</strong> ${amount.toLocaleString('ru-RU')} руб.</p>
    <p><strong>Срок кредита:</strong> ${escapeHtml(term)} лет</p>
    <p><strong>Ежемесячный доход:</strong> ${income.toLocaleString('ru-RU')} руб.</p>
    <p><strong>Тип занятости:</strong> ${escapeHtml(employment)}</p>
    <p><strong>Прикреплённый файл:</strong> ${escapeHtml(uploadedFileName)}</p>
    <p><strong>Дополнительная информация:</strong> ${escapeHtml(extraInfo)}</p>
  `;
  resultBlock.hidden = false;

  form.reset();
  termOutput.textContent = '3';
});

function escapeHtml(text) {
  const div = document.createElement('div');
  div.textContent = text;
  return div.innerHTML;
}
