
pdfjsLib.GlobalWorkerOptions.workerSrc =
'https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js';

const uploadInput = document.getElementById('pdf-upload');
const pdfContainer = document.getElementById('pdf-container');

uploadInput.addEventListener('change', function(event) {

    const file = event.target.files[0];

    if (!file) return;

    const fileReader = new FileReader();

    fileReader.onload = function() {

        const typedArray = new Uint8Array(this.result);

        pdfjsLib.getDocument(typedArray).promise.then(function(pdf) {

            pdfContainer.innerHTML = '';

            for (let pageNum = 1; pageNum <= pdf.numPages; pageNum++) {

                pdf.getPage(pageNum).then(function(page) {

                    const viewport = page.getViewport({
                        scale: 1.5
                    });

                    const canvas =
                        document.createElement('canvas');

                    const context =
                        canvas.getContext('2d');

                    canvas.height = viewport.height;
                    canvas.width = viewport.width;

                    const pageWrapper = document.createElement('div');

                    pageWrapper.classList.add('pdf-page');

                    pageWrapper.style.position = 'relative';

                    pageWrapper.appendChild(canvas);

                    pdfContainer.appendChild(pageWrapper);

                    page.render({
                        canvasContext: context,
                        viewport: viewport
                    });


                    pageWrapper.addEventListener('click', function(e) {

                // Erase mode
                if (eraseMode) {

                    const eraseBox = document.createElement('div');

                    eraseBox.classList.add('erase-box');

                    eraseBox.style.position = 'absolute';
                    eraseBox.style.left = e.offsetX + 'px';
                    eraseBox.style.top = e.offsetY + 'px';

                    pageWrapper.appendChild(eraseBox);

                    makeDraggable(eraseBox);

                    eraseBox.addEventListener('dblclick', function() {
                        eraseBox.remove();
                    });

                    eraseMode = false;
                    return;
                }

                // Text mode
                if (textMode) {

                    const textElement = document.createElement('div');

                    textElement.classList.add('text-layer');

                    textElement.contentEditable = true;

                    textElement.innerText = 'New Text';

                    textElement.style.position = 'absolute';

                    textElement.style.left = e.offsetX + 'px';
                    textElement.style.top = e.offsetY + 'px';

                    textElement.style.cursor = 'move';

                    pageWrapper.appendChild(textElement);

                    makeDraggable(textElement);

                    textElement.addEventListener('dblclick', function() {
                        textElement.remove();
                    });

                     textMode = false;
                }
            });
                    

        });

            }

    });

    };

    fileReader.readAsArrayBuffer(file);

});