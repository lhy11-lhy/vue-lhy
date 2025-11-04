// 购物车状态管理模块

// 购物车商品项
class CartItem {
  constructor(food, spiciness = null) {
    this.food = food;
    this.count = 1;
    this.spiciness = spiciness;
  }
}

// 购物车状态
const cartState = {
  items: [], // 购物车商品项数组
  totalPrice: 0, // 商品总价格
  totalCount: 0 // 商品总数量
};

// 购物车 mutations
const cartMutations = {
  // 添加商品到购物车
  ADD_TO_CART(state, { food, spiciness }) {
    // 检查商品是否已在购物车中
    const existingItem = state.items.find(item => item.food.id === food.id && item.spiciness === spiciness);
    
    if (existingItem) {
      // 如果商品已存在，增加数量
      existingItem.count++;
    } else {
      // 如果商品不存在，添加新的购物车项
      state.items.push(new CartItem(food, spiciness));
    }
    
    // 更新购物车统计信息
    updateCartStats(state);
  },
  
  // 从购物车移除商品
  REMOVE_FROM_CART(state, item) {
    const index = state.items.indexOf(item);
    if (index !== -1) {
      state.items.splice(index, 1);
      updateCartStats(state);
    }
  },
  
  // 更新商品数量
  UPDATE_ITEM_COUNT(state, { item, count }) {
    if (count <= 0) {
      // 如果数量为0或负数，移除商品
      cartMutations.REMOVE_FROM_CART(state, item);
    } else {
      // 更新商品数量
      item.count = count;
      updateCartStats(state);
    }
  },
  
  // 清空购物车
  CLEAR_CART(state) {
    state.items = [];
    updateCartStats(state);
  }
};

// 购物车 actions
const cartActions = {
  // 添加商品到购物车
  addToCart({ commit }, payload) {
    commit('ADD_TO_CART', payload);
  },
  
  // 从购物车移除商品
  removeFromCart({ commit }, item) {
    commit('REMOVE_FROM_CART', item);
  },
  
  // 更新商品数量
  updateItemCount({ commit }, payload) {
    commit('UPDATE_ITEM_COUNT', payload);
  },
  
  // 清空购物车
  clearCart({ commit }) {
    commit('CLEAR_CART');
  }
};

// 购物车 getters
const cartGetters = {
  // 获取购物车商品项
  cartItems: state => state.items,
  
  // 获取商品总价格
  totalPrice: state => state.totalPrice,
  
  // 获取商品总数量
  totalCount: state => state.totalCount,
  
  // 检查购物车是否为空
  isEmpty: state => state.items.length === 0
};

// 更新购物车统计信息
function updateCartStats(state) {
  state.totalPrice = state.items.reduce((total, item) => {
    return total + (item.food.price * item.count);
  }, 0);
  
  state.totalCount = state.items.reduce((total, item) => {
    return total + item.count;
  }, 0);
}

export default {
  state: cartState,
  mutations: cartMutations,
  actions: cartActions,
  getters: cartGetters
};
