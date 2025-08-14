import React, { useState } from 'react'
import { api } from '../services/api'

export default function MenuItemForm({ restaurantId, onCreated }){
  const [form, setForm] = useState({ name:'', description:'', price:199, veg:true, imageUrl:'' })
  const onChange = e => {
    const { name, value, type } = e.target
    setForm(f => ({ ...f, [name]: type === 'checkbox' ? e.target.checked : value }))
  }
  const submit = async e => {
    e.preventDefault()
    const payload = { ...form, restaurantId, price: Number(form.price) }
    const created = await api.createMenuItem(payload)
    onCreated?.(created)
    setForm({ name:'', description:'', price:199, veg:true, imageUrl:'' })
  }
  return (
    <form className="form" onSubmit={submit}>
      <div>
        <label>Dish Name</label>
        <input name="name" value={form.name} onChange={onChange} placeholder="Item Name" required />
      </div>
      <div>
        <label>Price</label>
        <input name="price" type="number" step="1" min="0" value={form.price} onChange={onChange} required />
      </div>
      <div>
        <label>Veg?</label>
        <select name="veg" value={String(form.veg)} onChange={e => setForm(f => ({...f, veg: e.target.value === 'true'}))}>
          <option value="true">Veg</option>
          <option value="false">Non-Veg</option>
        </select>
      </div>
      <div>
        <label>Image URL</label>
        <input name="imageUrl" value={form.imageUrl} onChange={onChange} placeholder="https://..." />
      </div>
      <div style={{gridColumn:'1 / -1'}}>
        <label>Description</label>
        <textarea name="description" rows="2" value={form.description} onChange={onChange} placeholder="Short description" />
      </div>
      <div style={{display:'flex',alignItems:'end'}}>
        <button className="primary" type="submit">Add Menu Item</button>
      </div>
    </form>
  )
}
