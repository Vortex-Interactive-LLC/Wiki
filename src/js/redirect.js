/**
 * Creates a redirect popup for the old wiki.
 */

const search = new URL(document.location.href).searchParams;
const ref = search.get('ref');

if (ref) {
    const url = new URL(`https://main.playvortex.wiki/wiki${decodeURIComponent(ref)}`);
    document.body.innerHTML =
        document.body.innerHTML +
        `
<div class="popup-background">
    <div class="popup-box">
        <p class="center-text"><b>The main wiki has moved!</b><br>The new URL to the page you attempted to access can be found below.<br><a href="${url.href}">${url.href}</a></p>
        <button type="button" onclick="this.parentElement.parentElement.remove()">Close</button>
    </div>
</div>
`;
}
