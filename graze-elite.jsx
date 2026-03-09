import React, { useState, useRef } from 'react';
import { ChevronDown, MapPin, Clock, Phone, Instagram, Facebook } from 'lucide-react';

export default function GrazeElite() {
  const [activeTab, setActiveTab] = useState('starters');

  const MENU_CATEGORIES = {
    starters: {
      label: 'STARTERS & SALADS',
      items: [
        {
          name: 'Wisconsin Cheese Curds',
          description: 'Flash-fried local cheese curds, served with our signature aioli',
          price: '14',
          highlight: true,
          dietary: ['V']
        },
        {
          name: 'Roasted Beets Salad',
          description: 'Roasted beets, toasted walnuts, apples, mustard greens, Dream Farm chevre, pumpkin apple cider vinaigrette',
          price: '13',
          dietary: ['V', 'GF']
        },
        {
          name: 'Brussels Sprouts',
          description: 'Buttery Brussels sprouts with Heritage lardons, crispy shallots, and apple cider vinegar',
          price: '12',
          dietary: ['GF']
        },
        {
          name: 'Grilled Shrimp Salad',
          description: 'Grilled shrimp, roasted corn, cherry tomatoes, red onion, bell peppers, crispy tortillas, chili lime vinaigrette',
          price: '16',
          dietary: ['DF']
        },
        {
          name: 'Heritage Grain Salad',
          description: 'Heritage grains, kale, dried cranberries, oyster mushrooms, roasted sweet potatoes, cranberry vinaigrette',
          price: '12',
          dietary: ['V']
        },
        {
          name: 'Seasonal Greens',
          description: 'Champagne vinaigrette, sarvecchio',
          price: '11',
          dietary: ['V', 'GF']
        }
      ]
    },
    mains: {
      label: 'ENTRÉES',
      items: [
        {
          name: 'House-Made Strozzapreti',
          description: 'Housemade noodles, roasted butternut squash, sweet potato, Brussels sprouts, brown butter, sage, balsamic glaze, toasted pepitas, Dream Farm chevre',
          price: '24',
          highlight: true,
          dietary: ['V']
        },
        {
          name: 'Graze Burger',
          description: 'Ground short ribs, sirloin, bacon, caramelized onion-Cabernet jus, Hook\'s Swiss Emmental compound butter, sarvecchio brioche, with fries and aioli',
          price: '22',
          dietary: []
        },
        {
          name: 'Smash Burger',
          description: 'Two 7 Seeds Farm patties, American cheese, relish aioli, lettuce, on a double-decker duck fat bun',
          price: '19',
          dietary: []
        },
        {
          name: 'Beer-Battered Fish & Chips',
          description: 'Beer battered fish, horseradish coleslaw, hand-cut fries and garlic aioli',
          price: '20',
          dietary: []
        },
        {
          name: 'Herb-Roasted Lamb',
          description: 'Herb-roasted potatoes, rosemary oil, green beans, lamb jus',
          price: '26',
          dietary: ['GF']
        },
        {
          name: 'Peterson Pork Tenderloin',
          description: 'Peterson pork tenderloin, parsnip puree, roasted carrots, braised greens, pork jus',
          price: '24',
          dietary: []
        },
        {
          name: 'Dolsot Bibimbap',
          description: '7 Seeds Farm Organic Pork Bulgogi, crispy rice, sunny-side up egg, bok choy, market vegetables, spicy gochujang',
          price: '18',
          dietary: ['DF']
        },
        {
          name: 'Broasted Jenehr Farms Chicken & Waffle',
          description: 'Broasted chicken, waffle, maple syrup, cayenne butter',
          price: '21',
          dietary: []
        }
      ]
    },
    sandwiches: {
      label: 'SANDWICHES',
      items: [
        {
          name: 'Apple, Spinach & Basil Pesto',
          description: 'Sliced apple, spinach, basil pesto mayo, on baguette',
          price: '11',
          dietary: ['V']
        },
        {
          name: 'Roasted Pepper & Onion',
          description: 'Roasted peppers, onion, baguette',
          price: '10',
          dietary: ['V', 'DF']
        },
        {
          name: 'Grilled Cheese Supreme',
          description: 'Hook\'s cheddar and Swiss, Farmer John\'s provolone, caramelized onions, tomato, whole-grain mustard, served with tomato soup',
          price: '12',
          dietary: ['V']
        }
      ]
    },
    desserts: {
      label: 'DESSERTS',
      items: [
        {
          name: 'Hickory Nut Bourbon Caramel Pie',
          description: 'Wisconsin hickory nut filling, bourbon caramel, whipped cream',
          price: '9',
          dietary: ['V']
        },
        {
          name: 'Basque Burnt Cheesecake',
          description: 'Caramelized exterior, creamy center, served with seasonal fruit',
          price: '8',
          dietary: ['V']
        },
        {
          name: 'Oat Crumble',
          description: 'Seasonal fruit, oat crumble, whipped cream',
          price: '7',
          dietary: ['V']
        },
        {
          name: 'Fresh Baked Chocolate Chip Cookies',
          description: 'Four cookies baked to order',
          price: '6',
          dietary: ['V']
        }
      ]
    }
  };

  return (
    <div className="bg-white text-black overflow-x-hidden">
      {/* Navigation */}
      <nav className="fixed top-0 w-full z-50 bg-white/95 backdrop-blur-md border-b border-gray-100">
        <div className="max-width-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="text-xl font-light tracking-widest" style={{ color: '#6B8E23' }}>GRAZE</div>
          <div className="hidden md:flex gap-12 items-center text-sm">
            {['Menu', 'Story', 'Location', 'Reserve'].map((item) => (
              <button
                key={item}
                className="text-gray-600 hover:text-black transition-colors font-light"
              >
                {item}
              </button>
            ))}
          </div>
          <button className="text-sm font-medium text-black border border-black px-4 py-2 hover:bg-black hover:text-white transition-colors">
            Reserve
          </button>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-6 bg-white">
        <div className="max-w-6xl mx-auto text-center">
          <div className="mb-6">
            <h1 className="text-8xl md:text-9xl font-light tracking-tighter mb-6">
              Graze
            </h1>
            <p className="text-2xl md:text-3xl font-light text-gray-600 mb-2">
              Farm to Table
            </p>
          </div>

          <p className="text-lg text-gray-700 max-w-2xl mx-auto mb-12 font-light leading-relaxed">
            Award-winning casual cuisine celebrating Wisconsin's finest seasonal ingredients and Chef Tory Miller's Korean-American heritage
          </p>

          <div className="flex gap-4 justify-center mb-20">
            <button className="px-8 py-3 bg-black text-white font-medium text-sm hover:opacity-80 transition-opacity">
              Explore Menu
            </button>
            <button className="px-8 py-3 border border-black text-black font-medium text-sm hover:bg-gray-50 transition-colors">
              Book a Table
            </button>
          </div>

          <div className="opacity-60">
            <ChevronDown className="w-5 h-5 mx-auto" />
          </div>
        </div>
      </section>

      {/* Awards & Credentials */}
      <section className="px-6 py-20 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-4 gap-12">
            {[
              { label: 'James Beard Award', value: '2012 Best Chef: Midwest' },
              { label: 'Top 50', value: 'Gourmet Magazine' },
              { label: 'Recognition', value: 'Santé Magazine, Saveur' },
              { label: 'Since', value: '2010' }
            ].map((item, i) => (
              <div key={i} style={{ borderLeftColor: '#6B8E23' }} className="border-l-2 pl-4">
                <p className="text-xs text-gray-500 tracking-widest font-light mb-2">{item.label}</p>
                <p className="text-xl font-light text-black">{item.value}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Menu Section */}
      <section id="menu" className="px-6 py-24 bg-white">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-6xl font-light mb-4 tracking-tighter">Menu</h2>
          <p className="text-gray-600 font-light mb-16">Seasonally inspired dishes from Chef Tory Miller</p>

          {/* Menu Tabs */}
          <div style={{ borderBottomColor: '#e5e5e5' }} className="flex gap-8 mb-16 border-b pb-6">
            {Object.entries(MENU_CATEGORIES).map(([key, category]) => (
              <button
                key={key}
                onClick={() => setActiveTab(key)}
                style={{
                  color: activeTab === key ? '#6B8E23' : '#9CA3AF',
                  borderBottomColor: activeTab === key ? '#6B8E23' : 'transparent'
                }}
                className="text-sm font-light tracking-widest transition-colors border-b-2 pb-6"
              >
                {category.label.split(' ')[0]}
              </button>
            ))}
          </div>

          {/* Menu Items Grid */}
          <div className="grid md:grid-cols-2 gap-12">
            {MENU_CATEGORIES[activeTab].items.map((item, i) => (
              <div key={i} style={{ borderBottomColor: '#e5e5e5' }} className={`pb-8 border-b ${item.highlight ? 'md:col-span-2' : ''}`}>
                <div className="flex justify-between items-start mb-3">
                  <div>
                    <h3 className="text-lg font-light tracking-tight mb-1">{item.name}</h3>
                    <p className="text-gray-600 text-sm font-light leading-relaxed max-w-lg">
                      {item.description}
                    </p>
                  </div>
                  <div className="text-right ml-4">
                    <p style={{ color: '#6B8E23' }} className="text-lg font-light">${item.price}</p>
                  </div>
                </div>
                {item.dietary.length > 0 && (
                  <div className="flex gap-2 mt-2">
                    {item.dietary.map((tag, j) => (
                      <span key={j} className="text-xs text-gray-500 font-light tracking-widest bg-gray-50 px-2 py-1">
                        {tag}
                      </span>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>

          <div className="mt-16 text-center">
            <p className="text-sm text-gray-600 font-light">Menu changes seasonally based on local availability</p>
          </div>
        </div>
      </section>

      {/* Chef Story */}
      <section id="story" className="px-6 py-24 bg-gray-50">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-5xl font-light mb-8 tracking-tighter">Chef Tory Miller</h2>
              <p className="text-gray-700 font-light text-lg leading-relaxed mb-6">
                A visionary chef trained at the French Culinary Institute, Tory worked at prestigious New York establishments including Eleven Madison Park and Judson Grill before bringing his expertise to Wisconsin.
              </p>
              <p className="text-gray-700 font-light text-lg leading-relaxed mb-6">
                As Executive Chef of both L'Etoile and Graze, he fulfills his dream of elevating local farm-raised ingredients to extraordinary levels. His work celebrates Wisconsin's agricultural bounty while honoring his Korean-American heritage.
              </p>
              <div className="space-y-4 text-sm font-light">
                <p>
                  <span className="text-gray-500">James Beard Award Winner</span>
                  <br />
                  <span className="text-gray-900">2012 Best Chef: Midwest</span>
                </p>
                <p>
                  <span className="text-gray-500">Featured in</span>
                  <br />
                  <span className="text-gray-900">Gourmet's America's Top 50, Saveur Top 100</span>
                </p>
              </div>
            </div>
            <div className="bg-gray-200 aspect-square rounded-lg" />
          </div>
        </div>
      </section>

      {/* Sourcing Philosophy */}
      <section className="px-6 py-24 bg-white">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-5xl font-light mb-16 tracking-tighter">Sourcing Philosophy</h2>
          
          <div className="grid md:grid-cols-3 gap-12">
            {[
              {
                name: 'Local First',
                description: 'Ingredients sourced from Wisconsin and Midwest farmers, producers, and vendors who share our commitment to quality'
              },
              {
                name: 'Seasonal',
                description: 'Menu changes with availability, celebrating what\'s fresh and in-season from our trusted network'
              },
              {
                name: 'Grass-Fed',
                description: 'We prioritize grass-fed animals and rotational grazing practices for sustainable, ethical sourcing'
              }
            ].map((item, i) => (
              <div key={i}>
                <div style={{ backgroundColor: '#6B8E23' }} className="w-2 h-8 mb-4 opacity-40" />
                <h3 className="text-lg font-light mb-3">{item.name}</h3>
                <p className="text-gray-600 font-light text-sm leading-relaxed">{item.description}</p>
              </div>
            ))}
          </div>

          <div style={{ borderLeftColor: '#6B8E23' }} className="mt-16 p-8 bg-gray-50 border-l-4">
            <p className="text-gray-700 font-light">
              <span className="block text-sm text-gray-500 mb-2">Featured Purveyors</span>
              <span>Hook's Cheese • Dream Farm Chevre • 7 Seeds Farm • Farmer John's • Jenehr Farms</span>
            </p>
          </div>
        </div>
      </section>

      {/* Location & Hours */}
      <section id="location" className="px-6 py-24 bg-white">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-3 gap-12">
            {/* Address */}
            <div>
              <h3 className="text-sm font-medium tracking-widest text-gray-500 mb-4">LOCATION</h3>
              <p className="text-2xl font-light mb-2">1 South Pinckney Street</p>
              <p className="text-gray-600 font-light mb-6">U.S. Bank Plaza, Madison, WI 53703</p>
              <p className="text-sm font-light text-gray-600 mb-4">
                <span className="block font-medium text-black mb-1">Parking:</span>
                Multiple city ramps available. Closest: Corner of Pinckney & Doty. Free after 6 PM.
              </p>
              <p className="text-sm font-light text-gray-600">
                <span className="block font-medium text-black mb-1">Views:</span>
                Sweeping views of the Wisconsin State Capitol
              </p>
            </div>

            {/* Hours */}
            <div>
              <h3 className="text-sm font-medium tracking-widest text-gray-500 mb-4">HOURS</h3>
              <div className="space-y-2 font-light">
                <p><span className="text-gray-500">Monday</span> Closed</p>
                <p><span className="text-gray-500">Tuesday–Thursday</span> 4:00 – 8:00 PM</p>
                <p><span className="text-gray-500">Friday</span> 4:00 – 8:45 PM</p>
                <p><span className="text-gray-500">Saturday</span> 10:00 AM – 2:00 PM, 5:00 – 8:45 PM</p>
                <p><span className="text-gray-500">Sunday</span> 10:00 AM – 2:00 PM</p>
              </div>
              <div className="mt-6 pt-6 border-t border-gray-200">
                <p className="text-sm font-light text-gray-600">
                  <span className="font-medium text-black">Happy Hour:</span> Mon–Thu, 4–6 PM & 9–11 PM
                </p>
                <p className="text-sm font-light text-gray-600 mt-2">
                  <span className="font-medium text-black">Brunch:</span> Sat & Sun from 10 AM
                </p>
              </div>
            </div>

            {/* Contact */}
            <div>
              <h3 className="text-sm font-medium tracking-widest text-gray-500 mb-4">CONTACT</h3>
              <a href="tel:6082512700" style={{ color: '#6B8E23' }} className="text-2xl font-light hover:opacity-60 transition-opacity mb-8 inline-block">
                (608) 251-2700
              </a>
              <div className="space-y-3">
                <button className="w-full border border-black px-4 py-3 text-sm font-medium hover:bg-black hover:text-white transition-colors">
                  Reserve via Tock
                </button>
                <button className="w-full bg-black text-white px-4 py-3 text-sm font-medium hover:opacity-80 transition-opacity">
                  Request Private Dining
                </button>
              </div>
              <div className="flex gap-4 mt-8 pt-8 border-t border-gray-200">
                <a href="#" className="text-gray-400 hover:text-black transition-colors">
                  <Instagram className="w-5 h-5" />
                </a>
                <a href="#" className="text-gray-400 hover:text-black transition-colors">
                  <Facebook className="w-5 h-5" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Dietary Information */}
      <section className="px-6 py-12 bg-gray-50 border-y border-gray-200">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-3 gap-8 text-center">
            {[
              { label: 'Vegetarian Options', text: 'We offer seasonal vegetarian dishes. Please ask our team about current options.' },
              { label: 'Gluten-Free', text: 'We offer gluten-free options. We are not a certified allergy-free kitchen due to our on-site bakery.' },
              { label: 'Vegan Friendly', text: 'We strive to accommodate dietary needs. Please reach out in advance about specific requirements.' }
            ].map((item, i) => (
              <div key={i}>
                <p className="font-light text-gray-700 mb-1">{item.label}</p>
                <p className="text-xs font-light text-gray-600">{item.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="px-6 py-20 bg-black text-white">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-6xl font-light mb-6 tracking-tighter">Ready to Experience Graze?</h2>
          <p className="text-lg font-light text-gray-300 mb-12 max-w-2xl mx-auto">
            Reserve your table to experience seasonal farm-to-table cuisine celebrating Wisconsin's finest ingredients
          </p>
          <button className="px-8 py-4 bg-white text-black font-medium text-sm hover:opacity-90 transition-opacity">
            Book Now
          </button>
        </div>
      </section>

      {/* Footer */}
      <footer className="px-6 py-12 bg-white border-t border-gray-200">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-4 gap-8 mb-12">
            <div>
              <p className="text-lg font-light mb-3">Graze</p>
              <p className="text-sm font-light text-gray-600">Award-winning farm-to-table gastropub in the heart of downtown Madison.</p>
            </div>
            <div>
              <p className="font-light text-sm text-gray-500 mb-3">HOURS</p>
              <p className="text-sm font-light text-gray-700">Tue–Thu: 4–8 PM<br />Fri: 4–8:45 PM<br />Sat–Sun: 10 AM–2 PM, 5–8:45 PM</p>
            </div>
            <div>
              <p className="font-light text-sm text-gray-500 mb-3">LOCATION</p>
              <p className="text-sm font-light text-gray-700">1 S Pinckney Street<br />Madison, WI 53703<br />(608) 251-2700</p>
            </div>
            <div>
              <p className="font-light text-sm text-gray-500 mb-3">FOLLOW</p>
              <div className="flex gap-4">
                <a href="#" className="text-sm font-light text-gray-600 hover:text-black">Instagram</a>
                <a href="#" className="text-sm font-light text-gray-600 hover:text-black">Facebook</a>
              </div>
            </div>
          </div>
          <div style={{ borderTopColor: '#e5e5e5' }} className="border-t pt-8 text-center text-xs font-light text-gray-600">
            <p>© 2026 Graze Restaurant. All rights reserved.</p>
          </div>
        </div>
      </footer>

      <style jsx>{`
        * {
          font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif;
        }
      `}</style>
    </div>
  );
}