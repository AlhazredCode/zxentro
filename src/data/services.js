// Importamos el archivo JSON directamente. Next.js lo manejará eficientemente.
import data from './services.json';

/**
 * Obtiene todas las categorías de servicios.
 * @returns {Array} Un array de objetos de categoría.
 */
export function getAllCategories() {
  // Aquí podríamos agregar lógica de ordenamiento si fuera necesario
  return data.categories;
}

/**
 * Obtiene una categoría específica por su ID (slug).
 * @param {string} id - El ID/slug de la categoría a buscar.
 * @returns {Object|null} El objeto de la categoría o null si no se encuentra.
 */
export function getCategoryById(id) {
  return data.categories.find(cat => cat.id === id) || null;
}