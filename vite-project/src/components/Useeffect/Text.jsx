import React, { useEffect, useEffectEvent, useLayoutEffect, useState } from 'react'

export default function Text() {

  const [counter, setcounter] = useState(0)
  const increment = () => {
    setcounter(counter + 1)
  }

  const GoodMorning = () => {
    console.log("good morning ")
  }

  useEffect(() => {
    GoodMorning();
  }, []);

  return (
    <div>
      <button onClick={increment}> ADD {counter}   </button>
    </div>
  )
}
