import Greeting from "./Components/Greeting";
import PersonalBio from "./Components/PersonalBio";
import SimpleCounter from "./Components/SimpleCounter";
import HobbiesList from "./Components/HobbiesList";
import ProfileCard from "./Components/ProfileCard";
import TemperatureDisplay from "./Components/TemperatureDisplay";
import SimpleCalculator from "./Components/SimpleCalculator";
import UserAvatar from "./Components/UserAvatar";
import vtsimage from "./assets/vtsimage.jpg";
import WelcomeMessage from "./Components/WelcomeMessage";
import ClickCounter from "./Components/ClickCounter";
import ShowHideText from "./Components/ShowHideText";
import Timer from "./Components/Timer";
function App() {
  const myHobbies = ["Reading", "Drawing", "Coding"];

  return (
    <div>
      <Greeting name="Nithya" />

      <SimpleCounter />

      <PersonalBio
        name="Nithya"
        age={28}
        bio="I love coding React web apps!"
      />

      <HobbiesList hobbies={myHobbies} />

      <ProfileCard
        name="Nithya M"
        age={28}
        location="Krishnagiri, TamilNadu"
      />

      <TemperatureDisplay temperature={35} />  {/* Hot */}
      <TemperatureDisplay temperature={10} />  {/* Cold */}
      <TemperatureDisplay temperature={22} />  {/* Normal */}
      <SimpleCalculator num1={10} num2={20} />
      <SimpleCalculator num1={5} num2={7} />
      <UserAvatar
        url={vtsimage}
        alt="Vtsimage"
        caption="Vts Image"
      />
      <WelcomeMessage />
      <ClickCounter />
      <ShowHideText isVisible={true} />   {/* Shows the text */}
      <ShowHideText isVisible={false} />  {/* Hides the text */}
      <Timer />
    </div>
  );
}

export default App;
