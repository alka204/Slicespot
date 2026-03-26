export const categories = [
  { id: 'pizza', name: 'Pizza', emoji: '🍕', image: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?w=400' },
  { id: 'burger', name: 'Burger', emoji: '🍔', image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=400' },
  { id: 'pasta', name: 'Pasta', emoji: '🍝', image: 'https://images.unsplash.com/photo-1551183053-bf91a1d81141?w=400' },
  { id: 'drinks', name: 'Drinks', emoji: '🥤', image: 'https://images.unsplash.com/photo-1544145945-f90425340c7e?w=400' },
  { id: 'desserts', name: 'Desserts', emoji: '🍰', image: 'https://images.unsplash.com/photo-1488477181946-6428a0291777?w=400' },
];

export const restaurants = [
  { id: '1', name: 'Pizza Palace', category: 'pizza', rating: 4.5, deliveryTime: '25-35 min', image: 'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=600', address: '123 Main St' },
  { id: '2', name: 'Burger Bistro', category: 'burger', rating: 4.2, deliveryTime: '20-30 min', image: 'https://images.unsplash.com/photo-1552566626-52f8b828add9?w=600', address: '456 Oak Ave' },
  { id: '3', name: 'Pasta Paradise', category: 'pasta', rating: 4.8, deliveryTime: '30-40 min', image: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=600', address: '789 Pine Rd' },
  { id: '4', name: 'Slice & Dice', category: 'pizza', rating: 4.6, deliveryTime: '25-35 min', image: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=600', address: '321 Elm St' },
  { id: '5', name: 'Sweet Indulgence', category: 'desserts', rating: 4.9, deliveryTime: '15-25 min', image: 'https://images.unsplash.com/photo-1559925393-8be0ec4767c8?w=600', address: '555 Maple Dr' },
  { id: '6', name: 'Juice Junction', category: 'drinks', rating: 4.4, deliveryTime: '10-20 min', image: 'https://images.unsplash.com/photo-1534353473418-4cfa6c56fd38?w=600', address: '999 Berry Ln' },
];

export const getMenuByRestaurant = (restaurantId) => {
  const menus = {
    '1': [
      { id: 'p1', name: 'Margherita', price: 12.99, description: 'Tomato, mozzarella, basil', image: 'https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=400', category: 'pizza' },
      { id: 'p2', name: 'Pepperoni', price: 14.99, description: 'Pepperoni, mozzarella, tomato sauce', image: 'https://images.unsplash.com/photo-1628840042765-356cda07504e?w=400', category: 'pizza' },
      { id: 'p3', name: 'BBQ Chicken', price: 15.99, description: 'BBQ sauce, chicken, red onion', image: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=400', category: 'pizza' },
      { id: 'p4', name: 'Vegetarian', price: 13.99, description: 'Bell peppers, olives, mushrooms', image: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?w=400', category: 'pizza' },
    ],
    '2': [
      { id: 'b1', name: 'Classic Cheeseburger', price: 9.99, description: 'Beef patty, cheese, lettuce, tomato', image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=400', category: 'burger' },
      { id: 'b2', name: 'Double Bacon', price: 12.99, description: 'Double patty, bacon, cheese', image: 'https://images.unsplash.com/photo-1553979459-d2229ba7433b?w=400', category: 'burger' },
      { id: 'b3', name: 'Veggie Burger', price: 10.99, description: 'Plant-based patty, avocado', image: 'https://images.unsplash.com/photo-1594212699903-ec8a3eca50f5?w=400', category: 'burger' },
    ],
    '3': [
      { id: 'pa1', name: 'Spaghetti Bolognese', price: 13.99, description: 'Beef ragù, parmesan', image: 'https://images.unsplash.com/photo-1473093295043-cdd812d0e601?w=400', category: 'pasta' },
      { id: 'pa2', name: 'Fettuccine Alfredo', price: 14.99, description: 'Cream, parmesan, garlic', image: 'https://images.unsplash.com/photo-1563379926898-05f4575a45d8?w=400', category: 'pasta' },
      { id: 'pa3', name: 'Penne Arrabiata', price: 12.99, description: 'Spicy tomato sauce', image: 'https://images.unsplash.com/photo-1621996346565-e3dbc646d9a9?w=400', category: 'pasta' },
    ],
    '4': [
      { id: 'p5', name: 'Hawaiian', price: 14.99, description: 'Ham, pineapple, mozzarella', image: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=400', category: 'pizza' },
      { id: 'p6', name: 'Meat Lovers', price: 16.99, description: 'Pepperoni, sausage, bacon, ham', image: 'https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=400', category: 'pizza' },
    ],
    '5': [
      { id: 'd1', name: 'Chocolate Cake', price: 7.99, description: 'Rich chocolate layered cake', image: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=400', category: 'desserts' },
      { id: 'd2', name: 'Tiramisu', price: 8.99, description: 'Espresso-soaked ladyfingers, mascarpone', image: 'https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?w=400', category: 'desserts' },
    ],
    '6': [
      { id: 'dr1', name: 'Fresh Orange Juice', price: 4.99, description: 'Freshly squeezed oranges', image: 'https://images.unsplash.com/photo-1621506289937-a8e4df240d0b?w=400', category: 'drinks' },
      { id: 'dr2', name: 'Mango Smoothie', price: 5.99, description: 'Mango, yogurt, honey', image: 'https://images.unsplash.com/photo-1623065422902-30a2d299bbe4?w=400', category: 'drinks' },
    ],
  };
  return menus[restaurantId] || menus['1'];
};
