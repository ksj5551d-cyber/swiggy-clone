export const foodCategories = [
  {
    id: 1,
    name: "Biryani",
    image: "https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?w=200&auto=format&fit=crop&q=80",
  },
  {
    id: 2,
    name: "Burgers",
    image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=200&auto=format&fit=crop&q=80",
  },
  {
    id: 3,
    name: "Pizza",
    image: "https://images.unsplash.com/photo-1513104890138-7c749659a591?w=200&auto=format&fit=crop&q=80",
  },
  {
    id: 4,
    name: "North Indian",
    image: "https://images.unsplash.com/photo-1588166524941-3bf61a9c41db?w=200&auto=format&fit=crop&q=80",
  },
  {
    id: 5,
    name: "Chinese",
    image: "https://images.unsplash.com/photo-1525755662778-989d0524087e?w=200&auto=format&fit=crop&q=80",
  },
  {
    id: 6,
    name: "South Indian",
    image: "https://images.unsplash.com/photo-1668236543090-82eba5ee5976?w=200&auto=format&fit=crop&q=80",
  },
  {
    id: 7,
    name: "Cakes & Bakery",
    image: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=200&auto=format&fit=crop&q=80",
  },
  {
    id: 8,
    name: "Ice Cream",
    image: "https://images.unsplash.com/photo-1560008511-11c63416e52d?w=200&auto=format&fit=crop&q=80",
  },
  {
    id: 9,
    name: "Rolls",
    image: "https://images.unsplash.com/photo-1626700051175-6518c4793f4f?w=200&auto=format&fit=crop&q=80",
  },
  {
    id: 10,
    name: "Healthy Food",
    image: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=200&auto=format&fit=crop&q=80",
  }
];

export const restaurants = [
  {
    id: "r1",
    name: "Pizza Hut",
    image: "https://images.unsplash.com/photo-1590947132387-155cc02f3212?w=600&auto=format&fit=crop&q=80",
    rating: 4.2,
    votes: "1K+",
    deliveryTime: "22 mins",
    distance: "2.5 km",
    costForTwo: 350,
    cuisines: ["Pizzas", "Italian", "Fast Food"],
    location: "Koramangala",
    offer: "50% OFF up to ₹100",
    offerCode: "WELCOME50",
    isVeg: false,
    featured: true,
    menu: [
      {
        category: "Recommended",
        items: [
          {
            id: "r1-m1",
            name: "Margherita Pizza",
            price: 249,
            description: "Classic delight with 100% real mozzarella cheese on a freshly baked crust.",
            image: "https://images.unsplash.com/photo-1604382354936-07c5d9983bd3?w=300&auto=format&fit=crop&q=80",
            isVeg: true,
            rating: 4.3,
            bestseller: true
          },
          {
            id: "r1-m2",
            name: "Chicken Supreme Pizza",
            price: 399,
            description: "Loaded with double chicken tikka, spicy chicken, onion, capsicum, and mushrooms.",
            image: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=300&auto=format&fit=crop&q=80",
            isVeg: false,
            rating: 4.5,
            bestseller: true
          }
        ]
      },
      {
        category: "Veg Pizzas",
        items: [
          {
            id: "r1-m3",
            name: "Country Feast Pizza",
            price: 299,
            description: "Topped with crunchy onions, capsicum, sweet corn, and mushrooms.",
            image: "https://images.unsplash.com/photo-1593560708920-61dd98c46a4e?w=300&auto=format&fit=crop&q=80",
            isVeg: true,
            rating: 4.1
          },
          {
            id: "r1-m4",
            name: "Paneer Soya Pizza",
            price: 329,
            description: "Spiced paneer, soya chunks, capsicum, and red paprika.",
            image: "https://images.unsplash.com/photo-1571407970349-bc81e7e96d47?w=300&auto=format&fit=crop&q=80",
            isVeg: true,
            rating: 4.0
          }
        ]
      },
      {
        category: "Sides & Beverages",
        items: [
          {
            id: "r1-m5",
            name: "Garlic Breadsticks",
            price: 129,
            description: "Baked garlic breadsticks served with creamy cheese dip.",
            image: "https://images.unsplash.com/photo-1544982503-9f984c14501a?w=300&auto=format&fit=crop&q=80",
            isVeg: true,
            rating: 4.4,
            bestseller: true
          },
          {
            id: "r1-m6",
            name: "Pepsi Cola 500ml",
            price: 60,
            description: "Chilled carbonated soft drink.",
            image: "https://images.unsplash.com/photo-1622483767028-3f66f32aef97?w=300&auto=format&fit=crop&q=80",
            isVeg: true,
            rating: 4.6
          }
        ]
      }
    ]
  },
  {
    id: "r2",
    name: "Biryani Blues",
    image: "https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?w=600&auto=format&fit=crop&q=80",
    rating: 4.5,
    votes: "2K+",
    deliveryTime: "30 mins",
    distance: "3.2 km",
    costForTwo: 400,
    cuisines: ["Biryani", "Hyderabadi", "Mughlai"],
    location: "Indiranagar",
    offer: "20% OFF | Use TRYNEW",
    offerCode: "TRYNEW",
    isVeg: false,
    featured: true,
    menu: [
      {
        category: "Recommended",
        items: [
          {
            id: "r2-m1",
            name: "Special Chicken Biryani",
            price: 349,
            description: "Succulent pieces of chicken cooked with aromatic basmati rice and special spices, served with raita.",
            image: "https://images.unsplash.com/photo-1633945274405-b6c8069047b0?w=300&auto=format&fit=crop&q=80",
            isVeg: false,
            rating: 4.6,
            bestseller: true
          },
          {
            id: "r2-m2",
            name: "Paneer Tikka Biryani",
            price: 299,
            description: "Fresh cottage cheese cubes marinated in tandoori spices and layered with long-grain basmati rice.",
            image: "https://images.unsplash.com/photo-1541832676-9b763b0239ab?w=300&auto=format&fit=crop&q=80",
            isVeg: true,
            rating: 4.2
          }
        ]
      },
      {
        category: "Main Course",
        items: [
          {
            id: "r2-m3",
            name: "Butter Chicken",
            price: 320,
            description: "Tandoori chicken pieces cooked in a rich, buttery, tomato-based gravy.",
            image: "https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?w=300&auto=format&fit=crop&q=80",
            isVeg: false,
            rating: 4.4,
            bestseller: true
          },
          {
            id: "r2-m4",
            name: "Garlic Naan",
            price: 60,
            description: "Soft Indian flatbread topped with minced garlic and butter.",
            image: "https://images.unsplash.com/photo-1601050690597-df056fb4ce78?w=300&auto=format&fit=crop&q=80",
            isVeg: true,
            rating: 4.5
          }
        ]
      }
    ]
  },
  {
    id: "r3",
    name: "Burger King",
    image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=600&auto=format&fit=crop&q=80",
    rating: 4.1,
    votes: "5K+",
    deliveryTime: "18 mins",
    distance: "1.8 km",
    costForTwo: 250,
    cuisines: ["Burgers", "American", "Fast Food"],
    location: "MG Road",
    offer: "40% OFF up to ₹80",
    offerCode: "STEALDEAL",
    isVeg: false,
    featured: false,
    menu: [
      {
        category: "Recommended",
        items: [
          {
            id: "r3-m1",
            name: "Crispy Veg Burger",
            price: 99,
            description: "Our signature crispy veg patty with lettuce and creamy mayonnaise in a toasted bun.",
            image: "https://images.unsplash.com/photo-1550547660-d9450f859349?w=300&auto=format&fit=crop&q=80",
            isVeg: true,
            rating: 4.0,
            bestseller: true
          },
          {
            id: "r3-m2",
            name: "Whopper Chicken Burger",
            price: 189,
            description: "Flame-grilled chicken patty, topped with tomatoes, fresh lettuce, pickles, and sliced onions.",
            image: "https://images.unsplash.com/photo-1606755962773-d324e0a13086?w=300&auto=format&fit=crop&q=80",
            isVeg: false,
            rating: 4.3,
            bestseller: true
          }
        ]
      },
      {
        category: "Sides & Shakes",
        items: [
          {
            id: "r3-m3",
            name: "Fries (Large)",
            price: 119,
            description: "Golden, crispy French fries lightly salted.",
            image: "https://images.unsplash.com/photo-1573080496219-bb080dd4f877?w=300&auto=format&fit=crop&q=80",
            isVeg: true,
            rating: 4.2
          },
          {
            id: "r3-m4",
            name: "Chocolate Shake",
            price: 139,
            description: "Creamy chocolate shake made with pure cocoa and premium milk cream.",
            image: "https://images.unsplash.com/photo-1572490122747-3968b75cc699?w=300&auto=format&fit=crop&q=80",
            isVeg: true,
            rating: 4.4
          }
        ]
      }
    ]
  },
  {
    id: "r4",
    name: "Nandhana Palace",
    image: "https://images.unsplash.com/photo-1626700051175-6518c4793f4f?w=600&auto=format&fit=crop&q=80",
    rating: 4.4,
    votes: "3K+",
    deliveryTime: "35 mins",
    distance: "4.5 km",
    costForTwo: 350,
    cuisines: ["Andhra", "South Indian", "Biryani"],
    location: "HSR Layout",
    offer: "₹100 OFF on orders above ₹399",
    offerCode: "ANDHRASPECIAL",
    isVeg: false,
    featured: true,
    menu: [
      {
        category: "Recommended",
        items: [
          {
            id: "r4-m1",
            name: "Andhra Special Chicken Biryani",
            price: 329,
            description: "Spicy and flavorful biryani made in authentic Andhra style with green chillies and native spices.",
            image: "https://images.unsplash.com/photo-1626700051175-6518c4793f4f?w=300&auto=format&fit=crop&q=80",
            isVeg: false,
            rating: 4.5,
            bestseller: true
          },
          {
            id: "r4-m2",
            name: "Nandhana Veg Meals",
            price: 219,
            description: "Traditional Andhra meal served with Rice, Pappu, Sambar, Rasam, Palya, Curd, and Special Ghee.",
            image: "https://images.unsplash.com/photo-1601050690597-df056fb4ce78?w=300&auto=format&fit=crop&q=80",
            isVeg: true,
            rating: 4.6,
            bestseller: true
          }
        ]
      },
      {
        category: "Starters",
        items: [
          {
            id: "r4-m3",
            name: "Guntur Chicken Dry",
            price: 269,
            description: "Deep fried chicken dry starter seasoned with highly pungent Guntur chillies.",
            image: "https://images.unsplash.com/photo-1608897013039-887f21d8c804?w=300&auto=format&fit=crop&q=80",
            isVeg: false,
            rating: 4.3
          },
          {
            id: "r4-m4",
            name: "Paneer Sholay Dry",
            price: 239,
            description: "Soft paneer cubes tossed in a fiery, sweet-and-sour spiced masala with green chillies.",
            image: "https://images.unsplash.com/photo-1599487488170-d11ec9c172f0?w=300&auto=format&fit=crop&q=80",
            isVeg: true,
            rating: 4.1
          }
        ]
      }
    ]
  },
  {
    id: "r5",
    name: "The Cake Shop",
    image: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=600&auto=format&fit=crop&q=80",
    rating: 4.6,
    votes: "800+",
    deliveryTime: "15 mins",
    distance: "1.2 km",
    costForTwo: 300,
    cuisines: ["Desserts", "Bakery", "Ice Cream"],
    location: "Koramangala",
    offer: "FREE Delivery | Above ₹200",
    offerCode: "FREEDEL",
    isVeg: true,
    featured: false,
    menu: [
      {
        category: "Pastries & Cakes",
        items: [
          {
            id: "r5-m1",
            name: "Choco Lava Cake",
            price: 89,
            description: "Warm chocolate cake with a delicious molten chocolate center.",
            image: "https://images.unsplash.com/photo-1606313564200-e75d5e30476c?w=300&auto=format&fit=crop&q=80",
            isVeg: true,
            rating: 4.7,
            bestseller: true
          },
          {
            id: "r5-m2",
            name: "Red Velvet Pastry",
            price: 119,
            description: "Layered sponge cake with cream cheese frosting and vibrant red crumbs.",
            image: "https://images.unsplash.com/photo-1616690710400-a16d146927c5?w=300&auto=format&fit=crop&q=80",
            isVeg: true,
            rating: 4.5,
            bestseller: false
          },
          {
            id: "r5-m3",
            name: "Black Forest Special (Half Kg)",
            price: 499,
            description: "Freshly whipped cream, chocolate flakes, and cherries layered inside chocolate cake sheets.",
            image: "https://images.unsplash.com/photo-1606890737304-57a1ca8a5b62?w=300&auto=format&fit=crop&q=80",
            isVeg: true,
            rating: 4.6,
            bestseller: true
          }
        ]
      }
    ]
  },
  {
    id: "r6",
    name: "Beijing Bites",
    image: "https://images.unsplash.com/photo-1525755662778-989d0524087e?w=600&auto=format&fit=crop&q=80",
    rating: 4.0,
    votes: "1.5K+",
    deliveryTime: "38 mins",
    distance: "3.8 km",
    costForTwo: 300,
    cuisines: ["Chinese", "Thai", "Asian"],
    location: "Indiranagar",
    offer: "10% OFF | Use PARTY",
    offerCode: "PARTY",
    isVeg: false,
    featured: false,
    menu: [
      {
        category: "Appetizers",
        items: [
          {
            id: "r6-m1",
            name: "Veg Spring Rolls",
            price: 169,
            description: "Deep fried golden wrapper rolls filled with shredded mixed vegetables and glass noodles.",
            image: "https://images.unsplash.com/photo-1544025162-d76694265947?w=300&auto=format&fit=crop&q=80",
            isVeg: true,
            rating: 4.1
          },
          {
            id: "r6-m2",
            name: "Chilli Chicken Dry",
            price: 249,
            description: "Spicy chicken bites tossed with bell peppers, green chillies, and soy sauce.",
            image: "https://images.unsplash.com/photo-1563379971899-660589a01cd3?w=300&auto=format&fit=crop&q=80",
            isVeg: false,
            rating: 4.3,
            bestseller: true
          }
        ]
      },
      {
        category: "Main Course Noodles & Rice",
        items: [
          {
            id: "r6-m3",
            name: "Schezwan Hakka Noodles Veg",
            price: 199,
            description: "Stir-fried noodles with crisp vegetables in a spicy home-style Schezwan paste.",
            image: "https://images.unsplash.com/photo-1585032226651-759b368d7246?w=300&auto=format&fit=crop&q=80",
            isVeg: true,
            rating: 4.0
          },
          {
            id: "r6-m4",
            name: "Chicken Fried Rice",
            price: 219,
            description: "Aromatic basmati rice tossed with shredded chicken, scrambled egg, and scallions.",
            image: "https://images.unsplash.com/photo-1603133872878-684f208fb84b?w=300&auto=format&fit=crop&q=80",
            isVeg: false,
            rating: 4.2,
            bestseller: true
          }
        ]
      }
    ]
  },
  {
    id: "r7",
    name: "Punjabi Rasoi",
    image: "https://images.unsplash.com/photo-1588166524941-3bf61a9c41db?w=600&auto=format&fit=crop&q=80",
    rating: 4.3,
    votes: "4K+",
    deliveryTime: "28 mins",
    distance: "2.1 km",
    costForTwo: 300,
    cuisines: ["North Indian", "Punjabi", "Thalis"],
    location: "Koramangala",
    offer: "30% OFF | Use WELCOME",
    offerCode: "WELCOME",
    isVeg: true,
    featured: true,
    menu: [
      {
        category: "Recommended",
        items: [
          {
            id: "r7-m1",
            name: "Paneer Butter Masala",
            price: 249,
            description: "Rich and creamy tomato onion cashew gravy with thick blocks of cottage cheese.",
            image: "https://images.unsplash.com/photo-1631452180519-c014fe946bc7?w=300&auto=format&fit=crop&q=80",
            isVeg: true,
            rating: 4.4,
            bestseller: true
          },
          {
            id: "r7-m2",
            name: "Dal Makhani",
            price: 199,
            description: "Black lentils slow-cooked overnight with cream, butter, and mild spices.",
            image: "https://images.unsplash.com/photo-1546833999-b9f581a1996d?w=300&auto=format&fit=crop&q=80",
            isVeg: true,
            rating: 4.5,
            bestseller: true
          }
        ]
      },
      {
        category: "Breads",
        items: [
          {
            id: "r7-m3",
            name: "Butter Roti",
            price: 30,
            description: "Whole wheat baked flatbread with generous butter.",
            image: "https://images.unsplash.com/photo-1505253716362-afaea1d3d1af?w=300&auto=format&fit=crop&q=80",
            isVeg: true,
            rating: 4.2
          },
          {
            id: "r7-m4",
            name: "Lachha Paratha",
            price: 50,
            description: "Multi-layered crispy wheat bread baked in clay oven.",
            image: "https://images.unsplash.com/photo-1601050690597-df056fb4ce78?w=300&auto=format&fit=crop&q=80",
            isVeg: true,
            rating: 4.3
          }
        ]
      }
    ]
  },
  {
    id: "r8",
    name: "Subway",
    image: "https://images.unsplash.com/photo-1509722747041-616f39b57569?w=600&auto=format&fit=crop&q=80",
    rating: 4.3,
    votes: "6K+",
    deliveryTime: "20 mins",
    distance: "1.5 km",
    costForTwo: 250,
    cuisines: ["Salads", "Healthy Food", "Fast Food"],
    location: "MG Road",
    offer: "Flat ₹50 OFF",
    offerCode: "SUBWAY50",
    isVeg: false,
    featured: false,
    menu: [
      {
        category: "Sandwiches & Subs",
        items: [
          {
            id: "r8-m1",
            name: "Paneer Tikka Sub (6 inch)",
            price: 189,
            description: "Traditional paneer tikka cubes with fresh greens and dressing choices in freshly baked bread.",
            image: "https://images.unsplash.com/photo-1509722747041-616f39b57569?w=300&auto=format&fit=crop&q=80",
            isVeg: true,
            rating: 4.2,
            bestseller: true
          },
          {
            id: "r8-m2",
            name: "Roasted Chicken Strip Sub (6 inch)",
            price: 219,
            description: "Classic roasted chicken strips with custom veggies and choice of sauces.",
            image: "https://images.unsplash.com/photo-1509722747041-616f39b57569?w=300&auto=format&fit=crop&q=80",
            isVeg: false,
            rating: 4.4,
            bestseller: true
          }
        ]
      }
    ]
  }
];

export const cities = [
  "Bangalore",
  "Mumbai",
  "Delhi NCR",
  "Hyderabad",
  "Pune",
  "Chennai",
  "Kolkata",
  "Ahmedabad",
  "Chandigarh",
  "Dharamshala"
];
