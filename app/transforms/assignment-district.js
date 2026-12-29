import Transform from '@ember-data/serializer';

// District codes mirror the API's canonical DISTRICT choices
// (see barberscore-api project/apps/registration/models.py).
// Keep this list in sync when district codes are added there.

export default Transform.extend({
  deserialize: function(serialized) {
    if (typeof serialized == 'string') {
      return serialized;
    }

    var map = {
      110: 'BHS',

      // Districts
      200: 'CAR',
      205: 'CSD',
      210: 'SHD',
      215: 'EVG',
      220: 'FWD',
      225: 'ILL',
      230: 'JAD',
      235: 'LOL',
      240: 'MAD',
      345: 'NED',
      350: 'NSC',
      355: 'ONT',
      360: 'PIO',
      365: 'RMD',
      370: 'SLD',
      375: 'SUN',
      380: 'SWD',

      // Associated
      410: 'NxtGn',
      420: 'MBHA',
      440: 'SAI',

      // Affiliates
      510: 'BABS',
      525: 'BinG!',
      530: 'FABS',
      540: 'HHar',
      550: 'IABS',
      560: 'LABBS',
      565: 'BIBA',
      570: 'SNOBS',
      575: 'SPATS',

      // HI
      430: 'HI',
      700: 'AREA1',
      705: 'AREA2',
      710: 'AREA3',
      715: 'AREA4',
      720: 'AREA5',
      725: 'AREA6',
      730: 'AREA7',

      // BHA
      515: 'BHA',
      750: 'VR',
      755: 'WR',
      760: 'CR',
      765: 'ER',
      770: 'SR',
      775: 'TR',

      // BHNZ
      520: 'BHNZ',
      800: 'NR',
      805: 'CR',
      810: 'SR',
    };
    return map[serialized];
  },

  // CR, SR are each used by two organizations (BHA and BHNZ), so a label alone
  // cannot be resolved back to a single code. They are deliberately omitted:
  // serialize then returns undefined, the key is dropped from the PATCH body,
  // and the server keeps its existing value. District is display-only in this
  // app (no editable control binds to it), so nothing needs to write it back.
  serialize: function(deserialized) {
    var map = {
      'BHS': 110,

      // Districts
      'CAR': 200,
      'CSD': 205,
      'SHD': 210,
      'EVG': 215,
      'FWD': 220,
      'ILL': 225,
      'JAD': 230,
      'LOL': 235,
      'MAD': 240,
      'NED': 345,
      'NSC': 350,
      'ONT': 355,
      'PIO': 360,
      'RMD': 365,
      'SLD': 370,
      'SUN': 375,
      'SWD': 380,

      // Associated
      'NxtGn': 410,
      'MBHA': 420,
      'SAI': 440,

      // Affiliates
      'BABS': 510,
      'BinG!': 525,
      'FABS': 530,
      'HHar': 540,
      'IABS': 550,
      'LABBS': 560,
      'BIBA': 565,
      'SNOBS': 570,
      'SPATS': 575,

      // HI
      'HI': 430,
      'AREA1': 700,
      'AREA2': 705,
      'AREA3': 710,
      'AREA4': 715,
      'AREA5': 720,
      'AREA6': 725,
      'AREA7': 730,

      // BHA
      'BHA': 515,
      'VR': 750,
      'WR': 755,
      'ER': 765,
      'TR': 775,

      // BHNZ
      'BHNZ': 520,
      'NR': 800,
    };
    return map[deserialized];
  }
});
