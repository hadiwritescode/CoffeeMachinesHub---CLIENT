// Placeholder / test posts saved in Admin (for example id or title "hi") must
// never appear on /blogs or in "More coffee machine guides & tutorials".
export const isPlaceholderBlogPost = (post) => {
  const id = String(post?.id || '').trim().toLowerCase();
  const title = String(post?.title || '').trim().toLowerCase();
  return id === 'hi' || title === 'hi';
};
