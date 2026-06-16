
let textMode = false;
document
.getElementById('add-text-tool').addEventListener('click', () => {
    textMode = true;
    eraseMode = false;
});


let eraseMode = false;
document
    .getElementById('erase-tool').addEventListener('click', () => {
        eraseMode = true;
        textMode = false;

});

function makeDraggable(el) {

let offsetX = 0;
let offsetY = 0;
let isDragging = false;

    el.addEventListener('mousedown', function(e) {

        const rect = el.getBoundingClientRect();

        const resizeZone = 15;

        const nearRight =
            e.clientX > rect.right - resizeZone;

        const nearBottom =
            e.clientY > rect.bottom - resizeZone;

        // User is resizing
        if (nearRight && nearBottom) {
            return;
        }

        isDragging = true;

        offsetX = e.clientX - rect.left;
        offsetY = e.clientY - rect.top;

        e.preventDefault();
    });

    document.addEventListener('mousemove', function(e) {

        if (!isDragging) return;

        const parentRect =
            el.parentElement.getBoundingClientRect();

        el.style.left =
            (e.clientX - parentRect.left - offsetX) + 'px';

        el.style.top =
            (e.clientY - parentRect.top - offsetY) + 'px';
    });

    document.addEventListener('mouseup', function() {

        isDragging = false;

    });
}

