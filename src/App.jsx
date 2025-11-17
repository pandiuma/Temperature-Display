import TemperatureDisplay from "./components/TemperatureDisplay";function App() {
  return (
    <div>
      <TemperatureDisplay temp={32} />   {/* Hot */}
      <TemperatureDisplay temp={10} />   {/* Cold */}
      <TemperatureDisplay temp={22} />   {/* Normal */}
    </div>
  );
}

export default App;