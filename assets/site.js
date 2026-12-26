/* =========================================================
   scaepe — shared scripts
   Loaded on every page. Each part only runs if its HTML
   exists on the page, so nothing needs to be called.
   ========================================================= */


/* ---------- Gallery ----------
   <div class="gallery">
     <img class="gallery-main" src="a.webp" alt="...">
     <div class="gallery-thumbs">
       <img class="gallery-thumb active" src="a.webp" alt="...">
       <img class="gallery-thumb" src="b.webp" alt="...">
     </div>
   </div>
*/
document.querySelectorAll('.gallery').forEach(function (gallery) {
  var main = gallery.querySelector('.gallery-main');
  var thumbs = gallery.querySelectorAll('.gallery-thumb');
  thumbs.forEach(function (thumb) {
    thumb.addEventListener('click', function () {
      main.src = thumb.src;
      main.alt = thumb.alt;
      thumbs.forEach(function (t) { t.classList.remove('active'); });
      thumb.classList.add('active');
    });
  });
});


/* ---------- Video (YouTube, loads only after consent click) ----------
   <div class="section video">
     <div class="video-consent" data-video-id="YOUTUBE_ID" data-video-title="Title"
          style="background-image:url('thumb.jpg')">
       <div class="video-consent-box">
         <p>This video is hosted by YouTube ... <a href="../datenschutz.html">Privacy</a></p>
         <button type="button" class="btn video-load">load video</button>
       </div>
     </div>
   </div>
*/
document.querySelectorAll('.video-load').forEach(function (btn) {
  btn.addEventListener('click', function () {
    var box = btn.closest('.video-consent');
    var f = document.createElement('iframe');
    f.src = 'https://www.youtube-nocookie.com/embed/' + box.dataset.videoId + '?rel=0&autoplay=1';
    f.title = box.dataset.videoTitle || 'Video';
    f.allow = 'autoplay; fullscreen';
    f.allowFullscreen = true;
    box.replaceWith(f);
  });
});
