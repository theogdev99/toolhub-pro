import { useEffect, useRef } from 'react'

const AdBanner = ({ 
  className = '',
  style = {},
  size = 'medium',
  label = 'Advertisement'
}) => {
  const adRef = useRef(null)

  const sizeClasses = {
    small: 'min-h-[100px]',
    medium: 'min-h-[250px]',
    large: 'min-h-[400px]',
    banner: 'min-h-[90px]'
  }

  useEffect(() => {
    // Load Adsterra script if not already loaded
    if (!window.adsterraLoaded) {
      const script = document.createElement('script')
      script.async = true
      script.setAttribute('data-cfasync', 'false')
      script.src = '//pl27324524.profitableratecpm.com/7ae1b9de26ee1483f63237eb827760ce/invoke.js'
      document.head.appendChild(script)
      window.adsterraLoaded = true
    }
  }, [])

  return (
    <div 
      className={`bg-gray-50 border border-gray-200 rounded-lg p-4 ${sizeClasses[size]} ${className}`}
      style={style}
    >
      <div className="text-center text-gray-500 text-xs mb-2">{label}</div>
      <div 
        ref={adRef}
        id="container-7ae1b9de26ee1483f63237eb827760ce"
        className="w-full h-full flex items-center justify-center bg-gray-100 rounded"
      >
        <span className="text-gray-400 text-sm">Ad Space</span>
      </div>
    </div>
  )
}

export default AdBanner

