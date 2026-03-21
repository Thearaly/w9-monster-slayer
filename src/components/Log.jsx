import React from "react";

function Log({listLog = []}){
    return(
   <section id="log" className="container">
      <h2>Battle Log</h2>

      <ul>
        {listLog.map((log, index) => (
          <li
            key={index}
            className={log.isPlayer ? "player-log" : "monster-log"}
          >
            <span>
              {log.isPlayer ? "PLAYER" : "MONSTER"}
            </span>

            <span>
              <span
                className={log.isDamage ? "log--damage" : "log--heal"}
                >
                  {log.text}
              </span>
            </span>
          </li>
        ))}
      </ul>
    </section>
    );
}

export default Log;