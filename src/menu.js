const menuItems = [
  {
    name: 'Stacked Pancakes',
    price: '$8.50',
    img: 'https://images.unsplash.com/photo-1567620905732-2d1ec7ab7445?w=500',
    desc: 'Fluffy buttermilk pancakes with maple syrup and berries.'
  },
  {
    name: 'Classic Diner Burger',
    price: '$12.00',
    img: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=500',
    desc: 'Juicy beef patty, cheddar, lettuce, and our secret sauce.'
  },
  {
    name: 'Garden Fresh Salad',
    price: '$9.00',
    img: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=500',
    desc: 'Crisp greens, cherry tomatoes, and a citrus vinaigrette.'
  },
  {
    name: 'Golden Milkshake',
    price: '$6.00',
    img: 'https://images.unsplash.com/photo-1572490122747-3968b75cc699?w=500',
    desc: 'A creamy vanilla shake topped with whipped cream.'
  }
];
 
export default function loadMenu() {
  const content = document.getElementById('content');
 
  const wrapper = document.createElement('div');
 
  const heading = document.createElement('h1');
  heading.textContent = 'Our Menu';
  heading.classList.add('page-title');
  wrapper.appendChild(heading);
 
  const grid = document.createElement('div');
  grid.classList.add('menu-grid');
 
  menuItems.forEach(item => {
    const card = document.createElement('div');
    card.classList.add('menu-item');
 
    const img = document.createElement('img');
    img.src = item.img;
    img.alt = item.name;
    card.appendChild(img);
 
    const body = document.createElement('div');
    body.classList.add('menu-item-body');
 
    const title = document.createElement('h3');
    title.textContent = item.name;
    const price = document.createElement('span');
    price.textContent = item.price;
    price.classList.add('menu-item-price');
    title.appendChild(price);
    body.appendChild(title);
 
    const desc = document.createElement('p');
    desc.textContent = item.desc;
    body.appendChild(desc);
 
    card.appendChild(body);
    grid.appendChild(card);
  });
 
  wrapper.appendChild(grid);
  content.appendChild(wrapper);
}
 