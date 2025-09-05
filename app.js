let doctorsData = [];

// Load data.json
fetch('data.json')
  .then(res => res.json())
  .then(data => {
    doctorsData = data;
    populateFilters();
    displayDoctorNames(doctorsData);
  });

// Populate specialty and city dropdowns
function populateFilters() {
  const specialtySet = new Set();
  const citySet = new Set();
  
  doctorsData.forEach(doc => {
    specialtySet.add(doc.specialty);
    citySet.add(doc.city);
  });

  const specialtySelect = document.getElementById('filterSpecialty');
  const citySelect = document.getElementById('filterCity');

  specialtySet.forEach(spec => {
    const option = document.createElement('option');
    option.value = spec;
    option.textContent = spec;
    specialtySelect.appendChild(option);
  });

  citySet.forEach(city => {
    const option = document.createElement('option');
    option.value = city;
    option.textContent = city;
    citySelect.appendChild(option);
  });
}

// Display doctor names list
function displayDoctorNames(list) {
  const container = document.getElementById('doctorsList');
  container.innerHTML = '';
  list.forEach((doc, index) => {
    const li = document.createElement('li');
    li.textContent = doc.name;
    li.addEventListener('click', () => displayDoctorDetails(index));
    container.appendChild(li);
  });
}

// Show details of selected doctor
function displayDoctorDetails(index) {
  const doc = doctorsData[index];
  const container = document.getElementById('doctorDetails');
  container.innerHTML = `
    <p><strong>Name:</strong> ${doc.name}</p>
    <p><strong>Specialty:</strong> ${doc.specialty}</p>
    <p><strong>City:</strong> ${doc.city}</p>
    <p><strong>Place of Work:</strong> ${doc.workplace}</p>
    <p><strong>Location:</strong> <a href="${doc.location}" target="_blank">Google Map</a></p>
    <p><strong>Schedule:</strong> ${doc.schedule}</p>
    <p><strong>Note:</strong> ${doc.note}</p>
  `;
}

// Filters
document.getElementById('searchName').addEventListener('input', filterDoctors);
document.getElementById('filterSpecialty').addEventListener('change', filterDoctors);
document.getElementById('filterCity').addEventListener('change', filterDoctors);

function filterDoctors() {
  const nameVal = document.getElementById('searchName').value.toLowerCase();
  const specialtyVal = document.getElementById('filterSpecialty').value;
  const cityVal = document.getElementById('filterCity').value;

  const filtered = doctorsData.filter(doc => {
    return (!nameVal || doc.name.toLowerCase().includes(nameVal)) &&
           (!specialtyVal || doc.specialty === specialtyVal) &&
           (!cityVal || doc.city === cityVal);
  });

  displayDoctorNames(filtered);
}

// Register Service Worker for offline
if ('serviceWorker' in navigator) {
  navigator.serviceWorker.register('service-worker.js')
    .then(() => console.log('Service Worker registered'))
    .catch(err => console.log('SW registration failed:', err));
}