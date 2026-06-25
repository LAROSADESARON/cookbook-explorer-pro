// Importamos defineStore para crear un store de Pinia
import { defineStore } from "pinia"

// Creamos un store llamado "planner"
// Este store controla la planificación semanal de recetas
export const usePlannerStore = defineStore("planner", {

  // -------------------------
  // ESTADO GLOBAL (state)
  // -------------------------
  // Representa los 7 días de la semana.
  // Cada día puede tener:
  // - null → sin receta
  // - objeto receta → receta asignada
  state: () => ({
    planner: {
      monday: null,
      tuesday: null,
      wednesday: null,
      thursday: null,
      friday: null,
      saturday: null,
      sunday: null
    }
  }),

  // -------------------------
  // GETTERS (computed global)
  // -------------------------
  // Los getters permiten obtener información derivada del estado.
  getters: {

    // -----------------------------------------
    // plannedDays
    // Devuelve cuántos días tienen receta asignada
    // Ejemplo: 4
    // -----------------------------------------
    plannedDays(state) {
      return Object.values(state.planner).filter(meal => meal !== null).length
    },

    // -----------------------------------------
    // emptyDays
    // Devuelve un array con los días que NO tienen receta
    // Ejemplo: ["monday", "friday", "sunday"]
    // -----------------------------------------
    emptyDays(state) {
      return Object.keys(state.planner).filter(day => state.planner[day] === null)
    }
  },

  // -------------------------
  // ACCIONES (actions)
  // -------------------------
  // Aquí va la lógica para modificar el planner.
  actions: {

    // -----------------------------------------
    // assignMeal(day, meal)
    // Asigna una receta a un día concreto.
    // Si ya había una receta → se reemplaza.
    // -----------------------------------------
    assignMeal(day, meal) {
      this.planner[day] = meal
      this.save() // Guardamos en localStorage
    },

    // -----------------------------------------
    // removeMeal(day)
    // Elimina la receta asignada a un día.
    // -----------------------------------------
    removeMeal(day) {
      this.planner[day] = null
      this.save()
    },

    // -----------------------------------------
    // clearPlanner()
    // Limpia toda la semana (todos los días = null)
    // -----------------------------------------
    clearPlanner() {
      Object.keys(this.planner).forEach(day => {
        this.planner[day] = null
      })
      this.save()
    },

    // -----------------------------------------
    // Persistencia en localStorage
    // -----------------------------------------
    save() {
      localStorage.setItem("weekly-planner", JSON.stringify(this.planner))
    },

    load() {
      const saved = localStorage.getItem("weekly-planner")
      if (saved) {
        this.planner = JSON.parse(saved)
      }
    }
  }
})