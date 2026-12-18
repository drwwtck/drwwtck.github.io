// === LEVELS DEFINITIONS ===
// TODOs 7, 11, and 12 will require changes to this section
const LEVELS = [
  {
    name: "Level 1: Tutorial",
    speed: 1,
    gameObjects: [
      //PLATFORMS//
      {
        type: "platform",
        kind: "basicPlatform",
        x: 400,
        y: groundY - 50,
      },
      {
        type: "platform",
        kind: "basicPlatform",
        x: 550,
        y: groundY - 100,
      },
      {
        type: "platform",
        kind: "basicPlatform",
        x: 700,
        y: groundY - 150,
      },
      {
        type: "platform",
        kind: "basicPlatform",
        x: 850,
        y: groundY - 100,
      },
      {
        type: "platform",
        kind: "basicPlatform",
        x: 1000,
        y: groundY - 150,
      },
      {
        type: "platform",
        kind: "basicPlatform",
        x: 2650,
        y: groundY - 50,
      },
      {
        type: "platform",
        kind: "basicPlatform",
        x: 2800,
        y: groundY - 100,
      },
      {
        type: "platform",
        kind: "basicPlatform",
        x: 2900,
        y: groundY - 100,
      },
      {
        type: "platform",
        kind: "basicPlatform",
        x: 3000,
        y: groundY - 100,
      },
      //OBSTACLES//
      {
        type: "obstacle",
        kind: "spikes",
        x: 1400,
        y: groundY,
      },
      {
        type: "obstacle",
        kind: "spikes",
        x: 1600,
        y: groundY,
      },
      {
        type: "obstacle",
        kind: "spikes",
        x: 1800,
        y: groundY,
      },
      //ENEMIES//
      {
        type: "enemy",
        kind: "bug",
        x: 2200,
        y: groundY,
        hp: 1,
      },
      {
        type: "enemy",
        kind: "bug",
        x: 3000,
        y: groundY - 150,
        hp: 1,
      },
      {
        type: "enemy",
        kind: "bug",
        x: 3800,
        y: groundY,
        hp: 3,
      },
      //POWERUPS//
      {
        type: "powerup",
        kind: "healthUp",
        x: 1900,
        y: groundY,
        contactHealthChange: 30,
      },
       
      //GOAL//
      {
        type: "goal",
        kind: "flag",
        x: 4000,
        y: groundY,
      },
    ],
  },
  {
    name: "Level 2",
    speed: 2,
    gameObjects: [
      //PLATFORMS//
      {
        type: "platform",
        kind: "basicPlatform",
        x: 500,
        y: groundY - 50,
      },
      {
        type: "platform",
        kind: "basicPlatform",
        x: 700,
        y: groundY - 100,
      },
      {
        type: "platform",
        kind: "basicPlatform",
        x: 900,
        y: groundY - 200,
      },
      {
        type: "platform",
        kind: "basicPlatform",
        x: 1000,
        y: groundY - 200,
      },
      {
        type: "platform",
        kind: "basicPlatform",
        x: 1100,
        y: groundY - 200,
      },
      {
        type: "platform",
        kind: "basicPlatform",
        x: 1200,
        y: groundY - 200,
      },
      {
        type: "platform",
        kind: "basicPlatform",
        x: 1300,
        y: groundY - 200,
      },
      {
        type: "platform",
        kind: "basicPlatform",
        x: 1500,
        y: groundY - 200,
      },
      {
        type: "platform",
        kind: "basicPlatform",
        x: 1700,
        y: groundY - 300,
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
        x: 1900,
        y: groundY - 300,
      },
      {
        type: "platform",
        kind: "basicPlatform",
        x: 2000,
        y: groundY - 300,
      },
      {
        type: "platform",
        kind: "basicPlatform",
        x: 2200,
        y: groundY - 100,
      },
      {
        type: "platform",
        kind: "basicPlatform",
        x: 2400,
        y: groundY - 200,
      },
      {
        type: "platform",
        kind: "basicPlatform",
        x: 2650,
        y: groundY - 100,
      },
      {
        type: "platform",
        kind: "basicPlatform",
        x: 2850,
        y: groundY - 100,
      },
      {
        type: "platform",
        kind: "basicPlatform",
        x: 3050,
        y: groundY - 100,
      },
      {
        type: "platform",
        kind: "basicPlatform",
        x: 3250,
        y: groundY - 100,
      },
      {
        type: "platform",
        kind: "basicPlatform",
        x: 3450,
        y: groundY - 100,
      },
      {
        type: "platform",
        kind: "basicPlatform",
        x: 4000,
        y: groundY - 50,
      },
      {
        type: "platform",
        kind: "basicPlatform",
        x: 4400,
        y: groundY - 50,
      },
      {
        type: "platform",
        kind: "basicPlatform",
        x: 4800,
        y: groundY - 50,
      },
      //OBSTACLES//
      {
        type: "obstacle",
        kind: "spikes",
        x: 2300,
        y: groundY,
      },
      {
        type: "obstacle",
        kind: "spikes",
        x: 2775,
        y: groundY,
      },
      {
        type: "obstacle",
        kind: "spikes",
        x: 2975,
        y: groundY,
      },
      {
        type: "obstacle",
        kind: "spikes",
        x: 3175,
        y: groundY,
      },
      {
        type: "obstacle",
        kind: "spikes",
        x: 3375,
        y: groundY,
      },
      //ENEMIES//
      {
        type: "enemy",
        kind: "bug",
        x: 1300,
        y: groundY - 250,
        hp: 2,
      },
      {
        type: "enemy",
        kind: "bug",
        x: 1900,
        y: groundY - 350,
        hp: 1,
      },
      {
        type: "enemy",
        kind: "bug",
        x: 4000,
        y: groundY - 100,
        hp: 1,
      },
      {
        type: "enemy",
        kind: "bug",
        x: 4400,
        y: groundY - 100,
        hp: 1,
      },
      {
        type: "enemy",
        kind: "bug",
        x: 4800,
        y: groundY - 100,
        hp: 1,
      },
      //POWERUPS//
      {
        type: "powerup",
        kind: "healthUp",
        x: 2225,
        y: groundY - 150,
        contactHealthChange: 30,
      },
      {
        type: "powerup",
        kind: "healthUp",
        x: 3800,
        y: groundY,
        contactHealthChange: 30,
      },
      {
        type: "powerup",
        kind: "healthUp",
        x: 5000,
        y: groundY,
        contactHealthChange: 30,
      },
      //GOAL//
      {
        type: "goal",
        kind: "flag",
        x: 5500,
        y: groundY,
      },
    ],
  },
  {
    name: "Level 3",
    speed: 3,
    gameObjects: [
      //PLATFORMS//
      {},
      //OBSTACLES//
      {},
      //ENEMIES//
      {},
      //POWERUPS//
      {},
      //GOAL//
      {
        type: "goal",
        kind: "flag",
        x: 500,
        y: groundY,
      },
    ],
  },
];

let currentLevel = LEVELS[0];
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
      speedX: 1.5,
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
      speedX: 1.5,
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
      speedX: 1.5,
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
      speedX: 1.5,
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
      speedX: 1.5,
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
