const date = new Date();
const monthYearDisplay = document.getElementById('monthYear');
const daysGrid = document.getElementById('daysGrid');

const months = ["January", "February", "March", "April", "May", "June", 
                "July", "August", "September", "October", "November", "December"];

function renderCalendar() {
  const year = date.getFullYear();
  const month = date.getMonth();
  
  monthYearDisplay.innerText = `${months[month]} ${year}`;

  const firstDayIndex = new Date(year, month, 1).getDay();
  const lastDay = new Date(year, month + 1, 0).getDate(); 

  let days = "";

  for (let x = firstDayIndex; x > 0; x--) {
    days += `<div class="empty"></div>`;
  }

  for (let i = 1; i <= lastDay; i++) {
    if (i === new Date().getDate() && month === new Date().getMonth()) {
      days += `<div class="today">${i}</div>`;
    } else {
      days += `<div>${i}</div>`;
    }
  }
  
  daysGrid.innerHTML = days;
}

renderCalendar();
