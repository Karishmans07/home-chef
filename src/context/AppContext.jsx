import { createContext, useContext, useMemo, useState, useCallback } from 'react';
import { DISHES } from '../data/dishes';
import { CHEFS } from '../data/chefs';
import { INITIAL_ORDERS, ORDER_STAGES } from '../data/orders';
import { INITIAL_CUSTOMERS } from '../data/customers';
import { useLocalStorage } from '../hooks/useLocalStorage';
import { generateOrderNumber } from '../utils/formatters';

const AppContext = createContext(null);

const FREE_DELIVERY_THRESHOLD = 999;
const STANDARD_DELIVERY_FEE = 45;

export function AppProvider({ children }) {
  const [dishes, setDishes] = useLocalStorage('dishes', DISHES);
  const [chefs, setChefs] = useLocalStorage('chefs', CHEFS);
  const [orders, setOrders] = useLocalStorage('orders', INITIAL_ORDERS);
  const [customers, setCustomers] = useLocalStorage('customers', INITIAL_CUSTOMERS);
  const [user, setUser] = useLocalStorage('auth_user', null);
  const [wishlistIds, setWishlistIds] = useLocalStorage('wishlist', ['dish-awadhi-biryani', 'dish-mysore-pak']);
  const [followedChefIds, setFollowedChefIds] = useLocalStorage('followed_chefs', ['chef-meenakshi']);
  const [cart, setCart] = useLocalStorage('cart', [
    { dishId: 'dish-chepauk-korma', quantity: 1 },
  ]);
  const [newsletterList, setNewsletterList] = useLocalStorage('newsletter', []);
  const [toasts, setToasts] = useState([]);

  // Toast helpers
  const dismissToast = useCallback((id) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  const showToast = useCallback(
    ({ title, message = '', type = 'success', duration = 4200 }) => {
      const id = `toast-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
      setToasts((prev) => [...prev.slice(-3), { id, title, message, type }]);
      if (duration > 0) {
        window.setTimeout(() => {
          dismissToast(id);
        }, duration);
      }
    },
    [dismissToast]
  );

  // Auth actions (Frontend Demo Simulation)
  const demoLogin = useCallback(
    (role = 'customer') => {
      if (role === 'chef') {
        const chefUser = {
          id: 'chef-meenakshi',
          name: 'Chef Meenakshi Sundaram',
          email: 'meenakshi@homechef.demo',
          phone: '+91 98400 71234',
          city: 'Chennai',
          role: 'chef',
          chefId: 'chef-meenakshi',
          addresses: [],
        };
        setUser(chefUser);
        showToast({
          title: 'Signed in as Home Chef (Demo)',
          message: 'Welcome back, Chef Meenakshi Sundaram.',
        });
        return chefUser;
      }

      if (role === 'admin') {
        const adminUser = {
          id: 'admin-1',
          name: 'Aarav Nambiar (Curator)',
          email: 'curator@homechef.demo',
          phone: '+91 99000 10001',
          city: 'Bengaluru',
          role: 'admin',
          addresses: [],
        };
        setUser(adminUser);
        showToast({
          title: 'Signed in as Marketplace Admin (Demo)',
          message: 'Full curation & management controls unlocked.',
        });
        return adminUser;
      }

      const defaultCustomer = customers[0];
      const custUser = {
        ...defaultCustomer,
        role: 'customer',
      };
      setUser(custUser);
      showToast({
        title: 'Signed in (Demo Mode)',
        message: `Welcome back, ${custUser.name}.`,
      });
      return custUser;
    },
    [customers, setUser, showToast]
  );

  const login = useCallback(
    ({ email, role = 'customer' }) => {
      if (role === 'chef') {
        return demoLogin('chef');
      }
      if (role === 'admin') {
        return demoLogin('admin');
      }
      const existing = customers.find(
        (c) => c.email.toLowerCase() === String(email).trim().toLowerCase()
      );
      if (existing) {
        const logged = { ...existing, role: 'customer' };
        setUser(logged);
        showToast({ title: 'Welcome back', message: `Signed in as ${logged.name} (Demo)` });
        return logged;
      }
      const newGuest = {
        id: `cust-${Date.now()}`,
        name: email.split('@')[0].replace(/[._-]/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase()),
        email,
        phone: '+91 98765 43210',
        city: 'Bengaluru',
        role: 'customer',
        status: 'Active',
        joinedAt: new Date().toISOString().slice(0, 10),
        ordersCount: 0,
        totalSpent: 0,
        addresses: [
          {
            id: `addr-${Date.now()}`,
            label: 'Home',
            recipient: email.split('@')[0],
            phone: '+91 98765 43210',
            line: '12, Lavelle Road, Bengaluru 560001',
            isDefault: true,
          },
        ],
      };
      setCustomers((prev) => [newGuest, ...prev]);
      setUser(newGuest);
      showToast({ title: 'Signed in (Demo)', message: `Logged in as ${newGuest.name}.` });
      return newGuest;
    },
    [customers, demoLogin, setCustomers, setUser, showToast]
  );

  const signup = useCallback(
    ({ name, email, phone, city = 'Bengaluru' }) => {
      const created = {
        id: `cust-${Date.now()}`,
        name: name.trim(),
        email: email.trim(),
        phone: phone.trim(),
        city,
        role: 'customer',
        status: 'Active',
        joinedAt: new Date().toISOString().slice(0, 10),
        ordersCount: 0,
        totalSpent: 0,
        addresses: [
          {
            id: `addr-${Date.now()}`,
            label: 'Home',
            recipient: name.trim(),
            phone: phone.trim(),
            line: `24, Residency Road, ${city}`,
            isDefault: true,
          },
        ],
      };
      setCustomers((prev) => [created, ...prev]);
      setUser(created);
      showToast({
        title: 'Account created (Demo)',
        message: `Welcome to HOME CHEF, ${created.name}.`,
      });
      return created;
    },
    [setCustomers, setUser, showToast]
  );

  const logout = useCallback(() => {
    setUser(null);
    showToast({ title: 'Signed out', message: 'You have been signed out of demo mode.', type: 'info' });
  }, [setUser, showToast]);

  const updateProfile = useCallback(
    (updates) => {
      setUser((prev) => {
        if (!prev) return prev;
        const next = { ...prev, ...updates };
        if (prev.role === 'customer') {
          setCustomers((cPrev) => cPrev.map((c) => (c.id === prev.id ? { ...c, ...updates } : c)));
        }
        return next;
      });
      showToast({ title: 'Profile updated', message: 'Your changes have been saved locally.' });
    },
    [setCustomers, setUser, showToast]
  );

  const addAddress = useCallback(
    (address) => {
      const newAddr = {
        ...address,
        id: `addr-${Date.now()}`,
        isDefault: !user?.addresses?.length || Boolean(address.isDefault),
      };
      setUser((prev) => {
        if (!prev) return prev;
        const current = prev.addresses || [];
        const updatedList = newAddr.isDefault
          ? current.map((a) => ({ ...a, isDefault: false }))
          : current;
        const addresses = [...updatedList, newAddr];
        if (prev.role === 'customer') {
          setCustomers((cPrev) => cPrev.map((c) => (c.id === prev.id ? { ...c, addresses } : c)));
        }
        return { ...prev, addresses };
      });
      showToast({ title: 'Address saved', message: `${address.label} added to your address book.` });
    },
    [setCustomers, setUser, showToast, user?.addresses?.length]
  );

  const deleteAddress = useCallback(
    (addressId) => {
      setUser((prev) => {
        if (!prev) return prev;
        const filtered = (prev.addresses || []).filter((a) => a.id !== addressId);
        if (filtered.length > 0 && !filtered.some((a) => a.isDefault)) {
          filtered[0] = { ...filtered[0], isDefault: true };
        }
        if (prev.role === 'customer') {
          setCustomers((cPrev) =>
            cPrev.map((c) => (c.id === prev.id ? { ...c, addresses: filtered } : c))
          );
        }
        return { ...prev, addresses: filtered };
      });
      showToast({ title: 'Address removed', type: 'info' });
    },
    [setCustomers, setUser, showToast]
  );

  const setDefaultAddress = useCallback(
    (addressId) => {
      setUser((prev) => {
        if (!prev) return prev;
        const addresses = (prev.addresses || []).map((a) => ({
          ...a,
          isDefault: a.id === addressId,
        }));
        if (prev.role === 'customer') {
          setCustomers((cPrev) => cPrev.map((c) => (c.id === prev.id ? { ...c, addresses } : c)));
        }
        return { ...prev, addresses };
      });
      showToast({ title: 'Default address updated' });
    },
    [setCustomers, setUser, showToast]
  );

  // Wishlist actions
  const toggleWishlist = useCallback(
    (dishId) => {
      const dish = dishes.find((d) => d.id === dishId);
      setWishlistIds((prev) => {
        const exists = prev.includes(dishId);
        if (exists) {
          showToast({
            title: 'Removed from Wishlist',
            message: dish ? dish.name : '',
            type: 'info',
          });
          return prev.filter((id) => id !== dishId);
        }
        showToast({
          title: 'Saved to Wishlist',
          message: dish ? dish.name : '',
        });
        return [...prev, dishId];
      });
    },
    [dishes, setWishlistIds, showToast]
  );

  const isWishlisted = useCallback((dishId) => wishlistIds.includes(dishId), [wishlistIds]);

  // Follow chef actions
  const toggleFollowChef = useCallback(
    (chefId) => {
      const chef = chefs.find((c) => c.id === chefId);
      const isFollowing = followedChefIds.includes(chefId);
      setFollowedChefIds((prev) =>
        isFollowing ? prev.filter((id) => id !== chefId) : [...prev, chefId]
      );
      setChefs((prev) =>
        prev.map((c) =>
          c.id === chefId
            ? { ...c, followers: Math.max(0, c.followers + (isFollowing ? -1 : 1)) }
            : c
        )
      );
      showToast({
        title: isFollowing ? 'Unfollowed Chef' : 'Following Chef',
        message: chef ? chef.name : '',
        type: isFollowing ? 'info' : 'success',
      });
    },
    [chefs, followedChefIds, setChefs, setFollowedChefIds, showToast]
  );

  // Cart actions
  const addToCart = useCallback(
    (dishId, quantity = 1) => {
      const dish = dishes.find((d) => d.id === dishId);
      if (!dish) return;
      setCart((prev) => {
        const existing = prev.find((item) => item.dishId === dishId);
        if (existing) {
          return prev.map((item) =>
            item.dishId === dishId ? { ...item, quantity: item.quantity + quantity } : item
          );
        }
        return [...prev, { dishId, quantity }];
      });
      showToast({
        title: 'Added to Cart',
        message: `${quantity} × ${dish.name}`,
      });
    },
    [dishes, setCart, showToast]
  );

  const updateCartQuantity = useCallback(
    (dishId, quantity) => {
      if (quantity <= 0) {
        setCart((prev) => prev.filter((item) => item.dishId !== dishId));
        return;
      }
      setCart((prev) =>
        prev.map((item) => (item.dishId === dishId ? { ...item, quantity } : item))
      );
    },
    [setCart]
  );

  const removeFromCart = useCallback(
    (dishId) => {
      setCart((prev) => prev.filter((item) => item.dishId !== dishId));
      showToast({ title: 'Item removed from cart', type: 'info' });
    },
    [setCart, showToast]
  );

  const clearCart = useCallback(() => {
    setCart([]);
  }, [setCart]);

  const cartItemsDetailed = useMemo(() => {
    return cart
      .map((entry) => {
        const dish = dishes.find((d) => d.id === entry.dishId);
        if (!dish) return null;
        const chef = chefs.find((c) => c.id === dish.chefId);
        return {
          ...entry,
          dish,
          chef,
          lineTotal: dish.price * entry.quantity,
        };
      })
      .filter(Boolean);
  }, [cart, chefs, dishes]);

  const cartCount = useMemo(
    () => cartItemsDetailed.reduce((sum, item) => sum + item.quantity, 0),
    [cartItemsDetailed]
  );

  const cartSubtotal = useMemo(
    () => cartItemsDetailed.reduce((sum, item) => sum + item.lineTotal, 0),
    [cartItemsDetailed]
  );

  const standardDeliveryFee =
    cartSubtotal === 0 || cartSubtotal >= FREE_DELIVERY_THRESHOLD ? 0 : STANDARD_DELIVERY_FEE;

  // Orders & Checkout
  const placeOrder = useCallback(
    ({ customerName, customerPhone, customerEmail, address, fulfillmentType, paymentMethod }) => {
      const deliveryFee =
        fulfillmentType === 'Self-Pickup'
          ? 0
          : cartSubtotal >= FREE_DELIVERY_THRESHOLD
          ? 0
          : STANDARD_DELIVERY_FEE;
      const newOrder = {
        id: generateOrderNumber(),
        createdAt: new Date().toISOString(),
        customerId: user?.id || 'guest',
        customerName,
        customerPhone,
        customerEmail,
        fulfillmentType,
        address:
          fulfillmentType === 'Self-Pickup'
            ? 'Direct Self-Pickup from Home Chef Neighbourhood'
            : address,
        paymentMethod,
        status: 'Order Placed',
        subtotal: cartSubtotal,
        deliveryFee,
        total: cartSubtotal + deliveryFee,
        items: cartItemsDetailed.map((entry) => ({
          dishId: entry.dish.id,
          name: entry.dish.name,
          chefId: entry.dish.chefId,
          chefName: entry.chef?.name || 'HOME CHEF Artisan',
          price: entry.dish.price,
          quantity: entry.quantity,
          image: entry.dish.images[0],
        })),
        timeline: [
          {
            stage: 'Order Placed',
            time: new Date().toISOString(),
            note: 'Demo order received — no real payment charged',
          },
        ],
      };

      setOrders((prev) => [newOrder, ...prev]);
      clearCart();
      showToast({
        title: `Order ${newOrder.id} Placed`,
        message: 'Your homemade order is now queued for the chef.',
      });
      return newOrder;
    },
    [cartItemsDetailed, cartSubtotal, clearCart, setOrders, showToast, user?.id]
  );

  const updateOrderStatus = useCallback(
    (orderId, nextStatus) => {
      if (!ORDER_STAGES.includes(nextStatus)) return;
      setOrders((prev) =>
        prev.map((order) => {
          if (order.id !== orderId) return order;
          const alreadyLogged = order.timeline.some((t) => t.stage === nextStatus);
          const timeline = alreadyLogged
            ? order.timeline
            : [
                ...order.timeline,
                {
                  stage: nextStatus,
                  time: new Date().toISOString(),
                  note: `Status updated to ${nextStatus}`,
                },
              ];
          return { ...order, status: nextStatus, timeline };
        })
      );
      showToast({ title: `Order ${orderId} updated`, message: `Status: ${nextStatus}` });
    },
    [setOrders, showToast]
  );

  // Dish CRUD & Reviews (Chef & Admin Dashboards)
  const addDish = useCallback(
    (dishInput) => {
      const newDish = {
        ...dishInput,
        id: `dish-${Date.now()}`,
        rating: 4.8,
        reviewCount: 1,
        isNew: true,
        isSignature: Boolean(dishInput.isSignature),
        isTrending: false,
        isSpecial: Boolean(dishInput.isSpecial),
        isHealthy: dishInput.category === 'Healthy Meals',
        tags: ['New', dishInput.category],
        reviews: [],
      };
      setDishes((prev) => [newDish, ...prev]);
      showToast({ title: 'Dish published', message: `${newDish.name} is now live in the marketplace.` });
      return newDish;
    },
    [setDishes, showToast]
  );

  const updateDish = useCallback(
    (dishId, updates) => {
      setDishes((prev) => prev.map((d) => (d.id === dishId ? { ...d, ...updates } : d)));
      showToast({ title: 'Dish updated', message: 'Menu details saved.' });
    },
    [setDishes, showToast]
  );

  const deleteDish = useCallback(
    (dishId) => {
      const target = dishes.find((d) => d.id === dishId);
      setDishes((prev) => prev.filter((d) => d.id !== dishId));
      setCart((prev) => prev.filter((item) => item.dishId !== dishId));
      setWishlistIds((prev) => prev.filter((id) => id !== dishId));
      showToast({
        title: 'Dish removed',
        message: target ? `${target.name} removed from listings.` : '',
        type: 'info',
      });
    },
    [dishes, setCart, setDishes, setWishlistIds, showToast]
  );

  const toggleDishAvailability = useCallback(
    (dishId) => {
      setDishes((prev) =>
        prev.map((d) => {
          if (d.id !== dishId) return d;
          const next = d.availability === 'Available' ? 'Sold Out' : 'Available';
          return { ...d, availability: next };
        })
      );
      showToast({ title: 'Availability updated' });
    },
    [setDishes, showToast]
  );

  const addDishReview = useCallback(
    (dishId, review) => {
      const newReview = {
        id: `rev-${Date.now()}`,
        author: review.author.trim(),
        rating: Number(review.rating),
        date: new Date().toISOString().slice(0, 10),
        comment: review.comment.trim(),
      };
      setDishes((prev) =>
        prev.map((d) => {
          if (d.id !== dishId) return d;
          const updatedReviews = [newReview, ...d.reviews];
          const avg =
            updatedReviews.reduce((acc, r) => acc + r.rating, 0) / updatedReviews.length;
          return {
            ...d,
            reviews: updatedReviews,
            reviewCount: d.reviewCount + 1,
            rating: Number(avg.toFixed(1)),
          };
        })
      );
      showToast({ title: 'Thank you for your review', message: 'Your tasting note has been published.' });
    },
    [setDishes, showToast]
  );

  const deleteDishReview = useCallback(
    (dishId, reviewId) => {
      setDishes((prev) =>
        prev.map((d) =>
          d.id === dishId
            ? {
                ...d,
                reviews: d.reviews.filter((r) => r.id !== reviewId),
                reviewCount: Math.max(0, d.reviewCount - 1),
              }
            : d
        )
      );
      showToast({ title: 'Review removed', type: 'info' });
    },
    [setDishes, showToast]
  );

  // Admin Chef & Customer management
  const setChefOfTheWeek = useCallback(
    (chefId) => {
      setChefs((prev) =>
        prev.map((c) => ({
          ...c,
          isChefOfTheWeek: c.id === chefId,
          isFeatured: c.id === chefId ? true : c.isFeatured,
        }))
      );
      const target = chefs.find((c) => c.id === chefId);
      showToast({
        title: 'Chef of the Week updated',
        message: target ? `${target.name} is now spotlighted on the homepage.` : '',
      });
    },
    [chefs, setChefs, showToast]
  );

  const toggleFeaturedChef = useCallback(
    (chefId) => {
      setChefs((prev) =>
        prev.map((c) => (c.id === chefId ? { ...c, isFeatured: !c.isFeatured } : c))
      );
      showToast({ title: 'Featured chef status updated' });
    },
    [setChefs, showToast]
  );

  const toggleChefVerification = useCallback(
    (chefId) => {
      setChefs((prev) =>
        prev.map((c) => (c.id === chefId ? { ...c, verified: !c.verified } : c))
      );
      showToast({ title: 'Chef verification toggled' });
    },
    [setChefs, showToast]
  );

  const addChefApplication = useCallback(
    (app) => {
      const newChef = {
        id: `chef-${Date.now()}`,
        name: app.name.startsWith('Chef') ? app.name : `Chef ${app.name}`,
        title: app.specialtyTitle || 'Artisan Home Cook',
        city: app.city,
        neighborhood: app.neighborhood || 'Central Neighbourhood',
        cuisineSpecialty: [app.cuisine],
        rating: 4.8,
        reviewCount: 1,
        experienceYears: Number(app.experienceYears) || 5,
        availability: 'Pre-Order Only',
        isFeatured: false,
        isChefOfTheWeek: false,
        verified: false,
        followers: 12,
        bio: app.bio,
        philosophy: app.philosophy || 'Cooked slowly at home with honour and fresh seasonal produce.',
        avatar:
          'https://images.unsplash.com/photo-1583394293214-28ded15ee548?auto=format&fit=crop&w=700&q=80',
        kitchenImage:
          'https://images.unsplash.com/photo-1556910103-1c02745aae4d?auto=format&fit=crop&w=1200&q=80',
        signatureDishIds: [],
        highlights: ['New Partner Kitchen', 'Small-batch'],
        reviews: [],
      };
      setChefs((prev) => [newChef, ...prev]);
      showToast({
        title: 'Application submitted',
        message: 'Your home kitchen profile is now listed for Admin review.',
      });
      return newChef;
    },
    [setChefs, showToast]
  );

  const toggleCustomerStatus = useCallback(
    (customerId) => {
      setCustomers((prev) =>
        prev.map((c) =>
          c.id === customerId
            ? { ...c, status: c.status === 'Active' ? 'Suspended' : 'Active' }
            : c
        )
      );
      showToast({ title: 'Customer status updated' });
    },
    [setCustomers, showToast]
  );

  // Newsletter
  const subscribeNewsletter = useCallback(
    (email) => {
      const normalized = email.trim().toLowerCase();
      if (newsletterList.includes(normalized)) {
        showToast({
          title: 'Already subscribed',
          message: 'You are already on The Sunday Table dispatch.',
          type: 'info',
        });
        return;
      }
      setNewsletterList((prev) => [...prev, normalized]);
      showToast({
        title: 'Subscribed to The Sunday Table',
        message: 'Expect seasonal menus and chef stories in your inbox.',
      });
    },
    [newsletterList, setNewsletterList, showToast]
  );

  const value = {
    dishes,
    chefs,
    orders,
    customers,
    user,
    wishlistIds,
    followedChefIds,
    cartItemsDetailed,
    cartCount,
    cartSubtotal,
    standardDeliveryFee,
    freeDeliveryThreshold: FREE_DELIVERY_THRESHOLD,
    toasts,
    showToast,
    dismissToast,
    demoLogin,
    login,
    signup,
    logout,
    updateProfile,
    addAddress,
    deleteAddress,
    setDefaultAddress,
    toggleWishlist,
    isWishlisted,
    toggleFollowChef,
    addToCart,
    updateCartQuantity,
    removeFromCart,
    clearCart,
    placeOrder,
    updateOrderStatus,
    addDish,
    updateDish,
    deleteDish,
    toggleDishAvailability,
    addDishReview,
    deleteDishReview,
    setChefOfTheWeek,
    toggleFeaturedChef,
    toggleChefVerification,
    addChefApplication,
    toggleCustomerStatus,
    subscribeNewsletter,
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used inside AppProvider');
  return ctx;
}
