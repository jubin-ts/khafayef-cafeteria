/* Review draw section on the home pages. Stays hidden until config.js has the endpoint. */
(function () {
  var box = document.getElementById('review-draw');
  if (!box || !window.KY || !(KY.endpoint || KY.sample)) return;
  var ar = document.documentElement.lang.slice(0, 2) === 'ar';
  box.querySelector('.rd-date').textContent = (ar ? 'يُغلق السحب الحالي في نهاية يوم ' : 'This draw closes at the end of ') + KY.day(KY.current(), true, ar ? 'ar' : 'en') + '.';
  box.hidden = false;
  KY.winners().then(function (l) {
    if (!l.length) return;
    var p = box.querySelector('.rd-win'), b = document.createElement('b');
    b.dir = 'auto';
    b.textContent = l[0].name;
    p.append(ar ? 'آخر فائز: ' : 'Latest winner: ', b);
    p.hidden = false;
  }).catch(function () {});
})();
