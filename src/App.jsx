// import './App.css'

// import Flipcart from "./Components/Flipcart";

// function App() {
//   return (
//     <main className="app">
//       <h1>This is the app, look on it</h1>
//       <Data ob="SECE COLLEGE" />
//       <App2 />
//       <Players />
//     </main>
//   );
// }

// function Data(prop) {
//   return (
//     <h2>College name: {prop.ob}</h2>
//   );
// }

// function App2() {
//   return (
//     <h3>Welcome to React</h3>
//   );
// }

// function Players() {

//   let playersData = [
//     {
//       id: 100,
//       name: "SHERU BHAI",
//       team: "RCB"
//     },
//     {
//       id: 101,
//       name: "THALUKU PULUKU THAKALI",
//       team: "CSK"
//     },
//     {
//       id: 102,
//       name: "ALURAN DA ",
//       team: "MI"
//     },
//     {
//       id: 103,
//       name: "THALAKANI",
//       team: "GT"
//     }
//   ];

//   return (
//     <section className="players">
//       <h2>Player Details</h2>
//       <div className="player-list">
//         {playersData.map((player) => (
//           <article className="player-card" key={player.id}>
//             <p><strong>ID:</strong> {player.id}</p>
//             <p><strong>Name:</strong> {player.name}</p>
//             <p><strong>Team:</strong> {player.team}</p>
//           </article>
//         ))}
//       </div>
//     </section>
//   );
// }

// export default App;

// import Counter from "./Hooks/UseState/Counter";

// function App() {
//   return (
//     <div>
//       <h1>Welcome to the App</h1>
//       <Counter />
//     </div>
//   );
// }
//  export default App;

// import Score from './Hooks/UseState/Score.jsx';

// function App() {
//     return (
//         <>
//             <Score />
//         </>
//     );
// }

// export default App;



// function App() {
//   let mobile = "Iphone 14 Pro Max ";
//     return (
//         <>
//             <h2>Welcome to the App</h2>
//             <Flipcart mobile={mobile} />
//         </>
//     );
// }

// export default App;


// import React from 'react';
// import DisplayUser from "./Hooks/UseState/Useeffect/DisplayUser";


// function App() {
//   return (
//     <>
//       <h1>React Fetch API</h1>
//       <DisplayUser />
//     </>
//   );
// }

// export default App;


// import React from 'react';
// import User from './Hooks/UseState/User';


// function App() {
//     return (
//         <>
//             <h1>DummyJSON API</h1>
//             <User/>
//         </>
//     );
// }

// export default App;

// import React from 'react';
// import Registration from './Hooks/UseState/Registration';



// function App() {
//     return (
//         <>
//             <Registration/>
//         </>
//     );
// }

// export default App;


import React from 'react';
import Contact from './Pages/Contact';


function App() {
    return (
        <>
           <Contact/>
        </>
    );
}

export default App;
