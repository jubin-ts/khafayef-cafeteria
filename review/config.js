/* Settings for the review draw. The home pages, review page and winners page all read this file. */
window.KY = {
  // Apps Script web app that saves reviews to the Khafayef Google Sheet. Empty = the draw is not live.
  endpoint: 'https://script.google.com/macros/s/AKfycbxdpayJCRgUiFQHA683jJjqI5p0Ot5Ubbanv1YS9Q9b14LZzGdpmbS_RfRmb_yP4ZyQjw/exec',
  first: '2027-01-15',     // date of the first draw (UAE). Keep the same as FIRST_DRAW in the script.
  days: 10,                // days between draws. Keep the same as DRAW_DAYS in the script.
  permit: '',              // promotion permit number, shown in the terms when filled in
  day(n, lang, close) {    // date of draw n as text, or with close = true the last day to enter
    const t = Date.parse(this.first + 'T00:00:00+04:00') + (n - 1) * this.days * 864e5 - (close ? 1 : 0);
    return new Date(t).toLocaleDateString(lang === 'ar' ? 'ar-AE-u-nu-latn' : 'en-GB', {day: 'numeric', month: 'long', timeZone: 'Asia/Dubai'});
  },
  current() { return Math.max(1, Math.floor((Date.now() - Date.parse(this.first + 'T00:00:00+04:00')) / (this.days * 864e5)) + 2); },
  async winners() {        // announced winners, newest first
    if (this.sample) return this.sample;
    if (!this.endpoint) return [];
    const r = await (await fetch(this.endpoint)).json();
    if (!r.ok) throw new Error('winners');
    return r.winners;
  }
};
