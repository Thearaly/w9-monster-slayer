import React, { useState } from "react";
import Health from './Health.jsx';
import Log from './Log.jsx';
import GameOver from './GameOver.jsx';


// ----------------------------------------------------------------------------------------------------------
// HELPER FUNCTIONS
// ----------------------------------------------------------------------------------------------------------

// Generate a random values in the range {min, max}
function getRandomValue(min, max) {
  return Math.floor(Math.random() * (max - min)) + min;
}

// Create an attack log
function createLogAttack(isPlayer, damage) {
  return {
    isPlayer: isPlayer,
    isDamage: true,
    text: ` takes ${damage} damages`,
  };
}

// Create a healing log
function createLogHeal(healing) {
  return {
    isPlayer: true,
    isDamage: false,
    text: ` heal ${healing} life points`,
  };
}

function Game() {
  // ----------------------------------------------------------------------------------------------------------
  // STATES & VARIABLES
  // ----------------------------------------------------------------------------------------------------------
  const [playerHealth, setPlayerHealth] = useState(100);
  const [monsterHealth, setMonsterHealth] = useState(100);
  const [turns, setTurns] = useState(0);
  const [listLog, setListLog] = useState([]);

  
  //attack
  function attackHandler() {
    const playerDamage = getRandomValue(5, 12); //attack monster random between 5, 12
    const monsterDamage = getRandomValue(8, 15); //attack player random between 8, 15

    setMonsterHealth(prev => Math.max(prev - playerDamage, 0));
    setPlayerHealth(prev => Math.max(prev - monsterDamage, 0));

    setListLog(prev => [
      createLogAttack(true, playerDamage),
      createLogAttack(false, monsterDamage),
      ...prev,
    ]);

    setTurns(t => t + 1);
  }
  //special attack
  function specialAttackHandler() {
    if (turns % 3 !== 0) return; // special available every 3 game turns

    const damage = getRandomValue(10, 25);

    setMonsterHealth(prev => Math.max(prev - damage, 0));

    setListLog(prev => [
      createLogAttack(true, damage),
      ...prev,
    ]);

    setTurns(t => t + 1);
  }
  //heal function
  function healHandler() {
    const healValue = getRandomValue(8, 20);

    setPlayerHealth(prev => Math.min(prev + healValue, 100));

    setListLog(prev => [createLogHeal(healValue),
      ...prev,
    ]);

    setTurns(t => t + 1);
  }
 
  function surrenderHandler() {
    setPlayerHealth(0);
  }

  // function restart game
  function restartGame() {
    setPlayerHealth(100);
    setMonsterHealth(100);
    setTurns(0);
    setListLog([]);
  }
  let result = null;

  if (playerHealth <= 0 && monsterHealth <= 0) {
    result = "Draw!";
  } else if (playerHealth <= 0) {
    result = "You Lost!";
  } else if (monsterHealth <= 0) {
    result = "You Won!";
  }
  // ----------------------------------------------------------------------------------------------------------
  // MAIN  TEMPLATE
  // ----------------------------------------------------------------------------------------------------------
  return <>
  
  <Health name="Monster Health" percentage= {monsterHealth} />
  <Health name="Your Health" percentage={playerHealth} />

  
    {!result && (
      <section id="controls">
        <button onClick={attackHandler}>ATTACK</button>
        {turns % 3 === 0 &&
          <button onClick={specialAttackHandler}>SPECIAL !</button>}
        <button onClick={healHandler}>HEAL</button>
        <button onClick={surrenderHandler}>KILL YOURSELF</button>
      </section>
    )}

    {result &&
      <GameOver title={result} restartGame={restartGame}/>
    }

    <Log listLog={listLog}/>
  </>;
}

export default Game;
