import { useState } from "react";

function Card({ name, description, price, image }) {
  const [liked, setLiked] = useState(false);

  return (
    <div className="bg-white rounded-2xl shadow-md p-4 w-72 text-center hover:shadow-lg transition">
      {/* Imagen */}
      <img 
        src={image} 
        alt={name} 
        className="w-full h-44 object-cover rounded-lg"
      />

      {/* Nombre del producto */}
      <h2 className="mt-3 text-lg font-semibold">{name}</h2>

      {/* Descripción */}
      <p className="text-gray-600 text-sm mt-1">{description}</p>

      {/* Precio */}
      <p className="text-blue-600 font-bold mt-2">${price}</p>

      {/* Botón con estado */}
      <button
        onClick={() => setLiked(!liked)}
        className={`mt-4 px-4 py-2 rounded-lg text-white font-medium transition 
          ${liked ? "bg-red-500 hover:bg-red-600" : "bg-green-500 hover:bg-green-600"}`}
      >
        {liked ? "❤️ Me gusta" : "🤍 Dar like"}
      </button>
    </div>
  );
}

export default Card;
