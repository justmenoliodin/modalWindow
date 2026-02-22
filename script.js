const openModalButtons = document.querySelectorAll('[data-modal-action="open-modal"]');
const closeModalButtons = document.querySelectorAll('[data-modal-action="close-modal"]');
const modalWindows = document.querySelectorAll('[data-modal-action="modal"]');

openModalButtons.forEach((openBtn) => {
    openBtn.addEventListener('click', openModal)
});

closeModalButtons.forEach((closeBtn) => {
    closeBtn.addEventListener('click', closeModal)
});

function openModal(event){
    modalWindows.forEach((modal) => {
        if (modal.getAttribute('data-modal') === event.target.getAttribute('data-modal')){
            modal.classList.add('open')
        }  
    })
}

function closeModal(event){
    modalWindows.forEach((modal) => {
        if (modal.getAttribute('data-modal') === event.target.getAttribute('data-modal')){
            modal.classList.remove('open')
        }  
    })
}

modalWindows.forEach((modal) => {
    modal.addEventListener('click', (event) => {
        if (event.target === modal) {
            modal.classList.remove('open');
        }
    })
})
