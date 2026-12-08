import { useState, useEffect } from 'react'
import { Trash2, Plus, Download, ShoppingCart, CheckCircle2 } from 'lucide-react'

export default function ShoppingList({ onNavigate }) {
  const [items, setItems] = useState(() => {
    const savedItems = localStorage.getItem('shoppingItems')
    return savedItems ? JSON.parse(savedItems) : []
  })
  const [newItem, setNewItem] = useState('')
  const [category, setCategory] = useState('produce')

  const categories = [
    { id: 'produce', name: 'Produce', badge: 'bg-[#ECFDF5] text-[#128C54] border-[#16A765]/25' },
    { id: 'dairy', name: 'Dairy', badge: 'bg-sky-50 text-sky-700 border-sky-200' },
    { id: 'meat', name: 'Meat & Seafood', badge: 'bg-rose-50 text-rose-700 border-rose-200' },
    { id: 'grains', name: 'Grains & Bread', badge: 'bg-[#FFF4EB] text-[#EA7510] border-[#FF8A24]/25' },
    { id: 'pantry', name: 'Pantry', badge: 'bg-amber-50 text-amber-700 border-amber-200' },
    { id: 'frozen', name: 'Frozen', badge: 'bg-indigo-50 text-indigo-700 border-indigo-200' },
    { id: 'other', name: 'Other', badge: 'bg-slate-100 text-slate-700 border-slate-200' }
  ]

  useEffect(() => {
    localStorage.setItem('shoppingItems', JSON.stringify(items))
  }, [items])

  const addItem = (e) => {
    e.preventDefault()
    if (newItem.trim()) {
      setItems([
        ...items,
        {
          id: Date.now(),
          name: newItem.trim(),
          category,
          completed: false
        }
      ])
      setNewItem('')
    }
  }

  const toggleItem = (id) => {
    setItems(
      items.map((item) =>
        item.id === id ? { ...item, completed: !item.completed } : item
      )
    )
  }

  const deleteItem = (id) => {
    setItems(items.filter((item) => item.id !== id))
  }

  const downloadList = () => {
    const grouped = categories.reduce((acc, cat) => {
      const catItems = items.filter((item) => item.category === cat.id)
      if (catItems.length > 0) {
        acc[cat.name] = catItems
          .map((item) => `${item.completed ? '✓' : '○'} ${item.name}`)
          .join('\n')
      }
      return acc
    }, {})

    let content = 'FITFUEL SHOPPING LIST\n' + '='.repeat(50) + '\n\n'
    Object.entries(grouped).forEach(([cat, list]) => {
      content += `${cat}\n` + '-'.repeat(40) + '\n' + list + '\n\n'
    })

    const element = document.createElement('a')
    element.setAttribute('href', 'data:text/plain;charset=utf-8,' + encodeURIComponent(content))
    element.setAttribute('download', 'shopping-list.txt')
    element.style.display = 'none'
    document.body.appendChild(element)
    element.click()
    document.body.removeChild(element)
  }

  const checkedCount = items.filter((i) => i.completed).length
  const progressPct = items.length > 0 ? Math.round((checkedCount / items.length) * 100) : 0

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-10">
      <div className="text-center space-y-3 max-w-2xl mx-auto">
        <span className="badge-success">Category-Organized Grocery Tracker</span>
        <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-slate-900 font-display">
          Smart <span className="text-gradient-primary">Shopping List</span>
        </h1>
        <p className="text-slate-600 text-sm sm:text-base">
          Keep track of your healthy groceries by category, sync automatically with AI meal plans, and export anytime.
        </p>
      </div>

      <div className="grid lg:grid-cols-12 gap-8 items-start">
        {/* Add Items Panel (4 cols) */}
        <div className="lg:col-span-4 card space-y-6">
          <div className="flex items-center gap-2.5">
            <div className="w-10 h-10 rounded-xl bg-[#ECFDF5] text-[#16A765] flex items-center justify-center">
              <ShoppingCart size={20} />
            </div>
            <div>
              <h2 className="text-lg font-bold text-slate-900 font-display">Add Grocery Item</h2>
              <p className="text-xs text-slate-500">Saved automatically in browser</p>
            </div>
          </div>

          <form onSubmit={addItem} className="space-y-4">
            <div>
              <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2">
                Item Name
              </label>
              <input
                type="text"
                value={newItem}
                onChange={(e) => setNewItem(e.target.value)}
                placeholder="e.g., Organic Spinach, Paneer, Oats"
                className="input-field text-sm"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2">
                Category
              </label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="input-field text-sm cursor-pointer font-medium"
              >
                {categories.map((cat) => (
                  <option key={cat.id} value={cat.id}>
                    {cat.name}
                  </option>
                ))}
              </select>
            </div>

            <button type="submit" className="btn-orange w-full py-3.5 text-sm">
              <Plus size={18} />
              Add Item
            </button>
          </form>

          {/* Progress Stats */}
          <div className="bg-[#F7F9FB] p-4 rounded-2xl border border-slate-200 space-y-3">
            <div className="grid grid-cols-2 gap-3 text-center">
              <div className="bg-white p-3 rounded-xl border border-slate-200">
                <p className="text-[10px] text-slate-500 font-bold uppercase tracking-wider">Total Items</p>
                <p className="text-2xl font-extrabold text-slate-900 mt-0.5 font-display">{items.length}</p>
              </div>
              <div className="bg-[#ECFDF5] p-3 rounded-xl border border-[#16A765]/25">
                <p className="text-[10px] text-[#128C54] font-bold uppercase tracking-wider">Checked</p>
                <p className="text-2xl font-extrabold text-[#16A765] mt-0.5 font-display">{checkedCount}</p>
              </div>
            </div>
            <div className="space-y-1">
              <div className="flex justify-between text-[11px] font-semibold text-slate-600">
                <span>Completion</span>
                <span className="text-[#16A765]">{progressPct}%</span>
              </div>
              <div className="w-full h-2 bg-slate-200 rounded-full overflow-hidden">
                <div
                  className="h-full bg-[#16A765] rounded-full transition-all duration-300"
                  style={{ width: `${progressPct}%` }}
                />
              </div>
            </div>
          </div>

          {items.length > 0 && (
            <button
              type="button"
              onClick={downloadList}
              className="btn-secondary w-full py-3 text-sm"
            >
              <Download size={17} />
              Download List (.txt)
            </button>
          )}
        </div>

        {/* Categorized List Panel (8 cols) */}
        <div className="lg:col-span-8">
          {items.length === 0 ? (
            <div className="card text-center py-20 border-dashed border-2 border-slate-200 bg-white flex flex-col items-center justify-center space-y-3">
              <div className="w-14 h-14 rounded-2xl bg-[#ECFDF5] text-[#16A765] flex items-center justify-center">
                <ShoppingCart size={26} />
              </div>
              <p className="text-slate-800 font-bold text-base font-display">
                Your shopping list is empty
              </p>
              <p className="text-xs text-slate-500 max-w-sm">
                Add items manually on the left or generate an AI Meal Plan to auto-populate ingredients.
              </p>
              {onNavigate && (
                <button
                  type="button"
                  onClick={() => onNavigate('mealplan')}
                  className="btn-primary py-2.5 px-5 text-xs mt-2"
                >
                  Go to AI Meal Planner
                </button>
              )}
            </div>
          ) : (
            <div className="space-y-5">
              {categories.map((cat) => {
                const categoryItems = items.filter((item) => item.category === cat.id)
                if (categoryItems.length === 0) return null

                return (
                  <div key={cat.id} className="card space-y-3.5">
                    <div className="flex items-center justify-between">
                      <span className={`px-3 py-1 rounded-full text-xs font-bold border ${cat.badge}`}>
                        {cat.name}
                      </span>
                      <span className="text-xs text-slate-500 font-semibold">
                        {categoryItems.length} item{categoryItems.length > 1 ? 's' : ''}
                      </span>
                    </div>

                    <div className="space-y-2">
                      {categoryItems.map((item) => (
                        <div
                          key={item.id}
                          className={`p-3.5 rounded-xl border flex items-center justify-between gap-3 transition-all ${
                            item.completed
                              ? 'bg-[#ECFDF5]/60 border-[#16A765]/25'
                              : 'bg-[#F7F9FB] border-slate-200 hover:bg-white'
                          }`}
                        >
                          <label className="flex items-center gap-3 cursor-pointer flex-1 select-none">
                            <input
                              type="checkbox"
                              checked={item.completed}
                              onChange={() => toggleItem(item.id)}
                              className="w-4 h-4 cursor-pointer rounded border-slate-300 text-[#16A765] focus:ring-[#16A765] accent-[#16A765]"
                            />
                            <span
                              className={`text-sm font-medium flex items-center gap-1.5 ${
                                item.completed ? 'line-through text-slate-400' : 'text-slate-800'
                              }`}
                            >
                              {item.completed && <CheckCircle2 size={14} className="text-[#16A765]" />}
                              {item.name}
                            </span>
                          </label>

                          <button
                            type="button"
                            aria-label={`Remove ${item.name}`}
                            onClick={() => deleteItem(item.id)}
                            className="p-1.5 rounded-lg text-slate-400 hover:text-rose-600 hover:bg-rose-50 transition-colors cursor-pointer"
                          >
                            <Trash2 size={16} />
                          </button>
                        </div>
                      ))}
                    </div>
                  </div>
                )
              })}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
