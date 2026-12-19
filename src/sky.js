function drawSky(c, x, y, w, h, seed) {
  c.save();
  try {
    c.translate(x, y);
    c.scale(w / 124, h / 176);

    const variation = ((seed % 7) + 7) % 7;
    const sky = c.createLinearGradient(0, 0, 0, 176);
    sky.addColorStop(0, '#9ccfe3');
    sky.addColorStop(0.42, '#c6e2e8');
    sky.addColorStop(0.72, '#f4d8c8');
    sky.addColorStop(1, '#f6c995');
    c.fillStyle = sky;
    c.fillRect(0, 0, 124, 176);

    // Broad, quiet bands give the distant horizon a painted depth.
    c.fillStyle = 'rgba(255, 242, 210, 0.30)';
    c.beginPath();
    c.moveTo(0, 118);
    c.bezierCurveTo(25, 112, 52, 120, 78, 115);
    c.bezierCurveTo(99, 111, 112, 114, 124, 111);
    c.lineTo(124, 134);
    c.bezierCurveTo(83, 128, 40, 137, 0, 130);
    c.closePath();
    c.fill();

    function cloud(cx, cy, scale, shadow, light) {
      c.save();
      c.translate(cx, cy);
      c.scale(scale, scale);
      c.fillStyle = shadow;
      c.beginPath();
      c.moveTo(-50, 8);
      c.bezierCurveTo(-55, 1, -48, -7, -39, -7);
      c.bezierCurveTo(-38, -20, -23, -25, -13, -17);
      c.bezierCurveTo(-4, -33, 17, -31, 24, -16);
      c.bezierCurveTo(38, -20, 49, -11, 48, -3);
      c.bezierCurveTo(60, -1, 62, 10, 52, 14);
      c.bezierCurveTo(25, 19, -26, 19, -50, 13);
      c.closePath();
      c.fill();

      c.fillStyle = light;
      c.beginPath();
      c.moveTo(-49, 5);
      c.bezierCurveTo(-52, -1, -46, -7, -38, -7);
      c.bezierCurveTo(-37, -19, -23, -24, -13, -16);
      c.bezierCurveTo(-4, -31, 16, -29, 23, -15);
      c.bezierCurveTo(36, -19, 47, -11, 46, -3);
      c.bezierCurveTo(54, -2, 57, 3, 54, 7);
      c.bezierCurveTo(45, 10, 36, 8, 29, 5);
      c.bezierCurveTo(22, 12, 8, 11, 2, 6);
      c.bezierCurveTo(-8, 13, -21, 11, -27, 6);
      c.bezierCurveTo(-35, 10, -44, 9, -49, 5);
      c.closePath();
      c.fill();

      c.strokeStyle = 'rgba(255, 255, 245, 0.72)';
      c.lineWidth = 1.4;
      c.lineCap = 'round';
      c.beginPath();
      c.moveTo(-33, -10);
      c.bezierCurveTo(-29, -17, -23, -19, -17, -17);
      c.moveTo(-7, -19);
      c.bezierCurveTo(-1, -26, 8, -27, 14, -23);
      c.stroke();
      c.restore();
    }

    const shift = (variation - 3) * 2;
    cloud(17 + shift, 91, 0.48, '#c9bad9', '#fff4df');
    cloud(102 + shift * 0.6, 105, 0.58, '#ccb8d2', '#fff2db');
    cloud(51 - shift * 0.5, 147, 0.78, '#d3b6cb', '#fff2df');
    cloud(125 + shift, 159, 0.54, '#d7b6c6', '#fff1db');

    // High jet streaks and small glints remain secondary to the clouds.
    c.strokeStyle = 'rgba(255, 255, 248, 0.68)';
    c.lineWidth = 0.9;
    c.lineCap = 'round';
    c.beginPath();
    c.moveTo(13, 43 + variation);
    c.bezierCurveTo(34, 39 + variation, 55, 36 + variation, 83, 33 + variation);
    c.moveTo(31, 47 + variation);
    c.lineTo(72, 41 + variation);
    c.moveTo(91, 65);
    c.lineTo(113, 62);
    c.stroke();

    c.strokeStyle = 'rgba(255, 252, 227, 0.86)';
    c.lineWidth = 0.8;
    [[96, 25], [28 + shift, 66], [84, 125]].forEach(function (point) {
      c.beginPath();
      c.moveTo(point[0] - 2, point[1]);
      c.lineTo(point[0] + 2, point[1]);
      c.moveTo(point[0], point[1] - 2);
      c.lineTo(point[0], point[1] + 2);
      c.stroke();
    });
  } finally {
    c.restore();
  }
}
