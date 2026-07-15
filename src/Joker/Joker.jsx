import React, { useEffect, useState } from 'react';


function Joker() {

    let [joke , setJoke] =  useState({});

    const URL = "https://official-joke-api.appspot.com/jokes/random";

  let  getNewJoke = async () => {
        let response = await fetch(URL);
        let jsonResponse =  await response.json();
        console.log(jsonResponse);
        setJoke({setup : jsonResponse.setup , punchline : jsonResponse.punchline});
    };
    useEffect( ()=>{
        async function getFirstJoke() {
            let response = await fetch(URL);
            let jsonResponse =  await response.json();
            setJoke({setup : jsonResponse.setup , punchline : jsonResponse.punchline});
        };
        getFirstJoke();
    } , []);

  return (
    <div>
      <h3>Get the Joke</h3>
      <h4>{joke.setup}</h4>
      <h4>{joke.punchline}</h4>
      <button onClick={getNewJoke}>Get the Joke</button>
    </div>
  )
}

export default Joker
