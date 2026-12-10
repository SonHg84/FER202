import logo from "./logo.svg";
import "./App.css";
import { useState } from "react";
import Hobby from "./components/checkBox";
import RadioList from "./components/radioBox";

function App() {
  const [agreed, setAgreed] = useState(false);
  const [gender, setGender] = useState('male');
  console.log(gender);
  return (
    <div className="App">
      <label>
        <input
          type="checkbox"
          checked={agreed}
          onChange={(e) => setAgreed(e.target.checked)}
        />
        Dong y nhan bang tin
      </label>
      <p>{agreed ? "ban da dong y nhan bang tin" : ""}</p>

      <label>
        <input
          type="radio"
          name="gender"
          value="male"
          checked={gender === 'male'}
          onChange={(e) => setGender(e.target.value)}
        />
        Nam
      </label>
      <label>
        <input
          type="radio"
          name="gender"
          value="female"
          checked={gender === 'female'}
          onChange={(e) => setGender(e.target.value)}
        />
        Nữ
      </label>

      <p>Gender: {gender==='male'?'Male':'Female'}</p>
      <Hobby />
      <RadioList />
    </div>
  );
}

export default App;
