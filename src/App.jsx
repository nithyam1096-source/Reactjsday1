import Greeting from "./Components/Greeting";
import PersonalBio from "./Components/PersonalBio";   // already existing

import SimpleCounter from "./Components/SimpleCounter";
import HobbiesList from "./Components/HobbiesList";
function App() {
    const myHobbies = ["Reading", "Cricket", "Drawing", "Coding"];
  return (
    <div>
      <Greeting name="Nithya" />
       <SimpleCounter />

      <PersonalBio
        name="John Doe"
        age={25}
        bio="I love coding React web apps!"
      />
      
       <HobbiesList hobbies={myHobbies} />
    </div>
  );
}

export default App;
