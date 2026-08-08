export default function loadHome() {
  const content = document.getElementById('content');
 
  const wrapper = document.createElement('div');
 
  const heading = document.createElement('h1');
  heading.textContent = 'The Golden Spoon';
  heading.classList.add('page-title');
  wrapper.appendChild(heading);
 
  const picture = document.createElement('img');
  picture.src = 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=800';
  picture.alt = 'Restaurant Interior';
  picture.classList.add('hero-img');
  wrapper.appendChild(picture);
 
  const para = document.createElement('p');
  para.textContent = 'Welcome to The Golden Spoon! We serve fresh, authentic, and delicious meals made with organic ingredients. Experience fine dining with an unforgettable ambiance.';
  para.classList.add('intro-text');
  wrapper.appendChild(para);
 
  content.appendChild(wrapper);
}