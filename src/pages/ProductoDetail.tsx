import { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import { productosApi } from "../api/productos";
import { resenasApi } from "../api/resenas";
import Card from "../components/Card";
import Loading from "../components/Loading";
import { FiArrowLeft, FiStar } from "react-icons/fi";
import type { Producto, Resena } from "../types";

export default function ProductoDetail() {
  const { id } = useParams<{ id: string }>();
  const [producto, setProducto] = useState<Producto | null>(null);
  const [resenas, setResenas] = useState<Resena[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (id) {
      loadProducto();
      loadResenas();
    }
  }, [id]);

  const loadProducto = async () => {
    try {
      setLoading(true);
      const data = await productosApi.getById(Number(id));
      setProducto(data);
    } catch (error) {
      console.error("Error loading producto:", error);
    } finally {
      setLoading(false);
    }
  };

  const loadResenas = async () => {
    try {
      const data = await resenasApi.getByProducto(Number(id));
      setResenas(data);
    } catch (error) {
      console.error("Error loading resenas:", error);
    }
  };

  const renderStars = (calificacion: number) => {
    return Array.from({ length: 5 }, (_, i) => (
      <FiStar
        key={i}
        className={
          i < calificacion ? "text-yellow-400 fill-current" : "text-gray-300"
        }
      />
    ));
  };

  const promedioCalificacion =
    resenas.length > 0
      ? resenas.reduce((sum, r) => sum + r.calificacion, 0) / resenas.length
      : 0;

  if (loading) {
    return <Loading />;
  }

  if (!producto) {
    return (
      <div className="container mx-auto px-4 py-8">
        <p className="text-center text-gray-600">Producto no encontrado</p>
      </div>
    );
  }

  // ... (imports y lógica anterior igual)

  if (!producto) return <div>No encontrado</div>;

  return (
    <div className="container mx-auto px-4 py-8">
      <Link
        to="/productos"
        className="inline-flex items-center text-orange-600 hover:text-orange-700 mb-6 font-medium"
      >
        <FiArrowLeft className="mr-2" />
        Volver al catálogo
      </Link>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
        {/* COLUMNA IZQUIERDA: IMAGEN */}
        <div className="rounded-2xl overflow-hidden shadow-lg bg-white">
          {producto.imageUrl ? (
            <img
              src={producto.imageUrl}
              alt={producto.nombre}
              className="w-full h-96 object-cover"
            />
          ) : (
            <div className="w-full h-96 bg-gray-100 flex items-center justify-center text-gray-400">
              <span>Sin imagen disponible</span>
            </div>
          )}
        </div>

        {/* COLUMNA DERECHA: INFO */}
        <div className="space-y-6">
          <Card>
            <h1 className="text-4xl font-black text-gray-800 mb-2">
              {producto.nombre}
            </h1>
            <p className="text-3xl font-bold text-orange-600 mb-6">
              S/ {producto.precio.toFixed(2)}
            </p>

            <div className="prose max-w-none text-gray-600 mb-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-2">
                Descripción
              </h3>
              <p>{producto.descripcion}</p>
            </div>

            {resenas.length > 0 && (
              <div className="flex items-center p-4 bg-orange-50 rounded-lg border border-orange-100">
                <div className="flex text-yellow-400 text-xl mr-2">
                  {renderStars(Math.round(promedioCalificacion))}
                </div>
                <span className="font-bold text-orange-800 text-lg">
                  {promedioCalificacion.toFixed(1)}
                </span>
                <span className="text-orange-600/70 ml-2 text-sm">
                  ({resenas.length} opiniones)
                </span>
              </div>
            )}
          </Card>

          <Card>
            <h2 className="text-2xl font-bold text-gray-800 mb-4">
              Opiniones de estudiantes
            </h2>
            {/* ... (resto del código de reseñas igual) ... */}
            {resenas.length === 0 ? (
              <p className="text-gray-600 italic">
                Sé el primero en opinar sobre este plato.
              </p>
            ) : (
              <div className="space-y-4">
                {resenas.map((resena) => (
                  <div
                    key={resena.id}
                    className="border-b border-gray-100 pb-4 last:border-0"
                  >
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex text-yellow-400 text-sm">
                        {renderStars(resena.calificacion)}
                      </div>
                      <span className="text-xs text-gray-400">
                        {resena.fechaCreacion
                          ? new Date(resena.fechaCreacion).toLocaleDateString()
                          : "Reciente"}
                      </span>
                    </div>
                    <p className="text-gray-700">{resena.comentario}</p>
                  </div>
                ))}
              </div>
            )}
          </Card>
        </div>
      </div>
    </div>
  );
}
