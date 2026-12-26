import { POSTS_PAGE, USER_POSTS_PAGE } from "../routes.js";
import { renderHeaderComponent } from "./header-component.js";
import { posts, goToPage, getToken } from "../index.js";
import { postsHost } from "../api.js";
import { errorMoments } from "./utils.js";

export function renderPostsPageComponent({ appEl }) {
  console.log("Актуальный список постов:", posts);
  //готово

  /**
   * @TODO: чтобы отформатировать дату создания поста в виде "19 минут назад"
   * можно использовать https://date-fns.org/v2.29.3/docs/formatDistanceToNow
   */
  const postsHtml = posts
    .map((post) => {
      return `
        <li class="post">
          <div class="post-header" data-user-id="${post.user.id}">
            <img src="${post.user.imageUrl}" class="post-header__user-image">
            <p class="post-header__user-name">${errorMoments(post.user.name)}</p>
          </div>
          <div class="post-image-container">
            <img class="post-image" src="${post.imageUrl}">
          </div>
          <div class="post-likes">
            <button data-post-id="${post.id}" class="like-button">
              <img src="./assets/images/${post.isLiked ? "like-active.svg" : "like-not-active.svg"}">  
            </button>
            <p class="post-likes-text">
              Нравится: <strong>${post.likes.length}</strong>
            </p>
          </div>
          <p class="post-text">
            <span class="user-name">${errorMoments(post.user.name)}</span>
            ${errorMoments(post.description)}
          </p>
          <p class="post-date">
            ${post.createdAt}
          </p>
        </li>
      `;
    })
    .join("");

  const appHtml = `
    <div class="page-container">
      <div class="header-container"></div>
      <ul class="posts">
        ${postsHtml}
      </ul>
    </div>
  `;

  appEl.innerHTML = appHtml;

  //доработать, убрав дублирование и сделат коммит
  const postContainer = document.querySelector(".posts");
  postContainer.addEventListener("click", (e) => {
    if (e.target.closest(".like-button")) {
      const postIdClosest = e.target.closest(".like-button");
      const postId = postIdClosest.dataset.postId;
      const findFunc = posts.find(function (element) {
        return element.id === postId;
      });
      if (findFunc.isLiked === true) {
        return fetch(postsHost + "/" + postId + "/dislike", {
          method: "POST",
          headers: {
            Authorization: getToken(),
          },
        })
          .then((response) => {
            return response.json();
          })
          .then((data) => {
            const datas = posts.find((d) => d.id === postId);
            datas.isLiked = data.post.isLiked;
            datas.likes = data.post.likes;
            renderPostsPageComponent({ appEl });
          });
      } else if (findFunc.isLiked === false) {
        return fetch(postsHost + "/" + postId + "/like", {
          method: "POST",
          headers: {
            Authorization: getToken(),
          },
        })
          .then((response) => {
            return response.json();
          })
          .then((data) => {
            const datas = posts.find((d) => d.id === postId);
            datas.isLiked = data.post.isLiked;
            datas.likes = data.post.likes;
            renderPostsPageComponent({ appEl });
          });
      }
    }
  });

  renderHeaderComponent({
    element: document.querySelector(".header-container"),
  });

  for (let userEl of document.querySelectorAll(".post-header")) {
    userEl.addEventListener("click", () => {
      goToPage(USER_POSTS_PAGE, {
        userId: userEl.dataset.userId,
      });
    });
  }
}
