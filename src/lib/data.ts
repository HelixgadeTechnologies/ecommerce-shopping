export interface Product {
  id: string;
  name: string;
  slug: string;
  price: number;
  compareAtPrice?: number;
  discountPercentage?: number;
  rating: number;
  image: string;
}

export const newArrivals: Product[] = [
  {
    id: "p1",
    name: "T-shirt with Tape Details",
    slug: "t-shirt-tape-details",
    price: 120,
    rating: 4.5,
    image: "/images/p1-tshirt.jpg",
  },
  {
    id: "p2",
    name: "Skinny Fit Jeans",
    slug: "skinny-fit-jeans",
    price: 240,
    compareAtPrice: 260,
    discountPercentage: 20,
    rating: 3.5,
    image: "/images/p2-jeans.jpg",
  },
  {
    id: "p3",
    name: "Checkered Shirt",
    slug: "checkered-shirt",
    price: 180,
    rating: 4.5,
    image: "/images/p3-checkered.jpg",
  },
  {
    id: "p4",
    name: "Sleeve Striped T-shirt",
    slug: "sleeve-striped-t-shirt",
    price: 130,
    compareAtPrice: 160,
    discountPercentage: 30,
    rating: 4.5,
    image: "/images/p4-striped.jpg",
  }
];

export const topSelling: Product[] = [
  {
    id: "p5",
    name: "Vertical Striped Shirt",
    slug: "vertical-striped-shirt",
    price: 212,
    compareAtPrice: 232,
    discountPercentage: 20,
    rating: 5.0,
    image: "/images/p5-vert-striped.jpg",
  },
  {
    id: "p6",
    name: "Courage Graphic T-shirt",
    slug: "courage-graphic-t-shirt",
    price: 145,
    rating: 4.0,
    image: "/images/p6-graphic.jpg",
  },
  {
    id: "p7",
    name: "Loose Fit Bermuda Shorts",
    slug: "loose-fit-bermuda-shorts",
    price: 80,
    rating: 3.0,
    image: "/images/p7-shorts.jpg",
  },
  {
    id: "p8",
    name: "Faded Skinny Jeans",
    slug: "faded-skinny-jeans",
    price: 210,
    rating: 4.5,
    image: "/images/p8-faded-jeans.jpg",
  }
];

export const reviews = [
  {
    id: "r1",
    name: "Sarah M.",
    verified: true,
    rating: 5,
    text: "I'm blown away by the quality and style of the clothes I received from Shop.co. From casual wear to elegant dresses, every piece I've bought has exceeded my expectations."
  },
  {
    id: "r2",
    name: "Alex K.",
    verified: true,
    rating: 5,
    text: "Finding clothes that align with my personal style used to be a challenge until I discovered Shop.co. The range of options they offer is truly remarkable, catering to a variety of tastes and occasions."
  },
  {
    id: "r3",
    name: "James L.",
    verified: true,
    rating: 5,
    text: "As someone who's always on the lookout for unique fashion pieces, I'm thrilled to have stumbled upon Shop.co. The selection of clothes is not only diverse but also on-point with the latest trends."
  }
];
