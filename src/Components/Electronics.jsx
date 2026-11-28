
import React from 'react';
import Mobiles from './Mobile';

function Electronics({mobile}) {
    return (
        <>
            <h2>Electronics</h2>
           <Mobiles mobile={mobile}/>
        </>
    );
}

export default Electronics;