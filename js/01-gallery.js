import { galleryItems } from './gallery-items.js';
// Change code below this line
const gallary = document.querySelector('.gallery');

const imgListItems = galleryItems.reduce((acc, { preview, original, description }) => 
  acc += `<li class="gallery__item"><a class="gallery__link" href="${original}"><img class="gallery__image" src="${preview}" data-source="${original}" alt="${description}"/></a></li>`, '');

gallary.insertAdjacentHTML('beforeend', imgListItems);

gallary.addEventListener('click', onImgClick);

const instance = basicLightbox.create(`
    <div class="modal">
        <img src="">
    </div>`, {
  onShow: (instance) => {
        window.addEventListener('keydown', onEscKeyPress);
  },
  onClose: (instance) => {
    window.removeEventListener('keydown', onEscKeyPress);
  }
    });

function onImgClick(e) {
  e.preventDefault();
  const originalImgUrl = e.target.dataset.source;
  if (!originalImgUrl) return;
  instance.element().querySelector('img').src = originalImgUrl;
  instance.show()

}

function onEscKeyPress() {
  instance.close();
  window.removeEventListener('keydown', onEscKeyPress);
}

