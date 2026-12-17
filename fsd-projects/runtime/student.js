function moveScenery() {
  // TODO 2: Move background scenery based on current level speed
  const backMountains = scenery.mountainsBack.instances;
  const midMountains = scenery.mountainsMiddle.instances;
  const frontMountains = scenery.mountainsFront.instances;

  for (let i = 0; i < backMountains.length; i++) {
    backMountains[i].x -= backMountains[i].speedX + currentLevel.speed;
    const overlap = 20;
    const loopedDist = backMountains[i].width - overlap;
    if (backMountains[i].x + backMountains[i].width < 0) {
      backMountains[i].x += loopedDist * 2;
    }
  }
  for (let i = 0; i < midMountains.length; i++) {
    midMountains[i].x -= midMountains[i].speedX + currentLevel.speed;
    const overlap = 150;
    const loopedDist = midMountains[i].width - overlap;
    if (midMountains[i].x + midMountains[i].width < 0) {
      midMountains[i].x += loopedDist * 2;
    }
  }
  for (let i = 0; i < frontMountains.length; i++) {
    frontMountains[i].x -= frontMountains[i].speedX + currentLevel.speed;
    const overlap = 20;
    const loopedDist = frontMountains[i].width - overlap;
    if (frontMountains[i].x + frontMountains[i].width < 0) {
      frontMountains[i].x += loopedDist * 2;
    }
  }
}

function generateLevel() {
  // TODO 3: Generate the current level's game objects
  for (var i = 0; i < currentLevel.gameObjects.length; i++) {
    var currentObject = currentLevel.gameObjects[i];
    create(currentObject);
    console.log(currentObject.type, currentObject.kind);
  }
}

function create(obj) {
  // TODO 4: Create a game object based on its type and kind
  // if (obj.type === "obstacle") {
  //   makeObstacle(obj);
  // } else if (obj.type === "enemy") {
  //   makeEnemy(obj);
  // } else if (obj.type === "powerup") {
  //   makePowerup(obj);
  // } else if (obj.type === "goal") {
  //   makeGoal(obj);
  // } else if (obj.type === "platform") {
  //   makePlatform(obj);
  // }
  /*
  The Keys are all of the possible string values that can be used... the value is the name of the function call.

  obj.type is the string value that dicatates what is being created, which should match a key in const objType. obj.type would give a string that matches with a key to give make'...'

  objType[obj.type] is a place holder for the name of the function call so once (obj) is added at the end the computer reads it as such
  */ //conditional added so only 'truthy' runs... only if the type exists so nothing breaks and it skips anything that is undefined//

  /////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////

  const objType = {
    obstacle: makeObstacle,
    enemy: makeEnemy,
    powerup: makePowerup,
    goal: makeGoal,
    platform: makePlatform,
  };

  if (objType[obj.type]) {
    objType[obj.type](obj);
  }
}
function filterObjects(type) {
  // TODO 5: Return only the game objects of the specified type
  var matches = [];

  for (let i = 0; i < gameObjects.length; i++) {
    if (gameObjects[i].type === type) {
      matches.push(gameObjects[i]);
    }
  }
  return matches;
}

function moveGameObjects(objectList) {
  // TODO 6: Move all game objects of a single type based on speeds
  for (let i = 0; i < objectList.length; i++) {
    let obj = objectList[i];
    obj.x -= currentLevel.speed + obj.speedX;
  }
}

function handleProjectileCollisions() {
  // TODO 8: Handle collisions between projectiles and enemies
  for (var i = 0; i < gameObjects.length; i++) {
    var currentObject = gameObjects[i];
    for (var j = 0; j < projectiles.length; j++) {
      var currentProjectile = projectiles[j];
      if (
        isCollidingWithProjectile(currentObject, currentProjectile) === true
      ) {
        handleProjectileObjectCollision(j, i);
      }
    }
  }
}

function handleHallebotGenericCollisions() {
  // TODO 9: Handle collisions between Hallebot and game objects
  for (var i = 0; i < gameObjects.length; i++) {
    var currentObject = gameObjects[i];
    if (currentObject.type !== "platform") {
      if (isGenericCollision(currentObject)) {
        handleHallebotGenericCollision(i);
      }
    }
  }
}

function triggerLevelTransition() {
  // TODO 10: Transition to the next level or show win screen
  currentLevelIndex++;
  gameObjects = [];
  if (currentLevelIndex >= LEVELS.length) {
    player.winConditionMet = true;
    return;
  }
  currentLevel = LEVELS[currentLevelIndex];
  generateLevel();
}
