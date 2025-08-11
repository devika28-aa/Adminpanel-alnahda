import React, { useState, useRef, useEffect } from 'react';
import ReCAPTCHA from 'react-google-recaptcha';
import { Search, Upload, Plus, Package, FolderOpen, Tag, Newspaper, Image, MessageSquare, Users, Phone, Info, LogOut, CloudLightning as Lightning, Edit, Trash2, Zap, Star } from 'lucide-react';
import logo from '../logo.png'
import supabase from './config/supabaseConfig';

interface Product {
  id: number;
  name: string;
  category: string;
  description: string;
  image: string;
}

interface Category {
  id: number;
  name: string;
  description: string;
}

interface NewsItem {
  id: number;
  title: string;
  content: string;
  date: string;
}

interface TeamMember {
  id: number;
  name: string;
  position: string;
  image: string;
}

interface Testimonial {
  id: number;
  clientName: string;
  rating: number;
  description: string;
  date: string;
}

interface GalleryItem {
  id: number;
  image: string;
  description: string;
  uploadDate: string;
}

interface ContactInfo {
  email: string;
  phone: string;
  address: string;
  city: string;
  country: string;
  mapUrl: string;
}

interface AboutUsInfo {
  content: string;
  lastUpdated: string;
}

interface Offer {
  id: number;
  title: string;
  description: string;
  date: string;
}

function App() {
  // Login states

  

  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [formData, setFormData] = useState({
    username: '',
    password: ''
  });
  const [recaptchaValue, setRecaptchaValue] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const recaptchaRef = useRef<ReCAPTCHA>(null);

  // Dashboard states
  const [activeMenu, setActiveMenu] = useState('Products');
  const [selectedImages, setSelectedImages] = useState<File[]>([]);
  const [products, setProducts] = useState<Product[]>([
    {
      id: 1,
      name: 'AUTOMATIC SWING DOOR',
      category: 'Door Systems',
      description: 'High-quality automatic swing door system with advanced sensors.',
      image: 'https://images.pexels.com/photos/271816/pexels-photo-271816.jpeg?auto=compress&cs=tinysrgb&w=300&h=200&fit=crop'
    },
    {
      id: 2,
      name: 'Smart Security System',
      category: 'Security',
      description: 'Comprehensive security solution with AI-powered monitoring.',
      image: 'https://images.pexels.com/photos/5598289/pexels-photo-5598289.jpeg?auto=compress&cs=tinysrgb&w=300&h=200&fit=crop'
    },
    {
      id: 3,
      name: 'LED Control Panel',
      category: 'Electronics',
      description: 'Advanced LED control system with remote management capabilities.',
      image: 'https://images.pexels.com/photos/442150/pexels-photo-442150.jpeg?auto=compress&cs=tinysrgb&w=300&h=200&fit=crop'
    },
    {
      id: 4,
      name: 'Glass Entry System',
      category: 'Door Systems',
      description: 'Modern glass entry system with biometric access control.',
      image: 'https://images.pexels.com/photos/1571460/pexels-photo-1571460.jpeg?auto=compress&cs=tinysrgb&w=300&h=200&fit=crop'
    }
  ]);

  const [categories] = useState<Category[]>([
    { id: 1, name: 'Door Systems', description: 'Automatic and manual door solutions' },
    { id: 2, name: 'Security', description: 'Security systems and access control' },
    { id: 3, name: 'Electronics', description: 'Electronic control systems and panels' },
    { id: 4, name: 'Automation', description: 'Building automation solutions' }
  ]);

  const [news] = useState<NewsItem[]>([
    { id: 1, title: 'New Product Launch', content: 'We are excited to announce our latest automatic door system...', date: '2024-01-15' },
    { id: 2, title: 'Company Expansion', content: 'Al Nahda is expanding operations to new markets...', date: '2024-01-10' }
  ]);

  const [teamMembers] = useState<TeamMember[]>([
    { id: 1, name: 'Ahmed Al-Rashid', position: 'CEO & Founder', image: 'https://images.pexels.com/photos/2379004/pexels-photo-2379004.jpeg?auto=compress&cs=tinysrgb&w=300&h=300&fit=crop' },
    { id: 2, name: 'Sarah Mohammed', position: 'Technical Director', image: 'https://images.pexels.com/photos/3763188/pexels-photo-3763188.jpeg?auto=compress&cs=tinysrgb&w=300&h=300&fit=crop' }
  ]);

  // New states for additional features
  const [testimonials, setTestimonials] = useState<Testimonial[]>([
    {
      id: 1,
      clientName: 'Ashish Joseph',
      rating: 5,
      description: 'Working with Alnahda Automatic Doors was a seamless experience from start to finish. Their team demonstrated exceptional professionalism, timely communication, and expert-level installation. The automatic sliding doors we ordered for our commercial property were delivered on time, installed with precision, and have been working flawlessly ever since. We highly recommend Alnahda for anyone looking for reliable and modern door automation solutions.',
      date: '2024-01-20'
    },
    {
      id: 2,
      clientName: 'Maria Rodriguez',
      rating: 5,
      description: 'Outstanding service and product quality. The team was professional and delivered exactly what we needed for our office building.',
      date: '2024-01-18'
    }
  ]);

  const [galleryItems, setGalleryItems] = useState<GalleryItem[]>([
    {
      id: 1,
      image: 'https://images.pexels.com/photos/271816/pexels-photo-271816.jpeg?auto=compress&cs=tinysrgb&w=400&h=300&fit=crop',
      description: 'Automatic swing door installation',
      uploadDate: '2024-01-15'
    },
    {
      id: 2,
      image: 'https://images.pexels.com/photos/5598289/pexels-photo-5598289.jpeg?auto=compress&cs=tinysrgb&w=400&h=300&fit=crop',
      description: 'Security system setup',
      uploadDate: '2024-01-14'
    },
    {
      id: 3,
      image: 'https://images.pexels.com/photos/442150/pexels-photo-442150.jpeg?auto=compress&cs=tinysrgb&w=400&h=300&fit=crop',
      description: 'LED control panel',
      uploadDate: '2024-01-13'
    },
    {
      id: 4,
      image: 'https://images.pexels.com/photos/1571460/pexels-photo-1571460.jpeg?auto=compress&cs=tinysrgb&w=400&h=300&fit=crop',
      description: 'Glass entry system',
      uploadDate: '2024-01-12'
    }
  ]);

  const [contactInfo, setContactInfo] = useState<ContactInfo>({
    email: 'nahdadoors@gmail.com',
    phone: '+971 50 807 5999',
    address: 'PO BOX: 4124, AL YARMOOK',
    city: 'SHARJAH',
    country: 'UAE',
    mapUrl: 'https://www.google.com/maps/embed?pb=!1m17!1m12!1m3!1d36605.49332444874152d55.40330559999996!3d25.354777999999942!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f'
  });

  const [aboutUsInfo, setAboutUsInfo] = useState<AboutUsInfo>({
    content: `For nearly half a century, Alnahda Doors has stood as the UAE's premier manufacturer of exceptional doors and windows, setting the industry standard for excellence through our unwavering dedication to superior craftsmanship, cutting-edge innovation, and uncompromising security solutions. As pioneers in our field, we transform work and working spaces with masterfully engineered products that blend timeless elegance with modern functionality, serving discerning homeowners, businesses, and architects across the region.

Our artisans and engineers meticulously work with only the finest materials - premium steel, exquisite woods, aircraft-grade aluminum, and crystal-clear glass - to create stunning, made-to-measure installations that endure for generations. Beyond our expansive range of interior systems, automated entries, fire-rated barriers, and luxury glazing solutions, we deliver peace of mind through our white-glove service, precision scheduling, and transparent pricing. At Alnahda Doors, we don't just install doors; we craft gateways to possibility, ensuring every entrance tells your unique story while providing unmatched security and lasting beauty.`,
    lastUpdated: '2024-01-15'
  });

  // Offers states
  const [offers, setOffers] = useState<Offer[]>([
    {
      id: 1,
      title: 'New Year Special Discount',
      description: 'Get 20% off on all automatic door systems. Limited time offer valid until January 31st, 2024.',
      date: '2024-01-31'
    },
    {
      id: 2,
      title: 'Free Installation Package',
      description: 'Free professional installation with purchase of any security system package worth AED 5000 or more.',
      date: '2024-02-15'
    }
  ]);

  const [newOffer, setNewOffer] = useState({
    title: '',
    description: '',
    date: ''
  });

  // Form states
  const [productName, setProductName] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('');
  const [description, setDescription] = useState('');

  // Testimonial form states
  const [newTestimonial, setNewTestimonial] = useState({
    clientName: '',
    rating: 5,
    description: ''
  });

  // Gallery form states
  const [newGalleryItem, setNewGalleryItem] = useState({
    description: ''
  });

  // About Us form state
  const [aboutUsContent, setAboutUsContent] = useState(aboutUsInfo.content);

  const menuItems = [
    { name: 'Products', icon: Package },
    { name: 'Categories', icon: FolderOpen },
    { name: 'Offers', icon: Tag },
    { name: 'News', icon: Newspaper },
    { name: 'Gallery', icon: Image },
    { name: 'Testimonials', icon: MessageSquare },
    { name: 'Team Members', icon: Users },
    { name: 'Contact Info', icon: Phone },
    { name: 'About Us', icon: Info },
  ];

  // Check if user is already logged in on component mount
  useEffect(() => {
    const loginStatus = localStorage.getItem('isAdminLoggedIn');
    if (loginStatus === 'true') {
      setIsLoggedIn(true);
    }
  }, []);

  // Login handlers
  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    if (error) setError('');
  };

  const handleRecaptchaChange = (value: string | null) => {
    setRecaptchaValue(value);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    // Basic validation
    if (!formData.username.trim()) {
      setError('Username is required');
      return;
    }
    if (!formData.password.trim()) {
      setError('Password is required');
      return;
    }
    if (!recaptchaValue) {
      setError('Please complete the reCAPTCHA verification');
      return;
    }

    setIsLoading(true);
    try {
      // Simulate login API call
      await new Promise(resolve => setTimeout(resolve, 1500));
      
      // Simple credential check (in production, this would be handled by your backend)
      // if (formData.username === 'admin' && formData.password === 'admin123') {
      //   // Store login status
      //   localStorage.setItem('isAdminLoggedIn', 'true');
      //   localStorage.setItem('adminUser', formData.username);
        
      //   // Set logged in state
      //   setIsLoggedIn(true);
      // } 
      
      let { data, error } = await supabase.auth.signUp({
        email: formData.username+'@gmail.com',
        password: formData.password
      })
      console.log(data);
      if(data.user != null){
         localStorage.setItem('isAdminLoggedIn', 'true');
         localStorage.setItem('adminUser', formData.username);
         setIsLoggedIn(true);
      }
      else {
        setError('Invalid username or password');
        // Reset reCAPTCHA on error
        if (recaptchaRef.current) {
          recaptchaRef.current.reset();
        }
        setRecaptchaValue(null);
      }
    } catch (err) {
      setError('Login failed. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('isAdminLoggedIn');
    localStorage.removeItem('adminUser');
    setIsLoggedIn(false);
    setFormData({ username: '', password: '' });
    setRecaptchaValue(null);
    setError('');
  };

  // Dashboard handlers
  const handleImageUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    if (event.target.files) {
      setSelectedImages([...selectedImages, ...Array.from(event.target.files)]);
    }
  };

  const handleAddProduct = () => {
    if (productName && selectedCategory && description) {
      const newProduct: Product = {
        id: products.length + 1,
        name: productName,
        category: selectedCategory,
        description: description,
        image: 'https://images.pexels.com/photos/271816/pexels-photo-271816.jpeg?auto=compress&cs=tinysrgb&w=300&h=200&fit=crop'
      };
      
      setProducts([...products, newProduct]);
      
      // Reset form
      setProductName('');
      setSelectedCategory('');
      setDescription('');
      setSelectedImages([]);
      
      alert('Product added successfully!');
    } else {
      alert('Please fill in all required fields.');
    }
  };

  // New handlers for additional features
  const handleAddTestimonial = () => {
    if (newTestimonial.clientName && newTestimonial.description) {
      const testimonial: Testimonial = {
        id: testimonials.length + 1,
        clientName: newTestimonial.clientName,
        rating: newTestimonial.rating,
        description: newTestimonial.description,
        date: new Date().toISOString().split('T')[0]
      };
      
      setTestimonials([...testimonials, testimonial]);
      setNewTestimonial({ clientName: '', rating: 5, description: '' });
      alert('Testimonial added successfully!');
    } else {
      alert('Please fill in all required fields.');
    }
  };

  const handleDeleteTestimonial = (id: number) => {
    if (window.confirm('Are you sure you want to delete this testimonial?')) {
      setTestimonials(testimonials.filter(t => t.id !== id));
      alert('Testimonial deleted successfully!');
    }
  };

  const handleAddToGallery = () => {
    if (selectedImages.length > 0 && newGalleryItem.description) {
      // In a real application, you would upload the images to a server
      // For demo purposes, we'll use placeholder images
      const newItems = selectedImages.map((file, index) => ({
        id: galleryItems.length + index + 1,
        image: 'https://images.pexels.com/photos/271816/pexels-photo-271816.jpeg?auto=compress&cs=tinysrgb&w=400&h=300&fit=crop',
        description: newGalleryItem.description,
        uploadDate: new Date().toISOString().split('T')[0]
      }));
      
      setGalleryItems([...galleryItems, ...newItems]);
      setSelectedImages([]);
      setNewGalleryItem({ description: '' });
      alert('Images added to gallery successfully!');
    } else {
      alert('Please select images and add a description.');
    }
  };

  const handleRemoveFromGallery = (id: number) => {
    if (window.confirm('Are you sure you want to remove this image from the gallery?')) {
      setGalleryItems(galleryItems.filter(item => item.id !== id));
      alert('Image removed from gallery successfully!');
    }
  };

  const handleSaveContactInfo = () => {
    // In a real application, you would save this to a server
    localStorage.setItem('contactInfo', JSON.stringify(contactInfo));
    alert('Contact information saved successfully!');
  };

  const handleSaveAboutUs = () => {
    const updatedAboutUs = {
      content: aboutUsContent,
      lastUpdated: new Date().toISOString().split('T')[0]
    };
    setAboutUsInfo(updatedAboutUs);
    localStorage.setItem('aboutUsInfo', JSON.stringify(updatedAboutUs));
    alert('About Us content saved successfully!');
  };

  const handleAddOffer = () => {
    if (newOffer.title && newOffer.description && newOffer.date) {
      const offer: Offer = {
        id: offers.length + 1,
        title: newOffer.title,
        description: newOffer.description,
        date: newOffer.date
      };
      
      setOffers([...offers, offer]);
      setNewOffer({ title: '', description: '', date: '' });
      alert('Offer added successfully!');
    } else {
      alert('Please fill in all required fields.');
    }
  };

  const handleDeleteOffer = (id: number) => {
    if (window.confirm('Are you sure you want to delete this offer?')) {
      setOffers(offers.filter(o => o.id !== id));
      alert('Offer deleted successfully!');
    }
  };

  const renderStars = (rating: number) => {
    return [...Array(5)].map((_, i) => (
      <Star
        key={i}
        className={`w-4 h-4 ${i < rating ? 'text-yellow-400 fill-current' : 'text-gray-400'}`}
      />
    ));
  };

  const renderContent = () => {
    switch (activeMenu) {
      case 'Products':
        return (
          <div className="space-y-8">
            {/* Add Product Form */}
            <div className="bg-slate-700 rounded-xl p-8">
              <h2 className="text-2xl font-bold text-white mb-8">Add New Product</h2>
              
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
                {/* Product Name */}
                <div>
                  <label className="block text-gray-300 text-sm font-medium mb-3">Product Name</label>
                  <input
                    type="text"
                    value={productName}
                    onChange={(e) => setProductName(e.target.value)}
                    placeholder="Enter product name"
                    className="w-full px-4 py-3 bg-slate-600 border border-slate-500 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-yellow-400 focus:border-transparent transition-all duration-200"
                  />
                </div>

                {/* Select Category */}
                <div>
                  <label className="block text-gray-300 text-sm font-medium mb-3">Select Category</label>
                  <select 
                    value={selectedCategory}
                    onChange={(e) => setSelectedCategory(e.target.value)}
                    className="w-full px-4 py-3 bg-slate-600 border border-slate-500 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-yellow-400 focus:border-transparent transition-all duration-200"
                  >
                    <option value="">Select Category</option>
                    {categories.map((category) => (
                      <option key={category.id} value={category.name}>{category.name}</option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Description */}
              <div className="mb-8">
                <label className="block text-gray-300 text-sm font-medium mb-3">Description</label>
                <textarea
                  rows={6}
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="Enter product description"
                  className="w-full px-4 py-3 bg-slate-600 border border-slate-500 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-yellow-400 focus:border-transparent transition-all duration-200 resize-none"
                ></textarea>
              </div>

              {/* File Upload */}
              <div className="mb-8">
                <label className="block text-gray-300 text-sm font-medium mb-3">Product Images</label>
                <div className="space-y-4">
                  <input
                    type="file"
                    multiple
                    accept="image/*"
                    onChange={handleImageUpload}
                    className="w-full px-4 py-3 bg-slate-600 border border-slate-500 rounded-lg text-white file:mr-4 file:py-2 file:px-4 file:rounded-lg file:border-0 file:bg-yellow-400 file:text-slate-900 file:font-medium hover:file:bg-yellow-500 focus:outline-none focus:ring-2 focus:ring-yellow-400 focus:border-transparent transition-all duration-200"
                  />
                  
                  <button 
                    onClick={() => document.querySelector('input[type="file"]')?.click()}
                    className="flex items-center px-6 py-3 bg-slate-600 hover:bg-slate-500 text-yellow-400 rounded-lg transition-all duration-200 border border-yellow-400 hover:border-yellow-500"
                  >
                    <Plus className="w-5 h-5 mr-2" />
                    Add More Images
                  </button>

                  {selectedImages.length > 0 && (
                    <div className="grid grid-cols-4 gap-4 mt-4">
                      {selectedImages.map((file, index) => (
                        <div key={index} className="bg-slate-600 p-2 rounded-lg">
                          <p className="text-gray-300 text-sm truncate">{file.name}</p>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>

              {/* Add Product Button */}
              <button 
                onClick={handleAddProduct}
                className="px-8 py-4 bg-yellow-400 hover:bg-yellow-500 text-slate-900 font-bold rounded-lg transition-all duration-200 transform hover:scale-105 shadow-lg"
              >
                Add Product
              </button>
            </div>

            {/* Search Bar */}
            <div className="mb-8">
              <div className="relative max-w-md">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                <input
                  type="text"
                  placeholder="Search Products"
                  className="w-full pl-10 pr-4 py-3 bg-slate-700 border border-slate-600 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-yellow-400 focus:border-transparent transition-all duration-200"
                />
              </div>
            </div>

            {/* Products Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {products.map((product) => (
                <div key={product.id} className="bg-slate-700 rounded-xl overflow-hidden hover:transform hover:scale-105 transition-all duration-300 shadow-lg hover:shadow-xl">
                  <div className="aspect-w-16 aspect-h-9">
                    <img
                      src={product.image}
                      alt={product.name}
                      className="w-full h-48 object-cover"
                    />
                  </div>
                  <div className="p-6">
                    <h3 className="font-bold text-white mb-2 text-lg">{product.name}</h3>
                    <p className="text-gray-400 text-sm mb-2">{product.category}</p>
                    <p className="text-gray-300 text-xs mb-4 line-clamp-2">{product.description}</p>
                    <div className="flex justify-between items-center">
                      <button className="text-yellow-400 hover:text-yellow-500 font-medium text-sm transition-colors duration-200">
                        View Details
                      </button>
                      <button className="px-4 py-2 bg-yellow-400 hover:bg-yellow-500 text-slate-900 rounded-lg text-sm font-medium transition-all duration-200">
                        Edit
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        );

      case 'Categories':
        return (
          <div className="space-y-8">
            <div className="bg-slate-700 rounded-xl p-8">
              <h2 className="text-2xl font-bold text-white mb-8">Categories Management</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {categories.map((category) => (
                  <div key={category.id} className="bg-slate-600 rounded-lg p-6">
                    <h3 className="text-xl font-bold text-white mb-3">{category.name}</h3>
                    <p className="text-gray-300 mb-4">{category.description}</p>
                    <div className="flex space-x-2">
                      <button className="px-4 py-2 bg-yellow-400 hover:bg-yellow-500 text-slate-900 rounded-lg text-sm font-medium transition-all duration-200">
                        <Edit className="w-4 h-4 inline mr-1" />
                        Edit
                      </button>
                      <button className="px-4 py-2 bg-red-600 hover:bg-red-700 text-white rounded-lg text-sm font-medium transition-all duration-200">
                        <Trash2 className="w-4 h-4 inline mr-1" />
                        Delete
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        );

      case 'Offers':
        return (
          <div className="space-y-8">
            <div className="bg-slate-700 rounded-xl p-8">
              <h2 className="text-2xl font-bold text-white mb-8">Offers</h2>
              
              {/* Add Offer Form */}
              <div className="mb-8 p-6 bg-slate-600 rounded-lg">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
                  <div>
                    <label className="block text-gray-300 text-sm font-medium mb-3">Title</label>
                    <input
                      type="text"
                      value={newOffer.title}
                      onChange={(e) => setNewOffer({...newOffer, title: e.target.value})}
                      placeholder="Enter offer title"
                      className="w-full px-4 py-3 bg-slate-700 border border-slate-500 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-yellow-400 focus:border-transparent transition-all duration-200"
                    />
                  </div>
                  
                  <div>
                    <label className="block text-gray-300 text-sm font-medium mb-3">Date</label>
                    <input
                      type="date"
                      value={newOffer.date}
                      onChange={(e) => setNewOffer({...newOffer, date: e.target.value})}
                      className="w-full px-4 py-3 bg-slate-700 border border-slate-500 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-yellow-400 focus:border-transparent transition-all duration-200"
                    />
                  </div>
                </div>
                
                <div className="mb-6">
                  <label className="block text-gray-300 text-sm font-medium mb-3">Description</label>
                  <textarea
                    rows={6}
                    value={newOffer.description}
                    onChange={(e) => setNewOffer({...newOffer, description: e.target.value})}
                    placeholder="Enter offer description"
                    className="w-full px-4 py-3 bg-slate-700 border border-slate-500 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-yellow-400 focus:border-transparent transition-all duration-200 resize-none"
                  ></textarea>
                </div>
                
                <button 
                  onClick={handleAddOffer}
                  className="px-8 py-3 bg-yellow-400 hover:bg-yellow-500 text-slate-900 font-bold rounded-lg transition-all duration-200"
                >
                  Add Offer
                </button>
              </div>

              {/* Offers List */}
              <div className="space-y-6">
                {offers.map((offer) => (
                  <div key={offer.id} className="bg-slate-600 rounded-lg p-6">
                    <div className="flex justify-between items-start mb-4">
                      <h3 className="text-xl font-bold text-white">{offer.title}</h3>
                      <span className="text-gray-400 text-sm">Valid until: {offer.date}</span>
                    </div>
                    <p className="text-gray-300 mb-4">{offer.description}</p>
                    <div className="flex space-x-2">
                      <button className="px-4 py-2 bg-yellow-400 hover:bg-yellow-500 text-slate-900 rounded-lg text-sm font-medium transition-all duration-200">
                        Edit
                      </button>
                      <button 
                        onClick={() => handleDeleteOffer(offer.id)}
                        className="px-4 py-2 bg-red-600 hover:bg-red-700 text-white rounded-lg text-sm font-medium transition-all duration-200"
                      >
                        Delete
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        );

      case 'News':
        return (
          <div className="space-y-8">
            <div className="bg-slate-700 rounded-xl p-8">
              <h2 className="text-2xl font-bold text-white mb-8">News Management</h2>
              <div className="space-y-6">
                {news.map((item) => (
                  <div key={item.id} className="bg-slate-600 rounded-lg p-6">
                    <div className="flex justify-between items-start mb-4">
                      <h3 className="text-xl font-bold text-white">{item.title}</h3>
                      <span className="text-gray-400 text-sm">{item.date}</span>
                    </div>
                    <p className="text-gray-300 mb-4">{item.content}</p>
                    <div className="flex space-x-2">
                      <button className="px-4 py-2 bg-yellow-400 hover:bg-yellow-500 text-slate-900 rounded-lg text-sm font-medium transition-all duration-200">
                        Edit
                      </button>
                      <button className="px-4 py-2 bg-red-600 hover:bg-red-700 text-white rounded-lg text-sm font-medium transition-all duration-200">
                        Delete
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        );

      case 'Team Members':
        return (
          <div className="space-y-8">
            <div className="bg-slate-700 rounded-xl p-8">
              <h2 className="text-2xl font-bold text-white mb-8">Team Members</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {teamMembers.map((member) => (
                  <div key={member.id} className="bg-slate-600 rounded-lg p-6 text-center">
                    <img
                      src={member.image}
                      alt={member.name}
                      className="w-24 h-24 rounded-full mx-auto mb-4 object-cover"
                    />
                    <h3 className="text-xl font-bold text-white mb-2">{member.name}</h3>
                    <p className="text-gray-300 mb-4">{member.position}</p>
                    <div className="flex justify-center space-x-2">
                      <button className="px-4 py-2 bg-yellow-400 hover:bg-yellow-500 text-slate-900 rounded-lg text-sm font-medium transition-all duration-200">
                        Edit
                      </button>
                      <button className="px-4 py-2 bg-red-600 hover:bg-red-700 text-white rounded-lg text-sm font-medium transition-all duration-200">
                        Remove
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        );

      case 'Gallery':
        return (
          <div className="space-y-8">
            <div className="bg-slate-700 rounded-xl p-8">
              <h2 className="text-2xl font-bold text-white mb-8">Gallery</h2>
              
              {/* Add to Gallery Form */}
              <div className="mb-8 p-6 bg-slate-600 rounded-lg">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
                  <div>
                    <label className="block text-gray-300 text-sm font-medium mb-3">Choose File</label>
                    <input
                      type="file"
                      multiple
                      accept="image/*"
                      onChange={handleImageUpload}
                      className="w-full px-4 py-3 bg-slate-700 border border-slate-500 rounded-lg text-white file:mr-4 file:py-2 file:px-4 file:rounded-lg file:border-0 file:bg-yellow-400 file:text-slate-900 file:font-medium hover:file:bg-yellow-500 focus:outline-none focus:ring-2 focus:ring-yellow-400 focus:border-transparent transition-all duration-200"
                    />
                    {selectedImages.length > 0 && (
                      <p className="text-gray-400 text-sm mt-2">{selectedImages.length} file(s) selected</p>
                    )}
                  </div>
                  
                  <div>
                    <label className="block text-gray-300 text-sm font-medium mb-3">Description</label>
                    <input
                      type="text"
                      value={newGalleryItem.description}
                      onChange={(e) => setNewGalleryItem({...newGalleryItem, description: e.target.value})}
                      placeholder="Enter image description"
                      className="w-full px-4 py-3 bg-slate-700 border border-slate-500 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-yellow-400 focus:border-transparent transition-all duration-200"
                    />
                  </div>
                </div>
                
                <button 
                  onClick={handleAddToGallery}
                  className="px-8 py-3 bg-yellow-400 hover:bg-yellow-500 text-slate-900 font-bold rounded-lg transition-all duration-200"
                >
                  Add to Gallery
                </button>
              </div>

              {/* Gallery Grid */}
              <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-6">
                {galleryItems.map((item) => (
                  <div key={item.id} className="bg-slate-600 rounded-lg overflow-hidden hover:transform hover:scale-105 transition-all duration-300">
                    <img
                      src={item.image}
                      alt={item.description}
                      className="w-full h-48 object-cover"
                    />
                    <div className="p-4">
                      <p className="text-gray-300 text-sm mb-2">{item.description}</p>
                      <p className="text-gray-400 text-xs mb-4">Uploaded: {item.uploadDate}</p>
                      <button 
                        onClick={() => handleRemoveFromGallery(item.id)}
                        className="w-full px-4 py-2 bg-red-600 hover:bg-red-700 text-white rounded-lg text-sm font-medium transition-all duration-200"
                      >
                        Remove
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        );

      case 'Testimonials':
        return (
          <div className="space-y-8">
            <div className="bg-slate-700 rounded-xl p-8">
              <div className="flex justify-between items-center mb-8">
                <h2 className="text-2xl font-bold text-white">Testimonials</h2>
                <button className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg text-sm font-medium transition-all duration-200">
                  Share
                </button>
              </div>
              
              {/* Add Testimonial Form */}
              <div className="mb-8 p-6 bg-slate-600 rounded-lg">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
                  <div>
                    <label className="block text-gray-300 text-sm font-medium mb-3">Rating (e.g., 5 Stars, Excellent)</label>
                    <select
                      value={newTestimonial.rating}
                      onChange={(e) => setNewTestimonial({...newTestimonial, rating: parseInt(e.target.value)})}
                      className="w-full px-4 py-3 bg-slate-700 border border-slate-500 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-yellow-400 focus:border-transparent transition-all duration-200"
                    >
                      <option value={5}>5 Stars - Excellent</option>
                      <option value={4}>4 Stars - Very Good</option>
                      <option value={3}>3 Stars - Good</option>
                      <option value={2}>2 Stars - Fair</option>
                      <option value={1}>1 Star - Poor</option>
                    </select>
                  </div>
                  
                  <div>
                    <label className="block text-gray-300 text-sm font-medium mb-3">Client Name</label>
                    <input
                      type="text"
                      value={newTestimonial.clientName}
                      onChange={(e) => setNewTestimonial({...newTestimonial, clientName: e.target.value})}
                      placeholder="Enter client name"
                      className="w-full px-4 py-3 bg-slate-700 border border-slate-500 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-yellow-400 focus:border-transparent transition-all duration-200"
                    />
                  </div>
                </div>
                
                <div className="mb-6">
                  <label className="block text-gray-300 text-sm font-medium mb-3">Testimonial Description</label>
                  <textarea
                    rows={6}
                    value={newTestimonial.description}
                    onChange={(e) => setNewTestimonial({...newTestimonial, description: e.target.value})}
                    placeholder="Enter testimonial description"
                    className="w-full px-4 py-3 bg-slate-700 border border-slate-500 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-yellow-400 focus:border-transparent transition-all duration-200 resize-none"
                  ></textarea>
                </div>
                
                <button 
                  onClick={handleAddTestimonial}
                  className="px-8 py-3 bg-yellow-400 hover:bg-yellow-500 text-slate-900 font-bold rounded-lg transition-all duration-200"
                >
                  Add Testimonial
                </button>
              </div>

              {/* Testimonials List */}
              <div className="space-y-6">
                {testimonials.map((testimonial) => (
                  <div key={testimonial.id} className="bg-slate-600 rounded-lg p-6">
                    <div className="flex justify-between items-start mb-4">
                      <div>
                        <h3 className="text-lg font-bold text-white mb-2">{testimonial.clientName}</h3>
                        <div className="flex items-center mb-2">
                          <span className="text-gray-300 text-sm mr-2">Rating:</span>
                          <div className="flex items-center">
                            {renderStars(testimonial.rating)}
                            <span className="text-gray-300 text-sm ml-2">({testimonial.rating})</span>
                          </div>
                        </div>
                      </div>
                      <span className="text-gray-400 text-sm">{testimonial.date}</span>
                    </div>
                    <p className="text-gray-300 mb-4 italic">"{testimonial.description}"</p>
                    <div className="flex space-x-2">
                      <button className="px-4 py-2 bg-yellow-400 hover:bg-yellow-500 text-slate-900 rounded-lg text-sm font-medium transition-all duration-200">
                        Edit
                      </button>
                      <button 
                        onClick={() => handleDeleteTestimonial(testimonial.id)}
                        className="px-4 py-2 bg-red-600 hover:bg-red-700 text-white rounded-lg text-sm font-medium transition-all duration-200"
                      >
                        Delete
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        );

      case 'Contact Info':
        return (
          <div className="space-y-8">
            <div className="bg-slate-700 rounded-xl p-8">
              <h2 className="text-2xl font-bold text-white mb-8">Edit Contact Information</h2>
              
              <div className="space-y-6">
                <div>
                  <label className="block text-gray-300 text-sm font-medium mb-3">Email</label>
                  <input
                    type="email"
                    value={contactInfo.email}
                    onChange={(e) => setContactInfo({...contactInfo, email: e.target.value})}
                    className="w-full px-4 py-3 bg-slate-600 border border-slate-500 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-yellow-400 focus:border-transparent transition-all duration-200"
                  />
                </div>

                <div>
                  <label className="block text-gray-300 text-sm font-medium mb-3">Phone</label>
                  <input
                    type="text"
                    value={contactInfo.phone}
                    onChange={(e) => setContactInfo({...contactInfo, phone: e.target.value})}
                    className="w-full px-4 py-3 bg-slate-600 border border-slate-500 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-yellow-400 focus:border-transparent transition-all duration-200"
                  />
                </div>

                <div>
                  <label className="block text-gray-300 text-sm font-medium mb-3">Address</label>
                  <input
                    type="text"
                    value={contactInfo.address}
                    onChange={(e) => setContactInfo({...contactInfo, address: e.target.value})}
                    className="w-full px-4 py-3 bg-slate-600 border border-slate-500 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-yellow-400 focus:border-transparent transition-all duration-200"
                  />
                </div>

                <div>
                  <label className="block text-gray-300 text-sm font-medium mb-3">City</label>
                  <input
                    type="text"
                    value={contactInfo.city}
                    onChange={(e) => setContactInfo({...contactInfo, city: e.target.value})}
                    className="w-full px-4 py-3 bg-slate-600 border border-slate-500 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-yellow-400 focus:border-transparent transition-all duration-200"
                  />
                </div>

                <div>
                  <label className="block text-gray-300 text-sm font-medium mb-3">Country</label>
                  <input
                    type="text"
                    value={contactInfo.country}
                    onChange={(e) => setContactInfo({...contactInfo, country: e.target.value})}
                    className="w-full px-4 py-3 bg-slate-600 border border-slate-500 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-yellow-400 focus:border-transparent transition-all duration-200"
                  />
                </div>

                <div>
                  <label className="block text-gray-300 text-sm font-medium mb-3">Google Maps URL</label>
                  <textarea
                    rows={3}
                    value={contactInfo.mapUrl}
                    onChange={(e) => setContactInfo({...contactInfo, mapUrl: e.target.value})}
                    className="w-full px-4 py-3 bg-slate-600 border border-slate-500 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-yellow-400 focus:border-transparent transition-all duration-200 resize-none"
                  ></textarea>
                </div>

                <button 
                  onClick={handleSaveContactInfo}
                  className="px-8 py-4 bg-yellow-400 hover:bg-yellow-500 text-slate-900 font-bold rounded-lg transition-all duration-200"
                >
                  Save Changes
                </button>
              </div>
            </div>
          </div>
        );

      case 'About Us':
        return (
          <div className="space-y-8">
            <div className="bg-slate-700 rounded-xl p-8">
              <h2 className="text-2xl font-bold text-white mb-8">About Us</h2>
              
              <div className="space-y-6">
                <div>
                  <label className="block text-gray-300 text-sm font-medium mb-3">Company Description</label>
                  <textarea
                    rows={12}
                    value={aboutUsContent}
                    onChange={(e) => setAboutUsContent(e.target.value)}
                    className="w-full px-4 py-3 bg-slate-600 border border-slate-500 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-yellow-400 focus:border-transparent transition-all duration-200 resize-none"
                  ></textarea>
                </div>

                <div className="flex items-center justify-between">
                  <button 
                    onClick={handleSaveAboutUs}
                    className="px-8 py-4 bg-yellow-400 hover:bg-yellow-500 text-slate-900 font-bold rounded-lg transition-all duration-200"
                  >
                    Save
                  </button>
                  <p className="text-gray-400 text-sm">Last updated: {aboutUsInfo.lastUpdated}</p>
                </div>
              </div>
            </div>
          </div>
        );

      default:
        return (
          <div className="bg-slate-700 rounded-xl p-8">
            <h2 className="text-2xl font-bold text-white mb-8">{activeMenu}</h2>
            <p className="text-gray-300">This section is under development. Content for {activeMenu} will be available soon.</p>
          </div>
        );
    }
  };

  // Render login page if not logged in
  if (!isLoggedIn) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-slate-900 flex items-center justify-center p-4">
        {/* Background Pattern */}
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(59,130,246,0.1),transparent_50%)]"></div>
        
        {/* Login Card */}
<div className="relative w-full max-w-md">
  <div className="bg-slate-800/50 backdrop-blur-lg border border-slate-700/50 rounded-2xl shadow-2xl p-8">

    {/* Logo Section */}
    <div className="text-center mb-8">
      <div className="flex items-center justify-center mb-4">
        <img
          src={logo}
          alt="AL NAHDA Logo"
          className="w-32 h-auto object-contain"
        />
      </div>
      <h2 className="text-xl font-bold text-yellow-400">
        Admin Login
      </h2>
    </div>




            {/* Error Message */}
            {error && (
              <div className="bg-red-500/10 border border-red-500/20 rounded-lg p-3 mb-6">
                <p className="text-red-400 text-sm text-center">{error}</p>
              </div>
            )}

            {/* Login Form */}
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Username Field */}
              <div>
                <label htmlFor="username" className="block text-sm font-medium text-gray-300 mb-2">
                  Username:
                </label>
                <input
                  type="text"
                  id="username"
                  name="username"
                  value={formData.username}
                  onChange={handleInputChange}
                  placeholder="Enter your username"
                  className="w-full px-4 py-3 bg-slate-700/50 border border-slate-600 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-yellow-400/50 focus:border-yellow-400/50 transition-all duration-200"
                  disabled={isLoading}
                />
              </div>

              {/* Password Field */}
              <div>
                <label htmlFor="password" className="block text-sm font-medium text-gray-300 mb-2">
                  Password:
                </label>
                <input
                  type="password"
                  id="password"
                  name="password"
                  value={formData.password}
                  onChange={handleInputChange}
                  placeholder="Enter your password"
                  className="w-full px-4 py-3 bg-slate-700/50 border border-slate-600 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-yellow-400/50 focus:border-yellow-400/50 transition-all duration-200"
                  disabled={isLoading}
                />
              </div>

              {/* reCAPTCHA */}
              <div className="flex justify-center">
                <ReCAPTCHA
                  ref={recaptchaRef}
                  sitekey="6LeIxAcTAAAAAJcZVRqyHh71UMIEGNQ_MXjiZKhI" // Test site key
                  onChange={handleRecaptchaChange}
                  theme="dark"
                />
              </div>

              {/* Login Button */}
              <button
                type="submit"
                disabled={isLoading || !recaptchaValue}
                className="w-full bg-yellow-400 hover:bg-yellow-500 disabled:bg-yellow-400/50 text-black font-bold py-3 px-4 rounded-lg transition-all duration-200 transform hover:scale-[1.02] active:scale-[0.98] disabled:cursor-not-allowed disabled:transform-none"
              >
                {isLoading ? (
                  <div className="flex items-center justify-center space-x-2">
                    <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-black"></div>
                    <span>Logging in...</span>
                  </div>
                ) : (
                  'Login'
                )}
              </button>
            </form>

            {/* Demo Credentials */}
            <div className="mt-6 p-4 bg-slate-700/30 rounded-lg border border-slate-600/30">
              <p className="text-xs text-gray-400 text-center mb-2">Demo Credentials:</p>
              <p className="text-xs text-gray-300 text-center">
                Username: <span className="text-yellow-400">admin</span> | 
                Password: <span className="text-yellow-400">admin123</span>
              </p>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Render dashboard if logged in
  return (
    <div className="min-h-screen bg-slate-800 flex">
      {/* Sidebar */}
      <div className="w-64 bg-slate-900 p-6 flex flex-col">
        {/* Logo */}
        <div className="text-center">
          <div className="flex items-center justify-center mb-2">
                <img 
          src={logo} 
          alt="AL NAHDA Logo" 
          className="w-50 h-40 mr-2 object-contain" 
             />
          </div>
        </div>

        {/* Menu Items */}
        <nav className="flex-1 space-y-2">
          {menuItems.map((item) => {
            const Icon = item.icon;
            return (
              <button
                key={item.name}
                onClick={() => setActiveMenu(item.name)}
                className={`w-full flex items-center px-4 py-3 text-left rounded-lg transition-all duration-200 ${
                  activeMenu === item.name
                    ? 'bg-yellow-400 text-slate-900 font-semibold'
                    : 'text-gray-300 hover:bg-slate-700 hover:text-white'
                }`}
              >
                <Icon className="w-5 h-5 mr-3" />
                {item.name}
              </button>
            );
          })}
        </nav>

        {/* Logout */}
        <button 
          onClick={handleLogout}
          className="flex items-center px-4 py-3 text-gray-300 hover:bg-red-600 hover:text-white rounded-lg transition-all duration-200"
        >
          <LogOut className="w-5 h-5 mr-3" />
          Logout
        </button>
      </div>

      {/* Main Content */}
      <div className="flex-1 flex flex-col">
        {/* Header */}
        <header className="bg-slate-700 px-8 py-6 border-b border-slate-600">
          <h1 className="text-3xl font-bold text-yellow-400 text-center">Al Nahda Admin Dashboard</h1>
        </header>

        {/* Main Content Area */}
        <main className="flex-1 p-8">
          <div className="max-w-6xl mx-auto">
            {renderContent()}
          </div>
        </main>
      </div>
    </div>
  );
}

export default App;