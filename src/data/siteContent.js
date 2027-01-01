import { readonly, ref } from 'vue'
import { fetchSanity, sanityConfigured } from '../services/sanity.js'
import { siteContentQuery } from '../services/sanityQueries.js'

export const fallbackSiteSettings = {
  brandName: 'HAVENLY',
  brandTagline: 'Find a place to call home.',
  homeLabel: 'Home',
  propertiesLabel: 'Properties',
  aboutLabel: 'About',
  blogLabel: 'Blog',
  contactLabel: 'Contact',
  favouritesLabel: 'Favourites',
  contactButtonLabel: 'Get in Touch',
  footerDescription: 'Discover exceptional properties and find a place that feels like home.',
  quickLinksTitle: 'Quick Links',
  quickLinks: [
    { label: 'Home', path: '/' },
    { label: 'Properties', path: '/properties' },
    { label: 'About Us', path: '/about' },
    { label: 'Contact', path: '/contact' },
    { label: 'Blog', path: '/blog' },
  ],
  exploreLinksTitle: 'Explore',
  exploreLinks: [
    { label: 'Properties for Sale', path: '/properties?listing=buy' },
    { label: 'Properties for Rent', path: '/properties?listing=rent' },
    { label: 'Apartments', path: '/properties?type=apartment' },
    { label: 'Luxury Homes', path: '/properties?type=detached' },
  ],
  footerLocation: 'Lagos, Nigeria',
  footerEmail: 'hello@havenly.com',
  footerPhone: '+234 800 000 0000',
  copyrightText: '© 2026 Havenly. All rights reserved.',
  footerTagline: 'Find a place to call home.',
  defaultSeoTitle: 'Havenly | Find a Place to Call Home',
  defaultSeoDescription: 'Explore homes, apartments and land for sale or rent across Lagos, Abuja and Port Harcourt with Havenly.',
  defaultSeoImage: null,
}

export const fallbackHomePage = {
  heroEyebrow: 'YOUR NEXT CHAPTER STARTS HERE',
  heroTitleFirstLine: "Find a Place You'll",
  heroTitleSecondLine: 'Love to Call',
  heroTitleAccent: 'Home.',
  heroDescription: 'Discover exceptional properties and explore spaces designed around the way you want to live.',
  heroPoster: null,
  featuredEyebrow: 'DISCOVER YOUR NEXT HOME',
  featuredTitle: 'Featured Properties',
  featuredDescription: 'Explore a selection of exceptional properties chosen to match your lifestyle.',
  benefitsEyebrow: 'THE HAVENLY EXPERIENCE',
  benefitsTitle: 'Finding Your Next Home Should Feel',
  benefitsTitleAccent: 'Effortless.',
  benefitsDescription: "Finding the right property is more than just a search. It's about discovering a space where your next chapter begins. We're here to make that journey simpler.",
  benefitsImage: 'https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?w=1000',
  benefits: [
    { title: 'Carefully Selected Properties', description: 'Explore properties selected with quality and comfort in mind.' },
    { title: 'Simple Property Discovery', description: 'Find properties that match your location and preferences.' },
    { title: 'A Better Search Experience', description: 'Discover your next home through a smooth and convenient experience.' },
  ],
  testimonialsEyebrow: 'KIND WORDS FROM OUR CLIENTS',
  testimonialsTitle: 'Stories from Home',
  testimonialsDescription: 'Hear from people who found their next place with Havenly.',
  stats: [
    { value: '500+', label: 'Properties Listed' },
    { value: '12+', label: 'Locations Covered' },
    { value: '350+', label: 'Happy Clients' },
    { value: '5+', label: 'Years of Experience' },
  ],
  ctaEyebrow: 'YOUR NEXT CHAPTER BEGINS HERE',
  ctaTitleFirstLine: 'Ready to Find Your',
  ctaTitleSecondLine: 'Perfect Place?',
  ctaDescription: "Whether you're looking to buy, rent, or explore, we're here to help you find a place that feels like home.",
  ctaImage: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=1600',
  ctaPropertiesLabel: 'Explore Properties',
  ctaContactLabel: 'Contact Us',
  seoTitle: 'Havenly | Find a Place to Call Home',
  seoDescription: 'Explore homes, apartments and land for sale or rent across Lagos, Abuja and Port Harcourt with Havenly.',
  seoImage: null,
}

export const fallbackAboutPage = {
  heroEyebrow: 'ABOUT HAVENLY',
  heroTitleFirstLine: 'A Better Way to Find',
  heroTitleSecondLine: 'Where You Belong.',
  heroDescription: "We're making property discovery simpler, more transparent and more accessible for everyone.",
  heroButtonLabel: 'Explore Properties',
  storyEyebrow: 'OUR STORY',
  storyTitle: 'More Than Just',
  storyTitleAccent: 'Finding a Property.',
  storyParagraphs: [
    "Finding the right property is one of life's most important decisions. At HAVENLY, we believe the process should feel exciting, straightforward and rewarding.",
    'We created a platform where people can discover properties, explore different locations and connect with property professionals in one convenient place.',
    "Whether you're searching for your first apartment, a family home or an investment opportunity, HAVENLY is designed to help you take the next step with confidence.",
  ],
  storyImage: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=1200',
  storyImageAlt: 'Modern residential property',
  storyLinkLabel: 'Discover our properties',
  purposeEyebrow: 'WHAT DRIVES US',
  purposeTitle: 'Our Purpose',
  purposeDescription: 'Everything we do is guided by a simple belief: finding a place to belong should be easier.',
  missionEyebrow: 'OUR MISSION',
  missionTitle: 'Making Property Discovery Easier.',
  missionDescription: 'Our mission is to simplify property discovery by connecting people with spaces that match their needs and aspirations.',
  visionEyebrow: 'OUR VISION',
  visionTitle: 'Creating Better Ways to Find Home.',
  visionDescription: 'We envision a real estate experience where everyone can explore opportunities and make informed decisions.',
  valuesEyebrow: 'WHAT WE STAND FOR',
  valuesTitle: 'The Values Behind HAVENLY',
  valuesDescription: 'Our values shape how we work, how we serve and how we create meaningful property experiences.',
  values: [
    { number: '01', title: 'Trust & Integrity', description: 'We believe every property decision should be built on honesty and transparency.' },
    { number: '02', title: 'Customer First', description: 'Your needs come first. We focus on helping you find the right property.' },
    { number: '03', title: 'Excellence', description: 'We are committed to delivering a quality property discovery experience.' },
    { number: '04', title: 'Innovation', description: 'We use modern technology to make discovering properties simpler.' },
  ],
  teamEyebrow: 'MEET THE TEAM',
  teamTitle: 'People Here to Help You Find Home',
  teamDescription: '',
  teamMembers: [],
  ctaEyebrow: 'YOUR NEXT CHAPTER STARTS HERE',
  ctaTitleFirstLine: 'Somewhere Out There,',
  ctaTitleSecondLine: "There's a Place for You.",
  ctaDescription: 'Explore our collection of properties and take the first step towards finding your perfect space.',
  ctaButtonLabel: 'Find Your Property',
  seoTitle: 'About Havenly | A Better Way to Find Home',
  seoDescription: 'Learn how Havenly helps people discover homes and property opportunities across Nigeria.',
  seoImage: null,
}

export const fallbackContactPage = {
  heroEyebrow: 'GET IN TOUCH',
  heroTitle: "Let's Start a Conversation.",
  heroDescription: "Have questions about a property or need assistance? We're here to help you take the next step.",
  informationEyebrow: 'CONTACT INFORMATION',
  informationTitle: "We'd Love to Hear From You.",
  informationDescription: "Whether you're looking to buy, rent or simply learn more about our services, reach out to us.",
  emailLabel: 'Email Address',
  email: 'hello@havenly.com',
  phoneLabel: 'Phone Number',
  phone: '+234 801 234 5678',
  officeLabel: 'Office Location',
  officeAddress: 'Victoria Island, Lagos, Nigeria',
  hoursLabel: 'Working Hours',
  businessHours: ['Monday - Friday, 9:00 AM - 5:00 PM'],
  mapHeading: 'Our Office Location',
  mapDescription: 'Visit us in the heart of Lagos.',
  mapUrl: 'https://www.google.com/maps/search/?api=1&query=Victoria+Island+Lagos+Nigeria',
  mapImage: 'https://images.unsplash.com/photo-1519501025264-65ba15a82390?auto=format&fit=crop&w=1400&q=76',
  socialEyebrow: 'FOLLOW US',
  socialLinks: [
    { name: 'Instagram', shortLabel: 'IG', url: '' },
    { name: 'Facebook', shortLabel: 'FB', url: '' },
    { name: 'LinkedIn', shortLabel: 'IN', url: '' },
  ],
  formEyebrow: 'LEAVE US A MESSAGE',
  formTitle: 'Send an Enquiry',
  formDescription: "Fill in the form below and we'll get back to you.",
  formSubjects: ['Buying a Property', 'Renting a Property', 'Property Listing', 'General Enquiry'],
  formSuccessMessage: 'Thank you! Your message has been received in this demo.',
  ctaEyebrow: 'YOUR NEXT CHAPTER STARTS HERE',
  ctaTitle: 'Ready to Find Your Place?',
  ctaDescription: 'Explore our collection of properties and discover a space that feels like home.',
  ctaButtonLabel: 'Explore Properties',
  seoTitle: 'Contact Havenly | Property Enquiries',
  seoDescription: 'Get in touch with Havenly about buying, renting or listing a property in Nigeria.',
  seoImage: null,
}

export const fallbackBlogPage = {
  eyebrow: 'HAVENLY JOURNAL',
  title: 'Ideas for Finding Home.',
  description: 'Guidance, inspiration and practical advice for your next property decision.',
  listingEyebrow: 'THE LATEST FROM HAVENLY',
  listingTitle: 'Articles & Guides',
  emptyTitle: 'Articles are on the way.',
  emptyDescription: 'Check back soon for Havenly news and property guides.',
  seoTitle: 'Havenly Journal | Property Advice and Guides',
  seoDescription: 'Explore practical real estate advice, property guides and Havenly news.',
  seoImage: null,
}

export const fallbackPropertiesPage = {
  heroEyebrow: 'EXPLORE HAVENLY',
  heroTitle: 'Find a Property That Feels Like Home.',
  heroDescription: 'Discover exceptional homes, apartments and spaces across Nigeria.',
  listingsEyebrow: 'EXPLORE OUR COLLECTION',
  listingsTitle: 'Available Properties',
  seoTitle: 'Properties for Sale and Rent in Nigeria | Havenly',
  seoDescription: 'Browse homes, apartments, duplexes and land for sale or rent in Lagos, Abuja and Port Harcourt.',
  seoImage: null,
}

const initialContent = {
  siteSettings: fallbackSiteSettings,
  homePage: fallbackHomePage,
  aboutPage: fallbackAboutPage,
  contactPage: fallbackContactPage,
  blogPage: fallbackBlogPage,
  propertiesPage: fallbackPropertiesPage,
  testimonials: [],
}

const contentState = ref(initialContent)
export const siteContent = readonly(contentState)
let contentRequest

function mergeFallback(fallback, document) {
  if (!document || typeof document !== 'object') return fallback
  return Object.fromEntries(Object.entries(fallback).map(([key, value]) => [key, document[key] ?? value]))
}

export function loadSiteContent() {
  if (!sanityConfigured) return Promise.resolve(contentState.value)
  if (contentRequest) return contentRequest

  contentRequest = fetchSanity(siteContentQuery)
    .then((result) => {
      if (result && typeof result === 'object') {
        contentState.value = {
          siteSettings: mergeFallback(fallbackSiteSettings, result.siteSettings),
          homePage: mergeFallback(fallbackHomePage, result.homePage),
          aboutPage: mergeFallback(fallbackAboutPage, result.aboutPage),
          contactPage: mergeFallback(fallbackContactPage, result.contactPage),
          blogPage: mergeFallback(fallbackBlogPage, result.blogPage),
          propertiesPage: mergeFallback(fallbackPropertiesPage, result.propertiesPage),
          testimonials: Array.isArray(result.testimonials) ? result.testimonials : [],
        }
      }
      return contentState.value
    })
    .catch((error) => {
      console.error('[Havenly] Sanity page content fetch failed; using local page copy.', error)
      return contentState.value
    })

  return contentRequest
}
