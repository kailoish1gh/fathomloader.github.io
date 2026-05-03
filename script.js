function downloadFile() {
    // path to your file in the repo
    const filePath = "downloads/fathom-loader.exe";

    const link = document.createElement("a");
    link.href = filePath;
    link.download = "fathom-loader.exe";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
}