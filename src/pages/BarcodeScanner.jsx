import { useState, useEffect, useRef } from 'react'
import { Html5QrcodeScanner } from 'html5-qrcode'
import axios from 'axios'
import {
  Camera,
  Keyboard,
  AlertCircle,
  ScanBarcode,
  Search,
  Sparkles,
  CheckCircle2,
  StopCircle
} from 'lucide-react'
import ProductCard from '../components/ProductCard'
import { saveRecentScan } from '../utils/nutritionStore'

export default function BarcodeScanner({ onNavigate }) {
  const [scannedProduct, setScannedProduct] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)
  const [manualBarcode, setManualBarcode] = useState('')
  const [scannerActive, setScannerActive] = useState(false)
  const scannerRef = useRef(null)

  const handleBarcodeLookup = async (barcode) => {
    setLoading(true)
    setError(null)

    try {
      const API_URL = import.meta.env.VITE_API_URL || ''
      const response = await axios.post(`${API_URL}/api/barcode/lookup`, { barcode })
      const productData = response.data.data
      setScannedProduct(productData)
      saveRecentScan(productData)
    } catch (err) {
      setError(err.response?.data?.error || 'Failed to lookup product.')
      setScannedProduct(null)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    if (!scannerActive) return

    const scanner = new Html5QrcodeScanner(
      'qr-reader',
      { fps: 10, qrbox: { width: 250, height: 250 } },
      false
    )
    scannerRef.current = scanner

    scanner.render(
      (result) => {
        setScannerActive(false)
        scanner.clear().catch(() => {})
        handleBarcodeLookup(result)
      },
      () => {
        // Ignore transient frame decode errors
      }
    )

    return () => {
      if (scannerRef.current) {
        scannerRef.current.clear().catch(() => {})
        scannerRef.current = null
      }
    }
  }, [scannerActive])

  const startScanner = () => {
    setError(null)
    setScannerActive(true)
  }

  const stopScanner = () => {
    if (scannerRef.current) {
      scannerRef.current.clear().catch(() => {})
      scannerRef.current = null
    }
    setScannerActive(false)
  }

  const handleManualSubmit = (e) => {
    e.preventDefault()
    if (manualBarcode.trim()) {
      handleBarcodeLookup(manualBarcode.trim())
      setManualBarcode('')
    }
  }

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-10">
      {/* Header */}
      <div className="text-center space-y-3 max-w-2xl mx-auto">
        <span className="badge-success">Open Food Facts Live Lookup</span>
        <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-slate-900 font-display">
          Smart Food <span className="text-gradient-primary">Barcode Scanner</span>
        </h1>
        <p className="text-slate-600 text-sm sm:text-base">
          Scan with your camera or type a product barcode to reveal health scores, macro breakdowns, Nutri-Score grades, and allergen alerts.
        </p>
      </div>

      {/* Scanner & Manual Entry Grid */}
      <div className="grid md:grid-cols-2 gap-8">
        {/* Camera Scan Card with Green Viewfinder */}
        <div className="card space-y-5">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-bold text-slate-900 flex items-center gap-2.5 font-display">
              <div className="w-10 h-10 rounded-xl bg-[#ECFDF5] text-[#16A765] flex items-center justify-center">
                <Camera size={20} />
              </div>
              Camera Scanner
            </h2>
            <span
              className={`text-xs font-bold px-3 py-1 rounded-full flex items-center gap-1.5 ${
                scannerActive
                  ? 'bg-[#ECFDF5] text-[#16A765] border border-[#16A765]/30'
                  : 'bg-slate-100 text-slate-500'
              }`}
            >
              <span
                className={`w-2 h-2 rounded-full ${
                  scannerActive ? 'bg-[#16A765] animate-ping' : 'bg-slate-400'
                }`}
              />
              {scannerActive ? 'Scanning Active' : 'Camera Ready'}
            </span>
          </div>

          {!scannerActive ? (
            <div className="space-y-4">
              {/* Green Stylized Camera Frame */}
              <div className="relative h-64 rounded-2xl bg-gradient-to-br from-[#ECFDF5] via-[#F7F9FB] to-[#E8F8F0] border-2 border-dashed border-[#16A765]/40 flex flex-col items-center justify-center p-6 text-center overflow-hidden">
                {/* Green Corner Brackets */}
                <span className="absolute top-4 left-4 w-7 h-7 border-t-4 border-l-4 border-[#16A765] rounded-tl-lg" />
                <span className="absolute top-4 right-4 w-7 h-7 border-t-4 border-r-4 border-[#16A765] rounded-tr-lg" />
                <span className="absolute bottom-4 left-4 w-7 h-7 border-b-4 border-l-4 border-[#16A765] rounded-bl-lg" />
                <span className="absolute bottom-4 right-4 w-7 h-7 border-b-4 border-r-4 border-[#16A765] rounded-br-lg" />

                <div className="w-16 h-16 rounded-2xl bg-white shadow-card flex items-center justify-center text-[#16A765] mb-3">
                  <ScanBarcode size={34} />
                </div>
                <p className="text-sm font-bold text-slate-800">Position barcode inside the green frame</p>
                <p className="text-xs text-slate-500 mt-1 max-w-xs">
                  Supports EAN-13, UPC-A, EAN-8, and standard packaged food barcodes
                </p>
              </div>

              <button type="button" onClick={startScanner} className="btn-primary w-full py-3.5 text-sm">
                <Camera size={18} />
                Start Camera Scan
              </button>
            </div>
          ) : (
            <div className="space-y-4">
              <div className="relative rounded-2xl overflow-hidden border-2 border-[#16A765] bg-slate-900 shadow-green-glow">
                {/* Green Corner Frame Overlay */}
                <span className="pointer-events-none absolute top-3 left-3 z-20 w-6 h-6 border-t-4 border-l-4 border-[#16A765] rounded-tl" />
                <span className="pointer-events-none absolute top-3 right-3 z-20 w-6 h-6 border-t-4 border-r-4 border-[#16A765] rounded-tr" />
                <span className="pointer-events-none absolute bottom-3 left-3 z-20 w-6 h-6 border-b-4 border-l-4 border-[#16A765] rounded-bl" />
                <span className="pointer-events-none absolute bottom-3 right-3 z-20 w-6 h-6 border-b-4 border-r-4 border-[#16A765] rounded-br" />
                <div className="pointer-events-none absolute left-6 right-6 h-0.5 bg-[#16A765] shadow-[0_0_12px_#16A765] z-20 animate-scan-line" />

                <div id="qr-reader" className="w-full" style={{ minHeight: '280px' }} />
              </div>

              <button
                type="button"
                onClick={stopScanner}
                className="w-full bg-rose-50 hover:bg-rose-100 text-rose-600 border border-rose-200 font-semibold py-3 px-4 rounded-xl transition-all flex items-center justify-center gap-2 cursor-pointer text-sm"
              >
                <StopCircle size={17} />
                Stop Camera
              </button>
            </div>
          )}

          <p className="text-xs text-slate-500 text-center flex items-center justify-center gap-1.5">
            <CheckCircle2 size={14} className="text-[#16A765]" />
            Allow browser camera permission when prompted.
          </p>
        </div>

        {/* Manual Barcode Lookup Card */}
        <div className="card flex flex-col justify-between space-y-6">
          <div className="space-y-5">
            <div className="flex items-center justify-between">
              <h2 className="text-xl font-bold text-slate-900 flex items-center gap-2.5 font-display">
                <div className="w-10 h-10 rounded-xl bg-[#FFF4EB] text-[#FF8A24] flex items-center justify-center">
                  <Keyboard size={20} />
                </div>
                Manual Barcode Entry
              </h2>
              <span className="badge-warning">Instant Lookup</span>
            </div>

            <form onSubmit={handleManualSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2">
                  Product Barcode Number
                </label>
                <input
                  type="text"
                  placeholder="e.g., 5010477148516"
                  value={manualBarcode}
                  onChange={(e) => setManualBarcode(e.target.value)}
                  className="input-field py-3.5 text-sm font-mono"
                />
              </div>
              <button type="submit" className="btn-orange w-full py-3.5 text-sm">
                <Search size={17} />
                Look Up Product
              </button>
            </form>
          </div>

          {/* Quick Test Barcodes */}
          <div className="bg-[#F7F9FB] border border-slate-200 p-4 rounded-2xl space-y-3">
            <h3 className="font-bold text-slate-800 text-xs uppercase tracking-wider flex items-center gap-1.5">
              <Sparkles size={14} className="text-[#16A765]" />
              Quick Sample Barcodes
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
              {[
                { code: '3229820129488', label: 'Bjorg Fruit Muesli' },
                { code: '8076800195057', label: 'Barilla Spaghetti' },
                { code: '3017620422003', label: 'Nutella Spread' }
              ].map((item) => (
                <button
                  key={item.code}
                  type="button"
                  onClick={() => handleBarcodeLookup(item.code)}
                  className="bg-white hover:bg-[#ECFDF5] border border-slate-200 hover:border-[#16A765]/40 text-slate-800 rounded-xl px-3 py-2.5 transition-all text-left cursor-pointer group"
                >
                  <span className="block text-xs font-bold group-hover:text-[#16A765] truncate">{item.label}</span>
                  <span className="block text-[10px] text-slate-400 font-mono mt-0.5">{item.code}</span>
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Loading State */}
      {loading && (
        <div className="card text-center py-12 flex flex-col items-center justify-center space-y-4">
          <div className="spinner" />
          <p className="text-slate-600 text-sm font-medium">
            Fetching verified nutrition data from Open Food Facts...
          </p>
        </div>
      )}

      {/* Error State */}
      {error && (
        <div className="bg-rose-50 border border-rose-200 p-4 rounded-2xl">
          <div className="flex items-center gap-3">
            <AlertCircle className="text-rose-600 flex-shrink-0" size={20} />
            <p className="text-rose-700 text-sm font-semibold">{error}</p>
          </div>
        </div>
      )}

      {/* Product Result Card */}
      {scannedProduct && (
        <ProductCard
          product={scannedProduct}
          onAnalyzeIngredients={
            onNavigate ? (ingredientsText) => onNavigate('analyzer', ingredientsText) : undefined
          }
        />
      )}
    </div>
  )
}
