
const pets = [
  {id:1, name:'Buddy', type:'Dog', img:'images/dog.jpg', desc:'Friendly golden retriever, good with kids.'},
  {id:2, name:'Luna', type:'Cat', img:'images/cat.jpg', desc:'Calm indoor cat, loves naps.'},
  {id:3, name:'Nibbles', type:'Hamster', img:'images/hamster.jpg', desc:'Playful little hamster.'},
  {id:4, name:'Cottontail', type:'Rabbit', img:'images/rabbit.jpg', desc:'Soft fur, enjoys carrots.'},
  {id:5, name:'Tweety', type:'Bird', img:'images/bird.jpg', desc:'Small parakeet, sings often.'},
  {id:6, name:'Iggy', type:'Turtle', img:'images/turtle.jpg', desc:'Small bearded dragon.'}
];

function createCard(p){
  return `
  <div class="col-12 col-sm-6 col-md-4 mb-4">
    <div class="card-pet">
      <img class="pet-img" src="${p.img}" alt="${p.name}">
      <div class="pet-info">
        <div class="pet-name">${p.name}</div>
        <div class="pet-type">${p.type}</div>
        <div class="d-flex gap-2 mt-2">
          <button class="btn btn-sm btn-outline-primary" onclick="openModal(${p.id})">View</button>
          <button class="btn btn-sm btn-primary" onclick="addToContact('${p.name}')">Contact about ${p.name}</button>
        </div>
      </div>
    </div>
  </div>
  `;
}

function renderPets(list){
  const container = document.getElementById('petList');
  container.innerHTML = list.map(createCard).join('\n');
}

renderPets(pets);

// Modal logic
function openModal(id){
  const pet = pets.find(p=>p.id===id);
  const modalTitle = document.getElementById('modalTitle');
  const modalBody = document.getElementById('modalBody');
  modalTitle.textContent = pet.name + ' — ' + pet.type;
  modalBody.innerHTML = `<img src="${pet.img}" alt="${pet.name}" style="width:100%; border-radius:8px;" />
  <p style="margin-top:10px;">${pet.desc}</p>`;
  const modal = new bootstrap.Modal(document.getElementById('petModal'));
  modal.show();
}

// Contact form validation + demo send
const form = document.getElementById('contactForm');
form.addEventListener('submit', function(e){
  e.preventDefault();
  form.classList.add('was-validated');
  const name = document.getElementById('name').value.trim();
  const email = document.getElementById('email').value.trim();
  const msg = document.getElementById('message').value.trim();
  if(!name || !email || !msg){ return; }
  // Demo: show success message
  alert('Message sent! We will contact you soon.');
  form.reset();
  form.classList.remove('was-validated');
});

// Helper: prefill contact form when clicking contact about pet
function addToContact(petName){
  document.getElementById('message').value = 'I am interested in ' + petName + '. Please send more info.';
  window.location.href = '#contact';
}
