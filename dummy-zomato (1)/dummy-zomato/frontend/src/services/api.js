import axios from 'axios'
const base = `${window.location.protocol}//${window.location.hostname}:8080/api`
export const api = {
  listRestaurants: async (filters={}) => {
    const params = new URLSearchParams(filters).toString()
    const { data } = await axios.get(`${base}/restaurants${params ? '?' + params : ''}`)
    return data
  },
  createRestaurant: async (payload) => {
    const { data } = await axios.post(`${base}/restaurants`, payload)
    return data
  },
  listMenu: async (restaurantId) => {
    const { data } = await axios.get(`${base}/menu/${restaurantId}`)
    return data
  },
  createMenuItem: async (payload) => {
    const { data } = await axios.post(`${base}/menu`, payload)
    return data
  }
}
