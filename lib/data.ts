export interface MenuItem {
  id: string;
  slug: string;
  name: string;
  description: string;
  image: string;
  category: "Antipasti" | "Primi" | "Secondi";
}

export const menuItems: MenuItem[] = [
  {
    id: "anti-1",
    slug: "bruschetta-romana",
    name: "Bruschetta Romana",
    description: "Toasted sourdough with heirloom tomatoes and hand-torn basil",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuA9BWvusY3Rn-p9RLoL4RozoO1UTUg235Nt04OU8glIHcL0bPB78DGELhIaqt6QGGWOQBrb8aXOL2K5YBF48LqxhiTlhFupzs1OnRr_jYNxHR6GJKwmtZt_C7l8TLjH-o1Hc-SpNjrd1NH4m7raTetiSbnUEo_k2R0p1IbIRCtKnZopWxQZhrxPj2HmLzzCHpNGGVIilZzySu_AxmPgP2K5SVri5qNLj-YSoTnNI4UzfXOauBT7T7D7ryf3EveZKwZOXr02SYHMkFk",
    category: "Antipasti",
  },
  {
    id: "primi-1",
    slug: "tonnarelli-cacio-e-pepe",
    name: "Tonnarelli Cacio e Pepe",
    description: "Hand-rolled pasta with aged pecorino romano and cracked black pepper",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuBeOHGicUaHTniE_mT-KXJXc34eam3gdZI-eJFkYDKexqupBlgB9SH_2ExUqjTCEg8G7Bwi4ZO8IXlUZ1YXb_c2VjtHsRcjzMrW7gpRwOJ4C93yjOyRrxM2jkZCmit0nVrz8XVUMVnaSUfhCLhQFzI-xQ-ndeE02yIcGOcua57m0IAKOroigR_BNo8O5tAWPKgnzKy2clYYlyRhuN6RDX9hL752TPa_vKxuntBB26xwE3vmZE5_Sq9tNXPhebwnN1neoEPiE3c3g4k",
    category: "Primi",
  },
  {
    id: "sec-1",
    slug: "saltimbocca-alla-romana",
    name: "Saltimbocca alla Romana",
    description: "Veal medallions wrapped in prosciutto di Parma and garden sage",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuByWQd7fMChoWD4Vyt9gFLJrrm8lW65B08bGCvqJJ7fIFvjk-EQXdmFiKme9obn15gw9XFh_apwQ07bsn4CZ7Eksl79OK2L_UNWZ9DkqKdE1lCLgBjh5aIsQx88SI050Ez7qN15sMp8EOz-laMI0S8i6mrStuqtkJHo9ECi_DNQPpMQU1aaQfKIf_Z4rns4fSv1v2RPo2rVGJGJ6XuEDwJzInjTEkn-uCA1cviPK4_tiRE_TH3hLD7a2VX2CxLrm53qKNNvlz1ygtU",
    category: "Secondi",
  }
];

export const galleryImages = [
  {
    id: "1",
    src: "https://lh3.googleusercontent.com/aida-public/AB6AXuAGOIGjrIzUjWciwO4Oqo-lXxPa0aYrNskiKxsP3MIGqqAvfhRNM3Yk5x_Zy_ab-eVAljutPPgrFtxcf-MlSa4XbmkOjJ-bxz_N51593zDjIM30TN_28_-UkmrrybT__PDFmLvg7YiY0lXyFZLj9FsHzb0zlQ7YvScr2maPIcJ1E5SuWAVyAMxXypcX6XWlTGU8lX0w78lzZMA3GBkdsctHOruqF2AcYrFGnDPCwKsvrwiKfX7eihPviwBqdfRZPkoHv0PrCMrPzn4",
    alt: "Cinematic wide shot of the main dining room with candles",
    className: "col-span-2 row-span-2",
  },
  {
    id: "2",
    src: "https://lh3.googleusercontent.com/aida-public/AB6AXuBhq5nmTia99u7Xf27eb3uHKnyFP_JBJns_xS3es1FHB2Q8ezVdU7RBVvdYW8AEt3wNHxdeIZkdcrhvnBu_dGFFgc_eV1XxqisfpCwm-4SNWXu5_tuCR5AV2P1rM8lA5uREikTthl8TP4tHUVj_R-biOs6ZtNHSZjP1vbqaiENLWXzj0gFZ9xabovJeFUMyH1p1RL7oTCfa1ttSf5to5nDHVYzp3wiLwPp3VDkPiu_ZmJ0j7-O00MIhPzaBFP1tkv_yqbIQYxcOLnA",
    alt: "Close up of a wine glass and a candle",
  },
  {
    id: "3",
    src: "https://lh3.googleusercontent.com/aida-public/AB6AXuA-eownND9KfR2EWIMdCUBiWj_gULv6jscuhsVoG1F0NsTp5YnBMlZWLwGnfqOY8vzJtgdgYEZ7LMgR-bMCtJ-ProJ3U78MElH-Cyu3_z_LcEyj9o98hlSdGX_745KzgSSA1c4U4BCcsahrA257xkobREVi5bjH_1hWsNAcxM1pBzjDRFJjqvpe_RiNBDbB5auQRTH9zBmvkKTGLw3aRzrlqoz4HXOgOTLDc1IiUUg0AenHkaLkXZ-9cVE7_IpnJtvueGD1SUlP3QE",
    alt: "Barista preparing a cocktail in the bar area",
  },
  {
    id: "4",
    src: "https://lh3.googleusercontent.com/aida-public/AB6AXuACv7GiM9mvqvzrhWJneXJGVd-JwOMe0ZXyBmFkZi4NuTJmGz-f_din5wdLtve3rDPhybKOeh9rnCptEJauqKHkMySy0UeFKc-BBYgnnRmYya8uWZiMtvoRekcCo0a5KkYoxfyKGza3JpuGQHMMqTHm8hlEOZwKXQlUAXvelMWKSBbs1wtYhQG0JHpZ2xj8D_ydo-VNu-oJvZfS9TJahA3Vs9DoHDp8VFZ3Z4gsgc063vLveNOpfP_QA_JM661XdBGsCnJQIFqgM4M",
    alt: "Outdoor patio area with string lights",
    className: "col-span-2",
  }
];

export const testimonials = [
  {
    id: "1",
    quote: "The Cacio e Pepe was exactly how I remember it from my childhood in Rome. Authentic, elegant, and soulful.",
    author: "Marco Rossi",
    role: "Food Critic",
  },
  {
    id: "2",
    quote: "An incredible atmosphere. The warm wood and fireplace create the perfect setting for a long, late dinner.",
    author: "Elena Thorne",
    role: "Travel Journal",
  },
  {
    id: "3",
    quote: "Exceptional service. They treat you like family from the moment you walk in. Truly Roman hospitality.",
    author: "Julian Vane",
    role: "Loyal Patron",
  }
];
