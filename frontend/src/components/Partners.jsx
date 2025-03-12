import { useEffect, useRef } from "react"
import africaETrade from "../assets/africa-e-trade.png";
import awesomity from "../assets/awesomity-logo.png";
import ishyigaSoftware from "../assets/ishyiga-software.png";
import qonics from "../assets/qonics-inc.png";

const Partners = () => {
  const partners = [
    { id: 1, name: "Africa eTrade", logo: africaETrade },
    { id: 2, name: "Awesomity Lab", logo: awesomity },
    { id: 3, name: "Ishyiga Software", logo: ishyigaSoftware },
    { id: 4, name: "Qonics Inc.", logo: qonics },
  ]

  const allPartners = [...partners, ...partners]

  const sliderRef = useRef(null)

  useEffect(() => {
    const handleScroll = () => {
      const slider = sliderRef.current
      if (!slider) return

      if (slider.scrollLeft >= slider.scrollWidth / 2) {
        slider.style.transition = "none"
        slider.scrollLeft = 0
        void slider.offsetHeight
        slider.style.transition = "scroll-behavior 0.5s ease-out"
      }
    }

    const startScrolling = () => {
      const slider = sliderRef.current
      if (!slider) return
      
      const scrollAmount = 1
      const scrollInterval = 20

      const interval = setInterval(() => {
        slider.scrollLeft += scrollAmount
        handleScroll()
      }, scrollInterval)

      return () => clearInterval(interval)
    }

    const cleanup = startScrolling()
    return cleanup
  }, [])

  return (
    <section className="py-16 bg-white">
      <div className="px-4 mx-auto max-w-7xl sm:px-6 lg:px-8">
        <div className="mb-12 text-center">
          <h2 className="text-xl font-semibold text-gray-700 uppercase">Our Partners</h2>
          <p className="max-w-2xl mx-auto mt-4 text-lg text-gray-600">
            Our graduates go on to work for some of the industry leaders in software development
          </p>
        </div>

        <div className="relative overflow-hidden">
          <div
            ref={sliderRef}
            className="flex gap-6 overflow-x-hidden scroll-smooth"
            style={{ scrollBehavior: "smooth" }}
          >
            {allPartners.map((partner, index) => (
              <div
                key={`${partner.id}-${index}`}
                className="flex flex-col items-center justify-center flex-shrink-0 p-6 transition-all rounded-lg shadow-sm w-60 bg-gray-50 hover:shadow-md"
              >
                <div className="flex items-center justify-center w-20 h-20 mb-4">
                  <img
                    src={partner.logo || "/placeholder.svg"}
                    alt={`${partner.name} logo`}
                    className="object-contain max-w-full max-h-full"
                  />
                </div>
                <h3 className="text-lg font-medium text-gray-900">{partner.name}</h3>
              </div>
            ))}
          </div>
          <div className="absolute top-0 left-0 z-10 w-16 h-full bg-gradient-to-r from-white to-transparent"></div>
          <div className="absolute top-0 right-0 z-10 w-16 h-full bg-gradient-to-l from-white to-transparent"></div>
        </div>
      </div>
    </section>
  )
}

export default Partners
