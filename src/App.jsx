import Card from "./components/Card";

function App() {
  return (
    <div className="flex flex-col gap-6 items-center p-6 bg-gray-100 min-h-screen">
      <Card
        name="Laptop Gamer"
        description="Una laptop poderosa para gaming y trabajo."
        price="1200"
        image="https://picsum.photos/300/200?1"
      />
      <Card
        name="Auriculares Inalámbricos"
        description="Sonido de alta calidad sin cables."
        price="150"
        image="https://picsum.photos/300/200?2"
      />
      <Card
        name="Smartphone 5G"
        description="Conéctate a la nueva generación de redes."
        price="800"
        image="https://picsum.photos/300/200?3"
      />
    </div>
  );
}

export default App;
