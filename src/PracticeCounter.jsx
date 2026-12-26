import React from 'react'
import { useState } from 'react';

export default function PracticeCounter() {
    const [ count, setCount ] = useState(1);
    
    function addOne() {
        if (count >= 5) {
            count = 5;
        } else {
        setCount(previousCount => previousCount + 1);
        }
    }

    function minusOne() {
        if (count <= 0) {
            count = 0;
        } else {
            setCount(previousCount => previousCount - 1);
        }
    }

    function resetOne() {
        setCount(count == 1);
    }

    return (
        <div>
            <p>Training Level: {count}/5</p>
            <button type="button" className="py-1 px-2 rounded-sm border" onClick={addOne}>+1</button>
            <button type="button" className="py-1 px-2 rounded-sm border" onClick={minusOne}>-1</button>
            <button type="button" className="py-1 px-2 rounded-sm border" onClick={resetOne}>Reset</button>
        </div>
    )
}
