"use client";

import { useState } from 'react';

interface Prompt {
  id: number;
  title: string;
  description: string;
  price: number;
  image: string;
  category: string;
  author: string;
  rating: number;
  sales: number;
}

const prompts: Prompt[] = [
  {
    id: 1,
    title: "Photorealistic Portrait Generator",
    description: "Create stunning, ultra-realistic portraits with perfect lighting and composition",
    price: 3.99,
    image: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=400&h=400&fit=crop",
    category: "DALL-E",
    author: "AIArtist",
    rating: 4.9,
    sales: 1247
  },
  {
    id: 2,
    title: "Logo Design Master Prompt",
    description: "Professional logo designs for any business or brand in seconds",
    price: 4.99,
    image: "https://images.unsplash.com/photo-1634942537034-2531766767d1?w=400&h=400&fit=crop",
    category: "Midjourney",
    author: "DesignPro",
    rating: 4.8,
    sales: 2103
  },
  {
    id: 3,
    title: "Fantasy Character Creator",
    description: "Generate epic fantasy characters with detailed armor, weapons and backgrounds",
    price: 2.99,
    image: "https://images.unsplash.com/photo-1578632767115-351597cf2477?w=400&h=400&fit=crop",
    category: "Stable Diffusion",
    author: "FantasyMaster",
    rating: 4.7,
    sales: 892
  },
  {
    id: 4,
    title: "Marketing Copy Generator",
    description: "Write compelling marketing copy that converts for any product or service",
    price: 5.99,
    image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=400&h=400&fit=crop",
    category: "GPT-4",
    author: "CopyExpert",
    rating: 4.9,
    sales: 3421
  },
  {
    id: 5,
    title: "Architectural Visualization",
    description: "Create stunning architectural renders with perfect perspective and lighting",
    price: 4.49,
    image: "https://images.unsplash.com/photo-1487958449943-2429e8be8625?w=400&h=400&fit=crop",
    category: "Midjourney",
    author: "ArchViz",
    rating: 4.8,
    sales: 1567
  },
  {
    id: 6,
    title: "Product Photography Pro",
    description: "E-commerce ready product photos with professional studio lighting",
    price: 3.49,
    image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400&h=400&fit=crop",
    category: "DALL-E",
    author: "ProductPro",
    rating: 4.6,
    sales: 987
  },
  {
    id: 7,
    title: "Code Documentation Writer",
    description: "Generate comprehensive technical documentation for any codebase",
    price: 6.99,
    image: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=400&h=400&fit=crop",
    category: "GPT-4",
    author: "DevDocs",
    rating: 4.9,
    sales: 2234
  },
  {
    id: 8,
    title: "Abstract Art Generator",
    description: "Create unique abstract art pieces with vibrant colors and patterns",
    price: 2.49,
    image: "https://images.unsplash.com/photo-1541961017774-22349e4a1262?w=400&h=400&fit=crop",
    category: "Stable Diffusion",
    author: "AbstractArt",
    rating: 4.5,
    sales: 654
  },
  {
    id: 9,
    title: "Social Media Content Planner",
    description: "Plan and generate engaging social media content for all platforms",
    price: 4.99,
    image: "https://images.unsplash.com/photo-1611162617474-5b21e879e113?w=400&h=400&fit=crop",
    category: "GPT-4",
    author: "SocialGuru",
    rating: 4.7,
    sales: 1876
  },
  {
    id: 10,
    title: "Cinematic Scene Creator",
    description: "Generate movie-quality scenes with dramatic lighting and composition",
    price: 5.49,
    image: "https://images.unsplash.com/photo-1478720568477-152d9b164e26?w=400&h=400&fit=crop",
    category: "Midjourney",
    author: "CineMaster",
    rating: 4.9,
    sales: 2987
  },
  {
    id: 11,
    title: "Pet Portrait Specialist",
    description: "Transform pet photos into beautiful artistic portraits",
    price: 3.99,
    image: "https://images.unsplash.com/photo-1583511655857-d19b40a7a54e?w=400&h=400&fit=crop",
    category: "DALL-E",
    author: "PetArtist",
    rating: 4.8,
    sales: 1432
  },
  {
    id: 12,
    title: "SEO Content Optimizer",
    description: "Create SEO-optimized content that ranks on Google's first page",
    price: 7.99,
    image: "https://images.unsplash.com/photo-1432888622747-4eb9a8f2c293?w=400&h=400&fit=crop",
    category: "GPT-4",
    author: "SEOPro",
    rating: 4.9,
    sales: 4123
  }
];

export default function Home() {
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [searchQuery, setSearchQuery] = useState<string>("");

  const categories = ["All", "DALL-E", "GPT-4", "Midjourney", "Stable Diffusion"];

  const filteredPrompts = prompts.filter(prompt => {
    const matchesCategory = selectedCategory === "All" || prompt.category === selectedCategory;
    const matchesSearch = prompt.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         prompt.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-8">
              <h1 className="text-2xl font-bold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
                PromptBase
              </h1>
              <nav className="hidden md:flex space-x-6">
                <a href="#" className="text-gray-700 hover:text-primary">Prompts</a>
                <a href="#" className="text-gray-700 hover:text-primary">Sell</a>
                <a href="#" className="text-gray-700 hover:text-primary">Hire</a>
              </nav>
            </div>
            <div className="flex items-center space-x-4">
              <button className="text-gray-700 hover:text-primary">Sign In</button>
              <button className="bg-primary text-white px-4 py-2 rounded-lg hover:bg-primary/90">
                Sign Up
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="bg-gradient-to-br from-primary/10 via-secondary/10 to-primary/5 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-5xl font-bold text-gray-900 mb-4">
            The #1 Marketplace for AI Prompts
          </h2>
          <p className="text-xl text-gray-600 mb-8">
            Find the perfect prompt for DALL·E, GPT, Midjourney, Stable Diffusion & more
          </p>
          <div className="max-w-2xl mx-auto">
            <div className="relative">
              <input
                type="text"
                placeholder="Search for prompts..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full px-6 py-4 rounded-full border-2 border-gray-200 focus:border-primary focus:outline-none text-lg"
              />
              <button className="absolute right-2 top-2 bg-primary text-white px-6 py-2 rounded-full hover:bg-primary/90">
                Search
              </button>
            </div>
          </div>
          <div className="mt-8 flex justify-center space-x-4 text-sm text-gray-600">
            <span>🔥 Trending: Product Photography</span>
            <span>📈 Popular: Marketing Copy</span>
            <span>✨ New: AI Avatars</span>
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex space-x-4 overflow-x-auto pb-2">
          {categories.map(category => (
            <button
              key={category}
              onClick={() => setSelectedCategory(category)}
              className={`px-6 py-2 rounded-full whitespace-nowrap transition-colors ${
                selectedCategory === category
                  ? 'bg-primary text-white'
                  : 'bg-white text-gray-700 hover:bg-gray-100'
              }`}
            >
              {category}
            </button>
          ))}
        </div>
      </section>

      {/* Prompts Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex justify-between items-center mb-6">
          <h3 className="text-2xl font-bold text-gray-900">
            {selectedCategory === "All" ? "All Prompts" : `${selectedCategory} Prompts`}
          </h3>
          <select className="px-4 py-2 border rounded-lg">
            <option>Most Popular</option>
            <option>Highest Rated</option>
            <option>Price: Low to High</option>
            <option>Price: High to Low</option>
            <option>Newest</option>
          </select>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredPrompts.map(prompt => (
            <div
              key={prompt.id}
              className="bg-white rounded-xl shadow-sm hover:shadow-lg transition-shadow overflow-hidden cursor-pointer"
            >
              <div className="relative h-48 bg-gray-200">
                <img
                  src={prompt.image}
                  alt={prompt.title}
                  className="w-full h-full object-cover"
                />
                <div className="absolute top-2 right-2 bg-black/70 text-white px-2 py-1 rounded text-sm">
                  {prompt.category}
                </div>
              </div>
              <div className="p-4">
                <h4 className="font-semibold text-gray-900 mb-2 line-clamp-1">
                  {prompt.title}
                </h4>
                <p className="text-sm text-gray-600 mb-3 line-clamp-2">
                  {prompt.description}
                </p>
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center space-x-1">
                    <span className="text-yellow-400">★</span>
                    <span className="text-sm font-medium">{prompt.rating}</span>
                    <span className="text-xs text-gray-500">({prompt.sales})</span>
                  </div>
                  <div className="text-xs text-gray-500">
                    by {prompt.author}
                  </div>
                </div>
                <div className="flex items-center justify-between pt-3 border-t">
                  <span className="text-2xl font-bold text-gray-900">
                    ${prompt.price}
                  </span>
                  <button className="bg-primary text-white px-4 py-2 rounded-lg hover:bg-primary/90 text-sm font-medium">
                    Buy Now
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Stats Section */}
      <section className="bg-white py-16 mt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div>
              <div className="text-4xl font-bold text-primary mb-2">10,000+</div>
              <div className="text-gray-600">Quality Prompts</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-primary mb-2">50,000+</div>
              <div className="text-gray-600">Happy Customers</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-primary mb-2">5,000+</div>
              <div className="text-gray-600">Prompt Engineers</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-primary mb-2">4.8★</div>
              <div className="text-gray-600">Average Rating</div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-gradient-to-r from-primary to-secondary py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-white">
          <h2 className="text-4xl font-bold mb-4">Start Selling Your Prompts Today</h2>
          <p className="text-xl mb-8 opacity-90">
            Join thousands of prompt engineers earning money from their AI expertise
          </p>
          <button className="bg-white text-primary px-8 py-4 rounded-full font-semibold text-lg hover:bg-gray-100">
            Become a Seller
          </button>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-gray-400 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            <div>
              <h5 className="text-white font-semibold mb-4">Marketplace</h5>
              <ul className="space-y-2">
                <li><a href="#" className="hover:text-white">All Prompts</a></li>
                <li><a href="#" className="hover:text-white">DALL-E</a></li>
                <li><a href="#" className="hover:text-white">GPT</a></li>
                <li><a href="#" className="hover:text-white">Midjourney</a></li>
              </ul>
            </div>
            <div>
              <h5 className="text-white font-semibold mb-4">Sell</h5>
              <ul className="space-y-2">
                <li><a href="#" className="hover:text-white">Start Selling</a></li>
                <li><a href="#" className="hover:text-white">Seller Guide</a></li>
                <li><a href="#" className="hover:text-white">Pricing</a></li>
              </ul>
            </div>
            <div>
              <h5 className="text-white font-semibold mb-4">Company</h5>
              <ul className="space-y-2">
                <li><a href="#" className="hover:text-white">About</a></li>
                <li><a href="#" className="hover:text-white">Blog</a></li>
                <li><a href="#" className="hover:text-white">Careers</a></li>
              </ul>
            </div>
            <div>
              <h5 className="text-white font-semibold mb-4">Support</h5>
              <ul className="space-y-2">
                <li><a href="#" className="hover:text-white">Help Center</a></li>
                <li><a href="#" className="hover:text-white">Terms of Service</a></li>
                <li><a href="#" className="hover:text-white">Privacy Policy</a></li>
              </ul>
            </div>
          </div>
          <div className="border-t border-gray-800 mt-8 pt-8 text-center">
            <p>&copy; 2024 PromptBase. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
