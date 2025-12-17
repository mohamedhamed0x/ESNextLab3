const users = [
  { id: 1, name: "Ali" },
  { id: 2, name: "Sara" },
];

const posts = [
  { id: 1, userId: 1, title: "JS Basics" },
  { id: 2, userId: 1, title: "Async Await" },
  { id: 3, userId: 2, title: "HTML Tips" },
];

// Async function
async function showUserPost(userId, postId) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      const user = users.find((u) => u.id === userId);
      if (!user) {
        reject("The user does not exist");
        return;
      }

      const post = posts.find((p) => p.id === postId && p.userId === userId);
      if (!post) {
        reject("The post does not exist");
        return;
      }

      resolve({ user, post });
    }, 2000);
  });
}

// Call function
showUserPost(1, 2)
  .then((result) => {
    console.log(result.user.name + " - " + result.post.title);
  })
  .catch((error) => {
    console.log(error);
  });
