import { useState, useEffect } from "react"

const Stats = () => {
  const [count, setCount] = useState(0)

  useEffect(() => {
    const end = 150
    const duration = 2000
    const startTime = performance.now()

    const animateCount = (timestamp) => {
      const runtime = timestamp - startTime
      const progress = Math.min(runtime / duration, 1)

      setCount(Math.floor(progress * end))

      if (runtime < duration) {
        requestAnimationFrame(animateCount)
      }
    }

    requestAnimationFrame(animateCount)

    return () => setCount(end)
  }, [])

  return (
    <div className="py-10 bg-blue-700/5">
      <div className="max-w-[1280px] w-[90%] px-6 mx-auto">
        <div className="flex flex-col items-center gap-y-3">
          <h2 className="text-xl font-semibold text-blue-700 uppercase">Our Community</h2>
          <h3 className="text-4xl">{count}</h3>
          <p className="text-gray-700">graduates</p>
        </div>
      </div>
    </div>
  )
}

export default Stats
