import { useState } from 'react';
import './App.css';

const COLORS = ['pink', 'green', 'blue', 'yellow', 'purple'];



function App() {
  const [backgroundColor, setBackgroundColor] = useState(COLORS[0]);
  const [bgChange, setBgChange] = useState(0)
  const [query, setQuery] = useState('')
  const[query1, setQuery1] =useState('')

  const onButtonClick = (color) => () => {
    setBackgroundColor(color);
    onBgChange()
  };

  function onBgChange() {
    setBgChange(() => bgChange + 1)
  } 

  function handleText (e) {
    setQuery(e.target.value);
  }

  function handleText1 (e) {
    setQuery1(e.target.value);
  }

  return (
    <div
      className="App"
      style={{
        backgroundColor,
      }}
    >
      
      <div>Color change: { bgChange}</div>

      {COLORS.map((color) => (
        <button
          type="button"
          key={color}
          onClick={onButtonClick(color)}
          className={backgroundColor === color ? 'selected' : ''}
        >
          {color}
        </button>
      ))}

       <FirstName
        value={query}
        onChange={handleText} />
      <LastName
        value={query1}
        onChange={handleText1} />
      <h1>{query} {query1 }</h1>
    </div>
  );
}


function FirstName({value, onChange}) {

  return (
    <>
     <label>
      First Name:
      <input
        value={value}
        onChange={onChange}
      />      
    </label>
    </>
   

  )
}

function LastName({value, onChange}) {

  return (
    <>
     <label>
      Last Name:
      <input
        value={value}
        onChange={onChange}
      />      
    </label>
    </>
   

  )
}




export default App;
