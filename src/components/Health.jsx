import React from "react";

function Health({name, percentage}){
    return(
    <>
        <section className="container">
          <h2>{name}</h2>
          <div className="healthbar">
          <div style={{ width: `${percentage}%`}}
               className="healthbar__value">
          </div>
          </div>
        </section>
    </>
    );
}

export default Health;