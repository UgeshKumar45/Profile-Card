import { Fragment } from "react";
import { LearnComponent } from "./components/LearnComponent";
import { Header } from "./components/Header";

import { FunctonSample } from "./components/FunctonSample";

import { MultiType } from "./components/MultiType";

import { OneSample } from "./components/OneSample";

import { ChildComponent } from "./components/ChildComponent";
import { Student } from "./components/Student";

import { ArraySample } from "./components/ArraySample";

function App() {
  const items = [
    { id: 1, name: "Item1" },
    { id: 2, name: "Item2" },
    { id: 3, name: "Item3" },
    { id: 4, name: "Item4" },
  ];

  const handleClick = () => {
    alert("button clicked!");
  };

  return (
    <>
      <div>UGESHKUMAR</div>
      <LearnComponent />
      <Header />
      <Student Name="UGESHKUMAR" Age={22} isMarried={false} />
      <Student Name="JANANI" Age={20} isMarried={false} />
      <Student Name="RAJA" Age={27} isMarried={true} />
      <Student Name="RAJA" />
      <ChildComponent>
        <p>hai am ugesh</p>
        <p>heyyyyyyyyy yugesh</p>
      </ChildComponent>
      <ArraySample items={items} />
      <OneSample color="red" />
      <MultiType value="hello" />
      <MultiType value={45} />
      <MultiType value={true} />
      <div>
        <h2>this is parent</h2>
        <FunctonSample handleClick={handleClick} />
      </div>
    </>
  );
}

export default App;
