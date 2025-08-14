import React, { useEffect, useState } from 'react'
import { api } from './services/api'
import RestaurantForm from './components/RestaurantForm'
import MenuItemForm from './components/MenuItemForm'

export default function App(){
  const [restaurants, setRestaurants] = useState([])
  const [filters, setFilters] = useState({ city:'', cuisine:'' })
  const [active, setActive] = useState(null)
  const [menu, setMenu] = useState([])

  const selectRestaurant = async (id) => {
    const r = restaurants.find(x => x.id === id) || active
    setActive(r)
    const m = await api.listMenu(id)
    setMenu(m)
  }

  const loadRestaurants = async () => {
    const rs = await api.listRestaurants({
      city: filters.city || undefined,
      cuisine: filters.cuisine || undefined
    })
    setRestaurants(rs)
    if (active) selectRestaurant(active.id)
  }

  useEffect(() => { loadRestaurants() }, [])
  useEffect(() => { loadRestaurants() }, [filters.city, filters.cuisine])

  return (
    <div className="container">
      <div className="header">
        <div className="brand">🍽️ Dummy Zomato</div>
        <div className="row">
          <input placeholder="Filter by city" value={filters.city} onChange={e => setFilters(f => ({...f, city: e.target.value}))} />
          <input placeholder="Filter by cuisine" value={filters.cuisine} onChange={e => setFilters(f => ({...f, cuisine: e.target.value}))} />
          <button onClick={() => setFilters({city:'', cuisine:''})}>Clear</button>
        </div>
      </div>

      <div className="section-title">Add Restaurant</div>
      <RestaurantForm onCreated={() => loadRestaurants()} />

      <div className="section-title">Restaurants</div>
      <div className="card-grid">
        {restaurants.map(r => (
          <div key={r.id} className="card">
            <img src={r.imageUrl || 'https://images.unsplash.com/photo-1528605248644-14dd04022da1'} alt={r.name} />
            <div className="p">
              <div className="row" style={{justifyContent:'space-between'}}>
                <div style={{fontWeight:700}}>{r.name}</div>
                <div className="badge">⭐ {r.rating}</div>
              </div>
              <div className="row" style={{justifyContent:'space-between', fontSize:12, opacity:.8}}>
                <div>{r.city}</div>
                <div>{r.cuisine}</div>
              </div>
              <div className="row" style={{marginTop:10}}>
                <button className="primary" onClick={() => selectRestaurant(r.id)}>View Menu</button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {active && (
        <>
          <div className="section-title">Menu • {active.name}</div>
          <div className="card-grid">
            {menu.map(m => (
              <div key={m.id} className="card">
                <img src={m.imageUrl || 'https://images.unsplash.com/photo-1546069901-eacef0df6022'} alt={m.name} />
                <div className="p">
                  <div className="row" style={{justifyContent:'space-between'}}>
                    <div style={{fontWeight:700}}>{m.name}</div>
                    <div className="badge">₹ {m.price}</div>
                  </div>
                  <div style={{opacity:.8, fontSize:12}}>{m.veg ? 'Veg' : 'Non-Veg'}</div>
                  <div style={{opacity:.8, fontSize:12, marginTop:6}}>{m.description}</div>
                </div>
              </div>
            ))}
          </div>

          <div className="section-title">Add Menu Item</div>
          <MenuItemForm restaurantId={active.id} onCreated={() => selectRestaurant(active.id)} />
        </>
      )}

      <div className="footer">Frontend :80 • Backend :8080 • DB :5432</div>
    </div>
  )
}
