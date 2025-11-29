import { Link } from "react-router-dom";
import type { Producto } from "../types";
import { FiShoppingCart, FiEdit, FiTrash2, FiImage } from "react-icons/fi";
import { useAuth } from "../context/AuthContext";

interface ProductoCardProps {
  producto: Producto;
  onDelete?: (id: number) => void;
  onEdit?: (producto: Producto) => void;
}

export default function ProductoCard({
  producto,
  onDelete,
  onEdit,
}: ProductoCardProps) {
  const { isAuthenticated } = useAuth();
  const canEdit = isAuthenticated; // O ajusta según rol si prefieres

  return (
    <div className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-xl transition-all duration-300 border border-gray-100">
      {/* --- ZONA DE IMAGEN --- */}
      <div className="relative h-48 w-full bg-gray-200 overflow-hidden">
        {producto.imageUrl ? (
          <img
            src={producto.imageUrl}
            alt={producto.nombre}
            className="w-full h-full object-cover transition-transform duration-500 hover:scale-110"
            onError={(e) => {
              // Fallback si la imagen falla
              (e.target as HTMLImageElement).src =
                "https://placehold.co/600x400?text=Sin+Imagen";
            }}
          />
        ) : (
          <div className="flex items-center justify-center h-full text-gray-400">
            <FiImage className="text-4xl" />
          </div>
        )}

        {/* Badge de Precio Flotante */}
        <div className="absolute top-3 right-3 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full shadow-sm">
          <span className="text-lg font-bold text-orange-600">
            S/ {producto.precio.toFixed(2)}
          </span>
        </div>
      </div>

      <div className="p-5">
        <h3 className="text-xl font-bold text-gray-800 mb-2 line-clamp-1">
          {producto.nombre}
        </h3>
        <p className="text-gray-600 mb-4 line-clamp-2 text-sm h-10">
          {producto.descripcion}
        </p>

        <div className="flex items-center justify-between mt-4 pt-4 border-t border-gray-100">
          <div className="flex space-x-1">
            {/* Botones de acción */}
            {canEdit && onEdit && (
              <button
                onClick={() => onEdit(producto)}
                className="p-2 text-blue-600 hover:bg-blue-50 rounded-full transition"
              >
                <FiEdit />
              </button>
            )}
            {canEdit && onDelete && (
              <button
                onClick={() => onDelete(producto.id)}
                className="p-2 text-red-600 hover:bg-red-50 rounded-full transition"
              >
                <FiTrash2 />
              </button>
            )}
          </div>

          <Link
            to={`/productos/${producto.id}`}
            className="btn btn-sm btn-primary text-white gap-2 rounded-full px-4"
          >
            <FiShoppingCart /> Ver
          </Link>
        </div>
      </div>
    </div>
  );
}
