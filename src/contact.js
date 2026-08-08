export default function loadContact() {
  const content = document.getElementById('content');
 
  const wrapper = document.createElement('div');
 
  const heading = document.createElement('h1');
  heading.textContent = 'Contact Us';
  heading.classList.add('page-title');
  wrapper.appendChild(heading);
 
  const img = document.createElement('img');
  img.src = 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=800';
  img.alt = 'Diner storefront at dusk';
  img.classList.add('hero-img');
  wrapper.appendChild(img);
 
  const card = document.createElement('div');
  card.classList.add('contact-card');
 
  const address = document.createElement('p');
  address.innerHTML = '<strong>Address:</strong> 42 Main Street, Karachi, Pakistan';
  card.appendChild(address);
 
  const phone = document.createElement('p');
  phone.innerHTML = '<strong>Phone:</strong> <a href="tel:+922112345678">+92 21 1234 5678</a>';
  card.appendChild(phone);
 
  const email = document.createElement('p');
  email.innerHTML = '<strong>Email:</strong> <a href="mailto:hello@goldenspoon.com">hello@goldenspoon.com</a>';
  card.appendChild(email);
 
  const hours = document.createElement('p');
  hours.innerHTML = '<strong>Hours:</strong> Mon–Sun, 8:00 AM – 10:00 PM';
  card.appendChild(hours);
 
  wrapper.appendChild(card);
  content.appendChild(wrapper);
}