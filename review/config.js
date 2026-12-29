/* Settings for the review draw. The home pages, review page and winners page all read this file. */
window.KY = {
  endpoint: '',            // Apps Script web app URL (ends in /exec). Empty = the draw is not live yet.
  start: '2027-01-01',     // first day of draw 1 (UAE). Keep the same as START_DATE in the script.
  days: 10,                // length of each draw. Keep the same as DRAW_DAYS in the script.
  permit: '',              // promotion permit number, shown in the terms when filled in
  day(n, last, lang) {     // first or last day of draw n, as text
    const ms = this.days * 864e5, t = Date.parse(this.start + 'T00:00:00+04:00') + (last ? n * ms - 1 : (n - 1) * ms);
    return new Date(t).toLocaleDateString(lang === 'ar' ? 'ar-AE-u-nu-latn' : 'en-GB', {day: 'numeric', month: 'long', timeZone: 'Asia/Dubai'});
  },
  current() { return Math.max(1, Math.floor((Date.now() - Date.parse(this.start + 'T00:00:00+04:00')) / (this.days * 864e5)) + 1); },
  async winners() {        // announced winners, newest first
    if (this.sample) return this.sample;
    if (!this.endpoint) return [];
    const r = await (await fetch(this.endpoint)).json();
    if (!r.ok) throw new Error('winners');
    return r.winners;
  }
};
