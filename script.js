// let heading = document.querySelector('.heading');
// let yellow = document.querySelector('.yellow');
// let blue = document.querySelector('.blue');

// yellow.addEventListener('click', () => {
//   heading.style.color = 'yellow';
//   heading.innerText = 'I am yellow';
// });
// blue.addEventListener('click', () => {
//   heading.style.color = 'blue';

//   heading.innerText = ' i am blue';
// });

//Today DOM(Document Object Modle) Learning

let body = document.querySelector('body');
// body.style.backgroundColor = 'lightgreen';

let btn = document.querySelector('.btn-color');

let changeBackGroundColor = () => {
  let red = Math.floor(Math.random() * 255);
  let green = Math.floor(Math.random() * 255);
  let blue = Math.floor(Math.random() * 255);

  let color = `rgb(${red}, ${green}, ${blue} )`;

  body.style.backgroundColor = color;
};

btn.addEventListener('click', () => {
  changeBackGroundColor();
});
