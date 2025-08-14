import React, { useState } from 'react'
import { api } from '../services/api'

export default function RestaurantForm({ onCreated }){
  const [form, setForm] = useState({ name:'', city:'Pune', cuisine:'Indian', imageUrl:'', rating:4.0 })
  const onChange = e => setForm(f => ({ ...f, [e.target.name]: e.target.value }))
  const submit = async e => {
    e.preventDefault()
    const payload = { ...form, rating: Number(form.rating) }
    const created = await api.createRestaurant(payload)
    onCreated?.(created)
    setForm({ name:'', city:'Pune', cuisine:'Indian', imageUrl:'', rating:4.0 })
  }
  return (
    <form className="form" onSubmit={submit}>
      <div>
        <label>Name</label>
        <input name="name" value={form.name} onChange={onChange} placeholder="Restaurant Name" required />
      </div>
      <div>
        <label>City</label>
        <input name="city" value={form.city} onChange={onChange} placeholder="City" required />
      </div>
      <div>
        <label>Cuisine</label>
        <input name="cuisine" value={form.cuisine} onChange={onChange} placeholder="Cuisine" required />
      </div>
      <div>
        <label>Image URL</label>
        <input name="imageUrl" value={form.imageUrl} onChange={onChange} placeholder="https://..." />
      </div>
      <div>
        <label>Rating</label>
        <input name="rating" type="number" step="0.1" min="1" max="5" value={form.rating} onChange={onChange} />
      </div>
      <div style={{display:'flex',alignItems:'end'}}>
        <button className="primary" type="submit">Add Restaurant</button>
      </div>
    </form>
  )
}
