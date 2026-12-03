/**
 * Featured attractions. Every photo is from Wikimedia Commons under a Creative
 * Commons licence that requires attribution, so the credit travels with the
 * image data and is exposed to crawlers as structured ImageObject metadata.
 * Files in /public/attractions are resized + compressed copies of the originals.
 */
export interface PhotoCredit {
  author: string;
  licence: string;
  licenceUrl: string;
  /** Wikimedia Commons page of the original file */
  source: string;
}

export interface Attraction {
  id: string;
  title: string;
  location: string;
  tag: string;
  blurb: string;
  /** file stem in /public/attractions (…-800.webp and …-1600.webp) */
  image: string;
  alt: string;
  credit: PhotoCredit;
}

const CC_BY_SA_4 = {
  licence: "CC BY-SA 4.0",
  licenceUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
};

export const attractions: Attraction[] = [
  {
    id: "rwenzori-mountains",
    title: "Rwenzori Mountains",
    location: "Rwenzori Mountains National Park",
    tag: "Snow peaks · Trekking",
    blurb:
      "The legendary Mountains of the Moon: glacier-capped peaks above 5,000 m, mossy forest trails and multi-day treks with mountain huts and lodges.",
    image: "rwenzori-mountains",
    alt: "Snow-covered Alexandra and Margherita peaks in the Rwenzori Mountains under a blue sky",
    credit: {
      author: "Rafał Kozubek",
      ...CC_BY_SA_4,
      source: "https://commons.wikimedia.org/wiki/File:Alexandra_Peak_Margherita_Peak_Rwenzori.jpg",
    },
  },
  {
    id: "tree-climbing-lions",
    title: "Tree-Climbing Lions",
    location: "Ishasha, Queen Elizabeth National Park",
    tag: "Big cats · Game drives",
    blurb:
      "Few places in Africa let you watch lions resting in the branches of fig and euphorbia trees. Ishasha is the best-known spot.",
    image: "tree-climbing-lions",
    alt: "A young lion resting in the branches of a tree in Queen Elizabeth National Park",
    credit: {
      author: "Giles Laurent",
      ...CC_BY_SA_4,
      source:
        "https://commons.wikimedia.org/wiki/File:051_Lion_on_a_tree_at_Queen_Elizabeth_National_Park_Photo_by_Giles_Laurent.jpg",
    },
  },
  {
    id: "kidepo-valley",
    title: "Kidepo Valley",
    location: "Kidepo Valley National Park",
    tag: "Wilderness · Savannah",
    blurb:
      "Uganda's remote northern wilderness: wide savannah, rocky outcrops and big skies, far from the usual crowds.",
    image: "kidepo-valley",
    alt: "A tree growing on a granite rock outcrop in green savannah at Kidepo Valley National Park",
    credit: {
      author: "Timothy Akolamazima",
      ...CC_BY_SA_4,
      source: "https://commons.wikimedia.org/wiki/File:Rocks_in_Green_Savannah.jpg",
    },
  },
  {
    id: "sempaya-hot-springs",
    title: "Sempaya Hot Springs",
    location: "Semuliki National Park",
    tag: "Geothermal · Forest walks",
    blurb:
      "Boiling water, steam and bubbling geysers at the edge of the Semuliki forest, reached by a short walk through palm and rainforest.",
    image: "sempaya-hot-springs",
    alt: "A geyser spraying boiling water from a mineral-encrusted rock at Sempaya Hot Springs, with steam and forested hills behind",
    credit: {
      author: "Mgslee",
      ...CC_BY_SA_4,
      source:
        "https://commons.wikimedia.org/wiki/File:Bubbling_geyser_in_Semuliki_National_Park_-_1_Feb_2020.jpg",
    },
  },
  {
    id: "source-of-the-nile",
    title: "Source of the Nile",
    location: "Jinja, Lake Victoria",
    tag: "River · Adventure",
    blurb:
      "Where the world's longest river leaves Lake Victoria. Take a boat to the source marker, then add rafting, kayaking or a sunset cruise.",
    image: "source-of-the-nile",
    alt: "The blue Source of the Nile marker sign standing in the water at Jinja",
    credit: {
      author: "Wamutibi",
      ...CC_BY_SA_4,
      source: "https://commons.wikimedia.org/wiki/File:Source_of_the_Nile_3.jpg",
    },
  },
];
