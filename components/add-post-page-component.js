import { renderUploadImageComponent } from "./upload-image-component.js";

export function renderAddPostPageComponent({ appEl, onAddPostClick }) {
  let imageUrl = "";
  const render = () => {
    // @TODO: Реализовать страницу добавления поста
    const appHtml = `
    <div class="page-container">
      <div class="header-container"></div>
      Cтраница добавления поста
      <input type="text" name="" id="description-input" class="post_input">
      <div class="post_area">
      </div>
      <button class="button" id="add-button">Добавить</button>
    </div>
  `;

    appEl.innerHTML = appHtml;

    const uploadContainer = appEl.querySelector(".post_area");

    if (uploadContainer) {
      renderUploadImageComponent({
        element: uploadContainer,
        onImageUrlChange(newImageUrl) {
          imageUrl = newImageUrl;
        },
      });
    }

    const descriptionInput = document.getElementById("description-input");

    document.getElementById("add-button").addEventListener("click", () => {
      onAddPostClick({
        description: descriptionInput.value,
        imageUrl: imageUrl,
      });
    });
  };

  render();
}
