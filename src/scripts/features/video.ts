/** YouTube: load the (no-cookie) player only when someone presses play. Without JS the thumbnail links to YouTube. */
export function initVideo(): void {
  document.addEventListener("click", (event) => {
    const thumb = (event.target as Element | null)?.closest<HTMLAnchorElement>(".mcard.yt a.thumb");
    if (!thumb) return;
    const card = thumb.closest<HTMLElement>(".mcard");
    const id = card?.dataset["yt"];
    if (!card || !id) return;
    event.preventDefault();

    const frame = document.createElement("iframe");
    frame.src = `https://www.youtube-nocookie.com/embed/${encodeURIComponent(id)}?autoplay=1&rel=0`;
    frame.title = card.querySelector(".mtitle")?.textContent ?? "YouTube";
    frame.allow = "autoplay; encrypted-media; picture-in-picture; fullscreen";
    frame.allowFullscreen = true;

    const holder = document.createElement("div");
    holder.className = "thumb";
    holder.appendChild(frame);
    thumb.replaceWith(holder);
    card.classList.add("playing");
  });
}
