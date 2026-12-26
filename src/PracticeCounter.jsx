import React from 'react'
import { useState } from 'react';

export default function PracticeCounter() {
    const [ count, setCount ] = useState(1);
    
    function addOne() {
        setCount(prev => Math.min(prev + 1, 5));
    }

    function minusOne() {
        setCount(prev => Math.max(prev - 1, 0));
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
