
import React from 'react';
import Electronics from './Electronics';

function Flipcart({mobile}) {
    console.log(mobile)
    return (
        <>
            <h2>Welcome to Flipcart</h2>
            {/* {data.mobile} */}
           <Electronics mobile={mobile}/>
        </>
    );    
}

export default Flipcart;
