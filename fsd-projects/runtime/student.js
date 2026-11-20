function moveScenery() {
  // TODO 2: Move background scenery based on current level speed

  for (var i = 0; i < scenery.building.instances.length ; i++) {
    var buildingInstance = scenery.building.instances[i];
    buildingInstance.x += buildingInstance.speedX + currentLevel.speed;
    if (buildingInstance.x + buildingInstance.width < 0) {
      buildingInstance.x = scenery.building.loopWidth;
    }
  }
  for (var i = 0; i < scenery.lamp.instances.length ; i++) {
    var lampInstance = scenery.lamp.instances[i];
    lampInstance.x -= lampInstance.speedX + currentLevel.speed;
    if (lampInstance.x + lampInstance.width < 0) {
      lampInstance.x = scenery.lamp.loopWidth;
    }
  }
}

function generateLevel() {
  // TODO 3: Generate the current level's game objects
for (var i = 0; i < currentLevel.gameObjects.length ; i++){
 var currentObject = currentLevel.gameObjects[i];
 create(currentObject);
 console.log(currentObject.type , currentObject.kind)
}
}

function create(obj) {
  // TODO 4: Create a game object based on its type and kind

  /*
  The Keys are all of the possible string values that can be used... the value is the name of the function call.

  obj.type is the string value that dicatates what is being created, which should match a key in const objType. obj.type would give a string that matches with a key to give make'...'

  objType[obj.type] is a place holder for the name of the function call so once (obj) is added at the end the computer reads it as such
  */
  const objType = {
    obstacle: makeObstacle,
    enemy: makeEnemy,
    powerup: makePowerup,
    goal: makeGoal,
    platform: makePlatform,
  } ;

//conditional added so only 'truthy' runs... only if the type exists so nothing breaks and it skips anything that is undefined// 

if (objType[obj.type]){
  objType[obj.type](obj);
}
}

function filterObjects(type) {
  // TODO 5: Return only the game objects of the specified type
}

function moveGameObjects(objectList) {
  // TODO 6: Move all game objects of a single type based on speeds
}

function handleProjectileCollisions() {
  // TODO 8: Handle collisions between projectiles and enemies
}

function handleHallebotGenericCollisions() {
  // TODO 9: Handle collisions between Hallebot and game objects
}

function triggerLevelTransition() {
  // TODO 10: Transition to the next level or show win screen
}
