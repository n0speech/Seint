import { world, system } from "@minecraft/server";

const ADAPTIVE_ENTITY_ID = "torturedh:revamped";

// Initialize dynamic properties for the entity
const initializeEntity = (entity) => {
  if (!entity.getDynamicProperty("spottedCount")) {
    entity.setDynamicProperty("spottedCount", 0);
    entity.setDynamicProperty("speedMultiplier", 1.0);
    entity.setDynamicProperty("attackMultiplier", 1.0);
  }
};

const playerSpotted = (entity) => {
  let spottedCount = entity.getDynamicProperty("spottedCount");
  spottedCount++;
  entity.setDynamicProperty("spottedCount", spottedCount);

  // Increase speed and attack damage every time the player is spotted
  let speedMultiplier = 1.0 + (spottedCount * 0.1);
  let attackMultiplier = 1.0 + (spottedCount * 0.1);

  entity.setDynamicProperty("speedMultiplier", speedMultiplier);
  entity.setDynamicProperty("attackMultiplier", attackMultiplier);

  // Apply the new speed
  const movement = entity.getComponent("minecraft:movement");
  if (movement) {
    movement.value = 0.3 * speedMultiplier;
  }

  // The attack damage will be handled by the melee attack component
  console.warn(`[${ADAPTIVE_ENTITY_ID}] Player spotted! Count: ${spottedCount}, Speed: ${speedMultiplier}, Attack: ${attackMultiplier}`);
};

const playerLost = (entity) => {
  // Logic when player is lost can be added here.
  // For now, it will just log a message.
  console.warn(`[${ADAPTIVE_ENTITY_ID}] Player lost!`);
};

system.runInterval(() => {
  for (const entity of world.getDimension("overworld").getEntities()) {
    if (entity.typeId === ADAPTIVE_ENTITY_ID) {
      initializeEntity(entity);

      const players = world.getPlayers({ location: entity.location, maxDistance: 20 });
      if (players.length > 0) {
        playerSpotted(entity);
      } else {
        playerLost(entity);
      }
    }
  }
});
