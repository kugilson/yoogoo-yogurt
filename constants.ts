
import { Product, ProductCategory, YogurtBase, YogurtSize, Topping, Reward, MembershipTier } from './types';

export const MOCK_PRODUCTS: Product[] = [
  // 1. Fresh Fruit Yogurt Smoothie
  {
    id: 's_straw',
    name: 'Strawberry Yogurt Smoothie',
    description: 'Fresh strawberries blended with premium yogurt.',
    price: 18.90,
    category: ProductCategory.SMOOTHIE_FRUIT,
    image: 'https://images.unsplash.com/photo-1598155523122-38423bb4d6c1?w=800&auto=format&fit=crop&q=60',
    isPopular: true
  },
  {
    id: 's_passion',
    name: 'Passion Fruit Yogurt Smoothie',
    description: 'Tangy and sweet passion fruit delight.',
    price: 18.90,
    category: ProductCategory.SMOOTHIE_FRUIT,
    image: 'https://images.unsplash.com/photo-1536304993881-ff000997fb50?w=800&auto=format&fit=crop&q=60',
    isPopular: false
  },
  {
    id: 's_mango',
    name: 'Mango Yogurt Smoothie',
    description: 'Rich tropical mango flavor.',
    price: 18.90,
    category: ProductCategory.SMOOTHIE_FRUIT,
    image: 'https://images.unsplash.com/photo-1623065422902-30a2d299bbe4?w=800&auto=format&fit=crop&q=60',
    isPopular: false
  },
  {
    id: 's_dragon',
    name: 'Dragon Fruit Yogurt Smoothie',
    description: 'Vibrant and refreshing dragon fruit.',
    price: 18.90,
    category: ProductCategory.SMOOTHIE_FRUIT,
    image: 'https://images.unsplash.com/photo-1620916566398-39f1143ab7be?w=800&auto=format&fit=crop&q=60',
    isPopular: false
  },
  {
    id: 's_avo',
    name: 'Avocado Yogurt Smoothie',
    description: 'Creamy avocado perfection.',
    price: 19.90,
    category: ProductCategory.SMOOTHIE_FRUIT,
    image: 'https://images.unsplash.com/photo-1603569283847-aa295f0d016a?w=800&auto=format&fit=crop&q=60',
    isPopular: true
  },
  {
    id: 's_grape',
    name: 'Green Grape Yogurt Smoothie',
    description: 'Refreshing green grapes blended with yogurt.',
    price: 17.90,
    category: ProductCategory.SMOOTHIE_FRUIT,
    image: 'https://images.unsplash.com/photo-1596362601603-b74f6f16c7eb?w=800&auto=format&fit=crop&q=60',
    isPopular: true
  },

  // 2. Energy Grains Yogurt Smoothies
  {
    id: 'g_purple',
    name: 'Purple Rice Yogurt Smoothie',
    description: 'Chewy purple rice for a satisfying texture.',
    price: 16.90,
    category: ProductCategory.SMOOTHIE_GRAINS,
    image: 'https://images.unsplash.com/photo-1594489814125-1e35d214a428?w=800&auto=format&fit=crop&q=60',
    isPopular: true
  },

  // 3. Yogurt Milk Shake
  {
    id: 'm_hawthorn',
    name: 'Hawthorn Milkshake',
    description: 'Sweet and sour hawthorn berry blend.',
    price: 18.90,
    category: ProductCategory.MILKSHAKE,
    image: 'https://images.unsplash.com/photo-1579954115545-a95591f28bfc?w=800&auto=format&fit=crop&q=60',
    isPopular: true
  },
  {
    id: 'm_lotus',
    name: 'Lotus Biscoff Milkshake',
    description: 'Caramelized biscuit milkshake.',
    price: 18.90,
    category: ProductCategory.MILKSHAKE,
    image: 'https://images.unsplash.com/photo-1572490122747-3968b75cc699?w=800&auto=format&fit=crop&q=60',
    isPopular: false
  },
  {
    id: 'm_black',
    name: 'Blackcurrant Milkshake',
    description: 'Rich berry flavor.',
    price: 18.90,
    category: ProductCategory.MILKSHAKE,
    image: 'https://images.unsplash.com/photo-1601642289906-8c467a807d9f?w=800&auto=format&fit=crop&q=60',
    isPopular: false
  },
  {
    id: 'm_oreo',
    name: 'Oreo Milkshake',
    description: 'Classic cookies and cream.',
    price: 18.90,
    category: ProductCategory.MILKSHAKE,
    image: 'https://images.unsplash.com/photo-1572490122747-3968b75cc699?w=800&auto=format&fit=crop&q=60',
    isPopular: true
  },

  // 4. Cold Brew Tea
  {
    id: 't_plum',
    name: 'Preserved Plum Lemon Tea',
    description: 'Zesty lemon with salty plum.',
    price: 10.90,
    category: ProductCategory.TEA,
    image: 'https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?w=800&auto=format&fit=crop&q=60',
    isPopular: false
  },
  {
    id: 't_grape',
    name: 'Green Grape Lychee Tea',
    description: 'Fruity and fragrant tea blend.',
    price: 13.90,
    category: ProductCategory.TEA,
    image: 'https://images.unsplash.com/photo-1621263764928-df1444c5e859?w=800&auto=format&fit=crop&q=60',
    isPopular: false
  },
  {
    id: 't_straw',
    name: 'Strawberry Lemon Iced Tea',
    description: 'Sweet strawberries meets refreshing lemon.',
    price: 13.90,
    category: ProductCategory.TEA,
    image: 'https://images.unsplash.com/photo-1499638673689-79a0b5115d87?w=800&auto=format&fit=crop&q=60',
    isPopular: false
  },

  // 5. Yogurt Fruit Bowl
  {
    id: 'b_straw',
    name: 'Strawberry Flavor Fruit Bowl',
    description: 'Freshly made with 10 seasonal fruits.',
    price: null, // Price to be determined
    category: ProductCategory.YOGURT_BOWL,
    image: 'https://images.unsplash.com/photo-1511690656952-34342d5c2899?w=800&auto=format&fit=crop&q=60',
    isPopular: true
  },
  {
    id: 'b_cara',
    name: 'Caramel Flavor Fruit Bowl',
    description: 'Freshly made with 10 seasonal fruits.',
    price: null, // Price to be determined
    category: ProductCategory.YOGURT_BOWL,
    image: 'https://images.unsplash.com/photo-1488477181946-6428a0291777?w=800&auto=format&fit=crop&q=60',
    isPopular: false
  },
  {
    id: 'b_grape',
    name: 'Grape Jasmine Flavor Fruit Bowl',
    description: 'Freshly made with 10 seasonal fruits.',
    price: null, // Price to be determined
    category: ProductCategory.YOGURT_BOWL,
    image: 'https://images.unsplash.com/photo-1571212515416-f63144677704?w=800&auto=format&fit=crop&q=60',
    isPopular: false
  },

  // 6. CROFFLE
  {
    id: 'c_orig',
    name: 'Original Croffle',
    description: 'Classic crispy croissant waffle.',
    price: 10.90,
    category: ProductCategory.CROFFLE,
    image: 'https://images.unsplash.com/photo-1550950158-d0d960dff51b?w=800&auto=format&fit=crop&q=60',
    isPopular: false
  },
  {
    id: 'c_nutella',
    name: 'Nutella Peanut Croffle',
    description: 'Topped with rich Nutella and crushed peanuts.',
    price: 14.90,
    category: ProductCategory.CROFFLE,
    image: 'https://images.unsplash.com/photo-1620921008139-44d4715dc6f9?w=800&auto=format&fit=crop&q=60',
    isPopular: false
  },
  {
    id: 'c_choc',
    name: 'Chocolate Cheese Croffle',
    description: 'Savory cheese meets sweet chocolate.',
    price: 14.90,
    category: ProductCategory.CROFFLE,
    image: 'https://images.unsplash.com/photo-1606890737304-57a1ca8a5b62?w=800&auto=format&fit=crop&q=60',
    isPopular: false
  },
  {
    id: 'c_kinako',
    name: 'Kinako Croffle',
    description: 'Japanese roasted soybean flour topping.',
    price: 14.90,
    category: ProductCategory.CROFFLE,
    image: 'https://images.unsplash.com/photo-1533038590840-1cde6e668a91?w=800&auto=format&fit=crop&q=60',
    isPopular: false
  },
  {
    id: 'c_tira',
    name: 'Tiramisu Croffle',
    description: 'Coffee infused delight.',
    price: 14.90,
    category: ProductCategory.CROFFLE,
    image: 'https://images.unsplash.com/photo-1551326844-46c53e020215?w=800&auto=format&fit=crop&q=60',
    isPopular: false
  },
  {
    id: 'c_lotus',
    name: 'Lotus Biscoff Croffle',
    description: 'Crumbled Biscoff cookies.',
    price: 14.90,
    category: ProductCategory.CROFFLE,
    image: 'https://images.unsplash.com/photo-1630406145398-4f8102377c74?w=800&auto=format&fit=crop&q=60',
    isPopular: false
  },
  {
    id: 'c_straw',
    name: 'Strawberry Croffle',
    description: 'Fresh strawberries and cream.',
    price: 16.90,
    category: ProductCategory.CROFFLE,
    image: 'https://images.unsplash.com/photo-1550617931-e17a7b70dce2?w=800&auto=format&fit=crop&q=60',
    isPopular: false
  },
  {
    id: 'c_mango',
    name: 'Mango Croffle',
    description: 'Fresh mango chunks.',
    price: 16.90,
    category: ProductCategory.CROFFLE,
    image: 'https://images.unsplash.com/photo-1596797038530-2c107229654b?w=800&auto=format&fit=crop&q=60',
    isPopular: false
  },
  {
    id: 'c_blue',
    name: 'Blueberry Croffle',
    description: 'Fresh blueberries.',
    price: 16.90,
    category: ProductCategory.CROFFLE,
    image: 'https://images.unsplash.com/photo-1627042633145-b780d842ba45?w=800&auto=format&fit=crop&q=60',
    isPopular: false
  },
  {
    id: 'c_oreo',
    name: 'Oreo Croffle',
    description: 'Oreo crumbs and cream.',
    price: 14.90,
    category: ProductCategory.CROFFLE,
    image: 'https://images.unsplash.com/photo-1534432182912-63863115e106?w=800&auto=format&fit=crop&q=60',
    isPopular: false
  }
];

export const TIER_CONFIG: Record<MembershipTier, { minPoints: number; discount: number; color: string; benefits: string[] }> = {
  Regular: {
    minPoints: 0,
    discount: 0,
    color: 'bg-gray-500',
    benefits: ['Earn 1pt per RM1 spend']
  },
  Silver: {
    minPoints: 1000,
    discount: 0.05,
    color: 'bg-slate-400',
    benefits: ['5% Discount', 'Earn 1pt per RM1 spend']
  },
  Gold: {
    minPoints: 2000,
    discount: 0.10,
    color: 'bg-yellow-500',
    benefits: ['10% Discount', 'Free Birthday Gift', 'Earn 1.5pts per RM1 spend']
  },
  Platinum: {
    minPoints: 5000,
    discount: 0.15,
    color: 'bg-slate-800',
    benefits: ['15% Discount', 'Priority Access', 'Dedicated Support', 'Earn 2pts per RM1 spend']
  }
};

export const REWARDS_CATALOG: Reward[] = [
  {
    id: 'r1',
    name: 'Free Topping',
    description: 'Add any fruit or nut topping to your bowl.',
    cost: 200,
    type: 'FREE_ITEM',
    value: 2.00
  },
  {
    id: 'r2',
    name: 'RM 5 Voucher',
    description: 'Get RM 5 off your next order.',
    cost: 500,
    type: 'DISCOUNT',
    value: 5.00
  },
  {
    id: 'r3',
    name: 'Free Classic Yogurt',
    description: 'Redeem one small Original Yogurt.',
    cost: 1000,
    type: 'FREE_ITEM',
    value: 12.90
  },
  {
    id: 'r4',
    name: 'RM 20 Voucher',
    description: 'Get RM 20 off for orders above RM 50.',
    cost: 1800,
    type: 'DISCOUNT',
    value: 20.00
  }
];

// Customizer Data
export const CUSTOMIZER_DATA = {
  bases: [
    { id: 'original', name: 'Original', description: 'Smooth & Creamy' },
    { id: 'greek', name: 'Greek Yogurt', description: 'Thick & Protein-rich' },
    { id: 'plant', name: 'Plant-Based', description: 'Coconut & Soy Blend' }
  ] as YogurtBase[],
  
  sizes: [
    { id: 's', name: 'Small', price: 12.90, volume: '250g' },
    { id: 'm', name: 'Medium', price: 16.90, volume: '350g' },
    { id: 'l', name: 'Large', price: 19.90, volume: '500g' }
  ] as YogurtSize[],

  toppings: [
    { id: 't_straw', name: 'Strawberry', price: 1.50, type: 'fruit' },
    { id: 't_blue', name: 'Blueberry', price: 1.50, type: 'fruit' },
    { id: 't_mango', name: 'Mango', price: 1.50, type: 'fruit' },
    { id: 't_banana', name: 'Banana', price: 1.50, type: 'fruit' },
    { id: 't_almond', name: 'Almond', price: 2.00, type: 'nut' },
    { id: 't_walnut', name: 'Walnut', price: 2.00, type: 'nut' },
    { id: 't_chia', name: 'Chia Seed', price: 2.00, type: 'nut' },
    { id: 't_honey', name: 'Honey', price: 1.00, type: 'sauce' },
    { id: 't_choc', name: 'Choco Sauce', price: 1.00, type: 'sauce' },
    { id: 't_cara', name: 'Caramel', price: 1.00, type: 'sauce' },
  ] as Topping[]
};
