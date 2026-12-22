const dialog = document.querySelector('dialog');
const preview = dialog.querySelector('img');
for (const img of document.querySelectorAll('article img')) {
  const link = document.createElement('a');
  link.href = img.src;
  link.className = 'zoom';
  img.replaceWith(link);
  link.append(img);
  link.onclick = event => {
    if (event.ctrlKey || event.metaKey || event.shiftKey) return;
    event.preventDefault();
    preview.src = img.src;
    preview.alt = img.alt;
    dialog.showModal();
  };
}
dialog.onclick = () => dialog.close();
