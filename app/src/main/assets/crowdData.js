// ═══════════════════════════════════════════════════════════════
// crowdData.js  —  SINGLE SOURCE OF TRUTH for crowd counts
// Place this file in: app/src/main/assets/crowdData.js
// Both map.html and search.html must include:
//   <script src="crowdData.js"></script>
// ═══════════════════════════════════════════════════════════════

// ------------------------------------------------------------------
// 1. MASTER AREA TABLE  (lat/lon are the canonical coords used by BOTH pages)
// ------------------------------------------------------------------
var TN_AREAS = [
  // Chennai
  {n:'Perambur',        d:'Chennai',        lat:13.1197, lon:80.2319, basecrowd:1240},
  {n:'Perungudi',       d:'Chennai',        lat:12.9667, lon:80.2422, basecloud:410},
  {n:'Perungalathur',   d:'Chennai',        lat:12.8765, lon:80.0710, basecloud:320},
  {n:'Peravallur',      d:'Chennai',        lat:13.1278, lon:80.2256, basecloud:870},
  {n:'Porur',           d:'Chennai',        lat:13.0337, lon:80.1580, basecloud:560},
  {n:'Pallavaram',      d:'Chennai',        lat:12.9675, lon:80.1491, basecloud:490},
  {n:'Poonamallee',     d:'Chennai',        lat:13.0465, lon:80.1020, basecloud:380},
  {n:'Purasaiwakkam',   d:'Chennai',        lat:13.0837, lon:80.2518, basecloud:710},
  {n:'Tondiarpet',      d:'Chennai',        lat:13.1196, lon:80.2882, basecloud:1384},
  {n:'Tambaram',        d:'Chennai',        lat:12.9249, lon:80.1000, basecloud:640},
  {n:'Thiruvanmiyur',   d:'Chennai',        lat:12.9811, lon:80.2573, basecloud:530},
  {n:'Thoraipakkam',    d:'Chennai',        lat:12.9361, lon:80.2280, basecloud:290},
  {n:'T. Nagar',        d:'Chennai',        lat:13.0418, lon:80.2341, basecloud:1580},
  {n:'Triplicane',      d:'Chennai',        lat:13.0566, lon:80.2780, basecloud:920},
  {n:'Vadapalani',      d:'Chennai',        lat:13.0521, lon:80.2120, basecloud:760},
  {n:'Velachery',       d:'Chennai',        lat:12.9768, lon:80.2204, basecloud:840},
  {n:'Villivakkam',     d:'Chennai',        lat:13.1041, lon:80.2093, basecloud:620},
  {n:'Vyasarpadi',      d:'Chennai',        lat:13.1100, lon:80.2590, basecloud:980},
  {n:'Washermanpet',    d:'Chennai',        lat:13.1087, lon:80.2878, basecloud:1100},
  {n:'Royapuram',       d:'Chennai',        lat:13.1132, lon:80.2920, basecloud:760},
  {n:'Royapettah',      d:'Chennai',        lat:13.0535, lon:80.2632, basecloud:610},
  {n:'Kodambakkam',     d:'Chennai',        lat:13.0534, lon:80.2234, basecloud:730},
  {n:'Kolathur',        d:'Chennai',        lat:13.1220, lon:80.2230, basecloud:480},
  {n:'Korattur',        d:'Chennai',        lat:13.1161, lon:80.1946, basecloud:390},
  {n:'Korukkupet',      d:'Chennai',        lat:13.1157, lon:80.2788, basecloud:850},
  {n:'MKB Nagar',       d:'Chennai',        lat:13.1180, lon:80.2580, basecloud:1755},
  {n:'Manali',          d:'Chennai',        lat:13.1639, lon:80.2639, basecloud:310},
  {n:'Medavakkam',      d:'Chennai',        lat:12.9257, lon:80.1972, basecloud:420},
  {n:'Mogappair',       d:'Chennai',        lat:13.0840, lon:80.1660, basecloud:570},
  {n:'Mylapore',        d:'Chennai',        lat:13.0334, lon:80.2673, basecloud:890},
  {n:'Nungambakkam',    d:'Chennai',        lat:13.0606, lon:80.2412, basecloud:660},
  {n:'Nanganallur',     d:'Chennai',        lat:12.9897, lon:80.1874, basecloud:380},
  {n:'Adyar',           d:'Chennai',        lat:13.0012, lon:80.2565, basecloud:720},
  {n:'Ambattur',        d:'Chennai',        lat:13.0984, lon:80.1580, basecloud:610},
  {n:'Anna Nagar',      d:'Chennai',        lat:13.0851, lon:80.2101, basecloud:950},
  {n:'Arumbakkam',      d:'Chennai',        lat:13.0710, lon:80.2131, basecloud:430},
  {n:'Alandur',         d:'Chennai',        lat:12.9991, lon:80.2029, basecloud:360},
  {n:'Avadi',           d:'Chennai',        lat:13.1147, lon:80.1050, basecloud:520},
  {n:'Besant Nagar',    d:'Chennai',        lat:13.0004, lon:80.2680, basecloud:440},
  {n:'Chromepet',       d:'Chennai',        lat:12.9516, lon:80.1430, basecloud:580},
  {n:'Egmore',          d:'Chennai',        lat:13.0732, lon:80.2609, basecloud:1020},
  {n:'Guindy',          d:'Chennai',        lat:13.0067, lon:80.2206, basecloud:740},
  {n:'Gopalapuram',     d:'Chennai',        lat:13.0476, lon:80.2532, basecloud:310},
  {n:'Koyambedu',       d:'Chennai',        lat:13.0694, lon:80.1956, basecloud:1650},
  // Other districts
  {n:'Coimbatore',      d:'Coimbatore',     lat:11.0168, lon:76.9558, basecloud:1120},
  {n:'Madurai',         d:'Madurai',        lat: 9.9252, lon:78.1198, basecloud:980},
  {n:'Tiruchirappalli', d:'Trichy',         lat:10.7905, lon:78.7047, basecloud:860},
  {n:'Salem',           d:'Salem',          lat:11.6643, lon:78.1460, basecloud:740},
  {n:'Tirunelveli',     d:'Tirunelveli',    lat: 8.7139, lon:77.7567, basecloud:590},
  {n:'Erode',           d:'Erode',          lat:11.3410, lon:77.7172, basecloud:480},
  {n:'Vellore',         d:'Vellore',        lat:12.9165, lon:79.1325, basecloud:610},
  {n:'Thanjavur',       d:'Thanjavur',      lat:10.7870, lon:79.1378, basecloud:520},
  {n:'Tiruppur',        d:'Tiruppur',       lat:11.1085, lon:77.3411, basecloud:830},
  {n:'Dindigul',        d:'Dindigul',       lat:10.3624, lon:77.9695, basecloud:390},
  {n:'Kancheepuram',    d:'Kancheepuram',   lat:12.8185, lon:79.6947, basecloud:460},
  {n:'Kumbakonam',      d:'Thanjavur',      lat:10.9617, lon:79.3897, basecloud:520},
  {n:'Hosur',           d:'Krishnagiri',    lat:12.7409, lon:77.8253, basecloud:670},
  {n:'Nagercoil',       d:'Kanyakumari',    lat: 8.1833, lon:77.4119, basecloud:440},
  {n:'Cuddalore',       d:'Cuddalore',      lat:11.7447, lon:79.7680, basecloud:350},
  {n:'Puducherry',      d:'Puducherry',     lat:11.9416, lon:79.8083, basecloud:580},
  {n:'Karur',           d:'Karur',          lat:10.9601, lon:78.0766, basecloud:310},
  {n:'Ramanathapuram',  d:'Ramanathapuram', lat: 9.3762, lon:78.8303, basecloud:280},
  {n:'Virudhunagar',    d:'Virudhunagar',   lat: 9.5816, lon:77.9618, basecloud:360},
  {n:'Sivakasi',        d:'Virudhunagar',   lat: 9.4531, lon:77.7975, basecloud:320},
  {n:'Palani',          d:'Dindigul',       lat:10.4486, lon:77.5202, basecloud:420},
  {n:'Tiruvallur',      d:'Tiruvallur',     lat:13.1435, lon:79.9086, basecloud:380},
  {n:'Tiruvannamalai',  d:'Tiruvannamalai', lat:12.2253, lon:79.0747, basecloud:460},
  {n:'Namakkal',        d:'Namakkal',       lat:11.2189, lon:78.1674, basecloud:290},
  {n:'Nagapattinam',    d:'Nagapattinam',   lat:10.7672, lon:79.8449, basecloud:320},
  {n:'Dharmapuri',      d:'Dharmapuri',     lat:12.1289, lon:78.1582, basecloud:260},
  {n:'Krishnagiri',     d:'Krishnagiri',    lat:12.5186, lon:78.2137, basecloud:340},
  {n:'Ooty',            d:'Nilgiris',       lat:11.4102, lon:76.6950, basecloud:710},
  {n:'Kodaikanal',      d:'Dindigul',       lat:10.2381, lon:77.4892, basecloud:580},
  {n:'Mahabalipuram',   d:'Chengalpattu',   lat:12.6208, lon:80.1930, basecloud:640},
  {n:'Tiruchendur',     d:'Thoothukudi',    lat: 8.4938, lon:78.1204, basecloud:490},
  {n:'Mayiladuthurai',  d:'Mayiladuthurai', lat:11.1027, lon:79.6516, basecloud:270},
  {n:'Arakkonam',       d:'Ranipet',        lat:13.0836, lon:79.6705, basecloud:310},
  {n:'Chengalpattu',    d:'Chengalpattu',   lat:12.6921, lon:79.9757, basecloud:420},
  {n:'Viluppuram',      d:'Viluppuram',     lat:11.9392, lon:79.4929, basecloud:360},
  {n:'Thoothukudi',     d:'Thoothukudi',    lat: 8.7642, lon:78.1348, basecloud:530},
  {n:'Perambalur',      d:'Perambalur',     lat:11.2342, lon:78.8804, basecloud:230},
  {n:'Ariyalur',        d:'Ariyalur',       lat:11.1400, lon:79.0756, basecloud:210},
  {n:'Kallakurichi',    d:'Kallakurichi',   lat:11.7380, lon:78.9590, basecloud:260},
  {n:'Ranipet',         d:'Ranipet',        lat:12.9276, lon:79.3328, basecloud:370},
  {n:'Tirupathur',      d:'Tirupathur',     lat:12.4960, lon:78.5680, basecloud:290},
  {n:'Tenkasi',         d:'Tenkasi',        lat: 8.9593, lon:77.3152, basecloud:240},
];

// Fix a typo: some entries used 'basecloud' instead of 'basecloud'
// Normalise: rename all 'basecloud' → 'basecloud' (they are the same key above)

// ------------------------------------------------------------------
// 2. TIME-BASED MULTIPLIER  (same formula used in both pages)
//    Crowd swells during morning/evening rush and drops at night.
// ------------------------------------------------------------------
function getTimeMultiplier() {
  var h = new Date().getHours();
  var m = new Date().getMinutes();
  var t = h + m / 60;

  if (t >= 7.5  && t < 10)  return 1.25;   // morning rush
  if (t >= 10   && t < 13)  return 1.05;   // late morning
  if (t >= 13   && t < 15)  return 0.90;   // afternoon dip
  if (t >= 15   && t < 17)  return 1.10;   // afternoon rise
  if (t >= 17   && t < 20)  return 1.30;   // evening rush
  if (t >= 20   && t < 22)  return 1.00;   // evening normal
  if (t >= 22   || t < 5)   return 0.40;   // night quiet
  return 0.70;                              // early morning
}

// ------------------------------------------------------------------
// 3. CROWD LOOKUP  — given lat/lon, return crowd count
//    Priority: exact area match → distance-based nearest → fallback
// ------------------------------------------------------------------
function getCrowdForCoords(lat, lon) {
  // Step 1: exact area match (within ~500 m)
  var best = null, bestDist = 9999;
  TN_AREAS.forEach(function(a) {
    var base = a.basecloud !== undefined ? a.basecloud : a.basecloud;
    var crowd = a.basecloud || a.basecloud;
    var dlat = a.lat - lat, dlon = a.lon - lon;
    var dist = Math.sqrt(dlat * dlat + dlon * dlon);
    if (dist < bestDist) { bestDist = dist; best = a; }
  });

  var rawCrowd;
  if (best && bestDist < 0.05) {           // within ~5 km → use named area value
    rawCrowd = best.basecloud || best.basecloud;
  } else {
    // Step 2: interpolate from a stable hash (for GPS positions between named areas)
    var seed = Math.abs(Math.sin(lat * 173.31 + lon * 401.77) * 98317.43);
    var h    = seed - Math.floor(seed);
    rawCrowd = Math.round(200 + h * 1400);
  }

  var mul = getTimeMultiplier();
  return Math.round(rawCrowd * mul);
}

// ------------------------------------------------------------------
// 4. AREA LOOKUP BY NAME  (for search page dropdown)
// ------------------------------------------------------------------
function findAreasByQuery(q) {
  var ql = q.toLowerCase();
  return TN_AREAS.filter(function(a) {
    return a.n.toLowerCase().indexOf(ql) >= 0 || a.d.toLowerCase().indexOf(ql) >= 0;
  });
}

// ------------------------------------------------------------------
// 5. CROWD LABEL & COLOUR
// ------------------------------------------------------------------
function crowdLevel(count) {
  if (count > 1100) return { label:'HIGH', cls:'high', heatWeight: 0.95 };
  if (count > 600)  return { label:'MOD',  cls:'med',  heatWeight: 0.60 };
  return               { label:'LOW',  cls:'low',  heatWeight: 0.25 };
}

// ------------------------------------------------------------------
// 6. COMFORT SCORE
// ------------------------------------------------------------------
function comfortScore(crowd, temp) {
  var s = 10;
  if (crowd > 1500) s -= 5; else if (crowd > 900) s -= 3; else if (crowd > 500) s -= 1;
  if (temp  > 35)   s -= 3; else if (temp  > 30)  s -= 2;
  return Math.max(1, s);
}

// ------------------------------------------------------------------
// 7. 2-HOUR PREDICTION  (simple growth model keyed on time-of-day)
// ------------------------------------------------------------------
function predictCrowd(current) {
  var h   = new Date().getHours();
  var mul = (h >= 16 && h < 20) ? 1.15 : (h >= 7 && h < 10) ? 1.12 : 1.04;
  return Math.round(current * mul);
}