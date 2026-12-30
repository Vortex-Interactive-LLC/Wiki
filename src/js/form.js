/**
 * Handle form submission.
 */
const form = document.getElementById('wiki-submission-form');

form.addEventListener('submit', async (event) => {
    event.preventDefault();

    const sub = new FormData(form);
    const name = sub.get('wikiName');
    const url = sub.get('wikiUrl');
    const platform = sub.get('wikiPlatform');
    const subdomain = sub.get('requestedSubdomain');
    const overview = sub.get('wikiOverview');

    const template = `# Wiki Submission\n**Name:** ${name}\n**URL:** ${url}\n**Platform:** ${platform}\n**Subdomain:** ${subdomain ? subdomain : 'N/A'}\n**Overview:**\n>>> ${overview}`;
    await navigator.clipboard.writeText(template).catch(alert);

    if (document.getElementById('template-preview')) {
        document.getElementById('template-preview').remove();
    }

    const preview = document.createElement('div');
    preview.id = 'template-preview';
    preview.innerHTML = `<p>The request template has been copied to your clipboard! You can now paste it into the requests channel in our Discord server.</p><textarea readonly>${template}</textarea>`;
    const container = document.getElementById('container');
    container.append(preview);

    setTimeout(() => {
        preview.scrollTo();
    }, 100);
});
