import braces from "../assets/braces.jpg"
import denture from "../assets/denture.jpg"
import depigmentation from "../assets/gum-depigmentation.jpg"
import filling from "../assets/filling.jpg"
import kids from "../assets/kids.jpg"
import RTC from "../assets/RTC.jpg"
// import RTC_ai from "../assets/rtc_ai.png"
import polishing from "../assets/polishing.png"
import smile from "../assets/smile-makeover.jpg"
import toothDecay from "../assets/toothDecay.png"
import whitening from "../assets/whitening.jpeg"
import wisdom from "../assets/wisdom.jpg"
import sensitivity from "../assets/sensitivity.jpg"


// import braces from "../assets/braces_ai.png"
// import denture from "../assets/denture_ai.png"
// import depigmentation from "../assets/depigmentation_ai.png"
// import filling from "../assets/filling_ai.png"
// import kids from "../assets/kids_ai.png"
// import RTC from "../assets/rtc_ai.png"
// import polishing from "../assets/polishing_ai.png"
// import smile from "../assets/smile_ai.png"
// import toothDecay from "../assets/toothDecay_ai.png"
// import whitening from "../assets/whitening_ai.png"
// import wisdom from "../assets/wisdom_Ai.png"
// import sensitivity from "../assets/sensitivity_ai.png"




const services = [
    {
        title: "Single Sitting RCT",
        desc: "Painless root canal treatment in a single visit",
        image: RTC,
    },
    {
        title: "Tooth Decay / Cavity",
        desc: "Effective treatment for cavities and decay",
        image: toothDecay,
    },
    {
        title: "Sensitivity Treatment",
        desc: "Relief from tooth sensitivity with advanced care",
        image: sensitivity,
    },
    {
        title: "Scaling & Polishing",
        desc: "Professional cleaning for a brighter smile",
        image: polishing,
    },
    {
        title: "Gum De Pigmentation",
        desc: "Improve gum aesthetics with safe procedures",
        image: depigmentation,
    },
    {
        title: "Aligners / Braces",
        desc: "Straighten teeth with modern orthodontics",
        image: braces,
    },
    {
        title: "Smile Makeover",
        desc: "Complete smile transformation",
        image: smile,
    },
    {
        title: "Teeth Whitening",
        desc: "Get a brighter and whiter smile",
        image: whitening,
    },
    {
        title: "Dental Filling",
        desc: "Restore damaged teeth effectively",
        image: filling,
    },
    {
        title: "Denture",
        desc: "Comfortable and natural-looking dentures",
        image: denture,
    },
    {
        title: "Wisdom Tooth Removal",
        desc: "Safe and painless extraction",
        image: wisdom,
    },
    {
        title: "Kids Dentistry",
        desc: "Gentle care for children’s dental health",
        image: kids,
    },
];


export default function Services() {
    return (
        <section id="services" className="bg-gray-50 py-12 sm:py-16 px-4 sm:px-6 md:px-20">
            <div className="max-w-7xl mx-auto text-center">
                {/* Heading */}
                <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900">
                    Our Dental Services
                </h2>

                <p className="mt-3 text-gray-600 text-sm sm:text-base max-w-xl mx-auto">
                    Comprehensive dental care tailored to your needs.
                </p>
                {/* Grid */}
                <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">

                    {services.map((service, index) => (
                        <div
                            key={index}
                            className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl hover:-translate-y-1 transition duration-300"
                        >

                            {/* Image */}
                            <img
                                src={service.image}
                                alt={service.title}
                                className="w-full h-44 sm:h-48 object-cover rounded-2xl"
                            />

                            {/* Content */}
                            <div className="p-5 text-left">

                                <h3 className="text-lg sm:text-xl font-semibold text-gray-800">
                                    {service.title}
                                </h3>

                                <p className="text-gray-600 mt-2 text-sm sm:text-base">
                                    {service.desc}
                                </p>

                            </div>

                        </div>
                    ))}

                </div>
            </div>

        </section>
    )
}