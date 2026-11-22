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
  mountainsBack: {
    imageUrl: "images/backgrounds/mountains/mountainsBack.png",
    loopWidth: 2800,
    instances: [
      //main//
      {x: 0, width: 2800, height: 650, speedX: -2.5},
      //duplicate//
      {x: 2800, width: 2800, height: 650, speedX: -2.5},
    ],
  },
  mountainsMiddle: {
    imageUrl: "images/backgrounds/mountains/mountainsMiddle.png",
    loopWidth: 2800,
    instances: [
      //main//
      {x: 0, width: 2800, height: 650, speedX: -3},
      //duplicate//
      {x: 2800, width: 2800, height: 650, speedX: -3},
    ],
  },
  mountainsFront: {
    imageUrl:"images/backgrounds/mountains/mountainsFront.png",
    loopWidth: 2800,
    instances: [
      //main//
      {x: 0, width: 2800, height: 650, speedX: -3.5},
      //duplicate//
      {x: 2800, width: 2800, height: 650, speedX: -3.5},
    ],
  },
};
