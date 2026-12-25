/*
  Posts Deduplicator
  ------------------
  Removes duplicate posts from any container with [data-posts] attribute.
  Each post card should have a [data-post-id] attribute with the post ID.
  Keeps the first occurrence of each unique post ID.

  Usage:
  - Add [data-posts] attribute to any container that may have duplicate posts
  - Add [data-post-id="{{id}}"] to each post card within that container
*/

export class PostsDeduplicator {
  private static readonly CONTAINER_SELECTOR = '[data-posts]';
  private static readonly POST_CARD_SELECTOR = '[data-post-id]';

  constructor() {
    this.init();
  }

  private init(): void {
    const containers = document.querySelectorAll<HTMLElement>(PostsDeduplicator.CONTAINER_SELECTOR);
    containers.forEach(container => this.removeDuplicates(container));
  }

  private removeDuplicates(container: HTMLElement): void {
    const posts = container.querySelectorAll<HTMLElement>(PostsDeduplicator.POST_CARD_SELECTOR);
    const seenIds = new Set<string>();

    posts.forEach(post => {
      const postId = post.getAttribute('data-post-id');
      if (!postId) return;

      if (seenIds.has(postId)) {
        // Remove duplicate post
        post.remove();
      } else {
        // Track this post ID as seen
        seenIds.add(postId);
      }
    });
  }
}
