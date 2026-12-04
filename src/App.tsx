
import { useEffect, useRef, useState } from 'react';

import Navbar from './components/Navbar';
import Hero from './components/Hero';
import ProductPreview from './components/ProductPreview';
import ProductCatalog from './components/ProductCatalog';
import ProductDetails from './components/ProductDetails';
import CarnetEnquete from './components/CarnetEnquete';
import Cart, { type CartItem } from './components/Cart';
import Footer from './components/Footer';
import HoverAnomaly from './components/HoverAnomaly';
import WattsonChat from './components/WattsonChat';
import DistributionStatus from './components/DistributionStatus';
import MysteriousOrder from './components/MysteriousOrder';
import SystemDecision from './components/SystemDecision';
import FinalReveal from './components/FinalReveal';
import FinalArchive from './components/FinalArchive';
import ClueNotification from './components/ClueNotification';
import { clues } from './data/investigation';

import useInvestigation from './hooks/useInvestigation';
import { products } from './data/products';

import './App.css';

function App() {
  const [currentHash, setCurrentHash] = useState(window.location.hash);
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [showCart, setShowCart] = useState(false);
  const [notification, setNotification] = useState<{
  title: string;
  description: string;
  progress: number;
} | null>(null);
  const previousHashRef = useRef(window.location.hash);

  const investigation = useInvestigation();
function discoverClue(clueId: string) {
  const clue = clues.find((item) => item.id === clueId);

  if (!clue) return;

  const alreadyDiscovered = investigation.isDiscovered(clueId);
  const isUnlocked = investigation.isActUnlocked(clue.actId);

  investigation.discoverClue(clueId);

  if (!alreadyDiscovered && isUnlocked) {
    setNotification({
      title: clue.title,
      description: clue.description,
      progress: investigation.totalDiscovered + 1,
    });
  }
}

  
useEffect(() => {
  const handleHashChange = () => {
    const hash = window.location.hash;
    const previousHash = previousHashRef.current;

    setCurrentHash(hash);

    // Opening a product: always start at the top
    if (hash.startsWith('#product-')) {
      requestAnimationFrame(() => {
        window.scrollTo(0, 0);
      });
    }

    // Returning from a product to the catalogue:
    // restore the exact previous catalogue position
    else if (
      previousHash.startsWith('#product-') &&
      hash === '#products'
    ) {
      const savedPosition =
        Number(sessionStorage.getItem('catalogScrollPosition')) || 0;

      requestAnimationFrame(() => {
        window.scrollTo(0, savedPosition);
      });
    }

    // The journal replaces the homepage, so start at the top
    else if (hash === '#journal') {
      window.scrollTo(0, 0);
    }

    previousHashRef.current = hash;
  };

  window.addEventListener('hashchange', handleHashChange);

  return () => {
    window.removeEventListener('hashchange', handleHashChange);
  };
}, []);

  const canAccessArchive = [
  'clue-01',
  'clue-02',
  'clue-03',
  'clue-04',
  'clue-05',
  'clue-06',
  'clue-07',
  'clue-08',
].every((clueId) => investigation.isDiscovered(clueId));

useEffect(() => {
  if (currentHash === '#archive' && !canAccessArchive) {
    window.location.hash = '';
  }
}, [currentHash, canAccessArchive]);

  const productMatch = currentHash.match(/^#product-(\d+)$/);
  const productId = productMatch ? Number(productMatch[1]) : null;

  const cartCount = cartItems.reduce(
    (total, item) => total + item.quantity,
    0
  );

  function addToCart(id: number) {
    const product = products.find((item) => item.id === id);

    if (!product || product.stock <= 0) return;

    setCartItems((previousItems) => {
      const existingItem = previousItems.find(
        (item) => item.productId === id
      );

      if (existingItem) {
        if (existingItem.quantity >= product.stock) {
          return previousItems;
        }

        return previousItems.map((item) =>
          item.productId === id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }

      return [...previousItems, { productId: id, quantity: 1 }];
    });

    setShowCart(true);
  }

  function updateCartQuantity(productId: number, quantity: number) {
    setCartItems((previousItems) =>
      previousItems.map((item) =>
        item.productId === productId
          ? { ...item, quantity }
          : item
      )
    );
  }

  function removeFromCart(productId: number) {
    setCartItems((previousItems) =>
      previousItems.filter((item) => item.productId !== productId)
    );
  }

  function continueShopping() {
    setShowCart(false);
    window.location.hash = '';
  }

  return (
    <>
      {currentHash !== '#archive' && (
        <Navbar
          cartCount={cartCount}
          onCartClick={() => setShowCart(true)}
        />
      )}

      <main>
        {currentHash === '#archive' && canAccessArchive ? (
          <FinalArchive />
        ) : currentHash === '#journal' ? (
          <CarnetEnquete
            totalDiscovered={investigation.totalDiscovered}
            totalClues={investigation.totalClues}
            isDiscovered={investigation.isDiscovered}
            getActProgress={investigation.getActProgress}
            isActUnlocked={investigation.isActUnlocked}
            onClose={continueShopping}
onDiscoverClue={() => discoverClue('clue-05')}          />
        ) : showCart ? (
          <Cart
            items={cartItems}
            onUpdateQuantity={updateCartQuantity}
            onRemove={removeFromCart}
            onContinueShopping={continueShopping}
          />
        ) : productId !== null ? (
          <ProductDetails
            productId={productId}
            onAddToCart={addToCart}
            onDiscoverAvailabilityClue={() => discoverClue('clue-02')}
          />
        ) : (
          <>
            <Hero
              onDiscoverClue={() => discoverClue('clue-03')}
            />
            <div className="delivery-promise-container">
              <HoverAnomaly
onDiscover={() => discoverClue('clue-01')}              />
            </div>

            <ProductPreview />
            <ProductCatalog />

            <WattsonChat
onDiscoverClue={() => discoverClue('clue-04')}            />

            {investigation.isActUnlocked(2) && (
              <DistributionStatus
onDiscoverClue={() => discoverClue('clue-06')}              />
            )}

            {investigation.isActUnlocked(3) && (
              <MysteriousOrder
onDiscoverClue={() => discoverClue('clue-07')}              />
            )}

            {investigation.isActUnlocked(3) && (
              <SystemDecision
onDiscoverClue={() => discoverClue('clue-08')}              />
            )}

            {investigation.isDiscovered('clue-07') &&
              investigation.isDiscovered('clue-08') && (
                <FinalReveal
onDiscoverClue={() => discoverClue('clue-09')}                />
              )}
          </>
        )}
      </main>

      {currentHash !== '#archive' && notification && (
      <ClueNotification
        title={notification.title}
        description={notification.description}
        progress={notification.progress}
        onClose={() => setNotification(null)}
      />
    )}

      {currentHash !== '#archive' && <Footer />}
    </>
  );
}

export default App;
