const sections = document.querySelectorAll('section');
for(const section of sections){
  section.style.border = '1px solid green';
  section.style.marginBottom = '5px';
  section.style.borderRadius = '10px';
  section.style.padding = '5px';
  section.style.backgroundColor = 'lightGray';
}

// const placesContainer = document.getElementById('places-container');
// placesContainer.style.backgroundColor = 'lightGreen';

const placesContainer = document.getElementById('places-container');
placesContainer.classList.add('text-center');
placesContainer.classList.remove('font-size')
