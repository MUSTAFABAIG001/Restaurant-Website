import loadHome from './home.js';
import loadMenu from './menu.js';
import loadContact from './contact.js';
import './style.css';
const content = document.getElementById('content');

const homeBtn = document.getElementById('home-btn');
const menuBtn = document.getElementById('menu-btn');
const contactBtn = document.getElementById('contact-btn');

const navButtons = [homeBtn, menuBtn, contactBtn];


function clearContent() {
  content.innerHTML = '';
}


function setActiveButton(activeBtn) {
  navButtons.forEach(btn => btn.classList.remove('active'));
  activeBtn.classList.add('active');
}

homeBtn.addEventListener('click', () => {
  clearContent();
  loadHome();
  setActiveButton(homeBtn);
});

menuBtn.addEventListener('click', () => {
  clearContent();
  loadMenu();
  setActiveButton(menuBtn);
});

contactBtn.addEventListener('click', () => {
  clearContent();
  loadContact();
  setActiveButton(contactBtn);
});


loadHome();