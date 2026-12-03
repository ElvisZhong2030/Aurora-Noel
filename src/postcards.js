// Original Aurora Noël rendering routines. Source and permission in public/licenses/NOTICES.txt.
function q1(y) {
  return () => {
    y |= 0, y = y + 1831565813 | 0;
    let E = Math.imul(y ^ y >>> 15, 1 | y);
    return E = E + Math.imul(E ^ E >>> 7, 61 | E) ^ E, ((E ^ E >>> 14) >>> 0) / 4294967296;
  };
}
const N1 = [["#162c36", "#37666b", "#badcd3", "#f5d7a1"], ["#301b39", "#77425a", "#d99894", "#f1c393"], ["#102746", "#305b7a", "#a4c9d5", "#dfdafa"], ["#15302f", "#406553", "#96b7a2", "#e9ce93"]];
function lg() {
  return N1.concat(N1).map(([y, E, O, o], z) => {
    const A = document.createElement("canvas"), M = 360;
    A.width = A.height = M;
    const C = A.getContext("2d"), D = q1(z + 891), $ = C.createLinearGradient(0, 0, 0, M);
    $.addColorStop(0, y), $.addColorStop(0.76, E), $.addColorStop(1, O), C.fillStyle = $, C.fillRect(0, 0, M, M), C.fillStyle = o;
    for (let j = 0; j < 85; j++) C.globalAlpha = 0.12 + D() * 0.64, C.fillRect(D() * M, D() * 210, 0.6 + D() * 1.7, 0.6 + D() * 1.7);
    C.globalAlpha = 1, C.beginPath(), C.arc(81 + D() * 200, 83 + D() * 61, 21 + D() * 22, 0, Math.PI * 2), C.fill();
    for (let j = 0; j < 3; j++) {
      C.fillStyle = j === 2 ? y : j === 1 ? E : O, C.globalAlpha = 0.78 + j * 0.08, C.beginPath(), C.moveTo(-40, 243 + j * 24);
      for (let S = -35; S < 410; S += 28 + D() * 43) C.lineTo(S, 215 + j * 26 - D() * (85 - j * 20)), C.lineTo(S + 30, 245 + j * 20 - D() * 31);
      C.lineTo(390, 360), C.lineTo(0, 360), C.fill();
    }
    return C.globalAlpha = 1, C.strokeStyle = o, C.lineWidth = 1, C.strokeRect(15, 15, 330, 330), C.fillStyle = "#fff2d3", C.font = "11px Georgia", C.textAlign = "center", C.letterSpacing = "3px", C.fillText("CHRISTMAS " + String(z + 1).padStart(2, "0"), 180, 322), { id: "default-" + (z + 1), name: "\u51AC\u591C " + (z + 1), order: z, postcard: true, blob: new Promise((resolve, reject) => A.toBlob((b) => b ? resolve(b) : reject(new Error("\u98CE\u666F\u5361\u751F\u6210\u5931\u8D25")), "image/webp", 0.84)) };
  });
}
function winterPostcards() {
  return Promise.all(lg().map(async (row) => ({ ...row, blob: await row.blob })));
}
export {
  winterPostcards
};
