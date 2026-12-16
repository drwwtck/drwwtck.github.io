// === LEVELS DEFINITIONS ===
// TODOs 7, 11, and 12 will require changes to this section
const LEVELS = [
  {
    name: "Level 1",
    speed: 2,
    gameObjects: [
     //PLATFORMS//
      {
        type: "platform",
        kind: "basicPlatform",
        x: 600,
        y: groundY - 50,
        contactHealthChange: -100,
      },
      { 
        type: "platform", 
        kind: "basicPlatform", 
        x: 700, 
        y: groundY - 100 
      },
      {
        type: "platform",
        kind: "basicPlatform",
        x: 850,
        y: groundY - 150,
        contactHealthChange: -10,
      },
      {
        type: "platform",
        kind: "basicPlatform",
        x: 1000,
        y: groundY - 80,
        hp: 0,
      },
      {
        type: "platform",
        kind: "basicPlatform",
        x: 1150,
        y: groundY - 150
      },
      {
        type: "platform",
        kind: "basicPlatform",
        x: 1225,
        y: groundY - 100,
      },
      {
        type: "platform",
        kind: "basicPlatform",
        x: 1300,
        y: groundY - 150,
      },
      {
        type: "platform",
        kind: "basicPlatform",
        x: 1425,
        y: groundY - 150,
      },
      {
        type: "platform",
        kind: "basicPlatform",
        x: 1550,
        y: groundY - 150,
      },
      {
        type: "platform",
        kind: "basicPlatform",
        x: 1675,
        y: groundY - 250,
      },
      {
        type: "platform",
        kind: "basicPlatform",
        x: 1800,
        y: groundY - 300,
      },
      {
        type: "platform",
        kind: "basicPlatform",
        x: 1925,
        y: groundY - 150,
      },
      {
        type: "platform",
        kind: "basicPlatform",
        x: 2025,
        y: groundY - 100,
      },
      {
        type: "platform",
        kind: "basicPlatform",
        x: 2125,
        y: groundY - 50,
      },
      {
        type: "platform",
        kind: "basicPlatform",
        x: 2225,
        y: groundY,
      },
      {
        type: "platform",
        kind: "basicPlatform",
        x: 2350,
        y: groundY - 125,
      },
      {
        type: "platform",
        kind: "basicPlatform",
        x: 2475,
        y: groundY - 200,
      },
      {
        type: "platform",
        kind: "basicPlatform",
        x: 2625,
        y: groundY - 200,
      },
      {
        type: "platform",
        kind: "basicPlatform",
        x: 2800,
        y: groundY - 150,
      },
      {
        type: "platform",
        kind: "basicPlatform",
        x: 2875,
        y: groundY - 50,
      },
      {
        type: "platform",
        kind: "basicPlatform",
        x: 3025,
        y: groundY - 50,
      },
      {
        type: "platform",
        kind: "basicPlatform",
        x: 2950,
        y: groundY - 150,
      },
      {
        type: "platform",
        kind: "basicPlatform",
        x: 3100,
        y: groundY - 150,
      },
      //OBSTACLES//
      // repeat spikes function call here//
      {
        type: "obstacle",
        kind: "spikes",
        x: 1275 -25,
        y: groundY - 150,
        contactHealthChange: -50
      },
      {
        type: "obstacle",
        kind: "spikes",
        x: 2900,
        y: groundY - 100,
        contactHealthChange: -50
      },
      {
        type: "obstacle",
        kind: "spikes",
        x: 3050,
        y: groundY - 100,
        contactHealthChange: -50
      },
      //ENEMIES//
      {
        type: "enemy",
        kind: "bug",
        x: 600,
        y: groundY - 100,
        hp: 1,
      },
      {
        type: "enemy",
        kind: "bug",
        x: 2225,
        y: groundY - 300,
        hp: 1,
      },
      {
        type: "enemy",
        kind: "bug",
        x: 2950,
        y: groundY - 200,
        hp: 1,
      },
      //POWERUPS//
      {
        type: "powerup",
        kind: "healthUp",
        x: 884,
        y: groundY - 180,
      },
      {
        type: "powerup",
        kind: "healthUp",
        x: 1834,
        y: groundY - 330,
      },
      //GOAL//
      {
        type: "goal",
        kind: "flag",
        x: 3150,
        y: groundY - 200,
      },
    ],
  },
  {
    name: "Level 2",
    speed: 1,
    gameObjects: [
      //PLATFORMS//
      {
        type: "platform",
        kind: "basicPlatform",
        x: 500,
        y: groundY - 100,
        speedX: -2,
      },
      //OBSTACLES//
      {

      },
      //ENEMIES//
      {

      },
      //POWERUPS//
      {

      },
      //GOAL//
      {

      },
    ],
  },
  {
    name: "Level 3",
    speed: 0.5,
    gameObjects: [
      //PLATFORMS//
      {

      },
      //OBSTACLES//
      {

      },
      //ENEMIES//
      {

      },
      //POWERUPS//
      {

      },
      //GOAL//
      {

      },
    ],
  },
];

let currentLevel = LEVELS[1];
let currentLevelIndex = 0;
// === END LEVELS DEFINITIONS ===

// === DEFAULT VALUES FOR EACH "type" AND "kind" OF OBJECT (STUDENT-EDITABLE) ===
const DEFAULT_VALUES = {
  obstacle: {
    spikes: {
      imageUrl: "images/interactable/spikes.png",
      width: 48,
      height: 48,
      hitWidth: 40,
      hitHeight: 44,
      speedX: 0,
      speedY: 0,
      minY: 0,
      maxY: 0,
      contactHealthChange: -20,
      contactScoreChange: 0,
      projectileHealthChange: 0,
      projectileScoreChange: 0,
      hp: 0,
      collect: false,
    },
  },
  enemy: {
    bug: {
      imageUrl: "images/interactable/bug.png",
      width: 75,
      height: 75,
      hitWidth: 75,
      hitHeight: 75,
      speedX: 0,
      speedY: 0,
      minY: 0,
      maxY: groundY - 75,
      contactHealthChange: -30,
      contactScoreChange: 0,
      projectileHealthChange: 0,
      projectileScoreChange: 50,
      hp: 3,
      collect: false,
    },
  },
  powerup: {
    healthUp: {
      imageUrl: "images/interactable/health-up.png",
      width: 32,
      height: 32,
      hitWidth: 32,
      hitHeight: 32,
      speedX: 0,
      speedY: 0,
      minY: 0,
      maxY: groundY - 32,
      contactHealthChange: +20,
      contactScoreChange: 0,
      projectileHealthChange: 0,
      projectileScoreChange: 0,
      hp: 0,
      collect: true,
    },
  },
  goal: {
    flag: {
      imageUrl: "images/interactable/flag.png",
      width: 100,
      height: 100,
      hitWidth: 100,
      hitHeight: 100,
      speedX: 0,
      speedY: 0,
      minY: 0,
      maxY: 0,
      contactHealthChange: 0,
      contactScoreChange: +100,
      projectileHealthChange: 0,
      projectileScoreChange: 0,
      hp: 0,
      collect: true,
    },
  },
  platform: {
    basicPlatform: {
      imageUrl: "images/interactable/cloudPlatform.png",
      width: 100,
      height: 50,
      hitWidth: 200,
      hitHeight: 50,
      speedX: 0,
      speedY: 0,
      minY: 0,
      maxY: groundY - 50,
      contactHealthChange: 0,
      contactScoreChange: 0,
      projectileHealthChange: 0,
      projectileScoreChange: 0,
      hp: Infinity,
      collect: false,
    },
  },
};
// === END DEFAULT VALUES ===
