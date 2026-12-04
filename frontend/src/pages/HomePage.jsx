import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import Layout from '../components/Layout';
import { useStore } from '../context/StoreContext';
import { assetUrl } from '../services/api';
import { setSeoMeta } from '../utils/seo';

export default function HomePage() {
  const { homeData } = useStore();
  useEffect(() => {
    setSeoMeta({
      title: 'Camden cycle shop London | Used, New bicycle | Second hand bicycles, Electric bikes',
      description: 'The company has a strong commitment to hard work and provides Top quality new and second-hand bicycles including Racing, Hybrid, Mountain, Folding and electric bicycles in London, and its spare parts. Camden Cycles has set up its green bicycle shops and service center in London.',
      keywords: 'New Bicycle, Hybrid Bicycles, MTB Bikes Electric Bikes, Electric Cycles, second hand bicycles,  second hand bicycles in UK, second hand bikes for sale, second hand bike shop, cheap second-hand bikes London, second hand bikes east London, Camden bicycles, new bike, new cycles, new bicycles, hybrid bike, Buy cycle with cycle scheme, cycles UK, cycle store, cycle scheme retailers, cycle solutions, cycles for kids, cycles for women, cycles for sale UK, cycles for all, hybrid bikes for men, hybrid bikes for women, hybrid bikes for sale, hybrid bikes UK, hybrid bike, hybrid bike for women,',
      canonicalPath: '/'
    });
  }, []);
  const ourBikes = homeData?.ourBikes || [];
  const accessories = homeData?.accessories || [];
  const specialOffers = homeData?.specialOffers || [];

  return (
    <Layout>
      {/* Our Bikes - Title at TOP, Image below (exact Camden PHP order) */}
      <div className="ec-section-heading" style={{ marginTop: 0 }}>
        <span>Our Bikes</span>
        <Link to="/category/45">&gt; View All Products</Link>
      </div>
      <div className="ec-grid-3">
        {ourBikes.map((cat) => (
          <Link key={cat._id} to={`/category/${cat.legacyCatId || cat.slug}`} className="ec-cat-card">
            <span style={{ marginTop: 0, marginBottom: 8 }}>{cat.name}</span>
            <img
              src={assetUrl(cat.image)}
              alt={cat.name}
              onError={(e) => { e.currentTarget.src = '/styleImages/catnophoto.gif'; }}
            />
          </Link>
        ))}
      </div>

      {/* Accessories - Title at TOP, Image below (exact match) */}
      <div className="ec-section-heading">
        <span>Accessories</span>
        <Link to="/category/108">&gt; View All Products</Link>
      </div>
      <div className="ec-grid-4">
        {accessories.map((cat) => (
          <Link key={cat._id} to={`/category/${cat.legacyCatId || cat.slug}`} className="ec-cat-card">
            <span style={{ marginTop: 0, marginBottom: 8 }}>{cat.name}</span>
            <img
              src={assetUrl(cat.image)}
              alt={cat.name}
              onError={(e) => { e.currentTarget.src = '/styleImages/catnophoto.gif'; }}
            />
          </Link>
        ))}
      </div>

      {/* Special Offers */}
      <div className="ec-section-heading">
        <span>Special Offers</span>
        <Link to="/search?special=true">&gt; View All Products</Link>
      </div>
      <div className="ec-grid-4">
        {specialOffers.map((prod) => {
          const hasSale = prod.salePrice > 0 && prod.salePrice < prod.price;
          const displayPrice = hasSale ? prod.salePrice : prod.price;
          return (
            <div key={prod._id} className="ec-prod-card">
              <Link to={`/product/${prod.legacyProductId || prod._id}`}>
                <div className="ec-prod-title">{prod.name}</div>
                <img
                  src={assetUrl(prod.image)}
                  alt={prod.name}
                  onError={(e) => { e.currentTarget.src = '/styleImages/catnophoto.gif'; }}
                />
              </Link>
              <div className="ec-prod-price">
                {hasSale ? (
                  <>
                    <span style={{ textDecoration: 'line-through', color: '#da9234', marginRight: 6 }}>
                      £{Number(prod.price).toFixed(2)}
                    </span>
                    <span>£{Number(prod.salePrice).toFixed(2)}</span>
                  </>
                ) : (
                  displayPrice > 0 ? `£${Number(displayPrice).toFixed(2)}` : ''
                )}
              </div>
              <Link to={`/product/${prod.legacyProductId || prod._id}`} className="ec-btn-details">
                Details
              </Link>
            </div>
          );
        })}
      </div>

      {/* Welcome Section at bottom matching exact live camdencycles.co.uk */}
      <section className="ec-welcome" style={{ marginTop: 18 }}>
        <h1>Welcome To Camden Cycles</h1>
        <div className="ec-welcome-body">
          <div className="ec-welcome-text">
            <p>
              Camden Cycles A trusted Name in the world of bicycle repair and service. Camden Cycles provides fine
              quality cycles to buyers and they are well-known for their services long-lasting in this field. We have
              different types of bicycles in stock including Raleigh, Roux, Forme, Squish, Ridgeback, Viking, Falcon,
              Tern, Cuda, Claudbutler, Specialized, Dawes, and many more. Our one of the best product is Roux HB 1.0
              Hybrid Suitable for both Gents and Ladies. We also offers a long queue of accessories including lights,
              car racks, helmets, multi-tool, masks, grips, pumps, bells/horns, baskets, pannier bags, locks, Gloves,
              Kid seats, and mudguards.
            </p>
            <p>
              <strong>Commitment to Hard Work:</strong> Camden Cycles has a strong commitment to hard work and provides
              Top quality new and second-hand bicycles, cheap second-hand bikes in London, and its spare parts. Camden
              Cycles has set up its green bicycle shops and service centre&apos;s in London. Camden cycles has committed
              and professional sound technical staff, we can provide you high-quality service and repair to your bicycles.
              We aim to save the resources and keep this world green by providing a high quality of reconditioned cycles
              and the professional repair and services.
            </p>
          </div>
        </div>
      </section>
    </Layout>
  );
}
