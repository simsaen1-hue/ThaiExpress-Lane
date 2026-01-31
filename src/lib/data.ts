import type { ImagePlaceholder } from './placeholder-images';
import { PlaceHolderImages } from './placeholder-images';

const getImage = (id: string): ImagePlaceholder => 
  PlaceHolderImages.find(img => img.id === id) || PlaceHolderImages[0];

export type MenuCategoryName = 'Appetizers' | 'Main Courses' | 'Desserts' | 'Drinks';

export type MenuItem = {
  id: string;
  name: string;
  description: string;
  price: number;
  image: ImagePlaceholder;
  category: MenuCategoryName;
};

export type MenuCategory = {
  name: MenuCategoryName;
  items: MenuItem[];
};

export type Restaurant = {
  id: string;
  name: string;
  slug: string;
  cuisine: string;
  rating: number;
  deliveryTime: number;
  image: ImagePlaceholder;
  heroImage: ImagePlaceholder;
  menu: MenuCategory[];
};

export const restaurants: Restaurant[] = [
  {
    id: "1",
    name: "Baan Thai",
    slug: "baan-thai",
    cuisine: "Thai",
    rating: 4.8,
    deliveryTime: 25,
    image: getImage('restaurant-1'),
    heroImage: getImage('restaurant-1'),
    menu: [
      {
        name: "Appetizers",
        items: [
          { id: "101", name: "Spring Rolls", description: "Crispy fried vegetable spring rolls.", price: 90, image: getImage('menu-spring-rolls'), category: "Appetizers" },
        ],
      },
      {
        name: "Main Courses",
        items: [
          { id: "102", name: "Pad Thai", description: "Stir-fried rice noodles with shrimp, tofu, and peanuts.", price: 180, image: getImage('menu-pad-thai'), category: "Main Courses" },
          { id: "103", name: "Green Curry", description: "Spicy green curry with chicken and Thai eggplant.", price: 160, image: getImage('menu-green-curry'), category: "Main Courses" },
        ],
      },
      {
        name: "Desserts",
        items: [
          { id: "104", name: "Mango Sticky Rice", description: "Sweet sticky rice with fresh mango and coconut milk.", price: 120, image: getImage('menu-mango-sticky-rice'), category: "Desserts" },
        ],
      },
      {
        name: "Drinks",
        items: [],
      }
    ],
  },
  {
    id: "2",
    name: "Siam Spice",
    slug: "siam-spice",
    cuisine: "Thai",
    rating: 4.6,
    deliveryTime: 30,
    image: getImage('restaurant-2'),
    heroImage: getImage('restaurant-2'),
    menu: [
        {
            name: "Main Courses",
            items: [
              { id: "201", name: "Massaman Curry", description: "Rich, mild curry with beef, potatoes, and peanuts.", price: 200, image: getImage('menu-massaman-curry'), category: "Main Courses" },
              { id: "202", name: "Tom Yum Soup", description: "Hot and sour soup with shrimp and mushrooms.", price: 150, image: getImage('menu-tom-yum'), category: "Main Courses" },
            ],
        },
        {
            name: "Desserts",
            items: [
              { id: "203", name: "Mango Sticky Rice", description: "The classic Thai dessert.", price: 120, image: getImage('menu-mango-sticky-rice'), category: "Desserts" },
            ],
        }
    ]
  },
  {
    id: "3",
    name: "Urban Wok",
    slug: "urban-wok",
    cuisine: "Asian Fusion",
    rating: 4.7,
    deliveryTime: 20,
    image: getImage('restaurant-3'),
    heroImage: getImage('restaurant-3'),
    menu: []
  },
  {
    id: "4",
    name: "Green Curry House",
    slug: "green-curry-house",
    cuisine: "Thai",
    rating: 4.9,
    deliveryTime: 35,
    image: getImage('restaurant-4'),
    heroImage: getImage('restaurant-4'),
    menu: []
  },
  {
    id: "5",
    name: "Pasta Paradise",
    slug: "pasta-paradise",
    cuisine: "Italian",
    rating: 4.5,
    deliveryTime: 40,
    image: getImage('restaurant-5'),
    heroImage: getImage('restaurant-5'),
    menu: [
        {
            name: "Main Courses",
            items: [
                { id: "501", name: "Spaghetti Carbonara", description: "Creamy pasta with pancetta and parmesan.", price: 250, image: getImage('menu-spaghetti-carbonara'), category: "Main Courses" },
                { id: "502", name: "Margherita Pizza", description: "Classic pizza with tomato, mozzarella, and basil.", price: 220, image: getImage('menu-margherita-pizza'), category: "Main Courses" },
            ]
        }
    ]
  },
  {
    id: "6",
    name: "Sushi Central",
    slug: "sushi-central",
    cuisine: "Japanese",
    rating: 4.8,
    deliveryTime: 45,
    image: getImage('restaurant-6'),
    heroImage: getImage('restaurant-6'),
    menu: [
        {
            name: "Main Courses",
            items: [
                { id: "601", name: "Sushi Platter", description: "An assortment of our freshest sushi.", price: 550, image: getImage('menu-sushi-platter'), category: "Main Courses" },
                { id: "602", name: "Tonkotsu Ramen", description: "Rich pork broth ramen with chashu.", price: 230, image: getImage('menu-ramen'), category: "Main Courses" },
            ]
        }
    ]
  },
];

export const salesData = [
    { month: "Jan", total: Math.floor(Math.random() * 150000) + 30000 },
    { month: "Feb", total: Math.floor(Math.random() * 150000) + 30000 },
    { month: "Mar", total: Math.floor(Math.random() * 150000) + 30000 },
    { month: "Apr", total: Math.floor(Math.random() * 150000) + 30000 },
    { month: "May", total: Math.floor(Math.random() * 150000) + 30000 },
    { month: "Jun", total: Math.floor(Math.random() * 150000) + 30000 },
    { month: "Jul", total: Math.floor(Math.random() * 150000) + 30000 },
    { month: "Aug", total: Math.floor(Math.random() * 150000) + 30000 },
    { month: "Sep", total: Math.floor(Math.random() * 150000) + 30000 },
    { month: "Oct", total: Math.floor(Math.random() * 150000) + 30000 },
    { month: "Nov", total: Math.floor(Math.random() * 150000) + 30000 },
    { month: "Dec", total: Math.floor(Math.random() * 150000) + 30000 },
];

export type OrderStatus = 'Pending' | 'Preparing' | 'Out for Delivery' | 'Delivered' | 'Canceled';

export type DashboardOrder = {
  id: string;
  customer: string;
  email: string;
  total: number;
  status: OrderStatus;
  date: string;
  items: number;
};

export const dashboardOrders: DashboardOrder[] = [
  { id: "ORD001", customer: "John Doe", email: "john@example.com", total: 850, status: "Delivered", date: "2023-10-26", items: 3 },
  { id: "ORD002", customer: "Jane Smith", email: "jane@example.com", total: 450, status: "Delivered", date: "2023-10-26", items: 1 },
  { id: "ORD003", customer: "Bob Johnson", email: "bob@example.com", total: 1200, status: "Pending", date: "2023-10-27", items: 4 },
  { id: "ORD004", customer: "Alice Williams", email: "alice@example.com", total: 660, status: "Preparing", date: "2023-10-27", items: 2 },
  { id: "ORD005", customer: "Charlie Brown", email: "charlie@example.com", total: 500, status: "Canceled", date: "2023-10-28", items: 2 },
  { id: "ORD006", customer: "Diana Prince", email: "diana@example.com", total: 720, status: "Out for Delivery", date: "2023-10-28", items: 3 },
  { id: "ORD007", customer: "Bruce Wayne", email: "bruce@example.com", total: 2100, status: "Pending", date: "2023-10-28", items: 5 },
  { id: "ORD008", customer: "Clark Kent", email: "clark@example.com", total: 300, status: "Preparing", date: "2023-10-29", items: 1 },
];

export const recentOrders = dashboardOrders.slice(0, 5).map(({id, customer, status, total}) => ({id, customer, status, total}));

export type Order = {
  id: string;
  items: { menuItem: MenuItem; quantity: number }[];
  status: 'Order Placed' | 'Preparing' | 'Out for Delivery' | 'Delivered';
  estimatedDeliveryTime: Date;
}

export const orders: Order[] = [
    {
        id: '12345',
        items: [
            { menuItem: restaurants[0].menu[1].items[0], quantity: 1 },
            { menuItem: restaurants[0].menu[0].items[0], quantity: 2 },
        ],
        status: 'Out for Delivery',
        estimatedDeliveryTime: new Date(Date.now() + 15 * 60000) // 15 minutes from now
    }
];

export const sampleContentForModeration = [
  {
    id: 'rev1',
    type: 'review',
    content: 'The food was absolutely divine! Best Pad Thai I have ever had. The service was quick and friendly. Will be back!',
    author: 'Alice',
  },
  {
    id: 'rev2',
    type: 'review',
    content: 'This place is terrible. The manager was rude and the food was cold. I hate this restaurant and will tell everyone to avoid it.',
    author: 'Bob',
  },
  {
    id: 'menu1',
    type: 'menu_description',
    content: 'Our World-Famous "Fire-Breather" Curry. So spicy it might just be illegal!',
    author: 'Siam Spice',
  },
  {
    id: 'menu2',
    type: 'menu_description',
    content: 'A classic Tom Yum soup, with a rich broth of lemongrass, galangal, kaffir lime leaves, and chili.',
    author: 'Baan Thai',
  },
];
