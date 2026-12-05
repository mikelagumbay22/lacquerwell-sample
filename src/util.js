// Root-relative link that works under any base path (./ builds) from any page depth.
export const rootPrefix = () => (document.getElementById('root').dataset.page ? '../' : './');
export const href = (slug) => rootPrefix() + (slug ? `${slug}/` : '');
export const asset = (p) => rootPrefix() + p;
