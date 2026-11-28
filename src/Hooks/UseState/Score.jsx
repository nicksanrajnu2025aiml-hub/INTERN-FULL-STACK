
import React, { useState } from 'react';

function Score() {
    const [runs, setRuns] = useState(0);
    const [wickets, setWickets] = useState(0);

    return (
        <div>
            <h2>Display Score</h2>

            <h2>Runs: {runs}</h2>
            <h2>Wickets: {wickets}/10</h2>

            <button onClick={() => setRuns(runs + 0)}>0</button>
            <button onClick={() => setRuns(runs + 1)}>1</button>
            <button onClick={() => setRuns(runs + 2)}>2</button>
            <button onClick={() => setRuns(runs + 3)}>3</button>
            <button onClick={() => setRuns(runs + 4)}>4</button>
            <button onClick={() => setRuns(runs + 5)}>5</button>
            <button onClick={() => setRuns(runs + 6)}>6</button>

            <button
                onClick={() => {
                    if (wickets < 10) {
                        setWickets(wickets + 1);
                    }
                }}
                disabled={wickets === 10}
            >
                W
            </button>

            {wickets === 10 && <h3>All Out!</h3>}
        </div>
    );
}

export default Score;
