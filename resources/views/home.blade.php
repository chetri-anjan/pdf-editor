<!DOCTYPE html>
<html>
<head>
    <title>PDF Editor</title>

    <link rel="stylesheet" href="/css/home.css">
</head>
<body>

<div class="editor-container">

    <!-- Toolbar -->
    <div class="toolbar">
        <button id="add-text-tool">Add Text</button>
        <button id="add-signature-tool">Add Signature</button>
        <button id="highlight-tool">Highlight</button>
        <button id="erase-tool">Erase</button>
        <button id="download-pdf-tool">Download PDF</button>
    </div>

    <!-- Main Layout -->
    <div class="content">

        <!-- Left Sidebar -->
        <div class="sidebar">
            <h3>Tools</h3>

            <ul>
                <li>Text Tool</li>
                <li>Signature Tool</li>
                <li>Image Tool</li>
                <li>Highlight Tool</li>
            </ul>
        </div>

        <!-- PDF Viewer -->
        <div class="viewer-wrapper">

            <input
                type="file"
                id="pdf-upload"
                accept="application/pdf"
            >

            <div id="pdf-container"></div>

        </div>

    </div>

</div>

<script src="https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.min.js"></script>

<script src="/js/home.js"></script>

<script src="/js/textEdit.js"></script>

</body>
</html>