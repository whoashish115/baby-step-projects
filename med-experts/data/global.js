import {
  FaTwitter,
  FaWhatsapp,
  FaTelegram,
  FaHandshake,
  FaRegHospital,
  FaEnvelope,
  FaInstagram,
} from "react-icons/fa";
import {
  BsRocketTakeoff
} from "react-icons/bs";

export const global = {
  name: 'Med Experts',
  phone: '+91 00000 00000',
  address: 'Mascot, K 05, fit no fit gym, Fit No Fit Gym, near hanuman ji murti, Sector 49, Noida, Uttar Pradesh 201304',
  location: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d448193.9510303648!2d76.76356891374637!3d28.64428735347703!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390cfd5b347eb62d%3A0x37205b715389640!2sDelhi!5e0!3m2!1sen!2sin!4v1722753101324!5m2!1sen!2sin",
  timing: "All Days : 6:00 AM - 10:00 AM, 4:00 PM - 10:00 PM",
  email: "hello@medexperts.com"
}
export const navigations = [
  {
    name: "Home",
    url: "/",
  },
  {
    name: "About Me",
    url: "/about",
  },
  {
    name: "Services",
    url: "/services",
  },
  {
    name: "FAQuestions",
    url: "/faq",
  },
  {
    name: "Contact Us",
    url: "/contact",
  },
];
export const mobileMoreItems = [
  {
    name: "Privacy Policy",
    url: "/privacy-policy",
  },
  {
    name: "Terms And Conditions",
    url: "/terms",
  },
];
export const footer = {
  "Support": [
    { text: "Call Us On " + global.phone },
    { text: "Email Us On " + global.email },
  ],
  "Useful Links": [
    { text: "About Us", url: "/about" },
    { text: "Services", url: "/services" },
    { text: "Terms & Conditions", url: "/terms" },
    { text: "Privacy Policy", url: "/privacy-policy" },
    { text: "FAQuestions", url: "/faq" },
  ],
  "Address": [
    { text: global.address },
  ],
};
export const timetable = {
  "Morning ": "6:00 AM - 10:00 AM",
  "Evening ": "4:00 PM - 10:00 PM",
}
export const faqs = [
  {
    question: "What conditions do you treat at your physiotherapy clinic?",
    answer:
      "We specialize in treating a wide range of conditions, including musculoskeletal injuries, sports-related injuries, back pain, neck pain, joint problems, and post-operative rehabilitation, among others. Our experienced team is equipped to address various physical health needs.",
  },
  {
    question: " How can I schedule an appointment with your clinic?",
    answer:
      "Booking an appointment is easy. You can call our clinic directly, visit our website to request an appointment online, or send us an email. Our friendly staff will assist you in finding a suitable time slot that works for you.",
  },
  {
    question: "What should I expect during my first visit to your clinic?",
    answer:
      "During your initial consultation, our skilled physiotherapist will conduct a comprehensive assessment, discuss your medical history, and create a personalized treatment plan tailored to your specific needs. Open communication is encouraged to ensure your treatment aligns with your goals and expectations.",
  },
  {
    question: "Are your services covered by insurance plans?",
    answer:
      "Many insurance plans cover physiotherapy services. We recommend checking with your insurance provider to confirm the extent of your coverage. Our clinic can also assist in verifying your coverage and providing the necessary documentation for claims..",
  },
  {
    question: "How long do physiotherapy sessions typically last?",
    answer:
      "The duration of a physiotherapy session can vary depending on your condition and treatment plan. On average, sessions last between 30 minutes to an hour. Your physiotherapist will discuss the expected duration during your initial assessment and as your treatment progresses.",
  },
  {
    question: "How many sessions will I need to see improvement in my condition?",
    answer:
      "The number of sessions required varies based on your condition's severity and your response to treatment. Your physiotherapist will discuss a personalized treatment plan with you, including the estimated number of sessions. Our goal is to help you achieve the best possible results in the shortest time frame.",
  },
  {
    question: "Do I need a doctor's referral to receive physiotherapy services?",
    answer:
      "In many cases, a doctor's referral is not necessary to receive physiotherapy treatment. You can schedule an appointment directly with our clinic. However, some insurance providers may require a doctor's referral for coverage. We recommend checking your insurance policy or contacting us for guidance on this matter.",
  },
  {
    question: "Can I continue with my regular activities and exercises during physiotherapy treatment?",
    answer:
      "In most cases, you can continue with your regular activities and exercises, although your physiotherapist may recommend specific modifications or restrictions based on your condition. Our goal is to help you maintain or improve your overall well-being while addressing your specific health issues.",
  },
];
export const testimonials = [
  {
    content:
      "Service was great. Dr was very informative and had the latest and best equipments. After my therapy, I feel lighter and pain issues have drastically reduced.",
    author: {
      avatar:
        '/images/testimonial/avatar-1.jpg',
      name: "Tushar Jeena",
      description: "Software Engineer"
    },
  },
  {
    content:
      "Med Experts provides ultrasonic therapy for any kind of pain! Their expertise in offering this treatment has clearly been helpful. Thank you, medexperts, for your professional and effective care in addressing my wrist pain. Medexperts offers exceptional physiotherapy services, like cupping therapy, soft tissue manipulation and exercises.The skilled team provides personalized care, tailored to individual needs. Their expertise and commitment to patient recovery are evident in the positive outcomes they achieve. Whether you're recovering from an injury or seeking rehabilitation, Medexperts is a top choice for quality care.",
    author: {
      avatar:
        '/images/testimonial/avatar-2.jpg',
      name: "Priya",
      description: "Student And Artist"
    },
  },
  {
    content:
      "Your service was very good, we saw a lot of improvement and there was quick improvement in a short time and the nature of the doctor was also very good.",
    author: {
      avatar:
      '/images/testimonial/avatar-4.jpg',
      name: "Charu Prajapati",
      description: "Charted Accountent"
    },
  },
  {
    content:
      "Mere neck me bohot jada pain hota tha Mai jab bhi koi kaam karti thi to....fir maine Dr. Aman Sharma ko consult Kiya to unhone mujhe dry needling therapy or cupping therapy ki help se mera neck pain bilkul thik kar diya....thank you so much Dr. Aman Sharma",
    author: {
      avatar:
        '/images/testimonial/avatar-3.jpeg',
      name: "Shreya",
      description: "Makeup artist"
    },
  },
];
export const features = [
  {
    icon: <BsRocketTakeoff />,
    name: "Our Vision",
    description: "ur ultimate mission is to provide patients with the highest level of care and expertise, aiming to emerge as the foremost physiotherapy center in your vicinity. We are dedicated to delivering exceptional treatment, ensuring that individuals receive the utmost attention and specialized therapy to promote their well-being. ",
  },
  {
    icon: <FaHandshake />,
    name: "Our Responsibility",
    description: "As one of the premier physiotherapy centers in Noida, Med Experts Healthcare upholds a strong commitment to preserving the dignity and rights of every individual. Throughout the treatment process, it is our foremost duty to ensure that patients and their families are well-informed about the treatment plan and the steps involved.",
  },
  {
    icon: <FaRegHospital />,
    name: "Our Ideology",
    description: "The establishment of our physiotherapy center in Noida was driven by a profound commitment to service, aiming to alleviate individuals from health conditions that impede their overall well-being. Our core objective is to enhance the quality of life by empowering individuals with the knowledge and exercises necessary for sustained well-being and injury prevention.",
  },
]
export const socials = [
  {
    icon: <FaEnvelope className="w-[16px] h-[16px]" />,
    url: "mailto:medexperts@gmail.com",
  },
  {
    icon: <FaInstagram className="w-[16px] h-[16px]" />,
    url: "https://instagram.com/1step_physio",
  },
  {
    icon: <FaTwitter className="w-[16px] h-[16px]" />,
    url: "https://twitter.com/medexperts",
  },
  {
    icon: <FaWhatsapp className="w-[16px] h-[16px]" />,
    url: "/",
  },
];
export const services = [
  {
    image: "/images/services/3.jpg",
    title: "Neurological",
    description:
      "Neurological physiotherapy specializes in the treatment and rehabilitation of individuals with neurological conditions, such as stroke, multiple sclerosis, and spinal cord injuries. Our dedicated team of experts employs evidence-based techniques to help patients regain functional independence and improve their quality of life.",
  },
  {
    image: "/images/services/5.jpg",
    title: "Dry Needling",
    description:
      "Dry needling in physiotherapy is a minimally invasive technique that involves inserting thin needles into trigger points in muscles to relieve pain, reduce muscle tension, and enhance mobility. It is an effective method for addressing various musculoskeletal issues, promoting faster recovery, and restoring optimal movement.",
  },
  {
    image: "/images/services/6.jpg",
    title: "Cupping Therapy",
    description:
      "Cupping therapy in physiotherapy involves placing cups on the skin to create a vacuum effect, which can help improve blood circulation, reduce muscle tension, and alleviate pain. This holistic approach complements traditional physiotherapy techniques, offering a natural and non-invasive way to enhance well-being and alleviate discomfort.",
  },
  {
    image: "/images/services/4.jpg",
    title: "Back Pain",
    description:
      "In physiotherapy, addressing back pain is a core focus, and our specialized treatments aim to alleviate discomfort, improve spinal health, and enhance overall mobility. Our expert physiotherapists tailor solutions to individual needs, ensuring a path to a pain-free and active life.",
  },
  {
    image: "/images/services/1.jpg",
    title: "Arthiritis",
    description:
      "In the realm of physiotherapy, we specialize in managing arthritis by employing a multifaceted approach to reduce pain, improve joint function, and enhance overall quality of life. Our expert physiotherapists create personalized treatment plans, integrating therapeutic techniques that empower individuals to manage their condition effectively and live with increased comfort and mobility.",
  },
  {
    image: "/images/services/7.png",
    title: "Neck Pain",
    description:
      "Our physiotherapy services are tailored to address neck pain, focusing on reducing discomfort, restoring flexibility, and promoting long-term relief. Our experienced physiotherapists employ evidence-based methods to help you regain a pain-free and mobile neck, enhancing your overall quality of life.",
  },
  {
    image: "/images/services/8.jpg",
    title: "Joint Pain",
    description:
      "Physiotherapy plays a pivotal role in managing joint pain by providing tailored treatments to reduce inflammation, increase joint mobility, and enhance overall joint function. Our dedicated team of physiotherapists is committed to helping individuals regain pain-free movement and lead a more active life.",
  },
  {
    image: "/images/services/2.png",
    title: "Taping",
    description:
      "Taping is an integral component of physiotherapy, involving the application of specialized tape to support and stabilize muscles and joints, reduce pain, and enhance functional movement. Our skilled physiotherapists utilize taping techniques as part of comprehensive treatment plans to expedite recovery and improve physical well-being.",
  },
  {
    image: "/images/services/9.png",
    title: "Chiropractic Therapy",
    description:
      "Chiropractic therapy is a complementary discipline within physiotherapy that concentrates on spinal health and musculoskeletal conditions, utilizing manual adjustments to alleviate pain and improve functionality. Our collaborative approach integrates chiropractic therapy to offer comprehensive care, addressing a wide range of conditions, from back pain to joint problems, with the goal of enhancing your overall physical well-being.",
  },
  {
    image: "/images/services/10.jpg",
    title: "Child Development",
    description:
      "Child Development physiotherapy focuses on promoting healthy physical development in children by addressing motor skill delays and improving overall mobility. Our specialized pediatric physiotherapists create fun and engaging therapy sessions that help children reach their developmental milestones and lead active lives.",
  },
];

export const tiles = [
  {
    title: "Treatments",
    list: ['Osteopathy Therapy', 'Chiropractic Therapy', 'Dry Needling', 'Cupping Therapy','Taping','Hijama', 'IASTM', 'Clipping Therapy', 'IASTMIASTM Therapy', 'Manual Therapy']
  },
  {
    title: "Ways",
    list: ['Pain Rehab', 'Sports Rehab', 'Dry Needling', 'Diet & Sports Nutrition', 'Advance Physiotherapy','Sports Performance Enhancement', 'Strength And Conditioning']
  },
  {
    title: "Problems",
    list: ['Back Pain', 'Joint Pain', 'Arthiritis','Ligament Strain', 'Neck Pain', 'Orthopedic','Neurological', 'Knee Pain', 'Sports Injuries', 'Shoulder Pain','Migraine and Headache', 'Child Development', 'Sleeping Problem']
  }
]








