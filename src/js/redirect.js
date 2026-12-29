/**
 * Creates a redirect popup for the old wiki.
 */

const search = new URL(document.location.href).searchParams;
const ref = search.get('ref');

if (ref) {
    const url = new URL(`https://main.playvortex.wiki/wiki${decodeURIComponent(ref)}`);
    const popupDiv = document.createElement('div');
    popupDiv.innerHTML = `The wiki has moved! The new URL is: <a href="${url.href}">${url.href}</a>`;
    document.body.append(popupDiv);
}
