import { useState } from 'react'

import './App.css'
import { Button } from 'antd'

const minLimit = -1000;
const maxLimit = 1000;
const minStep = 1;
const maxStep = 100;
const minDelay = 1;
const maxDelay = 3;

function App() {
  const [count, setCount] = useState(0)
  const [inputval, setInputVal] = useState(1);
  const [incrementvalue, setIncrementValue] = useState(1);
  const [lowerLimt, setLowerLimit] = useState(minLimit);
  const [upperLimt, setupperLimit] = useState(maxLimit);
  const [timerIds, setTimerIds] = useState({ decrement: null, increment: null });

  function stepBy(stepValue) {
    const newValue = count + stepValue;
    if (newValue >= lowerLimt && newValue <= upperLimt) 
    {
      setCount(newValue);
    }
  }

  function resetBtn() {
    if (timerIds.decrement) 
    { 
      clearTimeout(timerIds.decrement);
    }
    if (timerIds.increment)
    {
        clearTimeout(timerIds.increment);
    }   
    setTimerIds({ decrement: null, increment: null });
    setCount(0);
  }

  function asyncminus() {
    const stepValue = incrementvalue;
    const timerId = setTimeout(() => {
      stepBy(-stepValue);
      setTimerIds(state => ({ ...state, decrement: null }));
    }, inputval * 1000);
    setTimerIds(state => ({ ...state, decrement: timerId }));
  }

  function asyncPlus() {
    const stepValue = incrementvalue;
    const timerId = setTimeout(() => {
      stepBy(stepValue);
      setTimerIds(state => ({ ...state, increment: null }));
    }, inputval * 1000);
    setTimerIds(state => ({ ...state, increment: timerId }));
  }

  function handleStepChange(e) {
    const value = e.target.valueAsNumber;
    if (Number.isNaN(value)) {
      setIncrementValue(minStep);
    } else if (value > maxStep) {
      setIncrementValue(maxStep);
    } else if (value < minStep) {
      setIncrementValue(minStep);
    } else {
      setIncrementValue(value);
    }
  }

  function lowerLimitHandler(e) {
    const value = e.target.valueAsNumber;
    if (Number.isNaN(value)) {
      setLowerLimit(minLimit);
    } else if (value > upperLimt) {
      setLowerLimit(upperLimt);
    } else if (value < minLimit) {
      setLowerLimit(minLimit);
    } else if (value > count) {
      setLowerLimit(count);
    } else {
      setLowerLimit(value);
    }
  }

  function upperLimitHandler(e) {
    const value = e.target.valueAsNumber;
    if (Number.isNaN(value)) {
      setupperLimit(maxLimit);
    } else if (value < lowerLimt) {
      setupperLimit(lowerLimt);
    } else if (value > maxLimit) {
      setupperLimit(maxLimit);
    } else if (value < count) {
      setLowerLimit(count);
    } else {
      setupperLimit(value);
    }
  }

  return (
    <>
  {/* <style>{`input[type=number]{-moz-appearance:textfield} input[type=number]::-webkit-inner-spin-button,input[type=number]::-webkit-outer-spin-button{-webkit-appearance:none;margin:0}`}</style> */}

      <div>
        <h2 className='m-4 bg-gray-400 p-4 shodow bg-white-300 flex justify-center'>Advance counter</h2>

        <div className='mt-8 flex flex-col justify-center items-center'>

          <div>{count}</div>
          <div className='m-4 flex gap-4'>
            <Button onClick={() => stepBy(-incrementvalue)} type="danger">-</Button>
            <Button onClick={() => stepBy(incrementvalue)} type="primary">+</Button>
          </div>

          <div className='m-4 flex gap-4'>
            <Button onClick={asyncminus} type="danger" disabled={!!timerIds.decrement}>async-</Button>
            <Button onClick={asyncPlus} type="primary" disabled={!!timerIds.increment}>async+</Button>
          </div>

          <div className='flex m-0'>
            <span className='p-4'>delay</span>
            <input
              type='range'
              min={minDelay}
              max={maxDelay}
              value={inputval}
              className='p-0'
              onChange={(e) => setInputVal(e.target.valueAsNumber)}
            />
            <span className='p-4'>{inputval}sec</span>
          </div>

          <div className='m-4 flex gap-4'>
            <span className='p-2'>Increment/decrement</span>
            <input
              type='number'
              min={minStep}
              max={maxStep}
              value={incrementvalue}
              className='border-2 border-black w-20 h-10'
              onChange={handleStepChange}
            />
          </div>

          <div>
            <span>Lower Limit </span>
            <input
              className='border border-black w-20 p-1'
              type='number'
              value={lowerLimt}
              onChange={lowerLimitHandler}
            />
          </div>

          <div>
            <span>Upper Limit </span>
            <input
              className='border border-black w-20 p-1'
              type='number'
              value={upperLimt}
              onChange={upperLimitHandler}
            />
          </div>

          <div>
            <Button onClick={resetBtn} className='mt-4' type="primary">Reset</Button>
          </div>

        </div>
      </div>
    </>
  )
}

export default App
