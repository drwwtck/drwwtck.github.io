// === SCENERY CREATION ===

/* Important Note:
    The background images will be drawn in order from top to bottom, so put the ones in the far background first, then work forward. Note that none of the background images can go in front of Hallebot.
*/

// TODO 1: Create more scenery instances
const scenery = {
  moon: {
    imageUrl: "images/backgrounds/easy.png",
    loopWidth: 0,
    instances: [{ x: 25, y: 260, width: 360, height: 243}],
  },
  building: {
    imageUrl: "images/backgrounds/building.png",
    loopWidth: 1400,
    instances: [],
  },
  lamp: {
    imageUrl: "images/backgrounds/lamp.png",
    loopWidth: 1400,
    instances: [],
  },
  mountainBack: {
    imageUrl: "images/backgrounds/mountains/mountainBack.png",
    loopWidth: 0,
    instances: [
      { x: 25, width: 360, height: 243, speedX: -2},
      { x: 340, width: 200, height: 300, speedX: -2},
      {},
      {},
    ],
  },
    mountainMiddle: {
    imageUrl: "images/backgrounds/mountains/mountainMiddle.png",
    loopWidth: 0,
    instances: [],
  },
  mountainFront: {
    imageUrl: "images/backgrounds/mountains/mountainFront.png",
    loopWidth: 0,
    instances: [],
  },
};
